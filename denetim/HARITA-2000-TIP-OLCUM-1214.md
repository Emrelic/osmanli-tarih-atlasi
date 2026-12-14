# HARİTA 2000 — SINIR TİPİ ÖLÇÜMÜ (A–F), 14 Aralık 2026

**Betik:** `arac/sinir_tip_olc.py` (modelsiz; CShapes 2.0 CC BY-NC-SA yalnız ölçüm referansı, repoya girmedi; venv'de shapely+pyproj). Ham sonuç: `denetim/HARITA-2000-TIP-OLCUM-1214.json`.

## 0. YÖNTEM = TAHMİN (kaynaklı değil) — okumadan önce

CShapes'te sınır-kalitesi özniteliği YOK; tip kuraldan türetilir: **yaş** (ortak sınır ±3 km / %97 örtüşmeyle değişmeden süren yıl; veri 1886'da başlar ⇒ sansürlü yaş "en az") ≥30 → F · 10–30 → E · 3–10 → D · <3 → C; bağımlı kayıtta tavan E; **elle ihtilaf/özel listesi** (yalnız 2000 ve 1990; ~36+14 madde, **kaynaksız, Claude bilgisi → BORÇ**) tipi ezer. A tipi (kale/şehir güdümü) CShapes poligonlarından ölçülemez ⇒ hep 0. Bu bir **tanınma tavanıdır**; "milimetrik hat atlasta çizili mi" AYRI ölçülür: `hat_km` = o günde geçerli (`f≤gün≤t`) D/E/F sınıfı `data/d_sinirlar*.js` hattının ±5 km'sindeki sınır km'si.

## 1. Özet — 4 kesit (kara sınır çifti, km ağırlıklı)

| gün | çift | sınır km | F | E | D | C | B | **D+E+F** | E+F | **atlasta çizili hat** (tüm sınır) | hat / (D+ çift km) |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 2000-06-15 | 296 | 224450 | 64.2% | 7.0% | 22.2% | 4.7% | 2.0% | **93.3%** | 71.1% | 5.5% (12275 km) | 5.9% |
| 1990-06-15 | 246 | 198183 | 78.9% | 10.7% | 1.4% | 7.6% | 1.5% | **91.0%** | 89.5% | 2.4% (4800 km) | 2.6% |
| 1945-06-15 | 268 | 208206 | 52.8% | 31.6% | 10.0% | 5.6% | 0.0% | **94.4%** | 84.4% | 0.0% (0 km) | 0.0% |
| 1900-06-15 | 231 | 187630 | 0.0% | 58.5% | 22.6% | 18.9% | 0.0% | **81.1%** | 58.6% | 17.4% (32602 km) | 19.8% |

**Okuma:** (a) *Tanınma tahmini:* 2000'de sınırın **%93,3'ü D/E/F** (hedef ~%99'a ~5,7 puan eksik; eksik km'nin tamamı elle listelenen 4 B + 14 C çifti: Keşmir, Hindistan–Çin, Golan, Lübnan, Etiyopya–Eritre, Karabağ, Kamerun–Nijerya…). (b) *Asıl açık hat:* atlasta 2000 için geçerli D/E/F hattı yalnızca **%5,5** (12 275 km / 224 450 km). Hedef "haritada net çizilmeli" ise iş **hat yazımıdır**; tanınma kısmı büyük ölçüde tamam. (c) 1990'da F oranı 2000'den yüksek (%78,9 → %64,2): 1991–93'te onlarca yeni D/E sınırı doğdu (SSCB, Yugoslavya, Çekoslovakya). (d) 1900: F=0 çünkü veri 1886'da başlar (yaş en çok 14) — sonuç "en çok E" okunur; 1900'de C/D'nin gerçek payı bu yöntemle ölçülemez. 1945/1900'de ihtilaf listesi YOK (tip yalnız yaştan).

## 2. 2000 — tanınma bakımından bozuk devletler (B+C km; sırayla)

