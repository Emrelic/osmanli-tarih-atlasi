# -*- coding: utf-8 -*-
"""Bir `devletler_harita.js` ham çıktısında, verilen tarihlerde BOYALI toplam alanı ölçer (30.11.2026).

Amaç: iki koşunun çıktısını karşılaştırmak (yeni koşu, dolgusuz yayınlanırsa harita ne kadar "delikli"?).
Yalnız okur. Alan: halka başına küresel yaklaşık (enlem kosinüsüyle ölçeklenmiş ayakkabı bağı), km².
Parça = ilk halka dış, kalanlar delik (DEVLET_PARCA_HALKA). Devletler arası örtüşme AYIKLANMAZ
(iki dosyada da aynı yöntem ⇒ fark yine anlamlı; mutlak değer üst sınırdır).

Kullanım: py boyali_alan_olc.py <devletler_harita.js> 1300-01-01 1500-01-01 ...
"""
import json
import math
import sys


def bolum(metin, ad, son_ad):
    b = metin.index("window.%s = " % ad) + len("window.%s = " % ad)
    s = metin.index("window.%s = " % son_ad) if son_ad else len(metin)
    govde = metin[b:s].rstrip()
    if govde.endswith(";"):
        govde = govde[:-1]
    return json.loads(govde)


def halka_km2(h):
    if len(h) < 3:
        return 0.0
    top = 0.0
    R = 6371.0088
    for i in range(len(h)):
        x1, y1 = h[i][0], h[i][1]
        x2, y2 = h[(i + 1) % len(h)][0], h[(i + 1) % len(h)][1]
        top += math.radians(x2 - x1) * (2 + math.sin(math.radians(y1)) + math.sin(math.radians(y2)))
    return abs(top) * R * R / 2.0


def main():
    yol, tarihler = sys.argv[1], sys.argv[2:]
    with open(yol, encoding="utf-8") as f:
        metin = f.read()
    halkalar = bolum(metin, "DEVLET_PARCALAR", "DEVLET_PARCA_HALKA")
    alan = [halka_km2(h) for h in halkalar]
    del halkalar
    parca = bolum(metin, "DEVLET_PARCA_HALKA", "DEVLET_HARITA")
    harita = bolum(metin, "DEVLET_HARITA", "URETIM_IZI")
    del metin
    p_alan = [max(0.0, alan[p[0]] - sum(alan[i] for i in p[1:])) if p else 0.0 for p in parca]
    kayit = harita if isinstance(harita, list) else list(harita.values())
    ornek = kayit[0]
    print("devlet kaydı:", len(kayit), "· örnek anahtarlar:", sorted(ornek.keys())[:12])
    dnm_ad = "dnm" if "dnm" in ornek else [k for k in ornek if isinstance(ornek[k], list)][0]
    print("dönem alanı:", dnm_ad, "· örnek dönem anahtarları:", sorted(ornek[dnm_ad][0].keys()))
    for t in tarihler:
        top, n = 0.0, 0
        enb = []
        for d in kayit:
            for dn in d[dnm_ad]:
                if dn["f"] <= t < dn["t"]:
                    a = sum(p_alan[i] for i in dn["g"])
                    top += a
                    n += 1
                    enb.append((a, d.get("id", "?")))
                    break
        enb.sort(reverse=True)
        print("%s · boyalı devlet %4d · toplam %12.0f km² · en büyük 5: %s" % (
            t, n, top, ", ".join("%s %.0f" % (k, a) for a, k in enb[:5])))


if __name__ == "__main__":
    main()
