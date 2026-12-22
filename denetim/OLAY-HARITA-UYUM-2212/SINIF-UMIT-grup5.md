# Grup 5 (Lehistan/Litvanya/Polonya) — 21 UYUMSUZ satırın sınıflaması (UMIT [e8ceca], 23.12.2026)

Girdi: origin/olay-harita-emrelic-2212 `grup5.tsv` (koşu öncesi harita). Yöntem: maddenin başlığı ve kaynak alanı `data/kronoloji_sinir_avrupa_orta.js` vb.den okundu; ilgili yerleşimin `s:` zinciri `data/yerlesimler*.js`ten salt okur bakıldı. Veriye yazılmadı. Kaynak açılıp okunmadı: sınıflar zincir + madde türü okumasıdır, kesin hüküm değildir.

Sınıflar: **ARAÇ** (araç yanılgısı: olay toprak değiştirmiyor ya da yer çözümü imza/onay yeri) · **GERÇEK** (veri hatası: zincir yok/yanlış) · **KAYNAK** (kaynak/ek kontrol gerekir: gün yer tutucu, nokta eksik, ölçülemedi) · **KOŞU** (zincir doğru, harita eski koşudan).

| # | madde | gün | sınıf | gerekçe |
|---|---|---|---|---|
| 1 | m-008408 Namysłów barışı | 1348-01-01 | ARAÇ | Hukukî tanıma; Silezya'dan vazgeçiş Şubat 1339'da (madde kaynağı). Değişim 1348'de beklenmez. |
| 2 | m-009035 Salynas, Samogitya Tarikat'a | 1398-10-12 | KAYNAK | Samogitya'da yerleşim noktası ve 1398-1411 zinciri var mı: ÖLÇÜLMEDİ. |
| 3 | m-009156 Raciąż, Samogitya Tarikat'ta kaldı | 1404-05-23 | ARAÇ | Durum korunuyor, değişim yok. |
| 4 | m-009203 Ugra barışı | 1408-01-01 | ARAÇ | Sınır belirleme; toprak el değiştirmesi yok. Gün yer tutucu (yalnız yıl). |
| 5 | m-009524 Brześć Kujawski barışı | 1435-12-31 | ARAÇ | Barış, toprak yok. |
| 6 | m-010061 Olmütz antlaşmaları | 1479-01-01 | KAYNAK | Olomouc zinciri `bohemya` 1281-1526 sürekli; madde (ADB Priebatsch) Moravya'yı Matthias'a veriyor. Zincir mi madde mi yanlış, kaynakla bakılmalı. Gün yer tutucu (kaynakta 30 Eylül 1478, onay Temmuz 1479). |
| 7 | m-010249 Litvanya-Moskova barışı, Vyazma | 1494-01-01 | KAYNAK | Vyazma adıyla yerleşim bulunamadı (yazım farkı olabilir); gün yer tutucu. |
| 8 | m-010471 Litvanya-Moskova barışı | 1508-10-08 | ARAÇ | 1503 kazançlarını tanıyor, yeni değişim yok. |
| 9 | m-010548 Moskova Smolensk'i aldı | 1514-01-01 | KAYNAK | Smolensk zinciri `litvanya` > `moskova` 1514-08'de zaten dönüyor; madde günü yer tutucu, gün kaynakla yazılmalı. |
| 10 | m-010755 Moskova ateşkesi, Smolensk Moskova'da | 1522-09-14 | ARAÇ | Durum korunuyor; zincir 1514-08'de. |
| 11 | m-010992 Gomel Litvanya'ya döndü | 1537-01-01 | KAYNAK | Gomel adıyla yerleşim bulunamadı; gün yer tutucu. |
| 12 | m-011403 Rus ordusu Polotsk'u aldı | 1563-01-01 | GERÇEK | Polotsk (yerlesimler_ek7.js:165) `s:` zinciri boş (`d:[]`). Gün de yer tutucu. |
| 13 | m-011660 Polotsk geri alındı | 1579-01-01 | GERÇEK | Aynı: Polotsk zinciri yok. |
| 14 | m-012872 Ebedî Barış, Kiev | 1686-05-16 | ARAÇ | Yer çözümü imza yeri Moskova; Kiev zinciri ayrıca ölçülmedi. |
| 15 | m-013873 Sejm birinci paylaşmayı onayladı | 1773-09-30 | ARAÇ | Onay olayı, yer Varşova (meclis yeri); değişim 1772-08-05 sözleşmesinde. |
| 16 | m-014818 Prusya-Rusya sınır antlaşması | 1817-11-11 | ARAÇ | Yer Varşova (imza yeri); Poznan-Kongre hattı 1815'te. |
| 17 | m-017586 Doğu Prusya plebisit sonrası köyler | 1920-08-31 | ARAÇ | Köy ölçeğinde düzeltme, petek çözünürlüğünün altı. |
| 18 | m-017639 Riga antlaşması yürürlüğe girdi | 1921-04-30 | ARAÇ | Yer çözümü Minsk yanlış (Minsk Sovyet); sınır 1920 ateşkes hattı. |
| 19 | m-013851 Haliç Habsburg'a | 1772-01-01 | KAYNAK | Haliç yerleşimi (49.1177, 24.7245; yerlesimler_ms1_1281_yeni.js:145) zincirini bu araçla okuyamadım (biçim farklı): ÖLÇÜLEMEDİ. Gün yer tutucu. |
| 20 | m-006944 Kılıç Kardeşler Töton Tarikatı'na | 1237-01-01 | ARAÇ | Devlet birleşmesi, toprak değişmiyor; Riga 1255'e dek BOŞLUK beyanlı. Gün yer tutucu. |
| 21 | m-033179 Podlasie Polonya'ya katıldı | 1569-03-05 | KAYNAK | Drohiczyn/Bielsk Podlaski adıyla yerleşim bulunamadı; nokta eksik olabilir. |

## Sayı
ARAÇ 12 (1, 3, 4, 5, 8, 10, 14, 15, 16, 17, 18, 20) · GERÇEK 2 (12, 13) · KAYNAK 7 (2, 6, 7, 9, 11, 19, 21) · KOŞU 0. Toplam 21.

## Sınırlar
- Zincir yalnız `ad:` eşleşmesiyle arandı; Gomel, Vyazma, Drohiczyn, Bielsk Podlaski, Brześć adıyla bulunamadı, yazım farkı (ör. Vyazma/Viazma) yüzünden kaçmış olabilir.
- Kaynaklar açılıp okunmadı; "ARAÇ" hükmü madde türüne ve zincire dayanır.
- Gün yer tutucuları (YYYY-01-01) satır 1, 4, 6, 7, 9, 11, 12, 13, 19, 20 (10 satır): kaynak gününe çekilmesi veri işidir, yapılmadı.
