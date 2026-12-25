# -*- coding: utf-8 -*-
"""SINIR-DUNYA B, EMRELIC: 137 CShapes olayi, YENI haritada once/sonra gunu sahip (boya) olcumu.

Kullanim (depo kokunden; once iki govde dosyasi coz-c):
  py -X utf8 denetim/SINIR-DUNYA-1223/emrelic_b.py <olaylar.tsv> <CShapes-2.0.geojson> <ara.json>
Yalniz okur. Olcum: degisen alandan izgara ornek noktasi (kara), her noktada CShapes sahibi (g0,g1) ile
atlas boyasi karsilastirilir; ayni noktalarda/alandaki yerlesimlerin VERI zinciri de okunur (BAYAT/VERI ayrimi).
"""
import contextlib, csv, datetime as dt, glob, io, json, os, subprocess, sys
import numpy as np

sys.path.insert(0, os.path.abspath("arac"))
import shapely
from shapely import STRtree, make_valid, prepare
from shapely.geometry import Point, box, shape, Polygon, LineString
from shapely.ops import unary_union
import denetle
with contextlib.redirect_stdout(io.StringIO()):
    import girdi
    Y = girdi.yukle()
Y = Y[0] if isinstance(Y, tuple) else Y
Y = [y for y in Y if y.get("lat") is not None and y.get("lon") is not None]
from cshapes_eslesme import OVR

OLAY, CS, ARA = sys.argv[1:4]
GUN = dt.timedelta(days=1)


def node(dosyalar, ifade):
    js = ("const fs=require('fs'),vm=require('vm');const w={};w.window=w;vm.createContext(w);"
          "for(const f of process.argv.slice(1)){vm.runInContext(fs.readFileSync(f,'utf8'),w)}"
          "const window=w;process.stdout.write(JSON.stringify(eval(" + json.dumps(ifade) + ")))")
    r = subprocess.run(["node", "-e", js] + dosyalar, capture_output=True, check=True)
    return json.loads(r.stdout.decode("utf-8"))


DV = node(["data/devletler.js"], "window.DEVLETLER.filter(d=>d&&d.id).map(d=>[d.id,d.harita||d.id,d.tabi||null,d.f||'',d.t||''])")
ALIAS = {i: h for i, h, _, _, _ in DV}
TABI = {i: [(p.get("f") or "-9999", p.get("t") or "9999") for p in t if p.get("ust") == "osmanli"]
        for i, _, t, _, _ in DV if isinstance(t, list)}
HATLAR = node(sorted(glob.glob("data/d_sinirlar*.js")),
              "Object.keys(window).filter(k=>/^D_SINIRLAR/.test(k)).flatMap(k=>window[k]).filter(d=>d&&d.hat)")


def anahtar(x):
    if x in ("osmanli", "OSMANLI"):
        return "OSMANLI"
    return ALIAS.get(x, x)


# emrelic_olaylar.py U sozlugundeki ek kimlikler (ayni dosyadan okunur, kopyalanmaz)
src = subprocess.run(["git", "show", "origin/sinir-dunya-emrelic-1223:denetim/SINIR-DUNYA-1223/emrelic_olaylar.py"],
                     capture_output=True, check=True).stdout.decode("utf-8")
U = eval(src[src.index("U = {") + 4: src.index("# iki bolgeye de dokunan")].strip())

OL = list(csv.DictReader(open(OLAY, encoding="utf-8"), delimiter="\t", quoting=csv.QUOTE_NONE))

CSF = json.load(open(CS, encoding="utf-8"))["features"]
REC = []
for f in CSF:
    p = f["properties"]
    REC.append((dt.date(p["gwsyear"], p["gwsmonth"], p["gwsday"]), dt.date(p["gweyear"], p["gwemonth"], p["gweday"]),
                p["gwcode"], p["cntry_name"], f["geometry"]))
del CSF
_G = {}


