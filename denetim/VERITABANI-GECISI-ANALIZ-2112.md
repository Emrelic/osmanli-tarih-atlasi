# Veritabanı / sunum katmanı analizi — 21 Aralık 2026

Kaynak: C:\atlas'ta Emre ile yapılan tek bir oturum (branch `lab-1004`). Aşağıdaki metin o
oturumdaki soru-cevapların kaydıdır. **Karar verilmedi.** Emre, bu kaydın MacAir 21 Aralık
genel koordinatör oturumunda (Antigravity ve Neon sistemleriyle birlikte) değerlendirilip
karar verilmesini istiyor.

## Ölçülenler ve ölçülmeyenler (okurken bunu ayır)

**Ölçüldü** (bu makinede, `C:\atlas`, bu oturumda):
- `data/` klasörü 519 MB; `data/*.js` 724 dosya; `index.html`'de 207 `<script>` satırı.
- En büyük dosyalar: `devletler_harita.js` 172,6 MB · `devlet_parcalar.js` 61,9 MB ·
  `donemler.js` 57,4 MB · `ufuk_bant_parcalar.js` 45,0 MB · `ufuk_bant_parcalar_2.js` 45,0 MB ·
  `ufuk_bant_parcalar_3.js` 15,1 MB · `ufuk_bantlari_ust.js` 12,6 MB · `donem_parcalar.js` 12,6 MB ·
  `altlik.js` 11,5 MB · `paket_05.js` 5,4 MB · `devletler.js` 5,2 MB.
- Site paketleri `paket_01.js` … `paket_10.js` olarak parçalı.

**Ölçülmedi / okunmadı** (varsayımdır, doğrulanmalı):
- Tarayıcıda gerçek açılış süresi (Network/Performance verisi yok).
- 207 `<script>` satırının hangi dosyalara karşılık geldiği; açılışta hangilerinin gerçekten
  indiği.
- `js/app.js`'in veriye nasıl eriştiği (okunmadı).
- GitHub Pages'in gzip/brotli sıkıştırması uygulayıp uygulamadığı.
- `uret_petek.py` motorunun artımlı üretime uygun olup olmadığı (kod okunmadı).

## Soru 1 — Veritabanı sistemi nedir?

Cevap: **Veritabanı yok.** CLAUDE.md'ye göre proje "sunucu, veritabanı, derleme yok" diye
tasarlanmış statik bir site; tarayıcı `data/` altındaki düz JS'i okuyor (MapLibre GL JS 4.7.1).
- Elle yazılan kaynak: `yerlesimler*.js`, `olaylar*.js`, `kronoloji_sinir*.js`, `devletler.js`,
  `padisahlar.js`, `kisiler.js`, `savaslar.js`, `sehirler.js` (`window.<TUR>_<KISALTMA>`).
- Üretilmiş: `donemler.js`, `devletler_harita.js`, `bolgeler.js`, `*_parca*.js` — `arac/uret_petek.py`
  (Voronoi "petek" motoru, 7-8 saat, yalnız HAVVA). Elle düzenlenmez.
- Doğruluk: `py arac/denetle.py` değişmezleri (çıkış 0/1/2). Yayın: `main`e push = GitHub Pages.
- Veritabanı dışı yapılar: post-it notları GitHub Issues'ta (`harita-notu`), dosya kilitleri
  makinede yerel.

## Soru 2 — Neden JS seçtik, veritabanı daha iyi olur muydu? Yavaş açılış bundan mı?

Cevap (özet): Yavaş açılışın büyük kısmı veriyi düz JS olarak tutmaktan değil, **üretilmiş
verinin boyutundan ve yükleniş şeklinden** geliyor olabilir (boyutlar ölçüldü, süre ölçülmedi).
Tarayıcı bir JS dosyasını indirir, ayrıştırır, çalıştırır; bölünmemiş 172 MB'lık dosyadan yalnız
gerekeni çekemez. Statik-site dostu üç yol:
1. SQLite dosyası + sql.js / HTTP range istekleri (`sql.js-httpvfs`).
2. Dönem/bölge başına parça (vektör tile mantığı, PMTiles); MapLibre yerel destekler.
3. JSON yerine ikili biçim (FlatGeobuf, protobuf).

Elle yazılan kaynak veri küçük ve JS kalabilir; sorun üretilmiş harita verisinin sunuluşunda.

## Soru 3 — Geçişin maliyeti/zorluğu

| Seçenek | Ne değişir | Zorluk | Risk |
|---|---|---|---|
| **A. Yalnız sunum katmanı** (dev dosyaları parçala, tembel yükle; gerekirse PMTiles/SQLite) | `uret_petek.py` çıktısı, `app.js`'in veri okuma kısmı | Orta | Düşük (kaynak veriye dokunmaz) |
| **B. Elle yazılan kaynağı veritabanına taşı** | Bütün düzenleme akışı, `denetle.py`, `girdi.py`, paketleme | Yüksek | Yüksek |
| **C. Sunucu veritabanı (Postgres vb.)** | Barındırma, API, güvenlik | Çok yüksek | GitHub Pages'in bedava yayını biter |

