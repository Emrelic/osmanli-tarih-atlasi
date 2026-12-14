# -*- coding: utf-8 -*-
"""2000 sinir cizgileri (CShapes 2.0) <-> data/d_sinirlar*.js hatlari kapsama olcumu.

Kullanim: python3 -I arac/harita2000_hat.py <CShapes.geojson> <d_hat_dump.json> <cikti.json> [gun] [tolerans_km]
d_hat_dump.json: node arac/harita2000_hat_dok.js ile (tum d_sinirlar*.js kayitlari).
Olcut: iki CShapes devletinin ORTAK sinirinin (kara sinir) uzunlugu ve bunun kaci km'si
herhangi bir D/E/F/C hattinin tolerans_km yakinindadir (hat 1923 tarihli; 2000'de gecerli olmasi
gerekmez, geometri ortusmesi 'yeniden kullanilabilir hat' adayligini gosterir).
"""
import json
import sys
import datetime
from shapely.geometry import shape, LineString, MultiLineString
from shapely.ops import transform, unary_union
from shapely import make_valid
import pyproj

cs_yol, hat_yol, cikti = sys.argv[1:4]
gun = sys.argv[4] if len(sys.argv) > 4 else "2000-06-15"
tol = float(sys.argv[5]) if len(sys.argv) > 5 else 5.0
tr = pyproj.Transformer.from_crs(4326, 6933, always_xy=True).transform
d = json.load(open(cs_yol))
C = {}
for f in d["features"]:
    p = f["properties"]
    s = datetime.date(p["gwsyear"], p["gwsmonth"], p["gwsday"]).isoformat()
    e = datetime.date(p["gweyear"], p["gweymonth"] if False else p["gwemonth"], p["gweday"]).isoformat()
    if s <= gun <= e:
        C[p["gwcode"]] = (p["cntry_name"], transform(tr, make_valid(shape(f["geometry"]))))
H = json.load(open(hat_yol))
cizgiler = []
sinif_say = {}
for h in H:
    sinif_say[h.get("sinif") or "-"] = sinif_say.get(h.get("sinif") or "-", 0) + 1
    if h.get("hat") and len(h["hat"]) >= 2:
        cizgiler.append((h["sinif"], LineString([tr(x, y) for x, y in h["hat"]])))
hat_hepsi = unary_union([c for _, c in cizgiler]).buffer(tol * 1000)
hat_def = unary_union([c for s, c in cizgiler if s in ("D", "E", "F")]).buffer(tol * 1000)
kodlar = sorted(C)
cift = []
toplam = 0.0
kapli_hepsi = 0.0
kapli_def = 0.0
for i, a in enumerate(kodlar):
    for b in kodlar[i + 1:]:
        ga, gb = C[a][1], C[b][1]
        if not ga.buffer(2000).intersects(gb):
            continue
        ort = ga.boundary.intersection(gb.buffer(2000))
        L = ort.length / 1000
        if L < 5:
            continue
        k1 = ort.intersection(hat_hepsi).length / 1000
        k2 = ort.intersection(hat_def).length / 1000
        toplam += L
        kapli_hepsi += k1
        kapli_def += k2
        cift.append({"a": C[a][0], "b": C[b][0], "km": round(L), "hat_hepsi_km": round(k1), "hat_DEF_km": round(k2)})
cift.sort(key=lambda x: -(x["km"] - x["hat_hepsi_km"]))
out = {"gun": gun, "tolerans_km": tol, "hat_sayisi": len(H), "sinif_dagilimi": sinif_say, "cift_sayisi": len(cift),
       "toplam_km": round(toplam), "ortusen_hepsi_km": round(kapli_hepsi), "ortusen_DEF_km": round(kapli_def), "cift": cift}
json.dump(out, open(cikti, "w"), ensure_ascii=False, indent=1)
print({k: v for k, v in out.items() if k != "cift"})
