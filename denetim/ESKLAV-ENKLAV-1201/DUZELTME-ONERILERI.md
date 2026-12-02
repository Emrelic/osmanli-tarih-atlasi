# Düzeltme önerileri (UYGULANMADI — Emre onayına)

Her kayıt: ne değişmeli + merkeze en yakın, o devlete ait, dönemi çakışan yerleşim kayıtları (dosya:satır, makine eşleşmesi — insan teyidi gerekir). Güçlü (TDV/akademik okunmuş) kayıtlar.

## OKUMA NOTU (önce bunu oku)

- **Eşleşme makine eşleşmesidir:** kaydın merkezine en yakın, o devlet kimliğiyle `s:` dönemi olan ilk 4 yerleşim. Satır numarası o yerleşim kaydının başladığı satırdır; düzeltilecek asıl alanı (`s:` dönemi mi, `kd:` zinciri mi, yeni yerleşim mi) insan karar verir.
- **Osmanlı (OSMANLI) kayıtlarında eşleşme YOK:** Osmanlı yerleşim dosyalarında `d:"OSMANLI"` olarak yazılmaz; yerleşimin sahibi `kd:[{f,t,k,m:"Merkez"}]` zinciriyle (örn. `m:"Selanik"`) merkezden devralınır. Bu kayıtlarda düzeltme tek satır değil, ilgili yerleşimin `kd:` dönemi ya da merkez zinciridir; ayrıca aranmalı (borç).
- **Post-it #204 (Taşoz) için dosya:satır:** `data/yerlesimler.js:689` — `ad:"Taşoz", kd:[{f:"1281-01-01",t:"1455-01-01",k:0,m:null},{f:"1455-01-01",t:"1923-10-29",k:4,m:"Selanik"}]` (1455-01-01 ucu TDV'de dayanaksız; TDV Osmanlı idaresini 1456, papalık/Osmanlı ara dönemini 1456–59 verir; Gattilusio künyesi ayrıca gerekir). Aynı kalıpta Limni `data/yerlesimler.js:672` (1479-01-25).
- Bazı güçlü kayıtlar tek kaynaklıdır (çift teyit yok); `Kaynak:` satırına bak.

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

## S1-024 ATLAS-HATASI karakoyunlu (1408-04-13→1467-01-01, merkez 42.60,38.89)
Neden: TDV: Van-Ercis Karakoyunlu merkezi, Mus-Ahlat duzenli yazlik; Iskender Mirza 1425'te Van'i aldi. 1408'de Kara Yusuf Azerbaycan'i aldi; Mus yoresi hanedan etki alaninda. Delik Karakoyunlu bagli (yerel beylerle) olmali.
Düzeltme önerisi: Mus/Ahlat petegine Karakoyunlu sahipligi (yerel beylik beyanli) verilmeli
Kaynak: TDV, Karakoyunlular, https://islamansiklopedisi.org.tr/karakoyunlular
  - Erciş — data/yerlesimler.js:1989 (67 km) dönemler: 1351-01-01→1467-01-01 karakoyunlu (satır 1990)
  - Bitlis — data/yerlesimler.js:360 (69 km) dönemler: 1351-01-01→1467-01-01 karakoyunlu (satır 360)
  - Eski Van (Tuşpa) — data/yerlesimler.js:359 (77 km) dönemler: 1351-01-01→1467-01-01 karakoyunlu (satır 359)
  - Muş — data/yerlesimler.js:234 (98 km) dönemler: 1405-02-18→1467-01-01 karakoyunlu (satır 239)

