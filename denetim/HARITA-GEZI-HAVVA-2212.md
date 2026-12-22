# HARİTA GEZİSİ — HAVVA — 22.12.2026 (Rusya, Habsburg/Avusturya, Prusya/Almanya, Fransa, İngiltere, İspanya/Portekiz, Venedik)

**Damga: KOŞU ÖNCESİ.** Aşağıdakiler şüphedir, düzeltme kararı değildir. Gözle (ekran) teyit yapılmadı: ölçüldü, görülmedi.

## Yöntem ve sınırı
- Veri: `data/devletler_harita.js` (`coz-c` ile çözülmüş, origin/main 22.12), her devletin dönem gövdesi (petek çokgenleri), yerel makinede shapely ile. Gerekçe: dosya 528 MB, tarayıcıdaki JS dizesi sınırını aşar; aynı çokgenleri okuyan `arac/esklav_tara.py` mantığı kullanıldı (model yalnız işaretli yerlere).
- Tarih: 25 tarih (1050…1923, 50 yıllık adım + 1281, 1453, 1683, 1789, 1815, 1871, 1914) 1 Ocak. İnce (yıl yıl) tarama yapılmadı.
- Grup: rusya·moskova·sovyet-rusya, habsburg·avusturya*, prusya·brandenburg*·almanya*, fransa*·frank, ingiltere·iskocya, ispanya·kastilya·aragon·leon·navarra·portekiz, venedik*. Sömürge devletleri (portekiz-/ingiliz-/alman-*) grup dışı; bulgular boylam −12…180, enlem ≥33 ile süzüldü.
- Sınıflar: **üst üste** (iki devletin gövdesi >100 km² kesişir) · **kopuk parça** (ana gövdeden >500 m ayrık parça: <100 km² ya da araya kara girerse) · **boşluk** (devlet çevresinde 0,15° içinde hiçbir devletin kapsamadığı >1500 km² kara). Eşikler kabadır; aynı konumda birden çok tarih tek satıra indi.
- Sayım (süzülmüş): üst üste 4 · kopuk parça 324 · boşluk 141 küme. Üst üste yalnız 1050 ve 1250'de çıktı: motor tek tarihte çakışma üretmiyor; EMRELİC'in köşe vuruşları sınır oturması kaynaklı olabilir.

## Üst üste binme (4, hepsi)

| Devlet(ler) | Tarih aralığı (kaç tarihte) | km² (en büyük) | Konum (boylam, enlem) |
|---|---|---|---|
| aragon ↔ kastilya | 1250–1250 (1) | 2091 | -0.65, 38.74 |
| almanya ↔ bohemya-dukaligi | 1050–1050 (1) | 1434 | 12.65, 49.77 |
| avusturya-marki ↔ bohemya-dukaligi | 1050–1050 (1) | 536 | 15.28, 48.66 |
| kastilya ↔ navarra | 1050–1050 (1) | 532 | -2.89, 42.77 |

## Kopuk parça (en büyük 14 küme)

| Devlet(ler) | Tarih aralığı (kaç tarihte) | km² (en büyük) | Konum (boylam, enlem) |
|---|---|---|---|
| rusya | 1650–1914 (11) | 117151 | 132.787, 70.594 |
| rusya | 1650–1700 (3) | 75175 | 121.347, 63.461 |
| rusya | 1683–1700 (2) | 67856 | 133.459, 67.585 |
| avusturya | 1789–1914 (6) | 59007 | 24.8, 48.835 |
| sovyet-rusya | 1923–1923 (1) | 54359 | 122.515, 66.996 |
| rusya | 1750–1914 (8) | 54351 | 122.515, 66.996 |
| rusya | 1683–1683 (1) | 54079 | 124.324, 53.672 |
| rusya | 1683–1700 (2) | 53843 | 134.234, 54.495 |
| rusya | 1600–1600 (1) | 52319 | 52.845, 50.679 |
| ispanya | 1550–1700 (5) | 51287 | 4.588, 51.151 |
| kastilya | 1200–1453 (7) | 49596 | -1.942, 38.689 |
| sovyet-rusya | 1923–1923 (1) | 49484 | 76.39, 41.563 |
| rusya | 1871–1914 (3) | 49475 | 76.389, 41.563 |
| almanya | 1281–1923 (20) | 45802 | 11.328, 53.791 |

## Boşluk (en büyük 14 küme)

| Devlet(ler) | Tarih aralığı (kaç tarihte) | km² (en büyük) | Konum (boylam, enlem) |
|---|---|---|---|
| kastilya | 1250–1250 (1) | 22174 | -4.62, 39.41 |
| rusya | 1600–1850 (9) | 20628 | 55.51, 52.03 |
| fransa-cumhuriyet | 1850–1850 (1) | 19376 | 5.4, 34.75 |
| almanya | 1050–1250 (5) | 16337 | 8.69, 48.36 |
| rusya | 1850–1914 (4) | 14205 | 74.89, 43.01 |
| sovyet-rusya | 1923–1923 (1) | 14186 | 74.89, 43.01 |
| almanya | 1050–1100 (2) | 14162 | 11.53, 51.91 |
| almanya | 1050–1250 (5) | 11772 | 5.48, 45.99 |
| fransa-cumhuriyet | 1871–1871 (1) | 11384 | 7.94, 34.55 |
| kastilya | 1050–1200 (4) | 11304 | -3.95, 40.5 |
| rusya | 1700–1815 (4) | 11287 | 40.21, 44.48 |
| rusya | 1600–1700 (4) | 11225 | 73.8, 54.9 |
| leon-kralligi | 1050–1200 (4) | 11042 | -7.08, 41.24 |
| moskova | 1500–1500 (1) | 10786 | 56.17, 58.59 |

## İlk okuma (yorum; teyitsiz)
- Rusya Sibirya parçaları (1650–1914) ana gövdeden kopuk çıkıyor: Yakutya/Lena hattı ile Moskova arası araya `__BOSLUK__`/başka devlet girmiş olabilir; ayrıca Rusya `bosluk` 55E,52N (Orenburg/Ural) 1600–1850.
- Kastilya 1200–1453 ve 1250 `bosluk` Mancha çevresi + Aragon↔Kastilya 2091 km² çakışma (Murcia/Alicante, 1250): Reconquista sınırı.
- Habsburg/Avusturya Galiçya (24,8E 48,8N) 1789–1914 kopuk parça; Almanya 1281–1923 20 tarihte 45 802 km² kopuk parça (11,3E 53,8N, Baltık kıyısı/Mecklenburg-Pomeranya?).
- Almanya 1050–1250 boşluklar: Kutsal Roma içinde sahipsiz/ince tanımlı bölgeler; devlet kimliği düzeyinde karar gerek.

## Ham veri
Her bulgu: tarih, sınıf, devlet(ler), km², nokta. Betikler `arac/`a konmadı (geçici, scratchpad). Aynı taramayı yeniden koşmak için `arac/esklav_tara.py` + yukarıdaki yöntem.
