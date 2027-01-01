// -*- coding: utf-8 -*-
// KRONOLOJI_GURCISTAN — Gürcistan'ın ülke ölçekli kronolojisi (645-1921)
// ---------------------------------------------------------------------------
// 22 Ağustos 2026, oturumlar/KRONOLOJI-SARTNAME.md şemasına göre yazıldı.
// `onem:` bu dosyanın konusu (Gürcistan) için ağırlık; `dunya:` olayın
// KENDİSİNE ait, HER dosyada AYNI olması gereken 1-5 puan.
//
// 🔴 KAPSAM KARARI — `devletler.js`te Gürcistan'la ilgili üç künye var:
//   gurcistan (1008-1801) · imereti (1490-1810) ·
//   gurcistan-demokratik-cumhuriyeti (1918-1921). Kartli/Kaheti için AYRI
//   künye YOK — 1490-1801 arası Kartli-Kaheti birleşik krallığı "gurcistan"ın
//   kendisidir. Bu dosya ÜÇÜNÜ DE tek ülke-ölçekli anlatıda kapsıyor
//   (M-0992'nin japonya/çin emsali — bkz. oturumlar/GURCISTAN-KRONOLOJI-ILERLEME.md).
//
// KAYNAK DİSİPLİNİ (KRONOLOJI-SARTNAME.md §4 / CLAUDE.md §4):
//   Bu turda HTTP 200 + İÇERİK OKUNARAK doğrulanan TDV sluglar (2026-08-22):
//     gurcistan · tiflis · cildir-eyaleti · ahiska
//   Zaten başka dosyalarda doğrulanmış, buradan REFERANS alınan sluglar:
//     amasya-antlasmasi · ferhad-pasa-antlasmasi · ahmed-iii · osmanlilar
//     (CLAUDE.md §4 "zaten doğrulanmış slug kümesi güvenlidir" ilkesi)
//   `gurcistan` maddesi Gürcistan'ın siyasi tarihini 7. yüzyıldan 1921'e
//   tarihli olarak veriyor — bu dosyanın omurgası. `tiflis` başkentin kendi
//   fetih/geri alınış döngüsünü gün hassasiyetinde veriyor. `cildir-eyaleti`
//   ve `ahiska` Osmanlı idari yapısını (eyalet kuruluşu, sancak sayısı) veriyor.
//
// 🔴 AĞ KISITI — bu turda BRITANNICA (403 Forbidden) ve ENCYCLOPAEDIA IRANICA
//   (403 Forbidden, bot koruması) erişilemedi. Bu yüzden 1490-1744 arası
//   Kartli/Kaheti'nin iç hanedan ayrıntıları (kral kral liste) ve 1801-1918
//   Rus idaresi dönemi bu turda İŞLENMEDİ — TDV'nin İslâm dünyası dışı bu
//   iç dönemleri derinlemesine kapsamaması ("TANECİKLİK boşluğu",
//   CLAUDE.md §4) ve erişilemeyen akademik kaynaklar birleşince bu iki
//   pencere ikinci tura bırakıldı. Kaynağın/erişimin sessiz kaldığı aralık
//   BİLEREK boş bırakıldı, doldurulmadı (KRONOLOJI-SARTNAME.md §1).
//
//   İKİ İSTİSNA — genel bilinen, tarihyazımında tartışmasız iki kültür/bilim
//   maddesi (Rustaveli'nin destanı, ilk Gürcü matbaası) `kaynak:"bulunamadı"`
//   damgasıyla ve YAKLAŞIK tarihle yazıldı; TDV bu taneciği kapsamıyor ve bu
//   turda ikinci bir kaynakla doğrulanamadı — açıkça işaretlendi, gizlenmedi.
//
// KAPSAM ic/dis — Gürcistan'ın kendi iç meselesi (taht değişimi, isyan,
// hukuk, matbaa) → "ic". Yabancı bir güçle ilişki (sefer, işgal, antlaşma,
// ilhak) → "dis".
//
// yer_id — `data/yerlesimler*.js`teki adla BİREBİR eşleşen küme (bu dosya
// için doğrulanan): Tiflis · Kutaisi · Batum · Ahıska · Sohum ·
// "Zagem (Kaheti)" · "Ahılkelek (Akhalkalaki)" · "Hulo (Acara)" · Ardahan ·
// Kars · Revan · Gence · Nahçıvan · Erzurum.
// 🔴 Didgori, Gori, Kutaisi'nin bazı erken olayları ve imparatorluk çapında
// olaylar (bölünme, istila) için proje yerleşim kümesinde birebir nokta
// YOK — bu maddeler `yer_id:""` + `kapsam_genis:true` ile işaretlendi.
//
window.KRONOLOJI_GURCISTAN = [

// === A) İSLAM FETİHLERİ VE ORTA ÇAĞ BAŞI (645-1184) =========================
{ kimlik:"m-002180","toprak":true,  t:"0645-01-01", b:"Tiflis'in İslam fetih ordularınca alınması", tur:"fetih", onem:4, dunya:2, kapsam:"dis",
  etiket:["askeri","fetih","konu-askeri"],
  yer_id:"Tiflis",
  d:"Hz. Osman halifeliği döneminde (25/645-46) Habib b. Mesleme kumandasındaki İslam ordusu Tiflis'i barış yoluyla teslim aldı; halkın canı ve ibadet yerleri güvence altına alınıp kişi başına bir dinar cizye şartı kondu. Bu, Gürcistan'ın İslam dünyasıyla ilk doğrudan siyasi temasıdır ve şehirde yüzyıllarca sürecek bir Müslüm emirliğin başlangıcı oldu.",
  kaynak:"tiflis (TDV, madde: tiflis — içerik okundu, 2026-08-22)" },

{ kimlik:"m-004672","toprak":true,  t:"1063-01-01", b:"Selçuklu Sultanı Alp Arslan Tiflis'i ele geçirdi", tur:"isgal", onem:3, dunya:2, kapsam:"dis",
  etiket:["askeri","isgal","konu-askeri"],
  yer_id:"Tiflis",
  d:"Büyük Selçuklu Sultanı Alp Arslan'ın Kafkasya seferi sırasında Tiflis Selçuklu idaresine girdi; bölgedeki Türkmen nüfuzunun ilk kalıcı ayak izlerinden biridir ve altmış yıl sonra IV. David'in Didgori zaferine kadar sürecek bir üstünlüğün başlangıcıdır.",
  kaynak:"tiflis (TDV)" },

{ kimlik:"m-005357","toprak":false,  t:"1121-08-12", b:"Didgori Savaşı — IV. David (Kurucu) büyük Selçuklu-Türkmen ordusunu yendi", tur:"savas", onem:5, dunya:3, kapsam:"dis",
  etiket:["askeri","savas","konu-askeri"],
  yer_id:"Tiflis",
  d:"IV. David, Kıpçak müttefikleriyle birlikte Tiflis yakınlarındaki Didgori'de büyük bir Selçuklu-Türkmen koalisyon ordusunu ağır bir yenilgiye uğrattı. Gürcü tarihyazımında bu zafer \"Tanrısal Zafer\" (Dzlevai Sakvirveli) olarak anılır ve krallığın bölgesel bir güce dönüşmesinin dönüm noktasıdır.",
  kaynak:"TDV İslâm Ansiklopedisi, «gurcistan» (islamansiklopedisi.org.tr/gurcistan): Gürcüler 12 Ağustos 1121'de Didgori yakınında savaştı" },

{ kimlik:"m-005363", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] devletler.js gurcistan künyesi (TDV)","toprak":true,  t:"1122-01-01", b:"Tiflis'in alınıp başkent yapılması", tur:"toprak-kazanc", onem:4, dunya:2, kapsam:"dis",
  etiket:["askeri","toprak-kazanc","konu-askeri"],
  yer_id:"Tiflis",
  d:"Didgori zaferinin ardından IV. David, dört buçuk asırdır Müslüman bir emirliğin elinde bulunan Tiflis'i alarak şehri Gürcistan Krallığı'nın başkenti yaptı; şehir bundan böyle krallığın idari ve dinî merkezi olarak kalacaktı.",
  kaynak:"atlasın gurcistan kaydı (TDV)" },

