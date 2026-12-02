# -*- coding: utf-8 -*-
"""Eski ve yeni dolgu ciktisini DOSYADAN okuyup bagimsiz kiyaslar (dolgu.py'yi cagirmaz).

Her ornek tarihte: cins basina parca sayisi ve yaklasik alan; dolgu x dolgu ortusme (>= 1 km2) sayisi
ve alani. Alan yaklasiktir (enlem kosinusuyla duzeltilmis duz hesap).
"""
import json
import math
import re
import sys

import shapely
from shapely.geometry import Polygon
from shapely.ops import unary_union
from shapely.strtree import STRtree

sys.stdout.reconfigure(encoding="utf-8", errors="replace")
IS = r"C:\atlas-mac-tasima-is"
DOSYA = {"eski": IS + r"\dolgu_havva_400.js", "yeni": IS + r"\dolgu_havva_400_yeni_a.js"}


def oku(yol):
    s = open(yol, encoding="utf-8").read()
    d = {}
    for ad in ("DOLGU_PARCALAR", "DOLGU_PARCA_HALKA", "DOLGU"):
        m = re.search(r"window\.%s = " % ad, s)
        b = m.end()
        e = s.index(";\n", b) if ";\n" in s[b:] else len(s)
        d[ad] = json.loads(s[b:e].rstrip().rstrip(";"))
    return d


def gun(t):
    eksi = t.startswith("-")
    y, m, g = t.lstrip("-").split("-")
    return ((-int(y) if eksi else int(y)), int(m), int(g))


def km2(g):
    if g.is_empty:
        return 0.0
    lat = g.centroid.y
    return g.area * 111.32 * math.cos(math.radians(lat)) * 110.57


def geo(d, kayit):
    ps = []
    for pi in kayit["p"]:
        hl = d["DOLGU_PARCA_HALKA"][pi]
        dis = d["DOLGU_PARCALAR"][hl[0]]
        ic = [d["DOLGU_PARCALAR"][h] for h in hl[1:]]
        p = Polygon(dis, ic)
        if not p.is_valid:
            p = p.buffer(0)
        ps.append(p)
    return unary_union(ps) if len(ps) > 1 else ps[0]


veri = {ad: oku(yol) for ad, yol in DOSYA.items()}
for ad, d in veri.items():
    print(ad, "kayit", len(d["DOLGU"]), "parca", len(d["DOLGU_PARCA_HALKA"]), "halka", len(d["DOLGU_PARCALAR"]))

basl = sorted({gun(k["f"]) for d in veri.values() for k in d["DOLGU"]})
ornek = basl[::max(1, len(basl) // 40)]
print("ornek tarih sayisi", len(ornek), "ilk", ornek[0], "son", ornek[-1])

top = {ad: {"n": 0, "km2": 0.0, "ort_n": 0, "ort_km2": 0.0, "cins": {}} for ad in veri}
enbuyuk = {ad: [] for ad in veri}
for t in ornek:
    for ad, d in veri.items():
        akt = [k for k in d["DOLGU"] if gun(k["f"]) <= t < gun(k["t"])]
        gs = [geo(d, k) for k in akt]
        T = top[ad]
        for k, g in zip(akt, gs):
            a = km2(g)
            T["n"] += 1
            T["km2"] += a
            c = T["cins"].setdefault(k["c"], [0, 0.0])
            c[0] += 1
            c[1] += a
        if len(gs) > 1:
            ai, bi = STRtree(gs).query(gs, predicate="intersects")
            for a, b in zip(ai, bi):
                a, b = int(a), int(b)
                if a >= b:
                    continue
                x = gs[a].intersection(gs[b])
                k2 = km2(x) if x.geom_type in ("Polygon", "MultiPolygon", "GeometryCollection") else 0.0
                if k2 >= 1.0:
                    T["ort_n"] += 1
                    T["ort_km2"] += k2
                    if not x.buffer(-0.015).is_empty:        # dolgu.py olcutu: 1,5 x SADE_TOL ice tampon
                        T["kalin_n"] = T.get("kalin_n", 0) + 1
                        T["kalin_km2"] = T.get("kalin_km2", 0.0) + k2
                    if akt[a]["k"] != akt[b]["k"]:
                        T["farkli_n"] = T.get("farkli_n", 0) + 1
                        T["farkli_km2"] = T.get("farkli_km2", 0.0) + k2
                    enbuyuk[ad].append((k2, t, akt[a]["k"], akt[a]["c"], akt[b]["k"], akt[b]["c"]))

for ad, T in top.items():
    print()
    print(ad, "| ornek tarihlerde toplam: parca-tarih", T["n"], "alan %.0f km2" % T["km2"])
    for c, (n, a) in sorted(T["cins"].items()):
        print("   %-11s %6d parca-tarih  %12.0f km2" % (c, n, a))
    print("   dolgu x dolgu ortusme (>= 1 km2): %d cift, %.0f km2" % (T["ort_n"], T["ort_km2"]))
    print("   bunlardan ice tampondan sonra kalan (kirinti degil): %d cift, %.0f km2 | farkli devlet: %d cift, %.0f km2"
          % (T.get("kalin_n", 0), T.get("kalin_km2", 0.0), T.get("farkli_n", 0), T.get("farkli_km2", 0.0)))
    for k2, t, ka, ca, kb, cb in sorted(enbuyuk[ad], reverse=True)[:6]:
        print("      %.0f km2  %s  %s/%s x %s/%s" % (k2, t, ka, ca, kb, cb))
