# Önceden birleştirme denemesi (#360 / #302) — 29.12.2026, EMRELİC

**Sonuç: ölçüm yapılamadı.** İki engel var; süre, atlanan parça, gzip boyu, alan farkı ve toplam tahmini **ölçülmedi**.

## Engeller
1. Boş RAM 2,9 GB (koşul ≥ 4 GB).
2. `js/d_katman.js` geometriyi `polygon-clipping@0.15.7` ile hesaplıyor (tarayıcıda CDN'den). Bu makinede kurulu değil;
   yalnız son birleştirme değil, sınır şeritlerinin kurulması da ona bağlı. Kurulmadı, indirilmedi.

## Gerekli araç (siteye girmez)
- A: `polygon-clipping@0.15.7` (npm, araç tarafında) — tarayıcıyla aynı kod node'da koşar; aynı hataları (atlanan parça)
  da taşır. İndirme izni gerekir.
- B: `shapely 2.1.2` (GEOS 3.13.1) **zaten kurulu**. Daha sağlam ve hızlı olması beklenir (ölçülmedi). Ama şerit kurma
  adımının Python'da yeniden yazılması ya da birleştirme girdilerinin JS'ten dosyaya alınması gerekir.
- Öneri: A ile iki günün girdilerini üret, birleştirmeyi B ile hesapla ve karşılaştır.

## Bugüne kadar ölçülen (tarayıcı, dal `postit-emrelic-2912d`)
- 1914-03-07: birleştirme 37-60 sn (koşudan koşuya çok oynuyor), 76 gövde, atlanan yok.
- 1999-12-10: hesap 475 sn, 151 gövde; atlanan 2709/2720, 1023/1184, 94/249 parça.
- 1914-01-01 ölçülmedi.

## Nitel not (ölçüm değil)
Önceden hesaplamada yalnız değişen gövdeyi, o da yalnız sınır şeridindeki ekleme/çıkarma poligonları olarak saklamak
(tam gövde yerine) doğal adaydır. Ayrıca aynı hat + aynı iki taraf birçok gün diliminde yinelenir; dosya gün başına
değil (hat, taraf çifti) başına tutulursa tekrar saklanmaz. Kazancın büyüklüğü ölçülmedi.
