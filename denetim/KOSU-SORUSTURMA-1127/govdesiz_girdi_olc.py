# -*- coding: utf-8 -*-
"""Gövdesiz kalan devletlerin koşu girdi tabanındaki yerleşimleri (salt okuma, IDLE).
Kullanım: py -B govdesiz_girdi.py <kök>"""
import ctypes
import sys

sys.dont_write_bytecode = True
try:
    ctypes.windll.kernel32.SetPriorityClass(ctypes.windll.kernel32.GetCurrentProcess(), 0x40)
except Exception:
    pass
KOK = sys.argv[1]
sys.path.insert(0, KOK + "/arac")
import girdi  # noqa: E402

HEDEF = ["arnavutluk-iskenderbey", "cemisgezek-beyligi", "ceneviz", "esrefogullari", "fezzan", "haciemir",
         "hurmuz-sultanligi", "idrisi-asir", "libya-fransiz-fizan", "mahra-sultanligi", "samtshe-atabegligi",
         "taceddin", "karadag", "urdun-emirligi", "yemen"]
GUNLER = {"karadag": ["1700-01-01", "1900-01-01"], "urdun-emirligi": ["1923-01-01"], "yemen": ["1300-01-01"],
          "cemisgezek-beyligi": ["1300-01-01"], "ceneviz": ["1300-01-01"], "esrefogullari": ["1300-01-01"],
          "hurmuz-sultanligi": ["1300-01-01"], "idrisi-asir": ["1923-01-01"], "mahra-sultanligi": ["1923-01-01"]}


def gn(s):
    s = str(s)
    eksi = s.startswith("-")
    p = s.lstrip("-").split("-")
    return (int(p[0]) * (-1 if eksi else 1), int(p[1]) if len(p) > 1 else 1, int(p[2]) if len(p) > 2 else 1)


Y = girdi.yukle(sessiz=True)
D = {d["id"]: d for d in girdi.oku_devletler()}
print("yerleşim", len(Y), "· devlet", len(D))
# boya anahtarı -> devlet kimlikleri
anahtar = {}
for d in D.values():
    anahtar.setdefault(d.get("harita") or d["id"], []).append(d["id"])
kdag = {}
for y in Y:
    kdag[y.get("k") or 0] = kdag.get(y.get("k") or 0, 0) + 1
print("k dağılımı (bütün girdi):", sorted(kdag.items()))
for h in HEDEF:
    kimlikler = set(anahtar.get(h, [])) | {h}
    print("\n=== %s · boya anahtarını taşıyan künyeler: %s" % (h, ", ".join(
        "%s[%s..%s harita=%s]" % (k, D[k].get("f"), D[k].get("t"), D[k].get("harita")) if k in D else k + "[KÜNYE YOK]"
        for k in sorted(kimlikler))))
    sat = []
    for y in Y:
        ds = [p for p in y.get("s") or [] if p.get("d") in kimlikler]
        if ds:
            sat.append((y, ds))
    kk = {}
    for y, _ in sat:
        kk[y.get("k") or 0] = kk.get(y.get("k") or 0, 0) + 1
    print("  yerleşim %d · k dağılımı %s" % (len(sat), sorted(kk.items())))
    if len(sat) <= 14:
        for y, ds in sat:
            print("   - %s k=%s (%.2f,%.2f) kur=%s bit=%s m=%s [%s] : %s" % (
                y["ad"], y.get("k"), y.get("lat") or 0, y.get("lon") or 0, y.get("kur"), y.get("bit"), y.get("m"),
                y.get("_kaynak"), " ; ".join("%s..%s" % (p.get("f"), p.get("t")) for p in ds)))
    for g in GUNLER.get(h, []):
        o = [(y, p) for y, ds in sat for p in ds if gn(p.get("f") or "-99999") <= gn(g) < gn(p.get("t") or "99999")]
        print("  %s günü sahipli nokta %d: %s" % (g, len(o), ", ".join("%s(k%s)" % (y["ad"], y.get("k")) for y, _ in o[:40])))
