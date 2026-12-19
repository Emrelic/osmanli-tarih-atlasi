# -*- coding: utf-8 -*-
"""Ölçüm JSON'larını TSV'ye çevirir, eski hükümleri (ENKLAV-1103/1104, ESKLAV-ENKLAV-1201) eşler. Modelsiz.

Kullanım: python ENKLAV-TARAMA-1219-tablo.py <olcum.json> [olcum.json...]
"""
import collections, csv, json, math, os, re, sys
from shapely import STRtree
from shapely.geometry import Point, shape

D = os.path.dirname(os.path.abspath(__file__))
KOK = os.path.dirname(D)
sys.path[:0] = [os.path.join(KOK, "arac"), os.path.join(KOK, "arac", "olc_enklav")]
import gun as _gun
from _ortak import km2
g = _gun.gun
KARASAL = ("ENKLAV", "EKSKLAV", "ENKLAV-DEVLET")


def jsn(*y):
    return json.load(open(os.path.join(D, *y), encoding="utf-8"))


def km(a, b):
    la1, la2 = math.radians(a[0]), math.radians(b[0])
    h = math.sin((la2 - la1) / 2) ** 2 + math.cos(la1) * math.cos(la2) * math.sin(math.radians(b[1] - a[1]) / 2) ** 2
    return 12742 * math.asin(min(1, math.sqrt(h)))


# --- eski hükümler
ESKI = collections.defaultdict(list)
for dz, ad, hd in [("ENKLAV-1103", "adaylar", "hukumler")] + [("ENKLAV-1104", "aday%d" % i, "hukumler%d" % i) for i in range(2, 10)]:
    h = jsn(dz, hd + ".json")
    ks = sorted(k for k in h if k != "_aciklama")
    for a, k in zip(jsn(dz, ad + ".json"), ks):
        v = h[k]
        ESKI[a["devlet"]].append(dict(no=dz[-4:] + "/" + k, f=g(a["f"]), t=g(a["t"]), n=a["nokta"], kova=v["kova"],
                                      guven=v.get("guven", ""), ger=v.get("gerekce", ""), kay=v.get("kaynak", ""),
                                      duz=v.get("duzeltme", ""), yer={y["ad"] for y in a["yerlesimler"]}))
nh = jsn("ESKLAV-ENKLAV-1201", "nihai2.json")
for i in range(1, 9):
    for a in jsn("ESKLAV-ENKLAV-1201", "kuyruk2_S%d.json" % i):
        v = nh.get(a["no"])
        if v and v["_kalite"] == "güçlü" or v and v["_kalite"] == "guclu":
            kova = {"GERCEK": "GERCEK", "ATLAS-HATASI": "YAPAY-1201"}.get(v["sonuc"], v["sonuc"])
            ESKI[a["devlet"]].append(dict(no="1201/" + a["no"], f=g(a["f"]), t=g(a["t"]), n=a["merkez"][::-1], kova=kova,
                                          guven="KAYNAKLI", ger=v["neden"], kay=v["kaynak"], duz=v["duzeltme"], yer=set()))

ZAYIF = re.compile(r"wikipedia|vikipedi|britannica|EB1911", re.I)


def eski_bul(dev, fi, ti, n, yer):
    en = None
    for e in ESKI.get(dev, ()):
        ort = min(ti, e["t"]) - max(fi, e["f"])
        if ort <= 0:
            continue
        d = km(n, e["n"])
        pu = 2 * bool(yer & e["yer"]) + (d < 40)     # ortak yerleşim ya da 40 km
        if pu:
            an = (pu, ort, -d)
            if en is None or an > en[0]:
                en = (an, e)
    return en and en[1]


def gerceklik(e, sinif):
    if sinif == "ARTEFAKT":
        return "GERÇEK DEĞİL (ölçüm)"
    if not e:
        return "SINANMADI"
    if e["kova"].startswith("YAPAY-m"):     # eski hüküm "noktasız parça" idi; bugünkü parça noktalı
        return "SINANMADI"
    akd = e["guven"] == "KAYNAKLI" and not (ZAYIF.search(e["kay"]) and not re.search(
        r"TDV|Treccani|JSTOR|Cambridge|Oxford|DergiPark|HLS|Iranica|Hrvatska", e["kay"]))
    if e["kova"].startswith("GERCEK"):
        return "GERÇEK" if akd else "SINANMADI"
    if e["kova"].startswith(("YAPAY", "BIRLES")):
        return "GERÇEK DEĞİL" if akd else "GERÇEK DEĞİL (ölçüm)" if e["guven"] == "OLCUM" else "SINANMADI"
    return "SINANMADI"


