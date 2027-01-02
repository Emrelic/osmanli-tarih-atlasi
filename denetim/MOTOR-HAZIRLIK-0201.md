# Motor hazırlığı, 2 Ocak 2027

Dal `motor-0201`, taban `160cca0813`. Tam koşu yapılmadı. Petek aşaması bütün dünya girdisiyle çöl tavanına kadar koşuldu; sonraki aşamalar kutularda uçtan uca denendi. Veri Koşu 1231b'ye yetişmedi, 1231b'den sonraki ilk tam koşuda görünür.

| Liste maddesi | Durum | Değişen yer | Bayrak |
|---|---|---|---|
| 1 peteksiz nokta | yapıldı | `uret_petek.py`: `_yaka_daire`, `_yaka_dik`, `_yaka_kur`, koşu sonu "NOKTA PETEK DIŞINDA" denetimi | `MOTOR_NOKTA_YAKASI=1` |
| 2 kıyı ve ada noktası | yapıldı; kalanlar aşağıda | `uret_petek.py`: `seyrelt`, `mp_koord` | `MOTOR_KIYI_NOKTA=1` |
| 3 KBK | yalnız bayrak taslağı | `KOSU-BAYRAK-TASLAK-0201.txt` | `MOTOR_DOLGU_KBK=1`, **Emre'nin onayını bekler** |
| 4 renkler | yapıldı | `renkler.py`, altı kimlik | yok |
| 5 ckp-bolgeleri | yapıldı | `renkler.py`, `devletler.js`, 20 şehir, 20 madde, m-018582 | yok |
| 7 hat günleri | üçü yapıldı | `d_sinirlar_amerika.js` (üreticisinden), `d_sinirlar_rodezya0201.js`, m-200194 | yok |

İki yeni bayrak kapalıyken çıktı bit bit aynıdır: son kod ile tabanın (`160cca0813`) motoru Mağrip kutusunda aynı `donemler`, `devletler_harita`, `bolgeler` ve `petek_govde` dosyalarını verdi (üretim izi satırı dışında).

## Madde 1: nokta kendi peteğinin dışında

**Kök sebep** örtü aşamasındadır, iki koldan gelir:
1. Sınır sırta ya da nehre yaslanırken kenar noktanın üstünden geçer; yaka kilidi noktayı düşürür.
2. Aynı ızgara hücresini paylaşan iki noktadan birinin ham hücresi boş kalır.

Kıyı kesimi, ada, devir ve çöl adımları Kafkasya kutusunda bu mesafeyi değiştirmedi.

**Düzeltme:** nokta, kendisini taşıyan komşu hücreden 2 km paylı dar bir parçayı geri alır. Parça en çok 25 km uzanır.

Dünya, 1231b çıktısı: 6.977 noktanın 41'i peteksiz, 161'i peteğinin dışında (110'u 1 km'den, 43'ü 5 km'den uzak). Eski denetim bunların 16'sını basıyordu.

**Bütün dünya, bu dalın verisi** (7.221 nokta, taslak bayraklar, tek işlem, çöl tavanı öncesi; çıkış 0, 280 sn, tepe bellek 4,3 GB):

| | Bayrak kapalı | Açık |
|---|---|---|
| Peteksiz ya da dışarıda | 209 | 17 |
| Peteksiz | 39 | 9 |
| 1 km'den uzak | 112 | 4 |

207 nokta yaka aldı, 14.361 km² el değiştirdi. Beklenmeyen kazanç dünyada toplam 148 km²; 100 km²'yi aşan yok, en büyüğü Dehlek-i Kebîr 24,1 km². Daha kötüye giden nokta yok. Weipa Misyonu 13.986 → 13.985 km².

Kalan 17: peteksiz olan Adiabene, Kalemegdan, Endülüs, Eski Kahire, İfrîkıye, Kalavryta, Mısır, Remle ve Sirmium; dışarıda olan Yeni Sparta 29,7 km, Baetica 26,0, Karthago 2,5, Aigion 2,5, Doesburg 0,4, Charax Spasinou 0,4, Orsova 0,3, Zanda 0,0.

Aşağıdaki kutu sayıları önceki sürümdendir; kutu kenarı etkisi taşır, dünya sayısı geçerlidir.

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

Son satırdaki 283,5 km²'nin 280'i Sault Ste. Marie'deydi; bütün dünya koşusunda bu kayma yok.

### Bağımsız denetimde bulunan durma (K1)

Önceki sürüm bütün dünyada 2. dakikada duruyordu. Örtüde Cape York'ta 74.500 km²'lik bir delik var (bayraktan bağımsız; kapalıyken sonraki adımlar dolduruyor). Yaka adımı deliği "sahipsiz yüz" sayıyordu, ham hatlarla yeniden kurmak da Weipa'ya büyük bir kayma doğuruyordu. Şimdi girdi kurulmuş yüzlerin halkalarıdır; sahipsiz yüz yakanın içindeyse yakaya, değilse ham hücresine gider ve adıyla basılır. İkisi de yoksa koşu yine durur.

