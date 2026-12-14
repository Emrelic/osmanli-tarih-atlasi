# -*- coding: utf-8 -*-
"""FAZ 2 PILOT: 2000 yilinda gecerli 10 sinir cifti icin D/E/F hat kaydi uretir.

Kullanim: python3 -I arac/harita2000_pilot.py <CShapes.geojson> <data/d_sinirlar_2000.js> <olcum.json>
Geometri: Natural Earth 10m admin-0 (KAMU MALI; veri-kaynak/) iki ulkenin ORTAK siniri.
Dogrulama (yalniz OLCUM, geometri kopyalanmaz): hat <-> CShapes 2.0 (CC BY-NC-SA) 2000-06-15
ortak siniri. Hat->CShapes p95 uzakligi <= ESIK_KM ve kapsama >= %90 degilse kayit YAZILMAZ.
Sinif: E (hat kesin; tanima kanit tablosu denetim/TANINMA-1923-0916.json 2000'i kapsamaz => F degil).
dayanak 'tur': antlasma KAYDI - metin bu turda OKUNMADI (BORC-DEFTERI).
"""
import json
import sys
import datetime
from shapely.geometry import shape, Point
from shapely.ops import transform, linemerge, unary_union
from shapely import make_valid
import pyproj

ESIK_KM = 5.0
# denetle 8k: bu hat TAM KOR (hicbir gunu olculmedi) - kor defteri koşu sonrasi yazilir; kayit yazilmaz
ATLA = {"bd-in", "jo-iq"}   # denetle 8k: bu hatlar TAM KOR (kor defteri kosu sonrasi) - yazilmaz
cs_yol, cikti_js, olcum_json = sys.argv[1:4]
tr = pyproj.Transformer.from_crs(4326, 6933, always_xy=True).transform

CIFTLER = [
    # (id_son, [NE ad A, NE ad B], taraflar (A ilk = sol_taraf), f, antlasma ad, tarih, tur_not)
    ("mn-cn", ["Mongolia", "China"], ["mogolistan-halk-cumhuriyeti", "cin-halk-cumhuriyeti"], "1962-12-26",
     "Treaty between the PRC and the Mongolian People's Republic on the Boundary Question", "1962-12-26"),
    ("np-in", ["Nepal", "India"], ["nepal", "hindistan-cumhuriyeti"], "1947-08-15",
     "Sugauli Antlasmasi (Nepal-Dogu Hindistan Sirketi)", "1816-03-04"),
    ("bd-in", ["Bangladesh", "India"], ["banglades", "hindistan-cumhuriyeti"], "1971-12-16",
     "Radcliffe Award (Bengal Boundary Commission) + 1974 Land Boundary Agreement", "1947-08-17"),
    ("kg-cn", ["Kyrgyzstan", "China"], ["kirgizistan", "cin-halk-cumhuriyeti"], "1996-07-04",
     "China-Kyrgyzstan Boundary Agreement", "1996-07-04"),
    ("kw-iq", ["Kuwait", "Iraq"], ["kuveyt", "irak-cumhuriyeti"], "1993-05-27",
     "BM Guvenlik Konseyi Karari 833 (UNIKBDC sinir tahdidi)", "1993-05-27"),
    ("jo-il", ["Jordan", "Israel"], ["urdun-hasimi-krallik", "israil-devleti"], "1994-10-26",
     "Israel-Jordan Baris Antlasmasi, Ek I (sinir)", "1994-10-26"),
    ("af-pk", ["Afghanistan", "Pakistan"], ["afganistan", "pakistan"], "1947-08-15",
     "Durand Hatti Anlasmasi (Afganistan hatti tanimiyor)", "1893-11-12"),
    ("ye-sa", ["Yemen", "Saudi Arabia"], ["yemen-cumhuriyeti", "suudi-arabistan"], "2000-06-12",
     "Cidde Antlasmasi (Yemen-Suudi sinir)", "2000-06-12"),
    ("kz-cn", ["Kazakhstan", "China"], ["kazakistan", "cin-halk-cumhuriyeti"], "1994-04-26",
     "Kazakistan-Cin Sinir Anlasmasi", "1994-04-26"),
    ("pk-cn", ["Pakistan", "China"], ["pakistan", "cin-halk-cumhuriyeti"], "1963-03-02",
     "Cin-Pakistan Sinir Anlasmasi", "1963-03-02"),
    # --- DALGA 1 (Emre 14 Aralik 2026): en bozuk devletler. f = iki taraf kunyesinin ORTAK basladigi gun
    # (antlasma gunu OKUNMADI; sinir eski/tarihi). Gun bilinmiyorsa YYYY-01-01 (CLAUDE.md "Tarih uydurma").
    ("sm-it", ["San Marino", "Italy"], ["san-marino", "italya-cumhuriyeti"], "1946-06-18",
     "San Marino-Italya tarihi siniri (antlasma metni OKUNMADI)", "1946-06-18"),
    ("jo-sa", ["Jordan", "Saudi Arabia"], ["urdun-hasimi-krallik", "suudi-arabistan"], "1965-01-01",
     "Urdun-Suudi Arabistan sinir anlasmasi 1965 (gun OKUNMADI)", "1965-01-01"),
    ("jo-sy", ["Jordan", "Syria"], ["urdun-hasimi-krallik", "suriye-arap-cumhuriyeti"], "1961-09-28",
     "Urdun-Suriye mandater sinir (metin OKUNMADI)", "1961-09-28"),
    ("jo-iq", ["Jordan", "Iraq"], ["urdun-hasimi-krallik", "irak-cumhuriyeti"], "1958-07-14",
     "Urdun-Irak sinir (metin OKUNMADI)", "1958-07-14"),
    ("tm-uz", ["Turkmenistan", "Uzbekistan"], ["turkmenistan", "ozbekistan"], "1991-10-27",
     "SSCB cumhuriyetleri arasi sinir, 1991 sonrasi uluslararasi (metin OKUNMADI)", "1991-10-27"),
    ("tm-ir", ["Turkmenistan", "Iran"], ["turkmenistan", "iran"], "1991-10-27",
     "Turkmenistan-Iran siniri (1921/1957 SSCB-Iran sinir; metin OKUNMADI)", "1991-10-27"),
    ("tm-af", ["Turkmenistan", "Afghanistan"], ["turkmenistan", "afganistan"], "1991-10-27",
     "Turkmenistan-Afganistan siniri (metin OKUNMADI)", "1991-10-27"),
    ("tm-kz", ["Turkmenistan", "Kazakhstan"], ["turkmenistan", "kazakistan"], "1991-12-16",
     "Turkmenistan-Kazakistan siniri (metin OKUNMADI)", "1991-12-16"),
]

