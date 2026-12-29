# Gezi LAB 1: İberya 1281-1800 (LAB, 29.12.2026)

Dal `worktree-gezi-lab-2912` (taban origin/main). Ölçüm LAB'da, girdi.yukle ile. `denetle` koşmadı (Mac'te koşu sürüyor; LAB belleği dar: 7,9 GB'ın 0,6 GB'ı boş). Yalnız `node --check` ve hedefli zincir okuması yapıldı.
Kaynaklar LAB Chrome'undan okundu; TDV bu makinenin betik isteğine 403 verdi (`arac/tdv_oku.py`, kimlik değiştirilmedi).
GitHub token'ı 401 verdiği için not AÇILMADI; aşağıdaki "Aday" satırları token yenilenince `not_ac.py --kim LAB` ile açılacak.

## Ölçülen ana bulgu

1400-06-01'de İberya kutusunda (36-43,9 K, 9,6 B - 3,4 D) 79 canlı nokta var (7'si kutunun güneyindeki Zeyyânî Mağribi); Granada'da yalnız 8. Endülüs'ün iç kesiminde 24 kayıt `bit:"1281-01-01"` ile kapanıyor. Dosya başlığına göre bu, "motor penceresinde canlı DEĞİL" anlamına geliyor; yerin ortadan kalktığını söylemiyor. Bu kayıtlar 1281 öncesi için açılmış, 1281 sonrası hiç araştırılmamış. Sonuç: Granada-Kastilya sınırı haritada birkaç noktayla çiziliyor.

## Yapılan (commit e8aeb8bc2)

| Yer | Önce | Sonra | Kaynak |
|---|---|---|---|
| Entekīre (Antequera) | nokta yok (m-009229 haritada karşılıksız) | granada 1281 → kastilya 1410 (yıl) → ispanya 1479-01-19 | Treccani EI «Antequera»: Eylül 1410 · TDV «Gırnata»: 1410 |
| Écija (İsticce) | bit 1281 | kastilya 1281 → ispanya 1479-01-19 | Treccani EI «Ecija»: 1265 (kral adı çelişkili, beyanlı) |
| Arjona (Arcûne) | bit 1281 | kastilya 1281 → ispanya 1479-01-19 | TDV «Kastilya», «Endülüs»: 1246 |
| Talavera | bit 1281 | kastilya 1281 → ispanya 1479-01-19 | Treccani EI «Talavera de la Reina»: 1082 VI. Alfonso |
| Jaca | bit 1281 | aragon 1281 → ispanya 1479-01-19 | Treccani EI «Jaca»: Aragon krallığının beşiği, 1141 Navarra kuşatması başarısız (BEYANLI YAKLAŞIKLIK) |

