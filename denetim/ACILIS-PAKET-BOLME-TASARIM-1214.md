# ACILIS-PAKET-BOLME-TASARIM-1214 — paketleri "açılış çekirdeği" + "sonradan" diye ikiye bölme

Durum: TASARIM, uygulanmadı. Karar Emre'nin. Önkoşul rapor: `ACILIS-HIZI-1214.md` (preload düzeltmesi, dal
`claude/acilis-hizi-1214-215f86`). Bu belgedeki "ölçüldü" yalnız o raporda ya da aşağıdaki komutla çıkan sayıdır;
gerisi **tahmin** diye işaretli.

## 1) Bugünkü durum (ölçüldü: `index.html` + dosya boyutları, 14 Aralık)

- 293 parser-engelleyici `<script src>`: **app.js'ten ÖNCE 213 dosya / 40 MB, SONRA 79 dosya / 3 MB**; app.js 1 MB.
- App öncesi: `paket_*` 38 dosya 26 MB · `devlet_harita_ust.js` 6,0 MB · `bolge_pencere.js` 2,9 MB ·
  `donemler_ust.js` 1,5 MB · `donemler_on.js` · kronoloji_* 68 dosya 1,7 MB · kisi_* 42 dosya 0,8 MB.
- App sonrası: `paket_28` (2,3 MB, d_sinirlar_*), `paket_29`, 54 × `antlasma_madde_*` (0,6 MB), d_katman/rotus/gezinme…
- Açılışta ilk kare için neyin gerektiği ölçülmedi: harita `load` olayı app.js'in her şeyi görmesini bekliyor.
- Tarihçe: paketleme (29 Eylül) aynı sorunu (istek sayısı × gecikme) 279 → ~45 etikete indirerek çözmüştü; o gün
  ayrıştırma ölçüldü: 116 MB veri = 633 ms (paketle.py başlığı). Yani **baytlar/ayrıştırma ucuz, gecikme pahalı**.
  Preload düzeltmesi aynı kazancı (paralel indirme) paket yapısına dokunmadan verdi (45 → 11 sn).

## 2) Neden hâlâ bölmek? (ve neden belki gerekmez)

Preload sonrası kalan ~9–11 sn'nin kaynağı **ayrıştırılmadı**: ağ bitince (sıcak önbellekte bile) ~7 sn ana iş
parçacığı dolu. Eski ölçüm (633 ms/116 MB) bununla çelişiyor; ya JS çalıştırma (veri üstü kurulum: dizin kurma,
yerleşim/petek indeksleri) ya app.js başlatma pahalı. **Bölmenin kazancı bu ayrımın sonucuna bağlıdır; önce ölç
(Faz 0).** Tahmin: çalıştırma ağırlıklıysa bölme kazandırır (erteleneni hiç çalıştırmazsın); yalnız ayrıştırma
ise kazanç küçük.

## 3) Faz 0 — ölç (token bedeli küçük, bölmeden ÖNCE şart)

