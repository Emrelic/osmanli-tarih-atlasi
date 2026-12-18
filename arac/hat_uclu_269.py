# -*- coding: utf-8 -*-
"""Fransa–Belçika–Lüksemburg üçlü sınır noktasında üç D hattını tek noktada buluşturur (post-it #269).

Üç hat iki ayrı kaynaktan kesilmişti (Natural Earth üçlü noktası 5.7907,49.5378;
geoBoundaries 5.81812,49.54631) ve BE-LU ile FR-LU hatları üçlü noktanın batısına taşıyordu.
Ortak nokta: geoBoundaries (Runfola vd. 2020, CC BY 4.0) BEL ADM0 köşesi.
FR-LU'nun üçlü noktadan sonraki iki köşesi geoBoundaries LUX ADM0'dandır.

İdempotent. harita_kesit_hat.py ya da ARAC-D3BATI-URET-0916.py yeniden koşulursa bu da koşulur.
"""
import json
import os
import sys

KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
UC = [5.81812, 49.54631]
NOT = " · #269 (18.12.2026): üçlü sınır noktası geoBoundaries 5.81812,49.54631'e getirildi (arac/hat_uclu_269.py)"


def be_lu(h):
    i = min(range(len(h)), key=lambda k: (h[k][0] - UC[0]) ** 2 + (h[k][1] - UC[1]) ** 2)
    return [UC] + h[i + 1:]


def fr_lu(h):
    i = h.index([5.8396, 49.4999])
    return [UC, [5.81717, 49.53703], [5.83449, 49.52678]] + h[i:]


def be_fr(h):
    # doğudan batıya yazılı: başa üçlü nokta eklenir
    return h if h[0] == UC else [UC] + h


ISLER = {
    "data/d_sinirlar_1950.js": {"d1950-belcika-luksemburg": be_lu,
                                "d1950-luksemburg-fransa-cumhu": fr_lu},
    "data/d_sinirlar_avrupa_bati.js": {"d1923-be-fr": be_fr},
}


def main():
    for yol, isler in ISLER.items():
        tam = os.path.join(KOK, yol)
        with open(tam, "rb") as f:
            satirlar = f.read().decode("utf-8").split("\n")
        bulunan = set()
        for n, s in enumerate(satirlar):
            for kimlik, fn in isler.items():
                if not s.startswith('{"id":"%s",' % kimlik):
                    continue
                bulunan.add(kimlik)
                a = s.index('"hat":') + len('"hat":')
                hat, b = json.JSONDecoder().raw_decode(s, a)
                yeni = fn(hat)
                if yeni == hat:
                    print(kimlik, "zaten düzgün")
                    continue
                s = s[:a] + json.dumps(yeni, separators=(",", ":")) + s[b:]
                g = s.index('"geometri_kaynagi":"') + len('"geometri_kaynagi":"')
                _, son = json.JSONDecoder().raw_decode(s, g - 1)
                satirlar[n] = s[:son - 1] + NOT + s[son - 1:]
                print(kimlik, len(hat), "->", len(yeni), "köşe")
        if bulunan != set(isler):
            sys.exit("BULUNAMADI: %s" % (set(isler) - bulunan))
        with open(tam, "wb") as f:
            f.write("\n".join(satirlar).encode("utf-8"))


if __name__ == "__main__":
    main()
