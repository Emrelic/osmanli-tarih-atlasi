# FRANSA ENVANTERİ — atlasta ne var, ne eksik (9 Aralık 2026)

Ölçüm: HAFİF, SALT OKUMA; `origin/main` 55d3e97ce, betik regex taraması (denetle/koşu yok). Yerleşim ve kronoloji
sayıları **kaba ölçümdür** (regex; `harita:` yönlendirmesi, `d:`-eski biçim, çok satırlı maddeler tam çözülmedi) — "tahmin"
etiketli olanlar sezgiseldir. Önceki ayrıntılı denetim: `denetim/FRANSA-DENETIM-1111.md` (tarih-hata/sınır bulguları; burada tekrarlanmadı).

## ① Devlet tablosu (kapsamdaki 60 künye; hepsi devletler.js'te var, hepsi BOYALAR'da var)
Sütunlar: yerleşim = `d:"id"` taşıyan dilim sayısı / farklı yerleşim · "künye kr." = devletler.js bloğundaki kronoloji maddesi sayısı.
`harita:` yönlendirmesi olan künyelerin yerleşim dilimi hedef id'de (örn. cezayir-fransiz → fransa-cumhuriyet) toplanır; 0 görünmesi eksiklik değildir.

| id | f – t (künye) | yerleşim dilim/yer | s: aralığı | künye kr. |
|---|---|---|---|---|
| frank (Merovenj-Karolenj) | 0481 – 0843-08-10 | 15 / 15 | 0481→0843 | 9 |
| neustria · austrasia | 0511 – 0751 | **0** / 0 | – | 2 · 2 |
| burgund (krallık) | 0443 – 0534 | **0** | – | 4 |
| septimania-gotia | 0759 – 0900 | **0** | – | 2 |
| orta-francia · lotharingia | 0843–0855 · 0855–0925 | 5 · 5 | tam | 2 · 6 |
| bati-francia | 0843-08-10 – 0987-07-03 | 2 / 2 | tam | 7 |
| arles-kralligi | 0933 – 1032 | **0** | – | 6 |
| provence-kontlugu | (künye var, tabloya alınmadı: ölçülmedi) | ? | ? | ? |
| fransa (Capet-Valois-Bourbon) | 0987-07-03 – 1792-09-22 | 187 / 143 | →**1793-08-23** (aşım 11 ay) | 13 |
| fransa-cumhuriyet (I.Cum–V.Cum, imp., restorasyon) | 1792-09-22 – **t yok** (ufuk notu) | 522 / 507 | →2000-12-31 | 19 |
| vichy-fransasi | 1940-07-10 – 1944-08-20 | **0** | – | 5 |
| burgonya dükalığı | 1032 – 1482-03-27 | 38 / 37 | tam | 4 |
| bretanya | 0939 – 1532-08-13 | 6 / 6 | 1281→1532 | 13 |
| normandiya | 0911 – 1204-06-24 | **0** | – | 12 |
| akitanya-dukaligi | 1000 – 1453-10-19 | 1 / 1 | 1000→1204 (1204-1453 yok) | 11 |
| anjou-kontlugu | 1000 – 1204 | 3 / 3 | tam | 10 |
| toulouse | 0849 – 1271 | **0** | – | 9 |
| flandre | 0862 – 1384 | 10 / 7 | 1000→1384 | 15 |
| champagne-kontlugu | 1125 – 1314 | **0** | – | 7 |
| dauphine-viennois | 1133 – 1349 | 1 / 1 | 1281→1349 | 6 |
| franche-comte | 1000 – 1678 | **0** | – | 4 |
| lorraine-dukaligi | 1000 – 1766 | 1 / 1 | 1281→1766 | 12 |
| avignon-venaissin | 1274 – 1791 | **0** | – | 5 |
| savoya (→sardinya) | 1032 – 1720 | 11 / 10 | 1280→1720 | 9 |
| monako · guadeloupe · martinik | f=t sıfır uzunluklu parse (monako 1297; ikincil t var) | 0 | – | 5 · 5 · 4 |
| cezayir-fransiz (harita→fransa-cumhuriyet) | 1830-07-05 – 1962-07-05 | (hedefte) | – | 13 |
| tunus-beyligi-fransiz | 1881-05-12 – 1956-03-20 | 36 / 36 | tam | 10 |
| fas-fransiz-himayesi | 1912-03-30 – 1956-03-02 | 31 / 31 | tam | 6 |
| fransiz-bati-afrika (AOF) | 1895 – 1959 | (hedefte) | – | 8 |
| fransiz-ekvator-afrikasi (AEF) | 1910 – 1958 | (hedefte) | – | 10 |
| fransiz-cinhindi | 1859-02-17 – 1954-07-21 | 47 / 47 | →**1955-05-01** (aşım 9,5 ay) | 5 |
| suriye-lubnan-mandasi | 1920-07-01 – 1946-04-17 | 19 / 19 | 1920-07-24→1946 | 5 |
| buyuk-lubnan-devleti | 1920-09-01 – 1926-05-23 | **0** | – | 6 |
| fransiz-kamerun-mandasi · fransiz-togo | 1922 – 1960 | 13 · 1 | tam | 11 · 4 |
| madagaskar-fransiz · fransiz-komorlari | 1896–1960 · 1886–1975 | **0 · 0** | – | 4 · 5 |
| fransiz-somali · afar-issa-fr-bolgesi | 1884–1977 · 1967–1977 | **0 · 0** (üst üste binen iki künye) | – | 14 · 8 |
| fransiz-hindistani | 1674 – 1954-11-01 | **0** (Chandernagor vb. `fransa`/`fransa-cumhuriyet` ile enklav) | – | 5 |
| fransiz-guyanasi | 1817 – t yok | 1 | 1817→2000 | 7 |
| yeni-fransa · louisiana · saint-domingue | 1534–1763 · 1682–1803 · 1697–1804 | **0** (yerleşimler `fransa` d:'si ile) | – | 4 · 6 · 6 |
| fransiz-misir-seferi · malta-fransiz | 1798–1801 · 1798–1800 | **0** (Kahire vb. `isg:` ile `fransa-cumhuriyet`) | – | 4 · 4 |
| italya-napolyon · roma-cum.-1798 · danzig-1807 | Napolyon himaye devletleri | 52 · 2 · 1 | tam | 12 · 8 · 4 |
| kilikya-fransiz · libya-fransiz-fizan · saar-protektorati | 1919–21 · 1943–51 · 1947–57 | 0 · 1 · 1 | – | 12 · 6 · 5 |
| fransiz-birligi · cezayir-gpra · yeni-hebridler | 1946–58 · 1958–62 · 1906–80 | 0 · 0 · 2 | – | 5 · 5 · 2 |

Toplam: 60 künye kapsamda (59 tabloda + provence-kontlugu); BOYALAR'da eksik: **0**. Yerleşim dilimi **0** olan künye: 23 (yukarıda kalın).
Not: `fransa-cumhuriyet` künyesi `t`siz (ufuk notuyla açık uçlu) — ölçüm bu alanın denetle'de nasıl sayıldığını doğrulamadı.

## ② Eksik künyeler (kapsamda olup devletler.js'te OLMAYAN; id araması)
- Poitou, Blois, Armagnac, Bourbonnais, Auvergne, Vendée (feodal) — künye yok (Provence-kontlugu, Champagne, Anjou, Toulouse, Flandre var).
- **Akitanya Krallığı (Karolenj alt krallığı, 781-877)** ve Gaskonya — yok (Akitanya Dükalığı 1000'den başlıyor; 481–1000 arası Akitanya boş).
- **Anglo-Burgonyalı Fransa (Troyes 1420-1436)** — ayrı künye yok; yerleşimlerde `ingiltere` ile işlenmiş (zincir64 notu).
- Korsika'nın Fransa'ya geçişi (1768-1769) — `korsika-cumhuriyeti` var, Fransız dönemi künyesi yok (yerleşimde `fransa-cumhuriyet` ile gidiyor, ölçülmedi).
- Fransız Polinezyası / Yeni Kaledonya (`tahiti`, `vanuatu` var; Yeni Kaledonya, Fransız Okyanusyası yok) · Réunion/Île Bourbon / Île de France (Mascarene; yalnız `ingiliz-mauritius`) · Saint-Pierre-et-Miquelon · Fransız Sudan/Nijer/Çad vb. ayrı künyeleri (AOF/AEF altında, ayrıca kendi yerel devletleri kaynak dosyalarda).
- Annam/Tonkin/Kamboçya/Laos Fransız himayeleri ayrı künye yok (Fransız Çinhindi tek künye; Nguyễn, Kamboç, Laos ayrı var).
- Fransa'nın 20. yy rejimleri: **III. Cumhuriyet (1870-1940), IV. (1946-58), V. (1958-)**, II. İmparatorluk ve Restorasyon/Temmuz Monarşisi ayrı künye değil — hepsi `fransa-cumhuriyet` içinde (ozetin bilinçli tasarımı); Napolyon I. İmparatorluğu ile yan devletler (Westfalya, Ren Konf., Batav, Helvet var) ayrı. Rejim geçişleri kronolojiyle gösterilir, renk değişmez.
- GPRA, Fransız Birliği, Fransız Cumhuriyeti'nin DOM-TOM'ları (Guadeloupe, Martinik: künye f=t sıfır uzunluk görünümü — doğrulanmalı) 1946 sonrası zayıf.

## ③ Künye f/t ile s: dönemleri — aşım/boşluk (ölçülebildiği kadar)
- **Aşım**: `fransa` s: ucu 1793-08-23 (künye t 1792-09-22; bir yerleşimde); `fransiz-cinhindi` s: ucu 1955-05-01 (künye t 1954-07-21).
- **Kısa**: `akitanya-dukaligi` s: ucu 1204 (künye 1453'e kadar); `bretanya` 939-1281 arası yerleşim yok (1281 öncesi harita kapsamı zayıf); `dauphine`, `lorraine` yalnız 1281'den.
- **Künye var, hiç yerleşim yok (23)**: neustria, austrasia, burgund, septimania, arles, vichy, normandiya, toulouse, champagne, franche-comte, avignon, buyuk-lubnan, madagaskar, komorlar, somali (x2), fransiz-hindistani, yeni-fransa, louisiana, saint-domingue, misir seferi, malta, cezayir-gpra, fransiz-birligi — bir kısmı `harita:` yönlendirmesi ya da `isg:` ile karşılanıyor (örn. Louisiana/Yeni Fransa yerleşimleri `fransa` d:'si); gerçek eksik olanlar normandiya, toulouse, champagne, franche-comte, avignon, buyuk-lubnan, madagaskar, komorlar, somali, vichy.
- **Metropol Fransa kutusu** (lat 42.3-51.1, lon -4.8..8.2; 149 yerleşim; **tahmin** — komşu ülke kenarları dahil, ölçüm kaba): MS 500'de 140 yerleşimden yalnız 4'ünde `frank`, 37'sinde `__BOSLUK__`, ~98'inde dilim yok; 900'de 4 lotharingia + 1 bati-francia, 56 BOŞLUK; 1000-1200: `fransa` yalnız 3-5 yerleşimde, `almanya` 11-13; 1281'de `fransa` 34, dilimsiz 41; 1500'de fransa 46 / dilimsiz 32; 1800'de fransa-cumhuriyet 98; 1900-1960: 71 + dilimsiz ~29-37 (d: eski biçim olabilir; ölçüm şüpheli). **Kısaca: 1281 öncesi Fransa haritası fiilen boş; 1281 sonrası ~25-30 yerleşim sahipsiz görünüyor.**

## ④ Kronoloji yoğunluğu (benzersiz kimlik; Fransa-ilgili = b alanında Fransa/Fransız/Frank/Napolyon/Paris/hanedan adları, **sezgisel**)
Toplam 9554 benzersiz madde; **fransa-dosyalı çekirdek** (kronoloji_fransa 184 + kronoloji_cok_fransa 27 = **211**, yıl 1285–1923); sezgisel Fransa-ilgili **455**; ayrıca devletler.js künye blokları (FR künyeleri toplam ≈ 170 madde, aşağıda yüzyıl dağılımı).

| yy | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| sezgisel (olay dosyaları) | 0 | 0 | 0 | 0 | 1 | 1 | 1 | 1 | 12 | 14 | 40 | 31 | 19 | 92 | 175 | 68 |
| çekirdek fransa dosyaları | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 17 | 28 | 21 | 18 | 43 | 63 | 20 |
| devletler.js FR blokları | 2 | 6 | 0 | 6 | 13 | 9 | 11 | 14 | 17 | 6 | 4 | 2 | 6 | 5 | 8 | 10 |

İnce dilimler (50 yıllık, sezgisel): 1500-1550: 17 · 1550-1600: 14 · **1600-1650: 7 · 1650-1700: 12 · 1700-1750: 12** (Ancien Régime ortası ince; 1750-1800 77 patlama) · 1850-1900: 60 · **1950+: 2** (IV./V. Cumhuriyet, dekolonizasyon, De Gaulle yok denecek kadar).
**En büyük boşluklar (Fransa-ilgili madde arası, yıl):** 1003→1152 (149 yıl) · 855→959 (104) · 1152→1216 (64) · 959→1003 (44) · 1303→1328 (25) · 1601→1624 (23) · 1685→1706 (21) · 1240→1260 (20). Merovenj/Karolenj (481-843) yalnız devletler.js künyesindeki ~14 madde; Şarlman, Verdun 843, Klodvig, Poitiers 732, Hugues Capet dışında olay dosyalarında yok. Capet 987-1285 çekirdekte 1 madde (olay dosyalarında dağınık).
Eksik konu kümeleri (tahmin): Yüzyıl Savaşı ince (14-15. yy 17+28); Din Savaşları, Fronde, Louis XIV savaşları; 1815-1870 iç siyaset; III. Cumhuriyet iç; 1923-1945 (20. yy çekirdek 20), IV./V. Cumhuriyet, Cezayir Savaşı, Hindiçini savaşı.

## ⑤ Kişi kartları (data/kisiler.js, 288 kayıt; yabancı hükümdar listesi aranan 86 addan)
Var (4): **I. François, XIV. Louis, XVI. Louis, Napolyon Bonapart** (devlet:fransa ya da adla). Diğer 82: **YOK** — Merovenj (Klodvig, Dagobert, Childeric, Pepin), Karolenj (Charles Martel, Şarlman, Dindar Louis, Kel Charles), Capet (Hugues Capet, Philippe Auguste, IX. Louis, IV. Philippe vb. 14), Valois (VI. Philippe … III. Henri 13 + Jeanne d'Arc), Bourbon (IV. Henri, XIII., XV. Louis, Richelieu, Mazarin, Colbert), Devrim-İmp.-Restorasyon (Robespierre, Danton, XVIII. Louis, X. Charles, Louis-Philippe, III. Napolyon, Talleyrand, Fouché), III./IV./V. Cumhuriyet (Thiers, MacMahon … Pétain, Auriol, Coty, De Gaulle, Pompidou, Giscard, Mitterrand, Chirac, Sarkozy, Hollande, Macron, Clemenceau, Laval, Blum, Briand). Hükümdar çekirdeği (tahmin): ~75 kart. Not: `kronoloji_fransa.js` 14 `hukumdar` maddesi var (tahta çıkış günleri) — kart değil kronoloji.

## ⑥ Savaş / ek okuma / görsel
- `savaslar.js` (160 KB): `taraf:` içinde `fransa|fransa-cumhuriyet` 2 geçiş (tahmin: Fransa-Osmanlı savaşı kaydı az); `savas_kunye_3.js` 10 id geçişi / 40 "Frans*", `savas_kunye_1/2` 2 / 8; `savaslar_ok104.js` 0. Yüzyıl Savaşı, Bouvines, Din Savaşları, Napolyon savaşlarının büyük meydan muharebeleri `savaslar.js`te Fransa tarafı id'siyle ölçülmedi (taraf listesi bazen metin, id değil).
- `ekokuma*.js`: 65 dosyada toplam ~1040 "Frans*" geçişi (en çok antlasma10 266, antlasma5 99, antlasma4 89, ihtilal 76, savas1700 62, statu 34); **Fransa'ya özel ek okuma dosyası yok** (ekokuma_ihtilal Fransız İhtilali'nin Osmanlıya etkisi; diğerleri Osmanlı merkezli).
- `gorsel_madde.js` (72 KB): id geçişi 0, "Frans*" 2 — Fransa için görsel madde fiilen yok.
- `antlasma_madde_*` : Paris 1802/1856, Londra 1830/1840, Ayastefanos…; Fransa'nın kendi antlaşmaları (Westphalia, Utrecht, Versailles 1783/1919) madde dosyası yok (kronolojide var).

## ⑦ 19:00 SONRASI İÇİN ÖNERİLEN PARÇALAR (en çok 3 paralel Sonnet; yerlesimler*.js ve index.html koşu inişine kadar değişmez)
Her parça yalnız kendi YENİ dosyasına yazar; aynı dosyaya iki parça yazmaz; küçük data/*.js'ler `paketle topla` ile index'e alınır (iniş sonrası).

**Parça A — Erken Fransa (481-1281) künye + kronoloji + kişi** · yazar: `data/kronoloji_fransa_erken.js` (Merovenj/Karolenj/Capet 987-1285 ≥ ~80 madde; Verdun 843, Poitiers 732, Hugues Capet, Bouvines… gün hassasiyetli, çift teyit), `data/kisiler_fransa_erken.js` (Klodvig→IV. Philippe ~35 kart), `data/devletler_fransa_ek.js` (eksik künyeler: Akitanya Krallığı, Poitou, Blois-Champagne, Armagnac, Bourbonnais, Auvergne; mevcut künye f/t değişikliği gerekirse yalnız öneri tablosu olarak `denetim/FRANSA-KUNYE-ONERI-1209.md`'ye, devletler.js'e dokunma).
**Parça B — Yeni Çağ Fransa (1285-1815) + savaş + ek okuma** · yazar: `data/kronoloji_fransa_yenicag.js` (1600-1750 yoğunlaştırma: Din Savaşları, Fronde, XIV. Louis savaşları, Westphalia/Utrecht; 1815 öncesi Devrim-Napolyon boşlukları), `data/kisiler_fransa_yenicag.js` (Philippe VI → XVI. Louis, Richelieu, Mazarin, Colbert, Jeanne d'Arc ~40 kart), `data/savaslar_fransa_1209.js` (Fransa tarafı savaşlar; `savaslar.js` şemasına uygun, ayrı dosya), `data/ekokuma_fransa_1209.js` (Fransa için 6-8 ek okuma).
**Parça C — 1815-bugün + sömürgeler** · yazar: `data/kronoloji_fransa_modern.js` (III./IV./V. Cumhuriyet, Vichy, 1923-2000 yoğunlaştırma; Hindiçini ve Cezayir savaşları; AOF/AEF, Madagaskar, Komorlar, Somali; 1950+ yalnız 2 madde → hedef ~60), `data/kisiler_fransa_modern.js` (XVIII. Louis → Macron ~35 kart), `data/kaynakli_halka_fransa.js` (kaynaklı sahiplik: Vichy, Normandiya, Toulouse... boşluk künyelerinin yerleşim tanıklıkları; yerlesimler*.js'e DOKUNMA — öneri olarak).
**Koşu inişine kadar yapılmayacaklar (borç):** yerlesimler*.js'te 23 künyesiz-yerleşim boşluğunu kapatma (özellikle normandiya, toulouse, champagne, franche-comte, avignon, vichy, madagaskar, komorlar, somali, 1281 öncesi tüm metropol), `fransa` s: 1793-08-23 ve `fransiz-cinhindi` 1955-05-01 aşım düzeltmeleri, f=t sıfır uzunluk künyelerin (monako, guadeloupe, martinik) denetle ile doğrulanması.
Tavsiye sırası: önce C (en ince ve bugüne yakın, Emre'nin hedef 1923 sonrası), sonra A, sonra B. Her parça sonrası `denetle` HAVVA'da koşturulmaz; KASA'da yapılır.

## Ölçülmedi / borç
`provence-kontlugu` künyesi tabloya girmedi (yalnız varlığı doğrulandı) · yerleşim sahipsizlik ölçümü `d:` eski biçimini ve `isg:` ayrımını tam ayırmadı · savaş `taraf:` id'leri tam ayrıştırılmadı · Değişmez 2 (kırılma ±30 gün) Fransa için yeniden ölçülmedi (bkz. FRANSA-DENETIM-1111 §3).
