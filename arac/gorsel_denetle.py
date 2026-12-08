# -*- coding: utf-8 -*-
"""GÖRSEL DENETİMİ — gorsel_*.js kayıtlarının lisans ve URL denetimi (veri yazmaz). LAB, 8 Aralık 2026.

Ölçer: zorunlu alanlar (SEMA-GORSEL-MADDE-0913: id·olay·url·baslik·lisans·gorsel_kaynak), lisans
jetonu kabul kümesinde mi (PD·PD-old-70·PD-old-100·PD-US·PD-art·CC0; CC BY/BY-SA = AÇIK SORU,
Emre kararı bekliyor), url yerel mi uzak mı, url ile gorsel_kaynak aynı dosyayı mı gösteriyor,
mükerrer id/url, `olay` günleri verilen kronoloji dosyalarında var mı, ve Commons'un BEYAN ettiği
lisans (tek toplu API isteği, dürüst User-Agent) kayıttaki jetonla uyuşuyor mu.

Kullanım: py -I arac/gorsel_denetle.py <gorsel.js> --kron <kronoloji.js>... [--ag] --cikti <md>
"""
import json, re, subprocess, sys, time, urllib.parse, urllib.request

KABUL = {"PD", "PD-old-70", "PD-old-100", "PD-US", "PD-art", "CC0"}
# Emre kararı (08.12.2026, MACAIR 8.5 aktarımı): CC BY ve CC BY-SA da kabul (atıf zorunlu).
KABUL_ATIFLI = re.compile(r"^CC-BY(-SA)?-\d\.\d$")
ZORUNLU = ["id", "olay", "url", "baslik", "lisans", "gorsel_kaynak"]
UA = "kronoatlas-gorsel-denetimi/1.0 (egitim amacli atlas; LAB)"


def js_oku(yol):
    kod = ("const vm=require('vm'),fs=require('fs');const w={};"
           "vm.runInNewContext(fs.readFileSync(process.argv[1],'utf8'),{window:w});"
           "process.stdout.write(JSON.stringify(w))")
    return json.loads(subprocess.run(["node", "-e", kod, yol], capture_output=True, check=True).stdout)


def dosya_adi(u):
    return urllib.parse.unquote((u or "").rsplit("/", 1)[-1]).replace("File:", "").replace(" ", "_")


def commons_lisans(adlar):
    sonuc = {}
    for i in range(0, len(adlar), 40):
        parti = adlar[i:i + 40]
        q = urllib.parse.urlencode({"action": "query", "format": "json", "prop": "imageinfo",
                                    "iiprop": "extmetadata", "iiextmetadatafilter": "LicenseShortName|License",
                                    "titles": "|".join("File:" + a for a in parti)})
        req = urllib.request.Request("https://commons.wikimedia.org/w/api.php?" + q, headers={"User-Agent": UA})
        with urllib.request.urlopen(req, timeout=30) as r:
            d = json.load(r)
        norm = {n["to"]: n["from"] for n in d["query"].get("normalized", [])}
        for p in d["query"]["pages"].values():
            ad = norm.get(p["title"], p["title"]).replace("File:", "").replace(" ", "_")
            md = (p.get("imageinfo") or [{}])[0].get("extmetadata", {})
            sonuc[ad] = (md.get("LicenseShortName", {}).get("value"), md.get("License", {}).get("value"),
                         "missing" in p)
        time.sleep(2)
    return sonuc


def esdeger(jeton, kisa, kod):
    j = (jeton or "").lower().replace("-", " ").replace("_", " ")
    k = ((kisa or "") + " " + (kod or "")).lower().replace("-", " ").replace("_", " ")
    if j.startswith("pd"):
        return "public domain" in k or k.strip().startswith("pd")
    if j == "cc0":
        return "cc0" in k
    return j in k


