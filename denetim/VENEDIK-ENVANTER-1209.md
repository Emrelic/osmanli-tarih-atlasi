# VENEDİK KAMPANYASI — SALT-OKUMA ENVANTERİ (9 Aralık 2026)

Ölçüm ağacı: bu worktree, dal `venedik-envanter-1209` = `origin/main` (fetch sonrası). Hiçbir `data/` dosyası değişmedi; tek çıktı bu dosya. Ağır komut, arka plan süreci, denetle/paketle yok; yalnız tek seferlik `node` (vm ile dosya yükleme) ve `git show/grep`. Ölçüm betikleri scratchpad'dedir, repoya girmedi.

Yöntem sınırları:
- **A (etiketli)** = `devlet/devlet2/devletler/taraflar` alanı kapsam kimliklerinden birini taşıyan ya da kapsam künyesine gömülü madde. **B (metin)** = etiketsiz ama `b/d/yer_id` alanında Venedik/Serenissima/San Marco/Dandolo/Morosini/Mocenigo/Kandiye/Cambrai/Lepanto/Bragadin/Venier geçen madde; B GÜRÜLTÜLÜDÜR (ör. antik "San Marco"/Papalık metinleri; min yıl -5949) — "var görünüyor"dur, tek tek okunmadı.
- Kapsam kimlikleri: çekirdek `venedik, euboea-negroponte, girit-venedik, kibris-venedik`; ilgili `venedik-1848, lombardiya-venedik, septinsular, birlesik-iyon-adalari, padova-carrara, verona-scaliger, della-scala, aquileia-patrikligi`. `dubrovnik`, `mora-despotlugu`, `ahaya-prinkepsligi` bilinçle DIŞARIDA (Dubrovnik ayrı kampanya; Bizans/Latin Mora).
- 445 `data/{kronoloji,olaylar,savaslar,kisiler,ekokuma,devletler,padisahlar,sehirler}*.js` yüklendi (yedek dosyalar hariç); tekilleştirme `kimlik` ya da `t|b`. Ham 32.568 madde (177 KRONOLOJI* dosyası + OLAYLAR* + `devletler.js` künye gömülüleri).
- Yerleşim ölçümü `arac/girdi_listesi.py` `GIRDI_DOSYALARI` (5.607 yerleşim kaydı) üstünden; bölge ataması enlem-boylam kutusuyla (kaba, ad listesi örnektir).
- "gün hassasiyetli" = `t` tam tarih ve `-01-01` değil; `yalnız yıl` = geri kalan (içinde gerçek 1 Ocak olayı olabilir, ayrımı yapılamadı).

---

## 1. Künye kayıtları (`data/devletler.js`, 2.315 kayıt; kapsamda 13)

BOYALAR (`arac/renkler.py` metin taraması): 12 kapsam kimliğinin 12'si de tanımlı. Künye `kaynak:` alanı: `venedik` künyesinde yalnız "venedik" yazıyor (slug; kaynak cümlesi değil); öteki kapsam künyelerinde uzun kaynak cümlesi dolu. "Kaynaklı" = gömülü maddede `kaynak:` var; künyede "bulunamadı" yok.

