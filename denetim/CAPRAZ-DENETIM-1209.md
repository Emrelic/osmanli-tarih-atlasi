# Çapraz denetim — 50 madde (LAB, 9 Aralık 2026, yalnız okuma)

> **⚠️ DÜZELTME (en son bölüme bakın):** #8, #14 ve #16 için verilen "alıntı kaynakta yok / kaynak
> doğrulamıyor" hükümleri **yanlıştı**. Hata LAB'ın arama betiğindeydi: düz metin dosyalarında da
> HTML etiketi temizliği yapılıyordu ve bu, metnin yarıdan fazlasını sildi. Üç alıntı da kaynakta
> birebir var; üç madde de **DOĞRU**. Güncel toplam (50): **DOĞRU 41** · KISMEN 1 · YANLIŞ 3 ·
> GÜN TEYİTSİZ 2 · OKUNMADI 3 · KAYNAK DOĞRULAMIYOR **0**.

**Dallar:** fransa-A…F, iran-C/D/E, portekiz-ek, hollanda-ek.

**Örneklem:**
- Havuz: merge-base → dal arasında yeni ya da `t`/`kaynak`'ı değişmiş maddeler. Toplam 1736 madde; kaynağı olan ve mükerrersiz 782.
- Seçim: dal başına dengeli, deterministik (`capraz_sec.mjs`).
- fransa-D/E ve iran-D/E 0 madde verdi. Bu dallar C'nin üstüne yığılmış; aynı maddeler önce görülen dala sayıldı.

**Yöntem:** Her kaynak sayfası ham indirildi (dürüst UA, 4 sn ara) ve maddenin alıntısı ham metinde arandı. archive.org kitapları için djvu tam metni kullanıldı.

