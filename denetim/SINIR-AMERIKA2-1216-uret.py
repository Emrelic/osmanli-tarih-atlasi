#!/usr/bin/env python3
"""data/d_sinirlar_amerika2.js ureticisi (16.12.2026).

Geometri yalniz veri-kaynak/ Natural Earth 10m (kamu mali) ve antlasmanin
kendi paralel/meridyeninden; koordinat uydurulmaz.
Kullanim: py denetim/SINIR-AMERIKA2-1216-uret.py
"""
import json
import math


def oku(y):
    with open(y, encoding="utf-8") as f:
        return json.load(f)


ADM = oku("veri-kaynak/ne_10m_admin_0_countries.geojson")["features"]
NEH = oku("veri-kaynak/ne_10m_rivers.geojson")["features"]


def yuvar(p):
    return [round(p[0], 4), round(p[1], 4)]


def halkalar(ad):
    g = next(f for f in ADM if f["properties"]["ADMIN"] == ad)["geometry"]
    pl = g["coordinates"] if g["type"] == "MultiPolygon" else [g["coordinates"]]
    return [p[0] for p in pl]


def ortak(a, b):
    """A ile B'nin ortak sinir zincirleri (NE topolojisi: ayni koseler)."""
    bk = {tuple(yuvar(p)) for h in halkalar(b) for p in h}
    out = []
    for h in halkalar(a):
        h = h[:-1]
        var = [tuple(yuvar(p)) in bk for p in h]
        if all(var):
            out.append([yuvar(p) for p in h + h[:1]])
            continue
        i0 = var.index(False)
        h, var = h[i0:] + h[:i0], var[i0:] + var[:i0]
        z = []
        for p, v in zip(h + [h[0]], var + [False]):
            if v:
                z.append(yuvar(p))
            else:
                if len(z) > 1:
                    out.append(z)
                z = []
    return out


def parcala(zincirler, kosul):
    """kosula uyan ardisik kose dilimleri; en az 2 kose."""
    out = []
    for z in zincirler:
        d = []
        for p in z + [None]:
            if p is not None and kosul(p):
                d.append(p)
            else:
                if len(d) > 1:
                    out.append(d)
                d = []
    return out


def km(a, b):
    c = math.cos(math.radians((a[1] + b[1]) / 2))
    return 111.2 * math.hypot((a[0] - b[0]) * c, a[1] - b[1])


def uzunluk(h):
    return sum(km(h[i], h[i + 1]) for i in range(len(h) - 1))


def nehir_parcalari(*adlar):
    out = []
    for f in NEH:
        if "%s %s" % (f["properties"].get("name"), f["properties"].get("featurecla")) in adlar:
            g = f["geometry"]
            out += g["coordinates"] if g["type"] == "MultiLineString" else [g["coordinates"]]
    return [[yuvar(p) for p in s] for s in out]


def zincirle(parca, bas):
    """bas noktasina en yakin uctan baslayip en yakin ucla ekler (<15 km)."""
    kalan = [list(p) for p in parca]
    yol = []
    uc = bas
    while kalan:
        d, i, ters = min((km(uc, p[-1 if t else 0]), i, t)
                         for i, p in enumerate(kalan) for t in (False, True))
        if yol and d > 15:
            break
        p = kalan.pop(i)
        if ters:
            p.reverse()
        yol += p
        uc = yol[-1]
    return yol


def kesisim_boylam(h, lon):
    for i in range(len(h) - 1):
        a, b = h[i], h[i + 1]
        if (a[0] - lon) * (b[0] - lon) <= 0 and a[0] != b[0]:
            t = (lon - a[0]) / (b[0] - a[0])
            return i, [round(lon, 4), round(a[1] + t * (b[1] - a[1]), 4)]
    raise SystemExit("boylam kesisimi yok %s" % lon)


def paralel_kesisim(halka_listesi, lat):
    xs = []
    for h in halka_listesi:
        for i in range(len(h) - 1):
            a, b = h[i], h[i + 1]
            if (a[1] - lat) * (b[1] - lat) <= 0 and a[1] != b[1]:
                xs.append(a[0] + (lat - a[1]) / (b[1] - a[1]) * (b[0] - a[0]))
    return xs


def nehre_yakin(zincirler, nehirler, tol_km):
    pts = [p for s in nehirler for p in s]
    return parcala(zincirler, lambda p: any(abs(p[1] - q[1]) < 0.2 and km(p, q) < tol_km for q in pts))


def yonle(h, eksen, artan):
    return h if (h[-1][eksen] > h[0][eksen]) == artan else h[::-1]


NE_BORDER = "Natural Earth 10m (kamu mali) admin-0 bugunku %s siniri (vekil)"
KAYIT = []


