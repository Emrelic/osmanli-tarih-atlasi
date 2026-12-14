# -*- coding: utf-8 -*-
"""Sinir TIP olcumu (A-F) - CShapes 2.0 kara sinir ciftleri, gun kesiti (YALNIZ OKUR, modelsiz).

Kullanim: python3 -I arac/sinir_tip_olc.py <CShapes.geojson> <hat_dump.json> <cikti.json> <gun> [gun...]
  hat_dump.json: node arac/harita2000_hat_dok.js <dosya>  (data/d_sinirlar*.js kayitlari)
CShapes: CC BY-NC-SA 4.0 -> yalniz OLCUM referansi, geometri repoya kopyalanmaz.

Tip tanimi (Emre, 14 Aralik 2026): A=kale/sehir gudumu+surtunmeli yuruyus; B=bosluk/enklav/koridor doldurulmus;
C=antlasmayla kale/sehir bolusumu (milimetrik degil); D=antlasmali milimetrik net ama karsilikli taninmamis (fiili);
E=iki devletin tanidigi milimetrik; F=uluslararasi camianin kabul ettigi.

YONTEM = TAHMIN (kaynakli degil): CShapes'te sinir-kalitesi ozniteligi YOK. Tip su kuraldan turetilir:
  1) YAS = ortak siniri (+-3 km, %97 ortusme) degismeden suren yil (CShapes poligon gecmisi; veri 1886'da baslar =>
     sansurlu yas "en az").  yas>=30 -> F ; 10..30 -> E ; 3..10 -> D ; <3 -> C.
  2) Taraflardan biri bagimli/egemen olmayan kayitsa (CShapes'te 'dependency' bayragi yok; ad listesi) tavan E.
  3) IHTILAF/OZEL listesi (asagida, YALNIZ gun=2000 ve 1990 icin; kaynaksiz bilgi - BORC): tip elle ezilir.
  Bu bir TANINMA tavanidir; 'milimetrik hat atlasta cizili mi' ayri olculur (hat_km: o gunde gecerli d_sinirlar hatti +-5 km).
"""
import json
import sys
import datetime
from shapely.geometry import shape, LineString
from shapely.ops import transform, unary_union
from shapely import make_valid
import pyproj

cs_yol, hat_yol, cikti = sys.argv[1:4]
GUNLER = sys.argv[4:]
tr = pyproj.Transformer.from_crs(4326, 6933, always_xy=True).transform
VERI_BASI = datetime.date(1886, 1, 1)

