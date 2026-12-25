# -*- coding: utf-8 -*-
"""İkinci tur: hukum2.tsv (elle devir hükmü) + geonames2.json -> sonuc2.tsv ve oranlar.
Kullanım: py -X utf8 degerlendir2.py . Yalnız hukum2.tsv'de satırı olan (işlenmiş) kayıtlar sayılır."""
import os, csv, json, math, collections

B = os.path.dirname(os.path.abspath(__file__))


def oku(ad):
    return json.load(open(os.path.join(B, ad), encoding="utf8"))


Y, G = oku("orneklem2.json"), oku("geonames2.json")
H = {int(r["no"]): r for r in csv.DictReader(open(os.path.join(B, "hukum2.tsv"), encoding="utf8"), delimiter="\t", quoting=csv.QUOTE_NONE)}

# koordinat istisnaları (GeoNames otomatik eşleşmesi yanıltıcı ya da nokta beyanlı temsil)
KOORD = {
 6: ("T", "nokta Preah Vihear tapınağı; GeoNames adayı il/kasaba"), 10: ("T", "körfez/yöre temsili"),
 46: ("T", "GeoNames adayı başka ad (Erdoğan 8 km)"), 51: ("D", "GeoNames 'Luchazes' (belediye merkezi) 0.7 km"),
 70: ("T", "GeoNames adayı başka Bikrampur (179 km)"), 73: ("T", "temsili nokta (Telida / Denali eteği); Telida köyü 14 km"),
 94: ("T", "kayıt yaklaşık iç nokta, yerleşim değil diye beyanlı"),
}
AD = {6: "T", 40: "D", 46: "T", 51: "T", 62: "D", 63: "T", 70: "T", 76: "T", 94: "T"}

satir = []
for y in Y:
    no = y["no"]
    if no not in H:
        continue
    a = G[str(no)]["aday"] or {}
    km = a.get("km")
    if no in KOORD:
        kh, knot = KOORD[no]
    elif a.get("es") and km is not None:
        kh, knot = ("D" if km <= 10 else "H"), "GeoNames %s %s" % (a.get("id"), a.get("name"))
    elif km is not None and km <= 10:
        kh, knot = "D", "GeoNames %s %s (ad yazımı farklı)" % (a.get("id"), a.get("name"))
    else:
        kh, knot = "T", "GeoNames'te eşleşme yok"
    ah = AD.get(no, "D" if a.get("es") else "T")
    h = H[no]
    hukum = [n for n, x in (("koordinat hatalı", kh), ("ad hatalı", ah), ("devir hatalı", h["devir"])) if x == "H"]
    hukum = " + ".join(hukum) or ("doğru" if (kh, ah, h["devir"]) == ("D", "D", "D") else "teyit edilemedi")
    satir.append(dict(no=no, ad=y["ad"], bolge=y["bolge"], devir_tabaka=y["devir"], lat=y["lat"], lon=y["lon"], km=km,
                      koordinat=kh, ad_h=ah, devir_h=h["devir"], guven=h["guven"] or "", hukum=hukum,
                      koordinat_dayanak=knot, devir_dayanak=h["devir_dayanak"]))

with open(os.path.join(B, "sonuc2.tsv"), "w", encoding="utf8", newline="\n") as f:
    f.write("\t".join(satir[0]) + "\n")
    for s in satir:
        f.write("\t".join("" if v is None else str(v) for v in s.values()) + "\n")


def wilson(x, n, z=1.96):
    if not n:
        return "-"
    p = x / n
    d = 1 + z * z / n
    c = p + z * z / (2 * n)
    r = z * math.sqrt(p * (1 - p) / n + z * z / (4 * n * n))
    return "%%%.1f (%d/%d), %%95 GA %%%.1f - %%%.1f" % (100 * p, x, n, 100 * max(0, c - r) / d, 100 * (c + r) / d)


def oran(L):
    hat = sum("hatalı" in s["hukum"] for s in L)
    dog = sum(s["hukum"] == "doğru" for s in L)
    return hat, dog, len(L) - hat - dog


hat, dog, tey = oran(satir)
print("işlenen", len(satir), "doğru", dog, "hatalı", hat, "teyit edilemedi", tey)
print("KAYIT", wilson(hat, hat + dog))
for ad, k, ilk in (("KOORDINAT", "koordinat", (0, 94)), ("AD", "ad_h", (1, 99)), ("DEVIR", "devir_h", (6, 46))):
    c = collections.Counter(s[k] for s in satir)
    print(ad, wilson(c["H"], c["H"] + c["D"]), "T", c["T"], "| birleşik", wilson(c["H"] + ilk[0], c["H"] + c["D"] + ilk[1]))
print("BIRLESIK KAYIT", wilson(hat + 7, hat + dog + 43))
print("ŞÜPHELİ", [s["no"] for s in satir if "ŞÜPHELİ" in s["devir_dayanak"]])
for k in ("bolge", "devir_tabaka"):
    for v in sorted({s[k] for s in satir}):
        h, d, t = oran([s for s in satir if s[k] == v])
        print("| %s | %d | %d | %d |" % (v, d, h, t))
