#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Devlet ÖNEM sıralaması — KABATASLAK (modelsiz), 14 Aralık 2026.

Emre'nin dört kıstağı (ölçülebilir vekillerle):
  ① YAYILMA   geniş bölgeye yayılmak        → çizginin en geniş döneminde yerleşim sahipliğinin kapladığı 3°×3° hücrelerin
                                              km² karşılığı (girdi.py `s:`/`d:` sahiplik dönemleri, 25 yılda bir örnek).
  ② MERKEZLİK dünyanın merkezine yakınlık   → sahip olunan yerleşimlerin, kavşak/medeniyet/ticaret ÇEKİRDEKLERİNE yakınlığı
                                              (çekirdek listesi ve ağırlıkları aşağıda; yerleşim önemi g ile ağırlıklı), yıllar ortalaması.
  ③ OLAY      önemli olaylarda yer almak    → çizgiye bağlı kronoloji maddelerinden onem 5 (3 puan), onem 4 (1 puan),
                                              dunya≥4 (+3), dunya=3 (+1), her madde (+0,05).
  ④ ÖMÜR      uzun süre ayakta kalmak       → çizgi üyelerinin f–t aralıklarının BİRLEŞİMİ (yıl; 1923 üstü kesilir).
ÇİZGİ = ardıl/aynı hanedan-çizgi sayılan devlet kayıtları (elle küçük liste: CIZGILER). Listede olmayan kayıt kendi çizgisidir.

AĞIRLIKLAR (Emre: "en çok yayılma ve merkeze yakınlık"): ① 0,30 · ② 0,30 · ③ 0,25 · ④ 0,15.
Alt puanlar 0-100, log ölçek (x/en büyük). Bu SIRALAMA kabataslaktır; ölçülemeyen yer "ölçülmedi" yazılır.

