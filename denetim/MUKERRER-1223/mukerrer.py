"""Yerlesim mukerrer taramasi: normallestirilmis ad + 3 km (CLAUDE.md veri kurali). Yalniz okur."""
import sys, os, io, collections, unicodedata, re, math
sys.path.insert(0, "D:/atlas/arac")
os.chdir("D:/atlas")
import girdi

CIKTI = sys.argv[1]
Y = girdi.yukle(sessiz=True)


def norm(ad):
    s = ad.replace("İ", "i").replace("I", "ı").lower().replace("ı", "i")
    s = unicodedata.normalize("NFKD", s)
    s = "".join(c for c in s if not unicodedata.combining(c))
    s = re.sub(r"\(.*?\)", "", s)
    return re.sub(r"[^a-z0-9]", "", s)


def gun(x, son=False):
    if not x:
        return None
    m = re.match(r"(-?\d+)(?:-(\d\d))?(?:-(\d\d))?", str(x))
    if not m:
        return None
    y = int(m.group(1)); a = int(m.group(2) or (12 if son else 1)); g = int(m.group(3) or (31 if son else 1))
    return y * 10000 + a * 100 + g


def omur(y):
    ar = []
    for p in y.get("s") or []:
        f = gun(p.get("f")); t = gun(p.get("t"), True)
        ar.append((f if f is not None else -99999999, t if t is not None else 99999999))
    return ar


def kesisim(a, b):
    en = 0
    for f1, t1 in a:
        for f2, t2 in b:
            if max(f1, f2) <= min(t1, t2):
                return True
    return False


izgara = collections.defaultdict(list)
for i, y in enumerate(Y):
    if y.get("lat") is None or y.get("lon") is None:
        continue
    izgara[(int(y["lat"] // 0.05), int(y["lon"] // 0.05))].append(i)

ciftler = []
for (gi, gj), liste in izgara.items():
    adaylar = []
    for di in (-1, 0, 1):
        for dj in (-1, 0, 1):
            adaylar += izgara.get((gi + di, gj + dj), [])
    for i in liste:
        for j in adaylar:
            if j <= i:
                continue
            a, b = Y[i], Y[j]
            d = girdi.km(a["lat"], a["lon"], b["lat"], b["lon"])
            if d > 3:
                continue
            ayni_ad = norm(a["ad"]) == norm(b["ad"]) or (norm(a["ad"]) and norm(a["ad"]) in norm(b["ad"])) or (norm(b["ad"]) and norm(b["ad"]) in norm(a["ad"]))
            es = kesisim(omur(a), omur(b))
            if ayni_ad and es:
                sinif = "A-MUKERRER-ADAY (ad + 3 km + omur kesisiyor)"
            elif ayni_ad:
                sinif = "B-ad + 3 km, omur ayrik (ardil kayit olabilir)"
            elif es and d <= 1:
                sinif = "C-farkli ad, <=1 km, omur kesisiyor (inceleme)"
            else:
                continue
            ciftler.append((sinif, round(d, 2), a["ad"], a["_kaynak"], b["ad"], b["_kaynak"]))

ciftler.sort()
say = collections.Counter(c[0][:1] for c in ciftler)
with io.open(CIKTI, "w", encoding="utf-8") as f:
    f.write("sinif\tkm\tad1\tdosya1\tad2\tdosya2\n")
    for c in ciftler:
        f.write("\t".join(map(str, c)) + "\n")
print("yerlesim", len(Y), "cift", len(ciftler), dict(say))
