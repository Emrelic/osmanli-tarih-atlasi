# Toprak maddeleri ↔ harita sınaması (19 Aralık 2026)

Yöntem ve sınırlar: sonda. Ölçüm betiği modelsiz (Python + Node); veriye YAZILMADI. Evren: etiketinde `toprak-kazanc|toprak-kayip|toprak-kaybi` ya da `tur`/`k` ana türü `toprak-degisimi` olan maddeler, kimlikle tekilleştirilmiş: **8549 madde**.

## Sınıf tabloları

### Parça 1 — Osmanlı çekirdeği (kapsam:"ic") (n=1390)

| sınıf | madde | yüzde |
|---|---|---|
| yansımış | 587 | 42.2 |
| koşu bekliyor | 119 | 8.6 |
| haritada karşılığı yok (kayıp) | 474 | 34.1 |
| taraf uyuşmuyor | 51 | 3.7 |
| yıl-hassasiyetli belirsiz | 143 | 10.3 |
| ölçülemedi | 5 | 0.4 |
| yansımış-zayıf (yalnız taraf kolu, yer teyidi yok) | 11 | 0.8 |

### Parça 2 — yabancı (kapsam:"dis") (n=5176)

| sınıf | madde | yüzde |
|---|---|---|
| yansımış | 3037 | 58.7 |
| koşu bekliyor | 180 | 3.5 |
| haritada karşılığı yok (kayıp) | 1569 | 30.3 |
| taraf uyuşmuyor | 117 | 2.3 |
| yıl-hassasiyetli belirsiz | 148 | 2.9 |
| ölçülemedi | 72 | 1.4 |
| yansımış-zayıf (yalnız taraf kolu, yer teyidi yok) | 53 | 1.0 |

### Parça 3 — kapsamsız (KRONOLOJI_* / künye gömülü) (n=1983)

| sınıf | madde | yüzde |
|---|---|---|
| yansımış | 458 | 23.1 |
| koşu bekliyor | 27 | 1.4 |
| haritada karşılığı yok (kayıp) | 1422 | 71.7 |
| taraf uyuşmuyor | 6 | 0.3 |
| yıl-hassasiyetli belirsiz | 11 | 0.6 |
| ölçülemedi | 57 | 2.9 |
| yansımış-zayıf (yalnız taraf kolu, yer teyidi yok) | 2 | 0.1 |

### Toplam (n=8549)

| sınıf | madde | yüzde |
|---|---|---|
| yansımış | 4082 | 47.7 |
| koşu bekliyor | 326 | 3.8 |
| haritada karşılığı yok (kayıp) | 3465 | 40.5 |
| taraf uyuşmuyor | 174 | 2.0 |
| yıl-hassasiyetli belirsiz | 302 | 3.5 |
| ölçülemedi | 134 | 1.6 |
| yansımış-zayıf (yalnız taraf kolu, yer teyidi yok) | 66 | 0.8 |

### Alt sınıf (neden) dökümü

| sınıf | alt sınıf | madde |
|---|---|---|
| yansımış | yer:uretilmis-harita | 4082 |
| koşu bekliyor | yer:yalniz-kaynak | 326 |
| haritada karşılığı yok (kayıp) | yer:kirilma-yok | 3383 |
| haritada karşılığı yok (kayıp) | taraf:kirilma-yok | 82 |
| taraf uyuşmuyor | yer:taraf | 169 |
| taraf uyuşmuyor | yer:yon(kazanc) | 5 |
| yıl-hassasiyetli belirsiz | yil-icinde-kirilma-var | 238 |
| yıl-hassasiyetli belirsiz | yil-icinde-kirilma-yok | 64 |
| ölçülemedi | ne yerlesim ne taraf | 134 |
| yansımış-zayıf (yalnız taraf kolu, yer teyidi yok) | taraf-kolu:kaynak-kirilma(yer-teyidi-yok) | 66 |

## Sınıf başına 10 örnek (kimlik · gün · devlet · başlık · alt sınıf)


