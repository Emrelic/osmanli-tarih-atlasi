"""SINAV — `dolgu._hatta_dayama` yayındaki gerçek A gövdesi + B dolgusu üstünde (tek gün, bütün dünya).
Motoru ve dolgu koşusunu ÇALIŞTIRMAZ; ana önbelleğe dokunmaz (MOTOR_ONBELLEK_KAPALI=1 zorlanır).
Önce:  py arac/kodla.py coz-c data <SP>/devletler_harita.js   ve   ... <SP>/dolgu.js dolgu
Kullanım (depo kökünden): py denetim/MOTOR-KOK-NEDEN-1225/sina_dayama.py <gun> [png lat0,lat1,lon0,lon1]
Osmanlı gövdesi (donemler) OKUNMAZ: Osmanlı taraflı hatlar "gövdesiz yaka" sayılır."""
import sys, os, json, math, time, collections
os.environ["MOTOR_ONBELLEK_KAPALI"] = "1"
os.environ["MOTOR_DOLGU_DAYAMA"] = "1"
SP = os.environ.get("HAT_OLC_SP", "/private/tmp/claude-501/s/066746116904/scratchpad/")
os.environ.setdefault("MOTOR_ONBELLEK_DIZIN", os.path.join(SP, "_onb_sinav"))
sys.path.insert(0, os.path.join(os.getcwd(), "arac"))
import numpy as np, shapely
from shapely.geometry import Polygon, box
from shapely.ops import unary_union
from shapely import STRtree
import dolgu
GUN = sys.argv[1]
js = lambda l: json.loads(l[l.index("=") + 1:].strip().rstrip(";"))
def havuz(satir):
    r = satir[satir.index("=") + 1:].strip()[2:-2].split("],[[")
    def al(k):
        s = r[k]
        if not s.startswith("[["): s = "[" + s if s.startswith("[") else "[[" + s
        if not s.endswith("]]"): s = s + "]" if s.endswith("]") else s + "]]"
        return json.loads(s)
    return al
t0 = time.time()
L = open(SP + "devletler_harita.js", encoding="utf8").read().split("\n")
hk = js(L[4]); hr = js(L[5]); ring = havuz(L[3])
gov = {}
for d in hr:
    ps = []
    for p in d["dnm"]:
        if p["f"] <= GUN < p["t"]:
            for pi in p["g"]:
                r = [ring(k) for k in hk[pi]]
                try: ps.append(Polygon(r[0], r[1:]).buffer(0))
                except Exception: pass
    if ps: gov[d["id"]] = dolgu._temiz(unary_union(ps))
del L, ring
L = open(SP + "dolgu.js", encoding="utf8").read().split("\n")
dh = js(L[8]); DG = js(L[9]); dring = havuz(L[7])
parcalar = []
for r_ in DG:
    if (r_["f"].startswith("-") or r_["f"] <= GUN) and (not r_["t"].startswith("-")) and GUN < r_["t"]:
        for pi in r_["p"]:
            r = [dring(k) for k in dh[pi]]
            try:
                g = dolgu._temiz(Polygon(r[0], r[1:]).buffer(0))
                if not g.is_empty: parcalar.append({"kim": r_["k"], "cins": r_["c"], "g": g})
            except Exception: pass
del L, dring
govdeler = sorted(gov.items())
print(f"{GUN}: A gövdesi {len(govdeler)} devlet · B dolgu parçası {len(parcalar)} · okuma {time.time()-t0:.0f} sn", flush=True)
kara = dolgu._kara_yukle(); kh = dolgu.KaraIndeks(kara)
t1 = time.time()
ek = dolgu._hatta_dayama(GUN, govdeler, parcalar, kh, None)
print(f"dayama: {len(ek)} parça · {sum(dolgu._km2(x['g']) for x in ek):,.0f} km² · {time.time()-t1:.0f} sn")
t2 = time.time(); ek2 = dolgu._hatta_dayama(GUN, govdeler, parcalar, kh, None)
print(f"ikinci çağrı (ezberli): {len(ek2)} parça · {time.time()-t2:.1f} sn · aynı mı: {len(ek2) == len(ek) and all(a['g'].equals(b['g']) for a, b in zip(ek, ek2))}")
print(dolgu.dayama_ozeti())
# --- binme denetimi: yeni parça × (A ∪ B) ve yeni × yeni ---
eski = [g for _, g in govdeler] + [p["g"] for p in parcalar]
ag = STRtree(eski); bin1 = 0.0
for x in ek:
    for q in ag.query(x["g"], predicate="intersects"):
        bin1 += dolgu._km2(dolgu._poli(x["g"].intersection(eski[int(q)])))
eg = [x["g"] for x in ek]; bin2 = 0.0
if len(eg) > 1:
    a, b = STRtree(eg).query(eg, predicate="intersects")
    for i, j in zip(a, b):
        if i < j: bin2 += dolgu._km2(dolgu._poli(eg[int(i)].intersection(eg[int(j)])))
