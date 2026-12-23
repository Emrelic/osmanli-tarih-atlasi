# Olay-harita uyum: grup 6, 8, 10 incelemesi (KASA, 23 Aralık 2026)

Veriye yazılmadı, ölçüm aracı koşturulmadı. Girdi: `avusturya.tsv` (dal `origin/olay-harita-inc-avusturya`), `fransa.tsv`, `grup10.tsv`. Zincirler `data/yerlesimler*.js`ten okundu.

"okundu" = sayfa bu turda açıldı (WebFetch, küçük model alıntıladı: veriye yazmadan önce alıntı gözle doğrulanmalı). "kayıttan" = maddenin/zincirin `kaynak:` alanı, yeniden okunmadı.

## Tekrar taraması

`inceleme-avusturya.md`, `inceleme-fransa.md` ve bunları derleyen `inceleme-HAVVA.md` "kaynak okunmadı" diyor: kaynaklı inceleme sayılmadı. `A-adaylari-EMRELIC-5-7-9-10.md` yalnız mekanik sınıf. Kaynaklı/kayıt okunmuş önceki karar yalnız `inceleme-grup7-KASA`, `grup9-KASA`, `grup15-KASA`da var.

| grup | UYUMSUZ | önceden incelenmiş | bu turda (ortak dahil) | kalan |
|---|---|---|---|---|
| 6 | 68 | 3 | 65 | 0 |
| 8 | 44 | 11 | 33 | 0 |
| 10 | 27 | 4 | 23 | 0 |

### Önceden incelenmiş satırlar (yeniden bakılmadı)

| grup | satır | önceki karar |
|---|---|---|
| 6 | m-017512 1920-01-01 italya | g7 GERÇEK-GÜN |
| 6 | m-013127 1707-01-01 habsburg | g9 ARAÇ |
| 6 | m-016577 1899-02-12 almanya | g9 TASARIM |
| 8 | m-011920 1598-05-02 fransa | g9 GERÇEK-ZİNCİR |
| 8 | m-011973 1601-01-17 fransa | g7 GERÇEK-ZİNCİR |
| 8 | m-013718 1760-03-24 sardinya-piyemonte | g7 TASARIM |
| 8 | m-015622 1856-12-02 fransa-cumhuriyet | g9 TASARIM |
| 8 | m-012707 1668-05-02 fransa | g9 ARAÇ |
| 8 | m-012786 1678-09-17 fransa | g9 ARAÇ |
| 8 | m-012851 1684-06-07 fransa | g9 ARAÇ |
| 8 | m-012967 1691-04-10 fransa | g9 ARAÇ |
| 8 | m-012986 1692-06-30 fransa | g9 ARAÇ |
| 8 | m-014262 1795-07-22 ispanya | g9 ARAÇ |
| 8 | m-014590 1809-05-17 fransa-cumhuriyet | g7 ARAÇ |
| 10 | m-013094 1702-10-06 hollanda | g9 ARAÇ |
| 10 | m-017154 1916-08-17 hollanda-dogu-hint | g9 GERÇEK-GÜN / g15 GERÇEK-ZİNCİR |
| 10 | m-012232 1625-06-05 ispanya | g9 ARAÇ |
| 10 | m-012264 1629-09-14 hollanda | g9 ARAÇ |

## Sınıf toplamı (tekil satır)

| sınıf | g6 (yeni) | g8 (yeni) | g10 | toplam |
|---|---|---|---|---|
| GERÇEK-GÜN | 3 | 3 | 2 | 8 |
| GERÇEK-ZİNCİR | 7 | 1 | 4 | 12 |
| ARAÇ | 21 | 10 | 12 | 43 |
| TASARIM | 20 | 10 | 4 | 34 |
| BAYAT | 3 | 0 | 1 | 4 |
| BELİRSİZ | 3 | 1 | 0 | 4 |

## Grup 6: Avusturya / Kutsal Roma / Macaristan

