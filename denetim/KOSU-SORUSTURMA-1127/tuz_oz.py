# -*- coding: utf-8 -*-
"""dolgu.py'nin Ⓑ önbellek tuzuna giren kaynak özetlerini MODÜLÜ İÇE AKTARMADAN hesaplar.

Kullanım: py tuz_oz.py <dolgu.py yolu>
`dolgu._kaynak_ozeti` ile aynı yöntem: `_TALEP_ADLAR` ve `_DEVLET_ADLAR` listelerindeki üst düzey
tanımların kaynak metninin sha256'sı. Bir düzenlemenin tuzu değiştirip değiştirmediğini (Ⓑ baştan mı?)
düzenlemeden önce ve sonra koşturarak kıyaslamak için.
"""
import ast
import hashlib
import io
import sys

yol = sys.argv[1]
with io.open(yol, "r", encoding="utf-8", newline=None) as f:
    src = f.read()
agac = ast.parse(src)
parca = {}
adlar = {}
for dugum in agac.body:
    ad = getattr(dugum, "name", None)
    if ad:
        parca[ad] = ast.get_source_segment(src, dugum)
    if isinstance(dugum, ast.Assign) and len(dugum.targets) == 1:
        h = dugum.targets[0]
        if isinstance(h, ast.Name) and h.id in ("_TALEP_ADLAR", "_DEVLET_ADLAR"):
            adlar[h.id] = ast.literal_eval(dugum.value)
for liste in ("_TALEP_ADLAR", "_DEVLET_ADLAR"):
    oz = hashlib.sha256("\n".join(parca[a] for a in adlar[liste]).encode("utf-8")).hexdigest()
    print("%s (%d tanim): %s" % (liste, len(adlar[liste]), oz))
