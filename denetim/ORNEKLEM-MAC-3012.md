# Bağımsız kaynak örneklemi: MAC dalları (HAVVA, 30.12.2026)

Yalnız metin okuma; veri değiştirilmedi. TDV'ye istek yapılmadı (örnekte TDV dayanaklı kayıt çıkmadı).

## Sonuç

| Dal | Örnek | VAR | HATA | AÇILAMADI |
|---|---|---|---|---|
| a) `gezi-amerika2-3012` (8b3dceafe) toplamı | 14 | 7 | 5 | 2 |
| - bunun `gezi-amerika-3012`'den gelen ABD kısmı (#1-4) | 4 | 0 | 4 | 0 |
| - bunun amerika2'nin yeni işi (#5-14) | 10 | 7 | 1 | 2 |
| b) `gezi-dogu-asya-3012` (1ead56ae4) | 8 | 3 | 3 | 2 |

**HATA >= 2 olan dallar:** `gezi-amerika2-3012` (5; dördü `gezi-amerika-3012` kaydı) · `gezi-amerika-3012` (4) · `gezi-dogu-asya-3012` (3).

Örneklem küçüktür; oran bütün dala genellenmemeli. #1-4 tek bir ortak cümleyi taşır (bağımsız dört hata değil, tek hatanın dört kopyası).

## Seçim yöntemi

- Tohum: `ORNEK-MAC-3012`. Her grupta adaylar `sha256(tohum|imza)` sırasına dizildi, ilk N alındı. Elle seçme ve yeniden çekme yok.
- Aday: aralıkta yeni ya da değişen, `kaynak` alanı dolu dilim/kronoloji nesnesi (yalnız `odak_yer` değişikliği sayılmadı). İmza: dosya + ad + nesne.
- Aralıklar: amerika2 `5a2727856..8b3dceafe` (birleşik tabanla ortak ata) · ABD grubu `82d2fe5c4..e95fca43b` (gezi-amerika-3012) · doğu Asya `82d2fe5c4..1ead56ae4`. Doğu Asya ucu tabanın içinde olduğundan `birlesik-3012...dal` farkı boştu; dalın kendi commit aralığı kullanıldı.
- Havuz: ABD 58 · Konfederasyon (Peru-Bolivya, 1835-39) 56 · Atacama/Lima 5 · karışık 11 · doğu Asya 40. Eksik grup olmadı.
- Hüküm kuralı: kaynağın dayanak gösterildiği gün metinde arandı. Metin kaydı yalanlıyor, günü/hassasiyeti vermiyor ya da kaynak kabul edilmiyorsa HATA. Kaynak hiç gösterilmemiş olan uç ayrıca not edildi.

## a) gezi-amerika2-3012

