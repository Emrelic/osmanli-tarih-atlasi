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
- **Açılış günü:** sitenin varsayılan açılışı (tek gün). Başka açılış günleri ölçülmedi.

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
2. **Karar 4 eşiği (ilk açılış 25 MB):** bu açılış günü için 24,1–24,4 MB, eşiğin hemen altında; payı ~0,6–0,9 MB.
   `SONUC-DOLGU.md`deki geç açılışlı ülkeler (ABD 28,8 · Almanya 35,9 · Rusya 25,5 MB) bugün **yeniden ölçülmedi**; o
   rakamlar yerel sunucudandı, ABD/Almanya/Rusya için kabul ölçütü (a) hâlâ açık sayılmalı.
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

## Gerçekten kalan işler (karar belgesinde olmayanlar ya da açık olanlar)

Sıra öneridir; hiçbirine başlanmadı, hiçbiri `main`e dokunmadan başlayamaz.

1. **Yan yana ölçüm:** dolgu dilimli yol ↔ `?parca=0` yedek yolu, aynı makine, aynı betik. Sürenin bayta mı işlemciye mi bağlı olduğunun cevabı. Koordinatör Mac'te yaptıracak (LAB'da değil).
2. **Tek başına telefon koşusu** (çakışmasız) ve en az 3 koşunun ortancası; şu an tek koşu var.
3. **Geç açılış günleri** (ABD 1776, Almanya 1871, Rusya 1380) canlıda; karar 2'nin kabul ölçütü (a).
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

Gerçek telefon · 3G/4G · geç açılış günleri · dolgu-öncesi yol ile yan yana · tek başına telefon koşusu ·
Mac ↔ LAB arası işlemci farkı (süre kıyası kaba) · dilim dosyalarının gerçek boyutu.

Ham çıktılar (bu oturumun scratchpad'inde, depoda değil): masaüstü çakışan koşu `"dclSn":25.1,"loadSn":42.8,"loadMB":24.5`;
masaüstü tek koşu `"fcpSn":1.3,"dclSn":15.8,"loadSn":18.9,"loadMB":24.4,"loadIstek":861,"toplamMB":24.4,"toplamIstek":895`;
telefon (çakışan) `"fcpSn":2.5,"dclSn":55.4,"loadSn":73.7,"loadMB":23.6,"loadIstek":849,"toplamMB":24.1,"toplamIstek":891`.
