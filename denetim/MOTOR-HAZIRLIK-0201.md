# Motor hazırlığı, 2 Ocak 2027

Dal `motor-0201`, taban `160cca0813`. Tam koşu yapılmadı; bütün motor sayıları kutu denemesindendir (tek işlem). Veri Koşu 1231b'ye yetişmedi, 1231b'den sonraki ilk tam koşuda görünür.

| Liste maddesi | Durum | Değişen yer | Bayrak |
|---|---|---|---|
| 1 peteksiz nokta | yapıldı | `uret_petek.py`: `_yaka_daire`, `_yaka_dik`, `_yaka_kur`, koşu sonu "NOKTA PETEK DIŞINDA" denetimi | `MOTOR_NOKTA_YAKASI=1` |
| 2 kıyı ve ada noktası | yapıldı; kalanlar aşağıda | `uret_petek.py`: `seyrelt`, `mp_koord` | `MOTOR_KIYI_NOKTA=1` |
| 3 KBK | yalnız bayrak taslağı | `KOSU-BAYRAK-TASLAK-0201.txt` | `MOTOR_DOLGU_KBK=1`, **Emre'nin onayını bekler** |
| 4 renkler | yapıldı | `renkler.py`, altı kimlik | yok |
| 5 ckp-bolgeleri | yapıldı | `renkler.py`, `devletler.js`, 20 şehir, 20 madde, m-018582 | yok |
| 7 hat günleri | üçü yapıldı | `d_sinirlar_amerika.js` (üreticisinden), `d_sinirlar_rodezya0201.js`, m-200194 | yok |

İki yeni bayrak kapalıyken kutu çıktısı bit bit aynıdır (Kafkasya 309 petek ve uçtan uca; Mombasa uçtan uca). Mombasa sınaması son kodla yinelendi: yalnız üretim izi satırı farklı.

## Madde 1: nokta kendi peteğinin dışında

**Kök sebep** örtü aşamasındadır, iki koldan gelir:
1. Sınır sırta ya da nehre yaslanırken kenar noktanın üstünden geçer; yaka kilidi noktayı düşürür.
2. Aynı ızgara hücresini paylaşan iki noktadan birinin ham hücresi boş kalır.

Kıyı kesimi, ada, devir ve çöl adımları Kafkasya kutusunda bu mesafeyi değiştirmedi.

**Düzeltme:** nokta, kendisini taşıyan komşu hücreden 2 km paylı dar bir parçayı geri alır. Parça en çok 25 km uzanır.

Dünya, 1231b çıktısı: 6.977 noktanın 41'i peteksiz, 161'i peteğinin dışında (110'u 1 km'den, 43'ü 5 km'den uzak). Eski denetim bunların 16'sını basıyordu. Dünya çapında sonrası ölçülmedi.

| Kutu | Peteksiz ya da dışarıda, önce → sonra | El değiştiren km² | Beklenmeyen kazanç km² |
|---|---|---|---|
| Kafkasya | 22 → 1 | 2.269 | 7,2 |
| Tuna, Balkan, Anadolu | 47 → 5 | 1.394 | 62,5 |
| İran | 22 → 1 | 1.490 | 8,1 |
| Mağrip | 20 → 3 | 2.250 | 5,2 |
| Batı Avrupa | 38 → 3 | 1.492 | 30 |
| Hint | 7 → 1 | 791 | 3,7 |
| Güney Amerika | 12 → 2 | 623 | 6,4 |
| Doğu Asya | 13 → 1 | 556 | 2,0 |
| Kuzey ve Orta Amerika | 11 → 0 | 418 | 283,5 |

Son satırdaki 283,5 km²'nin 280'i tek yerdedir: Sault Ste. Marie'nin Ontario yakasından ABD yakasına geçen uzak parça. Koşudan sonra bakılmalı.

