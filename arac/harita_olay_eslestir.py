# -*- coding: utf-8 -*-
"""CShapes 2.0 sinir-degisim olaylari (1886-2000) <-> atlas kronoloji maddeleri (+-30 gun).

Kullanim: python3 -I arac/harita_olay_eslestir.py <CShapes.geojson> <kron.json> <cikti.json>
Olay: ayni gwcode'un ardisik iki kaydi arasinda gecis tarihi; alan farki >= ESIK_KM2 ise 'sinir degisimi',
ilk kayit ise 'olusum', son kayit (2019 oncesi) ise 'bitis'. Alan: EPSG:6933.
Eslestirme KABA: yalnizca tarih penceresi (+-30 gun); (a) herhangi madde (b) toprak/antlasma turlu madde.
Ulke-adi eslestirmesi YAPILMADI (BORC-DEFTERI): bu, ust sinirdir.
"""
import json
import sys
import datetime
from collections import defaultdict
from shapely.geometry import shape
from shapely.ops import transform
from shapely import make_valid
import pyproj

ESIK_KM2 = 200
cs_yol, kron_yol, cikti = sys.argv[1:4]
tr = pyproj.Transformer.from_crs(4326, 6933, always_xy=True).transform
d = json.load(open(cs_yol))
kay = defaultdict(list)
for f in d["features"]:
    p = f["properties"]
    s = datetime.date(p["gwsyear"], p["gwsmonth"], p["gwsday"])
    e = datetime.date(p["gweyear"], p["gwemonth"], p["gweday"])
    kay[p["gwcode"]].append((s, e, p["cntry_name"], f["geometry"]))
olaylar = []
for kod, L in kay.items():
    L.sort(key=lambda x: x[0])
    for i, (s, e, ad, g) in enumerate(L):
        if i == 0:
            if s > datetime.date(1886, 1, 2) and s <= datetime.date(2000, 12, 31):
                olaylar.append({"gun": s.isoformat(), "ulke": ad, "kod": kod, "tur": "olusum"})
        else:
            onceki = L[i - 1]
            a = make_valid(transform(tr, make_valid(shape(onceki[3]))))
            b = make_valid(transform(tr, make_valid(shape(g))))
            fark = a.symmetric_difference(b).area / 1e6
            if fark >= ESIK_KM2 and datetime.date(1886, 1, 2) < s <= datetime.date(2000, 12, 31):
                olaylar.append({"gun": s.isoformat(), "ulke": ad, "kod": kod, "tur": "sinir-degisimi", "fark_km2": round(fark)})
        if i == len(L) - 1 and e < datetime.date(2019, 12, 31) and e <= datetime.date(2000, 12, 31) and s > datetime.date(1886, 1, 2):
            olaylar.append({"gun": e.isoformat(), "ulke": ad, "kod": kod, "tur": "bitis"})
olaylar.sort(key=lambda x: x["gun"])
kron = json.load(open(kron_yol))
TOPRAK = {"toprak-kazanc", "toprak-kayip", "toprak-kaybi", "antlasma", "toprak-degisimi", "savas"}
gunler = sorted(kron, key=lambda x: x["t"])


def yakin(gun, n=30):
    g = datetime.date.fromisoformat(gun)
    lo, hi = (g - datetime.timedelta(days=n)).isoformat(), (g + datetime.timedelta(days=n)).isoformat()
    return [k for k in gunler if lo <= k["t"][:10] <= hi]


for o in olaylar:
    y = yakin(o["gun"])
    o["madde_var"] = bool(y)
    o["toprak_madde_var"] = any((k["tur"] in TOPRAK) or (k["etiket"] and "sinir" in k["etiket"]) for k in y)
    o["n_madde"] = len(y)
dec = defaultdict(lambda: [0, 0, 0])
for o in olaylar:
    k = o["gun"][:3] + "0"
    dec[k][0] += 1
    dec[k][1] += o["madde_var"]
    dec[k][2] += o["toprak_madde_var"]
tur = defaultdict(int)
for o in olaylar:
    tur[o["tur"]] += 1
out = {"toplam": len(olaylar), "tur": tur, "onyil": {k: v for k, v in sorted(dec.items())},
       "madde_var": sum(o["madde_var"] for o in olaylar), "toprak_madde_var": sum(o["toprak_madde_var"] for o in olaylar),
       "kron_madde_n": len(kron), "olaylar": olaylar}
json.dump(out, open(cikti, "w"), ensure_ascii=False, indent=1)
print({k: v for k, v in out.items() if k != "olaylar"})