def geo(i):
    if i not in _G:
        _G[i] = make_valid(shape(REC[i][4]))
    return _G[i]


KIMLIK = {}
for r in OL:
    k = int(r["gwcode"])
    KIMLIK.setdefault(k, set()).update(x for x in r["atlas_idleri"].split("|") if x)
for k, v in U.items():
    KIMLIK.setdefault(k, set()).update(v[2])
for k, v in OVR.items():
    try:
        k = int(k)
    except (TypeError, ValueError):
        continue
    xs = v if isinstance(v, (list, tuple, set)) else [v]
    KIMLIK.setdefault(k, set()).update(x for x in xs if isinstance(x, str) and x in ALIAS)
# CShapes'te cikan ama olay listesinde kimligi olmayan komsu ulkeler
EK = {365: ["rusya", "sovyet-rusya", "rusya-gecici-hukumet", "sovyetler-birligi", "rusya-federasyonu"],
      2: ["abd"], 200: ["ingiltere", "buyuk-britanya", "birlesik-krallik"], 220: ["fransa"], 325: ["italya-kralligi"],
      350: ["yunanistan"], 355: ["bulgaristan"], 360: ["romanya"], 211: ["belcika"], 210: ["hollanda"],
      235: ["portekiz"], 230: ["ispanya"], 255: ["almanya"]}
# atlasin bilincli boya secimleri (somurge = metropol/ust yapi anahtari); ilk kosuda eslesme eksigi cikti
EK.update({620: ["italya", "italya-kralligi"], 823: ["ingiltere"], 824: ["ingiltere"],
           821: ["ingiliz-malaya"], 822: ["ingiliz-malaya"], 8201: ["ingiliz-malaya"], 8202: ["ingiliz-malaya"],
           8203: ["ingiliz-malaya"], 811: ["fransiz-cinhindi"], 812: ["fransiz-cinhindi"],
           6511: ["misir-kralligi", "misir-cumhuriyeti", "birlesik-arap-cumhuriyeti"], 851: ["hollanda"]})
for k, v in EK.items():
    KIMLIK.setdefault(k, set()).update(x for x in v if x in ALIAS)

kara = make_valid
LAND = []
for f in json.load(open("veri-kaynak/ne_10m_land.geojson", encoding="utf-8"))["features"]:
    g = shape(f["geometry"])
    for p in getattr(g, "geoms", [g]):
        LAND.append(p if p.is_valid else make_valid(p))
LT = STRtree(LAND)
AKUTU = unary_union([Polygon([(26, 30), (26, 40.5), (41, 41.5), (50, 41), (50, 30)]),
                     Polygon([(48, 30), (48, 50), (62, 55), (90, 50), (120, 54), (180, 55), (180, 25), (48, 25)]),
                     Polygon([(38, 38), (38, 43.6), (50, 43.6), (50, 38)])])
DIS = {200, 220, 325, 350, 355, 365}
ynok = shapely.points([(y["lon"], y["lat"]) for y in Y])
YT = STRtree(ynok)


def kayit_bul(kod, gun, bitis):
    for i, r in enumerate(REC):
        if r[2] == kod and (r[1] if bitis else r[0]) == gun:
            return i
    return None


def aktifler(gun):
    return [i for i, r in enumerate(REC) if r[0] <= gun <= r[1]]


def sahipler(pts, gun, yon=0):
    """noktanin CShapes sahibi; yon=-1/+1 ise 30 gunden kisa kayit bosluklari geriye/ileriye doldurulur
    (or. SSCB kaydi 1991-12-21'de biter, halefler 12-26'da baslar)."""
    out = _sahipler(pts, gun)
    if yon:
        for k in (3, 6, 10, 15, 30):
            bos = [i for i, v in enumerate(out) if v is None]
            if not bos:
                break
            ek = _sahipler([pts[i] for i in bos], gun + yon * k * GUN)
            for i, v in zip(bos, ek):
                out[i] = v
    return out


