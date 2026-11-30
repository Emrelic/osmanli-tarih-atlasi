# -*- coding: utf-8 -*-
"""Değişmez 8a/8k kök neden ölçümü (30.11.2026, HAVVA, salt okuma).

Kullanım: py d8_neden_olc.py <iniş kökü>
① 8k: yeni körleşen (hat, gün) çiftlerinde hangi yakanın gövdesi kutuda YOK, kutuda kimler var.
② 8a: avusturya-cumhuriyet / cekoslovakya gövdesinin komşu gövdelerle BİNMESİ (km²) — sınır kısıtı
   uygulanmadıysa gövdeler üst üste biner. Ayrıca bu iki devletin gövde-dönem başlangıç günleri.
Ölçüt denetle.py `degismez8` ile aynı okumayı yapar (kutu = hat kutusu + 25 km), kendisi hüküm vermez.
"""
import ctypes
import json
import math
import os
import re
import subprocess
import sys
import time

try:
    ctypes.windll.kernel32.SetPriorityClass(ctypes.windll.kernel32.GetCurrentProcess(), 0x40)  # IDLE
except Exception:
    pass

from shapely.geometry import Polygon, box
from shapely.ops import unary_union

KOK = sys.argv[1]
DATA = os.path.join(KOK, "data")
sys.path.insert(0, os.path.join(KOK, "arac"))
T0 = time.time()


def gn(s):
    s = str(s)
    eksi = s.startswith("-")
    p = s.lstrip("-").split("-")
    y = int(p[0]) * (-1 if eksi else 1)
    return (y, int(p[1]) if len(p) > 1 else 1, int(p[2]) if len(p) > 2 else 1)


def js(yol):
    t = open(yol, encoding="utf-8").read()
    dec = json.JSONDecoder()
    return {m.group(1): dec.raw_decode(t, m.end())[0] for m in re.finditer(r"window\.([A-Z_]+)\s*=\s*", t)}


def node(dosyalar, ifade):
    kod = ("global.window={};for(const f of %s)eval(require('fs').readFileSync(f,'utf8'));"
           "process.stdout.write(JSON.stringify(%s));" % (json.dumps(dosyalar), ifade))
    c = subprocess.run(["node", "-e", kod], capture_output=True, encoding="utf-8", timeout=180)
    if c.returncode != 0:
        raise RuntimeError(c.stderr[-300:])
    return json.loads(c.stdout)


from paket_coz import index_esleyen
ddos = sorted({os.path.join(KOK, *m.split("/")) for m in index_esleyen(KOK, r"/d_sinirlar")})
HAT = {r["id"]: r for r in node(ddos, "Object.values(window).filter(Array.isArray).flat()"
                                      ".filter(r=>r&&r.id&&r.hat&&r.hat.length)")}
harita = node([os.path.join(DATA, "devletler.js")],
              "Object.fromEntries((window.DEVLETLER||[]).filter(d=>d&&d.id).map(d=>[d.id,d.harita||d.id]))")
print("hat", len(HAT), "· devlet", len(harita), "· %.0f sn" % (time.time() - T0), flush=True)

H = js(os.path.join(DATA, "devletler_harita.js"))
D = js(os.path.join(DATA, "donemler.js"))
HAVUZ = [(H["DEVLET_PARCALAR"], H["DEVLET_PARCA_HALKA"]), (D["PARCALAR"], D["PARCA_HALKA"])]
donem = [(d["id"], dn.get("f") or "0000", dn.get("t") or "9999", [(0, p) for p in dn.get("g") or []])
         for d in H["DEVLET_HARITA"] for dn in d.get("dnm") or []]
donem += [(k, d.get("f") or "0000", d.get("t") or "9999", [(1, p) for p in d.get(a_) or []])
          for d in D["DONEMLER"] for a_, k in (("o", "OSMANLI"), ("v", "OSM-TABI"))]
print("gövde yüklendi: dönem", len(donem), "· %.0f sn" % (time.time() - T0), flush=True)
_onb = {}


def geo(kp):
    ki, p = kp
    havuz, halka = HAVUZ[ki]
    if isinstance(p, int):
        if kp in _onb:
            return _onb[kp]
        rings = [havuz[h] for h in halka[p] if h < len(havuz)] if p < len(halka) else []
    else:
        rings = [p]
    rings = [r for r in rings if len(r) >= 4]
    g = None
    if rings:
        g = Polygon(rings[0], rings[1:])
        if not g.is_valid:
            g = g.buffer(0)
    if isinstance(p, int):
        _onb[kp] = g
    return g


def kesit(gun, kutu=None, kimler=None):
    cik = {}
    kb = box(*kutu) if kutu else None
    for gid, f, t, pr in donem:
        if kimler is not None and gid not in kimler:
            continue
        if not (gn(f) <= gn(gun) < gn(t)):
            continue
        for p in pr:
            g = geo(p)
            if g is None or g.is_empty:
                continue
            if kb is not None and not g.intersects(kb):
                continue
            cik.setdefault(gid, []).append(g)
    return cik


