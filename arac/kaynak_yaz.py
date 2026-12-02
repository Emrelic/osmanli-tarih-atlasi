# -*- coding: utf-8 -*-
"""KAYNAK YAZ — kronoloji maddesinin `kaynak:` alanını değiştirir (yalnız o alan; başka bayt değişmez).

GİRDİ  sekmeli dosya, başlık satırı: dosya  t  b  kaynak  [ic_not]
       dosya = data/ altındaki dosya adı, t = maddenin t: değeri, b = b: değerinin başı (ilk 25+ karakter yeter),
       kaynak = yeni kaynak künyesi (JS dizgesi içine konur), ic_not = (ops.) eski not / takvim beyanı.
KULLANIM  py -X utf8 arac/kaynak_yaz.py girdi.tsv [--yaz]      (--yaz yoksa yalnız sınar)
KURAL  Madde tek ve kesin eşleşmezse ATLANIR ve raporlanır; hiçbir şey tahminle yazılmaz.
       Maddede zaten `ic_not:` varsa yeni ic_not eklenmez (yinelenen anahtar ilkini yutar), rapora yazılır.
ÇIKIŞ  0 hepsi yazılabildi · 1 atlanan var
"""
import csv
import os
import re
import sys

DATA = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "data")


def js(s):
    return s.replace("\\", "\\\\").replace('"', '\\"')


def madde_bul(metin, t, b):
    aday = []
    for m in re.finditer(r't:"' + re.escape(t) + r'",\s*b:"', metin):
        bas = m.end()
        if metin.startswith(b, bas):
            aday.append(m)
    return aday


def uygula(metin, m):
    """m: t:..,b:" eşleşmesi. Döner (yeni_metin_fonksiyonu_icin bas, kaynak_bas, kaynak_son, var_ic_not)."""
    bas = m.start()
    sonraki = metin.find("\n{ ", m.end())
    son = sonraki if sonraki >= 0 else len(metin)
    blok = metin[bas:son]
    k = re.search(r'kaynak:"((?:[^"\\]|\\.)*)"', blok)
    if not k:
        return None
    return bas + k.start(), bas + k.end(), bool(re.search(r"\bic_not:", blok))


def main(a):
    yaz = "--yaz" in a
    a = [x for x in a if x != "--yaz"]
    satirlar = list(csv.DictReader(open(a[0], encoding="utf-8"), delimiter="\t"))
    atlanan = 0
    dosyalar = {}
    for r in satirlar:
        yol = os.path.join(DATA, r["dosya"])
        metin = dosyalar.get(yol) or open(yol, encoding="utf-8", newline="").read()
        ad = bulundu = madde_bul(metin, r["t"], r["b"])
        if len(bulundu) != 1:
            print(f"ATLANDI ({len(bulundu)} eşleşme): {r['dosya']} {r['t']} {r['b'][:40]}")
            atlanan += 1
            continue
        u = uygula(metin, bulundu[0])
        if not u:
            print(f"ATLANDI (kaynak alanı yok): {r['dosya']} {r['t']} {r['b'][:40]}")
            atlanan += 1
            continue
        ks, ke, var_ic = u
        yeni = 'kaynak:"' + js(r["kaynak"]) + '"'
        ic = (r.get("ic_not") or "").strip()
        if ic and not var_ic:
            yeni += ', ic_not:"' + js(ic) + '"'
        elif ic and var_ic:
            print(f"UYARI (maddede ic_not var, eklenmedi): {r['dosya']} {r['t']} {r['b'][:40]} :: {ic[:80]}")
        metin = metin[:ks] + yeni + metin[ke:]
        dosyalar[yol] = metin
        print(f"TAMAM: {r['dosya']} {r['t']} {r['b'][:40]}")
    if yaz:
        for yol, metin in dosyalar.items():
            open(yol, "w", encoding="utf-8", newline="").write(metin)
        print(f"yazılan dosya: {len(dosyalar)}")
    else:
        print("(sınama — dosyaya yazılmadı)")
    return 1 if atlanan else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
