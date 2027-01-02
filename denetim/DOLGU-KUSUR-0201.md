# Dolgudaki kusurlar: K2, K4, K6 (2 Ocak 2027)

Değişen kod: yalnız `arac/dolgu.py`. Taban `tren-0201` (süren koşunun ağacındaki `dolgu.py` ile aynı dosya, özet 995042c6).
Sınama verisi: yayındaki koşu 1231b'nin dolgu görüntüsü ve önbelleğinin kopyası; hatlar `tren-0201`den (61 dosya).
Harita çıktısı üretilmedi.

## Hüküm

| Kusur | Hüküm | Bayrak |
|---|---|---|
| K2: 13 hat dosyası okunmuyordu | Girsin | yok, hep açık |
| K6: Grönland istisnası 5 Nisan 1933'te biter (#768) | Girsin | yok, hep açık |
| K4: çok komşulu boşluk hatla bölünür | Girsin; ama #771, #772, #773'ü tek başına **çözmez** | `MOTOR_DOLGU_COK_KOMSU=1`, varsayılan 0 |

## Ne değişti

- **K2:** dosya listesi motorun kullandığı `paket_coz.index_esleyen`den gelir. 0 dosyada ve künyede olmayan pakette durur.
  Aynı kalıp `dolgu.py`de başka yerde yok.
- **K4:** boşluk, değdiği devletlerin aralarındaki hatlarla kesilir. Her parçanın devleti yürüyüş etiketiyle bulunur
  (en yakın yerleşim + hattı kaç kez geçtiği); hücrelerin en az %90'ı tek devletinse ve o devlet hattın tarafıysa verilir,
  değilse boş kalır. Hattın yazım yönü ve tek yanlı tampon kullanılmaz, bu yüzden ters hat ve Lesoto halkası yanıltmaz.
  1884 eşiği, engel noktaları, 200 km² eşiği aynen sürer.
- **K6:** `KBK_ISTISNA_ADA` bitiş günü taşır. "Noktasız adayı denizin ötesine ver" önerisi yapılmadı.
- **İki hat-yaka dayamadan çıkarıldı** (`DAYAMA_ATLA`): K2 ile okunan `d1923-ih-np-BILINMIYOR` Nepal'i 1875-1923'te
  70.000 km² kuzeye, çoğu Tibet'e; `d1923-ih-tb-sikkim` Tibet'i Nepal'e (13.300 km²'nin %39'u) taşırıyordu. Sebep:
  Nepal-Tibet hattı o yıllarda veride yok, 250 km'lik şerit durmuyor.
- **Isıtma işçisi dayama hesaplamaz:** sonucu zaten atılıyordu. Son geçişi değiştirmez.

## Hat sayısı

| | dosya | hat |
|---|---|---|
| Dolgu, eski | 48 | 1.581 |
| Dolgu, yeni | 61 | 2.069 |
| Motor (koşu 0102 günlüğü) | 61 | 2.099 kayıt |

Fark 30: aynı taraf 23, iki taraflı değil ya da `sol_taraf` boş 6, sınıfı kısıt olmayan 1. 61 dosyada 61 ayrı dizi adı var;
aynı adlı dizi 0, mükerrer hat kimliği 0. Motor ayrıca 51 Osmanlı hattını ve 24 ters yaka şüphelisini uygulamaz; dolguda
böyle bir eleme yok.

## Ölçüm (eski koda göre, km²)

