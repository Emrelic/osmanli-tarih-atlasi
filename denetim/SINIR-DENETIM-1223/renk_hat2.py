"""Renk bolgesi <-> D/E/F hat oturumu, coklu kesit (ESKI harita). Kullanim: renk_hat2.py ESIK_KM tarih1 tarih2 ...
Havuz bir kez okunur (bayt, parcali). UYUMSUZ hatlar icin seyreklik ayrimi: sapan hat noktalarinin en yakin atlas
yerlesimine (o gun sahipli) medyan uzakligi > 100 km ise 'seyrek-petek-emilmesi', degilse 'inceleme'."""
import sys, os, re, json, subprocess, ctypes, glob, io, contextlib
sys.stdout.reconfigure(encoding="utf-8")
ESIK = float(sys.argv[1]); GUNLER = sys.argv[2:]
class MS(ctypes.Structure):
    _fields_ = [("l", ctypes.c_ulong), ("m", ctypes.c_ulong), ("tp", ctypes.c_ulonglong), ("ap", ctypes.c_ulonglong),
                ("tv", ctypes.c_ulonglong), ("av", ctypes.c_ulonglong), ("x", ctypes.c_ulonglong), ("y", ctypes.c_ulonglong), ("z", ctypes.c_ulonglong)]
ms = MS(); ms.l = ctypes.sizeof(ms); ctypes.windll.kernel32.GlobalMemoryStatusEx(ctypes.byref(ms))
print("bos RAM GB %.1f" % (ms.ap / 2**30))
if ms.ap / 2**30 < 3.5:
    print("BELLEK YETMEZ"); sys.exit(3)
ham = open("data/devletler_harita.js", "rb").read(); sat = ham.split(b"\n")
def al(on):
    for s in sat:
        if s.startswith(on): return s[len(on):].rstrip().rstrip(b";")
    raise SystemExit("yok")
HAR = json.loads(al(b"window.DEVLET_HARITA = ").decode("utf-8"))
HALKA = json.loads(al(b"window.DEVLET_PARCA_HALKA = ").decode("utf-8"))
parcalar = al(b"window.DEVLET_PARCALAR = ")[2:-2].split(b"]],[[")
del ham, sat
def halka_coz(i):
    return [(float(x), float(y)) for x, y in re.findall(rb"\[?(-?\d+\.?\d*),(-?\d+\.?\d*)\]?", parcalar[i])]
from shapely.geometry import Polygon, LineString, Point
from shapely.ops import unary_union
from shapely import make_valid
from shapely.strtree import STRtree
sys.path.insert(0, os.path.join(os.getcwd(), "arac"))
with contextlib.redirect_stdout(io.StringIO()):
    import girdi
    Y = girdi.yukle()
Y = Y[0] if isinstance(Y, tuple) else Y
js = ("const fs=require('fs'),vm=require('vm');const w={};w.window=w;vm.createContext(w);"
      "vm.runInContext(fs.readFileSync('data/devletler.js','utf8'),w);const o=[];"
      "for(const k of Object.keys(w)){const v=w[k];if(Array.isArray(v))for(const d of v)if(d&&d.id)o.push([d.id,d.harita||null]);}"
      "process.stdout.write(JSON.stringify(o))")
ALIAS = {i: (h or i) for i, h in json.loads(subprocess.run(["node", "-e", js], capture_output=True).stdout.decode("utf-8"))}
js2 = ("const fs=require('fs'),vm=require('vm');const w={};w.window=w;vm.createContext(w);"
       "for(const f of process.argv.slice(1)){try{vm.runInContext(fs.readFileSync(f,'utf8'),w)}catch(e){}}const o=[];"
       "for(const k of Object.keys(w)){if(!/^D_SINIRLAR/.test(k))continue;const v=w[k];if(Array.isArray(v))for(const d of v)if(d&&d.hat)o.push(d);}"
       "process.stdout.write(JSON.stringify(o))")
