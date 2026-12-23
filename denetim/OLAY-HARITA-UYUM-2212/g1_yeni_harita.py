# -*- coding: utf-8 -*-
"""g1 grubunu (yeniden-g1-1223.tsv icindeki grup1 satirlari) yeni haritada yeniden olcer. YALNIZ OKUR.

arac/olay_harita_uyum.py aynen kosar; madde secimi grup1.tsv'nin kimlik listesidir (kimliksizde anahtar).
Kullanim (depo kokunden):  py -I -X utf8 denetim/OLAY-HARITA-UYUM-2212/g1_yeni_harita.py
"""
import csv
import io
import os
import subprocess
import sys

BURA = os.path.dirname(os.path.abspath(__file__))
KOK = os.path.dirname(os.path.dirname(BURA))
sys.path.insert(0, os.path.join(KOK, "arac"))
os.chdir(KOK)
import olay_harita_uyum as U  # noqa: E402

ham = subprocess.run(["git", "show", "origin/olay-harita-g1-kasa-1223:denetim/OLAY-HARITA-UYUM-2212/grup1.tsv"],
                     capture_output=True, check=True).stdout.decode("utf-8")
g1 = list(csv.DictReader(io.StringIO(ham), delimiter="\t"))
kimlikler = {r["kimlik"] for r in g1 if r["kimlik"]}
anahtarlar = {r["anahtar"] for r in g1 if not r["kimlik"]}
asil = U.yukle_maddeler


def secim():
    m, h = asil()
    sec = [x for x in m if (x["kimlik"] in kimlikler if x.get("kimlik") else x["anahtar"] in anahtarlar)]
    print("g1 eski satir", len(g1), "secilen madde", len(sec))
    return sec, h


U.yukle_maddeler = secim
sys.argv = ["olay_harita_uyum", "--grup", "g1-ham", "--devlet-regex", ".", "--cikti", sys.argv[1]]
U.main()
