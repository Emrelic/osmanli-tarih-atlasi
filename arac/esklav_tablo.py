# -*- coding: utf-8 -*-
"""esklav_tablo.py — hukum.json + sonuc_G*.json → TABLO.md ve sayım tablosu (RAPOR.md'ye girer).

Etiket kuralı: kaynak OKUNMAMIŞ (durum != "okundu") kaydın hükmü KESİN sayılmaz,
"ön-" öneki alır (ön-gercek, ön-hata ...). Yalnız kaynağı okunmuş kayıt kesin etiket taşır.

Kullanım: py -I arac/esklav_tablo.py <denetim dizini>
"""
import collections
import glob
import json
import os
import sys

ETIKET = {"GERCEK": "GERÇEK", "KISMEN": "KISMEN", "ATLAS-HATASI": "ATLAS HATASI", "DOGRULANAMADI": "DOĞRULANAMADI"}


def etiket(r):
    e = ETIKET.get(r.get("sonuc"), "DOĞRULANAMADI")
    if r.get("durum") != "okundu" and e != "DOĞRULANAMADI":
        return "ön-" + e.lower()
    return e


def main():
    d = sys.argv[1]
    hukum = {}
    for g in glob.glob(os.path.join(d, "kuyruk", "kuyruk_*.json")):
        for k in json.load(open(g, encoding="utf-8")):
            hukum[k["no"]] = k
    sonuc = {}
    for g in sorted(glob.glob(os.path.join(d, "sonuc_G*.json"))):
        for r in json.load(open(g, encoding="utf-8")):
            sonuc[r["no"]] = r
    satir = ["# Eksklav / enklav / boşluk tablosu (kuyruk kayıtları)", "",
             "Etiket `ön-…` ise kaynak OKUNMADI (genel bilgiye dayalı ön tarama); kesin sayılmaz.", "",
             "| no | devlet | dönem | yer | km² | ara km | makine hükmü | sonuç | neden | kaynak | durum |",
             "|---|---|---|---|---|---|---|---|---|---|---|"]
    sayim = collections.defaultdict(collections.Counter)
    for no in sorted(hukum):
        k = hukum[no]
        r = sonuc.get(no)
        if not r:
            r = {"yer": "", "sonuc": "DOGRULANAMADI", "neden": "ajan sonuç yazmadı", "kaynak": "", "durum": "okunmadi"}
        e = etiket(r)
        sayim[k["devlet"]][e] += 1
        c = lambda s: str(s or "").replace("|", "/").replace("\n", " ")
        satir.append("| %s | %s | %s→%s | %s | %d | %s | %s | %s | %s | %s | %s |" % (
            no, k["devlet"], k["f"][:10], k["t"][:10], c(r.get("yer")), k["km2"], k.get("uzaklik_km") or "-",
            k["hukum"], e, c(r.get("neden")), c(r.get("kaynak")), c(r.get("durum"))))
    open(os.path.join(d, "TABLO.md"), "w", encoding="utf-8").write("\n".join(satir) + "\n")
    tum = sorted({e for c in sayim.values() for e in c})
    sat = ["| devlet | " + " | ".join(tum) + " | toplam |", "|---|" + "---|" * (len(tum) + 1)]
    gt = collections.Counter()
    for dv in sorted(sayim):
        c = sayim[dv]
        gt.update(c)
        sat.append("| %s | " % dv + " | ".join(str(c[t]) for t in tum) + " | %d |" % sum(c.values()))
    sat.append("| **TOPLAM** | " + " | ".join(str(gt[t]) for t in tum) + " | %d |" % sum(gt.values()))
    open(os.path.join(d, "sayim.md"), "w", encoding="utf-8").write("\n".join(sat) + "\n")
    print("\n".join(sat[-1:]), len(hukum), "kayıt;", len(sonuc), "sonuç")


main()
