# -*- coding: utf-8 -*-
"""HAVVA-v2-olaylar.tsv sorunlu satırlarını (hukum_v2 MADDE-YOK / KIRILMA-YOK / GUN-FARK) kuralla sınıflar. YALNIZ OKUR.
  TASARIM  alan değişmeyen statü satırı (D2 dışı) ya da bütün taraflar aynı sömürge ailesinden (sömürge içi idari sınır;
           atlas sömürgeciyi tek gövde boyar)
  ARAÇ     ESLEME-BELIRSIZ / DEVLET-YOK, ya da kronoloji başka devletin dosyasında (bilinen: Mısır 1979 Sina)
  VERİ     iki ayrı aile arasında alan değişiyor: kırılma var/madde yok (D2 adayı) · madde var/kırılma yok (harita eksik) ·
           gün farkı > 30
  BAYAT    yeni harita/veri bu satırı zaten çözmüş (betik bilemez; elle işaretlenir) — burada 0 başlar
Çıktı: HAVVA-v2-sinif.tsv. Kullanım: py -I denetim/SINIR-DUNYA-1223/HAVVA-v2-sinif.py
"""
import collections, csv, os, sys
sys.stdout.reconfigure(encoding="utf-8")
BURA = os.path.dirname(os.path.abspath(__file__))
AILE = (("fransa", "FR"), ("fransiz", "FR"), ("ingiltere", "GB"), ("ingiliz", "GB"), ("ispanya", "ES"),
        ("ispanyol", "ES"), ("portekiz", "PT"), ("italya", "IT"), ("italyan", "IT"), ("belcika", "BE"),
        ("alman", "DE"))
ARAC_ELLE = {"651-1979-05-26-sinir": "Sina dönüşü İsrail kronolojisinde (v1 notu); Mısır tarafında eşleşmedi"}

def aile(i):
    return next((a for on, a in AILE if i.startswith(on)), i)

r = list(csv.DictReader(open(os.path.join(BURA, "HAVVA-v2-olaylar.tsv"), encoding="utf-8"), delimiter="\t"))
out, say = [], collections.Counter()
for x in r:
    h, tip = x["hukum_v2"], x["cs_olay"].split("-")[-1]
    if h == "UYUMLU":
        continue
    ana, _, taraf = x["atlas_devlet_id"].partition("| taraf:")
    aileler = set()
    for kol in (ana, taraf):  # sömürgeciyle aynı listedeki yerel siyasî yapılar (fetih öncesi kalıntı) aile saymaz
        a = {aile(i.strip()) for i in kol.split(",") if i.strip() and i.strip() != "-"}
        sm = a & {"FR", "GB", "ES", "PT", "IT", "BE", "DE"}
        aileler |= sm or a
    if x["cs_olay"] in ARAC_ELLE:
        s, n = "ARAÇ", ARAC_ELLE[x["cs_olay"]]
    elif h in ("ESLEME-BELIRSIZ", "DEVLET-YOK"):
        s, n = "ARAÇ", "atlas id eşlemesi"
    elif tip == "statu":
        s, n = "TASARIM", "alan aynı (statü/ad) — D2 dışı"
    elif len(aileler) <= 1 or (len(aileler - {"FR", "GB", "ES", "PT", "IT", "BE", "DE"}) == 0 and len(aileler) == 1):
        s, n = "TASARIM", "sömürge içi idari sınır (%s)" % ",".join(sorted(aileler))
    elif h == "GUN-FARK":
        s, n = "VERİ", "gün farkı %s" % x["gun_fark_v2"]
    elif h == "MADDE-YOK":
        s, n = "VERİ", "kronoloji maddesi yok" + (" (kırılma var: D2)" if x["kirilma_var"].startswith("EVET") else "")
    else:
        s, n = "VERİ", "madde var (%s), haritada kırılma yok" % x["madde_id_v2"]
    say[(tip if tip == "statu" else "alan", h, s)] += 1
    out.append((x["cs_olay"], h, s, n, x["atlas_devlet_id"], x["kirilma_var"], x["madde_id_v2"], x["madde_baslik_v2"]))
with open(os.path.join(BURA, "HAVVA-v2-sinif.tsv"), "w", encoding="utf-8", newline="\n") as f:
    f.write("cs_olay\thukum_v2\tsinif\tnot\tatlas_devlet_id\tkirilma_var\tmadde_id_v2\tmadde_baslik_v2\n")
    for o in out:
        f.write("\t".join(o) + "\n")
for k in sorted(say):
    print(*k, say[k])
print("toplam", sum(say.values()), collections.Counter(o[2] for o in out))
