# ALMANYA KAMPANYASI — SALT-OKUMA ENVANTERİ (9 Aralık 2026)

Ölçüm ağacı: `C:\atlas\.claude\worktrees\almanya-envanter-1209`, HEAD `55d3e97ce` = `origin/main` (`git rev-list --count HEAD..origin/main` = 0). Hiçbir `data/` dosyası değiştirilmedi; tek çıktı bu dosya. Makine mesai saatinde olduğundan yalnız node ile tek tek dosya yükleme (arka plan süreci yok). Ölçüm betikleri scratchpad'dedir, repoya konmadı.

Yöntem notları (sayıların sınırı):
- "Etiketli" madde = `devlet:`/`devletler:` alanı kapsam kimliklerinden birini taşıyan madde. 321 dosya (`kronoloji_*.js`, `olaylar*.js`) yüklendi, `kimlik` ya da `t|b` ile tekilleştirildi: **18.881 madde**; ayrıca `devletler.js` künyelerine gömülü kronoloji: **13.443 madde** (tüm devletler). Kapsam devletlerinde iki kaynak `t|b` ile birleştirilince **983 tekil madde**.
- Osmanlı listesindeki (`OLAYLAR*`) maddelerde `devlet:` alanı yoktur; Almanya'yı konu eden OLAYLAR maddeleri ancak metinle bulunur (aşağıda 396 "etiketsiz metin eşleşen" madde: çoğu Osmanlı bakışlı, 155'i 1900-1999).
- BOYALAR anahtarları `arac/renkler.py` metninden düzenli ifadeyle okundu (2274 anahtar); `renkler.py` içe aktarılmadı (motor dondurma kuralı). Sonuç yine de güvenilir: kapsam devletlerinin boya anahtarı eksiği 0.
- Regex taramaları gürültülüdür ("eşleşme ≠ kapsam"); aşağıda yalnız **0 eşleşme** veren olaylar "yok" diye yazılmıştır, ≥1 eşleşenin kapsamı tek tek okunmadı ("var görünüyor").

---

## 1. Devlet kayıtları (`data/devletler.js`, toplam 2315 kayıt; kapsamda 83 kayıt)

Başka `data/devletler_*.js` canlı değil (`devletler_bk_ok106.js` yedek, `devletler.js.yedek` yedek); yalnız `devletler.js` ölçüldü.

Sütunlar: `künye kron.` = künyeye gömülü kronoloji maddesi · `kaynaklı` = o maddelerden `kaynak:` taşıyan · `"bulunamadı"` = `kaynak:` değeri "bulunamadı" olan · `künye kaynak:` = künye düzeyindeki `kaynak:` alanı (dolu = bir slug/dize var, doğrulanmadı; boş = alan yok) · `s: kaydı` = `GIRDI_DOSYALARI`ndaki (129 dosya, 5650 yerleşim) `s:` dönemlerinde `d:` olarak geçme sayısı · `etiketli kron.` = `KRONOLOJI_*/OLAYLAR*` dosyalarında `devlet:` etiketi taşıyan madde (künye-gömülü hariç).

