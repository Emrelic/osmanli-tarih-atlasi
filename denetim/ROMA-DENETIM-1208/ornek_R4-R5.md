# ROMA R4 + R5 — bağımsız örneklem denetimi (8 Aralık 2026)

Yöntem: her örnekte atıf yapılan kaynak WebFetch ile açıldı (TDV `islamansiklopedisi.org.tr/<slug>`, openedition, Treccani, belleten.gov.tr, clio.fr, persee). WebFetch küçük bir model üzerinden özet döndürür; aşağıdaki alıntılar o özetin "verbatim" döndürdüğü cümlelerdir, tam sayfa okuması değildir. Salt okur; hiçbir veri dosyası değiştirilmedi. Dal/commit: scratchpad `roma/SURUM.json` (R4: roma-R4-1208-a 6561d38e8, -kisi 597ef14eb, -savas 9fa0f798b; R5: roma-R5-1208 a7887df7b).

## Özet tablo

| Dosya grubu | Örnek | TEYİT | KISMİ | ÇELİŞKİ | AÇILAMADI | YASAK/ZAYIF | UYDURMA |
|---|---|---|---|---|---|---|---|
| kronoloji_bizans_r4a | 4 | 4 | 0 | 0 | 0 | 0 | 0 |
| kisiler_bizans_r4 | 2 | 2 | 0 | 0 | 0 | 0 | 0 |
| savaslar_bizans_r4 | 3 | 2 | 0 | 0 | 1 | 0 | 0 |
| R5 atina (kron+kişi+savaş) | 5 | 3 | 1 | 0 | 1 | 0 | 0 |
| R5 epir | 4 | 4 | 0 | 0 | 0 | 0 | 0 |
| R5 iznik | 5 | 4 | 1 | 0 | 0 | 0 | 0 |
| R5 mora | 4 | 1 | 3 | 0 | 0 | 0 | 0 |
| R5 trabzon | 6 | 3 | 1 | 0 | 2 | 0 | 0 |
| **Toplam** | **33** | **23** | **6** | **0** | **4** | **0** | **0** |

