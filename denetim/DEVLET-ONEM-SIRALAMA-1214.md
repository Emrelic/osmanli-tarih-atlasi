# DEVLET ÖNEM SIRALAMASI — KABATASLAK (14 Aralık 2026, MAC)

Üreten: `py arac/devlet_onem.py --yaz denetim/DEVLET-ONEM-SIRALAMA-1214.md --tsv denetim/DEVLET-ONEM-TAM-1214.tsv --uye denetim/DEVLET-ONEM-UYE-1214.tsv` (modelsiz; ham yükleyici `arac/devlet_onem_yukle.js`).
**Kabataslaktır, kesin hüküm değil.** Emre'nin dört kıstağı; ağırlıklar ve vekiller `arac/devlet_onem.py` başında yazılıdır:

| kıstak | ağırlık | vekil (ölçülen) | bilinen sınır |
|---|---:|---|---|
| ① yayılma | 0,30 | çizginin en geniş döneminde sahip olunan yerleşimlerin kapladığı 3°×3° hücrelerin km² karşılığı (girdi.py `s:`/`d:`, 25 yılda bir örnek) | yerleşim seyrek bölgeler (bozkır, Sahra, Sibirya) eksik sayılır; hücre alanı gerçek sınır alanı değildir (tepe alanlar km² olarak GÖRECELİDİR, ölçülmemiş kesin alan değil) |
| ② merkezlik | 0,30 | sahip olunan yerleşimlerin 12 kavşak/medeniyet çekirdeğine yakınlığı (üstel, 1500 km); yarısı ortalama, yarısı çekirdeğe en yakın %10; yerleşim önemi `g` ağırlık | çekirdek listesi sabit ve dönemsizdir (varsayım); sömürge imparatorlukları ortalamada sulanır, ‘çekirdek varlığı’ yarısı bunu düzeltir |
| ③ olay | 0,25 | çizgiye bağlı kronoloji maddeleri: dunya 5 → 6, 4 → 3, 3 → 1; onem 5 → 1, 4 → 0,3; her madde 0,02; √ ölçek | **veri kapsamı yanlılığı:** Osmanlı çekirdeği 4000+ madde; Çin/Hint/Moğol/Japonya dosyaları `dunya`yı Osmanlı-Avrupa ölçütüyle düşük puanlıyor → elle düzeltme payı (Çin +25, Hint +15, Moğol +12, Japonya +10) — Emre onayı bekler |
| ④ ömür | 0,15 | çizgi üyelerinin f–t aralık birleşimi, 1923'te kesilir; √ ölçek | çizgi tanımları elle (`CIZGILER`) |

Alt puanlar 0-100 (en büyük çizgi = 100, √ ölçek; ② en büyük merkez = 100). Çizgi: ardıl/aynı çizgi sayılan kayıtlar (Roma, Bizans ayrı; Çin hanedanları, Moğol hanlıkları, Hint imparatorlukları, Japonya, Britanya/Fransa/Rusya/İspanya sömürge-ardıl kayıtlarıyla birleşik). Listede olmayan kayıt kendi çizgisidir.

Çizgi 2156 · K1 (ilk 25) 25 · K2 (26-80) 55 · K3 (81+, küçük devletler) 2076.

## İlk 60

