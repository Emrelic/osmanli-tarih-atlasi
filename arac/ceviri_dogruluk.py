"""ÇEVİRİ DOĞRULUK ÖLÇÜM ARACI (CEVIRI-DOGRULUK-1223) — modelsiz, hızlı. Yöntem: denetim/CEVIRI-DOGRULUK-1223/YONTEM.md

Türkçe kaynak (arac/ceviri.py cikar(): node çıkarıcısı, önbellekli) ile data/ceviri_<dil>_<tür>*.js
kayıtlarını otomatik kurallarla karşılaştırır. Veriye YAZMAZ; yalnız denetim/ altına çıktı verir.

  py arac/ceviri_dogruluk.py tara  --dil en | --hepsi     # → <dil>.tsv (+ ozet.tsv, --hepsi)
  py arac/ceviri_dogruluk.py ornek --dil en --n 150 --seed 1223   # → <dil>-ornek.json
  py arac/ceviri_dogruluk.py tablo                        # dil × tür kayıt sayısı (YONTEM tablosu)

Kayıt kimliği: arayüz = metnin kendisi · devlet = devlet id · olay = <dizi>:<t>:<sıra>#b|#d (alan).
Tür: arayuz | devlet | olay_b (başlık) | olay_d (detay). Ek okuma kartları çevrilmez (tablo gösterir).
Çıkış: 0 tamam · 2 ölçülemedi.
"""
import argparse, collections, json, os, random, re, sys, time

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import ceviri as C  # noqa: E402

CIKTI = os.path.join(C.KOK, "denetim", "CEVIRI-DOGRULUK-1223")
DILLER = [d for d, _ in C.DILLER if d != "tr"]
TUR_ALAN = ("arayuz", "devlet", "olay_b", "olay_d")

ARALIK = {
    "latin": [(0x41, 0x5A), (0x61, 0x7A), (0xC0, 0x24F), (0x1E00, 0x1EFF)],
    "kiril": [(0x400, 0x52F)], "arap": [(0x600, 0x6FF), (0x750, 0x77F), (0xFB50, 0xFDFF), (0xFE70, 0xFEFF)],
    "yunan": [(0x370, 0x3FF), (0x1F00, 0x1FFF)], "gürcü": [(0x10A0, 0x10FF)], "ermeni": [(0x530, 0x58F)],
    "deva": [(0x900, 0x97F)], "bengal": [(0x980, 0x9FF)], "hangul": [(0xAC00, 0xD7AF), (0x1100, 0x11FF)],
    "ibrani": [(0x590, 0x5FF), (0xFB1D, 0xFB4F)], "kana": [(0x3040, 0x30FF)], "han": [(0x4E00, 0x9FFF), (0x3400, 0x4DBF)],
}
BEKLENEN = {"ar": "arap", "fa": "arap", "ur": "arap", "ps": "arap", "ru": "kiril", "uk": "kiril", "bg": "kiril",
            "el": "yunan", "ka": "gürcü", "hy": "ermeni", "hi": "deva", "bn": "bengal", "ko": "hangul",
            "ja": "han", "zh": "han", "he": "ibrani", "sr": "kiril",
            "ro": "latin", "hu": "latin", "uz": "latin"}   # latin varsayılandır; yeni diller açıkça yazıldı
CJK = {"ja", "zh", "ko"}
HARF = re.compile(r"[^\W\d_]", re.U)
TR_HARF = re.compile(r"[şğıİŞĞ]")
TR_KELIME = re.compile(r"\b(tarafından|olarak|sonra|ancak|fakat|yılında|üzerine|ardından|sırasında|hükümdar[a-zıüş]*|"
                       r"kuşatma[a-zıüş]*|antlaşma[a-zıüş]*|savaş[a-zıüş]*|devlet[a-zıüş]*|ile birlikte)\b", re.I)
ARTIK = re.compile(r"as an ai|language model|here is the translation|here's the translation|^\s*(çeviri|translation|"
                   r"traducción|traduction|übersetzung)\s*:|\bnote\s*:|\(note:|```|i cannot|i can't translate|"
                   r"i'm sorry|\[çeviri|<think>|<çeviri>", re.I | re.M)

