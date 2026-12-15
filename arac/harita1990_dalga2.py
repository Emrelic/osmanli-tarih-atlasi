# -*- coding: utf-8 -*-
"""Dalga 2 (1981-90 + SSCB/Yugoslavya/Cekoslovakya donemi hatlari). harita2000_pilot.py'den SONRA kosar.

Kullanim: py -I arac/harita1990_dalga2.py <CShapes.geojson> <data/d_sinirlar_2000.js> <olcum.json>
Ayni dosyaya 'd2000-s9-*' kayitlarini YAZAR (varsa once siler: idempotent). Pilot yeniden uretirse bu betik yeniden kosar.
Geometri: Natural Earth 10m (kamu mali) bilesik varliklarin ortak siniri (SSCB = 15 cumhuriyet birlesimi; Yugoslavya = 6 cumhuriyet
+ Kosova; Cekoslovakya = Cekya+Slovakya). Dogrulama (yalniz OLCUM): CShapes 2.0 1989-06-15 VE 1981-06-15 ortak siniri; hat p95 <= 5 km ve
kapsama >= %90 HER IKI gunde saglanmazsa yazilmaz. Pencere: kunye cifti kesisimi, 1981-01-01 ile kirpilir (Dalga 2 kapsami).
"""
import datetime
import json
import os
import sys
from shapely.geometry import shape, Point
from shapely.ops import transform, linemerge, unary_union
from shapely import make_valid
import pyproj

ESIK_KM = 5.0
W0 = "1981-01-01"
cs_yol, cikti_js, olcum_json = sys.argv[1:4]
tr = pyproj.Transformer.from_crs(4326, 6933, always_xy=True).transform

SSR = ["Russia", "Ukraine", "Belarus", "Moldova", "Estonia", "Latvia", "Lithuania", "Georgia", "Armenia", "Azerbaijan",
       "Kazakhstan", "Uzbekistan", "Turkmenistan", "Tajikistan", "Kyrgyzstan"]
