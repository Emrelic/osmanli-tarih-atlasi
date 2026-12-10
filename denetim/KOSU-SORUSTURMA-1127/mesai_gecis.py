# -*- coding: utf-8 -*-
"""Ⓑ dolgu koşusunu eczane mesaisine OTURUMDAN BAĞIMSIZ geçiren bekçi (29.11.2026).

Neden: mesai ayarı (az işçi + IDLE öncelik) bugüne kadar Claude oturumunun 08:43 nöbetine bağlıydı;
oturum uyanmazsa altı işçi Normal öncelikte mesaiye girerdi. Bu betik koşuyla aynı süreç ağacından
başlatılır, aynı kaderi paylaşır: koşu yaşıyorsa o da yaşar.

Kullanım:
    py mesai_gecis.py --kok-pid <döngü kökü PID> --imza dongu_kos.py --saat 2026-11-30T08:40
        --bitis 2026-11-30T18:57 --isci 2 --cwd <olcum dizini> --log <mesai_gecis.log> -- <mesai komutu ...>

Davranış:
  - Başlarken kök sürecin komut satırında `--imza` metnini ve başlangıç anını kaydeder; tutmuyorsa çıkar.
  - `--saat`e kadar 30 sn'de bir bakar; kök süreç bittiyse (koşu bitti ya da durdu) hiçbir şey yapmadan çıkar.
  - `--saat` gelince kök ağacındaki AĞIR süreçleri (özel bellek > `--agir-mb`) sayar:
      * `--isci`den çoksa kök ağacını öldürür, mesai komutunu başlatır (yeni ağaç bu betiğin çocuğudur);
      * değilse (ör. tek süreçli son geçiş) ağaca dokunmaz.
  - `--bitis`e kadar 30 sn'de bir izlediği ağacın bütün süreçlerini IDLE işlemci + en düşük G/Ç önceliğine
    çeker. İzlenen ağaç biterse çıkar. `--bitis`te öncelikleri Normal'e alır ve çıkar (ağaç koşmaya devam eder).
  - Yalnız verilen kökün ağacına ve kendi başlattığı ağaca dokunur.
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


def _agac(kok):
    try:
        return kok.children(recursive=True) + [kok]
    except psutil.NoSuchProcess:
        return []


def _agir_say(kok, esik_mb):
    n = 0
    for p in _agac(kok):
        try:
            b = p.memory_info()
            if getattr(b, "private", b.rss) > esik_mb * 2 ** 20:
                n += 1
        except psutil.Error:
            pass
    return n


def _oncelik(kok, idle):
    n = 0
    for p in _agac(kok):
        try:
            p.nice(psutil.IDLE_PRIORITY_CLASS if idle else psutil.NORMAL_PRIORITY_CLASS)
            p.ionice(psutil.IOPRIO_VERYLOW if idle else psutil.IOPRIO_NORMAL)
            n += 1
        except psutil.Error:
            pass
    return n


def _oldur(kok):
    hepsi = _agac(kok)
    for p in hepsi:
        try:
            p.kill()
        except psutil.NoSuchProcess:
            pass
    psutil.wait_procs(hepsi, timeout=30)
    return len(hepsi)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--kok-pid", type=int, required=True)
    ap.add_argument("--imza", required=True)
    ap.add_argument("--saat", required=True)
    ap.add_argument("--bitis", required=True)
    ap.add_argument("--isci", type=int, default=2)
    ap.add_argument("--agir-mb", type=float, default=500.0)
    ap.add_argument("--cwd", required=True)
    ap.add_argument("--log", required=True)
    ap.add_argument("--aralik", type=float, default=30.0)
    ap.add_argument("komut", nargs=argparse.REMAINDER)
    a = ap.parse_args()
    komut = a.komut[1:] if a.komut and a.komut[0] == "--" else a.komut
    if not komut:
        sys.exit("komut yok")
    saat = datetime.datetime.fromisoformat(a.saat)
    bitis = datetime.datetime.fromisoformat(a.bitis)
    try:
        kok = psutil.Process(a.kok_pid)
        satir = " ".join(kok.cmdline())
    except psutil.Error:
        sys.exit("kok surec yok")
    if a.imza not in satir:
        sys.exit("kok surecin komut satirinda imza yok")
    _yaz(a.log, "BEKÇİ BAŞLADI: kök PID %d · geçiş %s · bitiş %s · mesai işçi %d" % (
        a.kok_pid, saat.strftime("%d.%m %H:%M"), bitis.strftime("%d.%m %H:%M"), a.isci))
    # psutil.Process PID + başlangıç anını birlikte tutar: PID yeniden kullanılırsa is_running() False döner.
    while datetime.datetime.now() < saat:
        if not kok.is_running():
            _yaz(a.log, "kök süreç geçişten önce bitti ⇒ yapılacak iş yok, çıkıyorum")
            return
        time.sleep(a.aralik)
    if not kok.is_running():
        _yaz(a.log, "kök süreç geçiş anında yok ⇒ çıkıyorum")
        return
    agir = _agir_say(kok, a.agir_mb)
    izlenen = kok
    cocuk = None
    if agir > a.isci:
        n = _oldur(kok)
        time.sleep(3)
        cikti = open(a.log + ".mesai.out", "ab")
        hata = open(a.log + ".mesai.err", "ab")
        cocuk = subprocess.Popen(komut, cwd=a.cwd, stdout=cikti, stderr=hata)
        izlenen = psutil.Process(cocuk.pid)
        _yaz(a.log, "GEÇİŞ: ağır süreç %d > %d ⇒ eski ağaç durduruldu (%d süreç), mesai komutu başladı PID %d · "
                    "kullanılabilir %.1f GB" % (agir, a.isci, n, cocuk.pid,
                                               psutil.virtual_memory().available / 2.0 ** 30))
    else:
        _yaz(a.log, "GEÇİŞ: ağır süreç %d ≤ %d ⇒ ağaca dokunulmadı, yalnız öncelik düşürülecek" % (agir, a.isci))
    son_not = 0.0
    while datetime.datetime.now() < bitis:
        if not izlenen.is_running() or (cocuk is not None and cocuk.poll() is not None):
            _yaz(a.log, "izlenen ağaç bitti%s ⇒ çıkıyorum" % (
                "" if cocuk is None else " (çıkış kodu %s)" % cocuk.poll()))
            return
        n = _oncelik(izlenen, True)
        if time.time() - son_not >= 1800:
            son_not = time.time()
            _yaz(a.log, "mesai: %d süreç IDLE · ağır %d · kullanılabilir %.1f GB" % (
                n, _agir_say(izlenen, a.agir_mb), psutil.virtual_memory().available / 2.0 ** 30))
        time.sleep(a.aralik)
    n = _oncelik(izlenen, False)
    _yaz(a.log, "BİTİŞ: %d süreç Normal önceliğe alındı; ağaç koşmaya devam ediyor, çıkıyorum" % n)


if __name__ == "__main__":
    main()
