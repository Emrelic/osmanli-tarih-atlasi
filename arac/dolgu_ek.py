"""dolgu_ek — kapanış dolgusuna üç EK adım (MOTOR-TASARIM-1218 §M5b/M5c/M5d).

`dolgu.py::_ek_uygula` çağırır:  uygula(parcalar, govdeler, kara, kara_hazir, rapor, ...)
Sıra: ara paylaşım (M5b) -> geniş girinti (M5c) -> eksklav yol koridoru (M5d).

Bu modül `dolgu.py`yi İÇE AKTARMAZ (kendi küçük yardımcıları var) — sınav bağımsız koşar.
Mevcut `parcalar`a DOKUNMAZ; yalnız yeni parça ekler ve listeyi döndürür. Üç bayrak kapalıysa (ya da
kara/kara_hazir yoksa) AYNI liste nesnesi aynen döner. Hata olursa istisna fırlar; çağıran yakalar.

Ortak son işlem (`_ekle`): ∩ kara − gövdeler − mevcut parçalar − duvar[kim] -> simplify(sade_tol)
-> gövde/mevcut/duvar bir kez daha çıkar -> esik_km2 altı atılır. Yeni parçalar mevcutlara ve
birbirine binmez (çıkarma sıralıdır).

Tasarımdan sapmalar (gerekçeli):
 * M5b "temas" gövdeye VE o devletin mevcut dolgusuna bakar (dolguyla çevrili boşluk da o devletle komşudur).
 * M5c ağız tamponu ağız uzunluğu kadardır (`_koridor_kirp` ile aynı) — ağzı W olan cebin derinliği W'yi
   aşmıyorsa tamamen boş kalır; bu tasarımın kendi sonucudur.
 * M5d koridor genişliği 24 sa sürtünmeli (≈121 km) DEĞİL: yol hücresinin 1 hücre (~5 km) tamponu,
   yalnız sahipsiz hücre. Sürtünme dizisi bu modüle verilmediği için düz bedel (hücre km'si); yol tavanı
   ufuk_km (403 km ≈ 80 sa). Geniş şerit, sahipsiz toprağı kanıtsız büyük iddia ederdi (yanlış renk
   boşluktan kötüdür); dar şerit yalnız bağlantıyı kurar.
"""
import heapq
import math

import numpy as np
from shapely import STRtree
from shapely.geometry import MultiPolygon, Polygon, box
from shapely.ops import linemerge, unary_union

_IZGARASIZ = (-180.0, -90.0, 0.05)      # dolgu.py ile aynı kurallı küresel ızgara
TEMAS_KM = 2.0
MAX_HUCRE = 14_000_000                  # pencere hücre tavanı (bellek ~< 0.6 GB)
LOG_TAVAN = 50
YOL_BIN = 0.6


# ── küçük yardımcılar ───────────────────────────────────────────────────────
def _kmd(lat):
    return 111.32 * max(0.15, math.cos(math.radians(lat)))


def _km2(g):
    if g is None or g.is_empty:
        return 0.0
    return abs(g.area) * 111.32 * _kmd(g.centroid.y)


def _parcalar(g):
    if g is None or g.is_empty:
        return []
    if isinstance(g, Polygon):
        return [g]
    return [p for p in getattr(g, "geoms", []) if isinstance(p, Polygon) and not p.is_empty]


def _temiz(g):
    if g is None or g.is_empty:
        return Polygon()
    if not g.is_valid:
        g = g.buffer(0)
    return g


def _kutu_gen(b, km):
    lat = max(abs(b[1]), abs(b[3]))
    dy = km / 111.32
    dx = km / _kmd(min(lat, 80.0))
    return (b[0] - dx, b[1] - dy, b[2] + dx, b[3] + dy)


def _cizgi_km(g):
    """Çizgi uzunluğu (km), enlem düzeltmeli."""
    t = 0.0
    for c in getattr(g, "geoms", [g]):
        xy = list(c.coords)
        for (x1, y1), (x2, y2) in zip(xy, xy[1:]):
            t += math.hypot((x2 - x1) * _kmd((y1 + y2) / 2), (y2 - y1) * 111.32)
    return t


def _say(rapor, k, v):
    rapor[k] = rapor.get(k, 0) + v


