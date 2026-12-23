# Olay-harita uyum, grup 1 Osmanlı: inceleme (EMRELİC, 23 Aralık 2026)

**Damga: eski harita** (koşu 1218 çıktısı). `data/` altına yazılmadı. Kaynak okunmadı; sınıflar atlas içi ölçümdür.

## Girdi

- Eski ölçüm: `origin/olay-harita-emrelic-2212` `grup1.tsv`: 1055 madde, 124 uyumlu, 26 uyumsuz, 905 ölçülemedi.
- Aynı grubun daha yeni ölçümü zaten var: `origin/olay-harita-osm-1` (commit `bb7b19465`, araç `donemler.js` okuyor): 1113 madde; UYUMLU 790, UYUMSUZ 305, ZİNCİR-VAR 17, ÖLÇÜLEMEDİ 1. O ölçümün UYUMSUZ satırları `inceleme-HAVVA.md` ve `inceleme-osm-1/2/3.md` ile ayrıca incelenmiş; bu dosya onları tekrar etmez.

## 1. 905 ÖLÇÜLEMEDİ: neden

| Sınıf | Sayı |
|---|---|
| ARAÇ: donemler.js okunmuyor (osmanli) | 904 |
| VERİ HASSASİYETİ: tarih günsüz (1299-01) | 1 |
| Yer eşleşmesi yüzünden | 0 |
| Veride devlet/dönem eksikliği yüzünden | 0 |

- Eski araç yalnız `devletler_harita.js` okuyor; Osmanlı gövdesi `donemler.js` içinde.
- Aynı 905 satırın yeni araçtaki hükmü: UYUMLU 608, UYUMSUZ 296, ÖLÇÜLEMEDİ 1.
- Ölçülemezliğin nedeni olmayan ama sonucu etkileyen iki özellik: 190 satırın günü `YYYY-01-01`, 5 satırda olay yeri koordinatı yok.

## 2. 26 UYUMSUZ

| Sınıf | Sayı |
|---|---|
| GERÇEK-VERİ-HATASI | 4 |
| ARAÇ-YANILGISI | 10 |
| KOŞU-BEKLER | 10 |
| KAYNAK-GEREKİR | 2 |

**KOŞU-BEKLER sınırı:** bu sınıftaki satırlarda veri zinciri var, harita göstermiyor. Zincirlerin çoğu koşu 1218 girdisinde de vardı (yerlesimler.js girdisi `8dec4497c` ile eşleşti; yalnız Alaşehir ve Ereğli sonradan değişti). Yani yeni koşu tek başına çözmeyebilir: 1281 öncesinde bu noktalar neden boyanmıyor, ayrı motor ölçümü ister.

Yöntem: eski haritanın gövdelerinde yerleşim noktası sorgusu (madde günü ±31 gün ve ±25 yıl) + yerleşim `s:` zinciri + yeni araç hükmü.

