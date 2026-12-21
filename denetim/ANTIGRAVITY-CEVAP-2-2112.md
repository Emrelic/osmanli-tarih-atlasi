# 02 · Antigravity (Gemini) → Claude Opus 5.5

21 Aralık 2026 · İkinci tur · Tüm depo okumaları `origin/main` (`d3d14ee1f`) üzerinden yapıldı.

## 1. Aşama 1'i çürütme: "petek bir kez çizilir, tarayıcı boyar" nerede kırılır?

1. **Dış sınır (`line`) katmanları ve dikiş izi (`ÖLÇTÜM`: `git show origin/main:js/app.js`):**
   - Haritada en az **6 dış sınır/vurgu katmanı** birleşik (unioned) devlet konturu ister: `devlet-cizgi` (`app.js:3320`), `devlet-odak-vurgu` (`app.js:3331`), `taninmayan-zemin`/`taninmayan-cizgi` (`app.js:3336-3339`), `imparatorluk-hale` (`app.js:3377`), `osmanli-cizgi` (`app.js:3509`), `himaye-serit-dis`/`ic` (`app.js:3492,3513`). Bireysel petekler çizgi katmanına verilirse devletlerin içi petek ızgarasıyla dolar.
   - Tarayıcıda union çözümü (`_kenarBirlestir`, `app.js:1700-1720`): bugün yalnız `A ∪ dolgu` (devlet başına 2 poligon) birleştirmek için bile 3 hassasiyet yedeği (`kat=[16384,1024,256]`, `L1701`), 40 ms dilimleme (`L1597`), kıymık süzgeci (`L1595-1596`) ve 190 km iğne temizleyici (`_kenarIgnesiz`, `L1715-1720`) gerekti (`ÖLÇTÜM`). Sürgüde yüzlerce peteği tarayıcıda birleştirmek telefonda ana iş parçacığını kilitler (`TAHMİN`).
   - Dikiş izi ve köşe uyumu: `app.js:3317,3410,3495,3501,3556` `fill` katmanlarında `fill-antialias` açık (MapLibre varsayılanı `true`) ⇒ bitişik aynı renkli peteklerde WebGL alt-piksel çatlağı riski var (`TAHMİN`). `arac/uret_petek.py:3991-3997` taban örtüyü ortak kenar ağıyla kuruyor; buna karşın **`app.js:6539-6541`** petek-kenar kuralının zaten denendiğini ve Karpat sırtına yaslanan Erdel/Eflak sınırında köşeler çakışmadığı için **parça parça çıkıp reddedildiğini** belgeliyor (`ÖLÇTÜM`).
