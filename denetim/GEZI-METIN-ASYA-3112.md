# GEZI-METIN-ASYA-3112 — güney-asya + doğu-asya metin okuması (LAB, 31.12.2026)

Genel koordinatör (MACAIR 27 ARALIK-B) payı ②. Kare açılmadı, kaynak araştırılmadı, veri değişmedi.
156 künyenin 1281 sonrası 2440 maddesi (devlet×madde satırı) **OKUNDU**, "gezildi" değil: 45 öbek, tek seferde tek
Sonnet ajanı (9 ajan sırayla). Ölçütler ①'den: `cift` aynı devlet / farklı devlet ayrı; `yer-tutucu-gun` yalnız
maddenin kendi alanında açık gün/ay varken. Bulgular: `GEZI-METIN-ASYA-3112.tsv` (`eleme` sütunu betik gerekçesi).

## Sonuç (1376 ham satır → aynı dosya:satır+sınıf tekilleştirildi → 1158)
| sınıf | kesin | ? |
|---|---|---|
| cift-ayni-devlet | 305 | 29 |
| cift-farkli-devlet | 130 | 13 |
| cift-eslesmedi | 7 | 5 |
| celiski | 30 | 44 |
| yer-tutucu-gun (kaynakta gün/ay var) | 42 | 16 |
| ic-not-gorunur | 97 | 437 |
| anakronik-ad | 1 | 2 |

`cift` ajanlardan 466 geldi; betik (22 778 maddelik havuz, ①'deki benzerlik) eşin devletine bakıp yeniden ayırdı.
`ic-not-gorunur?` 437'nin çoğu kalıp: detayın köşeli etiketle başlaması (`[Bâbürlü]`, `[Racput — …]`),
"Bu olayda ilgili yerleşimler:", "Tarih yıl hassasiyetindedir", "haritada seyahat çizgisi". Bunlar bilerek
konmuş olabilir — **karar Emre'nin**; kesin 97 açık iç nottur ("Gün kaynakta yok", "TDV'ye göre", "atlas", "Kaynak yalnız ayı verir").

## `celiski` örneklemi: kesinlerden rastgele 10 (tohum 3112), veride sınandı → 9 DOĞRU · 1 YANLIŞ
| # | madde | hüküm | gerekçe |
|---|---|---|---|
| 1 | 1873-01-15 Dali alındı (devletler.js:8771) | DOĞRU | "on sekiz yıllık kuşatma"; öbür maddeler kuşatmayı 1871-72'de başlatıyor, bir detay "on yedi yıllık" |
| 2 | 1839 Birinci Afyon Savaşı (devletler.js:5871) | DOĞRU | kronoloji_cin.js:644 aynı başlangıç 1840-06-01 |
| 3 | 1507-05-01 Zünnûn Argun (kronoloji_sinir_asya_zincir_1024.js:120) | DOĞRU | `kesinlik:"ay"`, detay ve iki komşu satır 19 Mayıs 1507 |
| 4 | 1901-01-29 Xinzheng (kronoloji_cin.js:855) | DOĞRU | d "on yıl önce reddettiği Yüz Gün Reformu"; reform 1898 |
| 5 | 1576-04-03 Bengal'e son (kronoloji_hindistan.js:248) | DOĞRU | d "Râcmahal zaferinin ardından"; Râcmahal 1576-07-12 |
| 6 | 1555-10-15 Seydi Ali Delhi'de (olaylar_gezginler.js:94) | YANLIŞ | d varışı Ekim 1555, izni Hümâyun'un ölümünden sonra anlatıyor; sıra tutarlı |
| 7 | 1628 İtimâdüddevle Türbesi (kronoloji_hindistan.js:697) | DOĞRU | d "on yıl sonra başlayacak Tâc Mahal"; Tâc 1632 |
| 8 | 1340 Bengal bağımsız (kronoloji_sinir_asya.js:36) | DOĞRU | d Fahreddin 1337; komşu madde 1338, birleşme 1342/1352 |
| 9 | 1923-10-29 Nepal (kronoloji_guney_asya.js:315) | DOĞRU | b "müzakere ediyordu", d "imzalandı (21 Aralık 1923)" — ikisi de görünür |
| 10 | 1555-07-23 Hümâyun Delhi'yi aldı (kronoloji_hindistan.js:202) | DOĞRU | d "kesintiden bir yıl sonra"; kesinti 1540-1555 |

## Site ölçümü (genel koordinatör isteği, 31.12) — kod okundu, tarayıcı açılmadı
- **Köşeli etiket görünür:** `js/app.js` detayı `paragrafla(o.d)` ile `textContent`e basar, başta `[..]` temizleyen
  kod yok (`js/*.js`, `arac/paketle.py` tarandı); `data/paket_09.js` "[Bâbürlü]"yü taşır ⇒ sitede görünür.
  399 kalıp satırı (köşeli etiket, "ilgili yerleşimler", "yıl hassasiyetinde", "seyahat çizgisi") TSV'de
  **tek sistematik bulgu** (`ic-not-gorunur-sistematik`); satır listesi `GEZI-METIN-ASYA-3112-KALIP.txt`.
  Kalan `ic-not-gorunur?` 38 kalıp dışıdır.
- **app'in tekilleştirdiği çiftler:** `derinKronolojiBindir` künye maddesini `KRONOLOJI_<id>` dosyasında aynı gün
  ya da ±30 gün içinde madde varsa gizler (28 dosya, 173 künye maddesi); `cokTarafliKronolojiEkle` yalnız
  aynı t+b'yi atlar. Bu kuralla `cift-ayni-devlet`ten ayrılan `cift-app-gizler`: Asya 6, Orta Asya 7.
  Yani çiftlerin ezici çoğunluğu sitede GÖRÜNÜR: Asya 299 (+29 ?), Orta Asya 128 (+14 ?).

Orta Asya örneklemi 7/10 idi; ikisi birlikte 16/20. `?` olanlar sınanmadı.
