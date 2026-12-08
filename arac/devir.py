#!/usr/bin/env python3
"""Koordinatör devri yardımcısı (/devir skill'i kullanır).

  devir.py olc [--ad MAKINE]      bu makinedeki yarım işleri ölç (markdown basar)
  devir.py yaz AD DOSYA           raporu origin `koordinasyon` dalına AD.md olarak it
  devir.py oku [AD]               `koordinasyon` dalındaki raporları oku

`koordinasyon` dalı yalnız rapor taşır: main'e hiç birleşmez, çalışma ağacına dokunulmaz.
Çıkış: 0 tamam · 1 kullanım hatası / reddedildi · 2 ölçülemedi (ağ, git).
"""
import os
import re
import subprocess
import sys
import tempfile
import time

DAL = "koordinasyon"
UZAK_REF = "refs/remotes/origin/" + DAL
ADLAR = ("GENEL", "MAC", "KASA", "HAVVA", "UMIT", "EMRELIC", "LAB")
GIZLI = re.compile(r"(ghp_[A-Za-z0-9]{20,}|github_pat_\w{20,}|sk-ant-[\w-]{20,}|-----BEGIN [A-Z ]*PRIVATE KEY)")


def git(*a, cwd=None, env=None, girdi=None):
    p = subprocess.run(["git"] + list(a), cwd=cwd, env=env, input=girdi, capture_output=True,
                       encoding="utf-8", errors="replace")
    return p.returncode, p.stdout.strip(), p.stderr.strip()


def dur(mesaj, kod=2):
    print(mesaj, file=sys.stderr)
    sys.exit(kod)


def ad_duzelt(ad):
    ad = ad.replace("İ", "I").replace("ı", "i").replace("Ü", "U").replace("ü", "u").upper()
    ad = {"MACAIR": "MAC", "MACBOOK": "MAC"}.get(ad, ad)
    if ad not in ADLAR:
        dur("bilinmeyen ad: %s (geçerli: %s)" % (ad, ", ".join(ADLAR)), 1)
    return ad


def dali_cek():
    """Uzak dalın ucunu döndürür; dal henüz yoksa None."""
    kod, cikti, hata = git("ls-remote", "--heads", "origin", DAL)
    if kod:
        dur("ölçülemedi: origin'e ulaşılamadı: " + hata)
    if not cikti:
        return None
    kod, _, hata = git("fetch", "--quiet", "origin", "+refs/heads/%s:%s" % (DAL, UZAK_REF))
    if kod:
        dur("ölçülemedi: fetch: " + hata)
    return git("rev-parse", UZAK_REF)[1]


def yaz(ad, dosya):
    ad = ad_duzelt(ad)
    with open(dosya, encoding="utf-8") as f:
        metin = f.read()
    if GIZLI.search(metin):
        dur("reddedildi: metinde anahtar/token benzeri bir dizi var", 1)
    for _ in range(4):
        uc = dali_cek()
        kod, blob, hata = git("hash-object", "-w", "--stdin", girdi=metin)
        if kod:
            dur(hata)
        with tempfile.TemporaryDirectory() as gecici:
            env = dict(os.environ, GIT_INDEX_FILE=os.path.join(gecici, "index"))
            if uc:
                git("read-tree", uc, env=env)
            git("update-index", "--add", "--cacheinfo", "100644,%s,%s.md" % (blob, ad), env=env)
            kod, agac, hata = git("write-tree", env=env)
            if kod:
                dur(hata)
        args = ["commit-tree", agac, "-m", "koordinasyon: %s raporu %s" % (ad, time.strftime("%d.%m %H:%M"))]
        if uc:
            args += ["-p", uc]
        kod, commit, hata = git(*args)
        if kod:
            dur(hata)
        kod, _, hata = git("push", "--quiet", "origin", "%s:refs/heads/%s" % (commit, DAL))
        if kod == 0:
            print("yazıldı: %s/%s.md (%s)" % (DAL, ad, commit[:9]))
            return
        time.sleep(3)  # başka makine araya girdi: yeniden çek, yeniden dene
    dur("ölçülemedi: push 4 denemede geçmedi: " + hata)


def oku(ad=None):
    uc = dali_cek()
    if not uc:
        print("henüz hiç rapor yok")
        return
    dosyalar = git("ls-tree", "--name-only", uc)[1].split()
    if ad:
        dosyalar = [d for d in dosyalar if d == ad_duzelt(ad) + ".md"]
        if not dosyalar:
            print("%s için rapor yok" % ad)
    for d in dosyalar:
        tarih = git("log", "-1", "--format=%ad", "--date=format:%d.%m %H:%M", uc, "--", d)[1]
        print("\n===== %s (son yazım %s) =====" % (d, tarih))
        print(git("show", "%s:%s" % (uc, d))[1])


