# SITE-DENETIM-1208 — Arayüz ölçümü

Üretim: `node arac/site_denetim_arayuz.mjs [URL] [--bekle 25] [--profil masaustu,telefon,dil-en,dil-ar]`.
Kurulum gerekmez: yerel Chrome headless + CDP (Node 22). Ham sayılar: `arayuz.json`.
Sayfa içi ölçüm: `arayuz_olc.js`. Ölçüldüğü yer: LAB, 8 Aralık 2026 ~19:00, yayındaki site
(`emrelic.github.io/osmanli-tarih-atlasi/` → kaynaklar `kronoatlas.com`dan iniyor). Soğuk önbellek,
service worker atlanmış, yükleme sonrası 25 sn bekleme.

| Profil | Ağ isteği | Aktarılan | load olayı | Başarısız / 4xx | console.error | Uyarı (MapLibre) | İstisna |
|---|---|---|---|---|---|---|---|
| Masaüstü 1440×900 | 448 | 20,2 MiB | 8,2 sn | 0 / 0 | 9 | 18 | 0 |
| Telefon 390×844 dokunmatik | 396 | 19,9 MiB | 6,3 sn | 0 / 0 | 9 | 13 | 0 |
| `?dil=en` | 470 | 21,4 MiB | 8,8 sn | 0 / 0 | 10 | 15 | 0 |
| `?dil=ar` | 439 | 20,5 MiB | 13,9 sn | 0 / 0 | 3 | 3 | 0 |

## Bulgular
1. **Telefon masaüstüyle aynı yükü indiriyor: ~20 MiB, ~400 istek.** En büyükler `paket_05.js` 1,6 MiB,
   `devlet_harita_ust.js` 1,5 MiB, `paket_31.js` 0,9 MiB (sıkıştırılmış). LAB'in hızlı hattında
   load 6-14 sn; mobil veride daha uzun. Etki yüksek · maliyet orta-büyük.
2. **Her açılışta 9-10 `console.error(Error)`** (bütün profillerde). Gövde CDP'ye yalnız "Error" diye
   geliyor. 30 Kasım denetimindeki `reading 'points'` hatasıyla aynı olabilir (doğrulanmadı). Etki orta · maliyet bilinmiyor.
3. **Çeviri sızıntısı:** `?dil=en` görünür metinde Türkçe harfli 554 düğüm, `?dil=ar` 148. Çoğu yer
   adı (Blagoveşçensk, Nerçinsk: beklenen). Gerçek arayüz sızıntısı örnekleri: "Katılım: İstanbul,
   Limni, İmroz…", tarih biçimi "29 Mayıs 1453" (ar profilinde). Etki orta · maliyet küçük.
4. `polygon-clipping` (jsdelivr) `document.write` ile parser-blocking yükleniyor; Chrome uyarıyor
   (yavaş hatta engellenebilir). Etki düşük-orta · maliyet küçük.
5. MapLibre "READ-usage buffer" başarım uyarısı yükleme başına 3-18 kez (WebGL okuma). Etki düşük.

## Temiz çıkanlar
Başarısız istek 0, 4xx 0, yakalanmamış istisna 0, telefonda yatay taşma yok (390/390),
`alt`'sız `img` 0, `lang="tr"` var.

## Kaba ölçüm (karar için kullanılmamalı)
- Etiketsiz button/input/select 4569: görünürlük süzülmedi, gizli öğeler dahil. Fazla sayıyor.
- 32 px'ten küçük dokunma hedefi telefonda 432; örneklerin çoğu harita işaretleri (`sirt-not`, `bosluk-kutu`).
- 12 px'ten küçük metin ~2300 düğüm; harita etiketleri dahil.

## Ölçülemeyen
- Akışlar: kronoloji maddesi → harita odağı, arama, kişi/savaş/ek okuma/görsel kartları, oynatma.
  Claude in Chrome bağlı değildi (`Browser extension is not connected`). Betiğe akış eklemek
  seçici bilgisi ister.
- Gerçek telefon ve yavaş ağ benzetimi.
- Görsel yerleşim (ekran görüntüsü alınmadı).