| satır | karar | bulgu / öneri |
|---|---|---|
| m-016282 1884-01-01 almanya | GERÇEK-GÜN | Madde 1884-01-01; ilan **Kasım 1884** (Mioko 4 Kasım: GHDI, okundu). Zincirdeki anakara günü 11-03 ayrıca teyit edilmeli (3 Kasım Matupi olarak geçiyor; yalnız arama özeti). |
| m-013851 1772-01-01 habsburg | GERÇEK-GÜN | Zincir 1772-08-05 (Petersburg taksim antlaşması), madde 01-01. Günün zincirdeki dayanağı dzieje.pl (popüler portal): akademik teyit gerekir (bu turda aranmadı). |
| m-009035 1398-10-12 litvanya-buyuk-dukalik | GERÇEK-ZİNCİR | Salynas (VLE, kayıttan): Samogitya Tarikat'a. `Šiauliai` 1281-1569 kesintisiz Litvanya; Telšiai/Raseiniai noktası yok. |
| m-012471 1645-12-16 erdel | GERÇEK-ZİNCİR | `Kassa`, `Tokaj`, `Ungvár`, `Munkács` 1645'te kesintisiz `macaristan-habsburg`; yedi kontluk dilimi yok (kayıt: Britannica). |
| m-013969 1779-05-13 habsburg | GERÇEK-ZİNCİR | Innviertel (Braunau, Ried, Schärding) noktası bulunamadı (kayıt: GHI). |
| m-017538 1920-03-31 romanya-kralligi | GERÇEK-ZİNCİR | `Debrecen`'de 1919-20 Rumen işgali `isg:` yok (kayıt: Fedinec, Perczel). Başlangıç günü okunmadı. |
| m-009290 1415-01-01 isvicre | GERÇEK-ZİNCİR | Aargau kentlerinin (Aarau, Zofingen, Lenzburg, Brugg) noktası bulunamadı; gün Nisan 1415 (HLS, kayıttan). |
| m-005002 1091-01-01 macaristan | GERÇEK-ZİNCİR | `Zagreb` zinciri 1272'de başlıyor; 1091 kırılması yok (TDV Hırvatistan, kayıttan). |
| m-008559 1358-05-27 dubrovnik | GERÇEK-ZİNCİR | Višegrad **27.V.1358** (Hrvatska enciklopedija; Pešorda Vardić, Dubrovnik Annals 10; kayıttan). `Dubrovnik` ve devralan noktalar 02-18 (Zadar) kullanıyor; zincirin kendi notu da bunu söylüyor. |
| m-007519 1272-01-01 macaristan | ARAÇ | `Vidin` 1272-01-01 birebir; net alan ölçütü yerel kaybı göremiyor. |
| m-007703 1284-01-01 macaristan | ARAÇ | `Belgrad` 1284 birebir; `taraflar` sırası. |
| m-017406 1918-11-22 belcika | ARAÇ | `Brüksel` `isg:` bitişi 1918-11-22 birebir. Kaynak Vikipedi + WFA (ihlal adayı). |
| m-008408 1348-01-01 polonya-erken | TASARIM | Tanıma; `Breslau` 1335'ten beri `bohemya`. |
| m-009156 1404-05-23 polonya-erken | TASARIM | Statü aynen kalıyor. |
| m-009524 1435-12-31 polonya-erken | TASARIM | Barış; kayıt sınır değişimi bulamadığını yazıyor. |
| m-017585 1920-08-30 cekoslovakya | TASARIM | Askerî tahliye; `Ungvár` 1919-09-10'dan `cekoslovakya`. |
| m-017586 1920-08-31 polonya | TASARIM | Sekiz köy; nokta ölçeği altında. |
| m-013926 1776-07-04 habsburg | TASARIM | Tahdit senedi; devir 1775. |
| m-018314 1944-03-19 almanya | TASARIM | İşgal, egemenlik sürüyor. Macaristan'a `isg:` katmanı isteniyorsa ayrı karar (Belçika'da var). |
| m-004435 1038-01-01 almanya | BAYAT | Madde `arles-kralligi` boyası yokken üretilmiş; zincir artık 1032-09-06 arles -> almanya. 1038 maddesi düşmeli ya da 1032-09-06'ya bağlanmalı. |
| m-010061 1479-01-01 macaristan | BELİRSİZ | `Olomouc`/`Breslau` `bohemya`; Corvinus bunları Bohemya tacı toprağı olarak tuttu: taç mı kişisel hâkimiyet mi modelleneceği karar. Gün: Temmuz 1479 (ADB, kayıttan); 21 Temmuz yalnız Vikipedi/turizm sitesi. |
| m-008524 1355-12-20 macaristan | BELİRSİZ | ÇELİŞKİ (aşağıda). Madde günü Duşan'ın ölüm gününden türetilmiş: kaynaklı gün değil. |

