# -*- coding: utf-8 -*-
"""HARITA GERIYE: bir kesit gunundeki (varsayilan 1950-06-15) D/E/F sinir hatlari — Natural Earth 10m ortak siniri,
CShapes 2.0 (yalniz OLCUT) ile olculur. harita2000_pilot.py yonteminin kesit gunune genellenmis hali.

  py -I -X utf8 arac/harita_kesit_hat.py <CShapes.geojson> <cikti.js> <olcum.json> [--gun 1950-06-15] [--esik 2.0] [--ad 1950]

1. Kesitteki her CShapes ulkesi -> atlas kunyesi: ulkenin icindeki atlas yerlesimlerinin o gunku sahiplerinin COGUNLUGU
   (pay >= %60, en az 3 nokta). Esleme tablosu olcum dosyasina yazilir.
2. CShapes ulkesi -> NE 10m ulkesi: alan kesisim orani iki yonde >= %85 (yoksa NE cizgisi o ulkeyi temsil etmez => YAZILMAZ).
3. Komsu ciftler (CShapes ortak siniri >= 20 km). NE ortak siniri -> CShapes ortak siniri: p95 <= ESIK km ve kapsama >= %90.
4. Gecerlilik: CShapes'te ortak sinirin kesittekiyle AYNI kaldigi en genis aralik (ard arda kayitlar, +-2 km/%97)
   kesisim iki kunyenin omru (devletler.js f/t). t en gec 2000-12-31.
5. Ayni taraflarla ortusen pencereli hat baska d_sinirlar*.js dosyasinda varsa YAZILMAZ (cift kayit yok).
Sinif E: tanima kanit tablosu (denetim/TANINMA-1923-0916.json) bu kesiti kapsamaz.
"""
import sys, os, io, json, re, datetime, subprocess, contextlib, glob
from collections import Counter, defaultdict
from shapely.geometry import shape, Point
from shapely.ops import transform, linemerge, unary_union
from shapely import make_valid
from shapely.strtree import STRtree
import pyproj

KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
a = sys.argv
cs_yol, cikti_js, olcum_json = a[1:4]
GUN = a[a.index("--gun") + 1] if "--gun" in a else "1950-06-15"
ESIK_KM = float(a[a.index("--esik") + 1]) if "--esik" in a else 2.0
AD = a[a.index("--ad") + 1] if "--ad" in a else GUN[:4]
tr = pyproj.Transformer.from_crs(4326, 6933, always_xy=True).transform
D = datetime.date.fromisoformat

# --- atlas yerlesimleri ve kunyeler ---
os.chdir(KOK); sys.path.insert(0, os.path.join(KOK, "arac"))
with contextlib.redirect_stdout(io.StringIO()):
    import girdi
    Y = girdi.yukle()
Y = Y[0] if isinstance(Y, tuple) else Y

def sahip(y, g):
    for p in y.get("d") or []:
        if p["f"] <= g < p["t"]: return "osmanli"
    for p in y.get("s") or []:
        if p["f"] <= g < p["t"]: return p.get("d", "?")
    return None

js = ("const fs=require('fs'),vm=require('vm');const w={};w.window=w;vm.createContext(w);"
      "vm.runInContext(fs.readFileSync('data/devletler.js','utf8'),w);const o={};"
      "for(const k of Object.keys(w)){const v=w[k];if(Array.isArray(v))for(const d of v)if(d&&d.id&&typeof d.f==='string')o[d.id]=[d.f,d.t||'2000-12-31'];}"
      "process.stdout.write(JSON.stringify(o))")
KUNYE = json.loads(subprocess.run(["node", "-e", js], capture_output=True, cwd=KOK).stdout.decode("utf-8"))

# mevcut hatlar: (taraf kumesi) -> [(f,t)]
js2 = ("const fs=require('fs'),vm=require('vm');const w={};w.window=w;vm.createContext(w);"
       "for(const f of process.argv.slice(1)){try{vm.runInContext(fs.readFileSync(f,'utf8'),w)}catch(e){}}const o=[];"
       "for(const k of Object.keys(w)){if(!/^D_SINIRLAR/.test(k))continue;const v=w[k];if(Array.isArray(v))for(const d of v)if(d&&d.taraflar)o.push([d.taraflar,d.f,d.t,d.id]);}"
       "process.stdout.write(JSON.stringify(o))")
dosyalar = [f.replace("\\", "/") for f in sorted(glob.glob("data/d_sinirlar*.js")) if not f.replace("\\", "/").endswith("_%s.js" % AD)]
VAR = defaultdict(list)
for t_, f_, tt, i_ in json.loads(subprocess.run(["node", "-e", js2] + dosyalar, capture_output=True, cwd=KOK).stdout.decode("utf-8")):
    VAR[frozenset(t_)].append((f_, tt, i_))

