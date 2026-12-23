# -*- coding: utf-8 -*-
"""KASA-B: CShapes 2.0 olaylari x YENI harita (kosu 1222) govde olcumu. YALNIZ OKUR.

Her KASA-olaylar.tsv satiri icin gun-31, gun-1, gun+1, gun+31 (ve atlas madde gunu+1):
  alan  : degisen CShapes alanindaki izgara noktalarinda harita govdesinin sahibi beklenen devlet mi
  hat   : SINIR-MODERN olc.py yontemi; CShapes kara siniri, iki devletin atlas govde sinirina 5 km
          (>=0.9 UYUMLU, >=0.5 KISMI, degilse UYUMSUZ)
  veri  : alandaki yerlesimlerin kendi d/v/s sahibi (petek/veri ayrimi) ve isg payi
Kullanim (depo kokunden, once coz-c):  py -I denetim/SINIR-DUNYA-1223/KASA-B.py <CShapes-2.0.csv>
"""
import ast
import collections
import contextlib
import csv
import io
import math
import os
import re
import sys
from datetime import date, timedelta

sys.stdout.reconfigure(encoding="utf-8", errors="replace", line_buffering=True)
BURA = os.path.dirname(os.path.abspath(__file__))
KOK = os.path.dirname(os.path.dirname(BURA))
sys.path.append(os.path.join(KOK, "arac"))
os.chdir(KOK)

import numpy as np
import shapely
from shapely import STRtree, make_valid, wkt
from shapely.geometry import LineString, Point, box

import denetle
with contextlib.redirect_stdout(io.StringIO()):
    import girdi
    Y = girdi.yukle()
Y = Y[0] if isinstance(Y, tuple) else Y

KUTU = (-32.0, 28.0, 180.0, 83.0)
KM = 111.0

# gwcode -> aday atlas kimlikleri: KASA-cshapes.py icindeki M sozlugunden
src = open(os.path.join(BURA, "KASA-cshapes.py"), encoding="utf-8").read()
ADAY = {int(m.group(1)): m.group(2).split()
        for m in re.finditer(r'^\s{4}(\d+): \("([^"]*)", r"', src, re.M)}
ADAY[365] = ADAY.get(365, [])

ALIAS = {}
for blok in [None]:
    import json
    import subprocess
    js = ("const fs=require('fs'),vm=require('vm');const w={};w.window=w;vm.createContext(w);"
          "vm.runInContext(fs.readFileSync('data/devletler.js','utf8'),w);"
          "process.stdout.write(JSON.stringify(Object.fromEntries(w.DEVLETLER.filter(d=>d&&d.id)"
          ".map(d=>[d.id,d.harita||d.id]))))")
    ALIAS = json.loads(subprocess.run(["node", "-e", js], capture_output=True, check=True).stdout.decode("utf-8"))


def anahtar(x):
    if x in ("osmanli", "OSMANLI", "OSM-TABI"):
        return "OSMANLI"
    return ALIAS.get(x, x)


def cs_yukle(yol):
    csv.field_size_limit(10 ** 9)
    R = collections.defaultdict(list)
    for r in csv.DictReader(open(yol, encoding="utf-8")):
        geo = wkt.loads(r["the_geom"].split(";", 1)[1])
        if not geo.is_valid:
            geo = make_valid(geo)
        R[int(r["gwcode"])].append(dict(ad=r["cntry_name"], f=date.fromisoformat(r["gwsdate"]),
                                        t=date.fromisoformat(r["gwedate"]), geo=geo.simplify(0.01)))
    return R


R = cs_yukle(sys.argv[1])
ADLAR = collections.defaultdict(set)
for g, v in R.items():
    for r in v:
        ADLAR[r["ad"]].add(g)


def cs_gun(gun):
    return {g: r["geo"] for g, v in R.items() for r in v if r["f"] <= gun <= r["t"]}


def cokgenler(g):
    for p in getattr(g, "geoms", [g]):
        if p.geom_type == "Polygon":
            yield p
        elif hasattr(p, "geoms"):
            yield from cokgenler(p)


