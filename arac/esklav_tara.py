# -*- coding: utf-8 -*-
"""esklav_tara.py — "ana bütünden kopuk parça" taraması (YALNIZ OKUR).

Sorular (Emre, 1 Aralık 2026, post-it #203/#204 + mesaj):
  ① Bir devletin dönem gövdesi tek parça mı? Kopuk parçalar (eksklav/enklav) var mı?
  ② Devlet gövdesinde delik (iç boşluk) var mı? Parçaları ayıran koridor kara mı deniz mi?

Girdi : data/devletler_harita.js (DEVLET_HARITA) ve data/donemler.js (Osmanlı `o` gövdeleri).
        Bu dosyalar ÜRETİLMİŞTİR; bu betik onları yeniden üretmez, yalnız okur.
Çıktı : JSON (varsayılan: denetim/ESKLAV-ENKLAV-1201/tarama.json) — her kayıt tek bir
        (devlet, dönem aralığı, kopuk parça) ya da (devlet, dönem aralığı, iç delik).

Yöntem: her dönem gövdesi bir poligon kümesidir (petekler). Küme ~500 m tamponla
birleştirilir; bağlı bileşenler sayılır. En büyük bileşen "ana gövde"; ötekiler
"kopuk parça". Parça ile ana gövde arasındaki en yakın hat motor kara maskesine
(veri-kaynak/motor_kara.geojson) göre örneklenir: hat çoğunlukla KARA ise
koridor "kara boşluğu" (koridorda yerleşim/petek eksik olabilir), çoğunlukla DENİZ
ise doğal eksklav.

Kullanım:  py -I arac/esklav_tara.py --veri <data dizini> [--cikti yol] [--devlet id ...]
"""
import argparse
import json
import math
import os
import sys

import shapely
from shapely.geometry import Polygon, LineString, shape
from shapely.ops import nearest_points, unary_union
from shapely.prepared import prep

TAMPON = 0.005          # derece (~500 m): komşu peteklerin kenar boşluğunu kapatır
KUCUK_KM2 = 100.0       # bunun altındaki kopuk parça "leke" sayılır


def blok(ham, ad):
    i = ham.index("window." + ad + " =")
    j = ham.index("=", i) + 1
    k = ham.index("\n", j)
    while ham[k - 1] != ";":
        k = ham.index("\n", k + 1)
    return json.loads(ham[j:k].rstrip().rstrip(";"))


def km2(g):
    # eşdikdörtgen yaklaşımı (kaba): derece² → km²
    c = g.centroid
    return g.area * 111.320 * math.cos(math.radians(c.y)) * 110.574


def km(a, b):
    lat = (a.y + b.y) / 2.0
    return math.hypot((b.x - a.x) * 111.320 * math.cos(math.radians(lat)),
                      (b.y - a.y) * 110.574)


def kara_orani(kara_h, a, b, n=24):
    ln = 0
    for i in range(n + 1):
        t = i / float(n)
        from shapely.geometry import Point
        if kara_h.contains(Point(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t)):
            ln += 1
    return ln / float(n + 1)


def govde(idx_dizi, par, ph):
    out = []
    for x in idx_dizi or []:
        if not isinstance(x, int) or x < 0 or x >= len(ph):
            continue
        halkalar = [par[h] for h in ph[x] if 0 <= h < len(par)]
        if not halkalar or len(halkalar[0]) < 4:
            continue
        try:
            p = Polygon(halkalar[0], [h for h in halkalar[1:] if len(h) >= 4]).buffer(0)
            if not p.is_empty:
                out.append(p)
        except Exception:
            pass
    return out


