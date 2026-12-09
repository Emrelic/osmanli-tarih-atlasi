# CAPRAZ-1202 · B — çelişkiler

Örneklem: Osmanlı dışı çekirdek kronolojilerden (`data/kronoloji_*.js`; Bizans, Memlük, Balkan, Avrupa, ayrıca Rusya/Gürcistan/İskandinavya) `kaynak:` dolu ve günü kesin (`-01-01` olmayan) 2151 maddeden 120'si, tohum 1202 (mulberry32, Fisher-Yates). Madde dosyalarına dokunulmadı. Ayrıntı: `B.tsv`.

## Yanlış (1)

### B005 — İsveç kronolojisi, "Lesnaya Savaşı — ikmal kolu imha edildi", yazılı gün 1708-09-28
- Kaynak 1 (Rus/İsveç anlatısı): savaş 28 Eylül 1708'de, **Jülyen** takvimle (İsveç takvimiyle 29 Eylül).
- Kaynak 2 (Gregoryen karşılık): aynı gün **9 Ekim 1708** Gregoryen.
- Hüküm: tarih 1582-10-15 sonrasıdır; atlas kuralı (CLAUDE.md, Jülyen/Gregoryen sınırı) günü Gregoryen ister (1708-10-09). Madde Jülyen günü taşıyor; kırılma/madde birlikte taşınmalı. Olay ve yıl doğru, yalnız takvim hatası.
- Not: iki kaynak alt ajanın web arama özetlerine dayanır, sayfa gövdeleri okunamadı (aşağıya bak).

## Yanlış sayılmayan ama kontrol bekleyen
- **B065** (Lund, 1676-12-04): Britannica 4 Aralık; bir kaynak "4/14 Aralık" yazıyor. İsveç/Danimarka o tarihte Jülyen kullandığından 4 Aralık Jülyen, Gregoryen karşılığı 14 Aralık olabilir. B005 ile aynı türden olası takvim hatası; hakem kaynak gerek.
- **B118** (Hadım Süleyman Diu seferi, 1538-08-04): hiçbir kaynakta 4 Ağustos yok; Diu önüne varış 4 Eylül 1538. Ay yazım hatası olabilir (belirsiz).
- **B117** (Tunus 1574-09-12): Naki (OTAM 40, 2016) 13 Eylül; TDV'ye göre 12 Eylül; TDV okunamadığından belirsiz.
- **B093** (Vasvár): TDV 9 Ağustos, Batı kaynakları 10 Ağustos; atlas TDV gününü taşıyor (kural gereği doğru, belirsiz işaretli).
- **B081** (Paris Komünü "ilanı", 1871-03-18): 18 Mart ayaklanmanın başlangıcı, resmî ilan 28 Mart; başlık-gün uyuşmazlığı olabilir.
- **B018** (Cenova, XII. Louis, 1507-04-28): bulunan tek gün 29 Nisan (akademik olmayan kaynak).

## Sınırlar
- Bu ortamda `islamansiklopedisi.org.tr`, `dergipark.org.tr`, Britannica ve Wikipedia'ya WebFetch erişimi yoktu; doğrulamalar çoğunlukla WebSearch özetlerine dayanır. TDV gövdesi hiçbir maddede doğrudan okunmadı. "Doğru" kararlarının bir kısmı bu yüzden zayıf teyitlidir (not sütununa bak).
- Yalnız bir madde "yanlış" çıkması gerçek hata oranını göstermez; belirsiz/okunmadı maddeler (bkz. B.tsv) erişim kısıtı yüzünden kesinleşmedi.
