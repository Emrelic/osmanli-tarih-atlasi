# ACILIS-HIZI-1214 — açılış hızı ölçümü ve düzeltmesi (14 Aralık 2026)

Dal: `claude/acilis-hizi-1214-215f86` · makine MAC · ölçüm yerleşik tarayıcı panesi (gerçek GPU değil, pane
arka planda olabilir: mutlak süreler tahmindir, önce/sonra AYNI ortamda).

## 1) Ölçüm

Canlı kronoatlas.com (r18483 civarı), soğuk, `?acilis=TR`: 250 kaynak (218 betik, 24 fetch), **11,1–12,2 MB aktarım
(gzip) / 42 MB açılmış**, h2, `cache-control: max-age=600` (GitHub Pages). `atlas-hazir` = **46,0 sn**. Betikler
**TEK TEK iniyor: eşzamanlı istek sayısı = 1**, her betik ~190 ms (3 KB'lık dosya da: gecikme, bant değil);
218 × ~0,2 sn ≈ 45 sn. 5 sn'lik dilimlerde her dilimde ~25 betik (düz çizgi = RTT-sınırlı).

Yerel kopya + yapay 190 ms gecikmeli sunucu aynı davranışı üretti (45,3 sn) ⇒ canlıyı birebir temsil ediyor.

| Ölçüm (soğuk, 190 ms gecikme) | ÖNCE | SONRA |
|---|---|---|
| `atlas-hazir` (perde kalkışı) | 45,3 sn, **1281 başlangıç hâliyle** | **11,3 sn, açılış maddesi + kamera hâliyle** |
| açılış maddesine sıçrama | `atlas-hazir`dan 6+ sn sonra (sıçrama + uçuş animasyonu) | yok: perde altında, süre-0 kamera |
| sıcak önbellek | hazir 1,1 sn → sıçrama 7,4 sn | tek kare, ~9 sn (betik çalıştırma) |
| konsol hatası | 4 (canlı) | 9 sayfa-yüklemesinde, hepsi aynı bilinen `reading 'points'` MapLibre yarışı (yeni hata yok) |

## 2) Kök neden (sırayla)

1. **Ağ: 293 parser-engelleyici `<script src>` sırayla iniyor** (eşzamanlı=1, ~190 ms/betik). Kanıt:
   `performance.getEntriesByType('resource')` başlangıç/bitiş zamanları, maxc=1.
2. **Kademeli açılış: `js/acilis.js` en son betik** (index.html'in sonu). Harita `load` olunca perde `atlas-hazir`
   ile 1281 başlangıç gününde kalkıyor (kronolojide ilk Osmanlı maddesi); betikler bitince `acilis.js`
   ülke/DUNYA satırına göre `olayaGit(...)` ile **İstanbul'un fethi gününe** SIÇRATIYOR (ağır çizim + `flyTo`
   animasyonu). Kullanıcının gördüğü "önce ilk madde, sonra Fatih maddesi, sonra harita yavaş yavaş" budur.
   Kod: `js/app.js` `atlas-hazir` ekleme satırı; `js/acilis.js` `bekle()`/`baslat()`.
3. Ayrıştırma/yürütme: ~40 MB JS ana iş parçacığını meşgul eder (sıcak önbellekte bile ~7 sn); bu rapor kapsamında
   DOKUNULMADI (paket yeniden bölme gerektirir, bkz. 4).

## 3) Yapılanlar

- `arac/surum_damgala.py`: `<head>`'e her yerel betik için `<link rel="preload" as="script">` bloğu üretir
  (`ONYUKLE-BAS/SON` işaretleri, 293 satır). Aynı betik `?v=` damgasıyla aynı href'i yazar ⇒ kayma/çift indirme yok;
  idempotent (iki koşu aynı). Yürütme sırası değişmedi; yalnız indirme paralelleşti.
- `index.html`: `window.ACILIS_BEKLE` (`?acilis=yok` kapatır) + preload bloğu.
- `js/app.js`: perde (`atlas-hazir` sınıfı + `acilisBitir`) `ATLAS_HAZIR_ISARETLE()` içine alındı; `ACILIS_BEKLE`
  iken açılış maddesi uygulanana kadar bekler (20 sn güvenlik zamanlayıcısı).
- `js/acilis.js`: başlangıç `haritaHazir` global'ine bakar; açılış sırasında `flyTo/easeTo/fitBounds` süre-0 ile
  sarılır, madde uygulandıktan sonra harita `idle` olunca (en geç 6 sn) eski hâline döner ve perde kalkar;
  `acilis-maddesi-basla/bitti` performans işaretleri eklendi.
- Doğrulandı: `?acilis=TR` → İstanbul/1453 Fatih, zoom 6,16; `?acilis=GR` → Atina; ⏭ düğmesi çalışıyor.

## 4) Yapılmayanlar / Emre'ye

- **Paket yeniden bölme / `defer` / ilk çizim için veri ertelemesi:** yapılmadı. Satır arası inline betikler
  sıraya bağımlı; ayrıca ~42 MB açılmış JS'in ayrıştırması ana iş parçacığında. Öneri (karar Emre'nin): paketleri
  "açılış çekirdeği" + "sonra yüklenen" diye ikiye bölmek (ceviri_*, ek okuma, antlaşma maddeleri, d_sinirlar_*).
  Tahmin: sıcak açılış ~9 sn → birkaç sn; ölçülmedi.
- GitHub Pages `max-age=600`: sık yayında önbellek 10 dk; değiştirilemez (CDN başlığı).
- `reading 'points'` konsol hatası (MapLibre yarışı) bilinen, dokunulmadı.
- **KASA**: `index.html`/`js/` değiştiği için `surum_damgala` + `denetle_yayin` kapıda koşar; preload bloğu
  `surum_damgala` ile yeniden üretildiğinden damga çatışması çıkarsa `surum_damgala.py`yi yeniden koştur.
- Gerçek GPU'lu Chrome'da (LAB 73 sn ölçümü) tekrar ölçüm önerilir: ağ kazancı aynı beklenir, ana iş
  parçacığı kalan süreyi belirler.
- `py arac/denetle.py` sonucu: aşağıda (veri dosyalarına dokunulmadı).
