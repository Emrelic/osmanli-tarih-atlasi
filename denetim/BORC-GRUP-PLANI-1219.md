# BORÇ GRUP PLANI — 19 Aralık 2026 (borc-erit-1219)

Kaynak: `BORC-ERIT-1219.tsv` (B+D = 1195 satır). Gruplama BETİKLE, numara/bölüm kuralı; satır içi elle okunmadı → sınır satırları yanlış gruba düşmüş olabilir. Token rakamları KABA TAHMİN (ölçülmedi).

Kural: aynı dosyaya iki yazıcı verilmez; G4→G7 sırayla (devletler.js). Haftalık %55'te dur (Cmt tavanı %64). Silme/force push/main'e push yok.

| Grup | Satır | Ad | Makine | Token (tahmin) | Öncelik |
|---|---:|---|---|---|---|
| G1 | 778 | K6 kart ikinci tur (TDV/JSTOR/OUP, kart başı) | MAC (Chrome, TDV) — EMRELIC yedek | 27 öncelikli kart ≈ 0,4 M; tamamı ≈ 10 M (13-14 bin/kart × 778; tahmin) | P1 (yalnız gün/sınır etkili 27 kart bu hafta) |
| G2 | 60 | Ek okuma kartı borçları (Fetih, Roma, İslam, Venedik, Tang/Abbâsî/Song-Ming) | EMRELIC (Chrome+TDV) | ≈ 0,8 M (tahmin) | P2 |
| G3 | 36 | Hakem/gün çelişkileri (B-HAKEM, B-K5-CELISKI, B-194-GUN, D-GUN, D-TARTISMA, D-IRAN, D-MISIR) | HAVVA/UMIT (mesai dışı) + Chrome gereken kısım MAC | ≈ 0,5 M (tahmin; kaynak okuma ağır) | P1 |
| G4 | 40 | Künye/kronoloji "bulunamadı/boş kaynak" (B-KAYNAK-1219*, B-K5-*, B-OZKAYNAK, B-EMRELIC-1219) | MAC (devletler.js sahibi) | ≈ 1,2 M (tahmin; 1.837 boş kaynaklı madde için ≈ 5 M, bu hafta kapsam dışı) | P2 — devletler.js tek elden |
| G5 | 67 | Harita sınır hatı (D/E/F hat, CShapes, 1886-1990) | MAC/HAVVA (Chrome gerekmez, mesai dışı) | ≈ 2 M (tahmin; geometri+kaynak) | P3 |
| G6 | 56 | Boşluk/erişim borcu (kütüphane, CMH, Breasted…, B1-B17, G bölümü, C55-C64) | MAC (Chrome) + Emre kütüphane/EKUAL erişimi | ≈ 1 M (tahmin) — çoğu EMRE erişimine bağlı | P3 (A kararına bağlı) |
| G7 | 24 | Künyesiz/devletsiz taraf kimliği + himaye/aşiret/kabile künyesi | MAC | ≈ 0,6 M (tahmin) | P2 — G4 sonrası |
| G8 | 60 | Yazılım/araç/koşu/ölçüm işleri (push kapısı log, bayat eşiği, dolgu, motor) | KASA/MAC (koşu yokken) | ≈ 0,8 M (tahmin) | P3 |
| G9 | 74 | Dağınık/eşleşmeyen (elle bak) | — | ölçülmedi | P4 |

## G1 — K6 kart ikinci tur (TDV/JSTOR/OUP, kart başı) (778 satır)
- **Satırlar:** B-HAVVA-1216-K6-* (778 kart satırı; TSV `no` sütunu)
- **Dosyalar:** data/ekokuma_*.js (kart dosyaları: ic_not/kaynak/yayin_adayi), CELISKI-DEFTERI.md
- **Token (tahmin):** 27 öncelikli kart ≈ 0,4 M; tamamı ≈ 10 M (13-14 bin/kart × 778; tahmin)
- **Makine:** MAC (Chrome, TDV) — EMRELIC yedek
- **Bitti ölçütü:** kart başı: 2. bağımsız akademik kaynak okundu → ic_not yazıldı/yayin_adayi kalktı ya da "okunamadı" kayıtlı; denetle 0