# --- CShapes ---
d = json.load(open(cs_yol, encoding="utf-8"))
KAY = defaultdict(list)
for f in d["features"]:
    p = f["properties"]
    KAY[p["gwcode"]].append((datetime.date(p["gwsyear"], p["gwsmonth"], p["gwsday"]),
                             datetime.date(p["gweyear"], p["gwemonth"], p["gweday"]), p["cntry_name"], f["geometry"]))
for k in KAY: KAY[k].sort(key=lambda x: x[0])
_G = {}
def geo(kod, i, proj=True):
    k = (kod, i, proj)
    if k not in _G:
        g = make_valid(shape(KAY[kod][i][3]))
        _G[k] = transform(tr, g) if proj else g
    return _G[k]
def idx(kod, t):
    for i, (s0, e0, _, _) in enumerate(KAY[kod]):
        if s0 <= t <= e0: return i
    return None
g0 = D(GUN)
KES = {kod: idx(kod, g0) for kod in KAY if idx(kod, g0) is not None}

# 1. CShapes -> atlas
pts = [Point(y["lon"], y["lat"]) for y in Y]
agac = STRtree(pts)
ESL, esl_olc = {}, []
for kod, i in KES.items():
    c = Counter()
    for j in agac.query(geo(kod, i, False), predicate="contains"):
        s = sahip(Y[j], GUN)
        if s and s != "__BOSLUK__": c[s] += 1
    n = sum(c.values())
    if n >= 3:
        en, m = c.most_common(1)[0]
        if m / n >= 0.6:
            ESL[kod] = en
    esl_olc.append({"kod": kod, "ad": KAY[kod][i][2], "atlas": ESL.get(kod), "nokta": n, "dagilim": c.most_common(3)})

# 2. CShapes -> NE
ne = json.load(open(os.path.join(KOK, "veri-kaynak", "ne_10m_admin_0_countries.geojson"), encoding="utf-8"))
NE = [(f["properties"].get("ADMIN") or f["properties"].get("NAME"), make_valid(shape(f["geometry"]))) for f in ne["features"]]
NEP = [transform(tr, g) for _, g in NE]
neagac = STRtree(NEP)
CSNE = {}
for kod, i in KES.items():
    cg = geo(kod, i)
    for j in neagac.query(cg, predicate="intersects"):
        ka = cg.intersection(NEP[j]).area
        if ka / cg.area >= 0.85 and ka / NEP[j].area >= 0.85:
            CSNE[kod] = j

def ort(ga, gb):
    if not ga.buffer(2000).intersects(gb): return None
    o = ga.boundary.intersection(gb.buffer(2000))
    return o if o.length / 1000 >= 5 else None
def ayni(o1, o2, tol=2000):
    if o1 is None or o2 is None: return False
    return (o1.intersection(o2.buffer(tol)).length / max(o1.length, 1) >= 0.97
            and o2.intersection(o1.buffer(tol)).length / max(o2.length, 1) >= 0.97)
def pencere(ka, kb):
    """ortak sinirin kesittekiyle ayni kaldigi [ilk, son] (date)."""
    simdi = ort(geo(ka, KES[ka]), geo(kb, KES[kb]))
    anlar = sorted({x for kod in (ka, kb) for (s0, e0, _, _) in KAY[kod] for x in (s0,)})
    geri = [x for x in anlar if x <= g0][::-1]
    ilk = g0
    for x in geri:
        ia, ib = idx(ka, x), idx(kb, x)
        if ia is None or ib is None or not ayni(simdi, ort(geo(ka, ia), geo(kb, ib))): break
        ilk = x
    son = min(KAY[ka][KES[ka]][1], KAY[kb][KES[kb]][1])
    ileri = sorted({s0 for kod in (ka, kb) for (s0, _, _, _) in KAY[kod] if s0 > g0})
    for x in ileri:
        if x > son + datetime.timedelta(days=1): break
        ia, ib = idx(ka, x), idx(kb, x)
        if ia is None or ib is None or not ayni(simdi, ort(geo(ka, ia), geo(kb, ib))):
            son = x - datetime.timedelta(days=1); break
        son = max(son, min(KAY[ka][ia][1], KAY[kb][ib][1]))
    return ilk, son