RAKAM = {}
for _bas in (0x660, 0x6F0, 0x966, 0x9E6, 0xFF10):
    for _i in range(10):
        RAKAM[_bas + _i] = str(_i)
KANJI = {"〇": "0", "○": "0", "一": "1", "二": "2", "三": "3", "四": "4", "五": "5", "六": "6", "七": "7", "八": "8", "九": "9"}
KANJI_DIZI = re.compile("[〇○一二三四五六七八九]{3,4}")


def rakam_norm(s):
    s = s.translate(RAKAM)
    return KANJI_DIZI.sub(lambda m: "".join(KANJI[c] for c in m.group(0)), s)


def yazi_payi(s, ad):
    top = sum(1 for c in s if HARF.match(c))
    if not top:
        return 0.0, 0
    r = ARALIK[ad]
    n = sum(1 for c in s if any(a <= ord(c) <= b for a, b in r))
    return n / top, top


def yabanci_betik(s, dil):
    bek = BEKLENEN.get(dil, "latin")
    izin = {bek} | ({"kana", "han"} if dil == "ja" else set())
    sonuc = collections.Counter()
    for c in s:
        o = ord(c)
        if o < 0x250 or o in (0x964, 0x965):   # devanagari dandası Bengalce/Hintçede ortak noktalama
            continue
        for ad, rr in ARALIK.items():
            if ad in izin or ad == "latin":
                continue
            if any(a <= o <= b for a, b in rr):
                sonuc[ad] += 1
                break
    return sonuc


def yilsayi(s):
    s = rakam_norm(s)
    yil = collections.Counter(re.findall(r"(?<![\d.,])\d{4}(?![\d])(?![.,]\d)", s))
    sayi = collections.Counter(x for x in re.findall(r"(?<![\d.,])\d{1,3}(?:[.,\s]\d{3})*(?:[.,]\d+)?(?![\d])", s)
                               if len(re.sub(r"\D", "", x)) >= 2)
    return yil, sayi


def tokenlar(s):
    return re.findall(r"(?:[^\W\d_]|[\u0900-\u0DFF\u064B-\u065F])+", s.lower(), re.U)


def yertutucu(s):
    return (collections.Counter(re.findall(r"\{[^{}]*\}", s)), collections.Counter(re.findall(r"</?[A-Za-z][^<>]*>", s)),
            collections.Counter(re.findall(r"&[#A-Za-z0-9]+;", s)))


