# -*- coding: utf-8 -*-
"""data/d_sinirlar_italya_dis.js uretici: Italya'nin dis sinirlari, 1797-2000 (post-it #216).

Koordinat cizilmez; yalniz acik verilerden kesilir:
  veri-kaynak/d_bugunku_sinirlar.geojson (Natural Earth, kamu mali)
  <geo>/ITA_ADM3, ITA_ADM4, FRA_ADM2, FRA_ADM3, SVN_ADM2, HRV_ADM2 .geojson
      geoBoundaries gbOpen "simplifiedGeometryGeoJSON"
      (https://www.geoboundaries.org/api/current/gbOpen/<ISO>/<ADM>/)
  <geo>/c06.geojson  https://geo.api.gouv.fr/departements/06/communes?format=geojson&geometry=contour
Sahipler (taraflar ve gunler) yerlesim kayitlarindan okunur: hattin iki yanindaki en yakin noktalar.
Kosum: py arac/hat_italya_dis.py <geo-klasoru>   (shapely ve node ister)
"""
import json
import math
import os
import subprocess
import sys

from shapely.geometry import MultiPolygon, Polygon, box, shape
from shapely.ops import linemerge, unary_union

KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
GEO = sys.argv[1]


def oku(yol):
    with open(yol, encoding="utf-8") as fh:
        return json.load(fh)


SINIR = oku(os.path.join(KOK, "veri-kaynak", "d_bugunku_sinirlar.geojson"))["features"]


def km(a, b):
    c = math.cos(math.radians((a[1] + b[1]) / 2))
    return math.hypot((a[0] - b[0]) * 111.32 * c, (a[1] - b[1]) * 111.32)


def uzunluk(h):
    return sum(km(h[i], h[i + 1]) for i in range(len(h) - 1))


def modern(cift):
    for f in SINIR:
        if f["properties"]["cift"] == cift and f["properties"]["parca_no"] == 1:
            g = f["geometry"]
            pp = [g["coordinates"]] if g["type"] == "LineString" else g["coordinates"]
            return [p for s in pp for p in s]
    raise SystemExit("cift yok " + cift)


def yakin(h, p):
    return min(range(len(h)), key=lambda i: km(h[i], p))


def kes(h, a, b):
    i, j = yakin(h, a), yakin(h, b)
    return h[i:j + 1] if i <= j else h[j:i + 1][::-1]


def yan(h, p):
    en, isaret = 1e18, 0
    c = math.cos(math.radians(p[1]))
    for i in range(len(h) - 1):
        ax, ay = (h[i][0] - p[0]) * c, h[i][1] - p[1]
        dx, dy = (h[i + 1][0] - h[i][0]) * c, h[i + 1][1] - h[i][1]
        L = dx * dx + dy * dy
        t = max(0.0, min(1.0, -(ax * dx + ay * dy) / L)) if L else 0.0
        d = math.hypot(ax + t * dx, ay + t * dy)
        if d < en:
            en, isaret = d, dx * (-ay) - dy * (-ax)
    return "sol" if isaret > 0 else "sag"


# ---------- idari birimlerden hat ----------
def kat(ad):
    return [(f["properties"]["shapeName"], shape(f["geometry"]).buffer(0))
            for f in oku(os.path.join(GEO, ad + ".geojson"))["features"]]


def birlesik(geoms):
    u = unary_union([g.buffer(0.002) for g in geoms])
    pp = u.geoms if isinstance(u, MultiPolygon) else [u]
    return unary_union([Polygon(p.exterior) for p in pp])  # ic delikler sinir degil


def ortak(a, b, en_az=4.0):
    """a ile b kumelerinin ortak siniri (uzun parcalar, uzundan kisaya)."""
    parcalar = []

    def topla(g):
        if g.geom_type == "LineString":
            parcalar.append(g)
        elif hasattr(g, "geoms"):
            for s in g.geoms:
                topla(s)

    topla(a.boundary.intersection(b.buffer(0.006)))
    m = linemerge(parcalar)
    ls = list(m.geoms) if hasattr(m, "geoms") else [m]
    out = [list(map(list, l.simplify(0.002).coords)) for l in ls]
    return sorted([h for h in out if uzunluk(h) >= en_az], key=uzunluk, reverse=True)


