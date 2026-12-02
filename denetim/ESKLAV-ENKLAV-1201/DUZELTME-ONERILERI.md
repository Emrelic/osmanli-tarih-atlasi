# Düzeltme önerileri (UYGULANMADI — Emre onayına)

Her kayıt: ne değişmeli + merkeze en yakın, o devlete ait, dönemi çakışan yerleşim kayıtları (dosya:satır, makine eşleşmesi — insan teyidi gerekir). Güçlü (TDV/akademik okunmuş) kayıtlar.

## OKUMA NOTU (önce bunu oku)

- **Eşleşme makine eşleşmesidir:** kaydın merkezine en yakın, o devlet kimliğiyle `s:` dönemi olan ilk 4 yerleşim. Satır numarası o yerleşim kaydının başladığı satırdır; düzeltilecek asıl alanı (`s:` dönemi mi, `kd:` zinciri mi, yeni yerleşim mi) insan karar verir.
- **Osmanlı (OSMANLI) kayıtlarında eşleşme YOK:** Osmanlı yerleşim dosyalarında `d:"OSMANLI"` olarak yazılmaz; yerleşimin sahibi `kd:[{f,t,k,m:"Merkez"}]` zinciriyle (örn. `m:"Selanik"`) merkezden devralınır. Bu kayıtlarda düzeltme tek satır değil, ilgili yerleşimin `kd:` dönemi ya da merkez zinciridir; ayrıca aranmalı (borç).
- **Post-it #204 (Taşoz) için dosya:satır:** `data/yerlesimler.js:689` — `ad:"Taşoz", kd:[{f:"1281-01-01",t:"1455-01-01",k:0,m:null},{f:"1455-01-01",t:"1923-10-29",k:4,m:"Selanik"}]` (1455-01-01 ucu TDV'de dayanaksız; TDV Osmanlı idaresini 1456, papalık/Osmanlı ara dönemini 1456–59 verir; Gattilusio künyesi ayrıca gerekir). Aynı kalıpta Limni `data/yerlesimler.js:672` (1479-01-25).
- Bazı güçlü kayıtlar tek kaynaklıdır (çift teyit yok); `Kaynak:` satırına bak.

## S1-006 KISMEN qing-hanedani (1653-01-01→1860-11-14, merkez 135.00,48.48)
Neden: Nerchinsk (1689) sonrası Qing, Amur sol kıyısı ve alt Amur-Ussuri-kıyı kuşağını Ningguta ve Heilongjiang generallerinin askerî idaresine koydu; ama sol kıyıda kalıcı Sekiz Sancak birliği hiç durmadı, yalnız küçük devriye/vergi toplayıcı birlikler geldi; yerli halklar (Hezhe/Nanai vb.) sansar haracı 
Düzeltme önerisi: Ningguta-Sanxing-Ussuri-Amur koridoru Qing'e boyanabilir ('fiilî egemenlik değil, haraç/kayıt düzeyi' beyanıyla); parça yok sayılmaz.
Kaynak: Matsuura Taro, 'The Qing Surveys of the Left Bank of the Amur after the Conclusion of the Treaty of Nerchinsk', Memoirs of the Toyo Bunko 68 (2010), s
  - Habarovka — data/yerlesimler_ek13.js:185 (6 km) dönemler: 1653-01-01→1860-11-14 qing-hanedani (satır 187)
  - İmperator limanı — data/yerlesimler_ek13.js:189 (388 km) dönemler: 1653-01-01→1860-11-14 qing-hanedani (satır 191)
  - Sanxing (Yilan) — data/yerlesimler_nokta_asya_0917.js:36 (474 km) dönemler: 1714-01-01→1912-02-12 qing-hanedani (satır 40)
  - Blagoveşçensk — data/yerlesimler_ek13.js:178 (576 km) dönemler: 1689-09-06→1858-05-28 qing-hanedani (satır 180)

## S1-008 KISMEN babur-imparatorlugu (1724-10-11→1751-05-17, merkez 85.98,21.10)
Neden: Orissa 1738'de Bengal suyunun (Bengal-Bihar-Orissa) parçasıydı: Mürşid Kulı Han 1705'ten beri bu eyaleti yönetti, 1738'de Orissa naib-nazimi Murshid Quli Han II, Bengal nevvabı Şücaeddin'in damadı/vekiliydi. Marathalar Orissa'ya ancak 1741 sonrası girdi, 1751'de Orissa'yı aldı; önceki hükmün 'fiili 
Düzeltme önerisi: Orissa parçası 1738'de 'Babür (Bengal nevvabı yönetiminde)' beyanıyla kalmalı; 1741 öncesi Maratha sahipliği verilmemeli. Koridor için ayrı kaynak gerekir.
Kaynak: TDV İslâm Ansiklopedisi, 'Mürşidâbâd' maddesi https://islamansiklopedisi.org.tr/mursidabad ; Banglapedia 'Murshid Quli Khan II' https://en.banglapedia
  - Kattak (Cuttack) — data/yerlesimler_asya.js:1125 (71 km) dönemler: 1592-01-01→1751-05-17 babur-imparatorlugu (satır 1128)
  - Bâlâsor (Balasore) — data/yerlesimler_asya.js:1141 (108 km) dönemler: 1592-01-01→1751-05-17 babur-imparatorlugu (satır 1144)
  - Puri — data/yerlesimler_asya.js:1132 (144 km) dönemler: 1592-01-01→1751-05-17 babur-imparatorlugu (satır 1135)
  - Ilâhâbâd (Allahabad) — data/yerlesimler_asya.js:399 (641 km) dönemler: 1555-07-23→1765-08-12 babur-imparatorlugu (satır 405)