def kayit(kid, taraflar, f, t, sinif, sol, hat, not_, kaynak_geo, dayanak, kesin=10):
    KAYIT.append({
        "id": kid, "taraflar": taraflar, "f": f, "t": t,
        "kategori": "C" if sinif == "C" else "D", "sinif": sinif,
        "sinif_not": not_, "sol_taraf": sol, "hat": hat,
        "uzunluk_km": round(uzunluk(hat), 1), "geometri_kaynagi": kaynak_geo,
        "kesinlik_km": kesin,
        "kesinlik_not": "OLCULMEDI, tahmin; bugunku geometri donem hattinin vekili (yaklasik)",
        "dayanak": [dict(d, kaynak="metin bu turda OKUNMADI; madde icerigi genel bilgiden, teyit bekliyor")
                    for d in dayanak],
        "not": "hat-amerika2 16.12.2026"})


def coklu(onek, taraflar, f, t, sinif, sol, hatlar, not_, geo, dayanak, kesin=10, en_az=20):
    n = 0
    for h in sorted(hatlar, key=uzunluk, reverse=True):
        if uzunluk(h) < en_az:
            continue
        n += 1
        kayit("%s-%d" % (onek, n), taraflar, f, t, sinif, sol, h, not_, geo, dayanak, kesin)
    if not n:
        raise SystemExit("bos hat: " + onek)


# 1) Adams-Onis 1819 (onay teatisi 22.02.1821)
sab = zincirle(nehir_parcalari("Sabine River", "Sabine Lake Centerline"), [-93.85, 29.9])
i32 = next(i for i in range(len(sab) - 1) if sab[i][1] <= 32 <= sab[i + 1][1])
a, b = sab[i32], sab[i32 + 1]
p32 = [round(a[0] + (32 - a[1]) / (b[1] - a[1]) * (b[0] - a[0]), 4), 32.0]
red = zincirle(nehir_parcalari("Red River", "Red Lake Centerline"), [-92.0, 31.0])
red = [p for p in red if p[1] < 36]
ir, pr = kesisim_boylam(red, p32[0])
i100, p100 = kesisim_boylam(red, -100.0)
red_bati = yonle([pr] + red[min(ir, i100) + 1:max(ir, i100) + 1] + [p100]
                 if ir < i100 else [p100] + red[i100 + 1:ir + 1] + [pr], 0, False)
ark = zincirle(nehir_parcalari("Arkansas River"), [-91.1, 33.8])
ja, pa = kesisim_boylam(ark, -100.0)
ark_ust = [pa] + ark[ja + 1:]
dogu = sab[:i32 + 1] + [p32] + red_bati
orta = [p100] + ark_ust
bas = ark_ust[-1]
kiyi = min(x for x in paralel_kesisim(halkalar("United States of America"), 42.0) if -130 < x < -120)
bati = [bas, [bas[0], 42.0], [round(kiyi, 4), 42.0]]
AO = [{"ad": "Adams-Onis (Transcontinental) Antlasmasi", "madde": "md. 3", "tarih": "1819-02-22", "tur": "antlasma"}]
GEO_AO = ("Natural Earth 10m nehir orta hatlari (Sabine, Red, Arkansas) + antlasmanin meridyen/paraleli "
          "(32 K'den kuzeye, 100 B, Arkansas kaynagindan 42 K)")
NOT_AO = "Antlasma nehirlerin bir kiyisini sinir yapar; orta hat bugunku yataktir (yaklasik)."
ES = ("es", "yeni-ispanya", "1821-02-22", "1821-09-27")
for kid, hat, donemler in (
        ("dogu", dogu, (ES, ("mx", "meksika", "1821-09-27", "1836-03-02"),
                        ("tx", "teksas-cumhuriyeti", "1836-03-02", "1845-12-29"))),
        ("orta", orta, (ES, ("mx", "meksika", "1821-09-27", "1836-03-02"))),
        ("bati", bati, (ES, ("mx", "meksika", "1821-09-27", "1848-05-30")))):
    for k, devlet, f, t in donemler:
        ek = ""
        if k == "tx":
            ek = " Teksas donemi: 1838 ABD-Teksas sozlesmesi ayni hatti teyit etti (okunmadi)."
        if kid == "orta":
            ek = " 1836 sonrasi Teksas iddiasi nedeniyle cizilmedi."
        if kid == "bati":
            ek = " Arkansas kaynagi NE nehir ucudur; 1836-45 arasi kaynak-42 K seridinde Teksas iddiasi vardi."
        kayit("a2-ao-%s-%s" % (kid, k), ["abd", devlet], f, t, "E", devlet, hat, NOT_AO + ek, GEO_AO, AO, 15)

