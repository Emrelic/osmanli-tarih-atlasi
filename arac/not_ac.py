# -*- coding: utf-8 -*-
"""HARİTA GEZİSİ — makineden yeni post-it açar (Emre, 27 Aralık 2026: "bilgisayarlar haritayı
gezsin, gördükleri hataları post-it olarak yazsın").

    py arac/not_ac.py --kim HAVVA --gun 1914-01-01 --enlem 41.0 --boylam 22.5 --yaricap 80
                      --dosya <metin.txt> [--zoom 6] [--kuru] [--yine]

Metin dosyasının İLK satırı kısa başlıktır (yer + sorun). Sonrası: ne görünüyor, ne olmalı, kaynak.
Site notla aynı gövdeyi okur (`<!-- atlas-not v1`): not haritada yerinde ve tarihinde görünür.
Emre'nin ağzından yazılmaz: başlık ve gövde "🤖 <MAKİNE> gezi" taşır, etiket `gezi`.

MÜKERRER KAPISI: aynı yerde (merkez < yarıçap toplamı, en az 60 km) ve ±15 yıl içinde açık not varsa AÇMAZ,
çıkış 3 verir ve benzer notları basar; gerçekten ayrı sorunsa `--yine`.
Çıkış: 0 açıldı (ya da --kuru) · 1 hata / GitHub reddetti · 2 ölçülemedi (ağ, token yok) · 3 benzer not var.
"""
import argparse
import importlib
import json
import math
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
N = importlib.import_module("not")  # "not" anahtar sözcük: olağan import satırı yazılamaz

AYLAR = ("Ocak Şubat Mart Nisan Mayıs Haziran Temmuz Ağustos Eylül Ekim Kasım Aralık").split()
# Emre 30.12.2026: "en çok postit açma tavanı yapmayalım ne kadar görürse o kadar açsın".
# Aşağıdaki sayı ve hız frenleri True iken uygulanmaz; mükerrer taraması ve kanıt şartı sürer.
TAVAN_YOK = True
TOPLAM_UST = 50   # FREN (Emre 27.12: "ortalık boğulmasın"): çözüm bekleyen bütün notlar; aşılınca kimse yeni gezi notu açmaz
# RİTİM (Emre, 28.12.2026: "tıkanmayacakları, boğulmayacakları, belli bir ritimde çalışabilecekleri sayıda post-it"):
# {makine: aynı anda çözüm bekleyen en çok yeni not}. Kendi notunu çözdükçe yer açılır; öteki makinelerin kuyruğu onu durdurmaz.
# Yalnız RITIM_BAS'tan beri açılan notlar sayılır (eski birikim makineyi kilitlemesin). Üst emniyet: 24 saatte en çok GUN_UST not.
# LAB yalnız açar, çözen: not.py COZEN. Listede olmayan makine (MAC) eski frenlere tabidir.
RITIM = {"HAVVA": 6, "KASA": 5, "EMRELIC": 5, "LAB": 4, "UMIT": 3}
RITIM_BAS = "2026-12-27T21:00:00Z"
GUN_UST = 20
GEZI_UST = 20   # makine başına en çok açık gezi notu: kuyruk çözülemeyecek kadar şişmesin


def km(a, b):
    """[boylam, enlem] çiftleri arası büyük daire uzaklığı."""
    x1, y1, x2, y2 = map(math.radians, (a[0], a[1], b[0], b[1]))
    h = math.sin((y2 - y1) / 2) ** 2 + math.cos(y1) * math.cos(y2) * math.sin((x2 - x1) / 2) ** 2
    return 12742 * math.asin(min(1, math.sqrt(h)))


def daire(boylam, enlem, r):
    """Kapalı olmayan 24 köşeli halka — sitenin `kalem` şekliyle aynı biçim."""
    cik = []
    for i in range(24):
        t = 2 * math.pi * i / 24
        en = enlem + r / 111.2 * math.sin(t)
        bo = boylam + r / (111.2 * max(0.1, math.cos(math.radians(enlem)))) * math.cos(t)
        cik.append([round(bo, 4), round(en, 4)])
    return cik


def coz(issue):
    m = re.search(r"<!--\s*atlas-not v1\s*([\s\S]*?)\s*-->", issue.get("body") or "")
    try:
        return json.loads(m.group(1)) if m else None
    except ValueError:
        return None


