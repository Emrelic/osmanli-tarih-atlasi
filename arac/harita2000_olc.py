# -*- coding: utf-8 -*-
"""2000 yili atlas haritasi <-> CShapes 2.0 karsilastirmasi (YALNIZ OKUR, modelsiz).

Kullanim:  python3 -I arac/harita2000_olc.py <atlas_dump.json> <CShapes-2.0.geojson> <cikti.json> [gun]
  atlas_dump.json : devletler_harita.js'ten gun kesiti (arac/harita2000_dok.js)
  CShapes         : CC BY-NC-SA 4.0 -- YALNIZ olcum referansi; geometri repoya KOPYALANMAZ.
Olcut (CShapes devleti basina): atlas birlesimi ∩ CShapes, IoU, simetrik fark (km2),
sinir 95. yuzdelik uzakligi (km). Ayrica atlas devleti basina baskin CShapes esi.
Alan: EPSG:6933 (es alanli). Gerekli: shapely, pyproj (venv).
"""
import json
import sys
import datetime
from shapely.geometry import shape, Polygon, Point
from shapely.ops import transform
from shapely import union_all


def unary_union(gs):
    gs = [make_valid(g) for g in gs]
    try:
        return union_all(gs)
    except Exception:
        return union_all([g.buffer(0) for g in gs])

from shapely import make_valid
import pyproj

atlas_yol, cs_yol, cikti = sys.argv[1:4]
gun = sys.argv[4] if len(sys.argv) > 4 else "2000-06-15"
tr = pyproj.Transformer.from_crs(4326, 6933, always_xy=True).transform
ters = pyproj.Transformer.from_crs(6933, 4326, always_xy=True).transform


def proj(g):
    return make_valid(transform(tr, g))


def atlas_geom(e):
    polys = []
    for halkalar in e["rings"]:          # her eleman: [dis, delik...]
        hs = [h for h in halkalar if h and len(h) >= 4]
        if not hs:
            continue
        try:
            p = Polygon(hs[0], hs[1:])
            polys.append(make_valid(p) if not p.is_valid else p)
        except Exception:
            pass
    return unary_union(polys) if polys else None


atlas = json.load(open(atlas_yol))[gun]
A = {}
for e in atlas:
    g = atlas_geom(e)
    if g is not None and not g.is_empty:
        A[e["id"]] = (e["ad"], proj(g))
d = json.load(open(cs_yol))
C = {}
for f in d["features"]:
    p = f["properties"]
    s = datetime.date(p["gwsyear"], p["gwsmonth"], p["gwsday"]).isoformat()
    e = datetime.date(p["gweyear"], p["gwemonth"], p["gweday"]).isoformat()
    if s <= gun <= e:
        C[p["gwcode"]] = (p["cntry_name"], proj(make_valid(shape(f["geometry"]))))
print("atlas devlet:", len(A), "CShapes devlet:", len(C))


def km2(g):
    return g.area / 1e6


def p95(a, b):
    """a'nin dis sinirindan b'nin sinirina uzaklik, 95. yuzdelik (km)."""
    try:
        bd = a.boundary
        bb0 = b.boundary
    except Exception:
        return None
    if bd is None or bb0 is None or bd.is_empty or b.is_empty:
        return None
    bb = bb0
    geoms = list(bd.geoms) if hasattr(bd, "geoms") else [bd]
    ds = []
    step = max(bd.length / 300, 1)
    for gg in geoms:
        m = max(2, int(gg.length / step))
        for i in range(m):
            ds.append(gg.interpolate(i / m, normalized=True).distance(bb))
    ds.sort()
    return ds[int(0.95 * (len(ds) - 1))] / 1000 if ds else None


atlas_birlesim = unary_union([g for _, g in A.values()])
cs_birlesim = unary_union([g for _, g in C.values()])
sonuc = {"gun": gun, "atlas_n": len(A), "cs_n": len(C), "cs": [], "atlas_eslesme": [], "atlas_esi_yok": []}
dom = {}
for kod, (ad, cg) in C.items():
    adaylar = []
    for aid, (aad, ag) in A.items():
        if ag.intersects(cg):
            k = ag.intersection(cg).area
            if k > 0:
                adaylar.append((k, aid))
    adaylar.sort(reverse=True)
    for k, aid in adaylar:
        if aid not in dom or dom[aid][1] < k:
            dom[aid] = (kod, k)
    ust = [aid for k, aid in adaylar if k > 0.5 * adaylar[0][0]] if adaylar else []
    ag = unary_union([A[a][1] for a in ust]) if ust else Polygon()
    ke = ag.intersection(cg).area
    un = ag.union(cg).area
    sf = ag.symmetric_difference(cg).area
    d95 = p95(cg, ag) if ust else None
    sonuc["cs"].append({"kod": kod, "ad": ad, "alan_km2": round(km2(cg)), "atlas_esleri": ust,
                        "iou": round(ke / un, 4) if un else 0, "simfark_km2": round(sf / 1e6),
                        "simfark_oran": round(sf / cg.area, 4), "kesisim_oran_cs": round(ke / cg.area, 4),
                        "sinir_p95_km": None if d95 is None else round(d95, 1)})
for aid, (aad, ag) in A.items():
    if aid in dom:
        kod, k = dom[aid]
        sonuc["atlas_eslesme"].append({"id": aid, "ad": aad, "cs": C[kod][0], "alan_km2": round(km2(ag)),
                                       "oran_icinde": round(k / ag.area, 4)})
    else:
        sonuc["atlas_esi_yok"].append({"id": aid, "ad": aad, "alan_km2": round(km2(ag))})
delik = cs_birlesim.difference(atlas_birlesim)
tasma = atlas_birlesim.difference(cs_birlesim)
sonuc["delik_km2"] = round(km2(delik))
sonuc["tasma_km2"] = round(km2(tasma))
sonuc["cs_toplam_km2"] = round(km2(cs_birlesim))
sonuc["atlas_toplam_km2"] = round(km2(atlas_birlesim))
parcalar = []
for g in (list(delik.geoms) if hasattr(delik, "geoms") else [delik]):
    if g.area < 2000e6:
        continue
    c = g.representative_point()
    sahip = next((C[k][0] for k, (n, cg) in C.items() if cg.contains(c)), "?")
    ll = ters(c.x, c.y)
    parcalar.append({"km2": round(km2(g)), "cs": sahip, "lonlat": [round(ll[0], 2), round(ll[1], 2)]})
parcalar.sort(key=lambda x: -x["km2"])
sonuc["delik_parcalari"] = parcalar[:40]
yanlis = []
for aid, (aad, ag) in A.items():
    if aid not in dom:
        continue
    kod = dom[aid][0]
    ic = ag.intersection(C[kod][1]).area
    kara = ag.intersection(cs_birlesim).area
    yanlis.append({"id": aid, "ad": aad, "cs": C[kod][0], "baska_devlette_km2": round((kara - ic) / 1e6),
                   "karadisi_km2": round((ag.area - kara) / 1e6)})
yanlis.sort(key=lambda x: -x["baska_devlette_km2"])
sonuc["sahibi_yanlis"] = yanlis[:40]
json.dump(sonuc, open(cikti, "w"), ensure_ascii=False, indent=1)
print("delik km2", sonuc["delik_km2"], "tasma", sonuc["tasma_km2"], "CS", sonuc["cs_toplam_km2"], "atlas", sonuc["atlas_toplam_km2"])
