# -*- coding: utf-8 -*-
"""emrelic_b.py ara olcumunden EMRELIC-B.tsv uretir. Hukum otomatik; SINIF ve not elle (asagidaki tablo).

Kullanim (depo kokunden):
  py -X utf8 denetim/SINIR-DUNYA-1223/emrelic_b_rapor.py <olaylar.tsv> <ara.json> <CShapes.geojson> <olay_uyum.tsv>
Hukum: p = boyali ornek noktalarda ONCE ve SONRA birlikte dogru payi. p>=0.8 UYUMLU; p>=0.3 KISMI; alti UYUMSUZ;
boyasiz pay >=0.75 ya da boyali nokta yok: OLCULEMEDI.
"""
import collections, contextlib, csv, io, json, os, sys

sys.path.insert(0, os.path.abspath("arac"))
from shapely.geometry import shape, Point
from shapely import make_valid, prepare
with contextlib.redirect_stdout(io.StringIO()):
    import girdi
    Y = girdi.yukle()
Y = Y[0] if isinstance(Y, tuple) else Y

OLAY, ARA, CS, UYUM = sys.argv[1:5]
BURA = os.path.dirname(os.path.abspath(__file__))
OL = list(csv.DictReader(open(OLAY, encoding="utf-8"), delimiter="\t", quoting=csv.QUOTE_NONE))
J = json.load(open(ARA, encoding="utf-8"))
UY = {}
if os.path.exists(UYUM):
    for r in csv.DictReader(open(UYUM, encoding="utf-8"), delimiter="\t"):
        UY[r["kimlik"]] = r["hukum"]

