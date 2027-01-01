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
İşçi mesajlarını düz diziye paketlemek denendi: %1-5, alınmadı.

### Çıktı farklarının örneklemi
1914, 1951, 2000: 0,005 km²'den büyük 229 fark parçası, toplam 432 km². Büyükler (Walcheren, Negev) dışından rastgele 15'i
(tohum 20270101), ölçüt en yakın hattın yanı ve parçanın kaç sahibi olduğu: 11'i düzelme, 4'ü kötüleşme (0,014-0,088 km²).
Kötüleşen dördü aynı tür: eskide hattın yanlış yanındaki renk, yenide hat boyunca boş kıl. Bütün 229 parçada üst üste binme
80 → 21 (32,1 → 0,8 km²), boş kıl 23 → 97 (1,7 → 4,6 km²; en büyüğü 0,3 km²).

### Görünen alan önce
Şeridi ekrana (+%10) değen hatlar baştan sona işlenip yazılır, kalanı arkadan gelir; son birleştirme ilk turun gövdelerini yeniden kullanır.
Hatların %70'inden çoğu ekrandaysa ya da 60'tan az hat varsa tek tur. Kaydırmada yeni görünen hat varsa sıra 250 ms sonra yeniden kurulur.
Aynı makine, 2 işçi, yük altında; sn, eski (ea2e7548b4) → yeni görünen / yeni toplam:
| | 1951 | 2000 |
|---|---|---|
| 1920×911 z5.5 | 73,2 · 78,8 → 19,5 · 19,7 / 48,8 · 49,7 | 94,7 · 93,7 → 19,5 · 17,7 / 69,1 · 64,7 |
| telefon 412×915 (tek ölçüm) | 69,7 → 16,9 / 44,4 | 86,1 → 17,2 / 61,6 |
Son hâl 1453, 1683, 1914, 1951, 2000'de cb010e0169 ile birebir. İlk yazmanın ekran içi, son hâlden 0 (1914), 2,3 (1951), 2,3 km² (2000) farklı.
Görünen alanın kalan süresinin çoğu çakışma işçisini beklemektir (1951: ilk tur 4,4 sn'de hazırdı, işçi 15,1 sn'de bitti).