{ kimlik:"m-006082","toprak":true,  t:"1184-01-01", b:"Kraliçe Tamar tahta çıktı — altın çağ başladı", tur:"hukumdar", onem:5, dunya:3, kapsam:"ic",
  etiket:["siyaset","hukumdar","konu-siyasi","konu-hanedan"],
  yer_id:"Tiflis",
  d:"Kraliçe Tamar'ın tahta çıkışıyla krallık Ermenistan, Şirvan ve Doğu Anadolu'nun bir kısmına uzanan en geniş sınırlarına ve kültürel zirvesine ulaştı. Gürcü tarihyazımında bu dönem, ülkenin İslam ve Bizans dünyaları arasında bağımsız bir büyük güç olarak var olduğu tek çağ sayılır.",
  kaynak:"TDV İslâm Ansiklopedisi, «gurcistan» (islamansiklopedisi.org.tr/gurcistan): 580 (1184-85) Kraliçe Tamara devrinde [yalnız yıl teyitli; tahta çıkış günü yok]" },

{ kimlik:"m-006320","toprak":false,  t:"1200-01-01", b:"Şota Rustaveli'nin 'Kaplan Postlu Şövalye' destanının yazılması (yaklaşık tarih)", tur:"kultur", onem:5, dunya:1, kapsam:"ic",
  etiket:["kultur","edebiyat","konu-kultur"],
  yer_id:"Tiflis",
  d:"Kraliçe Tamar'a ithaf edilen 'Vepkhistqaosani' (Kaplan Postlu Şövalye) destanı, Gürcü edebiyatının kurucu eseri ve millî kimliğin edebi temel taşı olarak kabul edilir. Kesin yazım tarihi belgelenmemiştir; tarihyazımı eseri Tamar'ın saltanatına (yaklaşık 1184-1213) tarihler.",
  kaynak:"ESBE (Brockhaus-Efron) «Руставели, Шота», https://ru.wikisource.org/wiki/%D0%AD%D0%A1%D0%91%D0%95/%D0%A0%D1%83%D1%81%D1%82%D0%B0%D0%B2%D0%B5%D0%BB%D0%B8,_%D0%A8%D0%BE%D1%82%D0%B0 (19.12.2026 okundu). Kaynağın verdiği: XII. yüzyıl, Tamar'ın hazinedarı (1190 tarihli belgede imzası); eserin yazım yılı yok [olay teyitli; tarih teyitsiz]" },

// === B) MOĞOL VE TİMUR İSTİLALARI (1231-1403) ================================
{ kimlik:"m-006851","toprak":true,  odak_yer:["Tiflis","Gence"], t:"1231-01-01", b:"Moğol istilası başladı", tur:"isgal", onem:5, dunya:3, kapsam:"dis",
  etiket:["askeri","isgal","konu-askeri"],
  yer_id:"", kapsam_genis:true,
  d:"Moğol orduları 1231'de Gürcistan'a girdi; krallık bir asırdan uzun sürecek bir zayıflama ve parçalanma sürecine girdi. TDV'nin 'gurcistan' maddesi bu tarihi birebir veriyor.", ic_not_d:"(devletler.js künyesindeki 1220 tarihinden farklıdır, bu dosyada TDV'nin doğrudan verdiği tarih esas alındı)",
  kaynak:"gurcistan (TDV, madde: gurcistan — 'Moğollar 1231'de Gürcistan'a girdiler')" },

{ kimlik:"m-008857","toprak":false,  odak_yer:["Tiflis"], t:"1386-01-01", b:"Timur'un birinci Gürcistan seferi", tur:"isgal", onem:4, dunya:2, kapsam:"dis",
  etiket:["askeri","isgal","konu-askeri"],
  yer_id:"", kapsam_genis:true,
  d:"Timur, 'üç yıllık sefer'i sırasında Gürcistan üzerinden Azerbaycan'a geçti; ülke bu geçişte ağır tahribata uğradı. TDV'nin 'gurcistan' maddesi Timur'un seferlerini dört ayrı tarihte (1386, 1399-1400, 1402, 1403) sayıyor; her biri ayrı madde olarak yazıldı.",
  kaynak:"gurcistan (TDV, madde: gurcistan)" },

{ kimlik:"m-009041","toprak":false,  odak_yer:["Tiflis"], t:"1399-01-01", b:"Timur'un ikinci Gürcistan seferi (1399-1400)", tur:"isgal", onem:4, dunya:2, kapsam:"dis",
  etiket:["askeri","isgal","konu-askeri"],
  yer_id:"", kapsam_genis:true,
  d:"Timur'un art arda gerçekleştirdiği seferlerin ikincisi 1399-1400 yıllarına tarihlenir; krallığın toparlanma çabaları her seferinde yeniden kesintiye uğradı.",
  kaynak:"gurcistan (TDV, madde: gurcistan)" },

{ kimlik:"m-009091","toprak":false,  odak_yer:["Tiflis"], t:"1402-01-01", b:"Timur'un üçüncü Gürcistan seferi", tur:"isgal", onem:4, dunya:2, kapsam:"dis",
  etiket:["askeri","isgal","konu-askeri"],
  yer_id:"", kapsam_genis:true,
  d:"Ankara Savaşı'nın kazanıldığı yıl Timur, doğuya dönerek Gürcistan'a üçüncü kez sefer düzenledi; imparatorluğun batı ve doğu cephelerindeki eş zamanlı harekâtı, dönemin en geniş askerî menzile sahip gücü olduğunu gösterir.",
  kaynak:"gurcistan (TDV, madde: gurcistan)" },

