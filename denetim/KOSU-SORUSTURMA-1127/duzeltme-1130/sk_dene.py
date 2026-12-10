# -*- coding: utf-8 -*-
"""SINIR-KISIT hatasını motoru koşturmadan yeniden üretme düzeneği.

Kullanım: py sk_dene.py <uret_petek.py yolu> <iniş veri kökü> [devlet] [gün ...]
uret_petek.py'den kısıt işlevleri ve hat kurma bloğu `ast` ile çıkarılıp bir ad alanında koşturulur.
Gövde = iniş adayının devletler_harita.js'indeki o güne düşen dönem (hata olunca gövde DEĞİŞMEDEN
çıktığı için kısıtın girdisinin yuvarlanmış hâli). `_sk_pay`ın petek payı (P) bu düzenekte BOŞTUR
(petek_epok yok) ⇒ yalnız gövdeye özgü adımlar sınanır."""
import ast, glob, json, math, os, re, subprocess, sys, time

ARIZA = None          # --ariza <hat-id>[:gecici|:kalici] → o hattın _sk_degiyor'u bozuk geometri görür
_ar = [x for x in sys.argv if x.startswith("--ariza=")]
if _ar:
    sys.argv.remove(_ar[0])
    ARIZA = _ar[0].split("=", 1)[1].split(":")
up_yol, kok = sys.argv[1], sys.argv[2]
did = sys.argv[3] if len(sys.argv) > 3 else "avusturya-cumhuriyet"
gunler = sys.argv[4:] or ["1920-07-16"]
ARAC = os.environ.get("SK_ARAC") or os.path.dirname(os.path.abspath(up_yol))
sys.path.insert(0, ARAC)
os.environ["MOTOR_ONBELLEK_KAPALI"] = "1"

import shapely
from shapely import STRtree
from shapely.geometry import (LineString, MultiLineString, MultiPoint, Point, Polygon, box,
                              MultiPolygon)
from shapely.ops import unary_union
from shapely.prepared import prep
from shapely.validation import make_valid
import gun as _GUNMOD

src = open(up_yol, encoding="utf-8").read()
agac = ast.parse(src)
fn = {}
blok = None
for d in agac.body:
    if isinstance(d, ast.FunctionDef):
        fn[d.name] = ast.get_source_segment(src, d)
    if (isinstance(d, ast.If) and isinstance(d.test, ast.Name) and d.test.id == "SINIR_KISIT"
            and "_sk_agac_pe" in ast.get_source_segment(src, d)):
        blok = ast.get_source_segment(src, d)
assert blok, "hat kurma bloğu bulunamadı"

ns = dict(shapely=shapely, STRtree=STRtree, LineString=LineString, MultiLineString=MultiLineString,
          MultiPoint=MultiPoint, Point=Point, Polygon=Polygon, box=box, unary_union=unary_union,
          prep=prep, make_valid=make_valid, math=math, re=re, MultiPolygon=MultiPolygon,
          MOTOR_YURUYUS=True, SINIR_KISIT=True, PUAN_KAPALI=True)
import threading as _th
ns["_th"] = _th
_GN = {}
ns["gn"] = lambda s: _GN[s] if s in _GN else _GN.setdefault(s, _GUNMOD.gun(s))
ns["gsirala"] = lambda it: sorted(it, key=lambda t: (ns["gn"](t), t))
for ad in ("temiz", "poligonal", "_sk_pad"):
    exec(fn[ad], ns)
# yukarıdaki bölümün sabitleri (dosyadan, aynen)
for ad in ("SINIR_KISIT_KM", "SINIR_KISIT_DEGME_KM", "SINIR_KISIT_DEGME_KM2", "SINIR_KISIT_SINIF",
           "SINIR_KISIT_KUYRUK_KM"):
    m = re.search(r"^%s\s*=\s*(.+?)(\s+#.*)?$" % ad, src, re.M)
    v = m.group(1)
    if "os.environ" in v:
        v = "80.0"
    ns[ad] = eval(v, {})
