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
// ROMA-TEYİT dalgası 3 (8 Aralık 2026) — EK OKUNAN: J. B. Bury (1889) «A History of the Later Roman Empire from Arcadius to
//   Irene» (archive.org, yerel tam metin; Bury 1923'ün yazarının eski baskısıdır, 1923'e BAĞIMSIZ SAYILMAZ) · Gibbon, Decline and
//   Fall (12 cilt, archive.org historydeclinefa05-08gibbiala; c. 5-8) · Cambridge Medieval History II (1913, archive.org
//   cambridgemedieva0002jbbu) · De Imperatoribus Romanis (roman-emperors.sites.luc.edu: Nathan «Arcadius», Elton «Leo I», «Zeno»,
//   «Anastasius», Evans «Justinian», Baum «Maurice») · TDV «Ayasofya» (tam madde). Hakemlenen: Henotikon 482, Ayasofya 27 Aralık 537,
//   Kartaca 533, İtalya 555, Leon I'in ölüm günü (eşit: yıl düzeyi), savaşın bitişi 628. Çift teyitli gün: 9 Nisan 491, 11 Nisan 491,
//   16 Aralık 533, 24 Aralık 562. Hâlâ okunamayan: Procopius/Theophanes/Chronicon Paschale birincil metinleri, PLRE, Treadgold, Ostrogorsky.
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

{ t:"0404-06-20", gun:"20 Haziran 404 (Bury)", kesinlik:"gun", b:"Patrik Chrysostomos başkentten uzaklaştırıldı (sürgün)", tur:"din", devlet:"bizans",
  onem:4, dunya:2, kapsam:"ic", etiket:["din","konu-siyasi","konu-kisiler"],
  yer_id:"İstanbul",
  d:"Arkadios'un emriyle Patrik Ioannes Chrysostomos 20 Haziran'da şehirden çıkarıldı; sürgün yeri Kukusos oldu. Aynı gece Ayasofya yandı.",
  kaynak:"J. B. Bury, History of the Later Roman Empire (1923), böl. 5 § 5 «John Chrysostom», LacusCurtius, s. 157 (okundu): «on June 20 an Imperial mandate was delivered to Chrysostom, ordering him to leave the city» · J. B. Bury, A History of the Later Roman Empire from Arcadius to Irene (1889), c. I, kitap II, böl. 3, s. 101-102 (okundu): «on the 20th of June the final blow was struck … conveyed in a boat to the Asiatic coast … Cucusus» · Gibbon, Decline and Fall, böl. 32 (12 cilt baskı, c. 5, okundu): «404 Exile of Chrysostom» (yıl) · Geoffrey S. Nathan, De Imperatoribus Romanis «Arcadius» (1998, roman-emperors.sites.luc.edu, okundu): «banished again in 404, this time permanently» (yıl)",
  ic_not:"Yıl dört kaynakta 404 (Bury 1889/1923, Gibbon, Nathan/DIR). GÜN yalnız Bury'de (iki baskı, tek yazar — bağımsız sayılmaz): ÇİFT TEYİT YOK. Chrysostomos'un ölümü (14 Eylül 407) bu maddeye alınmadı." },

{ t:"0404-06-20", gun:"20 Haziran 404 gecesi (Bury)", kesinlik:"gun", b:"Ayasofya (Büyük Kilise) yandı", tur:"kultur", devlet:"bizans",
  onem:3, dunya:1, kapsam:"ic", etiket:["kultur","konu-siyasi"],
  yer_id:"İstanbul",
  d:"Chrysostomos'un uzaklaştırıldığı gece Konstantinopolis'in büyük kilisesi yandı; yangın piskoposluk koltuğundan başlayıp çatıya sıçradı, rüzgârla Senato binasına da ulaştı.",
  kaynak:"J. B. Bury, History of the Later Roman Empire (1923), böl. 5 § 5, LacusCurtius, s. 157 (okundu): «On the same night a fire broke out in St. Sophia» · J. B. Bury (1889), c. I, kitap II, böl. 3, s. 101 (okundu): «the conflagration of St. Sophia … It began at the episcopal chair … the senate house … was involved» · TDV İslâm Ansiklopedisi, «İstanbul» (okundu): «Ayasofya Kilisesi yandı (404)» (yıl) · Gibbon, Decline and Fall (c. 7, okundu): kilise «after the exile of John Chrysostom» yandı (yıl)",
  ic_not:"Yıl TDV, Gibbon ve Bury'de 404; gün ve 'aynı gece' yalnız Bury'de (iki baskı, tek yazar) — çift teyit değil. Yangının nedeni konusunda Bury 1889 yargı soruşturması anlatır; neden hükmü yazılmadı." },

{ t:"0408-05-01", gun:"1 Mayıs 408 (Bury 1889)", kesinlik:"gun", b:"Arkadios öldü", tur:"hukumdar", devlet:"bizans",
  onem:3, dunya:2, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler"],
  yer_id:"İstanbul",
  d:"Arkadios öldü; yerine sekiz yaşındaki oğlu II. Theodosios geçti.",
  kaynak:"J. B. Bury (1889), c. I, kitap II, böl. 3 sonu ve böl. 5 (okundu): «the death of Arcadius on 1st May 408» (dayanak olarak Socrates vi. 23; Prosper Aquit. Chron. gösterilir); «When Arcadius died in 408, his son Theodosius was only eight years old» · Geoffrey S. Nathan, De Imperatoribus Romanis «Arcadius» (1998, okundu): «In May of 408, Flavius Arcadius died at the age of 31»",
  ic_not:"Ay iki bağımsız kaynakta (Bury, Nathan) Mayıs 408; GÜN (1 Mayıs) yalnız Bury 1889'da — gün çift teyitli değil. Bury 1923'te (LacusCurtius böl. 5-6) bu gün bulunamamıştı; 1889 baskısında okundu. TDV «Bizans»: Arkadios 395-408 (yıl)." },

