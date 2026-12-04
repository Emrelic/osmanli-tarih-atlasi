# -*- coding: utf-8 -*-
"""f9b0ce5ed, kirpma (degisiklik 1) DEVRE DISI, 400 kesit 4 isci: ozet 846df2c4...11e4'e doner mi?

Donerse fark yalniz kirpmadan geliyor; (2) ezber, (3) rasterio ortami ve aradaki iki commit ciktiyi
degistirmiyor. Motor/dolgu dosyasina YAZMAZ (kirpma, PYTHONPATH'teki sitecustomize ile kapatilir).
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
GUNLUK = os.path.join(IS, "f9b0_kirpmasiz.log")
BEKLENEN = "846df2c4ede3a8991305901880a8039adaed74297c10207981b40df17c2011e4"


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
    onb = os.path.join(IS, "onbellek_f9b0_kirpmasiz")
    if os.path.exists(onb) and os.listdir(onb):
        yaz("DUR: onbellek bos degil", onb)
        return
    os.makedirs(onb, exist_ok=True)
    o = {k: v for k, v in os.environ.items()
         if not (k.startswith("MOTOR_") or k.startswith("DOLGU_"))}
    o["MOTOR_ONBELLEK_DIZIN"] = onb
    o["PYTHONUTF8"] = "1"
    o["PYTHONPATH"] = os.path.join(IS, "kirpmasiz")
    # yama gercekten etkili mi: ayni ortamla bir alt surecte sina
    r = subprocess.run([sys.executable, "-c",
                        "import shapely\ntry:\n shapely.clip_by_rect(None,0,0,1,1); print('YAMA YOK')\n"
                        "except RuntimeError as e: print('YAMA VAR:', e)"],
                       env=o, capture_output=True, text=True)
    yaz("yama sinamasi:", r.stdout.strip(), r.stderr.strip()[-200:])
    if "YAMA VAR" not in r.stdout:
        yaz("DUR: yama etkili degil")
        return
    cikti = os.path.join(IS, "dolgu_havva_400_f9b0_kirpmasiz.js")
    komut = [sys.executable, "-B", "arac/dolgu.py", "--anlik", ANLIK, "--cikti", cikti,
             "--kesit", "400", "--isci", "4", "--blok", "20"]
    yaz("basliyor:", " ".join(komut))
    t0 = time.time()
    with open(os.path.join(IS, "f9b0_kirpmasiz.out"), "wb") as fo, \
            open(os.path.join(IS, "f9b0_kirpmasiz.err"), "wb") as fe:
        p = subprocess.Popen(komut, cwd=KOD, env=o, stdout=fo, stderr=fe)
        while p.poll() is None:
            if dt.datetime.now() > SON:
                yaz("SURE DOLDU: kendi surec agaci durduruluyor, pid", p.pid)
                subprocess.run(["taskkill", "/T", "/F", "/PID", str(p.pid)],
                               stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
                break
            time.sleep(5)
        p.wait()
    yaz("bitti: cikis", p.returncode, "sure_sn", int(time.time() - t0))
    if os.path.exists(cikti):
        h = ozet(cikti)
        yaz("cikti:", os.path.getsize(cikti), "bayt sha256", h,
            "=> 846df2c4 ILE AYNI" if h == BEKLENEN else "=> FARKLI")
    else:
        yaz("cikti YOK")
    yaz("TAMAM")


if __name__ == "__main__":
    main()
