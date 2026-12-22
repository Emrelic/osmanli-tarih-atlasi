# Olay-harita uyum incelemesi: Avusturya grubu, 68 UYUMSUZ satır

Kaynak: `denetim/OLAY-HARITA-UYUM-2212/avusturya.tsv` (KOŞU ÖNCESİ ölçüm, son koşu 18.12.2026). Yöntem: kronoloji maddesi (b, t, devlet/taraflar, yer, tur) + `data/yerlesimler*.js` `s:` zincirleri + `data/devletler.js` künyesi. `devletler_harita.js` okunmadı (bu worktree'de yok). Zincirler `py` ile `{f,t,d}` üçlüsünden okundu; `kesinlik:`/başka alanla araya girilen kayıtlar okunamadığı için bazı zincirler (örn. Oradea 1557-1692) eksik görünür, bu yerde "zincir eksik okundu" yazıldı. Kaynak okunmadı (atlas içi tutarlılık denetimi); tarih önerisi yoktur, yalnız "hangi iki kayıt çelişiyor" yazıldı.

## Sınıf sayıları

Toplam 68 satır. A ölçüt alarmı: 36 · B madde günü yanlış/çelişkili: 7 · C harita (zincir) hatası muhtemel: 9 · D motor/petek/eşik yan etkisi: 14 · E ölçülemedi: 2

## Ana bulgular (araç/ölçüt)

1. **habsburg ↔ avusturya anahtarı.** Grupta `devlet: habsburg` olan satırlarda araç hiç "habsburg: gövde değişti" bulmadı (tsv: `habsburg:` ile başlayan not = 0; 23 habsburg satırı UYUMLU ise hepsi karşı taraf sayesinde: ispanya, almanya, varsova-dukaligi...). `data/yerlesimler*.js` `s:` zincirleri `d:"avusturya"` yazıyor (habsburg yazan dosya 0), `devletler.js` habsburg kaydı `harita:"avusturya"`, `arac/renkler.py` 5210: "avusturya anahtarı -> habsburg künye id çevirisi (KASA), aynı polity". Zincirdeki kırılmalar (Split, Zadar 1797-10-17; Orbetello 1707; Guastalla 1746; Cetinje 1916-01-13; Halych 1918-11-12...) tam olay gününde var; araç gövde değişimini "habsburg" anahtarı altında göremiyor. Düzeltme: `arac/olay_harita_uyum.py` aday listesine `harita:` takma adını (habsburg → avusturya) ekleyip Avusturya grubunu yeniden koşmak (DEVLET_HARITA'da hangi anahtar varsa o). Bu satırlar "A (anahtar eşleme)" diye sınıflandı; yeniden koşuda C/D'ye düşenler çıkabilir.
2. **Tür/yön ters.** `toprak-kayip` etiketli ama `devlet:` kazanan taraf (Stavoren/Leeuwarden 1515, Ungvár 1938, Eupen 1940, Brüksel 1918...) ya da `toprak-kazanc` etiketli ama `devlet:`/`taraflar[0]` kaybeden (Belgrad 1284, Feldkirch/Lienz/Bregenz) olunca araç yönü ters bekliyor; harita (zincir) doğru. Düzeltme: maddede `devlet:` kazananı, `tur`u onun bakışını göstermeli ya da araç `taraflar` yönünü tür bakışına göre çevirmeli.
3. **Antlaşma/onay/sınır tespiti maddeleri** (toprak:true ama fiilî devir başka gün ya da hiç yok): araç "gövde değişmedi" der, kronoloji doğrudur. Öneri: `toprak:true` bayrağını yalnız fiilî devir gününe bırakmak ya da araçta `antlasma` tür için "kayma>30 gün ise ölçüt dışı" kuralı.
4. **Araç yalnız pencerenin en yakın sınırına bakıyor** (`break`): Kuzey Schleswig'de 1920-06-15 doğru sınır (-20 gün) varken 07-05'teki başka sınır (Danimarka -579) seçildi.
5. **Eşik:** Subotica ±36 km², Ungvár +33 km² gibi gerçek ve doğru yönlü değişimler `--min-km2 50` altında kaldı (D).
6. **Yer çözümü hataları:** Aargau → "Berlin", 1893 Ren düzenlemesi → "Macaristan", 1795 Avusturya Hollandası ilhakı → "Viyana", 1884 Yeni Gine → "Almanya", 1816 Aachen → "Hollanda". Yakınlık ölçümü bu satırlarda anlamsız.

## Tablo

Sınıflar: A ölçüt alarmı · B madde günü yanlış/çelişkili · C harita (zincir) hatası muhtemel · D motor/petek/eşik yan etkisi (zincir doğru) · E ölçülemedi.

| anahtar (kimlik) | gün | devlet | sınıf | gerekçe | öneri |
|---|---|---|---|---|---|
| EK16[16] m-014323 | 1797-10-17 | habsburg | A | Split/Zadar zinciri tam günde venedik→avusturya; araç yalnız fransa-cumhuriyet'i (Ion adaları, 310 km) ölçmüş, habsburg anahtarı gövde değişimi vermedi | araç: habsburg→avusturya takma adı; yeniden koş |
| ORTA[0] m-008408 | 1348-01-01 | polonya-erken | A | Polonya Silezya iddiasından vazgeçti; Breslau/Olomouc `bohemya` 1281-1526 kesintisiz, yani harita zaten Çek; devir yok | `toprak:true` kaldırılmalı ya da tür `diplomasi` |
| ORTA[1] m-009035 | 1398-10-12 | litvanya-buyuk-dukalik | C | Samogitya'nın Tarikat'a bırakılması; Samogitya'da yerleşim bulunamadı (Telšiai/Raseiniai yok), Šiauliai 1281-1569 tek parça litvanya | `yerlesimler_ek7.js`: Samogitya merkezleri için 1398-1409 teuton-devleti dilimi (kaynaklı); yoksa petek emilmesi |
| ORTA[2] m-009156 | 1404-05-23 | polonya-erken | A | "Samogitya yine Tarikat'ta kaldı": değişim yok, kırılma beklenmez | `toprak:true` kaldır |
| ORTA[4] m-009524 | 1435-12-31 | polonya-erken | A | Brześć Kujawski barışı: toprak devri değil (Švitrigaila karşıtı barış) | `toprak:true` kaldır |
| ORTA[5] m-010061 | 1479-01-01 | macaristan | C | Moravya/Silezya/Lusatya Corvinus'a; Olomouc ve Breslau zinciri `bohemya` kesintisiz (1526'ya dek), Macar dilimi yok. Madde günü yıl hassasiyeti (Olmütz Temmuz 1479) | `yerlesimler.js` Olomouc/Breslau/Bautzen vb. için macaristan dilimi (kaynak şart); Corvinus fiilî hâkimiyeti ayrıca beyan |
| ORTA[16] m-011531 | 1571-03-10 | erdel | A | Speyer onayı: erdel künyesi f 1541-08-29, onayla gövde değişimi beklenmez; Oradea zinciri eksik okundu | `toprak:true` kaldır ya da tür değiştir |
| ORTA[18] m-012471 | 1645-12-16 | erdel | C | Yedi Macar kontluğu Rákóczi'ye; Tokaj ve Kassa `macaristan-habsburg` 1526/1565-1682 kesintisiz, kontluk dilimi zincirde yok | Zemplén/Szabolcs/Szatmár vb. merkezlere erdel dilimi (kaynak; 1645-1648 süreli); yoksa maddenin `toprak:true`su indirilmeli |
| ORTA[21] m-013873 | 1773-09-30 | lehistan | A | Sejm onayı; fiilî devir 1772 (Halych zinciri 1772-08-05 lehistan→avusturya); onay günü gövde değişmez | `toprak:true` kaldır |
| ORTA[22] m-013926 | 1776-07-04 | habsburg | A | Bukovina sınır senedi; Çernovitz zinciri 1775-05-07'de avusturya (devir o gün); habsburg anahtarı sorunu da var | `toprak:true` kaldır (sınır senedi) |
| ORTA[23] m-013969 | 1779-05-13 | habsburg | C | Innviertel (Braunau, Ried, Schärding) için yerleşim yok; bölge en yakın peteğe emilmiş olabilir; habsburg anahtarı da etkili | `yerlesimler_avrupa.js`: Braunau am Inn, Ried im Innkreis, Schärding bavyera→avusturya 1779-05-13 (kaynak) |
| ORTA[24] m-014305 | 1797-01-26 | rusya | A | 3. paylaşma kesin düzenlemesi; fiilî paylaşma 1795 (Šiauliai 1795-10-24 rusya); düzenleme gövdeyi değiştirmez | `toprak:true` kaldır |
| ORTA[30] m-014863 | 1820-11-23 | karadag | A | Sınır antlaşması (işaretleme), devir yok; Cetinje zinciri bu tarihte kırılmıyor | `toprak:true` kaldır |
| ORTA[33] m-015436 | 1848-03-05 | habsburg | A | Rumburg bölgeleri küçük sınır düzeltmesi; yerleşim yok (Rumburg bulunamadı) ve habsburg anahtarı | `toprak:true` kaldır (köy ölçeği) |
| ORTA[37] m-016747 | 1908-10-07 | habsburg | A | Bosna ilhakı: Saraybosna zinciri 1878-07-29'dan beri `avusturya`, 1908-10-05'te aynı sahip bölünmesi; egemenlik değişimi boyada görünmez | `toprak:true` kaldır ya da `tur:ilhak-hukuki` |
| ORTA[41] m-017292 | 1918-03-29 | sovyet-rusya | A | Çok bölgeli madde (Baltık, Ukrayna, Kars-Batum), yer tek nokta (Brest); Sovyet gövdesi -7929 km² tam -1 günde değişti, 692 km uzakta (Kars bölgesi muhtemel) | maddeyi bölge bölge parçala ya da `yer_kon` kaldır |
| ORTA[54] m-017538 | 1920-03-31 | romanya-kralligi | C | Rumen ordusunun Tisza ötesini boşaltması; Debrecen `macaristan-naiplik` 1918-11-16'dan kesintisiz, Rumen işgal dilimi yok (Oradea'da 1919-04-20 romanya katmanı var) | `yerlesimler_kdmacar.js` Debrecen: 1919-?..1920-03-31 romanya işgal dilimi (kaynak; gün bulunamadı) |
| ORTA[59] m-017585 | 1920-08-30 | cekoslovakya | D | Ungvár zinciri 1919-09-10'dan cekoslovakya; araç tam günde +33 km² (16 km) buldu, eşik 50 altında; olay Rutenya'nın doğu dilimi | `--min-km2 10` ile yeniden bak; madde günü 1920-08-30'da Rumen çekilmesi için başka kayıtlarla çelişki kontrolü |
| ORTA[60] m-017586 | 1920-08-31 | polonya | C | Doğu Prusya plebisiti köyleri Polonya'ya; Soldau/Działdowo için yerleşim yok; köy ölçeği, haritada görünmeyebilir (düşük öncelik) | Działdowo/Soldau yerleşimi + zincir (kaynak), ya da `toprak:true` kaldır |
| ORTA[64] m-017608 | 1920-12-17 | saar-havzasi-mandasi | A | Sınırın notalarla tespiti; Saarbrücken zinciri 1920-01-10'da mandaya geçmiş, bu tarihte değişim yok | `toprak:true` kaldır |
| ORTA[73] m-017676 | 1922-01-01 | macaristan-naiplik | A | Sopron zinciri macaristan-naiplik 1918-11-16'dan kesintisiz (plebisitle kalan bölge), Burgenland'ın ayrılışı m-017651'de (1921-07-26, UYUMLU); araç -235 km² ile yön ters buldu | `toprak:true` kaldır ya da tür `plebisit` |
| BATI[2] m-009290 | 1415-01-01 | isvicre | C | Aargau fethi; Aarau/Brugg/Lenzburg/Zofingen/Baden (AG) yerleşimi yok, yer "Berlin" diye yanlış çözülmüş; gün yıl hassasiyetinde | `yerlesimler*.js`: Aargau merkezleri 1415 habsburg→isvicre (Eidgenossen) (kaynak; HLS), `yer_kon` ekle |
| BATI[3] m-010131 | 1482-12-23 | fransa | A | Arras Antlaşması vaadi; Arras zinciri 1477-1493 fransa, devir 1493-01-01 (almanya) zincirde; 1482'de gövde değişimi beklenmez | `toprak:true` kaldır; 1493 kaydı kontrol |
| BATI[22] m-014266 | 1795-10-01 | fransa-cumhuriyet | A | Aynı olay BENELUX[51] (1795-10-01, avusturya-hollandasi bitti) UYUMLU; bu kayıt yer "Viyana" ile yanlış çözülmüş (611 km); Brüksel zinciri 1795-10-01 ✓ | çift madde: birine indir; `yer_kon` Brüksel |
| BATI[32] m-014801 | 1816-06-26 | hollanda | A | Aachen sınır antlaşması: Moresnet/Prusya sınırı küçük düzeltme, Moresnet yerleşimi yok, yer "Hollanda" | `toprak:true` kaldır |
| BATI[44] m-016190 | 1879-06-24 | isvicre | A | İsviçre-Almanya sınır antlaşması (Untersee/Konstanz): sınır işaretleme, alan -18 km² | `toprak:true` kaldır |
| BATI[45] m-016461 | 1893-07-21 | isvicre | A | Ren düzenlemesi: sınır nehir ortası, alan devri yok; yer "Macaristan" yanlış çözülmüş (668 km) | `toprak:true` kaldır |
| BATI[54] m-017512 | 1920-01-01 | italya | B | "Saint-Germain yürürlüğe girdi" günü 1920-01-01; kardeş madde m-017569 yürürlüğü 1920-07-16'da (UYUMLU); zincir Tarvis/Brixen 1918-11-03 italya (fiilî işgal) | günü kaynakla (Saint-Germain yürürlük) doğrula; zincir 1918-11-03 de beyan edilmeli (çelişki defteri) |
| BATI[56] m-017565 | 1920-07-05 | danimarka | B | Haderslev/Sønderborg/Aabenraa/Tønder zinciri 1920-06-15 (madde 07-05, 20 gün fark); araç yalnız en yakın sınırı (07-05, -579 km²) aldı, 06-15'i görmedi | kaynakla hangi gün: çelişki defteri; araç tüm sınırları gezmeli |
| BATI[113] m-018168 | 1941-04-11 | macaristan-naiplik | D | Subotica zinciri tam günde yugoslavya→macaristan-naiplik; araç +36 km² buldu (6 km), eşik 50 altı | `--min-km2 10`; aksi sorun yok |
| BATI[114] m-018382 | 1944-10-10 | macaristan-naiplik | D | Aynı: zincir 1944-10-10'da macaristan-naiplik→yugoslavya; -36 km², eşik altı | `--min-km2 10` |
| BATI[125] m-013127 | 1707-01-01 | habsburg | A | Orbetello zinciri 1707-01-01 ispanya→avusturya ✓; araç yalnız ispanya'yı (+15252 yön ters) ölçtü, habsburg anahtarı | araç düzeltmesi |
| BATI[128] m-013601 | 1746-01-01 | habsburg | A | Guastalla zinciri 1746-01-01 avusturya ✓ (1748'de parma); habsburg anahtarı | araç düzeltmesi |
| BATI[134] m-017102 | 1916-01-13 | habsburg | A | Cetinje zinciri 1916-01-13 avusturya ✓; habsburg anahtarı; karadag dilimiyle çakışma var | araç düzeltmesi; Cetinje karadag/avusturya çakışması denetlensin |
| AFRIKA[8] m-016897 | 1913-03-11 | almanya | A | Nijerya-Kamerun sınır antlaşması (Yola'dan denize): işaretleme; Yola 1901'den ingiltere, değişim yok | `toprak:true` kaldır |
| AFRIKA[13] m-016327 | 1885-04-01 | almanya | A | Nüfuz alanları sözleşmesi (Rio del Rey): fiilî devir yok | `toprak:true` kaldır |
| OKYANUSYA[0] m-016282 | 1884-01-01 | almanya | B | Yeni Gine kuzey kıyısı: madde 1884-01-01 (yıl hassasiyeti), Finschhafen/Madang zinciri 1884-11-03 (307 gün fark); yer "Almanya" yanlış çözülmüş | maddenin günü zincirle karşılaştırılsın (kaynak); `yer_kon` Finschhafen |
| NOKTA3[14] m-016577 | 1899-02-12 | almanya | B | Tinian (House of Taga) zinciri 1899-11-17 ispanya→almanya; madde 1899-02-12 antlaşma imzası (278 gün) | iki olay: imza ve devir; devir günü için ayrı madde (kaynak) ya da gün birleştirme (çelişki defteri) |
| NOKTA2[23] m-010570 | 1515-01-01 | habsburg-hollandasi | A | Stavoren zinciri 1515-01-01 saksonya→habsburg-hollandasi ✓; `devlet:` alıcı ama tür `toprak-kayip` (araç yönü ters); m-010572 ile çift | tür `toprak-kazanc` ya da `devlet:saksonya`; çift madde birleşsin |
| HALEF[10] m-018026 | 1938-11-02 | macaristan-naiplik | A | Ungvár zinciri 1938-11-02 cekoslovakya→macaristan-naiplik ✓; `devlet:` alıcı, tür `toprak-kayip` (+39113 yön ters) | tür/devlet uyumu (kayıp = cekoslovakya) |
| ONCE1281[162] m-007519 | 1272-01-01 | macaristan | A | Vidin zinciri 1272-01-01 macaristan→__BOSLUK__ ✓; Macaristan'ın net gövdesi o gün başka yerlerde +57645 (1272 dönem başı), net alan ölçütü Vidin kaybını gösteremez | yerel ölçüt (yer civarı fark) kullan; harita sorunu yok |
| ONCE1281[196] m-004435 | 1038-01-01 | almanya | B | Besançon zinciri 1032-09-06'da almanya başlıyor; 1038-01-01 aynı sahip bölünmesi (almanya→almanya); madde bu bölünmeden üretilmiş | madde günü zincir başlangıcına (1032-09-06, kaynağıyla) taşınsın |
| ONCE1281[346] m-013851 | 1772-01-01 | habsburg | B | Halych zinciri 1772-08-05 lehistan→avusturya; madde 1772-01-01 (213 gün); habsburg anahtarı da var | gün zincirdeki kaynaklı güne (1772-08-05) ayarlanmalı |
| ONCE1281[347] m-017386 | 1918-11-12 | habsburg | A | Halych zinciri 1918-11-12 avusturya→bati-ukrayna ✓; habsburg anahtarı, taraflarda bati-ukrayna yok | `taraflar`a bati-ukrayna ekle; araç düzeltmesi |
| BENELUX[28] m-010572 | 1515-01-01 | habsburg-hollandasi | A | Leeuwarden zinciri 1515-01-01 ✓; tür/devlet ters; m-010570 ile çift | m-010570 ile aynı |
| BENELUX[64] m-016978 | 1914-08-20 | almanya | D | Brüksel zinciri 1914-08-20 ✓; `toprak-kayip` + devlet almanya ters etiket; ayrıca harita 08-20'de Almanya sınırı üretmemiş (en yakın değişim +9 gün, 385 km) | etiket düzelt; sonra yeniden koş: 1914 işgal dilimi sınır üretiyor mu |
| BENELUX[65] m-017406 | 1918-11-22 | belcika | E | Brüksel zinciri 1918-11-22 almanya→belcika ✓; araç Almanya +11005 km² (yön ters) gösterdi, harita okunamadan açıklanamaz | koşu sonrası fark geometrisi (almanya 1918-11-22) |
| BENELUX[71] m-018103 | 1940-05-18 | almanya | A | Eupen zinciri 1940-05-18 belcika→almanya ✓; Almanya +4085 tam gün 0 km; `toprak-kayip` etiketi yanlış yönde | tür `toprak-kazanc` ya da devlet belcika |
| BENELUX[85] m-018396 | 1944-11-06 | almanya | D | Middelburg zinciri 1944-11-06 ✓; Almanya gövdesi bu gün değişmemiş (14 gün sonra, 314 km); tek şehir, petek/dönem sınırı oluşmamış | motor/dönem sınırı; zincir doğru |
| BENELUX[88] m-018446 | 1945-04-14 | almanya | D | Arnhem zinciri 1945-04-14 ✓; en yakın değişim +8 gün, 774 km | aynı |
| BENELUX[89] m-018448 | 1945-04-15 | almanya | D | Leeuwarden zinciri 1945-04-15 ✓; +7 gün, 778 km | aynı |
| BENELUX[90] m-018449 | 1945-04-16 | almanya | D | Groningen zinciri 1945-04-16 ✓; +6 gün, 730 km | aynı |
| BENELUX[91] m-018460 | 1945-05-05 | almanya | D | Rotterdam zinciri 1945-05-05 ✓; -2 gün, 913 km (başka yer) | aynı |
| BENELUX[92] m-016971 | 1914-08-07 | almanya | D | Liège zinciri 1914-08-07 ✓; en yakın Alman değişimi -4 gün +8526, 462 km (başka olay); işgal günü sınır yok; etiket ters | 1914 işgal dilimi sınır üretiyor mu bak; etiket düzelt |
| BENELUX[93] m-017000 | 1914-10-10 | almanya | D | Anvers zinciri 1914-10-10 ✓; Alman gövdesi +4 gün -153, 382 km | aynı |
| BENELUX[94] m-017001 | 1914-10-11 | almanya | D | Gent zinciri 1914-10-11 ✓; +3 gün -153, 429 km | aynı |
| BENELUX[95] m-017407 | 1918-11-23 | belcika | E | Liège/Anvers/Gent zincirleri 1918-11-23 ✓; araç Almanya +11005 yön ters, haritasız açıklanamaz (BENELUX[65] ile aynı) | aynı |
| BENELUX[96] m-039421 | 1464-01-01 | almanya | D | Emden zinciri 1464-01-01 frizya-ozgurlugu→almanya ✓; ±30 günde gövde değişimi yok (tek şehir/petek) | motor/petek; zincir doğru |
| BENELUX[97] m-039422 | 1744-05-25 | prusya | D | Emden zinciri 1744-05-25 almanya→prusya ✓; gövde değişmemiş | aynı |
| 2S_0918[34] m-007703 | 1284-01-01 | macaristan | A | Belgrad zinciri 1284-01-01 macaristan→sirbistan-nemanjic ✓; `taraflar[0]` kaybeden, tür kazanç (macaristan -819 yön ters) | `devlet:sirbistan-nemanjic` yaz |
| 2S_0918[36] m-008559 | 1358-05-27 | dubrovnik | B | Dubrovnik zinciri 1358-02-18 venedik→macaristan; madde Višegrad Ayrıcalığı 1358-05-27 (98 gün fark); iki ayrı olay | iki madde ayrılsın (Zadar 1358-02-18, Višegrad 05-27) ya da `toprak:true` yalnız Zadar'da (kaynak) |
| OK109[6] m-017497 | 1919-09-10 | avusturya-cumhuriyet | A | Saint-Germain imzası; zincir kırılmaları başka devletlerde (Ungvár ve Zadar 1919-09-10 ✓), `taraflar` yalnız avusturya-cumhuriyet; Avusturya gövdesi yürürlükte (1920-07-16) değişir | `taraflar` genişlet; `toprak:true` yürürlük maddesinde kalsın |
| BIZANS_BALKAN[44] m-005002 | 1091-01-01 | macaristan | C | Slavonya Macaristan'a: Zagreb zinciri 1272-01-01'de başlıyor, 1091-1272 dilimi yok; yıl hassasiyeti | Zagreb/Slavonya merkezleri için macaristan 1091 dilimi (TDV Hırvatistan, kaynak) |
| LAB19_P2[4] m-008524 | 1355-12-20 | macaristan | C | "Belgrad yeniden Macar idaresine geçti"; Belgrad zinciri 1319-1403 macaristan tek parça, 1319-1355 Sırp (Duşan) dilimi yok: madde ile zincir çelişiyor | çelişki defteri; hakemli karar sonrası ya zincir bölünür ya madde düzelir |
| AVMAC_A[16] m-008755 | 1379-01-01 | almanya | A | Feldkirch zinciri 1379-01-01 avusturya ✓; `taraflar[0]` almanya (kaybeden), tür kazanç; habsburg anahtarı | `devlet:habsburg` + araç düzeltmesi |
| AVMAC_A[17] m-010345 | 1500-04-12 | almanya | A | Lienz zinciri 1500-04-12 avusturya ✓; aynı | aynı |
| AVMAC_A[18] m-010766 | 1523-01-01 | almanya | A | Bregenz zinciri 1523-01-01 avusturya ✓; aynı | aynı |
| AVMAC_C[10] m-018314 | 1944-03-19 | almanya | A | Alman işgali Macar egemenliğini kaldırmadı; Peşte zinciri macaristan-naiplik 1918-11-16..1946-02-01 kesintisiz (Belçika 1940'taki işgal katmanı Macaristan'a uygulanmamış) | `toprak:true` kaldır ya da Macaristan'a işgal katmanı (karar: Emre, kapsam) |

## Kısa öneri özeti (dosya düzeyinde)

- `arac/olay_harita_uyum.py`: habsburg → avusturya takma adı; `toprak-kayip`/`kazanc` yönünü `devlet`e göre okuma; her adayda pencerenin TÜM sınırlarını gez (yalnız en yakın değil); eşik uyarısı (`--min-km2 10` ile Subotica/Ungvár UYUMLU olur).
- Veri (C sınıfı, yeni zincir/yerleşim ister; kaynak sırası ve TDV/akademik teyit zorunlu, burada kaynak okunmadı): Samogitya 1398-1409 (Telšiai/Raseiniai yerleşimi yok), Moravya-Silezya 1469-1490 Corvinus (Olomouc/Breslau `bohemya` kesintisiz), Erdel'e geçen yedi kontluk 1645 (Tokaj/Kassa kesintisiz `macaristan-habsburg`), Innviertel 1779 (yerleşim yok), Aargau 1415 (yerleşim yok), Debrecen 1919-20 Rumen işgali (zincirde yok), Zagreb/Slavonya 1091 (zincir 1272'de başlıyor), Belgrad 1355 (zincir 1319-1403 kesintisiz `macaristan`, madde 1355'te "yeniden Macar" diyor; çelişki defterine).
- Gün çelişkileri (B, çelişki defteri/hakemli karar): Saint-Germain yürürlük 1920-01-01 ↔ kardeş madde m-017569 1920-07-16; Kuzey Schleswig 1920-07-05 ↔ zincir 1920-06-15; Yeni Gine 1884-01-01 ↔ zincir 1884-11-03; Tinian 1899-02-12 ↔ zincir 1899-11-17; Halych 1772-01-01 ↔ zincir 1772-08-05; Besançon 1038-01-01 ↔ zincir 1032-09-06 (1038 aynı-sahip bölünmesi); Dubrovnik 1358-05-27 ↔ zincir 1358-02-18.
- Çift kayıt: m-010570 ile m-010572 (Stavoren/Leeuwarden 1515 Frizya satışı) aynı olay; m-014266 ile BENELUX[51] aynı olay (biri UYUMLU).
- Zincir notu: Cetinje'de `karadag` 1697..1918-11-26 ile `avusturya` 1916-01-13..1918-11-26 aynı aralıkta çakışıyor (işgal katmanı mı, çakışma mı denetlenmeli).
