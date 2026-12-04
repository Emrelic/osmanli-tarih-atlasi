# -*- coding: utf-8 -*-
"""yapi_tara.py — YAPI TARAMA MOTORU (YALNIZ OKUR; atlas verisine/motora dokunmaz; ÖNERİ üretir).

Altyapı: arac/esklav_tara.py (gövde/delik/kopuk), esklav_ozet/sinif/sahip/hukum (ön hüküm),
         arac/yapi_defter.py (kalıcı kayıt defteri, kod + imza + durum).

Alt komutlar:
  ice-al    eski hükümleri (hukum.json) ve kaynak turu sonuçlarını (nihai2.json) deftere işler.
  raster    TÜM tarihleri tarar: gövdeleri ızgaraya basar, sahipsiz kara bileşenlerini bulur →
            BOS / DGB / IDS / COL / HTP ve paylaştırma/katma ÖNERİSİ.
  yapi      gövde şeklinden KORİDOR-YARIMADA (KYR) bulur (açma/kapama, derinlik > ağız).
  sekil     (yapi_sekil.py) ince uzantı/girinti → KYR.
  kuyruk    araştırılacak (kapalı OLMAYAN) kayıtlar; kapalılar atlanır.
  isaretle  kodu doğrulandı/atlas-hatası/… diye kapatır (bir daha araştırılmaz).
  rapor     defter sayımı + kapalı/açık dökümü (DEFTER-OZET.md).

Kullanım örnekleri:
  py -I arac/yapi_tara.py ice-al --hukum denetim/ESKLAV-ENKLAV-1201/hukum.json --nihai denetim/ESKLAV-ENKLAV-1201/nihai2.json
  py -I arac/yapi_tara.py raster --veri <data dizini> [--adim 0.25] [--yil-adim 0]
  py -I arac/yapi_tara.py rapor
"""
import argparse
import glob
import json
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from yapi_defter import Defter, bolge_kod  # noqa: E402

KOK = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
CALISMA = os.path.join(KOK, "denetim", "ESKLAV-ENKLAV-1201")

HUKUM_TUR = {"DENIZ-AYRIK": "ESKD", "KARA-AYIRAN": "ESKK", "KARA-BOSLUK": "ESKK",
             "DELIK-ENKLAV": "ENK", "DELIK-BOSLUK": "BOS", "DELIK-GOL": "GOL"}


# ------------------------------------------------------------------ ice-al
def ice_al(a):
    d = Defter()
    hk = json.load(open(a.hukum, encoding="utf-8"))
    sonuc = {}
    if a.nihai and os.path.exists(a.nihai):
        nih = json.load(open(a.nihai, encoding="utf-8"))
        kuy = {}
        for g in glob.glob(os.path.join(os.path.dirname(a.nihai), "kuyruk2_S*.json")):
            for k in json.load(open(g, encoding="utf-8")):
                kuy[k["no"]] = k
        for no, r in nih.items():
            k = kuy.get(no)
            if k:
                sonuc[(k["devlet"], k["f"], k["t"], tuple(k["merkez"]))] = (no, r)
    yeni = esle = 0
    for k in hk:
        tur = HUKUM_TUR[k["hukum"]]
        lon, lat = k["merkez"]
        alan = {"hukum": k["hukum"], "kara_orani": k.get("kara_orani"), "uzaklik_km": k.get("uzaklik_km"),
                "sinif": k["sinif"], "sorgu_gunu": k.get("gun"), "sahipler": k.get("sahipler"),
                "ayiran": k.get("ayiran"), "ad_devlet": k.get("ad")}
        e = d.ekle(tur, k["devlet"], k["f"], k["t"], lon, lat, k["km2"], **alan)
        if tur == "GOL" and e["durum"] == "yeni":
            e["durum"] = "dogal"
        if k["hukum"] == "KARA-AYIRAN" and k.get("ayiran"):
            ya, yp = k.get("yakin_ana"), k.get("yakin_parca")
            if ya and yp:
                ml, mb = (ya[0] + yp[0]) / 2.0, (ya[1] + yp[1]) / 2.0
            else:
                ml, mb = lon, lat
            d.ekle("EYK", k["ayiran"], k["f"], k["t"], ml, mb, k["km2"], eksklav=e["kod"],
                   eksklav_devlet=k["devlet"], sorgu_gunu=k.get("gun"))
        eslikler = [e]
        if k["hukum"] == "KARA-BOSLUK":
            ya, yp = k.get("yakin_ana"), k.get("yakin_parca")
            if ya and yp:
                eslikler.append(d.ekle("BOS", k["devlet"], k["f"], k["t"], (ya[0] + yp[0]) / 2.0,
                                       (ya[1] + yp[1]) / 2.0, k["km2"], eksklav=e["kod"],
                                       sorgu_gunu=k.get("gun"), not_="eksklav ile ana gövde arası sahipsiz hat"))
        yeni += 1
        s = sonuc.get((k["devlet"], k["f"], k["t"], tuple(k["merkez"])))
        if s:
            no, r = s
            q = r.get("_kalite")
            tur_k = r.get("sonuc")
            dg = {"no": no, "sonuc": tur_k, "kalite": q, "neden": r.get("neden"),
                  "duzeltme": r.get("duzeltme"), "kaynak": r.get("kaynak"), "tur": r.get("_tur")}
            for x in eslikler:
                if q == "guclu" and tur_k == "GERCEK":
                    d.kapat(x["kod"], "dogrulandi", **dg)
                elif q == "guclu":
                    d.kapat(x["kod"], "atlas-hatasi", **dg)
                else:
                    x["durum"] = "kaynak-bekliyor"
                    x.setdefault("dogrulama", {}).update(dg)
            esle += 1
    d.yaz()
    print("defter:", len(d.k), "kayıt · hüküm işlenen:", yeni, "· kaynak turu eşleşen:", esle)
    print(json.dumps(d.sayim(), ensure_ascii=False))


