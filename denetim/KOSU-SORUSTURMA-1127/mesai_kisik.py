# -*- coding: utf-8 -*-
"""Mesaide koşuyu KISIK sürdürme bekçisi (Emre, 28.11.2026: "max RAM'i ayarlasak, işlemci
önceliğini düşük desek, arka planda çakılıp dursa").

Nöbetçi (olcum_kos.py) mesaide bellek sıkışınca süreci ASKIYA alır ve 19:00'a kadar öyle bırakır.
Bu betik askıdaki süreci mesai içinde, eczaneyi sıkıştırmadan yürütür:

  * çalışma kümesine SERT tavan (SetProcessWorkingSetSizeEx + QUOTA_LIMITS_HARDWS_MAX_ENABLE):
    süreç fiziksel RAM'de tavandan fazlasını tutamaz, fazlası sıkıştırılmış belleğe / sayfa
    dosyasına gider;
  * bellek önceliği EN DÜŞÜK, disk (G/Ç) önceliği EN DÜŞÜK, işlemci önceliği IDLE;
  * boş RAM eşiğin altına inerse süreci yeniden askıya alır ve çalışma kümesini boşaltır;
    boş RAM toparlanınca sürdürür; bir saatte 3 askıdan sonra bitişe kadar askıda bırakır;
  * bitiş saatinde tavanı ve öncelikleri geri alır, çıkar. Süreç o anda benim askımdaysa askıda
    bırakır: nöbetçi 19:00'da kendi `resume`unu çağırır (askı sayacı 1 → 0).

Yalnız verilen PID'e dokunur; PID'in komut satırında `--imza` metni yoksa hiçbir şey yapmaz.

Kullanım:
  py mesai_kisik.py --pid 2340 --imza bellek_olc2.py --tavan-gb 5 --bos-esik-gb 3 --bitis 18:57
       --log C:\\atlas-olcum-1128\\olcum\\mesai_kisik.log
"""
import argparse
import ctypes
import datetime
import sys
import time
from ctypes import wintypes

import psutil

GB = 1024 ** 3
PROCESS_SET_QUOTA = 0x0100
PROCESS_SET_INFORMATION = 0x0200
PROCESS_QUERY_INFORMATION = 0x0400
HARDWS_MIN_DISABLE = 0x2
HARDWS_MAX_ENABLE = 0x4
HARDWS_MAX_DISABLE = 0x8
ProcessMemoryPriority = 0
BELLEK_EN_DUSUK = 1
BELLEK_NORMAL = 5

k32 = ctypes.WinDLL("kernel32", use_last_error=True)
psapi = ctypes.WinDLL("psapi", use_last_error=True)
k32.OpenProcess.restype = wintypes.HANDLE
k32.OpenProcess.argtypes = [wintypes.DWORD, wintypes.BOOL, wintypes.DWORD]
k32.SetProcessWorkingSetSizeEx.argtypes = [wintypes.HANDLE, ctypes.c_size_t, ctypes.c_size_t, wintypes.DWORD]
k32.SetProcessWorkingSetSizeEx.restype = wintypes.BOOL
k32.SetProcessInformation.argtypes = [wintypes.HANDLE, ctypes.c_int, ctypes.c_void_p, wintypes.DWORD]
k32.SetProcessInformation.restype = wintypes.BOOL
k32.CloseHandle.argtypes = [wintypes.HANDLE]
psapi.EmptyWorkingSet.argtypes = [wintypes.HANDLE]
psapi.EmptyWorkingSet.restype = wintypes.BOOL


def yaz(log, metin):
    satir = datetime.datetime.now().strftime("%d.%m %H:%M:%S") + " " + metin
    with open(log, "a", encoding="utf-8") as f:
        f.write(satir + "\n")
    try:
        print(satir, flush=True)
    except Exception:
        pass


def tutamac(pid):
    h = k32.OpenProcess(PROCESS_SET_QUOTA | PROCESS_SET_INFORMATION | PROCESS_QUERY_INFORMATION, False, pid)
    if not h:
        raise OSError("OpenProcess başarısız, hata %d" % ctypes.get_last_error())
    return h


def tavan_koy(h, tavan_bayt):
    if not k32.SetProcessWorkingSetSizeEx(h, 64 * 1024 * 1024, tavan_bayt, HARDWS_MIN_DISABLE | HARDWS_MAX_ENABLE):
        raise OSError("sert tavan konamadı, hata %d" % ctypes.get_last_error())


def tavan_kaldir(h, tavan_bayt):
    return bool(k32.SetProcessWorkingSetSizeEx(h, 64 * 1024 * 1024, tavan_bayt, HARDWS_MIN_DISABLE | HARDWS_MAX_DISABLE))