Uçtan uca küçük Kafkasya kutusunda doğru renkli nokta-tarih 434 → 439, yanlış 11 → 8, boyasız 2 → 0. Hopa ve Saylıca düzeldi. Zugdidi boyandı, ama 1555-05-29'da hâlâ Osmanlı renginde (veri Megrelya diyor). Batum, Kutaisi, Sarp ve Murvaneti'deki yanlışlar bu kusurdan değil.

**Kalanlar:** çok yakın ikizler (Adiabene, Kalemegdan, Sirmium, Kalavryta, Aigion, Yeni Sparta, Baetica, Endülüs, Karthago), Tholing, Doesburg, Bosna Brod; suda kalan Beyan G46.5 B71.5, Chaguaramas ve Buir Gölü.

## Madde 2: kıyı ve ada

**Kök sebep, kıyı:** petek ve seyreltme öncesi gövde noktayı örtüyor. `seyrelt()` kıyı çizgisini 0,03° (yaklaşık 3,3 km) payla sadeleştirirken burnu içeri çekiyor. **Düzeltme:** yerleşim halkanın öte yanına geçecekse çevresindeki köşeler sabit tutulur ve halka yeniden sadeleşir.

**Kök sebep, ada:** ızgarada yer bulunamaması tek başına kayıp değildir. Kavaratti'nin adası `mp_koord` içindeki 2 km² eşiğinde atılıyordu. **Düzeltme:** üstünde yerleşim duran ada atılmaz.

| Nokta | Gövdeye uzaklık km, önce → sonra | Kutuda köşe sayısı | En büyük dönem farkı km² |
|---|---|---|---|
| Mombasa | 2,73 → 0 | 3.020 → 3.349 | 283 |
| Jamestown | 2,05 → 0 | 3.059 → 3.084 | 154 |
| Diu | 1,69 → 0 | 4.308 → 4.331 | 89 |
| Port Royal | 0,66 → 0 | 30 → 38 | 26 |
| Ummu'l-Kuveyn | 0,49 → 0 | 4.745 → 5.007 | 179 |
| Lagos | 0,45 → 0 | 4.285 → 4.479 | 296 |
| Tawau kutusu | nokta önce de içerideydi | 6.282 → 6.487 | 440 |
| Bridgetown | 1,09 → 0 | ölçülmedi | ölçülmedi |
| Lastovo | 0,42 → 0 | ölçülmedi | ölçülmedi |
| Norderney, Vardø | sonra 0 | 3.589 → 3.689 · 14.313 → 14.324 | 29 · 23 |
| Koçin | sonra 0 | ölçülmedi | ölçülmedi |
| Kavaratti | 57,69 → 0 | ölçülmedi | ölçülmedi |
| Hithadhoo, Kulhudhuffushi, Banaba, Funafuti | sonra 0 | ölçülmedi | ölçülmedi |

Kutuların yedi günlük kesitinde ülkelerin üst üste bindiği alan hiçbirinde artmadı. Tawau, Mombasa, Bridgetown ve Lastovo son sürümle ölçüldü; ötekiler bir önceki sürümle. Lastovo kutusunda 97 halkanın 5'i hâlâ sadeleşmeden kalıyor; dünya çapında dosya büyümesi ölçülmedi.

**Kalanlar:** Tarawa 0,06 km dışarıda (seyreltmeden önce de öyle). Home Island düzeltmeyle 0,02 km dışarıda (önceki değer ölçülmedi). 22 kıyı noktasının tamamı tek tek denenmedi; koşu sonunda bakılmalı.

## Madde 4: renkler

| Küçük devlet | Eski → yeni | Komşu, eski ΔE | Yeni en yakın doğrudan komşu ΔE |
|---|---|---|---|
| samtshe-atabegligi | #2430d8 → #3c0a6e | ilhanli 3,8 | 17,0 |
| naksa-dukaligi | #4800fc → #5400aa | papalik 6,6 | 19,0 |
| cobanogullari | #a8331e → #820078 | candar 11,7 | 20,9 |
| moritanya | #d824c6 → #286e3c | senegal 12,7 · ispanya 14,4 | 28,8 |
| chamorro | #ba24cc → #14dc64 | ispanya 15,6 | 70,2 |
| yeni-hebridler-kondominyumu | #d82ac6 → #24d890 | vanuatu 1,4 (ardıl) | 26,3 |

