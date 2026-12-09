# MEMLÜKLER VE EYYÛBÎLER — SALT-OKUMA ENVANTERİ (9 Aralık 2026)

**Ölçüm tabanı:** `origin/main` @ `afe4329aa` (dal `memluk-envanter-1209`; `git fetch` yapıldı, `polonya-envanter-1209` biçim örneği olarak okundu). Hiçbir data dosyası değişmedi; denetle/paketle/koşu/push_kapisi yok. Ölçüm betikleri scratchpad'de (`m.js`, `m2.js`, `m3.js`, `m4.js`; node + vm). `data/*.js` 283 dosya `vm`de yüklenemedi (çeviri dosyaları, DOM ister); kronoloji/künye/yerleşim/kişi/ek okuma/savaş dosyaları yüklendi. Gerçek Değişmez ölçümü `denetle`dedir → burada yalnız **yaklaşık**; denetle sonucu **ölçülemedi**.

Yöntem sınırı: "A" = `devlet/devlet2/devletler/taraflar` alanı ya da künye-gömülü `kronoloji:` ile bu kimliklerden birini taşıyan, `kimlik` (yoksa `t|b`) ile tekilleştirilmiş madde. **Dikkat:** `data/kronoloji_memluk.js` (155 madde) hiçbir maddede `devlet:` taşımaz (alan `d:` = açıklama metnidir) → A sayımına girmez, ayrıca sayıldı (§2).

## 1. Künyeler (`data/devletler.js`, ölçüldü; BOYALAR = `arac/renkler.py` metin taraması)

| id | f | t | harita | gömülü kron. | `s:` kaydı | BOYALAR |
|---|---|---|---|---|---|---|
| memluk | 1250-01-01 | 1517-04-13 | memluk | 9 | 175 | var |
| eyyubi | 1171-09-13 | 1250-04-30 | – (`boya_gerekli:true`) | 15 | 43 | var |
| eyyubi-halep | 1186-01-01 | 1260-09-03 | – | 14 | 4 | var |
| eyyubi-meyyafarikin | 1185-01-01 | 1260-01-01 | – | 9 | 0 | var |
| eyyubi-hama | 1178-01-01 | 1342-01-01 | – | 6 | 2 | var |
| eyyubi-yemen | 1174-01-01 | 1229-01-01 | – | 12 | 6 | var |
| eyyubi-kerek | 1229-01-01 | 1249-04-16 | – | 2 | 0 | var |
| eyyubi-hisnikeyfa | 1232-01-01 | 1462-01-01 | – | 8 | 2 | var |
| abbasi (Bağdat, 749-1258) | 0749-11-28 | 1258-02-10 | – | 15 | 86 | var |
| dulkadir | 1337-01-01 | 1522-01-01 | dulkadir | 5 | 25 | var |
| ramazanoglu | 1352-01-01 | 1608-01-01 | ramazanoglu | 11 | 2 | var |

