import csv, re, collections
S = r"C:\Users\emrem\AppData\Local\Temp\claude\s\241409702585\scratchpad" + "\\"
B = r"C:\atlas\.claude\worktrees\kron-capraz-2212\denetim\KRON-CAPRAZ-2212\sonuc-EMRELIC-B.tsv"
rows = list(csv.reader(open(B, encoding="utf-8"), delimiter="\t"))
dil = {r["anahtar"]: r for r in csv.DictReader(open(S + "dilim-B.tsv", encoding="utf-8"), delimiter="\t")}
RX = re.compile(r"denenmedi|aranmad|aranamad|Bu turda", re.I)
aday = [r for r in rows[1:] if r[4] == "teyit-edilemedi" and RX.search(r[8]) and not re.search(r"aranıp yok", r[8])]
print("aranmamis", len(aday))
# bolgeye gore sirala: devlet kimligi anahtarin basinda
def bolge(a):
    k = a.split("#")[0]
    return k
aday.sort(key=lambda r: (bolge(r[0]), r[0]))
N = 13
for i in range(0, len(aday), N):
    w = csv.writer(open(S + "parti_c%d.tsv" % (i // N + 1), "w", encoding="utf-8", newline=""), delimiter="\t")
    w.writerow(["anahtar", "dosya", "t", "b", "mevcut_kaynak"])
    for r in aday[i:i + N]:
        q = dil.get(r[0], {})
        w.writerow([r[0], q.get("dosya", ""), q.get("t", ""), q.get("b", ""), q.get("kaynak", "")])
print("parti", (len(aday) + N - 1) // N)
print(collections.Counter(r[0].split("#")[0].split("[")[0] for r in aday).most_common(8))
