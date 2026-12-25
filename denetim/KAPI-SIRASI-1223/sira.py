# -*- coding: utf-8 -*-
"""tara.json'dan kapi sirasini uretir: cakisma matrisi, sirali birlesme benzetimi, KAPI-SIRASI-1223.md.
Hicbir ref'e/calisma agacina dokunmaz (commit-tree yalniz sahipsiz nesne uretir)."""
import collections, json, os, re, subprocess, sys, tempfile

BURA = os.path.dirname(os.path.abspath(__file__))
KOK = os.path.dirname(os.path.dirname(BURA))
ANA = "origin/main"
GOVDE = "b14010d7d"
KURAL = ["3b2304d88", "0bd2b33bf", "effed8cb2", "cf2e07755"]
DEFTER = ("BORC-DEFTERI.md", "CELISKI-DEFTERI.md")


def git(*a, kod=False, on=()):
    r = subprocess.run(["git", "-c", "core.quotepath=false", *on, *a], cwd=KOK,
                       capture_output=True, encoding="utf-8", errors="replace")
    if kod:
        return r.returncode, r.stdout
    if r.returncode:
        sys.exit("git %s: %s" % (" ".join(a[:4]), r.stderr))
    return r.stdout


def birlestir(bas, uc, on=(), taban=None):
    ek = ["--merge-base=" + taban] if taban else []
    k, c = git("merge-tree", "--write-tree", "--name-only", "--no-messages", *ek, bas, uc, kod=True, on=on)
    if k not in (0, 1):
        sys.exit("merge-tree olculemedi: %s %s" % (bas, uc))
    s = c.splitlines()
    return s[0], ([x for x in s[1:] if x] if k == 1 else [])


def isle(agac, *ebeveyn):
    a = []
    for e in ebeveyn:
        a += ["-p", e]
    return git("commit-tree", agac, *a, "-m", "benzetim").strip()


T = json.load(open(os.path.join(BURA, "tara.json"), encoding="utf-8"))
D = T["dallar"]
KUYRUK = open(os.path.join(os.environ["KUYRUK"]), encoding="utf-8").read()
asil = {a: d for a, d in D.items() if not d["icerik_mainde"] and not a.startswith("yedek-") and a != "koordinasyon"}
aday = {a: d for a, d in asil.items() if d["tarih"] >= "2026-12-22"}
eski = {a: d for a, d in asil.items() if a not in aday}

# kapsanan: baska bir adayin atasi ya da icerik alt kumesi
kapsayan = {}
for a, d in aday.items():
    u = [x for x in d["atasi_oldugu"] + d["icerik_kapsayan"] if x in aday]
    if u:
        kapsayan[a] = u


def son(a, gor=()):
    u = [x for x in kapsayan.get(a, []) if x not in gor]
    if not u:
        return a
    serbest = [x for x in u if x not in kapsayan]
    return serbest[0] if serbest else son(u[0], gor + (a,))


canli = [a for a in aday if a not in kapsayan]


def kendi(a):
    uc = aday[a]["uc"]
    mb = git("merge-base", GOVDE, uc).strip()
    govde = git("merge-base", "--is-ancestor", mb, ANA, kod=True)[0] != 0
    taban = GOVDE if govde else ANA
    d = [x for x in git("diff", "--name-only", taban + "..." + uc).splitlines() if x]
    return d, govde


for a in canli:
    aday[a]["kendi"], aday[a]["govde"] = kendi(a)


def sinif(a):
    n = a.split("claude/")[-1]
    kurallar = [(r"^ekokuma-teyit|^islam-tutarlilik", "teyit"), (r"^ek-okuma|^ek-pilot|^rivayet|^umit-kunye", "ek okuma"),
                (r"^kisi-|^padisah-", "kişi"), (r"^savas-", "savaş"), (r"^yerlesim-", "yerlesim"),
                (r"-yama|^breda|^mukerrer-duzelt|^postit-", "yama"), (r"^kronoloji-", "kronoloji-oneri"),
                (r"^baglanti", "baglanti"), (r"^olay-", "olay-harita"), (r"^kunduz", "kunduz"),
                (r"^defter|^celiski-(savas|hk)|^kudus-zincir|^hindistan-okuma", "defter"),
                (r"^arac-|^kasa-kapi|harita-gezi", "araç")]
    for d, s in kurallar:
        if re.search(d, n):
            return s
    return "denetim"


