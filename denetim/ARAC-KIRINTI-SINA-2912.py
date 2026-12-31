# -*- coding: utf-8 -*-
"""Renk kırıntısı süzgecinin (`arac/kirinti.py`) iki yönlü sınaması.

  python3 denetim/ARAC-KIRINTI-SINA-2912.py <ARAC-KESIT-CEK dizini> [tavan km²]

① yapay: dokuz durum. ② gerçek kesitler: silinen/kalan sayısı, yerleşimli eksklavlar korunuyor mu.
③ silinen yer komşuya geçiyor, boş kalmıyor, çakışmıyor.
Fark: motorda komşu = başka sahipli petek; burada = yayındaki komşu gövde. Motor bayrağı koşulmaz.
"""
import glob, os, pickle, sys, time

KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(KOK, "arac"))
import shapely  # noqa: E402
from shapely import STRtree  # noqa: E402
from shapely.geometry import MultiPolygon, Point, box  # noqa: E402
import dolgu, girdi, kirinti  # noqa: E402
from renkler import BOYALAR  # noqa: E402

TAVAN = float(sys.argv[2]) if len(sys.argv) > 2 else 500.0
gk = dolgu._gk

# ① yapay — kara 20°×20°; ana gövde solda, komşu sağda, aday parça komşunun içinde
kara = box(0, 0, 20, 20)
shapely.prepare(kara)
ana, komsu = box(0, 0, 9, 20), box(9, 0, 20, 20)
par = box(12, 10, 12.1, 10.1)


def dene(p, kendi=(), kom=(komsu,), k=kara, ek=()):
    g = MultiPolygon([ana, p] + list(ek))
    return kirinti.suz(g, [Point(4, 4)] + list(kendi), lambda _b: list(kom), k, 500.0)


ada_kara = box(0, 0, 9, 20).union(box(12, 10, 12.1, 10.1)).union(box(12.2, 0, 20, 20))
shapely.prepare(ada_kara)
S = [("yerleşimsiz kırıntı → silinir", len(dolgu._parcalar(dene(par))) == 1),
     ("içinde yerleşim → kalır", len(dolgu._parcalar(dene(par, [Point(12.05, 10.05)]))) == 2),
     ("büyük parça → kalır", len(dolgu._parcalar(dene(box(12, 10, 13, 11)))) == 2),
     ("ada → kalır", len(dolgu._parcalar(dene(par, k=ada_kara))) == 2),
     ("komşusuz → kalır", len(dolgu._parcalar(dene(par, kom=()))) == 2),
     ("ana gövdeye bitişik → kalır", len(dolgu._parcalar(dene(box(9.01, 10, 9.1, 10.1)))) == 2),
     ("yerleşimli parçaya bitişik → kalır",
      len(dolgu._parcalar(dene(par, [Point(12.2, 10.05)], ek=[box(12.11, 10, 12.3, 10.1)]))) == 3)]
# motordaki sarmalayıcı (`uret_petek._kirinti_suz`) motor koşulmadan: kaynağı çekilir, çevresi taklit edilir
import ast  # noqa: E402
mk = open(os.path.join(KOK, "arac", "uret_petek.py"), encoding="utf-8").read()
fn = next(n for n in ast.parse(mk).body if isinstance(n, ast.FunctionDef) and n.name == "_kirinti_suz")
nk = [Point(4, 4), Point(15, 10)]
orta = {"_kirinti": kirinti, "noktalar": nk, "KARA": kara, "KIRINTI_KM2": 500.0, "box": box,
        "_TUM_AGAC": STRtree(nk), "_gun_sahipleri": lambda a: {0: "A", 1: "B"}, "petek_epok": lambda a: [ana, komsu]}
exec(ast.get_source_segment(mk, fn), orta)
_g, _k = orta["_kirinti_suz"]("A", frozenset([0]), "2000-01-01", MultiPolygon([ana, par]))
S.append(("motor sarmalayıcısı: kırıntı silinir ve listeye girer", _g.equals(ana) and len(_k) == 1))
_g, _k = orta["_kirinti_suz"]("A", frozenset([0, 1]), "2000-01-01", MultiPolygon([ana, par]))
S.append(("motor sarmalayıcısı: komşu yoksa aynı kalır", not _g.equals(ana) and not _k))
for ad, ok in S:
    print("  %s %s" % ("✅" if ok else "🔴", ad))
kotu = sum(not ok for _a, ok in S)

# ② gerçek
KARA = dolgu._kara_yukle()
shapely.prepare(KARA)
YER = girdi.yukle(sessiz=True)
ALT = {k["id"]: k["harita"] for k in girdi.oku_devletler() if k.get("id") and k.get("harita")}


def sahipler(gun):
    a, out = gk(gun), {}
    can = lambda r: gk(r["f"]) <= a < gk(r["t"])
    for y in YER:
        k = "OSMANLI" if any(can(r) for q in "dv" for r in (y.get(q) or [])) else next(
            (r["d"] if r["d"] in BOYALAR else ALT.get(r["d"], r["d"]) for r in (y.get("s") or []) if can(r)), None)
        if k:
            out.setdefault(k, []).append(Point(y["lon"], y["lat"]))
    return out


