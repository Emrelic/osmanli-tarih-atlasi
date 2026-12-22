# Olay-harita uyum incelemesi: İngiltere / ABD (22 Aralık 2026)

Girdi: `ingiltere-abd.tsv`, hukum=UYUMSUZ, 39 satır. Yöntem: madde metni + data/yerlesimler*.js `s:`/`isg:` zincirleri okundu (harita okunmadı; devletler_harita.js yok). Veriye yazılmadı.

## Sınıf sayıları
- A ÖLÇÜT-ALARMI: 33
- B MADDE-GÜNÜ-YANLIŞ: 0
- C HARİTA-HATASI-MUHTEMEL: 1
- D MOTOR-PETEK-YAN-ETKİSİ: 3
- E ÖLÇÜLEMEDİ: 2

Genel bulgular:
1. ABD Bağımsızlık Savaşı işgal/tahliye maddeleri (8 satır) yerleşimlerde `isg:[{f,t,d:"ingiltere"}]` ile tutuluyor (ör. Savannah isg 1778-12-29..1782-07-11, Wilmington 1781-01-28..1781-11-18); `s:` zinciri ABD'de kalıyor, gövde değişmez. Araç `isg:` görmez. Haritada işgal gösterimi isg ile doğru.
2. `odak_yer` ülke/başkent adı olan maddelerde (Britanya, Mısır, Paris, Moskova, Philadelphia) yakınlık ölçütü saçma uzaklık verir: Rodezya, Sudan, Fransa-Kamerun, Rusya, BC-Kanada. Düzeltme: odak_yer olay yerine (Salisbury/Bulawayo, Hartum, Duala/Yaunde, Victoria/Vancouver...).
3. Sınır tarifi/onay/teyit antlaşmaları toprak devri değil (1885, 1890, 1894, 1913, 1919, 1922, 1825, 1842 vb.); `toprak:true` ama gövde değişmesi beklenmez.
4. `toprak-kazanc`/`toprak-kayip` etiketi ile taraf eşlemesi ters: Sarawak, Mariana, Kunashiri, Ogasawara, Kerkük/Altınköprü, Delhi.

## Satır tablosu
anahtar | gün | devlet | sınıf | gerekçe | öneri