def _log(rapor, s):
    L = rapor.setdefault("ek_log", [])
    if len(L) < LOG_TAVAN:
        L.append(s)


class _Bag(object):
    """Gövde ve parça listeleri + yerel birleşim (global birleşim yok)."""

    def __init__(self, govdeler, parcalar):
        self.gov = []
        for e in govdeler:
            g = e[1]
            if g is not None and not g.is_empty:
                self.gov.append((e[0], g, g.bounds))
        self.par = [(p["kim"], p["g"], p["g"].bounds) for p in parcalar
                    if p.get("g") is not None and not p["g"].is_empty]

    def yerel(self, liste, b, kim=None, haric=None):
        out = []
        for k, g, gb in liste:
            if kim is not None and k != kim:
                continue
            if haric is not None and k == haric:
                continue
            if gb[2] < b[0] or gb[0] > b[2] or gb[3] < b[1] or gb[1] > b[3]:
                continue
            out.append(g)
        return unary_union(out) if out else Polygon()

    def hepsi(self, b, haric=None):
        return unary_union([x for x in (self.yerel(self.gov, b, haric=haric),
                                        self.yerel(self.par, b, haric=haric)) if not x.is_empty] or [Polygon()])

    def kim_gov(self, kim, b):
        return self.yerel(self.gov, b, kim=kim)

    def kim_sahip(self, kim, b):
        x = [g for g in (self.yerel(self.gov, b, kim=kim), self.yerel(self.par, b, kim=kim)) if not g.is_empty]
        return unary_union(x) if x else Polygon()


class _Ort(object):
    def __init__(self, bag, kara_hazir, rapor, izgara, duvar, engel, ufuk_km, esik_km2, sade_tol, yeni):
        self.bag, self.kh, self.rapor = bag, kara_hazir, rapor
        self.izg, self.duvar, self.engel = izgara, duvar or {}, engel
        self.ufuk, self.esik, self.sade = ufuk_km, esik_km2, sade_tol
        self.yeni = yeni


# ── ızgara ──────────────────────────────────────────────────────────────────
class _Pen(object):
    """Küresel ızgaraya hizalı yerel pencere. rasterio yönü: satır 0 KUZEY."""

    def __init__(self, b, izg, pay=1):
        x0, y0, ad = (izg["x0"], izg["y0"], izg["adim"]) if izg else _IZGARASIZ
        self.ad = ad
        self.i0 = int(math.floor((b[0] - x0) / ad)) - pay
        i1 = int(math.ceil((b[2] - x0) / ad)) + pay
        self.b0 = int(math.floor((b[1] - y0) / ad)) - pay
        b1 = int(math.ceil((b[3] - y0) / ad)) + pay
        self.nx, self.ny = i1 - self.i0, b1 - self.b0
        self.x0, self.y0 = x0, y0
        from rasterio.transform import Affine
        self.tr = Affine(ad, 0.0, x0 + self.i0 * ad, 0.0, -ad, y0 + b1 * ad)
        mid = (b[1] + b[3]) / 2.0
        self.dy = ad * 111.32
        self.dx = ad * _kmd(mid)

    @property
    def boy(self):
        return self.nx * self.ny

    def raster(self, g, at=True):
        import rasterio.features as rfe
        if g is None or g.is_empty:
            return np.zeros((self.ny, self.nx), dtype=bool)
        return rfe.rasterize([(g, 1)], out_shape=(self.ny, self.nx), transform=self.tr,
                             fill=0, dtype=np.uint8, all_touched=at).astype(bool)

    def izgara_oku(self, izg, ad_, fill, dtype):
        """izg[ad_] ızgarasının pencere dilimi (satır 0 kuzey); dışı `fill`."""
        a = izg.get(ad_)
        out = np.full((self.ny, self.nx), fill, dtype=dtype)
        if a is None:
            return out
        gny, gnx = a.shape
        r0, r1 = max(0, self.b0), min(gny, self.b0 + self.ny)
        c0, c1 = max(0, self.i0), min(gnx, self.i0 + self.nx)
        if r1 <= r0 or c1 <= c0:
            return out
        out[r0 - self.b0:r1 - self.b0, c0 - self.i0:c1 - self.i0] = a[r0:r1, c0:c1]
        return np.flipud(out)

    def poligon(self, mask, birlestir=True):
        import rasterio.features as rfe
        if not mask.any():
            return Polygon()
        from shapely.geometry import shape
        src = mask.astype(np.uint8)
        gs = [shape(j) for j, v in rfe.shapes(src, mask=mask, transform=self.tr, connectivity=4) if v == 1]
        return unary_union(gs) if gs else Polygon()


