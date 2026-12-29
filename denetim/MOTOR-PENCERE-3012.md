# MOTOR PENCERESİ 30.12.2026 — bir sonraki tam koşunun dalı

Dal `motor-pencere-3012` = `origin/motor-pencere-2912b` + `origin/main` (78250a77f) + `origin/postit-opus-3012` (f575883e7) + aşağıdakiler.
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
| `lucca-gecici-1814` (#649) | 17.03 → 11.05.1814 | Lucca Fransa'dan çıkar; 11.05.1814-9.06.1815 Avusturya | doğrulandı (Haziran: Avusturya) |
| `amasya-emirligi` (#601) | 2912b'de vardı | Amasya 1381-1393 | 5.579 km² (1385) |

- **Piombino'ya künye açılmadı:** 14 Mart 1814 - 9 Haziran 1815 arasında kimin yönettiği akademik kaynakta bulunamadı; Fransa görünmeye devam eder.
- Kaynaklar künyelerin `kaynak:`/`ic_not:` alanındadır. Lucca günleri ve Pomerelya bitiş günü **tek kaynaklıdır**.
- **Renk:** `renk_olc.py` komşu çakışması **8 → 0**. Yeni üç renk + düzeltilen sekiz: Vizigot, Hayda, Amalfi, Mecklenburg Dükalığı, Çobânîler, Empúries, Kolçak, Bern. Mecklenburg ve Bern'de 1.500 km çevredeki her renkten ΔE 12 uzak aday yok; yalnız bitişik komşular için ≥ 25 sağlandı (en yakın uzak renk 10,7 ve 9,6). Değmeyen yakın renk çifti 78 → 70 (tavan 72).
- **Risk:** yeni künye ve 15 maddenin 29 dilde çevirisi yok; kapıdan önce `/ceviri-yenile` ister. `paketle yenile` ve `surum_damgala` koşturulmadı.
- **Geri alma:** dilimler tek tek geri çevrilebilir; renk satırı kalsa da zararsızdır.

## 2. Ölü nokta: `MOTOR_BIT_DEVIR`

**Ne değişir:** `bit:` günü geçmiş ve sahibi yazılmamış noktanın toprağı, %90 kuşatılma aranmadan en yakın sahnedeki noktaya geçer (40 saatlik yürüyüş sınırı içinde).

Dolan boşluk, km² (yamasız → yamalı):

| Kutu | 1300 | 1453 | 1600 | 1750 | 1850 | 1914 |
|---|---|---|---|---|---|---|
| Ortadoğu | 206.108 | 217.897 | 237.386 | 221.605 | 180.890 | 175.887 |
| Avrupa | 0 | 0 | 0 | 0 | 0 | 0 |
| Kuzey Afrika | 32.513 | 40.995 | 40.995 | 40.995 | 41.565 | 40.995 |
| Kuzey Amerika | 36.737 | 40.585 | 53.885 | 143.962 | 103.197 | 96.065 |
| Orta Amerika | 246.975 | 260.435 | 241.803 | 31.859 | 18.947 | 18.946 |
| Güney Amerika | 28.309 | 34.952 | 77.842 | 102.804 | 128.556 | 132.142 |

- Birüssebi, Askalân ve Hebron 1300'de Memlûk, 1600 ve 1914'te Osmanlı oluyor (önce üçü de boş).
- Dolu toprağın el değiştirmesi en çok 319 km² (Ortadoğu 1750). Kenar yumuşatması yüzünden yer yer küçük boşluk da açılıyor (Güney Amerika 1300-1453: ~4.300 km², ötekiler ≤ 1.457).

**Yanlış ya da kuşkulu devir (haritaya bakılırken görülecek):**

| Nokta | Gün | Verilen | Sorun |
|---|---|---|---|
| Concepción del Bermejo (Chaco) | 1750, 1850 | İspanya 15.162 · Arjantin 32.033 | 1632'de terk edilmiş yer; çevresinin 1884 öncesi fiilen kimde olduğu kaynakla sınanmalı |
| Ciudad Real del Guairá | 1850 | Paraguay 8.747 | Aynı sınıf (1632'de terk) |
| San Lorenzo Tenochtitlán | 1300, 1453 | Zapotek 12.558 | Körfez kıyısı; Zapotek sahipliği kuşkulu |
| Snaketown (Arizona) | 1850 | Meksika 15.063 | 1848 sonrası Gila kuzeyi ABD olmalı |
| Libya, Garama | 1300-1453 | Kanem-Bornu ~22.800 | Çöl; yürüyüş sınırı içinde, sahiplik belgesi aranmadı |
| Al-Kharj (Yemâme) | 1850, 1914 | Suud 19.963 | Doğru görünüyor |

Tek yere çare: noktaya kaynaklı `kasitli_bosluk:true` (kural onu atlar) ya da kaynaklı `s:` zinciri. Motor değişmez.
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
- **Risk:** kural verideki yanlış sahibi de görünür kılar. 1228'de Milas, Birgi, Bergama ve Karadeniz Ereğli hâlâ `bizans` yazıyor (o yıl İznik beklenir). 1080 ve 1228 dışında gün ölçülmedi.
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
