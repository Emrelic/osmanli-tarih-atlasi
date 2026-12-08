// =====================================================================
// BİZANS (DOĞU ROMA) İMPARATORLUĞU — KRONOLOJİ · 641-867 (dilim R3b, ikinci tur)
// Roma programı, 8 Aralık 2026. Kapsam: Herakleios'un ölümünden sonra
// Arap baskısı, İsauria hanedanı ve ikonoklazm, Irene, Nikephoros hanedanı,
// Amorion hanedanı, III. Mikhail'in sonu. Ağırlık 700'lerde.
//
// ŞEMA: data/kronoloji_bizans.js ile aynı (onem = Bizans için ağırlık,
// dunya = olayın devletler sistemine etkisi). `kimlik` YOK: kimliği araç verir.
//
// KULLANICIYA GÖRÜNEN METİN (b, d) YALNIZ OKUNAN KAYNAKTAN YAZILDI; okunmamış
// bilgi b/d içine alınmadı (ikinci tur düzeltmesi).
//
// KAYNAK DURUMU:
//  OKUNDU  TDV İslâm Ansiklopedisi «Bizans» (islamansiklopedisi.org.tr/bizans) gövdesi.
//  OKUNDU  [Bury-1889] J. B. Bury, A History of the Later Roman Empire from Arcadius
//          to Irene (395-800), c. II, London 1889 (kamu malı; archive.org
//          historyoflaterro02buryuoft, tam metin) — kronoloji tablosu ve metin.
//  OKUNDU  [Bury-1912] J. B. Bury, A History of the Eastern Roman Empire from the Fall
//          of Irene to the Accession of Basil I (802-867), London 1912 (archive.org
//          historyofeastern00buryuoft, tam metin).
//  OKUNMADI Ostrogorsky, Treadgold, Kaldellis, ODB, CHBE, PBW, De Imperatoribus
//          Romanis, Theophanes (açılmadı). TDV «Konstans II», «Irene», «Krum»,
//          «İkonoklazm» maddelerinde istenen bilgi yok ya da bulunamadı.
//  Bury 1889/1912 eski ama akademik (dipnotlu) yayındır; modern kronolojiyle
//  yıl farkı görülen yerler ic_not'ta çelişki olarak beyan edildi.
//  Günler Jülyen, kaynaktaki gibi (çevrilmedi). Çift teyit yalnız ic_not'ta yazılı olanlarda.
//
// ZATEN VAR (yazılmadı): 674 kuşatma · 681 Bulgar devleti · 717-03-25 III. Leon ·
//  718-08-15 kuşatmanın kalkışı · 782 Irene-Harun barışı · 787-09-24 II. İznik ·
//  800-12-25 Karl'ın taçlanması · 806 Herakleia · 811-07-26 Pliska ·
//  813 Versinikia/Edirne · 814 Krum'un ölümü · 827 Girit/Sicilya ·
//  838-08-12 Amorion · 860-06-18 Rus saldırısı · 864 Boris.
//
// BİLİNEN BOŞLUK / ÇİFT: 783 Thrakesion maddesi bu turda ÇIKARILDI (TDV 782-783
//  aralık verir, Bury 1889 yılı 782'ye bağlamaz; sıra şüphesi kaynakla çözülemedi).
//  Girit fethi TDV 824, atlasta 827: bu dosyada yazılmadı.
// =====================================================================
window.KRONOLOJI_BIZANS_R3B = [

// ═══════════ I. HERAKLEIOS HANEDANININ SONU, ARAP BASKISI (641-717) ═══════════
{ t:"0641-01-01", gun:"(yıl)", b:"II. Konstans tahta çıktı", tur:"hukumdar",
  onem:3, dunya:2, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler","konu-hanedan"],
  yer_id:"İstanbul",
  d:"Herakleios'un torunu II. Konstans imparator oldu; saltanatı 668'e kadar sürdü.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» (islamansiklopedisi.org.tr/bizans) — okundu: «torunu II. Konstans (641-668) hâkim oldu.»",
  ic_not:"Yalnız yıl teyitli; gün teyitsiz. Herakleios'un ölümü (641-02-11) başka kronolojide var." },

{ t:"0655-01-01", gun:"(yıl)", b:"Phoinix (Zâtüssavârî) deniz savaşı — Bizans filosu yenildi", tur:"savas",
  onem:4, dunya:3, kapsam:"dis", etiket:["savas","konu-askeri"],
  yer_id:"",
  d:"Lykia kıyısında Phoinix açıklarında Arap donanması Bizans filosuna karşı savaştı; Bizans bu ilk büyük deniz savaşını kaybetti.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» — okundu: «655’te yapılan ilk büyük deniz savaşını da (Zâtüssavârî) kaybeden Bizans.» ; [Bury-1889] c. II, kronoloji tablosu 655 «Naval battle of Phoenix» ve bölüm «Battle of Phoenix» (Constans'ın Lykia'da Phoinix'te filoyla beklediği anlatılır) — okundu",
  ic_not:"ÇİFT TEYİT (yıl): TDV «Bizans» 655 + Bury 1889 tablo 655. TDV «Zâtüssavârî» (yalnız arama özeti okundu) «31/652 veya 34/655» der; iki okunmuş kaynak 655'te birleşir. Gün yok." },

{ t:"0662-01-01", gun:"(yıl)", b:"II. Konstans İtalya seferine çıktı", tur:"siyaset",
  onem:3, dunya:2, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler"],
  yer_id:"İstanbul",
  d:"İmparator II. Konstans İstanbul'dan ayrılıp Batı'ya yöneldi; yolda Atina'ya uğradı. Roma'yı ve Sicilya'daki Syrakusa'yı ziyaret etti ve 668'deki ölümüne kadar Batı'da kaldı.",
  kaynak:"[Bury-1889] c. II, kronoloji tablosu 662 «Constans sets out for Italy» ve bölüm «Constans goes to the West», «Constans at Rome and Syracuse» — okundu",
  ic_not:"Yalnız yıl teyitli; tek kaynak (Bury 1889). TDV «Bizans» bu seferi anmaz. 'Batı'da kaldı' ifadesi Bury'nin Syrakusa'da öldürüldüğünü yazmasına dayanır." },

{ t:"0663-01-01", gun:"(yıl)", b:"Arapların yıllık Anadolu akınları başladı", tur:"siyaset",
  onem:4, dunya:2, kapsam:"ic", etiket:["siyaset","konu-askeri","toprak-kayip"],
  yer_id:"",
  d:"Bu yıldan itibaren her yıl Anadolu'ya Arap akınları yapıldı.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» — okundu: «663’ten itibaren her yıl Anadolu’ya akınlar.» ; [Bury-1889] c. II, kronoloji tablosu 663 «Saracens invade Romania in this and following years» — okundu",
  ic_not:"ÇİFT TEYİT (yıl): TDV «Bizans» + Bury 1889 tablo. Gün yok." },

{ t:"0668-01-01", gun:"(yıl)", b:"II. Konstans Syrakusa'da (Sicilya) hamamda öldürüldü", tur:"hukumdar",
  onem:4, dunya:2, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler"],
  yer_id:"",
  d:"Batı'da bulunan imparator II. Konstans, Syrakusa'daki Daphne denen hamamda öldürüldü. Yerine IV. Konstantinos geçti.",
  kaynak:"[Bury-1889] c. II, bölüm «Constans at Rome and Syracuse — His death»: «In the year 668 Constans was assassinated at Syracuse in the baths called Daphne»; tablo 668 — okundu ; TDV «Bizans» — okundu: II. Konstans (641-668), IV. Konstantinos 668-685",
  ic_not:"ÇİFT TEYİT (yıl): Bury 1889 + TDV «Bizans» (saltanat aralığı). Gün yok. Bury'nin anlatısında katilin adı ve olayın ayrıntısı var; burada yazılmadı." },

{ t:"0668-01-01", gun:"(yıl)", b:"IV. Konstantinos tahta çıktı; Araplar Kadıköy'e ulaşıp Boğaz'ı geçti", tur:"hukumdar",
  onem:4, dunya:2, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler","konu-askeri"],
  yer_id:"İstanbul",
  d:"II. Konstans'ın ardından IV. Konstantinos imparator oldu (668-685). Aynı yıl Arap kuvvetleri Kadıköy'e ulaşıp Boğaz'ı geçti.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» — okundu: IV. Konstantinos 668-685; Arap kuvvetleri Kadıköy'e ulaştı, Boğaz'ı geçti ; [Bury-1889] c. II, tablo 668 «Constantine IV» — okundu",
  ic_not:"ÇİFT TEYİT (cülûs yılı 668): TDV + Bury 1889. Kadıköy olayı yalnız TDV. Gün yok." },

{ t:"0680-11-07", gun:"7 Kasım 680 (Jülyen)", b:"VI. Genel Konsil (III. Konstantinopolis) saraydaki kubbeli salonda toplandı", tur:"din",
  onem:4, dunya:2, kapsam:"ic", etiket:["din","konu-siyasi","konu-kultur"],
  yer_id:"İstanbul",
  d:"IV. Konstantinos'un başkanlığında toplanan konsil on sekiz oturum yaptı; Roma piskoposu temsilci gönderdi, İstanbul ve Antakya patrikleri bizzat katıldı. Oturumlar yaklaşık bir yıl sürüp 16 Eylül 681'de son buldu. Bu konsilde papa Honorius'un da lanetlendiği kaydedilir.",
  kaynak:"[Bury-1889] c. II, bölüm «Sixth Ecumenical Council», s. 316-317 (Mansi XI, 208 vd.; Hefele III, 235 vd.'a dayanır): «met in a domed chamber (trullus) in the imperial palace on the 7th of November … the last being held on the 16th of September 681» — okundu",
  ic_not:"Gün tek kaynaklı (Bury 1889; yıl 680 ibarede açıkça yazılmamış, konsilin 681'de bittiği yazılı olduğundan 680 türetildi). İkinci akademik gün kaynağı okunmadı." },

{ t:"0685-01-01", gun:"(yıl)", b:"II. Iustinianos ilk saltanatına başladı", tur:"hukumdar",
  onem:3, dunya:2, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler","konu-hanedan"],
  yer_id:"İstanbul",
  d:"IV. Konstantinos'un ardından II. Iustinianos imparator oldu; ilk saltanatı 695'e kadar sürdü.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» — okundu: II. Iustinianos'un ilk saltanatı 685-695.",
  ic_not:"Yalnız yıl teyitli; gün teyitsiz." },

{ t:"0695-01-01", gun:"(yıl)", b:"II. Iustinianos devrildi, burnu kesilip Kırım'a sürüldü", tur:"isyan",
  onem:4, dunya:2, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler"],
  yer_id:"İstanbul",
  d:"II. Iustinianos tahttan indirildi, burnu kesildi ve Kırım'a sürüldü. 705'te Bulgar yardımıyla tahta geri döndü (705 başka kronolojide yazılıdır).",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» — okundu: «695’te burnu kesilerek Kırım’a sürülmüştü.»",
  ic_not:"Yalnız yıl teyitli; gün teyitsiz." },

{ t:"0712-01-01", gun:"(yıl)", b:"Araplar Amasya'yı aldı", tur:"toprak-kayip",
  onem:3, dunya:1, kapsam:"ic", etiket:["toprak-kayip","konu-askeri"],
  yer_id:"Amasya",
  d:"Arap kuvvetleri Amasya'yı ele geçirdi.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» — okundu: «712’de Amasya ve 713’te Yalvaç’ı zaptettiler.» ; [Bury-1889] c. II, kronoloji tablosu (712 satırı «Amasea taken by Saracens») — okundu",
  ic_not:"ÇİFT TEYİT (yıl): TDV + Bury 1889 tablo. Kalıcı ilhak değil, ele geçirmedir; harita sahipliği için kullanılmaz. Gün yok." },

{ t:"0713-01-01", gun:"(yıl)", b:"Araplar Pisidia Antiokheiası'nı (Yalvaç) aldı", tur:"toprak-kayip",
  onem:3, dunya:1, kapsam:"ic", etiket:["toprak-kayip","konu-askeri"],
  yer_id:"Yalvaç",
  d:"Arap kuvvetleri Pisidia Antiokheiası'nı, bugünkü Yalvaç'ı ele geçirdi.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» — okundu: «712’de Amasya ve 713’te Yalvaç’ı zaptettiler.» ; [Bury-1889] c. II, tablo 713 «Saracens take Pisidian Antioch» — okundu",
  ic_not:"ÇİFT TEYİT (yıl): TDV + Bury 1889 tablo. Kalıcı ilhak değil. Gün yok." },

// ═══════════ II. İSAURİA HANEDANI VE İKONOKLAZM (717-802) ═══════════
{ t:"0726-01-01", gun:"(yıl)", b:"III. Leon ikonlara karşı ilk fermanı çıkardı: ikonoklazm başladı", tur:"din",
  onem:5, dunya:2, kapsam:"ic", etiket:["din","konu-siyasi","konu-kultur"],
  yer_id:"İstanbul",
  d:"III. Leon, ikon (resim) kullanımına karşı ilk emri çıkardı; ikonoklazm bu tarihten itibaren sayılır.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» — okundu: «III. Leon’un 726 yılında başlattığı» ikonoklazm ; [Bury-1889] c. II, tablo 726 «First decree against image-worship» ve metin «Leo issued his first decree against the worship of images in 726» — okundu",
  ic_not:"ÇİFT TEYİT (yıl 726): TDV «Bizans» + Bury 1889. ÇELİŞKİ: TDV «Hristiyanlık» (yalnız arama özeti) ikonoklazmı «730'dan 843'e» verir; 730 bir sonraki karar yılı olabilir, madde okunmadı. Gün yok." },

{ t:"0740-01-01", gun:"(yıl)", b:"Akroinon savaşı — Araplar Bizans'a yenildi", tur:"savas",
  onem:4, dunya:2, kapsam:"dis", etiket:["savas","konu-askeri"],
  yer_id:"",
  d:"Akroinon'da, Dorylaion'un güneyinde, Anadolu themasından geçen Arap ordusu Bizans kuvvetlerince bozguna uğratıldı.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» — okundu: Bizans'ın Arap ordusuna karşı kazandığı zafer «(740)» ; [Bury-1889] c. II, bölüm «Battle of Acroinon» («At Acroinon, a place south of Dorylaeum … completely defeated the Saracens») — okundu",
  ic_not:"ÇELİŞKİ (yıl): TDV «Bizans» 740; Bury 1889 savaşı Leon'un son yılında (739) anlatır (Bury Leon'un ölümünü 740 yazar). Hakemli üçüncü kaynak okunamadı; TDV yılı 740 kaldı. Gün yok." },

{ t:"0741-01-01", gun:"(yıl)", b:"V. Konstantinos tahta çıktı", tur:"hukumdar",
  onem:4, dunya:2, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler","konu-hanedan"],
  yer_id:"İstanbul",
  d:"III. Leon'un oğlu V. Konstantinos imparator oldu; saltanatı 775'e kadar sürdü.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» — okundu: V. Konstantinos (741-775).",
  ic_not:"ÇELİŞKİ (yıl): Bury 1889 III. Leon'un ölümünü 18 Haziran 740 olarak verir ama ardılın 'Haziran 741'de Anadolu'ya geçtiğini ve tarihçilerin olayı 741'e yerleştirdiğini de yazar; TDV 741. TDV yılı kaldı. Gün teyitsiz." },

{ t:"0753-01-01", gun:"(yıl; Bury 753)", b:"İstanbul'da ikonoklazmı destekleyen konsil toplandı", tur:"din",
  onem:4, dunya:2, kapsam:"ic", etiket:["din","konu-siyasi","konu-kultur"],
  yer_id:"İstanbul",
  d:"V. Konstantinos döneminde toplanan konsil ikonoklazmı kilise adına onayladı. Konsilin ardından Blachernai'deki Meryem kilisesinin duvarlarındaki resimler sökülmüştür.",
  kaynak:"[Bury-1889] c. II, tablo 753 «Council at Constantinople in favour of iconoclasm», bölüm «Council of 753 A.D.» ve metin (St. Maria in Blachernae duvar resimlerinin 753 sinodundan sonra sökülüşü) — okundu",
  ic_not:"ÇELİŞKİ (yıl) BİLDİRİLDİ: Bury 1889 753 yazar; modern literatürde Hieria Konsili 754 olarak geçer (bu oturumda okunmadı; koordinatör notu 754). Okunan tek kaynak 753 verdiği için 753 yazıldı; ikinci kaynakla 754 mü 753 mü karar verilmeli. 'Hieria' adı b/d'ye yazılmadı (okunmadı)." },

{ t:"0775-01-01", gun:"(yıl)", b:"IV. Leon tahta çıktı", tur:"hukumdar",
  onem:2, dunya:1, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler","konu-hanedan"],
  yer_id:"İstanbul",
  d:"V. Konstantinos'un ölümünün ardından oğlu IV. Leon imparator oldu (775-780).",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» — okundu: IV. Leon (775-780) ; [Bury-1889] c. II, tablo 775 «Leo IV … Death of Constantine» — okundu",
  ic_not:"ÇİFT TEYİT (yıl): TDV + Bury 1889 tablo. Gün yok." },

{ t:"0780-09-08", gun:"8 Eylül 780 (Jülyen)", b:"IV. Leon öldü; VI. Konstantinos tahta çıktı, annesi Irene naip oldu", tur:"hukumdar",
  onem:4, dunya:2, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler","konu-hanedan"],
  yer_id:"İstanbul",
  d:"IV. Leon öldü; yerine karısı Irene ve on yaşındaki oğlu VI. Konstantinos geçti. Irene naip olarak yönetime hâkim oldu.",
  kaynak:"[Bury-1889] c. II: «Leo IV died on the 8th of September 780, and was succeeded by his wife Irene and his son Constantine, then ten …» — okundu ; TDV İslâm Ansiklopedisi, «Bizans» — okundu: VI. Konstantinos (780-797), annesi Irene naip",
  ic_not:"ÇİFT TEYİT (yıl 780): Bury 1889 + TDV. Gün (8 Eylül) tek kaynaklı (Bury 1889)." },

{ t:"0797-08-15", gun:"15 Ağustos 797 (Jülyen)", b:"Irene oğlu VI. Konstantinos'un gözlerini çıkartıp tek başına hükümdar oldu", tur:"hukumdar",
  onem:4, dunya:2, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler"],
  yer_id:"İstanbul",
  d:"İmparator VI. Konstantinos yakalanıp sarayda doğduğu Mor Oda'ya kapatıldı ve dokuzuncu saatte gözleri çıkarıldı. Irene bundan sonra tek başına hüküm sürdü (797-802).",
  kaynak:"[Bury-1889] c. II, s. 488: Haziran 797'de suikast girişimi, ardından «at the ninth hour (15th August) put out his eyes» — okundu ; TDV İslâm Ansiklopedisi, «Bizans» — okundu: Irene tek başına (797-802)",
  ic_not:"ÇİFT TEYİT (yıl 797): Bury + TDV. Gün (15 Ağustos) tek kaynaklı (Bury 1889). TDV özeti oğlunun 'öldürüldüğünü' söyler; Bury körleştirmeyi (ölümü amaçlayan biçimde) anlatır — biçim farkı beyan edildi, başlıkta Bury'nin anlattığı biçim yazıldı." },

{ t:"0798-01-01", gun:"(yıl)", b:"Bizans Abbâsîlere yeni haraç ödedi", tur:"diplomasi",
  onem:3, dunya:1, kapsam:"dis", etiket:["siyaset","konu-diplomasi","konu-askeri"],
  yer_id:"",
  d:"Irene yönetimi bu yıl Abbâsîlere yeni bir haraç ödemesi yaptı.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» — okundu: haraç ödemesi «(798)».",
  ic_not:"Yalnız yıl teyitli. 782 haracı başka kronolojide yazılıdır." },

// ═══════════ III. NİKEPHOROS ve AMORİON HANEDANLARI (802-867) ═══════════
{ t:"0802-10-31", gun:"31 Ekim 802 (Jülyen; gece)", b:"Irene devrildi, I. Nikephoros imparator ilan edildi", tur:"hukumdar",
  onem:4, dunya:2, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler","konu-hanedan"],
  yer_id:"İstanbul",
  d:"Bir grup patrikios, 31 Ekim gecesi sarayın Chalke kapısından girip Nikephoros'u imparator ilan etti; Irene gözaltına alındı ve ertesi sabah Patrik Tarasios Nikephoros'u taçlandırdı.",
  kaynak:"[Bury-1912] c. I, s. 6: «On the night of October 31 the conspirators appeared before the Brazen Gate (Chalke) … proclaiming Nicephorus as Emperor … ceremony of coronation was performed for Nicephorus by the Patriarch Tarasius» — okundu ; TDV «Bizans» — okundu: Irene devrildi, Nikephoros I (802-811)",
  ic_not:"ÇİFT TEYİT (yıl 802): Bury 1912 + TDV. Gün (31 Ekim, ilan; taç ertesi sabah) tek kaynaklı (Bury 1912)." },

{ t:"0815-04-01", kesinlik:"ay", gun:"Nisan 815", b:"V. Leon'un çağırdığı sinodla ikinci ikonoklast dönem başladı", tur:"din",
  onem:4, dunya:2, kapsam:"ic", etiket:["din","konu-siyasi","konu-kultur"],
  yer_id:"İstanbul",
  d:"Nisan 815'te toplanan sinodun kararlarına uyuldu; bu sinod ikinci ikonoklast dönemin başlangıcı sayılır. Bury'ye göre birinci dönem elli yıldan fazla, V. Leon'un başlattığı ikinci dönem ise otuz yıldan az sürdü.",
  kaynak:"[Bury-1912] ikonoklazm bölümü: «the Synod of April a.d. 815 submitted to the resolutions of …»; birinci dönem «more than fifty», ikinci «less than thirty years» — okundu",
  ic_not:"Yalnız ay teyitli (Nisan 815; gün yok), tek kaynak. TDV bu sinodu yazmaz. Sinodun V. Leon'un çağrısıyla toplandığı b'de Bury'nin ikinci dönemi 'Leo the Armenian'a bağlamasına dayanır." },

{ t:"0816-01-01", gun:"(yıl; Bury 815-816)", b:"Bizans ile Bulgar Hanı Omurtag arasında otuz yıllık barış antlaşması", tur:"antlasma",
  onem:4, dunya:2, kapsam:"dis", etiket:["antlasma","konu-diplomasi","konu-askeri"],
  yer_id:"",
  d:"Krum'un ölümünden sonra Han Omurtag'ın ilk işi Bizans'la resmî bir barış yapmak oldu; antlaşma otuz yıl için geçerli sayıldı. Esir değişimini ve kaçakların iadesini düzenleyen metnin bir özeti Pliska'da mermer sütuna yazılmıştır.",
  kaynak:"[Bury-1912] s. 360 (c. XI): «formal treaty of peace with the Roman Empire (a.d. 815-816) … should continue in force for thirty years»; c. III, s. 100: «treaty for thirty years» — okundu",
  ic_not:"Yalnız yıl (815-816 aralığı) teyitli; 816 seçildi. Tek kaynak (Bury 1912). Krum'un ölümü (814) başka kronolojide var." },

{ t:"0820-12-25", gun:"25 Aralık 820 (Jülyen)", b:"V. Leon sarayda öldürüldü; II. Mikhail imparator ilan edildi, Amorion hanedanı başladı", tur:"hukumdar",
  onem:4, dunya:2, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler","konu-hanedan"],
  yer_id:"İstanbul",
  d:"Noel arifesinde komplo sebebiyle tutuklanan Mikhail'i kurtarmak isteyen suikastçılar, ruhban cüppesi giyip sarayın şapelinde saklandı ve Noel ayini sırasında V. Leon'u öldürdü; Mikhail imparator oldu. Böylece 867'ye kadar sürecek Amorion hanedanı başladı.",
  kaynak:"[Bury-1912] c. II, s. 49-52 («Christmas Eve, a.d. 820»; Noel ayininde V. Leon'un öldürülüşü; Patrik'in Mikhail'i taçlandırması) — okundu ; TDV «Bizans» — okundu: Amorion hanedanı 820",
  ic_not:"ÇİFT TEYİT (yıl 820): Bury 1912 + TDV. Gün (25 Aralık, Noel ayini) Bury'nin anlatısından alındı; tek kaynak, gün rakamı metinde ayrıca yazılmamış, Noel gününden okundu. Bury dipnotunda Nikitas'ın cinayeti Pharos kilisesinde yerleştirdiği not edilir (yer farkı)." },

{ t:"0820-01-01", gun:"(yıl; 820-823)", b:"Thomas isyanı başladı (820-823)", tur:"isyan",
  onem:3, dunya:1, kapsam:"ic", etiket:["siyaset","konu-askeri","konu-siyasi"],
  yer_id:"İstanbul",
  d:"Komutan Thomas'ın II. Mikhail'e karşı çıkardığı isyan üç yıl sürdü.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» — okundu: Thomas isyanı «(820-823)».",
  ic_not:"Yalnız yıl aralığı teyitli. Bury 1912'de 823 baharındaki Bulgar müdahalesi 'iç savaşın dönüm noktası' diye geçer (c. III, s. 100), maddeye alınmadı." },

{ t:"0829-10-01", kesinlik:"ay", gun:"Ekim 829", b:"II. Mikhail öldü, Theophilos tahta çıktı", tur:"hukumdar",
  onem:3, dunya:2, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler","konu-hanedan"],
  yer_id:"İstanbul",
  d:"II. Mikhail Ekim 829'da öldü; oğlu Theophilos imparator oldu (829-842).",
  kaynak:"[Bury-1912] c. II, dipnot: «his [Michael's] death (Oct. 829)» — okundu ; TDV İslâm Ansiklopedisi, «Bizans» — okundu: Theophilos (829-842)",
  ic_not:"ÇİFT TEYİT (yıl 829): Bury 1912 + TDV. Ay Bury'den (Ekim); gün yok." },

{ t:"0838-07-22", gun:"22 Temmuz 838 (Jülyen)", b:"Dazimon (Kazova/Tokat) Savaşı — Theophilos Afşin'in ordusuna karşı savaştı", tur:"savas",
  onem:4, dunya:2, kapsam:"dis", etiket:["savas","toprak-kayip","konu-askeri"],
  yer_id:"Tokat",
  d:"Theophilos, Halife Mu'tasım'ın doğu ordusunu getiren Afşin'le Dazimon (bugünkü Tokat) ovasında, Türkçesiyle Kazova'da savaştı. Bu savaş Mu'tasım'ın 838 seferinin bir aşamasıdır; sefer Amorion'un alınmasıyla sonuçlandı (838-08-12 başka kronolojide var).",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» — okundu: «Dazimon (Kazova) Savaşı 22 Temmuz» (838) ; [Bury-1912] Mu'tasım seferi bölümü, Dazimon anlatısı ve dipnot: «Tabari's date for the battle, July 22, can hardly be right» — okundu",
  ic_not:"ÇELİŞKİ (gün): TDV 22 Temmuz; Bury 1912, Taberî'nin 22 Temmuz günü ('Perşembe, Şa'bân 25') ile hafta günü uyuşmadığını (22 Temmuz Pazartesi'ye düşer) ve Amorion kuşatmasının (1 Ağustos) başlamasından önce daha uzun zaman geçmiş olması gerektiğini yazarak güne itiraz eder. Bağımsız ikinci akademik gün kaynağı bulunamadı; kural gereği TDV günü kaldı, itiraz beyan edildi." },

{ t:"0842-01-20", gun:"20 Ocak 842 (Jülyen)", b:"Theophilos öldü; küçük yaştaki III. Mikhail tahta çıktı", tur:"hukumdar",
  onem:4, dunya:2, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler","konu-hanedan"],
  yer_id:"İstanbul",
  d:"Theophilos dizanteriden öldü; yerine oğlu III. Mikhail geçti. TDV'ye göre ikonoklazm Theophilos'un ölümüyle kesin olarak sona erdi.",
  kaynak:"[Bury-1912] Theophilos'un ölümü bölümü: «Theophilus died of dysentery on January 20, a.d. 842»; Ek (kronoloji): «Michael III. came to the throne January 21, 842, and died September 23, 867» — okundu ; TDV İslâm Ansiklopedisi, «Bizans» — okundu: III. Mikhail (842-867); ikonoklazmın kesin sonu Theophilos'un ölümüyle",
  ic_not:"ÇİFT TEYİT (yıl 842): Bury + TDV. Gün: Bury'nin iki ayrı yeri 20 Ocak (ölüm) ve 21 Ocak (cülûs) verir; ölüm günü olan 20 Ocak seçildi. Gün tek kaynaklı." },

{ t:"0843-03-11", gun:"11 Mart 843 (Jülyen; Büyük Perhizin ilk pazarı)", b:"İkonların iadesi Ayasofya'da törenle kutlandı: Ortodoksluk Bayramı", tur:"din",
  onem:5, dunya:2, kapsam:"ic", etiket:["din","konu-siyasi","konu-kultur"],
  yer_id:"İstanbul",
  d:"İkonlara saygının yeniden kabul edilişi, Büyük Perhizin ilk pazarında Ayasofya'da ağır bir ayinle kutlandı. İkonoklazm böylece resmen sona erdi.",
  kaynak:"[Bury-1912] ikonoların iadesi bölümü: «orthodoxy was celebrated by a solemn festival service in St. Sophia, on the first Sunday in Lent (March 11, a.d. 843)» — okundu",
  ic_not:"Gün tek kaynaklı (Bury 1912). TDV «Bizans» ve «İkonoklazm» 843'ü yazmaz (okundu). İkinci akademik kaynak okunmadı." },

{ t:"0867-09-23", gun:"23 Eylül 867 (Jülyen)", b:"III. Mikhail öldürüldü; I. Basileios imparator oldu", tur:"son",
  onem:5, dunya:2, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler","konu-hanedan"],
  yer_id:"İstanbul",
  d:"III. Mikhail 23 Eylül 867'de öldü ve Amorion hanedanı sona erdi; yerine Basileios geçti. Mikhail'in saltanatı yirmi beş yıl sekiz ay sürmüştü.",
  kaynak:"[Bury-1912] Ek (kronoloji): «Michael III. came to the throne January 21, 842, and died September 23, 867, so that his whole reign lasted twenty-five years, eight months» — okundu ; TDV İslâm Ansiklopedisi, «Bizans» — okundu: III. Mikhail (842-867) öldürüldü, Basileios tahta çıktı «(867)»",
  ic_not:"ÇİFT TEYİT (yıl 867): Bury + TDV. Gün tek kaynaklı (Bury 1912). Bury ayrıca Basileios'un 866'da ortak imparator yapıldığını ve Mikhail'in öldürüldüğünü anlatır; ortaklık maddeye alınmadı." },

];
