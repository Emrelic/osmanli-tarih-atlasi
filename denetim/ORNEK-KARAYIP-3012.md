# Bağımsız kaynak örneklemi: gezi-karayip-3012 = b914d8e29 (tohum 30122030, 14 kayıt)

Aralık 19fe6877e..b914d8e29. Evren: 21 yerleşim, 47 değişen dilim, 5 madde metni; havuz 52. Ölçüt `ORNEK-GDA3-3012.md` ile aynı:
VAR · YANLIŞ · BEYANLI · BEYANSIZ · AÇILAMADI. Kaynaklar indirilip ilgili cümle okundu. Ölçüm MAC'te, 30.12.2026. Veri düzeltilmedi, `denetle` koşturulmadı.

## Örneklem

| # | Kayıt | Okunan | Sonuç |
|---|---|---|---|
| 1 | m-026538, 1791-08-22 Haiti | LoC Haiti 9.htm: ayaklanma 22 Ağustos'ta başladı; Toussaint'in planladığı iddiası «never been substantiated». Metin düzeltmesi doğru; maddede `kaynak` yok | VAR |
| 2 | Nojpetén 1821-09-15..1823-07-01 guatemala | Caso Barrera s.3-4: 1822'de Meksika'ya katılım, 1 Temmuz 1823'te son. Meksika dönemi modellenmedi diye beyanlı | BEYANLI |
| 3 | Ibarra çevresi 1830-05-13.. ekvador | 1824 kanunu md. 11: Imbabura, merkezi Ibarra, Ekvador departmanında; 1832 Pasto md. 2: Carchi'nin güneyi Ekvador'un. Gün abi merkez Quito'dan | BEYANLI |
| 4 | San José 1838-11-14 kosta-rika | Dachner s.10 ve n.41 | VAR |
| 5 | Limón 1838-11-14 kosta-rika | aynı | BEYANLI |
| 6 | Santa Ana 1609..1821 guatemala-kaptanligi | Chamorro s.35: beş vilayet «Reino de Guatemala»; noktaya özel kaynak yok | BEYANLI |
| 7 | San Miguel 1823-07-01..1841-01-01 federasyon | 1 Temmuz 1823: Dachner s.4, Caso Barrera s.4, Chamorro s.40; bitiş yıl hassasiyetli | BEYANLI |
| 8 | m-027794, 1863-09-14 odak | LoC Dominican Republic 6.htm; `Santiago de los Caballeros` adı atlasta tek ve Dominik'te | VAR |
| 9 | Puntarenas 1823..1838-11-14 federasyon | Dachner s.10, 14 | BEYANLI |
| 10 | Antigua Guatemala 1821..1823 guatemala | #2 gibi | BEYANLI |
| 11 | Granada 1823..1838-04-30 federasyon | Chamorro s.436 ve Dachner n.41: 30 Nisan 1838 | VAR |
| 12 | Jutiapa 1821..1823 boşluk | beyanlı boşluk | BEYANLI |
| 13 | m-027387, 1839-04-17 Guatemala | Chamorro s.470: «El 17 de abril de 1839 … declaró a Guatemala Estado libre, soberano e independiente» | VAR |
| 14 | La Unión 1821..1823 boşluk | beyanlı boşluk | BEYANLI |

**Sonuç: VAR 5, BEYANLI 9, YANLIŞ 0, BEYANSIZ 0. Kaynak ölçütü geçer: GİRER.** Birleştirme için aşağıdaki iki iş gerekir.

## maddesiz-3012 (1587ec3e5) ile karşılaştırma (betikle)

- **Aynı kırılmaya iki dalın da yeni madde yazdığı durum yok.** İki dalda da değişen yerleşim ya da madde yok.
- **Git çatışması var:** `git merge-tree` `data/devletler.js`te bir blokta çatışma veriyor (Dominik künyesi, m-027794 çevresi). maddesiz m-027463, m-027746 ve m-027827'yi
  künyeden taşımış, karayip m-027794'ün odağını düzeltmiş. Çözüm: maddesiz'in taşıması + karayip'in `Santiago de los Caballeros` odağı.