_IC = {}
def sahip_penceresi(kod, sahibi):
    """kesitteki poligonun icindeki yerlesimlerin cogunluk (>=%60) sahibinin `sahibi` oldugu, GUN'u iceren en genis [f, t)."""
    if kod not in _IC:
        _IC[kod] = [Y[j] for j in agac.query(geo(kod, KES[kod], False), predicate="contains")]
    ic = _IC[kod]
    def cogunluk(g):
        c = Counter(s for s in (sahip(y, g) for y in ic) if s and s != "__BOSLUK__")
        n = sum(c.values())
        return n and c.get(sahibi, 0) / n >= 0.6
    anlar = sorted({p[k] for y in ic for a_ in ("d", "s") for p in (y.get(a_) or []) for k in ("f", "t") if "1800" <= p[k] <= "2001"})
    t = "2000-12-31"
    for g in (x for x in anlar if x > GUN):
        if not cogunluk(g): t = g; break
    f = "1800-01-01"
    for i_, g in enumerate([x for x in anlar if x <= GUN][::-1]):
        once = (D(g) - datetime.timedelta(days=1)).isoformat()
        if not cogunluk(once): f = g; break
    return f, t

def parcalar(A, B):
    o = A.boundary.intersection(B.buffer(0.03))
    if o.is_empty: return []
    gs = [g for g in (list(o.geoms) if hasattr(o, "geoms") else [o]) if g.geom_type in ("LineString", "MultiLineString")]
    u = unary_union(gs)
    m = u if u.geom_type == "LineString" else linemerge(u)
    return [g for g in (list(m.geoms) if hasattr(m, "geoms") else [m]) if g.length > 0.03]

