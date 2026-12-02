# Yeni dolgu kodunun HAVVA ölçümü (02.12.2026, 19:05–19:56)

Ölçen: HAVVA oturumu (ölçüm tezgâhı; motor ve dolgu dosyasına yazmaz). Makine: HAVVA, mesai dışı,
süreçler düşük öncelikte. Ölçülen kod: `origin/claude/motor-4-kusur-1130` (a9a6475de), ayrı salt okunur
kopya `C:\atlas-olcum-dolgu-yeni`. Karşılaştırma tabanı: 30.11 ölçümü (`MACBOOK-DENEME-1129.md`, eski kod).

Etiketler: [ÖLÇÜLDÜ] bu ölçümde okundu · [KOD] koddan okundu · [TAHMİN] ölçülmedi.

## 1. Ne koştu

Aynı komut iki kez, her biri yeni boş önbellekle, ortamda hiçbir `MOTOR_*` / `DOLGU_*` bayrağı yok
(yalnız `MOTOR_ONBELLEK_DIZIN`):

```
py -B arac/dolgu.py --anlik C:\atlas-mac-tasima\_dolgu_anlik --cikti <dosya> --kesit 400 --isci 4 --blok 20
```

Girdi: 28.11 koşusunun anlık görüntüsü (11.962 aralık; ilk 400 kesit = MÖ 11999 … MS 581).
Betik: `dolgu_aksam_olcum_1202.py` (bellek 5 sn'de bir, süreç ağacının özel belleği).

| | eski kod (30.11) | yeni kod (02.12) |
|---|---|---|
| `dolgu.py` sha256 | 7834de23…3ca1 | 15678c53…ac4e |
| kural sürümü [KOD] | (önceki) | `dolgu-kural-5` |
| çıkış kodu | 0 / 0 | 0 / 0 |
| süre (iki koşu) | 973 / 990 sn | **1.558 / 1.518 sn** |
| dilim sürelerinin toplamı (iş) | 3.454 / 3.538 sn | **4.528 / 4.497 sn** |
| devlet hesabı | 1.361 / 1.356 | 1.348 / 1.348 |
| kapanış hesabı | 615 / 618 | 611 / 610 |
| işçi özel tepe | 1,9–2,2 GB | 1,95–1,98 GB |
| işçi belleği toplamı (günlükteki en yüksek) | 6,2 GB | 6,2 GB |
| süreç ağacı eşzamanlı tepe | (ayrı ölçülmedi) | 7,34 / 7,41 GB |
| çıktı boyutu | 5.922.825 bayt | 4.773.148 bayt |
| çıktı sha256 | 61d80df7…2545 (iki koşu aynı) | 846df2c4…11e4 (iki koşu aynı) |
| kayıt | 5.857 | 4.546 |
| boşluk / koridor / paylaşım kaydı | 3.055 / 42 / 2.760 | 3.026 / 63 / 1.457 |

Tam özetler: yeni `846df2c4ede3a8991305901880a8039adaed74297c10207981b40df17c2011e4`, eski
`61d80df785f38fa88e81f4133361db2ba086d1c0643576866c008a3270b92545`.

## 2. Sonuçlar

**a) Yinelenebilirlik [ÖLÇÜLDÜ]:** yeni kod iki bağımsız koşuda bit bit aynı çıktıyı verdi. Bu özet,
Mac'in aynı komutla üreteceği çıktının karşılaştırma tabanıdır (eski özet artık geçerli değil: kural değişti).

**b) Kabul sayaçları [ÖLÇÜLDÜ]:** DUVAR aşan 0 parça / 0 km² · ÇAKIŞMA 0 çift / 0 km² · SESSİZ YUTMA 0 ·
çıkış kodu 0 (6 = kabul dışı değil). Duvar ve ızgara bu görüntüde boş (sürtünmeli 0 / Voronoi 0 sayacı
ezberden gelen hesaplarda sayılmadığı için okunamıyor).

**c) Bağımsız örtüşme ölçümü [ÖLÇÜLDÜ]** (`dolgu_cikti_kiyas_1202.py`; `dolgu.py`yi çağırmaz, çıktı
dosyasını okur; 41 örnek tarih, alanlar yaklaşık):

| | eski çıktı | yeni çıktı |
|---|---|---|
| dolgu × dolgu örtüşme (≥ 1 km²) | 10.487 çift | 98 çift |
| örtüşen alan (çiftlerin toplamı) | 87,4 milyon km² | 912 km² |
| içe tampondan (0,015°) sonra kalan | 10.394 çift | **0 çift** |
| farklı devletler arasında | 8.610 çift | 43 çift / 282 km² (hepsi kırıntı) |
| paylaşım alanı (41 tarih toplamı) | 31,8 milyon km² | 12,1 milyon km² |
| boşluk alanı | 49,4 milyon km² | 49,3 milyon km² |
| koridor alanı | 1,15 milyon km² | 1,24 milyon km² |