B'nin pahalı olma nedeni: 700+ `data/*.js`, `VERI-YAPISI.md` şeması, `denetle.py` değişmezleri ve
push kapısı bu dosyaları okuyor; ikili `.sqlite` dosyası satır satır diff/birleştirme
özelliğini kaybettirir, oysa worktree + push kapısı düzeni tam bu birleştirmeye dayanıyor.

A'nın önerilen adımları (her biri ayrı ölçülebilir):
1. Tarayıcıda açılışı ölçmek (hangi dosya kaç saniye, ayrıştırma ne kadar).
2. Açılışta gerekmeyenleri ertelemek (seçili güne ait olmayan parçaları sonra çekmek) — küçük
   iş, muhtemelen en büyük kazanç.
3. Üretimi parçalı biçime çevirmek (zaman ve bölgeye göre) — motor koduna dokunur, "motor
   dondurma" kuralı yüzünden 7-8 saatlik tam koşu ister; en pahalı adım.
4. İsteğe bağlı sıkıştırma (gzip/brotli) — GitHub Pages zaten uyguluyor olabilir; ölçülmeli.

Oturumun önerisi: A; önce adım 1 (ölçüm).

## Soru 4 — Baştan kurulsaydı nasıl bir sistem?

Bu bir tasarım görüşüdür, ölçüm değil.
1. **Kaynak / sunumu ayır:** `kaynak/` (insanın düzenlediği, küçük, git'te okunur metin) →
   derleme → üretim ara katmanı (SQLite/DuckDB) → dışa aktarma `site/` (parçalı, sıkıştırılmış,
   önbelleklenebilir).
2. **Düzenlenen kaynak: metin ama şemalı** — her varlık (devlet, yerleşim, olay, kişi, kaynak)
   için bir dosya (YAML/JSON/TOML); JSON Schema ya da Pydantic ile doğrulama; sabit,
   anlamsız kimlikler (`yer_00123`); **kaynak birinci sınıf varlık** (her iddia `kaynak_id`'ye
   bağlı; bugün serbest metin `kaynak:` alanı).
3. **Veritabanı derleme sırasında, çalışma anında değil:** kaynaktan SQLite/DuckDB'ye yükle;
   değişmezleri (sahipsiz yerleşim yok, ±30 gün kronoloji maddesi vb.) SQL sorgusu olarak yaz;
   coğrafya için SpatiaLite/PostGIS (geliştirme makinesinde). Bu veritabanı git'e girmez.
4. **Tarayıcıya giden veri baştan parçalı:** vektör tile / PMTiles ya da zamana göre dilimli
   parçalar; "anahtar kare + fark" yaklaşımı; açılışta yalnız seçili güne ait parça iner,
   sonrakiler önden yüklenir; hepsi statik dosya (GitHub/Cloudflare Pages), sunucu yok.
5. **Çalışma düzeni:** küçük dosyalarla daha az çatışma, daha az kilit ihtiyacı; CI
   (GitHub Actions) değişmezleri çalıştırıp parçaları üretir ve yayınlar; pahalı üretim
   (Voronoi) **artımlı** (yalnız değişen bölge yeniden hesaplanır).
6. **Neden sunucu veritabanı yok:** veri okuma ağırlıklı, nadiren değişiyor, kullanıcı yazmıyor;
   Postgres + API barındırma, güvenlik ve bakım yükü ekler, karşılığında kazanç yok.

Bugünkü projeyle fark: yön kaba hatlarıyla doğru (statik site, elle yazılan kaynak, üretilmiş
çıktı, değişmez denetimi). Eksikler: (a) şema doğrulaması, (b) çıktının parçalı olması,
(c) artımlı üretim. Önerilen geçiş sırası: önce parçalı sunum → sonra değişmezleri SQL'e taşıma →
en son şema doğrulaması; kaynak biçimini değiştirmek en riskli adım, en sona.

## MacAir 21 Aralık genel koordinatörden istenen

Emre'nin isteği: Bu kaydı değerlendirmek; **Antigravity ve Neon sistemleriyle birlikte** bir
analiz yapıp **karar vermek**. (Antigravity ve Neon'un ne olduğu bu oturumda bilinmiyor; Emre
ya da koordinatör tanımlamalı. Bu belge onları kapsamıyor.)

Karar için cevaplanması gereken sorular:
1. Açılış yavaşlığı gerçekten veri boyutundan mı? (Adım 1 ölçümü yapıldı mı? Henüz yapılmadı.)
2. Seçenek A tek başına yetiyor mu, yoksa B gerekli mi?
3. Antigravity/Neon, A/B/C'den birini ya da kaynak/sunum ayrımını sağlıyor mu; maliyeti ne?
4. Motor dondurma ve push kapısı düzeni bu geçişle uyumlu mu?

Dosya: `C:\atlas\denetim\VERITABANI-GECISI-ANALIZ-2112.md` — **commit edilmedi, `main`e itilmedi**
(şimdilik yalnız bu makinede, `lab-1004` çalışma kopyasında, izlenmeyen dosya olarak duruyor).
