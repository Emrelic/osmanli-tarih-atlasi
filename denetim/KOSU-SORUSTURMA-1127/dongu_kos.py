# -*- coding: utf-8 -*-
"""Ⓑ dolgu nöbetçisini bellek eşiğiyle DURDUR-SÜRDÜR döngüsünde koşturur (29.11.2026).

Neden: ısıtma işçilerinin belleği saatte 0,3–0,7 GB büyüyor (kaynağı ölçülmedi); altı işçi 1,5–2 saatte
boş RAM'i 4 GB'ın altına indiriyor. Durdur-sürdür ucuz (hazır kesitler önbellekten saniyeler içinde
geçilir), o yüzden elle beklemek yerine bu betik yapar.

Kullanım:
    py dongu_kos.py --cwd <olcum dizini> --log <dongu.log> --esik-gb 3.5 -- <nöbetçi komutu ...>

Davranış:
  - Komutu başlatır; 30 sn'de bir kullanılabilir belleğe bakar.
  - Kullanılabilir bellek art arda 3 ölçümde eşiğin altındaysa ve son başlatmadan en az `--en-az-dk`
    geçtiyse YALNIZ kendi başlattığı sürecin ağacını öldürür, komutu yeniden başlatır.
  - Komut kendiliğinden biterse (koşu bitti ya da hata) çıkış koduyla birlikte biter; yeniden BAŞLATMAZ.
  - Başka hiçbir sürece dokunmaz.
"""
import argparse
import datetime
import subprocess
import sys
import time

import psutil


def _an():
    return datetime.datetime.now().strftime("%d.%m %H:%M:%S")


def _yaz(log, metin):
    with open(log, "a", encoding="utf-8") as f:
        f.write("%s %s\n" % (_an(), metin))


def _agac_oldur(pid):
    try:
        ana = psutil.Process(pid)
    except psutil.NoSuchProcess:
        return 0
    hepsi = ana.children(recursive=True) + [ana]
    for p in hepsi:
        try:
            p.kill()
        except psutil.NoSuchProcess:
            pass
    psutil.wait_procs(hepsi, timeout=30)
    return len(hepsi)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--cwd", required=True)
    ap.add_argument("--log", required=True)
    ap.add_argument("--esik-gb", type=float, default=3.5)
    ap.add_argument("--en-az-dk", type=float, default=20.0)
    ap.add_argument("komut", nargs=argparse.REMAINDER)
    a = ap.parse_args()
    komut = a.komut[1:] if a.komut and a.komut[0] == "--" else a.komut
    if not komut:
        sys.exit("komut yok")
    tur = 0
    while True:
        tur += 1
        cikti = open("%s.tur%02d.out" % (a.log, tur), "ab")
        hata = open("%s.tur%02d.err" % (a.log, tur), "ab")
        c = subprocess.Popen(komut, cwd=a.cwd, stdout=cikti, stderr=hata)
        t0 = time.time()
        _yaz(a.log, "TUR %d BAŞLADI: nöbetçi PID %d · kullanılabilir %.1f GB" % (
            tur, c.pid, psutil.virtual_memory().available / 2.0 ** 30))
        dusuk = 0
        yeniden = False
        while True:
            time.sleep(30)
            kod = c.poll()
            if kod is not None:
                _yaz(a.log, "TUR %d: nöbetçi KENDİLİĞİNDEN bitti, çıkış kodu %s · %.2f sa" % (
                    tur, kod, (time.time() - t0) / 3600.0))
                cikti.close()
                hata.close()
                sys.exit(kod)
            bos = psutil.virtual_memory().available / 2.0 ** 30
            dusuk = dusuk + 1 if bos < a.esik_gb else 0
            if dusuk >= 3 and (time.time() - t0) >= a.en_az_dk * 60.0:
                n = _agac_oldur(c.pid)
                time.sleep(3)
                _yaz(a.log, "TUR %d: kullanılabilir %.2f GB < %.1f ⇒ ağaç durduruldu (%d süreç) · %.2f sa "
                            "sürdü · durdurma sonrası %.1f GB" % (
                                tur, bos, a.esik_gb, n, (time.time() - t0) / 3600.0,
                                psutil.virtual_memory().available / 2.0 ** 30))
                yeniden = True
                break
        cikti.close()
        hata.close()
        if not yeniden:
            break


if __name__ == "__main__":
    main()
