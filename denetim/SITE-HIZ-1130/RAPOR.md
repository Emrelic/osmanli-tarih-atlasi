# SITE-HIZ-1130 — sitenin daha az veriyle açılması (30.11.2026, MacBook Air)

Emre: "sitenin tarayıcıya yüklenmesi konusunda en az miktarda veri ile yüklenmenin ve hızlı sitenin
açılmasının çarelerini uygulayalım". Taban: `1c584c282` (= o anki `origin/main`).
Commit'ler: `7c58163` (iç notlar) · `2495920` (nehir dilimi) · bu rapor. **İtilmedi.**

## Kısa sonuç

- Bir ziyarette inen toplam veri **24,9 MB → 20,9 MB (−4 MB, %16)**; açılan JS 76,5 → 64,6 MB.
- **Haritanın hazır olma süresi neredeyse aynı kaldı** (gürültü sınırında). Telefon benzetiminde
  ana iş parçacığının dolu kaldığı süre ~1,4 sn, arka plandaki inişlerin bitişi ~2,6 sn kısaldı.
- Açılışı asıl uzatan şey (haritadan önce inen ~13,6 MB, 225 istek) duruyor; onu küçültmek mimari
  karar ister (aşağıda).

## Ölçüm yöntemi

Başsız Google Chrome (CDP), her koşu **boş profil** (soğuk önbellek), servis işçisi atlanmış,
`?dil=tr`. Yerel HTTP/2 + gzip sunucusu (Pages benzeri); maplibre/jsdelivr/ArcGIS gerçek ağdan,
aynı ağ kısıtı altında. "Hazır" = `atlas-hazir` damgası. Profiller: **hızlı** (kısıtsız,
1440×900) · **orta** (20 Mbit, 40 ms) · **telefon** (10 Mbit, 100 ms, işlemci 4× yavaş, 390×844).
3 koşunun ortancası; "toplam" = hazırdan 25 sn sonrasına kadar istenen her şey.

| Ortanca (sn) | hızlı önce → sonra | orta önce → sonra | telefon önce → sonra |
|---|---|---|---|
| İlk boyama (açılış perdesi) | 0,33 → 0,34 | 1,51 → 2,33 ¹ | 3,19 → 3,18 |
| DOMContentLoaded | 1,91 → 1,59 | 6,30 → 6,11 | 14,67 → 14,33 |
| **Harita hazır** | 2,61 → 2,53 | 7,42 → 7,21 ¹ | 15,34 → 15,12 |
| Uzun görev toplamı | 3,36 → 3,22 | 3,59 → 3,21 | 13,51 → 12,07 |
| Son yerel istek bitişi ² | 5,8 → 5,8 | 12,3 → 10,9 | 28,5 → 25,9 |

| Veri (MB, sıkıştırılmış; tipik koşu) | önce | sonra |
|---|---|---|
| İlk boyamadan önce (184 istek) | 11,90 | 11,47 |
| Harita hazır olmadan önce | 14,04 (açık 51,6) | 13,61 (açık 50,1) |
| **Toplam** | **24,93** (açık 76,5) | **20,91** (açık 64,6) |

¹ Orta profil 6'şar kez daha, sırayla önce/sonra ölçüldü: ilk boyama **1,52 = 1,52**, hazır 7,29 = 7,28.
Yukarıdaki 2,33 ve 0,2 sn'lik "kazanç" gürültüdür.
² Yalnız her profilin son koşusundan (tek ölçüm).

HAVVA ölçümünün (ilk boya 7,9 sn, kısmen sıcak önbellek, canlı site) ilk boyaması burada
**yinelenmedi**: açılış perdesi bütün profillerde veriden önce göründü. İstek/bayt tablosu uyumlu
(HAVVA 176 istek ≈11,4 MB; burada 184 istek 11,9 MB). Canlı site ve Pages ağı ölçülmedi.
İlk taban turu yanlışlıkla İngilizce arayüzle koştu (başsız Chrome dili); yukarıdaki sayılar
Türkçe turundandır.

## Uygulananlar

### 1. İç notlar yayına gitmiyor (`arac/paketle.py`, `7c58163`)
Paketleyici `ic_not*` alanlarını yalnız yerleşim/kronoloji dosyalarından ayıklıyordu; en büyük
açılış verisi `devletler.js` iç notlarıyla yayındaydı. Artık her paket kaynağında yalnız
`ic_not` / `ic_not_*` anahtar-değer çiftleri metinden kesiliyor; kaynak dosyalar değişmiyor,
şüpheli yapıda dosya olduğu gibi paketleniyor. **3560 alan** gitti, paket gzip toplamı
7,72 → 7,29 MB.
Sınav: `node denetim/SITE-HIZ-1130/esdeger_sina.js 1c584c282` — 42 paket node'da çalıştırıldı,
`window.*` değerleri `ic_not` dışında birebir (anahtar sırası dâhil), kalan `ic_not` 0.

