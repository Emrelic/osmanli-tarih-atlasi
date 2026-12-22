# OLAY-HARİTA UYUM — EMRELİC incelemesi (22 Aralık 2026)

Damga: **KOŞU ÖNCESİ** (harita verisi son koşu çıktısıdır; yeni koşu bu gece iner). Veriye yazılmadı.
Yöntem: `arac/olay_harita_uyum.py` (modelsiz) → UYUMSUZ satırları Sonnet ajanı madde metni + araç notuyla sınıflandırdı.
Sınıflar: **A** gerçek harita hatası · **B** madde günü/yeri yanlış · **C** motor/petek yan etkisi · **D** ölçüt yanlış alarmı. `?` = emin değil.
**Sınır:** sınıflandırma haritadaki gövdeyi yeniden ölçmedi; A/C ayrımı için ilgili yerleşim zinciri ve petek ayrıca bakılmalı. Kaynaklar okunmadı.

## Özet

| Grup | Madde | Uyumlu | Uyumsuz | Ölçülemedi | A | B | C | D |
|---|---|---|---|---|---|---|---|---|
| grup1 | 1055 | 124 | 26 | 905 | 3 | 17 | 0 | 6 |
| grup2 | 321 | 202 | 34 | 85 | 1 | 20 | 1 | 12 |
| grup3 | 171 | 128 | 28 | 12 | 6 | 11 | 0 | 11 |

## Bulgular (araç ve veri için)

1. **Osmanlı ölçülemedi (904 madde):** Osmanlı sınırı `devletler_harita.js`'te değil `donemler.js` petek sisteminde; araç yalnız birincisini okur. Grup 1'in en büyük parçası bu denetimde yok — aracın `donemler.js`'i de okuması gerekir (HAVVA).
2. **Araç yön hatası (D):** `taraflar[0]` kaybeden sanılıyor; LAB19_2S_P6 satırlarında o kazanan taraf (Hicaz, Yunanistan, İngiltere büyümüş, harita doğru). `toprak-kayip` için ilgili taraf kaybeden olmalı.
3. **Yer tutucu gün (B):** B satırlarının çoğu `YYYY-01-01` (Besni, Alaşehir, Sivrihisar, Palu, Harput, Ereğli, Remle…). Bu satırlarda ±30 gün ölçütü uygulanamaz; gün kaynakla düzeltilmeli (Remle: maddenin kendi notu 15 Kasım 1917).
4. **Sicilya 440 serisi (7 satır):** devlet `__BOSLUK__`; batı-roma gövdesi −120518 km² azalmış, yön doğru görünüyor — araç `__BOSLUK__`'u ters değerlendirmiş olabilir (doğrulanmadı).
5. **Gerçek harita hatası adayları (A?):** Tebriz 1054-04-12, Humus 1090-03-06, Sâve Savaşı 1119-09-10 (grup 1); Kudüs 638 (grup 2: değişim 22 gün önce, 9217 km uzakta); grup 3'te 6 madde. Hepsi yerleşim zinciri/petek kontrolü ister.
6. **Ölçülemeyen 84 Roma satırı:** `roma-cumhuriyeti` (45) ve `roma-imp` (39) — gerekçe tablosunda yazılı değil; muhtemelen M.Ö. tarihler.
7. **Araç yaması:** yıl 1'e yakın tarihte `date out of range` çöküşü giderildi (`olay_harita_uyum.py`).

## Grup 1 — Osmanlı, Büyük Selçuklu, Anadolu Selçuklu, beylikler (Osmanlı ölçülemedi)

