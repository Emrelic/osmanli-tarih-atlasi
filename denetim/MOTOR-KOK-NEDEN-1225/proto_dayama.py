"""PROTOTİP — "HATTA DAYAMA": o gün geçerli C/D/E/F hattı ile iki yanındaki gövde arasında kalan SAHİPSİZ şerit,
hattın o yakasındaki tarafa verilir (derinlik tavanı D km; başka devletin gövdesine/dolgusuna DOKUNMAZ).
Motoru koşturmaz; yayındaki gövde + dolgu üstünde SONRADAN uygulanan bir adımın etkisini ölçer.
Kullanım: py proto_dayama.py <gun> <lat0,lat1,lon0,lon1> <D_km> <png>"""
import sys, os, json, math, collections
import numpy as np, shapely
from shapely.geometry import Polygon, LineString, box
from shapely.ops import unary_union
sys.path.insert(0, "/private/tmp/claude-501/s/066746116904/scratchpad")
from proto_ortak import png_yaz
SP = "/private/tmp/claude-501/s/066746116904/scratchpad/"
sys.path.insert(0, os.path.join(os.getcwd(), "arac"))
import girdi
GUN = sys.argv[1]; K = tuple(float(x) for x in sys.argv[2].split(",")); D = float(sys.argv[3]); PNG = sys.argv[4]
kutu = box(K[2], K[0], K[3], K[1])
alt = {k["id"]: (k.get("harita") or k["id"]) for k in girdi.oku_devletler() if k.get("id")}
H = json.load(open(SP + "hatlar.json"))
def pad(s):
    if not s or s[0] == "-": return s
    y, a, k = s.partition("-"); return y.zfill(4) + a + k
akt = [h for h in H if h.get("sinif") in ("C", "D", "E", "F") and pad(h.get("f") or "0000") <= GUN < pad(h.get("t") or "9999")
       and len(h["hat"]) >= 2 and LineString(h["hat"]).intersects(kutu)]
js = lambda l: json.loads(l[l.index("=") + 1:].strip().rstrip(";"))
def havuz(satir):
    r = satir[satir.index("=") + 1:].strip()[2:-2].split("],[[")
    def al(k):
        s = r[k]
        if not s.startswith("[["): s = "[" + s if s.startswith("[") else "[[" + s
        if not s.endswith("]]"): s = s + "]" if s.endswith("]") else s + "]]"
        return json.loads(s)
    return al
def kutuda(r):
    a = np.asarray(r[0]); return a[:, 0].max() >= K[2] and a[:, 0].min() <= K[3] and a[:, 1].max() >= K[0] and a[:, 1].min() <= K[1]
gov = collections.defaultdict(list)
L = open(SP + "devletler_harita.js", encoding="utf8").read().split("\n")
hk = js(L[4]); hr = js(L[5]); ring = havuz(L[3])
for d in hr:
    for p in d["dnm"]:
        if p["f"] <= GUN < p["t"]:
            for pi in p["g"]:
                r = [ring(k) for k in hk[pi]]
                if kutuda(r):
                    try: gov[d["id"]].append(Polygon(r[0], r[1:]).buffer(0).intersection(kutu))
                    except Exception: pass
del L
L = open(SP + "dolgu.js", encoding="utf8").read().split("\n")
dh = js(L[8]); DG = js(L[9]); dring = havuz(L[7])
for r_ in DG:
    if (r_["f"].startswith("-") or r_["f"] <= GUN) and (not r_["t"].startswith("-")) and GUN < r_["t"]:
        for pi in r_["p"]:
            r = [dring(k) for k in dh[pi]]
            if kutuda(r):
                try: gov[r_["k"]].append(Polygon(r[0], r[1:]).buffer(0).intersection(kutu))
                except Exception: pass
del L
gov = {k: unary_union(v) for k, v in gov.items()}
gov = {k: v for k, v in gov.items() if not v.is_empty}
print("kutuda gövdesi olan devlet:", len(gov), "· geçerli hat:", len(akt))
def dayanma(GV):
    T = collections.Counter()
    for h in akt:
        ln = LineString(h["hat"]).intersection(kutu)
        if ln.is_empty or ln.length == 0: continue
        n = max(2, int(ln.length * 111 / 5)); pts = shapely.line_interpolate_point(ln, np.linspace(0, ln.length, n)) if ln.geom_type == "LineString" else None
        if pts is None:
            pts = np.concatenate([shapely.line_interpolate_point(g_, np.linspace(0, g_.length, max(2, int(g_.length * 111 / 5)))) for g_ in ln.geoms if g_.geom_type == "LineString"])
        for t in h["taraflar"]:
            g = GV.get(t) if t in GV else GV.get(alt.get(t, t))
            if g is None: T["gövde yok"] += len(pts); continue
            d = shapely.distance(g.boundary, pts) * 108; ic = shapely.contains(g, pts)
            T["değiyor"] += int((d <= 2).sum()); T["boşluk"] += int(((d > 2) & ~ic).sum()); T["taşma"] += int(((d > 2) & ic).sum())
    s = sum(T.values()) or 1
    return {k: f"%{100 * v / s:.1f}" for k, v in T.items()}, s
