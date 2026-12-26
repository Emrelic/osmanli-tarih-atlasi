# -*- coding: utf-8 -*-
"""Post-it #442-#445 #462 #463: 2000'de eksik sinir hatlari ve kapsama noktalari.

Kullanim (depo kokunden): python arac/harita2000_postit442.py <GeoNames cities500.txt> <DZ.txt> <TN.txt> <MR.txt>
Yazar: data/d_sinirlar_postit442.js, data/yerlesimler_postit_442.js
Ayrica data/d_sinirlar_2000.js icindeki d2000-ua-md hattindan Transdinyester kesimini cikarir.
Geometri: Natural Earth 10m admin-0 ortak siniri (kamu mali). CShapes ile bu turda OLCULMEDI.
"""
import io
import json
import math
import os
import sys

from shapely import make_valid
from shapely.geometry import LineString, Point, shape
from shapely.ops import linemerge, unary_union

KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ESKI = os.path.join(KOK, "data", "d_sinirlar_2000.js")
KUZEY, GUNEY = 48.14, 46.54  # Transdinyester dogu sinirinin yaklasik uclari (enlem)


def oku_ne():
    ne = json.load(open(os.path.join(KOK, "veri-kaynak", "ne_10m_admin_0_countries.geojson"), encoding="utf-8"))
    return {f["properties"]["ADMIN"]: make_valid(shape(f["geometry"])) for f in ne["features"]}


def parcalar(g):
    if g.geom_type == "LineString":
        return [g]
    out = []
    for x in getattr(g, "geoms", []):
        out += parcalar(x)
    return out


def ortak(N, a, b):
    ham = parcalar(N[a].boundary.intersection(N[b].boundary))
    m = linemerge(ham) if len(ham) > 1 else ham[0]
    return sorted([p for p in parcalar(m) if p.length > 0.05], key=lambda p: -p.length)


def uzunluk(c):
    return sum(math.hypot((x2 - x1) * 111.32 * math.cos(math.radians((y1 + y2) / 2)), (y2 - y1) * 110.57)
               for (x1, y1), (x2, y2) in zip(c, c[1:]))


def kayit(kid, a, b, f, coords, not_):
    c = [[round(x, 4), round(y, 4)] for x, y in coords]
    return {"id": kid, "taraflar": [a, b], "f": f, "t": "2000-12-31", "kategori": "D", "sinif": "E",
            "sinif_not": "E: hat kesin, tanima kaniti tablosu 2000'i kapsamaz", "sol_taraf": a, "hat": c,
            "uzunluk_km": round(uzunluk(c), 1),
            "geometri_kaynagi": "Natural Earth 10m admin-0 ortak siniri (kamu mali; BUGUNKU cizgi); CShapes ile OLCULMEDI",
            "degisti": {"deger": False, "kaynak": "olculmedi", "not": "2000'den bugune degisim olculmedi"},
            "tahdit": {"t": None, "not": "yerinde isaretleme tarihi arastirilmadi"},
            "kesinlik_km": 5.0, "kesinlik_not": "NE 10m ince olcek (~1:10M); milimetrik degil",
            "dayanak": [{"ad": "antlasma metni OKUNMADI; f = iki kunyenin ortak baslangici", "tur": "beyan"}],
            "not": not_}


def hatlar(N):
    out = []
    for kid, na, nb, ta, tb, f in [
        ("p442-at-hu", "Austria", "Hungary", "avusturya-ikinci-cumhuriyet", "macaristan-naiplik", "1945-04-27"),
        ("p442-sk-hu", "Slovakia", "Hungary", "slovakya", "macaristan-naiplik", "1993-01-01"),
        ("p462-eh-mr", "Western Sahara", "Mauritania", "sahra-arap-demokratik-cumhuriyeti", "moritanya", "1976-02-27"),
        ("p462-eh-dz", "Western Sahara", "Algeria", "sahra-arap-demokratik-cumhuriyeti", "cezayir", "1976-02-27"),
    ]:
        for i, p in enumerate(ortak(N, na, nb), 1):
            out.append(kayit("%s-%d" % (kid, i), ta, tb, f, list(p.coords), "post-it #442/#463"))
    return out


