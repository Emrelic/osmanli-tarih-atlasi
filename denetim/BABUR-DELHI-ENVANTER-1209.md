# HİNDİSTAN: GAZNELİ-GURLU-DELHİ-BAHMENÎ-VİJAYANAGARA-BÂBÜR — SALT-OKUMA ENVANTERİ (9 Aralık 2026)

**Ölçüm tabanı:** `origin/main` @ `afe4329aa` (dal `babur-delhi-envanter-1209`; biçim örneği `memluk-envanter-1209`). Hiçbir data dosyası değişmedi; denetle/paketle/koşu/push_kapisi yok. Ölçüm betiği scratchpad'de (`bd4.js`, node + vm): `data/*.js` 1350 dosyadan 1067'si yüklendi, 283'ü (çeviri/DOM dosyaları) yüklenemedi; künye/yerleşim(5654 kayıt)/kronoloji(19159 ham madde)/kişi(633)/ek okuma(1147) yüklendi. Gerçek Değişmez ölçümü `denetle`dedir → burada yalnız **yaklaşık**; denetle sonucu **ölçülemedi**. "Çekirdek" = Gazneli, Gurlu, Delhi + 5 hanedan künyesi, Bâbür, Behmenî, Vijayanagara, Sûr (12 künye + `delhi-sultanligi`). Madde sayımı: `devlet/devlet2/devletler/taraflar` alanı ya da künye-gömülü `kronoloji:`, `kimlik` ile tekilleştirilmiş.

## 1. Künyeler (`data/devletler.js`; BOYALAR = `arac/renkler.py` metin taraması)

| id | f | t | harita | gömülü kron. | `s:` kaydı | BOYALAR | künye aşımı |
|---|---|---|---|---|---|---|---|
| gazneli | 0963-01-01 | 1186-01-01 | – (`boya_gerekli`) | 14 | 22 | var | 0 |
| gurlu | 1000-01-01 | 1215-01-01 | – (`boya_gerekli`) | 4 | 21 | var | 0 |
| delhi-sultanligi | 1206-01-01 | 1526-04-21 | delhi-sultanligi | 7 | 94 | var | 0 |
| delhi-memluk | 1206-01-01 | 1290-06-13 | delhi-sultanligi | 2 | 3 | **YOK** | 0 |
| delhi-halaci | 1290-06-13 | 1320-09-06 | delhi-sultanligi | 3 | 2 | **YOK** | 0 |
| delhi-tugluk | 1320-09-06 | 1414-05-28 | delhi-sultanligi | 3 | 3 | **YOK** | 0 |
| delhi-seyyid | 1414-05-28 | 1451-01-01 | delhi-sultanligi | 4 | 2 | **YOK** | 0 |
| delhi-ludi | 1451-01-01 | 1526-04-21 | delhi-sultanligi | 4 | 2 | **YOK** | 0 |
| babur-imparatorlugu | 1526-04-21 | 1857-09-21 | babur-imparatorlugu | 6 | 120 | var | 0 |
| behmeni | 1347-01-01 | 1527-01-01 | behmeni | 4 | 20 | var | 0 |
| vijayanagara | 1336-01-01 | 1646-01-01 | vijayanagara | 4 | 19 | var | 0 |
| sur-hanedani | 1540-05-17 | 1564-01-01 | sur-hanedani | 4 | 32 | var | 0 |
| gazneli-lahor | 1157-01-01 | 1186-01-01 | – | 2 | 0 | var | – |

