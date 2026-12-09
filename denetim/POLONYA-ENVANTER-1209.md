# POLONYA-LİTVANYA — SALT-OKUMA ENVANTERİ, DERİNLEŞTİRME ODAKLI (9 Aralık 2026)

**Ölçüm tabanı:** `origin/polonya-kronoloji-1209b` @ `5667d5c89` ("Rusya + İngiltere tur 5 ... + Polonya kronoloji (23)"); `origin/main` (`afe4329aa`) değil. KASA'nın `b36b1122f` birleşimi bu depoda **bulunamadı** (`git cat-file` hata) — ondan sonrası ölçülmedi. `git ls-remote` ile bulunan dallar: `polonya-kronoloji-1209b`, `ekokuma-lehistan-1125` (@`5e69fd006`, 25 Kas), `yedek-kasa-1126/kasa-polonya-1005-yedek` (açılmadı). Hiçbir data dosyası değişmedi; denetle/paketle/koşu yok; ölçüm betikleri scratchpad'de (`pol.js`, `kisi.js`, `ek.js`, `leh.js`), node+vm. Kapsam: yeni kronoloji ÖNERİLMEZ; yalnız eksik kişi, ek okuma, teyit ve tespit edilen tutarsızlık.

Yöntem sınırı: **A** = `devlet/devlet2/devletler/taraflar/d` alanı ya da künye-gömülü `kronoloji:` Polonya-Litvanya kapsam kimliklerinden birini taşıyan; **B** = etiketsiz, `b/yer_id/odak_yer`inde Polonya/Litvanya/Lehistan/Varşova/Krakov/Hotin/Kamaniçe/Sobieski/Hmelnitski geçen (gürültülü, okunmadı). 284 dosya `vm`de yüklenemedi (çeviri/açılış dosyaları, DOM ister; kronoloji/olay/kişi/yerleşim hepsi yüklendi: `girdiYuklenemeyen=0`).

## 1. Künyeler (`data/devletler.js`; kapsam kimliği 21)

`harita:` = boya anahtarı; BOYALAR (`arac/renkler.py` metin taraması, `harita` ya da `id` ile): **21/21 tanımlı → hayalet kimlik 0**. Yerleşim `s:` kayıtlarında künyesi olmayan kimlik: **0**. Künye aşımı (`s:` f < künye f ya da t > künye t): **0** (301 kayıt).

| id | f | t | harita | gömülü kron. | `s:` kaydı |
|---|---|---|---|---|---|
| polonya-erken | 0966-01-01 | 1569-07-01 | – | 12 | 24 |
| litvanya-buyuk-dukalik | 1236-01-01 | 1569-07-01 | – | 4 | 52 |
| lehistan (Müşterek Devlet) | 1569-07-01 | 1795-10-24 | lehistan | 12 | 79 |
| varsova-dukaligi | 1807-07-09 | 1815-06-09 | var. | 7 | 11 |
| kongre-polonyasi | 1815-06-09 | 1915-08-05 | var. | 7 | 8 |
| krakow-serbest-sehri | 1815-05-03 | 1846-11-11 | – | 5 | 1 |
| polonya-naiplik-kralligi | 1916-11-05 | 1918-11-11 | – | 3 | **0** |
| polonya (II. Cumhuriyet) | 1918-11-11 | 1939-10-06 | polonya | 7 | 27 |
| polonya-genel-hukumeti | 1939-10-06 | 1945-01-17 | polonya | 5 | 11 |
| polonya-halk | 1944-07-22 | 1989-12-31 | polonya | 12 | 21 |
| polonya-iii-cumhuriyet | 1989-12-31 | (açık) | polonya | 5 | 21 |
| litvanya | 1918-02-16 | 1940-08-03 | – | 4 | 6 |
| orta-litvanya | 1920-10-12 | 1922-03-24 | – | 6 | 1 |
| litvanya-cumhuriyeti-yeniden | 1990-03-11 | (açık) | – | 9 | 4 |
| teuton-devleti | 1230-01-01 | 1525-04-08 | – | 17 | 6 |
| livonya-tarikati | 1202-01-01 | 1561-11-28 | – | 10 | 15 |
| galicya-volhinya | 1199-01-01 | 1340-01-01 | – | 21 | 8 |
| mazovya-dukaligi | 1138-01-01 | 1526-03-10 | – | 4 | 1 |
| buyuk-polonya-dukaligi | 1138-01-01 | 1314-01-01 | – | 2 | 1 |
| kurland-dukaligi | 1561-11-28 | 1795-03-28 | – | 11 | 3 |
| kiev-knezligi-litvanya | 1362-01-01 | 1471-01-01 | – | 4 | 1 |