def transdinyester(N):
    """UA-MD hattini kuzey / Transdinyester / guney diye ucge boler."""
    satirlar = io.open(ESKI, encoding="utf-8").read().split("\n")
    i = next(k for k, s in enumerate(satirlar) if s.startswith('{"id":"d2000-ua-md"'))
    o = json.loads(satirlar[i].rstrip(","))
    c = o["hat"]
    # hat kuzeybatidan guneye akar; 28. boylamin dogusundaki kesimde enlem esiklerini bul
    bas = next(k for k, (x, y) in enumerate(c) if x > 28.2 and y <= KUZEY)
    son = next(k for k in range(bas, len(c)) if c[k][1] <= GUNEY)
    kuzey, orta, guney = c[:bas + 1], c[bas:son + 1], c[son:]
    o["hat"], o["uzunluk_km"] = kuzey, round(uzunluk(kuzey), 1)
    o["not"] = "post-it #445: Transdinyester kesimi p445-* kayitlarina ayrildi; bu kayit kuzey kesim"
    satirlar[i] = json.dumps(o, ensure_ascii=False, separators=(",", ":")) + ","
    io.open(ESKI, "w", encoding="utf-8", newline="\n").write("\n".join(satirlar))
    sinir_not = "post-it #445; kesim uclari enlem %s / %s ile YAKLASIK secildi" % (KUZEY, GUNEY)
    return [kayit("p445-ua-transdinyester", "ukrayna", "transdinyester", "1991-08-24", orta, sinir_not),
            kayit("p445-ua-md-guney", "ukrayna", "moldova", "1991-12-26", guney, "post-it #445: guney kesim")]


# (GeoNames ulke, ad, atlasta ad, devlet, baslangic, not no)
AT, CZ, SK = ("avusturya-ikinci-cumhuriyet", "1945-04-27"), ("cekya", "1993-01-01"), ("slovakya", "1993-01-01")
DE, HU = ("almanya-birlesik", "1990-10-03"), ("macaristan-naiplik", "1947-02-10")
MD, UA = ("moldova", "1991-08-27"), ("ukrayna", "1991-08-24")
TD = ("transdinyester", "1990-09-02")
DZ, TN = ("cezayir", "1962-07-05"), ("tunus", "1956-03-20")
MR, ML = ("moritanya", "1960-11-28"), ("mali", "1960-09-22")

NOKTA = [
    ("AT", "Korneuburg", AT, 442), ("AT", "Gänserndorf", AT, 442), ("AT", "Mistelbach", AT, 442),
    ("AT", "Hohenau an der March", AT, 442), ("AT", "Hainburg an der Donau", AT, 443), ("AT", "Kittsee", AT, 443),
    ("CZ", "Mikulov", CZ, 442), ("CZ", "Břeclav", CZ, 442), ("CZ", "Hodonín", CZ, 442),
    ("SK", "Malacky", SK, 442), ("SK", "Kúty", SK, 442),
    ("HU", "Rajka", HU, 443),
    ("DE", "Neureichenau", DE, 444), ("DE", "Haidmühle", DE, 444), ("DE", "Wegscheid", DE, 444),
    ("CZ", "Volary", CZ, 444), ("AT", "Ulrichsberg", AT, 444),
    ("MD", "Camenca", TD, 445), ("MD", "Hryhoriopol|Grigoriopol", TD, 445), ("MD", "Dnestrovsc", TD, 445),
    ("MD", "Rezina", MD, 445), ("MD", "Criuleni", MD, 445), ("MD", "Anenii Noi", MD, 445),
    ("MD", "Căuşeni", MD, 445), ("MD", "Şoldăneşti", MD, 445),
    ("UA", "Kodyma", UA, 445), ("UA", "Okny", UA, 445), ("UA", "Velyka Mykhaylivka", UA, 445),
    ("UA", "Rozdilna", UA, 445),
    ("DZ", "#2487682", DZ, 462), ("DZ", "#12719645", DZ, 462), ("DZ", "#2483876", DZ, 462),
    ("DZ", "#2505776", DZ, 462),
    ("TN", "El Borma", TN, 462), ("TN", "#2565649", TN, 462), ("TN", "#2565911", TN, 462),
    ("MR", "Bîr Mogreïn", MR, 463), ("MR", "#2381768", MR, 463), ("MR", "#2380588", MR, 463),
    ("MR", "Fderîck", MR, 463), ("MR", "Zouérat", MR, 463), ("MR", "Ouadane", MR, 463),
    ("MR", "Akjoujt", MR, 463), ("MR", "Nouâmghâr", MR, 463),
    ("ML", "Taoudenni", ML, 463),
]

