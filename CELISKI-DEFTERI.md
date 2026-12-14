# ÇELİŞKİ DEFTERİ

Kuruluş: 2 Aralık 2026 (Emre'nin emri). Amaç: kaynakların birbiriyle çelişen iddiaları (tarih, olay,
sahip, ad…) tek yerde tutulsun, hakemli araştırma durumu görünsün, **hakem sonucu çıkan konu bir daha
araştırılmasın.** Borç defterinin (`BORC-DEFTERI.md`) kardeşidir; Emre'den bekleyen karar orada, kaynak
çelişkisi burada tutulur.

## Kural (bütün makineler, bütün oturumlar)

1. Bir oturum iki kaynağın aynı olguda çeliştiğini görünce satırı **hemen** ("tık diye") yazar.
   Karar kuralı CLAUDE.md "Hakemli karar" maddesindedir (bağımsız ≥2 akademik kaynak TDV'ye karşı aynı
   günü verirse o gün; eşit/teyitsiz ise TDV günü kalır; okunamayan kaynak sayılmaz).
2. Yazım yolu: oturum MAC oturumuna (MACBOOK AIR 29 KASIM) **`ÇELİŞKİ:`** önekli `SendMessage`
   gönderir; MAC ilgili bölüme işler. MAC ulaşılamazsa oturum satırı kendi worktree'sinde ekler (yalnız
   kendi satırı) ve dalı kapıya yönlendirir (sormadan).
3. Satır biçimi: `| No | Tarih | Oturum | Konu | Kaynaklar | Çelişen iddialar | Hakemli araştırma durumu | Karar |`
   - **Kaynaklar:** ad, yazar, yıl, sayfa/URL. **Tarih:** satırın açıldığı gün.
   - **Çelişen iddialar:** her kaynağın ne dediği (gün/yıl/kişi), yan yana.
   - **Hakemli araştırma durumu:** ARAŞTIRILMADI · SÜRÜYOR · HAKEM SONUCU VAR · TEYİTSİZ KALDI.
4. **Hakem sonucu çıkınca satır Kapalı bölümüne taşınır** (karar + teyit edenler + gerekçe + commit).
   Kapalı bir konu **bir daha araştırılmaz**; yeni kaynak çıkarsa yalnız o kaynak Kapalı satırın
   karşısına yazılıp tek karşılaştırma yapılır.
5. Karar atlas verisine de işlenir: `ic_not`ta çelişen kaynaklar + teyit edenler + seçilen değer (CLAUDE.md).
6. Defter `main`e yalnız KASA kapısından girer.

## Açık çelişkiler