## S1-026 ATLAS-HATASI bati-roma (0395-01-17→0410-01-01, merkez -1.16,51.75)
Neden: Britanya 395'te Batı Roma diocesesiydi; Collingwood (JRS 1922) geleneksel tarihe göre Roma yönetiminin 407-410 arasında bittiğini, 407'de Konstantin III'ün ordunun bir kısmını Galya'ya götürüp sivil yönetim ve garnizonu bıraktığını, 410'da eyaletlerin kendi geçici hükümetini kurduğunu yazar. Yani 39
Düzeltme önerisi: Britanya 395-407 (en geç 410) Batı Roma sahipliği; sonrası beyanlı boşluk.
Kaynak: R. G. Collingwood, 'The Roman Evacuation of Britain', Journal of Roman Studies 12 (1922) https://www.cambridge.org/core/journals/journal-of-roman-stud
  - Verulamium — data/yerlesimler_once1281_yt_avrupa.js:336 (55 km) dönemler: 0395-01-17→0410-01-01 bati-roma (satır 337)
  - Cirencester — data/yerlesimler_once1281_yt_avrupa.js:12 (56 km) dönemler: 0395-01-17→0410-01-01 bati-roma (satır 12)
  - Londra — data/yerlesimler.js:1207 (76 km) dönemler: 0395-01-17→0410-01-01 bati-roma (satır 1207)
  - Southampton — data/yerlesimler_avrupa.js:75 (95 km) dönemler: 0395-01-17→0410-01-01 bati-roma (satır 75)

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

## S3-025 ATLAS-HATASI bizans (1201-03-01→1410-06-15, merkez 28.25,43.93)
Neden: TDV Varna: Mart 1201'de Bulgar Çarı Kaloyan Varna'yı aldı ve tahrip etti, 13.-14. yy Varna Bulgar devleti içinde kaldı; yani 1206'da Varna çevresi Bizans değil. Kısmen: parçanın 1201-03'te başlaması makul (Varna 21-24 Mart 1201), ancak 1410'a kadar süren dönem ve 1206 sorgu günü tutarsız. TDV 1206 s
Düzeltme önerisi: Varna/Dobruca parçası Bizans için 1201-03'te bitmeli (ya da yalnız 1201-03-24 öncesi); 1206 ve sonrası Bulgar. Parçanın 1410'a kadar uzanan ucu kaynaklı değil, gözden geçirilmeli.
Kaynak: TDV Varna maddesi https://islamansiklopedisi.org.tr/varna (okundu); DergiPark Mediterranean Journal of Humanities XIV (2024) 43-60 Kaloyan makalesi, P
  - Mangalya (Mangalia) — data/yerlesimler_ek29.js:503 (30 km) dönemler: 0395-01-17→1281-01-01 bizans (satır 504)
  - Köstence — data/yerlesimler.js:1724 (42 km) dönemler: 0395-01-17→1281-01-01 bizans (satır 1724)
  - Balçık (Balchik) — data/yerlesimler_ek29.js:512 (58 km) dönemler: 0395-01-17→1281-01-01 bizans (satır 513)
  - Burgaz (Burgas) — data/yerlesimler_ek29.js:1134 (171 km) dönemler: 1403-02-01→1424-02-22 bizans (satır 1135)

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

## S5-029 KISMEN OSMANLI (1827-06-05→1833-03-31, merkez 23.87,38.02)
Neden: TDV Atina: şehir 1833'te Yunanlılara bırakıldı; parça bitişi (1833-03-31) uyumlu. Kayıtta koridor sahipleri OSMANLI (6 yerleşim), yani Beotya-Fokis hattı Osmanlı; koridor sahipsiz bırakılması atlas eksiği. Başlangıç (1827-06) TDV'den doğrulanmadı (TDV 1821 kurtarma diyor).
Düzeltme önerisi: Attika ile Osmanlı kuzeyi arasındaki Beotya/Fokis koridoruna 1827-33 Osmanlı yerleşim/dönemi eklenmeli.
Kaynak: TDV, ATİNA, https://islamansiklopedisi.org.tr/atina
  - Bu devlet için eşleşen yerleşim dönemi bulunamadı (devlet kimliği farklı olabilir ya da gövde türetilmiş).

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

## S7-001 KISMEN fransa-cumhuriyet (1830-01-01→1960-06-26, merkez 46.63,-19.59)
Neden: 1900'de Madagaskar Fransiz somurgesiydi (TDV: 1890 koruma, 27 Ocak 1897 idare devri, bagimsizlik 26 Haziran 1960). Ancak atlas baslangici 1830 yanlis: o yillarda ada Merina kralligi/yerel guclerdir.
Düzeltme önerisi: f 1830 yerine 1890 (koruma) / 1896-97 olmali; t 1960-06-26.
Kaynak: TDV Madagaskar https://islamansiklopedisi.org.tr/madagaskar
  - Antsirabe — data/yerlesimler_afrika2.js:1908 (52 km) dönemler: 1897-02-28→1960-06-26 fransa-cumhuriyet (satır 1911)
  - Tsiroanomandidy — data/yerlesimler_afrika2.js:1873 (109 km) dönemler: 1897-02-28→1960-06-26 fransa-cumhuriyet (satır 1877)
  - Ambositra — data/yerlesimler_afrika2.js:1950 (123 km) dönemler: 1830-01-01→1960-06-26 fransa-cumhuriyet (satır 1952)
  - Ambohimanga — data/yerlesimler_afrika2.js:1864 (134 km) dönemler: 1897-02-28→1960-06-26 fransa-cumhuriyet (satır 1868)