def _sahipler(pts, gun):
    ids = aktifler(gun)
    t = STRtree([geo(i) for i in ids])
    out = [None] * len(pts)
    a, b = t.query(pts, predicate="intersects")
    for x, y in zip(a, b):
        out[x] = REC[ids[y]][2]
    return out


def ornekle(g, n=500):
    """degisen alandan kara ornek noktalari; ince siyiriklar 0.05 derece erozyonla atilir."""
    e = g.buffer(-0.05)
    eroz = True
    if e.is_empty or e.area < 0.02 * g.area:
        e, eroz = g, False
    x0, y0, x1, y1 = e.bounds
    s = max((e.area / n) ** 0.5, 0.01)
    prepare(e)
    xs, ys = np.meshgrid(np.arange(x0 + s / 2, x1, s), np.arange(y0 + s / 2, y1, s))
    P = shapely.points(xs.ravel(), ys.ravel())
    P = P[shapely.contains(e, P)]
    if len(P):
        a, _ = LT.query(P, predicate="intersects")
        P = P[np.unique(a)]
    if len(P) < 3:
        parc = sorted(getattr(e, "geoms", [e]), key=lambda p: -p.area)[:5]
        ek = np.array([p.representative_point() for p in parc if not p.is_empty], dtype=object)
        if len(ek):
            a, _ = LT.query(ek, predicate="intersects")
            P = np.concatenate([P, ek[np.unique(a)]]) if len(P) else ek[np.unique(a)]
    return P, eroz


# ---- 1) her olay icin degisen alan ve ornek noktalar ----
IS = []
for n, r in enumerate(OL):
    kod, g, tur = int(r["gwcode"]), dt.date.fromisoformat(r["gun"]), r["tur"]
    o = {"n": n, "kod": kod, "gun": r["gun"], "tur": tur, "hata": ""}
    if tur == "bitiş":
        i = kayit_bul(kod, g, True)
        g0, g1 = g, g + GUN
        alan = geo(i) if i is not None else None
    else:
        i = kayit_bul(kod, g, False)
        g0, g1 = g - GUN, g
        alan = None
        if i is not None:
            if tur == "sınır değişimi":
                onc = [j for j, x in enumerate(REC) if x[2] == kod and x[0] < g]
                if onc:
                    j = max(onc, key=lambda j: REC[j][0])
                    alan = make_valid(geo(i).symmetric_difference(geo(j)))
            else:
                alan = geo(i)
    o["g0"], o["g1"] = g0.isoformat(), g1.isoformat()
    if alan is None:
        o["hata"] = "CShapes kaydi bulunamadi"
        IS.append(o)
        continue
    if kod in DIS:
        alan = make_valid(alan.intersection(AKUTU))
    P, eroz = ornekle(alan)
    h0, h1 = sahipler(P, g0, -1), sahipler(P, g1, 1)
    m = [a != b for a, b in zip(h0, h1)]
    if not any(m) and len(P):
        o["hata"] = "CShapes'te once/sonra sahibi ayni"
    o["P"] = P[np.array(m, dtype=bool)] if len(P) else P
    o["h0"] = [a for a, k in zip(h0, m) if k]
    o["h1"] = [a for a, k in zip(h1, m) if k]
    o["eroz"] = eroz
    o["alan"] = alan
    ix = YT.query(alan, predicate="intersects")
    yp = ynok[ix]
    yh0, yh1 = sahipler(yp, g0, -1), sahipler(yp, g1, 1)
    o["yer"] = [(int(i), a, b) for i, a, b in zip(ix, yh0, yh1) if a != b]
    IS.append(o)
    print(n, r["gun"], r["ulke"], "nokta", len(o["P"]), "yerlesim", len(o["yer"]), flush=True)

