# Grup 7 (İtalya) inceleme — KASA, 23 Aralık 2026

Veriye yazılmadı, yeniden ölçülmedi. Girdi: `grup7.tsv` (18 UYUMSUZ + 2 ÖLÇÜLEMEDİ).
Zincir bilgisi `data/yerlesimler*.js` kayıtlarından okundu (harita üretimi değil).

Okuma düzeyi: **[S]** = sayfa WebFetch ile açıldı (metni küçük model özetleyip alıntıladı; veriye yazmadan önce alıntı
gözle doğrulanmalı) · **[A]** = yalnız arama sonucu özeti · **[V]** = yalnız maddenin kendi `kaynak:` alanı.

## Sınıf sayıları (20)

GERÇEK-GÜN 7 · GERÇEK-ZİNCİR 3 · TASARIM 5 · ARAÇ 4 · BAYAT 1 · BELİRSİZ 0.

## Satırlar

| kimlik | atlas günü | sınıf | bulgu ve öneri |
|---|---|---|---|
| m-011425 Lausanne | 1564-10-30 | GERÇEK-ZİNCİR | Gün doğru (HLS 024650 [A]). Madde dönüş olayıdır ama `Thonon` zincirinde 1536-1720 kesintisiz `savoya`: Bern işgali (1536-1567) yok. HLS «Chablais» 007039 [S]: 1536'da Bern ve Valais aldı; Lausanne 1564, 1567'de yürürlüğe girdi. Dönüşün ayı okunmadı (maddede «Ağustos 1567»). Valais kesimi 1569'a kadar ([A]). |
| m-011973 Lyon | 1601-01-17 | GERÇEK-ZİNCİR | (1) `Saluzzo` zinciri ve m-011965 `1601-01-01`: takas Lyon barışıyla, 17 Ocak 1601 (HLS «France»/«Bresse» [A]). Saluzzo'nun Savoya'ya aynı pencerede geçmesi alan farkını eksiye çevirmiş olabilir (ölçülmedi). (2) Bresse (Bourg çevresi 0,3° içinde nokta yok); Bugey ve Gex için de ayrı nokta görülmedi. Maddenin «karşılığı doğrulanamadı» cümlesi artık kapanabilir: Saluzzo. Kaynağı yalnız BnF katalog kaydı: zayıf. |
| m-013656 Varese | 1752-08-02 | TASARIM | Sınır işaretleme antlaşması; el değiştirme yok [V: IBS No. 12]. |
| m-013718 Torino | 1760-03-24 | TASARIM | Sınır düzenlemesi; el değiştirme beklenmez [V]. |
| m-014322 Valtellina | 1797-10-10 | TASARIM | Zincirde değişim VAR (Chiavenna, Bormio, Sondrio: `graubunden` → `italya-napolyon`, 1797-10-10). Madde `devlet:"isvicre"`, zincir `graubunden` (o tarihte Konfederasyon üyesi değil). Öneri: maddenin devleti `graubunden`. Gün: HLS «Koalitionskriege» 10 Ekim [A]. |
| m-017512 Saint-Germain | 1920-01-01 | GERÇEK-GÜN | Yürürlük **1920-07-16**: Avusturya RIS NOR40252309 (StGBl. 303/1920) ve 1914-1918-online «Saint-Germain, Treaty of» [A]. Fiilî değişim zincirde 1918-11-03'te (Tarvis): kırılma taşınmaz. |
| m-017513 İtalya–İsviçre kesimi | 1920-01-01 | GERÇEK-GÜN | Aynı gün: **1920-07-16** (aynı kaynaklar). 311 km uyarısı ayrıca araç yer çözümü (`ad:İtalya`). |
| m-017835 Vatikan | 1929-02-11 | GERÇEK-GÜN | **Kayıt kendi içinde çelişik:** `t` 02-11; başlık, `d`, `gun` onay değişimi 7 Haziran diyor. **1929-06-07**: Treccani «Stato della Città del Vaticano» ve vatican.va onay tutanağı [A]. `t` 8969956c7'de 06-07'den 02-11'e döndürülmüş. `Vatikan` zinciri ve künye `f` de 02-11: birlikte karar gerekir. Alan 0 ayrıca araç eşiği (<50 km²). Maddenin kaynağı (gazete + kütüphane kataloğu) zayıf. |
| m-005667 Sfaks alınışı | 1148-05-22 | GERÇEK-GÜN | **1148-07-12**: Treccani DBI «Giorgio d'Antiochia» [S] (Susa 1 Temmuz, Sfaks 12 Temmuz teslim). Atlas günü hicrî 543 kesişim başı; günlü kaynak varken geçersiz. `Sfaks` zinciri birlikte taşınır (`ziriler` sonu 1148-01-01 ve aradaki boşluk da gözden geçirilmeli). Zincirde değişim var, haritada yok: ayrıca BAYAT adayı. |
| m-005758 Sfaks kaybı | 1156-02-25 | BAYAT | Zincirde değişim var (`sicilya-kralligi` → boşluk); koşu sonrası ölçülmeli. Yıl: Treccani «Sfax» 1156 [A]; gün okunmadı, hicrî 551 kesişim kuralı (beyanlı) olduğu gibi kalır. |
| m-005472 II. Roger taç | 1130-12-25 | TASARIM | `tur:"hukumdar"`; toprak değişimi beklenmez. |
| m-003801 Taormina | 0962-01-01 | GERÇEK-ZİNCİR | `Taormina` zinciri 909-03-18 → 1079-01-01 `__BOSLUK__`: Kelbî fethi (962) yok. Gün: okunan akademik kaynak yok, 01-01 kalır. Metcalfe, *The Muslims of Medieval Italy*: 962 sonunda düşüş, al-Muʿizziyya adı [A, kitap okunmadı]. 2344 km uyarısı ayrıca araç. TDV bağlantıları bu makineden okunmadı. |
| m-004790 Amalfi | 1073-01-01 | TASARIM | Treccani DBI «Roberto d'Altavilla» [S]: 1073'te «muhtemelen» boyun eğdi, himaye karşılığı haraç; gün/ay yok. Zincir 1131'e kadar `amalfi-cumhuriyeti` (II. Roger ilhakı, Treccani EI [A]). Tâbilik: künyeye `tabi:` adayı; maddedeki «bağımsızlık sona erer» fazla kesin. |
| m-014590 Roma ilhakı | 1809-05-17 | ARAÇ | Roma ve Perugia zincirde aynı gün değişiyor. `taraflar[0]=fransa-cumhuriyet`, tür `toprak-kayip` (kaybeden `papalik`). |
| m-007904 Caltabellotta | 1302-08-31 | ARAÇ | `Reggio Calabria` zinciri doğru günde. `taraflar[0]=napoli` (kazanan), tür `toprak-kayip`: aynı desen. Veri tarafında `taraflar` sırası ya da tür düzeltilebilir. |
| m-009043 Pisa satışı | 1399-01-01 | GERÇEK-GÜN | **1399-02-19** (şehrin Visconti temsilcisine teslimi; anlaşma 13 Şubat): Treccani DBI «Appiani, Gherardo Leonardo» [S; kaynakta 19 rakamı OCR bozuk, gözle doğrulanmalı]. `Pisa` zinciri birlikte taşınır. YÖN ayrıca: `taraflar[0]` alıcı. |
| m-007809 Rimini Malatesta | 1295-01-01 | GERÇEK-GÜN | **1295-12-13**: Treccani DBI «Parcitadi, Montagna de'» [S] (çatışmanın başladığı gün, üç gün sürdü); DBI «Malatesta da Verucchio» [S]: Aralık 1295. `Rimini` zinciri ve künye `rimini-malatesta.f` birlikte. Haritada renk `papalik` olduğundan alan 0 tasarım. |
| m-010341 Rimini Borgia | 1500-01-01 | GERÇEK-GÜN | **1500-10-10** (Pandolfo yönetimi bırakıp ayrıldı): Treccani DBI «Malatesta, Pandolfo» [S] ve EI «Borgia, Cesare» [S]. Borgia'nın şehre girişi 30 Ekim. Zincir ve künye `t` birlikte. Alan 0 tasarım (aynı renk). |
| m-018537 Pula | 1947-09-15 | ARAÇ | ÖLÇÜLEMEDİ nedeni: `yugoslavya-federal` künyesinde `harita:"yugoslavya"`; araç takma anahtarı izlemiyor görünüyor (kod okunmadı). Zincirde değişim günü gününe var. |
| m-018519 Mazara | 1946-06-18 | ARAÇ | Aynı neden: `italya-cumhuriyeti` → `harita:"italya"`, renk değişmez. Maddenin kaynağı (2008 tarihli «comune» tanığı) 18 Haziran 1946'yı tarihlemiyor. |