T, V, A, B = "TASARIM", "VERİ", "ARAÇ", "BAYAT"
# (satirlar, sinif, not) - UYUMLU olmayan her satir burada siniflanir
EL = [
 ((2, 3, 4), T, "fiilî ilan günü (atlas 1991-12-16 / 10-18 / 09-23); CShapes SSCB'nin resmî sonunu (12-26) yazar"),
 ((5,), T, "halefler ilan günlerinde ayrılmış; CShapes 12-21 (Alma-Ata) günü"),
 ((8,), T, "atlas ilan günü 1991-09-09; CShapes 09-06"),
 ((9, 10), T, "Gürcistan atlasta 1991-04-09 ilanıyla; CShapes 09-06"),
 ((11, 12, 13), T, "ilan günü 1991-08-31; CShapes 09-01 (1 gün)"),
 ((6, 7), V, "önce günü Özbek petekleri Türkmen alanına taşıyor (~%20); yerleşim noktalarında veri doğru"),
 ((16, 17), V, "Sina'da 1967-1982 İsrail işgali yerleşim verisinde yok (s:/isg yok); harita olaydan önce de Mısır"),
 ((18,), T, "Doğu Timor fiilî 1975-12-07'de el değiştirdi; 27. eyalet ayrı boya anahtarı (endonezya-dogu-timor)"),
 ((19, 20), T, "atlas Saygon'un düştüğü 04-30'da değiştiriyor; CShapes kaydı 04-30'u son gün sayar (1 gün)"),
 ((21, 22), V, "Hindistan petekleri Doğu Pakistan/Bangladeş alanına taşıyor; Bangladeş'te sahipli nokta az"),
 ((24, 25), T, "fiilî devir 1963 (UNTEA sonrası); alanın %87'si boyasız (yerleşim eksik, ayrı satır)"),
 ((28, 29, 30), V, "Golan'da Suriye yerleşim noktası yok (İsrail petekleri önceden taşıyor); Sina işgali verisi yok"),
 ((31,), T, "gün: atlas savaşın ilk günü 06-05'te değiştiriyor, CShapes 06-09; doğu kıyıda %26 Ürdün petek taşması"),
 ((32,), V, "Gazze atlasta 06-05 (savaşın ilk günü) İsrail; fiilî düşüş 06-06/07 (kaynak gerek)"),
 ((33, 34), V, "1963-09-16..1965-08-09 Singapur'un Malezya dönemi yerleşim zincirinde yok"),
 ((38,), A, "CShapes Singapur kaydı 1962-12-31'de biter, Malezya 1963-09-16'da başlar (kayıt boşluğu)"),
 ((39, 40, 41), V, "Güney Arabistan Federasyonu (gwcode 6801) künyesi yok; sultanlıklar/İngiltere ayrı boyalı"),
 ((42,), T, "Kuveyt himaye döneminde de ayrı boyalı; %36 Irak petek taşması (yerleşim azlığı)"),
 ((43, 44, 45), T, "atlas Cenevre günü 1954-07-21; CShapes 05-01 (fiilî dayanağı gösterilmemiş)"),
 ((46, 47), V, "atlas 1951-05-23 (17 Madde, hukukî); Çamdo 1950-10'da fiilen alındı (kaynak gerek)"),
 ((52, 54), V, "Azad Keşmir'de yerleşim noktası yok; alan komşu petekler ve boşluk (ayrı satır)"),
 ((53, 55), T, "atlas fiilî katılım günü 1947-10-26; CShapes ateşkes 1949-01-05"),
 ((56, 59), V, "Batı Şeria 1948-67: güney yerleşimlerin (Hebron, Eriha, Ramallah...) verisi yok, İsrail petekleri boyuyor"),
 ((57,), A, "harita Gazze'yi 1948-05-14'te Mısır'a geçiriyor (doğru); eşleme ek kimlikten sonra yeniden sınandı"),
 ((58,), V, "güney ve Batı Şeria'da sahipli yerleşim az; Mısır/Ürdün petekleri İsrail alanına taşıyor"),
 ((60,), V, "Azad Keşmir'de yerleşim noktası yok (ayrı satır)"),
 ((61,), T, "Cammu-Keşmir prensliği İngiliz Hindistanı döneminde de ayrı boyalı"),
 ((62, 63), T, "prenslikler (Bahavelpur, Kalat, Swat, Cammu-Keşmir) ayrı boyalı; CShapes Hindistan/Pakistan'a sayar"),
 ((69, 70), T, "atlas fiilî teslim/işgal günü (09-09 güney, 08-26 kuzey); CShapes 08-15"),
 ((71, 75), T, "Tayvan devri atlasta 1945-10-25 (fiilî teslim); CShapes 08-15"),
 ((72, 73), V, "Güney Sahalin atlasta 09-02 (teslim imzası); Sovyet denetimi 08-25 dolayında (kaynak gerek)"),
 ((74,), T, "atlas 09-09 (güney teslimi) / 08-26 (kuzey); CShapes 08-14/15"),
 ((76,), T, "Kesiri/Kuayti sultanlıkları 1937'den önce de ayrı boyalı"),
 ((79,), T, "Aden 1937 öncesi de metropol boyası (İngiltere); Hindistan'dan ayrılma boyada görünmez"),
 ((80,), T, "1932 ad birleşmesi: suud boyası aynı"),
 ((82,), T, "manda hukukî günü 1923-09-29; fiilî düzen 1921'de kurulu"),
 ((83, 84), T, "atlas 1921-07-11 (Urga'da hükümet); CShapes 03-13 geçici hükümet ilanı"),
 ((85, 86), T, "manda/işgal boyası (metropol, Suriye-Lübnan mandası) anlaşmadan önce de aynı"),
 ((88, 89, 90, 91, 92, 93), T, "atlas fiilî işgal/manda günlerini gösterir; CShapes San Remo (04-26) hukukî günü"),
 ((94,), T, "Hive atlasta 1920-04-26'da Harezm Halk Cum. (ayrı devlet); CShapes 02-02'de Rusya sayar"),
 ((97, 98), T, "fiilî Osmanlı işgali 1918-04 (Kars 04-25); CShapes antlaşma günü 03-03"),
 ((99,), T, "Katar 1913'ten itibaren ayrı boyalı; 1916 himaye antlaşması boyayı değiştirmez"),
 ((100,), T, "Kıbrıs 1878'den beri fiilî İngiliz; 1914 ilhakı boyayı değiştirmez"),
 ((101,), T, "Arabistan kısmı 1913'ten beri Suud boyalı; CShapes savaş ilanında ayırır"),
 ((106,), T, "Ege adaları egemenlik Osmanlı + isg: Yunanistan; bu ölçüm isg katmanını okumaz"),
 ((107,), T, "Londra Antlaşması sonrası kalan Osmanlı noktaları Ege adaları (hukuken belirsiz) ve isg"),
 ((110,), T, "Arnavutluk atlasta 1912-11-28 ilanıyla; CShapes 1913-01-01"),
 ((111,), T, "Trablus/Bingazi haritada 10-18'de İtalya'ya geçiyor; %29 boyasız iç çöl"),
 ((112, 113, 114), T, "Kuzey Malay sultanlıkları 1909 öncesi de Siyam boyasında değil (tabiiyet ayrı boya)"),
 ((119, 120), T, "1904 sınır düzeltmesi: atlas sol yakayı 1893'te Fransa'ya, sağ yakayı 1907'ye bağlar; 1904 kırılması yok"),
 ((122,), A, "Pahang/Perak 1896 öncesi ingiliz-malaya boyalı; eşleme eklendikten sonra kalan fark"),
 ((123,), T, "himaye altındaki sultanlık 1896 öncesi ingiliz-malaya boyalı"),
 ((126, 127), T, "Durand hattı: denetim anlaşmadan önce de İngiliz boyalı; %59 boyasız"),
 ((128,), T, "Yukarı Laos 1893 öncesi Lao krallıkları boyasında; CShapes Annam sayar"),
 ((129, 130), T, "Siyam'a tabi Lao krallıkları ayrı boyalı; Luang Prabang noktası 1893 sonrası siyam boyalı (veri fransiz-cinhindi, sebep ölçülemedi)"),
 ((131,), T, "Mütareke Kıyıları atlasta 1892 öncesi de ayrı boyalı"),
 ((132,), T, "Brunei himaye öncesi de ayrı boyalı; %55 Sarawak petek taşması"),
 ((133, 134), T, "Sarawak/Kuzey Borneo himaye öncesi de ayrı boyalı"),
 ((135,), T, "1888 Pahang himayesi: CShapes önceki kaydı yok, atlas sultanlığı baştan boyar"),
 ((136,), T, "Maldivler sultanlığı himaye öncesi de ayrı boyalı"),
]
ELM = {}
for satirlar, s, n in EL:
    for i in satirlar:
        ELM[i] = (s, n)
