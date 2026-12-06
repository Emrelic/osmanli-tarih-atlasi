# -*- coding: utf-8 -*-
"""Ceneviz / Yemen / Karadağ / Ürdün: ham d: değerleriyle yerleşim listesi + iki gövdede dönem aralıkları.
Kullanım: py -B govdesiz_girdi2.py <yeni kök> <eski kök>"""
import ctypes
import json
import re
import sys

sys.dont_write_bytecode = True
try:
    ctypes.windll.kernel32.SetPriorityClass(ctypes.windll.kernel32.GetCurrentProcess(), 0x40)
except Exception:
    pass
YENI, ESKI = sys.argv[1], sys.argv[2]
sys.path.insert(0, YENI + "/arac")
import girdi  # noqa: E402

HAM = ["ceneviz", "cenova", "yemen", "yemen-zeydi"]
Y = girdi.yukle(sessiz=True)
for h in HAM:
    sat = [(y, [p for p in y.get("s") or [] if p.get("d") == h]) for y in Y]
    sat = [(y, ds) for y, ds in sat if ds]
    print("\n=== ham d:\"%s\" — %d yerleşim" % (h, len(sat)))
    for y, ds in sat:
        print("   - %s k=%s (%.2f,%.2f) kur=%s bit=%s : %s" % (
            y["ad"], y.get("k"), y.get("lat") or 0, y.get("lon") or 0, y.get("kur"), y.get("bit"),
            " ; ".join("%s..%s" % (p.get("f"), p.get("t")) for p in ds)))


def govde(kok, idler):
    t = open(kok + "/data/devletler_harita.js", encoding="utf-8").read()
    m = re.search(r"window\.DEVLET_HARITA\s*=\s*", t)
    H = json.JSONDecoder().raw_decode(t, m.end())[0]
    out = {}
    for d in H:
        if d["id"] in idler:
            out[d["id"]] = [(dn.get("f"), dn.get("t"), len(dn.get("g") or [])) for dn in d.get("dnm") or []]
    return out


IDLER = {"ceneviz", "cenova", "yemen", "yemen-zeydi", "karadag", "urdun-emirligi", "urdun-hasimi-krallik",
         "arnavutluk", "idrisi-asir", "mahra-sultanligi"}
for ad, kok in (("ESKİ (Koşu 39)", ESKI), ("YENİ", YENI)):
    print("\n##### gövde kayıtları —", ad)
    g = govde(kok, IDLER)
    for i in sorted(IDLER):
        dn = g.get(i)
        if dn is None:
            print("  %s: KAYIT YOK" % i)
            continue
        dolu = [(f, t) for f, t, n in dn if n > 0]
        print("  %s: %d dönem (%d gövdeli) · ilk %s · son %s" % (
            i, len(dn), len(dolu), dolu[0][0] if dolu else None, dolu[-1][1] if dolu else None))
        # gövdeli aralıkları birleştir
        ar = []
        for f, t in dolu:
            if ar and ar[-1][1] == f:
                ar[-1][1] = t
            else:
                ar.append([f, t])
        print("      gövdeli aralıklar: " + " | ".join("%s..%s" % (f, t) for f, t in ar[:25]))
