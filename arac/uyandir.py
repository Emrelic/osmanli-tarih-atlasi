#!/usr/bin/env python3
"""Seçilen bilgisayarlarda Claude koordinatör oturumunu uzaktan açar (Tailscale + SSH).

  uyandir.py durum                      Tailscale cihazları ve kayıtlı makinelere erişim
  uyandir.py kaydet AD kullanici@host   makineyi kaydet (~/.atlas-makineler.json, depoya girmez)
  uyandir.py uyandir AD [AD ...] [--proje atlas] [--kuru]
                                        yalnız adı verilen makinelerde koordinatör aç (`hepsi` de olur)

Uzakta tek bir komut çalışır: kurulumda kaydedilen `Koordinator-<proje>` zamanlanmış görevini
başlatmak. O görev Remote Control açık bir `claude` oturumu açıp `/devir makine <AD>` yazar.
Kapalı bilgisayarı açmaz; kullanıcı oturumu açık değilse görev çalışmaz. "tetiklendi" oturum
çevrimiçi demek DEĞİLDİR: ListAgents ile bak. Çıkış: 0 tamam · 1 başarısız var · 2 ölçülemedi.
"""
import json
import os
import re
import shutil
import socket
import subprocess
import sys

KAYIT = os.path.join(os.path.expanduser("~"), ".atlas-makineler.json")
ADLAR = ("KASA", "HAVVA", "UMIT", "EMRELIC", "LAB")


def dur(mesaj, kod=2):
    print(mesaj, file=sys.stderr)
    sys.exit(kod)


def calistir(komut, sure=30):
    try:
        p = subprocess.run(komut, capture_output=True, encoding="utf-8", errors="replace", timeout=sure)
    except (OSError, subprocess.TimeoutExpired) as e:
        return 255, "", str(e)
    return p.returncode, p.stdout.strip(), p.stderr.strip()


def tailscale():
    yol = shutil.which("tailscale") or "/Applications/Tailscale.app/Contents/MacOS/Tailscale"
    if not os.path.exists(yol):
        dur("ölçülemedi: Tailscale bulunamadı")
    kod, cikti, hata = calistir([yol, "status", "--json"])
    try:
        veri = json.loads(cikti)
    except ValueError:
        dur("ölçülemedi: tailscale status: " + (hata or cikti))
    if veri.get("BackendState") != "Running":
        dur("ölçülemedi: Tailscale bu bilgisayarda kapalı (durum: %s). Menü çubuğundan aç." % veri.get("BackendState"))
    return list((veri.get("Peer") or {}).values())


def kayitlar():
    try:
        with open(KAYIT, encoding="utf-8") as f:
            return json.load(f)
    except FileNotFoundError:
        return {}


def ssh_acik(hedef):
    try:
        socket.create_connection((hedef.split("@")[-1], 22), timeout=4).close()
        return True
    except OSError:
        return False


def durum():
    print("Tailscale cihazları:")
    for c in tailscale():
        print("  %-20s %-8s %s" % (c.get("HostName"), "açık" if c.get("Online") else "kapalı",
                                   " ".join(c.get("TailscaleIPs") or [])[:15]))
    k = kayitlar()
    print("\nKayıtlı makineler:")
    for ad in ADLAR:
        if ad in k:
            print("  %-8s %-30s SSH %s" % (ad, k[ad], "açık" if ssh_acik(k[ad]) else "ULAŞILAMADI"))
        else:
            print("  %-8s kayıtlı değil" % ad)


def kaydet(ad, hedef):
    ad = ad.upper()
    if ad not in ADLAR or "@" not in hedef or hedef.startswith("-"):
        dur("kullanım: kaydet <%s> kullanici@host" % "|".join(ADLAR), 1)
    k = kayitlar()
    k[ad] = hedef
    with open(KAYIT, "w", encoding="utf-8") as f:
        json.dump(k, f, ensure_ascii=False, indent=2)
    print("kaydedildi: %s -> %s" % (ad, hedef))


def gorev_klasoru(hedef, gorev):
    """Uzaktaki görevin oturumu hangi klasörde açtığını okur (yanlış klasör sessiz kalmasın)."""
    kod, cikti, _ = calistir(["ssh", "-o", "BatchMode=yes", "-o", "ConnectTimeout=8", hedef,
                              'schtasks /query /tn "%s" /xml' % gorev])
    bulunan = re.search(r'-Depo\s+(?:"|&quot;)(.+?)(?:"|&quot;)', cikti) if kod == 0 else None
    return bulunan.group(1) if bulunan else "ölçülemedi"


def uyandir(adlar, kuru, proje):
    k = kayitlar()
    if not re.fullmatch(r"[A-Za-z0-9_-]+", proje):
        dur("geçersiz proje adı", 1)
    adlar = [a.upper() for a in adlar]
    if adlar == ["HEPSI"]:
        adlar = sorted(k)
    if not adlar:
        dur("hangi makineler? adlarını ver ya da `hepsi` (kayıt yoksa önce `kaydet`)", 1)
    gorev = "Koordinator-" + proje
    tailscale()
    hata_var = False
    for ad in adlar:
        if ad not in k:
            print("%-8s kayıtlı değil" % ad)
            hata_var = True
            continue
        komut = ["ssh", "-o", "BatchMode=yes", "-o", "ConnectTimeout=8",
                 "-o", "StrictHostKeyChecking=accept-new", k[ad], 'schtasks /run /tn "%s"' % gorev]
        if kuru:
            print("%-8s kuru: %s" % (ad, " ".join(komut)))
            continue
        if not ssh_acik(k[ad]):
            print("%-8s ulaşılamadı (kapalı, uykuda ya da SSH sunucusu yok)" % ad)
            hata_var = True
            continue
        kod, cikti, hata = calistir(komut)
        if kod == 0:
            print("%-8s %s görevi tetiklendi -> klasör: %s" % (ad, gorev, gorev_klasoru(k[ad], gorev)))
        else:
            son = (hata or cikti).splitlines()
            print("%-8s BAŞARISIZ (%d): %s" % (ad, kod, son[-1] if son else "çıktı yok"))
            if "Permission denied (publickey" in hata:
                print("         SSH anahtarı bu Mac'te yüklü olmayabilir; Emre çalıştırsın: "
                      "ssh-add --apple-use-keychain ~/.ssh/id_ed25519")
            hata_var = True
    sys.exit(1 if hata_var else 0)


def main():
    for akis in (sys.stdout, sys.stderr):
        akis.reconfigure(encoding="utf-8")
    a = sys.argv[1:]
    if a == ["durum"]:
        durum()
    elif a[:1] == ["kaydet"] and len(a) == 3:
        kaydet(a[1], a[2])
    elif a[:1] == ["uyandir"]:
        kalan = [x for x in a[1:] if x != "--kuru"]
        proje = "atlas"
        if "--proje" in kalan:
            i = kalan.index("--proje")
            if i + 1 >= len(kalan):
                dur(__doc__, 1)
            proje = kalan[i + 1]
            del kalan[i:i + 2]
        uyandir(kalan, "--kuru" in a, proje)
    else:
        dur(__doc__, 1)


if __name__ == "__main__":
    main()
