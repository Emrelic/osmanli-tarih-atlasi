# -*- coding: utf-8 -*-
"""Enklav / kirinti / bosluk / __BOSLUK__ taramasi (23 Aralik 2026). YALNIZ OKUR. ESKI (kosu oncesi) harita.

Kullanim (depo kokunden):
  py denetim/BOSLUK-TARAMA-1223/tara.py <dolgu.js> [tarih ...]
  once: kodla.py coz-c data data/devletler_harita.js ; ... data/donemler.js donem ; ... <dolgu.js> dolgu
Cikti: ayni klasorde enklav.tsv kirinti.tsv bosluk.tsv bosluk-yerlesim.tsv sayim.json
"""
import contextlib, ctypes, io, json, math, os, re, subprocess, sys, time
import numpy as np
import shapely
from shapely import STRtree, make_valid
from shapely.geometry import LineString, Point, Polygon, box, shape
from shapely.ops import unary_union

sys.stdout.reconfigure(encoding="utf-8")
KOK = os.getcwd()
CIK = os.path.dirname(os.path.abspath(__file__))
sys.path[:0] = [os.path.join(KOK, "arac"), os.path.join(KOK, "arac", "olc_enklav")]
import girdi
from _ortak import km2

DOLGU = sys.argv[1]
GUNLER = sys.argv[2:] or ["1300-06-15", "1500-06-15", "1700-06-15", "1850-06-15", "1914-07-01", "2000-06-15"]
DIKIS = 0.005      # ~500 m: petek arasi kil payi kopukluk sayilmaz
YAKIN = 0.015      # ~1.5 km: sinir ornek noktasinin komsusu
T0 = time.time()


def log(*a):
    print(round(time.time() - T0), "sn", *a, flush=True)


class MS(ctypes.Structure):
    _fields_ = [("l", ctypes.c_ulong), ("m", ctypes.c_ulong)] + [(n, ctypes.c_ulonglong) for n in "abcdefg"]


def bellek(adim):
    """Bos RAM < 5 GB ise 5 dk x 6 bekle; kullanim > %85 ise dur."""
    for k in range(7):
        ms = MS(); ms.l = ctypes.sizeof(ms)
        ctypes.windll.kernel32.GlobalMemoryStatusEx(ctypes.byref(ms))
        bos = ms.b / 2**30
        log("bellek", adim, "bos %.1f GB, kullanim %%%d" % (bos, ms.m))
        if ms.m > 85:
            sys.exit("DURDU: bellek kullanimi %%85 ustu (%s) - olculemedi (RAM)" % adim)
        if bos >= 5:
            return
        if k < 6:
            time.sleep(300)
    sys.exit("DURDU: bos RAM < 5 GB (%s) - olculemedi (RAM)" % adim)


def satirlar(yol, adlar):
    on = {("window.%s = " % a).encode(): a for a in adlar}
    out = {}
    with open(yol, "rb") as f:
        for line in f:
            for o, a in on.items():
                if line.startswith(o):
                    out[a] = line[len(o):].rstrip().rstrip(b";")
    assert len(out) == len(adlar), (yol, list(out))
    return out


class Havuz:
    """Halka havuzu; halkalar istendikce cozulur."""
    def __init__(self, ham, parca):
        assert ham[:3] == b"[[[" and ham[-3:] == b"]]]", ham[:20]
        self.H = ham[3:-3].split(b"]],[[")
        self.PH = json.loads(parca)
        self.c = {}

    def halka(self, i):
        return np.array(self.H[i].replace(b"],[", b",").split(b","), dtype=np.float64).reshape(-1, 2)

    def poly(self, i):
        p = self.c.get(i)
        if p is None:
            rl = [r for r in (self.halka(h) for h in self.PH[i]) if len(r) >= 4]
            p = Polygon(rl[0], rl[1:]) if rl else Polygon()
            if not p.is_valid:
                p = make_valid(p)
            self.c[i] = p
        return p


