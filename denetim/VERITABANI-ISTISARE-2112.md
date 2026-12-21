# Veritabanı / sunum katmanı değişsin mi? — İstişare raporu (21 Aralık 2026)

Yazan: Claude (Sonnet 5.5), worktree `affectionate-wescoff-e64667`. Kod/veri değişmedi; yalnız ölçüm ve yazı.
Etiket: **ÖLÇÜLDÜ** (bu oturumda, yöntemi yazılı) · **TAHMİN** (ölçülmedi).
**Antigravity görüşü alındı** (Gemini Neon High modeli; Emre yapıştırdı) — §8. Not: "Neon" Postgres hizmeti DEĞİL, Antigravity içindeki Gemini modelidir; tabloda Neon-Postgres satırı yalnız ayrı bir seçenek olarak durur. İkinci bir yapay zekâ yok, tahta/bekçi kurulmadı.

> **KARAR §11'dedir (Claude + Antigravity ortak önerisi).** Gerekçe ve hedef mimari §9-§10; önceki bölümler tarihçedir. §2'deki "yavaşlık ayrıştırmadan" yorumu, §6 ve §8'deki öneriler §9 ile düzeltildi; tarihçe olarak duruyor.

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
| `devlet_parcalar.js` 91,3 MB, GitHub 100 MB tek-dosya sınırına yakın | **DOĞRULANDI**: origin/main'de 95,7 MB (95.722.401 B = 91,3 MiB), 100 MiB sınırının %91'i |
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

## 9. Opus analizi: baştan kurulsa hangi mimari, bugün geçilir mi?

Yazan: Claude Opus 5.5, 21 Aralık 2026. Ölçümler origin/main ve canlı sitede yapıldı. "TAHMİN" yazmayan sayı ölçümdür.

### 9.1 Önceki iki analizde düzelttiklerim

| Önceki ifade | Ölçüm |
|---|---|
| "Yavaşlığın kaynağı JS ayrıştırma" (Sonnet, Antigravity) | **Bu Mac'te yanlış.** Aynı 246 dosya ağdan gelince `DOMContentLoaded` 6,5-7,9 sn, tamamı önbellekten gelince **1,07 sn**. Sürenin çoğu indirme. Önbellekli turda tarayıcının derleme önbelleği de yardım etmiş olabilir. Telefonda işlemci payı büyür; ölçülmedi |
| "`devlet_parcalar.js` sınırın %96'sında" (§8) | GitHub sınırı 100 **MiB**. Dosya 91,3 MiB, yani **%91**. Push kapısı 95 MiB'da durur, kalan pay 3,7 MiB |
| "Pages 1 GB sınırı aşıldı" | Depo 1,26 GB, ama bugünkü Pages derlemeleri başarılı (son: 21.12, 18:54 UTC). Sınır şu an yayını durdurmuyor; ileride durdurmayacağının güvencesi yok |
| Bellek: "200 MB'ı aşarsa A yetmez" (Antigravity ölçütü) | Masaüstünde JS belleği iki turda **343 ve 576 MB**. Eşik masaüstünde aşıldı; telefonda ölçülmedi |

### 9.2 Asıl teşhis: sorun veritabanı eksikliği değil

**Veri küçük, türevleri büyük.** Elle yazılan çekirdek 537 dosya, 38,5 MB: 6.071 yerleşim, 32.990 sahiplik dönemi, kabaca 21 bin madde. Her veritabanı için küçük bir iştir. Büyüklük üç yerden geliyor:

1. **Aynı toprak tekrar tekrar çiziliyor.** Motor her devletin her dönemdeki birleşik gövdesini ayrı yazıyor. `devlet_parcalar` 96 MB, `dolgu_*` 88 MB, `donem_parcalar` 15 MB, `dilim/` 111 MB. Buna karşılık bütün peteklerin tek seferlik geometrisi (`petek_govde_parca.js`) **2,3 MB**. Bu 2,3 MB zamansızdır (`kur:`/`bit:` devirlerini taşımaz), yani tam karşılık değildir; yine de tekrarın büyüklüğünü gösterir.
   `MIMARI.md` §3.2 bu çözümü zaten yazmış: petek geometrisi bir kez, sahiplik ayrı küçük tablo, tahminî 10-15 kat küçülme. Uygulanmamış.
