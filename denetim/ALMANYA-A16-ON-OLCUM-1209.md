# Almanya A16 — 1526-12-17 → 1526-12-16 taşıması ÖN ÖLÇÜMÜ (kuru koşu, taşıma YAPILMADI)

Ölçüm: UMIT, 9 Aralık 2026, `almanya-A14-1209` tabanı (A11 + A12 üstü); `grep -c "1526-12-17" data/*.js`.
Karar: hakemli, MACAIR 9 ARALIK — 16 Aralık 1526 (Dt. Biographie ADB+NDB, Pálffy MTA 2008 s.45; karşıda TDV + Kovács 2019).
Gerçek taşıma 22:30'dan önce YAPILMAYACAK; koşu girdisi (yerlesimler*.js) olduğu için Emre'ye sorulacak.

## Elle yazılan, taşınacak (paket dışı)
| Dosya | Geçiş | Not |
|---|---|---|
| data/yerlesimler.js | 6 | s: sınırları (macaristan t / macaristan-habsburg f) |
| data/yerlesimler_ek.js | 8 | " |
| data/yerlesimler_ek29.js | 9 | " |
| data/yerlesimler_zincir64.js | 4 | " |
| data/yerlesimler_ek_macaristan.js | 4 | " |
| data/yerlesimler_a78_avrupa.js | 2 | " |
| data/yerlesimler_p77_avrupa.js | 2 | " |
| data/yerlesimler_ek5.js | 1 | " |
| **yerlesimler\* toplamı** | **36 satır / 55 geçiş** | satır başına birden çok geçiş var; `kaynak:` metinleri 'TDV suleyman-i 17 Aralık 1526' der (kaynak metni de güncellenmeli) |
| data/devletler.js | 5 | künye f, m-025073, m-025074, m-025069 b'si, yeni ic_not |
| data/olaylar_ek.js | 1 | m-010824 |
| data/kronoloji_macaristan.js | 1 | m-010825 (ic_not_ham_gun zaten '16-17') |
| data/olay_taraf.js | 1 | anahtar "1526-12-17|…" |
| data/kaynakca.js | 1 | metin geçişi, incelenecek |
| data/sehir_tarihce_balkanlar_f2a.js | 1 | metin geçişi, incelenecek |

## Çeviri anahtarları (29 dosya, 1'er satır)
`"OLAYLAR_EK:1526-12-17:0"` → `…:1526-12-16:0` (ceviri_<dil>_olay_*.js). Değer içindeki `b3910a2f` Türkçe kaynak metin özeti olmalı: `b`/`d` metni değişmezse özet aynı kalır, yalnız anahtar yeniden adlandırılır. Çeviri tavanına etkisi: ölçülmedi (arac/_tavan200_olc.py, ceviri.py, ceviri_yenile.py okunmadı); anahtar adı kayarsa 29 dilde eşleşmeyen çeviri ve yeni anahtar için 'çevrilmemiş' sayımı doğabilir. Önce `py arac/ceviri_yenile.py` kuru mod / tavan ölçümü KASA'da çalıştırılmalı.

## Üretilmiş (elle dokunulmaz, taşımadan sonra yeniden üretilir)
data/paket_{01,05,07,13,14,18,24,33}.js (14 geçiş), data/devlet_harita_ust.js (1), data/ufuk_bantlari_ust.js (1) → `paketle yenile` + koşu.

## Taşıma betiği tasarımı
1. Önce/sonra ölç: tüm `data/*.js` `1526-12-17` sayımı; sonda yalnız beklenen yerler (kaynak metinlerindeki 'TDV 17 Aralık' ve karşıt-kaynak alıntıları) kalmalı.
2. Yalnız tam `1526-12-17` dizgisi (tarih biçimi) değişir; `kaynak:` metnindeki 'TDV … 17 Aralık 1526' cümleleri elle yeniden yazılır: 'TDV 17 Aralık; hakemli karar 16 Aralık (ic_not)'.
3. Değişmez 2 (±30 gün): taşınan her kırılmanın yanında madde 1526-12-16 olarak kalır (m-025073 + m-010825/m-010824 aynı gün).
4. denetle 0/ölçülemedi ayrımı; renk_olc/odak_olc veri değişti: koşu sonrası.
5. Motor tuzuna dokunmaz (renkler/uret_petek/girdi/motor_onbellek) ama yerlesimler*.js değişir → tam koşu gerekir ('YAYIN BAYAT' eşiği geçerli).

## Açık soru
Wien Geschichte Wiki 16 (seçim), 17 (diyet bitişi/ilan) — iki aşama ayrı madde mi? (devletler.js macaristan-habsburg ic_not'unda yazılı.)