| Madde anahtarı | Sınıf | Özet | Gerekçe |
|---|---|---|---|
| KRONOLOJI_SINIR_ONCE1281_YERLESIM_ASYA_IRAN[6] | A? | Tebriz 1054-04-12: Revvâdî'den Selçuklu hâkimiyetine (Tuğrul Bey) | Gün gerçek, olay doğru; Revvâdî-Selçuklu gövdesi değişmemiş. Revvâdî tabi emirlik boyası/Tebriz petek kaydı eksik olabilir; yerleşim ve dönem kaydına bakılmalı. |
| KRONOLOJI_SINIR_ONCE1281_GERIYE[14] | B | Sivrihisar 1074-01-01: Bizans'tan Selçuklu'ya (yıl düzeyi) | Gün yer tutucu (YYYY-01-01, yıl düzeyi); harita değişimi yıl içinde başka güne düşebilir, ±30 gün ölçütü anlamsız. Değişim olay yerinden 327 km uzakta (Bizans). |
| KRONOLOJI_SINIR_ONCE1281_GERIYE[69] | B? | Artvin, Tûs, Zerenc 1157-02-13: Büyük Selçuklu hâkimiyeti sona erdi, devralan belirsiz | Sencer'in ölümü 1157 Mayıs'a düşer; 13 Şubat günü ve Artvin'in Büyük Selçuklu sayılması şüpheli (kaynak okunmadı). Birbirinden uzak üç yer tek maddede; gün/yer doğrulanmalı. |
| KRONOLOJI_SINIR_ONCE1281_GERIYE[75] | B | Palu 1234-01-01: Artuklu'dan Anadolu Selçuklu'ya | Gün yer tutucu (YYYY-01-01, yıl düzeyi); harita değişimi yıl içinde başka güne düşebilir, ±30 gün ölçütü anlamsız. Aynı olayın Harput kaydı (m-006886) ile eşleşir; Palu küçük petek. |
| KRONOLOJI_SINIR_ONCE1281_GERIYE[123] | B | Alaşehir 1075-01-01: Bizans'tan Büyük Selçuklu'ya | Gün yer tutucu (YYYY-01-01, yıl düzeyi); harita değişimi yıl içinde başka güne düşebilir, ±30 gün ölçütü anlamsız. Devlet kimliği de Anadolu Selçuklu olmalı mı kontrol edilmeli (TDV 1075/76 Süleyman Şah). |
| KRONOLOJI_SINIR_ONCE1281_GERIYE[124] | B | Alaşehir 1098-01-01: Anadolu Selçuklu'dan Bizans'a | Gün yer tutucu (YYYY-01-01, yıl düzeyi); harita değişimi yıl içinde başka güne düşebilir, ±30 gün ölçütü anlamsız. Haçlı Seferi sonrası Bizans geri alışı yıl düzeyinde. |
| KRONOLOJI_SINIR_ONCE1281_GERIYE[126] | B? | Bolu, Safranbolu 1196-01-01: Bizans'tan Anadolu Selçuklu'ya | Gün yer tutucu (YYYY-01-01, yıl düzeyi); harita değişimi yıl içinde başka güne düşebilir, ±30 gün ölçütü anlamsız. Yön/devlet de sorgulanmalı: bölge o tarihte Bizans/Danişmend karışık; kaynak okunmadı. |
| KRONOLOJI_SINIR_ONCE1281_GERIYE[130] | B | Ereğli (Konya) 1077-01-01: Bizans'tan Büyük Selçuklu'ya | Gün yer tutucu (YYYY-01-01, yıl düzeyi); harita değişimi yıl içinde başka güne düşebilir, ±30 gün ölçütü anlamsız. |
| KRONOLOJI_SINIR_ONCE1281_GERIYE[136] | B? | Akşehir 1097-07-01: Anadolu Selçuklu hâkimiyeti başladı (öncesi belirsiz) | Gün 1 Temmuz 1097 Dorylaion yenilgisine denk gelir; Selçuklu kaybı olmuş (harita -21031 km²). Madde yönü/günü hatalı görünüyor; kaynak okunmadı. |
| KRONOLOJI_SINIR_ONCE1281_GERIYE[143] | A? | Humus 1090-03-06: Büyük Selçuklu hâkimiyeti başladı (öncesi belirsiz) | Gün hassasiyetli ama haritada hiçbir gövde değişmemiş; Humus petek küçük/komşuya emilmiş olabilir (C olabilir). Yerleşim noktası ve dönem sahibi kontrol edilmeli. |
| KRONOLOJI_SINIR_ONCE1281_GERIYE[152] | B | Besni 1084-01-01: Bizans'tan Anadolu Selçuklu'ya | Gün yer tutucu (YYYY-01-01, yıl düzeyi); harita değişimi yıl içinde başka güne düşebilir, ±30 gün ölçütü anlamsız. |
| KRONOLOJI_SINIR_ONCE1281_GERIYE[153] | B | Besni 1097-01-01: Anadolu Selçuklu hâkimiyeti sona erdi | Gün yer tutucu (YYYY-01-01, yıl düzeyi); harita değişimi yıl içinde başka güne düşebilir, ±30 gün ölçütü anlamsız. |
| KRONOLOJI_SINIR_ONCE1281_GERIYE[156] | B | Besni 1155-01-01: Anadolu Selçuklu'dan Zengî Halep'e | Gün yer tutucu (YYYY-01-01, yıl düzeyi); harita değişimi yıl içinde başka güne düşebilir, ±30 gün ölçütü anlamsız. |
| KRONOLOJI_SINIR_ONCE1281_GERIYE[358] | B | Remle 1917-01-01: Osmanlı'dan İngiltere'ye | Gün yer tutucu; ic_not gerçek günü 15 Kasım 1917 diyor ama akademik kaynak okunmamış. Ölçüt günü olaydan 10 ay uzak. |
| KRONOLOJI_SINIR_ONCE1281_GERIYE[363] | B | Remle 1917-01-01: Osmanlı hâkimiyeti sona erdi | Aynı Remle olayının eşi; 1917-01-01 yer tutucu, gerçek gün 15 Kasım 1917. |
| KRONOLOJI_SINIR_ONCE1281_GERIYE[415] | B | Kadıköy 1352-01-01: Osmanlı hâkimiyetine girdi | Yıl yer tutucu; alıntı 1352'de Venedik-Ceneviz savaşını anlatıyor, Osmanlı'ya geçişi göstermiyor; devlet/yıl doğrulanmalı. |
| OLAYLAR_ORTACAG_IRAN_TURAN[111] | A? | Sâve Savaşı 1119-09-10: Sencer Mahmud'u yendi, Rey/Mâzenderan vb. aldı | Gün kaynaklı; tür 'savas' ama metin toprak devri veriyor. Büyük Selçuklu ve Irak Selçuklu gövdeleri değişmemiş: Rey, Kümis, Damgan ilhakı haritada görünmüyor olabilir. |
| OLAYLAR_ORTACAG_IRAN_TURAN[145] | B? | Tekiş Rey yakınında II. Tuğrul'u yendi, Irak Selçuklu sona erdi (1194-01-01) | Günü yer tutucu; gerçek gün Mart 1194 (kaynak okunmadı). Harizmşah değişimi 420 km uzakta; olay yeri Rey ile uyuşmuyor. |
| OLAYLAR_ORTACAG_ANADOLU_KAFKASYA[42] | D? | Melik Muhammed Kayseri'de öldü; Danişmendliler üç kola bölündü (1143-12-06) | Tek devlet içinde kol ayrılması; kollar ayrı devlet kimliği değilse gövde değişmez. Kol devletleri tanımlıysa A olur; tanım kontrol edilmeli. |
| OLAYLAR_ORTACAG_ANADOLU_KAFKASYA[88] | B | Harput 1234-01-01: Artuklu'dan Anadolu Selçuklu'ya | Gün yer tutucu (YYYY-01-01, yıl düzeyi); harita değişimi yıl içinde başka güne düşebilir, ±30 gün ölçütü anlamsız. Kaynakta 631/1234; gün yok. |
| OLAYLAR_ORTACAG_BEKLEYEN_ACIK[70] | B | Hemedan 1047-06-28: Kinkever teslim, Hemedan doğrudan Selçuklu'ya | Tür toprak-kayip/azalis yazılı ama olay Selçuklu için kazanç; tür/yön yanlış. Kayıp taraf (Kâkûyîler) belirtilmemiş. |
| OLAYLAR_LAB19_2S_P6[15] | D | Cidde 16 Haziran 1916 Şerif Hüseyin isyancılarının eline geçti | taraflar[0]=hicaz-kralligi kazanan; araç onu kaybeden sandı. Hicaz +24455 km² arttı: harita olayla uyumlu, yön beklentisi yanlış. |
| OLAYLAR_LAB19_2S_P6[16] | D | Tâif 17 Eylül 1916 Hicaz isyancılarının eline geçti | taraflar[0]=hicaz-kralligi kazanan; Hicaz +22322 km² arttı. Araç yönü ters aldı, harita doğru. |
| OLAYLAR_LAB19_2S_P6[23] | D | Missolonghi 14 Mayıs 1829 Osmanlı garnizonlarınca boşaltıldı | taraflar[0]=yunanistan kazanan; Yunanistan +2939 km². Araç yönü ters; harita uyumlu. |
| OLAYLAR_LAB19_2S_P6[24] | D | Kerkük 25 Ekim 1918 İngiliz işgali | taraflar[0]=ingiltere kazanan; İngiltere +7802 km². Araç yönü ters; harita uyumlu. |
| OLAYLAR_LAB19_2S_P6[25] | D | Altınköprü 31 Ekim 1918 İngiliz işgali | taraflar[0]=ingiltere kazanan; İngiltere +8945 km². Araç yönü ters; harita uyumlu. |

