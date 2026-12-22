# Olay-harita uyum incelemesi: Osmanlı / Selçuklu / beylikler (inc-osm-3)

Girdi: `inc-osm-3.tsv`, hukum=UYUMSUZ, 130 satır. Yöntem: madde metni + data/yerlesimler*.js `s:`/`isg:` zincirleri okundu (harita okunmadı; devletler_harita.js/donemler.js yok). Veriye yazılmadı. Kaynak okunmadı (atlas içi tutarlılık); bulunamayan "bulunamadı" yazıldı.

## Sınıf sayıları
- A ÖLÇÜT-ALARMI: 100
- B MADDE-GÜNÜ-YANLIŞ: 5
- C HARİTA-HATASI-MUHTEMEL: 12
- D MOTOR-PETEK-YAN-ETKİSİ: 11
- E ÖLÇÜLEMEDİ: 2

Genel bulgular:
1. Rus/Fransız/İtalyan/Yunan/İngiliz işgalleri yerleşimlerde `isg:` ile tutuluyor ve çoğu tam günde; araç `isg:` görmez ve gövde değişimini uzak yerlere bağladığı için UYUMSUZ diyor (A).
2. `taraflar:["osmanli"]` olup olay Osmanlı dışı: Szatmár (Bocskai/Bethlen/Rákóczi), Zaria/Kano, Leş, Tuapse, Lübeck; 1920-21 Millî Mücadele maddelerinde (Kars, Iğdır, Ardahan, Artvin, Batum) zincir tam günde `tbmm-turkiye`ye geçiyor ama araç `osmanli` ölçüyor.
3. Zincirde eksik (C): Afyon (hiç isg yok), İzmit, Yaş/Bükreş 1853, Gümrü 1920-11-07, Buhara 1207, Halep 1146, Tihâme 1840, Kılburun 1736, Kerkük 1743, Çankırı 1417.
4. Yıl hassasiyetli zincir kırılmaları madde gününden 43-101 gün uzak (B): Tebriz, Kirman, Artvin/Tûs/Zerenc, Hemedan; Mersin 75 gün.

## B listesi
anahtar kimlik | gün | devlet | sınıf | gerekçe | öneri
- KRONOLOJI_SINIR_ONCE1281_YERLESIM_ASYA_IRAN[6] m-004585 | 1054-04-12 | buyuk-selcuklu | B | Tebriz zinciri buyuk-selcuklu 1054-01-01'de (yıl hassasiyeti) başlıyor; madde 1054-04-12: 101 gün fark | Tebriz f:1054-01-01 → gün (kaynakla) ya da madde kesinliği yıl (data/yerlesimler.js)
- KRONOLOJI_SINIR_ONCE1281_YERLESIM_ASYA_IRAN[30] m-006711 | 1222-02-15 | kutlughanli | B | Kirman zinciri harizmsah→kutlughanli 1222-01-01 (yıl); madde 1222-02-15: 45 gün | Kirman kırılmasını 1222-02-15'e çek ya da madde kesinliği yıl
- KRONOLOJI_SINIR_ONCE1281_GERIYE[69] m-005775 | 1157-02-13 | buyuk-selcuklu | B | Artvin/Tûs/Zerenc zincirleri 1157-01-01'de buyuk-selcuklu→__BOSLUK__ (yıl); madde 1157-02-13: 43 gün | 3 yerleşimde kırılmayı madde gününe çek (ya da yıl hassasiyeti beyanı)
- OLAYLAR_ORTACAG_BEKLEYEN_ACIK[70] m-004524 | 1047-06-28 | buyuk-selcuklu | B | Hemedan zinciri 1043-01-01'den beri buyuk-selcuklu; madde 1047-06-28 (kesinlik yıl) 'doğrudan denetime geçti': 4 yıl fark | Hemedan f:1043 ile madde birini kaynakla hizala
- OLAYLAR_CUKUROVA_0907[4] m-017682 | 1922-01-03 | osmanli | B | Mersin zinciri fransa→tbmm 1921-10-20; madde 1922-01-03: 75 gün (Adana/Tarsus isg bitişi Ocak 1922 civarı) | Mersin kırılmasını 1922-01-03'e çek (kaynakla) ve isg ile tutarlı yap (data/yerlesimler_ek27.js)

