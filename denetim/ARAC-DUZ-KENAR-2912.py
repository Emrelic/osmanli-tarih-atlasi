"""B dolgusunun SERBEST (sahipsiz karaya bakan) kenarında uzun düz parçalar."""
# Kullanım: python3 denetim/ARAC-DUZ-KENAR-2912.py <ARAC-KESIT-CEK pkl> [...]  (yalnız okur; depo kökünden)
import sys, os, pickle, math
sys.path.insert(0, os.getcwd() + "/arac")
import dolgu, shapely
from shapely import STRtree
from shapely.geometry import LineString
K = dolgu._kara_yukle(); shapely.prepare(K)
def km(a, b): return math.hypot((a[0]-b[0])*111.32*math.cos(math.radians((a[1]+b[1])/2)), (a[1]-b[1])*111.32)
for f in sys.argv[1:]:
    v = pickle.load(open(f, "rb"))
    hep = [(k, q, 0) for k, g in v["govde"] for q in dolgu._parcalar(g)] + [(d["kim"], q, 1) for d in v["dolgu"] for q in dolgu._parcalar(d["g"])]
    t = STRtree([q for _k, q, _b in hep]); say = {}; uz = []; top = 0
    for n, (k, q, b) in enumerate(hep):
        if not b: continue
        for h in [q.exterior] + list(q.interiors):
            c = list(h.coords);
            # neredeyse aynı doğrultuda ardışık kenarları (sapma ≤1 km) tek düz parça say
            i = 0
            while i < len(c) - 1:
                j = i + 1
                while j + 1 < len(c) and all(LineString([c[i], c[j+1]]).distance(shapely.Point(p)) < .01 for p in c[i+1:j+1]): j += 1
                L = km(c[i], c[j])
                if L >= 40:
                    m = LineString([c[i], c[j]]); o = m.interpolate(.5, True)
                    ser = [m.interpolate(s/10, True).buffer(.03) for s in range(1, 10)]
                    say_s = sum(1 for d in ser if shapely.contains(K, d) and all(hep[z][1].equals(q) for z in t.query(d, predicate="intersects")))
                    if say_s >= 6: uz.append((round(L), k, round(o.x, 2), round(o.y, 2), j - i))
                i = j
    uz.sort(reverse=True)
    print(os.path.basename(f), "serbest düz kenar ≥40 km:", len(uz), "| ≥80:", sum(u[0] >= 80 for u in uz), "| toplam km", sum(u[0] for u in uz), uz[:6])
    print("    #587 kutusu (41-47 D, 38,5-42,5 K):", [u for u in uz if 41 < u[2] < 47 and 38.5 < u[3] < 42.5])
