# -*- coding: utf-8 -*-
"""f9b0ce5ed (dolgu hiz duzeltmesi) sinavi — HAVVA, mesai disi, dusuk oncelik.

1) Suren cok_tek_esitlik kosusu bitene kadar bekler (zaman olcumu karismasin).
2) 400 kesit, 4 isci, bayraksiz, bos onbellek: ozet 846df2c4...11e4 olmali.
3) Ilk 240 kesit, tek surec, cProfile: sure (eski kod 709 sn, a9a6475de 1.139 sn idi) + ozet
   (a9a6475de tek surec: 97e55f14...7dfe).
Motor/dolgu dosyasina YAZMAZ. Yalniz kendi baslattigi surec agacina dokunur. 08:30'da durur.
"""
import datetime as dt
import hashlib
import os
import pstats
import subprocess
import sys
import time

import psutil

KOD = r"C:\atlas-olcum-dolgu-f9b0"
ANLIK = r"C:\atlas-mac-tasima\_dolgu_anlik"
IS = r"C:\atlas-mac-tasima-is"
SON = dt.datetime(2026, 12, 3, 8, 30)
GUNLUK = os.path.join(IS, "f9b0_olcum.log")
ONCEKI = os.path.join(IS, "cok_tek_esitlik_1202.log")
BEKLENEN_400 = "846df2c4ede3a8991305901880a8039adaed74297c10207981b40df17c2011e4"
BEKLENEN_240 = "97e55f1450b688a84f17f212ac1884206eb64213070f39199a80a9d352257dfe"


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


def ortam_kur(onb):
    if os.path.exists(onb) and os.listdir(onb):
        yaz("DUR: onbellek bos degil", onb)
        return None
    os.makedirs(onb, exist_ok=True)
    o = {k: v for k, v in os.environ.items()
         if not (k.startswith("MOTOR_") or k.startswith("DOLGU_"))}
    o["MOTOR_ONBELLEK_DIZIN"] = onb
    o["PYTHONUTF8"] = "1"
    return o


def kos(ad, komut, ortam):
    yaz("KOSU", ad, "basliyor:", " ".join(komut))
    t0 = time.time()
    with open(os.path.join(IS, "f9b0_%s.out" % ad), "wb") as fo, \
            open(os.path.join(IS, "f9b0_%s.err" % ad), "wb") as fe:
        p = subprocess.Popen(komut, cwd=KOD, env=ortam, stdout=fo, stderr=fe)
        ana = psutil.Process(p.pid)
        tepe, toplam_tepe = {}, 0
        while p.poll() is None:
            top = 0
            try:
                agac = [ana] + ana.children(recursive=True)
            except psutil.Error:
                agac = []
            for s in agac:
                try:
                    m = s.memory_info()
                    tepe[s.pid] = max(tepe.get(s.pid, 0),
                                      getattr(m, "private", 0), getattr(m, "peak_pagefile", 0))
                    top += getattr(m, "private", 0)
                except psutil.Error:
                    pass
            toplam_tepe = max(toplam_tepe, top)
            if dt.datetime.now() > SON:
                yaz("SURE DOLDU: kendi surec agaci durduruluyor, pid", p.pid)
                subprocess.run(["taskkill", "/T", "/F", "/PID", str(p.pid)],
                               stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
                break
            time.sleep(5)
        p.wait()
    gb = lambda b: round(b / 2 ** 30, 2)
    yaz("KOSU", ad, "bitti: cikis", p.returncode, "sure_sn", int(time.time() - t0))
    yaz("  surec ozel tepeleri (GB):", sorted((gb(v) for v in tepe.values()), reverse=True))
    yaz("  agac toplam ozel tepe (GB):", gb(toplam_tepe))
    return p.returncode


def main():
    psutil.Process().nice(psutil.BELOW_NORMAL_PRIORITY_CLASS)
    yaz("hazir; kod", KOD, "dolgu.py sha256", ozet(os.path.join(KOD, "arac", "dolgu.py")))
    while True:
        try:
            m = open(ONCEKI, encoding="utf-8").read()
        except OSError:
            m = ""
        if "ESIT" in m or "FARKLI" in m or "DUR" in m or dt.datetime.now() > SON:
            break
        time.sleep(15)
    yaz("onceki kosu bitti, basliyorum")

    # 1) 400 kesit, 4 isci
    o = ortam_kur(os.path.join(IS, "onbellek_f9b0_400"))
    if o is None:
        return
    c400 = os.path.join(IS, "dolgu_havva_400_f9b0.js")
    kos("400x4", [sys.executable, "-B", "arac/dolgu.py", "--anlik", ANLIK, "--cikti", c400,
                  "--kesit", "400", "--isci", "4", "--blok", "20"], o)
    if os.path.exists(c400):
        h = ozet(c400)
        yaz("  400x4 cikti:", os.path.getsize(c400), "bayt sha256", h,
            "=> TUTTU" if h == BEKLENEN_400 else "=> TUTMADI (beklenen %s)" % BEKLENEN_400)
    else:
        yaz("  400x4 cikti YOK")

    # 2) 240 kesit, tek surec, cProfile
    if dt.datetime.now() > SON:
        return
    o = ortam_kur(os.path.join(IS, "onbellek_f9b0_240"))
    if o is None:
        return
    o["DOLGU_IZ_SN"] = "5"                      # onceki profil kosusuyla ayni (yalniz gunluk satiri)
    c240 = os.path.join(IS, "profil_f9b0.js")
    prof = os.path.join(IS, "profil_f9b0.prof")
    kos("240x1", [sys.executable, "-B", "-m", "cProfile", "-o", prof, "arac/dolgu.py", "--anlik", ANLIK,
                  "--cikti", c240, "--kesit", "240", "--isci", "1"], o)
    if os.path.exists(c240):
        h = ozet(c240)
        yaz("  240x1 cikti:", os.path.getsize(c240), "bayt sha256", h,
            "=> TUTTU" if h == BEKLENEN_240 else "=> TUTMADI (beklenen %s)" % BEKLENEN_240)
    if os.path.exists(prof):
        with open(os.path.join(IS, "profil_f9b0_ozet.txt"), "w", encoding="utf-8") as f:
            st = pstats.Stats(prof, stream=f)
            st.strip_dirs()
            st.sort_stats("cumulative").print_stats(60)
            for fn in ("_devlet_hesap", "_delik_talebi", r"\(kes\)", "_paylas_hucre"):
                st.print_callees(fn)
        yaz("  profil ozeti yazildi")
    yaz("TAMAM")


if __name__ == "__main__":
    main()
