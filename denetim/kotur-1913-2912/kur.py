# 1913 Kotur ve Bacirge taslak hatlari: adli noktalar + aralarinda sirt izleme; alan ve akarsu gecisi olcusu
import sys, json
sys.path.insert(0, __import__("os").path.dirname(__import__("os").path.abspath(__file__)))
from sirt import *
from shapely.ops import polygonize, substring
def zincir(ps):
    o = []
    for a, b in zip(ps, ps[1:]): o += yol(a, b)[(1 if o else 0):]
    return o
def ne_en_yakin(lon, lat): return nb.project(Point(lon, lat))
def alan(h, ad):
    a, b = nb.project(Point(h[0])), nb.project(Point(h[-1]))
    n = list(substring(nb, a, b).coords)
    p = Polygon(h + n[::-1]).buffer(0)
    tr = km(p.intersection(u["TUR"])).area; ir = km(p.intersection(u["IRN"])).area
    print("%s: hat %.0f km | 1913'te Iran, bugun TR %.0f km2 | 1913'te Osmanli, bugun Iran %.0f km2" % (ad, km(LineString(h)).length, tr, ir))
def dereler(h, ad):
    for lon, lat in h:
        i, j = ij(lon, lat); v = dere[i - r0, j - c0] * .0087
        if v > 25: print("  akarsu gecisi %s %.3f %.3f ustu %.0f km2" % (ad, lat, lon, v))
def yaz(h, tol=.0035): return [[round(x, 4), round(y, 4)] for x, y in LineString(h).simplify(tol).coords]
# KOTUR: NE hatti Hidirbaba/Kurucan guneyine kadar; Kevlik-Haratil arasi dere; Cillik ve Panamerik havzasinin bati sirti; Omer Dagi; Bey Tepe; Boruskhoran geciti
bas = (ne_nokta(38.555)[0], 38.555)
ust = zirve(44.262, 38.520, .8); alt_ = zirve(44.255, 38.462, .8)
cay = (44.2675, 38.5005)
ote = zirve(44.2236, 38.4147, 1.2)          # Mustafatasi (Gölesor) T.
nergis = zirve(44.2368, 38.3256, .8); omer = zirve(44.3433, 38.3226, .8); bey = zirve(44.4356, 38.3346, .8)
bor = ne_nokta(38.262);
kotur = [bas] + zincir([ust, cay, alt_, ote, nergis, omer, bey]) + [bor]
kotur = [bas] + zincir([bas, ust, cay, alt_, ote, nergis, omer, bey, bor])[1:]
alan(kotur, "KOTUR"); dereler(kotur, "Kotur")
# BACIRGE
kot = zirve(44.586, 37.7661); sero = (44.624, 37.7135)
bay = zirve(44.624, 37.6548); har = zirve(44.6449, 37.5617); mir = zirve(44.6789, 37.5311); cal = zirve(44.70, 37.5167)
kam = zirve(44.6584, 37.4812); zin = zirve(44.6651, 37.4029)
for ad, ps in (("Harchin'den", [kot, sero, bay, har, mir, cal, kam, zin]), ("Situv'dan", [kot, sero, bay, zirve(44.6914, 37.5633), cal, zirve(44.6858, 37.4916), kam, zin]), ("yalniz Calacur", [kot, sero, bay, cal, zin])):
    h = zincir(ps); alan(h, "BACIRGE " + ad); dereler(h, ad)
    if ad.startswith("yalniz"): bac = h
json.dump({"kotur": yaz(kotur), "bacirge": yaz(bac)}, open(D + "taslak.json", "w"))
print(len(yaz(kotur)), yaz(kotur)); print(len(yaz(bac)), yaz(bac))
from shapely import contains_xy
H = {"IR": {"Haratil": (44.2952, 38.4948), "Cillik": (44.2461, 38.3983), "Panamerik": (44.2323, 38.3456), "Belecuk": (44.3398, 38.5335), "Razi": (44.3423, 38.4869), "Sero": (44.6427, 37.7275), "Sartak": (44.6304, 37.762), "Behik": (44.6631, 37.7128)}, "TR": {"Kevlik": (44.2397, 38.5083), "Yamanyurt": (44.27275, 38.54474), "Satmanis": (44.16651, 38.47717), "Hanik": (44.4398, 38.3188), "Bajirge": (44.6010, 37.7114)}}
def dogu(h, p):
    L_ = LineString(h); q = L_.interpolate(L_.project(Point(p))); d = L_.project(q); a = L_.interpolate(max(0, d - .004)); b = L_.interpolate(d + .004)
    return "IR" if (b.x - a.x) * (p[1] - a.y) - (b.y - a.y) * (p[0] - a.x) > 0 else "TR"
for t, g in H.items():
    for ad, p in g.items():
        h = kotur if p[1] > 38 else bac; print(ad, "beklenen", t, "bulunan", dogu(h, p), "uzaklik %.1f km" % km(LineString(h)).distance(km(Point(p))))
