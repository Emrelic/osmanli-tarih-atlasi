# HABEŞİSTAN / ETİYOPYA VE KIZILDENİZ — SALT-OKUMA ENVANTERİ (9 Aralık 2026)

**Ölçüm tabanı:** `origin/main` @ `afe4329aa` (dal `habesistan-envanter-1209`; biçim `memluk-envanter-1209`). Hiçbir data dosyası değişmedi; denetle/paketle/koşu/push_kapisi yok. Ölçüm: scratchpad `h1.js` (node+vm; 283 `data/*.js` çeviri dosyası yüklenemedi, künye/kronoloji/yerleşim/kişi yüklendi). Değişmez ölçümü `denetle`dedir → burada yalnız **yaklaşık**; gerçek sonuç **ölçülemedi**.
"A" = `devlet/devlet2/d/devletler/taraflar` ya da künye-gömülü `kronoloji:` ile aşağıdaki 19 kimlikten birini taşıyan, `kimlik` (yoksa `t|b`) ile tekilleştirilmiş madde.

## 1. Künyeler (`data/devletler.js`; gömülü kron. = künye içi `kronoloji:`; `s:` = `yerlesimler*.js` kayıt sayısı)

| id | f | t | harita | göm. kr. | `s:` |
|---|---|---|---|---|---|
| aksum | 0100-01-01 | **YOK (t yok)** | – | 4 | 1 |
| zagve | 1137-01-01 | 1270-01-01 | – | 5 | 1 |
| habesistan | 1270-01-01 | 1974-09-12 (pencere ucu, `ic_not_t`) | habesistan | 14 | 170 |
| adal | 1415-01-01 | 1887-01-06 | adal | 4 | 37 |
| zeyla-emirlik | 1050-01-01 | 1285-01-01 | – | 2 | 2 |
| ifat-sultanligi (Walasma) | 1285-01-01 | 1415-01-01 | – | 2 | 2 |
| evfat (aynı polity, ikinci künye) | 1285-01-01 | 1415-01-01 | – | 4 | 0 |
| italyan-dogu-afrikasi | 1936-06-01 | 1941-11-30 | italya | 4 | 95 |
| etiyopya-derg / -gecis-hukumeti / -federal | 1974-09-12 / 1991-05-29 / 1995-08-22 | 1991-05-29 / 1995-08-22 / (yok) | habesistan | 9 / 5 / 10 | 81 / 66 / 66 |
| eritre (+ ingiliz-askeri, federasyon, italyan-eritre) | 1890 → 1991-05-24 | – | – | 10/6/6/4 | 15/15/15/0 |
| funj (Sennâr) | 1504-01-01 | 1821-06-14 | funj | 6 | 46 |
| kaffa-kralligi · cimma-sultanligi · sidamo-kralliklari | 1390 · 1830 · 1281 | 1897 · 1933 · 1897 | var | 4·4·3 | 0·1·0 |

Ölçüm yeri: `devletler.js` 2315 künye. **19 künye** ilgili (Eritre ardılları, Funj, güney krallıkları dahil; çekirdek Habeş-Adal 8 + ardıl 3).
- **Hayalet kimlik: 0** (`s:`te künyesiz habes/etiyop/aksum/adal/zagve/zeyla/ifat/evfat kimliği yok). BOYALAR tanımlılığı `arac/renkler.py` taraması **ölçülmedi** (yalnız `s:`-künye eşi ölçüldü).
- **Künye aşımı** (`s:` f<künye f ya da t>künye t): 17 kayıt, hepsi `funj` (Kordofan/Bâra/Er-Rahad… `t:1821-08-19` > künye t `1821-06-14`; Habeş-Adal çekirdeğinde 0).
- **EKSİK:** *Osmanlı Habeş Eyaleti* (≈1557/1560-1865…) için **künye yok**; yalnız Dahlak künye metninde ve `yerlesimler.js` Sevâkin/Massawa tanıklığında anılır. `evfat` ↔ `ifat-sultanligi` **çift künye** (aynı f/t) — birleştirme/ardıl kararı gerekir. `aksum` t yok (~940 sonrası Zagve ardılı; açık uç). `adal` t `1887-01-06` Harar ilhakı (Menelik) uyumlu; `habesistan` f `1270-01-01` (Yekuno Amlak, gün yok) ve `zagve` t aynı yıl: yalnız yıl.
- Süleymanî hanedanı ayrı künye değil (`habesistan` içi); Gondar dönemi ve Zemene Mesafint (1769-1855) aynı künyede (gömülü madde var, ayrı dönem yok).