def cizgiler(g):
    for p in getattr(g, "geoms", [g]):
        if p.geom_type in ("LineString", "LinearRing"):
            yield p
        elif hasattr(p, "geoms"):
            yield from cizgiler(p)


def km2(g):
    return sum(p.area * 111.32 ** 2 * math.cos(math.radians(p.representative_point().y)) for p in cokgenler(g) if not p.is_empty)


def cekirdek(g):
    if g.is_empty:
        return g
    b = g.buffer(-0.08)
    return b if km2(b) > 100 else shapely.Polygon()


rows = list(csv.DictReader(open(os.path.join(BURA, "KASA-olaylar.tsv"), encoding="utf-8"), delimiter="\t"))


ARA = []


def isle(x):
    gun = date.fromisoformat(x["gun"])
    gw = int(x["cs_olay"].split("-")[0])
    tip = x["cs_olay"].split("-")[-1]
    once = next((r["geo"] for r in R[gw] if r["f"] <= gun - timedelta(1) <= r["t"]), None)
    yeni = next((r["geo"] for r in R[gw] if r["f"] <= gun <= r["t"]), None)
    if tip == "sinir" and once is not None and yeni is not None:
        D = cekirdek(once.difference(yeni)).union(cekirdek(yeni.difference(once)))
    else:
        D = cekirdek(yeni if yeni is not None else once)
        if D.is_empty:
            D = yeni if yeni is not None else once
    D = make_valid(D.intersection(box(*KUTU)))
    # yerlesim aramasi asinmamis alanda (kiyi kentleri dusmesin), cekirdegin 0.15 derece cevresiyle sinirli
    if tip == "sinir" and once is not None and yeni is not None:
        ham = once.symmetric_difference(yeni)
    else:
        ham = yeni if yeni is not None else once
    ARA.append(make_valid(ham.intersection(D.buffer(0.15))))
    return gun, gw, tip, D


OLAY = []
for x in rows:
    gun, gw, tip, D = isle(x)
    md = None
    s = x.get("madde_gun_v2") or x.get("madde_gun") or ""
    if re.match(r"^\d{4}-\d\d-\d\d$", s[:10]):
        md = date.fromisoformat(s[:10])
        if abs((md - gun).days) > 800:
            md = None
    gunler = {"g31": gun - timedelta(31), "once": gun - timedelta(1), "sonra": gun + timedelta(1),
              "p31": gun + timedelta(31)}
    mds = []
    for sut in ("madde_gun_v2", "madde_gun"):
        t = (x.get(sut) or "")[:10]
        if re.match(r"^\d{4}-\d\d-\d\d$", t):
            d_ = date.fromisoformat(t)
            if d_ != gun and abs((d_ - gun).days) <= 800 and d_ not in mds:
                mds.append(d_)
    for i, d_ in enumerate(mds):
        gunler["x%d" % (d_ - gun).days] = d_ + timedelta(1)
    for n_ in (-365, -180, 100, 280, 370, 730):
        gunler["x%d" % n_] = gun + timedelta(n_)
    OLAY.append(dict(x=x, gun=gun, gw=gw, tip=tip, D=D, gunler=gunler, md=md))

TUM = sorted({d for o in OLAY for d in o["gunler"].values()})
print("olay", len(OLAY), "gun", len(TUM))
gv = denetle._D8Govde(secim=[(d.isoformat(), KUTU) for d in TUM])
print("govde damga", gv.damga)


def noktalar(D, hedef=300):
    if D.is_empty:
        return []
    x0, y0, x1, y1 = D.bounds
    adim = max(0.02, math.sqrt(D.area / hedef))
    xs = np.arange(x0 + adim / 2, x1, adim)
    ys = np.arange(y0 + adim / 2, y1, adim)
    if len(xs) == 0 or len(ys) == 0:
        p = D.representative_point()
        return [(p.x, p.y)]
    X, Yy = np.meshgrid(xs, ys)
    m = shapely.contains_xy(D, X.ravel(), Yy.ravel())
    return list(zip(X.ravel()[m], Yy.ravel()[m])) or [(D.representative_point().x, D.representative_point().y)]


