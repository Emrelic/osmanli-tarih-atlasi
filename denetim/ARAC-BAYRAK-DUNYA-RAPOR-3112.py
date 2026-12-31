# -*- coding: utf-8 -*-
"""ARAC-BAYRAK-DUNYA-3112.py çıktısını okur: BIT devirleri, silinen kırıntılar, eksklavlar, sahiplik farkı.

  python3 denetim/ARAC-BAYRAK-DUNYA-RAPOR-3112.py <ağaç> <kapali.pkl> <acik.pkl> <rapor.json>
"""
import json, math, os, pickle, sys

AG, KP, AC, CIK = sys.argv[1:5]
sys.path.insert(0, os.path.join(AG, "arac"))
import shapely
from shapely import STRtree
from shapely.geometry import Point, Polygon
from shapely.ops import unary_union
import dolgu
import gun as _g

gn = _g.gun
# ad: (lon, lat) — kopuk olduğu bilinen küçük topraklar; hangi günde kimin olduğu veriden okunur
EKS = {
 "Ceuta": (-5.32, 35.89), "Melilla": (-2.94, 35.29), "Cebelitarık": (-5.35, 36.13), "Dubrovnik": (18.11, 42.65), "Büsingen": (8.69, 47.70),
 "Campione": (8.97, 45.97), "Kaliningrad": (20.51, 54.71), "Kabinda": (12.35, -5.1), "Nahçıvan": (45.41, 39.21), "San Marino": (12.45, 43.94),
 "Monako": (7.42, 43.735), "Vatikan": (12.453, 41.903), "Llívia": (1.98, 42.465), "Baarle-Hertog": (4.93, 51.44), "Jungholz": (10.45, 47.575),
 "Benevento": (14.78, 41.13), "Pontecorvo": (13.67, 41.46), "Avignon": (4.81, 43.95), "Orange": (4.81, 44.14), "Orbetello": (11.21, 42.44), "Piombino": (10.52, 42.93),
 "Neuchâtel": (6.93, 46.99), "Hechingen": (8.96, 48.35), "Birkenfeld": (7.17, 49.65), "Calais": (1.86, 50.95), "Gvadar": (62.32, 25.12), "Oecusse": (124.37, -9.2),
 "Pondişeri": (79.83, 11.93), "Karikal": (79.83, 10.92), "Mahé": (75.53, 11.70), "Yanaon": (82.21, 16.73), "Çandernagor": (88.37, 22.87), "Goa": (73.9, 15.5),
 "Daman": (72.85, 20.41), "Diu": (70.98, 20.71), "Walvis Körfezi": (14.51, -22.95), "Río Muni": (9.77, 1.86), "Makao": (113.54, 22.19), "Hong Kong": (114.16, 22.3),
 "Port Arthur": (121.25, 38.81), "Weihaiwei": (122.12, 37.5), "Tanca": (-5.81, 35.77), "Ifni": (-10.17, 29.38), "Adakale": (22.46, 44.72), "Zadar": (15.23, 44.12),
 "Kotor": (18.77, 42.42), "Split": (16.44, 43.51), "Neum": (17.61, 42.92), "Musandam": (56.25, 26.18), "Madha": (56.33, 25.28), "Temburong": (115.1, 4.7),
 "Danzig": (18.65, 54.35), "Batı Berlin": (13.3, 52.5), "Fergana Soh": (71.13, 39.96), "Voruh": (70.58, 39.85), "Şahimerdan": (71.8, 39.99), "Karaki (Tığnas)": (44.96, 40.65),
 "Kuçhişar (Dahagram)": (88.95, 26.3), "Osogovo": (22.4, 42.1), "Lefkoşa Dhekelia": (33.75, 34.98), "Akrotiri": (32.95, 34.6), "St. Pierre": (-56.18, 46.78)}


def km2(g):
    if g is None or g.is_empty: return 0.0
    t = 0.0
    for p in getattr(g, "geoms", [g]):
        if p.geom_type in ("MultiPolygon", "GeometryCollection"): t += km2(p)
        elif p.geom_type == "Polygon":
            x0, y0, x1, y1 = p.bounds
            if y1 - y0 > 4:
                m = (y0 + y1) / 2
                t += km2(p.intersection(shapely.box(x0, y0, x1, m))) + km2(p.intersection(shapely.box(x0, m, x1, y1)))
            else: t += p.area * 111.32 ** 2 * math.cos(math.radians(p.centroid.y))
    return t


