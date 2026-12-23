# -*- coding: utf-8 -*-
"""sonuc.tsv kararlarını uygulamaya hazırlar (YALNIZ OKUR; çıktı bu klasöre):
  beyan.py.txt  → BILINEN_AYRI'ye eklenecek (b_a, b_b) çiftleri (TAM başlık, denetle'nin gördüğü metin)
  mukerrer_alan.tsv → 48 MUKERRER çiftinin alan karşılaştırması (d, kaynak, taraflar/devlet, yer_id, odak_yer)
Çiftler denetle ölçütüyle YENİDEN üretilir ve sonuc.tsv ile sıra + başlık öneki üzerinden eşlenir (kayma = dur).
"""
import csv, os, sys, json
sys.stdout.reconfigure(encoding="utf-8")
KOK = os.getcwd()
B = os.path.join(KOK, "denetim", "MUKERRER-MADDE-1223")
src = open(os.path.join(KOK, "arac", "denetle.py"), encoding="utf-8-sig").read().replace('if __name__ == "__main__":', 'if False:')
M = {"__name__": "d", "__file__": os.path.join(KOK, "arac", "denetle.py")}
sys.path.insert(0, os.path.join(KOK, "arac"))
exec(compile(src, "denetle.py", "exec"), M)
O = M["olaylari_yukle"]()
tum = M["mukerrer_maddeler"](O)
c = [r for r in tum if r[4] == "başlık" or r[4].startswith("kişi!")]
k = {}
for r in c:
    k.setdefault(id(r[2]), set()).add(id(r[3])); k.setdefault(id(r[3]), set()).add(id(r[2]))
c = [r for r in c if len(k[id(r[2])]) < 3 and len(k[id(r[3])]) < 3]
s = list(csv.DictReader(open(os.path.join(B, "sonuc.tsv"), encoding="utf-8"), delimiter="\t"))
assert len(s) == len(c) == 175
for x, r in zip(s, c):
    assert r[2]["b"].startswith(x["b_a"][:60]) and r[3]["b"].startswith(x["b_b"][:60]), x["no"]

def taraf(o):
    t = set(o.get("taraflar") or []) | set(o.get("devletler") or [])
    if o.get("devlet"):
        t.add(o["devlet"])
    return sorted(t)

with open(os.path.join(B, "beyan.py.txt"), "w", encoding="utf-8", newline="\n") as f:
    for x, r in zip(s, c):
        if x["sonuc"] in ("GORUNUM", "PARCA", "AYRI"):
            f.write("    (%r,\n     %r),  # no %s %s: %s\n" % (r[2]["b"], r[3]["b"], x["no"], x["sonuc"], x["not"]))
alan = ("d", "kaynak", "yer_id", "odak_yer", "t")
with open(os.path.join(B, "mukerrer_alan.tsv"), "w", encoding="utf-8", newline="\n") as f:
    f.write("no\tkimlik_a\tkimlik_b\t" + "\t".join("ayni_" + a for a in alan) + "\tayni_taraf\tuzunluk_a\tuzunluk_b\tnot\n")
    n_tam = 0
    for x, r in zip(s, c):
        if x["sonuc"] != "MUKERRER":
            continue
        a, b = r[2], r[3]
        es = [int(json.dumps(a.get(z), ensure_ascii=False, sort_keys=True) == json.dumps(b.get(z), ensure_ascii=False, sort_keys=True)) for z in alan]
        et = int(taraf(a) == taraf(b))
        if es[0] and es[1] and et:
            n_tam += 1
        f.write("\t".join(map(str, [x["no"], a.get("kimlik", "-"), b.get("kimlik", "-")] + es + [et, len(json.dumps(a, ensure_ascii=False)), len(json.dumps(b, ensure_ascii=False)), x["not"]])) + "\n")
print("beyan", sum(x["sonuc"] in ("GORUNUM", "PARCA", "AYRI") for x in s), "mukerrer d+kaynak+taraf ayni:", n_tam)
