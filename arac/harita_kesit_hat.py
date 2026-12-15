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
# 1b. --esleme-tsv <HARITA-CSHAPES-ESLEME tsv>: yerlesim cogunlugu kurulamayan kod icin elle esleme tablosunun
# o gun canli ilk kunyesi (yerlesimi seyrek somurge birimleri, 1886-1905 Afrika). Bu kodlarda sahip_penceresi
# uygulanmaz (atlas cogunluk sahibi yok); pencere CShapes x kunye omru. Hat f/t sonradan kaynakla baglanir.
ESL_YEDEK = set()
if "--esleme-tsv" in a:
    import csv as _csv
    for _r in _csv.DictReader(open(a[a.index("--esleme-tsv") + 1], encoding="utf-8"), delimiter="\t"):
        _kod = int(_r["gwcode"])
        if _kod not in KES or _kod in ESL or not (_r["baslangic"] <= GUN <= _r["bitis"]):
            continue
        for _k in (x for x in _r["atlas_kunye_idleri"].split("|") if x):
            if _k in KUNYE and KUNYE[_k][0] <= GUN < KUNYE[_k][1]:
                ESL[_kod] = _k; ESL_YEDEK.add(_kod); break
    for e_ in esl_olc:
        if e_["kod"] in ESL_YEDEK:
            e_["atlas"] = ESL[e_["kod"]]; e_["yedek"] = "esleme-tsv"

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
# --ne-zorla 460=Togo,434=Benin : kesitteki CShapes birimi bugunku NE ulkesinin bir kismini/fazlasini kapsasa da
# (Alman Togosu = Togo + Ingiliz Togosu) o NE ulkesi kullanilir. Ortak sinir yine CShapes siniriyla olculur
# (p95/kapsama esigi gecerli); yalniz NE ve CShapes'te ayni kalan kesim yazilir (--kismi ile).
if "--ne-zorla" in a:
    _adlar = {n: j for j, (n, _) in enumerate(NE)}
    for _p in a[a.index("--ne-zorla") + 1].split(","):
        _k, _n = _p.split("=")
        if int(_k) in KES and _n in _adlar:
            CSNE[int(_k)] = _adlar[_n]

def ort(ga, gb):
    if not ga.buffer(2000).intersects(gb): return None
    bd = ga.boundary
    if bd is None: bd = ga.buffer(0).boundary
    if bd is None: return None
    o = bd.intersection(gb.buffer(2000))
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

# --- ince olcut (--ince <gbdir>): CShapes'in kendi cozunurlugu (~2-2,5 km p95; Avusturya-Italya resmi BEV/ISTAT
# sinirinda bile 2,24 km) 2 km esigini olcemez. O zaman: (a) CShapes'e 5 km icinde ayni sinir, (b) sinir kesitten 2000'e
# CShapes'te degismemis, (c) NE cizgisi bugunku ince resmi sinira (geoBoundaries gbOpen ADM0) p95 <= ESIK. geoBoundaries
# yalniz OLCUTTUR (lisanslari karisik: CC BY / BY-SA / ODbL); yazilan geometri hep NE'dir (kamu mali).
INCE = a[a.index("--ince") + 1] if "--ince" in a else None
_GB, _B2000 = {}, []
if INCE:
    ISO = json.load(open(os.path.join(INCE, "ne_iso.json"), encoding="utf-8"))
    GBK = json.load(open(os.path.join(INCE, "kunye.json"), encoding="utf-8"))
def gbgeo(iso):
    if iso is None: return None
    if iso not in _GB:
        yol = os.path.join(INCE, iso + ".geojson")
        if not os.path.exists(yol) or os.path.getsize(yol) < 1000: _GB[iso] = None
        else:
            dd = json.load(open(yol, encoding="utf-8"))
            _GB[iso] = transform(tr, make_valid(unary_union([make_valid(shape(f["geometry"])) for f in dd["features"]]))).simplify(100)
    return _GB[iso]
