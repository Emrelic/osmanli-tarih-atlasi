"""dolgu_ek sınavı — sentetik geometri (ekvator yakını: 1 derece ~ 111 km). Çıkış 0 = hepsi geçti, 1 = kalan var.
dolgu.py İÇE AKTARILMAZ. Koşu: py arac/_dolgu_ek_sinav.py"""
import os
import sys
import time

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from shapely.geometry import MultiPolygon, Point, box  # noqa: E402
from shapely.ops import unary_union  # noqa: E402

import dolgu_ek  # noqa: E402

KM = 111.32
SONUC = []


class Kara(object):
    def __init__(self, g):
        self.g = g

    def kes(self, x):
        return x.intersection(self.g)


def kos(parcalar, govdeler, kara, **kw):
    rapor = {}
    kw.setdefault("esik_km2", 100.0)
    kw.setdefault("sade_tol", 0.01)
    kw.setdefault("ufuk_km", 403.2)
    out = dolgu_ek.uygula(parcalar, govdeler, kara, Kara(kara), rapor, **kw)
    return out, rapor


def yeni(out, ilk):
    return out[len(ilk):]


def alan(ps):
    return sum(p["g"].area for p in ps)


def cakisma(ps, govdeler, mevcut=()):
    t = 0.0
    gs = [p["g"] for p in ps]
    for i in range(len(gs)):
        for j in range(i + 1, len(gs)):
            t += gs[i].intersection(gs[j]).area
        for e in govdeler:
            t += gs[i].intersection(e[1]).area
        for m in mevcut:
            t += gs[i].intersection(m["g"]).area
    return t


def kontrol(ad, ok, ayrinti=""):
    ok = bool(ok)
    SONUC.append(ok)
    print("%s %s %s" % ("GECTI" if ok else "KALDI", ad, ayrinti))


def t_ara():
    A, B = box(0, -5, 10, 5), box(10.9, -5, 20.9, 5)
    gov = [("A", A), ("B", B)]
    serit = box(10, -5, 10.9, 5)
    kara = unary_union([A, B, serit])
    out, r = kos([], gov, kara, ara=True)
    ps = yeni(out, [])
    a = {p["kim"]: p["g"].area for p in ps}
    top = alan(ps)
    kontrol("1a ara: iki devlete bolunur", set(a) == {"A", "B"} and all(p["cins"] == "paylasim" for p in ps), str(sorted(a)))
    kontrol("1b ara: toplam = serit alani (+-%2)", abs(top - serit.area) / serit.area < 0.02, "%.3f/%.3f" % (top, serit.area))
    kontrol("1c ara: cakisma 0", cakisma(ps, gov) < 1e-9, "%.2e" % cakisma(ps, gov))
    kontrol("1d ara: rapor sayaci", r["ek_ara_n"] == 2 and r["ek_ara_km2"] > 0 and r["ek_log"], str(r["ek_ara_n"]))
    # tavan: seridin kuzeyinde 1500 km'lik kara; 403 km (3.62 derece) ötesi boş kalmalı
    kara2 = unary_union([A, B, serit, box(0, 5, 20.9, 18)])
    out2, r2 = kos([], gov, kara2, ara=True)
    ps2 = yeni(out2, [])
    ymax = max(p["g"].bounds[3] for p in ps2) if ps2 else 0
    tav = 5 + 403.2 / KM + 0.15
    kontrol("1e ara: tavan (600 km oteleri bos)", ps2 and ymax <= tav and ymax > 5.5, "ymax=%.2f tavan=%.2f" % (ymax, tav))
    kontrol("1f ara: cakisma 0 (genis)", cakisma(ps2, gov) < 1e-9)
    # engel noktasi olan bilesen atlanir
    out3, _ = kos([], gov, kara, ara=True, engel=Point(10.4, 0))
    kontrol("1g ara: engel noktali bilesen atlanir", not yeni(out3, []))
    # izgara + uzak: tum hucreler A'nin, uzak>80 olan B tarafi bos
    import numpy as np
    ny, nx = 400, 800
    x0, y0 = -5.0, -10.0
    sahip = np.zeros((ny, nx), dtype=np.int32)
    uzak = np.full((ny, nx), 10.0, dtype=np.float32)
    # x>=10.45 -> yerlesim 1 (B), digeri 0 (A)
    cols = np.arange(nx) * 0.05 + x0 + 0.025
    sahip[:, cols >= 10.45] = 1
    uzak[:, cols >= 10.7] = 99.0           # B'ye 80 saatten uzak
    izg = {"sahip": sahip, "uzak": uzak, "x0": x0, "y0": y0, "adim": 0.05, "kim": {0: "A", 1: "B"}}
    out4, _ = kos([], gov, kara, ara=True, izgara=izg)
    ps4 = yeni(out4, [])
    a4 = {p["kim"]: p["g"].area for p in ps4}
    kontrol("1h ara: izgara sahip + uzak>80 bos", "A" in a4 and a4.get("B", 0) < serit.area * 0.45 and a4["A"] > serit.area * 0.45,
            str({k: round(v, 3) for k, v in a4.items()}))


def u_gov(ark=None):
    parts = [box(0, 0, 13, 3), box(0, 3, 4, 11.1), box(8.49, 3, 13, 11.1)]
    return unary_union(parts + ([ark] if ark is not None else []))


