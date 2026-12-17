# -*- coding: utf-8 -*-
"""Boyalı toprağın içinde kalan boyasız delikleri listeler (post-it #255).

    py arac/delik_olc.py [YYYY-MM-DD ...]     (varsayılan 2000-01-01)

data/devletler_harita.js ister (yoksa: py arac/kodla.py coz-c data data/devletler_harita.js).
Yalnız RAPOR: kapı değildir. Göller de delik görünebilir; her satır haritada bakılarak okunur.
ÖLÇMEDİĞİ: kıyıya ya da harita kenarına açılan boşluk (çevresi kapalı olmayan) listeye girmez.
"""
import json
import math
import os
import sys

from shapely import make_valid
from shapely.geometry import Polygon
from shapely.ops import unary_union

sys.stdout.reconfigure(encoding="utf-8")
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import girdi  # noqa: E402

ALT_KM2, UST_KM2 = 300.0, 50000.0


def oku(t, ad):
    i = t.index("=", t.index("window." + ad)) + 1
    while t[i] in " \n\r":
        i += 1
    return json.JSONDecoder().raw_decode(t, i)[0]


def main(gunler):
    yol = os.path.join(girdi.KOK, "data", "devletler_harita.js")
    if not os.path.exists(yol):
        print("ÖLÇÜLEMEDİ: data/devletler_harita.js yok")
        return 2
    with open(yol, encoding="utf-8") as f:
        t = f.read()
    P, H, D = (oku(t, a) for a in ("DEVLET_PARCALAR", "DEVLET_PARCA_HALKA", "DEVLET_HARITA"))
    Y = girdi.yukle(sessiz=True)
    Y = Y[0] if isinstance(Y, tuple) else Y
    for gun in gunler:
        parca = set()
        for d in D:
            for dn in d["dnm"]:
                if dn["f"] <= gun < dn["t"]:
                    parca.update(dn["g"])
        govde = unary_union([make_valid(Polygon(P[H[p][0]], [P[h] for h in H[p][1:]])) for p in parca])
        delikler = []
        for g in getattr(govde, "geoms", [govde]):
            for ic in getattr(g, "interiors", []):
                q = Polygon(ic)
                c = q.representative_point()
                km2 = q.area * 111.32 ** 2 * math.cos(math.radians(c.y))
                if ALT_KM2 <= km2 <= UST_KM2:
                    delikler.append((km2, c.y, c.x))
        print(f"== {gun}: {len(delikler)} delik ({ALT_KM2:.0f}-{UST_KM2:.0f} km²)")
        for km2, lat, lon in sorted(delikler, reverse=True):
            yakin = min((girdi.km(lat, lon, y["lat"], y["lon"]), y["ad"]) for y in Y if y.get("s"))
            print(f"  {km2:8.0f} km²  {lat:7.2f} {lon:8.2f}  en yakın sahipli nokta: {yakin[1]} {yakin[0]:.0f} km")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:] or ["2000-01-01"]))