{ t:"0408-01-01", gun:"(yıl)", b:"II. Theodosios tahta çıktı", tur:"hukumdar", devlet:"bizans",
  onem:4, dunya:2, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler","konu-hanedan"],
  yer_id:"İstanbul",
  d:"Arkadios'un ardından II. Theodosios Doğu Roma imparatoru oldu; saltanatı 450'ye kadar sürdü.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» (okundu): «II. Theodosios 408-450» (yıl) · Nathan, DIR «Arcadius» (okundu): «His son succeeded him without any controversy»",
  ic_not:"Cülûs günü hiçbir kaynakta ayrıca okunmadı; Arkadios'un ölüm günü (1 Mayıs 408, yalnız Bury 1889) ayrı maddedir, cülûs günü olarak yazılmadı." },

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

{ t:"0474-01-18", gun:"18 Ocak 474 (Jülyen)", kesinlik:"gun", b:"I. Leon öldü", tur:"hukumdar", devlet:"bizans",
  onem:3, dunya:2, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler"],
  yer_id:"İstanbul",
  d:"I. Leon 18 Ocak 474'te öldü; kendi yerine torunu II. Leon'u eş imparator yapmıştı.",
  kaynak:"J. B. Bury, History of the Later Roman Empire (1923), böl. 10, LacusCurtius (okundu): «He died on February 3, A.D. 474» · J. B. Bury (1889), c. I, kitap II, I. Leon saltanatı bölümü (okundu): «Leo died on the 3d of February 474» · Hugh Elton, De Imperatoribus Romanis «Leo I» (1998, roman-emperors.sites.luc.edu, okundu): «Leo died of dysentery aged 73, on 18 January, 474» · Mango-Scott, The Chronicle of Theophanes Confessor (Oxford 1997), AM 5966 [AD 473/4] dipnotu (okundu): «Leo died on 18 Jan. 474. The 12th indiction runs Sept. 473-Aug. 474» · Gibbon (c. 6, okundu): 474 (yıl) · TDV «Bizans» (okundu): «II. Leon 474; Zenon 474-475» (yıl)",
  ic_not:"HAKEMLİ KARAR (dalga 4): 18 OCAK 474 SEÇİLDİ. Üçüncü kaynak okundu: Mango-Scott 1997 (Theophanes çevirisi, AM 5966 dipnotu) «Leo died on 18 Jan. 474»; Elton/DIR 1998 de 18 Ocak der. Birbirinden bağımsız iki akademik kaynak (Mango-Scott + Elton) aynı günü verir, tek karşı kaynak Bury 3 Şubat'tır (1889 ve 1923 aynı yazar, tek ağırlık) => CLAUDE.md hakemli karar uyarınca 18 Ocak. Eski karar metni (artık geçersiz): Gün ÇELİŞKİSİ — Bury 3 Şubat (1889 ve 1923; aynı yazar, iki baskı, tek ağırlık) ↔ Elton/DIR 18 Ocak (kaynak göstermez; bibliyografyası PLRE, Blockley, RIC X). TDV günü vermez (yalnız yıl). Bağımsız ikinci kaynak 3 Şubat'a da 18 Ocak'a da bulunamadı (Gibbon yalnız 474; CMH II'de gün yok; TDV yalnız yıl). CLAUDE.md hakemli karar: teyit çıkmazsa/eşitse TDV tarihi (474, yıl) kalır; bu yüzden madde yıl düzeyine alındı, iki aday gün ic_not'ta. Yıl 4 kaynakta aynı. Bury II. Leon'un ortak imparator ilanını ekimde (yılı metinde açık değil) yazar; d: yalnız 'eş imparator yapmıştı' der. Elton'a göre Zenon 9 Şubat 474'te Augustus yapıldı (her iki aday ölüm gününden sonra). Mango-Scott ve Elton aynı çizgide (PLRE/Theophanes takvimi) olabilir; bağımsızlık kesin kanıtlanamadı, Bury'nin 3 Şubat'ı gerekçesiz kaldığı için 18 Ocak yeğlendi." },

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
  kaynak:"J. B. Bury, History of the Later Roman Empire (1923), böl. 12, LacusCurtius (okundu): «Zeno entered the capital without resistance in August 476» · Hugh Elton, De Imperatoribus Romanis «Zeno» (1998, okundu): «Illus helped restore Zeno to power in August 476» · TDV «Bizans» (okundu): «Zenon (ikinci defa) 476-491»",
  ic_not:"Atlasta aynı yılın 4 Eylül 476 'Batı Roma'nın sonu' maddesi başka olaydır (mükerrer değil). Ay (Ağustos 476) iki bağımsız kaynakta (Bury, Elton) aynı — ay çift teyitli; gün hiçbirinde yok, t yıl düzeyinde kaldı." },

