# guven-paketi-1209 @8e96359c1 — tarayıcı doğrulaması (LAB, 9 Aralık 2026)

- **Yöntem:** commit yerel sunucuda açıldı. CDN'ler gerçek ağdan indi. Tarayıcı headless Chrome,
  her profilde temiz depolamayla.
- **Komut:** `node arac/guven_dogrula.mjs <kök-URL> <çıktı>`. Ham sonuç `guven_dogrula.json`,
  ekran görüntüleri bu klasörde.

| # | Kontrol | Sonuç |
|---|---|---|
| 1a | İlk açılışta tanıtım turu açılmıyor | **GEÇTİ** (masaüstü + 390×844) |
| 1b | Beta şeridi ince | **GEÇTİ, yan etkiyle:** şerit üst araç çubuğunun ÜSTÜNE biniyor. Masaüstünde yakınlaştırma, Butonlar, tarih başlığı, Türkçe ve Giriş; telefonda Butonlar, Kronoloji, Türkçe ve yıl "Tamam"a basılana kadar görünmüyor (`guven-masaustu-acilis.png`, `guven-telefon-acilis.png`). Öneri: şerit üst çubuğu itsin (akışta yer alsın) ya da çubuğun altına konsun |
| 1c | Harita engellenmiyor | **KALDI (masaüstü):** ~30 sn sonra harita ortasında "Haritayı tam ekran gezmek ister misiniz? — Evet, tam ekran / Hayır" penceresi açılıyor. Telefonda yok; harita ortası serbest |
| 2 | SRI'li CDN | **GEÇTİ.** `maplibre-gl.css`, `maplibre-gl.js` ve `polygon-clipping` unpkg/jsdelivr'den 200 ile indi; `integrity` doğrulandı; `maplibregl` ve `polygonClipping` tanımlı. Not: CSP `<meta>` yok (yol haritası 1. madde "temel CSP" diyordu) |
| 3 | Derin bağlantıda zoomEsigi | **KALDI:** `?madde=OLAYLAR:1453-05-29:0`, `?gun=1453-05-29` ve `?gun=0306-07-25` açılışlarının üçünde de `console.error [derin bağlantı] TypeError: window.zoomEsigi is not a function`. Hata biçim değiştirdi (ReferenceError → TypeError); düzelmedi. `window.zoomEsigi` derin bağlantı çalıştığında henüz atanmamış |
| 4 | Açılışta konsol hatası | **GEÇTİ:** masaüstünde 0, telefonda 0 (parametresiz açılış) |
| 5 | Geliştirici jetonu | **GEÇTİ:** eski sürümden kalan `localStorage.atlas_gh_token` (sahte değer) açılışta `sessionStorage`a taşındı, `localStorage`dan silindi. Yan not: GitHub 401 dönünce sahte jeton `sessionStorage`da kalıyor; doğrulama başarısızsa silinmesi önerilir. Notların yüklenmesi gerçek jeton gerektirdiği için ÖLÇÜLMEDİ (gerçek jeton test tarayıcısına konmadı) |
| 6 | yontem.html | **GEÇTİ:** "Yöntem ve kaynaklar — KRONOATLAS" açılıyor, 2.526 karakter; 2 bağlantı (`./`, GitHub issues) 200 |

**Ölçülemeyen:**
- `site_duman.mjs --profil telefon` koşturulmadı. Bu betik aynı ölçümleri yapıyor.
- Gerçek telefon ve gerçek jetonla not yükleme denenmedi.
