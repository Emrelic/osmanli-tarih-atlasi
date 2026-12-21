# B dolgu — "tek devletle kapalı iç boşluk" kuralı: tasarım (21.12.2026)

Kaynak: post-it #348-#351; Emre kararı (21.12.2026, CLAUDE.md "Çöl/bozkır/ıssız alan sahipliği" ③, KASA dalı
`claude/kasa-vekil-mac-1220-50aa3f`, henüz `main`de değil). Kod DEĞİŞTİRİLMEDİ (gerekçe §5).

## 1. Bugünkü kapsam (`arac/dolgu.py`, KURAL_SURUM `dolgu-kural-5`)
- Kapanış yarıçapı `r = UFUK_GUN × 40,32 / 2 = 201,6 km` (`:115-122`); kapanış **2r = 403 km**'den dar boşluğu kapatır.
  Gerekçe (Emre 18 Ekim 2026 b/d/e, `denetim/YAMA-TASARIMI-5GUN-B-1118.md`): "en çok 400 km ya da 5/7/10 günlük
  yürüyüş"; 10 gün × 8 sa × 5,04 km/sa = 403 km. Yani eşik **iki sınırdan da ≤ 5 gün** demektir — `CLAUDE.md` ②'deki
  "~5 günlük menzil" ile **aynı ilke**: boşluktaki her nokta bir gövdeye ≤ 201,6 km.
- Koridor (`_koridor_kirp`) ve deniz kuralı (`DENIZ_YARICAP_KM=50`) yarımada/dar kara için ayrı daraltır.
- **Devlet-içi delik zaten boyuttan bağımsız kapanır** (`DELIK_KURALI`, `_delik_talebi` `:1629`; 1118 karar 8): bir
  devletin gövdesinin İÇ HALKASI, içinde başka gövde ya da kabile/devletsiz yerleşim (`engel`) yoksa dolar.
