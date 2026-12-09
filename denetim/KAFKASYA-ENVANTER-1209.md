# KAFKASYA — SALT-OKUMA ENVANTERİ (9 Aralık 2026)

**Taban:** `origin/main` @ `afe4329aa` (dal `kafkasya-envanter-1209`). Hiçbir data dosyası değişmedi; denetle/paketle/koşu/push_kapisi yok. Ölçüm: scratchpad `k1.js` (node+vm, `data/*.js`, `paket_*` hariç). 283 dosya `vm`de yüklenemedi (DOM ister; memluk envanteriyle aynı sınır) → bunlardaki Kafkas verisi sayıya girmeyebilir (alt sınır). Denetle yok → Değişmez 2/3/8 **ölçülemedi**.
**Mükerrer kontrol (`git ls-remote origin`, 9 Ara):** `gurcistan*/ermenistan*/kafkas*/azerbaycan*/sirvan*` dalı **YOK**; envanter dalları: almanya, altinorda-kirim, babur-delhi, fransa, habesistan, iran, memluk, polonya, timurlular, venedik. İran envanteri Safevî/Akkoyunlu/Karakoyunlu'yu kapsar → burada kapsam dışı. **Eski çalışma var (tekrarlama, oku):** `denetim/GURCU-KRALLIKLARI-1113.md` (186 sat.), `KRONO-KAFKAS-0929*.md`, `KAFKAS-ARA-KATMAN-1006.md`, `KASA-ERMENISTAN-1921-1005.md`, `ARASTIRMA-GURCU-0912.md`, `BULGU-GURCISTAN-0034.md`. `CELISKI-DEFTERI.md` önce okunmalı.

Yöntem: Kafkas kümesi = `bolge:"kafkasya"` ∪ kimlik adı Kafkas anahtar sözcüğü (62 künye; Liberya/Edo/Küba/İspanyol-Florida kimlik regex gürültüsü elendi). "Kron." = `devlet/devletler/taraflar` ya da künye-gömülü `kronoloji:` ile bu kimliklerden birini taşıyan tekil (kimlik/`t|b`) madde.

