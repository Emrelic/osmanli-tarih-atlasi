# Birleştirme öncesi kaynak örneklemi (30.12.2026)

Dokuz dalın her birinde, `origin/main`e göre yeni ya da değişen ve kaynak veya not alanı dolu kayıtlardan sabit tohumla 8 rastgele kayıt seçildi; gün, yazılan kaynağın metninde arandı. Hiçbir veri değiştirilmedi.
`gezi-orta-3012`de işgal kaydı çıkan üç satır (Lille, Stavoren, Breda) görev tanımı gereği yenileriyle değiştirildi; bu üç yedek yalnız işgal dışı kayıtlardan çekildi.

- **Var:** gün ya da yıl kaynakta (gerekirse kaydın gösterdiği komşu kaydın kaynağında) okundu; kalan yaklaşıklık kayıtta beyanlı.
- **Hata:** kayıttaki kaynak o günü taşımıyor, kaynak yok ya da kural dışı kaynağa dayanıyor.
- **Açılamadı:** TDV ve Iranica (istek yapılmadı), engelli ya da bulunamayan sayfa. Doğru ya da yanlış demek değildir.

8 kayıt küçük bir örnektir; oranlar dalın tamamı için kesin sayı sayılmaz.

| Dal | Uç | Yeni/değişen kayıt | Bakılan | Var | Hata | Açılamadı |
|---|---|---|---|---|---|---|
| postit-havva-3012 | c2178a9cb | 73 | 8 | 8 | 0 | 0 |
| gezi-lab-3012 | 94850d66b | 46 | 8 | 8 | 0 | 0 |
| postit-umit-3012 | c1131ff04 | 56 | 8 | 7 | 0 | 1 |
| postit-kasa-3012 | 2d5a5cba9 | 12 | 8 | 5 | 0 | 3 |
| gezi-fransa-3012 | 9f4595ee4 | 18 | 8 | 5 | 1 | 2 |
| teyit-kunye-3012 | 4d20f03ed | 22 | 8 | 5 | 0 | 3 |
| gezi-kurulus-3012 | d56f39a4e | 80 | 8 | 3 | 0 | 5 |
| gezi-balkan-3012 | b57cfdb56 | 262 | 8 | 2 | 0 | 6 |
| **gezi-orta-3012** | 0a2f126f0 | 113 | 8 | 2 | **3** | 3 |
| **Toplam** | | | 72 | 45 | 4 | 23 |

## Geri dönmesi önerilen: gezi-orta-3012 (3/8)

1. **Legnano, 28.04.1945 - 18.06.1946 (İtalya)**, `data/yerlesimler_ms1_1281_yeni.js`: dilimde kaynak yok. Aynı kayıtta 1.11.1535'ten sonraki **12 dilimin hiçbirinde** kaynak yok; yerleşim alanı "zincir kaynakları dilimlerde" diyor. Muhtemelen Milano'dan devralındı, dilimlere yazılmalı.
2. **Annemasse, 2.08.1720 - 27.11.1792 (Sardinya)**, `data/yerlesimler_a78_avrupa.js`: kaynak alanı Saluzzo'yu anlatıyor ve "gün/yıl kaynakta yok" diyor. Dalın eklediği 27.11.1792 günü için kaynak yazılmamış.
3. **Floransa, 10.12.1807 - 1.05.1814 (Fransa)**, `data/yerlesimler.js`: dayanak Vikipedi. Metin eskiden kalma; dal yalnız bitişi değiştirdi. Yeni bitiş günü doğru (storiadifirenze.org, 1 Mayıs), ama bu dilime yazılmamış.

## Karar isteyen çelişki: Bağdat 1469 / 1470 (gezi-balkan-3012 ve gezi-kurulus-3012)

Ana sürümde Akkoyunlu'ya geçiş 95 yerde 1469. Bu iki dal **12 yerde 1470'e geri çevirmiş**, öteki 83'ü 1469 bırakmış. Örnekte Vâsıt ve Necef çıktı; ikisinin notunda hâlâ "ÇELİŞKİ, karar 1469" yazıyor.
1470 uydurma değil: R. Kılıç (DergiPark 219245) «Bağdat'ı (1470)» diyor. Ama verilmiş karara ters ve yerler arasında tutarsız. Ya 12 yer 1469'a dönmeli ya da karar yeniden açılmalı.