Tespit (derinleştirme): ① `polonya-naiplik-kralligi` hiçbir yerleşimde `s:` taşımıyor (harita karşılığı yok; bölge 1916-18'de başka devletçe boyalı olabilir, ölçülmedi). ② Künyelerden gömülü maddesi ≤4 olanlar: litvanya-buyuk-dukalik (4), mazovya (4), buyuk-polonya (2), kiev-knezligi-litvanya (4) — çekirdek devlet için ince. ③ Çoğu künye `harita:` alanı boş (yalnız lehistan, varsova, kongre, polonya* dolu); boya `id`ye düşüyor (BOYALAR'da var) — hata değil.

## 2. Kronoloji (kronoloji*/olaylar*/künye-gömülü, `kimlik` ya da `t|b` ile tekilleştirilmiş)

**A = 700**, **B = 116** (A içinde: gün hassasiyetli 477, kaynaklı 649; "yalnız yıl/01-01" ayrımı kesin değil). Başlıca dosya: kronoloji_cok_lehistan 69, kronoloji_lehistan 53, kronoloji_cok_once1281_avrupa 33, kronoloji_sinir_lehistan_ukrayna_1028 40, kronoloji_sinir_avrupa_orta 37, olaylar_ek16 37, kronoloji_cok_1923_1945 22, kronoloji_sinir_polonya_1915 14, kronoloji_polonya 13 (yeni, 192 satır), künye-gömülü 167; kalanı çok dosyaya dağılmış tek-iki madde.

Yarım yüzyıl yoğunluğu (A / B): 850-999:3/1 · 1000-1099:11/1 · 1100-1199:12/4 · 1200-1299:84/0 · 1300-1399:72/7 · 1400-1499:59/10 · 1500-1599:81/10 · 1600-1699:100/23 · 1700-1799:59/19 · 1800-1849:33/3 · **1850-1899:2/1** · 1900-1949:155/22 · 1950-1999:26/15 · 2000+:3/0. Çukurlar: **1850-1899: 2 madde** (Ocak Ayaklanması dönemi dahil), 2000+ 3.

Olay kontrolü (A+B içinde regex; "var" tek tek okunmadı): Varna 1444-11-10 **var (2)** · Kamaniçe 1672-08-27 **var** (≥3) · Hotin 1621 (1621-09-02, 1621-10-09) **var**, Hotin 1673-11-11 **var** · Buçaş 1672 **var** · Zuravno 1676-10-27 **var** · Viyana 1683-09-12 **var** · Karlofça 1699-01-26 **var** · Kamaniçe teslimi 1699-09-22 **var** · Lublin 1569-07-01 **var** · Grunwald 1410-07-15 **var** · bölüşümler: 1772-08-05, 1793-01-23, 1795-10-24 **var**, 1773-09-30 meclis onayı **var** · Varşova Dükalığı 1807-07-07 **var** · Kongre 1815-06-09 **var**. **Polonya-etiketli Prut 1711 yok** (Prut 1711-07-21 başka kimlikle var: Rusya/Kırım/Balkan; Polonya bağı yok, beklenen). 1620-09-01 Hotin/Ţuţora başlangıcı yalnız künye-gömülü. Kaynak/gün çelişkisi izleri: Hotin 1621 başlangıç 1621-09-02 ↔ künye 1620-09-01 (Ţuţora; ayrı savaş), `ic_not` çelişki beyanı bu ölçümde okunmadı.

**Değişmez 2 yaklaşığı** (`s:` f/t uçları, Polonya kimlikleri, 301 kayıt): **121 tekil kırılma günü**; ±30 gün içinde Polonya-etiketli (A) madde olmayan **13** (A+B ile de 13): 0999-01-01 Krakov; 1004-01-01 Liegnitz; 1252-01-01 Klaipėda; 1281-01-01 Ventspils; 1310-01-01 Kovel; 1361-01-01 Kaunas; 1400-01-01 Braslav; 1441-01-01 Hacıbey (Odessa); 1545-01-01 Berdiçev; 1558-05-01 Narva; 1558-07-01 Tartu; 1684-08-24 Yazlofça; 2000-12-31 Białystok. Tümü yerleşim-seviyesi (şehir geçişi); 1558 Narva/Tartu Livonya Savaşı'nda Rus işgali (Rusya kronolojisinde madde olabilir; Polonya etiketi yok). **Gerçek Değişmez 2 evreni `kronoloji_sinir*`+`olaylar*`tır; `denetle` koşturulmadı → "ölçülemedi" (kapı ölçer).**

