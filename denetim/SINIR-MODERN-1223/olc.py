"""SINIR-MODERN-1223 — ESKI harita uzerinde 8 gunde: (1) renk<->D/E/F hat uyumu (renk_hat2 yontemi, 5 km),
(2) paylasilan adalarin boyanmasi ve adayi kesen hat, (3) hattin otesine tasan petek alani (> 50 km2,
denetle.py Degismez 8a geometrisi: D/E/F sinifi, >= 5 km derin, hatta degen parca, 2 km izgara).
Govde denetle._D8Govde'den okunur (devletler_harita.js + donemler.js; Osmanli dahil). Veri DEGISTIRMEZ.
Kullanim (depo kokunden): py denetim/SINIR-MODERN-1223/olc.py   (once coz-c ile iki govde dosyasi)"""
import contextlib, ctypes, glob, io, json, os, subprocess, sys, time
from collections import Counter, defaultdict

sys.stdout.reconfigure(encoding="utf-8", line_buffering=True)
CIKTI = "denetim/SINIR-MODERN-1223"
ESIK = 5.0
KM = 111.0
GUNLER = [s.split("\t")[0] for s in open(CIKTI + "/gunler.tsv", encoding="utf-8").read().split("\n")
          if s.endswith("\tEVET")]
GUNLER.sort()


class MS(ctypes.Structure):
    _fields_ = [("l", ctypes.c_ulong), ("m", ctypes.c_ulong), ("tp", ctypes.c_ulonglong),
                ("ap", ctypes.c_ulonglong), ("tv", ctypes.c_ulonglong), ("av", ctypes.c_ulonglong),
                ("x", ctypes.c_ulonglong), ("y", ctypes.c_ulonglong), ("z", ctypes.c_ulonglong)]


def ram(asama):
    for _ in range(7):
        ms = MS()
        ms.l = ctypes.sizeof(ms)
        ctypes.windll.kernel32.GlobalMemoryStatusEx(ctypes.byref(ms))
        bos = ms.ap / 2 ** 30
        print("[RAM] %s: bos %.1f GB, kullanim %%%d" % (asama, bos, ms.m))
        if ms.m > 85:
            sys.exit("OLCULEMEDI (RAM): kullanim %%%d > 85, asama %s" % (ms.m, asama))
        if bos >= 5:
            return
        if _ < 6:
            time.sleep(300)
    sys.exit("OLCULEMEDI (RAM): bos < 5 GB, asama %s" % asama)


ram("baslangic")
sys.path.insert(0, os.path.abspath("arac"))
import numpy as np
import shapely
from shapely import STRtree, make_valid
from shapely.geometry import LineString, Point, Polygon, box, shape
import denetle
with contextlib.redirect_stdout(io.StringIO()):
    import girdi
    Y = girdi.yukle()
Y = Y[0] if isinstance(Y, tuple) else Y


def node(dosyalar, ifade):
    js = ("const fs=require('fs'),vm=require('vm');const w={};w.window=w;vm.createContext(w);"
          "for(const f of process.argv.slice(1)){vm.runInContext(fs.readFileSync(f,'utf8'),w)}"
          "const window=w;process.stdout.write(JSON.stringify(eval(" + json.dumps(ifade) + ")))")
    r = subprocess.run(["node", "-e", js] + dosyalar, capture_output=True, check=True)
    return json.loads(r.stdout.decode("utf-8"))


ALIAS = node(["data/devletler.js"], "Object.fromEntries(window.DEVLETLER.filter(d=>d&&d.id).map(d=>[d.id,d.harita||d.id]))")
TABI = node(["data/devletler.js"], "Object.fromEntries(window.DEVLETLER.filter(d=>d&&d.id&&Array.isArray(d.tabi))"
            ".map(d=>[d.id,d.tabi.filter(p=>p.ust==='osmanli').map(p=>[p.f||'-9999',p.t||'9999'])]))")
HATLAR = node(sorted(glob.glob("data/d_sinirlar*.js")),
              "Object.keys(window).filter(k=>/^D_SINIRLAR/.test(k)).flatMap(k=>window[k]).filter(d=>d&&d.hat)")
print("hat", len(HATLAR), "gunler", GUNLER)


def anahtar(x):
    if x in ("osmanli", "OSMANLI"):
        return "OSMANLI"
    return ALIAS.get(x, x)


def esit(g, t):
    return g is not None and t is not None and anahtar(g) == anahtar(t)


def tabi_mi(taraf, gun):
    return any(f <= gun < t for f, t in TABI.get(taraf, ()))


def parcalar_of(h):
    hat = h["hat"]
    return [p for p in (hat if isinstance(hat[0][0], list) else [hat]) if len(p) >= 2]