## Tek tek küçük kusurlar

| Dal | Kayıt | Kusur |
|---|---|---|
| gezi-fransa-3012 | Polotsk 30.08.1579 - 5.08.1772 (**hata**) | Kaynak alanı 1569 Lublin Birliği'ni anlatıyor; dilim artık 1579'da başlıyor. 1579 gününün kaynağı (Volkau) bir önceki dilimde yazılı, açılmadı |
| gezi-fransa-3012 | Natashquan 1661 | Kaynak 25 Şubat 1661 veriyor, dilim 1 Ocak'ta başlıyor |
| teyit-kunye-3012 | Pisa 27.04.1532 | Beyan eski günü (1 Mayıs) anıyor |
| gezi-kurulus-3012 | Kremençuk 1571 - 18.08.1649 | 1571 kaynakta var; bitiş günü yok ve beyan edilmemiş |
| postit-kasa-3012 | Artvin 28.03.1918 - 1.04.1920 | Metin "bitiş 17 Aralık 1918" diyor, dilim 1920'de bitiyor |
| postit-umit-3012 | Narva 6.09.1581 | Gösterilen Litvanya ansiklopedisi alıntısı yalnız yıl veriyor. Günü Tartu Üniversitesi arşivindeki bir metin arama sonucunda destekliyor, sayfa açılmadı |
| postit-umit-3012 | Atina Üniversitesi 15.05.1837 | Kaynak yalnız Mayıs diyor; beyanlı, ama gün ay hassasiyetine inmeli |
| postit-havva-3012, postit-umit-3012 | Benin 1897, Barbados 1628, Gottorp 1773, Gdańsk 1308 (iki dilim) | Günler doğru ve başka kaynakla teyitli; kaynak alanında hâlâ Britannica duruyor (25.12 kuralı) |
| gezi-fransa-3012 | Pskov 13.01.1510 | Gün doğru (Karamzin VII/1), ama kaynak alanında Vikipedi yazıyor |

## Kayıt kayıt sonuç

**postit-havva-3012** (8 var): Schwerin 1.12.1358 (ADB) · Maria Temrükovna 21.08.1561 (Morozova, Kavkazologiya 2017/1) · Ovonramwen 13.09.1897 (Lobban 2021) · Adolf de la Marck Nisan 1313 (Marchandisse 2001) · Barbados 29.03.1628 Jülyen = 8 Nisan (Williamson 1926) · Kanbâyet 1299 (Lal 1950) · Hüsrev Han Nisan 1320 (Lal) · Gottorp 1.06.1773 (ADB Saldern, lex.dk).