| # | devlet / çizgi | ① yayılma | ② merkez | ③ olay | ④ ömür | TOPLAM | tepe alan (milyon km², tepe yılı) | ömür (yıl) | madde | önem 5-4 (kartlı) |
|---:|---|---:|---:|---:|---:|---:|---|---:|---:|---|
| 1 | Osmanlı | 67 | 88 | 93 | 34 | **74.8** | 8.46 (1600) | 623 | 4066 | 719 (414) |
| 2 | Britanya (krallık, imparatorluk, sömürgeler) | 100 | 40 | 91 | 43 | **71.3** | 18.91 (1900) | 996 | 1114 | 419 (68) |
| 3 | Fransa (krallık-cumhuriyet-imparatorluk) | 76 | 51 | 100 | 52 | **70.7** | 10.80 (1900) | 1442 | 889 | 420 (86) |
| 4 | Çin imparatorluk çizgisi (Qin-Han-…-Tang-Song-Ming-Qing) | 62 | 69 | 82 | 62 | **69.2** | 7.16 (1825) | 2051 | 1053 | 251 (18) |
| 5 | Rusya (Kiev-Moskova-Çarlık-SSCB) | 83 | 39 | 86 | 43 | **64.5** | 13.06 (1900) | 998 | 909 | 326 (55) |
| 6 | Moğol dünyası (İmparatorluk, İlhanlı, Altın Orda, Çağatay, Yuan) | 92 | 52 | 56 | 30 | **61.6** | 15.91 (1300) | 485 | 382 | 122 (17) |
| 7 | Bizans | 43 | 88 | 57 | 46 | **60.6** | 3.52 (575) | 1123 | 508 | 185 (47) |
| 8 | Roma (Cumhuriyet-İmparatorluk-Batı) | 62 | 82 | 41 | 43 | **59.7** | 7.20 (300) | 984 | 377 | 74 (5) |
| 9 | İspanya (Kastilya-Aragon-İmparatorluk) | 71 | 43 | 64 | 41 | **56.2** | 9.52 (1700) | 888 | 542 | 223 (33) |
| 10 | Almanya (Kutsal Roma) | 37 | 59 | 83 | 43 | **55.9** | 2.58 (1900) | 961 | 581 | 249 (33) |
| 11 | Memlûk Sultanlığı (Mısır-Suriye) | 38 | 87 | 44 | 22 | **52.0** | 2.73 (1425) | 267 | 224 | 94 (21) |
| 12 | Emevî Hilâfeti (Benî Ümeyye) | 46 | 81 | 38 | 13 | **49.6** | 4.08 (725) | 89 | 150 | 47 (4) |
| 13 | Hint imparatorlukları (Maurya-Gupta-Delhi-Bâbürlü-Maratha) | 40 | 60 | 46 | 53 | **49.3** | 3.03 (1700) | 1478 | 276 | 80 (9) |
| 14 | Abbâsî Hilâfeti | 39 | 70 | 47 | 31 | **49.1** | 2.94 (775) | 509 | 244 | 61 (0) |
| 15 | Sâsânî İmparatorluğu | 27 | 87 | 37 | 28 | **47.5** | 1.37 (625) | 427 | 128 | 46 (4) |
| 16 | İtalya Krallığı | 30 | 77 | 47 | 11 | **45.5** | 1.70 (1900) | 62 | 145 | 81 (13) |
| 17 | Papalık Devleti | 15 | 85 | 32 | 46 | **44.8** | 0.40 (1525) | 1114 | 86 | 43 (0) |
| 18 | Venedik Cumhuriyeti | 25 | 71 | 36 | 46 | **44.7** | 1.20 (1500) | 1100 | 230 | 106 (57) |
| 19 | Hulefâ-yi Râşidîn Devri (Medine Hilâfeti) | 31 | 86 | 32 | 7 | **44.2** | 1.80 (650) | 29 | 76 | 36 (1) |
| 20 | Part (Arsakid) İmparatorluğu | 16 | 96 | 23 | 30 | **43.7** | 0.47 (-100) | 473 | 55 | 15 (0) |
| 21 | Safevî Devleti (İran) | 43 | 74 | 22 | 21 | **43.7** | 3.53 (1625) | 235 | 170 | 54 (11) |
| 22 | Cenova Cumhuriyeti | 20 | 74 | 41 | 36 | **43.6** | 0.73 (1375) | 698 | 168 | 96 (13) |
| 23 | Antik Mısır (Firavunlar-Ptolemai) | 16 | 93 | 5 | 64 | **43.5** | 0.48 (-275) | 2150 | 64 | 0 (0) |
| 24 | Pers: Ahamenişî | 26 | 90 | 20 | 20 | **42.8** | 1.29 (-475) | 220 | 57 | 7 (0) |
| 25 | Portekiz | 60 | 28 | 41 | 39 | **42.6** | 6.82 (1800) | 826 | 339 | 124 (46) |
| 26 | Habsburg Avusturya | 9 | 66 | 59 | 35 | **42.4** | 0.15 (1700) | 636 | 304 | 154 (46) |
| 27 | Fâtımî Devleti | 22 | 86 | 23 | 22 | **41.5** | 0.95 (975) | 262 | 88 | 22 (0) |
| 28 | Hollanda | 46 | 35 | 45 | 38 | **41.5** | 4.05 (1875) | 775 | 290 | 100 (15) |
| 29 | Kaçar Hanedanı (İran) | 38 | 73 | 23 | 16 | **41.4** | 2.70 (1800) | 134 | 95 | 42 (19) |
| 30 | Büveyhîler | 17 | 94 | 19 | 16 | **40.6** | 0.57 (1000) | 130 | 58 | 17 (0) |
| 31 | Macaristan Krallığı (bağımsız dönem) | 23 | 65 | 38 | 32 | **40.6** | 1.01 (1325) | 527 | 201 | 113 (28) |
| 32 | Napoli Krallığı / İki Sicilya | 18 | 79 | 26 | 33 | **40.6** | 0.60 (1825) | 579 | 50 | 34 (5) |
| 33 | Eyyûbî Sultanlığı | 22 | 91 | 18 | 12 | **40.5** | 0.96 (1200) | 79 | 77 | 12 (0) |
| 34 | Asur | 18 | 85 | 11 | 44 | **40.3** | 0.64 (-700) | 1029 | 46 | 7 (0) |
| 35 | Anadolu (Türkiye) Selçuklu Devleti | 23 | 80 | 25 | 21 | **40.3** | 1.04 (1250) | 233 | 187 | 46 (4) |
| 36 | Akkoyunlu Devleti | 38 | 70 | 21 | 18 | **40.2** | 2.69 (1475) | 174 | 103 | 50 (6) |
| 37 | Babil | 12 | 93 | 11 | 39 | **40.0** | 0.28 (-625) | 826 | 34 | 8 (1) |
| 38 | Amerika Birleşik Devletleri | 80 | 4 | 48 | 17 | **39.6** | 12.21 (1900) | 147 | 188 | 55 (4) |
| 39 | Timurlu Devleti | 46 | 61 | 20 | 16 | **39.4** | 3.99 (1400) | 137 | 50 | 27 (4) |
| 40 | Büyük İskender İmparatorluğu | 30 | 90 | 8 | 7 | **39.1** | 1.73 (-325) | 26 | 12 | 1 (0) |
| 41 | Selevkos İmparatorluğu | 23 | 89 | 8 | 22 | **39.1** | 1.00 (-275) | 249 | 17 | 1 (0) |
| 42 | Celâyirliler | 25 | 89 | 11 | 13 | **39.0** | 1.18 (1350) | 91 | 26 | 11 (3) |
| 43 | Japonya (Yamato-Heian-Şogunluklar-Meiji) | 28 | 26 | 57 | 56 | **38.8** | 1.51 (1900) | 1670 | 316 | 106 (15) |
| 44 | Karakoyunlu Devleti | 26 | 80 | 20 | 15 | **38.7** | 1.26 (1450) | 118 | 86 | 52 (5) |
| 45 | Byzantion Şehir Devleti | 7 | 100 | 1 | 37 | **37.9** | 0.08 (-650) | 731 | 7 | 0 (0) |
| 46 | Büyük Selçuklu Devleti | 31 | 71 | 18 | 15 | **37.2** | 1.81 (1100) | 119 | 139 | 22 (3) |
| 47 | İhşîdîler | 16 | 93 | 12 | 8 | **37.0** | 0.48 (950) | 34 | 23 | 5 (0) |
| 48 | Macaristan Krallığı (Habsburg Tacı) | 21 | 63 | 30 | 27 | **36.7** | 0.84 (1875) | 392 | 117 | 64 (19) |
| 49 | Kırım Hanlığı | 19 | 69 | 25 | 25 | **36.5** | 0.71 (1775) | 342 | 105 | 43 (15) |
| 50 | Tolunoğulları | 16 | 93 | 9 | 8 | **36.3** | 0.48 (900) | 37 | 23 | 5 (0) |
| 51 | Yunanistan Krallığı | 15 | 70 | 34 | 14 | **36.3** | 0.44 (1900) | 102 | 119 | 67 (23) |
| 52 | Latin İstanbul İmparatorluğu | 12 | 96 | 9 | 10 | **36.2** | 0.26 (1225) | 57 | 41 | 9 (8) |
| 53 | Akad İmparatorluğu | 10 | 93 | 8 | 18 | **35.8** | 0.19 (-2275) | 180 | 15 | 4 (0) |
| 54 | Ur III (Üçüncü Ur Hanedanı) | 12 | 90 | 12 | 14 | **35.7** | 0.28 (-2100) | 108 | 19 | 6 (0) |
| 55 | Zend Hanedanı (İran) | 37 | 74 | 3 | 9 | **35.4** | 2.54 (1775) | 43 | 15 | 3 (1) |
| 56 | Lahmiler (Hire) | 7 | 95 | 4 | 25 | **35.4** | 0.10 (275) | 334 | 24 | 1 (0) |
| 57 | Milano Dükalığı | 11 | 67 | 25 | 38 | **35.4** | 0.23 (1400) | 762 | 50 | 26 (1) |
| 58 | Sait (26.) Hanedan | 10 | 97 | 4 | 16 | **35.3** | 0.19 (-650) | 139 | 13 | 0 (0) |
| 59 | Romanya Krallığı | 16 | 77 | 25 | 9 | **35.3** | 0.47 (1900) | 42 | 60 | 27 (7) |
| 60 | Rodos (Saint Jean/Malta Şövalyeleri) | 12 | 66 | 29 | 30 | **35.3** | 0.28 (1550) | 488 | 107 | 62 (9) |

