# Alt havzalar: priority-flood ebeveyn agaci; koylerin suyu nereden akar, alt havza alani bugunku TR icinde kac km2.
import heapq, json
import numpy as np
import shapely
from shapely.geometry import shape
D = __import__("os").environ["KOTUR_VERI"].rstrip("/") + "/"
z = np.load(D + "z.npy"); L = np.load(D + "havza.npy")
I0, I1, J0, J1 = 400, 2000, 960, 2399      # 38.667..37.333, 43.8..45
z = z[I0:I1, J0:J1]; L = L[I0:I1, J0:J1]; N, M = z.shape
f = z.ravel().tolist(); par = [-2] * (N * M); q = []; sira = []
for i in range(N):
    for j in (range(M) if i in (0, N - 1) else (0, M - 1)):
        p = i * M + j; par[p] = -1; heapq.heappush(q, (f[p], p))
while q:
    h, p = heapq.heappop(q); sira.append(p); i, j = divmod(p, M)
    for di in (-1, 0, 1):
        for dj in (-1, 0, 1):
            a, b = i + di, j + dj
            if 0 <= a < N and 0 <= b < M:
                r = a * M + b
                if par[r] == -2: par[r] = p; heapq.heappush(q, (max(h, f[r]), r))
acc = [1] * (N * M)
for p in reversed(sira):
    if par[p] >= 0: acc[par[p]] += acc[p]
np.save(D + "par.npy", np.array(par, np.int32)); np.save(D + "acc.npy", np.array(acc, np.int32)); np.save(D + "sira.npy", np.array(sira, np.int32))
def ll(p): i, j = divmod(p, M); return 43 + (j + J0 + .5) / 1200, 39 - (i + I0 + .5) / 1200
def idx(lon, lat): return (int((39 - lat) * 1200) - I0) * M + int((lon - 43) * 1200) - J0
fj = json.load(open("veri-kaynak/ne_10m_admin_0_countries.geojson"))
u = {x["properties"]["ADM0_A3"]: shape(x["geometry"]) for x in fj["features"] if x["properties"]["ADM0_A3"] in ("TUR", "IRN")}
gx, gy = np.meshgrid(43 + (np.arange(M) + J0 + .5) / 1200, 39 - (np.arange(N) + I0 + .5) / 1200)
shapely.prepare(u["TUR"]); shapely.prepare(u["IRN"])
T = shapely.contains_xy(u["TUR"], gx, gy).ravel(); IR = shapely.contains_xy(u["IRN"], gx, gy).ravel()
np.save(D + "tr.npy", T); np.save(D + "ir.npy", IR)
A = 87.6 / 1200 * 111.2 / 1200
def havza(p):
    ic = np.zeros(N * M, bool); ic[p] = True; b = ic.tolist()
    for r in sira:
        if par[r] >= 0 and b[par[r]]: b[r] = True
    return np.array(b)
cik = {}
for ad, lon, lat in (("Kevlik", 44.23968, 38.50834), ("Haratil", 44.2952, 38.4948), ("Jellik/Kocbasi", 44.24609, 38.39825), ("Davdana", 44.26667, 38.36667), ("Panamerik", 44.23231, 38.34563), ("Zergef", 44.23333, 38.31667), ("Golik/Omerdagi", 44.32011, 38.30883), ("Kireto", 44.37597, 38.32514), ("Hanik", 44.43977, 38.3188), ("Kaskol", 44.42056, 38.36006), ("Alpes", 44.31856, 38.27045), ("Bajirge", 44.60099, 37.71144), ("Avyan", 44.5742, 37.74213), ("Horekan", 44.45092, 37.73448), ("Marmisu", 44.61667, 37.56667), ("Mavis Agacli", 44.59679, 37.54681), ("Yatacan", 44.57772, 37.61506), ("Kamberk", 44.57122, 37.64706), ("Alusan", 44.5933, 37.6658)):
    p = idx(lon, lat); yol = [p]
    while par[yol[-1]] >= 0: yol.append(par[yol[-1]])
    # suyun TR -> IR gectigi son nokta
    g = [k for k in range(1, len(yol)) if IR[yol[k]] and T[yol[k - 1]]]
    s = "sinir gecisi yok; cikis %.3f %.3f" % ll(yol[-1])[::-1]
    if g:
        c = yol[g[-1]]; s = "TR>IR gecis %.3f %.3f  ustu %.0f km2" % (*ll(c)[::-1], acc[c] * A); cik.setdefault(c, []).append(ad)
    print("%-15s %s | L=%d" % (ad, s, L.ravel()[p]))
print()
for c, ads in cik.items():
    h = havza(c); print("%.3f %.3f" % ll(c)[::-1], ads, "havza %.0f km2, bugun TR icinde %.0f" % (h.sum() * A, (h & T).sum() * A))