PETEK_EL = {6, 7, 21, 22, 31, 42, 56, 58, 59, 132}


def hukum(c):
    if c.get("p") is None or c.get("boyasiz", 0) >= 0.75:
        return "ÖLÇÜLEMEDİ"
    return "UYUMLU" if c["p"] >= 0.8 else ("KISMİ" if c["p"] >= 0.3 else "UYUMSUZ")


f = lambda x: "" if x is None else "%.2f" % x
bas = ["sira", "gun", "once_gunu", "sonra_gunu", "ulke", "gwcode", "tur", "madde_id", "hukum", "sinif",
       "p_ikisi", "p_once", "p_sonra", "boyasiz", "veri_p", "atlas_gun_farki", "hatsiz_ada", "petek_tasmasi",
       "cshapes_once", "cshapes_sonra", "harita_once", "harita_sonra", "olay_harita_uyum", "not"]
SAT, eksik = [], []
for c in J["satir"]:
    n = c["n"]
    r = OL[n]
    h = hukum(c)
    if n in (39, 40, 41):
        h = "ÖLÇÜLEMEDİ"
    sinif, nt = ("", "")
    if h != "UYUMLU":
        if n in ELM:
            sinif, nt = ELM[n]
        elif h == "ÖLÇÜLEMEDİ":
            nt = "alanın %d%%'i boyasız (yürüyüş sınırı / boşluk) ya da ayırt edilemiyor" % round(100 * c.get("boyasiz", 0))
        else:
            eksik.append(n)
    ada = c.get("ada_hatsiz") or 0
    vg = c.get("veri_gun")
    SAT.append([n + 1, r["gun"], c["g0"], c["g1"], r["ulke"], r["gwcode"], r["tur"], r["madde_id"], h, sinif,
                f(c.get("p")), f(c.get("p0")), f(c.get("p1")), f(c.get("boyasiz")), f(c.get("veri_p")),
                "" if not vg or h == "UYUMLU" else "%+d (%s)" % (vg[1], vg[0]),
                "EVET %d%%" % round(100 * ada) if ada >= 0.1 else "",
                "EVET" if n in PETEK_EL else "",
                c.get("cs0", ""), c.get("cs1", ""), c.get("boya0", ""), c.get("boya1", ""),
                UY.get(r["madde_id"], ""), nt])

# yerlesim eksigi satirlari
CSF = json.load(open(CS, encoding="utf-8"))["features"]
for kod, ad, gun in ((7708, "Azad Keşmir", "1948-01-01"), (851, "Batı Yeni Gine", "1955-01-01")):
    ft = [x for x in CSF if x["properties"]["gwcode"] == kod][0]
    g = make_valid(shape(ft["geometry"]))
    prepare(g)
    ic = [y for y in Y if y.get("lat") is not None and g.contains(Point(y["lon"], y["lat"]))]
    sahipli = [y["ad"] for y in ic if any(p["f"] <= gun < p["t"] for k in ("s", "v", "d") for p in y.get(k) or [])]
    s = [""] * len(bas)
    s[0], s[1], s[4], s[5], s[6], s[8], s[9] = "EK-%d" % kod, gun, ad, str(kod), "yerleşim eksiği", "UYUMSUZ" if not sahipli else "KISMİ", "VERİ"
    s[-1] = "CShapes alanında %d nokta, %s günü sahipli %d: %s" % (len(ic), gun, len(sahipli), ", ".join(sahipli) or "yok")
    SAT.append(s)

with open(os.path.join(BURA, "EMRELIC-B.tsv"), "w", encoding="utf-8", newline="\n") as F:
    F.write("\t".join(bas) + "\n")
    for s in SAT:
        F.write("\t".join(str(x).replace("\t", " ") for x in s) + "\n")
ol = SAT[:-2]
print("damga", J["damga"])
print("hukum", collections.Counter(s[8] for s in ol))
print("sinif x hukum", sorted(collections.Counter((s[9] or "-", s[8]) for s in ol if s[8] != "UYUMLU").items()))
for t in ("bağımsızlık/oluşum", "bitiş", "sınır değişimi"):
    print(t, dict(collections.Counter(s[8] for s in ol if s[6] == t)))
print("hatsiz ada", sum(bool(s[16]) for s in ol), "petek", sum(bool(s[17]) for s in ol))
print("uyum", collections.Counter(s[22] for s in ol if s[22]))
print("SINIFSIZ", eksik)
for s in SAT[-2:]:
    print(s[4], s[-1])
