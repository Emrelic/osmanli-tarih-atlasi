# Enklav / eksklav / koridor taraması — 19 Aralık 2026

İstek (Emre, 19.12.2026): bütün bölge ve zamanlarda kopuk parçalar bulunsun; her biri denizaşırı mı, enklav/eksklav mı
ayrılsın; gerçeğe uygunluğu ve aradaki koridor sorgulansın. **Yalnız denizaşırı kopukluk enklav/eksklav sayılmaz.**

**Durum: PARÇA 1 bitti (ölçüm + ham aday listesi).** Bu parçada hiçbir yeni kaynak okunmadı. Veri değiştirilmedi.

| dosya | içerik |
|---|---|
| `ENKLAV-TARAMA-1219.tsv` | 5.338 satır; kopuk parça başına devlet, yer, dönem, sınıf, çevre, gerçeklik, kaynak |
| `ENKLAV-TARAMA-1219-koridor.tsv` | 90 dar koridor (bir devletin iki yakasını bağlayan şerit); hiçbiri sınanmadı |
| `ENKLAV-TARAMA-1219-olc.py` · `-tablo.py` | ölçüm · tablo ve eski hüküm eşlemesi |

## Kapsam

- Harita: koşu 1218-003140 (`791d8facd`), parçalardan yeni çözüldü. Worktree'deki ham `data/devletler_harita.js` ve
  `donemler.js` bu koşuyla uyuşmuyordu, kullanılmadı.
- Evren: 1.824 atlas kimliğinin **her dönem gövdesi** (13.865 gövde; örnek gün yok). 10.662'sinde birden çok parça var.
- Sınıflama her kesitte değil: aday başına en çok 6 kesit (ilk, çeyrekler, son, en geniş). Sınıf en geniş kesitten yazılır;
  arada değişmişse `oteki_kesit_sinifi` sütunundadır. Çevre (`cevre`) da o kesitin ortasındaki gündür.
- Osmanlı tâbi gövdeleri (`v`) ayrı devlet olarak taranmadı, yalnız komşu ve ara sahip olarak sayıldı.
- Aynı yer, devlet kimliği değişince, parça kaybolup dönünce ya da biçimi yarıdan fazla değişince yeni satır olur; **satır sayısı olgu sayısı değildir.**

## Sınıf ölçütü (sırayla)

