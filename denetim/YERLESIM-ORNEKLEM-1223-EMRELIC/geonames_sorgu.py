# -*- coding: utf-8 -*-
"""Örneklemdeki her yerleşimi geonames.org/search.html'de (robots.txt izinli yol) arar,
ad/altad eşleşen en yakın adayı yazar. Kullanım: py -X utf8 geonames_sorgu.py <önbellek-dizini> [no=sorgu|ÜLKE ...]
İstekler arası 2 sn; 403/429 gelirse durur (dolanılmaz). Çıktı: geonames.json"""
import os, sys, re, json, math, time, unicodedata, urllib.parse, urllib.request

BURASI = os.path.dirname(os.path.abspath(__file__))
ONBELLEK = sys.argv[1]
EK = dict(a.split("=", 1) for a in sys.argv[2:])


def km(a, b, c, d):
    p = math.radians
    h = math.sin(p(c - a) / 2) ** 2 + math.cos(p(a)) * math.cos(p(c)) * math.sin(p(d - b) / 2) ** 2
    return 12742 * math.asin(math.sqrt(h))


def sade(s):
    s = unicodedata.normalize("NFKD", s.replace("ı", "i").replace("İ", "I"))
    return re.sub(r"[^a-z0-9]", "", "".join(c for c in s if not unicodedata.combining(c)).lower())


def ara(q):
    yol = os.path.join(ONBELLEK, "q_%s.json" % (sade(q) or urllib.parse.quote(q, safe=""))[:80])
    if os.path.exists(yol):
        return json.load(open(yol, encoding="utf8"))
    url = "https://www.geonames.org/search.html?q=" + urllib.parse.quote(q.replace("|", "&country="), safe="&=")
    time.sleep(2)
    istek = urllib.request.Request(url, headers={"User-Agent": "gazetteer-check/1.0"})
    t = urllib.request.urlopen(istek, timeout=40).read().decode("utf8")
    m = re.search(r'<script[^>]*id="ng-state"[^>]*>(.*?)</script>', t, re.S)
    sonuc = []

    def gez(o):
        if isinstance(o, dict):
            if "lat" in o and "name" in o and "fcn" in o:
                sonuc.append({k: o.get(k, "") for k in ("id", "name", "altname", "lat", "lng", "c", "fcn", "cc", "population")})
            else:
                for v in o.values():
                    gez(v)
        elif isinstance(o, list):
            for v in o:
                gez(v)

    gez(json.loads(m.group(1)) if m else {})
    json.dump(sonuc, open(yol, "w", encoding="utf8"), ensure_ascii=False)
    return sonuc


def sorgular(ad):
    ana = re.sub(r"\(.*?\)", " ", ad).split("/")[0].strip()
    ic = [p.strip() for p in re.findall(r"\((.*?)\)", ad)]
    alt = [p.strip() for x in ic for p in re.split(r"[/,;—]", x)]
    alt += [p.strip() for p in ad.split("(")[0].split("/")[1:]]
    return [ana] + [a for a in alt if 2 < len(a) < 40]


def main():
    cikti = {}
    for y in json.load(open(os.path.join(BURASI, "orneklem.json"), encoding="utf8")):
        no = str(y["no"])
        qs = ([EK[no]] if no in EK else []) + sorgular(y["ad"])
        adlar = {sade(q.split("|")[0]) for q in qs}
        adaylar, goruldu = [], []
        for q in qs[:4]:
            r = ara(q)
            goruldu.append("%s:%d" % (q, len(r)))
            for c in r:
                c["km"] = round(km(y["lat"], y["lon"], float(c["lat"]), float(c["lng"])), 1)
                isimler = {sade(x) for x in [c["name"]] + (c.get("altname") or "").split(",")}
                c["es"] = bool(adlar & isimler) or EK.get(no) == q
                c["q"] = q
                adaylar.append(c)
            if any(c["es"] and c["km"] <= 10 for c in adaylar):
                break
        es = [c for c in adaylar if c["es"]]
        yakin = [c for c in es if c["km"] <= 25]
        # yakın eşleşmelerde yerleşim/ören yeri sınıfı (P, S) idari alandan önce gelir
        sec = min(yakin or es or adaylar, key=lambda c: (not c["c"].startswith(("PPL", "ANS", "RUIN", "FT", "HSTS")), c["km"]), default=None)
        cikti[no] = {"ad": y["ad"], "aday": sec, "sorgu": goruldu}
        a = sec or {}
        print(no, y["ad"][:28], "->", a.get("name"), a.get("c"), a.get("cc"), a.get("km"), "" if a.get("es") else "AD-ESLESMEDI", flush=True)
    json.dump(cikti, open(os.path.join(BURASI, "geonames.json"), "w", encoding="utf8"), ensure_ascii=False, indent=0)


main()
