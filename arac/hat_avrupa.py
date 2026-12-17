# -*- coding: utf-8 -*-
"""data/d_sinirlar_erken_avrupa.js uretici: Avrupa ve Balkanlar, 1600-1923.

Geometri yalniz depodaki acik verilerden KESILIR, koordinat cizilmez:
  veri-kaynak/d_bugunku_sinirlar.geojson  (bugunku ulke ciftleri)
  veri-kaynak/ne_10m_rivers.geojson       (Natural Earth 10m, kamu mali)
Kesim noktalari (enlem/boylam) yaklasiktir; hattin en yakin kosesine oturur.
Kosum: py arac/hat_avrupa.py
"""
import json
import math
import os

KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def _oku(ad):
    with open(os.path.join(KOK, "veri-kaynak", ad), encoding="utf-8") as fh:
        return json.load(fh)


SINIR = _oku("d_bugunku_sinirlar.geojson")["features"]
NEHIR = _oku("ne_10m_rivers.geojson")["features"]


def km(a, b):
    c = math.cos(math.radians((a[1] + b[1]) / 2))
    return math.hypot((a[0] - b[0]) * 111.32 * c, (a[1] - b[1]) * 111.32)


def uzunluk(h):
    return sum(km(h[i], h[i + 1]) for i in range(len(h) - 1))


def parcalar(g):
    return [g["coordinates"]] if g["type"] == "LineString" else g["coordinates"]


def modern(cift, no=1):
    for f in SINIR:
        p = f["properties"]
        if p["cift"] == cift and p["parca_no"] == no:
            h = []
            for s in parcalar(f["geometry"]):
                h += s
            return h
    raise SystemExit("cift yok: %s %s" % (cift, no))


def yakin(h, p):
    return min(range(len(h)), key=lambda i: km(h[i], p))


def kes(h, a, b, tol=12):
    """h'nin a'ya en yakin kosesinden b'ye en yakin kosesine."""
    i, j = yakin(h, a), yakin(h, b)
    for n, p in ((i, a), (j, b)):
        if km(h[n], p) > tol:
            raise SystemExit("kesim noktasi hattan uzak: %s %.1f km (en yakin %s)" % (p, km(h[n], p), h[n]))
    return h[i:j + 1] if i <= j else h[j:i + 1][::-1]


def nehir(ad, a, b, tol=12):
    """Adi `ad` olan NE parcalarindan a->b yolu (uc birlestirmeli en kisa yol)."""
    import heapq
    segler = []
    for f in NEHIR:
        if f["properties"].get("name") in ad:
            segler += parcalar(f["geometry"])
    if not segler:
        raise SystemExit("nehir yok: %s" % (ad,))
    dugum, komsu = [], {}
    for s in segler:
        onceki = None
        for p in s:
            dugum.append(p)
            n = len(dugum) - 1
            komsu[n] = []
            if onceki is not None:
                d = km(dugum[onceki], p)
                komsu[n].append((onceki, d))
                komsu[onceki].append((n, d))
            onceki = n
    uclar, t = [], 0
    for s in segler:
        uclar += [t, t + len(s) - 1]
        t += len(s)
    for u in uclar:  # ayri parcalarin uclarini en cok 3 km'den bagla
        for v in range(len(dugum)):
            d = km(dugum[u], dugum[v])
            if u != v and d < 3:
                komsu[u].append((v, d))
                komsu[v].append((u, d))
    i, j = yakin(dugum, a), yakin(dugum, b)
    for n, p in ((i, a), (j, b)):
        if km(dugum[n], p) > tol:
            raise SystemExit("nehir ucu uzak: %s %s en yakin %s" % (ad, p, dugum[n]))
    uz, once, q = {i: 0.0}, {}, [(0.0, i)]
    while q:
        d, n = heapq.heappop(q)
        if n == j:
            break
        if d > uz[n]:
            continue
        for m, e in komsu[n]:
            if d + e < uz.get(m, 1e18):
                uz[m], once[m] = d + e, n
                heapq.heappush(q, (d + e, m))
    if j not in uz:
        raise SystemExit("nehir kopuk: %s %s %s" % (ad, a, b))
    yol = [j]
    while yol[-1] != i:
        yol.append(once[yol[-1]])
    h = []
    for n in yol[::-1]:
        if not h or dugum[n] != h[-1]:
            h.append(dugum[n])
    return h


