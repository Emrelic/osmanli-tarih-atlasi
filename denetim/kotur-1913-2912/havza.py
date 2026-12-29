# Su bolumu: kenardan priority-flood; her hucre hangi kenardan bosalir. Bati (Zap/Van)=1, dogu (Urmiye/Aras)=2.
import heapq, json, gzip, sys
import numpy as np
from scipy import ndimage as ni
from shapely.geometry import LineString, Point, shape, Polygon, box
from shapely.ops import linemerge, unary_union
from shapely.affinity import scale
D = __import__("os").environ["KOTUR_VERI"].rstrip("/") + "/"
def oku(ad):
    a = np.frombuffer(gzip.open(D + "dem/" + ad + ".hgt.gz").read(), dtype=">i2")
    n = int(round(a.size ** .5)); s = (n - 1) // 1200
    return a.reshape(n, n)[:-1:s, :-1:s].astype(np.float32)
z = np.vstack([np.hstack([oku("N38E043"), oku("N38E044")]), np.hstack([oku("N37E043"), oku("N37E044")])])
z = np.where(z < -100, 1600, z)
N, M = z.shape
f = z.ravel().tolist(); lab = bytearray(N * M); q = []
for i in range(N):
    for j in ((0, M - 1) if 0 < i < N - 1 else range(M)):
        lat, lon = 39 - i / 1200, 43 + j / 1200
        if j == M - 1: l = 2
        elif i == N - 1: l = 1
        elif i == 0: l = 2 if lon > 44.15 else 1
        else: l = 1
        lab[i * M + j] = l; heapq.heappush(q, (f[i * M + j], i * M + j))
while q:
    h, p = heapq.heappop(q); i, j = divmod(p, M)
    for di in (-1, 0, 1):
        for dj in (-1, 0, 1):
            a, b = i + di, j + dj
            if 0 <= a < N and 0 <= b < M:
                r = a * M + b
                if not lab[r]:
                    lab[r] = lab[p]; heapq.heappush(q, (max(h, f[r]), r))
L = np.frombuffer(bytes(lab), np.uint8).reshape(N, M)
np.save(D + "havza.npy", L); np.save(D + "z.npy", z.astype(np.int16))
# sinir: satir satir 1/2 gecisleri
X = 87.6
def km(g): return scale(g, X, 111.2, origin=(0, 0))
fj = json.load(open("veri-kaynak/ne_10m_admin_0_countries.geojson"))
u = {x["properties"]["ADM0_A3"]: shape(x["geometry"]) for x in fj["features"] if x["properties"]["ADM0_A3"] in ("TUR", "IRN")}
g = u["TUR"].boundary.intersection(u["IRN"].boundary)
nb = linemerge([a for a in g.geoms if a.geom_type == "LineString"]); nb = nb if nb.geom_type == "LineString" else max(nb.geoms, key=lambda a: a.length)
# 1/2 sinir hucreleri
e = (L[:, :-1] != L[:, 1:]); ys, xs = np.nonzero(e)
lat, lon = 39 - ys / 1200, 43 + (xs + 1) / 1200
R = km(nb)
print("enlem dilimi: su bolumu hucrelerinin NE hattina uzakligi (km), bolumun ortanca boylami")
for a in np.arange(38.80, 37.29, -0.05):
    m = (lat <= a) & (lat > a - .05) & (lon > 43.9)
    if not m.any(): print("%.2f yok" % a); continue
    d = np.array([Point(x * X, y * 111.2).distance(R) for x, y in zip(lon[m], lat[m])])
    i = nb.intersection(LineString([(43, a - .025), (45, a - .025)]))
    print("%.2f-%.2f  ortanca %.1f  en cok %.1f  boylam %.3f..%.3f  NE %s" % (a, a - .05, np.median(d), d.max(), lon[m].min(), lon[m].max(), ["%.3f" % p.x for p in (getattr(i, "geoms", [i]))] if not i.is_empty else "-"))
# iki hat arasinda kalan alan (enlem kesimleri): dogu tarafi NE = Iran
import shapely
gx, gy = np.meshgrid(43 + (np.arange(0, M, 4) + .5) / 1200, 39 - (np.arange(0, N, 4) + .5) / 1200)
iran = shapely.contains_xy(u["IRN"], gx, gy); turk = shapely.contains_xy(u["TUR"], gx, gy); S = L[::4, ::4]
A = (111.2 / 300) * (X / 300)
for ad, a, b in (("Kotur 38.28-38.60", 38.28, 38.60), ("Haravil-Kotul 37.766-38.244", 37.766, 38.244), ("Bacirge-KunaKoter 37.40-37.72", 37.40, 37.72)):
    m = (gy > a) & (gy < b) & (gx > 43.95)
    print(ad, "| dogu havzada olup bugun TR: %.0f km2 | bati havzada olup bugun IR: %.0f km2" % ((m & (S == 2) & turk).sum() * A, (m & (S == 1) & iran).sum() * A))
print("Schofield olcusu: Kotur 90 mil2 = 233 km2, Bacirge 80 mil2 = 207 km2")