# ── ortak son işlem ─────────────────────────────────────────────────────────
def _ekle(o, kim, geom, cins):
    """geom'u ortak kurallarla süzer, o.yeni'ye ekler. Döner: eklenen km²."""
    if geom is None or geom.is_empty:
        return 0.0
    g = _temiz(o.kh.kes(_temiz(geom)))
    if g.is_empty:
        return 0.0
    b = _kutu_gen(g.bounds, 1.0)
    bag = o.bag
    gov = bag.yerel(bag.gov, b)
    par = bag.yerel(bag.par, b)
    dv = o.duvar.get(kim)
    tut = unary_union([x for x in (gov, par) if not x.is_empty] or [Polygon()])
    if not tut.is_empty:
        g = _temiz(g.difference(tut))
    if dv is not None and not dv.is_empty and not g.is_empty:
        g = _temiz(g.difference(dv))
    if g.is_empty:
        return 0.0
    g = _temiz(g.simplify(o.sade, preserve_topology=True))
    if not tut.is_empty and not g.is_empty:
        g = _temiz(g.difference(tut))
    if dv is not None and not dv.is_empty and not g.is_empty:
        g = _temiz(g.difference(dv))
    ps = [p for p in _parcalar(g) if _km2(p) >= o.esik]
    if not ps:
        return 0.0
    g = ps[0] if len(ps) == 1 else MultiPolygon(ps)
    d = {"kim": kim, "cins": cins, "g": g}
    o.yeni.append(d)
    bag.par.append((kim, g, g.bounds))
    return _km2(g)


# ── M5b: ara paylaşım ───────────────────────────────────────────────────────
def _kumeler(parts, km):
    boxes = [box(*_kutu_gen(p.bounds, km / 2.0)) for _, p in parts]
    if not boxes:
        return []
    tree = STRtree(boxes)
    a, b = tree.query(boxes, predicate="intersects")
    ata = list(range(len(boxes)))

    def bul(x):
        while ata[x] != x:
            ata[x] = ata[ata[x]]
            x = ata[x]
        return x
    for i, j in zip(a, b):
        ri, rj = bul(int(i)), bul(int(j))
        if ri != rj:
            ata[ri] = rj
    gr = {}
    for i in range(len(boxes)):
        gr.setdefault(bul(i), []).append(i)
    return list(gr.values())


def _ara(o):
    tol = TEMAS_KM / 111.32
    parts = []
    for k, g, _b in o.bag.gov:
        for p in _parcalar(g):
            parts.append((k, p))
    for idx in _kumeler(parts, o.ufuk):
        kimler = sorted({parts[i][0] for i in idx})
        if len(kimler) < 2:
            continue
        pen_g = unary_union([box(*_kutu_gen(parts[i][1].bounds, o.ufuk)) for i in idx])
        wb = pen_g.bounds
        F = o.kh.kes(pen_g)
        if F is None or F.is_empty:
            continue
        sabit = o.bag.hepsi(wb)
        if not sabit.is_empty:
            F = _temiz(F.difference(sabit))
        for comp in _parcalar(F):
            if _km2(comp) < o.esik:
                continue
            if o.engel is not None and not o.engel.is_empty and comp.intersects(o.engel):
                continue
            cb = comp.buffer(tol)
            cb_b = cb.bounds
            cand = [k for k in kimler if cb.intersects(o.bag.kim_sahip(k, cb_b))]
            if len(cand) < 2:
                continue
            _ara_bilesen(o, comp, cand)


