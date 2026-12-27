# -*- coding: utf-8 -*-
"""KIYI HASSASİYETİ üreticisi (KIYI-1227) — data/kiyi/k_<i>_<j>.js

Koşu İSTEMEZ, motor dosyası değildir; js/kiyi.js okur. 30°×24° hücre başına iki şey üretir:
  su  : OSM kara çokgenlerinden deniz maskesi + büyük göller (Natural Earth, motorun kestiği küme)
  kay : havuzlardaki kıyı noktalarının DENİZE doğru kaydırması (dolgu gerçek kıyıya YETSİN;
        fazlasını maske örter). Anahtar = 1/1000°'ye yuvarlı koordinat.
Havuzlar değişince (koşu inişi) yeniden koşturulur; koşturulmazsa eşleşmeyen nokta kaymaz,
maske yine çalışır.

  <venv>/python arac/kiyi_uret.py <simplified_land_polygons.shp>    (shapely ≥2, numpy)

Kaynak: https://osmdata.openstreetmap.de/ simplified-land-polygons-complete-3857
        © OpenStreetMap katkıcıları, ODbL 1.0 — türev data/kiyi/*.js de ODbL'dir.
"""
import base64
import glob
import json
import os
import re
import struct
import sys
import time

import numpy as np
import shapely
from shapely.geometry import shape

KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
R, KM = 6378137.0, 111.32
IZGARA = 40075016.685578488 / 2 ** 19      # 76 m (ekvator); z8'de 0,25 px
SADE_M, ADA_KM2 = 330.0, 0.3               # ~1 px @z8 · bundan küçük ada maskede deniz
PAY_KM, TAVAN_KM = 0.5, 4.0                # kıyı ötesine pay · en çok kaydırma
HX, HY, Y0, Y1 = 30, 24, -60, 84
DOGAL_GOL = {"Lake Il'Men'", "Ozero Kubenskoye", "Mjøsa", "Kostroma Reservoir"}  # uret_petek ile aynı
t0 = time.time()


def de(*a):
    print("%5.0f sn " % (time.time() - t0), *a, flush=True)


def shp_oku(yol):
    b = open(yol, "rb").read()
    o, out = 100, []
    while o < len(b):
        n = struct.unpack(">i", b[o + 4:o + 8])[0] * 2
        r = b[o + 8:o + 8 + n]
        o += 8 + n
        if struct.unpack("<i", r[:4])[0] != 5:
            continue
        ps, nk = struct.unpack("<2i", r[36:44])
        pr = list(struct.unpack("<%di" % ps, r[44:44 + 4 * ps])) + [nk]
        xy = np.frombuffer(r, "<f8", 2 * nk, 44 + 4 * ps).reshape(-1, 2)
        h = [xy[pr[i]:pr[i + 1]] for i in range(ps)]
        out.append(shapely.Polygon(h[0], h[1:]))
    return np.array(out)


def derece(g):
    return shapely.transform(g, lambda c: np.column_stack(
        [np.degrees(c[:, 0] / R), np.degrees(np.arctan(np.sinh(c[:, 1] / R)))]))


def merk(g):
    return shapely.transform(g, lambda c: np.column_stack(
        [np.radians(c[:, 0]) * R, np.arcsinh(np.tan(np.radians(c[:, 1]))) * R]))


def poligonlar(g):
    p = shapely.get_parts(shapely.get_parts(np.atleast_1d(g)))
    return p[(shapely.get_type_id(p) == 3) & ~shapely.is_empty(p)]