def ac(yol):
    with open(yol, "rb") as f: v = pickle.load(f)
    s = open(yol[:-4] + ".dolgu.js", encoding="utf-8").read()
    al = {}
    for ad in ("DOLGU", "DOLGU_PARCALAR", "DOLGU_PARCA_HALKA"):
        i = s.index("window.%s = " % ad) + len("window.%s = " % ad)
        al[ad] = json.JSONDecoder().raw_decode(s, i)[0]
    v["dolgu"] = [(r["f"], r["t"], r["k"], r["c"], dolgu._coz(r["p"], al["DOLGU_PARCALAR"], al["DOLGU_PARCA_HALKA"])) for r in al["DOLGU"]]
    return v


K, A = ac(KP), ac(AC)
G, YER, PT = A["gunler"], A["yer"], A["petek"]


def kesit(V, g):
    n = gn(g); a, b = {}, {}
    for f, t, k, q in V["govde"]:
        if gn(f) <= n < gn(t) and k != "__KIRINTI__": a.setdefault(k, []).append(q)
    for f, t, k, c, q in V["dolgu"]:
        if gn(f) <= n < gn(t): b.setdefault((k, c), []).append(q)
    return {k: shapely.make_valid(unary_union(x)) for k, x in a.items()}, {k: shapely.make_valid(unary_union(x)) for k, x in b.items()}


def nokta_kim(kes, p):
    a, b = kes
    r = sorted({k for k, q in a.items() if q.dwithin(p, 0.02)})
    return r or sorted({"%s (%s)" % k for k, q in b.items() if q.dwithin(p, 0.02)})


def yazili(y, g):
    n = gn(g)
    for al in ("d", "v"):
        if any(gn(p["f"]) <= n < gn(p["t"]) for p in y[al]): return "OSMANLI"
    return next((p["d"] for p in y["s"] if gn(p["f"]) <= n < gn(p["t"])), None)


