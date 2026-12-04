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

- MS 581 sonrası dönemlerde hız oranı (ölçülmedi; tam dolgu koşusu ister).
- Duvarlı kesitlerde yeni kod: bu örnekte duvar hiç devreye girmedi (§4 yan bulgular); `--kesit` yalnız
  ilk N kesiti aldığı için geç dönem kesitleri bu yolla sınanamıyor.
- Mac–HAVVA eşitliği: Mac aynı komutu koşturup özetini yazınca kapanır (taban: 846df2c4…11e4).

## 4. Profil: yavaşlama nerede (02.12 19:58–20:17) [ÖLÇÜLDÜ]

Eski ve yeni kod yan yana, ilk 240 kesit, **tek süreç**, cProfile altında, her biri boş önbellekle
(`dolgu_profil_1202.py`; döküm `dolgu_profil_dokum_1202.py`). İkisi de 701 devlet hesabı ve 328 kapanış
hesabı yaptı; yani iş miktarı aynı, fark hesabın kendisinde.

| | eski | yeni | fark |
|---|---|---|---|
| toplam | 709 sn | 1.139 sn | **+429 sn (1,61 kat)** |
| kapanış (`_talep`) | 450 sn | 452 sn | 0 |
| devlet hesabı (`_devlet_hesap`, 701 çağrı) | 245 sn | 670 sn | **+425 sn** |

Fazladan sürenin tamamı `_devlet_hesap` içinde. İçindeki döküm:

| `_devlet_hesap` içinde | eski | yeni | fark | not |
|---|---|---|---|---|
| gövdedeki doğrudan kesişim / fark işlemleri | 140 sn | 407 sn | **+268** | kesişim çağrısı 6.312 → 22.323, fark çağrısı 3.155 → 8.684 (bütün süreçte) |
| `_delik_talebi` | 16 sn (701 çağrı) | 105 sn (929 çağrı) | **+90** | kara maskesi `kes` 115 → 343 çağrı (15 → 104 sn) |
| paylaşım | 25 sn (`_paylas`, 1.702) | 84 sn (`_paylas_hucre`, 3.849) | **+58** | içinde: `_en_yakin_govde` 32 sn, rasterio ortam kurulumu 21 sn, `shapes` 16 sn, maske 13 sn |
| `_cins` | 3 sn | 19 sn | +16 | yeni `_agiz` 17 sn |
| `unary_union` (doğrudan) | 48 sn | 35 sn | −13 | |

Koddan okunan karşılıkları [KOD] (`dolgu.py`, a9a6475de):

1. **+268 sn — yüzlere ayırma döngüsü (satır 1239–1256).** Her aday `j` için her yüz `G`, adayın **bütün**
   talebiyle (`c` = `ham[j]` ∪ delik talebi; büyük devlette yüz binlerce km²) kesiştirilip farkı alınıyor.
   `c` önce `t`ye (hesaplanan devletin kendi talebine) kırpılmıyor; işlem maliyeti yüzün değil adayın
   büyüklüğüyle ölçekleniyor. Roma gibi büyük devlet aday olduğunda komşularının hepsi bu bedeli ödüyor.
2. **+90 sn — adayın delik talebi (satır 1218–1228).** Her devlet, her adayının delik talebini yeniden
   hesaplıyor (228 ek çağrı); her biri kara maskesi kesimine (`kes`, ortalama 0,37 sn) giriyor. Aynı adayın
   delik talebi aynı kesitte ve komşu kesitlerde tekrar tekrar hesaplanıyor; ezber yok.
3. **+58 sn — `_paylas_hucre` (satır 1482).** Çağrı başına 22 ms; bunun 5 ms'si her çağrıda rasterio
   ortamının yeniden kurulması (`env.py defenv`, 23.094 kez, 14 sn), 8 ms'si `_en_yakin_govde`
   (her çağrıda ağaç kurup en yakın sorgusu).
4. **+16 sn — `_agiz`** (talebin dış sınırında ağız araması; yeni).

