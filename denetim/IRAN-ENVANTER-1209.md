# İRAN ENVANTERİ — atlasta ne var, ne eksik (9 Aralık 2026)

Ölçüm: HAFİF, SALT OKUMA; `origin/main` 55d3e97ce, betik regex taraması (denetle/paketle/koşu yok, web yok). Sayılar **kaba ölçümdür**
(regex; `d:`-eski biçim, çok satırlı maddeler tam çözülmedi); "tahmin" etiketliler sezgiseldir. Kapsam kümesi = `devletler.js`te
`bolge:"iran"` olan 65 künye + elle eklenen 10 (samani, gazneli, harizmsah, timurlu, selevkos, kusan-sasani, memuni-harezm,
afrigoglu-harezm, hivite-afrigid, gurlu) = **75 künye**. Kıyas dosyası: `FRANSA-ENVANTER-1209.md`.

## ① Devlet tablosu (f'ye göre sıralı)
Sütunlar: yerleşim = `d:"id"` taşıyan `s:` dilimi / farklı yerleşim (kalın 0 = haritada hiç görünmüyor) · s: aralığı = en erken dilim başı → en geç dilim sonu ·
boşluk = künye ömründe HİÇBİR yerleşim dilimiyle örtülmeyen yıl toplamı (yalnız o id; başka id/ardıl yerleşimi örtebilir; "-" = ölçülemez) · künye kr. = `devletler.js` bloğundaki gömülü kronoloji maddesi.
Hepsi `BOYALAR`da var (BOYALAR'da eksik: **0**). Yerleşim dilimi **0** olan künye: **15**. `harita:` yönlendirmesi yalnız safevi/afsar/kacar/kacar-esterabad/akkoyunlu/celayirli/karakoyunlu/ilhanli/zend'de (hedef = kendisi, yani yönlendirme yok).

| id | ad | f – t (künye) | yerleşim dilim/yer | s: aralığı | boşluk (yıl) | künye kr. |
|---|---|---|---|---|---|---|
| yahya-donemleri | Tepe Yahya Dönemleri VII–I (Kirman) | -5499-01-01 – -0199-01-01 | 1/1 | -5499-01-0→-0199-01-0 | 0.0 | 2 |
| hissar-kultur | Hissar I–III (Damghan, İran platosu) | -3921-01-01 – -2169-01-01 | 1/1 | -3921-01-0→-2169-01-0 | 0.0 | 2 |
| awan | Awan Krallığı (Elam, Erken Elam) | -2499-01-01 – -2099-01-01 | **0** | - | - | 3 |
| elam-simaski | Elam — Şimaşki Hanedanı | -2099-01-01 – -1899-01-01 | 1/1 | -2023-01-0→-1899-01-0 | 76.0 | 2 |
| elam-sukkalmah | Elam — Sukkalmah (Eparti) Hanedanı | -1899-01-01 – -1499-01-01 | 1/1 | -1899-01-0→-1499-01-0 | 0.0 | 2 |
| elam-orta | Orta Elam Krallığı (Kidinuid, Igehalkid, Sut | -1499-01-01 – -1099-01-01 | 1/1 | -1499-01-0→-1099-01-0 | 0.0 | 5 |
| elam-yeni | Yeni Elam Krallığı | -1099-01-01 – -0538-01-01 | 1/1 | -1099-01-0→-0538-01-0 | 0.0 | 10 |
| parsua | Parsua (Parsumaş) Krallığı | -0833-01-01 – -0743-01-01 | **0** | - | - | 2 |
| manna | Manna (Mannea) Krallığı | -0828-01-01 – -0599-01-01 | **0** | - | - | 4 |
| medya | Medya (Med) Krallığı | -0677-01-01 – -0549-01-01 | 1/1 | -0677-01-0→-0549-01-0 | 0.0 | 7 |
| teispid-pers | Teispid Pers Krallığı | -0674-01-01 – -0549-01-01 | **0** | - | - | 2 |
| ahamenis | Ahameniş (Pers) İmparatorluğu | -0549-01-01 – -0329-01-01 | 19/19 | -0549-01-0→-0328-01-0 | 0.0 | 8 |
| iskender-imparatorlugu | Büyük İskender İmparatorluğu | -0335-01-01 – -0309-01-01 | 27/27 | -0333-01-0→-0309-01-0 | 2.0 | 8 |
| selevkos | Selevkos İmparatorluğu | -0311-01-01 – -0062-01-01 | 17/15 | -0311-01-0→-0063-01-0 | 1.0 | 5 |
| part | Part (Arsakid) İmparatorluğu | -0249-01-01 – 0224-04-28 | 6/6 | -0147-01-0→0224-04-28 | 102.0 | 6 |
| elymais | Elymais Krallığı | -0146-01-01 – 0224-01-01 | **0** | - | - | 4 |
| sasani | Sâsânî İmparatorluğu | 0224-04-28 – 0651-01-01 | 20/19 | 0224-04-28→0651-01-01 | 0.0 | 15 |
| kusan-sasani | Kuşano-Sasani Krallığı (Kuşanşahlar) | 0230-01-01 – 0360-01-01 | **0** | - | - | 5 |
| afrigoglu-harezm | Afrigoğulları (Hârizmşahlar, Kât) | 0305-01-01 – 0995-01-01 | 1/1 | 0921-01-01→0995-01-01 | 616.0 | 2 |
| hivite-afrigid | Hârezm Afrigîleri | 0305-01-01 – 0995-02-05 | **0** | - | - | 5 |
| bavendi | Bâvendîler | 0665-01-01 – 1349-04-17 | 4/3 | 1074-01-01→1281-01-01 | 505.0 | 5 |
| badusbani | Bâdüsbânîler (Rûyân üstândârları) | 0665-01-01 – 1598-01-01 | **0** | - | - | 13 |
| samani | Sâmânîler | 0819-01-01 – 1005-01-01 | 18/15 | 0819-01-01→1003-01-01 | 2.0 | 15 |
| tahiri-horasan | Tâhirîler (Horasan) | 0821-05-06 – 0873-01-01 | 1/1 | 0821-05-06→0873-08-01 | 0.0 | 8 |
| dulefi | Dülefîler (Delefîler / Dulafidler) | 0825-01-01 – 0897-01-01 | **0** | - | - | 6 |
| saffari | Saffârîler | 0861-01-01 – 1003-01-01 | 3/3 | 0861-03-17→0911-01-01 | 92.2 | 14 |
| taberistan-zeydi | Taberistan Zeydileri (Aleviler) — I. donem | 0864-02-13 – 0900-01-07 | 1/1 | 0888-05-16→0890-04-25 | 34.0 | 4 |
| sacilar | Sâcîler (Ebü's-Sâcoğulları) | 0889-05-06 – 0929-09-09 | **0** | - | - | 2 |
| taberistan-zeydi-ii | Taberistan Zeydîleri (Hüseynî kolu) — II. dö | 0914-01-01 – 0928-11-10 | 1/1 | 0922-05-01→0928-02-25 | 9.0 | 2 |
| ziyari | Ziyârîler | 0928-01-01 – 1090-01-01 | 2/2 | 0931-01-01→1090-01-01 | 68.0 | 11 |
| buveyhi | Büveyhîler | 0932-01-01 – 1062-01-01 | 9/8 | 0935-01-01→1062-01-01 | 3.0 | 12 |
| musafiri | Müsâfirîler (Sellârîler, Kengerîler) | 0942-01-01 – 1062-01-01 | 2/2 | 0955-04-25→1029-09-13 | 74.6 | 10 |
| hasanveyhiler | Hasanveyhîler (Berzikânî Kürt emirliği) | 0959-01-01 – 1015-01-01 | 1/1 | 1000-01-01→1015-01-01 | 41.0 | 2 |
| gazneli | Gazneliler (Gazneli Devleti) | 0963-01-01 – 1186-01-01 | 20/17 | 0963-01-12→1186-01-01 | 0.0 | 14 |
| revvadi | Revvâdîler | 0979-01-01 – 1071-01-01 | 3/1 | 0979-01-01→1062-01-01 | 14.0 | 11 |
| annazi | Annâzîler | 0991-01-01 – 1117-01-01 | 1/1 | 1038-10-03→1045-07-19 | 119.2 | 11 |
| memuni-harezm | Me'mûnîler (Gürgenç Hârezmşahları) | 0995-02-05 – 1017-05-30 | **0** | - | - | 2 |
| gurlu | Gurlular (Şensebânîler) | 1000-01-01 – 1215-01-01 | 14/14 | 1145-06-24→1215-01-01 | 145.5 | 4 |
| kakuyi | Kâkûyîler (Kâkeveyhîler) | 1007-01-01 – 1141-01-01 | 3/3 | 1023-01-01→1141-01-01 | 16.0 | 11 |
| buyuk-selcuklu | Büyük Selçuklu Devleti | 1038-01-01 – 1157-04-26 | 47/39 | 1038-05-09→1157-04-26 | 0.4 | 12 |
| kirman-selcuklu | Kirman Selçukluları | 1048-01-01 – 1187-01-01 | 1/1 | 1048-01-01→1187-01-01 | 0.0 | 9 |
| alamut-nizari | Nizârî İsmâilî Devleti (Alamut) | 1090-09-04 – 1256-11-19 | 2/2 | 1090-09-04→1256-11-19 | 0.0 | 8 |
| harizmsah | Hârizmşahlar (Anuştegin hânedanı) | 1097-01-01 – 1231-01-01 | 28/26 | 1187-03-13→1231-01-01 | 90.2 | 4 |
| ahmedili | Ahmedîlîler (Merâga Atabegleri) | 1116-01-01 – 1227-01-01 | 2/2 | 1120-01-01→1226-01-02 | 5.6 | 11 |
| irak-selcuklu | Irak Selçukluları | 1118-05-06 – 1194-01-01 | 16/16 | 1118-05-06→1194-01-01 | 0.0 | 11 |
| yezd-atabegligi | Yezd Atabegleri | 1141-01-01 – 1318-01-01 | 2/1 | 1141-01-01→1281-01-01 | 37.0 | 7 |
| salgurlu | Salgurlular (Fars Atabegleri) | 1148-01-01 – 1286-12-29 | 4/4 | 1148-05-22→1281-01-01 | 6.4 | 10 |
| ildenizli | İldenizliler (Azerbaycan Atabegleri) | 1148-01-01 – 1225-07-25 | 5/5 | 1148-01-01→1225-07-25 | 0.0 | 10 |
| lur-i-buzurg | Lür-i Büzürg Atabegliği (Hazaraspîler) | 1155-01-01 – 1424-01-01 | 8/8 | 1335-12-01→1393-01-01 | 211.9 | 6 |
| lur-i-kucek | Lür-i Küçek Atabegliği | 1184-01-01 – 1597-01-01 | 3/3 | 1353-01-01→1508-01-01 | 258.0 | 5 |
| kutlughanli | Kutluğhanlılar | 1222-01-01 – 1306-01-01 | 1/1 | 1222-01-01→1306-01-01 | 0.0 | 12 |
| sistan-mihribani | Mihribânîler (Sistan Melikleri) | 1236-07-19 – 1543-01-01 | **0** | - | - | 5 |
| kert | Kertler (Herat) | 1244-01-01 – 1389-01-01 | 3/3 | 1281-01-01→1383-01-01 | 43.0 | 9 |
| ilhanli | İlhanlı Devleti | 1256-01-01 – 1353-01-01 | 239/227 | 1256-01-01→1353-01-01 | 0.0 | 8 |
| hurmuz-sultanligi | Hürmüz Sultanlığı | 1281-01-01 – 1514-01-01 | 3/3 | 1281-01-01→1510-12-02 | 3.1 | 7 |
| muzafferi | Muzafferî Hanedanı | 1318-01-01 – 1393-01-01 | 30/30 | 1335-12-01→1393-01-01 | 17.9 | 7 |
| incu | İncû Hanedanı | 1325-01-01 – 1357-01-01 | 9/9 | 1335-12-01→1357-01-01 | 10.9 | 9 |
| cobaniler | Çobânîler (Çûbânîler) | 1335-11-30 – 1357-01-01 | **0** | - | - | 4 |
| serbedariler | Serbedârîler | 1337-09-09 – 1386-01-01 | 25/25 | 1337-09-09→1386-01-01 | 0.0 | 14 |
| akkoyunlu | Akkoyunlu Devleti | 1340-01-01 – 1514-01-01 | 167/160 | 1348-01-01→1508-01-01 | 36.0 | 11 |
| celayirli | Celâyirliler | 1340-01-01 – 1431-01-01 | 80/78 | 1340-01-01→1411-01-01 | 20.0 | 6 |
| karakoyunlu | Karakoyunlu Devleti | 1351-01-01 – 1469-12-19 | 155/148 | 1351-01-01→1469-04-01 | 0.7 | 6 |
| mazenderan-marasi | Mar'aşî Seyyidleri (Mâzenderan) | 1359-01-01 – 1596-01-01 | 9/5 | 1359-01-01→1596-01-01 | 114.5 | 6 |
| timurlu | Timurlu Devleti | 1370-04-09 – 1507-05-24 | 156/155 | 1370-04-09→1507-05-24 | 0.0 | 7 |
| gilan-kiya | Kârkiyâ Hânedanı (Gilân) | 1371-01-01 – 1592-01-01 | 3/3 | 1371-01-01→1592-01-01 | 0.0 | 14 |
| musasa | Müşa'şa'îler (Hüveyze, Arabistan/Huzistan) | 1442-01-16 – (t yok) | 1/1 | 1442-01-16→1508-05-02 | 0.0 | 12 |
| safevi | Safevî Devleti (İran) | 1501-07-01 – 1736-03-08 | 256/208 | 1501-07-01→1736-03-08 | 0.0 | 10 |
| galzay | Galzaylar (Hotakî Afgan Devleti) | 1709-04-21 – 1738-01-01 | 1/1 | 1709-04-21→1738-03-24 | 0.0 | 10 |
| afsar | Afşar Devleti (Nadir Şah) | 1736-03-08 – 1796-01-01 | 173/143 | 1736-03-08→1796-01-01 | 0.0 | 5 |
| kacar-esterabad | Kaçar Beyliği (Esterâbâd, Muhammed Hasan Han | 1747-06-20 – 1759-02-13 | 9/9 | 1747-06-20→1759-02-13 | 0.0 | 5 |
| zend | Zend Hanedanı (İran) | 1751-01-01 – 1794-01-01 | 99/99 | 1751-01-01→1794-01-01 | 0.0 | 4 |
| kacar | Kaçar Hanedanı (İran) | 1789-03-21 – 1925-10-31 | 119/119 | 1790-01-01→1925-10-31 | 0.8 | 6 |
| gilan-sovyet-cumhuriyeti | İran Sosyalist Sovyet Cumhuriyeti (Gîlân Cum | 1920-06-05 – 1921-11-01 | **0** | - | - | 6 |
| iran | İran (Pehlevi Hanedanı → İran İslam Cumhuriy | 1925-10-31 – (t yok) | 107/107 | 1925-10-31→2000-12-31 | 0.0 | 6 |
| azerbaycan-milli-hukumeti | Azerbaycan Millî Hükûmeti (Pişeverî — Muhtar | 1945-12-12 – 1946-12-12 | **0** | - | - | 4 |

Kapsam notu: Elam (4 + awan), Medya, Parsua, Manna, Teispid, hissar-kultur, yahya-donemleri (arkeolojik kültür) sayıldı ama hükümdar kartı/savaş beklenmez; `selevkos` künyesi `bolge:"suriye-filistin"` (İran kısmı yerleşimleri ayrışmaz — ölçülmedi). Halifelik dönemi (651–821) için İran'a özgü künye yok (Abbâsî/Emevî `devletler.js`te ayrı; İran'ın o dönemi Tahirî/Saffarî/Sâmânî ile başlar).

## ② Eksik / kuşkulu künyeler
- **Pehlevî ve İran İslam Cumhuriyeti tek künyede** (`iran`, f 1925-10-31, t yok = açık uç; 1925-10-31→2000-12-31 arası 107 dilim). `ic_not_t` "2026-08-07 künye ayrımı kararı" geçiyor; ayrım yapılmadı. Öneri: ayrı Pehlevî (1925-12-12–1979-02-11?) ve İİC künyesi ister misiniz diye **Emre kararı** (tahmin: kaynaklı günler TDV 'humeyni' + Iranica; bu turda okunmadı). `iran` künyesinin `ozet`inde "Kaçar … tahttan indirilmesi (31 Ocak 1924)" yazıyor, oysa `kacar` t=1925-10-31: **iç tutarsızlık şüphesi** (okunmadı, çelişki defterine aday).
- **Mükerrer şüphe:** `hivite-afrigid` (0305–0995-02-05) ve `afrigoglu-harezm` (0305–0995) aynı polity (Hârezm Afrigîleri/Kât), ikisi de f 0305; biri 0 dilim, öteki 1. Ayrıca `taberistan-zeydi` / `-ii`, `kacar-esterabad` / `kacar` ilişkisi kuşkusuz ayrı.
- **t eksik:** `musasa` (f 1442-01-16, t "BULUNAMADI" beyanlı), `iran` (beyanlı açık uç).
- **f=t / sıfır uzunluk:** ölçülen kümede YOK (`f>t` da yok). Ölçüm hassasiyeti: `ic_not_*` alanları temizlenip f/t okundu.
- Künye var, bazen **yerleşimsiz**: badusbani, sistan-mihribani, cobaniler, elymais, kusan-sasani, awan, manna, parsua, teispid-pers, dulefi, sacilar, gilan-sovyet-cumhuriyeti, azerbaycan-milli-hukumeti, memuni-harezm, hivite-afrigid (bkz. tablo).
- **Künyesi hiç olmayanlar (id araması):** Persis (Fars) krallığı/Frataraka (MÖ 3–MS 3. yy); Selevkos satraplığı ayrışması yok; Şeybânîler/Özbek İran'a akını (Horasan) ayrı değil; Gûrlu/Gazneli İran kısmı ayrı künye değil (orta-asya etiketli). Atropatene, Karakene, Kuşan, Kidarit, Eftalit, Abbâsî, Şirvanşah, Şeddâdî **var**.

## ③ Künye f/t ↔ s: dönemleri (aşım / boşluk)
**Aşım (s: dilimi künye ömrünün dışına taşıyor)** — ölçülen küme: yalnız küçük: ahameniş s: sonu −0328 → künye t −0329 (≈1 yıl; ic_not "ANTIK-ISKENDER-1113-B: Persepolis -0329-01-01 bitiş farkı beyanlı"), tahiri-horasan 0873-08-01 vs t 0873-01-01 (≈7 ay), galzay 1738-03-24 vs t 1738-01-01 (≈2,5 ay). Başka aşım yok (başlangıç aşımı 0).
**Boşluk (künye var, s: örtmüyor)** — "ana hat" (Osmanlı komşusu / büyük devlet) olanlar kalın:
- **part** −0249→0224, s: yalnız −0147→0224: ≈102 yıl boşluk (6 dilim). Künye f=−0249 (TDV MÖ 250 ↔ Iranica ~247; `ic_not` "üçüncü bağımsız kaynak gerekir", çelişki hâlâ açık).
- **saffari** 0861–1003, 3 dilim: ≈92 yıl; **harizmsah** künye 1097, s: 1187'den: ≈90 yıl (Anuştegin Hârizmşahları 1097–1187 Gürgenç'te; İran/Horasan kısmı sonradan).
- **ziyari** ≈68 yıl (2 dilim); **akkoyunlu** 167 dilim ama ≈36 yıl boşluk (en uzun kesintisiz boşluk ≈22 yıl, 1348→1508 aralığında); **celayirli** ≈20 yıl; **muzafferi** ≈18 yıl (30 dilim); incu ≈11.
- Bölgesel/küçük devletler: afrigoglu-harezm ≈616 · **badusbani 933 yıl künye, 0 dilim** · bavendi ≈505 (684 yıllık künye, 4 dilim) · sistan-mihribani 306 yıl, 0 dilim · lur-i-kucek ≈258 · lur-i-buzurg ≈212 · gurlu ≈146 · annazi ≈119 · mazenderan-marasi ≈115 · musafiri ≈75 · kert ≈43 · hasanveyhiler ≈41 · yezd ≈37.
- Zaman çizelgesinde Safevî–Afşar–Zend–Kaçar–Pehlevî zinciri **aralıksız** (boşluk 0–0,8 yıl); Büveyhî 3 yıl, Selçuklu 0,4 yıl.
- **En büyük 5 boşluk (yıl, yalnız o id):** ① badusbani 933 (0 dilim) ② afrigoglu-harezm 616 ③ bavendi 505 ④ sistan-mihribani 306 (0 dilim) ⑤ lur-i-kucek 258. Ana hatta en büyüğü **part ≈102**, saffari ≈92, harizmsah ≈90.

## ④ Yüzyıl başına kronoloji yoğunluğu
Yöntem: İran'a özgü kaynak dosyalar + İran künyelerinin gömülü maddeleri, `kimlik` ile tekilleştirilmiş: **1588 madde**; yüzyıl kabası `⌊yıl/100⌋+1` (yıl 1900 → XX; kaba). İkinci (tahmin) ölçüm: bütün `olaylar*`/`kronoloji*` dosyalarında İran sözcüğü geçen satır = 1480 (tek satırlı maddeler; çok satırlısı eksik).

| yüzyıl | dedike (1588) | sözcük (tahmin) |
|---|---|---|
| MÖ 25–MÖ 8 (Elam, Manna…) | ≈25 toplam | ≈4 |
| MÖ 7 · 6 · 5 · 4 | 11 · 9 · **2** · 11 | 1 · 24 · 19 · 27 |
| MÖ 3 · 2 · 1 | **1** · 7 · 3 | 10 · 17 · 14 |
| MS 1 · 2 · 3 · 4 · 5 · 6 · 7 · 8 | 1 · **0** · 10 · 5 · **1** · **2** · 9 · 4 | 15 · 16 · 24 · 11 · 13 · 3 · 9 · 24 |
| IX · X · XI · XII | 44 · 94 · 239 · 187 | 38 · 128 · 251 · 185 |
| XIII · XIV · XV · XVI | 228 · 239 · 181 · 95 | 233 · 71 · 89 · 99 |
| XVII · XVIII · XIX · XX | **56 · 62 · 27 · 36** | 32 · 78 · 23 · 22 |

**İnce dilimler (tavsiye):** Ahameniş MÖ 5. yy (2 madde; Ahameniş hanedan olay çizgisi: Marathon/Salamis, I. Kserkses, Artakserkses) · Part MÖ 3. yy (1) ve MS 2. yy (0; Roma–Part savaşları: Trajan, Septimius Severus) · Sasanî MS 5.–6. yy (1–2; Hüsrev I, Mazdek, Hepthalit, Bizans savaşları) · 8. yy (4; Abbâsî Horasan, Ebû Müslim) · XVII–XX. yüzyıl (Safevî sonrası/Kaçar/Pehlevî/İİC) 27–62; özellikle **XIX (27)**: Kaçar–Rus savaşları, Anayasa Devrimi, tütün isyanı, XX (36): 1953 darbesi, 1979 devrimi, İran–Irak savaşı eksik olabilir (tahmin; madde başlıkları okunmadı).
Künye başına en ince: elam (2–10), kert/gilan-kiya (≈14 ama yerleşim 3), zend (4, Kerim Han dönemi için kısa), harizmsah (4), gurlu (4), cobaniler (4), selevkos (5).

## ⑤ Hükümdar kartları (`data/kisiler.js`, `padisahlar.js` Osmanlı'dır)
**VAR (17):** Timur · Uzun Hasan · Cihan Şah · Kara Yusuf · Kara Yülük Osman Bey · Elvend Bey · Şah İsmail · Tahmasb · I. Abbas · II. Abbas · Süleyman (Safî II) · Sultan Hüseyin · Nadir Şah · Ağa Muhammed Han · Feth Ali Şah · Muhammed Şah Kaçar · Nâsırüddin Şah (+ komşu: Cengiz Han, Kubilay).
**YOK (ölçülen ad araması; ad eşleşmesi regex, yazım varyantı kaçmış olabilir):** Medya (Kyaksares, Astyages) · Ahameniş (Kyros II, Dareios I, Kserkses, III. Dareios) · Selevkos (I. Selevkos, III. Antiokhos) · Part (Arsakes, I. Mithridates, Orodes, Vologases) · Sasanî (Ardeşir I, I. Şapur, II. Şapur, I. Hüsrev, Yezdicerd III) · Tahirî/Saffârî (Ya'kûb b. Leys)/Sâmânî (İsmâil)/Büveyhî (Adudüddevle)/Ziyârî (Kâbus)/Gazneli (Mahmud, Mesud)/Büyük Selçuklu (Tuğrul, Alp Arslan, Melikşah, Sencer)/Harezmşah (Muhammed Tekiş) hükümdarları · İlhanlı (Hülâgû, Gâzân, Ebû Saîd) · Muzafferî (Mübârizüddin) · Celâyirli (Şeyh Üveys) · Timurlu (Şahruh, Uluğ Bey, Hüseyin Baykara) · Hotakî (Mirveys, Mahmud, Eşref) · Zend (Kerim Han) · Pehlevî (Rıza Şah, Muhammed Rıza Şah) · İİC (Humeyni, Hamenei, Musaddık). **Kart oranı: 17 / ≈60 temel hükümdar (tahmin) ≈ %28; antik ve 1281 öncesi 0, 1281 sonrası İlhanlı–Timurlu hattında eksikler.** Kart şeması: `tur:"yabanci-hukumdar"`, `devlet:` künye id'si, `f`/`t` yalnız yıl (VERİ-YAPISI "Kişi" bölümü).

## ⑥ Savaş / ek okuma / görsel varlığı
- **Savaş** (`savaslar*.js`, `savas_kunye_*.js` `taraf:[…]`): safevi **13**, afsar 2, timurlu 2, akkoyunlu 1, galzay 1; ilhanlı · kacar · zend · iran · antik tamamı **0**; `seri:"safevi"` 7 kayıt (Çaldıran…Kasr-ı Şirin). Eksik: Plataia/Gaugamela (MÖ), Carrhae (MÖ 53), Nusaybin/Edessa (260), Kadisiyye/Nihavend (636/642) vb. çerçevede; Kaçar–Rus 1804-13 ve 1826-28 savaşları; 1980–88 İran–Irak.
- **Ek okuma** (`ekokuma*.js`): `id:"…"` anahtarlı kayıt **0**; İran sözcüğü geçen ≈766 (ekokuma_antlasma4 109, savas3 83, dunya 67, bakis 45, rusiran 44, korfez 40…) → hepsi Osmanlı perspektifli; İran-merkezli ek okuma (Pers, Sasanî, İlhanlı, Timurlu) **yok**.
- **Görsel** (`gorsel_madde.js`, pilot, yükleyicisi kurulmamış): İran sözcüğü 2; devlet-anahtarlı 0.
- **Kaynaklı halka** (`kaynakli_halka_*`): safevi 21, karakoyunlu 3; diğer 0.

## ⑦ ÖNERİLEN PARÇALAR (en çok 3 paralel Sonnet; yalnız yeni `data/<tur>_iran_<parca>.js`; `yerlesimler*.js`, `devletler.js`, `index.html` DEĞİŞMEZ; künye önerisi `denetim/IRAN-KUNYE-ONERI-<parca>.md`)
**Parça A — Antik (Medya–Ahameniş–Selevkos–Part–Sasanî, MÖ 7–MS 7):** `olaylar_iran_antik.js` (dedike kronoloji: MÖ 5. yy, MÖ 3. yy, MS 2., 5., 6. yy) + `kisiler_iran_antik.js` (≈25 hükümdar kartı: Kyaksares…Yezdicerd III) + `savaslar_iran_antik.js` (≈10 savaş: Gaugamela, Carrhae, Nusaybin, Kadisiyye, Nihavend…) + `ekokuma_iran_antik.js` (Ahameniş, Sasanî okuması). Kaynak: Iranica (Schmitt, Schippmann), Briant *From Cyrus to Alexander* (2002), Livius; TDV İRAN/SÂSÂNÎLER. **Antik konvansiyon (Ahameniş): CLAUDE.md'de YOK;** öneri: Shaw değil **Briant (2002) + Iranica `ACHAEMENID DYNASTY`**; Kyros'un Babil'i fethi 539-10-12 (Babil Vakayinamesi/Cylinder; gün), Sasanî 224 vs 226 (Hormozdgan/taç) ve Part başlangıcı 247 (Iranica) / 250 (TDV) çelişkisi `ic_not`ta beyan edilecek; bir devlet kaydının tüm uçları tek konvansiyonda. Bu karar Emre'nin: **BORÇ:** Ahameniş konvansiyon kararı bekliyor.
**Parça B — İslâm İran'ı (IX–XIV. yy: Tâhirî→İlhanlı→Timurlu, Muzafferî, Celâyirli, Serbedâr):** `olaylar_iran_islam.js` (XI. yy 239 madde zaten yoğun; asıl eksik IX yy, XII–XIII yy Büyük Selçuklu/Harezmşah ince dilimleri ve 8. yy Horasan) + `kisiler_iran_islam.js` (≈30 kart: Ya'kûb b. Leys…Şahruh, Uluğ Bey, Hüseyin Baykara) + `savaslar_iran_islam.js` (Dandanakan, Malazgirt İran yüzü, Katvan, Ayn Calut, Ağ Saray…) + `ekokuma_iran_ilhanli_timurlu.js`.
**Parça C — Erken modern ve modern (XVI–XXI. yy: Safevî sonrası, Hotakî, Afşar, Zend, Kaçar, Pehlevî, İİC):** `olaylar_iran_modern.js` (XIX 27 + XX 36 madde ince; Kaçar–Rus savaşları, Meşrutiyet 1906, 1921 darbe, 1953, 1979, 1980–88) + `kisiler_iran_modern.js` (Mirveys, Kerim Han, Rıza Şah, M. Rıza Şah, Musaddık, Humeyni, Hamenei…) + `savaslar_iran_modern.js` (Gülistan/Türkmençay, İran–Irak, Kaçar–Osmanlı 1821–23) + `ekokuma_iran_modern.js` (Pehlevî/İİC; Safevî sonrası). Not: Pehlevî/İİC künye ayrımı kararı Emre'de (②).
**Parça-dışı (yeni dosya DEĞİL; kapı kararı gerekir):** künye boşlukları (badusbani, bavendi, sistan-mihribani, lur-i-*, part, saffari, harizmsah) için dilim doldurma `yerlesimler*.js`/`kaynakli_halka_iran_*.js` işi — ayrı ve yerleşim dokunur. Öneri dosyası: `denetim/IRAN-KUNYE-ONERI-*.md` (Part f çelişkisi, Hivite/Afrigoğlu mükerrer, `iran` ozet 1924 tutarsızlığı, boşluk listesi).

## Borç / bulunamayan
- **Ölçülmedi:** selevkos'un İran kısmı yerleşimleri; tahmin etiketli ≈60 hükümdar toplamı; savaş taraf `id`sinde yazım varyantı; kronoloji madde başlıkları (yoğunluk yalnız sayı; içerik kalitesi/çift teyit okunmadı); ekokuma/gorsel içeriği.
- **Borç defteri adayı:** Ahameniş konvansiyon kararı (Emre); Pehlevî/İİC künye ayrımı; Part f çelişkisi (TDV 250 ↔ Iranica 247, üçüncü kaynak). Web araştırması bu turda yapılmadı (eczane mesaisi).