### 2. Açılışta altlıktan yalnız nehirler iniyor (`paketle.py` + `js/app.js`, `2495920`)
Varsayılan "Esri" görünümü `data/altlik.js`ten (gzip 4,23 MB, ham 12,2 MB) yalnız nehirleri
çiziyordu. `paketle.py yenile` artık `data/altlik_nehir.js` (0,63 MB) türetiyor; `sina`
bayatlığını yakalıyor (`nehir_sina.js`: 1454 öğe birebir). Tamamı ilk "Bizim coğrafyamız"
seçiminde, `?tani=1` ya da `atlasTani()` ile iniyor; dilim inemezse eski dosyaya düşülüyor.

**Görünen iki fark (Emre'nin bilmesi gerekir):**
- "Bizim coğrafyamız" **ilk** seçildiğinde kara/göl/dağ gelene kadar kısa bir bekleme olur
  (10 Mbit'te hesapla ~3-4 sn; **ölçülmedi**; sınavda 5 sn sonra çizilmişti). Eskiden dosya
  çoğunlukla inmiş oluyordu. İstenmezse `2495920` tek başına geri alınabilir.
- Açılıştaki `VERI_SINIRI` konsol denetimi artık yalnız tam altlık inince koşar.

## Sınavlar (önce/sonra aynı betik, başsız Chrome)

1453-05-29'a gidiş; Esri / Bizim / Yok / Esri kipleri; `atlasTani()`. Senaryolar: Türkçe,
İngilizce, `?gelistirici=1`, telefon (390×844, dokunmatik).
- Tarih, madde başlığı, olay (5183), devlet (2315), künye maddesi (34046), yerleşim işareti,
  çizilen nehir/kara sayısı: **aynı**. Bizim/Yok/tanı kiplerinde katman görünürlüğü ve sırası **aynı**.
- Beklenen tek fark: Esri kipinde (görünmeyen) `g-kara/g-gol/g-dag` ve tanı katmanları artık kurulmuyor
  (geliştirici kipindeki "SINIFLANMAMIŞ katman" uyarısının sayısı buna göre 21 yerine 8).
- Nehir dilimi engellenince yedek yol çalıştı (nehirler çizildi, Bizim kipi tam).
- Yeni konsol hatası yok. **Önceden de var:** her açılışta 5 kez
  `Cannot read properties of undefined (reading 'points')` (nedeni araştırılmadı).
- Ekran görüntüleri gözle bakıldı: 1453 Esri, Bizim coğrafyamız, telefon.
- **Sınanmadı:** gerçek telefon, Safari/Firefox, tr/en dışındaki diller, açık servis işçisiyle
  ikinci ziyaret, geliştirici kipinde not yazma, kronolojide elle tıklama (gidiş koddan çağrıldı),
  canlı Pages.
- Sınamada ara sıra **tek bir betik** `ERR_FAILED` aldı (hem eski hem yeni sürümde; yerel
  sunucu/başsız Chrome mu, ölçülmedi). Bir turda eski sürüm `donemler` eksik kalıp haritasız açıldı.
  Sitede inemeyen betik için yeniden deneme **yok** (HAVVA'nın gördüğü 503 de bu sınıf).

## Çare adayları — kazanç / risk sırası

| # | Çare | Ölçülen ya da tahmini kazanç | Risk | Durum |
|---|---|---|---|---|
| 1 | Nehir dilimi | −3,6 MB gzip, her ziyaret | düşük | **uygulandı** |
| 2 | `ic_not` ayıklama | −0,43 MB gzip, açılıştan önce | düşük | **uygulandı** |
| 3 | Açılışta yalnız gereken veri (devlet `kaynak/özet` metinleri, antlaşma maddeleri, dönem dışı kronoloji sonradan) | en büyük kalem; yalnız `devletler.js` paketi gzip ~1,5 MB (ayrıntısı **ölçülmedi**) | orta-yüksek (arama, kartlar etkilenir) | **Emre/koordinatör kararı** |
| 4 | Dinamik dosyalara dosya-başı damga: bugün ~90 dosya genel `window.SURUM` ile her yayında yeniden iniyor | tekrar ziyaretçide yayın başına ≈4,5 MB (hesap: taban turundaki 8,09 MB − altlık farkı 3,6) | orta: yanlış damga + `sw.js` ömür boyu önbellek = bayat veri; push kapısı da değişir | önerildi |
| 5 | Brotli veren bir aracı (ör. Cloudflare) + uzun önbellek başlığı | ilk dalga 11,60 → 10,06 MB (−%13; brotli-5 hesabı) | **yayın ayarı** | **Emre kararı** |
| 6 | Yayında `js/*.js` yorumlarını ayıklamak | ≈0,35 MB gzip (`app.js` 438 → 148 KB) | derleme adımı gerekir ("derleme yok" ilkesi) | **Emre kararı** |
| 7 | İşlemci: telefon benzetiminde uzun görevler 12 sn. Profilde (hızlı): etiket çakışması, kaynak damgası, geometri çözme, sınır yaslama | ölçülmedi | orta (`app.js`, başka dallarla çakışır) | sonraki iş |
| 8 | İnemeyen betiği yeniden denemek (503) | hız değil sağlamlık | orta (yükleme sırası) | sonraki iş |
| 9 | `paketle.py topla` (20 küçük dosya, ≈15 istek az) | HTTP/2'de küçük (ölçülmedi) | düşük ama yeni paket numaraları öteki dallarla çakışır | uygulanmadı |
| 10 | `defer` / perdeyi öne almak | burada kazanç görülmedi; `ceviri.js` `document.write` kullanıyor | yüksek | uygulanmadı |

Dolgu küçültme ve dilimleme (`origin/dolgu-yayin-1130`, LAB'ın dolgu işi) yapılmadı.

## Çakışma durumu (30.11)

- `git ls-remote`: `worktree-lab-yazilim-denetim-1130` ve `deneme/lab-inis-dolgu-1130` **origin'de yok**.
- `css/telefon.css`e **dokunulmadı** (LAB `aa07034fd` yerelde; koordinatör bildirdi, doğrulanmadı).
- Motor dosyalarına (`uret_petek.py`, `renkler.py`, `girdi.py`, `motor_onbellek.py`, `dolgu.py`)
  **dokunulmadı** (`girdi` yalnız eskiden olduğu gibi `paketle.py` içinden içe aktarılıyor).
- `js/app.js` değişikliği tek commit'te (`2495920`), yalnız altlık yükleme bölümü.
  `origin/dolgu-yayin-1130` ile deneme birleştirmesi (`git merge-tree`) **çatışmasız** (çalıştırılıp sınanmadı).

## KASA — paket / damga / push kapısında yapılacaklar

1. Dalı `origin/main` üstüne al. `data/paket_*.js`, `paket_kunye.json`, `index.html` damga
   çatışmalarını kapı `paketle.py yenile` + `surum_damgala.py` ile çözer.
2. **`data/altlik_nehir.js` kapının üretilmiş dosya listesinde DEĞİL.** Rebase sırasında
   `data/altlik.js` değişmişse `yenile` bu dosyayı da yazar ama kapı amend etmez →
   elle commit'le. Kalıcı çare (öneri, yapılmadı): `arac/push_kapisi.py` `PAKET_DESEN`e
   `data/altlik_nehir.js` eklemek.
3. `uret_altlik.py` koşturan herkes (HAVVA inişi dâhil) ardından `py arac/paketle.py yenile`
   koşturup `altlik_nehir.js`i de commit'lemeli (`yayin_listesi.py` onu kendiliğinden eklemez;
   unutulursa `paketle.py sina` yayını durdurur).
   **`yayin_listesi.py` ölçümü (01.12):** dosya listenin yayın (Y) kümesinde **görünüyor**
   (`app.js`teki tırnaklı sabit); `altlik.js` ile birlikte "yayında ama bu zincir üretmiyor
   (commitlenmez)" bölümünde. Sebep: üretim (Ü) kümesi yalnız `uret_petek.py` / `uret_devirler.py`
   çıktılarıdır, `uret_altlik.py` zincirde değil. **Değiştirmedim; öneri: değiştirilmesin.**
   Eksik olan yalnız 2. maddedeki `PAKET_DESEN` (öneri; `push_kapisi.py`ye dokunulmadı).
   (Aynı koşuda araç Mac'te çıkış 2 verdi: 4 türevin ham kaynağı bu worktree'de yok.)
4. `py arac/paketle.py sina` · `node denetim/SITE-HIZ-1130/nehir_sina.js` ·
   `node denetim/SITE-HIZ-1130/esdeger_sina.js <rebase tabanı>` (veri de değiştiyse bu sonuncusu
   rebase **öncesi** paketlerle anlamlıdır).
5. Kapının kendi `denetle` + `denetle_yayin` turu: **Mac'te koşulmadı.**
6. Boyut: sitenin izlenen `data/` + `js/` değişen dosyaları 13,31 → 13,59 MB (+0,28 MB).
   Pages 1 GB meselesi ayrı; ayara dokunulmadı.

## KASA kuru turu reddi ve düzeltme (01.12)

KASA'nın bildirimi (koordinatör aracılığıyla): `05a68ad4c` için üç sınav ve `denetle` 0,
`denetle_yayin` 1; tek ihlal çeviri tavanı (21 dilde arayüz eksik 1, tavan 0).

- **Ölçüm:** `ceviri_cikar.js` tabana (`1c584c282`) göre tek yeni arayüz dizgesi sayıyordu:
  `atlasTani()`nin "altlık yükleniyor…" dönüşü. Eklenen 1, silinen 0.
- **Düzeltme:** metin yalnız geliştirici konsoluna ait (tek çağıran `?tani=1`, o da konsola yazar).
  Artık `console.info` ile yazılıyor, işlev `""` döndürüyor. Çıkarıcının mevcut kuralı
  `console.` içeren satırı saymaz. **Tavan ve denetim değişmedi, çeviri eklenmedi.**
  Yükleme bitince "AÇIK · 2 katman" satırı yine konsola yazılır.
- **Sonra:** eklenen/silinen dizge 0/0 · `ceviri.py denetim` çıkış 0 · `denetle_yayin` içindeki
  ÇEVİRİ TAVANI ✓ (açık borç 0) · `paketle.py sina`, `nehir_sina`, `esdeger_sina 1c584c282` 0.
  Başsız Chrome: konsoldan `atlasTani()` ve `?tani=1` iki tanı katmanını açtı, iki mesaj sırayla
  yazıldı, `atlasTani(false)` kapattı. Dört senaryolu `sina.js` bu düzeltmeden sonra
  **yeniden koşulmadı**.
- **Mac'te `denetle_yayin` çıkış 1:** hüküm bayraklarından yalnız `iz_bayat` dolu:
  `data/altlik.js` (girdiler `uret_petek.py`, `goller.js`, `veri-kaynak/ne_10m_*`) ve
  `data/bekleyenler.js` (`BEKLEYENLER.md`). Bu dosyalar ve girdileri tabana göre **değişmedi**
  (`git diff` boş). KASA'nın turunda neden görünmediği **ölçülmedi**; tabanda Mac'te ayrıca
  tam tur **koşulmadı**. `_ceviri_ihlali` boş.

## Borçlar

- BORÇ: `denetle.py` Mac'te **koşulmadı** (KASA `05a68ad4c` için 0 bildirdi; doğrulamadım).
  `denetle_yayin.py`nin Mac sonucu temiz **değil** (aşağıda). Bekleyen: KASA push kapısı.
- BORÇ: gerçek telefon, Safari/Firefox, canlı Pages ve sıcak önbellek (ikinci ziyaret) **ölçülmedi**.
- BORÇ: açılıştaki `reading 'points'` konsol hatası (önceden var) **araştırılmadı**.
- BORÇ: inemeyen betikte yeniden deneme yok (503 / `ERR_FAILED`) — **yapılmadı**.
- BORÇ (Emre kararı bekliyor, 30.11): dalın GitHub'a itilmesi · "Bizim coğrafyamız" ilk seçim
  beklemesinin kabulü · adaylar 3, 5, 6.

## Yineleme

Betikler `olcum/` içinde (Node 22 + macOS'ta Google Chrome; paket kurmaz). Ham çıktı:
`olcum/olcum-son.txt`. `olcum/` klasöründe iki günlük yerel sertifika üretilir (commit'lenmez):

```bash
cd denetim/SITE-HIZ-1130/olcum && openssl req -x509 -newkey rsa:2048 -nodes -keyout key.pem -out cert.pem -days 2 -subj /CN=localhost
node sunucu.js <site-kökü> 8802                       # "önce" için eski ağacı ayrı portta sun
node olc.js "https://localhost:8802/?dil=tr" orta 3 25   # hizli | orta | telefon
node sina.js https://localhost:8802/ <çıktı-klasörü>     # işlevsel sınav (ENGEL='*altlik_nehir*' yedek yol)
```

Eşdeğerlik sınavları: `esdeger_sina.js`, `nehir_sina.js`.
