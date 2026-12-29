# Taslak kayitlari uretir: denetim/D1913-KOTUR-BACIRGE-TASLAK-2912.js
import sys, json, re
sys.path.insert(0, __import__("os").path.dirname(__import__("os").path.abspath(__file__)))
import io, contextlib
with contextlib.redirect_stdout(io.StringIO()):
    from kur import *
def ne_parca(p, q):
    a, b = nb.project(Point(p)), nb.project(Point(q)); return list(substring(nb, a, b).coords)
def ne_uc(lon, lat): return tuple(nb.interpolate(nb.project(Point(lon, lat))).coords[0])
sar = zirve(44.4602, 38.3690, .8); sar_ne = ne_uc(*sar)
kask = zirve(44.4206, 38.3560, .6)
# 1880 metni: Avristan sirtindan dereye in, sol kiyidan yukari cik, Kevlik karsisinda gec
dere_ = ne_uc(44.302, 38.508)
ko = [dere_, (44.285, 38.5085)] + zincir([cay, alt_, ote, nergis, omer, kask, sar])
kotur = ko + [sar_ne]
mey = zirve(44.5405, 37.7868, .8)          # Maidan (1932 metni), Kotul'un hemen kuzeyi
bh = zincir([mey, kot, sero, bay, har, mir, cal, kam, zin])
kot_ne, zin_ne = ne_uc(*mey), ne_uc(*zin)
bac = [kot_ne] + bh + [zin_ne]
parca = [("kotur-kuzey", "E", ne_parca((44.275, 38.771), dere_)), ("kotur", "C", kotur), ("kotur-guney", "E", ne_parca(sar_ne, (44.3699, 38.1714))),
         ("bacirge-kuzey", "E", ne_parca((44.3641, 37.8614), kot_ne)), ("bacirge", "C", bac), ("bacirge-guney", "E", ne_parca(zin_ne, (44.7172, 37.35)))]
alan(kotur, "KOTUR"); alan(bac, "BACIRGE")
for t, g in H.items():
    for ad, p in g.items():
        h = kotur if p[1] > 38 else bac
        if ad == "Hanik": h = kotur + parca[2][2]
        if ad in ("Belecuk", "Yamanyurt"): h = parca[0][2]
        print(ad, "beklenen", t, "bulunan", dogu(h, p), "%.1f km" % km(LineString(h)).distance(km(Point(p))))
K1 = "Istanbul Protokolu 17.11.1913 md. I (Ingilizce tam metin parstimes.com kopyasindan okundu; BM S/9323 eki 27.12 HAVVA turunda okundu, iki kopya satir satir karsilastirilmadi)"
K3 = "Sarikamis Protokolu 15/27.7.1880, metin ve imzali harita: Hertslet, Map of Europe by Treaty IV (1891), No. 572, s. 2973-2976"
K2 = "Tahran Itilafnamesi 23.1.1932 md. 1 (TBMM Zabit Ceridesi D.4 C.9 18.6.1932 s. 4-6; Efdal As makalesi s. 246-249 dn. 91'den okundu)"
out = []
for on, tar, f, t in (("d1913-osm-ir-", ["osmanli", "kacar"], "1913-11-17", "1920-04-23"), ("d1923-tr-ir-", ["tbmm-turkiye", "kacar"], "1920-04-23", "1923-10-29")):
    for ad, s, h in parca:
        hh = yaz([tuple(map(float, p)) for p in h], .0035 if s == "C" else .0005)
        r = {"id": on + ad, "taraflar": tar, "f": f, "t": t, "kategori": "C" if s == "C" else "D", "sinif": s, "sol_taraf": "kacar", "hat": hh, "uzunluk_km": round(km(LineString(hh)).length, 1)}
        if s == "C":
            r["geometri_kaynagi"] = "1913 protokolunun saydigi koy ve tepeler (GeoNames eski adlari) + aralarinda SRTM 90 m sirt izleme"
            r["kesinlik_km"] = 8.0 if ad == "kotur" else 4.0
            r["degisti"] = {"deger": True, "kaynak": K2}
        else:
            r["geometri_kaynagi"] = "Natural Earth 10m admin-0 (bugunku sinir)"
            r["kesinlik_km"] = 3.0
            r["degisti"] = {"deger": False, "kaynak": "1913 ve 1932 metinleri bu kesimde ayni tepeleri sayiyor (cikarim); su bolumuyle sapma en cok 3,3 km"}
        r["dayanak"] = [{"ad": "Istanbul Protokolu", "tarih": "1913-11-17", "kaynak": K1}] + ([{"ad": "Sarikamis Protokolu", "tarih": "1880-07-27", "kaynak": K3}] if ad.startswith("kotur") else [])
        out.append(r)
bas_ = open(__import__("os").path.join(sys.path[0], "taslak-baslik.txt"), encoding="utf-8").read()
open("denetim/D1913-KOTUR-BACIRGE-TASLAK-2912.js", "w", encoding="utf-8").write(bas_ + "window.D1913_KOTUR_BACIRGE_TASLAK = [\n" + ",\n".join(json.dumps(r, ensure_ascii=False, separators=(",", ":")) for r in out) + "\n];\n")
M = LineString(json.load(open(D + "hat1880.json"))["hat"]); tk = LineString(kotur)
for a, b in ((38.515, 38.42), (38.42, 38.34)):
    q = [p for p in np.array([km(tk).interpolate(x).coords[0] for x in np.arange(0, km(tk).length, .25)]) if b < p[1] / 111.2 <= a and p[0] / KX < 44.36]
    v = [Point(p).distance(km(M)) for p in q]; print("1880 haritasina uzaklik, enlem %.2f-%.2f: ortanca %.1f en cok %.1f km" % (a, b, np.median(v), max(v)))
h8 = [dere_] + [tuple(p) for p in M.coords if p[1] < 38.505 and p[0] < 44.45] + [sar_ne]; alan(h8, "YALNIZ 1880 HARITASI")
for r in out[:6]: print(r["id"], r["sinif"], len(r["hat"]), r["uzunluk_km"], r["hat"][0], r["hat"][-1])