## S7-003 KISMEN OSMANLI (1832-06-16→1918-09-27, merkez 36.59,29.06)
Neden: TDV Hicaz: Tebük, Hicaz eyaleti sınırlarında sayılıyor; Hicaz 1818'den Mısır vesayetindeydi, 1840'ta doğrudan Osmanlıya döndü. Parça 1832-1840 arasında Mısır ve atlasta Osmanlı gösteriliyor; 1840 sonrası doğru. Şam-Medine hac yolu (Maan, Tebük) Osmanlı eliydi, koridor sahipsiz değil.
Düzeltme önerisi: Parça başlangıcı 1832 yerine 1840/41 olmalı; 1840 sonrası Şam-Maan-Tebük koridoruna Osmanlı eklenmeli.
Kaynak: TDV, HİCAZ, https://islamansiklopedisi.org.tr/hicaz
  - Bu devlet için eşleşen yerleşim dönemi bulunamadı (devlet kimliği farklı olabilir ya da gövde türetilmiş).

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

## S7-013 KISMEN OSMANLI (1516-08-24→1522-01-01, merkez 36.72,38.46)
Neden: Dulkadir beyliği 1515'te Alâüddevle'nin ölümüyle Osmanlı gölgesinde Şehsuvaroğlu Ali Bey'e verildi (vasal), 1522'de Ali Bey öldürülünce toprak Osmanlı eyaleti oldu. Delik tarih aralığı gerçek bir ayrı beylik ama vasal; sahipsiz boşluk değil.
Düzeltme önerisi: 1516-1522 arası bölge Dulkadir (vasal) ya da Osmanlı olarak boyanmalı, boşluk bırakılmamalı.
Kaynak: TDV, DULKADIROĞULLARI, https://islamansiklopedisi.org.tr/dulkadirogullari
  - Bu devlet için eşleşen yerleşim dönemi bulunamadı (devlet kimliği farklı olabilir ya da gövde türetilmiş).

## S7-025 KISMEN ingiltere (1884-01-01→1884-07-18, merkez 43.39,10.97)
Neden: TDV Berberâ: 1875'te Mısır Berbera'yı işgal etti; İngiltere Mahdî olaylarından yararlanıp 1884'te Zeyla ve Berbera'yı aldı, yerel kabilelerle anlaşma yaptı; himaye (British Somaliland) 1887. Yani 1884 başlangıcı yıl olarak doğru, 1884-01-01 günü ve parçanın iç bölgeye (10.97N) uzanması teyitsiz; him
Düzeltme önerisi: Gün yalnız yıl teyitli: başlangıç 1884 yıl hassasiyeti ya da 1887 himaye; TDV Berbera/Zeyla çelişkisi ic_not'a yazılmalı. Gün için DergiPark/İSAM ikinci kaynak bulunamadı.
Kaynak: TDV İslâm Ansiklopedisi 'Berberâ' https://islamansiklopedisi.org.tr/berbera ; TDV 'Zeyla' https://islamansiklopedisi.org.tr/zeyla ; ikinci akademik ka
  - Zeyla — data/yerlesimler.js:1151 (43 km) dönemler: 1884-01-01→1960-06-26 ingiltere (satır 1152)
  - Aden — data/yerlesimler.js:925 (268 km) dönemler: 1839-01-19→1967-11-30 ingiltere (satır 925)
  - Sevâkin — data/yerlesimler.js:1003 (1114 km) dönemler: 1884-02-09→1899-01-19 ingiltere (satır 1003)
  - Ebû Ramâd (Şalâtîn) — data/yerlesimler_afrika.js:319 (1586 km) dönemler: 1882-09-13→1914-12-18 ingiltere (satır 319)