def bellek_onceligi(h, deger):
    v = wintypes.ULONG(deger)
    return bool(k32.SetProcessInformation(h, ProcessMemoryPriority, ctypes.byref(v), ctypes.sizeof(v)))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--pid", type=int, required=True)
    ap.add_argument("--imza", required=True, help="PID'in komut satırında bulunması şart olan metin")
    ap.add_argument("--tavan-gb", type=float, default=5.0)
    ap.add_argument("--bos-esik-gb", type=float, default=3.0, help="boş RAM bunun altına inerse askı")
    ap.add_argument("--surdur-gb", type=float, default=6.5, help="askıdan sonra boş RAM bunun üstünde 3 ölçüm kalırsa sürdür")
    ap.add_argument("--bitis", default="18:57", help="SS:DD — tavan ve öncelikler bu saatte geri alınır")
    ap.add_argument("--aralik", type=float, default=15.0)
    ap.add_argument("--log", required=True)
    a = ap.parse_args()

    p = psutil.Process(a.pid)
    komut = " ".join(p.cmdline())
    if a.imza not in komut:
        yaz(a.log, "KISIK: PID %d beklenen süreç değil (imza yok) — dokunulmadı" % a.pid)
        return 2
    ss, dd = (int(x) for x in a.bitis.split(":"))
    bitis = datetime.datetime.now().replace(hour=ss, minute=dd, second=0, microsecond=0)
    if datetime.datetime.now() >= bitis:
        yaz(a.log, "KISIK: bitiş saati geçmiş — başlatılmadı")
        return 2

    tavan = int(a.tavan_gb * GB)
    h = tutamac(a.pid)
    tavan_koy(h, tavan)
    bo = bellek_onceligi(h, BELLEK_EN_DUSUK)
    try:
        p.ionice(psutil.IOPRIO_VERYLOW)
        gc = True
    except Exception:
        gc = False
    p.nice(psutil.IDLE_PRIORITY_CLASS)
    yaz(a.log, "KISIK BAŞLADI: PID %d · sert çalışma kümesi tavanı %.1f GB · bellek önceliği en düşük=%s · "
               "G/Ç en düşük=%s · IDLE · boş RAM eşiği %.1f GB · bitiş %s"
        % (a.pid, a.tavan_gb, bo, gc, a.bos_esik_gb, a.bitis))
    p.resume()
    yaz(a.log, "KISIK: süreç SÜRDÜRÜLDÜ (mesai içinde, tavanlı)")

    askida, kalici, aski_anlari, iyi, son_log = False, False, [], 0, 0.0
    cpu0, t0 = sum(p.cpu_times()[:2]), time.time()
    cpu_son, t_son = cpu0, t0
    try:
        while datetime.datetime.now() < bitis:
            time.sleep(a.aralik)
            if not p.is_running():
                yaz(a.log, "KISIK: süreç bitmiş — çıkılıyor")
                return 0
            bos = psutil.virtual_memory().available / GB
            mi = p.memory_info()
            ws, ozel = mi.rss / GB, getattr(mi, "private", mi.vms) / GB
            if not askida and bos < a.bos_esik_gb:
                p.suspend()
                psapi.EmptyWorkingSet(h)
                askida, iyi = True, 0
                simdi = time.time()
                aski_anlari = [t for t in aski_anlari if simdi - t < 3600] + [simdi]
                kalici = len(aski_anlari) >= 3
                yaz(a.log, "KISIK ASKI: boş RAM %.1f GB < %.1f GB · çalışma kümesi %.1f GB boşaltıldı%s"
                    % (bos, a.bos_esik_gb, ws, " · bir saatte 3. askı: bitişe kadar askıda" if kalici else ""))
            elif askida and not kalici:
                iyi = iyi + 1 if bos > a.surdur_gb else 0
                if iyi >= 3:
                    p.resume()
                    askida = False
                    yaz(a.log, "KISIK: boş RAM %.1f GB — yeniden SÜRDÜRÜLDÜ" % bos)
            if time.time() - son_log >= 300:
                cpu, t = sum(p.cpu_times()[:2]), time.time()
                yaz(a.log, "KISIK nöbet · özel %.1f GB · çalışma %.2f GB · boş RAM %.1f GB · son aralıkta işlemci "
                           "%.2f çekirdek · sayfa hatası %d%s"
                    % (ozel, ws, bos, (cpu - cpu_son) / max(t - t_son, 1e-9), mi.num_page_faults,
                       " · ASKIDA" if askida else ""))
                cpu_son, t_son, son_log = cpu, t, time.time()
    finally:
        try:
            if p.is_running():
                tk = tavan_kaldir(h, tavan)
                bn = bellek_onceligi(h, BELLEK_NORMAL)
                try:
                    p.ionice(psutil.IOPRIO_NORMAL)
                except Exception:
                    pass
                cpu, t = sum(p.cpu_times()[:2]), time.time()
                yaz(a.log, "KISIK BİTTİ: tavan kaldırıldı=%s · bellek önceliği normal=%s · toplam işlemci %.0f sn / "
                           "%.0f sn duvar saati (%.2f çekirdek) · süreç %s"
                    % (tk, bn, cpu - cpu0, t - t0, (cpu - cpu0) / max(t - t0, 1e-9),
                       "ASKIDA bırakıldı (nöbetçi 19:00'da sürdürür)" if askida else "çalışıyor"))
        finally:
            k32.CloseHandle(h)
    return 0


if __name__ == "__main__":
    sys.exit(main())
