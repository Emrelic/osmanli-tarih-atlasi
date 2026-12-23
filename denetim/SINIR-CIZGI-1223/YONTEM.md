# SINIR-CIZGI-1223 — bir günde ülke sınırı çizgisi: atlas ↔ CShapes 2.0 (yöntem + pilot)

Araç: `arac/sinir_cizgi_olc.py` (modelsiz, salt okur; `python3` — `-I` kullanma, shapely kullanıcı paketinde). Ham çıktı: `pilot.tsv`.
Ölçüm ESKİ gövdede (ana checkout `data/devletler_harita.js`+`donemler.js`, 29 Kas 2026 üretimi, coz-c açık); koşu sonrası yeniden ölç.

## Veri
- CShapes 2.0 (Schvitz vd. 2022, JCR; CC BY-NC-SA 4.0): **yerelde var** `~/Documents/atlas-kaynaklar/cshapes2/CShapes-2.0.geojson`
  (26 MB, 710 kayıt, gün hassasiyetli gws/gwe alanları, 1886-2019). Repoya girmez; çıktıya geometri yazılmaz (yalnız sayı). İndirme gerekmedi.
- Atlas gövdesi: `DEVLET_HARITA[id].dnm` (f<=gün<t) → `esklav_tara.govde`; Osmanlı için `donemler.js`. Worktree'de ham dosya yok;
  `--veri <data>` ile ana checkout'u okur (kopyalanmaz). gwcode↔atlas id: `arac/cshapes_eslesme.py` OVR tablosu.

## Yöntem (ülke+gün)
1. A = atlas ülke gövdesi birleşimi, C = CShapes kaydı (gwcode, gün ∈ [gws,gwe]). Alan oranı, IoU=|A∩C|/|A∪C|.
2. **Kıyı gürültüsü ayrımı:** ikisi de `ne_10m_land` ile kesilir → "kıyı-arınmış IoU" (CShapes kıyı genellemesi / petek kıyısı çıkar).
3. Çizgi sapması: atlas sınırından 400 örnek → C sınırına km (ortalama, p95). Fark alanı: atlas fazla / eksik km².
4. Sınıf (kıyı-arınmış IoU): UYUMLU >=0.95 · KISMİ 0.85-0.95 · UYUMSUZ <0.85 (önerilen eşik; küçük ülkede IoU kaba,
   p95 sapma <=15 km ek koşul olarak önerilir).
5. Neden (VERİ/PETEK/ARAÇ) — ikinci adım, fark parçası bazında: parça >=50 km² ve atlasta o dilimde başka devlet dönemi varsa VERİ;
   sahip doğru, sapma ~petek yarıçapı (sınır petek kenarında) ise PETEK; CShapes tarafında <=10 km şerit/nehir ya da
   gwcode↔id eşleme/künye sorunu ise ARAÇ. Betik bu etiketi henüz otomatik koymaz (yalnız fazla/eksik yönü).

## Pilot (kıyı-arınmış IoU)
| ülke | gün | atlas km² | CShapes km² | IoU ham | IoU kıyı-arın. | ort / p95 km | sınıf |
|---|---|---|---|---|---|---|---|
| Türkiye (tbmm-turkiye) | 1938-07-23 | 768 293 | 776 061 | 0.961 | 0.963 | 14.0 / 95 | UYUMLU |
| Türkiye (+hatay-devleti) | 1939-07-23 | 778 168 | 776 061 | 0.961 | 0.963 | 14.8 / 96 | UYUMLU |
| Polonya | 1938-07-23 | 365 272 | 385 334 | 0.783 | 0.783 | 18.9 / 49 | UYUMSUZ |
| Polonya | 1939-07-23 | 371 170 | 385 334 | 0.784 | 0.784 | 18.5 / 49 | UYUMSUZ |
| Polonya | 1945-07-23 | 280 058 | 309 176 | 0.838 | 0.838 | 15.0 / 51 | UYUMSUZ |

## Bulgular / CShapes sınırları (önemli)
- **CShapes bu üç olayı kodlamaz:** Türkiye kaydı 1923-10-14→2019 tek poligon (Hatay 1939'u ayrı kayıt değil; 1938 ve 1939 aynı alan →
  Hatay öncesi/sonrası bu veriyle ölçülemez, hat sorusu için TDV/TIB kaynağı şart). Polonya 1921-03-18→1945-05-07 tek poligon:
  1938 Zaolzie, 1939 Eylül bölüşümü/işgal CShapes'te yok → 1939-07-23 ve sonrası "sınır çizgisi doğru mu" CShapes ile sınanmaz.
  Kural: CShapes kaydı bölünmeyen aralıkta, atlas olay sınırları (savaş/işgal) için ölçüt değildir; yalnız "barış-çağı iskeleti" sınar.
- Polonya UYUMSUZ nedeni (ilk bakış, doğrulanmadı): atlas -%5 alan, fazla 35 bin / eksik 55 bin km² → hem kayma (VERİ) hem petek
  kıyısı/boşluk olası; fark poligonu haritalanıp parçalarına bakılmadan neden etiketi verilmez.
- Türkiye UYUMLU ama p95=95 km: yerel büyük sapma (Hatay ya da güneydoğu) ortalamada kaybolur → IoU tek başına yetmez, p95 şart.
- 1945: atlas 'polonya' dönemi var (CShapes de 1945-05-08'den yeni kayıt) ama gövde 280 bin km² vs 309 bin; Gdansk/Silezya sınırı bakılacak.

## Maliyet tahmini (tüm dünya)
Ölçülen: 5 ülke-gün + 415 MB gövde okuma = 39 s (okuma ~25 s/çağrı; tek yüklemeyle ülke-gün başına ~2-3 s). CShapes ~190 ülke,
~15 kesit günü ≈ 2 800 ülke-gün ≈ 2-3 saat tek çekirdek, RAM ~6 GB (MAC). Token: betik modelsiz; yalnız UYUMSUZ listesi (tahmin %30-40)
insan/ajan incelemesine gider. Betik henüz tek-yükleme çok-gün toplu kipi içermez (yapılacak: `--tum --gunler`; gwcode↔id için cshapes_eslesme TSV).
## Sınırlar
Ölçü eşdikdörtgen (~%1-2); 1886 öncesi CShapes yok; eski gövde; CShapes sömürge bağımlılıklarını ayrı poligon vermeyebilir (id birleşimi gerekir);
CC BY-NC-SA: yalnız ölçüt.
