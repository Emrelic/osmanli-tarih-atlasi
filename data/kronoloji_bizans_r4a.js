// =====================================================================
// BİZANS (DOĞU ROMA) — KRONOLOJI · 1081-1204 ve 1261-1281 · dilim R4a (düzeltme turu)
// Dal roma-R4-1208-a. Kapsam dışı: 1204-1261 (başka makine) ve 1281 sonrası
// (data/kronoloji_bizans.js). Şema kronoloji_bizans.js ile aynı; `kimlik` yok
// (araç verir: node arac/kronoloji_kimlik.js ver --yaz).
//
// Dilimin çoğu atlasta ZATEN VAR (kronoloji_cok_once1281_anadolu.js,
// olaylar_ortacag_bizans_balkan.js vb.); bu dosya yalnız TDV gövdesinden okunmuş,
// atlasta olmayan maddeleri taşır. Kaynak: TDV «Bizans», «Haçlılar», «İstanbul»,
// «II. Kılıçarslan» gövdeleri OKUNDU (8 Aralık 2026). (Dalga 2 notu, dalga 3 ile aşıldı:) Treadgold,
// Angold OKUNMADI; Choniates, Anna Komnene ve CMH IV dalga 3te OKUNDU (aşağıya bk.).
// Önceki sürümdeki Vikipedi/arama özetli günlü maddeler kaynak kuralı gereği silindi.
// DALGA 3 (TEYİT, 8 Aralık 2026): silinen başlıklardan YALNIZ akademik kaynakta günü okunanlar
// geri eklendi: Anna Komnene Alexiad (Dawes 1928) · Choniates Annals (Magoulias 1984; köşeli
// parantezli günler ÇEVİRMENİN hesabıdır) · Theotokis, Norman Campaigns in the Balkans (Glasgow
// Ph.D. 2010) · Cambridge Medieval History IV (Bury ed. 1923) · Vasiliev 1952 · Nicol 1968.
// GERİ EKLENMEYENLER (okunan kaynaklarda gün/yıl bulunamadı): IV. Ioannes Laskaris'in kör
// edilmesi 1261 (CMH IV ve Vasiliev yalnız 'kör edildi' der), II. Andronikos'un ortak
// imparatorluğu 1272 (okunan kaynaklarda yok). Robert Guiscard'ın ölümü (1085-07-17, Theotokis)
// ve VIII. Mikhael'in ölümü (1282-12-11, CMH IV) atlasta başka dosyada var (m-004928, m-007680);
// burada tekrarlanmadı, teyit kaynakları kisiler_bizans_r4.js ic_not'larında.
// =====================================================================
window.KRONOLOJI_BIZANS_R4A = [

{ t:"1081-10-18", kesinlik:"gun", b:"Dyrrhachion Savaşı: Aleksios Robert Guiscard'a yenildi", tur:"savas",
  onem:4, dunya:3, kapsam:"dis", etiket:["savas","konu-askeri"], yer_id:"Draç",
  d:"Aleksios Komnenos'un ordusu Dyrrhachion (Draç) önünde Robert Guiscard'ın Normanlarına ağır bir yenilgiye uğradı; şehir kısa süre sonra Normanlara geçti (1082 başı).",
  ic_not:"HAKEMLİ KARAR (18 / 19 Ekim 1081): Anna Komnene (Alexiad, Dawes çev., IV. kitap) Robert'in 'gece köprüyü geçip' Aziz Theodoros şapeline yerleştiğini '18 Ekim' diye verir ve savaş sabahı başlar; Theotokis (Glasgow Ph.D. 2010, s. 'Dyrrachium' bölümü; Boydell 2014) 'Anna savaş tarihini kesin olarak 18 Ekim 1081 verir' ve Normanların '17/18 Ekim gecesi' kamptan çıktığını yazar; CMH IV (1923) yalnız 'Ekim 1081'. 19 Ekim'i veren okunan hiçbir akademik kaynak yok; 18 Ekim seçildi. TEYİT TURU: ÇİFT TEYİT — Anna Komnene ve Theotokis (2010, 'seeing the Normans in battle array on the morning of the 18th October he re-adjusted his plans... that same day'; ayrıca Gesta Roberti Wiscardi'nin (Guillaume d'Apulie) olayları aynı 18 Ekim'e bağladığını, Anna'dan fazla bilgi vermediğini yazar — Gesta doğrudan okunmadı, Theotokis aktarımı). Savaş dosyasıyla (savaslar_bizans_r4.js) aynı gün. TDV 'Bizans' Dyrrhachion günü vermez (okundu). Okunmadı: Malaterra, Guillaume d'Apulie, Lupus Protospatharius (metinleri; yalnız Theotokis'in aktarımı).",
  kaynak:"Anna Komnene, Alexiad (Dawes 1928) IV. kitap: «October 18th of the fifth Indiction» · Theotokis, The Norman Campaigns in the Balkans 1081-1108 (Glasgow Ph.D. 2010; Boydell 2014): savaş 18 Ekim 1081, Normanlar 17/18 gecesi hareket etti · CMH IV (1923): «beaten before Durazzo (Oct. 1081)»" },

{ t:"1118-08-15", kesinlik:"gun", b:"I. Aleksios Komnenos öldü; oğlu II. Ioannes tahta çıktı", tur:"hukumdar",
  onem:4, dunya:2, kapsam:"ic", etiket:["siyaset","konu-kisiler","konu-hanedan"], yer_id:"İstanbul",
  d:"Komnenos hanedanının kurucusu I. Aleksios, otuz yedi yıllık saltanatın ardından İstanbul sarayında öldü; oğlu II. Ioannes imparator oldu.",
  ic_not:"GÜN BEYANI: CMH IV (1923, Komnenoslar bölümü) 'Alexius expired during the night of 15-16 August 1118' yazar; Anna Komnene (Alexiad XV. kitap) son hastalığı '15 Ağustos, Perşembe' günü anlatır (ölüm günü metinde açık değil); Choniates (Magoulias, II. Ioannes bölümü) II. Ioannes'in saltanatını '15 Ağustos 1118'de başlatır. Üç okuma 15/16 Ağustos gecesinde birleşir; 15 Ağustos (ilk gün) alındı. Atlasta aynı olayın 'II. Ioannes taç giydi' maddesi 16 Ağustos'tadır (olaylar_ortacag_bizans_balkan.js m-005330); bu madde ölüm gecesini işaretler. TDV 'Bizans' yalnız saltanat yıllarını verir.",
  kaynak:"CMH IV (1923), I. Aleksios bölümü: «Alexius expired during the night of 15-16 August 1118» · Anna Komnene, Alexiad (Dawes 1928) XV. kitap (15 Ağustos Perşembe, ölüm odası) · Niketas Choniates, Annals (Magoulias 1984): II. Ioannes «15 August 1118-8 April 1143»" },

{ t:"1143-04-08", kesinlik:"gun", b:"II. Ioannes Komnenos Kilikya'da öldü; Manuel imparator oldu", tur:"hukumdar",
  onem:4, dunya:2, kapsam:"dis", etiket:["siyaset","konu-kisiler","konu-hanedan"], yer_id:"İstanbul",
  d:"Kilikya'da kışlarken av sırasında zehirli okla yaralanan II. Ioannes öldü. Ölüm döşeğinde en küçük oğlu Manuel'i halef seçmişti; Manuel imparator ilan edildi. Otuz yıl süren saltanatı Komnenos devrinin zirvesi ve Miryokefalon yenilgisinin dönemidir.",
  ic_not:"ÇİFT TEYİT (bağımsız): ölüm 8 Nisan 1143 — Choniates (Magoulias çev., 'Joannes' bölümü sonu: '15 August 1118-8 April 1143') ve CMH IV (1923, Komnenoslar bölümü: 'carried him off on 8 April 1143'). MANUEL'İN CÜLÛSU: Choniates (Magoulias) Manuel'in ilanını '[5 Nisan 1143]' parantezine koyar (tek kaynak, çevirmenin hesabı); CMH IV yalnız 'ölüm döşeğinde seçti ve ordunun biatını sağladı' der; TDV 'Bizans' yalnız 'Manuel Komnenos devrinde (1143-1180)'. TEYİT TURU: ölüm 8 Nisan 1143 ayrıca Finlay (History of Greece III, 'expired tranquilly on the 8th of April 1143') ile üçlü teyit. İlan günü (5 Nisan) ile ölüm günü (8 Nisan) arasında 3 gün var; madde fiilî devir olan ölüm gününe bağlandı, ilan 5 Nisan yalnız Choniates/Magoulias'ta (tek kaynak, beyan); kişi kartıyla (kisiler_bizans_r4.js) uyumlu. Okunmadı: Kinnamos. Önceki yıl düzeyindeki 'Manuel Komnenos tahta çıktı' maddesi bu maddeyle birleştirildi.",
  kaynak:"Niketas Choniates, Annals of Niketas Choniates (Magoulias 1984), II. Ioannes bölümü ([8 April 1143]) · CMH IV (1923), Komnenoslar bölümü: «on 8 April 1143» · TDV «Bizans» (okundu): «Manuel Komnenos devrinde (1143-1180)»" },

{ t:"1167-07-08", kesinlik:"gun", b:"Sirmium Savaşı: Kontostephanos Macar ordusunu yendi", tur:"savas",
  onem:3, dunya:2, kapsam:"dis", etiket:["savas","konu-askeri"],
  d:"Hasta olan I. Manuel yerine Andronikos Kontostephanos kumandasındaki Bizans ordusu Sirmium (bugünkü Sremska Mitrovica) çevresinde Macar ordusunu ağır biçimde yendi; Macarlar Bizans'ın şartlarıyla barış istedi.",
  ic_not:"TEK KAYNAK, ÇİFT TEYİT YOK: Choniates (Magoulias çev., V. kitap) 'Kontostephanos şehit Prokopios bayramı günü [8 Temmuz 1167] ordusunu savaş düzenine soktu' der — gün, Prokopios bayramından (8 Temmuz) türetilmiş çeviri parantezidir; savaşın o günkü seyri ve ertesi güne taşıp taşmadığı ayrıca okunmadı. CMH IV (1923) Sirmium yenilgisini yıl/gün vermeden anmaz (okunan sayfalarda yok); Kinnamos okunmadı. 1167 yılı Choniates'in 'Paskalya (9 Nisan 1167) sonrası' sefer anlatımıyla bağlanır. TEYİT TURU: ikinci kaynak aranıp bulunamadı — CMH IV (1923) Sirmium/Semlin için yalnız 1151 ve 1155'i anar, 1167 savaşını anmaz; Vasiliev (1952) anmaz; Finlay (History of Greece III) 1167 Macar savaşını yalnız yıl düzeyinde ve Bizans yenilgisi olarak anlatır (Gabras ve Branas'ın yenilgisi), Choniates'le çelişir; kaynak çatışması hakemlenemedi, Choniates (görgü tanığı çağdaş) esas alındı, gün ve sonuç tek kaynaklı kalır.",
  kaynak:"Niketas Choniates, Annals (Magoulias 1984), V. kitap (Macar savaşı): «On the day commemorating the feast of the martyr Prokopios [8 July 1167]»" },

{ t:"1183-09-01", kesinlik:"ay", b:"I. Andronikos Komnenos II. Aleksios'la ortak imparator oldu", tur:"hukumdar",
  onem:4, dunya:2, kapsam:"ic", etiket:["siyaset","konu-kisiler","konu-hanedan"], yer_id:"İstanbul",
  d:"Bir yıl önce İstanbul'a girip naipliği ele geçiren I. Andronikos, genç II. Aleksios'la ortak imparator tacını giydi ve kısa süre sonra onu öldürttü. İstanbul'da 1182'de Latinlerin katliamıyla başlayan çalkantı onun devrilmesiyle (Eylül 1185) son bulacaktır.",
  ic_not:"AY HASSASİYETİ: CMH IV (1923, Komnenoslar bölümü) 'In September 1183 Andronicus became joint Emperor with Alexius II, whom he murdered in November of the same year' yazar; Choniates (Magoulias) II. Aleksios'un boğdurulmasını '[24 Eylül 1183 öncesi]' parantezine koyar — ortak taç Eylül 1183'te iki kaynakta tutarlı, II. Aleksios'un ölümünde ise CMH IV Kasım, Choniates 24 Eylül öncesi der ⇒ çelişki hakemlik sürüyor (okunmadı: Kinnamos, Eustathios). Gün yazılmadı (kesinlik: ay; 01 yer tutucudur). TDV 'Bizans' Andronikos için '1182-1185' (gövde) ve '1183-1185' (liste) verir.",
  kaynak:"CMH IV (1923), Komnenoslar bölümü: «In September 1183 Andronicus became joint Emperor with Alexius II» · Niketas Choniates, Annals (Magoulias 1984), Andronikos bölümü ([before 24 September 1183]) · TDV «Bizans» (okundu): «1182-1185» / «1183-1185»" },

{ t:"1195-04-08", kesinlik:"gun", b:"III. Aleksios kardeşi II. Isaakios'u devirdi", tur:"hukumdar",
  onem:4, dunya:3, kapsam:"ic", etiket:["siyaset","konu-kisiler","konu-hanedan"], yer_id:"İstanbul",
  d:"II. Isaakios, Kypsella yakınındaki av çıkışında kardeşi III. Aleksios Angelos tarafından tahttan indirildi, kör edilip hapsedildi. Devrilen imparatorun oğlunun Batı'dan yardım araması IV. Haçlı Seferi'nin İstanbul'a yönelmesinin siyasi nedenidir.",
  ic_not:"HAKEMLİ KARAR (Mart / 8 Nisan 1195): Okunan kaynaklar — Choniates (Magoulias, III. Aleksios bölümü): paskalya '[2 Nisan 1195]' sonrası, 'imparator ata binmeye hazırlanırken [8 Nisan 1195]'; CMH IV (1923) ve Vasiliev (1952) yalnız '1195'; TDV 'Bizans' yalnız '1195-1203'. 'Mart 1195'i veren hiçbir akademik kaynak okunamadı (iddia yalnız ikincil özetlerde görüldü, dayanak sayılmadı). Günü veren tek akademik kaynak Choniates (Magoulias çevirmen parantezi) olduğundan 8 Nisan 1195 yazıldı; ÇİFT TEYİT DEĞİL, hakemlik sürüyor (okunmadı: Kinnamos, Akropolites, Dölger Regesten). TEYİT TURU: CMH IV kronoloji tablosu ('1195 Deposition of Isaac II; accession of Alexius III') ve Finlay'de gün bulunamadı; ikinci gün kaynağı yok. Önceki yıl düzeyindeki madde bu maddeyle birleştirildi.",
  kaynak:"Niketas Choniates, Annals (Magoulias 1984), III. Aleksios bölümü: «as he prepared to mount his horse [8 April 1195]» · CMH IV (1923) ve Vasiliev (1952): «1195» · TDV «Bizans» (okundu): «III. Aleksios Angelos (1195-1203) tarafından saltanatına son verilen»" },

{ t:"1096-08-01", kesinlik:"gun", b:"Pierre l'Ermite'in halk ordusu İstanbul'a ulaştı", tur:"siyaset",
  onem:3, dunya:3, kapsam:"dis", etiket:["savas","konu-siyasi"], yer_id:"İstanbul",
  d:"Haçlı seferinin ilk dalgası olan düzensiz halk kalabalığı İstanbul'a vardı. Aleksios bu kalabalığı kısa sürede Anadolu yakasına geçirdi; ordu Selçukluların elinde yok oldu.",
  kaynak:"TDV «Haçlılar» (okundu): «1 Ağustos 1096'da İstanbul'a ulaştı»" },

{ t:"1096-12-23", kesinlik:"gun", b:"Godefroi de Bouillon İstanbul'a geldi", tur:"siyaset",
  onem:4, dunya:4, kapsam:"dis", etiket:["savas","konu-siyasi","konu-diplomasi"], yer_id:"İstanbul",
  d:"Lorraine Haçlılarının başı Godefroi de Bouillon kış başında İstanbul'a ulaştı.",
  kaynak:"TDV «Haçlılar» (okundu): «23 Aralık'ta gelen Lorraineli Fransızlar'ın reisi Godefroi de Bouillon»" },

{ t:"1203-06-24", kesinlik:"gun", b:"IV. Haçlı Seferi donanması İstanbul önüne geldi", tur:"savas",
  onem:4, dunya:3, kapsam:"dis", etiket:["savas","konu-askeri"], yer_id:"İstanbul",
  d:"Boniface de Montferrat kumandasındaki Haçlı donanması İstanbul'un önüne demirledi. Bu, Haçlıların 17 Temmuz'da şehre girip II. Isaakios'u tahta çıkarmasından önceki ilk aşamadır.",
  ic_not:"Çift TDV: «İstanbul» ve «Haçlılar» maddeleri aynı günü (24 Haziran 1203) verir. TEYİT TURU: ÇİFT TEYİT, bağımsız akademik ikinci kaynak: Cambridge Medieval History IV (1923): 'on 24 June 1203 it appeared outside Constantinople' (Villehardouin'e dayanan anlatı). Savaş dosyasıyla aynı gün.",
  kaynak:"TDV «İstanbul» (okundu): «Haçlı donanması İstanbul'a geldi (24 Haziran 1203)» · TDV «Haçlılar» (okundu): «24 Haziran 1203'te İstanbul önlerine geldi»" },

{ t:"1267-01-01", kesinlik:"yil", gun:"(yıl)", b:"Cenevizliler Galata'ya yerleştirildi", tur:"ekonomi",
  onem:4, dunya:2, kapsam:"dis", etiket:["siyaset","konu-ekonomi"], yer_id:"İstanbul",
  d:"VIII. Mihail Cenevizlilere Haliç'in karşı yakasındaki Galata'da koloni kurma izni verdi. Koloni sonraki yüzyılda başkentin ticaretini elinde tutan bir merkeze dönüştü.",
  kaynak:"TDV «Bizans» (okundu): «Galata'da bir koloni kurmalarına izin verdi (1267)»" },

];
