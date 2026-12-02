# -*- coding: utf-8 -*-
"""Eski ve yeni dolgu.py'yi ilk 240 kesitte TEK SUREC + cProfile ile kosturur (yan yana, dusuk oncelik).

Amac: yeni kodun 221-280 kesitlerinde neden yavasladigini fonksiyon adiyla gormek.
Motor/dolgu dosyasina YAZMAZ; yalniz C:\\atlas-mac-tasima-is altina yazar. Yalniz kendi sureclerine dokunur.
"""
import datetime as dt
import hashlib
import os
import pstats
import subprocess
import sys
import time

import psutil

ANLIK = r"C:\atlas-mac-tasima\_dolgu_anlik"
IS = r"C:\atlas-mac-tasima-is"
KOD = {"eski": r"C:\atlas\.claude\worktrees\kosu-sorusturma-1127",
       "yeni": r"C:\atlas-olcum-dolgu-yeni"}
KESIT = "240"
GUNLUK = os.path.join(IS, "profil_1202.log")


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
    surec = {}
    t0 = time.time()
    for ad, kod in KOD.items():
        onb = os.path.join(IS, "onbellek_profil_" + ad)
        if os.path.exists(onb) and os.listdir(onb):
            yaz("DUR: onbellek bos degil", onb)
            return
        os.makedirs(onb, exist_ok=True)
        ortam = {k: v for k, v in os.environ.items()
                 if not (k.startswith("MOTOR_") or k.startswith("DOLGU_"))}
        ortam["MOTOR_ONBELLEK_DIZIN"] = onb
        ortam["PYTHONUTF8"] = "1"
        ortam["DOLGU_IZ_SN"] = "5"
        komut = [sys.executable, "-B", "-m", "cProfile", "-o", os.path.join(IS, "profil_%s.prof" % ad),
                 "arac/dolgu.py", "--anlik", ANLIK, "--cikti", os.path.join(IS, "profil_%s.js" % ad),
                 "--kesit", KESIT, "--isci", "1"]
        yaz(ad, "dolgu.py sha256", ozet(os.path.join(kod, "arac", "dolgu.py")))
        fo = open(os.path.join(IS, "profil_%s.out" % ad), "wb")
        fe = open(os.path.join(IS, "profil_%s.err" % ad), "wb")
        surec[ad] = (subprocess.Popen(komut, cwd=kod, env=ortam, stdout=fo, stderr=fe), fo, fe)
        yaz(ad, "basladi pid", surec[ad][0].pid)
    bitti = {}
    while len(bitti) < len(surec):
        for ad, (p, fo, fe) in surec.items():
            if ad not in bitti and p.poll() is not None:
                bitti[ad] = time.time() - t0
                fo.close()
                fe.close()
                yaz(ad, "bitti: cikis", p.returncode, "sure_sn", int(bitti[ad]))
        time.sleep(5)
    for ad in surec:
        prof = os.path.join(IS, "profil_%s.prof" % ad)
        if not os.path.exists(prof):
            yaz(ad, "profil dosyasi YOK")
            continue
        with open(os.path.join(IS, "profil_%s_ozet.txt" % ad), "w", encoding="utf-8") as f:
            st = pstats.Stats(prof, stream=f)
            st.strip_dirs()
            f.write("=== kumulatif, ilk 60 ===\n")
            st.sort_stats("cumulative").print_stats(60)
            f.write("=== kendi suresi, ilk 40 ===\n")
            st.sort_stats("tottime").print_stats(40)
        yaz(ad, "ozet yazildi")
    yaz("TAMAM")


if __name__ == "__main__":
    main()