ne = json.load(open("veri-kaynak/ne_10m_admin_0_countries.geojson", encoding="utf-8"))
NE = {}
for f in ne["features"]:
    ad = f["properties"].get("ADMIN")
    NE[ad] = make_valid(shape(f["geometry"]))

cs = json.load(open(cs_yol))
gun = "2000-06-15"
C = {}
for f in cs["features"]:
    p = f["properties"]
    s = datetime.date(p["gwsyear"], p["gwsmonth"], p["gwsday"]).isoformat()
    e = datetime.date(p["gweyear"], p["gwemonth"], p["gweday"]).isoformat()
    if s <= gun <= e:
        C[p["cntry_name"]] = transform(tr, make_valid(shape(f["geometry"])))
CS_AD = {"Mongolia": "Mongolia", "China": "China", "Nepal": "Nepal", "India": "India", "Bangladesh": "Bangladesh",
         "Kyrgyzstan": "Kyrgyz Republic", "Kuwait": "Kuwait", "Iraq": "Iraq", "Jordan": "Jordan", "Israel": "Israel",
         "Afghanistan": "Afghanistan", "Pakistan": "Pakistan", "Yemen": "Yemen (Arab Republic of Yemen)",
         "Saudi Arabia": "Saudi Arabia", "Kazakhstan": "Kazakhstan", "San Marino": "San Marino", "Italy": "Italy/Sardinia",
         "Syria": "Syria", "Turkmenistan": "Turkmenistan", "Uzbekistan": "Uzbekistan", "Iran": "Iran (Persia)"}


def parcalar(a, b):
    """Iki NE ulkesinin ortak siniri (lon/lat), cizgi parcalari."""
    ortak = a.boundary.intersection(b.buffer(0.03))
    if ortak.is_empty:
        return []
    gs = list(ortak.geoms) if hasattr(ortak, "geoms") else [ortak]
    gs = [g for g in gs if g.geom_type in ("LineString", "MultiLineString")]
    u = unary_union(gs)
    m = u if u.geom_type == "LineString" else linemerge(u)   # kapali halka (enklav) tek LineString: linemerge reddeder
    out = list(m.geoms) if hasattr(m, "geoms") else [m]
    return [g for g in out if g.length > 0.03]


def km(g):
    return transform(tr, g).length / 1000


