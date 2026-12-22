"""Renk bolgesi <-> D/E/F hat oturumu (ESKI harita, tek kesit). Bellek bekcili, parcali: 521 MB havuz bytes olarak okunur,
yalniz kesitte etkin devlet govdelerinin halkalari ayrisir."""
import sys, os, re, json, math, subprocess, ctypes
sys.stdout.reconfigure(encoding="utf-8")
GUN = sys.argv[1]; ESIK = float(sys.argv[2]) if len(sys.argv) > 2 else 5.0
DOSYA = sys.argv[3] if len(sys.argv) > 3 else "data/d_sinirlar_2000.js"

class MS(ctypes.Structure):
    _fields_ = [("l", ctypes.c_ulong), ("m", ctypes.c_ulong), ("tp", ctypes.c_ulonglong), ("ap", ctypes.c_ulonglong),
                ("tv", ctypes.c_ulonglong), ("av", ctypes.c_ulonglong), ("x", ctypes.c_ulonglong), ("y", ctypes.c_ulonglong), ("z", ctypes.c_ulonglong)]
ms = MS(); ms.l = ctypes.sizeof(ms); ctypes.windll.kernel32.GlobalMemoryStatusEx(ctypes.byref(ms))
bos = ms.ap / 2**30
print("bos RAM GB %.1f, bos sanal GB %.1f" % (bos, ms.av / 2**30))
if bos < 3.5:
    print("BELLEK YETMEZ: >=3.5 GB bos RAM gerek; durduruldu"); sys.exit(3)

ham = open("data/devletler_harita.js", "rb").read()
sat = ham.split(b"\n")
def al(on):
    for s in sat:
        if s.startswith(on): return s[len(on):].rstrip().rstrip(b";")
    raise SystemExit("yok " + on.decode())
HAR = json.loads(al(b"window.DEVLET_HARITA = ").decode("utf-8"))
HALKA = json.loads(al(b"window.DEVLET_PARCA_HALKA = ").decode("utf-8"))
havuz_b = al(b"window.DEVLET_PARCALAR = ")
del ham, sat
parcalar = havuz_b[2:-2].split(b"]],[[")      # her parca: halka koordinat dizisi govdesi
del havuz_b
print("havuz halka", len(parcalar), "halka-grup", len(HALKA), "devlet", len(HAR))

def halka_coz(i):
    b = parcalar[i]
    xs = re.findall(rb"\[?(-?\d+\.?\d*),(-?\d+\.?\d*)\]?", b)
    return [(float(x), float(y)) for x, y in xs]

from shapely.geometry import Polygon, MultiPolygon, LineString, Point
from shapely.ops import unary_union
from shapely import make_valid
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
                    pg = Polygon(rl[0], rl[1:])
                    polys.append(make_valid(pg) if not pg.is_valid else pg)
                except Exception:
                    pass
            if polys:
                u = unary_union(polys)
                gs = [g for g in getattr(u, "geoms", [u]) if g.geom_type in ("Polygon", "MultiPolygon")]
                if gs: GOV[s["id"]] = unary_union(gs)
            break
print("kesitte govdesi kurulan devlet", len(GOV))

js = ("const fs=require('fs'),vm=require('vm');const w={};w.window=w;vm.createContext(w);"
      "vm.runInContext(fs.readFileSync('data/devletler.js','utf8'),w);const o=[];"
      "for(const k of Object.keys(w)){const v=w[k];if(Array.isArray(v))for(const d of v)if(d&&d.id)o.push([d.id,d.harita||null]);}"
      "process.stdout.write(JSON.stringify(o))")
ALIAS = {i: (h or i) for i, h in json.loads(subprocess.run(["node", "-e", js], capture_output=True).stdout.decode("utf-8"))}
js2 = ("const fs=require('fs'),vm=require('vm');const w={};w.window=w;vm.createContext(w);"
       "vm.runInContext(fs.readFileSync(process.argv[1],'utf8'),w);const o=[];"
       "for(const k of Object.keys(w)){if(!/^D_SINIRLAR/.test(k))continue;const v=w[k];if(Array.isArray(v))for(const d of v)o.push(d);}"
       "process.stdout.write(JSON.stringify(o))")
HAT = json.loads(subprocess.run(["node", "-e", js2, DOSYA], capture_output=True).stdout.decode("utf-8"))
KM = 111.0
out = []
for h in HAT:
    if not (h["f"] <= GUN < h["t"]): continue
    a, b = h["taraflar"][0], h["taraflar"][1]
    ga, gb = (GOV.get(a) or GOV.get(ALIAS.get(a, a))), (GOV.get(b) or GOV.get(ALIAS.get(b, b)))
    if ga is None or gb is None:
        out.append((h["id"], a, b, h.get("sinif"), "govde yok", "", "", "")); continue
    ln = LineString(h["hat"])
    n = max(20, int(ln.length / 0.05))
    pts = [ln.interpolate(i / n, normalized=True) for i in range(n + 1)]
    da = sorted(Point(p).distance(ga.boundary) * KM for p in pts)
    db = sorted(Point(p).distance(gb.boundary) * KM for p in pts)
    dmin = [min(x, y) for x, y in zip(da, db)]
    kap = sum(1 for p in pts if min(Point(p).distance(ga.boundary), Point(p).distance(gb.boundary)) * KM <= ESIK) / len(pts)
    p95 = sorted(min(Point(p).distance(ga.boundary), Point(p).distance(gb.boundary)) * KM for p in pts)[int(.95 * (len(pts) - 1))]
    hukum = "UYUMLU" if kap >= 0.9 else ("KISMI" if kap >= 0.5 else "UYUMSUZ")
    out.append((h["id"], a, b, h.get("sinif"), hukum, "%.2f" % kap, "%.1f" % p95, "%.0f" % (ln.length * KM)))
os.makedirs("denetim/SINIR-DENETIM-1223", exist_ok=True)
with open("denetim/SINIR-DENETIM-1223/renk-hat-%s.tsv" % GUN, "w", encoding="utf-8") as f:
    f.write("hat\ttaraf_a\ttaraf_b\tsinif\thukum\tkapsama_esik%gkm\tp95_km\tuzunluk_km\n" % ESIK)
    for r in out: f.write("\t".join(map(str, r)) + "\n")
from collections import Counter
print(Counter(r[4] for r in out))

