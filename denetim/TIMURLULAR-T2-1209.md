# TİMURLULAR T2 — yerleşim eksiği + maddesiz kırılma taraması (9 Aralık 2026)

Taban: `timurlular-T1-1209` (`origin/main` afe4329aa üstü). SALT OKUMA: hiçbir data dosyası değişmedi; denetle/paketle/koşu/push_kapisi yok. Ölçüm: `arac/girdi_listesi.py` GIRDI_DOSYALARI'ndan node+vm ile yüklenen **5.650 yerleşim** (scratchpad `t2.js`, `t2b.js`; ad normalleştirme + alt dize eşleşmesi, çeviri/yazım varyantları). Koordinat/kaynak: yeni kayıt önerisi çıkmadı, bu yüzden koordinat gerekmedi (mükerrer 3 km kontrolü aşağıda).

## 1. Yerleşim eksiği sonucu: envanterin "YOK" dediği 7 yerin 7'si VAR (varyant adla)
Envanter ad eşleşmesini birebir yaptığı için yanıldı. Hepsinin Timurlu devri zinciri `s:`'te mevcut (ölçülen dosya: `data/yerlesimler_ek14.js` vb.).

| Aranan | Bulunan kayıt (dosya) | Timurlu/Çağatay `s:` zinciri | Durum |
|---|---|---|---|
| Termiz | Termez (`yerlesimler_ek14.js`; 37.224,67.278); ayrıca Tirmiz (`yerlesimler_once1281_yt_iran_orta_asya.js`, 9 km, s: 0) | cagatay 1281>1370-04 · timurlu 1370-04>1500-01 | VARYANT (+9 km çift, 3 km ölçütünü aşar: mükerrer DEĞİL) |
| Karşi | Karşi (Nahşeb) (`ek14`; 0 km) | cagatay 1281>1370-04 · timurlu 1370-04>1500-01 | VARYANT |
| Şehr-i Sebz/Keş | Şehrisebz (Kiş) (`ek14`; 1 km) | cagatay · timurlu 1370-04>1500-01 | VARYANT |
| Urgenç | Köhne Ürgenç (Gürgenç) (`yerlesimler.js`; 2 km) · Yeni Ürgenç (zincirsiz) | timurlu 1379>1505 | VARYANT |
| Merv | Merv (Mari) (`yerlesimler.js`) | ilhanli>serbedariler 1337-09>1381 · timurlu 1381>1507-05 · buhara · safevi | VARYANT (`Mari` Suriye'deki ayrı yer, ilgisiz) |
| Erdebil | Erdebil (`yerlesimler.js`; 1 km) | timurlu 1386>1408-04 (sonra karakoyunlu) | VAR (envanter "Ardebil" aradı) |
| Almalık | Almalık (Almalığ) (`yerlesimler_ortaasya3.js`; 17 km) | cagatay 1227>1281>1347; 1347 sonrası Timurlu YOK | VAR, zincir Moğolistan'da (beklenen: Almalık Timurlu dışında kaldı) |

Kontrol listesi (17 yer): **VAR + Timurlu/Çağatay zinciri:** Buhara (ek14), Belh (ek16; timurlu 1370>1506), Gazne ve Kâbil (`yerlesimler_asya.js`; timurlu 1370>1504-10), Eski Kandehar (asya; 1383>1507-05), Nîşâbur, Meşhed, Şiraz, Isfahan, Tebriz, Bağdat (1393-08>1394 + 1401>1405) (hepsi `yerlesimler.js`), Delhi (asya; 1398-12>1399-01), Andican, Hucend, Taşkent (`ek15`). **VAR ama zincirsiz:** Şam (`yerlesimler.js`, yalnız memluk; beklenen), Fergana (`once1281...`, `s:` yok), Kandehar ana kaydı (asya; s#2, Timurlu yok; Eski Kandehar var, 5 km: ikisi ayrı kayıt).
**Sayı (24 aranan yer):** VAR + Timurlu zinciri 21 (7'si varyant ad) · VAR zincirsiz 3 (Almalık, Şam, Fergana) · YOK 0.
**Yeni yerleşim önerisi: 0.** Tek gerçek eksik: Fergana `s:` zinciri (1370-1494; Çağatay/Moğolistan/Timurlu, Bâbür 1494-1504) boş; Andican Timurlu kaydı mevcut, o yüzden Fergana'ya kaynak okuyarak yalnız zincir eklenir (KAYNAK: TDV `babur`, `ferqana` madde adı okunmadı).

## 2. Maddesiz kırılmalar: hangi yerleşim, hangi geçiş (yalnız okundu; ölçüm `t2b.js`)
| Gün | Yerleşim sayısı (yalnız Timurlu içeren geçiş) | Geçiş / örnek yerleşimler | Dosya |
|---|---|---|---|
| 1404-03-01 | 2 | timurlu>mehmed-celebi: Ankara, Ayaş (65 yerleşimde aynı gün başka geçiş: mehmed-celebi>suleyman-celebi, Bursa/İnegöl/Aydos... Osmanlı Fetreti, Timurlu dışı) | `yerlesimler.js`, `yerlesimler_anadolu_0914.js` |
| 1408-04-13 | 40 | timurlu>karakoyunlu: Tebriz, Erdebil, Kars, Ardahan, Nahçıvan, Revan, Sultâniye, Merâga, Hoy… | `yerlesimler.js` (madde `olaylar_ek7.js`te var, T1) |
| 1442-01-16 | 1 | timurlu>musasa: Havîza (Huzistan) | `yerlesimler.js` |
| 1485-01-01 | 1 | timurlu>mogulistan: Taşkent | `yerlesimler_ek15.js` |
| 1504-01-01 | 4 | timurlu>buhara: Hokand, Andican, Oş, Hucend (Fergana vadisi; yıl hassasiyeti) | `yerlesimler_ek15.js` |
| 1504-10-01 | 3 | Kâbil ve Gazne timurlu>`__BOSLUK__`; Peşâver delhi-sultanligi>`__BOSLUK__` | `yerlesimler_asya.js` |
| 1506-01-01 | 1 | timurlu>buhara: Belh | `yerlesimler_ek16.js` |
(1504-01-01 satırı ayrıca 47 yerleşimde nube>funj; Timurlu dışı, bu iş kapsamı dışı.)

## 3. ÖNERİ tablosu (kaynak okunmadı; hepsi "kaynak adayı", teyit gerekir)
| Kırılma | Eklenecek kronoloji maddesi adayı | Kaynak adayı | Yerleşim önerisi |
|---|---|---|---|
| 1404-03-01 | Ankara/Ayaş'ın Mehmed Çelebi'ye geçişi (Timur sonrası Anadolu paylaşımı) | TDV `mehmed-i`, `ankara`; TDV `timurlular` | yeni yerleşim yok; gün/yıl okunmadı |
| 1442-01-16 | Müşaşa' hâkimiyetinin Havîza'da Timurlu'dan kopuşu (Şahruh dönemi) | TDV `musasa-/musasailer`, Iranica "Mosha'sha'" | yok; Havîza tarihi hicrî olabilir (846): `ic_not` hicrî kesişim kuralı |
| 1485-01-01 | Moğolistan'ın Taşkent'i alması (Yûnus Han madde var, T1'de aranmadı) | TDV `yunus-han`; Iranica "Moghulistan" | yok; yıl hassasiyetini madde ay/gün bulursa güncelle |
| 1504-01-01 | Şeybânî'nin Fergana vadisini (Andican, Oş, Hucend, Hokand) alması / Bâbür'ün Fergana'yı yitirmesi | TDV `seybani-han`, `babur`; Iranica "Šaybānī Khan" | Fergana `s:` zinciri (bkz. §1) |
| 1504-10-01 | Bâbür Kâbil'i aldı (T1: 1504-01-01 yıl; gün/ay için TDV `babur` Ekim 1504) | TDV `babur`; Bâbürnâme neşri; Iranica "Bābor" | `__BOSLUK__` yerine Arğun/Bâbür kimliği (beyan; yeni kimlik gerekirse `devletler.js`'e danış) |
| 1506-01-01 | Şeybânî'nin Belh'i alması (Baykara ölümü 1506-05-04 sonrası; gün okunmadı) | TDV `seybani-han`, `huseyin-baykara` | yok (Belh zinciri var) |
| 1408-04-13 | zaten madde var (`olaylar_ek7.js`) | TDV `kara-yusuf` | 40 yerleşim, gün teyidi T1'de beyanlı |

## Bulamadıklarım / çelişkiler
- Yukarıdaki üç Şam/Fergana/Almalık "zincirsiz" kaydı eksik değil kapsam kararıdır (Almalık Moğolistan, Şam Memlük).
- Tüm "kaynak adayı" satırları OKUNMADI (bulunamadı demek değil); T1 TDV özetleri (`babur`, `seybani-han`) bu satırlar için kısmen kullanılabilir.
- Envanter §3 "YOK (ad eşleşmesi yok)" listesi hatalıydı; düzeltme: 7/7 var. Envanter başka yerde de ad regex'ine güveniyorsa kartsız-aday sayısı (T3) da yeniden ölçülmeli.
- `data/olaylar*.js` glob'u ölçüm betiğinde dosya olarak yüklenemedi (T1 ile aynı kalıntı; etkisi yok).