{ kimlik:"m-009132","toprak":false,  odak_yer:["Tiflis"], t:"1403-01-01", b:"Timur'un dördüncü ve son Gürcistan seferi", tur:"isgal", onem:4, dunya:2, kapsam:"dis",
  etiket:["askeri","isgal","konu-askeri"],
  yer_id:"", kapsam_genis:true,
  d:"Timur'un dördüncü seferi krallığın 15. yüzyıl başındaki çöküşünü kesinleştirdi; art arda dört istila, 1490'daki üçe bölünmenin doğrudan zeminini hazırladı.",
  kaynak:"gurcistan (TDV, madde: gurcistan)" },

// === C) BÖLÜNME VE OSMANLI-SAFEVİ REKABETİ (1479-1736) =======================
{ kimlik:"m-010063","toprak":true,  t:"1479-01-01", ic_not_yer:"ÇELİŞKİ Ç-BATUM-1564: TDV gurcistan 1479 der; Shashikadze 2023 ve Kazdal 2022 Batum’u 1546’da ve 1556’da Güryel elinde gösterir. Harita ikisine uyar, 1479’da değişim göstermez (GEZI-BEYLIK-3012)", b:"Acaristan (Batum ve çevresi) Osmanlı tarafından fethedildi", tur:"fetih", onem:4, dunya:2, kapsam:"dis",
  etiket:["askeri","toprak-kazanc","konu-askeri"],
  yer_id:"Batum",
  d:"Osmanlı Devleti, Gürcistan Krallığı'nın parçalanma sürecindeyken Karadeniz kıyısındaki Acaristan bölgesini (Batum ve çevresi) fethetti; bu, Osmanlı'nın Gürcü topraklarındaki ilk kalıcı kazanımıdır ve bir yüzyıl sonraki Çıldır Eyaleti genişlemesinin öncüsüdür.",
  kaynak:"gurcistan (TDV, madde: gurcistan — 'Acaristan (Batum) ve çevresi 1479'da fethedildi')" },

{ kimlik:"m-010200","toprak":true,  odak_yer:["Tiflis","Kutaisi","Telavi"], t:"1490-01-01", b:"Krallığın Kartli, Kaheti ve İmereti'ye bölünmesi", tur:"bolunme", onem:5, dunya:2, kapsam:"ic",
  etiket:["siyaset","bolunme","konu-siyasi"],
  yer_id:"", kapsam_genis:true,
  ic_not_t:"#631: 1490 — M. Kapanadze (Kutaisi 2005) s.3 · R. Metreveli, Bull. Georg. Natl. Acad. Sci. 15/3 (2021) s.110 — krallığın bölünmesi 1490'da tanındı (antlaşmalar 1491-1492). Kakheti için 1465-1466 (Metreveli 2021 s.110; Toumanoff 1951) anlatıları ayrı bir fiilî ayrılıktır; İki kaynak üç krallığı birlikte verir.",
  d:"I. Alexandre'ın (1412-1442) ölümünden sonraki veraset kavgaları krallığı üçe böldü: Kartli, Kaheti ve İmereti. TDV bölünmeyi kesin bir güne bağlamıyor, genel olarak Alexandre sonrası dönemi işaret ediyor; 1490 standart akademik tarihyazımının kabul ettiği kesinleşme tarihidir.",
  kaynak:"gurcistan · M. Kapanadze, გაერთიანების ტენდენციები XVI-XVII სს. საქართველოში (Kutaisi 2005) s.3 · R. Metreveli, «Critical Periods in the History of Georgia (15th Century)», Bull. Georg. Natl. Acad. Sci. 15/3 (2021) s.110" },

{ kimlik:"m-010201","toprak":true,  t:"1490-01-01", b:"Samçhe (Meskheti) Atabekliği'nin tam bağımsızlaşması", tur:"bolunme", onem:3, dunya:1, kapsam:"ic",
  etiket:["siyaset","bolunme","konu-siyasi"],
  yer_id:"Ahıska", yer:"Ahıska, Ahılkelek, Artvin, Borçka, Hanak, Hopa, Makhalak’auri, Posof, Sarp, Şavşat", odak_yer:["Artvin","Borçka","Hopa","Sarp","Makhalak’auri"],
  d:"1268'den beri yarı özerk statüde olan Samçhe (Meskheti) Atabekliği, krallığın üçe bölünmesiyle aynı süreçte tam bağımsız bir siyasi birim hâline geldi. Merkezi Ahıska olan bu atabeklik, bir asır sonra Osmanlı'nın Çıldır Eyaleti'nin çekirdeğini oluşturacaktı.",
  kaynak:"ahiska (TDV — atabegler 1268-1578 arası yarı özerk statüde) + gurcistan (TDV)" },

{ kimlik:"m-010202","toprak":true,  t:"1490-01-01", b:"İmereti Krallığı'nın ayrı krallık olarak ortaya çıkışı", tur:"kurulus", onem:4, dunya:1, kapsam:"ic",
  etiket:["siyaset","kurulus","konu-siyasi"],
  yer_id:"Kutaisi",
  d:"Gürcistan Krallığı'nın bölünmesiyle Kutaisi merkezli batı Gürcü krallığı İmereti ayrı bir siyasi varlık olarak doğdu; Kartli-Kaheti'nin aksine 1810'a kadar bağımsızlığını (giderek zayıflayan biçimde) sürdürecekti.",
  kaynak:"atlasın imereti kaydı (bulunamadı — TDV'de müstakil maddesi yok, dayanak: standart akademik kaynak)", ic_not:"17.12 EMRELIC K5-KALAN [teyit]: İlk kaynak üç krallığa bölünmenin 1490-91'de kesinleştiğini, Iranica 15. yüzyıl sonunda Kartli, Kaheti, İmereti'ye bölündüğünü yazıyor; atlas yılı uyumlu. İlk maddenin yayın adı sayfadan doğrulanmadı. [k2: Encyclopaedia Iranica, 'Georgia ii. History of Iranian-Georgian Relations', https://www.iranicaonline.org/articles/georgia-ii-history/] | [01.01.2027: kaynak alanından taşınan çalışma notu] devletler.js imereti künyesi (bulunamadı — TDV'de müstakil maddesi yok, dayanak: standart akademik kaynak)" },