### Yakası olup 1281'den sonra `__BOSLUK__` dilimi taşıyan 14 nokta

Bu dilimlerde yaka alanı haritada delik görünür; önceden komşunun rengindeydi. Çözüm veri işidir (boşluk doldurma merdiveni).

| Nokta | Yaka km² | Boşluk dilimi |
|---|---|---|
| Ağmât | 832 | 1488-01-01 - 1524-01-01 · 1659-01-01 - 1668-07-01 |
| Buraymî | 528 | 1818-09-09 - 1845-01-01 |
| Blida | 457 | 1300-01-01 - 1312-01-01 |
| Arkot | 264 | 1646-01-01 - 1656-01-01 |
| Ston | 178 | 1281-01-01 - 1333-01-01 |
| Kasrülkebîr | 174 | 1659-01-01 - 1667-01-01 |
| Culfa | 68 | 1747-06-20 - 1751-01-01 · 1917-11-07 - 1918-07-20 · 1918-11-03 - 1919-05-24 · 1919-07-20 - 1920-07-28 |
| Belluno | 25 | 1281-01-01 - 1404-01-01 |
| Thane | 17 | 1350-01-01 - 1429-01-01 |
| Nakhon Phanom | 16 | 1281-01-01 - 1353-01-01 |
| İşkâşim | 13 | 1281-01-01 - 1883-08-15 |
| Selâ | 13 | 1659-01-01 - 1668-06-18 |
| Manama | 13 | 1281-01-01 - 1331-01-01 |
| Gondokoro | 13 | 1885-01-26 - 1899-01-19 |

Uçtan uca küçük Kafkasya kutusunda doğru renkli nokta-tarih 434 → 439, yanlış 11 → 8, boyasız 2 → 0. Hopa ve Saylıca düzeldi. Zugdidi boyandı, ama 1555-05-29'da hâlâ Osmanlı renginde (veri Megrelya diyor). Batum, Kutaisi, Sarp ve Murvaneti'deki yanlışlar bu kusurdan değil.

## Madde 2: kıyı ve ada

**Kök sebep, kıyı:** petek ve seyreltme öncesi gövde noktayı örtüyor. `seyrelt()` kıyı çizgisini 0,03° (yaklaşık 3,3 km) payla sadeleştirirken burnu içeri çekiyor. **Düzeltme:** yerleşim halkanın öte yanına geçecekse çevresindeki köşeler sabit tutulur ve halka yeniden sadeleşir.

**Kök sebep, ada:** ızgarada yer bulunamaması tek başına kayıp değildir. Kavaratti'nin adası `mp_koord` içindeki 2 km² eşiğinde atılıyordu. **Düzeltme:** üstünde yerleşim duran ada atılmaz.

**Bağımsız denetimde bulunan geç durma (K2):** `v_parcalar` aynı eşiği ayrıca yazdığı için küçük adada tâbi dönem olsaydı koşu saatler sonra dururdu. Artık süzgeç tektir: `v_parcalar` doğrudan `mp_koord`a sorar. Bugünkü veride böyle bir nokta yok; eşik altı adada duran beş nokta (Bâdis, Kavaratti, Kulhudhuffushi, Kwajalein, Swains) tâbi dönem taşımıyor.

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

Kutuların yedi günlük kesitinde ülkelerin üst üste bindiği alan hiçbirinde artmadı. Tawau, Mombasa, Bridgetown ve Lastovo son sürümle ölçüldü; ötekiler bir önceki sürümle. Lastovo kutusunda 97 halkanın 5'i hâlâ sadeleşmeden kalıyor; 1231b'nin yayın halkalarının %8 örnekleminde (14.381 halka) köşe sayısı %4 arttı, 10 halka aslına döndü.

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