for o, ara in zip(OLAY, ARA):
    o["ara"] = ara
    o["nok"] = noktalar(o["D"])
    xy = o["nok"]
    o["pts"] = shapely.points(np.array(xy)) if xy else np.array([], dtype=object)
    # yerlesimler
    pr = shapely.prepare
    pr(o["ara"])
    o["yer"] = [y for y in Y if y.get("lat") is not None and y.get("lon") is not None
                and shapely.contains_xy(o["ara"], y["lon"], y["lat"])]


def yer_sahip(y, gs):
    for kat in ("s", "v", "d"):
        for p in y.get(kat) or []:
            if (p.get("f") or "0000") <= gs < (p.get("t") or "9999"):
                return p.get("d") if kat == "s" else "osmanli"
    return None


def yer_isg(y, gs):
    for p in y.get("isg") or []:
        if (p.get("f") or "0000") <= gs < (p.get("t") or "9999"):
            return p.get("d")
    return None


def cs_beklenen(o, gs_date):
    """nokta basina beklenen atlas anahtar kumesi (None = CShapes'te devlet yok / eslenmemis)."""
    C = cs_gun(gs_date)
    n = len(o["nok"])
    bek = [None] * n
    if not n:
        return bek
    tree = STRtree(o["pts"])
    for g, geo in C.items():
        if g not in ADAY or not geo.intersects(o["D"]):
            continue
        shapely.prepare(geo)
        for i in tree.query(geo, predicate="intersects"):
            bek[i] = {anahtar(a) for a in ADAY[g]}
    return bek


HAT_ONBELLEK = {}


def hat_cs(o, gs_date):
    """CShapes kara siniri parcasi: (gwA, gwB, cizgi) listesi, D cevresinde."""
    C = cs_gun(gs_date)
    cevre = o["D"].buffer(0.25)
    yakin = [(g, geo) for g, geo in C.items() if geo.intersects(cevre)]
    kirp = [(g, make_valid(geo.intersection(cevre.envelope.buffer(0.5)))) for g, geo in yakin]
    out = []
    for i, (a, A) in enumerate(kirp):
        for b, B in kirp[i + 1:]:
            if not A.intersects(B.buffer(0.03)):
                continue
            c = A.boundary.intersection(B.buffer(0.03)).intersection(cevre)
            ls = [l for l in cizgiler(c) if l.length > 0.05]
            if ls:
                out.append((a, b, ls))
    return out


def sinir_agaci(g):
    seg = []
    for p in cokgenler(g):
        for r in [p.exterior] + list(p.interiors):
            c = shapely.get_coordinates(r)
            seg.append(np.stack([c[:-1], c[1:]], axis=1))
    return STRtree(shapely.linestrings(np.concatenate(seg))) if seg else None


SONUC = [dict() for _ in OLAY]
isler = collections.defaultdict(list)
for k, o in enumerate(OLAY):
    for ad, d in o["gunler"].items():
        isler[d].append((k, ad))

