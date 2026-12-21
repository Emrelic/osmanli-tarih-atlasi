# -*- coding: utf-8 -*-
"""Post-it gruplama önerisi (Emre 21 Aralık 2026; koordinasyon/POSTIT-YONETIMI.md) — MODELSİZ.

Açık notları (varsayılan: sahipsiz + sırası Emre'de olanlar; --hepsi: sahipliler dahil) şu özetle
kümeler: gün (yıl) + harita bölgesinin merkez koordinatı + sınır kutusu + alandaki devlet sahipleri +
sorun sınıfı (anahtar kelime). İKİ NOT AYNI GRUPTA SAYILIR, ancak hepsi doğruysa:
  · ikisinin de konumu var ve merkezleri ≤ --km (500) km,
  · sorun sınıfları aynı (sınır · boşluk · devlet · etiket · kronoloji · diger),
  · ortak alan sahibi (devlet id) VAR ya da yıl farkı ≤ --yil (25).
Bağlantılar geçişlidir (A~B, B~C ⇒ aynı grup). Konumsuz notlar (madde/öğe) yalnız sınıf + yıl (≤ --yil)
ile kümelenir ve ayrı işaretlenir. Bir kümede grup sahibi (`grup:<ad>` etiketi taşıyan, sahipli) not
varsa öneri PASLA'dır: sahipsiz notlar o grubun oturumuna verilir; yoksa YENİ grup önerilir.

Yalnız OKUR; GitHub'a hiçbir şey yazmaz. Öneri bağlayıcı değildir: dağıtıcı kısa model kararıyla onaylar.

    py arac/postit_grupla.py                  açık sahipsiz notlar → öneri tablosu
    py arac/postit_grupla.py --hepsi          sahipliler dahil (paslama hedefi görünsün)
    py arac/postit_grupla.py --json           makine okur
    py arac/postit_grupla.py --dosya x.json   canlı GitHub yerine kayıtlı issue listesi (sınama)

Çıkış: 0 ölçüldü · 2 ölçülemedi (ağ/GitHub).
"""
import argparse
import importlib.util
import json
import math
import os
import re
import sys

BURA = os.path.dirname(os.path.abspath(__file__))
_s = importlib.util.spec_from_file_location("atlas_not", os.path.join(BURA, "not.py"))
NOT = importlib.util.module_from_spec(_s)
_s.loader.exec_module(NOT)

# Sorun sınıfı: ilk eşleşen kazanır (sıra önemli). Metin küçük harf + Türkçe sadeleştirilmiş.
SINIFLAR = [
    ("bosluk", ["bosluk", "delik", "boyanmiyor", "boyanmamis", "sahipsiz", "bos kalmis", "bos "]),
    ("sinir", ["sinir", "hat ", "kiyi", "nehir", "sirt", "kesiyor", "tasiyor", "asiyor"]),
    ("etiket", ["etiket", "yazi", "isim", "ad ", "ismi", "cakis", "kutu"]),
    ("devlet", ["devlet", "var mi", "hayalet", "kunye", "bagli", "vasal", "himaye", "sahibi"]),
    ("kronoloji", ["kronoloji", "madde", "tarih", "gun", "olay", "senkron"]),
]


def sade(t):
    t = (t or "").lower()
    for k, v in (("ı", "i"), ("ş", "s"), ("ğ", "g"), ("ü", "u"), ("ö", "o"), ("ç", "c"), ("â", "a"),
                 ("î", "i"), ("û", "u"), ("i̇", "i")):
        t = t.replace(k, v)
    return t


def sinif(metin):
    m = sade(metin) + " "
    for ad, kelimeler in SINIFLAR:
        if any(k in m for k in kelimeler):
            return ad
    return "diger"


def km(a, b):
    """İki (boylam, enlem) arası büyük daire mesafesi, km."""
    la1, la2 = math.radians(a[1]), math.radians(b[1])
    dl = math.radians(b[0] - a[0])
    dp = la2 - la1
    h = math.sin(dp / 2) ** 2 + math.cos(la1) * math.cos(la2) * math.sin(dl / 2) ** 2
    return 12742 * math.asin(math.sqrt(h))