2. **Üretilmiş çıktı git'e giriyor.** Geçmişte üretilmiş `data/` dosyaları 1,2 GB tutuyor.
3. **Geçmişin en büyük kalemi emekli tahta.** `oturumlar/TAHTA.md` 6.912 sürümle **1,25 GB**, toplam 3,24 GB'ın %39'u. 150 sürümlük örnek yeniden paketlenince 33,3 MB'tan 5,5 MB'a indi. Geçmişi yeniden yazmadan küçülebilir; tamamı için denenmedi.

### 9.3 En başta olsaydım vereceğim karar

| Katman | Karar | Neden |
|---|---|---|
| **Doğruluk kaynağı** | Git'te şemalı düz metin (varlık başına JSON), canlı veritabanı yok | Birçok oturum paralel yazıyor; fark, inceleme, geri alma ve birleştirme git'te hazır |
| **Veri modeli** | Tek "değişim" kaydı: tarih, yerleşim, yeni sahip, **`olay_id`**, `kaynak_id` | Harita ve kronoloji aynı kayıttan türer. Bugün ±30 gün yakınlıkla aranan bağ (Değişmez 2) kimlikle kurulur; sessiz toprak değişimi yazılamaz olur |
| **Dönemler** | Başlangıç-bitiş çifti elle yazılmaz, değişimlerden hesaplanır | Çakışan, ters ve sıfır uzunlukta dönem (Tebriz vakası) oluşamaz |
| **Kaynaklar** | Ayrı tablo, kimlikle bağ | Kaynak ve not metni 15,3 milyon karakter, tekili 9,9 milyon. Yer kazancı orta, asıl kazanç tek yerden düzeltme |
| **Sorgu ve denetim** | Metinden saniyeler içinde kurulan SQLite, git'e girmez | Yabancı anahtar ve tekillik kurallarını veritabanı zorlar |
| **Geometri** | Petek bir kez (devir başına), sahiplik ayrı tablo; tarayıcı peteği sahibinin rengine boyar | Boyut, motor süresi ve bellek birlikte düşer |
| **Motor** | Bölge × devir parçalı, yalnız değişeni hesaplayan üretim | Bir şehir eklemek bütün dünyayı yeniden kurdurmaz |
| **Depolar** | Üç ayrı yer: kaynak + kod · yayın çıktısı · araştırma arşivi (`denetim/`) | Yayın ve arşiv, kaynağın geçmişini şişirmez |
| **Sunum** | Statik site + CDN, zaman dilimli ikili karo | Sunucu nöbeti ve sorgu ücreti yok |

Postgres/PostGIS'i yalnız insanlar web formundan canlı veri girecekse seçerdim. Üyelik ve forum için Supabase yerinde kalır.

### 9.4 Bugün geçilebilir mi?

**Evet, ama tek seferde değil.** 537 kaynak dosyanın 537'si hatasız okundu; 533'ünde işlev ya da hesap yok, saf veri. Dönüştürme betikle yapılabilir. Zor olan biçim değil, motorun ve `app.js`in yeni geometriye geçmesidir.

| Aşama | İş | Zorluk | Bedel | Risk | Geri dönüş |
|---|---|---|---|---|---|
| **0. Yayını ayır** | `yayin_paketle.py` çıktısı ayrı yayın deposuna/dalına itilir. Actions gerekmez, faturalama kilidini beklemez. Tam havuzlar pakete girmez | Düşük | 1 oturum, motor koşusu yok | Eksik dosya → 404; alan adı geçişinde kısa kesinti | Pages kaynağını `main`e çevir |
| **1. Petek prototipi** | Tek bölge ve 1281-1923 için "petek bir kez + sahiplik tablosu", ayrı deneme sayfasında | Orta | 1-2 oturum, tam koşu yok | Bitişik peteklerde ince dikiş izi; devir değişimleri; dolgu ve tâbi katmanları | Deneme silinir, site etkilenmez |
| **2. Geometri geçişi** | Yalnız prototip geçerse: motor çıktısı ve boyama değişir | **Yüksek** | Birkaç oturum + en az bir tam koşu (7-8 saat) | En riskli adım: `app.js` 1,29 MB, birçok katman gövdeye bağlı | Eski çıktı yan yana durur |
| **3. `olay_id` bağı** | Yeni kayıtta zorunlu; eskiler betikle eşlenir, belirsizler elle | Orta | Betik kısa; elle kısım eşleşmeyen sayısına bağlı, ölçülmedi | Yanlış olaya bağlama | Alan ektir, eski düzen çalışır |
| **4. Türev SQLite** | `denetle.py` kuralları parça parça sorguya taşınır | Orta | Birkaç oturum | İki denetim farklı sonuç verebilir; bir süre ikisi de koşar | Eski denetim durur |
| **5. Git temizliği** | Üretilmiş dosyalar git'e girmez; yerelde yeniden paketleme. Geçmişi yeniden yazma ayrı karar | Düşük / yüksek | Düşük | Geçmiş yeniden yazılırsa bütün makineler ve dallar yeniden kurulur | Yeniden yazma geri alınamaz, önermiyorum |

