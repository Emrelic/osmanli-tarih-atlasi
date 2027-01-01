// -*- coding: utf-8 -*-
// KRONOLOJI_IRAN_A1 — Medya ve Ahameniş (yaklaşık MÖ 614 – MÖ 330), İran-A1 parçası
// ---------------------------------------------------------------------------
// TAKVİM: `t:` astronomik yıl (MÖ 549 = -0548) ve proleptik JÜLYEN günüdür (kaynaktaki gün
// yazıldı; çevirme yok). Antik kronoloji konvansiyonu: Livius.org / Briant 2002 hattı.
// KAYNAK DİSİPLİNİ: her madde, bu oturumda AÇILIP OKUNAN sayfaya dayanır. Okunamayanlar:
//   iranicaonline.org/articles/cyrus-ii-the-great/ ve /media/ (HTTP 403),
//   livius.org Halys-585, Cyrus-the-Great, Darius-I, Xerxes, Granicus sayfaları (404).
// Mevcut maddelerle (olaylar_antik_yakin_dogu.js vb.) kopya yazılmadı; burada ya yeni olay ya da
// o maddelerin yıl hassasiyetini gün hassasiyetine yükselten ayrı bir kayıt vardır (ic_not'ta belirtilir).
// Halys/Güneş tutulması (28.05.585): Worthen (Electronic Antiquity 3.7) 585'i REDDEDİYOR (3 Eylül 609
// ay tutulması önerir) — bu yüzden gün-hassasiyetli ayrı madde AÇILMADI; mevcut yıl maddesi kalır.
// ---------------------------------------------------------------------------
window.KRONOLOJI_IRAN_A1 = [

{ taraflar: ["medya", "yeni-asur"], kimlik:"m-038138","toprak":true,  t:"-0613-01-01", b:"Medler Aşşur'u aldı ve yıktı", tur:"savas", onem:5, dunya:3, kapsam:"dis",
  etiket:["savas","konu-askeri","medya","asur"],
  yer_id:"Aşşur",
  d:"Medler, Ninova'ya yönelen bir akından sonra Tarbisu'yu ele geçirdi, Dicle boyunca inip Aşşur önüne yerleşti; şehre saldırıp onu yıktı. Babil kralı Nabopolassar'ın ordusu savaşa yetişemedi. Medler böylece Asur'un dinî merkezini kendi başlarına düşürmüş oldu; Kyaksares ile Nabopolassar bu yıkıntı başında ittifak yaptı.",
  kaynak:"ABC 3 (Fall of Nineveh Chronicle), 12. yıl, Âbu ayı — Livius.org çevirisi: \"In the month Âbu the Medes ... captured Tarbisu ... They went along the Tigris and encamped against Aššur. They did battle against the city and destroyed it.\" (https://www.livius.org/sources/content/mesopotamian-chronicles-content/abc-3-fall-of-nineveh-chronicle/ — açılıp okundu)",
  ic_not:"Yalnız yıl teyitli; gün teyitsiz. Kronikte yalnız ay (Âbu ≈ Temmuz–Ağustos) var, gün yok; Nabopolassar'ın 12. yılı = MÖ 614/613, Livius makalesi 614 diyor ⇒ -0613-01-01. Mevcut -0613 ittifak maddesine ek olay (ittifak ≠ düşüş)." },

{ taraflar: ["medya", "yeni-babil", "yeni-asur"], kimlik:"m-038139","toprak":true,  t:"-0611-01-01", b:"Ninova düştü: Asur'un başkenti Med–Babil ordularınca yıkıldı", tur:"savas", onem:5, dunya:4, kapsam:"dis",
  etiket:["savas","konu-askeri","medya","asur","son"],
  yer_id:"Ninova",
  d:"Med ve Babil orduları üç aylık kuşatmanın ardından (Simanu'da kuşatma başladı, Âbu'da şehir alındı) Ninova'yı yağmalayıp harabeye çevirdi. Asur kralı Sin-şar-işkun bu sırada öldü; Asur imparatorluğu fiilen çöktü ve Medya, Mezopotamya'nın kuzeyi ile İran platosu arasındaki büyük güce dönüştü.",
  kaynak:"ABC 3 (Fall of Nineveh Chronicle), 14. yıl — Livius.org: \"In the month Simanu, the Nth day, they encamped against Nineveh\" ... Âbu: \"They carried off the vast booty of the city and the temple and turned the city into a ruin heap ... At that time Sin-šar-iškun, king of Assyria, died.\" Livius makalesi düşüşü \"July 612\" verir. (aynı URL, açılıp okundu)",
  ic_not:"Yalnız yıl teyitli; gün teyitsiz. Kronikte günler kırık (\"the Nth day\"); ay Âbu ≈ Temmuz–Ağustos 612 ⇒ -0611-01-01. Sin-şar-işkun'un intiharı kronikte YOK (Livius: \"said to have committed suicide\"); metne yazılmadı." },

{ taraflar: ["medya"], kimlik:"m-038140","toprak":false,  t:"-0611-09-14", b:"Kyaksares ve Med ordusu Ninova'dan sonra memleketine döndü", tur:"savas", onem:3, dunya:2, kapsam:"dis",
  etiket:["savas","konu-askeri","medya"],
  yer_id:"Hemedan",
  d:"Ninova'nın alınmasından sonra Kyaksares ordusuyla geri dönüş yoluna çıktı; Asur toprağının yağması ve bölüşümü Babil'in elinde kaldı. Med ordusunun çekilişi, Asur mirasının paylaşımında Medya'nın kuzeydoğuda, Babil'in güneybatıda kalacağı ayrımının ilk işaretidir.",
  kaynak:"ABC 3 (Fall of Nineveh Chronicle), 14. yıl — Livius.org: \"On the twentieth day of the month Ulûlu Cyaxares and his army went home.\" Livius 20 Ulûlu'yu 14 Eylül 612 olarak çevirir (https://www.livius.org/sources/content/mesopotamian-chronicles-content/abc-3-fall-of-nineveh-chronicle/ — okundu)",
  ic_not:"Gün çevirisi Livius'a ait (20 Ulûlu = 14 Eylül 612, proleptik Jülyen). Aynı sayfanın makale kısmında 10 Ağustos geçer — kronik metniyle çelişir; birincil metin (kronik) esas alındı. \"Çift teyit\" YOK (tek kaynak sayfası)." },

{ taraflar:["ahamenis", "medya"], kimlik:"m-038141", toprak:true, t:"-0549-01-01", b:"Kyros, Medya kralı Astyages'i yendi", tur:"savas", onem:5, dunya:5, kapsam:"dis", etiket:["savas", "konu-askeri", "medya", "ahamenis", "bolunme", "son"], yer_id:"Hemedan", d:"Anşan kralı Kyros, Medya kralı Astyages'e karşı ayaklandı ve onu yenip tutsak aldı; Ekbatana Pers eline geçti. Böylece Medya Krallığı sona erdi ve Ahameniş İmparatorluğu doğdu: Med mirası Pers hanedanına geçti, İran platosu ilk kez Persler eliyle birleşti. Nabonid Kroniği'ne göre olay Nabonid'in 6. yılındadır (MÖ 550).", kaynak:"Livius.org, ABC 7 (Nabonidus Chronicle) sayfası: Kyros \"in Nabonidus' sixth year (=550 BCE)\" Med lideri Astyages'i yener (https://www.livius.org/sources/content/mesopotamian-chronicles-content/abc-7-nabonidus-chronicle/ — açılıp okundu; sayfa Livius'ta kısmî/özet metindir). Kyros'un 550'de Medya'yı devirdiği ayrıca Livius \"Croesus\" sayfasında: \"In 550, the Median empire, which was separated from Lydia by the river Halys\" (okundu). · Encyclopaedia Iranica, 'MEDIA' https://www.iranicaonline.org/articles/media/ ; Nabonid Kroniği", ic_not:"Yalnız yıl teyitli; gün teyitsiz. MÖ 550 (Nabonid'in 6. yılı) = astronomik -0549. Kronik metninin kendisi bu sayfada tam okunamadı (yalnız Livius özeti); Grayson ABC 7 neşri okunmadı. Künye f=-0549-01-01 ile uyumlu.", odak_yer:["Anşan"], ic_not_ikiz:"İKİZ-0101: aynı olayı anlatan maddeler birleştirildi. «Anşan kralı Kyros, Astyages'i yenip tutsak alır; Nabonid Kroniği'ne göre Nabonid'in 6. yılı (MÖ 550). Medya Pers egemenliğine geçer.» (m-019375, devletler.js, -0549-01-01)" },

{ taraflar: ["ahamenis", "lidya"], kimlik:"m-038142","toprak":true,  t:"-0546-01-01", b:"Sardes düştü, Kroisos esir alındı: Lidya Krallığı sona erdi", tur:"son", onem:5, dunya:4, kapsam:"dis",
  etiket:["savas","toprak-kazanc","konu-askeri","ahamenis","lidya","son"],
  yer_id:"Sart",
  d:"Kyros, Pteria'daki yenişemeyen çarpışmanın ardından Sardes'i aldı; Kroisos tutsak edildi ve Mermnad Hanedanı'nın Lidya Krallığı sona erdi. Anadolu'nun batısı ve İyonya'nın Rum şehirleri Ahameniş yönetimine girdi; Persler ilk kez Ege kıyısına ulaştı.",
  kaynak:"Livius.org, \"Croesus\": \"At a place called Pteria the two armies clashed ... The city was captured, and Croesus was arrested\"; sayfa Lidya monarşisinin sonunu 547 BCE olarak verir (https://www.livius.org/articles/person/croesus/ — okundu). Livius ABC 7 sayfası: Nabonid'in 9. yılında (547) Kyros adı bilinmeyen bir ülkenin kralını yener (okundu).",
  ic_not:"Yalnız yıl teyitli; gün teyitsiz. Livius 547'yi soru işaretiyle verir (\"The End of Lydia: 547?\" başlıklı makale); alternatif kronoloji 546. Atlas konvansiyonu: 547 → astronomik -0546. Nabonid Kroniği 9. yıl kaydındaki ülke KRONİKTE adlandırılmamıştır; Lidya ile özdeşlik çıkarımdır, kesin yazılmadı." },

{ taraflar: ["ahamenis"], kimlik:"m-038143","toprak":true,  t:"-0538-01-01", b:"Kyros Silindiri: Babil'in alınışı Marduk'un seçimi olarak ilan edildi", tur:"siyaset", onem:4, dunya:3, kapsam:"dis",
  etiket:["siyaset","kultur","ahamenis","babil","konu-siyasi"],
  yer_id:"Babil",
  d:"Kyros'un Babil'in alınışından sonra çivi yazısıyla Akadca kil silindire yazdırdığı metin, Babil'i savaşmadan aldığını, tanrı Marduk'un onu \"doğru kral\" olarak seçtiğini ve sürgün tanrı heykellerinin ile halkın yurtlarına döndürüldüğünü anlatır. Metin, Ahameniş'in fethedilen halkların kültleriyle uzlaşma siyasetinin başlıca kaynağıdır.",
  kaynak:"Cyrus Cylinder, Livius.org çevirisi (Schaudig neşrine dayanır): \"he searched everywhere and then he took a righteous king ... He made him enter his city Babylon without fighting or battle\" (§12, §17); \"I returned the images of the gods ... I gathered all their inhabitants and returned to them their dwellings\" (§32). (https://www.livius.org/sources/content/cyrus-cylinder/cyrus-cylinder-translation/ — okundu)",
  ic_not:"Silindirin yazılış günü bilinmez; yalnız Babil'in alınışından (Ekim 539) sonrası belli ⇒ yıl MÖ 539/538 = -0538, -0538-01-01. Silindirdeki \"insan hakları belgesi\" yorumu metinden çıkmaz; yazılmadı. Yahudi dönüşü (-0537) mevcut maddede; metinde Yahudiler/Kudüs geçmez." },

{ taraflar: ["ahamenis"], kimlik:"m-038144","toprak":false,  t:"-0529-08-31", b:"Kambyses'in saltanatına tarihli ilk belge (Kyros'tan sonra)", tur:"hukumdar", onem:4, dunya:3, kapsam:"ic",
  etiket:["hukumdar","konu-kisiler","ahamenis"],
  yer_id:"Babil",
  d:"Kyros'un ölümünün ardından oğlu II. Kambyses tahta çıktı; saltanatının tarihli ilk mektubu 31 Ağustos 530 tarihlidir. Kyros'un ölümünü Herodotos 530'un son haftalarına yerleştirir; iki kaynak arasındaki tutarsızlık antik kronolojinin bilinen zorluklarındandır.",
  kaynak:"Livius.org, \"Cambyses II\": \"The first letter dated to the reign of Cambyses was written on 31 August 530.\"; Herodotos'a göre Kyros'un düşüşü \"in the last weeks of 530\" (https://livius.org/articles/person/cambyses-ii — açılıp okundu).",
  ic_not:"Bu, tahta çıkış günü DEĞİL, belgelenmiş en erken tarihli belge günüdür (üst sınır). Livius'un kendi içinde ölüm tarihi (530 sonu, Herodotos) ile ilk belge (31 Ağustos 530) çelişkili görünür; hakem kaynak okunmadı. Mevcut -0529-01-01 maddesi (Kyros öldü) yıl düzeyindedir, çatışmaz." },

{ taraflar:["ahamenis", "sait-26-hanedan", "ahamenis-misir"], kimlik:"m-038145", toprak:true, t:"-0524-01-01", b:"Kambyses Pelusium'da Mısır ordusunu yendi, Memfis'i aldı", tur:"toprak-kazanc", onem:5, dunya:4, kapsam:"dis", etiket:["savas", "toprak-kazanc", "konu-askeri", "ahamenis", "misir"], yer_id:"Memphis", d:"II. Kambyses, MÖ 525'te III. Psamtik'in (Psammetikhos) ordusunu Nil'in Pelusion kolu yakınında bozguna uğrattı; Memfis uzun kuşatmadan sonra düştü ve Mısır Ahameniş eyaleti (satraplığı) oldu. Mısır'ın ilhakıyla Pers İmparatorluğu Libya sınırına ve Doğu Akdeniz kıyısının bütününe ulaştı.", kaynak:"Livius.org, \"Psammetichus III\": \"May/June 525: Defeated near the Pelusiac branch of the Nile ... Memphis is captured\" (https://www.livius.org/articles/person/psammetichus-iii/); Livius \"Cambyses II\": \"In 525, he conquered Egypt ... Six months later, the Persian invaders and their Arab allies reached Pelusium\" (https://livius.org/articles/person/cambyses-ii). İkisi de açılıp okundu. · Encyclopaedia Iranica, «ACHAEMENID DYNASTY i. The clan and dynasty» (R. Schmitt), Vol. I/4, s. 414-426, https://www.iranicaonline.org/articles/achaemenid-dynasty/achaemenid-dynasty-i-the-clan-and-dynasty/ — «His son Cambyses II added Egypt (in 525 B.C.)» · Livius.org (J. Lendering), «Cambyses II» https://www.livius.org/articles/person/cambyses-ii/ — «second king of the ancient Achaemenid Empire (ruled 530-522). In 525, he conquered Egypt»", ic_not:"Yalnız yıl/ay teyitli (Mayıs–Haziran 525); gün teyitsiz ⇒ MÖ 525 = astronomik -0524, -0524-01-01. Livius iki sayfası aynı kurumdan (bağımsız çift teyit sayılmaz). Psammetikhos'un akıbeti (idam c. 523) bu maddeye yazılmadı.", odak_yer:["Pasargad"], ic_not_ikiz:"İKİZ-0101: aynı olayı anlatan maddeler birleştirildi. «II. Kambyses Mısır'ı fethetti (MO 525).» (m-019386, devletler.js, -0524-01-01) kaynak sayılmayan atıf: WorldHistory.org 'Achaemenid Empire' (worldhistory.org/Achaemenid_Empire/) ‖ «II. Kambyses Misir'i fethetti (MO 525); Pelusium'da III. Psamtik'i yendi» (m-019385, devletler.js, -0524-01-01) kaynak sayılmayan atıf: https://www.worldhistory.org/Late_Period_of_Ancient_Egypt/ ‖ «II. Kambyses Misir'i istila etti; III. Psamtik Pelusium'da direndi (MO 525)» (m-019388, devletler.js, -0524-01-01) kaynak sayılmayan atıf: https://www.worldhistory.org/Late_Period_of_Ancient_Egypt/" },

{ taraflar: ["ahamenis"], kimlik:"m-038146","toprak":false,  t:"-0521-12-13", b:"Dareios'un ordusu Dicle kıyısında Nidintu-Bêl'in Babil ordusunu yendi", tur:"savas", onem:4, dunya:3, kapsam:"dis",
  etiket:["savas","isyan","konu-askeri","ahamenis","babil"],
  yer_id:"Babil",
  d:"Dareios'un tahta çıkışından sonra Babil'de III. Nabukadnezar adıyla kral ilan eden Nidintu-Bêl, Dicle kıyısında Pers ordusuyla karşılaştı ve yenildi. Birkaç gün sonra Fırat kıyısındaki ikinci çarpışma Babil'in geri alınmasını getirdi.",
  kaynak:"Behistun Yazıtı, I. sütun §18: \"On the twenty-sixth day of the month Âçiyâdiya (13 December 522 BC) we joined battle.\" — King & Thompson 1907 çevirisi, Wikisource (https://en.wikisource.org/wiki/The_Sculptures_and_Inscription_of_Darius_the_Great_on_the_Rock_of_Behist%C3%BBn_in_Persia/Annotated/The_Persian_Text — açılıp okundu).",
  ic_not:"Wikisource metni taramaya dayanmayan bir aktarımdır (sayfada beyan var); gün çevirisi (13 Aralık 522, Jülyen) King & Thompson'a ait. Çift teyit YOK. Mevcut -0521-12-18 maddesi (Babil geri alındı) Fırat çarpışmasının (2 Anâmaka = 18 Aralık) günüdür; bu madde ondan önceki Dicle çarpışması." },

{ taraflar: ["ahamenis"], kimlik:"m-038147","toprak":false,  t:"-0520-05-24", b:"Dareios'un ordusu Pers'te Vahyazdata'nın isyancı ordusunu Rakha'da yendi", tur:"isyan", onem:4, dunya:2, kapsam:"ic",
  etiket:["isyan","savas","konu-askeri","ahamenis"],
  yer_id:"Persepolis",
  d:"Bardiya'yı taklit ederek Pers'te kral ilan eden Vahyazdata'nın ordusu, Dareios'un komutanlarınca Rakha'da yenildi. Çekirdek eyalet Pars'ın isyanı, imparatorluğun tahta çıkış krizinin en tehlikeli kollarından biriydi.",
  kaynak:"Behistun Yazıtı, III. sütun: \"On the twelfth day of the month Thûravâhara (24 May 521) was the battle fought by them.\" (Pers'te, Rakhâ) — King & Thompson 1907, Wikisource (aynı URL, okundu).",
  ic_not:"Wikisource aktarımı taramaya dayanmaz; çift teyit YOK. Çevrilen gün 24 Mayıs 521 (Jülyen) = astronomik -0520-05-24. Yazıtın §40'ında isyanın başlangıcı tarihlenmez, o yüzden başlangıç maddesi yazılmadı." },

{ taraflar: ["ahamenis"], kimlik:"m-038148","toprak":false,  t:"-0520-07-15", b:"Dareios'un ordusu Parga'da Vahyazdata'yı kesin olarak yendi", tur:"isyan", onem:4, dunya:2, kapsam:"ic",
  etiket:["isyan","savas","konu-askeri","ahamenis"],
  yer_id:"Persepolis",
  d:"Rakha yenilgisinden sonra toparlanan Vahyazdata, Parga'da bir kez daha yenildi. Pers'in içindeki bu son çarpışma Dareios'un hanedan içi iktidarını pekiştirdi.",
  kaynak:"Behistun Yazıtı, III. sütun: \"On the fifth day of the month Garmapada (15 July 521) the battle was fought by them.\" (Pers'te, Parga) — King & Thompson 1907, Wikisource (aynı URL, okundu).",
  ic_not:"Wikisource aktarımı taramaya dayanmaz; çift teyit YOK. 15 Temmuz 521 (Jülyen) = -0520-07-15. Vahyazdata'nın yakalanması/idamı bu okumada tarihlenmedi; yazılmadı." },

{ taraflar: ["ahamenis", "sparta"], kimlik:"m-038149","toprak":false,  t:"-0479-09-17", b:"Termopilai Savaşı: Kserkses geçidi Leonidas'ın birliğinin ardından aştı", tur:"savas", onem:5, dunya:4, kapsam:"dis",
  etiket:["savas","konu-askeri","ahamenis","yunan-pers"],
  yer_id:"İzdin (Lamia)",
  d:"I. Kserkses'in ordusu, Leonidas komutasındaki küçük Yunan birliğinin tuttuğu Termopilai geçidine saldırdı ve geçidi aştı; Artemision'daki Yunan donanması da geri çekildi. Orta Yunanistan'ın yolu açıldı ve Atina'nın boşaltılıp yakılması mümkün oldu.",
  kaynak:"Livius.org, \"Thermopylae (480 BCE)\": savaş \"[17, 18 and 19 September]\" (veya bir gün sonra) olarak tarihlenir; \"After the fall of Thermopylae, the road to Greece was open\"; Yunan garnizonu \"4,000 men\" (https://www.livius.org/articles/battle/thermopylae-480-bce/ — okundu).",
  ic_not:"Livius gün aralığını tam ay tutulması gecesine dayanarak çıkarım olarak verir (köşeli parantez). Aralığın ilk günü yazıldı; kesin gün teyitsiz, gün hassasiyeti ±2. MÖ 480 = astronomik -0479. Mevcut -0479-01-01 \"Kserkses Hellespontos'u aştı; Termopilai\" maddesinin gün düzeyi. KAMERA ODAĞI (KASA 09.12): atlasta 'Termopilai' noktası yok; odak en yakın kayıtlı yer 'İzdin (Lamia)'e verildi — BEYANLI YAKLAŞIKLIK." },

{ taraflar: ["ahamenis", "atina-demokrasisi"], kimlik:"m-038150","toprak":false,  t:"-0479-09-29", b:"Salamis Deniz Savaşı: Yunan donanması Pers filosunu yendi", tur:"savas", onem:5, dunya:4, kapsam:"dis",
  etiket:["savas","konu-askeri","ahamenis","yunan-pers"],
  yer_id:"Salamis",
  d:"Themistokles'in Pers donanmasını Salamis boğazının dar sularına çekmesiyle gerçekleşen savaşta Pers filosunun en az üçte biri yenildi. Kserkses seyretmekte olduğu tepeden karaya çekildi ve ordusunun büyük kısmını geri çekti; istila hızını yitirdi.",
  kaynak:"Livius.org, \"Salamis (480 BCE)\": \"Early in the morning of 29 September, when it was still very dark, the Persians started to enter the narrow strait.\"; \"At nightfall, at least a third of the Persian ships was defeated.\" (https://www.livius.org/articles/battle/salamis-480-bce/ — okundu).",
  ic_not:"29 Eylül (MÖ 480, Jülyen) tek bir kaynaktan okundu; çift teyit YOK. Mevcut -0479-01-01 Salamis kaydının gün hassasiyeti. Livius \"yenilgi\"yi \"certainly not a disaster\" diye hafifletir; madde o ölçüde yazıldı." },

{ taraflar: ["ahamenis"], kimlik:"m-038151","toprak":false,  t:"-0330-09-20", b:"Gaugamela'dan önce ay tutulması: Dareios'un ordusu karardığını gördü", tur:"diger", onem:2, dunya:1, kapsam:"dis",
  etiket:["savas","konu-askeri","ahamenis","bilim"],
  yer_id:"Babil",
  d:"Gaugamela Savaşı'ndan on bir gün önce, 20 Eylül gün batımından hemen sonra Dareios'un askerleri ayın kıpkırmızı olup sonra kararmasını izledi. Antik kaynaklar tutulmayı savaşın moral havasıyla ilişkilendirir; Babil Astronomik Günlüğü tutulmayı tarihler.",
  kaynak:"Livius.org, \"Gaugamela (331 BCE)\": \"On 20 September, immediately after sunset, Darius' soldiers watched the moon turn blood red and then go dark.\" (https://www.livius.org/articles/battle/gaugamela-331-bce/ — okundu).",
  ic_not:"MÖ 331 = astronomik -0330. Yeni gün-hassasiyetli madde; savaş günü (1 Ekim) mevcut -0330-10-01 maddesindedir. Livius'ta Astronomik Günlük savaşın sonucunu \"The troops abandoned their king\" diye verir, Arrianos ise Dareios'un \"ilk kaçan\" olduğunu söyler — çelişki beyan: bu maddeye yazılmadı." },

{ taraflar: ["ahamenis", "iskender-imparatorlugu"], kimlik:"m-038152","toprak":false,  t:"-0329-01-01", b:"III. Dareios Khoara'da öldürüldü; Bessos kral ilan edildi", tur:"hukumdar", onem:5, dunya:4, kapsam:"dis",
  etiket:["hukumdar","son","konu-kisiler","ahamenis"],
  yer_id:"Dâmgan",
  d:"Ekbatana'dan çekilen Dareios, kaçış sırasında Bessos'un darbesiyle Khoara'da öldü; Bessos kendini kral ilan etti. Bu ölümle Ahameniş hanedanının son hükümdarı da sona erdi ve imparatorluğun hukuki varlığı kalmadı.",
  kaynak:"Livius.org, \"Darius III Codomannus\" zaman çizelgesi: \"330, June: Darius leaves Ecbatana\"; \"330, July: death of Darius III at Choara; Bessus king\" (https://www.livius.org/articles/person/darius-iii-codomannus/ — okundu).",
  ic_not:"DÜZELTME (EMRELİC, 9 Aralık 2026): ajan ay düzeyinde bilinen tarihi ayın 1'ine koymuştu (-0329-07-01); CLAUDE.md gereği gün yoksa YYYY-01-01 yazılır, bu yüzden t -0329-01-01 yapıldı (ay: 07 teyitli, gün yok). Ay hassasiyeti (Temmuz 330); gün teyitsiz. Künye ic_not'unda (ahamenis) Livius başka bir yerde \"c.17 July\" verdiği not edilmiş; bu sayfada gün yoktur, 17 Temmuz'a ÇEKİLMEDİ. -0329-07-01 ay başı yer tutucudur (MÖ 330 = -0329). Künye ucu -0329-01-01 ile 6 aylık fark bilinen borçtur (künye notuna bkz.). KAMERA ODAĞI (KASA 09.12): atlasta 'Khoara' noktası yok; odak en yakın kayıtlı yer 'Dâmgan'e verildi — BEYANLI YAKLAŞIKLIK." },

];
// IRANICA DOĞRULAMA TURU (9 Aralık 2026): HTTP 403 — okunamadı, madde değişmedi:
//   https://www.iranicaonline.org/articles/cyrus-iii/  (Kyros II; 547 Dicle geçişi, 4 Aralık 530 Kish belgesi: okunmadı)
//   https://www.iranicaonline.org/articles/ardasir-i/  ve /narseh/  (aynı 403)
// 403'ü aşmak için UA taklidi/aktarım aracı kullanılmadı (engel aşma yasağı). Colleague'un aktardığı cümleler
// bu oturumda doğrulanmadı; yeni madde olarak EKLENMEDİ.