## G2 — Ek okuma kartı borçları (Fetih, Roma, İslam, Venedik, Tang/Abbâsî/Song-Ming) (60 satır)
- **Satırlar:** B-HAVVA-1214-5, B-HAVVA-1214-3, B-HAVVA-1214-6, B-HAVVA-1214-7, B-HAVVA-1214-9, B-HAVVA-1214-10, B-HAVVA-1214-12, B-HAVVA-1214-14, B-HAVVA-1214-1, B-EKOKUMA-VENEDIK-1125, B-EKOKUMA-VENEDIK-02, B-EKOKUMA-VENEDIK-03, B-EKOKUMA-VENEDIK-04, B-EKOKUMA-VENEDIK-TDV, B-EKOKUMA-VENEDIK-05, B-HAVVA-1212-1, D-EKOKUMA-1212-2, D-EKOKUMA-1212-3, C-EKOKUMA-1212-4, D-EKOKUMA-1212-5, D-EKOKUMA-1212-7, D-EKOKUMA-ROMA-1212-1, D-EKOKUMA-ROMA-1214-1, D-EKOKUMA-BUYUK-1214-1, D-EKOKUMA-PAPALIK-1214-1, C-EKOKUMA-1214-2, D-EKOKUMA-1212-14-HAKEM, D-EKOKUMA-ISLAM-1214-1, DEVAM-EKOKUMA-ISLAM-1214, DEVAM-EKOKUMA-ISLAM-1214-2, CELISKI-ALMAN-1214-1, CELISKI-ISLAM-J-1214, CELISKI-ISLAM-K-1214 + DEVAM-EKOKUMA-ISLAM-1214-3, CELISKI-ISLAM-L-1214, CELISKI-BALKAN-1214, CELISKI-OSMANLI-TDV-1214-1, CELISKI-OSMANLI-TDV-1214-2, CELISKI-OSMANLI-TDV-1214-SONUC, D-EKOKUMA-1212-8, D-EKOKUMA-1212-9, D-EKOKUMA-1212-10, D-EKOKUMA-1212-11, D-EKOKUMA-1212-12, D-EKOKUMA-1212-13, D-EKOKUMA-1212-15, D-EKOKUMA-1212-16, D-EKOKUMA-1212-18, D-EKOKUMA-1212-19, D-EKOKUMA-1212-20, D-EKOKUMA-ROMA-1212-3, D-EKOKUMA-1212-21, D-EKOKUMA-1212-22, D-EKOKUMA-1212-23, D-EKOKUMA-1212-24, D-EKOKUMA-1212-25, D-EKOKUMA-1212-26, D-EKOKUMA-1212-27, D-EKOKUMA-1212-28, D-EKOKUMA-1212-29, B-EKOKUMA-GECE-1218
- **Dosyalar:** data/ekokuma_*.js, CELISKI-DEFTERI.md
- **Token (tahmin):** ≈ 0,8 M (tahmin)
- **Makine:** EMRELIC (Chrome+TDV)
- **Bitti ölçütü:** yazılamayan kartlar: ikinci kaynak okundu→kart yazıldı; olmayan "bulunamadı" beyanlı; denetle 0

## G3 — Hakem/gün çelişkileri (B-HAKEM, B-K5-CELISKI, B-194-GUN, D-GUN, D-TARTISMA, D-IRAN, D-MISIR) (36 satır)
- **Satırlar:** B-HAKEM-1219, B-194-GUN, B-KAYNAK-1202-2c, B-K5-CELISKI, B-KASA-1209a, C-KASA-1209b, D-IRAN-1213-2, D-IRAN-1213-3, D-IRAN-1213-4, D-MISIR-1214-1, D-GUN-1971-2000-1, D-GUN-1971-2000-2, D-GUN-1971-2000-3, D-GUN-1971-2000-4, D-GUN-1971-2000-5, D-GUN-1971-2000-7, D-GUN-1951-1970-1, D-GUN-1951-1970-2, D-GUN-1951-1970-4, D-GUN-1951-1970-5, D-GUN-1931-1950-1, D-GUN-1931-1950-2, D-GUN-1931-1950-3, D-GUN-1931-1950-4, D-GUN-1900-1930-1, D-GUN-1900-1930-2, D-GUN-1900-1930-3, D-GUN-1900-1930-4, D-GUN-1971-2000-8, D-TARTISMA-1215b-C, D-TARTISMA-1215f, D-TARTISMA-1215g, D-TARTISMA-1215h, D-TARTISMA-1215i, D-TARTISMA-1216k, D-TARTISMA-1216k
- **Dosyalar:** CELISKI-DEFTERI.md, data/olaylar*.js, data/kronoloji_*.js (yalnız gün/yıl alanı)
- **Token (tahmin):** ≈ 0,5 M (tahmin; kaynak okuma ağır)
- **Makine:** HAVVA/UMIT (mesai dışı) + Chrome gereken kısım MAC
- **Bitti ölçütü:** hakemli karar kuralı: 2 bağımsız kaynak → gün seçildi ya da TDV kaldı; ic_not yazıldı; defter satırı kapandı