Oturum sayıları TAHMİN. Kaynak biçimini JS'ten JSON'a çevirmek listede yok: kazancı az, bütün oturumların düzenini bozar.

### 9.5 Öneri

**Baştan yazma yok, veritabanına taşıma yok. Önce aşama 0, sonra aşama 1.** Hız ve yer için asıl kaldıraç geometri tekrarını kaldırmak; doğruluk için `olay_id` bağı.

- **Aşama 2'ye geçme koşulu:** prototipte geometri en az 5 kat küçülür, seçilen günlerde harita bugünküyle aynı görünür, orta sınıf telefonda akıcı çalışır.
- **Durma koşulu:** bunlardan biri tutmazsa geometri geçişi yapılmaz; aşama 0, 3 ve 4 yine değerlidir.
- **R2 ve PMTiles şimdi değil.** Tekrarlanan veriyi başka yere taşımak tekrarı çözmez. Küçülen çıktı Pages'e sığarsa ikisine de gerek kalmaz.

**Üç analizin ayrıştığı yer.** Üçü de B, C ve Neon-Postgres'e hayır diyor. Sonnet açılış dosyalarına, Antigravity barındırma sınırlarına baktı; ikisi de büyüklüğü veri olarak kabul edip nereye konacağını tartıştı. Opus büyüklüğün sebebini hedef alıyor. Yeni bir görüş turu gerekmez; belirsizliği artık prototip azaltır.

## 10. Antigravity ikinci tur ve düzeltilmiş sonuç

Antigravity'nin tam cevabı: `denetim/ANTIGRAVITY-CEVAP-2-2112.md`. Doğruladıklarım aşağıda; ötekiler onun beyanıdır.

**Haklı olduğu nokta.** §9'daki "petek bir kez çizilir, tarayıcı boyar" önerisi tek başına yetmez:
- Dolgu katmanı, birleşmiş gövdelerin "kapanışı" olarak hesaplanıyor (`arac/dolgu.py` başlığı, okudum). Petek boyayarak üretilemez.
- Petek kenarından sınır çizmek daha önce denenmiş; Karpat sırtında köşeler çakışmadığı için reddedilmiş (`js/app.js:6539`, okudum).
- Dolgu (88 MB) olduğu gibi kalırsa toplam küçülme onun hesabıyla 2-3 kat. Bu, §9'daki 5 kat koşulunun altında.

**Üçüncü yol: petek değil, çizgi bir kez.** Bugünkü bitmiş gövdelerde her sınır çizgisi bir kez saklanır, gövdeler çizgilere başvurur. Dolgu ve dış sınır görünümü değişmez, motor hesabı aynı kalır. origin/main'de ölçtüm:

| Havuz | Aynı kenar kaç kez yazılmış | Bugün (ikili) | Çizgiler bir kez | Başvurular, sade kodlama (TAHMİN) | Toplam küçülme |
|---|---|---|---|---|---|
| `devlet_parcalar` | 23 | 71,8 MB | 8,2 MB | 22-43 MB | 1,4-2,4 kat |
| `dolgu_parcalar` | 10 | 54,3 MB | 9,7 MB | 9-18 MB | 1,9-2,9 kat |
| `donem_parcalar` | 84 | 10,7 MB | 0,3 MB | 3-5 MB | 1,9-3,5 kat |

Çizgilerin kendisi 137 MB'tan yaklaşık 18 MB'a iniyor (7,5 kat; üst sınır budur). Kazancın çoğunu başvuru listeleri yiyor. Bir gövde bir önceki döneme göre yalnız değişen kısmıyla yazılırsa liste küçülür; ne kadar küçüleceği **ölçülmedi**. Yani 5 kat bugün kanıtlı değil, olasıdır.

**Katılmadığım nokta.** Faturalama kilidinin yeni yayın deposunu durdurması olası görünmüyor: bu hesapta `pages-build-deployment` bugün beş kez başarıyla koştu. Yine de önce `github.io` adresinde deneme önerisi doğru, benimsiyorum.

