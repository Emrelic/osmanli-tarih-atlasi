# Kıyı tasarımı: renkler neden kıyıya oturmuyor (#469, #746, #747, #748, #787)

KASA, 2 Ocak 2027. Yalnız ölçüm ve tasarım; motor, veri ve site dosyası değişmedi. Ölçülen ağaç: `origin/main` 38a235bca7.
Betikler: `denetim/ARAC-KIYI-OLC-0201.py`, `denetim/ARAC-KIYI-DUNYA-0201.py`.

## Sonuç
1. **Yıla göre değişen kıyı yalnız Aral için gerekli.** Kuzey Hazar ve Urmiye'de tek kıyı kaynağı yeter.
2. **Aral için de motor değişmeden çözüm var:** göl tabanı motorda kara olur, gölün o yılki hâlini site maske olarak çizer.
3. **Öneri:** üç veri yaması + iki küçük betik/js değişikliği, zaten yapılacak bir tam koşuya bindirilsin. Motor kodu değişmez.
4. Dünya genelinde OSM kıyısına geçiş ayrı iştir; aşağıdaki tuzaklar çözülmeden yapılmamalı.

## Bugün üç ayrı kıyı var
| Nerede | Kaynak |
|---|---|
| Motor (renkleri keser) | Natural Earth 10m kara − Natural Earth gölleri − `data/goller.js` (Aral) |
| `js/kiyi.js` (yakınlık 4,4 ve üstü; su maskesi, en çok 4 km kaydırma) | OSM kara + Natural Earth gölleri |
| Alttaki resim | Esri World Physical |

KIYI-1227 maskesi denize taşan rengi örtüyor, ama motorun hiç boyamadığı karayı boyayamıyor. Notlardaki kusur budur.

## Ölçüm (km², z8 piksel; Esri suyu renge göre ayrıldı)
"Boyasız" = Esri'nin kara gösterdiği, motorun deniz/göl sayıp boyamadığı yer. Petek sahipsizliği ayrıca sayılmadı.

| Not | Alan | Boyasız, bugün | OSM kıyısıyla | Kazanç |
|---|---|---|---|---|
| #746 Volga ağzı | 16.804 | 3.070 | 253 | %92 |
| #747 Atırav güneydoğusu | 10.919 | 4.482 | 542 | %88 |
| #787 kuzeydoğu Hazar (1900) | 18.968 | 7.417 | 779 | %89 |
| Kuzey Hazar kutusu (46,3-54,2 D · 44,3-47,6 K) | 224.464 | 8.739 | 1.747 | %80 |
| #748 Aral (2000) | 90.445 | 18.628 | 75 | %99,6 |
| #469 Urmiye güneyi | 991 | 3 | 3 | yok |

- **Hazar:** OSM kıyısı Esri suyunun bir bölümünü de kara sayar (kutuda 1.291 → 4.408 km²). Renk orada resmin suyunu örter; maske aynı kıyıyı çizdiği için ekranda tutarlı kalır.
- **Urmiye:** kusur ters yönde: renk suya taşıyor (502 km²). OSM maskesi gölü Natural Earth'ten aldığı için fark etmez. Çare HydroLAKES kıyısıdır (önceki ölçüm: 455-485 → 131-158 km²).
- **Aral:** `goller.js`teki 23 köşeli el çizimi 73.945 km². Esri'nin gösterdiği gölden de geniş; yani 1900'de bile kıyıda boyasız şerit bırakıyor.

## Değişecek yerler
**A. Kuzey Hazar (koşu ister, motor kodu değişmez).**
- `veri-kaynak/ne_10m_land.geojson`: yalnız kuzey Hazar kutusunda kara, OSM kıyısıyla değiştirilir (yaklaşık 11.000 km² fark).
- Dosyanın kendisi yamanırsa onu okuyan bütün araçlar birlikte doğru kalır: `uret_petek.py:854,861`, `denetle.py:5107`, `denetle_bitisiklik.py:156`, `denetle_bosluk.py:140`, `denetle_kapsama.py:142`, `dolgu.py:3569`, `acilis_uret.py:845`, `kiyi_uret.py`. Yalnız motora ayrı dosya vermek denetimi yanlış kıyıyla ölçtürür.