def _ara_bilesen(o, comp, cand):
    from scipy import ndimage as ndi
    izg = o.izg
    pen = _Pen(comp.bounds, izg)
    if pen.boy > MAX_HUCRE:
        _log(o.rapor, "ara atlandi (pencere cok buyuk: %d hucre)" % pen.boy)
        return
    cmask = pen.raster(comp, at=True)
    wb = _kutu_gen(comp.bounds, o.ufuk)
    n = len(cand)
    seed = np.zeros((pen.ny, pen.nx), dtype=np.uint8)
    cgov = np.zeros((pen.ny, pen.nx), dtype=bool)
    for i, k in enumerate(cand):
        s = pen.raster(o.bag.kim_sahip(k, wb), at=True)
        r = pen.raster(o.bag.kim_gov(k, wb), at=True)
        cgov |= r
        seed[s & (seed == 0)] = i + 1
    lab = np.zeros((pen.ny, pen.nx), dtype=np.uint8)
    uzak_ok = None
    if izg is not None:
        sahip = pen.izgara_oku(izg, "sahip", -1, np.int32)
        kj = izg.get("kim", {})
        u = np.unique(sahip)
        lut = np.array([(cand.index(kj[int(j)]) + 1) if (j >= 0 and kj.get(int(j)) in cand) else 0 for j in u],
                       dtype=np.uint8)
        lab = lut[np.searchsorted(u, sahip)]
        if izg.get("uzak") is not None:
            uz = pen.izgara_oku(izg, "uzak", np.inf, np.float32)
            uzak_ok = uz <= 80.0
    bilinen = lab > 0
    # gövde/dolgu tohumu sahip etiketini ezmez; ızgarasızsa tek kaynak
    ek_tohum = (~bilinen) & (seed > 0)
    lab = np.where(ek_tohum, seed, lab)
    bilinen = lab > 0
    if not bilinen.any():
        return
    edt_etiket = np.zeros(lab.shape, dtype=bool)
    if not bilinen.all():
        idx = ndi.distance_transform_edt(~bilinen, return_distances=False, return_indices=True)
        yeni = lab[idx[0], idx[1]]
        edt_etiket = ~bilinen
        lab = yeni
    # tavan: kuşuçuşu en yakın aday gövdeye ufuk_km; sürtünmeli uzak varsa onunla (>80 sa boş)
    dist = ndi.distance_transform_edt(~cgov, sampling=(pen.dy, pen.dx))
    ok = dist <= o.ufuk
    if uzak_ok is not None:
        ok = np.where(edt_etiket, ok, uzak_ok)
    else:
        _log(o.rapor, "ara kusuçuşu tavan (izgara 'uzak' yok) %d km" % int(o.ufuk))
    res = np.where(cmask & ok, lab, 0).astype(np.uint8)
    for i, k in enumerate(cand):
        m = res == (i + 1)
        if not m.any():
            continue
        g = pen.poligon(m).intersection(comp)
        a = _ekle(o, k, g, "paylasim")
        if a > 0:
            _say(o.rapor, "ek_ara_km2", a)
            _say(o.rapor, "ek_ara_n", 1)
            _log(o.rapor, "ara %s %d km2" % (k, a))


# ── M5c: geniş girinti ──────────────────────────────────────────────────────
def _girinti(o):
    eps = 1e-5
    tol = TEMAS_KM / 111.32
    kimler = {}
    for k, g, _b in o.bag.gov:
        kimler.setdefault(k, []).extend(_parcalar(g))
    for kim, ps in kimler.items():
        ps = sorted([p for p in ps if _km2(p) >= o.esik], key=lambda p: -p.area)
        islenen = []
        for p in ps:
            if any(h.contains(p) for h in islenen):
                continue
            wb = _kutu_gen(p.bounds, o.ufuk)
            gu = o.bag.kim_gov(kim, wb)
            yer = [q for q in _parcalar(gu) if q.intersects(box(*wb))]
            if not yer:
                continue
            H = unary_union(yer).convex_hull
            if not isinstance(H, Polygon):
                continue
            islenen.append(H)
            tum = o.bag.hepsi(H.bounds)
            ctn = H
            if not tum.is_empty:
                ctn = _temiz(ctn.difference(tum))
            dv = o.duvar.get(kim)
            if dv is not None and not dv.is_empty:
                ctn = _temiz(ctn.difference(dv))
            C = _temiz(o.kh.kes(ctn))
            if C.is_empty:
                continue
            ucH = H.boundary.buffer(eps)
            digerleri = o.bag.yerel(o.bag.gov, H.bounds, haric=kim)
            gub = gu.buffer(tol)
            for c in _parcalar(C):
                if _km2(c) < o.esik:
                    continue
                bd = c.boundary
                if bd.length <= 0:
                    continue
                if bd.intersection(gub).length < YOL_BIN * bd.length:
                    continue
                agiz = bd.intersection(ucH)
                if agiz.is_empty or getattr(agiz, "length", 0) <= 0:
                    continue
                if agiz.geom_type == "MultiLineString":
                    agiz = linemerge(agiz)
                if agiz.geom_type != "LineString":
                    continue                      # ağız tek parça değil
                if _cizgi_km(agiz) > 2.0 * o.ufuk:
                    continue
                dolu = Polygon(c.exterior)
                if not digerleri.is_empty and digerleri.intersection(dolu).area > 1e-9:
                    continue
                if o.engel is not None and not o.engel.is_empty and o.engel.intersects(dolu):
                    continue
                w = agiz.length
                dol = _temiz(c.difference(agiz.buffer(w)))
                if dol.is_empty:
                    continue
                dol = _hucre_suz(o, kim, dol)
                a = _ekle(o, kim, dol, "koridor")
                if a > 0:
                    _say(o.rapor, "ek_girinti_km2", a)
                    _say(o.rapor, "ek_girinti_n", 1)
                    _log(o.rapor, "girinti %s %d km2" % (kim, a))