# ------------------------------------------------------------------ rapor
def rapor(a):
    d = Defter()
    sat = ["# Yapı tarama defteri — özet", "", "Toplam kayıt: **%d**" % len(d.k), "",
           "| tür | ad | " + " | ".join(["yeni", "kaynak-bekliyor", "dogrulandi", "atlas-hatasi",
                                         "duzeltme-hazir", "uygulandi", "reddedildi", "dogal"]) + " |",
           "|---|---|" + "---|" * 8]
    from yapi_defter import TUR_AD
    sy = d.sayim()
    for t in sorted(sy):
        sat.append("| %s | %s | " % (t, TUR_AD.get(t, t)) + " | ".join(
            str(sy[t].get(x, 0)) for x in ["yeni", "kaynak-bekliyor", "dogrulandi", "atlas-hatasi",
                                           "duzeltme-hazir", "uygulandi", "reddedildi", "dogal"]) + " |")
    yol = os.path.join(os.path.dirname(d.yol), "DEFTER-OZET.md")
    open(yol, "w", encoding="utf-8").write("\n".join(sat) + "\n")
    print("\n".join(sat))


def kuyruk(a):
    """Araştırılacak (kapalı olmayan) kayıtları büyükten küçüğe listeler; kapalılar ATLANIR."""
    from yapi_defter import KAPALI
    d = Defter()
    r = [e for e in d.k.values() if e["durum"] not in KAPALI and (not a.tur or e["tur"] in a.tur)
         and e.get("km2", 0) >= a.min_km2]
    r.sort(key=lambda e: -e.get("km2", 0))
    for e in r[:a.limit]:
        print("%-9s %-12s %s→%s %8d km² %s" % (e["durum"], e["tur"], e["f"][:10], e["t"][:10],
                                              e.get("km2", 0), e["kod"]))
    print("açık:", len(r), "· kapalı (atlanan):", sum(1 for e in d.k.values() if e["durum"] in KAPALI))


def isaretle(a):
    d = Defter()
    if a.kod not in d.k:
        sys.exit("yok: " + a.kod)
    d.kapat(a.kod, a.durum, kaynak=a.kaynak, not_=a.not_)
    d.yaz()
    print(a.kod, "→", a.durum)


def main():
    ap = argparse.ArgumentParser()
    sp = ap.add_subparsers(dest="komut", required=True)
    k = sp.add_parser("kuyruk")
    k.add_argument("--tur", nargs="*")
    k.add_argument("--limit", type=int, default=30)
    k.add_argument("--min-km2", type=float, default=0)
    i = sp.add_parser("isaretle")
    i.add_argument("kod")
    i.add_argument("durum", choices=["dogrulandi", "atlas-hatasi", "duzeltme-hazir", "uygulandi",
                                     "reddedildi", "dogal", "kaynak-bekliyor"])
    i.add_argument("--kaynak", default="")
    i.add_argument("--not", dest="not_", default="")
    p = sp.add_parser("ice-al")
    p.add_argument("--hukum", default=os.path.join(CALISMA, "hukum.json"))
    p.add_argument("--nihai", default=os.path.join(CALISMA, "nihai2.json"))
    sp.add_parser("rapor")
    r = sp.add_parser("raster")
    r.add_argument("--veri", required=True)
    r.add_argument("--adim", type=float, default=0.25)
    r.add_argument("--yil-adim", type=float, default=0, help="değişim günlerini en az N yıl arayla ince tara (0 = hepsi)")
    r.add_argument("--baslangic", default=None)
    r.add_argument("--bitis", default=None)
    r.add_argument("--onbellek", default=os.path.join(KOK, "denetim", "YAPI-TARAMA", "onbellek"))
    s = sp.add_parser("sekil")
    s.add_argument("--veri", required=True)
    s.add_argument("--adim", type=float, default=0.25)
    s.add_argument("--onbellek", default=os.path.join(KOK, "denetim", "YAPI-TARAMA", "onbellek"))
    a = ap.parse_args()
    if a.komut in ("raster", "sekil"):
        import yapi_raster
        import yapi_sekil
        d = Defter()
        n = (yapi_raster if a.komut == "raster" else yapi_sekil).tara(a, d)
        d.yaz()
        print(json.dumps(d.sayim(), ensure_ascii=False))
        return
    {"ice-al": ice_al, "rapor": rapor, "kuyruk": kuyruk, "isaretle": isaretle}[a.komut](a)


if __name__ == "__main__":
    main()
