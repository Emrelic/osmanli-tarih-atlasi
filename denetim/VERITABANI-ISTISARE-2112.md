# Veritabanı / sunum katmanı değişsin mi? — İstişare raporu (21 Aralık 2026)

Yazan: Claude (Sonnet 5.5), worktree `affectionate-wescoff-e64667`. Kod/veri değişmedi; yalnız ölçüm ve yazı.
Etiket: **ÖLÇÜLDÜ** (bu oturumda, yöntemi yazılı) · **TAHMİN** (ölçülmedi).
**Antigravity görüşü alındı** (Gemini Neon High modeli; Emre yapıştırdı) — §8. Not: "Neon" Postgres hizmeti DEĞİL, Antigravity içindeki Gemini modelidir; tabloda Neon-Postgres satırı yalnız ayrı bir seçenek olarak durur. İkinci bir yapay zekâ yok, tahta/bekçi kurulmadı.

## 1. Ölçümler (girdideki sayıların yeniden doğrulaması)

| Olgu | Girdi iddiası | Ölçülen | Yöntem |
|---|---|---|---|
| `data/` boyutu | 519 MB, 724 js | **git'te (origin/main) 2306 dosya, 559,6 MB**; `data/*.js` 1706 | `git ls-tree -r -l origin/main data` (ÖLÇÜLDÜ) |
| `devletler_harita.js` 172,6 MB, `donemler.js` 57,4 MB, `ufuk_bant*` | var | **git'te YOK** (üretilmiş, `coz-c` ile açılır, yalnız koşu makinesinde). Yayına bunların dilimli türevleri girer | `ls` + ls-tree (ÖLÇÜLDÜ) |
| Git'teki en büyükler | — | devlet_parcalar 95,7 · dolgu_parcalar 47,2 · dolgu_parcalar_2 25,2 · dolgu_ust 15,3 · donem_parcalar 14,7 · altlik 12,2 · devlet_harita_ust 7,0 · devletler 7,0 MB | ls-tree (ÖLÇÜLDÜ) |
| Dağılım | — | elle yazılan (yerlesimler/olaylar/kronoloji/kaynaklı_halka) **544 dosya, 39 MB** · üretilmiş+paket+dilim **563 dosya, 362 MB** · öteki 1199 dosya, 158 MB | ls-tree, ad önekiyle (ÖLÇÜLDÜ; sınıflama kaba) |
| `index.html` | 207 script | **365 `<script src>`, 335'i `data/`**, 28'i `js/`; `index.html` 223 KB, `js/app.js` 1,29 MB | grep (ÖLÇÜLDÜ). 207 sayısı eski ya da başka ağaçtan |
| `git` paketi | — | 3,51 GiB (`.git`) | `count-objects` (ÖLÇÜLDÜ) |

**Asıl bulgu: sunum katmanı (A) büyük ölçüde ZATEN yapılmış.** Kodda: `ACILIS-HIZI-1214` (perde, `js/acilis.js`), `SITE-HIZ-1130` (açılışta yalnız `altlik_nehir.js` ≈0,6 MB gzip, tamamı istenince), altlığın harita `load`undan sonra gelmesi, dolgunun `createElement("script")` zinciriyle sonradan inmesi, `data/dilim/` (510 dosya, 107 MB, istek üzerine), `donemler_ust.js` / `devlet_harita_ust.js` üst özetleri. Yani girdideki "A: parçala, ertele" önerisi bir başlangıç değil, sürmekte olan bir yoldur; yeni getirisi **marjinaldir**, sıfırdan "A'yı yapalım" demek yanlış çerçeve.

## 2. Tarayıcı ölçümü (canlı site, Mac, yerleşik Browser, tek soğuk-ish yükleme)

Site artık **kronoatlas.com**'a yönleniyor (GitHub Pages arkasında; `server: GitHub.com`, Varnish). ÖLÇÜLDÜ:

