# -*- coding: utf-8 -*-
"""esklav_sahip.py — kopuk parçayı ana gövdeden AYIRAN yerin sahibini sorar (YALNIZ OKUR).

Her olgu kümesi (esklav_sinif.py çıktısı) için:
  KARA-ESKLAV / DENIZ-ESKLAV : ana gövde ile parça arasındaki en yakın hattın iç noktaları
  DELIK                      : deliğin ağırlık merkezi
o olgunun `gun`ünde hangi devletin gövdesine düştüğünü bulur.
  sahip = [başka devlet kimlikleri]  → koridoru/boşluğu o devlet dolduruyor (gerçek enklav/ayrım)
  sahip = []                         → hiçbir devlet yok (boşluk: deniz/göl/çöl ya da eksik veri)
Not: Osmanlı tâbi gövdeleri (`v`) ve dolgu katmanı bu sorguda YOK (yalnız dönem gövdeleri).

Kullanım: py -I arac/esklav_sahip.py --veri <data dizini> --kume kume.json --cikti sahip.json
"""
import argparse
import json
import sys

import shapely
from shapely.geometry import Point

sys.path.insert(0, __file__.rsplit("/", 1)[0])
from esklav_tara import blok, govde  # noqa: E402


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--veri", required=True)
    ap.add_argument("--kume", required=True)
    ap.add_argument("--cikti", required=True)
    a = ap.parse_args()
    kume = json.load(open(a.kume, encoding="utf-8"))
    hedef = [k for k in kume if k["sinif"] != "LEKE" and k.get("gun") and not k["gun"].startswith("-")]

    ham = open(a.veri.rstrip("/") + "/devletler_harita.js", encoding="utf-8").read()
    par, ph, dh = blok(ham, "DEVLET_PARCALAR"), blok(ham, "DEVLET_PARCA_HALKA"), blok(ham, "DEVLET_HARITA")
    del ham
    donem = []   # (f, t, devlet, geometri-kaynağı, anahtar)
    for s in dh:
        for i, p in enumerate(s.get("dnm", [])):
            donem.append((p["f"], p["t"], s["id"], ("d", p.get("g"))))
    hamo = open(a.veri.rstrip("/") + "/donemler.js", encoding="utf-8").read()
    opar, oph, odon = blok(hamo, "PARCALAR"), blok(hamo, "PARCA_HALKA"), blok(hamo, "DONEMLER")
    del hamo
    for d in odon:
        donem.append((d["f"], d["t"], "OSMANLI", ("o", d.get("o"))))

    onbellek = {}

    def agac(i):
        if i not in onbellek:
            f, t, dev, (tur, g) = donem[i]
            polys = govde(g, par, ph) if tur == "d" else govde(g, opar, oph)
            onbellek[i] = (shapely.STRtree(polys), polys) if polys else None
        return onbellek[i]

    def sahipler(gun, noktalar):
        out = {}
        for i, (f, t, dev, _) in enumerate(donem):
            if not (f <= gun < t):
                continue
            ag = agac(i)
            if not ag:
                continue
            tree, polys = ag
            for pt in noktalar:
                if len(tree.query(Point(pt), predicate="intersects")):
                    out[dev] = out.get(dev, 0) + 1
        return out

    sonuc = []
    for n, k in enumerate(hedef):
        if k["sinif"] == "DELIK":
            nok = [tuple(k["merkez"])]
        else:
            if not (k.get("yakin_ana") and k.get("yakin_parca")):
                continue
            (x1, y1), (x2, y2) = k["yakin_ana"], k["yakin_parca"]
            nok = [(x1 + (x2 - x1) * t / 8.0, y1 + (y2 - y1) * t / 8.0) for t in range(1, 8)]
        sh = sahipler(k["gun"], nok)
        k2 = dict(k)
        k2["sahipler"] = sh
        k2["nokta"] = len(nok)
        sonuc.append(k2)
        if n % 200 == 0:
            print(n, "/", len(hedef), flush=True)
    json.dump(sonuc, open(a.cikti, "w", encoding="utf-8"), ensure_ascii=False)
    print("sorgulanan küme:", len(sonuc))


main()