Gecikmeli yerel sunucu (190 ms) + sıcak önbellek, yerleşik tarayıcı:
1. `PerformanceObserver({type:"longtask"})` + `performance.measure` ile her `<script>`'in yürütme süresi
   (betik sonlarına geçici `performance.mark` ya da DevTools Performance kaydı; çalışma kopyasında, commit'siz).
2. Şunu doldur: [ağ] [ayrıştırma+yürütme, dosya başına ilk 15] [app.js init] [ilk kare].
3. Karar kuralı: **ilk 15 dosya yürütme toplamının ≥ %50'si ertelenebilir adaylardaysa** (bkz. 4) Faz 1'e geç;
   değilse bölme YAPMA, sorun app.js başlatmadadır (ayrı iş: başlatmayı bölmek).

## 4) Aday ayrımı (HİPOTEZ — okuyan kodla doğrulanmadan taşınmaz)

| Sınıf | Dosyalar | Gerekçe | Risk |
|---|---|---|---|
| ÇEKİRDEK (ilk kare) | devletler, donemler_on, padisahlar, kronoloji_sinir*/olaylar* (Değişmez 2 evreni), sehirler, yerlesimler*, app.js, acilis_* | açılış günü (Osmanlı 1281 / ülke maddesi) bunları çizer | — |
| SONRA, veri (zaten lazy emsali var) | `devlet_harita_ust`, `donemler_ust`, `bolge_pencere`, d_sinirlar_* (paket_28/29), antlasma_madde_*, kisi_* ikincil | "ust" = açılış gününden uzak dönemler; `_petekGovdeYukle`/`dolguVerisiYukle`/`altlikYukle` aynı kalıpla halen tembel yüklüyor | `donemler_on.js` yorumu: **ölçülmüş SESSİZ VERİ KAYBI** vakası — dönem sırası/ön-üst ayrımı bozulursa gün atlar |
| SONRA, UI | ceviri_*, ek okuma kartları, ikincil kronolojiler, album/tanitim/gelistirici, ziyaret | ilk çizimde görünmez | dil değişimi/arama: boş veri gösterir |

## 5) Faz 1 — uygulama biçimi (en güvenli yol)

1. `paketle.py`ya ikinci çıktı sınıfı: `paket_*` (çekirdek) + `paket_g_*` (geç). Sıra korunumu kuralı AYNI
   ("\n;\n" ayracı). `paket_kunye.json` iki küme sha256'sını tutar; `sina` iki kümeyi de sınar.
2. `index.html`: çekirdek etiketleri senkron kalır; geç paketler `<script src async>` DEĞİL, **tek bir yükleyici**
   (`js/gec_yukle.js`) ile `atlas-hazir` + `requestIdleCallback` sonrası SIRAYLA eklenir (sıra bağımlılığı).
   Yükleyici bitince `window.dispatchEvent(new Event("atlas-gec-veri"))`.
3. Tüketiciler (her biri açık denetimli): geç veri henüz yokken `guncelle()` eksik veriyi **boş/yaklaşık
   göstermez**; ya perde `atlas-gec-veri`ye kadar tutulur (basit, yavaş) ya da ilgili katman `gec-veri` olayında
   yeniden çizilir (hızlı, riskli). Öneri: önce basit sürüm, sonra Faz 2.
4. `?v=` damgası + preload bloğu `surum_damgala.py` içinde zaten otomatik (geç paketler preload'a GİRMEZ,
   yoksa kazanç kaybolur: yükleyici kendi `link rel=preload as=script` ya da prefetch'ini kullanır).
5. Değişmezler: `denetle.py` veri kaynaklarını okur, paket biçiminden bağımsız (paketle `sina` taze mi bakar).
   `denetle_yayin.py` açılış-sonrası geç yüklenen verinin de çözüldüğünü sınamalı (yeni test: geç veri yüklendi →
   OLAYLAR/DEVLETLER sayıları = çekirdek+geç beklenen).

## 6) Riskler ve geri dönüş

- Sessiz veri kaybı (donemler_on emsali): geç yükleme **tamamlanmadan** gün sürüklenirse yanlış harita. Önlem:
  geç veri yüklenene dek zaman çubuğu açılış penceresiyle sınırlı ya da "yükleniyor" şeridi (kapsam şeridi emsali).
- Arama/dil: geç veriye bağlı sonuç eksik kalabilir; `atlas-gec-veri` sonrası yeniden indeksleme.
- Yayın kapısı bütün paket kümesini yeniden üretir (7–8 saat koşu GEREKMEZ; paketleme ayrı betik).
- Geri dönüş: tek commit; `paketle.py` bayrağı (`--tek-kume`) eski davranışı üretir.

## 7) Beklenen kazanç (TAHMİN, ölçülmedi)

Çekirdek ≈ 8–12 MB (tahmin) → sıcak açılış 9 sn → ~3–5 sn; soğukta indirme de aynı oranda azalır (11 MB gzip →
~4 MB). Faz 0 sonucu bunu doğrular ya da çürütür.

## 8) Emre'den beklenen

1. **Faz 0 (ölçüm, küçük token) için onay.** Bölmeye ancak Faz 0 "yürütme ağırlıklı" derse geçilir.
2. Faz 1'de geç veri gelene kadar perde mi tutulsun (basit) yoksa harita eksik veriyle mi açılsın (hızlı)?
3. Hangi UI parçaları (album/tanitim/ziyaret…) ilk çizimden sonraya ertelensin, onay.
