# Hindistan yer_id doğrulama (1209)

Taban: `origin/hindistan-H1g-1209` (H1a/H1b/H1d/H1g). Dal: `hindistan-yer-dogrula-1209`.
Ölçüt: `yer_id` / `odak_yer`, `arac/girdi_listesi.py` GIRDI_DOSYALARI'ndaki (node+vm, 5650 yerleşim) bir `ad` ile BİREBİR eşleşmeli.

## Tarama
- UMIT'in eklediği/değiştirdiği madde: 39 (H1a öncesi `21a4b0d1a~1` ile HEAD karşılaştırması; 25 H1a etiketli + 14 yeni; H1b 9 + H1d 5).
  Not: görevdeki "~59" 45 etiketin 20'si `guney_asya`/başka dosyada olduğundan bu dosyada 25'tir.
- Dolu `yer_id` ve `odak_yer` birebir eşleşmeyen: 0 (Delhi, Agra, Kâbil, Gazne, Multan, Pânipat, Bîdar, Lahor, Ahmedâbâd... hepsi yerlesimler*.js yazımıyla birebir).
- Boş `yer_id` olan 6 madde: 5'i düzeltildi, 1'i boş bırakıldı.

## Düzeltilen (5; yalnız `yer_id` değeri; data/kronoloji_hindistan.js)
| Madde | Eski | Yeni | Not |
|---|---|---|---|
| 1191 Birinci Terâin | "" | Pânipat | YAKLAŞIK: Terâin (Tarain/Taraori) yerleşimlerde yok; en yakın mevcut ~70 km |
| 1192 İkinci Terâin | "" | Pânipat | YAKLAŞIK (aynı) |
| 1367 Kavthal | "" | Raycur (Raichur) | YAKLAŞIK: Kavthal yok; Behmenî-Vijayanagara cephesi, Tungabhadra doabı |
| 1527 Behmenî sonu | "" | Bîdar | Son Behmenî başkenti; yaklaşık değil, yerleşim anlamı |
| m-011120 Sâsârâm türbesi (1545) | "" | Rohtasgarh | YAKLAŞIK: Sâsârâm yok; ~40 km |

## Eşlenmedi (boş bırakıldı, 1)
- m-011082 (1542) Delhi-Bengal karayolu: tek yer değil, güzergâh; boş kaldı.

## Yaklaşık notu
Yukarıdaki 4 "yaklaşık" yer kamerayı yakın ama aynı olmayan noktaya götürür; yerleşim eklenirse (Tarain, Kavthal, Sâsârâm) yer_id değişmeli. Yerleşim ekleme bu işin kapsamı dışıdır.

## Ek kartlar (yalnız sayım, düzeltme yok)
- H5b `ekokuma_hindistan_ek5.js`, `ekokuma_hindistan_ek5b.js`; H4 `ekokuma_hindistan_ek4.js`; H3 `kisi_hindistan_ek.js`: yer alanı (yer, yer_id, odak_yer, dogum_yeri, olum_yeri) sayısı 0 (H5 dalında yalnız ek5 var).

## Ölçülemeyen
- `denetle`/`odak_olc` koşturulmadı (görev gereği); kamera çözümü ölçülmedi.
- Yeni maddelerin `kimlik`i yok (H1b/H1d); kimlik atama bu işte yok.
