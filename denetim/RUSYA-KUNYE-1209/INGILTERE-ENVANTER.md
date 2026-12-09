# İNGİLTERE KAMPANYASI — ① ENVANTER (salt-okunur ölçüm)

Ölçüm: worktree `rusya-kampanya-1209` (dal `worktree-rusya-kampanya-1209`, 9 Aralık 2026), `data/*.js` node ile yüklenip window nesneleri sayıldı (2315 devlet, 5652 yerleşim kaydı, 32 361 benzersiz kronoloji/olay maddesi). Betikler: scratchpad `yukle2.js`, `analiz.js`, `kron.js`, `diger.js`. Python değil node kullanıldı (JS veri dosyalarını doğrudan yüklemek için). Ölçüm ağacı origin/main'e göre geride olabilir (fetch yapılmadı; git işlemi yasaktı).

## 1. KÜNYELER (data/devletler.js)

Çekirdek: tek "ingiltere" künyesi 0927-01-01 → AÇIK (t yok), harita:"ingiltere", baskent Londra, 13 gömülü madde. Aynı künye Wessex sonrası İngiltere + Büyük Britanya (1707) + Birleşik Krallık (1801) + bugün hepsini taşıyor. Ayrı "Büyük Britanya" ve "Birleşik Krallık" künyesi YOK; `ad:"İngiltere / Büyük Britanya"`. `ozet` Osmanlı-ilişkisi dilinde (Levant Company 1581 ...), İngiliz iç tarihini anlatmıyor.

| id | f → t | harita | gömülü kr | s: dönem (yerleşim) | not |
|---|---|---|---|---|---|
| britanya-imparatorlugu-carausius | 0286 → 0296 | yok(kendi id) | 7 | 0 | hayalet: hiçbir yerleşim zincirinde yok |
| kent-kralligi | 0455 → 0825 | yok | 6 | 2 | |
| sussex-kralligi | 0477 → 0825 | yok | 5 | 2 | |
| wessex | 0519 → 0927 | yok | 5 | 11 | |
| mercia | 0527 → 0918 | yok | 6 | 2 | |
| essex | 0527 → 0825 | yok | 2 | 0 | hayalet (0 yerleşim) |
| northumbria | 0604 → 0954 | yok | 8 | 3 | ingiltere (927) ile 27 yıl çakışır (jorvik 0866-0954 de var) |
| dogu-anglia | 0616 → 0927 | yok | **0** | 1 | gömülü kronoloji YOK (Değişmez 2 riski: d:/v: kırılması varsa); Danelaw (878-918) ile çakışma |
| iskocya | 0843 → 1707-05-12 | iskocya | 4 | 32 (21) | |
| danelaw | 0878 → 0918 | yok | 5 | 3 | |
| normandiya | 0911 → 1204 | yok | 12 | 2 | Fransa tarafı |
| deheubarth | 0920 → 1197 | yok | 9 | 0 | hayalet (0 yerleşim) |
| ingiltere | 0927 → açık | ingiltere | 13 | 611 (555, çoğu sömürge/dünya) | tek künye |
| irlanda | 1000 → 1603-04-09 | irlanda | 4 | 26 (20) | 1171 Norman girişi var ama ardından aynı künye sürer |
| gwynedd | 1000 → 1283-10-03 | yok | 13 | 3 | |
| glyndwr-galler | 1400-09-16 → 1415 | yok | 3 | 2 | |
| ingiltere-irlanda-krallik | 1541-06-18 → 1801 | yok | 5 | **0** | BOYALAR'da var ama hiçbir yerleşim bu künyeye bağlı değil; 1603-1801 İrlanda şehirleri "ingiltere" sahipli |
| irlanda-dail-cumhuriyeti | 1919-01-21 → 1922-12-06 | yok | 4 | 0 | yerleşim yok |
| irlanda-serbest-devlet | 1922-12-06 → 1937-12-29 | yok | 10 | 19 | |
| irlanda-cumhuriyeti | 1937-12-29 → açık | irlanda-serbest-devlet | 11 | 19 | **BOYALAR'da kendi anahtarı YOK** (harita: olarak serbest-devlet'e yönlendirilmiş; kasıtlı olabilir) |