def veri(a):
    return [f for f in aday[a]["kendi"] if f.startswith(("data/", "js/", "css/")) or f == "index.html"]


def kuyrukta(a):
    return bool(re.search(r"(?<![\w-])" + re.escape(a) + r"(?![\w-])", KUYRUK))


def kademe(a):
    s = sinif(a)
    if a.startswith("kron-capraz"):
        return 7
    if s == "defter":
        return 6
    if s == "teyit":
        return 2
    if s in ("ek okuma", "kişi", "savaş") and veri(a):
        return 3
    if s in ("yama", "kunduz") and veri(a):
        return 5 if a.startswith("postit") else 4
    if veri(a):
        return 5
    return 1


BAS = ["ekokuma-teyit-havva-1223-birlesik", "claude/ekokuma-teyit-mac-2212", "ekokuma-teyit-emrelic-2212",
       "ekokuma-teyit-umit-2212", "ekokuma-teyit-tartisma-emrelic-1223", "yemen-zebid-yama-emrelic-1223",
       "mukerrer-duzelt-kasa-1223", "antlasma-yama-1223", "amenofis-yama-emrelic-1223",
       "breda-kaynak-1223", "olay-harita-yama-g6-kasa-1223", "hindistan-tur-yama-1223", "kunduz-bagram-kasa-1223"]


def anahtar(a):
    if a == "yemen-zebid-yama-emrelic-1223":
        return (2, BAS.index(a), a)
    return (kademe(a), BAS.index(a) if a in BAS else 100, a)


sirali = sorted(canli, key=anahtar)
no = {a: i + 1 for i, a in enumerate(sirali)}

# tek tek ana ile, sonra ortak dosyali ciftler
tekil = {}
for a in sirali:
    agac, c = birlestir(ANA, aday[a]["uc"])
    tekil[a] = (c, None if c else isle(agac, ANA, aday[a]["uc"]))
ciftler, denenen = [], 0
for i, a in enumerate(sirali):
    for b in sirali[i + 1:]:
        ortak = sorted(set(aday[a]["kendi"]) & set(aday[b]["kendi"]))
        if not ortak:
            continue
        cat = None
        if tekil[a][1] and not tekil[b][0]:
            denenen += 1
            cat = birlestir(tekil[a][1], aday[b]["uc"])[1]
        ciftler.append((a, b, ortak, cat))
gercek = [c for c in ciftler if c[3]]

# sirali benzetim (defter dosyalari union = iki taraf korunur)
fd, oz = tempfile.mkstemp(suffix=".attr")
os.write(fd, "".join(x + " merge=union\n" for x in DEFTER).encode())
os.close(fd)
ON = ("-c", "core.attributesFile=" + oz.replace("\\", "/"))
bas = git("rev-parse", ANA).strip()
kural_sonuc = []
for k in KURAL:
    agac, c = birlestir(bas, k, on=ON, taban=k + "^")
    kural_sonuc.append((k, c))
    if not c:
        bas = isle(agac, bas)
zincir = {}
for a in sirali:
    agac, c = birlestir(bas, aday[a]["uc"], on=ON)
    zincir[a] = c
    if not c:
        bas = isle(agac, bas, aday[a]["uc"])
os.remove(oz)

# yukleyici
yuk = git("show", ANA + ":index.html") + git("show", ANA + ":js/app.js") + git("show", ANA + ":data/paket_kunye.json")
yeni, dokunan = collections.OrderedDict(), []
for a in sirali:
    f = [x for x in ("index.html", "js/app.js") if x in aday[a]["kendi"]]
    if f:
        dokunan.append((a, f))
    for x in git("diff", "--name-only", "--diff-filter=A", ANA + "..." + aday[a]["uc"]).splitlines():
        if re.match(r"data/[^/]+\.js$", x):
            ad = os.path.basename(x)[:-3]
            if not re.search(r"\b" + re.escape(ad) + r"\b", yuk):
                yeni.setdefault(x, []).append(a)


