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
| Ç-SV-1 | 14.12 | SAVAS-KARTLARI 14 ARALIK | Salamis günü | atlas -0479-09-29 ↔ Livius 29 Eylül 480 ↔ Rickard (historyofwar.org, hakemli değil) 23/24 Eylül 480 | yıl MÖ 480 (astronomik -0479) ve gün | ARAŞTIRILMADI (hakemli ikinci kaynak yok) | Bekliyor | data/ekokuma_savas_1214.js sv-salamis-480 |
| Ç-SV-2 | 14.12 | SAVAS-KARTLARI 14 ARALIK | Kâdisiye yılı/günü | atlas 0636-02-14 ↔ TDV (DİA özeti, kureansiklopedi) 15/636, 14/635 ve 16/637 de anılır | gün kaynakta yok | ARAŞTIRILMADI | Bekliyor | sv-kadisiye-636 |
| Ç-SV-3 | 14.12 | SAVAS-KARTLARI 14 ARALIK | Guadalete günü | atlas/TDV (arama özeti) 26 Temmuz 711 ↔ bazı arama özetleri 19 Temmuz 711 | 26 ↔ 19 Temmuz | ARAŞTIRILMADI (TDV tam metin okunamadı) | Bekliyor | sv-guadalete-711 |
| Ç-SV-4 | 14.12 | SAVAS-KARTLARI 14 ARALIK | Talas ayı | atlas 0751-07-01 (gün yer tutucu) ↔ TDV Zilhicce 133 (Temmuz 751 denk gelir, kaynakta ay yazılı değil) | Temmuz ↔ Ağustos görüşü | ARAŞTIRILMADI | Bekliyor | sv-talas-751 |
| Ç-SV-5 | 14.12 | SAVAS-KARTLARI 14 ARALIK | Preveze günü ve kayıplar | atlas 1538-09-28 ↔ Korpás 2022 (Tarih Dergisi 76) 27/28 Eylül; Türk Deniz Günü 27 Eylül | 27 ↔ 28 Eylül; ~128 gemi/3000 esir ↔ 2 Venedik+1 Papalık kadırga, 5 İspanyol, 36 yakılan | ARAŞTIRILMADI (TDV 403) | Bekliyor | sv-preveze-1538 |
| Ç-SV-6 | 14.12 | SAVAS-KARTLARI 14 ARALIK | Racova Ştefan mevcudu | Guboğlu 1986 (Belleten 198) / Jorga (Yiğit Türker 2022 üzerinden) 30-40 bin ↔ Macar raporu 5.000+1.800 | mevcut | ARAŞTIRILMADI | Bekliyor | sv-racova-1475 |
| Ç-SV-7 | 14.12 | SAVAS-KARTLARI 14 ARALIK | Bağdat kuşatması başlangıcı | atlas 1258-01-22 ↔ 29/30 Ocak saldırı, teslim 10 Şubat (Kubat 2025, Ahbar 4); halife ölümü 10/20 Şubat | 22 ↔ 29 Ocak | ARAŞTIRILMADI (tek ikincil kaynak) | Bekliyor | sv-hulagu-bagdat-1258 |
| Ç-SV-8 | 14.12 | SAVAS-KARTLARI D1 | Dımaşk kuşatması (II. Haçlı) | atlas 1148-05-22 ↔ Küre/DİA Temmuz 1148 | Mayıs ↔ Temmuz | ARAŞTIRILMADI (hakemli ikinci kaynak yok) | Bekliyor | data/ekokuma_savas_d1_1214.js |
| Ç-SV-9 | 14.12 | SAVAS-KARTLARI D1 | VII. Haçlı: Dimyat | atlas 1249-06-08 ↔ Küre/DİA yalnız 1249; Dimyat teslimi (Louis) 6 Mayıs 1250 | gün | ARAŞTIRILMADI (hakemli ikinci kaynak yok) | Bekliyor | data/ekokuma_savas_d1_1214.js |
| Ç-SV-10 | 14.12 | SAVAS-KARTLARI D1 | Dan-no-ura (Genpei) | 25 Nisan 1185 ↔ 24 Mart 1185 (Shimonoseki şehir sayfası); atlas Genpei 1180-01-01 ↔ kaynak 20 Haziran 1180 | gün/ay | ARAŞTIRILMADI (hakemli ikinci kaynak yok) | Bekliyor | data/ekokuma_savas_d1_1214.js |
| Ç-SV-11 | 14.12 | SAVAS-KARTLARI D1 | Ōnin başlangıcı | atlas 1467-06-27 ↔ arama özeti Mart 1467 | ay | ARAŞTIRILMADI (hakemli ikinci kaynak yok) | Bekliyor | data/ekokuma_savas_d1_1214.js |
| Ç-SV-12 | 14.12 | SAVAS-KARTLARI D1 | Chioggia başlangıcı | atlas 1378-07-01 ↔ Nisan 1378 / 1376-77 | yıl/ay | ARAŞTIRILMADI (hakemli ikinci kaynak yok) | Bekliyor | data/ekokuma_savas_d1_1214.js |
| Ç-SV-13 | 14.12 | SAVAS-KARTLARI D1 | Anarşi başlangıcı ve antlaşma yeri | 1135/1138/1139; Wallingford ↔ Winchester ↔ Westminster | yıl/yer | ARAŞTIRILMADI (hakemli ikinci kaynak yok) | Bekliyor | data/ekokuma_savas_d1_1214.js |
| Ç-SV-14 | 14.12 | SAVAS-KARTLARI D1 | Kandiye teslim günü | 27 Eylül 1669 (arama özeti) ↔ 6 Eylül 1669 (bir akademik kaynak) | gün | ARAŞTIRILMADI (hakemli ikinci kaynak yok) | Bekliyor | data/ekokuma_savas_d1_1214.js |
| Ç-SV-15 | 14.12 | SAVAS-KARTLARI D1 | Safevî barışı | EBSCO: 1588 (I. Abbas aşağılayıcı barış) ↔ atlas/arama 1590 (21 Mart) | yıl | ARAŞTIRILMADI (hakemli ikinci kaynak yok) | Bekliyor | data/ekokuma_savas_d1_1214.js |
| Ç-SV-16 | 14.12 | SAVAS-KARTLARI D1 | İngiliz İç Savaşı başlangıcı | atlas 1642-09-01 ↔ Nottingham sancağı 22 Ağustos 1642 (bilgiden, okunmadı) | gün | ARAŞTIRILMADI (hakemli ikinci kaynak yok) | Bekliyor | data/ekokuma_savas_d1_1214.js |
| Ç-SV-17 | 14.12 | SAVAS-KARTLARI D1 | Birinci Osmanlı-Venedik Savaşı | atlas 1463-01-01 ↔ savaş 28 Temmuz 1463 (arama özeti) | gün | ARAŞTIRILMADI (hakemli ikinci kaynak yok) | Bekliyor | data/ekokuma_savas_d1_1214.js |
| Ç-SV-18 | 14.12 | SAVAS-KARTLARI D1 | Caesar Rubicon | atlas -0048-01-01 ↔ Livius: 10/11 Ocak MÖ 49 gecesi | yıl/gün (atlas -0048-01-10 önerisi) | ARAŞTIRILMADI (hakemli ikinci kaynak yok) | Bekliyor | data/ekokuma_savas_d1_1214.js |
| Ç-SV-19 | 14.12 | SAVAS-KARTLARI D1 | İspanya Veraset Savaşı başlangıcı | atlas 1701-01-01/1701-09-07/1702-05-15 ↔ EBSCO 26 Mayıs 1701 | gün | ARAŞTIRILMADI (hakemli ikinci kaynak yok) | Bekliyor | data/ekokuma_savas_d1_1214.js |
