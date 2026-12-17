"""Uyuşmayan toprak maddelerinden düzeltme adayı tablosu (yalnız okur, hiçbir veri dosyasına yazmaz).

py arac/toprak_aday.py  -> denetim/TOPRAK-ADAY.tsv

gun-kaymasi   maddenin yerinde 31-370 gün uzakta kırılma var. alt: yil-ici (madde yalnız yıl, kırılma o yıl içinde)
              | yakin (<=92 gün) | uzak
yer-eslemesi  maddenin yerinde kırılma yok; başlıkta adı geçen başka yerleşimde ±30 gün içinde var

Aday HÜKÜM değildir: atlas referans olmadığı için gün ya da yer kaynaksız taşınmaz.
"""
import collections
import contextlib
import io
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
with contextlib.redirect_stdout(io.StringIO()):
    import denetle
from toprak_harita import kirilmalar, sahip
from toprak_isaret import KOK


def tarih(y, gun_no):
    for kat in ("s", "d", "v", "isg"):
        for p in y.get(kat) or []:
            for u in ("f", "t"):
                if p.get(u) and denetle.gun_no(p[u]) == gun_no:
                    return p[u]
    return ""


def main():
    with contextlib.redirect_stdout(io.StringIO()):
        Y = denetle.yerlesimleri_yukle()
    ad = {y["ad"]: y for y in Y}
    kir = {a: kirilmalar(y) for a, y in ad.items()}
    kisa = collections.defaultdict(list)
    for a in ad:
        k = re.sub(r"\s*\(.*", "", a)
        if len(k) > 3:
            kisa[k].append(a)
    desen = re.compile(r"(?<!\w)(%s)(?!\w)" % "|".join(map(re.escape, sorted(kisa, key=len, reverse=True))))
    with open(os.path.join(KOK, "denetim", "TOPRAK-HARITA.tsv"), encoding="utf-8") as f:
        R = [s.rstrip("\n").split("\t") for s in f][1:]
    cikti, say = [], collections.Counter()
    for gun, durum, yer, haritada, anahtar, baslik in R:
        if durum != "uyusmuyor":
            continue
        g = denetle.gun_no(gun)
        yil_tek = gun.endswith("-01-01")
        yerler = [a for a in yer.split(",") if a in ad]
        yakin = []
        for a in yerler:
            for x in kir[a]:
                fark = x - g
                if 30 < abs(fark) <= 370:
                    yakin.append((abs(fark), fark, a, x))
        if yakin:
            _, fark, a, x = min(yakin)
            alt = "yil-ici" if yil_tek and 0 < fark <= 366 else "yakin" if abs(fark) <= 92 else "uzak"
            say["gun-kaymasi/" + alt] += 1
            cikti.append(("gun-kaymasi", alt, gun, a, tarih(ad[a], x), "%+d" % fark,
                          sahip(ad[a], x - 1), sahip(ad[a], x), anahtar, baslik))
            continue
        adli = []
        for k in desen.findall(baslik):
            for a in kisa[k]:
                if a not in yerler:
                    adli += [(abs(x - g), a, x) for x in kir[a] if abs(x - g) <= 30]
        if adli:
            _, a, x = min(adli)
            alt = "tek" if len({b for _, b, _ in adli}) == 1 else "cok"
            say["yer-eslemesi/" + alt] += 1
            cikti.append(("yer-eslemesi", alt, gun, "%s -> %s" % (yer, ",".join(sorted({b for _, b, _ in adli}))),
                          tarih(ad[a], x), "%+d" % (x - g), sahip(ad[a], x - 1), sahip(ad[a], x), anahtar, baslik))
            continue
        say["diger"] += 1
    cikti.sort(key=lambda s: (s[0], s[1], denetle.gun_no(s[2])))
    with open(os.path.join(KOK, "denetim", "TOPRAK-ADAY.tsv"), "w", encoding="utf-8", newline="\n") as f:
        f.write("sinif\talt\tmadde_gunu\tyer\tharita_gunu\tfark_gun\tonceki\tsonraki\tanahtar\tbaslik\n")
        for s in cikti:
            f.write("\t".join(s) + "\n")
    print(sum(say.values()), "uyusmaz |", dict(sorted(say.items())))


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    main()