def havuz_noktalari():
    """Bütün dilim dosyalarından tekil nokta ve kenarlar (1/1000° tam sayı anahtar) + halka dizileri."""
    nk, kn, dizi = [], [], []
    for yol in sorted(glob.glob(os.path.join(KOK, "data", "dilim", "*.js"))):
        m = re.search('b64:"([^"]*)"', open(yol, encoding="latin1").read())
        if not m:
            continue
        b = np.frombuffer(base64.b64decode(m.group(1)), np.uint8)
        son = np.flatnonzero(b < 128)
        bas = np.concatenate([[0], son[:-1] + 1])
        v = np.zeros(len(son), np.int64)
        for k in range(int((son - bas).max()) + 1):
            g = bas + k <= son
            v[g] |= (b[(bas + k)[g]].astype(np.int64) & 127) << (7 * k)
        v = np.where(v & 1, -((v + 1) >> 1), v >> 1)
        n = int(v[0])
        j = 1 + n
        if v[j] != n:
            raise SystemExit("dilim biçimi uyuşmuyor: " + yol)
        j += 1
        bol = 100 if os.path.basename(yol).startswith("dg_") else 1     # Ⓑ dolgu 5 hane
        dz = []
        for _ in range(n):
            c = int(v[j])
            xy = np.cumsum(v[j + 1:j + 1 + 2 * c].reshape(-1, 2), 0)
            j += 1 + 2 * c
            q = np.rint(xy / bol).astype(np.int64)
            kk = (q[:, 0] + 180000) * 180001 + q[:, 1] + 90000
            f = kk[1:] != kk[:-1]
            nk.append(kk)
            dz += [kk[np.concatenate([[True], f])], [-1]]           # -1 = halka sonu
            kn.append(np.column_stack([kk[1:][f], kk[:-1][f]]))
        dizi.append(np.concatenate(dz or [[-1]]).astype(np.int64))
        if len(nk) > 200000:
            nk = [np.unique(np.concatenate(nk))]
            kn = [np.unique(np.sort(np.concatenate(kn), 1), axis=0)]
    return np.unique(np.concatenate(nk)), np.unique(np.sort(np.concatenate(kn), 1), axis=0), dizi


def varint(sayilar):
    out = bytearray()
    for v in sayilar:
        z = (v << 1) if v >= 0 else ((-v) << 1) - 1
        while z > 127:
            out.append(z & 127 | 128)
            z >>= 7
        out.append(z)
    return base64.b64encode(bytes(out)).decode()


