# Bağımsız kaynak örneklemi: gezi-afrika-3012 ve gezi-arap4-3012 (30.12.2026)

# Ortak taban örneklemi

## Ölçülen uçlar ve yöntem

- `origin/gezi-afrika-3012` = `c236d083cf` (koordinatörün gördüğü `d6b5db178`'den bir commit ileride).
- `origin/gezi-arap4-3012` = `bdfb4629a6`.
- Taban: `origin/main` ile merge-base `5647dd887a`.
- Havuz: `data/yerlesimler*`, `kronoloji*`, `olaylar*`, `devletler.js` içinde kaynak alanı olan ve iddiası
  (gün, sahip, kaynak, madde metni) tabanda bulunmayan kayıtlar. Yalnız kamera/odak değişimi sayılmadı.
  Yedek dosyası (`*yedek*`) dışarıda.
- Sabit tohum **30122026** (mulberry32 + Fisher-Yates, dal başına 12). Yedek kayıt seçilmedi.
- TDV'ye istek atılmadı. 403 veren sayfa dolanılmadı.

## Önemli sınır: örneklem iki dalın ORTAK tabanını ölçtü

Havuz: afrika 2905, arap4 2816 kayıt; **2790'ı ortak** (iki dal `d81507b34b`'yi paylaşıyor, bu commit `main`de yok).
Yalnız afrika'da 115, yalnız arap4'te 26 kayıt var. Çekilen 24 kaydın **hiçbiri** bu dala özgü kümeden gelmedi.
Bu bölüm gezi turlarının kendi işi hakkında hüküm vermez; o iş aşağıdaki "Dala özgü örneklem" bölümündedir.

## Ölçüt

VAR: gün + sahip + yer okunan metinde var. YANLIŞ: kaynak başka gün veriyor. GÜN YOK: atlasın en az bir ucu
(gün) metinde yok. YER YOK: günler metinde var, yerleşimin adı yok (yedeği: kayıtların çoğu bunu beyan ediyor).
2000-12-31 atlas ufkudur, eksik gün sayılmadı.

## Sayım

| Dal | VAR | YANLIŞ | GÜN YOK | YER YOK | AÇILAMADI |
|---|---|---|---|---|---|
| gezi-afrika-3012 | 0 | 1 | 5 | 3 | 3 |
| gezi-arap4-3012 | 1 | 1 | 4 | 2 | 4 |

## gezi-afrika-3012