**gezi-lab-3012** (8 var): Ösel 26.09.1559 (Dansk Biografisk Leksikon) · Sveg, iki dilim, ve Frösön 1645 (SNL, lex.dk; ay Ağustos SNL'de, 23 günü komşu maddeden, ayrıca açılmadı) · Lviv 1.11.1918 (Encyclopedia of Ukraine) · Viyana Ağustos 1490 (Wien Museum eser adı) · Smolensk 31.07.1514 (Karamzin VII/2) · Novgorod 15.01.1478 (EBSCO).

**postit-umit-3012** (7 var): Odessa 17.01.1918 (takvim varsayımı beyanlı), 7.02.1920, 16.10.1941 ve 10.04.1944 (ESU, USHMM) · Akkirman 25.08.1944 (ESU Kilia; abi merkez beyanlı) · Gdańsk 13.11.1308 ve 19.10.1466 (Gedanopedia), iki dilim · Atina Üniversitesi Mayıs 1837 (Dakin). Açılamadı: Narva (vle.lt 403).

**postit-kasa-3012** (5 var): Zlatoust 13.07.1919, dilim ve madde (Başkurt Ansiklopedisi) · Artvin 28.03.1918 (TÜBA 2022) · Peşte ve Óbuda 4.08.1919 - Kasım ortası (mek.oszk.hu). Açılamadı (TDV): Bilecik, Batum, Artvin işgali.

**gezi-fransa-3012** (5 var): Smolensk · Novgorod · Pskov 13.01.1510 · Natashquan 1661 (DCB; uzaklık beyanlı) · Menorka 29.06.1756 (London Gazette 9602). Açılamadı (TDV): Bağdat 1393, Kûtülamâre 1917. Hata: Polotsk.

**teyit-kunye-3012** (5 var): Floransa 27.04.1532 (DBI, Matteo Strozzi) · Adalet Kararnâmeleri 18.01.1293 (Enciclopedia Dantesca, Enciclopedia Italiana) · Romanov 21.02 Jülyen = 3.03.1613 (Gale) · Pavia 13.11.1359 (Enciclopedia Italiana) · Pisa (gün eksikliği beyanlı). Açılamadı (TDV): Hadramut, üç dilim.

**gezi-kurulus-3012** (3 var): Necef 1470 (yukarıdaki çelişki) · Khojavend Kasım 1822 (Belgi 2012) · Kremençuk 1571. Açılamadı: Herat 1458 (tez), Luristan dilimi ve maddesi, Reşt, Şiraz (TDV, Iranica).

**gezi-balkan-3012** (2 var): Khojavend ve Berde Kasım 1822 (Belgi 2012). Açılamadı (TDV'ye dayanıyor): Oltenița, Leskofça, Kazvin, Karabağ 1747, Vâsıt, İbrail. 262 kayıtlık bu en büyük dal **pratikte sınanmamış sayılmalı.**

**gezi-orta-3012** (2 var): Siena 1.05.1814 (storiadifirenze.org) · Argos 1821 (gün bulunamadığı beyanlı). Açılamadı ya da gösterilmedi: Cenova 7.01.1815 (belirtilen sayfa bulunamadı), Legnano 1395 (Milano zinciri), Ukayr 1795 (kaynaksız olduğu beyanlı). Hata: yukarıdaki üç kayıt.

---

# İkinci örneklem: gezi-orta-3012 (uç 8318c059b)

10 kayıt, önceki 8 ve üç yedek hariç; 7'si #678 ve #680'den, 3'ü dalın kalanından (işgal dışı) rastgele. #676 etiketi taşıyan yeni ya da değişen kayıt bulunamadı.
**Sonuç: 5 var, 2 hata, 3 açılamadı (üçünde de başka kaynakla çelişki belirtisi var).**

| # | Kayıt | Sonuç | Dayanak |
|---|---|---|---|
| 1 | Mons, Alman işgali 1.08.1914 - 11.11.1918 (#680) | **Hata** | Almanya Belçika'ya 4 Ağustos'ta girdi; başlangıç işgalden önceki bir gün. Mons muharebesi 23 Ağustos. Bitiş doğru (Canadian War Museum). Aynı başlangıç **Tournai**'de de var |
| 2 | Sønderborg, Prusya 30.10.1864 - 18.01.1871 (#678) | Var | lex.dk: Viyana Barışı 30.10.1864; ortak yönetim beyanlı |
| 3 | Aabenraa, aynı dönem (#678) | Var | aynı madde |
| 4 | Ulm, Bavyera 1802 - 1810 (#678) | Var | HLS 006608 |
| 5 | Aachen, Belçika işgali 30.11.1918 - 30.11.1929 (#680) | Açılamadı | LVR sayfası bulunamadı. Giriş günü Anne Frank Evi zaman çizelgesinde aynı; ama orada Belçikalıların yaklaşık bir buçuk yıl sonra çekildiği, yerlerine Fransızların geçtiği yazıyor. 1929'a dek Belçika denmesi kuşkulu |
| 6 | Biberach, Württemberg 1806 - 1871 (#678) | Var | Baden-Württemberg istatistik ofisi yazısı: 1806'da takasla geçti |
| 7 | Koblenz, Fransız işgali 24.01.1923 - 30.11.1929 (#680) | Açılamadı | Bitiş doğru (Mahnmal Koblenz). Başlangıç: gösterilen site açıldı, 24 Ocak bulunamadı; bir arama özeti devrin 27 Ocak öğlen olduğunu söylüyor, sayfası açılmadı |
| 8 | Lucca, Avusturya 4.05.1814 - 9.06.1815 (#649) | Açılamadı | Arşiv sayfası açılmadı. `motor-pencere-3012` aynı geçişi **11 Mayıs** yazıyor: iki dal birleşince çelişir |
| 9 | Rostock, Mecklenburg 1348 - 17.06.1815 | Var | NDB: 1348. Bitiş için NDB yalnız 1815 diyor; 17 Haziran beyansız |
| 10 | Ulm, Almanya 1281 - 1802 | **Hata** | Kaynak alanı 1945 Berlin Bildirgesi'ni anlatıyor. Aynı metin `data/yerlesimler_avrupa.js`te 18 kez geçiyor; hangilerinin yanlış dönemde durduğu tek tek ölçülmedi |

**Öneri:** Mons ve Tournai'nin başlangıcı düzeltilsin; Lucca günü için tek karar verilsin; Aachen'de Belçika-Fransa devri araştırılsın.

---

# Üçüncü örneklem: gezi-orta-3012 (uç 55212a3cb)

12 kayıt, önceki örneklerdekiler hariç; 4'ü son düzeltmeden, 4'ü Hollanda/Prusya ve işgal turundan, 4'ü kalandan rastgele.
**Sonuç: 10 var, 0 hata, 2 açılamadı. Bu örnekleme göre dal birleştirmeye uygun.**

| # | Kayıt | Sonuç | Dayanak |
|---|---|---|---|
| 1, 3, 4 | Konstanz, Freiburg, Kiel: Almanya 18.01.1871 - 5.06.1945 (düzeltme) | Var | Bitiş: Berlin Bildirgesi, 5 Haziran 1945 (Avalon). Kente özgü kaynak okunmadığı beyanlı |
| 2 | Tournai, Alman işgali 24.08.1914 - Kasım 1918 (düzeltme) | Var | 24 Ağustos çarpışmasını şehirdeki anıtın tanıtımı da veriyor (arama özetinden); müze sayfası açılamadı. Yaklaşıklık beyanlı |
| 5, 7, 8 | Niebüll, Kiel, Haderslev: Prusya 30.10.1864 - 1871 (#678) | Var | lex.dk: Viyana Barışı 30.10.1864, eyalet Ocak 1867; ortak yönetim beyanlı |
| 6 | Prenzlau, Prusya 1701 - 1871 (#678) | Açılamadı | Berlin'den devralınmış, kente özgü sayfa okunmadığı beyanlı; sınanacak kaynak yok |
| 9 | Thonon, Sardinya 1720 - 27.11.1792 | Var | HLS «Savoie»: 1720; mjp: 27 Kasım 1792 kararnamesi. 2 Ağustos günü beyanlı |
| 10 | Kalafat çıkarması, Nisan 1790 | Açılamadı | Dayanağı TDV (istek yapılmadı) |
| 11 | 's-Hertogenbosch, işgal 15.05.1940 - 27.10.1944 | Var | 27 Ekim'i Birleşik Krallık hükümet sayfası da veriyor (arama özetinden); gösterilen sayfa açılamadı. Giriş günü beyanlı |
| 12 | Neubrandenburg, Mecklenburg-Strelitz 17.06.1815 - 1871 (#678) | Var | ADB, Karl II: 17 Haziran 1815 |

Lucca'nın 4 Mayıs kararı da okundu: Lucca belediye arşivi envanteri Starhemberg'i 4 Mayıs 1814'ten, Enciclopedia Italiana naipliği 11 Mayıs'tan başlatıyor. Karar kaynakla uyumlu.

---

# Dördüncü örneklem: gezi-orta2-3012 (uç 71a7b6e35)

14 kayıt, sabit tohumla rastgele: 115 işgal diliminden 10, öteki 95 kayıttan 4.
**Sonuç: 12 var, 1 hata, 1 sınanamadı. Eşik (2 hata) aşılmadı; Göttingen düzeltilsin.**

| # | Kayıt | Sonuç | Dayanak |
|---|---|---|---|
| 1 | Heidelberg, ABD 30.03.1945 | Var | Heidelberg Üniversitesi sergi sayfası: 30 Mart (Karfreitag) |
| 2 | Zwickau, Sovyet 1.07.1945 | Var | Kent kroniği: «Am 1. Juli wechselt die Besatzungsmacht». Kayıttaki adres eksik; doğrusu zwickau.de/de/tourismus/portraet/stadtgeschichte/stadtchronik/20.php |
| 3, 5, 9 | Wolgast, Schwanewede, Bad Oldesloe: bölge dilimi 5.06.1945 | Var | HdG: eyaletleri kuran işgal gücü; DHM: 5 Haziran bölgelere ayırma. Kente özgü gün okunmadığı beyanlı |
| 4 | Köln, ABD 6.03 - 21.06.1945 | Var | Köln belediyesi: sol yaka 6 Mart. Bitiş Düsseldorf kroniğinden: Kuzey Ren eyaleti 21 Haziran'da İngiliz bölgesine geçti |
| 6 | Aachen, İngiltere 21.06.1945 | Var | Düsseldorf kroniği (Kuzey Ren eyaleti); beyanlı |
| 7 | Kiel, İngiltere 5.05.1945 | Var | Kiel Şehir Arşivi: ilk İngiliz birlikleri 5 Mayıs öğleden önce |
| 8 | Mainz, Fransa 9.07.1945 | Var | regionalgeschichte.net, «Das Ende des Zweiten Weltkriegs in Mainz»: 9 Temmuz |
| 10 | Lübeck, İngiltere 2.05.1945 | Var | ABD Ordusu resmî tarihi, 19. bölüm |
| 11 | Bydgoszcz, Prusya 1815 | Var | Belediye tarihi: 1815 Viyana Kongresi; gün (9 Haziran) kongre senedinden, sayfada yalnız yıl |
| 12 | Hohenstaufen, Württemberg 13.05.1534 | Var | NDB: 1534 geri alma, yalnız yıl; günün yaklaşık olduğu bir önceki dilimde beyanlı |
| 13 | Göttingen, Vestfalya 1.01.1810 | **Hata** | Kaydın kendi kaynağı (Marburg Arşivi, Bestand 75) Göttingen'i 18 Ağustos 1807 kuruluş toprakları arasında sayıyor; 1810 Hannover'in günüdür. Başlangıç 1807-08-18 olmalı (Kassel, Magdeburg, Osnabrück öyle) |
| 14 | Bydgoszcz, Polonya III. Cumhuriyeti 31.12.1989 | Sınanamadı | Kaynak alanı yalnız «künye» diyor |

**Ek gözlem:** 21 Haziran 1945 günü Düsseldorf kroniğinden yedi kente yazılmış. Kronik yalnız Kuzey Ren eyaletini anlatıyor; Hannover, Göttingen ve Dortmund o eyalette değil, dayanak onları kapsamıyor.

---

# Beşinci örneklem: gezi-balkan-havva-3012 (uç ff414246b)

23 yeni ya da değişen kayıttan 8'i, sabit tohumla rastgele.
**Sonuç: 6 var, 0 hata, 2 bu oturumda okunmadı. Bu örnekleme göre dal birleştirmeye uygun.**

| # | Kayıt | Sonuç | Dayanak |
|---|---|---|---|
| 1, 4 | Luristan, Osmanlı'ya tâbi 1589-1597 ve 1597-1603 | Okunmadı | Dayanağı TDV; bu oturumda istek yapılmadı. KASA'nın TDV örneklemi (`ORNEKLEM-BALKAN-TDV-3012.md`, satır 7) 1590 antlaşmasını ve 1603'ü doğruluyor |
| 2 | Çetine, Sırbistan 26.11 - 1.12.1918 | Var | Treccani «Montenegro»: Podgorica Meclisi Sırbistan ile birleşmeyi ilan etti; Treccani günü 12 Kasım, fark beyanlı |
| 3, 5, 7, 8 | İslimye, Eski Zağra, Tatarpazarcığı, Elhova: Bulgaristan'a tâbi 18.09.1885 - 5.10.1908 | Var | Treccani «Bulgaria»: Eylül 1885 birleşme, iki ferman, 5 Ekim 1908 bağımsızlık. Kaynak 1885 için yalnız ay veriyor |
| 6 | Alacahisar, Sırbistan 1833 | Var | Treccani «Serbia»: 1833'te Kruševac bölgesi; yalnız yıl olduğu beyanlı |