def halka_kutu(halka):
    xs = [p[0] for p in halka]
    ys = [p[1] for p in halka]
    return [min(xs), min(ys), max(xs), max(ys)]


def yil_of(gun):
    m = re.match(r"^\s*(-?\d{1,4})", gun or "")
    return int(m.group(1)) if m else None


def sahip_idleri(bag):
    """Bağlam JSON'undaki alan sahiplerinin devlet kimlikleri (biçim: [{id,ad,nokta}] ya da [id])."""
    cik = set()
    for x in (bag or {}).get("sahipler") or []:
        if isinstance(x, dict) and x.get("id"):
            cik.add(str(x["id"]))
        elif isinstance(x, str):
            cik.add(x)
    return cik


def ozet(issue):
    v, durum = NOT.coz(issue)
    v = v or {}
    rs = NOT.bolgeler(v)
    kutu, sahip, merkezler = None, set(), []
    for r in rs:
        b = halka_kutu(r["geo"])
        kutu = b if kutu is None else [min(kutu[0], b[0]), min(kutu[1], b[1]), max(kutu[2], b[2]), max(kutu[3], b[3])]
        merkezler.append(r.get("merkez") if isinstance(r.get("merkez"), list) and len(r["merkez"]) == 2
                         else [(b[0] + b[2]) / 2, (b[1] + b[3]) / 2])
        sahip |= sahip_idleri(r.get("baglam"))
    mz = None
    if merkezler:
        mz = [sum(m[0] for m in merkezler) / len(merkezler), sum(m[1] for m in merkezler) / len(merkezler)]
    govde = (issue.get("body") or "").split("<!--")[0]
    return {
        "no": issue["number"], "baslik": (issue.get("title") or "").strip(),
        "gun": v.get("gun"), "yil": yil_of(v.get("gun")),
        "merkez": mz, "kutu": kutu, "sahipler": sorted(sahip),
        "sinif": sinif((issue.get("title") or "") + " " + govde),
        "sahip_oturum": [s[len(NOT.OTURUM):] for s in NOT.sahip_etiketleri(issue)],
        "grup": [g[len(NOT.GRUP):] for g in NOT.grup_etiketleri(issue)],
        "hedef": NOT.hedef_yazi(v),
    }


def yakin(a, b, kmsiniri, yilsiniri):
    if a["sinif"] != b["sinif"]:
        return False
    ortak = bool(set(a["sahipler"]) & set(b["sahipler"]))
    ya, yb = a["yil"], b["yil"]
    yil_ok = ya is not None and yb is not None and abs(ya - yb) <= yilsiniri
    if a["merkez"] and b["merkez"]:
        return km(a["merkez"], b["merkez"]) <= kmsiniri and (ortak or yil_ok)
    if not a["merkez"] and not b["merkez"]:
        return yil_ok
    return False


def kumele(ozetler, kmsiniri=500.0, yilsiniri=25):
    ata = {o["no"]: o["no"] for o in ozetler}

    def bul(x):
        while ata[x] != x:
            ata[x] = ata[ata[x]]
            x = ata[x]
        return x

    for i, a in enumerate(ozetler):
        for b in ozetler[i + 1:]:
            if yakin(a, b, kmsiniri, yilsiniri):
                ata[bul(a["no"])] = bul(b["no"])
    gruplar = {}
    for o in ozetler:
        gruplar.setdefault(bul(o["no"]), []).append(o)
    return sorted((sorted(g, key=lambda o: o["no"]) for g in gruplar.values()),
                  key=lambda g: (-len(g), g[0]["no"]))


