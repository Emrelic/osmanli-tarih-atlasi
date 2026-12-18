# -*- coding: utf-8 -*-
"""MOTOR-TASARIM-1218 birim sınavları — `uret_petek.py` İÇE AKTARILAMAZ (import = üretim),
bu yüzden sınanan işlevler kaynak metinden `ast` ile çekilip küçük bir ad alanında koşturulur.
Ağır geometri yok; bellek < 1 GB. Kullanım: py arac/_motor1218_sinav.py [m12|sk|dolgu|hepsi]
Çıkış: 0 hepsi geçti · 1 kalan var."""
import ast, os, sys, json, time

KOK = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, KOK)
_KAYNAK = {}


def cek(dosya, adlar, ns):
    """dosyadaki üst düzey `def`/atama düğümlerini ada göre ns'e yükler."""
    if dosya not in _KAYNAK:
        _KAYNAK[dosya] = ast.parse(open(os.path.join(KOK, dosya), encoding="utf-8").read())
    agac = _KAYNAK[dosya]
    bulunan = set()
    for d in agac.body:
        ad = d.name if isinstance(d, (ast.FunctionDef, ast.ClassDef)) else (
            d.targets[0].id if isinstance(d, ast.Assign) and isinstance(d.targets[0], ast.Name) else None)
        if ad in adlar:
            exec(compile(ast.Module([d], []), dosya, "exec"), ns)
            bulunan.add(ad)
    eksik = set(adlar) - bulunan
    assert not eksik, f"{dosya}: bulunamadı {eksik}"
    return ns


HATA = []
GUNLER = ("-0508-01-01", "0001-01-01", "1078-01-01", "1281-01-01", "1923-07-24", "2000-01-01")


def bekle(kosul, ad):
    print(("  ✅ " if kosul else "  ❌ ") + ad)
    if not kosul:
        HATA.append(ad)


# ───────────────────────── M1/M2 devir ─────────────────────────
def sinav_m12():
    print("M1/M2 — devir kümesi farkı (geometri yok: `_kusatilmis` ve merkez kuralı dışarıda)")
    import girdi
    import gun as _GUNMOD
    YER = girdi.yukle(sessiz=True)
    sonuc = {}
    for olu, sah in ((0, 0), (1, 0), (1, 1)):
        ns = {"YERLER": YER, "_GUNMOD": _GUNMOD, "MOTOR_KUR_DEVIR": True,
              "MOTOR_OLU_DEVIR": bool(olu), "MOTOR_SAHIPSIZ_DEVIR": bool(sah),
              "frozenset": frozenset}
        cek("uret_petek.py", {"gn", "_GN_ONB", "_sahipli", "_devir_muaf", "_sahipli_n", "_devir_ek",
                              "_BILINEN_BOS", "_DEVIR_SAYAC", "_SAHIP_ARALIK", "_ORTUK_KUR",
                              "_ortuk_kur", "_mo_sahne_disi"}, ns)
        gn = ns["gn"]
        for g in GUNLER:
            n = gn(g)
            yazili = frozenset(
                i for i, y in enumerate(YER)
                if ((y.get("kur") and gn(y["kur"]) > n)
                    or (((y.get("kur") and gn(y["kur"]) > n) or (y.get("bit") and gn(y["bit"]) <= n))
                        and ns["_sahipli"](y, g))))
            if n < gn("1281-01-01"):        # MÖ sahnesi (MOTOR_MO_SINIR varsayılanı)
                yazili = yazili | frozenset(ns["_mo_sahne_disi"](g))
            sonuc[(olu, sah, g)] = (yazili, ns["_devir_ek"](g, yazili))
    yasak = 0
    for g in GUNLER:
        y0, e0 = sonuc[(0, 0, g)]
        _, e1 = sonuc[(1, 0, g)]
        _, e2 = sonuc[(1, 1, g)]
        bekle(not e0, f"{g}: bayraklar kapalı ⇒ ek küme boş")
        m1, m2 = e1, e2 - e1
        for i in m1 | m2:
            y = YER[i]
            if y.get("kasitli_bosluk") or y.get("bos") in ("kabile", "devletsiz", "insansiz", "col"):
                yasak += 1
        ornek1 = ", ".join(sorted(YER[i]["ad"] for i in m1)[:5])
        ornek2 = ", ".join(sorted(YER[i]["ad"] for i in m2)[:5])
        bos2 = {}
        for i in m2:
            bos2[YER[i].get("bos") or "-"] = bos2.get(YER[i].get("bos") or "-", 0) + 1
        print(f"     {g}: M1 +{len(m1)} [{ornek1}] · M2 +{len(m2)} {bos2} [{ornek2}]")
        if g == "1923-07-24":
            _B265 = ("Tirmiz", "Bactria", "Bagram", "Soğd", "Tohâristân", "Yahudiyye")
            hit = sorted(YER[i]["ad"] for i in m1 if any(b in YER[i]["ad"] for b in _B265))
            print(f"     #265 adlarından M1'e girenler (geri alındıysa 5 beklenir): {hit}")
    bekle(yasak == 0, "eklenenler arasında kasitli_bosluk/kabile/devletsiz/insansiz/col yok")


