# Düzeltme önerileri (UYGULANMADI — Emre onayına)

Her kayıt: ne değişmeli + merkeze en yakın, o devlete ait, dönemi çakışan yerleşim kayıtları (dosya:satır, makine eşleşmesi — insan teyidi gerekir). Güçlü (TDV/akademik okunmuş) kayıtlar.

## OKUMA NOTU (önce bunu oku)

- **Eşleşme makine eşleşmesidir:** kaydın merkezine en yakın, o devlet kimliğiyle `s:` dönemi olan ilk 4 yerleşim. Satır numarası o yerleşim
  kaydının başladığı satırdır; düzeltilecek asıl alanı (`s:` dönemi mi, `kd:` zinciri mi, yeni yerleşim mi) insan karar verir.
- **Osmanlı (OSMANLI) kayıtlarında eşleşme YOK (16 kayıt: S2-007, S2-014, S2-019, S3-005, S4-004, S4-016, S4-030, S5-017, S5-029, S6-023,
  S6-027, S6-031, S7-003, S7-006, S7-013, S7-030):** Osmanlı yerleşim dosyalarında `d:"OSMANLI"` olarak yazılmaz; yerleşimin sahibi `kd:[{f,t,k,m:"Merkez"}]`
  zinciriyle (örn. `m:"Selanik"`) merkezden devralınır. Bu 16 için düzeltme tek satır değil, ilgili yerleşimin `kd:` dönemi ya da merkez zinciridir
  — yerleşim yerleşim aranmalı (borç: bu 16'nın dosya:satırı çıkarılmadı).
- **Post-it #204 (Taşoz) için dosya:satır:** `data/yerlesimler.js:689` — `ad:"Taşoz", kd:[{f:"1281-01-01",t:"1455-01-01",k:0,m:null},{f:"1455-01-01",t:"1923-10-29",k:4,m:"Selanik"}]`
  (1455-01-01 ucu TDV'de dayanaksız; TDV Osmanlı idaresini 1456, papalık/Osmanlı ara dönemini 1456–59 verir; Gattilusio künyesi ayrıca gerekir).
  Aynı kalıpta Limni `data/yerlesimler.js:672` (1479-01-25).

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

## S3-031 KISMEN ingiltere (1914-11-06→1921-08-23, merkez 48.25,30.11)
Neden: TDV: Basra 22 Kasim 1914'te alininca Ingiltere Kuveyt'i himayesinde ilan etti; 1899 gizli antlasma. Fao 6 Kasim 1914 alindi (genel bilgi). Basra-Kuveyt arasi 22 Kasim'a dek Osmanli.
Düzeltme önerisi: Kuveyt kismi icin f 1914-11-22 olabilir (TDV), Fao kismi 11-06
Kaynak: TDV KUVEYT https://islamansiklopedisi.org.tr/kuveyt
  - Fâv — data/yerlesimler.js:2115 (27 km) dönemler: 1914-11-06→1921-08-23 ingiltere (satır 2115)
  - Basra — data/yerlesimler.js:884 (62 km) dönemler: 1914-11-22→1921-08-23 ingiltere (satır 884)
  - Kürne — data/yerlesimler.js:2112 (126 km) dönemler: 1914-12-09→1921-08-23 ingiltere (satır 2112)
  - Nâsıriye — data/yerlesimler.js:2110 (217 km) dönemler: 1915-07-25→1921-08-23 ingiltere (satır 2110)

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

## S4-023 ATLAS-HATASI akkoyunlu (1467-01-01→1502-01-01, merkez 40.87,38.42)
Neden: TDV Akkoyunlular: 1469-1470'te Ahlat, Cezîre, Muş ve Bitlis alındı; 1500 bölünmesinde Amid (Diyarbakır) Akkoyunlu. Bölge sahipsiz değil; yerel Kürt beyleri tâbi olsa da 1467-1502 Akkoyunlu egemenliğinde.
Düzeltme önerisi: Delik 1469/70-1502 için Akkoyunlu ile (veya beyan edilmiş vasal olarak) doldurulmalı; 1467-69 Karakoyunlu sonrası geçiş beyanlı.
Kaynak: TDV, AKKOYUNLULAR, https://islamansiklopedisi.org.tr/akkoyunlular
  - Bingöl (Çapakçur) — data/yerlesimler.js:245 (61 km) dönemler: 1467-10-01→1502-01-01 akkoyunlu (satır 249)
  - Muş — data/yerlesimler.js:234 (64 km) dönemler: 1467-01-01→1502-01-01 akkoyunlu (satır 240)
  - Diyarbakır — data/yerlesimler.js:361 (79 km) dönemler: 1401-01-01→1507-01-01 akkoyunlu (satır 361)
  - Palu — data/yerlesimler.js:2497 (87 km) dönemler: 1465-01-01→1507-01-01 akkoyunlu (satır 2497)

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

## S5-029 KISMEN OSMANLI (1827-06-05→1833-03-31, merkez 23.87,38.02)
Neden: TDV Atina: şehir 1833'te Yunanlılara bırakıldı; parça bitişi (1833-03-31) uyumlu. Kayıtta koridor sahipleri OSMANLI (6 yerleşim), yani Beotya-Fokis hattı Osmanlı; koridor sahipsiz bırakılması atlas eksiği. Başlangıç (1827-06) TDV'den doğrulanmadı (TDV 1821 kurtarma diyor).
Düzeltme önerisi: Attika ile Osmanlı kuzeyi arasındaki Beotya/Fokis koridoruna 1827-33 Osmanlı yerleşim/dönemi eklenmeli.
Kaynak: TDV, ATİNA, https://islamansiklopedisi.org.tr/atina
  - Bu devlet için eşleşen yerleşim dönemi bulunamadı (devlet kimliği farklı olabilir ya da gövde türetilmiş).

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

## S7-013 KISMEN OSMANLI (1516-08-24→1522-01-01, merkez 36.72,38.46)
Neden: Dulkadir beyliği 1515'te Alâüddevle'nin ölümüyle Osmanlı gölgesinde Şehsuvaroğlu Ali Bey'e verildi (vasal), 1522'de Ali Bey öldürülünce toprak Osmanlı eyaleti oldu. Delik tarih aralığı gerçek bir ayrı beylik ama vasal; sahipsiz boşluk değil.
Düzeltme önerisi: 1516-1522 arası bölge Dulkadir (vasal) ya da Osmanlı olarak boyanmalı, boşluk bırakılmamalı.
Kaynak: TDV, DULKADIROĞULLARI, https://islamansiklopedisi.org.tr/dulkadirogullari
  - Bu devlet için eşleşen yerleşim dönemi bulunamadı (devlet kimliği farklı olabilir ya da gövde türetilmiş).

## S7-030 KISMEN OSMANLI (1370-01-01→1372-06-01, merkez 26.31,42.83)
Neden: TDV İslimye maddesi şehrin Osmanlıya geçişini 1370 veya kısa sonrası verir; parça (1370-72) tarihe uygun. Ancak Tekirdağ/Gelibolu ile Sliven arası (Edirne dahil) Osmanlı eliydi, koridor sahipsiz değil.
Düzeltme önerisi: Gelibolu-Edirne-Yambol-Sliven koridoruna 1370-72 için Osmanlı yerleşim/dönemi eklenmeli (koridor sahipleri zaten OSMANLI).
Kaynak: TDV İslâm Ansiklopedisi, İSLİMYE, https://islamansiklopedisi.org.tr/islimye
  - Bu devlet için eşleşen yerleşim dönemi bulunamadı (devlet kimliği farklı olabilir ya da gövde türetilmiş).

## S8-023 ATLAS-HATASI fransa-cumhuriyet (1792-09-22→1897-02-28, merkez 46.99,-24.45)
Neden: 1810'da Fransa'nin Madagaskar guneydogusunda (Fort-Dauphin) yerlesimi yoktu; 1674 tahliyesinden sonra yok. Merina kralligi 1890 koruma / 27 Ocak 1897 surgune dek ic kesimi tutuyordu (TDV).
Düzeltme önerisi: 1792-1897 Madagaskar parcasi kaldirilmali; Fransiz tasarrufu ancak 1890 koruma / 1896-97 ilhak ile baslar.
Kaynak: TDV Madagaskar https://islamansiklopedisi.org.tr/madagaskar (okundu); 1674 icin arama ozeti
  - Tolanaro (Fort Dauphin) — data/yerlesimler_afrika2.js:2133 (64 km) dönemler: 1792-09-22→1960-06-26 fransa-cumhuriyet (satır 2137)
  - Ambositra — data/yerlesimler_afrika2.js:1950 (437 km) dönemler: 1830-01-01→1960-06-26 fransa-cumhuriyet (satır 1952)
  - Saint-Paul (Réunion) — data/yerlesimler_hint_adalar.js:20 (931 km) dönemler: 1792-09-22→2000-12-31 fransa-cumhuriyet (satır 22)
  - Saint-Denis (Réunion) — data/yerlesimler_hint_adalar.js:25 (954 km) dönemler: 1792-09-22→2000-12-31 fransa-cumhuriyet (satır 27)
