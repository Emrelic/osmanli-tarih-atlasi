# 1880 Kotur haritasini (Hertslet IV, s. 2976 karsisi) koordinata oturtur, yesil hatti okur.
import json, os, sys
import numpy as np
from scipy import ndimage as ni
D = os.environ["KOTUR_VERI"].rstrip("/") + "/"
_b = open(D + "p665.bmp", "rb").read(); _i = lambda k: int.from_bytes(_b[k:k + 4], "little", signed=True); _w, _h, _k = _i(18), _i(22), _b[28] // 8; _s = (_w * _k + 3) // 4 * 4; im = np.frombuffer(_b, np.uint8, _s * abs(_h), _i(10)).reshape(abs(_h), _s)[:, :_w * _k].reshape(abs(_h), _w, _k)[::(-1 if _h > 0 else 1), :, 2::-1] / 255.0
G = {"Saray": (262, 437, 44.16116, 38.64691), "Kurucan": (550, 552, 44.26645, 38.61995), "Beledjik": (700, 843, 44.3398, 38.5335), "Kotur": (885, 1048, 44.4085, 38.4714),
 "Satmanis": (248, 1038, 44.16651, 38.47717), "Karahisar": (203, 1388, 44.14046, 38.38372), "Kireto": (785, 1580, 44.37597, 38.32514), "Hanik": (985, 1560, 44.43977, 38.3188),
 "Golik": (648, 1598, 44.32011, 38.30883), "Zergef": (480, 1593, 44.23333, 38.31667), "Kanisipi": (557, 1612, 44.27703, 38.30545), "Elezi": (783, 1630, 44.37225, 38.30857),
 "Albis": (632, 1768, 44.31856, 38.27045), "Kaniris": (575, 1845, 44.2954, 38.24119), "Serefhane": (505, 663, 44.25393, 38.5884), "Razi": (663, 952, 44.3423, 38.4869), "Kevlik": (480, 953, 44.23968, 38.50834), "Haratil": (622, 1003, 44.2952, 38.4948)}
def fit(k):
    A = np.array([[G[a][0], G[a][1], 1] for a in k], float); B = np.array([[G[a][2], G[a][3]] for a in k])
    return np.linalg.lstsq(A, B, rcond=None)[0]
def uy(C, x, y): return np.c_[x, y, np.ones(len(x))] @ C
def hata(C, k):
    p = uy(C, [G[a][0] for a in k], [G[a][1] for a in k]); return {a: float(np.hypot((q[0] - G[a][2]) * 87.1, (q[1] - G[a][3]) * 111.2)) for a, q in zip(k, p)}
ad = [a for a in G if a != "Haratil"]
C = fit(ad); h = hata(C, list(G))
print("oturtma (17 koy; Haratil disarida) hata km:", {a: round(v, 1) for a, v in h.items()}); print("karesel ortalama %.2f km" % np.sqrt(np.mean([h[a] ** 2 for a in ad])))
cv = [hata(fit([b for b in ad if b != a]), [a])[a] for a in ad]; print("birini disarida birakma: ortanca %.2f en cok %.2f km" % (np.median(cv), max(cv)))
ag = uy(C, [262, 706, 706], [952, 952, 1523]); print("ag kesisimleri (beklenen 44.167/38.500, 44.333/38.500, 44.333/38.333):", ag.round(3).tolist())
# yesil hat
r, g, b = im[..., 0], im[..., 1], im[..., 2]
m = (g - r > .16) & (g - b > .04) & (g < .75); m[:500] = 0; m[1520:] = 0
m = ni.binary_closing(m, iterations=6); l, n = ni.label(m); s = ni.sum(m, l, range(1, n + 1)); m = np.isin(l, np.argsort(s)[-3:] + 1)
print("yesil pikseller", int(m.sum()), "parca", n, sorted(map(int, s))[-4:])
# orta cizgi: maske icinde uzaklik donusumu agirlikli en kisa yol
import heapq
dt = ni.distance_transform_edt(m); ys, xs = np.nonzero(m)
def yakin(x, y): i = np.argmin((xs - x) ** 2 + (ys - y) ** 2); return ys[i], xs[i]
a, z = yakin(1196, 565), yakin(1240, 1405); d = {a: 0}; o = {}; q = [(0, a)]; done = set()
while q:
    w, u = heapq.heappop(q)
    if u in done: continue
    done.add(u)
    if u == z: break
    for i in (-1, 0, 1):
        for j in (-1, 0, 1):
            v = (u[0] + i, u[1] + j)
            if v == u or v in done or not (400 < v[0] < 1600 and 400 < v[1] < 1300): continue
            c = w + np.hypot(i, j) * (1 + 40 / (dt[v] ** 2) if m[v] else 60);
            if c < d.get(v, 1e18): d[v] = c; o[v] = u; heapq.heappush(q, (c, v))
p = [z]
while p[-1] != a: p.append(o[p[-1]])
p = np.array(p[::-1], float); p[:, 0] = ni.gaussian_filter1d(p[:, 0], 4); p[:, 1] = ni.gaussian_filter1d(p[:, 1], 4)
hat = uy(C, p[:, 1], p[:, 0]); json.dump({"hat": hat.round(5).tolist(), "piksel": p.round(1).tolist()}, open(D + "hat1880.json", "w"))
print("hat noktasi", len(hat)); print(hat[::60].round(3).tolist())