def cokgenler(u):
    for x in getattr(u, "geoms", [u]):
        if x.geom_type == "Polygon" and not x.is_empty:
            yield x
        elif hasattr(x, "geoms"):
            yield from cokgenler(x)


bellek("havuz okuma")
s = satirlar("data/devletler_harita.js", ["DEVLET_PARCALAR", "DEVLET_PARCA_HALKA", "DEVLET_HARITA", "URETIM_IZI"] )
HV = Havuz(s.pop("DEVLET_PARCALAR"), s.pop("DEVLET_PARCA_HALKA"))
VD = json.loads(s.pop("DEVLET_HARITA"))
IZ = s.pop("URETIM_IZI")[:300].decode("utf-8", "replace")
s = satirlar("data/donemler.js", ["PARCALAR", "PARCA_HALKA", "DONEMLER"])
HO = Havuz(s.pop("PARCALAR"), s.pop("PARCA_HALKA"))
OD = json.loads(s.pop("DONEMLER"))
s = satirlar(DOLGU, ["DOLGU_PARCALAR", "DOLGU_PARCA_HALKA", "DOLGU"])
HD = Havuz(s.pop("DOLGU_PARCALAR"), s.pop("DOLGU_PARCA_HALKA"))
DG = json.loads(s.pop("DOLGU"))
del s
log("URETIM_IZI", IZ)

with contextlib.redirect_stdout(io.StringIO()):
    Y = girdi.yukle(sessiz=True)
js = ("const fs=require('fs'),vm=require('vm');const w={};w.window=w;vm.createContext(w);"
      "vm.runInContext(fs.readFileSync('data/devletler.js','utf8'),w);const o=[];"
      "for(const k of Object.keys(w)){const v=w[k];if(Array.isArray(v))for(const d of v)if(d&&d.id)o.push([d.id,d.harita||null]);}"
      "process.stdout.write(JSON.stringify(o))")
ALIAS = {i: (h or i) for i, h in json.loads(subprocess.run(["node", "-e", js], capture_output=True).stdout.decode("utf-8"))}

# kara - gol maskesi ve kiyi cizgileri (bir kez)
bellek("kara maskesi")


def ne(ad):
    for f in json.load(open(os.path.join(KOK, "veri-kaynak", ad), encoding="utf-8"))["features"]:
        for p in cokgenler(shape(f["geometry"])):
            yield from cokgenler(p if p.is_valid else make_valid(p))


BOLGE = box(-180, -60, 180, 85)     # uret_petek.py BOLGE (okunarak kopyalandi)
KARA = list(ne("ne_10m_land.geojson"))
GOL = list(ne("ne_10m_lakes.geojson"))
KAG, GAG = STRtree(KARA), STRtree(GOL)


def cizgiler(polys):
    out = []
    for p in polys:
        for r in [p.exterior] + list(p.interiors):
            c = np.asarray(r.coords)
            out += [LineString(c[i:i + 65]) for i in range(0, len(c) - 1, 64)]
    return STRtree(out)


KIYI, GKIYI = cizgiler(KARA), cizgiler(GOL)
KAROB = 15
KARO = []
for x in range(-180, 180, KAROB):
    for y in range(-60, 85, KAROB):
        b = (x, y, x + KAROB, min(85, y + KAROB))
        kb = box(*b)
        kp = [shapely.clip_by_rect(KARA[i], *b) for i in KAG.query(kb, predicate="intersects")]
        if not kp:
            continue
        z = unary_union([make_valid(q) for q in kp])
        gp = [make_valid(shapely.clip_by_rect(GOL[i], *b)) for i in GAG.query(kb, predicate="intersects")]
        if gp:
            z = z.difference(unary_union(gp))
        if not z.is_empty:
            KARO.append((b, z))
log("karo", len(KARO))


def ornekle(halkalar):
    """halka(lar) boyunca ~0.05 derece aralikli noktalar (toplam 40..6000)"""
    ls = [LineString(r.coords) for r in halkalar]
    top = sum(l.length for l in ls)
    n = int(min(6000, max(40, top / 0.05)))
    pts = []
    for l in ls:
        k = max(2, int(round(n * l.length / top))) if top else 2
        pts.append(shapely.line_interpolate_point(l, (np.arange(k) + 0.5) / k, normalized=True))
    return np.concatenate(pts)


