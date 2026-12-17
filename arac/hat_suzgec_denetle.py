# -*- coding: utf-8 -*-
"""17.12 f/t dogrulamasinin korumasi: cikarilan sinir kaydi geri gelmis ya da duzeltilen uc
eski degerine donmus mu? Hangi uretici (ya da birlestirme) yazarsa yazsin ciktiyi olcer.

Kosum: py arac/hat_suzgec_denetle.py        cikis 0 temiz, 1 ihlal, 2 olculemedi
Kaynak liste: denetim/HAT-FT-CIKAN-EMRELIC-1217.tsv
Bir kayit kaynaginin okunmasiyla geri alinacaksa listedeki satiri "geri-alindi" yapilir.
"""
import json
import os
import re
import sys

KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def main():
    kayit = {}
    ihlal = []
    try:
        with open(os.path.join(KOK, "denetim", "HAT-FT-CIKAN-EMRELIC-1217.tsv"), encoding="utf-8") as fh:
            satirlar = [s.rstrip("\r\n").split("\t") for s in fh][1:]
        for dosya in sorted({s[1] for s in satirlar}):
            with open(os.path.join(KOK, "data", dosya), encoding="utf-8") as fh:
                for s in fh:
                    s = s.strip().rstrip(",")
                    if s.startswith('{"id"'):
                        k = json.loads(s)
                        kayit[(dosya, k["id"])] = k
    except (OSError, ValueError, IndexError) as e:
        print("OLCULEMEDI:", e)
        return 2
    if not satirlar or not kayit:
        print("OLCULEMEDI: liste ya da kayit bos")
        return 2
    for islem, dosya, kid, ayrinti in (s[:4] for s in satirlar):
        k = kayit.get((dosya, kid))
        if islem == "cikarildi" and k is not None:
            ihlal.append("%s %s: cikarilan kayit geri gelmis" % (dosya, kid))
        elif islem == "duzeltildi":
            if k is None:
                ihlal.append("%s %s: duzeltilen kayit yok" % (dosya, kid))
                continue
            for uc, yeni in re.findall(r"\b([ft]): [0-9-]+ -> ([0-9]{4}-[0-9]{2}-[0-9]{2})", ayrinti):
                if k.get(uc) != yeni:
                    ihlal.append("%s %s: %s=%s, beklenen %s" % (dosya, kid, uc, k.get(uc), yeni))
    for i in ihlal:
        print(i)
    print("%d liste satiri, %d kayit, %d ihlal" % (len(satirlar), len(kayit), len(ihlal)))
    return 1 if ihlal else 0


if __name__ == "__main__":
    sys.exit(main())
