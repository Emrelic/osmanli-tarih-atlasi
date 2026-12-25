"""kesin.tsv'deki `olay` dizgilerini data/ek okuma dosyalarına uygular.

    py -X utf8 denetim/BAGLANTI-YAMA-1223-EMRELIC/uygula.py --kuru    # yalnız sayar (varsayılan)
    py -X utf8 denetim/BAGLANTI-YAMA-1223-EMRELIC/uygula.py --uygula  # yazar

Her satır yalnız kendi kartının bloğunda (kart `id`sinden sonraki karta kadar) ve yalnız dizgi
birebir eşleşirse değişir. Yeni dizgi kartta zaten varsa eskisi silinir.
Uyguladıktan sonra: py arac/paketle.py yenile + py arac/surum_damgala.py ve baglanmayan.js.
"""
import ast
import csv
import json
import re
import sys
from pathlib import Path

KOK = Path(__file__).resolve().parents[2]
BURASI = Path(__file__).resolve().parent
UYGULA = "--uygula" in sys.argv

DIZGI = re.compile(r'"(?:[^"\\\n]|\\.)*"|\'(?:[^\'\\\n]|\\.)*\'')
KIMLIK = re.compile(r'(?<![\w])["\']?id["\']?\s*:\s*(["\'])((?:(?!\1).)*)\1')


def coz(lit):
    try:
        return json.loads(lit) if lit[0] == '"' else ast.literal_eval(lit)
    except (ValueError, SyntaxError):
        return None


def blok(metin, kart):
    """Kartın id'sinden bir sonraki id'ye kadar olan aralıklar."""
    idler = list(KIMLIK.finditer(metin))
    for n, m in enumerate(idler):
        if m.group(2) == kart:
            yield m.end(), idler[n + 1].start() if n + 1 < len(idler) else len(metin)


def bul(metin, kart, deger):
    for bas, son in blok(metin, kart):
        for m in DIZGI.finditer(metin, bas, son):
            if coz(m.group()) == deger:
                yield m


def sil(metin, m):
    """Liste öğesini komşu virgülüyle birlikte siler."""
    bas, son = m.start(), m.end()
    arka = re.compile(r"\s*,\s*").match(metin, son)
    if arka:
        return metin[:bas] + metin[arka.end():]
    once = re.search(r",\s*$", metin[:bas])
    return metin[: once.start() if once else bas] + metin[son:]


def main():
    with open(BURASI / "kesin.tsv", encoding="utf-8", newline="") as f:
        satirlar = list(csv.DictReader(f, delimiter="\t", quoting=csv.QUOTE_NONE))
    metinler, bulunan, silinen, eksik, coklu = {}, 0, 0, [], 0
    for s in satirlar:
        yol = KOK / "data" / s["dosya"]
        if yol not in metinler:
            with open(yol, encoding="utf-8", newline="") as f:
                metinler[yol] = f.read()
        metin = metinler[yol]
        eslesen = list(bul(metin, s["kart"], s["eski"]))
        if not eslesen:
            eksik.append((s["dosya"], s["kart"], s["eski"]))
            continue
        bulunan += 1
        coklu += len(eslesen) > 1
        zaten = next(bul(metin, s["kart"], s["yeni"]), None) is not None
        for m in reversed(eslesen):
            if zaten:
                metin = sil(metin, m)
                silinen += 1
            else:
                metin = metin[: m.start()] + json.dumps(s["yeni"], ensure_ascii=False) + metin[m.end():]
        metinler[yol] = metin
    print(f"satır {len(satirlar)} · birebir bulunan {bulunan} · bulunamayan {len(eksik)} · "
          f"birden çok geçen {coklu} · yeni zaten var (silinen) {silinen} · dosya {len(metinler)}")
    for e in eksik:
        print("BULUNAMADI:", *e, sep=" | ")
    if UYGULA:
        for yol, metin in metinler.items():
            with open(yol, "w", encoding="utf-8", newline="") as f:
                f.write(metin)
        print("YAZILDI")
    else:
        print("KURU: hiçbir dosya değişmedi")
    return 1 if eksik else 0


if __name__ == "__main__":
    sys.exit(main())