def bugun_sinir():
    if not _B2000:
        g2 = D("2000-06-15")
        _B2000.append(unary_union([geo(kod, i).boundary for kod in KAY for i in [idx(kod, g2)] if i is not None]))
    return _B2000[0]
def _p95(hatlar, ref, adim=1000):
    ds = []
    for p in hatlar:
        n = max(2, int(p.length / adim))
        ds += [p.interpolate(i / n, normalized=True).distance(ref) / 1000 for i in range(n)]
    ds.sort(); return ds[int(0.95 * (len(ds) - 1))]
def ince_olc(ka, kb, A, B, cs_o, tum, ps):
    na, nb = NE[CSNE[ka]][0], NE[CSNE[kb]][0]
    ia, ib = ISO.get(na), ISO.get(nb)
    r = {"iso": [ia, ib], "gecti": False}
    r["cs_p95"] = round(_p95(tum, cs_o, 2000), 2)
    r["cs_kapsama5"] = round(cs_o.intersection(unary_union(tum).buffer(5000)).length / cs_o.length, 3)
    if not (r["cs_p95"] <= 5 and r["cs_kapsama5"] >= 0.90):
        r["neden"] = "CShapes'e 5 km icinde ayni sinir degil (degisti ya da baska hat)"; return r
    parcs = list(cs_o.geoms) if hasattr(cs_o, "geoms") else [cs_o]
    r["bugun_p95"] = round(_p95([q for q in parcs if q.length > 0], bugun_sinir(), 2000), 2)
    if r["bugun_p95"] > 2:
        r["neden"] = "sinir kesitten 2000'e CShapes'te degisiyor (bugunku cizgi vekil olamaz)"; return r
    ga, gb_ = gbgeo(ia), gbgeo(ib)
    if ga is None or gb_ is None:
        r["neden"] = "ince veri yok (geoBoundaries %s)" % ("/".join(str(x) for x, g in ((ia, ga), (ib, gb_)) if g is None)); return r
    ref = ga.boundary.intersection(gb_.buffer(2000))
    if ref.is_empty or ref.length < 5000:
        r["neden"] = "ince veride ortak sinir yok"; return r
    r["gb_p95"] = round(_p95(tum, ref), 2)
    r["gb_kapsama"] = round(ref.intersection(unary_union(tum).buffer(ESIK_KM * 1000)).length / ref.length, 3)
    r["gb_kaynak"] = [GBK.get(ia, {}).get("boundarySource"), GBK.get(ib, {}).get("boundarySource")]
    r["gecti"] = r["gb_p95"] <= ESIK_KM and r["gb_kapsama"] >= 0.90
    if not r["gecti"]: r["neden"] = "ince veriye gore de esik asildi"
    return r

# --- geoBoundaries GEOMETRI kipi (--gbgeo; MACAIR 15.12: CC BY atifla kullanilabilir). Yalniz paylasim sarti
# (SA/ODbL) ve ticari kisit TASIMAYAN ulke verisi: kamu mali, CC0, PDDL, CC BY (2.5/3.0/3.0 IGO/4.0).
# Hat X ulkesinin ADM0 sinirindan alinir; BAGIMSIZ sinama Y ulkesinin AYRI sayisallastirmasina (baska kurum) karsi:
# p95 <= ESIK ve kapsama >= %90; ayrica CShapes'e p95 <= 5 km.
GBGEO = "--gbgeo" in a
_GBLL = {}
def lisans_uygun(lc):
    lc = (lc or "").lower()
    if "sharealike" in lc or "share-alike" in lc or "open database" in lc or "noncommercial" in lc: return False
    return lc.startswith("public domain") or lc.startswith("cc0") or "(pddl)" in lc or lc.startswith("creative commons attribution")
