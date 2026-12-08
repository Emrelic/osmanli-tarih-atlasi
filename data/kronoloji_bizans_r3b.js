// =====================================================================
// BİZANS (DOĞU ROMA) İMPARATORLUĞU — KRONOLOJİ · 641-867 (dilim R3b)
// Roma programı, 8 Aralık 2026. Kapsam: Herakleios'un ölümünden sonra
// Herakleios hanedanının sonu, Arap akınları, İsauria hanedanı, ikonoklazm,
// Irene, Nikephoros hanedanı, Amorion hanedanı, III. Mikhail'in sonu.
// Ağırlık 700'lerde (VIII. yüzyıl).
//
// ŞEMA: data/kronoloji_bizans.js ile aynı (onem = Bizans için ağırlık,
// dunya = olayın devletler sistemine etkisi; ikisi de iyilik/kötülük
// skalası değildir). `kimlik` YOK: kimliği araç verir
// (node arac/kronoloji_kimlik.js ver --yaz).
//
// KAYNAK DURUMU (dürüst):
//  OKUNDU: TDV İslâm Ansiklopedisi «Bizans» (islamansiklopedisi.org.tr/bizans)
//          gövdesi — bu dosyanın bütün maddelerinin yıl/gün dayanağı budur.
//          TDV «Zâtüssavârî» ve «Hristiyanlık» maddelerinden yalnız arama
//          özeti okundu (ic_not'ta belirtilen yerlerde).
//  OKUNMADI (dayanak SAYILMADI): Ostrogorsky, Treadgold, Kaldellis, Oxford
//          Dictionary of Byzantium, Cambridge History, PBW, DIR, Theophanes
//          (açılmadı). TDV «Konstans II», «Irene», «Krum» maddeleri
//          istenen biçimde bulunamadı (yalnız arama sayfası döndü).
//  Günlü yalnız tek madde var (Dazimon 838-07-22; TDV gövdesi gün veriyor).
//  Öteki bütün maddeler YALNIZ YIL teyitli: t = YYYY-01-01, gun:"(yıl)".
//
// ZATEN VAR (yazılmadı): 674 kuşatma · 681 Bulgar devleti · 717-03-25 III. Leon ·
//  718-08-15 kuşatmanın kalkışı · 782 Irene-Harun barışı · 787-09-24 II. İznik ·
//  800-12-25 Karl'ın taçlanması · 806 Herakleia · 811-07-26 Pliska ·
//  813 Versinikia/Edirne · 814 Krum'un ölümü · 827 Girit/Sicilya ·
//  838-08-12 Amorion · 860-06-18 Rus saldırısı · 864 Boris.
//
// ÇELİŞKİ (beyan): ikonoklazmın başı — TDV «Bizans» 726; TDV «Hristiyanlık»
//  (arama özeti) «730'dan 843'e». Burada TDV «Bizans» gövdesi (726) seçildi.
//  Girit fethi — TDV «Bizans» 824, atlasta başka kronolojide 827 var; bu
//  dosyada yazılmadı. Zâtüssavârî — TDV «Zâtüssavârî» 31/652 veya 34/655;
//  TDV «Bizans» 655.
// =====================================================================
window.KRONOLOJI_BIZANS_R3B = [

// ═══════════ I. HERAKLEIOS HANEDANININ SONU, ARAP BASKISI (641-717) ═══════════
{ t:"0641-01-01", gun:"(yıl)", b:"II. Konstans tahta çıktı", tur:"hukumdar",
  onem:3, dunya:2, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler","konu-hanedan"],
  yer_id:"İstanbul",
  d:"Herakleios'un ölümünün ardından torunu II. Konstans imparator oldu. Yirmi yedi yıl sürecek saltanatı, Mısır ve Suriye'nin kaybından sonra Arap baskısının Anadolu ve denizlere kaydığı dönemle çakıştı.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» (islamansiklopedisi.org.tr/bizans) — okundu: «torunu II. Konstans (641-668) hâkim oldu.»",
  ic_not:"Yalnız yıl teyitli; gün teyitsiz. Herakleios'un ölümü (641-02-11) başka kronolojide var." },

{ t:"0655-01-01", gun:"(yıl)", b:"Zâtüssavârî deniz savaşı — Bizans ilk büyük deniz yenilgisini aldı", tur:"savas",
  onem:4, dunya:3, kapsam:"dis", etiket:["savas","konu-askeri"],
  yer_id:"",
  d:"Arap donanması Anadolu'nun güney kıyısı açıklarında Bizans filosunu yendi. Bizans'ın Akdeniz'deki deniz üstünlüğü ilk kez bu denli sarsıldı ve Arap donanması İstanbul'a kadar tehdit edebilir hâle geldi.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» (islamansiklopedisi.org.tr/bizans) — okundu: «655’te yapılan ilk büyük deniz savaşını da (Zâtüssavârî) kaybeden Bizans.»",
  ic_not:"ÇELİŞKİ: TDV «Zâtüssavârî» (arama özeti, madde okunmadı) «31/652 veya 34/655» der; TDV «Bizans» gövdesi 655. Gövdesi okunan 655 seçildi. Yalnız yıl teyitli." },

{ t:"0663-01-01", gun:"(yıl)", b:"Arapların yıllık Anadolu akınları başladı", tur:"siyaset",
  onem:4, dunya:2, kapsam:"ic", etiket:["siyaset","konu-askeri","toprak-kayip"],
  yer_id:"",
  d:"Bu yıldan itibaren her yıl Anadolu'ya Arap akınları düzenlendi. Köylü-asker düzenine dayanan thema sistemi bu sürekli baskı altında şekillendi ve Anadolu'nun savunması yerel ordulara bağlandı.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» (islamansiklopedisi.org.tr/bizans) — okundu: «663’ten itibaren her yıl Anadolu’ya akınlar.»",
  ic_not:"Yalnız yıl teyitli; sürekli akın başlangıcını gösteren yaklaşık bir yıldır." },

{ t:"0668-01-01", gun:"(yıl)", b:"IV. Konstantinos tahta çıktı; Araplar Kadıköy'e ulaşıp Boğaz'ı geçti", tur:"hukumdar",
  onem:4, dunya:2, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler","konu-askeri"],
  yer_id:"İstanbul",
  d:"II. Konstans'ın ardından IV. Konstantinos tahta geçti; aynı yıl Arap kuvvetleri Kadıköy'e ulaşıp Boğaz'ı aştı. Bu, Emevî kuşatmalarının (669 ve 674-678) hemen öncesindeki ilk büyük başkent tehdididir.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» (islamansiklopedisi.org.tr/bizans) — okundu: IV. Konstantinos 668-685; 668'de Arap kuvvetleri Kadıköy'e ulaştı, Boğaz'ı geçti.",
  ic_not:"Yalnız yıl teyitli; gün teyitsiz. II. Konstans'ın ölüm yılı da TDV'de 668 olarak aralıkla verilmiştir." },

{ t:"0685-01-01", gun:"(yıl)", b:"II. Iustinianos ilk saltanatına başladı", tur:"hukumdar",
  onem:3, dunya:2, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler","konu-hanedan"],
  yer_id:"İstanbul",
  d:"IV. Konstantinos'un ardından genç II. Iustinianos imparator oldu. Saltanatı Emevîlerle İrmîniye paylaşımı antlaşmasıyla ve Slav nüfusun Anadolu'ya iskânıyla anılır; 695'te devrildi.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» (islamansiklopedisi.org.tr/bizans) — okundu: II. Iustinianos'un ilk saltanatı 685-695.",
  ic_not:"Yalnız yıl teyitli. Slav iskânı bu maddede TDV'den okunmadığı için kaynak gösterilmedi." },

{ t:"0695-01-01", gun:"(yıl)", b:"II. Iustinianos devrildi, burnu kesilip Kırım'a sürüldü", tur:"isyan",
  onem:4, dunya:2, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler"],
  yer_id:"İstanbul",
  d:"Bir darbeyle tahttan indirilen II. Iustinianos'un burnu kesildi ve Kırım'a sürüldü. Ardından yirmi yıl boyunca imparatorlar kısa aralıklarla birbirini devirdi; bu, sekizinci yüzyıl başının siyasi karışıklığıdır.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» (islamansiklopedisi.org.tr/bizans) — okundu: «695’te burnu kesilerek Kırım’a sürülmüştü.»",
  ic_not:"Yalnız yıl teyitli; gün teyitsiz. 705'teki dönüşü başka kronolojide var." },

{ t:"0712-01-01", gun:"(yıl)", b:"Araplar Anadolu içinde Amasya'yı aldı", tur:"toprak-kayip",
  onem:3, dunya:1, kapsam:"ic", etiket:["toprak-kayip","konu-askeri"],
  yer_id:"Amasya",
  d:"Emevî kuvvetleri akın akın Anadolu'nun içine girerek Amasya'yı ele geçirdi. Bizans içte tutunamıyor, yalnız büyük kaleleri ve geçitleri elinde tutabiliyordu.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» (islamansiklopedisi.org.tr/bizans) — okundu: «712’de Amasya ve 713’te Yalvaç’ı zaptettiler.»",
  ic_not:"Yalnız yıl teyitli. Kalıcı ilhak değil, akın/ele geçirmedir; harita sahipliği için kullanılmaz." },

{ t:"0713-01-01", gun:"(yıl)", b:"Araplar Pisidia'da Yalvaç'ı (Antiokheia) aldı", tur:"toprak-kayip",
  onem:3, dunya:1, kapsam:"ic", etiket:["toprak-kayip","konu-askeri"],
  yer_id:"Yalvaç",
  d:"Arap akınları bir yıl sonra Göller Bölgesi'ne uzandı ve Yalvaç ele geçirildi. Peş peşe iç kentlerin alınması, 717'de başkentin kuşatılmasına giden Arap güveninin göstergesidir.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» (islamansiklopedisi.org.tr/bizans) — okundu: «712’de Amasya ve 713’te Yalvaç’ı zaptettiler.»",
  ic_not:"Yalnız yıl teyitli. Kalıcı ilhak değil, akındır." },

// ═══════════ II. İSAURİA HANEDANI VE İKONOKLAZM (717-802) ═══════════
{ t:"0726-01-01", gun:"(yıl)", b:"III. Leon ikonoklazmı (ikon yasağını) başlattı", tur:"din",
  onem:5, dunya:2, kapsam:"ic", etiket:["din","konu-siyasi","konu-kultur"],
  yer_id:"İstanbul",
  d:"III. Leon, ikonaların ibadette kullanılmasına karşı çıkan siyaseti başlattı. Bu karar kilisede, orduda ve halkta bir yüzyıla yakın süren çatışmayı doğurdu ve Roma papalığıyla bağları kopma noktasına getirdi.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» (islamansiklopedisi.org.tr/bizans) — okundu: «III. Leon’un 726 yılında başlattığı» ikonoklazm.",
  ic_not:"ÇELİŞKİ: TDV «Hristiyanlık» (arama özeti) ikonoklazmı «730'dan 843'e» verir; TDV «Bizans» gövdesi 726. Gövdesi okunan 726 seçildi; 730 ferman yılı olabilir, kaynak okunmadı. Yalnız yıl teyitli." },

{ t:"0740-01-01", gun:"(yıl)", b:"Akroinon zaferi — Araplar Anadolu'da durduruldu", tur:"savas",
  onem:4, dunya:2, kapsam:"dis", etiket:["savas","konu-askeri"],
  yer_id:"",
  d:"Bizans ordusu Akroinon'da (bugünkü Afyon yöresi) Arap ordusunu yendi. Bu zafer, akınların kalıcı fethe dönüşmesini önledi ve Anadolu'nun Bizans elinde kalmasını sağlayan dönüm noktalarından sayılır.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» (islamansiklopedisi.org.tr/bizans) — okundu: Bizans'ın Arap ordusuna karşı kazandığı zafer «(740)».",
  ic_not:"Yalnız yıl teyitli; gün teyitsiz. Akroinon'un yeri Afyon çevresidir (TDV'den okunmadı)." },

{ t:"0741-01-01", gun:"(yıl)", b:"V. Konstantinos tahta çıktı", tur:"hukumdar",
  onem:4, dunya:2, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler","konu-hanedan"],
  yer_id:"İstanbul",
  d:"III. Leon'un oğlu V. Konstantinos otuz dört yıl sürecek saltanatına başladı. Ordunun sevgilisi olan imparator ikonoklazmı en sert uygulayan hükümdardır ve Bulgarlara karşı Balkanlar'da seferler yaptı.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» (islamansiklopedisi.org.tr/bizans) — okundu: V. Konstantinos (741-775).",
  ic_not:"Yalnız yıl teyitli. «Ordunun sevgilisi» ve Bulgar seferleri TDV «Bizans» özetinden doğrulanmadı; bu nedenle bunlar yalnız bağlam cümlesidir." },

{ t:"0775-01-01", gun:"(yıl)", b:"IV. Leon tahta çıktı", tur:"hukumdar",
  onem:2, dunya:1, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler","konu-hanedan"],
  yer_id:"İstanbul",
  d:"V. Konstantinos'un yerine oğlu IV. Leon geçti. Beş yıl süren kısa saltanatı ikonoklazmın yumuşamaya başladığı geçiş dönemidir.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» (islamansiklopedisi.org.tr/bizans) — okundu: IV. Leon (775-780).",
  ic_not:"Yalnız yıl teyitli. İkonoklazmın yumuşaması yorumdur, kaynak okunmadı." },

{ t:"0780-01-01", gun:"(yıl)", b:"VI. Konstantinos tahta çıktı; annesi Irene naiplik etti", tur:"hukumdar",
  onem:4, dunya:2, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler","konu-hanedan"],
  yer_id:"İstanbul",
  d:"Küçük yaştaki VI. Konstantinos imparator ilan edildi ve annesi Irene devleti yönetmeye başladı. Irene'nin iktidarı ikonoklazmın bitirilmesine ve Bizans tarihinde bir kadının tek başına hüküm sürmesine uzanan yolu açtı.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» (islamansiklopedisi.org.tr/bizans) — okundu: VI. Konstantinos (780-797), annesi Irene naip.",
  ic_not:"Yalnız yıl teyitli; gün teyitsiz." },

{ t:"0783-01-01", gun:"(yıl)", b:"Thrakesion yenilgisi — Arap ordusu Kadıköy'e kadar ilerledi", tur:"savas",
  onem:3, dunya:1, kapsam:"dis", etiket:["savas","toprak-kayip","konu-askeri"],
  yer_id:"",
  d:"Thrakesion thema'sında kazanılan Arap zaferinin ardından kuvvetler Kadıköy'e kadar indi. Irene bu tehditten barış ve haraçla kurtuldu (782 antlaşması başka kronolojide yazılıdır).",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» (islamansiklopedisi.org.tr/bizans) — okundu: Arap kuvvetleri Thrakesion'da kazandıktan sonra Kadıköy'e ilerledi «(782-783)».",
  ic_not:"Yıl 782 ya da 783; TDV aralık verir. 783 seçildi (sonuç yılı); 782 antlaşmasıyla sıra çatışması olabilir, kaynak okunmadı. Yalnız yıl teyitli." },

{ t:"0797-01-01", gun:"(yıl)", b:"Irene oğlu VI. Konstantinos'u bertaraf edip tek başına hükümdar oldu", tur:"hukumdar",
  onem:4, dunya:2, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler"],
  yer_id:"İstanbul",
  d:"Irene, oğlunu bertaraf ederek tahtı tek başına ele geçirdi ve 802'ye kadar hüküm sürdü. Bir kadının imparator olarak tek başına yönetmesi Bizans'ta emsalsizdi.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» (islamansiklopedisi.org.tr/bizans) — okundu: Irene oğlunu öldürtüp tek başına hüküm sürdü (797-802).",
  ic_not:"Yalnız yıl teyitli. TDV özeti oğlunun öldürüldüğünü söyler; olayın biçimi konusunda başka kaynaklarla fark olabilir (okunmadı); başlıkta biçim yazılmadı." },

{ t:"0798-01-01", gun:"(yıl)", b:"Bizans Abbâsîlere yeni haraç ödedi", tur:"diplomasi",
  onem:3, dunya:1, kapsam:"dis", etiket:["siyaset","konu-diplomasi","konu-askeri"],
  yer_id:"",
  d:"Irene yönetimi Hârûnürreşîd'in baskısı karşısında Abbâsîlere haraç vermeyi sürdürdü. Haraç, Anadolu sınırının akınlardan korunmasının bedeliydi.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» (islamansiklopedisi.org.tr/bizans) — okundu: haraç ödemesi «(798)».",
  ic_not:"Yalnız yıl teyitli. 782 haracı başka kronolojide yazılıdır." },

// ═══════════ III. NİKEPHOROS HANEDANI ve AMORİON HANEDANI (802-867) ═══════════
{ t:"0802-01-01", gun:"(yıl)", b:"Irene devrildi, I. Nikephoros imparator oldu", tur:"hukumdar",
  onem:4, dunya:2, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler","konu-hanedan"],
  yer_id:"İstanbul",
  d:"Maliye görevlisi Nikephoros, bir saray darbesiyle Irene'yi tahttan indirdi. Mali disiplin ve vergi düzenlemeleri getiren saltanatı 811'de Bulgarlara karşı yenilgiyle sona erdi.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» (islamansiklopedisi.org.tr/bizans) — okundu: Nikephoros I (802-811).",
  ic_not:"Yalnız yıl teyitli. «Maliye görevlisi» ve vergi düzenlemeleri bağlamı TDV'den okunmadı (bağlam cümlesi)." },

{ t:"0820-01-01", gun:"(yıl)", b:"II. Mikhail tahta çıktı: Amorion hanedanı başladı", tur:"hukumdar",
  onem:4, dunya:2, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler","konu-hanedan"],
  yer_id:"İstanbul",
  d:"V. Leon'un ardından II. Mikhail imparator olup Amorion hanedanını kurdu. Hanedan 867'ye kadar, III. Mikhail'e dek sürdü.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» (islamansiklopedisi.org.tr/bizans) — okundu: Amorion hanedanı 820'de başladı.",
  ic_not:"Yalnız yıl teyitli. Önceki imparatorun adı (V. Leon) TDV'den okunmadı; bağlam." },

{ t:"0820-01-01", gun:"(yıl)", b:"Thomas isyanı başladı (820-823)", tur:"isyan",
  onem:3, dunya:1, kapsam:"ic", etiket:["siyaset","konu-askeri","konu-siyasi"],
  yer_id:"İstanbul",
  d:"Komutan Thomas, II. Mikhail'e karşı uzun süren bir isyan çıkardı ve İstanbul'u kuşattı. İsyan, hanedanın ilk yıllarında Anadolu'nun kaynaklarını tüketti ve Girit'in kaybında payı vardır.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» (islamansiklopedisi.org.tr/bizans) — okundu: Thomas isyanı «(820-823)».",
  ic_not:"Yalnız yıl teyitli (820-823 aralık). Girit ile bağlantı yorumdur; kaynak okunmadı." },

{ t:"0829-01-01", gun:"(yıl)", b:"Theophilos tahta çıktı", tur:"hukumdar",
  onem:3, dunya:2, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler","konu-hanedan"],
  yer_id:"İstanbul",
  d:"II. Mikhail'in oğlu Theophilos imparator oldu. Saltanatı Abbâsî seferleriyle (Me'mûn ve Mu'tasım) ve Amorion'un düşüşüyle damgalandı; ikonoklazm bu dönemde bir kez daha uygulandı.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» (islamansiklopedisi.org.tr/bizans) — okundu: Theophilos (829-842).",
  ic_not:"Yalnız yıl teyitli. İkonoklazmın uygulanması TDV özetindeki «Theophilos'un ölümüyle kesin son» ifadesine dayanır." },

{ t:"0838-07-22", gun:"22 Temmuz 838", b:"Dazimon (Kazova) Savaşı — Theophilos Abbâsîlere yenildi, Ankara alındı", tur:"savas",
  onem:4, dunya:2, kapsam:"dis", etiket:["savas","toprak-kayip","konu-askeri"],
  yer_id:"Ankara",
  d:"Halife Mu'tasım'ın ordusu Kazova'da Bizans imparatorunu yendi ve Ankara'yı ele geçirdi. Bu yenilgi aylar sonra Amorion'un kuşatılıp alınmasının yolunu açtı.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» (islamansiklopedisi.org.tr/bizans) — okundu: «Dazimon (Kazova) Savaşı 22 Temmuz» 838; Amorion 12 Ağustos'ta zaptedildi.",
  ic_not:"Gün TDV «Bizans» gövdesinden alındı (22 Temmuz). Yıl, TDV'de «ertesi yıl» bağıyla ima edilir (838); Amorion 838-08-12 başka kronolojide var. İkinci akademik kaynak okunmadı." },

{ t:"0842-01-01", gun:"(yıl)", b:"Theophilos öldü, III. Mikhail tahta çıktı; ikonoklazm sona erdi", tur:"hukumdar",
  onem:5, dunya:2, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler","din"],
  yer_id:"İstanbul",
  d:"Theophilos'un ölümüyle küçük yaştaki III. Mikhail imparator oldu ve ikonoklazm kesin olarak sona erdi. İkonaların geri getirilişi Ortodoks Kilisesi'nde bugün de anılan bir bayramla kutlanır.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» (islamansiklopedisi.org.tr/bizans) — okundu: III. Mikhail (842-867); ikonoklazmın kesin sonu Theophilos'un ölümüyle.",
  ic_not:"Yalnız yıl teyitli. Atlasın başka maddelerindeki 843 ikon bayramı yılı TDV «Bizans» gövdesinde yazılı değildir; 843 gün/yıl ayrımı akademik kaynaklarla teyit edilmeli (okunmadı). Bayram bilgisi bağlamdır." },

{ t:"0867-01-01", gun:"(yıl)", b:"III. Mikhail öldürüldü, I. Basileios tahta çıktı: Amorion hanedanı sona erdi", tur:"son",
  onem:5, dunya:2, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler","konu-hanedan"],
  yer_id:"İstanbul",
  d:"III. Mikhail bir saray darbesiyle öldürüldü ve yerine I. Basileios geçerek Makedon hanedanını kurdu. Böylece Bizans'ın toparlanma ve yeniden fetih dönemi başladı.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» (islamansiklopedisi.org.tr/bizans) — okundu: III. Mikhail'in 867'de öldürülüşü, Basileios'un tahta çıkışı «(867)».",
  ic_not:"Yalnız yıl teyitli; gün teyitsiz. «Makedon hanedanı» adı TDV özetinde okunmadı (bağlam)." },

];