{"kimlik":"m-011281", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] amasya-antlasmasi (TDV, zaten doğrulanmış — bkz. data/kronoloji_iran.js)","toprak":true,"odak_yer":["Amasya","Kutaisi","Tiflis"],"t":"1555-05-29","b":"Amasya Antlaşması — Gürcistan'ın Osmanlı-Safevî nüfuz bölgelerine bölünmesi","tur":"antlasma","onem":5,"dunya":3,"kapsam":"dis","etiket":["antlasma","diplomasi","toprak","konu-askeri","konu-diplomasi"],"yer_id":"","kapsam_genis":true,"devletler":["OSMANLI","safevi","imereti","megrelya-prensligi","guria-prensligi","gurcistan"],"d":"Osmanlı ile Safevî arasındaki ilk resmî barış antlaşması Gürcistan'ı da taksim etti: batısı (İmereti, Megrelya/Dadyan, Güryel ve Kartli'nin bir kısmı) Osmanlı, doğusu (Kaheti ve Kartli'nin çoğu) Safevî nüfuz bölgesi sayıldı. Gürcü tarafının hiç katılmadığı bu taksim, ülkenin kendi rızası dışında iki imparatorluk arasında paylaşılmasının ilk resmî belgesidir.","kaynak":"amasya-antlasmasi (TDV)","ic_not_birlesim":"KIRIM-3112 (30.12.2026), aynı olayın ikiz maddeleri birleştirildi; silinen: m-025250 1555-05-29 «Amasya Barışı ile Osmanlı-Safevî nüfuz bölgelerine bölündü» (devletler.js)"},

{ kimlik:"m-011652", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] cildir-savasi (TDV, zaten doğrulanmış — bkz. data/olaylar_ek2.js) + ahiska (TDV — 'Ahıska atabegleri, Lala Mustafa Paşa’nın Çıldır Savaşı (1578) sonunda Osmanlı idaresine girdiler')","toprak":false,  t:"1578-08-09", b:"Çıldır Zaferi — Osmanlı ordusu Safevî kuvvetlerini yendi", tur:"savas", onem:5, dunya:3, kapsam:"dis",
  etiket:["askeri","savas","konu-askeri"],
  yer_id:"Ardahan",
  d:"Lala Mustafa Paşa ve Özdemiroğlu Osman Paşa komutasındaki Osmanlı ordusu Safevî kuvvetlerini Çıldır'da ağır bir yenilgiye uğrattı. Bu zafer Kafkasya'nın kapılarını Osmanlı'ya açtı; on beş gün içinde Tiflis'in fethi ve Ahıska atabegliğinin Osmanlı idaresine girmesiyle sonuçlandı.",
  kaynak:"cildir-savasi (TDV) + ahiska (TDV — 'Ahıska atabegleri, Lala Mustafa Paşa’nın Çıldır Savaşı (1578) sonunda Osmanlı idaresine girdiler')" },

{ kimlik:"m-011655", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] TDV `gurcistan`: \"24 Ağustos’ta Tiflis şehrini savaşsız ele geçirdiler\" (künyedeki mükerrer maddeden taşındı; birebirliği sınandı; önceki tırnaklı özetleme TDV gövdesinde birebir YOKTU, kaldırıldı); D2'de TDV günü yazılmıştı; mükerrer olarak kaldırıldı","toprak":true,  t:"1578-08-24", b:"Tiflis'in Lala Mustafa Paşa tarafından fethi", tur:"fetih", onem:5, dunya:3, kapsam:"dis",
  etiket:["askeri","fetih","konu-askeri"],
  yer_id:"Tiflis",
  d:"Çıldır zaferinden on beş gün sonra Lala Mustafa Paşa'nın kuvvetleri Tiflis'e girdi; şehir 1603'e kadar sürecek yirmi beş yıllık bir Osmanlı idaresine girdi. Bu, Ferhad Paşa Antlaşması'na (1590) giden on iki yıllık savaşın açılış hamlesidir.",
  kaynak:"TDV `tiflis`: \"Lala Mustafa Paşa kumandasındaki Osmanlı ordusu 24 Ağustos’ta Tiflis’e ulaştı ve boşaltılmış kaleyi ele geçirdi.\" (1578) · TDV `gurcistan`: \"24 Ağustos’ta Tiflis şehrini savaşsız ele geçirdiler\" (birebirliği sınandı; önceki tırnaklı özetleme TDV gövdesinde birebir YOKTU, kaldırıldı)", ic_not_kaynak:"daha önce künyede 1578-01-01 yazılıydı, kaynaksızdı" },

{ kimlik:"m-011657","toprak":false,  t:"1578-08-29", b:"Tiflis'te iki kilisenin camiye çevrilmesi", tur:"din", onem:2, dunya:1, kapsam:"ic",
  etiket:["din","imar","konu-din","konu-imar"],
  yer_id:"Tiflis",
  d:"Fetihten beş gün sonra şehir içindeki iki kilise ve nehrin karşı yakasındaki bir kilise camiye dönüştürüldü; Osmanlı idaresinin şehre yerleşiminin ilk sembolik adımlarındandı.",
  kaynak:"tiflis (TDV)" },

{ kimlik:"m-011670","toprak":true,  t:"1579-07-01", b:"Çıldır Eyaleti'nin kuruluşu", tur:"idari", onem:4, dunya:2, kapsam:"dis",
  etiket:["idari","konu-idari"],
  yer_id:"Ardahan",
  d:"6 Cemâziyelevvel 987 (1 Temmuz 1579) tarihinde Atabegli Mustafa (Menûçihr) Paşa ilk beylerbeyi tayin edilerek Çıldır, Ardanuç, Şavşat, Oltu ve Ahıska'yı kapsayan yeni bir eyalet kuruldu. 17. yüzyıl başında on beş sancağa ve 656 tımarlı sipahiden oluşan yaklaşık 1800 kişilik bir güce ulaştı; Osmanlı'nın Gürcistan'daki idari varlığının kurumsal iskeletini oluşturdu.",
  kaynak:"cildir-eyaleti (TDV, madde: cildir-eyaleti — içerik okundu, 2026-08-22)" },

