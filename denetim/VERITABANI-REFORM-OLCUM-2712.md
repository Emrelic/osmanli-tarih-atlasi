# Reform ölçümü: karar belgesine fark (27 Aralık 2026, LAB)

Bu belge yeni plan DEĞİLDİR. `VERITABANI-REFORM-KARARI-1225.md` (Emre'nin altı kararı) geçerlidir;
burada yalnız o belgede olmayan ölçüm ve farklar var. Kod, veri, motor dosyası, Pages ve `js/app.js`
değişmedi. Dal `db-analiz-1225`, taban `origin/main` `1efa2b59e`.

## Nasıl ölçüldü

- **Makine:** LAB (Windows), Chrome başsız, **canlı `https://kronoatlas.com/`**, 27.12.2026.
- **Betik:** `VERITABANI-REFORM-1225/olc.mjs`nin kopyası; yalnız Chrome yolu Windows'a, `--use-angle=metal` kaldırıldı
  (kopya depoda yok). Aynı kip: masaüstü kısmasız · telefon = 390×844, 4× işlemci kısması, 9 Mbps / 60 ms.
- **Mac ile LAB doğrudan karşılaştırılamaz** (işlemci, işletim sistemi). Bayt sayıları makineden bağımsızdır;
  süreler değildir.
- **Açılış günü:** ana tablolar sitenin varsayılan açılışı (Türkiye, 1453-05-29). ABD, Almanya, Rusya ayrı bölümde.

## Sonuçlar (soğuk ilk ziyaret)

| | 25.12 Mac, masaüstü | **27.12 LAB, masaüstü (tek koşu)** | 25.12 Mac, telefon | **27.12 LAB, telefon** |
|---|---|---|---|---|
| Aktarım | 70 MB | **24,4 MB** | 70 MB | **24,1 MB** |
| `DOMContentLoaded` | 6,4 sn | 15,8 sn | 18,3 sn | 55,4 sn (¹) |
| `load` | 17,6 sn | **18,9 sn** | 72,7 sn | 73,7 sn (¹) |
| İstek sayısı | — | 895 | — | 891 |
| JS belleği (yüklenince → 45 sn) | 350 → 361 | 240 → 269 | 348 → 367 | 231 → 271 |
| Betik süresi (yüklenince) | — | 7,6 sn | — | 21,8 sn |

(¹) Telefon koşusu, masaüstü koşusuyla AYNI ANDA aynı makinede çalıştı: süreler şişkin. İlk masaüstü koşusu da
böyle çakıştı ve `DOMContentLoaded` 25,1 / `load` 42,8 sn verdi; tek başına koşunca 15,8 / 18,9 sn. **Çakışan koşu
süre için kullanılamaz, bayt için kullanılabilir.** Telefon koşusunu tek başına tekrarlamadım.

## Karar belgesine göre farklar

1. **Bayt düştü: geçerli. Süre için karşılaştırma YOK.** Aktarım 70 → ~24 MB (−%65, her iki kipte); bayt sayısı
   makineden bağımsızdır, bu karşılaştırma geçerlidir. Süreler (25.12 Mac, 27.12 LAB) **farklı makine, işlemci ve ağda**
   ölçüldü; "süre düştü/düşmedi" denemez. Aynı makinede önce/sonra ölçümü **yapılmadı.** LAB'daki tek mutlak süre:
   masaüstü `load` 18,9 sn, betik süresi 7,6 sn; telefon (çakışan koşu) betik süresi 21,8 sn.
   **Hipotez (kanıtlanmadı):** açılış süresi bayttan çok işlemciye ve istek sayısına (~890) bağlı olabilir. Sınamak için:
   aynı makinede dolgu-öncesi sürümle (`?parca=0` yedek yolu) yan yana ölçüm. Koordinatör bunu Mac boşalınca
   Mac'te yaptıracak; LAB'da tekrarlanmaz.
2. **Karar 4 eşiği (ilk açılış 25 MB):** Türkiye açılışı için 24,1–24,4 MB, eşiğin hemen altında (pay ~0,6–0,9 MB).
   Geç açılışlı üç ülke aşağıda ölçüldü ("Geç açılışlı ülkeler"): **Almanya eşiği aşıyor (28,0 MB), ABD sınırda (25,2),
   Rusya eşiğin hemen altında (24,8).** `SONUC-DOLGU.md`nin yerel-sunucu rakamlarından (28,8 · 35,9 · 25,5) farklı
   yöntemle ölçüldüğünden birebir kıyaslanmaz.
3. **İstek sayısı ~890.** `index.html` **421 senkron `<script src>`** yüklüyor (388'i `data/`, `defer`/`async` yok;
   2'si dış CDN: maplibre-gl, polygon-clipping). Tarayıcı bunları sırayla indirip çalıştırır. Karar belgesi bayta
   odaklıdır; istek sayısı ve senkron betik zinciri hiç anılmıyor.
4. **Açılışta senkron inen kümenin yapısı** (depodaki dosyalardan, tek tek gzip-6; canlı gzip değil, ~yaklaşık):

| Küme | Dosya | Açık | gzip-6 |
|---|---|---|---|
| `paket_*` | 42 | 29,4 MB | 7,4 MB |
| `devlet_*` (`devlet_harita_ust` dahil) | 3 | 7,2 MB | 2,1 MB |
| `d_sinirlar*` | 44 | 4,5 MB | 0,84 MB |
| `kronoloji*` | 88 | 2,2 MB | 0,72 MB |
| `js/` | 30 | 1,9 MB | 0,68 MB |
| `bolge*` | 3 | 2,9 MB | 0,33 MB |
| `kisiler*` | 44 | 0,8 MB | 0,30 MB |
| `antlasma_madde*` | 54 | 0,6 MB | 0,21 MB |
| öteki (`yerlesimler*` 52, `olaylar*` 21, …) | ~114 | ~2,5 MB | ~0,5 MB |
| **Toplam** | **421** | **53,3 MB** | **13,3 MB** |

   En büyük tek dosyalar: `paket_05.js` 6,1 MB (gz 1,7) · `devlet_harita_ust.js` 6,5 MB (gz 1,6) · `paket_09` 3,7 · `paket_31` 3,4.
   Not: bunun üstüne dilim dosyaları (dp/pr/dg) ve görseller iner; toplam aktarım 24 MB'a bunlarla ulaşıyor.
5. **Ölçüm tuzağı (belgelerde yok):** `performance.getEntriesByType('resource')` varsayılan 250 kayıtta durur;
   ~890 istekli sayfada eksik sayar (bunu yaparak 10,7 MB buldum, yanlış). Doğrusu CDP `Network.loadingFinished`
   (`olc.mjs` böyle yapıyor).
6. **Windows'ta `olc.mjs` çalışmaz:** Chrome yolu ve `metal` Mac'e sabit; çıkışta geçici profil `EBUSY` verir (ölçüm
   etkilenmez, çıkış kodu 1). Küçük bir düzeltme (yol `CHROME` ortam değişkeninden) ayrı iş.

## Geç açılışlı ülkeler (canlı, telefon taklidi, soğuk ilk ziyaret; 27.12.2026, LAB)

Koordinatörün isteği (MACAIR 27 ARALIK-B). Yalnız bayt ve istek; **süre yazılmadı** (koşular tek tek, çakışmasız).
Adres `https://kronoatlas.com/?acilis=XX`. Her ülke **tek koşu**; tekrar yok, koşular arası değişim ölçülmedi.
İki bayt sütunu: **yükleme anı** (`load` olayı) ve **45 sn sonra toplam** (tembel dilimler dahil). Karar belgesi
"telefon ilk ziyareti ≤25 MB" derken hangisini kastettiğini yazmıyor; ikisi de verildi, eşiği aşanlar **kalın**.

| Ülke (açılış günü) | Yükleme anı | 45 sn sonra toplam | İstek (yükleme anı / toplam) | Başarısız istek |
|---|---|---|---|---|
| Türkiye 1453-05-29 (önceki koşu) | 23,6 MB | 24,1 MB | 849 / 891 | 0 |
| ABD 1776-07-04 | 23,9 MB | **25,2 MB** | 877 / 919 | 28 |
| Almanya 1871-01-18 | 23,8 MB | **28,0 MB** | 867 / 908 | 0 |
| Rusya 1380-09-08 | 24,6 MB | 24,8 MB | 871 / 908 | 11 |

- **25 MB'ı aşanlar (45 sn sonra toplam):** Almanya 28,0 MB (+3,0), ABD 25,2 MB (+0,2). Rusya 24,8 MB eşiğin 0,2 MB
  altında: tek koşuda bu pay gürültü içinde sayılır. **Yükleme anı ölçütüyle hiçbiri aşmıyor** (23,8–24,6 MB).
- **Yükleme anından sonra inen:** Almanya +4,2 MB (23,8 → 28,0), ABD +1,3, Rusya +0,2, Türkiye +0,5. Dosya dökümü ve
  başarısız isteklerin adresi/sebebi aşağıdaki alt bölümde.
- **Başarısız istek (ilk koşuda ABD 28, Rusya 11, Almanya 0):** hepsi iptal, sitenin kendi dosyası yok; ayrıntı aşağıda.
- Ölçüm yöntemi `olc.mjs` ile aynı (CDP `Network.loadingFinished` baytları, dış adresler dahil). `SONUC-DOLGU.md`nin
  Almanya 35,9 / ABD 28,8 / Rusya 25,5 rakamları yerel sunucudan ve başka sayaçla; **iyileşme olarak yorumlanmamalı.**

### Başarısız istekler ve yükleme sonrası inenler (ayrıntı)

Koordinatörün ikinci isteği. Aynı yöntem (telefon, soğuk, 45 sn bekleme), bu kez **her isteğin adresi, durumu ve hata
nedeni** CDP olaylarından (`requestWillBeSent` · `responseReceived` · `loadingFinished` · `loadingFailed`) kaydedildi.
**İkinci koşu** (ilk koşunun tekrarı değil, ayrı koşu); sayılar iki koşu arasında oynuyor.

**① Başarısız istekler** — ilk koşu / bu koşu: ABD 28 / 41 · Rusya 11 / 23 · Almanya 0 / 5.

| | Sonuç |
|---|---|
| Hata türü | **hepsi** `net::ERR_ABORTED`, `canceled=true`, `type=Fetch` (**iptal**; ne 404, ne zaman aşımı, ne engel) |
| Adres | **hepsi** `https://server.arcgisonline.com/ArcGIS/rest/services/World_Physical_Map/MapServer/tile/{z}/{x}/{y}`: haritanın dış taban karo servisi (ArcGIS). **Sitenin kendi dosyası yok.** |
| HTTP 4xx/5xx | **0** (üç ülkede de) |
| Yükleme sonrası mı | Hayır (`loadSonrasi=false`): yükleme sırasında başlayıp iptal edilmişler |
| Kısmen inmiş | Yanıt `200` alınıp gövde tamamlanmadan iptal edilen karo: ABD 6/41, Rusya 8/23, Almanya 5/5 |

- **Sitede eksik dosya yok** (bu üç koşuda): 4xx hiç görülmedi, iptallerin hiçbiri `/data`, `/js`, `/img` ya da `/assets`
  yolunda değil.
- **Sebep (çıkarım, doğrulanmadı):** harita açılışta kamerayı hareket ettirirken (ülkeye uçuş/yakınlaşma) görünümden
  çıkan karolar iptal ediliyor; koşular arasında sayının oynaması (ABD 28 → 41) buna uyuyor. Kamera kodu okunmadı.
- **Bayt etkisi (ölçülmedi):** iptal edilen karoların baytı sayaca girmemiş olabilir. Tamamlanan karolar 4–10 KB
  (ABD koşusunda görülen), yani 41 iptal bile birkaç yüz KB mertebesinde olurdu; **tahmin**, ölçüm değil. İlk koşudaki
  "bayt alt sınırdır" çekincesi, kaybın yalnız dış harita karolarından ibaret olması ölçüsünde daralıyor.

**② Yükleme sonrası inen dosyalar** (bu koşu; aktarılan/gzip bayt, 1 KB = 1024):

| Ülke | Yükleme anı | Sonra inen | Dosya | Neler |
|---|---|---|---|---|
| Almanya (1871-01-18) | 23,67 MB | **4,16 MB** | 40 | **hepsi `data/dilim/dp_*` (devlet gövdesi dilimi)**; `pr_` (dönem) ve `dg_` (dolgu) ~0 |
| ABD (1776-07-04) | 23,73 MB | 1,31 MB | 45 | `dp_*` 1,29 MB (13 dosya); dış karolar ~0,02 MB |
| Rusya (1380-09-08) | 24,30 MB | 0,33 MB | 41 | `dp_*` 0,33 MB (14 dosya) |

Almanya'da inen dört büyük dosya, manifestteki halka sayısı ve ham boyutla:

| Dosya | Yıl penceresi | Halka | Aktarılan | Ham (manifest) |
|---|---|---|---|---|
| `dp_0_233.js` | 1864–1871 | 3657 | 2172 KB | 3263 KB |
| `dp_0_232.js` | 1856–1863 | 2617 | 1280 KB | 2010 KB |
| `dp_1_58.js` | 1856–1887 (32 yıl) | 3488 | 333 KB | 515 KB |
| `dp_1_57.js` | 1824–1855 (32 yıl) | 2472 | 280 KB | 433 KB |

- **Mekanizma (koddan, `js/geo_coz.js` `pGerekenler`):** her katmanda (8, 32, 128, … yıllık) bakılan yılın penceresi ve bir
  öncekisi iner. 1871 için 8 yıllık katmanda 1864–1871 ve 1856–1863 pencereleri; ikisi de yoğun (Alman birliği dönemi:
  3657 + 2617 halka). Bu dosyaların `load` olayından SONRA inmesi ölçüldü; sebebi (çıkarım): `parcaGerek` sayfa hazır
  olunca çalışıyor (`geo_coz.js`te `pSayfaHazir` / `pBekleyenYil` var, o kısım okunmadı). Dosyaların açılış için zorunlu
  olup olmadığı **bilinmiyor**.
- **ABD ve Rusya'da aynı mekanizma, daha az halka** (1776: 1389 + 393; 1380: 194 + 216) ⇒ 1,3 ve 0,3 MB.
- Dolgu (`dg_*`) dilimleri üç ülkede de ihmal edilebilir boyutta (0–birkaç KB), yani dolgu dilimlemesi bu açılışlarda
  eşiği zorlamıyor; zorlayan **devlet gövdesi dilimleri**. (`SONUC-DOLGU.md`nin Almanya için işaret ettiği 8,6 MB ile
  uyumlu yön.)
- **Ölçülmeyen:** bu dilimlerin açılışta zorunlu olup olmadığı (yükleme anına çekilebilir mi); katman 0'ı 8 yerine 4 yıldan
  başlatmanın etkisi (`SONUC-DOLGU.md` ~2,5 MB hesapladı, burada ölçülmedi).

## Gerçekten kalan işler (karar belgesinde olmayanlar ya da açık olanlar)

Sıra öneridir; hiçbirine başlanmadı, hiçbiri `main`e dokunmadan başlayamaz.

1. **Yan yana ölçüm:** dolgu dilimli yol ↔ `?parca=0` yedek yolu, aynı makine, aynı betik. Sürenin bayta mı işlemciye mi bağlı olduğunun cevabı. Koordinatör Mac'te yaptıracak (LAB'da değil).
2. **Tek başına telefon koşusu** (çakışmasız) ve en az 3 koşunun ortancası; şu an tek koşu var.
3. ~~Geç açılış günleri~~ **ölçüldü** (yukarıda): Almanya 28,0 MB eşiği aşıyor, ABD 25,2 sınırda. Almanya'daki yükleme
   sonrası +4,2 MB'ın tamamı `dp_*` devlet gövdesi dilimleri (`dp_0_233` + `dp_0_232` = 3,45 MB); başarısız istekler
   dış harita karolarının iptali (sitede eksik dosya yok). Açık kalan: bu dilimlerin yükleme anına çekilip çekilemeyeceği.
4. **Açılışta gerçekten çalıştırılan betik oranı** (Chrome Coverage / `Profiler`): 388 `data/` betiğinin kaçı ilk karede
   okunuyor? Okunmayanlar tembel yüklenebilir. **Hipotez**, ölçülmedi; hangi dosyaların açılışta zorunlu olduğu
   bilinmeden bölme önerilemez.
5. **Senkron betik zinciri:** 421 betiği tek pakette birleştirmek ya da `defer`e almak; sıra bağımlılığı (`window.X`
   ad alanları) incelenmeden yapılamaz. `index.html` ve `paketle.py`/`surum_damgala.py` alanı: koordinatöre sorulmadan başlanmaz.
6. **`paket_05` / `devlet_harita_ust` ayrıştırma maliyeti** (6 MB'lık JS; telefonda betik 21,8 sn): ayrıştırma mı yoksa
   çalıştırma mı baskın, ölçülmeli. Üreticiye (`kodla.py`) dokunur; motor tuzu dosyaları değil.
7. **Karar 4 yeniden ölçümü** (karar belgesi iş sırası 5): bu belge onun ilk adımıdır; eşik hâlâ aşılmadı.
8. **Pages geçişi** (karar belgesi iş sırası 2): Emre'nin ayrı onayı.
9. **Gerçek telefon / yavaş 4G** ölçümü: karar belgesinde de ölçülmeyenler arasında.
10. **`olc.mjs` taşınabilirliği** (madde 6 yukarıda): küçük, ayrı iş.

## Ölçülmeyenler (bu belgede de)

Gerçek telefon · 3G/4G · öteki ülkelerin açılış günleri (yalnız TR, ABD, DE, RU ölçüldü, her biri tek koşu) ·
dolgu-öncesi yol ile yan yana · tek başına telefon koşusu (TR) ·
Mac ↔ LAB arası işlemci farkı (süre kıyası kaba) · dilim dosyalarının gerçek boyutu.

Ham çıktılar (bu oturumun scratchpad'inde, depoda değil): masaüstü çakışan koşu `"dclSn":25.1,"loadSn":42.8,"loadMB":24.5`;
masaüstü tek koşu `"fcpSn":1.3,"dclSn":15.8,"loadSn":18.9,"loadMB":24.4,"loadIstek":861,"toplamMB":24.4,"toplamIstek":895`;
telefon (çakışan) `"fcpSn":2.5,"dclSn":55.4,"loadSn":73.7,"loadMB":23.6,"loadIstek":849,"toplamMB":24.1,"toplamIstek":891`.