Eski kodun üst üste boyadığı paylaşım (kusur ④) yeni çıktıda kalmamış; kalan 98 çiftin en büyüğü
45 km² ve hiçbiri sadeleştirme payından kalın değil. Kodun kendi "ÇAKIŞMA 0" sayacı bağımsız ölçümle tutuyor.

**d) Bellek [ÖLÇÜLDÜ]:** eski kodla aynı düzeyde (işçi başına ≤ 2,0 GB, dört işçi + ana süreç eşzamanlı
7,4 GB). Dolgu belleği yeni kodla artmamış.

**e) Hız [ÖLÇÜLDÜ]: yeni kod bu örnekte daha yavaş.** Duvar saati 1,58 kat (973 → 1.538 sn); yapılan iş
(dilim sürelerinin toplamı) 1,29 kat. Duvar saatindeki fazlalık, en ağır dilimin (kesit 241–260, 1.432 sn)
tek işçide kuyruk bırakmasından; tam koşuda (binlerce dilim) belirleyici olan 1,29'dur.

Yavaşlama her yerde değil, ağır dilimlerde (`dolgu_dilim_kiyas_1202.py`):

| dilim | kesit | tarih | eski sn | yeni sn | oran |
|---|---|---|---|---|---|
| 1–11 | 1–220 | MÖ 11999 … ~MÖ 200 | 539 / 493 | 467 / 457 | 0,90 |
| 12 | 221–240 | MÖ 166 … MÖ 63 | 328 / 339 | 604 / 607 | 1,82 |
| 13 | 241–260 | MÖ 62 … MS 5 | 818 / 840 | 1.432 / 1.397 | 1,71 |
| 14 | 261–280 | MS 9 … 132 | 583 / 630 | 702 / 702 | 1,16 |
| 15–16 | 281–320 | | 256 / 264 | 225 / 225 | 0,87 |
| 17 | 321–340 | MS 386 … 440 | 252 / 269 | 343 / 344 | 1,32 |
| 18 | 341–360 | | 287 / 312 | 273 / 275 | 0,91 |
| 19 | 361–380 | MS 502 … 544 | 151 / 162 | 209 / 206 | 1,32 |
| 20 | 381–400 | MS 546 … 581 | 241 / 228 | 273 / 283 | 1,19 |

Hafif dilimlerde yeni kod %10 hızlı; yavaşlama büyük gövdeli devletlerin olduğu dilimlerde.
Günlükteki `[yavas]` satırları: eski kodda 20 sn'yi aşan devlet hesabı yok (hepsi kapanış, 1.037 sn);
yeni kodda `roma-imp` devlet hesabı tek başına 22–28 sn ve 13 kez (toplam ~300 sn), dökümü
"çekişme 3–7 · cins 7–11 · **kalan 9–16 sn**". "Kalan" kovası [KOD] `_devlet_hesap` içinde çekişme ve cins
dışında geçen süre; yeni paylaşım (`_paylas_hucre`) ve duvarın bölmeden önce uygulanması bu kovaya düşer.
Kapanış süresi ise azalmış (1.037 → 889 sn).

**Tam koşuya etkisi [TAHMİN]:** bu örnek MS 581'de bitiyor; devlet sayısının arttığı sonraki dönemlerde
oran ölçülmedi. Aynı oran sürerse Mac'te dolgu için verdiğim 10–16 saat tahmini 13–21 saate çıkar.

## 3. Bulunamayan / ölçülmeyen

- Yavaşlamanın hangi fonksiyonda olduğu: profil koşusu 02.12 19:58'de başladı (eski ve yeni kod, ilk 240
  kesit, tek süreç, cProfile); sonucu §4'e eklenecek.
- MS 581 sonrası dönemlerde hız oranı (ölçülmedi; tam dolgu koşusu ister).
- Duvarlı ve ızgaralı kesitlerde yeni paylaşım: bu görüntüde sayaçlar 0 okunuyor; ızgaranın gerçekten
  kullanılıp kullanılmadığı bu çıktıdan ayırt edilemiyor.
- Mac–HAVVA eşitliği: Mac aynı komutu koşturup özetini yazınca kapanır (taban: 846df2c4…11e4).

## 4. Profil (eklenecek)