### yansımış (5 ic + 5 dış/kapsamsız)

- `m-013004` · 1695-01-12 · osmanli · ic — Gyula'nın Habsburg'a teslimi · _yer:uretilmis-harita_
- `m-004314` · 1024-01-01 · mervani · ic — Mervânî Nasrüddevle Âmid'i emirliğe kattı · _yer:uretilmis-harita_
- `m-013240` · 1715-08-01 · osmanli · ic — Modon'un teslimi · _yer:uretilmis-harita_
- `m-016597` · 1900-03-01 · samoa-kralligi,almanya · ic — Almanya Apia'da bayrak çekti — Batı Samoa Alman Samoası oldu · _yer:uretilmis-harita_
- `m-013472` · 1735-08-12 · osmanli · ic — Tiflis'in İran birliklerine geçişi · _yer:uretilmis-harita_
- `m-013118` · 1704-08-04 · - · dis — Cebelitarık'ın İngilizler tarafından ele geçirilmesi · _yer:uretilmis-harita_
- `m-000644` · -0385-01-01 · qi-devleti · dis — Tian He Zhou kralınca Qi dükü olarak tanındı: Linzi Tian Qi Devleti'nin başkenti olarak ka · _yer:uretilmis-harita_
- `m-031377` · 1986-10-21 · - · - — Vesayet anlaşması Marshall Adaları Cumhuriyeti için sona erdi. · _yer:uretilmis-harita_
- `m-019650` · -0227-01-01 · - · - — Qin ordusu Handan'ı aldı; Kral Qian esir düştü (MÖ 228). · _yer:uretilmis-harita_
- `m-007989` · 1310-08-15 · - · dis — Rodos şehrinin düşüşü — Şövalye Devleti'nin kuruluşu · _yer:uretilmis-harita_

### koşu bekliyor (5 ic + 5 dış/kapsamsız)

- `m-016253` · 1882-09-13 · osmanli · ic — Mısır'ın İngiliz işgali · _yer:yalniz-kaynak_
- `m-017465` · 1919-05-26 · osmanli · ic — Yunan kuvvetlerinin Manisa ve Aydın'a girişi · _yer:yalniz-kaynak_
- `m-013836` · 1770-10-09 · osmanli · ic — Dinyester ağzında Akkirman Kalesi düştü · _yer:yalniz-kaynak_
- `m-017146` · 1916-07-24 · osmanli · ic — Erzincan'ın Rus işgali · _yer:yalniz-kaynak_
- `m-016813` · 1911-10-21 · osmanli · ic — Bingazi'ye İtalyan çıkarması — Berka sancağının merkezinin kaybı · _yer:yalniz-kaynak_
- `m-015011` · 1827-07-08 · rusya · dis — Paskeviç Nahçıvan'a girdi — Nahçıvan Rus işgaline girdi · _yer:yalniz-kaynak_
- `m-013271` · 1717-11-30 · - · dis — Cungarlar Lhasa'yı bastı — Lajang Han öldürüldü, Tibet Cungar işgaline girdi · _yer:yalniz-kaynak_
- `m-027209` · 1827-10-13 · - · - — Rus kuvvetleri ikinci hücumda Revan kalesini ele geçirdi. · _yer:yalniz-kaynak_
- `m-018690` · 1963-09-16 · malezya · dis — Sarawak, Kuzey Borneo ve Singapur ile birlikte Malezya Federasyonu'na katıldı; Kuching, Si · _yer:yalniz-kaynak_
- `m-017486` · 1919-08-03 · - · dis — Romen ordusu Timișoara'ya (Temeşvar) girdi — şehirde Romen idaresi kuruldu · _yer:yalniz-kaynak_

### haritada karşılığı yok (kayıp) (5 ic + 5 dış/kapsamsız)