Komşu: `guney-asya` bölgesinde 177 künye var (maratha, sih-*, meysur, gucerat-sultanligi 1407-1573, bengal-sultanligi 1340-1576, bicapur, ahmednagar, golkonda, bidar, berar, malva, cavnpur, haydarabad-nizam, ingiliz-hindistani...); hepsi BOYALAR'da var (176/177; `bhopal-eyaleti-1949` yok, kapsam dışı). Künye aşımı (s: f<künye f ya da t>künye t) kapsam-dışı komşularda **27 kayıt** (gucerat-sultanligi 7 [t 1573-02-26 > künye 1573-01-01], bengal-sultanligi 10 [t 1576-07-12 > 1576-01-01], racput 3, bicapur 3, maratha/ingiliz-hindistani/seylan/kocin 1'er): sınıflandırılmadı; çekirdek 13 künyede **0**.
**Hayalet kimlik:** `s:`te künyesiz kimlik: ilgili bölgede **0** (18 hayalet toplamda, hiçbiri Hint/Delhi adlı). Künyesi var ama **BOYALAR'da yok: 5** (delhi-memluk/halaci/tugluk/seyyid/ludi; toplam 12 `s:` kaydı: Delhi, Ecmîr vb. yerleşimlerde `data/yerlesimler_asya.js` 243-244, 351). `harita:"delhi-sultanligi"` ile ana boyaya düşüp düşmedikleri **ölçülemedi** (motor çıktısı/`denetle` yok); CLAUDE.md'ye göre BOYALAR'sız `s:` kimliği boyanmaz.
Tespitler: ① Bâbür künyesi t `1857-09-21`, TDV «Bâbürlüler» 1858 verir: künye `ic_not`unda ÇELİŞKİ beyanı VAR (GUNEY-ASYA-DENETIM-1029); `CELISKI-DEFTERI.md`'de Hindistan/Delhi/Bâbür için kayıt **bulunamadı** (grep; defter satırı açılmamış → açılmalı). ② Bâbür f=1526-04-21, Delhi t=1526-04-21 (aynı gün, sıfır boşluk; Birinci Panipat, TDV: 21 Nisan 1526). ③ Behmenî t `1527-01-01`: beşe bölünme yıl hassasiyetli. ④ Gazneli f `0963-01-01`, Gurlu f `1000-01-01`: künye `ic_not_f` ile beyanlı. ⑤ Sûr künyesi var (1540-1564); Hümâyûn'un 1540-1555 sürgün/dönüşü (Kandehar-İran) künyesiz. ⑥ Delhi Sultanlığı çatı + 5 hanedan künyesi birlikte: aynı topraklarda çift künye `s:`te çakışmaz mı → `denetle` Değişmez 3 ile sınanmalı (ölçülemedi).

## 2. Kronoloji (kronoloji*/olaylar*/künye-gömülü; `origin/main`)

| ölçüm | sayı |
|---|---|
| Çekirdek tekil madde (13 künye) | **333** (günlü 124, `YYYY-01-01` 209 = %63; kaynaksız 16) |
| Kimlik başına | bâbür **100** · gazneli 95 · delhi-sultanligi 89 · gurlu 70 · behmenî 15 · vijayanagara 11 · sûr 7 · seyyid 7 · hilcî 6 · tuğluk 6 · lûdî 6 · memluk 3 · gurjara-pratihara 19 (komşu) |
| Gazneli-Gurlu-Delhi-Bâbür 4'lü toplamı | ~354 (kimlik çakışmaları sayılmadı) |
| `kronoloji_hindistan.js` | 132 madde; `taraflar` 102, **etiketsiz 30**; `devlet:` alanı 0 |
| `kronoloji_guney_asya.js` | 153 madde; `taraflar` 133, **etiketsiz 20**; `devlet:` alanı 0 |
| `kronoloji_sinir_hint_1115b.js` | 14 (hepsi `devlet:`+`taraflar`+günlü) |
| `kronoloji_cok_ince_guney_asya.js` | 56 (Dekken/Nizâm, 1725 vb.) |