def yan(h, p):
    """p, h yonune gore 'sol' mu 'sag' mi."""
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


KAYITLAR = []
NE_SINIR = "Natural Earth 10m admin-0 (bugünkü sınır, kamu malı) - veri-kaynak/d_bugunku_sinirlar.geojson"
NE_NEHIR = "Natural Earth 10m rivers (kamu malı) - veri-kaynak/ne_10m_rivers.geojson"
IBS = "https://library.law.fsu.edu/Digital-Collections/LimitsinSeas/pdf/"

# Yalniz 16.12.2026'da ACILIP OKUNAN kaynaklar. (ad, url, yer, ne der)
KAYNAK = {
    "ibs24": ("US Dept. of State, International Boundary Study No. 24, Norway-U.S.S.R. (1978)", IBS + "ibs024.pdf", "s. 2-4",
              "1826 St. Petersburg Sözleşmesi bugünkü hattı esasen kurdu"),
    "snl": ("Store norske leksikon, 'riksgrensen' (Pedersen, Vabø, Lauritzen)", "https://snl.no/riksgrensen", "madde",
            "1751 İsveç sınırı; 1809'da kuzey kesimi Norveç-Finlandiya sınırı; 1826 son kesim"),
    "hls": ("Historisches Lexikon der Schweiz, 'Liechtenstein' (Mayr, Brunhart, Quaderer)", "https://hls-dhs-dss.ch/de/articles/006528", "madde",
            "Ren 1500'den beri sınır; bugünkü alan 1430'larda oluştu; 1719 prenslik; 1939/1949'da Graubünden'de küçük toprak devri"),
    "trec_sm": ("Treccani, 'San Marino'", "https://www.treccani.it/enciclopedia/san-marino/", "madde",
                "1463'te Fiorentino, Montegiardino, Serravalle, Faetano eklendi; 1862 İtalya tanıdı"),
    "trec_and": ("Treccani, 'Andorra'", "https://www.treccani.it/enciclopedia/andorra/", "madde", "1278 ortak egemenlik"),
    "safr": ("V. Safronovas, 'Nexuses of Interaction in the Borderland between Lithuania and Prussia', AHUK (Klaipėda Ü.)",
             "https://e-journals.ku.lt/journal/AHUK/article/3370/file/pdf", "PDF s. 2-4",
             "Melno hattının Šešupė-Širvinta-Liepona kesimi bugünkü Litvanya-Rusya sınırı; Andorra sınırları 1278'den beri sabit"),
    "vers": ("Versay Antlaşması md. 28 (Avalon)", "https://avalon.law.yale.edu/imt/partii.asp", "md. 28", "Doğu Prusya hattı eski Rusya sınırını izler"),
    "paris": ("Paris Antlaşması, 20.11.1815 (MJP, Perpignan Ü.)", "https://mjp.univ-perp.fr/traites/1815paris.htm", "md. 1",
              "Ren talvegi Fransa-Alman devletleri sınırı; Lauter; Moselle/Bas-Rhin il sınırı"),
    "viy": ("Viyana Kongresi Nihai Senedi md. 95 (MJP)", "https://mjp.univ-perp.fr/traites/1815vienne2.htm", "md. 95",
            "Parma ve Papalık'a karşı sınır Po talvegi (Goro ağzına dek)"),
    "zur": ("Zürih Antlaşması, 10.11.1859, md. 4 (İtalyanca metin, Wikisource aktarımı)",
            "https://it.wikisource.org/wiki/Pace_di_Zurigo_-_10_novembre_1859", "md. 4",
            "Peschiera çevresinden Grazie'ye Mincio talvegi"),
    "berlin": ("Berlin Antlaşması, 13.07.1878 (FRUS 1878, belge 523)", "https://history.state.gov/historicaldocuments/frus1878/d523",
               "md. II, XXXVI", "Drina ana yatağı mevcut hat; Bulgaristan batıda eski Sırbistan sınırı"),
    "ibs130": ("US Dept. of State, IBS No. 130, Bulgaria-Yugoslavia (1972)", IBS + "ibs130.pdf", "s. 3-7",
               "Neuilly md. 27: Timok ve eski Sırp-Bulgar sınırı"),
    "kizil": ("M. Kızıl, 'Edirne Antlaşması (1829) ... Tuna' , Çanakkale Araştırmaları Türk Yıllığı 24/39 (2025)",
              "https://dergipark.org.tr/tr/download/article-file/5264623", "PDF s. 1-6",
              "md. 3 Eflak-Boğdan sınırını Tuna boyunca tanımladı; İbrail, Yergöğü, Turnu Eflak'a"),
    "ibs53": ("US Dept. of State, IBS No. 53, Bulgaria-Romania (1965)", IBS + "ibs053.pdf", "s. 2-7",
              "1859 birleşme; 1878 Berlin ile Tuna sınırı"),
    "madzar": ("Madžar & Pavičić, Geoadria 18/2 (2013) 147-180", "https://hrcak.srce.hr/file/175761", "s. 147-162",
               "Linea Mocenigo, 1718 Pasarofça sonrası, 1721'de araziye işlendi"),
    "kozl": ("Kozličić, Bratanić, Uglešić, 'Hrvatsko-bosanskohercegovačko razgraničenje na Pounju' (Zadar Ü.)",
             "https://hrcak.srce.hr/file/106876", "PDF s. 25-29",
             "1791 Sviştov sonrası sınır batı, kuzey, güneyde değişmedi; Klek-Neum'a dek bugünkü gibi"),
    "sutor": ("'Border Reconstruction of B&H's Access to the Adriatic Sea at Sutorina', KiG 2011/16",
              "https://hrcak.srce.hr/file/115778", "PDF s. 3-5",
              "1699 Karlofça Dubrovnik ile Venedik arasında Osmanlı koridoru bıraktı; 1718 değiştirmedi"),
    "dnis": ("Encyclopedia of Ukraine, 'Dniester River'", "https://www.encyclopediaofukraine.com/display.asp?linkpath=pages%5CD%5CN%5CDnisterRiver.htm",
             "madde", "üç yüzyıl boyunca Lehistan-Türkiye sınırı; 1812 Besarabya Rusya'ya"),
    "hotin": ("Encyclopedia of Ukraine, 'Khotyn'", "https://www.encyclopediaofukraine.com/display.asp?linkpath=pages%5CK%5CH%5CKhotyn.htm",
              "madde", "1711'de Hotin Türklere; 1812'de Rusya'ya"),
    "podil": ("Encyclopedia of Ukraine, 'Podilia'", "https://www.encyclopediaofukraine.com/display.asp?linkpath=pages%5CP%5CO%5CPodilia.htm",
              "madde", "1672-1699 Osmanlı; 1793 doğu Podolya Rusya'ya"),
}