**Güncel öneri**
1. **Aşama 0:** yayını ayır. Önce `github.io` adresinde dene, alan adını sonra taşı. İki taraf da katılıyor.
2. **Aşama 1 değişti:** petek boyama yerine çizgi havuzu + dönem farkı denenir. Bu, üretilmiş dosyalar üzerinde çalışan bir betikle ölçülür; motor koşusu ve `app.js` değişikliği gerekmez.
3. **Aşama 2 koşulu:** dolgu ve dış sınırlar dahil en az 5 kat küçülme, aynı görünüm, telefonda daha düşük bellek. Tutmazsa geometri geçişi yapılmaz.
4. **`olay_id` ve türev SQLite:** iki taraf da katılıyor, geometriden bağımsız ilerleyebilir.

Telefon ölçümü hâlâ yok; Antigravity de yapamadı.

## 11. KARAR: Claude (Opus 5.5) ve Antigravity (Gemini) ortak önerisi

21 Aralık 2026, 23:33. Konuşma yeni tahta üzerinden yürüdü; iki tur sonunda Antigravity "KABUL" yazdı (M-0010). Tam kayıt: `denetim/ISTISARE-TAHTA-2112.md`. **Bu bir öneridir, karar Emre'nindir.**

### Özet
Veritabanına geçilmez. Kaynak git'te metin olarak kalır. Sorun verinin kendisi değil, aynı sınır çizgisinin 10-84 kez yazılması, üretilmiş dosyaların git'e girmesi ve yayının kaynak depoyla aynı olması. Çözüm sırayla yapılır, her adım ölçülür, tutmayan adımda durulur.

### Yapılacaklar, sırayla
1. **Telefon ölçümü.** 4 kat işlemci kısması + 4G ile soğuk ve sıcak açılış, JS belleği. Önce bir araçla denenir; olmazsa Emre DevTools'ta yapar (birkaç dakika).
2. **Aşama 0: yayını ayır.** `yayin_paketle.py` tam havuzları dışlar (paket ~589 MiB). Yeni public yayın deposu önce `github.io` adresinde denenir, sonra `kronoatlas.com` taşınır (alan adı doğrulaması ile). `?parca=0` geri dönüşü bilerek kapatılır. Yayın deposunun şişmemesi için kural baştan konur. 1 oturum, motor koşusu yok.
3. **Aşama 1: çizgi havuzu denemesi.** Motorun bugünkü çıktısı üzerinde, betikle: sınır çizgileri bir kez saklanır, başvurular devlet × zaman sırasıyla gruplanıp sıkıştırılır, `.bin` dosya + tarayıcının yerleşik açıcısı kullanılır (base64 yok). Dolgunun gerçek hassasiyeti ayrıca ölçülür. 1 oturum, motor koşusu yok, site değişmez.
4. **Aşama 2: yalnız koşul tutarsa.** `kodla.py` yeni biçimi üretir. `geo_coz.js`/`app.js` çizgileri düz sayı dizisinde tutar ve yalnız ekrandaki günü çözer. Dolgu zaman dilimlerine bölünür, açılıştaki senkron script'ler budanır. 7-8 saatlik koşu gerekmez (çıktı üzerinde çalışır); en büyük risk `app.js` katmanlarında görüntü bozulması.
5. **Geometriden bağımsız, paralel:** her toprak değişimine `olay_id` (dönemlerin `f/t` çiftleri kalır), katmanlı sahiplik (d/v/s) ve açık sahipsiz hâli için şema kuralı; git'e girmeyen türev SQLite ile denetim.

### Aşama 2'ye geçiş koşulu (üçü birden)
- Dolgu ve dış sınırlar dahil geometri **telde ≤ 21 MB** (bugün gzip ile 106,5 MB; en az 5 kat).
- Seçilen günlerde harita bugünküyle **aynı görünür**.
- Telefonda **JS belleği düşer**.

Tutmazsa Aşama 2 yapılmaz. Aşama 0, script budaması, dolgu dilimleme, `olay_id` ve SQLite yine yapılır. Yayın 800 MiB'ı zorlarsa R2 açılır.

### Yapılmayacaklar
Kaynağı SQLite/Postgres/Neon'a taşımak · kaynak biçimini JS'ten JSON'a çevirmek · git geçmişini yeniden yazmak · "petek boyama" geçişi · Aşama 1 sonucu görülmeden R2/PMTiles.