# --- bölge / parça (gerçeklik sınaması sırası)
def parca(n, fi, ti):
    la, lo = n
    if ti <= g("1500-01-01"):
        return "P4"
    if fi < g("1500-01-01") and ti - max(fi, g("1500-01-01")) < 3650:
        return "P4"
    avr = -25 <= lo <= 45 and 34 <= la <= 72 or -12 <= lo <= 37 and 28 <= la < 38
    return "P2" if avr else "P3"


# --- kara parçası (noktasız ada ayrımı)
KARA = []
for ft in json.load(open(os.path.join(KOK, "veri-kaynak", "ne_10m_land.geojson"), encoding="utf-8"))["features"]:
    s = shape(ft["geometry"])
    KARA += list(getattr(s, "geoms", [s]))
AG, KKM = STRtree(KARA), [km2(p) for p in KARA]


def kitada(n):
    q = Point(n[1], n[0])
    return any(KKM[i] >= 2.5e6 and KARA[i].contains(q) for i in AG.query(q))


# Aynı egemenin iki atlas kimliği (ör. ingiltere / ingiliz-nijerya): siyasi kopukluk değil, boya kimliği farkı.
AILE = [("ingil", "kanada-dominyon"), ("fransa", "fransiz"), ("ispanya", "ispanyol", "yeni-ispanya"), ("portekiz",),
        ("hollanda",), ("almanya", "alman-"), ("italya", "italyan"), ("belcika",), ("sardinya",), ("danimarka",),
        ("macaristan",), ("rusya", "sovyet", "rus-")]
IC_SAVAS = ("milliyetci", "vichy", "ozgur")


def aile(d):
    if not any(x in d for x in IC_SAVAS):
        for i, ek in enumerate(AILE):
            if d.startswith(ek):
                return i


def iki_kimlik(d, r):
    a = aile(d)
    return a is not None and sum(v for k, v in r.get("cevre", {}).items() if aile(k) == a) >= 0.5


say, satir, kor, sinif_dev = collections.Counter(), [], [], collections.Counter()
donem = collections.Counter()
for yol in sys.argv[1:]:
    J = json.load(open(yol, encoding="utf-8"))
    donem.update(J["say"])
    for a in J["aday"]:
        ol = a["olcum"]
        top = collections.Counter()
        sin = collections.Counter(r["sinif"] for r in ol)
        r = max(ol, key=lambda r: r["alan"])
        s = r["sinif"]
        if s in ("ARTEFAKT", "ANA") and len(sin) > 1:     # bir kesitte noktalıysa noktalı sayılır
            s = next(x for x, _ in sin.most_common() if x not in ("ARTEFAKT", "ANA"))
            r = max((x for x in ol if x["sinif"] == s), key=lambda r: r["alan"])
        if s == "ARTEFAKT" and not kitada(r["nokta"]):
            s = "NOKTASIZ-ADA"
        fi, ti = g(a["f"]), g(a["t"])
        # Elle: Alaska görevde eksklav sayılır; ölçüt 600 km tavanı yüzünden denizaşırı diyor.
        if a["devlet"] == "abd" and r["nokta"][0] > 54 and r["nokta"][1] < -130 and s == "DENIZASIRI":
            s = "EKSKLAV"
        # Boğazla ayrılan iki kara gövdesi (Rumeli/Anadolu): belirsiz-coğrafi
        if s == "DENIZASIRI" and min(r.get("ana_km", 99), r.get("kardes_km", 99)) <= 5:
            s = "BELIRSIZ-COGRAFI"
            r["not"] = "dar boğaz (≤5 km)"
        if s in KARASAL and iki_kimlik(a["devlet"], r):
            s = "IKI-KIMLIK"
        say[s] += 1
        if s in ("NOKTASIZ-ADA",) or s == "ARTEFAKT" and r["alan"] < 1000:
            continue
        sinif_dev[(a["devlet"], s)] += 1
        e = eski_bul(a["devlet"], fi, ti, r["nokta"], set(r["yer"]))
        oteki = [x for x in sin if x != r["sinif"]]
        ara = r.get("ana_hat") or {}
        satir.append(dict(
            no="", parca=parca(r["nokta"], fi, ti), devlet=a["devlet"], devlet_ad=a["devlet_ad"],
            yer=" · ".join(str(y) for y in r["yer"][:4]) or "(noktasız)", enlem=r["nokta"][0], boylam=r["nokta"][1],
            f=a["f"], t=a["t"], omur_gun=ti - fi, km2=round(r["alan"]), sinif=s, sinif_notu=r["not"].strip(" ·"),
            oteki_kesit_sinifi=",".join(oteki), motor_artefakti={"ARTEFAKT": "evet", "BOSLUK-KOPUGU": "evet (sahipsiz ara)",
                                                                "DAR-AYRIM": "evet (dar aralık)",
                                                                "IKI-KIMLIK": "evet (aynı egemenin iki kimliği)"}.get(s, "hayır"),
            cevre=" ".join("%s:%s" % x for x in r.get("cevre", {}).items()), deniz=r.get("deniz", ""),
            ana_km=r.get("ana_km", ""), ara_hat=" ".join("%s:%s" % x for x in ara.items()),
            gerceklik=gerceklik(e, s), eski_hukum="%s %s %s" % (e["no"], e["kova"], e["guven"]) if e else "",
            kaynak=re.sub(r"\s+", " ", e["kay"])[:300] if e else "", duzeltme=re.sub(r"\s+", " ", e["duz"])[:250] if e else ""))
    kor += J["koridor"]

