# -*- coding: utf-8 -*-
"""Kapalı boşluk (KBK) ve köprü kurallarının iki yönlü sınaması — yayındaki kesitler üstünde.

  MOTOR_DOLGU_KBK=1 MOTOR_DOLGU_KOPRU=1 python3 denetim/ARAC-KBK-SINA-2912.py <ARAC-KESIT-CEK dizini>
"""
import glob, os, pickle, sys, time

KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(KOK, "arac"))
import dolgu  # noqa: E402
import girdi  # noqa: E402
from shapely.geometry import MultiPoint, Point, Polygon, box  # noqa: E402

KARA = dolgu._kara_yukle()
YER = girdi.yukle(sessiz=True)


def engel(a):
    """`uret_petek._dg_engel`in yerel taklidi: o gün dilimi olmayan kabile/devletsiz noktalar."""
    g = dolgu._gk(a)
    p = [(y["lon"], y["lat"]) for y in YER if y.get("bos") in ("kabile", "devletsiz")
         and not any(dolgu._gk(r["f"]) <= g < dolgu._gk(r["t"])
                     for k in ("s", "d", "v") for r in (y.get(k) or []))]
    return MultiPoint(p) if p else None


# ① yapay: 10°'lik kara, çerçevesi A; ortası boş (403 km'den geniş)
kara = box(0, 0, 30, 30)
cer = kara.difference(box(5, 5, 25, 25))
def _say(gov, eng=None, gun="1914-01-01"):
    return [(x["kim"], round(dolgu._km2(x["g"]))) for x in dolgu._kapali_bosluk(gun, gov, [], kara, eng)]
dolgu._KBK_BOS = []             # yapay sınamada gerçek yerleşimler karışmasın
S = [("tek devlet → dolar", bool(_say([("A", cer)]))),
     ("içinde B → dolmaz", not _say([("A", cer), ("B", box(14, 14, 16, 16))])),
     ("çevrede B → dolmaz", not _say([("A", cer.difference(box(0, 0, 30, 5))), ("B", box(0, 0, 30, 5))])),
     ("içinde kabile → dolmaz", not _say([("A", cer)], MultiPoint([(15, 15)]))),
     ("1884 öncesi → dolmaz", not _say([("A", cer)], None, "1850-01-01"))]
# ② yapay köprü: iki gövde arasında uzun, iki ucu açık parça · tek gövdeye değen girinti koridor kalır
#    (iki C biçimli gövde karşılıklı; aradaki cep geniş, iki ağzı 0,2° ⇒ derinlik > ağız)
cep = box(1, 1, 7, 7).union(box(3.9, 0, 4.1, 8))
sol, sag = box(0, 0, 3.9, 8).difference(cep), box(4.1, 0, 8, 8).difference(cep)
kop = cep
S.append(("köprü → enklav-bag" if dolgu.KOPRU else "köprü (bayrak kapalı) → eski sonuç",
          dolgu._cins(kop, sol.union(sag), sol.union(sag).buffer(.02)) in
          (("enklav-bag",) if dolgu.KOPRU else ("koridor",))))
uc = Polygon([(0, 0), (6, 0), (6, 6), (0, 6)], [[(2, 1), (3, 1), (3, 5.99), (2, 5.99)]]).difference(box(2, 5, 3, 7))
S.append(("tek gövdede derin girinti → koridor", dolgu._cins(box(2, 1, 3, 6), uc, uc.buffer(.02)) == "koridor"))
dolgu._KBK_BOS = None
dolgu._KBK_EZBER.clear()
for ad, ok in S:
    print("  %s %s" % ("✅" if ok else "🔴", ad))
kotu = sum(not ok for _a, ok in S)

# ③ gerçek kesitler
for yol in sorted(glob.glob(os.path.join(sys.argv[1], "*.pkl"))):
    gun = os.path.basename(yol)[:-4]
    with open(yol, "rb") as f:
        v = pickle.load(f)
    t0 = time.time()
    ek = dolgu._kapali_bosluk(gun, v["govde"], v["dolgu"], KARA, engel(gun))
    top = {}
    for x in ek:
        top[x["kim"]] = top.get(x["kim"], 0) + dolgu._km2(x["g"])
    print("%s  %.1f sn  %d parça  %s" % (gun, time.time() - t0, len(ek), dolgu._KBK_SAYAC))
    for k, a in sorted(top.items(), key=lambda z: -z[1])[:14]:
        b = max((x for x in ek if x["kim"] == k), key=lambda x: dolgu._km2(x["g"]))["g"]
        c = b.representative_point()
        print("     %-28s %9.0f km²  en büyüğü %9.0f km² @ %.1fD %.1fK" % (k, a, dolgu._km2(b), c.x, c.y))
    carp = 0.0
    for x in ek:
        for _k, g in [(q[0], q[1]) for q in v["govde"]] + [(p["kim"], p["g"]) for p in v["dolgu"]]:
            if x["g"].intersects(g):
                carp += dolgu._km2(x["g"].intersection(g))
    print("     dolu toprakla çakışma: %.1f km² (kabul: <1)" % carp)
    kotu += carp >= 1
sys.exit(1 if kotu else 0)
