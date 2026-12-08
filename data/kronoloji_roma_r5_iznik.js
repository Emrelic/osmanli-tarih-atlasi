// data/kronoloji_roma_r5_iznik.js -> window.KRONOLOJI_ROMA_R5_IZNIK
// İznik (Laskaris) ve Latin İstanbul imparatorlukları, 1207-1261. Parti R5 (8 Aralık 2026).
// Depoda zaten bulunan olaylar (kuruluş, 1205 Edirne, 1211, 1214, 1224, 1230, 1235 Gelibolu,
// 1246 Selânik, 1259 Pelagonia, 1261 İstanbul vb.) YİNELENMEDİ.
// `kimlik` YAZILMADI (arac/kronoloji_kimlik.js verir). `puan_s` YAZILMADI (puanlar rubrikten
// geçirilmedi, taslaktır). Dosya adı künyeye eşlenmez: maddeler `taraflar[]` ile bağlanır.
//
// KISA KAYNAK ADLARI (hepsi web sayfasından, özetleyen getirme aracıyla okundu):
//  Gardner  = Alice Gardner, The Lascarids of Nicaea (London: Methuen 1912),
//             https://archive.org/details/lascaridsofnicae0000alic — sayfa numaraları OCR
//             sayfa başlıklarından, YAKLAŞIK. Eski monografi; günleri yer yer aşılmıştır.
//  Malamut-A = É. Malamut, «Échanges d'ambassades dans les Balkans (1204-1260)», Milieux naturels,
//             espaces sociaux (Éd. de la Sorbonne 1997), s. 621-634,
//             https://books.openedition.org/psorbonne/27770
//  Malamut-M = É. Malamut, «De la mort aux funérailles de l'empereur à Byzance», La mort du prince
//             (PUP), s. 29-60, https://books.openedition.org/pup/43860
//  Stavrou  = M. Stavrou, «Théodore II Lascaris fut-il associé au règne de son père…», Le saint,
//             le moine et le paysan (Sorbonne 2016), s. 689-706, https://books.openedition.org/psorbonne/37753
//  Delobette = L. Delobette, «Oublier Constantinople ?», Les villes capitales au Moyen Âge,
//             s. 349-372, https://books.openedition.org/psorbonne/33430
//  Maglio   = E. Maglio, Rhodes, «Chronologie historique» (PUP 2016), s. 91-106,
//             https://books.openedition.org/pup/27163
// İKİNCİ TEYİT turu (8 Aralık 2026): eklenen kaynaklar da özetleyen getirme aracıyla okundu.
//  PE = Православная энциклопедия (pravenc.ru). Sonuçlar her maddenin `ic_not_d` alanında.
window.KRONOLOJI_ROMA_R5_IZNIK = [

{ t:"1207-02-04", b:"Theodoros Laskaris'in Latinlere karşı Bulgar Çarı Kaloyan'dan yardım istemesi", tur:"diplomasi",
  onem:3, bolge_onem:3, dunya:1, taraflar:["iznik-imparatorlugu","bulgar-carligi","latin-imparatorlugu"],
  etiket:["diplomasi"], gun:"4 Şubat 1207", yer:"İznik, Bulgaristan", kisiler:"I. Theodoros Laskaris, Kaloyan",
  d:"I. Theodoros Laskaris, İstanbul'daki Latinlere karşı yardım istemek üzere Bulgar Çarı Kaloyan'a elçi gönderdi. İki cepheli bir baskı arayışı, genç İznik devletinin ilk diplomatik hamlelerindendir.",
  kaynak:"Malamut-A, par. 3 (Villehardouin'e dayanarak)",
  ic_not_d:"Tek kaynak; ikinci teyit bulunamadı." },

{ t:"1208-03-20", b:"Mikhail Autoreianos'un İznik'te patrik seçilmesi", tur:"din",
  onem:4, bolge_onem:3, dunya:2, taraflar:["iznik-imparatorlugu"], yer_id:"İznik", odak_yer:["İznik"],
  etiket:["siyaset"], gun:"20 Mart 1208", yer:"İznik", kisiler:"IV. Mikhail Autoreianos, I. Theodoros Laskaris",
  d:"İznik'te IV. Mikhail Autoreianos patrik seçildi. Ortodoks patrikliğinin burada yeniden kurulması Theodoros'un imparatorluk iddiasına dinî dayanak sağladı; tacını da bu patrik giydirdi.",
  kaynak:"Delobette (patrik seçimi 20 Mart 1208) · TDV İslâm Ansiklopedisi «İznik» (Eyice–Güneş), https://islamansiklopedisi.org.tr/iznik (1208 taç giyme) · Pravoslavnaya Entsiklopediya (PE), https://www.pravenc.ru/text/2563670.html (L. V. Luhovitskiy: seçim 20 Mart 1208)",
  ic_not_d:"ÇELİŞKİ: Gardner s. 67-68 taç giymeyi 1206 Mart/Nisan'a koyar; TDV 1208 verir, TDV ve Delobette esas alındı. | Teyit: gün PE ile. PE taç giymeyi «tahminen 1208 Paskalyası» der; A. Pernice (Enciclopedia Italiana) 1206 dolayı verir." },

{ t:"1212-01-13", b:"İmparator Henri'nin Latin İstanbul'un düşmanlarını bildiren mektubu", tur:"diplomasi",
  onem:2, bolge_onem:2, dunya:1, taraflar:["latin-imparatorlugu","iznik-imparatorlugu"], yer_id:"İstanbul",
  etiket:["diplomasi"], gun:"13 Ocak 1212", yer:"İstanbul", kisiler:"Henri de Flandre, I. Theodoros Laskaris",
  d:"Latin İmparatoru Henri, Theodoros Laskaris ve Bulgarlara karşı kazandığı başarıları anlatan ve imparatorluğun karşısındaki düşmanları sayan bir mektup gönderdi. Mektup, Latin İmparatorluğu'nun aynı anda birden çok cephede savaştığını gösterir.",
  kaynak:"Malamut-A, dipnot 7 · Gardner s. 83-84 (Ocak 1212)",
  ic_not_d:"Gün, Malamut-A dipnot 7'de anılan G. Prinzing incelemesinin başlığındaki «vom 13. Januar 1212»den; Prinzing'in kendisi OKUNMADI. | Tek kaynak; ikinci teyit bulunamadı. Yıl tartışmalı olabilir: arama özetine göre Le Moyen Âge 2001/2 (https://shs.cairn.info/revue-le-moyen-age-2001-2-page-219) mektubu 1213 Ocağına koyar; sayfa 403 verdi, OKUNMADI." },

{ t:"1219-01-01", b:"İznik ile İstanbul'daki Venedik podestàsı arasında antlaşma", tur:"antlasma",
  onem:3, bolge_onem:3, dunya:1, taraflar:["iznik-imparatorlugu","venedik"],
  etiket:["antlasma","diplomasi"], gun:"Ağustos 1219", yer:"İstanbul, İznik", kisiler:"I. Theodoros Laskaris",
  d:"İstanbul'daki Venedik podestàsı ile yapılan antlaşma belgesinde Theodoros imparator olarak tanındı; Theodoros da Venedik dojunun Romanya'daki payını kabul etti. Venedik'in tanıması İznik için önemli bir diplomatik kazançtı.",
  kaynak:"Gardner s. 95 · M. Pozza, «Tiepolo, Giacomo», Dizionario Biografico degli Italiani, https://www.treccani.it/enciclopedia/giacomo-tiepolo_(Dizionario-Biografico)/ · Encyclopædia Universalis «Théodore Ier Lascaris», https://www.universalis.fr/encyclopedie/theodore-ier-lascaris/ · Treccani, «La romània veneziana», Storia di Venezia, https://www.treccani.it/enciclopedia/la-romania-veneziana_(Storia-di-Venezia)/ · Pravoslavnaya Entsiklopediya (PE), https://www.pravenc.ru/text/2565332.html «Никейская империя» (1219)",
  ic_not_d:"t yalnız yıl (1 Ocak); ay `gun`de. | TARİH DÜZELTİLDİ (hakemli karar, 8 Aralık 2026): 1220 -> 1219. Gardner Ağustos 1220; Pozza, Universalis ve Treccani «romània veneziana» Ağustos 1219; PE ve fhw.gr de 1219. Antlaşma beş yıllıktır (Treccani)." },

{ t:"1225-01-01", b:"Latin İmparatoru Robert'in Pegai ve Bithynia'nın büyük bölümünü İznik'e bırakması", tur:"antlasma",
  onem:4, bolge_onem:3, dunya:1, taraflar:["iznik-imparatorlugu","latin-imparatorlugu"],
  etiket:["antlasma","toprak-kazanc"], gun:"1225", yer:"Pegai (Biga), Bithynia", kisiler:"III. İoannis Vatatzis, Robert de Courtenay",
  d:"Poimanenon yenilgisinin ardından Robert, III. İoannis Vatatzis ile yaptığı antlaşmayla Pegai'yi ve Bithynia'nın büyük bölümünü bıraktı; İzmit Latinlerde kaldı. Latinlerin Anadolu'daki tutunumu böylece birkaç noktaya indi.",
  kaynak:"Gardner s. 137 · G. L. Borghese, «Impero bizantino», Federiciana (2005), https://www.treccani.it/enciclopedia/impero-bizantino_(Federiciana)/ (Mysia ve Bithynia bırakıldı) · Pravoslavnaya Entsiklopediya (PE), https://www.pravenc.ru/text/469756.html «Иоанн III Дука Ватац»",
  ic_not_d:"ÇELİŞKİ: PE «Vatatzis» barışı 1224 sonbaharına koyar; Gardner 1225. Bağımsız ikinci teyit olmadığından 1225 kaldı." },

{ t:"1231-01-01", b:"Brienne'li Jean'ın İstanbul'da ortak Latin imparatoru olarak taç giymesi", tur:"hukumdar",
  onem:3, bolge_onem:2, dunya:1, taraflar:["latin-imparatorlugu"], yer_id:"İstanbul", odak_yer:["İstanbul"],
  etiket:["siyaset"], gun:"Eylül 1231", yer:"İstanbul", kisiler:"Jean de Brienne, II. Baudouin",
  d:"Perugia'da 1229'da varılan düzenlemeye göre Brienne'li Jean, küçük yaştaki II. Baudouin'in yanında imparator olarak İstanbul'da taç giydi. Deneyimli bir komutanın başa geçirilmesi, zayıflayan Latin İmparatorluğu'nu ayakta tutma çabasıydı.",
  kaynak:"Gardner s. 140 · Treccani, «La romània veneziana», Storia di Venezia, https://www.treccani.it/enciclopedia/la-romania-veneziana_(Storia-di-Venezia)/ (Brienne İstanbul’a götürülüp taç giydi; Venedik’ten hareket 1 Ağustos 1231) · Universalis «Jean de Brienne» (J. Favier), https://www.universalis.fr/encyclopedie/jean-de-brienne/", ic_not_d:"t yalnız yıl; ay `gun`de. | Teyit: 1231." },

{ t:"1233-01-01", b:"İznik donanmasının Rodos'ta Leon Gabalas'ı boyun eğdirememesi", tur:"savas",
  onem:2, bolge_onem:2, dunya:1, taraflar:["iznik-imparatorlugu"], yer_id:"Rodos", odak_yer:["Rodos"],
  etiket:["savas"], gun:"1233", yer:"Rodos", kisiler:"III. İoannis Vatatzis, Leon Gabalas",
  d:"Vatatzis, Rodos'ta bağımsız davranan Leon Gabalas'ı itaat altına almak için donanma gönderdi; şehir direndi ve sefer sonuçsuz kaldı.",
  kaynak:"Maglio, 1233 satırı · Gardner s. 146 (tarihsiz) · Pravoslavnaya Entsiklopediya (PE), https://www.pravenc.ru/text/469756.html «Иоанн III Дука Ватац»",
  ic_not_d:"Kısmi teyit: PE Rodos girişimini yalnız «1230ların başı» diye verir; 1233 yılı tek kaynaktan." },

{ t:"1234-01-01", b:"Papalık temsilcileriyle İznik ve Nymphaion'da kilise birliği görüşmeleri", tur:"din",
  onem:3, bolge_onem:3, dunya:2, taraflar:["iznik-imparatorlugu","papalik"], yer_id:"İznik",
  etiket:["diplomasi"], gun:"1234", yer:"İznik, Nymphaion (Kemalpaşa)", kisiler:"III. İoannis Vatatzis, II. Germanos",
  d:"Papalığın gönderdiği temsilciler İznik'te toplanan ve Nymphaion'da süren büyük bir mecliste Rum din adamlarıyla kilise birliğini tartıştı. Görüşmelerden birlik çıkmadı.",
  kaynak:"Gardner s. 166 (temsilciler Ocak 1234) · Delobette (1234 sinodu) · Foundation of the Hellenic World, https://fhw.gr/chronos/10/en/p/pa3/pa3a2.html · Pravoslavnaya Entsiklopediya (PE), https://www.pravenc.ru/text/469756.html «Иоанн III Дука Ватац» · Pravoslavnaya Entsiklopediya (PE), https://www.pravenc.ru/text/2565332.html «Никейская империя»",
  ic_not_d:"Teyit: 1234 (PE: papalık heyeti Ocakta)." },

{ t:"1234-04-11", b:"Rodos hâkimi Gabalas'ın Vatatzis'e karşı Venedik ile ittifakı", tur:"ittifak",
  onem:2, bolge_onem:2, dunya:1, taraflar:["venedik","iznik-imparatorlugu"], yer_id:"Rodos", odak_yer:["Rodos"],
  etiket:["diplomasi"], gun:"11 Nisan 1234", yer:"Rodos", kisiler:"Leon Gabalas, III. İoannis Vatatzis",
  d:"Leon Gabalas, III. İoannis Vatatzis'e karşı Venediklilerle ittifak kurdu. Ege'deki yerel hâkimler, İznik ile Venedik arasındaki rekabetten yararlanıyordu.",
  kaynak:"Maglio, 11 Nisan 1234 satırı · Treccani, «La romània veneziana», Storia di Venezia, https://www.treccani.it/enciclopedia/la-romania-veneziana_(Storia-di-Venezia)/ (1234 antlaşması; ay ve gün yok)",
  ic_not_d:"Kısmi teyit: yıl doğrulandı; 11 Nisan tek kaynaktan, ikinci gün teyidi bulunamadı." },

{ t:"1235-01-01", b:"İznik-Bulgar ittifakı: Theodoros Laskaris ile Asen'in kızı Helena'nın Lampsakos'ta evlenmesi", tur:"evlilik",
  onem:4, bolge_onem:4, dunya:1, taraflar:["iznik-imparatorlugu","bulgar-carligi","latin-imparatorlugu"],
  etiket:["diplomasi","siyaset"], gun:"1235 başı", yer:"Gelibolu, Lampsakos (Lapseki)", kisiler:"III. İoannis Vatatzis, II. İvan Asen, Theodoros Laskaris, Helena",
  d:"Vatatzis ile II. İvan Asen Gelibolu'da buluşup dostluklarını pekiştirdi; veliaht Theodoros ile Helena'nın düğününü Lampsakos'ta Patrik II. Germanos yaptı. İttifak İstanbul'daki Latinleri hedef alıyordu.",
  kaynak:"Malamut-A, par. 10-11 (başı 1235) · G. L. Borghese, «Impero bizantino», Federiciana (2005), https://www.treccani.it/enciclopedia/impero-bizantino_(Federiciana)/ (Lampsakos düğünü) · Foundation of the Hellenic World, https://fhw.gr/chronos/10/en/p/pa3/pa3a2.html (1235) · Pravoslavnaya Entsiklopediya (PE), https://www.pravenc.ru/text/469756.html «Иоанн III Дука Ватац»",
  ic_not_d:"Stavrou par. 39'da evlilik yılı için R. Macrides 1234'ü tercih eder; Malamut-A «début 1235» verir. | Kısmi: olay teyitli; PE ittifakı 1234 sonuna koyar, fhw.gr 1235." },

{ t:"1236-01-01", b:"II. İvan Asen'in ittifakı bozup Latinlerle birlikte Tzurulos'u kuşatması", tur:"kusatma",
  onem:3, bolge_onem:3, dunya:1, taraflar:["bulgar-carligi","latin-imparatorlugu","iznik-imparatorlugu"],
  etiket:["savas","siyaset"], gun:"1236", yer:"Tzurulos (Çorlu)", kisiler:"II. İvan Asen, III. İoannis Vatatzis",
  d:"Bulgar çarı İznik ile antlaşmaları çiğneyerek Latinlerle birlikte Tzurulos'u kuşattı. Eşinin ve veliahdının ölümü üzerine kuşatmayı kaldırdı, ardından İznik'le barışmak istedi ve Helena eşinin yanına geri gönderildi.",
  kaynak:"Malamut-A, par. 11 · Gardner s. 152 · Pravoslavnaya Entsiklopediya (PE), https://www.pravenc.ru/text/469756.html «Иоанн III Дука Ватац» (Tzurulos kuşatması, Helena’nın dönüşü) · Treccani, «La romània veneziana», Storia di Venezia, https://www.treccani.it/enciclopedia/la-romania-veneziana_(Storia-di-Venezia)/ (barış 1237 sonu)",
  ic_not_d:"Yıl: Malamut-A anlatımı 1236 kuşatma, 1237 bağışlanma elçiliği; Gardner geri çekilmeyi 1237'ye koyar. | Olay teyitli; PE kuşatmayı 1235-1237 anlatısı içinde verir." },

{ t:"1237-01-01", b:"İmparator Brienne'li Jean'ın ölümü", tur:"olum",
  onem:3, bolge_onem:2, dunya:1, taraflar:["latin-imparatorlugu"], yer_id:"İstanbul",
  etiket:["siyaset"], gun:"Mart 1237", yer:"İstanbul", kisiler:"Jean de Brienne, II. Baudouin",
  d:"Latin İmparatorluğu'nu savunan yaşlı imparator Brienne'li Jean öldü. Tahtta II. Baudouin kaldı; Baudouin yardım aramak için uzun süre Batı'da dolaştı.",
  kaynak:"Gardner s. 150-151 · B. Vetere, «Giovanni di Brienne», Federiciana (2005), https://www.treccani.it/enciclopedia/giovanni-di-brienne-re-di-gerusalemme-e-imperatore-latino-di-costantinopoli_(Federiciana)/ (23 Mart 1237)", ic_not_d:"t yalnız yıl; ay `gun`de. | Vetere günü 23 Mart 1237 verir; ikinci bağımsız gün teyidi olmadığından t değiştirilmedi." },

{ t:"1241-06-24", b:"İznik ile İstanbul Latinleri arasında iki yıllık ateşkes", tur:"antlasma",
  onem:2, bolge_onem:2, dunya:1, taraflar:["iznik-imparatorlugu","latin-imparatorlugu"],
  etiket:["antlasma","diplomasi"], gun:"24 Haziran 1241", yer:"İstanbul", kisiler:"III. İoannis Vatatzis, Theodoros Laskaris",
  d:"İstanbul'daki Latinler, Aziz Yahya yortusundan başlamak üzere iki yıllık bir ateşkes yaptı. Belgede Vatatzis ile birlikte oğlunun da anılması, Theodoros'un ortak hükümdarlığı tartışmasında delildir.",
  kaynak:"Stavrou, par. 29 · Treccani, «La romània veneziana», Storia di Venezia, https://www.treccani.it/enciclopedia/la-romania-veneziana_(Storia-di-Venezia)/ (1241 iki yıllık ateşkes)", ic_not_d:"Gün ateşkesin yürürlük başlangıcıdır (Aziz Yahya yortusu), imza günü değil. | Teyit: yıl ve süre. 24 Haziran günü yalnız Stavrou’dan." },

{ t:"1244-01-01", b:"III. İoannis Vatatzis'in II. Friedrich'in kızı Constance (Anna) ile evlenmesi", tur:"evlilik",
  onem:3, bolge_onem:3, dunya:1, taraflar:["iznik-imparatorlugu","sicilya-kralligi"],
  etiket:["diplomasi"], gun:"1244 (yaklaşık)", yer:"Anadolu", kisiler:"III. İoannis Vatatzis, II. Friedrich, Constance-Anna",
  d:"Vatatzis, İmparator II. Friedrich'in kızıyla evlendi. Papalıkla çatışan Friedrich ile kurulan bağ, İstanbul'u geri alma siyasetine Batı'da bir ortak kazandırıyordu.",
  kaynak:"Delobette (1244-1245) · Gardner s. 168 («probably» 1244) · Pravoslavnaya Entsiklopediya (PE), https://www.pravenc.ru/text/469756.html «Иоанн III Дука Ватац» (yaklaşık 1244) · Treccani, «Giovanni III Duca Vatatze», Federiciana (2005), https://www.treccani.it/enciclopedia/giovanni-iii-duca-vatatze-imperatore-d-oriente-a-nicea_(Federiciana)/ (1244) · Foundation of the Hellenic World, https://fhw.gr/chronos/10/en/p/pa3/pa3a5.html",
  ic_not_d:"ÇELİŞKİ: G. L. Borghese, «Costanza/Anna», Federiciana (https://www.treccani.it/enciclopedia/imperatrice-di-nicea-costanza-anna_(Federiciana)/) evliliği 1241 verir (aynı yazarın Bizans maddesi: «1241, başkalarına göre 1244»). A. Kiesewetter 1999 (1240 sonu/1241 başı) OKUNMADI. 1244 kaldı." },

{ t:"1245-07-17", b:"Papa IV. Innocentius'un İznik-Friedrich evlilik bağını kınaması", tur:"din",
  onem:2, bolge_onem:2, dunya:1, taraflar:["papalik","iznik-imparatorlugu"],
  etiket:["diplomasi"], gun:"17 Temmuz 1245", yer:"Lyon", kisiler:"IV. Innocentius, II. Friedrich, III. İoannis Vatatzis",
  d:"IV. Innocentius, Vatatzis'in Friedrich'in kızıyla yaptığı evliliği kınadı. İznik ittifakı Papalık ile imparator arasındaki kavganın suçlamalarından biri oldu.",
  kaynak:"Delobette (17 Temmuz 1245) · Lyon I Konsili azil bullası, N. Tanner (ed.), Decrees of the Ecumenical Councils çevirisi, https://laikos.org/first_council_of_lyons__1245_a.htm (17 Temmuz 1245)",
  ic_not_d:"Teyit: kınama, II. Friedrich’i azleden bullanın suçlamalarından biridir. Borghese «Costanza/Anna» maddesi 25 Haziran 1245 der; bulla metninin günü esas alındı." },

{ t:"1246-01-01", b:"Melnik'in İznik İmparatoru'na teslim olması", tur:"toprak-kazanc",
  onem:3, bolge_onem:3, dunya:1, taraflar:["iznik-imparatorlugu","bulgar-carligi"],
  etiket:["toprak-kazanc"], gun:"1246", yer:"Melnik", kisiler:"III. İoannis Vatatzis",
  d:"Bulgaristan'daki taht zayıflığı sırasında Melnik halkı, haklarını güvenceye alan altın mühürlü bir ferman karşılığında şehri Vatatzis'e teslim etti. Bu, aynı yıl Selânik'e uzanan Balkan genişlemesinin halkasıdır.",
  kaynak:"Malamut-A, par. 8 (Akropolites s. 76-78'e atıfla)",
  ic_not_d:"Tek kaynak; ikinci teyit bulunamadı. (Melnik için; 1246 Balkan seferinin kendisi PE ve fhw.gr’de geçer.)" },

{ t:"1247-01-01", b:"Vatatzis'in Tzurulos ve Bizya'yı Latinlerden alması", tur:"toprak-kazanc",
  onem:3, bolge_onem:2, dunya:1, taraflar:["iznik-imparatorlugu","latin-imparatorlugu"],
  etiket:["toprak-kazanc","savas"], gun:"1247 ilkbaharı", yer:"Tzurulos (Çorlu), Bizya (Vize)", kisiler:"III. İoannis Vatatzis",
  d:"Vatatzis, Latinlerin 1240'ta geri aldığı Tzurulos'u ele geçirdi, ardından komşu Bizya'yı da aldı. Latinlerin Trakya'daki alanı İstanbul çevresine doğru daraldı.",
  kaynak:"Gardner s. 187 · Pravoslavnaya Entsiklopediya (PE), https://www.pravenc.ru/text/469756.html «Иоанн III Дука Ватац» (1247 Tzurulos ve Vize) · Treccani, «La romània veneziana», Storia di Venezia, https://www.treccani.it/enciclopedia/la-romania-veneziana_(Storia-di-Venezia)/",
  ic_not_d:"Teyit." },

{ t:"1250-01-01", b:"Rodos'un İznik denetimine girmesi", tur:"toprak-kazanc",
  onem:3, bolge_onem:2, dunya:1, taraflar:["iznik-imparatorlugu"], yer_id:"Rodos", odak_yer:["Rodos"],
  etiket:["toprak-kazanc"], gun:"1250", yer:"Rodos", kisiler:"III. İoannis Vatatzis",
  d:"Cenevizlilerin kısa süreli işgalinin ardından Rodos İznik'in denetimine girdi.",
  kaynak:"Maglio, 1248-50 ve 1250 satırları · Pravoslavnaya Entsiklopediya (PE), https://www.pravenc.ru/text/469756.html «Иоанн III Дука Ватац» (Rodos ancak 1250’de İznik’e katıldı)",
  ic_not_d:"Maglio Ceneviz işgalini 1246 diye anar, 1248-50 satırında verir; ayrıca «1240: Jean III gouverneur» satırı vardır. Denetimin başlangıcı için yalnız 1250 alındı. | Teyit: 1250." },

{ t:"1252-01-01", b:"Epir hâkimi II. Mikhail'in isyandan sonra İznik'le barış araması", tur:"antlasma",
  onem:3, bolge_onem:3, dunya:1, taraflar:["iznik-imparatorlugu","epir-despotlugu"],
  etiket:["antlasma","diplomasi"], gun:"1252", yer:"Epir", kisiler:"II. Mikhail Komnenos Dukas, III. İoannis Vatatzis, Georgios Akropolites",
  d:"İsyan eden II. Mikhail, Vatatzis'in seferi karşısında elçi göndererek barış istedi; İznik, aralarında Akropolites'in de bulunduğu bir heyetle karşılık verdi. Mikhail İznik üstünlüğünü yeniden tanıdı.",
  kaynak:"Malamut-A, par. 14 ve 20 · Gardner s. 188-190 · Foundation of the Hellenic World, https://fhw.gr/chronos/10/en/p/pa3/pa3a4.html (1252, Larissa) · Pravoslavnaya Entsiklopediya (PE), https://www.pravenc.ru/text/164329.html (P. İ. Javoronkov, «Георгий Акрополит»)",
  ic_not_d:"Gardner seferi 1251 ilkbaharına koyar; Malamut-A isyanı 1251, barış elçiliğini 1252 verir. | Teyit: 1252." },

{ t:"1254-12-25", b:"II. Theodoros Laskaris'in taç giymesi", tur:"hukumdar",
  onem:3, bolge_onem:2, dunya:1, taraflar:["iznik-imparatorlugu"],
  etiket:["siyaset"], gun:"25 Aralık 1254", yer:"İznik İmparatorluğu", kisiler:"II. Theodoros Laskaris, Patrik Arsenios",
  d:"Babasının cenazesinden sonra kalkan üzerinde hükümdar ilan edilen II. Theodoros, kısa süre sonra Patrik Arsenios eliyle meshedilip taç giydi.",
  kaynak:"Gardner s. 212 (Noel 1254) · Stavrou, par. 42 (ilan ve taç sırası, günsüz)",
  ic_not_d:"Gün yalnız Gardner'dan; Stavrou günü vermez. | Gün için tek kaynak; ikinci teyit bulunamadı. Arama özetinde 1255 Noel’i görüşüne rastlandı; kaynağı OKUNMADI." },

{ t:"1256-08-06", b:"Regina'da İznik-Bulgar barışı: Tzepaina İznik'e bırakıldı", tur:"antlasma",
  onem:3, bolge_onem:3, dunya:1, taraflar:["iznik-imparatorlugu","bulgar-carligi"],
  etiket:["antlasma","toprak-kazanc"], gun:"6 Ağustos 1256", yer:"Regina, Tzepaina", kisiler:"II. Theodoros Laskaris, Rostislav",
  d:"Bulgarlar adına gelen Rus prensi Rostislav II. Theodoros tarafından kabul edildi ve barış yapıldı; Tzepaina kalesi İznik'e bırakıldı.",
  kaynak:"Malamut-A, par. 22 (Akropolites s. 127'ye atıfla)",
  ic_not_d:"Tek kaynak; ikinci teyit bulunamadı. Arama özetine göre Dj. Hardi barışı 6 Ağustos 1256’dan önceye koyar (PDF, OKUNMADI); günün neyi tarihlediği ayrıca sınanmalı." },

{ t:"1258-08-16", b:"II. Theodoros Laskaris'in ölümü; küçük yaştaki IV. İoannis'in tahta kalması", tur:"olum",
  onem:4, bolge_onem:3, dunya:1, taraflar:["iznik-imparatorlugu"],
  etiket:["siyaset"], gun:"16 Ağustos 1258", yer:"Magnesia (Manisa) çevresi, Sosandra Manastırı", kisiler:"II. Theodoros Laskaris, IV. İoannis Laskaris, Georgios Muzalon",
  d:"II. Theodoros ağır bir hastalık sonunda öldü ve Sosandra Manastırı'na gömüldü. Oğlu IV. İoannis çocuk olduğundan yönetim naip Georgios Muzalon'a kaldı.",
  kaynak:"Malamut-M, bölüm 51 · ay teyidi: Gardner s. 232, Stavrou par. 46 · Pravoslavnaya Entsiklopediya (PE), https://www.pravenc.ru/text/2563714.html (T. V. Kuşç, «Михаил VIII Палеолог») (16 Ağustos 1258)",
  ic_not_d:"Teyit: gün." },

{ t:"1258-01-01", b:"Naip Muzalon'un öldürülmesi ve Mikhail Palaiologos'un yükselişi", tur:"siyaset",
  onem:4, bolge_onem:3, dunya:1, taraflar:["iznik-imparatorlugu"],
  etiket:["siyaset","ayaklanma"], gun:"1258 (II. Theodoros'un ölümünden dokuz gün sonra)", yer:"Sosandra Manastırı", kisiler:"Georgios Muzalon, Mikhail Palaiologos",
  d:"II. Theodoros'un ölümünden dokuz gün sonra naip Georgios Muzalon ve kardeşleri Sosandra kilisesinde öldürüldü. Ardından Mikhail Palaiologos megas doux ve küçük imparatorun vasisi oldu.",
  kaynak:"Gardner s. 233-236 · Pravoslavnaya Entsiklopediya (PE), https://www.pravenc.ru/text/2563714.html (T. V. Kuşç, «Михаил VIII Палеолог») · Pravoslavnaya Entsiklopediya (PE), https://www.pravenc.ru/text/469758.html (İ. N. Popov, «Иоанн IV Дука Ласкарь») · fhw.gr sözlük «Mouzalon», https://www.fhw.gr/chronos/10/en/glosari/44gl.html",
  ic_not_d:"Kaynak gün adı vermez («dokuz gün sonra»); gün HESAPLANMADI, t yalnız yıl. Mantıksal olarak 16 Ağustos 1258 maddesinden sonradır (sonra: bağı kimlik verilince eklenmeli). | Olay teyitli. PE’nin iki maddesi günü 24 Ağustos 1258 verir; ikisi aynı ansiklopedidendir, ikinci bağımsız yayın okunmadığından t değiştirilmedi." },

{ t:"1260-12-25", b:"Akropolites'in Tırnova'ya elçi gönderilmesi", tur:"diplomasi",
  onem:2, bolge_onem:2, dunya:1, taraflar:["iznik-imparatorlugu","bulgar-carligi"],
  etiket:["diplomasi"], gun:"Noel 1260", yer:"Tırnova", kisiler:"Georgios Akropolites, Konstantin Tih, VIII. Mikhail",
  d:"İstanbul'a yönelik hazırlıklar sürerken Georgios Akropolites Bulgar Çarı Konstantin Tih'in yanına elçi olarak gönderildi. Kaynak görevin gerekçesini belirtmez.",
  kaynak:"Malamut-A, par. 24 · Gardner s. 253 (Noel 1260 - Epifani 1261) · Pravoslavnaya Entsiklopediya (PE), https://www.pravenc.ru/text/164329.html (P. İ. Javoronkov, «Георгий Акрополит») (1260 sonbaharında elçi gitti)",
  ic_not_d:"Teyit: 1260 elçiliği; Noel günü PE’de yok." },

{ t:"1261-12-25", b:"VIII. Mikhail'in IV. İoannis Laskaris'in gözlerine mil çektirmesi", tur:"siyaset",
  onem:4, bolge_onem:3, dunya:1, taraflar:["bizans"], yer_id:"İstanbul",
  etiket:["siyaset"], gun:"25 Aralık 1261", yer:"Bizans", kisiler:"VIII. Mikhail Palaiologos, IV. İoannis Laskaris, Patrik Arsenios",
  d:"İstanbul'un geri alınmasından beş ay sonra VIII. Mikhail, Laskaris hanedanının son imparatoru olan çocuk IV. İoannis'i kör ettirerek tek başına hükümdar kaldı.",
  kaynak:"Malamut-M (https://books.openedition.org/pup/43860) · Pravoslavnaya Entsiklopediya (PE), https://www.pravenc.ru/text/2563714.html (T. V. Kuşç, «Михаил VIII Палеолог») · Pravoslavnaya Entsiklopediya (PE), https://www.pravenc.ru/text/76276.html (N. D. Barabanov, «Арсений Авториан»)",
  ic_not_d:"Teyit: 25 Aralık 1261." }

];