# GeoNames ham adi okur diline uymayanlar
GORUNEN = {"#2487682": "Bordj Messouda", "#12719645": "El Borma (Cezayir)", "#2483876": "Bir Rebaa",
           "#2505776": "Rhourd el Baguel", "#2565649": "Lorzot", "#2565911": "Bir Zar",
           "#2381768": "Aïn Ben Tili", "#2380588": "Chegga", "El Borma": "El Borma (Tunus)",
           "Hryhoriopol|Grigoriopol": "Grigoriopol", "Velyka Mykhaylivka": "Velyka Mykhailivka"}

NE_ADI = {"AT": "Austria", "CZ": "Czechia", "SK": "Slovakia", "HU": "Hungary", "DE": "Germany", "MD": "Moldova",
          "UA": "Ukraine", "DZ": "Algeria", "TN": "Tunisia", "MR": "Mauritania", "ML": "Mali"}


def noktalar(N, yollar):
    bulunan = {}
    for yol in yollar:
        for l in io.open(yol, encoding="utf-8"):
            r = l.rstrip("\n").split("\t")
            for cc, ad, _, _ in NOKTA:
                if r[8] != cc:
                    continue
                if (ad.startswith("#") and r[0] == ad[1:]) or r[1] in ad.split("|"):
                    nufus = int(r[14] or 0)
                    if (cc, ad) not in bulunan or nufus > bulunan[(cc, ad)][3]:
                        bulunan[(cc, ad)] = (float(r[4]), float(r[5]), r[0], nufus)
    out, sorun = [], []
    for cc, ad, (d, f), no in NOKTA:
        if (cc, ad) not in bulunan:
            sorun.append("bulunamadi: %s %s" % (cc, ad))
            continue
        lat, lon, gid, _ = bulunan[(cc, ad)]
        if not N[NE_ADI[cc]].buffer(0.005).contains(Point(lon, lat)):
            sorun.append("NE ulke disi: %s %s" % (cc, ad))
            continue
        out.append({"ad": GORUNEN.get(ad, ad), "tur": "sehir", "lat": lat, "lon": lon, "g": 0, "k": 3, "sinir": True,
                    "kur": f, "kesinlik": "gun",
                    "neden": "kur: KURULUŞ DEĞİL — HARİTADA GÖRÜNME ALT SINIRI; yalnız post-it #%d kapsama boşluğu için" % no,
                    "s": [{"f": f, "t": "2000-12-31", "d": d,
                           "kaynak": "HARITA-442: çağdaş egemenlik (Natural Earth 10m admin-0); koordinat GeoNames %s; "
                                     "modern dilim, öncesi komşu peteklere kalır · BEYANLI YAKLAŞIKLIK" % gid}],
                    "d": [], "v": [], "kaynak": "koordinat: GeoNames %s" % gid})
    return out, sorun


def yaz(yol, baslik, degisken, kayitlar):
    with io.open(yol, "w", encoding="utf-8", newline="\n") as fh:
        fh.write("// -*- coding: utf-8 -*-\n// %s\nwindow.%s = [\n" % (baslik, degisken))
        fh.write(",\n".join(json.dumps(k, ensure_ascii=False, separators=(",", ":")) for k in kayitlar))
        fh.write("\n];\n")


if __name__ == "__main__":
    N = oku_ne()
    pts, sorun = noktalar(N, sys.argv[1:])
    print("\n".join(sorun))
    h = hatlar(N) + transdinyester(N)
    yaz(os.path.join(KOK, "data", "d_sinirlar_postit442.js"),
        "data/d_sinirlar_postit442.js - URETILDI: arac/harita2000_postit442.py - ELLE DUZENLEME",
        "D_SINIRLAR_POSTIT442", h)
    yaz(os.path.join(KOK, "data", "yerlesimler_postit_442.js"),
        "YERLESIMLER_POSTIT_442 - post-it #442-#445 #462 #463: 2000 kapsama noktalari",
        "YERLESIMLER_POSTIT_442", pts)
    for x in h:
        print(x["id"], x["uzunluk_km"])
    print(len(pts), "nokta")
