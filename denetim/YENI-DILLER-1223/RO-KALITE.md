# RO KALİTE — 24 Aralık 2026

## Yıl bayrakları (24) ve yüksek bayraklar (62)
Hepsi kaynakla karşılaştırıldı: **gerçek hata yok**, hepsi tarayıcı yanlış alarmı.
- 18 devlet `yil_kaybi`: ISO tarih gg.aa.yyyy yazılmış (Romence biçim), yıl metinde var.
- 6 olay yıl bayrağı: "1239–1240" aralığı, "c. 1650-1620", binlik ayraç (10.600 / 8700–8350 cal BP).
- 32 olay başlığı `cevrilmemis`: Gezginler rotaları (Legazpi, Mungo Park…), kaynak zaten Latin harfli yabancı özel ad.
- 5 arayüz + 6 devlet `cevrilmemis`: CSS seçici, Maya takvimi, TDV başlığı, özel adlar.

## Opus %5 örneklem (tohum 2312, 767 kayıt = 225 bayraklı + 542 rastgele bayraksız)
- İncelenen 767 · hatalı 20 (%2,6): **ciddi 1**, hafif 19. 2 Opus ajan, ≈ 308 bin token.
- Ciddi: `OLAYLAR_OK104:1443-01-01:0#d` — "İzladi yenilgisi" Romence'de "Niș" (yanlış yer) → "Izladi (Zlatița)" **düzeltildi** (`ceviri_ro_olay_05.js`).
- Hafif (düzeltilmedi): 1 düşen sözcük ("ölçülü"), 1 sayı uyumu ("N ek devlet daha": tekil/çoğul), 1 kısaltma (RFPI→RPFI), 1 cinsiyet uyumu, ~13 Türkçe yazımlı yer/kişi adı kalıntısı (Böğürdelen, Çaçak, Tatarpazarcığı, Pasarofça, Yanıkkale, 'Râşid', 'İzmit' …; çoğu olay detayında).
- **Kaçırma oranı** (tarayıcının görmediği hata): bayraksız 542 kayıtta 17 hata = **%3,1** (hepsi hafif + 1 ciddi → ciddi kaçırma ≈ %0,18, güven aralığı geniş, n=1). Tarayıcının bayraklıları (225) içinde yalnız 3 gerçek hata (hepsi hafif) → hassasiyeti düşük.
- Sonuç: ciddi anlam hatası oranı çok düşük; Türkçe adların Romence yazımı en sık hafif hata sınıfı. Tam düzeltme için `turkce_kalinti` taraması geliştirilebilir (modelsiz: ğ ı ş ç ö ü İ + âîû içeren, kaynakta aynı geçmeyen sözcükler).
