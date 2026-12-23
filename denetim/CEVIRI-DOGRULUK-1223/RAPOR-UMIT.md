# Çeviri doğruluk denetimi — UMIT (sq · bs · ku)

Yöntem: model tabanlı (Sonnet), Türkçe kaynak ↔ çeviri, yalnız hata satırı yazıldı; düzeltme yapılmadı.
Mac aracı `ceviri-dogruluk-mac-1223` (boş `tr` 0). İlk tur 30 paket (eşik yok, düşük şiddet dahil); ikinci tur 107 paket (MACAIR 23 emriyle ciddiyet ≥3).
Kurmancî (ku): model güveni düşük; `guven` hiçbir satırda yüksek değil.
İlk beş paket (sq_01, sq_02, bs_01, bs_02, ku_01) `#OKUNDU` işaretsizdir; ajanlar tam okuma bildirdi.
Sınır: uzun olay metinlerinde atlanmış cümle yakalanması kanarya testinde 6/7 (1 atlanan cümle kaçtı).

| dil | denetlenen kayıt (tahmin) | hata satırı | şiddet | tür |
|---|---|---|---|---|
| sq | ~15517 / 15517 | 16 | {'dusuk': 4, 'orta': 11, 'yuksek': 1} | {'terim': 8, 'cevrilmemis': 3, 'diger': 2, 'ad': 2, 'sayi_yil': 1} |
| bs | ~15517 / 15517 | 28 | {'dusuk': 10, 'orta': 18} | {'diger': 4, 'bozuk': 1, 'terim': 11, 'ad': 10, 'sayi_yil': 2} |
| ku | ~15517 / 15517 | 29 | {'dusuk': 10, 'orta': 19} | {'terim': 26, 'olumsuzluk': 1, 'sayi_yil': 1, 'cevrilmemis': 1} |

Not: 'denetlenen kayıt' önceki tur (boş olmayan `tr`) + ikinci tur paket satırı toplamıdır; yinelenenler elenmiştir, tam kapsam ayrıca ölçülmedi.
Bilinen örüntü: Kurmancî 'Jülyen' → 'Julî' (Temmuz); bs/sq 'yeğen' → 'kuzen'; bs 'Konya' → 'Konjski' (at).