DOS = sorted(glob.glob("data/d_sinirlar*.js"))
HATLAR = json.loads(subprocess.run(["node", "-e", js2] + DOS, capture_output=True).stdout.decode("utf-8"))
print("toplam hat tanimi", len(HATLAR))
def sahipli(y, g):
    for k in ("d", "s", "v"):
        for p in y.get(k) or []:
            if p["f"] <= g < p["t"]: return True
    return False
KM = 111.0
os.makedirs("denetim/SINIR-DENETIM-1223", exist_ok=True)
for GUN in GUNLER:
    GOV = {}
    for s in HAR:
        for p in s["dnm"]:
            if p["f"] <= GUN < p["t"]:
                polys = []
                for q in p["g"]:
                    if not isinstance(q, int): continue
                    rl = [r for r in (halka_coz(h) for h in HALKA[q]) if len(r) >= 4]
                    if not rl: continue
                    try:
                        pg = Polygon(rl[0], rl[1:]); polys.append(make_valid(pg) if not pg.is_valid else pg)
                    except Exception: pass
                if polys:
                    u = unary_union(polys)
                    gs = [g for g in getattr(u, "geoms", [u]) if g.geom_type in ("Polygon", "MultiPolygon")]
                    if gs: GOV[s["id"]] = unary_union(gs)
                break
    nok = [Point(y["lon"], y["lat"]) for y in Y if y.get("lat") is not None and y.get("lon") is not None and sahipli(y, GUN)]
    agac = STRtree(nok) if nok else None
    out = []
    for h in HATLAR:
        if not ((h.get("f") or "0000") <= GUN < (h.get("t") or "9999")): continue
        a, b = h["taraflar"][0], h["taraflar"][1]
        ga, gb = (GOV.get(a) or GOV.get(ALIAS.get(a, a))), (GOV.get(b) or GOV.get(ALIAS.get(b, b)))
        if ga is None or gb is None:
            out.append((h["id"], a, b, h.get("sinif"), "govde yok", "", "", "", "")); continue
        ln = LineString(h["hat"]); n = max(20, int(ln.length / 0.05))
        pts = [ln.interpolate(i / n, normalized=True) for i in range(n + 1)]
        da = [min(p.distance(ga.boundary), p.distance(gb.boundary)) * KM for p in pts]
        kap = sum(1 for d in da if d <= ESIK) / len(da)
        p95 = sorted(da)[int(.95 * (len(da) - 1))]
        hukum = "UYUMLU" if kap >= 0.9 else ("KISMI" if kap >= 0.5 else "UYUMSUZ")
        sey = ""
        if hukum != "UYUMLU" and agac is not None:
            sap = [p for p, d in zip(pts, da) if d > ESIK]
            uz = sorted(p.distance(nok[agac.nearest(p)]) * KM for p in sap)
            med = uz[len(uz) // 2] if uz else 0
            sey = "seyrek-petek-emilmesi (medyan en yakin nokta %.0f km)" % med if med > 100 else "inceleme (medyan en yakin nokta %.0f km)" % med
        out.append((h["id"], a, b, h.get("sinif"), hukum, "%.2f" % kap, "%.1f" % p95, "%.0f" % (ln.length * KM), sey))
    with open("denetim/SINIR-DENETIM-1223/renk-hat-%s.tsv" % GUN, "w", encoding="utf-8") as f:
        f.write("hat\ttaraf_a\ttaraf_b\tsinif\thukum\tkapsama_esik%gkm\tp95_km\tuzunluk_km\tayrim\n" % ESIK)
        for r in out: f.write("\t".join(map(str, r)) + "\n")
    from collections import Counter
    c = Counter(r[4] for r in out); sy = Counter(r[8].split(" ")[0] for r in out if r[4] == "UYUMSUZ")
    print(GUN, "govde", len(GOV), "hat", len(out), dict(c), dict(sy))