KAYITLAR, BEKLEYEN = [], []


def seri(kok, h, ref, kaynaklar, sinif, not_, donemler, geo=NE_SINIR):
    """ref: ilk tarafta kaldigi bilinen nokta [lon,lat] -> sol_taraf hesaplanir."""
    h = [[round(p[0], 4), round(p[1], 4)] for p in h]
    for a, b, f, t in donemler:
        KAYITLAR.append({
            "id": "%s-%s" % (kok, f[:4]), "taraflar": [a, b], "f": f, "t": t, "kategori": sinif, "sinif": sinif,
            "sinif_not": sinif + ": " + not_,
            "sol_taraf": a if yan(h, ref) == "sol" else b,
            "hat": h, "uzunluk_km": round(uzunluk(h), 1), "geometri_kaynagi": geo, "kesinlik_km": None,
            "kesinlik_not": "ÖLÇÜLMEDİ: modern hat/nehir yatağı tarihî sınırın vekilidir (~1:10M); kesim uçları yaklaşık.",
            "dayanak": [dict(zip(("ad", "url", "yer", "not"), KAYNAK[k])) for k in kaynaklar],
        })


def bekle(ad, taraflar, f, t, neden):
    BEKLEYEN.append((ad, taraflar, f, t, neden))


# 1) KUZEY VE BATI
seri("av-ru-no", modern("NOR-RUS"), [33.0, 68.9], ["ibs24"], "E", "1826 sözleşmesi hattı; bugünkü sınırın temeli.",
     [("rusya", "norvec-isvec-birligi", "1826-05-14", "1905-06-07")])