# ───────────────────────── M3 yaka ─────────────────────────
def _geo_ns():
    import shapely, math
    from shapely.geometry import Polygon, Point, MultiPoint, LineString, MultiLineString, box
    from shapely.ops import unary_union
    from shapely.strtree import STRtree
    from shapely.validation import make_valid
    ns = {"shapely": shapely, "math": math, "Polygon": Polygon, "Point": Point, "MultiPoint": MultiPoint,
          "LineString": LineString, "MultiLineString": MultiLineString, "box": box,
          "unary_union": unary_union, "STRtree": STRtree, "make_valid": make_valid, "os": os}
    return ns


def _hat(hid, dosya):
    import subprocess
    js = ("global.window={};eval(require('fs').readFileSync(%s,'utf8'));process.stdout.write(JSON.stringify("
          "Object.values(window).filter(Array.isArray).flat().filter(r=>r&&r.id===%s)))"
          % (json.dumps(dosya), json.dumps(hid)))
    r = subprocess.run(["node", "-e", js], capture_output=True, encoding="utf-8", timeout=60)
    return json.loads(r.stdout)[0]


def sinav_m3():
    print("M3a/M3b — d1923-de-at yakası (sol_taraf almanya): Bodensee kıyısı")
    import math
    from shapely.geometry import Point
    ns = _geo_ns()
    cek("uret_petek.py", {"temiz", "_sk_uc_bolgesi", "_sk_yaka_kur", "SK_UC_ORNEK_KM"}, ns)
    r = _hat("d1923-de-at", os.path.join(KOK, "..", "data", "d_sinirlar_avrupa_orta.js"))
    skp = r["hat"] if isinstance(r["hat"][0][0], list) else [r["hat"]]
    skp = [p for p in skp if len(p) >= 2]
    xs = [q[0] for p in skp for q in p]
    ys = [q[1] for p in skp for q in p]
    lon0, lat0 = (min(xs) + max(xs)) / 2, (min(ys) + max(ys)) / 2
    ka = 111.32 * math.cos(math.radians(lat0))
    M = [ka, 0, 0, 111.32, -lon0 * ka, -lat0 * 111.32]
    Mi = [1 / M[0], 0, 0, 1 / M[3], -M[4] / M[0], -M[5] / M[3]]
    yer = {"Friedrichshafen": (9.4797, 47.6500), "Bregenz": (9.7471, 47.5031),
           "Biberach": (9.7900, 48.0980), "Ravensburg": (9.6110, 47.7810), "Kempten": (10.3150, 47.7260),
           "Lindau": (9.6840, 47.5460)}
    print(f"     sol_taraf {r.get('sol_taraf')} · {len(skp)} parça")

    def yaka(uc, kuyruk):
        t0 = time.time()
        so, sa, ort, ks, kg = ns["_sk_yaka_kur"](skp, M, Mi, 80.0, kuyruk, uc_kararsiz=uc)
        out = {}
        for ad, (x, y) in yer.items():
            p = Point(x, y)
            out[ad] = ("DE" if (so.contains(p) or ks.contains(p)) else
                       "AT" if (sa.contains(p) or kg.contains(p)) else
                       "kararsız" if ort.contains(p) else "-")
        return out, time.time() - t0
    eski, s0 = yaka(False, 400.0)
    yeni, s1 = yaka(True, 400.0)
    print(f"     kapalı: {eski}  ({s0:.1f} sn)")
    print(f"     açık  : {yeni}  ({s1:.1f} sn)")
    bekle(yeni["Friedrichshafen"] in ("DE", "kararsız"), "M3a: Friedrichshafen → DE ya da kararsız")
    bekle(yeni["Bregenz"] in ("AT", "kararsız", "-"), "M3a: Bregenz Alman yakasına düşmüyor")
    bekle(all(yeni[a] in ("DE", "kararsız", "-") for a in ("Biberach", "Ravensburg", "Kempten")),
          "M3a: Biberach/Ravensburg/Kempten Avusturya yakasına düşmüyor")
    # düz hat (S1/S2 eşdeğeri): uçtan uzak yerde açık = kapalı
    from shapely.geometry import LineString as _L
    duz = [[[10.0, 45.0], [10.0, 47.0]]]
    lat0 = 46.0
    ka = 111.32 * math.cos(math.radians(lat0))
    M2 = [ka, 0, 0, 111.32, -10.0 * ka, -lat0 * 111.32]
    Mi2 = [1 / M2[0], 0, 0, 1 / M2[3], -M2[4] / M2[0], -M2[5] / M2[3]]
    a = ns["_sk_yaka_kur"](duz, M2, Mi2, 80.0, 400.0, uc_kararsiz=False)
    b = ns["_sk_yaka_kur"](duz, M2, Mi2, 80.0, 400.0, uc_kararsiz=True)
    orta = Point(9.5, 46.0), Point(10.5, 46.0)
    bekle(a[0].contains(orta[0]) == b[0].contains(orta[0]) and a[1].contains(orta[1]) == b[1].contains(orta[1]),
          "düz hat ortası: açık ve kapalı aynı yaka")
    uc_otesi = Point(9.9, 47.3)
    bekle(not (b[0].contains(uc_otesi) or b[3].contains(uc_otesi) or b[1].contains(uc_otesi)
               or b[4].contains(uc_otesi)), "düz hat ucu ötesi (9.9,47.3): açıkken hiçbir yakada değil")
    # M3b: dolgu duvarı = A yakası ∪ kuyruk (250 km) → beş noktanın hiçbiri iki yakada birden değil
    so, sa, ort, ks, kg = ns["_sk_yaka_kur"](skp, M, Mi, 80.0, 250.0, uc_kararsiz=True)
    sol, sag = so.union(ks), sa.union(kg)
    iki = [ad for ad, (x, y) in yer.items() if sol.contains(Point(x, y)) and sag.contains(Point(x, y))]
    bekle(not iki, f"M3b: duvarın iki yakasında birden olan nokta yok {iki}")
    bekle(sol.intersection(sag).area < 1e-9, "M3b: iki duvar yakası binmiyor")


