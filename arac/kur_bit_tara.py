#!/usr/bin/env python3
"""kur:/bit: ile çelişen sahiplik dilimlerini bulur (SALT OKUR).

Motor, `kur:` öncesinde ve `bit:` sonrasında yerleşimi sahneden indirir, peteğini komşuya devreder.
O aralığa yazılan s/d/v/isg dilimi haritada kendi rengini basmaz: düzeltme etkisiz kalır.

Bilinçli istisnalar (sayılır, çelişki değildir):
  - `__BOSLUK__` dilimi (sahiplik iddiası yok)
  - `bit:` sonrası: kayıtta «BIT-VEKIL», «MOTOR ZINCIRI» ya da «bit: sonrası dönemler GÖRÜNMEZ» beyanı
  - `kur:` öncesi: `devir_beyani` dolu (denetle.py Değişmez 5a ile aynı alan)

Kullanım: py arac/kur_bit_tara.py [--hepsi] [--sina]
Çıkış: 0 çelişki yok · 1 çelişki var ya da sınama tutmadı · 2 veri okunamadı
"""
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

KATMANLAR = ("s", "d", "v", "isg")
BIT_BEYANI = ("BIT-VEKIL", "MOTOR ZINCIRI", "bit: sonrası dönemler GÖRÜNMEZ")


def gun(metin):
    """'-0329-01-01' ve '1453-05-29' için sıralanabilir sayı; eksik ay/gün 1 sayılır."""
    m = re.match(r"^(-?)(\d+)(?:-(\d\d))?(?:-(\d\d))?$", str(metin))
    if not m:
        raise ValueError(f"tarih okunamadı: {metin!r}")
    yil = int(m.group(2)) * (-1 if m.group(1) else 1)
    return yil * 372 + (int(m.group(3) or 1) - 1) * 31 + int(m.group(4) or 1) - 1


def tara(yerler):
    """(celiskiler, bilincliler) — satır: (yer, kur, bit, katman, baş, son, sahip, tür)."""
    celiski, bilincli = [], []
    for y in yerler:
        kur, bit = y.get("kur"), y.get("bit")
        if not kur and not bit:
            continue
        metin = " ".join(str(y.get(a) or "") for a in ("not", "neden", "kaynak", "ic_not"))
        bit_beyan = any(b in metin for b in BIT_BEYANI)
        kur_beyan = isinstance(y.get("devir_beyani"), str) and bool(y["devir_beyani"].strip())
        for kat in KATMANLAR:
            for p in y.get(kat) or []:
                f, t = p.get("f"), p.get("t")
                if not f:
                    continue
                sahip = p.get("d") or {"d": "osmanli", "v": "vasal"}.get(kat, "")
                bosluk = sahip == "__BOSLUK__"
                if kur and gun(f) < gun(kur):
                    son = t if t and gun(t) < gun(kur) else kur
                    (bilincli if bosluk or kur_beyan else celiski).append(
                        (y["ad"], kur, bit or "", kat, f, son, sahip, "kur öncesi"))
                if bit and (not t or gun(t) > gun(bit)):
                    bas = f if gun(f) > gun(bit) else bit
                    (bilincli if bosluk or bit_beyan else celiski).append(
                        (y["ad"], kur or "", bit, kat, bas, t or "", sahip, "bit sonrası"))
    return celiski, bilincli


def sina():
    """İki yön: bozuk kayıt yakalanmalı, temiz ve beyanlı kayıt geçmeli."""
    def s(*d):
        return [{"f": f, "t": t, "d": k} for f, t, k in d]
    durumlar = [
        ("kur öncesi", {"kur": "1400-01-01", "s": s(("1300-01-01", "1500-01-01", "a"))}, 1, 0),
        ("bit sonrası", {"bit": "1400-01-01", "s": s(("1300-01-01", "1500-01-01", "a"))}, 1, 0),
        ("bit sonrası işgal", {"bit": "1400-01-01", "isg": s(("1450-01-01", "1460-01-01", "a"))}, 1, 0),
        ("bit sonrası d:", {"bit": "1400-01-01", "d": [{"f": "1390-01-01", "t": "1410-01-01"}]}, 1, 0),
        ("MÖ bit", {"bit": "-0026-01-01", "s": s(("-0300-01-01", "0395-01-17", "a"))}, 1, 0),
        ("tam uç eşit", {"kur": "1300-01-01", "bit": "1500-01-01", "s": s(("1300-01-01", "1500-01-01", "a"))}, 0, 0),
        ("MÖ temiz", {"kur": "-0329-01-01", "bit": "-0026-01-01", "s": s(("-0329-01-01", "-0026-01-01", "a"))}, 0, 0),
        ("kur/bit yok", {"s": s(("1281-01-01", "2000-12-31", "a"))}, 0, 0),
        ("bit beyanlı", {"bit": "1400-01-01", "not": "BIT-VEKIL: x", "s": s(("1300-01-01", "1500-01-01", "a"))}, 0, 1),
        ("kur beyanlı", {"kur": "1400-01-01", "devir_beyani": "x", "s": s(("1300-01-01", "1500-01-01", "a"))}, 0, 1),
        ("bit beyanı kur'u örtmez", {"kur": "1400-01-01", "not": "BIT-VEKIL", "s": s(("1300-01-01", "1500-01-01", "a"))}, 1, 0),
        ("boşluk", {"bit": "1400-01-01", "s": s(("1400-01-01", "1500-01-01", "__BOSLUK__"))}, 0, 1),
    ]
    hata = 0
    for ad, kayit, c, b in durumlar:
        x, z = tara([{"ad": ad, **kayit}])
        iyi = (len(x), len(z)) == (c, b)
        hata += not iyi
        print(f"  {'ok  ' if iyi else 'HATA'} {ad}: çelişki {len(x)}/{c} · bilinçli {len(z)}/{b}")
    print(f"sınama: {len(durumlar) - hata}/{len(durumlar)}")
    return 1 if hata else 0


def main(arg):
    if "--sina" in arg:
        return sina()
    try:
        import girdi
        celiski, bilincli = tara(girdi.yukle(sessiz=True))
    except Exception as e:  # ölçülemedi, temiz değildir
        print(f"ÖLÇÜLEMEDİ: {e}")
        return 2
    print("yer\tkur\tbit\tkatman\tbaş\tson\tsahip\ttür")
    for r in sorted(celiski) + (sorted(bilincli) if "--hepsi" in arg else []):
        print("\t".join(r))
    print(f"çelişki: {len(celiski)} dilim, {len({r[0] for r in celiski})} yer · "
          f"bilinçli: {len(bilincli)} dilim, {len({r[0] for r in bilincli})} yer")
    return 1 if celiski else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
