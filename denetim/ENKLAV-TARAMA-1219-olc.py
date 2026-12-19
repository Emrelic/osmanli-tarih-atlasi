# -*- coding: utf-8 -*-
"""Enklav / eksklav / koridor ölçümü (19 Aralık 2026). YALNIZ OKUR; modelsiz.

Kullanım: python ENKLAV-TARAMA-1219-olc.py <ham-dizin> <cikti.json> [devlet,devlet... | k/n]
  ham-dizin: `kodla.py coz-c` ile çözülmüş devletler_harita.js + donemler.js
Evren: her devletin HER dönem gövdesi (örnek gün değil; gövde dönem içinde değişmez).
Temel ENKLAV-1103/olc_enklav_1103.py'dir; eklenenler: kara maskesi (deniz / sahipsiz kara ayrımı), denizaşırı
ölçütü, bütünü çevrili devletler, içinde kendi noktası olmayan parça, dar boyunlu koridor.
"""
import bisect, collections, json, math, os, re, sys, time
import numpy as np
from shapely import STRtree, prepare
from shapely.affinity import scale
from shapely.geometry import LineString, Point, Polygon, box, shape
from shapely.ops import nearest_points, unary_union

KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path[:0] = [os.path.join(KOK, "arac"), os.path.join(KOK, "arac", "olc_enklav")]
import girdi
import gun as _gun
from _ortak import km2

HAM, CIKTI = sys.argv[1:3]
SECIM = set(sys.argv[3].split(",")) if len(sys.argv) > 3 and "/" not in sys.argv[3] else None
PAY = [int(x) for x in sys.argv[3].split("/")] if len(sys.argv) > 3 and "/" in sys.argv[3] else [0, 1]  # k/n bölüşüm
DIKIS = 0.005        # ~500 m: petekler arası kıl payı aralık kopukluk sayılmaz
TAMPON = 0.05        # ~5 km: çevre halkası
MIN_KM2 = 1.0
ORNEK = 21           # ayıran doğru üstündeki örnek sayısı
BOYUN = 0.12         # koridor yarı genişliği (derece, ~13 km => en çok ~27 km geniş)
g = _gun.gun
T0 = time.time()


def log(*a):
    print(round(time.time() - T0), "sn", *a, file=sys.stderr, flush=True)


def satir(dosya, ad):
    on = ("window.%s = " % ad).encode()
    with open(os.path.join(HAM, dosya), "rb") as f:
        for line in f:
            if line.startswith(on):
                return line[len(on):].rstrip().rstrip(b";")
    raise SystemExit("bulunamadı: " + ad)


class Havuz:
    def __init__(self, dosya, halka, parca):
        b = satir(dosya, halka)
        assert b[:3] == b"[[[" and b[-3:] == b"]]]"
        self.H = [np.array(r.replace(b"],[", b",").split(b","), dtype=np.float64).reshape(-1, 2)
                  for r in b[3:-3].split(b"]],[[")]
        self.PH = json.loads(satir(dosya, parca))
        self.c = {}

    def poly(self, i):
        p = self.c.get(i)
        if p is None:
            ks = self.PH[i]
            try:
                p = Polygon(self.H[ks[0]], [self.H[j] for j in ks[1:]])
                p = p if p.is_valid else p.buffer(0)
            except Exception:
                p = Polygon()
            self.c[i] = p
        return p


def cokgenler(u):
    return [x for x in getattr(u, "geoms", [u]) if x.geom_type == "Polygon" and not x.is_empty]


def km(a, b):
    la1, la2 = math.radians(a.y), math.radians(b.y)
    h = (math.sin((la2 - la1) / 2) ** 2 +
         math.cos(la1) * math.cos(la2) * math.sin(math.radians(b.x - a.x) / 2) ** 2)
    return 2 * 6371 * math.asin(min(1, math.sqrt(h)))


