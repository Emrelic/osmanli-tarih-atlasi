# -*- coding: utf-8 -*-
"""MOTOR-OLU-KENAR-1228 ölçümü (post-it #383) — motor KOŞULMAZ, kod değiştirmez.
Kullanım:  python denetim/ARAC-OLU-KENAR-1228.py <YAMALI uret_petek.py yolu> [gün …]
  (yamalı kopya: arac/uret_petek.py'yi geçici yere kopyala, denetim/MOTOR-OLU-KENAR-1228.diff'i uygula)
Önkoşul: kodla.py coz-c data data/petek_govde.js govde · kodla.py coz-c data data/donemler.js donem
Yöntem ARAC-KUSATMA-BILESEN-1027.py ile aynı: `_kusatilmis`, `_kusatma_bilesen`, `_ok_cevre`,
`_kusatma_olu_kenar` yamalı kopyadan AST ile çekilir; bayrak kapalı/açık karşılaştırılır.
Petekler son koşunun PETEK_D'sidir (ada göre); KARA yaklaşığı ham ne_10m_land."""
import ast, io, json, os, re, sys, time, math, pickle, tempfile
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding="utf-8", errors="replace")
KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BURA = tempfile.gettempdir()
if len(sys.argv) < 2 or not os.path.exists(sys.argv[1]):
    raise SystemExit("kullanım: py denetim/ARAC-KUSATMA-BILESEN-1027.py <YAMALI uret_petek.py>")
sys.path.insert(0, os.path.join(KOK, "arac"))
import shapely
from shapely import wkb
from shapely.geometry import Polygon, MultiPolygon, shape, box
from shapely.ops import unary_union
from shapely.strtree import STRtree
import girdi

t0 = time.time()
KP = os.path.join(BURA, "kusatma_bilesen_1027_kiyi.pickle")
if os.path.exists(KP):
    KIYI = wkb.loads(pickle.load(open(KP, "rb")))
else:
    _ld = json.load(io.open(os.path.join(KOK, "veri-kaynak", "ne_10m_land.geojson"), encoding="utf-8"))
    KARA = unary_union([shape(f["geometry"]).buffer(0) for f in _ld["features"]])
    KIYI = KARA.boundary.buffer(0.01)
    pickle.dump(wkb.dumps(KIYI), open(KP, "wb"))
print(f"KIYI {time.time()-t0:.0f} sn", flush=True)
t0 = time.time()
KARO, KARO_B = [], []
for x in range(-180, 180, 5):
    for yy in range(-90, 90, 5):
        c = shapely.clip_by_rect(KIYI, x - 0.05, yy - 0.05, x + 5.05, yy + 5.05)
        if not c.is_empty:
            KARO.append(c); KARO_B.append(box(x - 0.05, yy - 0.05, x + 5.05, yy + 5.05))
KAGAC = STRtree(KARO_B)
print(f"kıyı karoları {len(KARO)} · {time.time()-t0:.0f} sn", flush=True)


def _kd(geo):
    b = geo.boundary
    for q in KAGAC.query(b):
        b = b.difference(KARO[int(q)])
        if b.is_empty:
            break
    return b


src = io.open(os.path.join(KOK, "arac", "uret_petek.py"), encoding="utf-8").read()
ESIK = float(re.search(r"^KUSATMA_ESIK\s*=\s*([0-9.]+)", src, re.M).group(1))


def pencere(yol, adlar):
    s = io.open(yol, encoding="utf-8").read()
    out = {}
    for ad in adlar:
        a = "window." + ad + " = "; i = s.find(a)
        out[ad] = json.loads(s[i + len(a):s.find(";\n", i)])
    return out


Y = girdi.yukle(sessiz=True)
for y in Y:
    for _a, _dv in girdi.VARSAYILAN.items():
        y.setdefault(_a, [] if _dv == [] else _dv)
N = len(Y)
pg = pencere(os.path.join(KOK, "data", "petek_govde.js"), ["PETEK_GOVDE_PARCA", "PETEK_GOVDE"])
eski_ad = [p["a"] for p in pencere(os.path.join(KOK, "data", "donemler.js"), ["PETEKLER"])["PETEKLER"]]
eix = {a: i for i, a in enumerate(eski_ad)}
PP, PG = pg["PETEK_GOVDE_PARCA"], pg["PETEK_GOVDE"]


def geo(i):
    ps = [Polygon(PP[j][0], PP[j][1:]) for j in PG[i]]
    return MultiPolygon(ps) if len(ps) > 1 else (ps[0] if ps else Polygon())


