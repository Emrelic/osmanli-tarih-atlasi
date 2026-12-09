# TİMURLULAR — SALT-OKUMA ENVANTERİ (9 Aralık 2026)

**Ölçüm tabanı:** `origin/main` @ `afe4329aa` (fetch sonrası; `timurlular-envanter-1209` dalı bu tabandan). Hiçbir data dosyası değişmedi; denetle/paketle/koşu/push_kapisi yok. Betikler scratchpad'de (`tim.js`, `yer.js`, `brk.js`; node+vm, `window.*` yükleme). Gerçek Değişmez 2/3/8 ölçümü `denetle`'dedir → **ölçülemedi**.
Kapsam: Timurlu Devleti + öncülü Çağatay Hanlığı (1370 devri) + ardılı Bâbürlü (yalnız köken). Akkoyunlu, Karakoyunlu, Celâyirli, Kertler, Muzafferî kapsam DIŞI (komşu notu, §6).

## 1. Künyeler (`data/devletler.js`, 2315 künye)

| id | f | t | harita | gömülü kron. | `s:` kaydı |
|---|---|---|---|---|---|
| timurlu | 1370-04-09 | 1507-05-24 | timurlu | 7 | 179 |
| cagatay | 1227-01-01 | 1370-04-09 | cagatay | 5 | 55 |
| babur-imparatorlugu (köken) | 1526-04-21 | 1857-09-21 | babur-imparatorlugu | 1+ | (bu envanterde sayılmadı) |

- **Künye sayısı: 2 çekirdek (timurlu, cagatay) + 1 ardıl (Bâbür).** `timurlu`/`herat`/`semerkand` ayrı künyesi YOK: Herat/Semerkand yalnız yerleşim. Timurlu alt kolları (Horasan/Herat Mirzaları, Fars, Irak-ı Acem valilikleri) künye değil.
- **BOYALAR (`arac/renkler.py` metin taraması): timurlu ve cagatay tanımlı → hayalet kimlik 0.** Yerleşim `s:` kayıtlarında kimliği künyesiz olan Timurlu/Çağatay kaydı: 0.
- **Künye aşımı (`s:` f<künye f ya da t>künye t), timurlu+cagatay 234 kayıt: 0** (131 girdi dosyası, 5.650 yerleşim; bir dosya yüklenemedi — komut dizesi `olaylar*` kalıntısı, ölçüm etkisi yok).
- `timurlu` `ic_not_t` ÇELİŞKİ-1113: t=1507-05-24 **gün teyitsiz** (Mayıs 1507 doğru; aralık 19-27 Mayıs). Kapanmamış, bkz. §6.
- Künye aşımından bağımsız anakronizma: Şam yerleşiminde Timurlu zinciri YOK (yalnız `memluk` 1260-1516); Timur Şam'ı 1400/1401'de yağmaladı ama elde tutmadı — beklenen, hata değil.

## 2. Kronoloji (kronoloji*/olaylar*/künye-gömülü; `kimlik`/`t|b` ile tekilleştirilmiş)

Yöntem: **A** = `devlet/devlet2/devletler/taraflar` alanı ya da künye-gömülü `kronoloji:` ile timurlu/cagatay/babur kimliği taşıyan; **B** = etiketsiz, metinde Timur/Şahruh/Uluğ Bey/Baykara/Herat/Semerkant/Ankara Savaşı geçen (gürültülü, tek tek okunmadı).

