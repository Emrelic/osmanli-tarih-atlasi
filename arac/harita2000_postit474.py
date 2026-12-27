# -*- coding: utf-8 -*-
"""Post-it #474 — Kıbrıs: 1974 ateşkes hattı ve İngiliz Egemen Üs sınırları.

Natural Earth 10m admin-0'daki ortak köşelerden hat çıkarır ve
data/d_sinirlar_postit474.js üretir. Kullanım: py arac/harita2000_postit474.py
"""
import io
import json
import os

KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
NE = os.path.join(KOK, "veri-kaynak", "ne_10m_admin_0_countries.geojson")
CIKTI = os.path.join(KOK, "data", "d_sinirlar_postit474.js")


def halkalar(g):
    cokgen = [g["coordinates"]] if g["type"] == "Polygon" else g["coordinates"]
    return [p[0] for p in cokgen]


def yukle():
    with io.open(NE, encoding="utf-8") as f:
        fc = json.load(f)
    out = {}
    for ft in fc["features"]:
        ad = ft["properties"].get("ADMIN") or ft["properties"].get("admin")
        out[ad] = halkalar(ft["geometry"])
    return out


def anahtar(p):
    return (round(p[0], 6), round(p[1], 6))


def ortak_hatlar(a, komsular):
    """a'nın halkalarında iki ucu da komşulardan birine ait ardışık kenar zincirleri."""
    kume = set(anahtar(p) for h in komsular for p in h)
    hatlar = []
    for h in a:
        d = h[:-1]
        n = len(d)
        ortak = [anahtar(d[i]) in kume and anahtar(d[(i + 1) % n]) in kume for i in range(n)]
        if not any(ortak):
            continue
        # zinciri ortak olmayan bir kenardan sonra başlat (halka başında bölünmesin)
        bas = next((i + 1 for i in range(n) if not ortak[i]), 0)
        cur = []
        for k in range(n):
            i = (bas + k) % n
            if ortak[i]:
                if not cur:
                    cur = [d[i]]
                cur.append(d[(i + 1) % n])
            elif cur:
                hatlar.append(cur)
                cur = []
        if cur:
            hatlar.append(cur)
    return [[[round(x, 4), round(y, 4)] for x, y in h] for h in hatlar if len(h) > 1]


def icinde(x, y, halka_listesi):
    ic = False
    for h in halka_listesi:
        for i in range(len(h) - 1):
            x1, y1 = h[i][0], h[i][1]
            x2, y2 = h[i + 1][0], h[i + 1][1]
            if (y1 > y) != (y2 > y) and x < (x2 - x1) * (y - y1) / (y2 - y1) + x1:
                ic = not ic
    return ic


def solda_mi(hat, halka_listesi):
    """İlerleme yönünün solundaki örnek noktaların çoğu bu gövdede mi?"""
    sol = sag = 0
    for p, q in zip(hat, hat[1:]):
        dx, dy = q[0] - p[0], q[1] - p[1]
        L = (dx * dx + dy * dy) ** 0.5
        if not L:
            continue
        mx, my = (p[0] + q[0]) / 2, (p[1] + q[1]) / 2
        ox, oy = -dy / L * 0.0005, dx / L * 0.0005
        sol += icinde(mx + ox, my + oy, halka_listesi)
        sag += icinde(mx - ox, my - oy, halka_listesi)
    assert sol != sag, "taraf belirsiz: %s" % hat[:2]
    return sol > sag


def main():
    u = yukle()
    kuzey = u["Northern Cyprus"]
    rum = u["Cyprus"] + u["Cyprus No Mans Area"]
    akr = u["Akrotiri Sovereign Base Area"]
    dek = u["Dhekelia Sovereign Base Area"]

    hat_kaynak = ("HARİTA-474: Natural Earth 10m admin-0 ortak sınır köşeleri · ")
    ateskes = (hat_kaynak + "1974 ateşkesi fiilî denetim hattı (BM ara bölgesinin Türk "
               "tarafı kenarı); hukukî sınır değildir")
    us = (hat_kaynak + "1960 Kıbrıs Kuruluş Antlaşması ile Birleşik Krallık'ta kalan "
          "Egemen Üs Bölgeleri sınırı (atlas künyesi akrotiri-dekelya, f 1960-08-16)")

    kayit = []

    def ekle(kimlik, hatlar, taraflar, govde0, f, t, sinif, kaynak):
        for i, h in enumerate(hatlar, 1):
            kayit.append({"id": "%s-%d" % (kimlik, i), "taraflar": taraflar, "f": f, "t": t,
                          "kategori": "D", "sinif": sinif,
                          "sol_taraf": taraflar[0] if solda_mi(h, govde0) else taraflar[1],
                          "hat": h, "kaynak": kaynak})

    ates = ortak_hatlar(kuzey, rum)
    # sinif E: hukukî sınır DEĞİL (kaynak metninde beyanlı). Varsayılan görünümde de
    # boyanın bu hatta dayanması için; israil-urdun ateşkes hatlarıyla aynı uygulama.
    ekle("p474-cy-ktfd", ates, ["kibris-turk-federe-devleti", "kibris-cumhuriyeti"],
         kuzey, "1975-02-13", "1983-11-15", "E", ateskes)
    ekle("p474-cy-kktc", ates, ["kktc", "kibris-cumhuriyeti"],
         kuzey, "1983-11-15", "2000-12-31", "E", ateskes)
    kd = ortak_hatlar(kuzey, dek)
    ekle("p474-ktfd-dek", kd, ["kibris-turk-federe-devleti", "akrotiri-dekelya"],
         kuzey, "1975-02-13", "1983-11-15", "E", ateskes)
    ekle("p474-kktc-dek", kd, ["kktc", "akrotiri-dekelya"],
         kuzey, "1983-11-15", "2000-12-31", "E", ateskes)
    ekle("p474-akr", ortak_hatlar(akr, rum), ["akrotiri-dekelya", "kibris-cumhuriyeti"],
         akr, "1960-08-16", "2000-12-31", "E", us)
    ekle("p474-dek", ortak_hatlar(dek, rum), ["akrotiri-dekelya", "kibris-cumhuriyeti"],
         dek, "1960-08-16", "2000-12-31", "E", us)

    with io.open(CIKTI, "w", encoding="utf-8", newline="\n") as f:
        f.write("// -*- coding: utf-8 -*-\n"
                "// data/d_sinirlar_postit474.js - URETILDI: arac/harita2000_postit474.py - "
                "ELLE DUZENLEME\n"
                "window.D_SINIRLAR_POSTIT474 = [\n")
        f.write(",\n".join(json.dumps(k, ensure_ascii=False, separators=(",", ":"))
                           for k in kayit))
        f.write("\n];\n")
    for k in kayit:
        print(k["id"], len(k["hat"]), k["hat"][0], k["hat"][-1])


if __name__ == "__main__":
    main()