Kontroller: beşinde de 3 km içinde canlı nokta yok (15 km'de de yok). Yeni kırılmalar 1410-01-01 (m-009229) ve 1479-01-19 (Toledo ve Girona ile aynı kırılma).

## Aday (not açılacak, kaynak okunacak)

| No | Yer | Yıl | Hata | Bilinen kaynak / eksik |
|---|---|---|---|---|
| L1 | Almuñécar (Münekkeb) | 1281-1489 | bit 1281: Nasrî deniz üssü (TDV «Nasrîler») haritada yok | Teslim günü (Aralık 1489) için kaynak okunmadı; TDV ve Treccani'de gün yok |
| L2 | Niebla (Leble) | 1281-1800 | bit 1281 | Kastilya fethi (1262) için kaynak okunmadı; Treccani maddesi yok |
| L3 | Entekīre m-009229 | 1410 | Madde 1410-01-01; Treccani ve RAH (maddenin kendi notu) "Eylül 1410" diyor | Madde ve kırılma birlikte 1410-09-01'e (ay) taşınabilir; paket yenileme ister |
| L4 | Cebelitarık m-009838 | 1462 | Madde 1462-01-01, zincir 1462-08-20 (Mac listesi, bölüm 5) | Madde günü zincirin kaynağıyla hizalanmalı |
| L5 | Tarifa (Tarîf) | 1292 | Nokta yok; m-007782 haritada karşılıksız | TDV «Nasrîler» olayı anar, gün yok |
| L6 | Ronda | 1281-1485 | Kaynak yalnız Britannica 1911 (KISMİ DESTEK) | TDV'de «Runde» maddesi yok; RAH ya da hakemli kaynak gerekli |
| L7 | Ainsa | 1400 | `__BOSLUK__` (Aragon içinde) | Okunmadı |
| L8 | Uclés, Sagunto, Santarém, Besalú, Albarracín, Ilipa (Alcalá del Río), Auch | 1281+ | bit 1281, kent 1281 sonrası da var | Treccani denendi: Uclés ve Santarém yanlış maddeye düştü; Sagunto 1281 sahibini vermiyor. Albarracín 1284'e dek Azagra senyörlüğü, ayrı künye ister. Auch Gaskonya, sahibi tartışmalı |
| L9 | Bölge, harabe ve tarih öncesi bit-1281 kayıtları (Lusitania, Baetica, Gallaecia, Endülüs, İspanya, Emporion, Cangas, Numantia, Bobastro, Los Millares, El Argar) | - | Uzatılmaz | 1281 sonrası canlı yer değil |

## İtalya 1 (yapılan)

| Yer | Önce | Sonra | Kaynak |
|---|---|---|---|
| Pavia | bit 1281 | 1281-1359 komün `__BOSLUK__` (beyanlı, Piacenza düzeni) → visconti 13.11.1359 → 1395 sonrası Milano zinciri (ABİ MERKEZ, beyanlı) | Treccani EI «Pavia»: «si arrese al Visconti il 13 novembre 1359»; yeni madde m-990001 |

Madde kimliği LAB bloğundan: **m-990xxx** (not numarası yok; GitHub token 401). Madde m-008995 nesnesinin ardına kondu; Mac dosyanın sonuna eklediği için rebase'de çakışmaz. `kronoloji_sira.json` ve paketler yeniden üretilmedi: ön kapı (KASA) `paketle yenile` ile üretmeli.

## DEVAM (LAB durdu, 29.12.2026: bellek dar, Emre "LAB'da yalnız EczAsist")

Durum etiketleri: **okunmadı** = sayfa açılamadı ya da yanlış maddeye düştü · **bulunamadı** = sayfa okundu, gereken bilgi kaynakta yok.

| Yer | Durum | Not |
|---|---|---|
| Almuñécar (L1) | bulunamadı | TDV «Nasrîler», «Mâleka»: Nasrî deniz üssü, teslim günü yok; Treccani EI «Almuñécar»: tarih yok |
| Niebla (L2) | okunmadı | Treccani araması «nebbia»ya düştü; TDV'de Leble maddesi yok («Yahsubîler» yalnız 11. yüzyıl) |
| Uclés | okunmadı | Treccani araması «Setúbal»a düştü |
| Santarém | okunmadı | Treccani sayfası boş geldi |
| Sagunto | bulunamadı | Treccani EI «Sagunto» 1281 sahibini vermiyor (yalnız yapı tarihleri) |
| Besalú, Ilipa, Auch | okunmadı | Denenmedi |
| Albarracín | okunmadı | 1284'e dek Azagra senyörlüğü; ayrı künye gerekebilir |
| Cremona | yazılmadı, kaynak var | Treccani EI «Cremona»: Visconti 15.07.1344; 1402-1420 Cavalcabò/Fondulo (gün yok) → madde ve beyanlı ara dilim ister |
| Alessandria | yazılmadı, kaynak var | Treccani EI «Alessandria»: 1198-1348 komün, «sotto i Visconti, gli Sforza e gli Spagnuoli (1348-1708)» (yıl) → 1708 Savoya geçişi ayrıca okunmalı |
| Asti | yazılmadı, kaynak var | Treccani EI «Asti»: Monferrato/Visconti nöbetleşmesi, 1387 Orléans çeyizi, 1422 Filippo Maria, 1447 Orléans, 1512 Sforza (yıl) |
| Spoleto, Orvieto, Volterra, Chiusi, Tarquinia, Senigallia, Capua, Aversa, Ivrea, Aquileia, Sassoferrato, Oderzo | okunmadı | İtalya kutusunda bit-1281 ile kapalı öteki kentler; 1281 sonrası var olanlar ayıklanmalı |
| İtalya 1281-1500 Mac listesi | okunmadı | m-008105, m-008113, m-008138 (Sardinya), m-007746 (Modena), m-009364 (Udine), m-009438 (Brescia), m-009163 (Padova), m-010487, m-010623, m-010126, m-013202 |
| Amerika 1492-1800 | başlanmadı | |

Mac'in GEZI-AVRUPA-1 listesindeki İtalya ve Sardinya maddeleri (m-008105, m-008113, m-008138, m-007746, m-009364, m-009438, m-009163, m-010487, m-010623, m-010126, m-013202) bu turda okunmadı; Mac'in düzelttikleri (Como, Benevento) yeniden açılmaz.
