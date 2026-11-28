# -*- coding: utf-8 -*-
"""cok_isci_esitlik — Ⓑ dolgunun ÇOK İŞÇİLİ yolu tek süreçli yolla AYNI dosyayı yazıyor mu? (HAVVA, 28.11.2026)

`anlik_esitlik.py`nin bıraktığı çalışma dizinini kullanır (anlık görüntü + kapanış kayıtları + `dolgu_A.js`):
motoru koşturmaz, büyük A dosyalarını okumaz. Kendi önbellek kopyasında çalışır (ortak depoya dokunmaz).
  T  tek süreç    devlet+kesit kayıtları silinir · `dolgu.py --anlik` (yeniden düzenlenmiş `anlik_kos`)
  D  çok işçi     devlet+kesit kayıtları silinir · `dolgu.py --anlik --isci N --blok B`
Kabul: A = T = D (bayt) · D'de işçiler gerçekten hesapladı (toplam devlet_hesap > 0) · D'nin son geçişi bütün
kesitleri hazır buldu (kesit_disk = kesit sayısı, devlet_hesap 0) · her dilim tam bir kez alındı.
Kullanım: py cok_isci_esitlik.py <arac> <anlik_esitlik çalışma dizini> <yeni çalışma dizini> [işçi] [blok]
"""
import glob, hashlib, os, re, shutil, sqlite3, subprocess, sys, time
sys.stdout.reconfigure(encoding="utf-8", errors="replace", line_buffering=True)
arac, eski, calis = sys.argv[1:4]
ISCI = int(sys.argv[4]) if len(sys.argv) > 4 else 3
BLOK = int(sys.argv[5]) if len(sys.argv) > 5 else 1
anlik = os.path.join(eski, "anlik")
shutil.rmtree(calis, ignore_errors=True)
os.makedirs(calis)
shutil.copy2(os.path.join(eski, "motor_onbellek.sqlite"), os.path.join(calis, "motor_onbellek.sqlite"))
shutil.rmtree(os.path.join(anlik, "_isit"), ignore_errors=True)
env = {k: v for k, v in os.environ.items() if not (k.startswith("MOTOR_") or k.startswith("DOLGU_"))}
env.update(MOTOR_DOLGU_UFUK_GUN="10", MOTOR_ONBELLEK_DIZIN=calis, DOLGU_ILERLEME_SN="20", DOLGU_IZ_SN="2",
           PYTHONIOENCODING="utf-8")


def sil():
    b = sqlite3.connect(os.path.join(calis, "motor_onbellek.sqlite"), timeout=60, isolation_level=None)
    n = b.execute("DELETE FROM kayit WHERE katman IN ('dolgu2_devlet','dolgu2_kesit')").rowcount
    kalan = b.execute("SELECT katman, COUNT(*) FROM kayit GROUP BY katman").fetchall()
    b.close()
    print("silinen devlet+kesit kaydı: %d · kalan %s" % (n, kalan))


def kos(etiket, cikti, ek):
    t = time.time()
    p = subprocess.run([sys.executable, "-u", os.path.join(arac, "dolgu.py"), "--anlik", anlik, "--cikti", cikti] + ek,
                       env=env, capture_output=True, text=True, encoding="utf-8", errors="replace")
    print("%s: çıkış %d · %.0f sn" % (etiket, p.returncode, time.time() - t))
    for s in p.stdout.splitlines():
        if any(x in s for x in ("sayaçları", "YUTMA", "ÇOK İŞÇİ", "ısıtma", "kesit ·", "(ayrı süreç)")):
            print("   " + s.strip()[:260])
    if p.returncode != 0:
        print(p.stdout[-2000:], p.stderr[-3000:])
    return p.stdout


def ozet(yol):
    with open(yol, "rb") as f:
        b = f.read()
    return len(b), hashlib.sha256(b).hexdigest()


def sayac(metin, ad):
    m = re.findall(r"dolgu sayaçları:.*?%s (\d+)" % ad, metin)
    return int(m[-1]) if m else None


sil()
cT = kos("T tek süreç", os.path.join(calis, "dolgu_T.js"), [])
sil()
cD = kos("D çok işçi (%d işçi, dilim %d)" % (ISCI, BLOK), os.path.join(calis, "dolgu_D.js"),
         ["--isci", str(ISCI), "--blok", str(BLOK)])
is_dizin = sorted(glob.glob(os.path.join(anlik, "_isit", "*")))[-1]
isci_hesap, isci_kesit = 0, []
for yol in sorted(glob.glob(os.path.join(is_dizin, "isci_*.out"))):
    with open(yol, encoding="utf-8", errors="replace") as f:
        m = f.read()
    h = re.findall(r"ısıtma sayaçları:.*?devlet_hesap (\d+)", m)
    k = re.findall(r"BİTTİ: (\d+) dilim · (\d+) kesit", m)
    isci_hesap += int(h[-1]) if h else 0
    isci_kesit.append(tuple(int(x) for x in k[-1]) if k else None)
    hata = os.path.getsize(yol[:-4] + ".err")
    print("   %s: (dilim, kesit) %s · devlet_hesap %s · err %d bayt" % (os.path.basename(yol), isci_kesit[-1], h[-1] if h else "?", hata))
al = len(glob.glob(os.path.join(is_dizin, "*.al")))
tamam = len(glob.glob(os.path.join(is_dizin, "*.tamam")))
nk = sayac(cT, "kesit_disk")
oA, oT, oD = ozet(os.path.join(eski, "dolgu_A.js")), ozet(os.path.join(calis, "dolgu_T.js")), ozet(os.path.join(calis, "dolgu_D.js"))
print("A", oA, "\nT", oT, "\nD", oD)
m = re.search(r"(\d+) kesit · görüntü", cD)
kesit_n = int(m.group(1)) if m else -1
d_hazir, d_hesap = sayac(cD, "kesit_disk"), sayac(cD, "devlet_hesap")
t_hesap = sayac(cT, "devlet_hesap")
sart = {
    "A = T = D (bayt)": oA == oT == oD,
    "T gerçekten hesapladı (devlet_hesap %s > 0, hazır kesit %s = 0)" % (t_hesap, nk): bool(t_hesap) and nk == 0,
    "D işçileri hesapladı (toplam devlet_hesap %d > 0)" % isci_hesap: isci_hesap > 0,
    "D son geçiş: hazır kesit %s = %d, devlet_hesap %s = 0" % (d_hazir, kesit_n, d_hesap): d_hazir == kesit_n and d_hesap == 0,
    "dilim: alınan %d = tamam %d, işçi kesit toplamı %s = %d" % (
        al, tamam, sum(k[1] for k in isci_kesit if k), kesit_n): al == tamam and sum(k[1] for k in isci_kesit if k) == kesit_n,
    "birden çok işçi iş aldı (%d)" % sum(1 for k in isci_kesit if k and k[1]): sum(1 for k in isci_kesit if k and k[1]) > 1,
}
for k, v in sart.items():
    print("  [%s] %s" % ("TAMAM" if v else "KALDI", k))
print("\nSONUÇ:", "A = T = D (bayt bayt AYNI), bütün şartlar tamam" if all(sart.values()) else "FARK/EKSİK VAR — İNCELE")
sys.exit(0 if all(sart.values()) else 1)