- `m-003754` · 0954-01-01 · northumbria,ingiltere · ic — Erik Kanlı Balta kovuldu ve öldürüldü; Northumbria Eadred'e boyun eğdi · _yer:kirilma-yok_
- `m-010840` · 1527-05-16 · floransa · ic — Medicilerin ikinci kez kovulması — cumhuriyetin geri gelişi · _yer:kirilma-yok_
- `m-011424` · 1564-07-25 · - · ic — Ferdinand'ın ölümü ve Avusturya mirasının üçe bölünmesi · _yer:kirilma-yok_
- `m-002346` · 0684-12-14 · emevi,zubeyri · ic — I. Mervân Fustat'a girip Mısır'da Emevî hâkimiyetini yeniden kurdu · _yer:kirilma-yok_
- `m-017579` · 1920-08-10 · osmanli · ic — Sevr Antlaşması — imparatorluğun paylaşım metni · _yer:kirilma-yok_
- `m-026159` · 1736-01-01 · - · - — Rus orduları Bahçesaray'ı yaktı · _yer:kirilma-yok_
- `m-005710` · 1152-01-01 · - · dis — Henry (II) Aliénor'la evlenerek Poitou, Guyenne ve Gascogne'u kazanır · _yer:kirilma-yok_
- `m-026815` · 1806-01-01 · - · - — Nürnberg Bavyera'ya katılır; özgür imparatorluk şehri statüsü sona erer (yalnız yılı bilin · _yer:kirilma-yok_
- `m-004124` · 1000-01-01 · - · dis — Ragusa (Dubrovnik) ve güney Dalmaçya şehirleri Orseolo'ya biat etti · _yer:kirilma-yok_
- `m-009926` · 1469-01-01 · - · dis — Yûsuf Mirza öldürüldü, son direniş kırıldı · _yer:kirilma-yok_

### taraf uyuşmuyor (5 ic + 5 dış/kapsamsız)

- `m-017500` · 1919-10-15 · osmanli · ic — Garbî Trakya'da Fransız askerî idaresinin başlaması · _yer:taraf_
- `m-015803` · 1864-02-01 · osmanli · ic — Ruslar Tuapse'deki eski Velyaminovski kalesini yeniden aldı · _yer:taraf_
- `m-007707` · 1284-03-20 · osmanli · ic — Bilecik ilk kez anılır — Bizans ile sınır Bilecik'te başlıyordu · _yer:taraf_
- `m-005525` · 1136-01-01 · ziriler · ic — Sicilya Kralı II. Ruggero Zîrîler'in elindeki Cerbe adasını ele geçirdi · _yer:taraf_
- `m-005256` · 1111-01-01 · barselona-kontlugu · ic — Besalú kontluğu Barselona'ya katıldı · _yer:taraf_
- `m-016173` · 1878-08-19 · - · dis — Saraybosna Avusturya-Macaristan ordusuna düştü · _yer:taraf_
- `m-017359` · 1918-10-30 · habsburg · dis — Polonyalılar Krakov'da yönetimi ele geçirdi · _yer:taraf_
- `m-003275` · 0895-03-02 · pecenek-konfederasyonu · dis — Peçenekler Ten (Don) ile Tuna arasındaki bozkırı hâkimiyetleri altına aldı (282/895) · _yer:taraf_
- `m-010143` · 1484-07-14 · polonya-erken · dis — Kili'nin Osmanlılarca alınması · _yer:taraf_
- `m-015668` · 1859-06-08 · milano-dukaligi · dis — Piyemonte-Fransız kuvvetlerinin Milano'ya girmesi · _yer:taraf_

### yıl-hassasiyetli belirsiz (5 ic + 5 dış/kapsamsız)