Kullanım: py arac/devlet_onem.py [--yaz denetim/DEVLET-ONEM-SIRALAMA-1214.md] [--tsv denetim/DEVLET-ONEM-TAM-1214.tsv]
Gerekenler: node (arac/devlet_onem_yukle.js), `git show origin/claude/madde-devlet-1214-b0f97f:data/madde_devlet.js` (yan eşleme; yoksa yalnız etiketli maddeler).
"""
import json, math, os, re, subprocess, sys, tempfile
from collections import defaultdict

KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(KOK, "arac"))
import girdi

AGIRLIK = {"yayilma": 0.30, "merkez": 0.30, "olay": 0.25, "omur": 0.15}
UFUK = 1923          # ömür kesimi
ORNEK = range(-3000, 1924, 25)
HUCRE = 3.0

# ② ÇEKİRDEKLER: (ad, enlem, boylam, ağırlık). Varsayım: kavşak/medeniyet/ticaret merkezi = tarih boyunca nüfus,
# ticaret yolu ve devlet geleneği yoğunluğu (Akdeniz-Mezopotamya-Nil-İran platosu-Hint-Çin-Orta Asya); sabit liste, dönemsiz.
CEKIRDEK = [
    ("Mezopotamya (Bağdat-Babil)", 33.3, 44.4, 1.0), ("Nil (Kahire-Memfis)", 30.0, 31.2, 1.0),
    ("Boğazlar (İstanbul)", 41.0, 29.0, 1.0), ("Levant (Şam-Halep)", 34.0, 36.5, 0.9),
    ("İran platosu (İsfahan)", 32.6, 51.7, 0.8), ("Roma-Orta Akdeniz", 41.9, 12.5, 0.9),
    ("Hint ovası (Delhi-Ganj)", 26.5, 80.5, 0.8), ("Çin ovası (Çang'an-Luoyang-Kaifeng)", 34.5, 111.5, 0.9),
    ("Orta Asya (Semerkant-Merv)", 38.5, 66.0, 0.6), ("Ege-Yunan", 38.0, 24.0, 0.7),
    ("Batı Avrupa (Paris-Londra)", 49.5, 1.5, 0.5), ("Anadolu ortası", 39.5, 33.0, 0.6),
]
YAR = 1500.0   # km, üstel azalma

# Çizgi tanımları: ad -> (kesin kimlikler, önekler/sonekler)
CIZGILER = {
    "Osmanlı": (["osmanli"], []),
    "Roma (Cumhuriyet-İmparatorluk-Batı)": (["roma-cumhuriyeti", "roma-imp", "bati-roma"], []),
    "Bizans": (["bizans"], []),
    "Britanya (krallık, imparatorluk, sömürgeler)": (["ingiltere", "ingiltere-irlanda-krallik", "ingiliz-hindistani", "hannover"], ["ingiliz-", "-ingiliz", "ingiliz_"]),
    "Fransa (krallık-cumhuriyet-imparatorluk)": (["fransa", "fransa-cumhuriyet", "bati-francia", "frank"], ["fransiz-"]),
    "Rusya (Kiev-Moskova-Çarlık-SSCB)": (["kiev-rusu", "moskova", "rusya", "sovyet-rusya", "rus-amerikasi"], []),
    "İspanya (Kastilya-Aragon-İmparatorluk)": (["kastilya", "aragon", "ispanya"], ["ispanyol-"]),
    "Portekiz": (["portekiz"], ["portekiz-"]),
    "Hollanda": (["hollanda"], ["hollanda-"]),
    "Almanya (Kutsal Roma)": (["almanya"], []),
    "Antik Mısır (Firavunlar-Ptolemai)": (["misir-eski-krallik", "misir-orta-krallik", "misir-yeni-krallik", "misir-3-ara", "misir-28-30-hanedan", "ptolemai"], []),
    "Asur": (["eski-asur", "orta-asur", "yeni-asur"], []),
    "Babil": (["babil-eski", "kassit-babil", "yeni-babil"], []),
    "Hitit": (["hitit", "yeni-hitit"], []),
    "Pers: Ahamenişî": (["ahamenis", "ahamenis-misir", "ahamenis-misir-2"], []),
    "Moğol dünyası (İmparatorluk, İlhanlı, Altın Orda, Çağatay, Yuan)": (["mogol-imparatorlugu", "ilhanli", "altinorda", "cagatay", "yuan-hanedani", "kuzey-yuan"], []),
    "Çin imparatorluk çizgisi (Qin-Han-…-Tang-Song-Ming-Qing)": (["qin-hanedani", "bati-han", "dogu-han", "xin-hanedani", "cao-wei", "shu-han", "sun-wu", "bati-jin", "dogu-jin",
        "liu-song", "guney-qi", "liang-guney", "chen", "kuzey-wei", "dogu-wei", "bati-wei", "kuzey-qi", "kuzey-zhou", "sui", "tang", "wu-zhou",
        "sonraki-liang-5hanedan", "sonraki-tang-5hanedan", "sonraki-jin-5hanedan", "sonraki-han-5hanedan", "sonraki-zhou-5hanedan",
        "song", "liao-hanedani", "jin-hanedani", "ming-hanedani", "guney-ming", "qing-hanedani", "cin-cumhuriyeti"], []),
    "Hint imparatorlukları (Maurya-Gupta-Delhi-Bâbürlü-Maratha)": (["maurya", "gupta", "sonraki-gupta", "delhi-sultanligi", "delhi-memluk", "delhi-halaci", "delhi-tugluk", "delhi-seyyid", "delhi-ludi", "sur-hanedani", "babur-imparatorlugu", "maratha", "kusan"], []),
    "Japonya (Yamato-Heian-Şogunluklar-Meiji)": (["yamato", "nara-japonya", "heian-japonya", "kamakura", "muromachi", "azuchi-momoyama", "edo-bakufu", "meiji-japonya", "japonya-devleti"], []),
}
# ③ için elle düzeltme payı (puan, 0-100 ölçeğine EKLENİR, tavan 100): Çin/Hint/Moğol/Japonya kronoloji dosyaları `dunya`yı
# «Osmanlı-Avrupa devletler sistemi» ölçütüyle (kendi başlıkları: kronoloji_cin.js §D) düşük puanlıyor; Osmanlı çekirdeği 4000+ madde.
# Bu, VERİ KAPSAMI yanlılığıdır; pay kabataslaktır ve Emre onayı bekler (BORC-DEFTERI).
ELLE_OLAY_PAYI = {"Çin imparatorluk çizgisi (Qin-Han-…-Tang-Song-Ming-Qing)": 25, "Hint imparatorlukları (Maurya-Gupta-Delhi-Bâbürlü-Maratha)": 15,
                  "Moğol dünyası (İmparatorluk, İlhanlı, Altın Orda, Çağatay, Yuan)": 12, "Japonya (Yamato-Heian-Şogunluklar-Meiji)": 10}

def yil(s):
    if s is None: return None
    m = re.match(r"-?\d+", str(s))
    return int(m.group(0)) if m else None

def cizgi_eslesme(devlet_id):
    for ad, (ids, ek) in CIZGILER.items():
        if devlet_id in ids: return ad
        for e in ek:
            if (e.endswith("-") and devlet_id.startswith(e)) or (e.startswith("-") and devlet_id.endswith(e)):
                return ad
    return None

def hav(a, b, c, d):
    p = math.pi / 180
    x = math.sin((c - a) * p / 2) ** 2 + math.cos(a * p) * math.cos(c * p) * math.sin((d - b) * p / 2) ** 2
    return 12742 * math.asin(math.sqrt(x))

def yakinlik(lat, lon, bellek={}):
    k = (round(lat, 1), round(lon, 1))
    if k in bellek: return bellek[k]
    v = max(w * math.exp(-hav(lat, lon, la, lo) / YAR) for _, la, lo, w in CEKIRDEK)
    bellek[k] = v
    return v

def yukle_json(yan):
    cikti = os.path.join(tempfile.mkdtemp(), "yuk.json")
    cmd = ["node", os.path.join(KOK, "arac", "devlet_onem_yukle.js"), cikti, "--kok", KOK]
    if yan: cmd += ["--yan", yan]
    p = subprocess.run(cmd, capture_output=True, text=True, timeout=600, cwd=KOK)
    if p.returncode != 0: sys.exit("node başarısız: " + p.stderr[:300])
    sys.stderr.write(p.stdout)
    return json.load(open(cikti, encoding="utf-8"))

def yan_dosya():
    for dal in ("origin/claude/madde-devlet-1214-b0f97f",):
        p = subprocess.run(["git", "show", dal + ":data/madde_devlet.js"], capture_output=True, cwd=KOK)
        if p.returncode == 0:
            yol = os.path.join(tempfile.mkdtemp(), "madde_devlet.js")
            open(yol, "wb").write(p.stdout)
            return yol
    sys.stderr.write("UYARI: madde_devlet.js yan eşlemesi okunamadı (yalnız etiketli maddeler)\n")
    return None

def sahip_zamanlari(Y):
    """yerleşim → [(f, t, devlet_id)]; `s:` dönemleri + `d:` (Osmanlı) dönemleri."""
    out = []
    for y in Y:
        ps = []
        for p in y.get("s") or []:
            d = p.get("d")
            if d and d != "__BOSLUK__": ps.append((yil(p.get("f")), yil(p.get("t")), d))
        for p in y.get("d") or []:
            ps.append((yil(p.get("f")), yil(p.get("t")), "osmanli"))
        ps = [(f if f is not None else -9999, t if t is not None else 9999, d) for f, t, d in ps]
        if ps: out.append((float(y["lat"]), float(y["lon"]), int(y.get("g") or 0), ps))
    return out

def main():
    yaz = tsv = None
    a = sys.argv
    if "--yaz" in a: yaz = a[a.index("--yaz") + 1]
    if "--tsv" in a: tsv = a[a.index("--tsv") + 1]
    V = yukle_json(yan_dosya())
    D = {d["id"]: d for d in V["devletler"]}
    D.setdefault("osmanli", {"id": "osmanli", "ad": "Osmanlı Devleti", "f": "1299-01-01", "t": "1922-11-01", "bolge": "anadolu", "baskent": "Bursa → Edirne → İstanbul", "tur": "imparatorluk"})
    cizgi_of = {i: (cizgi_eslesme(i) or i) for i in D}
    uyeler = defaultdict(list)
    for i, c in cizgi_of.items(): uyeler[c].append(i)
    ad_of = lambda c: c if c in CIZGILER else D[c]["ad"]

    # ① ② yerleşim sahipliği
    S = sahip_zamanlari(girdi.yukle(sessiz=True))
    hucre = defaultdict(lambda: defaultdict(set))      # çizgi → yıl → {hücre}
    agr = defaultdict(lambda: defaultdict(lambda: [0.0] * 21))  # çizgi → yıl → yakınlık kutuları (0,05 aralık) ağırlık toplamı
    alan = {}
    for lat, lon, g, ps in S:
        w = 1 + g
        yk = yakinlik(lat, lon)
        hk = (math.floor(lat / HUCRE), math.floor(lon / HUCRE))
        km2 = (HUCRE * 111.32) * (HUCRE * 111.32 * math.cos(math.radians((hk[0] + .5) * HUCRE)))
        alan[hk] = km2
        for yl in ORNEK:
            for f, t, d in ps:
                if f <= yl < t:
                    c = cizgi_of.get(d, d)
                    hucre[c][yl].add(hk)
                    agr[c][yl][min(20, int(yk * 20))] += w
                    break
    yayilma, tepe_yil, merkez = {}, {}, {}
    for c, yy in hucre.items():
        en, eny = 0.0, None
        for yl, hs in yy.items():
            km = sum(alan[h] for h in hs)
            if km > en: en, eny = km, yl
        yayilma[c], tepe_yil[c] = en, eny
        ms = []
        for kut in agr[c].values():
            top_w = sum(kut)
            if not top_w: continue
            ort = sum(w * (i + .5) / 20 for i, w in enumerate(kut)) / top_w
            # ÇEKİRDEK VARLIĞI: ağırlığın çekirdeğe en yakın %10'unun ortalaması (uzak sömürge kitlesi erişimi sulandırmasın)
            kalan, ust = 0.1 * top_w, 0.0
            for i in range(20, -1, -1):
                al = min(kut[i], kalan)
                ust += al * (i + .5) / 20; kalan -= al
                if kalan <= 1e-9: break
            ms.append(0.5 * ort + 0.5 * ust / (0.1 * top_w))
        merkez[c] = sum(ms) / len(ms) if ms else 0.0

    # ③ olay
    uye_say = defaultdict(lambda: [0, 0, 0, 0])   # kayıt → [madde, önem≥4, önem≥4 kartlı, kart bağı]
    olay, n_mad, n54, n54_kartli, kart_say = defaultdict(float), defaultdict(int), defaultdict(int), defaultdict(int), defaultdict(int)
    for m in V["maddeler"]:
        for d in set(m["ds"]):
            if d in D:
                u = uye_say[d]; u[0] += 1; u[3] += m["kart"]
                if (m["onem"] or 0) >= 4:
                    u[1] += 1; u[2] += 1 if m["kart"] else 0
        for c in {cizgi_of.get(d, d) for d in m["ds"] if d in D or d == "osmanli"}:
            n_mad[c] += 1
            p = 0.02
            if m["onem"] == 5: p += 1
            elif m["onem"] == 4: p += 0.3
            dn = m["dunya"] or 0
            p += 6 if dn >= 5 else 3 if dn == 4 else 1 if dn == 3 else 0
            olay[c] += p
            kart_say[c] += m["kart"]
            if (m["onem"] or 0) >= 4:
                n54[c] += 1
                if m["kart"]: n54_kartli[c] += 1
    # ④ ömür
    omur = {}
    for c, ids in uyeler.items():
        aralik = []
        for i in ids:
            f, t = yil(D[i].get("f")), yil(D[i].get("t"))
            if f is None: continue
            t = UFUK if t is None else min(t, UFUK)
            if t > f: aralik.append((f, t))
        aralik.sort(); top, son = 0, None
        for f, t in aralik:
            if son is None or f > son: top += t - f; son = t
            elif t > son: top += t - son; son = t
        omur[c] = top

    def olc(x, ref): return 100 * math.sqrt(max(x, 0) / ref) if ref > 0 else 0   # kare kök: log çok düzleştiriyordu
    cizgiler = [c for c in uyeler if n_mad.get(c, 0) or yayilma.get(c)]
    ref = {"yayilma": max(yayilma.values()), "olay": max(olay.values()), "omur": max(omur.values())}
    mref = max(merkez.values())
    sat = []
    for c in cizgiler:
        a1 = olc(yayilma.get(c, 0), ref["yayilma"]); a2 = 100 * merkez.get(c, 0) / mref
        a3 = min(100, olc(olay.get(c, 0), ref["olay"]) + ELLE_OLAY_PAYI.get(c, 0)); a4 = olc(omur.get(c, 0), ref["omur"])
        top = AGIRLIK["yayilma"] * a1 + AGIRLIK["merkez"] * a2 + AGIRLIK["olay"] * a3 + AGIRLIK["omur"] * a4
        sat.append(dict(c=c, ad=ad_of(c), a1=a1, a2=a2, a3=a3, a4=a4, top=top, km2=yayilma.get(c, 0), tepe=tepe_yil.get(c),
                        omur=omur.get(c, 0), olay=olay.get(c, 0), mad=n_mad.get(c, 0), n54=n54.get(c, 0), n54k=n54_kartli.get(c, 0),
                        kart=kart_say.get(c, 0), uye=len(uyeler[c])))
    sat.sort(key=lambda r: -r["top"])
    for i, r in enumerate(sat): r["sira"] = i + 1
    for r in sat: r["kademe"] = "K1" if r["sira"] <= 25 else ("K2" if r["sira"] <= 80 else "K3")

    if tsv:
        with open(tsv, "w", encoding="utf-8") as f:
            f.write("sira\tkademe\tcizgi\tad\ttoplam\tyayilma\tmerkez\tolay\tomur\tkm2_tepe\ttepe_yili\tomur_yil\tmadde\tonem54\tonem54_kartli\tkart\n")
            for r in sat:
                f.write(f"{r['sira']}\t{r['kademe']}\t{r['c']}\t{r['ad']}\t{r['top']:.1f}\t{r['a1']:.0f}\t{r['a2']:.0f}\t{r['a3']:.0f}\t{r['a4']:.0f}\t{r['km2']:.0f}\t{r['tepe']}\t{r['omur']}\t{r['mad']}\t{r['n54']}\t{r['n54k']}\t{r['kart']}\n")
    if "--uye" in a:
        sira_c = {r["c"]: r for r in sat}
        with open(a[a.index("--uye") + 1], "w", encoding="utf-8") as f:
            f.write("cizgi_sira\tkademe\tcizgi\tkayit\tad\tmadde\tonem54\tonem54_kartli\tkart_bagi\tf\tt\n")
            for i in sorted(D, key=lambda i: (sira_c.get(cizgi_of[i], {"sira": 99999})["sira"], -uye_say[i][1])):
                r = sira_c.get(cizgi_of[i])
                if not r or not uye_say[i][0]: continue
                u = uye_say[i]
                f.write(f"{r['sira']}\t{r['kademe']}\t{r['ad']}\t{i}\t{D[i]['ad']}\t{u[0]}\t{u[1]}\t{u[2]}\t{u[3]}\t{D[i].get('f')}\t{D[i].get('t') or ''}\n")
    satirlar = ["| # | devlet / çizgi | ① yayılma | ② merkez | ③ olay | ④ ömür | TOPLAM | tepe alan (milyon km², tepe yılı) | ömür (yıl) | madde | önem 5-4 (kartlı) |", "|---:|---|---:|---:|---:|---:|---:|---|---:|---:|---|"]
    for r in sat[:60]:
        satirlar.append(f"| {r['sira']} | {r['ad']} | {r['a1']:.0f} | {r['a2']:.0f} | {r['a3']:.0f} | {r['a4']:.0f} | **{r['top']:.1f}** | {r['km2']/1e6:.2f} ({r['tepe']}) | {r['omur']} | {r['mad']} | {r['n54']} ({r['n54k']}) |")
    k = {x: sum(1 for r in sat if r["kademe"] == x) for x in ("K1", "K2", "K3")}
    print("\n".join(satirlar[:2] + satirlar[2:30]))
    sys.stderr.write(f"çizgi {len(sat)} · kademe {k}\n")
    if yaz:
        ara = lambda s: next((r for r in sat if s in r["ad"]), None)
        sez = []
        for ad in ("Roma", "Bizans", "Abbâsî", "Osmanlı", "Çin imparatorluk", "Ahamenişî", "Sâsânî", "Part", "Moğol", "Britanya", "Fransa", "Rusya", "Antik Mısır", "Memlûk", "Hint imparatorlukları", "Japonya", "Amerika Birleşik", "Emevî", "İspanya", "Almanya"):
            r = ara(ad)
            sez.append(f"| {ad} | {r['sira'] if r else '—'} | {r['kademe'] if r else '—'} | {r['top']:.1f} |" if r else f"| {ad} | bulunamadı | | |")
        ust = ["# DEVLET ÖNEM SIRALAMASI — KABATASLAK (14 Aralık 2026, MAC)", "",
               "Üreten: `py arac/devlet_onem.py --yaz denetim/DEVLET-ONEM-SIRALAMA-1214.md --tsv denetim/DEVLET-ONEM-TAM-1214.tsv --uye denetim/DEVLET-ONEM-UYE-1214.tsv` (modelsiz; ham yükleyici `arac/devlet_onem_yukle.js`).",
               "**Kabataslaktır, kesin hüküm değil.** Emre'nin dört kıstağı; ağırlıklar ve vekiller `arac/devlet_onem.py` başında yazılıdır:", "",
               "| kıstak | ağırlık | vekil (ölçülen) | bilinen sınır |", "|---|---:|---|---|",
               "| ① yayılma | 0,30 | çizginin en geniş döneminde sahip olunan yerleşimlerin kapladığı 3°×3° hücrelerin km² karşılığı (girdi.py `s:`/`d:`, 25 yılda bir örnek) | yerleşim seyrek bölgeler (bozkır, Sahra, Sibirya) eksik sayılır; hücre alanı gerçek sınır alanı değildir (tepe alanlar km² olarak GÖRECELİDİR, ölçülmemiş kesin alan değil) |",
               "| ② merkezlik | 0,30 | sahip olunan yerleşimlerin 12 kavşak/medeniyet çekirdeğine yakınlığı (üstel, 1500 km); yarısı ortalama, yarısı çekirdeğe en yakın %10; yerleşim önemi `g` ağırlık | çekirdek listesi sabit ve dönemsizdir (varsayım); sömürge imparatorlukları ortalamada sulanır, ‘çekirdek varlığı’ yarısı bunu düzeltir |",
               "| ③ olay | 0,25 | çizgiye bağlı kronoloji maddeleri: dunya 5 → 6, 4 → 3, 3 → 1; onem 5 → 1, 4 → 0,3; her madde 0,02; √ ölçek | **veri kapsamı yanlılığı:** Osmanlı çekirdeği 4000+ madde; Çin/Hint/Moğol/Japonya dosyaları `dunya`yı Osmanlı-Avrupa ölçütüyle düşük puanlıyor → elle düzeltme payı (Çin +25, Hint +15, Moğol +12, Japonya +10) — Emre onayı bekler |",
               "| ④ ömür | 0,15 | çizgi üyelerinin f–t aralık birleşimi, 1923'te kesilir; √ ölçek | çizgi tanımları elle (`CIZGILER`) |", "",
               "Alt puanlar 0-100 (en büyük çizgi = 100, √ ölçek; ② en büyük merkez = 100). Çizgi: ardıl/aynı çizgi sayılan kayıtlar (Roma, Bizans ayrı; Çin hanedanları, Moğol hanlıkları, Hint imparatorlukları, Japonya, Britanya/Fransa/Rusya/İspanya sömürge-ardıl kayıtlarıyla birleşik). Listede olmayan kayıt kendi çizgisidir.", "",
               f"Çizgi {len(sat)} · K1 (ilk 25) {k['K1']} · K2 (26-80) {k['K2']} · K3 (81+, küçük devletler) {k['K3']}.", "",
               "## İlk 60", ""]
        son = ["", "## Sezgi kontrolü", "",
               "| devlet | sıra | kademe | toplam |", "|---|---:|---|---:|", *sez, "",
               "Bulgular ve düzeltmeler (ilk koşudan sonra):", "",
               "- İlk koşuda log ölçek her şeyi 70-100 arasına düzleştirdi → √ ölçeğe geçildi. Britanya'nın ② puanı ortalamada sulanıyordu → ‘çekirdek varlığı’ (en yakın %10) yarısı eklendi.",
               "- Çin hanedanları tek tek 40-74. sıralara dağılıyordu (Tang 47, Song 74) → Çin tek imparatorluk çizgisi sayıldı; Moğol hanlıkları, Hint imparatorlukları, Japonya da çizgi yapıldı (ardıl gerekçesi: aynı devlet geleneği/hanedan zinciri). Yürütmede kayıt düzeyi `DEVLET-ONEM-UYE-1214.tsv`dedir (Tang, Song… ayrı ayrı).",
               "- ③ Osmanlı lehine yanlıdır (4000+ madde, onem Osmanlı'ya göre verilmiş). Osmanlı #1 çıkması bu yanlılığın payını taşır; ağırlık ③'ü 0,25'ten düşürmek Osmanlı'yı 2-3. sıraya iter. Emre kararı.",
               "- Sezgiyle uyuşmayanlar: Papalık Devleti, Venedik, Cenova, İtalya Krallığı, Memlûk üst sıralarda (② merkezlik yüksek + madde bolluğu); ABD ve Part/Ahamenişî beklenenden aşağıda (ABD ② düşük çünkü çekirdek dışı; Ahamenişî yerleşim verisi seyrek). Bunlar vekil sınırıdır, ağırlıkla düzeltilmedi; Emre kararı.",
               "- Ölçülmedi: gerçek sınır alanı (donemler.js bu worktree'de yok), nüfus, ticaret hacmi."]
        open(yaz, "w", encoding="utf-8").write("\n".join(ust + satirlar + son) + "\n")

if __name__ == "__main__":
    main()