for n_gun, d in enumerate(sorted(isler)):
    gs = d.isoformat()
    parca = gv.kesit(gs, KUTU)
    ids = [i for i, _ in parca]
    geos = [g for _, g in parca]
    tree = STRtree(geos)
    govde = collections.defaultdict(list)
    for i, g in zip(ids, geos):
        govde[anahtar(i)].append(g)
    agac = {}

    def taraf(gw):
        out = []
        for a in ADAY.get(gw, []):
            k = anahtar(a)
            if k in govde:
                if k not in agac:
                    u = make_valid(denetle._saglam_birlesim(govde[k]))
                    agac[k] = sinir_agaci(u)
                if agac[k] is not None:
                    out.append(k)
        return out

    for k, ad in isler[d]:
        o = OLAY[k]
        n = len(o["nok"])
        sahip = [None] * n
        if n:
            qi, ti = tree.query(o["pts"], predicate="intersects")
            for q, t in zip(qi, ti):
                key = anahtar(ids[t])
                if sahip[q] is None or sahip[q] == "__BOSLUK__":
                    sahip[q] = key
        r = dict(sahip=sahip)
        if ad.startswith("x"):
            if "bek" not in o:
                o["bek"] = cs_beklenen(o, o["gun"] + timedelta(1))
            olc = [(s, b) for s, b in zip(sahip, o["bek"]) if b]
            r["pay"] = (sum(1 for s, b in olc if s in b) / len(olc)) if olc else None
        if ad in ("once", "sonra"):
            cs_d = {"once": o["gun"] - timedelta(1), "sonra": o["gun"] + timedelta(1)}[ad]
            bek = cs_beklenen(o, cs_d)
            olc = [(s, b) for s, b in zip(sahip, bek) if b]
            r["pay"] = (sum(1 for s, b in olc if s in b) / len(olc)) if olc else None
            r["n"] = len(olc)
            boyali = [(s, b) for s, b in olc if s not in (None, "__BOSLUK__")]
            r["pay_boyali"] = (sum(1 for s, b in boyali if s in b) / len(boyali)) if boyali else None
            r["bos"] = 1 - len(boyali) / len(olc) if olc else 0
            r["emanet"] = (sum(1 for s, b in olc if s not in b and s and re.search("emanet|isgal|muttefik", s))
                           / len(olc)) if olc else 0
            # veri: yerlesimlerin kendi sahibi
            vt = vu = isg = 0
            if o["yer"]:
                C = cs_gun(cs_d)
                for y in o["yer"]:
                    p = Point(y["lon"], y["lat"])
                    bk = next(({anahtar(a) for a in ADAY[g]} for g, geo in C.items()
                               if g in ADAY and geo.intersects(p)), None)
                    if not bk:
                        continue
                    vt += 1
                    s = yer_sahip(y, gs)
                    if s and anahtar(s) in bk:
                        vu += 1
                    i_ = yer_isg(y, gs)
                    if i_ and anahtar(i_) in bk and not (s and anahtar(s) in bk):
                        isg += 1
            r["veri"] = (vu / vt) if vt else None
            r["isg"] = (isg / vt) if vt else 0
            r["vn"] = vt
            # hat
            pts_d, toplam, tekgov, yok = [], [], 0, 0
            for a, b, ls in hat_cs(o, cs_d):
                if a not in ADAY or b not in ADAY:
                    continue
                pa = []
                for l in ls:
                    m = max(2, int(l.length / 0.05))
                    pa += [l.interpolate(i / m, normalized=True) for i in range(m + 1)]
                pa = np.array(pa, dtype=object)
                A, B = taraf(a), taraf(b)
                if not A and not B:
                    yok += len(pa)
                    toplam += [1e9] * len(pa)
                    continue
                dmin = np.full(len(pa), 1e9)
                for key in set(A + B):
                    _, dist = agac[key].query_nearest(pa, return_distance=True, all_matches=False)
                    dmin = np.minimum(dmin, dist * KM)
                if not A or not B:
                    tekgov += len(pa)
                toplam += list(dmin)
            if toplam:
                kap = float(np.mean(np.array(toplam) <= 5.0))
                r["hat"] = "UYUMLU" if kap >= 0.9 else ("KISMI" if kap >= 0.5 else "UYUMSUZ")
                r["kap"] = kap
                r["tek"] = (tekgov + yok) / len(toplam)
            else:
                r["hat"], r["kap"], r["tek"] = "HAT-YOK", None, 0
        SONUC[k][ad] = r
    if n_gun % 25 == 0:
        print("gun", n_gun, "/", len(isler), gs)


def degisim(a, b):
    s, t = a["sahip"], b["sahip"]
    return (sum(1 for x, y in zip(s, t) if x != y) / len(s)) if s else None


def dagilim(r):
    if not r:
        return ""
    c = collections.Counter(s or "bos" for s in r["sahip"])
    n = len(r["sahip"]) or 1
    return " ".join("%s:%d" % (k, round(100 * v / n)) for k, v in c.most_common(3))


def f2(v):
    return "" if v is None else "%.2f" % v


