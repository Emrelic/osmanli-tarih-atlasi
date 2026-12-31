# Beş bayrak birlikte, dünya ölçeğinde (31.12.2026)

**Yöntem:** motorun bütün aşamaları (petek, gövde, dolgu) iki kez koştu: bayraklar kapalı ve beşi birden açık. Günler: 1228, 1453, 1657, 1850, 1900, 1914, 1930, 2000. Ayrı klasör, boş önbellek. Araçlar: `ARAC-BAYRAK-DUNYA-3112.py`, `ARAC-BAYRAK-DUNYA-RAPOR-3112.py`. Tam liste: `BAYRAK-DUNYA-3112.json`.

**Sınır:** sınama ağacı `3ea417207`dir; sonraki veri düzeltmeleri (`30cbfb126`) içinde yok. Bayraklar birlikte açıldığı için etkiler bayrak başına ayrılamaz; ayrılanlar motorun kendi etiketleridir (`kapali-bosluk`, `kirinti`, devir listesi).

## Öneri

| Bayrak | Öneri | Dayanak |
|---|---|---|
| MOTOR_MERKEZ_AYNI_SAHIP | AÇ | 8 günde sahibini kaybeden yerleşim 0 |
| MOTOR_BIT_DEVIR | AÇ | 1299 devir; en büyük 20'sinde yanlış alıcı görülmedi (Chaco 1850 tartışmalı) |
| MOTOR_DOLGU_YAY | AÇ | bu bayrağa bağlanan hata görülmedi |
| MOTOR_DOLGU_KBK | KAPAT | Çukotka'nın doğusu (~93.000 km²) 1900, 1914, 1930 ve 2000'de ABD rengine boyanıyor |
| MOTOR_KIRINTI | KAPAT | gerçek eksklav Pontecorvo (Papalık, 1850) siliniyor; sınır hattının doğru yanındaki parçalar da komşuya gidiyor |

- **KBK'nin sebebi:** kara 180° boylamında kesik; doğu Çukotka ayrı ada sayılıyor ve tek komşusu, Bering Boğazı'nı aşan ABD dolgusu. O küçük ABD dolgusu bayrak kapalıyken de var (eski kusur), bayrak onu bütün adaya yayıyor. **Denenmemiş çözüm:** `arac/dolgu.py` `KBK_ISTISNA_ADA`ya `"Çukotka doğusu": (-175.0, 66.5)`. Öteki kapalı boşlukların sahiplerine göz atıldı, başka yanlış görülmedi (kaynakla sınanmadı).
- **KIRINTI'nın sebebi:** kural yalnız "içinde yerleşim yok, 500 km²'den küçük, kopuk" diye bakıyor; parçanın antlaşma hattıyla mı kesildiğini bilmiyor. Örnekler (genel sınır bilgisiyle, hat dosyasıyla ölçülmedi): Alman Güneybatı Afrikası 1914 (21,64° G, 20,1-20,3° D), Alman Doğu Afrikası 1914 (1,18° G, 34,2° D), Alman Yeni Ginesi 1914 (7,89° G, 147,6° D). **Denenmemiş çözüm:** belgeli hatta değen parçayı ve bir istisna listesini (Pontecorvo) kural dışı bırakmak.

## Günlere göre (km², kapalı → açık)

| Gün | Gövde | Dolgu | Kapalı boşluk | Kaybolan yerleşim |
|---|---|---|---|---|
| 1228 | 11,337,711 → 11,792,185 | 2,776,597 → 3,105,734 | 0 | 0 |
| 1453 | 51,346,396 → 51,879,251 | 6,835,231 → 6,764,617 | 0 | 0 |
| 1657 | 64,935,053 → 65,444,970 | 11,019,554 → 10,904,100 | 0 | 0 |
| 1850 | 86,316,586 → 86,703,320 | 14,581,641 → 14,405,859 | 0 | 0 |
| 1900 | 104,602,184 → 104,965,274 | 12,951,482 → 15,221,957 | 2,626,327 | 0 |
| 1914 | 107,789,899 → 108,183,284 | 12,249,160 → 14,731,587 | 2,695,835 | 0 |
| 1930 | 109,118,763 → 109,572,740 | 11,570,858 → 14,453,655 | 2,874,582 | 0 |
| 2000 | 114,615,866 → 114,908,311 | 14,334,395 → 15,068,022 | 997,095 | 0 |

## BIT_DEVIR: en büyük 20 devir (petek, km²)

| # | Yer | km² | Yıl: alıcı |
|---|---|---|---|
| 1 | Şakambhari (Sāmbhar), Khajuraho, Vidisha (8 nokta) | 195,735 | 2000: hindistan-cumhuriyeti |
| 2 | Mayapán, Caracol, Yaxchilán (19 nokta) | 193,020 | 1453: maya-sehir-devletleri |
| 3 | Awdaghust (Aoudaghost), Kumbî Sâlih (Gāne) | 90,351 | 1914: fransa-cumhuriyet · 1930: fransa-cumhuriyet |
| 4 | Concepción del Bermejo | 66,772 | 1850: arjantin-cumhuriyeti · 1900: arjantin-cumhuriyeti · 1914: arjantin-cumhuriyeti · 1930: arjantin-cumhuriyeti · 2000: arjantin-cumhuriyeti |
| 5 | Peiligang yerleşimi (Xinzheng), Jiahu, Taosi (4 nokta) | 62,492 | 1453: ming-hanedani · 1657: qing-hanedani · 1850: qing-hanedani · 1900: qing-hanedani · 1914: cin-cumhuriyeti · 1930: cin-cumhuriyeti · 2000: cin-halk-cumhuriyeti |
| 6 | Eski Basra (Zübeyr), Girsu (Tell Telloh), Bad-tibira (Tell al-Madinah) (29 nokta) | 60,441 | 1657: OSMANLI · 1850: OSMANLI · 1900: OSMANLI · 1914: OSMANLI · 1930: irak-kralligi · 2000: irak-kralligi |
| 7 | Girsu (Tell Telloh), Bad-tibira (Tell al-Madinah), Zabalam (Tell Ibzeikh) (28 nokta) | 57,375 | 1453: karakoyunlu |
| 8 | Gobero | 51,126 | 1914: fransa-cumhuriyet · 1930: fransa-cumhuriyet · 2000: nijer |
| 9 | Tula (Tollan), Cacaxtla, Teotihuacan (4 nokta) | 48,867 | 1657: yeni-ispanya · 1850: meksika · 1900: meksika · 1914: meksika · 1930: meksika · 2000: meksika |
| 10 | Harappa | 47,409 | 1657: babur-imparatorlugu |
| 11 | Olon Süme | 45,776 | 1657: qing-hanedani · 1850: qing-hanedani · 1900: qing-hanedani |
| 12 | San Lorenzo Tenochtitlán, La Venta | 42,558 | 1657: yeni-ispanya · 1850: meksika · 1900: meksika · 1914: meksika · 1930: meksika · 2000: meksika |
| 13 | Cahokia | 39,832 | 1453: sauk · 1657: sauk · 1850: abd · 1900: abd · 1914: abd · 1930: abd · 2000: abd |
| 14 | Longcheng (Chaoyang) | 38,627 | 1453: ming-hanedani · 1657: qing-hanedani · 1850: qing-hanedani · 1900: qing-hanedani · 1914: cin-cumhuriyeti · 1930: cin-cumhuriyeti · 2000: cin-halk-cumhuriyeti |
| 15 | Anşan, Fars, Îc (5 nokta) | 38,567 | 1453: karakoyunlu · 1657: safevi · 1850: kacar · 1900: kacar · 1914: kacar · 1930: iran · 2000: iran |
| 16 | Uclés, Numantia (Soria), İspanya | 37,109 | 1657: ispanya · 1850: ispanya · 1900: ispanya · 1914: ispanya · 1930: ispanya · 2000: ispanya |
| 17 | Anuradhapura, Polonnaruwa | 37,031 | 1453: seylan-sinhala · 1850: ingiliz-seylan · 1900: ingiliz-seylan · 1914: ingiliz-seylan · 1930: ingiliz-seylan · 2000: sri-lanka |
| 18 | Japonya, Bando (Ishii/Iwai bolgesi) | 35,336 | 1453: muromachi · 1657: edo-bakufu · 1850: edo-bakufu · 1900: meiji-japonya · 1914: meiji-japonya · 1930: meiji-japonya · 2000: meiji-japonya |
| 19 | Ishanapura (Sambor Prei Kuk), Kamboçya, Wat Phu (Vat Phou) (4 nokta) | 34,745 | 1453: kamboc-kralligi · 1657: kamboc-kralligi · 1914: kamboc-kralligi · 1930: kamboc-kralligi · 2000: kamboc-kralligi |
| 20 | Pueblo Bonito | 34,566 | 1900: abd · 1914: abd · 1930: abd · 2000: abd |

## KIRINTI: silinen parçalar

Toplam 2608 parça (sekiz günün toplamı), 85,319 km²; 661 parçayı kimse almıyor. En büyük 40:

| Yıl | Silinen | Alan | km² | Enlem, boylam | En yakın yer |
|---|---|---|---|---|---|
| 1930 | sili-cumhuriyeti | arjantin-cumhuriyeti (kirinti) | 494 | -42.697, -72.275 | Esquel |
| 1914 | ingiltere | ingiliz-guney-rodezya (enklav-bag) | 489 | -15.805, 30.318 | Zumbo |
| 1914 | alman-dogu-afrikasi | ingiltere (kirinti) | 488 | -1.184, 34.212 | Kisumu |
| 2000 | tanzanya | tanzanya (hat-dayama) | 488 | -1.184, 34.212 | Kisumu |
| 1453 | malay-sultanliklari | pagaruyung (bosluk) | 487 | -2.149, 101.962 | Indrapura |
| 1850 | dogu-sumatra-sultanliklari | hollanda-dogu-hint (bosluk) | 487 | -2.147, 101.962 | Indrapura |
| 1657 | dogu-sumatra-sultanliklari | pagaruyung (bosluk) | 487 | -2.147, 101.962 | Indrapura |
| 1930 | brezilya-cumhuriyeti | brezilya-cumhuriyeti (bosluk) | 476 | -6.001, -73.096 | Santa María de Ucayali |
| 2000 | brezilya-cumhuriyeti | brezilya-cumhuriyeti (bosluk) | 476 | -6.001, -73.096 | Santa María de Ucayali |
| 1914 | liberya | fransa-cumhuriyet (hat-dayama) | 474 | 8.399, -9.896 | Gueckedou |
| 1930 | liberya | fransa-cumhuriyet (hat-dayama) | 474 | 8.399, -9.896 | Gueckedou |
| 1930 | suriye-lubnan-mandasi | irak-kralligi (bosluk) | 468 | 33.617, 41.202 | Bağuz (Baghuz Fawqani) |
| 1914 | almanya | avustralya (kirinti) | 465 | -7.889, 147.644 | Kokoda |
| 2000 | gabon | kamerun (bosluk) | 452 | 2.258, 11.581 | Yaunde |
| 1930 | brezilya-cumhuriyeti | bolivya-cumhuriyeti (bosluk) | 447 | -18.442, -58.934 | Ladário |
| 2000 | bhutan | bhutan (hat-dayama) | 444 | 26.862, 91.686 | Gauhâtî (Guwahati) |
| 1930 | fransa-cumhuriyet | belcika-kongo (bosluk) | 441 | 4.553, 27.167 | Obo |
| 2000 | orta-afrika-cumhuriyeti | kongo-kinsasa (bosluk) | 441 | 4.553, 27.167 | Obo |
| 1930 | sili-cumhuriyeti | arjantin-cumhuriyeti (bosluk) | 433 | -46.028, -71.796 | Beyan G46.5 B71.5 |
| 1914 | fransiz-ekvator-afrikasi | fransa-cumhuriyet (bosluk) | 432 | -0.41, 17.671 | Mbandaka |
| 2000 | nepal | nepal (hat-dayama) | 427 | 29.18, 84.033 | Zhadong |
| 1900 | portekiz-angola | kongo-serbest-devleti (kirinti) | 426 | -5.985, 13.515 | Matadi |
| 1900 | fransa-cumhuriyet | fransa-cumhuriyet (hat-dayama) | 425 | 2.254, 11.602 | Yaunde |
| 2000 | iran | pakistan (bosluk) | 418 | 27.946, 63.639 | Jalq |
| 1930 | brezilya-cumhuriyeti | bolivya-cumhuriyeti (kirinti) | 416 | -12.425, -65.12 | Forte Príncipe da Beira |
| 2000 | brezilya-cumhuriyeti | bolivya-cumhuriyeti (hat-dayama) | 416 | -12.425, -65.12 | Forte Príncipe da Beira |
| 2000 | nijer | nijer (hat-dayama) | 406 | 22.866, 14.781 | Tajarhi |
| 1914 | rusya | ingiliz-hindistani (bosluk) | 396 | 36.534, 72.052 | İşkâşim (Pamir) |
| 1930 | sovyet-rusya | ingiliz-hindistani (bosluk) | 396 | 36.534, 72.052 | İşkâşim (Pamir) |
| 2000 | tacikistan | pakistan (bosluk) | 396 | 36.534, 72.052 | İşkâşim (Pamir) |
| 1930 | ingiltere | ingiliz-uganda-himayesi (kirinti) | 395 | 1.138, 30.365 | Bunia |
| 1930 | finlandiya | isvec (paylasim) | 395 | 68.706, 24.188 | Kautokeino |
| 2000 | burundi-cumhuriyeti | tanzanya (bosluk) | 388 | -2.578, 30.826 | Kigali |
| 1657 | toskana | papalik (kirinti) | 381 | 43.647, 12.11 | Novafeltria |
| 1930 | abd | abd (enklav-bag) | 379 | 33.202, -115.545 | Mexicali |
| 2000 | abd | abd (enklav-bag) | 379 | 33.202, -115.545 | Mexicali |
| 1850 | habsburg | avusturya (bosluk) | 373 | 46.045, 9.228 | Lugano |
| 2000 | cad | kamerun (hat-dayama) | 368 | 12.209, 14.714 | Kuseri (Kousséri) |
| 1930 | abd | abd (enklav-bag) | 368 | 33.295, -115.603 | Mexicali |
| 2000 | abd | abd (enklav-bag) | 368 | 33.295, -115.603 | Mexicali |

### Gerçek eksklavlar

