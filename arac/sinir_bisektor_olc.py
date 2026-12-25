# -*- coding: utf-8 -*-
"""SINIR BISEKTOR OLCUMU — belirli bir gunde "en yakin nokta sahibi" ile "gercek sahip" uyusuyor mu?

Petek motoru siniri iki komsu noktanin ortasina (bisektor) cizer. Sinira yakin nokta yoksa bisektor
gercek sinirdan onlarca km kayar (post-it #309/#310/#325/#326, Aras/Irak-Iran/Afganistan). Bu arac
motoru KOSTURMADAN birinci derece yaklasimi olcer: izgara noktasinin gercek sahibi (Natural Earth
10m, sinir bugunku sinirla ayni kabul edilen kesimlerde) <-> o gunku en yakin noktanin sahibi.

KULLANIM
  py arac/sinir_bisektor_olc.py <senaryo> [--aday <cities1000.txt>] [--en N]
  senaryo: bkz. SENARYO tablosu (gun, kutu, ulke->sahip). Yeni senaryo = tabloya satir.
CIKTI: uyusmazlik orani, 0,5 derece kutularda sayim; --aday verilirse acgozlu aday secimi
(GeoNames cities1000 ya da ayni sutunlu dosya; ulke tabloda eslenmis olmali) ve YAZILABILIR
kayit satirlari (ad, lat, lon, ulke).
SINIR: gercek sahip YALNIZ tablodaki ulkelerde bilinir; tabloda olmayan ulke 'bilinmiyor' sayilir.
Modern sinir o gunku sinirdan saparsa (Kelat, Aden himayeleri...) o kesimde SENARYO YAZILMAZ.
"""
import sys, os, json, collections

sys.path.insert(0, os.path.join(os.getcwd(), "arac"))
import numpy as np
from scipy.spatial import cKDTree
from shapely.geometry import shape, Point
from shapely.prepared import prep
import girdi

NE = os.path.join("veri-kaynak", "ne_10m_admin_0_countries.geojson")

# ulke (ISO_A3) -> sahip kimligi. HOLE ile eslesen: nokta __BOSLUK__ = delik.
SENARYO = {
    "1960-trsyr": dict(gun="1960-05-27", kutu=(35.0, 42.0, 34.5, 49.0), ulke={
        "TUR": "turkiye-cumhuriyeti", "SYR": "birlesik-arap-cumhuriyeti", "IRQ": "irak-kralligi",
        "IRN": "iran", "ARM": "sovyet-rusya", "AZE": "sovyet-rusya", "GEO": "sovyet-rusya"}),
    "2000-trsyr": dict(gun="2000-01-01", kutu=(36.0, 38.0, 40.0, 43.5), ulke={
        "TUR": "turkiye-cumhuriyeti", "SYR": "suriye-arap-cumhuriyeti", "IRQ": "irak-kralligi"}),
    "1914-irn": dict(gun="1914-01-01", kutu=(29.0, 39.5, 43.0, 49.5), ulke={
        "TUR": "OSMANLI", "IRQ": "OSMANLI", "SYR": "OSMANLI", "IRN": "kacar", "ARM": "rusya", "AZE": "rusya", "GEO": "rusya"}),
    "1914-afg": dict(gun="1914-01-01", kutu=(28.0, 38.5, 60.0, 75.0), ulke={
        "AFG": "afganistan", "IRN": "kacar"}),
}


ALIAS = {"irak-cumhuriyeti": "irak-kralligi"}


def sahip(y, gun):
    o = _sahip(y, gun)
    return ALIAS.get(o, o)


def _sahip(y, gun):
    for s in y.get("d", []) or []:
        if s.get("f", "0") <= gun < s.get("t", "9"):
            return "OSMANLI"
    for s in y.get("v", []) or []:
        if s.get("f", "0") <= gun < s.get("t", "9"):
            return "tabi:" + str(s.get("d"))
    r = None
    for s in y.get("s", []) or []:
        if s.get("f", "0") <= gun < s.get("t", "9"):
            r = s.get("d")
    return r


def _degisti_kutular(gun):
    """data/d_sinirlar*.js icinde degisti + kutu tasiyan (hat=null) kayitlarin, gun'de gecerli kutulari."""
    import glob, re
    k = []
    for f in glob.glob(os.path.join("data", "d_sinirlar*.js")):
        for ln in open(f, encoding="utf-8"):
            if '"degisti"' not in ln or '"kutu"' not in ln:
                continue
            m = re.search(r'"f":"([^"]*)","t":"([^"]*)"', ln)
            q = re.search(r'"kutu":\[([-0-9.,]+)\]', ln)
            if m and q and m.group(1) <= gun < m.group(2):
                k.append(tuple(float(v) for v in q.group(1).split(",")))
    return k


