# -*- coding: utf-8 -*-
# data/d_sinirlar_1878.js uretici (D-YOK kayitlari: dayanakli, kutulu; geometri YOK). cwd = worktree koku
import json, sys
from shapely.geometry import shape
g = json.load(open("veri-kaynak/ne_10m_admin_0_countries.geojson", encoding="utf-8"))
P = {}
for f in g["features"]:
    n = f["properties"].get("NAME")
    P[n] = shape(f["geometry"])
def bb(*adlar):
    xs = [P[a].bounds for a in adlar]
    return [round(min(b[0] for b in xs), 2), round(min(b[1] for b in xs), 2), round(max(b[2] for b in xs), 2), round(max(b[3] for b in xs), 2)]
gr = max(P["Greece"].geoms, key=lambda p: p.area)
GR = [round(v, 2) for v in gr.bounds]
FRUS = {"ad": "Berlin Antlasmasi (13 Temmuz 1878), FRUS 1878 belge 523", "tur": "antlasma", "tarih": "1878-07-13", "url": "https://history.state.gov/historicaldocuments/frus1878/d523"}
H4 = "Hertslet, The Map of Europe by Treaty IV (1875-1891), Londra 1891, https://archive.org/details/mapofeuropebytre04hert"
def d(madde, **k):
    x = dict(FRUS); x["madde"] = madde; x.update(k); return x
def h(no, tarih, madde):
    return {"ad": H4, "madde": madde, "tarih": tarih, "tur": "antlasma-metni-neşri", "sayfa": no}
KUT = "kutu TAHMINI (bugunku ulke sinir kutularindan turetildi, NE 10m admin-0; hat 1878-85 haritasindan okunmadi)"
def kayit(id, taraflar, f, t, kutu, dayanak, tarif, cap=None):
    return {"id": id, "taraflar": taraflar, "f": f, "t": t, "kategori": "D-YOK", "sol_taraf": None, "hat": None, "kutu": kutu,
            "geometri_kaynagi": None, "degisti": {"deger": None, "kaynak": None, "not": "1878-85 hatti bugunku sinirdan buyuk olcude farkli; bilinmiyor"},
            "tahdit": None, "kesinlik_km": None, "kesinlik_not": KUT, "dayanak": dayanak,
            "sinif": "YOK", "sinif_not": "1878-85 hat koordinati yok; antlasma + Avrupa Komisyonu sinir tarifi asagida (D-YOK: bu kutuda D cizilmez, A/B gecerli kalir)",
            "not": tarif + " (1886 sonrasi hat: EMRELIC dalgasi; t=1886-01-01 dilim siniridir)."}
R = []
R.append(kayit("d1878-osm-bul-1", ["osmanli", "bulgaristan-prensligi"], "1878-07-13", "1886-01-01", bb("Bulgaria"),
   [d("md. 2 (Bulgaristan siniri)"), h(2871, "1879-08-14", "No.549 Therapia Act; komisyon 18 Nisan-24 Eylul 1879 (No.554)")],
   "Bulgaristan Knezligi siniri Md.2: Tuna sag kiyisi, Silistre'nin dogusu; guney ve guneybati: Dogu Rumeli ve Osmanli Rumeli ile komsuluk (Md.2 sinir tarifi); sinirlar Avrupa Komisyonu'nun 1879 Act'i ile cizildi"))
R.append(kayit("d1878-sr-osm-1", ["sarki-rumeli", "osmanli"], "1878-07-13", "1885-09-18", bb("Bulgaria"),
   [d("md. 13-14 (Dogu Rumeli siniri)"), h(2925, "1879-10-25", "No.556 Istanbul Act (Dogu Rumeli guney siniri); protokoller 21 Nisan-25 Ekim 1879 (No.555)")],
   "Dogu Rumeli (Sarki Rumeli) guney ve bati siniri Md.13-14: Balkanlarin guneyi, Despoto (Rodop) dagi; Osmanli Rumeli'ye komsu; 1885-09-18 birlesme ile sona erer"))
R.append(kayit("d1878-bul-sr-1", ["bulgaristan-prensligi", "sarki-rumeli"], "1878-07-13", "1885-09-18", bb("Bulgaria"),
   [d("md. 13 (Balkan siniri)"), h(2871, "1879-08-14", "No.549 Therapia Act (Bulgaristan-Dogu Rumeli siniri)")],
   "Bulgaristan Knezligi ile Dogu Rumeli arasi Balkan (Stara Planina) sirti; Avrupa Komisyonu Therapia Act 14 Agustos 1879"))
R.append(kayit("d1878-sr-osm-2", ["sirbistan-prensligi", "osmanli"], "1878-07-13", "1882-03-06", bb("Serbia", "Kosovo"),
   [d("md. 34, 36 (Sirbistan siniri)"), h(2884, "1879-08-19", "No.551 Belgrad Act (Sirbistan yeni siniri); komisyon 12 Mayis-19 Agustos 1879")],
   "Sirbistan guney ve guneybati siniri Md.34-36: Nis, Pirot, Vranje; Yenipazar sancagi Md.25 ile Avusturya idaresinde"))
