# GEZI-METIN-BALKAN-3112 — balkanlar + doğu-avrupa metin okuması (EMRELIC, 31.12.2026)

Kare açılmadı, kaynak araştırılmadı, veri değişmedi. Yöntem LAB'ınki (worktree-gezi-metin-ortaasya-3112).
Madde listesi sitenin kendi koduyla kuruldu (js/app.js tekilleştirme + güvensiz kaynak gizleme, taban 3aac5cfad);
aynı t+b birden çok devlette ise bir kez okundu. Okuma: Sonnet alt ajanları, 57 öbek.

| bölge | devlet | devlet×madde | tekil okunan | bulgu satırı | dosya |
|---|---|---|---|---|---|
| balkanlar | 93 | 1905 | 1704 | 438 | GEZI-METIN-BALKAN-3112.tsv |
| doğu-avrupa | 61 | 1928 | 1675 | 539 | GEZI-METIN-DOGUAVRUPA-3112.tsv |

| sınıf (kesin + ?) | balkanlar | doğu-avrupa |
|---|---|---|
| cift-ayni-devlet | 177+7 | 176+7 |
| cift-farkli-devlet | 28+4 | 39+2 |
| celiski | 39+25 | 47+18 |
| ic-not-gorunur | 92+13 | 137+9 |
| yer-tutucu-gun | 37+3 | 19+2 |
| yazim | 9+1 | 24+8 |
| anakronik-ad | 2+1 | 6+5 |
| bilgi-suphesi | (ayrılmadı) | 40 |

**Kalıp iç notlar tek sistematik bulgu:** 48 madde (balkanlar 18, doğu-avrupa 30) — `GEZI-METIN-BALKAN-3112-KALIP.txt`.
Liste betikle (köşeli etiket, "ilgili yerleşimler", "yıl hassasiyetinde", "seyahat çizgisi") çıkarıldı.

## `celiski` örneklemi: kesinlerden rastgele 10 (tohum 3112) → 9 DOĞRU · 1 YANLIŞ
Sınama öbek metni (başlık, detay, gün alanı, kaynak alanı) ve eş maddeyle yapıldı; dış kaynak açılmadı.
| # | madde | hüküm | gerekçe |
|---|---|---|---|
| 1 | 1283 Debre-Kırçova | DOĞRU | gün 1283, detay "1284'te" |
| 2 | 1770 Ubaşi göçü | YANLIŞ | "70.000 aile yola çıktı" ile "70.000 kişi vardı" ayrı sayılar (ama iki maddede yıl 1770 / 1771 ayrışıyor) |
| 3 | 1723-01-01 Enzeli | DOĞRU | gün alanı Kasım-Aralık 1722 |
| 4 | 1580 Yermak İsker | DOĞRU | öbür madde seferi 1581'de başlatıyor |
| 5 | 1793 İkinci Paylaşım | DOĞRU | "kalan kısımlarını aldı"; 1795 maddesi de "kalanını" alıyor |
| 6 | 1916 seferberlik fermanı | DOĞRU | 18-43 / 19-43 yaş |
| 7 | 1810-03-04 İmereti | DOĞRU | detay Jülyen 20 Şubat'ı beyansız yazıyor |
| 8 | 1944 Bagration | DOĞRU | 22 / 23 Haziran (ic_not'ta beyanlı) |
| 9 | 1912 Sırbistan savaşa giriş | DOĞRU | aynı olay 8 ve 18 Ekim |
| 10 | 1939 Arnavutluk | DOĞRU | 6 / 7 Nisan, Zogu'nun ayrılışı da çelişiyor |

`?` satırları sınanmadı.

## Sınırlar
- Uzun detaylar öbekte 900 karakterde kesildi: satır sayımı 5, madde eşlemeli sayım 3 verdi (balkanlar #1252, #1668; doğu-avrupa #183).
- `cift` yalnız ajanların gördüğü eşlerdir; LAB'ın bütün künyelerde benzerlik taraması yapılmadı.
- `bilgi-suphesi` = metinden değil ajanın genel bilgisinden gelen şüphe; balkanlarda `celiski?` içinde karışık.
- Bazı maddelerde dosya:satır bulunamadı (`?`).