Başka grup tablosunda incelenen ortak satırlar: m-014323 (ARAÇ), m-010131 (TASARIM), m-014266 (ARAÇ), m-014801 (TASARIM), m-017565 (GERÇEK-GÜN), m-010570 (ARAÇ), m-010572 (ARAÇ), m-039421 (BAYAT).

Kalan 35 satır aşağıda "grup 6: kalan 35" bölümünde.

## grup 6 — kalan 35

İkinci tur (KASA, 23 Aralık). "özetten" = WebFetch/arama özeti; "PDF" = metin yerelde pypdf ile okundu; "kayıttan" = yeniden okunmadı. ARAÇ satırlarında zincir kırılması madde günüyle birebirdir.

| satır | karar | bulgu / öneri |
|---|---|---|
| m-013601 1746-01-01 habsburg | GERÇEK-GÜN | R. Tamalio, DBI «Gonzaga, Giuseppe Maria» (Treccani, özetten, iki kez): Avusturyalılar Guastalla'yı **3 Nisan 1746**'da işgal etti; dük **15 Ağustos 1746**'da öldü. Madde ve `Guastalla` zinciri 01-01 yer tutucu. Fiilî devir esas alınırsa 1746-04-03 (hanedan sönmesi 08-15 maddeye yazılır). Ayrıca `habsburg`/`avusturya` takma adı (araç). |
| m-011531 1571-03-10 erdel | TASARIM | Speyer onayı unvan ve tanıma; Partium zaten Erdel tarafında (`Zilah` 1556'dan `erdel`, `Varad` 1557'den v: tâbilik). İmza günü bu turda aranmadı. |
| m-013873 1773-09-30 lehistan | TASARIM | Meclis onayı; devir zincirde 1772-08-05 (`Lvov`, `Polotsk`). |
| m-014305 1797-01-26 rusya | TASARIM | Kayıt kendisi "toprak değiştirmez" diyor; devir 1795. |
| m-014863 1820-11-23 karadag | TASARIM | Sınır tahdidi; `Cetinje` değişmez (kayıttan). |
| m-015436 1848-03-05 habsburg | TASARIM | Küçük parseller, nokta yok. **Metin hatası:** Schirgiswalde 1848'de değil **4 Temmuz 1845**'te Saksonya'ya devredildi; 5 Mart 1848 «Haupt-Gränz und Territorial-Recess» Niederleutersdorf ile Weigsdorf/Ullersdorf'u düzenler, devir 12 Mart 1849 (M. Donath, *Sächsische Heimatblätter* 2018/2, PDF). `d:`den Schirgiswalde ve "altı hafta" cümlesi gözden geçirilmeli. |
| m-016747 1908-10-07 habsburg | TASARIM | `Saraybosna`/`Bihaç`: `isg:` avusturya -> `s:` avusturya, boya aynı. Zincir 10-05 (ferman tarihi), madde 10-07 (ilan): ÇELİŞKİ 4. |
| m-017292 1918-03-29 sovyet-rusya | TASARIM | Onay teatisi; fiilî işgal ve bağımsızlıklar zincirde ayrı günlerde. |
| m-017608 1920-12-17 saar | TASARIM | Sınır notaları; `Saarbrücken` 1920-01-10'dan `saar-havzasi-mandasi`. |
| m-017676 1922-01-01 macaristan-naiplik | TASARIM | `Sopron` hiç Avusturya'ya verilmemiş (1918-1946 `macaristan-naiplik`): fiilî idare değişmediği için doğru (kayıt: MNL OL). |
| m-016190 1879-06-24 isvicre | TASARIM | Sınır tahdidi; `Konstanz` almanya kalıyor. Başlıktaki "Untersee" hatası kayıtta beyanlı, `d:`de de var. |
| m-016461 1893-07-21 isvicre | TASARIM | Ren hattı; nokta devri yok. `odak_yer:["Macaristan"]` yanlış (668 km sapmanın nedeni): düzeltme adayı. |
| m-016897 1913-03-11 almanya | TASARIM | Sınır tarifi; `Yola` değişmiyor. |
| m-016327 1885-04-01 almanya | TASARIM | Nüfuz alanı. 04-01 yer tutucu (kaynak "Nisan-Haziran" diyor, beyansız); dayanak NTU sayfası "genel tarihyazımı". |
| m-018168 1941-04-11 macaristan-naiplik | ARAÇ | `Subotica` `s:` ve `isg:` 1941-04-11. Aynı dilimde hem `s:` hem `isg:` macaristan: çift kayıt, ayrıca bakılmalı. |
| m-018382 1944-10-10 macaristan-naiplik | ARAÇ | `Subotica` 1944-10-10 birebir. `tur:toprak-kazanc` yanlış (Macaristan kaybediyor). |
| m-017102 1916-01-13 habsburg | ARAÇ | `Cetinje` `isg:` 1916-01-13 birebir. |
| m-018026 1938-11-02 macaristan-naiplik | ARAÇ | `Ungvár`, `Munkács`, `Kassa` 1938-11-02; `tur:toprak-kayip` ama `devlet` kazanan. |
| m-016978 1914-08-20 almanya | ARAÇ | `Brüksel` `isg:` 1914-08-20 birebir. |
| m-016971 1914-08-07 almanya | ARAÇ | `Liège` `isg:` birebir. Vikipedi (ihlal adayı). |
| m-017000 1914-10-10 almanya | ARAÇ | `Anvers` `isg:` birebir. Vikipedi (ihlal adayı). |
| m-017001 1914-10-11 almanya | ARAÇ | `Gent` `isg:` birebir. Vikipedi (ihlal adayı); 10-11/10-12 ÇELİŞKİ 6. |
| m-018103 1940-05-18 almanya | ARAÇ | `Eupen`, `Malmedy`, `St. Vith` 1940-05-18; yön (`devlet` kazanan, `tur` kayıp). |
| m-018396 1944-11-06 almanya | ARAÇ | `Middelburg` `isg:` bitişi birebir. Vikipedi (ihlal adayı). |
| m-018446 1945-04-14 almanya | ARAÇ | `Arnhem` birebir. Vikipedi (ihlal adayı). |
| m-018448 1945-04-15 almanya | ARAÇ | `Leeuwarden` birebir. Vikipedi (ihlal adayı). |
| m-018449 1945-04-16 almanya | ARAÇ | `Groningen` birebir. Vikipedi (ihlal adayı); 16/18 Nisan ÇELİŞKİ 7. |
| m-018460 1945-05-05 almanya | ARAÇ | `Rotterdam`, `Amsterdam`, `Utrecht`, `Leiden`, `Delft` birebir (teslim günü). Vikipedi (ihlal adayı). |
| m-017497 1919-09-10 avusturya | ARAÇ | `Lvov`, `Zadar`, `Krk`, `Ungvár` 09-10 kırılması var; `taraflar`da yalnız avusturya-cumhuriyet. **Metin/zincir adayı:** `Ungvár`/`Munkács` Macaristan toprağıydı, Macaristan Saint-Germain'e taraf değil; `Kassa` Trianon gününü (1920-06-04) kullanıyor. Trianon md. 48 bu turda okunmadı. |
| m-008755 1379-01-01 almanya | ARAÇ | `Feldkirch` 1379 birebir; `habsburg`/`avusturya`, yön (kayıt: NDB). |
| m-010345 1500-04-12 almanya | ARAÇ | `Lienz` 1500-04-12 birebir; aynı kalıp (kayıt: NDB). |
| m-010766 1523-01-01 almanya | ARAÇ | `Bregenz` 1523 birebir; aynı kalıp. HLS 403 (kayıtta özetten) + Vikipedi. |
| m-017386 1918-11-12 habsburg | BAYAT | `Haliç` zinciri 11-12'de `bati-ukrayna-halk-cumhuriyeti`: madde metni "sahibi belirsiz" bayat; `taraflar` güncellenmeli. 11-12 günü atlasın Habsburg künye ucundan alınmış (atlas dayanak olamaz). |
| m-039422 1744-05-25 prusya | BAYAT | `Emden`, `Borkum`, `Norderney` 1744-05-25 birebir; m-039421 ile aynı durum, koşu sonrası ölç. |
| m-017407 1918-11-23 belcika | BELİRSİZ | `Anvers`, `Gent`, `Liège` `isg:` bitişi 11-23 birebir, ama gün doğrulanmamış (kayıt `ic_not`: Gent 10/11 Kasım). Vikipedi (ihlal adayı). 1914-1918-online bot engeli: denenmedi. |