| id | ad | f | t | harita | gömülü kron. | kaynaklı | gün hass. |
|---|---|---|---|---|---|---|---|
| venedik | Venedik Cumhuriyeti | 0697-01-01 | 1797-05-12 | venedik | 10 | 1 | 8 |
| euboea-negroponte | Negroponte (Eğriboz) — Venedik Krallığı | 1204-01-01 | 1470-07-12 | venedik | 4 | 4 | 1 |
| girit-venedik | Girit (Candia) Krallığı — Venedik | 1204-08-12 | 1669-09-27 | (yok; id kendi) | 11 | 11 | 4 |
| kibris-venedik | Kıbrıs — Venedik İdaresi | 1489-02-26 | 1571-08-01 | (yok) | 4 | 4 | 4 |
| venedik-1848 | San Marco Cumhuriyeti 1848 | 1848-03-22 | 1849-08-22 | (yok) | 5 | 5 | 5 |
| lombardiya-venedik | Lombardiya-Venedik Krallığı (Habsburg) | 1815-06-09 | 1866-10-12 | (yok) | 5 | 5 | 5 |
| septinsular | Yedi Ada Cumhuriyeti | 1800-03-21 | 1807-07-07 | (yok) | 7 | 7 | 5 |
| birlesik-iyon-adalari | Birleşik Iyon Adaları | 1815-11-05 | 1864-06-02 | (yok) | 4 | 4 | 3 |
| padova-carrara | Padova (Carrara) | 1318-01-01 | 1405-11-22 | (yok) | 7 | 7 | 3 |
| verona-scaliger | Verona (Della Scala) | 1262-01-01 | 1387-10-19 | (yok) | 8 | 8 | 4 |
| della-scala | Della Scala Senyörlüğü | 1277-01-01 | 1387-10-18 | (yok) | 4 | 4 | 3 |
| aquileia-patrikligi | Aquileia Patrikhanesi | 1077-04-03 | 1420-01-01 | (yok) | 8 | 8 | 4 |

Bulgular: ① `venedik` künyesinin 10 gömülü maddesinden yalnız 1'i `kaynak:` taşıyor (9 kaynaksız; künyenin kaynak alanı da slug). ② Künye `t` 1797-05-12 iken 33 `s:` kaydı `t:1797-10-17` (Campo Formio) taşıyor: Korfu, Parga, Kefalonya, Zakynthos, Krk, Cres, Lošinj… — künye aşımı; kural: önce sınıflandır (Venedik devleti 12 Mayıs'ta öldü; 12 Mayıs–17 Ekim arası Fransız/geçici idare ⇒ dönem KISALT ya da ardıl künye). Karar bekler. ③ Çözülmemiş künye çelişkisi (dalın envanteri): Girit kaybı kronoloji_venedik'te 1669-09-06, künyede 1669-09-27 (künye `ic_not` beyanlı). ④ Venedik 1797 sonrası ardıl `Yedi Ada` (1800) arası boşluk: 1797-1800 Fransız/Rus-Osmanlı dönemi kendi künyesi yok (ölçülmedi, yalnız not).

## 2. Kronoloji

Toplam A **141**, B **443** (gürültülü), A+B **584**. Kaynak tipi: KRONOLOJI* 303 · künye gömülü 108 · OLAYLAR* 173.

| küme | n | gün hass. | yalnız yıl/01-01 | kaynaklı | "bulunamadı" | kaynak boş |
|---|---|---|---|---|---|---|
| A (etiketli) | 141 | 74 | 67 | 132 | 0 | 9 |
| B (metin) | 443 | 306 | 137 | 394 | 43 | 6 |
| A+B | 584 | 380 | 204 | 526 | 43 | 15 |
| `kronoloji_venedik.js` (KRONOLOJI_VENEDIK) | 87 | 73 | 14 | 53 | 34 | — (56 maddede "DOĞRULANMADI" damgası) |
| `kronoloji_cok_venedik.js` | 10 | 2 | 8 | 10 | 0 | 0 |

Devlet başına A (künye+dosya birleşik): venedik 70 · girit-venedik 11 · euboea-negroponte 14 · kibris-venedik 4 · Terraferma öncesi (della-scala 16, padova-carrara 9, verona-scaliger 8, aquileia 8) · septinsular 7 · iyon 4 · venedik-1848 5 · lombardiya-venedik 5. `kronoloji_venedik.js` (1281-1797, 87 madde; tür: savaş 27, toprak-kazanç 12, antlaşma 10, toprak-kayıp 10, kriz 9, reform 6) ve `kronoloji_cok_venedik.js` (10) ikisi de `index.html`de (satır 1379/1511) canlı; dosya başlığı "HENÜZ CANLI DEĞİL" diyor — başlık eski.

