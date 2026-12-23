# Çeviri doğruluk denetimi — UMIT (sq · bs · ku · es · fr)

Yöntem: model tabanlı (Sonnet), Türkçe kaynak ↔ çeviri; yalnız hata satırı yazıldı, düzeltme yapılmadı.
Girdi: Mac aracı `ceviri-dogruluk-mac-1223` (`ornek --dil XX --n 0`; boş `tr` 0, yetim kayıtlar ayrı).
sq/bs/ku: ilk tur 30 paket (eşiksiz, düşük şiddet dahil) + ikinci tur 107 paket (MACAIR 23: ciddiyet ≥3); ilk 5 paket (sq_01, sq_02, bs_01, bs_02, ku_01) `#OKUNDU` işaretsiz olduğundan yeniden denetlendi (5/5 #OKUNDU=480).
es/fr: tek tur, ciddiyet ≥3, her paket #OKUNDU = paket satırı (es 46/46, fr 46/46); eksik okuyan paketler devam ettirilip tamamlandı.
Kurmancî (ku): model güveni düşük; `guven` hiçbir satırda yüksek değil.
Sınır: kanarya testinde 6/7 (uzun olay metinlerinde atlanmış cümle kaçabilir). Güven sütunu modelin kendi beyanıdır, ikinci kaynakla doğrulanmadı.

| dil | kayıt | hata satırı | şiddet | tür |
|---|---|---|---|---|
| sq | 15517 | 16 | {'dusuk': 4, 'orta': 11, 'yuksek': 1} | {'terim': 8, 'cevrilmemis': 3, 'diger': 2, 'ad': 2, 'sayi_yil': 1} |
| bs | 15517 | 28 | {'dusuk': 10, 'orta': 18} | {'diger': 4, 'bozuk': 1, 'terim': 11, 'ad': 10, 'sayi_yil': 2} |
| ku | 15517 | 29 | {'dusuk': 10, 'orta': 19} | {'terim': 26, 'olumsuzluk': 1, 'sayi_yil': 1, 'cevrilmemis': 1} |
| es | 15778 | 4 | {'orta': 3, 'yuksek': 1} | {'terim': 3, 'sayi_yil': 1} |
| fr | 15799 | 5 | {'orta': 5} | {'atlanan': 1, 'terim': 2, 'eklenen': 1, 'diger': 1} |

Bilinen örüntüler: ku 'Jülyen'→'Julî' (Temmuz); sq/bs/es/fr 'yeğen'/'amcası kızı' akrabalık kayması (bratić, tía paterna, tante paternelle);
bs 'Konya'→'Konjski' (at sıfatı); fr 'Çobanoğulları' ↔ 'Çobânîler' karışıklığı; es/fr olay_d: Türkçede olmayan ek parantez.
Not: Türkçe kaynaktaki olası hatalar (ör. 'amcası kızı' için çevirinin 'teyze/hala' demesi) ayrıca kaynak denetimine aittir; bu dosya çeviri↔tr uyumunu ölçer.