## Grup 8: Fransa

| satır | karar | bulgu / öneri |
|---|---|---|
| m-010896 1532-01-01 fransa | GERÇEK-GÜN | Ferman "Nantes, **Ağustos** 1532" (Wikisource metni, okundu); madde 01-01. En az `1532-08`. 13 Ağustos (zincirdeki gün) yalnız Vikipedi'de görüldü: teyitsiz. |
| m-016443 1892-01-01 fransa-cumhuriyet | GERÇEK-GÜN | Sözleşme **1892-12-08**, Paris (FRUS 1893 d298, okundu: "Done at Paris, December 8, 1892"). Madde 01-01; `kaynak:` globalsecurity.org akademik değil. |
| m-007132 1249-05-16 fransa | GERÇEK-GÜN | **1249-06-06**: J. Monfrin, CRAI 120/2 (1976) 268-285 (Persée, okundu): 5 Haziran çıkarma, "Le 6 juin, saint Louis fit occuper la ville". Atlas 05-16 hicrî Safer 647 kesişim başı (TDV "Mayıs"); 6 Haziran da Safer içinde. `Dimyat` zinciri birlikte taşınır. |
| m-012242 1627-01-01 fransa | GERÇEK-ZİNCİR | `Basseterre` zinciri 1713'te `ingiltere` ile başlıyor; madde ve `kaynak:` (Pendery) 1627'den Fransız sektörü diyor. 1627-1713 fransa dilimi (ara İngiliz işgalleri ayrıca kaynakla). |
| m-014323 1797-10-17 habsburg | ARAÇ | `Split`/`Zadar` 1797-10-17 birebir; `habsburg` -> `avusturya` takma adı yok. |
| m-014266 1795-10-01 fransa-cumhuriyet | ARAÇ | `Brüksel` 1795-10-01 birebir; yer "Viyana". |
| m-014633 1810-11-12 fransa-cumhuriyet | ARAÇ | `Sion` 1810-11-12 birebir; yer "Paris". |
| m-014713 1813-12-01 isvicre | ARAÇ | `Sion` 1813-12-01 -> `__BOSLUK__`; madde `devlet:isvicre` yanlış (kaybeden Fransa). |
| m-017105 1916-02-18 fransa-cumhuriyet | ARAÇ | `Yaunde` 1916-02-16, madde 02-18 (pencere içinde); yer "Paris". Gün dayanağı Vikipedi (ihlal adayı). |
| m-017478 1919-07-10 fransa-cumhuriyet | ARAÇ | Deklarasyon hat tanımı; yer "Paris", ölçülen değişim 12 gün kayık. |
| m-016983 1914-08-26 alman-togo | ARAÇ | `Atakpamé` `isg:` 1914-08-26 birebir. |
| m-016798 1911-07-19 fransa-cumhuriyet | ARAÇ | `Selâ` `isg:` 1911-07-19 birebir. |
| m-018593 1950-05-02 hindistan-cumhuriyeti | ARAÇ | `Çandernagor` 1950-05-02 birebir; enklav, 50 km² eşiği. |
| m-014781 1815-06-09 prusya | ARAÇ | `Eupen`/`Malmedy` 1815-06-09 birebir; yön. |
| m-010131 1482-12-23 fransa | TASARIM | Arras 1482 çeyiz vaadi; `Arras` zinciri o gün değişmez. Not: zincirin 1493-01-01 ucu yer tutucu (Senlis Mayıs 1493; gün akademik kaynakla okunmadı). |
| m-017697 1922-07-20 fransiz-kamerun-mandasi | TASARIM | Statü onayı; kayıt "hat değişmedi" diyor. |
| m-016830 1912-03-30 fas-fransiz-himayesi | TASARIM | Zincir kırılması var; künye `harita:"fas"`, boya aynı. |
| m-016361 1887-06-26 qing-hanedani | TASARIM | Sınır tarifi; yerleşim el değiştirmiyor. |
| m-016521 1896-08-07 qing-hanedani | TASARIM | Sınır sözleşmesi onayı; `Muang Sing` devri yok. |
| m-007482 1270-01-01 fransa | TASARIM | fransa -> fransa; madde zincir bölünmesinden üretilmiş, "el değiştirdi" metni yanlış. |
| m-008186 1331-01-01 fransa | TASARIM | fransa -> fransa (aynı üretim kalıbı). |
| m-005933 1173-01-01 fransa | TASARIM | fransa -> fransa (aynı). |
| m-002813 0796-01-01 frank | TASARIM | Yağma/biat; kalıcı devir değil. |
| m-018622 1956-03-02 fas-krallik | TASARIM | `Rabat` 1956-03-02 kırılması var; boya `fas` aynı. |
| m-012063 1607-07-18 fransa | BELİRSİZ | `Foix` 1607-01-01, madde 07-18. Ferman Temmuz 1607; gün için akademik kaynak bulunmadı. `kaynak:` franco.wiki/areq.net (Vikipedi kopyası: ihlal adayı). |