def kosul(a):
    k = []
    if a == "yemen-zebid-yama-emrelic-1223":
        k.append("teyit-tartisma (gizli'yi kapsar) SONRASI; rebase sonrası yayin_tutarlilik yeniden")
    if sinif(a) in ("teyit", "ek okuma", "kişi", "savaş") and veri(a):
        k.append("yayin_tutarlilik.js: yeni TUTARSIZ yok")
    if any(a in v for v in yeni.values()):
        k.append("yükleyici satırı")
    if sinif(a) == "savaş":
        k.append("yükleyici MACAIR'de (kuyruk)")
    if a == "olay-harita-yama-g6-kasa-1223":
        k.append("breda-kaynak-1223 SONRASI; denetle yeniden")
    if a == "breda-kaynak-1223":
        k.append("g6'dan ÖNCE; d değişti → ceviri-yenile")
    if a == "kunduz-bagram-kasa-1223":
        k.append("kapıda denetle koş")
    if a.startswith("yerlesim-yama") or a == "kronoloji-oneri-emrelic-1223":
        k.append("yalnız öneri metni; VERİ uygulanırken yerleşim yaması + kronoloji maddesi aynı commit")
    if a.startswith("kron-capraz"):
        k.append("BEKLE: MACAIR söylemeden girmez")
    if a == "hindistan-tur-yama-1223":
        k.append("breda + g6 SONRASI; kronoloji_sinir_benelux.js elle birleştir (Breda m-012232: breda metni + tur toprak-kazanc ikisi de korunur; g6 ile geriye.js)")
    if a == "emrelic-kimlik-2212":
        k.append("kimlik verisi main'de ZATEN VAR (diff 0); kalan yalnız index.html damga + BORC satırı → veri için alma")
    if tekil[a][0]:
        k.append("main ile ÇATIŞIYOR: " + ", ".join(tekil[a][0][:4]))
    if zincir[a] and not tekil[a][0]:
        k.append("sırada çatışıyor: " + ", ".join(zincir[a][:4]))
    if not kuyrukta(a):
        k.append("KASA kuyruğunda yok: sahibinden 'hazır' teyidi")
    if aday[a]["govde"]:
        k.append("gövde taşır")
    return "; ".join(k) or "-"


def numara(a):
    s = sorted({no[y if x == a else x] for x, y, o, c in gercek if a in (x, y)})
    return ",".join(map(str, s)) or "-"


BASLIK = {1: "Denetim ve araç (veriye dokunmaz)", 2: "Teyit (kapsayan ek okuma dalları) ve Yemen yaması",
          3: "Yeni kartlar: ek okuma / kişi / savaş", 4: "Veri yamaları (bağımlılık sırasıyla)",
          5: "Post-it ve öteki veri/kod dalları", 6: "Defter (sona; iki taraf korunur)", 7: "BEKLEYEN: kron-capraz"}
o = []
w = o.append
w("# KAPI SIRASI — 23 Aralık 2026")
w("")
w("Üretim: `py denetim/KAPI-SIRASI-1223/tara.py` sonra `sira.py` (KUYRUK ortam değişkeni = KASA kuyruk dosyası). "
  "Ölçüm KASA'da, `origin/main` = %s. Veriye ve hiçbir dala dokunulmadı; `denetle` / `yayin_tutarlilik` KOŞULMADI." % T["ana"])
w("")
w("## Sayım")
w("- Son 7 gün (16.12 sonrası) `main`'in atası olmayan ve ortak atası olan dal: %d; içeriği main'de: %d; yedek-*: %d."
  % (len(D), sum(d["icerik_mainde"] for d in D.values()),
     sum(1 for a, d in D.items() if a.startswith("yedek-") and not d["icerik_mainde"])))
w("- Aday (uç tarihi 22-23.12, yedek değil): %d; başka adayın içinde (kapsanan): %d; sıraya giren: %d (kuyrukta adı geçen %d)."
  % (len(aday), len(kapsayan), len(canli), sum(kuyrukta(a) for a in canli)))