seri("av-fi-no", modern("FIN-NOR"), [26.0, 68.0], ["snl"], "E",
     "batı 1751, doğu ucu 1826; Rus tarafı Finlandiya Büyük Dukalığı.",
     [("rusya", "norvec-isvec-birligi", "1826-05-14", "1905-06-07")])
seri("av-no-se", modern("NOR-SWE"), [18.0, 63.0], ["snl"], "E", "1751 hattı; d1751-no-se-1814 kaydının devamı.",
     [("isvec", "norvec-isvec-birligi", "1815-12-31", "1905-06-07")])
seri("av-and-fr", modern("AND-FRA"), [1.6, 43.0], ["trec_and", "safr"], "D",
     "geleneksel sınır, antlaşma hattı değil; modern hat vekil.",
     [("fransa", "andorra", "1600-01-01", "1792-09-22"), ("fransa-cumhuriyet", "andorra", "1792-09-22", "1923-10-29")])
seri("av-and-es", modern("AND-ESP"), [1.5, 42.2], ["trec_and", "safr"], "D",
     "geleneksel sınır, antlaşma hattı değil; modern hat vekil.",
     [("ispanya", "andorra", "1600-01-01", "1923-10-29")])
seri("av-li-ch", modern("CHE-LIE"), [9.3, 47.15], ["hls"], "D",
     "Ren hattı; 1719-1815 kaydının devamı. 1939/1949 küçük devirleri modern hatta vardır (yaklaşıklık).",
     [("isvicre", "liechtenstein", "1815-12-31", "1923-10-29")])
seri("av-li-at", modern("AUT-LIE"), [9.75, 47.15], ["hls"], "D", "geleneksel Vorarlberg sınırı; modern hat vekil.",
     [("habsburg", "liechtenstein", "1719-01-23", "1918-11-12"),
      ("avusturya-cumhuriyet", "liechtenstein", "1918-11-12", "1923-10-29")])
for a, f, t in (("papalik", "1815-12-31", "1860-03-22"), ("sardinya-piyemonte", "1860-03-22", "1861-03-17"),
                ("italya", "1861-03-17", "1923-10-29")):
    seri("av-sm", modern("ITA-SMR"), [12.6, 43.95], ["trec_sm"], "D", "1463 kazanımlarından sonraki alan; modern hat vekil.",
         [(a, "san-marino", f, t)])
FD = modern("DEU-FRA")
seri("av-fr-baden", kes(FD, [7.586, 47.585], [8.19, 48.97], 20), [7.3, 48.3], ["paris"], "C",
     "Ren talvegi; bugünkü yatak 19. yy ıslahı sonrasıdır (yaklaşıklık). Basel - Lauter ağzı.",
     [("fransa-cumhuriyet", "baden", "1815-12-31", "1871-01-18")])
seri("av-fr-bavyera", kes(FD, [8.19, 48.97], [7.37, 49.16], 20), [7.7, 48.7], ["paris"], "C",
     "Lauter - Pfalz kesimi; modern hat vekil.", [("fransa-cumhuriyet", "bavyera", "1815-12-31", "1871-01-18")])
