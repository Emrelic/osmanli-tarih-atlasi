# Bağımsız kaynak örneklemi: gezi-afrika-3012 ve gezi-arap4-3012 (30.12.2026)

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
Bu sonuç gezi turlarının kendi işi hakkında hüküm vermez; o iş için `d81507b34b` tabanlı ayrı örneklem gerekir.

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