# ---------- sahipler ----------
JS = ("const fs=require('fs');const w={};for(const f of fs.readdirSync('data').filter(x=>/^yerlesimler.*\\.js$/.test(x)))"
      "new Function('window',fs.readFileSync('data/'+f,'utf8'))(w);const o=[];"
      "for(const v of Object.values(w))if(Array.isArray(v))o.push(...v);process.stdout.write(JSON.stringify(o))")
YER = json.loads(subprocess.run(["node", "-e", JS], cwd=KOK, capture_output=True, text=True, check=True).stdout)
YER = [y for y in YER if 36 < y["lat"] < 49 and 4 < y["lon"] < 19 and y.get("s")]

# yerlesimdeki boya anahtari -> devletler.js kimligi
KIMLIK = {"avusturya": "habsburg", "sardinya": "sardinya-piyemonte"}


def sahip(y, gun):
    for s in y["s"]:
        if s.get("f", "0") <= gun < s.get("t", "9999"):
            d = s.get("d")
            return KIMLIK.get(d, d) if d and d != "__BOSLUK__" else None
    return None


def cevre(h):
    """Hat boyunca ~8 km'de bir: (sol adaylar, sag adaylar), yakindan uzaga."""
    nokta, birikim = [], 0.0
    for i in range(1, len(h)):
        birikim += km(h[i - 1], h[i])
        if birikim >= 8:
            nokta.append(h[i])
            birikim = 0.0
    if len(nokta) < 3:
        nokta = [h[len(h) // 4], h[len(h) // 2], h[3 * len(h) // 4]]
    yanlar, out = {}, []
    for p in nokta:
        aday = sorted((km(p, (y["lon"], y["lat"])), n) for n, y in enumerate(YER)
                      if abs(y["lon"] - p[0]) < 1.8 and abs(y["lat"] - p[1]) < 1.3)
        sol, sag = [], []
        for d, n in aday:
            if d > 130:
                break
            if n not in yanlar:
                yanlar[n] = yan(h, (YER[n]["lon"], YER[n]["lat"]))
            (sol if yanlar[n] == "sol" else sag).append(n)
        out.append((sol, sag))
    return out


def cogunluk(listeler, gun):
    say = {}
    for aday in listeler:
        for n in aday:
            d = sahip(YER[n], gun)
            if d and d != "monako":  # kiyi ani; Alp sirtina uzanmaz
                say[d] = say.get(d, 0) + 1
                break
    return max(say, key=lambda k: (say[k], k)) if say else None


def donemler(h, bas, son):
    """[[sol, sag, f, t]] - iki yanin sahibi farkli oldugu araliklar."""
    c = cevre(h)
    gunler = {bas, son}
    for sol, sag in c:
        for n in sol[:3] + sag[:3]:
            for s in YER[n]["s"]:
                for g in (s.get("f"), s.get("t")):
                    if g and bas < g < son:
                        gunler.add(g)
    gunler = sorted(gunler)
    out = []
    for f, t in zip(gunler, gunler[1:]):
        a, b = cogunluk([x[0] for x in c], f), cogunluk([x[1] for x in c], f)
        if not a or not b or a == b:
            continue
        if out and out[-1][3] == f and out[-1][:2] == [a, b]:
            out[-1][3] = t
        else:
            out.append([a, b, f, t])
    return out


# ---------- kaynaklar (17.12.2026'da acilip okunanlar) ----------
KAYNAK = {
    "1815": ("Paris Antlaşması, 20.11.1815 (MJP, Perpignan Ü.)", "https://mjp.univ-perp.fr/traites/1815paris.htm", "md. 1",
             "Fransa ile Savoya ve Nice kontluğu arasında 1790 hattı"),
    "savoia": ("Treccani, 'Savoia'", "https://www.treccani.it/enciclopedia/savoia/", "madde",
               "1796 Cherasco: Nice ve Savoya Fransa'ya; 1798 Carlo Emanuele IV'ün tahttan çekilmesi; 1860 devri"),
    "1860": ("Torino Antlaşması, 24.3.1860 (MJP)", "https://mjp.univ-perp.fr/traites/1860turin.htm",
             "md. 1, 3 ve sayfa kronolojisi",
             "Savoya ve Nice Fransa'ya; 7.3.1861 sınır sözleşmesi yukarı Roya/Tinée/Vésubie'yi (Tende, La Brigue) İtalya'da bıraktı"),
    "1947": ("İtalya Barış Antlaşması, Paris, 10.2.1947 (MJP)", "https://mjp.univ-perp.fr/traites/1947italie.htm",
             "md. 2, 3, 4, 21", "Fransa sınırında beş kesimde değişiklik; Yugoslavya ve Trieste Serbest Toprağı hatları"),
    "hls": ("Historisches Lexikon der Schweiz, 'Grenzen' (W. Leimgruber)", "https://hls-dhs-dss.ch/de/articles/007841",
            "madde", "Bugünkü İsviçre sınırı 1815'e dayanır; güneyde bazı kesimler 16. yy ve 1752 Varese antlaşmasından"),
    "rapallo": ("J. Leclerc, 'Traité de Rapallo (1920)', Laval Ü. CEFAN (özet)", "https://axl.cefan.ulaval.ca/europe/rapallo-1920.htm",
                "md. 1-2 özeti", "İtalya'ya Gorizia, Trieste, Istria, Postojna, Ilirska Bistrica, Idrija, Vipava, Ajdovščina ve Zara"),
    "1866": ("Viyana Antlaşması, 3.10.1866, md. 4 (İtalyanca metin, Wikisource aktarımı)",
             "https://it.wikisource.org/wiki/Pace_di_Vienna_-_3_ottobre_1866", "md. 4",
             "Devredilen toprağın sınırı Lombardiya-Venedik Krallığı'nın mevcut idari sınırlarıdır"),
    "lat": ("Lateran Antlaşması, 11.2.1929 (vatican.va)",
            "https://www.vatican.va/roman_curia/secretariat_state/archivio/documents/rc_seg-st_19290211_patti-lateranensi_it.html",
            "md. 3", "Vatikan Şehri kuruldu; sınırlar ekteki plandadır (plan okunmadı)"),
}

NE = "Natural Earth 10m admin-0 (bugünkü sınır, kamu malı) - veri-kaynak/d_bugunku_sinirlar.geojson"
GB_FR = "geoBoundaries gbOpen FRA ADM2/ADM3 (IGN, Etalab Open License 2.0), basitleştirilmiş"
GB_C06 = "geo.api.gouv.fr komün sınırları, 06 (IGN, Licence Ouverte 2.0)"
GB_SI = "geoBoundaries gbOpen SVN ADM2 (OpenStreetMap, ODbL 1.0) + HRV ADM2 (OpenStreetMap, CC BY-SA 2.0), basitleştirilmiş"
GB_IT = "geoBoundaries gbOpen ITA ADM3/ADM4 (ISTAT, CC BY 3.0), basitleştirilmiş"

KAYITLAR = []


def yaz(kok, h, bas, son, kaynak, sinif, not_, kesinlik, geo, taraf=None):
    h = [[round(p[0], 5), round(p[1], 5)] for p in h]
    for a, b, f, t in (taraf if taraf else donemler(h, bas, son)):
        KAYITLAR.append({
            "id": "itd-%s-%s" % (kok, f), "taraflar": [a, b], "f": f, "t": t, "kategori": sinif, "sinif": sinif,
            "sinif_not": sinif + ": " + not_, "sol_taraf": a, "hat": h, "uzunluk_km": round(uzunluk(h), 1),
            "geometri_kaynagi": geo, "kesinlik_km": None, "kesinlik_not": "ÖLÇÜLMEDİ: " + kesinlik,
            "dayanak": [dict(zip(("ad", "url", "yer", "not"), KAYNAK[k])) for k in kaynak],
        })


SON = "2000-12-31"

def iki(h, ref, a, b, f, t):
    """a ref tarafinda; (sol, sag, f, t) listesi."""
    return [(a, b, f, t)] if yan(h, ref) == "sol" else [(b, a, f, t)]


# ========== 1) FRANSA - ITALYA ==========
FI = modern("FRA-ITA")
K = [0, 23, 32, 62, 75, 81, 97, 99, 103, 144, 193, 194]  # mevcut d1923-fr-it-1..6 uclari
SABIT = [(0, 23), (32, 62), (75, 81), (97, 99), (103, 144), (193, 194)]
DEGISEN = [(23, 32), (62, 75), (81, 97), (99, 103), (144, 193)]
AD = ["bernard", "cenis", "thabor", "chaberton", "tende"]
K1A, K1B = sorted((yakin(FI, (7.24, 44.17)), yakin(FI, (7.05, 44.24))))  # d1950-...-k1
U_FR = "NE 1:10m hattı; küçük tahdit farkları (ör. 1967 Clavières) gösterilmez."

# 1a) 1797-1798: Fransa ile Piyemonte/Aosta (modern hat vekil)
for no, (i, j) in enumerate(zip(K, K[1:])):
    if uzunluk(FI[i:j + 1]) >= 3:
        bas = "1802-09-11" if (i, j) == (103, 144) else "1797-01-01"  # d1713-...-ubaye-c
        yaz("fr-nap%d" % no, FI[i:j + 1], bas, "1798-12-09", ["savoia"], "D",
            "Alp sırtı, modern hat vekil.", "1796-1798 hattı modern çizgiyle yaklaşıklandı.", NE)

# 1b) 1946/47 - 2000, modern hat (mevcut k1 kesimi haric)
for no, (i, j) in enumerate(SABIT):
    if uzunluk(FI[i:j + 1]) >= 3:
        yaz("fr-s%d" % no, FI[i:j + 1], "1946-06-18", SON, ["1947", "1860"], "E",
            "modern hat; 1947'de değişmeyen kesim.", U_FR, NE)
for no, (i, j) in enumerate(DEGISEN):
    par = [(i, K1A), (K1B, j)] if i <= K1A and K1B <= j else [(i, j)]
    for m, (a, b) in enumerate(par):
        if uzunluk(FI[a:b + 1]) >= 3:
            yaz("fr-y-%s%d" % (AD[no], m), FI[a:b + 1], "1947-02-10", SON, ["1947"], "E",
                "1947 Paris antlaşması md. 2 sonrası hat (bugünkü sınır).", U_FR, NE)

# FRA-ITA hatti kuzeyden guneye: Italya solda.
# 1c) 1860-1947: degisen bes kesimin eski hatti
c06 = {f["properties"]["nom"]: shape(f["geometry"]).buffer(0) for f in oku(os.path.join(GEO, "c06.geojson"))["features"]}
tb = birlesik([c06["Tende"], c06["La Brigue"]])
kom = birlesik([g for n, g in c06.items() if n not in ("Tende", "La Brigue")])
bati = ortak(tb, kom)[0]
if bati[0][1] < bati[-1][1]:
    bati = bati[::-1]  # kuzeyden guneye
i0, i1 = yakin(FI, bati[0]), yakin(FI, bati[-1])
print("tende bati uclari -> FI", i0, i1, round(km(FI[i0], bati[0]), 1), round(km(FI[i1], bati[-1]), 1), round(uzunluk(bati), 1))
tende_eski = FI[144:i0 + 1] + bati + FI[i1:194]
for no, (i, j) in enumerate(DEGISEN):
    if no < 4:
        parcalar_ = [("0", FI[i:j + 1], "1947-02-10")]
        ack = "1947'de Fransa'ya geçen kesimde eski hat yerine modern hat vekil (fark birkaç km; eski hat Fransa tarafındadır)."
        geo = NE
    else:
        a, b = yakin(tende_eski, FI[K1A]), yakin(tende_eski, FI[K1B])
        parcalar_ = [("0", tende_eski[:a + 1], "1947-02-10"), ("k", tende_eski[a:b + 1], "1946-06-18"),
                     ("1", tende_eski[b:], "1947-02-10")]
        ack = ("Tende ve La Brigue komünlerinin Fransız komşularıyla sınırı eski (1860-1947) hattın vekili; "
               "yukarı Tinée/Vésubie'de İtalya'da kalan komün parçaları ayrıştırılamadı, modern hat kullanıldı.")
        geo = NE + " + " + GB_C06
    for m, h, son in parcalar_:
        if uzunluk(h) >= 3:
            for bas_, son_, tr in (("1860-06-14", "1861-03-17", [("sardinya-piyemonte", "fransa-cumhuriyet", "1860-06-14", "1861-03-17")]), ("1861-03-17", son, None)):
                yaz("fr-e-%s%s" % (AD[no], m), h, bas_, son_, ["1860", "1947"], "D",
                    "1860/1861 - 1947 hattı, vekil geometri.", ack, geo, taraf=tr)
# 1860-06-14 - 1861-03-07: degismeyen kesimler (1861-03-07 sonrasi mevcut kayitlarda)
for no, (i, j) in enumerate(SABIT):
    if uzunluk(FI[i:j + 1]) >= 3:
        yaz("fr-1860-s%d" % no, FI[i:j + 1], "1860-06-14", "1861-03-07", ["1860"], "D",
            "Nice/Savoya devrinden sınır sözleşmesine kadar; modern hat vekil.", "geçiş dönemi.", NE,
            taraf=[("sardinya-piyemonte", "fransa-cumhuriyet", "1860-06-14", "1861-03-07")])

# 1d) 1814/15 - 1860: Savoya ve Nice kontlugunun bati siniri
dep = dict(kat("FRA_ADM2"))
savoya = birlesik([dep["Savoie"], dep["Haute-Savoie"]])
for m, h in enumerate(ortak(savoya, birlesik([dep["Ain"], dep["Isère"], dep["Hautes-Alpes"]]), 10)):
    yaz("sav-bati%d" % m, h, "1815-11-20", "1860-06-14", ["1815", "1860"], "D",
        "1790 Savoya-Fransa hattı; bugünkü Savoie/Haute-Savoie il sınırı vekil (Rhône, Guiers, Dauphiné).",
        "il sınırı tarihî dükalık sınırının vekilidir.", GB_FR)
arr = dict(kat("FRA_ADM3"))
for m, h in enumerate(ortak(birlesik([arr["Nice"]]), birlesik([arr["Grasse"], dep["Alpes-de-Haute-Provence"]]), 10)):
    yaz("nice-bati%d" % m, h, "1814-05-30", "1860-06-14", ["1815", "1860"], "D",
        "Nice kontluğunun batı sınırı; bugünkü Nice arrondissement sınırı vekil.",
        "arrondissement sınırı kontluk sınırıyla tam örtüşmez (Var vadisinde yer yer 10-20 km olabilir).", GB_FR)

# ========== 2) ISVICRE - ITALYA 1797-1815 ==========
CI = modern("CHE-ITA")
for kok, h in (("ch-lom", kes(CI, (10.44, 46.54), (8.76, 46.09))), ("ch-piy", kes(CI, (8.75, 46.09), (7.02, 45.93)))):
    yaz(kok, h, "1797-01-01", "1815-06-09", ["hls"], "D", "modern hat vekil.",
        "Napolyon dönemi küçük değişiklikleri ayrıştırılmadı.", NE)

# ========== 3) AVUSTURYA - ITALYA 1866-1918 ==========
il = dict(kat("ITA_ADM3"))
komun = kat("ITA_ADM4")
EK = {"Cortina d'Ampezzo", "Livinallongo del Col di Lana", "Colle Santa Lucia", "Magasa", "Valvestino", "Pedemonte",
      "Tarvisio", "Malborghetto-Valbruna", "Malborghetto Valbruna", "Cervignano del Friuli", "Aquileia", "Terzo d'Aquileia",
      "Fiumicello Villa Vicentina", "Fiumicello", "Villa Vicentina", "Ruda", "Campolongo Tapogliano",
      "Aiello del Friuli", "Visco", "San Vito al Torre", "Chiopris-Viscone"}
print("EK komun bulunamayan:", sorted(EK - {n for n, _ in komun}))
av = birlesik([il[n] for n in ("Trento", "Bolzano", "Gorizia", "Trieste")] + [g for n, g in komun if n in EK])
si = kat("SVN_ADM2")
si_bati = birlesik([g for n, g in si if n.startswith(("Bovec", "Kobarid", "Tolmin", "Kanal", "Brda"))])
kutu = box(9.9, 45.3, 13.9, 47.0)
italya = birlesik([g for n, g in komun if n not in EK and g.intersects(kutu) and not g.representative_point().within(av)])
for m, h in enumerate(ortak(unary_union([av, si_bati]), italya, 8)):
    yaz("av1866-%d" % m, h, "1866-10-03", "1918-11-03", ["1866"], "D",
        "Lombardiya-Venedik idari sınırı; bugünkü il/komün sınırlarıyla vekil.",
        "komün birleşmeleri ve Pontebba/Pontafel bölünmesi nedeniyle birkaç km sapma olabilir.", GB_IT + " + " + GB_SI)
AI = modern("AUT-ITA")
for kok, h in (("av1866-comelico", kes(AI, (12.43, 46.69), (12.53, 46.66))),
               ("av1866-pontebba", kes(AI, (13.15, 46.59), (13.37, 46.57)))):
    yaz(kok, h, "1866-10-03", "1918-11-03", ["1866"], "D", "modern hat vekil.",
        "d1866-it-hab-karn kaydının uçlarını tamamlar.", NE,
        taraf=iki(h, (12.8, 46.3), "italya", "habsburg", "1866-10-03", "1918-11-03"))

# ========== 4) ITALYA - YUGOSLAVYA ==========
hr = kat("HRV_ADM2")
ITA_SI = ("Bovec", "Kobarid", "Tolmin", "Cerkno", "Idrija", "Ajdov", "Vipava", "Postojna", "Pivka", "Ilirska Bistrica",
          "Nova Gorica", "Kanal", "Brda", "Šempeter", "Nempeter", "Miren", "Ren", "Komen", "Sežana", "Senana", "Diva",
          "Hrpelje", "Koper", "Izola", "Piran", "Ankaran")
HI = ("Općina Klana", "Općina Matulji", "Grad Opatija", "Općina Lovran", "Općina Mošćenička Draga")
HY = ("Grad Čabar", "Grad Delnice", "Općina Jelenje", "Općina Viškovo", "Grad Kastav")
rap_i = birlesik([g for n, g in si if n.startswith(ITA_SI)] + [g for n, g in hr if n in HI]
                 + [g for n, g in komun if n in ("Tarvisio", "Chiusaforte")])
rap_y = birlesik([g for n, g in si if not n.startswith(ITA_SI)] + [g for n, g in hr if n in HY])
for m, h in enumerate(ortak(rap_i, rap_y, 8)):
    yaz("rapallo%d" % m, h, "1920-11-12", "1947-02-10", ["rapallo", "1947"], "D",
        "Rapallo (1920) hattı; bugünkü belediye sınırlarıyla vekil.",
        "belediye sınırı antlaşma hattını birkaç km sapmayla izler; Fiume kıyı koridoru ve Rječina kesimi yazılmadı.",
        GB_SI + " + " + GB_IT)

IS = modern("ITA-SVN")
# Atlas A bolgesini (Trieste) 1947'den beri Italya boyar: serbest toprak yalniz B bolgesidir.
# Q = Italya - Yugoslavya - B bolgesi uclu noktasi (Koper'in dogu ucu) yakini.
Q = yakin(IS, (13.87, 45.60))
yaz("yu1947", IS[:Q + 1], "1947-02-10", "1981-01-01", ["1947"], "D",
    "Paris 1947 md. 3-4 hattı; modern hat vekil.",
    "1947-1954'te Trieste çevresinde antlaşma hattı A bölgesi nedeniyle farklıydı; atlas A bölgesini İtalya boyar.", NE,
    taraf=iki(IS[:Q + 1], (13.45, 45.95), "italya-cumhuriyeti", "yugoslavya-federal", "1947-02-10", "1981-01-01"))
yaz("yu1954-guney", IS[Q:], "1954-10-05", "1981-01-01", ["1947"], "D",
    "1954'ten sonra A/B bölge hattı devlet sınırı; modern hat vekil.", "1954 küçük düzeltmeleri yaklaşık.", NE,
    taraf=iki(IS[Q:], (13.78, 45.66), "italya-cumhuriyeti", "yugoslavya-federal", "1954-10-05", "1981-01-01"))
yaz("fts-it", IS[Q:], "1947-09-15", "1954-10-05", ["1947"], "D",
    "İtalya (Trieste) - Serbest Toprak B bölgesi; modern hat vekil.", "Muggia güneyinde 1954 düzeltmesi kadar fark.", NE,
    taraf=iki(IS[Q:], (13.78, 45.66), "italya-cumhuriyeti", "triyeste-serbest-toprak", "1947-09-15", "1954-10-05"))
B_SI = ("Koper", "Izola", "Piran", "Ankaran")
B_HR = ("Grad Umag", "Grad Novigrad", "Općina Brtonigla", "Grad Buje", "Općina Grožnjan")
Bu = birlesik([g for n, g in si if n.startswith(B_SI)] + [g for n, g in hr if n in B_HR])
dis = [g for n, g in si if not n.startswith(B_SI)]
dis += [g for n, g in hr if n not in B_HR and g.intersects(Bu.buffer(0.05))]
for m, h in enumerate(ortak(Bu, birlesik(dis), 8)):
    yaz("fts-yu-b%d" % m, h, "1947-09-15", "1954-10-05", ["1947"], "D",
        "B bölgesinin güney/doğu sınırı; bugünkü belediye sınırları vekil.",
        "B bölgesi kaza sınırı belediye sınırlarıyla yaklaşıklandı.", GB_SI,
        taraf=iki(h, (13.62, 45.44), "triyeste-serbest-toprak", "yugoslavya-federal", "1947-09-15", "1954-10-05"))
    # imza (10.02.1947) ile yururluk (15.09.1947) arasi: toprak henuz Italya'da, cevresi Yugoslavya'da
    yaz("fts-on-b%d" % m, h, "1947-02-10", "1947-09-15", ["1947"], "D",
        "Paris 1947 imzasından yürürlüğüne kadar İtalya - Yugoslavya hattı, sonradan B bölgesinin güney/doğu sınırı; bugünkü belediye sınırları vekil.",
        "B bölgesi kaza sınırı belediye sınırlarıyla yaklaşıklandı.", GB_SI,
        taraf=iki(h, (13.62, 45.44), "italya-cumhuriyeti", "yugoslavya-federal", "1947-02-10", "1947-09-15"))

# ========== 5) VATIKAN ==========
V = modern("ITA-VAT")
if V[0] != V[-1]:
    V = V + [V[0]]
if sum(V[i][0] * V[i + 1][1] - V[i + 1][0] * V[i][1] for i in range(len(V) - 1)) < 0:
    V = V[::-1]  # saat yonunun tersi: ic taraf solda
roma = next(y for y in YER if y["ad"].startswith("Roma") and abs(y["lat"] - 41.9) < 0.1)
gunler = sorted({"1929-02-11", SON} | {g for s in roma["s"] for g in (s.get("f"), s.get("t")) if g and "1929-02-11" < g < SON})
vt = []
for f, t in zip(gunler, gunler[1:]):
    r = sahip(roma, f)
    if r and vt and vt[-1][1] == r and vt[-1][3] == f:
        vt[-1][3] = t
    elif r:
        vt.append(["vatikan", r, f, t])
yaz("vat", V, "1929-02-11", SON, ["lat"], "D", "bugünkü Vatikan sınırı, kapalı halka.",
    "NE genelleştirmesi (~0,4 km çevre).", NE, taraf=vt)

ids = [r["id"] for r in KAYITLAR]
assert len(ids) == len(set(ids)), sorted(i for i in ids if ids.count(i) > 1)
with open(os.path.join(KOK, "data", "d_sinirlar_italya_dis.js"), "w", encoding="utf-8") as fh:
    fh.write("// URETILMIS: py arac/hat_italya_dis.py <geo> - elle duzenleme. Italya dis sinirlari (post-it #216).\n")
    fh.write("window.D_SINIRLAR_ITALYA_DIS = [\n")
    fh.write(",\n".join(json.dumps(r, ensure_ascii=False, separators=(",", ":")) for r in KAYITLAR))
    fh.write("\n];\n")
for r in KAYITLAR:
    print(r["id"][4:], "|".join(r["taraflar"]), r["t"], r["uzunluk_km"], [round(x, 2) for x in r["hat"][0]], [round(x, 2) for x in r["hat"][-1]])
print(len(KAYITLAR), "kayit")
