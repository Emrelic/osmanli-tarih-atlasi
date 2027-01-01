# Yaslama hızı: uzak yıla atlayınca «Renkler yaslanıyor» neden dakikalarca kalıyor (30.12.2026)

Dal `yaslama-hiz-3012` = `birlesik-3012` (2f8fad3f5) + `cizim-3012` (d07b57ca4) + bu düzeltme.
**Durum: kod bitti; tekrar ölçümü YARIM** (yayın denemesi için 15.19'da durduruldu, bkz. "Eksik").

## Kök neden
Bildirim takılmıyor; hesap gerçekten uzun sürüyor. Ana iş parçacığı ~%80 boş, ağ etkisiz (17 istek, 8 MB).
1. Bir günün ~14.000-16.000 poligon kesimi TEK işçide, birbirini bekleyerek koşuyordu (2000: 88-105 sn işçi süresi).
2. Bir gövde kesimi kısır döngüye giriyor, her yeni günde 10 sn'lik sınır doluncaya kadar bekleniyordu.
3. Çakışma işçisi bitince gövdeler değişiyor, yaslama baştan başlıyordu; yarım kalan şerit kümesi atılıyordu.
4. Çakışma işçisi, kesişmeyen büyük komşu gövdelerin bütün uzak adalarını da tarıyordu.

Eski işin iptali çalışıyor (yeni yılda eski iş bırakılıyor); neden bu değildi.

## Ne değişti
- `js/d_katman.js` `_dHepsi`, `_dYaslaSur`, `_dIsciKos`: bağımsız kesimler en çok 6 işçide (çekirdek − 2; bellek ≤ 4 GB ise 3)
  birlikte koşar. Birbirinin sonucunu okuyan işler sıralı kalır, sonuçlar veriliş sırasıyla toplanır.
- `_dIsciKos` «sonda»: 1 sn'yi geçen gövde kesiminin kırıntısız hâli yan işçide koşar; asıl kesim onun 10 katını
  (en az 5 sn) geçerse bırakılır.
- `_dKumeYarim`: yarıda kalan şerit kümesi kaldığı yerden sürer. `_D_CAKISMA_BEKLE_MS`: çakışma işçisi en çok 20 sn beklenir.
- `js/cakisma_isci.js` `kesisim`: kutusu değmeyen poligonlar kesişim sorusuna girmez. `js/cakisma_hizli.js` `cakismaSurer`.
- `js/app.js` `_atlamaBak`: atlama kapısı, kurulmamışsa D hat katmanını kurar (cizim'in düzeltmesi atlamada da işlesin).

## Ölçüm
Yerel sunucu, başsız Chrome 1200×760, M5 10 çekirdek; makinede başka işler vardı (1 dk yükü 15-34).
Süre = tıklamadan bildirimin SON kapanışına kadar, sn.

**A. cizim birleşmeden önce (yalnız ilk düzeltme: havuz + sonda)**

| Geçiş | Önce | Sonra |
|---|---|---|
| 1453→2000 | 120,5 · 99,8 · 102,7 · 120,8 → ortanca 111,6 | 29,5 · 32,1 (iki ölçüm) |
| 1914→1936 | 75,4 · 91,3 · 66,1 → ortanca 75,4 | 30,5 · 20,5 (iki ölçüm) |

**B. cizim birleşik, son kod — HER HÜCRE TEK ÖLÇÜM, yük parantezde; ortanca DEĞİLDİR**

| Geçiş | Önce | Sonra |
|---|---|---|
| 1453→2000 | 161,4 (16,4) | 34,5 (20,9) |
| 1914→1999-12-10 | 97,5 (15,2) | 43,9 (22,8) |
| 1453→1914-06-15 | 87,7 (16,8) | 35,1 (25,1) |
| 1453→1683-09-12 | 21,2 (16,4) | 6,7 (17,6) |
| 1453→1900-06-15 | 44,1 (16,3) | **57,0 (24,7) — YAVAŞLADI** |
| 1914→1281 | 0,7; çakışma düzeltmesi 4,5 (14,7) | 2,6; çakışma düzeltmesi 2,7 (16,3) |

«Önce» = aynı birleşik kod, bu düzeltme olmadan (iki dalın çatışmasız `git merge-file` birleşimi).
1900'de çakışma işçisi 25,2 yerine 46,2 sn sürdü, yani 20 sn'lik bekleme sınırı aşıldı. Muhtemel sebep yaslama
işçileriyle çekirdek yarışı ve daha yüksek yük; ayrıştırılmadı.

- Ana iş parçacığı: en uzun görev önce 270-520 ms, sonra 240-375 ms (A grubu, 1453→2000 ve 1914→1936). Donma kaynağı yaslama değil.
- JS belleği önce/sonra ~0,9-1,3 GB. Ek işçilerin kendi belleği ÖLÇÜLMEDİ.
- Çakışma işçisi node'da, aynı girdiyle: üç günde de (1683, 1914, 2000) çıktı özeti aynı. Kesişim sayısı 1690→572 · 1118→371 · 1025→442.

## Art arda altı yıl
1914→1936→1950→1960→1980→1990→2000, A grubu, tek ölçüm: 1936'nın yanıtsız kalması iki sürümde de YENİDEN ÜRETİLEMEDİ.
Yanıt gecikmesi önce en çok 0,4 sn; sonra en çok 2,9 sn. «Sonra» ölçümünde yanda ikinci bir ölçüm koşuyordu (sonunda yük 41),
bu yüzden karşılaştırılamaz: gerileme olup olmadığı BİLİNMİYOR. Son kodda ölçülmedi.

## Görüntü
- Haritaya yazılan 14 kaynağın içeriği altı günde de birebir aynı (84/84).
- 1914 ve 2000: beş görünümde de 0 farklı piksel. 1999: genel görünümde 190 piksel, en çok 6/255 (kaynaklar aynı; sebebi aranmadı), yakın görünümlerde 0.
  1683: Viyana'daki 38×38 piksellik hareketli simge farklı, yakın görünümlerde 0. 1281 ve 1900 ekran görüntüleri karşılaştırılmadı.
- Çıktı aynı olduğundan cizim-3012'nin giderdiği kusurlar bu düzeltmeyle geri gelmiş olamaz; işgal taraması (`isgal`) ve çerçeve (`imparatorluk`)
  kaynakları da bu 14'ün içinde.
- cizim'den kalan, bu düzeltmeyle ilgisiz küçük kusurlar: 2000'de Kahul'un (Moldova) altında kırmızı kama; 1914'te Kuzey Rodezya'nın
  Angola ve Kongo kenarında dişler.

## Eksik
- B grubunun 2. ve 3. tekrarı; 1900'deki yavaşlamanın sebebi; son kodda art arda altı yıl ve yanıt gecikmesi.
- `denetle`, `denetle_yayin`, `paketle`, `surum_damgala` koşturulmadı (yasaktı); Safari, telefon, 2-4 çekirdekli makine denenmedi.

## Riskler
- Yaslama sürerken işlemci kullanımı artar (tek çekirdek yerine altıya kadar).
- Sonda çok yavaş makinede geçerli bir kesimi erken bırakabilir; o zaman 0,1 km²'den küçük kırıntılar kaybolur.

## Öneriler (yapılmadı)
- Asıl çare: yaslanmış gövdeleri koşuda hesaplayıp veriyle yayınlamak; tarayıcıda hesap kalmaz (motor işi, Emre kararı).
- 1900 ölçümü yavaşlamayı doğrularsa: çakışma işçisi koşarken yaslama işçi sayısını düşürmek.

## Güncel main ile birleşme ölçümü (31.12.2026, dal `yayin-cizim-3112`)
Yerel sunucu, başsız Chrome, YÜK ALTINDA (1 dk yükü 4-20, harita üretimi sürüyordu). Bellek sınırı (2 GB) yüzünden yeni sürüm
2 işçiyle koştu (4 çekirdek taklidi), Esri zemini ve ek okuma dosyaları kapalıydı, çöp toplama zorlandı; iki sürümde de aynı. Çoğu hücre TEK ölçüm.

| Gün | main (sn) | dal (sn) |
|---|---|---|
| 1700 | 17,9 | 5,5 |
| 1900 | 61,6 | 40,5 |
| 1914 | 80,8 · 93,2 | 63,0 |
| 1920 | 97,6 | 63,1 |
| 1922 | 107,0 | 71,3 |
| 1945 | 150,4 | 78,4 |
| 1954 | 120,1 | 66,3 |
| 1960 | 123,7 | 67,8 |
| 1999 | 126,5 | 75,5 |
| 2000 | 126,3 | 75,7 · 73,2 |

1914, 1999 ve 2000: 1453'ten atlama. Ötekiler: site doğrudan o günde açıldı, perde kalkışından yaslama bitişine.
Açılış (1453, 4 çift): perde ortancası 4,48 → 4,75 sn (aralıklar iç içe); perde + yaslama 7,7 → 6,5 sn.
Ölçülmedi: 6 işçiyle süre ve bellek, art arda uzak yıl gezmede bellek (iki denemede de 2 GB'ı aştı), gerçek telefon, Safari.
Kalan küçük iz: ülke içi ince çizgiler kalkınca yerlerinde yer yer 1-2 piksellik soluk çizik görünüyor (1945 Venezuela, 2000 Mısır).

## İkinci tur: yerel gövde (01.01.2027, dal `hiz2-0101`)
Sebep: 1951'de 634 hat için 23.805 kesim isteği, 106 işçi-saniye. En büyük pay (27 sn), 20-45 bin köşelik gövdelerin bütün hâlde
küçük şeritlerle kesilmesi (2.560 kesişim, 11,6 milyon köşe). `_dYerel` gövdenin şerit kutusu dışındaki zincirini kısaltır (1,4 milyon köşe),
`_dPayDus`/`_dPayKat` büyüyen payın uzak poligonlarını kesime sokmaz: 106 → 59 işçi-sn. Ekrana değen işler toplamın ~%20-25'i.
Aynı makine, 2 işçi, yük altında (eski · yeni, sn): 1951 72,1/66,2/69,7 · 42,4/45,3/46,3; 2000 95,3/98,6 · 58,5/66,1; 1914 49,6/59,2 · 34,4/39,3.
Çıktı: 1453 ve 1683 birebir; 1914, 1951, 2000'de birebir DEĞİL (toplam simetrik fark 19, 456, 350 km², iki taraf ayrı sayılır). Büyük farklar
eskinin kütüphane hatası: Walcheren (164 km²) Belçika'daydı, Negev'de 64 km² Mısır'daydı; yenide Hollanda ve İsrail'de.
Kalan pay: gövde birleştirme (22 sn, 15'i düşen ve yeniden denenen kesimler), şerit kurulumu (17 sn), şerit engelleri (10 sn).
Yapılmadı: görünen alan önce (şerit yalnız kutusu değen hatlara bağlıdır, mümkün; yaslama sırası yeniden yazılır), koşuda önceden hesap.
İşçi mesajlarını düz diziye paketlemek denendi: %1-5, alınmadı.