# (anahtar A, anahtar B, tip, gerekce) - anahtar: CShapes cntry_name icinde gecen metin (kucuk harf)
OZEL = {
    "2000": [
        ("india", "pakistan", "B", "Kesmir: LoC ateskes hatti, Siachen; sinir tanimli degil"),
        ("india", "china", "C", "LAC tanimsiz; Hindistan-Cin gercek kontrol hatti"),
        ("israel", "syria", "B", "Golan: isgal/ateskes hatti"),
        ("israel", "lebanon", "C", "Mavi Hat 2000 (BM cekilme hatti, sinir degil)"),
        ("israel", "jordan", "E", "1994 baris antlasmasi, Ek I"),
        ("israel", "egypt", "E", "1979 baris, Taba 1989 tahkim"),
        ("ethiopia", "eritrea", "B", "1998-2000 savasi; sinir ihtilafli (Badme)"),
        ("ethiopia", "somalia", "C", "Ogaden; Somali'de merkezi otorite yok"),
        ("armenia", "azerbaijan", "B", "Dag Karabag savasi, ateskes hatti"),
        ("georgia", "russia", "C", "Abhazya/Guney Osetya; sinir delimite degil"),
        ("korea", "korea", "D", "Askersizlandirilmis bolge/ateskes hatti 1953; yerinde isaretli"),
        ("kuwait", "iraq", "E", "BMGK 833 (1993) tahdit"),
        ("peru", "ecuador", "E", "Brasilia 1998, isaretleme 1999"),
        ("cameroon", "nigeria", "C", "Bakassi ihtilafi (UAD 2002)"),
        ("yemen", "saudi", "E", "Cidde antlasmasi Haziran 2000"),
        ("chad", "libya", "E", "UAD 1994 karari"),
        ("turkey", "syria", "D", "Hatay: Suriye tanimiyor, haritalarinda Suriye'ye"),
        ("afghanistan", "pakistan", "D", "Durand hatti: Afganistan tanimiyor"),
        ("bangladesh", "india", "D", "enklav/karsi-mulkiyet cozulmedi (2015)"),
        ("venezuela", "guyana", "C", "Essequibo iddiasi"),
        ("guatemala", "belize", "C", "Guatemala iddiasi"),
        ("sudan", "egypt", "C", "Hala'ib ucgeni"),
        ("china", "bhutan", "C", "sinir delimite degil"),
        ("china", "vietnam", "E", "Kara sinir antlasmasi 1999"),
        ("china", "tajikistan", "D", "delimitasyon 1999-2002 surdu"),
        ("china", "russia", "D", "1991 dogu kesim; adalar kalan ihtilaf"),
        ("yugoslavia", "croatia", "C", "Prevlaka ihtilafi"),
        ("yugoslavia", "macedonia", "D", "sinir antlasmasi 2001"),
        ("yugoslavia", "bosnia", "D", "Dayton ABL (1995) ve Yugoslavya yetkisi"),
        ("croatia", "bosnia", "D", "Dayton"),
        ("malawi", "tanzania", "C", "Nyasa Golu sinir ihtilafi"),
        ("equatorial", "gabon", "C", "Mbanie adalari ihtilafi"),
        ("argentina", "chile", "E", "Laguna del Desierto 1994; Campo de Hielo Sur acik"),
        ("china", "pakistan", "D", "1963 antlasma; Hindistan Kesmir kesimini tanimiyor"),
        ("congo, democratic", "rwanda", "C", "Savas bolgesi; sinir yalniz kagit uzerinde"),
        ("congo, democratic", "uganda", "C", "Savas bolgesi"),
    ],
    "1990": [
        ("india", "pakistan", "B", "Kesmir LoC"), ("india", "china", "C", "LAC"),
        ("israel", "syria", "B", "Golan"), ("israel", "lebanon", "B", "Guney Lubnan"),
        ("israel", "jordan", "D", "ateskes hatti/Yesil Hat"), ("israel", "egypt", "E", "1979 antlasma, Taba acik"),
        ("korea", "korea", "D", "DMZ"), ("kuwait", "iraq", "C", "Irak sinira itiraz ediyor"),
        ("china", "russia", "C", "Cin-SSCB sinir ihtilafi (1991 oncesi)"),
        ("china", "vietnam", "C", "1979 savasi sonrasi ihtilaf"),
        ("ethiopia", "somalia", "C", "Ogaden"), ("venezuela", "guyana", "C", "Essequibo"),
        ("afghanistan", "pakistan", "D", "Durand"), ("morocco", "algeria", "C", "Tindouf; 1972 antlasma onaylanmamis"),
    ],
}
# egemen olmayan/bagimli kayitlarin anahtar sozcukleri (tavan E); kaba
BAGIMLI = ("hong kong", "macao", "puerto rico", "polynesia", "reunion", "caledonia", "guyana, french", "french guy",
           "greenland", "gibraltar", "falkland", "guadeloupe", "martinique", "hawaii")


def tarih(y, m, d):
    return datetime.date(y, m, d)


cs = json.load(open(cs_yol))
KAYIT = {}
for f in cs["features"]:
    p = f["properties"]
    s = tarih(p["gwsyear"], p["gwsmonth"], p["gwsday"])
    e = tarih(p["gweyear"], p["gwemonth"], p["gweday"])
    KAYIT.setdefault(p["gwcode"], []).append((s, e, p["cntry_name"], transform(tr, make_valid(shape(f["geometry"])))))
for k in KAYIT:
    KAYIT[k].sort(key=lambda x: x[0])


def aktif(kod, g):
    for s, e, ad, geo in KAYIT[kod]:
        if s <= g <= e:
            return ad, geo, s
    return None


def ortak(ga, gb):
    if not ga.buffer(2000).intersects(gb):
        return None
    o = ga.boundary.intersection(gb.buffer(2000))
    return o if o.length / 1000 >= 5 else None


def ayni(o1, o2, tol=3000):
    if o1 is None or o2 is None:
        return False
    a = o1.intersection(o2.buffer(tol)).length / max(o1.length, 1)
    b = o2.intersection(o1.buffer(tol)).length / max(o2.length, 1)
    return a >= 0.97 and b >= 0.97