1. Ana gövde = `devletler.js` başkentini taşıyan parça; başkent noktaya bağlanamazsa (1.824 kimliğin 485'i) en büyük parça.
2. İçinde devletin o gün kendi noktası yok → `ARTEFAKT` (kıtada) ya da `NOKTASIZ-ADA`. TSV'ye yalnız ≥1.000 km² `ARTEFAKT` girer.
3. Ana gövdeyle aynı kara kütlesinde değil → `ADA` (< 2,5 milyon km²) ya da `DENIZASIRI`.
4. Çevresinde deniz yok (< %3), komşu payının ≥ %90'ı tek devlet → `ENKLAV`; ana gövdenin kendisi böyleyse `ENKLAV-DEVLET`.
5. Kıyısı var ve ana gövdeye hattın ≥ %50'si deniz ya da ara > 600 km → `DENIZASIRI` (ör. Koron/Modon, Goa).
6. Ara ≤ 5 km ve başka devlet yok → `DAR-AYRIM`; ≤ 5 km boğaz ya da su + sahipsiz kara → `BELIRSIZ-COGRAFI`.
7. Arada başka devlet yok, sahipsiz kara var → `BOSLUK-KOPUGU` (atlas boşluğu; siyasi kopukluk kanıtı değil).
8. Arayı Osmanlı tâbisi tutuyor → `TABI-ARALIGI`. Çevre aynı egemenin öteki kimliği → `IKI-KIMLIK`. Kalan → `EKSKLAV`.

Parçalar ~500 m, çevre halkası ~5 km. Koridor: en çok ~27 km geniş, ≥ 10 km uzun, iki yaka ≥ 2.000 km², çevresinin
≥ %30'u başka devlet, denizi < %40. 1 km²'den küçük parçalar atıldı.

## Sonuç (satır)

| sınıf | sayı | |
|---|---|---|
| EKSKLAV | 859 | karada kopuk |
| ENKLAV | 92 | karada kopuk, tek devletle sarılı |
| ENKLAV-DEVLET | 69 | devletin ana gövdesi tek devletle sarılı |
| DENIZASIRI | 811 | sayılmaz |
| ADA | 1.485 | sayılmaz |
| BELIRSIZ-COGRAFI | 178 | boğaz, göl, su |
| BOSLUK-KOPUGU | 1.268 | ara sahipsiz: atlas boşluğu |
| DAR-AYRIM · TABI-ARALIGI · IKI-KIMLIK | 46 · 25 · 7 | siyasi kopukluk değil |
| ARTEFAKT (kıtada, noktasız) | 10.369 | 498'i ≥ 1.000 km² |
| NOKTASIZ-ADA | 25.011 | çoğu kıyı adası |

**Karada kopuk 1.020 satırın gerçeklik durumu** (eski Kasım–Aralık hükümlerinden devralındı; bu turda yeniden okunmadı):

| parça | GERÇEK | GERÇEK DEĞİL | GERÇEK DEĞİL (ölçüm) | SINANMADI | toplam |
|---|---|---|---|---|---|
| 2 · Avrupa/Akdeniz 1500–2000 | 37 | 40 | 54 | 159 | 290 |
| 3 · öteki kıtalar 1500–2000 | 48 | 42 | 31 | 251 | 372 |
| 4 · 1500 öncesi | 51 | 49 | 17 | 241 | 358 |
| **toplam** | **136** | **131** | **102** | **651** | **1.020** |

- `GERÇEK` / `GERÇEK DEĞİL`: eski hüküm akademik kaynaklıydı. `(ölçüm)`: yalnız veri olgusuna dayanıyor, kaynak yok.
- Eşleme makineyle yapıldı (aynı devlet, kesişen dönem, ortak yerleşim ya da 40 km); Parça 2–4'te gözle doğrulanmalı.
- Eski hükmü yalnız Vikipedi/Britannica'ya dayanan ya da "kaynak gerek" diyen kayıtlar `SINANMADI` sayıldı.
- Sınanmamış 651'in 474'ü ≥ 1.000 km² ve ≥ 1 yıl ömürlü; 149'u bir yıldan kısa.

## Ölçerken görülen, düzeltme isteyenler (uygulanmadı)

- **San Marino 1463 → 2000:** Urbino çevresindeki 3.437 km² San Marino boyalı çiziliyor; içinde San Marino'nun kendi
  noktası yok. Ölçümdür, tarih iddiası değil. Öneri: Urbino peteğinin San Marino'ya devri incelensin.
- **Batı Berlin 1948–1990:** 12.753 km² çiziliyor; nokta seyrekliği yüzünden şişkin petek adayı.
- **Cabinda:** atlasta nokta yok; Kongo ağzında Boma–Matadi Kongo'nun ana gövdesinden kopuk görünüyor.
- **Atlasta noktası olmayan bilinen adaylar:** Campione, Llivia, Baarle, Musandam, Temburong, Cabinda, Vatikan şehir
  devleti. Bu tarama yalnız çizilmiş parçayı bulur; **eksik** enklavı bulamaz. Eklenecekse önce akademik kaynak gerekir.

## Sınırlar

- **1 Aralık taraması (`ESKLAV-ENKLAV-1201`) kara/deniz ayrımını `motor_kara.geojson` ile yaptı.** O maske yalnız petek
  kapsamındaki karayı tutar; iç Sibirya "deniz" çıkar. Oradaki DENIZ-AYRIK / KARA-BOSLUK sayıları güvenilir değildir.
  Burada `ne_10m_land` + `ne_10m_lakes` kullanıldı.
- 600 km tavanı bir kabuldür: kıyısı olan uzak bir kara eksklavını denizaşırı sayabilir. Alaska bu yüzden elle `EKSKLAV`
  yapıldı; başka elle karar yok. Kıyıda yabancı kara komşusu olan denizaşırılar (Ceuta, Melilla, Cebelitarık) `DENIZASIRI`
  kalır, `sinif_notu`nda yazılıdır.
- Ayıran hat düz çizgidir. Aynı egemenin iki kimliği listesi elle yazıldı, eksik olabilir.
- Sağlama: Kaliningrad, Doğu Prusya, Avignon, Benevento, Lesotho, Batı Berlin, Walvis Körfezi beklenen
  sınıfta çıktı. Doğu Pakistan `DENIZASIRI` çıktı (kıyısı var, ana gövdeye > 600 km): Emre'nin kuralına göre gözden
  geçirilmeli. Nahçıvan'ın Azerbaycan eksklavı olarak çıkıp çıkmadığı doğrulanmadı; listede böyle bir satır yok. Tam duyarlılık ölçülmedi.

## Tekrar

```
python arac/kodla.py coz-c data <ham>/devletler_harita.js
python arac/kodla.py coz-c data <ham>/donemler.js donem
python denetim/ENKLAV-TARAMA-1219-olc.py <ham> <a.json> 0/2      (ve 1/2; her biri 17–25 dk, ~3 GB)
python denetim/ENKLAV-TARAMA-1219-tablo.py <a.json> <b.json>
```
