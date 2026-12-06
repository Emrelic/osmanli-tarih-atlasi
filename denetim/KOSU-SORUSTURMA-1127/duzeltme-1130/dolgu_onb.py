# -*- coding: utf-8 -*-
"""Önbellek sınaması: S1-S4 + yoğun rastgele 6 tohum, her kesit iki kez (soğuk süreçte bir kez yazılır,
ikinci çağrı diskten/ezberden). Çıktı: parçaların WKB özeti. Aynı süreçte ikinci çağrı ile ayrı süreçte
okuma bayt bayt aynı olmalı. Kullanım: MOTOR_ONBELLEK_DIZIN=<boş dizin> py -I dolgu_onb.py <dolgu dizini> <çıktı>"""
import hashlib, os, sys, random
cikti = sys.argv[2]
sys.argv = [sys.argv[0], sys.argv[1]]
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "dolgu_dene.py"), encoding="utf-8").read())
U = unary_union


def oz(ps):
    h = hashlib.sha256()
    for p in ps:
        h.update(p["kim"].encode() + p["cins"].encode() + shapely.to_wkb(p["g"], output_dimension=2))
    return h.hexdigest()[:16]


A = U([box(27.9, 38.9, 28.0, 41.1), box(28.0, 38.9, 31.5, 39.0), box(28.0, 41.0, 29.6, 41.1), box(30.4, 41.0, 31.5, 41.1)])
B = U([box(32.0, 39.4, 32.1, 40.6), box(28.5, 39.4, 32.0, 39.5), box(28.5, 40.5, 29.6, 40.6), box(30.4, 40.5, 32.0, 40.6)])
C = U([box(29.7, 42.0, 30.3, 42.1), box(29.7, 39.7, 29.8, 42.0), box(30.2, 39.7, 30.3, 42.0)])
A4 = box(23, 33, 37, 47).difference(box(26, 36, 34, 44))
Cb = U([box(29, 39, 31, 39.003), box(29, 40.997, 31, 41), box(29, 39, 29.003, 41)])
dv_a = Polygon([(30.0 + (0.009 if i % 2 else 0.0), 37.0 + i * 0.02) for i in range(351)] + [(35, 44), (35, 37)])
vakalar = [
    ([("a", A), ("b", B), ("c", C)], izgara([(27.95, 40), (32.05, 40), (30, 42.05)], ["a", "b", "c"]), None),
    ([("a", A), ("b", B), ("c", C)], None, {"a": dv_a}),                         # ızgarasız yol
    ([("a", A4), ("b", Cb)], izgara([(30.5, 40), (20.5, 40)], ["a", "b"]), None),
]
sat = []
for n, (g, iz, dv) in enumerate(vakalar):
    p1, _ = kos(g, iz, dv)
    p2, _ = kos(g, iz, dv)
    sat.append("vaka %d: %s %s %s" % (n, oz(p1), oz(p2), "AYNI" if oz(p1) == oz(p2) else "FARKLI"))
# devlet katmanı: uzak bir gövde eklenince kesit anahtarı değişir, a/b/c'nin devlet anahtarı DEĞİŞMEMELİ
Z = U([box(50, 50, 50.1, 52), box(50, 50, 52, 50.1), box(50, 51.9, 52, 52)])
iz0 = izgara([(27.95, 40), (32.05, 40), (30, 42.05), (50.05, 51)], ["a", "b", "c", "z"], x0=20.0, y0=30.0, nx=700, ny=500)
iz0["devlet_oz"] = {"a": "x", "b": "x", "c": "x"}
h0 = dict(dolgu.ILERLEME)
pz, _ = kos([("a", A), ("b", B), ("c", C), ("z", Z)], iz0, None)
dh = {k: dolgu.ILERLEME[k] - h0[k] for k in h0}
sat.append("vaka 3 (uzak gövde eklendi): a/b/c %s · devlet hesap %d · bellek %d · disk %d" % (
    oz([p for p in pz if p["kim"] != "z"]), dh["devlet_hesap"], dh["devlet_bellek"], dh["devlet_disk"]))
print("\n".join(sat))
print("ILERLEME", dolgu.ILERLEME)
open(cikti, "w").write("\n".join(s.split()[2] for s in sat) + "\n")