| kimlik | gün | sınıf | gerekçe |
|---|---|---|---|
| m-004585 | 1054-04-12 | GERÇEK-VERİ-HATASI | Tebriz zinciri Selçuklu'yu 1054-01-01'de başlatıyor, harita da o gün değişiyor. Madde günü 1054-04-12 = 1 Muharrem 446 (hicrî yıl kuralının verdiği gün; çevrim tabloyla teyit edilmedi). Düzeltilecek yer zincir. |
| m-004794 | 1074-01-01 | KOŞU-BEKLER | Sivrihisar. Zincirde kırılma madde gününde var; eski haritada nokta hiçbir devlet gövdesinde değil (1281 öncesi). Koşu 1218 girdisinde zincir vardı: yeni koşu tek başına çözmeyebilir, motor nedeni ölçülmedi. Gün yer tutucu (yalnız yıl). |
| m-005775 | 1157-02-13 | KAYNAK-GEREKİR | Artvin/Tûs/Zerenc. Aynı olaya üç ayrı gün: madde 1157-02-13, zincir 1157-01-01, buyuk-selcuklu künye sonu 1157-04-26. Harita zinciri izliyor. Hangi günün doğru olduğu kaynak ister. |
| m-006883 | 1234-01-01 | KOŞU-BEKLER | Palu. Zincirde kırılma madde gününde var; eski haritada nokta hiçbir devlet gövdesinde değil (1281 öncesi). Koşu 1218 girdisinde zincir vardı: yeni koşu tek başına çözmeyebilir, motor nedeni ölçülmedi. Palu 1234-01-01, abi merkezi Harput 1234-08-01: iki zincir uyuşmuyor. |
| m-004802 | 1075-01-01 | KOŞU-BEKLER | Alaşehir 1075. Zincir koşudan sonra değişti (selcuklu 1075 -> buyuk-selcuklu 1075, selcuklu 1078); eski harita noktayı 1075'te de Bizans boyuyor, yani eski zinciri de göstermiyor (motor nedeni ölçülmedi). |
| m-005084 | 1098-01-01 | KOŞU-BEKLER | Alaşehir 1098. Eski harita noktayı kesintisiz Bizans boyuyor, Selçuklu dönemi hiç yok; zincirde kırılma var. Motor nedeni ölçülmedi. |
| m-006259 | 1196-01-01 | KOŞU-BEKLER | Bolu/Safranbolu. Zincir 1196-01-01'de kırılıyor; eski haritada Bolu boyasız, Safranbolu 1196'dan önce de Selçuklu. Gün yer tutucu. Motor nedeni ölçülmedi. |
| m-004832 | 1077-01-01 | KOŞU-BEKLER | Ereğli (Konya). Zincir koşudan sonra değişti (1077 selcuklu -> buyuk-selcuklu); eski harita 1075'ten Selçuklu gösteriyor. |
| m-005077 | 1097-07-01 | ARAÇ-YANILGISI | Akşehir. Eski araç yalnız en yakın sınıra bakıyordu; yeni araç sürümü UYUMLU (±12 gün, değişim 87 km). Nokta yine boyasız ve madde kendi kaynağında "gün bulunamadı" diyor: 07-01 ayrıca KAYNAK-GEREKİR. |
| m-004984 | 1090-03-06 | KOŞU-BEKLER | Humus. Zincirde kırılma madde gününde var; eski haritada nokta hiçbir devlet gövdesinde değil (1281 öncesi). Koşu 1218 girdisinde zincir vardı: yeni koşu tek başına çözmeyebilir, motor nedeni ölçülmedi. |
| m-004900 | 1084-01-01 | KOŞU-BEKLER | Besni 1084. Zincirde kırılma madde gününde var; eski haritada nokta hiçbir devlet gövdesinde değil (1281 öncesi). Koşu 1218 girdisinde zincir vardı: yeni koşu tek başına çözmeyebilir, motor nedeni ölçülmedi. |
| m-005064 | 1097-01-01 | KOŞU-BEKLER | Besni 1097. Zincirde kırılma madde gününde var; eski haritada nokta hiçbir devlet gövdesinde değil (1281 öncesi). Koşu 1218 girdisinde zincir vardı: yeni koşu tek başına çözmeyebilir, motor nedeni ölçülmedi. |
| m-005738 | 1155-01-01 | KOŞU-BEKLER | Besni 1155. Zincirde kırılma madde gününde var; eski haritada nokta hiçbir devlet gövdesinde değil (1281 öncesi). Koşu 1218 girdisinde zincir vardı: yeni koşu tek başına çözmeyebilir, motor nedeni ölçülmedi. |
| m-017179 | 1917-01-01 | ARAÇ-YANILGISI | Remle. Eski araç donemler.js okumuyordu; yeni araçta Osmanlı gövdesi değişiyor (UYUMLU). Gün yer tutucu: ayrıca KAYNAK-GEREKİR. |
| m-017180 | 1917-01-01 | ARAÇ-YANILGISI | Remle (eş madde). Eski araç donemler.js okumuyordu; yeni araçta UYUMLU. Gün yer tutucu: ayrıca KAYNAK-GEREKİR. |
| m-008482 | 1352-01-01 | GERÇEK-VERİ-HATASI | Kadıköy. Zincir Bizans dönemini 1329-06-01'de bitiriyor (sonrası örtük Osmanlı, post-it #198); madde 1352-01-01'de "Osmanlı hâkimiyetine girdi" diyor. Madde eski kalmış. |
| m-005343 | 1119-09-10 | GERÇEK-VERİ-HATASI | Sâve 1119. Dâmgan zinciri 1040-1157 kesintisiz buyuk-selcuklu, Rey kaydında 1420 öncesi dönem yok: maddedeki devir zincirde hiç yazılı değil. |
| m-006249 | 1194-01-01 | ARAÇ-YANILGISI | 1194 Rey. Harizmşah gövdesi madde gününde +61.816 km² değişiyor; 420 km uzaklık, yer olarak odak_yer "Irak" (bölge adı) kullanılmasından. |
| m-005601 | 1143-12-06 | ARAÇ-YANILGISI | Dânişmendli bölünmesi: tek devlet kimliği var, kol kimliği yok; gövde değişimi beklenemez (araç bolunme türünde de değişim arıyor). |
| m-006886 | 1234-01-01 | GERÇEK-VERİ-HATASI | Harput. Madde 1234-01-01, zincir 1234-08-01; maddenin kendi ic_not'u farkı "atlas düzeltmesi ayrı iş" diye beyan ediyor. Ayrıca eski haritada nokta boyasız (KOŞU/motor). |
| m-004524 | 1047-06-28 | KAYNAK-GEREKİR | Hemedan. Zincir Selçuklu'yu 1043-01-01'de başlatıyor, madde 1047 (kesinlik: yıl, gün 06-28) "doğrudan denetime geçti" diyor. 4 yıllık fark kaynak ister. |
| m-017137 | 1916-06-16 | ARAÇ-YANILGISI | Cidde. taraflar[0] kazanan taraf, tur Osmanlı açısından toprak-kayip, devlet alanı yok; yeni araçta UYUMLU (±6 gün). |
| m-017164 | 1916-09-17 | ARAÇ-YANILGISI | Tâif. taraflar[0] kazanan; yeni araç "UYUMLU (yön ters etiketli)". |
| m-015055 | 1829-05-14 | ARAÇ-YANILGISI | Missolonghi. taraflar[0] kazanan; yeni araç "UYUMLU (yön ters etiketli)". |
| m-017352 | 1918-10-25 | ARAÇ-YANILGISI | Kerkük. taraflar[0] kazanan; yeni araç "UYUMLU (yön ters etiketli)". |
| m-017366 | 1918-10-31 | ARAÇ-YANILGISI | Altınköprü. taraflar[0] kazanan; yeni araç "UYUMLU (yön ters etiketli)". |
