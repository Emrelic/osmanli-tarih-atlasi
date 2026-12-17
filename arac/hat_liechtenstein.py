# -*- coding: utf-8 -*-
"""Lihtenstayn'in modern sinir hatlari (AT-LI, CH-LI) - swisstopo swissBOUNDARIES3D'den.

Kullanim: py arac/hat_liechtenstein.py <LI.json> <CH.json> data/d_sinirlar_li.js
Girdi: https://api3.geo.admin.ch/rest/services/api/MapServer/
       ch.swisstopo.swissboundaries3d-land-flaeche.fill/{LI,CH}?returnGeometry=true&sr=4326&geometryFormat=geojson
LI halkasinin CH halkasiyla ortak kosesi CH-LI, kalani AT-LI siniridir (LI'nin baska komsusu yok).
"""
import json
import math
import sys

TOL_M = 10.0  # sadelestirme toleransi


def halkalar(yol):
    g = json.load(open(yol, encoding="utf-8"))["feature"]["geometry"]
    cok = [g["coordinates"]] if g["type"] == "Polygon" else g["coordinates"]
    return [h for p in cok for h in p]


def anahtar(p):
    return (round(p[0], 5), round(p[1], 5))


def metre(a, b):
    k = math.cos(math.radians((a[1] + b[1]) / 2))
    return math.hypot((b[0] - a[0]) * k, b[1] - a[1]) * 111195


def sadelestir(pts, tol):
    """Douglas-Peucker."""
    if len(pts) < 3:
        return pts
    k = math.cos(math.radians(pts[0][1]))
    ax, ay = pts[0][0] * k, pts[0][1]
    bx, by = pts[-1][0] * k, pts[-1][1]
    dx, dy = bx - ax, by - ay
    u2 = dx * dx + dy * dy
    en, yer = 0.0, 0
    for i in range(1, len(pts) - 1):
        x, y = pts[i][0] * k, pts[i][1]
        t = max(0.0, min(1.0, ((x - ax) * dx + (y - ay) * dy) / u2)) if u2 else 0.0
        d = math.hypot(x - ax - t * dx, y - ay - t * dy) * 111195
        if d > en:
            en, yer = d, i
    if en <= tol:
        return [pts[0], pts[-1]]
    return sadelestir(pts[:yer + 1], tol)[:-1] + sadelestir(pts[yer:], tol)


def icinde(x, y, h):
    ic = False
    for (x1, y1), (x2, y2) in zip(h, h[1:]):
        if (y1 > y) != (y2 > y) and x < (x2 - x1) * (y - y1) / (y2 - y1) + x1:
            ic = not ic
    return ic


li_yol, ch_yol, cikti = sys.argv[1:4]
li = max(halkalar(li_yol), key=len)
ch = {anahtar(p) for h in halkalar(ch_yol) for p in h}

# kenar kenar sinifla: iki ucu da CH'de olan kenar CH-LI
kenar = ["ch" if anahtar(a) in ch and anahtar(b) in ch else "at" for a, b in zip(li, li[1:])]
n = len(kenar)
basla = next(i for i in range(n) if kenar[i] != kenar[i - 1])
parcalar = []
for j in range(n):
    i = (basla + j) % n
    if not parcalar or parcalar[-1][0] != kenar[i]:
        parcalar.append((kenar[i], [li[i]]))
    parcalar[-1][1].append(li[i + 1])
assert len(parcalar) == 2, "beklenen 2 parca (AT, CH), bulunan %d" % len(parcalar)