## C listesi
anahtar kimlik | gün | devlet | sınıf | gerekçe | öneri
- KRONOLOJI_SINIR_ONCE1281_YERLESIM_ASYA_IRAN[22] m-006485 | 1207-07-28 | harizmsah | C | Buhara kaydında 1100-1250 arası dönem bulunamadı; Karahıtay→Harezmşah 1207-07-28 kırılması zincirde yok | data/yerlesimler_ek14.js Buhara: karahitay..1207-07-28 / harizmsah ekle (kaynak ara)
- OLAYLAR_P0049[11] m-017600 | 1920-11-07 | osmanli | C | Gümrü zinciri ermenistan 1920-12-02'ye kadar, sonra sovyet-rusya; 1920-11-07 TBMM ilerleyişi/işgali zincirde yok (kayma 25 gün) | Gümrü isg: tbmm-turkiye 1920-11-07..1920-12-02/Gümrü Antl. (kaynakla gün)
- OLAYLAR_P0056[12] m-015547 | 1853-07-03 | osmanli | C | Yaş isg listesi: 1739, 1769, 1806, 1828, 1877; 1853-07-03 Rus işgali yok (Bükreş de ayrıca bakılmalı) | Yaş/Bükreş isg: rusya 1853-07-03..(çekilme günü kaynakla) ekle
- OLAYLAR_P0057[13] m-017634 | 1921-03-23 | osmanli | C | Adapazarı isg 1921-03-25 var (2 gün) ama Afyon kaydında hiç isg yok, Bilecik isg yalnız 1921-07-22'den; Mart 1921 geçici işgal yok | Afyon (ve Bilecik) isg: yunanistan Mart 1921 (kaynakla gün) ekle
- OLAYLAR_P0057[15] m-017638 | 1921-04-07 | osmanli | C | Karahisâr-ı Sâhib (Afyon) kaydında hiç isg/dönem kırılması yok; 1921-04-07 geri alış için Yunan işgali zincirde yok | Afyon isg: yunanistan (başlangıç/bitiş kaynakla) ekle
- OLAYLAR_P0057[16] m-017645 | 1921-06-28 | osmanli | C | İzmit kaydında 1921-06-28 yakınında kırılma/isg yok (Adapazarı isg 1921-06-21'de biter); İzmit kurtuluşu için işgal yok | İzmit isg: yunanistan..1921-06-28 (başlangıç kaynakla) ekle
- OLAYLAR_P0057[20] m-017704 | 1922-08-27 | osmanli | C | Afyon kaydında isg yok; 1922-08-27 kurtuluş için işgal bitişi zincirde yok | Afyon isg: yunanistan ..1922-08-27 (başlangıç kaynakla)
- OLAYLAR_H7_ASAMA[10] m-013582 | 1743-02-25 | osmanli | C | Kerkük/Musul kayıtlarında 1743 yakınında isg/kırılma yok; 'Kerkük düştü' kısa işgal ise zincirde yok (kaynak okunmadı) | Kerkük isg (Nâdir Şah, bitiş kaynakla) ekle ya da madde metnini düzelt
- OLAYLAR_ORTACAG_ORTADOGU[123] m-005633 | 1146-09-14 | zengi-halep | C | Halep kaydında 944-1260 arası dönem yok (zengi-halep 1146 kurulusu zincirde yok; bu aralık sahipsiz). Madde kesinlik yıl | data/yerlesimler.js Halep: 1146 zengi-halep dönemi ekle (kaynak: TDV nureddin-mahmud-b-zengi)
- OLAYLAR_KUNFUZE_1016[3] m-015310 | 1840-05-09 | osmanli | C | Tihâme kaydında 1840 yakınında dönem yok; Mısır çekilişi zincirde yok (alan -1) | Tihâme zincirine 1840-05-09 kırılma/isg ekle (kaynakla)
- OLAYLAR_2S1019[9] m-009323 | 1417-02-18 | osmanli | C | Çankırı zinciri 1413-07-05'ten Osmanlı; madde 1417-02-18 Çankırı'nın Osmanlı himayesindeki Kasım Bey'e verilmesi, zincirde kırılma yok | Çankırı candar/tâbi dönemi ekle ya da madde tür=himaye
- OLAYLAR_P0063[16] m-013487 | 1736-06-19 | osmanli | C | Kılburun zincirinde 1475-1774 arası dönem yok (Rus 1774'te); 1736 geçici Rus teslimi isg ile de yok | Kılburun isg: rusya 1736-06-19.. (bitiş kaynakla) ve 1475-1774 sahip ekle

## Satır tablosu
anahtar kimlik | gün | devlet | sınıf | gerekçe | öneri
OLAYLAR_SENKRON_0930[12] m-012030 | 1605-01-21 | osmanli | A | Bocskai/Habsburg Szatmár maddesi; Osmanlı taraf değil. Szatmár zincirinde 1605-01-21 kırılma var (macaristan-habsburg biter) | taraflar: osmanli yerine macaristan-habsburg/erdel (data/olaylar_senkron_0930.js)
OLAYLAR_SENKRON_0930[16] m-012056 | 1606-12-29 | osmanli | A | Aynı: Szatmár zincirinde 1606-12-29 kırılma tam günde (macaristan-habsburg başlar); Osmanlı gövdesini etkilemez | taraflar düzelt
OLAYLAR_SENKRON_0930[17] m-012284 | 1630-03-30 | osmanli | A | Aynı: Szatmár 1630-03-30 kırılma tam günde; Erdel-Habsburg iadesi, Osmanlı değil (tur vassal yanıltıcı) | taraflar düzelt
OLAYLAR_SENKRON_0930[18] m-012450 | 1644-02-01 | osmanli | A | Aynı: Szatmár zinciri 1630-03-30..1644-02-01 macaristan-habsburg, 1644-02-01'de biter; yakınlık 1709/470 km saçma | taraflar düzelt
OLAYLAR_SENKRON_0930[20] m-012770 | 1676-09-19 | osmanli | A | Çehrin zincirinde isg: rusya 1676-09-19..1678-08-21 var (araç isg görmez); Osmanlı tâbisi Doroşenko | değişiklik yok; araç isg okusun
KRONOLOJI_SINIR_ONCE1281_YERLESIM_ASYA_IRAN[6] m-004585 | 1054-04-12 | buyuk-selcuklu | B | Tebriz zinciri buyuk-selcuklu 1054-01-01'de (yıl hassasiyeti) başlıyor; madde 1054-04-12: 101 gün fark | Tebriz f:1054-01-01 → gün (kaynakla) ya da madde kesinliği yıl (data/yerlesimler.js)
KRONOLOJI_SINIR_ONCE1281_YERLESIM_ASYA_IRAN[22] m-006485 | 1207-07-28 | harizmsah | C | Buhara kaydında 1100-1250 arası dönem bulunamadı; Karahıtay→Harezmşah 1207-07-28 kırılması zincirde yok | data/yerlesimler_ek14.js Buhara: karahitay..1207-07-28 / harizmsah ekle (kaynak ara)
KRONOLOJI_SINIR_ONCE1281_YERLESIM_ASYA_IRAN[30] m-006711 | 1222-02-15 | kutlughanli | B | Kirman zinciri harizmsah→kutlughanli 1222-01-01 (yıl); madde 1222-02-15: 45 gün | Kirman kırılmasını 1222-02-15'e çek ya da madde kesinliği yıl
KRONOLOJI_SINIR_ONCE1281_GERIYE[69] m-005775 | 1157-02-13 | buyuk-selcuklu | B | Artvin/Tûs/Zerenc zincirleri 1157-01-01'de buyuk-selcuklu→__BOSLUK__ (yıl); madde 1157-02-13: 43 gün | 3 yerleşimde kırılmayı madde gününe çek (ya da yıl hassasiyeti beyanı)
OLAYLAR_2S_0918[2] m-015342 | 1841-10-01 | osmanli | A | Lahsa zinciri 1830-1871 suud-ikinci kesintisiz; Osmanlı alanında değil, Mısır çekilişi Osmanlı gövdesini değiştirmez | taraflar/toprak:true gözden geçir (Lahsa'da Mısır işgali isg olarak yok)
OLAYLAR_ORTADOGU_0919[2] m-014839 | 1819-08-13 | osmanli | D | Dilem (Harc) zincirinde 1819-08-13 tam günde __BOSLUK__ başlıyor (beyanlı boşluk); Osmanlı alanı eşik altı | değişiklik yok
OLAYLAR_2S0920[25] m-016638 | 1902-03-01 | osmanli | A | Zaria zinciri sokoto→ingiltere 1902-03-01 tam gün; taraf Sokoto, Osmanlı değil | taraflar: sokoto/ingiltere (data/olaylar_2s0920*.js)
OLAYLAR_2S0920[26] m-016645 | 1903-02-01 | osmanli | A | Kano zinciri sokoto→ingiltere 1903-02-01 tam gün; Osmanlı taraf değil | taraflar düzelt
OLAYLAR_MISIR1801[0] m-014409 | 1801-05-14 | osmanli | A | Dimyat isg: fransa-cumhuriyet 1798-07-01..1801-05-14 (tam gün); araç isg görmez | değişiklik yok
OLAYLAR_MISIR1801[1] m-014411 | 1801-06-27 | osmanli | A | Kahire isg 1798-07-22..1801-06-27, Süveyş isg ..1801-06-27 tam gün | değişiklik yok
OLAYLAR_MISIR1801[2] m-014413 | 1801-08-31 | osmanli | A | İskenderiye isg 1798-06-30..1801-08-31 tam gün | değişiklik yok
OLAYLAR_SENUSI_0919[1] m-011261 | 1554-04-07 | osmanli | A | Sancakbeyi ataması, toprak devri değil; Lugoj zincirinde 1552-08-06 sonrası Osmanlı var, 1554 kırılma beklenmez | toprak:true kaldır ya da tarih 1552 Temeşvar bağlamına bağla
OLAYLAR_P0043KIRIM[2] m-015037 | 1828-06-24 | osmanli | A | Anapa isg: rusya 1828-06-24..1829-09-14 tam gün; alan -3280 km2, kayma 2, yakınlık 376 km: ağırlık merkezi etkisi | değişiklik yok
OLAYLAR_P0043KIRIM[3] m-013931 | 1776-12-03 | osmanli | A | Or Kapı isg: rusya 1776-12-03..1783-04-19 tam gün | değişiklik yok
OLAYLAR_P0049[2] m-011282 | 1555-05-29 | osmanli | A | Megrelya 'nüfuz bölgesine bırakıldı' (Amasya 1555), toprak devri değil; Zugdidi/Megrelya yerleşim kaydı bulunamadı; alan 7 km2 | toprak:true gözden geçir
OLAYLAR_P0049[6] m-017455 | 1919-04-29 | osmanli | A | Antalya isg: italya 1919-04-29..1921-06-01 tam gün; araç gövde -9928 km2 gösteriyor ama yakınlık 1014 km (geniş alan değişimi) | değişiklik yok
OLAYLAR_P0049[7] m-017534 | 1920-02-11 | osmanli | A | Maraş isg: fransa 1919-10-29..1920-02-11 bitişi tam gün | değişiklik yok
OLAYLAR_P0049[10] m-017598 | 1920-10-30 | osmanli | A | Kars/Sarıkamış/Digor zincirleri 1920-10-30 tam gün ermenistan→tbmm-turkiye; araç devlet='osmanli' ölçmüş | taraflar: tbmm-turkiye (data/olaylar_p0049.js)
OLAYLAR_P0049[11] m-017600 | 1920-11-07 | osmanli | C | Gümrü zinciri ermenistan 1920-12-02'ye kadar, sonra sovyet-rusya; 1920-11-07 TBMM ilerleyişi/işgali zincirde yok (kayma 25 gün) | Gümrü isg: tbmm-turkiye 1920-11-07..1920-12-02/Gümrü Antl. (kaynakla gün)
OLAYLAR_P0049[12] m-017603 | 1920-11-12 | osmanli | A | Iğdır zinciri 1920-11-12 tam gün ermenistan→tbmm-turkiye | taraflar: tbmm-turkiye
OLAYLAR_P0049[13] m-017621 | 1921-02-09 | osmanli | A | Antep isg: fransa 1919-11-05..1921-12-25 sürüyor; kuşatma sonu devir değil, işgal pekişmesi | toprak:true gözden geçir
OLAYLAR_P0049[14] m-017624 | 1921-02-23 | osmanli | A | Ardahan ve Artvin zincirleri 1921-02-23 tam gün gurcistan→tbmm-turkiye | taraflar: tbmm-turkiye
OLAYLAR_P0049[15] m-017631 | 1921-03-16 | osmanli | A | Moskova Antlaşması sınır tarifi/onayı; Kars 1920-10-30'da tbmm'ye geçti | ölçüt dışı; toprak:true gözden geçir
OLAYLAR_P0049[16] m-017642 | 1921-06-01 | osmanli | A | Antalya isg bitişi 1921-06-01 tam gün | değişiklik yok
OLAYLAR_P0049[17] m-011032 | 1538-11-27 | osmanli | D | Seyûn zincirinde 1538-11-27 tam gün kesiri-sultanligi biter; Osmanlı alanı 3 km2 (eşik 50 altı) | değişiklik yok
OLAYLAR_P0050[4] m-017564 | 1920-07-01 | osmanli | A | Kudüs/Gazze/Yafa zincirleri 1920-07-01 ingiltere→filistin-mandasi tam gün; Osmanlı gövdesi ilgili değil, yakınlık 9357 km saçma | taraflar: filistin-mandasi/ingiltere; odak_yer çok-kolu
OLAYLAR_P0050[5] m-017690 | 1922-03-15 | osmanli | A | Mısır Krallığı: Kahire/İskenderiye zincirleri 1922-03-15 tam gün misir-sultanligi→misir-kralligi; Osmanlı taraf değil | taraflar: misir-kralligi
OLAYLAR_P0055[3] m-011044 | 1539-08-10 | osmanli | A | Herseknovi isg: ispanya 1538-01-01..1539-08-10 bitişi tam gün | değişiklik yok
OLAYLAR_P0055[6] m-014371 | 1799-02-18 | osmanli | A | El-Arîş isg: fransa 1799-02-18..1799-12-28 başlangıç tam gün | değişiklik yok
OLAYLAR_P0055[7] m-014386 | 1799-12-28 | osmanli | A | El-Arîş isg bitişi 1799-12-28 tam gün | değişiklik yok
OLAYLAR_P0056[0] m-013535 | 1739-08-28 | osmanli | A | Hotin isg: rusya 1739-08-30..1739-09-18 (2 gün); araç gövde değişimini 1739-09-18'e (kayma 21) bağlamış | değişiklik yok
OLAYLAR_P0056[3] m-014531 | 1806-11-23 | osmanli | A | Hotin isg: rusya 1806-11-30 başlıyor (7 gün); kayma ölçüt içi; madde savaşsız geçişi anlatıyor | değişiklik yok
OLAYLAR_P0056[4] m-014535 | 1806-11-30 | osmanli | A | Akkirman isg 1806-11-30..1812-05-28 tam gün | değişiklik yok
OLAYLAR_P0056[5] m-014537 | 1806-12-25 | osmanli | A | Bükreş isg: rusya 1806-12-25..1812-05-28 tam gün | değişiklik yok
OLAYLAR_P0056[6] m-014620 | 1810-06-10 | osmanli | A | Silistre isg: rusya 1810-06-10..1811-05-01 tam gün | değişiklik yok
OLAYLAR_P0056[7] m-014631 | 1810-10-01 | osmanli | A | Niğbolu isg: rusya 1810-10-01..1811-04-01 tam gün | değişiklik yok
OLAYLAR_P0056[9] m-015035 | 1828-05-07 | osmanli | A | Yaş isg: rusya 1828-05-07..1834-01-01 tam gün | değişiklik yok
OLAYLAR_P0056[10] m-015058 | 1829-06-30 | osmanli | A | Silistre isg: rusya 1829-06-30..1836-01-01 tam gün | değişiklik yok
OLAYLAR_P0056[12] m-015547 | 1853-07-03 | osmanli | C | Yaş isg listesi: 1739, 1769, 1806, 1828, 1877; 1853-07-03 Rus işgali yok (Bükreş de ayrıca bakılmalı) | Yaş/Bükreş isg: rusya 1853-07-03..(çekilme günü kaynakla) ekle
OLAYLAR_P0057[1] m-017461 | 1919-05-11 | osmanli | A | Bodrum/Marmaris/Kuşadası isg: italya 1919-05-11/14 başlar (3 gün) | değişiklik yok
OLAYLAR_P0057[2] m-017465 | 1919-05-26 | osmanli | A | Manisa isg: yunanistan 1919-05-26 tam gün; Aydın 05-27 (alan değişimi uzak yakınlık) | değişiklik yok
OLAYLAR_P0057[3] m-017473 | 1919-06-28 | osmanli | A | Burdur isg: italya 1919-06-28 tam gün; Isparta için kayıt yok (madde çekilişi anlatıyor) | değişiklik yok
OLAYLAR_P0057[4] m-017475 | 1919-06-30 | osmanli | A | Aydın isg 1919-05-27..1919-06-30 ve 1919-07-04..1922-09-07 (kısa kurtuluş zincirde var) | değişiklik yok
OLAYLAR_P0057[5] m-017483 | 1919-07-23 | osmanli | A | Muğla isg: italya 1919-07-23..1921-07-05 tam gün | değişiklik yok
OLAYLAR_P0057[6] m-017536 | 1920-03-20 | osmanli | A | Eskişehir isg: ingiltere 1919-01-23..1920-03-20 bitişi tam gün | değişiklik yok
OLAYLAR_P0057[7] m-017560 | 1920-06-22 | osmanli | A | Balıkesir isg: yunanistan 1920-06-30 (8 gün); alan -567 uzak yakınlık | değişiklik yok
OLAYLAR_P0057[8] m-017567 | 1920-07-08 | osmanli | A | Bursa isg: yunanistan 1920-07-08..1922-09-11 tam gün | değişiklik yok
OLAYLAR_P0057[9] m-017571 | 1920-07-20 | osmanli | A | Edirne isg: yunanistan 1920-07-26..1922-11-10 (6 gün) | değişiklik yok
OLAYLAR_P0057[11] m-017584 | 1920-08-29 | osmanli | A | Uşak isg: yunanistan 1920-08-29..1922-09-01 tam gün | değişiklik yok
OLAYLAR_P0057[12] m-017597 | 1920-10-25 | osmanli | A | İnegöl ve Yenişehir isg: yunanistan 1920-10-25 tam gün | değişiklik yok
OLAYLAR_P0057[13] m-017634 | 1921-03-23 | osmanli | C | Adapazarı isg 1921-03-25 var (2 gün) ama Afyon kaydında hiç isg yok, Bilecik isg yalnız 1921-07-22'den; Mart 1921 geçici işgal yok | Afyon (ve Bilecik) isg: yunanistan Mart 1921 (kaynakla gün) ekle
OLAYLAR_P0057[14] m-017635 | 1921-03-28 | osmanli | A | Batum zinciri gurcistan→sovyet-rusya 1921-03-16 (12 gün); tbmm geçici denetimi; taraf eşlemesi | taraflar: tbmm-turkiye; gerekirse Batum isg
OLAYLAR_P0057[15] m-017638 | 1921-04-07 | osmanli | C | Karahisâr-ı Sâhib (Afyon) kaydında hiç isg/dönem kırılması yok; 1921-04-07 geri alış için Yunan işgali zincirde yok | Afyon isg: yunanistan (başlangıç/bitiş kaynakla) ekle
OLAYLAR_P0057[16] m-017645 | 1921-06-28 | osmanli | C | İzmit kaydında 1921-06-28 yakınında kırılma/isg yok (Adapazarı isg 1921-06-21'de biter); İzmit kurtuluşu için işgal yok | İzmit isg: yunanistan..1921-06-28 (başlangıç kaynakla) ekle
OLAYLAR_P0057[17] m-017646 | 1921-07-05 | osmanli | A | Muğla isg bitişi 1921-07-05 tam gün | değişiklik yok
OLAYLAR_P0057[18] m-017647 | 1921-07-20 | osmanli | A | Eskişehir isg 1921-07-20, Kütahya 07-21, Bilecik 07-22 başlar | değişiklik yok
OLAYLAR_P0057[20] m-017704 | 1922-08-27 | osmanli | C | Afyon kaydında isg yok; 1922-08-27 kurtuluş için işgal bitişi zincirde yok | Afyon isg: yunanistan ..1922-08-27 (başlangıç kaynakla)
OLAYLAR_P0057[21] m-017705 | 1922-08-30 | osmanli | A | Kütahya isg bitişi 1922-08-30 tam gün | değişiklik yok
OLAYLAR_P0057[22] m-017706 | 1922-09-01 | osmanli | A | Uşak isg bitişi 1922-09-01 tam gün | değişiklik yok
OLAYLAR_P0057[23] m-017707 | 1922-09-02 | osmanli | A | Eskişehir isg bitişi 1922-09-02 tam gün | değişiklik yok
OLAYLAR_P0057[24] m-017708 | 1922-09-06 | osmanli | A | Bilecik isg bitişi 1922-09-06 tam gün | değişiklik yok
OLAYLAR_P0057[25] m-017709 | 1922-09-07 | osmanli | A | Aydın isg bitişi 1922-09-07 tam gün | değişiklik yok
OLAYLAR_P0057[26] m-017712 | 1922-09-11 | osmanli | A | Bursa isg bitişi 1922-09-11 tam gün | değişiklik yok
OLAYLAR_P0057[27] m-017719 | 1922-11-10 | osmanli | A | Kırklareli isg bitişi 1922-11-10 tam gün | değişiklik yok
OLAYLAR_P0057[28] m-017500 | 1919-10-15 | osmanli | A | Gümülcine/İskeçe/Dedeağaç isg: fransa 1919-10-15 başlar (tam gün); alan -1294 yakınlık 906 | değişiklik yok
OLAYLAR_P0057[32] m-017693 | 1922-04-29 | osmanli | A | Marmaris ve Kuşadası isg bitişi 1922-04-29 tam gün | değişiklik yok
OLAYLAR_OK106[0] m-015418 | 1847-05-31 | osmanli | A | Antlaşma sınır tarifi; Osmanlı gövdesi aynı gün -4832 km2 değişiyor ama değişim yeri 553 km uzak (ağırlık merkezi) | değişiklik yok
OLAYLAR_OK106[1] m-013102 | 1703-05-17 | osmanli | A | Yenikale inşası toprak devri değil; Yenikale kaydı 1703-05-17 başlıyor, alan eşik altı | toprak:true gözden geçir
OLAYLAR_H7_ASAMA[10] m-013582 | 1743-02-25 | osmanli | C | Kerkük/Musul kayıtlarında 1743 yakınında isg/kırılma yok; 'Kerkük düştü' kısa işgal ise zincirde yok (kaynak okunmadı) | Kerkük isg (Nâdir Şah, bitiş kaynakla) ekle ya da madde metnini düzelt
OLAYLAR_ORTACAG_ORTADOGU[123] m-005633 | 1146-09-14 | zengi-halep | C | Halep kaydında 944-1260 arası dönem yok (zengi-halep 1146 kurulusu zincirde yok; bu aralık sahipsiz). Madde kesinlik yıl | data/yerlesimler.js Halep: 1146 zengi-halep dönemi ekle (kaynak: TDV nureddin-mahmud-b-zengi)
OLAYLAR_ORTACAG_IRAN_TURAN[111] m-005343 | 1119-09-10 | buyuk-selcuklu | E | Sâve zinciri kırılmasız; ama maddeye göre Sencer Mâzenderan, Taberistan, Kumis, Damgan, Rey'i aldı (1119-11 antlaşmasıyla kısmen geri). Bu yerlerin zincirleri okunmadı | Rey/Mâzenderan zincirlerine bak; yoksa savaş toprak:false
OLAYLAR_ORTACAG_BEKLEYEN_ACIK[70] m-004524 | 1047-06-28 | buyuk-selcuklu | B | Hemedan zinciri 1043-01-01'den beri buyuk-selcuklu; madde 1047-06-28 (kesinlik yıl) 'doğrudan denetime geçti': 4 yıl fark | Hemedan f:1043 ile madde birini kaynakla hizala
OLAYLAR_KUNFUZE_1016[0] m-014724 | 1814-03-01 | osmanli | D | Kunfüze zinciri suud-birinci 1814-03-01'de biter (tam gün); Osmanlı alanı eşik altı | değişiklik yok
OLAYLAR_KUNFUZE_1016[1] m-014730 | 1814-05-01 | osmanli | D | Kunfüze zinciri 1814-05-01'de suud-birinci başlar; alan eşik altı | değişiklik yok
OLAYLAR_KUNFUZE_1016[2] m-014764 | 1815-03-01 | osmanli | D | Kunfüze suud-birinci 1815-03-01'de biter; alan -26 km2 | değişiklik yok
OLAYLAR_KUNFUZE_1016[3] m-015310 | 1840-05-09 | osmanli | C | Tihâme kaydında 1840 yakınında dönem yok; Mısır çekilişi zincirde yok (alan -1) | Tihâme zincirine 1840-05-09 kırılma/isg ekle (kaynakla)
OLAYLAR_2S1019[9] m-009323 | 1417-02-18 | osmanli | C | Çankırı zinciri 1413-07-05'ten Osmanlı; madde 1417-02-18 Çankırı'nın Osmanlı himayesindeki Kasım Bey'e verilmesi, zincirde kırılma yok | Çankırı candar/tâbi dönemi ekle ya da madde tür=himaye
OLAYLAR_2S1019[29] m-016174 | 1878-09-18 | osmanli | A | Bihaç isg: avusturya 1878-09-18..1908-10-05 başlangıç tam gün | değişiklik yok
OLAYLAR_ALM1115B[2] m-017988 | 1937-04-01 | osmanli | A | Büyük Hamburg Yasası Almanya iç meselesi; taraflar:osmanli yanlış. Lübeck zinciri 1937-04-01 tam gün | taraflar: almanya (data/olaylar_alm1115b.js)
OLAYLAR_KI117[1] m-012856 | 1684-11-03 | osmanli | D | Peşte zinciri 1684-11-03'te macaristan-habsburg biter (tam gün); gövde değişmemiş | değişiklik yok (petek)
OLAYLAR_KI117[6] m-012874 | 1686-06-17 | osmanli | D | Peşte zinciri 1686-06-17 macaristan-habsburg başlar (tam gün); araç gövde değişimini 23 gün sonraya bağlamış | değişiklik yok
OLAYLAR_KI117[15] m-039468 | 1684-11-03 | osmanli | D | Vaç zinciri 1684-11-03 tam gün; gövde değişmemiş | değişiklik yok
OLAYLAR_KI117[19] m-039472 | 1686-06-01 | osmanli | D | Vaç zinciri 1686-06-01 macaristan-habsburg başlar tam gün | değişiklik yok
OLAYLAR_OK104[0] m-008957 | 1393-05-01 | osmanli | A | Leş zinciri dukagin→venedik 1393-05-01 tam gün; Osmanlı taraf değil | taraflar: dukagin/venedik
OLAYLAR_P0036[1] m-016296 | 1884-05-01 | osmanli | D | Berber zinciri 1884-05-01 mehdi başlar tam gün; alan 17 km2 (eşik 50 altı) | değişiklik yok
OLAYLAR_CUKUROVA_0907[0] m-017442 | 1919-02-22 | osmanli | A | Maraş isg: ingiltere 1919-02-22 başlar tam gün | değişiklik yok
OLAYLAR_CUKUROVA_0907[1] m-017672 | 1921-12-23 | osmanli | A | Kilis isg: fransa bitişi 1921-12-23 tam gün | değişiklik yok
OLAYLAR_CUKUROVA_0907[2] m-017673 | 1921-12-25 | osmanli | A | Antep isg bitişi 1921-12-25 tam gün | değişiklik yok
OLAYLAR_CUKUROVA_0907[3] m-017674 | 1921-12-27 | osmanli | A | Tarsus isg bitişi 1921-12-27 tam gün | değişiklik yok
OLAYLAR_CUKUROVA_0907[4] m-017682 | 1922-01-03 | osmanli | B | Mersin zinciri fransa→tbmm 1921-10-20; madde 1922-01-03: 75 gün (Adana/Tarsus isg bitişi Ocak 1922 civarı) | Mersin kırılmasını 1922-01-03'e çek (kaynakla) ve isg ile tutarlı yap (data/yerlesimler_ek27.js)
OLAYLAR_CUKUROVA_0907[5] m-017683 | 1922-01-05 | osmanli | A | Adana isg bitişi 1922-01-05 tam gün | değişiklik yok
OLAYLAR_P0063[8] m-013490 | 1736-07-13 | osmanli | A | Azak isg: rusya 1736-07-13..1739-09-18 tam gün | değişiklik yok
OLAYLAR_P0063[10] m-013506 | 1737-07-27 | osmanli | A | Niş isg: macaristan-habsburg 1737-07-27 tam gün | değişiklik yok
OLAYLAR_P0063[11] m-013509 | 1737-10-16 | osmanli | A | Niş isg bitişi 1737-10-16 tam gün | değişiklik yok
OLAYLAR_P0063[15] m-013486 | 1736-06-01 | osmanli | A | Or Kapı isg: rusya 1736-06-01..1736-08-27 tam gün | değişiklik yok
OLAYLAR_P0063[16] m-013487 | 1736-06-19 | osmanli | C | Kılburun zincirinde 1475-1774 arası dönem yok (Rus 1774'te); 1736 geçici Rus teslimi isg ile de yok | Kılburun isg: rusya 1736-06-19.. (bitiş kaynakla) ve 1475-1774 sahip ekle
OLAYLAR_P0063[18] m-013505 | 1737-07-25 | osmanli | A | Karasubazar isg: rusya 1737-07-25..1737-07-26 tam gün | değişiklik yok
OLAYLAR_P0917TARAF[4] m-016711 | 1906-10-01 | osmanli | A | Refah-Taba hattı tarifi (sınır tarifi); devir yok | ölçüt dışı; toprak:true gözden geçir
OLAYLAR_P0917KOSU13[9] m-010624 | 1516-10-01 | osmanli | A | Kudüs memluk zinciri 1516-10-01'de biter (Nablus/Yafa 09-27); araç yakınlığı 9329 km hesaplamış (çok-yer odak) | odak_yer: Kudüs
OLAYLAR_P0917KOSU13[15] m-013338 | 1722-11-01 | osmanli | E | Şamahı kaydında 1538-10-01..1736 arası dönem listesi okunamadı (kd?); Osmanlı'nın tanıması vassal tanıma, devir değil | Şamahı 1722 dönemi zincirini ayrıca oku
OLAYLAR_P0917KOSU13[17] m-013836 | 1770-10-09 | osmanli | A | Akkirman isg: rusya 1770-10-09..1774-07-21 tam gün | değişiklik yok
OLAYLAR_P0917KOSU13[18] m-013833 | 1770-09-01 | osmanli | A | Kili isg: rusya 1770-09-01..1774-07-21 tam gün | değişiklik yok
OLAYLAR_P0917KOSU13[19] m-014083 | 1788-09-01 | osmanli | A | Hotin isg: avusturya 1788-09-01..1792-01-09 tam gün | değişiklik yok
OLAYLAR_P0917KOSU13[20] m-014115 | 1789-11-01 | osmanli | A | Bükreş isg: macaristan-habsburg 1789-11-01..1791-08-04 tam gün | değişiklik yok
OLAYLAR_P0917KOSU13[21] m-014116 | 1789-11-14 | osmanli | A | Bender isg: rusya 1789-11-14..1792-01-09 tam gün | değişiklik yok
OLAYLAR_P0917KOSU13[22] m-014141 | 1790-10-24 | osmanli | A | Kili isg: rusya 1790-10-24..1792-01-09 tam gün | değişiklik yok
OLAYLAR_P0917KOSU13[23] m-014599 | 1809-09-26 | osmanli | A | İsmail isg: rusya 1809-09-26..1812-05-28 tam gün | değişiklik yok
OLAYLAR_P0917KOSU13[26] m-013545 | 1739-12-12 | osmanli | A | Azak ahidnamesi (1739-12-12) onay; devir 1739-09-18 Belgrad günü (Azak isg bitişi) zincirde | ölçüt dışı
OLAYLAR_P0917KOSU13[27] m-014082 | 1788-08-26 | osmanli | A | Dubica isg: macaristan-habsburg 1788-08-26..1791-08-04 tam gün | değişiklik yok
OLAYLAR_P0917KOSU13[28] m-014085 | 1788-10-03 | osmanli | A | Bosanski Novi yerleşim kaydı bulunamadı; komşu Dubica isg bölgeyi kapsıyor (1788-08-26) | Novi için ayrı nokta gerekmez
OLAYLAR_P0917KOSU13[31] m-015803 | 1864-02-01 | osmanli | A | Tuapse zinciri cerkez→rusya 1864-02-13 (12 gün); Osmanlı taraf değil | taraflar: cerkez/rusya
OLAYLAR_P0917DUNYA[3] m-017120 | 1916-04-18 | osmanli | A | Trabzon isg: rusya 1916-04-18..1917-03-15 tam gün; alan +17930 yakınlık 796 | değişiklik yok
OLAYLAR_P0917DUNYA[4] m-017146 | 1916-07-24 | osmanli | A | Erzincan isg: rusya 1916-07-24..1917-03-15 tam gün | değişiklik yok
OLAYLAR_P0917DUNYA[5] m-017153 | 1916-08-08 | osmanli | A | Bitlis isg: rusya bitişi 1916-08-08 tam gün | değişiklik yok
OLAYLAR_P0917DUNYA[7] m-017165 | 1916-09-17 | osmanli | D | Tâif zinciri 1916-09-17 hicaz-kralligi başlar tam gün; alan -1 | değişiklik yok
OLAYLAR_P0917DUNYA[11] m-017335 | 1918-09-15 | osmanli | A | Bakü zinciri sovyet-rusya→azerbaycan 1918-09-15 tam gün; Osmanlı alanı değişimi uzak (1375 km) | taraflar: azerbaycan-demokratik-cumhuriyeti
OLAYLAR_P0917DUNYA[13] m-017143 | 1916-07-16 | osmanli | A | Bayburt zinciri 1916-07-16 rusya başlar tam gün; gövde -22204 aynı gün, ağırlık merkezi uzak | değişiklik yok
OLAYLAR_P0917DUNYA[16] m-017049 | 1915-02-23 | osmanli | A | Hopa isg: rusya 1915-02-23..1917-03-15 tam gün | değişiklik yok
OLAYLAR_P0068[0] m-014113 | 1789-10-13 | osmanli | A | Belgrad isg: macaristan-habsburg 1789-10-13..1791-08-04 tam gün | değişiklik yok
OLAYLAR_P0068B[10] m-014131 | 1790-04-16 | osmanli | A | Orsova isg: macaristan-habsburg 1790-04-16 tam gün | değişiklik yok
OLAYLAR_P0065[0] m-013831 | 1770-08-12 | osmanli | A | Yedisan isg: rusya 1770-08-12..1774-07-21 tam gün | değişiklik yok
OLAYLAR_P0065[1] m-013845 | 1771-06-26 | osmanli | A | Or Kapı isg: rusya 1771-06-26..1774-07-21 tam gün | değişiklik yok
OLAYLAR_P0065[2] m-013846 | 1771-06-29 | osmanli | A | Kerç isg: rusya 1771-07-12 (13 gün) | değişiklik yok
OLAYLAR_0073_IRAN_YANYA[2] m-014928 | 1823-07-28 | osmanli | A | Erzurum (1823) antlaşması, İran çekilişi; devir yok | ölçüt dışı; toprak:true gözden geçir
OLAYLAR_0073_IRAN_YANYA[4] m-014907 | 1822-02-14 | osmanli | A | Ali Paşa'nın öldürülmesi isyan bastırma; Yanya zaten Osmanlı, devir yok | toprak:true gözden geçir