## 1. Künyeler (`data/devletler.js`, ölçüldü; BOYALAR = `arac/renkler.py` metin taraması)
Toplam **62** Kafkas-kümesi künyesi; **hayalet kimlik 0** (62/62 BOYALAR'da; `s:` içinde künyesiz Kafkas `d:` kimliği 0). `harita:` dolu yalnız **4**: `gurcistan`, `kilikya-ermeni`, `transkafkasya`, `cerkez` (+`kuba-hanligi`); ötekiler boya `id`ye düşer.

| Grup | Künyeler (f → t) | Gömülü kron. | `s:` kaydı |
|---|---|---|---|
| Gürcü ana | `gurcistan` 1008-01-01→1801-09-24 | 12 | 58 |
| Gürcü kolları | `kartli-kralligi` 1484→1801-09-24 · `kaheti-kralligi` 1492→1762 · `imereti` 1490→1810-03-04 · `samtshe-atabegligi` 1268→1578-08-09 · `megrelya-prensligi` 1555→1857 · `guria-prensligi` 1508→1829 · `svaneti` 1463→1858 · `abhazya-prensligi` 1463→1864 | 10·12·8·6·11·4·5·9 | 4·3·5·1·1·**0**·**0**·**0** |
| Erken Gürcü | `iberya-kartli` -0301→0580 · `abhazya-krallik` 0786→1008 · `orta-gurcistan-bagrati` 0888→1008 · `kaheti-hereti-kralligi` 1010→1104 · `tiflis-emirligi` 0650→1122 | 2·2·2·4·9 | 1·1·0·0·2 |
| Ermeni | `ani-bagratli-kralligi` 0885-06-18→1045 · `kars-vanand` 0962→1064 · `lori` 0982→1101 · `vaspurakan` 0908→1021 · `sunik` 0970→1170 · `kilikya-ermeni` 1199-01-06→1375-04-14 · `malatya-ermeni-beyligi` · `arsakuni/artaksiad/yervantuni` (antik) | 9·6·7·6·4·5·2·5/6/4 | 2·2·1·**0**·1·19·2·1/1/0 |
| Azerbaycan/Şirvan | `sirvansah` 0799-02-12→1538-10-01 · `sacogullari` 0889→0929 · `seddadiler-gence/-ani` · `derbent-hasimi` · 10 hanlık (`karabag, gence, seki, baku, derbent, nahcivan, sirvan, talis, kuba, revan` 1736-47→1804-28) | 7·15·4/5·13·4-12 | 40·2·1/2·**0**·1-6 |
| Dağıstan/Kuzey | `kumuk-samhalligi` 1578→1726 · `kafkas-imamligi` 1828→1859-09-06 · `kabartay` 1281→1774 · `cerkez` 1281→1864 · `alania-krallik` · `avar` (Kağanlık) · `ickerya` 1991→2000 | 4·8·2·4·5·?·7 | 1·**0**·2·13·0·?·4 |
| 1918-22 / 1991+ | `transkafkasya` 1917→1918 (56 s:) · `gurcistan/ermenistan/azerbaycan-dem.-cum.` · `cenub-i-garbi-kafkas` · `zakafkasya-sfsc` · 3 cumhuriyet (1991→) · `guney-osetya` · `daglik-karabag` | 6-12 | 1-33 |

Tespitler: ① **Künye aşımı (`s:` f<künye f / t>künye t): toplam 1** (`ermenistan-demokratik-cumhuriyeti`); sınıflandırma yapılmadı. ② `s:` kaydı **0** olan künye: guria, svaneti, abhazya-prensligi, kafkas-imamligi, derbent-hasimi, vaspurakan, alania, orta-gurcistan → haritada boyanmaz (yerleşim noktası yok ya da bu kimlikle yazılmamış; **ölçülmedi**: nokta başka kimlikle mi boyanıyor). ③ `gurcistan` t=1801-09-24 ile `kartli-kralligi` t aynı; Kartli-Kaheti birleşmesi 1762 künyesi yok (Kartli künyesi adında). ④ **Künyesi bulunamayan** (devletler.js grep): Avar Hanlığı, Gazi-Kumuh Hanlığı, Karakaytak Uts'miliği, Safevî Revan/Şirvan/Gence beylerbeyilikleri (Safevî içinde), Osmanlı Çıldır Eyaleti (Osmanlı alanı), Ermeni melikleri (Karabağ/Hamse), Şirvan Hanlığı sonrası Kaçar yapıları. ⑤ Karakoyunlu/Akkoyunlu/Safevî/İlhanlı/Timurlu → İran-Timurlu envanterlerinde.

## 2. Kronoloji (`data/kronoloji*/olaylar*/künye-gömülü`; taban `origin/main`)
| Ölçüm | Sayı |
|---|---|
| Kron. (62 kimlik, tekil, `paket_*` hariç) | **649** (günlü, `-01-01` olmayan 281; `YYYY-01-01` 368; **kaynaksız 36**) |
| En çok: `gurcistan` 58 · `kilikya-ermeni` 45 · `sacogullari` 30 · `ani-bagratli` 25 · `seddadiler-gence` 25 · `kartli` 21 · `sirvansah` **20** · `arsakuni` 20 · `ermenistan-dem.` 18 · `derbent-hasimi` 17 · `revan-hanligi` 15 · `transkafkasya` 15 | |
| Dosya (ilk): `kronoloji_cok_ms1_1000_ortadogu` 54 · `kronoloji_cok_once1281_anadolu` 51 · `kronoloji_anadolu` 27 · `kronoloji_cok_gurcistan` 25 · `kronoloji_sinir_komsu` 24 · künye-gömülü (sacogullari 15, derbent 13, gurcistan 12...) | |
| Etiketsiz (kimliksiz) dosya | `kronoloji_gurcistan.js` **45 madde, yalnız 1'i `devlet:` taşıyor** (645-1921, üst başlık: Tiflis fethi, Rustaveli, matbaa); `olaylar_ortacag_anadolu_kafkasya.js` 120 madde **0 devletli** (Anadolu-Kafkasya) → devlet-bazlı sayıma girmez, ayrı sayıldı. `kronoloji_cok_ermeni` 13/13, `kronoloji_cok_gurcistan` 35/35 etiketli |

50 yıllık yoğunluk (800-1923, 649 maddenin 800+ olanı): 800:14 · 850:20 · 900:34 · 950:25 · **1000:38** · 1050:28 · 1100:16 · 1150:14 · 1200:22 · 1250:19 · **1300:11 · 1350:6 · 1400:2 · 1450:8** · 1500:11 · 1550:20 · **1600:9 · 1650:2** · 1700:19 · 1750:52 · 1800:78 · 1850:13 · 1900:84.
Boşluklar: **1350-1450 (Timur istilaları 1386-1403, Karakoyunlu/Akkoyunlu, Gürcü birleşik krallığın dağılması 1490)** ve **1600-1700 (Şah Abbas'ın Kaheti-Kartli politikası, Amasya 1555 sonrası Osmanlı-Safevî bölüşümü, 1639 Kasr-ı Şirin)** neredeyse boş; **1850-1900 (Rus idaresi, Kafkas Savaşı sonu 1864, Çerkes sürgünü)** 13. Altın çağ (IV. David 1089-1125, III. Giorgi, Tamar 1184-1213) 1100-1250 aralığında 16+14+22; Tamar dönemi düşük.
Değişmez 2 (kırılma ±30 gün maddesi): **ölçülemedi** (denetle yok; Kafkas yerleşim `s:` kırılmaları 187 kayıt, madde eşlemesi yapılmadı).

## 3. Kişiler (`data/kisiler*.js` + `padisahlar.js`; ad regex; 594 kişi içinde)
Kafkas **hanedan/hükümdar kartı: 0** (`devlet:"gurcistan|kartli|kilikya-ermeni|sirvansah|ani-bagratli|..."` taşıyan kayıt yok). Aşağıdakilerin hepsi **YOK** (kisiler*: yalnız Bizans/Roma/Trabzon kayıtları; "Leon/Tamar" eşleşmeleri Bizans):
IV. David (Aghmashenebeli), Kraliçe Tamar, III. Giorgi, Rustaveli/Şota, II. Erekle (Heraklius), I. Bagrat, V. Bagrat/Parlak Giorgi, Vahtang VI, Aşot III/Gagik I (Bagratuni), II. Leon/Levon (Kilikya), Hetum I, III. Tigran, Şirvanşah I. İbrahim, Şeyh Şamil, Mesrop Maştots. Kronoloji metninde adı geçenler: Tamar 38, Bagrat 98, Erekle 14, IV. David 19, Gagik 11, Aşot 8, Hetum/Hayton 18, Şirvanşah 28, Şamil 3, Rustaveli 2 dosya (tarama; kart değil).

## 4. Yerler (`s:`'li yerleşim, `data/yerlesimler*`; 10240 yerleşimden 187'inde Kafkas `d:` kimliği)
**Var:** Tiflis, Kutaisi, Batum, Ani, Revan, Gence, Bakü, Şamahı, Derbend, Sohum, Kars, Ahıska, Mtsketa, Ardahan, Nahçıvan, Eçmiyadzin, Tarsus, Tebriz, Şeki (Nuha), Poti (Faş Kalesi), Vladikavkaz, Grozni, Şuşa, Lori. **YOK (varyant da yok):** Dvin, Mahaçkale/Temirhan-Şura, Gimry/Dargo/Veden (Şamil imamlığı merkezleri), Lankaran. Kronolojinin `yer_id:` ile bağladığı küme: Tiflis, Kutaisi, Batum, Ahıska, Sohum, Zagem, Ahılkelek, Hulo, Ardahan, Kars, Revan, Gence, Nahçıvan, Erzurum. Didgori, Gori `yer_id:""` + `kapsam_genis:true`. Sis (Kilikya başkenti) tam eşleşme **yok** (Sisam/Sisak/Sisophon eşleşmesi alakasız); ölçüm adıyla yapıldı, varyant (Kozan/Sis) elle bakılmalı.

## 5. Ek okuma (`data/ekokuma*.js`, 92 dosya)
Başlıklı kayıtlardan Kafkas anahtar sözcüğü taşıyan: **~25 satır** (Kafkasya/Gürcistan/Ermeni/Şirvan/Çerkes/Şamil/Karabağ; Osmanlı-Rus/Kırım bağlamında; **tahmin**, regex ölçümü). Müstakil Gürcü Altın Çağı, Kilikya Ermeni Krallığı, Şirvanşahlar, Kafkas Savaşı/Şamil, Çerkes sürgünü, Timur-Gürcistan, Safevî-Osmanlı bölüşümü kartı **bulunamadı** (başlık taraması; içerik okunmadı).

## ÖNERİLEN İŞ PLANI
Kaynak: TDV [Gürcistan, Kafkasya, Ermeniler/Kilikya, Şirvanşahlar, Tiflis, Şamil, Revan, Çerkesler], EI² [Gurdjī, Shīrwān Shāh, Arminiya], Treccani, Encyclopaedia Iranica [Georgia, Šervān-šāh, Armenia]; hakemli dergi (Suny *The Making of the Georgian Nation*, Toumanoff, Rapp *Georgia in the Middle Ages*); Britannica/Vikipedi değil. Önce `CELISKI-DEFTERI.md` + `GURCU-KRALLIKLARI-1113.md` + `KRONO-KAFKAS-0929.md` oku.
- **G1 kronoloji:** (a) `kronoloji_gurcistan.js` 45 maddeye `devlet:`/`devletler` etiketi (1/45 → 45/45); (b) boşluklar 1350-1450 (Timur 1386-1403, Altın Çağ sonu, 1490 üç krallık) ve 1600-1700 (Şah Abbas, 1639), 1850-1900 (1864 Çerkes sürgünü, Kafkas Savaşı); (c) 36 kaynaksız + 368 `-01-01` maddede gün teyidi (Hicrî/Jülyen kuralı); (d) `olaylar_ortacag_anadolu_kafkasya` 120 madde devletsiz → etiket.
- **G2 harita/yerleşim:** `s:` 0 olan 8 künye için nokta var mı; künye aşımı 1 kayıt (Ermenistan DC) sınıflandır; Dvin, Gimry/Dargo/Veden, Mahaçkale, Lankaran (+Sis) ekle (mükerrer 3 km taraması); Avar/Gazi-Kumuh hanlıkları, Safevî beylerbeyilikleri künye kararı; Kartli-Kaheti 1762 birleşmesi künye/zincir kararı (`t` çakışmasıyla birlikte).
- **G3 kişi:** ≥15 kart (IV. David, Tamar, III. Giorgi, II. Erekle, Rustaveli, Bagrat/Gagik/Aşot, II. Leon, Hetum, I. İbrahim, Şamil, Mesrop).
- **G4 yer-olay:** Gürcü dönüm noktaları (Didgori 1121-08-12, 1801-09-24, 1555/1639 bölüşüm) olay↔yer bağı; `yer_id:""` işaretlileri.
- **G5 ek okuma:** ≥8 kart: Gürcü Altın Çağı, Kilikya Ermeni Krallığı, Şirvanşahlar, Timur ve Gürcistan, Safevî-Osmanlı Kafkasya bölüşümü, Kafkas Savaşı/Şamil, Çerkes sürgünü, Karabağ/Hanlıklar.
- Sıra (tahmin): G1(a,d) → G2 → G3 → G1(b) → G4/G5.