def gbll(iso):
    if iso is None: return None
    if iso not in _GBLL:
        yol = os.path.join(INCE, iso + ".geojson")
        dd = json.load(open(yol, encoding="utf-8"))
        _GBLL[iso] = make_valid(unary_union([make_valid(shape(f["geometry"])) for f in dd["features"]])).simplify(0.0003)
    return _GBLL[iso]
def gb_parcalar(X, Y, ne_ps):
    # X sinirinin NE ortak sinirina (~5 km) VE Y ulkesine (~5 km) yakin kesimi; Y'ye dar tampon iki sayisallastirmanin
    # ayristigi yerde hatti parcalar (Libya-Misir 22 parca) - aykirilik zaten bagimsiz sinamada olculur
    o = X.boundary.intersection(unary_union(ne_ps).buffer(0.05)).intersection(Y.buffer(0.05))
    if o.is_empty: return []
    gs = [g for g in (list(o.geoms) if hasattr(o, "geoms") else [o]) if g.geom_type in ("LineString", "MultiLineString")]
    u = unary_union(gs)
    m = u if u.geom_type == "LineString" else linemerge(u)
    return [g for g in (list(m.geoms) if hasattr(m, "geoms") else [m]) if g.length > 0.03]
def gb_geometri(ka, kb, cs_o, ne_ps):
    na, nb = NE[CSNE[ka]][0], NE[CSNE[kb]][0]
    ia, ib = ISO.get(na), ISO.get(nb)
    en = {"gecti": False, "neden": "iki ulkenin geoBoundaries lisansi da uygun degil (SA/ODbL/ozel)"}
    for x, y in ((ia, ib), (ib, ia)):
        lic = (GBK.get(x) or {}).get("boundaryLicense")
        if not lisans_uygun(lic): continue
        X, Y = gbll(x), gbll(y)
        ps_ = gb_parcalar(X, Y, ne_ps)
        if not ps_: continue
        tum_ = [transform(tr, p) for p in ps_]
        karsi = gbgeo(y).boundary.intersection(gbgeo(x).buffer(2000))
        if karsi.is_empty or karsi.length < 5000: continue
        cp = _p95(tum_, karsi)
        ck = karsi.intersection(unary_union(tum_).buffer(ESIK_KM * 1000)).length / karsi.length
        csp = _p95(tum_, cs_o, 2000)
        r = {"iso": x, "karsi": y, "lisans": lic, "kaynak": (GBK.get(x) or {}).get("boundarySource"),
             "karsi_kaynak": (GBK.get(y) or {}).get("boundarySource"), "capraz_p95": round(cp, 2),
             "capraz_kapsama": round(ck, 3), "cs_p95": round(csp, 2), "ps": ps_, "A": gbll(ia)}
        r["gecti"] = cp <= ESIK_KM and ck >= 0.90 and csp <= 5
        if not r["gecti"]: r["neden"] = "geoBoundaries %s hatti bagimsiz sinamayi gecmedi" % x
        if r["gecti"] or en.get("capraz_p95", 1e9) > cp: en = r
        if r["gecti"]: break
    return en