# ───────────────────────── M4 kopuk parça (`_sk_pay`) ─────────────────────────
def sinav_m4():
    print("M4 — `_sk_pay`: karşı yakada değmeyen ada (sentetik iki devlet, dikey hat)")
    from shapely.geometry import Point, box
    from shapely.strtree import STRtree
    sonuc = {}
    for bayrak in (False, True):
        ns = _geo_ns()
        cek("uret_petek.py", {"temiz", "poligonal", "_sk_pay", "_sk_kis", "_sk_parcalar", "_sk_onarli",
                              "_sk_birlesim", "_sk_degiyor", "_sk_tohumlu", "SK_IZGARA",
                              "SINIR_KISIT_DEGME_KM", "SINIR_KISIT_DEGME_KM2"}, ns)
        from shapely.affinity import affine_transform
        import shapely
        from shapely.errors import GEOSException
        ns.update({"_sk_aff": affine_transform, "_SkGeos": GEOSException, "PUAN_KAPALI": True,
                   "_mo_puan_atla": lambda a: True, "_sk_bolge": lambda L, a: None,
                   "_SK_SAYAC": {"yetim_ekle": 0, "onarim": 0}, "SK_KOPUK_KES": bayrak, "MOTOR_YURUYUS": False})
        # hat x=0 (derece ≈ km/111), sol = X yakası (x<0), sağ = Y yakası (x>0). km izdüşümü M.
        M = [111.32, 0, 0, 111.32, 0, 0]
        yaka_Y = box(0, -1, 0.7, 1)          # Y'nin koridoru (sağ)
        kuyruk_Y = box(0.7, -1, 3.0, 1)
        L = {"M": M, "kutu": (0, -1, 0.7, 1), "kuyruk": {"Y": kuyruk_Y},
             "yaka": {"Y": yaka_Y}, "degme": shapely.LineString([(0, -1), (0, 1)]).buffer(1.0)}
        L["degme"] = affine_transform(shapely.LineString([(0, -1), (0, 1)]), M).buffer(1.0)
        # X hücreleri: 0 hatta değen (Y yakasına taşan) · 1 Y yakasında değmeyen tohumsuz ada ·
        # 2 Y yakasında değmeyen TOHUMLU ada · 3 kuyrukta değmeyen tohumsuz ada
        # (ada = tohumu X yakasında olan hücrenin KOPUK parçası; gerçek petekte olduğu gibi)
        from shapely.geometry import MultiPolygon
        hucre = [box(-0.3, -0.2, 0.2, 0.2),
                 MultiPolygon([box(-0.5, 0.5, -0.3, 0.7), box(0.3, 0.5, 0.5, 0.7)]),
                 box(0.3, -0.7, 0.5, -0.5),
                 MultiPolygon([box(-0.5, -0.9, -0.3, -0.8), box(1.0, 0.0, 1.2, 0.2)])]
        nokta = [Point(-0.2, 0.0), Point(-0.4, 0.6), Point(0.4, -0.6), Point(-0.4, -0.85)]
        ns.update({"_TUM_AGAC": STRtree(nokta), "noktalar": nokta})
        kim = {0: "X", 1: "X", 2: "X", 3: "X"}
        T, P = ns["_sk_pay"](L, "X", "Y", "1900-01-01", kim, hucre)
        sonuc[bayrak] = P
        print(f"     bayrak {int(bayrak)}: P alanı {P.area:.3f} · ada1 {P.contains(Point(0.4, 0.6))} · "
              f"tohumlu {P.contains(Point(0.4, -0.6))} · kuyruk adası {P.contains(Point(1.1, 0.1))}")
    from shapely.geometry import Point as _P
    bekle(not sonuc[False].contains(_P(0.4, 0.6)), "kapalı: değmeyen ada geçmez (eski)")
    bekle(sonuc[True].contains(_P(0.4, 0.6)) and sonuc[True].contains(_P(1.1, 0.1)),
          "açık: değmeyen tohumsuz adalar (koridor + kuyruk) geçer")
    bekle(not sonuc[True].contains(_P(0.4, -0.6)), "açık: tohumlu ada korunur")
    bekle(sonuc[True].contains(_P(0.1, 0.0)) and sonuc[False].contains(_P(0.1, 0.0)),
          "hatta değen parça her iki hâlde geçer")


