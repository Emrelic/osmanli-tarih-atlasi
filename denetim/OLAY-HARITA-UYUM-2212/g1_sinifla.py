# -*- coding: utf-8 -*-
"""g1 yeni harita olcumunu siniflar (YALNIZ OKUR veri). Otomatik siniflama; elle okunmadi.

Kullanim (depo kokunden):  py -I -X utf8 denetim/OLAY-HARITA-UYUM-2212/g1_sinifla.py <g1-ham.tsv>
Cikti: denetim/OLAY-HARITA-UYUM-2212/g1-yeni-harita-1223.{tsv,md}
"""
import collections
import contextlib
import csv
import io
import os
import re
import sys

BURA = os.path.dirname(os.path.abspath(__file__))
KOK = os.path.dirname(os.path.dirname(BURA))
sys.path.insert(0, os.path.join(KOK, "arac"))
os.chdir(KOK)
import olay_harita_uyum as U  # noqa: E402
with contextlib.redirect_stdout(io.StringIO()):
    import girdi
    Y = girdi.yukle()
Y = Y[0] if isinstance(Y, tuple) else Y
ham = sys.argv[1]
sys.stdout.reconfigure(encoding="utf-8")


def kat(h):
    return re.sub(r" \(.*", "", h)


n = list(csv.DictReader(open(ham, encoding="utf-8"), delimiter="\t"))
eski = {x["anahtar"]: x["yeni_hukum"] for x in csv.DictReader(
    open(os.path.join(BURA, "yeniden-g1-1223.tsv"), encoding="utf-8"), delimiter="\t") if x["grup"] == "grup1"}
M = {m["anahtar"]: m for m in U.yukle_maddeler()[0]}
yerler, zincirler = U.yer_tablosu(), U.zincir_tablosu()
K = U.kat_tablosu(yerler, zincirler)
YB = {}
for y in Y:
    YB.setdefault(y["ad"], y)


def olaylar_yer(m, gun):
    out = []
    for ad in U.madde_yerleri(m):
        tam = (U.yer_coz(ad, m, gun, K, zincirler, 30)
               or U.yer_coz(re.split(r"[(/]", ad)[0].strip(), m, gun, K, zincirler, 30))
        if tam and tam in YB and tam not in out:
            out.append(tam)
    return out


def degisimler(y, gun):
    """yerlesimde (kategori, gun_farki) listesi: her s/d/v/isg donem ucu."""
    out = []
    for k in ("s", "d", "v", "isg"):
        P = [(U.iso(p.get("f")), U.iso(p.get("t")), p.get("d") or k) for p in y.get(k) or []]

        def deger(g):
            return next((v for f, t, v in P if f is not None and t is not None and f <= g < t), None)

        # yalniz DEGER degisen uc sayilir (ayni sahibin donemi bolunmusse degisim degildir)
        for d in {u for f, t, _ in P for u in (f, t) if u is not None and u > U.iso("1281-01-01")
                  and u < U.iso("2000-12-31")}:
            once, sonra = deger(U.gun_ekle(d, -1)), deger(d)
            if once != sonra:
                out.append((k, (d - gun).days, sonra or once))
    return out


def sinifla(x):
    m = M.get(x["anahtar"])
    gun = U.iso(x["gun"])
    if m is None or gun is None:
        return "ARAC", "madde/tarih okunamadi"
    yl = olaylar_yer(m, gun)
    if not yl:
        return "ARAC", "olay yeri yerlesime baglanamadi (yer adi cozulemedi)"
    D = [(a, k, f, d) for a in yl for k, f, d in degisimler(YB[a], gun)]
    yak = [t for t in D if abs(t[2]) <= 30]
    ilgili = U.ilgili_devletler(m)
    tur = x["tur"] or "(tursuz)"
    if yak:
        kl = {t[1] for t in yak}
        if "d" in kl:
            return "PETEK-TASMA", "yerlesim d: zinciri degisiyor (%s), Osmanli govdesi olayla uyusmuyor (petek/yon/alan)" % yak[0][0]
        if "isg" in kl:
            return "TASARIM", "isgal katmaninda (isg:) degisiyor, govde degismez: %s" % yak[0][0]
        if "v" in kl:
            return "ARAC", "degisim v: (tabi) govdesinde; arac yalniz o: govdesini okur: %s" % yak[0][0]
        if "osmanli" not in ilgili:
            return "PETEK-TASMA", "s: degisiyor ama govde uyusmuyor: %s" % yak[0][0]
        return "ARAC", "yalniz yabanci s: degisiyor (%s); Osmanli govdesinde beklenen degisim yok" % yak[0][0]
    uzak = sorted((t for t in D if abs(t[2]) <= 730), key=lambda t: abs(t[2]))
    if uzak:
        a, k, f, _ = uzak[0]
        if tur == "antlasma":
            return "TASARIM", "antlasma gunu hukuki teyit; fiili devir zincirde %+d gun (%s %s)" % (f, a, k)
        return "VERI", "zincir olay gununde degil %+d gunde degisiyor (%s %s): gun uyumsuzlugu adayi" % (f, a, k)
    if tur == "antlasma":
        return "TASARIM", "antlasma: olay yerinde +-730 gunde el degisimi yok (statu teyidi); elle dogrulanmadi"
    if tur in ("savas", "kusatma", "isyan", "taht"):
        return "ARAC", "%s maddesi toprak:true ama olay yerinde +-730 gunde el degisimi yok (madde niteligi)" % tur
    return "VERI", "olay yerinde +-730 gunde hicbir el degisimi yok (%s): donem eksigi adayi (%s)" % (tur, yl[0])


