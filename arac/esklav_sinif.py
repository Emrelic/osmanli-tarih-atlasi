# -*- coding: utf-8 -*-
"""esklav_sinif.py — esklav_ozet.py kayıtlarını OLGU kümelerine ve sınıflara ayırır.

Aynı devletin merkezi ≤ KUME_DERECE içinde kalan parça/delik kayıtları tek "olgu"dur
(parça ince değişse de aynı yer). Sınıflar:
  DENIZ-ESKLAV   kopuk, ana gövdeye hat çoğunlukla deniz (kara_orani < 0,5) → denizaşırı koloni/ada
  KARA-ESKLAV    kopuk, hat çoğunlukla kara (≥ 0,5), uzaklık > BOGAZ_KM → koridorda yerleşim/petek
                 eksik olabilir ya da gerçek kara eksklavı (en şüpheli sınıf)
  LEKE           kopuk, alan < LEKE_KM2 (tek-iki petek)
  DELIK          gövde içi boşluk ≥ DELIK_KM2
  (uzaklık ≤ BOGAZ_KM olan kopuk parçalar Boğaz/dar su geçidi sayılır ve atılır.)

Kullanım: py -I arac/esklav_sinif.py <ozet.json>... --cikti <kume.json>
"""
import json
import sys

BOGAZ_KM = 20.0
LEKE_KM2 = 100.0
DELIK_KM2 = 200.0
KUME_DERECE = 2.0


def sinif(e):
    if e["tur"] == "DELIK":
        return "DELIK" if e["km2"] >= DELIK_KM2 else None
    if e["uzaklik_km"] <= BOGAZ_KM:
        return None
    if e["km2"] < LEKE_KM2:
        return "LEKE"
    return "KARA-ESKLAV" if e["kara_orani"] >= 0.5 else "DENIZ-ESKLAV"


def main():
    a = sys.argv[1:]
    cikti = a[a.index("--cikti") + 1]
    girdi = [x for i, x in enumerate(a) if not x.startswith("--") and (i == 0 or a[i - 1] != "--cikti")]
    kayit = []
    for y in girdi:
        for e in json.load(open(y, encoding="utf-8")):
            s = sinif(e)
            if s:
                e["sinif"] = s
                kayit.append(e)
    kayit.sort(key=lambda e: (e["devlet"], e["sinif"], e["f"]))
    kume = []
    for e in kayit:
        for k in kume:
            if (k["devlet"] == e["devlet"] and k["sinif"] == e["sinif"]
                    and abs(k["merkez"][0] - e["merkez"][0]) <= KUME_DERECE
                    and abs(k["merkez"][1] - e["merkez"][1]) <= KUME_DERECE):
                k["f"] = min(k["f"], e["f"])
                k["t"] = max(k["t"], e["t"])
                if e["km2"] > k["km2"]:
                    k["km2"] = e["km2"]
                    k["merkez"] = e["merkez"]
                    k["gun"] = e.get("gun")
                    k["yakin_ana"] = e.get("yakin_ana")
                    k["yakin_parca"] = e.get("yakin_parca")
                k["uzaklik_km"] = min(k["uzaklik_km"] or 1e9, e["uzaklik_km"] or 1e9)
                k["kayit"] += 1
                break
        else:
            kume.append({"devlet": e["devlet"], "ad": e["ad"], "sinif": e["sinif"],
                         "f": e["f"], "t": e["t"], "km2": e["km2"], "merkez": e["merkez"],
                         "uzaklik_km": e["uzaklik_km"], "kara_orani": e["kara_orani"], "kayit": 1,
                         "gun": e.get("gun"), "yakin_ana": e.get("yakin_ana"),
                         "yakin_parca": e.get("yakin_parca")})
    json.dump(kume, open(cikti, "w", encoding="utf-8"), ensure_ascii=False)
    sayim = {}
    for k in kume:
        sayim[k["sinif"]] = sayim.get(k["sinif"], 0) + 1
    print("küme:", len(kume), sayim)


main()
