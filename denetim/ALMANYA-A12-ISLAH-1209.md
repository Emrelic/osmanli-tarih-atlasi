# ALMANYA A12 ıslah (1209) — LAB-A12-1209 §② ve §④ düzeltmeleri

Dal: almanya-A12-islah, almanya-A12-1209 üstüne. Paket dosyalarına dokunulmadı (KASA'da yenilenir).

## 1) Künye
- `hanse-birligi` (data/devletler.js): `t` "1669-01-01" → "1669-05-01"; `ic_not` sonuna tek cümle eklendi.
- Çatışma notu: künyenin `kronoloji` bölümünde `m-025820` (t:"1669-01-01", tur:"son", son Hansetag, kaynağı Wikipedia) künyeyi bitiren madde olarak duruyor. Yeni bitiş 1669-05-01 ile m-012716 (1669-05-01) arasında uyum var, ama m-025820 künye bitişinin 4 ay öncesinde. DEĞİŞTİRİLMEDİ; karar gerekir (m-025820 günü ya da kaynağı gözden geçirilmeli).

## 2) m-009339 (Rostock Üniversitesi, 1419) — data/kronoloji_almanya.js
- devlet: "hanse-birligi" → "mecklenburg-dukaligi" (künye 1348 → 1815, 1419 ömür içinde; doğrulandı).

## 3) `taraflar` içinde `avusturya` (19 madde; `etiket` ve `harita` alanlarına dokunulmadı)
Değişim: avusturya → habsburg (yineleme olan 5 maddede yalnız silindi).

| kimlik | dosya | eski → yeni |
|---|---|---|
| m-013039 | kronoloji_sinir_avrupa_orta.js | ["fransa","avusturya"] → ["fransa","habsburg"] |
| m-013223 | kronoloji_sinir_benelux.js | ["ispanya","avusturya","avusturya-hollandasi"] → ["ispanya","habsburg","avusturya-hollandasi"] |
| m-013858 | kronoloji_sinir_lehistan_ukrayna_1028.js | avusturya ilk sırada → habsburg |
| m-014271 | kronoloji_sinir_lehistan_ukrayna_1028.js | avusturya → habsburg |
| m-017077 | kronoloji_sinir_lehistan_ukrayna_1028.js | avusturya → habsburg |
| m-016972, m-016976, m-017070, m-017076 | kronoloji_sinir_polonya_1915.js | avusturya → habsburg |
| m-016973, m-016993, m-017011 | kronoloji_sinir_polonya_1915.js | avusturya → habsburg |
| m-017081, m-017090 | kronoloji_sinir_polonya_1915.js | ["avusturya","almanya"] → ["habsburg","almanya"] |
| m-007684, m-008755, m-010345, m-010766 | olaylar_avmac_a_1029.js | ["almanya","avusturya","habsburg"] → ["almanya","habsburg"] (yalnız silindi) |
| m-008608 | olaylar_avmac_a_1029.js | ["tirol-kontlugu","avusturya","habsburg"] → ["tirol-kontlugu","habsburg"] (yalnız silindi) |

## Doğrulama (node ile yükleme)
- Yedi dosya yüklendi, sözdizimi temiz; dizi uzunlukları: DEVLETLER 2315, AVRUPA_ORTA 85, BENELUX 96, LEHISTAN_UKRAYNA_1028 83, POLONYA_1915 15, AVMAC_A_1029 19, ALMANYA 136 (değişiklik yalnız satır içi; madde sayısı sabit).
- 19 hedef maddenin tamamı bulundu; `taraflar` içinde devletler.js'te olmayan kimlik: 0; yinelenen: 0.
- denetle / paketle / koşu koşturulmadı (eczane mesaisi).