hv = {"V": Havuz("devletler_harita.js", "DEVLET_PARCALAR", "DEVLET_PARCA_HALKA"),
      "O": Havuz("donemler.js", "PARCALAR", "PARCA_HALKA")}
VD = json.loads(satir("devletler_harita.js", "DEVLET_HARITA"))
OD = json.loads(satir("donemler.js", "DONEMLER"))
DEV = {d["id"]: sorted((g(x["f"]), g(x["t"]), "V", tuple(x["g"]), x["f"], x["t"]) for x in d["dnm"]) for d in VD}
AD = {d["id"]: d["ad"] for d in VD}
for k, al in (("OSMANLI", "o"), ("TABI", "v")):
    DEV[k] = sorted((g(x["f"]), g(x["t"]), "O", tuple(x.get(al) or []), x["f"], x["t"]) for x in OD)
AD["OSMANLI"] = "Osmanlı"
BAS = {k: [x[0] for x in v] for k, v in DEV.items()}
log("devlet", len(DEV), "dönem", sum(map(len, DEV.values())))

sahip = {"V": collections.defaultdict(set), "O": collections.defaultdict(set)}
for k, v in DEV.items():
    for x in v:
        for p in x[3]:
            sahip[x[2]][p].add(k)
agac = {}
for hk in hv:
    ids = sorted(sahip[hk])
    kut = [box(*hv[hk].H[hv[hk].PH[i][0]].min(0), *hv[hk].H[hv[hk].PH[i][0]].max(0)) for i in ids]
    agac[hk] = (STRtree(kut), ids)

# motor_kara.geojson KULLANILMAZ: yalnız petek kapsamındaki karayı tutar (iç Sibirya "deniz" çıkar).
KARA = []
for ft in json.load(open(os.path.join(KOK, "veri-kaynak", "ne_10m_land.geojson"), encoding="utf-8"))["features"]:
    KARA += cokgenler(shape(ft["geometry"]))
KARA = [p if p.is_valid else p.buffer(0) for p in KARA]
KARA = [q for p in KARA for q in cokgenler(p)]
GOL = []
for ft in json.load(open(os.path.join(KOK, "veri-kaynak", "ne_10m_lakes.geojson"), encoding="utf-8"))["features"]:
    GOL += [q for p in cokgenler(shape(ft["geometry"])) for q in cokgenler(p if p.is_valid else p.buffer(0))]
GOLAG = STRtree(GOL)
for p in KARA:
    prepare(p)
KAGAC = STRtree(KARA)
KKM = [km2(p) for p in KARA]
DOLU = [Polygon(p.exterior) for p in KARA]   # göller dolu: deniz = DOLU dışı
for p in DOLU:
    prepare(p)
log("kara parçası", len(KARA), "en büyük", sorted(KKM)[-4:])

_akt = {}


def aktif(dev, gi):
    key = (dev, gi)
    if key not in _akt:
        if len(_akt) > 60000:
            _akt.clear()
        L = DEV[dev]
        j = bisect.bisect_right(BAS[dev], gi) - 1
        _akt[key] = frozenset(L[j][3]) if j >= 0 and L[j][0] <= gi < L[j][1] else frozenset()
    return _akt[key]


def gunluk(geo, gi):
    """geo ile kesişen (kutuca) o gün canlı gövde parçaları: (devlet, çokgen)."""
    for hk, (tr, ids) in agac.items():
        for ix in tr.query(geo):
            for dv in sahip[hk][ids[ix]]:
                if ids[ix] in aktif(dv, gi):
                    yield dv, hv[hk].poly(ids[ix])


def kara_no(geo):
    """geo'nun oturduğu kara parçası (en çok örtüştüğü)."""
    en, no = 0, None
    for ix in KAGAC.query(geo):
        a = KARA[ix].intersection(geo).area
        if a > en:
            en, no = a, int(ix)
    return no