Ek (kapsam kenarı, "ad taramasıyla" bulundu; kendi künyeleri var): powys 0850-1283 (6 kr), jorvik 0866-0954 (6), strathclyde 0450-1018 (4), piktler 0297-0843 (6), dal-riata (6), man-adasi 1765-açık, man-ve-adalar-krallik, orkney-kontlugu, dublin-krallik, waterford-norse, limerick-norse, catuvellauni-krallik (0005-0043), anjou-kontlugu, kibris-ingiliz (1878-1914), kibris-ingiliz-kolonisi.

Eksik künyeler (sistemde YOK): Büyük Britanya Krallığı (1707-1801), Birleşik Krallık (1801-1922/27 ve sonrası; Kuzey İrlanda 1921), Commonwealth/Protektora (1649-1660, Cromwell), Britanya İmparatorluğu çatı künyesi (yalnız ayrık koloni künyeleri: ~35 `ingiliz-*` + yeni-guney-galler vb. 7 Avustralya kolonisi `harita:"ingiltere"` paylaşıyor), Roma sonrası Britanya (Dumnonia, Rheged, Elmet, Lindsey, Hwicce, Bernicia/Deira, Gwent, Dyfed, Brycheiniog, Kernow/Cornwall), Britannia Roma eyaleti ayrı künye yok (roma-imp/bati-roma altında yerleşimler var), Galler 1283-1400 ve 1415 sonrası (Galler ingiltere'ye gömülü), Kuzey İrlanda ayrı künye yok.
Çakışma/hayalet özeti: 5 künye s: zincirinde hiç yok (essex, deheubarth, carausius, ingiltere-irlanda-krallik, irlanda-dail-cumhuriyeti); dogu-anglia gömülü kronolojisiz; northumbria↔ingiltere 927-954 örtüşme; dogu-anglia (→927) ↔ danelaw (878-918) örtüşme. BOYALAR: 19/20 kapsam künyesinde anahtar var, yalnız irlanda-cumhuriyeti yok.

## 2. YERLEŞİM s: ZİNCİRİ

- Britanya-İrlanda kutusu (lat 49.8-60.9, lon -10.8..2.0): 103 yerleşim. `s:` dönemi sahipleri: ingiltere 107, iskocya 32, irlanda 26, __BOSLUK__ 22, irlanda-serbest-devlet 19, irlanda-cumhuriyeti 19, roma-imp 15, bati-roma 15, wessex 11, orkney-kontlugu 4, gwynedd 3, man-adasi 3, man-ve-adalar-krallik 3, danelaw 3.
- `s:[]` boş (bos:"veri-yok"): 6 — Leeds, Thetford, Dinefwr, Bensington, Britannia, Britanya (Değişmez 1 aday).
- __BOSLUK__ delik: 22 dönem. En ağırlı: Cambridge, Cardiff, Exeter, Lincoln, Manchester, Southampton, Cirencester 0410 → 1281 (871 yıl delik); York 0410-1000; Londra 0410-0886 ve 0927-1000 (Londra Wessex 886 sonrası ingiltere 927-1000 arası delik); Dover 0410-1000; Caernarfon 0410-1281; Camulodunum 0410-0880; Derry 0546-1000; Boulogne 0843-1281 (kutu içi Fransa).
- Wessex 11, Mercia 2, Northumbria 3, Kent 2, Sussex 2, Doğu Anglia 1, Danelaw 3, Essex 0: Heptarşi için yerleşim noktası çok seyrek (peteğin sahibi çoğu delik/komşuya emilir).
- Londra, Kent kalesi vb. tek yerleşim; İskoçya 1281 öncesi sadece Dunkeld, Falkirk, Forfar, Forteviot, Scone, Dunadd, Dumbarton (kutu içi).
- İrlanda 1603-1801 yerleşimleri "ingiltere" sahipli (ingiltere-irlanda-krallik künyesi kullanılmıyor); Kuzey İrlanda 1922+ "ingiltere" (doğru ama Kuzey İrlanda künyesi yok).
- 1707 Büyük Britanya ve 1801 UK aynı "ingiltere" künyesi: İskoçya şehirleri 1707'de iskocya→ingiltere'ye geçiyor (kronoloji maddesi var: 1707-05-12 iskocya gömülü).

## 3. KRONOLOJİ

Tüm yüklenen maddeler içinde İngiltere ile ilgili:
- Güçlü ölçüt (madde `devlet/devletler` alanı, etiket ya da kapsam devletlerinin gömülü kronolojisinden): **552** madde; kaynak dosyalar: gömülü 197, kronoloji_ingiltere.js 167 (toplam 283 satır, 1282-1923, çoğunluğu Osmanlı bağlantılı olmayan İngiliz iç/dış), kronoloji_sinir_halef_1923_2000 40, kronoloji_cok_1dunya_B 29 + _A 24, ... kronoloji_cok_ingiltere.js 7 madde (1601-1906).
- Geniş ölçüt (başlıkta İngiltere/İskoçya/Galler/İrlanda/Londra... + etiket + gömülü): **832** benzersiz madde.
- "YYYY-01-01" (gün yok) oranı: güçlü 193/552 = **%35,0**; geniş 240/832 = %28,8 (önceki tarama 373/1053 = %35,4 daha gevşek ölçütle). kronoloji_ingiltere.js: 79/283 = %27,9.
- Yüzyıl dağılımı (güçlü, 552): M000:4 · M200:7 · M400:7 · M500:5 · M600:11 · M700:7 · M800:24 · M900:14 · M1000:11 · M1100:20 · M1200:34 · M1300:35 · M1400:32 · M1500:38 · M1600:53 · M1700:46 · M1800:48 · M1900(1900-2000):156.
- Geniş ölçütte 50 yıllık dilimlerde ≤3 madde olan dönemler: 0-49:2, 50-99:1, 100-149:1, **150-249:0**, 250-299:3, 300-349:1, 350-399:2, 400-449:1, 550-599:2. (Güçlü ölçütte 300-449 sıfır.)
- 1281-1923 çeyrek yüzyıl (geniş): 1275:19, 1300:9, 1325:13, 1350:7, 1375:9, 1400:16, **1425:3**, 1450:7, 1475:8, **1500:4**, 1525:12, 1550:10, 1575:12, 1600:13, 1625:13, 1650:15, 1675:16, 1700:18, **1725:6**, 1750:22, 1775:42, 1800:19, 1825:49, 1850:30, 1875:38, 1900:130.
- 927-1281 (Kingdom of England çekirdeği): `ingiltere` gömülü kronolojisi 927-1281 arası SIFIR madde (13 gömülü madde: 1581, 1799, 1827, 1840, 1878, 1914, 1947, 1949...— hepsi Osmanlı ilişkisi ya da sonrası). 927-1281 İngiltere'ye düşen maddeler başka devletlere gömülü (wessex/jorvik/deheubarth/gwynedd) ve KRONOLOJI_SINIR_ONCE1281_GERIYE'de 1076 Canterbury, 1171 Dublin/Waterford, 1174 Limerick sınır maddeleri.
- Anahtar olay taraması (başlıkta geçme sayısı): Hastings/1066 11 · Magna Carta 1 (1215-06-15) · **Domesday 0 · Becket 0 · Boudica 0** · Gül Savaşları/Bosworth 5 · VIII. Henry 5 · Armada 10 · Cromwell/İç Savaş 6 · Görkemli Devrim 1 (1689) · Birlik Yasası 6 · Waterloo 2 · Trafalgar 2 · Reform 2 · Köylü İsyanı 1 (1381-01-01) · Culloden 1 · Boyne 1 · Plassey 3 · Amerikan bağımsızlığı 6 · Paskalya 1916 1 · Somme 9 · Cnut 8.
- 400-927 iç madde var ama yalnız gömülü devletlerde (kent 6, sussex 5, wessex 5, mercia 6, northumbria 8, essex 2, danelaw 5, dogu-anglia 0); çoğu "0xxx-01-01" yıl/yüzyıl kesinliği (Heptarşi kuruluşları 455, 477, 519, 527, 604, 616 hep 01-01).

## 4. KİŞİ / HÜKÜMDAR

- `data/kisiler.js`: 288 kayıt (yabanci-hukumdar 169). İngiliz kartlar yalnız 7: **elizabeth1 (I. Elizabeth), victoria (Kraliçe Victoria), george5 (V. George)** [hükümdar]; **nelson** (yabanci-komutan), **palmerston, t-e-lawrence** (siyasi), **allenby** (yabanci-komutan). Hiçbir ortaçağ İngiliz kralı (Athelstan, Alfred, Cnut, Fatih William, II. Henry, I. Edward, V. Henry, VIII. Henry...), İskoç/Galler/İrlanda lideri, Cromwell, Churchill kartı YOK; Osmanlı'yla ilgili olmayanlar zaten kapsam dışı sayılmış.
- `data/padisahlar.js`: 41 kayıt, yalnız Osmanlı (İngiliz yok). Osmanlı dışı hükümdar şeridi bulunmuyor: "hükümdar şeridi" İngiltere için `kisiler.js` yabanci-hukumdar kartı + gömülü `tur:"hukumdar"` maddeleri üstünden kuruluyor (gömülü hükümdar maddesi: 50 adet güçlü ölçütte, ağırlık 0xxx-1100 Galler/Pikt/Man).
- 1281-1923 arası İngiliz taç sırası (II. Edward 1327 ve III. Edward, I. Elizabeth, V. George dışında) kronolojide madde olarak yok denecek kadar az: yalnız 1327-01-25 (Edward II/III), 1292 Balliol, 1306 Bruce, 1371 II. Robert, 1558 Elizabeth.

## 5. EK OKUMA (data/ekokuma*.js)

- İngiltere-merkezli (başlık/kısa/id eşleşmesi) kart: **0**. 37 kart başlıkta İngiltere/İngiliz/Londra geçiyor, tamamı Osmanlı-İngiliz ilişkisi (1580 ahidnâme, Kıbrıs 1878, 1882 İskenderiye, Londra antlaşmaları, Anglo-İrlanda Antlaşması 1921 [ekokuma_antlasma10], Paris 1763/1783/Amiens, Tanca 1662). Gövdede geçip başlıkta geçmeyen 144 kart. İngiliz iç tarihi (Magna Carta, Gül Savaşları, İç Savaş, Reformasyon, İrlanda, İskoçya birliği) merkezli ek okuma YOK.

## 6. SAVAŞLAR / ŞEHİRLER

- `data/savaslar.js`: 169 kayıt (+ok104); İngiliz taraflı yalnız 9, hepsi Osmanlı cephesi (Reşid 1807, Navarin 1827, Akka 1840, Kırım 1853, Çanakkale 1915, Kut 1916, Bağdat 1917, Kudüs 1917, Gazze 1917). İngiliz iç/Avrupa savaşı (Hastings, Bannockburn, Agincourt, Bosworth, Naseby, Boyne, Culloden, Waterloo, Trafalgar) savaş kartı olarak YOK (kronoloji maddesi var).
- `data/sehirler.js`: 79 kayıt (Osmanlı şehir kartı); İngiliz şehir kartı (Londra, Edinburgh, Dublin, York...) **0**.

## BOŞLUK LİSTESİ (öncelik sırası)

1. **927-1281 İngiltere Krallığı iç kronolojisi** — `ingiltere` künyesinde 0 madde; Magna Carta (1) dışında Domesday 0, Becket 0, II. Henry/I. Edward/Anarchy hükümdar maddesi yok; yerleşim (Londra) 927-1000 __BOSLUK__; Londra'nın 1000'e kadar sahipsiz boşluğu.
2. **Büyük Britanya (1707) ve Birleşik Krallık (1801/1922) künyeleri** yok; İngiliz İmparatorluğu çatı künyesi yok; İngiltere-İrlanda Krallığı (1541-1801) künyesi yerleşimsiz; Kuzey İrlanda künyesi yok; Commonwealth/Protektora (1649-60) yok; irlanda-cumhuriyeti BOYALAR yok.
3. **0410-927 Roma sonrası + Heptarşi** — Doğu Anglia 0 gömülü madde; Essex/Deheubarth/Carausius 0 yerleşim (hayalet); sub-Roman Britanya devletleri eksik; Cambridge/Cardiff/Exeter/Lincoln/Manchester/Southampton/Cirencester/Caernarfon 0410-1281 delik (871 yıl); 150-449 arası kronoloji 0-3 madde; 01-01 oranı yüksek.
4. **1281-1923 yoğunluk çukurları:** 1425-1449 (3 madde, Gül Savaşları'nın başı), 1500-1524 (4), 1725-1749 (6).
5. **Kişi kartları:** İngiliz hükümdarı şeridi yok (yalnız 3 hükümdar kartı); İskoç/Galler/İrlanda liderleri ve ortaçağ kralları 0.
6. **Ek okuma:** İngiltere merkezli kart 0; savaş kartı: İngiltere iç savaşı 0; şehir kartı: 0.
7. **Veri kalitesi:** gün hassasiyeti: güçlü maddelerin %35'i YYYY-01-01 (Heptarşi, Pikt, Galler 1000-1250); 6 yerleşim `s:[]`; Doğu Anglia↔Danelaw, Northumbria↔İngiltere örtüşmesi (künye f/t kontrolü).

## ② KRONOLOJİ İÇİN ÖNERİLEN 3 PARÇA

- **Parça A — "İngiltere Krallığı 927-1281" (en büyük kazanç):** Athelstan → Æthelred II → Cnut 1016 → Edward Confessor → 1066 (Stamford Bridge/Hastings gün düzeltmesi) → Domesday 1086 → Anarchy 1135-54 → II. Henry/Becket 1170 → Magna Carta teyidi 1215 → Montfort 1258-65 → I. Edward 1272; hükümdar kartları (Athelstan, Cnut, Fatih William, II. Henry, I. Edward) + `ingiltere` künyesinin gömülü kronolojisine 927-1281 maddeleri; Londra 927-1000 delik, Normandiya bağlantısı. Çıktı: ~40-50 maddeli, günlü.
- **Parça B — "Roma sonrası Britanya ve Heptarşi 410-927":** kuruluş yılı `0xxx-01-01` olan Heptarşi maddelerini kaynakla günlere/ay hassasiyetine indir (455, 477, 519, 527, 604, 616 + Danelaw 878/886/917/927); Doğu Anglia'ya gömülü kronoloji; Essex/Deheubarth/Carausius yerleşim bağlama (ya da kırpma); eksik küçük devletler (Dumnonia, Rheged, Elmet, Lindsey, Hwicce, Bernicia/Deira, Gwent, Dyfed); 8 delikli şehrin 0410-1281 ardılı; 150-449 sıfır dilimler (Roma Britanyası: Boudica, Hadrian Duvarı).
- **Parça C — "Birleşik Krallık zinciri 1281-1923 + Büyük Britanya/UK künyeleri":** 1707 Büyük Britanya ve 1801 UK künye bölünmesi (veya künye ad/ozet genişletmesi), İngiltere-İrlanda Krallığı 1541-1801 yerleşim bağlama, Commonwealth 1649-60, Kuzey İrlanda 1921, irlanda-cumhuriyeti BOYALAR; çukur dilimleri (1425-49 Gül Savaşları, 1500-24 VII/VIII. Henry, 1725-49) doldurma; hükümdar şeridi (1327 sonrası sıra: Plantagenet-Lancaster-York-Tudor-Stuart-Hannover-Windsor); İngiliz iç savaş kartları. İngiliz İmparatorluğu çatısı için yalnız anakara+künye notu, sömürge künyeleri kapsam dışı.

## Notlar / sınırlar
- "Güçlü ölçüt" gömülü + devlet + etiket alanına bakar; başlıkta "İngiliz" geçen Osmanlı-merkezli maddeler "geniş" kümede. Her iki sayı verildi; kesin rakam ölçüt seçimine bağlı.
- Kutu içi yerleşim sayısı (103) lat/lon kutusu; "Londra" ve Britanya'ya ait olup `s:` kullanmayan eski yerleşim formatları (varsa) sayılmadı. Yerleşim dosyaları 5652 kayıt.
- Değişmez 2/3 ihlal sayısı bu görevde koşturulmadı (`denetle.py` koşulmadı, salt okunur).