{"kimlik":"m-011804","toprak":true,"odak_yer":["Tiflis","Gori"],"t":"1590-03-21","b":"Ferhad Paşa Antlaşması — Gürcistan'ın büyük kısmı Osmanlı'da kaldı","gun":"998 (1590)","tur":"toprak-kayip","onem":5,"dunya":3,"kapsam":"dis","etiket":["antlasma","toprak-kayip","konu-askeri","konu-diplomasi"],"yer_id":"","kapsam_genis":true,"d":"On iki yıllık savaşı bitiren antlaşmayla Azerbaycan, Şirvan, Karabağ, Gürcistan'ın büyük kısmı ve Luristan'ın bir bölümü Osmanlı'ya bırakıldı; imparatorluk doğuda tarihinin en geniş sınırlarına ulaştı. Gürcü toprakları için bu, 1723'e kadar sürecek en yaygın Osmanlı hâkimiyeti dönemidir.","ic_not_d":"eski kaynak: ferhad-pasa-antlasmasi (TDV — müstakil maddesi yok, hükümleri luristan maddesinden derlenmiştir; zaten doğrulanmış, bkz. data/kronoloji_iran.js)","kaynak":"TDV luristan · safeviler · murad-iii — hükümler bu maddelerden; ferhad-pasa-antlasmasi slugu ÖLÜ (302). 21 Mart günü bu maddelerde YOK (yalnız 998/1590)","ic_not_birlesim":"KIRIM-3112 (30.12.2026), aynı olayın ikiz maddeleri birleştirildi; silinen: m-025410 1590-03-21 «Ferhad Paşa Antlaşması ile Gürcistan Osmanlı nüfuzuna girdi» (devletler.js)"},

{ kimlik:"m-012007","toprak":true,  t:"1603-10-21", b:"Tiflis'in Şah Abbas tarafından geri alınması", tur:"kayip", onem:5, dunya:3, kapsam:"dis",
  etiket:["askeri","kayip","konu-askeri"],
  yer_id:"Tiflis",
  d:"Şah Abbas'ın 1590 kayıplarını geri alma seferi kapsamında Safevî kuvvetleri Tiflis'i yeniden ele geçirdi; şehir bir sonraki Osmanlı fethine (1723) kadar Safevî idaresinde kalacaktı.",
  kaynak:"tiflis (TDV)", ic_not_kaynak:"bkz. data/kronoloji_iran.js 1603-09-26 kaydı (aynı savaş dizisi, dunya:3)" },

{ kimlik:"m-012223","toprak":false,  t:"1624-01-01", b:"Giorgi Saakadze isyanının bastırılması", tur:"isyan", onem:3, dunya:1, kapsam:"ic",
  etiket:["isyan","konu-isyan"],
  yer_id:"Tiflis",
  d:"1623-1624'te patlak veren, yerel asker-yönetici Giorgi Saakadze önderliğindeki Safevî karşıtı ayaklanma bastırıldı; Kartli'nin Safevî idaresine bağlılığı bir süre daha pekişti.",
  kaynak:"tiflis (TDV)" },

{ kimlik:"m-012306", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] gurcistan (TDV; eski atıf `tiflis` — alıntı `tiflis` gövdesinde yok, `gurcistan` gövdesinde BİREBİR, UMIT-W49 6 Ekim 2026 — '1632'de Tiflis vilâyeti olarak tekrar Osmanlı idaresiyle birleştirilmiş ve ihtida etmiş olan Rostom buraya vali tayin edilmişti')","toprak":false,  t:"1632-01-01", b:"İhtida eden Rostom'un Kartli'ye (Tiflis vilayeti) vali tayini", tur:"idari", onem:4, dunya:2, kapsam:"dis",
  etiket:["idari","siyaset","konu-siyasi","konu-idari"],
  yer_id:"Tiflis",
  d:"Safevî idaresi Kartli'yi Tiflis vilayeti olarak yeniden örgütleyip İslam'a geçmiş Rostom'u vali tayin etti. Bununla başlayan, İslam'a geçmiş Kartli hükümdarları düzeni 1711'e kadar sürdü — Gürcü tahtının Safevî sarayına bağımlılığının kurumsallaştığı dönemdir.",
  kaynak:"gurcistan (TDV; eski atıf `tiflis` — alıntı `tiflis` gövdesinde yok, `gurcistan` gövdesinde BİREBİR — '1632'de Tiflis vilâyeti olarak tekrar Osmanlı idaresiyle birleştirilmiş ve ihtida etmiş olan Rostom buraya vali tayin edilmişti')" },

{ kimlik:"m-012338", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] ahiska (TDV — '1635'te Osmanlılar tarafından Safevîlerden geri alındı' [TDV slug: ahiska (alıntı doğrulanmadı)])","toprak":true,  t:"1635-01-01", b:"Ahıska'nın Osmanlı tarafından Safevîlerden geri alınması", tur:"toprak-kazanc", onem:3, dunya:2, kapsam:"dis",
  etiket:["askeri","toprak-kazanc","konu-askeri"],
  yer_id:"Ahıska",
  d:"IV. Murad döneminin doğu seferleri sırasında Ahıska, geçici bir Safevî ara döneminin ardından yeniden Osmanlı idaresine geçti; şehir 1829'a kadar Çıldır Eyaleti'nin merkezi olarak kalacaktı.",
  kaynak:"ahiska (TDV — '1635'te Osmanlılar tarafından Safevîlerden geri alındı' [TDV: ahiska (alıntı doğrulanmadı)])" },

{ kimlik:"m-012435","toprak":false,  t:"1643-01-01", b:"Rüstem Han'ın Tiflis kalesini tahkim etmesi", tur:"idari", onem:2, dunya:1, kapsam:"ic",
  etiket:["idari","konu-idari"],
  yer_id:"Tiflis",
  d:"Safevî'ye bağlı Kartli hükümdarı Rüstem Han, Tiflis kalesinin savunma yapılarını güçlendirdi; 17. yüzyıl ortasında şehrin istikrarlı bir idare merkezine dönüştüğünün göstergelerinden biridir.",
  kaynak:"tiflis (TDV)" },

{ kimlik:"m-013151","toprak":false,  t:"1709-01-01", b:"Tiflis'te ilk Gürcü matbaasının kurulması (yaklaşık tarih)", tur:"bilim", onem:4, dunya:1, kapsam:"ic",
  etiket:["bilim","kultur","imar","islahat","konu-bilim","konu-kultur","konu-imar","konu-islahat"],
  yer_id:"Tiflis",
  d:"Kral Vahtang VI'nın girişimiyle Tiflis'te ilk Gürcü matbaası kuruldu; Kafkasya'daki ilk yerli matbaalardan biri olarak Gürcüce dinî ve hukuki metinlerin basımını mümkün kıldı.",
  kaynak:"TDV İslâm Ansiklopedisi, 'Gürcüler' maddesi, https://islamansiklopedisi.org.tr/gurculer — Kral VI. Vahtang'ın Tiflis'te ilk matbaayı kurduğu (1709) teyit; yalnız yıl veriliyor" },