# ---- 2) govde: yerel okuma ----
secim = []
for o in IS:
    if len(o.get("P", [])):
        hepsi = list(o["P"]) + [ynok[i] for i, _, _ in o["yer"]]
        x = [p.x for p in hepsi]
        y = [p.y for p in hepsi]
        o["kutu"] = (min(x) - 0.01, min(y) - 0.01, max(x) + 0.01, max(y) + 0.01)
        secim += [(o["g0"], o["kutu"]), (o["g1"], o["kutu"])]
print("govde okunuyor", len(secim), flush=True)
gv = denetle._D8Govde(secim)
print("damga", gv.damga, flush=True)


def boya(P, gun, kutu):
    k = gv.kesit(gun, kutu)
    out = [set() for _ in P]
    if k and len(P):
        t = STRtree([g for _, g in k])
        a, b = t.query(P, predicate="intersects")
        for x, y in zip(a, b):
            out[x].add(anahtar(k[y][0]))
    return out


def beklenen(kod, gun):
    ids = KIMLIK.get(kod, set())
    s = {anahtar(i) for i in ids}
    if "OSMANLI" in s or any(f <= gun < t for i in ids for f, t in TABI.get(i, ())):
        s.add("OSM-TABI")
    return s


def uyar(boyalar, h, diger, gun):
    """True/False/None(olculemez). boyalar: o noktanin boya anahtarlari kumesi."""
    bos = not (boyalar - {"__BOSLUK__"})
    if bos:
        return None          # boyasiz nokta (yuruyus siniri / bosluk) ayri sayilir
    if h is not None:
        e = beklenen(h, gun)
        if not e:
            return None
        return bool(boyalar & e)
    if diger is None:
        return None
    e = beklenen(diger, gun)
    if not e:
        return None
    return not (boyalar & e)


def veri_sahip(y, gun):
    s = denetle._d8_sahip(y, gun)
    return anahtar(s) if s else None


def pay(L):
    L = [x for x in L if x is not None]
    return (sum(L) / len(L), len(L)) if L else (None, 0)


def ada_mi(P, gun):
    """ada uzerindeki orneklerin payi ve bunlarin hat kesmeyen payi."""
    akt = [shapely.multilinestrings([LineString(p) for p in (h["hat"] if isinstance(h["hat"][0][0], list) else [h["hat"]]) if len(p) >= 2])
           for h in HATLAR if (h.get("f") or "0000") <= gun < (h.get("t") or "9999")]
    ht = STRtree(akt)
    a, b = LT.query(P, predicate="intersects")
    n = hs = 0
    onb = {}
    for x, y in zip(a, b):
        p = LAND[y]
        if p.area > 90:          # ~1 milyon km2 ustu: anakara
            continue
        if y not in onb:
            onb[y] = len(ht.query(p, predicate="intersects")) > 0
        n += 1
        hs += not onb[y]
    return n / len(P), hs / len(P)


def say(L):
    from collections import Counter
    c = Counter(L)
    return "; ".join("%s %d%%" % (k, round(100 * v / len(L))) for k, v in c.most_common(3))


