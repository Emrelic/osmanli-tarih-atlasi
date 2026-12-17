# Hakem DEĞİŞTİR uygulaması ve defter veri adayları (17.12, HAVVA, dal havva-hakem-1217)

denetle / paketle / surum_damgala koşturulmadı (KASA). Üretilmiş ve motor tuzu dosyalarına, ceviri_*.js'e dokunulmadı.
Sınama (hedefli betik, taban 3548d393a): node --check temiz; yeni ters, sıfır uzunlukta ya da çakışan dönem yok; olaylar*/kronoloji_sinir* içinde ±30 günde maddesi olmayan dönem ucu sayısı 6780 -> 6778 (yeni açık yok). Bu ölçüm yalnız tarih penceresine bakar, denetle'nin yerine geçmez.

## HAKEM-DEGISTIR-LISTESI-1216 (16 satır: 15 uygulandı, 1 uygulanmadı)
| satır | ne değişti |
|---|---|
| Korint -0243 | **Uygulanmadı.** Atlas yılları astronomiktir (VERI-YAPISI «MÖ tarih yazımı»): -0242 = MÖ 243, kaynakların yılı atlasta zaten var; -0243 yazmak MÖ 244 yapardı. Yalnız kartın «atlas 242» diyen başlığı ve kısa metni düzeltildi |
| Tondibi | 1591-04-13 -> 1591-03-13: m-025415/6/7, m-011815, m-011816, Songhay künye ucu, Timbuktu, Gao, Cenne, Valata kırılmaları, boşluk metni, kart. Künye ucu muharebe gününe alındı (12 Nisan «yönetimin sonu» okuması seçilmedi) |
| Dört Garnizon | 0692-11-14 -> 0692-12-08: m-002374, m-002373, Kaşgar, Hotan, Kuça (kesinlik gün) |
| Sind savaşı | 1221-11-26 -> 11-24: m-006700, m-006699, kronoloji_iran_b2, olay_taraf, kart bağı. Gazne/Bâmiyân/Kâbil kırılmaları 11-26'da **bırakıldı** (TDV'nin Hindistan'a geçiş gününe bağlı «en geç» vekil sınır; maddeye 2 gün) |
| Yirmisekiz | 1720-10-08 -> 10-07: m-013312, kart bağları |
| İzladi | 1443-11-24 -> 12-12: m-009605, m-024522 (11-01'den), savaslar.js (savaş ve sefer), savaş künyesi, yer_yama anahtarı, kart |
| Hüseyin Baykara | 1469-06-01 -> 03-22: m-009933, m-024692 (1470-01-01'den), kart bağı. Yerleşim kırılması yok |
| Bahtiyâr / Bengal | -> 1204-01-01: m-006370, m-006364, m-006355 ve m-022962 (1202'den), Gaur ve Nadia kırılmaları, kart |
| Lechfeld | m-003763 08-01 -> 08-10, kart bağı |
| Kilikya | 1260-01-01 -> 1266-01-01: m-007340, m-023317. 1260'ta bağlı kırılma bulunmadı (yeni açık yok). Not: 1266'da m-007440 ve 08-24 Mari maddeleri de var |
| Cheorwon | m-003456: yer Cheorwon (Pojeongjeon), yer_id Kaesong kaldırıldı, odak_yer Cheorwon; gün aynı |
| Köprülü | 1656-09-15 -> 09-14: m-012583, kart bağları ve metni |
| Salerno | m-004829 ve m-022128 1076-01-01 -> 12-13 (kale 1077 başlıkta), kart. m-004829 ile m-004831 artık aynı gün aynı olay (mükerrer adayı) |
| Gazze | m-007067 10-20 -> 10-17, kart. m-007068 / m-023239 (Kudüs'ün geri alınışı, 16 Cemâziyelevvel) ayrı olay, dokunulmadı |
| Soissons | 0923-06-16 -> 06-15: cok_fransa maddesi ve kart |
| Elbistan | -> 1277-04-15: m-007600, m-007599 (04-01'den), m-007590 (01-01'den) |

## Defter adayları
- D-IRAN-1213-1: uygulandı. m-005018 ve Antakya kırılması 1092-11-19; ek okuma bağı.
- D-MISIR-1214-1: **değişmedi.** Daha önce hakemlenip kapanmış (Ç-LAB-1215-4: TDV fatimiler 15 Ocak 910; 6 Ocak yalnız TDV ubeydullah). Brifteki «0910-01-06» bu kapanışla çelişiyor; ikinci karar koordinatörün.
- Bağdat (D-EKOKUMA-1212-14): uygulandı. m-010947, 21 yerleşimin d:/s: uçları, sehirler.js, kaynaklı halka, kart bağları 1534-11-28. m-010948 (Fuzûlî kasidesi, fetih sonrası) 12-04'te kaldı. yer_yama_* eski yama dosyaları (index.html yüklemiyor) değişmedi.
- İskenderiye 0642-01-01: **dokunulmadı.** Gün bilinmiyor (madde m-002160'taki 09-02 hicrî ay ∩ mîlâdî ay kuralının ilk günü), ay için ikinci bağımsız kaynak yok (atlasta anılan Britannica yalnız yıl). Brifin koşulu sağlanmıyor.
- Batum: dokunulmadı.

## KASA için çeviri anahtarları (OLAYLAR* ve çevrilen KRONOLOJI dizileri)
| kimlik | eski anahtar | yeni anahtar | değişen alan |
|---|---|---|---|
| m-010947 | OLAYLAR:1534-12-04:0 | OLAYLAR:1534-11-28:0 | gun |
| m-009605 | OLAYLAR_EK:1443-11-24:0 | OLAYLAR_EK:1443-12-12:0 | gun |
| m-013312 | OLAYLAR_EK2:1720-10-08:0 | OLAYLAR_EK2:1720-10-07:0 | - |
| m-005018 | OLAYLAR_EK5:1092-11-20:0 | OLAYLAR_EK5:1092-11-19:0 | gun |
| m-012583 | OLAYLAR_EK7:1656-09-15:0 | OLAYLAR_EK7:1656-09-14:0 | gun |
| m-007340 | OLAYLAR_ORTACAG_ANADOLU_KAFKASYA:1260-01-01:1 | OLAYLAR_ORTACAG_ANADOLU_KAFKASYA:1266-01-01:0 | - |
| m-007439 | OLAYLAR_ORTACAG_ANADOLU_KAFKASYA:1266-01-01:0 | OLAYLAR_ORTACAG_ANADOLU_KAFKASYA:1266-01-01:1 | - |
| m-007440 | OLAYLAR_ORTACAG_ANADOLU_KAFKASYA:1266-01-01:1 | OLAYLAR_ORTACAG_ANADOLU_KAFKASYA:1266-01-01:2 | - |
| m-007441 | OLAYLAR_ORTACAG_ANADOLU_KAFKASYA:1266-01-01:2 | OLAYLAR_ORTACAG_ANADOLU_KAFKASYA:1266-01-01:3 | - |
| m-004829 | OLAYLAR_ORTACAG_BEKLEYEN_ACIK:1076-01-01:0 | OLAYLAR_ORTACAG_BEKLEYEN_ACIK:1076-12-13:0 | b |
| m-006355 | OLAYLAR_ORTACAG_IRAN_HINT_MAGRIB:1202-01-01:0 | OLAYLAR_ORTACAG_IRAN_HINT_MAGRIB:1204-01-01:0 | d |
| m-006700 | OLAYLAR_ORTACAG_IRAN_TURAN:1221-11-26:0 | OLAYLAR_ORTACAG_IRAN_TURAN:1221-11-24:0 | d |
| m-007600 | OLAYLAR_ORTACAG_IRAN_TURAN:1277-04-06:0 | OLAYLAR_ORTACAG_IRAN_TURAN:1277-04-15:0 | - |
| m-003456 | OLAYLAR_ORTACAG_DOGU_GUNEYDOGU_ASYA:0918-07-25:0 | OLAYLAR_ORTACAG_DOGU_GUNEYDOGU_ASYA:0918-07-25:0 | b+d |

m-007439/40/41 satırları yalnız sıra kaymasıdır (m-007340 1266'ya girdi). Ek okuma kartlarında değişen başlık/metin: Korint, Bahtiyâr, Salerno, Bağdat, Tondibi, Gazze, Soissons, Köprülü, İzladi (tarih_metin); ayrıca İzladi savaş künyesi.