## G4 — Künye/kronoloji "bulunamadı/boş kaynak" (B-KAYNAK-1219*, B-K5-*, B-OZKAYNAK, B-EMRELIC-1219) (40 satır)
- **Satırlar:** B-KAYNAK-1124, B-KAYNAK-1219, B-KAYNAK-1219b, B-KAYNAK-1219c, B-KAYNAK-1219d, B-KAYNAK-1219e, B-KAYNAK-1219f, B-KAYNAK-1219g, B-KAYNAK-1219i, B-METIN-1219, B-OZKAYNAK-1219, B-KAYNAK-1219j, B-GUN-1219, B-TAKVIM-1219, B-KAYNAK-1124b, B-KAYNAK-1124c, B-KAYNAK-1202-2a, B-KAYNAK-1202-2b, B-KAYNAK-1202-2d, B-K5-OKUNMADI, B-K5-BULUNAMADI, B-EMRELIC-1216-1, B-EMRELIC-1216-1, B-EMRELIC-1216-PAY5, B-EMRELIC-1216-PAY6, B-EMRELIC-1216-YD-A1-A2-A3, B-EMRELIC-1216-YD-A4-A5, B-EMRELIC-1216-YD-S1, B-EMRELIC-1216-YD-K1-S3, B-EMRELIC-1216-YD-O1, B-EMRELIC-1216-YD-S2, B-EMRELIC-1216-YD-O3, B-EMRELIC-1216-YD-S7, B-EMRELIC-1216-YD-S6, B-YDD-1216-1, B-YDD-1216-2, B-YDD-1216-3, B-EMRELIC-1216-YD-T1, B-EMRELIC-1216-YD-T2, B-EMRELIC-1216-PAY7
- **Dosyalar:** data/devletler.js (TEK YAZICI), data/kronoloji_*.js
- **Token (tahmin):** ≈ 1,2 M (tahmin; 1.837 boş kaynaklı madde için ≈ 5 M, bu hafta kapsam dışı)
- **Makine:** MAC (devletler.js sahibi)
- **Bitti ölçütü:** kaynak alanı kaynaklı dolu / "bulunamadı" beyanlı; denetle 0; paketle

