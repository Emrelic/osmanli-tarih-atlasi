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