CIK = []
for o in IS:
    r = OL[o["n"]]
    c = {k: o[k] for k in ("n", "kod", "gun", "tur", "g0", "g1", "hata")}
    if len(o.get("P", [])):
        P, g0, g1 = o["P"], o["g0"], o["g1"]
        B0, B1 = boya(P, g0, o["kutu"]), boya(P, g1, o["kutu"])
        u0 = [uyar(b, a, d, g0) for b, a, d in zip(B0, o["h0"], o["h1"])]
        u1 = [uyar(b, a, d, g1) for b, a, d in zip(B1, o["h1"], o["h0"])]
        both = [None if (x is None and y is None) else (x is not False and y is not False) for x, y in zip(u0, u1)]
        c["n_nokta"] = len(P)
        c["boyasiz"] = sum(not (a - {"__BOSLUK__"}) and not (b - {"__BOSLUK__"}) for a, b in zip(B0, B1)) / len(P)
        c["p0"], c["n0"] = pay(u0)
        c["p1"], c["n1"] = pay(u1)
        c["p"], _ = pay(both)
        c["boya0"] = say([",".join(sorted(b)) or "BOYASIZ" for b in B0])
        c["boya1"] = say([",".join(sorted(b)) or "BOYASIZ" for b in B1])
        c["cs0"] = say([str(x) for x in o["h0"]])
        c["cs1"] = say([str(x) for x in o["h1"]])
        c["degisen_boya"] = sum(a != b for a, b in zip(B0, B1)) / len(P)
        c["kimliksiz"] = sorted({k for k in o["h0"] + o["h1"] if k is not None and not KIMLIK.get(k)})
        e0 = set().union(*[beklenen(k, g0) for k in set(o["h0"]) if k is not None] or [set()])
        e1 = set().union(*[beklenen(k, g1) for k in set(o["h1"]) if k is not None] or [set()])
        c["ayni_anahtar"] = bool(e0 & e1)
        c["ada"], c["ada_hatsiz"] = ada_mi(P, g1)
        # yerlesimler: VERI zinciri ve harita boyasi
        yi = [i for i, _, _ in o["yer"]]
        c["n_yer"] = len(yi)
        if yi:
            yp = ynok[yi]
            M0, M1 = boya(yp, g0, o["kutu"]), boya(yp, g1, o["kutu"])
            vd, bayat, yl = [], [], []
            for (i, a, b), m0, m1 in zip(o["yer"], M0, M1):
                y = Y[i]
                v0, v1 = veri_sahip(y, g0), veri_sahip(y, g1)
                x = uyar({v0} if v0 else set(), a, b, g0)
                z = uyar({v1} if v1 else set(), b, a, g1)
                ok = None if x is None and z is None else (x is not False and z is not False)
                vd.append(ok)
                by = [gg for gg, v, m in ((g0, v0, m0), (g1, v1, m1)) if v and m and v not in m]
                bayat.append(bool(by))
                yl.append([y["ad"], v0, v1, ",".join(sorted(m0)), ",".join(sorted(m1)), ok])
            c["veri_p"], _ = pay(vd)
            c["bayat_p"] = sum(bayat) / len(bayat)
            c["yerler"] = sorted(yl, key=lambda x: (x[5] is True, x[0]))[:12]
            # veri yanlis ise: dogru durumu en yakin hangi gunde gosteriyor (zincir kirilmalari, +-6 yil)
            bas = dt.date.fromisoformat(g1)
            kirik = set()
            for i, _, _ in o["yer"]:
                for k in ("s", "v", "d"):
                    for q in Y[i].get(k) or []:
                        for ft in (q.get("f"), q.get("t")):
                            try:
                                d = dt.date.fromisoformat(str(ft))
                            except ValueError:
                                continue
                            if abs((d - bas).days) <= 2200:
                                kirik.add(d)
            eniyi = None
            for d in sorted(kirik, key=lambda d: abs((d - bas).days)):
                s0, s1 = (d - GUN).isoformat(), d.isoformat()
                l = []
                for i, a, b in o["yer"]:
                    v0, v1 = veri_sahip(Y[i], s0), veri_sahip(Y[i], s1)
                    x = uyar({v0} if v0 else set(), a, b, s0)
                    z = uyar({v1} if v1 else set(), b, a, s1)
                    if x is None and z is None:
                        continue
                    l.append((x is not False and z is not False, v0 != v1))
                if l and sum(a and b for a, b in l) / len(l) >= 0.6:
                    eniyi = (d.isoformat(), (d - bas).days, sum(a for a, _ in l) / len(l))
                    break
            c["veri_gun"] = eniyi
    CIK.append(c)
json.dump({"damga": gv.damga, "satir": CIK}, open(ARA, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print("BITTI", len(CIK))