## Kaynak kuralı ihlali adayı

Bu 20 maddede Vikipedi kaynaklı olan yok. Zayıf dayanak: m-011973 (katalog kaydı), m-017835 (gazete + katalog),
m-018519 (günü tarihlemeyen sayfa), m-018537 (Istrapedia).

## ÇELİŞKİ adayları

1. Taormina 962: Treccani *Enciclopedia Italiana* «Taormina» 902 fethi ve 962'de **başarısız isyan** yazıyor [A];
   madde ve Metcalfe 962'yi Kelbî'nin kaleyi alışı sayıyor.
2. Amalfi 1073: DBI «haraç karşılığı himaye», başka Treccani maddesi (DBI «Sergio VI») «doğrudan dük otoritesi» [A].
3. Valtellina 1797: HLS «Koalitionskriege» 10 Ekim (katılma), HLS «Confisca» 20 Ekim (Napolyon'un buyruğu) [A].

## Okunamayan / okunmayan

TDV (bu makineden denenmedi; önceki ölçüme göre 403): Taormina, Sfaks. Metcalfe kitabı okunmadı.
Lyon 1601, Saint-Germain yürürlüğü, Vatikan onayı yalnız arama özeti [A]: veriye yazmadan önce sayfa açılmalı.

## Uygulama notu

Gün taşınan her maddede yerleşim kırılması (ve varsa künye ucu) aynı commit'te taşınmalı: Sfaks, Pisa, Rimini (×2),
Saluzzo (+ m-011965), Vatikan.