# --- KISMI kip (--kismi; MACAIR 15.12 harita borcu): butun cift esigi gecemiyorsa NE cizgisinin GECEN kesimleri yazilir.
# Her 500 m'lik orneklem noktasi icin uc sart: (1) CShapes kesit ortak sinirinin 2000'e kadar DEGISMEYEN kesimine
# (CShapes 2000 sinirlarina <= 2 km) <= 5 km (CShapes cozunurlugu); (2) geoBoundaries A ulkesi sinirina <= ESIK;
# (3) geoBoundaries B ulkesi sinirina <= ESIK (iki ayri sayisallastirma da NE ile anlasmali). Ardisik gecen noktalarin
# >= KISMI_MIN_KM uzunlugundaki kosusu bir hat parcasi olur; kalan kesim BORC'ta kalir. geoBoundaries yalniz OLCUT.
KISMI = "--kismi" in a
KISMI_MIN_KM = 10
trg = pyproj.Transformer.from_crs(6933, 4326, always_xy=True).transform
def kismi_parcalar(ka, kb, cs_o, tum):
    na, nb = NE[CSNE[ka]][0], NE[CSNE[kb]][0]
    ia, ib = ISO.get(na), ISO.get(nb)
    ga, gb_ = gbgeo(ia), gbgeo(ib)
    if ga is None or gb_ is None: return [], {"neden": "ince veri yok"}
    ra, rb = ga.boundary, gb_.boundary
    cs_deg = cs_o.intersection(bugun_sinir().buffer(2000))
    if cs_deg.is_empty: return [], {"neden": "CShapes ortak sinirinin hicbir kesimi 2000'e kadar ayni kalmiyor"}
    from shapely.ops import substring
    adim, cikan, top, yaz = 500.0, [], 0.0, 0.0
    for p in tum:
        n = max(2, int(p.length / adim)); top += p.length
        ok = []
        for i in range(n + 1):
            q = p.interpolate(i / n, normalized=True)
            ok.append(q.distance(cs_deg) <= 5000 and q.distance(ra) <= ESIK_KM * 1000 and q.distance(rb) <= ESIK_KM * 1000)
        i = 0
        while i <= n:
            if not ok[i]: i += 1; continue
            j = i
            while j + 1 <= n and ok[j + 1]: j += 1
            d0, d1 = p.length * i / n, p.length * j / n
            if d1 - d0 >= KISMI_MIN_KM * 1000:
                cikan.append(transform(trg, substring(p, d0, d1))); yaz += d1 - d0
            i = j + 1
    return cikan, {"yazilan_km": round(yaz / 1000, 1), "toplam_km": round(top / 1000, 1), "pay": round(yaz / top, 3) if top else 0}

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
ATLA = {}
# elle yama: NE cizgisi sehir noktasini yanlis yana birakiyorsa ara koseler eklenir (gerekce kaydin notuna yazilir).
# Finlandiya-Isvec / Tornio: NE 10m Torne cizgisi Tornio noktasini (24.1436, 65.8482) 0,34 km Isvec yaninda birakir;
# geoBoundaries FIN (OSM) sinirina gore nokta Finlandiya icinde, sinira 0,31 km. Tornio-Haparanda kesimine o sinirin
# Tornio'ya en yakin 3 noktasi eklenir (3 kose; oz geometri NE).
YAMA = {frozenset(("finlandiya", "isvec")): ((24.1634, 65.8408), (24.1244, 65.8689),
        [(24.1454, 65.8401), (24.1405, 65.8441), (24.1439, 65.8622)],
        "ELLE YAMA: Tornio-Haparanda kesiminde NE cizgisine 3 ara kose eklendi (geoBoundaries FIN/OSM sinirinin Tornio'ya en yakin noktalari); NE Tornio'yu 0,34 km Isvec yaninda birakiyordu (Degismez 8)")}
def yama_uygula(ta, tb, q):
    y = YAMA.get(frozenset((ta, tb)))
    if not y: return q, ""
    u, v, ara, nt = y
    for i in range(len(q) - 1):
        if (q[i], q[i + 1]) == (u, v): return q[:i + 1] + ara + q[i + 1:], nt
        if (q[i], q[i + 1]) == (v, u): return q[:i + 1] + ara[::-1] + q[i + 1:], nt
    raise SystemExit("YAMA uygulanamadi: %s-%s koseleri bulunamadi" % (ta, tb))