seri("av-fr-prusya", kes(FD, [7.37, 49.16], [6.345, 49.455], 20), [6.6, 48.9], ["paris"], "C",
     "Saar - Moselle kesimi; sonraki tahdit ayrıntıları ayrıştırılmadı.",
     [("fransa-cumhuriyet", "prusya", "1815-12-31", "1871-01-18")])

# 2) PRUSYA DOGU SINIRI
pr = kes(modern("LTU-RUS", 2), [22.767, 54.356], [22.60, 55.07], 20)
seri("av-pr-lt", pr, [23.3, 54.7], ["safr", "vers"], "E",
     "1422 Melno hattının bugünkü sınırla örtüşen kesimi; Memel (Nemunas aşağısı) ve 1807-1815 yazılmadı.",
     [("lehistan", "prusya-dukaligi", "1600-01-01", "1701-01-18"), ("lehistan", "prusya", "1701-01-18", "1795-10-24"),
      ("rusya", "prusya", "1815-12-31", "1871-01-18"), ("rusya", "almanya", "1871-01-18", "1915-08-05"),
      ("litvanya", "almanya", "1920-01-10", "1923-02-16")])

# 3) ITALYA
po1 = nehir(("Po",), [9.75, 45.09], [10.45, 44.96], 20)
seri("av-parma-lom-po", po1, [10.1, 44.7], ["viy"], "E", "Po talvegi, Piacenza - Enza ağzı yakını.",
     [("parma", "lombardiya-venedik", "1815-12-31", "1859-06-11")], NE_NEHIR)
po2 = nehir(("Po",), [11.45, 44.92], [12.03, 44.96], 25)
seri("av-pap-lom-po", po2, [11.8, 44.6], ["viy"], "E", "Po talvegi, Ferrara kesimi; Goro kolu çizilmedi.",
     [("papalik", "lombardiya-venedik", "1815-12-31", "1859-11-10")], NE_NEHIR)
mincio = nehir(("Mincio",), [10.69, 45.408], [10.73, 45.157], 20)
for a, f, t in (("sardinya-piyemonte", "1859-11-10", "1861-03-17"), ("italya", "1861-03-17", "1866-10-03")):
    seri("av-mincio", mincio, [10.4, 45.3], ["zur"], "C",
         "Mincio, Peschiera savunma bölgesi - Grazie; Grazie-Scarzarolo düz kesimi yazılmadı.",
         [(a, "lombardiya-venedik", f, t)], NE_NEHIR)

# 4) BALKAN
drina = kes(modern("BIH-SRB"), [19.02, 44.866], [19.45, 43.75], 30)
seri("av-srb-bih-drina", drina, [19.9, 44.3], ["berlin"], "C",
     "Drina; 43.75 K güneyi (Yeni Pazar sancağı kesimi) yazılmadı; modern hat vekil.",
     [("sirbistan-prensligi", "bosna-isgal", "1878-07-13", "1882-03-06"),
      ("sirbistan-kralligi", "bosna-isgal", "1882-03-06", "1908-10-06"),
      ("sirbistan-kralligi", "habsburg", "1908-10-06", "1918-11-12")])
sb = kes(modern("BGR-SRB"), [22.69, 44.23], [22.68, 43.38], 25)
seri("av-srb-bg-timok", sb, [22.0, 43.8], ["berlin", "ibs130"], "C",
     "Timok - Balkan sırtı kuzey kesimi; güneyi (Pirot, Vranje, Caribrod) yazılmadı.",
     [("sirbistan-prensligi", "bulgaristan-prensligi", "1878-07-13", "1882-03-06"),
      ("sirbistan-kralligi", "bulgaristan-prensligi", "1882-03-06", "1908-10-05"),
      ("sirbistan-kralligi", "bulgaristan-kralligi", "1908-10-05", "1918-12-01")])
