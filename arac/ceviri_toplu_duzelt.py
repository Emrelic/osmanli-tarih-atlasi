#!/usr/bin/env python3
"""Çeviri toplu düzeltme (kaynak özeti BOZULMAZ; kayıt kimliği ve alan aynı kalır).

  py arac/ceviri_toplu_duzelt.py kacis [--dil bg] [--yaz]
        metinde kalan GÖRSEL kaçış `\\"` (ters bölü + tırnak) → `"`   (Türkçe kaynakta da var:
        olaylar_ek15/ek21 `\\\\\\"`; çeviri bunu aynen kopyalamış). JS/JSON'u bozmaz, ekranda görünür.
  py arac/ceviri_toplu_duzelt.py sozluk --dil uk --dosya eslesme.json [--yaz]
        eslesme.json: [{"eski": "...", "yeni": "...", "tur": "olay"|"devlet"|"arayuz" (ops.), "id": "..." (ops.)}]
        Her kural, metnin içinde `eski` GEÇEN çeviri alanlarında `eski`yi `yeni` yapar; `id` verilirse yalnız o kayıt.
Varsayılan KURU: değişecek sayıyı ve örnekleri basar; `--yaz` dosyaları yeniden yazar
(arac/ceviri.py yaz_tur + dizin_yaz; özet [metin, ozet] çiftinin 2. elemanı aynen kalır).
"""
import argparse, json, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import ceviri as C


_LAT = r"[A-Za-zÀ-ɏ][A-Za-zÀ-ɏ'’\-]*"
SERI = re.compile(r"(?<![A-Za-zÀ-ɏ'’\-])" + _LAT + r"(?: " + _LAT + r"){2,}")


def diller():
    return sorted({re.match(r"ceviri_([a-z]+)_", f).group(1) for f in os.listdir(C.DATA)
                   if re.match(r"ceviri_[a-z]{2}_(olay|devlet|arayuz)", f)})


def degistir(kayit, tur, f):
    """f(id, metin) → yeni metin | None. Değişen sayısı + örnekler döner; kayıt YERİNDE güncellenir."""
    n, ornek = 0, []
    for id_, r in kayit.items():
        if tur == "olay":
            for a, v in r.items():
                y = f(id_, v[0])
                if y is not None and y != v[0]:
                    r[a] = [y, v[1]]; n += 1; ornek.append((id_, a, v[0][:70], y[:70]))
        else:
            y = f(id_, r[0])
            if y is not None and y != r[0]:
                kayit[id_] = [y, r[1]]; n += 1; ornek.append((id_, "-", r[0][:70], y[:70]))
    return n, ornek


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("kural", choices=["kacis", "sozluk"])
    ap.add_argument("--dil")
    ap.add_argument("--dosya")
    ap.add_argument("--yaz", action="store_true")
    a = ap.parse_args()
    kurallar = json.load(open(a.dosya, encoding="utf-8")) if a.kural == "sozluk" else []
    toplam = 0
    for d in ([a.dil] if a.dil else diller()):
        for t in C.TURLER:
            k = C.oku(d, t)
            if not k:
                continue

            # Hız: tüm kurallar "kelime" ise TEK birleşik regex (839 kural × 11 bin alan yavaştı)
            basit = [r for r in kurallar if r.get("kelime") and not r.get("onek") and not r.get("id")
                     and r.get("tur", t) == t]
            hepsi_basit = a.kural == "sozluk" and basit and len(basit) == len(kurallar)
            if hepsi_basit:
                sz = {r["eski"]: r["yeni"] for r in basit}
                kalip = re.compile(r"(?<![A-Za-zÀ-ɏ'’\-])(" + "|".join(
                    re.escape(x) for x in sorted(sz, key=len, reverse=True)) +
                    r")(?![A-Za-zÀ-ɏ\-]|['’][A-Za-zÀ-ɏ])")

            def f(id_, m):
                if hepsi_basit:
                    # Başlık/eser adı koruması: ≥3 ardışık Latin sözcükten oluşan dizi (ör. «TDV İslâm
                    # Ansiklopedisi», «Nizâm-ı Cedîd Risalesi») KARIŞIK yazıya girmesin: o dizi olduğu gibi kalır.
                    seri = [(x.start(), x.end()) for x in SERI.finditer(m)]
                    def _d(mm):
                        if any(b <= mm.start() < e for b, e in seri):
                            return mm.group(0)
                        return sz[mm.group(1)]
                    y = kalip.sub(_d, m)
                    return y if y != m else None
                if a.kural == "kacis":
                    return m.replace('\\"', '"') if '\\"' in m else None
                y = m
                for r in kurallar:
                    if r.get("tur", t) != t or r.get("id", id_) != id_:
                        continue
                    if r.get("onek") and not id_.startswith(r["onek"]):
                        continue
                    if r.get("kelime"):      # yalnız TAM sözcük (Latin harf komşusu yok)
                        y = re.sub(r"(?<![A-Za-zÀ-ɏ'’\-])" + re.escape(r["eski"]) + r"(?![A-Za-zÀ-ɏ\-]|['’][A-Za-zÀ-ɏ])", r["yeni"], y)
                    else:
                        y = y.replace(r["eski"], r["yeni"])
                return y if y != m else None
            n, ornek = degistir(k, t, f)
            if n:
                toplam += n
                print(d, t, n, ornek[:2])
                if a.yaz:
                    C.yaz_tur(d, t, k)
    if a.yaz and toplam:
        C.dizin_yaz()
    print("toplam", toplam, "(yazıldı)" if a.yaz else "(KURU)")


if __name__ == "__main__":
    main()
