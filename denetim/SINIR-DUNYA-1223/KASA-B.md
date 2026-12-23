# KASA-B: CShapes 2.0 x atlas, YENI harita (kosu 1222) — Avrupa + SSCB/Rusya + Balkanlar

Taban: origin/main e944cd257. Govde damgasi: kosu 1222 (`devletler_harita.js` + `donemler.js`, coz-c).
Veri DEGISMEDI. Arac: `KASA-B.py` (her olayda gun-31, gun-1, gun+1, gun+31 ve atlas madde gunu; degisen
alanda izgara noktasi sahibi + `SINIR-MODERN-1223/olc.py` yontemiyle 5 km hat uyumu). Satirlar: `KASA-B.tsv`.
**Farklar ADAY'dir; yama icin kaynak gerekir (C asamasi). Bu turda hicbir kaynak okunmadi.**

## Sayilar (139 satir; ulke basina bir satir, iki tarafli olay iki kez sayilir)

| sinif | oncelik (KIRILMA-YOK 40 + GUN-FARK 8) | kalan 91 | toplam |
|---|---|---|---|
| UYUMLU | 1 | 37 | 38 |
| TASARIM | 33 | 35 | 68 |
| VERI | 5 | 8 | 13 |
| ARAC | 8 | 4 | 12 |
| KISMI-SINIR (ek sinif) | 0 | 4 | 4 |
| PETEK-TASMA | 1 | 2 | 3 |
| OLCULEMEDI | 0 | 1 | 1 |
| BAYAT / ADA-HATSIZ | 0 | 0 | 0 |