def kontrol(dil, tur, tr, ce):
    """[(kural, ciddiyet, kaynak_parca, ceviri_parca)]"""
    b = []
    kisa = lambda s: s[:90].replace("\t", " ").replace("\n", " ")

    def ek(k, c, kp=None, cp=None):
        b.append((k, c, kisa(tr if kp is None else kp), kisa(ce if cp is None else cp)))
    if not ce or not ce.strip():
        ek("bos", "yuksek")
        return b
    ts, cs = len(tr.strip()), len(ce.strip())
    if ts >= 12:
        oran = cs / ts
        lo, hi = ((0.12, 1.6) if dil in CJK else (0.3, 3.6))
        if oran < lo:
            ek("cok_kisa", "yuksek" if oran < lo * 0.6 else "orta")
        elif oran > hi:
            ek("cok_uzun", "yuksek" if oran > hi * 1.5 else "orta")
    if ce.strip() == tr.strip() and ts >= 3:
        harfli = bool(TR_HARF.search(tr)) or bool(re.search(r"[öüç]", tr, re.I)) or len(tr.split()) >= 4
        ek("cevrilmemis", "yuksek" if harfli and ts > 25 else "dusuk")
    elif dil != "az" and ts >= 20:
        tk = tokenlar(ce)
        if tk:
            tr_say = sum(1 for t in tk if re.search(r"[ığ]", t))
            kel = len(TR_KELIME.findall(ce))
            if (tr_say >= 3 and tr_say / len(tk) >= 0.15) or kel >= 3:
                ek("turkce_kalinti", "yuksek" if kel >= 3 else "orta")
    y1, n1 = yilsayi(tr)
    y2, n2 = yilsayi(ce)
    eksikyil = [y for y in y1 if y not in y2]
    if eksikyil:
        ek("yil_kaybi", "yuksek", cp="eksik: " + ",".join(sorted(eksikyil)) + " | " + ce)
    fazla = [y for y in y2 if y not in y1]
    if fazla:
        ek("yil_degisimi" if y1 else "yil_eklenmis", "yuksek" if eksikyil else "orta",
           cp="fazla: " + ",".join(sorted(fazla)) + " | " + ce)
    norm = lambda x: re.sub(r"\D", "", x)
    s1 = {norm(x) for x in n1} - {norm(y) for y in y1}
    s2 = {norm(x) for x in n2} | {norm(x) for x in y2}
    kay = [x for x in s1 if x not in s2]
    if len(kay) >= 2 or (kay and len(s1) == 1 and ts > 60):
        ek("sayi_kaybi", "orta" if len(kay) >= 2 else "dusuk", cp="eksik: " + ",".join(sorted(kay)) + " | " + ce)
    if yertutucu(tr) != yertutucu(ce):
        ek("yertutucu_etiket", "yuksek")
    bek = BEKLENEN.get(dil, "latin")
    if ts >= 15:
        ceb = ce
        if bek != "latin":
            trt = set(tokenlar(tr))
            ceb = re.sub("[A-Za-zÀ-ɏ]+", lambda m: "" if m.group(0).lower() in trt or len(m.group(0)) <= 2 else m.group(0), ce)
        pay, top = yazi_payi(ceb, bek)
        if dil == "ja":
            kp, _ = yazi_payi(ceb, "kana")
            if top >= 10 and kp + pay < 0.5:
                ek("betik_uyumsuz", "yuksek")
            elif top >= 15 and kp == 0 and len(ce) > 25:
                ek("betik_kana_yok", "orta")
        elif dil == "zh":
            if top >= 8 and pay < 0.5:
                ek("betik_uyumsuz", "yuksek")
            if yazi_payi(ceb, "kana")[0] > 0.05:
                ek("betik_kana_zh", "orta")
        elif top >= 8 and pay < 0.5:
            ek("betik_uyumsuz", "yuksek")
    yb = yabanci_betik(ce, dil)
    if sum(yb.values()) >= 3:
        ek("yabanci_betik", "orta", cp=",".join("%s:%d" % kv for kv in yb.items()) + " | " + ce)
    tk = tokenlar(ce) if dil not in CJK else []
    if tk:
        g3 = lambda t: collections.Counter(zip(t, t[1:], t[2:]))
        c3 = g3(tk).most_common(1)
        t3 = g3(tokenlar(tr)).most_common(1)
        if c3 and c3[0][1] >= 4 and c3[0][1] > (t3[0][1] if t3 else 0) + 2:
            ek("tekrar_kelime", "yuksek", cp="%s x%d | %s" % (" ".join(c3[0][0]), c3[0][1], ce))
        pat = r"\b(\w{2,})(?:\W+\1\b){3,}"
        if re.search(pat, ce, re.I | re.U) and not re.search(pat, tr, re.I | re.U):
            ek("tekrar_ardisik", "yuksek")
    elif re.search(r"(.{2,4})\1{5,}", ce) and not re.search(r"(.{2,4})\1{5,}", tr):
        ek("tekrar_ardisik", "yuksek")
    if re.search(r"([^\W\d_\s\-–—.…·*=])\1{7,}", ce):
        ek("harf_tekrari", "yuksek")
    if ARTIK.search(ce) and not ARTIK.search(tr):
        ek("model_artigi", "yuksek")
    if ce[:1] in "\"“«" and tr[:1] not in "\"“«'" and ce[-1:] in "\"”»" and ce.count('"') == 2:
        ek("sarmal_tirnak", "dusuk")
    return b


def kaynaklar():
    t0 = time.time()
    j = C.cikar()
    return {tur: C.turkce(j, tur) for tur in C.TURLER}, time.time() - t0