def yas(ka, kb, g, o_simdi):
    """ortak sinirin degismeden surdugu en erken tarih (g'den geriye); (yil, sansurlu)"""
    anlar = sorted({s for k in (ka, kb) for s, e, ad, geo in KAYIT[k] if s <= g}, reverse=True)
    erken = g
    for a in anlar:
        A = aktif(ka, a)
        B = aktif(kb, a)
        if not A or not B:
            return (g - erken).days / 365.25, False
        o = ortak(A[1], B[1])
        if not ayni(o_simdi, o):
            return (g - erken).days / 365.25, False
        erken = max(a, VERI_BASI) if a > VERI_BASI else VERI_BASI
    # tum anlar ayni: ilk kayit tarihine kadar surmus
    ilk = min(s for k in (ka, kb) for s, e, ad, geo in KAYIT[k])
    ilk = max(ilk, VERI_BASI)
    return (g - ilk).days / 365.25, True


def tip_yas(y):
    return "F" if y >= 30 else "E" if y >= 10 else "D" if y >= 3 else "C"


H = json.load(open(hat_yol))
SIRA = "ABCDEF"
sonuc = {}
for gun in GUNLER:
    g = datetime.date.fromisoformat(gun)
    yil_ozel = "2000" if gun.startswith("2000") else "1990" if gun.startswith("1990") else None
    ozel = OZEL.get(yil_ozel, [])
    hatlar = [LineString([tr(x, y) for x, y in h["hat"]]) for h in H
              if h.get("hat") and len(h["hat"]) >= 2 and h["sinif"] in ("D", "E", "F") and h["f"] <= gun <= h["t"]]
    hat_buf = unary_union(hatlar).buffer(5000) if hatlar else None
    kodlar = sorted(k for k in KAYIT if aktif(k, g))
    cift = []
    for i, ka in enumerate(kodlar):
        A = aktif(ka, g)
        for kb in kodlar[i + 1:]:
            B = aktif(kb, g)
            o = ortak(A[1], B[1])
            if o is None:
                continue
            y, sans = yas(ka, kb, g, o)
            tip = tip_yas(y)
            neden = "yas %.0f yil%s" % (y, "+" if sans else "")
            na, nb = A[0].lower(), B[0].lower()
            if any(w in na or w in nb for w in BAGIMLI) and SIRA.index(tip) > SIRA.index("E"):
                tip, neden = "E", neden + "; bagimli kayit tavan E"
            for ka_, kb_, t_, ned in ozel:
                if (ka_ in na and kb_ in nb) or (ka_ in nb and kb_ in na):
                    tip, neden = t_, "OZEL: " + ned
                    break
            L = o.length / 1000
            hk = o.intersection(hat_buf).length / 1000 if hat_buf is not None else 0.0
            cift.append({"a": A[0], "b": B[0], "km": round(L, 1), "yas_yil": round(y, 1), "sansurlu": sans,
                         "tip": tip, "neden": neden, "hat_km": round(min(hk, L), 1)})
    toplam = sum(c["km"] for c in cift)
    dag = {t: round(sum(c["km"] for c in cift if c["tip"] == t), 1) for t in SIRA}
    dagn = {t: sum(1 for c in cift if c["tip"] == t) for t in SIRA}
    hat_toplam = sum(c["hat_km"] for c in cift)
    dplus = sum(c["km"] for c in cift if c["tip"] in "DEF")
    hat_dplus = sum(c["hat_km"] for c in cift if c["tip"] in "DEF")
    # devlet bazinda
    dev = {}
    for c in cift:
        for ad in (c["a"], c["b"]):
            d = dev.setdefault(ad, {"km": 0.0, "dplus": 0.0, "bc": 0.0, "hat": 0.0, "cift": 0, "bc_cift": []})
            d["km"] += c["km"]
            d["hat"] += c["hat_km"]
            d["cift"] += 1
            if c["tip"] in "DEF":
                d["dplus"] += c["km"]
            else:
                d["bc"] += c["km"]
                d["bc_cift"].append("%s-%s(%s)" % (c["a"], c["b"], c["tip"]))
    sonuc[gun] = {"cift_sayisi": len(cift), "toplam_km": round(toplam), "tip_km": dag, "tip_cift": dagn,
                  "oran_DEF_km": round(dplus / toplam, 4), "oran_EF_km": round((dag["E"] + dag["F"]) / toplam, 4),
                  "oran_F_km": round(dag["F"] / toplam, 4),
                  "hat_km_toplam": round(hat_toplam), "hat_orani_tum": round(hat_toplam / toplam, 4),
                  "hat_orani_DEF_cift": round(hat_dplus / dplus, 4) if dplus else 0,
                  "devlet": {k: {kk: (round(vv, 1) if isinstance(vv, float) else vv) for kk, vv in v.items()} for k, v in dev.items()},
                  "cift": cift}
    print(gun, {k: v for k, v in sonuc[gun].items() if k not in ("devlet", "cift")})
json.dump(sonuc, open(cikti, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
