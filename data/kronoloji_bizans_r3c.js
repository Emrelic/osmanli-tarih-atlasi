// =====================================================================
// BİZANS (DOĞU ROMA) İMPARATORLUĞU — KRONOLOJİ · 867-1081 (dilim R3c)
// Makedonya hanedanı ve Dukaslar: I. Basileios'un cülûsundan I. Aleksios
// Komnenos'un isyanına. Roma programı, 8 Aralık 2026.
//
// Şema `data/kronoloji_bizans.js` ile aynıdır (onem: Bizans için ağırlık,
// dunya: olayın devletler sistemine etkisi; ikisi de iyilik/kötülük skalası
// değildir). `kimlik` YAZILMADI (VERI-YAPISI: kimliği araç verir).
//
// KAYNAKLAR (bu oturumda açılıp OKUNAN):
//  [TDV]  TDV İslâm Ansiklopedisi, «Bizans» — islamansiklopedisi.org.tr/bizans
//         (okundu; madde 867-1081 için çoğunlukla yalnız yıl verir, gün yalnız
//         Malazgirt 26 Ağustos 1071).
//  [DIR-BII] C. Holmes, «Basil II (976-1025)», De Imperatoribus Romanis
//         (roman-emperors.sites.luc.edu/basilii.htm) — okundu.
//  [DIR-ZOE] L. Garland, «Zoe and Theodora (1028-1042)», De Imperatoribus
//         Romanis (roman-emperors.sites.luc.edu/zoep.htm) — okundu.
//  [DIR-NIK] D. R. F. Maynard, «Nicephorus III Botaniates (1078-1081)», De
//         Imperatoribus Romanis (roman-emperors.sites.luc.edu/nickiii.htm) — okundu.
// OKUNMADI / ULAŞILAMADI: Britannica (HTTP 403), PBW (bot koruması),
//  Oxford Dictionary of Byzantium, Treadgold, Ostrogorsky, Skylitzes, Psellos
//  (metin açılmadı). Günü yalnız Vikipedi/arama özetinde gördüğüm tarihler
//  (867-09-24 Michael III; 869-870 konsili maddesi SİLİNDİ; 917-08-20 Anchialos;
//  941 Rus saldırısı; 1054-07-16 Humbert bulası; 1025-12-15 Basileios II ölümü)
//  DAYANAK SAYILMADI: ya yıl yazıldı ya madde alınmadı.
//
// ZATEN VAR (yazılmadı): 961 Girit · 962 Halep · 965 Tarsus/Misis ·
//  969-10-28 Antakya · 963/969 Nikephoros Phokas cülûs/ölümü ve Tzimiskes ·
//  971 Preslav, Dorostolon · 986 Traian Kapısı · 988 Kiev vaftizi · 1001 Sofya ·
//  1014 Kleidion, Samuil · 1018 Bulgar topraklarının katılması · 1045 Ani ·
//  1054-07-20 Ayrılık · 1059 Melfi · 1064 Ani/Alparslan · 1071 Bari ·
//  1071-08-26 Malazgirt · 1075-77 Batı Anadolu kayıpları (sınır dosyaları) ·
//  1081-04-01 Aleksios İstanbul'da.
//
// ÇELİŞKİ: TDV «Bizans» Ani'nin alınışını 1065 yazar; olaylar_ortacag_anadolu_
//  _kafkasya.js 1064 yazar (bu dosyada Ani maddesi yok; bildirildi).
//  Vaspurakan'ın devri: TDV 1021, Holmes «1016, 1019 ya da 1021-22 (belirsiz)».
// =====================================================================
window.KRONOLOJI_BIZANS_R3C = [

// ═══════════ I. MAKEDONYA HANEDANI'NIN KURULUŞU (867-912) ═══════════
{ t:"867-09-23", gun:"23 Eylül 867", b:"III. Mikhail öldürüldü, I. Basileios tahta çıktı — Makedonya hanedanı başladı", tur:"hukumdar",
  onem:5, dunya:2, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler","konu-hanedan"],
  yer_id:"İstanbul",
  d:"Sarayda ortak imparator ilan edilen Basileios, III. Mikhail'in öldürülmesinin ardından tek hükümdar oldu. Kurduğu hanedan Bizans'ı yaklaşık iki yüzyıl yönetecek ve imparatorluğun en parlak çağını yaşatacaktı.",
  kaynak:"J. B. Bury, A History of the Eastern Roman Empire from the Fall of Irene to the Accession of Basil I (802-867), London 1912, Appendix VII — «Michael III. came to the throne January 21, 842, and died September 23, 867 … Basil was his colleague (from May 26, 866)» (okundu) · TDV İslâm Ansiklopedisi, «Bizans» https://islamansiklopedisi.org.tr/bizans — «867» (okundu; yalnız yıl)",
  ic_not:"Gün tek akademik kaynaktan (Bury 1912): 23 Eylül 867; tek kaynak, çift teyit YOK. Vikipedi'de görülen 24 Eylül dayanak sayılmadı. Finlay (Book II, I. Basileios) gün vermez; De Imperatoribus Romanis dizininde Basileios I ve Mikhail III için deneme bağlantısı yok." },

{ t:"886-01-01", gun:"(yıl)", b:"I. Basileios öldü, VI. Leon tahta çıktı", tur:"hukumdar",
  onem:4, dunya:1, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler","konu-hanedan"],
  yer_id:"İstanbul",
  d:"Hanedanın kurucusunun ölümüyle oğlu Leon (Bilge) hükümdar oldu. Leon'un yirmi altı yıllık saltanatında Bizans hukuku Yunanca yeniden düzenlendi, ama Bulgar tehdidi büyüdü.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» https://islamansiklopedisi.org.tr/bizans — «886 Leon VI» (okundu; yalnız yıl)" },

{ t:"913-01-01", gun:"(yıl)", b:"VII. Konstantinos çocuk yaşta tahta geçti (Aleksandros'un kısa saltanatı sona erdi)", tur:"hukumdar",
  onem:4, dunya:1, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler","konu-hanedan"],
  yer_id:"İstanbul",
  d:"VI. Leon'un kardeşi Aleksandros 912-913'te kısa süre hükümdar kaldı; ardından Leon'un oğlu VII. Konstantinos (Porphyrogennetos) tahtın sahibi oldu. Çocuk imparatorun yaşı, naiplik ve komutan rekabeti on yıllarca sürecek iktidar mücadelesini açtı.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» https://islamansiklopedisi.org.tr/bizans — «912-913 Aleksandros; 913-959 Konstantinos VII» (okundu; yalnız yıl)" },

// ═══════════ II. LEKAPENOSLAR ve ŞARKTA GENİŞLEME (920-969) ═══════════
{ t:"920-01-01", gun:"(yıl)", b:"I. Romanos Lekapenos ortak imparator oldu", tur:"hukumdar",
  onem:4, dunya:1, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler"],
  yer_id:"İstanbul",
  d:"Donanma komutanı Romanos, genç imparatorun kayınpederi olarak taç giyip fiilen devleti yönetti. Yirmi dört yıllık yönetimi Bulgar savaşını barışla bitirdi ve şarktaki yeni saldırıların zeminini hazırladı.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» https://islamansiklopedisi.org.tr/bizans — «920-944 Romanos I Lekapenos» (okundu; yalnız yıl)",
  ic_not:"17 Aralık 920 günü arama özetinde görüldü (akademik kaynak okunmadı); yıl yazıldı." },

{ t:"934-01-01", gun:"(yıl)", b:"Kourkouas Malatya'yı aldı — Doğu seferlerinin başlangıcı", tur:"toprak-kazanc",
  onem:4, dunya:2, kapsam:"dis", etiket:["savas","toprak-kazanc","konu-askeri"],
  yer_id:"Malatya", taraflar:["bizans"],
  d:"Komutan Kourkouas'un Malatya'yı alması, Bizans'ın Fırat yöresine doğru yüz yıllık ilerleyişinin ilk büyük basamağı oldu. Bundan sonra Doğu sınırı, Müslüman emirlikleri arasındaki ayrılıktan yararlanılarak sistematik biçimde genişletildi.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» https://islamansiklopedisi.org.tr/bizans — «934: Kurkuas Malatya'yı aldı» (okundu; yalnız yıl)" },

{ t:"943-01-01", gun:"(yıl)", b:"Bizans orduları Meyyafarikin, Amid, Dara ve Nusaybin'i aldı", tur:"toprak-kazanc",
  onem:4, dunya:2, kapsam:"dis", etiket:["savas","toprak-kazanc","konu-askeri"],
  yer_id:"", kapsam_genis:true, taraflar:["bizans"],
  d:"Kourkouas'un seferleri Yukarı Mezopotamya'nın bu şehirlerini Bizans'a kattı. Bizans sınırı, yüzyıllar sonra ilk kez Dicle-Fırat arasında derinleşti.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» https://islamansiklopedisi.org.tr/bizans — «943: Meyyafarikin, Âmid, Dara, Nusaybin» (okundu; yalnız yıl)" },

{ t:"944-01-01", gun:"(yıl)", b:"I. Romanos oğulları tarafından devrildi; VII. Konstantinos tek başına hükümdar oldu", tur:"hukumdar",
  onem:4, dunya:1, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler","konu-hanedan"],
  yer_id:"İstanbul",
  d:"Romanos, kendi oğullarının darbesiyle tahttan indirildi; ardından Makedonya hanedanının meşru varisi VII. Konstantinos iktidarı tek başına devraldı. Böylece Lekapenos kolu eski hanedana yerini bıraktı.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» https://islamansiklopedisi.org.tr/bizans — «944» (okundu; yalnız yıl)",
  ic_not:"Darbe günü kaynaklarda 16 ya da 20 Aralık 944 diye değişir (arama özeti; akademik metin okunmadı); yıl yazıldı. Oğulların da tasfiyesi 27 Ocak 945 olarak anılır." },

{ t:"959-01-01", gun:"(yıl)", b:"VII. Konstantinos öldü, II. Romanos tahta çıktı", tur:"hukumdar",
  onem:3, dunya:1, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler","konu-hanedan"],
  yer_id:"İstanbul",
  d:"Uzun yıllar yazar ve devlet adamı olarak yönetmiş imparatorun ölümüyle oğlu II. Romanos hükümdar oldu. Dört yıllık kısa saltanatında ordu komutanları, özellikle Nikephoros Phokas, devletin gerçek gücü hâline geldi.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» https://islamansiklopedisi.org.tr/bizans — «959-963 Romanos II» (okundu; yalnız yıl)" },

{ t:"965-01-01", gun:"(yıl)", b:"Kıbrıs Müslümanlardan geri alındı", tur:"toprak-kazanc",
  onem:4, dunya:2, kapsam:"dis", etiket:["savas","toprak-kazanc","konu-askeri","konu-deniz"],
  yer_id:"Lefkoşa", taraflar:["bizans"],
  d:"II. Nikephoros Phokas'ın komutanları adayı yeniden Bizans yönetimine kattı. Kıbrıs, Girit'in ardından Doğu Akdeniz'in ikinci büyük kazancı oldu ve Suriye seferlerinin deniz yolunu güvene aldı.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» https://islamansiklopedisi.org.tr/bizans — «965: Kıbrıs Müslümanlar'dan geri alındı» (okundu; yalnız yıl)" },

// ═══════════ III. TZİMİSKES ve II. BASİLEİOS (969-1025) ═══════════
{ t:"974-01-01", gun:"(yıl)", b:"Tzimiskes'in orduları Cezire'ye (Yukarı Mezopotamya) ilerledi", tur:"savas",
  onem:3, dunya:2, kapsam:"dis", etiket:["savas","konu-askeri"],
  yer_id:"", kapsam_genis:true, taraflar:["bizans","abbasi"],
  d:"Bizans orduları Cezire'ye girerek Abbâsî sınır bölgesinde baskı kurdu. Seferler imparatorluğun Doğu'da en uzağa ulaştığı yıllara aittir.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» https://islamansiklopedisi.org.tr/bizans — «974: Cezire'ye ilerleme» (okundu; yalnız yıl)" },

{ t:"975-01-01", gun:"(yıl)", b:"Tzimiskes Beyrut ve Şam yöresine ulaştı; Kudüs girişimi sonuçsuz kaldı", tur:"savas",
  onem:3, dunya:2, kapsam:"dis", etiket:["savas","konu-askeri"],
  yer_id:"", kapsam_genis:true, taraflar:["bizans","fatimi"],
  d:"Suriye seferinde Bizans ordusu Beyrut'un kuzeyine ve Şam civarına çıktı; Filistin'in artık Fâtımîler'in elinde olması yüzünden Kudüs'e yönelen girişimden sonuç alınamadı. Bu, Bizans'ın Suriye'deki ilerleyişinin en uç noktasıdır.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» https://islamansiklopedisi.org.tr/bizans — «975: Beyrut'un kuzeyi, Şam yöresi; Kudüs girişimi» (okundu; yalnız yıl)" },

{ t:"976-01-01", kesinlik:"ay", gun:"Ocak 976 (gün yok)", b:"Tzimiskes öldü; genç II. Basileios fiilen iktidarı aldı", tur:"hukumdar",
  onem:5, dunya:2, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler","konu-hanedan"],
  yer_id:"İstanbul",
  d:"Tzimiskes'in ölümüyle yirmi yaşlarındaki II. Basileios yetişkin hükümdar olarak iktidara geçti; elli yıllık saltanatı Bizans'ın en geniş sınırlarına ulaşmasını sağlayacaktı. Başlangıçta komutan ailelerinin isyanlarıyla boğuşmak zorunda kaldı.",
  kaynak:"C. Holmes, «Basil II (976-1025)», De Imperatoribus Romanis, roman-emperors.sites.luc.edu/basilii.htm — «When [Tzimisces] died in January 976, Basil aged about twenty, assumed adult rule.» (okundu)" },

{ t:"978-06-19", gun:"19 Haziran 978", b:"Pankaleia Savaşı: Bardas Skleros'un isyancı ordusu imparatorluk ordusunu yendi", tur:"isyan",
  onem:4, dunya:1, kapsam:"ic", etiket:["isyan","savas","konu-askeri","konu-isyan"],
  yer_id:"", kapsam_genis:true,
  d:"976'da isyan eden komutan Bardas Skleros, Anadolu'da Basileios'un ordusuna karşı kesin bir zafer kazandı. Genç imparatorun tahtı bir süre ciddi tehlikeye girdi.",
  kaynak:"C. Holmes, «Basil II (976-1025)», De Imperatoribus Romanis, roman-emperors.sites.luc.edu/basilii.htm — «the first at Pankaleia on June 19, 978, which Sclerus won» (Yahya'ya atfen; okundu)" },

{ t:"979-03-24", gun:"24 Mart 979", b:"Bardas Phokas Skleros'u yendi; Skleros Bağdat'a sığındı, ilk büyük isyan bitti", tur:"isyan",
  onem:4, dunya:1, kapsam:"ic", etiket:["isyan","savas","konu-askeri","konu-isyan"],
  yer_id:"Bağdat",
  d:"Basileios'un çağırdığı Bardas Phokas, ikinci çarpışmada Skleros'u bozguna uğrattı. Yenilen isyancı Abbâsîler'e sığındı ve ilk iç savaş sona erdi.",
  kaynak:"C. Holmes, «Basil II (976-1025)», De Imperatoribus Romanis, roman-emperors.sites.luc.edu/basilii.htm — «the second at an unknown location on March 24, 979, where Phocas was victorious»; Skleros 979'da Bağdat'ta «sanctuary» (okundu)",
  ic_not:"Yer belirsiz (Holmes: bilinmeyen yer; Forsyth: Basilica Therma). Gün Yahya'ya dayanır." },

{ t:"987-01-01", gun:"(yıl)", b:"Bardas Phokas ve Skleros'un ikinci isyanı: iç savaş yeniden başladı", tur:"isyan",
  onem:4, dunya:1, kapsam:"ic", etiket:["isyan","konu-isyan","konu-siyasi"],
  yer_id:"", kapsam_genis:true,
  d:"Phokas 987 Ağustos ya da Eylül'ünde imparatorluğunu ilan etti; Skleros da Bağdat'tan dönerek isyana katıldı. Basileios, devletin yönetimini kendi kaderiyle ilgili bir meşruiyet sınavında buldu.",
  kaynak:"C. Holmes, «Basil II (976-1025)», De Imperatoribus Romanis — «by August or September [987] at the very latest» Phocas'ın ilanı; Skleros'un 987'de dönüşü (okundu)" },

{ t:"989-04-13", gun:"13 Nisan 989", b:"Abydos Savaşı: II. Basileios Bardas Phokas isyanını bastırdı", tur:"isyan",
  onem:5, dunya:2, kapsam:"ic", etiket:["isyan","savas","konu-askeri","konu-isyan"],
  yer_id:"", kapsam_genis:true,
  d:"Çanakkale Boğazı kıyısında imparator bizzat ordunun başına geçip Phokas'ın ordusuyla çarpıştı. Zafer, komutan ailelerinin tahta uzun süreli tehdidini kırdı ve Basileios'u gerçek hâkim yaptı; Kiev'den gelen Rus birlikleri bu seferde imparatorun yanındaydı.",
  kaynak:"C. Holmes, «Basil II (976-1025)», De Imperatoribus Romanis — «On April 13th 989 the emperor took the field against Phocas in battle at Abydus» (okundu)",
  ic_not:"Çarpışmanın sonucu (Phokas'ın ölümü) metnin okunan kısmında açıkça alıntılanmadı; sonuç genel bilgidir. Rus birlikleri için bkz. aynı kaynak: «Late 988 or early 989» Chrysopolis." },

{ t:"989-01-01", gun:"(yıl)", b:"Kiev'den gelen Rus birlikleri Basileios'a Chrysopolis'te yardım etti", tur:"ittifak",
  onem:4, dunya:3, kapsam:"dis", etiket:["savas","konu-askeri","konu-diplomasi"],
  yer_id:"İstanbul", taraflar:["bizans","kiev-rusu"],
  d:"Kiev Prensi Vladimir'in gönderdiği Rus askerleri, isyancı komutan Delphinas'a karşı Chrysopolis'te Basileios'un yanında savaştı. Bu birlikler Bizans imparatorlarının sonraki yüzyılların seçkin muhafızı olacak Rus-Varyag askerlerinin çekirdeği sayılır.",
  kaynak:"C. Holmes, «Basil II (976-1025)», De Imperatoribus Romanis — Rus birlikleri Chrysopolis'te Calocyrus Delphinas'a karşı, «Late 988 or early 989» (okundu)",
  ic_not:"Holmes metni «Varangian Guard» ifadesini kullanmaz; muhafız kurumuna bağlama bu maddenin yorumudur ve kesin dayanak sayılmamalıdır. Yıl 988 sonu/989 başı olduğundan 989'a yazıldı." },

{ t:"996-01-01", gun:"(yıl)", b:"II. Basileios'un 996 Novellası: soylu toprak sahiplerinin köy topraklarını geri verme zorunluluğu", tur:"kanun",
  onem:4, dunya:1, kapsam:"ic", etiket:["kanun","konu-siyasi","konu-iktisat"],
  yer_id:"İstanbul",
  d:"İmparator, güçlü toprak sahiplerinin 927'den beri özgür köylü köylerinde edindiği toprakların bedelsiz iade edilmesini emretti. Kararın amacı vergi ve asker kaynağı olan köylü sınıfını büyük toprak sahiplerine karşı korumaktı.",
  kaynak:"C. Holmes, «Basil II (976-1025)», De Imperatoribus Romanis — «Novel of 996»: 927'den beri 'güçlüler'in köylerde edindiği mülkler (okundu)" },

{ t:"1000-01-01", gun:"(yıl)", b:"Tao (Davit'in mirası) Bizans'a bağlandı; Gürcü sınırında kaleler garnizona alındı", tur:"toprak-kazanc",
  onem:4, dunya:2, kapsam:"dis", etiket:["toprak-kazanc","konu-askeri","konu-diplomasi"],
  yer_id:"", kapsam_genis:true, taraflar:["bizans"],
  d:"Tao hükümdarı Davit'in ölümünün ardından Basileios kuzeydoğuya yürüyüp mirası aldı ve başlıca kaleleri garnizona bağladı. 1001'de Gürcü hükümdarı Gurgen'in saldırısı Bizans ordusunca püskürtüldü.",
  kaynak:"C. Holmes, «Basil II (976-1025)», De Imperatoribus Romanis — David of Tao'nun ölümü ve Basileios'un Tao kalelerini garnizona alması, 1000-1001 (okundu)" },

{ t:"1001-01-01", gun:"(yıl)", b:"Fâtımîler'le barış: Doğu sınırı güvence altına alındı", tur:"antlasma",
  onem:4, dunya:2, kapsam:"dis", etiket:["antlasma","konu-diplomasi"],
  yer_id:"", kapsam_genis:true, taraflar:["bizans","fatimi"],
  d:"II. Basileios, Fâtımî halifeliğiyle Suriye sınırını belirleyen bir barış yaptı. Bu barış çok az sarsılarak 1016'ya kadar sürdü ve imparatora güçlerini Balkanlar'a yöneltme imkânı verdi.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» https://islamansiklopedisi.org.tr/bizans — «1001: Fâtımîler'le anlaşma» (okundu) · C. Holmes, «Basil II», DIR — «a peace which lasted without serious rupture from 1001 to 1016» (okundu)" },

{ t:"1021-01-01", gun:"(yıl)", b:"Vaspurakan Bizans'a devredildi (Gürcü kuzeyindeki seferlerle birlikte)", tur:"toprak-kazanc",
  onem:4, dunya:2, kapsam:"dis", etiket:["toprak-kazanc","konu-diplomasi","konu-askeri"],
  yer_id:"", kapsam_genis:true, taraflar:["bizans"],
  d:"Ermeni hükümdarı Senekerim, Vaspurakan topraklarını Bizans'a devretti ve karşılığında imparatorluk içinde toprak aldı. Basileios aynı yıllarda Gürcü kralı Giorgi'ye karşı sefere çıkıp 1022 baharında onu bozguna uğrattı.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» https://islamansiklopedisi.org.tr/bizans — «1021: Gürcistan'ın bir kısmı ve Vaspurakan» (okundu) · C. Holmes, «Basil II», DIR — devir tarihi «1016, 1019 ya da 1021-22 (belirsiz)»; «spring of 1022» Giorgi karşısında zafer (okundu)",
  ic_not:"HAKEMLİK: çelişen — TDV 1021; Holmes (DIR) devir yılını belirsiz bırakır (1016/1019/1021-22; n.39 W. Seibt'i anar, tarih vermez). Teyit: G. Finlay, History of the Byzantine Empire 716-1057, Book II, Ch. II (Basil II) — «In the year 1021, the emperor was compelled to take the field … Senekarim, the prince of Vasparoukan … had ceded his dominions to Basil» (okundu): devir 1021 seferi sırasında/öncesinde tamamlanmış anlatılır, günü yok. Karar: 1021 kalır (TDV + Finlay yıl olarak uyumlu; Holmes'un belirsizlik beyanı onu çürütmez). Finlay 19. yüzyıl derlemesi olduğundan 'çift teyit' yazılmadı; Seibt makalesi okunmadı." },

{ t:"1025-12-01", kesinlik:"ay", gun:"Aralık 1025 (gün yok)", b:"II. Basileios öldü — Makedonya hanedanının zirvesi sona erdi", tur:"hukumdar",
  onem:5, dunya:3, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler","konu-hanedan"],
  yer_id:"İstanbul",
  d:"Basileios, imparatorluğu Tuna'dan Fırat'a uzanan güçlü sınırlarla bıraktı; Sicilya seferi için hazırlanan ordu ölümüyle yola çıkamadı. Ardından başlayan ve TDV'nin 'otuz yıllık zayıf yönetim' dediği dönemde, zafer kazanmış devletin içine bürokrasi ile komutanlar arasındaki ayrılık yayıldı.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» https://islamansiklopedisi.org.tr/bizans — «1025: II. Basileios'un ölümü; 1025-1056 zayıf yönetim» (okundu) · G. Finlay, Book II, Ch. II — «expired in December 1025» (okundu) · C. Holmes, «Basil II», DIR — «When Basil died in 1025 he left the Byzantine empire with strong frontiers»; Sicilya seferi ölümüyle çıkmadı (okundu)",
  ic_not:"Ay: G. Finlay, Book II, Ch. II, «Reign of Basil II» — «He expired in December 1025, at the age of sixty-eight» (okundu; tek kaynak). Holmes (DIR) yalnız yıl verir (tam metin ve dipnotlar tarandı, gün/ay yok). 15 Aralık 1025 yalnız Vikipedi/arama özetinde görüldü; DIR ve Finlay günü vermediğinden gün yazılmadı. Gün için Skylitzes/Psellos/Yahya okunmadı (erişilemedi)." },

// ═══════════ IV. ZAYIF İMPARATORLAR ve 1054 ÖNCESİ (1028-1056) ═══════════
{ t:"1028-11-12", gun:"12 Kasım 1028", b:"VIII. Konstantinos öldü; Zoe'nin eşi III. Romanos Argyros tahta çıktı", tur:"hukumdar",
  onem:4, dunya:1, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler","konu-hanedan"],
  yer_id:"İstanbul",
  d:"Konstantinos'un kızı Zoe ile evlenen Romanos, imparatorun ölümünden hemen önce taç giydi ve hükümdar oldu. Hanedanın kadın varisleri artık tahtı eşler aracılığıyla elinde tutuyordu.",
  kaynak:"L. Garland, «Zoe and Theodora (1028-1042)», De Imperatoribus Romanis, roman-emperors.sites.luc.edu/zoep.htm — Romanos III Kasım 1028'de taç giydi, VIII. Konstantinos «12 Kasım 1028»de öldü (okundu)" },

{ t:"1034-04-11", gun:"11 Nisan 1034 (Kutsal Cuma)", b:"III. Romanos hamamda boğuldu; IV. Mikhail tahta çıktı ve Zoe ile evlendi", tur:"hukumdar",
  onem:3, dunya:1, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler"],
  yer_id:"İstanbul",
  d:"Romanos'un saray hamamında ölmesinin ardından aynı gece Mikhail imparator ilan edilip Zoe ile evlendirildi. Ölümün Zoe ile Mikhail'in işi olup olmadığı bilinmese de saray darbeleri hanedanın olağan yoluna dönüştü.",
  kaynak:"L. Garland, «Zoe and Theodora», DIR — Romanos III «drowned in his bath on Good Friday (11 April) 1034»; Mikhail IV aynı gece ilan edildi ve Zoe ile evlendi (okundu)" },

{ t:"1041-12-10", gun:"10 Aralık 1041", b:"IV. Mikhail öldü; V. Mikhail Kalaphates tahta geçti", tur:"hukumdar",
  onem:3, dunya:1, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler"],
  yer_id:"İstanbul",
  d:"Hasta imparator manastıra çekilip öldü; Zoe'nin evlatlığı V. Mikhail 10-13 Aralık arasında tahta çıktı. Kısa saltanatı, Zoe'yi uzaklaştırınca patlayan halk ayaklanmasıyla sona erecekti.",
  kaynak:"L. Garland, «Zoe and Theodora», DIR — Mikhail IV «10 Aralık 1041»de öldü; Mikhail V «10-13 Aralık 1041» arasında tahta çıktı (okundu)" },

{ t:"1042-04-21", gun:"21 Nisan 1042", b:"V. Mikhail ayaklanmayla devrildi; Zoe ve Theodora birlikte hükümdar ilan edildi", tur:"isyan",
  onem:4, dunya:1, kapsam:"ic", etiket:["isyan","siyaset","konu-siyasi","konu-isyan"],
  yer_id:"İstanbul",
  d:"Zoe'nin 18-19 Nisan gecesi sürgüne gönderilmesi başkentte halk ayaklanmasına yol açtı. İki kız kardeş 21 Nisan'da birlikte hükümdar ilan edildi ve yedi hafta birlikte yönetti; Makedonya hanedanı bu kez tahtı doğrudan kadınlar aracılığıyla sürdürdü.",
  kaynak:"L. Garland, «Zoe and Theodora», DIR — «jointly proclaimed empresses on 21 April 1042»; Zoe «night of 18/19 April 1042» sürgün; ortak yönetim «until 12 June 1042» (okundu)",
  ic_not:"V. Mikhail'in gözlerinin oyulması Garland'da tarihlenmez; ayrı madde yazılmadı." },

{ t:"1042-06-12", gun:"12 Haziran 1042", b:"IX. Konstantinos Monomakhos Zoe ile evlenip taç giydi", tur:"hukumdar",
  onem:4, dunya:1, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler"],
  yer_id:"İstanbul",
  d:"Zoe'nin üçüncü eşi olarak imparator ilan edilen Konstantinos, 1055'e kadar sürecek on üç yıllık saltanatına başladı. Bu saltanat, Basileios sonrası zayıf yönetim döneminin ortasında Selçuklu çağının eşiğine denk gelir.",
  kaynak:"L. Garland, «Zoe and Theodora», DIR — «Constantine IX … married Zoe and was crowned on 12 June 1042» (okundu) · TDV İslâm Ansiklopedisi, «Bizans» — «1042-1055 Konstantinos IX Monomakhos» (okundu)",
  ic_not:"HAKEMLİK 11/12 Haziran: Garland (DIR, 2006) iki olayı ayırır — taç giyme günü 12 Haziran 1042 (dipnot: Dölger, Regesten 854, «12 June 1042»); evlilik bir gün önce, yani 11 Haziran (Garland bir mektubun «evliliğin ertesi günü, yani taç giyme günü, 12 Haziran»da yazıldığını belirtir). Madde taç giyme gününü taşır; 11 Haziran evlilik günüdür. Bağımsız ikinci kaynak okunmadı (Skylitzes, Psellos erişilemedi); Dölger Regesten Garland'ın dipnotundan görüldü, kitap okunmadı." },

{ t:"1056-01-01", gun:"(yıl)", b:"Theodora öldü, VI. Mikhail tahta çıktı — Makedonya hanedanı sona erdi", tur:"hukumdar",
  onem:5, dunya:2, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler","konu-hanedan"],
  yer_id:"İstanbul",
  d:"1055'te tek başına tahta çıkan Theodora'nın ölümüyle iki yüzyıllık Makedonya hanedanı erkek mirasçı bırakmadan bitti. Yerine bürokrasinin seçtiği yaşlı bir subay VI. Mikhail geçti.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» https://islamansiklopedisi.org.tr/bizans — «1055-1056 Theodora; 1056-1057 VI. Mikhail» (okundu; yalnız yıl)",
  ic_not:"Gün hâlâ yıl düzeyinde: Garland (DIR, «Zoe and Theodora», 2006) Theodora'nın ölüm gününü vermez (okundu; yalnız 1055-1056 yönetimi anılır). 31 Ağustos 1056 yalnız Vikipedi'de görüldü, dayanak sayılmadı. Finlay'de bu gün aranmadı; Psellos/Skylitzes okunmadı (erişilemedi)." },

// ═══════════ V. KOMNENOS-DUKAS ÇEKİŞMESİ ve SELÇUKLU BASKISI (1057-1081) ═══════════
{ t:"1057-01-01", gun:"(yıl)", b:"Askerî darbeyle I. Isaakios Komnenos tahta çıktı", tur:"hukumdar",
  onem:4, dunya:1, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler","konu-hanedan"],
  yer_id:"İstanbul",
  d:"Anadolu komutanlarının desteğiyle başkente yürüyen Isaakios, VI. Mikhail'i tahttan indirdi. Orduya yaslanan bu iktidar, sivil bürokrasi ile komutanlar arasındaki gerilimin açık bir darbeye vardığı ilk durumdur.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» https://islamansiklopedisi.org.tr/bizans — «1057: askerî darbe; Isaakios Komnenos» (okundu; yalnız yıl)" },

{ t:"1059-01-01", gun:"(yıl)", b:"X. Konstantinos Dukas tahta çıktı", tur:"hukumdar",
  onem:4, dunya:1, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler","konu-hanedan"],
  yer_id:"İstanbul",
  d:"Isaakios'un tahttan çekilmesinden sonra bürokrasi çevresinden gelen Konstantinos imparator oldu. Sekiz yıllık saltanatı orduya ayrılan kaynakların kısıldığı, Selçuklu baskısının arttığı yıllar oldu.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» https://islamansiklopedisi.org.tr/bizans — «1059-1067 Konstantinos X Dukas» (okundu; yalnız yıl)" },

{ t:"1067-01-01", gun:"(yıl)", b:"Selçuklular Kayseri'yi aldı", tur:"toprak-kayip",
  onem:4, dunya:2, kapsam:"dis", etiket:["toprak-kayip","savas","konu-askeri"],
  yer_id:"Kayseri", taraflar:["buyuk-selcuklu","bizans"],
  d:"Alparslan'ın Türkmen akıncıları ve orduları Orta Anadolu'nun en önemli şehirlerinden Kayseri'yi aldı. Bizans için bu, Malazgirt'ten dört yıl önce Anadolu'nun içindeki savunma hattının çöktüğünün işaretiydi.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» https://islamansiklopedisi.org.tr/bizans — «1067: Selçuklular Kayseri'yi aldı» (okundu; yalnız yıl)" },

{ t:"1068-01-01", gun:"(yıl)", b:"IV. Romanos Diogenes tahta çıktı; 1068 ve 1069'da Selçuklulara karşı sefere çıktı", tur:"hukumdar",
  onem:4, dunya:2, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler","konu-askeri"],
  yer_id:"İstanbul", taraflar:["bizans"],
  d:"Komutan Romanos, imparatoriçe Eudokia ile evlenerek tahta çıktı ve hemen Doğu'ya sefer düzenledi. Çıkardığı ordular Anadolu'daki Türkmen akınlarını durduramadı; asıl hesaplaşma 1071'de Malazgirt'te gelecekti.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» https://islamansiklopedisi.org.tr/bizans — «1068-1071 Romanos IV Diogenes; 1068 ve 1069 seferleri» (okundu; yalnız yıl)" },

{ t:"1071-01-01", gun:"(yıl)", b:"VII. Mikhail Dukas tahta çıktı (Malazgirt'ten sonra IV. Romanos'un yerine)", tur:"hukumdar",
  onem:4, dunya:2, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler","konu-hanedan"],
  yer_id:"İstanbul",
  d:"IV. Romanos'un Malazgirt'te esir düşmesi üzerine Dukas ailesi başkentte yönetimi ele geçirdi ve genç Mikhail imparator ilan edildi. Esaretten dönen Romanos 1072'de gözleri oyulup öldürüldü; bu çatışma Anadolu'nun savunmasını daha da zayıflattı.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» https://islamansiklopedisi.org.tr/bizans — «1071: Malazgirt'te Alparslan'ın zaferi, Romanos esir; Mikhail VII Dukas 1071-1078»; «1072: Romanos kör edilip öldü» (okundu; yalnız yıl) · TDV İslâm Ansiklopedisi, «Alparslan» md. — Romanos esirken ağırlanır, barış yapılır; tahttan indirilip kör edilir, 4 Ağustos 1072'de ölür (okundu)",
  ic_not:"IV. Romanos'un akıbeti: TDV «Alparslan» md. ölümü 4 Ağustos 1072 verir; TDV «Malazgirt Muharebesi» md. için arama özetinde ölümün 1073'te Kınalıada'da olduğu görüldü (md. okunmadı) — TDV içinde çelişki, hakemlik sürüyor. Arama özetinde bir DergiPark makalesi (Adalya 24, 2021) körleştirme 29 Haziran 1072, ölüm 4 Ağustos 1072 diyor; makale gövdesi okunmadı, sayılmadı. VII. Mikhail'in tahta çıkış günü okunmadı; Maynard yalnız 'sole emperor, r.1071-1078' verir." },

{ t:"1077-11-01", kesinlik:"ay", gun:"Kasım 1077 (gün yok)", b:"Dyrrachium dukası Nikephoros Bryennios isyan edip imparator ilan edildi", tur:"isyan",
  onem:3, dunya:1, kapsam:"ic", etiket:["isyan","konu-isyan","konu-siyasi"],
  yer_id:"", kapsam_genis:true,
  d:"Balkanlar'da Dyrrachium (Dıraç) dukası Bryennios isyan edip imparator ilan edildi. Aynı yıllarda Anadolu'da başka bir komutanın isyanı da sürdüğü için VII. Mikhail iki cepheden birden kuşatıldı.",
  kaynak:"D. R. F. Maynard, «Nicephorus III Botaniates (1078-1081)», De Imperatoribus Romanis, roman-emperors.sites.luc.edu/nickiii.htm — «In November 1077, Bryennius, Doux of Dyrrachium, rebelled and was proclaimed emperor» (okundu)" },

{ t:"1078-01-01", gun:"(yıl)", b:"Süleyman Şah İznik'te ilk Türk devletini kurdu", tur:"kurulus",
  onem:5, dunya:3, kapsam:"dis", etiket:["kurulus","toprak-kayip","konu-askeri","konu-siyasi"],
  yer_id:"İznik", taraflar:["selcuklu","bizans"],
  d:"Kutalmışoğlu Süleyman Şah, İznik'i merkez alarak Anadolu'da Selçuklu devletinin temelini attı. Bizans'ta iç savaş sürerken Marmara'ya kadar inen bu devlet, imparatorluğun başkentine yakın bir Türk komşusu demekti.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» https://islamansiklopedisi.org.tr/bizans — «1078: Süleyman Şah İznik'te ilk Türk devletini kurdu» (okundu; yalnız yıl) · D. R. F. Maynard, «Nicephorus III», DIR — Süleyman, Botaneiates'e katılarak karşılığında Nicaea'yı aldı (okundu; gün yok)",
  ic_not:"HAKEMLİK (İznik 1075/1078/1081): TDV «İznik» md. — «Süleyman Şah'ın İznik ve civarını 467'de (1075) fethettiğini kaydeder» (Azîmî'ye dayanır) ve «Anadolu'nun ilk Türk devletini, Anadolu Selçukluları'nı kurdu (1078)»; bazı tarihçilerin 1080-81'de kuruluşu ileri sürdüğü aynı maddede geçer. TDV «Süleyman Şah I» md.: İznik'in alınışı 467 (1075) (Azîmî); 1078 ve 1081'i İznik'in alınışına bağlamaz. TDV «Anadolu Selçukluları» md. sayfası gövdesiz geldi (okunamadı). Maynard (DIR, Nicephorus III): Arisighi 1078'de Süleyman'ı Nicaea karşılığında Botaneiates saflarına çekti. Karar: bu madde 'devletin kuruluşunu ve İznik'in merkez oluşunu' 1078'e bağlar (TDV + Maynard); 1075 Azîmî'nin 'ele geçirme' kaydıdır, ayrı olay olarak beyan edilir; 1080-81 azınlık görüşüdür. Üç kaynakta aynı yıl çıkmadığı için 'çift teyit' yazılmadı." },

{ t:"1078-01-07", gun:"7 Ocak 1078", b:"Nikephoros Botaneiates Anadolu'da imparator ilan edildi", tur:"isyan",
  onem:4, dunya:1, kapsam:"ic", etiket:["isyan","konu-isyan","konu-siyasi","konu-kisiler"],
  yer_id:"", kapsam_genis:true,
  d:"Anadolikon temasındaki komutan Botaneiates, Ekim 1077'de başlayan isyanında 7 Ocak 1078'de imparator ilan edildi ve başkente yürüdü. Türk beylerinin desteği onu zafere taşıdı.",
  kaynak:"D. R. F. Maynard, «Nicephorus III Botaniates (1078-1081)», De Imperatoribus Romanis, roman-emperors.sites.luc.edu/nickiii.htm — «declared emperor on 7 January 1078 … in the Anatolikon Thema» (okundu)",
  ic_not:"İsyanın başlangıcı Ekim 1077 (Maynard dipnotu: 1-2 Ekim); 24 Mart 1078'de İstanbul'da vatandaşlar, senatörler ve sinod onu ilan etti." },

{ t:"1078-04-03", gun:"3 Nisan 1078", b:"III. Nikephoros Botaneiates İstanbul'a girip taç giydi; VII. Mikhail manastıra çekildi", tur:"hukumdar",
  onem:4, dunya:1, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler"],
  yer_id:"İstanbul",
  d:"Botaneiates İstanbul'a girip 3 Nisan'da taç giydi; Mikhail Dukas rahip olup tahttan çekildi. Yeni imparator Selçuklular'la mücadeleyi sürdüremedi ve üç yıl içinde kendisi de devrildi.",
  kaynak:"D. R. F. Maynard, «Nicephorus III Botaniates (1078-1081)», De Imperatoribus Romanis — «entered Constantinople and was crowned on 3 April 1078»; Michael VII «abdicated and became a monk in April 1078» (okundu)",
  ic_not:"Mikhail'in tahttan çekilme günü Maynard'da yalnız 'Nisan 1078'; ayrı madde yazılmadı." },

{ t:"1080-01-01", gun:"(yıl)", b:"Türkler Kyzikos'u (Marmara kıyısı) aldı", tur:"toprak-kayip",
  onem:4, dunya:2, kapsam:"dis", etiket:["toprak-kayip","savas","konu-askeri"],
  yer_id:"", kapsam_genis:true, taraflar:["selcuklu","bizans"],
  d:"Marmara'nın güney kıyısındaki Kyzikos'un Türklerin eline geçmesi, düşmanın başkentin hemen karşısındaki kıyılara ulaştığını gösterdi. Bizans'ın Batı Anadolu'dan çekilişi fiilen tamamlanmıştı.",
  kaynak:"D. R. F. Maynard, «Nicephorus III Botaniates», DIR, roman-emperors.sites.luc.edu/nickiii.htm — «The Turks took Cyzicus in 1080» (okundu)" },

{ t:"1081-02-14", gun:"14 Şubat 1081", b:"Aleksios Komnenos Botaneiates'e karşı isyan etti", tur:"isyan",
  onem:5, dunya:2, kapsam:"ic", etiket:["isyan","konu-isyan","konu-siyasi","konu-hanedan"],
  yer_id:"", kapsam_genis:true,
  d:"Komutan Aleksios Komnenos, Botaneiates'e karşı ayaklanıp başkente yürüdü ve 1 Nisan 1081'de İstanbul'a ulaştı. Onun tahta çıkışı yeni bir hanedan getirdi ve Bizans'ı Haçlı Seferleri çağına taşıdı.",
  kaynak:"D. R. F. Maynard, «Nicephorus III Botaniates», DIR, roman-emperors.sites.luc.edu/nickiii.htm — Alexios «rebelled on 14 February 1081 and arrived at Constantinople on 1 April 1081» (okundu)",
  ic_not:"1 Nisan 1081 İstanbul'a giriş olaylar_ortacag_bizans_balkan.js'te zaten var; bu madde yalnız isyanın başlangıcıdır." },

];
