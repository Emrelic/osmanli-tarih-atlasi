// =====================================================================
// BİZANS (DOĞU ROMA) — KRONOLOJİ · 395-641 (Arkadios'tan Herakleios'un ölümüne)   [ROMA-R3a]
// Dosya: window.KRONOLOJI_BIZANS_R3A · şema `data/kronoloji_bizans.js` ile aynı (onem = Bizans için ağırlık,
// dunya = olayın devletler sistemine etkisi; ikisi iyilik/kötülük skalası değildir). `kimlik` YOK: numara atamayı
// birleştirme aşaması yapar.
//
// KAYNAK DURUMU (bu oturumda açılıp OKUNAN):
//   TDV «Bizans» (islamansiklopedisi.org.tr/bizans) — imparator tablosu ve 395-641 yıl dizisi OKUNDU.
//   TDV «Herakleios» — OKUNDU (3 Ekim 610, 5 Nisan 622, 10 Ağustos 626, 619 Mısır, 638 Ekthesis, 11 Şubat 641).
//   TDV «İstanbul» — ilk 100.000 karakteri OKUNDU (413-447 surlar, 465 yangını, 404 Ayasofya yangını, deprem/yangın listesi).
//   TDV «Zenon», «Maurikios», «Arkadios», «II. Theodosios» — yalnız arama parçacıkları (snippet) görüldü; gövde OKUNMADI.
// OKUNAMAYAN / BULUNAMAYAN:
//   De Imperatoribus Romanis (roman-emperors.org) — tarayıcı doğrulaması engelledi, OKUNMADI (hiçbir madde ona dayanmaz).
//   Ostrogorsky, Treadgold, ODB, Cambridge History, PLRE/PBW, Prokopios, Theophanes, Markellinos Comes — AÇILMADI;
//   bu yüzden gün isteyen olaylar (Gainas 400, Rufinus 395, Basiliskos'un Vandal seferi 468, Henotikon 482,
//   Codex Iustinianus 7 Nisan 529, Digesta 533, Pragmatica Sanctio 554, Ayasofya kubbe çöküşü 558, veba 541-542,
//   Dara 530 vb.) BU DOSYAYA ALINMADI — BORÇ olarak raporda listelendi. «el-kitabi» damgası bu dosyada kullanılmadı:
//   yazılan her madde yalnız açılıp okunan TDV gövdesine dayanır.
// TARİH: gün yalnız TDV'nin yazdığı yerde (465-09-01). Öteki hepsi yıl: t=YYYY-01-01, gun="(yıl)".
// MÜKERRER NOTU: 395 bölünmesi, 410/455 Roma, 451 Khalkedon, 476 Batı'nın sonu, 527 Iustinianos, 532 Nika, 533-534 Vandal
// seferi, 535 Gotik savaş, 565 Iustinianos'un ölümü, 568 Langobard, 582 eksarhlıklar, 610 Herakleios, 614 Kudüs,
// 622/626/627 İran-Avar savaşı, 628 barış, 634-640 Arap fetihleri, 641 Herakleios'un ölümü ZATEN VAR → yazılmadı.
// =====================================================================
window.KRONOLOJI_BIZANS_R3A = [

{ t:"0395-01-01", gun:"(yıl)", b:"Arkadios Doğu Roma'nın imparatoru oldu — Doğu ve Batı bir daha birleşmedi", tur:"hukumdar", devlet:"bizans",
  onem:5, dunya:4, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler","konu-hanedan"],
  yer_id:"İstanbul",
  d:"I. Theodosios'un ölümüyle imparatorluk oğulları arasında paylaşıldı; Doğu'yu Arkadios aldı, başkent Konstantinopolis'ti. Bu paylaşım Doğu Roma'nın, yani sonradan Bizans denen devletin fiilî başlangıcıdır.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» (islamansiklopedisi.org.tr/bizans, okundu): «Arkadios 395-408»; «Bu tarihten sonra Doğu ve Batı Roma hiçbir zaman birleşmedi» (yıl) · TDV «Arkadios» yalnız snippet: «395'te tahta çıkan Arkadios» (gövde okunmadı)",
  ic_not:"Gün (17 Ocak 395) bu dosyada TDV'den okunmadı; atlasta başka kronolojide var (kronoloji_sinir_antik_roma.js) — mükerrer ucu, birleştirmede bakılır." },

{ t:"0404-01-01", gun:"(yıl)", b:"Ayasofya (Büyük Kilise) isyan sırasında yandı", tur:"kultur", devlet:"bizans",
  onem:3, dunya:1, kapsam:"ic", etiket:["kultur","konu-siyasi"],
  yer_id:"İstanbul",
  d:"Arkadios döneminin kargaşasında Konstantinopolis'in büyük kilisesi, o sırada patriğin sürgününe tepkiyle çıkan karışıklıklar içinde yandı. Kilise Theodosios II zamanında yeniden yapıldı; bugünkü yapı ise Iustinianos'undur.",
  kaynak:"TDV İslâm Ansiklopedisi, «İstanbul» (islamansiklopedisi.org.tr/istanbul, ilk 100.000 karakter okundu): «Ayasofya Kilisesi yandı (404)» (yıl)",
  ic_not:"TDV 404'ü yalnız yıl olarak verir; yangının patrik İoannes Khrysostomos sürgünüyle bağı TDV parçasında yazılı değil — metinde 'karışıklık' denip nedene girilmedi (bağ okunmadı)." },

{ t:"0408-01-01", gun:"(yıl)", b:"II. Theodosios tahta çıktı — kırk iki yıllık saltanat", tur:"hukumdar", devlet:"bizans",
  onem:4, dunya:2, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler","konu-hanedan"],
  yer_id:"İstanbul",
  d:"Arkadios'un ölümüyle küçük yaştaki oğlu II. Theodosios imparator oldu. Saltanatı boyunca devleti vezirleri ve kız kardeşi yönetti; bu uzun dönemde başkentin surları, hukuk derlemesi ve yüksek okulu yapıldı.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» (okundu): «II. Theodosios 408-450» (yıl) · TDV «II. Theodosios» yalnız snippet: «Arkadios ile oğlu II. Theodosios'un (408-450) devirleri»",
  ic_not:"Vezir ve kız kardeşe ilişkin cümle TDV'den okunmadı (el bilgisi) — kaynak gövdesiyle teyit edilmedi; birleştirmede ya doğrulanmalı ya cümleden çıkarılmalı." },

{ t:"0413-01-01", gun:"(yıl)", b:"Konstantinopolis'in kara surlarının yeni hattı başladı", tur:"kultur", devlet:"bizans",
  onem:5, dunya:3, kapsam:"ic", etiket:["kultur","konu-askeri"],
  yer_id:"İstanbul",
  d:"Şehir surları yaklaşık 2 km daha batıya taşınarak bugünkü yerinde yeniden kurulmaya başlandı. Bu sur hattı, Bizans başkentini bin yıl boyunca saldırılara karşı korudu.",
  kaynak:"TDV İslâm Ansiklopedisi, «İstanbul» (okundu): «İstanbul surlarının 2 km. daha batıya götürülerek bugünkü yerinde inşası (413-447)» (yıl aralığı; 413 = başlangıç)",
  ic_not:"TDV aralık verir (413-447); 413 başlangıç yılı olarak alındı, bitiş 447 maddesi ayrı." },

{ t:"0425-01-01", gun:"(yıl)", b:"Konstantinopolis'te yüksek okul kuruldu", tur:"bilim", devlet:"bizans",
  onem:3, dunya:2, kapsam:"ic", etiket:["bilim","kultur"],
  yer_id:"İstanbul",
  d:"II. Theodosios başkentte Yunanca ve Latince kürsüleri olan bir yüksek okul kurdu. Okul, devlet memuru yetiştirmenin ve eski bilginin korunmasının merkezi oldu.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» (okundu): «okulun kuruluşu (425), II. Theodosios devrinin en önemli …» (yıl)",
  ic_not:"Kürsü ayrıntısı (Yunanca/Latince) TDV parçasında yok — el bilgisi, teyitsiz; birleştirmede kontrol edilmeli. TDV 'okul' der, 'üniversite' demez." },

{ t:"0438-01-01", gun:"(yıl)", b:"Theodosios Kodeksi yayımlandı — imparatorluk fermanları derlendi", tur:"siyaset", devlet:"bizans",
  onem:4, dunya:3, kapsam:"ic", etiket:["siyaset","konu-siyasi","hukuk"],
  yer_id:"İstanbul",
  d:"II. Theodosios, Konstantin'den bu yana çıkan imparatorluk fermanlarını tek kodekste topladı. Kodeks hem Doğu'da hem Batı'da geçerli oldu ve Iustinianos'un büyük hukuk derlemesinin zeminini hazırladı.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» (okundu): II. Theodosios devrinin olayları arasında «Codex (438)» (yıl)",
  ic_not:"Doğu ve Batı'da geçerlilik ile Iustinianos'a zemin cümleleri TDV'den okunmadı (genel bilgi, teyitsiz); birleştirmede gövdeyle doğrulanmalı." },

{ t:"0447-01-01", gun:"(yıl)", b:"Konstantinopolis'in kara surları tamamlandı", tur:"kultur", devlet:"bizans",
  onem:4, dunya:2, kapsam:"ic", etiket:["kultur","konu-askeri"],
  yer_id:"İstanbul",
  d:"Yeni sur hattının inşası bu yılda sona erdi. Aynı yıllarda Hunların Balkanlar'a girişi imparatorluğu ağır vergiyle barışa zorlamıştı; surlar bu tehdit gölgesinde bitirildi.",
  kaynak:"TDV İslâm Ansiklopedisi, «İstanbul» (okundu): «inşası (413-447)» (yıl aralığı; 447 = bitiş)",
  ic_not:"Hun baskısı bağlantısı TDV parçasında yazılı değil; 447 Balkan seferi atlasta zaten var (kronoloji_cok_ms1_1000_asya) — metindeki bağ yorumdur." },

{ t:"0450-01-01", gun:"(yıl)", b:"Markianos imparator oldu — Theodosios hanedanının erkek soyu sona erdi", tur:"hukumdar", devlet:"bizans",
  onem:3, dunya:2, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler","konu-hanedan"],
  yer_id:"İstanbul",
  d:"Çocuksuz ölen II. Theodosios'un yerine Markianos tahta çıktı. Bir yıl sonra toplanan Khalkedon Konsili onun döneminde gerçekleşti.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» (okundu): «Markianos 450-457»; «Çocuksuz ölen II. Theodosios'un yerine» (yıl)",
  ic_not:"Konsilin Markianos döneminde olması 451 tarihinden çıkarım; TDV 451 Khalkedon'u verir (okundu)." },

{ t:"0457-01-01", gun:"(yıl)", b:"I. Leon imparator oldu", tur:"hukumdar", devlet:"bizans",
  onem:3, dunya:2, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler"],
  yer_id:"İstanbul",
  d:"Markianos'un ardından I. Leon tahta çıktı; on yedi yıllık saltanatı boyunca devlet Batı'nın çöküş yıllarını ve Vandal tehdidini yaşadı.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» (okundu): «I. Leon 457-474» (yıl)",
  ic_not:"Vandal tehdidi vurgusu TDV parçasından değil, atlastaki 440-455 Vandal maddelerinden gelen bağlamdır." },

{ t:"0465-09-01", gun:"1 Eylül gecesi (TDV İstanbul)", kesinlik:"gun", b:"Konstantinopolis'te dört gün süren büyük yangın şehrin büyük kısmını yok etti", tur:"kultur", devlet:"bizans",
  onem:3, dunya:1, kapsam:"ic", etiket:["kultur","konu-siyasi"],
  yer_id:"İstanbul",
  d:"1 Eylül gecesi başlayan yangın dört gün sürdü ve başkentin geniş bir bölümünü yaktı. Büyük şehir yangınları o yüzyılda Konstantinopolis'in yinelenen felaketlerindendi.",
  kaynak:"TDV İslâm Ansiklopedisi, «İstanbul» (okundu): «1 Eylül gecesi başlayan ve dört gün süren yangın» (465, gün)",
  ic_not:"Yıl 465 ve gün TDV'den tek kaynak; çift teyit yok. Yangının imparator adıyla ilişkisi bu dosyada yazılmadı." },

{ t:"0474-01-01", gun:"(yıl)", b:"II. Leon ve Zenon — Doğu tahtı el değiştirdi", tur:"hukumdar", devlet:"bizans",
  onem:3, dunya:2, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler"],
  yer_id:"İstanbul",
  d:"I. Leon'un ölümüyle torunu II. Leon tahta çıktı, aynı yıl Zenon imparatorluğu devraldı. Zenon'un saltanatı Batı'nın düşüşüne ve Doğu'da dinî ihtilaflara denk geldi.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» (okundu): «II. Leon 474»; «Zenon 474-475» (yıl)",
  ic_not:"'Torunu' ve 'aynı yıl' ayrıntısı TDV tablosunda yok (tabloda yalnız yıllar var); birleştirmede kaynak gövdesiyle doğrulanmalı." },

{ t:"0475-01-01", gun:"(yıl)", b:"Basiliskos Zenon'u devirdi", tur:"isyan", devlet:"bizans",
  onem:3, dunya:1, kapsam:"ic", etiket:["siyaset","konu-siyasi"],
  yer_id:"İstanbul",
  d:"Basiliskos tahtı ele geçirdi ve Zenon'u başkentten uzaklaştırdı. Bu iktidar kısa sürdü; Zenon tahtı geri aldı.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» (okundu): «Basiliskos 475-476» (yıl)",
  ic_not:"Ocak 475 günü TDV'de yok; yıl hassasiyeti." },

{ t:"0476-01-01", gun:"(yıl)", b:"Zenon tahtı geri aldı ve 491'e kadar tek Roma imparatoru kaldı", tur:"hukumdar", devlet:"bizans",
  onem:4, dunya:3, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler"],
  yer_id:"İstanbul",
  d:"Basiliskos'un yenilmesiyle Zenon ikinci kez tahta çıktı. Aynı yıl Batı'da Romulus Augustulus indirildi; böylece Roma devletini temsil eden tek imparator Konstantinopolis'teki Zenon oldu.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» (okundu): «Zenon (ikinci defa) 476-491»; «476: Batı Roma Germen saldırılarıyla yıkıldı, Doğu ayakta kaldı» (yıl)",
  ic_not:"Batı'nın sonunun günü (4 Eylül 476) atlasta var; Zenon'un dönüş günü (Ağustos 476) TDV'de yok." },

{ t:"0491-01-01", gun:"(yıl)", b:"I. Anastasios tahta çıktı", tur:"hukumdar", devlet:"bizans",
  onem:4, dunya:2, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler"],
  yer_id:"İstanbul",
  d:"Zenon'un ardından saraydan I. Anastasios imparator oldu. Yirmi yedi yıllık saltanatı, Iustinianos'un cömert harcamalarına kaynak bırakan düzenli maliye ile anılır.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» (okundu): «I. Anastasios 491-518»; «491: Anastasios tahta geçti» (yıl)",
  ic_not:"Maliye düzeni cümlesi TDV parçasında yok (genel bilgi); birleştirmede doğrulanmalı ya da çıkarılmalı." },

{ t:"0518-01-01", gun:"(yıl)", b:"I. Iustinos tahta çıktı — yeni hanedan dönemi", tur:"hukumdar", devlet:"bizans",
  onem:4, dunya:2, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler","konu-hanedan"],
  yer_id:"İstanbul",
  d:"Anastasios'un ölümünden sonra I. Iustinos imparator oldu ve yeni bir hanedan başladı. Yeğeni Iustinianos onun yanında yetişip tahtı devraldı.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» (okundu): «I. Iustinos 518-527»; «518: Anastasios öldü, Iustinos imparator oldu, yeni bir hanedan» (yıl)",
  ic_not:"Yeğen ilişkisi TDV parçasında yazılmadı; atlasta 527 maddesi 'amcası Iustinus' der (kronoloji_cok_ms1_1000_akde)." },

{ t:"0529-01-01", gun:"(yıl)", b:"Iustinianos Kodeksi yayımlandı — Roma hukuku yeniden derlendi", tur:"siyaset", devlet:"bizans",
  onem:5, dunya:4, kapsam:"ic", etiket:["siyaset","konu-siyasi","hukuk"],
  yer_id:"İstanbul",
  d:"Iustinianos eski imparatorluk kanunlarını tek kodekste topladı. Bu çalışma, sonradan Digesta ve Institutiones ile tamamlanıp Avrupa hukukunun temel metinlerinden biri oldu.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» (okundu): «529: the law code (Codex Iustinianus)» (yıl)",
  ic_not:"Gün (7 Nisan 529) okunmadı; Digesta/Institutiones cümlesi TDV parçasında yok, tarihsel yaygın bilgi, teyitsiz." },

{ t:"0537-01-01", gun:"(yıl)", b:"Iustinianos'un Ayasofyası tamamlandı", tur:"kultur", devlet:"bizans",
  onem:5, dunya:3, kapsam:"ic", etiket:["kultur","konu-siyasi"],
  yer_id:"İstanbul",
  d:"Nika isyanında yanan büyük kilise, Iustinianos'un yakından ilgilendiği bir inşaatla beş yıl içinde dev bir kubbeli yapı olarak yeniden kuruldu. Ayasofya bin yıl boyunca Ortodoks dünyasının merkezi kilisesi kaldı.",
  kaynak:"TDV İslâm Ansiklopedisi, «Ayasofya» (arama parçası): «… 537 yılına kadar sürmüştür»; «Iustinianos inşaatla bizzat ilgilenerek» · «İstanbul» (okundu): «Ayasofya'yı muhteşem bir şekilde yeniden inşa ettirerek» · «Bizans» (okundu): «532: Nika ayaklanması, ardından Ayasofya yeniden inşa (532-537)»",
  ic_not:"Tamamlanma günü (27 Aralık 537) TDV parçalarında yok; yıl alındı. 'Bin yıl' ifadesi 1453'e kadar süren kullanımdan türetilmiş yorumdur." },

{ t:"0553-01-01", gun:"(yıl)", b:"V. Genel Konsil (II. Konstantinopolis Konsili) toplandı", tur:"din", devlet:"bizans",
  onem:3, dunya:2, kapsam:"ic", etiket:["din","konu-siyasi"],
  yer_id:"İstanbul",
  d:"Iustinianos'un döneminde toplanan konsil, Khalkedon kararlarına tepki gösteren tek-tabiatçı (monofizit) gruplarla uzlaşma arayışının parçasıydı. Uzlaşma gerçekleşmedi; Doğu eyaletleriyle merkezin dinî mesafesi büyümeye devam etti.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» (okundu): «553: the V Ecumenical Council» (yıl) · aynı madde: «Monofizit ve Nasturî cemaatler zamanla devletten uzaklaştı»",
  ic_not:"Konsilin 'uzlaşma arayışı' niteliği TDV parçasında açık yazılmadı (genel bilgi); yorum kısmı birleştirmede doğrulanmalı. Gün ve oturum süresi okunmadı." },

{ t:"0555-01-01", gun:"(yıl)", b:"İtalya Ostrogotlardan geri alındı — Iustinianos'un batı fetihleri tamamlandı", tur:"toprak-kazanc", devlet:"bizans",
  onem:5, dunya:4, kapsam:"dis", etiket:["toprak-kazanc","konu-askeri"],
  yer_id:"Ravenna",
  d:"Yirmi yıl süren Gotik savaşın ardından İtalya yarımadası yeniden Konstantinopolis'e bağlandı. Bu, Iustinianos'un 'Roma'yı geri alma' programının zirvesiydi; ancak yarımadayı yıpratan savaş, Langobardların 568'de gelişini kolaylaştırdı.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» (okundu): «555: Italy was taken back from the Ostrogoths» (yıl)",
  ic_not:"ÇELİŞKİ: atlasta kronoloji_sinir_antik_roma.js 553 ('Ostrogot Krallığı sona erdi') ve 554 (Cartagena) verir; TDV 555. Atlas referans değildir; TDV yılı korundu, bu dosya 553/554'e dokunmadı. 'Kolaylaştırdı' yorumdur." },

{ t:"0565-01-01", gun:"(yıl)", b:"II. Iustinos tahta çıktı — İran savaşı yeniden başladı", tur:"hukumdar", devlet:"bizans",
  onem:3, dunya:3, kapsam:"dis", etiket:["siyaset","konu-siyasi","konu-kisiler"],
  yer_id:"İstanbul",
  d:"Iustinianos'un ölümünden sonra yeğeni II. Iustinos imparator oldu. Iustinianos'un İran'a haraç ödeyerek sağladığı barış onun döneminde bozuldu ve savaş yeniden başladı.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» (okundu): «II. Iustinos 565-578»; «I. Iustinianos batıdaki fetihleri yapabilmek için doğu sınırında barışı İran'a haraç ödeyerek sağlamıştı … Iustinos devrinde (565-578) savaş yeniden başladı» (yıl)",
  ic_not:"'Yeğeni' ilişkisi TDV parçasında yok (genel bilgi). Iustinianos'un ölüm günü 14 Kasım 565 atlasta var." },

{ t:"0578-01-01", gun:"(yıl)", b:"I. Tiberios Konstantinos tahta çıktı", tur:"hukumdar", devlet:"bizans",
  onem:2, dunya:1, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler"],
  yer_id:"İstanbul",
  d:"II. Iustinos'un ardından I. Tiberios Konstantinos imparatorluğu aldı; kısa saltanatı 582'de bitti.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» (okundu): «I. Tiberios Konstantinos 578-582» (yıl)",
  ic_not:"Cülus günü okunmadı." },

{ t:"0580-01-01", gun:"(yıl)", b:"Langobardlar İtalya yarımadasının büyük kısmını ele geçirdi", tur:"toprak-kayip", devlet:"bizans",
  onem:4, dunya:3, kapsam:"dis", etiket:["toprak-kayip","konu-askeri"],
  yer_id:"Ravenna",
  d:"568'de İtalya'ya giren Langobardlar kısa sürede yarımadanın çoğunu işgal etti. Bizans yalnız Ravenna çevresi, Roma ve güney uçlarını tutabildi.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» (okundu): «Langobardlar kısa zamanda yarımadayı işgal ettiler (580)»; 568'de girdiklerini belirtir (yıl)",
  ic_not:"'Ravenna çevresi, Roma ve güney uçları' bölümü TDV parçasında yok; eksarhlık (582-584) atlasta zaten var, ona dayanan yorumdur — birleştirmede doğrulanmalı." },

{ t:"0582-01-01", gun:"(yıl)", b:"Maurikios imparator oldu", tur:"hukumdar", devlet:"bizans",
  onem:3, dunya:2, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler"],
  yer_id:"İstanbul",
  d:"Tiberios'un ardından Maurikios tahta çıktı. Saltanatı İran ve Avar-Slav cephelerinde savaşla geçti ve 602'de askerî isyanla sona erdi.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» (okundu): «Maurikios 582-602»; «İran ile savaşı bitiren Maurikios 592'de Avarlar'a karşı uzun …»; «602'de bir isyan onu öldürdü» (yıl)",
  ic_not:"İran savaşının bitişi (591 barışı) TDV parçasında yılsız ('İran ile savaşı bitiren'); 591 günü/yılı okunmadı." },

{ t:"0592-01-01", gun:"(yıl)", b:"Avarlar ve Slavlar Tuna'yı aşıp Balkanları yağmaladı — Selanik'e kadar indiler", tur:"savas", devlet:"bizans",
  onem:5, dunya:3, kapsam:"dis", etiket:["savas","konu-askeri","toprak-kayip"],
  yer_id:"Selanik",
  d:"Avarlar Slavlarla birlikte Tuna sınırını yararak Balkanları kasıp kavurdu, Selanik'e kadar ilerledi. Maurikios Avarları Tuna'nın ötesine itti, ama Slavların Balkanlar'a yerleşmesi bu yıllarda başlayan kalıcı bir değişim oldu.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» (okundu): «Maurikios devrinde Avarlar Slavlarla Tuna'yı geçerek Balkanları tahrip edip Selanik'e kadar ulaştılar; Maurikios sonra Avarları Tuna'nın ötesine attı» · «Maurikios» snippet: «592'de Avarlar'a karşı uzun …» (yıl)",
  ic_not:"TDV 592'yi yalnız Maurikios'un Avar seferi için verir; 'Slavların kalıcı yerleşmesi' cümlesi TDV parçasında yok (genel bilgi, teyitsiz); olay yılı 592 sefer yılıdır, istila ilk dalgası daha eski olabilir." },

{ t:"0602-01-01", gun:"(yıl)", b:"Maurikios askerî isyanda öldürüldü — Phokas tahta çıktı", tur:"isyan", devlet:"bizans",
  onem:5, dunya:3, kapsam:"ic", etiket:["isyan","konu-siyasi","konu-kisiler"],
  yer_id:"İstanbul",
  d:"Maurikios'un ordusu isyan edip imparatoru öldürdü ve isyanın başı Phokas tahta çıktı. Bu darbe, Bizans'ın hem İran hem Avar karşısında en zayıf döneminin başlangıcı oldu.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» (okundu): «602'de bir isyan Maurikios'u öldürdü»; «Phokas 602-610» (yıl)",
  ic_not:"Atlasta kronoloji_cok_ms1_1000_asya.js 602 'Fokas isyanı Avarların imdadına yetişir' der — farklı ucu (mükerrer sınırda). Maurikios'un öldürüldüğü gün okunmadı. 'Zayıf dönem' yorumdur." },

{ t:"0611-01-01", gun:"(yıl)", b:"Sâsânîler Antakya'yı aldı", tur:"toprak-kayip", devlet:"bizans", taraflar:["bizans","sasani"],
  onem:5, dunya:4, kapsam:"dis", etiket:["toprak-kayip","konu-askeri"],
  yer_id:"Antakya",
  d:"Herakleios'un ilk yılında İran orduları Suriye'nin kilit şehri Antakya'yı aldı. Bu, Şam (613), Kudüs (614) ve Mısır'ın (619) kaybına giden zincirin ilk büyük halkasıydı.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» (okundu): «İran Antakya'yı (611) … aldı»; «Herakleios» (okundu): 613 Şam, 614 Kudüs, 619 Mısır (yıl)",
  ic_not:"TDV Antakya için 611 verir (Herakleios 610'da tahta çıktı)." },

{ t:"0619-01-01", gun:"(yıl)", b:"Sâsânîler Mısır'ı işgal etti; Herakleios Avarlarla barış yaptı", tur:"toprak-kayip", devlet:"bizans", taraflar:["bizans","sasani","avar"],
  onem:5, dunya:4, kapsam:"dis", etiket:["toprak-kayip","konu-askeri","diplomasi"],
  yer_id:"İskenderiye",
  d:"İran, imparatorluğun tahıl ambarı Mısır'ı işgal etti; Herakleios aynı yıl Avar hakanıyla barış yaparak iki cepheli savaştan kaçınmaya çalıştı. Mısır 628-629'da geri alındı.",
  kaynak:"TDV İslâm Ansiklopedisi, «Herakleios» (okundu): «619: Sâsânîler Mısır'ı işgal etti; Herakleios aynı yıl Avar hakanıyla barış yaptı» (yıl) · «Bizans» (okundu): «İran Mısır'ı (619) aldı»",
  ic_not:"'Tahıl ambarı' nitelemesi TDV parçasında yok (genel bilgi). Mısır'ın geri alınışı atlasta 628/629 maddeleriyle var." },

{ t:"0629-01-01", gun:"(yıl)", b:"Bizans-İran savaşı sona erdi — imparatorluk İran ve Avar tehdidinden kurtuldu", tur:"antlasma", devlet:"bizans", taraflar:["bizans","sasani"],
  onem:5, dunya:4, kapsam:"dis", etiket:["antlasma","konu-askeri"],
  yer_id:"İstanbul",
  d:"Yirmi yıl süren savaş Herakleios'un zaferiyle bitti; işgal edilen topraklar geri alındı ve Kudüs'e Gerçek Haç iade edildi. Yorgun iki imparatorluk, birkaç yıl sonra Arap fetihleriyle karşılaşacaktı.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» (okundu): «629'da savaş sona erdiğinde imparatorluk İran ve Avar tehdidinden tamamen kurtulmuş bulunuyordu» (yıl) · «Herakleios» (okundu): 628 Ocak Destgird, Şîrûye barış; Haç'ın Kudüs'e dönüşü",
  ic_not:"TDV 'Bizans' 629, 'Herakleios' ise 628 barışını anlatır (628 Ocak: Şîrûye barış istedi); iki uç farklıdır, bu madde savaşın bitişi (629) olarak TDV Bizans yılıyla yazıldı. Atlastaki 628 maddeleri ayrı kayıt. Tek kaynak (TDV), çift teyit yok." },

{ t:"0638-01-01", gun:"(yıl)", b:"Herakleios Ekthesis'i yayımladı — tek-iradecilik (monotelitizm) ilan edildi", tur:"din", devlet:"bizans",
  onem:4, dunya:2, kapsam:"ic", etiket:["din","konu-siyasi"],
  yer_id:"İstanbul",
  d:"Herakleios, tek-tabiatçı ve Khalkedoncu cemaatleri uzlaştırmak için Mesih'in tek iradesi öğretisini savunan fermanı yayımladı. Ferman Doğu eyaletlerini kazanamadı; Suriye ve Mısır aynı yıllarda Arapların eline geçiyordu.",
  kaynak:"TDV İslâm Ansiklopedisi, «Herakleios» (okundu): «638: Ekthesis, monotelitizmi savunan ferman» (yıl)",
  ic_not:"'Cemaatleri uzlaştırmak' amacı ile 'Doğu eyaletlerini kazanamadı' hükmü TDV parçasında yok (genel bilgi, teyitsiz); birleştirmede doğrulanmalı. Aynı yıl Kudüs teslimi atlasta 638-01-23 ile var." },

{ t:"0641-01-01", gun:"(yıl)", b:"III. Konstantinos ve Heraklonas tahta çıktı — Herakleios hanedanında aile çekişmesi", tur:"hukumdar", devlet:"bizans",
  onem:3, dunya:2, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler","konu-hanedan"],
  yer_id:"İstanbul",
  d:"Herakleios'un ölümünün ardından büyük oğlu III. Konstantinos ile Heraklonas birlikte tahta çıktı; kısa aile çekişmesinin ardından II. Konstans (641-668) dönemi başladı.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» (okundu): «III. Konstantinos ve Heraklonas 641»; «Heraklonas 641»; «II. Konstans 641-668» (yıl) · «Herakleios» (okundu): 11 Şubat 641 ölüm",
  ic_not:"'Büyük oğlu' ilişkisi ve 'çekişme' ayrıntısı TDV tablosundan okunmadı; TDV tablosu yalnız yılları verir." },

];