from renkler import BOYALAR
import girdi
ns["BOYALAR"] = BOYALAR
ha = {}
for k in girdi.oku_devletler():
    if k.get("id") and k.get("harita"):
        ha[k["id"]] = k["harita"]
ns["_HARITA_ALT"] = ha
ns["EPOK"], ns["KESIT_SON"] = "-3000-01-01", "2001-01-03"
ns["_EPOK_N"], ns["_KESIT_SON_N"] = ns["gn"]("-3000-01-01"), ns["gn"]("2001-01-03")
ns["PETEK_D"] = []
ns["_TUM_AGAC"] = STRtree([])
ns["YERLER"], ns["noktalar"] = [], []
ns["_SK_TABI"] = {}
ns["EZBER_TAVAN"] = 0
ns["_tavanli"] = lambda t, a: {}
ns["_gun_sahipleri"] = lambda a: {}
ns["petek_epok"] = lambda a, bant=None: []
ns["_mo_puan_atla"] = lambda a: True
# hat kaydı: motorun okuduğu d_sinirlar dosyaları
dos = sorted(glob.glob(os.path.join(kok, "data", "d_sinirlar*.js")))
js = ("global.window={};for(const f of %s)eval(require('fs').readFileSync(f,'utf8'));"
      "process.stdout.write(JSON.stringify(Object.values(window).filter(Array.isArray).flat()"
      ".filter(r=>r&&r.id&&r.hat&&r.hat.length)));" % json.dumps(dos))
ns["_SK_HAM"] = json.loads(subprocess.run(["node", "-e", js], capture_output=True, encoding="utf-8",
                                          check=True).stdout)
t0 = time.time()
# yeni koddaki modül düzeyi yardımcılar (eski kodda yok)
exec("from shapely.errors import GEOSException as _SkGeos", ns)
_m = re.search(r"^SK_IZGARA\s*=\s*(.+)$", src, re.M)
if _m:
    ns["SK_IZGARA"] = eval(_m.group(1), {})
# işlevler: blok bazılarını kullanır ⇒ önce hepsi
for ad, s in fn.items():
    if ad.startswith("_sk_") or ad in ("_sinir_kisit_uygula",):
        exec(s, ns)
# _SK_* kapları (blokta tanımlanan modül düzeyi atamalar) — blok öncesi satırlardan
for ad in ("_SK_HATLAR", "_SK_TARAF", "_SK_SAYAC", "_SK_CELISKI", "_SK_BOLGE_EZBER", "_SK_EZBER_KILIT",
           "_SK_SAHIP_EZBER", "_SK_HATA"):
    m = re.search(r"^%s\s*=\s*(.+)$" % ad, src, re.M)
    if not m:
        continue
    st = m.start()
    # çok satırlı sözlük olabilir: dengeli parantez sonuna kadar
    seg = ast.get_source_segment(src, next(d for d in agac.body if isinstance(d, ast.Assign)
                                           and getattr(d.targets[0], "id", None) == ad))
    exec(seg, ns)
exec(blok, ns)
print("hat kuruldu: %d hat · %.1f sn" % (len(ns["_SK_HATLAR"]), time.time() - t0))
print("devletin hatları:", [ns["_SK_HATLAR"][i]["id"] for i in ns["_SK_TARAF"].get(did, [])])

if os.environ.get("SK_GECERLILIK"):
    # HAVVA devir notu §5.3: o gün geçerli hatların bölge / koridor / kuyruk / değme geometrileri geçerli mi
    from shapely.validation import explain_validity
    gn = ns["gn"]
    for a in gunler:
        kotu = 0
        for L in ns["_SK_HATLAR"]:
            if not (gn(L["f"]) <= gn(a) < gn(L["t"])):
                continue
            parca = {"degme": L["degme"], "ortak": L["ortak"]}
            for k, v in L["yaka"].items():
                parca["yaka:" + k] = v
            for k, v in L["kuyruk"].items():
                parca["kuyruk:" + k] = v
            try:
                b = ns["_sk_bolge"](L, a)
                parca["bolge"] = b
                for k, v in L["yaka"].items():
                    t = ns["_sk_kis"](v, b)
                    parca["T:" + k] = t
                    parca["T_km:" + k] = ns["_sk_aff"](t, L["M"])
            except Exception as e:
                print("  %s %s bölge HATA %s" % (a, L["id"], e))
                kotu += 1
            for ad, g in parca.items():
                if g is not None and not g.is_empty and not g.is_valid:
                    kotu += 1
                    print("  %s %-28s %-22s GEÇERSİZ: %s" % (a, L["id"], ad, explain_validity(g)[:90]))
        print("%s: geçersiz geometri %d" % (a, kotu))
    sys.exit(0)
