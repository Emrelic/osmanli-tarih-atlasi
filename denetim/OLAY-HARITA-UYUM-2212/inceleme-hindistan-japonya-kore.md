# Olay-harita uyum incelemesi: Hindistan + Japonya-Kore (UYUMSUZ satırlar)

Dal: olay-harita-inc-hjk (olay-harita-havva-2212 üzerine). Yöntem: madde (b, t, taraflar, kaynak) + data/yerlesimler*.js `s:` zincirleri + data/devletler.js künyeleri okundu. data/devletler_harita.js yok, okunmadı. Veriye yazılmadı. Sınıflar: A ölçüt-alarmı · B madde-günü-yanlış · C harita-hatası-muhtemel · D motor/petek yan etkisi · E ölçülemedi.

## Sınıf sayıları

| Grup | A | B | C | D | E | Toplam |
|---|---|---|---|---|---|---|
| hindistan.tsv | 7 | 3 | 3 | 2 | 0 | 15 |
| japonya-kore.tsv | 3 | 1 | 2 | 5 | 0 | 11 |

Genel desen: A satırlarının çoğunda `devlet:` alanı olayı KAZANAN taraf iken `tur:toprak-kayip` yazılmış (aracın yön beklentisi ters kalıyor) ya da olay onay/sınır tarifi. D satırlarında zincir doğru ve tek yerleşimlik; ilgili devletin toplam gövdesi pencerede değişmiyor ya da eşik altı kalıyor.

## Hindistan (15)

