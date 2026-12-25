import json, sys, math
import numpy as np
import shapely
from shapely.geometry import Polygon, box
from shapely.ops import unary_union
SP = "/private/tmp/claude-501/s/066746116904/scratchpad/"
GUN = sys.argv[1]; W = tuple(float(x) for x in sys.argv[2].split(","))   # lat0,lat1,lon0,lon1
AD = float(sys.argv[3]) if len(sys.argv) > 3 else 0.02
P = json.load(open(SP + "gercek_%s.json" % GUN))
kutu = box(W[2], W[0], W[3], W[1])
gov = {}
for p in P:
    h = p["halkalar"]
    try: g = Polygon(h[0], h[1:]).buffer(0)
    except Exception: continue
    g = g.intersection(kutu)
    if not g.is_empty: gov.setdefault(p["d"], []).append(g)
gov = {k: unary_union(v) for k, v in gov.items()}
ids = sorted(gov); harf = {k: "MSOABCDEFGH"[i] if k not in ("macaristan",) else "M" for i, k in enumerate(ids)}
for i, k in enumerate(ids): harf[k] = k[0].upper() if k[0].upper() not in [harf[x] for x in ids[:i]] else k[1].upper()
print({harf[k]: k for k in ids})
for k in ids:
    g = gov[k]; n = len(g.geoms) if hasattr(g, "geoms") else 1
    xs = np.array([c for pg in (g.geoms if hasattr(g, "geoms") else [g]) for c in pg.exterior.coords])
    iz = np.mean((np.abs((xs / 0.05) - np.round(xs / 0.05)) < 1e-6).any(axis=1)) if len(xs) else 0
    print(f"{k:22s} parca(pencerede)={n:3d} kose={len(xs):5d} 0.05-izgarada kose orani={iz:.2f} alan={g.area*111.32**2*math.cos(math.radians((W[0]+W[1])/2)):.0f} km2")
if len(ids) >= 2:
    a = gov[ids[0]]
    for k in ids[1:]:
        b = gov[k]; o = a.intersection(b).area * 111.32 ** 2 * math.cos(math.radians((W[0] + W[1]) / 2))
        print(f"binme {ids[0]} x {k}: {o:.1f} km2")
ny = int(round((W[1] - W[0]) / AD)); nx = int(round((W[3] - W[2]) / AD))
lo = W[2] + (np.arange(nx) + .5) * AD; la = W[0] + (np.arange(ny) + .5) * AD
LO, LA = np.meshgrid(lo, la)
L = np.full((ny, nx), ".", dtype="<U1")
for k in ids:
    m = shapely.contains_xy(gov[k], LO, LA)
    L[m & (L != ".")] = "#"          # binme
    L[m & (L == ".")] = harf[k]
for j in range(ny - 1, -1, -1): print(f"{la[j]:6.2f} " + "".join(L[j]))
np.save(SP + "gercek_L_%s.npy" % GUN, L)