# gövde
import dolgu
d = dolgu._js_oku(os.path.join(kok, "data", "devletler_harita.js"),
                  ["DEVLET_HARITA", "DEVLET_PARCALAR", "DEVLET_PARCA_HALKA"])
dev = next(x for x in d["DEVLET_HARITA"] if x["id"] == did)
ns["_sk_sahipler"] = lambda a: frozenset(BOYALAR) | {"OSMANLI"}
if ARIZA:
    # ARIZA: o hattın km uzayındaki parçası GEÇERSİZ (kendini kesen) halka taşır — 28.11 koşusunun
    # "side location conflict" hatasının vekili. `gecici`: yalnız ilk görülen parça bozulur;
    # `kalici`: o hattın her parçasına bozuk bir kulak eklenir (onarım da düzeltemesin diye
    # make_valid de bozulur).
    _hat, _tur = ARIZA[0], (ARIZA[1] if len(ARIZA) > 1 else "gecici")
    _asil_aff = ns["_sk_aff"]
    _gorulen = [0]

    def _bozuk_aff(g, M, _a=_asil_aff):
        r = _a(g, M)
        if sys._getframe(1).f_code.co_name != "_sk_degiyor":
            return r
        for L in ns["_SK_HATLAR"]:
            if L["id"] == _hat and L["M"] is M and r.geom_type in ("Polygon", "MultiPolygon"):
                _gorulen[0] += 1
                if _tur == "kalici" or _gorulen[0] == 1:
                    x0, y0, x1, y1 = r.bounds
                    cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
                    kelebek = Polygon([(cx, cy), (cx + 3, cy + 3), (cx + 3, cy), (cx, cy + 3)])
                    return MultiPolygon([p for p in getattr(r, "geoms", [r])] + [kelebek])
        return r
    ns["_sk_aff"] = _bozuk_aff
    if _tur == "kalici":
        def _bozuk_mv(g, _mv=make_valid):
            raise shapely.errors.GEOSException("TopologyException: sınama (kalıcı arıza)")
        ns["make_valid"] = lambda g: _bozuk_mv(g) if any(
            p.geom_type == "Polygon" and not p.is_valid for p in getattr(g, "geoms", [g])) else make_valid(g)
for a in gunler:
    p = next((p for p in dev["dnm"] if ns["gn"](p["f"]) <= ns["gn"](a) < ns["gn"](p["t"])), None)
    if p is None:
        print(a, "gövde yok")
        continue
    g = dolgu._coz(p["g"], d["DEVLET_PARCALAR"], d["DEVLET_PARCA_HALKA"])
    h0 = ns["_SK_SAYAC"]["hata"]
    t1 = time.time()
    try:
        r = ns["_sinir_kisit_uygula"](did, frozenset(), a, g)
    except SystemExit as e:
        r = g
        print("  SystemExit:", e)
    km = lambda x: 0 if x is None or x.is_empty else x.area * 111.32 ** 2 * math.cos(math.radians(x.centroid.y))
    print("%s dönem %s..%s · gövde %.0f km² → %.0f km² · hata +%d · %.1f sn" % (
        a, p["f"], p["t"], km(g), km(r), ns["_SK_SAYAC"]["hata"] - h0, time.time() - t1))
print("hata örnekleri:", ns["_SK_SAYAC"].get("hata_ornek"), "· onarım:", ns["_SK_SAYAC"].get("onarim"))
for k in ("_SK_HATA",):
    if k in ns:
        for s in ns[k][:40]:
            print("  HATA>", s)