R.append(kayit("d1878-sr-osm-3", ["sirbistan-kralligi", "osmanli"], "1882-03-06", "1886-01-01", bb("Serbia", "Kosovo"),
   [d("md. 34, 36 (Sirbistan siniri)"), h(2884, "1879-08-19", "No.551 Belgrad Act")],
   "Sirbistan Krallik ilani (6 Mart 1882) sonrasi ayni sinir"))
R.append(kayit("d1878-sr-bul-1", ["sirbistan-prensligi", "bulgaristan-prensligi"], "1878-07-13", "1882-03-06", bb("Serbia", "Bulgaria"),
   [d("md. 2, 36"), h(2884, "1879-08-19", "No.551 Belgrad Act (Sirbistan-Bulgaristan dogu siniri)")],
   "Sirbistan-Bulgaristan siniri (Berlin Md.36 ve 1879 Act); 1885-86 Sirp-Bulgar Savasi sonrasi degismedi (Bukres 3 Mart 1886)"))
R.append(kayit("d1878-sr-bul-2", ["sirbistan-kralligi", "bulgaristan-prensligi"], "1882-03-06", "1886-01-01", bb("Serbia", "Bulgaria"),
   [d("md. 2, 36"), h(2884, "1879-08-19", "No.551 Belgrad Act"), h(3141, "1885-11-14", "No.606-607 Sirp ve Bulgar savas ilanlari")],
   "Sirbistan-Bulgaristan siniri; Sirp-Bulgar Savasi 14 Kasim 1885"))
R.append(kayit("d1878-kd-osm-1", ["karadag", "osmanli"], "1878-07-13", "1886-01-01", bb("Montenegro"),
   [d("md. 26-29 (Karadag)"), h(2952, "1880-04-12", "No.563 Corti Uzlasmasi (Plav-Gusinye yerine Kuci Kraina); No.564 (18 Nisan 1880)")],
   "Karadag bagimsizligi ve genislemesi Md.26-29: Antivari (Bar) ve genisleme kesimleri; Plav-Gusinye yerine Kuci Kraina (Corti 12 Nisan 1880); Ulgun (Dulcigno) 27 Kasim 1880 devri; sinir protokolleri 1879-84"))
R.append(kayit("d1878-yun-osm-1", ["yunanistan", "osmanli"], "1881-07-02", "1886-01-01", GR,
   [h(3060, "1881-07-02", "No.586 Istanbul Yunanistan-Osmanli Sozlesmesi (24 Mayis 1881 sozlesmesi ile ayni)"), {"ad": "UK Hansard HC Deb 20 Haziran 1881 vol 262 c856", "madde": "24 Mayis 1881 Sozlesmesi, tasdik 14 Haziran 1881", "tarih": "1881-06-20", "tur": "parlamento-tutanagi", "url": "https://api.parliament.uk/historic-hansard/commons/1881/jun/20"}],
   "Tesalya ve Arta (Preveze disinda) Yunanistan'a, 6 kesit halinde (3 hafta/3 ay/5 ay): Arta 6 Temmuz, Punta 10 Eylul, Volos 13-14 Kasim, nihai tespit 27 Kasim 1881; Berlin Md.24 hakemlik hukmu"))
R.append(kayit("d1878-osm-rus-1", ["osmanli", "rusya"], "1878-07-13", "1886-01-01", bb("Georgia", "Armenia"),
   [d("md. 58-59 (Kars, Ardahan, Batum)"), {"ad": "Berlin Antlasmasi, AJIL Supplement (1908), jstor 2212670, archive.org", "madde": "md. 58-60", "tarih": "1878-07-13", "tur": "antlasma-metni-neşri"}],
   "Kars-Ardahan-Batum Rusya'ya (Md.58): Karadeniz'de Khorda-Tchoroukh (Coruh) hattindan Kars-Ardahan-Batum kuzeyi; Alaskert vadisi ve Bayezid Osmanli'da kalir (Md.60); fiili devir gunleri okunmadi"))
js = "// -*- coding: utf-8 -*-\n// d_sinirlar_1878.js - D-YOK sinir kayitlari, dilim 1878-1885 (UMIT 16.12.2026). Geometri YOK: hat 1878-85 haritasindan okunmadi.\n// Dayanak: Berlin Antlasmasi (FRUS 1878 d523), Hertslet Map of Europe by Treaty IV. Sema: denetim/SEMA-D-0916.md. ELLE DUZENLEME YOK: yeniden uret (denetim/yaz1878.py)\n\nwindow.D_SINIRLAR_1878 = [\n"
js += ",\n".join(json.dumps(r, ensure_ascii=False, separators=(",", ":")) for r in R) + "\n];\n"
open("data/d_sinirlar_1878.js", "w", encoding="utf-8").write(js)
print(len(R), "kayit", len(js), "bayt")