def halkalar(v):
    h = (v or {}).get("hedef") or {}
    if h.get("tur") != "harita":
        return []
    return [b.get("geo") for b in (h.get("bolgeler") or [h]) if b.get("geo")]


def benzer(acik, gun, merkez, r):
    cik = []
    for i in acik:
        v = coz(i)
        if not v or abs(int(str(v.get("gun", "0"))[:4] or 0) - int(gun[:4])) > 15:
            continue
        for g in halkalar(v):
            if not isinstance(g[0], list):   # tek nokta [boylam, enlem]
                g = [g]
            xs, ys = [p[0] for p in g], [p[1] for p in g]
            o = [(min(xs) + max(xs)) / 2, (min(ys) + max(ys)) / 2]
            rr = max(km(o, p) for p in g)
            if km(o, merkez) < max(60, r + rr):
                cik.append((i["number"], i["title"], round(km(o, merkez))))
                break
    return cik


HIZ_SAAT, HIZ_PAY = 2, 3   # açma hızı = çözme hızı: son 2 saatte açılan gezi notu < biten not + 3


def hiz(acik, simdi=None):
    """(açılan, biten): son HIZ_SAAT saatte açılan gezi notları; biten = arşive giden + 'bitti' ya da mutabık olup yalnız koşuyu bekleyen (Emre, 28.12.2026: "Evet, say")."""
    import datetime
    simdi = simdi or datetime.datetime.now(datetime.timezone.utc)
    esik = (simdi - datetime.timedelta(hours=HIZ_SAAT)).strftime("%Y-%m-%dT%H:%M:%SZ")
    kapali = N.gh("/issues?labels=%s&state=closed&since=%s&per_page=100" % (N.ETIKET, esik)) or []
    gezi = lambda i: any(e.startswith("gezi:") for e in N.etiketler(i))
    acilan = sum(1 for i in acik + kapali if gezi(i) and i.get("created_at", "") >= esik)
    biten = sum(1 for i in kapali if (i.get("closed_at") or "") >= esik)
    biten += sum(1 for i in acik if N.kimde(i) in ("bitti", "kosu") and (i.get("updated_at") or "") >= esik)
    return acilan, biten


def ritim(kim, acik, simdi=None):
    """Makine şimdi not açamıyorsa sebebi, açabiliyorsa None."""
    import datetime
    simdi = simdi or datetime.datetime.now(datetime.timezone.utc)
    dun = (simdi - datetime.timedelta(hours=24)).strftime("%Y-%m-%dT%H:%M:%SZ")
    et = "gezi:" + kim.lower()
    kendi = lambda i: et in N.etiketler(i)
    ne_zaman = lambda i: i.get("created_at") or ""
    bekleyen = sum(1 for i in acik if kendi(i) and ne_zaman(i) >= RITIM_BAS and N.kimde(i) in ("claude", "antigravity", "kaynak"))
    if bekleyen >= RITIM[kim]:
        return "RİTİM: %s için %d yeni not çözüm bekliyor (üst sınır %d). Önce onlar çözülsün; bu arada kaynak oku, aday biriktir." % (kim, bekleyen, RITIM[kim])
    kapali = N.gh("/issues?labels=%s&state=closed&since=%s&per_page=100" % (N.ETIKET, dun)) or []
    gun = sum(1 for i in acik + kapali if kendi(i) and ne_zaman(i) >= max(dun, RITIM_BAS))
    if gun >= GUN_UST:
        return "RİTİM: %s son 24 saatte %d not açtı (üst sınır %d)." % (kim, gun, GUN_UST)
    return None