# #465: Kapan'ın güneydoğusunda Ermenistan-İran arasında iki yerleşimsiz Azerbaycan parçası (26 ve 17 km²)
SINA = {"2000-01-01": [(46.566, 38.916, "azerbaycan-cumhuriyeti", "#465 parça 1"),
                       (46.76934, 39.0805, "azerbaycan-cumhuriyeti", "#465 parça 2")]}
# #470 parçası (Irak içinde 9×14 km Türkiye) Koşu 1226'da Mushara noktasıyla zaten kalktı: yerine KONUR
KOY = {"2000-01-01": ("tbmm-turkiye", "irak-kralligi", box(42.35, 36.92, 42.50, 37.00))}
for yol in sorted(glob.glob(os.path.join(sys.argv[1], "*.pkl"))):
    gun = os.path.basename(yol)[:-4]
    with open(yol, "rb") as f:
        gov = pickle.load(f)["govde"]
    if gun in KOY:
        kd, kk, kb = KOY[gun]
        gov = [(k, dolgu._temiz(g.union(kb)) if k == kd else dolgu._temiz(g.difference(kb)) if k == kk else g)
               for k, g in gov]
        SINA[gun].append((42.43, 36.96, kd, "#470 (yerine konan parça)"))
    sah, t0 = sahipler(gun), time.time()
    hep = [(k, p) for k, g in gov for p in dolgu._parcalar(g)]
    ag = STRtree([p for _k, p in hep])
    yeni, sil, degisen, yerlesimli = [], [], 0, 0
    for k, g in gov:
        kom = lambda b, _k=k: [hep[i][1] for i in ag.query(b) if hep[i][0] != _k]
        h = kirinti.suz(g, sah.get(k, []), kom, KARA, TAVAN, sil)
        yeni.append((k, h))
        degisen += h is not g
        # koruma: silinen toprakta devletin kendi yerleşimi kalmamalı
        if h is not g and sah.get(k):
            fark = STRtree(dolgu._parcalar(g))
            onc = set(fark.query(sah[k], predicate="intersects")[0].tolist())
            son = set(STRtree(dolgu._parcalar(h)).query(sah[k], predicate="intersects")[0].tolist())
            yerlesimli += len(onc - son)
    sn = time.time() - t0
    toplam = sum(len(dolgu._parcalar(g)) for _k, g in gov)
    print("%s  %.1f sn · parça %d → silinen %d (%.0f km²) · değişen gövde %d/%d · toprağını yitiren yerleşim %d (kabul 0)"
          % (gun, sn, toplam, len(sil), sum(map(dolgu._km2, sil)), degisen, len(gov), yerlesimli))
    kotu += yerlesimli > 0
    for x, y, k, ad in SINA.get(gun, []):
        o = any(q == k and g.covers(Point(x, y)) for q, g in gov)
        s = any(q == k and g.covers(Point(x, y)) for q, g in yeni)
        print("     %s %s: önce %s, sonra %s" % ("✅" if o and not s else "🔴", ad, o, s))
        kotu += not (o and not s)
        alan = next((p for p in sil if p.covers(Point(x, y))), None)
        if alan is not None:
            print("        %.0f km² → %s" % (dolgu._km2(alan), ", ".join(
                "%s %.0f" % (d["kim"], dolgu._km2(d["g"])) for d in dolgu._kirinti_dolgu([alan], yeni, [], KARA))))
    # ③ silinen yer komşuya geçiyor mu (yayındaki dolguyla birlikte)
    with open(yol, "rb") as f:
        dl = pickle.load(f)["dolgu"]
    t1 = time.time()
    ek = dolgu._kirinti_dolgu(sil, yeni, dl, KARA)
    top = sum(map(dolgu._km2, sil))
    ag2, ort, bin_, sk = STRtree([d["g"] for d in ek]), 0.0, 0.0, 0
    hepsi = [(k, g) for k, g in yeni] + [(d["kim"], d["g"]) for d in dl]
    ag3 = STRtree([g for _k, g in hepsi])
    ic = lambda s, ag, liste: [g for g in (liste[i].intersection(s) for i in ag.query(s, predicate="intersects"))]
    ekg, hg = [d["g"] for d in ek], [shapely.make_valid(g) for _k, g in hepsi]
    kendi = 0.0
    for s in sil:
        kr = s.intersection(KARA)
        ort += dolgu._km2(dolgu._poli(kr.difference(shapely.union_all(ic(s, ag2, ekg) + ic(s, ag3, hg)))))
    for n, d in enumerate(ekg):
        bin_ += sum(dolgu._km2(dolgu._poli(g)) for g in ic(d, ag3, hg))
        kendi += sum(dolgu._km2(dolgu._poli(ekg[m].intersection(d))) for m in ag2.query(d, predicate="intersects") if m > n)
    bin_ += kendi
    print("     devir %.1f sn · %d parça · silinenden boş kalan %.1f km² / %.0f (kabul <%%1) · dolu toprakla çakışma %.2f km² (kabul <1)"
          % (time.time() - t1, len(ek), ort, top, bin_))
    kotu += (ort > 0.01 * top) + (bin_ >= 1)
sys.exit(1 if kotu else 0)