| # | Dal | Madde (t) | Kaynak (okunan) | Hüküm |
|---|---|---|---|---|
| 1 | fransa-A | Pippin öldü (0768-01-01) | Cambridge Medieval History II, archive.org djvu | **KISMEN.** Alıntı birebir var («Pepin died, not yet half through his fifties»). Aynı kitapta «Shortly before his death in September 768» da yazıyor; madde yalnız yıl hassasiyetinde. En az 0768-09-01 olmalı |
| 2 | fransa-B | Bourges Pragmatik Fermanı (1438-07-07) | Lavisse IV/2, archive.org | **DOĞRU.** «le 7 juillet 1438, fut publiée la Pragmatique Sanction» |
| 3 | fransa-C | Kölelik kaldırıldı (1848-04-27) | MJP «1848esclavage» | **DOĞRU.** «Décret du 27 avril 1848 … L'esclavage sera entièrement aboli» |
| 4 | fransa-F | Yargıtay, Dreyfus (1906-07-12) | EB1911 «Dreyfus, Alfred», Wikisource | **DOĞRU.** «on the 12th of July 1906 decided …» |
| 5 | iran-C | Lutf Ali Han yenildi ve idam edildi (1794-01-01) | TDV «Zendler» | **YANLIŞ.** TDV: «Lutf Ali Han'ın öldürülmesiyle (Cemâziyelâhir 1209 / Aralık 1794)». Hicrî ay yaklaşık 23 Aralık 1794 – 21 Ocak 1795'e düşüyor; kesişimin ilk günü ≈1794-12-23 olmalı (tabloyla çevrilmeli). 1794-01-01 yaklaşık 1 yıl erken ve `ic_not` beyanı yok. Kaynak alanındaki alıntı da birebir değil: sayfada "idam" kelimesi geçmiyor |
| 6 | portekiz-ek | Theodore takdis edildi (0668-03-26) | Bede IV.1, Fordham | **DOĞRU.** «in the year of our Lord 668, on Sunday, the 26th of March» |
| 7 | hollanda-ek | Amboina komplosu (1623-02-23) | BHO CSP East Indies vol. 4, no. 461 | **DOĞRU.** «On the 23 February 1622–3 … a certain conspiracy was discovered». Belge Hollanda özeti, büyük olasılıkla Gregoryen; takvim beyanı önerilir |
| 8 | fransa-A | Papa Pippin'i kutsadı (0754-07-28) | Cambridge Medieval History II, archive.org | **KAYNAK DOĞRULAMIYOR.** Alıntılanan cümle («On 28 July 754 Stephen solemnly anointed and blessed Pepin, his wife Bertrada…») kitapta yok. Kitap yalnız «a great midsummer gathering at St Denis, where … Pope Stephen … anointed Pepin afresh, and with him his two sons» diyor: gün yok, eş yok. 28 Temmuz günü yaygın olarak bilinen gün, ama bu kaynak onu vermiyor |
| 9 | fransa-B | Champ-de-Mars (1791-07-17) | Lavisse/Sagnac, archive.org, içindekiler | **DOĞRU.** «La fusillade du Champ-de-Mars (17 juillet 1791)» |
| 10 | fransa-C | Quinquennat referandumu (2000-09-24) | MJP ref2000d.htm | **DOĞRU.** «Résultats définitifs du référendum du 24 septembre 2000». Kaynak alanındaki İngilizce alıntı ve «Les référendums en France» sayfası bulunamadı (referendum.htm 404) |
| 11 | iran-C | Nâdir Bağdat'ı kuşattı (1733-01-01) | TDV «Nadir Şah (İran)» | **DOĞRU.** «şehri kuşattı (Receb 1145 / Ocak 1733)». Ancak hicrî aralık beyanı `ic_not`ta yok (kural gereği zorunlu) |
| 12 | portekiz-ek | Elvas alındı (1226-01-01) | EB1911 «Portugal», Wikisource | **DOĞRU** (yıl). «Elvas was taken from the Moors in 1226» |
| 13 | hollanda-ek | Oldenbarnevelt mahkemede (1619-02-20) | EB1911, Wikisource | **DOĞRU.** «On the 20th of February 1619 he was arraigned …» |
| 14 | fransa-A | Carloman keşiş oldu (0747-01-01) | Cambridge Medieval History II, archive.org | **DOĞRU** (yıl). Ama alıntı («In 747 came an unexpected change … fired by religious zeal») kitapta yok. Kitap «when, in 747, Carloman, the elder, laying down all earthly rule …» diyor |
| 15 | fransa-B | Arques (1589-09-21) | Cambridge Modern History III, archive.org | **DOĞRU.** «was fought on September 21» |

