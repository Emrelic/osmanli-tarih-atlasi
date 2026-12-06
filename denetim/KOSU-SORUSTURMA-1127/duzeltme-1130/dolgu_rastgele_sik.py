# -*- coding: utf-8 -*-
"""Rastgele çok devletli kesitler: her devlet bir ya da iki rastgele 'tarak' (girintili gövde), bazılarına
delik, bazılarına duvar. Ölçü: dolgu × dolgu kalın çakışma ve duvar aşımı. Kullanım: py -I dolgu_rastgele.py <dolgu dizini> [tohum sayısı]"""
import os, sys, random, time
sys.argv = [sys.argv[0]] + sys.argv[1:2]
N = int(sys.argv[2]) if len(sys.argv) > 2 else 8
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "dolgu_dene.py"), encoding="utf-8").read())
N = int(os.environ.get("TOHUM", "8"))
U = unary_union


def tarak(rnd, cx, cy):
    rnd.random()
    w, h = rnd.uniform(1.0, 3.0), rnd.uniform(1.0, 2.5)
    k = rnd.uniform(0.05, 0.2)
    yon = rnd.choice("dbkg")
    if yon == "d":    # doğuya açık
        p = [box(cx, cy, cx + k, cy + h), box(cx, cy, cx + w, cy + k), box(cx, cy + h - k, cx + w, cy + h)]
    elif yon == "b":
        p = [box(cx + w - k, cy, cx + w, cy + h), box(cx, cy, cx + w, cy + k), box(cx, cy + h - k, cx + w, cy + h)]
    elif yon == "k":  # kuzeye açık
        p = [box(cx, cy, cx + w, cy + k), box(cx, cy, cx + k, cy + h), box(cx + w - k, cy, cx + w, cy + h)]
    else:
        p = [box(cx, cy + h - k, cx + w, cy + h), box(cx, cy, cx + k, cy + h), box(cx + w - k, cy, cx + w, cy + h)]
    return U(p)


top = {"cak_n": 0, "cak_km": 0.0, "dv": 0.0}
for tohum in range(N):
    rnd = random.Random(tohum)
    govdeler, dolu = [], Polygon()
    noktalar, kimler = [], []
    for d in range(rnd.randint(6, 9)):
        kim = "d%d" % d
        for _ in range(rnd.randint(1, 2)):
            for _deneme in range(40):
                g = tarak(rnd, rnd.uniform(28.5, 31.5), rnd.uniform(38.5, 41))
                if not g.intersects(dolu.buffer(0.05)):
                    break
            else:
                continue
            if rnd.random() < 0.2:              # delikli kalın gövde
                g = U([g, g.envelope.buffer(0.3).difference(g.envelope.buffer(0.15))])
                if g.intersects(dolu.buffer(0.05)):
                    continue
            dolu = U([dolu, g])
            govdeler.append((kim, g))
            c = g.representative_point()
            noktalar.append((c.x, c.y))
            kimler.append(kim)
    duvar = {}
    for kim in sorted({k for k, _g in govdeler}):
        if rnd.random() < 0.4:
            x = rnd.uniform(27, 33)
            dis = [(x + (0.009 if i % 2 else 0.0), 35.0 + i * 0.02) for i in range(0, 451)]
            duvar[kim] = Polygon(dis + [(40, 44), (40, 35)]) if rnd.random() < 0.5 else \
                Polygon(dis + [(20, 44), (20, 35)])
    t0 = time.time()
    ps, rap = kos(govdeler, izgara(noktalar, kimler, tavan=rnd.choice([None, 1.0])), duvar or None)
    cak, kalin, dv, _b = olc("tohum %d (%d gövde, %d parça, %.1f sn)" % (tohum, len(govdeler), len(ps), time.time() - t0),
                             ps, govdeler, duvar)
    top["cak_n"] += len(kalin)
    top["cak_km"] += sum(kalin.values())
    top["dv"] += dv
print("TOPLAM: kalın çakışma %d çift-türü / %.0f km² · duvar aşımı %.1f km²" % (top["cak_n"], top["cak_km"], top["dv"]))