tuna_e = kes(modern("BGR-ROU"), [22.69, 44.23], [27.27, 44.13], 20)
seri("av-eflak-os-tuna", tuna_e, [25.0, 44.6], ["kizil", "ibs53"], "E", "1829 sonrası Tuna sınırı; modern hat vekil.",
     [("eflak", "osmanli", "1829-09-14", "1859-02-05"), ("romanya", "osmanli", "1859-02-05", "1878-07-13")])
tuna_d = nehir(("Danube", "Donau"), [27.27, 44.13], [28.20, 45.46], 15)
seri("av-eflak-dobruca", tuna_d, [27.0, 45.0], ["kizil", "ibs53"], "E",
     "Tuna, Silistre - Prut ağzı; ana kol, bataklık kolları ayrıştırılmadı.",
     [("eflak", "osmanli", "1829-09-14", "1859-02-05"), ("romanya", "osmanli", "1859-02-05", "1878-07-13")], NE_NEHIR)

# 5) DALMACYA - BOSNA
BH = modern("BIH-HRV", 1)
dal = kes(BH, [17.58, 42.94], [16.20, 44.21], 25)
seri("av-dalmacya", dal, [16.6, 43.6], ["madzar", "kozl"], "C",
     "Linea Mocenigo'nun vekili bugünkü sınır (f yıl hassasiyeti 1721); kuzey ucu yaklaşık.",
     [("venedik", "osmanli", "1721-01-01", "1797-05-12"), ("habsburg", "osmanli", "1815-12-31", "1878-07-13")])
seri("av-dubrovnik", modern("BIH-HRV", 2), [18.0, 42.7], ["sutor", "kozl"], "C",
     "Dubrovnik - Hersek sınırı; Sutorina (bugün Karadağ) ayrıştırılmadı.",
     [("dubrovnik", "osmanli", "1699-01-26", "1808-01-31"), ("habsburg", "osmanli", "1815-12-31", "1878-07-13")])
una = kes(BH, [16.20, 44.21], [16.93, 45.27], 25)
seri("av-hirvat-bosna", una, [15.3, 45.0], ["kozl"], "C", "Lika - Kordun - Una kesimi; modern hat vekil.",
     [("habsburg", "osmanli", "1791-08-04", "1878-07-13")])

# 6) DINYESTER
DN = ("Dniester",)
hotin = nehir(DN, [26.42, 48.53], [27.60, 48.45], 20)
orta = nehir(DN, [27.60, 48.45], [29.15, 47.35], 20)
seri("av-dinyester", hotin + orta[1:], [27.5, 49.0], ["dnis", "podil"], "D",
     "nehir boyunca fiilî sınır; 1672-1699 (Podolya Osmanlı) yazılmadı.",
     [("lehistan", "bogdan", "1600-01-01", "1672-01-01"), ("lehistan", "bogdan", "1699-01-26", "1711-01-01")], NE_NEHIR)
seri("av-dinyester-hotin", hotin, [27.0, 49.0], ["dnis", "hotin", "podil"], "D", "Hotin (Osmanlı) karşısı.",
     [("lehistan", "osmanli", "1711-01-01", "1793-01-23"), ("rusya", "osmanli", "1793-01-23", "1812-05-28")], NE_NEHIR)
seri("av-dinyester-orta", orta, [28.3, 48.6], ["dnis", "podil"], "D", "nehir boyunca fiilî sınır.",
     [("lehistan", "bogdan", "1711-01-01", "1793-01-23"), ("rusya", "bogdan", "1793-01-23", "1812-05-28")], NE_NEHIR)

