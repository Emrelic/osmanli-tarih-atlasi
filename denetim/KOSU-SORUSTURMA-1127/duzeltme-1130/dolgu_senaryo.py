# -*- coding: utf-8 -*-
"""dolgu_dene.py'nin senaryoları (bkz. oradaki açıklama). Kullanım: py -I dolgu_senaryo.py <dolgu dizini>"""
import os, sys
sys.argv = [sys.argv[0]] + sys.argv[1:]
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "dolgu_dene.py"), encoding="utf-8").read())

U = unary_union
SONUC = {}
# ── S1: üçlü çekişme — üç tarak, girintileri ortada buluşur ────────────────
A = U([box(27.9, 38.9, 28.0, 41.1), box(28.0, 38.9, 31.5, 39.0),
       box(28.0, 41.0, 29.6, 41.1), box(30.4, 41.0, 31.5, 41.1)])          # ⊐ (doğuya açık)
B = U([box(32.0, 39.4, 32.1, 40.6), box(28.5, 39.4, 32.0, 39.5),
       box(28.5, 40.5, 29.6, 40.6), box(30.4, 40.5, 32.0, 40.6)])          # ⊏ (batıya açık)
C = U([box(29.7, 42.0, 30.3, 42.1), box(29.7, 39.7, 29.8, 42.0),
       box(30.2, 39.7, 30.3, 42.0)])                                       # ⊓ (güneye açık)
g1 = [("a", A), ("b", B), ("c", C)]
iz1 = izgara([(27.95, 40.0), (32.05, 40.0), (30.0, 42.05)], ["a", "b", "c"])
ps, _ = kos(g1, iz1)
SONUC["S1"] = olc("S1 üçlü", ps, g1)
# ── S2: kıvrımlı duvar — a'nın girintisi duvarı aşar; duvar sınırı SADE_TOL altı dişli ──
dis = [(30.0 + (0.009 if i % 2 else 0.0), 37.0 + i * 0.02) for i in range(0, 351)]
dv_a = Polygon(dis + [(35, 44), (35, 37)])
A2 = U([box(28.0, 39.0, 28.1, 41.0), box(28.1, 39.0, 31.0, 39.1), box(28.1, 40.9, 31.0, 41.0)])
g2 = [("a", A2)]
du2 = {"a": dv_a}
ps, _ = kos(g2, izgara([(28.05, 40.0)], ["a"]), du2)
SONUC["S2"] = olc("S2 duvar", ps, g2, du2)
# ── S3: çekişmeli alanda a'nın duvarı ───────────────────────────────────────
B3 = U([box(32.0, 38.8, 32.1, 41.2), box(29.0, 38.8, 32.0, 38.9), box(29.0, 41.1, 32.0, 41.2)])
g3 = [("a", A2), ("b", B3)]
du3 = {"a": box(29.3, 37, 29.9, 43)}
ps, _ = kos(g3, izgara([(28.05, 40.0), (32.05, 40.0)], ["a", "b"]), du3)
SONUC["S3"] = olc("S3 duvar adayı", ps, g3, du3, bolge=box(29.3, 39.1, 29.9, 40.9))
# ── S4: delik talebi — a'nın deliğinde ESIK altı C biçimli b ────────────────
A4 = box(23, 33, 37, 47).difference(box(26, 36, 34, 44))      # delik 8°: kapanış (2r) dolduramaz
kol = 0.003
Cb = U([box(29, 39, 31, 39 + kol), box(29, 41 - kol, 31, 41), box(29, 39, 29 + kol, 41)])
g4 = [("a", A4), ("b", Cb)]
print("S4 b alanı %.0f km² (ESIK %.0f)" % (KM(Cb), dolgu.ESIK_KM2))
ps, _ = kos(g4, izgara([(30.5, 40.0), (20.5, 40.0)], ["a", "b"]))   # deliğin hücreleri a'nın
SONUC["S4"] = olc("S4 delik", ps, g4, bolge=box(26, 36, 34, 44))
print("SAYAÇ:", {k: (round(v) if isinstance(v, float) else v) for k, v in dolgu.SAYAC.items()})
