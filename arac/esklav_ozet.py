# -*- coding: utf-8 -*-
"""esklav_ozet.py — tarama.json kayıtlarını (devlet, parça) başına dönem aralıklarına birleştirir.

Kullanım: py -I arac/esklav_ozet.py <tarama.json>... --cikti <ozet.json> [--min-km2 N]
Aynı devletin aynı parçası (merkez ~0,1° içinde) ardışık/ayrık dönemlerde tek kayıt olur.
"""
import json
import sys


def main():
    a = sys.argv[1:]
    cikti = a[a.index("--cikti") + 1]
    mn = float(a[a.index("--min-km2") + 1]) if "--min-km2" in a else 0.0
    girdi = [x for i, x in enumerate(a) if not x.startswith("--") and (i == 0 or a[i - 1] not in ("--cikti", "--min-km2"))]
    kayit = {}
    for yol in girdi:
        for r in json.load(open(yol, encoding="utf-8")):
            for tur, liste in (("KOPUK", r["kopuklar"]), ("DELIK", r["delikler"])):
                for k in liste:
                    if k["km2"] < mn:
                        continue
                    anahtar = (r["devlet"], tur, round(k["merkez"][0], 1), round(k["merkez"][1], 1))
                    e = kayit.setdefault(anahtar, {
                        "devlet": r["devlet"], "ad": r.get("ad_devlet") or r["devlet"], "tur": tur,
                        "merkez": k["merkez"], "km2": k["km2"], "uzaklik_km": k.get("uzaklik_km"),
                        "kara_orani": k["kara_orani"], "donemler": []})
                    e["donemler"].append([r["f"], r["t"]])
                    if k["km2"] >= e["km2"] or "gun" not in e:
                        # en büyük kayıt: sorgu günü ve en yakın hat uçları bundan alınır
                        e["gun"] = r["f"]
                        e["yakin_ana"] = k.get("yakin_ana")
                        e["yakin_parca"] = k.get("yakin_parca")
                    e["km2"] = max(e["km2"], k["km2"])
    out = []
    for e in kayit.values():
        d = sorted(e["donemler"])
        e["f"] = d[0][0]
        e["t"] = max(x[1] for x in d)
        e["donem_sayisi"] = len(d)
        del e["donemler"]
        out.append(e)
    out.sort(key=lambda e: (e["devlet"], e["f"]))
    json.dump(out, open(cikti, "w", encoding="utf-8"), ensure_ascii=False)
    kop = [e for e in out if e["tur"] == "KOPUK"]
    print("kayıt:", len(out), "· kopuk:", len(kop), "· delik:", len(out) - len(kop))


main()