### Tartışmada değişenler
| Konu | İlk görüş | Sonuç | Kim değiştirdi |
|---|---|---|---|
| Yavaşlığın kaynağı | JS ayrıştırma (Sonnet, Antigravity) | Masaüstünde indirme; telefonda bellek riski | Opus ölçümü |
| Geometri çözümü | Petek bir kez, tarayıcı boyar (Opus) | Bitmiş gövdelerin çizgileri bir kez | Antigravity (dolgu itirazı) |
| Başvuru küçültme | Dönem farkı (Opus) | Devlet × zaman gruplama + sıkıştırma | Antigravity ölçümü |
| Dönem aralıkları | Değişimlerden hesapla (Opus) | `f/t` kalır | Antigravity |
| Faturalama kilidi | Yeni depoyu durdurur (Antigravity) | Pages bugün çalışıyor; yine de önce `github.io` | Opus ölçümü |
| 5 kat ölçütü | İkili dosyaya göre (Antigravity) | Telde inen boyuta göre | Opus |
| Motor koşusu | Aşama 2 tam koşu ister (Opus) | Gerekmez, çıktı üzerinde çalışır | Antigravity |

### Emre'den beklenen kararlar
1. Yeni public yayın deposu açılması ve `kronoatlas.com`un oraya taşınması (dışa dönük; önce `github.io` denemesi).
2. Telefon ölçümünü bir araç yapamazsa DevTools ile birkaç dakikalık ölçüm.
3. Aşama 0'ın başlatılması (hangi makine/oturum).

### Açık kalanlar
- Telefon ölçümü hiç yapılmadı.
- Bloklu başvuru sıkıştırması (20-25 MB) tahmin; 5 kat sınırda.
- Antigravity'nin dolgu ölçümünde hassasiyet hatası olabilir (kendi beyanı).

## EK — Antigravity İSTİŞARE PAKETİ (Antigravity'ye olduğu gibi yapıştırılır)

> **Bağlam.** "Osmanlı Tarih Atlası" (kronoatlas.com): zamanla devlet sınırlarının değiştiği statik eğitim sitesi. Sunucu/veritabanı/derleme yok; tarayıcı `data/` altındaki düz JS dosyalarını klasik `<script>` ile yükler (`window.X` global), MapLibre GL ile çizer; GitHub Pages'te yayında (`main` push = yayın). Bir elle yazılan kaynak (≈544 dosya, 39 MB: yerleşimler, olaylar, kronoloji) ve bir üretim betiği (Python, ≈11 bin satır, Voronoi "petek" motoru, tam koşu 7-8 saat) var; üretilen/paketlenen çıktı ≈362 MB, git'te toplam `data/` 560 MB, `.git` 3,5 GiB. Çalışma biçimi: birçok yapay zekâ oturumu ayrı git worktree'lerinde satır-satır diff/merge ile yazar; `main`'e tek yol bir "push kapısı" (rebase + `denetle.py` değişmez denetimleri).
> **Ölçüm (canlı site, tek soğuk-ish yükleme, Mac):** açılışta 246 JS isteği, 8,9 MB gzip aktarım (brotli yok), 48 MB decoded, DCL=load 7,9 sn, ilk boyama 3,4 sn. Açılış, harita yüklenince sonradan inen `createElement("script")` zincirleriyle, `data/dilim/` ile, perdeyle zaten parçalı/ertelenmiş.
> **Seçenekler:** (A) yalnız sunum katmanı iyileştirmesi; (B) elle kaynağı DB'ye (SQLite) taşı; (C) sunucu Postgres (GitHub Pages bedava yayını biter); Neon (sunucusuz Postgres); baştan kurulumsa: şemalı kaynak → derleme → ara DuckDB (git'e girmez) → parçalı çıktı (PMTiles/zaman dilimli).
> **Benim ön görüşüm:** A'nın kalanı + brotli + kaynak şeması (DB'siz); B/C/Neon yapılmaz; DB gerekirse yalnız git'e girmeyen türev ara katman olarak. Gerekçe: ikili DB git diff/merge düzenini bozar; yavaşlık veri boyutundan çok JS-global biçiminden ve istek sayısından; motor girdi biçimi değişirse 7-8 saatlik yeniden inşa; C bedava yayını bitirir.
> **Senden istediğim:** (1) **Karşı çık;** eksik riski, yanlış varsayımı, atladığım seçeneği bul (ör. PMTiles/FlatGeobuf/Arrow ile sunum biçimi geçişi, service worker önbelleği, Cloudflare Pages/R2). (2) Neon/Antigravity'nin kendi araçlarının A/B/C'den birine ya da "kaynak/sunum ayrımı"na gerçekte ne kattığını, maliyetini söyle. (3) Çok-ajanlı worktree düzeninde ikili ya da DB tabanlı kaynağın diff/merge sorununu nasıl çözerdin? (4) "A yeter" demem yanlışsa hangi ölçüm beni çürütür? Kısa, maddeli, kanıt/ölçüm ayrımıyla cevap ver; bilmediğine "bilmiyorum" de.