# --- UC UZATMA (--uc-uzat <rapor.tsv>; --gun 1923-10-28; MACAIR 15.12 + LAB-HAT-1923-UC-1215): 1923-10-29 eski proje
# kapsaminin ucudur, sinir degisimi degil. t'si 1923-10-29 olan kategori D hatlarin t'si, ayni cift icin ILK su gune
# uzatilir: CShapes ortak sinirinin degistigi/kaydin bittigi gun, iki kunyeden birinin sonu, atlas cogunluk sahibinin
# degistigi gun, ayni ciftin bir sonraki hattinin basladigi gun, 2000-12-31. Sart: hat 1923 CShapes ortak sinirina p95 <= 5 km
# (hat o sinirin kendisi). Geometriye dokunulmaz; yalniz t degisir ve "t_uzatma" alani eklenir.
if "--uc-uzat" in a:
    from shapely.geometry import LineString
    UC = "1923-10-29"
    rapor_yol = a[a.index("--uc-uzat") + 1]
    js4 = ("const fs=require('fs'),vm=require('vm');const w={};w.window=w;vm.createContext(w);"
           "vm.runInContext(fs.readFileSync(process.argv[1],'utf8'),w);const o=[];"
           "for(const k of Object.keys(w)){if(!/^D_SINIRLAR/.test(k))continue;const v=w[k];if(Array.isArray(v))for(const d of v)if(d&&d.taraflar)o.push([d.id,d.taraflar,d.f,d.t,d.kategori,d.hat||null]);}"
           "process.stdout.write(JSON.stringify(o))")
    rapor, say = [], Counter()
    for dos in [f.replace("\\", "/") for f in sorted(glob.glob("data/d_sinirlar*.js"))]:
        recs = json.loads(subprocess.run(["node", "-e", js4, dos], capture_output=True, cwd=KOK).stdout.decode("utf-8"))
        metin = open(dos, encoding="utf-8").read(); degisti_mi = False
        for (i_, tf, f_, t_, kat, hat) in recs:
            if t_ != UC: continue
            r = {"dosya": dos, "id": i_, "taraflar": "|".join(tf), "kategori": kat}
            rapor.append(r)
            ta, tb = tf
            if kat not in ("D", None) or not hat:   # kategori'siz eski kayit (afrika: sinif E + hat) D sayilir
                r["sonuc"] = "UZATILMAZ: kategori %s%s" % (kat, "" if hat else ", hat yok"); continue
            if min(KUNYE.get(ta, ["", UC])[1], KUNYE.get(tb, ["", UC])[1]) <= UC:
                r["sonuc"] = "UZATILMAZ: bir taraf 1923-10-29'a kadar bitiyor"; continue
            ka_ = [k for k in KES if ESL.get(k) == ta]; kb_ = [k for k in KES if ESL.get(k) == tb]
            if not ka_ or not kb_:
                r["sonuc"] = "BORC: CShapes 1923 eslesmesi yok (%s%s)" % ("" if ka_ else ta + " ", "" if kb_ else tb); continue
            H = transform(tr, LineString(hat))
            en = None
            for ka in ka_:
                for kb in kb_:
                    o = ort(geo(ka, KES[ka]), geo(kb, KES[kb]))
                    if o is None: continue
                    pp = _p95([H], o, 1000)
                    if en is None or pp < en[0]: en = (pp, ka, kb)
            if en is None:
                r["sonuc"] = "BORC: CShapes 1923'te iki tarafin ortak siniri yok"; continue
            pp, ka, kb = en
            r["cs_p95_km"] = round(pp, 2); r["cs"] = "%s|%s" % (KAY[ka][KES[ka]][2], KAY[kb][KES[kb]][2])
            if pp > 5:
                r["sonuc"] = "BORC: hat CShapes 1923 ortak sinirina p95 %.1f km (> 5 km) - ayni sinir oldugu olculemedi" % pp; continue
            ilk, son = pencere(ka, kb)
            ard = sorted(ff for (ff, tt, i2) in VAR[frozenset(tf)] if ff >= UC and i2 != i_)
            if ard and ard[0] == UC:
                r["sonuc"] = "GEREK YOK: ardil hat 1923-10-29'da basliyor"; continue
            ad_ = [((son + datetime.timedelta(days=1)).isoformat(), "CShapes'te ortak sinir degisiyor ya da kayit bitiyor (%s)" % son.isoformat()),
                   (KUNYE.get(ta, ["", "2000-12-31"])[1], "kunye sonu " + ta), (KUNYE.get(tb, ["", "2000-12-31"])[1], "kunye sonu " + tb),
                   (sahip_penceresi(ka, ta)[1], "atlas cogunluk sahibi degisiyor (%s)" % ta),
                   (sahip_penceresi(kb, tb)[1], "atlas cogunluk sahibi degisiyor (%s)" % tb), ("2000-12-31", "ust sinir 2000-12-31")]
            if ard: ad_.append((ard[0], "ayni ciftin sonraki hatti basliyor"))
            t_yeni, neden = min(ad_)
            if t_yeni <= UC:
                r["sonuc"] = "BORC: uzatilamaz (%s)" % neden; continue
            m = re.search(r'"id":\s*"%s"' % re.escape(i_), metin)
            sonraki = re.search(r'"id":\s*"', metin[m.end():]) if m else None
            bit = m.end() + (sonraki.start() if sonraki else len(metin) - m.end()) if m else 0
            mt = re.compile(r'"t":(\s*)"1923-10-29"').search(metin, m.end(), bit) if m else None
            if not mt:
                r["sonuc"] = "HATA: kayit metninde t bulunamadi"; continue
            uz = {"eski_t": UC, "neden": neden, "olcut": "CShapes 2.0 ortak sinir %s: 1923 hatti p95 %.1f km; sinir %s..%s ayni (+-2 km/%%97)" % (r["cs"], pp, ilk.isoformat(), son.isoformat()),
                  "kaynak": "LAB-HAT-1923-UC-1215 + harita_kesit_hat.py --uc-uzat (15.12.2026); antlasma metni OKUNMADI"}
            yeni = '"t":%s"%s","t_uzatma":%s' % (mt.group(1), t_yeni, json.dumps(uz, ensure_ascii=False, separators=(",", ":")))
            metin = metin[:mt.start()] + yeni + metin[mt.end():]; degisti_mi = True
            r["sonuc"] = "UZATILDI"; r["t_yeni"] = t_yeni; r["neden"] = neden
        if degisti_mi:
            open(dos, "w", encoding="utf-8", newline="").write(metin)
    for r in rapor: say[r["sonuc"].split(":")[0].split(" (")[0]] += 1
    alan = ["dosya", "id", "taraflar", "kategori", "cs", "cs_p95_km", "sonuc", "t_yeni", "neden"]
    with open(rapor_yol, "w", encoding="utf-8", newline="\n") as f:
        f.write("\t".join(alan) + "\n")
        for r in rapor: f.write("\t".join(str(r.get(k, "")) for k in alan) + "\n")
    print("1923 uc kaydi:", len(rapor), dict(say))
    sys.exit(0)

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
            if kod in ESL_YEDEK:
                continue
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
        ince_not = ""; gb_lisans = ""; kismi_not = ""
        if not (p95 <= ESIK_KM and kapsama >= 0.90):
            ince = ince_olc(ka, kb, A, B, cs_o, tum, ps) if INCE else None
            gbg = gb_geometri(ka, kb, cs_o, ps) if (GBGEO and ince and ince.get("neden") == "ince veriye gore de esik asildi") else None
            if gbg and gbg.get("gecti"):
                ince["gbgeo"] = {k_: v_ for k_, v_ in gbg.items() if k_ not in ("ps", "A")}
                ps, A = gbg["ps"], gbg["A"]
                kay["ince"] = ince
                gb_lisans = gbg["lisans"]
                ince_not = (" | GEOMETRI geoBoundaries (Runfola vd. 2020) %s ADM0 sinirindan (%s; kaynak: %s); NE 10m bu sinirda kaba "
                            "(NE->geoBoundaries p95 %.1f km). BAGIMSIZ SINAMA: hat -> %s'in ayri sayisallastirmasi (%s) p95 %.1f km, kapsama %%%d; "
                            "CShapes'e p95 %.1f km (CShapes cozunurlugu), kesitten 2000'e degismedi (p95 %.1f km)") % (
                    gbg["iso"], gbg["lisans"], gbg["kaynak"], ince["gb_p95"], gbg["karsi"], gbg["karsi_kaynak"], gbg["capraz_p95"],
                    round(gbg["capraz_kapsama"] * 100), gbg["cs_p95"], ince["bugun_p95"])
                kay["sonuc"] = "YAZILDI (geoBoundaries)"
            elif not ince or not ince["gecti"]:
                if gbg: ince["gbgeo"] = {k_: v_ for k_, v_ in gbg.items() if k_ not in ("ps", "A")}
                if INCE: kay["ince"] = ince or {"neden": "ince veri yok"}
                kps, kst = kismi_parcalar(ka, kb, cs_o, tum) if (KISMI and INCE) else ([], {})
                if kst: kay["kismi"] = kst
                if not kps:
                    kay["sonuc"] = "ESIK ASILDI (BORC)"
                    continue
                ps = kps
                kismi_not = (" | KISMI HAT: butun cift esigi gecmedi (%s); yalniz NE cizgisinin su sartlari 500 m adimla ARALIKSIZ "
                             "saglayan >= %d km kesimleri yazildi: CShapes kesit sinirinin 2000'e kadar degismeyen kesimine <= 5 km, "
                             "geoBoundaries %s ve %s sinirlarinin IKISINE de <= %.0f km (geoBoundaries yalniz OLCUT). Yazilan %.1f / %.1f km "
                             "(%%%d); KALAN KESIM BORC-DEFTERI B-HAVVA-1215-5") % (
                    (ince or {}).get("neden", "?"), KISMI_MIN_KM, ince["iso"][0], ince["iso"][1], ESIK_KM,
                    kst["yazilan_km"], kst["toplam_km"], round(kst["pay"] * 100))
                ince_not = kismi_not
                kay["sonuc"] = "YAZILDI (kismi)"
            if not gb_lisans and not kismi_not: kay["ince"] = ince
            if not gb_lisans and not kismi_not: ince_not = (" | INCE OLCUT: CShapes p95 %.1f km (CShapes cozunurlugu; ayni sinir, 5 km esigi), kesitten 2000'e degismedi "
                        "(CShapes 2000 sinirlarina p95 %.1f km), NE -> geoBoundaries %s ortak siniri p95 %.1f km, kapsama %%%d "
                        "(geoBoundaries yalniz OLCUT, geometri DEGIL)") % (p95, ince["bugun_p95"], "/".join(ince["iso"]), ince["gb_p95"], round(ince["gb_kapsama"] * 100))
        if not gb_lisans and not kismi_not: kay["sonuc"] = "YAZILDI" + (" (ince)" if ince_not else "")
        sid = "%s-%s" % (ta[:12], tb[:12])
        _say[sid] += 1
        if _say[sid] > 1: sid += "-%d" % _say[sid]   # ayni taraflar, ayri ortak sinir (Kenya-Tanganika / Uganda-Tanganika)
        for i, p in enumerate(ps, 1):
            q = [(round(u, 4), round(v, 4)) for u, v in p.simplify(0.001 if gb_lisans else 0.002).coords]
            q, yama_not = yama_uygula(ta, tb, q) if not gb_lisans else (q, "")
            (x0, y0), (x1, y1) = q[0], q[1]
            dx, dy = x1 - x0, y1 - y0
            nn = (dx * dx + dy * dy) ** 0.5 or 1
            if not A.contains(Point((x0 + x1) / 2 - dy / nn * 0.02, (y0 + y1) / 2 + dx / nn * 0.02)): q.reverse()
            kayitlar.append({
                "id": "d%s-%s%s" % (AD, sid, "" if len(ps) == 1 else "-%d" % i), "taraflar": [ta, tb], "f": f0, "t": t0,
                "kategori": "D", "sinif": "E",
                "sinif_not": "E: hat kesin; tanima kaniti tablosu (denetim/TANINMA-1923-0916.json) bu kesiti kapsamaz",
                "sol_taraf": ta, "hat": [list(r) for r in q], "uzunluk_km": round(transform(tr, p).length / 1000, 1),
                "geometri_kaynagi": "Natural Earth 10m admin-0 ortak siniri (%s / %s; kamu mali, BUGUNKU cizgi) - %s CShapes 2.0 ortak siniriyla OLCULDU (hat p95 %.1f km, kapsama %%%d)%s" % (NE[CSNE[ka]][0], NE[CSNE[kb]][0], GUN, p95, round(kapsama * 100), ince_not),
                "degisti": {"deger": False, "kaynak": "CShapes 2.0 (Schvitz vd. 2022, JCR) kayit dizisi", "not": "ortak sinir %s .. %s arasinda CShapes'te degismiyor (+-2 km/%%97); bugunku NE cizgisi kesitte p95 %.1f km" % (ilk.isoformat(), son.isoformat(), p95)},
                "tahdit": {"t": None, "not": "yerinde isaretleme tarihi bu turda ARASTIRILMADI"},
                "kesinlik_km": ESIK_KM, "kesinlik_not": "olcum esigi: hat p95 <= %.0f km (CShapes'e gore); NE 10m ince olcek (~1:10M) - milimetrik DEGIL" % ESIK_KM,
                **({"lisans": gb_lisans, "geometri_kaynagi": ince_not[3:]} if gb_lisans else {}),
                "dayanak": [{"ad": "CShapes 2.0 kayit gecisi + kunye omru", "tarih": f0, "tur": "OLCUT (antlasma metni OKUNMADI)", "kaynak": "bu turda dogrulanmadi - BORC-DEFTERI"}],
                "not": "HARITA GERIYE kesit %s (harita_kesit_hat.py). f/t: CShapes pencere %s..%s ile kunye omru kesisimi.%s" % (GUN, ilk.isoformat(), son.isoformat(), (" " + yama_not) if yama_not else ""),
            })