## G5 — Harita sınır hatı (D/E/F hat, CShapes, 1886-1990) (67 satır)
- **Satırlar:** B-HAVVA-1215-2, B-HAVVA-1215-3, B-EMRELIC-1215-3, B-HAVVA-1215-5, B-HAVVA-1215-6, B-HAVVA-1215-7, B-HAVVA-1215-8, B-HAVVA-1215-9, B-EMRELIC-1215-3, B-HAVVA-1215-10, B-HAVVA-1215-11, B-HAVVA-1215-12, D-HAVVA-MODENA-1219, B-MAC-1216-HATAVR-1, D-HAVVA-1127b, D-HAVVA-1204, D-POSTIT253-1218, D-HAVVA-1211-2, D-CIN-1214-1, D-AVRUPA-1214-1, D-MAC-1214-1, D-MAC-1214-2, D-MAC-1214-3, D-MAC-1214-5, D-H2000-1214-2, D-H2000-1214-3, D-H2000-1214-7, D-H2000-1214-8, D-H2000-1214-9, D-H2000-1214-12, D-H2000-1214-13, D-H2000-1215-1, D-H2000-1215-2, D-H2000-1215-4, D-H2000-1215-5, D-H2000-1215-8, D-H2000-1215-6, D-MAC1-1215-1, D-MAC-1214-6, D-MAC-1214-8, D-MAC2-1215-1, D-MAC2-1215-2, D-MAC2-1215-3, D-MAC2-1215-4, D-MAC2-1215-5, D-MAC2-1215-6, D-H2000-1215-K4, D-H2000-1215-K5, D-H2000-1215-K6, D-H2000-1215-K8, D-H2000-1215-K9, B-MAC-1215B-1, B-MAC-1215B-3, B-MAC-1215C-1, B-MAC-1215C-2, B-MAC-1215C-3, B-MAC-1215C-4, B-MAC-1215C-5, B-MAC-1215C-6, B-EMRELIC-1215-8, B-HAVVA-1216-HARITA-1856-1, B-HAVVA-1216-HARITA-1856-2, B-HAVVA-1216-ULUSAL-2, B-HAVVA-1216-ULUSAL-2, B-HAVVA-1216-ULUSAL-2, B-HAVVA-1216-ULUSAL-2, B-HAVVA-1217-HARITA-1856
- **Dosyalar:** data/d_sinirlar_*.js, data/kaynakli_halka_*.js
- **Token (tahmin):** ≈ 2 M (tahmin; geometri+kaynak)
- **Makine:** MAC/HAVVA (Chrome gerekmez, mesai dışı)
- **Bitti ölçütü:** hat başına kaynaklı gün + çift teyit; denetle 0; koşu sonrası görünür

## G6 — Boşluk/erişim borcu (kütüphane, CMH, Breasted…, B1-B17, G bölümü, C55-C64) (56 satır)
- **Satırlar:** B-HAVVA-1209-1, B1, B2, B3, B4, B5, B6, B7, B8, B9, B10, B11, B12, B13, B14, B15, B16, B17, B-BOSLUK-1123, B-BOSLUK-1123b, B-ROMA-1217-1, B-ROMA-1217-2, B-ROMA-1217-3, B-ROMA-1217-4, C40, C41, C43, C44, C45, C49, C47, C50, C52, C53, C54, C62, C65, C48, C55, C56, C57, C58, C59, C60, C61, C62, C63, C64, C-ROMA-1210-1, C-ROMA-1210-2, C-ROMA-1210-4, C-ROMA-1210-5, D-R5B-1210-2, D-ONEM-BIZANS-1214-2, D-ONEM-BIZANS-1214-3, D-ONEM-BIZANS-1214-4
- **Dosyalar:** kaynak okuma; veri: data/yerlesimler*.js, data/kronoloji_*.js
- **Token (tahmin):** ≈ 1 M (tahmin) — çoğu EMRE erişimine bağlı
- **Makine:** MAC (Chrome) + Emre kütüphane/EKUAL erişimi
- **Bitti ölçütü:** erişim açılınca ikinci tur; yoksa "okunmadı" kalır

## G7 — Künyesiz/devletsiz taraf kimliği + himaye/aşiret/kabile künyesi (24 satır)
- **Satırlar:** C-UMIT-1204-2, C-UMIT-1204-3, C-UMIT-1204-4, C-UMIT-1204-5, B-DEVLETSIZ-1217-C1, B-DEVLETSIZ-1217-C2, B-DEVLETSIZ-1218-C1, B-DEVLETSIZ-1218-C2, B-DEVLETSIZ-1217-D1, D-ALTIGUN-1215-1, C-HIMAYE-1217-1, C-HIMAYE-1217-2, B-HIMAYE-1217-1, B-HIMAYE-1217-2, B-HIMAYE-1217-3, B-HIMAYE-1217-4, C-HIMAYE-1217-3, B-UMIT-1218-1, B-UMIT-1218-2, B-UMIT-1218-3, B-UMIT-1218-4, B-UMIT-1218-5, B-UMIT-1218-6, C-UMIT-1219-kart683
- **Dosyalar:** data/devletler.js (G4 ile AYNI dosya → G4 bitince), arac/renkler.py BOYALAR=motor tuzu (koşu penceresi)
- **Token (tahmin):** ≈ 0,6 M (tahmin)
- **Makine:** MAC
- **Bitti ölçütü:** künye yazıldı + BOYALAR kararı; denetle 0