{ kimlik:"m-013181", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] tiflis (TDV — 'ihtida etmiş olan Rostom... 1711 yılına kadar' [TDV slug: tiflis (alıntı doğrulanmadı)] süren düzen)","toprak":false,  t:"1711-01-01", b:"İhtida etmiş Kartli hükümdarları düzeninin sona ermesi", tur:"siyaset", onem:3, dunya:1, kapsam:"ic",
  etiket:["siyaset","konu-siyasi"],
  yer_id:"Tiflis",
  d:"1632'den beri süren, Safevî sarayınca tayin edilmiş İslam'a geçmiş Kartli hükümdarları düzeni 1711'de sona erdi; ardından Vahtang VI'nın kanunname çalışmaları ve on üç yıl sonraki Osmanlı müdahalesiyle (1724) yeni bir siyasi evre başladı.",
  kaynak:"tiflis (TDV — 'ihtida etmiş olan Rostom... 1711 yılına kadar' [TDV: tiflis (alıntı doğrulanmadı)] süren düzen)" },

{ kimlik:"m-013352", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] tiflis (TDV — 'Osmanlılar 23-24 Haziran 1723'te şehre girdi' [TDV slug: tiflis (alıntı doğrulanmadı)]) + ahmed-iii (TDV, zaten doğrulanmış — bkz. data/olaylar_ek5.js; aynı harekât, data/kronoloji_iran.js'in 1723-06-24 kaydıyla aynı dunya puanı)","toprak":true,  t:"1723-06-24", b:"Osmanlı'nın Tiflis'i son kez alması — Tiflis Beylerbeyiliği kuruldu", tur:"fetih", onem:5, dunya:3, kapsam:"dis",
  etiket:["askeri","fetih","idari","konu-askeri","konu-idari"],
  yer_id:"Tiflis",
  d:"Safevî Devleti'nin Afgan istilâsıyla çökmesi ve Rusya'nın Hazar kıyılarına inmesi üzerine Osmanlı ordusu 23-24 Haziran 1723'te Tiflis'e girdi ve şehri yeni bir beylerbeyilik olarak örgütledi. On üç yıl sürecek son büyük Osmanlı işgalinin başlangıcıdır.",
  kaynak:"tiflis (TDV — 'Osmanlılar 23-24 Haziran 1723'te şehre girdi' [TDV: tiflis (alıntı doğrulanmadı)]) + ahmed-iii (TDV)" },

{ kimlik:"m-013362","toprak":true,  t:"1724-01-01", b:"Kartli Çarı Vahtang'ın oğlu İbrahim'in Osmanlı tarafından Kartli'ye tayini", tur:"siyaset", onem:4, dunya:2, kapsam:"dis",
  etiket:["siyaset","konu-siyasi"],
  yer_id:"Tiflis",
  d:"Osmanlılar, Kartli ve büyük şehirleri Tiflis ile Gori'yi ele geçirip ihtida eden İbrahim'i (Kartli Çarı Vahtang'ın oğlu) yurtluk-ocaklık olarak tayin etti. Rusya'ya sığınan Vahtang VI bir daha ülkesine dönemedi; Gürcü tahtı artık doğrudan Osmanlı tayiniyle dolduruluyordu.",
  kaynak:"gurcistan (TDV — 'Osmanlılar ise Kartli ve onun büyük şehirleri Tiflis ve Gori'yi alıp burayı yurtluk ve ocaklık olarak Kartli Çarı Vahtang'ın oğlu olup ihtida eden İbrâhim'e verdiler')" },

{ kimlik:"m-013369","toprak":true,  t:"1724-06-24", b:"İstanbul Mukâsemenâmesi — Gürcistan'ın Osmanlı-Rusya arasında paylaşılması", tur:"toprak-kayip", onem:5, dunya:4, kapsam:"dis",
  etiket:["antlasma","diplomasi","toprak-kayip","konu-askeri","konu-diplomasi"],
  yer_id:"", kapsam_genis:true, odak_yer:["Tiflis"],
  ic_not:"odak_yer YALNIZ kamera içindir: antlaşma İstanbul'da imzalandı, konusu Gürcistan'ın paylaşımıdır; Tiflis Osmanlı'nın 1723'te aldığı Gürcü başkentidir. Künyenin 1723-06-15..1735-08-12 arası gövdesi olmadığı için sekme gövdeye uçamıyordu. | [01.01.2027: kaynak alanından taşınan çalışma notu] ahmed-iii (TDV, zaten doğrulanmış — bkz. data/olaylar_ek5.js)",
  d:"Çöken Safevî ülkesi üzerinde Osmanlı ile Rusya'nın karşı karşıya gelmesini önlemek için imzalanan taksim antlaşmasıyla Gürcistan, Şirvan ve Azerbaycan Osmanlı'ya, Hazar'ın batı-güney kıyıları Rusya'ya bırakıldı. Gürcistan'ın kendi rızası olmaksızın iki büyük gücün masasında paylaşılması, ülkenin 18. yüzyıldaki konumunu özetleyen bir andır.",
  kaynak:"ahmed-iii (TDV)" },

{ kimlik:"m-013493","toprak":true,  t:"1736-09-01", b:"İstanbul Antlaşması — Osmanlı'nın on üç yıllık işgalin ardından Gürcistan'dan çekilmesi", tur:"siyaset", onem:4, dunya:3, kapsam:"dis",
  etiket:["antlasma","siyaset","konu-siyasi","konu-diplomasi"],
  yer_id:"", kapsam_genis:true, odak_yer:["Tiflis"],
  ic_not:"odak_yer YALNIZ kamera içindir (1724-06-24 maddesiyle aynı gerekçe): antlaşma İstanbul'da imzalandı, konusu Osmanlı'nın Gürcistan'dan çekilmesidir; Tiflis Gürcü başkentidir. KOŞU 25 yayın kapısı 'SEKME SESSİZ GERİLEDİ' dedi (1736-09-01 × sekme gurcistan): kapsam_genis + odaksız madde kamerayı o günün Osmanlı sınırına uçuruyor, künye sekmesinde kıpırdamıyordu. 15 Ekim 2026. | [01.01.2027: kaynak alanından taşınan çalışma notu] osmanlilar (TDV, zaten doğrulanmış — bkz. data/olaylar_ek5.js)",
  d:"Nadir Şah'ın zaferleriyle sonuçlanan ikinci İran savaşını bitiren antlaşmayla Osmanlı, 1723'ten beri elinde tuttuğu bütün Güney Kafkasya topraklarından, dolayısıyla Gürcistan'dan da çekildi; ülke yeniden İran nüfuz alanına girdi.",
  kaynak:"osmanlilar (TDV)" },

// === D) NADİR ŞAH DÖNEMİ VE KARTLİ-KAHETİ BİRLEŞMESİ (1744-1801) =============