- **Boşa düşen madde:** maddesiz m-027379 (1838-05-30) tabandaki 8 kırılmaya bağlı; karayip bunların sekizini de kaldırıyor (Nikaragua 30 Nisan, Honduras 26 Ekim, Guatemala 17 Nisan 1839).
  Maddenin «federasyonun hukukî sonu bu karardır» notu, karayip'in künyedeki yeni sonuyla (1841-01-01) da çelişir.
- **Değişmez 2 evreninde maddesi olmayan yeni günler:** karayip tek başınayken 1823-07-01, 1838-04-30, 1838-10-26, 1838-11-14, 1839-04-17 ve 1841-01-01. İki dal birleşince
  1823-07-01 ve 1838-10-26 kapanır; 1838-04-30 ve 1838-11-14 yalnız ±30 gün penceresindeki başka olayın maddesine yaslanır; **1839-04-17 ve 1841-01-01 açık kalır.**
  Olayların maddeleri künyede hazır: m-027376, m-027368, m-027387, m-027422; sınır dosyasına taşınmaları yeter.

## Öteki taramalar (değişen 21 yer)

- İşgal `s:`te: yok. Çakışan ya da ters dilim, künye aşımı, bilinmeyen künye: yok. Zincirler noktaların bugünkü ülkesine uyuyor.
- F8: günler ayrılma kararı günleri; örneklemde imza günüyle fiilî gün karışıklığı görülmedi.
- Tutarsızlık: 1821-09-15..1823-07-01 Antigua ve Nojpetén'de `guatemala`, Ciudad de Guatemala ve Jutiapa'da `__BOSLUK__`. Aynı ülke için tek karar gerekir.
- Kapsam: San José, Puntarenas ve Limón 1823'te başlıyor, Cartago 1609'da. Kosta Rika'nın üç noktası 1823 öncesi boş.

---

# İkinci parça: gezi-karayip-3012 = 2024161a0 (tohum 30122031, 14 kayıt)

Aralık b914d8e29..2024161a0. Evren: 13 yerleşim (11 Venezuela, 2 Guatemala), 14 madde (13'ünde ada odağı ya da metni, 1'i Barbados), künye `venezuela-genel-kaptanligi` t 1810-04-19 → 1821-06-24.
Maddelerin çoğunda yalnız `odak_yer` değişti; gün ve metin önceden vardı. Karşılaştırma: maddesiz-3012 = c1ec243fe.

## Örneklem