Dosya payı (çekirdek, tekil): KRONOLOJI_HINDISTAN 82 · KRONOLOJI_SINIR_DOGU_500_1281 43 · COK_DOGU_500_1281 35 · COK_ONCE1281_IRAN 27 · GUNEY_ASYA 18 · COK_MS1_1000_ORTADOGU 16 · SINIR_ASYA 11 · COK_ONCE1281_HINT_AMERIKA 10 · künye-gömülü 59 · diğer.
50 yıllık yoğunluk (çekirdek, 333): 950:22 · 1000:45 · 1050:**4** · 1100:**6** · 1150:32 · 1200:35 · 1250:18 · 1300:31 · **1350:10 · 1400:10 · 1450:11** · 1500:18 · 1550:31 · 1600:20 · 1650:20 · **1700:11 · 1750:6 · 1800:1 · 1850:2**. Bâbür 1526-1858'de 100 madde var ama **1700 sonrası 20**; 1857-58 (Bahadır Şah II, Büyük Ayaklanma) 2.
Gün hassasiyeti: Bâbür/Ekber/Cihangir/Şah Cihan/Evrengzîb tahta çıkış maddelerinin çoğu `YYYY-01-01` (ölçüm: künye gömülü Ekber 1556-01-01, Evrengzîb 1658-01-01, Nadir Şah Delhi 1739-01-01, Delhi'nin İngilizlerce alınışı 1803-01-01; kaynaklı gün: Panipat I 1526-04-21, Talikota 1565-01-05). Panipat II (5 Kasım 1556), Panipat III (14 Ocak 1761), Plassey (23 Haziran 1757, künye `ingiliz-hindistani` f), Hümâyûn'un ölümü (27 Ocak 1556), Ekber'in ölümü (27 Ekim 1605), Şah Cihan'ın tahttan indirilmesi (1658) vb. çekirdek maddelerde ayrı ayrı **ölçülmedi** (Panipat I dışında maddeler tek tek taranmadı) → H1'de tarama.
Devlet-etiketsiz konulu (metinde Hint/Delhi/Bâbür geçen, çekirdek kimlik taşımayan; regex, **gürültülü**): `KRONOLOJI_GUNEY_ASYA` 61 · `COK_INCE_GUNEY_ASYA` 28 · `HINDISTAN` 30 · `COK_DOGU_500_1281` 20 · `SINIR_HALEF_1923_2000` 17 · `PORTEKIZ` 13 · `INGILTERE` 11 ... (bu sayılar komşu devlet etiketli maddeleri de içerir; çekirdek ile örtüşme için H1 önce dedupe).
Osmanlı-Bâbür ilişkisi: kronoloji dosyalarında Bâbür adı geçen Osmanlı odaklı madde yalnız `olaylar_2s_0919.js` (2) ve `olaylar_ek17.js` (4); Bâbür'ün Sultan Selim/Süleyman'dan top-tüfek ustaları (Üstad Ali Kulu, Mustafa Rumî; Kanuni dönemi), Seydî Ali Reis'in Hindistan seferi (1554-56; kişi kartı `seydi-ali-reis` VAR) maddeleri **bulunamadı** (arama regex'i; "yok" değil "ölçülmedi" sayılır).
**Değişmez 2 yaklaşığı** (çekirdek 13 künyede `s:` f/t gün kırılması; yalnız `d:`; `v:` ölçülmedi; 187 ayrı gün; ±30 g içinde çekirdek-etiketli madde ya da konulu etiketsiz madde aranarak): **62 maddesiz kırılma günü**. En büyük kümeler (kayıt): **1378-01-01 (11)** · 1722 (8) · 1479 (8) · 1752-04-01 (7) · 1573-02-26 (7) · 1304 (7) · 1738 (5) · 1512 (5). Gerçek ölçüm → **ölçülemedi** (`denetle`).

## 3. Kişi kartları (`data/kisiler*.js`, `padisahlar.js`; ölçüldü, 633 kayıt, ad+id regex)

| durum | kişi |
|---|---|
| VAR | Bâbür `babur` · Ekber `ekber` · Evrengzîb `evrengzib` · II. Bahadır Şah `bahadir-sah2` · İbrâhim Lûdî `ibrahim-ludi` · Kutbüddin Aybek `kutbuddin-aybek` (Delhi, ö.1210) · Alâeddin Hasan Behmen Şah · Harihara I · Krişnadevaraya · Timur · Nadir Şah · Tipu Sultan · Seydî Ali Reis |
| **YOK** (14) | Mahmud-ı Gaznevî · Muhammed Gurî (Muizzüddin) · İltutmuş · Raziye Sultan · Balban · Alâeddin Hilcî · Muhammed bin Tuğluk · Fîrûz Şah Tuğluk · Behlûl Lûdî · Hümâyûn · Şîr Şah Sûr · Cihangîr · Nûr Cihan · **Şah Cihan** (+ Mümtaz Mahal, Bayram Han, Todar Mal, Mahmud Gâvân, Şivâjî) |
Not: padişah kartları yalnız Osmanlı; `kutbuddin-aybek` Delhi Aybek'tir (Memlük Aybek ile karıştırma). Kartsız kişi sayısı: **14 hedef + 5 ek = 19**. Şahin Giray kapsam dışı (istenmedi).

## 4. Yerler (`data/yerlesimler*.js`, 5654 kayıt; ad/varyant regex)

