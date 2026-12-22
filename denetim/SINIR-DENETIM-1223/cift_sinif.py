"""418 (atlas sahibi -> CShapes kunyesi) ciftini kuralla siniflar. Veri DEGISTIRMEZ. Kok dizinden: py -X utf8 <bu dosya>
Her YABANCI satir (yerlesim x yil) tek sinif alir (ilk tutan kural); ciftin sinifi satir cogunlugudur (pay sutunu).
Kurallar (sirayla):
 1 sinir-payi        : satirda SINIRDA<2km
 2 isg-ortusu        : yerlesimin o gunku isg: donemi CShapes kunyesini gosteriyor; ya da atlas sahibinin turu
                       gecici-isgal/isgal/isgal-idaresi/askeri-idare ve omru <= 40 yil
 3 fiili-taninmamis  : atlas turu taninmamis-devlet/fiili-devlet/fiili-hukumet/isyan/uluslararasi-idare;
                       ya da turu 'devlet' ve f yili 1281 (atlas baslangici yer tutucusu: yerli halk/topluluk)
 4 ozerk-vasal       : o gun tabi: etkin (atlas sahibinde; ya da CShapes kunyesinde ust = atlas sahibi);
                       ya da turu ozerk*/vasal*/bagimli*/eyalet/somurge/himaye/koruma/vesayet/federasyon/sovyet-cumhuriyeti
 5 savas-sureci      : turu kukla*/gecici-hukumet/ilhak*/emanet/tampon-cumhuriyet/kisa-omurlu-devlet;
                       ya da f..t butunuyle 1914-07-28..1923-10-29 veya 1931-09-18..1949-12-31 icinde
 6 INCELEME          : hicbiri"""
import sys, os, io, json, csv, subprocess, contextlib
from collections import Counter, defaultdict
sys.stdout.reconfigure(encoding="utf-8")
DIZ = "denetim/SINIR-DENETIM-1223/"
sys.path.insert(0, os.path.join(os.getcwd(), "arac"))
with contextlib.redirect_stdout(io.StringIO()):
    import girdi
    Y = girdi.yukle()
Y = Y[0] if isinstance(Y, tuple) else Y
ISG = {(y["ad"], round(y["lon"], 4), round(y["lat"], 4)): y["isg"]
       for y in Y if y.get("isg") and y.get("lon") is not None and y.get("lat") is not None}
js = ("const fs=require('fs'),vm=require('vm');const w={};w.window=w;vm.createContext(w);"
      "vm.runInContext(fs.readFileSync('data/devletler.js','utf8'),w);const o=[];"
      "for(const k of Object.keys(w)){const v=w[k];if(Array.isArray(v))for(const d of v)if(d&&d.id)o.push({id:d.id,tur:d.tur,f:d.f,t:d.t,tabi:d.tabi,harita:d.harita});}"
      "process.stdout.write(JSON.stringify(o))")
D = {d["id"]: d for d in json.loads(subprocess.run(["node", "-e", js], capture_output=True, check=True).stdout.decode("utf-8"))}
def al(i): return D.get(i, {}).get("harita") or i
def tabi(i, g): return [x for x in D.get(i, {}).get("tabi") or [] if x["f"] <= g < x["t"]]

def sinifla(r):
    g, a, k = r["kesit"], r["atlas_sahip"], r["ulke_kunyesi"]
    d = D.get(a, {}); tur = d.get("tur") or ""; f = d.get("f") or ""; t = d.get("t") or "9999-99-99"
    if "SINIRDA" in r["durum"]: return "sinir-payi", "SINIRDA<2km"
    for p in ISG.get((r["yerlesim"], round(float(r["lon"]), 4), round(float(r["lat"]), 4)), []):
        if p["f"] <= g < p["t"] and al(p.get("d")) == al(k): return "isg-ortusu", "yerlesim isg:"
    if tur in ("gecici-isgal", "isgal", "isgal-idaresi", "askeri-idare") and f and t[:4] < "9999" and int(t[:4]) - int(f[:4]) <= 40:
        return "isg-ortusu", "tur=" + tur
    if tur in ("taninmamis-devlet", "fiili-devlet", "fiili-hukumet", "isyan", "uluslararasi-idare"):
        return "fiili-taninmamis", "tur=" + tur
    if tur == "devlet" and f[:4] == "1281": return "fiili-taninmamis", "tur=devlet, f=1281"
    if tabi(a, g): return "ozerk-vasal", "tabi:" + tabi(a, g)[0]["ust"]
    if any(al(x["ust"]) == al(a) for x in tabi(k, g)): return "ozerk-vasal", "kunye tabi:atlas"
    if tur.startswith(("ozerk", "vasal", "bagimli")) or tur in ("eyalet", "somurge", "himaye", "koruma", "vesayet", "federasyon", "sovyet-cumhuriyeti"):
        return "ozerk-vasal", "tur=" + tur
    if tur.startswith(("kukla", "ilhak")) or tur in ("gecici-hukumet", "emanet", "tampon-cumhuriyet", "kisa-omurlu-devlet"):
        return "savas-sureci", "tur=" + tur
    for bas, son in (("1914-07-28", "1923-10-29"), ("1931-09-18", "1949-12-31")):
        if f and bas <= f and t <= son: return "savas-sureci", "f/t savas penceresinde"
    return "INCELEME", ""

S = defaultdict(Counter); K = defaultdict(Counter)
for r in csv.DictReader(open(DIZ + "cshapes-1850-1999.tsv", encoding="utf-8"), delimiter="\t", quoting=csv.QUOTE_NONE):
    if "YABANCI" not in r["durum"]: continue
    s, neden = sinifla(r)
    c = (r["atlas_sahip"], r["ulke_kunyesi"]); S[c][s] += 1; K[c, s][neden] += 1
oz = list(csv.reader(open(DIZ + "cift-ozet-1850-1999.tsv", encoding="utf-8"), delimiter="\t", quoting=csv.QUOTE_NONE))
bas, oz = oz[0], oz[1:]
say = Counter(); ys = Counter(); eksik = 0; karisik = 0
with open(DIZ + "cift-sinif-1850-1999.tsv", "w", encoding="utf-8", newline="") as fh:
    fh.write("\t".join(bas[:8] + ["sinif", "sinif_payi", "kural", "satir_dagilimi"]) + "\n")
    for r in oz:
        c = (r[2], r[3])
        if not S[c]: eksik += 1; fh.write("\t".join(r[:8] + ["OLCULEMEDI", "", "", ""]) + "\n"); continue
        s, n = S[c].most_common(1)[0]; tot = sum(S[c].values()); say[s] += 1; ys[s] += tot
        if n < tot: karisik += 1
        fh.write("\t".join(r[:8] + [s, "%.2f" % (n / tot), K[c, s].most_common(1)[0][0],
                                    "; ".join("%s:%d" % x for x in S[c].most_common())]) + "\n")
print("cift", len(oz), "eslesmeyen", eksik, "karisik", karisik)
print("cift sayisi", dict(say.most_common()))
print("satir (ciftin sinifina gore)", dict(ys.most_common()), sum(ys.values()))
ham = Counter()
for c in S: ham.update(S[c])
print("satir (tek tek)", dict(ham.most_common()))