BILGI = {
    "at": {
        "id": "d2000-li-at", "diger": "avusturya-ikinci-cumhuriyet", "f": "1945-04-27",
        "f_not": "f = Avusturya II. Cumhuriyet kunyesinin baslangici (komsu hatlarla ayni olcut); 1960 antlasmasi siniri TESPIT eder.",
        "dayanak": {"ad": "Liechtenstein-Avusturya Devlet Siniri Antlasmasi (Vaduz, 17 Mart 1960; yururluk 1 Ekim 1960)",
                    "tarih": "1960-10-01", "tur": "antlasma metni (LGBl. 1960/19, konsolide)",
                    "kaynak": "https://www.gesetze.li/konso/pdf/1960019000 - koordinat listesi (Anlage 1) yayimlanmamis, OKUNMADI"},
    },
    "ch": {
        "id": "d2000-li-ch", "diger": "isvicre", "f": "1949-08-15",
        "f_not": "f = 1948 sinir revizyonu antlasmasinin yururluk gunu (Rhein-Wuerznerhorn kesimi).",
        "dayanak": {"ad": "Isvicre-Liechtenstein Rhein-Wuerznerhorn kesimi sinir revizyonu antlasmasi (Bern, 23 Aralik 1948)",
                    "tarih": "1949-08-15", "tur": "antlasma metni (SR 0.132.514.1)",
                    "kaynak": "https://www.lexfind.ch/tolv/194598/de (SR 0.132.514.1, AS 1949 II 1061) - plan yayimlanmamis"},
    },
}

kayitlar = []
for tur, pts in parcalar:
    b = BILGI[tur]
    pts = [[round(x, 5), round(y, 5)] for x, y in sadelestir(pts, TOL_M)]
    # sol_taraf = liechtenstein: en uzun parcanin solundaki nokta LI icinde olmali
    a, c = max(zip(pts, pts[1:]), key=lambda s: metre(*s))
    dx, dy = c[0] - a[0], c[1] - a[1]
    u = math.hypot(dx, dy)
    if not icinde((a[0] + c[0]) / 2 - dy / u * 0.0002, (a[1] + c[1]) / 2 + dx / u * 0.0002, li):
        pts.reverse()
    km = round(sum(metre(p, q) for p, q in zip(pts, pts[1:])) / 1000, 1)
    kayitlar.append({
        "id": b["id"], "taraflar": ["liechtenstein", b["diger"]], "f": b["f"], "t": "2000-12-31",
        "kategori": "D", "sinif": "E",
        "sinif_not": "E: hat kesin; tanima kaniti tablosu (denetim/TANINMA-1923-0916.json) 2000'i kapsamaz",
        "sol_taraf": "liechtenstein", "hat": pts, "uzunluk_km": km,
        "geometri_kaynagi": "swisstopo swissBOUNDARIES3D (Kaynak: Federal Topografya Dairesi swisstopo; BUGUNKU resmi cizgi, 16.12.2026'da cekildi; %d m sadelestirme)" % TOL_M,
        "degisti": {"deger": None, "kaynak": None, "not": "Bugunku cizgi; 2000'den sonraki kucuk duzeltmeler (or. LI-AT 2025, LGBl. 2025/507, Egelsee) ayiklanmadi"},
        "tahdit": {"t": None, "not": "yerinde isaretleme tarihi ARASTIRILMADI"},
        "kesinlik_km": 0.1, "kesinlik_not": b["f_not"],
        "dayanak": [b["dayanak"]],
        "not": "post-it #221",
        "yasla_en_az_km2": 30,  # Lihtenstayn 160 km2; dogru yandaki boya 49 km2 olculdu
    })
    print(b["id"], len(pts), "kose", km, "km")

with open(cikti, "w", encoding="utf-8") as f:
    f.write("// data/d_sinirlar_li.js - Lihtenstayn modern sinir hatlari (post-it #221)\n")
    f.write("// Uretici: arac/hat_liechtenstein.py - ELLE DUZENLEME, yeniden uret.\n")
    f.write("// Geometri: (c) swisstopo (swissBOUNDARIES3D)\n\nwindow.D_SINIRLAR_LI = [\n")
    f.write(",\n".join(json.dumps(k, ensure_ascii=False, separators=(",", ":")) for k in kayitlar))
    f.write("\n];\n")