Komşu/benzer ad (kapsam dışı): `delhi-memluk` (1206-1290), `bagdat-memlukleri` (1704-1831). **Hayalet kimlik: 0** (11/11 BOYALAR'da; `s:`te künyesiz memluk/eyyubi/abbasi kimliği 0). **Künye aşımı** (`s:` f<künye f ya da t>künye t, yıl-gün karşılaştırması, 11 kimlik): **19 kayıt**, ilk 15'te 13'ü `memluk`: Hicaz/Kızıldeniz yerleşimleri (Mekke, Medine, Cidde, Yenbu, Tebük, Tâif, Türabe, el-Ulâ, Medâin-i Sâlih, el-Vech, Hurma) `t:1517-07-06` > künye t `1517-04-13`; Zebîd `f:1516-06-20`; İskenderiye `t:1517-05-19`; ayrıca Dimyat (eyyubi `f:1171-09-04` < künye f) ve Kûfe (abbasi). Sınıflandırma (CLAUDE.md: aynı polity sürüyorsa künye genişler) **yapılmadı**; M2'de ölçülecek.
Tespitler: ① `memluk` f/t gün hassasiyeti zayıf: f `1250-01-01`, oysa kuruluş maddesi `1250-05-02` ve **ÇELİŞKİ-1113 AÇIK** (TDV «Eyyûbîler» Turanşah ölümü 30 Nisan 1250; TDV «Memlükler» Aybek ile 3 Temmuz 1250; atlas 2 Mayıs 1250 türev) → hakemli karar bekliyor, yeniden araştırılmaz önce defter okunur. ② Eyyûbî kolları: **Dımaşk/Humus (Mansûr)**, **Mısır dışı Dımaşk kolu** için ayrı künye bulunamadı (devletler.js'te `eyyubi*` yalnız bu 8 id; ölçüm: `^eyyub` grep). ③ **Abbâsî Hilâfeti'nin Kahire devamı (1261-1517)** künyede yok: `abbasi` t `1258-02-10`; Kahire halifeliği yalnız `kronoloji_memluk.js` maddesi `1261-06-09` ile anılıyor, kişi kartı yok (Müstansır, Mütevekkil III). ④ `eyyubi-meyyafarikin`/`kerek` `s:` kaydı 0 (harita karşılığı yok; bölgelerin sahibi ölçülmedi). ⑤ `eyyubi*` künyelerde `harita:` alanı boş (boya `id`ye düşüyor; hata değil, `boya_gerekli:true` yalnız ana künyede).

## 2. Kronoloji (kronoloji*/olaylar*/künye-gömülü; dosya: `data/`, taban `origin/main`)

| ölçüm | sayı |
|---|---|
| A (11 kimlik, Abbâsî dahil, tekil) | **460** (Abbâsî-etiketli 230, çoğu 750-1000 → Memlük/Eyyûbî ile ilgisiz) |
| Çekirdek A (memluk + 7 eyyubi* + dulkadir + ramazanoglu) | **220**; 1171-1517 aralığında 216 (günlü 104, kaynaksız 11) |
| Kimlik başına (çekirdek) | eyyubi 64 · memluk **32** · dulkadir 40 · eyyubi-halep 26 · eyyubi-yemen 18 · hisnikeyfa 12 · ramazanoglu 11 · hama 10 · meyyafarikin 9 · kerek 6 |
| `kronoloji_memluk.js` (devlet: etiketsiz, 1261-06-09 → 1517-04-13) | **155** (günlü 75; 80'i `YYYY-01-01`; kaynaksız 0; kimlik çakışması çekirdekle ölçülmedi) |
| `kronoloji_cok_memluk.js` (devlet: etiketli, Yemen/Zebîd) | **2** (1516-06-20, 1517-01-01) |
| `kronoloji_misir.js` (Osmanlı Mısır'ı 1517-1922; kapsam dışı) | 120 |

Başlıca dosya (çekirdek A): paket_31.js/paket_09/paket_12 (üretilmiş, tekilleştirildi), `kronoloji_cok_ms1_1000_ortadogu` 159, `kronoloji_cok_once1281_ortadogu` 42, `kronoloji_sinir_once1281_geriye` 40, `kronoloji_anadolu` 34 (Dulkadir/Ramazan), `kronoloji_cok_dogu_500_1281` 17, künye-gömülü (memluk 9, eyyubi 15, ...).
25 yıllık yoğunluk (çekirdek 1171-1517, 216 madde): 1150:10 · 1175:**48** · 1200:18 · 1225:**37** · 1250:30 · 1275:7 · **1300:3 · 1325:7 · 1350:3** · 1375:9 · 1400:5 · 1425:5 · 1450:7 · 1475:5 · 1500:22. `memluk` id'siyle 25 yıl: 1250:15 · 1275:6 · **1300-1350:0** · 1375:1 · 1400:1 · 1425-1450:0 · 1475:1 · 1500:8.
Not: `kronoloji_memluk.js` 155 maddesi bu boşlukları kısmen kapatır (1300:14 · 1325:10 · 1350:10 · 1375:15 · 1400:24 · 1425:16 · 1450:6 · 1475:13 · 1500:26) ama `devlet:` etiketi olmadığından (Değişmez 2 evrenine, `kronoloji*` kuralına göre) devlet-bazlı sorgularda görünmez → **M1'in ilk işi: etiket borcu**. En yoğun yıllar (çekirdek): 1250:9, 1260:9, 1174:7, 1187:7, 1191:7, 1229:7.
Etiketsiz ama konulu (regex, gürültülü): `yer_yama_memluk.js` 3, `yer_yama_anadolu.js` 2, `yer_yama.js` 1 (kronoloji dosyası değil).
**Değişmez 2 yaklaşığı** (çekirdek 10 kimlikte `s:` f/t gün kırılmaları; 119 ayrı gün; ±30 g içinde çekirdek-etiketli A maddesi, `kronoloji_memluk.js` ve `_cok_memluk.js` dahil): **32 maddesiz kırılma günü** (yalnız A etiketliyse 42). Kümelenme (kayıt ağırlıklı): **1281 (313 kayıt, Hicaz/Kızıldeniz toplu `f:1281-01-01`)**, **1517 (65: Hicaz `t:1517-07-06`, İskenderiye/Zebîd uçları)**, 1402 (22: Timur-Şam), 1399 (17), 1465, 1418, 1467, 1268. Yaklaşık sayıdır; gerçek ölçüm → **ölçülemedi** (`denetle`).

## 3. Kişi kartları (`data/kisiler*.js`, `padisahlar.js`; ölçüldü, 481 kayıt)

| kişi | durum |
|---|---|
| Selâhaddîn-i Eyyûbî | **YOK** (yalnız `guy-de-lusignan` notunda anılır) |
| el-Melikü'l-Kâmil | **YOK** (`ismail-kamil-pasa` eşleşmesi yanlış) |
| es-Sâlih Eyyûb | YOK |
| Şecerüddürr | YOK |
| Turanşah | YOK |
| Aybek (Memlük) | **YOK** — `kutbuddin-aybek` Delhi Aybek'tir (`devlet:delhi-sultanligi`, ö.1210), yanlış kimlikle karıştırılmamalı |
| Kutuz | YOK |
| Baybars | VAR `baybars1` (devlet memluk, 1223-1277) |
| Kalavun | YOK |
| Nâsır Muhammed | YOK |
| Berkuk | VAR `zahir-berkuk` (ö.1399) |
| Barsbay | VAR (ad: Sultan Barsbay; id ölçülmedi) |
| Kayıtbay | VAR `kayitbay` (1423-1496, kaynak TDV) |
| Kansu Gavri | VAR `kansu-gavri` (ö.1516) |
| Tûmanbay | VAR `tomanbay` (ö.1517) |
| Mütevekkil III / Müstansır (Kahire halifeleri) | YOK |
Kart var: 6 (Baybars, Berkuk, Barsbay, Kayıtbay, Kansu Gavri, Tûmanbay); **kartsız: 10 / 16** (Selâhaddîn, Kâmil, Sâlih Eyyûb, Şecerüddürr, Turanşah, Aybek, Kutuz, Kalavun, Nâsır Muhammed, halifeler). Çekirdek `devlet:memluk|eyyubi` kartı toplam 6; Dulkadir/Ramazan kartları bu ölçümde taranmadı.

## 4. Yerler (`yerlesimler*`, `yer_yama*`, `sehirler`; 5709 ayrı ad; tam ad eşleşmesi)

VAR: Kahire, İskenderiye, Şam, Halep, Akkâ, Kudüs, Medine, Mekke, Trablus, Trablusşam, Malatya, Elbistan, Dimyat, Mansûre, Gazze, Hama, Humus, Antakya, Tarsus, Adana, Kayseri, Darende, Sûr, Beyrut, Sayda, Asvan, Kusayr, Süveyş, Yenbu, Cidde, Antep, Maraş, Birecik, Rumkale, Rodos, Ürdün.
VARYANT: Haleb→Halep (var), Behisni→"Behisni (Besni)", Tedmür→"Tedmür (Palmyra)"; "Sis", "Ayas": tam ad yok (Sisam/Ayasuluk benzer, **ilgisiz**; Sis/Ayas/Kozan Ermeni Kilikya yerleri ayrıca aranmadı → ölçülemedi).
**YOK (aranan adla):** Dımaşk (Şam var), Mercidâbık, Ridâniye, Ayn Câlût, Kerek (Eyyûbî kolu merkezi), Hısn el-Ekrâd, Fustât, Bilbeys/Belbeys, Ravza, Siyûn, Kal'at el-Cebel, Palmira (Tedmür var), Rahbe, Ayntab (Antep var), Dulkadir. Muharebe alanları yerleşim değil (Mercidâbık/Ridâniye/Ayn Câlût `savaslar*.js`te: Mercidâbık, Ridâniye, Osmanlı-Memlûk savaşları, Gazze Muharebesi, Tomanbay'ın Kahire baskını, Turnadağ var; `Ayn Câlût` savaş kaydı bulunamadı; Hıttîn/Mansûre-Fâriskûr ölçülmedi). Savaş kaydı Memlük/Eyyûbî ilişkili: 31 (Haçlı/Niğbolu/Varna dahil, gürültülü).

## 5. Ek okuma (`data/ekokuma_*.js`, 92 dosya, 1147 kart; ölçüldü)

Doğrudan Memlük/Eyyûbî kartı: **7** — `savas-mercidabik-1516`, `savas-ridaniye-1517`, `savas-osmanli-memluk-1485`, `savas-akka-1291`, `savas-dulkadir-memluk-1414-1418`, `antlasma4-memluk-1491`, `sebep-sonuc-bolge0073-misir-sudan-siyaseti`; dolaylı: `nasil-selim1`, `ihtilal-misir-seferi-ve-kavalali`, `statu-hicaz-mekke-serifligi`, `tartisma-1800-misir` (toplam regex eşleşmesi 49, çoğu gürültü). **Selâhaddîn/Hıttîn/Haçlı-Eyyûbî, Ayn Câlût–Moğol, Kölemen/Kahire halifeliği, Memlük-Timur (1400), Şecerüddürr, "Kimdir" kartı: YOK**. Okunmamış (kart yazılmayan) kaynak: yok (yazım yapılmadı).

## ÖNERİLEN İŞ PLANI (öncelik sırasıyla; yazım ayrı oturumlarda)

- **M1 kronoloji (en büyük borç):** (a) `kronoloji_memluk.js` 155 maddeye `devlet:"memluk"` (+`devletler`) etiketi — mekanik, betikle, kaynak/metin değişmez; (b) 1250 kuruluş çelişkisi ÇELİŞKİ-1113 hakemli kapanışı; (c) **Eyyûbî**: 1171-1250 günlü madde sayısı (Hıttîn 1187-07-04, Kudüs 1187-10-02, Hıttîn–Üçüncü Haçlı, Mansûre 1250-02, Fârisküre) kontrolü; Humus/Dımaşk kolları; (d) Burcî dönemi 1382-1517 Berkuk-Barsbay-Çakmak-Kayıtbay-Kansu; Memlük-Osmanlı 1485-91 günleri; `01-01`'li 80 madde teyit kampanyası. Kaynak: TDV (Memlükler, Eyyûbîler, Selâhaddîn-i Eyyûbî, Kayıtbay, Kansu Gavri), EI², Encyclopaedia Iranica, Holt (*The Age of the Crusades*), Irwin (*The Middle East in the Middle Ages*), Ayalon (*Gunpowder and Firearms in the Mamluk Kingdom*), Muslu (*The Ottomans and the Mamluks*, 2014).
- **M2 harita-yerleşim:** 19 künye aşımını sınıflandır (Hicaz t 1517-07-06 / künye t 1517-04-13 → Osmanlı ilhakından sonra Şerif Berekât teslimi; künye mi genişler, dönem mi kısalır); `memluk` f `1250-01-01`; eksik Eyyûbî kolları (Dımaşk) künyesi; Kerek, Ayn Câlût, Fustât, Hısn el-Ekrâd, Mercidâbık, Ridâniye alanı için yer/zincir; abi-merkez merdiveni (CLAUDE.md) Hicaz için.
- **M3 kişi:** 10 kartsız: Selâhaddîn, Kâmil, Sâlih Eyyûb, Şecerüddürr, Turanşah, Aybek (Memlük), Kutuz, Kalavun, Nâsır Muhammed, Müstansır/Mütevekkil III (Kahire halifeleri); Barsbay id/kaynak ölçümü. Not: Delhi `kutbuddin-aybek` ile karıştırma.
- **M4 yer-olay:** Ayn Câlût 1260-09-03, Mansûre 1250, Hıttîn, Trablus 1289, Akkâ 1291 (Venedik V9b4'te var; yalnız çapraz bağ), Timur Şam 1400-1401, Memlük-Osmanlı 1485-91 muharebeleri (Adana-Ağaçayırı 1488, Hacı Çelebi), Dulkadir/Ramazan komşu; savaş kayıtları ↔ madde bağı.
- **M5 ek okuma:** 7 kart var; eksik: Selâhaddîn "kimdir", Hıttîn, Ayn Câlût neden belirleyici, Memlük kölemen sistemi, Kahire Abbâsî halifeliği ve Selim'in halifelik tartışması (Muslu ve ötesi), Kansu/Tûmanbay "kimdir". Kart açılış kaynağı yalnız açılıp okunan sayfadan.
- Sıra: M1(a) → M3 → M1(b-d) ∥ M2 → M4 → M5. M1(a) betik, M2 koşu bağımlı (yayın ancak koşu sonrası). Borç defteri: `BORC-DEFTERI.md`'ye yazılmadı (yalnız bu belge).
