# SINIR-MODERN-1223 — 1900-2000 D/E/F sınırlarının harita uyumu (KALİTE-KONULARI 6)

**ESKİ harita (koşu öncesi); koşu sonrası yeniden ölçülmeli.** Düzeltme yapılmadı, veri ve motor değişmedi.
Gövde: `devletler_harita.js` + `donemler.js` (`kodla.py coz-c`), uret_petek 7e30df31; ağaç `origin/main`.
Betikler: `gun_sec.py` (gün seçimi), `olc.py` (üç ölçüm).

## Gün seçimi (`gunler.tsv`)
1900-2000 arasında hat `f`/`t` günü 339 (1947 hat). Ölçüt: önceki 13 kesitin her birinden >=180 gün uzak, en çok
hat değişen 8 gün. **2000-12-31 elendi:** 485 hat o gün biter, 0 başlar (atlas sonu nöbetçisi, gerçek sınır
değişimi değil). Seçilen: 1908-11-15 (74 değişim), 1922-07-20 (39), 1937-04-01 (43), 1938-07-21 (42),
1943-01-23 (36), 1948-01-04 (77), 1966-05-26 (57), 1981-01-01 (55).

## (1) Renk <-> hat (`renk-hat.tsv`, `ozet-gun.tsv`) — renk_hat2 yöntemi, <=5 km kapsama
| gün | hat | UYUMLU | KISMI | UYUMSUZ | (seyrek / inceleme) | gövde yok |
|---|---|---|---|---|---|---|
| 1908-11-15 | 297 | 160 | 55 | 77 | 42 / 35 | 5 |
| 1922-07-20 | 395 | 235 | 67 | 89 | 44 / 45 | 4 |
| 1937-04-01 | 596 | 396 | 48 | 129 | 97 / 32 | 23 |
| 1938-07-21 | 589 | 387 | 49 | 130 | 98 / 32 | 23 |
| 1943-01-23 | 605 | 367 | 53 | 164 | 118 / 46 | 21 |
| 1948-01-04 | 629 | 422 | 44 | 142 | 110 / 32 | 21 |
| 1966-05-26 | 491 | 354 | 57 | 77 | 67 / 10 | 3 |
| 1981-01-01 | 484 | 339 | 59 | 82 | 72 / 10 | 4 |

- 'inceleme' ayrımlı UYUMSUZ tekil hat 96; 31'i en az 4 günde yineliyor.
- Yöntem farkı (renk_hat2'ye göre): gövde `denetle._D8Govde`'den okundu, **Osmanlı gövdesi de var**; uzaklık
  sınır parçası ağacıyla (aynı derece x 111 ölçüsü). Önceki kesitlerle 'gövde yok' sayısı doğrudan kıyaslanmaz.
- 'gövde yok' ölçülemedi sayılır (en sık `ingiliz-guyanasi|oyana-trio-halklari`, Vatikan|İtalya).

## (2) Paylaşılan adalar (`ada.tsv`; ada çokgeni `ne_10m_land`)
Paylaşılan = adada >=2 devlet rengi (her biri >=%2 ve >=20 km²; adlı adalarda >=5 km²). 'hatlı' = adayı >=1 km kat
eden etkin D/E/F hattı var (tarafların boyayanlarla eşleşmesi ayrıca sınanmadı).

| ada | 1908 | 1922 | 1937 | 1938 | 1943 | 1948 | 1966 | 1981 |
|---|---|---|---|---|---|---|---|---|
| Yeni Gine | hatlı | hatlı | hatlı | hatlı | HATSIZ | HATSIZ | HATSIZ | hatlı |
| Borneo | HATSIZ | hatlı | HATSIZ | HATSIZ | HATSIZ | HATSIZ | hatlı | hatlı |
| Timor | hatlı | hatlı | HATSIZ | HATSIZ | tek renk | HATSIZ | hatlı | HATSIZ |
| Hispaniola | HATSIZ | HATSIZ | hatlı | hatlı | hatlı | hatlı | hatlı | hatlı |
| Ateşler Ülkesi | HATSIZ | HATSIZ | HATSIZ | HATSIZ | HATSIZ | HATSIZ | HATSIZ | HATSIZ |
| Sahalin | hatlı | hatlı | HATSIZ | HATSIZ | HATSIZ | tek | tek | tek |
| İrlanda | tek | tek | hatlı | hatlı | hatlı | hatlı | hatlı | hatlı |
| Kıbrıs | tek | tek | tek | tek | tek | tek | HATSIZ | HATSIZ |
| Sebatik | tek | tek | tek | tek | tek | tek | hatlı | hatlı |
| Saint Martin | tek | tek | tek | tek | tek | tek | tek | tek |

- 'HATSIZ' yalnız D/E/F yokluğudur; C sınıfı hat olabilir (`ada.tsv` `hat_adayi_kesen`; ör. Ateşler 1922'de C).
  Kıbrıs 1966/1981: atlas üç renk (Kıbrıs C., KTFD, Akrotiri-Dekelya) boyuyor, D/E/F hattı yok.
- Saint Martin 8 günde tek renk (hollanda %73-77; Fransız yarısı boyanmıyor). Sebatik 1966 öncesi tek renk
  (1922: kuzey-borneo %93, oysa d1923-hd-en-sebatik E hattı adayı bölüyor). Timor 1943 tek renk (Japon işgali;
  `isg:` mi sahiplik mi ayrıca bakılmalı: sınanmadı).
- Usedom **ölçülemedi**: `ne_10m_land`'de ayrı ada çokgeni yok.
- `ada.tsv`'deki adsız küçük adaların çoğu kıyı boyası karışmasıdır (NE bugünkü tek ülke: 35 ada, bugün paylaşık: 6);
  tek tek sınanmadı.

## (3) Hat ötesine taşan petek >50 km² (`petek-asim.tsv`) — Değişmez 8a geometrisi
D/E/F sınıfı, hatta değen ve 5 km'den (+`kesinlik_km`) derin parça, 25 km şerit, 2 km ızgara; her örnek o günün
karşı taraf yerleşiminden en yakınına yazıldı.

| gün | ölçülen hat | ölçülemeyen | satır (hat, yer) | hat | toplam km² |
|---|---|---|---|---|---|
| 1908-11-15 | 200 | 15 | 82 | 38 | 67 068 |
| 1922-07-20 | 255 | 45 | 127 | 61 | 96 944 |
| 1937-04-01 | 469 | 116 | 100 | 64 | 56 528 |
| 1938-07-21 | 462 | 116 | 96 | 60 | 56 404 |
| 1943-01-23 | 456 | 138 | 98 | 57 | 50 104 |
| 1948-01-04 | 481 | 138 | 84 | 55 | 44 604 |
| 1966-05-26 | 399 | 62 | 75 | 49 | 30 288 |
| 1981-01-01 | 392 | 64 | 74 | 56 | 23 496 |

- Sekiz günde tekil (hat, yer) 335, tekil hat 183. En büyükleri: Nikki (Borgu) Dahomey|Nijerya 4348 km² (1922),
  Salzburg (1908), Ganzi (1908), Katsina ve Birni N'gazargamu (1922).
- Alanlar **alt sınırdır**: şerit 25 km ile kesilir (en derin değer 25'e dayananlar daha ileri gidebilir).
- `sol_taraf` boş 1 hat (1908-1948) ölçülmedi. 'ölçülemeyen' = iki yakadan birinin gövdesi yok.