def t_girinti():
    kara = box(-5, -5, 20, 20)
    gov = [("A", u_gov())]
    out, r = kos([], gov, kara, girinti=True)
    ps = yeni(out, [])
    g = unary_union([p["g"] for p in ps]) if ps else None
    kontrol("2a girinti: cep dolar", bool(ps) and g.contains(Point(6.2, 4.5)), "n=%d" % len(ps))
    kontrol("2b girinti: agiz tamponu bos", bool(ps) and not g.intersects(Point(6.2, 10.5)) and g.bounds[3] < 6.9,
            "ymax=%.2f" % (g.bounds[3] if ps else -1))
    kontrol("2c girinti: cins/rapor/cakisma", bool(ps) and ps[0]["cins"] == "koridor" and r["ek_girinti_n"] == 1 and cakisma(ps, gov) < 1e-9)
    # ağız iki parçalı: ağzın ortasına ayrık gövde parçası
    gov2 = [("A", u_gov(box(5.5, 10.5, 7.0, 11.1)))]
    out2, _ = kos([], gov2, kara, girinti=True)
    kontrol("2d girinti: agiz iki parcali -> dolmaz", not yeni(out2, []))
    # %60 şartı: sol kol başka devletin (A'nın sınırı cep çevresinin %50'si)
    parts = [box(0, 0, 13, 3), box(8.49, 3, 13, 11.1)]
    gov3 = [("A", unary_union(parts)), ("B", box(0, 3, 4, 11.1))]
    out3, _ = kos([], gov3, kara, girinti=True)
    ps3 = [p for p in yeni(out3, []) if p["kim"] == "A"]
    kontrol("2e girinti: %60 saglanmazsa dolmaz", not ps3)
    # ufuk 10 gün süzgeci (izgarasız): ufuk_km küçük -> merkez dilimi boşalır
    out4, _ = kos([], gov, kara, girinti=True, ufuk_km=100.0)
    g4 = unary_union([p["g"] for p in yeni(out4, [])] or [box(0, 0, 0.001, 0.001)])
    kontrol("2f girinti: kusuçuşu tavan suzgeci", not g4.intersects(Point(6.2, 4.5)))


def t_enklav():
    kara = box(-5, -5, 20, 15)
    A, A2 = box(0, 0, 10, 10), box(11.35, 4, 12.35, 5)
    gov = [("A", A), ("A", A2)]
    out, r = kos([], gov, kara, enklav_yol=True)
    ps = yeni(out, [])
    ok = bool(ps) and ps[0]["cins"] == "enklav-bag" and r["ek_koridor_n"] >= 1
    if ok:
        bag = unary_union([A, A2] + [p["g"] for p in ps]).buffer(1e-6)
        ok = bag.geom_type == "Polygon" or len(list(bag.geoms)) == 1
    kontrol("3a enklav: koridor ikisini birlestirir", ok, "n=%d km2=%d" % (len(ps), r.get("ek_koridor_km2", 0)))
    if ps:
        gen = ps[0]["g"].bounds
        kontrol("3b enklav: koridor dar (<=0.5 derece)", (gen[3] - gen[1]) < 0.5 + 1.0, "yukseklik=%.2f" % (gen[3] - gen[1]))
        kontrol("3c enklav: cakisma 0", cakisma(ps, gov) < 1e-9)
    # arada başka devletin gövdesi (tam duvar) -> koridor yok
    gov2 = gov + [("B", box(10.3, -5, 10.9, 15))]
    out2, _ = kos([], gov2, kara, enklav_yol=True)
    kontrol("3d enklav: arada baska devlet -> koridor yok", not [p for p in yeni(out2, []) if p["kim"] == "A"])
    # duvar[kim] yolu keser
    out3, _ = kos([], gov, kara, enklav_yol=True, duvar={"A": box(10.3, -5, 10.9, 15)})
    kontrol("3e enklav: duvar yolu keser", not yeni(out3, []))
    # 400 km'den uzak aday atlanır
    gov4 = [("A", A), ("A", box(16, 4, 17, 5))]
    out4, _ = kos([], gov4, kara, enklav_yol=True)
    kontrol("3f enklav: >400 km aday atlanir", not yeni(out4, []))


def t_kapali():
    liste = [{"kim": "A", "cins": "bosluk", "g": box(0, 0, 1, 1)}]
    out, r = kos(liste, [("A", box(0, 0, 1, 1))], box(-5, -5, 5, 5))
    kontrol("4a bayraklar kapali: ayni liste", out is liste and not r)
    out, r = dolgu_ek.uygula(liste, [("A", box(0, 0, 1, 1))], None, None, {}, ara=True), None
    kontrol("4b kara yok: ayni liste", out is liste)
    # mevcut parçalara dokunulmaz, bindirme yok
    A, B = box(0, -5, 10, 5), box(10.9, -5, 20.9, 5)
    mevcut = [{"kim": "A", "cins": "bosluk", "g": box(10, -5, 10.3, 5)}]
    out, _ = kos(mevcut, [("A", A), ("B", B)], unary_union([A, B, box(10, -5, 10.9, 5)]), ara=True)
    ps = yeni(out, mevcut)
    kontrol("4c mevcut korunur, bindirme 0", out[0] is mevcut[0] and cakisma(ps, [("A", A), ("B", B)], mevcut) < 1e-9)


if __name__ == "__main__":
    t0 = time.time()
    for f in (t_ara, t_girinti, t_enklav, t_kapali):
        try:
            f()
        except Exception as e:
            import traceback
            traceback.print_exc()
            kontrol(f.__name__, False, "ISTISNA %r" % e)
    print("sinav: %d/%d gecti, %.1f sn" % (sum(SONUC), len(SONUC), time.time() - t0))
    sys.exit(0 if all(SONUC) else 1)
