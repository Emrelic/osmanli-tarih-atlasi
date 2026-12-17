# -*- coding: utf-8 -*-
"""data/d_sinirlar_devam1217.js uretici: HAT-EKSIK tek satirlari icin "hat suruyor" kayitlari.

Geometri hat_kesit1217 ile ayni (veri-kaynak/d_bugunku_sinirlar.geojson, Natural Earth);
koordinat cizilmez. Girdi: arac/hat_devam1217_spec.json
  [{kok, cift, sinif_not, ref: [boylam, enlem] (donemin ILK tarafinda kalan nokta),
    donemler: [[a, b, f, t|null]], kaynak: [{ad, url, yer, not, okuma}]}]
Kosum: py arac/hat_devam1217.py [ek]   (ek="b": ikinci parti, ayri spec ve data dosyasi)
"""
import json
import os
import sys

EK = sys.argv[1] if len(sys.argv) > 1 else ""

from hat_kesit1217 import KOK, _oku, km, kunyeler, modern, yan


def main():
    sinir = _oku("veri-kaynak", "d_bugunku_sinirlar.geojson")["features"]
    ids = kunyeler()
    kayit = []
    for s in _oku("arac", "hat_devam1217%s_spec.json" % EK):
        h = [[round(p[0], 4), round(p[1], 4)] for p in modern(sinir, s["cift"], s.get("parca_no") or 1)]
        dayanak = [{k: x.get(k, "") for k in ("ad", "url", "yer", "not")} for x in s["kaynak"]]
        for a, b, f, t in s["donemler"]:
            assert a in ids and b in ids, (s["kok"], a, b)
            assert t is None or f < t, (s["kok"], f, t)
            kayit.append({
                "id": "%s-%s" % (s["kok"], f), "taraflar": [a, b], "f": f, "t": t,
                "kategori": "E", "sinif": "E", "sinif_not": "E: " + s["sinif_not"],
                "sol_taraf": a if yan(h, s["ref"]) == "sol" else b,
                "hat": h, "uzunluk_km": round(sum(km(h[i], h[i + 1]) for i in range(len(h) - 1)), 1),
                "geometri_kaynagi": "Natural Earth 10m admin-0 (bugünkü sınır, kamu malı) - veri-kaynak/d_bugunku_sinirlar.geojson",
                "kesinlik_km": None,
                "kesinlik_not": "ÖLÇÜLMEDİ: bugünkü hat, kaynağın andığı hattın vekilidir (~1:10M).",
                "dayanak": dayanak,
                "tarih_dayanak": " | ".join("%s <%s> (%s okuma)" % (x["ad"], x["url"], x.get("okuma", "?")) for x in s["kaynak"]),
            })
    assert len({k["id"] for k in kayit}) == len(kayit)
    govde = ",\n".join(json.dumps(k, ensure_ascii=False, separators=(",", ":")) for k in kayit)
    with open(os.path.join(KOK, "data", "d_sinirlar_devam1217%s.js" % EK), "w", encoding="utf-8", newline="\n") as fh:
        fh.write("// data/d_sinirlar_devam1217%s.js - HAT-EKSIK devam hatlari (17.12.2026)\n" % EK
                 + "// Üretici: arac/hat_devam1217.py - ELLE DÜZENLEME, yeniden üret.\n"
                 + "window.D_SINIRLAR_DEVAM1217%s = [\n" % EK.upper() + govde + "\n];\n")
    print(len(kayit), "kayit")


if __name__ == "__main__":
    main()