def tara_govde(polys, kara_h):
    """Tek gövde için bileşen/delik listesi döndür."""
    if not polys:
        return None
    birlesik = unary_union([p.buffer(TAMPON) for p in polys])
    bilesenler = list(birlesik.geoms) if birlesik.geom_type == "MultiPolygon" else [birlesik]
    # ana alan: orijinal (tamponsuz) geometri bileşene göre kesilir
    govde_g = unary_union(polys)
    bil = []
    for b in bilesenler:
        yer = govde_g.intersection(b)
        bil.append((km2(yer) if not yer.is_empty else 0.0, b, yer))
    bil.sort(key=lambda x: -x[0])
    ana = bil[0][1]
    kayit = {"bilesen": len(bil), "ana_km2": round(bil[0][0], 1), "kopuklar": [], "delikler": []}
    for alan, b, yer in bil[1:]:
        if yer.is_empty:
            continue
        pa, pb = nearest_points(ana, b)
        kayit["kopuklar"].append({
            "km2": round(alan, 1),
            "merkez": [round(yer.centroid.x, 3), round(yer.centroid.y, 3)],
            "uzaklik_km": round(km(pa, pb), 1),
            "kara_orani": round(kara_orani(kara_h, pa, pb), 2),
            "yakin_ana": [round(pa.x, 3), round(pa.y, 3)],
            "yakin_parca": [round(pb.x, 3), round(pb.y, 3)],
        })
    # iç delikler: tamponlu bileşenlerin iç halkaları (devlet içindeki boşluk)
    for alan, b, yer in bil:
        for ic in b.interiors:
            h = Polygon(ic)
            a = km2(h)
            if a < 1.0:
                continue
            kayit["delikler"].append({
                "km2": round(a, 1),
                "merkez": [round(h.centroid.x, 3), round(h.centroid.y, 3)],
                "kara_orani": 1.0 if kara_h.contains(h.representative_point()) else 0.0,
            })
    return kayit


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--veri", required=True)
    ap.add_argument("--maske", default=None)
    ap.add_argument("--cikti", default="denetim/ESKLAV-ENKLAV-1201/tarama.json")
    ap.add_argument("--devlet", nargs="*", default=None)
    ap.add_argument("--osmanli", action="store_true")
    a = ap.parse_args()
    maske = a.maske or os.path.join(os.path.dirname(a.veri.rstrip("/")), "veri-kaynak", "motor_kara.geojson")
    gj = json.load(open(maske, encoding="utf-8"))
    kara = unary_union([shape(f["geometry"]) for f in gj["features"]]).buffer(0)
    kara_h = prep(kara)
    sonuc = []

    if a.osmanli:
        ham = open(os.path.join(a.veri, "donemler.js"), encoding="utf-8").read()
        par, ph, don = blok(ham, "PARCALAR"), blok(ham, "PARCA_HALKA"), blok(ham, "DONEMLER")
        del ham
        for d in don:
            k = tara_govde(govde(d.get("o"), par, ph), kara_h)
            if k:
                sonuc.append({"devlet": "OSMANLI", "f": d["f"], "t": d["t"], "ad": d.get("ad"), **k})
    else:
        ham = open(os.path.join(a.veri, "devletler_harita.js"), encoding="utf-8").read()
        par, ph, dh = (blok(ham, "DEVLET_PARCALAR"), blok(ham, "DEVLET_PARCA_HALKA"),
                       blok(ham, "DEVLET_HARITA"))
        del ham
        for s in dh:
            if a.devlet and s["id"] not in a.devlet:
                continue
            for p in s.get("dnm", []):
                k = tara_govde(govde(p.get("g"), par, ph), kara_h)
                if k:
                    sonuc.append({"devlet": s["id"], "ad_devlet": s.get("ad"),
                                  "f": p["f"], "t": p["t"], **k})
    os.makedirs(os.path.dirname(a.cikti) or ".", exist_ok=True)
    json.dump(sonuc, open(a.cikti, "w", encoding="utf-8"), ensure_ascii=False)
    kop = sum(1 for r in sonuc if r["kopuklar"])
    print("dönem gövdesi: %d · kopuk parçalı: %d · delikli: %d"
          % (len(sonuc), kop, sum(1 for r in sonuc if r["delikler"])))


if __name__ == "__main__":
    main()
