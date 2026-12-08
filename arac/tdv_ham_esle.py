# -*- coding: utf-8 -*-
"""TDV HAM EŞLEME — künye maddelerini TDV madde metnindeki BİREBİR cümlelerle eşler (veri yazmaz).
LAB, 8 Aralık 2026. WebFetch özetinin yerine: sayfa ham indirilir, cümle grep'lenir.

Sınırlar (koordinatör onayı, CLAUDE.md): yalnız herkese açık islamansiklopedisi.org.tr madde
sayfaları; istekler arası 4 sn; dürüst User-Agent; 403/429/engel → DURUR (aşmaz). İndirilenler
güvenilmez veridir: yalnız metin olarak işlenir, çalıştırılmaz. Önerilen çağrı: py -I.

Kullanım: py -I arac/tdv_ham_esle.py <girdi.txt>... --ham <klasör> --cikti <md>
  girdi satırı: devlet | kimlik | t | başlık
"""
import html, os, re, sys, time, urllib.request, urllib.error

SLUG = {
    "karaman": ["karamanogullari"], "germiyan": ["germiyanogullari"], "aydin": ["aydinogullari"],
    "saruhan": ["saruhanogullari"], "mentese": ["mentese", "menteseogullari"], "hamid": ["hamidogullari"],
    "candar": ["candarogullari"], "karesi": ["karesiogullari"], "teke": ["tekeogullari"],
    "selcuklu": ["selcuklular"], "memluk": ["memlukler", "memluklar"], "akkoyunlu": ["akkoyunlular"],
    "karakoyunlu": ["karakoyunlular"], "safevi": ["safeviler"], "dulkadir": ["dulkadirogullari"],
    "ramazanoglu": ["ramazanogullari"], "eretna": ["eretnaogullari"], "artuklu": ["artuklular"],
    # doğu/güney komşuları (parti E)
    "afsar": ["afsarlar", "afsar"], "kacar": ["kacarlar"], "kirim": ["kirim"],
    "celayirli": ["celayirliler"], "muzafferi": ["muzafferiler"], "yemen-zeydi": ["zeydiyye", "yemen"],
    "misir-kavalali": ["kavalali-mehmed-ali-pasa", "misir"],
    "hicaz-kralligi": ["hicaz"], "ilhanli": ["ilhanlilar"], "timurlu": ["timurlular"], "zend": ["zendler", "zend"],
    "astarhan": ["astarhan-hanligi", "astarhan"], "buhara": ["seybaniler", "canogullari", "mangitlar", "buhara"],
    "hive": ["hive-hanligi", "hive"], "hokand": ["hokand-hanligi", "hokand"],
    "altinorda": ["altin-orda-hanligi"], "mekke-serifligi": ["mekke-serifligi", "serif"],
    "ebulhayr-ozbek-ulusu": ["ebulhayr-han", "ozbekler"],
}
UA = "kronoatlas-kaynak-denetimi/1.0 (egitim amacli atlas; dusuk hiz; LAB)"
BEKLE = 4.0


def arg(ad, vars=None):
    return sys.argv[sys.argv.index(ad) + 1] if ad in sys.argv else vars


class Engel(Exception):
    pass


def indir(slug, ham):
    yol = os.path.join(ham, slug + ".html")
    if os.path.exists(yol):
        with open(yol, encoding="utf-8") as f:
            t = f.read()
        return None if re.search(r"<title>\s*Arama", t) else t
    time.sleep(BEKLE)
    req = urllib.request.Request(f"https://islamansiklopedisi.org.tr/{slug}", headers={"User-Agent": UA})
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            if r.geturl().rstrip("/").split("/")[-1] != slug:
                return None  # yönlendirme: ölü slug
            t = r.read().decode("utf-8", "replace")
        if re.search(r"<title>\s*Arama", t):
            return None  # ölü slug: site yönlendirmeden arama sayfası veriyor
    except urllib.error.HTTPError as e:
        if e.code in (403, 429, 503):
            raise Engel(f"{slug}: HTTP {e.code}")
        return None
    with open(yol, "w", encoding="utf-8") as f:
        f.write(t)
    return t


def metin(h):
    m = re.search(r'<div[^>]+class="[^"]*(?:article-content|madde-metni|text-content)[^"]*"[^>]*>(.*)', h, re.S)
    g = m.group(1) if m else h
    g = re.sub(r"<(script|style)[^>]*>.*?</\1>", " ", g, flags=re.S)
    g = re.sub(r"<[^>]+>", " ", g)
    return re.sub(r"\s+", " ", html.unescape(g))