| # | Kayıt (dilim) | Hüküm | Metinde ne var |
|---|---|---|---|
| 1 | Little Rock, 1861-05-06..1865-05-04, Konfedere | HATA (bitiş) | NPS Kennesaw: "Arkansas - May 6, 1861" (başlangıç doğru). 1865 bitişi bu sayfada yok. NPS Appomattox (künyenin kendi kaynağı): "May 5, 1865- ... Jefferson Davis meets with his cabinet at Washington, Georgia, and the group dissolves" [U1][U2] |
| 2 | Norfolk, 1861-04-17..1865-05-04 | HATA (bitiş) | "Virginia - April 17, 1861" doğru; bitiş aynı biçimde 05-05 [U1][U2] |
| 3 | Mound Key, 1861-02-08..1865-05-04 | HATA (bitiş) | "Florida - January 10, 1861"; 02-08 künye kırpması beyanlı. Bitiş aynı [U1][U2] |
| 4 | New Orleans, 1861-02-08..1865-05-04 | HATA (bitiş) | "Louisiana - January 26, 1861"; başlangıç kırpması beyanlı. Bitiş aynı [U1][U2] |
| 5 | Santa Cruz de la Sierra, 1836-10-28..1839-01-20 | VAR | "mediante decreto del 28 de octubre de 1836, la creación de la confederación"; "batalla de Yungay el 20 de enero de 1839" [U3]; Memoria Chilena aynı 20 Ocak [U4] |
| 6 | Tumbes, aynı dilim | VAR | aynı cümleler [U3][U4] (yere özgü tanık değil) |
| 7 | Cusco, aynı dilim | VAR | aynı cümleler [U3][U4] (yere özgü tanık değil) |
| 8 | Lima, 1823-06-18..1823-07-16, İspanyol | VAR | "El 18 de junio ... los realistas hicieron su ingreso a Lima"; Canterac "abandonó dicha ciudad el 16 de julio" [U5] (HTML, sayfa no yok) |
| 9 | Lima, 1542-11-20..1821-07-28 | AÇILAMADI | Dialnet PDF: curl ve WebFetch bağlantı/TLS hatası (Chrome denenmedi). Kaydın kendisi "özet arama sonucundan okundu" diyor: okunmamış kaynak. Bitiş 1821-07-28 için `kaynak`ta dayanak yok [U6] |
| 10 | San Pedro de Atacama, 1884-04-04.., Şili | VAR | Barros: "Pacto de Tregua en 4 de abril de 1884" (PDF s.39/283); 23. paralel-Loa arasının Şili'ye katılmasının teyidi (PDF s.11) [U7] |
| 11 | Tocopilla, aynı dilim | VAR | aynı yerler [U7] |
| 12 | Tacna, 1824-12-09..1836-10-28 | AÇILAMADI | Açılacak kaynak yok: "Tacna'ya özgü gün BULUNAMADI; Ayacucho, abi merkez Arica". Arica'nın aynı dilimi de kaynaksız; Tacna-Arica bağını gösteren eser yazılmamış |
| 13 | Iquique, 1879-11-02..1883-10-20, Şili | HATA (başlangıç) | BCN Sintesis s.2: 1883 Ancón ile Tarapacá devri; dn.3: 20 Ekim 1883 (bitiş doğru) [U8]. 1879-11-02 kaynakta yok, "atlasın Pisagua maddesi"nden alınmış (atlas dayanak olamaz). 2 Kasım Pisagua çıkarmasının günüdür [U9]; Iquique için 23 Kasım izi var [U10] (akademik değil, teyit sayılmaz; araştırılmalı) |
| 14 | Trois-Rivières, 1760-09-08..1763-02-10, İngiltere | VAR | DCB: "Later that day, 8 September, the British entered Montreal"; bütün Kanada için teslim [U11]. Trois-Rivières adıyla değil; 1763 ucu bu kaynakta aranmadı |

## b) gezi-dogu-asya-3012