def main():
    g = sys.argv[1]
    kronlar = sys.argv[sys.argv.index("--kron") + 1:] if "--kron" in sys.argv else []
    kronlar = [k for k in kronlar if k.endswith(".js")]
    cikti = sys.argv[sys.argv.index("--cikti") + 1]
    ham = [r for v in js_oku(g).values() for r in v]
    # albüm (`gorseller:[…]`) alt görselleri üst kaydın id/olay/baslik'ını devralarak ayrı sayılır
    kayit = []
    for r in ham:
        if isinstance(r.get("gorseller"), list):
            for j, a in enumerate(r["gorseller"]):
                kayit.append({**{k: r[k] for k in ("olay", "baslik") if k in r}, **a, "id": f"{r.get('id')}#{j}"})
        else:
            kayit.append(r)
    dal = sys.argv[sys.argv.index("--dal") + 1] if "--dal" in sys.argv else None
    gunler = set()
    for k in kronlar:
        for v in js_oku(k).values():
            for r in v if isinstance(v, list) else []:
                if isinstance(r, dict) and r.get("t"):
                    gunler.add(r["t"])
    B, say = [], {}

    def bul(tur, r, m):
        B.append((tur, r.get("id", "?"), m)); say[tur] = say.get(tur, 0) + 1

    idler, urller = {}, {}
    for r in kayit:
        for a in ZORUNLU:
            if not r.get(a):
                bul("zorunlu-alan-bos", r, a)
        lis = r.get("lisans")
        lis = {k.lower(): k for k in KABUL}.get((lis or "").lower(), lis)
        if lis and lis not in KABUL:
            if not KABUL_ATIFLI.match(lis) and KABUL_ATIFLI.match(re.sub(r"\s+", "-", lis.strip())):
                bul("lisans-jeton-bicimi (boşluklu)", r, lis)
            elif not KABUL_ATIFLI.match(lis) and re.match(r"(?i)public domain", lis):
                bul("lisans-jeton-bicimi (serbest metin, PD)", r, lis)
            elif KABUL_ATIFLI.match(lis):
                if not (r.get("atif") or r.get("sanatci")):
                    bul("cc-by-atif-eksik", r, lis)
            else:
                bul("lisans-kabul-disi", r, lis)
        if re.match(r"https?://", r.get("url", "")):
            bul("url-uzak (sema yerel ister)", r, r["url"].split("/")[2])
        yerel = not re.match(r"https?://", r.get("url", ""))
        if yerel and dal and r.get("url"):
            if subprocess.run(["git", "cat-file", "-e", f"{dal}:{r['url']}"], capture_output=True).returncode:
                bul("yerel-dosya-dalda-yok", r, r["url"])
        if not yerel and dosya_adi(r.get("url")) != dosya_adi(r.get("gorsel_kaynak")) and "/thumb/" not in r.get("url", "") and "Special:FilePath" not in r.get("url", ""):
            bul("url-kaynak-farkli-dosya", r, f"{dosya_adi(r.get('url'))} ≠ {dosya_adi(r.get('gorsel_kaynak'))}")
        idler.setdefault(r.get("id"), []).append(1); urller.setdefault(r.get("url"), []).append(r.get("id"))
        for o in r.get("olay") if isinstance(r.get("olay"), list) else [r.get("olay")]:
            o = (o or "").split("|")[0]
            if o and kronlar and o not in gunler:
                bul("olay-gunu-kronolojide-yok", r, o)
    for i, v in idler.items():
        if len(v) > 1:
            B.append(("id-mukerrer", i, f"x{len(v)}")); say["id-mukerrer"] = say.get("id-mukerrer", 0) + 1
    for u, v in urller.items():
        if len(v) > 1:
            B.append(("url-mukerrer", ",".join(v), u)); say["url-mukerrer"] = say.get("url-mukerrer", 0) + 1
    ag_notu = "ağ denetimi yapılmadı (--ag yok)"
    if "--ag" in sys.argv:
        adlar = sorted({dosya_adi(r.get("gorsel_kaynak") or r.get("url")) for r in kayit})
        try:
            cl = commons_lisans(adlar)
            ag_notu = f"Commons API: {len(adlar)} dosya, {len(cl)} cevap"
            for r in kayit:
                ad = dosya_adi(r.get("gorsel_kaynak") or r.get("url"))
                kisa, kod, yok = cl.get(ad, (None, None, True))
                if yok:
                    bul("commons-dosya-yok", r, ad)
                elif not esdeger(r.get("lisans"), kisa, kod):
                    bul("lisans-commons-uyusmaz", r, f"kayıt {r.get('lisans')} ↔ Commons {kisa} ({kod})")
        except Exception as e:  # ağ hatası: ölçülemedi, temiz değil
            ag_notu = f"ÖLÇÜLEMEDİ: {e}"
    lis = {}
    for r in kayit:
        lis[r.get("lisans")] = lis.get(r.get("lisans"), 0) + 1
    out = [f"# Görsel denetimi — {g}", "", f"Kayıt {len(kayit)} · lisans dağılımı {json.dumps(lis, ensure_ascii=False)}",
           f"Kronoloji günleri: {len(gunler)} ({len(kronlar)} dosya) · {ag_notu}", "",
           "Özet: " + " · ".join(f"{k} {v}" for k, v in sorted(say.items())), "",
           "| bulgu | id | ayrıntı |", "|---|---|---|"]
    out += [f"| {t} | {i} | {str(m).replace('|', '/')} |" for t, i, m in B]
    with open(cikti, "w", encoding="utf-8") as f:
        f.write("\n".join(out) + "\n")
    print(out[2]); print(out[3]); print(out[5])
    return 2 if "ÖLÇÜLEMEDİ" in ag_notu else (1 if B else 0)


if __name__ == "__main__":
    sys.exit(main())