SFRY = ["Republic of Serbia", "Montenegro", "Kosovo", "Croatia", "Bosnia and Herzegovina", "Slovenia", "North Macedonia"]
# varlik -> (NE adlari, CShapes adi, [(kunye, f, t)])  t=None acik
V = {
    "SSCB": (SSR, "Russia (Soviet Union)", [("sovyet-rusya", "1917-11-07", "1991-12-26")]),
    "YUG": (SFRY, "Yugoslavia", [("yugoslavya-federal", "1945-11-29", "1992-04-27")]),
    "CSK": (["Czechia", "Slovakia"], "Czechoslovakia", [("cekoslovakya", "1918-10-28", "1992-12-31")]),
    "FI": (["Finland"], "Finland", [("finlandiya", "1917-12-06", None)]),
    "NO": (["Norway"], "Norway", [("norvec", "1905-06-07", None)]),
    "PL": (["Poland"], "Poland", [("polonya-halk", "1944-07-22", "1989-12-31"), ("polonya-iii-cumhuriyet", "1989-12-31", None)]),
    "HU": (["Hungary"], "Hungary", [("macaristan-halk", "1946-02-01", "1989-10-23"), ("macaristan-cumhuriyeti", "1989-10-23", None)]),
    "RO": (["Romania"], "Rumania", [("romanya-halk", "1947-12-30", "1989-12-22"), ("romanya-cumhuriyeti", "1989-12-22", None)]),
    "BG": (["Bulgaria"], "Bulgaria", [("bulgaristan-halk", "1946-09-15", "1990-11-15"), ("bulgaristan-cumhuriyeti", "1990-11-15", None)]),
    "CN": (["China"], "China", [("cin-halk-cumhuriyeti", "1949-10-01", None)]),
    "MN": (["Mongolia"], "Mongolia", [("mogolistan-halk-cumhuriyeti", "1924-11-26", None)]),
    "KP": (["North Korea"], "Korea, People's Republic of", [("kuzey-kore", "1948-09-09", None)]),
    "AF": (["Afghanistan"], "Afghanistan", [("afganistan", "1819-01-01", None)]),
    "IR": (["Iran"], "Iran (Persia)", [("iran", "1925-10-31", None)]),
    "TR": (["Turkey"], "Turkey (Ottoman Empire)", [("turkiye-cumhuriyeti", "1923-10-29", None)]),
    "AT": (["Austria"], "Austria", [("avusturya-ikinci-cumhuriyet", "1945-04-27", None)]),
    "IT": (["Italy"], "Italy/Sardinia", [("italya-cumhuriyeti", "1946-06-18", None)]),
    "GR": (["Greece"], "Greece", [("yunanistan-cumhuriyeti", "1973-06-01", None)]),
    "AL": (["Albania"], "Albania", [("arnavutluk-halk-cumhuriyeti", "1944-11-29", "1991-04-29")]),
    "DDR": (["Germany"], "German Democratic Republic", [("almanya-demokratik-cumhuriyeti", "1949-10-07", "1990-10-03")]),
    "FRG": (["Germany"], "German Federal Republic", [("almanya-federal-cumhuriyeti-bati", "1949-05-23", "1990-10-03")]),
    "YPDR": (["Yemen"], "Yemen, People's Republic of", [("guney-yemen", "1967-11-30", "1990-05-22")]),
    "YAR": (["Yemen"], "Yemen (Arab Republic of Yemen)", [("yemen-arap-cumhuriyeti", "1962-09-26", "1990-05-22")]),
    "DK": (["Denmark"], "Denmark", [("danimarka", "0950-01-01", None)]),
    "NL": (["Netherlands"], "Netherlands", [("hollanda", "1581-07-26", None)]),
    "BE": (["Belgium"], "Belgium", [("belcika", "1830-10-04", None)]),
    "LU": (["Luxembourg"], "Luxembourg", [("luksemburg", "1890-11-23", None)]),
    "FR": (["France"], "France", [("fransa-cumhuriyet", "1792-09-22", None)]),
    "CH": (["Switzerland"], "Switzerland", [("isvicre", "1291-08-01", None)]),
    "SA": (["Saudi Arabia"], "Saudi Arabia", [("suudi-arabistan", "1932-09-18", None)]),
    "OM": (["Oman"], "Oman", [("umman", "1624-01-01", None)]),
}
CIFT = [("SSCB", "FI"), ("SSCB", "NO"), ("SSCB", "PL"), ("SSCB", "CSK"), ("SSCB", "HU"), ("SSCB", "RO"), ("SSCB", "CN"),
        ("SSCB", "MN"), ("SSCB", "KP"), ("SSCB", "AF"), ("SSCB", "IR"), ("SSCB", "TR"),
        ("CSK", "PL"), ("CSK", "HU"), ("CSK", "AT"),
        ("YUG", "IT"), ("YUG", "AT"), ("YUG", "HU"), ("YUG", "RO"), ("YUG", "BG"), ("YUG", "GR"), ("YUG", "AL"),
        ("DDR", "FRG"), ("DDR", "PL"), ("DDR", "CSK"), ("FRG", "CSK"), ("FRG", "AT"), ("FRG", "CH"), ("FRG", "FR"), ("FRG", "LU"),
        ("FRG", "BE"), ("FRG", "NL"), ("FRG", "DK"), ("YAR", "YPDR"), ("YAR", "SA"), ("YPDR", "SA"), ("YPDR", "OM"),
        ("PL", "SSCB")]
CIFT = CIFT[:-1]  # PL-SSCB tekrar

ne = json.load(open("veri-kaynak/ne_10m_admin_0_countries.geojson", encoding="utf-8"))
NE = {f["properties"]["ADMIN"]: make_valid(shape(f["geometry"])) for f in ne["features"]}
cs = json.load(open(cs_yol))


