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

## İkinci örneklem: gezi-orta2 · amdz2 · viki-bati (tohum 30122026, 36 kayıt)

Havuz: dalın kendi commit'lerinde yeni ya da içeriği değişen veri kaydı (dönem, madde, künye, nokta); silinenler
ve ortak tabandan gelenler yok. Her daldan `random.Random(30122026).sample` ile 12 kayıt; yedek konmadı.
TDV'ye istek atılmadı. HLS (hls-dhs-dss.ch) 403 verdi, dolanılmadı. Kaynaklar curl ile indirilip metninden
okundu (kopyalar: D:\atlas-gecici\kasa-3012\ornek2). Veri düzeltilmedi.

| Dal (SHA) | Aralık | Havuz | VAR | YANLIŞ | BEYANLI | BEYANSIZ | AÇILAMADI | Hüküm |
|---|---|---|---|---|---|---|---|---|
| gezi-orta2-3012 (756b3911c) | 8d014329a..756b3911c, 7 commit | 360 | 4 | 0 | 7 | 0 | 1 | birleşebilir |
| amdz2-3012 (d390cab15) | 03081194e~1..d390cab15, 6 commit | 102 | 6 | 0 | 6 | 0 | 0 | birleşebilir |
| viki-bati-3012 (5bd7b8c5b) | 2e9dbb77d~1..5bd7b8c5b, 5 commit | 101 (kaynak ya da gün değişen; tümü de 101) | 11 | 0 | 0 | 1 | 0 | birleşebilir |

### gezi-orta2-3012

| # | Kayıt · iddia | Okunan | Sonuç |
|---|---|---|---|
| 1 | Thonon isg 1536-01-16 – 1567-08-01 isvicre | Treccani DBI «Lullin»; HLS 403 | **AÇILAMADI** (bitiş). Başlangıç var: «16 genn. 1536 … il Chiablese». Ağustos 1567 yalnız HLS'e dayanıyor. |
| 2 | Sirakuza 1713-10-10 – 1720-02-01 savoya | DBI «Palagonia», «Pallavicino» | **BEYANLI** (abi merkez Palermo). Merkezin iki günü kaynakta var. |
| 3 | m-991019 · 1734-09-02 Montemar Palermo'ya girdi | DBI «Cattolica» | **VAR.** |
| 4 | Brindisi 1860-10-21 – 1861-03-17 | Treccani Diz. di Storia «Regno di Napoli» | **VAR** (krallık düzeyi: 21.10.1860 halk oylaması, Mart 1861). |
| 5 | Parma 1749-03-08 – 1802-10-09 parma | DBI «Filippo di Borbone», «Ferdinando di Borbone» | **BEYANLI.** Başlangıç var; bitiş (dükün ölümü) yaklaşıklık olarak komşu dilimde beyanlı. |
| 6 | Gela 1860-10-21 – 1861-03-17 | DBI «Piraino»; Diz. di Storia | **BEYANLI** (abi merkez). Ada için 21.10.1860 var. |
| 7 | Avellino 1282-03-30 – 1799-01-23 napoli | Diz. di Storia «Regno di Napoli» | **BEYANLI** (zincir devralındı). Kaynakta yalnız yıllar (1282, 1799). |
| 8 | Messina 1860-10-21 – 1861-03-17 | DBI «Piraino» | **VAR.** |
| 9 | m-991028 · 1738 Novara Sardinya'ya | Treccani EI «Novara» | **VAR** (yıl). |
| 10 | Akragas 1720-02-01 – 1734-09-02 avusturya | DBI «Pallavicino», «Cattolica» | **BEYANLI** (abi merkez). |
| 11 | Gela 1734-09-02 – 1816-12-01 sicilya-aragon | DBI «Cattolica» | **BEYANLI** (abi merkez). |
| 12 | Domodossola 1535-11-01 – 1714-03-07 ispanya | Treccani EI «Domodossola» | **BEYANLI** (zincir Milano). Milano'ya aidiyet ve sonrasında Avusturya var; gün yok. |

### amdz2-3012

| # | Kayıt · iddia | Okunan | Sonuç |
|---|---|---|---|
| 1 | m-991234 · 1820-06-20 Mompox | Restrepo t. III (archive.org) | **VAR.** «arribó á Mompox el 20 de junio», bir gün önce boşaltılmış. |
| 2 | m-991231 · 1819-09 Chocó | Restrepo t. II s. 544 | **BEYANLI** (ay; 30 Ağustos sonrası, gün yok). |
| 3 | yeni-granada-valiligi t=1819-08-10 | Restrepo t. II | **VAR.** 10 Ağustos akşamı Santafé'ye giriş. |
| 4 | m-013307 · 1720-09-24 Lhasa | Petech s. 68 | **VAR.** «23/VIII = September 24th». |
| 5 | m-991211 · 1371 (ay) Liu Yi | Ming shi juan 2, 41 (wikisource) | **VAR.** |
| 6 | Nemuro 1000 – 1799 boşluk | kotobank «根室», «商場» | **BEYANLI** (gerekçeli boşluk; 元禄 gelişme ve 1799 doğrudan toprak var). |
| 7 | Quibdó 1819-09-01 – 1831 gran-kolombiya | Restrepo t. II | **BEYANLI** (gün komşu dilimde beyanlı). |
| 8 | m-991230 · 1819-08-10 Bogotá | Restrepo t. II | **VAR.** |
| 9 | Beyan G40.5 B62.5 · 1879-05-24 | Gorla 1973 (SEDICI PDF) | **BEYANLI.** Gün kaynakta var; noktanın kendi günü olmadığı yazılı. |
| 10 | künye maddesi m-991236 · 1819-08-10 | Restrepo t. II | **VAR.** |
| 11 | Mukden 1387-07-14 – 1621-05-04 ming | Ming shi juan 22, 41; Qing shi gao juan 1 | **BEYANLI** (başlangıç beyanlı; bitiş var). |
| 12 | San Martín (Meta) 1717-05-27 – 1819-08-10 | Ruigómez 2017 (redalyc PDF); Restrepo | **BEYANLI** (bitiş merkezden; 27.05.1717 var). |

### viki-bati-3012 (akademik kaynak günü ve olguyu taşıyor mu)