def ana():
    ad = sys.argv[1]
    sc = SENARYO[ad]
    gun = sc["gun"]
    la0, la1, lo0, lo1 = sc["kutu"]
    aday = None
    en = 40
    if "--aday" in sys.argv:
        aday = sys.argv[sys.argv.index("--aday") + 1]
    if "--en" in sys.argv:
        en = int(sys.argv[sys.argv.index("--en") + 1])
    Y = girdi.yukle()
    if isinstance(Y, tuple):
        Y = Y[0]
    pts, own = [], []
    TUM = [(y["lon"], y["lat"]) for y in Y if y.get("lat") is not None and y.get("lon") is not None]
    for y in Y:
        la, lo = y.get("lat"), y.get("lon")
        if la is None or not (la0 - 1.5 <= la <= la1 + 1.5 and lo0 - 1.5 <= lo <= lo1 + 1.5):
            continue
        # motor: kur > gun ya da bit <= gun olan nokta o gun sahnede degil (uret_petek.py ~5591)
        if (y.get("kur") and y["kur"] > gun) or (y.get("bit") and y["bit"] <= gun):
            continue
        o = sahip(y, gun)
        if o is None:
            continue
        pts.append((lo * np.cos(np.radians(la)), la))
        own.append("HOLE" if o == "__BOSLUK__" else o)
    ne = json.load(open(NE, encoding="utf-8"))
    poly = {}
    for f in ne["features"]:
        a3 = f["properties"].get("ADM0_A3") or f["properties"].get("ISO_A3")
        if a3 in sc["ulke"]:
            poly[a3] = prep(shape(f["geometry"]))
    # 1914'te bugunku sinirdan FARKLI olan kesimler (d_sinirlar "degisti" kutulari: Kotur, Bacirge, Kucuk Agri...):
    # orada "gercek sahip = bugunku sinir" kabulu YANLISTIR, izgara noktasi olculmez (sahte uyusmazlik uretir).
    dis = _degisti_kutular(gun)
    if dis:
        print("  degisti kutusu (olculmez): %d" % len(dis))
    ys = np.arange(la0, la1, 0.1)
    xs = np.arange(lo0, lo1, 0.1)
    G, T = [], []
    for la in ys:
        for lo in xs:
            p = Point(lo, la)
            t = None
            if any(k[0] <= lo <= k[2] and k[1] <= la <= k[3] for k in dis):
                continue
            for a3, pg in poly.items():
                if pg.contains(p):
                    t = sc["ulke"][a3]
                    break
            if t:
                G.append((lo * np.cos(np.radians(la)), la))
                T.append((lo, la, t))
    G = np.array(G)
    tr = cKDTree(np.array(pts))

    def olc(tree, owners):
        _, ix = tree.query(G)
        return [owners[i] for i in ix]

    m = olc(tr, own)
    bad = [i for i in range(len(T)) if m[i] != T[i][2]]
    print("%s gun=%s nokta=%d izgara=%d uyusmayan=%d (%%%.1f)" % (ad, gun, len(pts), len(T), len(bad), 100 * len(bad) / max(1, len(T))))
    kut = collections.Counter()
    for i in bad:
        kut[(round(T[i][1] * 2) / 2, round(T[i][0] * 2) / 2, T[i][2], m[i])] += 1
    if os.environ.get("HAM"):
        print("HAM", [(round(T[i][1], 1), round(T[i][0], 1), m[i][:4]) for i in bad])
    for k, v in kut.most_common(25):
        print("  %.1fK %.1fD gercek=%s model=%s n=%d" % (k[0], k[1], k[2], k[3], v))
    if not aday:
        return
    # acgozlu aday secimi
    C = []
    for ln in open(aday, encoding="utf-8"):
        c = ln.rstrip("\n").split("\t")
        if len(c) < 9:
            continue
        la, lo = float(c[4]), float(c[5])
        if not (la0 <= la <= la1 and lo0 <= lo <= lo1):
            continue
        p = Point(lo, la)
        for a3, pg in poly.items():
            if pg.contains(p):
                # mukerrer: mevcut herhangi bir noktaya <=3 km ise aday degil (kural: ad + 3 km taramasi)
                yak = min(((lo - y2[0]) * np.cos(np.radians(la))) ** 2 + (la - y2[1]) ** 2 for y2 in TUM) ** 0.5 * 111.0
                if yak <= 3.0:
                    break
                C.append((c[2] or c[1], la, lo, a3, sc["ulke"][a3], int(c[14]) if c[14].isdigit() else 0))
                break
    print("aday=%d" % len(C))
    sec = []
    cur_pts, cur_own = list(pts), list(own)
    badset = set(bad)
    for _ in range(en):
        best, bi, bg = 0, None, None
        tr = cKDTree(np.array(cur_pts))
        base = olc(tr, cur_own)
        basebad = sum(1 for i in range(len(T)) if base[i] != T[i][2])
        if basebad == 0:
            break
        # sadece uyusmayanlarin yakinindaki adaylar
        bx = np.array([G[i] for i in range(len(T)) if base[i] != T[i][2]])
        bt = cKDTree(bx)
        for j, c in enumerate(C):
            xy = (c[2] * np.cos(np.radians(c[1])), c[1])
            if bt.query(xy)[0] > 1.2:
                continue
            tr2 = cKDTree(np.array(cur_pts + [xy]))
            mm = olc(tr2, cur_own + [c[4]])
            b2 = sum(1 for i in range(len(T)) if mm[i] != T[i][2])
            g = basebad - b2
            if g > best:
                best, bi = g, j
        if bi is None or best <= 0:
            break
        c = C[bi]
        sec.append(c)
        cur_pts.append((c[2] * np.cos(np.radians(c[1])), c[1]))
        cur_own.append(c[4])
        print("  + %s %.4f %.4f %s kazanc=%d kalan=%d" % (c[0], c[1], c[2], c[3], best, basebad - best))
    cikis = os.environ.get("SINIR_SECIM_DIZIN", ".")
    json.dump(sec, open(os.path.join(cikis, "sinir_secim_%s.json" % ad), "w", encoding="utf-8"), ensure_ascii=False, indent=1)


if __name__ == "__main__":
    ana()
