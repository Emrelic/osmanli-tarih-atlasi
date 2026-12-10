# -*- coding: utf-8 -*-
"""İniş zincirinin bir grup adımını sırayla koşturur; ilk sıfırdan farklı çıkışta DURUR (30.11.2026).

Kullanım:  py inis_kos.py <iniş kökü> <günlük> <grup>
Gruplar aşağıda; `yay` ile `coz-c` bilerek AYRI gruplardadır (KOSU-YAYIN.md: yay çıkış 0 vermeden coz-c koşmaz).
Hiçbir şeyi silmez, git'e dokunmaz; yalnız `py arac/...` komutlarını iniş kökünde çalıştırır.
"""
import datetime
import subprocess
import sys

GRUPLAR = {
    "yay2": [
        ["arac/kodla.py", "yay", "data/donemler.js", "data", "donem"],
        ["arac/kodla.py", "on-dilim-donem", "data"],
        ["arac/kodla.py", "on-dilim", "data"],
        ["arac/kodla.py", "yay", "data/petek_govde.js", "data", "govde"],
        ["arac/denetle_dilim.py", "data"],
    ],
    "cozc": [
        ["arac/kodla.py", "coz-c", "data", "data/devletler_harita.js"],
        ["arac/kodla.py", "coz-c", "data", "data/donemler.js", "donem"],
    ],
    "turev": [
        ["arac/uret_devirler.py"],
        ["arac/uret_bolge_pencere.py"],
        ["arac/renk_olc.py"],
        ["arac/uret_altlik.py"],
        ["arac/uret_bekleyenler.py"],
    ],
    "paket": [
        ["arac/paketle.py", "yenile"],
        ["arac/surum_damgala.py"],
    ],
    "denetle": [
        ["arac/denetle.py"],
    ],
    "denetle_ayrinti": [
        ["arac/denetle.py", "--ayrinti"],
    ],
    "denetle_yayin": [
        ["arac/denetle_yayin.py"],
    ],
}


def an():
    return datetime.datetime.now().strftime("%d.%m %H:%M:%S")


def main():
    kok, log, grup = sys.argv[1], sys.argv[2], sys.argv[3]
    son = 0
    with open(log, "a", encoding="utf-8") as f:
        f.write("%s GRUP %s BAŞLADI (kök %s)\n" % (an(), grup, kok))
        f.flush()
        for adim in GRUPLAR[grup]:
            f.write("%s ▶ py %s\n" % (an(), " ".join(adim)))
            f.flush()
            c = subprocess.run(["py"] + adim, cwd=kok, stdout=f, stderr=subprocess.STDOUT,
                               env=dict(__import__("os").environ, PYTHONUTF8="1"))
            f.write("%s ◀ çıkış %d · py %s\n" % (an(), c.returncode, " ".join(adim)))
            f.flush()
            son = c.returncode
            if son != 0:
                f.write("%s GRUP %s DURDU: çıkış %d\n" % (an(), grup, son))
                break
        else:
            f.write("%s GRUP %s BİTTİ: hepsi çıkış 0\n" % (an(), grup))
    sys.exit(son)


if __name__ == "__main__":
    main()