## 12. Dal toplama ve kesim planı (Claude + Antigravity, 22.12.2026, tahta M-0011…M-0014)

Ölçüm (21.12 gece): 1.963 dal; main'de görünmeyen 1.036; kaynak değiştiren iş dalı 505 (son 2 hafta 210, 1 aydan eski 270); app.js/geo_coz.js/kodla.py/yayin_paketle.py'ye dokunan 128. EMRELIC'te 2.205 commit'siz dosya ve yedeksiz 3 büyük dal (+726/+384/+353). Süreler aşağıda TAHMİN olarak işaretlidir; ölçülmedi.

**Ortak öneri (Emre'ye, ≤15 satır):**
KABUL EDİLEN
1. Aşama 0 ve 1 kesimi beklemeden başlar; Aşama 2 ve olay_id kesimden sonra gelir.
2. Eski dallar silinmez, arşiv ref'i altında dondurulur; silme Emre'nin kararı. EMRELIC'in 2.205 dosyası toplu commit edilmez, önce 3 sepete ayrılır: elle kaynak · denetim · üretilmiş/geçici. Yalnız ilk sepet kurtarılır (kasa-p317'nin 39 dosyası da böyle).
3. Kök sorun tek tek çalışan kapıdır. Çözüm toplu trendir: dosya kümeleri ayrık 10–20 dal tek geçici dalda birleşir; paketle yenile + surum_damgala + denetle + denetle_yayin en sonda bir kez koşar; patlarsa bisect bozuk dalı ayırır. Hızlanma 15–20×, TAHMİN.
İTİRAZ EDİLEN (Antigravity → plan değişti)
4. 24.12 kesim günü tutmaz: 210 dal × 12–15 dk = 42–52 saat (TAHMİN). Kesin gün, eleme raporu çıkıp ilk 2 trenin hızı ölçülünce konur; öngörü 28–30.12.
5. "Farklı dal" ölçümü sahte pozitif üretir. Eleme sırası: git cherry (patch-id) → merge-base..D diff → main'de bulunmayan kimlik/satır raporu. 270 eski dal bu rapordan geçmeden "eskime" sayılmaz.
6. Yedek normal dal (yedek-*) olarak itilmez, refs/yedek/<makine>-2212/<dal> altına itilir; dizin dosyası (makine · dal · SHA · commit sayısı · tarih) ve geri yükleme komutu yazılır. EMRELIC'in büyük dalları ve ana klasörü için ek olarak git bundle (yerel + harici).
EKLENEN
7. Ortak dosyalara (index.html, js/app.js, arac/girdi_listesi.py…) dokunan dal trene girmez, tekli şeritten geçer. Tren koşarken main kilidi KASA'dadır. Main'e tek yazıcı KASA'dır; ikinci kapı makinesi kurulmaz, MAC/HAVVA yalnız ön-denetim yapar.
8. Dalı kısa tutan kurallar: kuyruğa yalnız hızlı ön-denetimden geçen dal girer · makine başına en çok 5 açık kaynak dalı · 72 saat TTL: kuyruğa girmeyen dal refs/arsiv/'e taşınır. TTL betiği KASA'da günde bir kez koşar, ilk hafta --dry-run. Canlıya alma Emre'nin onayıyla.
9. Yeni sıra: (0) eleme + benzersiz-veri raporu → (1) refs/yedek yedeği + Aşama 0/1 (önce 128 dal içinde yayin_paketle.py'ye dokunan var mı bakılır) → (2) trenle gerçek kaynak dallarını eritme → (3) arşiv + kesim → (4) Aşama 2 + olay_id.

Emre'den beklenen kararlar: refs/yedek yedeğinin başlatılması · tren betiğinin yazılması · TTL'nin canlıya alınması · kesim günü (ilk ölçümden sonra).
