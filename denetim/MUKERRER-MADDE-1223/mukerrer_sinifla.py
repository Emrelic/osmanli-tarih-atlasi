# -*- coding: utf-8 -*-
"""Mükerrer kronoloji maddesi çiftlerinin (denetle.py `mukerrer_maddeler`) kural tabanlı sınıflaması. YALNIZ OKUR.
denetle.py'nin ölçütü AYNEN kullanılır (kaynağı exec ile yüklenir, değiştirilmez); her çifte ek ölçümler eklenir:
  gun_fark · başlık Jaccard (denetle `_kelimeler`) · aynı kaynak mı · aynı dosya mı · yer_id/odak_yer ortaklığı ·
  kimlik/taraf ortaklığı.
Sınıf (öneri; veriye dokunulmaz, karar elle):
  KESIN-MUKERRER   aynı gün VE (başlık Jaccard ≥ 0.6 ya da aynı kaynak) VE aynı/boş yer
  GORUNUM-CIFTI    KESIN gibi ama biri olaylar*, öteki kronoloji_sinir* dosyasında (BILINEN_AYRI'deki
                   "görünüm çifti" deseni, LAB19/EMRELİC 21.11): birleştirilmez, beyan edilir
  AYRI-ADAY        gün farkı > 30 VE başlık Jaccard < 0.5 (ölçüt yalnız ortak kişiyle ya da kalıp sözcükle tuttu)
  ELLE             geri kalanı
Çıktı: denetim/MUKERRER-MADDE-1223/cift.tsv + özet stdout.
Kullanım (worktree kökünden): py -I denetim/MUKERRER-MADDE-1223/mukerrer_sinifla.py
"""
import collections, os, sys
sys.stdout.reconfigure(encoding="utf-8")
KOK = os.getcwd()
BURA = os.path.join(KOK, "denetim", "MUKERRER-MADDE-1223")
sys.path.insert(0, os.path.join(KOK, "arac"))
src = open(os.path.join(KOK, "arac", "denetle.py"), encoding="utf-8-sig").read()
src = src.replace('if __name__ == "__main__":', 'if False:')
M = {"__name__": "denetle_mukerrer", "__file__": os.path.join(KOK, "arac", "denetle.py")}
exec(compile(src, "denetle.py", "exec"), M)
O = M["olaylari_yukle"]()
tum = M["mukerrer_maddeler"](O)
# denetle.py ana akışındaki süzgecin AYNISI (satır ~7872-7893): kesin ölçütler + küme (≥3 komşu) çiftleri ayrı
ciftler = [r for r in tum if r[4] == "başlık" or r[4].startswith("kişi!")]
_k = {}
for r in ciftler:
    _k.setdefault(id(r[2]), set()).add(id(r[3]))
    _k.setdefault(id(r[3]), set()).add(id(r[2]))
ciftler = [r for r in ciftler if len(_k[id(r[2])]) < 3 and len(_k[id(r[3])]) < 3]
kel = M["_kelimeler"]
gun = M["_gun_no"]

import glob, re
KD = {}
for p in sorted(glob.glob(os.path.join(KOK, "data", "*.js"))):
    if os.path.basename(p).startswith("paket_"):
        continue
    for k in re.findall(r'kimlik"?\s*:\s*"(m-\d+)"', open(p, encoding="utf-8-sig").read()):
        KD.setdefault(k, os.path.basename(p))

def dosya(o):
    return KD.get(o.get("kimlik") or "", "?")

def jac(a, b):
    a, b = kel(a), kel(b)
    return len(a & b) / len(a | b) if a and b else 0.0

def yerler(o):
    s = set(o.get("odak_yer") or [])
    if o.get("yer_id"):
        s.add(o["yer_id"])
    return s

say = collections.Counter()
with open(os.path.join(BURA, "cift.tsv"), "w", encoding="utf-8", newline="\n") as f:
    f.write("sinif\tolcut\tgun_fark\tjaccard\tayni_kaynak\tdosya_a\tdosya_b\tkimlik_a\tkimlik_b\tt_a\tt_b\tb_a\tb_b\n")
    for yil, oran, a, b, olcut in ciftler:
        fark = abs(gun(b["t"]) - gun(a["t"]))
        j = jac(a["b"], b["b"])
        ayni_k = bool(a.get("kaynak")) and a.get("kaynak") == b.get("kaynak")
        ya, yb = yerler(a), yerler(b)
        yer_uyar = not ya or not yb or bool(ya & yb)
        da, db = dosya(a), dosya(b)
        gorunum = ("olaylar" in da and "kronoloji_sinir" in db) or ("olaylar" in db and "kronoloji_sinir" in da)
        if fark == 0 and (j >= 0.6 or ayni_k) and yer_uyar:
            s = "GORUNUM-CIFTI" if gorunum else "KESIN-MUKERRER"
        elif fark > 30 and j < 0.5:
            s = "AYRI-ADAY"
        elif fark == 0 and a["t"].endswith("-01-01") and j < 0.35 and str(olcut).startswith("kişi!"):
            s = "YIL-DAMGASI"   # yalnız yıl hassasiyetli iki madde, ortak kişi/devlet sözcüğü; çoğu ayrı olay — ELLE okunur
        else:
            s = "ELLE"
        say[s] += 1
        f.write("\t".join(map(str, (s, olcut, fark, "%.2f" % j, int(ayni_k), da, db, a.get("kimlik", "-"),
                                    b.get("kimlik", "-"), a["t"], b["t"], a["b"][:120], b["b"][:120]))) + "\n")
print("cift", len(ciftler), dict(say))
