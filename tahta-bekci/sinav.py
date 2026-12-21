# -*- coding: utf-8 -*-
"""tahta.py sınavı. Geçici klasörde koşar, gerçek tahtaya dokunmaz. Çıkış 0 = hepsi geçti."""
import os
import signal
import sqlite3
import subprocess
import sys
import tempfile
import time

T = os.path.join(os.path.dirname(os.path.abspath(__file__)), "tahta.py")
kalan = []


def sina(ad, kosul, ek=""):
    print(("GEÇTİ  " if kosul else "KALDI  ") + ad + ("" if kosul else "  << " + str(ek)[:400]))
    if not kosul:
        kalan.append(ad)


def main():
    with tempfile.TemporaryDirectory() as d:
        ort = dict(os.environ, TAHTA_DIZIN=d)

        def ac(*a):
            return subprocess.Popen([sys.executable, T] + list(a), env=ort, stdin=subprocess.DEVNULL,
                                    stdout=subprocess.PIPE, stderr=subprocess.STDOUT)

        def bitir(p, sn=25):
            c = p.communicate(timeout=sn)[0].decode("utf-8")
            return p.returncode, c

        def kos(*a):
            return bitir(ac(*a))

        def sorgu(q):
            b = sqlite3.connect(os.path.join(d, "tahta.db"))
            try:
                return b.execute(q).fetchall()
            finally:
                b.close()

        def basladi(ad):
            son = time.time() + 10
            while time.time() < son:
                if sorgu("SELECT bekci FROM katilimci WHERE ad='%s'" % ad)[0][0]:
                    return
                time.sleep(0.05)

        kos("kayit", "--ad", "claude")
        kos("kayit", "--ad", "ANTIGRAVITY")
        k, c = kos("yaz", "--kim", "CLAUDE", "--kime", "ANTIGRAVTY", "--metin", "x")
        sina("yanlış yazılan alıcı reddedilir", k == 1 and "Kayıtsız" in c, c)

        # Tam tur: A bekler, B yazar, A uyanır ve yanıtlar, B uyanır
        p = ac("dinle", "--kim", "ANTIGRAVITY", "--ara", "0.2")
        basladi("ANTIGRAVITY")
        yol = os.path.join(d, "m.txt")
        metin = "Şu ölçümü yap: `ls` ve $HOME \"tırnak\" İĞÜŞÖÇ 🔴\nikinci satır"
        with open(yol, "w", encoding="utf-8") as f:
            f.write(metin)
        k, c = kos("yaz", "--kim", "CLAUDE", "--kime", "antigravity", "--tur", "soru", "--metin-dosya", yol)
        sina("mesaj yazılır, dinleyen görülür", k == 0 and "DİKKAT" not in c, c)
        k, c = bitir(p)
        sina("bekçi mesajla uyanır (çıkış 0)", k == 0 and "M-0001" in c, (k, c))
        sina("bekçi okundu yapmaz", sorgu("SELECT okundu FROM teslim")[0][0] is None)
        k, c = kos("oku", "--kim", "ANTIGRAVITY", "M-0001")
        sina("metin bozulmadan okunur", metin in c, c)
        sina("okundu zamanı düşer", sorgu("SELECT okundu FROM teslim WHERE no=1")[0][0])
        p = ac("dinle", "--kim", "CLAUDE", "--ara", "0.2")
        basladi("CLAUDE")
        k, c = kos("yaz", "--kim", "ANTIGRAVITY", "--yanit", "1", "--metin", "ölçtüm: 42")
        k, c = bitir(p)
        sina("yanıt karşı tarafı uyandırır", k == 0 and "M-0002" in c, (k, c))
        sina("soru cevaplandı sayılır", "Cevap bekleyen: 0" in kos("durum")[1])

        k, c = kos("yaz", "--kim", "ANTIGRAVITY", "--yanit", "1", "--metin", "ölçtüm: 42")
        sina("aynı mesaj iki kez yazılmaz", "ZATEN" in c and sorgu("SELECT count(*) FROM mesaj")[0][0] == 2, c)

        # Bekçi kapalıyken yazılan kaybolmaz; okunmayan mesaj sonsuz uyandırmaz
        kodlar = [kos("dinle", "--kim", "CLAUDE", "--sure-dk", "0.01", "--ara", "0.2")[0] for _ in range(3)]
        sina("okunmayan mesaj en çok 3 kez uyandırır, sonra susar", kodlar == [0, 0, 3], kodlar)
        kos("oku", "--kim", "CLAUDE", "2")

        k, c = kos("oku", "--kim", "CLAUDE", "99")
        sina("olmayan mesaj hata verir", k == 1, c)

        # Aynı adla ikinci bekçi devralır; dışarıdan durdurma iz bırakır
        p1 = ac("dinle", "--kim", "CLAUDE", "--ara", "0.2")
        basladi("CLAUDE")
        ilk = sorgu("SELECT bekci FROM katilimci WHERE ad='CLAUDE'")
        p2 = ac("dinle", "--kim", "CLAUDE", "--ara", "0.2")
        k, c = bitir(p1)
        sina("yeni bekçi eskisini devralır (çıkış 5)", k == 5, (k, c))
        sina("devralan bekçi canlı kalır", p2.poll() is None and sorgu("SELECT bekci FROM katilimci WHERE ad='CLAUDE'") != ilk)
        if os.name == "posix":
            p2.send_signal(signal.SIGTERM)
            k, c = bitir(p2)
            with open(os.path.join(d, "bekci_CLAUDE.log"), encoding="utf-8") as f:
                iz = f.read()
            sina("durdurulan bekçi iz bırakır (çıkış 4)", k == 4 and "dışarıdan durduruldu" in iz, (k, c))
        else:
            p2.kill()
            p2.communicate()

        # Eşzamanlı yazma
        once = sorgu("SELECT count(*) FROM mesaj")[0][0]
        ps = [ac("yaz", "--kim", ["CLAUDE", "ANTIGRAVITY"][i % 2], "--kime", ["ANTIGRAVITY", "CLAUDE"][i % 2],
                 "--metin", "paralel %d" % i) for i in range(30)]
        r = [bitir(x, 40) for x in ps]
        sina("30 eşzamanlı yazma kaybolmaz", all(x[0] == 0 for x in r)
             and sorgu("SELECT count(*) FROM mesaj")[0][0] == once + 30, [x for x in r if x[0]][:2])

        # Konuşma sınırı
        ust, kodlar = "1", []
        for i in range(12):
            kim = ["CLAUDE", "ANTIGRAVITY"][i % 2]
            ust = str(sorgu("SELECT max(no) FROM mesaj WHERE no=1 OR kok=1")[0][0])
            kime = ["ANTIGRAVITY", "CLAUDE"][i % 2]
            kodlar.append(kos("yaz", "--kim", kim, "--kime", kime, "--yanit", ust, "--metin", "tur %d" % i)[0])
        sina("konuşma 12 mesajda durur (çıkış 6)", kodlar == [0] * 10 + [6, 6], kodlar)

        kos("kayit", "--ad", "GEMINI")
        k, c = kos("yaz", "--kim", "CLAUDE", "--kime", "HERKES", "--metin", "duyuru")
        sina("HERKES öteki bütün kayıtlılara gider", "ANTIGRAVITY, GEMINI" in c, c)
        sina("TAHTA.md üretilir", os.path.exists(os.path.join(d, "TAHTA.md")))

        with open(os.path.join(d, "tahta.db"), "wb") as f:
            f.write(b"bozuk dosya" * 200)
        k, c = kos("gelen", "--kim", "CLAUDE")
        sina("bozuk tahta 'mesaj yok' demez (çıkış 2)", k == 2, (k, c))

    print("\n%s" % ("HEPSİ GEÇTİ" if not kalan else "KALAN: %d" % len(kalan)))
    return 1 if kalan else 0


if __name__ == "__main__":
    for akis in (sys.stdout, sys.stderr):
        if hasattr(akis, "reconfigure"):
            akis.reconfigure(encoding="utf-8", errors="replace")
    sys.exit(main())
