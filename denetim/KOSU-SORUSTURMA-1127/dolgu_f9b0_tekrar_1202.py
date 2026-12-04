# -*- coding: utf-8 -*-
"""f9b0ce5ed yinelenebilirlik: (a) 400 kesit 4 isci ikinci kosu (ilk: 7589e3b2...5a6f),
(b) 240 kesit 4 isci (tek surec: a36db222...ac54). Kirpmasiz kosunun bitmesini bekler (bellek sigmaz).
Motor/dolgu dosyasina YAZMAZ.
"""
import datetime as dt
import hashlib
import os
import subprocess
import sys
import time

import psutil

KOD = r"C:\atlas-olcum-dolgu-f9b0"
ANLIK = r"C:\atlas-mac-tasima\_dolgu_anlik"
IS = r"C:\atlas-mac-tasima-is"
SON = dt.datetime(2026, 12, 3, 8, 30)
GUNLUK = os.path.join(IS, "f9b0_tekrar.log")
ISLER = [("400b", "400", "7589e3b26d5d51b01945c853e5dfcd931f69cb307ea07ea0f90a5748768a5a6f"),
         ("240x4", "240", "a36db2222aae11a653052a2fae7d2ee60df91a4959c5b71183cff36edad8ac54")]


def yaz(*a):
    s = dt.datetime.now().strftime("%d.%m %H:%M:%S") + " " + " ".join(str(x) for x in a)
    print(s, flush=True)
    with open(GUNLUK, "a", encoding="utf-8") as f:
        f.write(s + "\n")


def ozet(yol):
    h = hashlib.sha256()
    with open(yol, "rb") as f:
        for p in iter(lambda: f.read(1 << 20), b""):
            h.update(p)
    return h.hexdigest()


def main():
    psutil.Process().nice(psutil.BELOW_NORMAL_PRIORITY_CLASS)
    # HAVVA 23,7 GB: iki 4 iscili kosu ayni anda sigmaz — kirpmasiz kosu bitene kadar bekle
    while dt.datetime.now() < SON:
        try:
            m = open(os.path.join(IS, "f9b0_kirpmasiz.log"), encoding="utf-8").read()
        except OSError:
            m = ""
        if "TAMAM" in m or "DUR" in m:
            break
        time.sleep(15)
    yaz("onceki kosu bitti, basliyorum")
    for ad, kesit, beklenen in ISLER:
        if dt.datetime.now() > SON:
            break
        onb = os.path.join(IS, "onbellek_f9b0_" + ad)
        if os.path.exists(onb) and os.listdir(onb):
            yaz("DUR: onbellek bos degil", onb)
            return
        os.makedirs(onb, exist_ok=True)
        o = {k: v for k, v in os.environ.items()
             if not (k.startswith("MOTOR_") or k.startswith("DOLGU_") or k == "PYTHONPATH")}
        o["MOTOR_ONBELLEK_DIZIN"] = onb
        o["PYTHONUTF8"] = "1"
        cikti = os.path.join(IS, "dolgu_f9b0_%s.js" % ad)
        komut = [sys.executable, "-B", "arac/dolgu.py", "--anlik", ANLIK, "--cikti", cikti,
                 "--kesit", kesit, "--isci", "4", "--blok", "20"]
        yaz(ad, "basliyor:", " ".join(komut))
        t0 = time.time()
        with open(os.path.join(IS, "f9b0_%s.out" % ad), "wb") as fo, \
                open(os.path.join(IS, "f9b0_%s.err" % ad), "wb") as fe:
            p = subprocess.Popen(komut, cwd=KOD, env=o, stdout=fo, stderr=fe)
            while p.poll() is None:
                if dt.datetime.now() > SON:
                    yaz("SURE DOLDU: kendi surec agaci durduruluyor, pid", p.pid)
                    subprocess.run(["taskkill", "/T", "/F", "/PID", str(p.pid)],
                                   stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
                    break
                time.sleep(5)
            p.wait()
        yaz(ad, "bitti: cikis", p.returncode, "sure_sn (kiyas icin degil)", int(time.time() - t0))
        if os.path.exists(cikti):
            h = ozet(cikti)
            yaz(ad, "sha256", h, "=> AYNI" if h == beklenen else "=> FARKLI (beklenen %s)" % beklenen)
        else:
            yaz(ad, "cikti YOK")
    yaz("TAMAM")


if __name__ == "__main__":
    main()