# 2) Mississippi 1763-1795 (mevcut e1795 geometrisi)
with open("data/d_sinirlar_erken_amerika.js", encoding="utf-8") as fh:
    ms = next(json.loads(s.rstrip().rstrip(",")) for s in fh
              if s.startswith('{"id":"e1795-us-es-mississippi"'))["hat"]
GEO_MS = "d_sinirlar_erken_amerika.js e1795-us-es-mississippi geometrisi (NE Mississippi, 31 K'den kuzeye)"
kayit("a2-1763-bna-es-mississippi", ["ingiliz-kuzey-amerika", "ispanya"], "1763-02-10", "1783-09-03", "E", "ispanya", ms,
      "Paris 1763: Mississippi orta hatti; bati Louisiana 1762 Fontainebleau ile Ispanya'ya (fiili teslim 1766). "
      "31 K guneyi (Iberville) cizilmedi.", GEO_MS,
      [{"ad": "Paris Antlasmasi (1763)", "madde": "md. 7", "tarih": "1763-02-10", "tur": "antlasma"}])
kayit("a2-1783-us-es-mississippi", ["abd", "ispanya"], "1783-09-03", "1795-10-27", "C", "ispanya", ms,
      "Paris 1783 ABD-Britanya hatti; Ispanya 1795 Pinckney'ye kadar kabul etmedi (bu yuzden C).", GEO_MS,
      [{"ad": "Paris Antlasmasi (1783)", "madde": "md. 2", "tarih": "1783-09-03", "tur": "antlasma"}])

# 3) Bolivya-Sili 24 G paraleli (1866, 1874)
x_kiyi = min(paralel_kesisim(halkalar("Chile"), -24.0))
x_and = max(paralel_kesisim(ortak("Chile", "Argentina"), -24.0))
kayit("a2-1866-bo-cl-24g", ["bolivya-cumhuriyeti", "sili-cumhuriyeti"], "1866-08-10", "1879-02-14", "E",
      "bolivya-cumhuriyeti", [[round(x_kiyi, 4), -24.0], [round(x_and, 4), -24.0]],
      "24 G paraleli (1866; 1874 teyit). Dogu ucu bugunku Sili-Arjantin sinirinin kestigi nokta (vekil). "
      "t: Sili'nin Antofagasta isgali.", "antlasma paraleli + NE kiyi/And kesisimi",
      [{"ad": "Sili-Bolivya Sinir Antlasmasi (1866)", "madde": "md. 1", "tarih": "1866-08-10", "tur": "antlasma"},
       {"ad": "Sili-Bolivya Antlasmasi (1874)", "madde": "md. 1", "tarih": "1874-08-06", "tur": "antlasma"}])

# 4) Bolivya-Brezilya Guapore-Mamore (Ayacucho 1867)
z = [yonle(h, 0, False) for h in
     nehre_yakin(ortak("Bolivia", "Brazil"), nehir_parcalari("Guaporé River", "Mamoré River"), 6)]
for k, devlet, f, t in (("imp", "brezilya-imparatorlugu", "1867-03-27", "1889-11-15"),
                        ("cum", "brezilya-cumhuriyeti", "1889-11-15", "1904-03-10")):
    coklu("a2-1867-bo-br-%s" % k, ["bolivya-cumhuriyeti", devlet], f, t, "E", "bolivya-cumhuriyeti", z,
          "Ayacucho 1867: Guapore-Mamore nehir kesimi (bugunku sinirla ortusur). Obur kesimler cizilmedi.",
          NE_BORDER % "Bolivya-Brezilya",
          [{"ad": "Ayacucho Antlasmasi (Brezilya-Bolivya)", "madde": "md. 2", "tarih": "1867-03-27", "tur": "antlasma"}],
          8, 50)

# 5) Brezilya-Uruguay (1851)
z = parcala(ortak("Uruguay", "Brazil"), lambda p: not (-53.65 < p[0] < -53.0 and -33.1 < p[1] < -32.15))
z = [yonle(h, 0, True) for h in z]
for k, devlet, f, t in (("imp", "brezilya-imparatorlugu", "1851-10-12", "1889-11-15"),
                        ("cum", "brezilya-cumhuriyeti", "1889-11-15", "1909-10-30")):
    coklu("a2-1851-br-uy-%s" % k, [devlet, "uruguay-cumhuriyeti"], f, t, "E", devlet, z,
          "1851 sinir antlasmasi (Chui-Yaguaron-Quarai). Mirim golu kesimi cikarildi (1909'da degisti). Rincon de Artigas ve Isla Brasilera tartismali: hat fiili cizgidir.",
          NE_BORDER % "Brezilya-Uruguay",
          [{"ad": "Brezilya-Uruguay Sinir Antlasmasi (1851)", "madde": "md. 3", "tarih": "1851-10-12", "tur": "antlasma"}],
          10, 40)

