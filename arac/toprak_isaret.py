"""Kronoloji maddelerine toprak:true|false (brif: BRIF-TOPRAK-EMRELIC-1217).

py arac/toprak_isaret.py parcala <klasor>   kararı olmayan maddeleri 500'lük dosyalara böler (yalnız okur)
py arac/toprak_isaret.py topla <klasor>     parça-NN.cevap dosyalarını denetim/TOPRAK-KARAR.tsv'ye işler
py arac/toprak_isaret.py uygula [--kuru]    kararları data/ dosyalarına yazar (devletsiz-bagla main'e girince)
py arac/toprak_isaret.py denetle            işaretsiz madde sayısı; 0 değilse çıkış 1, ölçülemezse 2
"""
import collections
import glob
import hashlib
import json
import os
import re
import subprocess
import sys

KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
KARAR = os.path.join(KOK, "denetim", "TOPRAK-KARAR.tsv")


def maddeler():
    r = subprocess.run(["node", os.path.join(KOK, "arac", "toprak_oku.js")], capture_output=True)
    if r.returncode != 0:
        sys.stderr.write(r.stderr.decode("utf-8", "replace"))
        sys.exit(2)
    liste = [json.loads(s) for s in r.stdout.decode("utf-8").split("\n") if s.strip()]
    k = kararlar()
    for m in liste:
        eski = "%s#%s#%s" % (m["dosya"], m["t"], hashlib.sha1(m["b"].encode("utf-8")).hexdigest()[:10])
        m["anahtar"] = m["kimlik"] or eski
        # kimlik karardan sonra eklendiyse karar eski anahtarda durur
        if m["anahtar"] not in k and eski in k:
            m["anahtar"] = eski
    return liste


def kararlar():
    if not os.path.exists(KARAR):
        return {}
    with open(KARAR, encoding="utf-8") as f:
        return dict(s.rstrip("\r\n").split("\t")[:2] for s in f if "\t" in s and not s.startswith("anahtar"))


def duz(s, n):
    return re.sub(r"\s+", " ", s)[:n]


def parcala(klasor):
    os.makedirs(klasor, exist_ok=True)
    k = kararlar()
    kalan = [m for m in maddeler() if m["anahtar"] not in k and m.get("toprak") is None]
    for i in range(0, len(kalan), 500):
        no = i // 500 + 1
        dilim = kalan[i:i + 500]
        with open(os.path.join(klasor, "parca-%02d.tsv" % no), "w", encoding="utf-8", newline="\n") as f:
            for j, m in enumerate(dilim, 1):
                f.write("%d\t%s\t%s\t%s\n" % (j, m["t"][:5].rstrip("-"), duz(m["b"], 220), duz(m["d"], 90)))
        with open(os.path.join(klasor, "parca-%02d.anahtar" % no), "w", encoding="utf-8", newline="\n") as f:
            f.write("\n".join(m["anahtar"] for m in dilim) + "\n")
    print(len(kalan), "madde", (len(kalan) + 499) // 500, "parca")


def topla(klasor):
    k = kararlar()
    eksik = []
    for yol in sorted(glob.glob(os.path.join(klasor, "parca-*.cevap"))):
        with open(yol[:-6] + ".anahtar", encoding="utf-8") as f:
            anahtar = f.read().split("\n")[:-1]
        cevap = {}
        with open(yol, encoding="utf-8-sig") as f:
            for s in f:
                m = re.match(r"\s*(\d+)\s+([TF?])\s*$", s)
                if m:
                    cevap[int(m.group(1))] = m.group(2)
        if set(cevap) != set(range(1, len(anahtar) + 1)):
            eksik.append("%s: %d/%d" % (os.path.basename(yol), len(cevap), len(anahtar)))
            continue
        for j, a in enumerate(anahtar, 1):
            k[a] = cevap[j]
    with open(KARAR, "w", encoding="utf-8", newline="\n") as f:
        f.write("anahtar\ttoprak\n")
        for a in sorted(k):
            f.write("%s\t%s\n" % (a, k[a]))
    print(dict(collections.Counter(k.values())), "| eksik cevap:", eksik or "yok")


def yaz(metin, m, deger):
    """Maddenin kaynağına toprak alanını ekler; yeri tek değilse None."""
    if m["kimlik"]:
        bul = list(re.finditer(r"""(["']?)kimlik\1\s*:\s*(["'])%s\2\s*,""" % re.escape(m["kimlik"]), metin))
        if len(bul) != 1:
            return None
        yer = bul[0].end()
    else:
        aday = []
        for x in re.finditer(r"""(?<![\w"'])(["']?)b\1\s*:\s*(["'`])""", metin):
            tirnak = x.group(2)
            parca = metin[x.end():x.end() + 2 * len(m["b"]) + 4]
            ham = parca.replace("\\" + tirnak, tirnak)
            if ham.startswith(m["b"] + tirnak):
                aday.append(x.start())
        if len(aday) != 1:
            return None
        yer = aday[0]
    return metin[:yer] + '"toprak":%s, ' % deger + metin[yer:]


def uygula(kuru):
    k = kararlar()
    grup = collections.defaultdict(list)
    for m in maddeler():
        if m.get("toprak") is None and k.get(m["anahtar"]) in ("T", "F"):
            grup[m["dosya"]].append(m)
    yazilan = 0
    kalan = []
    for dosya, liste in sorted(grup.items()):
        yol = os.path.join(KOK, "data", dosya)
        with open(yol, encoding="utf-8", newline="") as f:
            metin = f.read()
        for m in liste:
            yeni = yaz(metin, m, "true" if k[m["anahtar"]] == "T" else "false")
            if yeni is None:
                kalan.append(m["anahtar"])
            else:
                metin = yeni
                yazilan += 1
        if not kuru:
            with open(yol, "w", encoding="utf-8", newline="") as f:
                f.write(metin)
    print("yazilan", yazilan, "| yeri bulunamayan", len(kalan), kalan[:10], "(kuru)" if kuru else "")


def denetle():
    bos = [m for m in maddeler() if not isinstance(m.get("toprak"), bool)]
    print("toprak alani isaretsiz madde:", len(bos))
    for m in bos[:10]:
        print("  ", m["dosya"], m["t"], m["b"][:70])
    return 1 if bos else 0


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    komut = sys.argv[1] if len(sys.argv) > 1 else ""
    if komut == "parcala":
        parcala(sys.argv[2])
    elif komut == "topla":
        topla(sys.argv[2])
    elif komut == "uygula":
        uygula("--kuru" in sys.argv)
    elif komut == "denetle":
        sys.exit(denetle())
    else:
        print(__doc__)
        sys.exit(2)