kayitlar, olc = [], {"gun": GUN, "esik_km": ESIK_KM, "esleme": esl_olc, "ciftler": []}
# elle atlanan ciftler (gerekce olcumle): sehir noktasi NE cizgisinin yanlis yaninda kalir => Degismez 8 riski
ATLA = {frozenset(("finlandiya", "isvec")): "Tornio noktasi NE Torne cizgisinin 0,34 km yanlis (Isvec) yaninda (HAVVA 15.12.2026)"}
kodlar = sorted(KES)
_say = Counter()
for x in range(len(kodlar)):
    for y_ in range(x + 1, len(kodlar)):
        ka, kb = kodlar[x], kodlar[y_]
        ga, gb = geo(ka, KES[ka]), geo(kb, KES[kb])
        cs_o = ort(ga, gb)
        if cs_o is None or cs_o.length / 1000 < 20: continue
        kay = {"cs": [KAY[ka][KES[ka]][2], KAY[kb][KES[kb]][2]], "cs_km": round(cs_o.length / 1000)}
        olc["ciftler"].append(kay)
        ta, tb = ESL.get(ka), ESL.get(kb)
        if not ta or not tb or ta == tb:
            kay["sonuc"] = "atlas eslesmesi yok/ayni (%s, %s)" % (ta, tb); continue
        if ka not in CSNE or kb not in CSNE:
            kay["sonuc"] = "NE ulkesi kesitteki CShapes ulkesini temsil etmiyor"; continue
        ilk, son = pencere(ka, kb)
        f0 = max(ilk.isoformat(), KUNYE.get(ta, ["0"])[0], KUNYE.get(tb, ["0"])[0])
        t0 = min((son + datetime.timedelta(days=1)).isoformat(), KUNYE.get(ta, ["", "2000-12-31"])[1], KUNYE.get(tb, ["", "2000-12-31"])[1], "2000-12-31")
        # atlas cogunluk sahibi pencere boyunca ayni kalmali (CShapes ayni gwcode'da kunye degisimini gormez: Bechuanaland -> Botsvana)
        for kod, sahibi in ((ka, ta), (kb, tb)):
            fa, tz = sahip_penceresi(kod, sahibi)
            f0, t0 = max(f0, fa), min(t0, tz)
        kay.update({"atlas": [ta, tb], "f": f0, "t": t0})
        if not (f0 <= GUN < t0):
            kay["sonuc"] = "pencere kesiti kapsamiyor (kunye omru)"; continue
        if frozenset((ta, tb)) in ATLA:
            kay["sonuc"] = "ATLANDI: " + ATLA[frozenset((ta, tb))]; continue
        ortusen = [(ff, tt, i_) for (ff, tt, i_) in VAR[frozenset((ta, tb))] if ff < t0 and f0 < tt]
        kesen = [i_ for (ff, tt, i_) in ortusen if ff <= GUN < tt]
        if kesen:
            kay["sonuc"] = "mevcut hat var: " + ",".join(kesen[:3]); continue
        # kesiti kapsamayan mevcut hat: pencereyi ona degmeyecek sekilde kirp (cift kayit yok)
        for (ff, tt, i_) in ortusen:
            if tt <= GUN: f0 = max(f0, tt)
            else: t0 = min(t0, ff)
        if ortusen:
            kay["kirpildi"] = [i_ for (_, _, i_) in ortusen][:3]
        kay.update({"f": f0, "t": t0})
        A, B = NE[CSNE[ka]][1], NE[CSNE[kb]][1]
        ps = parcalar(A, B)
        if not ps:
            kay["sonuc"] = "NE ortak sinir yok"; continue
        tum = [transform(tr, p) for p in ps]
        ds = []
        for p in tum:
            n = max(2, int(p.length / 2000))
            ds += [p.interpolate(i / n, normalized=True).distance(cs_o) / 1000 for i in range(n)]
        ds.sort()
        p95 = ds[int(0.95 * (len(ds) - 1))]
        kapsama = cs_o.intersection(unary_union(tum).buffer(ESIK_KM * 1000)).length / cs_o.length
        kay.update({"p95_km": round(p95, 2), "kapsama": round(kapsama, 3), "ne": [NE[CSNE[ka]][0], NE[CSNE[kb]][0]]})
        if not (p95 <= ESIK_KM and kapsama >= 0.90):
            kay["sonuc"] = "ESIK ASILDI (BORC)"; continue
        kay["sonuc"] = "YAZILDI"
        sid = "%s-%s" % (ta[:12], tb[:12])
        _say[sid] += 1
        if _say[sid] > 1: sid += "-%d" % _say[sid]   # ayni taraflar, ayri ortak sinir (Kenya-Tanganika / Uganda-Tanganika)
        for i, p in enumerate(ps, 1):
            q = [(round(u, 4), round(v, 4)) for u, v in p.simplify(0.002).coords]
            (x0, y0), (x1, y1) = q[0], q[1]
            dx, dy = x1 - x0, y1 - y0
            nn = (dx * dx + dy * dy) ** 0.5 or 1
            if not A.contains(Point((x0 + x1) / 2 - dy / nn * 0.02, (y0 + y1) / 2 + dx / nn * 0.02)): q.reverse()
            kayitlar.append({
                "id": "d%s-%s%s" % (AD, sid, "" if len(ps) == 1 else "-%d" % i), "taraflar": [ta, tb], "f": f0, "t": t0,
                "kategori": "D", "sinif": "E",
                "sinif_not": "E: hat kesin; tanima kaniti tablosu (denetim/TANINMA-1923-0916.json) bu kesiti kapsamaz",
                "sol_taraf": ta, "hat": [list(r) for r in q], "uzunluk_km": round(transform(tr, p).length / 1000, 1),
                "geometri_kaynagi": "Natural Earth 10m admin-0 ortak siniri (%s / %s; kamu mali, BUGUNKU cizgi) - %s CShapes 2.0 ortak siniriyla OLCULDU (hat p95 %.1f km, kapsama %%%d)" % (NE[CSNE[ka]][0], NE[CSNE[kb]][0], GUN, p95, round(kapsama * 100)),
                "degisti": {"deger": False, "kaynak": "CShapes 2.0 (Schvitz vd. 2022, JCR) kayit dizisi", "not": "ortak sinir %s .. %s arasinda CShapes'te degismiyor (+-2 km/%%97); bugunku NE cizgisi kesitte p95 %.1f km" % (ilk.isoformat(), son.isoformat(), p95)},
                "tahdit": {"t": None, "not": "yerinde isaretleme tarihi bu turda ARASTIRILMADI"},
                "kesinlik_km": ESIK_KM, "kesinlik_not": "olcum esigi: hat p95 <= %.0f km (CShapes'e gore); NE 10m ince olcek (~1:10M) - milimetrik DEGIL" % ESIK_KM,
                "dayanak": [{"ad": "CShapes 2.0 kayit gecisi + kunye omru", "tarih": f0, "tur": "OLCUT (antlasma metni OKUNMADI)", "kaynak": "bu turda dogrulanmadi - BORC-DEFTERI"}],
                "not": "HARITA GERIYE kesit %s (harita_kesit_hat.py). f/t: CShapes pencere %s..%s ile kunye omru kesisimi." % (GUN, ilk.isoformat(), son.isoformat()),
            })

ADV = "D_SINIRLAR_" + AD
with open(cikti_js, "w", encoding="utf-8") as f:
    f.write("// -*- coding: utf-8 -*-\n// %s - D/E/F SINIRLAR - kesit %s (HARITA GERIYE)\n" % (os.path.basename(cikti_js), GUN))
    f.write("// Uretici: arac/harita_kesit_hat.py - ELLE DUZENLEME, yeniden uret. Sema: denetim/SEMA-D-0916.md\n\n")
    f.write("window.%s = [\n" % ADV)
    f.write(",\n".join(json.dumps(k, ensure_ascii=False, separators=(",", ":")) for k in kayitlar))
    f.write("\n];\n")
json.dump(olc, open(olcum_json, "w", encoding="utf-8"), ensure_ascii=False, indent=1, default=str)
c = Counter(k.get("sonuc", "?").split(":")[0].split(" (")[0] for k in olc["ciftler"])
print("esleme:", len(ESL), "/", len(KES), "| ne:", len(CSNE), "| cift:", len(olc["ciftler"]), dict(c), "| kayit:", len(kayitlar))