`renk_olc.py`: komşu çakışması 11 → 8, yakın ama değmeyen çift 116 → 116, yeni çift yok. Motor samtshe ve naksa'yı okunurluk için biraz açar (#451476, #5604ac).

Kalan sekiz çakışma listede yoktu, dokunulmadı: asti-visconti, macar-sovyet-macaristan-naiplik, ahom-chutiya, ikinci-meksika-konfedere, badusbani-ilhanli, chutiya-yuan, lavo-sukhothai, fransa-kiribati.

## Madde 5: ckp-bolgeleri

Yirmi şehrin `cin-cumhuriyeti` dilimi yeni günde biter, ardına `ckp-bolgeleri` dilimi girer. Yedi şehirde 1911 başlangıcı korundu. Yeni renk komşu çakışması doğurmadı. Pingtan, sahibini Fuzhou'dan alan bir kayıttır; yamada olmadığı için 1 Ekim 1949'a dek Çin Cumhuriyeti kaldı.

## Madde 7: hat günleri

- **Kolombiya-Peru:** başlangıç 1831-11-21. Yerleşim ve m-027259 zaten bu gündeydi.
- **Bolivya-Peru:** hat ve m-200194 imza günü 1909-09-17'ye alındı. Bu güne bağlı yerleşim dilimi yok.
- **Rodezya:** yerleşim ve maddeler doğruydu, hat eksikti. Sekiz dilim eklendi: Zambiya, Güney Afrika ve Botsvana ile 1979-06-01 - 1980-04-18, Mozambik ile 1979-12-12 - 2000-12-31. Mozambik-Zimbabve hattı 1980'den sonra hiç yoktu. Geometri var olan hatlardandır. Yeni veriyle koşulan kutuda Rodezya gövdesi Mart 1979, Ağustos 1979, Şubat 1980 ve 1985'te aynı (390.751 km², fark 0).

Amerika dosyası üreticisiyle yeniden üretildi, 15 Aralık'taki 1923 ucu uzatmaları geri taşındı. Dosyada yalnız bu iki kayıt değişti.

## Koşuya etkisi ve risk

- **Önbellek:** `uret_petek.py`, `renkler.py` ve bayraklar değişti; hiçbir katman 1231b önbelleğinden yararlanamaz. Tam yeniden inşa gerekir.
- **Süre:** 1231b'de motor yaklaşık 17,5 saat, dolgu 15,5 saat sürdü. Yeni kodun ek süresi dünya çapında ölçülmedi. KBK için listedeki ~2,5 saat tahmindir.
- **Durma riski:** yaka adımı sahipsiz yüz ya da boşalan hücre bulursa koşuyu erken (petek aşamasında) durdurur. Dokuz kutuda olmadı. Olursa `MOTOR_NOKTA_YAKASI=0` eski davranışa döner.
- **Denetim sayısı:** "NOKTA PETEK DIŞINDA" artık bütün noktaları paysız sayar; sayı eski koşularla karşılaştırılamaz.

## Sınamalar

- `denetle.py` çıkış 0 (1231b haritasıyla; `ckp-bolgeleri` ve hat günleri dahil, son iki motor commit'inden önce).
- `_kopru_sinav.py` geçti, `_yama_sinav.py` çıkış 0. `_alan_kaybi_sinavi.py` ölçülemedi (girdi verisi yok), `_baglama_onsinav.py` argüman istiyor, koşulmadı.
- `ARAC-UFUK-BANT-GOVDE-SINAV-1117.py` yeni `seyrelt` çağrısına uyduruldu, koşulmadı.
- `paketle.py yenile`, `surum_damgala.py` ve `denetle_yayin.py` koşulmadı; yayın paketleri bu dalda eski.