def kayitlar(dil):
    """[(kimlik#alan, tür, çeviri, özet, id, alan)]"""
    out = []
    for tur in C.TURLER:
        for id_, r in C.oku(dil, tur).items():
            if tur == "olay":
                for a in ("b", "d"):
                    if r.get(a):
                        out.append((id_ + "#" + a, "olay_" + a, r[a][0], r[a][1], id_, a))
            else:
                out.append((id_, tur, r[0], r[1], id_, "m" if tur == "arayuz" else "ad"))
    return out


def trbul(kaynak, tur, id_, alan):
    r = kaynak["olay" if tur.startswith("olay") else tur].get(id_, {}).get(alan)
    if r is None and tur == "arayuz":
        # arayüzde kimlik = Türkçe metnin kendisi: çıkarıcının artık aday saymadığı (tek sözcük: ay adı, şablonu
        # değişmiş, kısa etiket) anahtarın Türkçesi yine kendisidir; boş bırakmak onu doğrulanamaz yapıyordu.
        return id_
    return r


def tara_dil(dil, kaynak):
    kay = kayitlar(dil)
    bayrak, bayat, yetim = [], 0, 0
    sayac = collections.Counter()
    for kid, tur, ce, oz, id_, alan in kay:
        sayac[tur] += 1
        tr = trbul(kaynak, tur, id_, alan)
        if tr is None:
            yetim += 1
            continue
        if C.ozet(tr) != oz:
            bayat += 1
            continue
        for k, c, kp, cp in kontrol(dil, tur, tr, ce):
            bayrak.append((kid, tur, k, c, kp, cp))
    return kay, bayrak, bayat, yetim, sayac


SIRA = {"yuksek": 0, "orta": 1, "dusuk": 2}


def tara(dil, kaynak):
    t0 = time.time()
    kay, bayrak, bayat, yetim, sayac = tara_dil(dil, kaynak)
    os.makedirs(CIKTI, exist_ok=True)
    bayrakli = len({b[0] for b in bayrak})
    kd = collections.Counter(b[2] for b in bayrak)
    cd = collections.Counter(b[3] for b in bayrak)
    ozet = ("# dil=%s kayit=%d (arayuz %d, devlet %d, olay_b %d, olay_d %d) bayat_atlanan=%d yetim=%d bayrakli_kayit=%d "
            "oran=%.2f%% yuksek=%d orta=%d dusuk=%d sure=%.1fs | %s") % (
        dil, len(kay), sayac["arayuz"], sayac["devlet"], sayac["olay_b"], sayac["olay_d"], bayat, yetim, bayrakli,
        100.0 * bayrakli / max(1, len(kay)), cd["yuksek"], cd["orta"], cd["dusuk"], time.time() - t0,
        " ".join("%s=%d" % kv for kv in kd.most_common()))
    bayrak.sort(key=lambda b: (SIRA[b[3]], b[2], b[0]))
    with open(os.path.join(CIKTI, dil + ".tsv"), "w", encoding="utf-8") as f:
        f.write(ozet + "\n")
        f.write("kayit_id\ttur\tkural\tciddiyet\tkaynak_parca\tceviri_parca\n")
        for b in bayrak:
            f.write("\t".join(x.replace("\t", " ").replace("\n", " ") for x in b) + "\n")
    print(ozet)
    return dil, len(kay), bayrakli, cd, kd


