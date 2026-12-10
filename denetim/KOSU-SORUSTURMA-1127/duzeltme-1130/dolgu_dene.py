# -*- coding: utf-8 -*-
"""Ⓑ dolgu paylaşımı / duvar sınaması — küçük YAPAY kesitler, motor yok, önbellek kapalı.
Kullanım: py -I dolgu_dene.py <dolgu.py'nin dizini>
Senaryolar (enlem ~40°, gövdeler derece kutuları):
  S1 üçlü çekişme   : üç gövdenin kapanışı aynı boşlukta buluşur → ESKİ: aynı yer 3 kez boyanır
  S2 kıvrımlı duvar : duvar sınırı SADE_TOL'dan ince dişli → ESKİ: sadeleştirme parçayı duvara taşırır
  S3 duvar adayı    : çekişmeli alanda A'nın duvarı → ESKİ: A kazandığı hücreyi duvarda kaybeder, B de
                      alamaz (boş kalır)
  S4 delik talebi   : A'nın büyük deliğinde küçük (ESIK altı) C biçimli B → ESKİ: A delik talebiyle,
                      B kapanışıyla aynı yeri boyar
Ölçüler: çakışma (iki parçanın ortak alanı, km²; 'kalın' = 1,5×SADE_TOL içe tamponlandıktan sonra
kalan — sadeleştirme kırıntısını ayıklar) · duvar aşımı (parça ∩ kendi duvarı, km²) · boş kalan
(ölçü bölgesinde ne gövde ne dolgu, km²)."""
import math, os, sys
D = sys.argv[1]
sys.path.insert(0, D)
if not os.environ.get("MOTOR_ONBELLEK_DIZIN"):
    os.environ["MOTOR_ONBELLEK_KAPALI"] = "1"
os.environ.setdefault("MOTOR_DOLGU_UFUK_GUN", "10")
import numpy as np
import shapely
from shapely.geometry import box, Polygon, MultiPoint, Point, LineString
from shapely.ops import unary_union
import dolgu

KM = lambda g: 0.0 if g is None or g.is_empty else g.area * 111.32 * 111.32 * math.cos(math.radians(g.centroid.y))


def izgara(noktalar, kimler, x0=20.0, y0=30.0, nx=400, ny=300, adim=0.05, tavan=None):
    """Yapay sürtünme ızgarası: her hücre en yakın noktanın indeksi (tavan dışı −1)."""
    ys, xs = np.mgrid[0:ny, 0:nx]
    cx, cy = x0 + (xs + 0.5) * adim, y0 + (ys + 0.5) * adim
    P = np.array(noktalar)
    d = np.stack([np.hypot(cx - px, cy - py) for px, py in P])
    s = d.argmin(0).astype(np.int32)
    if tavan is not None:
        s[d.min(0) > tavan] = -1
    return {"sahip": s, "x0": x0, "y0": y0, "adim": adim, "kim": dict(enumerate(kimler)),
            "grid_oz": "yapay", "devlet_oz": {k: "x" for k in kimler}}


KARA = box(0, 20, 60, 60)             # deniz 2r'den uzak: talepler yalnız girinti kapanışından
KH = dolgu.KaraIndeks(KARA)


def kos(govdeler, izg=None, duvar=None, engel=None):
    dolgu.SAYAC.update({k: 0 for k in dolgu.SAYAC})
    ps, rap = dolgu.kesit_dolgu(govdeler, KARA, KH, izgara=izg, duvar=duvar, engel=engel)
    return ps, rap


def olc(ad, ps, govdeler, duvar=None, bolge=None):
    cak, kalin = {}, {}
    for a in range(len(ps)):
        for b in range(a + 1, len(ps)):
            ga, gb = ps[a]["g"], ps[b]["g"]
            if not ga.intersects(gb):
                continue
            x = ga.intersection(gb)
            k = KM(x)
            if k < 0.01:
                continue
            ck = tuple(sorted((ps[a]["kim"], ps[b]["kim"])))
            cak[ck] = cak.get(ck, 0) + k
            xk = x.buffer(-1.5 * dolgu.SADE_TOL)
            if not xk.is_empty:
                kalin[ck] = kalin.get(ck, 0) + KM(x)
    dv = 0.0
    if duvar:
        for p in ps:
            w = duvar.get(p["kim"])
            if w is not None and p["g"].intersects(w):
                dv += KM(p["g"].intersection(w))
    bos = None
    if bolge is not None:
        dolu = unary_union([p["g"] for p in ps] + [g for _k, g in govdeler])
        bos = KM(bolge.difference(dolu))
    alan = {}
    for p in ps:
        alan[p["kim"]] = alan.get(p["kim"], 0) + KM(p["g"])
    print("%-16s parça %3d · dolgu %s" % (ad, len(ps), " ".join("%s=%.0f" % kv for kv in sorted(alan.items()))))
    print("%-16s çakışma %s · kalın çakışma %s · duvar aşımı %.1f km²%s" % (
        "", {"%s+%s" % k: round(v) for k, v in cak.items()} or 0,
        {"%s+%s" % k: round(v) for k, v in kalin.items()} or 0, dv,
        "" if bos is None else " · ölçü bölgesinde boş %.0f km²" % bos))
    return cak, kalin, dv, bos