R = {"gun": {}, "bit": [], "kirinti": [], "eksklav": {}}
for g in G:
    n, ko, ao = gn(g), kesit(K, g), kesit(A, g)
    top = lambda kes, i: sum(km2(q) for q in kes[i].values())
    cins = {}
    for (k, c), q in ao[1].items(): cins[c] = cins.get(c, 0) + km2(q)
    cinsk = {}
    for (k, c), q in ko[1].items(): cinsk[c] = cinsk.get(c, 0) + km2(q)
    # yerleşimini kaybeden: o gün sahibi yazılı ve sahnede olan nokta, açıkken sahibinin toprağında mı
    kayip = {"kapali": [], "acik": []}
    for ad, V, kes in (("kapali", K, ko), ("acik", A, ao)):
        dv = set(V["devir"][g])
        for i, y in enumerate(YER):
            s = yazili(y, g)
            if s in (None, "__BOSLUK__") or i in dv or PT[i] is None: continue
            p = Point(y["lon"], y["lat"])
            ql = [kes[0].get(s)] + [q for (k, c), q in kes[1].items() if k == s]
            if not any(q is not None and q.dwithin(p, 0.05) for q in ql): kayip[ad].append("%s [%s]" % (y["ad"], s))
    # açıkta gövde × dolgu çakışması
    dl = [q for q in ao[1].values()]; gv = [q for q in ao[0].values()]
    t = STRtree(gv); cak = 0.0
    for q in dl:
        for j in t.query(q, predicate="intersects"): cak += km2(shapely.make_valid(q.intersection(gv[int(j)])))
    R["gun"][g] = {"govde_km2": [round(top(ko, 0)), round(top(ao, 0))], "dolgu_km2": [round(top(ko, 1)), round(top(ao, 1))],
                   "cins_kapali": {k: round(v) for k, v in cinsk.items()}, "cins_acik": {k: round(v) for k, v in cins.items()},
                   "dolgu_govde_cakisma_km2": round(cak), "yeni_kayip_yerlesim": sorted(set(kayip["acik"]) - set(kayip["kapali"])),
                   "duzelen_yerlesim": sorted(set(kayip["kapali"]) - set(kayip["acik"])), "devletsiz_kalan": sorted(set(ko[0]) - set(ao[0]))}
    # BIT devirleri
    for uye, kim, pay in A["bit"].get(g, []):
        U = shapely.make_valid(unary_union([PT[i] for i in uye]))
        verildi = pay >= 0.8
        al = {}
        for k, q in ao[0].items():
            if q.intersects(U):
                y = km2(shapely.make_valid(q.intersection(U)))
                e = km2(shapely.make_valid(ko[0][k].intersection(U))) if k in ko[0] else 0.0
                if y - e >= 1: al[k] = round(y - e)
        # Ⓑ'de yeni boyanan (kapalıyken de dolguyla kapanıyor muydu)
        ob = unary_union([q.intersection(U) for q in list(ko[0].values()) + list(ko[1].values()) if q.intersects(U)] or [Polygon()])
        c = U.centroid
        R["bit"].append({"gun": g, "yer": [YER[i]["ad"] for i in uye][:8], "yer_n": len(uye), "lon": round(c.x, 2), "lat": round(c.y, 2), "aday_alici": kim,
                         "pay": round(pay, 2), "devredildi": verildi, "petek_km2": round(km2(U)), "kazanan_km2": dict(sorted(al.items(), key=lambda z: -z[1])[:5]),
                         "kapaliyken_boyali_km2": round(km2(shapely.make_valid(ob)))})
    # kırıntılar
    for (did, f), ps in A["kirinti"].items():
        if f != g: continue
        for p in ps:
            c = p.representative_point()
            alan = km2(p)
            alici = {}
            for (k, ci), q in ao[1].items():
                if q.intersects(p): alici["%s (%s)" % (k, ci)] = km2(shapely.make_valid(q.intersection(p)))
            yk = sorted((math.hypot((x - c.x) * math.cos(math.radians(c.y)), y - c.y) * 111.32, ad) for ad, (x, y) in EKS.items())[:1]
            i = min(range(len(YER)), key=lambda j: math.hypot((YER[j]["lon"] - c.x) * math.cos(math.radians(c.y)), YER[j]["lat"] - c.y))
            R["kirinti"].append({"gun": g, "devlet": did, "lon": round(c.x, 3), "lat": round(c.y, 3), "km2": round(alan, 1),
                                 "alici": max(alici, key=alici.get) if alici else None, "en_yakin_yerlesim": YER[i]["ad"], "eksklav": yk[0][1], "eksklav_km": round(yk[0][0]),
                                 "eksklav_icinde": bool(p.dwithin(Point(*EKS[yk[0][1]]), 0.02)), "wkt": shapely.to_wkt(p.simplify(0.02), rounding_precision=2)})
    for ad, xy in EKS.items():
        p = Point(*xy)
        R["eksklav"].setdefault(ad, {})[g] = {"kapali": nokta_kim(ko, p), "acik": nokta_kim(ao, p)}
R["bit"].sort(key=lambda r: -r["petek_km2"])
R["kirinti"].sort(key=lambda r: -r["km2"])
json.dump(R, open(CIK, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
for g, r in R["gun"].items(): print(g, json.dumps(r, ensure_ascii=False)[:1500])
print("\nBIT ilk 20 (devredilen):")
for r in [r for r in R["bit"] if r["devredildi"]][:20]: print(r["gun"], r["petek_km2"], "km2", r["yer"][:4], r["yer_n"], "→", r["aday_alici"], r["pay"], r["kazanan_km2"], "| kapalıyken boyalı", r["kapaliyken_boyali_km2"])
print("\nKIRINTI:", len(R["kirinti"]), "parça", round(sum(r["km2"] for r in R["kirinti"])), "km2; alıcısız", sum(1 for r in R["kirinti"] if not r["alici"]))
for r in R["kirinti"]:
    if r["eksklav_km"] <= 40: print("  EKSKLAV YAKINI", {k: r[k] for k in r if k != "wkt"})
print("\nEKSKLAV noktasında fark:")
for ad, x in R["eksklav"].items():
    for g, v in x.items():
        if v["kapali"] != v["acik"]: print("  ", ad, g, v["kapali"], "→", v["acik"])