Kapalı/açık karşılaştırmasında (nokta bazında) değişen iki yer: **Pontecorvo 1850** (Papalık siliniyor, gerçek kayıp) ve **Campione 1850** (`habsburg` parçası `avusturya`ya geçiyor; parça Campione'den çok büyük, eksklavın kendisi değil). Sınanan öteki noktalar değişmedi: Ceuta, Melilla, Cebelitarık, Dubrovnik, Büsingen, Kaliningrad, Kabinda, Nahçıvan, San Marino, Monako, Vatikan, Llívia, Baarle-Hertog, Jungholz, Benevento, Avignon, Orange, Orbetello, Piombino, Neuchâtel, Hechingen, Birkenfeld, Calais, Gvadar, Oecusse, Pondişeri, Karikal, Mahé, Yanaon, Çandernagor, Goa, Daman, Diu, Walvis Körfezi, Río Muni, Makao, Hong Kong, Port Arthur, Weihaiwei, Tanca, Ifni, Adakale, Zadar, Kotor, Split, Neum, Musandam, Madha, Temburong, Danzig, Batı Berlin, Fergana Soh, Voruh, Şahimerdan, Karaki (Tığnas), Kuçhişar (Dahagram), Osogovo, Lefkoşa Dhekelia, Akrotiri, St. Pierre. Değişmemek, atlasta doğru gösterildikleri anlamına gelmez.

Eksklav yakınında silinen, 1 km² ve üstü parçalar:

| Yıl | Silinen | Alan | km² | Enlem, boylam | En yakın yer |
|---|---|---|---|---|---|
| 1930 | sili-cumhuriyeti | arjantin-cumhuriyeti (kirinti) | 494 | -42.697, -72.275 | Esquel |
| 1914 | ingiltere | ingiliz-guney-rodezya (enklav-bag) | 489 | -15.805, 30.318 | Zumbo |
| 1914 | alman-dogu-afrikasi | ingiltere (kirinti) | 488 | -1.184, 34.212 | Kisumu |
| 2000 | tanzanya | tanzanya (hat-dayama) | 488 | -1.184, 34.212 | Kisumu |
| 1453 | malay-sultanliklari | pagaruyung (bosluk) | 487 | -2.149, 101.962 | Indrapura |
| 1850 | dogu-sumatra-sultanliklari | hollanda-dogu-hint (bosluk) | 487 | -2.147, 101.962 | Indrapura |
| 1657 | dogu-sumatra-sultanliklari | pagaruyung (bosluk) | 487 | -2.147, 101.962 | Indrapura |
| 1930 | brezilya-cumhuriyeti | brezilya-cumhuriyeti (bosluk) | 476 | -6.001, -73.096 | Santa María de Ucayali |
| 2000 | brezilya-cumhuriyeti | brezilya-cumhuriyeti (bosluk) | 476 | -6.001, -73.096 | Santa María de Ucayali |
| 1914 | liberya | fransa-cumhuriyet (hat-dayama) | 474 | 8.399, -9.896 | Gueckedou |
| 1930 | liberya | fransa-cumhuriyet (hat-dayama) | 474 | 8.399, -9.896 | Gueckedou |
| 1930 | suriye-lubnan-mandasi | irak-kralligi (bosluk) | 468 | 33.617, 41.202 | Bağuz (Baghuz Fawqani) |
| 1914 | almanya | avustralya (kirinti) | 465 | -7.889, 147.644 | Kokoda |
| 2000 | gabon | kamerun (bosluk) | 452 | 2.258, 11.581 | Yaunde |
| 1930 | brezilya-cumhuriyeti | bolivya-cumhuriyeti (bosluk) | 447 | -18.442, -58.934 | Ladário |
| 2000 | bhutan | bhutan (hat-dayama) | 444 | 26.862, 91.686 | Gauhâtî (Guwahati) |
| 1930 | fransa-cumhuriyet | belcika-kongo (bosluk) | 441 | 4.553, 27.167 | Obo |
| 2000 | orta-afrika-cumhuriyeti | kongo-kinsasa (bosluk) | 441 | 4.553, 27.167 | Obo |
| 1930 | sili-cumhuriyeti | arjantin-cumhuriyeti (bosluk) | 433 | -46.028, -71.796 | Beyan G46.5 B71.5 |
| 1914 | fransiz-ekvator-afrikasi | fransa-cumhuriyet (bosluk) | 432 | -0.41, 17.671 | Mbandaka |
| 2000 | nepal | nepal (hat-dayama) | 427 | 29.18, 84.033 | Zhadong |
| 1900 | portekiz-angola | kongo-serbest-devleti (kirinti) | 426 | -5.985, 13.515 | Matadi |
| 1900 | fransa-cumhuriyet | fransa-cumhuriyet (hat-dayama) | 425 | 2.254, 11.602 | Yaunde |
| 2000 | iran | pakistan (bosluk) | 418 | 27.946, 63.639 | Jalq |
| 1930 | brezilya-cumhuriyeti | bolivya-cumhuriyeti (kirinti) | 416 | -12.425, -65.12 | Forte Príncipe da Beira |
| 2000 | brezilya-cumhuriyeti | bolivya-cumhuriyeti (hat-dayama) | 416 | -12.425, -65.12 | Forte Príncipe da Beira |
| 2000 | nijer | nijer (hat-dayama) | 406 | 22.866, 14.781 | Tajarhi |
| 1914 | rusya | ingiliz-hindistani (bosluk) | 396 | 36.534, 72.052 | İşkâşim (Pamir) |
| 1930 | sovyet-rusya | ingiliz-hindistani (bosluk) | 396 | 36.534, 72.052 | İşkâşim (Pamir) |
| 2000 | tacikistan | pakistan (bosluk) | 396 | 36.534, 72.052 | İşkâşim (Pamir) |
| 1930 | ingiltere | ingiliz-uganda-himayesi (kirinti) | 395 | 1.138, 30.365 | Bunia |
| 1930 | finlandiya | isvec (paylasim) | 395 | 68.706, 24.188 | Kautokeino |
| 2000 | burundi-cumhuriyeti | tanzanya (bosluk) | 388 | -2.578, 30.826 | Kigali |
| 1657 | toskana | papalik (kirinti) | 381 | 43.647, 12.11 | Novafeltria |
| 1930 | abd | abd (enklav-bag) | 379 | 33.202, -115.545 | Mexicali |
| 2000 | abd | abd (enklav-bag) | 379 | 33.202, -115.545 | Mexicali |
| 1850 | habsburg | avusturya (bosluk) | 373 | 46.045, 9.228 | Lugano |
| 2000 | cad | kamerun (hat-dayama) | 368 | 12.209, 14.714 | Kuseri (Kousséri) |
| 1930 | abd | abd (enklav-bag) | 368 | 33.295, -115.603 | Mexicali |
| 2000 | abd | abd (enklav-bag) | 368 | 33.295, -115.603 | Mexicali |
| 1930 | arjantin-cumhuriyeti | arjantin-cumhuriyeti (hat-dayama) | 363 | -32.157, -70.248 | San Felipe (Aconcagua) |
| 2000 | arjantin-cumhuriyeti | arjantin-cumhuriyeti (hat-dayama) | 363 | -32.157, -70.248 | San Felipe (Aconcagua) |
| 1930 | peru-cumhuriyeti | brezilya-cumhuriyeti (bosluk) | 363 | -9.547, -70.646 | Tarauacá (Seabra) |
| 2000 | peru-cumhuriyeti | brezilya-cumhuriyeti (bosluk) | 363 | -9.547, -70.646 | Tarauacá (Seabra) |
| 1930 | sili-cumhuriyeti | arjantin-cumhuriyeti (hat-dayama) | 361 | -45.629, -71.908 | Beyan G45.45 B71.35 |
| 1900 | bati-col-aborijin | bati-avustralya (paylasim) | 350 | -29.657, 123.726 | Laverton |
| 2000 | kazakistan | kirgizistan (bosluk) | 349 | 42.151, 79.649 | Kegen |
| 1914 | arjantin-cumhuriyeti | sili-cumhuriyeti (kirinti) | 346 | -23.565, -67.625 | San Pedro de Atacama |
| 1930 | arjantin-cumhuriyeti | sili-cumhuriyeti (bosluk) | 346 | -23.565, -67.625 | San Pedro de Atacama |
| 2000 | arjantin-cumhuriyeti | sili-cumhuriyeti (bosluk) | 346 | -23.565, -67.625 | San Pedro de Atacama |
| 1930 | liberya | fransa-cumhuriyet (kirinti) | 344 | 8.389, -10.232 | Gueckedou |
| 1900 | bati-col-aborijin | bati-avustralya (kirinti) | 315 | -29.844, 123.553 | Laverton |
| 2000 | transdinyester | ukrayna (kirinti) | 308 | 48.339, 28.521 | Soroka (Soroca) |
| 1900 | portekiz-angola | ovimbundu (bosluk) | 306 | -11.205, 22.639 | Kazombo |
| 2000 | cin-halk-cumhuriyeti | cin-halk-cumhuriyeti (hat-dayama) | 306 | 44.909, 79.977 | Kopal (Kapal) |
| 1914 | afganistan | rusya (kirinti) | 305 | 37.682, 66.36 | Bactria |
| 1900 | afganistan | rusya (kirinti) | 305 | 37.682, 66.36 | Bactria |
| 1930 | afganistan | sovyet-rusya (bosluk) | 305 | 37.682, 66.36 | Bactria |
| 1914 | cin-cumhuriyeti | cin-cumhuriyeti (hat-dayama) | 305 | 44.909, 79.977 | Kopal (Kapal) |
| 1900 | qing-hanedani | qing-hanedani (hat-dayama) | 305 | 44.909, 79.977 | Kopal (Kapal) |
| 2000 | guyana | surinam (kirinti) | 303 | 4.9, -56.677 | Beyan K3.5 B56.5 |
| 1914 | belcika-kongo | fransa-cumhuriyet (hat-dayama) | 303 | 1.031, 18.007 | İmpfondo |
| 1930 | sili-cumhuriyeti | arjantin-cumhuriyeti (paylasim) | 301 | -28.047, -69.543 | Kapsama 363 · Laguna Brava batısı |
| 1850 | ingiliz-guyanasi | hollanda-guyanasi (kirinti) | 301 | 4.9, -56.677 | Beyan K3.5 B56.5 |
| 1930 | brezilya-cumhuriyeti | bolivya-cumhuriyeti (kirinti) | 297 | -14.756, -61.248 | Vila Bela da Santíssima Trindade |
| 2000 | brezilya-cumhuriyeti | bolivya-cumhuriyeti (hat-dayama) | 297 | -14.756, -61.248 | Vila Bela da Santíssima Trindade |
| 1930 | ingiltere | fransa-cumhuriyet (hat-dayama) | 294 | 13.412, 14.214 | Kukava (Kukawa) |
| 1900 | portekiz-angola | kongo-serbest-devleti (kirinti) | 289 | -11.064, 23.362 | Kazombo |
| 1914 | sirbistan-kralligi | yunanistan (bosluk) | 288 | 41.225, 23.003 | Kerkini |
| 1930 | arjantin-cumhuriyeti | arjantin-cumhuriyeti (hat-dayama) | 288 | -32.41, -70.102 | San Felipe (Aconcagua) |
| 2000 | arjantin-cumhuriyeti | arjantin-cumhuriyeti (hat-dayama) | 288 | -32.41, -70.102 | San Felipe (Aconcagua) |
| 1914 | sili-cumhuriyeti | arjantin-cumhuriyeti (kirinti) | 287 | -22.957, -67.133 | San Pedro de Atacama |
| 1930 | peru-cumhuriyeti | brezilya-cumhuriyeti (kirinti) | 281 | -9.821, -70.721 | Tarauacá (Seabra) |
| 2000 | peru-cumhuriyeti | brezilya-cumhuriyeti (kirinti) | 281 | -9.821, -70.721 | Tarauacá (Seabra) |
| 1657 | parma | ispanya (bosluk) | 277 | 45.318, 9.716 | Piacenza |
| 1914 | ingiltere | ingiliz-guney-rodezya (hat-dayama) | 262 | -17.9, 32.895 | Mutoko |
| 1850 | qing-hanedani | qing-hanedani (hat-dayama) | 262 | 52.83, 120.239 | Gorbitsa (Gorbiçenskaya) |
| 1914 | cin-cumhuriyeti | rusya (kirinti) | 260 | 52.828, 120.237 | Gorbitsa (Gorbiçenskaya) |
| 1900 | ingiltere | portekiz-mozambik (kirinti) | 260 | -21.335, 32.312 | Massangena |
| 1900 | qing-hanedani | rusya (kirinti) | 260 | 52.828, 120.237 | Gorbitsa (Gorbiçenskaya) |
| 2000 | cin-halk-cumhuriyeti | cin-halk-cumhuriyeti (hat-dayama) | 260 | 52.834, 120.245 | Gorbitsa (Gorbiçenskaya) |
| 1914 | ingiltere | ingiliz-guney-rodezya (enklav-bag) | 259 | -21.335, 32.312 | Massangena |
| 1900 | ingiltere | ingiliz-guney-rodezya (kirinti) | 252 | -20.872, 32.455 | Chiredzi |
| 1914 | ingiltere | ingiliz-guney-rodezya (hat-dayama) | 252 | -20.872, 32.455 | Chiredzi |
| 1657 | ispanya | ispanyol-peru (kirinti) | 252 | -3.861, -78.435 | Loja |
| 1914 | peru-cumhuriyeti | ekvador-cumhuriyeti (paylasim) | 252 | -3.861, -78.435 | Loja |
| 1900 | peru-cumhuriyeti | ekvador-cumhuriyeti (paylasim) | 252 | -3.861, -78.435 | Loja |
| 1930 | peru-cumhuriyeti | ekvador-cumhuriyeti (paylasim) | 252 | -3.861, -78.435 | Loja |
| 1850 | peru-cumhuriyeti | ekvador-cumhuriyeti (paylasim) | 252 | -3.861, -78.435 | Loja |
| 1900 | kolombiya-cumhuriyeti | brezilya-cumhuriyeti (koridor) | 252 | 2.231, -70.131 | Caruru (Vaupés) |
| 1930 | ingiltere | fransa-cumhuriyet (hat-dayama) | 247 | 13.557, 14.359 | Makari (Makary) |
| 2000 | cin-halk-cumhuriyeti | kazakistan (bosluk) | 245 | 44.053, 79.285 | Kegen |
| 1900 | brezilya-cumhuriyeti | oyana-trio-halklari (kirinti) | 243 | 2.006, -55.956 | Beyan K1.5 B54.5 |
| 1914 | ingiliz-guney-rodezya | portekiz-mozambik (kirinti) | 242 | -18.531, 33.708 | Umtali (Mutare) |
| 1930 | ingiliz-guney-rodezya | portekiz-mozambik (kirinti) | 242 | -18.531, 33.708 | Umtali (Mutare) |
| 2000 | myanmar-birmanya | siyam-chakri (kirinti) | 241 | 19.802, 98.659 | Chiang Mai |
| 2000 | mali | mali (hat-dayama) | 238 | 22.436, -6.256 | Kapsama 295 · Moritanya çölü 2 (22.4°K 8.1°B) |
| 1914 | guney-afrika-birligi | guney-afrika-birligi (hat-dayama) | 238 | -28.265, 17.29 | Grunau |
| 1930 | guney-afrika-birligi | guney-afrika-birligi (hat-dayama) | 238 | -28.265, 17.29 | Grunau |
| 2000 | guney-afrika-cumhuriyeti | guney-afrika-cumhuriyeti (hat-dayama) | 238 | -28.265, 17.29 | Grunau |
| 1914 | guney-afrika-birligi | alman-guneybati-afrikasi (bosluk) | 235 | -24.208, 15.673 | Maltahohe |
| 1900 | ingiltere | alman-guneybati-afrikasi (bosluk) | 235 | -24.208, 15.673 | Maltahohe |
| 1930 | guney-afrika-birligi | guneybati-afrika-mandasi (bosluk) | 235 | -24.208, 15.673 | Maltahohe |
| 1930 | sili-cumhuriyeti | arjantin-cumhuriyeti (kirinti) | 233 | -42.239, -72.164 | Beyan G41.5 B71.5 |
| 1850 | qing-hanedani | qing-hanedani (hat-dayama) | 232 | 50.29, 106.574 | Selenginsk |
| 1900 | qing-hanedani | qing-hanedani (hat-dayama) | 232 | 50.29, 106.574 | Selenginsk |
| 2000 | mogolistan-halk-cumhuriyeti | mogolistan-halk-cumhuriyeti (hat-dayama) | 232 | 50.29, 106.574 | Selenginsk |
| 1900 | kuzey-bolgesi-sa | orta-avustralya-aborijin (koridor) | 227 | -20.95, 132.124 | Tanami Çölü |
| 2000 | senegal | moritanya (kirinti) | 224 | 17.355, -16.127 | Nder (Valo) |
| 1914 | ingiliz-guyanasi | brezilya-cumhuriyeti (bosluk) | 217 | 3.912, -60.59 | Santa Elena de Uairén |
| 1930 | avustralya | hollanda-dogu-hint (kirinti) | 215 | -4.92, 141.033 | Yeni Gine Merkezî Yaylaları 4 |
| 1930 | misir-kralligi | urdun-emirligi (kirinti) | 215 | 29.118, 34.891 | Hakl |
| 1914 | alman-guneybati-afrikasi | ingiltere (kirinti) | 214 | -21.641, 20.131 | Mamuno |
| 1900 | alman-guneybati-afrikasi | ingiltere (kirinti) | 214 | -21.641, 20.131 | Mamuno |
| 1850 | rusya | isvec (kirinti) | 212 | 68.941, 21.119 | Kilpisjärvi |
| 1914 | guatemala | guatemala (bosluk) | 212 | 16.008, -91.691 | Zaculeu |
| 1900 | rusya | isvec (kirinti) | 212 | 68.941, 21.119 | Kilpisjärvi |
| 1900 | guatemala | guatemala (bosluk) | 212 | 16.008, -91.691 | Zaculeu |
| 1930 | guatemala | guatemala (hat-dayama) | 212 | 16.008, -91.691 | Zaculeu |
| 1850 | bavyera | fransa-cumhuriyet (kirinti) | 209 | 49.102, 7.816 | Baden-Baden |
| 2000 | sovyet-rusya | mogolistan-halk-cumhuriyeti (bosluk) | 206 | 49.115, 113.96 | Kerulen (Çoybalsan) |
| 1914 | hollanda-guyanasi | ingiliz-guyanasi (kirinti) | 206 | 5.373, -57.04 | New Amsterdam (Berbice) |
| 1900 | hollanda-guyanasi | oyana-trio-halklari (hat-dayama) | 206 | 5.373, -57.04 | New Amsterdam (Berbice) |
| 1930 | hollanda-guyanasi | ingiliz-guyanasi (kirinti) | 206 | 5.373, -57.04 | New Amsterdam (Berbice) |
| 1914 | hollanda-guyanasi | hollanda-guyanasi (bosluk) | 204 | 5.044, -57.123 | New Amsterdam (Berbice) |
| 1900 | hollanda-guyanasi | oyana-trio-halklari (kirinti) | 204 | 5.044, -57.123 | New Amsterdam (Berbice) |
| 1930 | hollanda-guyanasi | ingiliz-guyanasi (kirinti) | 204 | 5.044, -57.123 | New Amsterdam (Berbice) |
| 1914 | alman-guneybati-afrikasi | ingiltere (kirinti) | 202 | -21.641, 20.178 | Mamuno |
| 1900 | alman-guneybati-afrikasi | ingiltere (kirinti) | 202 | -21.641, 20.178 | Mamuno |
| 1930 | kolombiya-cumhuriyeti | kolombiya-cumhuriyeti (hat-dayama) | 199 | -0.855, -69.673 | Yavaraté (Vaupés) |
| 2000 | kolombiya-cumhuriyeti | kolombiya-cumhuriyeti (hat-dayama) | 199 | -0.855, -69.673 | Yavaraté (Vaupés) |
| 1850 | almanya | hollanda (kirinti) | 195 | 51.772, 6.026 | Nijmegen |
| 1900 | bati-avustralya | pilbara-murchison-aborijin (paylasim) | 191 | -26.197, 113.408 | Carnarvon |
| 1914 | alman-guneybati-afrikasi | ingiltere (kirinti) | 190 | -21.653, 20.225 | Mamuno |
| 1900 | alman-guneybati-afrikasi | ingiltere (kirinti) | 190 | -21.653, 20.225 | Mamuno |
| 1930 | cin-cumhuriyeti | tibet-ganden-phodrang (kirinti) | 189 | 29.904, 99.054 | Kapsama 357 · Markam çevresi |
| 1657 | kuzey-yuan | rusya (kirinti) | 188 | 54.127, 111.757 | Bauntovsk |
| 1228 | epir-despotlugu | bizans (bosluk) | 184 | 38.278, 21.864 | Balyabadra (Patras) |
| 1914 | alman-guneybati-afrikasi | ingiltere (kirinti) | 178 | -21.675, 20.272 | Mamuno |
| 1900 | alman-guneybati-afrikasi | ingiltere (kirinti) | 178 | -21.675, 20.272 | Mamuno |
| 1453 | venedik | mora-despotlugu (kirinti) | 178 | 38.278, 21.864 | Balyabadra (Patras) |
| 2000 | ukrayna | moldova (kirinti) | 177 | 45.726, 28.261 | Kahul (Cahul) |
| 1930 | sili-cumhuriyeti | arjantin-cumhuriyeti (kirinti) | 176 | -46.693, -71.802 | Beyan G46.5 B71.5 |
| 1914 | ingiliz-svaziland | guney-afrika-birligi (kirinti) | 175 | -25.857, 31.879 | Lourenço Marques |
| 1914 | alman-guneybati-afrikasi | ingiltere (kirinti) | 167 | -21.697, 20.319 | Mamuno |
| 1900 | alman-guneybati-afrikasi | ingiltere (kirinti) | 167 | -21.697, 20.319 | Mamuno |
| 1914 | fransiz-cinhindi | kamboc-kralligi (kirinti) | 166 | 14.205, 102.988 | Sisophon |
| 1914 | rusya | buhara (kirinti) | 164 | 38.485, 71.042 | Maymay |
| 1900 | rusya | buhara (kirinti) | 164 | 38.485, 71.042 | Maymay |
| 1914 | liberya | fransa-cumhuriyet (kirinti) | 162 | 8.46, -10.2 | Gueckedou |
| 1900 | portekiz-angola | kongo-serbest-devleti (kirinti) | 161 | -7.608, 19.438 | Kahemba |
| 1930 | tunus-beyligi-fransiz | italya (kirinti) | 160 | 30.616, 9.471 | Bordj Messouda |
| 1930 | sili-cumhuriyeti | arjantin-cumhuriyeti (kirinti) | 159 | -42.11, -71.841 | Beyan G41.5 B71.5 |
| 1930 | ingiltere | portekiz-mozambik (kirinti) | 159 | -16.328, 34.73 | Blantyre |
| 1930 | tunus-beyligi-fransiz | italya (kirinti) | 157 | 30.596, 9.428 | Bordj Messouda |
| 1914 | kanada | kanada (bosluk) | 156 | 46.25, -84.011 | Sault Ste. Marie |
| 1914 | tunus-beyligi-fransiz | italya (kirinti) | 156 | 30.636, 9.514 | Bordj Messouda |
| 1930 | tunus-beyligi-fransiz | italya (kirinti) | 156 | 30.636, 9.514 | Bordj Messouda |
| 1930 | arjantin-cumhuriyeti | sili-cumhuriyeti (kirinti) | 155 | -32.778, -70.045 | San Felipe (Aconcagua) |
| 2000 | arjantin-cumhuriyeti | sili-cumhuriyeti (kirinti) | 155 | -32.778, -70.045 | San Felipe (Aconcagua) |
| 1914 | alman-guneybati-afrikasi | ingiltere (kirinti) | 155 | -21.719, 20.367 | Mamuno |
| 1900 | alman-guneybati-afrikasi | ingiltere (kirinti) | 155 | -21.719, 20.367 | Mamuno |
| 1914 | arjantin-cumhuriyeti | sili-cumhuriyeti (kirinti) | 154 | -36.498, -70.975 | San Clemente (Şili) |
| 1900 | arjantin-cumhuriyeti | arjantin-cumhuriyeti (hat-dayama) | 154 | -36.506, -70.978 | San Clemente (Şili) |
| 1850 | baden | isvicre (kirinti) | 152 | 47.558, 9.3 | Konstanz |
| 1914 | almanya | isvicre (kirinti) | 152 | 47.558, 9.3 | Konstanz |
| 1900 | almanya | isvicre (kirinti) | 152 | 47.558, 9.3 | Konstanz |
| 1930 | ingiltere | ingiliz-nyasaland (kirinti) | 151 | -15.462, 34.508 | Blantyre |
| 1930 | abd | meksika (kirinti) | 150 | 33.003, -115.629 | Mexicali |
| 2000 | abd | meksika (kirinti) | 150 | 33.003, -115.629 | Mexicali |
| 1930 | sili-cumhuriyeti | arjantin-cumhuriyeti (kirinti) | 146 | -48.874, -72.835 | Beyan G48.60 B72.10 |
| 1930 | avusturya-cumhuriyet | yugoslavya (kirinti) | 146 | 46.394, 13.933 | Kapsama 438 · Jesenice |
| 1900 | fransiz-cinhindi | siyam-chakri (kirinti) | 146 | 13.857, 105.657 | Stung Treng |
| 2000 | libya-cumhuriyet-cemahiriye | sudan-cumhuriyeti (koridor) | 145 | 19.428, 24.513 | Kapsama 295 · Çad çölü 1 (19.1°K 22.9°D) |
| 1930 | abd | meksika (kirinti) | 144 | 32.878, -115.668 | Mexicali |
| 2000 | suudi-arabistan | birlesik-arap-emirlikleri (kirinti) | 144 | 22.939, 54.867 | Şeybe (Shaybah) |
| 2000 | abd | meksika (kirinti) | 144 | 32.878, -115.668 | Mexicali |
| 1930 | ingiliz-svaziland | guney-afrika-birligi (kirinti) | 143 | -25.864, 31.885 | Lourenço Marques |
| 1914 | alman-guneybati-afrikasi | ingiltere (kirinti) | 143 | -21.741, 20.414 | Mamuno |
| 1900 | alman-guneybati-afrikasi | ingiltere (kirinti) | 143 | -21.741, 20.414 | Mamuno |
| 1930 | tunus-beyligi-fransiz | italya (kirinti) | 143 | 30.577, 9.384 | Bordj Messouda |
| 1930 | guneybati-afrika-mandasi | portekiz-angola (kirinti) | 142 | -17.227, 21.534 | Bagani |
| 2000 | namibya | angola (kirinti) | 142 | -17.227, 21.534 | Bagani |
| 1850 | habsburg | avusturya (kirinti) | 142 | 45.97, 8.758 | Lugano |
| 1930 | fransiz-cinhindi | siyam-chakri (kirinti) | 140 | 14.247, 103.066 | Sisophon |
| 1914 | hollanda-guyanasi | ingiliz-guyanasi (kirinti) | 138 | 3.71, -57.706 | Kapsama 345 · Yukarı Essequibo |
| 1900 | hollanda-guyanasi | oyana-trio-halklari (kirinti) | 138 | 3.71, -57.706 | Kapsama 345 · Yukarı Essequibo |
| 1930 | hollanda-guyanasi | ingiliz-guyanasi (kirinti) | 138 | 3.71, -57.706 | Kapsama 345 · Yukarı Essequibo |
| 2000 | kongo-kinsasa | angola (kirinti) | 137 | -6.023, 12.874 | Boma |
| 2000 | slovakya | cekya (kirinti) | 136 | 49.634, 18.399 | Ostrava (Mährisch Ostrau) |
| 1914 | alman-guneybati-afrikasi | ingiltere (kirinti) | 136 | -21.829, 20.602 | Mamuno |
| 1900 | alman-guneybati-afrikasi | ingiltere (kirinti) | 136 | -21.829, 20.602 | Mamuno |
| 1900 | oyana-trio-halklari | oyana-trio-halklari (hat-dayama) | 133 | 5.332, -57.25 | New Amsterdam (Berbice) |
| 1930 | sili-cumhuriyeti | arjantin-cumhuriyeti (kirinti) | 133 | -44.706, -71.339 | Beyan G44.65 B70.85 |
| 1914 | alman-guneybati-afrikasi | ingiltere (kirinti) | 131 | -21.763, 20.461 | Mamuno |
| 1900 | alman-guneybati-afrikasi | ingiltere (kirinti) | 131 | -21.763, 20.461 | Mamuno |
| 2000 | kongo-kinsasa | zambiya (enklav-bag) | 130 | -12.258, 24.732 | Kabompo |
| 1930 | finlandiya | norvec (kirinti) | 128 | 69.879, 29.007 | Vadsø |
| 1453 | nuu-cah-nulth | dene (kirinti) | 128 | 50.208, -124.871 | Yuquot (Nootka Sound) |
| 2000 | vietnam-sosyalist-cumhuriyeti | laos-demokratik-halk-cumhuriyeti (kirinti) | 125 | 18.564, 104.277 | Nakhon Phanom |
| 2000 | ozbekistan | ozbekistan (hat-dayama) | 122 | 41.339, 56.143 | Uzboy |
| 1453 | dene | inuit (paylasim) | 122 | 69.434, -140.564 | Qikiqtaruk (Herschel Adası) |
| 1850 | dene | inuit (paylasim) | 122 | 69.434, -140.564 | Qikiqtaruk (Herschel Adası) |
| 2000 | kongo-kinsasa | zambiya (enklav-bag) | 122 | -12.22, 24.628 | Kabompo |
| 1914 | dene | kanada (koridor) | 121 | 64.84, -137.547 | Dawson City |
| 1900 | dene | kanada (koridor) | 121 | 64.84, -137.547 | Dawson City |
| 1930 | tunus-beyligi-fransiz | italya (kirinti) | 121 | 30.557, 9.341 | Bordj Messouda |
| 1930 | sili-cumhuriyeti | sili-cumhuriyeti (koridor) | 120 | -31.668, -70.618 | Kapsama 363 · Kalingasta batısı |
| 1930 | ingiliz-guyanasi | brezilya-cumhuriyeti (kirinti) | 120 | 1.588, -58.042 | Beyan K1.5 B57.5 |
| 1930 | ingiliz-togoland | fransiz-togo (kirinti) | 120 | 10.558, 0.509 | Kara (Togo) |
| 2000 | gana | togo (kirinti) | 120 | 10.558, 0.509 | Kara (Togo) |
| 1914 | alman-guneybati-afrikasi | ingiltere (kirinti) | 119 | -21.785, 20.508 | Mamuno |
| 1900 | alman-guneybati-afrikasi | ingiltere (kirinti) | 119 | -21.785, 20.508 | Mamuno |
| 1914 | liberya | fransa-cumhuriyet (kirinti) | 119 | 8.121, -9.534 | Macenta |
| 1930 | liberya | fransa-cumhuriyet (kirinti) | 119 | 8.121, -9.534 | Macenta |
| 1900 | oyana-trio-halklari | ingiliz-guyanasi (kirinti) | 118 | 4.779, -57.84 | Linden (Guyana) |
| 1914 | siyam-chakri | fransiz-cinhindi (kirinti) | 118 | 18.55, 101.744 | Xaignabouri |
| 1930 | ingiltere | ingiliz-nyasaland (kirinti) | 117 | -15.364, 34.609 | Blantyre |
| 1930 | brezilya-cumhuriyeti | bolivya-cumhuriyeti (kirinti) | 117 | -12.941, -64.997 | Forte Príncipe da Beira |
| 2000 | brezilya-cumhuriyeti | bolivya-cumhuriyeti (kirinti) | 117 | -12.941, -64.997 | Forte Príncipe da Beira |
| 1453 | bati-col-aborijin | orta-avustralya-aborijin (kirinti) | 117 | -25.74, 135.243 | Simpson Çölü |
| 1850 | bati-col-aborijin | orta-avustralya-aborijin (bosluk) | 117 | -25.74, 135.243 | Simpson Çölü |
| 1900 | bati-col-aborijin | orta-avustralya-aborijin (kirinti) | 117 | -25.74, 135.243 | Simpson Çölü |
| 1930 | abd | meksika (kirinti) | 116 | 31.675, -114.004 | Sonoyta (Sonoita) |
| 2000 | abd | meksika (kirinti) | 116 | 31.675, -114.004 | Sonoyta (Sonoita) |
| 1930 | sili-cumhuriyeti | arjantin-cumhuriyeti (kirinti) | 116 | -47.341, -72.149 | Beyan G47.90 B72.20 |
| 1914 | hollanda-guyanasi | ingiliz-guyanasi (kirinti) | 116 | 4.79, -57.303 | New Amsterdam (Berbice) |
| 1900 | hollanda-guyanasi | oyana-trio-halklari (kirinti) | 116 | 4.79, -57.303 | New Amsterdam (Berbice) |
| 1930 | hollanda-guyanasi | ingiliz-guyanasi (kirinti) | 116 | 4.79, -57.303 | New Amsterdam (Berbice) |
| 1914 | tunus-beyligi-fransiz | italya (kirinti) | 115 | 30.507, 9.539 | Bordj Messouda |
| 1900 | orta-avustralya-aborijin | kuzey-bolgesi-sa (bosluk) | 113 | -20.708, 132.431 | Barrow Creek Telgraf İstasyonu |
| 2000 | guyana | brezilya-cumhuriyeti (kirinti) | 112 | 3.967, -60.604 | Santa Elena de Uairén |
| 2000 | kamerun | orta-afrika-cumhuriyeti (kirinti) | 111 | 3.124, 16.238 | Berbérati |
| 1930 | kanada | kanada (bosluk) | 111 | 46.246, -84.028 | Sault Ste. Marie |
| 2000 | kanada | kanada (bosluk) | 111 | 46.246, -84.028 | Sault Ste. Marie |
| 1930 | bolivya-cumhuriyeti | arjantin-cumhuriyeti (kirinti) | 110 | -22.65, -64.384 | San Ramón de la Nueva Orán |
| 2000 | bolivya-cumhuriyeti | arjantin-cumhuriyeti (kirinti) | 110 | -22.65, -64.384 | San Ramón de la Nueva Orán |
| 1930 | peru-cumhuriyeti | bolivya-cumhuriyeti (kirinti) | 110 | -14.058, -68.957 | Concepción de Apolobamba |
| 2000 | peru-cumhuriyeti | bolivya-cumhuriyeti (kirinti) | 110 | -14.058, -68.957 | Concepción de Apolobamba |
| 1914 | alman-guneybati-afrikasi | ingiltere (kirinti) | 110 | -21.873, 20.696 | Mamuno |
| 1900 | alman-guneybati-afrikasi | ingiltere (kirinti) | 110 | -21.873, 20.696 | Mamuno |
| 1914 | alman-guneybati-afrikasi | ingiltere (kirinti) | 108 | -21.807, 20.555 | Mamuno |
| 1900 | alman-guneybati-afrikasi | ingiltere (kirinti) | 108 | -21.807, 20.555 | Mamuno |
| 1900 | fransiz-cinhindi | siyam-chakri (kirinti) | 108 | 13.885, 105.839 | Stung Treng |
| 1930 | meksika | abd (kirinti) | 106 | 33.357, -116.442 | San Diego (Misyon San Diego de Alcalá) |
| 2000 | meksika | abd (kirinti) | 106 | 33.357, -116.442 | San Diego (Misyon San Diego de Alcalá) |
| 1930 | ingiltere | ingiliz-nyasaland (kirinti) | 105 | -15.913, 34.36 | Blantyre |
| 1900 | kongo-serbest-devleti | fransa-cumhuriyet (bosluk) | 105 | -4.366, 14.303 | Brazzaville |
| 1453 | euboea-negroponte | atina-dukaligi (kirinti) | 103 | 38.275, 23.794 | Marathon |
| 2000 | ozbekistan | turkmenistan (bosluk) | 103 | 38.03, 64.322 | Karşi (Nahşeb) |
| 2000 | mali | senegal (kirinti) | 102 | 12.711, -11.728 | Labe |
| 1914 | fransa-cumhuriyet | liberya (kirinti) | 102 | 7.01, -8.486 | Nzerekore |
| 1930 | ingiltere | ingiliz-nyasaland (kirinti) | 101 | -16.658, 34.97 | Sena |
| 1914 | almanya | hollanda-dogu-hint (kirinti) | 101 | -4.895, 141.034 | Yeni Gine Merkezî Yaylaları 4 |
| 1900 | almanya | hollanda-dogu-hint (kirinti) | 101 | -4.895, 141.034 | Yeni Gine Merkezî Yaylaları 4 |
| 1914 | belcika-kongo | fransa-cumhuriyet (kirinti) | 101 | 0.847, 18.101 | İmpfondo |
| 1850 | wicita | abd (bosluk) | 100 | 34.159, -95.583 | Spiro |
| 1914 | ingiltere | hollanda-dogu-hint (kirinti) | 100 | 4.45, 116.348 | Long Semado (Trusan) |
| 1900 | ingiltere | hollanda-dogu-hint (kirinti) | 100 | 4.45, 116.348 | Long Semado (Trusan) |
| 1930 | arjantin-cumhuriyeti | sili-cumhuriyeti (bosluk) | 99 | -33.229, -69.994 | Santiago (Şili) |
| 2000 | arjantin-cumhuriyeti | sili-cumhuriyeti (bosluk) | 99 | -33.229, -69.994 | Santiago (Şili) |
| 1914 | belcika-kongo | fransa-cumhuriyet (kirinti) | 97 | 0.848, 17.927 | Epena |
| 1914 | portekiz | hollanda-dogu-hint (kirinti) | 96 | -9.584, 124.849 | Noemuti |
| 1914 | ingiltere | hollanda-dogu-hint (kirinti) | 96 | 4.397, 116.625 | Malinau |
| 1900 | ingiltere | hollanda-dogu-hint (kirinti) | 96 | 4.397, 116.625 | Malinau |
| 1850 | isvec | finlandiya-buyuk-dukaligi (kirinti) | 94 | 65.892, 23.863 | Tornio |
| 1914 | isvec | finlandiya-buyuk-dukaligi (kirinti) | 94 | 65.892, 23.863 | Tornio |
| 1900 | isvec | finlandiya-buyuk-dukaligi (kirinti) | 94 | 65.892, 23.863 | Tornio |
| 1914 | alman-guneybati-afrikasi | ingiltere (kirinti) | 93 | -21.899, 20.743 | Mamuno |
| 1900 | alman-guneybati-afrikasi | ingiltere (kirinti) | 93 | -21.899, 20.743 | Mamuno |
| 1930 | venezuela-cumhuriyeti | brezilya-cumhuriyeti (kirinti) | 93 | 2.263, -68.755 | Maroa |
| 2000 | venezuela-cumhuriyeti | brezilya-cumhuriyeti (kirinti) | 93 | 2.263, -68.755 | Maroa |
| 2000 | vietnam-sosyalist-cumhuriyeti | laos-demokratik-halk-cumhuriyeti (kirinti) | 91 | 18.406, 104.423 | Nakhon Phanom |
| 1914 | ingiltere | alman-guneybati-afrikasi (kirinti) | 90 | -18.202, 23.008 | Kongola |
| 1900 | ingiltere | alman-guneybati-afrikasi (kirinti) | 90 | -18.202, 23.008 | Kongola |
| 1850 | papalik | napoli (kirinti) | 89 | 41.45, 13.656 | Gaeta |
| 1914 | fransiz-cinhindi | fransiz-cinhindi (bosluk) | 88 | 18.317, 103.874 | Ban Chiang |
| 1900 | fransiz-cinhindi | fransiz-cinhindi (bosluk) | 88 | 18.317, 103.874 | Ban Chiang |
| 1930 | fransiz-cinhindi | fransiz-cinhindi (bosluk) | 88 | 18.317, 103.874 | Ban Chiang |
| 1657 | lucca-cumhuriyeti | toskana (kirinti) | 87 | 44.275, 10.063 | Canossa |
| 2000 | myanmar-birmanya | siyam-chakri (kirinti) | 87 | 13.703, 99.119 | Kanchanaburi |
| 1850 | baden | isvicre (kirinti) | 86 | 47.274, 9.031 | St. Gallen |
| 1914 | almanya | isvicre (kirinti) | 86 | 47.274, 9.031 | St. Gallen |
| 1900 | almanya | isvicre (kirinti) | 86 | 47.274, 9.031 | St. Gallen |
| 1930 | almanya | isvicre (kirinti) | 86 | 47.274, 9.031 | St. Gallen |
| 2000 | iran | turkmenistan (kirinti) | 86 | 37.466, 54.008 | Esterâbâd (Gürgân) |
| 1930 | ingiliz-guyanasi | brezilya-cumhuriyeti (kirinti) | 86 | 1.613, -58.239 | Beyan K1.5 B57.5 |
| 1657 | cungar | kazak-hanligi (bosluk) | 86 | 44.663, 77.173 | Kopal (Kapal) |
| 2000 | myanmar-birmanya | siyam-chakri (kirinti) | 85 | 10.856, 98.931 | Chumphon |
| 2000 | almanya-birlesik | isvicre (kirinti) | 85 | 47.273, 9.032 | St. Gallen |
| 1914 | alman-guneybati-afrikasi | ingiltere (kirinti) | 84 | -21.85, 20.649 | Mamuno |
| 1900 | alman-guneybati-afrikasi | ingiltere (kirinti) | 84 | -21.85, 20.649 | Mamuno |
| 1914 | kolombiya-cumhuriyeti | venezuela-cumhuriyeti (kirinti) | 83 | 1.833, -68.039 | San Carlos de Río Negro |
| 2000 | tacikistan | afganistan (kirinti) | 83 | 37.287, 74.513 | Taşkurgan (Sarıkol) |
| 1914 | rusya | cin-cumhuriyeti (kirinti) | 82 | 49.48, 118.44 | Hailar |
| 1900 | rusya | qing-hanedani (bosluk) | 82 | 49.48, 118.44 | Hailar |
| 1930 | sili-cumhuriyeti | arjantin-cumhuriyeti (kirinti) | 79 | -43.188, -71.798 | Esquel |
| 1914 | ingiltere | ingiliz-guney-rodezya (kirinti) | 79 | -17.935, 25.881 | Victoria Falls |
| 1930 | ingiltere | ingiliz-guney-rodezya (kirinti) | 79 | -17.935, 25.881 | Victoria Falls |
| 1914 | hollanda-guyanasi | ingiliz-guyanasi (kirinti) | 78 | 4.008, -57.937 | Kapsama 345 · Yukarı Essequibo |
| 1900 | hollanda-guyanasi | oyana-trio-halklari (kirinti) | 78 | 4.008, -57.937 | Kapsama 345 · Yukarı Essequibo |
| 1930 | hollanda-guyanasi | ingiliz-guyanasi (kirinti) | 78 | 4.008, -57.937 | Kapsama 345 · Yukarı Essequibo |
| 1930 | fransiz-cinhindi | siyam-chakri (kirinti) | 78 | 17.879, 101.061 | Loei |
| 1914 | alman-guneybati-afrikasi | ingiltere (kirinti) | 77 | -21.917, 20.79 | Mamuno |
| 1900 | alman-guneybati-afrikasi | ingiltere (kirinti) | 77 | -21.917, 20.79 | Mamuno |
| 1930 | uruguay-cumhuriyeti | arjantin-cumhuriyeti (kirinti) | 77 | -31.478, -58.036 | Villaguay |
| 2000 | cin-halk-cumhuriyeti | cin-halk-cumhuriyeti (hat-dayama) | 77 | 27.938, 85.987 | Katmandu |
| 1914 | guney-afrika-birligi | ingiltere (kirinti) | 77 | -24.691, 26.304 | Moçudi (Kgatla) |
| 1930 | ingiltere | fransa-cumhuriyet (koridor) | 76 | 12.205, 3.146 | Gaya |
| 1850 | el-salvador-cumhuriyeti | nikaragua-cumhuriyeti (kirinti) | 76 | 12.978, -87.653 | La Unión (El Salvador) |
| 1900 | el-salvador-cumhuriyeti | nikaragua-cumhuriyeti (kirinti) | 76 | 12.978, -87.653 | La Unión (El Salvador) |
| 1930 | el-salvador-cumhuriyeti | nikaragua-cumhuriyeti (kirinti) | 76 | 12.978, -87.653 | La Unión (El Salvador) |
| 1930 | ingiltere | ingiliz-nyasaland (kirinti) | 76 | -14.562, 35.605 | Mangoçi |
| 1930 | ingiliz-nyasaland | portekiz-mozambik (kirinti) | 75 | -13.928, 35.204 | Mangoçi |
| 1930 | ingiliz-nyasaland | ingiltere (kirinti) | 75 | -16.15, 34.498 | Blantyre |
| 1914 | avustralya | kimse (boş) | 75 | -8.058, 143.628 | Daru |
| 1453 | nuu-cah-nulth | nuu-cah-nulth (kirinti) | 74 | 50.444, -125.851 | Yuquot (Nootka Sound) |
| 1657 | ingiltere | abenaki (kirinti) | 73 | 44.211, -68.668 | Pemaquid |
| 1930 | arjantin-cumhuriyeti | sili-cumhuriyeti (kirinti) | 73 | -44.858, -72.045 | Beyan G44.5 B72.5 |
| 2000 | arjantin-cumhuriyeti | sili-cumhuriyeti (kirinti) | 73 | -44.858, -72.045 | Beyan G44.5 B72.5 |
| 1850 | ingiliz-kuzey-amerika | dene (paylasim) | 73 | 58.421, -126.364 | Fort Ware (Kwadacha) |
| 2000 | nijer | nijer (hat-dayama) | 73 | 22.92, 14.968 | Tajarhi |
| 1900 | oyana-trio-halklari | ingiliz-guyanasi (kirinti) | 72 | 4.954, -57.711 | Linden (Guyana) |
| 1914 | ingiltere | alman-dogu-afrikasi (kirinti) | 72 | -9.515, 33.156 | Mbeya |
| 1900 | ingiltere | alman-dogu-afrikasi (kirinti) | 72 | -9.515, 33.156 | Mbeya |
| 1930 | fransiz-ekvator-afrikasi | ingiliz-sudani (kirinti) | 71 | 8.602, 24.211 | Uanda-Calle |
| 1900 | guney-konu-kanal-halklari | sili-cumhuriyeti (kirinti) | 69 | -49.352, -74.398 | Beyan G50.4 B74.3 |
| 1850 | isvec | finlandiya-buyuk-dukaligi (kirinti) | 69 | 66.021, 23.545 | Tornio |
| 1914 | isvec | finlandiya-buyuk-dukaligi (kirinti) | 69 | 66.021, 23.545 | Tornio |
| 1900 | isvec | finlandiya-buyuk-dukaligi (kirinti) | 69 | 66.021, 23.545 | Tornio |
| 1850 | finlandiya-buyuk-dukaligi | rusya (kirinti) | 69 | 68.875, 21.246 | Kilpisjärvi |
| 1900 | finlandiya-buyuk-dukaligi | rusya (kirinti) | 69 | 68.875, 21.246 | Kilpisjärvi |
| 1850 | ingiliz-kuzey-amerika | inuit (bosluk) | 68 | 59.838, -64.229 | Killiniq (Port Burwell) |
| 1930 | suriye-lubnan-mandasi | urdun-emirligi (kirinti) | 68 | 32.273, 36.1 | Ain Ghazal |
| 1930 | ingiliz-nyasaland | portekiz-mozambik (kirinti) | 68 | -16.301, 34.691 | Blantyre |
| 1850 | habsburg | liechtenstein (kirinti) | 68 | 47.117, 9.664 | Kapsama 461 · Lihtenştayn çevresi, Avusturya yakası 1 |
| 2000 | peru-cumhuriyeti | peru-cumhuriyeti (bosluk) | 67 | -4.679, -78.842 | Loja |
| 1930 | ingiltere | ingiliz-nyasaland (kirinti) | 67 | -14.341, 33.519 | Furancungo |
| 2000 | fildisi-sahili | gana (kirinti) | 67 | 5.192, -3.008 | Half Assini |
| 1914 | japon-kore | cin-cumhuriyeti (kirinti) | 65 | 41.926, 128.173 | Hyesan |
| 2000 | brezilya-cumhuriyeti | guyana (kirinti) | 64 | 2.42, -57.971 | Beyan K1.5 B57.5 |
| 2000 | guyana | surinam (kirinti) | 64 | 4.528, -57.346 | Beyan K3.5 B56.5 |
| 1914 | ingiltere | ingiliz-guney-rodezya (kirinti) | 64 | -18.088, 32.919 | Umtali (Mutare) |
| 1657 | ispanya | parma (kirinti) | 64 | 44.791, 10.12 | Parma |
| 1930 | suriye-lubnan-mandasi | irak-kralligi (kirinti) | 64 | 36.815, 42.59 | Mushara |
| 1914 | rusya | cin-cumhuriyeti (kirinti) | 64 | 42.825, 131.359 | Vladivostok |
| 1900 | rusya | qing-hanedani (kirinti) | 63 | 42.828, 131.362 | Vladivostok |
| 1930 | sovyet-rusya | cin-cumhuriyeti (kirinti) | 63 | 42.825, 131.359 | Vladivostok |
| 1914 | tunus-beyligi-fransiz | italya (kirinti) | 63 | 30.374, 9.567 | Bordj Messouda |
| 1850 | ingiliz-guyanasi | oyana-trio-halklari (kirinti) | 63 | 4.517, -57.322 | Beyan K3.5 B56.5 |
| 1657 | modena | toskana (kirinti) | 63 | 44.053, 10.339 | Lucca |
| 1914 | finlandiya-buyuk-dukaligi | rusya (kirinti) | 62 | 68.873, 21.242 | Kilpisjärvi |
| 1914 | portekiz | hollanda-dogu-hint (kirinti) | 62 | -9.662, 124.485 | Noemuti |
| 1914 | kanada | kanada (bosluk) | 61 | 67.396, -122.389 | Colville Lake (K'áhbamı̨túé) |
| 1930 | meksika | abd (kirinti) | 60 | 33.17, -116.32 | San Diego (Misyon San Diego de Alcalá) |
| 2000 | meksika | abd (kirinti) | 60 | 33.17, -116.32 | San Diego (Misyon San Diego de Alcalá) |
| 2000 | akrotiri-dekelya | kibris-cumhuriyeti (kirinti) | 60 | 34.921, 32.8 | Episkopi |
| 2000 | ekvador-cumhuriyeti | peru-cumhuriyeti (bosluk) | 60 | -4.968, -79.064 | Jaén de los Bracamoros |
| 1850 | ingiliz-kuzey-amerika | ingiliz-kuzey-amerika (kirinti) | 59 | 56.759, -76.456 | Kuujjuarapik (Great Whale River) |
| 1930 | meksika | abd (kirinti) | 59 | 33.059, -116.361 | San Diego (Misyon San Diego de Alcalá) |
| 2000 | meksika | abd (kirinti) | 59 | 33.059, -116.361 | San Diego (Misyon San Diego de Alcalá) |
| 1914 | alman-guneybati-afrikasi | ingiltere (kirinti) | 58 | -21.943, 20.837 | Mamuno |
| 1900 | alman-guneybati-afrikasi | ingiltere (kirinti) | 58 | -21.943, 20.837 | Mamuno |
| 1900 | queensland | cape-york-aborijin (kirinti) | 58 | -12.087, 141.797 | Weipa Misyonu |
| 1228 | nepal | karnata-mithila (kirinti) | 58 | 27.381, 86.329 | Rajbiraj |
| 1930 | ingiltere | guney-afrika-birligi (kirinti) | 57 | -22.263, 29.448 | Mapungubwe |
| 2000 | botsvana | guney-afrika-cumhuriyeti (kirinti) | 57 | -22.263, 29.448 | Mapungubwe |
| 1930 | ingiliz-nyasaland | portekiz-mozambik (kirinti) | 56 | -13.881, 35.139 | Licinga |
| 2000 | ekvador-cumhuriyeti | kolombiya-cumhuriyeti (kirinti) | 56 | 0.709, -77.191 | Ipiales |
| 1850 | ingiliz-kuzey-amerika | inuit (bosluk) | 56 | 60.301, -64.559 | Killiniq (Port Burwell) |
| 1914 | nikaragua-cumhuriyeti | kosta-rika-cumhuriyeti (kirinti) | 56 | 10.231, -83.773 | Cartago (Kosta Rika) |
| 1900 | nikaragua-cumhuriyeti | kosta-rika-cumhuriyeti (kirinti) | 56 | 10.231, -83.773 | Cartago (Kosta Rika) |
| 1930 | nikaragua-cumhuriyeti | kosta-rika-cumhuriyeti (kirinti) | 56 | 10.231, -83.773 | Cartago (Kosta Rika) |
| 2000 | nikaragua-cumhuriyeti | kosta-rika-cumhuriyeti (kirinti) | 56 | 10.231, -83.773 | Cartago (Kosta Rika) |
| 1657 | portekiz | qing-hanedani (kirinti) | 56 | 22.113, 113.306 | Makao (Macau) |
| 1850 | portekiz | qing-hanedani (kirinti) | 56 | 22.113, 113.306 | Makao (Macau) |
| 1914 | makao-portekiz | cin-cumhuriyeti (kirinti) | 56 | 22.113, 113.306 | Makao (Macau) |
| 1900 | makao-portekiz | qing-hanedani (kirinti) | 56 | 22.113, 113.306 | Makao (Macau) |
| 1914 | alman-guneybati-afrikasi | portekiz-angola (kirinti) | 54 | -17.217, 21.45 | Bagani |
| 2000 | ermenistan-cumhuriyeti | azerbaycan-cumhuriyeti (kirinti) | 54 | 40.662, 46.222 | Gence |
| 1930 | ingiltere | ingiliz-nyasaland (kirinti) | 54 | -14.519, 35.592 | Mangoçi |
| 1930 | italya | isvicre (kirinti) | 54 | 46.806, 10.263 | Davos |
| 2000 | italya | isvicre (kirinti) | 54 | 46.806, 10.263 | Davos |
| 2000 | libya-cumhuriyet-cemahiriye | tunus (kirinti) | 54 | 30.977, 9.77 | Sinâvin |
| 1914 | hollanda-guyanasi | ingiliz-guyanasi (kirinti) | 54 | 4.18, -57.908 | Kapsama 345 · Yukarı Essequibo |
| 1900 | hollanda-guyanasi | ingiliz-guyanasi (kirinti) | 54 | 4.18, -57.908 | Kapsama 345 · Yukarı Essequibo |
| 1930 | hollanda-guyanasi | ingiliz-guyanasi (kirinti) | 54 | 4.18, -57.908 | Kapsama 345 · Yukarı Essequibo |
| 1914 | avustralya | kimse (boş) | 54 | -8.129, 143.647 | Daru |
| 1914 | ingiltere | guney-afrika-birligi (kirinti) | 53 | -22.263, 29.448 | Mapungubwe |
| 2000 | kongo-brazzaville | kongo-kinsasa (kirinti) | 53 | 3.296, 18.634 | Bangi (Bangui) |
| 1453 | karaman | OSMANLI (kirinti) | 53 | 39.161, 33.383 | Kırşehir |
| 1914 | belcika-kongo | portekiz-angola (kirinti) | 53 | -6.009, 12.902 | Boma |
| 1900 | oyana-trio-halklari | ingiliz-guyanasi (kirinti) | 53 | 4.874, -57.842 | Linden (Guyana) |
| 1930 | belcika-kongo | portekiz-angola (kirinti) | 53 | -6.009, 12.902 | Boma |
| 1930 | arjantin-cumhuriyeti | sili-cumhuriyeti (kirinti) | 52 | -30.695, -70.851 | Kapsama 363 · Kalingasta batısı |
| 2000 | arjantin-cumhuriyeti | sili-cumhuriyeti (kirinti) | 52 | -30.695, -70.851 | Kapsama 363 · Kalingasta batısı |
| 1914 | fransiz-ekvator-afrikasi | belcika-kongo (kirinti) | 52 | 3.296, 18.634 | Bangi (Bangui) |
| 1850 | nuxalk | nuxalk (paylasim) | 52 | 52.442, -127.395 | Bella Coola (Nuxalk) |
| 1914 | portekiz | hollanda-dogu-hint (kirinti) | 52 | -9.541, 124.925 | Maucatar |
| 1930 | ingiliz-nyasaland | ingiltere (kirinti) | 52 | -14.078, 35.275 | Mangoçi |
| 1850 | sulu-sultanligi | sulu-sultanligi (kirinti) | 51 | 3.833, 117.805 | Tawau kıyısı (bölge) |
| 1914 | kuzey-borneo | hollanda-dogu-hint (kirinti) | 51 | 3.833, 117.805 | Tawau kıyısı (bölge) |
| 1900 | kuzey-borneo | hollanda-dogu-hint (kirinti) | 51 | 3.833, 117.805 | Tawau kıyısı (bölge) |
| 2000 | ingiliz-malaya | endonezya-cumhuriyeti (kirinti) | 51 | 3.833, 117.805 | Tawau kıyısı (bölge) |
| 1914 | italya | fransa-cumhuriyet (kirinti) | 51 | 43.811, 7.543 | Menton |
| 1900 | italya | fransa-cumhuriyet (kirinti) | 51 | 43.811, 7.543 | Menton |
| 1930 | italya | fransa-cumhuriyet (kirinti) | 51 | 43.811, 7.543 | Menton |
| 1930 | ingiltere | portekiz-mozambik (kirinti) | 50 | -13.625, 34.911 | Licinga |
| 1914 | portekiz-angola | ingiliz-kuzey-rodezya (kirinti) | 50 | -11.526, 24.28 | Kazombo |
| 1930 | portekiz-angola | ingiliz-kuzey-rodezya (kirinti) | 50 | -11.526, 24.28 | Kazombo |
| 1900 | rusya | afganistan (kirinti) | 50 | 36.767, 71.572 | İşkâşim (Pamir) |
| 1900 | sili-cumhuriyeti | guney-konu-kanal-halklari (kirinti) | 50 | -48.024, -74.556 | Beyan G48.5 B75.5 |
| 1930 | ingiliz-nyasaland | portekiz-mozambik (kirinti) | 49 | -14.043, 35.255 | Mangoçi |
| 1900 | portekiz-angola | kongo-serbest-devleti (kirinti) | 49 | -11.073, 22.517 | Kazombo |
| 1930 | brezilya-cumhuriyeti | ingiliz-guyanasi (kirinti) | 49 | 1.759, -58.84 | Beyan K1.5 B57.5 |
| 1914 | fas | fas-ispanyol-himayesi (kirinti) | 49 | 35.869, -5.397 | Fnidek |
| 1930 | ingiltere | portekiz-mozambik (kirinti) | 49 | -13.664, 34.936 | Licinga |
| 1930 | ingiltere | ingiliz-nyasaland (kirinti) | 46 | -16.63, 34.913 | Sena |
| 1850 | nuxalk | nuxalk (paylasim) | 46 | 52.043, -127.643 | Bella Bella (Fort McLoughlin) |
| 1930 | arjantin-cumhuriyeti | sili-cumhuriyeti (koridor) | 46 | -37.531, -71.092 | Lonquimay |
| 2000 | arjantin-cumhuriyeti | sili-cumhuriyeti (koridor) | 46 | -37.531, -71.092 | Lonquimay |
| 2000 | peru-cumhuriyeti | kolombiya-cumhuriyeti (kirinti) | 46 | -1.357, -73.609 | Puerto Leguízamo |
| 2000 | peru-cumhuriyeti | peru-cumhuriyeti (bosluk) | 46 | -4.732, -78.886 | Loja |
| 1914 | ingiliz-hindistani | cin-cumhuriyeti (kirinti) | 46 | 25.586, 98.297 | Tengyue (Tengchong) |
| 1900 | ingiliz-hindistani | qing-hanedani (kirinti) | 46 | 25.586, 98.297 | Tengyue (Tengchong) |
| 1930 | ingiliz-hindistani | cin-cumhuriyeti (kirinti) | 46 | 25.586, 98.297 | Tengyue (Tengchong) |
| 1914 | belcika-kongo | alman-dogu-afrikasi (kirinti) | 46 | -5.765, 29.933 | Kalemie |
| 1900 | kongo-serbest-devleti | alman-dogu-afrikasi (kirinti) | 46 | -5.765, 29.933 | Kalemie |
| 1930 | belcika-kongo | ingiltere (kirinti) | 46 | -5.765, 29.933 | Kalemie |
| 2000 | kongo-kinsasa | tanzanya (kirinti) | 46 | -5.765, 29.933 | Kalemie |
| 1930 | ingiltere | ingiliz-nyasaland (kirinti) | 46 | -14.473, 35.584 | Mangoçi |
| 2000 | bolivya-cumhuriyeti | paraguay-cumhuriyeti (kirinti) | 45 | -20.096, -58.133 | Fuerte Olimpo (Borbón) |
| 1914 | kanada | dene (kirinti) | 45 | 64.711, -136.53 | Tetlit Gwich'in (Peel havzası) |
| 1900 | kanada | dene (kirinti) | 45 | 64.711, -136.53 | Tetlit Gwich'in (Peel havzası) |
| 1914 | ekvador-cumhuriyeti | kolombiya-cumhuriyeti (kirinti) | 45 | 1.469, -77.465 | Ipiales |
| 1900 | ekvador-cumhuriyeti | kolombiya-cumhuriyeti (kirinti) | 45 | 1.462, -77.471 | Ipiales |
| 1930 | ekvador-cumhuriyeti | kolombiya-cumhuriyeti (kirinti) | 45 | 1.469, -77.465 | Ipiales |
| 2000 | ekvador-cumhuriyeti | kolombiya-cumhuriyeti (kirinti) | 45 | 1.469, -77.465 | Ipiales |
| 2000 | tacikistan | kirgizistan (hat-dayama) | 44 | 39.521, 72.019 | Lahş (Cirgatal) |
| 1850 | karategin-beyligi | hokand (kirinti) | 44 | 39.521, 72.019 | Lahş (Cirgatal) |
| 1914 | buhara | rusya (bosluk) | 44 | 39.541, 72.014 | Lahş (Cirgatal) |
| 1900 | buhara | rusya (bosluk) | 44 | 39.541, 72.014 | Lahş (Cirgatal) |
| 1914 | hollanda-guyanasi | ingiliz-guyanasi (kirinti) | 44 | 4.411, -57.892 | Kapsama 345 · Yukarı Essequibo |
| 1900 | hollanda-guyanasi | oyana-trio-halklari (kirinti) | 44 | 4.411, -57.892 | Kapsama 345 · Yukarı Essequibo |
| 1930 | hollanda-guyanasi | ingiliz-guyanasi (kirinti) | 44 | 4.411, -57.892 | Kapsama 345 · Yukarı Essequibo |
| 1930 | sili-cumhuriyeti | sili-cumhuriyeti (koridor) | 44 | -31.811, -70.486 | Kapsama 363 · Kalingasta batısı |
| 1900 | viktorya-kolonisi | ingiltere (bosluk) | 44 | -35.985, 145.386 | Hay |
| 1914 | ingiltere | ingiliz-kuzey-rodezya (kirinti) | 44 | -15.789, 29.219 | Rufunsa |
| 1900 | fransiz-cinhindi | siyam-chakri (kirinti) | 44 | 14.148, 105.841 | Stung Treng |
| 1930 | ingiltere | ingiliz-kuzey-rodezya (kirinti) | 44 | -15.789, 29.219 | Rufunsa |
| 1930 | peru-cumhuriyeti | brezilya-cumhuriyeti (kirinti) | 44 | -4.278, -69.995 | Tabatinga |
| 2000 | peru-cumhuriyeti | brezilya-cumhuriyeti (kirinti) | 44 | -4.278, -69.995 | Tabatinga |
| 1850 | isvec | finlandiya-buyuk-dukaligi (kirinti) | 44 | 66.377, 23.519 | Tornio |
| 1914 | isvec | finlandiya-buyuk-dukaligi (kirinti) | 44 | 66.377, 23.519 | Tornio |
| 1900 | isvec | finlandiya-buyuk-dukaligi (kirinti) | 44 | 66.377, 23.519 | Tornio |
| 1850 | nikaragua-cumhuriyeti | kosta-rika-cumhuriyeti (kirinti) | 43 | 10.97, -84.43 | San Carlos (Río San Juan) |
| 1850 | dene | kimse (boş) | 43 | 63.845, -111.654 | Łutsël K'é (Snowdrift, Büyük Köle Gölü doğusu) |
| 1850 | finlandiya-buyuk-dukaligi | rusya (kirinti) | 43 | 68.122, 23.535 | Karesuando |
| 1914 | finlandiya-buyuk-dukaligi | rusya (kirinti) | 43 | 68.122, 23.535 | Karesuando |
| 1914 | ingiltere | ingiliz-guney-rodezya (kirinti) | 43 | -18.045, 26.678 | Hvange |
| 1914 | fransiz-ekvator-afrikasi | belcika-kongo (kirinti) | 43 | 4.157, 22.23 | Yakoma |
| 1900 | finlandiya-buyuk-dukaligi | rusya (kirinti) | 43 | 68.122, 23.535 | Karesuando |
| 1930 | ingiltere | ingiliz-guney-rodezya (kirinti) | 43 | -18.045, 26.678 | Hvange |
| 1930 | sili-cumhuriyeti | arjantin-cumhuriyeti (kirinti) | 42 | -45.481, -71.521 | Beyan G45.45 B71.35 |
| 1850 | kolombiya-cumhuriyeti | venezuela-cumhuriyeti (paylasim) | 42 | 8.511, -72.897 | San Cristóbal (Táchira) |
| 2000 | ozbekistan | kirgizistan (kirinti) | 42 | 42.119, 70.692 | Çatkal vadisi (bölge) |
| 2000 | norvec | isvec (kirinti) | 41 | 63.671, 13.09 | Norveç |
| 1930 | peru-cumhuriyeti | kolombiya-cumhuriyeti (kirinti) | 41 | -4.17, -70.02 | Leticia |
| 1930 | ingiliz-nyasaland | portekiz-mozambik (kirinti) | 41 | -14.003, 35.241 | Mangoçi |
| 2000 | peru-cumhuriyeti | kolombiya-cumhuriyeti (kirinti) | 41 | -4.17, -70.02 | Leticia |
| 1914 | alman-guneybati-afrikasi | ingiltere (kirinti) | 41 | -21.961, 20.884 | Ganzi (Ghanzi) |
| 1900 | alman-guneybati-afrikasi | ingiltere (kirinti) | 41 | -21.961, 20.884 | Ganzi (Ghanzi) |
| 1930 | siyam-chakri | fransiz-cinhindi (kirinti) | 41 | 14.438, 105.385 | Wat Phu (Vat Phou) |
| 1914 | fransiz-ekvator-afrikasi | fransa-cumhuriyet (kirinti) | 40 | -4.732, 13.283 | Sibiti |
| 1657 | fransa | mikmak (kirinti) | 40 | 49.16, -65.977 | Gaspé |
| 2000 | myanmar-birmanya | myanmar-birmanya (bosluk) | 40 | 19.718, 98.485 | Chiang Mai |
| 1900 | fransa-cumhuriyet | fransa-cumhuriyet (hat-dayama) | 40 | -3.322, 16.207 | Bandundu |
| 1930 | fransa-cumhuriyet | belcika-kongo (kirinti) | 40 | -3.322, 16.207 | Bandundu |
| 2000 | cin-halk-cumhuriyeti | kuzey-kore (kirinti) | 39 | 42.449, 130.646 | Rason |
| 1850 | ingiliz-kuzey-amerika | abd (kirinti) | 39 | 47.319, -88.474 | Grand Portage |
| 1914 | kanada | abd (kirinti) | 39 | 47.319, -88.474 | Grand Portage |
| 1900 | kanada | abd (kirinti) | 39 | 47.319, -88.474 | Grand Portage |
| 1930 | kanada | abd (kirinti) | 39 | 47.319, -88.474 | Grand Portage |
| 2000 | kanada | abd (kirinti) | 39 | 47.319, -88.474 | Grand Portage |
| 1850 | abd | abd (kirinti) | 39 | 46.3, -121.14 | Wayám (Celilo Şelâleleri) |
| 1914 | alman-guneybati-afrikasi | ingiltere (kirinti) | 39 | -18.107, 22.109 | Shakawe |
| 1900 | alman-guneybati-afrikasi | ingiltere (kirinti) | 39 | -18.107, 22.109 | Shakawe |
| 1930 | ingiltere | ingiliz-nyasaland (kirinti) | 39 | -15.904, 34.269 | Tete |
| 1930 | ingiliz-nyasaland | portekiz-mozambik (kirinti) | 39 | -13.971, 35.219 | Mangoçi |
| 1850 | dene | ingiliz-kuzey-amerika (kirinti) | 38 | 59.546, -114.239 | Fort Vermilion güneyi — Peace Point |
| 1914 | alman-guneybati-afrikasi | ingiltere (kirinti) | 38 | -18.061, 22.353 | Shakawe |
| 1914 | alman-guneybati-afrikasi | ingiltere (kirinti) | 38 | -18.094, 22.174 | Shakawe |
| 1900 | alman-guneybati-afrikasi | ingiltere (kirinti) | 38 | -18.061, 22.353 | Shakawe |
| 1900 | alman-guneybati-afrikasi | ingiltere (kirinti) | 38 | -18.094, 22.174 | Shakawe |
| 2000 | habesistan | somali-cumhuriyeti (kirinti) | 38 | 7.973, 47.928 | Garove |
| 1914 | alman-guneybati-afrikasi | ingiltere (kirinti) | 37 | -18.053, 22.397 | Shakawe |
| 1914 | alman-guneybati-afrikasi | ingiltere (kirinti) | 37 | -20.944, 20.904 | Ganzi (Ghanzi) |
| 1914 | alman-guneybati-afrikasi | ingiltere (kirinti) | 37 | -20.892, 20.904 | Ganzi (Ghanzi) |
| 1900 | alman-guneybati-afrikasi | ingiltere (kirinti) | 37 | -18.053, 22.397 | Shakawe |
| 1900 | alman-guneybati-afrikasi | ingiltere (kirinti) | 37 | -20.944, 20.904 | Ganzi (Ghanzi) |
| 1900 | alman-guneybati-afrikasi | ingiltere (kirinti) | 37 | -20.892, 20.904 | Ganzi (Ghanzi) |
| 1914 | alman-guneybati-afrikasi | ingiltere (kirinti) | 37 | -18.069, 22.308 | Shakawe |
| 1914 | alman-guneybati-afrikasi | ingiltere (kirinti) | 37 | -18.086, 22.219 | Shakawe |
| 1900 | alman-guneybati-afrikasi | ingiltere (kirinti) | 37 | -18.069, 22.308 | Shakawe |
| 1900 | alman-guneybati-afrikasi | ingiltere (kirinti) | 37 | -18.086, 22.219 | Shakawe |
| 1914 | alman-guneybati-afrikasi | ingiltere (kirinti) | 37 | -18.078, 22.263 | Shakawe |
| 1900 | alman-guneybati-afrikasi | ingiltere (kirinti) | 37 | -18.078, 22.263 | Shakawe |
| 1228 | campa | angkor-kmer (kirinti) | 37 | 12.458, 107.509 | Kratie |
| 1453 | campa | kamboc-kralligi (bosluk) | 37 | 12.458, 107.509 | Kratie |
| 1657 | nguyen-beyligi | kamboc-kralligi (bosluk) | 37 | 12.458, 107.509 | Kratie |
| 1850 | nguyen-hanedani | kamboc-kralligi (kirinti) | 37 | 12.458, 107.509 | Kratie |
| 1914 | alman-guneybati-afrikasi | ingiltere (kirinti) | 37 | -18.045, 22.442 | Shakawe |
| 1914 | fransiz-cinhindi | kamboc-kralligi (kirinti) | 37 | 12.458, 107.509 | Kratie |
| 1900 | alman-guneybati-afrikasi | ingiltere (kirinti) | 37 | -18.045, 22.442 | Shakawe |
| 1900 | fransiz-cinhindi | kamboc-kralligi (kirinti) | 37 | 12.458, 107.509 | Kratie |
| 1900 | portekiz-angola | kongo-serbest-devleti (kirinti) | 37 | -11.104, 22.858 | Kazombo |
| 1930 | fransiz-cinhindi | kamboc-kralligi (kirinti) | 37 | 12.458, 107.509 | Kratie |
| 2000 | vietnam-sosyalist-cumhuriyeti | kamboc-kralligi (kirinti) | 37 | 12.458, 107.509 | Kratie |
| 1453 | mogulistan | mogulistan (bosluk) | 36 | 38.537, 75.841 | Taşkurgan (Sarıkol) |
| 1657 | yarkent-hanligi | yarkent-hanligi (bosluk) | 36 | 38.537, 75.841 | Taşkurgan (Sarıkol) |
| 1914 | alman-guneybati-afrikasi | ingiltere (kirinti) | 36 | -20.987, 20.908 | Ganzi (Ghanzi) |
| 1914 | kolombiya-cumhuriyeti | ekvador-cumhuriyeti (bosluk) | 36 | 0.538, -79.219 | Quito |
| 1900 | alman-guneybati-afrikasi | ingiltere (kirinti) | 36 | -20.987, 20.908 | Ganzi (Ghanzi) |
| 1900 | kolombiya-cumhuriyeti | ekvador-cumhuriyeti (bosluk) | 36 | 0.538, -79.219 | Quito |
| 1930 | kolombiya-cumhuriyeti | ekvador-cumhuriyeti (bosluk) | 36 | 0.538, -79.219 | Quito |
| 2000 | kolombiya-cumhuriyeti | ekvador-cumhuriyeti (bosluk) | 36 | 0.538, -79.219 | Quito |
| 2000 | cin-halk-cumhuriyeti | cin-halk-cumhuriyeti (hat-dayama) | 35 | 47.997, 89.537 | Altay (Şara Sume) |
| 1914 | abd | kanada (kirinti) | 35 | 49.326, -95.623 | Pembina |
| 1900 | abd | kanada (kirinti) | 35 | 49.326, -95.623 | Pembina |
| 1914 | alman-guneybati-afrikasi | ingiltere (kirinti) | 35 | -18.037, 22.486 | Shakawe |
| 1900 | alman-guneybati-afrikasi | ingiltere (kirinti) | 35 | -18.037, 22.486 | Shakawe |
| 1914 | hollanda-guyanasi | ingiliz-guyanasi (kirinti) | 34 | 4.179, -57.966 | Kapsama 345 · Yukarı Essequibo |
| 1900 | hollanda-guyanasi | oyana-trio-halklari (kirinti) | 34 | 4.179, -57.966 | Kapsama 345 · Yukarı Essequibo |
| 1930 | hollanda-guyanasi | ingiliz-guyanasi (kirinti) | 34 | 4.179, -57.966 | Kapsama 345 · Yukarı Essequibo |
| 1900 | guney-konu-kanal-halklari | guney-konu-kanal-halklari (kirinti) | 34 | -49.01, -74.426 | Beyan G48.5 B75.5 |
| 1453 | le-hanedani | campa (kirinti) | 34 | 15.684, 107.453 | Huế (Phú Xuân) |
| 1930 | ingiltere | portekiz-mozambik (kirinti) | 34 | -13.952, 35.208 | Mangoçi |
| 1850 | isvec | finlandiya-buyuk-dukaligi (kirinti) | 34 | 66.015, 23.797 | Tornio |
| 1914 | isvec | finlandiya-buyuk-dukaligi (kirinti) | 34 | 66.015, 23.797 | Tornio |
| 1900 | isvec | finlandiya-buyuk-dukaligi (kirinti) | 34 | 66.015, 23.797 | Tornio |
| 1930 | sili-cumhuriyeti | arjantin-cumhuriyeti (kirinti) | 33 | -52.32, -68.5 | Beyan G51.5 B69.5 |
| 1914 | ingiliz-nyasaland | portekiz-mozambik (kirinti) | 33 | -12.584, 34.774 | Nkhotakota (Cumbe) |
| 1900 | ingiliz-nyasaland | portekiz-mozambik (kirinti) | 33 | -12.584, 34.774 | Nkhotakota (Cumbe) |
| 1930 | ingiliz-nyasaland | portekiz-mozambik (kirinti) | 33 | -12.584, 34.774 | Nkhotakota (Cumbe) |
| 2000 | malavi | mozambik (kirinti) | 33 | -12.584, 34.774 | Nkhotakota (Cumbe) |
| 1453 | inuit | dene (bosluk) | 33 | 69.48, -139.101 | Qikiqtaruk (Herschel Adası) |
| 1657 | inuit | dene (bosluk) | 33 | 69.48, -139.101 | Qikiqtaruk (Herschel Adası) |
| 1850 | inuit | inuit (kirinti) | 33 | 69.48, -139.101 | Qikiqtaruk (Herschel Adası) |
| 1914 | abd | kanada (bosluk) | 33 | 69.48, -139.101 | Qikiqtaruk (Herschel Adası) |
| 1900 | abd | kanada (bosluk) | 33 | 69.48, -139.101 | Qikiqtaruk (Herschel Adası) |
| 1930 | abd | kanada (bosluk) | 33 | 69.48, -139.101 | Qikiqtaruk (Herschel Adası) |
| 2000 | abd | kanada (bosluk) | 33 | 69.48, -139.101 | Qikiqtaruk (Herschel Adası) |
| 1657 | portekiz | qing-hanedani (kirinti) | 32 | 21.995, 113.199 | Makao (Macau) |
| 1850 | portekiz | qing-hanedani (kirinti) | 32 | 21.995, 113.199 | Makao (Macau) |
| 1914 | ingiltere | ingiliz-guney-rodezya (kirinti) | 32 | -17.98, 25.527 | Victoria Falls |
| 1914 | makao-portekiz | cin-cumhuriyeti (kirinti) | 32 | 21.995, 113.199 | Makao (Macau) |
| 1900 | makao-portekiz | qing-hanedani (kirinti) | 32 | 21.995, 113.199 | Makao (Macau) |
| 1930 | ingiltere | ingiliz-guney-rodezya (kirinti) | 32 | -17.98, 25.527 | Victoria Falls |
| 1914 | fransiz-ekvator-afrikasi | fransa-cumhuriyet (kirinti) | 32 | -0.585, 17.639 | Mbandaka |
| 1930 | ingiltere | portekiz-mozambik (kirinti) | 32 | -13.687, 34.974 | Licinga |
| 1930 | ingiltere | portekiz-mozambik (kirinti) | 32 | -13.623, 34.869 | Licinga |
| 1914 | brezilya-cumhuriyeti | bolivya-cumhuriyeti (kirinti) | 32 | -13.139, -65.178 | Santa Ana del Yacuma |
| 1900 | brezilya-cumhuriyeti | bolivya-cumhuriyeti (kirinti) | 32 | -13.139, -65.178 | Santa Ana del Yacuma |
| 1930 | brezilya-cumhuriyeti | bolivya-cumhuriyeti (kirinti) | 32 | -13.139, -65.178 | Santa Ana del Yacuma |
| 1930 | finlandiya | norvec (kirinti) | 32 | 68.637, 24.436 | Kautokeino |
| 2000 | brezilya-cumhuriyeti | bolivya-cumhuriyeti (kirinti) | 32 | -13.139, -65.178 | Santa Ana del Yacuma |
| 1930 | belcika-kongo | ingiltere (kirinti) | 31 | -6.413, 29.88 | Moba |
| 2000 | kongo-kinsasa | tanzanya (kirinti) | 31 | -6.413, 29.88 | Moba |
| 2000 | birlesik-arap-emirlikleri | umman (kirinti) | 31 | 24.7, 56.464 | Suhâr |
| 1914 | alman-guneybati-afrikasi | ingiltere (kirinti) | 30 | -21.97, 20.967 | Ganzi (Ghanzi) |
| 1900 | alman-guneybati-afrikasi | ingiltere (kirinti) | 30 | -21.97, 20.967 | Ganzi (Ghanzi) |
| 1930 | ingiltere | portekiz-mozambik (kirinti) | 30 | -13.729, 35.075 | Licinga |
| 2000 | tacikistan | ozbekistan (kirinti) | 30 | 40.985, 70.598 | Hokand |
| 1657 | kandy | hollanda-seylani (kirinti) | 30 | 6.13, 81.1 | Gampola |
| 1914 | rusya | cin-cumhuriyeti (koridor) | 30 | 47.656, 86.913 | Altay (Şara Sume) |
| 1900 | rusya | qing-hanedani (bosluk) | 30 | 47.656, 86.913 | Altay (Şara Sume) |
| 1930 | venezuela-cumhuriyeti | kolombiya-cumhuriyeti (kirinti) | 30 | 9.245, -73.321 | Valledupar |
| 1930 | misir-kralligi | misir-kralligi (kirinti) | 30 | 28.696, 34.797 | Nuveybi |
| 2000 | venezuela-cumhuriyeti | kolombiya-cumhuriyeti (kirinti) | 30 | 9.245, -73.321 | Valledupar |
| 1914 | fransiz-ekvator-afrikasi | belcika-kongo (kirinti) | 30 | -0.626, 17.625 | Mbandaka |
| 2000 | cin-halk-cumhuriyeti | cin-halk-cumhuriyeti (hat-dayama) | 29 | 28.293, 85.344 | Katmandu |
| 1930 | almanya | isvicre (kirinti) | 29 | 47.582, 9.309 | Konstanz |
| 1914 | ingiltere | ingiliz-guney-rodezya (kirinti) | 29 | -16.462, 28.815 | Karoi |
| 1930 | ingiltere | ingiliz-guney-rodezya (kirinti) | 29 | -16.462, 28.815 | Karoi |
| 2000 | iran | turkmenistan (kirinti) | 29 | 37.449, 53.911 | Esterâbâd (Gürgân) |
| 1914 | arjantin-cumhuriyeti | arjantin-cumhuriyeti (kirinti) | 29 | -50.401, -73.023 | Beyan G50.4 B74.3 |
| 1900 | arjantin-cumhuriyeti | arjantin-cumhuriyeti (kirinti) | 29 | -50.401, -73.023 | Beyan G50.4 B74.3 |
| 1930 | arjantin-cumhuriyeti | arjantin-cumhuriyeti (paylasim) | 29 | -50.401, -73.023 | Beyan G50.4 B74.3 |
| 2000 | arjantin-cumhuriyeti | arjantin-cumhuriyeti (paylasim) | 29 | -50.401, -73.023 | Beyan G50.4 B74.3 |
| 1850 | finlandiya-buyuk-dukaligi | rusya (kirinti) | 29 | 68.551, 22.097 | Karesuando |
| 1914 | finlandiya-buyuk-dukaligi | rusya (kirinti) | 29 | 68.551, 22.097 | Karesuando |
| 1900 | finlandiya-buyuk-dukaligi | rusya (kirinti) | 29 | 68.551, 22.097 | Karesuando |
| 1900 | oyana-trio-halklari | oyana-trio-halklari (hat-dayama) | 29 | 5.452, -57.208 | New Amsterdam (Berbice) |
| 1850 | guney-konu-kanal-halklari | guney-konu-kanal-halklari (bosluk) | 29 | -51.681, -72.591 | Puerto Natales |
| 1900 | arjantin-cumhuriyeti | guney-konu-kanal-halklari (paylasim) | 29 | -46.521, -72.306 | Beyan G46.5 B71.5 |
| 1657 | cungar | kazak-hanligi (bosluk) | 28 | 50.167, 77.299 | Karkaralinsk (Karkaralı) |
| 2000 | azerbaycan-cumhuriyeti | sovyet-rusya (kirinti) | 28 | 41.803, 48.359 | Derbend |
| 2000 | tanzanya | kenya (kirinti) | 28 | -4.63, 39.222 | Tanga |
| 1850 | ingiliz-kuzey-amerika | dene (kirinti) | 28 | 66.494, -123.056 | Déline (Fort Franklin, Büyük Ayı Gölü) |
| 1914 | kanada | dene (kirinti) | 28 | 66.494, -123.056 | Déline (Fort Franklin, Büyük Ayı Gölü) |
| 1900 | kanada | dene (kirinti) | 28 | 66.494, -123.056 | Déline (Fort Franklin, Büyük Ayı Gölü) |
| 1914 | ingiltere | ingiliz-kuzey-rodezya (kirinti) | 28 | -15.632, 29.771 | Rufunsa |
| 1930 | ingiltere | ingiliz-kuzey-rodezya (kirinti) | 28 | -15.632, 29.771 | Rufunsa |
| 2000 | katar | suudi-arabistan (kirinti) | 28 | 25.013, 50.622 | Katar Yarımadası (iç, dolgu) |
| 1453 | haudenosaunee | vendat (kirinti) | 28 | 43.991, -77.97 | York (Toronto) |
| 1657 | haudenosaunee | fransa (kirinti) | 28 | 43.991, -77.97 | York (Toronto) |
| 1930 | ingiliz-togoland | fransiz-togo (kirinti) | 28 | 6.125, 1.174 | Lomé |
| 1850 | abd | ingiliz-kuzey-amerika (kirinti) | 28 | 43.991, -77.97 | York (Toronto) |
| 1914 | abd | kanada (kirinti) | 28 | 43.991, -77.97 | York (Toronto) |
| 1900 | abd | kanada (kirinti) | 28 | 43.991, -77.97 | York (Toronto) |
| 1900 | portekiz-angola | kongo-kralligi (kirinti) | 28 | -5.943, 13.579 | Matadi |
| 1930 | abd | kanada (kirinti) | 28 | 43.991, -77.97 | York (Toronto) |
| 2000 | abd | kanada (kirinti) | 28 | 43.991, -77.97 | York (Toronto) |
| 1930 | brezilya-cumhuriyeti | venezuela-cumhuriyeti (koridor) | 27 | 2.713, -64.827 | Kapsama 345 · Roraima kuzeybatısı |
| 2000 | brezilya-cumhuriyeti | venezuela-cumhuriyeti (koridor) | 27 | 2.713, -64.827 | Kapsama 345 · Roraima kuzeybatısı |
| 2000 | kanada | abd (kirinti) | 27 | 67.761, -142.9 | Vashrąįį K'ǫǫ (Arctic Village) |
| 1850 | ingiliz-kuzey-amerika | ingiliz-kuzey-amerika (bosluk) | 27 | 62.094, -112.493 | Łutsël K'é (Snowdrift, Büyük Köle Gölü doğusu) |
| 1914 | abd | kuba-cumhuriyeti (kirinti) | 27 | 19.935, -75.202 | Santiago de Cuba |
| 1914 | afganistan | cin-cumhuriyeti (kirinti) | 27 | 37.02, 74.862 | Taşkurgan (Sarıkol) |
| 1914 | ingiliz-nyasaland | alman-dogu-afrikasi (kirinti) | 27 | -10.071, 34.539 | Karonga |
| 1900 | afganistan | qing-hanedani (kirinti) | 27 | 37.02, 74.862 | Taşkurgan (Sarıkol) |
| 1900 | ingiliz-nyasaland | alman-dogu-afrikasi (kirinti) | 27 | -10.071, 34.539 | Karonga |
| 1930 | ingiltere | guneybati-afrika-mandasi (kirinti) | 27 | -17.518, 24.571 | Seşeke (Sesheke) |
| 1930 | afganistan | cin-cumhuriyeti (kirinti) | 27 | 37.02, 74.862 | Taşkurgan (Sarıkol) |
| 1850 | isvec | finlandiya-buyuk-dukaligi (kirinti) | 27 | 66.091, 23.754 | Tornio |
| 1914 | isvec | finlandiya-buyuk-dukaligi (kirinti) | 27 | 66.091, 23.754 | Tornio |
| 1900 | isvec | finlandiya-buyuk-dukaligi (kirinti) | 27 | 66.091, 23.754 | Tornio |
| 2000 | togo | dahomey-benin (kirinti) | 27 | 10.822, 1.081 | Djougou |
| 1930 | ingiliz-nyasaland | portekiz-mozambik (kirinti) | 26 | -13.68, 34.953 | Licinga |
| 1914 | fransiz-ekvator-afrikasi | fransa-cumhuriyet (kirinti) | 26 | 2.886, 18.447 | İmpfondo |
| 1930 | ingiltere | portekiz-mozambik (kirinti) | 26 | -13.912, 35.191 | Mangoçi |
| 1850 | isvec | finlandiya-buyuk-dukaligi (kirinti) | 26 | 65.968, 23.845 | Tornio |
| 1850 | inuit | ingiliz-kuzey-amerika (kirinti) | 26 | 56.7, -76.494 | Kuujjuarapik (Great Whale River) |
| 1914 | isvec | finlandiya-buyuk-dukaligi (kirinti) | 26 | 65.968, 23.845 | Tornio |
| 1900 | isvec | finlandiya-buyuk-dukaligi (kirinti) | 26 | 65.968, 23.845 | Tornio |
| 1930 | cin-cumhuriyeti | tibet-ganden-phodrang (kirinti) | 26 | 29.24, 99.093 | Kapsama 357 · Markam çevresi |
| 1850 | ingiliz-kuzey-amerika | inuit (kirinti) | 25 | 56.813, -62.155 | Nain (Labrador) |
| 1900 | fransa-cumhuriyet | fransa-cumhuriyet (hat-dayama) | 25 | 2.256, 11.376 | Kribi |
| 1900 | arjantin-cumhuriyeti | arjantin-cumhuriyeti (paylasim) | 25 | -51.681, -72.591 | Puerto Natales |
| 1453 | orissa | bengal-sultanligi (kirinti) | 25 | 21.769, 88.088 | Kalküta |
| 1914 | almanya | cin-cumhuriyeti (kirinti) | 25 | 35.948, 120.233 | Qingdao (Tsingtau) |
| 1914 | burundi | belcika-kongo (kirinti) | 25 | -3.695, 29.124 | Uvira |
| 1900 | almanya | qing-hanedani (kirinti) | 25 | 35.948, 120.233 | Qingdao (Tsingtau) |
| 1900 | burundi | kongo-serbest-devleti (kirinti) | 25 | -3.695, 29.124 | Uvira |
| 1930 | belcika | belcika-kongo (kirinti) | 25 | -3.695, 29.124 | Uvira |
| 2000 | burundi-cumhuriyeti | kongo-kinsasa (kirinti) | 25 | -3.695, 29.124 | Uvira |
| 2000 | slovakya | ukrayna (kirinti) | 25 | 49.113, 22.324 | Ungvár (Uzhhorod) |
| 2000 | burundi-cumhuriyeti | ruanda-cumhuriyeti (kirinti) | 25 | -2.732, 30.449 | Nyanza (Ruanda) |
| 1914 | liberya | fransa-cumhuriyet (kirinti) | 24 | 8.46, -9.678 | Macenta |
| 1930 | liberya | fransa-cumhuriyet (kirinti) | 24 | 8.46, -9.678 | Macenta |
| 1930 | ingiltere | ingiliz-nyasaland (kirinti) | 24 | -14.416, 35.59 | Mangoçi |
| 1914 | tunus-beyligi-fransiz | italya (kirinti) | 24 | 30.34, 9.54 | Bordj Messouda |
| 1930 | fransa-cumhuriyet | belcika-kongo (kirinti) | 24 | -4.748, 14.862 | Mbanza-Ngungu (Thysville) |
| 1900 | guney-konu-kanal-halklari | guney-konu-kanal-halklari (bosluk) | 24 | -46.901, -72.988 | Beyan G46.5 B71.5 |
| 2000 | afganistan | afganistan (hat-dayama) | 24 | 35.132, 71.572 | Saidu Sharif |
| 1850 | isvec | finlandiya-buyuk-dukaligi (kirinti) | 23 | 66.867, 23.751 | Rovaniemi |
| 1914 | isvec | finlandiya-buyuk-dukaligi (kirinti) | 23 | 66.867, 23.751 | Rovaniemi |
| 1900 | isvec | finlandiya-buyuk-dukaligi (kirinti) | 23 | 66.867, 23.751 | Rovaniemi |
| 1930 | ingiliz-nyasaland | ingiltere (kirinti) | 23 | -14.669, 35.735 | Mangoçi |
| 2000 | birlesik-arap-emirlikleri | katar (kirinti) | 23 | 24.629, 51.207 | Ghuwaifat |
| 2000 | urdun-emirligi | israil-devleti (kirinti) | 23 | 29.685, 34.908 | Akabe |
| 1930 | ingiliz-nyasaland | portekiz-mozambik (kirinti) | 23 | -13.654, 34.917 | Licinga |
| 2000 | kongo-kinsasa | kongo-brazzaville (kirinti) | 23 | -4.055, 15.546 | Malebo Havuzu (Teke) |
| 1914 | venezuela-cumhuriyeti | venezuela-cumhuriyeti (kirinti) | 22 | 10.46, -62.851 | Chaguaramas |
| 1914 | hollanda-guyanasi | brezilya-cumhuriyeti (kirinti) | 22 | 1.877, -55.955 | Beyan K1.5 B54.5 |
| 1930 | venezuela-cumhuriyeti | venezuela-cumhuriyeti (kirinti) | 22 | 10.46, -62.851 | Chaguaramas |
| 2000 | venezuela-cumhuriyeti | venezuela-cumhuriyeti (kirinti) | 22 | 10.46, -62.851 | Chaguaramas |
| 2000 | estonya-cumhuriyeti-yeniden | finlandiya (kirinti) | 22 | 60.413, 26.575 | Helsinki |
| 2000 | surinam | brezilya-cumhuriyeti (kirinti) | 22 | 1.877, -55.955 | Beyan K1.5 B54.5 |
| 2000 | pakistan | pakistan (hat-dayama) | 22 | 36.928, 75.265 | Taşkurgan (Sarıkol) |
| 1228 | zengi-musul | abbasi (kirinti) | 22 | 34.157, 43.063 | Hît |
| 1914 | cin-cumhuriyeti | rusya (kirinti) | 21 | 53.027, 125.643 | Albazin |
| 1900 | qing-hanedani | rusya (kirinti) | 21 | 53.027, 125.643 | Albazin |
| 1930 | almanya | isvicre (kirinti) | 21 | 47.553, 9.362 | St. Gallen |
| 2000 | cin-halk-cumhuriyeti | cin-halk-cumhuriyeti (hat-dayama) | 21 | 53.028, 125.642 | Albazin |
| 1930 | ingiltere | belcika-kongo (kirinti) | 21 | -5.268, 29.161 | Ucici (Ujiji) |
| 2000 | tanzanya | kongo-kinsasa (kirinti) | 21 | -5.268, 29.161 | Ucici (Ujiji) |
| 1914 | ingiliz-malaya | siyam-chakri (kirinti) | 21 | 6.223, 101.071 | Yarang (Pattani) |
| 1914 | japon-kore | cin-cumhuriyeti (kirinti) | 21 | 42.173, 128.854 | Kyongsong (Gyeongseong) |
| 1914 | alman-dogu-afrikasi | belcika-kongo (kirinti) | 21 | -5.268, 29.161 | Ucici (Ujiji) |
| 1900 | alman-dogu-afrikasi | kongo-serbest-devleti (kirinti) | 21 | -5.268, 29.161 | Ucici (Ujiji) |
| 2000 | brezilya-cumhuriyeti | paraguay-cumhuriyeti (kirinti) | 21 | -22.111, -57.894 | Lengua misyonu (Paraguay Chaco) |
| 1914 | fransiz-ekvator-afrikasi | belcika-kongo (kirinti) | 21 | -4.86, 13.399 | Matadi |
| 1900 | rusya | buhara (kirinti) | 21 | 37.114, 71.441 | Horog (Khorog) |
| 2000 | finlandiya | isvec (kirinti) | 21 | 59.836, 18.961 | Eckerö |
| 1914 | rusya | isvec (kirinti) | 21 | 68.665, 23.033 | Karesuando |
| 1914 | hollanda-guyanasi | ingiliz-guyanasi (kirinti) | 21 | 4.842, -57.844 | Linden (Guyana) |
| 1900 | hollanda-guyanasi | ingiliz-guyanasi (kirinti) | 21 | 4.842, -57.844 | Linden (Guyana) |
| 1930 | finlandiya | isvec (kirinti) | 21 | 68.665, 23.033 | Karesuando |
| 1930 | hollanda-guyanasi | ingiliz-guyanasi (kirinti) | 21 | 4.842, -57.844 | Linden (Guyana) |
| 1930 | ingiliz-nyasaland | portekiz-mozambik (kirinti) | 21 | -13.694, 34.997 | Licinga |
| 2000 | finlandiya | isvec (kirinti) | 21 | 68.665, 23.033 | Karesuando |
| 1850 | ingiliz-kuzey-amerika | ingiliz-kuzey-amerika (kirinti) | 20 | 69.073, -135.083 | Kittigazuit (Mackenzie İnuitleri) |
| 1850 | nuxalk | ingiliz-kuzey-amerika (kirinti) | 20 | 52.262, -127.614 | Bella Bella (Fort McLoughlin) |
| 1914 | ingiliz-guney-rodezya | portekiz-mozambik (kirinti) | 20 | -20.409, 32.758 | Massangena |
| 1657 | portekiz | portekiz (paylasim) | 20 | -8.786, 120.205 | Waingapu (Sumba) |
| 1850 | portekiz | portekiz (kirinti) | 20 | -8.786, 120.205 | Waingapu (Sumba) |
| 1850 | ingiliz-kuzey-amerika | kri (kirinti) | 20 | 55.22, -103.002 | Pukatawagan |
| 1914 | hollanda-guyanasi | ingiliz-guyanasi (kirinti) | 20 | 4.81, -57.873 | Linden (Guyana) |
| 1914 | fransiz-ekvator-afrikasi | belcika-kongo (kirinti) | 20 | 4.248, 21.89 | Yakoma |
| 1900 | hollanda-guyanasi | ingiliz-guyanasi (kirinti) | 20 | 4.81, -57.873 | Linden (Guyana) |
| 1930 | hollanda-guyanasi | ingiliz-guyanasi (kirinti) | 20 | 4.81, -57.873 | Linden (Guyana) |
| 1900 | bati-avustralya | pilbara-murchison-aborijin (paylasim) | 20 | -26.203, 113.711 | Carnarvon |
| 2000 | yukari-volta-burkina | gana (kirinti) | 20 | 9.655, -2.762 | Buna (Bouna) |
| 1914 | fransa-cumhuriyet | fransiz-ekvator-afrikasi (kirinti) | 20 | -3.347, 16.202 | Bandundu |
| 1914 | belcika-kongo | alman-dogu-afrikasi (kirinti) | 19 | -5.969, 29.871 | Kalemie |
| 1900 | kongo-serbest-devleti | alman-dogu-afrikasi (kirinti) | 19 | -5.969, 29.871 | Kalemie |
| 1900 | ingiltere | alman-guneybati-afrikasi (kirinti) | 19 | -18.351, 21.018 | Dirico |
| 1900 | oyana-trio-halklari | ingiliz-guyanasi (kirinti) | 19 | 4.81, -57.902 | Linden (Guyana) |
| 1914 | habesistan | italya (kirinti) | 19 | 12.171, 42.164 | Tacûra |
| 1900 | habesistan | fransa-cumhuriyet (kirinti) | 19 | 12.171, 42.164 | Tacûra |
| 1930 | ingiltere | portekiz-mozambik (kirinti) | 19 | -13.7, 35.018 | Licinga |
| 1850 | habsburg | avusturya (kirinti) | 19 | 45.897, 8.893 | Lugano |
| 1930 | belcika-kongo | ingiltere (bosluk) | 19 | -5.967, 29.873 | Kalemie |
| 2000 | kongo-kinsasa | tanzanya (bosluk) | 19 | -5.967, 29.873 | Kalemie |
| 2000 | azerbaycan-cumhuriyeti | daglik-karabag (kirinti) | 19 | 39.497, 47.429 | Hadrut |
| 2000 | gine | senegal (kirinti) | 19 | 13.166, -13.368 | Tambacounda |
| 2000 | akrotiri-dekelya | kktc (kirinti) | 19 | 35.089, 33.894 | Magosa |
| 1657 | ingiltere | abenaki (kirinti) | 19 | 44.352, -68.509 | Pemaquid |
| 1914 | belcika-kongo | ingiliz-uganda-himayesi (kirinti) | 19 | 1.216, 30.734 | Bunia |
| 1900 | kongo-serbest-devleti | ingiliz-uganda-himayesi (kirinti) | 19 | 1.216, 30.734 | Bunia |
| 1930 | belcika-kongo | ingiliz-uganda-himayesi (kirinti) | 19 | 1.216, 30.734 | Bunia |
| 2000 | kongo-kinsasa | uganda (kirinti) | 19 | 1.216, 30.734 | Bunia |
| 1900 | arjantin-cumhuriyeti | arjantin-cumhuriyeti (bosluk) | 18 | -34.1, -69.851 | Rancagua |
| 2000 | nijer | cezayir (kirinti) | 18 | 23.736, 10.827 | Gât |
| 1914 | arjantin-cumhuriyeti | sili-cumhuriyeti (kirinti) | 18 | -34.094, -69.85 | Rancagua |
| 2000 | ruanda-cumhuriyeti | tanzanya (kirinti) | 18 | -1.222, 30.524 | Nkurungu |
| 2000 | libya-cumhuriyet-cemahiriye | cezayir (kirinti) | 18 | 23.713, 10.723 | Gât |
| 1914 | alman-guneybati-afrikasi | portekiz-angola (kirinti) | 18 | -17.719, 22.244 | Bagani |
| 2000 | arnavutluk | yunanistan (kirinti) | 18 | 40.818, 21.039 | Resen |
| 1850 | qing-hanedani | qing-hanedani (hat-dayama) | 18 | 53.156, 120.688 | Gorbitsa (Gorbiçenskaya) |
| 2000 | suudi-arabistan | birlesik-arap-emirlikleri (kirinti) | 18 | 22.772, 54.984 | Kapsama 425 · Umman Zahire güneybatısı |
| 1228 | milano-dukaligi | como-komunu (kirinti) | 18 | 46.089, 8.768 | Locarno |
| 1453 | le-hanedani | lan-xang (koridor) | 18 | 18.672, 104.124 | Xieng Khouang |
| 1657 | hollanda | haudenosaunee (kirinti) | 18 | 44.145, -73.448 | Kahnawake |
| 1657 | le-hanedani | lan-xang (koridor) | 18 | 18.672, 104.124 | Xieng Khouang |
| 1850 | abd | abd (bosluk) | 18 | 29.198, -100.758 | Ciudad Acuña (Las Vacas) |
| 1900 | abd | abd (bosluk) | 18 | 29.198, -100.758 | Ciudad Acuña (Las Vacas) |
| 2000 | nijer | nijerya (kirinti) | 18 | 11.439, 4.096 | Gaya |
| 2000 | gurcistan-cumhuriyeti | azerbaycan-cumhuriyeti (kirinti) | 18 | 41.263, 45.325 | Kazah (Qazax) |
| 2000 | vietnam-sosyalist-cumhuriyeti | laos-demokratik-halk-cumhuriyeti (kirinti) | 18 | 18.672, 104.124 | Xieng Khouang |
| 1850 | el-salvador-cumhuriyeti | nikaragua-cumhuriyeti (kirinti) | 18 | 12.946, -87.352 | La Unión (El Salvador) |
| 1914 | portekiz-mozambik | ingiliz-guney-rodezya (kirinti) | 18 | -15.928, 30.608 | Zumbo |
| 1900 | el-salvador-cumhuriyeti | nikaragua-cumhuriyeti (kirinti) | 18 | 12.946, -87.352 | La Unión (El Salvador) |
| 1930 | el-salvador-cumhuriyeti | nikaragua-cumhuriyeti (kirinti) | 18 | 12.946, -87.352 | La Unión (El Salvador) |
| 1930 | ingiliz-nyasaland | portekiz-mozambik (kirinti) | 18 | -13.797, 35.126 | Licinga |
| 1930 | ingiliz-nyasaland | ingiltere (kirinti) | 18 | -9.9, 34.441 | Karonga |
| 2000 | peru-cumhuriyeti | peru-cumhuriyeti (bosluk) | 18 | -4.64, -78.775 | Loja |
| 2000 | malavi | tanzanya (kirinti) | 18 | -9.9, 34.441 | Karonga |
| 1850 | abd | ingiliz-kuzey-amerika (kirinti) | 18 | 44.028, -77.743 | Fort Frontenac (Kingston) |
| 1914 | abd | kanada (kirinti) | 18 | 44.028, -77.743 | Fort Frontenac (Kingston) |
| 1900 | abd | kanada (kirinti) | 18 | 44.028, -77.743 | Fort Frontenac (Kingston) |
| 1930 | abd | kanada (kirinti) | 18 | 44.028, -77.743 | Fort Frontenac (Kingston) |
| 2000 | abd | kanada (kirinti) | 18 | 44.028, -77.743 | Fort Frontenac (Kingston) |
| 1850 | dene | dene (paylasim) | 17 | 60.259, -152.64 | Kenai (Nikolayevskiy Redut) |
| 1850 | ingiliz-kuzey-amerika | inuit (kirinti) | 17 | 58.035, -63.19 | Hebron (Labrador) |
| 1930 | ingiliz-nyasaland | portekiz-mozambik (kirinti) | 17 | -13.615, 34.894 | Licinga |
| 1914 | rusya | norvec (kirinti) | 17 | 68.873, 21.131 | Kilpisjärvi |
| 1930 | ingiltere | portekiz-mozambik (kirinti) | 17 | -13.817, 35.137 | Licinga |
| 1914 | portekiz | hollanda-dogu-hint (kirinti) | 17 | -9.655, 124.322 | Noemuti |
| 1850 | finlandiya-buyuk-dukaligi | rusya (kirinti) | 17 | 68.075, 23.43 | Karesuando |
| 1914 | finlandiya-buyuk-dukaligi | rusya (kirinti) | 17 | 68.075, 23.43 | Karesuando |
| 1900 | finlandiya-buyuk-dukaligi | rusya (kirinti) | 17 | 68.075, 23.43 | Karesuando |
| 2000 | finlandiya | sovyet-rusya (kirinti) | 17 | 60.544, 28.101 | Viipuri (Vyborg) |
| 1900 | bati-avustralya | pilbara-murchison-aborijin (kirinti) | 17 | -26.433, 113.892 | Murchison-Gascoyne iç kesimi 2 |
| 1850 | ingiliz-kuzey-amerika | inuit (paylasim) | 16 | 59.606, -63.973 | Killiniq (Port Burwell) |
| 1914 | belcika-kongo | fransiz-ekvator-afrikasi (kirinti) | 16 | -4.77, 14.386 | Mbanza-Ngungu (Thysville) |
| 1900 | fransa-cumhuriyet | fransa-cumhuriyet (hat-dayama) | 16 | -3.525, 16.113 | Malebo Havuzu (Teke) |
| 1453 | dene | dene (kirinti) | 16 | 50.162, -124.78 | Yuquot (Nootka Sound) |
| 1657 | ingiltere | iskocya (kirinti) | 16 | 58.519, -4.448 | Wick |
| 1657 | babur-imparatorlugu | racput (kirinti) | 16 | 23.652, 68.49 | Bhuc (Kutch) |
| 1850 | ingiliz-hindistani | racput (kirinti) | 16 | 23.648, 68.489 | Bhuc (Kutch) |
| 1914 | arjantin-cumhuriyeti | sili-cumhuriyeti (bosluk) | 16 | -41.77, -72.695 | Puerto Montt |
| 1914 | ingiliz-hindistani | racput (kirinti) | 16 | 23.648, 68.489 | Bhuc (Kutch) |
| 1900 | arjantin-cumhuriyeti | arjantin-cumhuriyeti (kirinti) | 16 | -41.77, -72.695 | Puerto Montt |
| 1900 | ingiliz-hindistani | racput (kirinti) | 16 | 23.648, 68.489 | Bhuc (Kutch) |
| 1930 | arjantin-cumhuriyeti | arjantin-cumhuriyeti (bosluk) | 16 | -41.77, -72.695 | Puerto Montt |
| 1930 | ingiliz-hindistani | racput (kirinti) | 16 | 23.648, 68.489 | Bhuc (Kutch) |
| 2000 | arjantin-cumhuriyeti | arjantin-cumhuriyeti (bosluk) | 16 | -41.77, -72.695 | Puerto Montt |
| 2000 | pakistan | hindistan-cumhuriyeti (kirinti) | 16 | 23.648, 68.489 | Bhuc (Kutch) |
| 2000 | fas | moritanya (paylasim) | 16 | 22.506, -16.413 | Villa Cisneros (Dahla) |
| 1228 | song | song (bosluk) | 16 | 33.417, 118.497 | Yangzhou |
| 1900 | ingiltere | guney-avustralya (bosluk) | 16 | -31.7, 139.046 | Port Augusta |
| 2000 | guyana | surinam (kirinti) | 16 | 4.574, -57.211 | Beyan K3.5 B56.5 |
| 1900 | ingiliz-hindistani | fransiz-cinhindi (kirinti) | 16 | 21.476, 101.095 | Muang Sing |
| 2000 | suudi-arabistan | irak-kralligi (kirinti) | 16 | 29.144, 46.518 | Kapsama 480 · Kuveyt batısı |
| 2000 | kazakistan | kirgizistan (kirinti) | 16 | 42.368, 71.092 | Çatkal vadisi (bölge) |
| 1850 | qing-hanedani | qing-hanedani (hat-dayama) | 16 | 41.557, 126.562 | Linjiang |
| 1850 | ingiliz-kuzey-amerika | inuit (kirinti) | 15 | 56.838, -62.403 | Nain (Labrador) |
| 1930 | finlandiya | norvec (kirinti) | 15 | 70.792, 27.295 | Tana bru |
| 2000 | finlandiya | norvec (kirinti) | 15 | 70.792, 27.295 | Tana bru |
| 1453 | irlanda | ingiltere (kirinti) | 15 | 51.481, -9.805 | Tralee |
| 1914 | rusya | isvec (kirinti) | 15 | 68.845, 22.294 | Kautokeino |
| 1930 | finlandiya | isvec (kirinti) | 15 | 68.845, 22.294 | Kautokeino |
| 2000 | finlandiya | isvec (kirinti) | 15 | 68.845, 22.294 | Kautokeino |
| 1914 | kanada | kri (kirinti) | 15 | 55.162, -82.65 | Fort Severn güneyi — Winisk |
| 1900 | kanada | kri (kirinti) | 15 | 55.162, -82.65 | Fort Severn güneyi — Winisk |
| 1930 | ingiltere | portekiz-mozambik (kirinti) | 15 | -13.884, 35.164 | Licinga |
| 1930 | kanada | kri (kirinti) | 15 | 55.162, -82.65 | Fort Severn güneyi — Winisk |
| 1850 | abd | ingiliz-kuzey-amerika (kirinti) | 15 | 43.697, -81.711 | Ossossané |
| 1914 | norvec | isvec (kirinti) | 15 | 59.237, 11.921 | Halden |
| 1914 | abd | kanada (kirinti) | 15 | 43.697, -81.711 | Ossossané |
| 1900 | abd | kanada (kirinti) | 15 | 43.697, -81.711 | Ossossané |
| 1930 | norvec | isvec (kirinti) | 15 | 59.237, 11.921 | Halden |
| 1930 | abd | kanada (kirinti) | 15 | 43.697, -81.711 | Ossossané |
| 2000 | norvec | isvec (kirinti) | 15 | 59.237, 11.921 | Halden |
| 2000 | abd | kanada (kirinti) | 15 | 43.697, -81.711 | Ossossané |
| 1930 | cekoslovakya | macaristan-naiplik (kirinti) | 14 | 48.019, 22.249 | Szatmár (Satu Mare) |
| 1930 | ingiliz-nyasaland | ingiltere (kirinti) | 14 | -14.659, 35.808 | Mangoçi |
| 1850 | ingiliz-kuzey-amerika | ingiliz-kuzey-amerika (bosluk) | 14 | 63.702, -111.574 | Łutsël K'é (Snowdrift, Büyük Köle Gölü doğusu) |
| 1228 | bizans | iznik-imparatorlugu (kirinti) | 14 | 37.997, 27.15 | Kuşadası |
| 1930 | ingiltere | portekiz-mozambik (kirinti) | 14 | -13.779, 35.113 | Licinga |
| 1930 | ingiliz-nyasaland | portekiz-mozambik (kirinti) | 14 | -13.759, 35.102 | Licinga |
| 1930 | fransa-cumhuriyet | ingiltere (kirinti) | 14 | 11.467, 43.295 | Cibûtî |
| 1850 | abd | mandan (kirinti) | 14 | 45.661, -100.38 | On-A-Slant (Mandan köyü) |
| 2000 | pakistan | pakistan (hat-dayama) | 14 | 36.979, 75.111 | Taşkurgan (Sarıkol) |
| 2000 | ekvator-ginesi | ekvator-ginesi (hat-dayama) | 14 | 1.036, 11.328 | Makoku (Makokou) |
| 1453 | kotte-krallik | seylan-sinhala (kirinti) | 14 | 6.779, 79.881 | Kotte (Sri Jayawardenapura Kotte) |
| 1850 | inuit | dene (kirinti) | 14 | 56.387, -132.101 | Wrangell (Redut Sv. Dionisiy) |
| 1914 | kanada | abd (bosluk) | 14 | 56.387, -132.101 | Wrangell (Redut Sv. Dionisiy) |
| 1914 | fransiz-ekvator-afrikasi | belcika-kongo (kirinti) | 14 | -0.81, 17.501 | Mbandaka |
| 1900 | kanada | kanada (kirinti) | 14 | 56.387, -132.101 | Wrangell (Redut Sv. Dionisiy) |
| 1930 | kanada | kanada (kirinti) | 14 | 56.387, -132.101 | Wrangell (Redut Sv. Dionisiy) |
| 1930 | portekiz-mozambik | ingiliz-nyasaland (kirinti) | 14 | -16.189, 35.56 | Blantyre |
| 2000 | kanada | abd (bosluk) | 14 | 56.387, -132.101 | Wrangell (Redut Sv. Dionisiy) |
| 1930 | ingiltere | portekiz-mozambik (kirinti) | 13 | -11.928, 35.091 | Nkhotakota (Cumbe) |
| 1930 | ingiliz-nyasaland | portekiz-mozambik (kirinti) | 13 | -13.707, 35.041 | Licinga |
| 2000 | tanzanya | mozambik (bosluk) | 13 | -11.928, 35.091 | Nkhotakota (Cumbe) |
| 1657 | hollanda-seylani | hollanda (kirinti) | 13 | 6.765, 79.886 | Kotte (Sri Jayawardenapura Kotte) |
| 1850 | kosta-rika-cumhuriyeti | kolombiya-cumhuriyeti (kirinti) | 13 | 8.808, -83.619 | Cartago (Kosta Rika) |
| 1914 | kosta-rika-cumhuriyeti | panama-cumhuriyeti (kirinti) | 13 | 8.808, -83.619 | Cartago (Kosta Rika) |
| 1900 | kosta-rika-cumhuriyeti | kolombiya-cumhuriyeti (kirinti) | 13 | 8.808, -83.619 | Cartago (Kosta Rika) |
| 1850 | el-salvador-cumhuriyeti | nikaragua-cumhuriyeti (kirinti) | 13 | 12.915, -87.349 | La Unión (El Salvador) |
| 1850 | ingiliz-kuzey-amerika | inuit (kirinti) | 13 | 57.308, -61.888 | Nain (Labrador) |
| 1900 | el-salvador-cumhuriyeti | nikaragua-cumhuriyeti (kirinti) | 13 | 12.915, -87.349 | La Unión (El Salvador) |
| 1930 | el-salvador-cumhuriyeti | nikaragua-cumhuriyeti (kirinti) | 13 | 12.915, -87.349 | La Unión (El Salvador) |
| 1657 | iskocya | ingiltere (kirinti) | 13 | 56.96, -5.85 | Iona (Hebridler) |
| 1850 | isvicre | avusturya (kirinti) | 13 | 45.882, 8.621 | Lugano |
| 1850 | uruguay-cumhuriyeti | arjantin-cumhuriyeti (kirinti) | 13 | -34.843, -57.892 | Colonia del Sacramento |
| 1914 | uruguay-cumhuriyeti | arjantin-cumhuriyeti (kirinti) | 13 | -34.843, -57.892 | Colonia del Sacramento |
| 1900 | uruguay-cumhuriyeti | arjantin-cumhuriyeti (kirinti) | 13 | -34.843, -57.892 | Colonia del Sacramento |
| 1930 | uruguay-cumhuriyeti | arjantin-cumhuriyeti (kirinti) | 13 | -34.843, -57.892 | Colonia del Sacramento |
| 1850 | ingiliz-kuzey-amerika | inuit (bosluk) | 13 | 60.259, -64.578 | Killiniq (Port Burwell) |
| 1914 | japon-kore | cin-cumhuriyeti (kirinti) | 13 | 42.129, 128.205 | Hyesan |
| 1850 | OSMANLI | kacar (kirinti) | 13 | 34.775, 46.137 | Hulvân (Hulwan) |
| 1914 | OSMANLI | kacar (kirinti) | 13 | 34.775, 46.138 | Hulvân (Hulwan) |
| 1900 | OSMANLI | kacar (kirinti) | 13 | 34.775, 46.137 | Hulvân (Hulwan) |
| 1930 | irak-kralligi | iran (kirinti) | 13 | 34.775, 46.138 | Hulvân (Hulwan) |
| 2000 | irak-kralligi | iran (kirinti) | 13 | 34.775, 46.138 | Hulvân (Hulwan) |
| 1850 | qing-hanedani | qing-hanedani (hat-dayama) | 13 | 52.634, 120.479 | Gorbitsa (Gorbiçenskaya) |
| 1914 | venezuela-cumhuriyeti | venezuela-cumhuriyeti (kirinti) | 13 | 10.383, -62.759 | Chaguaramas |
| 1914 | cin-cumhuriyeti | rusya (kirinti) | 13 | 52.632, 120.482 | Gorbitsa (Gorbiçenskaya) |
| 1900 | qing-hanedani | rusya (kirinti) | 13 | 52.632, 120.482 | Gorbitsa (Gorbiçenskaya) |
| 1930 | venezuela-cumhuriyeti | venezuela-cumhuriyeti (kirinti) | 13 | 10.383, -62.759 | Chaguaramas |
| 2000 | venezuela-cumhuriyeti | venezuela-cumhuriyeti (kirinti) | 13 | 10.383, -62.759 | Chaguaramas |
| 2000 | cin-halk-cumhuriyeti | cin-halk-cumhuriyeti (hat-dayama) | 13 | 52.634, 120.479 | Gorbitsa (Gorbiçenskaya) |
| 2000 | estonya-cumhuriyeti-yeniden | finlandiya (kirinti) | 12 | 60.428, 26.695 | Helsinki |
| 1657 | ingiltere | abenaki (kirinti) | 12 | 44.423, -67.987 | Pemaquid |
| 1850 | finlandiya-buyuk-dukaligi | rusya (kirinti) | 12 | 68.713, 21.503 | Kilpisjärvi |
| 1914 | finlandiya-buyuk-dukaligi | rusya (kirinti) | 12 | 68.713, 21.503 | Kilpisjärvi |
| 1914 | ingiliz-hindistani | fransiz-cinhindi (kirinti) | 12 | 21.476, 101.095 | Muang Sing |
| 1900 | finlandiya-buyuk-dukaligi | rusya (kirinti) | 12 | 68.713, 21.503 | Kilpisjärvi |
| 1930 | ingiliz-hindistani | fransiz-cinhindi (kirinti) | 12 | 21.476, 101.095 | Muang Sing |
| 1930 | iran | irak-kralligi (kirinti) | 12 | 30.562, 47.765 | Basra |
| 2000 | iran | irak-kralligi (kirinti) | 12 | 30.562, 47.765 | Basra |
| 1657 | qing-hanedani | hosut (kirinti) | 12 | 35.867, 102.329 | Leidu (Nianbo) |
| 1914 | ingiltere | ingiliz-guney-rodezya (kirinti) | 12 | -15.698, 29.495 | Rufunsa |
| 1930 | ingiltere | ingiliz-guney-rodezya (kirinti) | 12 | -15.698, 29.495 | Rufunsa |
| 1850 | nuxalk | ingiliz-kuzey-amerika (kirinti) | 12 | 52.008, -127.717 | Bella Bella (Fort McLoughlin) |
| 1914 | alman-dogu-afrikasi | burundi (kirinti) | 12 | -3.984, 29.44 | Bucumbura |
| 1914 | belcika-kongo | fransa-cumhuriyet (bosluk) | 12 | -1.463, 16.747 | Ovando |
| 1900 | kongo-serbest-devleti | fransa-cumhuriyet (bosluk) | 12 | -1.463, 16.747 | Ovando |
| 1900 | alman-dogu-afrikasi | burundi (kirinti) | 12 | -3.984, 29.44 | Bucumbura |
| 1930 | belcika-kongo | fransa-cumhuriyet (bosluk) | 12 | -1.463, 16.747 | Ovando |
| 1657 | ingiltere | abenaki (kirinti) | 12 | 44.443, -67.95 | Pemaquid |
| 1850 | dene | ingiliz-kuzey-amerika (kirinti) | 12 | 62.937, -110.636 | Łutsël K'é (Snowdrift, Büyük Köle Gölü doğusu) |
| 1850 | kalat-hanligi | kacar (kirinti) | 12 | 25.05, 61.839 | Çâhbahâr |
| 1900 | kalat-hanligi | kacar (kirinti) | 12 | 25.05, 61.839 | Çâhbahâr |
| 2000 | belarus | polonya (kirinti) | 12 | 53.675, 23.066 | Ełk |
| 2000 | moritanya | senegal (kirinti) | 12 | 14.729, -12.194 | Bakel |
| 1850 | sulu-sultanligi | sulu-sultanligi (bosluk) | 12 | 3.819, 117.75 | Tawau kıyısı (bölge) |
| 1914 | kuzey-borneo | hollanda-dogu-hint (kirinti) | 12 | 3.819, 117.75 | Tawau kıyısı (bölge) |
| 1914 | cin-cumhuriyeti | ingiliz-hindistani (kirinti) | 12 | 25.606, 97.96 | Myitkyina |
| 1900 | kuzey-borneo | hollanda-dogu-hint (kirinti) | 12 | 3.819, 117.75 | Tawau kıyısı (bölge) |
| 1900 | qing-hanedani | ingiliz-hindistani (kirinti) | 12 | 25.606, 97.96 | Myitkyina |
| 1930 | cin-cumhuriyeti | ingiliz-hindistani (kirinti) | 12 | 25.606, 97.96 | Myitkyina |
| 2000 | ingiliz-malaya | endonezya-cumhuriyeti (kirinti) | 12 | 3.819, 117.75 | Tawau kıyısı (bölge) |
| 1850 | isvicre | fransa-cumhuriyet (kirinti) | 12 | 46.155, 5.746 | Bellegarde-sur-Valserine |
| 1914 | isvicre | fransa-cumhuriyet (kirinti) | 12 | 46.155, 5.746 | Bellegarde-sur-Valserine |
| 1900 | isvicre | fransa-cumhuriyet (kirinti) | 12 | 46.155, 5.746 | Bellegarde-sur-Valserine |
| 1930 | isvicre | fransa-cumhuriyet (kirinti) | 12 | 46.155, 5.746 | Bellegarde-sur-Valserine |
| 2000 | endonezya-cumhuriyeti | papua-yeni-gine (kirinti) | 11 | -7.534, 143.79 | Daru |
| 1900 | guney-konu-kanal-halklari | guney-konu-kanal-halklari (paylasim) | 11 | -49.137, -74.397 | Beyan G48.5 B75.5 |
| 2000 | nijer | cezayir (kirinti) | 11 | 23.678, 10.593 | Gât |
| 1850 | venezuela-cumhuriyeti | kolombiya-cumhuriyeti (kirinti) | 11 | 11.634, -71.859 | Maracaibo |
| 1914 | ingiliz-nyasaland | alman-dogu-afrikasi (kirinti) | 11 | -10.347, 34.58 | Karonga |
| 1900 | ingiliz-nyasaland | alman-dogu-afrikasi (kirinti) | 11 | -10.347, 34.58 | Karonga |
| 1930 | suriye-lubnan-mandasi | irak-kralligi (kirinti) | 11 | 36.956, 42.422 | Mushara |
| 1930 | ingiliz-nyasaland | portekiz-mozambik (kirinti) | 11 | -13.564, 34.88 | Licinga |
| 1930 | ispanya | fransa-cumhuriyet (kirinti) | 11 | 20.491, -16.355 | La Agüera (La Güera) |
| 1657 | qing-hanedani | joseon (kirinti) | 11 | 42.579, 131.209 | Hunchun |
| 2000 | fas | moritanya (kirinti) | 11 | 20.504, -16.357 | La Agüera (La Güera) |
| 1850 | habsburg | macaristan-habsburg (kirinti) | 11 | 45.925, 22.963 | Sarmizegetusa |
| 1850 | kafkas-imamligi | rusya (kirinti) | 11 | 42.277, 47.461 | Hunzah |
| 1914 | isvicre | kimse (boş) | 11 | 46.555, 6.033 | Gex |
| 1900 | isvicre | kimse (boş) | 11 | 46.555, 6.033 | Gex |
| 1930 | isvicre | kimse (boş) | 11 | 46.555, 6.033 | Gex |
| 1930 | ingiliz-guyanasi | venezuela-cumhuriyeti (kirinti) | 11 | 8.075, -61.261 | Guasipati |
| 2000 | isvicre | kimse (boş) | 11 | 46.555, 6.033 | Gex |
| 1453 | benin-kralligi | nijer-deltasi (kirinti) | 11 | 4.967, 6.271 | Owerri |
| 1657 | benin-kralligi | nijer-deltasi (kirinti) | 11 | 4.956, 6.271 | Owerri |
| 1657 | fas | sadi (kirinti) | 11 | 31.573, -6.398 | Tinğîr |
| 1850 | benin-kralligi | nijer-deltasi (kirinti) | 11 | 4.967, 6.271 | Owerri |
| 1914 | alman-guneybati-afrikasi | portekiz-angola (kirinti) | 11 | -17.711, 22.289 | Bagani |
| 2000 | tanzanya | burundi-cumhuriyeti (kirinti) | 11 | -4.247, 29.565 | Ucici (Ujiji) |
| 1228 | irlanda | ingiltere (kirinti) | 10 | 51.536, -9.506 | Cork |
| 1453 | irlanda | ingiltere (kirinti) | 10 | 51.536, -9.506 | Cork |
| 2000 | misir-kralligi | suudi-arabistan (kirinti) | 10 | 28.897, 34.836 | Nuveybi |
| 2000 | birlesik-arap-emirlikleri | suudi-arabistan (kirinti) | 10 | 24.615, 51.427 | Ghuwaifat |
| 1657 | almanya | wurttemberg (kirinti) | 10 | 48.025, 8.887 | Konstanz |
| 1850 | isvicre | fransa-cumhuriyet (kirinti) | 10 | 46.554, 6.034 | Gex |
| 1930 | suud-ucuncu | idrisi-asir (kirinti) | 10 | 17.652, 42.063 | Ebha (Asir) |
| 1914 | norvec | isvec (kirinti) | 10 | 59.01, 11.894 | Halden |
| 1900 | oyana-trio-halklari | ingiliz-guyanasi (kirinti) | 10 | 4.401, -57.938 | Kapsama 345 · Yukarı Essequibo |
| 1930 | norvec | isvec (kirinti) | 10 | 59.01, 11.894 | Halden |
| 2000 | norvec | isvec (kirinti) | 10 | 59.01, 11.894 | Halden |
| 1914 | hollanda-guyanasi | ingiliz-guyanasi (kirinti) | 10 | 4.405, -57.923 | Kapsama 345 · Yukarı Essequibo |
| 1900 | hollanda-guyanasi | ingiliz-guyanasi (kirinti) | 10 | 4.405, -57.923 | Kapsama 345 · Yukarı Essequibo |
| 1930 | hollanda-guyanasi | ingiliz-guyanasi (kirinti) | 10 | 4.405, -57.923 | Kapsama 345 · Yukarı Essequibo |
| 1850 | cammu-kesmir | chamba (kirinti) | 10 | 33.2, 75.822 | Chamba |
| 1914 | cammu-kesmir | chamba (kirinti) | 10 | 33.2, 75.822 | Chamba |
| 1914 | cin-cumhuriyeti | rusya (kirinti) | 10 | 53.149, 120.683 | Gorbitsa (Gorbiçenskaya) |
| 1914 | belcika-kongo | alman-dogu-afrikasi (kirinti) | 10 | -7.274, 30.588 | Moba |
| 1900 | cammu-kesmir | chamba (kirinti) | 10 | 33.2, 75.822 | Chamba |
| 1900 | qing-hanedani | rusya (kirinti) | 10 | 53.149, 120.683 | Gorbitsa (Gorbiçenskaya) |
| 1930 | cammu-kesmir | chamba (kirinti) | 10 | 33.2, 75.822 | Chamba |
| 1930 | belcika-kongo | ingiltere (kirinti) | 10 | -7.274, 30.588 | Moba |
| 2000 | cin-halk-cumhuriyeti | cin-halk-cumhuriyeti (hat-dayama) | 10 | 53.149, 120.682 | Gorbitsa (Gorbiçenskaya) |
| 2000 | kongo-kinsasa | tanzanya (kirinti) | 10 | -7.274, 30.588 | Moba |
| 1453 | isvec-birlik-oncesi | novgorod (kirinti) | 10 | 65.193, 31.086 | Kem |
| 1657 | isvec | rusya (kirinti) | 10 | 65.193, 31.086 | Kem |
| 1850 | finlandiya-buyuk-dukaligi | rusya (kirinti) | 10 | 65.193, 31.086 | Kem |
| 1914 | finlandiya-buyuk-dukaligi | rusya (kirinti) | 10 | 65.193, 31.086 | Kem |
| 1914 | fransa-cumhuriyet | italya (kirinti) | 10 | 45.762, 7.003 | Kapsama 457 · Mont Blanc, İtalya yakası 2 |
| 1914 | siyam-chakri | fransiz-cinhindi (kirinti) | 10 | 20.393, 100.627 | Ban Houayxay |
| 1900 | finlandiya-buyuk-dukaligi | rusya (kirinti) | 10 | 65.193, 31.086 | Kem |
| 1900 | fransa-cumhuriyet | italya (kirinti) | 10 | 45.762, 7.003 | Kapsama 457 · Mont Blanc, İtalya yakası 2 |
| 1930 | bulgaristan-kralligi | yunanistan (kirinti) | 10 | 41.584, 26.242 | Çirmen |
| 1930 | fransa-cumhuriyet | italya (kirinti) | 10 | 45.762, 7.003 | Kapsama 457 · Mont Blanc, İtalya yakası 2 |
| 1930 | finlandiya | sovyet-rusya (kirinti) | 10 | 65.193, 31.086 | Kem |
| 2000 | finlandiya | sovyet-rusya (kirinti) | 10 | 65.193, 31.086 | Kem |
| 1228 | kesmir | chamba (kirinti) | 10 | 33.2, 75.822 | Chamba |
| 1453 | kesmir | chamba (kirinti) | 10 | 33.2, 75.822 | Chamba |
| 1657 | babur-imparatorlugu | chamba (kirinti) | 10 | 33.201, 75.82 | Chamba |
| 1914 | ingiltere | hollanda-dogu-hint (kirinti) | 10 | 4.31, 116.406 | Malinau |
| 1914 | ingiliz-nyasaland | portekiz-mozambik (kirinti) | 10 | -12.807, 34.789 | Nkhotakota (Cumbe) |
| 1900 | ingiltere | hollanda-dogu-hint (kirinti) | 10 | 4.31, 116.406 | Malinau |
| 1930 | ingiliz-nyasaland | portekiz-mozambik (kirinti) | 10 | -12.807, 34.789 | Nkhotakota (Cumbe) |
| 2000 | malavi | mozambik (kirinti) | 10 | -12.807, 34.789 | Nkhotakota (Cumbe) |
| 1657 | kazak-hanligi | buhara (kirinti) | 10 | 40.91, 66.719 | Şardara |
| 1914 | fransiz-ekvator-afrikasi | fransa-cumhuriyet (kirinti) | 10 | -4.801, 13.373 | Matadi |
| 2000 | kazakistan | ozbekistan (kirinti) | 10 | 40.91, 66.719 | Şardara |
| 1453 | bati-col-aborijin | guney-avustralya-aborijin (kirinti) | 10 | -31.565, 130.94 | Avustralya İç Kesimi (Güney — Nullarbor/Güneybatı) |
| 1657 | ispanyol-filipinler | magindanao-sultanligi (kirinti) | 10 | 7.308, 125.722 | Kotabato (Magindanao) |
| 1850 | bati-col-aborijin | guney-avustralya-aborijin (kirinti) | 10 | -31.565, 130.94 | Avustralya İç Kesimi (Güney — Nullarbor/Güneybatı) |
| 1914 | fransiz-ekvator-afrikasi | belcika-kongo (kirinti) | 10 | 4.812, 20.239 | Gbadolite |
| 1900 | bati-col-aborijin | guney-avustralya-aborijin (kirinti) | 10 | -31.565, 130.94 | Avustralya İç Kesimi (Güney — Nullarbor/Güneybatı) |
| 1657 | ingiltere | iskocya (kirinti) | 10 | 58.54, -4.681 | Wick |
| 1657 | portekiz | qing-hanedani (kirinti) | 10 | 22.587, 113.573 | Makao (Macau) |
| 1657 | iskocya | ingiltere (kirinti) | 10 | 54.739, -4.97 | Peel (Man) |
| 1850 | hong-kong-ingiliz | qing-hanedani (kirinti) | 10 | 22.587, 113.573 | Makao (Macau) |
| 1850 | hokand | buhara (kirinti) | 10 | 40.911, 66.71 | Şardara |
| 1900 | hong-kong-ingiliz | qing-hanedani (kirinti) | 10 | 22.587, 113.573 | Makao (Macau) |
| 1914 | kanada | abd (bosluk) | 9 | 58.36, -134.523 | Skagway |
| 1914 | fransiz-ekvator-afrikasi | belcika-kongo (kirinti) | 9 | -1.01, 17.303 | Mbandaka |
| 2000 | kanada | abd (bosluk) | 9 | 58.36, -134.523 | Skagway |
| 1850 | guney-konu-kanal-halklari | sili-cumhuriyeti (paylasim) | 9 | -52.082, -73.72 | Beyan G52.5 B74.5 |
| 1914 | hollanda-guyanasi | brezilya-cumhuriyeti (kirinti) | 9 | 2.026, -55.938 | Beyan K1.5 B54.5 |
| 2000 | surinam | brezilya-cumhuriyeti (kirinti) | 9 | 2.026, -55.938 | Beyan K1.5 B54.5 |
| 1453 | livonya-tarikati | isvec-birlik-oncesi (kirinti) | 9 | 59.961, 23.886 | Helsinki |
| 1850 | rusya | finlandiya-buyuk-dukaligi (kirinti) | 9 | 59.961, 23.886 | Helsinki |
| 1850 | inuit | dene (kirinti) | 9 | 56.488, -132.236 | Wrangell (Redut Sv. Dionisiy) |
| 1914 | rusya | finlandiya-buyuk-dukaligi (kirinti) | 9 | 59.961, 23.886 | Helsinki |
| 1914 | kanada | abd (bosluk) | 9 | 56.488, -132.236 | Wrangell (Redut Sv. Dionisiy) |
| 1900 | rusya | finlandiya-buyuk-dukaligi (kirinti) | 9 | 59.961, 23.886 | Helsinki |
| 1900 | kanada | kanada (kirinti) | 9 | 56.488, -132.236 | Wrangell (Redut Sv. Dionisiy) |
| 1930 | kanada | kanada (kirinti) | 9 | 56.488, -132.236 | Wrangell (Redut Sv. Dionisiy) |
| 2000 | kanada | abd (bosluk) | 9 | 56.488, -132.236 | Wrangell (Redut Sv. Dionisiy) |
| 2000 | hirvatistan | yugoslavya (kirinti) | 9 | 45.016, 19.488 | Sirmium (Sremska Mitrovica) |
| 2000 | malavi | zambiya (kirinti) | 9 | -9.616, 32.616 | Mbeya |
| 2000 | estonya-cumhuriyeti-yeniden | finlandiya (kirinti) | 9 | 59.961, 23.886 | Helsinki |
| 1930 | brezilya-cumhuriyeti | bolivya-cumhuriyeti (kirinti) | 9 | -10.077, -66.233 | Beyan G9.5 B65.5 |
| 2000 | brezilya-cumhuriyeti | bolivya-cumhuriyeti (kirinti) | 9 | -10.077, -66.233 | Beyan G9.5 B65.5 |
| 1850 | sulu-sultanligi | sulu-sultanligi (bosluk) | 9 | 3.785, 117.719 | Tarakan |
| 1914 | kuzey-borneo | hollanda-dogu-hint (kirinti) | 9 | 3.785, 117.719 | Tarakan |
| 1900 | kuzey-borneo | hollanda-dogu-hint (kirinti) | 9 | 3.785, 117.719 | Tarakan |
| 2000 | ingiliz-malaya | endonezya-cumhuriyeti (kirinti) | 9 | 3.785, 117.719 | Tarakan |
| 1900 | viktorya-kolonisi | ingiltere (kirinti) | 9 | -32.29, 142.644 | Broken Hill |
| 2000 | venezuela-cumhuriyeti | kolombiya-cumhuriyeti (kirinti) | 9 | 3.943, -67.776 | San Fernando de Atabapo |
| 1914 | fransiz-ekvator-afrikasi | fransa-cumhuriyet (kirinti) | 9 | -4.766, 13.339 | Matadi |
| 1930 | brezilya-cumhuriyeti | paraguay-cumhuriyeti (kirinti) | 9 | -20.036, -57.952 | Fuerte Olimpo (Borbón) |
| 1930 | estonya | sovyet-rusya (kirinti) | 9 | 58.312, 27.581 | Seredka |
| 2000 | brezilya-cumhuriyeti | paraguay-cumhuriyeti (kirinti) | 9 | -20.036, -57.952 | Fuerte Olimpo (Borbón) |
| 2000 | moritanya | mali (kirinti) | 9 | 14.888, -11.846 | Kayes |
| 2000 | almanya-birlesik | avusturya-ikinci-cumhuriyet (kirinti) | 9 | 48.487, 13.939 | Wegscheid |
| 1453 | navaho | ute (kirinti) | 8 | 37.588, -108.651 | Uncompahgre (Ute) |
| 1850 | inuit | ingiliz-kuzey-amerika (kirinti) | 8 | 58.736, -69.941 | Kuujjuaq (Fort Chimo) |
| 1850 | nuxalk | ingiliz-kuzey-amerika (kirinti) | 8 | 52.313, -127.615 | Bella Bella (Fort McLoughlin) |
| 1850 | nuxalk | nuxalk (paylasim) | 8 | 52.057, -127.568 | Bella Bella (Fort McLoughlin) |
| 1914 | ingiltere | ingiliz-guney-rodezya (kirinti) | 8 | -15.924, 29.054 | Lusaka |
| 1930 | ingiltere | ingiliz-guney-rodezya (kirinti) | 8 | -15.924, 29.054 | Lusaka |
| 2000 | gambiya | senegal (kirinti) | 8 | 13.712, -16.539 | Bathurst (Banjul) |
| 1900 | meksika | abd (kirinti) | 8 | 29.806, -101.88 | Ciudad Acuña (Las Vacas) |
| 1900 | viktorya-kolonisi | ingiltere (kirinti) | 8 | -32.19, 142.787 | Broken Hill |
| 1657 | parma | modena (kirinti) | 8 | 44.93, 10.632 | Guastalla |
| 1914 | fransa-cumhuriyet | portekiz-gine (kirinti) | 8 | 12.571, -15.567 | Sedhiou |
| 1914 | ingiliz-hindistani | fransiz-cinhindi (kirinti) | 8 | 21.31, 100.82 | Muang Sing |
| 1914 | fransiz-ekvator-afrikasi | belcika-kongo (kirinti) | 8 | 0.383, 17.94 | Mbandaka |
| 1914 | portekiz-mozambik | guney-afrika-birligi (kirinti) | 8 | -24.936, 31.239 | Tjate (Pedi) |
| 1900 | fransa-cumhuriyet | portekiz-gine (kirinti) | 8 | 12.571, -15.567 | Sedhiou |
| 1900 | ingiliz-hindistani | fransiz-cinhindi (kirinti) | 8 | 21.31, 100.82 | Muang Sing |
| 1900 | portekiz-mozambik | ingiltere (kirinti) | 8 | -24.936, 31.239 | Tjate (Pedi) |
| 1930 | fransa-cumhuriyet | portekiz-gine (kirinti) | 8 | 12.571, -15.567 | Sedhiou |
| 1930 | finlandiya | norvec (kirinti) | 8 | 70.891, 27.301 | Tana bru |
| 1930 | ingiliz-hindistani | fransiz-cinhindi (kirinti) | 8 | 21.31, 100.82 | Muang Sing |
| 1930 | ingiliz-nyasaland | ingiltere (kirinti) | 8 | -14.14, 35.411 | Mangoçi |
| 1930 | portekiz-mozambik | guney-afrika-birligi (kirinti) | 8 | -24.936, 31.239 | Tjate (Pedi) |
| 2000 | finlandiya | norvec (kirinti) | 8 | 70.891, 27.301 | Tana bru |
| 2000 | myanmar-birmanya | laos-demokratik-halk-cumhuriyeti (kirinti) | 8 | 21.31, 100.82 | Muang Sing |
| 2000 | mozambik | guney-afrika-cumhuriyeti (kirinti) | 8 | -24.936, 31.239 | Tjate (Pedi) |
| 1228 | ingiltere | ingiltere (bosluk) | 8 | 50.803, -1.134 | Southampton |
| 1850 | portekiz-mozambik | pedi (kirinti) | 8 | -24.936, 31.239 | Tjate (Pedi) |
| 1930 | brezilya-cumhuriyeti | bolivya-cumhuriyeti (kirinti) | 8 | -12.278, -64.976 | Forte Príncipe da Beira |
| 2000 | brezilya-cumhuriyeti | bolivya-cumhuriyeti (kirinti) | 8 | -12.278, -64.976 | Forte Príncipe da Beira |
| 1914 | cin-cumhuriyeti | rusya (kirinti) | 8 | 52.937, 125.678 | Albazin |
| 1900 | rusya | afganistan (kirinti) | 8 | 36.909, 71.492 | İşkâşim (Pamir) |
| 1900 | qing-hanedani | rusya (kirinti) | 8 | 52.937, 125.678 | Albazin |
| 1930 | ingiltere | portekiz-mozambik (kirinti) | 8 | -15.364, 34.518 | Blantyre |
| 1930 | ingiltere | guneybati-afrika-mandasi (kirinti) | 8 | -17.668, 25.105 | Kasane |
| 2000 | italya | isvicre (kirinti) | 8 | 46.791, 9.312 | Chur (Coira) |
| 2000 | cin-halk-cumhuriyeti | cin-halk-cumhuriyeti (hat-dayama) | 8 | 52.937, 125.678 | Albazin |
| 1914 | belcika-kongo | fransiz-ekvator-afrikasi (kirinti) | 8 | -4.067, 15.535 | Malebo Havuzu (Teke) |
| 1914 | fransiz-ekvator-afrikasi | belcika-kongo (kirinti) | 8 | 5.019, 19.885 | Bambari |
| 1850 | ingiliz-kuzey-amerika | inuit (bosluk) | 8 | 60.353, -64.802 | Killiniq (Port Burwell) |
| 1914 | sirbistan-kralligi | yunanistan (bosluk) | 8 | 41.117, 22.838 | Belasica güney eteği (Kerkini) |
| 1914 | kanada | kri (kirinti) | 8 | 55.142, -82.478 | Fort Severn güneyi — Winisk |
| 1900 | kanada | kri (kirinti) | 8 | 55.142, -82.483 | Fort Severn güneyi — Winisk |
| 1930 | yugoslavya | yunanistan (kirinti) | 8 | 41.106, 22.836 | Belasica güney eteği (Kerkini) |
| 1930 | kanada | kri (kirinti) | 8 | 55.142, -82.478 | Fort Severn güneyi — Winisk |
| 1914 | almanya | cin-cumhuriyeti (kirinti) | 8 | 36.037, 120.164 | Qingdao (Tsingtau) |
| 1900 | almanya | qing-hanedani (kirinti) | 8 | 36.037, 120.164 | Qingdao (Tsingtau) |
| 1930 | portekiz-angola | portekiz-angola (hat-dayama) | 8 | -10.899, 23.949 | Kazombo |
| 2000 | angola | kongo-kinsasa (kirinti) | 8 | -10.899, 23.949 | Kazombo |
| 2000 | belarus | polonya (kirinti) | 8 | 51.493, 23.642 | Chełm (Kholm) |
| 2000 | ruanda-cumhuriyeti | tanzanya (kirinti) | 8 | -1.42, 30.734 | Bveranyange (Karagve) |
| 1850 | ingiltere | sine-salum (kirinti) | 8 | 13.722, -16.538 | Bathurst (Banjul) |
| 1850 | venezuela-cumhuriyeti | kolombiya-cumhuriyeti (kirinti) | 8 | 11.688, -71.669 | Maracaibo |
| 1914 | hollanda-guyanasi | ingiliz-guyanasi (kirinti) | 8 | 3.586, -57.686 | Kapsama 345 · Yukarı Essequibo |
| 1900 | hollanda-guyanasi | ingiliz-guyanasi (kirinti) | 8 | 3.586, -57.686 | Kapsama 345 · Yukarı Essequibo |
| 1930 | hollanda-guyanasi | ingiliz-guyanasi (kirinti) | 8 | 3.586, -57.686 | Kapsama 345 · Yukarı Essequibo |
| 2000 | avusturya-ikinci-cumhuriyet | cekya (kirinti) | 8 | 48.787, 13.785 | Neureichenau |
| 1453 | napoli | kimse (boş) | 8 | 42.837, 13.926 | L'Aquila |
| 1657 | ingiltere | abenaki (kirinti) | 8 | 44.294, -68.718 | Pemaquid |
| 1850 | napoli | papalik (kirinti) | 8 | 42.837, 13.926 | L'Aquila |
| 1914 | arjantin-cumhuriyeti | sili-cumhuriyeti (bosluk) | 8 | -51.719, -72.502 | Puerto Natales |
| 1914 | newfoundland-dominyonu | newfoundland-dominyonu (kirinti) | 8 | 60.352, -64.809 | Killiniq (Port Burwell) |
| 1930 | arjantin-cumhuriyeti | sili-cumhuriyeti (bosluk) | 8 | -51.719, -72.502 | Puerto Natales |
| 1930 | newfoundland-dominyonu | newfoundland-dominyonu (kirinti) | 8 | 60.352, -64.809 | Killiniq (Port Burwell) |
| 2000 | arjantin-cumhuriyeti | sili-cumhuriyeti (bosluk) | 8 | -51.719, -72.502 | Puerto Natales |
| 1453 | nuu-cah-nulth | nuu-cah-nulth (kirinti) | 7 | 50.393, -125.765 | Yuquot (Nootka Sound) |
| 1453 | OSMANLI | kefalonya-palatin (kirinti) | 7 | 38.836, 20.746 | Preveze |
| 1850 | OSMANLI | yunanistan (kirinti) | 7 | 38.828, 20.744 | Preveze |
| 1900 | OSMANLI | yunanistan (kirinti) | 7 | 38.828, 20.744 | Preveze |
| 1453 | ebulhayr-ozbek-ulusu | mogulistan (kirinti) | 7 | 46.528, 75.558 | Kopal (Kapal) |
| 1850 | turkmen | turkmen (paylasim) | 7 | 45.386, 53.167 | Beyneu |
| 1914 | cin-cumhuriyeti | rusya (kirinti) | 7 | 53.216, 120.785 | Gorbitsa (Gorbiçenskaya) |
| 1900 | sili-cumhuriyeti | guney-konu-kanal-halklari (kirinti) | 7 | -48.901, -74.418 | Beyan G48.5 B75.5 |
| 1900 | qing-hanedani | rusya (kirinti) | 7 | 53.216, 120.785 | Gorbitsa (Gorbiçenskaya) |
| 2000 | cin-halk-cumhuriyeti | cin-halk-cumhuriyeti (hat-dayama) | 7 | 53.212, 120.778 | Gorbitsa (Gorbiçenskaya) |
| 2000 | turkmenistan | ozbekistan (kirinti) | 7 | 41.896, 57.06 | Köhne Ürgenç (Gürgenç) |
| 2000 | cekya | almanya-birlesik (kirinti) | 7 | 51.123, 14.614 | Bautzen |
| 1914 | ingiliz-kuzey-rodezya | portekiz-angola (kirinti) | 7 | -12.269, 22.125 | Kazombo |
| 1900 | pilbara-murchison-aborijin | pilbara-murchison-aborijin (paylasim) | 7 | -26.19, 113.443 | Carnarvon |
| 1930 | ingiliz-kuzey-rodezya | portekiz-angola (kirinti) | 7 | -12.269, 22.125 | Kazombo |
| 2000 | cezayir | fas (kirinti) | 7 | 28.012, -9.53 | Ğulmîm (Vâdî Nûn) |
| 2000 | kazakistan | kirgizistan (bosluk) | 7 | 42.658, 77.121 | Issık Göl havzası |
| 1453 | venedik | mora-despotlugu (kirinti) | 7 | 38.165, 21.515 | Balyabadra (Patras) |
| 1850 | ingiliz-kuzey-amerika | inuit (kirinti) | 7 | 69.013, -118.0 | Bernard Harbour (Bakır İnuit) |
| 1850 | isvicre | avusturya (kirinti) | 7 | 45.887, 8.737 | Lugano |
| 1914 | belcika-kongo | fransa-cumhuriyet (bosluk) | 7 | -1.393, 16.789 | Ovando |
| 1900 | kongo-serbest-devleti | fransa-cumhuriyet (bosluk) | 7 | -1.393, 16.789 | Ovando |
| 1930 | belcika-kongo | fransa-cumhuriyet (bosluk) | 7 | -1.393, 16.789 | Ovando |
| 2000 | pakistan | hindistan-cumhuriyeti (kirinti) | 7 | 23.727, 68.45 | Tatta (Thatta) |
| 1850 | ingiliz-kuzey-amerika | inuit (kirinti) | 7 | 58.081, -63.174 | Hebron (Labrador) |
| 1850 | ingiliz-hindistani | racput (kirinti) | 7 | 23.727, 68.45 | Tatta (Thatta) |
| 1914 | cin-cumhuriyeti | rusya (kirinti) | 7 | 52.882, 125.852 | Albazin |
| 1914 | ingiliz-hindistani | racput (kirinti) | 7 | 23.727, 68.45 | Tatta (Thatta) |
| 1900 | qing-hanedani | rusya (kirinti) | 7 | 52.882, 125.852 | Albazin |
| 1900 | ingiliz-hindistani | racput (kirinti) | 7 | 23.727, 68.45 | Tatta (Thatta) |
| 1930 | ingiliz-hindistani | racput (kirinti) | 7 | 23.727, 68.45 | Tatta (Thatta) |
| 2000 | cin-halk-cumhuriyeti | cin-halk-cumhuriyeti (hat-dayama) | 7 | 52.882, 125.852 | Albazin |
| 1657 | babur-imparatorlugu | racput (kirinti) | 7 | 23.734, 68.461 | Tatta (Thatta) |
| 1850 | finlandiya-buyuk-dukaligi | rusya (kirinti) | 7 | 68.159, 23.187 | Karesuando |
| 1914 | finlandiya-buyuk-dukaligi | rusya (kirinti) | 7 | 68.159, 23.187 | Karesuando |
| 1914 | cin-cumhuriyeti | rusya (kirinti) | 7 | 53.466, 122.196 | Albazin |
| 1900 | finlandiya-buyuk-dukaligi | rusya (kirinti) | 7 | 68.159, 23.187 | Karesuando |
| 1900 | qing-hanedani | rusya (kirinti) | 7 | 53.466, 122.196 | Albazin |
| 1930 | venezuela-cumhuriyeti | kolombiya-cumhuriyeti (bosluk) | 7 | 9.223, -73.358 | Valledupar |
| 2000 | venezuela-cumhuriyeti | kolombiya-cumhuriyeti (bosluk) | 7 | 9.223, -73.358 | Valledupar |
| 2000 | cin-halk-cumhuriyeti | cin-halk-cumhuriyeti (hat-dayama) | 7 | 53.466, 122.197 | Albazin |
| 1850 | el-salvador-cumhuriyeti | nikaragua-cumhuriyeti (kirinti) | 6 | 12.791, -87.506 | La Unión (El Salvador) |
| 1850 | ingiliz-kuzey-amerika | ingiliz-kuzey-amerika (paylasim) | 6 | 69.247, -135.196 | Kittigazuit (Mackenzie İnuitleri) |
| 1900 | el-salvador-cumhuriyeti | nikaragua-cumhuriyeti (kirinti) | 6 | 12.791, -87.506 | La Unión (El Salvador) |
| 1930 | el-salvador-cumhuriyeti | nikaragua-cumhuriyeti (kirinti) | 6 | 12.791, -87.506 | La Unión (El Salvador) |
| 1930 | norvec | finlandiya (kirinti) | 6 | 69.463, 18.19 | Tromsø |
| 1930 | ingiliz-nyasaland | ingiltere (kirinti) | 6 | -11.386, 34.888 | Songea (Ngoni) |
| 2000 | norvec | finlandiya (kirinti) | 6 | 69.463, 18.19 | Tromsø |
| 2000 | malavi | tanzanya (kirinti) | 6 | -11.386, 34.888 | Songea (Ngoni) |
| 1228 | ingiltere | ingiltere (bosluk) | 6 | 50.789, -1.073 | Selsey Bill |
| 1453 | nuxalk | nuxalk (paylasim) | 6 | 50.903, -126.673 | Yuquot (Nootka Sound) |
| 1850 | nuxalk | ingiliz-kuzey-amerika (kirinti) | 6 | 50.903, -126.673 | Yuquot (Nootka Sound) |
| 1914 | brezilya-cumhuriyeti | venezuela-cumhuriyeti (koridor) | 6 | 1.989, -65.468 | San Carlos de Río Negro |
| 1914 | portekiz-angola | belcika-kongo (kirinti) | 6 | -10.899, 23.949 | Kazombo |
| 1900 | brezilya-cumhuriyeti | venezuela-cumhuriyeti (kirinti) | 6 | 1.989, -65.468 | San Carlos de Río Negro |
| 1930 | brezilya-cumhuriyeti | venezuela-cumhuriyeti (koridor) | 6 | 1.989, -65.468 | San Carlos de Río Negro |
| 2000 | brezilya-cumhuriyeti | venezuela-cumhuriyeti (koridor) | 6 | 1.989, -65.468 | San Carlos de Río Negro |
| 1453 | pampa-patagonya-halklari | kimse (boş) | 6 | -39.385, -69.054 | Beyan G39.5 B70.5 |
| 1657 | pampa-patagonya-halklari | kimse (boş) | 6 | -39.385, -69.054 | Beyan G39.5 B70.5 |
| 1850 | mapuche-araukanya | kimse (boş) | 6 | -39.385, -69.054 | Beyan G39.5 B70.5 |
| 1850 | yanomami-halklari | kimse (boş) | 6 | 1.995, -65.467 | San Carlos de Río Negro |
| 1930 | ingiliz-nyasaland | ingiltere (kirinti) | 6 | -14.069, 35.36 | Mangoçi |
| 1228 | muvahhidler | muvahhidler (bosluk) | 6 | 36.512, -5.517 | Ronda |
| 1657 | rusya | cungar (kirinti) | 6 | 56.189, 71.848 | Omsk |
| 1850 | uruguay-cumhuriyeti | arjantin-cumhuriyeti (kirinti) | 6 | -34.793, -58.008 | Colonia del Sacramento |
| 1914 | uruguay-cumhuriyeti | arjantin-cumhuriyeti (kirinti) | 6 | -34.793, -58.008 | Colonia del Sacramento |
| 1914 | cin-cumhuriyeti | ingiliz-hindistani (kirinti) | 6 | 25.63, 97.873 | Myitkyina |
| 1900 | sili-cumhuriyeti | guney-konu-kanal-halklari (kirinti) | 6 | -47.762, -74.242 | Beyan G48.20 B73.30 |
| 1900 | uruguay-cumhuriyeti | arjantin-cumhuriyeti (kirinti) | 6 | -34.793, -58.008 | Colonia del Sacramento |
| 1900 | qing-hanedani | ingiliz-hindistani (kirinti) | 6 | 25.63, 97.873 | Myitkyina |
| 1930 | uruguay-cumhuriyeti | arjantin-cumhuriyeti (kirinti) | 6 | -34.793, -58.008 | Colonia del Sacramento |
| 1930 | cin-cumhuriyeti | ingiliz-hindistani (kirinti) | 6 | 25.63, 97.873 | Myitkyina |
| 1930 | ingiliz-nyasaland | ingiltere (kirinti) | 6 | -14.101, 35.39 | Mangoçi |
| 2000 | brezilya-cumhuriyeti | guyana (kirinti) | 6 | 2.34, -58.222 | Kapsama 345 · Yukarı Essequibo |
| 2000 | gurcistan-cumhuriyeti | sovyet-rusya (kirinti) | 6 | 41.84, 46.427 | Lagodehi |
| 1850 | ingiliz-kuzey-amerika | ingiliz-kuzey-amerika (kirinti) | 6 | 69.337, -135.53 | Kittigazuit (Mackenzie İnuitleri) |
| 1914 | cin-cumhuriyeti | rusya (kirinti) | 6 | 52.787, 125.943 | Zeya (Zeyskiy Sklad) |
| 1900 | qing-hanedani | rusya (kirinti) | 6 | 52.787, 125.943 | Zeya (Zeyskiy Sklad) |
| 2000 | cin-halk-cumhuriyeti | cin-halk-cumhuriyeti (hat-dayama) | 6 | 52.785, 125.945 | Zeya (Zeyskiy Sklad) |
| 1453 | OSMANLI | karaman (kirinti) | 6 | 38.874, 33.59 | Kırşehir |
| 1850 | dene | kimse (boş) | 6 | 62.772, -111.297 | Łutsël K'é (Snowdrift, Büyük Köle Gölü doğusu) |
| 1850 | dene | ingiliz-kuzey-amerika (kirinti) | 6 | 58.683, -114.451 | Fort Vermilion |
| 1914 | ingiltere | ingiliz-guney-rodezya (kirinti) | 6 | -16.838, 28.085 | Mazabuka |
| 1914 | arjantin-cumhuriyeti | arjantin-cumhuriyeti (kirinti) | 6 | -49.662, -73.786 | Beyan G50.4 B74.3 |
| 1900 | arjantin-cumhuriyeti | arjantin-cumhuriyeti (kirinti) | 6 | -49.662, -73.786 | Beyan G50.4 B74.3 |
| 1930 | ingiltere | ingiliz-guney-rodezya (kirinti) | 6 | -16.838, 28.085 | Mazabuka |
| 1930 | arjantin-cumhuriyeti | arjantin-cumhuriyeti (kirinti) | 6 | -49.662, -73.786 | Beyan G50.4 B74.3 |
| 1930 | norvec | finlandiya (kirinti) | 6 | 69.397, 18.189 | Tromsø |
| 1930 | belcika-kongo | ingiltere (kirinti) | 6 | -6.713, 30.38 | Moba |
| 2000 | arjantin-cumhuriyeti | arjantin-cumhuriyeti (kirinti) | 6 | -49.662, -73.786 | Beyan G50.4 B74.3 |
| 2000 | norvec | finlandiya (kirinti) | 6 | 69.397, 18.189 | Tromsø |
| 2000 | kongo-kinsasa | tanzanya (kirinti) | 6 | -6.713, 30.38 | Moba |
| 1850 | dene | ingiliz-kuzey-amerika (paylasim) | 6 | 63.862, -110.433 | Fort Reliance (Büyük Köle Gölü) |
| 1850 | kalat-hanligi | kacar (kirinti) | 6 | 25.17, 61.79 | Çâhbahâr |
| 1900 | kalat-hanligi | kacar (kirinti) | 6 | 25.17, 61.79 | Çâhbahâr |
| 1930 | finlandiya | norvec (kirinti) | 6 | 70.96, 27.183 | Tana bru |
| 1930 | kalat-hanligi | iran (kirinti) | 6 | 25.17, 61.79 | Çâhbahâr |
| 2000 | finlandiya | norvec (kirinti) | 6 | 70.96, 27.183 | Tana bru |
| 2000 | birlesik-arap-emirlikleri | suudi-arabistan (kirinti) | 6 | 24.52, 51.41 | Ghuwaifat |
| 1850 | abd | ingiliz-kuzey-amerika (kirinti) | 6 | 47.136, -84.71 | Sault Ste. Marie (Ontario) |
| 1914 | alman-guneybati-afrikasi | ingiliz-kuzey-rodezya (kirinti) | 6 | -17.535, 24.897 | Kasane |
| 1914 | abd | kanada (kirinti) | 6 | 47.136, -84.71 | Sault Ste. Marie (Ontario) |
| 1900 | alman-guneybati-afrikasi | ingiliz-kuzey-rodezya (kirinti) | 6 | -17.535, 24.897 | Kasane |
| 1900 | abd | kanada (kirinti) | 6 | 47.136, -84.71 | Sault Ste. Marie (Ontario) |
| 1900 | queensland | kimse (boş) | 6 | -12.439, 141.642 | Weipa Misyonu |
| 1930 | abd | kanada (kirinti) | 6 | 47.136, -84.71 | Sault Ste. Marie (Ontario) |
| 2000 | abd | kanada (kirinti) | 6 | 47.136, -84.71 | Sault Ste. Marie (Ontario) |
| 2000 | namibya | zambiya (kirinti) | 6 | -17.537, 24.901 | Kasane |
| 1657 | iskocya | ingiltere (kirinti) | 6 | 54.97, -5.011 | Belfast |
| 1657 | ace-sultanligi | dogu-sumatra-sultanliklari (kirinti) | 6 | 2.73, 99.96 | Klang |
| 1850 | ingiliz-kuzey-amerika | inuit (bosluk) | 6 | 59.906, -64.205 | Killiniq (Port Burwell) |
| 1914 | fransiz-ekvator-afrikasi | fransa-cumhuriyet (kirinti) | 6 | 2.949, 18.467 | Gemena |
| 1900 | ace-sultanligi | hollanda-dogu-hint (kirinti) | 6 | 2.73, 99.96 | Klang |
| 1850 | ingiliz-kuzey-amerika | ingiliz-kuzey-amerika (kirinti) | 5 | 64.394, -110.56 | Fort Reliance (Büyük Köle Gölü) |
| 1914 | fransa-cumhuriyet | belcika-kongo (kirinti) | 5 | -3.284, 16.217 | Bandundu |
| 1850 | ingiliz-kuzey-amerika | inuit (kirinti) | 5 | 58.189, -62.834 | Hebron (Labrador) |
| 1850 | ingiliz-kuzey-amerika | ingiliz-kuzey-amerika (paylasim) | 5 | 69.302, -135.388 | Kittigazuit (Mackenzie İnuitleri) |
| 2000 | namibya | botsvana (kirinti) | 5 | -17.593, 25.025 | Kasane |
| 1453 | isvec-birlik-oncesi | norvec-kralligi (kirinti) | 5 | 58.467, 12.782 | Uddevalla |
| 1657 | isvec | danimarka (kirinti) | 5 | 58.467, 12.782 | Uddevalla |
| 1850 | dene | ingiliz-kuzey-amerika (koridor) | 5 | 56.036, -123.614 | Fort McLeod (Britanya Kolumbiyası) |
| 1850 | gambiya-mandinka | ingiltere (kirinti) | 5 | 13.259, -16.439 | Albreda-Cufure |
| 1914 | alman-guneybati-afrikasi | ingiltere (kirinti) | 5 | -17.595, 25.026 | Kasane |
| 1900 | alman-guneybati-afrikasi | ingiliz-kuzey-rodezya (kirinti) | 5 | -17.595, 25.026 | Kasane |
| 1930 | norvec | finlandiya (kirinti) | 5 | 69.401, 26.193 | Karasjok |
| 1850 | tibet-ganden-phodrang | qing-hanedani (bosluk) | 5 | 32.269, 96.471 | Yushu (Cekundo) |
| 1914 | brezilya-cumhuriyeti | hollanda-guyanasi (kirinti) | 5 | 2.328, -56.07 | Beyan K3.5 B56.5 |
| 1914 | cin-cumhuriyeti | rusya (kirinti) | 5 | 52.563, 126.128 | Zeya (Zeyskiy Sklad) |
| 1900 | qing-hanedani | rusya (kirinti) | 5 | 52.563, 126.128 | Zeya (Zeyskiy Sklad) |
| 1900 | tibet-ganden-phodrang | qing-hanedani (kirinti) | 5 | 32.269, 96.471 | Yushu (Cekundo) |
| 1930 | tibet-ganden-phodrang | cin-cumhuriyeti (bosluk) | 5 | 32.269, 96.471 | Yushu (Cekundo) |
| 2000 | brezilya-cumhuriyeti | surinam (kirinti) | 5 | 2.328, -56.07 | Beyan K3.5 B56.5 |
| 2000 | cin-halk-cumhuriyeti | cin-halk-cumhuriyeti (hat-dayama) | 5 | 52.564, 126.126 | Zeya (Zeyskiy Sklad) |
| 2000 | suriye-arap-cumhuriyeti | irak-kralligi (kirinti) | 5 | 36.781, 42.693 | Duhok |
| 2000 | guyana | surinam (kirinti) | 5 | 2.513, -56.964 | Beyan K3.5 B56.5 |
| 1453 | inuit | dene (kirinti) | 5 | 67.464, -122.674 | Colville Lake (K'áhbamı̨túé) |
| 1657 | inuit | dene (kirinti) | 5 | 67.464, -122.674 | Colville Lake (K'áhbamı̨túé) |
| 1850 | inuit | dene (kirinti) | 5 | 67.464, -122.674 | Colville Lake (K'áhbamı̨túé) |
| 1914 | brezilya-cumhuriyeti | paraguay-cumhuriyeti (kirinti) | 5 | -20.035, -57.95 | Fuerte Olimpo (Borbón) |
| 1914 | kanada | dene (kirinti) | 5 | 67.464, -122.674 | Colville Lake (K'áhbamı̨túé) |
| 1900 | kanada | dene (kirinti) | 5 | 67.464, -122.674 | Colville Lake (K'áhbamı̨túé) |
| 1930 | honduras-cumhuriyeti | el-salvador-cumhuriyeti (kirinti) | 5 | 14.529, -89.284 | Copán |
| 1930 | ingiliz-nyasaland | ingiltere (kirinti) | 5 | -10.229, 34.569 | Karonga |
| 2000 | malavi | tanzanya (kirinti) | 5 | -10.229, 34.569 | Karonga |
| 2000 | estonya-cumhuriyeti-yeniden | finlandiya (kirinti) | 5 | 60.443, 26.549 | Helsinki |
| 1453 | ming-hanedani | san-devletleri (kirinti) | 5 | 23.346, 98.732 | Lashio (Kuzey Hsenwi) |
| 1657 | guney-ming | san-devletleri (kirinti) | 5 | 23.346, 98.732 | Lashio (Kuzey Hsenwi) |
| 1850 | qing-hanedani | san-devletleri (kirinti) | 5 | 23.346, 98.732 | Lashio (Kuzey Hsenwi) |
| 1914 | belcika | almanya (kirinti) | 5 | 50.136, 6.113 | Clervaux |
| 1914 | cin-cumhuriyeti | ingiliz-hindistani (kirinti) | 5 | 23.346, 98.732 | Lashio (Kuzey Hsenwi) |
| 1914 | hollanda-guyanasi | ingiliz-guyanasi (kirinti) | 5 | 5.24, -57.275 | New Amsterdam (Berbice) |
| 1900 | belcika | almanya (kirinti) | 5 | 50.136, 6.113 | Clervaux |
| 1900 | qing-hanedani | ingiliz-hindistani (kirinti) | 5 | 23.346, 98.732 | Lashio (Kuzey Hsenwi) |
| 1900 | hollanda-guyanasi | oyana-trio-halklari (hat-dayama) | 5 | 5.24, -57.275 | New Amsterdam (Berbice) |
| 1930 | cin-cumhuriyeti | ingiliz-hindistani (kirinti) | 5 | 23.346, 98.732 | Lashio (Kuzey Hsenwi) |
| 1930 | hollanda-guyanasi | ingiliz-guyanasi (kirinti) | 5 | 5.24, -57.275 | New Amsterdam (Berbice) |
| 2000 | cin-halk-cumhuriyeti | myanmar-birmanya (kirinti) | 5 | 23.346, 98.732 | Lashio (Kuzey Hsenwi) |
| 1850 | ingiliz-kuzey-amerika | kimse (boş) | 5 | 69.417, -120.325 | Paulatuk / Cape Bathurst |
| 1914 | portekiz-angola | belcika-kongo (kirinti) | 5 | -6.01, 12.575 | Soyo |
| 1900 | portekiz-angola | kongo-serbest-devleti (kirinti) | 5 | -6.011, 12.573 | Soyo |
| 1930 | portekiz-angola | belcika-kongo (kirinti) | 5 | -6.01, 12.575 | Soyo |
| 2000 | kongo-kinsasa | kongo-kinsasa (hat-dayama) | 5 | -1.623, 16.642 | Ovando |
| 2000 | angola | kongo-kinsasa (kirinti) | 5 | -6.01, 12.575 | Soyo |
| 1657 | hollanda-seylani | hollanda (kirinti) | 5 | 6.41, 79.994 | Kotte (Sri Jayawardenapura Kotte) |
| 1850 | ingiliz-guyanasi | oyana-trio-halklari (kirinti) | 5 | 4.567, -57.254 | Beyan K3.5 B56.5 |
| 1914 | fransa-cumhuriyet | fransiz-ekvator-afrikasi (kirinti) | 5 | -4.763, 14.851 | Mbanza-Ngungu (Thysville) |
| 1914 | ingiliz-nyasaland | alman-dogu-afrikasi (kirinti) | 5 | -10.63, 34.642 | Karonga |
| 1900 | ingiliz-nyasaland | alman-dogu-afrikasi (kirinti) | 5 | -10.63, 34.642 | Karonga |
| 1930 | peru-cumhuriyeti | brezilya-cumhuriyeti (kirinti) | 5 | -10.962, -69.593 | Xapuri |
| 1930 | guney-afrika-birligi | ingiliz-guney-rodezya (kirinti) | 5 | -22.168, 29.32 | Mapungubwe |
| 2000 | peru-cumhuriyeti | brezilya-cumhuriyeti (kirinti) | 5 | -10.962, -69.593 | Xapuri |
| 2000 | guney-afrika-cumhuriyeti | zimbabve (kirinti) | 5 | -22.168, 29.32 | Mapungubwe |
| 1657 | ingiltere | abenaki (kirinti) | 4 | 44.429, -68.105 | Pemaquid |
| 1657 | magindanao-sultanligi | magindanao-sultanligi (kirinti) | 4 | 7.315, 125.746 | Kotabato (Magindanao) |
| 1850 | ingiliz-kuzey-amerika | kimse (boş) | 4 | 67.487, -117.237 | Kugluktuk (Coppermine) |
| 1914 | alman-guneybati-afrikasi | portekiz-angola (kirinti) | 4 | -17.706, 22.335 | Bagani |
| 1914 | arjantin-cumhuriyeti | brezilya-cumhuriyeti (bosluk) | 4 | -29.335, -54.2 | Lavras do Sul |
| 1900 | arjantin-cumhuriyeti | brezilya-cumhuriyeti (bosluk) | 4 | -29.335, -54.2 | Lavras do Sul |
| 1900 | venezuela-cumhuriyeti | brezilya-cumhuriyeti (kirinti) | 4 | 0.858, -67.208 | Panoré (São Gabriel da Cachoeira) |
| 1930 | arjantin-cumhuriyeti | brezilya-cumhuriyeti (bosluk) | 4 | -29.335, -54.2 | Lavras do Sul |
| 2000 | arjantin-cumhuriyeti | brezilya-cumhuriyeti (bosluk) | 4 | -29.335, -54.2 | Lavras do Sul |
| 1914 | ingiltere | fransa-cumhuriyet (kirinti) | 4 | 13.357, -16.219 | Albreda-Cufure |
| 1914 | cin-cumhuriyeti | rusya (kirinti) | 4 | 51.311, 119.887 | Kapsama 348 · Argun batısı (50.4°K 119.1°D) |
| 1914 | tunus-beyligi-fransiz | italya (kirinti) | 4 | 30.255, 9.54 | Bordj Messouda |
| 1900 | ingiltere | fransa-cumhuriyet (kirinti) | 4 | 13.357, -16.219 | Albreda-Cufure |
| 1900 | qing-hanedani | rusya (kirinti) | 4 | 51.311, 119.887 | Kapsama 348 · Argun batısı (50.4°K 119.1°D) |
| 1900 | bati-avustralya | kimse (boş) | 4 | -26.268, 113.953 | Murchison-Gascoyne iç kesimi 2 |
| 1930 | ingiltere | fransa-cumhuriyet (kirinti) | 4 | 13.357, -16.219 | Albreda-Cufure |
| 1930 | ingiliz-nyasaland | ingiltere (kirinti) | 4 | -11.506, 34.961 | Songea (Ngoni) |
| 2000 | cin-halk-cumhuriyeti | cin-halk-cumhuriyeti (hat-dayama) | 4 | 51.31, 119.885 | Kapsama 348 · Argun batısı (50.4°K 119.1°D) |
| 2000 | malavi | tanzanya (kirinti) | 4 | -11.506, 34.961 | Songea (Ngoni) |
| 1657 | isvec | kurland-dukaligi (kirinti) | 4 | 56.581, 24.323 | Jelgava (Mitau) |
| 1850 | ingiliz-kuzey-amerika | inuit (kirinti) | 4 | 57.478, -62.405 | Kangiva (Nain iç bölgesi) |
| 2000 | cin-halk-cumhuriyeti | cin-halk-cumhuriyeti (hat-dayama) | 4 | 29.789, 82.693 | Jumla |
| 2000 | ruanda-cumhuriyeti | uganda (kirinti) | 4 | -1.125, 30.467 | Isingiro |
| 1453 | nogay | altinorda (kirinti) | 4 | 48.937, 50.102 | Rın kumulları (Volga-Yayık arası) |
| 1657 | rusya | cungar (kirinti) | 4 | 56.117, 71.662 | Omsk |
| 1657 | rusya | kalmuk-hanligi (paylasim) | 4 | 48.937, 50.102 | Rın kumulları (Volga-Yayık arası) |
| 1228 | latin-imparatorlugu | bizans (kirinti) | 4 | 40.101, 26.385 | Çanakkale yöresi (Kepez) |
| 1657 | hollanda-seylani | kimse (boş) | 4 | 6.631, 79.936 | Kotte (Sri Jayawardenapura Kotte) |
| 1850 | inuit | inuit (bosluk) | 4 | 60.335, -64.553 | Killiniq (Port Burwell) |
| 1914 | almanya | cin-cumhuriyeti (kirinti) | 4 | 35.891, 120.078 | Qingdao (Tsingtau) |
| 1914 | rusya | afganistan (kirinti) | 4 | 38.442, 70.929 | Maymay |
| 1914 | arjantin-cumhuriyeti | sili-cumhuriyeti (bosluk) | 4 | -54.314, -70.503 | Fuerte Bulnes |
| 1900 | almanya | qing-hanedani (kirinti) | 4 | 35.891, 120.078 | Qingdao (Tsingtau) |
| 1900 | rusya | afganistan (kirinti) | 4 | 38.442, 70.929 | Maymay |
| 1900 | arjantin-cumhuriyeti | sili-cumhuriyeti (bosluk) | 4 | -54.314, -70.503 | Fuerte Bulnes |
| 1930 | arjantin-cumhuriyeti | arjantin-cumhuriyeti (kirinti) | 4 | -54.314, -70.503 | Fuerte Bulnes |
| 1930 | kolombiya-cumhuriyeti | venezuela-cumhuriyeti (kirinti) | 4 | 7.833, -71.561 | San Cristóbal (Táchira) |
| 2000 | arjantin-cumhuriyeti | arjantin-cumhuriyeti (kirinti) | 4 | -54.314, -70.503 | Fuerte Bulnes |
| 2000 | kolombiya-cumhuriyeti | venezuela-cumhuriyeti (kirinti) | 4 | 7.833, -71.561 | San Cristóbal (Táchira) |
| 2000 | gine-bissau | senegal (kirinti) | 4 | 12.667, -15.547 | Sedhiou |
| 1453 | kotte-krallik | kimse (boş) | 4 | 6.626, 79.938 | Kotte (Sri Jayawardenapura Kotte) |
| 1850 | rusya | dene (paylasim) | 4 | 59.889, -152.919 | Iliamna / Nondalton (Dena'ina) |
| 1914 | arjantin-cumhuriyeti | sili-cumhuriyeti (kirinti) | 4 | -36.153, -70.581 | San Clemente (Şili) |
| 1914 | arjantin-cumhuriyeti | sili-cumhuriyeti (kirinti) | 4 | -41.425, -72.338 | Puerto Montt |
| 1914 | cin-cumhuriyeti | rusya (kirinti) | 4 | 51.481, 119.985 | Kapsama 348 · Argun batısı (50.4°K 119.1°D) |
| 1914 | belcika-kongo | ingiliz-uganda-himayesi (kirinti) | 4 | -0.595, 29.577 | Kisoro |
| 1900 | kongo-serbest-devleti | ingiliz-uganda-himayesi (kirinti) | 4 | -0.595, 29.577 | Kisoro |
| 1900 | arjantin-cumhuriyeti | arjantin-cumhuriyeti (hat-dayama) | 4 | -36.153, -70.581 | San Clemente (Şili) |
| 1900 | arjantin-cumhuriyeti | sili-cumhuriyeti (kirinti) | 4 | -41.425, -72.338 | Puerto Montt |
| 1900 | sili-cumhuriyeti | guney-konu-kanal-halklari (kirinti) | 4 | -47.679, -74.285 | Beyan G48.20 B73.30 |
| 1900 | qing-hanedani | rusya (kirinti) | 4 | 51.481, 119.985 | Kapsama 348 · Argun batısı (50.4°K 119.1°D) |
| 1930 | arjantin-cumhuriyeti | sili-cumhuriyeti (kirinti) | 4 | -41.425, -72.338 | Puerto Montt |
| 1930 | belcika-kongo | ingiliz-uganda-himayesi (kirinti) | 4 | -0.595, 29.577 | Kisoro |
| 2000 | katar | suudi-arabistan (kirinti) | 4 | 24.893, 50.708 | Katar Yarımadası (iç, dolgu) |
| 2000 | arjantin-cumhuriyeti | sili-cumhuriyeti (kirinti) | 4 | -41.425, -72.338 | Puerto Montt |
| 2000 | cin-halk-cumhuriyeti | cin-halk-cumhuriyeti (hat-dayama) | 4 | 51.481, 119.985 | Kapsama 348 · Argun batısı (50.4°K 119.1°D) |
| 2000 | birlesik-arap-emirlikleri | suudi-arabistan (kirinti) | 4 | 24.417, 51.311 | Ghuwaifat |
| 1228 | campa | angkor-kmer (kirinti) | 4 | 12.613, 107.584 | Kratie |
| 1228 | zengi-musul | abbasi (kirinti) | 4 | 34.273, 43.061 | Tikrit |
| 1453 | kastilya | granada (kirinti) | 4 | 37.67, -2.837 | Los Millares |
| 1657 | ingiltere | iskocya (kirinti) | 4 | 58.522, -4.611 | Wick |
| 1657 | nguyen-beyligi | kamboc-kralligi (bosluk) | 4 | 12.613, 107.584 | Kratie |
| 1657 | bambara | kimse (boş) | 4 | 15.724, -4.323 | Mopti |
| 1850 | kosta-rika-cumhuriyeti | kolombiya-cumhuriyeti (kirinti) | 4 | 8.755, -83.632 | Cartago (Kosta Rika) |
| 1850 | ingiliz-kuzey-amerika | inuit (kirinti) | 4 | 58.123, -63.04 | Hebron (Labrador) |
| 1850 | ingiliz-kuzey-amerika | kimse (boş) | 4 | 63.866, -111.61 | Łutsël K'é (Snowdrift, Büyük Köle Gölü doğusu) |
| 1850 | belcika | luksemburg-hollanda-birligi (kirinti) | 4 | 50.139, 6.132 | Clervaux |
| 1850 | nguyen-hanedani | kamboc-kralligi (kirinti) | 4 | 12.613, 107.584 | Kratie |
| 1850 | bambara | kimse (boş) | 4 | 15.724, -4.323 | Mopti |
| 1850 | bunyoro | buganda (kirinti) | 4 | 1.362, 32.654 | Lira |
| 1914 | fransiz-cinhindi | kamboc-kralligi (kirinti) | 4 | 12.613, 107.584 | Kratie |
| 1900 | fransiz-cinhindi | kamboc-kralligi (kirinti) | 4 | 12.613, 107.584 | Kratie |
| 1930 | fransiz-cinhindi | kamboc-kralligi (kirinti) | 4 | 12.613, 107.584 | Kratie |
| 1930 | arjantin-cumhuriyeti | uruguay-cumhuriyeti (kirinti) | 4 | -32.567, -57.957 | Villaguay |
| 1930 | finlandiya | norvec (kirinti) | 4 | 70.893, 27.407 | Tana bru |
| 1930 | guneybati-afrika-mandasi | ingiliz-kuzey-rodezya (kirinti) | 4 | -16.824, 23.772 | Sioma |
| 2000 | arjantin-cumhuriyeti | uruguay-cumhuriyeti (kirinti) | 4 | -32.567, -57.957 | Villaguay |
| 2000 | finlandiya | norvec (kirinti) | 4 | 70.893, 27.407 | Tana bru |
| 2000 | namibya | zambiya (kirinti) | 4 | -16.824, 23.772 | Sioma |
| 2000 | vietnam-sosyalist-cumhuriyeti | kamboc-kralligi (kirinti) | 4 | 12.613, 107.584 | Kratie |
| 1453 | campa | kamboc-kralligi (bosluk) | 4 | 12.606, 107.575 | Kratie |
| 1850 | inuit | dene (kirinti) | 4 | 56.318, -131.959 | Wrangell (Redut Sv. Dionisiy) |
| 1914 | kosta-rika-cumhuriyeti | panama-cumhuriyeti (kirinti) | 4 | 8.754, -83.632 | Cartago (Kosta Rika) |
| 1914 | cin-cumhuriyeti | rusya (kirinti) | 4 | 52.445, 126.289 | Zeya (Zeyskiy Sklad) |
| 1914 | kanada | abd (kirinti) | 4 | 56.318, -131.959 | Wrangell (Redut Sv. Dionisiy) |
| 1900 | kosta-rika-cumhuriyeti | kolombiya-cumhuriyeti (kirinti) | 4 | 8.754, -83.632 | Cartago (Kosta Rika) |
| 1900 | qing-hanedani | rusya (kirinti) | 4 | 52.445, 126.289 | Zeya (Zeyskiy Sklad) |
| 1900 | kanada | kanada (bosluk) | 4 | 56.318, -131.959 | Wrangell (Redut Sv. Dionisiy) |
| 1930 | fransa-cumhuriyet | belcika-kongo (kirinti) | 4 | -4.477, 15.11 | Kinşasa (Léopoldville) |
| 1930 | kanada | kanada (bosluk) | 4 | 56.318, -131.959 | Wrangell (Redut Sv. Dionisiy) |
| 2000 | kanada | abd (hat-dayama) | 4 | 56.318, -131.959 | Wrangell (Redut Sv. Dionisiy) |
| 2000 | cin-halk-cumhuriyeti | cin-halk-cumhuriyeti (hat-dayama) | 4 | 52.444, 126.29 | Zeya (Zeyskiy Sklad) |
| 1850 | ingiliz-kuzey-amerika | dene (kirinti) | 4 | 66.424, -123.541 | Colville Lake (K'áhbamı̨túé) |
| 1850 | inuit | inuit (bosluk) | 4 | 60.385, -64.76 | Killiniq (Port Burwell) |
| 1914 | kanada | dene (kirinti) | 4 | 66.424, -123.541 | Colville Lake (K'áhbamı̨túé) |
| 1900 | kanada | dene (kirinti) | 4 | 66.424, -123.541 | Colville Lake (K'áhbamı̨túé) |
| 1930 | ingiltere | ingiliz-kuzey-rodezya (kirinti) | 4 | -17.511, 24.788 | Kasane |
| 1930 | abd | meksika (kirinti) | 4 | 31.534, -111.932 | Tubac |
| 2000 | bulgaristan | makedonya (kirinti) | 4 | 42.328, 22.342 | Kriva Palanka |
| 2000 | abd | meksika (kirinti) | 4 | 31.534, -111.932 | Tubac |
| 1657 | bremen-sehri | isvec (kirinti) | 4 | 53.59, 8.542 | Hambergen |
| 1657 | rusya | isvec (kirinti) | 4 | 62.987, 32.378 | Joensuu |
| 1850 | rusya | finlandiya-buyuk-dukaligi (kirinti) | 4 | 62.976, 32.394 | Joensuu |
| 1850 | ingiliz-kuzey-amerika | inuit (kirinti) | 4 | 57.461, -62.478 | Kangiva (Nain iç bölgesi) |
| 1850 | ingiliz-kuzey-amerika | inuit (kirinti) | 4 | 69.112, -118.409 | Bernard Harbour (Bakır İnuit) |
| 1850 | ingiliz-kuzey-amerika | dene (kirinti) | 4 | 66.385, -123.824 | Colville Lake (K'áhbamı̨túé) |
| 1914 | rusya | finlandiya-buyuk-dukaligi (kirinti) | 4 | 62.976, 32.394 | Joensuu |
| 1914 | guatemala | meksika (kirinti) | 4 | 18.171, -89.437 | Calakmul |
| 1914 | cin-cumhuriyeti | rusya (kirinti) | 4 | 49.369, 129.279 | Blagoveşçensk |
| 1914 | kanada | dene (kirinti) | 4 | 66.385, -123.824 | Colville Lake (K'áhbamı̨túé) |
| 1900 | rusya | afganistan (kirinti) | 4 | 37.335, 73.089 | Serhad (Vahan) |
| 1900 | rusya | finlandiya-buyuk-dukaligi (kirinti) | 4 | 62.976, 32.394 | Joensuu |
| 1900 | guatemala | meksika (kirinti) | 4 | 18.171, -89.437 | Calakmul |
| 1900 | siyam-chakri | fransiz-cinhindi (kirinti) | 4 | 20.413, 100.619 | Ban Houayxay |
| 1900 | qing-hanedani | rusya (kirinti) | 4 | 49.369, 129.279 | Blagoveşçensk |
| 1900 | kanada | dene (kirinti) | 4 | 66.385, -123.824 | Colville Lake (K'áhbamı̨túé) |
| 1930 | sovyet-rusya | finlandiya (kirinti) | 4 | 62.976, 32.394 | Joensuu |
| 1930 | sili-cumhuriyeti | arjantin-cumhuriyeti (kirinti) | 4 | -38.868, -70.972 | Lonquimay |
| 1930 | cin-cumhuriyeti | sovyet-rusya (bosluk) | 4 | 49.369, 129.279 | Blagoveşçensk |
| 2000 | sovyet-rusya | kimse (boş) | 4 | 53.383, 73.352 | Stepnogorsk |
| 2000 | cin-halk-cumhuriyeti | cin-halk-cumhuriyeti (hat-dayama) | 4 | 49.369, 129.279 | Blagoveşçensk |
| 2000 | birlesik-arap-emirlikleri | katar (kirinti) | 4 | 24.616, 51.345 | Ghuwaifat |
| 1850 | ingiliz-kuzey-amerika | ingiliz-kuzey-amerika (paylasim) | 4 | 62.355, -111.853 | Łutsël K'é (Snowdrift, Büyük Köle Gölü doğusu) |
| 1850 | dene | ingiliz-kuzey-amerika (bosluk) | 4 | 62.137, -112.329 | Łutsël K'é (Snowdrift, Büyük Köle Gölü doğusu) |
| 1914 | fransiz-ekvator-afrikasi | fransa-cumhuriyet (kirinti) | 4 | 3.99, 18.644 | Bangi (Bangui) |
| 1930 | cekoslovakya | macaristan-naiplik (kirinti) | 4 | 48.042, 19.579 | Fülek (Fiľakovo) |
| 2000 | azerbaycan-cumhuriyeti | iran (kirinti) | 4 | 39.391, 47.304 | Hadrut |
| 2000 | togo | yukari-volta-burkina (kirinti) | 4 | 11.11, -0.069 | Tenkodogo |
| 1657 | bunyoro | buganda (kirinti) | 3 | 1.368, 32.657 | Lira |
| 1850 | ingiliz-kuzey-amerika | inuit (kirinti) | 3 | 58.212, -62.856 | Hebron (Labrador) |
| 1914 | cin-cumhuriyeti | rusya (kirinti) | 3 | 52.688, 126.057 | Zeya (Zeyskiy Sklad) |
| 1914 | ingiliz-kuzey-rodezya | belcika-kongo (kirinti) | 3 | -8.773, 30.533 | Pepa |
| 1914 | japon-kore | cin-cumhuriyeti (kirinti) | 3 | 42.346, 128.215 | Hyesan |
| 1900 | qing-hanedani | rusya (kirinti) | 3 | 52.688, 126.057 | Zeya (Zeyskiy Sklad) |
| 1930 | ingiliz-kuzey-rodezya | belcika-kongo (kirinti) | 3 | -8.773, 30.533 | Pepa |
| 2000 | cin-halk-cumhuriyeti | cin-halk-cumhuriyeti (hat-dayama) | 3 | 52.688, 126.057 | Zeya (Zeyskiy Sklad) |
| 1657 | rusya | cungar (kirinti) | 3 | 56.188, 71.618 | Omsk |
| 1657 | savoya | isvicre (kirinti) | 3 | 46.487, 6.415 | Thonon |
| 1850 | sardinya-piyemonte | isvicre (kirinti) | 3 | 46.487, 6.415 | Thonon |
| 1850 | ingiliz-kuzey-amerika | inuit (kirinti) | 3 | 58.483, -62.755 | Hebron (Labrador) |
| 1850 | ingiliz-kuzey-amerika | inuit (kirinti) | 3 | 69.211, -135.083 | Kittigazuit (Mackenzie İnuitleri) |
| 1850 | inuit | ingiliz-kuzey-amerika (kirinti) | 3 | 58.788, -70.118 | Kuujjuaq (Fort Chimo) |
| 1914 | fransa-cumhuriyet | isvicre (kirinti) | 3 | 46.484, 6.419 | Thonon |
| 1914 | arjantin-cumhuriyeti | sili-cumhuriyeti (kirinti) | 3 | -42.096, -72.487 | Puerto Montt |
| 1914 | sili-cumhuriyeti | arjantin-cumhuriyeti (kirinti) | 3 | -48.928, -73.008 | Beyan G49.5 B72.5 |
| 1914 | hollanda-guyanasi | ingiliz-guyanasi (kirinti) | 3 | 5.279, -57.281 | New Amsterdam (Berbice) |
| 1900 | arjantin-cumhuriyeti | arjantin-cumhuriyeti (kirinti) | 3 | -42.092, -72.486 | Puerto Montt |
| 1900 | hollanda-guyanasi | oyana-trio-halklari (hat-dayama) | 3 | 5.279, -57.281 | New Amsterdam (Berbice) |
| 1900 | guney-konu-kanal-halklari | arjantin-cumhuriyeti (kirinti) | 3 | -48.928, -73.008 | Beyan G49.5 B72.5 |
| 1930 | almanya | danimarka (kirinti) | 3 | 54.924, 9.752 | Sønderborg |
| 1930 | sovyet-rusya | finlandiya (kirinti) | 3 | 69.64, 32.498 | Petsamo (Peçenga) |
| 1930 | fransa-cumhuriyet | isvicre (kirinti) | 3 | 46.484, 6.419 | Thonon |
| 1930 | arjantin-cumhuriyeti | arjantin-cumhuriyeti (kirinti) | 3 | -42.096, -72.487 | Puerto Montt |
| 1930 | sili-cumhuriyeti | arjantin-cumhuriyeti (kirinti) | 3 | -48.928, -73.008 | Beyan G49.5 B72.5 |
| 1930 | hollanda-guyanasi | ingiliz-guyanasi (kirinti) | 3 | 5.279, -57.281 | New Amsterdam (Berbice) |
| 2000 | arjantin-cumhuriyeti | arjantin-cumhuriyeti (kirinti) | 3 | -42.096, -72.487 | Puerto Montt |
| 2000 | mali | nijer (kirinti) | 3 | 19.111, 4.273 | Kapsama 295 · Cezayir çölü 11 (20.1°K 4.6°D) |
| 2000 | almanya-birlesik | danimarka (kirinti) | 3 | 54.924, 9.752 | Sønderborg |
| 1850 | ingiliz-kuzey-amerika | inuit (kirinti) | 3 | 57.187, -61.873 | Nain (Labrador) |
| 1850 | ingiliz-hindistani | kalat-hanligi (kirinti) | 3 | 27.392, 66.726 | Bela (Las Bela) |
| 1914 | kuzey-borneo | hollanda-dogu-hint (kirinti) | 3 | 3.942, 117.596 | Tawau kıyısı (bölge) |
| 1914 | abd | kanada (kirinti) | 3 | 60.102, -134.484 | Atlin |
| 1914 | ingiliz-hindistani | kalat-hanligi (kirinti) | 3 | 27.392, 66.726 | Bela (Las Bela) |
| 1914 | kanada | abd (bosluk) | 3 | 58.37, -134.638 | Skagway |
| 1914 | fransiz-ekvator-afrikasi | fransa-cumhuriyet (kirinti) | 3 | 4.927, 20.074 | Bambari |
| 1900 | kuzey-borneo | hollanda-dogu-hint (kirinti) | 3 | 3.942, 117.596 | Tawau kıyısı (bölge) |
| 1900 | fransa-cumhuriyet | isvicre (kirinti) | 3 | 46.487, 6.415 | Thonon |
| 1900 | sili-cumhuriyeti | guney-konu-kanal-halklari (kirinti) | 3 | -47.717, -74.246 | Beyan G48.20 B73.30 |
| 1900 | ingiliz-hindistani | kalat-hanligi (kirinti) | 3 | 27.392, 66.726 | Bela (Las Bela) |
| 1900 | viktorya-kolonisi | guney-avustralya (kirinti) | 3 | -38.363, 142.382 | Mount Gambier |
| 1930 | ingiliz-hindistani | kalat-hanligi (kirinti) | 3 | 27.392, 66.726 | Bela (Las Bela) |
| 2000 | fransa-cumhuriyet | isvicre (kirinti) | 3 | 46.487, 6.415 | Thonon |
| 2000 | abd | kanada (kirinti) | 3 | 60.102, -134.484 | Atlin |
| 2000 | ingiliz-malaya | endonezya-cumhuriyeti (kirinti) | 3 | 3.942, 117.595 | Tawau kıyısı (bölge) |
| 2000 | kanada | abd (bosluk) | 3 | 58.37, -134.638 | Skagway |
| 2000 | kongo-kinsasa | kongo-kinsasa (hat-dayama) | 3 | -2.295, 16.179 | Cambala (Djambala) |
| 1850 | rusya | dene (paylasim) | 3 | 60.213, -152.883 | Kenai (Nikolayevskiy Redut) |
| 1850 | ingiliz-kuzey-amerika | ingiliz-kuzey-amerika (paylasim) | 3 | 62.556, -111.566 | Łutsël K'é (Snowdrift, Büyük Köle Gölü doğusu) |
| 1850 | sulu-sultanligi | sulu-sultanligi (bosluk) | 3 | 3.94, 117.595 | Tawau kıyısı (bölge) |
| 1914 | alman-guneybati-afrikasi | ingiliz-kuzey-rodezya (kirinti) | 3 | -17.567, 24.971 | Kasane |
| 1914 | brezilya-cumhuriyeti | hollanda-guyanasi (kirinti) | 3 | 2.336, -56.11 | Beyan K3.5 B56.5 |
| 1914 | cin-cumhuriyeti | rusya (kirinti) | 3 | 52.764, 126.09 | Zeya (Zeyskiy Sklad) |
| 1914 | cin-cumhuriyeti | rusya (kirinti) | 3 | 52.619, 125.969 | Albazin |
| 1900 | alman-guneybati-afrikasi | ingiliz-kuzey-rodezya (kirinti) | 3 | -17.567, 24.971 | Kasane |
| 1900 | qing-hanedani | rusya (kirinti) | 3 | 52.764, 126.09 | Zeya (Zeyskiy Sklad) |
| 1900 | qing-hanedani | rusya (kirinti) | 3 | 52.619, 125.969 | Albazin |
| 1900 | bati-avustralya | pilbara-murchison-aborijin (paylasim) | 3 | -26.38, 113.526 | Carnarvon |
| 2000 | brezilya-cumhuriyeti | surinam (kirinti) | 3 | 2.336, -56.11 | Beyan K3.5 B56.5 |
| 2000 | cin-halk-cumhuriyeti | cin-halk-cumhuriyeti (hat-dayama) | 3 | 52.762, 126.09 | Zeya (Zeyskiy Sklad) |
| 2000 | cin-halk-cumhuriyeti | cin-halk-cumhuriyeti (hat-dayama) | 3 | 52.622, 125.968 | Albazin |
| 2000 | namibya | zambiya (kirinti) | 3 | -17.565, 24.968 | Kasane |
| 1850 | ingiliz-kuzey-amerika | dene (kirinti) | 3 | 61.431, -109.54 | Łutsël K'é (Snowdrift, Büyük Köle Gölü doğusu) |
| 1914 | ingiltere | ingiliz-kuzey-rodezya (kirinti) | 3 | -16.105, 28.865 | Lusaka |
| 1930 | iran | irak-kralligi (kirinti) | 3 | 30.457, 47.96 | Basra |
| 1930 | ingiltere | ingiliz-kuzey-rodezya (kirinti) | 3 | -16.105, 28.865 | Lusaka |
| 1930 | cekoslovakya | avusturya-cumhuriyet (kirinti) | 3 | 48.51, 16.513 | Mistelbach |
| 2000 | iran | irak-kralligi (kirinti) | 3 | 30.457, 47.961 | Basra |
| 1657 | modena | lucca-cumhuriyeti (kirinti) | 3 | 44.122, 10.607 | Lucca |
| 1914 | hollanda-guyanasi | brezilya-cumhuriyeti (kirinti) | 3 | 1.934, -56.448 | Beyan K1.5 B57.5 |
| 1900 | fransiz-cinhindi | fransiz-cinhindi (hat-dayama) | 3 | 19.842, 101.006 | Ban Houayxay |
| 1900 | bati-avustralya | pilbara-murchison-aborijin (paylasim) | 3 | -26.01, 113.726 | Carnarvon |
| 2000 | gana | yukari-volta-burkina (kirinti) | 3 | 12.141, -2.988 | Vagadugu (Ouagadougou) |
| 1453 | isvec-birlik-oncesi | novgorod (kirinti) | 3 | 64.528, 31.882 | Kem |
| 1657 | isvec | rusya (kirinti) | 3 | 64.528, 31.882 | Kem |
| 1657 | papalik | san-marino (kirinti) | 3 | 43.741, 12.192 | Novafeltria |
| 1657 | parma | ispanya (kirinti) | 3 | 45.036, 10.52 | Guastalla |
| 1657 | ace-sultanligi | dogu-sumatra-sultanliklari (kirinti) | 3 | 2.733, 98.881 | Barus |
| 1850 | finlandiya-buyuk-dukaligi | rusya (kirinti) | 3 | 64.528, 31.882 | Kem |
| 1850 | ingiliz-kuzey-amerika | inuit (bosluk) | 3 | 69.935, -129.858 | Kittigazuit (Mackenzie İnuitleri) |
| 1914 | finlandiya-buyuk-dukaligi | rusya (kirinti) | 3 | 64.528, 31.882 | Kem |
| 1900 | finlandiya-buyuk-dukaligi | rusya (kirinti) | 3 | 64.528, 31.882 | Kem |
| 1900 | sili-cumhuriyeti | guney-konu-kanal-halklari (kirinti) | 3 | -47.741, -74.075 | Beyan G48.20 B73.30 |
| 1900 | ace-sultanligi | hollanda-dogu-hint (kirinti) | 3 | 2.733, 98.881 | Barus |
| 1900 | queensland | cape-york-aborijin (kirinti) | 3 | -12.452, 141.698 | Weipa Misyonu |
| 1930 | sovyet-rusya | finlandiya (kirinti) | 3 | 69.643, 32.365 | Petsamo (Peçenga) |
| 1930 | fransa-cumhuriyet | fransiz-ekvator-afrikasi (kirinti) | 3 | -4.876, 14.438 | Mbanza-Ngungu (Thysville) |
| 1930 | finlandiya | sovyet-rusya (kirinti) | 3 | 64.528, 31.882 | Kem |
| 1930 | fransiz-togo | fransa-cumhuriyet (kirinti) | 3 | 11.11, -0.069 | Tenkodogo |
| 2000 | finlandiya | sovyet-rusya (kirinti) | 3 | 64.528, 31.882 | Kem |
| 2000 | surinam | brezilya-cumhuriyeti (kirinti) | 3 | 1.927, -56.431 | Beyan K1.5 B57.5 |
| 1657 | iskocya | ingiltere (kirinti) | 3 | 57.659, -3.091 | Inverness |
| 1657 | qing-hanedani | joseon (kirinti) | 3 | 42.684, 131.254 | Vladivostok |
| 1850 | finlandiya-buyuk-dukaligi | isvec (kirinti) | 3 | 68.762, 21.325 | Kilpisjärvi |
| 1850 | ingiltere | sine-salum (kirinti) | 3 | 13.709, -16.515 | Bathurst (Banjul) |
| 1850 | ingiliz-kuzey-amerika | ingiliz-kuzey-amerika (paylasim) | 3 | 69.004, -134.935 | Kittigazuit (Mackenzie İnuitleri) |
| 1850 | inuit | ingiliz-kuzey-amerika (kirinti) | 3 | 58.762, -69.958 | Kuujjuaq (Fort Chimo) |
| 1914 | finlandiya-buyuk-dukaligi | isvec (kirinti) | 3 | 68.762, 21.325 | Kilpisjärvi |
| 1914 | kuzey-borneo | hollanda-dogu-hint (kirinti) | 3 | 3.891, 117.608 | Tawau kıyısı (bölge) |
| 1914 | ingiliz-svaziland | guney-afrika-birligi (kirinti) | 3 | -25.068, 31.254 | Tjate (Pedi) |
| 1900 | finlandiya-buyuk-dukaligi | isvec (kirinti) | 3 | 68.762, 21.325 | Kilpisjärvi |
| 1900 | kuzey-borneo | hollanda-dogu-hint (kirinti) | 3 | 3.891, 117.608 | Tawau kıyısı (bölge) |
| 2000 | fas | moritanya (kirinti) | 3 | 22.402, -16.456 | Villa Cisneros (Dahla) |
| 2000 | svaziland | guney-afrika-cumhuriyeti (kirinti) | 3 | -25.068, 31.254 | Tjate (Pedi) |
| 2000 | almanya-birlesik | avusturya-ikinci-cumhuriyet (kirinti) | 3 | 48.435, 13.968 | Wegscheid |
| 1453 | kirim | altinorda (kirinti) | 3 | 46.077, 34.448 | Or Kapı (Ferahkirman) |
| 1850 | isvicre | avusturya (kirinti) | 3 | 47.139, 10.024 | Kapsama 461 · Lihtenştayn çevresi, Avusturya yakası 1 |
| 1850 | sulu-sultanligi | sulu-sultanligi (kirinti) | 3 | 3.891, 117.608 | Tawau kıyısı (bölge) |
| 1850 | inuit | inuit (bosluk) | 3 | 60.308, -64.607 | Killiniq (Port Burwell) |
| 1850 | kalat-hanligi | ingiliz-hindistani (kirinti) | 3 | 28.102, 67.197 | Kalat (Kelat) |
| 1914 | norvec | isvec (kirinti) | 3 | 58.928, 11.903 | Halden |
| 1914 | newfoundland-dominyonu | newfoundland-dominyonu (paylasim) | 3 | 60.308, -64.607 | Killiniq (Port Burwell) |
| 1900 | rusya | buhara (kirinti) | 3 | 37.42, 73.221 | Serhad (Vahan) |
| 1900 | kalat-hanligi | ingiliz-hindistani (kirinti) | 3 | 28.102, 67.197 | Kalat (Kelat) |
| 1930 | norvec | isvec (kirinti) | 3 | 58.928, 11.903 | Halden |
| 1930 | isvicre | avusturya-cumhuriyet (kirinti) | 3 | 47.139, 10.024 | Kapsama 461 · Lihtenştayn çevresi, Avusturya yakası 1 |
| 1930 | newfoundland-dominyonu | newfoundland-dominyonu (paylasim) | 3 | 60.308, -64.607 | Killiniq (Port Burwell) |
| 1930 | kalat-hanligi | ingiliz-hindistani (kirinti) | 3 | 28.102, 67.197 | Kalat (Kelat) |
| 2000 | norvec | isvec (kirinti) | 3 | 58.928, 11.903 | Halden |
| 2000 | ingiliz-malaya | endonezya-cumhuriyeti (kirinti) | 3 | 3.891, 117.608 | Tawau kıyısı (bölge) |
| 1850 | dene | ingiliz-kuzey-amerika (bosluk) | 2 | 63.715, -111.733 | Łutsël K'é (Snowdrift, Büyük Köle Gölü doğusu) |
| 1914 | ispanya | kimse (boş) | 2 | 22.404, -16.455 | Villa Cisneros (Dahla) |
| 1914 | cin-cumhuriyeti | rusya (kirinti) | 2 | 52.518, 126.207 | Zeya (Zeyskiy Sklad) |
| 1914 | newfoundland-dominyonu | newfoundland-dominyonu (kirinti) | 2 | 59.789, -64.196 | Killiniq (Port Burwell) |
| 1914 | fransiz-ekvator-afrikasi | fransa-cumhuriyet (kirinti) | 2 | 5.145, 19.524 | Bangi (Bangui) |
| 1900 | meksika | abd (kirinti) | 2 | 31.327, -114.876 | Misión San Vicente Ferrer |
| 1900 | qing-hanedani | rusya (kirinti) | 2 | 52.518, 126.207 | Zeya (Zeyskiy Sklad) |
| 1930 | ispanya | kimse (boş) | 2 | 22.404, -16.455 | Villa Cisneros (Dahla) |
| 1930 | newfoundland-dominyonu | newfoundland-dominyonu (kirinti) | 2 | 59.789, -64.196 | Killiniq (Port Burwell) |
| 2000 | cin-halk-cumhuriyeti | cin-halk-cumhuriyeti (hat-dayama) | 2 | 52.518, 126.207 | Zeya (Zeyskiy Sklad) |
| 1453 | altinorda | mogulistan (kirinti) | 2 | 46.764, 78.725 | Kopal (Kapal) |
| 1657 | kazak-hanligi | kazak-hanligi (paylasim) | 2 | 46.764, 78.725 | Kopal (Kapal) |
| 1900 | oyana-trio-halklari | oyana-trio-halklari (hat-dayama) | 2 | 5.228, -57.275 | New Amsterdam (Berbice) |
| 1900 | bati-avustralya | pilbara-murchison-aborijin (paylasim) | 2 | -26.095, 113.714 | Carnarvon |
| 1930 | brezilya-cumhuriyeti | uruguay-cumhuriyeti (kirinti) | 2 | -32.123, -54.158 | Treinta y Tres |
| 2000 | brezilya-cumhuriyeti | uruguay-cumhuriyeti (kirinti) | 2 | -32.123, -54.158 | Treinta y Tres |
| 1453 | malay-sultanliklari | pagaruyung (kirinti) | 2 | -1.896, 101.888 | Indrapura |
| 1657 | isvec | rusya (kirinti) | 2 | 61.646, 31.206 | Olonets |
| 1657 | kazak-hanligi | cungar (kirinti) | 2 | 51.238, 78.043 | Pavlodar (Koryakov) |
| 1657 | dogu-sumatra-sultanliklari | pagaruyung (kirinti) | 2 | -1.897, 101.888 | Indrapura |
| 1657 | kuzey-yuan | rusya (kirinti) | 2 | 54.196, 111.544 | Barguzin |
| 1657 | OSMANLI | fas (kirinti) | 2 | 35.113, -2.346 | Nador |
| 1850 | dogu-sumatra-sultanliklari | hollanda-dogu-hint (kirinti) | 2 | -1.898, 101.888 | Indrapura |
| 1914 | ingiltere | ingiliz-guney-rodezya (kirinti) | 2 | -16.24, 28.857 | Karoi |
| 1930 | ingiltere | ingiliz-guney-rodezya (kirinti) | 2 | -16.24, 28.857 | Karoi |
| 1930 | ingiltere | irlanda-serbest-devlet (kirinti) | 2 | 54.056, -6.203 | Dundalk |
| 1930 | italya | isvicre (kirinti) | 2 | 46.795, 9.316 | Chur (Coira) |
| 2000 | ingiltere | irlanda-serbest-devlet (kirinti) | 2 | 54.056, -6.203 | Dundalk |
| 1453 | altinorda | nogay (kirinti) | 2 | 45.56, 52.778 | Şetpe |
| 1657 | timor-beylikleri | portekiz (kirinti) | 2 | -8.753, 120.124 | Waingapu (Sumba) |
| 1850 | ingiliz-kuzey-amerika | dene (kirinti) | 2 | 61.494, -109.492 | Łutsël K'é (Snowdrift, Büyük Köle Gölü doğusu) |
| 1850 | ingiliz-kuzey-amerika | ingiliz-kuzey-amerika (bosluk) | 2 | 62.255, -112.058 | Łutsël K'é (Snowdrift, Büyük Köle Gölü doğusu) |
| 1850 | sili-cumhuriyeti | guney-konu-kanal-halklari (bosluk) | 2 | -51.761, -72.492 | Puerto Natales |
| 1850 | turkmen | turkmen (paylasim) | 2 | 45.56, 52.778 | Şetpe |
| 1850 | abd | ingiliz-kuzey-amerika (bosluk) | 2 | 46.541, -84.347 | Sault Ste. Marie (Ontario) |
| 1850 | hollanda-dogu-hint | portekiz (kirinti) | 2 | -8.754, 120.127 | Waingapu (Sumba) |
| 1914 | ingiltere | ingiliz-guney-rodezya (kirinti) | 2 | -20.206, 32.856 | Umtali (Mutare) |
| 1914 | fransa-cumhuriyet | fransiz-ekvator-afrikasi (kirinti) | 2 | -4.73, 14.876 | Mbanza-Ngungu (Thysville) |
| 1914 | italya | isvicre (kirinti) | 2 | 46.795, 9.316 | Chur (Coira) |
| 1914 | abd | kanada (kirinti) | 2 | 46.541, -84.347 | Sault Ste. Marie (Ontario) |
| 1900 | italya | isvicre (kirinti) | 2 | 46.795, 9.316 | Chur (Coira) |
| 1900 | sili-cumhuriyeti | sili-cumhuriyeti (paylasim) | 2 | -51.758, -72.492 | Puerto Natales |
| 1900 | abd | kanada (kirinti) | 2 | 46.541, -84.347 | Sault Ste. Marie (Ontario) |
| 1930 | abd | kanada (kirinti) | 2 | 46.541, -84.347 | Sault Ste. Marie (Ontario) |
| 1930 | abd | meksika (kirinti) | 2 | 31.922, -113.91 | Sonoyta (Sonoita) |
| 2000 | abd | kanada (kirinti) | 2 | 46.541, -84.347 | Sault Ste. Marie (Ontario) |
| 2000 | abd | meksika (kirinti) | 2 | 31.922, -113.91 | Sonoyta (Sonoita) |
| 1453 | livonya-tarikati | isvec-birlik-oncesi (kirinti) | 2 | 59.989, 23.555 | Helsinki |
| 1657 | rusya | isvec (kirinti) | 2 | 63.016, 32.109 | Joensuu |
| 1657 | maliseet | fransa (kirinti) | 2 | 45.746, -67.836 | Saint John (NB) |
| 1850 | finlandiya-buyuk-dukaligi | rusya (kirinti) | 2 | 59.613, 25.568 | Tallinn (Reval) |
| 1850 | rusya | finlandiya-buyuk-dukaligi (kirinti) | 2 | 63.016, 32.109 | Joensuu |
| 1850 | rusya | finlandiya-buyuk-dukaligi (kirinti) | 2 | 59.989, 23.555 | Helsinki |
| 1850 | inuit | ingiliz-kuzey-amerika (kirinti) | 2 | 58.755, -70.086 | Kuujjuaq (Fort Chimo) |
| 1914 | finlandiya-buyuk-dukaligi | rusya (kirinti) | 2 | 59.613, 25.568 | Tallinn (Reval) |
| 1914 | rusya | finlandiya-buyuk-dukaligi (kirinti) | 2 | 63.016, 32.109 | Joensuu |
| 1914 | nikaragua-cumhuriyeti | kimse (boş) | 2 | 10.318, -83.656 | Cartago (Kosta Rika) |
| 1914 | belcika-kongo | portekiz-angola (kirinti) | 2 | -11.19, 23.889 | Kazombo |
| 1900 | finlandiya-buyuk-dukaligi | rusya (kirinti) | 2 | 59.613, 25.568 | Tallinn (Reval) |
| 1900 | kongo-serbest-devleti | ovimbundu (kirinti) | 2 | -11.19, 23.889 | Kazombo |
| 1900 | rusya | finlandiya-buyuk-dukaligi (kirinti) | 2 | 63.016, 32.109 | Joensuu |
| 1900 | rusya | finlandiya-buyuk-dukaligi (kirinti) | 2 | 59.989, 23.555 | Helsinki |
| 1900 | nikaragua-cumhuriyeti | kimse (boş) | 2 | 10.318, -83.656 | Cartago (Kosta Rika) |
| 1900 | kanada | dene (kirinti) | 2 | 66.549, -122.712 | Déline (Fort Franklin, Büyük Ayı Gölü) |
| 1930 | sovyet-rusya | finlandiya (kirinti) | 2 | 63.016, 32.109 | Joensuu |
| 1930 | nikaragua-cumhuriyeti | kosta-rika-cumhuriyeti (kirinti) | 2 | 10.318, -83.656 | Cartago (Kosta Rika) |
| 1930 | finlandiya | estonya (kirinti) | 2 | 59.613, 25.568 | Tallinn (Reval) |
| 1930 | estonya | finlandiya (kirinti) | 2 | 59.989, 23.555 | Helsinki |
| 1930 | belcika-kongo | portekiz-angola (hat-dayama) | 2 | -11.19, 23.889 | Kazombo |
| 1930 | portekiz-mozambik | ingiliz-nyasaland (kirinti) | 2 | -14.111, 33.419 | Furancungo |
| 2000 | ekvador-cumhuriyeti | peru-cumhuriyeti (kirinti) | 2 | -4.861, -78.918 | Jaén de los Bracamoros |
| 2000 | nikaragua-cumhuriyeti | kosta-rika-cumhuriyeti (kirinti) | 2 | 10.318, -83.656 | Cartago (Kosta Rika) |
| 2000 | finlandiya | estonya-cumhuriyeti-yeniden (kirinti) | 2 | 59.613, 25.568 | Tallinn (Reval) |
| 2000 | ukrayna | ukrayna (kirinti) | 2 | 45.359, 36.773 | Yenikale |
| 2000 | kongo-kinsasa | angola (kirinti) | 2 | -11.19, 23.889 | Kazombo |
| 1657 | ingiltere | iskocya (kirinti) | 2 | 58.482, -4.739 | Wick |
| 1850 | ingiliz-kuzey-amerika | inuit (kirinti) | 2 | 69.062, -118.179 | Bernard Harbour (Bakır İnuit) |
| 1850 | ingiliz-kuzey-amerika | dene (kirinti) | 2 | 66.549, -122.701 | Déline (Fort Franklin, Büyük Ayı Gölü) |
| 1850 | dene | dene (kirinti) | 2 | 55.861, -131.043 | Wrangell (Redut Sv. Dionisiy) |
| 1914 | rusya | finlandiya-buyuk-dukaligi (kirinti) | 2 | 59.989, 23.555 | Helsinki |
| 1914 | kanada | kanada (bosluk) | 2 | 66.549, -122.701 | Déline (Fort Franklin, Büyük Ayı Gölü) |
| 1914 | fransiz-ekvator-afrikasi | belcika-kongo (kirinti) | 2 | 5.142, 19.609 | Bambari |
| 1900 | ingiltere | viktorya-kolonisi (kirinti) | 2 | -33.983, 140.948 | Mildura |
| 1930 | norvec | kimse (boş) | 2 | 69.336, 28.43 | İnari |
| 2000 | norvec | finlandiya (kirinti) | 2 | 69.336, 28.43 | İnari |
| 2000 | cin-halk-cumhuriyeti | cin-halk-cumhuriyeti (enklav-bag) | 2 | 49.602, 118.034 | Kapsama 348 · Argun batısı (50.4°K 119.1°D) |
| 2000 | estonya-cumhuriyeti-yeniden | finlandiya (kirinti) | 2 | 59.989, 23.555 | Helsinki |
| 1228 | fransa | kimse (boş) | 2 | 46.015, -1.306 | La Rochelle |
| 1453 | frizya-ozgurlugu | kimse (boş) | 2 | 53.259, 7.099 | Winschoten |
| 1657 | almanya | kimse (boş) | 2 | 53.259, 7.099 | Winschoten |
| 1850 | hannover | hollanda (kirinti) | 2 | 53.259, 7.099 | Winschoten |
| 1850 | ingiliz-kuzey-amerika | inuit (kirinti) | 2 | 58.484, -62.797 | Hebron (Labrador) |
| 1914 | almanya | hollanda (kirinti) | 2 | 53.259, 7.099 | Winschoten |
| 1914 | arjantin-cumhuriyeti | sili-cumhuriyeti (kirinti) | 2 | -54.458, -71.161 | Fuerte Bulnes |
| 1900 | almanya | hollanda (kirinti) | 2 | 53.259, 7.099 | Winschoten |
| 1900 | arjantin-cumhuriyeti | sili-cumhuriyeti (kirinti) | 2 | -54.458, -71.161 | Fuerte Bulnes |
| 1930 | almanya | hollanda (kirinti) | 2 | 53.259, 7.099 | Winschoten |
| 1930 | arjantin-cumhuriyeti | sili-cumhuriyeti (kirinti) | 2 | -54.458, -71.161 | Fuerte Bulnes |
| 2000 | sovyet-rusya | kimse (boş) | 2 | 61.209, 28.814 | Lappeenranta |
| 2000 | arjantin-cumhuriyeti | sili-cumhuriyeti (kirinti) | 2 | -54.458, -71.161 | Fuerte Bulnes |
| 2000 | libya-cumhuriyet-cemahiriye | cezayir (kirinti) | 2 | 23.655, 10.55 | Cânet (Djanet) |
| 2000 | almanya-birlesik | hollanda (kirinti) | 2 | 53.259, 7.099 | Winschoten |
| 1850 | ingiliz-kuzey-amerika | ingiliz-kuzey-amerika (bosluk) | 2 | 62.154, -112.306 | Łutsël K'é (Snowdrift, Büyük Köle Gölü doğusu) |
| 1850 | dene | ingiliz-kuzey-amerika (kirinti) | 2 | 62.886, -110.883 | Łutsël K'é (Snowdrift, Büyük Köle Gölü doğusu) |
| 1850 | valo | fransa-cumhuriyet (kirinti) | 2 | 16.891, -16.354 | Nder (Valo) |
| 1930 | paraguay-cumhuriyeti | brezilya-cumhuriyeti (kirinti) | 2 | -21.649, -57.594 | Fuerte Olimpo (Borbón) |
| 2000 | abd | kanada (kirinti) | 2 | 44.824, -67.055 | Saint John (NB) |
| 1850 | dene | ingiliz-kuzey-amerika (kirinti) | 2 | 62.343, -111.881 | Łutsël K'é (Snowdrift, Büyük Köle Gölü doğusu) |
| 1850 | nuxalk | ingiliz-kuzey-amerika (kirinti) | 2 | 53.0, -128.499 | Bella Bella (Fort McLoughlin) |
| 1914 | kanada | abd (kirinti) | 2 | 58.262, -134.396 | Skagway |
| 1914 | kri | kanada (kirinti) | 2 | 55.708, -86.194 | Fort Severn güneyi — Winisk |
| 1900 | kri | kanada (kirinti) | 2 | 55.708, -86.194 | Fort Severn güneyi — Winisk |
| 1930 | kri | kanada (kirinti) | 2 | 55.708, -86.194 | Fort Severn güneyi — Winisk |
| 2000 | kanada | abd (kirinti) | 2 | 58.262, -134.396 | Skagway |
| 1228 | norse-gronland | norse-gronland (kirinti) | 2 | 64.818, -51.873 | Sandnes (Vestribygð) |
| 1453 | nuu-cah-nulth | dene (kirinti) | 2 | 50.249, -124.803 | Yuquot (Nootka Sound) |
| 1657 | san-marino | papalik (kirinti) | 2 | 43.8, 12.4 | Novafeltria |
| 1850 | ingiliz-kuzey-amerika | kimse (boş) | 2 | 63.821, -111.706 | Łutsël K'é (Snowdrift, Büyük Köle Gölü doğusu) |
| 1850 | kri | ingiliz-kuzey-amerika (kirinti) | 2 | 55.71, -86.204 | Fort Severn güneyi — Winisk |
| 1914 | arjantin-cumhuriyeti | sili-cumhuriyeti (kirinti) | 2 | -54.465, -71.497 | Fuerte Bulnes |
| 1914 | luksemburg | almanya (kirinti) | 2 | 50.146, 6.145 | Clervaux |
| 1900 | arjantin-cumhuriyeti | sili-cumhuriyeti (kirinti) | 2 | -54.465, -71.497 | Fuerte Bulnes |
| 1900 | luksemburg | almanya (kirinti) | 2 | 50.146, 6.145 | Clervaux |
| 1930 | arjantin-cumhuriyeti | sili-cumhuriyeti (kirinti) | 2 | -54.465, -71.497 | Fuerte Bulnes |
| 2000 | arjantin-cumhuriyeti | sili-cumhuriyeti (kirinti) | 2 | -54.465, -71.497 | Fuerte Bulnes |
| 2000 | misir-kralligi | suudi-arabistan (kirinti) | 2 | 28.405, 34.742 | Şarmü'ş-Şeyh |
| 1228 | norse-gronland | norse-gronland (bosluk) | 2 | 62.04, -49.543 | Brattahlíð (Qassiarsuk) |
| 1453 | inuit | inuit (kirinti) | 2 | 67.531, -122.48 | Colville Lake (K'áhbamı̨túé) |
| 1657 | inuit | inuit (kirinti) | 2 | 67.531, -122.48 | Colville Lake (K'áhbamı̨túé) |
| 1850 | dene | ingiliz-kuzey-amerika (paylasim) | 2 | 57.465, -129.649 | Telegraph Creek (Tlegohin) |
| 1850 | inuit | inuit (kirinti) | 2 | 67.531, -122.48 | Colville Lake (K'áhbamı̨túé) |
| 1914 | portekiz-angola | ingiliz-kuzey-rodezya (kirinti) | 2 | -11.662, 24.257 | Kazombo |
| 1900 | sili-cumhuriyeti | guney-konu-kanal-halklari (kirinti) | 2 | -47.766, -74.104 | Beyan G48.20 B73.30 |
| 1900 | sili-cumhuriyeti | guney-konu-kanal-halklari (kirinti) | 2 | -47.689, -74.293 | Beyan G48.20 B73.30 |
| 1900 | kanada | dene (kirinti) | 2 | 67.531, -122.48 | Colville Lake (K'áhbamı̨túé) |
| 1930 | norvec | finlandiya (kirinti) | 2 | 69.199, 26.324 | İnari |
| 1930 | portekiz-angola | ingiliz-kuzey-rodezya (kirinti) | 2 | -11.662, 24.257 | Kazombo |
| 1228 | norse-gronland | norse-gronland (kirinti) | 1 | 62.013, -49.545 | Brattahlíð (Qassiarsuk) |
| 1657 | ingiltere | abenaki (kirinti) | 1 | 44.391, -68.758 | Pemaquid |
| 1850 | nuxalk | ingiliz-kuzey-amerika (bosluk) | 1 | 51.101, -127.636 | Bella Bella (Fort McLoughlin) |
| 1914 | kanada | abd (bosluk) | 1 | 58.333, -134.446 | Skagway |
| 1900 | pilbara-murchison-aborijin | pilbara-murchison-aborijin (kirinti) | 1 | -26.181, 113.403 | Carnarvon |
| 1930 | finlandiya | norvec (kirinti) | 1 | 70.642, 27.779 | Tana bru |
| 2000 | finlandiya | norvec (kirinti) | 1 | 70.642, 27.779 | Tana bru |
| 2000 | kanada | abd (bosluk) | 1 | 58.333, -134.446 | Skagway |
| 1453 | nuxalk | nuxalk (paylasim) | 1 | 50.919, -126.794 | Yuquot (Nootka Sound) |
| 1657 | maliseet | kimse (boş) | 1 | 45.734, -67.857 | Saint John (NB) |
| 1850 | dene | ingiliz-kuzey-amerika (kirinti) | 1 | 62.838, -111.079 | Łutsël K'é (Snowdrift, Büyük Köle Gölü doğusu) |
| 1850 | nuxalk | ingiliz-kuzey-amerika (paylasim) | 1 | 50.919, -126.794 | Yuquot (Nootka Sound) |
| 1914 | brezilya-cumhuriyeti | venezuela-cumhuriyeti (kirinti) | 1 | 2.004, -68.198 | Maroa |
| 1914 | afganistan | cin-cumhuriyeti (kirinti) | 1 | 37.013, 74.965 | Taşkurgan (Sarıkol) |
| 1914 | liberya | fransa-cumhuriyet (kirinti) | 1 | 7.449, -9.169 | Nzerekore |
| 1900 | afganistan | qing-hanedani (kirinti) | 1 | 37.013, 74.965 | Taşkurgan (Sarıkol) |
| 1930 | venezuela-cumhuriyeti | kolombiya-cumhuriyeti (bosluk) | 1 | 8.167, -73.024 | San Cristóbal (Táchira) |
| 1930 | afganistan | cin-cumhuriyeti (kirinti) | 1 | 37.013, 74.965 | Taşkurgan (Sarıkol) |
| 1930 | liberya | fransa-cumhuriyet (kirinti) | 1 | 7.449, -9.169 | Nzerekore |
| 2000 | suudi-arabistan | kuveyt (kirinti) | 1 | 28.771, 48.318 | Vefre (el-Vefra) |
| 2000 | venezuela-cumhuriyeti | kolombiya-cumhuriyeti (bosluk) | 1 | 8.167, -73.024 | San Cristóbal (Táchira) |
| 2000 | siyam-chakri | myanmar-birmanya (kirinti) | 1 | 11.477, 98.919 | Mergui (Myeik) |
| 2000 | afganistan | cin-halk-cumhuriyeti (kirinti) | 1 | 37.013, 74.965 | Taşkurgan (Sarıkol) |
| 1657 | iskocya | ingiltere (kirinti) | 1 | 54.911, -5.031 | Belfast |
| 1657 | dogu-sumatra-sultanliklari | cohor-sultanligi (kirinti) | 1 | 0.556, 103.054 | Selat Panjang (Tebing Tinggi) |
| 1850 | rusya | kimse (boş) | 1 | 66.533, -159.973 | Qikiqtaġruk (Kotzebue) |
| 1850 | fransa-cumhuriyet | isvicre (kirinti) | 1 | 47.303, 7.206 | Altkirch |
| 1850 | ingiliz-kuzey-amerika | dene (kirinti) | 1 | 66.533, -122.937 | Déline (Fort Franklin, Büyük Ayı Gölü) |
| 1850 | ingiliz-hindistani | racput (kirinti) | 1 | 23.842, 68.646 | Bhuc (Kutch) |
| 1914 | siyam-chakri | fransiz-cinhindi (kirinti) | 1 | 18.712, 101.826 | Xaignabouri |
| 1914 | ingiliz-hindistani | racput (kirinti) | 1 | 23.842, 68.646 | Bhuc (Kutch) |
| 1914 | kanada | dene (kirinti) | 1 | 66.533, -122.937 | Déline (Fort Franklin, Büyük Ayı Gölü) |
| 1914 | liberya | fransa-cumhuriyet (kirinti) | 1 | 7.476, -9.246 | Nzerekore |
| 1914 | belcika-kongo | portekiz-angola (kirinti) | 1 | -6.071, 12.951 | Boma |
| 1900 | ingiliz-hindistani | racput (kirinti) | 1 | 23.842, 68.646 | Bhuc (Kutch) |
| 1900 | kanada | dene (kirinti) | 1 | 66.533, -122.937 | Déline (Fort Franklin, Büyük Ayı Gölü) |
| 1930 | fransa-cumhuriyet | isvicre (kirinti) | 1 | 47.303, 7.206 | Altkirch |
| 1930 | ingiliz-hindistani | racput (kirinti) | 1 | 23.842, 68.646 | Bhuc (Kutch) |
| 1930 | liberya | fransa-cumhuriyet (kirinti) | 1 | 7.476, -9.246 | Nzerekore |
| 1930 | belcika-kongo | portekiz-angola (kirinti) | 1 | -6.071, 12.951 | Boma |
| 2000 | sovyet-rusya | finlandiya (kirinti) | 1 | 61.284, 28.872 | Lappeenranta |
| 2000 | fransa-cumhuriyet | isvicre (kirinti) | 1 | 47.303, 7.206 | Altkirch |
| 2000 | siyam-chakri | myanmar-birmanya (kirinti) | 1 | 11.496, 98.882 | Mergui (Myeik) |
| 2000 | myanmar-birmanya | siyam-chakri (hat-dayama) | 1 | 19.483, 98.146 | Loikaw |
| 2000 | pakistan | hindistan-cumhuriyeti (kirinti) | 1 | 23.842, 68.646 | Bhuc (Kutch) |
| 1850 | ingiliz-kuzey-amerika | abd (kirinti) | 1 | 44.258, -76.069 | Fort Frontenac (Kingston) |
| 1850 | ingiliz-kuzey-amerika | ingiliz-kuzey-amerika (bosluk) | 1 | 62.204, -112.167 | Łutsël K'é (Snowdrift, Büyük Köle Gölü doğusu) |
| 1914 | isvec | norvec (kirinti) | 1 | 68.652, 17.633 | Narvik |
| 1914 | kanada | abd (kirinti) | 1 | 44.258, -76.069 | Fort Frontenac (Kingston) |
| 1914 | liberya | fransa-cumhuriyet (kirinti) | 1 | 7.385, -8.952 | Nzerekore |
| 1900 | kanada | abd (kirinti) | 1 | 44.258, -76.069 | Fort Frontenac (Kingston) |
| 1930 | isvec | norvec (kirinti) | 1 | 68.652, 17.633 | Narvik |
| 1930 | haiti | dominik-cumhuriyeti (kirinti) | 1 | 18.919, -71.388 | Santiago de los Caballeros |
| 1930 | kanada | abd (kirinti) | 1 | 44.258, -76.069 | Fort Frontenac (Kingston) |
| 1930 | liberya | fransa-cumhuriyet (kirinti) | 1 | 7.385, -8.952 | Nzerekore |
| 2000 | isvec | norvec (kirinti) | 1 | 68.652, 17.633 | Narvik |
| 2000 | kanada | abd (kirinti) | 1 | 44.258, -76.069 | Fort Frontenac (Kingston) |
| 2000 | filistin-devleti | israil-devleti (kirinti) | 1 | 31.115, 35.349 | Masada |
| 1850 | ingiliz-kuzey-amerika | ingiliz-kuzey-amerika (paylasim) | 1 | 69.265, -135.255 | Kittigazuit (Mackenzie İnuitleri) |
| 1850 | nuxalk | ingiliz-kuzey-amerika (kirinti) | 1 | 52.401, -128.295 | Bella Bella (Fort McLoughlin) |
| 1914 | ingiltere | alman-dogu-afrikasi (kirinti) | 1 | -4.646, 38.149 | Tanga |
| 1914 | fransa-cumhuriyet | portekiz-gine (kirinti) | 1 | 12.563, -15.85 | Sedhiou |
| 1900 | ingiltere | alman-dogu-afrikasi (kirinti) | 1 | -4.646, 38.149 | Tanga |
| 1900 | fransa-cumhuriyet | portekiz-gine (kirinti) | 1 | 12.563, -15.85 | Sedhiou |
| 1930 | fransa-cumhuriyet | portekiz-gine (kirinti) | 1 | 12.563, -15.85 | Sedhiou |
| 2000 | kenya | tanzanya (kirinti) | 1 | -4.646, 38.149 | Tanga |

## EK: KBK, Çukotka istisnasıyla (31.12.2026)

Sınama ağacı: veri `30cbfb126`; yalnız orada `KBK_ISTISNA_ADA`ya (-177.3, 66.8) eklendi. KBK=0 ile KBK=1 aynı veriyle karşılaştırıldı (öteki bayraklar: MERKEZ=1, BIT=1, KIRINTI=0, YAY=8). Araç: `denetim/ARAC-KBK-FARK-3112.py <çıktı klasörü>`.

| Kesit | Eklenen parça | km² |
|---|---|---|
| 1800 | 0 | 0 |
| 1850 | 0 | 0 |
| 1914 | 57 | 2.596.539 |
| 1950 | 59 | 2.758.797 |
| 2000 | 50 | 888.113 |

1800 ve 1850 KBK için gerçek bir sınama değildir: kural 1884-01-01 öncesinde çalışmaz.

- **Çukotka: geçti.** KBK bölgeye hiçbir şey eklemiyor; KBK=0 hâli aynen kalıyor (kıyıdaki eski ABD şeritleri de; onlar KBK kusuru değil).
- **Alaska: geçti.** 1914, 1950 ve 2000'de yalnız ABD alanı ekleniyor.
- **Grönland, Svalbard:** eklenen parça yok. **Kanada Arktik adaları:** alıcı hep Kanada.
- KBK dışındaki dolgu cinslerinde fark 0. Eklenen her parçanın bugünkü ülkesi (Natural Earth) çıkarıldı; en büyük 20 parçada yanlış alıcı görülmedi. Bu bir makullük bakışıdır, parçalar kaynakla sınanmadı.
- **Şili: KALDI.** 1950 ve 2000 kesitlerinde (-72.6, -42.3) çevresinde 536 km² (bugünkü Şili) Arjantin'e veriliyor. Kuzeyindeki 1.073 ve güneyindeki 665 km² KBK=0'da da Arjantin boyalı; KBK bu eski hatayı büyütüyor. 1914'te aynı yer Şili'de.

**Hüküm: geçmedi** (ölçüt: başka hiçbir yerde yanlış alıcı çıkmaması). `MOTOR_DOLGU_KBK=0` kalır, istisna girdiye alınmadı, ikinci deneme yapılmadı. `MOTOR_KIRINTI=0` kararı da sürüyor.

## EK 2: KBK'nin ikinci ve son sınaması (31.12.2026)

Yalnız sınama ağacında iki istisna vardı: Çukotka doğusu (`KBK_ISTISNA_ADA`) ve Şili kıyısındaki parça için yeni `KBK_ISTISNA_PARCA` (-72.6, -42.3). İkincisi ayrı yazıldı, çünkü anakaradaki bir nokta `KBK_ISTISNA_ADA`ya konursa bütün Amerika kıtası KBK dışında kalır. Bütün eklenen parçaların alıcısı sayıldı.

| Kesit | Eklenen parça | km² | Yanlış alıcı |
|---|---|---|---|
| 1900 | 53 | 2.505.678 | **1** |
| 1914 | 57 | 2.596.539 | 0 |
| 1950 | 58 | 2.758.164 | 0 |
| 2000 | 49 | 887.611 | 0 |

- İki istisna da çalıştı: Çukotka'ya ve Şili'ye eklenen parça yok. KBK dışındaki dolguda fark 0.
- **1900'de yeni yanlış alıcı:** Orinoco deltasında 485 km² (-61.18..-60.69 / 8.60..8.89) `ingiliz-guyanasi`ye gidiyor. 3 Ekim 1899 hakem kararı Orinoco ağzının bütününü Venezuela'ya verdi (ICJ, Guyana/Venezuela, 18.12.2020 kararı; arama özetinden, tam metin okunmadı). 1914'te bu parça yok. 1900 ilk sınamanın kesitleri arasında değildi.
- "Yanlış alıcı 0" bugünkü sınırlar (Natural Earth) ve genel tarih bilgisiyle bakıştır; parçalar tek tek kaynakla sınanmadı.

**Hüküm: geçmedi, kesin.** Koordinatörün ölçütü "bir tane bile kalırsa KBK=0"dı. `arac/dolgu.py` değişmedi. Yöntem dersi: her yeni kesit yeni bir hata çıkardı; ölçülmeyen günlerde de çıkabilir. Yeniden denenecekse nokta istisnası yerine alıcıyı bağımsız olarak sınayan bir koşul gerekir.