## 3. Yerler (`GIRDI_DOSYALARI` 129 dosya, 5.607 yerleşim)

Polonya-Litvanya kimliği taşıyan yerleşim: **84** (301 `s:`). Tam-ad eşleşmesi VAR: Krakov, Varşova, Gdansk, Vilnius, Lvov (galicya-volhinya→…→polonya zinciri), Kamaniçe, Hotin, Lublin, Poznan, Płock, Kaunas, Zamość, Częstochowa, Bucaş, Bar (Podolya), Breslau (Wrocław), Torun, Elbing, Grodno, Brest-Litovsk, Lutsk, Kovel, Königsberg, Stettin, Łódź. **Tam-ad eşleşmesi YOK** (varyant/adsız olabilir, ölçülmedi): Gniezno, Trakai (Litvanya eski başkenti), Malbork/Marienburg (Töton merkezi), Przemyśl, Żwaniec/Zvanets, Podhajce, Grunwald. Not: Hotin, Kamaniçe, Yazlofça Osmanlı döneminde Polonya `s:` zincirinde var. Mükerrer (ad eşleşmesi): **0**.

## 4. Kişi (tablo: `data/kisiler*.js` 334 kayıt + `padisahlar.js` 41, ana taban; Polonya-Litvanya aday listesi 56 ad/62 satır)

Kartı **VAR (ana tabanda)**: III. Zygmunt Vasa (`zygmunt3`), Michał Korybut Wiśniowiecki, Jan Sobieski (`jan-sobieski`), Józef Piłsudski (`jozef-pilsudski`); komşu/ilgili kart: Hunyadi Yanoş, Layoş II, II. Vladislav (Jagellon), Baltacı Mehmed Paşa. `padisahlar.js` yalnız Osmanlı; **`hukumdar*.js` tabanda yok**. **YOK (kartsız, 52 aday)**: Mieszko I, Bolesław Chrobry, III. Kazimierz, Jadwiga, II. Władysław Jagiełło, **III. Władysław (Varnalı)**, IV. Kazimierz, Jan Olbracht, I. Zygmunt, **II. Zygmunt August**, Henri de Valois, **Stefan Batory**, IV. Władysław Vasa, Jan II Kazimierz, II. August, Leszczyński, III. August, **Stanisław August Poniatowski**, **Jan Zamoyski**, **Żółkiewski**, Koniecpolski, Chodkiewicz, Lubomirski, J. Wiśniowiecki, **Hmelnitski**, Doroşenko, Mazepa, Kościuszko, Józef Poniatowski, Sikorski, Dmowski, Paderewski, Mindaugas, Gediminas, Algirdas, Kęstutis, **Vytautas**, Švitrigaila, Kopernik, Chopin, Wałęsa, Jaruzelski, Karol Wojtyła, Konrad Mazowiecki, Töton Büyük Ustalar, Pulaski, Mickiewicz, Czartoryski, Sadık Paşa/Czajkowski, Rzewuski, Jabłonowski, XII. Karl (Bender).

**`origin/ekokuma-lehistan-1125` (ana dala girmedi; `git cherry` ile ≥7 commit ana tabanda yok):** `hukumdar_lehistan.js` 1 + `_02` 3 = 4 (Sobieski[teyitsiz], **III. Władysław Varnalı [teyitli]**, **Stanisław Leszczyński [teyitli]**, Korybut[teyitsiz]); `kisi_lehistan.js` 2 + `_02` 3 = 5 (Żółkiewski[teyitsiz], Chodkiewicz[teyitsiz], Ali Ufkî Bey/Bobowski[teyitli], Koniecpolski[teyitsiz], Korecki[teyitsiz]). Yani dal birleşse bile 52 adayın ~40'ı kartsız kalır.

## 5. Ek okuma (ana taban: 89 dosya, 1.130 kart; Polonya-ilişkili regex ile **33**)

Tür dağılımı (33): tartışma 12 · antlaşma 8 · sebep-sonuç 6 · karşı-anlatı 3 · savaş-hikâyesi 2 · magazin 1 · **kimdir 1** (ilgisiz, Köprülü). Polonya'ya özgü başlıca: Thorn 1466, Moskova-Litvanya 1503, Kraków 1525, Vilnius 1561, **Lublin 1569**, Yam Zapolski 1582, Deulino 1618, Hotin 1621, Zuravno 1676, Buçaş 1672, Kamaniçe 1672, `bakis-polonya`, `tartisma-lehistan-paylasimlari-1772-1795`, `tartisma-lehistan-ikinci-paylasim-1793`, `statu-lehistan`, Viyana/Karlofça karşı-anlatıları. **Ana tabanda `ekokuma_polonya/lehistan` dosyası yok.**