**Sayım:**
- DOĞRU 12. Bunların 3'ünde not var: #10 ve #14'te alıntı birebir değil, #11'de beyan eksik.
- KISMEN 1 (#1).
- YANLIŞ 1 (#5).
- KAYNAK DOĞRULAMIYOR 1 (#8).
- Okunmadı 0.

**Örüntü — "okundu" beyanlı alıntılar:** fransa-A'nın Cambridge Medieval History alıntılarından 2'si (#8, #14) kitabın tam metninde yok. Biri (#8) kaynağın vermediği bir günü ve ayrıntıyı (eş Bertrada) kaynağa mal ediyor. fransa-A'da "okundu" beyanlı alıntıların genişçe örneklenmesi önerilir. Bu kural ihlali sayılır: okunmayan sayfaya okundu denmemeli.

**İsteğe bağlı ek kontrol:** iran-C'de hicrî tarihlerin `YYYY-01-01`'e yazılıp yazılmadığına bakılabilir (#5 ve #11). Hicrî çevirme kuralı uygulanmamış olabilir.

## Ek: "okundu" beyanlı 10 örnek daha (MACAIR 9.5 isteği)
**Havuz:** fransa-A, iran-C, portekiz-ek ve hollanda-ek'te kaynak alanında "okundu/okunan" yazan maddeler; toplam 222. hollanda-ek'in maddeleri portekiz-ek ile ortak olduğu için tekilleştirmede oraya sayıldı. İlk 15 madde örneklemden çıkarıldı.

| # | Dal | Madde (t) | Kaynak (okunan) | Hüküm |
|---|---|---|---|---|
| 16 | fransa-A | Taillebourg (1242-07-21) | Cambridge Medieval History VI, archive.org dli.ernet.29408 djvu | **KAYNAK DOĞRULAMIYOR.** Alıntı («Royan on 12 May 1242 … seven earls … Taillebourg on 21 July, there was no battle») tam metinde yok. "Royan" ve "seven earls" 0 kez geçiyor; Taillebourg yalnız 4 kez, tarihsiz. DLI taraması eksik olabilir, ama alıntı bu kopyada doğrulanamadı |
| 17 | iran-C | Muzafferüddin Şah tahta çıktı (1896-06-08) | TDV «Muzafferüddin Şah» | **DOĞRU.** «Tahran'da 8 Haziran 1896'da tahta geçti» |
| 18 | portekiz-ek | Kiev Aya Sofya'nın temeli (1037) | Encyclopedia of Ukraine «Yaroslav the Wise» | **DOĞRU** (yıl). Alıntı birebir değil, özetlenmiş: «In 1037 he routed an army of Pechenegs … and initiated construction of the Saint Sophia Cathedral» |
| 19 | fransa-A | Roncevaux (0778-08-15) | Cambridge Medieval History II, s. 605 | **DOĞRU.** «Legend however seized upon this event of 15 August 778» (birebir) |
| 20 | iran-C | Rusya'dan ilk borç (1900) | TDV «Muzafferüddin Şah» | **DOĞRU** (yıl). «Rusya ile 1900 ve 1902'de yapılan iki borç anlaşması» |
| 21 | portekiz-ek | Orşa Savaşı (1514-09-08) | — | **OKUNMADI (LAB).** Maddenin kendi beyanı, okunan kaynakların (Karamzin, EoU) günü vermediğini söylüyor. Gün okunmamış kaynaklardan (Crummey, Martin) geliyor; okunan kaynakla teyitsiz |
| 22 | fransa-A | Raoul Soissons'ta taçlandı (0923-07-13) | Cambridge Medieval History III, archive.org | **DOĞRU.** «crowned king on Sunday, 13 July 923, at the Church of St Medard at Soissons» (birebir) |
| 23 | iran-C | İlk Millî Meclis açıldı (1906-10-07) | TDV «İran», «Muzafferüddin Şah», «Kaçarlar» | **DOĞRU.** «7 Ekim 1906'da meclis toplandı» (iki maddede); «Kaçarlar»: «Ekim ayında Meclis-i Şûrâ-yı Millî açıldı» |
| 24 | portekiz-ek | Yaroslav Kiev tahtında (1019) | Encyclopedia of Ukraine | **DOĞRU** (yıl). Alıntı iki cümlenin birleşimi: «Grand prince of Kyiv from 1019» + «In 1019 … routed Sviatopolk at the Alta River» |
| 25 | fransa-A | Beaugency Konsili (1152-03-21) | Cambridge Medieval History V, archive.org | **DOĞRU.** «a council held at Beaugency on 21 March 1152 to dissolve the marriage» (birebir) |

**Ek sayım:**
- DOĞRU 8. Bunların 2'sinde alıntı birebir değil ama anlam aynı (#18, #24).
- KAYNAK DOĞRULAMIYOR 1 (#16).
- Okunmadı 1 (#21).

**Toplam (25 madde):**
- DOĞRU 20, KISMEN 1, YANLIŞ 1, KAYNAK DOĞRULAMIYOR 2, okunmadı 1.

**fransa-A'nın Cambridge Medieval History alıntıları:** 7 alıntı sınandı.
- 4'ü birebir var (#1, #19, #22, #25).
- 3'ü tam metinde yok (#8, #14, #16).
- #8 ve #16 kaynağa onun vermediği gün ve ayrıntı yüklüyor.
- Günlerin kendisi yaygın kabul gören günler. Sorun dayanağın yanlış gösterilmesi: "okundu" denen sayfada o cümle yok.
- **Öneri:** fransa-A'da "okundu" beyanlı CMH alıntılarının tamamı betikle tam metinde aransın. Bulunmayanlarda `kaynak` alanı düzeltilsin; ya gerçekten okunan cümle yazılsın ya da "okunmadı" denip başka kaynak bulunsun.

## Yeniden ölçüm — normalize arama (HAVVA'nın "yanlış pozitif" itirazı üzerine, 9 Aralık 2026)

**İtiraz:** HAVVA'ya göre #8, #14, #16 alıntıları (ve Pippin "Eylül 768") Cambridge Medieval History (CMH) II/VI tam metninde var; OCR çift boşluk ve bozuk harf yüzünden düz arama bulamamış.

**Yöntem (`bulanik.py`):**
- Hem tam metin hem alıntı yalnız `[a-z0-9]`'a indirildi: boşluk, satır sonu, tire, noktalama, büyük-küçük harf farkı siliniyor. Böylece OCR çift boşluğu ve satır bölünmesi etkisiz kalıyor.
- Alıntı 3 kelimelik örtüşen parçalara bölündü. Her parça tam metinde arandı; ayrıca difflib ile en yakın pencere oranı hesaplandı.
- Kopyalar, maddenin kendi `kaynak` alanındaki archive.org kimlikleri: `cambridgemedieva02buryuoft` ve `dli.ernet.29408`, `_djvu.txt` dosyaları.
- Bozuk harf (örneğin e→c) bu yöntemle yakalanmaz. Yakalamak için 3'lü parça sayımı ve oran kullanıldı: bozuk harf en çok birkaç parçayı düşürür, hepsini değil.

**Sonuç:**

| # | Alıntı | Normalize birebir | 3'lü parça | Anahtar parçalar (normalize sayım) |
|---|---|---|---|---|
| 1 | «Shortly before his death in September 768» | **VAR** | 3/3 | — (ilk raporda da var denmişti; KISMEN hükmü bundan) |
| 8 | «On 28 July 754 Stephen solemnly anointed and blessed Pepin, his wife Bertrada…» | **YOK** | 3/9 (yalnız sıradan sözler: "his two sons", "Charles and Carloman") | "28july" 0 · "july754" 0 · "hiswifebertrada" 1 (Charles'ın doğumu bağlamında, 754 değil) |
| 14 | «In 747 came an unexpected change. Carloman, fired by religious zeal, relinquished…» | **YOK** | 2/9 | "unexpectedchange" 0 · "firedbyreligious" 0 · "relinquished" 3 (Suania, Dizabul, dizin; hiçbiri Carloman değil) |
| 16 | «He landed at Royan on 12 May 1242 … seven earls and 300 knights» | **YOK** | 1/9 | "sevenearls" 0 · "royan" 1 (kaynakça içinde "lTnquisition" bozulması) · "300knights" 1 (1157 Polonya) |
| 16b | «…bridge of Taillebourg on 21 July, there was no battle» | **YOK** | 3/9 | "bridgeoftaillebourg" 0 · "21july" 1 (Palermo, 1200) |

**Hüküm:**
- Normalize aramada da #8, #14 ve #16 bu kopyalarda bulunamadı. Bu nedenle "yanlış pozitif" itirazı LAB ölçümünde doğrulanmadı.
- "Eylül 768" zaten bulunmuştu; anlaşmazlık konusu değil.
- **Olası açıklama:** HAVVA başka bir kopya (başka archive.org kimliği, PDF metni ya da başka baskı) ya da başka bir bölüm okumuş olabilir.
- **Çözüm önerisi:** HAVVA eşleşmenin bulunduğu dosyanın tam adresini ve konumunu (URL + karakter indeksi ya da sayfa) yazsın. Bulunursa, madde `kaynak` alanındaki archive.org kimliği o kopyaya düzeltilmeli; böylece "okundu" beyanı doğrulanabilir hale gelir. O zamana kadar #8 ve #16'nın hükmü değişmiyor; #14 yıl olarak DOĞRU kalıyor, alıntısı bu kopyada yok.

## Genişletme: günü olan 25 madde (UMIT ve EMRELIC dalları, MACAIR 9.5 isteği)
**Dallar:** polonya-P3a2/P3b/P5c, venedik-V9d/V18c, habsburg-1209.
- `isvec` için 1209 dalı yok; yalnız eski `ekokuma-isvec-1126` var, denetlenmedi.
- P3b ve P5c'den seçim koşuluna uyan madde çıkmadı: ya P3a2'nin üstüne yığılılar ya da yeni günlü madde getirmiyorlar.

**Seçim koşulu:** `t` `-01-01` ile bitmiyor, kaynak alanında 12 karakterden uzun bir alıntı ve bir URL ya da arşiv kimliği var. Bu koşulla havuz 169 madde. Seçim deterministik (`capraz_sec3.mjs`).

**Arama:** önce düz arama; bulunamayanlarda harf-rakam normalize arama.

| # | Dal | Madde (t) | Kaynak (okunan) | Hüküm |
|---|---|---|---|---|
| 26 | P3a2 | Londra Antlaşması, Belçika (1839-04-19) | Hansard 1914 | **DOĞRU.** «signed at London on 19th April, 1839» |
| 27 | V9d | Girit, Aziz Titus isyanı (1363-08-09) | Treccani DBI «Trevisan, Nicolò» | **YANLIŞ (beyanlı).** DBI: «dall'8 agosto 1363». Madde 9 Ağustos diyor; `ic_not` çelişkiyi beyan etmiş, ama 9 Ağustos için okunan bir kaynak yok. Ya 8 Ağustos'a çekilmeli ya da 9 Ağustos'u veren kaynak okunmalı |
| 28 | V18c | Morosini Atina'yı kuşattı (1687-09-21) | TDV «Atina» | **DOĞRU.** «21 Eylül 1687'de … Atina'yı kuşattıklarında» |
| 29 | habsburg | Rudolf seçildi (1273-09-29) | EB1911 «Rudolph I.» | **DOĞRU.** «at Frankfort on the 29th of September 1273» |
| 30 | P3a2 | Wallingford Antlaşması (1153-11-06) | DNB «Stephen» | **DOĞRU.** «On 6 Nov. Stephen and Henry made a treaty at Wallingford» |
| 31 | V9d | Marino Faliero idam edildi (1355-04-17) | Treccani DBI «Falier, Marino» | **DOĞRU.** «Il 17 apr. 1355 venne infine giudicato il doge» + «nello stesso giorno … al tramonto … decapitato» |
| 32 | V18c | Yeni Navarin alındı (1686-06-14) | TDV «Navarin» | **DOĞRU.** «14 Haziran'da da yeni Navarin'i» |
| 33 | P3a2 | Smolensk Moskova'ya geçti (1514-07-31) | Karamzin VII/II, ru.wikisource | **OKUNMADI (LAB).** Sayfa adresi açılamadı. Maddenin beyanına göre gün 31 Temmuz ile 1 Ağustos arasında kararsız; Jülyen takvimiyle yazılmış |
| 34 | V9d | Kara Ölüm (1348-01-25) | Treccani Storia di Venezia, «Le "temporali calamità"» | **YANLIŞ (beyanlı).** Alıntılar sayfada **var**: «la scossa tellurica era cominciata il 25 gennaio 1348» ve «nessun riflesso ufficiale della peste … prima della fine del mese di marzo 1348». Koordinatör notundaki "bulunamadı" ifadesi yanlış. Ama 25 Ocak **depremin** günü, vebanın değil. Öneri: 1348-03-01, ay hassasiyetinde, `ic_not` beyanıyla |
| 35 | V18c | Eski Navarin alındı (1686-06-07) | TDV «Navarin» | **DOĞRU.** «7 Haziran 1686'da eski Navarin'i» |
| 36 | P3a2 | Moskova Barışı (1940-03-12) | talvisota.fi | **DOĞRU.** «concluded in Moscow on 12 March 1940» |
| 37 | V9d | Curzola (1298-09-08) | Treccani Enciclopedia Italiana «Curzola» | **DOĞRU.** «si combatté l'8 settembre 1298» |
| 38 | V18c | Kılıç Ali denize açıldı (1572-06-13) | TDV «İnebahtı Deniz Savaşı» | **DOĞRU.** «1 Safer 980'de (13 Haziran 1572)» |
| 39 | P3a2 | Tver'li Mihail öldürüldü (1318-11-22) | RBS «Tverskie knyazya», ru.wikisource | **OKUNMADI (LAB).** Tahmin edilen sayfa adresi 404 verdi |
| 40 | V9d | Akkâ'nın düşüşü (1291-05-18) | TDV «Halîl b. Kalavun» | **DOĞRU.** «17 Cemâziyelevvel 690 (18 Mayıs 1291) akşamı» |
| 41 | V18c | Korfu yağmalandı (1571-08-26) | TDV «Korfu» | **DOĞRU.** «4 Rebîülâhir 979'da (26 Ağustos 1571)» |
| 42 | P3a2 | Dettingen (1743-06-27) | National Army Museum | **DOĞRU.** «Fought … on 27 June 1743» |
| 43 | V9d | Duka basıldı (1284-10-31) | Treccani DBI «Dandolo, Giovanni» | **GÜN TEYİTSİZ (beyanlı).** Kaynak yalnız «nel 1284» diyor; madde de 31 Ekim'in teyitsiz olduğunu beyan ediyor. Sınıra bağlı değilse kural gereği 1284-01-01'e inmeli |
| 44 | V18c | Pertev Paşa İstanbul'dan ayrıldı (1571-05-04) | TDV «İnebahtı» | **DOĞRU.** «9 Zilhicce'de (4 Mayıs) İstanbul'dan ayrıldı» |
| 45 | P3a2 | Salisbury Yemini (1086-08-01) | Anglo-Saxon Chronicle, Avalon | **DOĞRU** (beyanlı). «came by Lammas to Sarum … became this man's vassals». Lammas 1 Ağustos'tur; "by Lammas" yaklaşık bir gün |
| 46 | V9d | Lido olayı (1797-04-20) | Treccani Storia di Venezia | **DOĞRU.** «il 20 aprile un inconsulto tentativo da parte di una piccola nave francese» |
| 47 | V18c | Donanma Larnaka'da (1570-07-03) | TDV «Larnaka» | **DOĞRU.** «29 Muharrem 978'de (3 Temmuz 1570)» |
| 48 | P3a2 | Cherbourg teslim oldu (1450-08-12) | EBSCO Research Starters | **DOĞRU.** «Cherbourg surrendered on August 12, 1450» (EBSCO ikincil kaynak) |
| 49 | V9d | Angelo Emo'nun Kuzey Afrika seferi (1784-05-01) | Treccani DBI «Emo, Angelo» | **GÜN TEYİTSİZ (beyanlı).** DBI 6 Mart 1784'te görevlendirmeyi, 5 Ekim 1784'te Susa saldırısını veriyor. 1 Mayıs DBI'da yok; madde de "doğrulanmadı" diyor |
| 50 | V18c | Limasol alındı (1570-07-02) | TDV «Kıbrıs» | **DOĞRU.** «28 Muharrem 978 (2 Temmuz 1570) tarihinde Limasol'u ele geçirdi» |

**Sayım (25):** DOĞRU 19 · YANLIŞ 2 (ikisi de `ic_not`ta beyanlı: #27, #34) · GÜN TEYİTSİZ 2 (beyanlı: #43, #49) · OKUNMADI 2 (#33, #39).

**Gözlem:**
- Bu partide "okundu" denen alıntıların okunabilen hepsi kaynakta birebir çıktı. Toplam 21 alıntı.
- Partinin zayıf yanı alıntı uydurma değil. Sorun, çelişkisi ya da teyitsizliği beyan edilmiş günlerin `t` alanında bırakılması (#27, #34, #43, #49).
  - #43 için kural açık: teyitsiz gün ve sınıra bağlı değil → yıl hassasiyetine (`YYYY-01-01`) inmeli.

**Genel toplam (50 madde):** DOĞRU 39 · KISMEN 1 · YANLIŞ 3 · KAYNAK DOĞRULAMIYOR 2 · GÜN TEYİTSİZ 2 · OKUNMADI 3.

## DÜZELTME — LAB'ın arama betiğindeki hata (9 Aralık 2026, HAVVA'nın satır numaralı kanıtı üzerine)

**Hata ne:**
- `capraz_oku.py` indirdiği her dosyaya HTML etiket temizliği uyguluyordu (`<[^>]+>` → boşluk). archive.org `_djvu.txt` dosyaları ise düz metin.
- OCR metnindeki başıboş `<` karakterleri bir sonraki `>`'ya kadar her şeyi "etiket" sanıp sildirdi:
  - CMH II'de 20 sahte etiket, 3.244.489 karakter → 1.419.412.
  - CMH VI'da 17 sahte etiket, 3.462.522 karakter → 1.929.481.
- "Normalize arama" da bu kırpılmış önbellek üzerinde yapıldığı için hatayı yakalayamadı.
- HAVVA'nın verdiği karakter sayıları önbellekteki boyutlarla tutmayınca hata bulundu.

**Ham dosyayla yeniden ölçüm:** dosyalar `curl` ile ham indirildi, harf-rakam normalize edilerek arandı.

| # | Alıntı | Ham dosyada | Satır |
|---|---|---|---|
| 14 | «In 747 came an unexpected change. Carloman, fired by religious zeal» | **VAR** (birebir) | CMH II, 8545 |
| 8 | «On 28 July 754 Stephen solemnly anointed and blessed Pepin, his wife Bertrada» | **VAR** (birebir) | CMH II, 38447 |
| 1 | «Shortly before his death in September 768» | VAR | CMH II, 32982 |
| 16 | «He landed at Royan on 12 May 1242 … seven earls and 300 knights» | **VAR** (birebir) | CMH VI, 23070-23071 |
| 16 | «near the bridge of Taillebourg on 21 July, there was no battle» | **VAR** (birebir) | CMH VI, 23074 |

**Düzeltilen hükümler:**
- **#8 DOĞRU**: 28 Temmuz 754 kaynakta yazıyor.
- **#14 DOĞRU**: alıntı birebir kaynakta.
- **#16 DOĞRU**: alıntı birebir kaynakta.
- **#1 KISMEN** olarak kalıyor: "September 768" aynı kitapta var, madde yıl hassasiyetinde.
- **Geri alınan bulgu:** "fransa-A'nın Cambridge Medieval History alıntılarının 3/7'si tam metinde yok" bulgusu geri alındı. **7 alıntının 7'si de kaynakta.**

**Etkisi:** Hata yalnız **düz metin** kaynaklarda **bulunamadı** sonucunu etkiler. "Bulundu" sonuçları geçerli kalır, çünkü silinen metin olmayan eşleşme üretmez. HTML sayfaları (TDV, Treccani, Wikisource ve benzerleri) için etiket temizliği zaten gerekliydi. Bu raporda düz metinde "bulunamadı" denen başka alıntı yok. Betik düzeltildi: etiket temizliği artık yalnız HTML'e uygulanıyor.

**Güncel toplam (50 madde):**
- DOĞRU 41
- KISMEN 1 (#1)
- YANLIŞ 3 (#5 iran-C Lutf Ali Han; #27 Aziz Titus, beyanlı; #34 Kara Ölüm, beyanlı)
- GÜN TEYİTSİZ 2 (#43, #49)
- OKUNMADI 3 (#21, #33, #39)
- KAYNAK DOĞRULAMIYOR 0
