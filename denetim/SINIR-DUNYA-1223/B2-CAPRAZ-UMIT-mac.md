# B2 ÇAPRAZ DENETİM — UMIT satırları, ölçen MAC (23.12.2026)

Ağaç: `origin/main@76df8b957`. Seçim: `B2-UMIT.tsv` 68 satır, olay_id sırasıyla sıralı,
`random.Random(1223).sample(satirlar, 7)` (%10, en az 5 kuralı; 7 seçildi, UMIT'in sayısıyla uyumlu).
Çapraz ölçen yalnız f8_gunu / f8_kaynak / sinif doldurur; atlas d: günü `git grep` ile bağımsız okundu.
Kaynak: history.state.gov (ABD Dışişleri Tarihçi Ofisi, resmî tarih yayını). Okunamayan "okunamadı".

| # | olay_id | atlas d: (ölçüm) | MAC f8_gunu | MAC kaynak | MAC sınıf | UMIT sınıf | Karşılaştırma |
|---|---|---|---|---|---|---|---|
| 1 | m-030418 Hawaii | t 1959-08-21 (devletler.js:6602); UMIT "-" yazmış | NA (statü; egemenlik değişmez) | de jure kaynağı okunamadı: archives.gov 404, history.state.gov 404 | NA | NA | AYNI sınıf. Fark: UMIT atlas_d "-", gerçekte madde var (08-21); CShapes 08-20 ile 1 gün. |
| 2 | m-030994 PNG | 1975-09-16 | 1975-09-16 | history.state.gov/countries/papua-new-guinea ("recognized ... September 16, 1975") | UYUMLU | UYUMLU (F8 TEYITSIZ) | AYNI sınıf. UMIT günü TEYITSIZ yazmış; maddenin kendisinde `ic_not_gun` çift teyit (legislation.gov.au + history.state.gov) var, UMIT'in "kaynak akademik değil" notu eksik okumadır. MAC güveni: tek (resmî kaynak). |
| 3 | m-030721 Barbados | 1966-11-30 | 1966-11-30 | history.state.gov/countries/barbados (bağımsızlık 30 Kasım 1966) | UYUMLU | UYUMLU (F8 TEYITSIZ) | AYNI sınıf; UMIT'in TEYITSIZ'i Vikipedi kaynağı yüzünden, MAC resmî kaynakla teyit etti (UMIT satırı teyitli yapılabilir). |
| 4 | m-016568 Paris Antl. | 1898-12-10 (kronoloji_ispanya.js:770) | 1898-12-10 (imza) | history.state.gov/milestones/1866-1898/spanish-american-war ("signed ... December 10, 1898") | UYUMLU | UYUMLU | AYNI. F8: d = imza günü. Yürürlük/ratifikasyon değişimi (1899-04-11) bu kaynakta okunamadı; atlasta ayrı madde m-028592 var. Fiilî 1898-10-18 isg: bu denetimde ölçülmedi (UMIT'in kaynağı Ex parte Baez/Dinwiddie okunmadı). |
| 5 | m-018238 Rio Protokolü | 1942-01-29 (kronoloji_cok_1923_1945.js:5348) | okunamadı | IBS 172 PDF metni çıkarılamadı (yalnız içindekiler); ikinci kaynak aranmadı | sınıflanamadı | UYUMLU (tek) | OKUNAMADI: günü bağımsız teyit edemedim. UMIT'in "tek, bağımsız okumadı" güveni korunur. |
| 6 | m-028684 Panama | 1903-11-03 | 1903-11-03 (tek taraflı ilan) | history.state.gov/milestones/1899-1913/panama-canal ("declared independence on November 3, 1903") | UYUMLU | UYUMLU (F8 TEYITSIZ) | AYNI sınıf. F8: ilan günü d:; tanınma (ABD 6 Kasım) ayrı madde olmalı, bu kaynakta tanınma günü yok (okunamadı). Madde kaynağı Britannica/Vikipedi: UMIT haklı "akademik değil", MAC resmî kaynakla teyit etti. |
| 7 | m-018015 Chaco | 1938-07-21 (kronoloji_cok_1923_1945.js:3243) | okunamadı | history.state.gov FRUS 1938 v5 ch1/ch2 imza gününü vermiyor; ikinci kaynak aranmadı | sınıflanamadı | UYUMLU (tek) | OKUNAMADI. Not: UMIT notu "bkz. #27 aynı antlaşma"; madde `gun:` IBS 165'e dayanır, MAC okumadı. |

## Özet
- Sınıf karşılaştırması: 5 satır AYNI (1,2,3,4,6), 0 satır FARKLI, 2 satır karşılaştırılamadı (5,7: kaynak okunamadı).
- Atlas günü: 7/7 satırda UMIT'in atlas_d'si MAC ölçümüyle aynı, bir istisna: satır 1 (UMIT "-", gerçek 1959-08-21).
- Gün düzeyinde FARKLI yok. ÇAPRAZ FARK yok; hakem kuralı işlemez.
- Öneri (veri yazılmadı): satır 2, 3, 6 için UMIT'in `guven=teyitsiz` değeri history.state.gov ile `tek`e yükseltilebilir; satır 2 maddesinde zaten çift teyit notu var.
- Borç: satır 5 ve 7 için ikinci kaynak (Rio Protokolü 29.01.1942 metni; Chaco 1938-07-21 IBS 165) başka bir oturumca okunmalı. Okunamadı değil "bulunamadı" değil: **denenmedi/çıkarılamadı**.
