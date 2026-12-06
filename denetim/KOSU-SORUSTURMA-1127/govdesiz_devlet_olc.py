# -*- coding: utf-8 -*-
"""İki ham devletler_harita.js arasında: verilen günlerde ESKİDE gövdesi olup YENİDE hiç gövdesi
olmayan (ve tersi) boya anahtarları (30.11.2026, HAVVA, salt okuma).

Kullanım: py govdesiz_devlet_olc.py <eski kök> <yeni kök> <gün> [<gün> …]
"""
import ctypes
import json
import re
import sys

try:
    ctypes.windll.kernel32.SetPriorityClass(ctypes.windll.kernel32.GetCurrentProcess(), 0x40)  # IDLE
except Exception:
    pass


def gn(s):
    s = str(s)
    eksi = s.startswith("-")
    p = s.lstrip("-").split("-")
    return (int(p[0]) * (-1 if eksi else 1), int(p[1]) if len(p) > 1 else 1, int(p[2]) if len(p) > 2 else 1)


def oku(kok):
    t = open(kok + "/data/devletler_harita.js", encoding="utf-8").read()
    m = re.search(r"window\.DEVLET_HARITA\s*=\s*", t)
    H = json.JSONDecoder().raw_decode(t, m.end())[0]
    return {d["id"]: [(dn.get("f") or "0000", dn.get("t") or "9999", len(dn.get("g") or []))
                      for dn in d.get("dnm") or []] for d in H}


eski, yeni = oku(sys.argv[1]), oku(sys.argv[2])
print("kayıt: eski", len(eski), "· yeni", len(yeni))
print("eskide olup yenide HİÇ kaydı olmayan:", sorted(set(eski) - set(yeni)))
print("yenide olup eskide HİÇ kaydı olmayan:", len(set(yeni) - set(eski)), sorted(set(yeni) - set(eski))[:60])
for gun in sys.argv[3:]:
    def var(H):
        return {k for k, dn in H.items() if any(gn(f) <= gn(gun) < gn(t) and n > 0 for f, t, n in dn)}
    e, y = var(eski), var(yeni)
    print("\n%s: gövdeli devlet eski %d · yeni %d" % (gun, len(e), len(y)))
    print("  eskide VAR, yenide YOK (%d): %s" % (len(e - y), ", ".join(sorted(e - y))))
    print("  yenide VAR, eskide YOK (%d): %s" % (len(y - e), ", ".join(sorted(y - e))))
