# SITE-DENETIM-1208 — Kaynak ve Materyal Denetimi

Uretim: `py arac/site_denetim_materyal.py` (salt okur, ag yok). Ham sayilar: `materyal.json`. Evren: {"devlet_kunye": 2315, "dosya_kronoloji": 18881, "kunye_kronoloji": 13443, "kisi": 288, "padisah": 41, "savas_kunye": 204, "SAVASLAR": 168, "ek_okuma": 1094, "gorsel_madde": 34}

Yukleme hatalari: yok

## 1. Bulgular (ozet)

| # | Bulgu | Olcum | Etki | Maliyet | Ornek |
|---|---|---|---|---|---|
| 1 | kronoloji maddesi: kaynak alani bos/yok | 1 / 18881 (%0.0) | orta | orta | OLAYLAR_EK13[3]m-010170 |
| 2 | kronoloji maddesi: yalniz Vikipedi'ye dayanan | 30 / 18881 | yuksek | orta | OLAYLAR_EK16[81]m-018335, OLAYLAR_EK16[83]m-018379, OLAYLAR_EK16[84]m-018411, OLAYLAR_EK16[86]m-018200, OLAYLAR_EK16[89]m-018203 |
| 3 | kronoloji maddesi: guvensiz/yasak damgali kaynak | 60 / 18881; kodlar: {'EL-KITABI': 34, 'VIKIPEDI': 11, 'POPULER-TARIH': 8, 'ADSIZ': 6, 'TDV': 5, 'NOT': 4, 'FMG': 3, 'WORLDHISTORY': 2, 'COUNTRYSTUDIES': 1, 'GLOBALSECURITY': 1, 'ROYALARK': 1, 'ARCHONTOLOGY': 1} | yuksek | orta | OLAYLAR_EK16[88]m-018199, KRONOLOJI_LEHISTAN[2]m-011568, KRONOLOJI_LEHISTAN[3]m-011573, KRONOLOJI_LEHISTAN[21]m-012545, KRONOLOJI_LEHISTAN[28]m-012711 |
| 4 | kronoloji maddesi: taninmayan kaynak (sinifsiz) | 2343 / 18881 | orta | orta | SINIR-BENELUX, VERI-MS1-1281, nokta kaynağı yerlesimler_mo_*.js, Cary, M. & Scullard, H. H., A History of Rome (Macmillan, 3., Hall, D. G. E., A History of South-East Asia, 4. baskı (Lond |
| 5 | kunye-kronoloji maddesi: kaynak alani bos/yok | 1888 / 13443 (%14.0) | yuksek | buyuk | bizans#0, bizans#1, bizans#2, bizans#3, bizans#4 |
| 6 | kunye-kronoloji maddesi: yalniz Vikipedi'ye dayanan | 1147 / 13443 | yuksek | buyuk | pskov#2, pskov#3, pskov#5, pskov#6, pskov#8 |
| 7 | kunye-kronoloji maddesi: guvensiz/yasak damgali kaynak | 1458 / 13443; kodlar: {'VIKIPEDI': 934, 'POPULER-TARIH': 237, 'WORLDHISTORY': 125, 'NOT': 83, 'GLOBALSECURITY': 75, 'WORLDSTATESMEN': 73, 'RULERS': 52, 'ARCHONTOLOGY': 43, 'HABER': 42, 'ROYALARK': 21, 'CHINAHIGHLIGHTS': 20, 'TURIZM': 17} | yuksek | buyuk | pskov#1, pskov#4, pskov#6, pskov#8, tver#1 |
| 8 | kunye-kronoloji maddesi: taninmayan kaynak (sinifsiz) | 1973 / 13443 | orta | orta | Hall, D. G. E., A History of South-East Asia, 4. baskı (Lond, D. Sharma 1959, R.B. Singh 1964), Annuario Pontificio / papalık listeleri — web teyidi yapılam, Abdur Rahman, The Last Two Dynasties of the Sahis (1976) |
| 9 | devlet kunyesi: yalniz Vikipedi'ye dayanan | 17 / 2315 | yuksek | orta | transdinyester, roma-cumhuriyeti-1849, beloozero-knezligi, ljubljana-ili, sipsong-panna |
| 10 | devlet kunyesi: taninmayan kaynak (sinifsiz) | 246 / 2315 | orta | orta | Hall, D. G. E., A History of South-East Asia, 4. baskı (Lond, Shaw 2000, IBER-1115c, St John 2011, HD Uganda |
| 11 | padisah karti: kaynak alani bos/yok | 2 / 41 (%4.9) | orta | orta | fetret, hilafet |
| 12 | ek okuma: taninmayan kaynak (sinifsiz) | 21 / 1094 | orta | orta | Ahmet Şimşek (ed.), Dünyada Türk İmajı: Tarih Ders Kitapları, Zehra B. Gökdemir, Suûdi Arabistan Ders Kitaplarında Türkler, Belçika Temsilciler Meclisi belgesi No. 162, 8 Mayıs 1901 (d, Digithèque MJP 'Traité de paix de Paris (1815)' md. 1 §1 ve , Assemblée nationale yazılı soru No. 57324 ve cevabı (11.8.20 |
| 13 | kronoloji: beyansiz YYYY-01-01 (yil hassasiyeti) | 2667 / 18881 | orta | buyuk | OLAYLAR[3]m-008256, OLAYLAR_EK[2]m-008015, OLAYLAR_EK[3]m-008075, OLAYLAR_EK[5]m-008177, OLAYLAR_EK[15]m-008882 |
| 14 | kronoloji: beyansiz YYYY-MM (ayin 1'i) | 1 | orta | orta | OLAYLAR[5]m-008594 |
| 15 | gorsel: lisans eksik | 0 / 63 | yuksek | kucuk |  |
| 16 | gorsel: kaynak URL eksik | 0 / 63 | yuksek | kucuk |  |
| 17 | kirik basvuru: ekokuma.olay->kronoloji.t | 30 | orta | kucuk | hukum-alani-mesafe -> '1529-09', antlasma10-bromsebro-1645 -> '1645-08-13/Brömsebro', antlasma10-roskilde-1658 -> '1658-02-26/Roskilde', sebep-sonuc-edirne-1829 -> '1821-03-25', antlasma-sevr-1920 -> '1920-04/Sevr' |
| 18 | kirik basvuru: gorsel_madde.olay->kronoloji.t | 2 | orta | kucuk | 1538-09-28-preveze-deniz-zaferi -> '1538-09', 1529-09-27-viyana-kusatmasi-beham -> '1529-09' |
| 19 | kirik basvuru: MUKERRER padisahlar.id | 3 | yuksek | kucuk | murad2 x2, mehmed2 x2, mustafa1 x2 |
| 20 | kirik basvuru: MUKERRER ekokuma.id | 1 | yuksek | kucuk | kimdir-kuyucu-murad-pasa x2 |
| 21 | Osmanli olcutune gore ince devletler (ilk40 icinde kron<=%10) | 25 devlet | yuksek | buyuk | selcuklu, cenova, emevi, portekiz, italya |
| 22 | hukumdar maddesi olup kisi karti olmayan devlet | 1023 devlet | orta | buyuk | isvec, tang, iran, polonya-erken, almanya |
| 23 | savas maddesi olup savas karti/kaydi olmayan devlet | 1029 devlet | orta | buyuk | almanya, tang, buyuk-selcuklu, emevi, meiji-japonya |

## 2. A) KAYNAK bulgulari

| Tur | Toplam | Bos/yok | Yalniz Vikipedi | Guvensiz | Taninmayan | Guvenli(A) | Ikincil(B) | Bulunamadi | TDV iceren |
|---|---|---|---|---|---|---|---|---|---|
| Kronoloji maddesi (OLAYLAR*/KRONOLOJI_* dosyalari) | 18881 | 1 | 30 | 60 | 2343 | 12695 | 3280 | 502 | 9524 |
| Kunye kronolojisi (devletler.js kronoloji[]) | 13443 | 1888 | 1147 | 1458 | 1973 | 3932 | 4015 | 177 | 2453 |
| Devlet kunyesi (devletler.js kaynak) | 2315 | 0 | 17 | 0 | 246 | 1280 | 579 | 210 | 978 |
| Kisi karti (kisiler.js) | 288 | 0 | 0 | 0 | 0 | 281 | 2 | 5 | 286 |
| Padisah karti (padisahlar.js) | 41 | 2 | 0 | 0 | 0 | 39 | 0 | 0 | 39 |
| Savas kunyesi (savas_kunye_*.js) | 204 | 0 | 0 | 0 | 0 | 204 | 0 | 0 | 204 |
| SAVASLAR listesi (savaslar.js) — kaynak alani | 168 | 165 | 0 | 0 | 1 | 2 | 0 | 0 | 2 |
| SEFERLER listesi — kaynak alani | 89 | 54 | 0 | 0 | 6 | 29 | 0 | 0 | 29 |
| Ek okuma (ekokuma*.js) | 1094 | 0 | 0 | 0 | 21 | 1044 | 29 | 0 | 996 |

Guvensiz damgali kaynak kodlari (tur basina):

- kronoloji_dosya: {'EL-KITABI': 34, 'VIKIPEDI': 11, 'POPULER-TARIH': 8, 'ADSIZ': 6, 'TDV': 5, 'NOT': 4, 'FMG': 3, 'WORLDHISTORY': 2, 'COUNTRYSTUDIES': 1, 'GLOBALSECURITY': 1, 'ROYALARK': 1, 'ARCHONTOLOGY': 1}
- kronoloji_kunye: {'VIKIPEDI': 934, 'POPULER-TARIH': 237, 'WORLDHISTORY': 125, 'NOT': 83, 'GLOBALSECURITY': 75, 'WORLDSTATESMEN': 73, 'RULERS': 52, 'ARCHONTOLOGY': 43, 'HABER': 42, 'ROYALARK': 21, 'CHINAHIGHLIGHTS': 20, 'TURIZM': 17}
- devlet_kunye: {}
- kisi: {}
- padisah: {}
- savas_kunye: {}
- ek_okuma: {}

En sik taninmayan kaynak parcalari (kronoloji_dosya): {'SINIR-BENELUX': 51, 'VERI-MS1-1281': 47, 'nokta kaynağı yerlesimler_mo_*.js': 45, 'Cary, M. & Scullard, H. H., A History of Rome (Macmillan, 3.': 17, 'Hall, D. G. E., A History of South-East Asia, 4. baskı (Lond': 16, 'Anne Frank Huis (Maastricht)': 14, 'mevcut ilk dilimin kaynağı (ilgili yerleşim kaydı)': 13, 'künye roma-imp (f -0026-01-16, t 0395-01-17)': 12}

### Tarih hassasiyeti

```json
{
 "dosya": {
  "toplam": 18881,
  "ay_YYYY-MM": 3,
  "yil_01-01": 8783,
  "yil_01-01_beyansiz": 2667,
  "yil_01-01_beyansiz_milat": 2666,
  "ay_YYYY-MM_beyansiz": 1,
  "ay_YYYY-MM_beyansiz_milat": 1
 },
 "kunye": {
  "toplam": 13443,
  "yil_01-01": 7050,
  "yil_01-01_beyansiz": 6548,
  "yil_01-01_beyansiz_milat": 5601
 }
}
```
beyan = herhangi bir ic_not* alani ya da kesinlik/aralik/kaynak_turu; gun metni '1 Ocak' diyorsa -01-01 gercek gun sayildi

### Gorseller

```json
{
 "etiket": "Gorsel (gorsel_madde.js; albumlerin ic gorselleri ayri sayildi)",
 "gorsel_madde_kaydi": 34,
 "toplam_gorsel": 63,
 "eser_bos": 5,
 "sanatci_bos": 12,
 "lisans_dagilimi": {
  "PD-old-100": 15,
  "PD-Art": 14,
  "PD-old": 9,
  "PD-old-70": 9,
  "PD": 7,
  "CC0": 2,
  "PD-US": 1,
  "PD-old-80": 1,
  "PD-old-70-1923": 1,
  "PD-US-expired / PD-old-70": 1,
  "PD-Art (PD-old-100)": 1,
  "PD-Art (PD-old-auto-expired)": 1,
  "Public Domain Mark": 1
 },
 "kaynak_alan_adi_dagilimi": {
  "commons.wikimedia.org": 62,
  "numismatics.org": 1
 },
 "ornek": {
  "eser_bos": [
   "1512-04-24-selim1-albumu#0",
   "1520-09-30-suleyman1-albumu#0",
   "1623-09-10-murad4-albumu#1",
   "1876-08-31-abdulhamid2-albumu#0",
   "1876-08-31-abdulhamid2-albumu#1"
  ],
  "sanatci_bos": [
   "1512-04-24-selim1-albumu#1",
   "1512-04-24-selim1-albumu#2",
   "1520-09-30-suleyman1-albumu#1",
   "1520-09-30-suleyman1-albumu#2",
   "1520-09-30-suleyman1-albumu#3"
  ]
 }
}
```
Gorsel kaynak URL'si siniflamasi: guvenli 0 · ikincil 0 · guvensiz 0 · taninmayan 63 · bos 0 (toplam 63)

## 3. B) MATERYAL — Osmanli olcutu

Osmanli yasam suresi varsayimi: 1281-1923 (642 yil) — devletler.js'te 'osmanli' kunyesi YOK (kronolojisi OLAYLAR* dosyalarinda)

```json
{
 "kronoloji_toplam_OLAYLAR*": 5193,
 "kronoloji_kapsam_dagilimi": {
  "ic": 1644,
  "dis": 3545,
  "konu": 1,
  "(yok)": 3
 },
 "kronoloji_ic(Osmanli_kendi)": 1644,
 "padisah_karti": 41,
 "kisi_karti_osmanli(devletsiz,yabanci-olmayan)": 103,
 "kisi_karti_toplam": 288,
 "savas_kunye_osmanli_tarafli": 151,
 "SAVASLAR_osmanli_tarafli": 162,
 "SAVASLAR_toplam": 168,
 "SEFERLER": 89,
 "ANTLASMALAR": 42,
 "ek_okuma_toplam": 1094,
 "gorsel_toplam": 63,
 "yasam_yil_varsayim": 642,
 "kisi+padisah_karti_osmanli": 144,
 "kronoloji_yilbasina": 2.561,
 "kron_savas_maddesi(ic)": 541,
 "kron_savas_maddesi_SAVASLAR/kunyede_20gun_eslesmesiz": 282
}
```

### Kronoloji sayisina gore ilk 40 devlet (Osmanli = 1644 'ic' madde; yilbasina 2.561)

| id | ad | yil | kronoloji | kron_osm_yuzde | kron_yilbasina | kron_yilbasina_osm_yuzde | kisi_karti | kisi_osm_yuzde | savas_kunye | SAVASLAR_taraf | gorsel(kisi_id_uzerinden) | kron_savas_maddesi | kron_hukumdar_maddesi | kunye_kaynak_damga |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| ingiltere | İngiltere / Büyük Britanya | 1099 | 601 | 36.6 | 0.547 | 21.4 | 3 | 2.1 | 7 | 9 | 0 | 116 | 21 | guvenli |
| almanya | Almanya (Kutsal Roma 962-1806) | 983 | 510 | 31.0 | 0.519 | 20.3 | 0 | 0.0 | 0 | 0 | 0 | 128 | 15 | guvenli |
| bizans | Bizans (Doğu Roma) İmparatorluğu | 1123 | 400 | 24.3 | 0.356 | 13.9 | 1 | 0.7 | 11 | 10 | 0 | 74 | 13 | guvenli |
| rusya | Rusya Çarlığı / İmparatorluğu | 370 | 359 | 21.8 | 0.97 | 37.9 | 7 | 4.9 | 28 | 13 | 0 | 43 | 13 | guvenli |
| fransa | Fransa Krallığı | 805 | 279 | 17.0 | 0.347 | 13.5 | 3 | 2.1 | 10 | 1 | 0 | 42 | 25 | guvenli |
| ispanya | İspanya (Kastilya-Aragon) | 547 | 237 | 14.4 | 0.433 | 16.9 | 1 | 0.7 | 2 | 5 | 0 | 30 | 2 | guvenli |
| roma-imp | Roma İmparatorluğu (Prinkipat-Domi | 421 | 235 | 14.3 | 0.558 | 21.8 | 0 | 0.0 | 0 | 0 | 0 | 26 | 7 | ikincil |
| abbasi | Abbâsî Hilâfeti | 509 | 229 | 13.9 | 0.45 | 17.6 | 0 | 0.0 | 0 | 0 | 0 | 30 | 13 | guvenli |
| tang | Tang Hanedanı | 290 | 216 | 13.1 | 0.745 | 29.1 | 0 | 0.0 | 0 | 0 | 0 | 37 | 16 | ikincil |
| sovyet-rusya | Sovyet Rusya / SSCB | 74 | 203 | 12.3 | 2.743 | 107.1 | 0 | 0.0 | 0 | 0 | 0 | 18 | 0 | guvenli |
| habsburg | Habsburg Avusturya | 636 | 200 | 12.2 | 0.314 | 12.3 | 7 | 4.9 | 22 | 20 | 0 | 49 | 1 | guvenli |
| memluk | Memlûk Sultanlığı (Mısır-Suriye) | 267 | 186 | 11.3 | 0.697 | 27.2 | 6 | 4.2 | 8 | 5 | 0 | 35 | 17 | guvenli |
| fransa-cumhuriyet | Fransa (1792 Sonrası — Cumhuriyet/ | 234 | 176 | 10.7 | 0.752 | 29.4 | 0 | 0.0 | 0 | 0 | 0 | 23 | 4 | guvenli |
| abd | Amerika Birleşik Devletleri | 250 | 173 | 10.5 | 0.692 | 27.0 | 0 | 0.0 | 0 | 0 | 0 | 31 | 0 | guvenli |
| macaristan | Macaristan Krallığı (bağımsız döne | 527 | 168 | 10.2 | 0.319 | 12.4 | 2 | 1.4 | 4 | 9 | 0 | 30 | 19 | guvenli |
| selcuklu | Anadolu (Türkiye) Selçuklu Devleti | 233 | 162 | 9.9 | 0.695 | 27.2 | 0 | 0.0 | 0 | 0 | 0 | 28 | 14 | guvenli |
| cenova | Cenova Cumhuriyeti | 698 | 154 | 9.4 | 0.221 | 8.6 | 0 | 0.0 | 0 | 2 | 0 | 22 | 0 | guvenli |
| emevi | Emevî Hilâfeti (Benî Ümeyye) | 89 | 145 | 8.8 | 1.629 | 63.6 | 0 | 0.0 | 0 | 0 | 0 | 32 | 9 | guvenli |
| portekiz | Portekiz Krallığı | 929 | 141 | 8.6 | 0.152 | 5.9 | 0 | 0.0 | 2 | 6 | 0 | 22 | 8 | guvenli |
| italya | İtalya Krallığı | 85 | 139 | 8.5 | 1.635 | 63.9 | 0 | 0.0 | 1 | 1 | 0 | 25 | 2 | guvenli |
| venedik | Venedik Cumhuriyeti | 1100 | 139 | 8.5 | 0.126 | 4.9 | 1 | 0.7 | 8 | 15 | 0 | 39 | 1 | guvenli |
| meiji-japonya | Meiji ve Sonrası Japonya İmparator | 79 | 125 | 7.6 | 1.582 | 61.8 | 1 | 0.7 | 0 | 0 | 0 | 31 | 1 | guvenli |
| buyuk-selcuklu | Büyük Selçuklu Devleti | 119 | 120 | 7.3 | 1.008 | 39.4 | 0 | 0.0 | 0 | 0 | 0 | 34 | 4 | guvenli |
| hollanda | Hollanda (Birleşik Eyaletler Cumhu | 445 | 118 | 7.2 | 0.265 | 10.4 | 0 | 0.0 | 0 | 0 | 0 | 11 | 1 | guvenli |
| qing-hanedani | Qing Hanedanı (Mançu) | 296 | 118 | 7.2 | 0.399 | 15.6 | 0 | 0.0 | 0 | 0 | 0 | 13 | 11 | guvenli |
| iran | İran (Pehlevi Hanedanı → İran İsla | 101 | 117 | 7.1 | 1.158 | 45.2 | 0 | 0.0 | 0 | 0 | 0 | 19 | 15 | guvenli |
| mogol-imparatorlugu | Moğol İmparatorluğu (bölünmemiş) | 54 | 116 | 7.1 | 2.148 | 83.9 | 1 | 0.7 | 0 | 0 | 0 | 23 | 0 | guvenli |
| habesistan | Habeşistan İmparatorluğu | 704 | 114 | 6.9 | 0.162 | 6.3 | 2 | 1.4 | 0 | 0 | 0 | 21 | 7 | guvenli |
| isvec | İsveç Krallığı | 503 | 113 | 6.9 | 0.225 | 8.8 | 0 | 0.0 | 0 | 0 | 0 | 16 | 16 | guvenli |
| sasani | Sâsânî İmparatorluğu | 427 | 111 | 6.8 | 0.26 | 10.2 | 0 | 0.0 | 0 | 0 | 0 | 26 | 6 | guvenli |
| yunanistan | Yunanistan Krallığı | 152 | 110 | 6.7 | 0.724 | 28.3 | 1 | 0.7 | 13 | 9 | 0 | 14 | 1 | guvenli |
| lehistan | Lehistan-Litvanya Birliği | 226 | 109 | 6.6 | 0.482 | 18.8 | 3 | 2.1 | 1 | 4 | 0 | 20 | 13 | guvenli |
| safevi | Safevî Devleti (İran) | 235 | 107 | 6.5 | 0.455 | 17.8 | 6 | 4.2 | 14 | 7 | 0 | 14 | 6 | guvenli |
| rodos-sovalyeleri | Rodos (Saint Jean/Malta Şövalyeler | 488 | 104 | 6.3 | 0.213 | 8.3 | 0 | 0.0 | 1 | 5 | 0 | 22 | 9 | guvenli |
| kirim | Kırım Hanlığı | 342 | 104 | 6.3 | 0.304 | 11.9 | 3 | 2.1 | 0 | 0 | 0 | 22 | 17 | guvenli |
| misir-kavalali | Mısır Kavalalı Hanedanı | 109 | 93 | 5.7 | 0.853 | 33.3 | 0 | 0.0 | 9 | 12 | 0 | 23 | 3 | guvenli |
| babur-imparatorlugu | Bâbürlü (Timurlu-Hint) İmparatorlu | 331 | 92 | 5.6 | 0.278 | 10.9 | 4 | 2.8 | 0 | 0 | 0 | 14 | 7 | guvenli |
| song | Song Hanedanı (Çin) | 319 | 92 | 5.6 | 0.288 | 11.3 | 1 | 0.7 | 0 | 0 | 0 | 10 | 2 | guvenli |
| gurcistan | Gürcistan Krallığı/Krallıkları | 793 | 90 | 5.5 | 0.113 | 4.4 | 0 | 0.0 | 0 | 1 | 0 | 21 | 5 | guvenli |
| akkoyunlu | Akkoyunlu Devleti | 174 | 90 | 5.5 | 0.517 | 20.2 | 4 | 2.8 | 4 | 1 | 0 | 22 | 13 | guvenli |

### Roma / Bati Roma / Bizans / Latin / Iznik / Trabzon / Epir / Mora / Atina ailesi (envanter)

| id | ad | yil | kronoloji | kron_osm_yuzde | kron_yilbasina | kron_yilbasina_osm_yuzde | kisi_karti | kisi_osm_yuzde | savas_kunye | SAVASLAR_taraf | gorsel(kisi_id_uzerinden) | kron_savas_maddesi | kron_hukumdar_maddesi | kunye_kaynak_damga |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bizans | Bizans (Doğu Roma) İmparatorluğu | 1123 | 400 | 24.3 | 0.356 | 13.9 | 1 | 0.7 | 11 | 10 | 0 | 74 | 13 | guvenli |
| roma-imp | Roma İmparatorluğu (Prinkipat-Domi | 421 | 235 | 14.3 | 0.558 | 21.8 | 0 | 0.0 | 0 | 0 | 0 | 26 | 7 | ikincil |
| roma-cumhuriyeti | Roma Cumhuriyeti | 482 | 84 | 5.1 | 0.174 | 6.8 | 0 | 0.0 | 0 | 0 | 0 | 5 | 1 | ikincil |
| bati-roma | Batı Roma İmparatorluğu | 81 | 83 | 5.0 | 1.025 | 40.0 | 0 | 0.0 | 0 | 0 | 0 | 3 | 2 | ikincil |
| atina-dukaligi | Atina Dukalığı | 254 | 36 | 2.2 | 0.142 | 5.5 | 0 | 0.0 | 0 | 0 | 0 | 5 | 6 | guvenli |
| naksa-dukaligi | Naxos (Nakşa) Dukalığı | 372 | 33 | 2.0 | 0.089 | 3.5 | 0 | 0.0 | 0 | 0 | 0 | 1 | 3 | guvenli |
| latin-imparatorlugu | Latin İstanbul İmparatorluğu | 57 | 30 | 1.8 | 0.526 | 20.6 | 0 | 0.0 | 0 | 0 | 0 | 6 | 6 | guvenli |
| trabzon-rum | Trabzon Rum İmparatorluğu | 257 | 25 | 1.5 | 0.097 | 3.8 | 0 | 0.0 | 0 | 0 | 0 | 6 | 2 | guvenli |
| iznik-imparatorlugu | İznik (Laskaris) İmparatorluğu | 57 | 20 | 1.2 | 0.351 | 13.7 | 0 | 0.0 | 0 | 0 | 0 | 4 | 3 | guvenli |
| epir-despotlugu | Epir (Yanya) Despotluğu — Tocco dö | 226 | 19 | 1.2 | 0.084 | 3.3 | 0 | 0.0 | 0 | 0 | 0 | 0 | 8 | guvenli |
| bohemya-moravya-protektorasi | Bohemya ve Moravya Protektorası | 6 | 13 | 0.8 | 2.167 | 84.6 | 0 | 0.0 | 0 | 0 | 0 | 0 | 1 | taninmayan |
| buyuk-moravya | Büyük Moravya | 74 | 13 | 0.8 | 0.176 | 6.9 | 0 | 0.0 | 0 | 0 | 0 | 2 | 4 | ikincil |
| mora-despotlugu | Mora Despotluğu | 111 | 10 | 0.6 | 0.09 | 3.5 | 0 | 0.0 | 0 | 0 | 0 | 1 | 3 | guvenli |
| ahaya-prinkepsligi | Ahaya (Mora) Prinkepsliği | 225 | 9 | 0.5 | 0.04 | 1.6 | 0 | 0.0 | 0 | 0 | 0 | 3 | 2 | guvenli |
| bizans-afrika-eksarhligi | Bizans Afrika Eksarhlığı | 107 | 9 | 0.5 | 0.084 | 3.3 | 0 | 0.0 | 0 | 0 | 0 | 1 | 0 | guvenli |
| kefalonya-palatin | Kefalonya-Zakintos Palatin Kontluğ | 285 | 9 | 0.5 | 0.032 | 1.2 | 0 | 0.0 | 0 | 0 | 0 | 0 | 2 | guvenli |
| ikinci-atina-birligi | İkinci Atina Birliği | 23 | 8 | 0.5 | 0.348 | 13.6 | 0 | 0.0 | 0 | 0 | 0 | 3 | 0 | guvenli |
| roma-cumhuriyeti-1798 | Roma Cumhuriyeti (Fransız himayesi | 1 | 8 | 0.5 | 8.0 | 312.4 | 0 | 0.0 | 0 | 0 | 0 | 1 | 1 | ikincil |
| roma-kralligi | Roma Krallığı | 244 | 8 | 0.5 | 0.033 | 1.3 | 0 | 0.0 | 0 | 0 | 0 | 0 | 6 | guvenli |
| selanik-kralligi | Latin Selânik Krallığı | 20 | 8 | 0.5 | 0.4 | 15.6 | 0 | 0.0 | 0 | 0 | 0 | 1 | 1 | guvenli |
| atina-demokrasisi | Atina (bagimsiz demokratik polis) | 170 | 7 | 0.4 | 0.041 | 1.6 | 0 | 0.0 | 0 | 0 | 0 | 3 | 0 | ikincil |
| epir | Epir (Molossia) Krallığı | 139 | 5 | 0.3 | 0.036 | 1.4 | 0 | 0.0 | 0 | 0 | 0 | 1 | 2 | ikincil |
| roma-cumhuriyeti-1849 | Roma Cumhuriyeti (Mazzini) | 1 | 5 | 0.3 | 5.0 | 195.3 | 0 | 0.0 | 0 | 0 | 0 | 2 | 0 | taninmayan |
| roma-komunu | Roma Komünü ve Senatosu | 12 | 5 | 0.3 | 0.417 | 16.3 | 0 | 0.0 | 0 | 0 | 0 | 0 | 0 | ikincil |
| selanik-imparatorlugu | Selânik İmparatorluğu (Komnenos Du | 21 | 5 | 0.3 | 0.238 | 9.3 | 0 | 0.0 | 0 | 0 | 0 | 2 | 0 | guvenli |
| bizans-katepanlik-italya | Bizans İtalya Katepanlığı | 96 | 4 | 0.2 | 0.042 | 1.6 | 0 | 0.0 | 0 | 0 | 0 | 0 | 0 | ikincil |
| moravya-markgraflik | Moravya Markgraflığı | 736 | 4 | 0.2 | 0.005 | 0.2 | 0 | 0.0 | 0 | 0 | 0 | 0 | 1 | guvenli |
| altava-mauro-roma | Altava (Mauro-Roma) Krallığı | 70 | 2 | 0.1 | 0.029 | 1.1 | 0 | 0.0 | 0 | 0 | 0 | 0 | 0 | guvenli |

### Hukumdar maddesi olup kisi karti olmayan devletler (ilk 25 / 1023)

- isvec (İsveç Krallığı): 16 hukumdar maddesi, 113 kronoloji
- tang (Tang Hanedanı): 16 hukumdar maddesi, 216 kronoloji
- iran (İran (Pehlevi Hanedanı → İran İslam Cumhuriyeti)): 15 hukumdar maddesi, 117 kronoloji
- polonya-erken (Polonya Krallığı (Birlik Öncesi)): 15 hukumdar maddesi, 87 kronoloji
- almanya (Almanya (Kutsal Roma 962-1806)): 15 hukumdar maddesi, 510 kronoloji
- selcuklu (Anadolu (Türkiye) Selçuklu Devleti): 14 hukumdar maddesi, 162 kronoloji
- artuklu (Artukoğulları (Artuklu Beyliği)): 14 hukumdar maddesi, 79 kronoloji
- abbasi (Abbâsî Hilâfeti): 13 hukumdar maddesi, 229 kronoloji
- endulus-emevi (Endülüs Emevîleri (Kurtuba Emirliği / Hilâfeti)): 13 hukumdar maddesi, 62 kronoloji
- granada (Gırnata (Nasrî) Emirliği): 12 hukumdar maddesi, 23 kronoloji
- angkor-kmer (Kmer (Angkor) İmparatorluğu): 12 hukumdar maddesi, 52 kronoloji
- rustemi (Rüstemîler): 12 hukumdar maddesi, 20 kronoloji
- midrari (Midrârîler (Sicilmâse)): 12 hukumdar maddesi, 33 kronoloji
- salzburg-prens-basepiskoposlugu (Salzburg Prens-Başpiskoposluğu): 12 hukumdar maddesi, 26 kronoloji
- karaman (Karamanoğulları): 11 hukumdar maddesi, 62 kronoloji
- serbedariler (Serbedârîler): 11 hukumdar maddesi, 34 kronoloji
- qing-hanedani (Qing Hanedanı (Mançu)): 11 hukumdar maddesi, 118 kronoloji
- dogu-francia (Doğu Francia (Alman Krallığı, Sakson öncesi dahil)): 11 hukumdar maddesi, 28 kronoloji
- karolenj-italya (İtalya Krallığı (Karolenj-Berengar dönemi)): 11 hukumdar maddesi, 24 kronoloji
- wessex (Wessex Krallığı): 11 hukumdar maddesi, 31 kronoloji
- ilhanli (İlhanlı Devleti): 10 hukumdar maddesi, 88 kronoloji
- kasim (Kasım Hanlığı (Kasimov)): 10 hukumdar maddesi, 17 kronoloji
- murabitlar (Murâbıtlar Devleti): 10 hukumdar maddesi, 53 kronoloji
- pala (Pâla Hanedanı (Bengal-Bihar)): 10 hukumdar maddesi, 16 kronoloji
- galicya-volhinya (Galiçya-Volhinya Knezliği (Rus Krallığı)): 10 hukumdar maddesi, 35 kronoloji

### Savas maddesi olup savas karti/kaydi olmayan devletler (kaba; ilk 25 / 1029)

- almanya (Almanya (Kutsal Roma 962-1806)): 128 savas maddesi
- tang (Tang Hanedanı): 37 savas maddesi
- buyuk-selcuklu (Büyük Selçuklu Devleti): 34 savas maddesi
- emevi (Emevî Hilâfeti (Benî Ümeyye)): 32 savas maddesi
- meiji-japonya (Meiji ve Sonrası Japonya İmparatorluğu): 31 savas maddesi
- abd (Amerika Birleşik Devletleri): 31 savas maddesi
- abbasi (Abbâsî Hilâfeti): 30 savas maddesi
- selcuklu (Anadolu (Türkiye) Selçuklu Devleti): 28 savas maddesi
- sasani (Sâsânî İmparatorluğu): 26 savas maddesi
- roma-imp (Roma İmparatorluğu (Prinkipat-Dominat, birleşik)): 26 savas maddesi
- fransa-cumhuriyet (Fransa (1792 Sonrası — Cumhuriyet/İmparatorluk/Restorasyon)): 23 savas maddesi
- mogol-imparatorlugu (Moğol İmparatorluğu (bölünmemiş)): 23 savas maddesi
- kirim (Kırım Hanlığı): 22 savas maddesi
- artuklu (Artukoğulları (Artuklu Beyliği)): 22 savas maddesi
- habesistan (Habeşistan İmparatorluğu): 21 savas maddesi
- gazneli (Gazneliler (Gazneli Devleti)): 20 savas maddesi
- iran (İran (Pehlevi Hanedanı → İran İslam Cumhuriyeti)): 19 savas maddesi
- ming-hanedani (Ming Hanedanı): 19 savas maddesi
- sovyet-rusya (Sovyet Rusya / SSCB): 18 savas maddesi
- northumbria (Northumbria Krallığı): 17 savas maddesi
- isvec (İsveç Krallığı): 16 savas maddesi
- kazan (Kazan Hanlığı): 16 savas maddesi
- hulefa-yi-rasidin (Hulefâ-yi Râşidîn Devri (Medine Hilâfeti)): 16 savas maddesi
- ilhanli (İlhanlı Devleti): 15 savas maddesi
- altinorda (Altın Orda (Deşt-i Kıpçak Hanlığı)): 14 savas maddesi

Osmanli 'ic' savas maddeleri SAVASLAR/savas_kunye'de +-20 gunde eslesmeyen ornekler:
- OLAYLAR_EK[10] 1334-01-01 Gemlik (Kios)'in fethi
- OLAYLAR_EK[15] 1388-01-01 Çandarlı Ali Paşa'nın Bulgaristan seferi: Şumnu ve Rusçuk'un alınışı
- OLAYLAR_EK[36] 1400-01-01 Timur Malatya'yı aldı, Karayülük Osman'a bıraktı — Timur çekilince Dulkadıroğulları geri aldı
- OLAYLAR_EK[50] 1481-09-10 Otranto'nun tahliyesi
- OLAYLAR_EK[52] 1501-08-17 Draç'ın fethi
- OLAYLAR_EK[64] 1663-04-13 Uyvar seferi başladı — Fâzıl Ahmed Paşa Edirne'den Avusturya üzerine yürüdü
- OLAYLAR_EK2[40] 1462-06-01 Eflak seferi: Kazıklı Voyvoda
- OLAYLAR_EK3[12] 1683-01-01 Viyana seferi kararı — Vasvár barışı yenilenmedi, hedef Yanıkkale'den Viyana'ya çevrildi
- OLAYLAR_EK3[33] 1695-02-11 II. Mustafa'nın sefere bizzat çıkma kararı
- OLAYLAR_EK4[0] 1801-03-08 Kavalalı Mehmed Ali Mısır'a çıktı

Devlete atanamayan KRONOLOJI_* dizileri (maddeler): {'KRONOLOJI_COK_RUSYA': 70, 'KRONOLOJI_ORTA_ASYA': 69, 'KRONOLOJI_COK_ISPANYA': 64, 'KRONOLOJI_BALKAN': 49, 'KRONOLOJI_IRAN_ARDILLARI': 47, 'KRONOLOJI_HINDISTAN': 30, 'KRONOLOJI_DOGU_AFRIKA': 28, 'KRONOLOJI_ANADOLU': 27, 'KRONOLOJI_COK_GUNEY_AMERIKA': 22, 'KRONOLOJI_GUNEY_ASYA': 20, 'KRONOLOJI_SIRBISTAN': 19, 'KRONOLOJI_KUZEYAFRIKA': 18, 'KRONOLOJI_COK_ROMANYA': 17, 'KRONOLOJI_ARABISTAN': 17, 'KRONOLOJI_ITALYA_SEHIR': 15, 'KRONOLOJI_COK_PORTEKIZ': 12, 'KRONOLOJI_COK_ARNAVUT': 12, 'KRONOLOJI_OZBEK': 12, 'KRONOLOJI_CIN': 11, 'KRONOLOJI_COK_LEHISTAN': 9}

Devlet sayilari: {'kunye': 2315, 'kronolojisi_olan': 2288, 'kisi_karti_olan': 102, 'savas_karti_olan': 43}

## 4. C) Kirik ic basvuru

- **ekokuma.olay->kronoloji.t**: 30 — ornek: ["hukum-alani-mesafe -> '1529-09'", "antlasma10-bromsebro-1645 -> '1645-08-13|Brömsebro'", "antlasma10-roskilde-1658 -> '1658-02-26|Roskilde'", "sebep-sonuc-edirne-1829 -> '1821-03-25'", "antlasma-sevr-1920 -> '1920-04|Sevr'"]
- **gorsel_madde.olay->kronoloji.t**: 2 — ornek: ["1538-09-28-preveze-deniz-zaferi -> '1538-09'", "1529-09-27-viyana-kusatmasi-beham -> '1529-09'"]
- **MUKERRER padisahlar.id**: 3 — ornek: ['murad2 x2', 'mehmed2 x2', 'mustafa1 x2']
- **MUKERRER ekokuma.id**: 1 — ornek: ['kimdir-kuyucu-murad-pasa x2']

Olay basvurulari: {'ekokuma:toplam': 2006, 'ekokuma:tarihte_kronoloji_maddesi_yok': 30, 'gorsel_madde:toplam': 52, 'gorsel_madde:tarihte_kronoloji_maddesi_yok': 2}

Gorsel yolu: ```{"yerel": 52, "yerel_var": 52, "url_uzak(ag_denetlenmedi)": 11, "ornek": {}, "assets_gorseller_dosya": 48, "assets_gorseller_yetim(hicbir_kayit_kullanmiyor)": 0, "yetim_ornek": [], "assets_portreler_dosya": 38}```

Padisah portresi: {"portresi_diskte_olmayan_padisah": ["fetret", "hilafet"], "padisah_sayisi": 41, "portre_dosyasi": 38}

## 5. Olculemeyen / emin olmadigim

- ALAN ADI TAHMINLERI: devlet-kronoloji eslemesi icin KRONOLOJI_<ID> dizi adi -> kunye id kurali (app.js derinKronolojiBindir ile ayni), madde `devlet`/`taraflar` alanlari ve kunye kronoloji[] kullanildi; KRONOLOJI_SINIR_/COK_ dizilerinin maddeleri yalniz `devlet`/`taraflar` alani varsa atandi (yoksa 'atanamayan' listesinde). Devlet basina kronoloji sayilari bu yuzden ALT SINIRDIR.
- Osmanli devleti devletler.js'te kunye olarak YOK; Osmanli = OLAYLAR* dizilerinden kapsam:'ic' maddeleri (dis maddeler dahil degil). Yasam suresi 1281-1923 varsayildi (kunyede f/t olmadigi icin); yil basina normalizasyon bu varsayima bagli.
- Osmanli kisi karti = padisahlar.js + kisiler.js'te `devlet` alani olmayan ve tur'u 'yabanci-*' olmayan kayitlar (tahmin; kisiler.js'te acik Osmanli alani yok).
- Ek okuma ve gorsel kayitlarinda devlet alani yok: ek okuma devlet basina ATANAMADI (yalniz Osmanli toplami verildi); gorsel yalniz kisi_id uzerinden devlete baglandi (5 kayit ancak).
- Savas karti eslemesi kaba: SAVASLAR'da id yok; Osmanli savas maddesi ile +-20 gun tarih yakinligina bakildi (ad eslemesi yok); `tur==savas` / k==savas / etiket savas maddeleri savas sayildi.
- Kaynak damgasi arac/kaynak_guven.py tablosuna (data/kaynak_guven.js) dayanir; tablo kapsamayan kaynaklar 'taninmayan' cikar, yani guvensiz sayisi ALT sinirdir. 'Yalniz Vikipedi' = tum parcalar VIKIPEDI koduna uyan kayit.
- Beyan (ic_not) tespiti: herhangi bir ic_not* anahtari ya da kesinlik/aralik/kaynak_turu; beyan icerigi okunmadi. gun metni '1 Ocak' yazan -01-01 maddeler gercek gun sayildi.
- Gorsel uzak URL'ler (http) agsiz denetimde dogrulanmadi; yalniz yerel yollar diskte sinandi. Gorsel lisans degerlerinin gecerliligi (ornek PD-old dogru mu) olculmedi.
- Uzun metin alanlari (d, metin, not) node yuklemede kesildi/atlandi; metin icinden savas/kisi adi taramasi YAPILMADI.
- ekokuma olay referanslari yalniz TARIH var mi diye sinandi (etiket/ad eslemesi yok); bag_ekokuma kontrolu tum kayitlarin id kumesine karsi yapildi.