def cevre(halkalar, agac, kim, kendi=None):
    """sinir noktalarinin paylari: {devlet: pay}, deniz, gol, bos"""
    pts = ornekle(halkalar)
    n = len(pts)
    hit = [set() for _ in range(n)]
    for i, j in agac.query(pts, predicate="dwithin", distance=YAKIN).T:
        if kim[j] != kendi:
            hit[i].add(kim[j])
    say, kalan = {}, []
    for i, h in enumerate(hit):
        if h:
            for d in h:
                say[d] = say.get(d, 0) + 1 / len(h)
        else:
            kalan.append(i)
    deniz = gol = 0
    if kalan:
        kp = pts[kalan]
        dz = set(KIYI.query(kp, predicate="dwithin", distance=YAKIN)[0].tolist())
        gl = set(GKIYI.query(kp, predicate="dwithin", distance=YAKIN)[0].tolist())
        deniz, gol = len(dz - gl), len(gl)
    return ({k: v / n for k, v in sorted(say.items(), key=lambda x: -x[1])},
            deniz / n, gol / n, (len(kalan) - deniz - gol) / n)


def aktif(p, g):
    return (p.get("f") or "-9999") <= g < (p.get("t") or "9999")


def sahipler(y, g):
    """o gun yerlesimin sahipleri (harita anahtari)"""
    out = set()
    for k in ("d", "v"):
        if any(aktif(p, g) for p in y.get(k) or []):
            out.add("OSMANLI")
    for p in y.get("s") or []:
        if aktif(p, g) and p.get("d"):
            out |= {p["d"], ALIAS.get(p["d"], p["d"])}
    return out


def var_mi(y, g):
    k, t = y.get("kur"), y.get("yik")
    return not (k is not None and str(k) > g[:len(str(k))]) and not (t is not None and str(t) <= g[:len(str(t))])


def yz(v):
    return " ".join("%s:%d" % (k, round(p * 100)) for k, p in list(v.items())[:4])


T = {"enklav": ["gun", "devlet", "alan_km2", "ana_parca", "cevreleyen", "cevreleyen_pay", "kendi_yerlesim", "yerlesimler", "lat", "lon", "en_yakin"],
     "kirinti": ["gun", "devlet", "alan_km2", "konum", "cevre", "deniz_pay", "lat", "lon", "en_yakin"],
     "bosluk": ["gun", "alan_km2", "sinif", "cevre", "deniz_pay", "dolgu_pay", "kural3_adayi", "BOSLUK_yerlesim", "diger_yerlesim", "nokta_sayisi", "lat", "lon", "en_yakin"],
     "bosluk-yerlesim": ["gun", "yerlesim", "lat", "lon", "dosya", "A_haritada", "dolguda"]}
R = {k: [] for k in T}
SAY = {}
if os.path.exists(os.path.join(CIK, "sayim.json")):     # parcali kosu: baska kesitlerin sonuclari korunur
    SAY = {k: v for k, v in json.load(open(os.path.join(CIK, "sayim.json"), encoding="utf-8")).items() if k not in GUNLER}
    for k in T:
        with open(os.path.join(CIK, k + ".tsv"), encoding="utf-8") as f:
            for line in list(f)[1:]:
                r = line.rstrip("\n").split("\t")
                if r[0] not in GUNLER:
                    if k != "bosluk-yerlesim":
                        r[1 if k == "bosluk" else 2] = float(r[1 if k == "bosluk" else 2])
                    R[k].append(r)

NOK = [y for y in Y if y.get("lat") is not None and y.get("lon") is not None]