| # | Kayıt · iddia | Kaynak (okunan) | Sonuç |
|---|---|---|---|
| 1 | İzdin (Lamia) · 1410-06-15 – 1411-02-17 · süleyman-çelebi | Kılıç, dergipark.org.tr/en/download/article-file/272463 ; Belleten belleten.gov.tr/eng/full-text-pdf/2776/tur | **YER YOK.** Kılıç: 14-15 Haziran 1410 muharebesi, Süleyman'ın 17 Şubat 1411'de öldürülmesi. Şehir adı yok (kayıt beyan ediyor). Belleten metninde "15 Haziran" bulunamadı; bölüm başlığında 14 Haziran 1410 ve 17 Şubat 1411 var. |
| 2 | Kielce · 1918-11-11 – 1939-10-06 · polonya | Treccani, treccani.it/enciclopedia/polonia_(Enciclopedia-Italiana)/ | **GÜN YOK** (iki uç). Yalnız Kasım 1918 var; Kielce yalnız voyvodalık/şehir nüfusu olarak geçiyor (kayıt beyan ediyor). |
| 3 | Koniçe (Konjic) · 1918-10-29 – 1918-12-01 · shs-devleti | enciklopedija.hr/clanak/drzava-slovenaca-hrvata-i-srba | **YER YOK.** 29.X.1918 ve 1.XII.1918 var, Bosna-Hersek sayılıyor; Konjic adı yok (kayıt beyan ediyor). |
| 4 | Mission San Luis · 1821-07-10 – 1861-02-08 · abd | "gün komşudan: St. Augustine · Weber (1992)" | **AÇILAMADI.** Basılı kitap, URL yok. Komşu kaydın (St. Augustine) 1821 diliminde `kaynak:` alanı da yok; dayanak yalnız dosya yorumu. |
| 5 | Riyad · 1773-01-01 – 1818-09-09 · suud-birinci | TDV «Riyad» | **AÇILAMADI** (TDV bugün kapalı). |
| 6 | Bâlis · 1281-01-01 – 1516-08-28 · memlûk | Doğan, TYB Akademi 44, dergipark.org.tr/en/download/article-file/4679096 | **GÜN YOK** (iki uç). Balis 1565 sancak listesinde var, Suriye'nin 1516'da alınışı var; 28 Ağustos ve 1281 yok. Günler Halep kaydından; onun kaynağı TDV (açılmadı). |
| 7 | İzvornik · 1918-12-01 – 1945-11-29 · yugoslavya | Treccani, treccani.it/enciclopedia/iugoslavia_(Enciclopedia-Italiana)/ | **GÜN YOK** (bitiş). 1 Aralık 1918 var; 29 Kasım 1945 ve Zvornik yok (kayıt beyan ediyor). |
| 8 | Linzi · 1368-09-14 – 1644-06-06 · ming | Ming shi juan 41, zh.wikisource.org/wiki/明史/卷41 | **GÜN YOK** (iki uç). Linzi, Qingzhou fu (Shandong) altında: yer ve sahip var; günler yok. Merkez (Jinan) kaydının kaynağı izlenmedi. |
| 9 | Stralsund · 1815-10-23 – 1871-01-18 · prusya | Ressel, Forum Navale 68, sjohistoriskasamfundet.se/wp-content/uploads/2017/08/fn68_a02.pdf | **GÜN YOK** (bitiş). Başlangıç doğrulanıyor (23 Ekim 1815, Prusya'ya devir, Stralsund eyalet başkenti). 18 Ocak 1871 metinde yok; Greifswald Chronik URL'siz, açılmadı. |
| 10 | Kapsama 382 (Mısır güney çölü) · 1914-12-18 – 1922-03-15 · misir-sultanligi | CShapes 2.0, icr.ethz.ch/data/cshapes/CShapes-2.0.csv | **YANLIŞ** (bitiş). Kaynakta Mısır dilimi 1914-12-18 – 1922-02-27, yenisi 1922-02-28'de başlıyor; 15 Mart yok. "Sultanlık" adı da kaynakta yok (yalnız "Egypt"). |
| 11 | Üsküp · 1411-02-17 – 1413-07-05 · musa-çelebi | Kılıç ; Belleten (1 numaradaki) | **YER YOK.** İki gün Kılıç'ta var; Üsküp adı yok. "Çift teyit" iddiasının 5 Temmuz 1413 ayağı Belleten metninde bulunamadı. |
| 12 | Lleida · 1110-01-01 – 1149-10-01 · boşluk | TDV «Hûdîler» / «Endülüs» | **AÇILAMADI** (TDV bugün kapalı). |

## gezi-arap4-3012

| # | Kayıt · iddia | Kaynak (okunan) | Sonuç |
|---|---|---|---|
| 1 | Mons · 1691-04-10 – 1697-09-20 · fransa | Persée, persee.fr/doc/rnord_0035-2624_1995_num_77_309_4993 | **AÇILAMADI.** Adres 404 "Document n'existe pas" veriyor; kayıttaki künye bu biçimde doğrulanamıyor. |
| 2 | Ypres · 1000-01-01 – 1281-01-01 · flandre | britannica.com/place/Flanders | **AÇILAMADI** (403). Not: Britannica proje kuralında kaynak sayılmıyor; kayıt "akademik teyit yok" diyor. |
| 3 | Sire (Syros) · 1830-02-03 – 1973-06-01 · yunanistan | Treccani, treccani.it/enciclopedia/grecia_(Dizionario-di-Storia)/ | **GÜN YOK** (bitiş). 3 Şubat 1830 Londra protokolü var; 1 Haziran 1973 ve Syros yok (kayıt beyan ediyor). |
| 4 | Hadramut · v: 1538-11-27 – 1635-10-22 | TDV «hadramut», «suleyman-pasa-hadim», «yemen» | **AÇILAMADI** (TDV bugün kapalı). |
| 5 | Hradec Králové · 1526-10-23 – 1918-10-28 · avusturya | NDB, deutsche-biographie.de/gnd118532502.html | **YANLIŞ** (başlangıç). Kaynak: "Wahl (22.10.1526)"; atlas 23.10 (kayıt farkı beyan edip çelişki defterine yollamış). 28 Ekim 1918 ve şehir adı da yok. |
| 6 | Daming · 1644-04-25 – 1644-06-06 · dashun | Ming shi juan 40, zh.wikisource.org/wiki/明史/卷40 | **GÜN YOK** (iki uç; sahip de yok). Damingfu başkent bölgesine bağlı; Dashun/Li Zicheng hiç geçmiyor. Pekin kaydının kaynağı j.24 başkentin düşüşü içindir, izlenmedi. |
| 7 | Leskofça · v: 1390-01-01 – 1402-01-01 | Ivanović, HHR 8/2, hunghist.org/images/volumes/Volume_8_Issue_2/Ivanovic.pdf | **GÜN YOK.** Yalnız yıl düzeyi ("before the middle of 1390"; 1402); Leskovac adı yok. Kayıt yıl hassasiyetini beyan ediyor. |
| 8 | m-990004 · 1584-05-20 · Brugge İspanyol yönetimine döndü | dbnl.org/tekst/_vla016197601_01/_vla016197601_01_0058.php | **VAR.** Brugge 20 Mayıs 1584'te teslim olup Farnese ile uzlaştı. Aynı sayfanın resim altı Tournai antlaşmasını 22 Mayıs diye veriyor. |
| 9 | Sligo · 1937-12-29 – 2000-12-31 · irlanda-cumhuriyeti | irishstatutebook.ie/eli/cons/en/html | **YER YOK.** "In operation as from 29th December, 1937" var; Sligo yok. Metin devleti "cumhuriyet" diye adlandırmanın dayanağı olarak okunmadı. |
| 10 | Armagh · 1603-04-09 – 2000-12-31 · ingiltere | en.wikipedia.org/wiki/Armagh | **GÜN YOK.** 9 Nisan 1603 yok; 1613 borough beratı var. Vikipedi proje kuralında kaynak sayılmıyor; kayıt "akademik teyit yok" diyor. |
| 11 | Belfort · 1940-07-10 – 1944-08-20 · vichy | "gün komşudan: Reims"; Reims kaynağı Légifrance LEGITEXT000006071212 | **AÇILAMADI** (403). |
| 12 | Petriç · 1411-02-17 – 1413-07-05 · musa-çelebi | Kılıç ; Belleten | **YER YOK.** 11 numarayla aynı durum: günler Kılıç'ta, Petriç adı yok, 5 Temmuz için ikinci teyit bulunamadı. |

## Ek bulgular

- İzdin, Üsküp, Petriç (ve aynı metni taşıyan başka kayıtlar): `kaynak:` "çift teyit (Kılıç; Belleten)" diyor.
  Belleten metni bir kitap tanıtımı; 5 Temmuz 1413 ve 15 Haziran 1410 metin katmanında bulunamadı
  (PDF'in Türkçe harf kodlaması bozuk, rakam ve "Temmuz/Haziran" araması yapıldı; sayfa görüntüsüne bakılmadı).
- "Gün komşudan / zincir merkez kaydından" kayıtlarında gösterilen kaynak günü taşımıyor (Bâlis, Linzi, Daming,
  Mission San Luis, Belfort).
- Veri düzeltilmedi.

# Dala özgü örneklem

Taban `d81507b34b`. Uçlar: afrika `ff486e0a50` (birinci örneklemden sonra bir commit ilerledi), arap4 `bdfb4629a6`.
Havuz: afrika 117, arap4 24 kayıt; iki havuzda ortak kayıt yok. Aynı tohum (30122026), dal başına 12, aynı ölçüt.
TDV'ye istek atılmadı.

| Dal | VAR | YANLIŞ | GÜN YOK | YER YOK | AÇILAMADI |
|---|---|---|---|---|---|
| gezi-afrika-3012 | 1 | 0 | 9 | 0 | 2 |
| gezi-arap4-3012 | 0 | 3 | 2 | 0 | 7 |

GÜN YOK satırlarının çoğunda yerleşim adı da metinde yoktur; satırda ayrıca yazıldı.

## gezi-afrika-3012 (dala özgü)

| # | Kayıt · iddia | Kaynak (okunan) | Sonuç |
|---|---|---|---|
| 1 | Fenghuangcheng · 1116-06-12 – 1215-10-24 · jin | "zincir Liaoyang'dan"; Jin shi juan 2 ve 14, zh.wikisource.org/wiki/金史/卷2 , /卷14 | **GÜN YOK.** Kaynak ay veriyor (Shouguo 2 5. ay; Zhenyou 3 10. ay); atlas ayın ilk gününü yazmış (kayıt beyan ediyor). Fengcheng adı yok. |
| 2 | Nemuro · 1000-01-01 – 1799-01-01 · boşluk | "BOŞLUK BEYANI (kaynak: bulunamadi)" | **AÇILAMADI.** Kayıt kaynak göstermiyor. |
| 3 | Oranj · 1848-02-03 – 1854-04-07 · ingiltere | Hansard, api.parliament.uk/historic-hansard/commons/1854/may/09/the-orange-river-territory | **GÜN YOK** (bitiş). 3 Şubat 1848 bildirisi var; 7 Nisan 1854 yok (kayıt künye günü olduğunu beyan ediyor). |
| 4 | m-945112 · 1941-03-26 · Harar alındı | Playfair c.I b.22, ibiblio.org/hyperwar/UN/UK/UK-Med-I/UK-Med-I-22.html | **VAR.** 26 Mart sabahı şehir açık ilan edildi, aynı sabah zırhlı araçlar Harar'a sürüldü. |
| 5 | Kısmâyû · 1941-02-14 – 1950-04-01 · İngiliz askerî idaresi | TDV «Somali» | **AÇILAMADI** (TDV bugün kapalı). Commit başlığı 1941-02-14 için Playfair diyor; kaydın `kaynak:` alanında Playfair yok. |
| 6 | Dese · isg 1936-04-15 – 1941-11-30 · italya | Treccani, treccani.it/enciclopedia/guerra-italo-etiopica_(Enciclopedia-Italiana)/ | **GÜN YOK** (bitiş). "Il giorno 15 aprile" ile Dessiè işgali var; 1941 çıkışı yok. |
| 7 | Mekdelâ · isg 1533-01-01 – 1543-02-21 · adal | Satarov tezi s.46, disser.spbu.ru/files/2024/disser_en_satarov_andrei.pdf | **GÜN YOK.** Amhara 1533 (yıl) var; Mekdelâ ve 21 Şubat 1543 yok (kayıt beyan ediyor). |
| 8 | Fenghuangcheng · 1621-01-01 – 1912-02-12 · qing | "zincir Liaoyang'dan"; zh.wikisource.org/wiki/清帝退位詔書 | **GÜN YOK** (başlangıç). 12 Şubat 1912 var; 1621 için Liaoyang kaydında kaynak metni yok, yer adı yok. |
| 9 | Yarlung · 1720-09-24 – 1912-02-12 · qing | "gün komşudan: Lhasa"; Petech 1972 s.68, archive.org tam metni | **GÜN YOK** (bitiş). Lhasa'ya giriş 24 Eylül (1720) var; 1912 ve Yarlung yok. |
| 10 | Rivne · 1918-04-29 – 1918-12-14 · ukrayna-devleti-1918 | Skalskyi, PVIUR 18 (2024), istvolyn.info/storage/uploads/Tbee708hqllcZpBuLQkH0V8NPlF6G1XPlaopOqpw.pdf ; ESU esu.com.ua/article-27564 | **GÜN YOK** (iki uç). 8 Eylül 1918 listesinde Rivne starostası var (sahip ve yer doğrulanıyor); 29 Nisan ve 14 Aralık yok. Kayıtta makalenin tam adresi yok, arama ile bulundu. |
| 11 | Bauci (Bauchi) · 1809-01-01 – 1902-02-16 · sokoto | London Gazette 27546 s.2599, thegazette.co.uk/London/issue/27546/page/2599/data.pdf | **GÜN YOK** (başlangıç). 16 Şubat (1902 raporu) Bautshi'ye varış var; 1809 yok (kayıt "teyit edilmedi" diyor). |
| 12 | Ankober · isg 1531-01-01 – 1543-02-21 · adal | Satarov (7 numaradaki) | **GÜN YOK.** Satarov 1531 için Dawaro ve Tigre'yi sayıyor, Şüve'yi değil (kayıt beyan ediyor): bu yerin 1531'de Adal'da olduğu da bu metinden çıkmıyor. Ankober yok. |

## gezi-arap4-3012 (dala özgü)

| # | Kayıt · iddia | Kaynak (okunan) | Sonuç |
|---|---|---|---|
| 1 | Tırgan · 1281-01-01 – 1550-01-01 · kanem-bornu | B. G. Martin, JAH 10 (1969), yayıncı özeti (Crossref, doi.org/10.1017/s0021853700009257); TDV «fizan» | **YANLIŞ.** Özet: 13. yüzyıldan sonra Fizan'da bağımsız devletler doğdu. Kayıt bunu "dayanaksız yaklaşıklık" diye beyan ediyor. |
| 2 | Tırgan · 1550-01-01 – 1577-01-01 · fezzan | TDV «Libya»; yıl künyeden | **AÇILAMADI** (TDV bugün kapalı). |
| 3 | m-943177 · 1550 · Evlâd-ı Muhammed sultanlığı | Martin, yayıncı özeti (yukarıdaki) | **GÜN YOK.** Özette ne 1550 ne Evlâd-ı Muhammed var (yıl künyeden, kayıt söylüyor). |
| 4 | Kartaca · d 1574-09-12 – 1705-07-12 | "gün komşudan: Tunus" | **AÇILAMADI.** Tunus kaydının bu `d:` diliminde `kaynak:` alanı yok. |
| 5 | m-943178 · 1554 · Mehdiye Osmanlılara bırakıldı | Baskins, Il Capitale Culturale Suppl. 06 (2017), rivisteopen.unimc.it/index.php/cap-cult/article/download/1691/1232/9714 | **GÜN YOK.** Yıl, yer ve olay doğrulanıyor (1554 yıkım, Osmanlılara terk); gün yok, madde yıl diye beyan ediyor. |
| 6 | Kartaca · d 1569-01-01 – 1573-10-10 | "gün komşudan: Tunus" | **AÇILAMADI** (4 numaradaki gibi). |
| 7 | Kartaca · d 1534-09-22 – 1535-07-21 | "gün komşudan: Tunus" | **AÇILAMADI** (4 numaradaki gibi). |
| 8 | Sebha · 1550-01-01 – 1577-01-01 · fezzan | TDV «Libya»; yıl künyeden | **AÇILAMADI** (TDV bugün kapalı). |
| 9 | Murzuk · 1550-01-01 – 1577-01-01 · fezzan | TDV «Libya»; yıl künyeden | **AÇILAMADI** (TDV bugün kapalı). |
| 10 | Kartaca · 1229-12-01 – 1573-10-10 · hafsi | TDV «Hafsîler», «Muvahhidler», «Tunus» | **AÇILAMADI** (TDV bugün kapalı). |
| 11 | Zilla · 1281-01-01 – 1577-01-01 · kanem-bornu | 1 numaradaki | **YANLIŞ** (1 numaradaki gerekçe). |
| 12 | Sokna · 1281-01-01 – 1577-01-01 · kanem-bornu | 1 numaradaki | **YANLIŞ** (1 numaradaki gerekçe). |

Not: 1, 11 ve 12'deki YANLIŞ hükmü makalenin tamamına değil yayıncı özetine dayanır (kaydın okuduğunu söylediği de budur).
Veri düzeltilmedi.