def km2(g, lat):
    # kaba: derece² → km² (yerel ölçek)
    return g.area * 111.32 * 111.32 * math.cos(math.radians(lat))


def an(x):
    return "OSMANLI" if x in ("osmanli", "OSMANLI") else harita.get(x, x)


print("\n=== ① 8k: yeni körleşen (hat, gün) ===")
KOR = """d1899-sudan-misir-kavalali 1899-01-19
d1899-sudan-misir-kavalali 1914-12-17
d1914-sudan-misir-sultanligi 1914-12-18
d1914-sudan-misir-sultanligi 1922-03-14
d1917-no-sov-petsamo 1920-12-30
d1923-cad-libya 1919-09-08
d1923-cad-libya 1923-10-28
d1923-filistin-urdun 1922-09-16
d1923-filistin-urdun 1923-10-28
d1923-ingiliz-italyan-somalisi 1894-05-05
d1923-ingiliz-italyan-somalisi 1923-10-28
d1923-jp-cn-tumen 1923-10-28
d1923-sudan-misir-kondominyum 1922-03-15
d1923-sudan-misir-kondominyum 1923-10-28
d1923-tr-gr-2 1923-07-24
d1923-tr-gr-2 1923-10-28""".splitlines()
for satir in KOR:
    hid, gun = satir.split()
    r = HAT.get(hid)
    if r is None:
        print(hid, gun, "HAT KAYDI YOK")
        continue
    p = r["hat"] if not isinstance(r["hat"][0][0], list) else [q for x in r["hat"] for q in x]
    xs, ys = [q[0] for q in p], [q[1] for q in p]
    lat0 = (min(ys) + max(ys)) / 2
    pay = 25 / 111.32 / max(0.2, math.cos(math.radians(lat0))) + 0.05
    kutu = (min(xs) - pay, min(ys) - 25 / 111.32 - 0.05, max(xs) + pay, max(ys) + 25 / 111.32 + 0.05)
    sol = r.get("sol_taraf")
    sag = [t for t in r["taraflar"] if t != sol]
    sag = sag[0] if sag else r["taraflar"][1]
    K = kesit(gun, kutu)
    kb = box(*kutu)
    var = {gid: round(km2(unary_union(gs).intersection(kb), lat0)) for gid, gs in K.items()}
    print("%s %s sınıf %s f=%s t=%s | sol=%s(%s) %s · sağ=%s(%s) %s | kutuda: %s" % (
        hid, gun, r.get("sinif") or r.get("kategori"), r.get("f"), r.get("t"),
        sol, an(sol), "VAR" if an(sol) in var else "YOK", sag, an(sag), "VAR" if an(sag) in var else "YOK",
        ", ".join("%s %d" % kv for kv in sorted(var.items(), key=lambda kv: -kv[1])[:8])), flush=True)
    # yakanın gövdesi kutuda yoksa o gün HİÇ var mı?
    for taraf in (sol, sag):
        if an(taraf) not in var:
            tum = kesit(gun, None, {an(taraf)})
            n = sum(len(v) for v in tum.values())
            print("      %s (%s): o gün dünyada %d parça%s" % (
                taraf, an(taraf), n, "" if n else " — GÖVDESİ HİÇ YOK"), flush=True)

print("\n=== ② 8a: avusturya-cumhuriyet / cekoslovakya gövdesinin komşularla binmesi ===")
for kim in ("avusturya-cumhuriyet", "cekoslovakya"):
    k = an(kim)
    bas = sorted({f for gid, f, t, pr in donem if gid == k}, key=gn)
    print(kim, "boya anahtarı", k, "· gövde-dönem", len(bas), "· ilk 30 başlangıç:", " ".join(bas[:30]), flush=True)
for gun in ("1920-07-15", "1920-07-16", "1921-07-26", "1923-10-28", "1930-01-01", "1937-01-01", "1950-01-01", "1960-01-01"):
    for kim in ("avusturya-cumhuriyet", "cekoslovakya"):
        k = an(kim)
        ben = kesit(gun, None, {k}).get(k)
        if not ben:
            print(gun, kim, "gövde YOK", flush=True)
            continue
        B = unary_union(ben)
        kom = kesit(gun, B.bounds)
        cik = []
        for gid, gs in kom.items():
            if gid in (k, "__BOSLUK__"):
                continue
            a = km2(B.intersection(unary_union(gs)), 48.0)
            if a >= 20:
                cik.append((round(a), gid))
        print(gun, kim, "alan %d km² · binme:" % round(km2(B, 48.0)),
              ", ".join("%s %d" % (g, a) for a, g in sorted(cik, reverse=True)) or "yok (≥20 km²)", flush=True)
print("\nbitti · %.0f sn" % (time.time() - T0))
