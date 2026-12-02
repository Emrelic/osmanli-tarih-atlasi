# -*- coding: utf-8 -*-
"""Yeni dolgu.py (claude/motor-4-kusur-1130) ile 400 kesitlik karsilastirma olcumu.

HAVVA, mesai disi. Bekler (BASLA saatine kadar), sonra ayni komutu iki kez kosturur
(her biri yeni bos onbellek), bellek tepesini bastan itibaren 5 sn'de bir ornekler,
ciktinin sha256'ini yazar. Motor/dolgu dosyasina YAZMAZ; yalniz C:\\atlas-mac-tasima-is
altina ve anlik goruntunun _isit alt dizinine (isci gunlukleri) yazilir.
Yalniz kendi baslattigi surec agacina dokunur.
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
BASLA = dt.datetime(2026, 12, 2, 19, 5)
SON = dt.datetime(2026, 12, 3, 8, 30)      # mesaiden once dur
GUNLUK = os.path.join(IS, "aksam_olcum.log")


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


def kos(ad):
    onb = os.path.join(IS, "onbellek_yeni_" + ad)
    cikti = os.path.join(IS, "dolgu_havva_400_yeni_%s.js" % ad)
    if os.path.exists(onb) and os.listdir(onb):
        yaz("DUR: onbellek dizini bos degil:", onb)
        return None
    os.makedirs(onb, exist_ok=True)
    ortam = {k: v for k, v in os.environ.items()
             if not (k.startswith("MOTOR_") or k.startswith("DOLGU_"))}
    ortam["MOTOR_ONBELLEK_DIZIN"] = onb
    ortam["PYTHONUTF8"] = "1"
    komut = [sys.executable, "-B", "arac/dolgu.py", "--anlik", ANLIK, "--cikti", cikti,
             "--kesit", "400", "--isci", "4", "--blok", "20"]
    yaz("KOSU", ad, "basliyor:", " ".join(komut))
    t0 = time.time()
    with open(os.path.join(IS, "kesit400_yeni_%s.out" % ad), "wb") as fo, \
            open(os.path.join(IS, "kesit400_yeni_%s.err" % ad), "wb") as fe:
        p = subprocess.Popen(komut, cwd=KOD, env=ortam, stdout=fo, stderr=fe)
        ana = psutil.Process(p.pid)
        tepe = {}          # pid -> en yuksek ozel bellek (bayt)
        toplam_tepe = 0
        durduruldu = False
        while p.poll() is None:
            top = 0
            try:
                agac = [ana] + ana.children(recursive=True)
            except psutil.Error:
                agac = []
            for s in agac:
                try:
                    m = s.memory_info()
                    oz = max(getattr(m, "private", 0), getattr(m, "peak_pagefile", 0))
                    tepe[s.pid] = max(tepe.get(s.pid, 0), oz)
                    top += getattr(m, "private", 0)
                except psutil.Error:
                    pass
            toplam_tepe = max(toplam_tepe, top)
            if dt.datetime.now() > SON:
                yaz("SURE DOLDU (mesai oncesi): kendi surec agaci durduruluyor, pid", p.pid)
                subprocess.run(["taskkill", "/T", "/F", "/PID", str(p.pid)],
                               stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
                durduruldu = True
                break
            time.sleep(5)
        p.wait()
    sure = time.time() - t0
    gb = lambda b: round(b / 2 ** 30, 2)
    yaz("KOSU", ad, "bitti: cikis", p.returncode, "sure_sn", int(sure),
        "durduruldu" if durduruldu else "")
    yaz("  surec ozel tepeleri (GB):", sorted((gb(v) for v in tepe.values()), reverse=True))
    yaz("  agac toplam ozel tepe (GB, 5 sn ornekleme, bastan):", gb(toplam_tepe))
    if os.path.exists(cikti):
        yaz("  cikti:", os.path.getsize(cikti), "bayt sha256", ozet(cikti))
    else:
        yaz("  cikti YOK")
    return p.returncode


def main():
    yaz("hazir; baslangic saati", BASLA.strftime("%d.%m %H:%M"), "kod", KOD)
    while dt.datetime.now() < BASLA:
        time.sleep(30)
    psutil.Process().nice(psutil.BELOW_NORMAL_PRIORITY_CLASS)
    yaz("dolgu.py sha256", ozet(os.path.join(KOD, "arac", "dolgu.py")))
    yaz("motor_onbellek.py sha256", ozet(os.path.join(KOD, "arac", "motor_onbellek.py")))
    for ad in ("a", "b"):
        if dt.datetime.now() > SON:
            yaz("ikinci kosuya sure kalmadi")
            break
        r = kos(ad)
        if r is None:
            break
    yaz("TAMAM")


if __name__ == "__main__":
    main()