{ t:"0482-01-01", gun:"(yıl)", b:"Zenon Henotikon'u Mısır Kilisesi'ne gönderdi", tur:"din", devlet:"bizans",
  onem:4, dunya:2, kapsam:"ic", etiket:["din","konu-siyasi"],
  yer_id:"İskenderiye",
  d:"Zenon, tartışmayı bastırmak için Mısır Kilisesi'ne hitaben bir mektup (Henotikon) yazdı; amaç Khalkedon öğretisini dayatmak değil, tartışmayı kesmekti.",
  kaynak:"J. B. Bury, History of the Later Roman Empire (1923), böl. 12 ve 22, LacusCurtius (okundu): «The Henotikon, a letter addressed by the Emperor to the Church of Egypt, embodied this policy (A.D. 481)»; «the purpose of the Henotikon was to suppress controversy, not to dictate doctrine» · TDV «Fener Rum Ortodoks Patrikhânesi» (arama parçası, okundu): «482'de Bizans İmparatoru Zenon'un patrikle birlikte, …» · Hugh Elton, De Imperatoribus Romanis «Zeno» (1998, okundu): «In 482 Zeno, in an attempt to mediate between the Chalcedonians and Monophysites» · Gibbon, Decline and Fall, böl. 47 (c. 8, okundu): «482 The henoticon of Zeno» · J. B. Bury (1889), c. I, kitap II, böl. 9 (okundu): «Henotikon of Zeno … (482)» · Cambridge Medieval History II (1913), tablo (okundu): «482 The Henoticon of Zeno»",
  ic_not:"HAKEMLİ KARAR (Henotikon 481/482). Çelişen: 481 — Bury 1923 (böl. 12) ve Cambridge Medieval History II (ilk Papalık bölümünün metni: «Zeno sanctioned (481) the Henoticon»); 482 — TDV (Fener Patrikhânesi), Elton/DIR (1998), Gibbon (böl. 47), Bury 1889 (aynı yazarın eski baskısı: 482), CMH II kronoloji tablosu (482). Not: Bury kendi iki baskısında ve CMH II kendi içinde tutarsız (metin 481, tablo 482). TDV 482 der; TDV'ye karşı 481'i veren bağımsız iki kaynak (Bury 1923 + CMH II metni) var ama bunlara karşı 482'yi veren TDV, Elton, Gibbon da bağımsızdır; TDV'nin yanında en az iki bağımsız kaynak (Elton, Gibbon) bulunduğundan teyit eşiği 482'ye taşır. SEÇİLEN: 482. Madde bu yüzden 481'den 482'ye taşındı. Gün hiçbir kaynakta okunmadı. (Bury 1923 481 ifadesi, kendi 1889 baskısıyla çelişir; olası düzeltme, açıklaması okunmadı.)" },

{ t:"0491-04-09", gun:"9 Nisan 491 (Bury)", kesinlik:"gun", b:"Zenon öldü", tur:"hukumdar", devlet:"bizans",
  onem:3, dunya:2, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler"],
  yer_id:"İstanbul",
  d:"Zenon bir sara nöbetinde öldü.",
  kaynak:"J. B. Bury, History of the Later Roman Empire (1923), böl. 12, LacusCurtius (okundu): «An attack of epilepsy carried him off on April 9, A.D. 491» · Hugh Elton, De Imperatoribus Romanis «Zeno» (1998, okundu): «Zeno died on 9 April 491 and was succeeded by Anastasius»",
  ic_not:"ÇİFT TEYİT: 9 Nisan 491 iki bağımsız akademik kaynakta (Bury 1923; Elton/DIR 1998) aynı. Ölüm sebebi (sara nöbeti) yalnız Bury'de; Elton sebep vermez. Atlas başka kayıtta 'ölümü' ayrı maddeyle vermiyor." },

{ t:"0491-04-11", gun:"11 Nisan 491 (Bury)", kesinlik:"gun", b:"I. Anastasios taçlandırıldı", tur:"hukumdar", devlet:"bizans",
  onem:4, dunya:2, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler"],
  yer_id:"İstanbul",
  d:"Zenon'un ölümünden sonra seçilen I. Anastasios 11 Nisan'da taçlandırıldı; saltanatı 518'e kadar sürdü.",
  kaynak:"J. B. Bury, History of the Later Roman Empire (1923), böl. 13, LacusCurtius (okundu): taç ertesi gün «(April 11)»; · Hugh Elton, De Imperatoribus Romanis «Anastasius» (1998, okundu): «After Zeno's death Anastasius was acclaimed as emperor 11 April, 491» · TDV «Bizans» (okundu): «I. Anastasios 491-518»",
  ic_not:"ÇİFT TEYİT (gün): 11 Nisan 491 iki bağımsız akademik kaynakta (Bury, Elton/DIR) aynı. İnce fark: Bury 'taç' (coronation), Elton 'acclaimed' (ilan) der — madde ikisini de kapsayan 'taçlandırıldı/ilan' günü olarak 11 Nisan'ı alır. Okuma tuhaflığı: Bury'nin taranan metninde seçim cümlesi 'December 10, 491' gibi okundu (tutarsız); seçim günü yazılmadı." },