- `m-009402` · 1424-01-01 · osmanli · ic — Aynaroz (Athos) manastırlarının Osmanlı himayesine girişi · _yil-icinde-kirilma-var_
- `m-013353` · 1723-08-01 · osmanli · ic — 1723 İran Seferi: Şirvan ve Gürcistan'a giriş · _yil-icinde-kirilma-var_
- `m-008957` · 1393-05-01 · osmanli · ic — Leş'in (Alessio) Dukagjinler tarafından Venedik'e bırakılması · _yil-icinde-kirilma-var_
- `m-011827` · 1592-01-01 · osmanli · ic — Drežnik ve Drežnik županiyasının kesin olarak Osmanlı idaresine geçişi · _yil-icinde-kirilma-var_
- `m-012977` · 1692-01-01 · osmanli · ic — Granbosa Kalesi'nin fethi — Girit'in Venedik'te kalan kayalık kalelerinden biri · _yil-icinde-kirilma-yok_
- `m-032452` · 1210-01-01 · ahaya-prinkepsligi · dis — Korint'in iç kalesi uzun kuşatmadan sonra Franklara teslim oldu · _yil-icinde-kirilma-yok_
- `m-008956` · 1393-01-01 · timurlu,lur-i-buzurg · dis — Timur Luristan'a hâkim oldu ve Şûs'ta ikamet etti · _yil-icinde-kirilma-var_
- `m-011302` · 1556-01-01 · - · dis — Astrahan Hanlığı ilhak edildi · _yil-icinde-kirilma-var_
- `m-010094` · 1481-01-01 · - · dis — Nikarya (İkarya), Rodos Saint Jean Şövalyeleri'nin idaresine girdi · _yil-icinde-kirilma-var_
- `m-008637` · 1368-01-01 · topia · dis — Charles Thopia Draç'ı ele geçirdi (1368) · _yil-icinde-kirilma-var_

### ölçülemedi (5 ic + 5 dış/kapsamsız)

- `m-009642` · 1447-03-12 · - · ic — Şahruh'un ölümü — Timurlu toprakları parçalandı · _ne yerlesim ne taraf_
- `m-011506` · 1569-07-01 · - · ic — Lublın birliği — Rzeczpospolita kuruldu · _ne yerlesim ne taraf_
- `m-012983` · 1692-02-23 · - · ic — Glencoe Katliamı · _ne yerlesim ne taraf_
- `m-011121` · 1545-07-19 · - · ic — Mary Rose gemisi Portsmouth açıklarında battı · _ne yerlesim ne taraf_
- `m-008243` · 1335-11-30 · - · ic — Ebû Said'in ölümü — İlhanlı Devleti'nin fiilen dağılması · _ne yerlesim ne taraf_
- `m-025843` · 1672-10-18 · - · - — Bucaş Antlaşması — Podolya Osmanlı'ya geçti · _ne yerlesim ne taraf_
- `m-014706` · 1813-10-24 · - · dis — Gülistan Antlaşması — Kafkasya'nın büyük kısmı kaybedildi · _ne yerlesim ne taraf_
- `m-010483` · 1509-05-14 · - · dis — Agnadello bozgunu — Terraferma'nın bir günde kaybı · _ne yerlesim ne taraf_
- `m-026055` · 1715-09-07 · - · - — Osmanlı, Mora'yı geri aldı · _ne yerlesim ne taraf_
- `m-012174` · 1618-12-11 · - · dis — Deulino Mütarekesi — Smolensk ve Çernigov kazanıldı · _ne yerlesim ne taraf_

### yansımış-zayıf (yalnız taraf kolu, yer teyidi yok) (5 ic + 5 dış/kapsamsız)

