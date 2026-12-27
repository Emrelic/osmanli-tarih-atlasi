"""data/buyuk_goller.js üretir: boyanın üstüne su renginde çizilen büyük doğal göller (post-it #469).

Kaynak: veri-kaynak/ne_10m_lakes.geojson (Natural Earth 10m, kamu malı).
Baraj gölleri alınmaz: geçmiş tarihlerde görünmemeleri gerekir. Motoru etkilemez.
"""
import io
import json
import math
import os
import sys

KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ESIK_KM2 = 1000
# Sonradan insan eliyle oluşan ama Natural Earth'te 'Reservoir' sayılmayanlar
DISLA = {"Lake Razazah", "Sarygamysh Köli"}


def halka_alani(halka):
    """Yaklaşık km² (enlem düzeltmeli düzlem alanı; eşik için yeter)."""
    orta = sum(p[1] for p in halka) / len(halka)
    kx = 111.32 * math.cos(math.radians(orta))
    ky = 110.57
    a = 0.0
    for (x1, y1), (x2, y2) in zip(halka, halka[1:]):
        a += x1 * kx * y2 * ky - x2 * kx * y1 * ky
    return abs(a) / 2


def yuvarla(halka):
    cikan = []
    for x, y in (p[:2] for p in halka):
        q = [round(x, 3), round(y, 3)]
        if not cikan or cikan[-1] != q:
            cikan.append(q)
    return cikan


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    with io.open(os.path.join(KOK, "veri-kaynak", "ne_10m_lakes.geojson"), encoding="utf-8") as f:
        kaynak = json.load(f)
    cikan = []
    for o in kaynak["features"]:
        p, g = o["properties"], o["geometry"]
        if "reservoir" in str(p.get("featurecla", "")).lower() or p.get("name") in DISLA or g is None:
            continue
        cokgenler = [g["coordinates"]] if g["type"] == "Polygon" else g["coordinates"]
        alan = sum(halka_alani(c[0]) for c in cokgenler)
        if alan < ESIK_KM2:
            continue
        cikan.append({"type": "Feature", "properties": {"ad": p.get("name") or ""},
                      "geometry": {"type": "MultiPolygon",
                                   "coordinates": [[yuvarla(h) for h in c] for c in cokgenler]}})
    govde = json.dumps({"type": "FeatureCollection", "features": cikan},
                       ensure_ascii=False, separators=(",", ":"))
    with io.open(os.path.join(KOK, "data", "buyuk_goller.js"), "w", encoding="utf-8", newline="\n") as f:
        f.write("// ÜRETİLMİŞ: py arac/uret_buyuk_goller.py — ELLE DÜZENLEME.\n"
                "window.BUYUK_GOLLER = %s;\n" % govde)
    print(len(cikan), "göl:", ", ".join(sorted(o["properties"]["ad"] for o in cikan)))


if __name__ == "__main__":
    main()
