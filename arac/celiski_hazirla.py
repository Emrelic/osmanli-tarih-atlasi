# -*- coding: utf-8 -*-
"""ÇELİŞKİ DOĞRULAMA HAZIRLIĞI (salt okur) — LAB, 9 Aralık 2026.
Bir çelişki/metin TSV'si (kimlik, url, alinti…) alır; her satır için:
  · atlasın o kimlikteki maddesi (devletler.js `kronoloji` + kronoloji/olaylar dosyaları) — t, b, d, kaynak
  · TDV sayfası ham indirilir (istekler arası 4 sn, dürüst UA, 403/429'da durur), alıntı ham metinde
    birebir (boşluk/tırnak normalize) var mı
Çıktı: JSON (ajanların hükmü için paket). Kullanım:
  py -I arac/celiski_hazirla.py <tsv> --ham <klasör> --cikti <json>
"""
import csv, html, json, os, re, subprocess, sys, time, urllib.request, urllib.error

KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
UA = "kronoatlas-kaynak-denetimi/1.0 (egitim amacli atlas; dusuk hiz; LAB)"
arg = lambda a: sys.argv[sys.argv.index(a) + 1]


def norm(s):
    s = html.unescape(s or "").replace("’", "'").replace("‘", "'").replace("“", '"').replace("”", '"')
    return re.sub(r"\s+", " ", s).strip().lower()


def metin(h):
    h = re.sub(r"<(script|style)[^>]*>.*?</\1>", " ", h, flags=re.S)
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", h)))


def indir(url, ham):
    slug = url.rstrip("/").split("/")[-1]
    yol = os.path.join(ham, re.sub(r"[^a-z0-9-]", "_", slug) + ".html")
    if os.path.exists(yol):
        return open(yol, encoding="utf-8").read()
    time.sleep(4)
    try:
        with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": UA}), timeout=30) as r:
            t = r.read().decode("utf-8", "replace")
    except urllib.error.HTTPError as e:
        if e.code in (403, 429, 503):
            raise SystemExit(f"DURDU: {url} HTTP {e.code}")
        return None
    if re.search(r"<title>\s*Arama", t):
        return None
    open(yol, "w", encoding="utf-8").write(t)
    return t


def atlas_maddeleri(kimlikler):
    kod = ("const vm=require('vm'),fs=require('fs'),p=require('path');const K=new Set(JSON.parse(process.argv[2]));const o={};"
           "const d=p.join(process.argv[1],'data');for(const f of fs.readdirSync(d)){if(!/^(devletler|olaylar|kronoloji)/.test(f)||!f.endsWith('.js'))continue;"
           "const w={};try{vm.runInNewContext(fs.readFileSync(p.join(d,f),'utf8'),{window:w})}catch(e){continue}"
           "for(const k in w){const a=w[k];if(!Array.isArray(a))continue;for(const r of a){if(r&&K.has(r.kimlik))o[r.kimlik]={dosya:f,t:r.t,b:r.b,d:r.d,kaynak:r.kaynak};"
           "if(r&&Array.isArray(r.kronoloji))for(const m of r.kronoloji)if(m&&K.has(m.kimlik))o[m.kimlik]={dosya:f+'#'+r.id,t:m.t,b:m.b,d:m.d,kaynak:m.kaynak}}}}"
           "process.stdout.write(JSON.stringify(o))")
    r = subprocess.run(["node", "-e", kod, KOK, json.dumps(sorted(kimlikler))], capture_output=True)
    return json.loads(r.stdout.decode("utf-8"))


def main():
    satirlar = list(csv.DictReader(open(sys.argv[1], encoding="utf-8"), delimiter="\t"))
    ham = arg("--ham"); os.makedirs(ham, exist_ok=True)
    atlas = atlas_maddeleri({s["kimlik"] for s in satirlar})
    sayfa = {}
    for s in satirlar:
        u = s["url"]
        if u and u.startswith("http") and u not in sayfa:
            h = indir(u, ham) if "islamansiklopedisi" in u else None
            sayfa[u] = norm(metin(h)) if h else None
    paket = []
    for i, s in enumerate(satirlar, 1):
        tx = sayfa.get(s["url"])
        al = norm(s.get("alinti"))
        var = None if tx is None else (al in tx if al else None)
        # birebir yoksa en uzun ortak parçayı bul (kısaltılmış alıntı)
        kismi = None
        if tx and al and not var:
            parcalar = [p for p in re.split(r"[;,()…]| \.\.\. ", al) if len(p.strip()) > 25]
            kismi = sum(p.strip() in tx for p in parcalar), len(parcalar)
        baglam = None
        if tx and al and var:
            j = tx.find(al); baglam = tx[max(0, j - 300): j + len(al) + 300]
        paket.append({"no": i, **s, "atlas": atlas.get(s["kimlik"]), "sayfa_okundu": tx is not None,
                      "alinti_hamda_birebir": var, "alinti_parca": kismi, "ham_baglam": baglam})
    json.dump(paket, open(arg("--cikti"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    from collections import Counter
    print("satır", len(paket), "· sayfa", len(sayfa), "· okunan", sum(v is not None for v in sayfa.values()))
    print("alıntı birebir:", Counter(str(p["alinti_hamda_birebir"]) for p in paket))
    print("atlas maddesi bulunamayan:", sum(p["atlas"] is None for p in paket))


if __name__ == "__main__":
    main()