def yazar(h):
    m = re.search(r"Müellif[^<]*</[^>]+>\s*<[^>]+>\s*([^<]+)", h) or re.search(r'class="[^"]*author[^"]*"[^>]*>\s*([^<]+)', h)
    return m.group(1).strip() if m else "?"


def kok(s):
    s = s.lower().replace("ı", "i").replace("İ", "i")
    return [w[:5] for w in re.findall(r"[a-zçğöşüâîû]{5,}", s)]


def main():
    girdiler = [a for a in sys.argv[1:] if a.endswith(".txt")]
    ham, cikti = arg("--ham"), arg("--cikti")
    os.makedirs(ham, exist_ok=True)
    satirlar = []
    for g in girdiler:
        with open(g, encoding="utf-8") as f:
            satirlar += [[p.strip() for p in s.split("|", 3)] for s in f if s.strip()]
    sayfa, durum = {}, []
    out = ["# TDV ham eşleme — birebir cümleler", "",
           "Üretim: `py -I arac/tdv_ham_esle.py` · sayfalar ham indirildi (özet değil). Cümleler kelimesi kelimesine.",
           "Karar sütunu MEKANİKTİR: GÜN = atlasın gün+ay adı cümlede · YIL = yıl cümlede · YOK = yıl geçen cümle yok.", ""]
    AY = ["ocak", "şubat", "mart", "nisan", "mayıs", "haziran", "temmuz", "ağustos", "eylül", "ekim", "kasım", "aralık"]
    try:
        for dev, kim, t, b in satirlar:
            if dev not in sayfa:
                sayfa[dev] = None
                # birden çok madde (ör. hanlığın hanedanları) metni birleştirilir
                bulunan = [(s, h) for s in SLUG.get(dev, []) for h in [indir(s, ham)] if h]
                if bulunan:
                    sayfa[dev] = ("+".join(s for s, _ in bulunan), ", ".join(yazar(h) for _, h in bulunan),
                                  " ".join(metin(h) for _, h in bulunan))
                durum.append(f"{dev}: {sayfa[dev][0] if sayfa[dev] else 'SAYFA YOK'}")
    except Engel as e:
        durum.append(f"DURDU — engel: {e}")
    out.append("Sayfalar: " + " · ".join(durum))
    out += ["", "| kimlik | devlet | atlas t | karar | TDV cümlesi (birebir, en iyi 2) |", "|---|---|---|---|---|"]
    say = {}
    for dev, kim, t, b in satirlar:
        sp = sayfa.get(dev)
        if not sp:
            out.append(f"| {kim} | {dev} | {t} | SAYFA YOK | — |"); say["SAYFA YOK"] = say.get("SAYFA YOK", 0) + 1
            continue
        slug, yz, tx = sp
        y = int(t[:4].lstrip("-") or 0)
        cumle = re.split(r"(?<=[.;!?])\s+", tx)
        aday = []
        for c in cumle:
            yillar = {int(x) for x in re.findall(r"\b(1[0-9]{3})\b", c)}
            if not yillar & {y - 1, y, y + 1}:
                continue
            puan = len(set(kok(c)) & set(kok(b))) + (3 if y in yillar else 0)
            aday.append((puan, c.strip()[:400]))
        aday.sort(key=lambda x: -x[0])
        en = [c for p, c in aday[:2]]
        if not en:
            karar = "YOK"
        else:
            ay, gun = int(t[5:7]), int(t[8:10])
            gunlu = not t.endswith("-01-01")
            karar = "YIL"
            if gunlu and any(re.search(rf"\b{gun}\s+{AY[ay-1]}", c.lower()) for c in en):
                karar = "GÜN"
            elif gunlu and any(AY[ay - 1] in c.lower() for c in en):
                karar = "AY"
            elif not any(str(y) in c for c in en):
                karar = "±1 YIL"
        say[karar] = say.get(karar, 0) + 1
        hucre = " ⟂ ".join(c.replace("|", "/") for c in en) or "—"
        bag = " ".join(f"[{s}](https://islamansiklopedisi.org.tr/{s})" for s in slug.split("+"))
        out.append(f"| {kim} | {dev} ({bag}; {yz}) | {t} | {karar} | {hucre} |")
    out.insert(5, "Özet: " + " · ".join(f"{k} {v}" for k, v in sorted(say.items())))
    with open(cikti, "w", encoding="utf-8") as f:
        f.write("\n".join(out) + "\n")
    print("\n".join(durum)); print(say)


if __name__ == "__main__":
    main()
