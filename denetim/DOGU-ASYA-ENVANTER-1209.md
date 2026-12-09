# DOĞU ASYA — SALT-OKUMA ENVANTERİ (9 Aralık 2026)

**Taban:** `origin/main` @ `afe4329aa` (dal `dogu-asya-envanter-1209`). Hiçbir data dosyası değişmedi; denetle/paketle/koşu/push_kapisi yok → Değişmez 2/3/8 **ölçülemedi**. Ölçüm: scratchpad `da.js/an*.js` (node+vm, `data/*.js`, `paket_*` hariç). 1024 dosya yüklendi, **284 yüklenemedi** (DOM ister) → sayılar alt sınırdır. `s:` kaydı 5239 yerleşimde okundu.
**Mükerrer kontrol (`git ls-remote`, 9 Ara):** `dogu-asya*/kore*` dalı YOK. Var: `umit-1115-bolge-cin`, `umit-1115b-cin`, `umit-1115-bolge-mogolistan`, `umit-1115b-mogolistan` (hepsi `main`de; belgeler `BOLGE-cin-1…7`, `BOLGE-mogolistan-1…8`, `BOLGE-CINb-A/B/C`); `ekokuma-cin-1126` ve `ekokuma-japonya-1126` **`main`de DEĞİL** (kart + `hukumdar_/kisi_cin|japonya.js`: Çin 14 kart + Kangxi/Qianlong/Lin Zexu/Zheng He; Japonya 15 kart + Meiji/Yamada/Fukuzawa → birleştirme kararı KASA'da). Eski denetimler (tekrarlama, oku): `CIN-DENETIM-1111.md`, `JAPONYA-DENETIM-1111.md`, `KRONO-ASYA-UZAK-0929.md`, `CELISKI-DEFTERI.md`. **Kore için ne denetim ne ek okuma dalı var → en açık alan.**
Kapsam: 34 künye (tablo 1). Kron. = `devlet/devletler/taraflar` bu kimlikleri taşıyan ya da künye-gömülü tekil (gün×metin) madde.

## 1. Künyeler (`data/devletler.js`; BOYALAR = `arac/renkler.py` anahtar taraması)
34/34 künye BOYALAR'da (hayalet kimlik **0**); `japonya-devleti` doğrudan değil `harita:"meiji-japonya"` ile boyanır. Künye aşımı = `s:` f<künye f ya da t>künye t.
| Künye (f → t) | Gömülü kron. | `s:` kaydı | Aşım |
|---|---|---|---|
| tang 0617-12-12→0907-06-01 | 8 | 30 | 0 |
| song 0960→1279-03-19 · jin 1115→1234-02-09 · liao 0916→1125 · bati-xia 1038→1227 | 4·15·15·15 | 33·13·10·3 | 0 |
| mogol-imparatorlugu 1206→1260 | 4 | 67 | **1** (Leshou/Xianxian t=1260-05-05 > künye t) |
| yuan-hanedani 1260→1368-09-14 · kuzey-yuan 1368-09-14→1691 | 5·4 | 139·34 | 0 |
| ming 1368-01-23→1644-04-25 · guney-ming →1662 | 4·4 | 103·55 | **16** (Tiencin, Baoding, Zhengding, Kalgan, Datong…: `s:` ucu 1644-05-31/06-06 = Qing girişi, künye t 6 hafta önce) |
| qing 1616→1912-02-12 | 6 | 209 | **1** (Kobdo t=1912-08-20) · taiping 1851→1864: 11·8·0 |
| cin-cumhuriyeti 1911-10-10→ | 10 | 155 | 0 |
| silla -0056→0936 · balhae 0698→0926 · goryeo 0918-07-25→1392-08-05 · joseon 1392-08-05→1910-08-29 · japon-kore 1910→1945 | 7·5·15·5·5 | 14·1·40·24·23 | 0 |
| yamato 0250→0710 · nara 0710→0794 · heian 0794-11-18→1185-12-22 | 11·6·9 | **4·3·5** (seyrek) | 0 |
| kamakura 1185→1333 · kenmu 1333→1336 · **guney-saray-nanbokucho 1336→1392** · muromachi 1336→1573 | 4·5·5·11 | 23·18·**0**·23 | 0 |
| azuchi-momoyama 1568→1615 · edo-bakufu 1603→1868 · meiji-japonya 1868-01-03→1947 · japonya-devleti 1947→ | 5·5·12·14 | 32·35·191·44 | meiji **4** (Mikronezya 1914→1947-07-18 > t) |
| ryukyu 1429→1879 · sanzan 1322→1429 · ezo 1869 · hosut 1636→1724 · tibet-ganden 1642→1959 | 10·8·6·4·8 | 4·4·2·1·11 | 0 |
Künye aşımı toplam **22** (sınıflandırma yapılmadı: Ming→Qing 6 haftalık geçiş = künye t kısaltma mı, `s:` ucu `1644-04-25`e çekme mi; Meiji Mikronezya = Japon mandası künye ardıl mı). `silla/balhae` künyesinde Silla-Birleşik (668-935) ayrımı yok; Moğol Kağanlığı ardılları (Çağatay/İlhanlı/Altın Orda) başka envanterlerde (İran, Altın Orda, Timurlular).
**Künyesi bulunamayan (grep):** Yuan öncesi Kuzey Song ile Güney Song ayrımı (tek `song`), Tang sonrası Jingnan/Wu-Yue var; Kore Üç Krallık Gaya (renk var `gaya-konfederasyonu`, künye ölçülmedi), Joseon-öncesi Goryeo Sonrası "Mogol işgali dönemi (Kanghwa 1232-70)", Japon Hokuchō (Kuzey Saray) künyesi, Edo öncesi Sengoku-han dönemi (muromachi içinde), Sakhalin/Kuril ayrı künye.

## 2. Kronoloji (`kronoloji_*`, `olaylar_*`, künye-gömülü; tekil gün×metin)
| Ölçüm | Sayı |
|---|---|
| Etiketli (34 kimlik) tekil madde | **914** (günlü 504, `YYYY-01-01` 410; kaynak+ic_not alanı boş: 0) |
| Etiketsiz ama Doğu Asya metni (Çin/Moğol/Kore/Japon… regex; `devletler.js` gömülü ve `sehir_tarihce_*` dahil → **gürültülü üst sınır**) | 1583 (günlü 836, kaynaksız 116) |
| En çok: tang 185 · meiji 104 · qing 99 · mogol 99 · ming 77 · song 60 · goryeo 40 · yuan 37 · heian 34 · cin-cum. 33 · jin 27 · silla 27 · liao 26 · edo 26 | |
| **En az:** joseon **3** · ryukyu 2 · guney-ming 1 · sanzan 1 · japon-kore 1 · kenmu 1 · japonya-devleti 3 · muromachi **8** · nara 8 · bati-xia 7 | |
Etiketli madde 50 yıllık yoğunluk (600-1950): 600:73 650:49 700:28 750:38 800:11 850:24 900:37 950:26 1000:19 **1050:7** 1100:45 1150:25 1200:86 1250:61 **1300:6** 1350:27 1400:16 **1450:3** **1500:6** 1550:28 1600:34 1650:17 1700:13 1750:17 **1800:8** 1850:70 1900:121 1950:2.
Boşluklar: **1300-1350 (Yuan son yılları, Kızıl Türbanlar), 1450-1550 (Ming ortası, Japonya Sengoku başı, Joseon), 1700-1850 (Kangxi→Opium öncesi, Edo orta/geç, Joseon geç; Qing 1800: 8)**. Joseon 1392-1910: metin taramasında Kore maddesi toplam **12**, hepsi gün taşır; Sejong/Imjin/Hideyoshi 1592/Hanseong yok denecek kadar. Japonya 1573-1868: 54 madde (19 etiketli). Moğol 1206-1368: 507 madde (141 etiketli; `Cengiz` serisi etiketsiz çoğunlukta).
Doğu Asya dosyaları (ilk): `kronoloji_cin.js` 129 (120 etiketli) · `kronoloji_japonya.js` 60 (54) · `olaylar_ortacag_cin.js` 61 (**0 etiketli**) · `olaylar_ortacag_dogu_guneydogu_asya.js` 28 (**0**) · `kronoloji_cin_ming_1115b.js` 31 · `kronoloji_cok_dogu_asya.js` 9 · `olaylar_ortacag_anadolu_kafkasya.js` 120 (0, Kafkasya envanteri). **`kronoloji_kore*` dosyası YOK** (Kore maddeleri `kronoloji_cok_once1281/ms1_1000_asya`, `sinir_asya*` içinde).
**Takvim (ölçülebilen kısım):** etiketli günlü 504; bunlardan **1582-10-15 öncesi 267**, ic_not'unda takvim/NAOJ/Sinica/Jülyen/Hicrî sözcüğü olmayan **186** (üst sınır: "beyansız"; 81'i beyanlı). Ay-güneş çevirisinin yapılıp yapılmadığı **ölçülemedi** (ic_not'tan tek tek okunmadı); `CIN-DENETIM-1111.md`: sinocal 401 verdi, günler JDN formülüyle hesaplanmış, 7 kesin günle sınanmış. **1582 sonrası Meiji öncesi Japon (1873 Gregoryen geçişi) ve Joseon 1896 günleri için ayrı kontrol yapılmadı.**
Değişmez 2 (±30 gün): **ölçülemedi**; `s:` kırılmaları yalnız Ming→Qing (1644-04-25/06-06) için manuel görüldü.

## 3. Kişiler (`kisiler*.js`+`padisahlar.js`, 531 kayıt; ad taraması)
**VAR:** Cengiz Han (mogol-imparatorlugu), Kubilay (yuan), Zhu Yuanzhang/Hongwu (ming), Zhao Kuangyin/Song Taizu (song), Kral Sejong ve Kral Gojong (joseon), Minamoto no Yoritomo (kamakura), Tokugawa Ieyasu (edo-bakufu), Meiji (meiji-japonya), Batu/Timur (ilgili envanterler).
**YOK:** Tang Taizong (Li Shimin), Wu Zetian, Xuanzong, Yongle (Zhu Di), Kangxi, Qianlong, Nurhaci, Hong Taiji, Cixi, Puyi, Sun Yat-sen, Yuan Shikai, Mao, Chiang; Ögedey, Möngke, Güyük, Hülâgü; Wang Geon (Taejo), Yi Seong-gye, Yi Sun-sin; Taira no Kiyomori, Ashikaga Takauji, Oda Nobunaga, Toyotomi Hideyoshi, Hirohito. (`ekokuma-*-1126` dalında Kangxi, Qianlong, Lin Zexu, Zheng He, Meiji kartları var → `main`e inerse bir kısmı kapanır.)

## 4. Yerler (`s:`'li yerleşim ad taraması)
**VAR:** Pekin (Hanbalık), Nanking, Hangzhou (Lin'an), Xi'an (Chang'an), Luoyang, Kaifeng (+Daliang), Karakurum, Kyoto, Edo (Tokyo), Osaka, Nara, Kamakura, Kaesong, Seul (Hanyang), Pyongyang, Gyeongju, Kanton, Tiencin, Wuhan, Ningbo, Hakata, Dazaifu. **YOK (ad taraması):** Shangdu (Yuan yazlık başkenti/Kubilay'ın tahta çıkışı yeri), Nagasaki (Edo-Dejima), Şanghay (yazım varyantı elle bakılmalı), Sekigahara (savaş yeri), Heian-kyō (Kyoto adıyla var), Kumsong. `s:` kaydı seyrek: Heian 5, Nara 3, Yamato 4, Silla 14, Balhae 1, Ryukyu 4.

## 5. Ek okuma (`data/ekokuma*.js`, `main`)
Doğu Asya'ya özel dosya **yok**. Metinde Çin/Moğol/Japon/Kore geçen satır ~60 (`ekokuma_dunya` 22, `ekokuma_kiyas` 9, öteki ≤5; **tahmin**, regex). Müstakil kart yok: Moğol istilaları (Kalka, Bağdat 1258), Yuan, Kamakura Moğol akınları 1274/1281, Ming-Osmanlı, Joseon İmjin Savaşı, Tokugawa kapanma, Tang-Abbasî Talas 751 (Orta Asya envanteri). Çin 14 + Japonya 15 kart `main`de değil (bkz. mükerrer kontrol).

## ÖNERİLEN İŞ PLANI
Kaynak: TDV [Moğollar, Çin, Japonya, Kore, Cengiz Han, Kubilay], Cambridge History of China, Encyclopaedia Iranica/EI² (Moğol-İlhanlı), Academia Sinica/NAOJ takvim tabloları (Britannica değil), Hakemli dergi (Journal of Korean Studies, Monumenta Nipponica, Harvard J. Asiatic Studies). Önce `CIN-DENETIM-1111`, `JAPONYA-DENETIM-1111`, `CELISKI-DEFTERI` oku; `ekokuma-cin/japonya-1126` dallarını KASA'ya bildir.
- **D1 kronoloji:** (a) `olaylar_ortacag_cin.js` 61 + `..._dogu_guneydogu_asya` 28 maddeye `devlet:` etiketi; (b) Kore (Joseon 3, Goryeo-Moğol 1232-70, İmjin 1592-98, Hanseong) ve Japonya (Muromachi 8, Sengoku, Edo orta, Kanagawa 1854, Meiji 1873 geçişi) boşlukları; (c) 1300-50, 1450-1550, 1700-1850 boşlukları; (d) 186 beyansız pre-1582 günlü maddede ay-güneş→Gregoryen beyanı (NAOJ/Sinica, Hicrî mantığı gibi); (e) Joseon 1896, Japonya 1873 Gregoryen geçişi.
- **D2 harita/yerleşim:** 22 künye aşımı sınıflandırma (Ming t↔1644-06-06, Meiji↔Mikronezya, Qing Kobdo, Mogol Leshou); `guney-saray-nanbokucho` `s:` 0; Heian/Nara/Yamato/Balhae/Silla/Ryukyu seyrek nokta; Shangdu, Nagasaki, Şanghay (varyant), Sekigahara ekle (mükerrer 3 km); Kuzey/Güney Song künye kararı.
- **D3 kişi:** ≥25 kart: Li Shimin, Wu Zetian, Yongle, Kangxi, Qianlong, Nurhaci, Cixi, Wang Geon, Yi Seong-gye, Yi Sun-sin, Oda Nobunaga, Hideyoshi, Takauji, Kiyomori, Ögedey, Möngke, Hülâgü, Sun Yat-sen, Hirohito.
- **D4 yer-olay:** Ming→Qing 1644, Kalka 1223 / Moğol-Kore 1231, Kamakura-Yuan 1274/1281, Hakata/Dazaifu, Sekigahara 1600 olay↔yer bağı.
- **D5 ek okuma:** ≥10 kart: Kore (Hangul/Sejong, İmjin), Moğol-Japon Kamikaze 1274/1281, Ming hazine seferleri/Osmanlı ilişkisi, Tokugawa kapanması, Qing-Osmanlı Müslüman isyanları, Opium sonrası; mevcut Çin/Japonya kartlarını `main`e indirmek.
- Sıra (tahmin): D2 aşım sınıflandırması → D1(a,d) → D3 → D1(b,c) → D4/D5.