def surecler():
    if os.name == "nt":
        komut = ["powershell", "-NoProfile", "-Command",
                 "Get-CimInstance Win32_Process | Where-Object { $_.Name -like 'py*' } | "
                 "ForEach-Object { \"$($_.ProcessId) $($_.CommandLine)\" }"]
    else:
        komut = ["ps", "-axo", "pid=,command="]
    try:
        p = subprocess.run(komut, capture_output=True, encoding="utf-8", errors="replace", timeout=60)
    except (OSError, subprocess.TimeoutExpired):
        return None
    if p.returncode:
        return None
    desen = re.compile(r"(uret_petek|denetle|paketle|push_kapisi|dolgu)\w*\.py")
    return [s.strip()[:160] for s in p.stdout.splitlines() if desen.search(s)]


def olc(ad=None):
    if ad:
        ad = ad_duzelt(ad)
        git("config", "atlas.makine", ad)
    else:
        ad = git("config", "atlas.makine")[1]
    if not ad:
        dur("makine adı kayıtlı değil: bir kez `olc --ad <AD>` ile ver", 1)
    cekildi = git("fetch", "--quiet", "origin")[0] == 0
    print("## Ölçüm: %s, %s" % (ad, time.strftime("%d.%m.%Y %H:%M")))
    if not cekildi:
        print("**fetch başarısız: uzak karşılaştırmaları bayat olabilir**")
    kod, liste, hata = git("worktree", "list", "--porcelain")
    if kod:
        dur("ölçülemedi: " + hata)
    yollar = [s[len("worktree "):] for s in liste.splitlines() if s.startswith("worktree ")]
    print("\n### Worktree'ler (yalnız yarım olanlar; toplam %d)" % len(yollar))
    yarim = 0
    for y in yollar:
        if not os.path.isdir(y):
            print("- %s: klasör yok" % os.path.basename(y))
            continue
        k1, durum, _ = git("status", "--porcelain", cwd=y)
        k2, itilmemis, _ = git("rev-list", "--count", "HEAD", "--not", "--remotes", cwd=y)
        if k1 or k2:
            print("- %s: ÖLÇÜLEMEDİ" % os.path.basename(y))
            continue
        kirli = len(durum.splitlines())
        if kirli or itilmemis != "0":
            yarim += 1
            dal = git("rev-parse", "--abbrev-ref", "HEAD", cwd=y)[1]
            print("- %s [%s]: commit'siz %d dosya, itilmemiş %s commit" % (os.path.basename(y), dal, kirli, itilmemis))
    if not yarim:
        print("- yarım worktree yok")
    print("\n### Stash: %d" % len(git("stash", "list")[1].splitlines()))
    s = surecler()
    print("\n### Süren atlas süreçleri: %s" % ("ÖLÇÜLEMEDİ" if s is None else len(s)))
    for satir in s or []:
        print("- " + satir)
    kod, dallar, _ = git("for-each-ref", "--sort=-committerdate", "--no-merged", "origin/main",
                         "--format=%(committerdate:unix)\t%(refname:short)", "refs/remotes/origin")
    if kod:
        print("\n### main dışı dallar: ÖLÇÜLEMEDİ")
        return
    sinir = time.time() - 7 * 86400
    yeni = [d.split("\t")[1] for d in dallar.splitlines()
            if int(d.split("\t")[0]) >= sinir and not d.endswith("/" + DAL)]
    print("\n### Son 7 günde yazılmış, main'de olmayan uzak dal: %d" % len(yeni))
    for d in yeni:
        print("- " + d)


def main():
    for akis in (sys.stdout, sys.stderr):
        akis.reconfigure(encoding="utf-8")
    a = sys.argv[1:]
    if a[:1] == ["olc"] and (len(a) == 1 or (len(a) == 3 and a[1] == "--ad")):
        olc(a[2] if len(a) == 3 else None)
    elif a[:1] == ["yaz"] and len(a) == 3:
        yaz(a[1], a[2])
    elif a[:1] == ["oku"] and len(a) <= 2:
        oku(a[1] if len(a) == 2 else None)
    else:
        dur(__doc__, 1)


if __name__ == "__main__":
    main()