Onyıl dağılımı, A+B (1281-1797; atlas penceresi 1281'de başlar): 
1280:6 1290:10 1300:4 1310:5 1320:7 1330:12 1340:9 1350:17 1360:4 1370:8 1380:18 1390:13 1400:21 1410:7 1420:7 1430:6 1440:6 1450:5 1460:16 1470:21 1480:11 1490:13 1500:15 1510:4 1520:5 1530:10 1540:4 **1550:0** 1560:2 1570:18 1580:5 1590:3 1600:3 1610:5 **1620:0** 1630:3 1640:14 1650:5 1660:7 **1670:0** 1680:26 1690:14 1700:1 1710:22 1720:1 **1730:0** 1740:1 1750:1 **1760:0 1770:0** 1780:2 1790:13.
Yalnız A (etiketli) boş onyıllar 1281-1797: 1370, 1420, 1430, 1490, 1500, 1520, 1540, 1550, 1560, 1580, 1600, 1610, 1620, 1650, 1670, 1700, 1720-1780 (etiket eksikliği; metin maddeleri bu boşlukların bir kısmını örter). Pencere öncesi 1000-1280 boş onyıllar (A+B): 1010, 1020, 1040, 1050, 1060, 1090, 1110, 1150, 1180.

Olay kontrol listesi (A+B + SAVASLAR*/ANTLASMALAR*/SEFERLER'de başlık+yıl regex'i; 0 = o yılda eşleşme yok, "var" tek tek okunmadı):
- **YOK (madde 0):** 1346 Zadar'ın Macar kuşatması/kaybı · 1387-88 Argos-Nauplia alımı (Kıbrıs/Argos s: kaydı var, madde yok) · 1503 antlaşması (kart `antlasma4-venedik-1503` var, madde yok) · 1566 Naksos Dukalığı'nın sonu · 1618 Bedmar komplosu.
- **Yalnız kronolojide var, SAVASLAR/ANTLASMALAR'da yok:** 1204 Girit satışı, 1297 Serrata, 1298 Korçula, 1379 Chioggia, 1381 Torino, 1404-05 Verona/Padova dedizione, 1470 Eğriboz, 1478-79 İşkodra (madde var mı ölçülmedi), 1500 Modon-Koron, 1509 Agnadello/1508 Cambrai, 1540 antlaşma, 1571 Magosa (Bragadin), 1573 antlaşma, 1669 Kandiye teslim/antlaşma, 1684-87 Mora (Morosini; Koron-Navarin-Atina), 1715 Mora seferi, 1797 Lido/Campo Formio.
- Gün çelişkileri/teyit işleri: 1204-08-12 iki anlatım; 1499-1503 savaşının sonu 1502-12-14 ve 1503-01-01 iki maddede; 1192-06-21 Dandolo seçimi DBI'de teyitsiz (KISILER'de "1 Haziran 1192"); 1688-04-08 Atina (tanık mektubu 4 Nisan); 1715-06-26/1715-09-07 Mora iki aday (künyede beyanlı).

## 3. Savaş / antlaşma / sefer tabloları (`data/savaslar*.js`)

