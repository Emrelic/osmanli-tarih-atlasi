# -*- coding: utf-8 -*-
"""Dalga 9-12 (1886-1920) kapsama olcumu. Yalniz okur, modelsiz.
py -I -X utf8 kapsama.py <olay_tum.json> <esleme.tsv> <dok.json> <cikti.tsv>"""
import sys, json, csv, datetime, collections
olay_yol, esl_yol, dok_yol, cikti = sys.argv[1:5]
G = datetime.date.fromisoformat
def gun(s):
    try:
        return G(s[:10])
    except Exception:
        return None
olay = [e for e in json.load(open(olay_yol, encoding="utf-8"))["olaylar"] if "1886-01-01" <= e["gun"] <= "1920-12-31"]
esl = collections.defaultdict(list)
for r in csv.DictReader(open(esl_yol, encoding="utf-8"), delimiter="\t"):
    esl[int(r["gwcode"])].append(r)
dok = json.load(open(dok_yol, encoding="utf-8"))
kun = {i: (f, t) for i, f, t, h in dok["dev"]}
# Osmanli cekirdegi devletler.js'te kunye degil (cekirdek); omru LAB hat_1923_uc.js ile ayni varsayim
kun.setdefault("osmanli", ("1299-01-01", "1922-11-01"))
hatlar = collections.defaultdict(list)
for hid, tar, f, t, kat, ad in dok["hat"]:
    for x in tar:
        hatlar[x].append((hid, gun(f), gun(t), kat))
DILIM = [("1886-1895", "1886-01-01", "1895-12-31"), ("1896-1905", "1896-01-01", "1905-12-31"),
         ("1906-1913", "1906-01-01", "1913-12-31"), ("1914-1920", "1914-01-01", "1920-12-31")]
def dilim(g):
    return next(a for a, b, c in DILIM if b <= g <= c)
def kaynak_sinifi(kod):
    # TAHMIN: bolge kurali (gwcode araligi). Okunabilirlik oturumun 15.12 erisim deneyiminden.
    if kod in (339, 340, 344, 345, 346, 349, 350, 352, 355, 360, 371, 372, 373, 630, 640) or 600 <= kod < 700:
        return "okunabilir-Chrome", "TDV (WebFetch/curl 403; yalniz Emre Chrome) + DergiPark/TTK (acik)"
    if 400 <= kod < 600:
        return "okunabilir-acik", "Hertslet, Map of Africa by Treaty (archive.org) + antlasma metinleri"
    if kod < 200:
        return "okunabilir-acik", "antlasma metinleri (Avalon, OAS/hakem kararlari RIAA - BM acik)"
    if 700 <= kod < 900 or kod >= 8000:
        return "okunabilir-acik", "Aitchison, Treaties, Engagements and Sanads (archive.org) + antlasma metinleri"
    if 200 <= kod < 400:
        return "okunabilir-acik", "antlasma metinleri (Avalon, LoN Treaty Series - BM acik)"
    if 900 <= kod < 1000:
        return "belirsiz", "birincil nesir aranmadi"
    return "belirsiz", "bolge kurali yok"
satir, say = [], collections.defaultdict(collections.Counter)
for e in olay:
    g = G(e["gun"])
    rr = esl.get(e["kod"], [])
    # olayin gunune en uygun esleme kaydi: araligi gunu icerenler; yoksa gunden hemen once biten (bitis olayi)
    uy = [r for r in rr if r["baslangic"] <= e["gun"] <= r["bitis"]] or \
         [r for r in rr if abs((G(r["bitis"]) - g).days) <= 3 or abs((G(r["baslangic"]) - g).days) <= 3]
    anahtar = "|".join(sorted({r["atlas_harita_anahtari(ana|diger)"] for r in uy})) if uy else ""
    durum = "|".join(sorted({r["durum"] for r in uy})) if uy else "ESLEME-YOK"
    # kunye: tablodaki kunye idleri + anahtarin kendisi (somurge kunyelerinde harita=metropol oldugu icin tablo bos kalir)
    K = {k for r in uy for k in r["atlas_kunye_idleri"].split("|") if k}
    K |= {k for r in uy for k in r["atlas_harita_anahtari(ana|diger)"].split("|") if k in kun}
    if e["kod"] == 640:
        K.add("osmanli")
    K = sorted(K)
    def canli(k, tol=0):
        f, t = kun.get(k, (None, None))
        return k in kun and (not f or G(f) - datetime.timedelta(days=tol) <= g) and (not t or G(t) + datetime.timedelta(days=tol) >= g)
    kunye_canli = [k for k in K if canli(k)]
    kunye_yakin = [k for k in K if not canli(k) and canli(k, 60)]
    hk = [h for k in K for h in hatlar.get(k, [])]
    aktif = [h for h in hk if h[1] and h[2] and h[1] <= g <= h[2]]
    kir = [h for h in hk if (h[1] and abs((h[1] - g).days) <= 60) or (h[2] and abs((h[2] - g).days) <= 60)]
    madde = bool(e.get("toprak_madde_var") or e.get("madde_var"))
    eksik = []
    if not madde: eksik.append("madde")
    if not kunye_canli and kunye_yakin: eksik.append("kunye-gun-farki")
    elif not kunye_canli: eksik.append("kunye")
    if not kir: eksik.append("hat-kirilmasi")
    ks, kn = kaynak_sinifi(e["kod"])
    d = dilim(e["gun"])
    say[d]["olay"] += 1
    if eksik: say[d]["eksik"] += 1
    for x in eksik: say[d]["eksik_" + x] += 1
    if eksik: say[d]["kaynak_" + ks] += 1
    satir.append([d, e["gun"], e["kod"], e["ulke"], e["tur"], e.get("fark_km2", ""), durum, anahtar,
                  "|".join(kunye_canli), "E" if madde else "H", e.get("n_madde", 0), len(aktif), len(kir),
                  ",".join(eksik) or "-", "gerekli" if eksik else "gerekmez", ks if eksik else "-", kn if eksik else "-"])
bas = ["dilim", "gun", "gwcode", "cshapes_ulke", "tur", "fark_km2", "esleme_durum", "atlas_anahtar", "kunye_canli",
       "madde_30g", "n_madde", "hat_aktif", "hat_kirilma_60g", "eksik", "kaynak_okumasi", "kaynak_sinifi", "aday_kaynak"]
with open(cikti, "w", encoding="utf-8", newline="") as f:
    w = csv.writer(f, delimiter="\t", lineterminator="\n"); w.writerow(bas); w.writerows(satir)
print(json.dumps({d: dict(c) for d, c in say.items()}, ensure_ascii=False, indent=1))
print("toplam", len(satir), collections.Counter(s[13] for s in satir).most_common(8))
print("esleme", collections.Counter(s[6] for s in satir))