**Uzak yakınlıklar:** yedi yeni renge ΔE 9'dan yakın olan bütün devletler, aynı gün yaşayan noktalarıyla ölçüldü; hiçbiri komşu değil. Çobanoğulları-Pskov (ΔE 5,0) hiç aynı gün haritada değil. Aynı gün 2.000 km'den yakın olanlar: naksa-antakya prinkipsliği 963 km (ΔE 8,3, 1268'e dek), samtshe-çağatay 1.410 km (8,8), ckp-manipur 1.513 km (8,4), Yeni Hebridler-Tuvalu 1.561 km (4,8), çobanoğulları-ferrara 1.842 km (6,8), naksa-tubu-tibesti 1.855 km (6,4), Yeni Hebridler-Nauru 1.919 km (2,3). Hepsi bırakıldı.

Kalan sekiz çakışma listede yoktu, dokunulmadı: asti-visconti, macar-sovyet-macaristan-naiplik, ahom-chutiya, ikinci-meksika-konfedere, badusbani-ilhanli, chutiya-yuan, lavo-sukhothai, fransa-kiribati.

## Madde 5: ckp-bolgeleri

Yirmi şehrin `cin-cumhuriyeti` dilimi yeni günde biter, ardına `ckp-bolgeleri` dilimi girer. Yedi şehirde 1911 başlangıcı korundu. Yeni renk komşu çakışması doğurmadı. Pingtan, sahibini Fuzhou'dan alan bir kayıttır; yamada olmadığı için 1 Ekim 1949'a dek Çin Cumhuriyeti kaldı.

## Madde 7: hat günleri

- **Kolombiya-Peru:** başlangıç 1831-11-21. Yerleşim ve m-027259 zaten bu gündeydi.
- **Bolivya-Peru:** hat ve m-200194 imza günü 1909-09-17'ye alındı. Bu güne bağlı yerleşim dilimi yok.
- **Rodezya:** yerleşim ve maddeler doğruydu, hat eksikti. Sekiz dilim eklendi: Zambiya, Güney Afrika ve Botsvana ile 1979-06-01 - 1980-04-18, Mozambik ile 1979-12-12 - 2000-12-31. Mozambik-Zimbabve hattı 1980'den sonra hiç yoktu. Geometri var olan hatlardandır. Yeni veriyle koşulan kutuda Rodezya gövdesi Mart 1979, Ağustos 1979, Şubat 1980 ve 1985'te aynı (390.751 km², fark 0).

Amerika dosyası üreticisiyle yeniden üretildi, 15 Aralık'taki 1923 ucu uzatmaları geri taşındı. Dosyada yalnız bu iki kayıt değişti.

## Koşu hazırlığı: DEM dosyaları

`veri-kaynak/yukseklik/*.tif` git'te yoktur; yeni koşu ağacında elle kopyalanmazsa motor eğim yüzeyini kuramaz ve durur. Ağaç kurulunca (`-c` APFS klonudur, yer kaplamaz):

```
cp -c ~/atlas-kosu-1231b.noindex/agac/veri-kaynak/yukseklik/etopo2022_30s_dunya.tif <KOŞU AĞACI>/veri-kaynak/yukseklik/
cp -c ~/atlas-kosu-1231b.noindex/agac/veri-kaynak/yukseklik/etopo2022_30s_atlas.tif <KOŞU AĞACI>/veri-kaynak/yukseklik/
```

Özetler `KAYNAK.md` ile tutuyor: dunya `7bb4779f`, atlas `4d660c82`. Bu iki dosya kopyalanmadan 1231b ağacı silinmemeli. `kosu_bas.sh` bayrakları kendi içinde yazar; `MOTOR_NOKTA_YAKASI=1`, `MOTOR_KIYI_NOKTA=1` ve KBK kararı oraya da eklenmeli.

## Koşuya etkisi ve risk

- **Önbellek:** `uret_petek.py`, `renkler.py` ve bayraklar değişti; hiçbir katman 1231b önbelleğinden yararlanamaz. Tam yeniden inşa gerekir.
- **Süre:** 1231b'de motor yaklaşık 17,5 saat, dolgu 15,5 saat sürdü. Yaka adımı birkaç saniye, kıyı koruması yaklaşık 2-3 dakika ekler (örneklemden). KBK için listedeki ~2,5 saat tahmindir.
- **Durma riski:** yaka adımı sahipsiz yüz ya da boşalan hücre bulursa koşuyu erken (petek aşamasında) durdurur. Bütün dünya girdisiyle olmadı. Olursa `MOTOR_NOKTA_YAKASI=0` eski davranışa döner.
- **Denenmeyen:** bütün dünyada çöl tavanından sonraki adımlar. Uçtan uca yalnız iki kutuda koşuldu.
- **Bozuk kenar:** çöl tavanı öncesi 65 bozuk kenar var, betiğin tabanı 22. Bayraklar kapalıyken 66; bu dalın motor değişikliğinden gelmiyor, araştırılmadı.
- **Denetim sayısı:** "NOKTA PETEK DIŞINDA" artık bütün noktaları paysız sayar; sayı eski koşularla karşılaştırılamaz.

## Sınamalar

- **Uçtan uca, taslak bayrakların tamamıyla** (gövde, dönemler, anlık görüntü, ayrı süreçte dolgu): Kavaratti ve Mağrip kutularında motor 0, dolgu 0; yalıtılan hata 0, dolgu çakışması 0. Kavaratti ve Bâdis'e yapay tâbi dönem eklendi. Aynı Kavaratti kutusu eski süzgeçle `vk uzunluğu` hatasıyla durdu.
- `ARAC-KIYI-NOKTA-SINAV-0201.py` (yeni, K2 birim sınaması) geçti; eski kodda kalıyor.

- `denetle.py` çıkış 0 (1231b haritasıyla; `ckp-bolgeleri` ve hat günleri dahil, son iki motor commit'inden önce).
- `_kopru_sinav.py` geçti, `_yama_sinav.py` çıkış 0. `_alan_kaybi_sinavi.py` ölçülemedi (girdi verisi yok), `_baglama_onsinav.py` argüman istiyor, koşulmadı.
- `ARAC-UFUK-BANT-GOVDE-SINAV-1117.py` yeni `seyrelt` çağrısına uyduruldu, koşulmadı.
- `paketle.py yenile`, `surum_damgala.py` ve `denetle_yayin.py` koşulmadı; yayın paketleri bu dalda eski.