satir.sort(key=lambda x: (x["parca"], KARASAL.index(x["sinif"]) if x["sinif"] in KARASAL else 9, x["sinif"], -x["km2"]))
for i, x in enumerate(satir, 1):
    x["no"] = "T%04d" % i
with open(os.path.join(D, "ENKLAV-TARAMA-1219.tsv"), "w", encoding="utf-8", newline="") as f:
    w = csv.DictWriter(f, satir[0].keys(), delimiter="\t", lineterminator="\n")
    w.writeheader()
    w.writerows(satir)

# --- koridorlar: komşulu (çevrenin >= %30'u başka devlet, deniz < %40), boy >= 10 km; aynı devlet + 60 km tek olgu
ks = []
for k in sorted(kor, key=lambda k: -k["boy_km"]):
    if k["boy_km"] < 10 or sum(k["cevre"].values()) < 0.3 or k["deniz"] >= 0.4:
        continue
    es = next((x for x in ks if x["devlet"] == k["devlet"] and km(x["nokta"], k["nokta"]) < 60), None)
    if es:
        es["f"], es["t"] = min(es["f"], k["f"], key=g), max(es["t"], k["t"], key=g)
        continue
    ks.append(dict(k))
with open(os.path.join(D, "ENKLAV-TARAMA-1219-koridor.tsv"), "w", encoding="utf-8") as f:
    f.write("devlet\tf\tt\tenlem\tboylam\tboy_km\tkucuk_yaka_km2\tcevre\tyer\tgerceklik\n")
    for k in ks:
        f.write("\t".join(map(str, (k["devlet"], k["f"], k["t"], *k["nokta"], k["boy_km"], k["kucuk_yaka_km2"],
                                    " ".join("%s:%s" % x for x in k["cevre"].items()),
                                    " · ".join(map(str, k["yer"])), "SINANMADI"))) + "\n")

print("ölçüm", dict(donem))
print("sınıf", say.most_common())
print("tsv", len(satir), "koridor ham", len(kor), "süzülmüş", len(ks))
print("parça×sınıf")
c = collections.Counter((x["parca"], x["sinif"]) for x in satir)
for k, v in sorted(c.items()):
    print("  ", *k, v)
print("gerçeklik (ENKLAV/EKSKLAV/ENKLAV-DEVLET)")
c = collections.Counter((x["parca"], x["gerceklik"]) for x in satir if x["sinif"] in KARASAL)
for k, v in sorted(c.items()):
    print("  ", *k, v)
c = collections.Counter((x["parca"], "ömür<1 yıl" if x["omur_gun"] < 365 else "km2<1000" if x["km2"] < 1000 else "büyük")
                        for x in satir if x["sinif"] in KARASAL and x["gerceklik"] == "SINANMADI")
print("sınanmamış kuyruk", sorted(c.items()))
print("en çok", sinif_dev.most_common(12))
