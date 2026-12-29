# Koşu 1228 not sınavı

77 post-it notunun Koşu 1228 indiğinde haritada ölçülecek karşılığı. Hazırlayan: Mac Opus, 29.12.2026.

**Koşturma** (inişte `coz-c` ile ham `devletler_harita.js` ve `donemler.js` yazıldıktan, `uret_devirler.py` koştuktan sonra; ~2 dk, 1,2 GB):

1. `python3 arac/kodla.py coz-c data <geçici>/dolgu.js dolgu`
2. `python3 denetim/KOSU1228-NOT-SINAVI.py <geçici>/dolgu.js --rapor <çıktı.md>`

**Beklentinin kaynağı:** koşunun taban verisi (`a8baaae41`). Not alanında Koşu 1226'nın tabanına (`693126fc9`) göre sahibi değişen noktalar otomatik çıkarıldı (not başına en çok 12); işgal, tâbilik ve başka gün gerektiren satırlar notun son mutabık yorumundan eklendi.

**Hüküm:** KALDI = bir nokta beklenen sahipte değil · GÖZLE BAK = noktalar doğru, ama insan bakmalı · GEÇTİ = her satır doğru.

**Ölçemediği:** rengin sınır hattına yaslanması (tarayıcıda `js/d_katman.js` yapar), nokta ve savaş işaretleri, maddeler. Bunlar "göz" sütununda.

**Ters yön sınaması:** betik yayındaki Koşu 1226 haritasında koştu; son sütun o sonuçtur. KALDI beklenen sonuçtur, çünkü düzeltmeler o koşuda yoktu.

**Ayırt edemediği iki not:** #339'da eski ve yeni sahip aynı boyayı taşır (İngiltere, Nyasaland, Kuzey Rodezya), #363'te noktalar Koşu 1226'da da doğruydu. İkisinin satırları geçse de düzeldiğini göstermez; #339 gözle, #363 boş kara sayısıyla ve gözle değerlendirilir.