def nokta_kara(q):
    """BOSKARA · GOL · DENIZ"""
    ix = KAGAC.query(q)
    if any(GOL[i].contains(q) for i in GOLAG.query(q)):
        return "GOL"
    if any(KARA[i].contains(q) for i in ix):
        return "BOSKARA"
    return "GOL" if any(DOLU[i].contains(q) for i in ix) else "DENIZ"


def cevre(geo, kendi, gi):
    """halkanın payları: {devlet: pay}, deniz payı, sahipsiz kara payı"""
    zon = geo.buffer(TAMPON).difference(geo.buffer(DIKIS))
    za = zon.area
    if not za:
        return {}, 0.0, 0.0
    pay = collections.Counter()
    for dv, p in gunluk(zon, gi):
        a = zon.intersection(p).area
        if a:
            pay[dv] += a / za
    ix = KAGAC.query(zon)
    kara = (sum(KARA[i].intersection(zon).area for i in ix) -
            sum(GOL[i].intersection(zon).area for i in GOLAG.query(zon))) / za
    dolu = unary_union([DOLU[i].intersection(zon) for i in ix]).area / za if len(ix) else 0
    kendi_pay = pay.pop(kendi, 0)
    return dict(pay), max(0.0, 1 - dolu), max(0.0, kara - sum(pay.values()) - kendi_pay)


def hat(p, hedef, dev, gi):
    a, b = nearest_points(p, hedef)
    say = collections.Counter()
    for k in range(1, ORNEK):
        q = Point(a.x + (b.x - a.x) * k / ORNEK, a.y + (b.y - a.y) * k / ORNEK)
        s = {dv for dv, pg in gunluk(q, gi) if pg.contains(q)}
        if dev in s:
            say["KENDI"] += 1
        elif s:
            say[sorted(s)[0]] += 1
        else:
            say[nokta_kara(q)] += 1
    return km(a, b), {k: round(v / (ORNEK - 1), 2) for k, v in say.items()}


Y = girdi.yukle(sessiz=True)
NOK = [(Point(y["lon"], y["lat"]), y) for y in Y if "lat" in y and "lon" in y]
NAG = STRtree([p for p, _ in NOK])


def yer_sahip(y, gi):
    for kat, ad in (("d", "OSMANLI"), ("v", "TABI")):
        for p in y.get(kat) or []:
            if g(p["f"]) <= gi < g(p["t"]):
                return ad
    for p in y.get("s") or []:
        if g(p["f"]) <= gi < g(p["t"]):
            return p.get("d")


def adlar(m):
    return {x.strip().casefold() for x in re.split(r"[()/→,;·]| - ", m or "") if len(x.strip()) > 2}


# Ana gövde = başkenti taşıyan bileşen (devletler.js `baskent`); başkent yoksa en büyük bileşen.
# En büyük parçayı ana saymak Venedik'i Girit'e, Portekiz'i Angola'ya taşır.
_ad_nok = collections.defaultdict(list)
for q, y in NOK:
    for a in adlar(y.get("ad")):
        _ad_nok[a].append(q)
BASKENT = collections.defaultdict(list)
for m in re.finditer(r'\{\s*id:"([^"]+)"(.*?)(?=\n\{\s*id:"|\Z)',
                     open(os.path.join(KOK, "data", "devletler.js"), encoding="utf-8").read(), re.S):
    b = re.search(r'baskent:"([^"]+)"', m[2])
    h = re.search(r'harita:"([^"]+)"', m[2])
    for a in adlar(b[1]) if b else ():
        for k in {m[1], h[1] if h else m[1]}:
            BASKENT[k] += _ad_nok.get(a, [])
for a in ("istanbul", "edirne", "bursa", "söğüt"):
    BASKENT["OSMANLI"] += _ad_nok.get(a, [])
log("başkenti noktaya bağlanan devlet", sum(1 for k in DEV if BASKENT.get(k)), "/", len(DEV))

