# -*- coding: utf-8 -*-
"""KRON-CAPRAZ-2212 · adım 0 — MODELSİZ MEKANİK EŞLEME (SALT OKUR).

Dilim satırının günü (`t`) ve başlığı (`b`), ana kronolojide (index.html'in yüklediği data/olaylar*.js,
data/kronoloji*.js ve künye kronolojileri) GÜVENLİ/İKİNCİL kaynaklı bir maddeyle eşleşiyorsa o madde teyitlidir.
Eşleşme ölçütü: aynı gün (YYYY-MM-DD) + başlık kelime örtüşmesi (Jaccard >= --esik) ya da özel ad örtüşmesi.
Çıktı: aday tablosu (insan gözü son karar verir; betik "teyit" yazmaz, aday çıkarır).
Kullanım: py arac/kron_capraz_esle.py denetim/KRON-CAPRAZ-2212/dilim-E.tsv > aday.tsv
"""
import csv
import os
import re
import sys
import unicodedata

KOK = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
sys.path.insert(0, os.path.join(KOK, "arac"))
import kaynak_guven as KG  # noqa: E402


def norm(s):
    s = unicodedata.normalize("NFKD", (s or "").replace("İ", "i").replace("I", "ı").lower())
    s = "".join(c for c in s if not unicodedata.combining(c))
    return re.sub(r"[^a-z0-9ı ]+", " ", s)


def kelimeler(s):
    return {w for w in norm(s).split() if len(w) > 3}


def main():
    yol = sys.argv[1]
    esik = float(sys.argv[2]) if len(sys.argv) > 2 else 0.25
    T, _ = KG.tablo_oku()
    S = KG.Siniflayici(T)
    dosyalar, F, KK, KU = KG.evren_yukle()
    guvenli = {}
    for x in F + KK:
        d = S.damgala(x["kaynak"], x["t"])
        if d["damga"] in ("guvenli", "ikincil"):
            iso = S.tarih_iso(x["t"])
            if iso:
                guvenli.setdefault(iso, []).append((x, d["damga"]))
    sat = list(csv.DictReader(open(yol, encoding="utf-8"), delimiter="\t"))
    sec = set(a.strip() for a in os.environ.get("SEC", "").split(",") if a.strip())
    if sec:
        # SONUÇ MODU: seçilen anahtarlar için teyit_uygula.py sütunlarında satır üret
        print("anahtar\tdosya\tt\tb\thukum\tyeni_kaynak\tkaynak_kodu\tkaynak_tarihi\tnot")
        for r in sat:
            if r["anahtar"] not in sec:
                continue
            iso = S.tarih_iso(r["t"])
            kb = kelimeler(r["b"])
            en = None
            for x, dm in guvenli.get(iso, []):
                xb = kelimeler(x["b"])
                sk = len(kb & xb) / len(kb | xb) if kb and xb else 0
                if en is None or sk > en[0]:
                    en = (sk, x, dm)
            x = en[1]
            d = S.damgala(x["kaynak"], x["t"])
            kod = ",".join(sorted({c for p in d["parcalar"] for c in p[2]})) or d["damga"]
            yk = ("Ana kronolojide aynı gün ve olay: %s [%s], kaynak: %s" % (x["anahtar"], x["dosya"], str(x["kaynak"]))).replace("\t", " ").replace("\n", " ")
            print("\t".join([r["anahtar"], r["dosya"], r["t"], r["b"].replace("\t", " "), "teyit", yk, kod, str(x["t"]),
                             "mekanik eşleme (adım 0); skor %.2f; eşleşen başlık: %s" % (en[0], str(x["b"])[:100].replace("\t", " "))]))
        return
    print("anahtar\tt\tb\teslesen_anahtar\teslesen_b\tdamga\tskor\teslesen_kaynak")
    n = 0
    for r in sat:
        iso = S.tarih_iso(r["t"])
        kb = kelimeler(r["b"])
        en = None
        for x, dm in guvenli.get(iso, []):
            xb = kelimeler(x["b"])
            if not kb or not xb:
                continue
            sk = len(kb & xb) / len(kb | xb)
            if en is None or sk > en[0]:
                en = (sk, x, dm)
        if en and en[0] >= esik:
            n += 1
            x = en[1]
            print("\t".join([r["anahtar"], r["t"], r["b"][:90], str(x["anahtar"]), str(x["b"])[:90], en[2],
                             "%.2f" % en[0], str(x["kaynak"])[:160].replace("\t", " ")]))
    print("# aday %d / %d" % (n, len(sat)), file=sys.stderr)


if __name__ == "__main__":
    main()
