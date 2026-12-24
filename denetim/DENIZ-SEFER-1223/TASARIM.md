# DENİZ SEFERLERİ / SAVAŞLARI — TASARIM (23 Aralık 2026, hafif hazırlık; veri YAZILMADI)

## 1. Ölçüm (python3, bu worktree, `origin/main` 68a3ba5f0)
- **Ok altyapısı ZATEN VAR; yeni render kodu gerekmez.** `js/app.js` ~3779: kaynak `seferler`, katmanlar
  `sefer-cizgi-<tur>` / `sefer-kenar-<tur>` / `sefer-ucu` (sembol ok başı) / `sefer-kaynak`; `js/sefer_ok.js`
  `seferKavisliYol`. `SEFERLER` (`data/savaslar.js` + `data/seferler_p00*.js`, `seferler_ok103.js`,
  `seferler_gezginler.js`). Şema `VERI-YAPISI.md §SEFERLER`: `ad, tur, sonuc, taraf, f, t, yol:[[lon,lat]…]`;
  `tur:"deniz"` = ⚓ glif, çizgi `[4,3]` **tanımlı**. Ara istasyon yalnız kaynaklı (KARARLAR-1014 #39).
- Deniz okları bugün: `tur:"deniz"` yalnız **8** kayıt (seferler_p0068:1 · p0071:1 · p0077:6; örn.
  Toulon→Malta→İskenderiye 1798, Çeşme'ye Rus filosu 1769-70, Mora çıkarması 1825, Navarin 1827,
  Büyükdere 1833, 1840 müttefik donanma, Süveyş→Yenbu 1811). Eksik: Osmanlı'nın büyük deniz seferleri
  (Rodos 1522, Kıbrıs 1570, Girit 1645, Preveze 1538, Kefe 1454, Otranto 1480, Hürmüz/Diu, Çanakkale 1915…).
- Deniz savaşı **noktası**: `SAVASLAR` içinde `tur:"deniz"` **34+1** kayıt (Preveze, İnebahtı, Zonchio,
  Çeşme, Navarin, Cerbe, Diu, Sinop, Çanakkale…) — ok değil nokta; yeni ok yazmadan önce bu kayıtlarla
  **mükerrer taranmalı**.
- Ek okuma: `data/ekokuma_deniz.js` = 4 kart (Ebukır/Nelson); deniz savaşı ayrı kategori **YOK**.
  `EKOKUMA_TUR` (js/app.js:14833) 27+ tür; `savas-hikayesi` (189 kart) deniz karışık.
- Kronoloji (olaylar* + kronoloji_sinir*): anahtar sözcükle (donanma/deniz/çıkarma/amiral/filo) **45 madde
  satırı** (ham tarama, gürültülü; kesin liste kaynak okumasında): bkz. KUYRUK.md.

## 2. Kategori (ek okuma)
- Yeni `tur:"deniz-savasi"` etiket "⚓ Deniz Savaşları" (deniz seferleri/çıkarmaları de buraya: tek ayrı
  kategori; Emre "deniz savaşları ayrı kategori" dedi). `EKOKUMA_TUR` satırı **kartlarla aynı commit'te**
  (D099: tanımsız tür sessizce kaybolur); kaynak `_ekHavuz()`; dosya `data/ekokuma_deniz_savas.js`
  → `window.EKOKUMA_DENIZ_SAVAS`, `_EKOKUMA_DOSYA_ADLARI`'na + `denetle_yayin` listesine ekle.
- Şema = mevcut kart: `id (deniz-…) · tur · baslik · olay:["YYYY-MM-DD|madde adı"] · kisa · metin(≤900) ·
  kesinlik · kaynak (okunan) · ic_not` (+ "TEK CİDDİ KAYNAK (Emre kararı 22.12.2026): …").
  Gün kaynakta yoksa yıl düzeyi. VERİ-YAPISI'na bu tür **ilk kart inerken** yazılır (şimdi yazılmadı).

## 3. Ok şeması (yeni alan gerekmez)
`SEFERLER` kaydı: `{ ad, tur:"deniz", sonuc, taraf, f, t, yol:[[lon,lat]…], kaynak, madde:"<gün>|<kelime>" }`.
- **Madde bağı:** kronoloji maddesi okununca ok çıksın: mevcut `SEFERLER` kronoloji bağı (`f/t` penceresi +
  `ad` eşlemesi) kullanılıyor mu **pilotta ölçülecek**; yoksa `madde:` anahtarı `"<gün>|<kelime>"`
  (ekokuma bağı kalıbı) eklenir — küçük, geriye uyumlu.
- Uçlar: kaynakta adı geçen liman/kale; koordinat `data/sehirler.js`/`yerlesimler*.js`'ten. Ara nokta yalnız
  kaynaklı; yoksa 2 uçlu kavisli ok (kavis güzergâh iddiası değil). Yaklaşık yer → `ic_not`'ta BEYANLI.
- Dosya: `data/seferler_deniz_1223.js` → gevşek yükleme (mevcut `SEFERLER` birleştirme kalıbı); bayrak: ok
  verisi `denizOk` localStorage/URL bayrağı kapalı varsayılan (pilot), Emre onayında varsayılan açılır.

## 4. Zoom / performans
Ek ~30-60 çizgi (≈10 KB); mevcut `agirKaynak` + tür başına katman yeter. Zoom kuralları mevcut
`sefer-*` katmanlarınınkiyle aynı; yeni minzoom icadı yok. Pilot sonrası yük ölçülür (ağ KB + ilk boyama).

## 5. Sıra
Sıfırlanma (24.12 00:00 TR) sonrası: kaynak oku → 6 kart + 6 ok → yerelde ölç → dala it → **main'e Emre onayı olmadan YOK**.