# 6) Arjantin-Uruguay: Uruguay nehri (kuzeye giderken bati = Arjantin)
z = [yonle(h, 1, True) for h in
     nehre_yakin(ortak("Uruguay", "Argentina"), nehir_parcalari("Uruguay River"), 8)]
coklu("a2-1828-ar-uy", ["arjantin-cumhuriyeti", "uruguay-cumhuriyeti"], "1828-08-27", "1923-10-29", "C",
      "arjantin-cumhuriyeti", z,
      "Uruguay nehri: Uruguay'in bagimsizligindan beri fiili sinir; ada aidiyeti ve su hatti 1961'e kadar antlasmasiz (C).",
      NE_BORDER % "Arjantin-Uruguay",
      [{"ad": "Montevideo On Baris Sozlesmesi (1828)", "madde": "Uruguay'in bagimsizligi; sinir tarif etmez",
        "tarih": "1828-08-27", "tur": "antlasma"}], 10, 30)

# 7) Arjantin-Sili 1881
ac = ortak("Chile", "Argentina")
SILI81 = [{"ad": "Sili-Arjantin Sinir Antlasmasi (1881)", "madde": "md. 1-3", "tarih": "1881-07-23", "tur": "antlasma"}]
for k, kosul, sol, eksen, artan, not_ in (
        # kuzeye giderken bati (sol) = Sili
        ("and", lambda p: -40 <= p[1] <= -27, "sili-cumhuriyeti", 1, True,
         "And su bolumu, 27-40 G. 27 G kuzeyi (Puna, 1899) ve 40 G guneyi (1902 hakemligi) ihtilafli, cizilmedi."),
        # batiya giderken guney (sol) = Sili
        ("52g", lambda p: -52.7 <= p[1] <= -51.9 and -71.9 <= p[0] <= -68.3, "sili-cumhuriyeti", 0, False,
         "Dungeness-And arasi (52 G cevresi), md. 2."),
        # guneye giderken dogu (sol) = Arjantin
        ("ates", lambda p: -54.9 <= p[1] <= -52.6 and -68.75 <= p[0] <= -68.3, "arjantin-cumhuriyeti", 1, False,
         "Ates Topragi meridyeni (Espiritu Santo burnundan Beagle'a), md. 3.")):
    coklu("a2-1881-ar-cl-%s" % k, ["arjantin-cumhuriyeti", "sili-cumhuriyeti"], "1881-07-23", "1902-11-20", "E",
          sol, [yonle(h, eksen, artan) for h in parcala(ac, kosul)],
          not_ + " Bugunku sinir vekili.", NE_BORDER % "Arjantin-Sili", SILI81, 10, 30)

# 8) Guyanalar: Corantijn alt mecrasi (guneyden kuzeye degil, kuzeye giderken bati = Guyana)
z = nehre_yakin(ortak("Guyana", "Suriname"), nehir_parcalari("Courantyne River", "Corantijn River"), 8)
z = [yonle(h, 1, True) for h in parcala(z, lambda p: p[1] >= 3.5)]
for k, t1, t2, f, t in (("brit", "ingiliz-guyanasi", "hollanda-guyanasi", "1831-01-01", "1966-05-26"),
                        ("guy", "guyana", "hollanda-guyanasi", "1966-05-26", "1975-11-25")):
    coklu("a2-gy-sr-%s" % k, [t1, t2], f, t, "C", t1, z,
          "Corantijn alt mecrasi: fiili sinir (1799 valiler uzlasisi onaylanmadi). "
          "Ust kesim (New River ucgeni) ihtilafli, cizilmedi.",
          NE_BORDER % "Guyana-Surinam",
          [{"ad": "1799 Corantijn valiler uzlasisi (onaylanmamis)", "madde": "-", "tarih": "1799-01-01", "tur": "uzlasi"}],
          8, 30)

with open("data/d_sinirlar_amerika2.js", "w", encoding="utf-8") as f:
    f.write("// data/d_sinirlar_amerika2.js - SINIR HATLARI 1763-1975, Kuzey ve Guney Amerika ek (16 Aralik 2026)\n")
    f.write("// Uretici: denetim/SINIR-AMERIKA2-1216-uret.py - ELLE DUZENLEME. Sema: denetim/SEMA-D-0916.md\n")
    f.write("window.D_SINIRLAR_AMERIKA2 = [\n")
    f.write(",\n".join(json.dumps(k, ensure_ascii=False, separators=(",", ":")) for k in KAYIT))
    f.write("\n];\n")
for k in KAYIT:
    h = k["hat"]
    print(k["id"], k["f"], k["uzunluk_km"], len(h), h[0], h[-1])
