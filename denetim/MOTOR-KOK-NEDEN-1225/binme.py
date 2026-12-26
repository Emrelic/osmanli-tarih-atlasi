"""hat-dayama parçaları × A gövdesi (bütün devletler) ve × öteki dolgu parçaları binme alanı (km²), tek gün.
Kullanım: py binme.py <gun> <devletler_harita.js> <dolgu.js>"""
import sys, json, math, collections
import shapely
from shapely.geometry import Polygon
from shapely.ops import unary_union
from shapely.strtree import STRtree
GUN, FA, FB = sys.argv[1:4]
js = lambda l: json.loads(l[l.index("=") + 1:].strip().rstrip(";"))
def havuz(satir):
    r = satir[satir.index("=") + 1:].strip()[2:-2].split("],[[")
    def al(k):
        s = r[k]
        if not s.startswith("[["): s = "[" + s if s.startswith("[") else "[[" + s
        if not s.endswith("]]"): s = s + "]" if s.endswith("]") else s + "]]"
        return json.loads(s)
    return al
lines = open(FA, encoding="utf8").read().split("\n")
halka = js(lines[4]); harita = js(lines[5]); ring = havuz(lines[3])
A = []
for d in harita:
    for p in d["dnm"]:
        if p["f"] <= GUN < p["t"]:
            for pi in p["g"]:
                r = [ring(k) for k in halka[pi]]
                try: A.append((d["id"], Polygon(r[0], r[1:]).buffer(0)))
                except Exception: pass
del lines
dl = open(FB, encoding="utf8").read().split("\n")
dh = js(dl[8]); DG = js(dl[9]); dring = havuz(dl[7])
le = lambda f: f.startswith("-") or f <= GUN
gt = lambda t: (not t.startswith("-")) and GUN < t
DY, OB = [], []
for r in DG:
    if le(r["f"]) and gt(r["t"]):
        for pi in r["p"]:
            rr = [dring(k) for k in dh[pi]]
            try: g = Polygon(rr[0], rr[1:]).buffer(0)
            except Exception: continue
            (DY if r["c"] == "hat-dayama" else OB).append((r["k"], g))
def km2(g):
    if g.is_empty: return 0.0
    c = g.centroid
    return g.area * 111.32 * 111.32 * math.cos(math.radians(c.y))
print(f"{GUN}: A parça {len(A)} · hat-dayama parça {len(DY)} ({sum(km2(g) for _, g in DY):.0f} km²) · öteki dolgu parça {len(OB)}")
for ad, L in (("A gövdesi", A), ("öteki dolgu", OB), ("hat-dayama (kendi arasında)", DY)):
    if not L or not DY: print(" ", ad, "yok"); continue
    T = STRtree([g for _, g in L]); top = 0.0; kendi = 0.0; baska = collections.Counter()
    for i, (k, g) in enumerate(DY):
        for j in T.query(g, predicate="intersects"):
            if L is DY and j <= i: continue
            a = km2(g.intersection(L[j][1]))
            if a <= 0: continue
            top += a
            if L[j][0] == k: kendi += a
            else: baska[(k, L[j][0])] += a
    print(f"  hat-dayama × {ad}: {top:.1f} km² (aynı devlet {kendi:.1f} · başka devlet {top - kendi:.1f})", [(a, b, round(v, 1)) for (a, b), v in baska.most_common(4)])