| durum | yerler |
|---|---|
| VAR | Delhi · Agra · Lahor · Kâbil · Kandehar (+Eski Kandehar) · Sûrat · Dakka (Dhaka) · Haydarâbâd (Dekken) + (Sind) · Golkonda · Gazne · Multan · Somnât · Bîcâpur · Vijayanagara (Hampi) · Gülberge · Bîdar · Ahmednagar · Evrengâbâd (Aurangabad varyantı) · Kannauc (Kannevc varyantı) · Gaur (Lakhnautî) · Pandua · Cavnpur · Sirhind · Çitor · Burhânpûr · Mândû · Fîrûzkûh · Bâmiyan · Devagiri · Kalikut · Kalküta · Goa · Diu · Ranthambore · Patna · Leknev · Benâres · Ilâhâbâd · Caypûr · Ahmedâbâd · Seringapatam |
| **YOK** | **Fatehpur Sikri** · **Pânîpet (Panipat)** · **Plassey (Pâlâsî)** · "Gucerat" ve "Bengal" bölge adı yerleşim olarak (Gucerat/Bengal künyeleri var; merkezler Ahmedâbâd/Gaur/Dakka var) |
Bu üç yer (Fatehpur Sikri: Ekber başkenti 1571-85; Panipat: üç savaş; Plassey) haritada nokta değil; `data/yerlesimler_*.js` içinde ya da `yer_yama*`'da ölçüm: arama yalnız `ad` alanında (alias/varyant alanları yok sayıldı) → "yok" yerine "bulunamadı (ad taraması)".

## 5. Ek okuma (`data/ekokuma*.js`, 1147 kart)
Hint/Delhi/Bâbür/Gazneli konulu **müstakil kart: 0**. Dolaylı: `antlasma5-paris-1763` (Hindistan kazançları), `tartisma-dunya-hint-okyanusu-portekiz`, `dunya6-iran-turk-hanedanlari-afsar-zend-ayrimi` (Gazneliler anılır), `bakis-iran`, `dunya-yemende-osmanli-hakimiyeti`, `savas-aden-1516`, `dunya-cografi-kesifler`. Osmanlı-Bâbür ilişkisi ve "Bâbürlüler neden çöktü" kartı **yok**.

## ÖNERİLEN İŞ PLANI (kaynak: TDV «Hindistan», «Bâbürlüler», «Delhi Sultanlığı», «Gazneliler», «Gurlular», «Behmeniler»; EI² «Dihlī Sultanate», «Bābur», «Akbar», «Awrangzīb»; Iranica «Ghaznavids», «Mughal»; Treccani; Richards, *The Mughal Empire* (CHI I.5); Eaton, *Rise of Islam and the Bengal Frontier*; hakemli: Journal of Asian Studies, Studia Islamica, İSAM *Osmanlı Araştırmaları*)
- **H1 kronoloji (öncelik 1):** 50 günlü eksik boşlukları: 1050-1150 (10 madde), 1350-1500 (31), 1700-1858 (20); `kronoloji_hindistan.js`/`guney_asya.js` etiketsiz 50 maddeyi `taraflar`a bağla; Panipat II/III, Plassey, Hümâyûn dönüşü (1555), Ekber/Cihangîr/Şah Cihan/Evrengzîb ölüm-cülûs günleri (çift kaynak; hicrî çevirisi `ic_not`); `YYYY-01-01`'li 209 maddede gün teyit kampanyası. Bâbür-Delhi t 1857/1858 çelişkisi `CELISKI-DEFTERI.md`'ye açılacak.
- **H2 harita-yerleşim (öncelik 2):** 5 Delhi hanedan künyesini BOYALAR'a tanıt ya da `s:` kimliklerini `delhi-sultanligi`ye indir (tuz dosyası → Emre onayı + 7-8 saat koşu; veri işinde dokunma); 62 maddesiz kırılmanın (1378, 1722, 1479, 1573, 1304...) madde borcu; Hümâyûn-Sûr (1540-55) dilimi künye/`s:` incelemesi; Fatehpur Sikri, Panipat, Plassey yerleşimi (mükerrer taraması: ad + 3 km).
- **H3 kişi:** 19 kartsız kişi; öncelik: Şah Cihan, Cihangîr, Hümâyûn, Şîr Şah, Mahmud-ı Gaznevî, Muizzüddin Gurî, İltutmuş, Raziye, Alâeddin Hilcî, Muhammed bin Tuğluk (kaynak TDV, çift teyit).
- **H4 yer-olay:** Panipat I/II/III ve Plassey madde+yer ikilisi; Osmanlı-Bâbür: Seydî Ali Reis, Üstad Ali Kulu top-tüfek, Selman Reis-Hint Okyanusu; Tac Mahal (1632-53), Nadir Şah Delhi (1739-03-11 TDV doğrula).
- **H5 ek okuma:** 3-4 kart: "Bâbürlüler: Timur'dan Osmanlı'ya komşu", "Delhi Sultanlığı beş hanedan", "Plassey/Panipat III ve Hindistan'ın İngiliz'e geçişi", "Osmanlı-Bâbür diplomasisi".
Sıra: H1 → H3 → H4 → H2 (koşu bekler) → H5. Sınır: ölçüm yöntemi regex; "YOK" = ad/id taramasında bulunamadı.