def cs_gun(gun):
    out = {}
    for f in cs["features"]:
        p = f["properties"]
        s = datetime.date(p["gwsyear"], p["gwsmonth"], p["gwsday"]).isoformat()
        e = datetime.date(p["gweyear"], p["gwemonth"], p["gweday"]).isoformat()
        if s <= gun <= e:
            out[p["cntry_name"]] = transform(tr, make_valid(shape(f["geometry"])))
    return out


CS = {g: cs_gun(g) for g in ("1981-06-15", "1989-06-15")}
sys.path.insert(0, "arac")
import shp_oku
A1 = shp_oku.oku(os.path.expanduser("~/Documents/atlas-kaynaklar/harita-2000/ne/a1/ne_10m_admin_1_states_provinces"))
DDR_EY = {"Brandenburg", "Mecklenburg-Vorpommern", "Sachsen", "Sachsen-Anhalt", "Th\u00fcringen"}
YPDR_EY = {"Hadramawt", "Al Mahrah", "Shabwah", "Abyan", "Lahij", '`' + "Adan", "Al Dali'"}


def _a1(admin, adlar):
    return make_valid(unary_union([g for d, g in A1 if d["admin"] == admin and d["name"] in adlar and g is not None]))


GEO = {k: make_valid(unary_union([NE[a] for a in v[0]])) for k, v in V.items()}


_ddr, _berlin = _a1("Germany", DDR_EY), _a1("Germany", {"Berlin"})
GEO["DDR"] = _ddr
GEO["FRG"] = make_valid(NE["Germany"].difference(_ddr.buffer(0.0005)).difference(_berlin.buffer(0.0005)))
_yp = _a1("Yemen", YPDR_EY)
GEO["YPDR"] = _yp
GEO["YAR"] = make_valid(NE["Yemen"].difference(_yp.buffer(0.0005)))


def parcalar(a, b):
    ortak = a.boundary.intersection(b.buffer(0.03))
    if ortak.is_empty:
        return []
    gs = list(ortak.geoms) if hasattr(ortak, "geoms") else [ortak]
    gs = [g for g in gs if g.geom_type in ("LineString", "MultiLineString")]
    u = unary_union(gs)
    m = u if u.geom_type == "LineString" else linemerge(u)
    out = list(m.geoms) if hasattr(m, "geoms") else [m]
    return [g for g in out if g.length > 0.03]


def olc(tum, ca, cb):
    cs_ort = ca.boundary.intersection(cb.buffer(2000))
    if cs_ort.length < 1000:
        return None, 0
    hat_u = unary_union(tum)
    ds = []
    for p in tum:
        n = max(2, int(p.length / 2000))
        for i in range(n):
            ds.append(p.interpolate(i / n, normalized=True).distance(cs_ort) / 1000)
    ds.sort()
    return ds[int(0.95 * (len(ds) - 1))], cs_ort.intersection(hat_u.buffer(ESIK_KM * 1000)).length / cs_ort.length


def pencereler(ka, kb):
    out = []
    for (ia, fa, ta) in V[ka][2]:
        for (ib, fb, tb) in V[kb][2]:
            f = max(fa, fb, W0)
            ts = [x for x in (ta, tb) if x]
            t = min(ts) if ts else "2000-12-31"
            if f < t:
                out.append((ia, ib, f, t))
    return out