kayitlar = []
olc = []
for idson, (na, nb), taraflar, f0, antlasma, tarih in CIFTLER:
    A, B = NE[na], NE[nb]
    ps = parcalar(A, B)
    if CS_AD[na] not in C or CS_AD[nb] not in C:
        # CShapes 2.0 mikro devletleri (San Marino...) kapsamaz => olcut yok => ESIK'SIZ hat YAZILMAZ
        olc.append({"cift": idson, "sonuc": "CShapes'te taraf yok (olculemedi) - YAZILMADI"})
        continue
    ca, cb = C[CS_AD[na]], C[CS_AD[nb]]
    cs_ort = ca.boundary.intersection(cb.buffer(2000))
    cs_len = cs_ort.length / 1000
    tum = [transform(tr, p) for p in ps]
    toplam = sum(p.length for p in tum) / 1000
    if not tum:
        olc.append({"cift": idson, "sonuc": "NE ortak sinir yok"})
        continue
    hat_u = unary_union(tum)
    # hat -> CShapes ortak siniri: 95. yuzdelik
    ds = []
    for p in tum:
        n = max(2, int(p.length / 2000))
        for i in range(n):
            ds.append(p.interpolate(i / n, normalized=True).distance(cs_ort) / 1000)
    ds.sort()
    p95 = ds[int(0.95 * (len(ds) - 1))]
    kapsama = cs_ort.intersection(hat_u.buffer(ESIK_KM * 1000)).length / cs_ort.length if cs_ort.length else 0
    gecti = p95 <= ESIK_KM and kapsama >= 0.90 and idson not in ATLA
    olc.append({"cift": idson, "ne_km": round(toplam), "cs_km": round(cs_len), "hat_p95_km": round(p95, 1),
                "cs_kapsama": round(kapsama, 3), "parca": len(ps), "yazildi": gecti})
    if not gecti:
        continue
    for i, p in enumerate(ps, 1):
        pts = [(round(x, 4), round(y, 4)) for x, y in p.simplify(0.002).coords]
        # yon: sol taraf = taraflar[0] (NE A). Ilk segmentin soluna kucuk oteleme A'ya dusmeli.
        (x0, y0), (x1, y1) = pts[0], pts[1]
        dx, dy = x1 - x0, y1 - y0
        n = (dx * dx + dy * dy) ** 0.5 or 1
        sol = Point((x0 + x1) / 2 - dy / n * 0.02, (y0 + y1) / 2 + dx / n * 0.02)
        if not A.contains(sol):
            pts.reverse()
        kid = "d2000-%s%s" % (idson, "" if len(ps) == 1 else "-%d" % i)
        kayitlar.append({
            "id": kid, "taraflar": taraflar, "f": f0, "t": "2000-12-31", "kategori": "D", "sinif": "E",
            "sinif_not": "E: hat kesin, ancak tanima kaniti tablosu (denetim/TANINMA-1923-0916.json) 2000'i kapsamaz; F icin kanit gerekir",
            "sol_taraf": taraflar[0], "hat": [list(q) for q in pts], "uzunluk_km": round(km(p), 1),
            "geometri_kaynagi": "Natural Earth 10m admin-0 ortak siniri (kamu mali; BUGUNKU cizgi) - 2000-06-15 CShapes 2.0 ortak siniriyla OLCULDU (hat p95 %.1f km, CShapes kapsama %%%d)" % (p95, round(kapsama * 100)),
            "degisti": {"deger": False, "kaynak": "CShapes 2.0 (Schvitz vd. 2022, JCR) 2000-06-15 kesiti ile olcum", "not": "2000'den bugune NE cizgisi ile CShapes 2000 ortak siniri %.1f km (p95) icinde; degisim OLCULMEDI ayrica" % p95},
            "tahdit": {"t": None, "not": "yerinde isaretleme tarihi bu turda ARASTIRILMADI"},
            "kesinlik_km": ESIK_KM, "kesinlik_not": "olcum esigi: hat p95 <= %.0f km (CShapes'e gore); NE 10m ince olcek (~1:10M) - milimetrik DEGIL" % ESIK_KM,
            "dayanak": [{"ad": antlasma, "tarih": tarih, "tur": "antlasma KAYDI (metin OKUNMADI)", "kaynak": "bu turda dogrulanmadi - BORC-DEFTERI"}],
            "not": "FAZ 2 pilot (harita-2000-1214). Hat 2000 gunune gore; yalnizca ortak kara siniri; enklav/ihtilafli kesimler ayrica incelenmedi.",
        })

with open(cikti_js, "w", encoding="utf-8") as f:
    f.write("// -*- coding: utf-8 -*-\n// data/d_sinirlar_2000.js - D/E/F SINIRLAR - 2000 PILOT (harita-2000-1214)\n")
    f.write("// Uretici: arac/harita2000_pilot.py - ELLE DUZENLEME, yeniden uret. Sema: denetim/SEMA-D-0916.md\n\n")
    f.write("window.D_SINIRLAR_2000 = [\n")
    f.write(",\n".join(json.dumps(k, ensure_ascii=False, separators=(",", ":")) for k in kayitlar))
    f.write("\n];\n")
json.dump(olc, open(olcum_json, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
for o in olc:
    print(o)
print("kayit:", len(kayitlar))