say = collections.Counter(sinif(a) for a in canli)
w("- Sınıf başına: " + " · ".join("%s %d" % x for x in say.most_common()) + ".")
w("- Uç tarihi 16-21.12 olup main'de olmayan: %d (hazır SAYILMADI; en altta)." % len(eski))
w("")
w("\"Hazır\" mekanik ölçülemez: tarih + kapsama + çatışma ölçüldü. Kuyrukta adı olmayan dalın bittiği teyit edilmedi.")
w("")
w("## Gövde uyarısı")
g = git("log", "--format=%h %s", ANA + ".." + GOVDE).strip().splitlines()
w("`%s` (`kron-capraz-2212`) üstüne açılmış dallar (tabloda \"gövde taşır\") kendi işinden başka %d commit getirir: "
  "3 kural commit'i, BORC defteri devir satırları, \"yarım iş yedeği\", KRON-CAPRAZ dilimleri, `arac/uzak_erisim_kur.ps1`. "
  "İlk böyle dal birleştirilince hepsi girer (CLAUDE.md değişikliği dahil)." % (GOVDE, len(g)))
w("")
for l in g:
    w("- " + l[:130])
w("")
w("## Sıra")
w("")
w("**0. Kural/skill (cherry-pick):** " + " · ".join("%s %s" % (k, "ÇATIŞIYOR " + ",".join(c) if c else "temiz") for k, c in kural_sonuc))
w("")
w("\"dosya\" = dalın kendi (gövde hariç) / main'e göre toplam. \"çakışır\" = ikili sınamada GERÇEK çatışan sıra numaraları.")
onceki = None
for a in sirali:
    k = anahtar(a)[0]
    if k != onceki:
        w("")
        w("### " + BASLIK[k])
        w("")
        w("| no | dal | uç | sınıf | dosya | çakışır | ön koşul |")
        w("|---|---|---|---|---|---|---|")
        onceki = k
    d = aday[a]
    w("| %d | %s | %s | %s | %d/%d | %s | %s |" % (no[a], a, d["uc"][:9], sinif(a), len(d["kendi"]), len(d["dosyalar"]), numara(a), kosul(a)))
w("")
w("## Kapsanan dallar (ayrıca ALINMAZ)")
w("")
w("| dal | uç | içinde olduğu |")
w("|---|---|---|")
for a in sorted(kapsayan):
    w("| %s | %s | %s |" % (a, aday[a]["uc"][:9], son(a)))
w("")
w("## Çakışma matrisi")
w("")
defterli = [c for c in gercek if set(c[3]) <= set(DEFTER)]
diger = [c for c in gercek if c not in defterli]
w("Ortak dosyalı çift: %d; `git merge-tree` ile sınanan: %d (sınanmayan %d çiftte bir uç zaten main ile çatışıyor); "
  "gerçek çatışan: %d (yalnız defter: %d; veri/kod/kural: %d)."
  % (len(ciftler), denenen, len(ciftler) - denenen, len(gercek), len(defterli), len(diger)))
w("")
w("### Defter DIŞI gerçek çatışmalar")
w("")
for a, b, ortak, c in diger:
    w("- %d %s × %d %s: %s" % (no[a], a, no[b], b, ", ".join(c[:6]) + (" (+%d)" % (len(c) - 6) if len(c) > 6 else "")))
if not diger:
    w("- yok")
w("")
w("### Yalnız defter dosyasında çatışanlar (iki taraf korunur)")
w("")
w("; ".join("%d×%d" % (no[a], no[b]) for a, b, o_, c in defterli) or "yok")
w("")
w("### Aynı dosyaya dokunup temiz birleşen çiftler (veri/kod)")
w("")
for a, b, ortak, c in ciftler:
    f = [x for x in ortak if x.startswith(("data/", "js/", "arac/")) or x == "index.html"]
    if f and c == []:
        w("- %d × %d: %s" % (no[a], no[b], ", ".join(f[:4]) + (" (+%d)" % (len(f) - 4) if len(f) > 4 else "")))
w("")
w("### Sırayla benzetimde çatışan (yukarıdaki sıra, defterler union)")
w("")
z = [(a, c) for a, c in zincir.items() if c]
for a, c in z:
    w("- %d %s: %s%s" % (no[a], a, ", ".join(c[:6]), " (+%d)" % (len(c) - 6) if len(c) > 6 else ""))
if not z:
    w("- yok")