## Sezgi kontrolü

| devlet | sıra | kademe | toplam |
|---|---:|---|---:|
| Roma | 8 | K1 | 59.7 |
| Bizans | 7 | K1 | 60.6 |
| Abbâsî | 14 | K1 | 49.1 |
| Osmanlı | 1 | K1 | 74.8 |
| Çin imparatorluk | 4 | K1 | 69.2 |
| Ahamenişî | 24 | K1 | 42.8 |
| Sâsânî | 15 | K1 | 47.5 |
| Part | 20 | K1 | 43.7 |
| Moğol | 6 | K1 | 61.6 |
| Britanya | 2 | K1 | 71.3 |
| Fransa | 3 | K1 | 70.7 |
| Rusya | 5 | K1 | 64.5 |
| Antik Mısır | 23 | K1 | 43.5 |
| Memlûk | 11 | K1 | 52.0 |
| Hint imparatorlukları | 13 | K1 | 49.3 |
| Japonya | 43 | K2 | 38.8 |
| Amerika Birleşik | 38 | K2 | 39.6 |
| Emevî | 12 | K1 | 49.6 |
| İspanya | 9 | K1 | 56.2 |
| Almanya | 10 | K1 | 55.9 |

Bulgular ve düzeltmeler (ilk koşudan sonra):