def aktif(h, g):
    return (h.get("f") or "0000") <= g < (h.get("t") or "9999")


def cokgenler(g):
    for p in getattr(g, "geoms", [g]):
        if p.geom_type == "Polygon":
            yield p
        elif hasattr(p, "geoms"):
            yield from cokgenler(p)


def km2(g):
    """yaklasik alan: derece alani x cos(enlem)"""
    if g.is_empty:
        return 0.0
    return sum(p.area * 111.32 ** 2 * np.cos(np.radians(p.centroid.y)) for p in cokgenler(g))


# ---- adalar ----
ADLI = {"Irlanda": (-8, 53.4), "Kibris": (33.2, 35.05), "Hispaniola": (-71, 19), "Timor": (125.2, -9.0),
        "Borneo": (114, 0.5), "Yeni Gine": (141, -5.5), "Atesler Ulkesi": (-68.8, -54.2), "Sahalin": (142.8, 50.5),
        "Usedom": (13.95, 53.98), "Sebatik": (117.75, 4.15), "Saint Martin": (-63.06, 18.07),
        "Buyuk Britanya": (-1.5, 52.5)}
kara = json.load(open("veri-kaynak/ne_10m_land.geojson", encoding="utf-8"))
ADA = []
for f in kara["features"]:
    for p in cokgenler(shape(f["geometry"])):
        a = km2(p)
        if 15 <= a <= 1.0e6:
            ADA.append((p if p.is_valid else make_valid(p), a))
del kara
ulke = json.load(open("veri-kaynak/ne_10m_admin_0_countries.geojson", encoding="utf-8"))
UG, UA = [], []
for f in ulke["features"]:
    for p in cokgenler(shape(f["geometry"])):
        UG.append(p if p.is_valid else make_valid(p))
        UA.append(f["properties"].get("ADMIN") or f["properties"].get("name"))
del ulke
ut = STRtree(UG)
ADA_AD, BUGUN = [], []
for p, a in ADA:
    ad = next((k for k, xy in ADLI.items() if p.contains(Point(*xy))), None)
    pay = Counter()
    for i in ut.query(p, predicate="intersects"):
        pay[UA[i]] += km2(p.intersection(UG[i]))
    b = sorted(k for k, v in pay.items() if v >= max(5, 0.02 * a) or (ad and v >= 5))
    c = p.representative_point()
    ADA_AD.append(ad or "ada@%.2f,%.2f (%s)" % (c.x, c.y, "/".join(b) or "?"))
    BUGUN.append(b)
del ut, UG, UA
print("ada adayi", len(ADA), "| adli bulunan", sorted(x for x in ADA_AD if x in ADLI),
      "| bulunamayan", sorted(set(ADLI) - set(ADA_AD)))
at = STRtree([p for p, _ in ADA])

ram("govde okuma")
gv = denetle._D8Govde()
print("govde damga", gv.damga)


class Kirp:
    """_d8_hat_geometri icin: gunun devlet govdeleri, hat kutusuna kirpilmis."""

    def __init__(self, GOV):
        self.ids = list(GOV)
        self.g = [GOV[i] for i in self.ids]
        self.tree = STRtree(self.g)

    def kesit(self, gun, kutu):
        out = []
        for i in self.tree.query(box(*kutu)):
            try:
                k = make_valid(shapely.clip_by_rect(self.g[i], *kutu))
            except shapely.errors.GEOSException:  # kirpma dejenere halka uretirse tam kesisim
                k = make_valid(self.g[i].intersection(box(*kutu)))
            ps = list(cokgenler(k))
            if ps:
                out.append((self.ids[i], shapely.multipolygons(ps)))
        return out


def sinir_agaci(g):
    seg = []
    for p in cokgenler(g):
        for r in [p.exterior] + list(p.interiors):
            c = shapely.get_coordinates(r)
            seg.append(np.stack([c[:-1], c[1:]], axis=1))
    return STRtree(shapely.linestrings(np.concatenate(seg)))


F1 = open(CIKTI + "/renk-hat.tsv", "w", encoding="utf-8", newline="\n")
F1.write("gun\that\ttaraf_a\ttaraf_b\tsinif\thukum\tkapsama_5km\tp95_km\tuzunluk_km\tayrim\n")
F2 = open(CIKTI + "/ada.tsv", "w", encoding="utf-8", newline="\n")
F2.write("gun\tada\talan_km2\tbugun_ulkeler_NE\tboyali_devletler_yuzde\tboyasiz_yuzde\that_adayi_kesen\tdurum\n")
F3 = open(CIKTI + "/petek-asim.tsv", "w", encoding="utf-8", newline="\n")
F3.write("gun\that\tsinif\ttasan_taraf\tyer\ttasma_km2\ten_derin_km\n")
F4 = open(CIKTI + "/ozet-gun.tsv", "w", encoding="utf-8", newline="\n")
F4.write("gun\that\tUYUMLU\tKISMI\tUYUMSUZ\tgovde_yok\tuyumsuz_seyrek\tuyumsuz_inceleme\t"
         "paylasilan_ada\thatli\thatsiz\thattan_boya_yok\t"
         "d8_olculen_hat\td8_olculemeyen\td8_sol_taraf_yok\tpetek_asim_satir\tpetek_asim_hat\tpetek_asim_km2\n")

