# -*- coding: utf-8 -*-
"""`_hucre_tekille` sınaması: uret_petek.py'den ast ile çıkarılır; iki 'dönem' aynı hücreyi ayrı nesne
olarak üretir → ikincisi ilkinin nesnesini almalı, WKB'ler aynı kalmalı, sonraki işlem bit bit aynı."""
import ast, hashlib, sys
import shapely
from shapely.geometry import box
from shapely.ops import unary_union
src = open(sys.argv[1], encoding="utf-8").read()
t = ast.parse(src)
ns = {"shapely": shapely, "_hlo": hashlib}
for d in t.body:
    if isinstance(d, ast.FunctionDef) and d.name == "_hucre_tekille":
        exec(ast.get_source_segment(src, d), ns)
    if isinstance(d, ast.Assign) and getattr(d.targets[0], "id", "") in ("_HUCRE_TEKIL", "_TEKIL_SAYAC"):
        exec(ast.get_source_segment(src, d), ns)
taban = [box(i, 0, i + 1, 1) for i in range(5)]
def donem():                         # her çağrıda YENİ nesneler (motorun yeniden dağıtımı gibi)
    h = list(taban)
    h[1] = unary_union([taban[1], box(1.5, 0.5, 2.5, 1.5)])
    h[3] = unary_union([taban[3], box(3.2, 0.2, 3.8, 0.8)])
    return h
d1, d2 = donem(), donem()
assert d1[1] is not d2[1]
ns["_hucre_tekille"](d1, taban)
ns["_hucre_tekille"](d2, taban)
print("aynı nesne:", d1[1] is d2[1], d1[3] is d2[3], "· taban dokunulmadı:", d2[0] is taban[0])
w = lambda g: shapely.to_wkb(g, output_dimension=2)
print("WKB aynı:", w(d1[1]) == w(donem()[1]), "· sonraki işlem aynı:",
      w(d2[1].buffer(0.1)) == w(donem()[1].buffer(0.1)))
print("sayaç:", ns["_TEKIL_SAYAC"])
