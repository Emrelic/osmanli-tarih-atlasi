"""ÖNCE (yayındaki gerçek gövde) / SONRA (öneri V3) — aynı pencere, aynı ölçü ızgarası (0.01°)."""
import sys, json
sys.path.insert(0, "/private/tmp/claude-501/s/066746116904/scratchpad")
SP = "/private/tmp/claude-501/s/066746116904/scratchpad/"
src = open(SP + "belgrad_e.py", encoding="utf8").read().split("km2 = (MA")[0]
exec(src)
import shapely
from shapely.geometry import Polygon, box
from shapely.ops import unary_union
P = json.load(open(SP + "gercek_1453-05-29.json"))
kutu = box(W[2], W[0], W[3], W[1]); gov = {}
for p in P:
    g = Polygon(p["halkalar"][0], p["halkalar"][1:]).buffer(0).intersection(kutu)
    if not g.is_empty: gov.setdefault(p["d"], []).append(g)
R = np.zeros((mny, mnx), np.uint8)
for k, v in gov.items():
    R[shapely.contains_xy(unary_union(v), MLO, MLA)] = ok[k]
km2 = (MA * 111.32) ** 2 * math.cos(math.radians(44.6))
VV = {"ONCE: yayindaki gercek govde (kosu ciktisi)": R, "ham izgara V1 (0.05 hucre)": V["V1 yalniz sahipli tohum, 0.05 hucre"],
      "SONRA: oneri V3 (maliyet alani + alt-hucre bisektor)": V3, "karsilastirma: duz-km Voronoi V2": V2}
def olc(L):
    kenar = int((L[:, 1:] != L[:, :-1]).sum() + (L[1:, :] != L[:-1, :]).sum())
    n_top = 0; kucuk = 0; kucuk_km2 = 0.0
    for v in (1, 2):
        m = L == v; cl, n = ndi.label(m); n_top += n
        if n:
            sz = np.atleast_1d(ndi.sum(m, cl, range(1, n + 1)))
            kucuk += int((sz <= 60).sum()); kucuk_km2 += float(sz[sz <= 60].sum() * km2)
    return kenar, n_top, kucuk, kucuk_km2, float((L == 0).sum() * km2)
for ad, L in VV.items():
    k, n, kc, kk, bos = olc(L)
    print(f"{ad:55s} sinir-kenar={k:4d}px  parca={n:2d}  kopuk yama(<=75km2)={kc:2d} ({kk:.0f} km2)  bos={bos:.0f} km2  V3'ten fark={(L != V3).sum() * km2:.0f} km2")
renk = {0: (245, 245, 245), 1: (230, 120, 30), 2: (30, 170, 170)}
tile = []
for ad, L in VV.items():
    img = np.zeros((mny, mnx, 3), np.uint8)
    for v, c in renk.items(): img[L == v] = c
    img = np.flipud(img).copy()
    for a, b, c in sd:
        jj = int((a - W[0]) / MA); i2 = int((b - W[2]) / MA)
        if 0 <= jj < mny and 0 <= i2 < mnx: img[max(mny - 2 - jj, 0):mny - jj + 1, max(i2 - 1, 0):i2 + 2] = (255, 255, 255)
    # post-it #376 kutusu (44.51-44.74K, 20.28-20.58D) siyah çerçeve
    a0, a1 = mny - int((44.74 - W[0]) / MA), mny - int((44.51 - W[0]) / MA); b0, b1 = int((20.28 - W[2]) / MA), int((20.58 - W[2]) / MA)
    img[a0, b0:b1] = 0; img[a1 - 1, b0:b1] = 0; img[a0:a1, b0] = 0; img[a0:a1, b1 - 1] = 0
    tile.append(np.kron(img, np.ones((4, 4, 1), np.uint8))); tile.append(np.zeros((mny * 4, 8, 3), np.uint8))
png_yaz(sys.argv[1], np.concatenate(tile[:-1], axis=1))
print("PNG", sys.argv[1])