| No | Tarih | Oturum | Konu | Kaynaklar | Çelişen iddialar | Hakemli araştırma durumu | Karar |
|---|---|---|---|---|---|---|---|
| Ç-HAVVA-1214-4 | 14.12 | HAVVA 14 ARALIK (kart: ek-okuma-iberya-1214) | m-012082 'Moriskoların sürgün fermanının uygulanmaya başlaması' (1609-04-04) | M. Jónsson, Journal of Global History 2 (2007) s. 195-212 | atlas: 4 Nisan'da ferman uygulanıyor ↔ kaynak: 4 Nisan Devlet Konseyi kararı, ilk ferman 22 Eylül 1609 (Valensiya) | ARAŞTIRILMADI | veri değişmedi; öneri: başlık 'sürgün kararı' ya da gün 1609-09-22 |
| Ç-HAVVA-1214-2 | 14.12 | HAVVA 14 ARALIK (ek-okuma-alman-1214) | İsveç, Adolf Fredrik Aralık 1768 (kronoloji_isvec_a.js, t 1768-12-15) | J. Nordin, Monarchy in the Age of Liberty (Lund UP/Manchester UP 2026) s. 64-66; aynı yazar, ht.lu.se | atlas: 'tahttan çekildi, 15-21 Aralık hükümetsiz' ↔ Nordin: çekilmekle tehdit etti, konsey kaşeyle yönetmeye çalıştı, kriz 12-19 Aralık | ARAŞTIRILMADI (iki metin aynı yazarın; Malmström VI okunmadı) | veri değişmedi; öneri: 'tahttan çekilme tehdidi, 12-19 Aralık' |
| Ç-HAVVA-1214-3 | 14.12 | HAVVA 14 ARALIK (ek-okuma-alman-1214) | m-012081 Amsterdam Wisselbank 'Avrupa'nın ilk kamu takas bankası' (1609-01-31) | Quinn-Roberds, Atlanta Fed WP 2005-16 (dn. 1) ve WP 2012-14 | atlas: Avrupa'nın ilki ↔ kaynak: Barselona 1401, Cenova 1407, Valensiya 1408, Venedik 1587; Amsterdam kuzey Avrupa'nın ilki. Ayın 31'i okunan kaynaklarda yok | ARAŞTIRILMADI (çalışma kâğıtları hakemli değil; van Dillen okunmadı) | veri değişmedi; öneri: başlık 'kuzey Avrupa'nın ilk takas bankası' |
| Ç-HAVVA-1214-1 | 14.12 | HAVVA 14 ARALIK (ek-okuma-alman-1214) | Rudolf von Habsburg'un kral seçildiği gün (1273) | EB1911 'Rudolph I.' (atlas kaydının dayanağı) · habsburger.net 'Rudolf I: his ascent…' · NDB 22 (2005) s. 167-169 (Kaufhold) | EB1911 ve atlas: 29 Eylül 1273 ↔ habsburger.net: 1 Ekim 1273; NDB gün vermez ('1 Eylül'den bir ay sonra') | ARAŞTIRILMADI (Regesta Imperii VI okunmadı) | atlas günü şimdilik kalır; karta gün yazılmadı |
| Ç1 | 19.11 | LAB 19 (borç A4'ten taşındı) | Batum ele geçirilişi | TDV (iki ayrı madde) | biri XV. yy sonu, öteki 1520-21 | ARAŞTIRILMADI (üçüncü/dördüncü kaynak aranmadı) | Bekliyor |
| Ç3 | 09.12 | UMIT 9 ARALIK (Almanya) | Prag Barışı 1866 | GSHG (tek kaynak) | 23.08 ↔ 26.08 | ikinci kaynak aranacak; 23.08 kalır | Hakem bekliyor |
| Ç4 | 09.12 | UMIT 9 ARALIK (Almanya) | Elsass-Lothringen 1871 | Moeller (LVR) 4.9.1871; 20 Mayıs onay mübadelesi tek kaynak | '28 Haziran 1871 yürürlük' ve '1 Eylül 1871' doğrulanamadı | ikinci kaynak aranacak | Hakem bekliyor |
| Ç5 | 09.12 | UMIT 9 ARALIK (Almanya) | Gastein Sözleşmesi 1865 | — | 14.08 ↔ 20.08 (gün açılamadı) | kaynak okunmadı | Hakem bekliyor |
| Ç6 | 09.12 | UMIT 9 ARALIK (Almanya) | Schleswig-Holstein'ın Prusya'ya geçişi | Prag md.V; ilhak yasası; Besitznahme-Patent | 1866-08-23 / 1866-12-24 / 1867-01-12: hangi olayın tarihlendiği | olay tanımı belirlenecek | Hakem bekliyor |
| Ç7 | 09.12 | UMIT 9 ARALIK (Almanya) | Frankfurt ilhakı 1866 | Vollziehung ↔ patent | 08.10 ↔ 03.10 | ikinci kaynak aranacak | Hakem bekliyor |
| Ç8 | 09.12 | UMIT 9 ARALIK (Almanya) | Bosna-Hersek ilhakı 1908 (habsburg) | atlas 06.10 ↔ LeMO/FRUS 05.10, 07.10 | 5/6/7 Ekim | ikinci kaynak aranacak | Hakem bekliyor |
| Ç9 | 09.12 | UMIT 9 ARALIK (Almanya) | Köln Seçmenliği künye bitişi | atlas t 1801-01-01 ↔ Britannica 1911 (1801) / NDB ölüm 27.7.1801 + RDH §12 | yıl başı ↔ 27.07.1801 ya da RDH | hakem adayı | Hakem bekliyor |
| Ç10 | 09.12 | UMIT 9 ARALIK (Almanya) | Bağdat Demiryolu imtiyazı 1903 (m-016647) | TDV 'Almanya' 5 Mart ↔ TDV 'Bağdat Demiryolu' 21 Mart / 13 Nisan | iki TDV maddesi çelişik | ikinci kaynak ARANMADI | Hakem bekliyor |
| Ç11 | 09.12 | UMIT 9 ARALIK (Almanya) | Son Hansetag 1669 | Schulze (OKUNMADI) ↔ Graßmann (okundu) | Mayıs ↔ Temmuz; 1669-07-01 yazıldı | ikinci bağımsız kaynak aranacak (borç B-KASA-1209a) | Hakem bekliyor |
| Ç12 | 09.12 | UMIT 9 ARALIK (Almanya) | Saar protektorası 1947 | bpb Chronik | Landtag 15.12 ↔ 8.11 kabul / 17.12 yürürlük | madde yazılmadı | Aday |
| Ç13 | 09.12 | UMIT 9 ARALIK (Almanya) | Tannenberg Muharebesi 1914 | LeMO 26-31.08 ↔ 23-30 / 26-30 (yalnız arama özetleri) | başlangıç/bitiş günü | birincil okunmadı | Hakem bekliyor |
| Ç14 | 09.12 | UMIT 9 ARALIK (Almanya) | Clemenceau mektubunun yayımı 1918 | — | 12.04 ↔ 15.04 (15 açılmadı); Völkermanifest 16.10.1918 yılı bağlamdan | kaynak okunmadı | Hakem bekliyor |
| Ç18 | 09.12 | EMRELIC 9 ARALIK (İngiltere) | Westminster Statüsü | — | 1275 ↔ 1276 | ikinci kaynak aranacak | Hakem bekliyor |
| Ç19 | 09.12 | EMRELIC 9 ARALIK (İngiltere) | Jack Cade'in ölüm günü | kaynaksız | 16.07 ↔ 21.07 | kaynak aranacak | Hakem bekliyor |
| Ç20 | 09.12 | EMRELIC 9 ARALIK (Polonya) | Brest sinodu 1596 | — | 8 Ekim ↔ 16-20 Ekim | ikinci kaynak aranacak | Hakem bekliyor |
| Ç21 | 09.12 | EMRELIC 9 ARALIK (Polonya) | Zboriv 1649 | — | 18.08 ↔ 28.08 (Jülyen/Gregoryen olası) | takvim bakılacak | Hakem bekliyor |
| Ç22 | 09.12 | EMRELIC 9 ARALIK (Polonya) | Yuvarlak Masa 1989 | — | 5.04 ↔ 6.04 | ikinci kaynak aranacak | Hakem bekliyor |
| Ç23 | 09.12 | EMRELIC 9 ARALIK (Rusya) | Bagration Harekâtı 1944 | — | 22.06 → 23.06 (orta güven) | ikinci kaynak aranacak | Hakem bekliyor |
| Ç24 | 10.12 | UMIT 9 ARALIK (roma-R5b-1210) | Selânik'in Epir'e geçişi | atlas 1225 ↔ Ayönü 2015 s.19 + Treccani Federiciana: 1224 | 1225 ↔ 1224 | UMIT hakemi: 1224; UYGULANMADI (künye + madde + yerleşim birlikte taşınmalı) | Hakem sonucu çıktı, taşıma bekliyor |
| Ç25 | 10.12 | UMIT 9 ARALIK (roma-R5b-1210) | Edirne 1205 | 14 Nisan ↔ 15 Nisan | 14 ↔ 15 Nisan | UMIT hakemi: 14 Nisan kalır | Hakem sonucu çıktı |
| Ç35 | 11.12 | HAVVA 11 ARALIK (kosova-1389-1211 @a4aedb969) | m-008898 Sırbistan'ın 1389 sonrası durumu | atlas "Osmanlı yüksek hâkimiyetine girdi" ↔ Malcolm 1998 s. 58 (Uğurlu 2011 s. 243 dn. 5 aktarımı): hemen Osmanlı yönetimine girdiği görüşü yanlış | harita dönemine bağlı, veri değişmedi | hakem açılmadı | Hakem bekliyor |
| Ç34 | 10.12 | EMRELIC 9 ARALIK (roma-R1R2-1210; denetim/ROMA-GUN-1210.md) | Nemâre kitabesi | kitabe 328 ↔ atlas 329 | 328 ↔ 329 | aday, hakem açılmadı | Hakem bekliyor |
| Ç33 | 10.12 | EMRELIC 9 ARALIK (tek-kaynak-1210 @c6f038243) | Romanya, Buhara, Danimarka günleri | Romanya tacı 22 ↔ 23.05.1881 · anayasa 11 ↔ 12.07.1866 · Buhara antlaşmaları Tealakh 14.06.1868 / 23.07.1873 ↔ Schuyler 05.07.1868 / 10.10.1873 · Brömsebro atlasta 13 Ağustos (Jülyen); takvim kuralına göre 23 Ağustos 1645 olmalı (kayıt + madde birlikte taşınır, KASA) | — | hakem açılmadı (Brömsebro kural gereği) | Hakem bekliyor; Brömsebro taşıma bekliyor |
| Ç32 | 10.12 | UMIT 9 ARALIK (celiski-hakem4-1210 @954b862a3; koordinasyon/UMIT.md @be03c39f4) | Hakem partisi 4 ve genel özet (38 aday) | 38 adaydan 36'sı 35 satırda: 10 hakem sonucu (Pânîpet KASA teyidi ister), 6 çelişki değil, 18 teyitsiz, 1 OKUNMADI (aday 37). Parti 4: sonuç 22 (sefer yılı 1621), 28 (28.08.1423); çelişki değil 3,25,32,34; teyitsiz 17,18,27. Atlasta düzeltme ister: m-008423 1348-01-25→01-01 · m-009162 "ve Ankara'yı" çelişkisi · aksum "c.303" dayanaksız | — | UYGULAMA ayrı iş: önce Bîcâpûr 1686 ve Selânik 1224; Cecora, musa-celebi künyesi, Pânîpet karar bekler | 11.12 UYGULAMA: m-008423 main'de zaten 01-01 (874a28c8e); m-009162 ve aksum düzeltildi (dal umit-1211-hakem-kalan, kapı bekler). 17 ve 18 TEYİTSİZ kalır; aday 28 ve diğerleri için bu satırda ayrı uygulama istenmedi |
| Ç31 | 10.12 | UMIT 9 ARALIK (celiski-hakem3-1210 @6bd028df2) | Hakem partisi 3: 24 istek, TDV'ye 0 | Hakem sonucu: aday 33 Magdala 13.04.1868 (m-015898; Treccani eski ajan okuması) · aday 23 Henrik Maddeleri 12.05.1573 (m-025351) · aday 8 Özbek Han cülûsu 1313 (ölüm yılı teyitsiz). Çelişki değil: aday 1 Bâbürlü (m-027669 metni daraltılmalı). Teyitsiz: 6 Zebîd (TDV 20.06 kalır), 14 Uluğ Bey (25.10 kalır). KARAR İSTER, UYGULANMADI: 21 Cecora m-025545 01.09→17.09; 31 musa-celebi künye f→1410-02-13 | — | Kastritsis denenmedi (kopya izinsiz görünüyor), Köse-Peker OKUNAMADI; kalan 10 aday: 3,17,18,22,25,27,28,32,34,37 | 11.12: m-015898 ve m-025351 umit-1211-dort-madde'de, m-027669 daraltması umit-1211-hakem-kalan'da (ikisi de kapı bekler); aday 8 uygulaması bu turda yapılmadı; Cecora ve musa-celebi karar bekler |
| Ç30 | 10.12 | EMRELIC 9 ARALIK (tek-kaynak-1210 @faa3f8ba7, amerika-1209 @7ba46352b) | Macaristan ve Amerika uçları | I. Lajos ölümü atlas 11 ↔ EB+Magyar Életrajzi Lexikon 10 Eylül 1382 · Deák 28 ↔ 29 Ocak 1876 · Rákóczi seçimi 6 ↔ 8 Temmuz 1704, ayrılışı 21 ↔ 22 Şubat 1711 · Amerika 8 uç hakemlendi (atlas Maipú/Pichincha/Venezuela doğru; EB günü hiçbirinde teyit yok) | — | hakem açılmadı (Lajos/Deák/Rákóczi) | Hakem bekliyor |
| Ç29 | 10.12 | UMIT 9 ARALIK (celiski-hakem2-1210 @ca94769a7; rapor koordinasyon/UMIT.md @5eab35666) | Hakem partisi 2: 7 aday, TDV'ye 0 istek | Bîcâpûr 22 Eylül 1686 (atlasta 12 Eylül Jülyen yazımı: 5 yerleşim 10 uç + m-012880) · Semerkant çelişki değil, iki olay (m-010362 → 1501-07-17 önerisi) · teyitsiz: Altın Orda 1 Mart, Silezya, Zadar, Ferrara, Kırım · YENİ ADAY m-024875 "Saray'ı yıktı" (Vásáry yıkılmadı ↔ Başer yıkıldı) | — | De Gruyter ve muni.cz OKUNAMADI; kalan 18 aday: 1,3,6,8,14,17,18,21,22,23,25,27,28,31,32,33,34,37. Veriye uygulanmadı | Bîcâpûr/Semerkant sonuç çıktı (uygulama beklemede), 5 teyitsiz hakem bekliyor |
| Ç28 | 10.12 | UMIT 9 ARALIK (celiski-hakem-1210 @7979f2904) | Hakem partisi 1: 10 aday | Ayrıntı denetim/CELISKI-HAKEM-1210.md. Hakem sonucu 4: Ridâniye 22 Ocak (hicrî çeviri farkı) · Baykara ölümü 5 Mayıs 1506 · Şâhruh 12 Mart 1447 · Pânîpet 20 Nisan 1526. Teyitsiz 6 (TDV günü kalır). | — | UYARI Pânîpet: 20 Nisan'ın dayanağı TDV + Bâbürnâme, modern ikinci kaynak yok, Şahin 2023 21 Nisan diyor → KASA teyidi ister, VERİYE UYGULANMAZ. TDV 403 (8 sayfa), Iranica 403, Runciman III/Setton II OKUNMADI | 4 sonuç çıktı (uygulama beklemede), 6 hakem bekliyor |
| Ç27 | 10.12 | EMRELIC 9 ARALIK (roma-R1R2-1210 @59a459edc) | Principatus imparator doğum/ölüm tarihleri | Galba doğum yılı MÖ 5 ↔ MÖ 3; Titus doğumu, Nerva doğum+ölüm günü, Otho ölüm günü kaynaklarda çelişik/yaklaşık (kartlarda ic_not'ta) | ayrıntı kartlarda | hakem açılmadı | Hakem bekliyor |
| Ç26 | 10.12 | UMIT 9 ARALIK (roma-R5b-1210) | I. Geoffroi'nin ölümü | 1218 ↔ 1228/1231 | 1218 ↔ 1228/31 | teyit çıkmadı | Hakem bekliyor |

## Kapalı çelişkiler (hakem sonucu çıktı — tekrar araştırılmaz)

| No | Kapanış | Konu | Kaynaklar | Karar ve gerekçe | Kanıt (commit/dal) |
|---|---|---|---|---|---|
| Ç2 | 19.11 | Maskat'tan Portekizlilerin çıkarılışı | TDV 'Maskat' (1630) ↔ Iranica (Cunha 2009) + EB 1911 'Muscat' (1650) | YIL 1650 (borç A8: EMRELİC 19, Emre'nin "üçüncü kaynaklara danış" emriyle). GÜN teyitsiz → borç C24 | BORC-DEFTERI A8 |
| Ç15 | 09.12 | Hannover ilhak günü 1866 | LeMO 10-01 ↔ IEG-Mainz HGISG patent + Preuß. GS 10-03 | 1866-10-03 (MACAIR 9 ARALIK kararı; veri taşıması bekliyor) | denetim/ALMANYA-H5-1866-1209.md |
| Ç16 | 09.12 | Macaristan–Habsburg geçişi 1526 | atlas 12-17 ↔ 12-16 | 16 Aralık (Emre kararı; taşıma bekliyor, borç C-KASA-1209a) | denetim/ALMANYA-A16-ON-OLCUM-1209.md |
| Ç17 | 09.12 | Habsburg imparatorluk ilanı 1804 | atlas 08-11 ↔ ÖBL 08-14 | 11 Ağustos kalır (UMIT hakemi) | denetim/ALMANYA-A14-HAKEM-1209.md |
| Ç-EO-1 | 12.12 | David Komnenos ölümü / Sinop fethi (Trabzon) | atlas 1212-12-13 ↔ Vasiliev 1214 (Sinop'un ilk fethi); Sinop fethi günü atlas 1214-11-02 ↔ Vasiliev 11-01 ↔ Gerland 11-08 | AÇIK (hakem yok; karta ölüm tarihi yazılmadı) | data/ekokuma_roma_bizans_1212.js ic_not |
| Ç-EO-2 | 12.12 | Trabzon'un kuruluşu | Gürcü yıllıkları 1198 ↔ Panaretos Nisan 1204 (Keçiş: Haçlı fethinden kaçış anlatısı çürük) | AÇIK | data/ekokuma_roma_bizans_1212.js ic_not |
| Ç-EO-3 | 12.12 | Sulla'nın yasaklı listeleri · Spartacus kaçak sayısı · Milvius vizyonu | Plutarkhos 80+220+220 ↔ Appianos 40 senatör+1600 şövalye; Plutarkhos 78 ↔ Appianos ~70 kaçak; Lactantius rüya ↔ Eusebios öğle haçı | AÇIK (modern hakemli üçüncü kaynak okunmadı) | data/ekokuma_roma_antik_1212.js ic_not |
| Ç-EO-4 | 12.12 | Kariye'nin tamamlanışı | atlas 1321-06-01 ↔ Ousterhout 2023 (Brill, s. 5-6; Smyrlis 2022'ye dayanarak) "1317'den önce" | AÇIK (Smyrlis REB 80 okunmadı; ikinci bağımsız teyit yok) | data/ekokuma_roma_bizans_b_1212.js ic_not |
| Ç-EO-5 | 12.12 | Fâtih'in Atina ziyareti 1458 | atlas 1458-08-01 ↔ Gregorovius (19. yy) Ağustos 1458'in son haftası | AÇIK (modern hakem yok) | data/ekokuma_roma_bizans_b_1212.js ic_not |
| Ç38 | 12.12 | HAVVA 12 ARALIK | Gazneli Mahmud'un Merv zaferi 999 | atlas 0999-05-16 ↔ Duman 2012 (GAÜN SBD 11/2, s. 533-534) | 16 Mayıs ↔ 19 Mayıs | ARAŞTIRILMADI (ikinci bağımsız kaynak yok) | Bekliyor |
| Ç39 | 12.12 | HAVVA 12 ARALIK | Muvahhidlerin Merakeş'i alışı | atlas 1147-03-23 ↔ Uçar 2019 (Kalemname 4/7, s. 54) | 1147 ↔ 1146 | ARAŞTIRILMADI; Uçar ikincil kaynağa dayanıyor | Bekliyor (atlas günü kalır) |
| Ç40 | 12.12 | HAVVA 12 ARALIK | Sâmânî ailesine ilk valilikler | atlas 0819-06-28 (Me'mun, Esed'in dört oğlu) ↔ Duman 2012, s. 531-532 | Me'mun ↔ dört oğul Harun Reşid devrinde, Me'mun Ahmed'in yedi oğluna görev verdi | ARAŞTIRILMADI | Bekliyor |
| Ç-HAVVA-1214-T1 | 14.12 | Wang ve Xiao'nun ölümü (655) | Jiu Tang shu 51 kendi içinde çelişir: «縊殺» (asıldı) ↔ el-ayak kesilip şarap küpüne atıldı; Xin Tang shu 76 yalnız ikincisi | AÇIK (modern hakem okunmadı) | data/ekokuma_onem_tang_1214.js ic_not |
| Ç-HAVVA-1214-T2 | 14.12 | Tibet'in Chang'an işgalinin süresi (763) | Zizhi tongjian 223: 戊寅 → 庚寅 = 12 gün ↔ Ren Xiaobo (Gakushuin yıllığı 2, s. 134, 142): 15 gün; aynı makale 庚寅 çekilişini de aktarır | AÇIK (Ren okundu 14.12; üçüncü kaynak yok, kartta iki süre de yazılı) | data/ekokuma_onem_tang_1214.js ic_not |
| Ç-HAVVA-1214-T3 | 14.12 | 845'te dünyaya döndürülen yabancı din adamı | Jiu Tang shu 18: 3.000'den çok ↔ Zizhi tongjian 248: 2.000'den çok | AÇIK (karta sayı yazılmadı) | data/ekokuma_onem_tang_1214.js ic_not |
| Ç-HAVVA-1214-T4 | 14.12 | Huang Chao'nun Kanton'u alışı | Ebû Zeyd: H. 264 (877-878), uzun kuşatma ↔ Zizhi tongjian 253: 879, 9. ay, bir günde | KARAR: 879 (Chaffee, Cambridge 2018, 879 der; atlas 0879 değişmez) | data/ekokuma_onem_tang_1214.js ic_not |
| Ç-HAVVA-1214-A1 | 14.12 | Ca‘fer el-Bermekî'nin idam günü | TDV ‘Ca‘fer b. Yahyâ’: 1 Safer 187 / 29 Ocak 803 ↔ Dalkılıç 2010 (İlahiyat Fak. Dergisi 15:1, s. 188): 30 Muharrem 187 / 30 Ocak 803 | AÇIK (üçüncü kaynak okunmadı; TDV esas; atlas maddesi yalnız yıl taşır: 0803-01-01) | data/ekokuma_onem_abbasi_1214.js ic_not |
| Ç-HAVVA-1214-S1 | 14.12 | Bencao Gangmu'nun basım yılı ve yazım süresi | Nappi 2010 ve Hayek 2021: 1596 ↔ Unschuld (UC Press çevirisi, giriş): 1593; yazım süresi Hayek 30 yıl ↔ Nappi 10 yıl | KARAR (yıl): 1596, iki bağımsız kaynak; atlas 1596-01-01 değişmez. Süre AÇIK, karta yazılmadı | data/ekokuma_onem_song_ming_1214.js ic_not |
| Ç-HAVVA-1214-K1 | 14.12 | Taizong'un ‘babam Göktürklere tâbi oldu’ sözünün günü | Zizhi tongjian 193: 629, 12. ay (Tuli'nin gelişi) ↔ Jiu Tang shu 67 Li Jing (Chen Yinke aktarımı): 630, zafer haberi üzerine | AÇIK (atlas maddesini etkilemez) | data/ekokuma_onem_tang_1214.js ic_not |
| Ç-HAVVA-1214-K2 | 14.12 | Bağdat'ın temel günü (762) | Dündar 2021 (Allawi hesabı): 31 Temmuz ↔ Pingree, DSB: 30 Temmuz | AÇIK (atlas maddesi yalnız yıl taşır; kartta iki gün de yazılı) | data/ekokuma_onem_abbasi_1214.js ic_not |
| Ç-HAVVA-1214-K3 | 14.12 | Mes'ûdî'nin Kanton ölü sayısı (879) | Chaffee 2018: 200.000 ↔ Güneş 2024 (Ebû Zeyd ve Mes'ûdî birlikte): 100-120 bin | KARAR: 200.000 (Lipman 1997, 2. bölüm dn. 10, Levy'ye dayanarak, ve Chaffee 2018); Mes'ûdî'nin metni okunmadı | data/ekokuma_onem_tang_1214.js ic_not |
| Ç-HAVVA-1214-K4 | 14.12 | Fang Xiaoru'nun tahta çıkış fermanını reddetmesi (1402) | Tsai 2001 ve Ge (UW Press), Ming shi'ye dayanarak: sahne yaşandı ↔ Cheng Zhiqiang 2025 (Pengpai, hakemli değil): ilk kez 1457-64'te Guranji'de, sonradan kurulmuş | AÇIK (Li Guyue, Shixue Yuekan 2014/5 okunmadı; kart gizli) | data/ekokuma_onem_song_ming_1214.js ic_not |
| Ç-HAVVA-1214-K5 | 14.12 | 755-764 Tang sayım düşüşünün anlamı (52,9 → 16,9 milyon) | Jiu Tang shu 118: defterler boşaldı, halk dağıldı ↔ Deng 2004 (Population Review 43/2): resmî sayımlar güvenilir, düşüş gerçek nüfus hareketi | AÇIK (hakem okunmadı; kart gizli) | data/ekokuma_onem_tang_1214.js ic_not |
| Ç-HAVVA-1214-K6 | 14.12 | Tek Kırbaç'ta yükümlülük kimin üzerinden hesaplandı | Cui-Caño 2023 (s. 305-306): kadınlar ve çocuklar da hesaba girer ↔ Ming shi 78 (LAB okudu): 丁, 16-60 yaş erkek + arazi | AÇIK (hakem okunmadı; kart gizli) | data/ekokuma_onem_song_ming_1214.js ic_not |
| Ç-HAVVA-1214-K7 | 14.12 | İbnü'l-Mu‘tez'e biat günü (908) | TDV: 17 Aralık ↔ Arslan 2014 s. 468: 17 Aralık darbe, 18 Aralık biat (21 Rebîülevvel 296) | AÇIK (kartta iki gün de yazılı; atlas maddesini etkilemez) | data/ekokuma_onem_abbasi_1214.js ic_not |
| Ç-HAVVA-1214-K8 | 14.12 | Cao Lushan davasının tarihi | Hansen: 665-673, büyük olasılıkla 670 öncesi ↔ Arakawa 2005 (s. 238): en erken 670, en geç 673 | AÇIK (kartta iki değer de yazılı) | data/ekokuma_onem_tang_1214.js ic_not |
