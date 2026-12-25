"""SINIR HATTINA DAYANMA ÖLÇÜMÜ — yayındaki gerçek gövde (koşu 1224) × o gün geçerli C/D/E/F hatları.
Her hat 5 km'de bir örneklenir; her taraf için örnek noktasının o tarafın gövdesine uzaklığı ölçülür:
  DEĞİYOR  : gövde sınırı hatta ≤ 2 km
  BOŞLUK   : nokta gövdenin DIŞINDA ve gövde > 2 km uzakta (boya hatta gelmemiş)
  TAŞMA    : nokta gövdenin İÇİNDE ve sınır > 2 km uzakta (boya hattı aşmış)
  GÖVDE YOK: o tarafın o gün devletler_harita'da gövdesi yok (Osmanlı donemler'dedir; kimlik eşleşmedi)
İki kez ölçer: A (yalnız gövde) ve A+B (gövde + dolgu katmanı).
Kullanım: py hat_olc.py <gun> [lat0,lat1,lon0,lon1]   (depo kökünden)"""
import sys, os, re, json, math, collections
import numpy as np, shapely
from shapely.geometry import Polygon, LineString, box
from shapely.ops import unary_union
SP = os.environ.get("HAT_OLC_SP", "/private/tmp/claude-501/s/066746116904/scratchpad/")
REPO = os.getcwd()
sys.path.insert(0, os.path.join(REPO, "arac"))
GUN = sys.argv[1]
KUTU = tuple(float(x) for x in sys.argv[2].split(",")) if len(sys.argv) > 2 else None
idx = open(os.path.join(REPO, "index.html"), encoding="utf8").read()
dos = sorted(set(re.findall(r'src="(data/d_sinirlar[^"?]*)', idx)))
hat = []
for f in dos:
    for ln in open(os.path.join(REPO, f), encoding="utf8"):
        ln = ln.strip().rstrip(",")
        if ln.startswith('{"id"'):
            try: hat.append(json.loads(ln))
            except Exception: pass
def pad(s):
    if not s or s[0] == "-": return s
    y, a, k = s.partition("-"); return y.zfill(4) + a + k
akt = [h for h in hat if h.get("sinif") in ("C", "D", "E", "F") and pad(h.get("f") or "0000") <= GUN < pad(h.get("t") or "9999") and len(h.get("hat", [])) >= 2]
print(f"hat dosyası {len(dos)} · okunan kayıt {len(hat)} · {GUN} günü geçerli C/D/E/F: {len(akt)}")
import girdi
alt = {}
for k in girdi.oku_devletler():
    if k.get("id"): alt[k["id"]] = k.get("harita") or k["id"]
js = lambda l: json.loads(l[l.index("=") + 1:].strip().rstrip(";"))
def havuz(satir):
    r = satir[satir.index("=") + 1:].strip()[2:-2].split("],[[")
    def al(k):
        s = r[k]
        if not s.startswith("[["): s = "[" + s if s.startswith("[") else "[[" + s
        if not s.endswith("]]"): s = s + "]" if s.endswith("]") else s + "]]"
        return json.loads(s)
    return al
lines = open(SP + "devletler_harita.js", encoding="utf8").read().split("\n")
halka = js(lines[4]); harita = js(lines[5]); ring = havuz(lines[3])
ist = set()
for h in akt:
    for t in h.get("taraflar", []): ist.add(t); ist.add(alt.get(t, t))
gov = {}
for d in harita:
    if d["id"] not in ist: continue
    ps = []
    for p in d["dnm"]:
        if p["f"] <= GUN < p["t"]:
            for pi in p["g"]:
                r = [ring(k) for k in halka[pi]]
                try: ps.append(Polygon(r[0], r[1:]).buffer(0))
                except Exception: pass
    if ps: gov[d["id"]] = unary_union(ps)
print("gövdesi bulunan taraf:", len(gov), "/ istenen", len(ist))
del lines
dl = open(SP + "dolgu.js", encoding="utf8").read().split("\n")
dh = js(dl[8]); DG = js(dl[9]); dring = havuz(dl[7])
le = lambda f: f.startswith("-") or f <= GUN
gt = lambda t: (not t.startswith("-")) and GUN < t
dgov = collections.defaultdict(list)
for r in DG:
    if r["k"] in ist and le(r["f"]) and gt(r["t"]):
        for pi in r["p"]:
            rr = [dring(k) for k in dh[pi]]
            try: dgov[r["k"]].append(Polygon(rr[0], rr[1:]).buffer(0))
            except Exception: pass
govB = {}
for k in set(gov) | set(dgov):
    govB[k] = unary_union(([gov[k]] if k in gov else []) + dgov.get(k, []))
print("dolgu parçası olan taraf:", len(dgov))
def olc(GV, ad):
    T = collections.Counter(); H = collections.Counter(); HT = collections.Counter(); satir = []
    for h in akt:
        ln = LineString(h["hat"])
        if KUTU and not ln.intersects(box(KUTU[2], KUTU[0], KUTU[3], KUTU[1])): continue
        L = ln.length; n = max(2, int(L * 111.0 / 5)); adim_km = L * 105.0 / n
        pts = shapely.line_interpolate_point(ln, np.linspace(0, L, n))
        for t in h.get("taraflar", []):
            g = GV.get(t) if t in GV else GV.get(alt.get(t, t))
            if g is None: T["GÖVDE YOK"] += adim_km * n; continue
            d = shapely.distance(g.boundary, pts) * 108.0; ic = shapely.contains(g, pts)
            deg = d <= 2.0; bos = (~deg) & (~ic); tas = (~deg) & ic
            for a_, m in (("DEĞİYOR", deg), ("BOŞLUK", bos), ("TAŞMA", tas)): T[a_] += float(m.sum()) * adim_km
            for lo_, hi_, e in ((2, 10, "2-10 km"), (10, 50, "10-50 km"), (50, 200, "50-200 km"), (200, 1e9, ">200 km")):
                H[e] += float((bos & (d > lo_) & (d <= hi_)).sum()) * adim_km
                HT[e] += float((tas & (d > lo_) & (d <= hi_)).sum()) * adim_km
            satir.append((h["id"], t, h["sinif"], round(L * 105), round(float(deg.mean()) * 100), round(float(bos.mean()) * 100), round(float(tas.mean()) * 100),
                          round(float(np.median(d[bos])) if bos.any() else 0), round(float(np.median(d[tas])) if tas.any() else 0)))
    top = sum(T.values())
    print("==", ad, "toplam hat-yaka km:", round(top), "·", " · ".join(f"{k} %{100 * v / top:.1f}" for k, v in T.most_common()))
    print("   boşluk derinliği km:", {k: round(v) for k, v in H.items()}, "| taşma derinliği km:", {k: round(v) for k, v in HT.items()})
    return satir
olc(gov, "A (yalnız gövde)")
satir = olc(govB, "A+B (gövde + dolgu)")
if KUTU:
    print("hat | taraf | sınıf | km | değiyor% | boşluk% | taşma% | boşluk medyan km | taşma medyan km")
    for r in sorted(satir, key=lambda r: r[4])[:30]: print("  ", *r)
json.dump(satir, open(SP + "hat_olc_%s.json" % GUN, "w"), ensure_ascii=False)