def _hucre_suz(o, kim, g):
    """10 gün süzgeci: ızgara 'uzak' <= 80 sa ve sahip yerleşim bu devletin; yoksa kuşuçuşu ufuk_km."""
    from scipy import ndimage as ndi
    if g.is_empty:
        return g
    izg = o.izg
    pen = _Pen(g.bounds, izg)
    if pen.boy > MAX_HUCRE:
        return Polygon()
    m = pen.raster(g, at=True)
    wb = _kutu_gen(g.bounds, o.ufuk)
    if izg is not None and izg.get("uzak") is not None:
        sahip = pen.izgara_oku(izg, "sahip", -1, np.int32)
        uz = pen.izgara_oku(izg, "uzak", np.inf, np.float32)
        kj = izg.get("kim", {})
        u = np.unique(sahip)
        lut = np.array([(kj.get(int(j)) == kim) if j >= 0 else False for j in u], dtype=bool)
        ok = lut[np.searchsorted(u, sahip)] & (uz <= 80.0)
    else:
        _log(o.rapor, "girinti kusuçuşu tavan %d km (%s)" % (int(o.ufuk), kim))
        cg = pen.raster(o.bag.kim_gov(kim, wb), at=True)
        if not cg.any():
            return Polygon()
        ok = ndi.distance_transform_edt(~cg, sampling=(pen.dy, pen.dx)) <= o.ufuk
    return pen.poligon(m & ok).intersection(g).buffer(0)


# ── M5d: eksklav yol koridoru ───────────────────────────────────────────────
def _en_yakin_km(a, b):
    from shapely.ops import nearest_points
    p, q = nearest_points(a, b)
    return math.hypot((p.x - q.x) * _kmd((p.y + q.y) / 2), (p.y - q.y) * 111.32)


def _enklav_yol(o):
    kimler = sorted({k for k, _, _ in o.bag.gov})
    for kim in kimler:
        def bilesenler():
            sahip = [g for k, g, _ in o.bag.gov if k == kim] + [g for k, g, _ in o.bag.par if k == kim]
            return sorted(_parcalar(unary_union(sahip)), key=lambda p: -p.area)
        comps = bilesenler()
        if len(comps) < 2:
            continue
        ana = comps[0]
        for ek in comps[1:]:
            if _km2(ek) < o.esik:
                continue
            if _en_yakin_km(ek, ana) > 400.0:
                continue
            try:
                _yol_bir(o, kim, ana, ek)
            except MemoryError:
                raise


