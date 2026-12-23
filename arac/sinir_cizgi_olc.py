# -*- coding: utf-8 -*-
"""SINIR CIZGISI OLCUMU (modelsiz, SALT OKUR): bir gunde atlas ulke govdesi <-> CShapes 2.0 poligonu.

LISANS: CShapes 2.0 (Schvitz vd. 2022, JCR; CC BY-NC-SA 4.0) yalniz KARSILASTIRMA icin okunur; ciktiya geometri
girmez (yalniz sayilar). Dosya repoya girmez (~/Documents/atlas-kaynaklar/cshapes2/CShapes-2.0.geojson).

Kullanim:
  python3 -I arac/sinir_cizgi_olc.py --cs <CShapes.geojson> --veri <data klasoru (coz-c acilmis)> \
      --ulke <atlas_id>[+<id2>...]:<gwcode>:<YYYY-MM-DD> [...] [--kiyi <ne_10m_land.geojson>]
Atlas govdesi: devletler_harita.js DEVLET_HARITA[id].dnm (f<=gun<t); id 'osmanli' ise donemler.js DONEMLER (o alani).
Olculer (esdikdortgen km, ~%1-2 hata):
  alan_orani = atlas/CShapes ; IoU = |A^C|/|AuC| ; ort/p95 sapma = atlas sinir cizgisi ornekleri -> CShapes
  sinirina uzaklik (km). KIYI-ARINMIS IoU: iki poligon da ne_10m_land ile kesilir => kiyi genellemesi / petek kiyisi
  farki IoU'dan cikar, kara sinir uyumu kalir.
Sinif (kiyi-arinmis IoU): UYUMLU >=0.95 ; KISMI 0.85-0.95 ; UYUMSUZ <0.85.
Neden ayirma (olcu sonrasi, fark parcalari uzerinde): atlas_fazla/atlas_eksik km2 yonu verir; parca bir yerlesim
petegi buyuklugundeyse ve atlasta o dilimde baska devlet donemi varsa VERI (donem/sahip); sinirin petek kenarina
oturmasi (sapma ~ petek yaricapi, sahip dogru) PETEK; CShapes'te <=10 km serit, kiyi/nehir ya da gwcode<->atlas id
eslesme sorunu ARAC. Bu betik sayilari yazar; nedeni elle/ikinci adimla etiketlenir.
"""
import sys, os, json, math, datetime, argparse
from shapely.geometry import shape
from shapely.ops import unary_union
from shapely import make_valid

KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(KOK, "arac"))
import esklav_tara as E


def iso(s):
    try:
        return datetime.date.fromisoformat(s)
    except Exception:
        return None


def km2(g):
    c = g.centroid
    return g.area * 111.320 * math.cos(math.radians(c.y)) * 110.574


def atlas_govde(veri, idler, gun):
    ham = open(os.path.join(veri, "devletler_harita.js"), encoding="utf-8").read()
    par, ph, dh = E.blok(ham, "DEVLET_PARCALAR"), E.blok(ham, "DEVLET_PARCA_HALKA"), E.blok(ham, "DEVLET_HARITA")
    del ham
    polys, bulunan = [], []
    for s in dh:
        if s["id"] in idler:
            for p in s.get("dnm", []):
                f, t = iso(p["f"]), iso(p["t"])
                if f and t and f <= gun < t:
                    polys += E.govde(p.get("g"), par, ph)
                    bulunan.append(s["id"])
    if "osmanli" in idler:
        ho = open(os.path.join(veri, "donemler.js"), encoding="utf-8").read()
        p2, h2, dn = E.blok(ho, "PARCALAR"), E.blok(ho, "PARCA_HALKA"), E.blok(ho, "DONEMLER")
        del ho
        for d in dn:
            f, t = iso(d["f"]), iso(d["t"])
            if f and t and f <= gun < t:
                polys += E.govde(d.get("o"), p2, h2)
                bulunan.append("osmanli")
    return (unary_union(polys) if polys else None), sorted(set(bulunan))


def cshapes(d, gw, gun):
    D = datetime.date
    for f in d["features"]:
        p = f["properties"]
        if p["gwcode"] != gw:
            continue
        a = D(p["gwsyear"], p["gwsmonth"], p["gwsday"])
        b = D(p["gweyear"], p["gwemonth"], p["gweday"])
        if a <= gun <= b:
            return make_valid(shape(f["geometry"])), p["cntry_name"]
    return None, None


def sapma(a_hat, c_hat, n=400):
    if a_hat.is_empty or c_hat.is_empty:
        return (None,) * 3
    L, ds = a_hat.length, []
    for i in range(n):
        pt = a_hat.interpolate(L * i / n)
        ds.append(c_hat.distance(pt) * 111.0 * max(0.2, math.cos(math.radians(pt.y))))
    ds.sort()
    return sum(ds) / len(ds), ds[int(0.95 * (len(ds) - 1))], ds[-1]


def sinif(iou):
    return "UYUMLU" if iou >= 0.95 else ("KISMI" if iou >= 0.85 else "UYUMSUZ")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--cs", required=True)
    ap.add_argument("--veri", default="data")
    ap.add_argument("--kiyi", default=None, help="ne_10m_land.geojson: kiyi arindirma")
    ap.add_argument("--ulke", action="append", required=True)
    a = ap.parse_args()
    kara = None
    if a.kiyi:
        kd = json.load(open(a.kiyi, encoding="utf-8"))
        kara = unary_union([make_valid(shape(f["geometry"])) for f in kd["features"]])
    cs = json.load(open(a.cs, encoding="utf-8"))
    print("ulke\tgun\tCS_ad\tatlas_km2\tcs_km2\talan_orani\tIoU_ham\tIoU_kiyi_arinmis\tsinif\tort_km\tp95_km\tatlas_fazla_km2\tatlas_eksik_km2\tatlas_donem")
    for u in a.ulke:
        ids, gw, g = u.split(":")
        gun, gw = datetime.date.fromisoformat(g), int(gw)
        A, bul = atlas_govde(a.veri, set(ids.split("+")), gun)
        C, ad = cshapes(cs, gw, gun)
        if A is None or C is None or A.is_empty or C.is_empty:
            print("%s\t%s\t%s\t-\t-\t-\t-\t-\tOLCULEMEDI\t-\t-\t-\t-\tatlas=%s cshapes=%s" % (ids, g, ad, bul or "yok", "var" if C is not None else "yok"))
            continue
        A, C = make_valid(A), make_valid(C)
        iou = A.intersection(C).area / A.union(C).area
        A2, C2 = (A.intersection(kara), C.intersection(kara)) if kara is not None else (A, C)
        i2 = A2.intersection(C2).area / A2.union(C2).area
        s = sapma(A2.boundary, C2.boundary)
        print("%s\t%s\t%s\t%.0f\t%.0f\t%.3f\t%.3f\t%.3f\t%s\t%.1f\t%.1f\t%.0f\t%.0f\t%s" % (
            ids, g, ad, km2(A), km2(C), km2(A) / km2(C), iou, i2, sinif(i2), s[0], s[1],
            km2(A2.difference(C2)), km2(C2.difference(A2)), ",".join(bul)))


if __name__ == "__main__":
    main()