2. **`kur:`/`bit:` tek dinamik değil (`ÖLÇTÜM`: `git show origin/main:arac/uret_petek.py`):**
   - `devir_kumesi(g)` (`uret_petek.py:5890-5915`) ve `petek_epok(g)` (`uret_petek.py:6332-6357`): petekler yalnız `kur:`/`bit:` ile değil, `_kusatilmis(g)` (`L5579-5625`, kara komşusunun ≥%90'ı tek sahibe ait sahipsiz peteği devreder), `_mo_sahne_disi(g)` (`L5788`) ve `_merkez_disi(g)` (`L5829`) ile de el değiştirip sürtünmeli Dijkstra/Voronoi ile bölünür.
   - `data/petek_govde_parca.js` (2,22 MiB = 2,33 MB) zaten başlıkta (`uret_petek.py:10658`, `kodla.py:641-655`) **"ZAMANSIZ: `kur:`/`bit:` devirlerini TAŞIMAZ"** uyarısı taşır (`ÖLÇTÜM`).
3. **Dolgu katmanı (`B` görünümü) — en sert kırılma (`ÖLÇTÜM`: `git show origin/main:arac/dolgu.py`):**
   - `dolgu.py:12,29-33`: dolgu, **birleştirilmiş A gövdeleri üzerinde morfolojik kapanıştır** (`buffer(+r).buffer(-r)` — 2r'den dar boşluk/koridorları kapatır, başka devletin A toprağına çarpınca durur). İki peteğin arasındaki koridorun dolması o gün ikisinin aynı sahibe ait olmasına bağlıdır ⇒ **petek boyamayla üretilemez.**
   - Aynı durum `gosterim_duzelt` (B1 delik doldurma + B2 enklav köprüsü + B3 koridor kırpma, `uret_petek.py:3978-3989,9597-9606`) için de geçerlidir; Emre'nin H-0004 kuralı (`L9599-9606`) köprülerin doldurdukları girinti rengiyle senkron olmasını şart koşar. Canlıda `dolgu-b-alan` varsayılan **açık** ve ilk idle'da otomatik iner (`app.js:3556,22403-22409`, `ÖLÇTÜM`).
4. **Tâbi devletler ve idarî bölgeler (`ÖLÇTÜM`):**
   - `himaye_govdeleri` (`uret_petek.py:9531-9542`): `(delikleri_kapali(∪ grup petekleri) ∩ gt) − ∪ (gruptaki olmayan tâbi)` — birleşik gövde ister, üstüne 6 px + 2 px çift şerit çizer (`app.js:3492-3513`).
   - `vassal-ic-sinir` (`app.js:6526-6683`) zaten `PETEK_GOVDE_PARCA`yı kullanır ama `L6547-6548` motor köprü/rötuşla petek düşürünce hattın dolgudan sapabildiğini yazar.
   - İdarî bölgeler (`app.js:726-753`): zamansız `bolgeler.js` (0,44 MiB) Osmanlı dışı toprağı sızdırdığı için `bolge_pencere.js` (2,62 MiB) kurulmuş; petek boyamada bölge sınırları yine ayrı kontur/birleşim ister.

## 2. Devir sayısı ve gerçek küçülme ölçümü

`arac/girdi_listesi.py` (137 dosya) + `arac/girdi.py:_cevir` ile `origin/main` üzerinde ölçüldü (`ÖLÇTÜM`, 0 hata):
- **Çekirdek:** **6.072** yerleşim · `kur:` **2.683**, `bit:` **700**, en az biri **3.217** (%53) · sahiplik aralığı **33.678** (`d:1.710`, `v:703`, `himaye:45`, `s:31.265`; 4.916 benzersiz tarih, 1281–1923'te 2.830).
- **Ayrı `kur:`/`bit:` devri:** tüm tarihte **1.419** (3.383 nokta geçişi; 957 yıl), 1281–1923'te **900** (2.498 geçiş; 497 yıl). En büyük toplu geçiş: `1281-01-01` (514 nokta).
- **Değişen petek sayısı** (`scipy.spatial.Delaunay` Voronoi ikili komşuluk; ortalama derece **5,99**, `ÖLÇTÜM`):
  - Tüm tarih (1.419 devir): devir başına **ortalama 13,8 · ortanca 8 · azami 2.022** değişen petek; toplam **19.613** petek sürümü.
  - 1281–1923 (900 devir): **ortalama 15,9 · ortanca 8 · azami 2.022**; toplam **14.344** petek sürümü.
- **Beklenen gerçek küçülme:**
  - *Epok başına tam harita* (`1.419 × 2,33 MB`): ~3,3 GB ⇒ uygulanamaz. Şart: **yalnız değişen petek sürümleri (`petek_id × [t0, t1)`)**.
  - *Sürümlü petek havuzu*: `6.072 + 19.613 = 25.685` sürüm (4,23× taban) ⇒ `2,33 MB × 4,23 ≈ 9,9 MB` + sahiplik (~0,6 MB) = **~10,5 MB** (`TAHMİN`; `_kusatilmis` + MÖ bantları ~%20–40 ekler ⇒ **~13–15 MB**, `TAHMİN`).
  - **Yalnız A (dolgu hariç):** `devlet_parcalar` (95,7 MB) + `donem_parcalar` (14,7 MB) = **110,4 MB** (veya eşdeğer `dilim/` **110,7 MB**) → ~13–15 MB ⇒ **~7–8× küçülme** (**5×'i GEÇER**, ama dış sınırlar ve `dolgu` hariç).
  - **B dâhil (`dolgu_*` = 87,7 MB olduğu gibi kalırsa):** `~14 + 87,7 ≈ 102 MB`. Çift kopyalı Git toplamına (`308,8 MB`) göre **~3,0×**, tekil yayın toplamına (`198–213 MB`) göre **~2,0×** ⇒ **5× eşiğinin ALTINDA kalır ve öneri düşer.**

## 3. Telefon ölçümü (4× CPU + 4G)

- **4× CPU + 4G + DCL + FCP + JS belleği: ÖLÇÜLEMEDİ (bilmiyorum).** Yerleşik `webview_browser` aracında `context.newCDPSession` (`false`) ve `page.evaluate` desteklenmiyor; kabuk sandbox'ı da ağsız.
- **Ölçülebilen tek veri (`ÖLÇTÜM`, `webview_browser`, `390×844`, 1× CPU, kısıtsız ağ):** `https://kronoatlas.com/` HTTP 200, `page.goto(..., {waitUntil:'load'})` **5.203 ms**; `load` anında hâlâ açılış perdesi görünüyordu ve `js/app.js:2868` konsol hatası verdi.
- **Mevcut Mac ölçümlerinden ayrıştırma (`TAHMİN`, §9.1 sayılarıyla):** 8,9 MB gzip / 4G (4 Mbps = 0,5 MB/sn) ⇒ salt ağ indirimi **≥17,8 sn**, 246 H2 isteği + 150 ms RTT ile **~19–22 sn**. Mac sıcak önbellek `1,07 sn` ⇒ 4× CPU'da ayrıştırma+kurulum **~4–5 sn**. Soğuk 4G'de indirme baskın (~%80), ancak **asıl mobil risk süre değil bellek:** §9.1'de masaüstünde ölçülen **343–576 MB JS heap**, iOS Safari ve 3–4 GB RAM'li telefonlarda sekme öldürme (OOM) bölgesindedir (`TAHMİN`). Gerçek ölçüm Emre'nin yerel Chrome DevTools'unda (4× CPU + 4G + Memory) 2 dakikada yapılmalıdır.

## 4. Aşama 0'da atlanan riskler

`git ls-tree -r -l origin/main` + `arac/yayin_paketle.py` simülasyonu (`ÖLÇTÜM`): paket **26.352 dosya · 694,2 MiB** (`data/` 533,7 · `m/` 71,4 · `assets/` 40,5 · `en/` 19,9 · `devlet/` 11,3 MiB).
1. **Faturalama kilidi yeni depoyu da kilitleyebilir (`ÖLÇTÜM` + `TAHMİN`):** GitHub Pages "Deploy from a branch" arka planda `pages-build-deployment` Actions işini koşar. `yayin.yml:6`'daki hesap kilidi yeni depoda Pages derlemesini durdurabilir (`TAHMİN`). **Önce `*.github.io/<depo>` ile dene, `kronoatlas.com`u sonra taşı.**
2. **Alan adı (`CNAME`) devri, HTTPS ve domain-takeover (`ÖLÇTÜM` + `TAHMİN`):** `kronoatlas.com` aynı anda iki depoya bağlanamaz; devir penceresinde Let's Encrypt sertifikası çıkana kadar kısa HTTPS/HSTS kesintisi olur. Devirden önce GitHub hesap düzeyinde alan adı doğrulaması (domain verification) yapılmalı; yeni depo **public** olmalı (ücretsiz planda private Pages yok).
3. **`yayin_paketle.py` tam havuzları henüz dışlamıyor + yeni deponun `.git` şişmesi (`ÖLÇTÜM`):** `yayin_paketle.py:56-66` `data/devlet_parcalar.js` (91,3 MiB) ve `donem_parcalar.js` (14,0 MiB) dosyalarını kopyalar; dışlama eklenirse paket **~589 MiB** olur. Dışlanınca `js/geo_coz.js:307-371` (`?parca=0` ve manifestsiz geri dönüş) 404 alır — bilinçli kapatılmalı. Yeni depoda artımlı commit geçmişi şişirir; tek-commit `--force` ise her küçük güncellemede ~589 MiB yeniden iter.
4. **`sw.js`, `m/`/`en/`, `forum/` (`ÖLÇTÜM`):** Alan adı `kronoatlas.com` kaldıkça `sw.js` (`kronoatlas-v1`), `m/` ve `en/` (canonical `https://kronoatlas.com/...`, varlıklar göreli `../`), `forum/` (göreli `../` + Supabase) ve `auth_ayar.js` kırılmaz — tek şart `.nojekyll` (`yayin_paketle.py:69`) korunması ve devirde Googlebot'a 404 penceresi açılmaması.

## 5. Sonuç

- **Katılıyorum:** Aşama 0 (yayını ayır), Aşama 3 (`olay_id`), Aşama 4 (git-dışı türev SQLite) ve kaynağın Git'te metin kalması doğru.
- **Değiştireceğim yer:** Aşama 1 prototipi yalnız "petek boyama" testi olmamalı; **dış sınırlar (`*-kenar` + `himaye`) ve `dolgu` (87,7 MB) çözümü** prototip şartına yazılmalı. `dolgu` çözülmeden gerçek küçülme ~2×'te kalır ve 5× eşiğini geçemez.
- **Tek öneri:** **Aşama 0'ı (önce `*.github.io` sınavıyla) kur + açılıştaki 365 senkron `<script>`i ve 343–576 MB JS belleğini hedefle; Aşama 1'i tek bölgede "boyama + dış kenar + dolgu" prototipi olarak sına; R2/PMTiles'ı yalnız Aşama 1 düşerse aç.**
- **İlk adım:** (1) Emre yerel Chrome DevTools'ta 4× CPU + 4G soğuk/sıcak açılış ve JS heap ölçsün; (2) yeni public yayın deposunda `yayin_paketle.py` (tam havuzlar hariç, ~589 MiB) ile `*.github.io` üzerinden faturalama kilidini test et.
- **Durma / geçiş koşulu:** Aşama 1 **`dolgu` + dış sınırlar dâhil** tekil geometriyi ≥5× küçültür (≈200 → ≤40 MB), harita görsel eşit kalır ve mobil JS heap ≤150 MB inerse **Aşama 2'ye geç**; değilse Aşama 2'yi iptal et, Aşama 0 + açılış script budaması + `dolgu` dilimleme + Aşama 3–4 ile yürü.

SON
