# Orta Avrupa gezisi — kararlar ve ek listeler (KASA, 31.12.2026)

Bulgular `GEZI-ORTA-AVRUPA-3112.tsv`dedir. Burada genel koordinatörün kararları ve düzeltmeye geçmeden yapılacaklar durur.
Veri değiştirilmedi. Dayanaklar düzeltmeden önce metinden okunacak.

## 1. Versay (imza 28.06.1919): tek kural yok, yer yer (genel koordinatör, 31.12.2026)

| Yer | Karar | Veride bugün |
|---|---|---|
| Alsas-Loren | İSTİSNA. Versay md. 51 egemenliği 11.11.1918'den geçerli sayar; `d:` Fransa Kasım 1918'de kalır. Başlangıç 11.11 mi, fiilî giriş günü mü: md. 51 metninden okunup beyan edilecek | Fiilî giriş günleri: Colmar 1918-11-18, Metz 1918-11-19, Strazburg 1918-11-21 |
| Poznan | 27.12.1918 → 28.06.1919: `d:` almanya + `isg:` Polonya; `d:` Polonya 28.06.1919'dan | `d:` Polonya 27.12.1918'den (alt ajan bulgusu) |
| Toruń, Chełmno | F8 uygulanır; devirden önce Polonya fiilen yoksa `isg:` yazılmaz | Toruń 1920-01-18; Chełmno alt ajan bulgusu |
| Eupen, Malmedy | F8 kendiliğinden uygulanmaz: md. 34 devri halk danışmasına ve Milletler Cemiyeti kararına bağlar; gün kaynakla belirlenecek | İkisi de 1920-01-10, `isg:` yok |

## 2. Eksik nokta: Polonya Koridoru

Danzig'in peteği bütün Baltık kıyısını kaplıyor, Polonya denize çıkmıyor. Şu yerler veride yok (ad araması, 31.12.2026):
Puck · Kartuzy · Tczew · Wejherowo · Gdynia (yalnız var olduğu yıllar; kuruluş günü kaynaktan).
Nokta eklendiğinde etkisi koşu 1231'den sonraki ilk tam koşuda görünür. Almanca adlarla (Putzig, Karthaus, Dirschau, Neustadt) mükerrer taraması eklemeden önce yapılmalı.

**Weimar ve Wiesbaden** da veride yok (ad araması, 31.12.2026). Bu yüzden Saksonya-Weimar ve Nassau haritada hiç görünmüyor;
nokta eklenirken iki künyenin `d:` dönemleri de yazılmalı.

## 3. Hilal biçimli dilimler: 1923-01-24'ten ÖNCE kalıcı, o gün düzeliyor (31.12.2026)

| Gün | Yer | Görüntü |
|---|---|---|
| 1920-11-15 | Zittau-Bautzen ve Jeseník-Olomouc | GEZI-ORTA-AVRUPA-3112-GORUNTU/hilal-1920-11-15.jpg |
| 1922-06-03 | aynı iki yer | GEZI-ORTA-AVRUPA-3112-GORUNTU/hilal-1922-06-03.jpg |