| id | ad | f | t | boya anahtarı (BOYALAR) | künye kron. | kaynaklı | "bulunamadı" | künye kaynak: | s: kaydı | etiketli kron. (dosyalar) |
|---|---|---|---|---|---|---|---|---|---|---|
| `almanya` | Almanya (Kutsal Roma 962-1806) | 0962-02-02 | 1945-06-05 | var | 11 | 7 | 0 | dolu | 291 | 258 |
| `prusya` | Prusya Krallığı | 1701-01-18 | 1871-01-18 | var | 6 | 0 | 0 | dolu | 36 | 52 |
| `prusya-dukaligi` | Prusya Dükalığı | 1525-04-08 | 1701-01-18 | var | 9 | 9 | 0 | dolu | 2 | 0 |
| `brandenburg-prusya` | Brandenburg Elektörlüğü (Hohenzollern) | 1415-01-01 | 1701-01-18 | prusya → var | 12 | 12 | 0 | dolu | 2 | 5 |
| `brandenburg-markgrafligi` | Brandenburg Markgraflığı (Askanier, Elektörlük) | 1157-01-01 | 1701-01-01 | prusya → var | 2 | 2 | 0 | dolu | 3 | 1 |
| `habsburg` | Habsburg Avusturya | 1282-12-27 | 1918-11-12 | avusturya → var | 14 | 2 | 0 | dolu | 5 | 75 |
| `avusturya-cumhuriyet` | Avusturya Cumhuriyeti (I. Cumhuriyet) | 1918-11-12 | 1938-03-13 | var | 12 | 10 | 2 | dolu | 16 | 9 |
| `avusturya-ikinci-cumhuriyet` | Avusturya Cumhuriyeti (II. Cumhuriyet) | 1945-04-27 | (süren) | avusturya-cumhuriyet → var | 9 | 9 | 0 | dolu | 16 | 1 |
| `avusturya-dukaligi` | Avusturya Dükalığı (Babenberg ve II. Ottokar dön | 1156-09-17 | 1276-11-21 | avusturya → var | 11 | 8 | 0 | dolu | 5 | 0 |
| `avusturya-marki` | Avusturya Markı (Babenberg Doğu Markı, Ostarrich | 0976-01-01 | 1156-09-17 | avusturya → var | 3 | 3 | 0 | dolu | 2 | 0 |
| `bavyera` | Bavyera (Dükalık → Elektörlük → Krallık) | 1506-07-08 | 1918-11-08 | var | 4 | 4 | 0 | dolu | 2 | 3 |
| `bavyera-agilolfing` | Bavyera Dükalığı (Agilolfinger) | 0555-01-01 | 0788-01-01 | var | 2 | 2 | 0 | dolu | 1 | 0 |
| `saksonya` | Saksonya (Wettin: Meissen Markgraflığı → Elektör | 1123-01-01 | 1918-11-13 | var | 9 | 9 | 0 | dolu | 5 | 12 |
| `saksonya-eski` | Eski Saksonya (Sakson Kabile Birliği) | 0300-01-01 | 0804-01-01 | var | 2 | 2 | 0 | dolu | 0 | 0 |
| `saksonya-dukaligi` | Saksonya Dükalığı (Liudolfinger–Billung–Welf, Ka | 0880-01-01 | 1180-01-01 | var | 2 | 2 | 0 | dolu | 2 | 3 |
| `saksonya-weimar` | Saxe-Weimar-Eisenach (Büyük Dükalık) | 1815-01-01 | 1920-05-01 | var | 11 | 11 | 3 | dolu | 0 | 0 |
| `pfalz` | Ren Pfalzı (Kurpfalz — Wittelsbach Elektörlüğü) | 1214-01-01 | 1803-12-31 | var | 12 | 12 | 0 | dolu | 2 | 4 |
| `hannover` | Hannover (Elektörlük → Krallık, Welf) | 1692-03-22 | 1866-10-01 | var | 13 | 13 | 3 | dolu | 1 | 2 |
| `baden` | Baden (Markgraflık → Büyük Dükalık) | 1112-01-01 | 1918-11-22 | var | 8 | 8 | 0 | dolu | 4 | 2 |
| `wurttemberg` | Württemberg (Dükalık → Krallık) | 1495-07-21 | 1918-11-30 | var | 8 | 8 | 0 | dolu | 2 | 2 |
| `alman-konfederasyonu` | Alman Konfederasyonu (Deutscher Bund) | 1815-06-08 | 1866-08-24 | var | 12 | 12 | 1 | dolu | 0 | 4 |
| `almanya-federal-cumhuriyeti-bati` | Almanya Federal Cumhuriyeti (Batı Almanya) | 1949-05-23 | 1990-10-03 | var | 10 | 10 | 0 | dolu | 32 | 2 |
| `almanya-demokratik-cumhuriyeti` | Almanya Demokratik Cumhuriyeti (Doğu Almanya) | 1949-10-07 | 1990-10-03 | var | 14 | 14 | 0 | dolu | 12 | 1 |
| `almanya-birlesik` | Almanya Federal Cumhuriyeti (birleşik) | 1990-10-03 | (süren) | var | 9 | 9 | 0 | dolu | 46 | 1 |
| `almanya-muttefik-isgali` | Almanya — Müttefik İşgal İdaresi | 1945-06-05 | 1949-10-07 | almanya → var | 6 | 6 | 4 | dolu | 41 | 1 |
| `berlin-bati` | Batı Berlin (üç Müttefik sektörü, özel statü) | 1948-12-07 | 1990-10-03 | var | 6 | 6 | 0 | dolu | 2 | 1 |
| `saar-protektorati` | Saar Protektorası (Fransa ile ekonomik birlik) | 1947-12-15 | 1957-01-01 | var | 5 | 5 | 0 | dolu | 1 | 1 |
| `saar-havzasi-mandasi` | Saar Havzası Bölgesi (Milletler Cemiyeti İdaresi | 1920-01-10 | 1935-03-01 | var | 7 | 7 | 0 | dolu | 1 | 2 |
| `hanse-birligi` | Hanse Birliği (Lübeck önderliğinde) | 1358-01-01 | 1669-01-01 | var | 5 | 5 | 0 | dolu | 0 | 0 |
| `lubeck-sehri` | Lübeck Özgür İmparatorluk Şehri | 1226-01-01 | 1937-04-01 | var | 8 | 8 | 0 | dolu | 2 | 0 |
| `hamburg-sehri` | Hamburg Özgür ve Hanse Şehri | 1510-01-01 | 1937-04-01 | var | 8 | 8 | 0 | dolu | 0 | 0 |
| `bremen-sehri` | Bremen Özgür Hanse Şehri | 1646-01-01 | 2026-12-31 | var | 8 | 8 | 0 | dolu | 2 | 0 |
| `mecklenburg` | Mecklenburg (Lordluk → Dukalık → Büyük Dukalık) | 1167-01-01 | 1918-11-01 | var | 2 | 2 | 0 | dolu | 1 | 1 |
| `mecklenburg-schwerin` | Mecklenburg-Schwerin (Büyük Dükalık) | 1815-06-17 | 1934-01-01 | var | 11 | 11 | 0 | dolu | 0 | 0 |
| `mecklenburg-strelitz` | Mecklenburg-Strelitz (Büyük Dükalık) | 1815-06-17 | 1934-01-01 | var | 11 | 11 | 0 | dolu | 0 | 0 |
| `mecklenburg-dukaligi` | Mecklenburg Dükalığı (1348-1815) | 1348-01-01 | 1815-01-01 | var | 8 | 8 | 0 | dolu | 1 | 0 |
| `nassau` | Nassau Dükalığı | 1806-08-30 | 1866-10-03 | var | 11 | 11 | 6 | dolu | 0 | 0 |
| `anhalt-dukaligi` | Anhalt Dükalığı | 1863-08-19 | 1918-11-12 | var | 8 | 8 | 0 | dolu | 0 | 0 |
| `elsass-lothringen` | Alsas-Loren İmparatorluk Bölgesi (Reichsland) | 1871-05-10 | 1918-11-11 | var | 7 | 7 | 0 | dolu | 0 | 0 |
| `ren-konfederasyonu` | Ren Konfederasyonu | 1806-07-12 | 1813-10-19 | var | 11 | 11 | 0 | dolu | 0 | 0 |
| `westfalya-krallik` | Westfalya Krallığı | 1807-08-18 | 1813-10-26 | var | 7 | 7 | 1 | bulunamadı | 0 | 0 |
| `berg-buyuk-dukaligi` | Berg Büyük Dükalığı | 1806-03-15 | 1813-11-01 | var | 8 | 8 | 0 | dolu | 0 | 0 |
| `frankfurt-serbest-sehri` | Frankfurt Serbest Şehri | 1815-07-09 | 1866-10-08 | var | 5 | 5 | 0 | dolu | 0 | 0 |
| `schleswig-holstein` | Schleswig-Holstein (Danimarka kralına bağlı duka | 1460-03-05 | 1864-10-30 | var | 4 | 4 | 0 | dolu | 6 | 2 |
| `schleswig-holstein-1848` | Schleswig-Holstein Geçici Hükûmeti | 1848-03-24 | 1851-01-15 | var | 8 | 8 | 0 | dolu | 0 | 0 |
| `bavyera-konsey-cumhuriyeti` | Bavyera Konsey (Sovyet) Cumhuriyeti | 1919-04-07 | 1919-05-03 | var | 5 | 5 | 0 | dolu | 0 | 0 |
| `teuton-devleti` | Töton Şövalyeleri Devleti (Prusya) | 1230-01-01 | 1525-04-08 | var | 17 | 14 | 0 | dolu | 6 | 3 |
| `dogu-francia` | Doğu Francia (Alman Krallığı, Sakson öncesi dahi | 0843-08-10 | 0962-02-02 | var | 5 | 5 | 0 | dolu | 21 | 1 |
| `schwaben-dukaligi` | Schwaben (Swabia) Dükalığı | 0915-01-01 | 1268-10-29 | var | 6 | 6 | 0 | dolu | 1 | 0 |
| `thuringia-landgrafligi` | Thüringen Landgraflığı (Ludowinger dönemi) | 1131-01-01 | 1247-02-17 | var | 5 | 5 | 0 | dolu | 1 | 2 |
| `magdeburg-basepiskoposlugu` | Magdeburg Başpiskoposluğu | 0968-01-01 | 1680-01-01 | var | 4 | 4 | 0 | dolu | 1 | 0 |
| `hessen-landgrafligi` | Hessen Landgraflığı | 1264-01-01 | 1567-03-31 | var | 7 | 7 | 0 | dolu | 1 | 0 |
| `braunschweig-luneburg-dukaligi` | Braunschweig-Lüneburg Dükalığı (Welf) | 1235-08-21 | 1692-03-22 | var | 4 | 4 | 0 | dolu | 3 | 1 |
| `mainz-elektorlugu` | Mainz Başpiskoposluğu Elektörlüğü (Kurmainz) | 1356-01-01 | 1803-01-01 | almanya → var | 5 | 5 | 0 | dolu | 0 | 0 |
| `koeln-elektorlugu` | Köln Başpiskoposluğu Elektörlüğü (Kurköln) | 1356-01-01 | 1801-01-01 | almanya → var | 3 | 3 | 0 | dolu | 0 | 0 |
| `nurnberg-imparatorluk-sehri` | Nürnberg Özgür İmparatorluk Şehri | 1219-01-01 | 1806-01-01 | almanya → var | 2 | 2 | 0 | dolu | 0 | 0 |
| `augsburg-imparatorluk-sehri` | Augsburg Özgür İmparatorluk Şehri | 1276-01-01 | 1806-01-01 | almanya → var | 2 | 2 | 0 | dolu | 0 | 0 |
| `pomeranya-dukaligi` | Pomeranya Dükalığı | 1121-01-01 | 1637-03-10 | var | 7 | 7 | 0 | dolu | 1 | 0 |
| `silezya-piast` | Silezya (Piast) Dükalıkları | 1138-01-01 | 1335-08-24 | var | 7 | 7 | 0 | dolu | 4 | 1 |
| `alamanlar` | Alamanlar (Alemanni) Konfederasyonu | 0213-01-01 | 0496-01-01 | var | 4 | 4 | 0 | dolu | 0 | 0 |
| `nordmark` | Kuzey Mark (Nordmark / Sakson Doğu Markı) | 0965-01-01 | 1157-01-01 | var | 2 | 2 | 0 | dolu | 0 | 0 |
| `obotrit-prensligi` | Obotritler (Abodrit) Prensliği | 0789-01-01 | 1160-01-01 | var | 2 | 2 | 0 | dolu | 1 | 1 |
| `salzburg-prens-basepiskoposlugu` | Salzburg Prens-Başpiskoposluğu | 1000-01-01 | 1803-02-25 | salzburg-baspiskoposlugu → var | 10 | 10 | 0 | dolu | 2 | 0 |
| `karintiya-dukaligi` | Karintiya Dükalığı | 1000-01-01 | 1335-05-01 | var | 8 | 8 | 0 | dolu | 1 | 0 |
| `stiriya-dukaligi` | Stiriya (Steiermark) Dükalığı (Otakar evresi) | 1180-01-01 | 1192-05-08 | var | 3 | 3 | 0 | dolu | 1 | 0 |
| `karniola-dukaligi` | Karniola Dükalığı | 1364-01-01 | 1918-10-29 | var | 8 | 8 | 0 | dolu | 0 | 0 |
| `tirol-kontlugu` | Tirol Kontluğu | 1140-01-01 | 1363-01-26 | var | 2 | 2 | 0 | dolu | 3 | 1 |
| `bohemya` | Bohemya Krallığı | 1198-01-01 | 1526-12-05 | var | 5 | 1 | 0 | bulunamadı | 19 | 1 |
| `bohemya-dukaligi` | Bohemya Dükalığı (Přemyslid) | 0873-01-01 | 1198-01-01 | bohemya → var | 5 | 5 | 0 | dolu | 4 | 0 |
| `moravya-markgraflik` | Moravya Markgraflığı | 1182-01-01 | 1918-10-28 | var | 4 | 4 | 0 | dolu | 0 | 0 |
| `kraliyet-prusyasi` | Kraliyet (Polonya) Prusyası | 1466-10-19 | 1772-09-13 | var | 4 | 4 | 0 | dolu | 0 | 0 |
| `alman-ukrayna` | Reichskommissariat Ukraine | 1941-09-01 | 1944-11-10 | var | 4 | 4 | 0 | dolu | 4 | 2 |
| `alman-dogu-afrikasi` | Alman Doğu Afrikası | 1885-02-27 | 1919-06-28 | var | 6 | 6 | 0 | dolu | 31 | 2 |
| `alman-guneybati-afrikasi` | Alman Güneybatı Afrikası | 1884-08-07 | 1915-07-09 | var | 8 | 8 | 0 | dolu | 16 | 0 |
| `alman-togo` | Alman Togolandı | 1884-07-05 | 1919-06-28 | var | 6 | 6 | 0 | dolu | 9 | 6 |
| `alman-kamerun` | Alman Kamerunu | 1884-07-12 | 1916-02-18 | var | 6 | 6 | 0 | dolu | 13 | 0 |
| `liege-piskoposlugu` | Liège Prens-Piskoposluğu | 1000-01-01 | 1795-10-01 | var | 10 | 10 | 0 | dolu | 10 | 0 |
| `trento-piskoposlugu` | Trento Prens-Piskoposluğu | 1027-05-31 | 1803-01-01 | var | 10 | 10 | 0 | dolu | 0 | 0 |
| `brixen-piskoposlugu` | Brixen (Bressanone) Prens-Piskoposluğu | 1027-01-01 | 1803-01-01 | var | 2 | 2 | 0 | dolu | 1 | 0 |
| `lihtenstayn` | Lihtenştayn Prensliği | 1719-01-23 | 2026-12-31 | var | 8 | 8 | 0 | dolu | 0 | 0 |
| `isvicre` | İsviçre Konfederasyonu | 1291-08-01 | (süren) | var | 8 | 4 | 2 | dolu | 24 | 11 |
| `danzig-serbest-sehri` | Danzig Serbest Şehri | 1920-11-15 | 1939-09-01 | var | 12 | 12 | 0 | dolu | ölçülmedi | 0 |
| `lorraine-dukaligi` | Lorraine Dükalığı | 1000-01-01 | 1766-02-23 | var | 12 | 12 | 0 | dolu | ölçülmedi | 0 |

Özet bulgular (1. bölüm):
- **Tek çatı künye:** `almanya` (962-02-02 → 1945-06-05) Kutsal Roma'yı, Alman Konfederasyonu sonrası Prusya önderliğini, 1871 İmparatorluğu'nu, Weimar'ı ve Nazi dönemini tek künyede tutuyor (ad_not: "Emre kararı 14 Ekim 2026, künye bölünmedi"). Künyede yalnız 11 gömülü madde, 7'si kaynaklı. Ayrı `Kuzey Alman Konfederasyonu (1867-71)`, `Alman İmparatorluğu`, `Weimar`, `Nazi Almanyası`, `Prusya Serbest Devleti`, `Sovyet İşgal Bölgesi`, `Avusturya İmparatorluğu / Avusturya-Macaristan` künyesi **YOK** (kimliklerde ve adlarda tarandı; yalnız `almanya-muttefik-isgali`, `almanya-federal-cumhuriyeti-bati`, `almanya-demokratik-cumhuriyeti`, `almanya-birlesik`, `berlin-bati`, `saar-*` var). `habsburg` (1282-12-27 → 1918-11-12) de tek künye (Avusturya-Macaristan 1867 ayrı değil).
- **Eksik küçük devlet künyeleri (id/ad taramasında 0 eşleşme):** Hessen-Kassel/Hessen-Darmstadt (yalnız `hessen-landgrafligi` 1264-1567), Oldenburg, Saksonya-Coburg-Gotha/Meiningen/Altenburg, Schwarzburg, Reuss, Lippe, Waldeck, Lauenburg, Braunschweig Dükalığı 1815-1918 (yalnız `braunschweig-luneburg-dukaligi` ≤1692), Hohenzollern-Sigmaringen, Kurtrier, Münster/Paderborn/Würzburg/Bamberg/Fulda/Osnabrück/Hildesheim/Passau/Regensburg/Konstanz/Strasbourg piskoposlukları, Bremen-Verden, Ostfriesland, Jülich-Kleve-Berg, Sudetenland, Doğu Prusya / Prusya Serbest Devleti, Ren Cumhuriyeti 1923, Lusatia (Lausitz).
- **Künye kaynak durumu (gömülü maddeler, kapsam 563 madde):** 525 kaynaklı, 22 "bulunamadı" (`almanya-muttefik-isgali` 4, `nassau` 6, `hannover` 3, `saksonya-weimar` 3, `helvetik-cumhuriyeti` 2, `isvicre` 2, `avusturya-cumhuriyet` 2, `alman-konfederasyonu` 1, `westfalya-krallik` 1). **Kaynaksız büyükler:** `prusya` 0/6, `macaristan-habsburg` 0/7, `habsburg` 2/14, `almanya` 7/11, `macaristan` 2/13. Künye düzeyinde `kaynak: bulunamadı`: `bohemya`, `luksemburg`, `luksemburg-hollanda-birligi`, `westfalya-krallik`, `alman-isgali-karadag`.
- **27 kapsam devletinin hiçbir yerleşimde `s:` kaydı yok** (künye var, haritada boyayan nokta yok): saksonya-eski, saksonya-weimar, alman-konfederasyonu, hanse-birligi, hamburg-sehri, mecklenburg-schwerin, mecklenburg-strelitz, nassau, anhalt-dukaligi, elsass-lothringen, ren-konfederasyonu, westfalya-krallik, berg-buyuk-dukaligi, frankfurt-serbest-sehri, schleswig-holstein-1848, bavyera-konsey-cumhuriyeti, mainz-elektorlugu, koeln-elektorlugu, nurnberg-imparatorluk-sehri, augsburg-imparatorluk-sehri, alamanlar, nordmark, karniola-dukaligi, moravya-markgraflik, kraliyet-prusyasi, trento-piskoposlugu, lihtenstayn. (Bu devletler `harita:` takma adıyla başka bir kimlik üzerinden boyanıyor olabilir — örn. mainz/koeln/nürnberg/augsburg `harita:"almanya"`; yine de adlarıyla görünür boyaları yok.)

## 2. Kronoloji (ölçüm: kapsam devletlerine etiketli + künye gömülü birleşik 983 tekil madde)

**Devlet başına birleşik madde** (ilk sıralar): almanya 269 · habsburg 89 · prusya 58 · saksonya 21 · avusturya-cumhuriyet 21 · teuton-devleti 20 · isvicre 19 · brandenburg-prusya 17 · pfalz 16 · alman-konfederasyonu 16 · hannover 15 · almanya-demokratik-cumhuriyeti 15 · almanya-federal-cumhuriyeti-bati 12 · wurttemberg 10 · baden 10 · almanya-birlesik 10 · bavyera 7 · almanya-muttefik-isgali 7 · berlin-bati 7 · elsass-lothringen 7 · bohemya 6 · hanse-birligi 5 · bavyera-konsey 5 · mainz 5 · koeln 3 · nurnberg 2 · augsburg 2 · bavyera-agilolfing 2 · saksonya-eski 2 · nordmark 2 · brixen 2.
Etiketli (yalnız dosyalardaki `devlet:`): almanya 258, habsburg 75, prusya 52, saksonya 12, avusturya-cumhuriyet 9, alman-togo 6, brandenburg-prusya 5, hansa 4, pfalz 4, alman-konfederasyonu 4, bavyera 3 (kapsam toplam 420).

**Dosya düzeyi:** `KRONOLOJI_ALMANYA` 136 madde (hepsi kaynaklı; **yıl aralığı 1338-1923**; yüzyıl: 1300:6, 1400:10, 1500:15, 1600:16, 1700:18, 1800:52, 1900:19) — 962-1337 dönemini ve 1923 sonrasını (Weimar son yılları, Nazi, işgal, BRD/DDR) **kapsamıyor**. `KRONOLOJI_HABSBURG` 117 (kaynaklı 117; 1526-1918). `KRONOLOJI_COK_HABSBURG` 9. `OLAYLAR_ALM1115B` 18. `OLAYLAR_AVMAC_*_1029` ≈61, `OLAYLAR_AVUSTURYA_MACAR_1027` 2 (Avusturya evreni).

**Yıl dağılımı (birleşik 983 madde, yüzyıl):** 900:18 · 1000:10 · 1100:39 · 1200:45 · 1300:39 · 1400:46 · 1500:48 · 1600:57 · 1700:56 · **1800:250 · 1900:359** · 2000:3.
- **1000-1499 toplam 179 madde.**
- **Boş onyıllar (900-2020 arası, hiç madde yok): 900, 940, 980, 1010, 1040, 1060, 1100, 1110, 1200, 1390, 1570, 1580, 1720, 2010.**
- **İnce onyıllar (≤6 madde) 1950-1999:** 1950:17, 1960:4, 1970:6, 1980:5, 1990:16 — BRD/DDR dönemi pratikte kronolojisiz (1950-1999 toplamı 48).
- 1910-1919: 173 madde (I. Dünya Savaşı Osmanlı bakışıyla yoğun).
- Hayalet/uyumsuz devlet etiketi (kronolojideki `devlet:` değeri `devletler.js`'te id olarak YOK): **`avusturya` 26 madde, `hansa` 4, `dini-elektorlukler` 1** (genel kronolojide ayrıca `__BOSLUK__` 77, `osmanli` 44, `OSMANLI` 1 — kapsam dışı).

**Anahtar olay sınaması** (olay başlığında regex; tüm kronoloji + künye gömülü). **0 eşleşme = YOK:**
- YOK (0): Frankfurt Parlamentosu 1848 · Birahane Darbesi 1923 · Yetkilendirme Yasası 1933 · Nürnberg Yasaları 1935 · Wannsee 1942 · 20 Temmuz 1944 suikastı · Berlin Blokajı 1948 · Élysée Antlaşması 1963 · Berlin Duvarı inşası 1961 (başlık/tarih araması 0) · Duvarın yıkılışı 1989-11-09 (0; tek eşleşme 1989-1x alman-metinsiz) · 17 Haziran 1953 ayaklanması (1953-06'da Almanya metinli madde 0) · Temmuz 1914 ültimatomu (Habsburg listesinde) · Kuzey Alman Konfederasyonu için **künye** yok (7 madde metinde geçiyor).
- Var görünüyor ama kapsam okunmadı: Canossa 1077 (7), Worms 1122/1495/1521, Altın Ferman 1356 (1), Reformasyon 1517-10-31 (1), Augsburg 1555 (7), Vestfalya 1648 (16), Austerlitz (4), Jena (3), Leipzig 1813 (7), Viyana Kongresi (26), Alman Konfederasyonu (19), Zollverein (6), Königgrätz (3), Sedan (4), Versay (18), Weimar (3), Reichstag yangını (9), Uzun Bıçaklar (1), Kristallnacht (1), Stalingrad (2), Temel Yasa 1949 (4), 1990-10-03 birleşme (1).
- Seyrek: Bismarck 1862 (5), Bismarck istifa 1890 (1), Rhineland 1936 (2), Locarno (2), Wannsee/Almanya Hindenburg dönemi seyrek.
- Habsburg tarafında LAB listesine göre (`origin/ekokuma-avusturya-1125:denetim/EKOKUMA-AVUSTURYA-KONU.md §3`, yarı ölçüm) eksik 11 olay: 1477 Maximilian-Maria evliliği, 1556 Karl V tahttan çekilme, 1741 Maria Theresia Pressburg tacı, 1743-05-12 Prag tacı, 1854 Franz Joseph-Elisabeth evliliği, 1867 Maximilian'ın kurşuna dizilişi, 1914-07-23 Sırbistan ültimatomu, 1916-11-21 I. Karl'ın tahta çıkışı + 1917 Sixtus mektupları, 1790-92 II. Leopold + 1791 Pillnitz, Kara Mustafa'nın idamı, 1938-04-10 halkoylaması. (Bu oturumda yeniden ölçülmedi.)

**Çeviri (kronoloji):** her dil için 5196 kronoloji maddesi çevrilmiş (29 dil dosyası × `ceviri_<dil>_olay_*.js`); **`KRONOLOJI_ALMANYA` 0/136, `KRONOLOJI_HABSBURG` 0/117, `KRONOLOJI_COK_HABSBURG` 0/9 çevrilmiş** (de ve en için ölçüldü). Devlet adı çevirisi: 2315/2315 kayıt (`ceviri_de_devlet.js` 2315 satır; `almanya`, `prusya`, `habsburg`, `bavyera`, `saksonya`, `hannover`, `alman-konfederasyonu`, `almanya-federal-...`, `almanya-demokratik-...`, `hanse-birligi` hepsinde var).

## 3. `s:` dönem zincirleri ve boya

- Yerleşim evreni: `girdi_listesi.GIRDI_DOSYALARI` 129 dosya, **5650 yerleşim**; `s:` dönemlerinde **1885 farklı devlet kimliği**.
- Kapsam devletlerinin toplam `s:` kaydı **722**, en az bir `s:` kaydı olan kapsam devleti 54/81 (`yerlesimler` ölçümü 81 kimlikle; Danzig ve Lorraine ölçülmedi) (27 devletin kaydı sıfır, bkz. 1. bölüm). Başlıca: almanya 291 · macaristan-habsburg 203 · avusturya (harita anahtarı) 195 · almanya-birlesik 46 · almanya-muttefik-isgali 41 · prusya 36 · habsburg-hollandasi 35 · BRD 32 · alman-dogu-afrikasi 31 · avusturya-cumhuriyet 16 · avusturya-ikinci-cumhuriyet 16 · DDR 12 · bavyera 2 · wurttemberg 2 · baden 4 · hannover 1 · saksonya 5 · pfalz 2 · schleswig-holstein 6.
- **Hayalet/boyasız kimlik (Alman kapsamında): 0.** `s:` içinde `devletler.js`'te id'si olmayan 17 kimlik var ve hepsi BOYALAR'da tanımlı `harita:` takma adı ya da şehzade kimliği: `avusturya` (195 kayıt; `habsburg`/`avusturya-dukaligi`/`avusturya-marki` `harita:"avusturya"`), isa-celebi 63, mehmed-celebi 140, suleyman-celebi 251, musa-celebi 182, sirbistan 2, atinadukaligi 4, arnavutluk 1, ceneviz 4, sardinya 7, kaffa 2, bulgaristan 3, yemen 2, hicaz 2, sovalye 1, vollayta 1, sidamo 1 — hiçbiri Almanya kapsamı değil; boyalı olduklarından hayalet değil (BOYALAR kontrolü: 17/17 var).
- Kapsam devletlerinin boya anahtarı (`harita` ya da `id`) BOYALAR'da: 81/81 var (`mainz`, `koeln`, `nurnberg`, `augsburg`, `almanya-muttefik-isgali` → `almanya`; `brandenburg-*` → `prusya`; `habsburg`, `avusturya-*` → `avusturya`).
- **Harita yoğunluğu:** Almanya kutusunda (47.2-55.0 K, 5.9-15.1 D) **yalnız 99 yerleşim**; bunların 80'inin `s:` dizisinde Alman-ilgili sahip var, 12'sinin `s:` dizisi boş, 6'sında `kur` > 1500. Kutuda `s:` dönemlerinin başlangıç yüzyılı: 1200 73 · 1800 80 · 1900 205 (ortaçağ-erken yeni çağ zinciri çok ince). Bavyera, Württemberg, Hannover, Baden gibi bölgeler 1-4 `s:` kaydıyla temsil ediliyor; sınır "en yakın petek" emilmesine güveniyor. (Değişmez 1-3 ve 8 ihlali **ölçülmedi**: `denetle.py` bu kapsamda koşturulmadı, ağır.)
- `d:`/`v:` ile Alman devleti ölçülmedi (Osmanlı alanı; kapsamda `v:` devlet kimliği 0).

## 4. Kişi (`data/kisiler.js` 288 kayıt, `data/padisahlar.js` 41 kayıt)

- `PADISAHLAR` yalnız Osmanlı padişahları (41). `KISILER` tür dağılımı: yabanci-hukumdar 169, sadrazam 25, alim 22, komutan 20, siyasi 13, yabanci-komutan 12, vezir-pasa 8, denizci 8, mimar 4, edebiyatci 4, hanedan 3.
- **Alman/Habsburg/Bohemya kişi sayısı: 8** — I. Ferdinand (1564), V. Karl/Şarlken (1558), II. Rudolf (1612), I. Leopold (1705), Maria Theresia (1780), II. Josef (1790), II. Franz/I. Franz (1835), II. Vladislav Jagellon (bohemya, 1516). Başka Alman/Prusya/Hohenzollern/Wettin/Welf/Wittelsbach kişi **0**.
- `data/kimlikler.js` EMEKLİ (canlı değil).
- **Eksik büyük figürler (KISILER'de yok; adın başka dosyada geçmesi kart olduğunu göstermez):** Kutsal Roma — I. Otto, IV. Heinrich, Friedrich I Barbarossa, II. Friedrich (Staufen), I. Rudolf, IV. Karl, Sigismund, III. Friedrich, I. Maximilian, II. Maximilian, Matthias, II. Ferdinand, III. Ferdinand, I. Joseph, VI. Karl, I. Franz Stephan, II. Leopold; elektörler (Friedrich der Weise, Moritz von Sachsen, Johann Friedrich, V. Friedrich Pfalz, Büyük Elektör Friedrich Wilhelm); reformasyon/Otuz Yıl (Luther'in kişi kartı yok, Wallenstein, Tilly, Gustav Adolf); Prusya (I. Friedrich, Friedrich Wilhelm I, **II. Friedrich (Büyük)**, Friedrich Wilhelm II/III/IV, I. Wilhelm); Alman İmparatorluğu (**Bismarck**, III. Friedrich, **II. Wilhelm**, Moltke, Bülow, Tirpitz, Ludendorff); Weimar (**Ebert**, **Hindenburg**, **Stresemann**, Brüning, Papen, Schleicher); Nazi (**Hitler**, Göring, Goebbels, Himmler, Dönitz); BRD/DDR (**Adenauer**, Erhard, **Brandt**, Schmidt, **Kohl**, Ulbricht, **Honecker**, Merkel); Habsburg 1800-1918 (Metternich, Franz Joseph, I. Karl). Adların başka dosyalarda geçme sayısı (`data/*.js`, ceviri hariç): Bismarck 28, Hitler 23, Hindenburg 10, Adenauer 2, Brandt 2, Kohl 4, Ulbricht 2, Honecker 2, Merkel 2, Stresemann 0, Ebert 0 (yalnız metin içinde; kişi kartı değil).
- **Birleştirilmemiş iş:** `origin/ekokuma-avusturya-1125` dalında `data/hukumdar_avusturya.js` + `_02` ve `data/kisi_avusturya.js` + `_02` (Maria Theresia, Metternich, veliaht Rudolf, Lorenli V. Karl, Franz Ferdinand, Elisabeth, Berchtold, Conrad, Andrássy, Kaunitz, I. Franz Joseph, II. Ferdinand, I. Leopold, VI. Karl, II. Franz ≈ 15 kayıt); dalın başlıkta kendisi "dosyalar bugün sitede YÜKLENMİYOR" diyor (yükleyici listesi altyapı işi). Dal son commit `c259230df` (25 Kasım 2026). Aynı dal ayrıca `data/ekokuma_dev_avusturya_01.js` + `_02` (toplam 28 kayıt), `denetim/EKOKUMA-AVUSTURYA-KONU.md`.

## 5. Ek okuma kartları

- **Şema/dosya ailesi:** `window.EKOKUMA*` dizileri; `data/ekokuma.js` + 84 ekokuma_*.js (toplam 85 dosya, 83 `EKOKUMA*` anahtarı, **1094 kart**); kart türü `tur`: tartisma 293, sebep-sonuc 216, antlasma 157, savas-hikayesi 131, teknik-bilimsel 69, magazin 63, kimdir 62, karsi-anlati 36, mimari 22, dis-yankilar 17, edebiyat 9, aile-kunyesi 4, bu-ulke-neden-var 4, sok-haberler 4, menkibeler 2, kahramanlik 2, ... Kart alanları `id, tur, kisa, sebep/sonuc…`, bağ `olay: "gün|başlık parçası"` (madde evreninde aranır). Yükleyici: `js/app.js` `_EKOKUMA_DOSYA_ADLARI` (yeni dosya buraya yazılmazsa sitede yüklenmez); `ekokuma_gorsel_madde` ayrı (`data/gorsel_madde.js`).
- **Alman konulu mevcut kart:** `id/kısa/başlık` alanında Alman/Almanya/Prusya/Habsburg/Kutsal Roma/Bismarck/Hitler/Nazi/Weimar/Otuz Yıl/Vestfalya/Brandenburg/Bavyera/Saksonya geçen **55 kart** (gevşek ölçüt — ilk 600 karakterde Alman-ilgili sözcük: **153 kart**). Hemen hepsi Osmanlı-Habsburg/Prusya/Alman ittifakı bağlamlı (antlaşma kartları 1533/1547/1562/1790/1914/1919, ihtilal-prusya-etkisi, alman-imtiyazi-1888, Goeben-Breslau vb.). **Almanya merkezli (Osmanlı bağı olmayan) kart ≈ 3-5** (dunya-otuz-yil-savaslari-vestfalya, avusturya-prens-eugen-hafiza, dunya3-prens-eugen-kimdir, bakis-avusturya); bu son sınıflama otomatik ölçütle, elle okunmadan yapıldı. `ekokuma_avusturya.js` 3 kart (Eugen hafızası, 1683-1718 askerî geri kalış, 1736-39 savaşı).
- **Roma programı:** ana dalda Roma ek okuma dosyası **yok** (`ekokuma_roma*` yok). Dallarda (hepsi `origin/main`e GİRMEMİŞ): `roma-R3-1208-ekokuma` → `data/ekokuma_bizans_r3.js`; `roma-R4-1208-ekokuma` → `data/ekokuma_bizans_r4.js`; `roma-R3R4-1208-ekokuma2` → `data/ekokuma_bizans_2.js`; `roma-Rek-1208` → `data/ekokuma_roma_r1r2.js` + `data/gorsel_madde_roma_r1r2.js`. Şema tek-kaynağı `origin/roma-bagla-1208:denetim/ROMA-SEMA-1208.md` (kronoloji alanları `t,gun,devlet,taraflar,b,tur,onem,bolge_onem,dunya,kapsam,etiket,yer,yer_id,d,kaynak,kesinlik,ic_not_*`; `kimlik` yazılmaz, bağlamada `node arac/kronoloji_kimlik.js ver --yaz`; kişi `kisiler.js` şeması; savaş `savaslar.js` şeması).
- **Devlet ek okuma dalları** (şartname `origin/ekokuma-sartname-1125:denetim/EKOKUMA-DEVLETLER-SARTNAME-1125.md`): ceneviz, cin, hindistan, hollanda, ingiltere, iran, ispanya, isvec, japonya, kademe2, lehistan, macaristan, misir, papalik, portekiz, rusya, venedik, **avusturya** — **Almanya/Prusya/Bavyera/Alman İmparatorluğu için dal YOK**. `ekokuma-avusturya-1125` birleştirilmemiş (bkz. 4. bölüm; 68 konu adayı, 28 yazılmış kayıt).

## 6. Savaşlar (`data/savaslar.js` + `savaslar_ok104.js`)

- `SAVASLAR` 168 + `SAVASLAR_OK104` 1 = toplam 169 kayıt (Osmanlı-merkezli muharebe/kuşatma, `taraf:[...]` listesi); `SERILER` 16 (ic, bizans, hacli, venedik, memluk, safevi, habsburg, lehistan, rus, yunan, vehhabi, misir, italya, balkan, cihan, istiklal); `ANTLASMALAR` 42; `SAVAS_KUNYE_1/2/3` 29/25/150.
- **Habsburg karşılı savaş: 20** (Güns 1532, Eğri 1552, Haçova 1596, Kanije 1600/1601, Uyvar 1663, Sen Gotar 1664, I.-II. Viyana 1529/1683, Parkan 1683, Harşan 1687, Salankamen 1691, Lugoş 1695, Ulaş 1696, Zenta 1697, Varadin 1716, Belgrad 1717, Banaluka 1737, Hisarcık 1739, Akkâ 1840 [habsburg tarafta]); **Almanya/Prusya `taraf` taşıyan savaş: 0** (I. Dünya Savaşı ittifakı için bile). Antlaşmalardan Alman/Habsburg ilgili 7: Zitvatorok, Vasvar, Pasarofça, Belgrad 1739, Ziştovi, Londra 1840, Berlin 1878.
- Kronolojide `tur:"savas"` taşıyan Almanya-kapsam maddesi 114; "savaş/muharebe/kuşatma" geçen başlıklar + Alman metni 86.
- **Haritada savaş olarak eksik (harita savaş katmanı Alman-merkezli sıfır):** Otuz Yıl Savaşları (Beyaz Dağ 1620, Breitenfeld 1631, Lützen 1632, Nördlingen 1634 …), Yedi Yıl Savaşları (Rossbach, Leuthen, Kunersdorf 1757-59), Silezya savaşları, Napolyon dönemi Almanya (Ulm, Austerlitz 1805, Jena-Auerstedt 1806, Wagram 1809, Leipzig 1813), 1864 Düppel, **1866 Königgrätz**, **1870-71 Sedan/Metz/Paris**, I. Dünya Savaşı Batı-Doğu cepheleri (Marne, Tannenberg, Verdun, Somme, 1918 Bahar Taarruzu), II. Dünya Savaşı (Polonya 1939, Fransa 1940, Barbarossa, Stalingrad, Normandiya, Bulge, Berlin).

## 7. BOŞLUK LİSTESİ — Emre'nin sırası: ① kronoloji tamlığı/doğruluğu ② harita uyumu ③ ek okuma ④ çeviri

Öneri dal parçası = küçük parti; her parti sonunda `paketle` + `surum_damgala` + KASA push kapısı (tek elden). Dosya kilidi: aynı kronoloji dosyasına iki parti yazmaz → her parti kendi `data/kronoloji_alman_<parça>.js` (ad alanı `KRONOLOJI_ALMAN_<PARÇA>`, `index.html`e satır) dosyasını yazar. Kural hatırlatma: gün yaz, `kaynak:` akademik (TDV ilk, NDB/ADB/Britannica akademik girdisi, birincil belge neşri); Vikipedi tek dayanak olamaz.

| # | Öncelik | Boşluk (ölçüm) | Önerilen parça |
|---|---|---|---|
| 1 | ① | 962-1337 Kutsal Roma omurgası: `KRONOLOJI_ALMANYA` 1338'de başlıyor; birleşik kapsamda 900-1299 arası 112 madde, boş onyıllar 940, 980, 1010, 1040, 1060, 1100, 1110, 1200 (962 Otto, Salian, Canossa, Worms 1122, Staufer, 1250 sonrası Interregnum, 1273 Rudolf) | **Almanya-A1** `kronoloji_alman_962_1337.js` |
| 2 | ① | 1338-1517: Luxemburg/Habsburg yükselişi, Hus savaşları, Konstanz Konsili, 1390 boş onyıl, Worms Reichstag 1495, Maximilian I | **Almanya-A2** `kronoloji_alman_1338_1517.js` |
| 3 | ① | 1517-1648 Reformasyon + Otuz Yıl Savaşları gün gün; 1570/1580 boş onyıl; Schmalkalden, Augsburg 1555 (var görünüyor), Beyaz Dağ/Breitenfeld/Lützen/Nördlingen, Vestfalya detayı | **Almanya-A3** `kronoloji_alman_1517_1648.js` |
| 4 | ① | 1648-1815: Brandenburg-Prusya yükselişi (Büyük Elektör, 1701), Yedi Yıl, 1720-29 boş onyıl, Silezya savaşları, Napolyon Almanya'sı (Ren Konf., Tilsit 1807, Prusya reformları, 1813) | **Almanya-A4** `kronoloji_alman_1648_1815.js` |
| 5 | ① | 1815-1871 birleşme: Frankfurt Parlamentosu 1848 (0 eşleşme), Olmütz 1850, Erfurt Birliği, Kuzey Alman Konf. 1867 (künye yok), Danimarka 1864, Ems 1870, 1871 Versailles (4 görünüyor) | **Almanya-A5** `kronoloji_alman_1815_1871.js` |
| 6 | ① | 1871-1918 Kaiserreich: Kulturkampf, Sosyalist Yasası 1878, Marokko krizleri, Herero 1904, filo yasaları, Temmuz Krizi, Alman cepheleri (Marne, Tannenberg, Verdun, Somme, Jutland), 1918 | **Almanya-A6** `kronoloji_alman_1871_1918.js` |
| 7 | ① | Weimar 1918-33: Birahane Darbesi 1923 (0), Kapp 1920, Dawes/Young, Rentenmark, Hindenburg seçimi, 1933'e geçiş (`KRONOLOJI_ALMANYA` 1923'te bitiyor; 1920'ler 16, 1930'lar 6 madde) | **Almanya-A7** `kronoloji_alman_weimar.js` |
| 8 | ① | Nazi 1933-45: Yetkilendirme (0), Nürnberg Yasaları (0), Wannsee (0), 20 Temmuz (0) + Anschluss/Sudeten/Polonya/Fransa/Barbarossa/Stalingrad/Normandiya/Berlin gün maddeleri | **Almanya-A8** `kronoloji_alman_nazi.js` |
| 9 | ① | 1945-1990+: Berlin Blokajı (0), 17 Haziran 1953 (0), Duvar 1961 (0), Duvarın yıkılışı 1989 (0), Élysée 1963 (0); 1950-99 toplam 48 madde, onyıllık 1960:4, 1970:6, 1980:5; Potsdam/işgal bölgeleri, BRD/DDR kuruluşu, NATO/Varşova, Temel Antlaşma 1972, 2+4 | **Almanya-A9** `kronoloji_alman_1945_2000.js` |
| 10 | ① | Habsburg kronoloji boşlukları (LAB listesi 11 olay, §2) + Avusturya-Macaristan 1867 yapısı | **Almanya-A10** `kronoloji_alman_habsburg_ek.js` (LAB dalı `ekokuma-avusturya-1125` §3 temel) |
| 11 | ① | Künye-düzeyi kaynak onarımı: `prusya` 0/6, `macaristan-habsburg` 0/7, `habsburg` 2/14, `almanya` 7/11 kaynaklı; 22 "bulunamadı" madde (nassau 6, almanya-muttefik-isgali 4, hannover 3, saksonya-weimar 3 …); künye `kaynak: bulunamadı` 5 devlet | **Almanya-A11** künye kaynak turu (yalnız `devletler.js` gömülü kaynakları) |
| 12 | ① | Hayalet devlet etiketleri: kronolojide `avusturya` 26, `hansa` 4, `dini-elektorlukler` 1 madde; `devletler.js`'te id yok (yer: `KRONOLOJI_*` dosyaları) → `habsburg` / `hanse-birligi` / `almanya`ya taşı | **Almanya-A12** etiket onarımı (küçük, mekanik) |
| 13 | ① | İnce künye kronolojileri (≤3 etiketsiz/gömülü madde): nurnberg 2, augsburg 2, koeln 3, mainz 5, tirol 3, brixen 2, nordmark 2, obotrit 3, mecklenburg 3, brandenburg-markgraflik 3, bavyera-agilolfing 2, saksonya-eski 2, avusturya-marki 3; bavyera yalnız 7 | **Almanya-A13** küçük devletler kronolojisi (Bavyera/Saksonya/Hannover/Württemberg/Baden/Pfalz/Hessen/Thüringen) |
| 14 | ② | Eksik künyeler: Kuzey Alman Konfederasyonu 1867-71, Prusya Serbest Devleti, Sovyet İşgal Bölgesi (SBZ), Danzig/Doğu Prusya statüleri, Avusturya İmparatorluğu 1804/Avusturya-Macaristan 1867, Ren Cumhuriyeti 1923. **Karar bekler:** `almanya` künyesinin (962-1945) bölünmesi — ad_not: Emre 14 Ekim 2026 "bölünmedi"; Weimar/Nazi/Kaiserreich ayrı künye mi? | **Almanya-H1** (önce Emre'ye karar sorusu) |
| 15 | ② | Eksik küçük devlet künyeleri (tarama 0): Hessen-Kassel/Darmstadt, Oldenburg, Sachsen-Coburg/Meiningen/Altenburg, Schwarzburg, Reuss, Lippe, Waldeck, Lauenburg, Braunschweig 1815-1918, Hohenzollern-Sigmaringen, Ostfriesland, Jülich-Kleve-Berg, Lausitz | **Almanya-H2** künye + boya (`BOYALAR` motor tuzu: motor dondurma — `renkler.py`a dokunmak HAVVA koşusuyla koordineli) |
| 16 | ② | Prens-piskoposluklar/imparatorluk şehirleri: Trier, Münster, Paderborn, Würzburg, Bamberg, Fulda, Osnabrück, Hildesheim, Passau, Regensburg, Konstanz, Strasbourg; Nürnberg/Augsburg/Köln/Mainz künyesi var ama `s:` 0 | **Almanya-H3** |
| 17 | ② | Yerleşim yoğunluğu: Almanya kutusunda 99 yerleşim; 12'sinin `s:` boş; Bavyera 2, Württemberg 2, Baden 4, Hannover 1, Pfalz 2 `s:` kaydı; Hansa/imparatorluk şehirleri 0 → nokta ekle (mükerrer tara: ad + 3 km) | **Almanya-H4** `yerlesimler_almanya_*.js` (yeni dosya `girdi_listesi`ne eklenmeli — tuz değişimi! KASA/HAVVA onayı, "Yerleşim ekleme" kuralı) |
| 18 | ② | Alman Konfederasyonu 1815-66 `s:` 0; 1866 ilhakları (Hannover, Kurhessen, Nassau, Frankfurt, Schleswig-Holstein), 1871 Elsass-Lothringen: zincir + Değişmez 2 (kırılmanın ±30 gün kronoloji maddesi) | **Almanya-H5** |
| 19 | ② | 1919-1949 sınır zinciri: Versay kayıpları, Danzig/Saar/Memel, Sudeten/Anschluss/Çek protektora, Doğu Prusya, Oder-Neisse 1945, işgal bölgeleri (SBZ/Fransız/İngiliz/ABD) → BRD/DDR | **Almanya-H6** |
| 20 | ①/③ | Kişi: Alman kapsamında 8 kişi (hepsi Habsburg/Bohemya). Hükümdar listesi (Kutsal Roma, elektörler, Prusya kralları, Alman imparatorları) + `ekokuma-avusturya-1125` kişi dosyalarını (≈15 kayıt) birleştir | **Almanya-K1** `kisiler_alman_hukumdar.js` |
| 21 | ①/③ | Kişi 1862-2000: Bismarck, II. Wilhelm, Hindenburg, Ebert, Stresemann, Hitler, Göring, Goebbels, Himmler, Dönitz, Adenauer, Brandt, Kohl, Ulbricht, Honecker, Merkel | **Almanya-K2** `kisiler_alman_modern.js` |
| 22 | ②/① | Savaş katmanı: Alman/Prusya `taraf` 0; Otuz Yıl, Yedi Yıl, Napolyon, 1864, 1866, 1870-71, I. ve II. Dünya cepheleri (§6) — `SAVASLAR` şemasında (`taraf:["almanya",...]`), `taraf_metin`, `seri:"alman"` önerisi | **Almanya-S1** (S1a 1618-1815, S1b 1864-71, S1c 1914-18, S1d 1939-45) |
| 23 | ③ | `ekokuma-avusturya-1125` birleştirme + yükleyici (`_EKOKUMA_DOSYA_ADLARI`) + 28 kayıt/68 konu devam; Roma dalları gibi bekleyen birleşmemiş dallar KASA'ya bildirilir | **Almanya-E1** |
| 24 | ③ | Almanya/Prusya/Alman İmparatorluğu/Nazi/Weimar/DDR için ek okuma dalı **yok**; Almanya merkezli kart ≈ 3-5; konu listesi (şartname `ekokuma-sartname-1125`) → ilk 40 konu (Reformasyon efsaneleri, Bismarck, Versay "suçluluk maddesi", 1923 enflasyon, Wannsee, Stunde Null, DDR/BRD karşılaştırması …) | **Almanya-E2** `ekokuma_alman_*.js` |
| 25 | ④ | Çeviri: `KRONOLOJI_ALMANYA`/`HABSBURG`/`COK_HABSBURG` 0/262 çevrili (de/en ölçüldü; 29 dil); yeni yazılan Alman maddeleri `arac/ceviri.py`yle toplu çevrilir (kronoloji bitince, mesai dışı, ağır) | **Almanya-C1** (A1-A13 inişinden sonra) |

Özet sayılar: kapsam devlet kaydı 83 (+ Danzig, Lorraine); künye gömülü kronoloji 563 madde (525 kaynaklı, 22 "bulunamadı"); birleşik tekil 983 madde (boş onyıl 14); `s:` kaydı 722; Alman kişi 8; Almanya-merkezli ek okuma ≈ 3-5 (1094 kartta); Alman `taraf`lı savaş 0.

Ölçülemedi / okunmadı: `denetle.py` (değişmezler) bu kapsam için koşturulmadı; Değişmez 2/3/8 Alman bölgesi durumu **ölçülemedi**. Alman kutusu sınırları kaba dikdörtgen (Avusturya/Prusya doğusu/Polonya-Silezya/Elsass kısmen dışarıda; Königsberg, Breslau, Danzig, Strasbourg kutuda değil). Ek okuma "Almanya-merkezli" sayısı otomatik ölçütle. Kronoloji olay sınamasında regex gürültüsü var; "var görünüyor" satırlarının kapsam/gün/kaynak doğruluğu bu envanterde denetlenmedi. Kaynak alanlarının içeriği (slug'ların TDV'de doğrulanması) denetlenmedi.
