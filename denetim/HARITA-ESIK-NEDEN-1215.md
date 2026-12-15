# HARİTA — EŞİĞİ AŞAN ÇİFTLERİN NEDENİ (15 Aralık 2026, EMRELIC)

Ölçüm: `arac/harita_kesit_hat.py --ince --gbgeo` (CShapes 2.0 yalnız ölçüt; esik 2 km), kesitler 1955/1960/1965/1970/1975/1980/1985/1990-06-15. Girdi: her kesitin çift tablosu (`olcg_<yıl>.json`, scratchpad). Her çift bir kesitte bir kez sayılır; "tekil çift" CShapes ülke çiftidir (aynı çift birçok kesitte tekrar eder).

Toplam çift-kesit satırı: **2000** (yazıldı 46, mevcut hat zaten var 499, yazılamayan 1455). 1975-1990 kesitlerinde "eşiği aşan" 385 çifte karşılık bu tabloda 385 satır var (D2D3 kesitleri).

## Özet

| Sınıf | Neden | satır | tekil çift | 1975-1990 satır |
|---|---|---:|---:|---:|
| a | (a) Atlas gövdesi farkı | 52 | 29 | 0 |
| d | (d) Künye/yerleşim eksiği | 233 | 41 | 111 |
| e1 | (b/e) İnce veri yok — NE adı ISO tablosunda yok | 123 | 21 | 81 |
| e2 | (b) İnce veri yok — dosya yok | 267 | 44 | 146 |
| b1 | (b) Ölçek-çözünürlük farkı | 165 | 22 | 84 |
| b2 | (b) NE ülkesi CShapes ülkesini temsil etmiyor | 471 | 84 | 213 |
| b3 | (b) NE ortak sınır yok | 7 | 2 | 3 |
| b4 | (b) İnce veride ortak sınır yok | 0 | 0 | 0 |
| c1 | (c) Gerçek sınır değişimi (NE çizgisi o günkü sınır değil) | 137 | 27 | 74 |
| c2 | (c) Gerçek sınır değişimi (2000'e kadar) | 0 | 0 | 0 |

Not: (a)(d) satırları "atlas eşleşmesi yok" sonucundan, (b2)(b3) "NE temsil etmiyor / ortak sınır yok" sonucundan, geri kalanı "ESIK ASILDI" satırlarının `ince.neden` alanından sınıflandı. "Eşiği aşan" yalnız ESIK ASILDI satırlarıdır (b1, b4, c1, c2, e1, e2); (a)(d)(b2)(b3) eşiğe hiç gelmeden elenir.

## (a) Atlas gövdesi farkı — 52 satır / 29 tekil çift

**Anlamı:** CShapes ülkesinin içindeki atlas yerleşimlerinin en çok sahipli künyesi <%60 ya da dağınık (≥3 yerleşim var ama tek künye çoğunluğu yok): atlas o gün o ülkeyi tek künyeyle boyamıyor.  
**Önerilen çözüm:** Dalga 0 tipi gövde onarımı (künye/boya anahtarı zinciri), ardından hat yazımı; hat tek başına çözmez.

| çift (CShapes) | atlas künyeleri | kesit | ölçüm |
|---|---|---|---|
| Mali / Mauritania | — | 1960 | Mali: 26 yerleşim, dağılım [['fransa-cumhuriyet', 26]]; Mauritania: 9 yerleşim, dağılım [['fransa-cumhuriyet', 9]] |
| Gabon / Congo | — | 1955 | Gabon: 7 yerleşim, dağılım [['fransa-cumhuriyet', 7]]; Congo: 11 yerleşim, dağılım [['fransa-cumhuriyet', 9], ['fransiz-ekvator-afrikasi', 1], ['fransiz-kamerun-mandasi', 1]] |
| Mali / Algeria | — | 1955 | Mali: 15 yerleşim, dağılım [['fransa-cumhuriyet', 15]]; Algeria: 52 yerleşim, dağılım [['fransa-cumhuriyet', 52]] |
| Niger / Chad | — | 1955 | Niger: 15 yerleşim, dağılım [['fransa-cumhuriyet', 14], ['fransiz-bati-afrika', 1]]; Chad: 18 yerleşim, dağılım [['fransa-cumhuriyet', 18]] |
| Mali / Burkina Faso (Upper Volta) | — | 1955 | Mali: 15 yerleşim, dağılım [['fransa-cumhuriyet', 15]]; Burkina Faso (Upper Volta): 6 yerleşim, dağılım [['fransa-cumhuriyet', 6]] |

## (d) Künye/yerleşim eksiği — 233 satır / 41 tekil çift

**Anlamı:** CShapes ülkesinin içinde <3 atlas yerleşimi var ya da hiç yok: atlas o ülkeyi temsil edemiyor (mikro devlet, bölge, koloni).  
**Önerilen çözüm:** Önce yerleşim/künye ekle (mükerrer taramayla) ya da çifti kapsam dışı bırak; hat ancak taraf künyesi varsa yazılır.

| çift (CShapes) | atlas künyeleri | kesit | ölçüm |
|---|---|---|---|
| Mauritania / Spanish West Africa | — | 1955 | Mauritania: 9 yerleşim, dağılım [['fransa-cumhuriyet', 9]]; Spanish West Africa: 2 yerleşim, dağılım [['ispanyol-sahra', 1], ['ispanya', 1]] |
| Mauritania / Spanish Sahara | — | 1960 | Mauritania: 9 yerleşim, dağılım [['fransa-cumhuriyet', 9]]; Spanish Sahara: 2 yerleşim, dağılım [['ispanyol-sahra', 1], ['ispanya', 1]] |
| India / Nepal | — | 1955 | India: 137 yerleşim, dağılım [['hindistan-cumhuriyeti', 130], ['portekiz-hindistani-goa', 3], ['sikkim-krallik', 2]]; Nepal: 1 yerleşim, dağılım [['nepal', 1]] |
| China / Nepal | — | 1955 | China: 132 yerleşim, dağılım [['cin-halk-cumhuriyeti', 130], ['makao-portekiz', 1], ['cin-cumhuriyeti', 1]]; Nepal: 1 yerleşim, dağılım [['nepal', 1]] |
| Benin / Nigeria | — | 1955 | Benin: 2 yerleşim, dağılım [['fransa-cumhuriyet', 2]]; Nigeria: 23 yerleşim, dağılım [['ingiltere', 21], ['ingiliz-nijerya', 2]] |

## (b/e) İnce veri yok — NE adı ISO tablosunda yok — 123 satır / 21 tekil çift

**Anlamı:** ne_iso.json NE ülke adını ISO3'e çeviremiyor; geoBoundaries sorgulanamıyor.  
**Önerilen çözüm:** ne_iso.json'a eksik adları ekle (betik işi, ölçüt değişmez).

| çift (CShapes) | atlas künyeleri | kesit | ölçüm |
|---|---|---|---|
| United States of America / Mexico | abd / meksika | 1960 | CShapes sınırı 2522 km; NE p95 2.24 km, kapsama 0.959 |
| India / Bangladesh | hindistan-cumhuriyeti / banglades | 1975 | CShapes sınırı 2221 km; NE p95 3.72 km, kapsama 0.634 |
| China / Myanmar (Burma) | cin-halk-cumhuriyeti / myanmar-birmanya | 1955 | CShapes sınırı 1586 km; NE p95 4.76 km, kapsama 0.55 |
| Mali / Algeria | mali / cezayir | 1965 | CShapes sınırı 1244 km; NE p95 3.26 km, kapsama 0.665 |
| Mali / Burkina Faso (Upper Volta) | mali / yukari-volta-burkina | 1965 | CShapes sınırı 1126 km; NE p95 4.59 km, kapsama 0.861 |

## (b) İnce veri yok — dosya yok — 267 satır / 44 tekil çift

**Anlamı:** ISO biliniyor ama veri-kaynak/geoboundaries-adm0/ içinde ülke dosyası yok (lisans ODbL/CC BY-SA ⇒ geometri kullanılamaz, ya da henüz indirilmemiş).  
**Önerilen çözüm:** Lisansı uygun ülkeleri gb_indir.py ile yerel klasöre indir; ODbL/SA ülkeler yalnız ölçüt olur: o çiftler için kaynak (antlaşma) hattı gerekir.

| çift (CShapes) | atlas künyeleri | kesit | ölçüm |
|---|---|---|---|
| India / Pakistan | hindistan-cumhuriyeti / pakistan | 1975 | CShapes sınırı 2714 km; NE p95 3.59 km, kapsama 0.688; eksik dosya ['IND', 'PAK'] |
| Congo, Democratic Republic of (Zaire) / Angola | belcika-kongo / portekiz-angola | 1955 | CShapes sınırı 2197 km; NE p95 2.41 km, kapsama 0.953; eksik dosya ['COD', 'AGO'] |
| Congo, Democratic Republic of (Zaire) / Zambia | kongo-kinsasa / zambiya | 1965 | CShapes sınırı 1959 km; NE p95 2.98 km, kapsama 0.885; eksik dosya ['COD', 'ZMB'] |
| Myanmar (Burma) / Thailand | myanmar-birmanya / siyam-chakri | 1955 | CShapes sınırı 1788 km; NE p95 4.05 km, kapsama 0.528; eksik dosya ['MMR', 'THA'] |
| Gabon / Congo | gabon / kongo-brazzaville | 1965 | CShapes sınırı 1633 km; NE p95 3.2 km, kapsama 0.823; eksik dosya ['GAB', 'COG'] |

## (b) Ölçek-çözünürlük farkı — 165 satır / 22 tekil çift

**Anlamı:** NE çizgisi CShapes'e ≤5 km, sınır bugüne değişmemiş, ama iki bağımsız ulusal sayısallaştırma (geoBoundaries) NE'ye >2 km ayrışıyor: çözünürlük sorunu, sınır değişimi değil.  
**Önerilen çözüm:** Tahdit/antlaşma koordinatlı hat (birincil neşir) ya da eşik bu çiftler için 3-5 km beyanıyla gevşetme (Emre kararı).

| çift (CShapes) | atlas künyeleri | kesit | ölçüm |
|---|---|---|---|
| Chile / Argentina | sili-cumhuriyeti / arjantin-cumhuriyeti | 1955 | CShapes sınırı 4800 km; NE p95 2.97 km, kapsama 0.906; geoBoundaries p95 42.35 km |
| Bulgaria / Rumania | bulgaristan-halk / romanya-halk | 1955 | CShapes sınırı 663 km; NE p95 4.98 km, kapsama 0.552; geoBoundaries p95 33.74 km |
| Colombia / Brazil | kolombiya-cumhuriyeti / brezilya-cumhuriyeti | 1955 | CShapes sınırı 1416 km; NE p95 2.27 km, kapsama 0.952; geoBoundaries p95 24.62 km |
| Peru / Bolivia | peru-cumhuriyeti / bolivya-cumhuriyeti | 1955 | CShapes sınırı 968 km; NE p95 3.69 km, kapsama 0.819; geoBoundaries p95 21.72 km |
| Bolivia / Argentina | bolivya-cumhuriyeti / arjantin-cumhuriyeti | 1955 | CShapes sınırı 695 km; NE p95 2.17 km, kapsama 0.939; geoBoundaries p95 18.54 km |

## (b) NE ülkesi CShapes ülkesini temsil etmiyor — 471 satır / 84 tekil çift

**Anlamı:** CShapes ülke poligonu ile NE poligonu alanca <%85 örtüşüyor: adalar, enklav, sömürge/vesayet topraklarının NE'de farklı birleşimi.  
**Önerilen çözüm:** O kesitte NE çizgisi vekil olamaz: CShapes dışı kaynak hat gerekir; ya da çift kapsam dışı.

| çift (CShapes) | atlas künyeleri | kesit | ölçüm |
|---|---|---|---|
| United States of America / Canada | — | 1955 | CShapes sınırı 6561 km; NE p95 None km, kapsama None |
| Russia (Soviet Union) / China | — | 1955 | CShapes sınırı 6340 km; NE p95 None km, kapsama None |
| Russia (Soviet Union) / Mongolia | — | 1955 | CShapes sınırı 3347 km; NE p95 None km, kapsama None |
| Mozambique / Federation of Rhodesia and Nyasaland | — | 1955 | CShapes sınırı 2994 km; NE p95 None km, kapsama None |
| United States of America / Mexico | — | 1955 | CShapes sınırı 2522 km; NE p95 None km, kapsama None |

## (b) NE ortak sınır yok — 7 satır / 2 tekil çift

**Anlamı:** İki ülkenin NE'de ortak sınırı bulunamıyor.  
**Önerilen çözüm:** Kıyı/su sınırı: kapsam dışı ya da elle hat.

| çift (CShapes) | atlas künyeleri | kesit | ölçüm |
|---|---|---|---|
| Mauritania / Morocco | moritanya / fas-krallik | 1980 | CShapes sınırı 1539 km; NE p95 None km, kapsama None |
| Pakistan / Myanmar (Burma) | pakistan / myanmar-birmanya | 1955 | CShapes sınırı 198 km; NE p95 None km, kapsama None |

## (c) Gerçek sınır değişimi (NE çizgisi o günkü sınır değil) — 137 satır / 27 tekil çift

**Anlamı:** NE çizgisi CShapes kesit sınırına 5 km içinde değil: sınır kesitten bugüne (NE = bugünkü çizgi) değişmiş ya da CShapes'te o sınır başka çizilmiş.  
**Önerilen çözüm:** Sınır olayı kaynaklı tarihli ayrı hat gerektirir (antlaşma tahdidi); NE vekil olamaz. Dalga 8 sorusu bu sınıfla doğrudan ilgili.

| çift (CShapes) | atlas künyeleri | kesit | ölçüm |
|---|---|---|---|
| Cameroon / Nigeria | fransiz-kamerun-mandasi / ingiltere | 1955 | CShapes sınırı 99 km; NE p95 588.24 km, kapsama 0.794; ince.cs_p95 588.24, cs_kapsama5 1.0 |
| Ghana / Togo | ingiltere / fransiz-togo | 1955 | CShapes sınırı 44 km; NE p95 292.91 km, kapsama 0.896; ince.cs_p95 292.91, cs_kapsama5 1.0 |
| Saudi Arabia / Yemen (Arab Republic of Yemen) | suudi-arabistan / yemen-cumhuriyeti | 1990 | CShapes sınırı 1348 km; NE p95 63.55 km, kapsama 0.199; ince.cs_p95 63.55, cs_kapsama5 0.261 |
| United Arab Emirates / Oman | birlesik-arap-emirlikleri / umman | 1975 | CShapes sınırı 513 km; NE p95 33.37 km, kapsama 0.681; ince.cs_p95 33.37, cs_kapsama5 1.0 |
| Morocco / Algeria | fas-krallik / cezayir | 1980 | CShapes sınırı 1556 km; NE p95 30.72 km, kapsama 0.553; ince.cs_p95 30.72, cs_kapsama5 0.649 |

## En çok satır kaybettiren eksik geoBoundaries dosyaları (e2)

NER 26, COD 26, MOZ 20, GAB 13, MWI 12, HTI 8, SUR 8, CHE 8, COD/UGA 8, COD/AGO 8, ETH 8, DZA/TUN 8, DZA 8, TUN 8, EGY 8

## Öneri sırası (kazanç/maliyet)

1. **e1 + e2:** ne_iso.json tamamla, lisansı uygun eksik ülkeleri gb_indir.py ile indir (betik işi); sonuç tabloyu kısmen b1/c sınıflarına kaydırır, doğrudan hat yazdırmaz. Önce `lisans_uygun` olmayan ülkeleri ayır: onlar için geoBoundaries hiçbir zaman geometri olmaz.
2. **c1 + c2:** yazılamaz sınıf, NE çizgisi vekil olamaz; her biri tarihli sınır olayına bağlı kaynaklı hat işi (Dalga 8 sorusu, antlaşma neşirleri). En büyük gerçek iş buradadır.
3. **b1:** Emre kararı: bu çiftlerde 2 km eşiği geoBoundaries p95 ≤4 km ile beyanlı gevşetmek mi, antlaşma koordinatı mı.
4. **a + d:** hat işi değil, Dalga 0 tipi künye/yerleşim onarımı; hat önce atlas tarafı hazır olmadan yazılmaz ("beyansız yaklaşıklık").
5. **b2/b3/b4:** NE ölçeği (adalar, enklavlar) sınırı; hat yerine kapsam dışı beyanı.

Bu tablo ölçüm kopyasıdır: sayılar `olcg_*.json` (scratchpad) üzerinden, kesit sayısı 8 (1955-1990). 1955-1970 kesitleri ikinci turda `--ince --gbgeo` ile yeniden koşulmuştur.

## (b1) içinde geoBoundaries p95 dağılımı

Aynı ulusal veri iki ülke tarafından farklı sayısallaştırıldığında p95 sapması: ≤4 km gerçek çözünürlük farkıdır (gevşetme adayı); >10 km çözünürlük DEĞİL, sınırın iki ulusal veride gerçekten farklı yerde olması ya da yanlış ISO/ülke eşleşmesi ihtimalidir (örnek: Şili/Arjantin 42 km, Bulgaristan/Romanya 34 km). Bu sınıfa gevşetme önerilmez; önce ISO eşleşmesi ve NE ülke adı doğrulanır.

| aralık | satır | tekil çift |
|---|---:|---:|
| ≤4 km | 56 | 8 |
| 4-10 km | 69 | 9 |
| >10 km | 40 | 5 |
