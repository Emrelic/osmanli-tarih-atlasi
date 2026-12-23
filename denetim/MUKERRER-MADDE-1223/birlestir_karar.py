# -*- coding: utf-8 -*-
"""cift.tsv (betik) + karar*.tsv (elle başlık okuması, HAVVA 23.12) → sonuc.tsv + sayım. YALNIZ OKUR/YAZAR bu klasörde.
Son sınıf:
  MUKERRER   aynı olay, aynı ya da aynı türden iki dosya → tek maddeye indirilmeli (hangisi kalır: kaynağı güçlü olan)
  GORUNUM    aynı olay, biri olaylar*, öteki kronoloji_sinir* → BILINEN_AYRI'ye beyan adayı (LAB19/EMRELİC 21.11 emsali)
  PARCA      aynı antlaşma/olay, AYRI bölge/kesim → Değişmez 2 her yere madde ister; BILINEN_AYRI'ye beyan adayı
  AYRI       ayrı olay (ölçütün yanlış eşleşmesi) → BILINEN_AYRI'ye beyan adayı
  ELLE       karar verilemedi
"ÇELİŞKİ" notlu satırlar: aynı olay iki farklı günle/sahiple yazılmış → CELISKI-DEFTERI adayı.
"""
import collections, csv, os, sys
sys.stdout.reconfigure(encoding="utf-8")
B = os.path.dirname(os.path.abspath(__file__))
PARCA_DUZELT = {32, 36, 37, 81, 82, 115}
karar = {}
for ad in ("karar.tsv", "karar2.tsv", "karar3.tsv"):
    for l in open(os.path.join(B, ad), encoding="utf-8"):
        p = l.rstrip("\n").split("\t")
        if not p[0].isdigit():
            continue
        n = int(p[0])
        karar[n] = ("PARCA" if n in PARCA_DUZELT else p[1], p[2])
r = list(csv.DictReader(open(os.path.join(B, "cift.tsv"), encoding="utf-8"), delimiter="\t"))
assert len(r) == len(karar) == 175, (len(r), len(karar))
say, celiski = collections.Counter(), []
with open(os.path.join(B, "sonuc.tsv"), "w", encoding="utf-8", newline="\n") as f:
    f.write("no\tsonuc\tnot\tgun_fark\tdosya_a\tdosya_b\tkimlik_a\tkimlik_b\tt_a\tt_b\tb_a\tb_b\n")
    for i, x in enumerate(r, 1):
        k, notu = karar[i]
        if k == "AYNI":
            da, db = x["dosya_a"], x["dosya_b"]
            gor = ("olaylar" in da and "kronoloji_sinir" in db) or ("olaylar" in db and "kronoloji_sinir" in da)
            k = "GORUNUM" if gor else "MUKERRER"
        if "ÇELİŞKİ" in notu:
            celiski.append(i)
        say[k] += 1
        f.write("\t".join([str(i), k, notu, x["gun_fark"], x["dosya_a"], x["dosya_b"], x["kimlik_a"], x["kimlik_b"],
                           x["t_a"], x["t_b"], x["b_a"], x["b_b"]]) + "\n")
print(dict(say), "toplam", sum(say.values()))
print("ÇELİŞKİ notlu:", celiski)