for GUN in GUNLER:
    ram(GUN)
    t0 = time.time()
    parca = defaultdict(list)
    for gid, g in gv.kesit(GUN, (-180, -90, 180, 90)):
        parca[gid].append(g)
    GOV = {}
    for gid, gs in parca.items():
        u = make_valid(denetle._saglam_birlesim(gs))
        ps = list(cokgenler(u))
        if ps:
            GOV[gid] = shapely.multipolygons(ps)
    del parca
    print(GUN, "govde", len(GOV), "%.0f sn" % (time.time() - t0))

    # ---- (1) renk <-> hat ----
    nok = [Point(y["lon"], y["lat"]) for y in Y if y.get("lat") is not None and y.get("lon") is not None
           and any(p["f"] <= GUN < p["t"] for k in ("d", "s", "v") for p in y.get(k) or [])]
    nt = STRtree(nok)
    agaclar = {}

    def taraf_agaci(x):
        k = "OSMANLI" if x == "osmanli" else (x if x in GOV else ALIAS.get(x, x))
        if k not in GOV:
            return None
        if k not in agaclar:
            agaclar[k] = sinir_agaci(GOV[k])
        return agaclar[k]

    c1, sy = Counter(), Counter()
    for h in HATLAR:
        if not aktif(h, GUN):
            continue
        a, b = h["taraflar"][0], h["taraflar"][1]
        A, B = taraf_agaci(a), taraf_agaci(b)
        if A is None or B is None:
            c1["govde yok"] += 1
            F1.write("\t".join(map(str, (GUN, h["id"], a, b, h.get("sinif"), "govde yok", "", "", "", ""))) + "\n")
            continue
        P = parcalar_of(h)
        uz = sum(LineString(p).length for p in P)
        pts = []
        for p in P:
            ln = LineString(p)
            n = max(2, int(ln.length / 0.05)) if len(P) > 1 else max(20, int(ln.length / 0.05))
            pts += [ln.interpolate(i / n, normalized=True) for i in range(n + 1)]
        pa = np.array(pts, dtype=object)
        d = None
        for T in (A, B):
            _, dist = T.query_nearest(pa, return_distance=True, all_matches=False)
            d = dist if d is None else np.minimum(d, dist)
        d = d * KM
        kap = float((d <= ESIK).mean())
        p95 = float(np.sort(d)[int(.95 * (len(d) - 1))])
        hukum = "UYUMLU" if kap >= 0.9 else ("KISMI" if kap >= 0.5 else "UYUMSUZ")
        sey = ""
        if hukum != "UYUMLU":
            sap = pa[d > ESIK]
            u = sorted(p.distance(nok[nt.nearest(p)]) * KM for p in sap)
            med = u[len(u) // 2] if u else 0
            sey = "%s (medyan en yakin nokta %.0f km)" % ("seyrek-petek-emilmesi" if med > 100 else "inceleme", med)
        c1[hukum] += 1
        if hukum == "UYUMSUZ":
            sy[sey.split(" ")[0]] += 1
        F1.write("\t".join(map(str, (GUN, h["id"], a, b, h.get("sinif"), hukum, "%.2f" % kap, "%.1f" % p95,
                                     "%.0f" % (uz * KM), sey))) + "\n")
    agaclar.clear()
    print(GUN, "(1)", dict(c1), dict(sy), "%.0f sn" % (time.time() - t0))

    # ---- (2) adalar ----
    boya = defaultdict(dict)
    for gid, G in GOV.items():
        for poli in G.geoms:
            for i in at.query(poli, predicate="intersects"):
                boya[int(i)][gid] = boya[int(i)].get(gid, 0.0) + km2(ADA[i][0].intersection(poli))
    akt = [(h, shapely.multilinestrings([LineString(p) for p in parcalar_of(h)])) for h in HATLAR
           if aktif(h, GUN) and parcalar_of(h)]
    ht = STRtree([g for _, g in akt])
    c2 = Counter()
    for i, (p, alan) in enumerate(ADA):
        ad = ADA_AD[i]
        esik = 5 if ad in ADLI else max(20, 0.02 * alan)
        boyali = {g: v for g, v in boya.get(i, {}).items() if g != "__BOSLUK__" and v >= esik}
        adli = ad in ADLI and ad != "Buyuk Britanya"
        if len(boyali) < 2 and not adli:
            continue
        kesen = []
        for j in ht.query(p, predicate="intersects"):
            h, cz = akt[j]
            if cz.intersection(p).length * KM >= 1:
                kesen.append("%s[%s:%s|%s]" % (h["id"], h.get("sinif"), h["taraflar"][0], h["taraflar"][1]))
        sin = [k for k in kesen if k.split("[")[1].split(":")[0] in ("D", "E", "F")]
        if len(boyali) >= 2:
            durum = "paylasilan-hatli" if sin else "paylasilan-HATSIZ"
        elif len(BUGUN[i]) >= 2 or sin:
            durum = "tek-boya (bugun/hatta gore paylasik)"
        else:
            durum = "tek-boya"
        c2[durum] += 1
        top = sum(v for g, v in boya.get(i, {}).items() if g != "__BOSLUK__")
        F2.write("\t".join(map(str, (
            GUN, ad, round(alan), "/".join(BUGUN[i]),
            "; ".join("%s %.0f%%" % (g, 100 * v / alan) for g, v in sorted(boyali.items(), key=lambda x: -x[1])),
            "%.0f" % max(0, 100 - 100 * top / alan), "; ".join(kesen), durum))) + "\n")
    print(GUN, "(2)", dict(c2), "%.0f sn" % (time.time() - t0))

    # ---- (3) hat otesine tasan petek ----
    nokta = defaultdict(list)
    for y in Y:
        if y.get("lat") is None or y.get("lon") is None:
            continue
        for kat, sabit in (("s", None), ("d", "OSMANLI"), ("v", "OSM-TABI")):
            for p in y.get(kat) or []:
                if (p.get("f") or "0000") <= GUN < (p.get("t") or "9999"):
                    nokta[sabit or anahtar(p.get("d"))].append((y["lon"], y["lat"], y["ad"]))
    yagac = {}

    def agac(taraf):
        k = anahtar(taraf)
        if k not in yagac:
            L = nokta.get(k)
            yagac[k] = (STRtree(shapely.points([(a[0], a[1]) for a in L])), [a[2] for a in L]) if L else None
        return yagac[k]

    kirp = Kirp(GOV)
    olc = olcm = solyok = 0
    asim = defaultdict(lambda: [0, 0.0])
    for h in HATLAR:
        if not aktif(h, GUN) or h.get("sinif") not in denetle.D8_SINIF or not parcalar_of(h):
            continue
        if not h.get("sol_taraf"):
            solyok += 1
            continue
        R = denetle._d8_hat_geometri(dict(h, f=GUN, t=None), kirp, esit, tabi_mi)
        olc += R["olculen"]
        olcm += len(R["kor"])
        sol, sag = denetle._d8_yakalar(h)
        for _, yan, lon, lat, km in R["tasma"]:
            # tasan taraf = seridin karsi yakasinin govdesi
            kim = sag if yan == "sol" else sol
            keys = [kim]
            T = agac(kim)
            if T is None and tabi_mi(kim, GUN):
                T = agac("OSM-TABI")
            if T is None:
                yerler = ["(yerlesim atfi yok)"] * len(lon)
            else:
                yerler = [T[1][i] for i in T[0].nearest(shapely.points(np.c_[lon, lat]))]
            for yer, k in zip(yerler, km):
                e = asim[(h["id"], h.get("sinif"), kim, yer)]
                e[0] += 4
                e[1] = max(e[1], k)
    sec = sorted(((k, v) for k, v in asim.items() if v[0] > 50), key=lambda x: -x[1][0])
    for (hid, sinif, kim, yer), (alan, derin) in sec:
        F3.write("\t".join(map(str, (GUN, hid, sinif, kim, yer, alan, "%.1f" % derin))) + "\n")
    print(GUN, "(3) olculen", olc, "olculemeyen", olcm, "sol_yok", solyok, "satir", len(sec),
          "%.0f sn" % (time.time() - t0))
    F4.write("\t".join(map(str, (
        GUN, sum(c1.values()), c1["UYUMLU"], c1["KISMI"], c1["UYUMSUZ"], c1["govde yok"],
        sy["seyrek-petek-emilmesi"], sy["inceleme"],
        c2["paylasilan-hatli"] + c2["paylasilan-HATSIZ"], c2["paylasilan-hatli"], c2["paylasilan-HATSIZ"],
        c2["tek-boya (bugun/hatta gore paylasik)"],
        olc, olcm, solyok, len(sec), len({k[0] for k, _ in sec}), sum(v[0] for _, v in sec)))) + "\n")
    for F in (F1, F2, F3, F4):
        F.flush()
    del GOV, kirp, boya, akt, ht
print("BITTI")