ADV = "D_SINIRLAR_" + AD
with open(cikti_js, "w", encoding="utf-8") as f:
    f.write("// -*- coding: utf-8 -*-\n// %s - D/E/F SINIRLAR - kesit %s (HARITA GERIYE)\n" % (os.path.basename(cikti_js), GUN))
    f.write("// Uretici: arac/harita_kesit_hat.py - ELLE DUZENLEME, yeniden uret. Sema: denetim/SEMA-D-0916.md\n")
    if any(k.get("lisans") for k in kayitlar):
        f.write("// LISANS / ATIF: 'lisans' alani olan kayitlarin geometrisi geoBoundaries'tendir - Runfola, D. vd. (2020),\n"
                "// geoBoundaries: A global database of political administrative boundaries, PLoS ONE 15(4): e0231866;\n"
                "// https://www.geoboundaries.org (gbOpen ADM0). Ulke verisinin lisansi ve ilk kaynagi kaydin 'lisans' ve\n"
                "// 'geometri_kaynagi' alanlarinda (yalniz kamu mali / CC0 / PDDL / CC BY - SA ve ODbL KULLANILMADI). Atif zorunlu.\n")
    f.write("\n")
    f.write("window.%s = [\n" % ADV)
    f.write(",\n".join(json.dumps(k, ensure_ascii=False, separators=(",", ":")) for k in kayitlar))
    f.write("\n];\n")
json.dump(olc, open(olcum_json, "w", encoding="utf-8"), ensure_ascii=False, indent=1, default=str)
c = Counter(k.get("sonuc", "?").split(":")[0].split(" (")[0] for k in olc["ciftler"])
print("esleme:", len(ESL), "/", len(KES), "| ne:", len(CSNE), "| cift:", len(olc["ciftler"]), dict(c), "| kayit:", len(kayitlar))