## S7-030 KISMEN OSMANLI (1370-01-01→1372-06-01, merkez 26.31,42.83)
Neden: TDV İslimye maddesi şehrin Osmanlıya geçişini 1370 veya kısa sonrası verir; parça (1370-72) tarihe uygun. Ancak Tekirdağ/Gelibolu ile Sliven arası (Edirne dahil) Osmanlı eliydi, koridor sahipsiz değil.
Düzeltme önerisi: Gelibolu-Edirne-Yambol-Sliven koridoruna 1370-72 için Osmanlı yerleşim/dönemi eklenmeli (koridor sahipleri zaten OSMANLI).
Kaynak: TDV İslâm Ansiklopedisi, İSLİMYE, https://islamansiklopedisi.org.tr/islimye
  - Bu devlet için eşleşen yerleşim dönemi bulunamadı (devlet kimliği farklı olabilir ya da gövde türetilmiş).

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

## S8-012 ATLAS-HATASI ispanya (1596-08-18→1826-01-14, merkez -73.07,-40.66)
Neden: 1598-1604 ayaklanmasindan sonra Biobio guneyi Ispanyol egemenliginden cikti; Valdivia plazasi 1645'te yeniden kuruldu ama Valdivia (ve Rio Bueno) ile Chiloe'nin kara karsisi Carelmapu arasindaki 275 km'de ne Plaza ne Chiloe'nin Ispanyol varligi vardi ve yerli halklar Kraliyete hic tabi olmamisti (17
Düzeltme önerisi: Parca Valdivia plaza/kale cevresine (Chiloe ayri) kucultulmeli; Osorno-Rio Bueno-Toltén arasi Ispanyol boyanmamali (Mapuche-Huilliche); Osorno 1796 oncesi Ispanyol degil
Kaynak: Urbina Carrasco, M.X. (2005) La frontera 'de Arriba' chilena y el camino de Chiloe a Valdivia, 1786-1788, Temas Americanistas 18:70-92 (https://revist
  - Rancagua — data/yerlesimler_a78_amerika.js:1403 (750 km) dönemler: 1743-10-05→1818-02-12 ispanya (satır 1409)
  - San Rafael (Fuerte San Rafael del Diamante) — data/yerlesimler_nokta_amerika_0917.js:129 (791 km) dönemler: 1805-04-02→1810-05-25 ispanya (satır 130)
  - San Felipe (Aconcagua) — data/yerlesimler_a78_amerika.js:1259 (904 km) dönemler: 1740-08-03→1818-02-12 ispanya (satır 1265)
  - San Juan Bautista (Juan Fernández) — data/yerlesimler_ek_karayip_adalar.js:89 (936 km) dönemler: 1750-01-01→1818-02-12 ispanya (satır 93)

## S8-017 ATLAS-HATASI memluk (1251-01-30→1516-10-01, merkez 36.98,33.64)
Neden: TDV Baybars I: 1265'te Kayseriye, Yafa, Arsuf; 1266'da Remle, 1268 Nisan basinda Antakya alindi; Ayn Calut sonrasi 'Suriye'nin buyuk kismi Memluklerin eline gecti' (TDV Memluker); Hama/Humus emirleri gorevde birakildi. Kahire-Gaza-Baalbek-Sam berid hatti 1260-77 arasi isliyordu (Karaduman 2024). Hac
Düzeltme önerisi: Gazze-Remle-Sam-Beka koridoruna Memluk yerlesim/donem eklenmeli
Kaynak: TDV Islam Ansiklopedisi 'Baybars I' (https://islamansiklopedisi.org.tr/baybars-i); TDV 'Memluker' (https://islamansiklopedisi.org.tr/memlukler); Karad
  - Şam — data/yerlesimler.js:868 (66 km) dönemler: 1260-09-03→1516-09-27 memluk (satır 868)
  - Ba'lebek (Baalbek) — data/yerlesimler_ek29.js:661 (82 km) dönemler: 1260-09-03→1516-09-27 memluk (satır 662)
  - Humus — data/yerlesimler.js:1668 (124 km) dönemler: 1281-01-01→1516-09-21 memluk (satır 1668)
  - Deyrülkamer (Dayr al-Kamer) — data/yerlesimler_ek29.js:642 (132 km) dönemler: 1281-01-01→1516-10-01 memluk (satır 645)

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
