// =====================================================================
// BİZANS (DOĞU ROMA) — KRONOLOJİ · 395-641 (Arkadios'tan Herakleios'un ölümüne)   [ROMA-R3a, ikinci tur]
// Dosya: window.KRONOLOJI_BIZANS_R3A · şema `data/kronoloji_bizans.js` ile aynı (onem = Bizans için ağırlık,
// dunya = olayın devletler sistemine etkisi; ikisi iyilik/kötülük skalası değildir). `kimlik` YOK: numara atamayı
// birleştirme aşaması yapar. Metin (`b`, `d`) YALNIZ okunan kaynağın söylediğini yazar; yorum/okunmamış bilgi
// görünen metinde yoktur.
//
// KAYNAK DURUMU — bu oturumda AÇILIP OKUNAN:
//   J. B. Bury, History of the Later Roman Empire (1923), LacusCurtius tam metin
//     (penelope.uchicago.edu/Thayer/E/Roman/Texts/secondary/BURLAT/): bölüm 5A (Rufinus, Gainas), 7 (Theodosios II,
//     Markianos), 10 (Leo I), 12 (Zenon), 13A (Anastasios), 15A (Iustinos I, Iustinianos), 15B (Nika, Ayasofya),
//     16 (Pers savaşı), 17 (Afrika), 19B-19D (Gotik savaş), 21, 22 (konsiller), 23 (hukuk), 3 (Konstantinopolis).
//     Bölüm 6 (Arkadios'un ölümü) ve 18A (536 Roma/540 Ravenna) açıldı, aradığım tarihleri VERMEDİ.
//   TDV «Bizans» (imparator tablosu, yıl dizisi), TDV «Herakleios», TDV «İstanbul» (ilk 100.000 karakter) — okundu.
// OKUNMAYAN / BULUNAMAYAN:
//   De Imperatoribus Romanis (roman-emperors.org) — tarayıcı doğrulamasıyla engellendi, OKUNMADI.
//   TDV «Arkadios», «II. Theodosios», «Zenon», «Maurikios» — yalnız snippet, gövde OKUNMADI. TDV «Iustinianos» slug'ı boş.
//   Ostrogorsky, Treadgold, ODB, Cambridge History, PLRE/PBW, birincil kronikler — AÇILMADI.
//   Bury'de BULUNAMAYAN gün/olay (borç): Chrysostomos sürgünü 404, Arkadios'un ölümü 1 Mayıs 408, Henotikon günü,
//   Digesta günü (Bury yalnız Aralık 533), Dara 530 savaş günü, Pragmatica Sanctio günü (Bury yalnız Ağustos 554),
//   541-542 veba tarihi (Bury 16/21'de kendi tarihini vermedi), Roma 536 / Ravenna 540 günleri, Acacius ayrılığının sonu
//   (Bury yalnız Nisan 519 memorandum), Ayasofya temel atma günü, Herakleios'un thema düzeni (TDV tarih vermiyor).
// TARİH: gün yalnız okunan kaynağın günü verdiği yerde; öteki hepsi yıl (t=YYYY-01-01, gun "(yıl)"; Bury ay veriyorsa
// gun alanında "(yıl; Bury: Ağustos)" diye yazılı). "Çift teyit" iddiası YOK: hiçbir gün iki bağımsız kaynakta okunmadı.
// MÜKERRER NOTU (atlasta zaten var, yazılmadı): 395 bölünmesi (17 Ocak 395, Arkadios cülûsu dahil), 410/455 Roma,
// 451 Khalkedon, 476 Batı'nın sonu, 527 Iustinianos, 532 Nika (yıl; bu dosya yalnız 18 Ocak Hypatios ilanını ekler),
// 533 sefer, 535 Gotik savaş, 565 Iustinianos'un ölümü, 568 Langobard, 582 eksarhlıklar, 602 Fokas isyanı, 610 cülûs,
// 614 Kudüs, 622/626/627 savaş, 628 barış, 634-640 Arap fetihleri, 641 Herakleios'un ölümü.
// =====================================================================
window.KRONOLOJI_BIZANS_R3A = [

{ t:"0395-11-27", gun:"27 Kasım 395 (Bury)", kesinlik:"gun", b:"Rufinus öldürüldü", tur:"siyaset", devlet:"bizans",
  onem:4, dunya:2, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler"],
  yer_id:"İstanbul",
  d:"Rufinus öldürüldü; cesedi yaralarla yere düştü.",
  kaynak:"J. B. Bury, History of the Later Roman Empire (1923), böl. 5, LacusCurtius (okundu): «body, pierced with wounds, fell to the ground (November 27, A.D. 395)»",
  ic_not:"Gün tek kaynak (Bury); ikinci kaynak okunmadı. Rufinus'un görevi ve olay yeri Bury'nin alıntılanan cümlesinde okunmadı, yazılmadı; yer_id 'İstanbul' yalnız harita odağıdır (yer bağlamdan varsayım)." },

{ t:"0400-07-12", gun:"12 Temmuz 400 (Bury)", kesinlik:"gun", b:"Konstantinopolis'te Gotlar katledildi", tur:"siyaset", devlet:"bizans",
  onem:4, dunya:2, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-askeri"],
  yer_id:"İstanbul",
  d:"Başkentteki Got askerler taşlarla ve yanan odunlarla öldürüldü.",
  kaynak:"J. B. Bury, History of the Later Roman Empire (1923), böl. 5, LacusCurtius (okundu): «the barbarians were done to death under showers of stones and burning brands (July 12, A.D. 400)»",
  ic_not:"Gün tek kaynak (Bury). Gainas'ın bu olaydaki rolü ve olayın siyasi anlamı Bury'nin okunan parçasında alınmadı, yazılmadı (borç)." },

{ t:"0404-01-01", gun:"(yıl)", b:"Ayasofya (Büyük Kilise) yandı", tur:"kultur", devlet:"bizans",
  onem:3, dunya:1, kapsam:"ic", etiket:["kultur","konu-siyasi"],
  yer_id:"İstanbul",
  d:"Arkadios döneminde Konstantinopolis'in büyük kilisesi yandı.",
  kaynak:"TDV İslâm Ansiklopedisi, «İstanbul» (islamansiklopedisi.org.tr/istanbul, ilk 100.000 karakter okundu): «Ayasofya Kilisesi yandı (404)» (yıl)",
  ic_not:"Yangının nedeni (patrik sürgünü vb.) okunmadı, yazılmadı." },

{ t:"0408-01-01", gun:"(yıl)", b:"II. Theodosios tahta çıktı", tur:"hukumdar", devlet:"bizans",
  onem:4, dunya:2, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler","konu-hanedan"],
  yer_id:"İstanbul",
  d:"Arkadios'un ardından II. Theodosios Doğu Roma imparatoru oldu; saltanatı 450'ye kadar sürdü.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» (okundu): «II. Theodosios 408-450» (yıl)",
  ic_not:"Günü (1 Mayıs 408, Arkadios'un ölümü) Bury böl. 5-6'da bulunamadı; borç." },

{ t:"0413-01-01", gun:"(yıl)", b:"Konstantinopolis'in kara surları Anthemios döneminde yapıldı", tur:"kultur", devlet:"bizans",
  onem:5, dunya:3, kapsam:"ic", etiket:["kultur","konu-askeri"],
  yer_id:"İstanbul",
  d:"Şehrin batısındaki sur hattı Anthemios'un idaresinde inşa edildi; TDV'ye göre surlar yaklaşık 2 km daha batıya alınarak bugünkü yerinde kuruldu.",
  kaynak:"J. B. Bury, History of the Later Roman Empire (1923), böl. 3 (okundu): «constructed under the auspices of Anthemius (A.D. 413)» · TDV İslâm Ansiklopedisi, «İstanbul» (okundu): «İstanbul surlarının 2 km. daha batıya götürülerek bugünkü yerinde inşası (413-447)» (yıl)",
  ic_not:"İki bağımsız kaynak (Bury, TDV) yılı 413 verir; gün hiçbirinde yok — yıl çift teyitli, gün teyitsiz." },

{ t:"0425-02-27", gun:"27 Şubat 425 (Bury)", kesinlik:"gun", b:"Konstantinopolis'te yeni yüksek okul (üniversite) kuruldu", tur:"bilim", devlet:"bizans",
  onem:3, dunya:2, kapsam:"ic", etiket:["bilim","kultur"],
  yer_id:"İstanbul",
  d:"II. Theodosios başkentte yüksek okul kurdu; okul İskenderiye'deki ve Atina'daki okullarla rekabet edecek biçimde tasarlanmıştı.",
  kaynak:"J. B. Bury, History of the Later Roman Empire (1923), böl. 7, LacusCurtius (okundu): «The new university (founded February 27, A.D. 425) was intended to compete with the schools of Alexandria and the university of Athens» · TDV İslâm Ansiklopedisi, «Bizans» (okundu): «okulun kuruluşu (425)» (yıl)",
  ic_not:"Yıl iki bağımsız kaynakta (Bury, TDV) aynı; GÜN yalnız Bury'de — gün çift teyitli değil. TDV 'okul' der, Bury 'university'." },

{ t:"0438-02-15", gun:"15 Şubat 438 (Bury)", kesinlik:"gun", b:"Theodosios Kodeksi yayımlandı", tur:"siyaset", devlet:"bizans",
  onem:4, dunya:3, kapsam:"ic", etiket:["siyaset","konu-siyasi","hukuk"],
  yer_id:"İstanbul",
  d:"II. Theodosios ve III. Valentinianus imparatorluk fermanlarının derlemesini Konstantinopolis'te yayımladı. Eski Roma Senatosu kodeksi aynı yılın 23 Aralık'ında tanıdı.",
  kaynak:"J. B. Bury, History of the Later Roman Empire (1923), böl. 7, LacusCurtius (okundu): «Dated 15 February at Constantinople (438)»; Roma Senatosu 23 Aralık 438 · TDV İslâm Ansiklopedisi, «Bizans» (okundu): Codex (438) (yıl)",
  ic_not:"Yıl iki kaynakta aynı; gün yalnız Bury (yayın tarihi). Kodeksin yürürlüğe giriş günü ayrı ve okunmadı." },

{ t:"0447-01-01", gun:"(yıl)", b:"Deprem Konstantinopolis surlarını yıktı; Prefect Konstantinos onardı ve dış sur ekledi", tur:"kultur", devlet:"bizans",
  onem:4, dunya:2, kapsam:"ic", etiket:["kultur","konu-askeri"],
  yer_id:"İstanbul",
  d:"447 depremi kara surlarına büyük zarar verdi; prefect Konstantinos surları onardı ve dış bir sur ekledi. Yazıtlara göre onarım altmış günde yapıldı.",
  kaynak:"J. B. Bury, History of the Later Roman Empire (1923), böl. 3, LacusCurtius (okundu): «sustained extensive damages from an earthquake in A.D. 447», prefect Konstantinos'un onarımı; dipnot 14: yazıtlara göre altmış gün (yıl)",
  ic_not:"Bury ana metinde 'birkaç ay', dipnotta 'altmış gün' der — iki ifade farklı; maddeye dipnot (yazıt) alındı. Deprem günü okunmadı." },

{ t:"0450-07-28", gun:"28 Temmuz 450 (Bury)", kesinlik:"gun", b:"II. Theodosios attan düşerek öldü", tur:"hukumdar", devlet:"bizans",
  onem:4, dunya:2, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler"],
  yer_id:"İstanbul",
  d:"II. Theodosios attan düşmenin yol açtığı omurga yaralanmasıyla öldü.",
  kaynak:"J. B. Bury, History of the Later Roman Empire (1923), böl. 7, LacusCurtius (okundu): «Theodosius died on July 28, A.D. 450, of a spinal injury caused by a fall from his horse»",
  ic_not:"Gün tek kaynak (Bury). TDV yalnız 450 verir (okundu: «Çocuksuz ölen II. Theodosios»)." },

{ t:"0450-08-25", gun:"25 Ağustos 450 (Bury)", kesinlik:"gun", b:"Markianos Hebdomon'da taç giydi", tur:"hukumdar", devlet:"bizans",
  onem:3, dunya:2, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler","konu-hanedan"],
  yer_id:"İstanbul",
  d:"Markianos imparatoriçe tarafından Hebdomon'da taçlandırıldı; saltanatı 457'ye kadar sürdü.",
  kaynak:"J. B. Bury, History of the Later Roman Empire (1923), böl. 7, LacusCurtius (okundu): «Marcian was crowned in the Hebdomon by the Empress (August 25)» · TDV «Bizans» (okundu): «Markianos 450-457» (yıl)",
  ic_not:"Gün yalnız Bury." },

{ t:"0457-02-07", gun:"7 Şubat 457 (Bury)", kesinlik:"gun", b:"I. Leon Hebdomon Sarayı'nda taçlandırıldı", tur:"hukumdar", devlet:"bizans",
  onem:3, dunya:2, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler"],
  yer_id:"İstanbul",
  d:"I. Leon Hebdomon Sarayı'nda taç giydi; saltanatı 474'e kadar sürdü.",
  kaynak:"J. B. Bury, History of the Later Roman Empire (1923), böl. 10, LacusCurtius (okundu): «(on February 7) Leo was crowned at the Palace of Hebdomon» · TDV «Bizans» (okundu): «I. Leon 457-474» (yıl)",
  ic_not:"Gün yalnız Bury." },

{ t:"0465-09-01", gun:"1 Eylül gecesi (TDV İstanbul)", kesinlik:"gun", b:"Konstantinopolis'te dört gün süren büyük yangın", tur:"kultur", devlet:"bizans",
  onem:3, dunya:1, kapsam:"ic", etiket:["kultur","konu-siyasi"],
  yer_id:"İstanbul",
  d:"1 Eylül gecesi başlayan yangın dört gün sürdü ve şehrin büyük bölümünü yok etti.",
  kaynak:"TDV İslâm Ansiklopedisi, «İstanbul» (okundu): «1 Eylül gecesi başlayan ve dört gün süren yangın» (465)",
  ic_not:"Gün/yıl TDV'den tek kaynak; Bury böl. 3'te 465 yangını bulunamadı (okundu, yok)." },

{ t:"0468-01-01", gun:"(yıl)", b:"Leon'un Vandal seferi: Basiliskos komutasındaki donanma yenildi", tur:"savas", devlet:"bizans", taraflar:["bizans","vandal"],
  onem:5, dunya:3, kapsam:"dis", etiket:["savas","konu-askeri"],
  yer_id:"Kartaca (Carthage)",
  d:"I. Leon, eşinin kardeşi Basiliskos'un komutasında Konstantinopolis'ten 1113 gemilik bir donanma gönderdi. Donanma Sicilya yakınında Vandal filosunu dağıttı, ama sonra Gaiseric Kartaca'dan uzak bir limanda Roma donanmasını yendi.",
  kaynak:"J. B. Bury, History of the Later Roman Empire (1923), böl. 10, LacusCurtius (okundu): «The number of vessels that set sail from Constantinople (A.D. 468) is said to have been 1113»; Basiliskos komutan; Gaiseric donanmayı yendi (yıl)",
  ic_not:"Bury Cape Bon adını vermedi; 'Kartaca'dan uzak bir liman' yazıldı. Gün okunmadı. '1113' Bury'nin 'is said to have been' ifadesi — rivayet." },

{ t:"0471-01-01", gun:"(yıl)", b:"Aspar ve Ardaburios sarayda öldürüldü", tur:"siyaset", devlet:"bizans",
  onem:4, dunya:2, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler"],
  yer_id:"İstanbul",
  d:"Aspar ve Ardaburios saray hadımları tarafından sarayda öldürüldü.",
  kaynak:"J. B. Bury, History of the Later Roman Empire (1923), böl. 10, LacusCurtius (okundu): «Aspar and Ardaburius were slain in the palace by eunuchs» (A.D. 471) (yıl)",
  ic_not:"Yıl 471, Bury'de olayın çevresindeki cümleden okundu; günü yok." },

{ t:"0474-02-03", gun:"3 Şubat 474 (Bury)", kesinlik:"gun", b:"I. Leon öldü", tur:"hukumdar", devlet:"bizans",
  onem:3, dunya:2, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler"],
  yer_id:"İstanbul",
  d:"I. Leon öldü; kendi yerine torunu II. Leon'u eş imparator yapmıştı.",
  kaynak:"J. B. Bury, History of the Later Roman Empire (1923), böl. 10, LacusCurtius (okundu): «He died on February 3, A.D. 474» · TDV «Bizans» (okundu): «II. Leon 474; Zenon 474-475» (yıl)",
  ic_not:"Gün tek kaynak (Bury). DİKKAT: De Imperatoribus Romanis'in 18 Ocak 474 verdiğine dair hatırım var ama o kaynak OKUNAMADI (engel); bu yüzden teyit/çelişki hükmü verilmedi — borç. Bury ayrıca II. Leon'un ortak imparator ilanını ekimde yazar (yılı metinde açık değil); bu yüzden d: yalnız 'eş imparator yapmıştı' der." },

{ t:"0475-01-09", gun:"9 Ocak 475 (Bury)", kesinlik:"gun", b:"Zenon Khalkedon'a geçip İsauria'ya kaçtı", tur:"isyan", devlet:"bizans",
  onem:3, dunya:1, kapsam:"ic", etiket:["siyaset","konu-siyasi"],
  yer_id:"İstanbul",
  d:"Zenon başkentten Khalkedon'a geçti ve İsauria'ya kaçtı; tahtı Basiliskos aldı.",
  kaynak:"J. B. Bury, History of the Later Roman Empire (1923), böl. 12, LacusCurtius (okundu): «he crossed over to Chalcedon (January 9, A.D. 475) and fled to Isauria» · TDV «Bizans» (okundu): «Basiliskos 475-476»",
  ic_not:"Basiliskos'un ilan günü Bury'de yok. Gün yalnız Bury." },

{ t:"0476-01-01", gun:"(yıl; Bury: Ağustos)", b:"Zenon başkente savaşmadan girdi ve tahtı geri aldı", tur:"hukumdar", devlet:"bizans",
  onem:4, dunya:2, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler"],
  yer_id:"İstanbul",
  d:"Zenon Ağustos 476'da direnişle karşılaşmadan Konstantinopolis'e girdi; saltanatı 491'e kadar sürdü.",
  kaynak:"J. B. Bury, History of the Later Roman Empire (1923), böl. 12, LacusCurtius (okundu): «Zeno entered the capital without resistance in August 476» · TDV «Bizans» (okundu): «Zenon (ikinci defa) 476-491»",
  ic_not:"Atlasta aynı yılın 4 Eylül 476 'Batı Roma'nın sonu' maddesi başka olaydır (mükerrer değil). Gün Bury'de yok; ay Ağustos." },

{ t:"0481-01-01", gun:"(yıl)", b:"Zenon Henotikon'u Mısır Kilisesi'ne gönderdi", tur:"din", devlet:"bizans",
  onem:4, dunya:2, kapsam:"ic", etiket:["din","konu-siyasi"],
  yer_id:"İskenderiye",
  d:"Zenon, tartışmayı bastırmak için Mısır Kilisesi'ne hitaben bir mektup (Henotikon) yazdı; amaç Khalkedon öğretisini dayatmak değil, tartışmayı kesmekti.",
  kaynak:"J. B. Bury, History of the Later Roman Empire (1923), böl. 12 ve 22, LacusCurtius (okundu): «The Henotikon, a letter addressed by the Emperor to the Church of Egypt, embodied this policy (A.D. 481)»; «the purpose of the Henotikon was to suppress controversy, not to dictate doctrine»",
  ic_not:"YIL ÇELİŞKİSİ: Bury 481 yazar; atlas/borç listesi 482 diyordu; TDV Zenon snippet'i '482'de ... Zenon'un patrikle birlikte' der ama Henotikon'u adıyla anmaz. Hakem: Bury'nin açık ifadesi 481 olarak alındı; ikinci akademik kaynak okunmadı — 482 TEYİTSİZ ama çürütülmedi." },

{ t:"0491-04-09", gun:"9 Nisan 491 (Bury)", kesinlik:"gun", b:"Zenon öldü", tur:"hukumdar", devlet:"bizans",
  onem:3, dunya:2, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler"],
  yer_id:"İstanbul",
  d:"Zenon bir sara nöbetinde öldü.",
  kaynak:"J. B. Bury, History of the Later Roman Empire (1923), böl. 12, LacusCurtius (okundu): «An attack of epilepsy carried him off on April 9, A.D. 491»",
  ic_not:"Gün tek kaynak (Bury). Atlas başka kayıtta 'ölümü' ayrı maddeyle vermiyor." },

{ t:"0491-04-11", gun:"11 Nisan 491 (Bury)", kesinlik:"gun", b:"I. Anastasios taçlandırıldı", tur:"hukumdar", devlet:"bizans",
  onem:4, dunya:2, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler"],
  yer_id:"İstanbul",
  d:"Zenon'un ölümünden sonra seçilen I. Anastasios 11 Nisan'da taçlandırıldı; saltanatı 518'e kadar sürdü.",
  kaynak:"J. B. Bury, History of the Later Roman Empire (1923), böl. 13, LacusCurtius (okundu): taç ertesi gün «(April 11)»; · TDV «Bizans» (okundu): «I. Anastasios 491-518»",
  ic_not:"Okuma tuhaflığı: aynı bölümün taranan metninde seçim cümlesi 'December 10, 491' gibi okundu (tutarsız); bu yüzden madde yalnız 11 Nisan taç gününe dayanır, seçim günü yazılmadı. Teyit: ikinci kaynak yok." },

{ t:"0518-07-09", gun:"8-9 Temmuz 518 gecesi (Bury)", kesinlik:"gun", b:"I. Anastasios seksen yaşında öldü", tur:"hukumdar", devlet:"bizans",
  onem:3, dunya:2, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler"],
  yer_id:"İstanbul",
  d:"I. Anastasios seksen yaşında 8-9 Temmuz gecesi öldü; 9 Temmuz sabahı halk Hipodrom'da toplandı.",
  kaynak:"J. B. Bury, History of the Later Roman Empire (1923), böl. 13A ve 15A, LacusCurtius (okundu): «He died at the age of eighty on the night of July 8-9, A.D. 518»; «In the morning (July 9) the people assembled in the Hippodrome» · TDV «Bizans» (okundu): «I. Iustinos 518-527»",
  ic_not:"Gün yalnız Bury. 'Iustinos iktidara geldi' TDV yılı 518 ile uyumlu; ilan günü Bury'nin parçasında açık okunmadı." },

{ t:"0529-04-07", gun:"7 Nisan 529 (Bury)", kesinlik:"gun", b:"Iustinianos Kodeksi'nin ilk baskısı yürürlüğe girdi", tur:"siyaset", devlet:"bizans",
  onem:5, dunya:4, kapsam:"ic", etiket:["siyaset","konu-siyasi","hukuk"],
  yer_id:"İstanbul",
  d:"Iustinianos'un imparatorluk kanunlarını derleyen kodeksinin ilk baskısı, yaklaşık bir yıllık çalışmanın ardından bu tarihli fermanla yürürlüğe sokuldu.",
  kaynak:"J. B. Bury, History of the Later Roman Empire (1923), böl. 23, LacusCurtius (okundu): «The Imperial constitution which introduced it to the world and made it authoritative was dated on April 7, A.D. 529»; çalışma «in little more than a year» · TDV «Bizans» (okundu): «529: the law code (Codex Iustinianus)» (yıl)",
  ic_not:"Yıl iki kaynakta aynı; gün yalnız Bury." },

{ t:"0532-01-18", gun:"18 Ocak 532 (Bury)", kesinlik:"gun", b:"Nika isyanında kalabalık Hypatios'u imparator ilan etti", tur:"isyan", devlet:"bizans",
  onem:5, dunya:2, kapsam:"ic", etiket:["siyaset","konu-siyasi","isyan"],
  yer_id:"İstanbul",
  d:"Pazar günü Iustinianos Hipodrom'a çıktı, kalabalık ise Hypatios'u imparator ilan etti; Hypatios ve Pompeius ertesi gün idam edildi.",
  kaynak:"J. B. Bury, History of the Later Roman Empire (1923), böl. 15B, LacusCurtius (okundu): isyan Ocak 532'de başladı; Pazar, 18 Ocak: Iustinianos Hipodrom'da, kalabalık Hypatios'u imparator ilan etti; Hypatios ve Pompeius 'on the following day' idam edildi",
  ic_not:"Atlasta Nika 532 maddesi yalnız yıl (kronoloji_cok_ms1_1000_akde.js): bu madde onun gün hassasiyetli alt olayı; isyanın başlangıcı ('14 Ocak' ve sonrası) Bury'de 'perhaps' ibareleriyle verildi, maddeye alınmadı. Gün yalnız Bury." },

{ t:"0533-09-15", gun:"15 Eylül 533 (Bury)", kesinlik:"gun", b:"Belisarios Kartaca'ya girdi", tur:"toprak-kazanc", devlet:"bizans", taraflar:["bizans","vandal"],
  onem:5, dunya:3, kapsam:"dis", etiket:["toprak-kazanc","konu-askeri"],
  yer_id:"Kartaca (Carthage)",
  d:"Haziran 533'te yola çıkan ordu Eylül başında Afrika kıyısına çıktı; 15 Eylül'de Belisarios savaş düzeninde Kartaca'ya girdi. Vandal krallığını Aralık ortasındaki Tricamarum zaferi yıktı; Gelimer Mart'ta teslim oldu.",
  kaynak:"J. B. Bury, History of the Later Roman Empire (1923), böl. 17, LacusCurtius (okundu): «The next day (September 15) the army marched in, in formation of battle»; «set sail from Constantinople in June A.D. 533»; «Tricamaron (middle of December, A.D. 533) destroyed the Vandal kingdom»; Gelimer teslimi Mart (yıl 534 bağlamdan)",
  ic_not:"ÇELİŞKİ: atlasta olaylar_ortacag_bizans_balkan.js 'Kartaca yeniden Bizans'ın eline geçti' 534 (yıl), kronoloji_sinir_antik_roma.js ise 534 diyor; Bury'ye göre Kartaca 15 Eylül 533'te alındı, krallığın yıkımı Aralık 533 (Tricamarum), Gelimer Mart 534'te teslim oldu. 534 = krallığın fiilî sonu/teslim yılı olarak savunulabilir; Kartaca'nın girişi 533. Bu dosya 533-09-15'i yazdı, 534 maddelerine dokunmadı. Tek akademik kaynak; TDV 534'ü 'Kuzey Afrika geri alındı' diye verir (yıl)." },

{ t:"0533-11-21", gun:"21 Kasım 533 (Bury)", kesinlik:"gun", b:"Institutiones (hukuk ders kitabı) yürürlüğe sokuldu", tur:"siyaset", devlet:"bizans",
  onem:4, dunya:3, kapsam:"ic", etiket:["siyaset","konu-siyasi","hukuk"],
  yer_id:"İstanbul",
  d:"Iustinianos'un hukuk ders kitabı Institutiones, Aralık 533'te yayımlanan Digesta'dan önce 21 Kasım 533 tarihli fermanla ilan edildi.",
  kaynak:"J. B. Bury, History of the Later Roman Empire (1923), böl. 23, LacusCurtius (okundu): dipnot 10, «the prefixed constitution (dated A.D. 533, November 21)»; Digesta «published in December, A.D. 533»",
  ic_not:"Digesta'nın günü Bury'de yok (yalnız Aralık 533); ayrı madde yazılmadı, borç. Gün yalnız Bury." },

{ t:"0537-12-26", gun:"26 Aralık 537 (Bury)", kesinlik:"gun", b:"Ayasofya (Iustinianos'un kilisesi) açıldı", tur:"kultur", devlet:"bizans",
  onem:5, dunya:3, kapsam:"ic", etiket:["kultur","konu-siyasi"],
  yer_id:"İstanbul",
  d:"Nika'da yanan kilisenin yerine Iustinianos'un yaptırdığı Ayasofya 537'de tamamlandı; İmparator ve Patrik Menas açılış törenini 26 Aralık'ta yaptı.",
  kaynak:"J. B. Bury, History of the Later Roman Empire (1923), böl. 15B, LacusCurtius (okundu): «completed in A.D. 537. On December 26, the Emperor and Patriarch Menas held the inaugural ceremonies» · TDV «Ayasofya» (arama parçası): «537 yılına kadar sürmüştür»; «Bizans» (okundu): Nika sonrası Ayasofya yeniden inşa (532-537)",
  ic_not:"GÜN BEYANI: Bury 26 Aralık verir; yaygın literatürde 27 Aralık da anılır (bu oturumda 27 Aralık'ı veren bir kaynak OKUNMADI — hatıra). Seçilen: okunan kaynak (26). Birleştirmede hakem için ikinci kaynak gerek. Yıl iki kaynakta (Bury, TDV) 537." },

{ t:"0552-01-01", gun:"(yıl)", b:"Busta Gallorum'da Totila yenildi ve öldü; Mons Lactarius'ta Gotlar bozguna uğradı", tur:"savas", devlet:"bizans", taraflar:["bizans","ostrogot"],
  onem:5, dunya:3, kapsam:"dis", etiket:["savas","konu-askeri"],
  yer_id:"Ravenna",
  d:"Narses bahar 552'de İtalya'ya hareket etti. Busta Gallorum savaşında Totila öldü; Mons Lactarius'taki yenilgi Gotların kesin yenilgisi oldu ve onlar şartlı teslim oldu.",
  kaynak:"J. B. Bury, History of the Later Roman Empire (1923), böl. 19C, LacusCurtius (okundu): «§ 10. Battle of Busta Gallorum and Death of Totila (A.D. 552)»; «§ 11. Battle of Mons Lactarius (A.D. 552)»; «In the spring of A.D. 552 Narses was at length ready to set out for Italy»",
  ic_not:"Gün Bury'nin okunan parçalarında yok (yıl). Atlas: 553 'Ostrogot Krallığı sona erdi' kaydı ayrı; bkz. 555 maddesi hakemi." },

{ t:"0553-05-05", gun:"5 Mayıs 553 (Bury)", kesinlik:"gun", b:"V. Genel Konsil (II. Konstantinopolis) Ayasofya'da toplandı", tur:"din", devlet:"bizans",
  onem:3, dunya:2, kapsam:"ic", etiket:["din","konu-siyasi"],
  yer_id:"İstanbul",
  d:"Üç Bölüm tartışmasını sonuçlandırmak için toplanan konsilin ilk oturumu Ayasofya'daki Secretarium'da yapıldı. Papa Vigilius kararları 8 Aralık 553'te kabul etti.",
  kaynak:"J. B. Bury, History of the Later Roman Empire (1923), böl. 22, LacusCurtius (okundu): «the first session was held in the Secretariat of St. Sophia, on May 5, A.D. 553»; Vigilius kabulü 8 Aralık 553; Üç Bölüm fermanı 546 ve 551 · TDV «Bizans» (okundu): «553: the V Ecumenical Council» (yıl)",
  ic_not:"Yıl iki kaynakta aynı; gün yalnız Bury." },

{ t:"0554-01-01", gun:"(yıl; Bury: Ağustos)", b:"Pragmatica Sanctio ile İtalya'nın idaresi düzenlendi", tur:"siyaset", devlet:"bizans",
  onem:4, dunya:2, kapsam:"ic", etiket:["siyaset","konu-siyasi","hukuk"],
  yer_id:"Ravenna",
  d:"Iustinianos'un Narses ve Antiochos'a hitaben çıkardığı kanun Ağustos 554'te İtalya'nın yönetimini düzenledi.",
  kaynak:"J. B. Bury, History of the Later Roman Empire (1923), böl. 19D, LacusCurtius (okundu): kanun Narses ve Antiochos'a hitaben «in August A.D. 554»",
  ic_not:"Gün Bury'de yok (ay Ağustos); 13 Ağustos 554 bu oturumda doğrulanmadı — borç. Yazılan ayrıntı yalnız okunan cümle: Narses ve Antiochos'a hitap." },

{ t:"0555-01-01", gun:"(yıl)", b:"Po'nun güneyindeki bütün İtalya yeniden imparatorluk idaresine girdi", tur:"toprak-kazanc", devlet:"bizans",
  onem:5, dunya:4, kapsam:"dis", etiket:["toprak-kazanc","konu-askeri"],
  yer_id:"Ravenna",
  d:"555 baharında Capsa teslim olunca Po'nun güneyindeki bütün İtalya yeniden imparatorluk idaresine girdi; Verona ve Brixia ise 562'de geri alındı.",
  kaynak:"J. B. Bury, History of the Later Roman Empire (1923), böl. 19C, LacusCurtius (okundu): «Capsa surrendered … (A.D. 555)»; «All Italy south of the Po was now restored to the Imperial authority»; Verona ve Brixia 562 · TDV İslâm Ansiklopedisi, «Bizans» (okundu): «555: Italy was taken back from the Ostrogoths» (yıl)",
  ic_not:"HAKEMLİ KARAR (İtalya 552/553/554/555): atlasta 553 ('Ostrogot Krallığı sona erdi', kronoloji_sinir_antik_roma.js) ve 554 (Cartagena) var. İki bağımsız kaynak — TDV (555) ve Bury (555 baharında Po güneyi tamamen alındı; Gotların kesin yenilgisi 552'de) — 555'te uyuşur. Karar: 'İtalya'nın geri alınışı' 555; 552 = Gotların kesin yenilgisi (ayrı madde); 553 'krallık sona erdi' ancak 552 yenilgisinin sonucu olarak savunulabilir. Atlas 553 kaydına bu dosya dokunmadı; sınır maddesinde 555'e alınması öneriliyor. 554 Cartagena İtalya'yla ilgisizdir (İspanya)." },

{ t:"0558-01-01", gun:"(yıl; Bury: Mayıs)", b:"Ayasofya'nın kubbesi çöktü", tur:"kultur", devlet:"bizans",
  onem:3, dunya:1, kapsam:"ic", etiket:["kultur"],
  yer_id:"İstanbul",
  d:"Mayıs 558'de Ayasofya'nın kubbesi çöktü.",
  kaynak:"J. B. Bury, History of the Later Roman Empire (1923), böl. 15B, LacusCurtius (okundu): «The dome collapsed in May A.D. 558»; böl. 3 dipnot 2: 558 depremi en ciddi depremlerden",
  ic_not:"Gün Bury'de yok (ay Mayıs); 7 Mayıs hatırdır, OKUNMADI." },

{ t:"0562-12-24", gun:"24 Aralık 562 (Bury)", kesinlik:"gun", b:"Yeniden yapılan Ayasofya'ya İmparator törenle girdi", tur:"kultur", devlet:"bizans",
  onem:3, dunya:1, kapsam:"ic", etiket:["kultur"],
  yer_id:"İstanbul",
  d:"Çöken kubbenin onarımı 562'de bitti; Noel arifesinde İmparator yenilenen kiliseye törenle girdi.",
  kaynak:"J. B. Bury, History of the Later Roman Empire (1923), böl. 15B, LacusCurtius (okundu): «Restoration finished in A.D. 562. On Christmas Eve the Emperor solemnly entered it»",
  ic_not:"Noel arifesi = 24 Aralık; yıl 562 Bury'nin 'restoration finished' cümlesinden. Gün tek kaynak." },

{ t:"0565-01-01", gun:"(yıl)", b:"II. Iustinos tahta çıktı", tur:"hukumdar", devlet:"bizans",
  onem:3, dunya:3, kapsam:"dis", etiket:["siyaset","konu-siyasi","konu-kisiler"],
  yer_id:"İstanbul",
  d:"Iustinianos'un ardından II. Iustinos imparator oldu; saltanatında İran'la savaş yeniden başladı.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» (okundu): «II. Iustinos 565-578»; «I. Iustinianos batıdaki fetihleri yapabilmek için doğu sınırında barışı İran'a haraç ödeyerek sağlamıştı … Iustinos devrinde (565-578) savaş yeniden başladı»",
  ic_not:"Iustinianos'un ölüm günü atlasta var (14 Kasım 565); cülûs günü okunmadı." },

{ t:"0580-01-01", gun:"(yıl)", b:"Langobardlar İtalya yarımadasının büyük kısmını işgal etti", tur:"toprak-kayip", devlet:"bizans",
  onem:4, dunya:3, kapsam:"dis", etiket:["toprak-kayip","konu-askeri"],
  yer_id:"Ravenna",
  d:"568'de İtalya'ya giren Langobardlar kısa sürede yarımadayı işgal etti.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» (okundu): «Langobardlar kısa zamanda yarımadayı işgal ettiler (580)»; girişi 568 (yıl)",
  ic_not:"Hangi bölgelerin Bizans'ta kaldığı TDV parçasında yok; yazılmadı." },

{ t:"0582-01-01", gun:"(yıl)", b:"Maurikios imparator oldu", tur:"hukumdar", devlet:"bizans",
  onem:3, dunya:2, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler"],
  yer_id:"İstanbul",
  d:"I. Tiberios Konstantinos'un (578-582) ardından Maurikios tahta çıktı; saltanatı 602'ye kadar sürdü.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» (okundu): «I. Tiberios Konstantinos 578-582»; «Maurikios 582-602» (yıl)",
  ic_not:"Cülûs günü okunmadı." },

{ t:"0592-01-01", gun:"(yıl)", b:"Maurikios Avarlara karşı sefere çıktı; Avar-Slav akını Selanik'e kadar ulaşmıştı", tur:"savas", devlet:"bizans", taraflar:["bizans","avar"],
  onem:5, dunya:3, kapsam:"dis", etiket:["savas","konu-askeri"],
  yer_id:"Selanik",
  d:"Avarlar Slavlarla birlikte Tuna'yı geçip Balkanları tahrip etti ve Selanik'e kadar ulaştı; Maurikios Avarları sonunda Tuna'nın ötesine attı.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» (okundu): «Maurikios devrinde Avarlar Slavlarla Tuna'yı geçerek Balkanları tahrip edip Selanik'e kadar ulaştılar; Maurikios sonra Avarları Tuna'nın ötesine attı» · «Maurikios» snippet: «592'de Avarlar'a karşı uzun …» (yıl)",
  ic_not:"TDV 592'yi yalnız Maurikios'un Avar seferi için verir; akının kendi yılı ayrı ve okunmadı." },

{ t:"0611-01-01", gun:"(yıl)", b:"Sâsânîler Antakya'yı aldı", tur:"toprak-kayip", devlet:"bizans", taraflar:["bizans","sasani"],
  onem:5, dunya:4, kapsam:"dis", etiket:["toprak-kayip","konu-askeri"],
  yer_id:"Antakya",
  d:"Herakleios'un ilk yıllarında İran orduları Suriye'nin büyük şehri Antakya'yı aldı; 613'te Şam, 614'te Kudüs düştü.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» (okundu): «İran Antakya'yı (611) … aldı» · «Herakleios» (okundu): 613 Şam, 614 Kudüs (yıl)",
  ic_not:"Gün okunmadı; 613/614 atlasta var." },

{ t:"0619-01-01", gun:"(yıl)", b:"Sâsânîler Mısır'ı işgal etti; Herakleios Avar hakanıyla barış yaptı", tur:"toprak-kayip", devlet:"bizans", taraflar:["bizans","sasani","avar"],
  onem:5, dunya:4, kapsam:"dis", etiket:["toprak-kayip","konu-askeri","diplomasi"],
  yer_id:"İskenderiye",
  d:"İran Mısır'ı işgal etti; Herakleios aynı yıl Avar hakanıyla barış yaptı.",
  kaynak:"TDV İslâm Ansiklopedisi, «Herakleios» (okundu): «619: Sâsânîler Mısır'ı işgal etti; Herakleios aynı yıl Avar hakanıyla barış yaptı» (yıl) · «Bizans» (okundu): İran Mısır'ı (619)",
  ic_not:"Gün okunmadı. Mısır'ın geri alınışı atlasta 628/629'da var." },

{ t:"0638-01-01", gun:"(yıl)", b:"Herakleios Ekthesis'i yayımladı: tek iradeciliği (monotelitizm) savunan ferman", tur:"din", devlet:"bizans",
  onem:4, dunya:2, kapsam:"ic", etiket:["din","konu-siyasi"],
  yer_id:"İstanbul",
  d:"Herakleios monotelitizmi savunan Ekthesis fermanını yayımladı.",
  kaynak:"TDV İslâm Ansiklopedisi, «Herakleios» (okundu): «638: Ekthesis, monotelitizmi savunan ferman» (yıl)",
  ic_not:"Fermanın amacı ve sonucu TDV parçasında yok; yazılmadı. Aynı yıl Kudüs teslimi atlasta 638-01-23 ile var." },

];
