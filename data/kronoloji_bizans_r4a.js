// =====================================================================
// BİZANS (DOĞU ROMA) — KRONOLOJİ · 1081-1204 (Komnenos + Angelos) ve 1261-1281
// Roma programı · dilim R4a · dal roma-R4-1208-a · 8 Aralık 2026
//
// Kapsam dışı: 1204-1261 (İznik, Latin İmparatorluğu, Epir, Trabzon — başka makine)
// ve 1281 sonrası (data/kronoloji_bizans.js). Şema kronoloji_bizans.js ile aynı
// (onem = Bizans için ağırlık, dunya = olayın devletler sistemine etkisi;
// ikisi de iyilik/kötülük skalası değildir). `kimlik` YOK: araç verir
// (node arac/kronoloji_kimlik.js ver --yaz).
//
// MÜKERRER TARAMASI (node ile bütün data/kronoloji*.js + olaylar*.js, 1081-1204 ve
// 1261-1281): şu olaylar ZATEN VAR, yazılmadı: 1081 Aleksios cülûs (04-01) ·
// 1082 Venedik Altın Bulla · 1091-04-29 Levunion · 1097-06-19 İznik · 1108 Devol ·
// 1118-08-16 II. Ioannes taç · 1122 Peçenek · 1137 Kilikya · 1138 Şeyzer · 1146 Konya ·
// 1147-10-26 Dorylaion · 1159 Antakya · 1162 barış · 1171-03-12 Venedikliler ·
// 1172 Nemanja · 1176-09-17 Miryokefalon · 1180-05-28 · 1180-09-24 Manuel ölümü ·
// 1182 Latin katliamı · 1185-01-01 Asen · 1185-09-12 II. Isaakios · 1190-05-17 Konya ·
// 1202-11-15 Zara · 1203-07-17 · 1203-08-01 · 1204-02-08 V. Aleksios · 1204-04-13 ·
// 1261-03-13 Nymphaion · 1261-07-25 · 1261-08-15 · 1262-1265 Mora/Epir · 1264 ·
// 1267-05-24 Viterbo · 1272 Draç · 1274-07-06 Lyon · 1281-07-03 Orvieto · 1281-11-18.
//
// KAYNAK DURUMU (dürüst beyan — bkz. rapor):
//  OKUNDU: TDV İslâm Ansiklopedisi «Bizans» (islamansiklopedisi.org.tr/bizans, gövde
//   çekildi); Vikipedi sayfaları YALNIZ tarih aramak için görüldü (dayanak DEĞİL).
//  OKUNMADI (Britannica 403, Uchile/Wisconsin erişilemedi; kitaplar edinilmedi):
//   Treadgold 1997, Angold 1997, Geanakoplos 1959, Nicol 1993, Ostrogorsky,
//   Oxford Dictionary of Byzantium, Anna Komnene/Khoniates/Akropolites metinleri.
//  Bu yüzden yalnız TDV'nin yıl verdiği maddeler "yıl"; gün veren maddeler
//  "gün teyitsiz — ikincil özetten" notuyla işaretli. Yeniden teyit turu gerekir.
// =====================================================================
window.KRONOLOJI_BIZANS_R4A = [

{ t:"1081-10-18", kesinlik:"gun", b:"Dyrrhachium (Draç) Savaşı — Aleksios Robert Guiscard'a yenildi", tur:"savas",
  onem:4, dunya:2, kapsam:"dis", etiket:["savas","konu-askeri"], yer_id:"",
  d:"Tahta yeni çıkan Aleksios, Adriyatik kıyısındaki Draç'ı kuşatan Norman Robert Guiscard'ın karşısına çıktı ve yenildi. Şehir 1082'de Normanlara düştü; Normanlar Balkanlar içine yürüdü, Bizans ise Venedik donanmasından yardım almak için ticaret ayrıcalığı verdi.",
  ic_not:"Gün 18 Ekim 1081 yalnız ikincil özetlerden (arama özeti) alındı; Alexiad ve Treadgold/Angold okunmadı — GÜN TEYİTSİZ.",
  kaynak:"TDV «Bizans» (okundu) bu savaşı anmaz; Anna Komnene, Alexiad IV (okunmadı) · M. Angold, The Byzantine Empire 1025-1204 (okunmadı) · gün: ikincil özet" },

{ t:"1085-01-01", kesinlik:"yil", gun:"(yıl)", b:"Robert Guiscard öldü — Norman tehdidi Balkanlarda sönüldü", tur:"hukumdar",
  onem:3, dunya:2, kapsam:"dis", etiket:["siyaset","konu-askeri"], yer_id:"",
  d:"Bizans'ı batıdan zorlayan Norman dükü Robert Guiscard Yunanistan'daki seferi sürerken öldü. Ordusu dağıldı ve Aleksios kaybettiği Adriyatik kıyısını geri alma fırsatı buldu.",
  ic_not:"Yıl ikincil özetten (Vikipedi, Norwich 1995 s.25 atfıyla); gün verilmedi. Okunmadı: Norwich.",
  kaynak:"J. J. Norwich, Byzantium: The Decline and Fall 1995 s.25 (okunmadı; yıl Vikipedi dipnotundan)" },

{ t:"1096-01-01", kesinlik:"yil", gun:"(yıl)", b:"I. Haçlı Seferi ordularının gelişi — Aleksios'un planları altüst oldu", tur:"siyaset",
  onem:5, dunya:4, kapsam:"dis", etiket:["savas","konu-siyasi"], yer_id:"İstanbul",
  d:"Aleksios'un Batı'dan paralı asker istemesi, İstanbul'a bağımsız prenslerin kumandasında dev bir Haçlı ordusu getirdi. İmparator orduları Anadolu'ya geçirip yeminle yönetmeye çalıştı; bu seferin sonunda Antakya ve Kudüs Bizans'a değil, Haçlı devletlerine kaldı.",
  kaynak:"TDV «Bizans» (okundu): «ertesi yıl (1096) batıdan kopup gelen Haçlı orduları Aleksios'un planlarını altüst etti.»" },

{ t:"1118-08-15", kesinlik:"gun", b:"I. Aleksios Komnenos öldü", tur:"hukumdar",
  onem:4, dunya:2, kapsam:"dis", etiket:["siyaset","konu-kisiler","konu-hanedan"], yer_id:"İstanbul",
  d:"Otuz yedi yıl tahtta kalan Komnenos hanedanının kurucusu öldü ve oğlu II. Ioannes ertesi gün taç giydi. Aleksios imparatorluğu çöküşün eşiğinden alıp toparlamış, orduyu ve maliyeyi yeniden kurmuştu.",
  ic_not:"15 Ağustos 1118: Vikipedi'nin atfıyla Khoniates (Magoulias çev. 1984 s.7); gün birincil/akademik kaynaktan açılmadı — GÜN TEYİTSİZ. Atlasta II. Ioannes taç günü 1118-08-16 olarak var.",
  kaynak:"TDV «Bizans» (okundu): saltanat 1081-1118 · Niketas Khoniates, Annals (Magoulias 1984) s.7 (okunmadı)" },

{ t:"1143-04-08", kesinlik:"gun", b:"II. Ioannes öldü, Manuel Komnenos tahta çıktı", tur:"hukumdar",
  onem:4, dunya:2, kapsam:"dis", etiket:["siyaset","konu-kisiler","konu-hanedan"], yer_id:"İstanbul",
  d:"Kilikya'da bir av kazasında ölen II. Ioannes'in küçük oğlu Manuel, ağabeylerini aşarak imparator ilan edildi. Otuz yıl süren saltanatı Komnenos devrinin zirvesi ve aynı zamanda Miryokefalon felaketinin dönemi oldu.",
  ic_not:"Gün 8 Nisan 1143 yalnız Vikipedi özetinden; akademik kaynak okunmadı — GÜN TEYİTSİZ. TDV saltanat yıllarını 1143-1180 verir.",
  kaynak:"TDV «Bizans» (okundu): «Manuel Komnenos devrinde (1143-1180)» · Treadgold 1997 / Angold 1997 (okunmadı)" },

{ t:"1149-01-01", kesinlik:"yil", gun:"(yıl)", b:"Korfu Normanlardan geri alındı", tur:"toprak-kazanc",
  onem:3, dunya:2, kapsam:"dis", etiket:["toprak-kazanc","konu-askeri"], yer_id:"",
  d:"1147'de Sicilya Kralı II. Ruggero'nun işgal ettiği Korfu, Manuel'in donanması ve Venedik yardımıyla geri alındı. Bizans İyon denizindeki üstünlüğünü bir süre için yeniden kurdu.",
  ic_not:"Yıl Vikipedi'den (Magdalino 2002 atfıyla); okunmadı. TDV 1147 Norman saldırısını anar, geri alışı anmaz.",
  kaynak:"TDV «Bizans» (okundu): 1147 Norman saldırısı · P. Magdalino, The Empire of Manuel I Komnenos 1993/2002 (okunmadı)" },

{ t:"1167-01-01", kesinlik:"yil", gun:"(yıl)", b:"Sirmium (Srem) zaferi — Macaristan Bizans'a boyun eğdi", tur:"savas",
  onem:4, dunya:2, kapsam:"dis", etiket:["savas","toprak-kazanc","konu-askeri"], yer_id:"",
  d:"Manuel'in ordusu Sava-Tuna arasında Macar ordusunu ağır yenilgiye uğrattı. Dalmaçya, Bosna ve Srem Bizans'a geçti; imparatorluk Balkanlar'da en geniş sınırına ulaştı.",
  ic_not:"Yıl Vikipedi'den; gün (8 Temmuz 1167) hiçbir okunan kaynakta doğrulanmadı, yazılmadı. Not: atlasta 1168 Dalmaçya zaten var.",
  kaynak:"Treadgold 1997 / Magdalino 2002 (okunmadı; yıl ikincil özetten)" },

{ t:"1169-01-01", kesinlik:"yil", gun:"(yıl)", b:"Mısır seferi — Bizans-Haçlı Dimyat kuşatması başarısız oldu", tur:"savas",
  onem:3, dunya:3, kapsam:"dis", etiket:["savas","konu-askeri","konu-diplomasi"], yer_id:"",
  d:"Manuel ve Kudüs Kralı Amalrik, Fâtımî Mısır'ına ortak sefer düzenleyip Dimyat'ı kuşattı. Erzak ve anlaşmazlık yüzünden kuşatma kaldırıldı; Mısır kısa sürede Salâhaddin'in eline geçti.",
  ic_not:"Yıl (sonbahar 1169) Vikipedi'den; Dimyat başlangıç günü okunan kaynakta yok.",
  kaynak:"B. Hamilton, The Leper King and His Heirs 2000 (okunmadı; Vikipedi dipnotu atfıyla)" },

{ t:"1183-09-01", kesinlik:"ay", gun:"(ay)", b:"Andronikos Komnenos ortak imparator ilan edildi, II. Aleksios öldürüldü", tur:"hukumdar",
  onem:4, dunya:2, kapsam:"ic", etiket:["siyaset","konu-kisiler","konu-hanedan"], yer_id:"İstanbul",
  d:"1182'de naipliği ele geçiren Andronikos 1183 Eylül'ünde ortak imparator taç giydi; genç II. Aleksios kısa süre sonra boğularak öldürüldü. Andronikos'un iki yıllık terör dönemi başladı.",
  ic_not:"Ay Vikipedi'den (Garland 1999, Treadgold 1997 atfıyla); Aleksios'un öldürüldüğü ay (Eylül/Ekim) belirsiz — okunmadı.",
  kaynak:"TDV «Bizans» (okundu): Andronikos I 1182-1185 · Garland, Byzantine Empresses 1999 (okunmadı)" },

{ t:"1185-08-01", kesinlik:"ay", gun:"(ay)", b:"Normanlar Selanik'i aldı ve yağmaladı", tur:"toprak-kayip",
  onem:4, dunya:2, kapsam:"dis", etiket:["savas","toprak-kayip","konu-askeri"], yer_id:"Selanik",
  d:"Sicilya Normanları Draç'tan Balkanları geçip imparatorluğun ikinci şehri Selanik'i aldı ve halkına büyük zulüm etti. Bu felaket Andronikos'un sonunu hızlandırdı; II. Isaakios birkaç hafta sonra tahta çıktı.",
  ic_not:"Ay Ağustos 1185 Vikipedi'den (gün 24 Ağustos okunan kaynakta yok). Atlasta 1185-01-01 yıl düzeyinde kayıt var; bu madde ayı daraltır — mükerrer olarak değerlendirilirse silinebilir.",
  kaynak:"TDV «Bizans» (okundu): «Normanlar'ın 1185'te Bizans'a saldırarak Selânik'te yaptıkları misilleme»" },

{ t:"1190-02-01", kesinlik:"ay", gun:"(ay)", b:"Edirne Antlaşması — Isaakios Barbarossa'ya geçiş izni verdi", tur:"antlasma",
  onem:3, dunya:3, kapsam:"dis", etiket:["antlasma","konu-diplomasi"], yer_id:"Edirne",
  d:"III. Haçlı Seferi'nde Frederick Barbarossa'nın ordusu Balkanlar'da Bizans'la gerginlik yaşayıp Edirne'yi aldı. II. Isaakios şubatta antlaşmayı kabul etti ve Alman ordusu Çanakkale Boğazı'ndan Anadolu'ya geçirildi. Ordu Mayıs'ta Konya'ya girdi.",
  ic_not:"Şubat 1190 Britannica «Treaty of Adrianople» arama özetinden (sayfa 403, okunmadı); gün yok. Not: atlasta 1189 Dimetoka kaydı ve 1190-05-17 Konya var.",
  kaynak:"Encyclopaedia Britannica «Treaty of Adrianople» (okunmadı; arama özeti) · TDV «Bizans» (okundu) bu antlaşmayı anmaz" },

{ t:"1195-04-08", kesinlik:"gun", b:"III. Aleksios Angelos kardeşi II. Isaakios'u devirip kör etti", tur:"hukumdar",
  onem:4, dunya:3, kapsam:"ic", etiket:["siyaset","konu-kisiler","konu-hanedan"], yer_id:"İstanbul",
  d:"Trakya'da ava çıkan II. Isaakios'u ordu kampında devirip gözlerini oydurduran kardeşi Aleksios imparator oldu. Hazine ve ordu çürürken oğul IV. Aleksios'un Batı'dan yardım aramasına yol açan bu darbe IV. Haçlı Seferi'nin siyasî nedenidir.",
  ic_not:"ÇELİŞKİ: Vikipedi «Alexios III» infobox 8 Nisan 1195, gövdesi 'Mart 1195' der; TDV «Bizans» yalnız saltanat 1195-1203 verir. Gün 8 Nisan ikincil özetten — GÜN TEYİTSİZ; akademik kaynak (Angold, Treadgold) okunmadı.",
  kaynak:"TDV «Bizans» (okundu): «III. Aleksios Angelos (1195-1203) tarafından saltanatına son verilen» · Angold 1997 (okunmadı)" },

{ t:"1203-07-18", kesinlik:"gun", b:"III. Aleksios İstanbul'dan kaçtı", tur:"hukumdar",
  onem:4, dunya:3, kapsam:"ic", etiket:["siyaset","konu-kisiler"], yer_id:"İstanbul",
  d:"Haçlılar kara ve deniz surlarına saldırınca III. Aleksios gece İstanbul'dan hazine ve kızıyla kaçtı. Saray kör edilmiş II. Isaakios'u yeniden tahta çıkardı; Haçlıların desteklediği IV. Aleksios babasıyla ortak imparator oldu.",
  ic_not:"Gece 17/18 Temmuz 1203 Vikipedi'den; atlasta 1203-07-17 'Haçlılar İstanbul'a girdi' maddesi var. TDV 17 Temmuz'u verir. Gece ikisine de bölündüğünden 18'i seçildi — GÜN TEYİTSİZ.",
  kaynak:"TDV «Bizans» (okundu): «Haçlılar 17 Temmuz 1203'te İstanbul'da II. İsaakios ve oğlunu tahta çıkardılar» · Angold 1997 (okunmadı)" },

{ t:"1261-12-25", kesinlik:"gun", b:"VIII. Mihail IV. Ioannes Laskaris'i kör ettirdi", tur:"siyaset",
  onem:4, dunya:2, kapsam:"ic", etiket:["siyaset","konu-kisiler","konu-hanedan"], yer_id:"",
  d:"İznik'te kalan çocuk imparator IV. Ioannes, Mihail'in emriyle on birinci doğum gününde kör edildi ve tahttan kalıcı biçimde uzaklaştırıldı. Patrik Arsenios Mihail'i aforoz etti ve kilise 'Arsenit' bölünmesine sürüklendi.",
  ic_not:"25 Aralık 1261: arama özetleri (Vikipedi, OrthodoxWiki) 'birkaç kaynak' der; Vikipedi 'Aralık 1261' yazar. Gün TEYİTSİZ; Geanakoplos 1959 ve Nicol 1993 okunmadı. Aforoz ocak 1262 olarak da geçer.",
  kaynak:"TDV «Bizans» (okundu) bu olayı anmaz · D. J. Geanakoplos, Emperor Michael Palaeologus and the West 1959 (okunmadı) · D. M. Nicol, The Last Centuries of Byzantium 1993 (okunmadı)" },

{ t:"1267-01-01", kesinlik:"yil", gun:"(yıl)", b:"Cenevizliler Galata'ya yerleştirildi", tur:"ekonomi",
  onem:4, dunya:2, kapsam:"dis", etiket:["siyaset","konu-ekonomi"], yer_id:"İstanbul",
  d:"Venedikliler İstanbul'dan atılınca VIII. Mihail Cenevizlilere Haliç'in karşı yakasındaki Galata'da koloni kurma izni verdi. Bu koloni ilerleyen yüzyılda Bizans başkentinin ticaretini ve vergisini elinde tutan, siyasi olarak bağımsız bir merkeze dönüştü.",
  kaynak:"TDV «Bizans» (okundu): «Galata'da bir koloni kurmalarına izin verdi (1267)»" },

{ t:"1272-01-01", kesinlik:"yil", gun:"(yıl)", b:"II. Andronikos ortak imparator ilan edildi", tur:"hukumdar",
  onem:3, dunya:1, kapsam:"ic", etiket:["siyaset","konu-kisiler","konu-hanedan"], yer_id:"İstanbul",
  d:"VIII. Mihail oğlu Andronikos'u ortak imparator olarak taç giydirerek Palaiologos hanedanının ardıllığını güvenceye aldı. Andronikos 1282'de tek imparator olacaktı.",
  ic_not:"Yıl Vikipedi'nin tahta çıkış tablosundan (1272-1282); Geanakoplos/Nicol okunmadı. Günü (8 Kasım 1272) hiçbir okunan kaynakta doğrulanmadı, yazılmadı.",
  kaynak:"Nicol 1993 (okunmadı) · Vikipedi (yalnız yıl için bakıldı)" },

];
