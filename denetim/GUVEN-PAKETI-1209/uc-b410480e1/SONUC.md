# guven-paketi-1209 @b410480e1 — yeniden doğrulama (LAB, 9 Aralık 2026)

- **Yöntem:** önceki doğrulamayla aynı (`node arac/guven_dogrula.mjs`). Yerel sunucu, gerçek CDN,
  headless Chrome.
- **Ölçüm değişikliği:** ilk açılış kontrolü bu kez hedefli (`#tanitim`, `#yapim-pencere`, üst
  çubuk düğmelerinin orta noktasında en üstteki öğe).
- **Sonuç dosyaları:** ham sonuç `guven_dogrula.json`, ekran görüntüleri bu klasörde.

| # | Kontrol | 8e96359c1 | **b410480e1** |
|---|---|---|---|
| 1a | Tur kapalı | geçti | **geçti** (masaüstü + telefon) |
| 1b | Beta şeridi ince, üst çubuğu örtmüyor | kaldı (örtüyordu) | **geçti:** `#yapim-pencere` akışta (`position: static`), masaüstünde 55 px, telefonda 34 px; telefonda `btn-menu` erişilebilir |
| 1c | Harita engellenmiyor | kaldı (masaüstü) | **kaldı (bilerek değişmedi, Emre kararı):** masaüstünde `#tamekran-soru` tam ekranı (900 px) kaplıyor. Açıkken üst çubuk düğmeleri de örtülü. Telefonda yok |
| 2 | SRI'li CDN | geçti | **geçti** (3 dosya 200, nesneler tanımlı). CSP yok |
| 3 | Derin bağlantıda zoomEsigi | kaldı | **geçti:** `?madde=OLAYLAR:1453-05-29:0`, `?gun=1453-05-29`, `?gun=0306-07-25` → hata 0 |
| 4 | Açılışta konsol hatası | 0 | **0** (masaüstü + telefon), başarısız istek 0 |
| 5 | Jeton | geçti | **geçti:** eski localStorage jetonu taşındı ve silindi. GitHub 401 dönünce sessionStorage'dan da silindi (`ss: null`) |
| 6 | yontem.html | geçti | **geçti** |

**Ölçüm notu:** ilk iki koşuda yerel `http.server` bağlantı reddi verdi (ERR_CONNECTION_REFUSED).
Bu, sunucunun yetişememesinden kaynaklandı, dalın hatası değildi. Sunucu HTTP/1.1 ile yeniden
başlatıldı, bekleme süresi uzatıldı; son koşuda başarısız istek 0.