def main(shp):
    osm = shp_oku(shp)
    de("OSM", len(osm), "çokgen")
    cy = shapely.get_y(shapely.centroid(osm))
    km2 = shapely.area(osm) / 1e6 / np.cosh(cy / R) ** 2
    sade = poligonlar(shapely.make_valid(shapely.simplify(osm[km2 > ADA_KM2], SADE_M)))
    der = derece(osm)

    def ne(ad):
        return json.load(open(os.path.join(KOK, "veri-kaynak", ad), encoding="utf-8"))["features"]

    gol = []
    for f in ne("ne_10m_lakes.geojson"):
        g, p = shape(f["geometry"]).buffer(0), f["properties"]
        if g.area <= .001:                     # ~10 km²
            continue
        if (p.get("featurecla") == "Reservoir" and (p.get("name") or "") not in DOGAL_GOL
                and ((p.get("year") or -99) >= 1900 or p.get("dam_name"))):
            continue
        gol.append(g)
    golhep = shapely.union_all(gol)            # maskede: bütün doğal göller
    gol = shapely.union_all([g for g in gol if g.area > .02])      # motorun karadan kestiği göller
    # motorun kara maskesi (uret_petek.py: KARA_TOL 0.002 · göl 0.01)
    kara = shapely.union_all([shape(f["geometry"]).buffer(0) for f in ne("ne_10m_land.geojson")])
    kara = poligonlar(kara.simplify(.002).buffer(0).difference(gol.simplify(.01)).buffer(0))
    de("motor karası", len(kara), "çokgen")

    # ── kıyı noktaları: motor kıyısının üstünde duran havuz noktaları
    c = []
    for h in shapely.get_rings(kara):
        x = shapely.get_coordinates(h)
        c.append(np.stack([x[:-1], x[1:]], 1))
    kt = shapely.STRtree(shapely.linestrings(np.concatenate(c)))
    nk, kn, dizi = havuz_noktalari()
    tum = np.column_stack([nk // 180001 - 180000, nk % 180001 - 90000]) / 1000
    i = kt.query_nearest(shapely.points(tum), max_distance=.0014, all_matches=False)[0]
    ky = np.zeros(len(nk), bool)
    ky[i] = True
    e = np.searchsorted(nk, kn)
    e = (np.cumsum(ky) - 1)[e[ky[e].all(1)]]
    xy = tum[ky]
    m = np.hypot(*(xy[e[:, 0]] - xy[e[:, 1]]).T) < 3
    e = e[m]
    de("havuz", len(nk), "nokta · kıyıda", len(xy))

    # ── denize bakan yön (1° karolarla hızlı nokta-içinde)
    kutu = np.array([shapely.box(x, y, x + 1, y + 1) for x in range(-180, 180) for y in range(-60, 84)])
    q = shapely.STRtree(kara).query(kutu, predicate="intersects")
    kr = poligonlar(shapely.intersection(kutu[q[0]], kara[q[1]]))
    shapely.prepare(kr)
    krt = shapely.STRtree(kr)

    def icte(p):
        m = np.zeros(len(p), bool)
        m[krt.query(shapely.points(p), predicate="within")[0]] = True
        return m

    co = np.cos(np.radians(xy[:, 1]))

    def otele(yon, km):
        return xy + yon * np.column_stack([km / KM / co, np.full(len(co), km / KM)])

    V = np.zeros_like(xy)
    for r in (.4, .9, 2.):
        for a in np.arange(24) * np.pi / 12:
            u = np.array([np.cos(a), np.sin(a)])
            V += np.where(icte(otele(u, r)), -1, 1)[:, None] * u / r
    yon = V / np.maximum(np.hypot(*V.T), 1e-6)[:, None]
    de("yön")

    # ── gerekli derinlik: motor karasının DIŞINDA kalan gerçek kıyı örnekleri
    sp = shapely.get_coordinates(shapely.segmentize(
        np.concatenate([shapely.boundary(der), [shapely.boundary(gol)]]), .006))
    sp = sp[(sp[:, 1] > Y0) & (sp[:, 1] < Y1) & (np.abs(sp[:, 0]) < 179.99)]
    sp = sp[~icte(sp)]
    D = np.zeros(len(xy))
    for y in range(Y0, Y1, 4):
        f = np.array([np.cos(np.radians(y + 2)), 1]) * KM
        m = (sp[:, 1] >= y) & (sp[:, 1] < y + 4)
        ee = e[(xy[e[:, 0], 1] > y - .2) & (xy[e[:, 0], 1] < y + 4.2)]
        if not m.any() or not len(ee):
            continue
        T = shapely.STRtree(shapely.linestrings(np.stack([xy[ee[:, 0]] * f, xy[ee[:, 1]] * f], 1)))
        i, d = T.query_nearest(shapely.points(sp[m] * f), max_distance=TAVAN_KM, return_distance=True)
        for u in (0, 1):
            np.maximum.at(D, ee[i[1], u], d)
    D = np.minimum(D * 1.15 + PAY_KM, TAVAN_KM)
    # komşu kıyı noktaları benzer kaysın: ani yön/derinlik farkı halkayı katlar
    def yay(a, tur, enbuyuk=False):
        for _ in range(tur):
            t, n = a.copy(), np.ones(len(a))
            for u in (0, 1):
                np.add.at(t, e[:, u], a[e[:, 1 - u]])
                np.add.at(n, e[:, u], 1)
            t /= n if a.ndim == 1 else n[:, None]
            a = np.maximum(a * .8, t) if enbuyuk else t
        return a
    D = yay(D, 4, True)
    yon = yay(yon, 3)
    yon /= np.maximum(np.hypot(*yon.T), 1e-6)[:, None]
    sinir = np.full(len(D), 99.)
    for t in np.arange(8., .2, -.4):           # karşı kıyıya binme: yarı yolu geçme
        sinir[icte(otele(yon, t))] = t
    D = np.minimum(D, np.maximum(sinir * .5, .1))
    # ── kat açma: aynı halkada yakın iki kıyı kenarı kaydırılınca kesişmesin (dolguda kama çıkar)
    e = np.unique(np.sort(e, 1), axis=0)
    ek, cift = e[:, 0] * len(xy) + e[:, 1], []
    sira = np.where(ky, np.cumsum(ky) - 1, -1)
    for dz in dizi:
        i = np.clip(np.searchsorted(nk, dz), 0, len(nk) - 1)
        c = np.where(nk[i] == dz, sira[i], -1)
        no = np.cumsum(dz == -1)
        x = np.minimum(c[:-1], c[1:]) * len(xy) + np.maximum(c[:-1], c[1:])
        i = np.clip(np.searchsorted(ek, x), 0, len(ek) - 1)
        x = np.where((ek[i] == x) & (c[:-1] >= 0) & (c[1:] >= 0), i, -1)
        for h in range(2, 13):
            m = (x[:-h] >= 0) & (x[h:] >= 0) & (no[:-h - 1] == no[h:-1])
            cift.append(np.unique(x[:-h][m] * len(e) + x[h:][m]))
        if sum(map(len, cift)) > 2e7 + 2 * len(cift[0]):         # ara sıra tekilleştir
            cift = [np.unique(np.concatenate(cift))]
    cift = [np.unique(np.concatenate(cift))]
    q = np.stack([cift[0] // len(e), cift[0] % len(e)])
    A, B, C, E = e[q[0], 0], e[q[0], 1], e[q[1], 0], e[q[1], 1]
    m = (A != C) & (A != E) & (B != C) & (B != E)
    A, B, C, E = A[m], B[m], C[m], E[m]

    def kesisir(p):
        def s(u, v, w):
            return np.sign((p[v, 0] - p[u, 0]) * (p[w, 1] - p[u, 1]) - (p[v, 1] - p[u, 1]) * (p[w, 0] - p[u, 0]))
        return (s(A, B, C) != s(A, B, E)) & (s(C, E, A) != s(C, E, B))
    eski = kesisir(xy)
    for tur in range(16):
        m = kesisir(np.rint(otele(yon, D) * 1000)) & ~eski       # yazılacak yuvarlamayla
        if tur in (0, 5, 15):
            de("kat açma tur", tur, "·", len(A), "çift · yeni kesişen", int(m.sum()))
        if not m.any():
            break
        D[np.unique(np.concatenate([A[m], B[m], C[m], E[m]]))] *= .8 if tur < 11 else .4
    de("kaydırma medyan %.2f km · 0,35 km altı %%%.1f" % (np.median(D), 100 * (D < .35).mean()))
    kay = np.rint((otele(yon, D) - xy) * 1000).astype(int)              # birim 0,001°

    # ── hücreler
    dizin = os.path.join(KOK, "data", "kiyi")
    os.makedirs(dizin, exist_ok=True)
    for f in glob.glob(os.path.join(dizin, "k_*.js")):
        os.remove(f)
    golm = poligonlar(shapely.make_valid(merk(golhep)))
    st, gt = shapely.STRtree(sade), shapely.STRtree(golm)
    boy, p0 = {}, np.rint(xy * 1000).astype(int)
    for i, x in enumerate(range(-180, 180, HX)):
        for j, y in enumerate(range(Y0, Y1, HY)):
            k = merk(shapely.box(x, y, x + HX, y + HY))
            shapely.prepare(k)
            ks = shapely.intersection(sade[st.query(k, predicate="intersects")], k)
            su = k.difference(shapely.union_all(ks)) if len(ks) else k
            gs = shapely.intersection(golm[gt.query(k, predicate="intersects")], k)
            a, n = [0], 0
            for p in list(poligonlar(su)) + (list(poligonlar(gs)) if len(gs) else []):
                hs = []
                for h in shapely.get_rings(p):
                    q = np.rint(shapely.get_coordinates(h) / IZGARA).astype(int)
                    q = q[np.concatenate([[True], (np.diff(q, axis=0) != 0).any(1)])]
                    if len(q) >= 4:
                        hs.append(q)
                    elif not hs:
                        break                  # dış halka ızgarada yok oldu
                if not hs:
                    continue
                n += 1
                a.append(len(hs))
                for q in hs:
                    a.append(len(q))
                    a += np.diff(q, axis=0, prepend=[[0, 0]]).ravel().tolist()
            a[0] = n
            m = ((xy[:, 0] >= x) & (xy[:, 0] < x + HX) & (xy[:, 1] >= y) & (xy[:, 1] < y + HY)
                 )                        # sıfır kaydırma da yazılır: js kıyı kenarını tanısın
            o = np.lexsort((p0[m, 0], p0[m, 1] // 50))
            d = np.diff(p0[m][o], axis=0, prepend=[[0, 0]])
            t = [int(m.sum())] + np.column_stack([d, kay[m][o]]).ravel().tolist()
            ad = "k_%d_%d" % (i, j)
            kx = np.rint(np.array(shapely.bounds(k)) / IZGARA).astype(int).tolist()
            s = ('// ÜRETİLMİŞ — arac/kiyi_uret.py · kıyı: © OpenStreetMap katkıcıları (ODbL 1.0) · göl: Natural Earth\n'
                 '(window.__KIYI=window.__KIYI||{})["%s"]={kutu:%s,su:"%s",kay:"%s"};\n'
                 % (ad, json.dumps(kx, separators=(",", ":")), varint(a), varint(t)))
            with open(os.path.join(dizin, ad + ".js"), "w", encoding="utf-8") as c:
                c.write(s)
            boy[ad] = len(s) // 1024
    de(len(boy), "hücre ·", sum(boy.values()), "KB · en büyük", sorted((v, k) for k, v in boy.items())[-5:])


if __name__ == "__main__":
    main(sys.argv[1])