PETEK_D = [geo(eix[y["ad"]]) if y["ad"] in eix else Polygon() for y in Y]
PETEK_D = [g if g.is_valid else shapely.make_valid(g).buffer(0) for g in PETEK_D]
print(f"yerleşim {N}", flush=True)

ysrc = io.open(sys.argv[1], encoding="utf-8").read()
assert "def _kusatma_olu_kenar" in ysrc, "verilen uret_petek.py YAMALI değil"
ns = {"time": time, "unary_union": unary_union, "sayac": lambda *a, **k: None, "_kd": _kd,
      "gn": lambda s: s, "_ONB": type("O", (), {"acik": False})(), "os": os,
      "KUSATMA_BILESEN": True, "OLU_KENAR": False, "MOTOR_KUR_DEVIR": True, "_OK_CEVRE": {}, "_OK_KARAR": {},
      "OLU_KENAR_TABAN": float(re.search(r"^OLU_KENAR_TABAN\s*=\s*([0-9.]+)", ysrc, re.M).group(1)), "_KUS_BIL_KARAR": {}, "_KUS_BIL_SAYAC": {"bilesen": 0, "uye": 0}}
for n in ast.parse(ysrc).body:
    if isinstance(n, ast.FunctionDef) and n.name in {"_sahipli", "_ic_kara", "_cep", "_kusatilmis", "_kusatma_bilesen", "_ok_cevre", "_kusatma_olu_kenar"}:
        kod = ast.get_source_segment(ysrc, n)
        kod2 = re.sub(r"([\w\[\]]+)\.boundary\.difference\(_KIYI_TAMPON\)", r"_kd(\1)", kod)
        assert kod2 != kod or n.name not in {"_ic_kara", "_kusatma_bilesen", "_ok_cevre"}, n.name
        exec(compile(kod2, "uret_petek.py", "exec"), ns)
KUS_IX = [i for i in range(N) if not PETEK_D[i].is_empty]
ns.update({"YERLER": Y, "PETEK_D": PETEK_D, "_KUS_AGAC": STRtree([PETEK_D[i] for i in KUS_IX]),
           "_KUS_IX": KUS_IX, "_KIYI_TAMPON": None, "KUSATMA_ESIK": ESIK,
           "_IC_ONBELLEK": {}, "_CEP_ONBELLEK": {}})


def km2(k):
    c = PETEK_D[k].representative_point()
    return PETEK_D[k].area * 111.32 * 110.574 * math.cos(math.radians(c.y))


gunler = sys.argv[2:] or ["1281-06-15", "1300-01-01", "1500-01-01", "1700-01-01", "1850-01-01", "1914-01-01",
                          "1960-06-01", "2000-01-01"]
ilk = lambda ks, n: ", ".join("%s %.0f" % (Y[k]["ad"][:26], km2(k) / 1000) for k in sorted(ks, key=lambda k: -km2(k))[:n])
sonuc = {}
for g in gunler:
    aday = {k for k in KUS_IX if Y[k].get("bit") and Y[k]["bit"] <= g and not (Y[k].get("kur") and Y[k]["kur"] > g)
            and not Y[k].get("kasitli_bosluk") and not ns["_sahipli"](Y[k], g)}
    ns["OLU_KENAR"] = False; ns["_KUS_ONBELLEK"] = {}
    t1 = time.time(); e = set(ns["_kusatilmis"](g))
    ns["OLU_KENAR"] = True; ns["_KUS_ONBELLEK"] = {}
    t2 = time.time(); y_ = set(ns["_kusatilmis"](g)); t3 = time.time()
    assert e <= y_ and (y_ - e) <= aday, "yama yalnız ölü nokta EKLEMELİ"
    ek, kal = y_ - e, aday - y_
    print(f"{g}: ölü aday {len(aday)} · eski kural {len(aday & e)} · YENİ EK {len(ek)} "
          f"({sum(map(km2, ek)):,.0f} km²) · hâlâ devredilmeyen {len(kal)} ({sum(map(km2, kal)):,.0f} km²) · "
          f"{t2-t1:.0f}+{t3-t2:.0f} sn", flush=True)
    print("   ek (bin km²):", ilk(ek, 14)); print("   kalan:", ilk(kal, 14), flush=True)
    sonuc[g] = [Y[k]["ad"] for k in ek]
json.dump(sonuc, io.open(os.path.join(BURA, "olu_kenar_1228.json"), "w", encoding="utf-8"), ensure_ascii=False)
print("yazıldı:", os.path.join(BURA, "olu_kenar_1228.json"))