{ t:"0518-07-09", gun:"9 Temmuz 518 (Bury: 8-9 gecesi; CMH II, Mango-Scott: 9 Temmuz)", kesinlik:"gun", b:"I. Anastasios seksen yaşında öldü", tur:"hukumdar", devlet:"bizans",
  onem:3, dunya:2, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler"],
  yer_id:"İstanbul",
  d:"I. Anastasios seksen yaşında 8-9 Temmuz gecesi öldü; 9 Temmuz sabahı halk Hipodrom'da toplandı.",
  kaynak:"J. B. Bury, History of the Later Roman Empire (1923), böl. 13A ve 15A, LacusCurtius (okundu): «He died at the age of eighty on the night of July 8-9, A.D. 518»; «In the morning (July 9) the people assembled in the Hippodrome» · Hugh Elton, De Imperatoribus Romanis «Anastasius» (1998, okundu): «He died 8/10 July, 518» · TDV «Bizans» (okundu): «I. Iustinos 518-527»",
  ic_not:"HAKEMLİ KARAR (dalga 4): 9 TEMMUZ 518 (ÇİFT TEYİT). Okunan: Bury 1923 «night of July 8-9»; Cambridge Medieval History II (1913), Diehl bölümü «On 9 July 518 the Emperor Anastasius died»; Mango-Scott 1997 (Theophanes AM 6010 dipnotu) «Anastasios actually died on 9 July»; Elton/DIR 1998 «8/10 July» (aralık 9'u kapsar, çelişki değil). Üç bağımsız akademik kaynak (Bury, Diehl/CMH II, Mango-Scott) ölümü 9 Temmuz'da toplar (Bury'nin gecesi gece yarısından sonra 9'a düşer) => t 9 Temmuz. Hiçbir okunan kaynakta 1 Temmuz çıkmadı. Önceki not: 'Iustinos iktidara geldi' TDV yılı 518 ile uyumlu; ilan günü Bury'nin parçasında açık okunmadı." },

{ t:"0529-04-07", gun:"7 Nisan 529 (Bury)", kesinlik:"gun", b:"Iustinianos Kodeksi'nin ilk baskısı yürürlüğe girdi", tur:"siyaset", devlet:"bizans",
  onem:5, dunya:4, kapsam:"ic", etiket:["siyaset","konu-siyasi","hukuk"],
  yer_id:"İstanbul",
  d:"Iustinianos'un imparatorluk kanunlarını derleyen kodeksinin ilk baskısı, yaklaşık bir yıllık çalışmanın ardından bu tarihli fermanla yürürlüğe sokuldu.",
  kaynak:"J. B. Bury, History of the Later Roman Empire (1923), böl. 23, LacusCurtius (okundu): «The Imperial constitution which introduced it to the world and made it authoritative was dated on April 7, A.D. 529»; çalışma «in little more than a year» · TDV «Bizans» (okundu): «529: the law code (Codex Iustinianus)» (yıl)",
  ic_not:"Yıl iki kaynakta aynı; gün yalnız Bury." },

{ t:"0530-01-01", gun:"(yıl)", b:"Belisarios Dara'da Sâsânîleri yendi", tur:"savas", devlet:"bizans", taraflar:["bizans","sasani"],
  onem:4, dunya:2, kapsam:"dis", etiket:["savas","konu-askeri"],
  d:"530'da Belisarios Dara'da Sâsânî ordusuna karşı zafer kazandı; bu, uzun yıllardan beri Roma'nın İran'a karşı ilk zaferiydi.",
  kaynak:"J. B. Bury (1889), c. I, kitap IV, Pers savaşı bölümü (okundu): «The following year (530) was a year of glory for the Roman name, and for the general Belisarius, who … won his first laurels by a victory at Daras»; kronoloji tablosu «530 Battle of Daras» · Cambridge Medieval History II (1913) (okundu): «the imperial army … well commanded by Belisarius, was able to snatch a signal victory at Dara in 530, the first victory won against Persia for many years» (yıl)",
  ic_not:"Yıl iki yayında (Bury 1889, CMH II) 530; bu iki kaynak birbirinden ayrı yazarlıdır (çift teyit yıl için geçerli). Savaşın günü hiçbirinde okunmadı (Bury 1923 de gün vermedi) — yıl düzeyinde." },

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
  ic_not:"HAKEMLİ KARAR (Kartaca 533/534). Çelişen: atlas kayıtları (olaylar_ortacag_bizans_balkan.js 'Kartaca yeniden Bizans'ın eline geçti' 534; kronoloji_sinir_antik_roma.js 534) ve TDV «Bizans» ('Kuzey Afrika geri alındı' 534, yıl). Okunan: Bury 1923 böl. 17, s. 135 — «The next day (September 15) the army marched in» (Kartaca'ya giriş 15 Eylül 533), s. 137 — «Tricamaron (middle of December, A.D. 533) destroyed the Vandal kingdom», s. 138 — Gelimer Mart'ta teslim; Gibbon, Decline and Fall (c. 7, böl. 41, not): «The conquest of Africa may be dated A.D. 533, September 14» (Institutes ön sözü 21 Kasım 533'e atıfla); Bury 1889 (c. I, kitap IV): sefer Haziran 533'te yola çıktı, ilk çarpışma Eylül'de Ad Decimum'da; Elton/DIR «Justinian» (1998): 533'te sefer, «new African prefecture (created April, 534)». KARAR: iki bağımsız kaynak (Bury, Gibbon) Kartaca'nın alınışını/Afrika fethini 533 Eylül'e koyar; TDV'nin 534'ü Vandal krallığının fiilî sonu (Gelimer teslimi, Mart 534) ve Afrika vilayetinin kuruluşu (Nisan 534, Elton) ile uyumlu — farklı olay, çelişki değil. SEÇİLEN: Kartaca girişi 15 Eylül 533 (Bury); Gibbon'un 14 Eylül'ü Ad Decimum çarpışması/fetih günü olarak okunur (Bury'de 13 Eylül Tunus yaklaşması, 15 Eylül giriş), 14 vs 15 farkı beyan edilir; gün tek kaynak (Bury) kaldı, çift teyit YOK. 534 maddelerinin 'Kartaca' diye değil 'Vandal krallığının sonu / Afrika'nın teslimi' diye okunması önerilir; bu dosya onlara dokunmadı." },