## S1-009 ATLAS-HATASI ispanya (1705-01-01→1814-06-20, merkez -55.80,-33.94)
Neden: Aguirre-Nacuzzi (2024): 1800-01'de Banda Oriental kirsal alani Rio de la Plata Valiligi'nin parcasi, Ispanyol-Portekiz uluslararasi siniri ve Charrua/Minuano ile ic sinir olan bir cephe; Hispano-Kreol nufus yerli topraklari 'cevreliyor' (yani Charrua ic enklav, bolgenin sahibi degil). 1801'de Santa 
Düzeltme önerisi: Parca-govde arasi Corrientes-Entre Rios koridoruna Ispanyol yerlesim/donem eklenmeli; Charrua yalniz ic kirsal enklav olarak beyanli kalmali
Kaynak: Aguirre, A. ve Nacuzzi, L. (2024) Tratados de paz en la Banda Oriental..., Revista TEFROS 22(1):140-168 (https://www2.hum.unrc.edu.ar/ojs/index.php/te
  - Minas (Villa de la Concepción de las Minas) — data/yerlesimler_nokta_amerika_0917.js:140 (70 km) dönemler: 1783-01-01→1814-06-20 ispanya (satır 141)
  - Montevideo — data/yerlesimler_amerika.js:1230 (112 km) dönemler: 1726-12-24→1814-06-20 ispanya (satır 1231)
  - Colonia del Sacramento — data/yerlesimler_amerika.js:1211 (197 km) dönemler: 1705-01-01→1715-01-01 ispanya (satır 1213); 1762-01-01→1763-02-10 ispanya (satır 1215); 1777-06-04→1814-06-20 ispanya (satır 1217)
  - Buenos Aires — data/yerlesimler_0ee15e.js:76 (249 km) dönemler: 1580-01-01→1810-05-25 ispanya (satır 77)

## S1-013 KISMEN ispanya (1780-01-01→1784-01-01, merkez -68.42,-48.92)
Neden: Floridablanca kolonisi Kasim 1780'de kuruldu (sahilden ~10 km, ilk nufus 150), 1784 basinda kraliyet emriyle terk edildi; 1783-01-01 gunu koloni gercekten var. Ama 43,9 bin km2'lik parca kolonin fiili alanini cok asiyor; ic Patagonya Tehuelche elinde, ana govdeye kara baglantisi yok.
Düzeltme önerisi: Parca San Julian kolonisi cevresine (birkac yuz km2) kucultulmeli; f/t 1780-11 / 1784-01 gun hassasiyetli yazilabilir
Kaynak: Buscaglia, S. (2011) La representacion de las relaciones interetnicas en el discurso de Antonio Viedma (Patagonia Meridional, s. XVIII), Magallania 39
  - Port Louis (Falkland) — data/yerlesimler_ek_atlantik_adalar.js:131 (788 km) dönemler: 1767-04-02→1811-01-01 ispanya (satır 135)
  - Rancagua — data/yerlesimler_a78_amerika.js:1403 (1651 km) dönemler: 1743-10-05→1818-02-12 ispanya (satır 1409)
  - Mendoza — data/yerlesimler_amerika.js:1265 (1782 km) dönemler: 1561-03-02→1810-05-25 ispanya (satır 1266)
  - Buenos Aires — data/yerlesimler_0ee15e.js:76 (1796 km) dönemler: 1580-01-01→1810-05-25 ispanya (satır 77)

## S1-015 KISMEN qing-hanedani (1653-01-01→1860-11-14, merkez 139.49,49.19)
Neden: Kıyı halkları (Kuye, Oroncon vb.) 1690 seferinde Ningguta generalinin parçasınca hane hane haraca bağlandı (53 hane); Ningguta dang'anlarında 1740'larda da bu klanlar sayılıyor. 1715'te kıyıda sürekli Qing garnizonu yok; egemenlik haraç/kayıt düzeyinde. Atlasın parçası bu nominal alanı çiziyor, kori
Düzeltme önerisi: Parça 'nominal/haraç' beyanlı kalmalı; koridora (Ningguta-Sanxing-Ussuri) Qing nominal bölgesi eklenmeli.
Kaynak: Matsuura 2010, Memoirs of the Toyo Bunko 68, s. 17-19 (https://toyo-bunko.repo.nii.ac.jp/record/3148/files/Memoirs68_matsuura.pdf); Fuchs, NOAG 125 (1
  - İmperator limanı — data/yerlesimler_ek13.js:189 (57 km) dönemler: 1653-01-01→1860-11-14 qing-hanedani (satır 191)
  - Habarovka — data/yerlesimler_ek13.js:185 (332 km) dönemler: 1653-01-01→1860-11-14 qing-hanedani (satır 187)
  - Nikolayevsk (Amur ağzı) — data/yerlesimler_ek13.js:162 (448 km) dönemler: 1689-09-06→1858-05-28 qing-hanedani (satır 164)
  - Sanxing (Yilan) — data/yerlesimler_nokta_asya_0917.js:36 (807 km) dönemler: 1714-01-01→1912-02-12 qing-hanedani (satır 40)

## S1-018 KISMEN bizans (1073-01-01→1204-01-01, merkez 34.38,41.55)
Neden: TDV Kastamonu: Turk girisine kadar Bizans'ti, Suleyman Sah'a bagli Kara Tegin 1084 sonrasi kisa sure yonetti, 'Aleksios Komnenos doneminde' Danismendliler tarafindan fethedildi ve el degistirdi (tarih yok). TDV Danismendliler: 1129'da Ankara-Cankiri-Kastamonu Danismendli elinde, 1132/1135'te Ioannes
Düzeltme önerisi: Kastamonu parcasi 1073-1204 kesintisiz Bizans olmamali; en azindan 1119-1132 civari Danismendli (Emir Gazi), 1132-1135 Bizans (Ioannes II), sonra Danismendli olarak bolunmeli; kesin tarihler icin ek akademik kaynak gerekli.
Kaynak: TDV KASTAMONU (https://islamansiklopedisi.org.tr/kastamonu); TDV DANISMENDLILER (https://islamansiklopedisi.org.tr/danismendliler); TDV EMIR GAZI (Kas
  - Tosya — data/yerlesimler_ek29.js:405 (66 km) dönemler: 1000-01-01→1082-06-01 bizans (satır 406)
  - Sinop — data/yerlesimler.js:331 (83 km) dönemler: 1000-01-01→1204-01-01 bizans (satır 331)
  - Safranbolu — data/yerlesimler.js:336 (144 km) dönemler: 1000-01-01→1196-01-01 bizans (satır 337)
  - Samsun — data/yerlesimler.js:339 (165 km) dönemler: 0395-01-17→1194-01-01 bizans (satır 339)

## S1-019 KISMEN memluk (1260-09-03→1281-01-01, merkez 39.21,35.90)
Neden: TDV: Ayn Calut'tan sonra Suriye'nin buyuk kismi Memluk'e gecti, Hama ve Humus emirleri gorevde birakildi; Baybars Antakya'yi 1268'de aldi; Ilhanlilar 1265-1272 arasinda Birecik/Antep/Harim/Sacur uzerinden saldirdi, yani Firat hatti sinirdi. Dolayisiyla Sam-Humus-Hama koridoru 1266'da Memluk'tu (atla
Düzeltme önerisi: Koridora Sam-Humus-Hama-Halep Memluk yerlesim/donemi eklenmeli; Rakka-Firat parcasinin sahipligi ayri kaynakla teyit edilmeli (Ilhanli sinirina kayabilir)
Kaynak: TDV 'Baybars I' (https://islamansiklopedisi.org.tr/baybars-i); TDV 'Memluker' (https://islamansiklopedisi.org.tr/memlukler); Acil, C. (2019) Memlukler
  - Rakka — data/yerlesimler.js:1138 (19 km) dönemler: 1260-09-03→1516-08-28 memluk (satır 1139)
  - Birecik — data/yerlesimler_ek_bosluk.js:38 (166 km) dönemler: 1277-01-01→1516-08-24 memluk (satır 40)
  - Halep — data/yerlesimler.js:864 (187 km) dönemler: 1260-09-03→1516-08-28 memluk (satır 864)
  - Şeyzer — data/yerlesimler_ms1_1281_yeni.js:197 (249 km) dönemler: 1262-01-01→1516-01-01 memluk (satır 206)

## S1-022 ATLAS-HATASI sovyet-rusya (1917-11-07→1991-10-27, merkez 53.19,42.22)
Neden: 1945'te bölge Türkmen SSR içinde, yani SSCB egemenliğindedir; parça ile ana gövde arası sahipsiz değildir. Merkez koordinatı Karabogaz Gölü/körfezi çevresine denk geliyor (koordinattan çıkarım, genel bilgi); koridor sahipsizliği yerleşim/kıyı eksiğidir.
Düzeltme önerisi: Karabogaz-Hazar kıyısı ve Türkmenistan çölü yerleşimleri 1924-1991 Sovyet sahipli olmalı; koridor yerleşimi eklenmeli.
Kaynak: TDV İslâm Ansiklopedisi, Türkmenistan maddesi https://islamansiklopedisi.org.tr/turkmenistan; TDV Sovyetler Birliği https://islamansiklopedisi.org.tr/
  - Garabogaz (Bekdaş) — data/yerlesimler.js:2323 (88 km) dönemler: 1917-11-07→1991-10-27 sovyet-rusya (satır 2328)
  - Krasnovodsk (Türkmenbaşı) — data/yerlesimler.js:2305 (245 km) dönemler: 1917-11-07→1991-10-27 sovyet-rusya (satır 2307)
  - Çeleken — data/yerlesimler.js:2313 (307 km) dönemler: 1917-11-07→1991-10-27 sovyet-rusya (satır 2318)
  - Bakü — data/yerlesimler.js:807 (345 km) dönemler: 1917-11-07→1918-09-15 sovyet-rusya (satır 807); 1920-04-27→1991-10-18 sovyet-rusya (satır 807)

## S1-023 KISMEN bati-roma (0395-01-17→0476-09-04, merkez -7.56,37.70)
Neden: 476'da bu bolge Roma'nin degildi: Ubric 2007'ye gore Vizigotlar Eurik doneminde Emerita Augusta'yi (Lusitania baskenti) Suevlerden aldi, 472-473'te Tarraconensis'i fethetti, 475 antlasmasi ile Hispania'da fiili hegemonya kuruldu. Yani delik 'sahipsiz' degil Vizigot/Suev denetimidir; Bati Roma'nin gu
Düzeltme önerisi: Delige Vizigot (Eurik) sahipligi (ya da Lusitania icin beyanli Suev/Vizigot yaklasikligi) verilmeli; Bati Roma'dan cikarilmasi dogru.
Kaynak: P. Ubric Rabaneda, 'Las nuevas opciones de poder: el protagonismo de los barbaros en la Hispania del siglo V', Polis 19 (2007) 179-225, ss. ~213-218 (
  - Huelva — data/yerlesimler_avrupa.js:309 (73 km) dönemler: 0395-01-17→0476-09-04 bati-roma (satır 309)
  - Faro — data/yerlesimler_avrupa.js:323 (82 km) dönemler: 0395-01-17→0476-09-04 bati-roma (satır 323)
  - Niebla — data/yerlesimler_once1281_yt_avrupa.js:203 (86 km) dönemler: 0395-01-17→0476-09-04 bati-roma (satır 203)
  - Évora — data/yerlesimler_avrupa.js:322 (101 km) dönemler: 0395-01-17→0476-09-04 bati-roma (satır 322)

## S1-024 ATLAS-HATASI karakoyunlu (1408-04-13→1467-01-01, merkez 42.60,38.89)
Neden: TDV: Van-Ercis Karakoyunlu merkezi, Mus-Ahlat duzenli yazlik; Iskender Mirza 1425'te Van'i aldi. 1408'de Kara Yusuf Azerbaycan'i aldi; Mus yoresi hanedan etki alaninda. Delik Karakoyunlu bagli (yerel beylerle) olmali.
Düzeltme önerisi: Mus/Ahlat petegine Karakoyunlu sahipligi (yerel beylik beyanli) verilmeli
Kaynak: TDV, Karakoyunlular, https://islamansiklopedisi.org.tr/karakoyunlular
  - Erciş — data/yerlesimler.js:1989 (67 km) dönemler: 1351-01-01→1467-01-01 karakoyunlu (satır 1990)
  - Bitlis — data/yerlesimler.js:360 (69 km) dönemler: 1351-01-01→1467-01-01 karakoyunlu (satır 360)
  - Eski Van (Tuşpa) — data/yerlesimler.js:359 (77 km) dönemler: 1351-01-01→1467-01-01 karakoyunlu (satır 359)
  - Muş — data/yerlesimler.js:234 (98 km) dönemler: 1405-02-18→1467-01-01 karakoyunlu (satır 239)

## S1-025 ATLAS-HATASI roma-imp (-0014-01-01→0395-01-17, merkez 5.38,47.23)
Neden: Vesontio, Sequani cıvitas'ının eski başkentiydi ve üçüncü yüzyılın sonlarında Maxima Sequanorum eyaletinin başkentine yükseltildi; 355'te Roma eyaletinin içinde, sahipsiz delik olamaz. (Mandeure ile birlikte bu eyaletin askerî dispozitifi içinde.) Julianus 355 sonunda Galya'ya geldi, Alamanni'ye kar
Düzeltme önerisi: Delik Roma'ya boyanmalı: Vesontio/Maxima Sequanorum yerleşimi eklenmeli ya da komşu petekler Roma'ya verilmeli.
Kaynak: Kuhnle, Burgevin, Fort, Mazimann, Mouton-Venault, 'La fortification du Bas-Empire', Gallia 64 (2007) s. 407-426, doi 10.3406/galia.2007.3322 (https://
  - Besançon — data/yerlesimler_avrupa.js:216 (49 km) dönemler: -0026-01-16→0395-01-17 roma-imp (satır 216)
  - Chalon-sur-Saône — data/yerlesimler_sahne1108.js:46 (64 km) dönemler: -0026-01-16→0395-01-17 roma-imp (satır 47)
  - Autun — data/yerlesimler_sahne1108.js:41 (87 km) dönemler: -0026-01-16→0395-01-17 roma-imp (satır 42)
  - Mâcon — data/yerlesimler_sahne1108.js:56 (110 km) dönemler: -0026-01-16→0395-01-17 roma-imp (satır 57)

## S1-026 ATLAS-HATASI bati-roma (0395-01-17→0410-01-01, merkez -1.16,51.75)
Neden: Britanya 395'te Batı Roma diocesesiydi; Collingwood (JRS 1922) geleneksel tarihe göre Roma yönetiminin 407-410 arasında bittiğini, 407'de Konstantin III'ün ordunun bir kısmını Galya'ya götürüp sivil yönetim ve garnizonu bıraktığını, 410'da eyaletlerin kendi geçici hükümetini kurduğunu yazar. Yani 39
Düzeltme önerisi: Britanya 395-407 (en geç 410) Batı Roma sahipliği; sonrası beyanlı boşluk.
Kaynak: R. G. Collingwood, 'The Roman Evacuation of Britain', Journal of Roman Studies 12 (1922) https://www.cambridge.org/core/journals/journal-of-roman-stud
  - Verulamium — data/yerlesimler_once1281_yt_avrupa.js:336 (55 km) dönemler: 0395-01-17→0410-01-01 bati-roma (satır 337)
  - Cirencester — data/yerlesimler_once1281_yt_avrupa.js:12 (56 km) dönemler: 0395-01-17→0410-01-01 bati-roma (satır 12)
  - Londra — data/yerlesimler.js:1207 (76 km) dönemler: 0395-01-17→0410-01-01 bati-roma (satır 1207)
  - Southampton — data/yerlesimler_avrupa.js:75 (95 km) dönemler: 0395-01-17→0410-01-01 bati-roma (satır 75)

## S1-029 KISMEN almanya (1032-09-06→1251-04-30, merkez 4.67,43.57)
Neden: Buhlmann: Konrad II 1033'te Burgund Krallik'ini edindi (Cardoza: son kral 1032'de oldu, varis savaslari); dolayisiyla 1098'de Provence parcasi da, koridor da nominal Reich icindedir, koridorun sahipsiz kalan kismi atlas eksigidir (zaten bir kismi Almanya sahipli). Provence'in fiilen ozerk kontluk ol
Düzeltme önerisi: 1098 icin koridora Almanya (nominal Reich) sahipli yerlesim/donem eklenmeli; Provence parcasi 'nominal Reich, fiilen ozerk' beyaniyla tutulmali. Provence'in 1098'deki fiili statusu icin ek akademik kaynak (Provence kontlari) gerek.
Kaynak: Buhlmann, Villingen im Wandel der Zeit 42, s.98 (1033 Burgund edinimi); Cardoza & Symcox, A History of Turin, s.42 (page0056.pdf); Encyclopedia.com 'A
  - Arles — data/yerlesimler_avrupa.js:241 (12 km) dönemler: 1032-09-06→1251-04-30 almanya (satır 241)
  - Lyon — data/yerlesimler.js:1211 (243 km) dönemler: 1032-01-01→1312-01-01 almanya (satır 1211)
  - Torino — data/yerlesimler.js:1237 (292 km) dönemler: 1136-01-01→1159-01-01 almanya (satır 1237)
  - Cenevre — data/yerlesimler_avrupa.js:465 (315 km) dönemler: 1032-01-01→1281-01-01 almanya (satır 465)

## S2-004 KISMEN ming-hanedani (1368-09-14→1381-01-01, merkez 121.84,41.72)
Neden: Yoon (2022, J. Northeast Asian History 18/2) PDF metninden okundu: 1368'de Yuan kuzeye çekilse de Liaodong Yuan (Naghachu) ve Goryeo etkisinde kaldı; Liu Yi 1371'de Ming'e teslim oldu ve yalnız güney Liaodong (Jinzhou, Fuzhou, Gaizhou, Haizhou; Deliying Kalesi'nde Dingliao Muhafız Birliği) Ming köpr
Düzeltme önerisi: Parça 1371'den önce olmamalı; 1371-1387 arası yalnız güney Liaodong (Jinzhou-Fuzhou-Gaizhou-Haizhou) Ming'e verilmeli, kuzey Liaodong Kuzey Yuan/Naghachu'ya. Koridor sahipliği ayrıca teyit edilmeli.
Kaynak: Eun-sook Yoon, 'Liu Yi's Surrender to the Ming and the Nature of Goryeo Missions to the Ming Dynasty', Journal of Northeast Asian History 18(2), 2022,
  - Liaoyang — data/yerlesimler_asya.js:2757 (122 km) dönemler: 1368-09-14→1621-01-01 ming-hanedani (satır 2769)
  - Mukden (Şenyang) — data/yerlesimler_asya.js:2751 (132 km) dönemler: 1368-09-14→1621-01-01 ming-hanedani (satır 2753)
  - Lüşun (Port Arthur) — data/yerlesimler_asya.js:2808 (328 km) dönemler: 1368-09-14→1621-01-01 ming-hanedani (satır 2810)
  - Yantai (Chefoo) — data/yerlesimler_asya.js:1990 (474 km) dönemler: 1368-09-14→1644-06-06 ming-hanedani (satır 1992)

## S2-005 ATLAS-HATASI safevi (1524-01-01→1550-01-01, merkez 49.52,25.59)
Neden: Hasa-Katif Safevi degildi: Portekiz 1520-1551 (Hurmuz vasali), yerel emirler 1534'te Osmanli'ya baglandi; Katif 1550'de Osmanli'ya gecti. Safevi Hasa'yi ancak 1623'te kisa sure aldi.
Düzeltme önerisi: Parca silinmeli (Safevi 1524-1550).
Kaynak: https://belleten.gov.tr/tam-metin/1972/eng (Belleten 1972, Katif); https://en.wikipedia.org/wiki/Siege_of_Qatif_(1551)
  - Lahsa — data/yerlesimler.js:886 (24 km) dönemler: 1524-01-01→1550-01-01 safevi (satır 886)
  - Ukayr (Uceyr) — data/yerlesimler.js:2265 (70 km) dönemler: 1524-01-01→1550-01-01 safevi (satır 2265)
  - Katîf — data/yerlesimler.js:2264 (117 km) dönemler: 1524-01-01→1550-01-01 safevi (satır 2264)
  - Cübeyl — data/yerlesimler.js:2278 (157 km) dönemler: 1524-01-01→1550-01-01 safevi (satır 2278)

## S2-007 KISMEN OSMANLI (1551-08-15→1556-01-01, merkez 21.36,31.45)
Neden: Trablus 15 Ağustos 1551'de alındı; TDV Bingazi: Berka 1551'de Osmanlı hâkimiyetine girdi, Bingazi 1578'de kesin katıldı. Trablusgarp eyaleti neredeyse bütün Libya'yı kapsıyor; Mısır (1517'den) ile Berka arası koridor sahipsiz değil.
Düzeltme önerisi: Berka (1551'den itibaren, 1578 kesin) ile Mısır arasındaki kıyı koridoruna Osmanlı (Trablus eyaleti/Mısır) dönemi eklenmeli.
Kaynak: TDV, BİNGAZİ, https://islamansiklopedisi.org.tr/bingazi; TDV, TRABLUSGARP, https://islamansiklopedisi.org.tr/trablusgarp
  - Bu devlet için eşleşen yerleşim dönemi bulunamadı (devlet kimliği farklı olabilir ya da gövde türetilmiş).

## S2-008 KISMEN rusya (1634-01-01→1740-01-01, merkez 121.35,63.46)
Neden: TDV Yakutlar: Rusya 25 Eylül 1632'de Lena Kalesi'ni kurdu, 1638'de Yakutsk bölgesi oluşturuldu, 1641'de voyvoda Golovin atandı, Yakut yurdu Rus idaresine girdi. 1718'de Lena havzası Rus idaresindeydi; parça gerçek ve ana gövde ile aradaki Lena koridoru sahipsiz olamaz (atlas eksiği). TDV Viluy'un ku
Düzeltme önerisi: Lena boyunca Yakutsk-Olekminsk-Ilimsk/Irkutsk arasına Rusya yerleşimi/dönemi eklenmeli
Kaynak: TDV YAKUTLAR https://islamansiklopedisi.org.tr/yakutlar (okundu); cyberleninka Yeniseysky uyezd makalesi (Ilimsk/Yakutsk 1641, Irkutsk 1682; okundu); 
  - Vilyuysk — data/yerlesimler_ek13.js:255 (35 km) dönemler: 1634-01-01→1917-03-15 rusya (satır 257)
  - Olyokminsk — data/yerlesimler_ek9.js:91 (347 km) dönemler: 1635-01-01→1917-03-15 rusya (satır 93)
  - Jigansk — data/yerlesimler_ek8.js:265 (380 km) dönemler: 1632-01-01→1917-03-15 rusya (satır 267)
  - Yakutsk — data/yerlesimler_ek9.js:87 (456 km) dönemler: 1632-01-01→1917-03-15 rusya (satır 89)

## S2-009 KISMEN sasani (0619-01-01→0629-01-01, merkez 27.96,30.37)
Neden: Misir 619-629 (Iranica: 619/618; Vikipedi 618-621 fetih) Sasani'de; Sasaniler 628-629'da cekildi. Parca gercek; Suriye-Filistin koridoru 628'e dek Sasani. Koordinat bati col, Nil vadisi degil.
Düzeltme önerisi: Levant koridoru ve Nil vadisi parcasi Sasani'ye.
Kaynak: https://en.wikipedia.org/wiki/Sasanian_conquest_of_Egypt; Iranica ?p=9907 (403, okunamadi)
  - İskenderiye — data/yerlesimler.js:958 (209 km) dönemler: 0619-01-01→0629-01-01 sasani (satır 958)
  - Dimyat — data/yerlesimler.js:960 (386 km) dönemler: 0619-01-01→0628-01-01 sasani (satır 960)
  - Kudüs — data/yerlesimler.js:874 (710 km) dönemler: 0614-01-01→0629-01-01 sasani (satır 874)
  - Akkâ — data/yerlesimler.js:878 (732 km) dönemler: 0614-01-01→0629-01-01 sasani (satır 878)

## S2-011 ATLAS-HATASI sovyet-rusya (1917-11-07→2000-12-31, merkez 122.52,67.00)
Neden: Yakut ÖSSC 27 Nisan 1922'de RSFSR içinde kuruldu; 1944'te tüm Yakutya Sovyet egemenliğindeydi. Parça ile ana gövde arası kara sahipsiz değil, aynı devletin içindedir.
Düzeltme önerisi: Yakutya iç kesimine (Yakutsk-Verhoyansk hattı) Sovyet yerleşim/dönemi eklenmeli, koridor sahipli olmalı.
Kaynak: Sovyet tarihi sitesi (Michigan State Univ.) https://soviethistory.msu.edu/1924/union-treaty/union-treaty-texts/formation-of-autonomous-republics/; TDV
  - Jigansk — data/yerlesimler_ek8.js:265 (45 km) dönemler: 1917-11-07→1991-12-26 sovyet-rusya (satır 267)
  - Vilyuysk — data/yerlesimler_ek13.js:255 (363 km) dönemler: 1917-11-07→1991-12-26 sovyet-rusya (satır 257)
  - Bulun — data/yerlesimler_ek8.js:269 (453 km) dönemler: 1917-11-07→1991-12-26 sovyet-rusya (satır 271)
  - Verhoyansk — data/yerlesimler_ek8.js:273 (471 km) dönemler: 1917-11-07→1991-12-26 sovyet-rusya (satır 275)

## S2-014 ATLAS-HATASI OSMANLI (1552-01-01→1774-07-21, merkez 31.59,48.67)
Neden: Özü eyaleti kıyıda (Özü kalesi ~1538'den, eyalet ~1593) idi; Dinyeper ortası 48,7K ancak 1668-1681 arasında Doroşenko beyliği (Osmanlı himayesi) olarak kısa süre Osmanlı çevresindeydi. 1552-1774 sürekli parça yok; 1693 günü Osmanlı eli değildi (1681 Bahçesaray sonrası sınır Özü/Dinyeper).
Düzeltme önerisi: Parça 1552-1774 olarak yazılmamalı; en çok 1668-~1681 (Doroşenko himayesi) aralığına kısalmalı.
Kaynak: TDV, ÇEHRİN SEFERİ, https://islamansiklopedisi.org.tr/cehrin-seferi; TDV, ÖZÜ, https://islamansiklopedisi.org.tr/ozu
  - Bu devlet için eşleşen yerleşim dönemi bulunamadı (devlet kimliği farklı olabilir ya da gövde türetilmiş).

## S2-018 ATLAS-HATASI ingiltere (1900-01-01→1960-10-01, merkez 4.86,7.39)
Neden: Odugowi (2011, HAOL 25, Dialnet PDF, PDFKit ile okundu): Lagos 1861'de koloni; 1893'te Ibadan'a Resident yerlestirildi; 1900'de Lagos Koloni ve Protektorasi ile Guney Nijerya Protektorasi kuruldu, ic sinirlar ~1905'e kadar belirlendi. Bu nedenle 1923'te bu bolge Ingiliz idaresindeydi; delik atlas ek
Düzeltme önerisi: 1900-01-01 .. en az 1923 icin bu petek(ler) Britanya olarak boyanmali (Lagos Protektorasi/Guney Nijerya); 1960-10-01 bitis Nijerya bagimsizligi (1 Ekim 1960) ile uyumlu, ayri dogrulanmadi.
Kaynak: Odugowi, T. (2011) From Conquest to Independence: The Nigerian Colonial Experience, HAOL 25: 19-29 (https://dialnet.unirioja.es/descarga/articulo/3670
  - İbadan — data/yerlesimler_afrika2.js:690 (106 km) dönemler: 1893-08-15→1960-10-01 ingiltere (satır 693)
  - İlorin — data/yerlesimler_afrika2.js:624 (128 km) dönemler: 1897-02-16→1960-10-01 ingiltere (satır 627)
  - Benin Şehri (Edo) — data/yerlesimler_e9353f.js:327 (144 km) dönemler: 1897-02-18→1960-10-01 ingiltere (satır 329)
  - Lagos (Eko) — data/yerlesimler_afrika2.js:756 (192 km) dönemler: 1861-08-06→1960-10-01 ingiltere (satır 758)

## S2-019 KISMEN OSMANLI (1674-08-03→1678-08-21, merkez 30.43,48.72)
Neden: Doroşenko Osmanlı himayesinde 1668-1676; Çehrin 21 Ağustos 1678'de Osmanlı alıp yıktı ve TDV'ye göre yaklaşık sekiz yıl Osmanlı kontrolünde kaldı (1681 Bahçesaray). Atlas parçası 21 Ağustos 1678'de bitiyor, yani fetih gününde.
Düzeltme önerisi: Bitiş 1678-08-21 değil, ~1681 (Bahçesaray) ya da sekiz yıllık denetim sonu olmalı; başlangıç 1674 vasallık dönemi için 'vasal' beyanı gerekir.
Kaynak: TDV, ÇEHRİN SEFERİ, https://islamansiklopedisi.org.tr/cehrin-seferi
  - Bu devlet için eşleşen yerleşim dönemi bulunamadı (devlet kimliği farklı olabilir ya da gövde türetilmiş).

## S2-020 ATLAS-HATASI afsar (1790-01-01→1791-01-01, merkez 44.90,38.64)
Neden: TDV Urmiye maddesine gore Nadir Sah 1744'te Feth Ali Han Afsar'i Urmiye'ye vali atadi; Kerim Han Zend sehri 1760'ta yedi aylik kusatmadan sonra aldi, ardindan Rustem Han Kasimlu ve Riza Kuli Han geldi, sonra Kacar hakimiyeti. 1790'da Urmiye'de 'Afsar Devleti' (Nadir Sah devleti) yok; yerel han Zend/
Düzeltme önerisi: Afsar Devleti 1790-1791 donemindeki Urmiye parcasi kaldirilmali (ya da Urmiye yerel han/Kacar-Zend tabisi olarak ayri beyanla islenmeli); Afsar Devletinin 1790'daki cekirdegi sadece Horasan (Sahruh) olmali [Sahruh bilgisi genel bilgi, okunmadi].
Kaynak: TDV Islam Ansiklopedisi, 'Urmiye' maddesi, https://islamansiklopedisi.org.tr/urmiye
  - Hoy — data/yerlesimler.js:2038 (11 km) dönemler: 1779-03-01→1791-01-01 afsar (satır 2038)
  - Selmâs (Dilman) — data/yerlesimler.js:2039 (51 km) dönemler: 1779-03-01→1791-01-01 afsar (satır 2039)
  - Mâku — data/yerlesimler.js:2045 (80 km) dönemler: 1779-03-01→1791-01-01 afsar (satır 2045)
  - Urmiye — data/yerlesimler.js:1310 (122 km) dönemler: 1779-03-01→1791-01-01 afsar (satır 1310)

## S2-024 KISMEN timurlu (1394-04-25→1405-02-18, merkez 40.18,38.03)
Neden: TDV Timur: 1393'te Musul, Mardin, Diyarbekir'i aldı; yedi yıllık sefer 10 Eylül 1399'da başladı, 1399-1400 kışını Karabağ'da geçirip Bingöl'e ulaştı. Dolayısıyla Bingöl/Muş dolayında Timur 1399-1400 kışından sonra göründüğü için 1399-01-01 sorgu günü ve 1394'ten süren f erkendir. TDV Karakoyunlular:
Düzeltme önerisi: Timurlu parçası f 1399-09-10 sonrasına (muhtemelen 1400) kaymalı; 1405'te Kara Yûsuf dönünce parça düşer (t 1405-02-18 ile uyumlu); koridor 1399 başı için Karakoyunlu iddiası ayrıca teyit edilmeli.
Kaynak: TDV TİMUR https://islamansiklopedisi.org.tr/timur ; TDV KARAKOYUNLULAR https://islamansiklopedisi.org.tr/karakoyunlular
  - Diyarbakır — data/yerlesimler.js:361 (14 km) dönemler: 1394-04-25→1401-01-01 timurlu (satır 361)
  - Muş — data/yerlesimler.js:234 (138 km) dönemler: 1387-01-30→1405-02-18 timurlu (satır 238)
  - Aşkale — data/yerlesimler_ek29.js:437 (215 km) dönemler: 1387-01-01→1403-01-01 timurlu (satır 438)
  - Erzurum — data/yerlesimler.js:355 (229 km) dönemler: 1387-01-01→1403-01-01 timurlu (satır 355)

## S2-026 KISMEN bizans (1030-01-01→1087-01-01, merkez 38.99,37.44)
Neden: USAD makalesi: Philaretos Brachamios Maras'ta 1074'te prenslik kurdu; Antakya 1085'te Suleymansah'a kaybedildi, ayni yil Elbistan/Keysun/Ra'ban Emir Buldaci'ya gecti, Philaretos'un elinde yalniz Maras ve Urfa kaldi; Melikşah'a haraç ödeyip itaat arz etti, yani bir yandan Bizans'a bagli gorunurken Bu
Düzeltme önerisi: Maras 1085'te Bizans yerine Philaretos beyligi (Buyuk Selcuklu'ya tabi) olarak etiketlenmeli ya da Bizans nominal baglilik beyaniyla birakilip ic_not'ta bu durum yazilmali; atlasin 1030-1087 Bizans doneminin 1078 Botaneiates atamasindan sonrasi icin beyan eklenmeli.
Kaynak: Yazar adi okunan metin cikarimindan alinmadi; USAD 12 (Bahar 2020), s. 317-336, 'Malazgirt Savasi Sonrasi Selcuklular ve Bizans Arasinda Uc Ermeni Fig
  - Urfa — data/yerlesimler.js:367 (36 km) dönemler: 1030-01-01→1087-01-01 bizans (satır 367)
  - Hısn-ı Mansûr (Adıyaman) — data/yerlesimler.js:2493 (73 km) dönemler: 1000-01-01→1066-01-01 bizans (satır 2493)
  - Behisni (Besni) — data/yerlesimler.js:2494 (104 km) dönemler: 1000-01-01→1084-01-01 bizans (satır 2494)
  - Eski Malatya (Battalgazi) — data/yerlesimler.js:369 (123 km) dönemler: 1000-01-01→1074-01-01 bizans (satır 369)

## S2-028 KISMEN almanya (1890-07-01→1918-11-11, merkez 36.74,-2.66)
Neden: Parça (Kilimanjaro bölgesi) 1890'da Alman Doğu Afrikası'na ait olmuştur ve 23 Kasım 1890 sorgu günü uyumludur; ancak f=1890-07-01 (Helgoland-Zanzibar Antlaşması) kaynakta okunmadı, TDV Almanların bölgede 1884-85 Berlin Konferansı sonrası hakimiyet kurduğunu ve Dar es Salaam'ı 1891'de merkez yaptığın
Düzeltme önerisi: t gününün 1918-11-25 (Abercorn teslimi) mü, mütareke mi yoksa 1919-1920 devri mi olduğu hakemli kararla seçilmeli; mevcut 1918-11-11 fiilî egemenliği 14 gün erken keser. f günü (1890-07-01) akademik kaynakla teyit gerekir.
Kaynak: TDV İslâm Ansiklopedisi, 'Dârüsselâm (Tanzanya)' https://islamansiklopedisi.org.tr/darusselam--tanzanya ; arama özeti: Lettow-Vorbeck 25 Kasım 1918 Ab
  - Zamość — data/yerlesimler_p0037.js:85 (6092 km) dönemler: 1915-07-01→1915-09-01 almanya (satır 86)
  - Kattowitz (Katowice) — data/yerlesimler.js:1269 (6155 km) dönemler: 1871-01-18→1922-06-03 almanya (satır 1269)
  - Gleiwitz (Gliwice) — data/yerlesimler.js:1268 (6169 km) dönemler: 1871-01-18→1945-06-05 almanya (satır 1268)
  - Kielce — data/yerlesimler.js:1254 (6173 km) dönemler: 1915-05-13→1915-10-01 almanya (satır 1254); 1914-09-30→1914-11-02 almanya (satır 1254)

## S2-031 ATLAS-HATASI babur-imparatorlugu (1592-01-01→1615-02-05, merkez 68.40,25.01)
Neden: Alt Sind (Tatta merkezli) Ekber tarafından 1591'de alınıp Babür topraklarına katıldı (TDV); Thatta 1593-1629 sarkar, 1629-1737 subah; Mirza Jani Beg 1601'e kadar Babür sübahdarı. 1601 için delik yok; yer Babür'dedir.
Düzeltme önerisi: Thatta/Tatta çevresine Babür sahipliği (1591/1593 sonrası) verilmeli; delik yerleşim eksiği.
Kaynak: TDV İslâm Ansiklopedisi 'Sind' maddesi https://islamansiklopedisi.org.tr/sind ; https://en.wikipedia.org/wiki/Thatta_Subah (ipucu)
  - Tatta (Thatta) — data/yerlesimler_asya.js:668 (56 km) dönemler: 1592-01-01→1701-01-01 babur-imparatorlugu (satır 670)
  - Sehvan (Sehwan) — data/yerlesimler_asya.js:4338 (166 km) dönemler: 1591-01-01→1701-01-01 babur-imparatorlugu (satır 4341)
  - Patan (Anhilvâda) — data/yerlesimler_asya.js:823 (399 km) dönemler: 1572-11-18→1753-04-01 babur-imparatorlugu (satır 829)
  - Cûnâgadh — data/yerlesimler_asya.js:809 (441 km) dönemler: 1573-02-26→1748-01-01 babur-imparatorlugu (satır 812)

## S2-032 KISMEN bizans (0395-01-17→0638-01-01, merkez 35.34,31.72)
Neden: TDV'ye göre Gazze Hz. Ebû Bekir döneminde 13/634'te fethedildi; Kudüs 636-637 sonunda teslim oldu, Kayseriye 640'ta düştü. 637-02-02'de Kudüs çevresi hâlâ Bizans'tı, Gazze-Sina koridoru Müslüman elindeydi: parça gerçek, koridor gerçekten başkasında (ancak atlasta sahibi 'bizans' görünmesi tutarsız).
Düzeltme önerisi: Koridorun sahibi Rashidun olmalı; sahibin 'bizans' görünmesi ve t=0638 kontrol edilmeli.
Kaynak: TDV Gazze https://islamansiklopedisi.org.tr/gazze ; https://en.wikipedia.org/wiki/Muslim_conquest_of_the_Levant (yalnız ipucu)
  - Kudüs — data/yerlesimler.js:874 (12 km) dönemler: 0395-01-17→0614-01-01 bizans (satır 874); 0629-01-01→0638-01-01 bizans (satır 874)
  - Akkâ — data/yerlesimler.js:878 (137 km) dönemler: 0395-01-17→0614-01-01 bizans (satır 878); 0629-01-01→0636-01-01 bizans (satır 878)
  - Sayda — data/yerlesimler.js:1125 (205 km) dönemler: 0395-01-17→0637-02-02 bizans (satır 1127)
  - Şam — data/yerlesimler.js:868 (218 km) dönemler: 0395-01-17→0613-01-01 bizans (satır 868); 0628-01-01→0635-09-01 bizans (satır 868)

## S3-005 KISMEN OSMANLI (1550-01-01→1871-09-20, merkez 49.52,25.59)
Neden: Lahsâ 1550'de Osmanlı idaresine girdi; 1670'te Benî Hâlid Hüfûf'u alıp doğrudan Osmanlı idaresini kesti, sonra Benî Hâlid/Suûd egemenliği (1830-1872), Osmanlı dönüşü 1872 (Mithat Paşa). Atlas parçası 1550-1871 tek parça; 1670-1871 arası Osmanlı değil.
Düzeltme önerisi: Parça 1550-1670 ve 1871/72'den sonrası olarak ikiye bölünmeli; ara dönem Benî Hâlid/Suûd.
Kaynak: TDV, HÂLİD (Benî Hâlid), https://islamansiklopedisi.org.tr/halid-beni-halid; TDV AHSÂ (yönlendirme maddesi)
  - Bu devlet için eşleşen yerleşim dönemi bulunamadı (devlet kimliği farklı olabilir ya da gövde türetilmiş).

## S3-007 KISMEN qing-hanedani (1636-01-01→1644-06-06, merkez 112.47,40.33)
Neden: Chia Ning'e göre Moğol Sekiz Sancağı 1635'ten, Lifanyuan 1636'dan beri kurulu; İç Moğolların Qing'e katılımı Hong Taiji döneminde başladı, yani 1644-05-31'de İç Moğolistan koridoru (Çahar, Tümet, Ordos sancakları) Qing çevresindeydi. Ancak Datong 1644 baharında Shun/Ming elindeydi (genel bilgi, kayn
Düzeltme önerisi: Koridora Qing/müttefik Moğol sancak yerleşimleri eklenmeli; parça Datong kesiminde daraltılmalı (Qing ancak Haziran-Ekim 1644'te alır, genel bilgi).
Kaynak: Chia Ning, Lifanyuan and the Management of Population Diversity in Early Qing (1636-1795), MPI Social Anthropology Working Paper 139, 2012, s.8-9, htt
  - Datong — data/yerlesimler_asya.js:1813 (76 km) dönemler: 1644-05-31→1912-02-12 qing-hanedani (satır 1816)
  - Hohhot (Kuku-hoto) — data/yerlesimler_asya.js:2884 (84 km) dönemler: 1636-01-01→1912-02-12 qing-hanedani (satır 2887)
  - Şanhayguan — data/yerlesimler_asya.js:3046 (620 km) dönemler: 1644-05-27→1912-02-12 qing-hanedani (satır 3049)
  - Alaşa kuzeyi — data/yerlesimler_ek21.js:146 (626 km) dönemler: 1636-05-15→1911-12-29 qing-hanedani (satır 147)

## S3-009 ATLAS-HATASI bizans (1001-01-01→1373-01-01, merkez 23.34,43.15)
Neden: Ivanov (Studia Ceranea 2011) Basileios II'nin Kuzey Bulgaristan'i ve stratejik kaleler Sofya, Vidin ve Üsküp'ü 1001-1004 arasinda geri aldigini, Samuil'in gucunun bati Makedonya'ya sikistigini yazar. 1014'te Sofya-Vidin hattindaki kuzeybati parca Bizans'tir, Samuil devleti degil; onceki turun 'parca
Düzeltme önerisi: Parca (Vidin-Sofya hattinin kuzeyi) 1014'te Bizans olarak dogru; Sofya-Trakya arasi koridor (Balkan gecitleri) Bizans'a baglanmali. Sofya'nin 1001/1004 mu 1018 mi dustugu hakemli teyit ister (cift kaynak yok).
Kaynak: I. Ivanov, 'Tsar Samuel Against Emperor Basil II', Studia Ceranea 1 (2011), s. 205-212 (https://czasopisma.uni.lodz.pl/sceranea/article/download/5541/
  - Sofya — data/yerlesimler.js:450 (50 km) dönemler: 1001-01-01→1187-01-01 bizans (satır 450)
  - Vidin — data/yerlesimler.js:474 (101 km) dönemler: 1003-01-01→1185-01-01 bizans (satır 474)
  - Plevne — data/yerlesimler.js:1598 (108 km) dönemler: 1018-01-01→1187-01-01 bizans (satır 1598)
  - Kumanova — data/yerlesimler_zincir64.js:72 (174 km) dönemler: 1281-01-01→1282-01-01 bizans (satır 73)

## S3-010 ATLAS-HATASI bizans (1095-01-01→1372-01-01, merkez 21.06,40.78)
Neden: Ozdemir (2024) Nikephoros Choniates'e dayanarak Kaloyan'in Bizans'a ilk saldirisini Mart 1202'ye tarihler (Constantia yikimi, ardindan Karadeniz kiyisinda Varna ve Mesembria); Dobromir Chrysos Prosek'i alsa da III. Aleksios onu evlilikle yanina cekti, antlasmada Bulgarlar Helmos (Balkan) daginin ger
Düzeltme önerisi: Koridora Bizans yerlesimleri/donemi eklenmeli (Makedonya-Trakya ic kesimi 1201'de Bizans); Varna-Mesembria kiyisi ancak 1202 sonrasi Bulgar.
Kaynak: H. Omer Ozdemir, 'Bulgar Krali Kaloyan (1197-1207)', Mediterranean Journal of Humanities XIV (2024) s.43-60, https://dergipark.org.tr/tr/download/arti
  - Filorina (Florina) — data/yerlesimler_a78_avrupa.js:83 (30 km) dönemler: 1281-01-01→1334-01-01 bizans (satır 84)
  - Kesriye (Kastoria) — data/yerlesimler_a78_avrupa.js:79 (34 km) dönemler: 1281-01-01→1334-01-01 bizans (satır 80)
  - Manastır — data/yerlesimler.js:485 (36 km) dönemler: 0395-01-17→1281-01-01 bizans (satır 485); 1281-01-01→1334-01-01 bizans (satır 485)
  - Ohri — data/yerlesimler.js:486 (43 km) dönemler: 0395-01-17→1281-01-01 bizans (satır 486); 1281-01-01→1334-01-01 bizans (satır 486)

## S3-020 ATLAS-HATASI ming-hanedani (1382-01-06→1382-01-15, merkez 100.39,25.43)
Neden: Daniels (Journal of the Siam Society, hakemli) metninden okundu: Yunnan'da Moğol-Yuan dönemi 1382'de Ming tarafından devrilerek biter; Dali'nin Duan ailesi (Duan Bao, 1366-1381) Ming gelişine kadar Yuan altında genel yönetici (tusi) idi ve Ming ordusu Dali yöresini 1382 fethinde yaktı. Yıl düzeyinde
Düzeltme önerisi: Dali parçası 1382'nin Ming fethinden (en erken 1382 ilkbahar, son direniş Dengchuan 1383) önce Ming'e verilmemeli; 1382-01-06..15 aralığında Ming parçası olmamalı. Gün ayrıca teyit gerek.
Kaynak: Christian Daniels, 'The Mongol-Yuan in Yunnan and Proto-Tai/Tai Polities during the 13th-14th Centuries', Journal of the Siam Society (Thai-Jo): https
  - Dali — data/yerlesimler_asya.js:2249 (23 km) dönemler: 1382-01-06→1644-04-25 ming-hanedani (satır 2252)
  - Kunming — data/yerlesimler_asya.js:2237 (238 km) dönemler: 1382-01-06→1644-04-25 ming-hanedani (satır 2240)
  - Guiyang — data/yerlesimler_asya.js:2261 (638 km) dönemler: 1382-01-06→1644-04-25 ming-hanedani (satır 2264)
  - Çengdu (Chengdu) — data/yerlesimler_asya.js:2198 (676 km) dönemler: 1368-01-23→1644-09-09 ming-hanedani (satır 2216)

## S3-021 ATLAS-HATASI bizans (1000-01-01→1172-08-23, merkez 35.17,37.02)
Neden: Kecis (Belleten 2022) Selcuklu akinlarinin 1067 civarinda her yil Malatya, Kapadokya ve Kilikya'ya yapildigini, Kayseri/Malatya/Kilikya'nin yagmalandigini ama bu bolgelerin Bizans eyaletleri oldugunu (akin ve yagma, fetih degil) yazar; Romanos Diogenes 1068-69'da Kayseri-Maras-Kilikya Kapilari uzeri
Düzeltme önerisi: 1067 icin Toros/Kilikya Kapilari koridoru Bizans'a (yerlesim/petek eksigi) baglanmali.
Kaynak: M. Kecis, 'Ihanetten Imparatorluga: IV. Romanos Diogenes', Belleten 86/305 (2022), s. 89-117, ozellikle s. 97 (https://belleten.gov.tr/tam-metin-pdf/3
  - Adana — data/yerlesimler.js:372 (13 km) dönemler: 0965-01-01→1083-01-01 bizans (satır 372)
  - Tarsus — data/yerlesimler.js:374 (27 km) dönemler: 0965-08-16→1082-01-01 bizans (satır 374)
  - Misis (Yakapınar) — data/yerlesimler_ms1_1281_yeni.js:178 (41 km) dönemler: 1000-01-01→1080-01-01 bizans (satır 179); 1137-01-01→1151-01-01 bizans (satır 185); 1159-01-01→1172-08-23 bizans (satır 187)
  - Niğde — data/yerlesimler.js:223 (114 km) dönemler: 0965-01-01→1071-08-26 bizans (satır 223)

## S3-024 ATLAS-HATASI fransa (1643-01-01→1792-09-22, merkez 46.99,-24.45)
Neden: Campbell (1998) Madagaskar'daki Avrupa yerleşimleri tablosunda Fort-Dauphin için yalnız ayrı Fransız dönemleri verir (CFO 1642-54, 1665-76, tabloda 1745-61 ve 1768-70); 1674-76 boşaltma sonrası ada 'büyük ölçüde korsan ve köle taciriyle baş başa bırakıldı'. Maudave 1768'de 60 koloniciyle Fort-Dauphi
Düzeltme önerisi: Fransa'nın Madagaskar parçası kesintisiz 1643-1792 olamaz; en çok 1642-54, 1665-76, (kaynağı netleştirilirse 1745-61) ve 1768-70 olarak ayrı kısa dönemlere bölünmeli; 1762 sorgusunda parça kaldırılmalı.
Kaynak: Campbell G., 'Imperial rivalry in the western Indian Ocean and schemes in colonised Madagascar, 1769-1826', Revue historique des Mascareignes 1 (1998)
  - Tolanaro (Fort Dauphin) — data/yerlesimler_afrika2.js:2133 (65 km) dönemler: 1643-01-01→1674-01-01 fransa (satır 2135); 1674-01-01→1792-09-22 fransa (satır 2136)
  - Saint-Paul (Réunion) — data/yerlesimler_hint_adalar.js:20 (931 km) dönemler: 1665-01-01→1792-09-22 fransa (satır 21)
  - Saint-Denis (Réunion) — data/yerlesimler_hint_adalar.js:25 (954 km) dönemler: 1669-01-01→1792-09-22 fransa (satır 26)
  - Victoria (Mahé, Seyşeller) — data/yerlesimler_hint_adalar.js:30 (2385 km) dönemler: 1778-01-01→1792-09-22 fransa (satır 31)

## S3-025 ATLAS-HATASI bizans (1201-03-01→1410-06-15, merkez 28.25,43.93)
Neden: TDV Varna: Mart 1201'de Bulgar Çarı Kaloyan Varna'yı aldı ve tahrip etti, 13.-14. yy Varna Bulgar devleti içinde kaldı; yani 1206'da Varna çevresi Bizans değil. Kısmen: parçanın 1201-03'te başlaması makul (Varna 21-24 Mart 1201), ancak 1410'a kadar süren dönem ve 1206 sorgu günü tutarsız. TDV 1206 s
Düzeltme önerisi: Varna/Dobruca parçası Bizans için 1201-03'te bitmeli (ya da yalnız 1201-03-24 öncesi); 1206 ve sonrası Bulgar. Parçanın 1410'a kadar uzanan ucu kaynaklı değil, gözden geçirilmeli.
Kaynak: TDV Varna maddesi https://islamansiklopedisi.org.tr/varna (okundu); DergiPark Mediterranean Journal of Humanities XIV (2024) 43-60 Kaloyan makalesi, P
  - Mangalya (Mangalia) — data/yerlesimler_ek29.js:503 (30 km) dönemler: 0395-01-17→1281-01-01 bizans (satır 504)
  - Köstence — data/yerlesimler.js:1724 (42 km) dönemler: 0395-01-17→1281-01-01 bizans (satır 1724)
  - Balçık (Balchik) — data/yerlesimler_ek29.js:512 (58 km) dönemler: 0395-01-17→1281-01-01 bizans (satır 513)
  - Burgaz (Burgas) — data/yerlesimler_ek29.js:1134 (171 km) dönemler: 1403-02-01→1424-02-22 bizans (satır 1135)

## S3-027 KISMEN almanya (0962-02-02→1098-01-01, merkez 9.11,47.61)
Neden: Buhlmann: Svabya Herzogtumu 10. yy'da Reich'a katildi; II. Heinrich ve Salier'ler (Konrad II, Heinrich III) doneminde Bodensee ve Ust Ren'in siyasi duzeni 'Kraliyet lehine' ilerledi, Heinrich III 1038-1045 Svabya dukuydu, 1048-1057 Otto III von Schweinfurt dukluk yapti (Otto hakkinda az bilgi). Yani
Düzeltme önerisi: 1051 civarinda Kara Orman-Hochrhein-Oberrhein (Breisgau/Ortenau/Baar) koridoruna Almanya (Svabya dukluk) sahipli yerlesim/donem eklenmeli; sinir ayrintisi icin Baden-Wurttemberg landeskundlich kaynak (Zahringer donemi) ek teyit.
Kaynak: Buhlmann, Michael, 'Zahringer, Staufer und der obere Neckarraum im hohen Mittelalter', Villingen im Wandel der Zeit 42, s.98-108, https://regionalia.b
  - Konstanz — data/yerlesimler_avrupa.js:457 (7 km) dönemler: 0962-02-02→1000-01-01 almanya (satır 457); 1000-01-01→1281-01-01 almanya (satır 457)
  - Basel — data/yerlesimler_avrupa.js:463 (114 km) dönemler: 1032-01-01→1281-01-01 almanya (satır 463)
  - Strazburg — data/yerlesimler_avrupa.js:222 (147 km) dönemler: 1000-01-01→1281-01-01 almanya (satır 222)
  - Augsburg — data/yerlesimler_avrupa.js:453 (158 km) dönemler: 0962-02-02→1281-01-01 almanya (satır 453)

## S3-030 KISMEN bizans (1164-01-01→1180-01-01, merkez 16.54,43.62)
Neden: Gal (2014, Hungarian Historical Review): Manuel I Orta Dalmacya'yi aldi, 1167'de Sibenik cevresini yeniden ele gecirdi; Split Bizans yonetimine girdi; Manuel 1180'de oldu, Bela III Orta Dalmacya'yi 1181'de, Zadar'i ~1182'de geri aldi. Parca 1172'de gercek. Koridor: 1167 Sirmium (Syrmia) ve Bosna'nin
Düzeltme önerisi: Parca dogru (1167-1180/81 araligi dogru). Parca ile Moravo-Danube govdesi arasi koridor Bizans/Bizans vasali (Syrmia, Bosna, Raska) olarak yerlestirilmeli; koridor sahipsizligi atlas eksigi sayilir (koridor kismi genel bilgi, dogrulanmadi).
Kaynak: Judit Gal, Hungarian Historical Review 3/3 (2014), https://hunghist.org/archive/83-articles/259-2014-3-galjudit; TDV Dalmacya (onceki tur, 1167-80 gec
  - Split (Spalato) — data/yerlesimler_ek.js:168 (14 km) dönemler: 1164-01-01→1180-01-01 bizans (satır 169)
  - Dubrovnik — data/yerlesimler.js:2525 (166 km) dönemler: 1167-01-01→1171-01-01 bizans (satır 2525)
  - Kotor (Cattaro) — data/yerlesimler_ek.js:183 (225 km) dönemler: 0809-01-01→1186-01-01 bizans (satır 185)
  - İşkodra — data/yerlesimler.js:554 (297 km) dönemler: 0395-01-17→1281-01-01 bizans (satır 554)

## S3-031 KISMEN ingiltere (1914-11-06→1921-08-23, merkez 48.25,30.11)
Neden: TDV: Basra 22 Kasim 1914'te alininca Ingiltere Kuveyt'i himayesinde ilan etti; 1899 gizli antlasma. Fao 6 Kasim 1914 alindi (genel bilgi). Basra-Kuveyt arasi 22 Kasim'a dek Osmanli.
Düzeltme önerisi: Kuveyt kismi icin f 1914-11-22 olabilir (TDV), Fao kismi 11-06
Kaynak: TDV KUVEYT https://islamansiklopedisi.org.tr/kuveyt
  - Fâv — data/yerlesimler.js:2115 (27 km) dönemler: 1914-11-06→1921-08-23 ingiltere (satır 2115)
  - Basra — data/yerlesimler.js:884 (62 km) dönemler: 1914-11-22→1921-08-23 ingiltere (satır 884)
  - Kürne — data/yerlesimler.js:2112 (126 km) dönemler: 1914-12-09→1921-08-23 ingiltere (satır 2112)
  - Nâsıriye — data/yerlesimler.js:2110 (217 km) dönemler: 1915-07-25→1921-08-23 ingiltere (satır 2110)

## S4-001 KISMEN ispanya (1595-05-21→1788-01-01, merkez -62.85,-16.60)
Neden: Lucaioli (2017) 18. yy Chaco'yu uc katmanli okur: sehir cekirdegi, reduksiyonlu 'frontera' kusagi ve Guaycuru gruplarinin ozel denetimindeki 'tierra adentro'. Paraguay ile Chiquitos arasindaki Chaco ici Ispanyol degildi (Mbaya/Abipon/Toba); 608 bin km2'lik parca cok genis. Chiquitos misyonlarinin ke
Düzeltme önerisi: Chaco ic kesimi Ispanyol boyasindan cikmali; yalniz Chiquitos misyon kusagi + Santa Cruz de la Sierra ve sehir cevreleri Ispanyol kalmali
Kaynak: Lucaioli, C. (2017) Repensando el imaginario colonial sobre los grupos indigenas del Chaco austral, Revista TEFROS 15(2):8-28 (https://dialnet.unirioj
  - Santa Cruz de la Sierra — data/yerlesimler_a78_amerika.js:205 (136 km) dönemler: 1595-05-21→1825-08-06 ispanya (satır 211)
  - San José de Chiquitos — data/yerlesimler_a78_amerika.js:113 (263 km) dönemler: 1767-01-01→1825-08-06 ispanya (satır 120)
  - Cotagaita (Santiago de Cotagaita) — data/yerlesimler_a78_amerika.js:124 (554 km) dönemler: 1570-01-01→1825-08-06 ispanya (satır 131)
  - San Pedro de Atacama — data/yerlesimler_a78_amerika.js:1165 (898 km) dönemler: 1557-01-01→1825-08-06 ispanya (satır 1172)

## S4-004 KISMEN OSMANLI (1840-01-01→1865-01-01, merkez 36.56,18.88)
Neden: TDV Habeş eyaleti: 1846'da Sevâkin ve Masavva Mehmed Ali Paşa'ya sâlyâne olarak verildi, 1849'da Hicaz valisine bağlandı, 1865'te hidiv İsmail'e devredildi. 1840-1846 Osmanlı, 1846-1865 fiilen Mısır yönetimi. Atlas 1840-1865 tek parça.
Düzeltme önerisi: Parça 1840-1846 Osmanlı, 1846-1865 Mısır yönetimi beyanıyla (ya da 1846'da kısalmalı) işlenmeli; Sudan Mısır'a ait, koridor 'sahipsiz' değil Mısır.
Kaynak: TDV, HABEŞ EYALETİ, https://islamansiklopedisi.org.tr/habes-eyaleti
  - Bu devlet için eşleşen yerleşim dönemi bulunamadı (devlet kimliği farklı olabilir ya da gövde türetilmiş).

## S4-006 ATLAS-HATASI rusya (1555-01-01→1574-01-01, merkez 58.50,56.10)
Neden: IV. İvan 4 Nisan 1558'de Grigori Stroganov'a Kama'nın doğu yakasındaki boş toprakları (Lıysva'nın Çusovaya'ya döküldüğü yere kadar) verdi; Stroganovlar Perm Velikaya'da (Büyük Perm, Kama) Moskova hizmetinde mülkleri, Kankor ve Kergedan merkezleriyle işletti, doğu sınırını Sibir/Nogay'a karşı savundu
Düzeltme önerisi: Vyatka-Kama-Perm hattına Rusya yerleşimleri/dönemi (1558 için Kankor/Cherdyn/Solikamsk-Sol Kamskaya çevresi) eklenmeli; koridor Rusya'ya boyanmalı.
Kaynak: Krokosz P., 'Rola rodu Stroganowów w początkowym etapie podboju Syberii' (Uniwersytet w Białymstoku repozytorium: https://repozytorium.uwb.edu.pl/jspu
  - Başkurt toprakları (İdil-Ural) — data/yerlesimler_sibirya2.js:89 (11 km) dönemler: 1555-01-01→1917-03-15 rusya (satır 89)
  - Yelabuga — data/yerlesimler_h2_rusya.js:357 (403 km) dönemler: 1552-10-02→1917-03-15 rusya (satır 360)
  - Solikamsk — data/yerlesimler_h2_rusya.js:212 (408 km) dönemler: 1547-01-16→1917-03-15 rusya (satır 213)
  - Güney Başkurt bozkırı — data/yerlesimler_sibirya2.js:90 (457 km) dönemler: 1555-01-01→1917-03-15 rusya (satır 90)

## S4-011 ATLAS-HATASI rusya (1631-01-01→1648-01-01, merkez 110.27,52.95)
Neden: Brodnikov-Podalko: Transbaykalya'ya ilk Rus girişi Perfiryev'in 1639 Vitim seferi ve 1641'de Osipov/Bahteyarov keşifleri (yalnız keşif, ostrog yok; Bakhteyarov seferi de sonuçsuz); Yakutsk ostroğu 1640'ta ilk voyvodalarla; 'Nerchinsk ostroğu 1658'de Paşkov tarafından kuruldu' (Aoyama J. 117). 1631-1
Düzeltme önerisi: 1631-1648 parçası kaldırılmalı; en erken Rus kalıcı noktası Nerçinsk 1658 (Barguzin ~1648 kaynağı ayrıca okunmadı).
Kaynak: Aoyama J. 110 (Mayıs 2023) s.16-19 (https://www.sipec.aoyama.ac.jp/uploads/03/690b95207e889570d00b12d686207041f414a8fd.pdf); Aoyama J. 117 (Mayıs 2026
  - Buryat toprakları (Selenge havzası) — data/yerlesimler_sibirya.js:34 (19 km) dönemler: 1631-01-01→1917-03-15 rusya (satır 35)
  - Verholensk — data/yerlesimler_sibirya2.js:72 (227 km) dönemler: 1641-01-01→1917-03-15 rusya (satır 72)
  - Verhneangarsk ostrogu — data/yerlesimler_sibirya2.js:31 (320 km) dönemler: 1647-01-01→1917-03-15 rusya (satır 31)
  - Kirensk — data/yerlesimler_ek13.js:219 (554 km) dönemler: 1630-01-01→1917-03-15 rusya (satır 221)

## S4-013 ATLAS-HATASI babur-imparatorlugu (1615-02-05→1617-01-01, merkez 67.58,25.13)
Neden: 1615-1617'de Sind Babür'e bağlıydı (Thatta sarkar'ı 1593-1629, subah 1629-1737, kopuş 1737); parçayı ana gövdeden ayıran bir başka güç yok, koridor (Multan/Bhakkar-Sind) Babür eyaletleriydi.
Düzeltme önerisi: Bhakkar-Sehvan-Thatta koridoruna Babür sahipliği eklenmeli; parça ana gövdeye bağlanmalı.
Kaynak: TDV Sind https://islamansiklopedisi.org.tr/sind (Üst Sind 1573, Alt Sind 1591 Ekber); https://en.wikipedia.org/wiki/Thatta_Subah (ipucu)
  - Tatta (Thatta) — data/yerlesimler_asya.js:668 (55 km) dönemler: 1592-01-01→1701-01-01 babur-imparatorlugu (satır 670)
  - Sehvan (Sehwan) — data/yerlesimler_asya.js:4338 (147 km) dönemler: 1591-01-01→1701-01-01 babur-imparatorlugu (satır 4341)
  - Patan (Anhilvâda) — data/yerlesimler_asya.js:823 (482 km) dönemler: 1572-11-18→1753-04-01 babur-imparatorlugu (satır 829)
  - Cûnâgadh — data/yerlesimler_asya.js:809 (497 km) dönemler: 1573-02-26→1748-01-01 babur-imparatorlugu (satır 812)

## S4-016 ATLAS-HATASI OSMANLI (1805-07-20→1813-01-23, merkez 39.51,22.59)
Neden: TDV Vehhâbîlik: 1803-1805 arası Taif, Mekke ve Medine Suûdî-Vehhâbî güçlerce alındı; Mehmed Ali kuvvetleri 1811'de başlayıp 1813 itibarıyla Mekke-Medine'yi Osmanlıya geri verdi. TDV Hicaz de Vehhâbî hâkimiyetini 1818'e dek anıyor. Atlas parçası 1805-07-20 → 1813-01-23 bu dönemde Osmanlı göstermemeli
Düzeltme önerisi: Parça 1805-1813 için kaldırılmalı ya da Suûdî (Vehhâbî) boyanmalı; 1813'ten Osmanlı (Mısır vekâleti).
Kaynak: TDV, VEHHÂBÎLİK, https://islamansiklopedisi.org.tr/vehhabilik; TDV, HİCAZ, https://islamansiklopedisi.org.tr/hicaz
  - Bu devlet için eşleşen yerleşim dönemi bulunamadı (devlet kimliği farklı olabilir ya da gövde türetilmiş).

## S4-017 KISMEN safevi (1509-01-01→1510-12-02, merkez 66.08,36.84)
Neden: TDV BELH: Şeybânî Han 1506'da aldı, 'üç yıl sonra' (~1509) Şah İsmâil zaptetti, Çaldıran'dan (1514) sonra Özbekler'e döndü: parça kaynakta 1509'da Safevî görünür. Ancak TDV Şeybânî Han: Şeybânî Herat'ı 1507'de aldı, Şah İsmâil Merv'de Aralık 1510'da onu yendi; Herat-Horasan koridoru 1509'da Özbek el
Düzeltme önerisi: Koridor (Herat/Meşhed dolayı) 1507-1510 arası Özbek (Şeybânî) sahipli olmalı; Belh parçasının 1509 başlangıcı ikinci kaynakla teyit edilmeli, teyit yoksa f 1510-12'ye kaydırılmalı.
Kaynak: TDV BELH https://islamansiklopedisi.org.tr/belh ; TDV ŞEYBÂNÎ HAN https://islamansiklopedisi.org.tr/seybani-han
  - Belh — data/yerlesimler_ek16.js:89 (73 km) dönemler: 1509-01-01→1514-08-23 safevi (satır 115)
  - Bistâm — data/yerlesimler.js:2126 (988 km) dönemler: 1503-01-01→1736-03-08 safevi (satır 2126)
  - Dâmgan — data/yerlesimler.js:2123 (1051 km) dönemler: 1503-01-01→1736-03-08 safevi (satır 2123)
  - Hâş — data/yerlesimler.js:2193 (1061 km) dönemler: 1503-01-01→1736-03-08 safevi (satır 2193)

## S4-023 ATLAS-HATASI akkoyunlu (1467-01-01→1502-01-01, merkez 40.87,38.42)
Neden: TDV Akkoyunlular: 1469-1470'te Ahlat, Cezîre, Muş ve Bitlis alındı; 1500 bölünmesinde Amid (Diyarbakır) Akkoyunlu. Bölge sahipsiz değil; yerel Kürt beyleri tâbi olsa da 1467-1502 Akkoyunlu egemenliğinde.
Düzeltme önerisi: Delik 1469/70-1502 için Akkoyunlu ile (veya beyan edilmiş vasal olarak) doldurulmalı; 1467-69 Karakoyunlu sonrası geçiş beyanlı.
Kaynak: TDV, AKKOYUNLULAR, https://islamansiklopedisi.org.tr/akkoyunlular
  - Bingöl (Çapakçur) — data/yerlesimler.js:245 (61 km) dönemler: 1467-10-01→1502-01-01 akkoyunlu (satır 249)
  - Muş — data/yerlesimler.js:234 (64 km) dönemler: 1467-01-01→1502-01-01 akkoyunlu (satır 240)
  - Diyarbakır — data/yerlesimler.js:361 (79 km) dönemler: 1401-01-01→1507-01-01 akkoyunlu (satır 361)
  - Palu — data/yerlesimler.js:2497 (87 km) dönemler: 1465-01-01→1507-01-01 akkoyunlu (satır 2497)

## S4-024 KISMEN bizans (1209-01-01→1349-01-01, merkez 22.45,37.17)
Neden: TDV Mezistre: Mistra 1259'da Michael VIII'e verildi, 1262-1348 Bizans idaresinde kaldı, 1278'de Mora despotluğunun başkenti oldu; yani 1345'te Bizans Morası gerçek. Parçanın 1209 başı yanlış görünüyor: Mistra/Mora'nın Bizans'a geçişi 1259-1262. Koridor (Teselya-Atina-Katalan) sorusu TDV Mezistre'de 
Düzeltme önerisi: Bizans Mora parçasının başlangıcı 1209 değil, Mistra'nın alındığı 1259-1262 olmalı (TDV Mezistre); 1209-1262 arası Achaia Prensliği. Koridor sahipleri ayrıca kaynaklanmalı.
Kaynak: TDV Mezistre https://islamansiklopedisi.org.tr/mezistre (okundu); TDV arama q=Mora despotluğu (sonuç listesi); arama özeti Despotate of the Morea (Wik
  - Geraki — data/yerlesimler_once1281_yt_avrupa.js:194 (30 km) dönemler: 0395-01-17→1281-01-01 bizans (satır 194)
  - Tegea (Aléa) — data/yerlesimler_once1281_yt_avrupa.js:97 (32 km) dönemler: 0395-01-17→1281-01-01 bizans (satır 97)
  - Mora (Tripoliçe) — data/yerlesimler.js:496 (39 km) dönemler: 1281-01-01→1349-01-01 bizans (satır 496)
  - Megalopolis — data/yerlesimler_once1281_yt_avrupa.js:100 (40 km) dönemler: 0395-01-17→1281-01-01 bizans (satır 100)

## S4-025 KISMEN bizans (1063-01-01→1071-01-01, merkez 17.57,40.57)
Neden: Bizans İtalya'daki son kalesi Bari idi; TDV ve Tarih Dergisi (Daş) Bari'nin Normanlar tarafından 1071'de, üç yıllık kuşatmadan sonra düştüğünü ve Bizans'ın Batı'daki egemenliğinin bittiğini yazar. Arama özetleri (Britannica/Vikipedi) günü 16 Nisan 1071 verir; atlasın t=1071-01-01 bu yüzden birkaç ay
Düzeltme önerisi: t 1071-04-16'ya ertelenmeli (Bari'nin teslimi; gün için ikinci akademik kaynak aranmalı, şu an yalnız arama özeti); f=1063 için Salento'daki Bizans/Norman geçişi (Otranto/Taranto/Brindisi) ayrıca teyit edilmeli.
Kaynak: TDV İslâm Ansiklopedisi 'Bâri' https://islamansiklopedisi.org.tr/bari--italya ; Mustafa Daş, 'Normanlar, Gesta Roberti Wiscardi ve Malazgirt Savaşı', 
  - Brindisi — data/yerlesimler.js:123 (33 km) dönemler: 0553-01-01→1071-01-01 bizans (satır 123)
  - Lecce — data/yerlesimler.js:125 (56 km) dönemler: 0553-01-01→1071-01-01 bizans (satır 125)
  - Bari — data/yerlesimler_avrupa.js:531 (85 km) dönemler: 0871-02-03→1071-01-01 bizans (satır 531)
  - Akçahisar (Kruja) — data/yerlesimler.js:555 (214 km) dönemler: 1019-01-01→1204-04-13 bizans (satır 555)

## S4-028 KISMEN portekiz (1147-10-24→1281-01-01, merkez -9.21,38.98)
Neden: Lizbon tezi (Univ. de Lisboa) Hıristiyan alanını Mondego'dan Leiria'ya kadar tanımlar ve Santarém ile Lizbon'un 1147'de alındığını söyler; Tomar-Tajo hattı o güne kadar Müslüman nüfus/kale ağıdır. Lizbon 24-25 Ekim 1147'de düştü; Lizbon kuzeyindeki parçanın ve Leiria ile arasındaki koridorun (Óbidos
Düzeltme önerisi: Parça 1147-10-24'te çizilmemeli (Lizbon sonrası fetihler 1148+); koridor sahipsiz değil Müslüman. Óbidos/Alenquer/Sintra alma tarihleri ayrıca kaynaklanmalı.
Kaynak: João Diogo Rodrigues de Carvalho, Santarém e a Reconquista: a tomada da cidade em 1147 (yüksek lisans tezi, Univ. de Lisboa), https://projetos.dhlab.f
  - Lizbon — data/yerlesimler.js:1215 (29 km) dönemler: 1147-10-24→1281-01-01 portekiz (satır 1215)
  - Évora — data/yerlesimler_avrupa.js:322 (122 km) dönemler: 1165-01-01→1281-01-01 portekiz (satır 322)
  - Coimbra — data/yerlesimler_avrupa.js:320 (153 km) dönemler: 1097-01-01→1281-01-01 portekiz (satır 320)
  - Faro — data/yerlesimler_avrupa.js:323 (245 km) dönemler: 1249-01-01→1580-08-25 portekiz (satır 323)

## S4-029 KISMEN venedik (1205-01-01→1669-09-27, merkez 24.62,35.28)
Neden: Venedik 1204'te Girit'i Bonifacio'dan satın aldı; ancak Cenevizli Pescatore 1207-1209 arası adanın çoğunu tuttu, Venedik kontrolü 1211-1212'de sağlandı. 1209-01-01'de Venedik hâkimiyeti tam değil.
Düzeltme önerisi: Venedik Girit dönemi başlangıcı 1211/1212'ye kaydırılmalı ya da 1204-1212 beyanla işaretlenmeli.
Kaynak: TDV Girit https://islamansiklopedisi.org.tr/girit; Setton/Wisconsin History of the Crusades (arama özeti)
  - Girit (Resmo) — data/yerlesimler.js:707 (15 km) dönemler: 1204-08-12→1646-11-13 venedik (satır 707)
  - İsfakiye (Sfakia) — data/yerlesimler.js:1923 (45 km) dönemler: 1281-01-01→1669-09-27 venedik (satır 1923)
  - Kandiye (Girit) — data/yerlesimler.js:675 (47 km) dönemler: 1204-08-12→1669-09-06 venedik (satır 675)
  - Hanya — data/yerlesimler.js:677 (60 km) dönemler: 1281-01-01→1645-08-22 venedik (satır 677)

## S4-030 KISMEN OSMANLI (1840-11-03→1920-07-01, merkez 36.10,33.17)
Neden: Suriye 1840 Kasım'da (Akka 4 Kasım, 27 Kasım anlaşması) Osmanlıya döndü; Temmuz 1920'ye kadar Osmanlı/Arap Krallığı; parça gerçek. Halep-Antakya-Şam arası koridor Osmanlı; sahipsiz bırakılması atlas eksiği.
Düzeltme önerisi: Adana/Halep-Şam arası koridora 1840-1920 Osmanlı yerleşim/dönemi eklenmeli.
Kaynak: TDV, KAVALALI MEHMED ALİ PAŞA, https://islamansiklopedisi.org.tr/kavalali-mehmed-ali-pasa; TDV, LÜBNAN, https://islamansiklopedisi.org.tr/lubnan
  - Bu devlet için eşleşen yerleşim dönemi bulunamadı (devlet kimliği farklı olabilir ya da gövde türetilmiş).

## S4-034 KISMEN fransa-cumhuriyet (1849-08-17→1960-08-17, merkez 8.79,-0.75)
Neden: TDV Gabon: Fransiz koruma yonetimi 1837'de basladi, sahilde Libreville'de mustahkem yerlesim; yil yok. Atlas 1849-08-17 (Libreville kurulusu) kullaniyor ama merkez (8.79E, 0.75S) Cap Lopez/Port-Gentil civari, Libreville 9.45E 0.39N. Konum kaymis olabilir.
Düzeltme önerisi: Parca merkezi Libreville'e (9.45E, 0.39N) tasinmali ya da Cap Lopez icin ayri kaynak aranmali.
Kaynak: TDV Gabon https://islamansiklopedisi.org.tr/gabon
  - Librevil (Libreville) — data/yerlesimler_afrika2.js:1053 (146 km) dönemler: 1849-08-17→1960-08-17 fransa-cumhuriyet (satır 1055)
  - Lambarene — data/yerlesimler_afrika2.js:1109 (160 km) dönemler: 1874-01-01→1960-08-17 fransa-cumhuriyet (satır 1111)
  - Muila (Mouila) — data/yerlesimler_afrika2.js:1166 (282 km) dönemler: 1899-01-01→1960-08-17 fransa-cumhuriyet (satır 1168)
  - Cibanga — data/yerlesimler_afrika2.js:1199 (345 km) dönemler: 1899-01-01→1960-08-17 fransa-cumhuriyet (satır 1201)

## S5-008 KISMEN cin-cumhuriyeti (1919-11-22→1921-07-11, merkez 100.84,46.41)
Neden: Kuzmin (2018): Çin 1919 sonunda Dış Moğolistan'ın özerkliğini kaldırdı (Xu Shuzheng); Ağustos 1920'de Chen Yi 'barıştırma komiseri' atandı, Eylül-Ekim 1920'de yetkisine Dış Moğolistan ile Uryanhay bölgesi bağlandı. Ungern kışın (1921 başı) Çinli işgalcileri Dış Moğolistan'dan kovdu; Uryanhay'dan Çin
Düzeltme önerisi: Parçanın bitişi 1921-07-11'den Ungern'in Urga'yı alışına (1921 Şubat) çekilmeli; gün ayrıca kaynaklanmalı (Kuzmin yalnız 'kışın 1921' diyor). Başlangıç 1919-11-22 için 'sonu 1919' ile uyumlu ama tam gün bu kaynakta yok. Tuva tarafında Çin egemenliği çizilmemeli.
Kaynak: Kuzmin S., 'The Uriankhai Issue and Mongolia-Tuva Relations in the Early the 20th Century', Oriental Studies 37(3), 2018, s.2-14 (https://kigiran.elpu
  - Bayanhongor — data/yerlesimler_ek21.js:120 (26 km) dönemler: 1919-11-22→1921-07-11 cin-cumhuriyeti (satır 121)
  - Karakurum — data/yerlesimler_asya.js:2828 (175 km) dönemler: 1919-11-22→1921-07-11 cin-cumhuriyeti (satır 2849)
  - Bulgan — data/yerlesimler_ek19.js:156 (334 km) dönemler: 1919-11-22→1921-07-11 cin-cumhuriyeti (satır 157)
  - Uliastay — data/yerlesimler_asya.js:2865 (337 km) dönemler: 1919-11-22→1921-07-11 cin-cumhuriyeti (satır 2869)

## S5-012 KISMEN portekiz (1588-01-01→1879-01-01, merkez -15.12,12.22)
Neden: Britannica Cacheu'yu 1588'de resmî Portekiz kaptanlığı olarak verir (atlas f=1588 uyumlu); Medical History makalesi (Cambridge, hakemli) Cacheu'nun 16. yy ortasında kurulduğunu, 1600'lerde Yukarı Gine'nin ana üssü olduğunu ve ilk capitão-mor'un 1615'te geldiğini yazar. 1879'da Gine'nin Yeşil Burun'd
Düzeltme önerisi: Parça fiilî egemenlik değil kıyı karakolu çevresine indirilebilir ya da nominal olduğu beyan edilmeli; f=1588 yerine kuruluş mid-1500s ile 1588 kaptanlık ayrımı notlanmalı. t=1879 için akademik kaynak okunmadı.
Kaynak: Medical History 60(2), 2016, 181-205, doi:10.1017/mdh.2016.3 (Cambridge Core sayfası); Britannica Cacheu https://www.britannica.com/place/Cacheu-Guine
  - Bissav (Bissau) — data/yerlesimler_afrika2.js:430 (66 km) dönemler: 1687-01-01→1879-01-01 portekiz (satır 432)
  - Kaşev (Cacheu) — data/yerlesimler_afrika2.js:409 (115 km) dönemler: 1588-01-01→1879-01-01 portekiz (satır 411)
  - Gore (Gorée) — data/yerlesimler_afrika2.js:267 (370 km) dönemler: 1444-01-01→1627-01-01 portekiz (satır 269)
  - Ribeira Grande (Cidade Velha, Santiago) — data/yerlesimler_ek_atlantik_adalar.js:93 (965 km) dönemler: 1462-01-01→1975-07-05 portekiz (satır 96)

## S5-013 KISMEN ingiltere (1824-06-01→1863-01-01, merkez 30.13,-29.63)
Neden: Cambridge JAH makalesi dipnotları: Napier 1842'de ilhak için yazışıyor, İngiliz Land Commissioner 1843'te Natal'da, Natal Cape'e bağlı ilhak edilmiş ve 1847'ye dek Cape'in parçası olarak yönetilmiş; ayrı Lieutenant Governorship 1845. 1824 Farewell/Fynn ticaret yerleşimi egemenlik değil. Britanya ege
Düzeltme önerisi: f 1824-06-01 yerine ~1843 (kesin gün teyitsiz; arama özetlerinde Natalia Cumhuriyeti'nin 8 Ağustos 1843 Volksraad kabulü geçiyor, okunmadı). 1824-1842 dönemi İngiliz sahibi değil Zulu/Natalia olmalı.
Kaynak: Journal of African History, 'Land, labour and capital in Natal: the Natal Land and Colonisation Company 1860-1948' (Cambridge) https://www.cambridge.o
  - Pietermaritzburg — data/yerlesimler_afrika2.js:2264 (24 km) dönemler: 1838-10-01→1910-05-31 ingiltere (satır 2266)
  - Durban — data/yerlesimler_afrika2.js:2279 (89 km) dönemler: 1824-06-01→1910-05-31 ingiltere (satır 2281)
  - East London — data/yerlesimler_afrika2.js:2332 (431 km) dönemler: 1847-01-01→1910-05-31 ingiltere (satır 2334)
  - Potchefstroom — data/yerlesimler_afrika2.js:2186 (440 km) dönemler: 1838-11-01→1852-01-17 ingiltere (satır 2188)

## S5-015 ATLAS-HATASI ingiltere (1000-01-01→1013-01-01, merkez -1.99,54.80)
Neden: Anglo-Saxon Chronicle 1013: Earl Uhtred ve tüm Northumbrialılar Swein'e Gainsborough'da 'boyun eğdi'; yani 1013'e dek Northumbria Æthelred krallığının içindeydi (t=1013 uyumlu). Kuzey parça gerçek ama Sheffield (ana gövde ucu) ile arasındaki Yorkshire koridoru sahipsiz kalamaz. 1000-1006 arası Uhtre
Düzeltme önerisi: Yorkshire/Northumbria aralığı 1000-1013 İngiltere'ye bağlanmalı, koridor doldurulmalı (kronoloji ile yeniden ölçülmeli).
Kaynak: Anglo-Saxon Chronicle E/D yıl 1013 çevirisi, Ashmolean Anglo-Saxon Discovery: https://anglosaxondiscovery.ashmus.ox.ac.uk/vikings/AD1013.html ; UCL No
  - Hexham — data/yerlesimler_once1281_yt_avrupa.js:570 (20 km) dönemler: 0954-01-01→1281-01-01 ingiltere (satır 571)
  - Bamburgh — data/yerlesimler_once1281_yt_avrupa.js:332 (91 km) dönemler: 0954-01-01→1281-01-01 ingiltere (satır 333)
  - Whitby — data/yerlesimler_once1281_yt_avrupa.js:583 (95 km) dönemler: 0954-01-01→1281-01-01 ingiltere (satır 584)
  - York — data/yerlesimler_avrupa.js:70 (111 km) dönemler: 1000-01-01→1281-01-01 ingiltere (satır 70)

## S5-016 ATLAS-HATASI almanya (0962-02-02→1945-04-27, merkez 8.55,48.79)
Neden: Krieg: 1276'da bu alan Baden Markgrafligi'nin cekirdegidir; Markgraf Rudolf I (d. 1288) Staufer mirasindan Baden, Ettlingen, Durlach ve Pforzheim'i elinde tutup Kuzey Kara Orman'in bati kenarinda hakimiyeti yogunlastirdi; ayrica Habsburg'lu Rudolf'un 'Revindikasyon' taleplerine direnirken Reich icin
Düzeltme önerisi: Karlsruhe-Pforzheim-Baden alanina Almanya (Reich) sahipli, Baden Markgraflik beyanli yerlesim/donem eklenmeli (Baden, Ettlingen, Durlach, Pforzheim: ~1250-1288 donemi icin en az); delik 1276 icin kapatilmali.
Kaynak: Krieg, Heinz, 'Die Markgrafen von Baden im Mittelalter' (BLB/Regionalia, s.~20-25, Abb.3 'Herrschaftsgebiete der Markgrafen von Baden um 1250'), https
  - Stuttgart — data/yerlesimler_avrupa.js:455 (46 km) dönemler: 1281-01-01→1495-07-21 almanya (satır 455); 1918-11-30→1945-06-05 almanya (satır 455)
  - Strazburg — data/yerlesimler_avrupa.js:222 (63 km) dönemler: 1870-09-28→1871-05-10 almanya (satır 222); 1000-01-01→1281-01-01 almanya (satır 222); 1281-01-01→1681-09-30 almanya (satır 222)
  - Freiburg — data/yerlesimler_avrupa.js:456 (102 km) dönemler: 1281-01-01→1368-01-01 almanya (satır 456); 1805-12-26→1945-06-05 almanya (satır 456)
  - Ulm — data/yerlesimler_avrupa.js:454 (114 km) dönemler: 1281-01-01→1945-06-05 almanya (satır 454)

## S5-017 KISMEN OSMANLI (1672-08-27→1812-05-28, merkez 26.95,48.95)
Neden: TDV Kamaniçe: Osmanlı kenti 27 Ağustos 1672'de zaptetti, Karlofça (1699) ile tahliye edildi, sonra Polonya-Litvanya (1793'e dek). Dolayısıyla Podolya yalnız 1672-08-27 / 1699 arasında Osmanlı'dır; atlasta t=1812 Bender/Besarabya ile karışmış. 155 km boşluk Boğdan/Dinyester hattı atlas eksiği.
Düzeltme önerisi: Podolya parçasının t'si 1699-01-26 (Karlofça) olmalı; Bender-Besarabya ayrı kayıtla 1812'ye dek
Kaynak: TDV İslâm Ansiklopedisi 'Kamaniçe' https://islamansiklopedisi.org.tr/kamanice (WebFetch ile okundu, aktarma özetle)
  - Bu devlet için eşleşen yerleşim dönemi bulunamadı (devlet kimliği farklı olabilir ya da gövde türetilmiş).

## S5-019 ATLAS-HATASI sasani (0613-01-01→0629-01-01, merkez 37.16,33.54)
Neden: 615'e dek Bizans Kuzey Mezopotamya, Suriye, Filistin'den atildi; Mezopotamya Sasani cekirdegi; 619'da Suriye parcasi gercek, koridor Sasani'dir.
Düzeltme önerisi: Mezopotamya-Suriye koridoru Sasani'ye (613-628).
Kaynak: https://en.wikipedia.org/wiki/Sasanian_conquest_of_Egypt; arama ozeti Iranica
  - Şam — data/yerlesimler.js:868 (80 km) dönemler: 0613-01-01→0628-01-01 sasani (satır 868)
  - Akkâ — data/yerlesimler.js:878 (205 km) dönemler: 0614-01-01→0629-01-01 sasani (satır 878)
  - Kudüs — data/yerlesimler.js:874 (266 km) dönemler: 0614-01-01→0629-01-01 sasani (satır 874)
  - Dimyat — data/yerlesimler.js:960 (554 km) dönemler: 0619-01-01→0628-01-01 sasani (satır 960)

## S5-020 ATLAS-HATASI rusya (1598-01-01→1648-01-01, merkez 56.98,57.72)
Neden: TDV Sibir Hanlığı maddesi: 1581'de Perm'de geniş topraklara sahip Stroganov ailesi Yermak'ı Küçüm'e gönderdi; yani bölge 1598'den çok önce Rus-Stroganov elindeydi. Persée'deki Brumfield makalesinin ilk sayfası (s.317) Solikamsk ve Çerdın'i Ural ve Sibirya'nın Rus iskânında belirleyici eski yerleşiml
Düzeltme önerisi: Kama-Çusovaya-Kungur çevresine Rusya (Perm/Stroganov toprağı) yerleşimi/petek eklenmeli; Solikamsk, Çerdın, Kungur tanıkları
Kaynak: TDV SİBİR HANLIĞI https://islamansiklopedisi.org.tr/sibir-hanligi ; Brumfield, Cahiers du monde russe/Slavia (Persée) https://www.persee.fr/doc/casla_
  - Başkurt toprakları (İdil-Ural) — data/yerlesimler_sibirya2.js:89 (212 km) dönemler: 1555-01-01→1917-03-15 rusya (satır 89)
  - Solikamsk — data/yerlesimler_h2_rusya.js:212 (215 km) dönemler: 1547-01-16→1917-03-15 rusya (satır 213)
  - Sarapul — data/yerlesimler_h2_rusya.js:363 (236 km) dönemler: 1596-01-01→1917-03-15 rusya (satır 364)
  - Verhoturye — data/yerlesimler_sibirya2.js:21 (257 km) dönemler: 1598-01-01→1917-03-15 rusya (satır 21)

## S5-021 ATLAS-HATASI bati-roma (0395-01-17→0409-01-01, merkez -7.74,42.23)
Neden: Hydatius'a gore Suevler/Vandallar 409 sonbaharinda Pireneler'den Hispania'ya girdi ve 411'de Gallaecia'ya yerlesti; Hydatius Gallaecia'dan 'kendi eyaleti' diye soz eder. 401'de Gallaecia Roma eyaletiydi (Suev-oncesi); 395-409 deligi atlas eksigi.
Düzeltme önerisi: Gallaecia 395-409 icin Bati Roma sahipligi verilmeli; 411'den sonra Suev.
Kaynak: B. Marquez Castro, 'O rei suevo Requila (438-448)', Cuadernos de Estudios Gallegos 72 (138), 2025, s.567 bol.1 (Hydatius Chron.); https://estudiosgall
  - Vigo — data/yerlesimler_avrupa.js:271 (81 km) dönemler: 0395-01-17→0476-09-04 bati-roma (satır 271)
  - Braga — data/yerlesimler_avrupa.js:321 (95 km) dönemler: 0395-01-17→0409-01-01 bati-roma (satır 321)
  - A Coruña — data/yerlesimler_avrupa.js:269 (138 km) dönemler: 0395-01-17→0409-01-01 bati-roma (satır 269)
  - Porto — data/yerlesimler.js:1216 (140 km) dönemler: 0395-01-17→0476-09-04 bati-roma (satır 1216)

## S5-025 KISMEN fransa-cumhuriyet (1918-10-26→1921-10-20, merkez 36.23,36.04)
Neden: Belleten (Guclu) Kilikya'nin Ingiliz tahliyesinden sonra Fransizlarca yeniden isgal edildigini, Fransiz bayraginin Adana'da 5 Ocak 1922'de indirildigini ve tahliyenin Ankara Anlasmasi'na gore (imza 20 Ekim 1921) yapildigini yazar. Atlas t=1921-10-20 imza gunu; fiili Fransiz egemenligi 5 Ocak 1922'ye
Düzeltme önerisi: t 1921-10-20 yerine fiili tahliye (1922-01-05) dusunulmeli ya da mevcut gun 'imza gunu' diye beyan edilmeli; f=1918-10-26 ayri kaynakla (Fransiz Kilikya'ya giris gunu) teyit edilmeli.
Kaynak: Yucel Guclu, 'Turco-French Struggle for Mastery in Cilicia and the Ankara Agreement of 1921', Belleten (TTK) 8 ozeti/tam metin PDF: https://belleten.g
  - Antakya — data/yerlesimler.js:376 (19 km) dönemler: 1918-10-26→1920-07-24 fransa-cumhuriyet (satır 377)
  - İskenderun — data/yerlesimler_ek27.js:89 (61 km) dönemler: 1918-10-30→1920-07-24 fransa-cumhuriyet (satır 90)
  - Payas — data/yerlesimler_ek28.js:49 (79 km) dönemler: 1918-10-30→1921-10-20 fransa-cumhuriyet (satır 49)
  - Dörtyol — data/yerlesimler_ek28.js:61 (89 km) dönemler: 1918-10-30→1921-10-20 fransa-cumhuriyet (satır 61)

## S5-028 KISMEN akkoyunlu (1469-01-01→1503-01-01, merkez 55.98,27.95)
Neden: Delik Akkoyunlu ic bolgesi degil, Hurmuz meliklerinin (Hurmuz adasi + Minab/Mugistan kiyi seridi) alanidir. Ustundogru makale: Hurmuz melikleri Timurlu (Sahruh) donemi sonrasi Fars'i Akkoyunlular alinca Uzun Hasan'a yillik haraclarini odemeye devam etti; yani Hurmuz sahipsiz degil, Akkoyunlu'ya hara
Düzeltme önerisi: 1469-1503 icin delige Hurmuz Meliklig (haracgüzar/vasal beyanli) sahipli yerlesim eklenmeli ya da Akkoyunlu ustu-egemenlik beyanli komsu petege baglanmali; 1478 sonrasi (Uzun Hasan olumu) haraç durumu bu kaynakta yok, ayri teyit gerek.
Kaynak: Ustundag, Mehlika (2025), 'Ilhanlilardan Timurlular Donemine Kadar Hurmuz Meliklig', Avrasya Uluslararasi Arastirmalar Dergisi 13/46, s.328-350 (s.342
  - Mînâb — data/yerlesimler.js:2169 (141 km) dönemler: 1469-01-01→1503-01-01 akkoyunlu (satır 2169)
  - Lâr — data/yerlesimler.js:2170 (166 km) dönemler: 1469-01-01→1503-01-01 akkoyunlu (satır 2170)
  - Dârâb — data/yerlesimler.js:2173 (166 km) dönemler: 1469-01-01→1503-01-01 akkoyunlu (satır 2173)
  - Sircân — data/yerlesimler.js:2182 (170 km) dönemler: 1469-01-01→1503-01-01 akkoyunlu (satır 2182)

## S5-029 KISMEN OSMANLI (1827-06-05→1833-03-31, merkez 23.87,38.02)
Neden: TDV Atina: şehir 1833'te Yunanlılara bırakıldı; parça bitişi (1833-03-31) uyumlu. Kayıtta koridor sahipleri OSMANLI (6 yerleşim), yani Beotya-Fokis hattı Osmanlı; koridor sahipsiz bırakılması atlas eksiği. Başlangıç (1827-06) TDV'den doğrulanmadı (TDV 1821 kurtarma diyor).
Düzeltme önerisi: Attika ile Osmanlı kuzeyi arasındaki Beotya/Fokis koridoruna 1827-33 Osmanlı yerleşim/dönemi eklenmeli.
Kaynak: TDV, ATİNA, https://islamansiklopedisi.org.tr/atina
  - Bu devlet için eşleşen yerleşim dönemi bulunamadı (devlet kimliği farklı olabilir ya da gövde türetilmiş).

## S6-001 ATLAS-HATASI babur-imparatorlugu (1722-01-01→1724-10-11, merkez 74.02,30.79)
Neden: 1722'de Malva Mughal eyaletiydi: Girdhar Bahadur Nagar 9 Eylul 1722'de Delhi tarafindan Malva valisine atandi (Irvine/Sarkar); Nizamulmulk 1719-1722 Malva valisiydi. Koridor sahipsiz degil, nominal Mughal.
Düzeltme önerisi: 1722-1724 icin Malva-Racputana koridoruna Mughal (nominal, Racput ozerk) sahipligi eklenmeli.
Kaynak: W. Irvine, Later Mughals 1719-1739, ed. J. Sarkar, Calcutta 1922 (Girdhar Bahadur Nagar'in Malva'ya nakli, 9 Eylul 1722; Nizamulmulk Malva 1719-22); h
  - Lahor — data/yerlesimler_asya.js:448 (90 km) dönemler: 1555-07-23→1752-04-01 babur-imparatorlugu (satır 449)
  - Amritsar — data/yerlesimler_asya.js:468 (124 km) dönemler: 1577-01-01→1752-04-01 babur-imparatorlugu (satır 470)
  - Câlandhar (Jalandhar) — data/yerlesimler_asya.js:486 (160 km) dönemler: 1555-07-23→1752-04-01 babur-imparatorlugu (satır 493)
  - Ludhiyana — data/yerlesimler_asya.js:498 (176 km) dönemler: 1555-07-23→1752-04-01 babur-imparatorlugu (satır 503)

## S6-007 ATLAS-HATASI qing-hanedani (1644-10-01→1912-02-12, merkez 103.00,36.42)
Neden: Chia Ning'e göre Qinghai'da Qing 1725'ten beri Moğol sancakları ve Büyük Bakan Mukim makamıyla yönetir; Xining Prefecture (Xiningfu) Çinli ve Müslümanları sivil memurlarla yönetir, Hans/Müslümanlar için il-ilçe sistemi uygulanır. 1729-01-01'de Xining çevresi ve Gansu koridoru Qing idaresindeydi, sah
Düzeltme önerisi: Xining-Gansu koridoruna Qing yerleşimi/dönemi eklenmeli (Xiningfu, Qinghai amban makamı 1724-25).
Kaynak: Chia Ning, MPI WP 139, 2012, s.12-13 (Qinghai bölümü), https://www.eth.mpg.de/pubs/wps/pdf/mpi-eth-working-paper-0139
  - Lanzhou — data/yerlesimler_asya.js:2273 (85 km) dönemler: 1644-10-01→1912-02-12 qing-hanedani (satır 2279)
  - Xining — data/yerlesimler_asya.js:2324 (111 km) dönemler: 1724-01-01→1912-02-12 qing-hanedani (satır 2335)
  - Zhangye (Ganzhou) — data/yerlesimler_asya.js:2283 (358 km) dönemler: 1644-10-01→1912-02-12 qing-hanedani (satır 2297)
  - Yinchuan (Ningxia) — data/yerlesimler_asya.js:2341 (366 km) dönemler: 1644-10-01→1912-02-12 qing-hanedani (satır 2344)

## S6-015 ATLAS-HATASI cin-cumhuriyeti (1944-11-12→1949-10-01, merkez 80.23,44.02)
Neden: Korkut Ata Turkiyat Dergisi 2024 makalesi Gulca'da 12 Kasim 1944'te ayri bir devletin kuruldugunu yazar (Sheng Shicai'nin gorevden alinmasindan sonra Gulca merkezli yeni devlet); parca Cin Cumhuriyeti degil Dogu Turkistan Cumhuriyeti'ne aittir. Ili-Tarbagatay-Altay kapsami ve Urumci'nin KMT'de kalma
Düzeltme önerisi: Ili/Tarbagatay parcasi 1944-11-12'den itibaren Dogu Turkistan Cumhuriyeti (ayri devlet) olarak boyanmali, Cin Cumhuriyeti etiketi kalkmali; bitis tarihi (1946 Koalisyon Hukumeti / 1949) ayrica kaynaklanmali.
Kaynak: Korkut Ata Turkiyat Dergisi 14 (2024) s.904-924, DOI 10.51531/korkutataturkiyat.1422522 (https://dergipark.org.tr/en/download/article-file/3671317); T
  - Almalık (Almalığ) — data/yerlesimler_ortaasya3.js:214 (50 km) dönemler: 1912-02-12→1949-10-01 cin-cumhuriyeti (satır 223)
  - Aksu (Tarım) — data/yerlesimler_ortaasya3.js:237 (317 km) dönemler: 1912-02-12→1949-10-01 cin-cumhuriyeti (satır 246)
  - Uçturfan (Uç Turfan) — data/yerlesimler_ortaasya3.js:253 (327 km) dönemler: 1912-02-12→1949-10-01 cin-cumhuriyeti (satır 262)
  - Kuça (Kuqa) — data/yerlesimler_asya.js:2941 (339 km) dönemler: 1912-02-12→1949-10-01 cin-cumhuriyeti (satır 2942)

## S6-017 ATLAS-HATASI fransa (1229-01-01→1281-01-01, merkez 2.13,43.44)
Neden: Parca (merkez Carcassonne) gercek: 1229 Paris Antlasmasi ile Nimes-Beaucaire ve Beziers-Carcassonne seneschalliklari kraliyet domainine katildi (Larousse). Koridor sahipsiz degil: Ripart (MEFRM 2011) Alphonse de Poitiers'nin 1241'de Poitou, Saintonge ve Auvergne'i apanaj aldigini, 1249'da Toulouse k
Düzeltme önerisi: 1271 sorgu gununde Poitou/Saintonge/Auvergne/Quercy/Agenais/Toulousain koridoru Fransa (Capet apanaji, Alphonse de Poitiers) olarak boyanmali; Toulouse kontlugunun 1249-1271 Alphonse donemi Fransa'ya baglanmali.
Kaynak: Ripart, L., Melanges de l'Ecole francaise de Rome - Moyen Age 2011 (https://journals.openedition.org/mefrm/633); Larousse, Louis IX maddesi (https://w
  - Carcassonne — data/yerlesimler_ms1_1281_yeni.js:51 (32 km) dönemler: 1240-10-01→1792-09-22 fransa (satır 53)
  - Toulouse — data/yerlesimler_avrupa.js:204 (59 km) dönemler: 1271-01-01→1281-01-01 fransa (satır 204)
  - Béziers — data/yerlesimler_ms1_1281_yeni.js:44 (88 km) dönemler: 1229-01-01→1792-09-22 fransa (satır 46)
  - Poitiers — data/yerlesimler_avrupa.js:200 (377 km) dönemler: 1204-01-01→1270-01-01 fransa (satır 200); 1270-01-01→1281-01-01 fransa (satır 200)

## S6-023 ATLAS-HATASI OSMANLI (1832-06-15→1841-02-25, merkez 36.30,35.20)
Neden: TDV Kavalalı Mehmed Ali: Mısır orduları 1831-32'de Suriye'yi aldı; Londra Antlaşması (15 Temmuz 1840) sonrası Akka 4 Kasım 1840'ta düştü, boşaltma 27 Kasım 1840 anlaşmasıyla; nihai ferman 24 Mayıs 1841. 1832-06-15 başlangıçlı Osmanlı parçası Mısır egemenliğindeyken yanlış; gün 1840-11-27 anca boşalt
Düzeltme önerisi: Parça başlangıcı 1832 değil ~1840-11/1841 olmalı; 1832-1840 Suriye Mısır'a ait gösterilmeli.
Kaynak: TDV, KAVALALI MEHMED ALİ PAŞA, https://islamansiklopedisi.org.tr/kavalali-mehmed-ali-pasa; TDV, LÜBNAN, https://islamansiklopedisi.org.tr/lubnan
  - Bu devlet için eşleşen yerleşim dönemi bulunamadı (devlet kimliği farklı olabilir ya da gövde türetilmiş).

## S6-025 KISMEN fransa-cumhuriyet (1919-01-01→1919-04-01, merkez 30.55,46.70)
Neden: Fieschi (Cahiers slaves 14, 2016, s.161) 'Odessa pratikte mi-Aralik 1918'den Mart 1919 sonuna kadar Fransiz idaresindeydi' diyor; 1.800 kisilik Dogu Ordusu birligi Odessa'ya cikti, ayrica Nikolayev, Herson ve Kirim'a birlikler indi. Atlas f=1919-01-01 yaklasik 2 hafta gec, t=1919-04-01 donemin sonuy
Düzeltme önerisi: Parca f 1918-12-18 civarina (mid-December) cekilmeli; kesin gun ayri kaynakla teyit edilmeli (Fieschi yalniz 'mi-Aralik' diyor); t ~Nisan basi korunabilir.
Kaynak: Fieschi, P., 'L'intervention francaise a Odessa (decembre 1918-mars 1919) vue a travers l'action du Consul de France, Emile Henno', Cahiers slaves 14 
  - Hacıbey (Odessa) — data/yerlesimler.js:1153 (28 km) dönemler: 1919-01-01→1919-04-01 fransa-cumhuriyet (satır 1154)
  - Tarsus — data/yerlesimler.js:374 (1146 km) dönemler: 1918-12-17→1921-12-27 fransa-cumhuriyet (satır 374)
  - Adana — data/yerlesimler.js:372 (1149 km) dönemler: 1918-12-24→1922-01-05 fransa-cumhuriyet (satır 372)
  - Mersin — data/yerlesimler_ek27.js:51 (1152 km) dönemler: 1918-10-30→1921-10-20 fransa-cumhuriyet (satır 77)

## S6-027 ATLAS-HATASI OSMANLI (1521-01-01→1850-01-01, merkez 36.37,34.07)
Neden: Lübnan 1516'dan beri Osmanlı yönetiminde; Maan ve Şihab emirleri Osmanlı tâbiliğinde yönetti, 1832-40 Mısır idaresi, 1861'de mutasarrıflık. Bölge hiçbir zaman sahipsiz değildi; delik atlas eksiğidir (1832-40 aralığında Mısır).
Düzeltme önerisi: 1521-1850 için Bekaa/Baalbek Osmanlı (1832-40 Mısır) olarak doldurulmalı.
Kaynak: TDV, LÜBNAN, https://islamansiklopedisi.org.tr/lubnan
  - Bu devlet için eşleşen yerleşim dönemi bulunamadı (devlet kimliği farklı olabilir ya da gövde türetilmiş).

## S6-028 KISMEN karakoyunlu (1452-01-01→1469-01-01, merkez 55.98,27.95)
Neden: TDV: Cihan Sah Kirman'i 1452-53'te aldi, 1457 anlasmasiyla Fars/Kirman tanindi, 1467'de oldu; Fars 1469'da Yusuf Mirza'dan alindi. 1467-10'da Kirman Karakoyunlu varisi elinde; delik tam bos degil.
Düzeltme önerisi: Kirman/Hurmuz yoresi 1452-1469 Karakoyunlu (veya Hasan Ali) sahipli olmali
Kaynak: TDV, Karakoyunlular, https://islamansiklopedisi.org.tr/karakoyunlular
  - Mînâb — data/yerlesimler.js:2169 (141 km) dönemler: 1452-01-01→1469-01-01 karakoyunlu (satır 2169)
  - Lâr — data/yerlesimler.js:2170 (166 km) dönemler: 1452-01-01→1469-01-01 karakoyunlu (satır 2170)
  - Dârâb — data/yerlesimler.js:2173 (166 km) dönemler: 1452-01-01→1469-01-01 karakoyunlu (satır 2173)
  - Sircân — data/yerlesimler.js:2182 (170 km) dönemler: 1452-01-01→1469-01-01 karakoyunlu (satır 2182)

## S6-031 KISMEN OSMANLI (1708-04-04→1831-01-04, merkez -0.80,35.67)
Neden: TDV Vehrân: Oran 1708'de Bûşelağam tarafından alındı, 1732'de İspanya geri aldı, 12 Eylül 1792'de Kuloğlu Mehmed geri aldı, 1831 Ocak'ta Fransa. Atlas parçası 1708-1831 kesintisiz; 1732-1792 İspanyol dönemi parçada yok olmalı. 1805 günü parça gerçek.
Düzeltme önerisi: Parça 1708-1732 ve 1792-1831-01-04 olarak ikiye bölünmeli; Cezayir-Oran kara koridoru (Cezayir beyliği) Osmanlı eliydi, eksik.
Kaynak: TDV, VEHRÂN, https://islamansiklopedisi.org.tr/vehran; TDV, CEZAYİR, https://islamansiklopedisi.org.tr/cezayir
  - Bu devlet için eşleşen yerleşim dönemi bulunamadı (devlet kimliği farklı olabilir ya da gövde türetilmiş).

## S6-033 ATLAS-HATASI sovyet-rusya (1917-11-07→2000-12-31, merkez 161.31,69.11)
Neden: Arctic Yearbook 2015: Çukotka 1977'den beri Magadan Oblastı'na idarî olarak bağlıydı; 1991'de Magadan'dan özerklik ilan etti (resmî ayrılma 1992, arama özetinde). 1991-10-18'de bölge hâlâ SSCB/RSFSR içindeydi, Sovyet idaresi sürüyordu; koridor sahipsiz kalamaz. Atlasın 3 Sovyet noktası var ama korid
Düzeltme önerisi: Kolıma-Çukotka hattına Sovyet sahipli yerleşim/dönem eklenmeli; koridor Sovyet-Rusya olmalı.
Kaynak: Arctic Yearbook 2015, 'At the Margins' https://arcticyearbook.com/images/yearbook/2015/Scholarly_Papers/8.At-the-margins.pdf (PDF çeviriciyle okundu);
  - Nijnekolımsk — data/yerlesimler_sibirya2.js:49 (67 km) dönemler: 1917-11-07→1991-12-26 sovyet-rusya (satır 49)
  - Ostrovnoye (Anyuy panayırı) — data/yerlesimler_sibirya2.js:50 (159 km) dönemler: 1917-11-07→1991-12-26 sovyet-rusya (satır 50)
  - Alazeya ostrogu — data/yerlesimler_sibirya2.js:47 (282 km) dönemler: 1917-11-07→1991-12-26 sovyet-rusya (satır 47)
  - Srednekolımsk — data/yerlesimler_sibirya2.js:48 (362 km) dönemler: 1917-11-07→1991-12-26 sovyet-rusya (satır 48)

## S7-001 KISMEN fransa-cumhuriyet (1830-01-01→1960-06-26, merkez 46.63,-19.59)
Neden: 1900'de Madagaskar Fransiz somurgesiydi (TDV: 1890 koruma, 27 Ocak 1897 idare devri, bagimsizlik 26 Haziran 1960). Ancak atlas baslangici 1830 yanlis: o yillarda ada Merina kralligi/yerel guclerdir.
Düzeltme önerisi: f 1830 yerine 1890 (koruma) / 1896-97 olmali; t 1960-06-26.
Kaynak: TDV Madagaskar https://islamansiklopedisi.org.tr/madagaskar
  - Antsirabe — data/yerlesimler_afrika2.js:1908 (52 km) dönemler: 1897-02-28→1960-06-26 fransa-cumhuriyet (satır 1911)
  - Tsiroanomandidy — data/yerlesimler_afrika2.js:1873 (109 km) dönemler: 1897-02-28→1960-06-26 fransa-cumhuriyet (satır 1877)
  - Ambositra — data/yerlesimler_afrika2.js:1950 (123 km) dönemler: 1830-01-01→1960-06-26 fransa-cumhuriyet (satır 1952)
  - Ambohimanga — data/yerlesimler_afrika2.js:1864 (134 km) dönemler: 1897-02-28→1960-06-26 fransa-cumhuriyet (satır 1868)

## S7-002 ATLAS-HATASI qing-hanedani (1644-06-06→1691-05-30, merkez 101.75,41.25)
Neden: Alxa Hoşutları 1679'da Qing'e bağlı değildi: Galdan'dan kaçan Heluoli grubu Alxa'ya yerleşmiş, Qing hükümeti durumu bilmiyor, hatta Qinghai Hoşutlarının tâbii sanıyordu; Qing, Galdan'dan Alxa'yı almasını 1685'e kadar bekledi, Alxa Qing'e bağlanması 1684-1686'da ve idaresi 1697'de oldu (çift teyit yo
Düzeltme önerisi: Alxa-Ejina parçası 1679'da Qing'e boyanmamalı (en erken 1684-86, idare 1697). Ordos/Urat koridoru için sancak tarihi ayrıca bulunmalı.
Kaynak: Wuriqimuge, 'New Findings from Alxa Khoshut Mongolian Archives', ICHSSR 2023, ASSEHR 765, s.1612-1620, DOI 10.2991/978-2-38476-092-3_207, https://www.
  - Ejin (Hara-Hoto) — data/yerlesimler_ek21.js:137 (96 km) dönemler: 1636-05-15→1912-02-12 qing-hanedani (satır 138)
  - Gaşun Gobi — data/yerlesimler_ek21.js:143 (173 km) dönemler: 1636-05-15→1911-12-29 qing-hanedani (satır 144)
  - Zhangye (Ganzhou) — data/yerlesimler_asya.js:2283 (281 km) dönemler: 1644-10-01→1912-02-12 qing-hanedani (satır 2297)
  - Ciyayuguan (Jiayuguan) — data/yerlesimler_asya.js:2304 (334 km) dönemler: 1644-10-01→1912-02-12 qing-hanedani (satır 2307)

## S7-003 KISMEN OSMANLI (1832-06-16→1918-09-27, merkez 36.59,29.06)
Neden: TDV Hicaz: Tebük, Hicaz eyaleti sınırlarında sayılıyor; Hicaz 1818'den Mısır vesayetindeydi, 1840'ta doğrudan Osmanlıya döndü. Parça 1832-1840 arasında Mısır ve atlasta Osmanlı gösteriliyor; 1840 sonrası doğru. Şam-Medine hac yolu (Maan, Tebük) Osmanlı eliydi, koridor sahipsiz değil.
Düzeltme önerisi: Parça başlangıcı 1832 yerine 1840/41 olmalı; 1840 sonrası Şam-Maan-Tebük koridoruna Osmanlı eklenmeli.
Kaynak: TDV, HİCAZ, https://islamansiklopedisi.org.tr/hicaz
  - Bu devlet için eşleşen yerleşim dönemi bulunamadı (devlet kimliği farklı olabilir ya da gövde türetilmiş).

## S7-004 ATLAS-HATASI qing-hanedani (1653-01-01→1912-02-12, merkez 130.11,44.06)
Neden: Qing 1653'te Ningguta'ya Rus ilerleyişine karşı garnizon koydu; 1659'dan önce Sarhuda 'Ningguta generali' idi (1659'da oğlu Bahai ona halef oldu). 1658'de Ningguta Qing'in kuzeydoğu askerî merkezi ve alt Amur'un idari/haraç merkeziydi; Jilin (Girin Ula) ile Ningguta arası Mançu iç alanıdır, sahipsiz
Düzeltme önerisi: Ningguta ile Jilin/Kirin ve Liaodong ana gövdesi arasındaki 210 km koridora Qing egemenliği (yerleşim/dönem) eklenmeli; 1653-1659 Ningguta garnizonu atlasta kayıtlı olmalı.
Kaynak: Fuchs, NOAG 125 (1979) 'Zwei ältere chinesische Grenzinschriften im unteren Amurgebiet' (https://www.oag.uni-hamburg.de/noag-archiv/noag-125-1979/fuch
  - Ningguta — data/yerlesimler_asya.js:2782 (60 km) dönemler: 1653-01-01→1912-02-12 qing-hanedani (satır 2784)
  - Vladivostok — data/yerlesimler_ek13.js:196 (177 km) dönemler: 1653-01-01→1860-11-14 qing-hanedani (satır 198)
  - Sanxing (Yilan) — data/yerlesimler_nokta_asya_0917.js:36 (255 km) dönemler: 1714-01-01→1912-02-12 qing-hanedani (satır 40)
  - Cilin (Jilin) — data/yerlesimler_asya.js:2776 (286 km) dönemler: 1673-01-01→1912-02-12 qing-hanedani (satır 2778)

## S7-005 KISMEN rusya (1596-01-01→1598-08-20, merkez 81.47,58.30)
Neden: Brodnikov-Podalko: Surgut'tan 1597-98 baharında Alacalı Orda'ya (Selkuplar, Orta Ob) sefer planlandı/yapıldı; Narım ostroğu Alacalı Orda'nın merkezinde ANCAK 1598'den sonra ortaya çıkıyor (Surgut'tan ~20 yıllık garnizon). Ketsk ostroğu akademik makalede 1604 (bazı kaynaklarda ~1596 diye geçer, dipno
Düzeltme önerisi: Parça başlangıcı 1596'dan en erken 1598 sonrasına (Narım ostroğu, Aoyama J. 106 kaynağı kesin yıl vermiyor: 'after 1598'; 1601 şehir statüsü genel bilgi) ertelenmeli; 1596-1598 Rus parçası kaldırılmalı ya da yaklaşıklık beyanı yazılmalı.
Kaynak: Brodnikov A.A.-Podalko P.E., Russia and Siberia: The Beginning of the Penetration of Russian People into Siberia..., Aoyama J. of Int. Politics, Econo
  - Narım — data/yerlesimler_sibirya2.js:28 (10 km) dönemler: 1596-01-01→1917-03-15 rusya (satır 28)
  - Tara — data/yerlesimler_ek18.js:112 (450 km) dönemler: 1594-01-01→1917-03-15 rusya (satır 114)
  - Surgut — data/yerlesimler_ek9.js:67 (559 km) dönemler: 1592-01-01→1917-03-15 rusya (satır 69)
  - Pelım ostrogu — data/yerlesimler_sibirya2.js:27 (1066 km) dönemler: 1593-01-01→1917-03-15 rusya (satır 27)

## S7-006 KISMEN OSMANLI (1413-07-05→1415-03-01, merkez 34.95,40.21)
Neden: I. Mehmed 1402'den beri Amasya-Tokat bölgesini elinde tutuyor, 1409'dan itibaren Ankara-Bursa da onda; 1413 sonrası Rumeli, Bursa, Ankara, Amasya Osmanlı. Koridorun bir kısmı Candaroğulları (İsfendiyar 1417'de tâbi) olabilir ama Ankara-Bursa hattı Osmanlı; sahipsiz değil.
Düzeltme önerisi: Bursa-Ankara-Amasya hattına 1413-15 Osmanlı yerleşim/dönemi eklenmeli; Çankırı/Bolu/Kastamonu kesimi Candar olarak ayrı işlenmeli.
Kaynak: TDV, MEHMED I (İnalcık), https://islamansiklopedisi.org.tr/mehmed-i; TDV, FETRET DEVRİ, https://islamansiklopedisi.org.tr/fetret-devri
  - Bu devlet için eşleşen yerleşim dönemi bulunamadı (devlet kimliği farklı olabilir ya da gövde türetilmiş).

## S7-007 KISMEN rusya (1555-01-01→1574-01-01, merkez 57.99,52.09)
Neden: TDV Ufa: Kazan (1552) ve Astrahan (1556) alındıktan sonra Başkurtların da içinde olduğu İdil-Ural bölgesi Rus egemenliğine girdi ve vergiye bağlandı; Başkurtlar vergiyi Kazan'a götürüyordu, Ufa kalesi 1574'te kuruldu. Yani parça gerçek, Kazan'dan Başkurdistan'a uzanan koridor Rus kontrolünde (atlas 
Düzeltme önerisi: Kazan-Kama-Başkurdistan arasına Rusya'ya ait yerleşim/petek eklenmeli (koridor sahipsiz kalmamalı); başlangıç tarihi (1555 mi 1557 mi) için akademik kaynak bulunmadan değişiklik yapılmamalı
Kaynak: TDV İslâm Ansiklopedisi, UFA maddesi https://islamansiklopedisi.org.tr/ufa (okundu); TDV arama q=Başkurtlar -> TOGAN, TÜRK, UFA (yalnız liste); 1557 i
  - Güney Başkurt bozkırı — data/yerlesimler_sibirya2.js:90 (10 km) dönemler: 1555-01-01→1917-03-15 rusya (satır 90)
  - Ural eteği — data/yerlesimler.js:1498 (431 km) dönemler: 1556-01-01→1917-03-15 rusya (satır 1498)
  - Başkurt toprakları (İdil-Ural) — data/yerlesimler_sibirya2.js:89 (436 km) dönemler: 1555-01-01→1917-03-15 rusya (satır 89)
  - Samara — data/yerlesimler_ek22.js:125 (543 km) dönemler: 1556-01-01→1917-03-15 rusya (satır 126)

## S7-009 KISMEN portekiz (1500-01-01→1698-12-13, merkez 39.81,-2.62)
Neden: TDV Mombasa maddesine gore Francisco d'Almeida donanmasi Mombasa'yi 1505'te aldi (atlas f=1500-01-01 yil yer tutucusu, TDV'ye gore 5 yil erken; 1498-1500 Gama/Cabral ugrak temaslari kalici hakimiyet degildir). Portekizliler 1592-1596'da Isa Kalesi'ni (Fort Jesus) yapti; 1632'de Mombasa Goa'ya baglan
Düzeltme önerisi: f 1505-01-01 olmali (Almeida'nin Mombasa'yi almasi, TDV); t icin ikinci akademik teyit (Kirkman/Gilbert, Fort Jesus, Clarendon 1974) gerek; Portugal'in 1631-32 Mombasa kaybi ve 1698 oncesi 1660-70 Umanli saldirilari ayri kontrol; km2 nominal beyan.
Kaynak: TDV Mombasa (islamansiklopedisi.org.tr/mombasa) - 1505 Almeida, 1592-1596 Fort Jesus, 1632 Goa'ya baglanma; ancientwarhistory.com (popüler, okundu say
  - Malindi — data/yerlesimler_emilme.js:28 (75 km) dönemler: 1500-01-01→1698-12-13 portekiz (satır 29)
  - Lamu — data/yerlesimler_emilme.js:39 (129 km) dönemler: 1600-01-01→1698-12-13 portekiz (satır 40)
  - Pate — data/yerlesimler_emilme.js:37 (149 km) dönemler: 1600-01-01→1698-12-13 portekiz (satır 38)
  - Mombasa — data/yerlesimler_emilme.js:26 (158 km) dönemler: 1593-01-01→1698-12-13 portekiz (satır 27)

## S7-012 ATLAS-HATASI fransa-cumhuriyet (1814-05-20→1814-05-24, merkez 11.46,43.15)
Neden: Boutier (akademik bildiri, MSHA Aquitaine 1995): 1814'te Elisa kaçarken Napoli Kralı Murat Toskana'yı işgal etti, birlikleri 23 Şubat 1814'te Floransa'daydı; 1 Mayıs 1814'te Giuseppe Rospigliosi Büyük Dük III. Ferdinand adına eski büyükdükalığın topraklarını devraldı. Dolayısıyla 20-24 Mayıs 1814'te
Düzeltme önerisi: Fransa Cumhuriyeti/İmparatorluğu'nun Toskana (Arno/Ombrone/Méditerranée departmanları) dönemi 1814-02 (Murat'ın Floransa'ya girişi 23 Şubat) veya Elisa'nın kaçışı tarihinde bitmeli; 1814-05-20/24 parçası silinmeli. Tam gün kaynakta yok (kaçış/boşaltma günü ayrıca kaynaklanmalı).
Kaynak: Boutier J., 'Ralliements illusoires? Les noblesses romaines et florentines face à l'annexion napoléonienne', Les ralliements (MSHA, colloque 9-11 févr
  - Siena — data/yerlesimler_avrupa.js:517 (21 km) dönemler: 1807-12-10→1814-09-01 fransa-cumhuriyet (satır 517)
  - Floransa — data/yerlesimler.js:1236 (71 km) dönemler: 1807-12-10→1814-09-01 fransa-cumhuriyet (satır 1236)
  - Perugia — data/yerlesimler_avrupa.js:515 (76 km) dönemler: 1809-05-17→1814-05-24 fransa-cumhuriyet (satır 515)
  - Piombino — data/yerlesimler_avrupa.js:661 (80 km) dönemler: 1804-01-01→1815-06-09 fransa-cumhuriyet (satır 664)

## S7-013 KISMEN OSMANLI (1516-08-24→1522-01-01, merkez 36.72,38.46)
Neden: Dulkadir beyliği 1515'te Alâüddevle'nin ölümüyle Osmanlı gölgesinde Şehsuvaroğlu Ali Bey'e verildi (vasal), 1522'de Ali Bey öldürülünce toprak Osmanlı eyaleti oldu. Delik tarih aralığı gerçek bir ayrı beylik ama vasal; sahipsiz boşluk değil.
Düzeltme önerisi: 1516-1522 arası bölge Dulkadir (vasal) ya da Osmanlı olarak boyanmalı, boşluk bırakılmamalı.
Kaynak: TDV, DULKADIROĞULLARI, https://islamansiklopedisi.org.tr/dulkadirogullari
  - Bu devlet için eşleşen yerleşim dönemi bulunamadı (devlet kimliği farklı olabilir ya da gövde türetilmiş).

## S7-014 ATLAS-HATASI portekiz (1505-01-01→1698-12-13, merkez 38.75,-8.82)
Neden: TDV Kilve: d'Almeida 1505'te adaya çıktı, 1513'te Portekizliler adayı harabeye çevirdi; kale 1512 civarı terk edildi (genel bilgi). Kilwa 1698'e kadar kesintisiz Portekiz elinde değildi; 1698 Umman'ın Mombasa/kıyı fethidir. Kesintisiz 1505-1698 ve 31289 km2 nominal bir iddiadır. sorgu günü 1602'de K
Düzeltme önerisi: t ~1512-1513'e çekilmeli (ya da 1698'e kadar yalnız üstünlük/haraç nominal beyanıyla); km2 kale çevresine daraltılmalı; 1724 kısa işgal ayrı dönem olabilir.
Kaynak: TDV Kilve https://islamansiklopedisi.org.tr/kilve
  - Kilwa Kisiwani (Kilve) — data/yerlesimler_emilme.js:22 (83 km) dönemler: 1505-01-01→1698-12-13 portekiz (satır 23)
  - Kilindoni (Mafia Adası) — data/yerlesimler_hint_adalar.js:36 (142 km) dönemler: 1505-01-01→1698-12-13 portekiz (satır 38)
  - Zanzibar (Zengibar) — data/yerlesimler_emilme.js:24 (299 km) dönemler: 1503-01-01→1698-12-13 portekiz (satır 25)
  - Mombasa — data/yerlesimler_emilme.js:26 (542 km) dönemler: 1593-01-01→1698-12-13 portekiz (satır 27)

## S7-020 KISMEN portekiz (1518-09-01→1656-05-12, merkez 80.46,6.49)
Neden: EVE (UNL): Lopo Soares 1518'de Colombo'da ilk kaleyi yaptı, kale 1524'te söküldü, garnizon 1551'de yerleşti, 1554'te surlandı, 1656'da VOC'a düştü. Yani 1524-1551 arası Portekiz Kolombo'da yoktu; atlas kesintisiz gösteriyor. TDV Portekiz: Seylan 1517 (kaynak farkı). t=1656-05 Britannica ozeti ile uy
Düzeltme önerisi: 1524-1551 kesintisi için dönem bölünmeli ya da beyan yazılmalı; f gün (1518-09-01) teyitsiz; km2 beyanlı nominal.
Kaynak: EVE https://eve.fcsh.unl.pt/index.php/en/places/city-colombo ; TDV Portekiz https://islamansiklopedisi.org.tr/portekiz
  - Kolombo — data/yerlesimler_asya.js:1682 (82 km) dönemler: 1518-09-01→1656-05-12 portekiz (satır 1684)
  - Yafna (Jaffna) — data/yerlesimler_asya.js:1695 (355 km) dönemler: 1619-02-01→1658-06-21 portekiz (satır 1697)
  - Nagapatnam — data/yerlesimler_asya.js:1509 (480 km) dönemler: 1554-01-01→1658-01-01 portekiz (satır 1514)
  - Kolam (Quilon) — data/yerlesimler_asya.js:1632 (501 km) dönemler: 1502-01-01→1661-12-08 portekiz (satır 1634)

## S7-025 KISMEN ingiltere (1884-01-01→1884-07-18, merkez 43.39,10.97)
Neden: TDV Berberâ: 1875'te Mısır Berbera'yı işgal etti; İngiltere Mahdî olaylarından yararlanıp 1884'te Zeyla ve Berbera'yı aldı, yerel kabilelerle anlaşma yaptı; himaye (British Somaliland) 1887. Yani 1884 başlangıcı yıl olarak doğru, 1884-01-01 günü ve parçanın iç bölgeye (10.97N) uzanması teyitsiz; him
Düzeltme önerisi: Gün yalnız yıl teyitli: başlangıç 1884 yıl hassasiyeti ya da 1887 himaye; TDV Berbera/Zeyla çelişkisi ic_not'a yazılmalı. Gün için DergiPark/İSAM ikinci kaynak bulunamadı.
Kaynak: TDV İslâm Ansiklopedisi 'Berberâ' https://islamansiklopedisi.org.tr/berbera ; TDV 'Zeyla' https://islamansiklopedisi.org.tr/zeyla ; ikinci akademik ka
  - Zeyla — data/yerlesimler.js:1151 (43 km) dönemler: 1884-01-01→1960-06-26 ingiltere (satır 1152)
  - Aden — data/yerlesimler.js:925 (268 km) dönemler: 1839-01-19→1967-11-30 ingiltere (satır 925)
  - Sevâkin — data/yerlesimler.js:1003 (1114 km) dönemler: 1884-02-09→1899-01-19 ingiltere (satır 1003)
  - Ebû Ramâd (Şalâtîn) — data/yerlesimler_afrika.js:319 (1586 km) dönemler: 1882-09-13→1914-12-18 ingiltere (satır 319)

## S7-028 ATLAS-HATASI safevi (1503-01-01→1622-04-23, merkez 55.98,27.95)
Neden: Naki (Vakanüvis 2022): Şah Abbas Keşm adasını 1608'den beri elinde tutuyor, Comorão (Bender Abbas) 1614'te alındı, İmam Kulu Han 1621'de Minab'da; yani 1611'de Hürmüz Boğazı kıyısının hemen gerisindeki iç bölge Safevî Fars-Lâr idaresindedir. Portekiz/Hürmüz yalnız ada ve kıyı kalesiydi. Deliğin anak
Düzeltme önerisi: Delik Safevî'ye boyanmalı (Lâr/Fars hattı); Hürmüz adası ve kıyı noktası Portekiz-Hürmüz kaydında 1622'ye kadar kalabilir.
Kaynak: Emrah Naki, 'Basra Körfezi'nde Portekiz Hâkimiyetinin Sonu: Safevî-İngiliz İttifakı', Vakanüvis 7/2 (2022), 924-950, https://dergipark.org.tr/tr/downl
  - Hürmüz Adası — data/yerlesimler.js:1896 (127 km) dönemler: 1510-12-02→1515-04-01 safevi (satır 1902)
  - Kişm (Qeshm) — data/yerlesimler.js:1903 (130 km) dönemler: 1510-12-02→1515-04-01 safevi (satır 1906)
  - Mînâb — data/yerlesimler.js:2169 (141 km) dönemler: 1503-01-01→1736-03-08 safevi (satır 2169)
  - Lâr — data/yerlesimler.js:2170 (166 km) dönemler: 1503-01-01→1736-03-08 safevi (satır 2170)

## S7-030 KISMEN OSMANLI (1370-01-01→1372-06-01, merkez 26.31,42.83)
Neden: TDV İslimye maddesi şehrin Osmanlıya geçişini 1370 veya kısa sonrası verir; parça (1370-72) tarihe uygun. Ancak Tekirdağ/Gelibolu ile Sliven arası (Edirne dahil) Osmanlı eliydi, koridor sahipsiz değil.
Düzeltme önerisi: Gelibolu-Edirne-Yambol-Sliven koridoruna 1370-72 için Osmanlı yerleşim/dönemi eklenmeli (koridor sahipleri zaten OSMANLI).
Kaynak: TDV İslâm Ansiklopedisi, İSLİMYE, https://islamansiklopedisi.org.tr/islimye
  - Bu devlet için eşleşen yerleşim dönemi bulunamadı (devlet kimliği farklı olabilir ya da gövde türetilmiş).

## S8-003 KISMEN fransa-cumhuriyet (1906-01-01→1960-08-03, merkez 12.36,18.45)
Neden: Tilho'nun Geographical Journal 1920 makalesi (metne cevrildi) Faya, Fada, Ounianga postalarinin Fransiz elinde ve Borkou-Ennedi'nin 1915-1916 boyunca (Eylul-Kasim 1916 dahil) Fransiz garnizonlu oldugunu soyluyor; 1916'da Borku'dan geri cekilme iddiasi bu kaynakta yok. Sciences Po (Tchad 1900-1960 be
Düzeltme önerisi: Parca f 1906-01-01 yerine 1913-11-27 (Ain Galakka) civarina cekilmeli (ic_not: 1907 Nisan gecici isgal, cekilme); 1918 gunu icin Borku ile ana govde arasi koridor Fransa Cumhuriyeti olmali (Wadai/Kanem 1909-1911 Fransiz); 1916 cekilme iddiasi desteklenmedi.
Kaynak: Tilho, J., 'The Exploration of Tibesti, Erdi, Borkou, and Ennedi in 1912-1917 (Continued)', The Geographical Journal 56/3 (Eylul 1920), s.161-183 (zen
  - Bilma — data/yerlesimler_ok107.js:282 (65 km) dönemler: 1902-01-01→1960-08-03 fransa-cumhuriyet (satır 289)
  - Fachi — data/yerlesimler_afrika2.js:152 (92 km) dönemler: 1906-01-01→1960-08-03 fransa-cumhuriyet (satır 155)
  - Nguigmi — data/yerlesimler_afrika2.js:308 (474 km) dönemler: 1913-01-01→1960-08-03 fransa-cumhuriyet (satır 310)
  - Zûâr — data/yerlesimler_afrika2.js:113 (490 km) dönemler: 1914-01-01→1960-08-11 fransa-cumhuriyet (satır 115)

## S8-004 KISMEN ispanya (1752-03-19→1810-05-25, merkez -58.63,-36.15)
Neden: Nacuzzi (2014): Buenos Aires siniri 17.-18. yy'da Salado nehrinde kuruldu ve fortin hatti Salado'yu ancak 19. yy'in ilk on yillarinda asti; Salado'nun guneyi yerli (pampa) bandi. Buenos Aires-Chascomus-Salado hatti Ispanyol, dolayisiyla 39 km'lik koridor sahipsiz birakilmamali; ama 114 bin km2'lik p
Düzeltme önerisi: Koridora Ispanyol yerlesim eklenmeli; parcanin Salado guneyi yerli/beyanli sinir olarak ayrilmali
Kaynak: Nacuzzi, L.R. (2014) Los caciques amigos y los espacios de la frontera sur de Buenos Aires en el siglo XVIII, Revista TEFROS 12(2):103-139 (https://ww
  - Buenos Aires — data/yerlesimler_0ee15e.js:76 (173 km) dönemler: 1580-01-01→1810-05-25 ispanya (satır 77)
  - Colonia del Sacramento — data/yerlesimler_amerika.js:1211 (200 km) dönemler: 1762-01-01→1763-02-10 ispanya (satır 1215); 1777-06-04→1814-06-20 ispanya (satır 1217)
  - Montevideo — data/yerlesimler_amerika.js:1230 (263 km) dönemler: 1726-12-24→1814-06-20 ispanya (satır 1231)
  - Minas (Villa de la Concepción de las Minas) — data/yerlesimler_nokta_amerika_0917.js:140 (366 km) dönemler: 1783-01-01→1814-06-20 ispanya (satır 141)

## S8-005 KISMEN rusya (1592-01-01→1598-08-20, merkez 73.40,61.40)
Neden: Cyberleninka'daki hakemli makale Sürgüt'ün 1594'te kurulduğunu ve Kazakların oradan Ob ve kollarındaki Ostyak (Hanty) gruplarından yasak topladığını söylüyor; TDV Küçüm Han Tobolsk/Tümen'in 1586'da kurulduğunu söylüyor. Yani parçanın başlangıcı 1592 ise Sürgüt'ten ÖNCE (1594'e çekilmeli); Tobolsk-Sü
Düzeltme önerisi: Parça başlangıcı 1594'e (Sürgüt) çekilmeli; Tobolsk-Sürgüt arasına Rusya yerleşimi/petek eklenmeli (ya da koridor Hanty-Mansi yasak bölgesi olarak beyanlı yaklaşıklık)
Kaynak: cyberleninka.ru 'Ethnic history of indigenous peoples of the Yeniseysky uyezd in the 17th century' https://cyberleninka.ru/article/n/ethnic-history-of
  - Surgut — data/yerlesimler_ek9.js:67 (16 km) dönemler: 1592-01-01→1917-03-15 rusya (satır 69)
  - Tara — data/yerlesimler_ek18.js:112 (503 km) dönemler: 1594-01-01→1917-03-15 rusya (satır 114)
  - Berezov — data/yerlesimler_ek9.js:63 (512 km) dönemler: 1592-01-01→1917-03-15 rusya (satır 65)
  - Narım — data/yerlesimler_sibirya2.js:28 (568 km) dönemler: 1596-01-01→1917-03-15 rusya (satır 28)

## S8-010 KISMEN rusya (1651-01-01→1689-09-06, merkez 124.34,53.66)
Neden: Aoyama J. 117: Albazin kalesi Eylül 1665'te Çernigovski'nin isyancıları tarafından, Dauryalı Albaza'nın 1650'de (Habarov yaklaşırken) terk ettiği şehrin yerinde inşa edildi; arada Nerçinsk 1658'de kuruldu (Paşkov). Albazin 1689'da Nerçinsk Antlaşması'yla (görüşmeler 12 Ağustos 1689) Mançulara bırakı
Düzeltme önerisi: Parça başlangıcı 1651 yerine 1665'e (kalıcı Albazin) çekilmeli ya da 1651-65 'geçici Habarov hâkimiyeti' beyanı eklenmeli; Nerçinsk-Albazin koridoru 1658 sonrası Rusya'ya boyanmalı; bitiş 1689 antlaşma gününe (Gregoryen 7 Eylül) bağlı kalır.
Kaynak: Aoyama J. 117 (Mayıs 2026) s.1-3, dipnot 12 (https://www.sipec.aoyama.ac.jp/uploads/03/928dee42a80e64215ec3e3a37837536254974faf.pdf)
  - Albazin — data/yerlesimler_ek9.js:123 (36 km) dönemler: 1651-01-01→1689-09-06 rusya (satır 125)
  - Blagoveşçensk — data/yerlesimler_ek13.js:178 (435 km) dönemler: 1651-01-01→1689-09-06 rusya (satır 180)
  - Sretensk — data/yerlesimler_sibirya2.js:74 (471 km) dönemler: 1689-01-01→1917-03-15 rusya (satır 74)
  - Nerçinsk — data/yerlesimler_ek9.js:109 (556 km) dönemler: 1653-01-01→1917-03-15 rusya (satır 111)

## S8-012 ATLAS-HATASI ispanya (1596-08-18→1826-01-14, merkez -73.07,-40.66)
Neden: 1598-1604 ayaklanmasindan sonra Biobio guneyi Ispanyol egemenliginden cikti; Valdivia plazasi 1645'te yeniden kuruldu ama Valdivia (ve Rio Bueno) ile Chiloe'nin kara karsisi Carelmapu arasindaki 275 km'de ne Plaza ne Chiloe'nin Ispanyol varligi vardi ve yerli halklar Kraliyete hic tabi olmamisti (17
Düzeltme önerisi: Parca Valdivia plaza/kale cevresine (Chiloe ayri) kucultulmeli; Osorno-Rio Bueno-Toltén arasi Ispanyol boyanmamali (Mapuche-Huilliche); Osorno 1796 oncesi Ispanyol degil
Kaynak: Urbina Carrasco, M.X. (2005) La frontera 'de Arriba' chilena y el camino de Chiloe a Valdivia, 1786-1788, Temas Americanistas 18:70-92 (https://revist
  - Rancagua — data/yerlesimler_a78_amerika.js:1403 (750 km) dönemler: 1743-10-05→1818-02-12 ispanya (satır 1409)
  - San Rafael (Fuerte San Rafael del Diamante) — data/yerlesimler_nokta_amerika_0917.js:129 (791 km) dönemler: 1805-04-02→1810-05-25 ispanya (satır 130)
  - San Felipe (Aconcagua) — data/yerlesimler_a78_amerika.js:1259 (904 km) dönemler: 1740-08-03→1818-02-12 ispanya (satır 1265)
  - San Juan Bautista (Juan Fernández) — data/yerlesimler_ek_karayip_adalar.js:89 (936 km) dönemler: 1750-01-01→1818-02-12 ispanya (satır 93)

## S8-013 KISMEN almanya (0962-02-02→1803-02-25, merkez 10.40,45.36)
Neden: Cardoza-Symcox: Italya Krallik'i 962'den itibaren Otto I ile Reich'a bagli (parca gercek). Koridor: Koefler (Tirol Landesarchiv) 1004/1007 ve 1027/1091'deki piskopos imtiyazlarindan once Trient-Bozen-Vinschgau ve Inn/Eisack/Puster vadilerinin Bavyera Dukalig'i ve Verona Mark'i (ikisi de Reich) icind
Düzeltme önerisi: 971 civarinda Brenner-Etsch-Inn koridoruna Almanya (Bavyera/Verona Mark) sahipli yerlesim/donem eklenmeli.
Kaynak: Koefler, Werner, 'Geschichte Tirols', Tiroler Landesarchiv, https://tirol.gv.at/fileadmin/themen/kunst-kultur/landesarchiv/downloads/geschichte-tirols
  - Brescia — data/yerlesimler_avrupa.js:474 (24 km) dönemler: 0962-02-02→1000-01-01 almanya (satır 474)
  - Verona — data/yerlesimler_avrupa.js:472 (47 km) dönemler: 0962-02-02→1000-01-01 almanya (satır 472); 1000-01-01→1164-01-01 almanya (satır 472)
  - Parma — data/yerlesimler_avrupa.js:502 (62 km) dönemler: 0962-02-02→1000-01-01 almanya (satır 502)
  - Piacenza — data/yerlesimler_avrupa.js:504 (65 km) dönemler: 0962-02-02→1000-01-01 almanya (satır 504)

## S8-017 ATLAS-HATASI memluk (1251-01-30→1516-10-01, merkez 36.98,33.64)
Neden: TDV Baybars I: 1265'te Kayseriye, Yafa, Arsuf; 1266'da Remle, 1268 Nisan basinda Antakya alindi; Ayn Calut sonrasi 'Suriye'nin buyuk kismi Memluklerin eline gecti' (TDV Memluker); Hama/Humus emirleri gorevde birakildi. Kahire-Gaza-Baalbek-Sam berid hatti 1260-77 arasi isliyordu (Karaduman 2024). Hac
Düzeltme önerisi: Gazze-Remle-Sam-Beka koridoruna Memluk yerlesim/donem eklenmeli
Kaynak: TDV Islam Ansiklopedisi 'Baybars I' (https://islamansiklopedisi.org.tr/baybars-i); TDV 'Memluker' (https://islamansiklopedisi.org.tr/memlukler); Karad
  - Şam — data/yerlesimler.js:868 (66 km) dönemler: 1260-09-03→1516-09-27 memluk (satır 868)
  - Ba'lebek (Baalbek) — data/yerlesimler_ek29.js:661 (82 km) dönemler: 1260-09-03→1516-09-27 memluk (satır 662)
  - Humus — data/yerlesimler.js:1668 (124 km) dönemler: 1281-01-01→1516-09-21 memluk (satır 1668)
  - Deyrülkamer (Dayr al-Kamer) — data/yerlesimler_ek29.js:642 (132 km) dönemler: 1281-01-01→1516-10-01 memluk (satır 645)

## S8-018 KISMEN ispanya (1528-01-01→1597-01-01, merkez 6.88,52.73)
Neden: Klinkert (2005, Tijdschrift voor Historische Geografie): Maurits 1592'de Steenwijk ve Coevorden'i Ispanya'dan geri aldi; Coevorden'de vlek 7 Agustos, kale 12 Eylul 1592'de teslim oldu. Ayni kaynaga gore 26 Temmuz 1592'de baslayan kusatmada Ispanyol ihtiyat ordusu 7 Eylul 1592'de puskurtuldu. Yani Dr
Düzeltme önerisi: Nokta icin t=1592-09-12 (Coevorden teslimi) olmali; 1597'ye kadar uzayan petekler ayri incelenmeli (Oldenzaal/Lingen 1597).
Kaynak: Klinkert, C.M. (2005) Een nieuwsprent van de belegering van Coevorden in 1592, Tijdschrift voor Historische Geografie 2005/1 (journal-archive.aup.nl P
  - Enschede — data/yerlesimler_avrupa.js:569 (57 km) dönemler: 1528-01-01→1597-01-01 ispanya (satır 571)
  - Groningen — data/yerlesimler_avrupa.js:389 (58 km) dönemler: 1581-07-26→1594-07-22 ispanya (satır 389)
  - Nijmegen — data/yerlesimler_avrupa.js:391 (121 km) dönemler: 1543-09-07→1581-07-26 ispanya (satır 391)
  - Dorestad (Wijk bij Duurstede) — data/yerlesimler_sahne1108.js:127 (134 km) dönemler: 1528-10-20→1581-07-26 ispanya (satır 135)

## S8-021 KISMEN portekiz (1521-01-01→1524-01-01, merkez 96.99,4.88)
Neden: TDV Açe maddesi Portekizlilerin 1521'de Pasai'yi aldığını söyler (atlas f=1521 yıl olarak uyumlu; gün kaynakta yok). 1524 terk/teslim yıl olarak aramada çıkan (Vikipedi türevi, ozet) anlatımlarla uyumlu ama TDV 1524'ü yazmaz. Parça fiilen bir kale/liman karakoludur; 11.085 km2 petek alanı fiilî egem
Düzeltme önerisi: f=1521-01-01 ve t=1524-01-01 yıl hassasiyetiyle kalabilir (gün teyitsiz, beyan edilmeli); km2 nominaldir, kale çevresiyle sınırlı gösterilebilir. Gün için Hadi (Aceh and the Portuguese) gibi akademik kaynak okunmadı.
Kaynak: TDV İslâm Ansiklopedisi, AÇE maddesi https://islamansiklopedisi.org.tr/ace ; (ipucu, kaynak değil) Acehnese conquest of Pasai
  - Samudra Pasai — data/yerlesimler_asya.js:4082 (34 km) dönemler: 1521-01-01→1524-01-01 portekiz (satır 4083)
  - Kolombo — data/yerlesimler_asya.js:1682 (1909 km) dönemler: 1518-09-01→1656-05-12 portekiz (satır 1684)
  - Kolam (Quilon) — data/yerlesimler_asya.js:1632 (2294 km) dönemler: 1502-01-01→1661-12-08 portekiz (satır 1634)
  - Koçin (Kochi) — data/yerlesimler_asya.js:1616 (2356 km) dönemler: 1503-09-01→1663-01-07 portekiz (satır 1618)

## S8-022 ATLAS-HATASI memluk (1260-09-03→1281-01-01, merkez 34.57,31.51)
Neden: 1265'te Kayseriye, Yafa, Arsuf, 1266'da Remle Baybars'a gecti (TDV); Kahire-Gaza berid hatti ilk kurulan rotadi (Karaduman 2024). 1277'de Gazze ve Sina Memluk'tu; 113 km'lik bosluk Memluk toprak olmali, parca da gercek. Gazze'nin ve Sina'nin kendisini ad ad sayan TDV cumlesi bulunamadi.
Düzeltme önerisi: Kahire-Gazze-Yafa koridoruna Memluk yerlesim/donem eklenmeli
Kaynak: TDV 'Baybars I' (https://islamansiklopedisi.org.tr/baybars-i); Karaduman, R. (2024) Genel Turk Tarihi Arastirmalari Dergisi 6(12):425-434 (https://der
  - Gazze — data/yerlesimler.js:876 (10 km) dönemler: 1260-09-03→1281-01-01 memluk (satır 876)
  - Remle (Ramla) — data/yerlesimler_ms1_1281_yeni.js:154 (54 km) dönemler: 1266-07-01→1516-01-01 memluk (satır 159)
  - Yafa — data/yerlesimler.js:1128 (63 km) dönemler: 1268-03-08→1281-01-01 memluk (satır 1130)
  - Kudüs — data/yerlesimler.js:874 (69 km) dönemler: 1260-09-03→1516-10-01 memluk (satır 874)

## S8-023 ATLAS-HATASI fransa-cumhuriyet (1792-09-22→1897-02-28, merkez 46.99,-24.45)
Neden: 1810'da Fransa'nin Madagaskar guneydogusunda (Fort-Dauphin) yerlesimi yoktu; 1674 tahliyesinden sonra yok. Merina kralligi 1890 koruma / 27 Ocak 1897 surgune dek ic kesimi tutuyordu (TDV).
Düzeltme önerisi: 1792-1897 Madagaskar parcasi kaldirilmali; Fransiz tasarrufu ancak 1890 koruma / 1896-97 ilhak ile baslar.
Kaynak: TDV Madagaskar https://islamansiklopedisi.org.tr/madagaskar (okundu); 1674 icin arama ozeti
  - Tolanaro (Fort Dauphin) — data/yerlesimler_afrika2.js:2133 (64 km) dönemler: 1792-09-22→1960-06-26 fransa-cumhuriyet (satır 2137)
  - Ambositra — data/yerlesimler_afrika2.js:1950 (437 km) dönemler: 1830-01-01→1960-06-26 fransa-cumhuriyet (satır 1952)
  - Saint-Paul (Réunion) — data/yerlesimler_hint_adalar.js:20 (931 km) dönemler: 1792-09-22→2000-12-31 fransa-cumhuriyet (satır 22)
  - Saint-Denis (Réunion) — data/yerlesimler_hint_adalar.js:25 (954 km) dönemler: 1792-09-22→2000-12-31 fransa-cumhuriyet (satır 27)

## S8-024 ATLAS-HATASI ingiliz-hindistani (1795-01-01→1795-10-20, merkez 76.91,9.21)
Neden: TDV Meysur maddesi okundu: Tipu 1789'da 'Ingilizlerin himayesinde bulunan Travancore'yi' ele gecirdi; yani Travancore ayri polity ve Sirket himayesinde, Sirket toprağı degil. Arama ozeti: 1792 Seringapatam Malabar'i Sirket'e verdi, 1795 yardimlasma antlasmasi Travancore'u 'korunan muttefik' yapti. A
Düzeltme önerisi: Travancore Sirket'ten cikarilip ayri prenslik/devlet kaydi olmali; Sirket parcasi yalniz Malabar (Kali Nehri-Travancore arasi, 1792'den) ile sinirli.
Kaynak: https://islamansiklopedisi.org.tr/meysur (TDV, Meysur); Seringapatam 1792/Travancore 1795 icin Vikipedi aynalari + dutchinkerala.com (arama ozeti, oku
  - Kolam (Quilon) — data/yerlesimler_asya.js:1632 (48 km) dönemler: 1795-01-01→1947-08-15 ingiliz-hindistani (satır 1636)
  - Kalikut (Kozhikode) — data/yerlesimler_asya.js:1607 (260 km) dönemler: 1792-03-18→1947-08-15 ingiliz-hindistani (satır 1610)
  - Kannûr (Cannanore) — data/yerlesimler_asya.js:1625 (342 km) dönemler: 1790-12-15→1947-08-15 ingiliz-hindistani (satır 1630)
  - Nagapatnam — data/yerlesimler_asya.js:1509 (365 km) dönemler: 1781-11-12→1947-08-15 ingiliz-hindistani (satır 1516)

## S8-025 ATLAS-HATASI roma-imp (0043-01-01→0395-01-17, merkez -1.16,51.75)
Neden: Booth 2020 (Oxoniensia 85) Oxford bölgesi sitelerini erken/orta/geç Roma dönemlerine ayırır; 4. yy (geç Roma) Oxford seramik endüstrisi ürünlerinin yaygınlaştığı, Dorchester'da hem çevrede hem sur içinde 4. yy yerleşim ve villa etkinliği olduğu söylenir. Bu, bölgenin 356'da Roma Britanyası içinde iş
Düzeltme önerisi: Dorchester-on-Thames/Alchester'a (ve Oxford sanayi bölgesine) Roma yerleşimi eklenmeli; delik Roma Britanyası'na boyanmalı.
Kaynak: Booth P., 'Roman pottery assemblages in the Oxford region', Oxoniensia 85 (2020) (https://www.oxoniensia.org/volumes/2020/Booth.pdf; indirilip pdf2txt
  - Verulamium — data/yerlesimler_once1281_yt_avrupa.js:336 (55 km) dönemler: 0043-01-01→0395-01-17 roma-imp (satır 336)
  - Cirencester — data/yerlesimler_once1281_yt_avrupa.js:12 (56 km) dönemler: 0043-01-01→0395-01-17 roma-imp (satır 12)
  - Londra — data/yerlesimler.js:1207 (76 km) dönemler: 0043-01-01→0395-01-17 roma-imp (satır 1207)
  - Southampton — data/yerlesimler_avrupa.js:75 (95 km) dönemler: 0043-01-01→0395-01-17 roma-imp (satır 75)

## S8-028 ATLAS-HATASI timurlu (1393-01-01→1452-01-01, merkez 55.98,27.95)
Neden: Üstündağ (2025): Hürmüz melikleri Şâhruh'a haraç ödemeye devam eden vasallardı; 1436-37'de Şâhruh Hürmüz'e asker gönderdi; 1441/42'de Abdürrezzak Semerkandî Hürmüz üzerinden Hindistan'a elçi gitti. Hürmüz bağımsızlığını (II. Turan-Şah, 1436) ilan etse de merkezi ada (Cerûn) ve kıyı/Muğistan'dır; 130
Düzeltme önerisi: Delik 1442'de Timurlu valiliğine (Fars/Kirman) bağlanmalı; Hürmüz adası ve Muğistan kıyısı için ayrı Hürmüz kaydı (Timurlu'ya vasal) eklenebilir.
Kaynak: Mehlika Üstündağ, 'İlhanlılardan Timurlular Dönemine Kadar Hürmüz Melikliği', Avrasya Uluslararası Araştırmalar Dergisi 13/46 (2025), 328-350, s. 341-
  - Mînâb — data/yerlesimler.js:2169 (141 km) dönemler: 1393-01-01→1452-01-01 timurlu (satır 2169)
  - Lâr — data/yerlesimler.js:2170 (166 km) dönemler: 1393-01-01→1452-01-01 timurlu (satır 2170)
  - Dârâb — data/yerlesimler.js:2173 (166 km) dönemler: 1393-01-01→1452-01-01 timurlu (satır 2173)
  - Sircân — data/yerlesimler.js:2182 (170 km) dönemler: 1393-01-01→1452-01-01 timurlu (satır 2182)