## 2. Kronoloji (`kronoloji*`/`olaylar*`/künye-gömülü; taban `origin/main`)

| ölçüm | sayı |
|---|---|
| A (19 kimlik, tekil) | **282** (günlü 136; `-01-01` 146; **kaynaksız 27**) |
| Kimlik başına | habesistan 114 · adal 36 · italyan-dogu-afrikasi 17 · evfat 16 · aksum 15 · etiyopya-derg 12 · funj 11 · eritre 11 · etiyopya-federal 11 · eritre-ingiliz/federasyon 8+8 · ifat 7 · etiyopya-gecis 7 · zagve 6 · kaffa 5 · cimma 5 · italyan-eritre 4 · zeyla 4 · sidamo 3 |
| Başlıca dosya | `kronoloji_dogu_afrika.js` 113 (`devlet:` etiketli, 1233 satır) · paket_12 113 / paket_31 36 / paket_09 24 (üretilmiş, tekil sayım) · `kronoloji_cok_1923_1945` 22 · `kronoloji_sinir_halef_1923_2000` 11 |
| `devlet:` etiketsiz ama konulu (regex, gürültülü) | `yer_yama_dogafr.js` 12 · `yer_yama.js` 6 · `yer_yama_memluk.js` 2 (kronoloji dosyası değil) |

