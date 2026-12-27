# -*- coding: utf-8 -*-
"""pre-push kancasını kurar: arac/git-kancalar/pre-push → ortak .git/hooks/pre-push (makine başına bir kez).

    py arac/kanca_kur.py          # kur / güncelle (idempotent)
    py arac/kanca_kur.py --durum  # kurulu ve güncel mi? çıkış 0 evet · 1 hayır
    py arac/kanca_kur.py --kaldir

Kopya ortak git klasöründedir ⇒ bu depodaki TÜM worktree'lerde, eski commit'te duranlarda da çalışır.
(28.12.2026'ya kadar göreli `core.hooksPath` kullanılıyordu: eski worktree eski kancayı koşturuyordu.)
Kanca değişince her makinede yeniden koşturulmalıdır. Başkasının kancası ezilmez: çıkış 2.
"""
import os, subprocess, sys

sys.stdout.reconfigure(encoding="utf-8")
KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
KAYNAK = os.path.join(KOK, "arac", "git-kancalar", "pre-push")
ESKI_YOL = "arac/git-kancalar"
IMZA = b"MAIN K"     # bizim kancamızı tanıtan satır


def git(*a):
    return subprocess.run(["git", *a], cwd=KOK, capture_output=True, text=True,
                          encoding="utf-8", errors="replace")


def bizim_eski(yol, ortak):
    """core.hooksPath bu deponun kendi eski kanca klasörü mü? Göreli de mutlak da yazılmış olabilir (UMIT: mutlak)."""
    d = lambda p: os.path.normcase(os.path.realpath(p))
    return yol == ESKI_YOL or d(yol) == d(os.path.join(os.path.dirname(ortak), *ESKI_YOL.split("/")))


def main(argv):
    ortak = git("rev-parse", "--path-format=absolute", "--git-common-dir").stdout.strip()
    if not ortak or not os.path.isfile(KAYNAK):
        print("✗ git klasörü ya da arac/git-kancalar/pre-push bulunamadı")
        return 2
    hedef = os.path.join(ortak, "hooks", "pre-push")
    yol = git("config", "--get", "core.hooksPath").stdout.strip()
    var = open(hedef, "rb").read() if os.path.isfile(hedef) else None
    with open(KAYNAK, "rb") as f:
        yeni = f.read().replace(b"\r\n", b"\n")     # sh CRLF okuyamaz
    if "--durum" in argv:
        tamam = var == yeni and not yol
        print("%s · %s%s" % (hedef, "KURULU, güncel" if tamam else "KURULU DEĞİL ya da eski",
                             " · core.hooksPath=%s" % yol if yol else ""))
        return 0 if tamam else 1
    if yol and not bizim_eski(yol, ortak):
        print("⚠️  core.hooksPath zaten %r — başka kanca düzeni ezilmedi. Elle karar ver." % yol)
        return 2
    if var is not None and IMZA not in var:
        print("⚠️  %s başka bir kanca — ezilmedi. Elle karar ver." % hedef)
        return 2
    if "--kaldir" in argv:
        if var is not None:
            os.remove(hedef)
        print("kaldırıldı")
        return 0
    os.makedirs(os.path.dirname(hedef), exist_ok=True)
    with open(hedef, "wb") as f:
        f.write(yeni)
    os.chmod(hedef, 0o755)
    if yol:
        git("config", "--unset", "core.hooksPath")
    print("✓ kuruldu: %s (tüm worktree'ler)" % hedef)
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