### Yazı, gün damgası, çakışma beklemesi (01.01.2027, d68d99f8c1 sonrası)
Emre'nin 1683 bulgusu: yazı telefonda hep açıktı. İş asılı kalmıyordu; her gün değişiminde ve çakışma işçisi bitince baştan başlıyordu.
Başsız Chrome, 2 işçi, 1683; yazının açık kaldığı sn / izlenen sn (telefon 412×915, işlemci 4x yavaş; gerçek telefon değil):
| | ea2e7548b4 telefon | d68d99f8c1 telefon | yeni telefon | ea2e7548b4 masaüstü | yeni masaüstü |
|---|---|---|---|---|---|
| tek tarihte bekleme | 9,4 | 6,5 | 0 | 4,6 | 0 |
| 15 adım, 2 sn arayla | 34,0 / 39,9 | 30,4 / 37,8 | 0 / 38,5 | 23,6 / 32,8 | 0 / 32,1 |
| oynatma | 27,1 / 31,6 | 11,6 / 31,1 | 0 / 32,0 | 6,5 / 30,6 | 0 / 30,4 |
Bu tablodaki 0'lar ara sürümdendir ve kısmen gizlemeydi (telefonda 5-7 sn ham hat yazısız kalıyordu); geçerli ölçüm aşağıdadır.
Kural: ekrandaki hat aralıksız 1,5 sn ham kaldıysa bildirim yanar, gün değişimi süreyi sıfırlamaz. Oynatırken ve art arda günlerde
küçük simge, beklerken yazı; telefonda "Sınırlar oturuyor…". 1683, [5,46] z5.5 (ekranda hat var), telefon kipi, sn:
| | yazı önce (e59f4e5992) | yazı sonra | simge sonra | bildirimsiz en uzun ham, önce → sonra |
|---|---|---|---|---|
| bekleme | 6,1 | 6,3 | 0 | 1,1 → 1,0 |
| 15 adım + bitişi | 26,1 | 1,9 | 31,7 | 4,4 → 1,1 |
| oynatma 30 sn | 2,3 | 0 | 11,8 | 4,3 → 1,0 |
Geri kaçma: oturmuş ekran, çakışma sonucu ya da veri dilimi inince ham yazılıyordu. Dilim yapay indirilerek, son hâlden farklı piksel:
1914 36 → 14.232 → 36, 1951 13 → 1.578 → 13 (e59f4e5992); 17b60c40b9'da ikisinde de geri kaçma yok.
İşçiler öldürülünce (1683 ve 1951) iş bitti, yazı kapandı; asılan istekler 10 sn'de düştü.
Bellek (telefon kipi, beş durak, iş bitince JS yığını): 499 · 508 (ea2e7548b4), 497 (d68d99f8c1), 504 · 493 MB (e59f4e5992): fark yok.
Uzak yıllarda kesintisiz gezinmede bütün sürümler başsız Chrome'da 3 GB sınırına 1-5 dakikada dayandı; 15 dakikalık eğilim ÖLÇÜLEMEDİ.
AÇIK: telefon kipinde kesintisiz oynatmanın 2. dakikasında, iş sürerken JS yığını canlıdan fazla: ea2e7548b4 627-689, d68d99f8c1 697,
yeni 769-809 MB. Ara sonuç belleğini silmek farkı kapatmadı; sebebi bulunamadı. Gerçek telefonda ölçülmedi.
Gün damgası: 1870 → 1873 → 1870 → 1871 → 0,3 sn sonra 1870 → kaydırma (işçi 400 ms geciktirildi): 06e616e807 1870 ekranına iki kez 1871
yazdı ve harita bozuk kaldı; düzeltmeden sonra yanlış yazma yok, son hâl öncekiyle birebir.
Kaydırma: 1951'de son birleştirme sürerken İber'e atlayınca d68 ham sınırı 6,5 sn yazısız gösterdi; 06e616e807'de yazı açık kaldı.
İlk tur çakışma işçisini beklemez (bu Mac, 1951, 2 işçi): görünen alan 22,7 → 7,5 sn; 2000: 23,4 → 9,7. Toplam belirgin değişmedi (65 → 57, 89 → 85).
Son hâl 17b60c40b9'da 1453, 1683, 1914, 1951, 2000 için d68 ile birebir.
Çakışma işçisinin süresi: 2000'de kesişim sınaması 9,8 ve farklar 9,3 sn. Kesişim kutuya kısaltıldı (28,1 → 13,8 sn, düğümde, çıktı birebir).
Farkı kısaltmak çıktıyı değiştirdi, alınmadı.
Kaydırma takılması: işçi mesajları değil. Profilde en uzun parça `kenarHesapla`nın ana parçacıktaki birleştirmesi (~0,8 sn), bellek temizliği
(0,6-0,9 sn) ve haritanın kendi çizimi. Düzeltilmedi.

### Kalıcı çare: yaslanmış gövdeyi koşuda üretmek (yapılmadı, Emre kararı)
1. Aynı hesap koşu sonunda her dönem için bir kez yapılır, gövdeler hatta oturmuş olarak yayınlanır; tarayıcıda kesim kalmaz.
2. Gövde hem devlet dönemine hem o gün etkin hatlara bağlıdır: her hat başlangıç ve bitişi yeni bir gövde sürümü demektir, veri büyür (ölçülmedi).
3. Yalnız değişen gövdeyi fark olarak saklamak büyümeyi sınırlar; hukukî/fiilî görünüm iki ayrı sonuç ister.
4. Hat verisi değişince yaslama adımı yeniden koşar; petek koşusundan ayrı, kısa bir adım olabilir (süresi ölçülmedi).
5. Motor dosyalarına dokunmadan, koşu çıktısını okuyan ayrı bir betikle bir yılda denenip boyut ve süre ölçülmeli.