- `m-013192` · 1711-07-21 · osmanli · ic — Prut Antlaşması — Azak ve Taygan'ın geri alınması · _taraf-kolu:kaynak-kirilma(yer-teyidi-yok)_
- `m-017498` · 1919-09-12 · italya · ic — D'Annunzio'nun Fiume'yi işgali · _taraf-kolu:kaynak-kirilma(yer-teyidi-yok)_
- `m-008523` · 1355-12-20 · sirbistan-nemanjic · ic — Duşan'ın ani ölümü, imparatorluğun parçalanması başladı · _taraf-kolu:kaynak-kirilma(yer-teyidi-yok)_
- `m-016128` · 1877-07-19 · osmanli · ic — Şıpka Geçidi'nin tahliyesi — Balkan hattının yarılması · _taraf-kolu:kaynak-kirilma(yer-teyidi-yok)_
- `m-011620` · 1577-01-01 · adal · ic — Devlet dağıldı, Harar emirliği ardıl kaldı · _taraf-kolu:kaynak-kirilma(yer-teyidi-yok)_
- `m-032573` · 1458-01-01 · mora-despotlugu · dis — Muhli kalesi susuzluk yüzünden Osmanlı'ya teslim oldu · _taraf-kolu:kaynak-kirilma(yer-teyidi-yok)_
- `m-018049` · 1939-04-06 · italya,arnavutluk-bagimsiz · dis — İtalya Arnavutluk'u işgal etti; Kral Zogu ülkeden kaçtı · _taraf-kolu:kaynak-kirilma(yer-teyidi-yok)_
- `m-012969` · 1691-05-30 · qing-hanedani · dis — Halha Moğolları Dolonnor'da Qing'e tâbi oldu · _taraf-kolu:kaynak-kirilma(yer-teyidi-yok)_
- `m-038958` · 1802-03-25 · ingiltere,fransa-cumhuriyet · dis — Amiens Barışı — Britanya Trinidad ve Seylan'ı aldı · _taraf-kolu:kaynak-kirilma(yer-teyidi-yok)_
- `m-018164` · 1941-04-08 · italyan-dogu-afrikasi,ingiltere · dis — Massava limanı İngilizlere teslim oldu · _taraf-kolu:kaynak-kirilma(yer-teyidi-yok)_

## Tarayıcı örneklemi (yerel `python3 -m http.server`, MapLibre, gün gün)

Yöntem: her örnekte yerleşimin koordinatı ortalanır (zoom 6,5), `tarihAyarla(t-31)` ve `tarihAyarla(t+31)` günlerinde noktanın ±3 px çevresinde `queryRenderedFeatures` ile dolgu katmanları (`osmanli-dolgu`, `vassal-dolgu`, `himaye-dolgu`, `devlet-dolgu`, `isgal-dolgu`…) ve özellikleri imzalanır; imza değiştiyse "haritada değişti". Yıl-hassasiyetli sınıfta pencere `t-1 → t+364`. Sınıf başına 20-24 madde (14 ic + 10 dış; kimlikler betik çıktısında tekil).

| sınıf | örnek | haritada değişti | beklenen | yorum |
|---|---|---|---|---|
| yansımış | 24 | 23 | hepsi | 23/24 doğrulandı; sapma: m-014694 (Hicaz 1813-05-02, ic) — değişmedi |
| koşu bekliyor | 24 | 22 | hiçbiri/bir kısmı | 22/24'ünde harita ZATEN değişiyor ⇒ "koşu bekliyor" sınıfı betiğin üretilmiş-harita vekilinin (devlet `dnm` sınırı ±1 gün) kaçırdığı örnekleri de içerir; gerçek "koşu bekliyor" oranı sınıf sayısından düşüktür. Değişmeyen 2: m-013929 (New Amsterdam 1776), m-039421 (Borkum 1464) |
| haritada karşılığı yok | 20 | 8 | 0 | 12/20 doğrulandı (değişmedi); 8'inde pencerede başka bir nedenle imza değişti (örn. yerin adı başka bir yerleşimle çakışıyor: Londra, Lima, Kopenhag, Auckland) ⇒ sınıf "kesin kayıp" değil "yer adıyla kırılma bulunamadı"dır |
| taraf uyuşmuyor | 24 | 14 | belirsiz | kırılma vardı ama taraf/yön uymuyordu; 14'ünde harita değişiyor (yanlış taraf ya da başka kırılma) — elle bakılmalı |
| yıl-hassasiyetli belirsiz | 24 | 14 | belirsiz | yıl içinde harita değişiyor ama hangi gün olduğu madde tarafından söylenmiyor |