def oneri(g):
    """Kümeye karar önerisi: PASLA (sahipli grup var) · YENİ-GRUP (≥2 sahipsiz) · TEK."""
    sahipli = [o for o in g if o["sahip_oturum"]]
    sahipsiz = [o for o in g if not o["sahip_oturum"]]
    gruplu = [o for o in sahipli if o["grup"]]
    if gruplu and sahipsiz:
        o = gruplu[0]
        return {"tur": "PASLA", "grup": o["grup"][0], "oturum": o["sahip_oturum"][0],
                "notlar": [x["no"] for x in sahipsiz]}
    if sahipli and sahipsiz:                      # grupsuz tek sahibe pasla: önce o not gruba çevrilmeli
        o = sahipli[0]
        return {"tur": "PASLA-GRUPSUZ", "oturum": o["sahip_oturum"][0], "notlar": [x["no"] for x in sahipsiz],
                "uyari": "sahip notu #%d grupsuz: sahip önce `al %d --grup <ad>` koşmalı" % (o["no"], o["no"])}
    if len(sahipsiz) >= 2:
        return {"tur": "YENI-GRUP", "notlar": [x["no"] for x in sahipsiz]}
    return {"tur": "TEK", "notlar": [x["no"] for x in sahipsiz]}


def adaylar(issues, hepsi):
    cik = []
    for i in issues:
        if i.get("state", "open") != "open":
            continue
        if not hepsi:
            et = NOT.etiketler(i)
            if NOT.sahip_etiketleri(i) or "not:karar-bekliyor" in et or NOT.son_yazan(i) == "claude":
                continue
        cik.append(i)
    return cik


def main():
    try:
        sys.stdout.reconfigure(encoding="utf-8")
    except Exception:
        pass
    p = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    p.add_argument("--hepsi", action="store_true", help="sahipli notlar da girsin (paslama hedefi)")
    p.add_argument("--km", type=float, default=500.0)
    p.add_argument("--yil", type=int, default=25)
    p.add_argument("--json", action="store_true")
    p.add_argument("--dosya", help="kayıtlı issue listesi (JSON); verilmezse GitHub okunur")
    a = p.parse_args()
    try:
        if a.dosya:
            with open(a.dosya, encoding="utf-8") as f:
                issues = json.load(f)
        else:
            issues = NOT.notlar()
    except (NOT.Olculemedi, RuntimeError, OSError, ValueError) as e:
        print("ÖLÇÜLEMEDİ: %s" % e, file=sys.stderr)
        return 2
    ozetler = [ozet(i) for i in adaylar(issues, a.hepsi)]
    kumeler = kumele(ozetler, a.km, a.yil)
    if a.json:
        print(json.dumps([{"notlar": [o["no"] for o in g], "sinif": g[0]["sinif"],
                           "oneri": oneri(g), "ozet": g} for g in kumeler], ensure_ascii=False, indent=1))
        return 0
    for k, g in enumerate(kumeler, 1):
        on = oneri(g)
        ek = ""
        if on["tur"] == "PASLA":
            ek = " → grup:%s (oturum:%s) notlar %s" % (on["grup"], on["oturum"], ",".join("#%d" % n for n in on["notlar"]))
        elif on["tur"] == "PASLA-GRUPSUZ":
            ek = " → oturum:%s · %s" % (on["oturum"], on["uyari"])
        print("== K%d %s · sınıf:%s · %d not%s" % (k, on["tur"], g[0]["sinif"], len(g), ek))
        for o in g:
            yer = ("%.2fK %.2fD" % (o["merkez"][1], o["merkez"][0])) if o["merkez"] else "konumsuz"
            kt = " kutu[%.1f,%.1f,%.1f,%.1f]" % tuple(o["kutu"]) if o["kutu"] else ""
            print("  #%-4d %-10s %s%s · sahipler: %s%s · %s" % (
                o["no"], o["gun"] or "?", yer, kt, ",".join(o["sahipler"][:6]) or "-",
                (" · sahip:oturum:" + ",".join(o["sahip_oturum"])) if o["sahip_oturum"] else "",
                o["baslik"][:60]))
    print("— %d not, %d küme (%d çok notlu)" % (len(ozetler), len(kumeler), sum(1 for g in kumeler if len(g) > 1)))
    return 0


if __name__ == "__main__":
    sys.exit(main())