_bil = {}


def bilesenler(hk, parts, dev):
    key = (hk, parts, dev)
    if key not in _bil:
        if len(_bil) > 300:
            _bil.pop(next(iter(_bil)))
        u = unary_union([hv[hk].poly(p).buffer(DIKIS) for p in parts])
        ps = sorted(((km2(p), p) for p in cokgenler(u)), key=lambda x: -x[0])
        ps = [(a, p) for a, p in ps if a >= MIN_KM2]
        ana = next((i for i, (_, p) in enumerate(ps) if any(p.contains(q) for q in BASKENT.get(dev, ()))), 0)
        _bil[key] = ([ps[ana]] + ps[:ana] + ps[ana + 1:]) if ps else ps
    return _bil[key]


def koridorlar(govde):
    """Gövdenin tek bileşeni içindeki dar boyunlar: iki büyük yakayı (>= 2000 km²) bağlayan şerit."""
    c = math.cos(math.radians(min(75, abs(govde.centroid.y)))) or 1
    s = scale(govde.simplify(0.01), xfact=c, origin=(0, 0))
    ac = s.buffer(-BOYUN)
    ck = [x for x in cokgenler(ac) if x.area * 12364 > 500]
    if len(ck) < 2:
        return []
    yak = [x.buffer(BOYUN * 1.02) for x in ck]
    byk = [x for x in yak if x.area * 12364 >= 2000]
    if len(byk) < 2:
        return []
    out = []
    for b in cokgenler(s.difference(unary_union(yak))):
        if b.area * 12364 < 20:
            continue
        kom = [x for x in byk if x.distance(b) < 0.01]
        if len(kom) >= 2:
            kom.sort(key=lambda x: -x.area)
            out.append((scale(b, xfact=1 / c, origin=(0, 0)), kom[1].area * 12364, kom[0].distance(kom[1]) * 111.2))
    return out


ADAY, KOR = [], []
say = collections.Counter()
for n, (dev, L) in enumerate(sorted(DEV.items())):
    if dev == "TABI" or (SECIM and dev not in SECIM) or n % PAY[1] != PAY[0]:
        continue
    acik, kacik, gorulen = [], [], set()
    for fi, ti, hk, parts, fs, ts in L:
        if fi >= ti or not parts:
            continue
        say["donem"] += 1
        ps = bilesenler(hk, parts, dev)
        if not ps:
            continue
        say["kopuklu_donem"] += len(ps) > 1
        # Aynı olgu = ardışık dönem + örtüşme >= büyük olanın yarısı; biçim bundan çok değişirse yeni satır (dönem şişmesin)
        yeni, kul = [], set()
        for i, (alan, p) in enumerate(ps):
            rp = p.representative_point()
            es = next((a for a in acik if id(a) not in kul and a["t_g"] == fi and a["ana"] == (i == 0)
                       and (a["geo"].intersects(rp) or p.intersects(a["rp"]))
                       and (a["geo"] is p or a["geo"].intersection(p).area >= 0.5 * max(a["geo"].area, p.area))), None)
            if es is None:
                es = {"devlet": dev, "ana": i == 0, "f": fs, "kesit": []}
                ADAY.append(es)
            kul.add(id(es))
            es.update(t=ts, t_g=ti, geo=p, rp=rp)
            es["kesit"].append((fi, ti, hk, parts, i, alan))
            yeni.append(es)
        acik = yeni
        # koridor: yalnız yeni gövde biçimi
        yk = []
        for alan, p in ps[:6]:
            if alan < 5000:
                continue
            for b, kucuk, boy in koridorlar(p):
                es = next((k for k in kacik if k["_b"].intersects(b)), None)
                if es is None:
                    es = {"devlet": dev, "f": fs, "boy_km": 0}
                    KOR.append(es)
                gi = (fi + ti) // 2
                es.update(t=ts, _b=b)
                if boy >= es["boy_km"] or "_gi" not in es:
                    es.update(boy_km=round(boy, 1), kucuk_yaka_km2=round(kucuk), _gi=gi, _en=b)
                yk.append(es)
        kacik = yk
    for a in ADAY:
        if a["devlet"] == dev:
            a.pop("geo", None), a.pop("rp", None)
    if n % 50 == PAY[0]:
        log(n, dev, dict(say), "aday", len(ADAY), "koridor", len(KOR))