`ekokuma-lehistan-1125` dalında **19 kart** (`ekokuma_dev_lehistan_01` 5 [hepsi teyitsiz], `_02` 14 [12 teyitli, 2 teyitsiz]): tür: tartışma 5, sebep-sonuç 5, savaş-hikâyesi 3, magazin 2, antlaşma 2, karşı-anlatı 1, mimari 1. Dalda olup tabanda olmayan başlıca konular: Varna 1444 Leh bakışı, Batory Osmanlı adayı, Henri de Valois kaçışı (magazin), Kamaniçe 27 yılı (mimari), Hotin 1673 (Sobieski), Kłuszyn 1610, Żółkiewski'nin başı (magazin), Sobieski-Kamaniçe tartışması. Teyitsiz 7 kart "yayın adayı değil" (dipnotsuz web yazısı; EMRELİC kararı).

**Boşluk (tespit):** kimdir türü 0 (Polonya); Litvanya (Gediminas/Vytautas/Žalgiris-Grunwald bakışı, Moskova savaşları), Kosak-Hmelnitski ayaklanması (1648), Töton Şövalyeleri-Kraliyet Prusyası, Osmanlı-Leh magazin (Henri/Batory hariç), Lehistan'ın "Altın Özgürlük/liberum veto" tartışması kartı yok; Polonya-Osmanlı diplomasisi (1699-1795 elçilik, Kantemir/Prut'ta Polonya yok).

## ÖNERİLEN İŞ PLANI (derinleştirme; yeni kronoloji yok)

Kaynak kuralı: TDV ilk başvuru (Leh, Lehistan, Sobieski, Kamaniçe, Hotin, Hmelnitski, Batory maddeleri); ardından Polski Słownik Biograficzny (iPSB), Encyklopedia PWN, Treccani (Dizionario Biografico), HLS yalnız İsviçre bağı, hakemli dergi (DergiPark OTAM/Belleten, Kwartalnik Historyczny, Acta Poloniae Historica); Britannica kullanılmaz; Vikipedi tek dayanak olamaz.

| iş | kapsam | tahmini madde | kaynak |
|---|---|---|---|
| **P1 Teyit/çelişki** | künye-gömülü 167 maddenin kaynaksız/yalnız-yıl olanları; Hotin 1620/1621 çelişkisi; 13 maddesiz kırılma Polonya-etiketli kapanışı (yalnız Livonya/Litvanya olanlar etiket ekler, yeni olay değil); teyitsiz 7 dal kartı | ~40 düzeltme | TDV, iPSB, DergiPark makaleleri |
| **P2 Harita uyumu** | `polonya-naiplik-kralligi` `s:` yok; künye `harita:` boşluğu (lehistan vs litvanya); Trakai/Gniezno/Malbork/Przemyśl var mı mükerrer taraması; Prut/Ţuţora ilişkisi | ~10 kayıt (ölçüm sonrası) | iPSB, Encyklopedia PWN |
| **P3 Kişi** | **öncelik 20**: Jagiełło, Jadwiga, III. Władysław, Batory, Zygmunt I/II August, Vytautas, Gediminas, Zamoyski, Żółkiewski, Hmelnitski, Sobieski+, Poniatowski, Kościuszko, Wałęsa, Wojtyła + tabloda bir de **dal birleşimi (9 kişi/hükümdar)** | ~25 kart; birleşimle +9 | TDV, iPSB, PWN, Treccani |
| **P4 Olay-yer** | Lublin/Hotin/Kamaniçe/Lviv yer-kartları; Töton Şövalyeleri Malbork; Prut'ta Kantemir-Polonya bağı yok→ uygulanmaz | ~15 | TDV, Belleten |
| **P5 Ek okuma/tartışma/magazin** | dalı yayına al (teyitli 12 + 7 teyitsiz sağlamla) + yeni ~20: kimdir (Sobieski, Batory, Hmelnitski, Vytautas), tartışma (liberum veto, Kosak ayaklanması), magazin (Henri/Batory/Żółkiewski dalda var) | 19 + ~20 | TDV, PSB, DergiPark |

**Öncelik sırası:** P3 (kişi boşluğu en büyük) → P5 dal birleşimi (hazır içerik) → P1 → P2 → P4. Bu turda `denetle` koşturulmadı; Değişmez 2 sayısı "13 / 121" yalnız Polonya-etiketli yaklaşıktır.