**B. Urmiye (koşu ister, motor kodu değişmez).**
- `data/goller.js`: hazır kayıt `denetim/GOL-URMIYE-ONERI-2912.js` eklenir.
- `arac/kiyi_uret.py:137-149`: yalnız `ne_10m_lakes.geojson` okuyor; `goller.js` de eklenmeli. Eklenmezse maske eski göl kıyısını çizmeyi sürdürür.

**C. Aral (koşu + js).**
- `data/goller.js`: Aral kaydı çıkarılır. Motor zamansız (`girdi.py:720`, `uret_petek.py:933-934`); taban kara olur, peteklere ve 2000 sınırlarına göre boyanır.
- `js/kiyi.js:150-175`: ikinci su kaynağı `kiyi-aral`; dönemli 5-6 çokgen, her yakınlıkta açık (bugünkü maske 4,4'ün altında yok).
- `js/app.js:13872` yanındaki gün güncellemesine o günün çokgenini seçen çağrı.
- **Risk:** yaklaşık 67.000 km² kara sayılır. 1960 öncesinde göl üstüne tıklama ülke döndürür, etiket göle düşebilir, alan hesapları büyür. Üçü de denenmeli.

## Bedel
- **Koşu:** üç girdi de önbelleğin kara/göl anahtarlarını değiştirir (`uret_petek.py:854,893`). Tam koşu (7-8 saat) sayılmalı; kısmî kazanç ölçülmedi. Başka bir tam koşuya binerse ek bedel küçük beklenir (tahmin).
- **Dosya boyu:** A ve B bölgesel, etkisi küçük (tahmin). Aral çokgenleri birkaç on KB (tahmin).
- **Koşu sonrası:** `kiyi_uret.py` yeniden çalışır (borç kaydına göre yaklaşık 3,5 dk).

## Dünya genelinde OSM'ye geçiş: şimdi önerilmez
- 0,02° ızgarada 515.799 km² deniz karaya, 366.995 km² kara denize dönüyor.
- **Tuzak:** OSM kara dosyası **Karaboğazgöl'ü kara sayıyor** (o karede 17.194 km²). Brezilya kıyısındaki büyük farkların (Amazon ağzı 18.133, Patos gölü yöresi 9.737 km²) da benzer sebepten olduğu sanılıyor, tek tek bakılmadı. Böyle yerler göl/deniz olarak elle geri eklenmeli.
- Köşe sayısı 446 bin → 1,46 milyon (yayındaki sadeleştirilmiş maske). Sayfa yükü ve koşu süresine etkisi ölçülmedi.

## Aral için tarihli, açık lisanslı kıyı
- **1984-2021: var.** JRC Global Surface Water, yıllık su haritası (Landsat; Pekel vd. 2016, *Nature* 540:418-422). Katalog özetine göre ücretsiz, atıf "Source: EC JRC/Google". Arama özetinden; lisans sayfası okunmadı, veri indirilmedi.
- **1960-1983: hazır vektör bulunamadı** (bir arama; Zenodo ve PANGAEA'nın kendi aramaları denenmedi). NASA sayfaları 1960 kıyısını yalnız görüntü üstünde çizgi olarak veriyor.
- **1960 öncesi:** tek kıyı kullanılıp "yaklaşık" diye beyan edilmeli. El çizimi çokgenin yerine izlenmiş bir kıyı gerekir (aranacak). Daha eski seviye oynamaları araştırılmadı.
- 1960-1984 arası için kaynak çıkmazsa ara çokgen uydurulmaz; 1984'e kadar 1960 kıyısı beyanla sürer.

## Açık kalanlar
- Hazar'ın geçmiş yüzyıllardaki seviyesi araştırılmadı; tek kıyı bütün yıllara uygulanır ve beyan edilir.
- #787 başka oturumun (`oturum:40bb27`) notu; ona dokunulmadı.
