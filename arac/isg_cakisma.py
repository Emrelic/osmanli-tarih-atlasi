# -*- coding: utf-8 -*-
"""Aynı yerleşim kaydında çakışan ya da çift yazılmış `isg:` dilimlerini sayar.

Vaka (30.12.2026, DENETIM-RUS-3112 §3.1): Hoy, Erdebil ve Tebriz'e yeni işgal
dilimi eklendi, eskisi silinmedi; harita eski günden boyuyordu.

    py arac/isg_cakisma.py [--kok <depo kökü>] [--tsv]
    py arac/isg_cakisma.py --sina      # aracın kendisini iki yönde sınar

Çıkış: 0 temiz · 1 bulgu var · 2 ölçülemedi. Dilim [f, t) sayılır: birinin bitişi
ötekinin başlangıcına eşitse çakışma değildir. Veriyi değiştirmez.
Türler: CIFT (f, t, d aynı) · AYNI (aynı işgalci) · FARKLI (iki ayrı işgalci) ·
TERS (t <= f) · ANAHTAR (kayıtta `isg:` iki kez; tarayıcı yalnız sonuncuyu okur).
"""
import argparse
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import girdi  # noqa: E402
import gun as _gun  # noqa: E402

SONSUZ = 10 ** 9


def _ciftleri_koru(ciftler):
    o = {}
    for k, v in ciftler:
        if k == "isg" and k in o:
            o["_isg_iki"] = True
        o[k] = v
    return o


class _Json:
    """girdi._cevir'in json'u: yinelenen `isg` anahtarı sessizce kaybolmasın."""
    @staticmethod
    def loads(m):
        return json.loads(m, object_pairs_hook=_ciftleri_koru)


def bul(y):
    """Bir kaydın bulguları: [(tür, dilim, dilim|None)]"""
    cikti = []
    if y.get("_isg_iki"):
        cikti.append(("ANAHTAR", {}, None))
    D = []
    for p in y.get("isg") or []:
        f = _gun.gun(p["f"])
        t = _gun.gun(p["t"]) if p.get("t") else SONSUZ
        if t <= f:
            cikti.append(("TERS", p, None))
        D.append((f, t, p))
    D.sort(key=lambda x: x[:2])
    for i, (f1, t1, a) in enumerate(D):
        for f2, t2, b in D[i + 1:]:
            if max(f1, f2) >= min(t1, t2):
                continue
            if a.get("d") != b.get("d"):
                tur = "FARKLI"
            else:
                tur = "CIFT" if (f1, t1) == (f2, t2) else "AYNI"
            cikti.append((tur, a, b))
    return cikti


def _yaz(p):
    return f"{p.get('d')} {p.get('f')}..{p.get('t', '')}" if p else "-"


def sina():
    def k(*d):
        return {"isg": [dict(zip("ftd", x)) for x in d]}
    a = ("1827-10-25", "1828-02-22", "rusya")
    vakalar = [
        (k(a), []),
        (k(a, ("1828-02-22", "1829-01-01", "rusya")), []),
        ({}, []),
        (k(a, a), ["CIFT"]),
        (k(a, ("1827-10-01", "1828-02-22", "rusya")), ["AYNI"]),
        (k(a, ("1828-01-01", "1828-03-01", "osmanli")), ["FARKLI"]),
        (k(("1828-01-01", "1828-01-01", "rusya")), ["TERS"]),
        (_Json.loads('{"isg":[],"isg":[]}'), ["ANAHTAR"]),
    ]
    bozuk = 0
    for y, beklenen in vakalar:
        cikan = [b[0] for b in bul(y)]
        if cikan != beklenen:
            bozuk += 1
            print(f"SINAMA BOZUK: {y} beklenen {beklenen}, çıkan {cikan}")
    print(f"sınama: {len(vakalar) - bozuk}/{len(vakalar)}")
    return 1 if bozuk else 0


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--kok")
    ap.add_argument("--tsv", action="store_true")
    ap.add_argument("--sina", action="store_true")
    a = ap.parse_args()
    if a.sina:
        return sina()
    if a.kok:
        girdi.DATA = os.path.join(os.path.abspath(a.kok), "data")
    girdi.json = _Json
    kayit = dilim = 0
    bulgu = []
    try:
        for ad in girdi.GIRDI_DOSYALARI:
            for y in girdi.oku_dosya(ad):
                kayit += 1
                dilim += len(y.get("isg") or [])
                bulgu += [(ad, y["ad"]) + b for b in bul(y)]
    except Exception as e:  # okunamayan dosya temiz sayılmaz
        print(f"ÖLÇÜLEMEDİ: {type(e).__name__}: {e}")
        return 2
    if not dilim:
        print("ÖLÇÜLEMEDİ: hiç isg dilimi okunamadı")
        return 2
    for ad, yer, tur, p, q in sorted(bulgu, key=lambda b: (b[2], b[0], b[1])):
        print(("\t" if a.tsv else " | ").join((tur, ad, yer, _yaz(p), _yaz(q))))
    say = {}
    for b in bulgu:
        say[b[2]] = say.get(b[2], 0) + 1
    print(f"{kayit} kayıt, {dilim} isg dilimi, {len(bulgu)} bulgu "
          f"({len({b[1] for b in bulgu})} yer) {say}")
    return 1 if bulgu else 0


if __name__ == "__main__":
    sys.exit(main())
