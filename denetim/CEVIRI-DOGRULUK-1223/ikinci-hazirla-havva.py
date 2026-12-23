"""İkinci tur: ilk turda DOGRULANAMADI çıkan kimlikleri düzeltilmiş partilerden seç.
kullanım: py -I ikinci_hazirla.py <sonuc-parca dizini> <yeni parti dizini> <çıktı dizini>
"""
import glob, json, os, sys
SON, YENI, CIK = sys.argv[1:4]
os.makedirs(CIK, exist_ok=True)
for dil in ("ur", "sw", "az", "bg", "ka"):
    ids = set()
    for f in glob.glob(os.path.join(SON, dil + "-*.tsv")):
        for l in open(f, encoding="utf-8"):
            p = l.rstrip("\n").split("\t")
            if len(p) > 2 and p[2] == "DOGRULANAMADI":
                ids.add(p[0])
    sec, gor = [], set()
    for f in sorted(glob.glob(os.path.join(YENI, dil + "-parti-*.json"))):
        for o in json.load(open(f, encoding="utf-8")):
            if o["id"] in ids and o["id"] not in gor:
                gor.add(o["id"]); sec.append(o)
    n = 0
    for i in range(0, len(sec), 120):
        n += 1
        json.dump(sec[i:i + 120], open(os.path.join(CIK, "%s-ik-%03d.json" % (dil, n)), "w", encoding="utf-8"), ensure_ascii=False, indent=0)
    print(dil, "dogrulanamadi", len(ids), "bulunan", len(sec), "bulunamayan", len(ids - gor), "dosya", n)
