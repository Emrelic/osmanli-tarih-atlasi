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

---

## İNCE TARİH DOĞRULAMASI (HAVVA 22.12, MACAIR emri) — damga: KOŞU ÖNCESİ

Yöntem: `data/devletler_harita.js` dönem gövdeleri, **dönem dönem** (yıl yıl değil; gövdeler dönem başına tek parçadır, yıl içinde değişmez). Bölge kutusu içinde (a) hedef noktanın her dönemdeki sahibi (b) `arac/esklav_tara.py` ile kopuk parça uzaklığı ve hattın kara/deniz oranı. 9083 dönem gövdesi tarandı. Ölçüldü, **gözle görülmedi**.

| Bölge | Ölçüm | Hüküm |
|---|---|---|
| **Aragon↔Kastilya 1250** (-0,65 38,74) | Nokta sahibi: 1244-1250 Aragon · **1250-01-01→1251-01-01 hem Aragon hem Kastilya** · 1251-1296 Kastilya · 1296'dan Aragon. Aragon dönemi 1244→1251, Kastilya dönemi 1250→1262. Çevrede tek tarihli yerleşim: Alicante (Kastilya 1250-1304 öncesi; Treccani «1250»), Valensiya Aragon 1238. | **Petek/dönem-bölme yan etkisi, veri hatası değil:** Alicante 1250'de Kastilya'ya geçti ama Aragon'un gövdesi (komşu devletin hücre değişimi onun dönemini bölmüyor) 1251'e kadar eski şekliyle kaldı → 1 yıl, ~2091 km² çakışma. Motor davranışı; yeni koşu bunu düzeltmeyebilir. Kod değişikliği yazılmadı (motor dondurma): BORÇ. |
| **Ural boşluğu** (55,5 52,0) | Nokta 1580→1737 **sahipsiz**, 1737'den Rusya. Yakında Kazak Hanlığı ~101 bin, Nogay ~82 bin, Sibir Hanlığı ~100 bin, Rusya ~540 bin km². | **Gerçek eksik ama tarihsel olarak savunulabilir:** Orenburg/Orsk (1735-1743) öncesi bozkır göçebe alanı; Başkurt toprağı 1557'den Rusya'ya bağlı sayılır. Rusya yarısı kısmen eksik olabilir: kaynaklı karar gerek (kaynak araştırması yapılmadı). |
| **Sibirya** (132,8 70,6) | Nokta Rusya 1638→1917. Kolyma/Indigirka bölgesi parçası (152D 68K, 1644-1917, 358-394 bin km²) ana gövdeden **764 km** uzak, hat oranı kara 0,00-0,56; Orta Sibirya (106D 56K, 1647-48) 22 km, kara 1,00; (134D 59K) 154 km, kara 0,04. | **Gerçek eksik (yerleşim/petek yokluğu), petek yan etkisiyle birlikte:** Yakutsk-Verhoyansk iç kesiminde Rusya hücresi yok, Kolyma parçası kopuk kalıyor. Hat kısmen deniz görünmesi eksklav izlenimi yaratır; tarihsel bağ (Yakutsk 1632, Kolyma 1644) kara üstündedir. Düzeltme: aradaki iç kesime kaynaklı kapsama noktası ya da koşu/motor kararı. |
| **Galiçya** (24,8 48,8) | Avusturya parçası 1775→1918, 59 bin km², ana gövdeye **59 km**, hat tamamen kara (1,00). Nokta sahibi: 1772-1772,6 Lehistan · 1772,6-1918,9 Avusturya · 1918,9-1919,5 Batı Ukrayna HC · sonra Polonya. | **Gerçek kara boşluğu (59 km):** Galiçya ile Avusturya/Silezya arasında Teschen-Bielitz (Cieszyn Silezyası) kuşağı kopuk görünüyor; Macaristan ayrı devlet kimliği olduğundan ana Avusturya gövdesine Karpat üzerinden bağ yok. Siyasi bölünme (Macaristan-Habsburg ayrı) ile karışmış olabilir; gözle ve Teschen verisiyle teyit gerek. |
| **Mecklenburg/Pomeranya** (11,3 53,8) | Nokta: 1281-1358,9 Almanya · 1358,9-1815 **Mecklenburg Dukalığı** · 1815'ten Almanya. Almanya kopuk parçası 1864-1871: 45 802 km², 104 km, kara 1,00; 1815-1864: 34 323 km², 104 km. | **Siyasi gerçeğe uygun kopukluk:** Mecklenburg ayrı devlet (hanedan toprağı) olarak Almanya'nın (Prusya) Pomeranya/Brandenburg parçaları arasına giriyor; 104 km kara boşluğu = Mecklenburg-Strelitz/Schwerin. Hata değil, etiket ve devlet kimliği düzeyi: Almanya↔Prusya kimliği ayrımı gözle bakılmalı. |

## EMRELİC ve HAVVA ölçüt karşılaştırması (tek cümle)
EMRELİC haritanın o an çizdiği çokgenlerin **köşelerini** başka devletin içinde sayar (köşe örnekleme, ≥15 vuruş, sınır oturması yanlış alarm üretir; 42 tarih), HAVVA ise dönem gövdelerinin **alan kesişimini** (>100 km², shapely) ölçer (25 tarih); bu yüzden EMRELİC'te onlarca çift çıkarken HAVVA'da yalnız 1050 ve 1250'de gerçek alan çakışması çıktı.

## Sınırlar ve açık
- Gözle teyit yok; koşu sonrası yeniden tarama istenecek (MACAIR haber verir, damga KOŞU SONRASI).
- Çözümler önerilmedi, uygulanmadı; motor/tuz dosyalarına dokunulmadı, `main`e push yok.