Venedik anan kayıt: **29** (SAVASLAR 21 + 8 Bizans/Roma ekleri; ANTLASMALAR 3; SERİ 1). Tek seri: "Osmanlı-Venedik savaşları" `aralik:1463–1718` ("yedi büyük savaş"). Mevcutlar: 1203 İstanbul kuşatması, 1204-04-09 zapt, 1397 Argos, 1416 Gelibolu (2 kayıt: mükerrer), 1430 Selanik, 1479 İstanbul antlaşması, 1499 Sapienza, 1537 Korfu, 1538 Preveze (2 kayıt: mükerrer), 1570 Lefkoşa, 1571 İnebahtı (2 kayıt: mükerrer), 1648 Kandiye, 1656 Çanakkale bozgunu, 1657 Çanakkale zaferi, 1688 Eğriboz, 1692 Granbosa, 1699 Karlofça, 1716 Korfu, 1718 Pasarofça.
Eksik (tablo satırı): savaşlar — 1463-79 savaşı için seri başlangıcı muharebesi yok (Argos 1463, Eğriboz 1470, İşkodra 1474/78-79 kuşatmaları), 1499-1503 İnebahtı/Modon-Koron kuşatmaları (1499-1500), 1503 antlaşması, 1508-10 Cambrai (Agnadello 1509-05-14), 1537-40 antlaşması (20 Kasım 1540), Magosa kuşatması (1570-09 → 1571-08-01), 1573-03-07 antlaşması, Girit 1645 (Hanya) SEFERLER'de var, Kandiye teslim antlaşması 1669-09-06/27 (ANTLASMALAR'da yok), Kutsal İttifak Mora seferi 1685-87 (Koron, Navarin, Atina 1687, Kalamata), 1715 Mora seferi (Korint, Anabolu 1715-07-20), 1714-18 savaşı (seri var, ayrı SEFER yok), Venedik–Ceneviz savaşları (Korçula 1298, Chioggia 1379-81), Zadar 1346, Cambrai Birliği, Campo Formio 1797-10-17 (ANTLASMALAR'da yok), 1797-05-12 Büyük Konsey'in kendini feshi. Tekrar eden 3 çift kayıt (Gelibolu, Preveze, İnebahtı) ayrı temizlik işidir.

## 4. Harita (yerleşim `s:` kayıtları, `d:"venedik"`)

**112 yerleşim, 149 `s:` kaydı** (dosya: yerlesimler.js 78 · ek 10 · avrupa 9 · halef_1946 4 · zincir64 4 · öteki 7); 8 kaydın `kaynak:`ı boş. Bölge (kaba kutu): Dalmaçya/İstriya 30 · Ege/Eğriboz 25 · Mora 15 · İyon 10 · Kıbrıs 10 · Terraferma 7 · Girit **5** · Arnavutluk-Karadağ kıyısı 4 · diğer 6.
Yerleşim listesinde YOK (ad taraması): Treviso, Vicenza, Rovigo, Crema, Chioggia, Pordenone, Palmanova (Terraferma yalnız Venedik/Verona/Padova/Brescia/Udine/Belluno/Feltre + Bergamo); Poreč, Rovinj, Budva, Ulcinj, Spinalonga, Gramvousa, Karystos, Kerigo(Kythira var), Zante(Zaklise var). Yerleşim var ama Venedik `s:` kaydı YOK: Eğriboz (euboea-negroponte kullanıyor olabilir), Monemvasia, Paros, Santorini, Trieste, Koper, Cividale.
**Kırılma ölçümü** (149 kaydın f/t uçları; 1797-10-17 sonrası ve 0697 öncesi hariç): **297 kırılma, 113 tekil gün**; ±30 gün içinde Venedik-bağlamlı (A+B) madde olmayan **28** (16 tekil gün): Dalmaçya/İstriya 22 (1409-01-01 ×7, 1420-01-01 ×6, 1396, 1388, 1401, 1412-10-30, 1443, 1389 …), Mora 4 (1686-06-01 …), Terraferma 1, İyon 1. Bölge başına: Girit 10/0, Kıbrıs 20/0, Ege 52/0, Mora 42/4, Dalmaçya 108/22, İyon 26/1. NOT: bu ölçü A+B kümesine (gürültülü, yalnız Venedik bağlamlı) bakar; gerçek Değişmez 2 `kronoloji_sinir*` evrenindedir — `denetle` koşturulmadı, ölçülmedi.
Hayalet id taraması (Venedik yerleşimlerindeki öteki `s:d` kimlikleri `devletler.js`te yok): `avusturya` 67 (BOYALAR anahtarı olabilir, `id:` değil; `denetle` kuralı ölçülmedi), `suleyman-celebi` 3, `musa-celebi` 2, `atinadukaligi` 1, `ceneviz` 1. (`atina-dukaligi` ve `habsburg` gerçek id.)

## 5. Kişi (`data/kisiler*.js`)

`kisiler*.js`te Venedik'le doğrudan ilgili yalnız **3**: `enrico-dandolo`, `francesco-morosini`, `caterina-cornaro` (serbest metinle Venedik anan 42 kayıt çoğu Osmanlı/Avrupalı muhatap; Köprülü Mehmed, Kemal Reis, Burak Reis, Barbaros, Turgut Reis, Don Juan, Andrea Doria…). Ad taramasında YOK: Marco Polo, Sebastiano Venier, Marcantonio Bragadin, Mocenigo (Pietro/Alvise/Lazzaro), Contarini, Loredan, Foscari, Gritti, Vendramin, Barbarigo (Agostino), Paolo Sarpi, Carmagnola, Angelo Emo, Ludovico Manin, Aldus Manutius, Vivaldi/Goldoni/Casanova, Galileo (Padova). `padisahlar.js`te doge dizisi yok (doge listesi ~120 kişi).
Dal `origin/ekokuma-venedik-1125` (bkz. 6): `kisi_venedik.js` 2 kayıt (Dandolo; ikinci kayıt ölçülmedi-ad) + `hukumdar_venedik.js` 1 kayıt (Andrea Gritti 1523-1538), ana dala girmemiş.

## 6. Ek okuma

Ana dalda `data/ekokuma_venedik.js` **2 kart** (İstendil/Tinos 1715; Mora 1715 "denizde güçlü karada zayıf" tartışması). Venedik/Girit/Kıbrıs/Mora/Dalmaçya/Cambrai anan kartlar (başlık+kısa+id regex; yaklaşık) **63 / 1.139** (tüm ekokuma* dosyalarında). Tür dağılımı (63): tartışma 20 · sebep-sonuç 18 · savaş-hikâyesi 11 · antlaşma 6 · kimdir 3 · karşı-anlatı 2 · dış-yankılar 2 · magazin 1. Tüm sitede 20 tür var: tartışma 304 · sebep-sonuç 236 · antlaşma 157 · savaş-hikâyesi 139 · teknik-bilimsel 69 · **magazin 63** · kimdir 62 · karşı-anlatı 36 · mimari 22 · … yani "ilginç olay/magazin" türü ŞEMADA VAR (`magazin`, + `sok-haberler` 4, `menkibeler` 2); yeni tür gerekmez, Venedik'te yalnız 1 magazin kartı var (Girit seferi/Şümbül Ağa gemisi).
**`origin/ekokuma-venedik-1125` (son commit 8041cccb1, 2026-11-26; `git cherry` 21 commit ana dalda YOK; merge-base a7074ae1e; ana daldan çok geride, ham `git diff --stat` 6.345 dosya — taban eski)**: `data/ekokuma_dev_venedik_01..05.js` = 7+20+20+16+12 = **75 kart** (dalın commit iletilerine göre çoğu "teyitli"; teyit durumu dosyalarda ölçülmedi, yalnız `teyitsiz` grep'i 02'de 1 satır verdi) + `kisi_venedik.js` 2 + `hukumdar_venedik.js` 1 + `denetim/EKOKUMA-VENEDIK-KONU.md` (80 konuluk liste). Hiçbiri `index.html`/`app.js` yüklemesine bağlı değil ("henüz siteye bağlanmadı"); ana dalda birleşmemiş. Birleştirme işi: dal güncel `main` üstüne rebase + ad alanı/kaynak (TDV bağımlılığı onarımı yapıldı) denetimi + `app.js` `_EKOKUMA_DOSYA_ADLARI` satırları — bu oturumda yapılmadı.

## 7. Çeviri (`data/ceviri_{en,de}_olay_*.js`, 5.196 anahtar/dil)

Anahtar kalıbı `<GLOBAL>:<t>:<n>`; çeviri yalnız `OLAYLAR*` maddelerinde (ve 1 KRONOLOJI küresi: `KRONOLOJI_COK_ARABISTAN2`). Venedik A+B: **OLAYLAR* 173 madde → en 173, de 173 (%100)**; KRONOLOJI* 303 + künye 108 = 411 madde → **0 çeviri**. Genel: 173/584 = %29,6. `KRONOLOJI_VENEDIK` (87) ve `KRONOLOJI_COK_VENEDIK` (10) tamamen çevirisiz; `ceviri_*_devlet.js`te `venedik` ve `venedik-1848` devlet adı var. Çeviri tasarımı gereği çevrilmesi ayrı tur (`arac/ceviri.py`); bu envanter yapmadı.

---

## BÜYÜK 5 BOŞLUK (Emre sırası: ① kronoloji ② harita ③ kişi ④ ek okuma)
1. **1700-1797 sakin yüzyıl:** 8 onyılda 29 madde (1700:1 · 1720:1 · 1730:0 · 1740:1 · 1750:1 · 1760:0 · 1770:0 · 1780:2); Venedik'in çöküş yolu (silahlı tarafsızlık, Querini 1755, Emo 1784, Manin 1789, Lido, 1797) yalnız 6 maddelik iskelet.
2. **1550-1640 "barış yüzyılı":** 1550:0, 1560:2, 1580-1620:~16, 1620:0 — Girit sonrası düşüş öncesi: Interdetto 1606 (Sarpi), Uskok savaşı 1615-17, Bedmar 1618, Mantova 1628-31 + 1630 vebası, Palmanova 1593.
3. **1670-1683:** 1670:0 — Girit kaybı sonrası Dalmaçya "Linea Nani" sınırı, 1684 Kutsal İttifak öncesi.
4. **Dalmaçya yerleşim kırılmaları:** 108 kırılma, 22 maddesiz (1409 Zadar-Dalmaçya satışı/1420 Split-Trogir-Šibenik geçişi, 1396-1401 yıl-bazlı kırılmalar); Terraferma 7 yerleşim (Treviso/Vicenza/Rovigo/Crema yok).
5. **Kaynak/çeviri/kişi:** `kronoloji_venedik.js` 34 "bulunamadı" + 56 "DOĞRULANMADI"; KRONOLOJI* tarafı sıfır çeviri; KISILER'de 3 Venedik kişisi; ek okuma ana dalda 2 kart (dalda 75 hazır, bağlanmamış).

## ÖNERİ PARÇALAR (tahmini madde/kayıt sayıları ölçümsüz tahmindir)

**Kronoloji (`data/kronoloji_venedik_<parça>.js`, KRONOLOJI_VENEDIK_<PARÇA> ad alanı; her madde gün-kaynaklı, kaynak sırası TDV→İSAM/TTK→hakemli→Treccani/DBI; yalnız-yıl ise 01-01 + beyan):**
- V1 `venedik_kuruluş_1204`: 697-1280 (Anafesto, Rialto 810/811, Aziz Markos 828, Orseolo, 1082 ferman, 1171, 1177, Dandolo 1192, Partitio 1204, 1261 Nymphaion, Latin sonrası); ~35 madde.
- V2 `venedik_ceneviz_terraferma`: 1281-1454 (Serrata 1297 teyit, Korçula, Zadar 1346, Chioggia 1379-81, Torino, 1388 Argos-Nauplia, Padova-Verona 1404-05, Dalmaçya 1409, Lodi 1454, Foscari, Carmagnola); ~30 madde.
- V3 `venedik_osmanli_1463_1503`: 1463-79 + 1499-1503 savaşları (Argos, Eğriboz 1470, İşkodra 1474/79, İnebahtı-Modon-Koron 1499-1500, 1503); ~20 madde.
- V4 `venedik_cambrai_1508_1573`: Cambrai/Agnadello, 1537-40 savaşı + 1540 antlaşması, Sakız/Naksos 1566, Kıbrıs 1570-73 (Magosa/Bragadin/Venier/Lepanto/1573); ~25 madde.
- V5 `venedik_barisyuzyili_1550_1644`: Interdetto 1606, Uskok, Bedmar, Mantova/veba 1630, ticaret/Arsenale; ~20 madde.
- V6 `venedik_girit_1645_1669_dalmacya`: Hanya 1645, Kandiye 1648-69, Çanakkale 1654-57, Linea Nani 1671-; ~25 madde.
- V7 `venedik_mora_1684_1718`: Kutsal İttifak, Morosini, Atina 1687, Karlofça 1699, 1715-16 Mora/Korfu, Pasarofça; ~25 madde.
- V8 `venedik_son_yuzyil_1718_1797`: silahlı tarafsızlık, Querini, Emo, Manin, Lido, 12 Mayıs/17 Ekim 1797, Fransız geçici idare; ~25 madde.
- V9 `venedik_kaynak_onarim`: `kronoloji_venedik.js` 34 "bulunamadı" + 56 "DOĞRULANMADI" maddenin hakemli teyidi, `venedik` künyesinin 9 kaynaksız gömülü maddesi; yeni madde yok, ~90 madde onarımı; çelişki defteri satırı (1204-08-12; 1499-1503 sonu; 1669-09-06/27).
**Savaş/antlaşma (V10):** `data/savaslar_venedik.js` — eksik ~25 muharebe/antlaşma/sefer + 3 mükerrer temizliği + Venedik-Osmanlı serilerini (Kıbrıs, Girit, Mora) ayrı SERİ'ye bölme; ~28 kayıt.
**Harita uyumu (V11-V13):** V11 künye aşımı 33 `s:` (1797-05-12 → 1797-10-17) için sınıflandırma kararı + Dalmaçya 22 maddesiz kırılma + hayalet id (`avusturya`, `ceneviz`, `atinadukaligi`, çelebi) ölçümü; V12 Terraferma eksik noktaları (Treviso, Vicenza, Rovigo, Crema, Chioggia, Pordenone, Palmanova) ve Girit/Dalmaçya sıklaştırma (mükerrer 3 km taraması şart); V13 8 kaynaksız `s:` kaydının kaynaklanması. Motor tuzu dosyalarına dokunulmaz; sonuç tam koşuda görünür.
**Kişi (V14, V15):** V14 `data/kisi_venedik_<n>.js` — Marco Polo, Venier, Bragadin, Mocenigo×3, Contarini, Loredan, Gritti, Foscari, Barbarigo, Sarpi, Emo, Manin, Vendramin, Carmagnola, Manutius… ~20 kart + dal `ekokuma-venedik-1125`'in 2 kişisi; V15 `hukumdar_venedik` doge dizisi (~20 seçme doge; tam liste 120) — tek elden `padisahlar`/`kisiler` şemasına bağlama.
**Ek okuma (V16, V17):** V16 `origin/ekokuma-venedik-1125` dalındaki 75 kartı güncel `main`e taşıma (rebase, ad alanı denetimi, `_EKOKUMA_DOSYA_ADLARI`); V17 yeni kart açığı: ana dalda yalnız 2 `ekokuma_venedik` + 63 dağınık; Venedik'e özgü kimdir/mimari-yer/magazin (Arsenale, San Marco, Rialto, kadın doge-ressam Cornaro Piscopia, Carnevale, Murano camı) ~25 kart. Mimari-yer ve "ilginç olay" için şemada `mimari` (22) ve `magazin` (63) türleri mevcut; şema değişikliği gerekmez.
**Çeviri (V18):** `KRONOLOJI_VENEDIK*` 97 + künye 10 maddenin en/de çevirisi (`arac/ceviri.py` turu); Venedik OLAYLAR* 173 zaten çevrili.

Sıra önerisi: V9 → V11 → V1-V8 (V3, V4, V6, V7 öncelik) → V10 → V16 → V14-V15 → V17 → V18.
