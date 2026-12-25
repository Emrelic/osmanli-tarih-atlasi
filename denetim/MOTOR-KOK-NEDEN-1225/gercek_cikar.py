"""Yayındaki (üretilmiş) devlet gövdelerinden 1453-05-29'da Belgrad güneyi ölçü penceresindeki parçaları çıkarır."""
import json, sys, re
SP = "/private/tmp/claude-501/s/066746116904/scratchpad/"
GUN = sys.argv[1] if len(sys.argv) > 1 else "1453-05-29"
WANT = sys.argv[2].split(",") if len(sys.argv) > 2 else ["macaristan", "sirp-despotlugu"]
lines = open(SP + "devletler_harita.js", encoding="utf8").read().split("\n")
def js(l): return json.loads(l[l.index("=") + 1:].strip().rstrip(";"))
halka = js(lines[4]); harita = js(lines[5])
bul = []   # (devlet, parca idx)
for d in harita:
    if d["id"] in WANT or any(d["id"].startswith(w) for w in WANT):
        for p in d["dnm"]:
            if p["f"] <= GUN < p["t"]:
                bul.append((d["id"], p["g"], p["f"], p["t"]))
print(bul[:10])
need = set()
for _, g, _, _ in bul:
    for pi in g: need.update(halka[pi])
pool = lines[3]
pool = pool[pool.index("=") + 1:].strip()
rings = pool[2:-2].split("],[[")           # ilk '[[' ve son ']]' atildi -> her biri "x,y],[x,y]..."
print("halka sayisi", len(rings), "gerekli", len(need))
out = {}
for k in need:
    r = rings[k]
    if k > 0: r = "[" + r
    if k < len(rings) - 1 or True: pass
    s = "[[" + rings[k].replace("[[", "[").lstrip("[")     # güvenli
    s = rings[k]
    if not s.startswith("[["): s = "[[" + s if not s.startswith("[") else "[" + s
    if not s.endswith("]]"): s = s + "]" if s.endswith("]") else s + "]]"
    try: out[k] = json.loads(s)
    except Exception as e: out[k] = None
sonuc = []
for dv, g, f, t in bul:
    for pi in g:
        sonuc.append({"d": dv, "f": f, "t": t, "parca": pi, "halkalar": [out[k] for k in halka[pi]]})
json.dump(sonuc, open(SP + "gercek_%s.json" % GUN, "w"))
print("yazildi", len(sonuc), "parca; bozuk halka:", sum(1 for v in out.values() if v is None))
