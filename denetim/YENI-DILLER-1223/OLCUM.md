# OLCUM — YENİ DİLLER 23 ARALIK

## Romence (ro) — TAMAMLANDI 23-24.12.2026
- Kayıt: arayüz 2276 · devlet 2319 · olay 5415 (b+d) = **15 425 dizge**; `ceviri.py durum`: eksik 0 · bayat 0 · yetim 0.
- Yöntem: Sonnet alt ajanlar (en çok 3 eşzamanlı), parça 300 kayıt, 15 ajan çağrısı + 3 pilot; ajan token toplamı ≈ **3,9 milyon** (ajan başı 110–340 bin; devlet/arayüz parçaları ucuz, olay parçaları pahalı: ~150–170 bin token / 300 olay).
- Haftalık kullanım: %89 → %94 (≈ 3 saatte, **+%5**); aynı havuzu öteki 4 dil oturumu da harcadı, bu yüzden ro'nun payı bunun altında/üstünde olabilir (**ölçülemedi: kesin ayrım yok**). Sıfırlanma 23.12 21:00 UTC'de oldu (%0).
- `ceviri_dogruluk.py tara --dil ro`: bayraklı 225/15 425 = **%1,46** (yüksek 62 · orta 46 · düşük 137). Dağılım: çevrilmemiş 153 (çoğu özel ad/Latince ad, devlet adı), sayı kaybı 54 (çoğu ISO tarih → gg.aa.yyyy biçim farkı), yıl kaybı 19, yabancı betik 11, Türkçe kalıntı 3, yıl değişimi 3, yıl eklenmiş 2.
- **Yapılmadı:** Opus %5 örneklem denetimi (token gerekir); yüksek bayrakların elle incelemesi (`denetim/CEVIRI-DOGRULUK-1223/ro.tsv`) ve yıl kaybı/yıl değişimi/yıl eklenmiş satırlarının (24) düzeltmesi.
- Dosyalar: `data/ceviri_ro_arayuz.js`, `ceviri_ro_devlet.js`, `ceviri_ro_olay_01..07.js`; `ro` `YAYINDA_DEGIL` kümesinde (seçicide görünmez, tavan aşmaz). Yayın: Emre onayı + KASA kapısı + `YAYINDA_DEGIL`'den çıkarma + `index.html` inLanguage.

## Dil başına tahmin (ro ölçümünden)
Her dil ≈ 4 milyon alt ajan tokeni, tahmini +%4–5 haftalık (Ultra, bu haftanın havuzu). Ölçüm tek dil, üç saat; öteki dilleri (özellikle he/uz/sr) yazı sistemine göre daha pahalı olabilir.
