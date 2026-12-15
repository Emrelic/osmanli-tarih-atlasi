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
| Ç18 | 14.12 | Pakistan–Çin ve Ürdün–İsrail 2000 sınırı | Natural Earth 10m (bugünkü) ↔ CShapes 2.0 (2000-06-15): ortak sınır kapsaması %75 / %78 (361↔450 km, 310↔381 km); Şaksgam/Keşmir ve Ölü Deniz–Akabe kesimleri farklı çiziliyor | Hakem YOK (hat yazılmadı; üçüncü/dördüncü kaynak: IBRU/IBS sınır raporu, antlaşma ekleri aranacak) | denetim/HARITA-2000-DENETIM-1214.md §7 |
| Ç19 | 14.12 | Moğolistan–Çin sınırı | NE 10m ↔ CShapes 2.0: p95 5,5 km (kapsama %94,5) | Hakem YOK (eşik 5 km gevşetilmedi; hat yazılmadı; 1962 antlaşması ekleri okunacak) | denetim/HARITA-2000-DENETIM-1214.md §7 |
| Ç-GUN-1 | 15.12 | UMIT 15 ARALIK | Bosna-Hersek bağımsızlık ilanı (m-031610, tür bolunme) | atlas 1992-01-01 ↔ arama özetleri/Badinter Görüş 4: referandum 29 Şubat-1 Mart, ilan 3 Mart 1992 (m-018850 zaten 1992-03-03) | 1992-01-01 ↔ 1992-03-03 | AÇIK (ön bulgu; iki akademik/resmî kaynak okunmadı; atlas içinde kendi kendine çelişki: iki ayrı madde) | data/kronoloji (m-031610) |
| Ç-GUN-2 | 15.12 | UMIT 15 ARALIK | Hebron Protokolü (m-031889) | atlas 1997-01-01 (günü doğrulanamamış) ↔ ön bulgu 1997-01-15 imza / 16-17 Ocak yeniden konuşlanma (kaynaklar tutarsız: biri 15, öteki 17) | 01-01 ↔ 01-15/17 | AÇIK (BM PeaceMaker PDF 403, mfa.gov.il bağlantısı koptu; kabul edilen kaynak okunmadı) | m-031889 |
| Ç-GUN-3 | 15.12 | UMIT 15 ARALIK | Huambo yönetiminin çöküşü (m-031027) | atlas 1976-02-11 ↔ Harvard Crimson/arama özetleri 1976-02-08 (atlasta m-031026 zaten 02-08) | 02-11 ↔ 02-08 | AÇIK (ön bulgu; akademik kaynak okunmadı; kendi içinde çift madde) | m-031027 |
| Ç-GUN-4 | 15.12 | UMIT 15 ARALIK | Ellice'in Gilbert'tan ayrılışı (m-030955) | atlas 1975-01-01 ↔ ön bulgu: ayrı bağımlılık 1975-10-01 (Tuvaluan Order), ayrı yönetim 1976-01-01 (atlas m-031020 1976-01-01 zaten) | 1975-01-01 ↔ 1975-10-01 | AÇIK (UK Hansard 7 Ağu 1975 ve British Library EAP okunmadı) | m-030955 |
| Ç-GUN-5 | 15.12 | UMIT 15 ARALIK | Moritanya-Polisario Cezayir anlaşması (m-031153/031154/018772) | atlas 1979-08-05 ↔ UCDP 5 Ağustos, BM A/34/427 10 Ağustos | 08-05 ↔ 08-10 | ARAŞTIRILMADI (iki kaynak tam okunmadı; Fas'ın Vadi ez-Zeheb ilhakı 11 mi 14 Ağustos belli değil, m-031157) | m-031153 |
| Ç-GUN-6 | 15.12 | UMIT 15 ARALIK | İspanyol Fas himayesi sonu (m-018624) | atlas m-018624 1956-04-05 ↔ ajan kaynağı 1956-04-07 (Madrid ortak bildirisi); atlasta m-030294/m-030291 zaten 1956-04-07 | 04-05 ↔ 04-07 | AÇIK (tek kaynak okundu; ciram PDF'i zaman aşımı; m-018624 muhtemel mükerrer, taşımak/kırılma ±30 gün kuralıyla birlikte) | m-018624 |
| Ç-GUN-7 | 15.12 | UMIT 15 ARALIK | Tarfaya (Cabo Juby) Fas'a devri (m-030365) | atlas 1958-04-10 ↔ ajan kaynağı: antlaşma 1 Nisan (m-030363), devir 17 Nisan 1958 | 04-10 ↔ 04-17 | AÇIK (tek kaynak; 10 Nisan görülmedi) | m-030365 |
| Ç-GUN-8 | 15.12 | UMIT 15 ARALIK | Eritre-Etiyopya federasyonu yürürlüğe girişi (m-030176, m-030177, m-018600) | atlas 11 Eylül (m-030176) ve 15 Eylül (m-030177, m-018600) ayrı yazılı; UN Yearbook: kuruluş (Federal Act onayı) 11 Eylül, 15 Eylül cümlesi kesik okundu | 09-11 ↔ 09-15 | AÇIK (iki gün ayrı hukukî olay olabilir; UN Yearbook 1952 tam okunmadı) | m-030176 |
| Ç-GUN-8-SONUÇ | 15.12 | UMIT 15 ARALIK | Eritre-Etiyopya federasyonu (m-030176 11 Eylül, m-030177/m-018600 15 Eylül) | **KAPANDI (hakemli):** iki BAĞIMSIZ kaynak okundu: FRUS 1952-54 XI/1 belge 185 + UK Hansard 16 Tem 1952. 11 Eylül = Federal Act onayı / Etiyopya görevlilerinin girişi; 15 Eylül = devir/yürürlük günü. İki ayrı hukukî olay, atlas ikisini de ayrı yazmış: ÇELİŞKİ DEĞİL, düzeltme yok | 09-11 ve 09-15 ayrı olay | KAPANDI (konu bir daha araştırılmaz) | m-030176 |
| Ç-GUN-6-SONUÇ | 15.12 | UMIT 15 ARALIK | İspanyol Fas himayesi sonu (m-018624 5 Nisan) | 5 Nisan'ı veren hiçbir kaynak yok; 7 Nisan'ı veren: Montoro (UNED) tam okundu; UNTS künyesi yalnız arama özetinde (okunmadı); CShapes teknik bitiş günü 6 Nisan | 04-05 ↔ 04-07 | **KAPANIŞ ÖNERİSİ 7 Nisan** (tek tam okunmuş akademik kaynak; çift teyit EKSİK, bu yüzden satır AÇIK kalır). m-018624 muhtemel mükerrer, bkz. BORÇ D-GUN-1951-1970-3 | m-018624 |
| Ç-GUN-7-SONUÇ | 15.12 | UMIT 15 ARALIK | Tarfaya (Cabo Juby) devri (m-030365 10 Nisan) | ikinci turda dört gün çıktı: Cintra antlaşması 1 Nisan; devir 10 Nisan (yalnız ikincil dipnot: Canales ve del Rey 2010, s.251, kitap açılmadı); Fas resmî anma 15 Nisan; Villa Bens bayrak indirme 19 Mayıs (El Faro de Ceuta). **17 Nisan'ı veren okunmuş sayfa YOK** (ilk turdaki 17 Nisan iddiası düştü) | 04-10 ↔ 04-15 ↔ 05-19 | AÇIK (iki bağımsız okunmuş kaynak çıkmadı; atlas 10 Nisan kalır, 15 Nisan ve 19 Mayıs ic_not'ta beyan edilmeli) | m-030365 |
| Ç-GUN-9 | 15.12 | UMIT 15 ARALIK | Kanal Adaları'nın Alman işgali (m-029635, atlas 1940-06-30) | Guernsey 30 Haziran (okunmadı) ↔ Jersey 1 Temmuz 1940 (Jersey hükümeti resmî sayfası, okundu) | 06-30 ↔ 07-01 | AÇIK (iki ada ayrı gün olabilir; öneri: maddeyi Guernsey/Jersey diye ayır ya da ic_not'ta iki gün beyan; Guernsey kaynağı okunmadı) | m-029635 |
| Ç-GUN-10 | 15.12 | UMIT 15 ARALIK | Pakistan Dominyonu'nun doğuşu (m-018531, atlas 1947-08-14) | atlas 14 Ağustos (Karaçi Meclis töreni, Pakistan'ın kendi kutlama günü; arama özeti, okunmadı) ↔ Indian Independence Act 1947 md.1 'appointed day' = 15 Ağustos (okundu, tek kaynak) | 08-14 ↔ 08-15 | AÇIK (iki ayrı hukukî/tören günü olabilir; TDV Pakistan maddesi ve ikinci bağımsız kaynak okunmadı; hakem için üçüncü kaynak lazım) | m-018531 |
| Ç-GUN-11 | 15.12 | UMIT 15 ARALIK | Koç Bihar'ın Hindistan'a katılışı (m-030049, m-018572, atlas 1949-01-01 'yalnız yıl') | atlas 1 Ocak 1949 ↔ ajan kaynağı (resmî hükümet sitesi, tek kaynak): anlaşma 28 Ağustos 1949, devir 12 Eylül 1949, Batı Bengal'e katılış 19 Ocak 1950; '1 Ocak 1950' iddiası okunmadı | 1949-01-01 ↔ 1949-09-12 | AÇIK (atlas günü kaynağa göre YANLIŞ görünüyor; tek resmî kaynak, çift teyit yok; m-030049 b alanı 'yalnız yılı biliniyor' diyor ve yıl bile tutmuyor olabilir) | m-030049 |