def main():
    p = argparse.ArgumentParser(description="Harita gezisi: yeni post-it aç")
    p.add_argument("--kim", required=True, help="makine adı: KASA HAVVA UMIT EMRELIC LAB MAC")
    p.add_argument("--gun", required=True, help="haritadaki gün, YYYY-AA-GG")
    p.add_argument("--enlem", type=float, required=True)
    p.add_argument("--boylam", type=float, required=True)
    p.add_argument("--yaricap", type=float, default=80, help="km")
    p.add_argument("--zoom", type=float, default=6)
    p.add_argument("--dosya", required=True)
    p.add_argument("--kuru", action="store_true")
    p.add_argument("--yine", action="store_true")
    a = p.parse_args()
    if not re.fullmatch(r"\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])", a.gun):
        p.error("--gun YYYY-AA-GG olmalı")
    if not (-90 <= a.enlem <= 90 and -180 <= a.boylam <= 180 and 0 < a.yaricap <= 2000):
        p.error("enlem/boylam/yarıçap aralık dışı")
    with open(a.dosya, encoding="utf-8-sig") as f:
        metin = f.read().strip()
    if not metin:
        p.error("metin boş")
    acik = N.notlar()
    etiket = "gezi:" + a.kim.lower()
    if TAVAN_YOK:
        pass
    elif a.kim.upper() in RITIM:
        sebep = ritim(a.kim.upper(), acik)
        if sebep:
            print(sebep)
            return 1
    else:
        acilan, biten = hiz(acik)
        if acilan >= biten + HIZ_PAY:
            print("HIZ FRENİ: son %d saatte %d gezi notu açıldı, %d not bitti. Not açılmadı: bulguyu biriktir, geziye devam et; "
                  "çözüldükçe yer açılır." % (HIZ_SAAT, acilan, biten))
            return 1
        bekleyen = sum(1 for i in acik if N.kimde(i) in ("claude", "antigravity"))
        if a.kim.upper() != "MAC" and bekleyen >= TOPLAM_UST:
            print("KUYRUK DOLU: %d not çözüm bekliyor (üst sınır %d). Not açılmadı: sorunu raporunda biriktir, çözme işine yardım et." % (bekleyen, TOPLAM_UST))
            return 1
        # Biten ve Emre'yi bekleyen not sınıra sayılmaz: çözüldükçe makine geziye devam eder.
        say = sum(1 for i in acik if etiket in N.etiketler(i) and N.kimde(i) in ("claude", "antigravity"))
        if say >= GEZI_UST:
            print("%s için çözülmeyi bekleyen %d gezi notu var (üst sınır %d): yeni not açılmadı, önce onlar çözülsün." % (a.kim, say, GEZI_UST))
            return 1
    b = benzer(acik, a.gun, [a.boylam, a.enlem], a.yaricap)
    if b and not a.yine:
        print("BENZER AÇIK NOT VAR, açılmadı (ayrı sorunsa --yine):")
        for no, ad, d in b:
            print("  #%d · %d km · %s" % (no, d, ad))
        return 3
    y, ay, g = a.gun.split("-")
    yazi = "%d %s %d" % (int(g), AYLAR[int(ay) - 1], int(y))
    yazan = "🤖 %s gezi" % a.kim
    v = {"metin": yazan + ": " + metin, "surum": 1, "gun": a.gun, "gun_yazi": yazi, "yazan": yazan,
         "hedef": {"tur": "harita", "sekil": "kalem", "geo": daire(a.boylam, a.enlem, a.yaricap)},
         "kamera": {"zoom": a.zoom, "merkez": [a.boylam, a.enlem]}, "site_surumu": "gezi", "katmanlar": []}
    ham = json.dumps(v, ensure_ascii=False).replace("--", "-\\u002d")
    govde = "\n".join([
        "**Not (" + yazan + "):**", "", metin, "", "---",
        "**Bağlam** — `arac/not_ac.py` yazdı (Emre'nin notu değildir)", "",
        "- **Tarih:** %s (%s)" % (a.gun, yazi),
        "- **Hedef:** harita bölgesi · merkez %gK %gD · yarıçap %g km" % (a.enlem, a.boylam, a.yaricap),
        "", "<!-- atlas-not v1", ham, "-->"])
    ilk = metin.split("\n")[0]
    baslik = "[%s] %s: %s" % (a.gun, yazan, ilk if len(ilk) <= 80 else ilk[:78] + "…")
    if a.kuru:
        print(baslik + "\n" + govde)
        return 0
    i = N.gh("/issues", "POST", {"title": baslik, "body": govde,
                                 "labels": [N.ETIKET, "not:acik", etiket]}, yazma=True)
    print("#%d açıldı · %s" % (i["number"], i["html_url"]))
    return 0


if __name__ == "__main__":
    for akis in (sys.stdout, sys.stderr):
        try:
            akis.reconfigure(encoding="utf-8")
        except AttributeError:
            pass
    try:
        sys.exit(main())
    except N.Olculemedi as e:
        print("ÖLÇÜLEMEDİ:", e)
        sys.exit(2)
    except RuntimeError as e:
        print("HATA:", e)
        sys.exit(1)
