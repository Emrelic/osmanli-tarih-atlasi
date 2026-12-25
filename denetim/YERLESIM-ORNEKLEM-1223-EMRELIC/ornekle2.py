# -*- coding: utf-8 -*-
"""İkinci tur örneklemi: ornekle.py ile aynı tabakalama, tohum 2312, ilk 100 ve "Beyan " noktaları dışarıda.
Kullanım: py -X utf8 ornekle2.py  (data/ yalnız okunur). Çıktı: orneklem2.json, tabakalar2.tsv"""
import os, io, json, contextlib

B = os.path.dirname(os.path.abspath(__file__))
kod = open(os.path.join(B, "ornekle.py"), encoding="utf8").read()
assert kod.rstrip().endswith("main()")
exec(compile(kod.rstrip()[: -len("main()")], "ornekle.py", "exec"))

ilk = {(y["ad"], y["lat"], y["lon"]) for y in json.load(open(os.path.join(B, "orneklem.json"), encoding="utf8"))}
with contextlib.redirect_stdout(io.StringIO()):
    TUM = girdi.yukle()
beyan = sum(y["ad"].startswith("Beyan ") for y in TUM)
_yukle = girdi.yukle
girdi.yukle = lambda: [y for y in TUM if (y["ad"], y["lat"], y["lon"]) not in ilk]
kod = kod.replace("TOHUM, N = 1223, 100", "TOHUM, N = 2312, 100").replace('"orneklem.json"', '"orneklem2.json"')
kod = kod.replace('"tabakalar.tsv"', '"tabakalar2.tsv"')
exec(compile(kod, "ornekle.py", "exec"))
print("Beyan noktasi (dislanan):", beyan)