| Kesit | K2+K6: yeni boyanan / el değiştiren / boşalan | K4'ün eklediği |
|---|---|---|
| 2000 | 2.002.875 / 0 / 0 (Grönland 2.000.044, İsveç 2.830) | 102.174 |
| 1992 | 2.002.875 / 0 / 0 | 97.769 |
| 1950 | 2.038.640 / 605 / 883 (Grönland 2.000.044) | 79.453 |
| 1934 | 2.043.589 / 2.683 / 883 (Grönland 2.000.993) * | 47.830 |
| 1930 | 42.595 / 2.683 / 883 * (Grönland'da değişiklik yok) | 47.837 |
| 1914 | 432.599 / 9.242 / 4.175 * | 142.713 |
| 1885 | 688.742 / 532 / 8.529 * | 134.125 |
| 1876 | 500.901 / 0 / 8.450 * | - |
| 1850 | 528.047 / 0 / 0 | - |
| 1800, 1700, 1600, 1500, 1300 | 0 / 0 / 0 | - |

\* İki Nepal/Tibet istisnasından **önceki** ölçüm. İstisnalarla K2+K4+K6 birlikte yeniden ölçüldü: 1930 76.806, 1914 517.670,
1885 743.143, 1876 429.627 km² yeni; Nepal ve Tibet taşması yok. 1934 istisnalarla yeniden ölçülmedi.

- **Çakışma:** bütün kesitlerde dolgu × dolgu ve dolgu × gövde 0. Yalıtılan hata 0.
- **Osmanlı coğrafyası** (boylam -10..60, enlem 10..50): 1300-1876 kesitlerinde değişiklik 0. 1914'te 33.683 km²: Habeşistan'da
  30.963, Cibuti'de 1.148, kalanı küçük.
- **Natural Earth, 2000:** K2'nin yenisi %100, K4'ün 102.174 km²'sinin %99'u (1.032 km² uymuyor) bugünkü ülkesinde.
  Uymayanların en büyüğü 238 km² (Hindistan-Çin).
- **En büyük değişiklikler:** 1876-1914'te Brezilya, Venezuela, Kanada, Meksika, Arjantin, Mançurya parçaları ve K4 ile Rusya'nın
  Ussuri kıyısı (1885: 109.736; 1914: 116.164) bugünkü ülkesiyle %99 uyuşuyor.
- **Ters hatlar:** bilinen beş ters hat eski 48 dosyadadır, K2 getirmedi. Yürüyüş tanığıyla 1.214 hat sınandı; ters çıkanlara
  `d1950-portekiz-moz-guney-afrika-1/-2` ve `d1950-kolombiya-cu-brezilya-cum-k2` eklenmeli. Listedeki açık ters hatların hiçbiri
  ölçülen dokuz kesitte (1850-2000) 50 km²'den büyük bir dayama parçası boyamıyor.

## Notların noktaları (2000)

| Not | Sonuç |
|---|---|
| #754 İsveç | Çözüldü (K2), 2.830 km² |
| #776 Lesoto | Çözüldü (K4): Güney Afrika 4.404, Lesoto 580 km² |
| #768 Grönland | Çözüldü (K6): 1933-04-05'ten sonra dolu, 1930'da boş |
| #771, #772 Rubülhali | **Çözülmedi:** 34.806 ve 19.622 km² boş. İçinde devletsiz nokta var: "Rub'ul Hâlî doğusu", "Rub'ul Hâlî güneybatısı", "Umman iç çölü" |
| #773 Sudan-Libya | **Çözülmedi:** 38.809 ve 4.489 km² boş. Noktalar: "Selîme", "Cebel Üveynât" |

Bu üçünde ikinci sebep engel korumasıdır; korumaya dokunulmadı. Çare, noktaların belgeli sınır çağında devletsiz sayılmamasıdır
(veri ya da kural; çöl kuralı ① bunu destekler). Suudi-Yemen hattı 2000-06-12'de başladığı için #771'in güneyi ayrıca boş kalır.

## Süre ve bellek

İşlemci süresi, koşu da sürerken, ardışık 9 kesit (1914) ve 7 kesit (1876):

| | Dayama sn/kesit | Toplam sn/kesit |
|---|---|---|
| 1914 eski / K2 / K2+K4 | 6,0 / 16,4 / 16,0 | 10,7 / 21,4 / 21,0 |
| 1876 eski / K2 | 4,8 / 14,8 | 5,2 / 15,4 |
| 1990 eski / K2+K4 | ölçülmedi | 28,9 / 27,7 |

Son geçişe tahminî ek: 1840 sonrası 1.576 kesit × 10 sn ≈ en çok **4,4 saat** (1990'da ek görülmedi, gerçek süre daha az
olabilir). Isıtmadan dayamanın çıkması bunun bir bölümünü geri verir; ne kadar olduğu ölçülmedi. K4'ün eki 0,1 sn/kesit.

Tepe bellek 2,4-3,5 GB; eski kodda da 3,35 GB'a çıktı, artış K2/K4'ten değil. **Verilen 2,5 GB sınırı bu yüzden aşıldı.**

Uçtan uca: gerçek kesit döngüsü ve dosya yazımı, K4 açık, 1933-03-04 … 1934-02-06 arası 4 kesitte koştu: kabul kodu 0, yalıtılan
hata 0. 1231b görüntüsünde 5 Nisan 1933 günü kesit olmadığından Grönland sonraki kesitte (12 Kasım 1933) doldu. Isıtma kipi 1885te
sınandı, dayama çalışmadı. Bu iki sınama son koddadır.

## Koşuya nasıl girer

1. Yalnız `arac/dolgu.py` değişir. `uret_petek.py`, `renkler.py`, `girdi.py` ve veri değişmez; motorun "kod değişti" denetimi
   `dolgu.py`ye bakmaz. `paket_coz.py` koşu ağacında var ve aynı.
2. Dosya `agac/arac/dolgu.py`ye **motor bitmeden** konmalı: motor onu kendi son aşamasında, ayrı dolgu süreci hemen ardından okur.
3. **K4 bayrağı süren koşuya dışarıdan verilemez:** ortam, başlatıcının kabuğunda kuruldu. Ya koşu ağacındaki kopyada
   `COK_KOMSU` varsayılanı açılır ya da K4 sonraki koşuya kalır.
4. **Önbellekle çelişmez:** dolgu önbelleğinin tuzu eski ve yeni kodda aynı çıktı; değişen işlevler tuza girmez ve sonuçları
   önbelleğe yazılmaz. Yarıda kalmış dolgu yeni kodla sürdürülebilir. `dolgu.js` her zaman baştan yazılır, karışık çıktı olmaz.

## Kalan riskler ve sınanmayanlar

- Çin'in Hanka gölü çevresindeki 24.457 km² parçasının (1860-1914) ~%24'ü bugün Rusya'da. Ussuri hattı 45,57° enlemde bitiyor;
  güneyindeki kesim veride yok. Bırakıldı.
- Yayında zaten olan benzer taşma: 1950'de Nepal, `d2000-np-in` hattından 57.842 km² kuzeye taşıyor. K2'den değil; dokunulmadı.
- Peru'nun Putumayo'daki 27.500 km²'si (1876-1914) bugün Kolombiya; o günün Peru-Brezilya hattına uyuyor, kaynakla sınanmadı.
- 5.421 kesitin 14'ü tek tek, yaklaşık 20'si ardışık sınandı. Dünya taraması yapılmadı.
- Süren koşunun kendi görüntüsü henüz yok; sonuçlar 1231b gövdeleriyledir.
- Ayrı sürecin komut satırı ve çok işçili yol uçtan uca koşturulmadı.
