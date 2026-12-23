"""Çeviri doğruluk sonuçlarını dil başına birleştir (HAVVA 23.12.2026).
kullanım (worktree kökünden): py -I birlestir.py <ikinci-tur seçim dizini>
- ilk tur: sonuc-parca/<dil>-NNN-KKK.tsv · ikinci tur: sonuc-parca/<dil>-ik-NNN.tsv
- DOGRULANAMADI satırı ikinci turda denetlendiyse düşer; ikinci turda bulunamayan kimlik YETIM olarak kalır.
çıktı: denetim/CEVIRI-DOGRULUK-1223/<dil>-sonuc.tsv + OZET-HAVVA.tsv
"""
import collections, glob, json, os, re, sys
W = "denetim/CEVIRI-DOGRULUK-1223"; SP = os.path.join(W, "sonuc-parca"); IK = sys.argv[1]
BAS = "kayit_id\ttur\thata_turu\tciddiyet\taciklama\tonerilen_duzeltme\ttur_no\n"
ozet = ["dil\tilk_tur_grup\tikinci_tur_dosya\thata_satiri\tyuksek\torta\tyetim\tbaskin_turler\n"]
for dil in ("ur", "sw", "az", "bg", "ka"):
    ik_ids = set()
    for f in glob.glob(os.path.join(IK, dil + "-ik-*.json")):
        ik_ids |= {o["id"] for o in json.load(open(f, encoding="utf-8"))}
    satir, dog = [], set()
    ilk = sorted(f for f in glob.glob(os.path.join(SP, dil + "-*.tsv")) if re.search(r"-\d{3}-\d{3}\.tsv$", f))
    iki = sorted(glob.glob(os.path.join(SP, dil + "-ik-*.tsv")))
    for tur_no, liste in (("1", ilk), ("2", iki)):
        for f in liste:
            for l in open(f, encoding="utf-8"):
                p = l.rstrip("\n").split("\t")
                if not p or p[0] == "kayit_id" or len(p) < 4: continue
                p = (p + [""] * 6)[:6]
                if p[2] == "DOGRULANAMADI":
                    dog.add(p[0]); continue
                if p[3] not in ("yuksek", "orta"): continue
                satir.append(p + [tur_no])
    yetim = sorted(dog - ik_ids)
    for y in yetim: satir.append([y, "", "YETIM", "", "Türkçe kaynağı yok (yetim kayıt); denetlenemedi", "", "2"])
    with open(os.path.join(W, dil + "-sonuc.tsv"), "w", encoding="utf-8", newline="\n") as o:
        o.write(BAS)
        for p in satir: o.write("\t".join(x.replace("\t", " ") for x in p) + "\n")
    h = [p for p in satir if p[2] != "YETIM"]
    c = collections.Counter(p[2] for p in h)
    ozet.append("%s\t%d\t%d\t%d\t%d\t%d\t%d\t%s\n" % (dil, len(ilk), len(iki), len(h),
                sum(p[3] == "yuksek" for p in h), sum(p[3] == "orta" for p in h), len(yetim),
                ", ".join("%s %d" % kv for kv in c.most_common(4))))
open(os.path.join(W, "OZET-HAVVA.tsv"), "w", encoding="utf-8", newline="\n").write("".join(ozet))
print("".join(ozet))