def ornek(dil, n, seed, kaynak):
    kay, bayrak, _, _, _ = tara_dil(dil, kaynak)
    kdx = {k[0]: k for k in kay}
    if n == 0:
        return parti(dil, kay, bayrak, kaynak)
    rng = random.Random("%s-%s" % (seed, dil))
    secili, goruldu = [], set()
    bayrak.sort(key=lambda b: (SIRA[b[3]], rng.random()))
    for b in bayrak:
        if len(secili) >= n:
            break
        if b[0] not in goruldu and not (b[3] == "dusuk" and len(secili) >= n // 2):
            goruldu.add(b[0])
            secili.append((b[0], b[2] + "/" + b[3]))
    kalan = n - len(secili)
    havuz = collections.defaultdict(list)
    for kid, tur, ce, oz, id_, alan in kay:
        if kid not in goruldu:
            havuz[tur].append(kid)
    if kalan > 0:
        toplam = sum(len(v) for v in havuz.values()) or 1
        kota = {t: max(int(round(kalan * 0.1)), int(kalan * len(v) / toplam)) for t, v in havuz.items()}
        for t in sorted(havuz):
            v = havuz[t]
            rng.shuffle(v)
            for kid in v[:kota[t]]:
                if len(secili) >= n:
                    break
                secili.append((kid, ""))
    liste = []
    for kid, nedeni in secili[:n]:
        _, tur, ce, oz, id_, alan = kdx[kid]
        liste.append({"id": kid, "tur": tur, "tr": trbul(kaynak, tur, id_, alan) or "", "ceviri": ce, "bayrak": nedeni})
    os.makedirs(CIKTI, exist_ok=True)
    with open(os.path.join(CIKTI, dil + "-ornek.json"), "w", encoding="utf-8") as f:
        json.dump(liste, f, ensure_ascii=False, indent=1)
    print("%s: %d örnek (bayraklı %d)" % (dil, len(liste), sum(1 for x in liste if x["bayrak"])))


PARTI = 40
TUR_SIRA = {"arayuz": 0, "devlet": 1, "olay_b": 2, "ekokuma": 3, "olay_d": 4}   # ek okuma çevrilmediği için kayıt yok


def parti(dil, kay, bayrak, kaynak):
    """ornek --n 0: örneklem YOK; bayraklılar önce, sonra arayüz→devlet→başlık→(ek okuma)→detay; ~40'lık parti dosyaları."""
    nedeni = {}
    for b in sorted(bayrak, key=lambda b: (SIRA[b[3]], b[2])):
        nedeni.setdefault(b[0], b[2] + "/" + b[3])
    sirali = sorted(kay, key=lambda k: (k[0] not in nedeni, TUR_SIRA[k[1]], k[0]))
    os.makedirs(CIKTI, exist_ok=True)
    for f in os.listdir(CIKTI):
        if f.startswith(dil + "-parti-"):
            os.remove(os.path.join(CIKTI, f))
    yetim = [k for k in sirali if not trbul(kaynak, k[1], k[4], k[5])]
    yol = os.path.join(CIKTI, dil + "-yetim.json")
    if os.path.exists(yol):
        os.remove(yol)
    if yetim:   # Türkçe kaynağı silinmiş kayıt (olay kimliği artık yok): doğrulanamaz, partiye girmez
        with open(yol, "w", encoding="utf-8") as f:
            json.dump([{"id": k[0], "tur": k[1], "ceviri": k[2]} for k in yetim], f, ensure_ascii=False, indent=0)
    sirali = [k for k in sirali if trbul(kaynak, k[1], k[4], k[5])]
    adet = 0
    for i in range(0, len(sirali), PARTI):
        liste = [{"id": k[0], "tur": k[1], "tr": trbul(kaynak, k[1], k[4], k[5]) or "", "ceviri": k[2],
                  "bayrak": nedeni.get(k[0], "")} for k in sirali[i:i + PARTI]]
        with open(os.path.join(CIKTI, "%s-parti-%03d.json" % (dil, i // PARTI + 1)), "w", encoding="utf-8") as f:
            json.dump(liste, f, ensure_ascii=False, indent=0)
        adet += 1
    print("%s: %d kayıt (bayraklı %d) → %d parti; yetim %d; boş tr %d" % (
        dil, len(sirali), len(nedeni), adet, len(yetim), sum(1 for k in sirali if not trbul(kaynak, k[1], k[4], k[5]))))


def tablo(kaynak):
    print("dil\t" + "\t".join(TUR_ALAN) + "\tekokuma")
    print("tr(kaynak)\t%d\t%d\t%d\t%d\t?" % (len(kaynak["arayuz"]), len(kaynak["devlet"]),
          sum(1 for v in kaynak["olay"].values() if "b" in v), sum(1 for v in kaynak["olay"].values() if "d" in v)))
    for dil in DILLER:
        c = collections.Counter(k[1] for k in kayitlar(dil))
        print("%s\t%d\t%d\t%d\t%d\t0" % (dil, c["arayuz"], c["devlet"], c["olay_b"], c["olay_d"]))


TR_AYIRT = re.compile(r"[çğıöşüÇĞİÖŞÜ]|\b(ve|ile|bir|için|yok|var|gün|yıl|madde|harita|devlet|olay|göster|gizle|kapat|aç|bu|şu)\b")
DIZGE = re.compile(r'"((?:[^"\\]|\\.)*)"|\'((?:[^\'\\]|\\.)*)\'|`((?:[^`\\$]|\\.)*)`')
AYRAC = re.compile(r"(\s*(?:: |, | · | — | \| |\(|\)|: ?$)\s*)")
SABLON = re.compile(r"\d+(?:[.,]\d+)*")
ATLA_DOSYA = {"ceviri.js", "marka.js", "uye_adi.js"}


def sozluk_bul(s, A):
    """js/ceviri.js sozlukBul özeti (anahtar, rakam şablonu, '(N)' eki, ayraçla parçalı)."""
    def tek(x):
        if x in A:
            return True
        return bool(SABLON.search(x)) and SABLON.sub("#", x) in A
    if tek(s):
        return True
    m = re.match(r"^(.*\S)\s*\((\d+)\)$", s)
    if m and tek(m.group(1)):
        return True
    p = AYRAC.split(s)
    if len(p) < 2:
        return False
    return all(i % 2 == 1 or not re.search(r"[A-Za-zÇĞİÖŞÜçğıöşü]", x) or tek(x.strip()) for i, x in enumerate(p))


def gorunur():
    """index.html + js/*.js içindeki Türkçe görünür metinler → arayüz sözlüğünde var mı? CEVIRISIZ-GORUNUR.tsv"""
    j = C.cikar()
    aday = set(j["arayuz"])
    dilA = {d: C.oku(d, "arayuz") for d in DILLER}
    en = dilA.get("en", {})
    satirlar = []
    yol = os.path.join(C.KOK, "index.html")
    html = open(yol, encoding="utf-8").read()
    for i, sat in enumerate(html.split("\n"), 1):
        if "<script" in sat and "src=" in sat:
            continue
        for m in re.finditer(r">([^<>]+)<", sat):
            satirlar.append(("index.html", i, m.group(1), "metin"))
        for m in re.finditer(r'\s(?:title|placeholder|aria-label|data-ipucu|alt)="([^"]*)"', sat):
            satirlar.append(("index.html", i, m.group(1), "nitelik"))
        if "<title>" in sat:
            satirlar.append(("index.html", i, re.sub(r"<[^>]+>", "", sat), "baslik"))
    for ad in sorted(os.listdir(os.path.join(C.KOK, "js"))):
        if not ad.endswith(".js") or ad in ATLA_DOSYA:
            continue
        blok = False
        for i, sat in enumerate(open(os.path.join(C.KOK, "js", ad), encoding="utf-8").read().split("\n"), 1):
            s = sat.strip()
            if blok:
                blok = "*/" not in s
                continue
            if s.startswith("/*"):
                blok = "*/" not in s
                continue
            if not s or s.startswith("//") or re.search(r"console\.(log|warn|error|info|debug)|throw |new Error", s):
                continue
            kod = re.sub(r"\s//\s.*$", "", s)
            for m in DIZGE.finditer(kod):
                v = next(g for g in m.groups() if g is not None)
                if re.search(r"[<>]", v):
                    for p in re.split(r"<[^>]*>", v):
                        satirlar.append(("js/" + ad, i, p, "js"))
                else:
                    satirlar.append(("js/" + ad, i, v, "js"))
    goruldu, cikti = set(), []
    for dosya, i, ham, tur in satirlar:
        s = re.sub(r"&nbsp;", " ", ham).replace("&amp;", "&").replace("&lt;", "<").replace("&gt;", ">").replace("&quot;", '"')
        s = re.sub(r"\s+", " ", s).strip()
        if len(s) < 3 or len(s) > 400 or (dosya, i, s) in goruldu or not TR_AYIRT.search(s):
            continue
        if (" " not in s and not re.search(r"[çğıöşüÇĞİÖŞÜ]", s)) or re.match(r"^[\w\-.#:\[\]=/]+$", s) or s.startswith("<!--"):
            continue
        if re.match(r"^(https?:|data/|js/|css/)", s) or re.search(r"function\s*\(|=>|\bvar\s|[{};]\s*$", s):
            continue
        goruldu.add((dosya, i, s))
        if sozluk_bul(s, en):
            continue
        sablon = SABLON.sub("#", s)
        eksik_dil = sum(1 for d in DILLER if dilA[d] and not sozluk_bul(s, dilA[d]))
        durum = "cikarici_adayi" if sablon in aday else "ADAY_DEGIL"
        oneri = ("sözlükte yok: ceviri.py kuyruk ile çevirt" if durum == "cikarici_adayi" else
                 "çıkarıcı bu metni görmüyor (parçalı/kodla kurulan metin olabilir): ceviri_cikar.js'e ekle ya da bütün cümleyi tek dizge yap")
        cikti.append((dosya, i, s[:200], tur, durum, "%d/%d" % (eksik_dil, len(DILLER)), oneri))
    os.makedirs(CIKTI, exist_ok=True)
    with open(os.path.join(CIKTI, "CEVIRISIZ-GORUNUR.tsv"), "w", encoding="utf-8") as f:
        f.write("dosya\tsatir\tmetin\ttur\tdurum\tcevirisiz_dil\toneri\n")
        for r in sorted(cikti, key=lambda r: (r[4] != "ADAY_DEGIL", r[0], r[1])):
            f.write("\t".join(str(x).replace("\t", " ") for x in r) + "\n")
    print("görünür Türkçe dizge (taranan) %d · en sözlüğünde olmayan %d (çıkarıcı adayı %d, aday değil %d) → CEVIRISIZ-GORUNUR.tsv" % (
        len(goruldu), len(cikti), sum(1 for r in cikti if r[4] != "ADAY_DEGIL"), sum(1 for r in cikti if r[4] == "ADAY_DEGIL")))


def main():
    global CIKTI
    ap = argparse.ArgumentParser()
    ap.add_argument("komut", choices=("tara", "ornek", "tablo", "gorunur"))
    ap.add_argument("--dil")
    ap.add_argument("--hepsi", action="store_true")
    ap.add_argument("--n", type=int, default=150)
    ap.add_argument("--seed", default="1223")
    ap.add_argument("--cikti", help="ornek --n 0 parti kökü (ör. ~/Documents/atlas-kaynaklar/ceviri-parti)")
    a = ap.parse_args()
    if a.komut == "gorunur":
        return gorunur()
    kaynak, sn = kaynaklar()
    print("kaynak çıkarıldı: %.1fs" % sn, file=sys.stderr)
    if a.komut == "tablo":
        return tablo(kaynak)
    diller = DILLER if a.hepsi else [a.dil]
    if not diller[0]:
        ap.error("--dil XX ya da --hepsi")
    rows = []
    for d in diller:
        if not C.dosyalar(d, "olay") and not C.dosyalar(d, "arayuz"):
            print("%s: çeviri dosyası yok, atlandı" % d)
            continue
        if a.komut == "tara":
            rows.append(tara(d, kaynak))
        else:
            if a.cikti:   # repo dışı parti dizini: <kök>/<dil>/ (repoya girmez)
                CIKTI = os.path.join(os.path.expanduser(a.cikti), d)
            ornek(d, a.n, a.seed, kaynak)
    if a.komut == "tara" and a.hepsi:
        with open(os.path.join(CIKTI, "ozet.tsv"), "w", encoding="utf-8") as f:
            f.write("dil\tkayit\tbayrakli\toran_pct\tyuksek\torta\tdusuk\n")
            for d, n, bk, cd, kd in rows:
                f.write("%s\t%d\t%d\t%.2f\t%d\t%d\t%d\n" % (d, n, bk, 100.0 * bk / max(1, n), cd["yuksek"], cd["orta"], cd["dusuk"]))


if __name__ == "__main__":
    main()
