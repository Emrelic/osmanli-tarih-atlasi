import csv, glob, collections, os
S = r"C:\Users\emrem\AppData\Local\Temp\claude\s\241409702585\scratchpad" + "\\"
OUT = r"C:\atlas\.claude\worktrees\kron-capraz-2212\denetim\KRON-CAPRAZ-2212\sonuc-EMRELIC-B2.tsv"
HUK = {"teyit", "teyit-yil", "tarih-celiski", "teyit-edilemedi", "okunmadi"}
tum = []
for f in sorted(glob.glob(S + "parti_c*.tsv"), key=lambda x: int(os.path.basename(x)[7:-4])):
    for r in csv.DictReader(open(f, encoding="utf-8"), delimiter="\t"):
        tum.append(r)
sonuc = {}
for f in glob.glob(S + "res_c*.tsv"):
    for x in csv.reader(open(f, encoding="utf-8"), delimiter="\t"):
        if not x or x[0] == "anahtar":
            continue
        x = (x + [""] * 6)[:6]
        if x[1] not in HUK:
            x[1] = "okunmadi"; x[5] = ("hüküm tanınmadı; " + x[5])[:220]
        sonuc[x[0]] = x
satir = [["anahtar", "dosya", "t", "b", "hukum", "yeni_kaynak", "kaynak_kodu", "kaynak_tarihi", "not"]]
for r in tum:
    x = sonuc.get(r["anahtar"])
    if x:
        satir.append([r["anahtar"], r["dosya"], r["t"], r["b"].replace("\t", " "), x[1], x[2], x[3], x[4], x[5]])
    else:
        satir.append([r["anahtar"], r["dosya"], r["t"], r["b"].replace("\t", " "), "okunmadi", "", "", "", "henüz denenmedi (B2 sırası gelmedi)"])
open(OUT, "w", encoding="utf-8", newline="").write("\n".join("\t".join(y) for y in satir) + "\n")
print(len(satir) - 1, "madde;", dict(collections.Counter(x[4] for x in satir[1:])))