50 yıllık yoğunluk (A): 100:1 · 300:2 · 450:1 · 500:7 · 550:2 · 600:2 · 1050:2 · 1100:1 · 1150:1 · **1200:1** · 1250:11 · 1300:8 · 1350:8 · 1400:10 · **1450:1** · 1500:25 · 1550:35 · 1600:10 · 1650:6 · **1700:1** · 1750:2 · 1800:7 · 1850:41 · 1900:43 · 1950:41.
Boşluklar: 600-1050 (Aksum çöküşü→Zagve: 0), 1100-1250 (Lalibela/Zagve: 2), 1450-1500 (Zara Yakub: 1), 1650-1800 (Gondar altın çağı, Zemene Mesafint: 3 madde/150 yıl).
Kilit olaylar var: Şimbra Kure 1529-03-09 · Wayna Daga 1543-02-21 (Ahmed Gran'ın ölümü, Portekiz müdahalesi) · Fasilidas-Gondar 1636 (yıl) · Tewodros 1855-02-11 · Harar 1887-01-06 · Uccialli 1889-05-02 · Adva 1896-03-01 · İtalyan ilhakı 1936-05-09. `Kristóvão da Gama` `kronoloji_dogu_afrika`da anılır (17 "da Gama" eşleşmesi, gürültülü; Vasco/Kristóvão ayrımı **ölçülmedi**).
**Değişmez 2 yaklaşığı** (`s:` f/t gün kırılması 52 ayrı gün; ±30 g içinde A maddesi yok): **16 maddesiz** gün — 0575, 1517-01-22/04-13 (Osmanlı-Memlük Mısır sınırı), 1557 (Habeş Eyaleti), 1700/1776/1785/1800/1820-21 (Funj), 1869-11-15 (Süveyş), 1882-03-10, 1894, 1923-10-29 (pencere ucu). Yaklaşık sayı; gerçek ölçüm **ölçülemedi**.

## 3. Kişi kartları (`data/kisiler*.js`, `padisahlar.js`; ad+id taraması)

| kişi | durum |
|---|---|
| Ahmed Gran (Gragn) | **VAR** `ahmed-gran` (devlet adal) |
| Gelawdewos (Galâwdêwos) | **VAR** `gelawdewos` (habesistan) |
| II. Menelik | **VAR** `menelik2` |
| Ezana · Lalibela · Zara Yakub · Lebna Dengel (Dawit II) · Sarsa Dengel · Fasilidas · II. Tewodros · IV. Yohannes · Haile Selassie · İmparatoriçe Taytu/Zewditu · Ras Alula · Kristóvão da Gama · Nur b. Mücâhid · Yekuno Amlak | **YOK** (13-14) |
`padisahlar.js` Habeş hükümdarı içermez. Kart oranı 3/17 (≈%18).

## 4. Yerler (`yerlesimler*.js` ad taraması; `s:` kayıt sayısı)

| yer | durum |
|---|---|
| Aksum (7 s:) · Lalibela (8; zagve→habesistan) · Gondar (6) · Addis [Ababa] (6) · Harar (9; `__BOSLUK__`→ifat→adal→habesistan) · Zeyla (10; `__BOSLUK__` içerir) · Asmara (8) · Berbera (7) · Dahlak (11; `__BOSLUK__` içerir) · Sevâkin/Suakin (5; memluk→habesistan?→ingiltere: kayıt KONTROL) · Adigrat · Debre Tabor/Berhan/Markos | VAR |
| Adua/Adwa | **varyant** (`Adua`; "Adva" madde ve künyede) |
| **Massawa/Mesûa** | **YOK** (yalnız `yerlesimler.js` metin tanıklığı "Massawa… occupied by the Turks (YIL)") |
| **Magdala (Meqdela)**, Mekele, Dire Dawa, Debre Libanos | YOK (Magdala: 1868 Napier seferi için gerekli) |
Not: Sevâkin `s:` zincirinde `habesistan` görünür — Osmanlı Habeş Eyaleti (Sevâkin-Mesûa) yerine yanlış sahip olma ihtimali **ölçülmedi**, M2'de açılmalı.

## 5. Ek okuma
`data/ekokuma*.js` 92 dosya; "Habeş/Etiyopya/Ahmed Gran" geçen **11 dosya** (antlasma8-10, bolge0073, kolemen, makam, p76e, padisah2, rivayet, statu…; "Adal" araması "Adalet" gürültüsü verdiği için çıkarıldı). **Habeşistan'a özel ek okuma kartı: YOK** (konu anılma düzeyinde; kart sayısı dosya içi ölçülmedi). Kaynak ailesi: TDV [Habeşistan, Habeş Eyaleti, Zeyla, Mesûa], EI² (Ḥabash, Zayla‘), Treccani, hakemli dergi (Journal of Ethiopian Studies, Aethiopica).

## ÖNERİLEN İŞ PLANI (ön ölçüm; sıra öneridir)
- **E1 kronoloji:** 1450-1500 / 1650-1800 / 600-1250 boşlukları; 27 kaynaksız maddeyi kaynakla; Habeş Eyaleti (1557, Özdemir Paşa), Sevâkin-Mesûa, Dahlak maddeleri; Massawa'nın Osmanlı'ya geçişi; 1868 Magdala; Gondar-Tewodros arası; gün hassasiyeti (146 `-01-01`).
- **E2 harita-yerleşim:** Osmanlı Habeş Eyaleti için künye + `s:` zinciri (Sevâkin/Mesûa/Dahlak); `evfat`↔`ifat` çift künye kararı; `aksum` t; Funj 17 aşım kaydı; Harar/Zeyla/Dahlak `__BOSLUK__` merdiveni; Sevâkin zinciri düzeltmesi.
- **E3 kişi:** ≥14 kartsız kişi (Ezana, Lalibela, Zara Yakub, Lebna Dengel, Tewodros II, Yohannes IV, Haile Selassie, Kristóvão da Gama, Nur b. Mücâhid, Taytu…).
- **E4 yer-olay:** Massawa, Magdala, Mekele, Dire Dawa yerleşimleri; Adwa varyantı; bunlara bağlı olay odakları.
- **E5 ek okuma:** Habeşistan/Adal-Osmanlı-Portekiz (1529-43) ve Kızıldeniz kartı; Menelik-Adva.
Defterler: `CELISKI-DEFTERI.md`/`BORC-DEFTERI.md`de Habeşistan'a özgü açık kayıt **bulunamadı** (BORC C32 yalnız Muhammed pilotunda TDV `habesistan` okunmadı notu).
