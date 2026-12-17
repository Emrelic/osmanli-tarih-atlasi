"""Uyuşmayan toprak maddelerine neden sınıfı (pilot: Osmanlı çekirdeği 1281-1923, kazanç/kayıp).

py arac/toprak_neden.py [N]   -> denetim/TOPRAK-NEDEN-PILOT.tsv (yalnız okur)

Sınıflar, sırayla:
  gun-kaymasi    maddenin yerinde 31-370 gün içinde kırılma var (yıl hassasiyetli maddede aynı yıl dahil)
  yer-eslemesi   başlıkta adı geçen BAŞKA yerleşimde ±30 gün içinde kırılma var
  ayni-gun-baska atlasta aynı günde (±1) başka yerleşimlerde kırılma var, başlıkta adı geçmiyor
  eksik-kirilma  hiçbiri: gerçek eksik ADAYI (kaynak aranacak)
"""
import contextlib
import io
import json
import os
import re
import subprocess
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
with contextlib.redirect_stdout(io.StringIO()):
    import denetle
from toprak_harita import kirilmalar, sahip
from toprak_isaret import KOK


def onemler():
    """kimlik -> onem (büyük = harita etkisi büyük)."""
    betik = ("const fs=require('fs'),vm=require('vm');const d=process.argv[1];const o={};"
             "for(const a of fs.readdirSync(d).filter(a=>/^(olaylar|kronoloji).*\\.js$/.test(a))){const w={};"
             "try{vm.runInContext(fs.readFileSync(d+'/'+a,'utf8'),vm.createContext({window:w}))}catch(e){continue}"
             "(function g(v,k){if(!v||typeof v!=='object'||k>3)return;if(v.b&&v.t){if(v.kimlik)o[v.kimlik]=v.onem||0;return}"
             "for(const x of Object.values(v))g(x,k+1)})(w,0)}process.stdout.write(JSON.stringify(o))")
    r = subprocess.run(["node", "-e", betik, os.path.join(KOK, "data")], capture_output=True, check=True)
    return json.loads(r.stdout.decode("utf-8"))


def main(n):
    with contextlib.redirect_stdout(io.StringIO()):
        Y = denetle.yerlesimleri_yukle()
    ad = {y["ad"]: y for y in Y}
    kir = {a: kirilmalar(y) for a, y in ad.items()}
    gunluk = {}
    for a, g in kir.items():
        for x in g:
            gunluk.setdefault(x, set()).add(a)
    kisa = {a: re.sub(r"\s*\(.*", "", a) for a in ad}
    onem = onemler()
    with open(os.path.join(KOK, "denetim", "TOPRAK-HARITA.tsv"), encoding="utf-8") as f:
        R = [s.rstrip("\n").split("\t") for s in f][1:]
    kazanc = re.compile(r"feth|alın|aldı|ele geçir|kaybed|kayb|teslim|bırak|ilhak|işgal|geri al|düştü|zapt", re.I)
    aday = []
    for gun, durum, yer, haritada, anahtar, baslik in R:
        if durum != "uyusmuyor" or not ("1281" <= gun[:4] <= "1923" and gun[4] == "-"):
            continue
        yerler = yer.split(",")
        osm = "osmanli" in haritada or "Osmanl" in baslik
        if not (osm and kazanc.search(baslik)):
            continue
        aday.append((-int(onem.get(anahtar, 0) or 0), gun, yerler, haritada, anahtar, baslik))
    aday.sort(key=lambda a: (a[0], a[1]))
    # döneme yayılsın: aynı önem düzeyinde sıralı listeden eşit aralıkla seç
    adim = max(1.0, len(aday) / n)
    sec = [aday[int(i * adim)] for i in range(min(n, len(aday)))]
    cikti, say = [], {}
    for _, gun, yerler, haritada, anahtar, baslik in sec:
        g = denetle.gun_no(gun)
        yil_tek = gun.endswith("-01-01")
        yakin = []
        for a in yerler:
            for x in kir[a]:
                fark = x - g
                if 30 < abs(fark) <= 370 or (yil_tek and 0 <= fark <= 366 and abs(fark) > 30):
                    yakin.append((abs(fark), a, fark))
        adli = [a for a in ad if a not in yerler and len(kisa[a]) > 3
                and re.search(r"(?<!\w)%s(?!\w)" % re.escape(kisa[a]), baslik)
                and any(abs(x - g) <= 30 for x in kir[a])]
        ayni = sorted(set().union(*[gunluk.get(g + d, set()) for d in (-1, 0, 1)]) - set(yerler))
        if yakin:
            sinif, ek = "gun-kaymasi", "%s %+d gün" % (min(yakin)[1], min(yakin)[2])
        elif adli:
            sinif, ek = "yer-eslemesi", ",".join(adli[:4])
        elif ayni and not yil_tek:
            sinif, ek = "ayni-gun-baska", ",".join(ayni[:4])
        else:
            sinif, ek = "eksik-kirilma", ""
        say[sinif] = say.get(sinif, 0) + 1
        cikti.append((sinif, gun, ",".join(yerler), haritada, ek, anahtar, baslik))
    cikti.sort()
    with open(os.path.join(KOK, "denetim", "TOPRAK-NEDEN-PILOT.tsv"), "w", encoding="utf-8", newline="\n") as f:
        f.write("sinif\tgun\tyer\tharitadaki_sahip\tipucu\tanahtar\tbaslik\n")
        for s in cikti:
            f.write("\t".join(s) + "\n")
    print("aday", len(aday), "secilen", len(sec), say)


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    main(int(sys.argv[1]) if len(sys.argv) > 1 else 100)