# KAYNAGI OKUNAMAYANLAR: yazilmaz, index'e baglanmaz; denetim listesine gider.
bekle("Fransa-İspanya Pireneler", "fransa-cumhuriyet~ispanya", "1815-12-31", "1868-01-01", "Bayonne tahdidine dair kaynak açılamadı (ehne zaman aşımı, uc3m 403, tesisenred DNS)")
bekle("Ticino", "sardinya-piyemonte~lombardiya-venedik", "1815-12-31", "1859-11-10", "Viyana md. 95 Ticino'yu Sardinya sınırı olarak adlandırmıyor")
bekle("Sava Una-Drina", "osmanli~macaristan-habsburg", "1815-12-31", "1878-07-13", "dönem için okunmuş kaynak yok")
bekle("Sava Sirem", "osmanli/sirbistan~macaristan-habsburg", "1815-12-31", "1918-11-16", "okunmuş kaynak yok")
bekle("Tuna Belgrad-Orşova", "sirbistan~habsburg", "1833-01-01", "1918-11-12", "okunmuş kaynak yok")
bekle("Tuna Orşova-Timok", "sirbistan~eflak/romanya", "1833-01-01", "1918-12-01", "okunmuş kaynak yok")
bekle("Drina 1878 öncesi", "sirbistan-prensligi~osmanli", "1833-01-01", "1878-07-13", "Berlin 'mevcut hat' der; başlangıç tarihi okunmadı")
bekle("Timok 1878 öncesi", "sirbistan-prensligi~osmanli", "1833-01-01", "1878-07-13", "başlangıç tarihi okunmadı (TDV WebFetch'e 403)")
bekle("Eflak Tuna 1829 öncesi", "eflak~osmanli", "1600-01-01", "1829-09-14", "açık sınır tarifi okunmadı; Turnu/Yergöğü/İbrail reayaları ayrıca kesilmeli")


def suz(kayitlar):
    """17.12 f/t dogrulamasi (denetim/HAT-FT-CIKAN-EMRELIC-1217.tsv): cikan kayit geri gelmez,
    kalanin uclari ve tarih_dayanak'i suzgecten alinir. Suzgecte olmayan yeni kayit yazilmaz."""
    with open(os.path.join(KOK, "arac", "hat_avrupa_suzgec.json"), encoding="utf-8") as fh:
        sz = json.load(fh)
    yeni = []
    for k in kayitlar:
        if k["id"] in sz["cikan"]:
            continue
        if k["id"] not in sz["kalan"]:
            raise SystemExit("suzgecte yok (tarihleri dogrulanmadi): " + k["id"])
        k.update(sz["kalan"][k["id"]])
        yeni.append(k)
    return yeni


if __name__ == "__main__":
    ids = [k["id"] for k in KAYITLAR]
    assert len(ids) == len(set(ids)), [i for i in ids if ids.count(i) > 1]
    bas = [
        "// -*- coding: utf-8 -*-",
        "// data/d_sinirlar_erken_avrupa.js - Avrupa ve Balkanlar sınır hatları, 1600-1923",
        "// Üretici: arac/hat_avrupa.py - ELLE DÜZENLEME, yeniden üret. Şema: denetim/SEMA-D-0916.md",
        "// Geometri: Natural Earth 10m (kamu malı). Her kayıtta dayanak = 16.12.2026'da okunan kaynak.",
        "// Kaynağı okunamayanlar: denetim/HAT-AVRUPA-KAYNAKSIZ-1216.tsv (bağlı değil).",
        "window.D_SINIRLAR_ERKEN_AVRUPA = [",
    ]
    KAYITLAR[:] = suz(KAYITLAR)
    govde = ",\n".join(json.dumps(k, ensure_ascii=False, separators=(",", ":")) for k in KAYITLAR)
    with open(os.path.join(KOK, "data", "d_sinirlar_erken_avrupa.js"), "w", encoding="utf-8", newline="\n") as fh:
        fh.write("\n".join(bas) + "\n" + govde + "\n];\n")
    with open(os.path.join(KOK, "denetim", "HAT-AVRUPA-KAYNAKSIZ-1216.tsv"), "w", encoding="utf-8", newline="\n") as fh:
        fh.write("hat\ttaraflar\tf\tt\tneden_yazilmadi\n" + "".join("\t".join(b) + "\n" for b in BEKLEYEN))
    print(len(KAYITLAR), "kayit;", len(BEKLEYEN), "bekleyen")