for g in GUNLER:
    bellek("kesit " + g)
    nok = [y for y in NOK if var_mi(y, g)]
    NP = shapely.points([[y["lon"], y["lat"]] for y in nok])
    NAG = STRtree(NP)
    own = [sahipler(y, g) for y in nok]

    def yakin(pt):
        return nok[int(NAG.nearest(pt))]["ad"]

    gov = {}
    for st in VD:
        for d in st["dnm"]:
            if aktif(d, g):
                gov.setdefault(st["id"], []).extend(HV.poly(i) for i in d["g"] if isinstance(i, int))
    od = [d for d in OD if aktif(d, g)]
    od = od or [{}]     # 1923 sonrasi DONEMLER kaydi yok: Osmanli govdesi bos
    for al in ("o", "v"):
        gov.setdefault("OSMANLI", []).extend(HO.poly(i) for i in od[0].get(al) or [])
    gov = {k: v for k, v in gov.items() if v}
    ham = [q for v in gov.values() for p in v for q in cokgenler(p)]
    HAM = STRtree(ham)
    log(g, "devlet", len(gov), "ham parca", len(ham))

    comp, kim, ana = [], [], []
    for dv, ps in gov.items():
        cs = list(cokgenler(unary_union([p.buffer(DIKIS, quad_segs=2) for p in ps])))
        al = [km2(c) for c in cs]
        en = max(range(len(cs)), key=al.__getitem__)
        for i, c in enumerate(cs):
            comp.append(c); kim.append(dv); ana.append((i == en, al[i]))
    CAG = STRtree(comp)
    log(g, "bilesen", len(comp))

    # (a) enklav  (b) kirinti
    say = dict(devlet=len(gov), a_yerlesimli=0, a_noktasiz=0, b_kara=0, b_ada=0)
    for n, c in enumerate(comp):
        anam, alan = ana[n]
        if alan < 1:
            continue
        dv = kim[n]
        ic = NAG.query(c, predicate="intersects")
        kendi = [nok[i]["ad"] for i in ic if dv in own[i]]
        kucuk = not anam and alan < 500 and not kendi
        if alan > 1.5e6:
            continue
        cv, dz, gl, bs = cevre([c.exterior], CAG, kim, dv)
        rp = c.representative_point()
        bas = [round(rp.y, 3), round(rp.x, 3), yakin(rp)]
        if cv:
            d1, p1 = next(iter(cv.items()))
            if dz <= 0.01 and p1 >= 0.9 and sum(cv.values()) - p1 <= 0.02:
                R["enklav"].append([g, dv, round(alan), int(anam), d1, round(p1, 2), len(kendi), ";".join(kendi[:5])] + bas)
                say["a_yerlesimli" if kendi else "a_noktasiz"] += 1
        if kucuk:
            konum = "ada/kiyi" if not cv and dz >= 0.6 else "kara"
            R["kirinti"].append([g, dv, round(alan, 1), konum, yz(cv), round(dz, 2)] + bas)
            say["b_ada" if konum != "kara" else "b_kara"] += 1
    log(g, "a/b", say)

    # (c) bosluk
    bellek("bosluk " + g)
    parca = []
    for b, z in KARO:
        ix = HAM.query(box(*b), predicate="intersects")
        if len(ix):
            u = unary_union([make_valid(shapely.clip_by_rect(ham[i], *b)) for i in ix])
            z = z.difference(u)
        parca += list(cokgenler(z))
    gaps = list(cokgenler(unary_union(parca)))
    del parca
    log(g, "ham bosluk", len(gaps))
    dp = [q for r in DG if aktif(r, g) for i in r["p"] for q in cokgenler(HD.poly(i))]
    DAG = STRtree(dp) if dp else None
    log(g, "dolgu parca", len(dp))
    boslukadlari = {i for i, y in enumerate(nok) if any(aktif(p, g) and p.get("d") == "__BOSLUK__" for p in y.get("s") or [])}
    boslukadlari = {i for i in boslukadlari if not any(aktif(p, g) for k in ("d", "v") for p in nok[i].get(k) or [])}   # d/v s:yi ezer
    say.update(c_toplam=0, c_km2=0, c_dolgu_sonrasi_km2=0, c_tek=0, c_cok=0, c_kiyi=0, c_devletsiz=0, c_serit=0,
               k3=0, k3_km2=0, k3_dolgusuz=0, k3_dolgusuz_km2=0, c500_tek=0, c500_cok=0, c500_kiyi=0, c500_devletsiz=0)
    HK = [k for k, v in gov.items() for p in v for _ in cokgenler(p)]
    for q in gaps:
        if q.area < 1e-5:
            continue
        alan = km2(q)
        if alan < 10:
            continue
        if 2 * q.area / q.length * 111 < 1.5:
            say["c_serit"] += 1
            continue
        cv, dz, gl, bs = cevre([q.exterior] + list(q.interiors), HAM, HK)
        dpay = 0.0
        if DAG is not None:
            ix = DAG.query(q, predicate="intersects")
            if len(ix):
                du = unary_union([make_valid(shapely.clip_by_rect(dp[i], *q.bounds)) for i in ix])
                dpay = min(1.0, q.intersection(du).area / q.area)
        sv = sum(cv.values())
        buyuk = [d for d, p in cv.items() if p >= 0.03]
        if not cv:
            sinif = "devletsiz"
        elif dz > 0.01:
            sinif = "kiyi"
        elif len(buyuk) >= 2:
            sinif = "cok"
        elif next(iter(cv.values())) >= 0.95 * (1 - gl) and next(iter(cv.values())) >= 0.97 * sv:
            sinif = "tek"
        else:
            sinif = "cok"
        ic = NAG.query(q, predicate="intersects")
        bb = [nok[i]["ad"] for i in ic if i in boslukadlari]
        dg = [nok[i]["ad"] for i in ic if i not in boslukadlari]
        rp = q.representative_point()
        k3 = int(sinif == "tek")
        R["bosluk"].append([g, round(alan), sinif, yz(cv), round(dz, 2), round(dpay, 2), k3, ";".join(bb[:6]), ";".join(dg[:6]),
                            len(ic), round(rp.y, 3), round(rp.x, 3), yakin(rp)])
        say["c_toplam"] += 1
        say["c_" + sinif] += 1
        say["c_km2"] += alan
        say["c_dolgu_sonrasi_km2"] += alan * (1 - dpay)
        if alan >= 500:
            say["c500_" + sinif] += 1
        if k3:
            say["k3"] += 1
            say["k3_km2"] += alan
            if dpay < 0.5:
                say["k3_dolgusuz"] += 1
                say["k3_dolgusuz_km2"] += alan

    # (d) __BOSLUK__
    say.update(d=0, d_A_boyali=0, d_dolguda=0, d_bos=0)
    for i in sorted(boslukadlari, key=lambda i: nok[i]["ad"]):
        y, p = nok[i], NP[i]
        a = sorted({HK[j] for j in HAM.query(p, predicate="intersects")})
        b = bool(DAG is not None and len(DAG.query(p, predicate="intersects")))
        R["bosluk-yerlesim"].append([g, y["ad"], y["lat"], y["lon"], y.get("_kaynak"), ";".join(a), int(b)])
        say["d"] += 1
        say["d_A_boyali"] += bool(a)
        say["d_dolguda"] += b
        say["d_bos"] += not a and not b
    for k in ("c_km2", "c_dolgu_sonrasi_km2", "k3_km2", "k3_dolgusuz_km2"):
        say[k] = round(say[k])
    SAY[g] = say
    log(g, json.dumps(say))
    for ad, bas in T.items():
        rows = R[ad]
        if ad == "bosluk":
            rows = sorted(rows, key=lambda r: (r[0], -r[1]))
        elif ad != "bosluk-yerlesim":
            rows = sorted(rows, key=lambda r: (r[0], -r[2]))
        with open(os.path.join(CIK, ad + ".tsv"), "w", encoding="utf-8", newline="\n") as f:
            for r in [bas] + rows:
                f.write("\t".join(str(x) for x in r) + "\n")
    with open(os.path.join(CIK, "sayim.json"), "w", encoding="utf-8", newline="\n") as f:
        json.dump(SAY, f, indent=1, ensure_ascii=False)
log("bitti")