## G8 — Yazılım/araç/koşu/ölçüm işleri (push kapısı log, bayat eşiği, dolgu, motor) (60 satır)
- **Satırlar:** B-POSTIT-196, B-POSTIT-197, C-KASA-1125, C-KASA-1123, C-HAVVA-1125a, C-HAVVA-1127, C-MAC-1204b, C-MAC-1204c, C-MAC-1204d, C-MAC-1204e, C-HAVVA-1204a, C-HAVVA-1204c, C-HAVVA-1204e, C-HAVVA-1205b, C-HAVVA-1205c, C-HAVVA-1205d, C-HAVVA-1205e, C-HAVVA-1205f, C-MAC-1207a, C-MAC-1208b, C-MAC-1206a, C-MAC-1206b, D-TM3, E-HAVVA-1218-237, E3, E4, E5, E-HAVVA-1125a, E-HAVVA-1125b, E-HAVVA-1127b, E-HAVVA-236, E-HAVVA-1127c, C-KASA-1204-2, C-KASA-1204-3, C-KASA-1204-5, D-KASA-1204-1, E-KASA-1204-2, D-KASA-1211-1, E-KASA-1211-1, C-KASA-1211-1, C-KASA-1211-2, C-HAVVA-1211-3, C-HAVVA-1212-1, D-DOLGU-KENAR-2, D-DOLGU-KENAR-3, C-KASA-1214-1, C-KASA-1214-3, C-KASA-1214-4, S-GIRIS-1215-1, S-GIRIS-1216-1, B-LAB-1217-2, B-LAB-1217-3, B-HAVVA-1217-HIZLIYOL, B-HAVVA-1217-CEVIRI, B-POSTIT-1216-2, B-POSTIT-1216-3, D-KASA-LORIKAPAN-1218, D-KASA-KUNDUZ-1218, D-KASA-EMDEN-1218, B-POSTIT-278-1218
- **Dosyalar:** arac/*, js/app.js; motor dondurma dosyaları KOŞU SIRASINDA DOKUNULMAZ
- **Token (tahmin):** ≈ 0,8 M (tahmin)
- **Makine:** KASA/MAC (koşu yokken)
- **Bitti ölçütü:** her satır: kod değişti+denetle 0 ya da ölçüm yazıldı

## G9 — Dağınık (74 satır): B-ANKARA-1354, B-194-ZINCIR, B-194-ZAYIF, B-194-B27, B-TDV-UA-1126, B-K5-UA, C4, C7, C8, C9, C10, C11, C12, C13, C14, C15, C16, C17, C18, C20, C32, C35, C37, C38, C39, C25b, C30, C-ENGEL-1126, C-DEVIR-1204-3, D1, D2, D3, D-DEVIR-1204-1, D-DEVIR-1204-4, Breasted, *Ancient Records of Egypt* (1906-07), UCLA Encyclopedia of Egyptology, ORACC, CDLI, Chicago OI/ISAC PDF katalog, Hethitologie Portal, Shaw (2000), Frayne RIME, Grayson ABC, Bryce 2005, Hornung-Krauss-Warburton 2006, TR: DergiPark hakemli makaleler, YÖK tezleri, C-KOSU-1210-3, C-BOLGE-1211-2, D-POSTIT187-1, DEVAM-OSMANLI-TDV-1214-3, C-SV-1214-2, B-HAVVA-1216-K5, B-EMRELIC-1216-2, D-TEYIT-T2-KALAN-1216, B-HAVVA-1216-K62-1, B-HAVVA-1216-T2-KAPALI-1, B-HAVVA-1216-OTURUMLU-1, B-HAVVA-1216-UCRETLI-1, B-HAVVA-1216-MACTEYIT-1, B-EMRELIC-1216-3, B-EMRELIC-1216-4, B-EMRELIC-1216-5, B-EMRELIC-1217-4, B-EMRELIC-1217-4, B-EMRELIC-1216-3, B-EMRELIC-1216-4, B-EMRELIC-1216-5, B-HAVVA-1217-ISKENDERIYE, B-EMRELIC-1217-6, B-EMRELIC-1217-1, B-EMRELIC-1217-3, B-EMRELIC-1217-12, B-EMRELIC-1217-9, B-EMRELIC-1217-11, B-MAC-1216-TOPLU-1, B-MAC-1216-TOPLU-3, B-EMRELIC-1217-7, B-EMRELIC-1217-10
