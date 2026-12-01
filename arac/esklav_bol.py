# -*- coding: utf-8 -*-
"""esklav_bol.py — hukum.json'dan kaynak doğrulama kuyruğunu çıkarır ve gruplara böler.

Kuyruk = Emre'nin listesindeki devletlerin
  · KARA-BOSLUK, DELIK-BOSLUK, DELIK-ENKLAV  (hepsi: şüpheli sınıflar)
  · KARA-AYIRAN, DENIZ-AYRIK                 (devlet başına alana göre en büyük ORNEK adet)
Kullanım: py -I arac/esklav_bol.py hukum.json <cikti-dizini> [ORNEK]
"""
import json
import os
import sys

GRUPLAR = {
    "G1-akdeniz": ["roma-imp", "roma-cumhuriyeti", "bati-roma", "bizans", "OSMANLI", "ceneviz", "venedik",
                   "papalik", "napoli", "napoli-dukaligi", "italya"],
    "G2-bati": ["fransa", "fransa-cumhuriyet", "ingiltere", "ispanya", "portekiz", "hollanda", "isvec",
                "avusturya", "almanya"],
    "G3-dogu": ["rusya", "sovyet-rusya", "lehistan", "polonya", "iran", "akkoyunlu", "karakoyunlu", "celayirli",
                "timurlu", "sasani", "safevi", "zend", "kacar", "afsar", "misir-sultanligi", "misir-kralligi",
                "memluk"],
    "G4-asya": ["cin-cumhuriyeti", "qing-hanedani", "ming-hanedani", "ingiliz-hindistani", "babur-imparatorlugu"],
}
SUPHELI = ("KARA-BOSLUK", "DELIK-BOSLUK", "DELIK-ENKLAV")
ORNEKLI = ("KARA-AYIRAN", "DENIZ-AYRIK")


def main():
    k = json.load(open(sys.argv[1], encoding="utf-8"))
    dizin = sys.argv[2]
    ornek = int(sys.argv[3]) if len(sys.argv) > 3 else 4
    os.makedirs(dizin, exist_ok=True)
    for ad, ids in GRUPLAR.items():
        kuyruk = []
        for d in ids:
            mine = [e for e in k if e["devlet"] == d]
            kuyruk += [e for e in mine if e["hukum"] in SUPHELI]
            for h in ORNEKLI:
                kuyruk += sorted([e for e in mine if e["hukum"] == h], key=lambda e: -e["km2"])[:ornek]
        for i, e in enumerate(kuyruk):
            e["no"] = "%s-%03d" % (ad.split("-")[0], i + 1)
        json.dump(kuyruk, open(os.path.join(dizin, "kuyruk_%s.json" % ad), "w", encoding="utf-8"),
                  ensure_ascii=False, indent=0)
        print(ad, len(kuyruk))


main()