Ham imzalar oturum kayıtlarında; kimlik listesi örnek: yansımış m-010937, m-012032, m-016916…; yok m-009650, m-015089, m-010452, m-012723, m-038936, m-012218, m-015557 (değişmedi ✓).

## Yöntem, kaynaklar ve SINIRLAR (hüküm cümlesi değil, ölçüm tarifidir)

- **Evren:** 34.081 satır → toprak işaretli tekil 8.549 madde (etiketli ∪ ana-tür toprak-değişimi; yalnız etiketli 3.851, yalnız tür-toprak 4.698+; kesişim 2.823 — `kimlik` yoksa dosya+tarih+başlık anahtarı).
- **Kaynak kırılmaları:** `data/yerlesimler*.js` (`girdi.yukle`) `d:`(Osmanlı), `v:`(tâbi), `s:`(yabancı), `isg:` dönemlerinin sınır günlerinde sahip(gün-1) ≠ sahip(gün) olan olaylar: 5.363 yerleşimde. Öncelik isg > d/v > s.
- **Üretilmiş harita (12-18 Aralık koşusu, `data/donemler.js` + `devletler_harita.js`, 18 Aralık 10:48):** Osmanlı doğrudan = `DONEMLER[].e/c` kümülatifi (yerleşim bazında); tâbi = `DONEMLER` dönem sınırı ±1 gün (yerleşim bazında DEĞİL); yabancı = `DEVLET_HARITA[].dnm` sınırı ±1 gün (devlet bazında; yerleşim bazında geometri-içi-nokta sınaması YAPILMADI, 484 MB). Bu yüzden "yansımış" yabancı ve tâbi maddelerde "ilgili devletin haritası o gün değişti" demektir, "o yerleşim o gün el değiştirdi" değil; tarayıcı örneği bu zayıflığı yoklar (23/24).
- **Madde → yer:** `yer_id`, `odak_yer`, `yer` alanlarındaki adlar yerleşim adına (norm, parantezsiz kök) eşlenir; başlık/gövde metni TARANMADI (sahte eşleşme riski, bkz. denetle.py 2s dersi). Yer çözülemezse taraf kolu: `taraflar/devletler/devlet` kimliğine bağlı ±30 gün kırılma — "yansımış-zayıf" (yer teyidi yok).
- **Pencere:** ±30 gün (Değişmez 2 ile aynı); yıl-hassasiyetli (`gun` alanı yalnız yıl) madde için yıl boyunca, ayrı sınıf.
- **Taraf/yön:** kırılmanın eski/yeni sahibi maddenin tarafları içinde mi; Osmanlı tek-taraflı ve yönü belli maddede (kazanç → yeni sahip Osmanlı, kayıp → eski sahip Osmanlı). Çok taraflı/yönü belirsiz maddede yön sorulmadı; kazanan/kaybeden **metinden okunmadı** (ölçülemedi ≠ uyuyor).
- **Bilinmeyenler (ölçülmedi):** (1) metin geçen ama `yer` alanında olmayan yerler; (2) "yok" sınıfında yerleşimin hiç yazılmamış olması ile kırılmanın yazılmamış olması ayrılmadı; (3) Değişmez 2'nin bilinen borçları (198 açık yabancı kırılma, 379 yıl-temsili, 232 kırılmasız madde) ile örtüşme ayrıca çıkarılmadı; (4) `main`de olup koşuya girmemiş (origin/havva-kosu1219-veri-1218, motor-kod-1218) veri ayrı ölçülmedi — "koşu bekliyor" yalnızca kaynak↔üretilmiş fark vekilidir ve yukarıdaki örnekleme göre sınıfın çoğu aslında haritada görünüyor.
- Betikler `denetim/toprak-sinama-1219-betik/` altındadır (`dok.js` madde dökümü → `olc.py` ölçüm → `rapor.py` çıktı; yol sabitleri oturum scratchpad'ine göre, çalıştırmadan önce ayarlanır). Tarayıcı örnekleminin ham imzaları repoya girmedi.