- **A (timurlu 20 + cagatay 22 + babur 93 = 135 benzersiz; 1370-1507 aralığı 21):** günlü 12/21, kaynaksız 6/21 (1370-1507 aralığında). Dosyalar: `devletler.js` gömülü 18 (7 timurlu), `kronoloji_hindistan.js` 56 (Bâbür), `kronoloji_guney_asya.js` 17, `kronoloji_cok_dogu_500_1281.js` 5 (Çağatay), `kronoloji_sinir_dogu_500_1281.js` 10, kalanı tek-iki madde.
- **`data/kronoloji_timurlu.js` (24 madde, `KRONOLOJI_TIMURLU`, `index.html`e/`paket_kunye.json`a bağlı) hiçbir madde `devlet:` alanı taşımıyor** → A sayımına girmez; 1391-1507 arasını doldurur (Kunduzca, Terek, Ankara, 1405 taht mücadelesi, Şahruh 1409-05-13, Uluğ Bey rasathane/zîc/1447/1449-10-25, Behzâd, Baykara ölümü 1506-05-04, 1507). **Devlet etiketi eksikliği = filtreleme/sayaçta Timurlu maddesi görünmez.**
- **B (1360-1510): 148** madde (Timur seferleri: İran/Gürcistan/Altın Orda/Anadolu/Bağdat/Şam, Ankara'nın yan etkileri, Clavijo 1403-1404, Şeybânî).
- Yarım yüzyıl (A, timurlu+cagatay+babur): 1200-49:5 · 1250-99:13 · 1300-49:3 · 1350-99:7 · **1400-49:6 · 1450-99:2** · 1500-49:15 (Bâbür ağırlıklı). **Etiketli çukur: 1405-1469 arası Şahruh/Uluğ Bey dönemi A etiketli madde ≈ 0** (yalnız etiketsiz `kronoloji_timurlu` + `kronoloji_iran` kapatıyor).
- Çekirdek olaylar durumu: Semerkant 1370-04-09 VAR (iki dosya) · Delhi 1398-12-17 VAR (3 dosya) · **Ankara 1402-07-28 VAR (≥25 madde)** · Timur ölümü 1405-02-18 VAR · Şahruh Herat 1409 VAR (yıl) · Şahruh ölümü VAR **ama gün çelişkisi: 1447-03-12 (`kronoloji_iran`) ↔ 1447-03-13 (`kronoloji_timurlu` başlık notu)** · Uluğ Bey 1449-10-25 VAR · Ebû Saîd 1469-01-29 VAR · Baykara tahta çıkışı: **1469-06-01 (`kronoloji_timurlu`) ↔ 1470-01-01 (künye gömülü)** — çelişki, hakem gerek · Baykara ölümü 1506-05-04 VAR · Herat 1507-05-24 VAR.
- Yok/zayıf (yukarıdaki liste ve 1360-1510 B listesine bakılarak; ayrı ad araması yapılmadı, "yok" = listede görünmedi): Timur'un Çağatay mirasını alışı öncesi (1360-1370 Tuğluk Timur/Hüseyin ile ittifak/çatışma, 1366 Hüseyin'in yenilmesi, 1370 Belh) tek madde; Ankara öncesi Bayezid-Timur mektuplaşması (1399-1402; B'de "ültimatom 1402-03-13" var); Şeybânî-Baykara/Bâbür 1494-1504 Fergana-Semerkant-Kâbil dizisi ince (1500-01-01, 1501-01-01, 1504-01-01 yalnız yıl; Bâbür Semerkant'ı 1497/1500/1501 üç kez almış-yitirmiş); Timurlu İran kolu Cihan Şah 1452 tek madde; Ali Şîr Nevâî ölümü (3 Ocak 1501) yok; Câmî ölümü (1492) yok; Gevher Şad (1457) yok; Mîrânşah/Halil Sultan olayları yok.
- **Değişmez 2 yaklaşığı** (timurlu+cagatay `s:` geçiş günü 42 tekil; ±30 gün içinde Timur/Timurlu/Herat/Semerkant metinli madde olmayan **11**, hiçbir maddesi olmayan **5**): 1227-01-01, 1260-01-01, 1281-01-01, 1347-01-01 (Çağatay dilimleri; Timurlu dışı); Timurlu dönemi: **1404-03-01, 1408-04-13, 1442-01-16, 1485-01-01, 1504-01-01, 1504-10-01, 1506-01-01** (yerleşim seviyesi; regex dar → gerçek sayı daha düşük olabilir). **Kesin ölçüm `denetle` → ölçülemedi.**

## 3. Yerler (`GIRDI_DOSYALARI` 131 dosya; ad normalleştirmeli eşleşme)

