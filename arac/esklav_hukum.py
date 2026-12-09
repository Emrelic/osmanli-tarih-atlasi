# -*- coding: utf-8 -*-
"""esklav_hukum.py — sahip.json kümelerine ÖN HÜKÜM (makine) verir; kaynak doğrulaması değildir.

ön hüküm:
  DENIZ-AYRIK     kopuk parça, hat deniz/boş (kara_orani < 0,5) → denizaşırı koloni/ada adayı
  KARA-AYIRAN     kopuk parça, hattın ≥ yarısı BAŞKA devlette → o devlet iki parçayı ayırıyor (enklav/koridor)
  KARA-BOSLUK     kopuk parça, hat karada ve çoğu sahipsiz → arada eksik toprak (atlas boşluğu ya da eksik petek)
  DELIK-ENKLAV    iç delik başka devletle dolu → devletin içinde başka devlet (enklav)
  DELIK-GOL       iç delik sahipsiz ve kara maskesinde değil → göl/iç deniz (doğal)
  DELIK-BOSLUK    iç delik sahipsiz ve karada → şüpheli boşluk (__BOSLUK__ ya da eksik petek)

Kullanım: py -I arac/esklav_hukum.py sahip.json --cikti hukum.json
"""
import json
import sys


def hukum(k):
    sh = k["sahipler"]
    n = k["nokta"] or 1
    # kendi devleti ayıran sayılmaz (ana gövdenin kendisi)
    diger = {d: c for d, c in sh.items() if d != k["devlet"]}
    toplam_diger = sum(diger.values())
    en = max(diger, key=diger.get) if diger else None
    if k["sinif"] == "DELIK":
        if diger:
            return "DELIK-ENKLAV", en
        if k["kara_orani"] < 0.5:
            return "DELIK-GOL", None
        return "DELIK-BOSLUK", None
    if k["kara_orani"] < 0.5 and toplam_diger < n / 2.0:
        return "DENIZ-AYRIK", None
    if toplam_diger >= n / 2.0:
        return "KARA-AYIRAN", en
    return "KARA-BOSLUK", None


def main():
    a = sys.argv[1:]
    cikti = a[a.index("--cikti") + 1]
    out = []
    for k in json.load(open(a[0], encoding="utf-8")):
        k["hukum"], k["ayiran"] = hukum(k)
        out.append(k)
    json.dump(out, open(cikti, "w", encoding="utf-8"), ensure_ascii=False)
    sayim = {}
    for k in out:
        sayim[k["hukum"]] = sayim.get(k["hukum"], 0) + 1
    print(sayim)


main()