def gun_farki(o, S):
    """CShapes sonrasi sahibi haritada >=0.8 olan, olay gunune en yakin olculen gun farki (gun) ya da None."""
    l = [int(k[1:]) for k, r in S.items() if k.startswith("x") and (r.get("pay") or 0) >= 0.8]
    return min(l, key=abs) if l else None


# ELLE INCELEME (yerlesim zincirleri okunarak; otomatik sinifi ezer)
ELLE = {
    '305-1918-11-03-dogus': ('ARAC', 'ELLE: CShapes eslemesi belirsiz (ESLEME-BELIRSIZ); atlas cumhuriyet kunyesine 12.11.1918de gecer'),
    '300-1918-11-03-yokolus': ('ARAC', 'ELLE: yokolus alaninda ardil esleme yetersiz; atlas avusturya -> ardillar 11.11-12.11.1918'),
    '290-1919-06-28-sinir': ('TASARIM', 'ELLE: atlas fiili gunleri kullaniyor (Torun 18.01.1920, Katowice 03.06.1922); CShapes imza gunu'),
    '255-1919-06-28-sinir': ('TASARIM', 'ELLE: atlas fiili gunleri kullaniyor (Torun 18.01.1920, Katowice 03.06.1922); CShapes imza gunu'),
    '291-1919-06-28-dogus': ('TASARIM', 'ELLE: Danzig Serbest Sehri fiilen 15.11.1920; CShapes imza gunu'),
    '345-1919-09-10-sinir': ('TASARIM', 'ELLE: fark itilaf-emaneti ve Italyan bolgesi (Rapallo 1920 oncesi)'),
    '365-1920-02-02-sinir': ('TASARIM', 'ELLE: atlas Hive Hanligini 26.04.1920ye, sonra Harezm Halk Cumhuriyetini ayri devlet gosterir'),
    '365-1940-03-12-sinir': ('PETEK-TASMA', 'ELLE: Viipuri/Terijoki dogru; Petsamo devredilmedi; Karelyada nokta seyrek, Fin govdesi hattin dogusunda kaliyor'),
    '375-1940-03-12-sinir': ('PETEK-TASMA', 'ELLE: Viipuri/Terijoki dogru; Petsamo devredilmedi; Karelyada nokta seyrek, Fin govdesi hattin dogusunda kaliyor'),
    '703-1991-09-01-dogus': ('VERI', 'ELLE: alanin yarisi boyasiz delik (nokta seyrekligi/petek menzili) + atlas gunu farkli'),
    '704-1991-09-01-dogus': ('VERI', 'ELLE: boyasiz delik + atlas bagimsizlik gunu farkli; boyali kisim sonraki gunlerde dogru'),
    '702-1991-09-06-dogus': ('VERI', 'ELLE: boyasiz delik %18; atlas gunu 09.09.1991 (ayri konu, TASARIM)'),
    '365-1991-09-01-sinir': ('VERI', 'ELLE: alanin %38i boyasiz delik (Ozbek/Kirgiz daglik ve col)'),
    '365-1918-03-11-baskent': ('ARAC', 'ELLE: baskent satiri; alan tum ulke, sinir sinamasi anlamsiz (bos payi ayrica not)'),
    '705-1997-12-10-baskent': ('ARAC', 'ELLE: baskent satiri; alan tum ulke (Kazak deligi 705-1991 satirinda)'),
}
def sinifla(o, S):
    once, sonra = S["once"], S["sonra"]
    po, ps = once.get("pay"), sonra.get("pay")
    deg = degisim(S["g31"], S["p31"]) or 0
    if ps is None and po is None:
        return "OLCULEMEDI", "beklenen devlet eslenemedi ya da alan bos"
    if o["D"].is_empty or len(o["nok"]) < 5:
        return "ARAC", "degisen alan cok kucuk (nokta %d)" % len(o["nok"])
    tam_s = ps is None or ps >= 0.8
    tam_o = po is None or po >= 0.8
    if tam_s and tam_o:
        if o["x"]["hukum_v2"] == "KIRILMA-YOK" and deg < 0.2:
            return "ARAC", "iki gunde de beklenen sahip haritada; kirilma-yok hukmu yanlis alarm (ayni taraf/statu)"
        return "UYUMLU", "harita iki gunde de beklenen sahipte"
    if tam_s and not tam_o:
        return "TASARIM", "gun-1'de yeni sahip zaten haritada (atlas degisimi daha erken: fiili/ilan gunu)"
    if sonra.get("isg", 0) >= 0.5:
        return "TASARIM", "beklenen sahip atlasta isg: olarak tutuluyor"
    if ps is not None and ps + sonra.get("emanet", 0) >= 0.8:
        return "TASARIM", "kalan alan itilaf emaneti/isgal govdesiyle gosteriliyor"
    gf = gun_farki(o, S)
    if gf is not None:
        return "TASARIM", "harita beklenen sahibe CShapes gunune gore %+d. gunde sahip (olculen ornek gunlerden en yakini)" % gf
    if sonra.get("bos", 0) >= 0.15 and (sonra.get("pay_boyali") or 0) >= 0.8:
        return "VERI", "boyasiz delik %%%d (nokta seyrekligi/petek menzili); boyali kisim dogru" % round(100 * sonra["bos"])
    v = sonra.get("veri")
    if v is not None and v >= 0.8 and ps is not None and v - ps >= 0.2:
        return "PETEK-TASMA", "yerlesim verisi dogru (%.2f, %d yer), govde payi %.2f" % (v, len(o["yer"]), ps)
    if ps is not None and ps >= 0.6:
        return "KISMI-SINIR", "alanin cogu dogru; kalan pay sinir/petek farki (bos %%%d)" % round(100 * sonra.get("bos", 0))
    if not o["yer"]:
        return "VERI", "degisen alanda yerlesim noktasi yok"
    if v is None:
        return "OLCULEMEDI", "yerlesim var, beklenen eslenemedi"
    return "VERI", "yerlesim sahipligi beklenenle uyusmuyor (veri payi %.2f, %d yer)" % (v, len(o["yer"]))