Timurlu/Çağatay `s:` taşıyan yerleşim: **202** (Anadolu 1402 ve İran ağırlıklı). **VAR:** Semerkant (çağatay 1227-70 → timurlu 1370-1500 → buhara) · Buhara · Herat (kert→timurlu 1381-1507→buhara 1507-10→safevi) · Meşhed · Şiraz (timurlu 1393-1452) · İsfahan (1387-1452) · Tebriz (1386-1408) · Bağdat (1393-94 ve 1401-05) · Delhi (1398-99) · Belh · Kandehar · Taşkent · Kâbil · Fergana · Hive · Nişabur · Sultâniye · Kirman · Yezd · Hemedan · Kum · Rey · Tus · Gence · Tiflis · Halep · Kaşgar · Andican · Kunduz · Gazne. **YOK (ad eşleşmesi yok; yazım varyantı olabilir, ölçülmedi):** Urgenç (Harezm), Merv, Kerman (Kirman var), Erdebil (Ardebil), **Termiz, Karşi, Şehr-i Sebz/Keş** (Timur'un doğum yeri), Almalık (Çağatay başkenti). Şam: var ama Timurlu s: yok (§1).
Tutarsızlık izi: Semerkant `timurlu→buhara` 1500 ↔ kronoloji 1500-01-01 Şeybânî / `kronoloji_ozbek` 1501-01-01 Bâbür kovulması / Bâbür 1497-1501 gidiş-gelişleri; tek geçiş, beyan gerek.

## 4. Kişi (`data/kisiler.js`, `padisahlar.js`; `hukumdar*.js`/`kisi_*.js` ana tabanda yok)

**Kart VAR:** Timur (`timur`, devlet:timurlu, 1336-1405) · Bâbür (`babur`) · Şeybânî Han (`seybani-han`) · Kara Yûsuf · Uzun Hasan · Ali Kuşçu (Uluğ Bey'in matematikçisi) · Uluğ Muhammed (Kazan; **Uluğ Bey DEĞİL**).
**Kartsız (ad araması 0):** Şahruh · Uluğ Bey · Hüseyin Baykara · Mîrânşah · Halil Sultan · Gevher Şad · Ali Şîr Nevâî · Ebû Saîd Mirza · Abdurrahman-ı Câmî · Behzâd · Baysungur · Pîr Muhammed b. Cihangir · Ömer Şeyh Mirza · Toktamış Han · Ebû Bekir Mirza · Ruy González de Clavijo · Ahmed Celâyir · Şah Şücâ' (Kandehar). **18 kartsız aday** (öncelik: Şahruh, Uluğ Bey, Baykara, Nevâî, Ebû Saîd, Câmî, Behzâd, Baysungur, Gevher Şad, Toktamış). Bu sayı ad regex'iyle; yazım varyantı kaçmış olabilir.
Dallar: `origin/ekokuma-iran-1125` (`hukumdar_iran.js`, `kisi_iran.js`, `ekokuma_dev_iran_01.js`; ana dala girmedi) içinde "timur/şahruh/baykara" geçişi **0** (üç dosya tarandı) → kart sıkıntısını kapatmaz. `timur*` adlı dal yok (`git ls-remote origin` taraması).

## 5. Ek okuma (`ekokuma*.js`; 898 kart ölçüldü, başlıkta Timurlu/Ankara/Fetret ile)

Var (4): `savas-ankara-1402` (savas-hikayesi) · `savas-timur-iran-1386-1388` · `savas-timur-bagdat-1393-1401` · `savas-timur-izmir-1402`; tartışma: `supheli-olum-orhan-kor-fetret` (Fetret). Başlıkta Timur/Şahruh/Uluğ Bey/Baykara geçen **kimdir/tartışma/magazin kartı: 0.** Eksik: Timur kimdir · Ankara'da Bayezid'in esaret/ölüm tartışması (kafes efsanesi) · Fetret Devri sebep-sonuç · Uluğ Bey rasathanesi/zîci · Herat ekolü ve Nevâî-Baykara kültürü (magazin) · Timurlu→Bâbürlü köken · Timur'un cesedi/Gur-i Emir "lanet" efsanesi (karşı-anlatı).
Savaş künyesi (`data/savas_kunye_3.js`): timurlu tarafı **6** kayıt (3 Timur seferi + Ebû Bekir Mirza 2 ordu); `savas_kunye` dışında Timurlu savaşı eksik: Kunduzca, Terek, Delhi, Ankara künyesi ayrı (Osmanlı tarafı).

## 6. Tespitler / çelişkiler / komşu notu

① Baykara 1469-06-01 ↔ 1470-01-01; ② Şahruh ölümü 03-12 ↔ 03-13; ③ künye t gün teyitsiz (ÇELİŞKİ-1113); ④ `kronoloji_timurlu` etiketsiz; ⑤ Mâverâünnehir/Çağatay ardılı: Timur 1370-04-09, Çağatay `ic_not_t` ile aynı gün (tutarlı); ⑥ Moğolistan Hanlığı (Çağatay doğu kolu; Yûnus Han 1485 madde var, ayrı künye ölçülmedi). **Komşu (kapsam dışı):** Akkoyunlu, Karakoyunlu (Ankara'dan sığınan Kara Yûsuf, 1406 Aras, 1452 Cihan Şah), Celâyirli, Kertler, Muzafferî, Altın Orda (Toktamış, Kunduzca/Terek), Delhi Tuğluk/Seyyid.

## ÖNERİLEN İŞ PLANI

- **T1 kronoloji çekirdeği (~35-45 madde):** `devlet:"timurlu"` etiketini `kronoloji_timurlu.js` 24 maddesine ve B'deki ~25 saf Timur maddesine ekle (yeni madde değil); yeni: Tuğluk Timur 1360-1363, Hüseyin-Timur 1366-1370, Çağatay devri, 1399-1402 Bayezid-Timur diplomasi, 1405-1409 Halil Sultan/Şahruh, Baysungur/Cihan Şah, Nevâî-Câmî-Behzâd ölümleri, Bâbür-Şeybânî 1494-1504, 1501 Nevâî. Çelişkiler ①②③ hakemli karar (§Hakemli karar).
- **T2 harita uyumu:** Herat/Semerkant/Meşhed/Şiraz zincirlerini yeni T1 maddeleriyle ±30 gün kapat (Değişmez 2); 1404-03-01/1408-04-13/1442-01-16/1485/1504/1506 kırılmalarını kaynakla doğrula; Termiz/Karşi/Keş/Urgenç/Merv/Erdebil yerleşim ekle (önce mükerrer taraması); Semerkant 1500-01 geçişine beyan.
- **T3 kişi (~18 kart):** önce Şahruh, Uluğ Bey, Baykara, Nevâî, Ebû Saîd, Câmî, Behzâd, Baysungur; Gevher Şad; Toktamış; Pîr Muhammed, Ömer Şeyh, Clavijo.
- **T4 yer-olay:** Kunduzca/Terek/Delhi/Ankara savaş künyesi; Registan, Gur-i Emir, Uluğ Bey Rasathanesi, Herat Musallâ kompleksi.
- **T5 ek okuma (~8 kart):** Timur kimdir · kafes efsanesi tartışması · Fetret sebep-sonuç · Uluğ Bey bilimi (magazin) · Herat ekolü · Timurlu→Bâbürlü · Gur-i Emir efsanesi · Timur-Bayezid mektuplaşması.
- **Kaynak önerisi:** TDV (Timur, Şahruh, Uluğ Bey, Hüseyin Baykara, Timurlular, Bâbür, Ali Şîr Nevâî, Câmî, Behzâd), İA, Encyclopaedia Iranica (iranicaonline.org: Timur, Shahrokh, Ulugh Beg, Husayn Bayqara, Timurids), Treccani (Tamerlano), hakemli dergi (Belleten, OTAM, Turcica, Journal of Islamic Studies); Britannica/Vikipedi dayanak değil. Hicrî/Jülyen: Şahruh 850/1447, Baykara 873/1469 kesişim kuralı (CLAUDE.md "Hicrî yıl").