KRONOLOJI_SINIR_AFRIKA[1] m-017697 | 1922-07-20 | fransiz-kamerun-mandasi | A | Mandate onayı; Yaunde zinciri 1916-02-16..1922-07-20 fransa-cumhuriyet, kırılma var. Uyumsuzluk yalnız 3 odak yerden ilkinin uzaklığı (631 km) | odak_yer'e Duala'yı öne al; araç çok-odak desteklesin
KRONOLOJI_SINIR_AFRIKA[4] m-017750 | 1923-09-12 | ingiliz-guney-rodezya | A | Alan farkı 18779 km2, kayma 19 gün; odak_yer "Britanya" yanlış eşleşmiş (5028 km) | m-017750 odak_yer: Salisbury (Harare)/Bulawayo
KRONOLOJI_SINIR_AFRIKA[6] m-016575 | 1899-01-19 | ingiliz-sudani | A | Alan 1,75 milyon km2 değişiyor; odak_yer "Mısır" ülke adı, 705 km | odak_yer: Hartum/Omdurman
KRONOLOJI_SINIR_AFRIKA[8] m-016897 | 1913-03-11 | almanya | A | Nijerya-Kamerun sınır tarifi (Yola-deniz), devir yok; gövde değişmez | toprak:true yerine sınır tarifi türü; ölçüt dışı bırak
KRONOLOJI_SINIR_AFRIKA[9] m-017105 | 1916-02-18 | fransa-cumhuriyet | A | Alan +183999 km2 kayma 0; yalnız odak "Paris" 654 km | odak_yer: Mora/Duala
KRONOLOJI_SINIR_AFRIKA[10] m-017478 | 1919-07-10 | fransa-cumhuriyet | A | Milner-Simon, gövde değişti (4761 km2, -12 gün); odak "Paris" | odak_yer: Duala/Yaunde
KRONOLOJI_SINIR_AFRIKA[13] m-016327 | 1885-04-01 | almanya | A | Nüfuz alanı sözleşmesi, mülkiyet devri yok | toprak:true gözden geçir
KRONOLOJI_SINIR_AFRIKA[21] m-016969 | 1914-08-07 | ingiltere | A | Lomé işgali; Togo yerleşimleri isg: kaydıyla (ör. data/yerlesimler_afrika2.js:548 isg 1914-08-26..1919-06-28 ingiltere); Lomé adlı yerleşim kaydı bulunamadı | isg zinciri doğru; Lomé kaydı adı ara, yoksa beyan
KRONOLOJI_SINIR_AFRIKA[22] m-016983 | 1914-08-26 | alman-togo | A | Ortak İngiliz-Fransız yönetimi isg: ile tutuluyor (isg f=1914-08-26 tam gün) | düzeltme gerekmez
KRONOLOJI_SINIR_ASYA[44] m-014796 | 1816-03-04 | ingiliz-hindistani | A | Sugauli, alan -93 km2; odak Leh/Katmandu olayın yeri değil | odak_yer: Almora/Kumaon
KRONOLOJI_SINIR_ASYA[51] m-015717 | 1860-11-01 | ingiliz-hindistani | E | Terai iadesi Nepal'e; odak Gorakhpur (zincir 1801-1947 ingiliz-hindistani) iade bölgesi değil; iade edilen yerleşimlerin zincirine bakılmadı | Banke/Bardiya/Kailali yerleşimlerinin 1860 kırılmasını ara (bulunmadı/denenmedi ayrı)
KRONOLOJI_SINIR_ASYA[64] m-016418 | 1890-08-27 | ingiliz-hindistani | A | Sikkim-Tibet sınır tarifi, devir yok | ölçüt dışı
KRONOLOJI_SINIR_ASYA[70] m-016480 | 1894-08-23 | ingiliz-hindistani | A | Burma-Çin sınır tarifi; Bhamo zinciri 1885-11-28 ingiliz-hindistani, değişim yok | ölçüt dışı
KRONOLOJI_SINIR_ASYA[79] m-016579 | 1899-03-19 | ingiltere | A | Yeni Toprakların kara sınırı tespiti, yeni devir değil; alan değişti (30325, +21 gün) ama 1733 km uzak | odak_yer: Shenzhen sınırı/Yeni Topraklar
KRONOLOJI_SINIR_ASYA[84] m-016763 | 1909-07-09 | siyam-chakri | D | Kedah zincirinde 1909-07-10 ingiliz-malaya kırılması var (1 gün fark); petek alan farkı -32 km2 | düzeltme yok
KRONOLOJI_SINIR_ASYA[93] m-017488 | 1919-08-08 | afganistan | A | Sınırın kabulü, devir yok | ölçüt dışı
KRONOLOJI_SINIR_ASYA[95] m-017684 | 1922-02-06 | afganistan | A | Torham sırtı küçük şerit, petek çözünürlüğünün altında; yürürlük/onay | ölçüt dışı
KRONOLOJI_SINIR_AMERIKA[1] m-014954 | 1825-02-28 | rusya | A | 141. meridyen sınır tarifi, devir yok; odak Moskova | ölçüt dışı
KRONOLOJI_SINIR_AMERIKA[2] m-015352 | 1842-08-09 | abd | A | Webster-Ashburton sınır kesinleşmesi; alan -20 km2 | ölçüt dışı
KRONOLOJI_SINIR_AMERIKA[12] m-015991 | 1871-07-20 | kanada | A | Alan +519484 km2, kayma 0; odak "Britanya" yanlış (3452 km) | odak_yer: Victoria (BC)
KRONOLOJI_SINIR_AMERIKA[23] m-013929 | 1776-09-15 | ingiltere | A | New York işgali isg: ile; s: abd/ingiltere gövdesi sabit | isg tür; ölçüt isg okusun
KRONOLOJI_SINIR_AMERIKA[24] m-014032 | 1783-11-25 | abd | A | Tahliye = isg bitişi, s: zinciri zaten abd | aynı
KRONOLOJI_SINIR_AMERIKA[25] m-013937 | 1777-09-26 | ingiltere | A | Philadelphia işgali isg tür | aynı
KRONOLOJI_SINIR_AMERIKA[27] m-013977 | 1780-05-12 | ingiltere | A | Charleston işgali isg tür | aynı
KRONOLOJI_SINIR_AMERIKA[28] m-014014 | 1782-12-14 | abd | A | Tahliye = isg bitişi | aynı
KRONOLOJI_SINIR_AMERIKA[30] m-014010 | 1782-07-11 | abd | A | Savannah isg 1778-12-29..1782-07-11 tam gün uyumlu | aynı
KRONOLOJI_SINIR_AMERIKA[31] m-013985 | 1781-01-28 | ingiltere | A | Wilmington isg 1781-01-28 uyumlu; araç -27 gün başka kırılmayı yakaladı | aynı
KRONOLOJI_SINIR_AMERIKA[32] m-013994 | 1781-11-18 | abd | A | Wilmington isg bitişi 1781-11-18 uyumlu | aynı
KRONOLOJI_SINIR_NOKTA2[26] m-015632 | 1857-09-21 | ingiliz-hindistani | A | Delhi 1803'ten beri ingiliz-hindistani; zincir kırılması 1857-09-21 var (k:1). toprak-kayip yönü Bâbürlü açısından, araç ters okuyor | tür/taraf eşlemesi
KRONOLOJI_SINIR_HALEF_1923_2000[62] m-018521 | 1946-07-01 | sarawak-tac-kolonisi | A | Kuching zinciri 1841-09-24..1946-07-01 sarawak-brooke, kırılma var; alan negatif = Brooke kaybı | araç tarafı ters varsayıyor
KRONOLOJI_SINIR_HALEF_1923_2000[276] m-018798 | 1986-11-03 | abd | A | Vesayet sonu Commonwealth; ABD kazancı, araç vesayet alanını ABD'den düşüyor (-1502) | taraf eşlemesi
KRONOLOJI_SINIR_ONCE1281_GERIYE[358] m-017179 | 1917-01-01 | ingiltere | D | Remle zincirinde 1917-01-01 ingiltere kırılması var (data/yerlesimler*.js, Remle (Ramla)); tek küçük petek, gövde farkı 0 | zincir doğru
KRONOLOJI_SINIR_ONCE1281_GERIYE[363] m-017180 | 1917-01-01 | osmanli | D | Aynı Remle kırılması (kaynakta gün yok, yıl); zincirde 1516-1917 Osmanlı dilimi okunamadı, bakılmadı | Remle s: 1516-1917 osmanli dilimini doğrula
KRONOLOJI_SINIR_ONCE1281_GERIYE[390] m-004814 | 1076-01-01 | ingiltere | E | Canterbury 1076 başlangıç: zincir ayrıntısı (wessex 0825-0927 sonrası) okunmadı; "öncesi belirsiz" beyanlı yerleşim künyesi | Canterbury s: 927-1076 dilimini kontrol et
KRONOLOJI_SINIR_KARAYIP_ADALAR[0] m-012242 | 1627-01-01 | fransa | C | Madde "Basseterre bu tarihten itibaren Fransız gösterilir" diyor; ama Basseterre zinciri 1713-07-13 ingiltere ile başlıyor (kur 1713), 1627-1713 Fransız dilimi YOK | Basseterre s:'e 1627..1713 fransa dilimi (kaynaklı) ekle; ya da madde metnini düzelt. Bulunamadı: dilimi yazan yerlesimler kaydı
KRONOLOJI_SINIR_ADALAR_DOGU_ASYA[13] m-018496 | 1945-09-02 | sovyet-rusya | A | Kunashiri zinciri 1945-09-02 meiji->sovyet-rusya, kırılma tam gün var; araç tür toprak-kayip + Sovyet kazancını ters okudu | taraf eşlemesi
KRONOLOJI_SINIR_ADALAR_DOGU_ASYA[17] m-018720 | 1968-06-26 | japonya-devleti | A | Ogasawara iadesi, Chichijima zinciri 1945-09-02 sonrası; alan +522 uyum, abd için ters okuma | taraf eşlemesi
OLAYLAR_LAB19_2S_P6[24] m-017352 | 1918-10-25 | ingiltere | A | Kerkük: tür toprak-kayip, taraflar [ingiltere, osmanli]; ingiltere kazandığı halde "kayıp" varsayıldı. Not: Kerkük zincirinde 1918-05-07 kırılma (maddenin 1918-10-25 gününden farklı), kaynaklarına bakılmadı | Kerkük 1918 gününü Mayıs/Ekim işgali olarak ayrı doğrula
OLAYLAR_LAB19_2S_P6[25] m-017366 | 1918-10-31 | ingiltere | A | Altınköprü: aynı ters-yön sorunu | aynı