| # | Kayıt · iddia | Okunan | Sonuç |
|---|---|---|---|
| 1 | m-025619 · 1635-05-30 Prag Barışı | NDB «Johann Georg I.» | **VAR.** |
| 2 | m-024592 · 1454-02-04 Prusya Konfederasyonu | NDB «Ludwig von Erlichshausen» | **VAR.** |
| 3 | m-025717 · 1648-10-24 Westphalia | Treccani «Vestfalia»; MJP | **VAR.** |
| 4 | m-023879 · 1341-04-30 III. Jean'ın ölümü | Graham-Goering tezi (York PDF) | **VAR.** |
| 5 | m-023795 · 1329-08-04 Pavia | NDB/ADB «Ludwig IV.» | **VAR.** |
| 6 | m-038708 · 1536-07-29 Kopenhag | lex.dk «Grevens Fejde» | **VAR** (DBL 29.6 verir, `ic_not`ta beyanlı; `ic_not`taki «Tek kaynak (EB1911)» bayat). |
| 7 | m-028005 · 1872-10-01 opsiyon süresi | MJP Frankfurt antlaşması md. 2 | **VAR.** |
| 8 | m-023924 · 1346-08-26 Louis de Nevers Crécy'de ölür | Treccani «Crécy-en-Ponthieu», «Fiandra» | **BEYANSIZ.** Crécy maddesi yalnız savaşın gününü, Fiandra yalnız «Luigi di Nevers (1322-1346)»yı veriyor; kontun Crécy'de öldüğü ikisinde de yok. |
| 9 | m-010296 · 1498-04-07 VIII. Charles öldü | Treccani «Carlo VIII» | **VAR** (gün ve ölüm; XII. Louis'nin tahta çıkışı maddede geçmiyor). |
| 10 | m-026548 · 1792-08-10 Tuileries | Treccani «Rivoluzione francese» | **VAR.** |
| 11 | m-038722 · 1544-05-23 Speyer | DBL «Christian 3.» | **VAR** (`ic_not`taki «Tek kaynak (EB1911)» bayat). |
| 12 | m-026049 · 1714-03-07 Rastatt | Treccani «Rastatt» | **VAR.** |

## Üçüncü örneklem: viki-dunya-3012 (tohum 30122026, 14 kayıt)

Aralık: 19fe6877e0..e7a6d665f4, 3 commit (7b84518584, 1e449512cc, e7a6d665f4); yalnız `data/devletler.js`.
Havuz: 112 kayıt (değişen satır = tekil `kimlik`). Örneklem `random.Random(30122026).sample(havuz, 14)`, diff sırasıyla.
Dalın ucunda sonradan 667e7f6105 (Afrika yerleşim dilimleri) var; verilen uç e7a6d665f olduğu için havuza **girmedi, örneklenmedi.**
Kaynaklar curl ile indirilip metninden okundu; London Gazette sayfa görüntüsünden de okundu
(kopyalar: D:\atlas-gecici\kasa-3012\ornek3). TDV'ye istek atılmadı. Veri düzeltilmedi.

| # | Kayıt · iddia | Okunan | Sonuç |
|---|---|---|---|
| 1 | m-031910 · 1997-08-03 Anjuan ayrılma ilanı | Brocheton, Tsingy 22 | **VAR.** (`ic_not`taki «3 Ağustos günü okunamadı» bayat.) |
| 2 | m-030982 · 1975-07-06 Komorlar bağımsızlık ilanı | LoC Country Study (countrystudies.us; ilk deneme zaman aşımı, ikincisinde açıldı) | **VAR.** |
| 3 | m-029688 · 1942-02-15 Singapur teslimi | Australian War Memorial | **VAR** (gün, Percival, teslim). «yaklaşık 90.000» kaynakta yok (metin seferin tümü için 130.000 esir der); `ic_not_b` bayat. |
| 4 | m-026812 · 1805-12-24 Holkar barışı | London Gazette 15931 s.795 | **VAR** (metin yer adını «Raipoor Ghaut» yazar). |
| 5 | m-031320 · 1984-03-16 Nkomati | UNTS 1352 No. 22802 | **VAR.** |
| 6 | m-028662 · 1902-05-31 Vereeniging | O'Malley Archives, antlaşma metni | **VAR.** |
| 7 | m-030604 · 1963-09-16 Singapur Malezya'ya | NLB Singapore | **VAR.** |
| 8 | m-030983 · 1975-07-06 (Mayotte Fransa'da) | LoC Country Study | **VAR.** |
| 9 | m-031905 · 1997-07-01 Hong Kong devri | Treccani «Hong Kong» | **VAR.** |
| 10 | m-029993 · 1948-03-18 Matsya Birliği | White Paper on Indian States, Part 5 | **VAR.** |
| 11 | m-026320 · 1763-02-10 Paris Antlaşması | Avalon, antlaşma metni; US Office of the Historian | **YANLIŞ** (bir parçası). Gün ve Kanada'nın devri var; «Louisiana'yı İspanya'ya devretti» metinde yok. Doğrusu: Louisiana'nın İspanya'ya devri 3 Kasım 1762'de ayrı antlaşmayla (history.state.gov/milestones/1750-1775/treaty-of-paris); Paris 1763 Mississippi'nin doğusunu İngiltere'ye bırakır. `b` metni daldan önce de böyleydi; dal yalnız `kaynak:`ı değiştirdi. |
| 12 | m-030034 · 1948-09-09 KDHC | AKS Encyclopedia of Korean Culture | **VAR.** |
| 13 | m-031055 · 1976-12-04 Orta Afrika İmparatorluğu | International Crisis Group Africa Report 136 | **VAR** (kaynak düşünce kuruluşu raporu, hakemli yayın değil). |
| 14 | m-030455 · 1960-08-05 Yukarı Volta | Digithèque MJP | **VAR.** |

Sayılar: VAR 13 · YANLIŞ 1 · BEYANLI 0 · BEYANSIZ 0 · AÇILAMADI 0. YANLIŞ+BEYANSIZ = 1 → **birleşebilir** (e7a6d665f için).

## Dördüncü örneklem: gezi-afrika-3012 yeni aralığı (tohum 30122026, 14 + 4 kayıt)

Aralık: f4288136a..d3a807b3b (Bölüm 1) ve 886ce9d68 (Bölüm 2). Havuz: **35 kayıt** (yeni ya da sahiplik/kaynak/madde metni
değişen; yalnız kamera değişimi sayılmadı): komşudan devralmalı yeni nokta 29, öteki 6 (m-945118, Kolvezi, Mindelo,
Espargos, Donkorkrom, Begoro; defterdeki «31 kapsama noktası» = 29 + Donkorkrom, Begoro). Tabakalı, oransal:
12 devralmalı + 2 öteki (mulberry32 + Fisher-Yates). Kaynaklar 30.12.2026'da indirilip metninden okundu
(D:\atlas-gecici\kasa-3012\ornek4). TDV'ye istek yok, 403 dolanılmadı, veri düzeltilmedi.

### Bölüm 1 (14 kayıt)

| # | Kayıt · devralınan komşu | Okunan | Sonuç |
|---|---|---|---|
| 1 | Yelwa (Yauri) · Sokoto | history.state.gov/countries/nigeria | **BEYANLI.** 1.10.1960 var; 15.3.1903 yalnız Sokoto'nun TDV dayanağı (açılmadı). |
| 2 | Chiredzi · Gvanda | Hansard HL 17.12.1963; history.state.gov/countries/zimbabwe; Zimbabwe Act 1979 s.1 | **BEYANLI.** 31.12.1963 ve 18.4.1980 var. |
| 3 | Beitbridge · Gvanda | aynı | **BEYANLI.** |
| 4 | Pweto · Kalemie | history.state.gov (cfs, drc) | **BEYANLI.** 15.11.1908, 30.6.1960 var. Katanga ayrılığı (1960-63) yok ve beyan edilmemiş; o yıllarda Pweto'nun kimde olduğu **ölçülmedi**. |
| 5 | Kinşasa · Kalemie | aynı | **BEYANLI.** Komşu ~1500 km; «abi merkez» bağı değil, ama devlet ve günler doğru. |
| 6 | Rutenga · Gvanda | 2 numara ile aynı | **BEYANLI.** |
| 7 | Mecula · Mvembe (Mataka) | history.state.gov/countries/mozambique | **BEYANLI.** 25.6.1975 var; 20.9.1974 kaynakları açılmadı (frelimo PDF bozuk yönlendirme, uca.edu 404). |
| 8 | Kolda · Sedhiou/Velingara | history.state.gov/countries/mali, senegal | **YANLIŞ.** Kayıt 20.8.1960'a dek fransa-cumhuriyet; Mali Federasyonu (Senegal dahil) Fransa'dan **20.6.1960**'ta bağımsız, Senegal 20.8.1960'ta federasyondan ayrıldı. Doğrusu: 1960-06-20 – 1960-08-20 mali-federasyonu (atlasın Dakar kaydı böyle). |
| 9 | Mbanza-Ngungu · Kalemie | history.state.gov (cfs, drc) | **BEYANLI** (5 numara gibi). |
| 10 | Furancungo · Tete | history.state.gov/countries/mozambique | **BEYANLI.** Komşunun 1531-1974 diliminde kaynak hiç yok (kayıt söylüyor); 11.6.1891 komşudan gelmiyor, okunmadı. |
| 11 | Bounkiling · Sedhiou/Velingara | 8 numara | **YANLIŞ** (aynı). |
| 12 | Médina-Yorofoula · Sedhiou/Velingara | 8 numara | **YANLIŞ** (aynı). |
| 13 | Kolvezi (Katanga 1960-63) | FRUS 1961-63 XX d411, d413; history.state.gov drc | **VAR.** 30.6.1960 ve 14.1.1963 var; 11.7.1960 künyeden devralma, beyanlı. |
| 14 | Espargos (Sal) | Avalon, Tordesillas | **BEYANLI.** 7.6.1494 ve hat var; ada adı yok. |

Sayılar: VAR 1 · YANLIŞ 3 · BEYANLI 10 · BEYANSIZ 0 · AÇILAMADI 0.

### Bölüm 2 (886ce9d68, 4 kayıt)

| # | Kayıt | Okunan | Sonuç |
|---|---|---|---|
| 1 | Uganda 1896-06-30 (m-945114) | London Gazette 26755 s.3853 (PDF) | **VAR.** Toro/Nkore adı geçmez (`ic_not` beyanlı). |
| 2 | Madagaskar 1895-10-01 / 1896-08-06 (m-945115, m-945116) | FRUS 1896 d90, d107; Digithèque MJP; Persée (OCR) | **VAR.** `d`deki «28 Şubat 1897 kaldırıldı» cümlesi gösterilen kaynaklarda okunmadı. |
| 3 | Salisbury 1890-09-12 (m-945117) | Mataga tezi (UCT), Figure 3 ve s.57-58 | **VAR.** |
| 4 | Kumasi 1896-01-20 (yerleşim dilimi) | HC Deb 19.6.1896 cc1440-1; HC Deb 28.1.1897 cc678-9 | **BEYANSIZ.** Alıntılanan 20 Ocak cümlesi savaş şefinin Ansah'ların cezalandırılmasını istemesini ve valinin cevabını tarihliyor; işgali/boyun eğmeyi değil (kayıttaki «...» bunu gizliyor). 1897 metninde gün yok. Gün büyük olasılıkla doğru (m-016510: 17 Ocak giriş, 20 Ocak boyun eğme), ama gösterilen kaynak taşımıyor. |

Sayılar: VAR 3 · YANLIŞ 0 · BEYANLI 0 · BEYANSIZ 1 · AÇILAMADI 0.

### Hüküm

YANLIŞ+BEYANSIZ = 4 (3 + 1) → **birleşemez** (d3a807b3b için). Üç YANLIŞ tek kökten: Sedhiou/Velingara zincirinde
1960-06-20 – 08-20 dilimi eksik; dalda aynı kalıp `t:1960-08-20, fransa-cumhuriyet` 9 yerde (6'sı `main`de de var).
Bu dilim üç yeni noktaya ve komşularına eklenince Bölüm 1'de YANLIŞ kalmaz.

Ek: Chiredzi/Beitbridge/Rutenga `kaynak:`ı komşunun iç notunu («YANLIŞ SAHİP ... [ONERI] ... TDV ... id ingiltere →
ingiliz-guney-rodezya») aynen kopyalamış; 1965-1979 dilimlerinin komşuda dayanağı Britannica (yasak kaynak), kopyada
«ansiklopedi düzeyinde» diye yazılmış (zincirleme devralma).

## Beşinci örneklem: gezi-arap4-3012 yeni aralığı (826349a5c..6c2991f61, tohum 30122026, 16 kayıt)

Havuz: **207 kayıt** (198 yerleşim dilimi + 9 madde; 24 veri dosyası; yeni ya da gün/sahip/kaynak/metin değişen;
yalnız kamera sayılmadı). `kaynak:`ında «gün komşudan» yazan 62. Tabakalar: 4 «gün komşudan» + 4 1914-1918
Irak/Suriye + 8 öteki (mulberry32 + Fisher-Yates). Örnekte madde çıkmadı. Kaynaklar 30.12.2026'da indirilip
metninden (Emhemmed s.108-109 sayfa görüntüsünden) okundu: D:\atlas-gecici\kasa-3012\ornek5. TDV'ye istek yok,
veri düzeltilmedi.

| # | Kayıt · iddia | Okunan | Sonuç |
|---|---|---|---|
| 1 | Krak isg 1920-07-24 – 1923-07-24 manda (komşu Trablusşam) | komşunun dayanağı yalnız TDV | **AÇILAMADI.** |
| 2 | Serîr s 1943-01-23 – 1951-12-24 İngiliz askerî idaresi (komşu Bingazi) | Emhemmed 2021 s.108-109; Fanack | **BEYANLI.** «Ocak 1943 sonu», 24.12.1951 var. 23 Ocak günü komşunun açılan kaynağında yok (Fanack yalnız ay, o da Trablus için). |
| 3 | Mohaç isg 1918-12-01 – 1921-08-22 (komşu Peçuy) | MNL Baranya | **BEYANLI.** 22.8.1921 var; 1.12.1918 künye bölmesi (Peçuy'da beyanlı); işgalin 14.11'de başladığı Pécs için yazılı. |
| 4 | Tâzirbû s 1943-01-23 – 1951-12-24 (komşu Bingazi) | 2 ile aynı | **BEYANLI.** |
| 5 | Mısyâf isg 1918-10-20 – 1920-07-25 suriye-arap-kralligi (abi merkez Hama) | London Gazette 31087 s.15190 | **BEYANSIZ** (sahip). 20 Ekim'de Hama'ya giren İngiliz zırhlı araçları; Arap idaresi o gün için metinde yok. Bitiş komşudan (TDV, açılmadı). |
| 6 | Baalbek isg 1918-10-23 – 1920-07-24 suriye-arap | LG 31498 s.10191 | **YANLIŞ** (başlangıç). Gösterilen kaynak bölünmeyi **22** Ekim 1918 diye verir; kayıt 23'ü beyansız yazmış (öteki kayıtlarda 23 «TDV maddesi» diye beyanlı). |
| 7 | Katna isg 1918-10-15 – 1920-07-25 suriye-arap (abi merkez Humus) | LG 31087 s.15190 | **BEYANSIZ** (sahip). 15 Ekim'de Humus'a varan İngiliz 5. Süvari Tümeni; Arap idaresi yok. |
| 8 | Tedmür isg 1918-10-23 – 1920-07-24 | LG 31498 | **YANLIŞ** (6 ile aynı). |
| 9 | Serîr s 1931-01-24 – 1943-01-23 italya (abi merkez Kufra) | HC Deb 2.2.1931 | **BEYANSIZ** (bitiş). 24.1.1931 var. Seçilen abi merkez Kufra'da İtalyan idaresi 1.3.1941'de bitiyor (atlasın kendi Kufra dilimi; Emhemmed: Mart 1941); 1943'e uzatmanın tanığı ve beyanı yok. |
| 10 | Tiberya isg 1918-09-25 ingiltere | LG 31087 s.15189 | **VAR.** 24 Eylül'ün «ertesi günü». (Bitiş 1920-07-01 sonraki dilimin kaynağına dayanır.) |
| 11 | Kerak isg 1918-10-23 – 1920-07-24 suriye-arap | LG 31498 | **YANLIŞ** (6 ile aynı). Ayrıca bitiş 24.7.1920 kaynakta yok ve 1921-02-01'e dek isg boş: harita Osmanlı'ya geri döner. |
| 12 | Şerşel s 1832-11-22 – 1840-03-15 abdulkadir | Fondation Napoléon; Montrond II | **BEYANLI** (başlangıç komşudan, TDV). 30.5.1837 ve 15 Mart (1840) var. |
| 13 | Lübnan d 1850-01-01 – 1861-06-09 («komşu Ba'lebek'ten») | komşu kayıt | **BEYANSIZ.** Ba'lebek'te 1861-06-09 günü YOK (d: 1850-1923 tek dilim, `kaynak:`sız). Arap4 dilimi bölmüş, eski atıf cümlesi kalmış. |
| 14 | Medea s 1832-11-22 – 1840-05-17 abdulkadir | 12 ile aynı | **BEYANLI.** 17 Mayıs (1840) var. |
| 15 | Betar isg 1917-12-09 – 1920-07-01 («gün Kudüs'ten») | komşunun dayanağı yalnız TDV | **AÇILAMADI.** |
| 16 | Sokna s 1281-01-01 – 1350-01-01 kanem-bornu | UNESCO GHA IV (tam metin) | **BEYANLI.** Zella/Vaddân, XIV. yy ortası, 1258-59 elçileri var; Sokna adı yok. |

Sayılar: VAR 1 · YANLIŞ 3 · BEYANLI 6 · BEYANSIZ 4 · AÇILAMADI 2. YANLIŞ+BEYANSIZ = 7 → **birleşemez** (6c2991f61 için).
(22/23 Ekim üçlüsü TDV gününe bağlanıp beyan edilse bile 4 BEYANSIZ kalır.)

Kalıpların havuzdaki sayısı (betik):
- LG 31498'e dayanıp 23 Ekim'i açıklamayan `1918-10-23` başlangıcı: 13 kayıttan **5** (Amman, Kerak, Ba'lebek, Dibon, Tedmür).
- İngiliz girişi gününden Arap sahipliği (LG 31087): **4** yerleşim (Humus, Hama, Mısyâf, Katna; ayrıca m-017343 aynı kümede,
  tek tek okunmadı). Aynı dalda Ba'lebek, Krak, Lübnan 23 Ekim'e dek `ingiltere`. Tarihen Arap idaresi kurulmuş olabilir;
  gösterilen kaynak söylemiyor.
- İtalya bitişi 1943-01-23, abi merkez Kufra: **4** (Serîr, Tâzirbû, Rebyâne, Serîr Kalanşû).
- Arap isg'si 1920-07-24'te bitip ardılı 1921-02-01 olan (6 ay Osmanlı'ya dönüş): **4** (Amman, Kerak, Dibon, Bozra).
- «komşu Ba'lebek» atfı olup günü Ba'lebek'te bulunmayan: **2** (Lübnan d 1850-1861 ve 1915-1923).

İşgal/egemenlik kalıbı: örneklenen 1917-1923 dilimleri `isg:`de, bitiş 24.7.1923 imza günü. Aykırı: askerî idare `s:`ye
yazılmış (libya-ingiliz-askeri-idaresi vb.; havuzda `s:` askerî idare dilimi **10**; örnekte #2, #4). Mevcut atlas
konvansiyonu (Bingazi) izlenmiş; 10.2.1947 Paris Antlaşması'na kadar egemenlik İtalya'dadır. Veri düzeltilmedi.

## Altıncı örneklem: gezi-dogu-asya2-3012 (Güneydoğu Asya, 2420355ee..25bb67208, tohum 30122026, 16 kayıt)

Havuz: **224 kayıt** (102 yerleşim dilimi + 122 madde, 15'i yeni; 6 veri dosyası; yalnız kamera sayılmadı). Devralınan 10.
Tabakalar: 5 devralınan + 4 madde + 7 kalan (mulberry32). Kaynaklar 30.12.2026'da indirilip metninden okundu:
D:\atlas-gecici\kasa-3012\ornek6 (Hall 1981, Harvey 1925, Savada 1995, Indian Independence Act, NAM). DTIC PDF 403
verdi, dolanılmadı; aynı belge archive.org'un açık DTIC_ADA301929 metninden okundu. TDV'ye istek yok, veri düzeltilmedi.

| # | Kayıt · iddia | Okunan | Sonuç |
|---|---|---|---|
| 1 | Siak s 1400-1477 Malay Sultanlıkları (abi merkez Kampar, Bengkalis) | Hall s.227 | **BEYANLI.** Kampar, Bengkalis listede; Siak adı listede yok. |
| 2 | Pagan s 1544-1555 toungoo (abi merkez Myingyan) | Harvey s.158 | **BEYANLI.** Myingyan'a dek kalıcı alındı; Pagan'da taç giydi. |
| 3 | Aijal s 1947-08-15 Hindistan (gün komşudan Assam) | Act 1947 | **VAR.** |
| 4 | Trowulan s 1587-1615 boşluk (abi merkez Surabaya) | Hall s.305-308 | **BEYANLI.** 1615 Virasaba (Mojokerto çevresi) metinde var. |
| 5 | Nakhon Phanom s 1707-1828-11-01 vientiane (gün Vientiane'dan) | Savada bl.1; komşu kayıt ve m-027221 | **BEYANLI** (sahip, yıl). Aykırılık: komşunun 1 Kasım günü kaynaksız («atlas penceresi»); zincirleme devralma, yeni kayıt bunu söylemiyor. |
| 6 | m-030266 26.10.1955 Vietnam Cumhuriyeti | Hall bl.50 | **VAR.** |
| 7 | m-944136 1459 Malaka, Kampar ve Indragiri | Hall s.227 | **BEYANLI.** |
| 8 | m-031434 26.3.1989 Laos seçimi | Savada | **VAR.** |
| 9 | m-025462 1602 Banten İngiliz ticarethanesi | Hall | **VAR.** |
| 10 | Halin s 1281-1297 pagan (abi merkez Pagan) | Harvey | **BEYANLI.** |
| 11 | m-944130 19.2.1810 İngiltere Ambon ve Ternate'yi aldı | Hall bl.28 | **YANLIŞ** (devlet). Madde **Banten Sultanlığı** kronolojisinde, «toprak-kayip» olarak; kaybeden Hollanda'dır (hollanda-dogu-hint). Yıl doğru, gün atlastan (beyanlı). |
| 12 | m-944127 1616 Mataram Pasuruan'ı aldı | Hall s.306 | **BEYANLI.** |
| 13 | Myitkyina s 23.4.1752-1886 konbaung | Harvey s.218-222 | **BEYANLI.** Gün metinde yok; 1752'de Mogaung direnişi ayrı merkezdi, sonra Alaungpaya'ya katıldı. |
| 14 | m-025966 1699 Johor hanedan değişikliği | Hall bl.19 | **VAR.** |
| 15 | Pakokku isg 28.11.1885-1.1.1886 ingiltere | Hall bl.34; NAM (Mandalay'ın kaynağı) | **BEYANLI.** |
| 16 | Xieng Khouang s 1707-1831 Laos krallıkları | Hall s.473-475; Savada | **BEYANLI.** 1831 ilhakı Savada'da var. |

Sayılar: VAR 5 · YANLIŞ 1 · BEYANLI 10 · BEYANSIZ 0 · AÇILAMADI 0. YANLIŞ+BEYANSIZ = 1 → **birleşebilir** (sınırda).
#5 BEYANSIZ sayılırsa 2 olur; birleşmeden önce aşağıdaki ilk iki kalıbın düzeltilmesi önerilir.

Kalıplar:
- Yanlış devlet kronolojisi: yeni 15 maddeden **2** (m-944130, m-944131; ikisi de Banten'de). m-944131'in kaynağı da yok (beyanlı).
- Kaynaksız pencere günü 1828-11-01 komşudan: havuzda **2** dilim (Nakhon Phanom vientiane ve siyam).
- İşgal/egemenlik: havuzda 9 `isg:` dilimi; #15 doğru. Aykırı: Ternate 1810-1817 savaş işgali `s:` ingiltere (havuzda 1; komşusu Ambon da `s:`).

## Altıncı örneklem: gezi-afrika-3012 = 607ca78cb (tohum 30122026, 14 + 2 + Kumasi)

Aralık f4288136a..607ca78cb. Değişen kayıt 89 (yalnız kamera ya da dilim sırası değişimi sayılmadı), önceki turlarda bakılan 15
çıkınca **havuz 74**; mulberry32 + Fisher-Yates. Kaynaklar 30.12.2026'da indirilip metninden okundu
(D:\atlas-gecici\kasa-3012\ornek7). TDV'ye istek yok, 401/403 dolanılmadı, veri düzeltilmedi.

| # | Kayıt | Okunan | Sonuç |
|---|---|---|---|
| 1 | m-945128 Ngaunder 28.6.1915 | Lucas, Empire at War IV, s.97-98 | **VAR.** |
| 2 | Diouloulou | history.state.gov mali/senegal, MJP ml.htm | **BEYANLI.** 20.6 ve 20.8.1960 var; 1889 okunmadı. |
| 3 | m-945121 Allada 1724 | UNESCO GHA V s.437; Dalzel 1793 (sayfa görüntüsü: «1724 and 1727»; OCR 1721 okuyor) | **VAR.** |
| 4 | Begoro 8.2.1888 | bmarchives.org (yalnız boş uygulama kabuğu geldi) | **AÇILAMADI.** Kayıt belgelerin okunmadığını beyan ediyor. |
| 5 | Victoria Falls | history.state.gov zimbabwe; HC Deb 11.11.1965; Zimbabwe Act s.1 | **BEYANLI** (Hwange zinciri). 1953 ve 1979 Hansard tartışmaları bulunup okunmadı. |
| 6 | Marua isg 1914-12 | Lucas IV s.93 | **VAR.** |
| 7 | Kamina | BM S/4557 par.79; FRUS XX d411; history.state.gov drc | **BEYANLI.** |
| 8 | Nganda | 2 numara ile aynı | **BEYANLI.** |
| 9 | Karoi | 5 numara ile aynı | **BEYANLI.** |
| 10 | Mansa Konko | history.state.gov gambia | **BEYANLI.** 18.2.1965 var. |
| 11 | Kakindu | history.state.gov tanzania; Byrnes metni (countrystudies.us/uganda/10.htm) | **BEYANLI.** 1.11.1978 var. |
| 12 | Kwale | nairobi.go.ke/history; history.state.gov kenya | **BEYANLI.** |
| 13 | m-945129 Kagera 1.11.1978 | Byrnes metni (aynı kopya); FRUS 1977-80 XVII/2 d157 | **VAR.** «1.800 km²» okunan sayfada yok. |
| 14 | Kau-ur | history.state.gov gambia | **BEYANLI.** |

Sayılar: VAR 4 · YANLIŞ 0 · BEYANLI 9 · BEYANSIZ 0 · AÇILAMADI 1.

**Düzeltilen kalıp ve Kumasi.** Bignona ve Bounkiling: 1960-06-20..08-20 mali-federasyonu **VAR** (history.state.gov + MJP).
Kumasi 20.1.1896: Lobban, Imperial Incarceration bölüm 7 (CUP açık PDF) **VAR** (17 Ocak Cuma giriş, 20 Ocak tutuklamalar;
«Asante was not annexed in 1896»). Önceki BEYANSIZ kapandı.

**Kalıp taraması** (betik, bütün data/yerlesimler*.js): `fransa-cumhuriyet` ile 1960-08-20 ya da 09-22'de biten dilim
f4288136a'da 6, 607ca78cb'de **0**; dokuz Senegal noktasının dokuzunda federasyon dilimi var. Senegal/Mali'de bugüne uzanan
46 noktanın 40'ında dilim tam; kalan 6'sı (Mali çölü 1-5, Taoudenni) 1960-09-22'de başlayan modern kapsama noktası, bu kalıp değil.

**Notlar (yalnız okundu).** #728: 18.2.1965 var; 10.8.1889 antlaşması okunmadı (beyanlı). #729: 1724-1727, Mart 1727
(Snelgrave «March 1726-7»), 14.4.1882, 3.12.1892 var; Abomey 1893'ün TDV dayanağı açılmadı. #730: 1.11.1978 var; bitiş
Ocak 1979'un dayanağı («within two months», Byrnes s.203-204) **AÇILAMADI** (archive.org 401; LoC adresi 404).

### Hüküm

YANLIŞ+BEYANSIZ = **0** → **birleşebilir** (607ca78cb).

## Sekizinci örneklem: gezi-dogu-asya2 · levant · eritre-somali (tohum 30122026)

Betik: D:\atlas-gecici\kasa-3012\ornek8-betik (havuz.js, a.js, b.js, c.js); mulberry32 + Fisher-Yates. Kaynaklar 30.12.2026'da
indirilip metninden okundu (ornek8\dl; Hall ve Harvey metni ornek6, Emhemmed ve LG sayfaları ornek5 kopyasından).
TDV'ye istek yok, veri düzeltilmedi. A/2188'in ilk iki adresi belge vermedi (uygulama kabuğu); UN kayıt 624014'ün açık PDF'i okundu.

### A) gezi-dogu-asya2-3012 = ce9f91dee

Havuz: 25bb67208..ce9f91dee **160** (146 dilim, 13 madde, 1 künye) → 6; 2420355ee..ce9f91dee **368** (238, 129, 1), önceki 16 ve
ilk 6 çıkınca **337** → 10. Birim: yeni ya da değişen dilim/madde (yalnız kamera sayılmadı).

| # | Kayıt · iddia | Okunan | Sonuç |
|---|---|---|---|
| 1 | Rembang isg 1811-09-17..1816-08-19 İngiltere | Hall s.522, 581 | BEYANLI (iki gün var, yer adı yok) |
| 2 | Jian'ou san-fan 1674-1676 | CHGIS hvd_40228 (yalnız varlık) | BEYANLI |
| 3 | Naha meiji 1879-03-27..1945-04-01 | kayıt beyanı | BEYANLI (uçlar okunmadı) |
| 4 | Surabaya mataram 1625..1743 | Hall s.306-308 | BEYANLI (1625 var) |
| 5 | Bandung hollanda-dogu-hint 1811..1816 | Hall s.522, 581 | BEYANLI |
| 6 | Banda Neira isg 1810..1817 | Hall bl.28 | BEYANLI (yıl) |
| 7 | Shexian qing 1861-09-05..1912 | kayıt beyanı | BEYANLI |
| 8 | m-026311 Mayıs 1764 Manila iadesi | Dolan (DTIC ADA264998) | VAR |
| 9 | m-026245 1752 hanedan kuruluşu | Harvey | VAR (yıl; Harvey bastırmayı 1752-7'ye yayar) |
| 10 | Savannakhet siyam 1828..1893 | kayıt beyanı; Hall | BEYANLI |
| 11 | Hirara ryukyu 1500..1879 | Kerr (1500 Miyako seferi) | BEYANLI (1500 var) |
| 12 | Medan malay-sultanliklari 1400..1528 | Hall s.227 | BEYANLI |
| 13 | Demak isg 1811-09-17..1816-08-19 | Hall s.522, 581 | BEYANLI |
| 14 | m-024943 1511 Malaka | Hall bl.13, 19 | **BEYANSIZ**: «yaklaşık 40 günlük kuşatma» gösterilen kaynakta bulunamadı (metin araması); gün beyanlı, süre değil. Dal eski kaynağı Hall ile değiştirdi. |
| 15 | m-027792 1863-08-11 Kamboçya himayesi | LoC (Ağustos 1863), MJP (11 Ağustos) | VAR |
| 16 | Nemuro japonya 1947-05-03 | kayıt beyanı | BEYANLI |

Sayılar: VAR 3 · YANLIŞ 0 · BEYANLI 12 · BEYANSIZ 1 · AÇILAMADI 0. Önceki kusurların dördü **kapandı** (m-944130, m-944131
hollanda-dogu-hint'te; Ternate 1810-1817 isg:; 1828-11-01 ile biten/başlayan dilim 0). `s:`te İngiltere 2 dilim (Trowulan,
Bojonegoro; antlaşmayla devir beyanlı). **Hüküm: birleşebilir** (YANLIŞ+BEYANSIZ = 1).

### B) levant-3012 = a3a37f0db

Havuz: 6c2991f61..a3a37f0db **548** (441 dilim, 15 madde, 92 hat künyesi) → 14.

| # | Kayıt | Okunan | Sonuç |
|---|---|---|---|
| 1 | Ecdâbiye italya-cumhuriyeti 1946-1947 | Paris antlaşması md.23 (TIAS 1648, Bevans IV) | BEYANLI (15.9.1947 var) |
| 2 | Beyrut buyuk-lubnan 1923-1926 | Statesman's YB 1922; MJP lb1926 | VAR |
| 3 | Sebha italya-cumhuriyeti | TIAS | BEYANLI |
| 4 | Hama isg manda 1920-07-25..09-01 | gösterilen yalnız TDV | AÇILAMADI |
| 5 | Kuneytra isg Şam devleti 1920-09-01 | YB 1922; Hourani 1946 (Eylül 1920) | BEYANLI |
| 6 | d1950 Tunus-Libya k4 1947-09-15 | TIAS | VAR |
| 7 | el-Katrûn Fransız Fizan 1947-1951 | TIAS | BEYANLI |
| 8 | Zilla İngiliz idaresi 1947-1951 | TIAS | BEYANLI |
| 9 | Kerak isg Ürdün 1921-02-01 | yalnız beyan (TDV; gün künyeden) | BEYANLI |
| 10 | Tedmür isg Şam devleti | YB 1922; Hourani | BEYANLI |
| 11 | Kufra isg Fransa 1941-03-01..1943-01-23 | Playfair I böl.XV | BEYANLI (1.3 var) |
| 12 | lv30 Nijer-Libya hattı 1946-1947 | TIAS | VAR |
| 13 | Muhambal manda 1925-1946 | Hourani («As from January, 1925») | BEYANLI; atıf döngüsel («Muhambal'dan devralındı») |
| 14 | lv30 Ürdün-Şam hattı 1923-1925 | YB 1923 (Imtar, Jabal Druz); Hourani | VAR |

Sayılar: VAR 4 · YANLIŞ 0 · BEYANLI 9 · BEYANSIZ 0 · AÇILAMADI 1.
gezi-arap4'ün 7 kusuru **kapandı**: Baalbek, Tedmür, Kerak (23 Ekim artık TDV / LG 22 diye beyanlı); Mısyâf, Katna (23'üne dek
İngiltere); Serîr (1943 İtalyan bitişi kalktı); Lübnan 1850-1861 (Ba'lebek `d:` 1850'de başlıyor; 9 Haziran 1861 Reyhan'da var).
Betik (yerlesimler + devletler): beyansız LG31498 `1918-10-23` 0 · Arap isg 1920-07-24 sonrası boşluk 0 · `italya` 1943-01-23
bitişi 0 · 15.9.1947 öncesi Libya `s:` askerî idare 0. Amman-Kerak 1920-21 artık filistin-mandasi (Osmanlı'ya dönüş yok).
Cebel Dürzî (Hourani: Nisan 1922) ve Büyük Lübnan (1.9.1920) başlangıçları kaynakta var; Halep/Şam hükûmetleri yalnız ay (beyanlı).
Ek (örnek dışı, sayılmadı): Halep `isg:` Arap 1918-10-27 başlıyor, kayıt TDV iç çelişkisini (23/27) beyan ediyor; LG 31087
s.15190 Arap birliğinin 25-26 Ekim gecesi girdiğini yazar, bu kayıtta ve beyanında yok: çelişki defterlik.
**Hüküm: birleşebilir** (0).

### C) eritre-somali-3012 = 311fd0a61

Havuz: 607ca78cb sonrası değişen **47 nokta** → 10 (yalnız 1941-1952 iddiaları). Okunan: Rodd (BMA), Playfair I böl.XXI/XXIII,
The Abyssinian Campaigns, TIAS 1648, A/2188, FRUS 1950 V d910.
**VAR 5** (Asmara 1.4, Galkayo 20.3, Bosaso 5.5, Obbiya 13.4, Berâve 24.2) · **BEYANLI 5** (Zula, Arkîko, Ceel Buur, Debârve:
gün komşudan; Bulo Burte: «Left from» günü) · YANLIŞ 0 · BEYANSIZ 0 · AÇILAMADI 0.
Üç uç **VAR**: 15.9.1947 yürürlük (TIAS), 15.9.1952 yetki devri (A/2188 par.766-769), 1.4.1950 (FRUS d910). 15.9.1947 öncesi
`s:` askerî idare kalmadı. **Hüküm: birleşebilir** (0).

## gezi-orta-asya-3012 = 1cb964325

Aralık: 25bb672087..1cb964325 (8 commit; ce9f91dee dalın atası değil, ortak taban alındı). Havuz **1017** (963 dilim, 48 madde, 6 diğer).
Tohum 30122026, tabakalı 18: Jülyen 5 · abi merkez 6 · madde 4 · öteki dilim 3. Okunan: Schuyler I-II (archive.org), UNESCO HCCA V-VI
(archive.org metin katmanı; unesdoc PDF vermedi), Sargent 2004 (files.ethz.ch), Tarikh-i-Rashidi (archive.org). TDV'ye istek yok.

| # | Kayıt | Okunan | Sonuç |
|---|---|---|---|
| 1 | m-015810 Türkistan 1864-06-24 | Schuyler I (yalnız Haziran) | BEYANLI (gün teyitsiz; 12+12 hesabı doğru) |
| 2 | İstaravşan rusya 1866-10-14 | Schuyler I | VAR (= 2 Ekim Jülyen) |
| 3 | devletler hokand t 1876-03-02 | Schuyler II | VAR (= 19 Şubat) |
| 4 | m-945038 Kızılkum 1873-08-24 | Schuyler II; HCCA VI s.46, 125 | VAR (= 12 Ağustos) |
| 5 | kart Hokand olay anahtarı 03-02 | Schuyler II | VAR |
| 6 | Spin Boldak durrani 1747-1773 (abi Kandehar, zincir Nâdirâbâd) | HCCA V (merkez) | BEYANLI; bağ kaynaksız |
| 7 | Stepnogorsk sovyet 1917-11..1918-06 (abi Kökçetav) | merkez dönemi kaynaksız | BEYANSIZ |
| 8 | Vanç hokand 1839-1845 (abi Darvaz) | HCCA V s.232 (Vanç Darvaz şahında) | BEYANLI |
| 9 | Gülran buhara 1507-1510 (abi Herat) | merkez: olay kaynağı (TDV, açılmadı) | BEYANLI; bağ kaynaksız |
| 10 | Zâbol safevi 1510-1736 (abi Zerenc) | merkez dönemi kaynaksız | BEYANSIZ |
| 11 | Navoiy cagatay 1281-1370 (abi Buhara) | merkez: TDV bölge cümlesi | BEYANLI; bağ kaynaksız |
| 12 | m-945037 Darvaz-Karategin 1878 | HCCA V s.232 | BEYANSIZ: sayfada yalnız 1877-78 kışı Darvaz; «Karategin'i kattı» ve «son şah Buhara'ya götürüldü» yok |
| 13 | m-945035 Narın 1867 | Bartol'd, Kirgizy (rusneb 403) | AÇILAMADI |
| 14 | m-945019 Herat 1750 | HCCA V | VAR |
| 15 | m-945039 Bayramali 1918-08-12 | Sargent s.11-12 | VAR |
| 16 | Kökçetav kazak 1468-1500 | Rashidi (870/1465-66); HCCA V | BEYANLI |
| 17 | Aralsk sovyet → 1918-04-30 | HCCA VI (30 Nisan 1918) | VAR (değişen uç) |
| 18 | Hîve hive 1539-1593 | HCCA V | VAR (kayıtta kaynak alanı yok) |

Sayılar: VAR 8 · YANLIŞ 0 · BEYANLI 6 · BEYANSIZ 3 · AÇILAMADI 1.
(a) Jülyen: örneklemdeki çevrimlerin hesabı doğru; iki gün ic_not / gun alanında yazılı; eski günde kalan kırılma görülmedi.
(b) Kalıp (betik, `ABİ MERKEZ:` yazılı 564 dilim): bağı gösteren kaynak atfı olmayan **475** (desenle sayım, yaklaşık) ·
merkezin örtüşen dönemi **kaynak alansız 149** (7 ve 10 bu sınıfta) · merkez dönemi de devralma (**zincirleme**) **30** ·
merkezde aynı sahipli dönem eşleşmeyen 88 (bir kısmı Nâdirâbâd gibi zincirin başka kayıttan alınması; ayrıca incelenmedi).
**Hüküm: birleşemez** (YANLIŞ+BEYANSIZ 3 > 1). Gereken: m-945037'nin iki iddiası kaynaklansın ya da çıkarılsın; 149 dilimde
merkez dönemi kaynaklansın ya da «merkez dönemi kaynaksız» beyan edilsin; 30 zincirleme devralma çözülsün; bağ cümlelerine kaynak.

## gezi-orta-asya-3012 = 7734747a5 (yeniden örneklem, KASA düzeltmesi sonrası)

Tohum 30122026; önceki bölümde bakılanlar hariç. Havuz ① 1cb964325..7734747a5: **866** (863 dilim, 3 madde; bakılmamış 856).
Havuz ② 25bb672087..7734747a5 (ce9f91dee dalın atası değil): **1126** (1076 dilim, 49 madde, 1 devlet; bakılmamış ve ①'de seçilmemiş 1101).
Gerekçeli bağ havuzu («bağ gerekçesi (kaynak okunmadı)»): **207**. Okunan: UNESCO HCCA V-VI (archive.org PDF, sayfa metni; V s.119, s.232 ve VI s.41 görüntü),
Bartol'd 1927 (archive.org), Sargent 2004, Imperial Gazetteer Afghanistan 1908, Омск 2022, Tarikh-i-Rashidi (metin). TDV'ye istek yok.

| # | Kayıt | Sonuç |
|---|---|---|
| A1 | Ebîverd transkaspi 1918-07-14 (abi Aşkabad) | BEYANLI (merkez günü Sargent'ta var) |
| A2 | Betpakdala kazakistan 1991 | BEYANLI (VI s.257) |
| A3 | Balkanabat turkistan-ossc 1920 | BEYANLI; bağın «aynı vergi topluluğu» sözü V s.66'dan fazlasını söylüyor |
| A4 | Andican rusya-gecici-hukumet 1917 | BEYANLI |
| A5 | Kalât (Zâbul) safevi 1622 | BEYANLI (Gazetteer s.71, V s.260 doğru) |
| A6 | Tarin Kowt babur 1526 | BEYANLI (Gazetteer s.61, V s.279 doğru) |
| A7 | Kalât (Zâbul) timurlu 1383 | BEYANLI (merkez TDV, açılmadı) |
| A8 | Nehbandân afsar 1736 | BEYANLI |
| B1 | Atbasar kolçak 1918-19 | BEYANLI (Омск s.13, s.178) |
| B2 | Navoiy buhara-hc 1920 | BEYANLI (V s.57, 60; Çetin açılmadı) |
| B3 | Ölgiy yuan | BEYANLI (V s.142, 222) |
| B4 | Gazne durrani 1747 | VAR (V s.289-290) |
| B5 | Qaranghu Toghai buhara 1584-1646 | BEYANLI; bağ cümlesi (V değil, Gazetteer s.83) XIX. yy Murad Bey'i anlatıyor, XVI. yy bağını göstermiyor |
| B6 | Belh cagatay 1227-1370 | BEYANLI (başlangıç kaynaksız diye yazılı; Rashidi) |
| B7 | Merv turkistan-ossc 1919-05..07-15 | VAR (Sargent s.33) |
| B8 | Kızılkum boşluk | BEYANLI |
| B9 | Almatı sovyet 1917-11-07 | BEYANLI (VI s.157 genel bölge cümlesi, Vernıy'i anmaz) |
| B10 | Karşi buhara 1512-1920 | VAR (V s.40-41; VI s.172, 311; başlangıç günü komşu dilimin ic_not'unda) |

①+② sayıları: **VAR 3 · YANLIŞ 0 · BEYANLI 15 · BEYANSIZ 0 · AÇILAMADI 0.**

**③ Özel**
- m-945037: VAR (V s.231-232, 1877-78 kışı). Küçük eksik: kaynak son şahın elinde kalanlara Panc'ın sol kıyısındaki emlâkdâr topraklarını da sayar; madde «yalnız» deyip bunu atlıyor.
- m-945044: VAR (Bartol'd 1927 s.229-230: işgal, Hudayar'ın itirazı, 1876'da Kaufman'ın Buhara mülkü saydığı).
- UNESCO sayfa numaraları: yeni 233 atıftan rastgele 10'u (V s.35, 42, 60, 70-71, 119-120, 142/210, 291-296; VI s.41, 43, 310) doğru sayfada. Hangi 12'sinin düzeltildiği listelenmemiş, tek tek o 12 sınanmadı.
- Gerekçeli 207'den 3: Betpakdala 1429 (aynı çöl), Janaozen 1600-1881 (Mangışlak yarımadası), Spin Boldak 1819 (Kandehar ovası ucu): **üçü de abi merkez bağı olarak makul**.
- Kayda değer (örneklem hükmüne girmedi): Janaozen/Mangışlak'ta «turkmen → 1881» ucu, merkezin kaynağı (V s.128, XVI-XVIII. yy) ile taşınmıyor; VI s.41 Mangıstav'ın Rus denetimine Hive'nin düşüşüyle (1873) girdiğini yazıyor, dalda Üstyurt ve Beyneu buna göre 1873'e çekilmişti.

**Hüküm: birleşebilir** (YANLIŞ+BEYANSIZ 0).

## viki-dunya-3012 = 54eafbdd1 (e7a6d665f sonrası 4 commit; tohum 30122026, 12 kayıt)

Havuz **260** (246 dilim, 13 madde, 1 devlet). Sayfalar açıldı: Lao National Assembly, FRUS 1961-63 c.19 b.76, history.state.gov (Kongo, Ruanda), parlimen.gov.my, encyclopedia.com (Peláez Almengor), MJP Digithèque. Soru: kaynak o günü ve sahibi söylüyor mu.

| # | Kayıt | Sonuç |
|---|---|---|
| 1 | Surakarta endonezya 1946-07-15 | BEYANSIZ: gün değişti, kaynak hâlâ «Britannica (ilgili devlet/ülke maddesi)» (Huda yalnız CELISKI'de) |
| 2 | Vientiane 1975-12-02 | BEYANLI (gün ve devlet sayfada; yer adı yok) |
| 3 | Champasak 1975-12-02 | BEYANLI |
| 4 | Negeri Sembilan malaya-birligi → 1948-02-01 | BEYANSIZ: yeni bitiş gününü kayıttaki kaynak (1946 ucu, worldstatesmen) söylemiyor |
| 5 | Goa 1961-12-19 | VAR |
| 6 | Negeri Sembilan ingiliz-malaya 1948-02-01 | BEYANSIZ: gün yeni, kaynak «Britannica Federation of Malaya 1948» |
| 7 | Kabongo 1960-06-30 | BEYANLI |
| 8 | Bintulu 1963-09-16 | BEYANLI |
| 9 | Kigali 1962-07-01 | BEYANLI |
| 10 | m-014927 1823-07-01 | BEYANLI |
| 11 | m-018624 → 1956-04-07 | YANLIŞ (kayıt içi): t 7 Nisan, ama `gun`, `d` ve `kaynak` hâlâ «5 Nisan, TDV esas». Doğrusu 7 Nisan (MJP ortak bildiri metni; CELISKI Ç-TETUAN-1956 UNTS 22464); kayda yazılmalı |
| 12 | Luang Prabang 1975-12-02 | BEYANLI |

Sayılar: **VAR 1 · BEYANLI 7 · BEYANSIZ 3 · YANLIŞ 1 · AÇILAMADI 0.**
Yeni yazılan kaynak olan 8 kaydın 8'i günü ve sahibi taşıyor. Kusurlu 4 kayıt, «karar bekleyenler» commit'inde günü değişip kaynağı yenilenmeyen kayıtlar. Havuzda 20 kayıt hâlâ Britannica anıyor (çoğu 1948-02-01 Malaya dilimi); Tetuan/Larache dilimlerinde BOE metni «yalnız aramada özet gördüm» diye yazılı.

**Hüküm: birleşemez** (YANLIŞ+BEYANSIZ 4 > 1). Gereken: 1948-02-01 Malaya dilimlerine SI 1948/108 (ya da okunan akademik kaynak), Surakarta'ya Huda/Maryanto, m-018624 ve 1956-04-07 dilimlerine ortak bildiri/UNTS yazılsın.