{ t:"0533-11-21", gun:"21 Kasım 533 (Bury)", kesinlik:"gun", b:"Institutiones (hukuk ders kitabı) yürürlüğe sokuldu", tur:"siyaset", devlet:"bizans",
  onem:4, dunya:3, kapsam:"ic", etiket:["siyaset","konu-siyasi","hukuk"],
  yer_id:"İstanbul",
  d:"Iustinianos'un hukuk ders kitabı Institutiones, Aralık 533'te yayımlanan Digesta'dan önce 21 Kasım 533 tarihli fermanla ilan edildi.",
  kaynak:"J. B. Bury, History of the Later Roman Empire (1923), böl. 23, LacusCurtius (okundu): dipnot 10, «the prefixed constitution (dated A.D. 533, November 21)»; Digesta «published in December, A.D. 533»",
  ic_not:"Gün yalnız Bury 1923. Digesta'nın günü bu maddede değil, ayrı maddede (16 Aralık 533, çift teyit) yazıldı." },

{ t:"0533-12-16", gun:"16 Aralık 533 (Bury 1889; Gibbon)", kesinlik:"gun", b:"Digesta (Pandectae) yayımlandı", tur:"siyaset", devlet:"bizans",
  onem:4, dunya:3, kapsam:"ic", etiket:["siyaset","konu-siyasi","hukuk"],
  yer_id:"İstanbul",
  d:"Iustinianos'un klasik hukukçu yazılarını derleten Digesta'sı 16 Aralık 533 tarihli fermanla (Tanta) yayımlandı.",
  kaynak:"J. B. Bury (1889), c. I, kitap IV, hukuk bölümü (okundu): «the constitution Tanta … accompanied the publication of the Digest (16th December 533)» · Gibbon, Decline and Fall (c. 7, böl. 41, not, okundu): «the Digest, or Pandects, promulgated A. D. 533, December 16» · J. B. Bury (1923), böl. 23, LacusCurtius (okundu): Digesta «published in December, A.D. 533» (ay)",
  ic_not:"ÇİFT TEYİT: 16 Aralık 533 iki bağımsız yayında (Bury 1889, Gibbon) aynı; Bury 1923 yalnız ay (Aralık) verir, çelişmez. Gibbon notu Digesta'nın ikinci-üçüncü ön sözlerine atıf yapar. Institutes (21 Kasım 533) ayrı maddedir." },

{ t:"0537-12-27", gun:"27 Aralık 537 (TDV Ayasofya)", kesinlik:"gun", b:"Ayasofya (Iustinianos'un kilisesi) açıldı", tur:"kultur", devlet:"bizans",
  onem:5, dunya:3, kapsam:"ic", etiket:["kultur","konu-siyasi"],
  yer_id:"İstanbul",
  d:"Nika'da yanan kilisenin yerine Iustinianos'un yaptırdığı Ayasofya altı yıl içinde tamamlandı ve 27 Aralık 537'de büyük bir törenle açıldı; törene İmparator ve Patrik Menas katıldı.",
  kaynak:"TDV İslâm Ansiklopedisi, «Ayasofya» (islamansiklopedisi.org.tr/ayasofya, okundu): «Ayasofya altı yıl içinde tamamlanarak 27 Aralık 537 günü büyük bir törenle açılmıştır» · J. B. Bury, History of the Later Roman Empire (1923), böl. 15B, LacusCurtius (okundu): «completed in A.D. 537. On December 26, the Emperor and Patriarch Menas held the inaugural ceremonies» · J. B. Bury (1889), kronoloji tablosu (okundu): «537 Completion and dedication of St. Sophia» (yıl)",
  ic_not:"HAKEMLİ KARAR (Ayasofya açılışı 26/27 Aralık 537). Çelişen: TDV «Ayasofya» 27 Aralık; Bury 1923 (böl. 15B) 26 Aralık. Teyit aranan kaynaklar: Gibbon (açılışı yılla geçer, gün yok), Bury 1889 (yalnız 537 yılı), Elton/DIR «Justinian» (537 açılış günü yok; yalnız 558 kubbe çökmesi), Cambridge Medieval History II (gün yok) — hiçbiri 26'yı da 27'yi de doğrulamadı. Kural: TDV'ye karşı aynı günü veren bağımsız iki kaynak çıkmadığı için TDV günü (27 Aralık) kalır. Bury'nin 26 Aralık'ı çelişen tek kaynak olarak beyan edilir. Madde 26'dan 27'ye taşındı. Menas'ın katılımı yalnız Bury'de okundu (d: 'İmparator ve Patrik Menas' o cümleye dayanır). Yıl üç kaynakta 537." },

{ t:"0540-01-01", gun:"(yıl; Elton: Mayıs)", b:"Romalılar Ravenna'ya girdi", tur:"toprak-kazanc", devlet:"bizans", taraflar:["bizans","dogu-got"],
  onem:5, dunya:3, kapsam:"dis", etiket:["toprak-kazanc","konu-askeri"],
  yer_id:"Ravenna",
  d:"Mayıs 540'ta Romalılar Ravenna'ya girdi.",
  kaynak:"Hugh Elton, De Imperatoribus Romanis «Justinian» (James Allan Evans, 1998, okundu): «Thus in May, 540, the Romans entered Ravenna» · J. B. Bury (1889), c. I, kronoloji tablosu (okundu): «540 Ravenna taken. Belisarius' triumph» (yıl)",
  ic_not:"Yıl iki bağımsız kaynakta (Evans/DIR, Bury 1889) 540; ay yalnız Evans'ta (Mayıs); gün hiçbirinde okunmadı. Bury 1923 böl. 18A'da bu gün bulunamamıştı. Gotların teslim şartları ve Belisarios'un rolü okunan cümlede yok, yazılmadı." },