def _yol_bir(o, kim, ana, ek):
    from scipy import ndimage as ndi
    ub = unary_union([ana, ek]).bounds
    wb = _kutu_gen(ub, 50.0)
    pen = _Pen(wb, o.izg)
    if pen.boy > MAX_HUCRE:
        _log(o.rapor, "enklav-yol atlandi (pencere cok buyuk) %s" % kim)
        return
    kara = pen.raster(o.kh.kes(box(*wb)), at=False)
    digeri = unary_union([x for x in (o.bag.yerel(o.bag.gov, wb, haric=kim),
                                      o.bag.yerel(o.bag.par, wb, haric=kim)) if not x.is_empty] or [Polygon()])
    kapali = pen.raster(digeri, at=True)
    dv = o.duvar.get(kim)
    if dv is not None and not dv.is_empty:
        kapali |= pen.raster(dv, at=True)
    if o.engel is not None and not o.engel.is_empty:
        e = pen.raster(o.engel.intersection(box(*wb)), at=True)
        kapali |= ndi.binary_dilation(e, structure=np.ones((3, 3), bool))
    ek_m = pen.raster(ek, at=True)
    ana_m = pen.raster(ana, at=True)
    gec = (kara | ek_m | ana_m) & ~(kapali & ~(ek_m | ana_m))
    kendi_m = ek_m | ana_m
    # kaynak: eksklav kenar hücreleri
    kenar = ek_m & ndi.binary_dilation(~ek_m, structure=np.ones((3, 3), bool))
    ny, nx = gec.shape
    INF = 1e18
    dist = np.full((ny, nx), INF)
    ata = np.full((ny, nx), -1, dtype=np.int64)
    h = []
    for r, c in zip(*np.nonzero(kenar)):
        dist[r, c] = 0.0
        h.append((0.0, int(r), int(c)))
    heapq.heapify(h)
    adim = [(-1, -1), (-1, 0), (-1, 1), (0, -1), (0, 1), (1, -1), (1, 0), (1, 1)]
    mal = {(dr, dc): math.hypot(dr * pen.dy, dc * pen.dx) for dr, dc in adim}
    hedef = None
    while h:
        d, r, c = heapq.heappop(h)
        if d > dist[r, c]:
            continue
        if d > o.ufuk:
            break
        if ana_m[r, c]:
            hedef = (r, c)
            break
        for dr, dc in adim:
            rr, cc = r + dr, c + dc
            if rr < 0 or cc < 0 or rr >= ny or cc >= nx or not gec[rr, cc]:
                continue
            nd = d + mal[(dr, dc)]
            if nd < dist[rr, cc]:
                dist[rr, cc] = nd
                ata[rr, cc] = r * nx + c
                heapq.heappush(h, (nd, rr, cc))
    if hedef is None:
        return                                    # yol yok -> eksklav kalır
    yol = np.zeros((ny, nx), dtype=bool)
    r, c = hedef
    while True:
        yol[r, c] = True
        p = ata[r, c]
        if p < 0:
            break
        r, c = divmod(int(p), nx)
    # genişlik: yol + 1 hücre; yalnız sahipsiz (hiçbir gövde/parça içinde olmayan) hücre
    tum = o.bag.hepsi(wb)
    dolu = pen.raster(tum, at=False)
    sahipsiz = gec & ~dolu & ~kendi_m
    koridor = ndi.binary_dilation(yol, structure=np.ones((3, 3), bool)) & sahipsiz
    if not koridor.any():
        return
    g = pen.poligon(koridor).buffer(pen.ad * 0.75)       # uçları gövdeye değdirir (yarım hücre payı)
    a = _ekle(o, kim, g, "enklav-bag")
    if a > 0:
        _say(o.rapor, "ek_koridor_km2", a)
        _say(o.rapor, "ek_koridor_n", 1)
        _log(o.rapor, "enklav-yol %s %d km2 (yol %d km)" % (kim, a, dist[hedef]))


# ── giriş ───────────────────────────────────────────────────────────────────
def uygula(parcalar, govdeler, kara, kara_hazir, rapor, izgara=None, duvar=None, engel=None,
           ara=False, girinti=False, enklav_yol=False, ufuk_km=403.2, esik_km2=1.0, sade_tol=0.01):
    if not (ara or girinti or enklav_yol):
        return parcalar
    if kara is None or kara_hazir is None:
        return parcalar
    for k in ("ek_ara_km2", "ek_girinti_km2", "ek_koridor_km2", "ek_ara_n", "ek_girinti_n", "ek_koridor_n"):
        rapor.setdefault(k, 0)
    rapor.setdefault("ek_log", [])
    bag = _Bag(govdeler, parcalar)
    yeni = []
    o = _Ort(bag, kara_hazir, rapor, izgara, duvar, engel, ufuk_km, esik_km2, sade_tol, yeni)
    if ara:
        _ara(o)
    if girinti:
        _girinti(o)
    if enklav_yol:
        _enklav_yol(o)
    if not yeni:
        return parcalar
    return list(parcalar) + yeni
