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
(alt ajanlar sürüyor; sonuçlar `denetim/ROMA-DENETIM-1208/ornek_R1-R3.md`, `ornek_R4-R5.md`)
