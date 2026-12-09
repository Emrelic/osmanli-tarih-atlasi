# TİMURLULAR T1 — devlet etiketi + yeni maddeler + çelişki beyanı (9 Aralık 2026)

Taban: `timurlular-envanter-1209`. Değişen tek veri dosyası: `data/kronoloji_timurlu.js` (24 -> 32 madde; node+vm yükleme: 32 madde, 32'sinde `devlet:`, 24 `kimlik`). `t` hiçbir eski maddede değişmedi. denetle/paketle/koşu YOK (ölçülemedi).

## (a) Etiketlenen 24 madde (`devlet:` + `devletler:`; kimlikler `devletler.js`te var, BOYALAR'da: timurlu, altinorda, delhi-sultanligi, memluk, celayirli, akkoyunlu; osmanli atlas çekirdeği)
Kunduzca, Terek -> timurlu+altinorda · Hindistan seferi -> +delhi-sultanligi · Halep, Şam -> +memluk · Bağdat 1401 -> +celayirli · Ankara -> +osmanli · Ebû Said 1469 -> +akkoyunlu · kalan 15 -> yalnız timurlu.
Etiketlenmeyen/ekleme yapılmayan: İzmir 1402 (Rodos Şövalyeleri için devlet kimliği aranmadı, yalnız timurlu); 1507 Herat (Şeybânî Özbekleri için emin kimlik yok: `buhara` Hanlığı ile özdeşliği doğrulanmadı) -> yalnız timurlu.

## (b) Yeni maddeler (8; hepsi TDV, WebFetch özeti; Mac teyidi bekliyor; `kimlik` yazılmadı)
| t | kesinlik | madde | URL |
|---|---|---|---|
| 1416-03-01 | ay | Şahruh Herat'ı merkez yaptı (Muharrem 819/Mart 1416) | islamansiklopedisi.org.tr/sahruh |
| 1432-01-01 | yil | Gevher Şâd külliyesi tamamlandı (836/1432-33) | …/sahruh |
| 1434-01-01 | yil | Baysungur öldü (837/1434) — cümle kesik özetti | …/sahruh |
| 1451-06-01 | ay | Ebû Said Semerkant'a girdi | …/ebu-said-mirza-han |
| 1468-02-01 | ay | Ebû Said Azerbaycan/Karabağ seferi | …/ebu-said-mirza-han |
| 1494-06-09 | gun | Bâbür Fergana hükümdarı (5 Ramazan 899/9 Haziran 1494) | …/babur |
| 1497-01-01 | yil | Bâbür ilk Semerkant | …/babur |
| 1504-01-01 | yil | Bâbür Kâbil'i aldı | …/babur |
Mükerrer taraması: `data/kronoloji_*.js` + `olaylar*.js` aynı yıllarda Timurlu maddesi yok (Baysungur 1493 ve Erzurum 1434 Akkoyunlu/Anadolu, ilgisiz).

## Yazılmayanlar
- 1404-03-01, 1408-04-13, 1442-01-16, 1485, 1506-01-01 kırılmaları için kaynak okunmadı (TDV'de aranmadı/okunmadı; "bulunamadı" DEĞİL): madde yazılmadı. 1408-04-13 `olaylar_ek7.js`te zaten var. 1504-10-01 de bakılmadı.
- Baykara tahta çıkışı için yeni madde yazılmadı (çelişkiyi çözmek olurdu); 1469 Ebû Said ölümü ve Baykara ölümü için ayrı madde yazılmadı (mevcut maddeler çelişki notu aldı).
- 1405-1469 çukuru kısmen: 1416, 1432, 1434, 1451, 1468 eklendi; Uluğ Bey/Halil Sultan olayları okunmadı.

## (c) Çelişkiler (ic_not'a iki kaynağıyla yazıldı, ÇÖZÜLMEDİ, t değişmedi)
1. Baykara tahta çıkışı 1469-06-01 (madde) ↔ 1470-01-01 (künye gömülü) ↔ TDV `huseyin-baykara`: hutbe 8 Ramazan 873 / 22 Mart 1469. Üçüncü bir değer çıktı; hakem bekliyor.
2. Şahruh ölümü: TDV `sahruh` ve `timurlular` 12 Mart 1447 (24 Zilhicce 850); 03-13 yalnız atlas içi kayıtlarda; bağımsız ikinci kaynak yok.
3. Semerkant 1500/1501: TDV `seybani-han` iki ayrı cümle (905/1500 ve 906/1501); TDV `babur` iki ayrı cümle (1497+1501; 1500 ikinci kez). TDV içi çelişki; hakemli kaynak gerek.
4. YENİ: Ebû Said ölümü TDV 22 Receb 873 / 5 Şubat 1469 ↔ madde 1469-04-01 ↔ atlas 1469-01-29.
5. YENİ: Baykara ölümü TDV 5 Mayıs 1506 ↔ madde 1506-05-04.
6. YENİ: Timurlu sonu TDV `huseyin-baykara` 19 Mayıs 1507 ↔ künye t 1507-05-24 (ÇELİŞKİ-1113 aralığı 19-27 Mayıs içinde).

## Mac teyit URL'leri (cümleler `kaynak:` alanında; hepsi WebFetch özeti)
https://islamansiklopedisi.org.tr/huseyin-baykara · /sahruh · /ebu-said-mirza-han · /seybani-han · /babur
Not: `sibani-han`, `babur-sah` ve `ebu-said-mirza` slug'ları arama sayfasına düştü (madde değil).
