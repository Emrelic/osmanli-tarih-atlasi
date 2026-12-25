#!/usr/bin/env python3
"""Değişmez 2s AÇIK kırılmaların TAM dökümü (JSON).

denetle.py açık satırında yerleşim adlarını 4'te keser (gosterilecek[:4]); bu betik
aynı hesabı (degismez2 yer_sarti=True → kapsam_disi → yil_temsili_ayir) çağırır ve
kırılan BÜTÜN açıklanmamış yerleşimi, günü ve ±30 gündeki madde adaylarını (kimlik, gün
farkı, başlık, yer) yazar. SALT OKUR; denetle.py'ye dokunmaz.

  py arac/uyum_dok.py [--cikti dosya.json] [--en-gec 2000-12-31]
"""
import argparse, json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import denetle as D


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--cikti", default="uyum_dok.json")
    ap.add_argument("--en-gec", default="2000-12-31")
    a = ap.parse_args()
    Y = D.yerlesimleri_yukle()
    O = D.olaylari_yukle()
    Yc = [y for y in Y if y.get("_kaynak") not in D.KUYRUK_DOSYALARI]
    kir, acik_ham = D.degismez2(Yc, O, ("s",), yer_sarti=True)
    acik_kapsam, _ = D.kapsam_disi(Y, acik_ham)
    _, acik_s = D.yil_temsili_ayir(acik_kapsam)
    cikti = []
    for d, tip, adlar4, baslik, fark in acik_s:
        k = kir.get(d, {})
        tam = sorted(k.get("eksik") or k.get("ad") or adlar4)
        g = D.gun_no(d) if isinstance(d, str) else None
        adaylar = []
        if g is not None:
            for o in O:
                try:
                    og = D.gun_no(o["t"])
                except Exception:
                    continue
                if abs(og - g) <= 30:
                    adaylar.append({"kimlik": o.get("kimlik"), "t": o["t"], "fark": og - g,
                                    "b": (o.get("b") or "")[:120],
                                    "yer": o.get("yer_id") or o.get("yer"),
                                    "dosya": o.get("_kaynak")})
        cikti.append({"gun": str(d), "anahtar": str(d), "tip": tip,
                      "yerlesimler": tam, "n": len(tam), "en_yakin_baslik": baslik,
                      "en_yakin_fark": fark, "adaylar": adaylar})
    cikti.sort(key=lambda r: r["gun"], reverse=True)
    json.dump(cikti, open(a.cikti, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(len(cikti), "açık gün,", sum(r["n"] for r in cikti), "yerleşim →", a.cikti)


if __name__ == "__main__":
    main()