Bulgu dosyasında "kesin" yazıyor, ama **kalıcı bozukluk olduğu kanıtlanmadı.** İki karede de "Renkler belgeli (D) sınır hatlarına yaslanıyor…"
yazısı açık. `js/d_katman.js` bu sürede ekranda ham gövdenin durduğunu ve hesap bitince düzeldiğini söylüyor (1923-09-01'de 47,4 sn ölçülmüş).
Hilaller bu geçici ham görüntü olabilir. Yaslama bitene kadar beklenerek yeniden çekilecek; sonuç buraya yazılacak.

**Sonuç: 1922-06-20'de hilaller kalıcıdır.** Yaslama gerçekten bittikten sonra (1922-06-20, z5: hesap 76 sn sürdü, 287 kayıt yaslandı, 51 yama atlandı,
zaman aşımına düşen kesim 0) Zittau-Bautzen ve Jeseník-Opava hilalleri yerinde. Yaslamadan önceki ham karede de aynı biçimdeler.
Yani hilaller koşu 1228'in ham gövdesinde; yaslama onları üretmiyor. Motorda hangi adımın ürettiği ÖLÇÜLMEDİ.
1923-01-24'te ise yaslama hilalleri siliyor; Zittau ve Jeseník yanında küçük kırmızı kırıntılar kalıyor (hilal-1923-01-24-oturmus.jpg).
O gün hattın son parçası d1923-de-cs-4 yürürlüğe giriyor (de-cs-1, 2, 3: 1920-01-10'dan beri). Bağ şüphesi: hat eksikken yaslama bu kesimi atlıyor; ölçülüyor.
Görüntü: hilal-1922-06-20-ham.jpg, hilal-1922-06-20-oturmus.jpg. Veride bu şeritlerin sahibi yok: Jeseník ve Opava 1918-1938'de cekoslovakya, Zittau ve Bautzen almanya.

### 3b. Kök neden bulundu: hattın 523 km'lik parçası 1920-01-10..1923-01-24 arasında eksik (31.12.2026)

Yukarıdaki "1923-01-24'te yaslama siliyor" cümlesi YANLIŞTI: o gün ham gövdenin kendisi temizleniyor.
Ham gövde (koşu 1228, `data/devlet_harita_ust.js` + `devlet_parcalar*.js`) 0,05° x 0,02° ızgarada sayıldı:

| Gün | Zittau kuzeyi, Çekoslovakya hücresi | Jeseník-Opava, Polonya hücresi | O arada başlayan hat |
|---|---|---|---|
| 1920-01-09 | 0 | 0 | |
| 1920-01-11 | 100 | 0 | d1923-de-cs-1, 2, 3 (1920-01-10) |
| 1920-07-27 | 100 | 0 | |
| 1920-07-29 | 100 | 518 | d1923-cs-pl-1 (1920-07-28) |
| 1923-01-23 | 100 | 518 | |
| 1923-01-25 | 0 | 0 | d1923-de-cs-4 (1923-01-24) |
| 1923-10-30 | 0 | 0 | (hepsi 1923-10-29'da bitiyor) |

- **Nokta eksiği değil:** hattın 25 km yakınındaki, o tarihte sahibi olan 7 nokta (Glatz, Broumov, Jeseník, Opava, Ostrava, Zittau, Hrádek nad Nisou) doğru yakada ve doğru sahipte.
- **Neden hat günü:** de-cs-2 doğuda 14,81 D'de bitiyor, cs-pl-1 batıda 18,33 D'de başlıyor; aradaki de-cs-4 üç yıl geç başlıyor.
  Motorun sınır kısıtı (`uret_petek.py` `_sinir_kisit_uygula`, 80 km koridor) toprağı o gün geçerli hatlar arasında bölüşüyor;
  aradaki hat yokken açık uçtaki koridor yay biçiminde karşı devlete yazılıyor. Bu son adım koddan ve gün örtüşmesinden ÇIKARIM; deneme koşusu yapılmadı.

**Düzeltme satırı (uygulanmadı; Mac'te uygulanacak)**: `data/d_sinirlar_avrupa_orta.js:20`, d1923-de-cs-4
- `"f":"1923-01-24"` yerine `"f":"1920-01-10"`
- `not` sonuna: "f 1920-01-10: Versay md. 82 (3 Ağustos 1914 Avusturya-Macaristan–Almanya sınırı, Almanya–Çekoslovakya sınırıdır) + md. 83 (Silezya parçasından vazgeçme); yürürlük günü, de-cs-1..3 ile aynı. Haatsch 1923-01-24'te ÇS'ye geçti: bu küçük fark 1920-1923 arasında hatta gösterilmiyor (kesinlik 10 km), BEYANLI YAKLAŞIKLIK."
- `dayanak`a: Versay md. 82-83, https://avalon.law.yale.edu/imt/partiii.asp (okundu, 31.12.2026).

Md. 83'teki yedi üyeli komisyon Polonya–Çekoslovakya hattı içindir; Almanya–Çekoslovakya hattının başlangıcını geciktirmez.
Hat motor girdisidir: koşu 1231'e yetişmedi; düzeltme girdikten sonraki ilk tam koşuda görünür.
Aynı tür açık uç başka yerlerde de olabilir (bir hattın devamı yok ya da geç başlıyor); öteki hatlar TARANMADI.

## 4. Alsas-Loren, 11-22 Kasım 1918: hat günü ile şehir günleri uyuşmuyor (31.12.2026)

Ham gövdede (koşu 1228) ölçüldü: 1918-11-12'de Strazburg, Colmar ve Mulhouse veride Almanya, boyada Fransa. Metz iki yanda da Almanya. 1918-11-22'de hepsi uyuşuyor.
Sebep: `d1918-fr-de-isgal` hattı 1918-11-11'de başlıyor, motor o gün toprağı hatta göre kesiyor; şehirlerin sahibi ise 17-21 Kasım'da değişiyor.
Belfort ayrı: veri Fransa, boya 1918-11-18'e dek Almanya (10 ve 12 Kasım'da ölçüldü, 19 Kasım'da düzelmiş). 1871-1918 Fransa-Almanya hattının koordinatı yok (`d1871-fr-de-frankfurt`, sınıf YOK); bağ ölçülmedi.

**Versay md. 51 okundu** (https://avalon.law.yale.edu/imt/partiii.asp, 31.12.2026): 1871'de bırakılan topraklar
"are restored to French sovereignty as from the date of the Armistice of November 11, 1918". Bölüm 1'deki açık soru ("11.11 mi, fiilî giriş günü mü") böylece metinle cevaplı: 11.11.1918.

**Öneri (uygulanmadı):** Strazburg, Colmar, Metz, Mulhouse için Almanya dönemi 1918-11-11'de biter, Fransa o gün başlar; `kaynak:`a md. 51, `ic_not`a fiilî giriş günleri (Mulhouse 17, Colmar 18, Metz 19, Strazburg 21 Kasım) yazılır.
Kırılma günü kayınca Değişmez 2 için maddeye bakılır: 1918-11-11'de Compiègne maddesi var. Hat değişmez. Koşu 1231'e yetişmedi; düzeltme girdikten sonraki ilk tam koşuda görünür.
