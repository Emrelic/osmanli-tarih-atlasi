# -*- coding: utf-8 -*-
"""HARİTA ↔ CShapes TERS YÖN TARAMASI (modelsiz) — 16 Aralık 2026.

Her kesit gününde atlasın her yerleşim noktası için: noktayı İÇEREN CShapes 2.0 ülkesi (o gün geçerli kayıt) ve
o ülkenin atlas künyesi (ülke içindeki yerleşimlerin sahiplerinin ÇOĞUNLUĞU, pay >= %60, en az 3 nokta —
harita_kesit_hat.py ile aynı kural). Noktanın sahibi o künyeden farklıysa satır yazılır: "YABANCI".
Ayrıca nokta ülke sınırına <= --esik km (varsayılan 2) yakınsa "SINIRDA" (yakınlık yaklaşık: derece×111 km).

LİSANS: CShapes 2.0 (Schvitz vd. 2022, JCR; CC BY-NC-SA 4.0) yalnız KARŞILAŞTIRMA için okunur. Çıktıya GEOMETRİ
girmez (yalnız ülke adı/gwcode, atlas koordinatı ve mesafe); dosya repoya girmez (Documents/atlas-kaynaklar/...).
Betik veri DEĞİŞTİRMEZ; düzeltme listeden KAYNAKLA yapılır.

  py -I -X utf8 arac/harita_cshapes_ters.py <CShapes-2.0.geojson> [--gun 1960-06-15 ...] [--esik 2] [--cikti dosya.tsv]
"""
import sys, os, io, json, datetime, contextlib
from collections import Counter, defaultdict
from shapely.geometry import shape, Point
from shapely import make_valid
from shapely.strtree import STRtree

KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
a = sys.argv
cs_yol = a[1]
def arg(ad, v=None):
    return a[a.index(ad) + 1] if ad in a else v
ESIK = float(arg("--esik", 2))
CIKTI = arg("--cikti", os.path.join(KOK, "denetim", "HARITA-CSHAPES-TERS-1216.tsv"))
GUNLER = [a[i + 1] for i, x in enumerate(a) if x == "--gun"] or [
    "%d-06-15" % y for y in (1890, 1895, 1898, 1900, 1905, 1910, 1922, 1925, 1938, 1950, 1955, 1960, 1965, 1970, 1975, 1980, 1985, 1990, 2000)]
os.chdir(KOK); sys.path.insert(0, os.path.join(KOK, "arac"))
with contextlib.redirect_stdout(io.StringIO()):
    import girdi
    Y = girdi.yukle()
Y = Y[0] if isinstance(Y, tuple) else Y
Y = [y for y in Y if y.get("lon") is not None and y.get("lat") is not None]

def sahip(y, g):
    for p in y.get("d") or []:
        if p["f"] <= g < p["t"]: return "osmanli"
    for p in y.get("s") or []:
        if p["f"] <= g < p["t"]: return p.get("d", "?")
    return None

D = datetime.date
d = json.load(open(cs_yol, encoding="utf-8"))
KAY = []
for f in d["features"]:
    p = f["properties"]
    KAY.append((D(p["gwsyear"], p["gwsmonth"], p["gwsday"]), D(p["gweyear"], p["gwemonth"], p["gweday"]),
                p["gwcode"], p["cntry_name"], make_valid(shape(f["geometry"]))))
def _poli(g):
    """make_valid GeometryCollection verebilir: yalnız poligon parçalarını tut."""
    if g.geom_type in ("Polygon", "MultiPolygon"): return g
    from shapely.ops import unary_union
    return unary_union([x for x in getattr(g, "geoms", []) if x.geom_type in ("Polygon", "MultiPolygon")])
KAY = [(s0, e0, k, ad, _poli(g)) for s0, e0, k, ad, g in KAY]
pts = [Point(y["lon"], y["lat"]) for y in Y]
agac = STRtree(pts)
satir = []; say = Counter()
for g in GUNLER:
    gd = D.fromisoformat(g)
    sah = [sahip(y, g) for y in Y]
    AKT = [(k, geo_) for s0_, e0_, k, ad_, geo_ in KAY if s0_ <= gd <= e0_]
    AKTK = [k for k, _ in AKT]; AKTG = [g_ for _, g_ in AKT]; AGAC = STRtree(AKTG)
    for s0, e0, kod, ad, geo in KAY:
        if not (s0 <= gd <= e0): continue
        idx = list(agac.query(geo, predicate="contains"))
        say["ülke-kesit"] += 1
        c = Counter(sah[j] for j in idx if sah[j] and sah[j] != "__BOSLUK__")
        n = sum(c.values())
        if n < 3: continue
        kun, m = c.most_common(1)[0]
        if m / n < 0.6: say["çoğunluk-yok"] += 1; continue
        for j in idx:
            s = sah[j]
            if not s or s == "__BOSLUK__": continue
            dkm = 1e9
            for q in AGAC.query(pts[j].buffer(ESIK / 111.0)):
                if AKTK[q] != kod:
                    dkm = min(dkm, AKTG[q].distance(pts[j]) * 111.0)
            durum = []
            if s != kun: durum.append("YABANCI")
            if dkm < ESIK: durum.append("SINIRDA<%gkm" % ESIK)
            if durum:
                say["YABANCI" if "YABANCI" in durum else "SINIRDA"] += 1
                satir.append((g, Y[j]["ad"], round(Y[j]["lon"], 4), round(Y[j]["lat"], 4), s, ad, kod, kun, "%d/%d" % (m, n), round(dkm, 2), "+".join(durum), Y[j].get("_kaynak", "")))
satir.sort(key=lambda r: (0 if "YABANCI" in r[10] else 1, r[0], r[9]))
os.makedirs(os.path.dirname(CIKTI), exist_ok=True)
with open(CIKTI, "w", encoding="utf-8", newline="") as fh:
    fh.write("kesit\tyerlesim\tlon\tlat\tatlas_sahip\tcshapes_ulke\tgwcode\tulke_kunyesi\tcogunluk\tsinira_km\tdurum\tdosya\n")
    for r in satir: fh.write("\t".join(str(x) for x in r) + "\n")
print("YABANCI:", say["YABANCI"], "· SINIRDA:", say["SINIRDA"], "· ülke-kesit:", say["ülke-kesit"], "· çoğunluk yok:", say["çoğunluk-yok"], "· satır:", len(satir), "→", CIKTI)
