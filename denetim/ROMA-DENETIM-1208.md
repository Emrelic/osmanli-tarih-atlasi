# ROMA DENETİMİ — 8 Aralık 2026 (LAB, bağımsız göz)

Bu denetim `origin/roma-*` dallarının veri dosyalarına bakar. Dallara dokunulmadı.
Ölçülen anlık kopya `denetim/ROMA-DENETIM-1208/mekanik.json` → `surum` alanındadır
(26 dosya, 12 dal, 448 kayıt). Dallar hâlâ yazılıyor; sayılar bu kopyanın fotoğrafıdır.

Yeniden koşturmak için:
`py arac/roma_cek.py <klasör>` ve ardından `node arac/roma_denetle.mjs <klasör>`
Salt okur, ağa çıkmaz, yaklaşık 1 dakika sürer.

## Parti 1 — mekanik denetim (şema, tarih, kimlik, mükerrer)

| # | Bulgu | Ölçüm | Etki | Düzeltme | Dal |
|---|---|---|---|---|---|
| 1 | **Ana veriyle mükerrer olay** (gerçek eşleşmeler elle ayıklandı) | 5 madde. r3a#37 "Sâsânîler Mısır'ı işgal etti" 619 ↔ m-001971 ve m-001972 (ana veride zaten iki kez) · r3c#4 Malatya 934 ↔ m-003600 · r3c#30 Kayseri 1067 ↔ m-004712 · r3c#34 Süleyman Şah İznik 1078 ↔ m-004846 · iznik#19 II. Theodoros taç 1254-12-25 ↔ m-007215 1254-11-03 (biri tahta çıkış, öteki taç giyme; aynı anlatıda iki gün) | yüksek (Değişmez 2'de çift madde, haritada yinelenen olay) | küçük: birleştirmede eşle ya da sil | R3-a, R3-c, R5 |
| 2 | **Parçalar arası mükerrer** | 2 kayıt. Olay: r3b#28 "III. Mikhail öldürüldü; I. Basileios" **0867-09-23** ↔ r3c#0 aynı olay **867-01-01** (iki parça, iki ayrı gün). Savaş: R4-savas#9 ↔ R5-iznik savaş#4, 1261-07-25 İstanbul'un geri alınışı | yüksek | küçük | R3-b/R3-c · R4-savas/R5 |
| 3 | **Bozuk tarih biçimi** | r3c dosyasında 18 madde 3 haneli yıl taşıyor (`867-01-01`, `978-06-19` …). Ana veri 4 hane ister (`0867-…`). Sıralamada ve `gunIdx`te yanlış yere düşerler | yüksek | küçük (mekanik dolgu) | R3-c |
| 4 | **Künyede olmayan devlet kimliği** | 5 kayıt. r2a kişi: `Vizigotlar`, `hun`, `Vandallar`, `italya-krallik` (ad ya da yanlış id) · r3a#26: `ostrogot`. `osmanli` VERI-YAPISI istisnası olduğu için sayılmadı | orta (kart ilgili devlete bağlanmaz) | küçük | R2a, R3-a |
| 5 | **Künye ömrü dışında taraf** | 6 kayıt. r1b Kudüs 70, Masada 73, Bar Kohba 132: taraf `yahuda` (künye MÖ 930–586) · epir#7 1227: `selanik-kralligi` (künye 1205–1225) · mora#12 1432: `ahaya-prinkepsligi` (künye –1430) · mora#27 1465: `mora-despotlugu` (künye –1460-05-30; olay sürgündeki despotun ölümü) | orta (hayalet devlet; ya taraf ya künye) | küçük-orta: künye sınıflandırması (CLAUDE.md "künye aşımı") | R1b, R5 |
| 6 | **Kimlik yok** | 248/248 kronoloji maddesinde `kimlik` yok. Bilerek böyle (r3a başlığı: "numara atamayı birleştirme aşaması yapar") | orta: birleştirmede atanmazsa post-it ve odak bağları kopar | küçük | bütün kronoloji dalları |
| 7 | **Şema birliği yok** | Aynı türde parçalar farklı alan kümesi kullanıyor. Kronoloji: `devlet` r3a/r5-atina/mora/trabzon'da var; r3b/r3c/r4a/epir/iznik'te yok. `yer` (epir, iznik) ↔ `yer_id`. `puan_s`, `bolge_onem`, `devletler` yalnız R5'te. Kişi: `ic_not` ana kişi şemasında yok (6 dosya). Savaş: `ic_not` ana savaş şemasında yok (7 dosya). Kişi yılı dolgusu karışık (`450` ↔ `0079`; 56 değer) | orta (birleştirme betiği her parçayı ayrı ele almak zorunda) | küçük-orta | hepsi |
| 8 | Beyansız `YYYY-01-01` | 0. r1b'deki 31 yıl-hassasiyetli savaş "Yalnız yıl" beyanını `kaynak` metninde taşıyor, `ic_not`ta değil | düşük | küçük | R1b |