log("bileşen bitti", dict(say), len(ADAY), len(KOR))

# İKİNCİ GEÇİŞ: her aday en çok 5 kesitte (ilk · çeyrekler · son) + en büyük alanda sınıflanır
IS = collections.defaultdict(list)
for j, a in enumerate(ADAY):
    ks = a["kesit"]
    m = len(ks) - 1
    sec = {0, m // 4, m // 2, 3 * m // 4, m, max(range(m + 1), key=lambda i: ks[i][5])}
    a["olcum"] = []
    for i in sec:
        IS[(a["devlet"], ks[i][2], ks[i][3])].append((j, ks[i]))
log("sınıflanacak kesit", sum(map(len, IS.values())))


def sinif(ana, alan, oz, cev, deniz, bos, kor_km, kor, ayni_kara, kara_km2, buyuk_deniz):
    """Karar sırası raporda. Dönen: (sınıf, ayrıntı)"""
    top = sum(cev.values())
    sarili = deniz < 0.03 and top >= 0.7 and top + bos >= 0.95      # ince sahipsiz şerit sarılmayı bozmaz
    tek = max(cev.values(), default=0) >= 0.9 * top > 0
    if ana:
        return ("ENKLAV-DEVLET", "") if sarili and tek else ("ANA", "")
    if not ayni_kara:
        if kara_km2 < 2.5e6:
            return "ADA", ""
        return "DENIZASIRI", "kara içinde, tamamen sarılı" if sarili else "kıyıda yabancı kara komşusu" if top >= 0.1 else ""
    dz, gol = kor.get("DENIZ", 0), kor.get("GOL", 0)
    baska = sum(v for k, v in kor.items() if k not in ("DENIZ", "GOL", "BOSKARA", "KENDI"))
    if sarili and tek:
        return "ENKLAV", ""
    if deniz >= 0.03 and (dz >= 0.5 or kor_km > 600):
        return "DENIZASIRI", "aynı kıta, deniz yolu" + (" · kıyıda yabancı kara komşusu" if top >= 0.1 else "")
    if kor_km <= 5 and baska < 0.5:
        return "DAR-AYRIM", "su/hat aralığı"
    if baska == 0 and dz + gol >= 0.3:
        return "BELIRSIZ-COGRAFI", "arada su + sahipsiz kara"
    if baska < 0.1:
        return "BOSLUK-KOPUGU", "ara sahipsiz kara"
    if cev and kor.get("TABI", 0) >= baska * 0.5:
        return "TABI-ARALIGI", "arayı Osmanlı tâbisi tutuyor"
    return "EKSKLAV", ""


tamam = 0
for (dev, hk, parts), isler in IS.items():
    ps = bilesenler(hk, parts, dev)
    agb = STRtree([p for _, p in ps])
    ana_kara = kara_no(ps[0][1])
    for j, (fi, ti, _, _, i, _) in isler:
        alan, p = ps[i]
        gi = (fi + ti) // 2
        yer = [NOK[x][1] for x in NAG.query(p, predicate="contains")]
        oz = [y.get("ad") for y in yer if yer_sahip(y, gi) == dev]
        if not oz:      # noktasız parça yalnız sayılır
            c = p.representative_point()
            ADAY[j]["olcum"].append((fi, {"gun": _gun.dizgi(fi), "alan": round(alan, 1), "oz": 0, "sinif": "ARTEFAKT",
                                          "not": "", "yer": [y.get("ad") for y in yer][:3],
                                          "nokta": [round(c.y, 2), round(c.x, 2)]}))
            continue
        cev, deniz, bos = cevre(p, dev, gi)
        kno = kara_no(p)
        r = dict(gun=_gun.dizgi(fi), alan=round(alan, 1), oz=len(oz), yer=oz[:6] or [y.get("ad") for y in yer][:3],
                 cevre={k: round(v, 2) for k, v in sorted(cev.items(), key=lambda x: -x[1])[:5]},
                 deniz=round(deniz, 2), boskara=round(bos, 2))
        kk, kor, ayni, sib = 0, {}, True, None
        if i:
            kk, kor = hat(p, ps[0][1], dev, gi)
            ayni = kno == ana_kara
            r.update(ana_km=round(kk), ana_hat=kor)
            # en yakın daha büyük kardeş (ana gövde değilse): sömürge gövdesine göre kopukluk
            for R in (0.5, 3, 10, 40, 400):
                ix = [q for q in agb.query(p.envelope.buffer(R)) if q < i]
                if ix:
                    q = min(ix, key=lambda q: p.distance(ps[q][1]))
                    if q:
                        sk, sh = hat(p, ps[q][1], dev, gi)
                        r.update(kardes_km=round(sk), kardes_hat=sh, kardes_km2=round(ps[q][0]),
                                 kardes_ayni_kara=kara_no(ps[q][1]) == kno)
                    break
        if kor.get("KENDI", 0) >= 0.15 and r.get("kardes_ayni_kara"):   # zincir: ara kardeş gövdeye göre
            kk, kor = r["kardes_km"], r["kardes_hat"]
        r["sinif"], r["not"] = sinif(i == 0, alan, len(oz), cev, deniz, bos, kk, kor, ayni,
                                     KKM[kno] if kno is not None else 0, 0)
        if r["sinif"] in ("DENIZASIRI", "ADA") and r.get("kardes_ayni_kara"):
            sh = r["kardes_hat"]
            b = sum(v for k, v in sh.items() if k not in ("DENIZ", "GOL", "BOSKARA", "KENDI"))
            if b >= 0.5 and sh.get("DENIZ", 0) < 0.3 and r["kardes_km"] <= 1500:
                r["not"] += " · denizaşırı gövde içinde karadan kopuk"
        c = p.representative_point()
        r["nokta"] = [round(c.y, 2), round(c.x, 2)]
        ADAY[j]["olcum"].append((fi, r))
        tamam += 1
        if tamam % 2000 == 0:
            log("sınıflandı", tamam)

out = []
for a in ADAY:
    ol = [r for _, r in sorted(a["olcum"], key=lambda x: x[0])]
    if a["ana"] and not any(r["sinif"] == "ENKLAV-DEVLET" for r in ol):
        continue
    out.append({"devlet": a["devlet"], "devlet_ad": AD.get(a["devlet"]), "f": a["f"], "t": a["t"],
                "kesit": len(a["kesit"]), "olcum": ol})
kout = []
for k in KOR:
    b = k["_en"]
    cev, deniz, bos = cevre(b, k["devlet"], k["_gi"])
    c = b.representative_point()
    kout.append({x: y for x, y in k.items() if x[0] != "_"} | {
        "nokta": [round(c.y, 2), round(c.x, 2)], "gun": _gun.dizgi(k["_gi"]), "deniz": round(deniz, 2),
        "boskara": round(bos, 2), "cevre": {q: round(v, 2) for q, v in sorted(cev.items(), key=lambda x: -x[1])[:5]},
        "yer": [NOK[x][1].get("ad") for x in NAG.query(b.buffer(0.1), predicate="contains")][:5]})
json.dump({"say": say, "aday": out, "koridor": kout}, open(CIKTI, "w", encoding="utf-8"), ensure_ascii=False)
log("yazıldı", len(out), len(kout))
