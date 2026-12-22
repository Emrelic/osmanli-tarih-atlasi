# -*- coding: utf-8 -*-
"""Harita gezisi (UMIT, 22.12.2026): Safevi/Iran, Mogol/Ilhanli/Timur, Babur/Hindistan grubu.
SALT OKUR. HAVVA yontemi: devletler_harita.js (coz-c cozulmus) -> shapely. Uc sinif: ust uste, kopuk parca, bosluk.
Kullanim: py -I gezi_tara.py <worktree_koku> <cikti.json>
"""
import sys, os, json, re, time, math
import numpy as np
import shapely
from shapely.geometry import Polygon, shape
from shapely.ops import unary_union
from shapely.prepared import prep

KOK = sys.argv[1]
CIKTI = sys.argv[2]
sys.path.insert(0, os.path.join(KOK, "arac"))
import esklav_tara as ET  # tara_govde, km2

GRUP_RX = re.compile(
    r"^(ahamenis|ahamenis-misir|ahamenis-misir-2|sasani|saffari|tahiri|tahiri-horasan|samani|gazneli|gurlu|buyuk-selcuklu|kirman-selcuklu|iran|zend|zende|kacar|kacar-esterabad|safevi|afsar|efsar|"
    r"ilhanli|timurlu|cagatay|mogolistan|yuan-hanedani|kuzey-yuan|celayirli|karakoyunlu|akkoyunlu|serbedariler|kert|muzafferi|mazenderan-marasi|"
    r"babur-imparatorlugu|mogol-imparatorlugu|delhi-sultanligi|maratha|tancur-maratha|vijayanagara|bengal-sultanligi|bengal-nevabligi|sur-hanedani|meysur|meysur-racaligi|afgan-durrani|afganistan)$")
TARIHLER = [-500, -330, 250, 400, 550, 650, 750, 1000, 1050, 1100, 1150, 1200, 1260, 1300, 1350, 1400, 1450,
            1500, 1520, 1550, 1600, 1650, 1700, 1750, 1800, 1850, 1900, 1923]
UST_KM2 = 100.0
BOSLUK_KM2 = 1500.0
BOSLUK_DER = 0.15


def tkey(s):
    neg = s.startswith("-")
    y, m, d = s.lstrip("-").split("-")
    v = (int(y), int(m), int(d))
    return (-v[0], -v[1], -v[2]) if neg else v


def aktif(dn, yil):
    k = (yil, 1, 1) if yil >= 0 else (yil, -1, -1)
    # f <= 1 Ocak yil < t
    return tkey(dn["f"]) <= k < tkey(dn["t"])


t0 = time.time()
satir = {}
with open(os.path.join(KOK, "data", "devletler_harita.js"), encoding="utf8", errors="replace") as f:
    for n, ln in enumerate(f, 1):
        if n in (4, 5, 6):
            satir[n] = ln
dh = json.loads(satir[6][satir[6].index("=") + 1:].strip().rstrip(";"))
ph = json.loads(satir[5][satir[5].index("=") + 1:].strip().rstrip(";"))
txt = satir[4][satir[4].index("=") + 1:].strip().rstrip(";")
del satir
txt = txt[3:-3]
par = []
for r in txt.split("]],[["):
    a = np.fromstring(r.replace("[", "").replace("]", ""), sep=",")
    par.append(a.reshape(-1, 2))
del txt
print("yuklendi parca=%d devlet=%d (%d sn)" % (len(par), len(dh), time.time() - t0), flush=True)

gj = json.load(open(os.path.join(KOK, "veri-kaynak", "motor_kara.geojson"), encoding="utf-8"))
kara = unary_union([shape(f["geometry"]) for f in gj["features"]]).buffer(0)
kara_h = prep(kara)

cache = {}


def parca_poli(i):
    if i in cache:
        return cache[i]
    p = None
    hs = [par[h] for h in ph[i] if 0 <= h < len(par)] if 0 <= i < len(ph) else []
    if hs and len(hs[0]) >= 4:
        try:
            q = Polygon(hs[0], [h for h in hs[1:] if len(h) >= 4]).buffer(0)
            if not q.is_empty:
                p = q
        except Exception:
            p = None
    cache[i] = p
    return p


def govde_idx(idx):
    return [p for p in (parca_poli(i) for i in idx if isinstance(i, int)) if p is not None]


sonuc = {"tarihler": {}, "grup_id": sorted(s["id"] for s in dh if GRUP_RX.match(s["id"]))}
for yil in TARIHLER:
    t1 = time.time()
    act = {}
    for s in dh:
        for dn in s.get("dnm", []):
            if aktif(dn, yil):
                g = govde_idx(dn.get("g", []))
                if g:
                    act[s["id"]] = (g, dn["f"], dn["t"])
    uni = {k: unary_union(v[0]) for k, v in act.items()}
    grup = [k for k in act if GRUP_RX.match(k)]
    kayit = {"aktif_devlet": len(act), "grup_aktif": grup, "ust": [], "kopuk": [], "bosluk": []}
    # ust uste
    for a in grup:
        for b in act:
            if a == b:
                continue
            if b in grup and b < a:
                continue
            try:
                x = uni[a].intersection(uni[b])
            except Exception:
                continue
            if x.is_empty:
                continue
            k = ET.km2(x)
            if k >= UST_KM2:
                c = x.representative_point()
                kayit["ust"].append({"a": a, "b": b, "km2": round(k), "konum": [round(c.x, 2), round(c.y, 2)]})
    kayit["ust"].sort(key=lambda r: -r["km2"])
    # kopuk parca
    for a in grup:
        r = ET.tara_govde(act[a][0], kara_h)
        if r and r["kopuklar"]:
            for kp in r["kopuklar"]:
                kayit["kopuk"].append({"devlet": a, "km2": kp["km2"], "merkez": kp["merkez"], "uzaklik_km": kp["uzaklik_km"], "kara_orani": kp["kara_orani"]})
    kayit["kopuk"].sort(key=lambda r: -r["km2"])
    # bosluk
    if grup:
        try:
            tum = unary_union(list(uni.values())).buffer(0.001)
            bolge = unary_union([uni[a] for a in grup]).buffer(BOSLUK_DER).intersection(kara)
            fark = bolge.difference(tum)
            parcalar = list(fark.geoms) if fark.geom_type in ("MultiPolygon", "GeometryCollection") else [fark]
            for p in parcalar:
                if p.geom_type != "Polygon" or p.is_empty:
                    continue
                k = ET.km2(p)
                if k >= BOSLUK_KM2:
                    c = p.representative_point()
                    en_yakin = min(grup, key=lambda a: uni[a].distance(p))
                    kayit["bosluk"].append({"yakin": en_yakin, "km2": round(k), "konum": [round(c.x, 2), round(c.y, 2)]})
            kayit["bosluk"].sort(key=lambda r: -r["km2"])
        except Exception as e:
            kayit["bosluk_hata"] = str(e)
    sonuc["tarihler"][str(yil)] = kayit
    json.dump(sonuc, open(CIKTI, "w", encoding="utf-8"), ensure_ascii=False)
    print("%d: aktif=%d grup=%d ust=%d kopuk=%d bosluk=%d (%.0f sn)" % (
        yil, len(act), len(grup), len(kayit["ust"]), len(kayit["kopuk"]), len(kayit["bosluk"]), time.time() - t1), flush=True)
    time.sleep(0.5)
print("BITTI %.0f sn" % (time.time() - t0), flush=True)