w("")
w("Çatışan dal benzetime eklenmedi; sonraki adımlar onsuz sınandı.")
w("")
w("## Bağımlılıklar")
w("- `yerlesim-yama-emrelic-1223` ↔ `kronoloji-oneri-emrelic-1223` (Seydişehir/Allakaket): iki dal da yalnız `denetim/` öneri metni, "
  "veri yok; dal olarak sıra serbest. Bağımlılık VERİ uygulanırken geçerli: yerleşim yaması ve kronoloji maddesi birlikte girmeli (Değişmez 2).")
w("- `breda-kaynak-1223` → `olay-harita-yama-g6-kasa-1223` (ikisi de `kronoloji_sinir_benelux.js`).")
w("- `ekokuma-teyit-gizli-emrelic-1223` → `yemen-zebid-yama-emrelic-1223`; gizli, `ekokuma-teyit-tartisma-emrelic-1223` içinde.")
w("")
w("## Yükleyici: js/app.js / index.html")
w("")
w("Bu iki dosyayı DEĞİŞTİREN dallar:")
for a, f in dokunan:
    w("- %d %s: %s" % (no[a], a, ", ".join(f)))
if not dokunan:
    w("- yok")
w("")
w("Yeni `data/*.js` getirip main'deki yükleyicide adı GEÇMEYEN dosyalar (%d):" % len(yeni))
w("")
w("| dosya | dal (no) |")
w("|---|---|")
for x, v in yeni.items():
    w("| %s | %s |" % (x, ", ".join("%s (%d)" % (a, no[a]) for a in v)))
w("")
ek = [os.path.basename(x)[:-3] for x in yeni if os.path.basename(x).startswith("ekokuma")]
if ek:
    w("**Öneri (tek seferde):** bütün kart dalları girdikten SONRA tek yükleyici commit'i; `js/app.js` ek okuma ad listesine "
      "(`\"ekokuma_havva_islam_1215\"` satırının yanına) şunlar eklenir, ardından `surum_damgala.py`. "
      "Kartların yayına hazır olup olmadığı (`yayin_adayi`) dosya sahibinden sorulur:")
    w("")
    w("```js")
    w("  " + ", ".join('"%s"' % x for x in ek) + ",")
    w("```")
diger_yeni = [x for x in yeni if not os.path.basename(x).startswith("ekokuma")]
if diger_yeni:
    w("")
    w("`index.html` `<script src>` satırı gerektirebilecekler (ek okuma dışı): " + ", ".join("`%s`" % x for x in diger_yeni))
w("")
w("## Eski dallar (uç 16-21.12, main'de yok; hazır sayılmadı)")
w("")
for a, d in sorted(eski.items(), key=lambda x: (x[1]["tarih"], x[0]), reverse=True):
    w("- %s %s %s%s" % (d["tarih"][5:], a, d["uc"][:9], " (main ile çatışır: %d dosya)" % len(d["ana_catisma"]) if d["ana_catisma"] else ""))
w("")
w("## Kuyrukla fark")
ucl = {d["uc"][:9]: a for a, d in D.items()}
sha = [s for s in re.findall(r"\b[0-9a-f]{9}\b", KUYRUK) if s not in KURAL]
yok = [s for s in sha if s not in ucl]
for s in yok:
    r = git("branch", "-r", "--contains", s, kod=True)[1].split()
    w("- kuyruktaki `%s` bugün hiçbir adayın ucu değil (içeren dal: %s)" % (s, ", ".join(x[7:] for x in r[:3]) or "bulunamadı"))
if not yok:
    w("- kuyruktaki bütün uçlar güncel")
open(os.path.join(KOK, "denetim", "KAPI-SIRASI-1223.md"), "w", encoding="utf-8", newline="\n").write("\n".join(o) + "\n")

print("aday", len(aday), "kapsanan", len(kapsayan), "sira", len(canli), dict(say))
print("kural", kural_sonuc)
for a in sirali:
    print(no[a], a, kademe(a), "K" if kuyrukta(a) else "-")
print("cift", len(ciftler), "gercek", len(gercek), "defterDisi", len(diger))
for a, b, _, c in diger[:60]:
    print(" x", no[a], no[b], c[:3])
print("zincir", [(no[a], c[:3]) for a, c in zincir.items() if c])
print("dokunan", [(a, f) for a, f in dokunan])
print("yeni", len(yeni), list(yeni)[:40])