| anahtar | gün | devlet | sınıf | gerekçe | öneri |
|---|---|---|---|---|---|
| KRONOLOJI_SINIR_ASYA[44] m-014796 | 1816-03-04 | ingiliz-hindistani | C | Sugauli onayı: Kali'nin batısı (Kumaon/Garhwal) İngiliz oldu; odak_yer Leh/Katmandu yanlış, bölgede yerleşim noktası yok (Almora/Kumaon yerleşimi bulunamadı) → petek komşuya emilir, gövde -93 km² ters. | Kumaon/Garhwal için kaynaklı yerleşim (Aitchison c. II) + odak_yer düzelt. |
| KRONOLOJI_SINIR_ASYA[51] m-015717 | 1860-11-01 | ingiliz-hindistani | C | Batı Terai Nepal'e iade; odak_yer Gorakhpûr (İngiliz kalıyor) ve Katmandu; iade edilen Terai'de yerleşim bulunamadı, hiçbir gövde değişmiyor. | Terai iadesi için noktalı yerleşim ya da beyanlı yaklaşıklık; odak_yer düzelt. |
| KRONOLOJI_SINIR_ASYA[64] m-016418 | 1890-08-27 | ingiliz-hindistani | A | Kalküta Sözleşmesi onayı: Sikkim-Tibet sınırı su ayrımına bağlandı; toprak devri değil, sınır tarifi. odak_yer Katmandu da yanlış (Gyantse). | toprak:false (ya da tur sinir-tarifi), odak_yer Katmandu çıkar. |
| KRONOLOJI_SINIR_ASYA[70] m-016480 | 1894-08-23 | ingiliz-hindistani | A | Londra Konvansiyonu: Burma-Çin sınırı tarifi; Bhamo zaten 1885'ten İngiliz (zincir doğru). Toprak değişimi yok. | toprak:false. |
| KRONOLOJI_SINIR_ASYA[93] m-017488 | 1919-08-08 | afganistan | A | Ravalpindi: Afganistan mevcut Hindistan sınırını kabul etti, sahip değişmedi. | toprak:false. |
| KRONOLOJI_SINIR_ASYA[95] m-017684 | 1922-02-06 | afganistan | A | Kabil Antlaşması onayı: Torham sırtı + dar nehir kesimi Afganistan'a; bölgede yerleşim yok, gövde eşiği altında. Antlaşma-onayı türü. | toprak:false ya da beyanlı küçük ölçek notu. |
| KRONOLOJI_SINIR_NOKTA2[16] m-008274 | 1338-01-01 | bengal-sultanligi | B | Madde Nadia'yı 1338'e bağlıyor; kendi d: metni Nadia'nın sahibinin 1342'ye dek dağınık olduğunu söylüyor. Zincir Nadia'yı delhi-sultanligi → bengal-sultanligi 1340-01-01'de çeviriyor (2 yıl kayma, ±30 aşar). | yer_id Sonargaon'a (bağımsızlık yeri) ya da Nadia günü kaynakla yeniden belirle; bulunamadı. |
| KRONOLOJI_SINIR_NOKTA2[26] m-015632 | 1857-09-21 | ingiliz-hindistani | A | devlet=kazanan taraf ama tur toprak-kayip (yön beklentisi ters). Değişim Asîrgarh/Burhânpûr'da (zincir 1857-09-21 doğru, 1860'a dek beyanlı boşluk); Delhi 614 km uzakta. Not: Delhi zinciri 1803'ten İngiliz, 1857'de kırılma yok. | devlet=babur-imparatorlugu ya da tur düzelt; yakınlık için odak_yer'e Asîrgarh ekle. |
| KRONOLOJI_SINIR_ONCE1281_YERLESIM_ASYA_IRAN[33] m-006798 | 1228-11-30 | delhi-sultanligi | B | Kaynak (TDV multan) yalnız 626 h./1228 verir, gün yok; maddenin t'si 1228-11-30 uydurma-gün gibi; zincir Multan'ı kabace→delhi 1228-01-01'de çeviriyor (333 gün kayma). | t 1228-01-01 (yıl hassasiyeti) ile zincirle hizala. |
| KRONOLOJI_SINIR_HALEF_1923_2000[109] m-018593 | 1950-05-02 | hindistan-cumhuriyeti | A | Zincir doğru (Çandernagor enklavı fransa-cumhuriyet → hindistan-cumhuriyeti 1950-05-02); devlet=kazanan, tur toprak-kayip (ters); enklav alanı ölçüt eşiği altı. | Madde olduğu gibi kalır; ölçüt kazananı/enklavı hesaba katmalı. |
| KRONOLOJI_SINIR_ONCE1281_GERIYE[243] m-007229 | 1256-01-01 | mogol-imparatorlugu | D | Zincir doğru (Lin'an dali-kralligi → beyanlı boşluk 1253 → mogol 1256-01-01). Moğol gövdesinde 1256'da -332072 km² başka kırılma (ayrışma) var; tek şehirlik kazanç görünmez, yön ters çıkıyor. | Düzeltme gerekmez. |
| KRONOLOJI_SINIR_ASYA_ZINCIR_1024[110] m-007934 | 1305-01-01 | delhi-sultanligi | C | Dhâr zinciri paramara 1161-1305'te bitiyor, delhi-sultanligi dilimi yok (kayıt yalnız once1281 hint dosyasında; 1305 sonrası sahipsiz). Olay kaynaklı (Majumdar V s.72). Aracın "yön ters" kararı devlet=kazanan etiketinden. | Dhâr'a 1305 sonrası delhi-sultanligi dilimi ekle (Majumdar V s.72 kaynak); tur etiketini düzelt. |
| KRONOLOJI_SINIR_DOGU_500_1281[195] m-006751 | 1226-01-01 | mogol-imparatorlugu | D | Zincir doğru (Zhangye bati-xia → mogol 1226-01-01, yıl düzeyi). Tek yerleşim, Moğol gövdesi pencerede değişmiyor. | Düzeltme gerekmez. |
| KRONOLOJI_SINIR_DOGU_500_1281[288] m-006887 | 1234-02-09 | mogol-imparatorlugu | B | Madde kaynağı (Jin shi 18) Jin'in sonunu verir, Taiyuan'ı değil. Zincir Taiyuan'ı Yuanshi'ye dayanarak 1218-08-23'te Moğol yapıyor (Jin 1126'dan 1218'e). Madde ile zincir 16 yıl ayrışıyor. | Hakemli karar gerek (çelişki defteri); madde ya 1218'e çekilir ya Taiyuan'ın 1234 tanığı bulunur: bulunamadı. |
| KRONOLOJI_SINIR_ANTIK_BIZANS_KOMSU[6] m-006680 | 1221-01-01 | mogol-imparatorlugu | A | Zincir doğru (Hemedan harizmsah → mogol 1221-01-01). devlet=kazanan, tur toprak-kayip: yön ters. | Düzeltme gerekmez; ölçüt tür/kazanan uyumsuzluğu. |

## Japonya-Kore (11)

| anahtar | gün | devlet | sınıf | gerekçe | öneri |
|---|---|---|---|---|---|
| KRONOLOJI_SINIR_ONCE1281_GERIYE[224] m-006098 | 1185-01-01 | kamakura | B | Zincir Kamakura şehrini heian-japonya → kamakura 1185-12-22'de çeviriyor (künye f); madde t=1185-01-01 yıl düzeyi, 355 gün kayma. | t 1185-12-22 ile hizala (kaynak: künye günü; gün kaynağı ayrıca teyit). |
| KRONOLOJI_SINIR_DOGU_500_1281[70] m-006035 | 1180-11-04 | heian-japonya | A | Kamakura zincirinde 1000-1185-12-22 hep heian-japonya; Yoritomo'nun girişi sahip değiştirmiyor (ic_not "BEYANLI YAKLAŞIKLIK"). Harita doğru, madde toprak olayı değil. | toprak:false (olay kronolojide kalır). |
| KRONOLOJI_SINIR_DOGU_500_1281[71] m-002184 | 0646-01-01 | yamato | D | Osaka zinciri 645-01-01 (yıl) ile 646-01-01 (gün) iki yamato dilimi; sahip değişmiyor, yamato gövdesi değişimi görünmüyor. Kaynak Nihon Shoki Taika 1/12/9 (645). | Düzeltme gerekmez; dilimler tek yamato diliminde birleştirilebilir (isteğe bağlı). |
| KRONOLOJI_SINIR_DOGU_500_1281[72] m-001698 | 0536-06-05 | yamato | D | Hakata iki yamato dilimi (536-01-01 yıl, 536-06-05 gün); sahip aynı, gövde değişmez. | Düzeltme gerekmez. |
| KRONOLOJI_SINIR_DOGU_500_1281[85] m-001670 | 0532-01-01 | silla | D | Zincir doğru (Gimhae gaya-konfederasyonu → silla 532-01-01). Silla gövdesinde -753 km² (başka kırılma/petek yan etkisi) yön ters gösteriyor. | Düzeltme gerekmez. |
| KRONOLOJI_SINIR_DOGU_500_1281[88] m-001705 | 0538-01-01 | baekje | D | Zincir doğru (Sabi baekje 538-01-01'den başlıyor; başkent taşıma). Baekje gövdesi -20 km²: tek yerleşim, eşik altı. | Düzeltme gerekmez. |
| KRONOLOJI_SINIR_DOGU_500_1281[90] m-007499 | 1270-11-17 | sambyeolcho-rejimi | C | Jeju zincirinde sambyeolcho-rejimi dilimi yok (goryeo 1105-1273-07-13); devletler.js'te rejim künyesi var (f 1270-06-20, t 1273-05-16, boya_gerekli). Olay kaynaklı (Goryeosa 26). | Jeju'ya goryeo → sambyeolcho-rejimi 1270-11-17 dilimi ekle (Gregoryen +7 gün dikkat; atlas Jülyen). |
| KRONOLOJI_SINIR_DOGU_500_1281[91] m-007534 | 1273-05-16 | goryeo | C | Aynı zincir eksikliği: sambyeolcho'dan Goryeo'ya dönüş 1273-05-16 haritada yok; zincirde goryeo 1273-07-13'e dek tek parça. | goryeo → sambyeolcho (→1273-05-16) → goryeo (→1273-07-13) dilimleri; 1273-07-13 yuan günü ayrıca kaynak kontrolü. |
| KRONOLOJI_SINIR_ADALAR_DOGU_ASYA[11] m-016427 | 1891-01-01 | meiji-japonya | D | Zincir doğru (Iwo Jima __BOSLUK__ → meiji-japonya 1891-01-01, kasıtlı devletsiz boşluk); ada çok küçük, gövde farkı -4 km² eşiğin altında. | Düzeltme gerekmez. |
| KRONOLOJI_SINIR_ADALAR_DOGU_ASYA[13] m-018496 | 1945-09-02 | sovyet-rusya | A | Zincir doğru (Kunashiri meiji → sovyet-rusya 1945-09-02; Sovyet gövdesi +38244). devlet=kazanan, tur toprak-kayip: yön ters kalıyor. | Düzeltme gerekmez; ölçüt tür/kazanan uyumsuzluğu. |
| KRONOLOJI_SINIR_ADALAR_DOGU_ASYA[17] m-018720 | 1968-06-26 | japonya-devleti | A | Zincir doğru (Chichijima/Iwo Jima abd → japonya-devleti 1968-06-26; japonya +522 artış doğru yönde). Karar abd tarafındaki başka bir değişime takılmış (araç taraf seçimi). | Düzeltme gerekmez. |