| # | Kayıt | Okunan | Sonuç |
|---|---|---|---|
| 1-6 | Calabozo, Guanare, Caracas, Mérida, Carora, Angostura: 1777..1821-06-24 `venezuela-genel-kaptanligi` | Lombardi Boscán 2012: Cajigal 1813 sonrası, Morales son Capitán General; kralcı unvan sürüyor. LoC Venezuela 4.htm: 5 Temmuz 1811 bağımsızlık, 25 Temmuz 1812 teslim, 1813-14 İkinci, 1819 Angostura'da Üçüncü Cumhuriyet. Yurtsever dönemler «modellenmedi» diye beyanlı. Quintero-Almarza'yı bulamadım | BEYANLI |
| 7 | Maracaibo, aynı dilim | Beyan kopya: 1811-14 cumhuriyeti Maracaibo için gösterilmiyor (Lombardi: vali Miyares 1811'de kralcı yetkili). Aynı makale cumhuriyetçilerin şehri **Ocak 1821**'de aldığını yazıyor; dilim 24.06.1821'e dek | BEYANLI (metin düzeltilmeli) |
| 8 | Jutiapa 1821-09-15..1823-07-01 `guatemala` | Meksika dönemi beyanlı; ilk parçadaki tutarsızlık giderildi | BEYANLI |
| 9 | m-030367, 1958-04-22 federal parlamento | Encyclopedia.com (yazarlı madde): Prenses Margaret, Port of Spain, 22 Nisan 1958 | VAR |
| 10 | m-030904, 1973-07-04 Chaguaramas | CARICOM: dört hükûmet başkanı 4 Temmuz 1973. Atlasta `Chaguaramas` noktası var; odak orası olmalıydı | VAR |
| 11 | m-029546, 1937-06-19 Fyzabad | National Trust: 19 Haziran 1937 | VAR |
| 12 | m-039740, 1876 Barbados | EB 1911: «The proposed confederation of the Windward Islands in 1876»; Rüzgârüstü düzeltmesi doğru. Coulon tezi açılamadı, 17 Nisan bu turda doğrulanmadı | VAR (düzeltme) |
| 13 | m-030809, 1970-04-22 asker isyanı | uca.edu 404; öteki kaynağı (Searchlight) isyanı olağanüstü hâl günüyle, 21 Nisan'la anlatıyor. Gün tartışmalı | AÇILAMADI |
| 14 | m-030310, 1956-09-24 seçim | Tek kaynağı Britannica; kural gereği kaynak değil, beyan yok. Dal yalnız odağı değiştirdi | BEYANSIZ (eski) |

**Sayı: VAR 4, BEYANLI 8, AÇILAMADI 1, BEYANSIZ 1, YANLIŞ 0. Örneklem eşiği geçer; hedefli Venezuela denetimi geçmez. Bu hâliyle GİRMEZ.**

## Venezuela 1810-1821: koordinatör kararı iki dalda da yok

| Dönem | Karar | karayip | maddesiz |
|---|---|---|---|
| 1810-04-19..1811-07-05 | İspanya | Genel Kaptanlık | İspanya |
| 1811-07-05..1812-07-25 | cumhuriyet | Genel Kaptanlık | İspanya |
| 1812-07..1813-08 | İspanya | Genel Kaptanlık | İspanya |
| 1813-08-06..1814 | cumhuriyet | Genel Kaptanlık | İspanya |
| Angostura 1817'den | cumhuriyet | Genel Kaptanlık, 1821-06-24'e dek | İspanya, 1819-12-17'den Büyük Kolombiya |

- **Aynı yerin iki dalda farklı dilimi: 11 yer.** San Carlos de Río Negro, Carora, San Cristóbal, Caracas, Mérida, Maracaibo, Valencia, Barinas, Guanare, Calabozo: karayip `venezuela-genel-kaptanligi` 1821'e dek,
  maddesiz 1810-04-19..1821-06-24 `ispanya`. Angostura: maddesiz ayrıca 1819-12-17'de Büyük Kolombiya'ya geçiriyor. Tabanda hepsi `ispanyol-peru` idi.
- **karayip kendi içinde de çelişiyor:** Nuestra Señora de Caraballeda (Caracas'ın kıyısı) 1810-1821 `ispanya` kaldı, çevresi Genel Kaptanlık.
  Künye 1821'e uzadı, ama künyedeki m-026910 «1810-04-19 … Genel Kaptanlık sona erdi» diyor.
- **karayip seçilirse** 1810-04-19 kırılması yalnız Caraballeda'da kalır; maddesiz'in sınıra taşıdığı m-014617 (19 Nisan 1810) ve m-014843 (Angostura 1819) dayanaksızlaşır.
- **Eksik künye:** `venezuela-cumhuriyeti` 1830-01-13'te başlıyor. Karar için 1811-1819 cumhuriyetlerine künye ya da ömür kararı gerekir.
- **Günler:** 5 Temmuz 1811 ve 25 Temmuz 1812 LoC'de okundu. 6 Ağustos 1813 atlasta m-038979 (kaynağını bu turda açmadım). 1814'ün sonu için LoC «by September 1814» diyor, gün yok. Angostura 1817 için gün okuyamadım.
  Cumhuriyet bütün noktalara yayılamaz: Maracaibo kralcı kaldı.
- **Öneri:** Venezuela'yı tek dalda, maddesiz'in `ispanya` dilimleri üstüne cumhuriyet dönemleri eklenerek çözün; karayip'in 11 dilimi ve künye uzatması geri alınsın.

## Birleştirme

- `git merge-tree` çatışması dört dosyada: `devletler.js` 2, `yerlesimler_a78_amerika.js` 3, `yerlesimler_amerika.js` 3, `yerlesimler_nokta_amerika_0917.js` 3 blok.
- **Aynı madde, iki gün:** m-027368 (Kosta Rika) maddesiz'de sınıra **1838-01-01** ile taşınmış, karayip'te 1838-11-14. Dachner'e göre doğrusu 1838-11-14; öbürü yeni kırılmayı karşılamaz.
- İlk parçada yazılan m-027379 (1838-05-30) sorunu sürüyor.
- Guatemala'nın iki düzeltmesi, Port of Spain odakları, Pelée ve Barbados metni sorunsuz; Venezuela ayrılırsa bunlar girebilir.