{ t:"0542-01-01", gun:"(yıl)", b:"Büyük veba Konstantinopolis'e ulaştı", tur:"kultur", devlet:"bizans",
  onem:5, dunya:4, kapsam:"ic", etiket:["kultur","konu-siyasi"],
  yer_id:"İstanbul",
  d:"542'de Avrupa'da ilk kez görülen büyük veba Konstantinopolis'te ortaya çıktı.",
  kaynak:"Hugh Elton, De Imperatoribus Romanis «Justinian» (Evans, 1998, okundu): «the plague, which appeared in Constantinople in 542, for the first time in Europe» · J. B. Bury (1889), c. I, kitap IV, böl. 6 «The Great Plague» (okundu): «The great plague of 542 a.d.»; tablo: «542 The Great Plague» · Gibbon, Decline and Fall, böl. 43 (c. 7, okundu): «542 Plague — its origin and nature»",
  ic_not:"Yıl üç bağımsız kaynakta 542 (Evans/DIR, Bury 1889, Gibbon) — çift teyit (yıl). Borç listesindeki '541-542' aralığının 541 kısmı hiçbir kaynakta okunmadı (Bury: Pers'e 542 yazında geçti). Gün ve ay yok. Ölü sayısı vb. okunmadığı için yazılmadı." },

