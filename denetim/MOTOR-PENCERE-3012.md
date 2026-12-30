# MOTOR PENCERESİ 30.12.2026 — bir sonraki tam koşunun dalı

Dal `motor-pencere-3012` = `origin/motor-pencere-2912b` + `origin/main` (78250a77f) + `origin/postit-opus-3012` (f575883e7) + `origin/gezi-d-3012` (8d54c1134) + aşağıdakiler.
`uret_petek.py` ve `renkler.py` değişti: **tam yeniden inşa** gerekir, push `--tuz-onay` ister. Üç kural bayrakla gelir ve **varsayılanı kapalıdır.**

**Ölçülmeyenler:** tam koşu, tam `denetle`, dolgu + sınır kısıtı ile birlikte sonuç, küçük kutuların dışındaki dünya. Alanlar kutu ölçümüdür (1,5° kenar şeridi hariç), tam koşuda farklı çıkabilir.

## Koşuya eklenecek bayraklar (öneri)

| Bayrak | Öneri | Not |
|---|---|---|
| `MOTOR_BIT_DEVIR=1` | aç | Kudüs-Gazze deliği (#2) |
| `MOTOR_MERKEZ_AYNI_SAHIP=1` | aç | Giresun, #641 (yeni kural) |
| `MOTOR_DOLGU_KBK=1` | aç | Sibirya, #350/#351; ~2,5 saat ek süre (tahmin) |
| `MOTOR_KIRINTI=1`, `MOTOR_DOLGU_YAY=8` | 2912b'den gelir | Bu işte yeniden sınanmadı; borç B-MP-1, B-MP-2a |
| `MOTOR_DOLGU_KOPRU` | **kapalı kalsın** | Karar ister (B-MP-3) |

## 1. Künyeler, dilimler, renkler

| Künye | Ömür | Haritada ne değişir | Kutuda alan |
|---|---|---|---|
| `herat-emirligi` (#627) | 1842 → 1863 (yıl) | Herat 1842-1856 ve 1857-1863 boşluktan çıkar; arası Kaçar | 46.239 km² |
| `sicilya-komunu` | 30.03 → 30.08.1282 | 8 nokta boşluktan çıkar; Messina 28 Nisan'a dek Anjou (Napoli) | 25.609 km² |
| `pomerelya-dukaligi` | 1227 (yıl) → 25.12.1294 | Gdańsk 1281-1294 Polonya'dan ayrılır | 18.463 km² |
| `cenova-1814` (#649) | 26.04 → 26.12.1814 | Cenova Fransa'dan çıkar (Ceneviz rengi); 7.01.1815'e dek İngiliz, sonra Sardinya | doğrulandı |
| `lucca-gecici-1814` (#649) | 17.03 → 4.05.1814 | Lucca Fransa'dan çıkar; 4.05.1814-9.06.1815 Avusturya | doğrulandı (Haziran: Avusturya) |
| `amasya-emirligi` (#601) | 2912b'de vardı | Amasya 1381-1393 | 5.579 km² (1385) |

**Gezi önerisinden eklenenler** (`KUNYE-ONERI-GEZID-3012.md`; taslaktaki her gün okunan metinle sınandı):

| Künye | Ömür | Haritada ne değişir | Kutuda alan |
|---|---|---|---|
| `hessen-kassel` | 31.03.1567 → 3.10.1866 | Kassel, Westfalya dönemi (1807-1813) dışında kendi rengini alır | 15.376 km² |
| `hessen-darmstadt` | 31.03.1567 → 9.11.1918 | Darmstadt noktası **yeni eklendi**; Mainz 12.07.1816'da katılır; 18.01.1871'den sonra Almanya | 2.027, 1816'dan sonra 4.912 km² |
| `zevave` | 5.07.1830 → 11.07.1857 | Tîzî Vezzû boşluktan çıkar | 4.041 km² |
| `mzab-konfederasyonu` | 1013 (yıl) → 30.11.1882 | Gardâye 1830'dan 1882'ye dek ayrı; 1853'ten itibaren Fransa'ya tâbi | 52.769 km² |
| `touggourt` | 1414 (yıl, tartışmalı) → 5.12.1854 | Künye vardı ama kaynağı Vikipedi'ydi; kaynaklandı, Tuggurt 1830-1854 bağlandı | 27.781 km² |

- Akbû (Benî Abbâs) boş bırakıldı: Mukrânî çevresindendi, 1830-1857 sahibi için gün okunmadı. El-Vâdî'nin Fransız girişi 2 → 16 Aralık 1854.
- **İznik dönemi:** Milas, Birgi, Bergama, Bursa, İzmir, Ayasuluk, Balat, Aydın ve Akhisar 13.04.1204 - 25.07.1261 arasında `iznik-imparatorlugu` (Manisa kaydıyla aynı biçim); Edremit 1224'ten; Karadeniz Ereğli 1204-1214 Trabzon Rum, sonra İznik. Dayanak bölge düzeyinde (EHW: 1224 barışı), kayıtlarda BEYANLI YAKLAŞIKLIK yazılı.

- **Piombino'ya künye açılmadı:** 14 Mart 1814 - 9 Haziran 1815 arasında kimin yönettiği akademik kaynakta bulunamadı; Fransa görünmeye devam eder.
- Kaynaklar künyelerin `kaynak:`/`ic_not:` alanındadır. Lucca günleri ve Pomerelya bitiş günü **tek kaynaklıdır**.
- **Renk:** `renk_olc.py` komşu çakışması **8 → 0**. Yeni üç renk + düzeltilen sekiz: Vizigot, Hayda, Amalfi, Mecklenburg Dükalığı, Çobânîler, Empúries, Kolçak, Bern. Mecklenburg ve Bern'de 1.500 km çevredeki her renkten ΔE 12 uzak aday yok; yalnız bitişik komşular için ≥ 25 sağlandı (en yakın uzak renk 10,7 ve 9,6). Değmeyen yakın renk çifti 78 → 70 (tavan 72).
- **Risk:** yeni künye ve 15 maddenin 29 dilde çevirisi yok; kapıdan önce `/ceviri-yenile` ister. `paketle yenile` ve `surum_damgala` koşturulmadı.
- **Geri alma:** dilimler tek tek geri çevrilebilir; renk satırı kalsa da zararsızdır.

- **İkinci renk ölçümü** (gezi künyeleri eklendikten sonra): çakışma 0, değmeyen yakın çift 74 (tavan 72; rapor, çıkışı etkilemez).

## 2. Ölü nokta: `MOTOR_BIT_DEVIR`

**Ne değişir:** `bit:` günü geçmiş ve sahibi yazılmamış bitişik noktalar birlikte sınanır. Kara sınırlarının en az **%80'i tek bir devlete** değiyorsa toprakları en yakın sahnedeki noktaya geçer (40 saatlik yürüyüş sınırı içinde). Sahipsiz canlı komşu paydada kalır. Eşik: `MOTOR_BIT_DEVIR_PAY` (varsayılan 0,8).

İlk biçim eşiksizdi ve kuşkulu yerleri de boyuyordu; koordinatörün isteğiyle daraltıldı. Eşik ölçüyle seçildi:

| Nokta | Gün | Tek sahibin payı | Sonuç |
|---|---|---|---|
| Kudüs-Gazze (Askalân, Birüssebi, Hebron…) | 1300 · 1600 · 1850 · 1914 | 1,00 | **dolar** (Memlûk, Osmanlı) |
| Concepción del Bermejo (Chaco) | 1750 · 1850 | 0,71 · 0,79 | boş kalır |
| San Lorenzo Tenochtitlán | 1300 | 0,71 | boş kalır (1600 Yeni İspanya, 1850 Meksika: 1,00) |
| Snaketown | 1300 · 1750 · 1850 | 0,65 · 0,65 · 0,39 | boş kalır |
| Libya çölü noktası | 1600-1850 | 0,36 | boş kalır |
| Ciudad Real del Guairá | 1750 · 1850 | — | boş kalır; 1914 Brezilya (0,82) |
| Garama (Fizan) | 1600 · 1850 | 0,85 · 1,00 | Osmanlı'ya geçer, ~13.000 km² |
| Gobero (Tenere) | 1600 · 1850 | 0,89 | Agadez'e geçer, 8.584 km² |

Dolan boşluk, km² (son biçim):

| Kutu | 1300 | 1600 | 1750 | 1850 | 1914 |
|---|---|---|---|---|---|
| Ortadoğu | 228.392 | 251.400 | ölçülmedi | 205.426 | 175.887 |
| Kuzey Afrika | ölçülmedi | 21.458 | ölçülmedi | 22.029 | ölçülmedi |
| Kuzey Amerika | 0 | ölçülmedi | 0 | 0 | ölçülmedi |
| Orta Amerika | 191.922 | 223.598 | ölçülmedi | 13.658 | ölçülmedi |
| Güney Amerika | ölçülmedi | ölçülmedi | 38.342 | 5.606 | 59.473 |

Avrupa'da eşiksiz biçim bile hiçbir şey değiştirmemişti; dar biçim yeniden koşturulmadı.

**Risk:** 1600'de Fırat üzerindeki Dura-Europos ve Mari (pay 0,55) boş kalır. 1914'te Chaco'nun 32.951 km²'si Arjantin olur; 1884 sonrası fetih kaynağı okunmadı. Orta Amerika'daki 160.000 km²'lik Maya dolgusu tek tek incelenmedi.
**Geri alma:** bayrağı verme.

## 3. Küçük yer kuralı: `MOTOR_MERKEZ_AYNI_SAHIP` (#641)

**Ne değişir:** 1281 öncesinde sahibi yazılı küçük yer (k≥4), en yakın yer başka sahipli ya da sahipsizse kendi toprağını tutar. Sahibi aynıysa eskisi gibi merkeze bağlanır. 1281 ve sonrasını etkilemez.

| Kutu | Gün | Dolan boşluk | El değiştiren |
|---|---|---|---|
| Anadolu | 1080 · 1228 | 83.647 · 72.014 | 50.967 · 38.948 |
| Ortadoğu | 800 · 1080 · 1228 | 82.147 · 136.998 · 140.958 | 0 · 25.089 · 2.320 |
| Avrupa | 800 · 1080 · 1228 | 5.192 · 106.006 · 9.426 | 447 · 276 · 2.911 |
| Kuzey Afrika | 800 · 1080 · 1228 | 0 · 0 · 7.691 | 0 · 0 · 12.592 |

- **Giresun 1228:** boş → **Trabzon Rum**. 1080: Danişmendli → Bizans.
- İznik düzeltmesiyle birlikte 1228'de Milas, Bergama ve Karadeniz Ereğli boşluktan İznik'e geçer (İznik 59.256 → 86.691 km²).
- **Risk:** kural verideki yanlış sahibi de görünür kılar. 1204-1261 arasında hâlâ `bizans` yazan 51 nokta var, çoğu Balkan (borç B-MP3012-5).
- "En yakın" kuş uçuşudur, toprağı motor yürüyüşle böler; dağ ya da su engelinde ikisi ayrı komşu seçebilir.
- Kural girince Şebinkarahisar 1228 sonrası Selçuklu yazılabilir (Houtsma, EÜSBED 14/1, 2021); yazılmadı.
- **Geri alma:** bayrağı verme.

## 4. Kapalı boşluk: `MOTOR_DOLGU_KBK` (#350/#351)

Koşu 1228 kesitlerinde sınandı; yedi yapay sınama geçti, dolu toprakla çakışma 0 km².

| Gün | Dolan parça | En büyükleri (km²) |
|---|---|---|
| 1850 | 0 | Kural 1884'ten başlar |
| 1890 | 62 | Rusya 2.155.983 · Kanada 267.193 · ABD 120.447 |
| 1914 | 67 | **Rusya 2.166.114** · Kanada 281.804 · ABD 124.212 · Hollanda Doğu Hint 72.706 · Osmanlı 17.386 |
| 1960 | 72 | SSCB 2.562.603 · Çin 300.041 · Kanada 214.801 |

- **Risk:** 1884 eşiği tasarımın varsayılanı, Emre itirazına açık. Grönland hariç. 2000'de Amazon ve Tibet de dolar (B-MP-4).
- Osmanlı'nın 11.820 km²'lik parçası Kudüs-Gazze deliğidir; `MOTOR_BIT_DEVIR` ile zaten kapanır.
- **Geri alma:** bayrağı verme.

## 5. Adlarda anakronizm

`arac/ulke_adi_olc.js` haritadaki adları tarar ama yeni künyelerin gövdesi henüz yok, bu yüzden onları ölçemez. Yeni adlar kaynaktaki dönem adından elle seçildi: Cenova hükümeti kendini «Serenissima Repubblica» diye anıyor, «Communitas Siciliae» dönem adıdır. «Pomerelya» sonradan yerleşmiş tarihçi adıdır, dönem unvanı değildir. Haritadaki öteki adlar bu işte taranmadı.

## Yeniden ölçmek

`py denetim/ARAC-DEVIR-KUTU-3012.py <ayrı ağaç> <çıktı> <ad> <x0,y0,x1,y1> <günler>` (kutu başına ~2 dk) · KBK: `ARAC-KESIT-CEK-2912.py` + `ARAC-KBK-SINA-2912.py`.

## 6. `birlesik-3012` (2f8fad3f5) alındıktan sonra yinelenen ölçüm (30.12.2026, akşam)

Altı veri dosyasındaki çatışmada birleşik esas alındı; yeni künyelere bağlı dilimler ile Birgi ve Karadeniz Ereğli'deki İznik dönemi korundu. Yalnız A katmanı ölçüldü; **tam koşu ve tam `denetle` yapılmadı.** Kırıntı, KBK ve dolgu yayı sınamaları yinelenmedi (kodları değişmedi).

| Kutu | Gün | Bayrakla dolan boşluk, km² (önceki) |
|---|---|---|
| Ortadoğu, `MOTOR_BIT_DEVIR` | 1300 · 1600 · 1850 · 1914 | 161.599 (228.392) · 192.626 (251.400) · 115.361 (205.426) · 110.094 (175.887) |
| Kuzey Afrika, aynı | 1600 · 1835 · 1850 | 21.458 · 22.029 · 22.029 (değişmedi) |
| Güney Amerika, aynı | 1750 · 1850 · 1914 | 38.342 · 5.606 · 59.473 (değişmedi) |
| Orta Amerika, aynı | 1300 · 1600 · 1850 | 191.922 (aynı) · 223.676 (223.602) · 13.731 (13.658) |
| Anadolu, `MOTOR_MERKEZ_AYNI_SAHIP` | 1080 · 1228 | 88.000 (83.647) · 77.058 (72.014) |
| Ortadoğu, aynı | 1228 | 137.067 (140.958) |

Ortadoğu'da bayrağın doldurduğu alan azaldı, ama bayraktan sonra kalan boşluk da azaldı (1300'de 1.085.252 → 1.079.974). Kuzey Amerika kutusu yinelenmedi.

**Düzeltilenler:** Birleşik'in yeni noktaları, motor dalındaki künyeleri bilmeden boşluk yazılmıştı.
- Gülran, Bâlâ Murgab, Guzarah, Sang Atesh, Zindah Jan, Farah: Herat zinciri, 1842-1856 ve 1857-1863 `herat-emirligi`. Alan 8.336 → 132.596 km².
- Gela, Agrigento, Lentini: Palermo zinciri, 30.03-30.08.1282 `sicilya-komunu`. Alan 13.686 → 25.724 km² (öncekiyle aynı).
- Chojnice 1281-1294 `pomerelya-dukaligi`; 1294-1309 beyanlı boşluk. Alan 7.120 → 26.634 km².
- Altı renk ayrıldı: komşu çakışması 5 → 0, aynı hex 1 → 0.

**Açık kalan:** İtalya ve Hessen kutularında boşluk önceki ölçümden büyük (1282'de 77.985, 1600'de 5.915 km²). Baktığım parçaların bir bölümü Steyr ve Worms gibi BIT-YASAYAN boşluklarına düşüyor; bunları `bit-yasayan2-3012` dolduruyor. O dal birleşince yeniden ölçülmeli; bugünkü uçta yedi `yerlesimler_*` dosyasında çatışıyor.

## 7. `birlesik-3012`nin son ucu (76507609a) ile yinelenen ölçüm (30.12.2026, akşam)

Beş veri dosyasındaki çatışmada birleşik esas alındı; İznik, Tuggurt, Merkab ve el-Vâdî dilimleri korundu. Kutular `eff8cddf3` verisiyle koşuldu (sonraki commit yalnız beş kronoloji maddesi ekler). **Tam koşu ve tam `denetle` yapılmadı.**

| Kutu | Gün | Bayrakla dolan boşluk, km² (6. bölüm) |
|---|---|---|
| Ortadoğu, `MOTOR_BIT_DEVIR` | 1300 · 1600 · 1850 · 1914 | 161.774 (161.599) · 192.879 (192.626) · 115.273 (115.361) · 110.014 (110.094) |
| Kuzey Afrika, aynı | 1450 · 1600 · 1835 · 1850 | 8.585 (yeni gün) · 21.458 · 22.029 · 22.029 (değişmedi) |
| Güney Amerika, aynı | 1750 · 1812, 1814, 1818 · 1850 · 1914 | 38.382 (38.342) · 26.628 (yeni günler) · 5.607 (5.606) · 59.577 (59.473) |
| Orta Amerika, aynı | 1300 · 1600 · 1850 | 191.922 · 223.676 · 13.731 (değişmedi) |
| Kuzey Amerika, aynı | 1300 · 1750 · 1850 | 0 · 0 · 0: bayrak bu günlerde hiçbir şeyi değiştirmiyor |
| Anadolu, `MOTOR_MERKEZ_AYNI_SAHIP` | 1080 · 1210 · 1228 | 88.000 · 73.514 · 77.058 (değişmedi) |
| Ortadoğu, aynı | 1228 | 137.067 (değişmedi) |

Güney Amerika kutusunun kuzey kenarı 8°K'den 12°K'ye alındı (Venezuela için); toplam boşluğu 6. bölümle karşılaştırılamaz.

- **Venezuela:** 1812'de Caracas, Valencia, Mérida, Barinas, Guanare, Carora cumhuriyette, Angostura İspanya'da; Ocak 1814'te Caracas, Valencia, Mérida; 1818'de yalnız Angostura. Haritada `venezuela-cumhuriyeti` çizim adıyla görünür.
- **Seâlibe:** 1450'de 3.419 km².
- **İtalya kutusu:** 1282 boşluğu 77.985 → 71.619, 1814 boşluğu 31.462 → 23.591 km². **Hessen kutusu değişmedi** (1600: 5.915); Worms hâlâ beyanlı boşluk (`bit-yasayan3-3012`).
- **Herat:** 1850'de 132.596 → 131.604 km².

**Kapalı boşluk (`MOTOR_DOLGU_KBK`):** yedi yapay sınama geçti; Koşu 1228 kesitlerinde 1850 · 1890 · 1914 · 1960 için 0 · 62 · 67 · 72 parça, dolu toprakla çakışma 0. Kudüs-Gazze parçası (11.820 km²) sürüyor.

**Kırıntı (`MOTOR_KIRINTI`):** dokuz yapay sınama geçti; 1453, 1657, 1850, 1914 ve 2000 kesitlerinde toprağını yitiren yerleşim 0, boş kalan en çok 0,2 km². Kesitler Koşu 1228'indir; motorun içinde koşulmadı.

**Dolgu yayı (`MOTOR_DOLGU_YAY=8`):** bu ucun kutu gövdeleriyle, izgara ve duvar olmadan. 80 km'den uzun düz serbest kenar Anadolu 1080'de 4 → 0, Ortadoğu 1600'de 13 → 0 (en uzunu 198 → 63 km). Dolgu alanı Anadolu'da 271.974 → 274.208, Ortadoğu'da 140.479 → 138.531 km². 40-80 km arası kenar sayısı artar (Ortadoğu 8 → 58), çünkü uzun kirişler bölünür.

## 8. Hakemin iki bulgusu: veri mi, bayrak mı (30.12.2026, akşam)

Kutu sınaması bayraklarla ve bayraksız yapıldı (`eff8cddf3` verisi).

**Kudüs-Han Yunus, 1571 ve 1799: veri sorunuydu, kapandı.** Kudüs, Hebron, Gazze, Han Yunus, Birüssebi ve Askalan bayraksız da Osmanlı boyanıyor; boşluğu Birüssebi'nin kuruluş yılı (`kur` 1900) kapatmıştı. Bayrak yalnız güneydeki ve doğudaki boşluğu dolduruyor (15.723 → 0 km²). Koşu 1228'den sonraki ilk tam koşuda görünür.

**Mohaç'ın kuzeyi, 1527: veri boşluğu, açık.** Bayrak etkisiz. Kalocsa (1527-01-01..1541-08-29), Segedin (1527..1530) ve Şimontorna (1527..1544-09-01) `__BOSLUK__`; Osmanlı dolgusu Mohaç'tan bu boşluğa taşıyor.

- **Deneme (yalnız kopyada):** Kalocsa ve Segedin Zapolya'ya, Mohaç 1541'e dek Habsburg'a yazılınca Baja, Kalocsa ve Segedin Doğu Macar krallığının oluyor; düz Osmanlı kenarı büyük ölçüde kayboluyor.
- **Veri yazılmadı.** Bánlaky, *A magyar nemzet hadtörténelme* XIII taraması 1527-41'de Kalocsa ve Şimontorna'nın hangi krala bağlı olduğunu açıkça söylemiyor. Segedin için: Şubat 1527'de Černojević'in elinde; 25 Temmuz 1527 yenilgisinden sonra şehir onu içeri almadı.
- **Mohaç'ın `d: 1526-09-01` günü şüpheli:** Bánlaky'de Süleyman 1529'da orada Kral János'la buluşup yoluna devam eder; Mohaç sancakbeyi Kasım ilk kez 1543'te, Peçuy'u alırken geçer.
- Borç: B-MOH-1, B-MOH-2.

**Worms** bu dalda hâlâ boş; `birlesik9-3012`de Treccani ile dolu. O uç alınınca 1816-07-12 sonrası `hessen-darmstadt` künyesine bağlanabilir.

## 9. Mohaç kuzeyi 1526-45: yer başına taraf ve gün (30.12.2026)

8. bölümdeki «bulunamadı» hükmünün yerine geçer. **Veri yazılmadı;** dilimler `birlesik9-3012` alındıktan sonra yazılacak öneridir.

| Yer | Dönem | Taraf | Dayanak |
|---|---|---|---|
| Kalocsa | 1527-01-01 → 1527-11-03 | Zapolya | Szakály: bölge ve «hemen bütün ülke» 1527'de Ferdinand'a geçene dek János'taydı |
| | 1527-11-03 → 1529-08-15 | Habsburg | Szakály (Ferdinand'ın 3 Kasım 1527 taç giymesi) · Romsics: katedral heyeti Ferdinand'dan yanaydı |
| | 1529-08-15 → 1541-08-29 | Zapolya | Romsics: Osmanlı 15.08.1529'da aldı (geçici), makamı János yanlısı Başpiskopos Frangepán tuttu; kesin alınış 1541 sonu |
| Segedin | 1527-01-01 → 1528-03-01 | Zapolya | Blazovich: başyargıç Zákány János'un yanında; Černojević'i şehirliler vurdu (1527) |
| | 1528-03-01 → 1529-02-22 | Habsburg | Blazovich: 1528 ilkbaharı, «Habsburg nüfuz alanı» (ay düzeyi, yaklaşık) |
| | 1529-02-22 → 1530-01-01 | Zapolya | Blazovich: János Lipva'da Segedinlilere himaye verdi; sonrası atlasta zaten Zapolya (TDV) |
| Şimontorna | 1527-01-01 → 1527-11-03 | Zapolya | Szakály |
| | 1527-11-03 → 1530-05-20 | Habsburg | Szakály: bütün güney Tuna ötesi Ferdinand'a geçti |
| | 1530-05-20 → 1541-08-29 | Zapolya | Szakály: 20 Mayıs 1530'dan önceki mektup, Tolna soyluları János'tan yana. **Beyanlı yaklaşıklık** (il düzeyi) |
| | 1541-08-29 → 1545 | Habsburg | Szakály: Şubat 1543'te kale Ferdinand'ın naibi Ferenc Révay'ın eşinin elinde. Başlangıç Peçuy'a bağlanır (ABİ MERKEZ, yaklaşık) |

**Kaynaklar (okundu):**

- F. Szakály, «A dél-dunántúli hadszíntér 1526–1543», *Tanulmányok Pécs történetéből* 7 (1999): mediadigitar.hu PDF'i
- L. Blazovich, *Szeged rövid története*, ortaçağ bölümü: virtualis.sk-szeged.hu/szrt/kozepkor.html
- I. Romsics, «Az ezeréves Kalocsa», *Honismeret* 2001/4: epa.oszk.hu 03018/00162. Yerel tarih dergisi, dipnotsuz; 15.08.1529 günü tek kaynaklıdır.
- Aynı Pécs cildinde K. Hegyi, «Pécs török katonasága» · S. L. Tóth, *Aetas* 2008/4 · É. Sz. Simon, *Történelmi Szemle* 2024/2

**İki kayıt daha yanlış görünüyor:**

- **Mohaç `d: 1526-09-01` → 1541 sonbaharı.** Szakály: Mohaç'ta kale yoktu, sancak adını 1526 zaferinin anısından aldı; sancak Mart 1542 belgesinde var. Hegyi: Tuna geçitlerine Osmanlı askeri 1541 sonbaharında, en geç 1542 ilkbaharında yerleşti. 1527-41 arası Şimontorna ve Peçuy gibi iki kral arasındadır. Taşma bu günden doğuyor.
- **Şimontorna `d: 1544-09-01` → 1545 sonbaharı.** Hegyi: Tolna kaleleri 1545'te düştü, Şimontorna'nın askerine 6 Aralık'ta başlayan üç aylık dönemde ödeme yapıldı ve kale «yeni fethedildi» diye yazıldı. Tóth (Dávid'e dayanarak) 1545. Gün okunmadı.

**Teyitli kalan:** Ösek'te Osmanlı tahkimatı 1530 ilkbaharında tamamlandı (Szakály); 1526-09-01 başlangıcını doğrulamıyor, çürütmüyor da.

**Segedin'in düşüşü:** Sz. Simon (Fóti'ye dayanarak) Segedin beyini 11 Şubat 1542'de anıyor; atlas 1543-01-01 (TDV) yazıyor. Değiştirme önerilmedi.

**Okunmadı:** TDV (istek atılmadı), Dávid 1982 (Şimontorna sancağı), Szakály 1969 ve 1995, Fóti 2023. 1536'da János'un Şimontorna'yı Pestyéni Gergely'e verdiği yalnız kale tanıtım sitelerinde geçiyor; sayılmadı.