- **Açık kalan:** boşluk gövdenin iç halkası DEĞİLSE — yani halka **kıyı/deniz** ya da **başka bir boşlukla** kapanıyorsa
  (Taymır/Yakutya: Rusya + Kuzey Buz Denizi; Orta Sibirya) — ne kapanış (403 km'den geniş) ne delik kuralı yakalar.

## 2. Tasarım: "kapalı bileşen" kuralı (KBK)
Kesit başına (tek tarih), `kara − ∪(bütün gövdeler)` bileşenleri `C_k` (≥ `ESIK_KM2`):
1. **Komşu kümesi** `N(C)` = `C`yi 0,05° (≈5 km) tamponla kesen gövdelerin devletleri. Kıyı/deniz kara maskesinin kenarı:
   komşu sayılmaz.
2. **Kapsam:** `N(C) == {i}` ve `C` sahnedeki `engel` (kabile/devletsiz yerleşim) ile kesişmiyor ⇒ `C` devlet `i`nin
   talebine eklenir (delik talebiyle aynı yoldan: `t = t ∪ KBK_i`; sonraki duvar/paylaşım adımları aynen işler).
   `|N| ≥ 2` ise KBK UYGULANMAZ (o iş mevcut paylaşım + hat verisi: Moğolistan–Çin–Rusya, Gobi).
3. **Çöl/bozkır çatışmasının çözümü — ölçüt `BELGELI`** (çatışma yalnız burada; ① ile ② aynı bileşende birleşmez):
   - **Belgeli çağ** = tarih ≥ `MOTOR_DOLGU_BELGELI_GUN` (öneri **1884-01-01**: Berlin Konferansı; Pekin 1860/Aygun 1858,
     Kyakhta 1727 Rus-Çin hattı ayrı tutulur → bölge-bazlı genişletme `BORC`ta) ve `C` Rusya/Çin/Fransız-İngiliz-İtalyan-
     Osmanlı gibi **antlaşmalı sınıfa** (`SINIR_KISIT_SINIF=C,D,E,F` hatlı) bağlı ⇒ **tamamı boyanır** (① ve ③ uyumlu:
     belgeli çağda "boş kalsın" geçersiz).
   - **Belgesiz çağ** (tarih < eşik ya da hat yok) ⇒ KBK talebi **`g_i ⊕ r`** (r = 201,6 km = 5 gün) ile kırpılır:
     `C ∩ buffer(g_i, r)`. Ötesi **boş kalır** (②). Kırpılan kısım ayrı bileşen olarak ölçülür, `bos:` beyanıyla yazılır.
   - Böylece 403 km kuralı değişmez; yalnız "tek komşulu, kapalı" bileşende belgeli çağda üst sınır kalkar.
   - Çöl yokluğu `engel` (kabile) ile korunur: Sahra'da belgesiz devirde yerleşim/kabile varsa zaten delik/KBK atlanır.
4. **Beyan:** KBK parçası `cins:"kapali-bosluk"` ile yazılır (haritada "beyanlı yaklaşıklık" gösterimi); ham ucu `kaynak:`'a
   "tek devletle kapalı; belgeli çağ" cümlesi.

## 3. 1914 vakaları (tasarıma göre sınıflandırma — km² ÖLÇÜLMEDİ, §6)
| Not | Alan | Komşu | KBK |
|---|---|---|---|
| #350 (4 bölge), #351 | Orta Sibirya/Taymır/Yakutya/Kamçatka iç boşlukları | yalnız Rusya (+kıyı) | **KAPSAMDA** — 1914 ≥ 1884 belgeli ⇒ tamamı Rusya. Rusya'nın bu bölgeye hukukî egemenliği 1858/1860 ve çarlık ukazlarıyla belgeli (kaynak: TDV "Rusya" / akademik; `kaynak:` yazılır). `engel`: "Yakut toprakları (Orta Lena)" ve "Kamçatka (İtelmen toprakları)" **devletsiz yerleşim** olarak bileşeni engeller ⇒ önce o noktaların `bos:`/tabi durumu (Rusya himayesi/fethi tarihi) kaynakla netleşmeli, aksi KBK bu iki bileşende atlanır. |
| #348 | Moğolistan/Gobi | Bogd Hanlık + Çin Cum. + Rusya (Tuva) | **KAPSAM DIŞI** (`\|N\| ≥ 2`). Boşluğun sebebi: Bogd Hanlık–Çin hattı verisi yok + Kızıl (Belotsarsk) sahipsiz (Tuva Rus himayesi 17.04.1914). Çare: hat verisi (`d_sinirlar_1914`) + yerleşim; borç. |
| #349 | Doğu Fengtian/Jiandao | Çin + Japon Kore'si (+ Rusya) | **KAPSAM DIŞI** (`\|N\| ≥ 2`; yerleşim kaydı yok: Tonghua/Ji'an/Linjiang/Yanji/Antu/Hunchun adayları kaynaksız). Önce kaynaklı yerleşim (1909 Jiandao Sözleşmesi), sonra A. |

Not: "kesikli çizgi → düz çizgi" (#349) bir **gösterim** sorusu; boşluk kapanınca beyanlı kenar (kesikli) ile iç çizgi (düz)
ayrımı kendiliğinden düzelir; ayrıca hat verisi eksikliği ayrı (borç).

## 4. Koşu / önbellek etkisi (KOSU-YAYIN.md okundu)
- Dolgu çıktısı değişir ⇒ **MAC'te tam koşu (7-8 sa) şart**, görünürlük yalnız koşudan sonra. Koşuyu YALNIZ Emre emreder.
- `dolgu.py` tuz dosyası DEĞİL (tuz: `uret_petek.py` `renkler.py` `girdi.py` `motor_onbellek.py`); fakat dolgu önbelleği
  kendi tuzuna sahip: `KURAL_SURUM` **`dolgu-kural-6`**'ya çıkar, `_KURAL`'a `"kbk"` anahtarı girer, yeni işlevler
  `_DEVLET_ADLAR`'a eklenir (listede olmayan ad koşuyu başta durdurur).
- **Önbellek anahtarı KRİTİK:** devlet sonucu YEREL anahtarlı (`_ctx_oz`/`_engel_yerel_oz`: kb·kt·delik komşuları).
  KBK `C`'nin komşu kümesini küresel okur ⇒ anahtara `C`nin komşu özeti (devlet kimlikleri + `C` özeti) EKLENMELİ; eklenmezse
  başka devletin gövdesi değişince eski sonuç bayat kalır (sessiz hata).

## 5. Neden kod bu oturumda yazılmadı
Doğru uygulama = kesit başına küresel bileşen hesabı + `_ctx_oz` anahtar genişletmesi + `_DEVLET_ADLAR` + KURAL_SURUM;
doğrulaması (bayat anahtar yok, çakışma yok, Rusya ~1M km² dolum süresi) 1914 kesitinin gövdeleriyle koşu gerektirir; bu
makinede üretilmiş gövde (`devletler_harita.js`) tazesi yok (ana ağaçtaki Kasım 29'dan). Doğrulanmamış kodun önbellek
anahtarına dokunması, tam koşuyu sessizce bozabilir. Küçük/gerekçeli değişiklik ölçütüne uymaz.

## 6. Ölçülmedi / bir sonraki adım
- Bileşen sayıları/km² (1914): taze gövde yok ⇒ ölçülmedi. Öneri: koşu makinesinde `kesit_dolgu` çıktısına
  `kara − ∪gövdeler` bileşen-komşu tablosu üreten salt-okur betik (`denetim/ARAC-KBK-OLC-*.py`) koşulsun, sonra uygula.
- Belgeli çağ eşiği: **1884 (Berlin Konferansı), Emre itirazına açık varsayılan** (KASA vekili, 21.12.2026). İtiraz gelirse değişir; Kyakhta 1727 / Aygun-Pekin 1858-60 için bölge istisnası ayrıca açıktır. CLAUDE.md'ye kural olarak YAZILMADI (Emre kararı gerekir).
