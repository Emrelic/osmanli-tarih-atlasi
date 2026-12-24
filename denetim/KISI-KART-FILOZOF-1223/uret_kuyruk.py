#!/usr/bin/env python3
# adaylar.txt + kronoloji/ekokuma/kisiler taraması -> KUYRUK.md (modelsiz). Çalıştır: python3 -I uret_kuyruk.py <repo-kökü>
import re, sys, glob, os, unicodedata
kok = sys.argv[1] if len(sys.argv) > 1 else "."
TR = str.maketrans({"ı": "i", "İ": "i", "ş": "s", "Ş": "s", "ğ": "g", "Ğ": "g", "ü": "u", "Ü": "u", "ö": "o", "Ö": "o", "ç": "c", "Ç": "c", "ø": "o", "ł": "l", "đ": "d", "ß": "ss"})
def kat(s):
    s = unicodedata.normalize("NFKD", s.translate(TR))
    s = "".join(c for c in s if not unicodedata.combining(c))
    return re.sub(r"[^a-z0-9 ]+", " ", s.lower().replace("'", "").replace("’", "")).replace("  ", " ")
def oku(p):
    return open(p, encoding="utf-8", errors="replace").read()
# 1) kronoloji maddeleri (tek satır = bir madde)
kr_dosya = []
for pat in ("olaylar*.js", "kronoloji*.js", "kaynakli*.js"):
    kr_dosya += glob.glob(os.path.join(kok, "data", pat))
maddeler = []
rt = re.compile(r't:"(-?\d{1,4}-\d\d-\d\d)"'); rb = re.compile(r'\bb:"((?:[^"\\]|\\.)*)"'); rk = re.compile(r'kisiler:"((?:[^"\\]|\\.)*)"')
for f in kr_dosya:
    for ln in oku(f).splitlines():
        m = rt.search(ln); b = rb.search(ln)
        if m and b:
            k = rk.search(ln)
            maddeler.append((m.group(1), b.group(1), kat(b.group(1)), kat(k.group(1)) if k else "", kat(ln)))
# 2) mevcut ek okuma kartları
kart = []
for f in glob.glob(os.path.join(kok, "data", "ekokuma*.js")):
    s = oku(f)
    for m in re.finditer(r'id:\s*"([^"]+)"[^{}]*?baslik:\s*"((?:[^"\\]|\\.)*)"', s):
        kart.append(kat(m.group(1).replace("-", " ") + " " + m.group(2)))
# 3) kisiler.js adları
kis = kat(" ".join(re.findall(r'ad:"([^"]+)"', oku(os.path.join(kok, "data", "kisiler.js")))))
satirlar = [l.rstrip("\n") for l in open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "adaylar.txt"), encoding="utf-8") if l.strip() and not l.startswith("#")]
ADI = {"F": "A. FİLOZOFLAR (kişi kartı + öğreti kartı)", "Y": "B. YAZARLAR (kişi kartı + eser kartı)", "S": "C. ŞAİRLER (kişi kartı + eser kartı)", "T": "D. TİYATROCULAR (kişi kartı + eser kartı)", "H": "E. HEYKELTRAŞLAR (kişi kartı + eser kartı)", "R": "F. RESSAMLAR VE HATTAT/MİNYATÜRCÜLER (kişi kartı + eser kartı)", "B": "G. BESTECİLER (EK — Emre listesinde yok; öneri, karar Emre)"}
grup = {}
for l in satirlar:
    p = l.split("|"); k, ad, yas, onc = p[0], p[1], p[2], int(p[3]); kaynak = p[-1]
    ham = [("!" + kat(x[1:])) if x.startswith("!") else kat(x) for x in p[4:-1]]
    anah = [a for a in ham if not a.startswith("!")]
    neg = [a[1:] for a in ham if a.startswith("!")]
    rx0 = re.compile(r"\b(" + "|".join(re.escape(a) for a in anah) + r")[a-z]{0,2}\b")
    class _R:
        def search(self, t):
            return None if any(n in t for n in neg) else rx0.search(t)
    rx = _R()
    guclu = [(t, b) for (t, b, kb, kk, _) in maddeler if rx.search(kb) or rx.search(kk)]
    zayif = [(t, b) for (t, b, kb, kk, kl) in maddeler if not (rx.search(kb) or rx.search(kk)) and rx.search(kl)]
    guclu = sorted(set(guclu)); zayif = sorted(set(zayif))
    ortus = sum(1 for c in kart if rx.search(c))
    kisv = "var" if rx.search(kis) else "yok"
    if guclu:
        bag = "; ".join("%s|%s" % (t, b[:70]) for t, b in guclu[:3]) + (" (+%d)" % (len(guclu) - 3) if len(guclu) > 3 else "")
    elif zayif:
        bag = "ZAYIF (gövdede geçer): " + "; ".join("%s|%s" % (t, b[:60]) for t, b in zayif[:2])
    else:
        bag = "bağ yok"
    grup.setdefault(k, []).append((onc, ad, yas, bag, kaynak, ortus, kisv, bool(guclu), bool(zayif)))
