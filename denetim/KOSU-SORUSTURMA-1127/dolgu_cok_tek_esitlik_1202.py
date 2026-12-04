# -*- coding: utf-8 -*-
"""Yeni dolgu.py: 4 iscili kosu ile tek surecli kosu (profil_yeni.js) ayni ciktiyi veriyor mu?

Ilk 240 kesit, 4 isci, yeni bos onbellek, dusuk oncelik. Motor/dolgu dosyasina YAZMAZ.
"""
import datetime as dt
import hashlib
import os
import subprocess
import sys
import time

import psutil

KOD = r"C:\atlas-olcum-dolgu-yeni"
ANLIK = r"C:\atlas-mac-tasima\_dolgu_anlik"
IS = r"C:\atlas-mac-tasima-is"
GUNLUK = os.path.join(IS, "cok_tek_esitlik_1202.log")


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
    onb = os.path.join(IS, "onbellek_yeni_240x4")
    if os.path.exists(onb) and os.listdir(onb):
        yaz("DUR: onbellek bos degil", onb)
        return
    os.makedirs(onb, exist_ok=True)
    cikti = os.path.join(IS, "dolgu_havva_240_yeni_4isci.js")
    ortam = {k: v for k, v in os.environ.items()
             if not (k.startswith("MOTOR_") or k.startswith("DOLGU_"))}
    ortam["MOTOR_ONBELLEK_DIZIN"] = onb
    ortam["PYTHONUTF8"] = "1"
    komut = [sys.executable, "-B", "arac/dolgu.py", "--anlik", ANLIK, "--cikti", cikti,
             "--kesit", "240", "--isci", "4", "--blok", "20"]
    yaz("basliyor:", " ".join(komut))
    t0 = time.time()
    with open(os.path.join(IS, "kesit240_yeni_4isci.out"), "wb") as fo, \
            open(os.path.join(IS, "kesit240_yeni_4isci.err"), "wb") as fe:
        r = subprocess.call(komut, cwd=KOD, env=ortam, stdout=fo, stderr=fe)
    yaz("bitti: cikis", r, "sure_sn", int(time.time() - t0))
    a = ozet(cikti) if os.path.exists(cikti) else "YOK"
    b = ozet(os.path.join(IS, "profil_yeni.js"))
    yaz("4 isci  :", a)
    yaz("tek surec:", b)
    yaz("ESIT" if a == b else "FARKLI")


if __name__ == "__main__":
    main()
