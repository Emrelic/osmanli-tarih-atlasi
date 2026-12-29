# GEZİ AFRİKA 1 — Mısır ve Afrika, 1281-1501 · ADAY listesi

UMIT, 28 Aralık 2026 gecesi. **Yalnız veri taraması:** `origin/main` 545d55255 verisi betikle okundu.
Kaynak okunmadı, haritaya bakılmadı, veri değişmedi, post-it açılmadı. Aşağıdakiler **ADAY**dır, hüküm değildir.

Ölçülen: dilimdeki 89 devlet kaydı; kaba coğrafî kutuyla seçilen 1.204 Afrika noktası (kutu yaklaşıktır);
örnek günler 1281-06-01, 1350-06-01, 1420-06-01, 1500-06-01. Sahibi boyasız (`BOYALAR` dışı) nokta: 0.

## A. Künyesi var, o dönemde haritada görünmüyor

| # | Aday | Ölçüm | Bakılacak |
|---|---|---|---|
| A1 | Ammâroğulları (Trablusgarp) 1327-1401 | hiçbir nokta bu kimliği taşımıyor; `Trablus` 1281-1510 kesintisiz `hafsi` | Trablus 1327-1401 ayrı yönetim mi |
| A2 | Tuggurt Sultanlığı (Benî Celleb) 1414-1854 | hiçbir nokta taşımıyor; `Tuggurt` 1281-1552 `zeyyani` | 1414-1552 Tuggurt'un sahibi (künye özeti: 1552'de Cezayir'e haraç) |
| A3 | Beja Krallıkları (`beja-krallik`, 0800-) | hiçbir nokta yok | Kızıldeniz kıyısındaki beyanlı boşlukla ilişkisi (#501) |

## B. Çift künye şüphesi

| # | Aday | Ölçüm |
|---|---|---|
| B1 | `evfat` ve `ifat-sultanligi` | ikisi de 1285-1415; yalnız `ifat-sultanligi` haritada |
| B2 | `tuareg-air` ve `agadez-sultanligi` | ikisi de 1405-1906, ikisi de haritada (3 ve 1 nokta); aynı yapı olabilir |

## C. 1281'den başlatılan halk/devlet kayıtları — başlangıç sınanmalı

Aşağıdakiler 1281-01-01'den beri haritada. Şüphenin dayanağı **genel bilgidir, kaynak okunmadı**.

| # | Kayıt | Şüphe |
|---|---|---|
| C1 | `nama-orlam` (Bethanie çevresi) | Orlam kolunun bölgeye gelişi çok daha geç olmalı |
| C2 | `mossi-vagadugu` | Vagadugu krallığının kuruluşu 1281'den sonra olabilir |
| C3 | `herero`, `xhosa`, `tiv`, `vollayta-kralligi` | o coğrafyada 1281'de varlıkları tanıklı mı |
| C4 | `bamum` (1394) | hanedanın kuruluşu daha geç olabilir |

## D. Küçük / sistemli

| # | Aday | Ölçüm |
|---|---|---|
| D1 | İskân öncesi ada noktaları (Funchal, São Tomé, Ribeira Grande, Georgetown) | 1350'de beyanlı boşluk noktası olarak duruyor; `kur:` yok gibi görünüyor |
| D2 | Dönemsiz Afrika noktaları | dört örnek günde 82-83 nokta (çoğu çöl/bozkır adı: Tibesti, Hoggar, Serîr, Ogaden…); çöl sahipliği kuralıyla (CLAUDE.md, 21 Aralık) ayrıca taranmalı |
| D3 | Somali iç bölgeleri | 1350'de onlarca nokta beyanlı boşluk; yeni künye kararı ister (#493 ile aynı türden) |

## E. İkinci tur ölçümü (1420-06-01)

| # | Aday | Ölçüm | Bakılacak |
|---|---|---|---|
| E1 | `Cenne (Djenné)` | 1420'de dönemsiz; ilk dönemi 1700 | Mali/Songhay çağında sahibi |
| E2 | `İfe (Ile-Ife)` | 1420'de dönemsiz; ilk dönemi 1914 | İfe yönetimi için kayıt ya da beyanlı boşluk |
| E3 | Kongo ve Büyük Göller havza noktaları (`Malebo Havuzu`, `Upemba`, `Kasai`, `Ubangi-Uele`, `Ogooué`) | 1420'de dönemsiz | beyan mı, yerel yapı mı |
| E4 | Kronolojide kimliği hiç geçmeyen kayıtlar | dilimdeki 89'un 31'i (`olaylar*`/`kronoloji*` dosyalarında kimlik metni aranarak; madde başlığında adıyla geçiyor olabilir) | maddesiz devlet mi |

D1'in ölçümü doğrulandı: dört adanın dördünde de `kur:` yok, iskâna kadar `__BOSLUK__`.

## F. Kaynak ve beyan bakışı (28.12, veri yine değişmedi)

- **A1 güçlendi (en güçlü aday):** `devletler.js` künyesi TDV `ammarogullari--trablusgarp` alıntısını taşıyor
  (727/1327 – 803/1401) ve kronolojide `m-023780` (kuruluş) var; ama hiçbir `yerlesimler*.js` kaydı
  `ammarogullari` kullanmıyor. Yani madde okunuyor, haritada değişim görünmüyor. TDV sayfasını bu gece açmadım
  (site otomatik isteği 403 ile reddediyor); dayanak künyedeki alıntıdır. Yazılmadan önce Ceneviz (1355) ve
  Benî Mekkî arası için akademik kaynak okunmalı (web aramasında yalnız ikincil/ansiklopedi dışı sayfalar çıktı).
- **E1, E2, E3 düzeltmesi:** bu noktalar `bos:"veri-yok"` (Cenne ayrıca `kasitli_bosluk`) taşıyor, yani
  boşluk **beyanlıdır**. Aday olarak kalan yalnız kaynak arama işidir, veri hatası değildir.
- **Cenne 1281-1473:** Mali'ye bağlı olup olmadığı web aramasında çelişkili çıktı; akademik kaynak okunmadı.

## G. Gezi notu izni sonrası (28.12, 02:10) — not açılmadı

- **A1 Ammâroğulları:** Treccani Enciclopedia Italiana «Tripoli»
  (https://www.treccani.it/enciclopedia/tripoli_%28Enciclopedia-Italiana%29/) ve «Tripolitania»
  (metin okundu): Banū Thābit / Banū ‘Ammār **1324 – 1400 (yaklaşık)**, Hafsî hâkimiyeti 1510'a dek nominal;
  1355'te Filippo Doria şehri birkaç ay tuttu. TDV (künyedeki alıntı): **1327 – 1401**. Yıllar çeliştiği için
  koordinatör talimatı gereği not açılmadı; `ÇELİŞKİ:` olarak bildirildi.
- **A2 Tuggurt:** okunabilen akademik metin bulunamadı (Encyclopédie berbère'de madde doğrulanamadı).
- **C1 Nama-Orlam:** künye Nama'yı da kapsadığı için 1281 başlangıcı yalnız Orlam göçüyle çürütülemez; aday zayıf.

- **E1 Cenne (TDV «Cenne», Mehmet Aykaç, c.7 s.373-374, metni okundu):** Mali kralları şehri birçok kez kuşattı,
  alamadı; Songay 1473'te aldı. Atlas 1473-1591 Songay, öncesi beyanlı boşluk: **hata yok, not açılmadı**
  (1281-1473 için «Mali'ye bağlı» yazılmamalı).

- **C2 Mossi (Vagadugu):** Amy Niang, «Aspects of Mossi History», *EJAB* c.13 (2012; metni okundu): «many scholars»
  ilk devletleri XV. yy başına koyuyor. Atlas künyesinin `ic_not_f`'i çelişkiyi zaten beyan ediyor ve f'i
  bilerek kısaltmamış (18.10.2026): **not açılmadı**. (TDV ilgili turda «XII. yy sonu» demiş.)
- **Yeni aday — Bobo-Diulasso:** 1281-1896 `mossi-vagadugu`, dayanağı yalnız Britannica (yasak kaynak) + «burkina-faso».
  TDV maddesi şehrin siyasî geçmişini söylemiyor, Treccani'de de bulunamadı. Okunmuş kaynak olmadan **not açılmadı**;
  Kong / Gwiriko bağı için akademik kaynak okunmalı.
- **A2 Tuggurt:** TDV'de «tuggurt» başlıklı madde yok (arama sonuçsuz).

## Bakılmayan
Kronoloji maddeleri, sınır/petek görünümü, renk çakışması, 1281 öncesi ve 1501 sonrası dilimler.

## H. 28.12 akşam turu (UMIT, veri değişmedi)

- **A1 kapandı:** Trablus kaydında Ammâroğulları artık işli (1327-1355 ve 1371-1401, #594). Kalan iki yıl farkı:
  D. Valérian, "Tripoli dans les réseaux d’échanges intercontinentaux à la fin du Moyen Âge", Tripoli, port de mer, port de désert, s.354-355
  (https://shs.hal.science/halshs-00974009v1, metni okundu): Banū Thābit iktidarı ilk kez **1324**; 1369 şehre dönüş; Abū Fāris 1400-1401.
  Başlangıç: Valérian + Treccani 1324, TDV 727/1327 -> hakemli karar kuralına göre 1324 öne geçer (iki ayrı yayın; ortak kaynaktan beslenip beslenmedikleri ölçülmedi).
  Dönüş: Valérian 1369, atlas 1371 -> tek kaynak, mevcut değer kalır.
- **B2 doğrulandı (veri):** tuareg-air ve agadez-sultanligi aynı ömürle (1405-1906) iki ayrı künye ve iki ayrı boya (#1e6c84, #2a2a42);
  Agadez noktası agadez-sultanligi, üç nokta tuareg-air. Tek siyasî yapı haritada iki renk görünüyor olabilir (haritaya bakılmadı).
  Birleştirme renkler.py (tuz) dokunuşu ister; motor penceresine bırakılmalı.
  SONUÇ (28.12 akşam): 1324 için bağımsız iki kaynak gösterilemedi (Treccani yazarlarından E. Rossi; Valérian aynı anlatıda Rossi ve İbn Haldûn'a dayanıyor) -> **1327 kalır**.