| # | devlet | sınır km | B/C km | B/C çiftleri |
|---|---|---:|---:|---|
| 1 | India | 10251 | 4860 | China-India(C); India-Pakistan(B) |
| 2 | Pakistan | 6169 | 2713 | India-Pakistan(B) |
| 3 | China | 18897 | 2532 | China-India(C); China-Bhutan(C) |
| 4 | Ethiopia | 5149 | 2446 | Somalia-Ethiopia(C); Ethiopia-Eritrea(B) |
| 5 | Cameroon | 4185 | 1600 | Cameroon-Nigeria(C) |
| 6 | Nigeria | 3832 | 1600 | Cameroon-Nigeria(C) |
| 7 | Somalia | 2404 | 1568 | Somalia-Ethiopia(C) |
| 8 | Sudan | 7439 | 1199 | Sudan-Egypt(C) |
| 9 | Egypt | 2550 | 1199 | Sudan-Egypt(C) |
| 10 | Congo, Democratic Republic of (Zaire) | 9304 | 978 | Congo, Democratic Republic of (Zaire)-Uganda(C); Congo, Democratic Republic of (Zaire)-Rwanda(C) |
| 11 | Eritrea | 1586 | 878 | Ethiopia-Eritrea(B) |
| 12 | Uganda | 2419 | 762 | Congo, Democratic Republic of (Zaire)-Uganda(C) |
| 13 | Russia (Soviet Union) | 20213 | 751 | Russia (Soviet Union)-Georgia(C) |
| 14 | Georgia | 1439 | 751 | Russia (Soviet Union)-Georgia(C) |
| 15 | Azerbaijan | 1943 | 748 | Armenia-Azerbaijan(B) |
| 16 | Armenia | 1202 | 748 | Armenia-Azerbaijan(B) |
| 17 | Venezuela | 4241 | 609 | Venezuela-Guyana(C) |
| 18 | Guyana | 2252 | 609 | Venezuela-Guyana(C) |
| 19 | Tanzania (Tanganyika) | 3621 | 451 | Tanzania (Tanganyika)-Malawi(C) |
| 20 | Malawi | 2642 | 451 | Tanzania (Tanganyika)-Malawi(C) |
| 21 | Bhutan | 946 | 386 | China-Bhutan(C) |
| 22 | Equatorial Guinea | 478 | 313 | Equatorial Guinea-Gabon(C) |
| 23 | Gabon | 2168 | 313 | Equatorial Guinea-Gabon(C) |
| 24 | Belize | 423 | 270 | Belize-Guatemala(C) |
| 25 | Guatemala | 1462 | 270 | Belize-Guatemala(C) |
| 26 | Croatia | 1663 | 217 | Croatia-Yugoslavia(C) |
| 27 | Yugoslavia | 2041 | 217 | Croatia-Yugoslavia(C) |
| 28 | Rwanda | 827 | 216 | Congo, Democratic Republic of (Zaire)-Rwanda(C) |
| 29 | Israel | 766 | 164 | Syria-Israel(B); Lebanon-Israel(C) |
| 30 | Lebanon | 372 | 91 | Lebanon-Israel(C) |
| 31 | Syria | 2074 | 73 | Syria-Israel(B) |

## 3. 2000 — hat boşluğu (D/E/F-tanınmış sınır km − atlasta çizili hat km), ilk 30

| # | devlet | sınır km | D+ km | hat km | hat boşluğu km | çift |
|---|---|---:|---:|---:|---:|---:|
| 1 | Russia (Soviet Union) | 20213 | 19462 | 15 | 19446 | 14 |
| 2 | China | 18897 | 16364 | 2434 | 13929 | 14 |
| 3 | Brazil | 11699 | 11699 | 0 | 11699 | 10 |
| 4 | United States of America | 10934 | 10934 | 0 | 10934 | 2 |
| 5 | Kazakhstan | 12289 | 12289 | 1946 | 10342 | 5 |
| 6 | Canada | 8412 | 8412 | 0 | 8412 | 1 |
| 7 | Congo, Democratic Republic of (Zaire) | 9304 | 8325 | 0 | 8325 | 9 |
| 8 | Argentina | 8154 | 8154 | 0 | 8154 | 5 |
| 9 | Mongolia | 8017 | 8017 | 0 | 8017 | 2 |
| 10 | Mali | 7043 | 7043 | 0 | 7043 | 7 |
| 11 | Sudan | 7439 | 6240 | 0 | 6240 | 9 |
| 12 | Algeria | 6052 | 6052 | 0 | 6052 | 6 |
| 13 | Chile | 5807 | 5807 | 0 | 5807 | 3 |
| 14 | Bolivia | 5777 | 5777 | 0 | 5777 | 5 |
| 15 | Chad | 5731 | 5731 | 0 | 5731 | 6 |
| 16 | Niger | 5535 | 5535 | 0 | 5535 | 7 |
| 17 | Zambia | 5434 | 5434 | 0 | 5434 | 8 |
| 18 | Colombia | 5358 | 5358 | 0 | 5358 | 5 |
| 19 | Peru | 5228 | 5228 | 0 | 5228 | 5 |
| 20 | Myanmar (Burma) | 5023 | 5023 | 0 | 5023 | 5 |
| 21 | Mauritania | 4818 | 4818 | 0 | 4818 | 4 |
| 22 | Angola | 4711 | 4711 | 0 | 4711 | 4 |
| 23 | Central African Republic | 4661 | 4661 | 0 | 4661 | 5 |
| 24 | Ukraine | 4456 | 4456 | 0 | 4456 | 7 |
| 25 | Thailand | 4431 | 4431 | 0 | 4431 | 4 |
| 26 | South Africa | 4337 | 4337 | 0 | 4337 | 6 |
| 27 | Libya | 4306 | 4306 | 0 | 4306 | 6 |
| 28 | Mozambique | 4290 | 4290 | 0 | 4290 | 6 |
| 29 | Uzbekistan | 5835 | 5835 | 1610 | 4224 | 5 |
| 30 | Congo | 4168 | 4168 | 0 | 4168 | 5 |

Hat boşluğu büyük devletlerde mutlak km'ye yığılır (Rusya, Çin, Brezilya…); sıralama "en çok sınır" ile "en bozuk" arasında ayrım yapmaz. Dalga 2 seçimi için §5'teki pilot ölçütü (p95 ≤5 km ve kapsama ≥%90) kullanılır.