CIK = ["cs_olay", "gun", "ulke", "taraf", "alan_km2", "hukum_v2", "sinif", "gerekce", "hat_once", "kap_once",
       "hat_sonra", "kap_sonra", "alan_once", "alan_sonra", "bos_sonra", "en_yakin_uyum_gun", "veri_once", "veri_sonra", "isg_sonra",
       "degisim_30", "yerlesim_n", "nokta_n", "govde_once", "govde_sonra", "atlas_devlet_id", "madde_id_v2",
       "madde_gun_v2", "yer_ornek"]
with open(os.path.join(BURA, "KASA-B.tsv"), "w", encoding="utf-8", newline="") as F:
    w = csv.DictWriter(F, CIK, delimiter="\t", extrasaction="ignore", lineterminator="\n")
    w.writeheader()
    for o, S in zip(OLAY, SONUC):
        x = o["x"]
        sinif, ger = ELLE.get(x["cs_olay"]) or sinifla(o, S)
        once, sonra = S["once"], S["sonra"]
        gs = (o["gun"] + timedelta(1)).isoformat()
        yo = "; ".join("%s=%s" % (y["ad"], yer_sahip(y, gs)) for y in o["yer"][:6])
        w.writerow(dict(x, sinif=sinif, gerekce=ger, hat_once=once["hat"], kap_once=f2(once["kap"]),
                        hat_sonra=sonra["hat"], kap_sonra=f2(sonra["kap"]), alan_once=f2(once["pay"]),
                        alan_sonra=f2(sonra["pay"]), bos_sonra=f2(sonra.get("bos")), en_yakin_uyum_gun=gun_farki(o, S),
                        veri_once=f2(once["veri"]), veri_sonra=f2(sonra["veri"]), isg_sonra=f2(sonra["isg"]),
                        degisim_30=f2(degisim(S["g31"], S["p31"])), yerlesim_n=len(o["yer"]),
                        nokta_n=len(o["nok"]), govde_once=dagilim(once), govde_sonra=dagilim(sonra),
                        yer_ornek=yo))
print("BITTI")