- Govde degisimi (olay gunu +-30, degisen alanin >= %20'si): oncelik 48 satirda **0**, kalan 91'de 69.
- Hat uyumu (gun+1): UYUMLU 13 · KISMI 38 · UYUMSUZ 78 · HAT-YOK 10. 5 km esigi CShapes poligonu
  (0.01 derece sadelestirilmis) ile petek siniri icin siki; hukumler alan payina dayanir, hat bilgidir.
- TASARIM cogunlugu gun konvansiyonu (atlas fiili/ilan gunu, CShapes hukuki gun). Gun farki yalniz
  ornek gunlerde arandi (madde gunleri, -365, -180, +100, +280, +370, +730); satirlar elle okunmadi
  (ELLE notlu olanlar haric). `gerekce` sutunu hangi kuralla siniflandigini soyler.

## VERI satirlari (13) ve yama onerisi (C asamasi, veriye yazilmadi)

| # | satir (cs_olay) | alan km2 | olcum | oneri |
|---|---|---|---|---|
| 1 | 705-1991-12-26 Kazakistan | 2.630.710 | alanin %26'si boyasiz | Betpak-Dala vb. ic collere nokta, ya da motor: tek devletle cevrili bosluk boyanir (CLAUDE.md col kurali 3; kosu kurali) |
| 2 | 365-1991-09-01 Rusya/Ozbek-Kirgiz | 590.524 | %38 boyasiz | ayni delik kumesi (1-4 tek is) |
| 3 | 704-1991-09-01 Ozbekistan | 405.127 | %31 boyasiz | ayni |
| 4 | 703-1991-09-01 Kirgizistan | 173.469 | %53 boyasiz (9 yerlesim) | Tanri Daglari ic kesimi: nokta ya da motor menzili |
| 5 | 365-1914-04-17 Rusya/Tuva | 147.465 | %100 boyasiz; tek nokta Kizil, zinciri 14.08.1921'de basliyor | Kizil'a 1921 oncesi `s:` donemi (Qing; 1914'ten Rus himayesi) + Tuva'da ek nokta; kaynak gerekir |
| 6 | 702-1991-09-06 Tacikistan | 116.916 | %18 boyasiz; atlas gunu 09.09 (tasarim) | delik kumesi |
| 7 | 315-1938-09-30 Cekoslovakya (Sudet) | 11.642 | alanin %23'u Alman | Zatec (Saaz) `cekoslovakya` 16.03.1939'a kadar: 10.1938 `almanya` olmali mi, kaynakla sina; Karlovy Vary/Cheb/Liberec hattinda nokta kontrolu |
| 8 | 255-1938-09-30 Almanya (ayni olay) | 12.212 | %25 | 7 ile tek is |
| 9 | 355-1918-05-07 Bulgaristan (Guney Dobruca) | 4.183 | 22 yerlesim, hicbiri Bulgar degil | 1916-18 Bulgar isgali `isg:` + Bukres 1918 (onaylanmadi; `d:` degistirme degil); kaynak gerekir |
| 10 | 360-1918-05-07 Romanya (ayni olay) | 4.150 | ayni | 9 ile tek is |
| 11 | 395-1918-12-01 Izlanda | (statu) | %22 boyasiz ic bolge | tek devletli ada: motor kapsami (col kurali 3 benzeri) |
| 12 | 395-1942-04-22 Izlanda | (statu) | ayni | 11 ile tek is |
| 13 | 395-1944-06-17 Izlanda | (statu) | ayni | 11 ile tek is |

13 satir = **5 ayri is**: (a) modern col/dag delikleri (Orta Asya), (b) Tuva 1921 oncesi, (c) Sudet 1938,
(d) Guney Dobruca 1916-18, (e) Izlanda ic deligi. 15'e tamamlanacak baska VERI satiri yok.

PETEK-TASMA (3): 220-1919-06-28 Alsace-Lorraine (yerlesimler dogru, govdenin %24'u Alman); 365/375-1940-03-12
Karelya (Viipuri, Terijoki dogru; alanin %30'u hala Fin govdesinde: Sortavala/Kakisalmi yonunde nokta kontrolu).

## ARAC (12)
KIRILMA-YOK oncelik satirlarinin 8'i: harita iki gunde de beklenen sahipte; `KASA-cshapes.py`nin kirilma
olcutu ayni aday kumesi icindeki degisimde ya da statu satirinda yanlis alarm veriyor. Kalan 4: baskent
satirlari ve 1918-11-03 Avusturya/Avusturya-Macaristan eslemesi.

## Kunduz ve Bagram (main, **yama girmeden**; origin/kunduz-bagram-kasa-1223 50433729b henuz main'de degil)

Main'de iki nokta da `__BOSLUK__` 1281-2000 ve `bit:1281` (sahne disi). 8 ornek gunde govde olcumu:

| gun | Kunduz noktasi | Bagram noktasi |
|---|---|---|
| 1505-06, 1515-06, 1525-01 | `buhara` (25 km cevrenin %45'i boyasiz) | **DELIK** (25 km cevre %100 boyasiz) |
| 1550-06, 1583-06 | `buhara` (ayni) | `babur-imparatorlugu` (Kabil 53 km) |
| 1820-06 | `buhara` | `afganistan` |
| 1840-06 | `buhara` | `ingiltere` |
| 1858-06 | `buhara` | `afganistan` |

- 1511-1584 dilimi: Kunduz'da delik yok, petek Buhara'ya emiliyor (en yakin sahipli: Termez 153, Kulab 156,
  Belh 176 km); Bagram 1525 ve oncesinde delik, 1550'den sonra Babur'e (Kabil) emiliyor.
- 1819-1859 dilimi: Kunduz `buhara`, Bagram Kabil'in sahibiyle boyaniyor (delik yok).
- 1525-1550 arasindaki gecis gunu olculmedi (Babur Kabil donemi ornek gunlerle sinandi).

## Olculemeyen / sinirlar
- 640-1918-10-30 (Yemen): beklenen devlet eslenemedi.
- CShapes 10.000 km2 alti degisimleri kodlamaz; 1886 oncesi yok.
- Adalar icin ayri hatsiz/paylasilan taramasi yapilmadi (CShapes satirlarinda boyle bir durum cikmadi).
- Osmanli olay-harita olcumu: `../OLAY-HARITA-UYUM-2212/g1-yeni-harita-1223.{tsv,md}`.