kayit, olcum = [], []
for ka, kb in CIFT:
    A, B = GEO[ka], GEO[kb]
    ps = parcalar(A, B)
    if not ps:
        olcum.append({"cift": ka + "-" + kb, "sonuc": "NE ortak sinir yok"})
        continue
    tum = [transform(tr, p) for p in ps]
    sonuc = {}
    for g in CS:
        ca, cb = CS[g].get(V[ka][1]), CS[g].get(V[kb][1])
        sonuc[g] = olc(tum, ca, cb) if ca is not None and cb is not None else (None, 0)
    ok = all(v[0] is not None and v[0] <= ESIK_KM and v[1] >= 0.90 for v in sonuc.values())
    olcum.append({"cift": ka + "-" + kb, "p95": {g: (None if v[0] is None else round(v[0], 1)) for g, v in sonuc.items()},
                  "kapsama": {g: round(v[1], 3) for g, v in sonuc.items()}, "yazildi": ok})
    if not ok:
        continue
    p95 = max(v[0] for v in sonuc.values())
    kap = min(v[1] for v in sonuc.values())
    for (ia, ib, f, t) in pencereler(ka, kb):
        for i, p in enumerate(ps, 1):
            pts = [(round(x, 4), round(y, 4)) for x, y in p.simplify(0.002).coords]
            (x0, y0), (x1, y1) = pts[0], pts[1]
            dx, dy = x1 - x0, y1 - y0
            n = (dx * dx + dy * dy) ** 0.5 or 1
            sol = Point((x0 + x1) / 2 - dy / n * 0.02, (y0 + y1) / 2 + dx / n * 0.02)
            if not A.contains(sol):
                pts.reverse()
            kid = "d2000-s9-%s-%s-%s%s" % (ka.lower(), kb.lower(), f[:4], "" if len(ps) == 1 else "-%d" % i)
            kayit.append({
                "id": kid, "taraflar": [ia, ib], "f": f, "t": t, "kategori": "D", "sinif": "E",
                "sinif_not": "E: hat kesin, ancak tanima kaniti tablosu (denetim/TANINMA-1923-0916.json) 1981-2000'i kapsamaz; F icin kanit gerekir",
                "sol_taraf": ia, "hat": [list(q) for q in pts], "uzunluk_km": round(transform(tr, p).length / 1000, 1),
                "geometri_kaynagi": "Natural Earth 10m admin-0 bilesik varlik ortak siniri (kamu mali; BUGUNKU cizgi; %s=%s) - CShapes 2.0 1981-06-15 ve 1989-06-15 ortak siniriyla OLCULDU (hat p95 %.1f km, CShapes kapsama %%%d)" % (ka, "+".join(V[ka][0][:3]) + ("..." if len(V[ka][0]) > 3 else ""), p95, round(kap * 100)),
                "degisti": {"deger": False, "kaynak": "CShapes 2.0 (Schvitz vd. 2022, JCR) 1981 ve 1990 kesitleri", "not": "iki kesitte de ayni cizgi (p95 <= %.0f km); aradaki gun degisimi OLCULMEDI" % ESIK_KM},
                "tahdit": {"t": None, "not": "yerinde isaretleme tarihi ARASTIRILMADI"},
                "kesinlik_km": ESIK_KM, "kesinlik_not": "olcum esigi: hat p95 <= %.0f km (CShapes'e gore); NE 10m ince olcek" % ESIK_KM,
                "dayanak": [{"ad": "%s-%s siniri (antlasma metni OKUNMADI; f = kunye cifti kesisimi, %s ile kirpildi)" % (ka, kb, W0), "tarih": f, "tur": "antlasma KAYDI (metin OKUNMADI)", "kaynak": "bu turda dogrulanmadi - BORC-DEFTERI"}],
                "not": "Dalga 2 (harita-dalga1-hat-mac-1215). Yalnizca ortak kara siniri; iki ucu da kunye sinirinda kirpilmistir.",
            })

metin = open(cikti_js, encoding="utf-8").read()
govde = metin[metin.index("window.D_SINIRLAR_2000 = [\n") + len("window.D_SINIRLAR_2000 = [\n"):metin.rindex("\n];")]
satirlar = [s.rstrip(",") for s in govde.split("\n") if s.strip() and '"id":"d2000-s9-' not in s]
satirlar += [json.dumps(k, ensure_ascii=False, separators=(",", ":")) for k in kayit]
bas = metin[:metin.index("window.D_SINIRLAR_2000 = [\n")]
open(cikti_js, "w", encoding="utf-8").write(bas + "window.D_SINIRLAR_2000 = [\n" + ",\n".join(satirlar) + "\n];\n")
json.dump(olcum, open(olcum_json, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
for o in olcum:
    print(o)
print("yeni kayit:", len(kayit))