{ t:"0552-01-01", gun:"(yıl)", b:"Busta Gallorum'da Totila yenildi ve öldü; Mons Lactarius'ta Gotlar bozguna uğradı", tur:"savas", devlet:"bizans", taraflar:["bizans","dogu-got"],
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

{ t:"0554-08-13", gun:"13 Ağustos 554 (Idibus Augusti)", kesinlik:"gun", b:"Pragmatica Sanctio ile İtalya'nın idaresi düzenlendi", tur:"siyaset", devlet:"bizans",
  onem:4, dunya:2, kapsam:"ic", etiket:["siyaset","konu-siyasi","hukuk"],
  yer_id:"Ravenna",
  d:"Iustinianos'un Narses ve Antiochos'a hitaben çıkardığı kanun 13 Ağustos 554'te İtalya'nın yönetimini düzenledi.",
  kaynak:"J. B. Bury, History of the Later Roman Empire (1923), böl. 19D, LacusCurtius (okundu): kanun Narses ve Antiochos'a hitaben «in August A.D. 554»",
  ic_not:"HAKEMLİ KARAR (dalga 4): 13 AĞUSTOS 554. Üçüncü kaynak: Fontes Iustitiae (fontesistrie.eu/554_IPS, okundu): metnin kendi tarih satırı «Pragmatican data Idibus augusti Constantinopolio», editör tarihi 13 Ağustos 554 verir. Ağustos'ta Idus 13'üne düşer (Roma takvimi; hesap, kaynak değil), yani Gibbon'un 15 Ağustos'u belgenin kendi tarih formülüyle bağdaşmaz (Gibbon notu 18. yy., Julian Antecessor'a dayanır). Bury 1923 ay (Ağustos) ile uyumlu. Okunmayan: Oxford Dictionary of Byzantium «Sanctio Pragmatica» (403; arama özeti 13 Ağustos der, sayılmadı), Corpus basması. Önceki not: Bury 1923 yalnız ay (Ağustos); Gibbon (c. 7, böl. 41, not, okundu): «it is dated August 15, A.D. 554; is addressed to Narses … and to Antiochus» (fermanın aldığı tarih, Julian Antecessor'dan). Tek gün veren kaynak Gibbon (18. yy; ikinci akademik teyit yok); 13 Ağustos 554 (hatıra) hiçbir kaynakta OKUNMADI. Bu yüzden gün yazılmadı, t yıl düzeyinde kaldı — HAKEMLİK SÜRÜYOR: okunan Gibbon (15 Ağustos), okunamayan Novellae eki / modern edisyonlar. Yazılan ayrıntı yalnız okunan cümle: Narses ve Antiochos'a hitap." },

{ t:"0555-01-01", gun:"(yıl)", b:"Po'nun güneyindeki bütün İtalya yeniden imparatorluk idaresine girdi", tur:"toprak-kazanc", devlet:"bizans",
  onem:5, dunya:4, kapsam:"dis", etiket:["toprak-kazanc","konu-askeri"],
  yer_id:"Ravenna",
  d:"555 baharında Capsa teslim olunca Po'nun güneyindeki bütün İtalya yeniden imparatorluk idaresine girdi; Verona ve Brixia ise 562'de geri alındı.",
  kaynak:"J. B. Bury, History of the Later Roman Empire (1923), böl. 19C, LacusCurtius (okundu): «Capsa surrendered … (A.D. 555)»; «All Italy south of the Po was now restored to the Imperial authority»; Verona ve Brixia 562 · TDV İslâm Ansiklopedisi, «Bizans» (okundu): «555: Italy was taken back from the Ostrogoths» (yıl)",
  ic_not:"HAKEMLİ KARAR (İtalya 552/553/554/555): atlasta 553 ('Ostrogot Krallığı sona erdi', kronoloji_sinir_antik_roma.js) ve 554 (sınır maddesi) var. TDV «Bizans» 555. Okunan: Bury 1923 böl. 19C — Gotların kesin yenilgisi 552 (Busta Gallorum, Mons Lactarius), 555 baharında Capsa teslimi ve 'Po'nun güneyi'nin tamamen alınışı; Gibbon (c. 7, böl. 41, not) — Procopius'un eserini yazan 'İtalya'nın nihai fethi tarihinden (A.D. 555) önce' yayımladığını söyler, yani Gibbon da İtalya'nın tam fethini 555'e koyar; Gibbon'un içindekiler tablosu 552: Totila ve Teias'ın yenilgisi/ölümü; Bury 1889 (kronoloji tablosu): '553 Teias defeated on the Draco. End of Ostrogothic war' (1889 baskısında savaşın sonu 553; Bury 1923'te 552'ye çekilmiş, düzeltme gerekçesi okunmadı). KARAR: üç bağımsız kaynak (TDV, Bury 1923, Gibbon) 'İtalya'nın (Po güneyi) geri alınışı = 555' der. 552 = Gotların kesin yenilgisi, 553 = Bury 1889'a göre savaşın sonu (Teias'ın ölümü) — 'krallık sona erdi' olarak 552-553 savunulabilir ama İtalya'nın alınış yılı olarak 555 seçilir. 554: Pragmatica Sanctio (ayrı madde) — İtalya yönetiminin düzenlenişi, fethin tamamlanışı değil. Atlas 553 ve 554 sınır maddelerine bu dosya dokunmadı; 555'e alınması (ya da 'Gotların yenilgisi' diye yeniden adlandırılması) önerilir." },

{ t:"0558-05-07", gun:"7 Mayıs 558 (TDV Ayasofya)", kesinlik:"gun", b:"Ayasofya'nın kubbesi çöktü", tur:"kultur", devlet:"bizans",
  onem:3, dunya:1, kapsam:"ic", etiket:["kultur"],
  yer_id:"İstanbul",
  d:"7 Mayıs 558'de Ayasofya'nın kubbesinin doğu tarafı çöktü.",
  kaynak:"TDV İslâm Ansiklopedisi, «Ayasofya» (okundu): «7 Mayıs 558’de kubbenin doğu tarafının çökmesi üzerine» (557 depremi sonrası) · J. B. Bury, History of the Later Roman Empire (1923), böl. 15B, LacusCurtius (okundu): «The dome collapsed in May A.D. 558» · Hugh Elton, De Imperatoribus Romanis «Justinian» (Evans, 1998, okundu): «in May of the following year, the dome of Justinian's new Hagia Sophia collapsed» · Gibbon (c. 7, okundu): çöken kubbenin 'doğu kısmı' (558, gün yok)",
  ic_not:"Yıl ve ay (Mayıs 558) üç bağımsız kaynakta (TDV, Bury, Evans/DIR) aynı; GÜN (7) yalnız TDV'de — gün çift teyitli değil. 'Doğu tarafı' TDV ve Gibbon'da ortak. Eski 'hatıra' 7 Mayıs şimdi TDV'de OKUNDU." },

{ t:"0562-12-24", gun:"24 Aralık 562 (Bury; TDV)", kesinlik:"gun", b:"Yeniden yapılan Ayasofya'ya İmparator törenle girdi", tur:"kultur", devlet:"bizans",
  onem:3, dunya:1, kapsam:"ic", etiket:["kultur"],
  yer_id:"İstanbul",
  d:"Çöken kubbenin onarımı 562'de bitti; Noel arifesinde (24 Aralık) yenilenen Ayasofya yeniden ibadete açıldı ve İmparator törenle girdi.",
  kaynak:"J. B. Bury, History of the Later Roman Empire (1923), böl. 15B, LacusCurtius (okundu): «Restoration finished in A.D. 562. On Christmas Eve the Emperor solemnly entered it» · TDV İslâm Ansiklopedisi, «Ayasofya» (okundu): «bu defa 24 Aralık 562’de ibadete açılmıştır»",
  ic_not:"ÇİFT TEYİT: 24 Aralık 562 iki bağımsız akademik kaynakta (Bury: Noel arifesi = 24 Aralık; TDV: açık '24 Aralık 562') aynı. İnce fark: Bury 'imparatorun törenle girişi', TDV 'ibadete açılış' der — aynı gün." },

{ t:"0565-11-14", gun:"14 Kasım 565", kesinlik:"gun", b:"II. Iustinos tahta çıktı", tur:"hukumdar", devlet:"bizans",
  onem:3, dunya:3, kapsam:"dis", etiket:["siyaset","konu-siyasi","konu-kisiler"],
  yer_id:"İstanbul",
  d:"Iustinianos'un ardından II. Iustinos imparator oldu; saltanatında İran'la savaş yeniden başladı.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» (okundu): «II. Iustinos 565-578»; «I. Iustinianos batıdaki fetihleri yapabilmek için doğu sınırında barışı İran'a haraç ödeyerek sağlamıştı … Iustinos devrinde (565-578) savaş yeniden başladı»",
  ic_not:"Cülûs günü: Mango-Scott 1997 (Theophanes AM 6058) «on 14 November of the 14th indiction, Justinian's nephew Justin became emperor»; Cambridge Medieval History II (1913), Diehl bölümü: Iustinos saray muhafızları arasında yükseltildi «(14 Nov. 565)». Iustinianos'un ölüm günüyle (kisiler_bizans_r3 ve ana veri 14 Kasım 565) aynı gün; iki bağımsız akademik kaynak. Dalga 4 hakem kararı." },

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

{ t:"0628-04-08", gun:"8 Nisan 628 (CMH II)", kesinlik:"gun", b:"Herakleios İran'la barışı kabul etti; savaşın bittiğini başkente bildirdi", tur:"antlasma", devlet:"bizans", taraflar:["bizans","sasani"],
  onem:5, dunya:4, kapsam:"dis", etiket:["diplomasi","konu-askeri"],
  d:"3 Nisan 628'de Sâsânî sarayından bir elçi II. Hüsrev'in öldürüldüğünü ve oğlu Şîrûye'nin tahta çıktığını bildirip barış önerdi; Herakleios kabul etti. 8 Nisan'da Sâsânî elçiliği Ktesifon'a döndü, İmparator da geri dönüş yoluna girip başkente savaşın bittiğini yazdı. Barış, haçın iadesini ve Sâsânî ordularının Roma topraklarını boşaltmasını içeriyordu.",
  kaynak:"Cambridge Medieval History, c. II (1913), Herakleios bölümü (archive.org cambridgemedieva0002jbbu, okundu): «on 3 April 628 an envoy from the Persian court reached Ganzaca announcing the violent death of Chosroes and the accession of his son Siroes; the latter offered to conclude peace … On 8 April the embassy left for Ctesiphon, while on the same day the Emperor turned his face homeward and in a despatch to the capital, announcing the end of the struggle»; «the peace of 628 … the restoration of the Cross and the evacuation of the Empire's territory by the armies of Persia» · TDV İslâm Ansiklopedisi, «Herakleios» (okundu): «Herakleios Ocak 628’de II. Hüsrev’in sığındığı Destgird’e girdi … Yerine geçen oğlu Şîrûye Herakleios ile barış yaptı» · Gibbon, böl. 46 (c. 8, okundu): «628 He is deposed … Treaty of peace between the two empires» · J. B. Bury (1889), c. II, kitap V (okundu): «The peace made between Heraclius and Siroes forms the conclusion of the Persian war»",
  ic_not:"HAKEMLİ KARAR (savaşın bitişi 628/629): dört bağımsız kaynak (CMH II, TDV, Gibbon, Bury 1889) barışı 628'e koyar; 629'u veren okunmadı. TDV 629'dan söz eder yalnız Herakleios'un 'Basileus' unvanını 629'dan sonra kullanması ve Mûte (Eylül 629) bağlamında; CMH II 'precise terms uncertain' der ve Şîrûye'nin kabulünü 'Feb.-Sept. 628' arasına koyar, Sahrbarâz'ın şartlara uyması ise belirsiz kalır — yani boşaltmanın ve haç iadesinin fiilî tamamlanışı 629'a taşmış olabilir ama 629 tarihi okunan hiçbir kaynakta açık değildir. SEÇİLEN: savaşın bitişi (barış) 628. GÜN: 8 Nisan yalnız CMH II'de (İmparator'un savaşın bittiği bildirimi); TDV Ocak 628'de Destgird'e giriş ve sonrasında barışı söyler, kesin barış günü vermez — gün çift teyitli değildir ve 8 Nisan 'nihai antlaşma' değil, İmparator'un barışı kabul ettiği ve bitişi bildirdiği gündür. Mısır'ın boşaltılışı ayrı olaydır (atlasta 628/629; bu dosyada okunmadı)." },

{ t:"0638-01-01", gun:"(yıl)", b:"Herakleios Ekthesis'i yayımladı: tek iradeciliği (monotelitizm) savunan ferman", tur:"din", devlet:"bizans",
  onem:4, dunya:2, kapsam:"ic", etiket:["din","konu-siyasi"],
  yer_id:"İstanbul",
  d:"Herakleios monotelitizmi savunan Ekthesis fermanını yayımladı.",
  kaynak:"TDV İslâm Ansiklopedisi, «Herakleios» (okundu): «638: Ekthesis, monotelitizmi savunan ferman» (yıl) · J. B. Bury (1889), c. II (okundu): «In the eleventh indiction, 638, the year of the publication of the Ecthesis» · Cambridge Medieval History II (1913), böl. XIII (okundu): Ekthesis'in Sergios'un kaleme aldığı ve Herakleios'un dönüşünde imzaladığı metin olduğu; Sergios 9 Aralık 638'de öldü",
  ic_not:"Yıl: TDV 638; Bury 1889 (c. II): «in the eleventh indiction, 638, the year of the publication of the Ecthesis»; CMH II (c. XIII, yılı 638'e bağlayan akış): Ekthesis Sergios tarafından kaleme alınmış (636), Herakleios'un doğudan dönüşünde imzalanıp ilan edilmiş, Sergios 9 Aralık 638'de ölmüş; Gibbon (böl. 47 içindekiler) 639 yazar. Üç kaynak 638 (TDV, Bury 1889, CMH II dolaylı), tek kaynak 639 → 638 kalır (Gibbon'un 639'u Sergios'un ölümünden sonraya düşer, Bury'nin kesin ifadesiyle çelişir). CMH II metni 'composed (636)' der: yazım yılı ile ilan yılı farklıdır, madde ilan yılını (638) kullanır. Gün hiçbirinde okunmadı. Fermanın amacı ve sonucu TDV parçasında yok; yazılmadı. Aynı yıl Kudüs teslimi atlasta 638-01-23 ile var." },

];