- Açılışta **246 JS isteği** (HTTP/2), **aktarım 8,9 MB**, açılmış (decoded) **48,1 MB** ⇒ sıkıştırma ≈5,4×.
- `DOMContentLoaded` = load = **7,9 sn**; ilk boyama (FCP) **3,4 sn** (perde sayesinde).
- Sıkıştırma: **gzip** (brotli değil), `cache-control: max-age=600`.
- En büyük açılış dosyaları (decoded/gzip MB): `devlet_harita_ust` 7,04/1,74 · `paket_05` 6,16/1,70 · `paket_09` 3,85/0,92 · `paket_31` 3,55 · `bolge_pencere` 2,75/0,19 · `paket_12` 2,05/0,61.
- Kısıt: tek ölçüm, tek makine, tarayıcı önbelleği 2 dosyada sıcaktı (`transferSize=0`); **ölçülemedi:** telefon/ağ kısıtı, ayrıştırma (parse) CPU payı ayrı, sürgü sürülürken inen dilimlerin toplamı. Soğuk-önbellekli gerçek ilk ziyaret ve düşük bant genişliği TAHMİN: bu değerlerden kötüdür.

Yorum: 8,9 MB / 48 MB açılış bir **veri tabanı sorunu değil, "çok script + büyük decoded JS ayrıştırma"** sorunudur. 246 ayrı istek (h2'de ucuz) + 48 MB JS parse'ı. Ağ tarafında en kolay kazanç: **brotli** (genelde gzip'e göre %15-25 küçük; TAHMİN) — GitHub Pages brotli sunmaz, bu bir **barındırma** kararıdır (Cloudflare önü ya da başka statik barındırma). Soru (1) cevabı: yavaşlık veri **boyutundan** (decoded 48 MB) değil; kaynak biçiminden (JS = ayrıştırma + `window.X` global) ve istek sayısından; ölçümü bu raporun tarayıcı turu yaptı, telefon ölçümünü Emre'nin cihazı ya da bir uzak ölçüm yapmalı.

## 3. Veriye erişim biçimi (app.js / index.html okuması)

- Her şey **klasik `<script>` + `window.<TUR>_<KISALTMA>`** globalleri. `fetch`/`import()` yok denecek kadar az: `app.js`'te sonradan yükleme **`createElement("script")`** ile (satır ~981 dolgu zinciri, ~3192 altlık, ~11130 / ~14744 ad-tabanlı dilim yükleyici, ~13921 kuyruk, ~19552 bölge etiketi, ~21897 kaynakça).
- **Şart (açılışta):** `marka/geo_coz/suzgec/arama/zaman/gun/odak_zoom/ceviri/bolge_kronoloji/app.js`, `paket_01…` serisinin açılış alt kümesi, `acilis_*`, nehir altlığı, `devletler`/künye üstü.
- **Ertelenebilir (zaten ertelenen veya adayı):** dolgu (`dolgu_parcalar*` 72+15 MB, zincir halinde), tam altlık (4,2 MB), kaynakça, `dilim/` (zamana göre), sohbet/ek okuma kartları, çeviri dilleri, `sehir_tarihce_*`. **Aday (ölçülmedi, dosya-dosya analiz gerekir):** 335 `data/` script'in 246'sı açılışta iniyor; bunların kaçının ilk boyama için gerçekten şart olduğu `acilis.js`'in hangi veriyi beklediğine bakmadan söylenemez.

## 4. Seçenekler tablosu

| | **A** Sunum katmanı (parçala/ertele/sıkıştır) | **B** Elle kaynak → DB dosyası (SQLite vb.) | **C** Sunucu DB (Postgres) | **Neon** (sunucusuz Postgres) | **Baştan-kurulum** kaynak/(şemalı)→derleme→DuckDB→parçalı çıktı |
|---|---|---|---|---|---|
| **Getiri** | Açılış süresi/parse: ilk iş zaten yapıldı; kalan: brotli, açılış alt kümesini daraltma, 246→az istek (TAHMİN %20-40 kazanç; ÖLÇÜLMEDİ) | Sorgu, doğrulama, tek biçim (TAHMİN). Okuyucuya hız getirmez: tarayıcı yine dilim ister | Canlı sorgu, kullanıcı hesabı/not (zaten GitHub Issues + `auth.js` var), ama harita verisi için gerekmez | C ile aynı + sıfıra-ölçek, dal (branch) başına DB | Tek doğruluk kaynağı + sorgulanabilir ara katman; en temiz mimari (TAHMİN) |
| **Götürü** | Düşük: biçim aynı, geri alınır | **Yüksek:** ikili `.sqlite` git'te diff/merge edilemez ⇒ worktree + push kapısı rebase düzeni (CLAUDE.md "Worktree/Push") bozulur; `denetle.py` 8174 sat., `paketle.py` 928, `uret_petek.py` 10971 sat. tabloyu okumayı öğrenmeli (ÖLÇÜLDÜ: satır sayıları) | **GitHub Pages bedava statik yayın biter** ⇒ sunucu işletimi, nöbet, güvenlik; 7/24 bağımlılık | Aynı + dış bağımlılık, soğuk açılış gecikmesi (TAHMİN), gizlilik (veri 3. tarafta) | İşin büyüğü kaynak taşıma; 544 elle dosya (39 MB) JS→şemalı biçime dönüşür |
| **Zorluk** | Orta-düşük | Çok yüksek (700+ dosya→şema; ÖLÇÜLDÜ: 544 elle dosya, 329 `arac/` betiği) | Çok yüksek | Yüksek | Çok yüksek |
| **Bedel — para** | ~0 (brotli için Cloudflare ücretsiz katman olabilir, TAHMİN) | 0 | VPS/Postgres: aylık 5-25 USD+ (TAHMİN) | Ücretsiz katman var ama sınırlı (depolama ≈0,5 GB, TAHMİN: güncel plan doğrulanmadı); 560 MB git verisi zaten sığmaz, ücretli plan | 0 (yerel araçlar), ama zaman |
| **Bedel — süre/token** | Küçük parçalar; birkaç oturum | Haftalarca; yüzlerce dosyanın çevirisi + araç yeniden yazımı (TAHMİN: büyük token bedeli, haftalık tavanı zorlar) | Haftalar | Haftalar | Haftalar-aylar |
| **Bedel — koşu** | **Motor dondurma etkilenmez** (yalnız çıktıyı paketler) | `girdi.py`/`uret_petek.py` girdi biçimi değişirse **7-8 saatlik tam yeniden inşa** + önbellek tuzu geçersiz (CLAUDE.md "Motor dondurma") — yeniden inşa MAC'te | Aynı | Aynı | Aynı, üstüne yeni üretim betiği |
| **Risk** | Düşük: görsel regresyon (perde/ertele sıralaması), `denetle_yayin` yakalar | **Yüksek:** kaynak kaybı, çatışma, kapı kuralları, tüm oturumların çalışma biçimi | **Yüksek:** yayın kesintisi, güvenlik, maliyet sürprizi | Yüksek: vendor kilidi + gizlilik + gecikme | Orta-yüksek: bir seferde bitmez, yarım kalırsa iki sistem paralel yaşar |

## 5. Antigravity ile ayrışma
(Gerçek cevap §8'de.) Cevaptan önce beklediğim karşı çıkışlar (TAHMİN): (a) "A zaten yapıldı, asıl sorun JS-global biçimi; ikili sütunlu biçime (PMTiles/Arrow/FlatGeobuf) geç" — makul, ama bu sunum biçimi değişikliğidir, B/C değil; (b) "veri kaynağı için bir şema + doğrulayıcı şart" — katılırım ama dosya-dosya JSON/JS şemasıyla, DB'siz.

## 6. Tek net öneri
**A'nın kalanını yap; B, C, Neon yapılmasın. Kaynak/sunum ayrımı zaten var (elle yazılan 39 MB kaynak ↔ üretilen çıktı); onu şemalaştırmak (DB değil, `VERI-YAPISI.md` şemasını `denetle.py`'de zorlayıcı yapmak) yeterli.**

**İlk adım (≤1 oturum, motor dosyalarına dokunmadan):**
1. `acilis.js`'in beklediği asgari veri kümesini belirle; 246 açılış isteğinden ilk boyama için şart olmayanı (`paket_*` içinden) harita-yüklendi-sonrasına al.
2. Ağ: brotli için barındırma önü (Cloudflare önü ya da eşdeğeri) dene; önce/sonra aynı yöntemle (bu rapordaki `performance` ölçümü) karşılaştır; ayrıca **telefon + yavaş 4G** altında ölç (ölçülemedi).
3. Karar ölçütü: açılışta aktarım ≤5 MB gzip/brotli, load ≤4 sn masaüstü.

**Geri dönüş koşulu (B/yeniden-kurulum konuşulur):** (i) elle yazılan kaynak 100 MB'ı geçerse ya da `denetle.py` süresi dayanılmaz olursa; (ii) Emre'nin "sorgulanabilir kronoloji/arama" isteği (ör. "bu devletin tüm sınır değişimleri") sürekli elle betikle çözülemez hale gelirse — o zaman **git'e girmeyen, derlemeyle üretilen** DuckDB/SQLite ara katmanı (kaynak JS kalır, DB türev olur) denenir; **kaynak DB'ye taşınmaz**. C/Neon yalnız canlı kullanıcı verisi (hesap, not) gerekirse ve harita verisinden ayrı tutulursa.

## 7. Emre'den bekleyen kritik karar
Yok zorunlu. İsteğe bağlı: brotli için barındırma önü (dış hizmet = dışa dönük) — Emre onayı gerekir; ölçüm önce yapılır.

---

## 8. Antigravity görüşü (Gemini Neon High) ve doğrulamam

Antigravity ön görüme **kısmen karşı çıkıyor**: B/C/Neon-Postgres'e katılıyor, "yalnız A + brotli yeter"e katılmıyor. İddiaları origin/main'de yeniden ölçtüm:

| İddia | Sonuç |
|---|---|
| Depo 42.123 dosya, ≈1,2 GB | **DOĞRULANDI**: 42.123 dosya, 1259,9 MB. **Raporum eksikti**: yalnız `data/` (560 MB) ölçmüştüm. Öteki: `denetim/` 14.091 dosya 417 MB, `veri-kaynak/` 90 MB, `m/` 16.329 dosya 75 MB, `assets/` 43 MB |
| `.git` 4,7 GiB | **DOĞRULANDI** (bu Mac, `du`) |
| `devlet_parcalar.js` 91,3 MB, GitHub 100 MB tek-dosya sınırına yakın | **DOĞRULANDI**: origin/main'de 95,7 MB (95.722.401 B), sınırın ≈%96'sı — acil |
| `yayin.yml` faturalama kilidi yüzünden pasif | **DOĞRULANDI**: dosya başında "PASİF (16 Kasım 2026)… billing issue", `on: workflow_dispatch` |
| Pages 1 GB sınırı "aşılmış" | **KISMEN**: depo 1,26 GB ve eski kip (branch-deploy) tüm depoyu yayınlar; ama canlı site çalışıyor, sınırın fiilen uygulandığı ÖLÇÜLMEDİ. Risk gerçek |
| `sw.js`, `data/dilim/`, `yayin_paketle.py` var | **DOĞRULANDI** (dosya olarak; sw.js içeriğini okumadım) |
| 365 senkron `<script>`, 0 defer/async | **DOĞRULANDI**. 52,4 MB toplamı ölçmedim; benim tarayıcı ölçümüm açılışta 246 script/48,1 MB decoded |
| Projede Supabase var | **DOĞRULANDI**: `data/auth_ayar.js`, `forum/ayar.js` (üyelik/forum; harita verisi değil). "DB yok" ifadem harita verisi için doğru, bütün proje için eksikti |
| 176.029 devlet halkası | **ÖLÇÜLMEDİ** (`parca_manifest.js` 22 KB; sayıyı doğrulamadım) |
| R2 10 GB ücretsiz/0 egress; CF Pages 20.000 dosya/25 MiB; Neon Free 1 GB/100 CU-saat | Doğrulamadım — TAHMİN. 20.000 dosya sınırı bizim 42.123 dosyaya takılır ⇒ makul |

**Ayrışma ve nedeni.** Ben "açılış/parse darboğazı, A'nın kalanı yeter" dedim; Antigravity iki şey ekliyor ve haklı: (1) **depo/yayın boyutu acil bir duvar** (95,7 MB tek dosya, 1,26 GB depo, `denetim/` 417 MB yayına gidiyor) — bu performans değil **barındırma sağlığı**; ben yalnız `data/`ya baktığım için kaçırdım; (2) mobilde 48-52 MB JS ayrıştırma brotliyle çözülmez (aynı bulgu, ağırlığı daha yüksek). Ayrışmayan: B/C/Neon-Postgres yok; kaynak metin kalır, DB yalnız git-dışı türev. Ortak çizgi **"A+"** = A + türev çıktıyı git/Pages'ten çıkarma. Durma koşulları iki tarafta da aynı mantıkta.

**GÜNCEL TEK ÖNERİ (A+).**
1. Acil: `devlet_parcalar.js` (95,7 MB) 100 MB'a dayanmadan bölünür/yayından çıkarılır; `denetim/` (417 MB) yayın paketinden çıkarılır (`arac/yayin_paketle.py` + yayın kilidinin açılması).
2. Ölçüm: orta seviye mobil + 4G soğuk açılış ve RAM (ölçülemedi, şart); 365 senkron script'ten açılışta şart olmayanlar isteğe bağlı yüklemeye.
3. Durma ölçütü: mobil soğuk açılış <4 sn, RAM çökmesi 0, yayın paketi <500 MB, en büyük dosya <25 MB ise **dur**; değilse türev çıktı R2/CDN'e (PMTiles/dilim) alınır. Kaynak DB'ye taşınmaz; git-dışı türev SQLite/DuckDB yalnız `denetle.py` hızlandırması için.

**Emre'den kritik karar:** GitHub faturalama kilidi ve Pages kaynağı (Actions) — para/dışa dönük.

## EK — Antigravity İSTİŞARE PAKETİ (Antigravity'ye olduğu gibi yapıştırılır)

> **Bağlam.** "Osmanlı Tarih Atlası" (kronoatlas.com): zamanla devlet sınırlarının değiştiği statik eğitim sitesi. Sunucu/veritabanı/derleme yok; tarayıcı `data/` altındaki düz JS dosyalarını klasik `<script>` ile yükler (`window.X` global), MapLibre GL ile çizer; GitHub Pages'te yayında (`main` push = yayın). Bir elle yazılan kaynak (≈544 dosya, 39 MB: yerleşimler, olaylar, kronoloji) ve bir üretim betiği (Python, ≈11 bin satır, Voronoi "petek" motoru, tam koşu 7-8 saat) var; üretilen/paketlenen çıktı ≈362 MB, git'te toplam `data/` 560 MB, `.git` 3,5 GiB. Çalışma biçimi: birçok yapay zekâ oturumu ayrı git worktree'lerinde satır-satır diff/merge ile yazar; `main`'e tek yol bir "push kapısı" (rebase + `denetle.py` değişmez denetimleri).
> **Ölçüm (canlı site, tek soğuk-ish yükleme, Mac):** açılışta 246 JS isteği, 8,9 MB gzip aktarım (brotli yok), 48 MB decoded, DCL=load 7,9 sn, ilk boyama 3,4 sn. Açılış, harita yüklenince sonradan inen `createElement("script")` zincirleriyle, `data/dilim/` ile, perdeyle zaten parçalı/ertelenmiş.
> **Seçenekler:** (A) yalnız sunum katmanı iyileştirmesi; (B) elle kaynağı DB'ye (SQLite) taşı; (C) sunucu Postgres (GitHub Pages bedava yayını biter); Neon (sunucusuz Postgres); baştan kurulumsa: şemalı kaynak → derleme → ara DuckDB (git'e girmez) → parçalı çıktı (PMTiles/zaman dilimli).
> **Benim ön görüşüm:** A'nın kalanı + brotli + kaynak şeması (DB'siz); B/C/Neon yapılmaz; DB gerekirse yalnız git'e girmeyen türev ara katman olarak. Gerekçe: ikili DB git diff/merge düzenini bozar; yavaşlık veri boyutundan çok JS-global biçiminden ve istek sayısından; motor girdi biçimi değişirse 7-8 saatlik yeniden inşa; C bedava yayını bitirir.
> **Senden istediğim:** (1) **Karşı çık;** eksik riski, yanlış varsayımı, atladığım seçeneği bul (ör. PMTiles/FlatGeobuf/Arrow ile sunum biçimi geçişi, service worker önbelleği, Cloudflare Pages/R2). (2) Neon/Antigravity'nin kendi araçlarının A/B/C'den birine ya da "kaynak/sunum ayrımı"na gerçekte ne kattığını, maliyetini söyle. (3) Çok-ajanlı worktree düzeninde ikili ya da DB tabanlı kaynağın diff/merge sorununu nasıl çözerdin? (4) "A yeter" demem yanlışsa hangi ölçüm beni çürütür? Kısa, maddeli, kanıt/ölçüm ayrımıyla cevap ver; bilmediğine "bilmiyorum" de.