print("ÖNCE  hat-yaka dayanma:", *dayanma(gov))
# --- hatta dayama ---
dolu = unary_union(list(gov.values()))
bos0 = kutu.difference(dolu)
yeni = dict(gov); eklenen = 0.0
Dd = D / 108.0
for h in sorted(akt, key=lambda h: {"F": 0, "E": 1, "D": 2, "C": 3}[h["sinif"]]):
    ln = LineString(h["hat"])
    yan = [ln.buffer(Dd, single_sided=True), ln.buffer(-Dd, single_sided=True)]
    for t in h["taraflar"]:
        kid = t if t in yeni else alt.get(t, t)
        g = yeni.get(kid)
        if g is None: continue
        a0, a1 = yan[0].intersection(g).area, yan[1].intersection(g).area
        if max(a0, a1) == 0: continue
        y = yan[0] if a0 >= a1 else yan[1]
        # hattın bu yakasında, sahipsiz, ve bu devletin gövdesine ya da hatta BİTİŞİK parça
        pay = y.intersection(bos0).buffer(0)
        par = [p for p in (pay.geoms if hasattr(pay, "geoms") else [pay]) if p.geom_type == "Polygon" and (p.distance(ln) < 0.02) and p.distance(g) < 0.02]
        if not par: continue
        pay = unary_union(par)
        yeni[kid] = unary_union([g, pay]); bos0 = bos0.difference(pay); eklenen += pay.area
kmk = 111.32 ** 2 * math.cos(math.radians((K[0] + K[1]) / 2))
print(f"SONRA hat-yaka dayanma (D={D:g} km):", *dayanma(yeni), f"· eklenen {eklenen * kmk:,.0f} km2 · kutuda kalan sahipsiz {bos0.area * kmk:,.0f} km2 (önce {kutu.difference(dolu).area * kmk:,.0f})")
# binme denetimi
ids = sorted(yeni); bin_ = 0.0
for i in range(len(ids)):
    for j in range(i + 1, len(ids)):
        if ids[i] in gov and ids[j] in gov:
            bin_ += yeni[ids[i]].intersection(yeni[ids[j]]).area - gov[ids[i]].intersection(gov[ids[j]]).area
print(f"prototipin eklediği yeni binme: {bin_ * kmk:.1f} km2")
# --- görsel ---
W = 520; Hh = int(W * (K[1] - K[0]) / (K[3] - K[2]) / math.cos(math.radians((K[0] + K[1]) / 2)))
lo = K[2] + (np.arange(W) + .5) * (K[3] - K[2]) / W; la = K[1] - (np.arange(Hh) + .5) * (K[1] - K[0]) / Hh
LO, LA = np.meshgrid(lo, la)
rs = np.random.RandomState(7); renk = {k: tuple(int(x) for x in rs.randint(70, 230, 3)) for k in sorted(set(gov) | set(yeni))}
def ciz(GV):
    img = np.full((Hh, W, 3), 245, np.uint8)
    for k, g in GV.items(): img[shapely.contains_xy(g, LO, LA)] = renk[k]
    for h in akt:
        ln = LineString(h["hat"]); n = max(2, int(ln.length * 400))
        p = shapely.line_interpolate_point(ln, np.linspace(0, ln.length, n)); x = shapely.get_x(p); y = shapely.get_y(p)
        i = ((x - K[2]) / (K[3] - K[2]) * W).astype(int); j = ((K[1] - y) / (K[1] - K[0]) * Hh).astype(int)
        m = (i >= 1) & (i < W - 1) & (j >= 1) & (j < Hh - 1)
        for di in (-1, 0, 1):
            for dj in (-1, 0, 1): img[j[m] + dj, i[m] + di] = (0, 0, 0)
    return img
png_yaz(PNG, np.concatenate([ciz(gov), np.zeros((Hh, 8, 3), np.uint8), ciz(yeni)], axis=1))
print("PNG", PNG)