# ───────────────────────── #175 yaslama iki hücre ─────────────────────────
def sinav_y175():
    print("#175 MOTOR_YASLAMA_IKI_HUCRE — `dogal_hatta_yasla` izin kısıtı (sentetik Tuna)")
    from shapely.geometry import box
    from shapely.ops import nearest_points
    ns = _geo_ns()
    cek("uret_petek.py", {"dogal_hatta_yasla", "KORUMA_PAYI"}, ns)
    from shapely.geometry import LineString, Point
    from shapely.strtree import STRtree
    tohum = [Point(5, 5)]
    ns.update({"NEHIR_HAT": LineString([(-1, 0), (1, 0)]), "SIRT_HAT": None, "_SEED_AGACI": STRtree(tohum),
               "noktalar": tohum, "YERLER": [{"ad": "uzak"}], "_YASLAMA_IPTAL": [], "_YASLAMA_KISIT": [],
               "nearest_points": nearest_points})
    cs = [(0.0, 0.27)]                         # Tuna'ya 0,27° (eşik 0,30°): eskiden nehre çekilir
    f = ns["dogal_hatta_yasla"]
    bekle(f(cs) == [(0.0, 0.0)], "izin yok (bayrak kapalı): köşe nehre çekilir (eski)")
    bekle(f(cs, izin=box(-1, 0.1, 1, 1)) == [(0.0, 0.27)], "hedef iki hücrenin DIŞINDA: köşe yerinde")
    bekle(len(ns["_YASLAMA_KISIT"]) == 1 and ns["_YASLAMA_KISIT"][0][2] == "nehir", "reddedilen sayıldı")
    bekle(f(cs, izin=box(-1, -1, 1, 1)) == [(0.0, 0.0)], "hedef iki hücrenin İÇİNDE: yaslama sürer")


if __name__ == "__main__":
    hangi = sys.argv[1] if len(sys.argv) > 1 else "hepsi"
    t0 = time.time()
    if hangi in ("y175", "hepsi"):
        sinav_y175()
    if hangi in ("m12", "hepsi"):
        sinav_m12()
    if hangi in ("m3", "hepsi"):
        sinav_m3()
    if hangi in ("m4", "hepsi"):
        sinav_m4()
    print(f"süre {time.time() - t0:.1f} sn · kalan {len(HATA)}")
    sys.exit(1 if HATA else 0)