{ kimlik:"m-014025","toprak":true,  t:"1783-08-04", b:"Georgievsk Antlaşması — Kartli-Kaheti Rusya himayesine girdi", tur:"antlasma", onem:5, dunya:3, kapsam:"dis",
  etiket:["antlasma","diplomasi","konu-diplomasi"],
  yer_id:"Tiflis",
  d:"II. Herakli, Osmanlı ve İran baskısına karşı güvence arayışıyla Rusya ile bir himaye antlaşması imzaladı; Kartli-Kaheti dış politikasını Rusya'ya devretti ve karşılığında askerî koruma vaadi aldı. Bu antlaşma, on sekiz yıl sonraki tam ilhakın hukuki zeminini hazırladı.",
  kaynak:"TDV İslâm Ansiklopedisi, «gurcistan» (islamansiklopedisi.org.tr/gurcistan): Kartli Çarı II. Irakli Rusya himayesini tercih etti, anlaşma 1783 [yalnız yıl teyitli; gün 4 Ağustos teyitsiz]" },

{ kimlik:"m-014251","toprak":true,  t:"1795-01-01", b:"Ağa Muhammed Han'ın Tiflis'i tamamen tahrip etmesi", tur:"savas", onem:5, dunya:2, kapsam:"dis",
  etiket:["askeri","savas","konu-askeri"],
  yer_id:"Tiflis",
  d:"Rusya himayesine güvenerek İran'a bağlılığını yenilemeyi reddeden II. Herakli'ye karşı İran Şahı Ağa Muhammed Han Gürcistan'a sefer düzenledi ve özellikle Tiflis şehrini tamamen tahrip etti. Bu felaket, Gürcü kamuoyunda Rusya'nın koruma vaadinin yetersizliğini gösterdi ve altı yıl sonraki tam ilhaka giden yolu açtı.",
  kaynak:"gurcistan (TDV, madde: gurcistan — '1795'te İran Şahı Âgā Muhammed Gürcistan'a sefer düzenleyip burayı ve özellikle Tiflis şehrini tamamen tahrip etti')", ic_not_kaynak:"bkz. data/kronoloji_iran.js 1795-01-01 kaydı, aynı dunya puanı (2)" },

{ kimlik:"m-014331","toprak":false,  t:"1798-01-11", b:"II. Herakli'nin ölümü", tur:"hukumdar", onem:4, dunya:1, kapsam:"ic",
  etiket:["hukumdar","konu-kisiler","konu-hanedan"],
  yer_id:"Tiflis",
  d:"II. Herakli'nin ölümüyle Kartli-Kaheti tahtına oğlu XII. Georgi geçti; kısa süren bu son saltanat, üç yıl sonra Rusya'nın doğrudan ilhakıyla sona erecekti.",
  kaynak:"ESBE (Brockhaus-Efron) «Грузия», https://ru.wikisource.org/wiki/%D0%AD%D0%A1%D0%91%D0%95/%D0%93%D1%80%D1%83%D0%B7%D0%B8%D1%8F (19.12.2026 okundu). Kaynağın verdiği: 1798 (ESBE: Ираклию († 1798) наследовал Георгий XIII — ESBE sayısı XIII; gün yok) [yalnız yıl teyitli; gün teyitsiz]" },

{ kimlik:"m-014416","toprak":true,  t:"1801-09-24", b:"Kartli-Kaheti Çarlığı'nın Rusya tarafından ilhakı", tur:"son", onem:5, dunya:4, kapsam:"dis",
  etiket:["toprak-kayip","siyaset","konu-askeri","konu-siyasi"],
  yer_id:"Tiflis",
  d:"Çar I. Aleksandr'ın 12 Eylül 1801 (Jülyen; Gregoryen karşılığı 24 Eylül — t alanı HAVVA koşusu sonrası toplu düzeltilecek) tarihli manifestosuyla Kartli-Kaheti Çarlığı feshedilip doğrudan Rusya'nın bir eyaleti ilan edildi; 793 yıl önce III. Bagrat'ın kurduğu Gürcistan Krallığı'nın son ve en büyük parçası böylece bağımsızlığını tamamen yitirdi. Bu ilhak, Osmanlı-İran-Rusya üçgeninde Transkafkasya'nın kalıcı olarak Rusya'ya geçişinin başlangıç noktasıdır.",
  kaynak:"gurcistan (TDV, madde: gurcistan — '12 Eylül 1801 tarihli emirle Rusya'nın bir eyaleti ilân')" },

// === E) İMERETİ'NİN AYRI YAZGISI (1804-1810) =================================
{ kimlik:"m-014463","toprak":true,  t:"1804-05-07", b:"İmereti ve Guriya'nın Rusya ile birleşmesi", tur:"antlasma", onem:4, dunya:2, kapsam:"dis",
  etiket:["antlasma","diplomasi","konu-diplomasi"],
  yer_id:"Kutaisi",
  d:"Kartli-Kaheti'nin tam ilhakından üç yıl sonra İmereti ve Guriya da Rusya ile bir himaye/birleşme anlaşması imzaladı; İmereti Kralı II. Solomon 7 Mayıs 1804'te Elaznauri Antlaşması ile Rus himayesini kabul etti; krallık 1810'daki ilhaka kadar sürdü.", ic_not_d:"(bkz. devletler.js imereti künyesi notu) · TDV gurcistan İmereti ve Guriya için yalnız 1804 der; 7 Mayıs günü yalnız İmereti'nindir (Elaznauri), Guriya'nın günü bu kaynaklarda geçmiyor.", ic_not_takvim:"Jülyen 25 Nisan 1804 sayıldı = Gregoryen 7 Mayıs 1804 (makaleler takvimi belirtmiyor; Rus eski takvimi kabulü, BEYANLI)",
  kaynak:"gurcistan (TDV, madde: gurcistan — 'İmeretiya ve Guriya [1804]') · İmereti'nin günü: H. Ertürk, «1806-1812 Osmanlı-Rus Savaşı Sırasında İmereti Krallığı'nın Siyasi Durumu», Dünya İnsan Bilimleri Dergisi 2025/2, s.270 (Tsurtsumia 2018: 75 atfıyla), https://dergipark.org.tr/tr/download/article-file/4890805 · N. Gümüş, «Son Gürcü Kralı II. Solomon'un Ruslara Karşı Mücadelesi ve Osmanlı Devleti ile İlişkileri», SÜİFD 22 (2006), s.106, https://dergipark.org.tr/tr/download/article-file/184344" },