Başka grup tablosunda incelenen ortak satırlar: m-013610 (ARAÇ), m-013624 (ARAÇ), m-014243 (ARAÇ), m-008658 (GERÇEK-ZİNCİR), m-012754 (ARAÇ), m-014721 (ARAÇ), m-014733 (ARAÇ), m-014741 (GERÇEK-ZİNCİR).

## Grup 10: Hollanda / İsveç / Danimarka

| satır | karar | bulgu / öneri |
|---|---|---|
| m-017565 1920-07-05 danimarka | GERÇEK-GÜN | Egemenlik **1920-06-15**'te geçti; 5 Temmuz Paris antlaşması geriye yürürlü (lex.dk «Genforeningen 1920», Fink-Rerup-Pajung, okundu). Zincir doğru; madde `t` 06-15. |
| m-012459 1645-01-01 isvec | GERÇEK-GÜN | Brömsebro **13.8.1645** (lex.dk, M. Linton, okundu; Jülyen) = Gregoryen 08-23. `Visby` zinciri 1645-08-23 doğru; madde 01-01 yer tutucu -> 1645-08-23. |
| m-017615 1920-12-31 finlandiya | GERÇEK-ZİNCİR | Madde yürürlük günü (1920-12-31, LNTS), `Petsamo` zinciri imza günü (10-14). Zincir 12-31'e; yer "Helsinki" ayrıca araç sorunu. |
| m-008658 1369-06-19 burgonya | GERÇEK-ZİNCİR | `Lille` 1369-06-19 fransa -> **burgonya** yazılmış. Treccani EI «Fiandra» (okundu): 1369'da restitüsyonu Louis de Male (Flandre kontu) aldı; Philippe'in Flandre'ı 1384'te başlar. Öneri: 1369 fransa -> flandre, 1384-01-30 -> burgonya; madde metni de. `Douai` birlikte bakılmalı (ölçülmedi). |
| m-014741 1814-05-30 hollanda | GERÇEK-ZİNCİR | `Breda` ve `'s-Hertogenbosch` 1814-05-30'a dek Fransız. P.J. Blok, *Geschiedenis van het Nederlandsche volk* IV (DBNL, okundu): Fransızlar Breda'yı **1813-12-10**'da boşalttı (19 Aralık geri alma denemesi başarısız); Den Bosch **1814-01-27**'de alındı. Paris antlaşması günü fiilî devir değil; `kaynak:` napoleon-empire.org akademik değil. |
| m-010986 1536-10-01 norvec-kralligi | GERÇEK-ZİNCİR | `Trondheim` zinciri 1537-01-01 (yıl yer tutucusu), madde Ekim 1536 (ay). SNL: håndfestning Ekim 1536. Zincir Ekim 1536'ya; gün (30 Ekim) teyit edilemedi. |
| m-013610 1747-05-16 fransa | ARAÇ | `Terneuzen` ve `Hulst` `isg:` 1747-05 kayıtları VAR; araç `isg:` okumuyor. (inc-fransa'nın "zincir yok / C" hükmü yanlış.) |
| m-013624 1749-01-28 hollanda | ARAÇ | `isg:` bitişi 1749-01-28 birebir. |
| m-014243 1794-10-23 fransa-cumhuriyet | ARAÇ | `isg:` 1794-10-23 birebir. |
| m-010570 1515-01-01 habsburg-hollandasi | ARAÇ | `Stavoren` zinciri 1515-01-01 birebir; `devlet` alıcı, `tur` kayıp. Gün yalnız yıl/ay: kalır. Kaynak Vikipedi (ihlal adayı). |
| m-012348 1636-01-01 hollanda | ARAÇ | `Kralendijk` zinciri 1636-01-01 birebir; yıl hassasiyeti, 1634-36 çelişkisi kayıtta zaten beyanlı. |
| m-010572 1515-01-01 habsburg-hollandasi | ARAÇ | `Leeuwarden` zinciri birebir; `tur`/`devlet` ters. m-010570 ile aynı olay. `kaynak:` atlasın kendi maddesi (atlas dayanak olamaz). |
| m-012754 1673-07-01 fransa | ARAÇ | `Maastricht` 1673-07-01 birebir; yön. Kaynak yalnız Vikipedi (ihlal adayı). |
| m-014721 1814-02-02 hollanda | ARAÇ | `Brüksel`/`Gent` zinciri birebir; yön. Kaynak yalnız Vikipedi (ihlal adayı). |
| m-014733 1814-05-04 hollanda | ARAÇ | `Anvers` 1814-05-04 birebir; yön. Kaynak yalnız Vikipedi (ihlal adayı). |
| m-015276 1839-04-19 luksemburg-hollanda-birligi | ARAÇ | `Wiltz`/`Clervaux` 1839-04-19 birebir; yön. `kaynak:` kişisel site transkripsiyonu (ihlal adayı). |
| m-039423 1807-07-09 batav-cumhuriyeti | ARAÇ | `Emden` 1807-07-09 birebir; -140287 km² Prusya kaybı, `devlet` alıcı, yer 319 km. Fiilî ilhak günü ayrıca denetlenmedi. |
| m-013583 1743-08-18 rusya | ARAÇ | `Lappeenranta` 1743-08-18 birebir; `devlet` kazanan, `tur` kayıp. |
| m-011522 1570-12-13 danimarka | TASARIM | Stettin: geçici işgalin iadesi, savaş öncesi sınıra dönüş (kayıt: SNL). Sahiplik kırılması beklenmez. |
| m-014801 1816-06-26 hollanda | TASARIM | Aachen sınır tahdidi; Moresnet noktası yok. |
| m-016691 1905-10-26 norvec | TASARIM | Karlstad: kayıt kendisi "1751 hattı değişmedi" diyor (künye ayrılığı 1905-06-07). |
| m-014734 1814-05-17 norvec-1814 | TASARIM | `tur:kurulus`; zincir `norvec-1814`'ü 02-19'dan başlatıyor. |
| m-039421 1464-01-01 almanya | BAYAT | `Emden` 1464 zincirde var, gövde değişmemiş (tek petek/eşik); koşu sonrası ölç. |

## Kural ihlali adayları (teyitsiz / akademik olmayan dayanak)

- Vikipedi: m-010570, m-012754, m-014721, m-014733, m-017406; m-017105 (gün).
- Vikipedi kopyası: m-012063 (franco.wiki, areq.net).
- Akademik olmayan site: m-016443 (globalsecurity.org), m-015276 (kişisel site), m-014741 (napoleon-empire.org).
- Atlasın kendisi dayanak: m-010572, m-017386 (zincir günü).
- grup 6 kalan 35: Vikipedi m-016971, m-017000, m-017001, m-017407, m-018396, m-018446, m-018448, m-018449, m-018460, m-010766; akademik niteliği belirsiz sayfa m-016327.
- Kaynak cümlesi iddiayı taşımıyor: m-008658 (encyclopedia.com alıntısı yalnız evliliği verir).

## ÇELİŞKİ adayları (CELISKI-DEFTERI'ye)

1. **Belgrad 1354-1355:** TDV «Belgrad» (kayıttan): 1354'te Duşan aldı, ölümünden sonra Macar. J. Kalić, *Balcanica* XLV (2014), s. 79 ve öncesi (PDF okundu): 1319'da Macaristan aldı; Duşan durumu kayda değer ölçüde değiştiremedi. Atlas zinciri (1319-1403 `macaristan`) Kalić ile uyumlu, m-008524 ile çelişik.
2. **'s-Hertogenbosch'un alınışı:** Blok 27 Ocak 1814; arama özetinde 26 Ocak (sayfası okunmadı).
3. **Mora'nın teslimi / Kamerun:** madde m-017105 02-18, `Yaunde`/`Duala` zincirleri 02-16.
4. **Bosna-Hersek ilhakı:** ferman 5 Ekim 1908 (Digithèque MJP, *RGDIP* 1908 s. 32'den; *Wiener Zeitung* 7 Ekim; özetten), TDV 7 Ekim (kayıttan). Zincir 10-05, madde 10-07.
5. **Schirgiswalde devri:** madde m-015436 1848 antlaşmasına bağlıyor; Donath 2018 4 Temmuz 1845.
6. **Gent'e Alman girişi:** madde/zincir 11 Ekim 1914; kayıt `ic_not`: STAM ve VRT 12 Ekim (akademik değil, okunmadı).
7. **Groningen:** madde 16 Nisan 1945; kayıt `ic_not`: yerel site 18 Nisan.

## Okunamayan / bulunamayan

- lillonum.univ-lille.fr PDF'i: 403, yeniden denenmedi.
- DBI «Gonzaga» dışında Guastalla için ikinci kaynak aranmadı. ÖBL / Reichsgesetzblatt 1908 metni bulunamadı. HLS «Montfort» (403, kayıttan): yeniden denenmedi.
- TDV: denenmedi (bu makineden 403), alıntılar kayıttan.
- Håndfestning 30 Ekim 1536, Olomouc 21 Temmuz 1479, Rennes 13 Ağustos 1532, Senlis 1493 günü: akademik teyit yok.