for x in n:
    x["eski_1220"] = eski.get(x["anahtar"], "")
    x["sinif"], x["gerekce"] = "", ""
    h, e = kat(x["hukum"]), kat(x["eski_1220"])
    if h == "UYUMSUZ":
        x["sinif"], x["gerekce"] = sinifla(x)
    elif e == "UYUMSUZ":
        x["sinif"], x["gerekce"] = "BAYAT", "kosu 1222 haritasinda duzeldi"
    x["baslik"] = (M.get(x["anahtar"]) or {}).get("b", "")

cik = os.path.join(BURA, "g1-yeni-harita-1223")
with open(cik + ".tsv", "w", encoding="utf-8", newline="") as F:
    w = csv.DictWriter(F, list(n[0].keys()), delimiter="\t", lineterminator="\n", extrasaction="ignore")
    w.writeheader()
    w.writerows(n)

say = collections.Counter(kat(x["hukum"]) for x in n)
es = collections.Counter(kat(v) for v in eski.values())
U_ = [x for x in n if kat(x["hukum"]) == "UYUMSUZ"]
duz = [x for x in n if kat(x["eski_1220"]) == "UYUMSUZ" and kat(x["hukum"]) != "UYUMSUZ"]
boz = [x for x in U_ if kat(x["eski_1220"]) != "UYUMSUZ"]
L = ["# g1 (Osmanli) olay-harita uyumu: kosu 1222 haritasi", "",
     "Arac: `arac/olay_harita_uyum.py` (birlesik surum, 96144cfb7); madde secimi `g1_yeni_harita.py` "
     "(grup1.tsv kimlik listesi, %d madde). Siniflama `g1_sinifla.py`: OTOMATIK, maddeler elle okunmadi." % len(n), "",
     "| hukum | kosu 1220 | kosu 1222 |", "|---|---|---|"]
for k in ("UYUMLU", "UYUMSUZ", "UYUMLU-MERKEZE-DEVİR", "ÖLÇÜLEMEDİ"):
    L.append("| %s | %d | %d |" % (k, es[k], say[k]))
L += ["", "Onceki UYUMSUZ %d: duzelen **%d** (BAYAT), kalan **%d**; yeni bozulan **%d**; toplam UYUMSUZ %d."
      % (es["UYUMSUZ"], len(duz), len(U_) - len(boz), len(boz), len(U_)), "",
      "## Kalan + yeni UYUMSUZ siniflari", "", "| sinif | satir |", "|---|---|"]
for k, v in collections.Counter(x["sinif"] for x in U_).most_common():
    L.append("| %s | %d |" % (k, v))
L += ["", "Gerekce kirilimi:", ""]
for k, v in collections.Counter((x["sinif"], re.sub(r"[+-]?\d+", "N", x["gerekce"].split(" (")[0].split(": ")[0]))
                                for x in U_).most_common():
    L.append("- %s: %s: %d" % (k[0], k[1], v))
L += ["", "## Yeni bozulanlar (1220'de UYUMLU/diger, 1222'de UYUMSUZ)", ""]
for x in boz:
    L.append("- %s %s %s %s: %s | %s" % (x["kimlik"], x["gun"], x["sinif"], x["baslik"][:90], x["not"][:90], x["gerekce"][:120]))
L += ["", "## Duzelenler", ""]
for x in duz:
    L.append("- %s %s %s (%s)" % (x["kimlik"], x["gun"], x["baslik"][:90], x["hukum"]))
open(cik + ".md", "w", encoding="utf-8", newline="\n").write("\n".join(L) + "\n")
print("\n".join(L))