- İlk koşuda log ölçek her şeyi 70-100 arasına düzleştirdi → √ ölçeğe geçildi. Britanya'nın ② puanı ortalamada sulanıyordu → ‘çekirdek varlığı’ (en yakın %10) yarısı eklendi.
- Çin hanedanları tek tek 40-74. sıralara dağılıyordu (Tang 47, Song 74) → Çin tek imparatorluk çizgisi sayıldı; Moğol hanlıkları, Hint imparatorlukları, Japonya da çizgi yapıldı (ardıl gerekçesi: aynı devlet geleneği/hanedan zinciri). Yürütmede kayıt düzeyi `DEVLET-ONEM-UYE-1214.tsv`dedir (Tang, Song… ayrı ayrı).
- ③ Osmanlı lehine yanlıdır (4000+ madde, onem Osmanlı'ya göre verilmiş). Osmanlı #1 çıkması bu yanlılığın payını taşır; ağırlık ③'ü 0,25'ten düşürmek Osmanlı'yı 2-3. sıraya iter. Emre kararı.
- Sezgiyle uyuşmayanlar: Papalık Devleti, Venedik, Cenova, İtalya Krallığı, Memlûk üst sıralarda (② merkezlik yüksek + madde bolluğu); ABD ve Part/Ahamenişî beklenenden aşağıda (ABD ② düşük çünkü çekirdek dışı; Ahamenişî yerleşim verisi seyrek). Bunlar vekil sınırıdır, ağırlıkla düzeltilmedi; Emre kararı.
- Ölçülmedi: gerçek sınır alanı (donemler.js bu worktree'de yok), nüfus, ticaret hacmi.