print(f"binme: yeni × (A∪B) {bin1:.1f} km² · yeni × yeni {bin2:.1f} km²")
# --- dayanma ölçümü (hat_olc.py ile aynı ölçüt: 5 km örnek, ≤ 2 km değiyor) ---
hl = [h for h in dolgu._dayama_hatlar() if dolgu._gk(h["f"]) <= dolgu._gk(GUN) < dolgu._gk(h["t"])]
def birles(ekler):
    k = collections.defaultdict(list)
    for kim, g in govdeler: k[kim].append(g)
    for p in parcalar: k[p["kim"]].append(p["g"])
    for p in ekler: k[p["kim"]].append(p["g"])
    return {a: unary_union(v) for a, v in k.items()}
def olc(GV):
    T = collections.Counter(); H = collections.Counter()
    for h in hl:
        ln = h["hat"]; n = max(2, int(ln.length * 111 / 5)); adim = ln.length * 105.0 / n
        pts = shapely.line_interpolate_point(ln, np.linspace(0, ln.length, n)) if ln.geom_type == "LineString" else \
            np.concatenate([shapely.line_interpolate_point(q, np.linspace(0, q.length, max(2, int(q.length * 111 / 5)))) for q in ln.geoms])
        for kim in (h["ks"], h["kg"]):
            g = GV.get(kim)
            if g is None: T["gövde yok"] += adim * len(pts); continue
            d = shapely.distance(g.boundary, pts) * 108; ic = shapely.contains(g, pts)
            T["değiyor"] += float((d <= 2).sum()) * adim; T["boşluk"] += float(((d > 2) & ~ic).sum()) * adim; T["taşma"] += float(((d > 2) & ic).sum()) * adim
            # kalan boşluğun sebebi: örnek noktası BAŞKA devletin toprağında mı (hattı aşan komşu), sahipsiz mi
            bm = (d > 2) & ~ic
            if bm.any():
                bp = pts[bm]; dolu_mu = np.zeros(len(bp), bool)
                for k2, g2 in GV.items():
                    if k2 != kim and g2.intersects(ln):
                        dolu_mu |= shapely.contains(g2, bp)
                H["BAŞKASININ toprağı"] += float(dolu_mu.sum()) * adim; H["sahipsiz"] += float((~dolu_mu).sum()) * adim
            for lo_, hi_, e in ((2, 10, "2-10"), (10, 50, "10-50"), (50, 200, "50-200"), (200, 1e9, ">200")):
                H[e] += float(((d > lo_) & (d <= hi_) & ~ic).sum()) * adim
    s = sum(T.values()) or 1
    return " · ".join(f"{k} %{100 * v / s:.1f}" for k, v in T.most_common()) + f" · toplam {s:,.0f} km · boşluk derinliği km {dict((k, round(v)) for k, v in H.items())}"
print("ÖNCE  (A+B)        :", olc(birles([])))
print("SONRA (A+B+dayama) :", olc(birles(ek)))
if len(sys.argv) > 3:
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
    from proto_ortak import png_yaz
    K = tuple(float(x) for x in sys.argv[3].split(",")); kutu = box(K[2], K[0], K[3], K[1])
    W = 520; Hh = int(W * (K[1] - K[0]) / (K[3] - K[2]) / math.cos(math.radians((K[0] + K[1]) / 2)))
    lo = K[2] + (np.arange(W) + .5) * (K[3] - K[2]) / W; la = K[1] - (np.arange(Hh) + .5) * (K[1] - K[0]) / Hh
    LO, LA = np.meshgrid(lo, la); rs = np.random.RandomState(7)
    renk = {k: tuple(int(x) for x in rs.randint(70, 230, 3)) for k in sorted(gov)}
    def ciz(GV):
        img = np.full((Hh, W, 3), 245, np.uint8)
        for k, g in GV.items():
            g = g.intersection(kutu)
            if not g.is_empty: img[shapely.contains_xy(g, LO, LA)] = renk.get(k, (120, 120, 120))
        for h in hl:
            ln = h["hat"]
            if not ln.intersects(kutu): continue
            p = shapely.line_interpolate_point(ln, np.linspace(0, ln.length, max(2, int(ln.length * 400)))) if ln.geom_type == "LineString" else None
            if p is None: continue
            i = ((shapely.get_x(p) - K[2]) / (K[3] - K[2]) * W).astype(int); j = ((K[1] - shapely.get_y(p)) / (K[1] - K[0]) * Hh).astype(int)
            m = (i >= 1) & (i < W - 1) & (j >= 1) & (j < Hh - 1)
            for di in (-1, 0, 1):
                for dj in (-1, 0, 1): img[j[m] + dj, i[m] + di] = (0, 0, 0)
        return img
    png_yaz(sys.argv[2], np.concatenate([ciz(birles([])), np.zeros((Hh, 8, 3), np.uint8), ciz(birles(ek))], axis=1))
    print("PNG", sys.argv[2])