cikti = []
tot = {1: 0, 2: 0, 3: 0}; bagsiz = 0; n = 0
for k in "FYSTHRB":
    L = sorted(grup.get(k, []), key=lambda x: (x[0], x[1]))
    cikti.append("\n## %s — %d aday\n" % (ADI[k], len(L)))
    cikti.append("| # | Aday | Yaşam (aday) | Önc | Tarihe bağ (gün\\|madde) | Kaynak adayı | Mevcut kart | kisiler.js |\n|---|---|---|---|---|---|---|---|")
    for i, (onc, ad, yas, bag, kaynak, ortus, kisv, g, z) in enumerate(L, 1):
        cikti.append("| %d | %s | %s | %d | %s | %s | %d | %s |" % (i, ad, yas, onc, bag.replace("|", "\\|") if False else bag, kaynak, ortus, kisv))
        tot[onc] += 1; n += 1
        if not g: bagsiz += 1
baslik = """# KİŞİ KARTI KUYRUĞU — filozof · yazar · şair · tiyatrocu · heykeltraş · ressam (23 Aralık 2026)

Yalnız kuyruk (modelsiz betik: `uret_kuyruk.py` + `adaylar.txt`); kart yazılmadı, kaynak OKUNMADI.
Ölçüm (Mac, bu worktree = origin/main): **%d aday** · öncelik 1/2/3 = %d/%d/%d · güçlü bağı olmayan (başlık/kişi alanında geçmiyor) = %d.
Aday seçimi elle (dünya çapında önem + atlas kapsamı: Osmanlı ve komşuları dahil, 1281 öncesi ve sonrası); yaşam yılları HAFIZADAN aday bilgisidir, kart öncesi kaynaktan doğrulanır, doğrulanmadan karta yazılmaz.
Bağ: origin/main `data/olaylar*|kronoloji*|kaynakli*` maddelerinden `b:` veya `kisiler:` alanında ad geçenler (gün|madde; en çok 3). `ZAYIF` = yalnız madde gövdesinde geçiyor (ilişki doğrulanmalı). `bağ yok` = kronolojide karşılığı yok: kart `olay:[]` açılmaz/yazılmaz ya da yeni kronoloji maddesi önerilir (karar Emre/UI).
Mevcut kart = `data/ekokuma*.js` id+başlığında ad eşleşen kart sayısı (kaba; yanlış pozitif olabilir; >0 ise önce o kartlara bakılır, mükerrer yazılmaz). `kisiler.js` = atlas kişi dizininde `ad:` eşleşmesi.
Kaynak: yalnız aday ADI. Kart başına TEK CİDDİ AKADEMİK KAYNAK yeter (CLAUDE.md 22.12): metin okunmuş, gün/olgu aynen var. Vikipedi/forum/blog/YZ yok; Britannica yok; kapalı site (403) aşılmaz → "kaynak okunamadı" borcu. Eser kartlarında eser+yıl kaynağa dayanır; yıl bilinmiyorsa yıl düzeyi.
Tür: mevcut `kimdir` (kişi), `edebiyat`, `kultur-sanat`, `kavram`/`nesne-teknik` (öğreti/eser); yeni tür gerekirse js/app.js değişikliği ister (öneri, varsayılmadı).
Yazım sırası (haftalık limit sıfırlanınca): öncelik 1 → 6'şar kartlık parti → her parti commit+push. Her aday için 2 kart: kişi + (öğreti | eser).
""" % (n, tot[1], tot[2], tot[3], bagsiz)
open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "KUYRUK.md"), "w", encoding="utf-8").write(baslik + "\n".join(cikti) + "\n")
print(n, tot, "bagsiz", bagsiz, "madde", len(maddeler), "kart", len(kart))
