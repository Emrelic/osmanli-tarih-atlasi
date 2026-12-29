# 1913 hattini sirt (su bolumu) izleyerek kurar; degismeyen kesimde yontemi sinar.
import gzip, json, sys, heapq
import numpy as np
from scipy import ndimage as ni
from shapely.geometry import LineString, Point, Polygon, shape, mapping
from shapely.ops import linemerge, unary_union, split
D = __import__("os").environ["KOTUR_VERI"].rstrip("/") + "/"
def karo(ad):
    a = np.frombuffer(gzip.open(D + "dem/" + ad + ".hgt.gz").read(), dtype=">i2")
    n = int(round(a.size ** .5)); return a.reshape(n, n).astype(np.float32), n
def oku(ad, k):
    a, n = karo(ad); s = (n - 1) // 1200
    return a[:-1:s, :-1:s]            # 3 yay-saniye
k38 = np.hstack([oku("N38E043", 0), oku("N38E044", 0)])
k37 = np.hstack([np.full((1200, 1200), np.nan, np.float32), oku("N37E044", 0)])
z = np.vstack([k38, k37])            # enlem 39..37, boylam 43..45
def ij(lon, lat): return int(round((39 - lat) * 1200)), int(round((lon - 43) * 1200))
def ll(i, j): return (43 + j / 1200, 39 - i / 1200)
r0, c0 = ij(44.05, 38.85); r1, c1 = ij(44.95, 37.25)
z = z[r0:r1, c0:c1]; z = np.where(np.isfinite(z), z, 0)
zz = ni.gaussian_filter(z, 1.5)
def tpi(r): return zz - ni.uniform_filter(zz, 2 * r + 1)
t = np.maximum.reduce([tpi(r) / (ni.uniform_filter(abs(tpi(r)), 101) + 1) for r in (4, 10, 25)])
t2 = (tpi(10) + tpi(25)) / 2
# ters DEM'de birikim = sirt agi (D8)
def birikim(h):
    n, m = h.shape; acc = np.ones(n * m, np.float32); f = h.ravel()
    ord_ = np.argsort(-f, kind="stable"); best = np.zeros(n * m, np.float32); yon = np.full(n * m, -1)
    idx = np.arange(n * m).reshape(n, m)
    for di in (-1, 0, 1):
        for dj in (-1, 0, 1):
            if di == dj == 0: continue
            a = idx[max(0, -di):n - max(0, di), max(0, -dj):m - max(0, dj)].ravel()
            b = idx[max(0, di):n - max(0, -di), max(0, dj):m - max(0, -dj)].ravel()
            s = (f[a] - f[b]) / (di * di + dj * dj) ** .5
            g = s > best[a]; best[a[g]] = s[g]; yon[a[g]] = b[g]
    yl = yon.tolist(); al = acc.tolist()
    for p in ord_.tolist():
        q = yl[p]
        if q >= 0: al[q] += al[p]
    return np.array(al, np.float32).reshape(n, m)
sirt = birikim(-zz); dere = birikim(zz)
cost = 1 / (0.05 + np.clip(t2 / 60, 0, 3)) + 12 / (1 + np.log10(sirt)) + 3 * np.clip(np.log10(dere) - 1, 0, 5) ** 2
def yol(a, b):
    ai, aj = ij(*a); bi, bj = ij(*b); s = (ai - r0, aj - c0); e = (bi - r0, bj - c0)
    n, m = cost.shape; d = {s: 0}; o = {}; q = [(0, s)]; bitti = set()
    while q:
        w, u = heapq.heappop(q)
        if u in bitti: continue
        bitti.add(u)
        if u == e: break
        for di in (-1, 0, 1):
            for dj in (-1, 0, 1):
                if di == dj == 0: continue
                v = (u[0] + di, u[1] + dj)
                if not (0 <= v[0] < n and 0 <= v[1] < m) or v in bitti: continue
                g = w + (di * di + dj * dj) ** .5 * (cost[u] + cost[v]) / 2
                if g < d.get(v, 1e18): d[v] = g; o[v] = u; heapq.heappush(q, (g, v))
    p = [e]
    while p[-1] != s: p.append(o[p[-1]])
    return [ll(i + r0, j + c0) for i, j in p[::-1]]
def zirve(lon, lat, km=1.0):          # yakin yerel sirt noktasina oturt
    i, j = ij(lon, lat); i -= r0; j -= c0; r = int(km / .0925)
    w = zz[i - r:i + r + 1, j - r:j + r + 1]; k = np.unravel_index(w.argmax(), w.shape)
    return ll(i - r + k[0] + r0, j - r + k[1] + c0)
KX = 87.6
def km(g):
    from shapely.affinity import scale
    return scale(g, KX, 111.2, origin=(0, 0))
# bugunku sinir (Natural Earth)
f = json.load(open("veri-kaynak/ne_10m_admin_0_countries.geojson"))
u = {x["properties"]["ADM0_A3"]: shape(x["geometry"]) for x in f["features"] if x["properties"]["ADM0_A3"] in ("TUR", "IRN")}
nb = u["TUR"].boundary.intersection(u["IRN"].boundary)
nb = linemerge([g for g in nb.geoms if g.geom_type == "LineString"]) if nb.geom_type != "LineString" else nb
nb = max(nb.geoms, key=lambda g: g.length) if nb.geom_type != "LineString" else nb
nc = list(nb.coords)
if nc[0][1] < nc[-1][1]: nc = nc[::-1]
nb = LineString(nc)
def ne_nokta(lat, a=None):            # hattin enlemi ilk gectigi yer (kuzeyden)
    for p, q in zip(nc, nc[1:]):
        if (p[1] - lat) * (q[1] - lat) <= 0 and p[1] != q[1]:
            s = (p[1] - lat) / (p[1] - q[1]); return (p[0] + s * (q[0] - p[0]), lat)
def sapma(line, ref):
    L, R = km(line), km(ref); d = [L.interpolate(x).distance(R) for x in np.arange(0, L.length, .25)]
    d = np.array(d); return "uzunluk %.0f km  medyan %.2f  %%90 %.2f  en cok %.2f km" % (L.length, np.median(d), np.percentile(d, 90), d.max())
if __name__ == "__main__":
    print("NE hatti", len(nc), nc[0], nc[-1])
    # SINAMA: iki metnin ayni saydigi kesim (Haravil - Kotul), yalniz iki uc verilir
    har = zirve(44.3883, 38.2442); kot = zirve(44.586, 37.7661)
    s = LineString(yol(har, kot)); print("SINAMA Haravil-Kotul", sapma(s, nb))
    s2 = LineString(yol(zirve(44.6651, 37.4029), zirve(44.7848, 37.344, .5))); print("SINAMA Zinatabutan-guney", sapma(s2, nb))
    for ad, p in dict(Haravil=(44.3883, 38.2442), Kotul=(44.586, 37.7661), Baydust=(44.624, 37.6548), Mirbahar=(44.6789, 37.5311), Calacur=(44.70, 37.5167), Zinatabutan=(44.6651, 37.4029), Kevlik=(44.2397, 38.5083), Haratil=(44.2952, 38.4948), Jellik=(44.2461, 38.3983), Panamerik=(44.2323, 38.3456), Hanyga=(44.4398, 38.3188), MirOmer=(44.3433, 38.3226)).items():
        print(ad, "NE hattina %.1f km" % km(Point(p)).distance(km(nb)))