**Kaynak dağılımı (kayıt başına; TDV geçiyor mu):**

| Tür | TDV var | TDV yok |
|---|---|---|
| Kişi | 84 | 36 |
| Kronoloji | 103 | 145 |
| Savaş | 26 | 54 |

Boş kaynak ve yalnız-Vikipedi kaydı 0, yasak alan adı 0. URL'li alan adları: islamansiklopedisi 87 ·
treccani 57 · ehw.gr 41 · edizionicafoscari 16 · livius.org 14 · belleten 12 · openedition 8 ·
clio.fr 6 · persee 5 · cambridge 2. **Not:** livius.org (14) ve clio.fr (6) akademik yayın değil;
kişisel/eğitim siteleri. "Tek dayanak" olup olmadıkları parti 2'de örneklemle bakılacak.

**Eleme notu (yanlış alarm):** başlık benzerliği 14 aday verdi; 9'u farklı olay (Balhae, III. Alfonso,
Melik Hâfız, Petru Aron, 1203 ↔ 1204 Haçlı, Trabzon 1340 ↔ Bizans 1341). Bu 9 aday tabloya alınmadı.

## Parti 2 — örneklemle kaynak/gün doğrulaması

İki Sonnet alt ajan çalıştı. Örneklem deterministik: her dosyadan 1., orta ve son kayıt, artı tam
gün taşıyan bir kayıt. Ayrıntı ve alıntılar `ornek_R1-R3.md` ve `ornek_R4-R5.md` dosyalarında.

| Küme | Örnek | TEYİT | KISMİ | ÇELİŞKİ | AÇILAMADI | YASAK/ZAYIF | UYDURMA |
|---|---|---|---|---|---|---|---|
| R1–R3 | 31 | 21 | 7 | 2 | 1 | 0 | 0 |
| R4–R5 | 33 | 23 | 6 | 0 | 4 | 0 | 0 |
| **Toplam** | **64** | **44 (%69)** | **13** | **2** | **5** | **0** | **0** |

**Genel hüküm:** uydurma şüphesi ve yasak kaynak örneklemde çıkmadı. MÖ astronomik yıllar R1a ve
R1b'nin tamamında doğru. Sorunlar şu dört kümede toplanıyor: mükerrerlik, iç tutarsızlık, tek
kaynağa dayanan günler, birleştirme şeması.

