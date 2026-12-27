# -*- coding: utf-8 -*-
"""ÖN KAPI — dal KASA'ya verilmeden ÖNCE, yazan oturumun kendi worktree'sinde (Emre, 27 Aralık 2026).

    python3 arac/on_kapi.py            (Windows: py arac/on_kapi.py)

NEDEN: 27.12'de kapı 8 dalı reddetti; 7'si `denetle` ihlaliydi (konum, 1b, kaynaksız, ölü istisna, 2i, 4c, 8k, ad çakışması)
ve her ret KASA'da ~21 dakika yaktı. Aynı ihlaller burada, yazan tarafta, dakikalar içinde görünür.
NE KOŞAR: coz-c (ham harita bu worktree'de yoksa) → `denetle.py --yerel` (aynı denetim; girdisi değişmeyen harita ölçümünü
saklanandan okur, denetim/DENETLE-RAM-1217.md). Bu bir ÖN denetimdir: main'e giden tek yol yine push_kapisi.py'dir.
Hiçbir şey itmez, commit'lemez. Çıkış: denetle'ninki (0 temiz · 1 ihlal · 2 ölçülemedi) · 3 yanlış yer.
"""
import os
import subprocess
import sys
import time

KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def git(*a):
    return subprocess.run(["git", "-C", KOK, *a], capture_output=True, text=True).stdout.strip()


def main():
    try:
        sys.stdout.reconfigure(encoding="utf-8")
    except AttributeError:
        pass
    # Ana checkout ölçüm zemini değildir; coz-c orada taze koşu çıktısını ezebilir (CLAUDE.md "coz-c diriltir").
    if os.path.abspath(os.path.join(KOK, git("rev-parse", "--git-dir"))) == \
            os.path.abspath(os.path.join(KOK, git("rev-parse", "--git-common-dir"))):
        print("ÖN KAPI yalnız ayrı worktree'de koşar (burası ana checkout).")
        return 3
    git("fetch", "-q", "origin")
    if git("diff", "--name-only", "--diff-filter=U"):
        print("ÖLÇÜLEMEDİ: çözülmemiş birleştirme çatışması var:\n" + git("diff", "--name-only", "--diff-filter=U"))
        return 2
    geri = git("rev-list", "--count", "HEAD..origin/main")
    if geri not in ("", "0"):
        print("UYARI: dal origin/main'den %s commit geride; ölçüm güncel ana dalı temsil etmez (önce merge/rebase)." % geri)
    kirli = [x for x in git("status", "--porcelain").split("\n") if x and not x.startswith("??")]
    if kirli:
        print("UYARI: commit'siz %d dosya var; ölçüm çalışma ağacından yapılır." % len(kirli))
    t0 = time.time()
    for hedef, ek in (("devletler_harita.js", []), ("donemler.js", ["donem"])):
        if not os.path.exists(os.path.join(KOK, "data", hedef)):
            r = subprocess.run([sys.executable, "arac/kodla.py", "coz-c", "data", "data/" + hedef, *ek], cwd=KOK,
                               capture_output=True, text=True, encoding="utf-8", errors="replace")
            if r.returncode:
                print("ÖLÇÜLEMEDİ: coz-c %s çıkış %d\n%s" % (hedef, r.returncode, (r.stdout + r.stderr)[-600:]))
                return 2
    r = subprocess.run([sys.executable, "arac/denetle.py", "--yerel"], cwd=KOK, capture_output=True, text=True,
                       encoding="utf-8", errors="replace")
    satir = (r.stdout + r.stderr).split("\n")
    kayit = os.path.join(KOK, git("rev-parse", "--git-dir")) if not os.path.isabs(git("rev-parse", "--git-dir")) \
        else git("rev-parse", "--git-dir")
    with open(os.path.join(kayit, "on_kapi.log"), "w", encoding="utf-8") as f:
        f.write("\n".join(satir))
    kod = r.returncode
    if not any(x.startswith("SONUÇ") for x in satir):     # çökme de çıkış 1 verir; ihlal değil, ölçülemedidir
        print("ÖLÇÜLEMEDİ: denetle hükme varmadan durdu\n" + "\n".join(x for x in satir if x.strip())[-900:])
        kod = 2
    elif kod:
        for i, x in enumerate(satir):
            if "✗" in x or "❌" in x or "Traceback" in x or x.startswith("SONUÇ"):
                print("\n".join(satir[i:i + 4]))
    ad = {0: "TEMİZ", 1: "İHLAL", 2: "ÖLÇÜLEMEDİ"}.get(kod, "?")
    print("ÖN KAPI: %s (çıkış %d) · %d sn · tam çıktı: %s" % (ad, kod, time.time() - t0,
                                                             os.path.join(kayit, "on_kapi.log")))
    return kod


if __name__ == "__main__":
    sys.exit(main())