## Grup 2 — Bizans/Roma, Batı Roma, Latin, Trabzon, İznik, Epir, Kefe, Atina ve ilgililer

| Madde anahtarı | Sınıf | Özet | Gerekçe |
|---|---|---|---|
| KRONOLOJI_SINIR_KOMSU[27] | B | Milutin Debre/Kırçova/Porečie'yi aldı, 1283-01-01 | Gün yer tutucu (yıl düzeyi); kaynak (Popović-Zervan) bölgelerin alımını 1284 diyor, TDV 1283. Gün kesin değil, ±30 gün penceresi tutmaz. |
| KRONOLOJI_SINIR_ONCE1281_GERIYE[14] | B | Sivrihisar Bizans'tan Selçuklu'ya, 1074-01-01 | Kaynakta yalnız "1074'te"; gün yer tutucu ve [gün teyitsiz] notlu. Bizans gövde değişimi 327 km uzakta başka bir yerde; gerçek gün bilinmeden ölçü anlamsız. |
| KRONOLOJI_SINIR_ONCE1281_GERIYE[71] | B? | Divriği Bizans hâkimiyeti sona erdi, 1068-03-13 | Gün belirli görünüyor ama devralan belirsiz ve f 1000 ufuk işareti; bu gün başka bir olaydan gelmiş olabilir. Kaynak metin tam okunmadı; gün kaynağı doğrulanmalı. |
| KRONOLOJI_SINIR_ONCE1281_GERIYE[117] | B | Sisam Bizans'a döndü (sahibi belirsiz), 1093-01-01 | BEYANLI BOŞLUK; tarih yıl düzeyi yer tutucu, küçük ada. Gövde değişimi petek/gün uyuşmazlığıyla görünmüyor; gün yok. |
| KRONOLOJI_SINIR_ONCE1281_GERIYE[119] | B | Sisam Latin hâkimiyeti sona erdi, 1225-01-01 | TDV yalnız "1205-1225" yıl veriyor; gün yer tutucu, devralan belirsiz. Yıl düzeyinde ±30 gün ölçütü uygulanamaz. |
| KRONOLOJI_SINIR_ONCE1281_GERIYE[123] | B | Alaşehir Bizans'tan Büyük Selçuklu'ya, 1075-01-01 | TDV 1075 veya 1076 diyor; gün yer tutucu, tek şehir. Haritadaki kırılma başka güne düşüyor olabilir. |
| KRONOLOJI_SINIR_ONCE1281_GERIYE[124] | B | Alaşehir Selçuklu'dan Bizans'a, 1098-01-01 | Haçlı Seferi sonrası 1098 yıl düzeyi; gün yer tutucu, tek şehir değişimi gövdede görünmüyor. |
| KRONOLOJI_SINIR_ONCE1281_GERIYE[126] | B | Bolu, Safranbolu Selçuklu'ya geçti, 1196-01-01 | BEYANLI YAKLAŞIKLIK; yıl düzeyi yer tutucu gün, iki küçük yerleşim; ±30 gün penceresi anlamsız. |
| KRONOLOJI_SINIR_ONCE1281_GERIYE[130] | B | Ereğli (Konya) Bizans'tan Büyük Selçuklu'ya, 1077-01-01 | Yıl düzeyi (TDV "1077'de başlayan hâkimiyet"), gün yer tutucu; POSTIT-228 ile Büyük Selçuklu beyanlı. Tek şehir gövdede görünmüyor. |
| KRONOLOJI_SINIR_ONCE1281_GERIYE[132] | B | Silifke Bizans'tan Rupenîler'e, 1175-01-01 | TDV aralık veriyor (III. Rupen 1175-1187); gün yer tutucu, aralığın ilk günü. Tek şehir, gövde farkı yok. |
| KRONOLOJI_SINIR_ONCE1281_GERIYE[137] | B | Rize Bizans hâkimiyeti sona erdi, 1098-01-01 | Devralan belirsiz; TDV "Malazgirt sonrası bir süre" diyor, gün/yıl yer tutucu. Ölçüt anlamsız. |
| KRONOLOJI_SINIR_ONCE1281_GERIYE[151] | B | Hısn-ı Mansûr Bizans'tan çıktı (Selçuklu), 1066-01-01 | TDV yalnız "1066'da"; gün yer tutucu, devralan belirsiz tek şehir. Gövde değişmemesi gün uyuşmazlığından olabilir. |
| KRONOLOJI_SINIR_ONCE1281_GERIYE[152] | B | Besni Bizans'tan Selçuklu'ya, 1084-01-01 | TDV "bir asır kadar" yaklaşıklık; BEYANLI YAKLAŞIKLIK, gün yer tutucu. Ölçüt uygulanamaz. |
| KRONOLOJI_SINIR_ONCE1281_GERIYE[256] | B | Tosya Bizans hâkimiyeti sona erdi, 1082-06-01 | Ay düzeyi gün (1'e genişlemiş), devralan belirsiz, BEYANLI YAKLAŞIKLIK. Gün makul değil, ±30 gün tutmaz. |
| KRONOLOJI_SINIR_ONCE1281_GERIYE[414] | B | Kadıköy Bizans hâkimiyeti sona erdi, 1402-07-28 | Gün Ankara Savaşı gününden alınmış, Kadıköy'e özgü tarih yok (BOŞLUK BEYANI). Haritada Bizans 3334 km² artıyor (Süleyman Çelebi/1403 geri verişleri?) yani yön ters; madde yönü/günü hatalı. |
| KRONOLOJI_SINIR_ONCE1281_GERIYE[415] | B | Kadıköy Osmanlı hâkimiyetine girdi, 1352-01-01 | Yıl düzeyi gün; TDV 1352 atlı birlik gönderdiğini söylüyor, kesin hâkimiyet değil. Tek yerleşim, gün yer tutucu. |
| KRONOLOJI_SINIR_BENELUX[2] | D | Tournai'de Roma Turnacum yerleşimi, 0001-01-01 | Toprak değişimi değil, yerleşim doğuşu; gün yer tutucu (MS 1. yy). tur=kurulus için gövde değişimi beklentisi yanlış. |
| KRONOLOJI_SINIR_BENELUX[4] | D | Maastricht'te Mosa köprüsü ve Traiectum ad Mosam, 0050-01-01 | Yerleşim/köprü kuruluşu, devlet toprak değişimi değil; gün yer tutucu. Ölçüt yanlış alarmı. |
| KRONOLOJI_SINIR_ANTIK_ROMA[6] | D | Kudüs Theodosius'un ölümüyle Doğu Roma payına düştü, 395-01-17 | Olay imparatorluğun bölünmesi (Batı/Doğu); 1,08 milyon km² değişim var ama Kudüs'ten 9004 km uzakta (Batı ucu). Yakınlık ölçütü bölünme olayı için yanlış alarm. |
| KRONOLOJI_SINIR_ANTIK_ROMA[15] | C? | Sâsânîler Kudüs'ü işgal etti, 614-01-01 | Gün yer tutucu (yıl), Sasani gövdesi 1646 km² değişmiş ama 6780 km uzakta. Kudüs petek küçük; ayrıca gün doğrulanmamış. Hangi yerleşimin değiştiği ölçülmeli. |
| KRONOLOJI_SINIR_ANTIK_ROMA[16] | B | Herakleios Kudüs'ü geri aldı, 629-01-01 | Gün yer tutucu (yıl); Bizans 22886 km² değişmiş (büyük olasılıkla Mısır, 629 Haziran) ama 9059 km uzakta. Kudüs için ayrı gün bulunmalı. |
| KRONOLOJI_SINIR_ANTIK_ROMA[17] | A? | Hz. Ömer Kudüs'ü teslim aldı, 638-01-23 | Gün 638'e özgü, BOSLUK bekleniyor; değişim 22 gün önce ve 9217 km uzakta. Kudüs'ün Bizans'tan düşüp boşluğa geçtiği haritada bu günde görülmüyor; dönem sınırı kontrol edilmeli. |
| KRONOLOJI_SINIR_ANTIK_ROMA[24] | D? | Vandallar Sicilya'yı aldı, Sirakuza, 440-01-01 | Devlet __BOSLUK__; batı-roma gövdesi -120518 km² (yön doğru) ama araç boşluk devletini ters değerlendiriyor. Gün yer tutucu. Alarmın yön mantığı doğrulanmalı. |
| KRONOLOJI_SINIR_ANTIK_ROMA[25] | D? | Vandallar Sicilya'yı aldı, Messina, 440-01-01 | Sirakuza ile aynı: devlet __BOSLUK__, batı-roma -120518 km² azalış doğru yönde; yön ters alarmı araç artefaktı olabilir. Gün yıl düzeyi. |
| KRONOLOJI_SINIR_ANTIK_ROMA[264] | D? | Vandallar Sicilya'yı aldı, Palermo/Trapani, 440-01-01 | Aynı: __BOSLUK__ devleti, gövde azalışı doğru yönde. Araç yön hesabı doğrulanmalı. |
| KRONOLOJI_SINIR_ANTIK_ROMA[265] | D? | Vandallar Sicilya'yı aldı, Mazara del Vallo, 440-01-01 | Aynı: __BOSLUK__ devleti, gövde azalışı doğru yönde; yıl düzeyi gün. |
| KRONOLOJI_SINIR_ANTIK_ROMA[266] | D? | Vandallar Sicilya'yı aldı, Taormina, 440-01-01 | Aynı: __BOSLUK__ devleti, gövde azalışı doğru yönde; yıl düzeyi gün. |
| KRONOLOJI_SINIR_ANTIK_ROMA[267] | D? | Vandallar Sicilya'yı aldı, Katanya, 440-01-01 | Aynı: __BOSLUK__ devleti, gövde azalışı doğru yönde; yıl düzeyi gün. |
| KRONOLOJI_SINIR_ANTIK_ROMA[268] | D? | Vandallar Sicilya'yı aldı, Akragas, 440-01-01 | Aynı: __BOSLUK__ devleti, gövde azalışı doğru yönde; yıl düzeyi gün. |
| KRONOLOJI_SINIR_ANTIK_BIZANS_KOMSU[9] | B | Şehrbaraz İskenderiye'den çekildi, Mısır Bizans'a döndü, 629-01-01 | Madde Bizans için kayıp (azalis) yazılmış ama Mısır Bizans'a geri dönüyor: tür/yön ters (kazanç olmalı). Gün de ay düzeyi (Haziran 629) yer tutucu. |
| OLAYLAR_2S_0919[87] | B? | Berat Bizans'tan Sırp eline geçti (Duşan), 1343-01-01 | Nicol "1343'e dek düşmüş olabilir" diyor: gün/yıl belirsiz yer tutucu. Madde devleti boş, gövde değişimi tek şehirde görünmüyor. |
| OLAYLAR_T5_1000A[9] | D | Philaretos Malatya'yı zaptetti, 1074-01-01 | Philaretos Bizans temsilcisi görünerek aldı (Bizans adına), Bizans için "kazanç" beklentisi yanlış; gün yıl düzeyi. Ölçüt alarmı. |
| OLAYLAR_ORTACAG_BEKLEYEN_ACIK[43] | B | Kelbî Taormina'yı aldı (Muizziye), 962-01-01 | Gün yer tutucu (yıl); Bizans değişimi 2344 km uzakta başka yerde. Kaynak gün vermiyor, ölçüt anlamsız. |
| OLAYLAR_DIN_ISA_1120[3] | D | Kudüs, 70-08-01 (din olayı) | tur=din, toprak değişimi olayı değil; ölçüt hiçbir devletin gövdesinde değişim bekleyemez. Gerekirse madde toprak olmaktan çıkarılmalı (kimlik m-001118 yazılı kayıtta aranmadı). |

## Grup 3 — İran: Ahameniş, Sasani, Pehlevi ve aradaki hepsi

| Madde anahtarı | Sınıf | Özet | Gerekçe |
|---|---|---|---|
| KRONOLOJI_SINIR_KOMSU[21] | B? | Gence Antlasmasi: Rusya Hazar kiyisindan cekildi (1735-01-01, safevi) | Gun yil yer tutucusu (kaynak yalniz yil); antlasmanin gercek gunu ile olcut gunu uyusmayabilir. Haritada Rusya'nin Derbend/Baku sahipligi var miydi bilinmiyor; once gun, sonra zincir kontrol edilmeli. |
| KRONOLOJI_SINIR_KOMSU[40] | D? | Aga Muhammed Han Revan'i aldirdi, Revan Kacar'a tabi oldu (1795, tur savas) | Tabiyet/vassallik, devlet degisimi sayilmayabilir; gun yil yer tutucusu. Revan hanligi haritada ayri boyaliysa degisim beklenmemeli; eksik: Revan hanligi tarihli sahiplik kaydi. |
| KRONOLOJI_SINIR_KOMSU[45] | D | Nahcivan Hanligi Iran'a (Kacar) bagimli hale geldi (1797, tur siyaset) | Bagimlilik (suzerenlik) toprak sahipligi degisimi degil; gun yil yer tutucusu. Olcut yanlis alarmi, hanlik ayri polity olarak kalir. |
| KRONOLOJI_SINIR_KOMSU[46] | A? | Rus kuvvetleri Zakafkasya'dan cekildi, 1796 isgali bitti (1797-02-16) | Gun gercek (O.S. 5 Subat). Harita 1796 isgalini gosteriyor muydu bilinmiyor; gostermiyorsa cekilis tek basina degisim uretmez (gecici sefer, D'ye kayabilir). 1796 donemine bakilmali. |
| KRONOLOJI_SINIR_KOMSU[53] | D? | Iran ordusu Lenkeran'i aldi (1812-08-21, isgal) | Isgal Ocak 1813'te sona erdi (yaklasik 5 ay); gecici savas isgali haritada devlet degisimi olmayabilir. Gun TDV'de yalniz ay, ru ipucu 21 Agustos. Eksik: harita gecici isgali gosterme politikasi. |
| KRONOLOJI_SINIR_KOMSU[58] | D? | Paskevic Nahcivan'a girdi, Nahcivan Rus isgaline girdi (1827-07-08) | Isgal Turkmencay'a (Subat 1828) kadar gecici/kalici hukuki ilhak 1828; harita olasiligla kalici sahipligi 1828'de degistirir. Olcut gunu isgal girisi, hukuki degisim sonra. |
| KRONOLOJI_SINIR_KOMSU[59] | B | Rus kuvvetleri Tebriz'e girdi (1827-10-01, ay hassasiyeti) | Gun yer tutucusu (Ekim 1827 ay; ipucu 25 Ekim). Ayrica gecici isgal, Tebriz Kacar'a geri verildi; harita degisimi beklemek yanlis. |
| KRONOLOJI_SINIR_KOMSU[60] | A? | Paskevic Revan Kalesi'ni aldi (1827-10-13, onem 5) | Gun gercek (TDV); Revan Rus isgalinde, 1828'de kalici Rus. Harita gecisi muhtemelen Turkmencay (1828-02-22) gunune baglanmis olabilir; o halde 1827-10-13'te degisim yok. Harita sahiplik zinciri kontrol edilmeli. |
| KRONOLOJI_SINIR_ONCE1281_YERLESIM_ASYA_IRAN[18] | B | Gurlu Muizzuddin Multan'da kesin hakimiyet kurdu (1175-07-22) | Kaynak yalniz 571 h (1175-76) yil; 07-22 gunu kaynaktan alinmamis yer tutucu. Gun uydurulmus, yil duzeyinde olcut gevsek olmali. |
| KRONOLOJI_SINIR_ONCE1281_YERLESIM_ASYA_IRAN[22] | B | Buhara Karahitaylardan Harizmsah Muhammed'in idaresine girdi (1207-07-28) | Kaynak yalniz 604 h/1207 yil; 07-28 gunu kaynaktan degil. Yer tutucu gun, harita gecisi baska gunde olabilir. |
| KRONOLOJI_SINIR_ONCE1281_YERLESIM_ASYA_IRAN[30] | B | Barak Hacib Kirman'a hakim oldu, Kutlughanlilar kuruldu (1222-02-15) | Kaynak yalniz 619 h/1222 yil; 02-15 gunu kaynaktan alinmamis. Gun yer tutucu, kayma olcutu anlamsiz. |
| KRONOLOJI_SINIR_DOGU_500_1281[225] | B | Husrev Sah Gazne'yi terk edip Lahor'a yerlesti (1157-01-01) | Gun yil yer tutucusu ve yil bile alt sinir (kesin yil TDV'de yok). Gazne-Lahor gecisi gercek gun/yil belirsiz; olcut gunu anlamsiz. |
| KRONOLOJI_SINIR_DOGU_500_1281[305] | B? | Yakub b. Leys Belh'ten Davud b. Abbas'i cikardi (0870-01-01, saffari) | Gun yil yer tutucusu; kaynak da Belh'in Ebu Davud elinde kaldigini soyluyor, gecis tarihi belirsiz. Eksik: Belh'in 870 civari gercek sahibi (Saffari mi Tahiri mi). |
| KRONOLOJI_SINIR_DOGU_500_1281[316] | A? | Cizzah'in bagli oldugu Afsin emirligi 280 (893)'te ilhak edildi (893-03-23) | Gun hicri kesisim hesabi (gercek, kaynakli). Haritada Samani/Usrusana gövdesi bu gun degismedi; Cizzah zinciri kontrol edilmeli (Usrusana zaten Samani mi, ya da Cizzah gecisi baska gunde). |
| KRONOLOJI_SINIR_DOGU_500_1281[320] | B? | Yakub Busenc'ten once Herat'i zapt etti (0867-01-11, saffari) | Kaynak gun vermiyor (TDV Herat'ta yil duzeyi); 01-11 gunu dogrulanamiyor. Haritada Herat gecisi yil baslangicinda olabilir; gun teyidi gerekli. |
| KRONOLOJI_SINIR_ANTIK_ROMA[15] | A? | Sasaniler Kudus'u isgal etti (0614-01-01) | Olay dogru (614 yil); gun yil yer tutucusu. Harita Sasani degisimi olay yerinden 6780 km uzakta gosteriyor, yani Kudus'te Sasani sahipligi haritaya yansimamis olabilir; Kudus zinciri kontrol edilmeli. |
| KRONOLOJI_SINIR_ANTIK_ROMA[16] | A? | Herakleios Kudus'u geri aldi (0629-01-01, bizans) | Olay dogru, gun yil yer tutucusu. Bizans degisimi Kudus'ten 9059 km uzakta; Kudus'un 629'da Bizans'a donusu haritada yok olabilir. Kudus zincirine bakilmali. |
| KRONOLOJI_SINIR_ANTIK_BIZANS_KOMSU[3] | D | Nihavend sonrasi Hemedan Islam devletine birakildi (0642, hulefa) | Tur toprak-kayip ama devlet=kazanan (hulefa), beklenen azalis yanlis; alan +44550 km2 artis, Hemedan'da yakinlik 0 km. Harita dogru. |
| KRONOLOJI_SINIR_ANTIK_BIZANS_KOMSU[6] | D | Cebe Noyan Hemedan'i aldi (1221, mogol-imparatorlugu) | Tur toprak-kayip ama devlet kazanan Mogol; alan +452867 km2 artis, yakinlik 0 km. Beklenen yon etiketten yanlis cikarilmis; harita dogru degisiyor. |
| KRONOLOJI_SINIR_ANTIK_BIZANS_KOMSU[9] | D | Sehrbaraz Iskenderiye'yi bosaltti, Misir Bizans'a dondu (0629 Haziran) | Tur toprak-kayip ama devlet=bizans kazanan; alan +22886 km2 artis, yakinlik 0 km. Yon beklentisi yanlis, harita dogru. |
| KRONOLOJI_SINIR_ANTIK_BIZANS_KOMSU[15] | B? | Kakuyi Alauddevle Hemedan'a yurup Buveyhi hakimiyetine son verdi (1023-03-26) | 414 H 1023-24, gun hicri hesabiyla; tur etiketi toprak-kayip ama devlet kazanan. Atlas Hemedan'i 1023-1043 arasi kakuyi yaziyor ama +-30 gunde degisim yok: gecis haritada baska gunde, tarih kaymasi muhtemel. |
| KRONOLOJI_SINIR_ANTIK_BIZANS_KOMSU[17] | D | Sa'd Medain'i (Ktesifon) aldi (0637, hulefa) | Tur toprak-kayip ama devlet kazanan; kaynakta sonraki sahip TDV'de adiyla yok, atlas zincirini bilerek keser. Yon beklentisi yanlis, olay tarihi yil duzeyi. |
| KRONOLOJI_SINIR_ANTIK_BIZANS_KOMSU[18] | D | Abdullah b. Budeyl Isfahan'i antlasmayla aldi (0644, hulefa) | Tur toprak-kayip ama devlet kazanan; alan +156914 km2 artis, yakinlik 0 km. Beklenen yon yanlis, harita dogru. |
| OLAYLAR_ORTACAG_IRAN_TURAN[7] | D | Muvaffak Kirman, Fars ve Horasan'i Amr b. Leys'e ikta etti (0888-06-21) | Ikta/idari atama, siyaset turu; toprak sahipligi degisimi degil (Saffari-Abbasi bagimlilik). Olcut yanlis alarmi. |
| OLAYLAR_ORTACAG_IRAN_TURAN[12] | D | Zerenc ayyarlari Ebu Ca'fer Ahmed'i iktidara getirdi, Halefi kolu kuruldu (0923-04-21) | Hukumdar degisimi, ayni devlet (Saffari) icinde kol; toprak degisimi degil. Ayrica kesinlik yil, gun hicri kesisim. Olcut yanlis alarmi. |
| OLAYLAR_ORTACAG_IRAN_TURAN[13] | B | Buveyhi Ali Isfahan'i isgal etti (0932-01-01) | Gun yil yer tutucusu (TDV yalniz 932); isgal gecici, Ali sehri birakip Fars'a gitti; kurulus turu da yanlis. Gun ve tur duzeltilmeli. |
| OLAYLAR_ORTACAG_IRAN_TURAN[145] | B | Tekis Rey yakininda II. Tugrul'u yenip oldurdu, Irak-i Acem Harizmsahlar'a gecti (1194-01-01) | Gun yil yer tutucusu; yer_id/odak_yer 'Irak' genel ad olarak 420 km sapmis noktaya cozuluyor, gercek yer Rey. Yer duzeltilmeli (Rey), alan degisimi (+61816 km2) zaten var. |
| OLAYLAR_ORTACAG_BEKLEYEN_ACIK[31] | A? | Samani Ismail Talas'i (Taraz) zapt etti (0893-03-23, ay hassasiyeti) | Gun hicri ay kesisimi (Mart-Nisan 893), gercek olay. Samani govdesi +-30 gunde degismemis; Taraz'in harita sahibi ve zinciri kontrol edilmeli (eksik: Taraz yerlesim zinciri). |