(Hedef ~24; R4'te 9, R5'te 24 örnek bakıldı. Açıkça ÇELİŞKİ ya da UYDURMA bulunmadı. Üç kaydın AÇILAMADI'sı kaynağın çekilememesindendir, kaydın yanlışlığına işaret etmez.)

---

## R4 — kronoloji_bizans_r4a.js

**1. `1096-08-01` Pierre l'Ermite'in halk ordusu İstanbul'a ulaştı** (kesinlik gun)
- İddia: gün 1 Ağustos 1096. Kaynak: TDV «Haçlılar».
- URL: https://islamansiklopedisi.org.tr/haclilar
- Okunan: «1 Ağustos 1096'da İstanbul'a ulaştı.» (bağlam: Pierre l'Ermite)
- Karar: TEYİT.

**2. `1096-12-23` Godefroi de Bouillon İstanbul'a geldi**
- URL: aynı. Okunan: «23 Aralık'ta gelen Lorraineli Fransızlar'ın reisi Godefroi de Bouillon…» Cümlede yıl yok; yıl bağlamdan (1096) çıkıyor.
- Karar: TEYİT (yıl bağlamsal; kaydın `kaynak:` alıntısı doğru).

**3. `1203-06-24` IV. Haçlı donanması İstanbul önüne geldi** ("çift TDV" iddiası)
- URL: https://islamansiklopedisi.org.tr/istanbul ve /haclilar
- Okunan: «Boniface de Montferrat kumandasındaki Haçlı donanması İstanbul'a geldi (24 Haziran 1203).» · «Haçlı filosu 24 Haziran 1203'te İstanbul önlerine geldi.»
- Karar: TEYİT; "çift teyit" beyanı doğru. (Haçlılar'ın cümlesi kayıtta "24 Haziran 1203'te İstanbul önlerine geldi" diye aktarılmış; asıl metin "filosu" — önemsiz sözcük farkı.)

**4. `1267-01-01` Cenevizliler Galata'ya yerleştirildi** (kesinlik yil)
- URL: https://islamansiklopedisi.org.tr/bizans
- Okunan: «…Galata'da bir koloni kurmalarına izin verdi (1267).»
- Karar: TEYİT; `YYYY-01-01` + `kesinlik:"yil"` + `gun:"(yıl)"` ile beyanlı.

## R4 — kisiler_bizans_r4.js

**5. `aleksios1-komnenos`** ("29 Nisan 1091 Levunion; İznik 19 Haziran 1097")
- URL: https://islamansiklopedisi.org.tr/bizans
- Okunan: «29 Nisan 1091'de Levunion'da yapılan kanlı bir savaş sonunda Peçenekler'i ağır bir yenilgiye uğrattı.» · «İznik Bizans'a teslim oldu (19 Haziran 1097).»
- Karar: TEYİT. Doğum/ölüm yazılmamış, f/t yok; beyanlı borç.

**6. `manuel1-komnenos`** (saltanat 1143–1180; Myriokephalon 17 Eylül 1176)
- URL: aynı.
- Okunan: «Oğlu Manuel Komnenos devrinde (1143-1180)…» · «…hemen tamamı kılıçtan geçirildi (17 Eylül 1176).»
- Karar: TEYİT. Not: `ic_not` "Miryokefalon maddesi yalnız yıl verir" — bu sınanmadı (aşağıda "Ölçülemeyen"); TDV «Kılıçarslan II» de aynı günü veriyor (bkz. 8).

## R4 — savaslar_bizans_r4.js

**7. `1081-10-18` Dyrrhachion (Draç) muharebesi**
- İddia kaynağı: Anna Komnene, Alexiad, Dawes 1928, Kitap IV ("on October 18th of the fifth Indiction" gece köprüyü geçiş); gün 18 Ekim "18/19 ihtimali ayrılamadı".
- Denenen: archive.org stream (arama sayfası döndü), download (302 → 404). 2 deneme + 1 arama denemesi.
- Karar: AÇILAMADI. Ayrıca not: aynı grubun R4a başlığı "Anna Komnene … OKUNMADI; dayanak değil" diyor, savaş dosyası ise Dawes'a dayanıyor. Dawes 1928 çevirisi birincil anlatıdır (tarihleri "indiction" ile verir), akademik ikincil kaynak değil; kendi `ic_not`ı da günü kesinleştiremediğini söylüyor (18 mi 19 mu). Gün `kesinlik` düzeyinde zayıf; `YYYY-10-18` yerine ay/yıl hassasiyeti ya da ikinci kaynak gerekir.

**8. `1176-09-17` Miryokefalon**
- URL: https://islamansiklopedisi.org.tr/kilicarslan-ii
- Okunan: «Akşama kadar devam eden saldırı sonunda Bizans ordusu tamamen imha edildi (17 Eylül 1176).»
- Karar: TEYİT. Not: dosya `ic_not`ı "gün yalnız Kılıçarslan II maddesindedir" diyor; TDV «Bizans» de aynı günü veriyor (bkz. 6) — beyan eksik ama zararsız; "çift teyit" yazılabilir.

**9. `1430-03-29` Selanik'in fethi**
- URL: https://islamansiklopedisi.org.tr/murad-ii
- Okunan: «4 Receb'de (29 Mart) sabaha karşı yapılan genel bir taarruzla kale alındı»; Venedik 1423 devri anılıyor. (833 yılı bu özette yok; kayıt "4 Receb 833" yazıyor — ana metinde yıl var mı sınanmadı.)
- Karar: TEYİT (gün/ay). Yıl 1430 TDV bağlamıyla uyumlu.

---

## R5 — Atina / Ahaya

**10. kron `1209-01-01` Champlitte Mora'dan ayrıldı** (yil)
- Kaynak: Miller 1908 s.50; Treccani «Goffredo I di Villehardouin».
- URL: https://www.treccani.it/enciclopedia/goffredo-i-di-villehardouin-principe-di-acaia/
- Okunan: «Lasciate a Venezia le città di Corone e Modone (1209)» ve «Morì nel 1218»; Champlitte'in ayrılış yılı metinde açık değil («riuscì a subentrare nell'eredità feudale della Morea»).
- Karar: KISMİ. Treccani 1209'u Champlitte'in ayrılışına değil Modon/Koron'un Venedik'e bırakılışına bağlıyor; ayrılış yılı Miller'e (OCR, açılmadı) kalıyor. `ic_not` "1208 görünüyor" beyanı dürüst.

**11. kron `1307-05-11` Savoyalı Philippe Ahaya haklarını Alba kontluğu karşılığında devretti** (gun)
- Kaynak: DBI «Filippo I d'Angiò» (Kiesewetter) / «Savoia Acaia, Filippo di» (Buffo); kayıtta URL yok.
- Denenen: iki Treccani slug (yönlendirme sayfası/boş gövde).
- Karar: AÇILAMADI. Not: `kaynak:` alanında URL yok; gün 11 Mayıs doğrulanamadı. Gün tam taşıyor, ikinci kaynak yok.

**12. kişi `1218` I. Geoffroi de Villehardouin (1209–1218)**
- URL: Treccani (10'daki). Okunan: «Morì nel 1218.»
- Karar: TEYİT (yıl).

**13. savaş `1316-02-22` Picotin**
- URL: https://www.treccani.it/enciclopedia/ferdinando-di-maiorca_(Dizionario-Biografico)/
- Okunan: «Il 21 febbr. 1316 gli mosse incontro … Il giorno dopo presso Picotin (Paleopoli) … ebbe luogo battaglia.» · Manolada: «Il 5 luglio 1316 …».
- Karar: TEYİT (22 Şubat hesaplanmış, `ic_not`ta beyanlı; Manolada 5 Temmuz da teyitli).

**14. (ek) kron `1455-01-01` Franco Acciaiuoli, II. Mehmed'den dukalığı aldı**
- URL: https://www.treccani.it/enciclopedia/franco-acciaiuoli_(Dizionario-Biografico)/
- Okunan: «riuscì a farsi investire del ducato di Atene, riconoscendo, però, l'alta sovranità turca (1455).»
- Karar: TEYİT.

## R5 — Epir / Selânik

**15. kron `1259-06-02` Helena–Manfred evliliği (Trani)** (gun)
- URL: https://journals.openedition.org/mefrm/8566 (Osswald-D)
- Okunan: «2 juin 1259 : arrivée d'Hélène, autre fille de Michel II, à Trani. Mariage d'Hélène et de Manfred. Constitution d'une dot territoriale incluant Corfou…»
- Karar: TEYİT.

**16. kron `1416-01-01` Parçalanmış Epir'in yeniden birleşmesi** (yil)
- URL: https://books.openedition.org/cths/19006 (Osswald-E)
- Okunan: «Partagée entre diverses seigneuries indépendantes, l'Épire fut réunifiée en 1416…»; birleştiren adı verilmiyor.
- Karar: TEYİT (yıl); Tocco bağı `ic_not`ta yorum diye beyanlı.

**17. kişi `1429` I. Carlo Tocco (Yanya 1411–1429)**
- URL: https://islamansiklopedisi.org.tr/yanya
- Okunan: «Esau 1411 Şubatında ölünce Yanyalılar … Carlo Tocco'yu şehri teslim etmek üzere davet ettiler … 1429 Temmuzundaki ölümüne kadar buraları elinde tuttu.» Osmanlı fethi Ekim 1430.
- Karar: TEYİT.

**18. savaş `1230-03-09` Klokotnitsa**
- URL: https://books.openedition.org/efa/17866
- Okunan: özet "le 9 mars 1230" Ioannes II Asen'in zaferi için veriyor; çevreleyen alıntı özetleyicide karışıktı (Nisan 1230 krizobul cümlesi).
- Karar: TEYİT (gün), özet katmanı nedeniyle düşük güvenle; TDV yalnız yıl veriyor beyanı doğru. Bölüm yazarı bilinmiyor (kayıt kendisi beyan ediyor): atıf biçimi zayıf.

## R5 — İznik

**19. kron `1207-02-04` Theodoros Laskaris, Kaloyan'dan yardım istedi**
- URL: https://books.openedition.org/psorbonne/27770 (Malamut-A par. 3)
- Okunan: «Théodore Ier Laskaris a envoyé une ambassade à Kalojan le 4 février 1207 …» (Villehardouin'e dayanılarak)
- Karar: TEYİT.

**20. kron `1241-06-24` İznik–Latin iki yıllık ateşkes** (gun)
- URL: https://books.openedition.org/psorbonne/37753 (Stavrou)
- Okunan: Albéric de Trois-Fontaines'in 24 Haziran 1241 girişi: «…Constantinopolitani … treugam biennalem … cum Vatatzes et filio» (özet).
- Karar: KISMİ. 24 Haziran, kroniğin giriş tarihi; "Aziz Yahya yortusundan başlayan yürürlük günü" yorumu `ic_not`ta beyanlı ama kaynakta doğrudan okunmadı.

**21. kron `1261-12-25` Mikhail IV. Ioannis'i kör ettirdi**
- URL: https://books.openedition.org/pup/43860 (Malamut-M)
- Okunan: «… par l'aveuglement du dernier rejeton de la dynastie laskaride (25 décembre 1261) …»
- Karar: TEYİT.

**22. savaş `1205-04-15` Edirne Muharebesi**
- URL: https://islamansiklopedisi.org.tr/edirne
- Okunan: «… 15 Nisan 1205'te Latin ordusu Bizans-Bulgar müşterek kuvvetleri tarafından burada mağlûp edildi.»
- Karar: TEYİT (TDV esas; "14 Nisan" varyantı doğru ele alınmış).

**23. (ek) kişi Aleksios Strategopoulos** (25 Temmuz 1261)
- URL: https://islamansiklopedisi.org.tr/istanbul → «25 Temmuz 1261'de … İznik birlikleri şehirdeki Batı hâkimiyetine son vermeyi başardı.» Delobette: «Alexis Stratègopoulos, nommé César … s'empare de la Ville en juillet 1261».
- Karar: TEYİT. (Kaydın `kaynak:`ında "TDV «Bizans» (gün)" yazıyor; gün aslında TDV «İstanbul»da okundu — Bizans'ta aranmadı.)

## R5 — Mora

**24. kron `1380-01-01` Despot Manuel Kantakuzenos öldü, yerine kardeşi Matthaios geçti**
- URL: https://islamansiklopedisi.org.tr/mora
- Okunan: «1349'da … oğlu Manuel için yeni bir bölge … Mora Despotluğu ortaya çıktı. Manuel 1380'e kadar yönetimi elinde tuttu»
- Karar: KISMİ. Yıl teyitli. Başlıktaki "yerine kardeşi Matthaios geçti" TDV özetinde yok; kaydın kendi `ic_not`ı da "Matthaios adı orada okunmadı" diyor. Yani başlıkta kaynakta okunmamış bir iddia duruyor (beyan ic_not'ta, başlıkta yok).

**25. kron `1444-01-01` Konstantinos Berzah'ın kuzeyine yürüdü; Atina dükü haraca bağlandı**
- URL: TDV «Mora», «Gördüs», «Balyabadra»
- Okunan: Gördüs: «1444 Varna Savaşı sırasında … Konstantin … Heksamilion duvarını … yeniden tahkim edip Osmanlı hâkimiyeti altındaki Grek ana karasına doğru nüfuz etmeye çalıştı.» Balyabadra: «1444 Varna krizi sırasında Mora'daki Bizans hânedanları … Osmanlı arazisine girdi.» Atina dükü/Nerio/haraç: üç TDV maddesinde bulunamadı. («Mora»da Konstantinos 1444 askerî hareketleri anılıyor, Atina haracı yok.)
- Karar: KISMİ. Sefer yılı teyitli; "Atina dükü haraca bağlandı" iddiası TDV'de yok, dayanak Miller 1921 (Gutenberg özeti), `ic_not` KISMİ diyor. Ayrıca kaynak olarak yazılan «Balyabadra» Atina haracını içermiyor (kaynak alanı fazlasıyla genişletilmiş).

**26. kron `1465-01-01` Thomas Palaiologos İtalya'da öldü**
- URL: https://islamansiklopedisi.org.tr/mora → «Thomas İtalya'ya kaçtı ve 1465'te ölümüne kadar papa tarafından yüksek bir maaşla desteklendi.» Roma yeri Treccani'den (açılmadı).
- Karar: TEYİT (yıl); "Roma'da" TDV'de açık değil, Treccani'ye dayanıyor (sınanmadı).

**27. savaş `1446-12-10` Hexamilion savunmasının kırılması** (gun komşudan)
- URL: https://islamansiklopedisi.org.tr/gordus ve /mora
- Okunan: Gördüs: «Bunun üzerine Kasım 1446'da II. Murad kuvvetli bir ordu ile Mora'ya saldırdı ve bu surları yıktı.» Mora: «Aralık 1446'da II. Murad yeniden inşa edilen Heksamilion duvarını tekrar yıkarak yarımadaya girdi.»
- Karar: KISMİ. TDV'nin iki maddesi birbiriyle çelişiyor (Kasım/Aralık); R5 bunu `ic_not`ta beyan etmiş ve "gün komşudan" diye 10 Aralık'ı almış. 10. gün hiçbir okunan kaynakta yok; "gün komşudan: kronoloji_bizans.js" zinciri kural ("yalnız kendi kaynağına dayanıyorsa") açısından zayıf — o komşu kaydın kaynağı bu denetimde sınanmadı.

## R5 — Trabzon

**28. kron `1341-07-17` Anna Anakhoutlou Trabzon'a girip tahta çıktı** (gun)
- Kaynak: EHW Constantinople «Eirene Palaiologina» (lemmaid=7884).
- Denenen: http ve https — iki kez `ECONNREFUSED`. Belleten Yücel özeti 1341'den yalnız genel akın bilgisi veriyor.
- Karar: AÇILAMADI (çekilemedi ≠ yok). Tek kaynak, `ic_not` ikinci teyit bulunamadığını itiraf ediyor.

**29. kron `1458-01-01` IV. Ioannes öldü; David tahta geçti** (yil)
- URL: https://www.persee.fr/doc/rebyz_0766-5598_1979_num_37_1_2098 (Kuršanskis)
- Okunan: IV. Ioannes «empereur de 1429 à l'hiver 1458/1459»; David «de 1458/1459 à 1461».
- Karar: KISMİ. 1458 yazılmış, kaynak "1458/59 kışı" diyor; kayıt çelişkiyi (Pernice 1458 sonu vs Kuršanskis) `ic_not`ta beyan ediyor, ama `t` olarak `1458-01-01` seçmek kışın 1458 yarısını varsayar — yıl hassasiyeti beyanı var, iyi.

**30. savaş `1461-08-15` Trabzon kuşatması ve fethi** (gun)
- URL: https://www.clio.fr/bibliotheque/bibliothequeenligne/lempire_de_trebizonde.php (Cheynet) · TDV «Trabzon»
- Okunan: Cheynet «l'empereur David Comnène … se rendit le 15 août 1461.» TDV: «… şehir teslim oldu (Ağustos veya Eylül 1461).» Yücel (Belleten özeti) 15 Ağustos 1461.
- Karar: TEYİT (üç kaynak; TDV'nin belirsizliği `ic_not`ta beyanlı).

**31. kişi Maria Komnene (Despina Hatun), evlilik 1352**
- URL: https://islamansiklopedisi.org.tr/akkoyunlular → «Trabzon Rum İmparatoru III. Alexios, kız kardeşini Tur Ali Bey'in oğlu Kutlu Bey'e vererek onunla akrabalık kurdu.» Belleten Yücel özeti: Ağustos 1352'de yola çıkış.
- Karar: TEYİT (yıl Yücel'den; TDV yılsız).

**32. kişi I. Aleksios Komnenos (Trabzon) 1204–1222**
- URL: clio.fr (Cheynet): «Au printemps 1204, Alexis et David Comnène … Trébizonde, dont ils se rendirent maîtres»; TDV «Sinop»: «Kir Aleksi … 2 Kasım 1214 … serbest bırakıldı»
- Karar: TEYİT. (1222 ölüm yılı bu denetimde ayrıca sınanmadı.)

**33. savaş `1341-07-04` Türkmenlerin Trabzon saldırısı**
- Kaynak: EHW (açılamadı) + Yücel; Yücel özetinde "Ocak 1341 akını" geçiyor, 4 Temmuz günü görünmüyor.
- Karar: AÇILAMADI (gün). Not: Yücel özeti Ocak'a işaret ediyor olabilir; kayıtta "gün tek kaynak" itirafı var.

---

## Genel gözlemler
- Kaynak kuralı ihlali (Vikipedi, forum vb.) örneklemde YOK. R4a başlığı Vikipedi özetli maddeleri zaten silmiş.
- Beyansız `YYYY-01-01` örneklemde YOK; hepsi `kesinlik:"yil"` ya da `ic_not` ile beyanlı. Savaş dosyalarında R5'te `t:"YYYY-01-01"` var (1258, 1217, 1358, 1395, 1459, 1228, 1224) ama `ic_not`ta "yalnız yıl/gün yok" yazıyor.
- R5'in dayanağı çoğunlukla Treccani/EHW/Miller/Gardner; TDV ilk basamak olduğu yerde (Yanya, Mora, Edirne, Trabzon) kullanılmış. TDV'nin yılla tutarsız olduğu yerler (Hexamilion Kasım/Aralık; Trabzon Ağustos/Eylül) beyanlı.
- TDV içi çelişki: Hexamilion 1446 (Gördüs Kasım, Mora Aralık). Kural: tarih çelişkisinde TDV esas; ikisi çeliştiğinde R5 Aralık'ı seçmiş ve günü komşudan almış — Emre/ikinci kaynak kararı gerekir.
- Savaş R4 `1081-10-18` tek dayanak Alexiad Dawes çevirisi; kendi başlığı Anna Komnene'yi "OKUNMADI; dayanak değil" diyen kardeş dosyayla tutarsız.

## Ölçülemeyen
- Anna Komnene/Dawes 1928 metni (archive.org: arama sayfası ve 302→404): 1081-10-18 doğrulanamadı.
- Treccani DBI «Filippo I d'Angiò» / «Savoia Acaia, Filippo di»: yalnız yönlendirme sayfası geldi; 1307-05-11 doğrulanamadı.
- EHW (constantinople.ehw.gr / asiaminor.ehw.gr): iki kez `ECONNREFUSED`; 1341-07-17, 1206 David, "Alexios I" doğrulanamadı.
- Miller 1908/1921, Gardner 1912 (archive.org OCR): açılmadı; Miller'e dayanan her iddia (Champlitte 1209, Atina haracı, Karydi 1258, Londari 1459, Akheloos 1358) ve Gardner'a dayanan (Poimanenon 1224, Antiokhia 1211) örneklem dışı ya da sınanamadı.
- TDV «Miryokefalon Savaşı» maddesinin "yalnız yıl" olduğu iddiası sınanmadı. TDV «Murad II» içinde "833" yılı görülmedi.
- Devlet id'si/ömür dışı tarih kontrolü (`devletler.js` `f/t`) bu denetimde yapılmadı; yalnız kaynak ve gün örneklendi.
- WebFetch özetleyici model aracılığıyla çalışır; tam sayfa karşılaştırması değildir.
