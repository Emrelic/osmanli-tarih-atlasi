# -*- coding: utf-8 -*-
"""Post-it #404-#411 (grup asya-2000): 2000'de eksik Orta/Dogu Asya sinir hatlarini ekler.

Kullanim: python3 arac/harita2000_asya_1226.py <CShapes-2.0.geojson>
data/d_sinirlar_2000.js'e EKLER (var olan kayitlara dokunmaz; ayni id varsa yazmaz).
Geometri: Natural Earth 10m admin-0 ortak siniri (kamu mali). CShapes yalniz OLCUM.
Olcum yer mesafesiyle (enlem olcekli). harita2000_pilot.py'nin 5 km esigini mn-cn (5,6),
uz-kz (5,3), kg-tj (6,4) asiyor: hat yine yazilir, kesinlik_km olculen degere BEYAN edilir
(hatsiz hal yuzlerce km petek siniri gosteriyor). kg-uz (p95 27 km, enklavlar) YAZILMAZ.
"""
import io
import json
import math
import os
import sys

from shapely import make_valid
from shapely.geometry import LineString, Point, shape
from shapely.ops import linemerge, transform

KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
HEDEF = os.path.join(KOK, "data", "d_sinirlar_2000.js")
GUN = "2000-06-15"

# id, NE A, NE B, CShapes A, CShapes B, atlas A, atlas B, f
CIFT = [
    ("mn-cn", "Mongolia", "China", "Mongolia", "China",
     "mogolistan-halk-cumhuriyeti", "cin-halk-cumhuriyeti", "1962-12-26"),
    ("uz-kz", "Uzbekistan", "Kazakhstan", "Uzbekistan", "Kazakhstan",
     "ozbekistan", "kazakistan", "1991-12-16"),
    ("kg-tj", "Kyrgyzstan", "Tajikistan", "Kyrgyz Republic", "Tajikistan",
     "kirgizistan", "tacikistan", "1991-09-09"),
    ("kp-cn", "North Korea", "China", "Korea, People's Republic of", "China",
     "kuzey-kore", "cin-halk-cumhuriyeti", "1949-10-01"),
]


def gun_iso(s):
    return "-".join(str(s)[:10].split(".")[::-1])


def parcalar(g):
    if g.geom_type == "LineString":
        return [g]
    out = []
    for x in getattr(g, "geoms", []):
        out += parcalar(x)
    return out


def main(cs_yol):
    ne = json.load(open(os.path.join(KOK, "veri-kaynak", "ne_10m_admin_0_countries.geojson"), encoding="utf-8"))
    NE = {f["properties"].get("ADMIN"): make_valid(shape(f["geometry"])) for f in ne["features"]}
    cs = json.load(open(cs_yol, encoding="utf-8"))
    CS = {}
    for f in cs["features"]:
        p = f["properties"]
        if gun_iso(p["gwsdate"]) <= GUN <= gun_iso(p["gwedate"]):
            CS[p["cntry_name"]] = make_valid(shape(f["geometry"]))

    with io.open(HEDEF, encoding="utf-8") as fh:
        metin = fh.read()
    yeni = []
    for idson, na, nb, ca, cb, ta, tb, f0 in CIFT:
        A, B = NE[na], NE[nb]
        ham = parcalar(A.boundary.intersection(B.boundary))
        m = linemerge(ham) if len(ham) > 1 else ham[0]
        ps = [p for p in parcalar(m) if p.length > 0.3]
        lat = sum(p.centroid.y for p in ps) / len(ps)
        kx, ky = 111.32 * math.cos(math.radians(lat)), 110.57

        def km(g, kx=kx, ky=ky):
            return transform(lambda x, y, z=None: ([v * kx for v in x], [v * ky for v in y]), g)

        ort = km(CS[ca]).boundary.intersection(km(CS[cb]).buffer(2))
        ds, hat_km = [], []
        for p in ps:
            L = km(p)
            hat_km.append(L)
            n = max(2, int(L.length / 2))
            ds += [L.interpolate(i / n, normalized=True).distance(ort) for i in range(n)]
        ds.sort()
        p95 = ds[int(0.95 * (len(ds) - 1))]
        tampon = hat_km[0].buffer(5)
        for L in hat_km[1:]:
            tampon = tampon.union(L.buffer(5))
        kapsama = ort.intersection(tampon).length / ort.length
        kesin = max(5, int(math.ceil(p95)))
        print(idson, "p95 %.1f km, kapsama %.3f, parca %d, kesinlik %d" % (p95, kapsama, len(ps), kesin))
        for i, p in enumerate(ps, 1):
            kid = "d2000-%s%s" % (idson, "" if len(ps) == 1 else "-%d" % i)
            if '"%s"' % kid in metin:
                continue
            pts = [(round(x, 4), round(y, 4)) for x, y in p.simplify(0.002).coords]
            (x0, y0), (x1, y1) = pts[0], pts[1]
            dx, dy = x1 - x0, y1 - y0
            n = (dx * dx + dy * dy) ** 0.5 or 1
            if not A.contains(Point((x0 + x1) / 2 - dy / n * 0.02, (y0 + y1) / 2 + dx / n * 0.02)):
                pts.reverse()
            yeni.append({
                "id": kid, "taraflar": [ta, tb], "f": f0, "t": "2000-12-31", "kategori": "D", "sinif": "E",
                "sinif_not": "E: hat kesin, ancak tanima kaniti tablosu (denetim/TANINMA-1923-0916.json) 2000'i kapsamaz; F icin kanit gerekir",
                "sol_taraf": ta, "hat": [list(q) for q in pts], "uzunluk_km": round(km(p).length, 1),
                "geometri_kaynagi": "Natural Earth 10m admin-0 ortak siniri (kamu mali; BUGUNKU cizgi) - 2000-06-15 CShapes 2.0 ortak siniriyla OLCULDU (hat p95 %.1f km, CShapes kapsama %%%d)" % (p95, round(kapsama * 100)),
                "degisti": {"deger": False, "kaynak": "CShapes 2.0 (Schvitz vd. 2022, JCR) 2000-06-15 kesiti ile olcum", "not": "NE cizgisi ile CShapes 2000 ortak siniri %.1f km (p95) icinde; degisim OLCULMEDI ayrica" % p95},
                "tahdit": {"t": None, "not": "yerinde isaretleme tarihi bu turda ARASTIRILMADI"},
                "kesinlik_km": kesin, "kesinlik_not": "BEYANLI YAKLASIKLIK: CShapes'e gore p95 %.1f km; NE 10m ince olcek (~1:10M)" % p95,
                "dayanak": [{"ad": "%s-%s siniri (antlasma metni OKUNMADI)" % (na, nb), "tarih": f0, "tur": "antlasma KAYDI (metin OKUNMADI)", "kaynak": "bu turda dogrulanmadi - BORC-DEFTERI. f (hat baslangici) = kunye ortak baslangici (mn-cn: pilot betigindeki 1962 antlasma kaydi); gun teyitsiz"}],
                "not": "post-it #404-#411 (26 Aralik 2026). Hat 2000 gunune gore; enklav/ihtilafli kesimler ayrica incelenmedi.",
            })

    if yeni:
        kuyruk = "\n];"
        son = metin.rindex(kuyruk)
        ek = "".join(",\n" + json.dumps(k, ensure_ascii=False, separators=(",", ":")) for k in yeni)
        with io.open(HEDEF, "w", encoding="utf-8", newline="\n") as fh:
            fh.write(metin[:son] + ek + metin[son:])
    print("eklenen:", [k["id"] for k in yeni])


if __name__ == "__main__":
    main(sys.argv[1])