| # | Bulgu | Etki | Düzeltme | Dal |
|---|---|---|---|---|
| 9 | **`diocletianus` iki dosyada, ölüm yılları farklı.** R1a'da donem 245-313, f/t alanı yok. R2a'da `t:"311"`. Livius.org 3 Aralık 313 diyor. R2a çelişkiyi kendi notunda beyan edip 311'i korumuş. Birleşince `kisiler.js`te kimlik çakışır | yüksek | küçük: tek kayıt kalsın, ölüm yılı kaynakla seçilsin | R1a/R2a |
| 10 | **Akroinon savaşı iki dalda iki yıl:** r3b'de 740 (TDV), R3-savas'ta 739 (Bury). Kronoloji ile savaş kartı birbirini doğrulamıyor. TDV esas kuralıyla 740 | orta | küçük | R3-b/R3-savas |
| 11 | **Hieria konsili r3b'de 753.** Dayanak Bury 1889; güncel literatür 754 diyor (ikinci akademik kaynak okunmadı). Kayıt çelişkiyi beyan etmiş | orta | küçük: ikinci akademik kaynak bulunmalı | R3-b |
| 12 | **Dyrrhachion 1081-10-18:** tek dayanak Anna Komnene (Dawes). Kendi notu 18 mi 19 mu olduğunu ayıramıyor. Kardeş dosya r4a ise "Anna Komnene OKUNMADI; dayanak değil" diyor. Aynı dal ailesinde iki ayrı kural uygulanmış | orta | küçük | R4-savas |
| 13 | **Hexamilion 1446-12-10:** TDV «Gördüs» Kasım, TDV «Mora» Aralık diyor; TDV kendi içinde çelişiyor. 10. gün okunan hiçbir kaynakta yok, "gün komşudan" ile alınmış | orta | **Emre kararı** | R5 |
| 14 | **Başlıkta kaynaksız ek iddia:** Mora 1444 "Atina dükü haraca bağlandı" atıf yapılan TDV maddelerinde yok. Mora 1380 başlığındaki "yerine kardeşi Matthaios geçti" TDV'de yok; ic_not bunu itiraf ediyor ama başlık beyansız | orta | küçük | R5 |
| 15 | Zoe kaydı: "IX. Konstantinos 1054'e kadar yaşadı". Literatür 1055 diyor; dayanak Finlay (19. yy) | düşük | küçük | R3-kisi |
| 16 | Kaçmış çift teyit: R4 Miryokefalon ic_not'u günün "yalnız II. Kılıçarslan'da" geçtiğini söylüyor. TDV «Bizans» da 17 Eylül 1176'yı veriyor | düşük (iyileştirme) | küçük | R4-savas |
| 17 | Alt ajanın id önerisi (doğrulandı: bu id'ler künyede var): `ostrogot` → `dogu-got`, `Vizigotlar` → `vizigot`, `Vandallar` → `vandal`. `hun` ve `italya-krallik` için karşılık bulunmadı. Uyarı: `vizigot` künyesi 418'de başlıyor; Alaric I (öl. 410) künyenin ömrü dışında kalıyor | — | küçük | R2a/R3-a |

**Ölçülemeyen:**
- 5 kayıt açılamadı: Trabzon 1341-07-17 ve 1341-07-04 (EHW iki kez ECONNREFUSED), Atina 1307-05-11 (Treccani yalnız yönlendirme sayfası verdi, kayıtta URL yok), Dyrrhachion, bir R1–R3 kaydı.
- Livius.org'da Cannae, Cicero, Scipio, Odoacer ve Theoderic sayfaları 404 verdi. Bu kayıtların kaynak bağlantıları ölü olabilir.
- Okunmayan eserler: Bury 1889/1912, CAH, OCD, PLRE, Finlay, Miller 1908/1921, Gardner.
- WebFetch sayfayı özetleyerek getirir; alıntılar tam sayfa okuması değildir.
- Örneklem %14'tür (64/448). Kalan kayıtlar için oran tahmindir.

## Önerim (birleştirmeyi yapacak olana)
1. Bulgu 1, 2 ve 9'daki mükerrerleri birleştirmeden önce temizleyin. Yapılmazsa haritada ve kronolojide çift kayıt çıkar.
2. r3c'deki 3 haneli 18 tarihi doldurun. Künyede olmayan 5 id'yi düzeltin (öneriler bulgu 17'de).
3. Ortak şemayı yazın: `devlet` alanı zorunlu, `yer_id` kullanılır, kişi `f`/`t` 4 haneli. Birleştirmede `kimlik` atanır.
4. Bulgu 5'teki künye ömrü aşımlarını CLAUDE.md "künye aşımı" sınıflandırmasıyla karara bağlayın.
5. Bulgu 13 Emre'ye gitsin.

## Parti 3 — Hexamilion hakemliği ve künye kronolojisinde kaynaksız maddeler

Liste: `node arac/roma_kunye_kaynaksiz.mjs`. Bizans ve 1204 parçalarının künye kronolojisinde 32 madde
kaynaksız ya da yalnız Vikipedi'ye dayanıyor: bizans 12 · latin 4 · selanik-kralligi 4 · kefalonya 4 ·
trabzon-rum 3 · atina 2 · naksa 2 · mora 1. Öneriler: `kaynak_oneri_A.md` ve `kaynak_oneri_B.md`.
Veriye yazılmadı.

### Hexamilion 1446-12-10 — ÇÖZÜLDÜ, Emre'ye gitmez
TDV «MURAD II» maddesinde (Halil İnalcık; https://islamansiklopedisi.org.tr/murad-ii) iki cümle var:
"8 Ramazan 850'de (27 Kasım 1446) Heksamilion (Germe) suru önünde göründü." ve "Surlar ele geçirilip
yıkıldı (21 Ramazan / 10 Aralık)." Bu cümleleri ikinci bir okumayla (LAB, ayrı fetch) kelimesi
kelimesine doğruladım. TDV «Gördüs»teki "Kasım" ordunun surun önüne gelişini, TDV «Mora»daki "Aralık"
yıkımı tarihliyor; ortada çelişki yok. **Atlasın 1446-12-10'u kalsın.** `kaynak:` olarak TDV «Murad II»
yazılsın. `ic_not`a "Kasım = varış (27 Kasım), Aralık = yıkım (10 Aralık)" diye beyan düşülsün.
Nicol ve Philippides'te 27 Kasım/10 Aralık yalnız ikincil atıf olarak görüldü; kitaplar açılmadı.
Bu yüzden "çift teyit" YAZILMASIN.

### A — Bizans, Mora, Atina (15 madde)
- **Gün teyit, 8 madde:** 1204, 1261, 1302, 1326, 1354, 1439, 1449, 1453 (TDV). İki uyarı:
  1302 Bafeus için TDV «Koyunhisar» 1301 diyor. 1354'te gün depremin günüdür, yerleşmenin değil;
  bu `ic_not`ta yazılmalı.
- **Çelişki, 4 madde:**
  - İznik 1331: TDV «İznik» 2 Mart, TDV «Bizans» 1 Mart diyor.
  - V. İoannis'in vasallığı: TDV "1372 kışı" diyor, atlas 1373 yazıyor.
  - 1422 kuşatması: TDV 8 ve 15 Haziran diyor; atlasın 10 Haziran'ı hiçbir kaynakta yok.
  - Atina 1458-06-04: TDV şehrin alınmasını Mayıs 1456, Fatih'in ziyaretini 1458 olarak veriyor.
    4 Haziran'ı yalnız popüler siteler veriyor.
- **Yalnız yıl teyit, 3 madde:**
  - Mora 1349: kurucu Kantakuzenos'tur; atlas metnindeki "Palaiologos tarafından kuruldu" yanlış.
  - Halmyros 1311: 15 Mart akademik kaynakta bulunamadı.
  - Trabzon 1461: TDV "Ağustos veya Eylül" diyor.

### B — Trabzon, Latin, Selanik, Kefalonya, Naksa (17 madde)
Bu kümede yalnız 3 TDV sayfası doğrudan açıldı; Wolff, Longnon, Miller ve Fine'a ulaşılamadı.
- **Sonuç:** gün teyit 2 (Boniface 1207-09-04; Nymphaion 1261-03-13), yıl teyit 11, çelişki 3,
  bulunamadı 1 (m-023029).
- **Tarih önerileri** (sayfa doğrulaması gerekir):
  - m-023333 Nymphaion: 1261-01-01 → 1261-03-13.
  - m-024629 Uzun Hasan evliliği: 1461 mi 1458 mi? TDV evliliği fetihten önceye koyuyor; 1458 Bryer'le doğrulanmalı.
  - m-024630 Trabzon'un teslimi 15 Ağustos: TDV gün vermiyor; `ic_not` beyanı gerekli.
  - m-023024 Ravennika: yalnız ay biliniyor (Mayıs 1209); gün uydurulmasın.
  - m-025377 Naksa'nın ilhakı 1579: TDV yalnız "Nasi'nin 1579'daki ölümünden sonra" diyor.

**Çözülemeyen (akademik kitap sayfası gerekir):** Atina 1456/1458 günü, Halmyros günü, Trabzon'un
teslim günü, Latin ve Kefalonya maddeleri (Longnon, Lock, Miller). Bunlar Emre'ye değil, kütüphane
erişimi olan bir tura kalır.
## Parti 4 — TDV ham eşleme (künye kaynak önerilerinin birebir doğrulaması)
C ve D partilerinde alıntılar WebFetch özetinden geliyordu. Aynı 93 madde için TDV sayfaları ayrıca
ham indirildi: `py -I arac/tdv_ham_esle.py` (18 sayfa, istekler arası 4 sn, engel çıkmadı). Ham
dosyalar depo dışında tutuldu. Cümleler kelimesi kelimesine `tdv_ham_esle.md`de.
**Bu dosya C/D'deki alıntıların yerine geçer.**
Mekanik karar sayıları: GÜN 8 · YIL 70 · ±1 YIL 11 · YOK 4 (93 madde). İlk koşuda Memlûk (`memluklar`) ve Eretna (`eretna`) slug'ları ölüydü; bunlar arama sayfasıyla eşlenmişti. Parti 7'de düzeltildi: `memlukler`, `eretnaogullari`. Tablo yeniden üretildi.

Ham metnin C/D'yi düzelttiği yerler:
- Candar 1309: TDV "muhtemelen 1308 yılında ölmüş ve yerine oğlu Süleyman Bey geçmiştir" diyor. C'deki "1335 çelişkisi" zayıf; ±1 yıl.
- Saruhan 1402-07-28 çelişkisi birebir doğrulandı. TDV: "Orhan Bey … 17 Ağustos 1402'de beyliğin başına geçti". Öneri: 1402-08-17.
- Şah Abbas 1587-01-01 birebir doğrulandı. TDV: "tahta oturdu (Ekim 1587)". Gün yok, ay Ekim.
- Kararlar mekaniktir. Veriye yazmadan önce "±1 YIL" ve "YOK" satırlarına insan gözü bakmalı.
## Parti 5 — R5 görsel lisans ve URL denetimi
`origin/roma-R5-1208` @674e5df6b, `data/gorsel_roma_r5.js`, 35 kayıt.
Komut: `py -I arac/gorsel_denetle.py <gorsel.js> --kron <kronoloji…> --ag`.
Ayrıntı: `gorsel_R5.md`.

- **Temiz çıkanlar:**
  - Zorunlu alan eksiği 0 (id, olay, url, baslik, lisans, gorsel_kaynak).
  - `url` ile `gorsel_kaynak` her kayıtta aynı Commons dosyasını gösteriyor.
  - Mükerrer id ya da url 0.
  - `olay` günlerinin hepsi kronolojide bulundu (R5 dalı + ana veri, 9.952 gün).
- **AÇIK SORU (ihlal değil, Emre kararı bekliyor):** 21/35 kayıt CC BY/BY-SA lisanslı
  (BY-SA-4.0 9 · BY-SA-2.5 6 · BY-SA-3.0 4 · BY-3.0 1 · BY-2.0 1). SEMA-GORSEL-MADDE-0913'ün kabul
  kümesi yalnız PD ve CC0. Kalan 14 kayıt PD (13) ya da CC0 (1).
- **Şema farkı: 35/35 `url` uzak** (upload.wikimedia.org). Şema yerel `assets/gorseller/…` istiyor.
  Uzak bağlantının sonuçları: sayfa Commons'a bağımlı kalır, ziyaretçinin IP'si Wikimedia'ya gider,
  dosya taşınırsa resim kırılır. Etki orta, düzeltme küçük (indir, yerelleştir).
- **ÖLÇÜLEMEDİ:** Commons API'nin beyan ettiği lisans kayıttaki jetonla karşılaştırılamadı. Tek toplu
  istek HTTP 429 (Too Many Requests) aldı; kural gereği yeniden denenmedi, aşılmadı. Lisans jetonları
  bu yüzden kaydın kendi beyanıdır, Commons'la doğrulanmadı. Saatler sonra bir kez yeniden koşturulabilir.
## Parti 6 — yeni Roma partileri: kişi kartı, ek okuma, görsel, mekanik tekrar
Anlık kopya: `py arac/roma_cek.py` (31 dosya). Dal/commit bilgisi `mekanik_2.json` → `surum`.
Görsel kuralı: Emre'nin 08.12 kararı (MACAIR 8.5 aktardı) → PD, CC0, CC BY ve CC BY-SA kabul.

**Mekanik tekrar (489 kayıt):**
- Parti 1'in bulguları kapandı: parçalar arası mükerrer 0, 3 haneli tarih 0. İznik, Malatya,
  Kayseri, Süleyman Şah ve Mısır 619 mükerrerleri de kapandı.
- Kalanlar:
  - r2a'da künyede olmayan 4 devlet id'si: `Vizigotlar`, `hun`, `Vandallar`, `italya-krallik`.
    `ostrogot` düzeltilmiş.
  - **Yeni mükerrer:** r3a#30 "Romalılar Ravenna'ya girdi" `0540-01-01` ↔ ana veri m-001712
    `0540-05-01` "Belisarios Ravenna'ya girdi". Aynı olay, iki farklı gün.
  - r4a#1 (1118-08-15 Aleksios öldü) ↔ m-005330 (1118-08-16 Ioannes taç giydi): ayrı olaylar, bağlı. Mükerrer değil.

**Kişi kartları** (`ornek_kisi_2.md`, 21 kart):
- Son teyit turu r3/r3b için doğru. Açılabilen Bury 1889/1912/1923, CMH II, Finlay ve TDV
  alıntılarının hepsi birebir tuttu. Uydurma şüphesi 0, yasak kaynak 0.
- Sorunlar:
  - Zoe: kart "Finlay gün vermez" diyor, oysa Finlay 21 Kasım 1028 yazıyor. Bu 11/12 Kasım'la çelişiyor; beyan eksik.
  - I. Geoffroi `t` 1218: Treccani 1929'a dayanıyor; Sampsonis 2011 (REB 69) 1228/1231 diyor. Kart çelişkiyi beyan ediyor ama karar vermemiş.
  - Trabzon I. Aleksios'un doğum yılı 1182 tek ve açılamayan kaynağa dayanıyor.
- **"Çift teyit" bağımsız değil:** Nikephoros I (Bury + Mango-Scott), Manuel I (Choniates + CMH IV)
  ve Iustinos I'in ölüm ayı (Bury + Theophanes) iki yayın ama tek birincil geleneğe dayanıyor.
  Phokas ve Zenon'daki iki kaynak gerçekten ayrı.
- **Ölçülemeyen:** CMH IV açılamadı. Bu yüzden r3/r4'teki şu günler doğrulanamadı: 886, 912, 969,
  1025, 1118, 1180, 1259, 1282, 1391. De Imperatoribus Romanis Cloudflare duvarında kaldı, aşılmadı.

**Ek okuma** (`ornek_ekokuma.md`, 16 kart):
- Sonuç: sağlam 7, küçük düzeltme 5, kaynak zayıf 2, açılamadı 2. Ciddi sorun ve yanlış iddia 0.
- Küçük düzeltmeler:
  - Pön kartında Zama `-0201`; Zama MÖ 202'dir, astronomik yılı `-0201` olur. Etiketin MÖ mü astronomik mi olduğu karışık; kontrol edilmeli.
  - 1204 kartı yalnız 1203-06-24'e bağlı; Nisan 1204'teki düşüşe bağ yok.
  - 476 kartının 476'da bağlı olayı yok.
  - Trabzon kartında `1280-01-01|Moğollara teslim` etiketi, metindeki 1243 ile uyuşmuyor.
  - Batı Roma'nın çöküşü kartında `kesinlik:"kesin"` yazılı, ama içerik yorum ve tartışma taşıyor.
- `roma-augustus-prinkipat` ve `roma-bati-cokus-476` yalnız Livius.org'a dayanıyor. Bir yorum
  atlasın kendi kayıtlarına dayanıyor; bu "atlas referans değildir" kuralına aykırı.

**Görsel** (`gorsel_gorsel_*.md`; Commons API ikinci denemede cevap verdi):
- **R5** (35): Commons lisansı 35/35 kayıttaki jetonla uyuşuyor. Zorunlu alan, mükerrer ve olay
  denetimleri temiz. 35 url uzak.
- **gorsel_bizans** (9 kayıt, 11 görsel): **11 yerel görselin hiçbiri dalda yok** (`assets/gorseller/…`).
  Dal yalnız `data/gorsel_bizans.js`'i taşıyor. Yayına böyle inerse 11 kırık resim çıkar.
  Commons'ta 11/11 dosya var, lisanslar uyuşuyor. Olay günü 1025-12-01 kronolojide yok. Not: R3R4
  dalı Theodosius surları kaydını "CC BY-SA şema dışı" diye çıkarmış; yeni kararla geri alınabilir.
- **gorsel_madde_roma_r1r2** (11):
  - 7 kayıtta `olay` alanı boş (Colosseum, Pantheon, Konstantinos başı…). Bu kayıtlar hiçbir maddeye bağlanmaz, sitede görünmez.
  - Lisans jetonu biçimi uymuyor: 6 kayıtta `CC BY-SA 4.0` (`CC-BY-SA-4.0` olmalı), 2 kayıtta
    serbest metin "Public domain (…)". Commons'la içerik olarak uyuşuyor; araçtaki "uyuşmaz 2" biçim farkından doğan yanlış alarm.
  - 11 url uzak (`Special:FilePath`).

**Arşiv/emeklilik (Emre'nin sözü):** bu oturumda oturum arşivleme aracı yok. `ListAgents`'ta
makine sütunu olmadığı için LAB'e ait olduğu adından anlaşılan iki çevrimdışı oturum var: "LAB"
[653f70] ve "lab asist" [94b5e0]. Arşivlemesi Emre ya da genel koordinatöre kalır. Bu oturumu
(atlas-b3, LAB koordinatörü) iş bitince emekli etmek uygun; devir notu `koordinasyon/LAB.md`'de.
## Parti 7 — TDV ham eşleme: Osmanlı'nın doğu ve güney komşuları
- **Kapsam:** 82 kaynaksız madde. Devletler: Afşar, Kaçar, Zend, Altın Orda, Kırım, Celâyirli,
  Muzafferî, İlhanlı, Timurlu, Astarhan, Buhara, Hîve, Hokand, Yemen Zeydî, Mısır (Kavalalı), Hicaz.
- **Ayrıntı:** `tdv_ham_esle_E.md`, birebir cümlelerle.
- **Mekanik karar:** GÜN 6 · AY 4 · YIL 52 · ±1 YIL 8 · YOK 12. Veriye yazılmadı.
- **Betik düzeltmesi:** TDV ölü slug'da yönlendirme yapmıyor, arama sayfasını veriyor. İlk koşuda
  bu sayfalar madde sanıldı; artık `<title>Arama` ölü sayılıyor. Hanlık birden çok hanedan
  maddesine bölünmüşse metinler birleştiriliyor (Buhara: Şeybânîler + Canoğulları + Mangıtlar + Buhara).
- **Doğrudan düzeltme adayları (TDV cümlesiyle):**
  - Yemen m-028808 `1911-10-09`: TDV İmam Yahyâ antlaşmasının gününü **13 Ekim 1911** veriyor.
  - Zend m-026330 `1765`: TDV "Kerim Han 1180 (1766-67) yılında Şîraz'ı başşehir yaptı".
  - Timurlu m-024262 `1398-12-17`: eşleşen cümle Hindistan seferine değil 1399-1400'e ait.
    Mekanik "±1"dir; TDV «Timur» maddesiyle bakılmalı.
  - Altın Orda m-023224 `1242`: TDV kuruluşu 1241 veriyor ("1241-1502").
- **TDV ile gün teyitli:**
  - Kırım: Küçük Kaynarca 21 Temmuz 1774.
  - Mısır: Mehmed Ali'nin valiliği 3 Temmuz 1805; İngiliz himayesi 18 Aralık 1914.
  - Medine'nin teslimi 10 Ocak 1919.
  - Buhara Hanlığı'nın ilgası 6 Ekim 1920.
  - Hîve: 26 Nisan 1920.
- **Sınır:** metin çıkarıcı bazı hücrelere sayfa CSS'inden parça sızdırıyor (`box-shadow…`).
  Bu görünüşle ilgili, cümleyi etkilemiyor.