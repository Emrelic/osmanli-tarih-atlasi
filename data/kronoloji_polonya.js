// -*- coding: utf-8 -*-
// KRONOLOJI_POLONYA — Polonya-Litvanya / Polonya: atlasta olmayan çukurlar (Piast, Kazak savaşları,
// 1793 Grodno Sejmi, 1920-1989). Parça Polonya, 9 Aralık 2026. Her madde kaynağı AÇILIP OKUNARAK yazıldı.
// KOPYA YAZILMADI: kronoloji_lehistan.js / kronoloji_cok_lehistan.js / kronoloji_rusya.js / olaylar_2s_*.js
// içinde olan olaylar (Krewo, Grunwald, Horodło, Toruń 1466, Lublin 1569, Klushino, Pereyaslav, Andrusovo,
// Kamaniçe, Viyana, Karlofça, 1772/1795 bölüşmeleri, 3 Mayıs 1791 vb.) atlandı.
// OKUNAN: Encyclopedia of Ukraine (Zboriv, Hadiach, Riga, Church Union of Berestia, Cossack-Polish War),
// encyclopedia.com (Mieszko I; Gale 'Asian Experiences: Mongols'; Union of Brest), Library of Congress
// Poland country study (countrystudies.us/poland/ 2-20, 59-63), USHMM Encyclopedia (Invasion of Poland,
// German-Soviet Pact, Warsaw Uprising, Warsaw Ghetto Uprising), US Office of the Historian (Yalta, Potsdam),
// Orbis Lituaniae/LDK istorija (Grodno Sejmi 1793), polishhistory.pl (Polish History Museum: Piłsudski,
// Long December Night), polishfreedom.pl (Round Table), EBSCO Research Starters (martial law; Polish-Russian
// Wars), New Advent Catholic Encyclopedia (Brest), pac1944.org (Varşova 1920), Wikisource (Riga metni).
// OKUNAMADI (403): Britannica (Legnica, Eternal Peace, Andrusovo). OKUNMADI (kaynak bulunamadı/denenmedi):
// Mielnik 1501, Sonsuz Barış 1686 (günler kaynaklar arasında çelişik: 26 Nisan / 6 Mayıs, hiçbir ham metin
// okunmadı), Teuton Şövalyeleri daveti 1226, I. Bolesław'ın taç giymesi 1025, Zhvanets için ikinci kaynak.
// Vikipedi dayanak olarak kullanılmadı. Gün yoksa YYYY-01-01 ("yalnız yıl teyitli").
window.KRONOLOJI_POLONYA = [

// === A) PIAST ve MOĞOL ÇAĞI ===========================================================
{ kimlik:"m-038298", t:"0966-01-01", b:"Mieszko I Hristiyanlığı kabul etti — Polonya devletinin başlangıcı sayılır", tur:"din", onem:5, dunya:4, kapsam:"dis",
  etiket:["din","siyaset","piast","hukumdar"],
  yer_id:"Gnezno (Gniezno)",
  d:"Piast hanedanının ilk tarihsel hükümdarı Mieszko I 966'da Hristiyanlığı kabul etti ve ülkenin Hristiyanlaştırılmasına girişti. Milli gelenek Polonya tarihinin başlangıcını bu yıla bağlar; Mieszko vaftizi Alman Kilisesi yerine doğrudan Roma'dan aldı; böylece ülkenin Alman İmparatorluğu'na ilhak edilmesinin önüne geçti.",
  kaynak:"Library of Congress, Poland: A Country Study, 'Early Poland' (countrystudies.us/poland/2.htm vd.): \"national custom identifies the starting date of Polish history as 966\"; encyclopedia.com 'Mieszko I' (Gale): \"In 966 he accepted Christianity and immediately began the conversion of Poland\"",
  ic_not:"Yalnız yıl teyitli (966); gün yok. Mieszko'nun vaftiz yeri ve gününü bu iki kaynak vermiyor (okunmadı: Gniezno/Poznań, 14 Nisan gibi popüler site iddiaları DAYANAK ALINMADI). Bohemya prensesi Dobrava ile evlilik ayrıntıları yazılmadı." },

{ kimlik:"m-038476","toprak":false,  t:"1241-04-09", b:"Legnica (Liegnitz) Muharebesi — Moğollar Batılı ordu karşısında üstün geldi", tur:"savas", onem:4, dunya:4, kapsam:"dis",
  etiket:["askeri","mogol","silezya","piast"],
  yer_id:"Liegnitz (Legnica)",
  d:"Moğol ordusu 1241 başında Polonya ve Macaristan'a yöneldi; 9 Nisan'da Liegnitz yakınlarında Almanlardan, Polonyalılardan, Töton Şövalyeleri ile Tapınak Şövalyelerinden oluşan Batılı orduyla karşılaştı. Batı ordusu Moğolları durduramadı; Macaristan 1241'in geri kalanında fethe açık kaldı ve Moğollar ancak Aralık 1241'de Ögeday Han'ın ölümüyle geri çekildi.",
  kaynak:"encyclopedia.com (Gale), 'Asian Experiences: Mongols' (encyclopedia.com/history/news-wires-white-papers-and-books/asian-experiences-mongols): \"On 9 April 1241 they were met near the borders at Liegnitz by a Western army of Germans, Poles, Teutonic Knights, and Knights Templars\"; aynı sayfa: Hungary lay open to conquest... the death of Ogotai Khan in December 1241... returned to Karakorum",
  ic_not:"Gün tek ansiklopedik kaynakta (Gale) okundu; Britannica sayfası 403 verdi, OKUNMADI; Dük II. Henryk'in ölümü ve orduların mevcudu hiçbir okunan sayfada geçmediğinden YAZILMADI (başlıktan da çıkarıldı). 1241 Jülyen (kaynaktaki hâliyle yazıldı). Savaş alanı kesin değil (Legnickie Pole geleneği) — yer_id şehir düzeyinde." },

// === B) CUMHURİYET: KOZAK SAVAŞLARI ve BRESTE ======================================
{ kimlik:"m-038764","toprak":false,  t:"1596-10-16", b:"Brest sinodu toplandı — Rutenya kilisesi birlik yanlıları ve karşıtları ikiye bölündü", tur:"din", onem:4, dunya:3, kapsam:"ic",
  etiket:["din","litvanya","ukrayna","kilise-birligi"],
  yer_id:"Brest",
  d:"Potij ve Terletski Roma'dan döndükten sonra Brest'te toplanan sinod, Rutenya (Ukrayna-Belarus) Ortodoks piskoposlarının Roma'ya bağlanmasını (Brest Birliği) ilan etti; ancak Ostrogski'nin başını çektiği karşıt kanat ayrı toplandı ve konsil ikiye bölündü. Birlik yanlısı kilise sonradan Unyat/Rum-Katolik kilisesine dönüştü.",
  kaynak:"Encyclopedia of Ukraine, 'Church Union of Berestia' (encyclopediaofukraine.com/pages%5CC%5CH%5CChurchUnionofBerestia.htm): \"a sobor was called in Berestia for 16–20 October 1596\" ve boğalar 23 Aralık 1595 / 23 Şubat 1596; encyclopedia.com 'Union of Brest (1596)' (Gale): \"the council called to Brest in October 1596 soon split into two factions\"",
  ic_not:"ÇELİŞKİ: Encyclopedia of Ukraine sinodu 16-20 Ekim 1596 verir (ilk gün 16 Ekim yazıldı); New Advent Catholic Encyclopedia 'Brest' (newadvent.org/cathen/15130a.htm) kralın piskoposları 8 Ekim 1596'ya çağırdığını yazar. İki bağımsız akademik kaynak ters yönde teyit etmedi; hakem açık. Atlasta kronoloji_lehistan.js içinde aynı olayın yıl düzeyinde kaydı (1596-01-01 'Brest Birliği') var; bu madde günü verir, çiftleme değil rafine kayıttır." },

{ kimlik:"m-038807","toprak":true,  t:"1649-08-18", b:"Zboriv Antlaşması — Hmelnitski ile Lehistan; Kazak Hetmanlığı'nın sınırı çizildi", tur:"antlasma", onem:4, dunya:3, kapsam:"ic",
  etiket:["siyaset","kazak","ukrayna","hmelnitski"],
  yer_id:"Lvov",
  d:"Hetman Bohdan Hmelnitski ile Lehistan Krallığı, Kazak ordusunun Zboriv'de Polonya ordusunu çevirmesinin ardından 18 Ağustos 1649'da anlaşma imzaladı. Anlaşma, Kazak kayıt defterini 40.000'e çıkardı, Bratslav, Çernigov ve Kiev voyvodalıklarını Hmelnitski'nin başındaki Kazak idaresine verdi, Polonya ordusunun bu bölgelere girmesini yasakladı ve Kiev Ortodoks metropolitine Senato'da yer tanıdı; Sejm Ocak 1650'de onayladı ama Polonya şartlara hiç uymadı.",
  kaynak:"Encyclopedia of Ukraine, 'Zboriv, Treaty of' (encyclopediaofukraine.com/pages%5CZ%5CB%5CZborivTreatyof.htm): \"signed on 18 August 1649 near Zboriv\"; aynı ansiklopedide 'Cossack-Polish War' maddesi anlaşmayı 28 Ağustos olarak verir",
  ic_not:"ÇELİŞKİ: Encyclopedia of Ukraine'in kendi iki maddesi arasında 18 Ağustos (Zboriv maddesi) ↔ 28 Ağustos (Cossack-Polish War maddesi). Ayrı Zboriv maddesi (olayı doğrudan tarihleyen) esas alındı. İkinci bağımsız kaynak okunmadı. Gövdedeki şartlar (40.000 kayıt, üç voyvodalık, metropolit için Senato yeri, Sejm onayı Ocak 1650) Zboriv maddesinden okundu; kayıt defterinin kralca kabulü 16 Ekim 1649. KAMERA ODAĞI (KASA 09.12): atlasta 'Zboriv' noktası yok; odak en yakın kayıtlı yer 'Lvov'e verildi — BEYANLI YAKLAŞIKLIK." },

{ kimlik:"m-038809", t:"1651-09-28", b:"Bila Tserkva Antlaşması — Hmelnitski Berestechko yenilgisinin ardından ağır şartları kabul etti", tur:"antlasma", onem:3, dunya:2, kapsam:"ic",
  etiket:["siyaset","kazak","ukrayna","hmelnitski"],
  yer_id:"Bila Tserkva",
  d:"Haziran 1651'de Berestechko'da Tatarlar tarafından yine yarı yolda bırakılan Kazaklar yenildi; Hmelnitski 24-25 Eylül'de Bila Tserkva yakınında verilen kararsız savaştan sonra Lehistan'la görüştü. 28 Eylül'de imzalanan anlaşma Zboriv'e göre Kazaklar için çok daha elverişsizdi; Polonya askerleri ve soylular Sağ Yaka'ya dönmeye başladı.",
  kaynak:"Encyclopedia of Ukraine, 'Cossack-Polish War' (encyclopediaofukraine.com/pages%5CC%5CO%5CCossack6PolishWar.htm): \"on 24–25 September 1651 engaged the enemy in battle near Bila Tserkva... the Treaty of Bila Tserkva on 28 September\"",
  ic_not:"Gün tek kaynakta okundu (Encyclopedia of Ukraine); ikinci bağımsız kaynak okunmadı. Şartların rakamları (kayıtlı Kazak sayısı, bölge) bu sayfadan okunmadığı için yazılmadı." },

{ kimlik:"m-038813","toprak":false,  t:"1653-12-05", b:"Zhvanets — kuşatılan Polonya ordusu Hmelnitski ile Zboriv şartlarında barış yaptı", tur:"antlasma", onem:3, dunya:2, kapsam:"ic",
  etiket:["askeri","kazak","ukrayna","hmelnitski","kirim"],
  yer_id:"Kamaniçe",
  d:"Podolya'ya giren 80.000 kişilik Polonya ordusu Aralık 1653 başında Zhvanets'te Kazak ve Tatar kuvvetlerince kuşatıldı. Kritik anda Tatarlar Polonyalılarla ayrı bir anlaşma yapınca Hmelnitski 5 Aralık'ta Zboriv şartları temelinde barışı kabul etmek zorunda kaldı; bu barış Hmelnitski'yi Moskova'yla görüşmelere (Pereyaslav 1654) yöneltti.",
  kaynak:"Encyclopedia of Ukraine, 'Cossack-Polish War' (encyclopediaofukraine.com/pages%5CC%5CO%5CCossack6PolishWar.htm): \"encircled at Zhvanets... at the beginning of December 1653... forcing Bohdan Khmelnytsky to make peace with the Poles on 5 December on the basis of the conditions of the Treaty of Zboriv of 1649\"",
  ic_not:"Tek kaynak (Encyclopedia of Ukraine); ikinci bağımsız kaynak okunmadı, Zhvanets için ayrı madde bulunamadı. Atlasta Pereyaslav 1654-01-18 mevcut; bu madde onun hemen öncesini bağlar. Kırım hanı İslâm Giray'ın rolü atlasın kronoloji_kirim.js maddesinde ayrıca geçer. KAMERA ODAĞI (KASA 09.12): atlasta 'Zhvanets' noktası yok; odak en yakın kayıtlı yer 'Kamaniçe'e verildi — BEYANLI YAKLAŞIKLIK." },

{ kimlik:"m-038822","toprak":true,  t:"1658-09-16", b:"Hadiach Antlaşması — Vyhovski Kazak Hetmanlığı'nı Lehistan'la federasyona bağladı", tur:"antlasma", onem:4, dunya:3, kapsam:"ic",
  etiket:["siyaset","kazak","ukrayna","vyhovski"],
  yer_id:"Poltava",
  d:"Hetman Ivan Vyhovski, Poltava albayı Pushkar'ın isyanını bastırıp Moskova'yla bağını Pereyaslav şartlarının ihlali gerekçesiyle koparınca 16 Eylül 1658'de Hadiach yakınında Lehistan'la anlaşma imzaladı. Anlaşma Kiev, Çernigov ve Bratslav voyvodalıklarından oluşacak özerk bir Rus Büyük Dükalığı'nı Lehistan-Litvanya'nın üçüncü ortağı yapıyordu; Sejm 22 Mayıs 1659'da onayladı ama Kazak kitleleri tarafından benimsenmedi ve uygulanmadı.",
  kaynak:"Encyclopedia of Ukraine, 'Hadiach, Treaty of' (encyclopediaofukraine.com/pages%5CH%5CA%5CHadiachTreatyof.htm): \"signed on 16 September 1658 near Hadiach by Hetman Ivan Vyhovsky\"; EBSCO Research Starters 'Polish-Russian Wars for the Ukraine': \"Treaty of Hadiach (September 16, 1668)\"",
  ic_not:"ÇELİŞKİ (yazım hatası): EBSCO Research Starters günü 16 Eylül 1668 yazıyor (1658 olması gereken bariz hata; Hmelnitski 1657'de öldü, 1668'de Vyhovski çoktan ölü/etkisiz); Encyclopedia of Ukraine'in ayrı maddesi 1658 verir ve esas alındı. Sejm onayı 22 Mayıs 1659 (Encyclopedia of Ukraine ham metninde okundu). KAMERA ODAĞI (KASA 09.12): atlasta 'Hadiach' noktası yok; odak en yakın kayıtlı yer 'Poltava'e verildi — BEYANLI YAKLAŞIKLIK." },

// === C) SON SEJM: 1793 ===============================================================
{ kimlik:"m-038935","toprak":true,  t:"1793-07-22", b:"Grodno Sejmi Rusya'ya toprak devri antlaşmasını imzaladı — İkinci Bölüşme'nin yasallaştırılması", tur:"toprak-kayip", onem:5, dunya:4, kapsam:"ic",
  etiket:["siyaset","bolusme","rusya","grodno"],
  yer_id:"Grodno",
  d:"Rus işgali altında 17 Haziran - 23 Kasım 1793'te toplanan son Sejm, Rusya ve Prusya'nın zaten fiilen işgal ettikleri toprakları hukuken devretmek üzere Grodno'da toplandı. Sejm, kral Stanisław August ve piskopos Kossakowski'nin direnişin tükendiğini bildirmesi üzerine 17 Temmuz'da Rusya'yla antlaşmayı onayladı; antlaşma 22 Temmuz 1793'te imzalandı.",
  kaynak:"Orbis Lituaniae / LDK Istorija, 'The last Sejm of the Commonwealth of the Two Nations in Grodno' (ldkistorija.lt/the-last-sejm-of-the-commonwealth-of-the-two-nations-in-grodno/): \"On 17 July 1793... the Sejm approved the agreement with Russia, which was signed on 22 July 1793\"; Library of Congress Poland study (Russia ve Prusya 1793'te ikinci bölüşmeyi yaptı)",
  ic_not:"Tek ayrıntılı kaynak LDK Istorija (Litvanya Millî Kütüphanesi 'ePaveldas' yayını); LoC yalnız 1793 yılını doğrular. 23 Ocak 1793 Rusya-Prusya bölüşme sözleşmesi bu sayfada okunmadı (arama özeti dışında), bu yüzden o gün YAZILMADI. Takvim sistemi kaynakta belirtilmiyor; Polonya belgeleri Gregoryen kabul edildi. Toprak kayıpları (Rusya: Belarus/Podolya/Volinya doğusu; Prusya: Büyük Polonya) 'Lehistan' atlas künyesinde ayrı ele alınmalı." },

{ kimlik:"m-038936","toprak":true,  t:"1793-09-26", b:"Grodno Sejmi Prusya'ya devri onayladı — Gdańsk Prusya'ya geçti", tur:"toprak-kayip", onem:5, dunya:4, kapsam:"ic",
  etiket:["siyaset","bolusme","prusya","grodno"],
  yer_id:"Grodno",
  d:"Sejm 2 Eylül'de Rus askerlerince sarıldıktan sonra, 24 Eylül 1793 sabah saat 4'te Sejm Mareşali Bieliński'nin 'sessizlik rıza demektir' sorusuyla Prusya antlaşmasının imzalanmasına izin verdi; antlaşma 26 Eylül'de imzalandı. Prusya, Gdańsk (Danzig) limanını da içine alan topraklar kazandı (LoC: 'South Prussia' ve Gdańsk); 14 Ekim'de Sejm Rusya'yla birlik antlaşmasını da onayladı.",
  kaynak:"Orbis Lituaniae / LDK Istorija (Grodno Sejmi): \"On 24 September 1793, at 4 o'clock in the morning, the Marshal of the Sejm... The Agreement with Prussia was signed on 26 September 1793... On 14 October 1793, the Sejm confirmed the Agreement on the union with Russia\"; Library of Congress Poland study: \"the port of Gdansk (then renamed Danzig)\" Prusya'ya geçti",
  ic_not:"Gün olarak imza (26 Eylül) esas; Sejm'in fiilî rızası 24 Eylül. Aynı sitede gün tutarlı. Önceki bilgi notu: bazı popüler kaynaklarda 'Sejm 25 Eylül' denir — hakemli teyit yok, yazılmadı. Toruń ve Büyük Polonya'nın Prusya payı bu iki kaynakta ayrıntılı okunmadığı için yazılmadı (LoC yalnız 'South Prussia' ve Gdańsk'ı anar)." },

// === D) YENİDEN DOĞUŞ ve İKİ SAVAŞ ARASI ===========================================
{ kimlik:"m-039219","toprak":false,  t:"1920-08-16", b:"Varşova Muharebesi — Piłsudski Wieprz'den karşı saldırıya geçti, Kızıl Ordu bozuldu", tur:"savas", onem:5, dunya:4, kapsam:"dis",
  etiket:["askeri","sovyet","polonya","pilsudski"],
  yer_id:"Varşova",
  d:"Mayıs 1920'de Kiev'e giren Polonya ordusu Kızıl Ordu karşı saldırısıyla batıya sürüldü ve Ağustos'ta Varşova önünde durdu. 12-25 Ağustos'a yayılan muharebede Piłsudski ordusunu gizlice yeniden toplayıp 16 Ağustos'ta Wieprz nehri hattından Bolşeviklerin açık kalan yanına saldırdı; Tuhaçevski'nin orduları dağıldı. Piłsudski Sovyet ilerlemesini Varşova önünde durdurdu ve taarruza geçti.",
  kaynak:"Polish History Museum, 'Józef Piłsudski: The Father of independent Poland' (polishhistory.pl/jozef-pilsudski-the-father-of-independent-poland/): \"The decisive battle of Warsaw (12–25 August 1920)... on 16 August, led an attack on the rear of the surprised Bolsheviks from the Wieprz River\"; Polish American Congress 'The Battle of Warsaw' (pac1944.org): \"Fought August 13-20, 1920\"; LoC Poland study: \"Pilsudski halted the Soviet advance before Warsaw\"",
  ic_not:"ÇELİŞKİ (pencere): polishhistory.pl 12-25 Ağustos, pac1944.org (Polonya Amerikan Kongresi — akademik değil, destekleyici) 13-20 Ağustos. Atlas günü olarak karşı saldırının başladığı gün (16 Ağustos, Polish History Museum) alındı; muharebe penceresi ic_not'ta beyanlı. 'Vistula Mucizesi' adlandırması gövdeye yazılmadı." },

{ kimlik:"m-039225","toprak":true,  t:"1921-03-18", b:"Riga Barışı — Polonya, Sovyet Rusya ve Sovyet Ukrayna savaşı sona erdirdi, doğu sınırı çizildi", tur:"antlasma", onem:5, dunya:4, kapsam:"dis",
  etiket:["siyaset","sinir","sovyet","polonya","ukrayna"],
  yer_id:"Riga",
  d:"Polonya, RSFSR ve Ukrayna SSC 18 Mart 1921'de Riga'da 26 maddelik barışı imzaladı ve 1919-20 Polonya-Sovyet Savaşı'nı bitirdi. 2. madde Ukrayna ve Belarus'un bağımsızlığını tanıyıp Polonya'nın doğu sınırını Curzon Hattı'nın epeyce doğusundan çiziyordu; Ukrayna Halk Cumhuriyeti ve Batı Ukrayna Halk Cumhuriyeti heyetleri müzakereye alınmadı; Ukrayna fiilen Sovyet Ukrayna ile Polonya (Doğu Galiçya) arasında bölünmüş oldu. Sınır 17 Eylül 1939'a kadar geçerli kaldı.",
  kaynak:"Encyclopedia of Ukraine, 'Riga, Peace Treaty of' (encyclopediaofukraine.com/pages%5CR%5CI%5CRigaPeaceTreatyof.htm): \"signed on 18 March 1921... composed of 26 articles... remained valid until 17 September 1939\"; Wikisource, 'Treaty of Peace between Poland, Russia and the Ukraine' (birincil belge çevirisi); Library of Congress Poland study: \"the borders of the Second Polish Republic were not established until 1921... compromise peace treaty at Riga in early 1921\"",
  ic_not:"ÇİFT TEYİT: Encyclopedia of Ukraine + antlaşma metninin kendisi (Wikisource çevirisi) 18 Mart 1921; LoC 'early 1921' ile uyumlu. Sejm onayı 15 Nisan, belgelerin Minsk'te takası 3 Mayıs 1921 (Encyclopedia of Ukraine). Ön barış 12 Ekim 1920 ayrı madde yapılmadı." },

{ kimlik:"m-039234","toprak":false,  t:"1926-05-12", b:"Mayıs Darbesi — Piłsudski Varşova'ya yürüyüp iktidarı ele geçirdi", tur:"hukumdar", onem:4, dunya:3, kapsam:"ic",
  etiket:["siyaset","darbe","polonya","pilsudski"],
  yer_id:"Varşova",
  d:"Dört yıllık etkisiz hükümetlerden sonra Piłsudski Mayıs 1926'da darbe yaptı; kuvvetleri 12 Mayıs'ta Varşova'ya girdi ve üç gün (12-15 Mayıs) içinde şehre hâkim oldu. Piłsudski ölümüne kadar (1935) 'sanacja' (millî arınma) denen yarı demokratik, yarı otoriter bir merkez rejime egemen oldu.",
  kaynak:"Polish History Museum, 'Józef Piłsudski: The Father of independent Poland' (polishhistory.pl): \"In May 1926, Piłsudski... launched a coup d'état... Within three days (12–15 May 1926), his forces seized control of Warsaw\"; Library of Congress Poland study: \"in 1926 he assumed power in a coup that followed four years of ineffectual government... sanacja\"; historycentral.com (destekleyici): \"His army entered the city on May 12, 1926\"",
  ic_not:"Pencere 12-15 Mayıs (polishhistory.pl); bazı kaynaklar 12-14 Mayıs. Başlangıç günü alındı. Ölü sayıları ve cumhurbaşkanı/başbakan istifa ayrıntıları (Wojciechowski, Witos) arama özetinden olduğundan gövdeye YAZILMADI." },

// === E) İKİNCİ DÜNYA SAVAŞI =============================================================
{ kimlik:"m-039246", t:"1939-08-23", b:"Alman-Sovyet Saldırmazlık Paktı — gizli protokol Polonya'nın paylaşılmasının yolunu açtı", tur:"antlasma", onem:5, dunya:5, kapsam:"dis",
  etiket:["siyaset","sovyet","almanya","polonya"],
  yer_id:"Moskova",
  d:"Hitler, Fransa-İngiltere-Polonya ittifakının caydırıcılığını 23 Ağustos 1939'da Nazi Almanyası ile Sovyetler Birliği'nin saldırmazlık paktı imzalamasıyla aştı. Paktın gizli kısmı Doğu Avrupa'da nüfuz bölgelerini belirliyordu; Almanya böylece Sovyet müdahalesinden çekinmeden Polonya'ya saldırabildi.",
  kaynak:"USHMM Encyclopedia, 'German-Soviet Pact' (encyclopedia.ushmm.org/content/en/article/german-soviet-pact): \"signed by Nazi Germany and the Soviet Union on August 23, 1939... Germany was thus able to invade Poland on September 1, 1939, without fear of Soviet intervention\"; Library of Congress Poland study: \"on August 23 Nazi Germany and the Soviet Union signed a nonaggression treaty\"",
  ic_not:"ÇİFT TEYİT: USHMM + LoC (23 Ağustos 1939). Gizli protokolün Polonya hatlarının (Narew-Vistül-San) ayrıntısı arama özetinden (OPIL) geldiği için gövdeye yazılmadı. Montclair Üniversitesi'nden Furr'un 'bölüşme planlamadı' savı azınlık okumasıdır, USHMM/LoC/Britannica ile çelişir; dayanak alınmadı." },

{ kimlik:"m-039249", t:"1939-09-01", b:"Almanya Polonya'ya saldırdı — İkinci Dünya Savaşı başladı", tur:"savas", onem:5, dunya:5, kapsam:"dis",
  etiket:["askeri","almanya","polonya","dunya-savasi"],
  yer_id:"Varşova",
  d:"Alman birlikleri 1 Eylül 1939 şafağında 2.000'den fazla tank, yaklaşık 900 bombardıman ve 400'den fazla avcı uçağının desteğiyle Polonya'ya saldırdı ve İkinci Dünya Savaşı başladı. Polonya İngiltere ve Fransa ile ittifak halinde olmasına rağmen savaşın ilk haftalarında yardım alamadı.",
  kaynak:"USHMM Encyclopedia, 'Invasion of Poland, Fall 1939' (encyclopedia.ushmm.org/content/en/article/invasion-of-poland-fall-1939): \"On September 1, 1939, Germany invaded Poland... at dawn on September 1, 1939, with an advance force consisting of more than 2,000 tanks supported by nearly 900 bombers and over 400 fighter planes\"",
  ic_not:"Gün USHMM ve German-Soviet Pact maddesinde tutarlı (1 Eylül 1939). İngiltere-Fransa savaş ilanı (3 Eylül) bu maddeye yazılmadı (okunmadı)." },

{ kimlik:"m-039250","toprak":true,  t:"1939-09-17", b:"Sovyetler Birliği Polonya'ya doğudan girdi", tur:"toprak-kayip", onem:5, dunya:4, kapsam:"dis",
  etiket:["askeri","sovyet","polonya","dunya-savasi"],
  yer_id:"Lvov",
  d:"Polonya batıdan Alman saldırısı altındayken Sovyetler Birliği 17 Eylül 1939'da doğudan istila etti ve Polonya'nın kaderini mühürledi. Riga Barışı sınırı fiilen kalktı; 29 Eylül'de Almanya ile Sovyetler Polonya'yı Bug nehri hattında paylaştı.",
  kaynak:"USHMM Encyclopedia, 'Invasion of Poland, Fall 1939': \"On September 17, 1939, the Soviet Union invaded eastern Poland, sealing Poland's fate\"; USHMM 'German-Soviet Pact': \"Germany and the Soviet Union partitioned Poland on September 29, 1939. The demarcation line was along the Bug River\"; Library of Congress Poland study: \"invading from the east on September 17\"; Encyclopedia of Ukraine 'Riga, Peace Treaty of': Riga sınırı \"remained valid until 17 September 1939\"",
  ic_not:"ÇİFT/ÜÇLÜ TEYİT: USHMM + LoC + Encyclopedia of Ukraine (17 Eylül 1939). yer_id Lviv simgeseldir (doğu Galiçya); asıl alan Batı Ukrayna/Batı Belarus." },

{ kimlik:"m-039269","toprak":false,  t:"1943-04-19", b:"Varşova Gettosu Ayaklanması başladı", tur:"isyan", onem:4, dunya:4, kapsam:"ic",
  etiket:["direnis","yahudi","polonya","dunya-savasi"],
  yer_id:"Varşova",
  d:"19 Nisan 1943'te, Fısıh Bayramı arifesinde, Alman birlikleri ve polisi gettoda kalan Yahudileri sürmek için girdiğinde Varşova Gettosu'ndaki Yahudiler son silahlı direnişlerini başlattı. Direniş 16 Mayıs 1943'e kadar sürdü.",
  kaynak:"USHMM Encyclopedia, 'Warsaw Ghetto Uprising' (encyclopedia.ushmm.org/content/en/article/warsaw-ghetto-uprising): \"On April 19, 1943, the Warsaw ghetto uprising began after German troops and police entered the ghetto to deport its surviving inhabitants... April 19–May 16, 1943\"",
  ic_not:"Tek kaynak (USHMM); gün ve bitiş (16 Mayıs) açık." },

{ kimlik:"m-039275","toprak":false,  t:"1944-08-01", b:"Varşova Ayaklanması başladı — Yurt Ordusu şehri Almanlardan kurtarmak için ayaklandı", tur:"isyan", onem:5, dunya:4, kapsam:"ic",
  etiket:["direnis","askeri","polonya","dunya-savasi"],
  yer_id:"Varşova",
  d:"Yurt Ordusu (Armia Krajowa) 1 Ağustos 1944 saat 17.00'de, Alman geri çekilişi ve Sovyetlerin Vistül'ün doğu yakasına gelmesi üzerine Varşova'da Alman işgaline karşı ayaklandı. Sovyet ordusu doğu yakada beklerken ayaklanma 2 Ekim 1944'te bastırıldı; siviller toplama ve zorunlu çalışma kamplarına gönderildi, şehir büyük ölçüde yıkıldı.",
  kaynak:"USHMM Encyclopedia, 'Warsaw Uprising' (encyclopedia.ushmm.org/content/en/article/the-warsaw-polish-uprising): \"The Uprising, August 1–October 2, 1944. The Warsaw uprising began on August 1, 1944, at 5 p.m.... By October 2, 1944, the Germans had suppressed the uprising\"",
  ic_not:"Tek kaynak (USHMM); bitiş 2 Ekim. Can kaybı tahminleri kaynaklar arasında çelişkili (USHMM 166.000; Hoover 150.000 sivil + ~20.000 AK) — gövdeye YAZILMADI. Sovyet pasifliğinin nedeni tarihçilikte tartışmalı; gövde yalnız doğu yakada beklemelerini söyler." },

{ kimlik:"m-039279","toprak":false,  t:"1945-02-04", b:"Yalta Konferansı başladı — Polonya hükümeti ve doğu sınırı Büyük Üçlü'nün gündeminde", tur:"antlasma", onem:4, dunya:5, kapsam:"dis",
  etiket:["siyaset","diplomasi","polonya","sinir","dunya-savasi"],
  yer_id:"Yalta",
  d:"4-11 Şubat 1945'te Kırım'da toplanan Yalta Konferansı Polonya hakkında bir bildiri yayımladı ve Komünistlerin savaş sonrası millî hükümete dahil edilmesini öngördü. Stalin serbest seçim vaat etti; Sovyet-Polonya sınırının yeniden çizilmesi sonucunda Polonya doğuda toprak yitirdi, batıda Alman toprağıyla telafi edildi.",
  kaynak:"U.S. Office of the Historian, 'The Yalta Conference, 1945' (history.state.gov/milestones/1937-1945/yalta-conf): \"from February 4–11, 1945... declaration on Poland, providing for the inclusion of Communists in the postwar national government\"; Library of Congress Poland study: \"At Yalta in February, Stalin pledged to permit free elections\"",
  ic_not:"ÇİFT TEYİT: Office of the Historian + LoC. Tarih konferansın açılış günü; bildirinin yayın günü bu sayfalarda ayrı verilmedi (11 Şubat varsayımı yapılmadı). Atlasta mevcut 'Yalta' yer_id'si başka kronolojide var." },

{ kimlik:"m-039287","toprak":true,  t:"1945-08-02", b:"Potsdam Konferansı sona erdi — Oder-Neisse hattına kadar Alman toprakları Polonya'ya verildi", tur:"toprak-kazanc", onem:5, dunya:5, kapsam:"dis",
  etiket:["siyaset","diplomasi","polonya","sinir","dunya-savasi"],
  yer_id:"Berlin",
  d:"17 Temmuz - 2 Ağustos 1945 Potsdam Konferansı'nda Müttefikler, Polonya'nın doğuda Sovyetlere yitirdiği toprağa karşılık Oder ve Neisse nehirlerinin batı sınırı olarak kabulüyle 100.000 km²'den fazla Alman toprağını Polonya'ya verdi. Konferans, Polonya, Çekoslovakya ve Macaristan'dan Alman nüfus nakillerinin 'düzenli ve insani' yapılmasını da belirtti.",
  kaynak:"U.S. Office of the Historian, 'The Potsdam Conference, 1945' (history.state.gov/milestones/1937-1945/potsdam-conf): \"met in Potsdam, Germany, from July 17 to August 2, 1945\"; Library of Congress Poland study: \"At Potsdam in July-August, the Allies awarded Poland over 100,000 square kilometers of German territory, west to the Oder and Neisse rivers\"",
  ic_not:"ÇİFT TEYİT: Office of the Historian + LoC. Gün konferansın bitiş günü (bildiri yayını); kararın tek bir gününe dair ham metin okunmadı. Nihai sınırın barış antlaşmasına bırakıldığı yönündeki 'geçici idare' yorumu arama özetinde geçti ama okunan sayfada doğrulanmadı; LoC 'awarded' der. Hukuki statü farkı açık (borç). KAMERA ODAĞI (KASA 09.12): atlasta 'Potsdam' noktası yok; odak en yakın kayıtlı yer 'Berlin'e verildi — BEYANLI YAKLAŞIKLIK." },

// === F) KOMÜNİST DÖNEM ve 1989 =======================================================
{ kimlik:"m-039372","toprak":false,  t:"1980-08-31", b:"Gdańsk Anlaşması — grevcilere toplumsal sözleşme niteliğinde taviz verildi", tur:"antlasma", onem:4, dunya:4, kapsam:"ic",
  etiket:["siyaset","dayanisma","polonya","soguk-savas"],
  yer_id:"Gdansk",
  d:"Ağustos 1980 grevleri sonunda 31 Ağustos'ta Gdańsk Anlaşması imzalandı; grevciler anlaşmayı komünist sistemin sınırları içinde demokratik değişime yetki veren 'toplumsal sözleşme' saydı. Bu anlaşmayla bağımsız sendika Dayanışma (Solidarność) yolu açıldı.",
  kaynak:"Library of Congress, Poland: A Country Study (countrystudies.us/poland/, Dayanışma bölümü): \"The victorious strikers hailed the Gdansk Agreement of August 31 as a veritable social contract\"",
  ic_not:"Tek kaynak (LoC). Yıl 1980 bu cümlede açık yazılmıyor, 'Fifteen months after its emergence' (13 Aralık 1981 - 15 ay ≈ Ağustos 1980) ve EBSCO 'August of 1980 ... strikes in the Lenin Shipyard' ile tamamlandı. Anlaşmanın şartları (21 talep) bu kaynaklarda okunmadı; gövdeye yazılmadı." },

{ kimlik:"m-039379","toprak":false,  t:"1981-12-13", b:"Jaruzelski sıkıyönetim ilan etti — Dayanışma yasaklandı", tur:"idari", onem:4, dunya:4, kapsam:"ic",
  etiket:["siyaset","darbe","dayanisma","polonya","soguk-savas"],
  yer_id:"Varşova",
  d:"12-13 Aralık 1981 gecesi General Jaruzelski anayasaya uygun olarak 'savaş hâli' (sıkıyönetim) ilan etti; ordu ve özel polis ülkeyi denetime aldı, Dayanışma önderleri tutuklandı, üniversiteler kapatıldı. Dayanışma yasaklandı; sıkıyönetim Temmuz 1983'te kaldırıldı.",
  kaynak:"EBSCO Research Starters, 'Poland Imposes Martial Law and Bans Solidarity' (ebsco.com/research-starters/law/poland-imposes-martial-law-and-bans-solidarity/): \"During the night of Saturday, December 12, and the early morning hours of Sunday, December 13, Jaruzelski announced... 'state of war'\"; polishhistory.pl 'The long December night': \"on the night of 12 to 13 December 1981, martial law was imposed\"; LoC Poland study: \"In December 1981, Wojciech Jaruzelski suddenly declared martial law\"",
  ic_not:"ÇİFT TEYİT: EBSCO + Polish History Museum (13 Aralık 1981); LoC yalnız Aralık 1981 der. Sıkıyönetimin Temmuz 1983'te kaldırılışı yalnız LoC'de 'lifted martial law in July 1983'; günü okunmadı." },

{ kimlik:"m-039386","toprak":false,  t:"1989-04-05", b:"Yuvarlak Masa Anlaşması — Dayanışma yasallaştı, kısmen serbest seçim ve Senato geri geldi", tur:"antlasma", onem:5, dunya:5, kapsam:"ic",
  etiket:["siyaset","dayanisma","polonya","soguk-savas","demokrasi"],
  yer_id:"Varşova",
  d:"6 Şubat - 5 Nisan 1989 Yuvarlak Masa görüşmeleri sonunda hükümet ve muhalefet Dayanışma'yı yasallaştıran, savaş öncesi Senato'yu geri getiren, kısmen serbest Sejm seçimi vaat eden ve 'cumhurbaşkanı' makamını kuran bir anlaşma üzerinde uzlaştı. 460 kişilik Sejm'de yönetici blok için kontenjan ayrıldı; 161 sandalye muhalefete açıktı.",
  kaynak:"polishfreedom.pl, 'Round Table Agreement' (polishfreedom.pl/en/round-table-agreement/index.htm): \"The actual round-table discussions lasted from 6 February to 5 April 1989\"; Library of Congress Poland study (countrystudies.us/poland/63.htm): \"The document signed by the participants on April 6, 1989... legalized Solidarity... restored the pre-World War II Senate... The remaining 161 seats were open to opposition\"",
  ic_not:"ÇELİŞKİ: LoC (Library of Congress, hakemli ülke etüdü) imza gününü 6 Nisan 1989 verir; polishfreedom.pl (Polonya devlet projesi sitesi) görüşmelerin 5 Nisan'da bittiğini yazar. Fark, görüşmenin bitişi ile belgenin imza töreni arasında bir günden ibaret olabilir; hangisinin 'anlaşma günü' olduğu hakemli ikinci kaynakla çözülmedi. Atlas günü 5 Nisan (görüşmenin kapanış günü; yaygın literatür). ÇELİŞKİ-DEFTERİ'ne yazılmalı." },

{ kimlik:"m-039388","toprak":false,  t:"1989-06-04", b:"Polonya'da yarı serbest seçim — Dayanışma Sejm'de açık bütün sandalyeleri kazandı", tur:"idari", onem:5, dunya:5, kapsam:"ic",
  etiket:["siyaset","dayanisma","polonya","soguk-savas","demokrasi"],
  yer_id:"Varşova",
  d:"4 Haziran 1989'daki seçimde Dayanışma adayları, açık olan 161 Sejm sandalyesinin tamamını ve 100 Senato sandalyesinin 99'unu kazandı. Seçim, Yuvarlak Masa'nın siyasi hükümlerinin çoğunu hükümsüz kıldı; Dayanışma ile eski müttefik partilerin koalisyonu Doğu Avrupa'nın ilk komünist sonrası hükümetini kurdu. Jaruzelski 19 Temmuz'da cumhurbaşkanlığına tek oy farkla seçildi.",
  kaynak:"Library of Congress Poland study (countrystudies.us/poland/63.htm): \"Solidarity candidates won all 161 Sejm seats open to them and ninety-nine of 100 seats in the Senate... July 19 parliamentary voting... one-vote margin of victory for Jaruzelski\"; polishfreedom.pl: \"A crushing victory of the opposition in the election of 4 June 1989\"; historycentral.com: \"first semi-free elections to be held in Poland on June 4, 1989\"",
  ic_not:"ÇİFT TEYİT (gün): polishfreedom.pl + historycentral.com 4 Haziran 1989; LoC yalnız 'in June'. Cumhurbaşkanlığı oylaması (19 Temmuz) LoC'den; ayrı madde açılmadı. Mazowiecki hükümetinin kuruluş günü bu kaynaklarda okunmadı, yazılmadı." }

];

// OKUNAMAYAN / SORUNLU URL'LER
// - britannica.com (Battle of Legnica; Eternal Peace; Truce of Andrusovo): HTTP 403.
// - polishhistory.pl/round-table-agreement-5-april-1989/: 404.
// - encyclopediaofukraine.com Treaty of Zhvanets / Berestechko ayrı maddeleri: tahmin edilen bağlantılar boş sayfa verdi (arama özeti dışında okunmadı).