Bunlar ölçüm ve koddan okuma; düzeltme önerisi değil karar da değil. Kod sahibi (Mac "Motor düzeltmeleri"
oturumu) için aday yerler: (1) `c`yi döngüden önce bir kez `t`ye kırpmak, (2) adayın delik talebini
gövde özetiyle ezberlemek, (3) rasterio ortamını süreç başına bir kez açmak. Üçü de sonucu değiştirmemeli;
değiştirmediği §1'deki özetle (846df2c4…11e4) sınanır. Tahminî kazanç bu örnekte fazlalığın çoğu
(429 sn'nin ~350'si) [TAHMİN, uygulanmadı].

**Yan bulgular [ÖLÇÜLDÜ]:**
- Tek süreçli koşuda paylaşım sayacı okunuyor: yeni kod 3.849 paylaşımın hepsini sürtünmeli ızgarayla
  yaptı (Voronoi'ye düşen 0); eski kodda 1.488 sürtünmeli, 214 Voronoi'ye düşmüştü. §3'teki "ızgara
  kullanılıyor mu" sorusu kapandı.
- "Duvarın kestiği 0 km²": bu dönemde (MÖ 11999 – MÖ 63) antlaşma hattı yok; **duvar kuralı bu örnekte hiç
  sınanmadı.** Kusur ②'nin (duvar aşımı) kapandığı bu ölçümle söylenemez.
- Devlet-içi delik sayacı iki kodda aynı: 115 devlet-kesit / 730 km².

## 5. 4 işçi = tek süreç (02.12 23:22–23:36) [ÖLÇÜLDÜ]

Yeni kod (a9a6475de), ilk 240 kesit, boş önbellek, bayraksız: 4 işçili koşunun çıktısı tek süreçli koşunun
(§4'teki profil koşusu) çıktısıyla **bit bit aynı** — ikisi de sha256
`97e55f1450b688a84f17f212ac1884206eb64213070f39199a80a9d352257dfe`. 4 işçi 822 sn (düşük öncelik), çıkış 0.
İşçi sayısı çıktıyı değiştirmiyor (`dolgu_cok_tek_esitlik_1202.py`).

## 6. Hız düzeltmeli kod `f9b0ce5ed` (02.12 23:36 – 03.12 00:56) [ÖLÇÜLDÜ]

Boş önbellek, bayraksız, düşük öncelik. `dolgu_f9b0_olcum_1202.py`, `dolgu_f9b0_kirpmasiz_1202.py`,
`dolgu_f9b0_tekrar_1202.py`; günlükler `C:\atlas-mac-tasima-is\f9b0_*.log` (HAVVA, repoda değil).

| | eski kod | `a9a6475de` | `f9b0ce5ed` |
|---|---|---|---|
| 400 kesit, 4 işçi | 973 sn | 1.558 sn | 967 sn |
| 240 kesit, tek süreç (cProfile) | 709 sn | 1.139 sn | 806 sn |
| devlet hesabı (240 kesit) | 245 sn | 670 sn | 302 sn |

- **Özet eski tabanı tutmadı:** 400 kesit `7589e3b26d5d51b01945c853e5dfcd931f69cb307ea07ea0f90a5748768a5a6f`
  (taban `846df2c4…11e4`). Kayıt sayısı ve tür dağılımı aynı (4.546); 1.685 kayıt anahtarından 3'ünün geometrisi
  farklı (Vizigot boşluğu 476–480: 5,37 km²; iki Likya Birliği paylaşımı toplam 0,02 km²) — bu satır "Koşu kodu
  analizi" oturumunun raporundan aktarıldı, burada yeniden ölçülmedi.
- **Farkın nedeni kanıtlandı:** aynı kod, yalnız `clip_by_rect` devre dışı (PYTHONPATH'teki `sitecustomize`,
  yama etkisi sınandı), 400 kesit 4 işçi → `846df2c4…11e4` ile **aynı** (1.505 sn). Fark yalnız rakip talebinin
  kutuya kırpılmasından geliyor.
- **Yinelenebilir:** 400 kesit ikinci koşu `7589e3b2…5a6f` (aynı); 240 kesit 4 işçi = tek süreç
  `a36db2222aae11a653052a2fae7d2ee60df91a4959c5b71183cff36edad8ac54` (aynı).
- İşçi başına özel bellek tepesi 1,9–2,0 GB; ağaç toplamı 7,58 GB (4 işçi).
- **Karar kod sahibinde (açık):** `7589e3b2` yeni taban mı sayılacak, yoksa kırpma bit bit eşit olacak biçimde
  mi değiştirilecek.