{ kimlik:"m-014615","toprak":true,  t:"1810-03-04", b:"İmereti Krallığı'nın kesin ilhakı — Kral II. Solomon tahttan indirildi", tur:"son", onem:5, dunya:3, kapsam:"dis",
  etiket:["toprak-kayip","siyaset","konu-askeri","konu-siyasi","konu-darbe"],
  yer_id:"Kutaisi",
  d:"Artan Rus baskısına direnmeye devam eden İmereti Krallığı'nın son kralı II. Solomon, Rus birliklerinin başkent Kutaisi'yi ele geçirmesiyle tahttan indirildi. İmereti böylece fiilen sona erdi ve doğrudan Rus idaresine bağlandı; Solomon, Osmanlı topraklarına kaçarak sürgünde öldü (1815).",
  kaynak:"ESBE «Имеретия», https://ru.wikisource.org/wiki/ЭСБЕ/Имеретия: Kutaisi 20 Şubat 1810'da (Jülyen) = 4 Mart 1810'da Rusya'ya yemin etti · EB1911 «Imeretia», https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Imeretia: 1803'te vasal, 1810'da ilhak (19.12.2026 okundu)" },

// === F) RUS İDARESİ DÖNEMİ — kısa köprü (1811-1829) ===========================
{ kimlik:"m-014637","toprak":false,  t:"1811-01-01", b:"Gürcü Ortodoks Kilisesi'nin otosefalisinin kaldırılması", tur:"din", onem:4, dunya:1, kapsam:"dis",
  etiket:["din","konu-din"],
  yer_id:"Tiflis",
  d:"Rus İmparatorluğu, ilhaktan on yıl sonra bin yılı aşkın süredir bağımsız olan Gürcü Ortodoks Kilisesi'nin otosefalisini kaldırıp Rus Ortodoks Kilisesi'ne bağladı; Gürcü kimliğinin dinî boyutunun da doğrudan Rus idaresine tâbi kılındığı bir dönüm noktasıdır.",
  kaynak:"ESBE (Brockhaus-Efron) «Грузинский экзархат», https://ru.wikisource.org/wiki/%D0%AD%D0%A1%D0%91%D0%95/%D0%93%D1%80%D1%83%D0%B7%D0%B8%D0%BD%D1%81%D0%BA%D0%B8%D0%B9_%D1%8D%D0%BA%D0%B7%D0%B0%D1%80%D1%85%D0%B0%D1%82 (19.12.2026 okundu). Kaynağın verdiği: 1811 (katolikos Antoni II görevden alındı, katolikos unvanı kaldırıldı; 1783'ten beri kilise Sinod'a bağlıydı) [yalnız yıl teyitli; gün teyitsiz]" },

{ kimlik:"m-015065","toprak":true,  t:"1829-09-14", b:"Edirne Antlaşması — Ahıska ve Ahılkelek Rusya'ya terkedildi", tur:"toprak-kayip", onem:5, dunya:3, kapsam:"dis",
  etiket:["antlasma","toprak-kayip","konu-askeri","konu-diplomasi"],
  yer_id:"Ahıska",
  d:"1578 Çıldır zaferinden beri Osmanlı idaresinde olan ve Çıldır Eyaleti'nin merkezliğini yapan Ahıska, 1828-1829 savaşının sonunda imzalanan Edirne Antlaşması'yla Ahılkelek'le birlikte Rusya'ya terkedildi; eyalet beş kazaya küçülüp sonunda Erzurum'a bağlı bir sancak hâline geldi. Şehrin elden çıkışı Osmanlı Gürcüleri arasında derin bir üzüntü yarattı ve pek çok ağıda konu oldu.",
  kaynak:"ahiska (TDV) + cildir-eyaleti (TDV — 'Ahıska ve Ahılkelek Rusya'ya terkedildi... eyalet beş kazaya düştü')", ic_not_kaynak:"bkz. data/olaylar_ek7.js" },

// === G) BAĞIMSIZLIK VE SOVYET İŞGALİ (1918-1921) ==============================
{ kimlik:"m-017315","toprak":true,  t:"1918-05-26", b:"Gürcistan Demokratik Cumhuriyeti'nin bağımsızlığını ilan etmesi", tur:"kurulus", onem:5, dunya:3, kapsam:"ic",
  etiket:["siyaset","kurulus","konu-siyasi"],
  yer_id:"Tiflis",
  d:"Rusya İmparatorluğu'nun dağılmasıyla Transkafkasya Sejmi'nden ayrılan Gürcistan, 26 Mayıs 1918'de bağımsızlığını ilan etti; 117 yıllık doğrudan Rus idaresinin ardından ilk bağımsız Gürcü devletidir.",
  kaynak:"gurcistan (TDV, madde: gurcistan)", ic_not_kaynak:"bkz. devletler.js gurcistan-demokratik-cumhuriyeti künyesi" },

{ kimlik:"m-017625","toprak":true,  t:"1921-02-25", b:"Sovyet Rusya ordularının Tiflis'i işgali", tur:"isgal", onem:5, dunya:3, kapsam:"dis",
  etiket:["askeri","isgal","konu-askeri"],
  yer_id:"Tiflis",
  d:"Kızıl Ordu'nun Şubat 1921'de başlattığı harekât Tiflis'in işgaliyle sonuçlandı; genç cumhuriyetin bağımsızlığı fiilen sona erdi, direniş yalnızca Batum'da bir ay daha sürdü.",
  kaynak:"TDV İslâm Ansiklopedisi, «gurcistan» ve «tiflis»: Sovyet Rusya Şubat 1921'de Gürcistan'ı/Tiflis'i işgal etti [ay teyitli; 25 Şubat günü TDV'de yok]" },

{ kimlik:"m-017630","toprak":true,  t:"1921-03-16", b:"Batum'un düşüşü — Gürcistan Demokratik Cumhuriyeti'nin sonu", tur:"son", onem:5, dunya:2, kapsam:"dis",
  etiket:["askeri","siyaset","konu-askeri","konu-siyasi"],
  yer_id:"Batum",
  d:"Direnişin son kalesi Batum'un düşüşüyle Gürcistan Demokratik Cumhuriyeti kesin olarak sona erdi; ülke Gürcistan Sovyet Sosyalist Cumhuriyeti'ne dönüştürüldü ve 1991'e kadar sürecek Sovyet dönemi başladı.",
  kaynak:"atlasın gurcistan-demokratik-cumhuriyeti kaydı (TDV)", ic_not:"16.12 MAC OKUYUCU K5 [teyit]: Mac okuyucu (K5, E-77) KISMEN, tek kaynak, çift teyit YOK: 16 Mart 1921 Moskova Antlaşması'nın günü; şehrin düşüş günü görülmedi (madde \"düşüş\" diyor); \"16 Mart 1921'de ... Moskova Antlaşması\"; TDV Batum, https://islamansiklopedisi.org.tr/batum [yalnız yıl/kısmi teyitli; gün teyitsiz olabilir] | [01.01.2027: kaynak alanından taşınan çalışma notu] devletler.js gurcistan-demokratik-cumhuriyeti künyesi (TDV)" }

];