| Not | Gün | Ölçülen beklenti | Göz | Koşu 1226'da |
|---|---|---|---|---|
| #287 | 1999-12-10 | Berane, Bujanovac, Medveđa → yugoslavya-federal-cumhuriyeti; Kamenica, Malisheva, Rahovec, Skenderaj +1 → unmik-kosova | Kosova sınırına renk oturuyor mu, komşuya taşma var mı | GÖZLE BAK |
| #288 | 1999-12-10 | Bosilegrad, Surdulica, Bujanovac, Medveđa → yugoslavya-federal-cumhuriyeti; Kratovo, Kriva Palanka → makedonya | üç sınır köşesindeki sivri taşma gitti mi | GÖZLE BAK |
| #295 | 1999-12-10 | Chegga → moritanya; Kapsama 295 · Cezayir çölü 10, Kapsama 295 · Cezayir çölü 11, Kapsama 295 · Cezayir çölü 6, Kapsama 295 · Cezayir çölü 7 +2 → cezayir; Kapsama 295 · Mali çölü 1, Kapsama 295 · Mali çölü 2, Kapsama 295 · Mali çölü 3, Kapsama 295 · Mali çölü 4 +1 → mali; boş kara (1226: 565 km²) |  | GEÇTİ |
| #298 | 1999-12-10 | Abrene, Izborsk → rusya-federasyonu; Balvi, Gulbene → letonya-cumhuriyeti-yeniden | Estonya-Letonya-Rusya hattına renk yaslanıyor mu | GÖZLE BAK |
| #302 | 1999-12-10 | Huế, Quang Tri → vietnam-sosyalist-cumhuriyeti; boş kara (1226: 3.138 km²) | Laos-Vietnam hattına renk yaslanıyor mu | GÖZLE BAK |
| #303 | 1999-12-10 | Arar, Hafar el-Bâtın, Hafcî, Kapsama 249 · Tebük kuzeyi +5 → suudi-arabistan; Kapsama 249 · Ürdün Bâyir çevresi, Kapsama 249 · Ürdün Cafr, Kapsama 249 · Ürdün Müdevvere → urdun-hasimi-krallik; boş kara (1226: 510.507 km²) | Suudi-Yemen-Umman hattına renk yaslanıyor mu | KALDI |
| #306 | 2000-01-01 | Kapitan Andreevo → bulgaristan-cumhuriyeti; Kapıkule → turkiye-cumhuriyeti; Kastanies → yunanistan-cumhuriyeti; boş kara (1226: 0 km²) |  | KALDI |
| #333 | 1914-01-01 | Bamenda, Buea, Kumba, Kuseri +1 → alman-kamerun; Parakou, Save → fransa-cumhuriyet; boş kara (1226: 17.688 km²) | Nijerya-Kamerun-Nijer hattına renk yaslanıyor mu | KALDI |
| #337 | 1914-01-01 | Rivungo → portekiz-angola; Zambezi → ingiliz-kuzey-rodezya | Zambiya-Angola hattı: çift etiket ve şerit kalmadı mı | KALDI |
| #338 | 1914-01-01 | Bagani, Kongola, Nyangana, Opuwo +1 → alman-guneybati-afrikasi; Calai, Dirico, Evale, Rivungo → portekiz-angola; Sepopa, Shakawe → ingiltere; Seşeke → ingiliz-kuzey-rodezya; boş kara (1226: 6.700 km²) | Ovambo: Angola-Namibya hattına renk yaslanıyor mu, bölünme kalktı mı | KALDI |
| #339 | 1914-01-01 | Blantyre, Mangoçi, Mankhamba, Nkhotakota +1 → ingiliz-nyasaland; Çipata → ingiliz-kuzey-rodezya | Malavi-Mozambik hattı: şerit ve tarama kalmadı mı | GÖZLE BAK |
| #340 | 1914-01-01 | Aminuis, Aroab, Bagani, Epukiro +1 → alman-guneybati-afrikasi; Mamuno → ingiltere; boş kara (1226: 3.327 km²) | Namibya-Botsvana hattına renk yaslanıyor mu | KALDI |
| #342 | 1914-01-01 | Colônia Militar do Iguaçu → brezilya-cumhuriyeti; boş kara (1226: 105.797 km²) |  | KALDI |
| #344 | 1914-01-01 | Beyan G10 B50.5, Beyan G10 B54, Beyan G10 B55.5, Beyan G10 B64 +8 → brezilya-cumhuriyeti; boş kara (1226: 254 km²) | yuvarlak kabile lekeleri kalmadı mı | KALDI |
| #345 | 1914-01-01 | Beyan K1.5 B54.5, Beyan K1.5 B57.5, Beyan K1.5 B60.5, Beyan K1.5 B63.5 +1 → brezilya-cumhuriyeti; Beyan K4.5 B62.5, Beyan K7.5 B62.5 → venezuela-cumhuriyeti; Beyan K7.5 B60.5 → ingiliz-guyanasi; boş kara (1226: 393.691 km²) | Venezuela-Guyana-Brezilya hattında yaslama | KALDI |
| #346 | 1914-01-01 | Avustralya İç Kesimi, Avustralya İç Kesimi, Büyük Kum Çölü, Büyük Kum Çölü 2 +8 → avustralya |  | KALDI |
| #349 | 1914-01-01 | Hamhung, Kyongsong → japon-kore; Hunchun, Linjiang → cin-cumhuriyeti | Yalu-Tümen hattı: Kore tek renk, düz kenarlı taşma yok | GÖZLE BAK |
| #356 | 1914-01-01 | Koraput → ingiliz-hindistani; boş kara (1226: 578 km²) |  | GÖZLE BAK |
| #357 | 1914-01-04 | Almora → ingiliz-hindistani; Gar, Nagqu, Ngamring, Nyima +3 → tibet-ganden-phodrang; boş kara (1226: 2.692.046 km²) | Tibet ve Doğu Çin'de kalan boşluk (kapalı boşluk kuralı bu koşuda kapalı) | KALDI |
| #363 | 1914-01-04 | Abra Pampa, Tinogasta → arjantin-cumhuriyeti; Tupiza → bolivya-cumhuriyeti; boş kara (1226: 67.854 km²) | Puna: Arjantin-Şili-Bolivya hattında boşluk kaldı mı | GÖZLE BAK |
| #364 | 1914-01-04 | Mocoa, Puerto Asís → kolombiya-cumhuriyeti; boş kara (1226: 15.065 km²) |  | KALDI |
| #365 | 1914-01-04 | Leticia → peru-cumhuriyeti; boş kara (1226: 83.845 km²) | batı Amazon'da kalan boşluk | KALDI |
| #366 | 1914-01-04 | Leticia → peru-cumhuriyeti | Tabatinga-Leticia hattı doğru yerde mi | KALDI |
| #382 | 1914-01-01 | Kahire → ingiltere işgali; Kapsama 303 · Sudan Nûbe Çölü doğusu → ingiliz-sudani; Kapsama 382 · Mısır Arap çölü, Kapsama 382 · Mısır Arap çölü kuzeyi, Nuveybi, Şarmü'ş-Şeyh → osmanli | Mısır tek renk, üstünde İngiliz işgal taraması | KALDI |
| #383 | 1914-01-01 | Ebûkemâl, Kapsama 383 · Cezîre çölü, Şarkat → osmanli; boş kara (1226: 6.715 km²) |  | KALDI |
| #387 | 2000-01-01 | Kuseri, Makari → kamerun | Çad Gölü çevresinde üst üste binme ve mavi nokta | GÖZLE BAK |
| #388 | 2000-01-01 | Kapsama 295 · Libya çölü 3 → libya-cumhuriyet-cemahiriye; Kapsama 295 · Mısır çölü 1 → misir-arap-cumhuriyeti; Kapsama 295 · Çad çölü 1 → cad; boş kara (1226: 108.421 km²) | Libya-Mısır-Sudan-Çad hattına yaslama | GÖZLE BAK |
| #389 | 2000-01-01 | Kapsama 303 · Sudan Nûbe Çölü doğusu → sudan-cumhuriyeti; boş kara (1226: 90.814 km²) |  | KALDI |
| #390 | 2000-01-01 | Arar, Hafar el-Bâtın, Hafcî, Kapsama 249 · Tebük kuzeyi +7 → suudi-arabistan; Kapsama 249 · Ürdün Müdevvere → urdun-hasimi-krallik; boş kara (1226: 495.377 km²) |  | KALDI |
| #391 | 2000-01-01 | Kapsama 425 · Suudi Katar güneyi → suudi-arabistan; boş kara (1226: 58 km²) |  | GEÇTİ |
| #392 | 2000-01-01 | Kapsama 425 · Suudi Katar güneyi → suudi-arabistan; Kapsama 425 · Umman Zahire, Kapsama 425 · Umman Zahire güneybatısı → umman | BAE-Umman, Buraymî-Al Ayn hattı | KALDI |
| #395 | 2000-01-01 | Reni → ukrayna | Giurgiulești-Reni-Kahul: turuncu parça gitti mi | KALDI |
| #470 | 2000-01-01 | Mushara → irak-cumhuriyeti; boş kara (1226: 0 km²) | 36,96 K 42,43 D'deki kopuk Türkiye parçası (kırıntı süzgeci bu koşuda yok) | GÖZLE BAK |
| #484 | 1923-10-29 | Mestia, Zugdidi → sovyet-rusya |  | KALDI |
| #485 | 1919-06-28 | Fîk, Kuneytra, Mecdel Şems → suriye-arap-kralligi işgali; Lazkiye → oeta-bati-fransiz işgali; Fîk, Kuneytra, Mecdel Şems, Silopi +1 → osmanli; Cebeleyn → ingiliz-sudani |  | KALDI |
| #487 | 1914-01-01 | Ilulissat, Tasiilaq → gronland-dan; boş kara (1226: 956.415 km²) | Grönland: iç kesim bilerek boş kalabilir | KALDI |
| #489 | 1945-09-02 | Puerto Ayacucho → venezuela-cumhuriyeti | Orinoko hattı: iç içe yama ve etiket tekrarı | GÖZLE BAK |
| #494 | 1939-09-01 | Cimma → italya işgali; Bedele, Bonga, Cimma, Cinka → habesistan |  | KALDI |
| #496 | 1923-10-29 | Kuressaare, Kärdla → estonya |  | KALDI |
| #497 | 1914-01-01 | Augsburg, Baden-Baden, Durlach, Heidelberg +8 → almanya |  | KALDI |
| #501 | 1520-09-22 | Ebû Ramâd, Halâib, Muhammed Kol, Akīk +5 → habesistan değil |  | KALDI |
| #503 | 1919-06-28 | Java, Kvaisa, Oni, Stepantsminda +3 → gurcistan-demokratik-cumhuriyeti |  | KALDI |
| #507 | 1939-09-01 | Banská Bystrica, Zvolen → slovakya-cumhuriyeti | Slovakya tek parça mı | KALDI |
| #508 | 1900-01-01 | Bileća, Blagay, Saraybosna, Mostar → avusturya işgali; Bileća → osmanli | Bosna'da tek işgal taraması, tek renk | KALDI |
| #519 | 1919-06-28 | Khojavend → sovyet-rusya değil; Culfa, Nahçıvan, Ordubad, Şerur +2 → ermenistan-demokratik-cumhuriyeti; Şuşa → azerbaycan-demokratik-cumhuriyeti; Ahılkelek, Ahıska → gurcistan-demokratik-cumhuriyeti |  | KALDI |
| #520 | 1945-09-02 | Hemedan, Kirmanşah, Kasr-ı Şîrîn, Ahvaz +1 → ingiltere işgali; Bistâm → sovyet-rusya işgali; Ahvaz, Azadi, Behbehân, Bistâm → iran |  | KALDI |
| #524 | 1960-12-31 | Abraham's Bay, Matthew Town, Spring Point → bahama-ingiliz; boş kara (1226: 668 km²) |  | KALDI |
| #525 | 1960-12-31 | Aïn Ben Tili, Chegga, Kapsama 295 · Moritanya çölü 1, Kapsama 295 · Moritanya çölü 2 → moritanya; Bir Lahlu → ispanya; Taoudenni → mali; Tindouf → fransa-cumhuriyet; boş kara (1226: 105.730 km²) |  | KALDI |
| #532 | 1940-06-01 | Pekin, Nanking, Kalgan → meiji-japonya işgali; Anyang, Baoding, Datong → cin-cumhuriyeti; Cehol → mancukuo |  | KALDI |
| #533 | 1945-06-01 | Hanoi → meiji-japonya işgali; Preah Vihear → kamboc-kralligi |  | KALDI |
| #535 | 1919-06-28 | Barnaul, Krasnoyarsk, Semipalatinsk, Tomsk → kolcak-omsk-hukumeti; Ölgiy → mogolistan | Kolçak bölgesi görünüyor mu | KALDI |
| #536 | 1940-06-01 | Hohhot → cin-cumhuriyeti | Hohhot tek nokta mı (harita rengi değil, nokta sayısı) | GÖZLE BAK |
| #537 | 1943-01-01 | Hong Kong, Hagåtña, Nauru, Port Blair +4 → meiji-japonya işgali; Angkor, Battambang, Kampot, Kompong Cham +7 → kamboc-kralligi; Jesselton → kuzey-borneo |  | KALDI |
| #538 | 1922-01-01 | Aleksandrovsk, Rykovskoye, Onor, Poronay yukarısı +2 → meiji-japonya işgali; Aleksandrovsk, Kuzey Sahalin, Nabil kıyısı → sovyet-rusya; Esutoru kıyısı → meiji-japonya |  | KALDI |
| #540 | 1402-07-28 | Absu, Adranos, Akhisar, Akyazı +9 → osmanli; Bursa (1403-02-01) → isa-celebi |  | KALDI |
| #546 | 1878-07-13 | Aseb, Obok, Tacûra → adal değil |  | KALDI |
| #548 | 1923-10-29 | Ajdir, Targuist → rif-cumhuriyeti; Al Hoceima, Bni Hadifa, Had Beni Chiker, Jebha → fas-ispanyol-himayesi |  | KALDI |
| #549 | 1453-05-29 | Bayburt, Kelkit, Kiğı → karakoyunlu; Palu, Siverek, Urfa → akkoyunlu; boş kara (1226: 1.376 km²) |  | KALDI |
| #565 | 1374-01-01 | Drama, Kavala, Lanzaka → osmanli; Kılkış → sirbistan-nemanjic; Drama (1380-01-01) → osmanli (tâbi) |  | KALDI |
| #566 | 1071-08-25 | Niksar → danismendli değil; Merzifon, Sivas → bizans |  | KALDI |
| #568 | 1243-01-01 | Bayburt, Erzincan, Kelkit, Kemah → selcuklu | Kösedağ maddesi 1 Temmuz 1243'te ve savaş işareti var (harita rengi değil) | GÖZLE BAK |
| #571 | 1402-09-15 | Adranos, Armutlu, Bursa, Dimbos +8 → osmanli; Bursa (1403-02-01) → isa-celebi |  | KALDI |
| #588 | 1071-08-25 | Kazvin, Kum, Kâşân, Rey → buyuk-selcuklu; boş kara (1226: 136.234 km²) |  | KALDI |
| #589 | 1345-01-01 | Cehrom, Dârâb, Fesâ, Firûzâbâd +2 → incu |  | KALDI |
| #590 | 1469-06-01 | Bağdat, Dîvâniye, Fellûce, Hille +1 → akkoyunlu |  | GEÇTİ |
| #591 | 1338-01-01 | Nîşâbur → ilhanli; Meşhed (1385-06-01) → serbedariler; Meşhed (1386-06-01) → timurlu |  | KALDI |
| #592 | 1657-08-31 | Gât → tuareg-accer | kopuk Osmanlı parçası (köprü kuralı bu koşuda kapalı) | KALDI |
| #593 | 1657-08-31 | Brassó, Erdel, Erdel Belgradı, Karánşebeş +3 → osmanli |  | KALDI |
| #594 | 1340-01-01 | Trablus → ammarogullari | Trablus çevresi Ammâroğulları | KALDI |
| #595 | 1790-01-01 | Burûcird, Erdistan, Gulpâygân, Hemedan +8 → kacar; Cehrom, Fesâ, Şiraz (1793-09-01) → kacar |  | KALDI |
| #596 | 1345-01-01 | Ahar, Astara, Berde, Culfa +7 → cobaniler; Eski Van → sutayogullari |  | KALDI |
| #597 | 1530-01-01 | Cübeyl, Katîf, Lahsa, Ukayr → safevi değil |  | KALDI |
| #598 | 1512-01-01 | Hürmüz Adası, Kişm → hurmuz-sultanligi |  | KALDI |
| #599 | 1345-01-01 | Aşkale, Erzurum, Pasinler → ilhanli değil; Erciş, Eski Van, Muş → sutayogullari; Mâku → cobaniler |  | KALDI |
| #600 | 1390-01-01 | Culfa, Goris, Hoy, Kapan → timurlu; Nahçıvan (1410-01-01) → timurlu |  | KALDI |
| #602 | 1367-10-01 | Nanking, Suzhou → ming-hanedani |  | KALDI |
| #605 | 1473-07-26 | Hâmi → mogulistan |  | KALDI |

Koşu 1226 toplamı: KALDI 60, GÖZLE BAK 14, GEÇTİ 3.