| # | Kayıt (dilim) | Hüküm | Metinde ne var |
|---|---|---|---|
| 15 | Fenghuangcheng, 1621-01-01..1912-02-12, Qing (zincir Liaoyang) | VAR (yalnız bitiş) | Feragat fermanı: 宣統三年十二月二十五日 = 1912年2月12日 [U12]. 1621 ucu için Liaoyang kaydında kaynak yok; verilen kaynak Leshou (Hebei) maddesi |
| 16 | Akkeshi, 1799..1868, Edo bakufu (yıl) | VAR | Umezawa s.81: 寛政十一年東蝦夷地を「当分上知」（暫定的に幕府が直轄） [U13]. Yazılı `record/609` adresi 404; PDF `record/609/files/` altında |
| 17 | Fenghuangcheng, 1368-09-14..1621, Ming (zincir Liaoyang) | **HATA** | Liaoyang'ın kaynağı Dadu/Hebei'yi anlatır. Ming shi j.2, Hongwu 4 (1371), 2. ay: 「元平章劉益以遼東降」 [U14]. Liaodong 1368'de Ming'e geçmemiş; uç yaklaşık 2,5 yıl erken |
| 18 | Şuri, 1945-04-01..1972-05-15, ABD idaresi | AÇILAMADI | Kaynak gösterilmemiş; "komşu noktalarla aynı zincir" deniyor, Naha/Nago/Urasoe/Nakijin'in aynı dilimi de kaynaksız |
| 19 | Yarlung, 1720-09-24..1912, Qing (Lhasa zinciri) | VAR | Petech s.68: "Galbi's forces reached Lhasa, which they occupied on 23/VIII = September 24th" [U15]. Yarlung-Lhasa bağını gösteren kaynak yazılmamış (beyanlı yaklaşıklık) |
| 20 | Fenghuangcheng, 1030-09-25..1116-06-12, Liao, `kesinlik: gun` | **HATA** (hassasiyet) | Jin shi j.2 yalnız ay verir: 「五月，斡魯等敗永昌」 [U16]; 12 Haziran ayın ilk günüdür (Liaoyang'ın sonraki dilimi "ay" diyor). 1030 ucu yazılı Liao shi j.2'de değil, j.17'de: 八月丙午 ... 擒延琳 [U17] (gün çevirisi sınanmadı) |
| 21 | Fenghuangcheng, 1932-03-09..1945-08-17, Mançukuo | **HATA** (kaynak türü) | Liaoyang dayanağı "BRIT Puyi" ve "BRIT Manchukuo" = Britannica; yasak kaynak. Metin açılmadı |
| 22 | Akkeshi, 1000..1799, `__BOSLUK__` | AÇILAMADI | "kaynak: bulunamadı" beyanı; açılacak metin yok |

Not: [U12], [U14], [U16], [U17] zh.wikisource'taki birincil metin kopyalarıdır (herkesin düzenleyebildiği site; akademik neşirle sınanmadı).

## Kaynak adresleri

- U1 https://www.nps.gov/kemo/learn/historyculture/wardeclared.htm
- U2 https://www.nps.gov/apco/learn/historyculture/surrender-events-after-appomattox.htm
- U3 http://www.scielo.org.pe/scielo.php?script=sci_arttext&pid=S2663-91302024000100347
- U4 https://www.memoriachilena.gob.cl/602/w3-article-639.html
- U5 https://www.scielo.org.mx/scielo.php?script=sci_arttext&pid=S0185-26202021000300157
- U6 https://dialnet.unirioja.es/descarga/articulo/5402648.pdf
- U7 https://obtienearchivo.bcn.cl/obtieneimagen?id=documentos%2F10221.1%2F70254%2F2%2F182470.pdf
- U8 https://obtienearchivo.bcn.cl/obtienearchivo?id=repositorio%2F10221%2F19751%2F5%2FSintesis+de+las+Relaciones+Bilaterales+Chile_Peru.pdf
- U9 https://www.memoriachilena.gob.cl/602/w3-article-693.html
- U10 https://www.archivochile.cl/Historia_de_Chile/sta-ma2/2/stamatexrel000019.pdf
- U11 https://www.biographi.ca/en/bio/rigaud_de_vaudreuil_de_cavagnial_pierre_de_4E.html
- U12 https://zh.wikisource.org/wiki/清帝遜位詔書
- U13 https://seisen.repo.nii.ac.jp/record/609/files/Umezawa_35.pdf
- U14 https://zh.wikisource.org/wiki/明史/卷2
- U15 https://archive.org/details/china-and-tibet-in-the-early-18th-century-history-of-the-establishment-of-chines
- U16 https://zh.wikisource.org/wiki/金史/卷2
- U17 https://zh.wikisource.org/wiki/遼史/卷17

## Örneklem dışında göze çarpanlar

- Konfedere künyesi `t: 1865-05-05`, dilimler ve m-015832 `1865-05-04`: atlas kendi içinde iki gün taşıyor.
- #8, #10, #11, #13 adresleri kayıtta tam URL olarak değil, kimlik/başlık olarak yazılı (#10, #11, #13 arama ile bulundu).

## İkinci örneklem: `amerika-duzelt-3012` (e938f6434)

**Sonuç: 14 kayıtta 10 VAR · 0 HATA · 4 AÇILAMADI. Toplam HATA 0: birleşebilir** (yalnız bu örneklem ölçüsünde).

Seçim: kayıt listesi `denetim/AMERIKA-ASYA-DUZELT-3012.tsv` (449 satır). Önceki 22 örnekle eşleşen 26 satır çıkarıldı. Tohum `ORNEK-MAC-3012-T2`, `sha256(tohum|satır)` sırası, ilk 7. "Düzeltildi" havuzu `islem=degisti` (177), "VAR" havuzu `sinif=VAR` ve `islem=ayni` (213). Gün ve olgu daldaki güncel veriden okundu. Kural: ufuk (1281/2000) dışındaki her uç bir kaynakta bulunduysa VAR; ortak uçta komşu dilimin gösterdiği kaynak sayıldı; bir uç için hiç kaynak gösterilmemişse AÇILAMADI. TDV'ye istek yapılmadı.

| # | Kayıt (daldaki hâli) | Küme | Hüküm | Metinde ne var |
|---|---|---|---|---|
| 23 | Los Adaes, 1865-05-05.., ABD | düzeltildi | VAR | "May 5, 1865 ... the group dissolves" [U2] (komşu dilimin kaynağı) |
| 24 | Cochabamba, 1836-10-28..1839-01-20 | düzeltildi | VAR | 28 Ekim 1836 kararnamesi, 20 Ocak 1839 Yungay [U3][U4]; ülke düzeyi, beyanlı |
| 25 | Fort Smith, 1861-05-06..1865-05-05, Konfedere | düzeltildi | VAR | "Arkansas - May 6, 1861" [U1]; 5 Mayıs [U2] |
| 26 | Nacogdoches, 1861-02-08..1865-05-05 | düzeltildi | VAR | "Texas - February 1, 1861" [U1] (02-08 kırpması beyanlı); [U2] |
| 27 | Taovaya, 1865-05-05.., ABD | düzeltildi | VAR | [U2] (komşu dilimin kaynağı) |
| 28 | Moundville, 1861-02-08..1865-05-05 | düzeltildi | VAR | "Alabama - January 11, 1861" [U1] (kırpma beyanlı); [U2] |
| 29 | Ica, 1836-10-28..1839-01-20 | düzeltildi | VAR | [U3][U4]; ülke düzeyi, beyanlı |
| 30 | Big Lick, 1776-07-04..1861-04-17, ABD | VAR | AÇILAMADI | 1861-04-17 komşu kaynakta doğru [U1]; 1776-07-04 için kaynak gösterilmemiş |
| 31 | Port-au-Prince (işgal), 1915-07-28..1934-08-15 | VAR | VAR | "landed in Port-au-Prince on July 28"; "departed in mid-August" [U18] (15 günü beyanlı) |
| 32 | Santa María de Ucayali, 1839-01-20.., Peru | VAR | VAR | 20 Ocak 1839 Yungay [U3][U4] (komşu kaynağı) |
| 33 | Vincennes, 1763-02-10..1778-08-01, İngiltere | VAR | AÇILAMADI | "In August 1778, Captain Leonard Helm ... claimed it" [U19] (ay; 1'i beyanlı); 1763-02-10 için kaynak gösterilmemiş |
| 34 | Loreto (Mojos), 1825-08-06..1836-10-28, Bolivya | VAR | AÇILAMADI | 28 Ekim 1836 doğru [U3]; 1825-08-06 için kaynak gösterilmemiş |
| 35 | Kituwa, 1791-07-02..1861-05-20, ABD | VAR | AÇILAMADI | "North Carolina - May 20, 1861" [U1]; 1791-07-02 için kaynak gösterilmemiş |
| 36 | Cusco, 1839-01-20.., Peru | VAR | VAR | 20 Ocak 1839 [U3][U4] (komşu kaynağı) |

Ek adresler: U18 https://countrystudies.us/haiti/14.htm ve /15.htm · U19 https://www.nps.gov/places/fort-sackville.htm

Not: TSV'de "VAR" denen ve `kaynak` alanı olmayan dilimlerde yalnız komşuyla ortak uç doğrulanabiliyor; TSV notu da "eski uç bu turda okunmadı" diyor. Birinci örneklemdeki doğu Asya ve Iquique bulguları bu bölümde yeniden sınanmadı.
