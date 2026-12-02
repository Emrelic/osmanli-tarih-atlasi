# -*- coding: utf-8 -*-
"""Eski (30.11) ve yeni (02.12) 400 kesit dolgu olcumlerinin kiyasi. Yalniz okur."""
import glob
import os
import re
import sys

ISIT = r"C:\atlas-mac-tasima\_dolgu_anlik\_isit"
KOSU = [("eski-a", "1130-231626-21384"), ("eski-b", "1130-233334-17864"),
        ("yeni-a", "1202-190519-7244"), ("yeni-b", "1202-193117-3084")]

sayac_re = re.compile(r"(\w+) (\d+)")
blok = {}
for ad, d in KOSU:
    yol = os.path.join(ISIT, d)
    b = {}
    for f in sorted(glob.glob(os.path.join(yol, "blok_*.tamam"))):
        p = open(f, encoding="utf-8").read().split()
        b[int(p[0])] = float(p[2])
    blok[ad] = b
    top = {}
    yavas = 0.0
    yavas_n = 0
    yavas_kapanis = 0.0
    yavas_devlet = 0.0
    hesap_dilim = 0
    for f in sorted(glob.glob(os.path.join(yol, "isci_*.out"))):
        for s in open(f, encoding="utf-8", errors="replace"):
            if "sayaçları:" in s:
                for k, v in sayac_re.findall(s.split("sayaçları:")[1]):
                    top[k] = top.get(k, 0) + int(v)
            m = re.search(r"\[yavas\]\s+(\S+)\s+([\d.]+) sn \((\w+)", s)
            if m:
                yavas += float(m.group(2))
                yavas_n += 1
                if m.group(3) == "kapanis":
                    yavas_kapanis += float(m.group(2))
                else:
                    yavas_devlet += float(m.group(2))
            m = re.search(r"devlet hesap (\d+)", s)
            if m and "dilim" in s:
                hesap_dilim += int(m.group(1))
    print(ad, "| dilim sure toplami %.0f sn" % sum(b.values()),
          "| dilimlerde devlet hesap", hesap_dilim, "| sayaclar", top)
    print("   [yavas] satir %d, toplam %.0f sn (kapanis %.0f, devlet %.0f)"
          % (yavas_n, yavas, yavas_kapanis, yavas_devlet))

print()
print("dilim  kesit      eski-a  eski-b  yeni-a  yeni-b   yeni/eski")
for k in sorted(blok["eski-a"]):
    e1, e2 = blok["eski-a"].get(k, 0), blok["eski-b"].get(k, 0)
    y1, y2 = blok["yeni-a"].get(k, 0), blok["yeni-b"].get(k, 0)
    oran = (y1 + y2) / (e1 + e2) if (e1 + e2) else 0
    print("%3d    %3d-%3d  %7.0f %7.0f %7.0f %7.0f   %.2f"
          % (k // 20 + 1, k + 1, k + 20, e1, e2, y1, y2, oran))
