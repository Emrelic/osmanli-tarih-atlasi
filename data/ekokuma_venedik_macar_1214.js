// ============================================================================
// EK OKUMA — VENEDİK, CENEVİZ VE MACARİSTAN (1202-1669) (14 Aralık 2026)
// AD ALANI: yalnız window.EKOKUMA_VENEDIK_MACAR_1214. index.html / js/app.js / başka dosyaya DOKUNULMADI;
//   yükleyici satırı KASA'ya borçtur.
// OKUNAN KAYNAKLAR (hepsi açık erişim; indirilenler Documents\atlas-kaynaklar\d1-osmanli-b-1212\i2\ altında, repoda YOK;
//   istemci dürüst kimlikli curl; hiçbir sitede UA/başlık taklidi ya da bot doğrulaması aşılmadı):
//   (1) Villehardouin, Conquest of Constantinople (Marzials çevirisi, 1908) — Fordham Medieval Sourcebook (basis/villehardouin.asp), TAM okundu ilgili bölüm.
//   (2) D. C. Munro, The Fourth Crusade (Translations and Reprints, III/1) — Fordham sourcebook 4cde.asp (Robert de Clari XI-XIII, XVI-XVII; Eracles; editör notu).
//   (3) Benjamin G. Kohl (ed. R. C. Mueller), "The Serrata of the Greater Council of Venice, 1282-1323: the documents", Venice and the Veneto during the
//       Renaissance: the Legacy of Benjamin Kohl, Firenze University Press (Reti Medievali E-Book 21), 2014 — rmoa.unina.it/4995 (belge 8, 9, 10, 28 + editör girişi okundu).
//   (4) Giovanni Nuti, "DORIA, Oberto", Dizionario Biografico degli Italiani 41 (1992), Treccani — ham HTML okundu.
//   (5) Ferenc Sebők, "The Mongol Invasion of Hungary in 1241-1242: New Perspective", Interfaces of War (Łódź Univ. Press) 2024/1, s. 17-26, CC BY-NC-ND — okundu.
//   (6) Veysel Göger, "Taş Yasdanup Toprak Döşenenler: Kandiye Kuşatması Örneğinde Osmanlı Askerlerinin Metristeki Mücadele ve Yaşamı (1667-1669)",
//       Osmanlı Araştırmaları / J. of Ottoman Studies LII (2018), s. 41-78 — Bingöl Üniv. kopyası; PDF yazı tipi bozuk çıktı (Türkçe harf kaybı), metin okunabilir.
// MÜKERRER ÖNLEME: ekokuma*.js tarandı; mevcut: ekokuma_dev_venedik_01-05, ekokuma_venedik*, macaristan-muhi-1241-neden-coktu (LoC + EB1911; Sebők'ün
//   yeniden değerlendirmesi ayrı açıdır), savas-kandiye-girit-1669 (teslim; kuşatma içi yaşam/lağım yok), antlasma4-ceneviz-1352 (YAZILMADI). Zara 1202, Serrata,
//   Meloria, Muhi muharebe anı, Kandiye lağım/ordugâh için kart YOKTU.
// BORÇ (kart YAZILMADI): (a) Kutsal István'ın tacı/krallığın kuruluşu (25 Aralık 1000 / 1 Ocak 1001): açık erişimli akademik kaynak BULUNAMADI (Hartvik/Legenda maior
//   çevirisi CEU Press 'The Sanctity of the Leaders' 2023 açık erişimli DEĞİL; Kristó acthist makalesi taç konusunu içermiyor, okundu). Ansiklopedik sayfalar dayanak olamaz.
//   (b) Dördüncü Haçlı Seferi'nin İstanbul/Girit kısmı (1203-04, Girit'in Boniface'ten Venedik'e satışı): Marzials/Munro okundu ama Girit satışı metni okunmadı;
//   kart yok. (c) CEU Press 'Anonymus and Master Roger' (Rady-Veszprémy) archive.org PDF'i 403 verdi (Item not available) — OKUNMADI, Roger'ın Muhi tanıklığı
//   yalnız Sebők'ten dolaylı. (d) Kandiye 1667-69: Venedik tarafı kaynağı (Morosini raporları, Setton 1991) OKUNMADI; Osmanlı kuşatma yaşamı yalnız Göger'den.
//   (e) Orhan-Ceneviz 1352 kartı origin/ek-okuma-avrupa-1214'te var, YAZILMADI.
// ATLAS DÜZELTME ADAYLARI: (1) kronoloji_venedik.js m-007837 (1297-02-28) 'Serrata — Büyük Konsey'in kapanması' ve d: 'yirmi beş yaşını dolduran erkeklerine bağlandı ...
//   beş yüz yıl sürecek anayasal düzen bu kararla kuruldu': Kohl belgeleri 28 Şubat 1297 yasasını son dört yıl üyeliği + Kırklar'dan 12 oy + üç aday gösterici olarak
//   verir; kalıtsallık ilkesi AÇIKÇA 27 Eylül 1323'tedir, 25 yaş ölçütü 1297 metninde yoktur; süreç 1282-1323 (başlık 'kapanma' yerine 'kapanma sürecinin ilk yasası'
//   olabilir). (2) kronoloji_italya.js m-007710 (Meloria) 'Pisa'nın deniz gücü olarak sonu' ve d: 'Cenova Batı Akdeniz'in tartışmasız hâkimi': DBI (Nuti 1992) Pisa'nın
//   Sardinya'da hegemonyasını sürdürdüğünü ve 'önemli bir Tirreni gücü' kaldığını yazar; ifade yumuşatılabilir. Atlasta aynı gün iki Meloria maddesi var
//   (kronoloji_italya.js ve kronoloji_italya_sehir.js) — mükerrer olabilir. (3) kronoloji_italya.js Meloria kaynağı yalnız yıl/ay teyitli der; DBI 6 Ağustos 1284'ü
//   açıkça verir (gün teyidi eklenebilir).
// ============================================================================
window.EKOKUMA_VENEDIK_MACAR_1214 = [

// ── a) 1202 · ZARA ────────────────────────────────────────────────────────

{ id:"sebep-sonuc-zara-34000-mark-borcu-1202", tur:"sebep-sonuc",
  baslik:"Haçlılar neden Hristiyan bir şehir olan Zara'ya saldırdı? Borç, 34.000 mark",
  olay:["1202-11-18|Venedikliler ve Dördüncü Haçlı Seferi ordusu Zadar'ı ele geçirdi"],
  kisa:"Haçlılar Venedik'e taşıma bedelini ödeyemeyince Doge Dandolo borcun bir kısmını, Macar kralının elindeki Zara'yı geri almalarına karşılık erteledi. Rakamlar iki çağdaş anlatıda farklıdır.",
  metin:"Villehardouin'e göre Venedik'le 1201'de 85.000 mark üzerinden anlaşıldı; haçlılar gelen azlığı nedeniyle ödemeyi tamamlayamadı ve 34.000 mark açık kaldı. Dandolo, Macar kralının elindeki Zara'yı yalnız haçlıların yardımıyla alabileceklerini, karşılığında borcu 'Tanrı fetihle ödeme imkânı verene kadar' ertelemeyi önerdi. Robert de Clari ise 50.000 mark, sonra 36.000 mark açık kaldığını yazar ve Zara teklifinin yalnız önderlere söylendiğini ekler. Dandolo'nun teklifini Venedik'in ticari çıkarı mı, haçlıların çaresizliği mı doğurdu, kaynaklar tek cümleyle karar vermez.",
  kesinlik:"tartismali",
  kaynak:"Geoffroi de Villehardouin, Conquest of Constantinople, çev. F. T. Marzials (1908), Fordham Medieval Sourcebook https://sourcebooks.web.fordham.edu/basis/villehardouin.asp (borç: '34,000 marks'; Zara teklifi; okundu). Robert de Clari, La Prise de Constantinople XI-XIII, çev. D. C. Munro, The Fourth Crusade (Translations and Reprints III/1), Fordham https://sourcebooks.web.fordham.edu/Halsall/source/4cde.asp (50.000/36.000 mark; okundu). Her ikisi çağdaş anlatıdır, çeviriden okundu. İkincil: Süleyman Onur Geyik, Güney-Doğu Avrupa Araştırmaları Dergisi 38 (2022), s.17-38, https://dergipark.org.tr/tr/download/article-file/2365969",
  ic_not:"ÇELİŞKİ: açık kalan borç Villehardouin 34.000 mark, Clari önce 50.000 sonra 36.000 mark; toplam bedel yalnız Villehardouin'de (85.000) okundu. Clari'nin 'iki ayrı teklif, ikincisi gizli' anlatısına Munro'nun editör notu dikkat çeker ('resmî anlatı Villehardouin'in, resmî olmayanlar Clari ve Günther'inkinden ayrılır'). Papanın Zara'ya itirazı Villehardouin'de Vaux başrahibinin sözüyle geçer. İki bağımsız akademik ikincil kaynak okunmadı (Queller-Madden/ Phillips); çift teyit YOK. Atlas 1202-11-18 gününü Villehardouin teyit etmedi: Zara kuşatması 11 Kasım 1202'de başladı (çeviride sözü edilen 'St. Martin's Day'), 'yaklaşık beş gün' saldırı sonra teslim; kesin gün çeviride yok. || 18.12 MAC bağımsız tam metin sınaması (Villehardouin, Clari, Geyik): rakamlar ve teklif uyumlu; ikincil kaynak Geyik eklendi; açıldı.",
  yayin_adayi:true },

{ id:"savas-hikayesi-zara-kusatmasi-1202", tur:"savas-hikayesi",
  baslik:"Zara kuşatması: Papa'nın yasağı, beş günlük saldırı ve Venedikli-Frank kavgası",
  olay:["1202-11-18|Venedikliler ve Dördüncü Haçlı Seferi ordusu Zadar'ı ele geçirdi"],
  kisa:"Zara halkı teslim olmak üzereyken haçlıların arasındaki muhalifler görüşmeyi bozdu; şehir beş günlük saldırıdan sonra düştü, üç gün sonra Venedikliler ile Franklar sokak savaşına tutuştu.",
  metin:"Villehardouin'e göre Venedik filosu Ekim 1202'de yola çıktı, 10 Kasım'da Zara önüne geldi, limanın zincirini kırdı ve 11 Kasım'da kuşatmayı başlattı. Halk önce Doge'a canlarının bağışlanması şartıyla teslim olmak istedi, ama ordudaki muhalifler Robert de Boves'i surlara göndererek haçlıların saldırmayacağını söylettirdi; Vaux Başrahibi de Papa adına saldırıyı yasakladı. Doge'nin sert çıkışıyla barons yine de saldırdı: yaklaşık beş gün taş atıldı, kuleler lağımlandı ve şehir teslim oldu. Şehir paylaşıldı; üçüncü gün Venedikliler ile Franklar arasında akşamdan gece yarısına süren bir kavga çıktı ve Flandra'dan Giles de Landas öldü.",
  kesinlik:"kesin",
  kaynak:"Geoffroi de Villehardouin, Conquest of Constantinople, çev. F. T. Marzials (1908), Fordham https://sourcebooks.web.fordham.edu/basis/villehardouin.asp ('The Crusaders leave Venice to besiege Zara' ... 'The crusaders establish themselves in the city'; okundu). Munro, The Fourth Crusade, Villehardouin ch. xvii-xviii (aynı olay, 12 Kasım tarihlemesi), Fordham 4cde.asp (okundu).",
  ic_not:"Tek çağdaş katılımcı anlatı (Villehardouin), çeviriden; olay dizilişi tekil kaynağa dayanır, Haçlı önderlerin bakışıdır. Teslim görüşmesi günü: Marzials 'St. Martin'in ertesi günü' (12 Kasım) der; Munro çevirisi köşeli parantezle '12 Kasım 1202' verir. Villehardouin'in 'Doge'a canlarının bağışlanması' dışındaki teslim şartları yok. Zara'nın savunucusu olarak Macar kralının adı bu bölümde geçmez (Dandolo 'Macar kralı elimizden aldı' der). Çift teyit YOK.",
  yayin_adayi:false },

// ── b) 1297 · SERRATA ─────────────────────────────────────────────────────

{ id:"tartisma-serrata-1297-kapanma-mi-1323-1282",
  tur:"tartisma",
  baslik:"1297 'Serrata'sı Büyük Konsey'i gerçekten kapattı mı? 1282-1323 tartışması",
  olay:["1297-02-28|Serrata — Büyük Konsey'in kapanması"],
  kisa:"28 Şubat 1297 yasası Büyük Konsey'i tek hamlede soylulara kapatmadı: eski üyeleri teyit ediyor, yenileri üç 'aday gösterici' yoluyla alıyordu. Atadan üyeliğin kanıtlanması şartı 1323'te yazıldı.",
  metin:"Kohl belgelerine göre 28 Şubat 1297 yasası, son dört yıl Konsey'de bulunanların tek tek Kırklar Meclisi'nde on iki oy alarak üyeliklerinin sürmesini, bunların dışındakilerin de üç aday göstericiyle alınmasını öngörüyordu; yasa her yıl yenilenecekti ve 1298'de teyit edildi. Editör Mueller'in aktardığına göre Kohl, 1282-1323 reformlarının bütününde üyelik tanımının hem daraldığını hem genişlediğini düşünüyordu. 25 yaş şartı 25 Kasım 1319 tarihli belgede, babanın ya da dedenin Konsey üyeliğini kanıtlama şartı ise 27 Eylül 1323 tarihli belgede geçer. Yani 'Serrata' tek bir günden çok 1282'den 1323'e uzanan bir reform dizisidir; Stanley Chojnacki ise reformun etkisinden ve reformcuların bilincinden bu kadar emin olunamayacağını savunur.",
  kesinlik:"tartismali",
  kaynak:"Benjamin G. Kohl (ed. Reinhold C. Mueller), 'The Serrata of the Greater Council of Venice, 1282-1323: the documents', Venice and the Veneto during the Renaissance: the Legacy of Benjamin Kohl, Firenze University Press (Reti Medievali E-Book 21), 2014, editör girişi + belge 8 (6 Mart 1296), belge 9 (28 Şubat 1297), belge 10, belge 26 (25 Kasım 1319), belge 28 (27 Eylül 1323); https://www.rmoa.unina.it/4995/1/Legacy_Kohl-Kohl_Serrata.pdf (okundu). Chojnacki'nin görüşü Mueller'in 4. dipnotundan aktarılır: Chojnacki 1973/2001 OKUNMADI, dipnottan.",
  ic_not:"Atlas çelişkisi: atlas maddesi (m-007837) 28 Şubat 1297'yi 'kapanma' ve 'yirmi beş yaşını dolduran ... erkeklerine bağlandı' diye anlatır; Kohl belge 9 son-dört-yıl ölçütünü verir, 25 yaş şartı belge 26 (25 Kasım 1319), atadan üyeliğin kanıtı belge 28 (27 Eylül 1323). Tarih notu: metin 'ultimo februarii [1296]' der (more veneto: yıl 1 Mart'ta başlar), Mueller bunu 28 Şubat 1297 okur; atlas günü doğru. Kohl kendisi 'Serrata 1282-1323' sürecinde sonraki serrate'lere gerek bulmaz; Chojnacki sonraki serrate'ler bulur; bunlar çatışan yorumlardır, hakem kaynağı okunmadı. Treccani/Maranini/Cracco okunmadı. Kaynak tek akademik belge neşri; çift teyit YOK.",
  yayin_adayi:false },

// ── c) 1284 · MELORIA ─────────────────────────────────────────────────────

{ id:"tartisma-meloria-1284-tuzak-mi-bilincli-savas-mi",
  tur:"tartisma",
  baslik:"Meloria 1284: Pisa tuzağa mı düştü, yoksa her şeyi göze alarak mı çıktı?",
  olay:["1284-08-06|Meloria Deniz Savaşı — Pisa'nın deniz gücü olarak sonu"],
  kisa:"Geleneksel anlatı Pisa filosunun Zaccaria'nın gizlediği 30 gemiyle tuzağa düşürüldüğünü söyler; Dizionario Biografico bu anlatıyı sorgular ve Pisa'nın savaşı bilerek kabul ettiğini düşünür.",
  metin:"Pisa Venedikli Alberto Morosini'yi podestà çağırmıştı (Venedik'in yanında savaşacağı umuduyla, 'asılsız' der Nuti) ve Temmuz 1284'te Albenga'ya saldırıya çıktı. Oberto Doria Cenova filosuyla onları Meloria adacığına kadar kovaladı; geleneksel anlatıya göre Benedetto Zaccaria 30 gemisini ilk hattın arkasına saklamış, Pisa'nın limandan çıkmasını bekleyip yandan saldırmıştı. DBI'nin yazarı bu tuzak anlatısında 'tutarsızlıklar' görür ve Pisa'nın 'her şeyi ortaya koymak için' savaşı bilerek kabul ettiğini, çarpışmanın şiddetinin ve iki tarafın ağır kayıplarının bunu gösterdiğini yazar. Nuti ayrıca zaferin anlamının abartılmaması gerektiğini ekler: Pisa Sardinya'da hegemonyasını sürdürdü.",
  kesinlik:"tartismali",
  kaynak:"Giovanni Nuti, 'DORIA, Oberto', Dizionario Biografico degli Italiani, cilt 41 (1992), Treccani, https://www.treccani.it/enciclopedia/oberto-doria_(Dizionario-Biografico)/ ('Il 6 agosto avvenne lo scontro decisivo ...'; ham HTML okundu; 'Questa versione dei fatti (che presenta alcune incongruenze) è stata rimessa in discussione').",
  ic_not:"Tek akademik biyografik madde okundu; DBI 'Meloria'nın anlamı abartılmamalı' diyor — atlas başlığı 'Pisa'nın deniz gücü olarak sonu' bununla gerilim içinde (Pisa 'önemli bir Tirreni gücü' kalmaya devam etti; düzeltme adayı dosya başlığında). Esir sayısı DBI'de yok ('binlerce'); popüler sayfalardaki 9.000-11.000 rakamları kullanılmadı. Zaccaria'nın tam gemi sayısı yalnız '30 gemi' (DBI). Treccani 'Meloria' maddesi yalnız 1284'ü verir. Çift teyit YOK. || TEK CİDDİ KAYNAK (Emre kararı 22.12.2026): G. Nuti, Doria Oberto, Dizionario Biografico degli Italiani 41 (1992)",
  yayin_adayi:true },

// ── d) 1241 · MUHİ ────────────────────────────────────────────────────────

{ id:"tartisma-muhi-1241-sebok-bozgun-mu-direnis-mi",
  tur:"tartisma",
  baslik:"Muhi 1241'de IV. Béla gerçekten beceriksiz miydi? Yeni araştırmaların yorumu",
  olay:["1241-04-11|Muhi Muharebesi — Moğollar IV. Béla'nın ordusunu bozguna uğrattı"],
  kisa:"Eski anlatı Muhi'yi kralın başarısızlığı olarak çizer; Ferenc Sebők'ün 2024 özeti Béla'nın tehlikeyi bildiğini, geçitleri kestirdiğini ve ordusunun sert direndiğini savunur.",
  metin:"Sebők, Kiev'in düşmesinin (6 Aralık 1240) ardından Béla'nın Karpat geçitlerini devrilmiş ağaçlarla kapattırdığını, krallık ordusunu, Tapınak/Hospitaller şövalyelerini ve soylu birliklerini topladığını yazar. 'Son araştırmalara göre' ordu 20.000-25.000 kişidir ve Moğollar savaşı sonradan Avrupa'da karşılaştıkları en zor savaş saymıştır. Ona göre Béla'nın ve Macar askerî sisteminin 'tam bir başarısızlık' olduğu yargısı yeniden değerlendirilmelidir; ayrıca köylerin kiliselerini hendek ve çitle tahkim eden halk direnişi Moğolları yavaşlatmıştır. Aynı makale Béla'yı Kumanlara sığınak vermekle ve 'Kumanya kralı' unvanı taşımakla Moğollar karşısında kışkırtıcı davranmış olmakla da ilişkilendirir.",
  kesinlik:"tartismali",
  kaynak:"Ferenc Sebők, 'The Mongol Invasion of Hungary in 1241-1242: New Perspective', Interfaces of War (Łódź University Press) 2024/1, s. 17-26, https://doi.org/10.18778/3071-7779.2024.1.02 (CC BY-NC-ND 4.0; https://czasopisma.uni.lodz.pl/fow/article/download/24686/24726/60550; okundu). Lajos Négyesi, Muhi Muharebesi (11 Nisan 1241), Tarih Okulu Dergisi XIV, s.245-265, https://dergipark.org.tr/en/download/article-file/144751 (okundu; muharebenin seyri).",
  ic_not:"ÇELİŞKİ: mevcut kart macaristan-muhi-1241-neden-coktu LoC/EB1911'e dayanır ('çok azı karşılık verdi', 'ülkenin dörtte üçü yıkıldı'); Sebők ise ordu sayısını 20-25 bin, kayıpları 'yaklaşık 10.000' (Hermann 2017 üzerinden; OKUNMADI, dipnottan) ve direnişi güçlü sayar. Yıkımın ölçeğinde Sebők de 'sarsıcı' der, ama ülkenin birkaç yılda toparlandığını ekler. Ordu büyüklüğü Sebők'te 'tartışmalı' etiketlidir. Tek makale, yazar Szeged Üniversitesi; bağımsız ikinci akademik kaynak (Sinor, Göckenjan, Engel, Jackson) OKUNMADI — çift teyit YOK. Kısmî çift teyit: Négyesi (Ephemeris Hungarologica 2024/1, s. 64-76) Muhi çatışmasının 10-11 Nisan gecesi köprüde başladığını ve savaşın kaynaklarında ordu sayısı bulunmadığını yazar; Macar ordusu için kendi eski hesabı 20.000 süvariye, V. Zoltán'ın değerlendirmesi ise yaklaşık 15.000'e dayanır. Sebők'ün 20.000-25.000 aralığı bu yüzden kesin değil tahmindir; Sebők'ün Béla yeniden değerlendirmesi ve kayıp (yaklaşık 10.000) iddiası Négyesi'de ele alınmaz. || 18.12 MAC bağımsız tam metin sınaması (Sebők, Négyesi Türkçe makalesi): karttaki görüşler Sebők'e atfedilmiş ve makaleyle uyuşuyor; ikinci kaynak olarak Négyesi eklendi; açıldı.",
  yayin_adayi:true },

{ id:"savas-hikayesi-muhi-1241-sajo-koprusu-wagenburg",
  tur:"savas-hikayesi",
  baslik:"Muhi'nin gecesi: Sajó köprüsü, 7 mancınık ve arabalardan kale",
  olay:["1241-04-11|Muhi Muharebesi — Moğollar IV. Béla'nın ordusunu bozguna uğrattı"],
  kisa:"Macar ordusu 10 Nisan'da Sajó kıyısında arabalardan çevrili bir kamp kurdu; gece bir Rutenyalının uyarısıyla köprüde çarpışma çıktı ve Moğollar sabah karşı yakadan geçti.",
  metin:"Sebők'e göre Macar ordusu 10 Nisan 1241'de Sajó kıyısında, nehri ve köprüyü savunmaya elverişli, ama ormanın Moğol hareketini gizlediği bir yerde kamp kurdu. Gece Moğol ordugâhından kaçan bir Rutenyalı saldırının sabah olacağını bildirdi; Kalocsa başpiskoposu Ugrin ile kralın kardeşi Kálmán köprüde Moğolların öncülerini yendi ve 30 ağır süvariyi öldürdü, ama Moğollar 7 mancınık getirip onları geri püskürttü. Sabah Moğol okçuları araba kalesi (Wagenburg) ve kalkan duvarıyla güçlendirilmiş kampa ok ve ateş topu yağdırdı; Macarlar kaleden defalarca çıktı. Katona'ya (1981) göre Batu bir an çekilmeyi düşündü ve Subutay onu vazgeçirdi; kral öğleden sonra savaşın kaybedildiğini görüp kuzeye kaçtı.",
  kesinlik:"tartismali",
  kaynak:"Ferenc Sebők, 'The Mongol Invasion of Hungary in 1241-1242: New Perspective', Interfaces of War (Łódź University Press) 2024/1, s. 20-22, https://czasopisma.uni.lodz.pl/fow/article/download/24686/24726/60550 (okundu). Batu'nun çekilmeyi düşünmesi: Katona T. (ed.) 1981, s. 33 — OKUNMADI, dipnottan (Sebők dn. 21); gece uyarısı ve köprü çarpışması: Sebők'ün dayanakları Thomas Spalatensis (CFHH 3, 2234-2236) ve Roger (SRH 2) — OKUNMADI, dipnottan.",
  ic_not:"Tek akademik özet; birincil kaynaklar (Spalato'lu Thomas, Roger) ve Katona derlemesi okunmadı. Savaş alanının yeri hâlâ tespit edilmemiştir (Sebők: 'Muhi köyü civarı muhtemel'). Sebők 'kamp yaklaşık bir mil x bir mil, Moğol okları 300-400 m' diyerek 'ok yağmuru kampın tamamını kapatamazdı' çıkarımı yapar — bu Sebők'ün kendi yorumudur. Atlas günü (11 Nisan 1241) Sebők'te de 11 Nisan; LoC ile aynı. Çift teyit YOK.",
  yayin_adayi:false },

{ id:"sebep-sonuc-muhi-1241-kuman-kotony-cinayeti",
  tur:"sebep-sonuc",
  baslik:"Muhi öncesi Kuman han Kötöny'ün öldürülmesi: Macarlar müttefiklerini nasıl kaybetti?",
  olay:["1241-04-11|Muhi Muharebesi — Moğollar IV. Béla'nın ordusunu bozguna uğrattı"],
  kisa:"Moğollardan kaçan Kumanlar Macaristan'a sığınmıştı; Macarlar onları Moğol öncüsü sayıp hanlarını öldürdü, Kumanlar da ülkeyi yağmalayarak Balkanlar'a çekildi — Muhi'den hemen önce.",
  metin:"Sebők'e göre Béla, Moğolların kâhyası saydığı Kumanlara sığınak vermiş ve 'Kumanya kralı' unvanını almıştı. Savaştan önce Macarlar ile Kumanlar arasında ciddi bir anlaşmazlık çıktı: Macarlar Kumanları Moğolların gözcüsü diye suçladı. Kuman hanı Kötöny (Kuten) öldürüldü; bazı bilgilere göre Avusturya dükü Friedrich bunu teşvik etmişti. Kumanlar ülkeyi yağmalayıp Balkanlara kaçtı ve onlara karşı toplanan Csanád piskoposunun ordusunu bile yendi; böylece Macar ordusunun düşünülen dördüncü unsuru Muhi'ye gelmedi.",
  kesinlik:"iddia",
  kaynak:"Ferenc Sebők, 'The Mongol Invasion of Hungary in 1241-1242: New Perspective', Interfaces of War (Łódź University Press) 2024/1, s. 18-19, https://czasopisma.uni.lodz.pl/fow/article/download/24686/24726/60550 (okundu); Kötöny'ün öldürülmesi ve Friedrich'in rolü: Szabó B. vd. 2022, s. 291-292 — OKUNMADI, dipnottan; Roger'in anlatısı (SRH 2, 554-556) OKUNMADI, dipnottan.",
  ic_not:"'Bazı bilgilere göre Friedrich teşvik etti' Sebők'ün kendi ifadesi ('according to some pieces of information'); bağımsız kaynakla teyit edilmedi, bu yüzden kesinlik: iddia. Kuman hanının adı Sebők'te 'Kuten'; Macarca yazım Kötöny. Cinayetin günü ve yeri Sebők'te verilmiyor, yazılmadı. Atlas Muhi maddesi bu konuyu içermiyor. Çift teyit YOK. || TEK CİDDİ KAYNAK (Emre kararı 22.12.2026): Ferenc Sebők, Interfaces of War 2024/1, s. 18-19 (açık erişim PDF 23.12'de yeniden açıldı: Macarlar Kuman hanı Kuten'i öldürdü, 'bazı bilgilere göre' Friedrich teşvik etti; Kumanlar Balkanlara kaçtı, Csanád piskoposunun ordusunu yendi); Friedrich rolü yalnız Sebők'ün kendi çekincesiyle verilir, gün/yer yok — 23.12 HAVVA teyit → yayin_adayi:true (23.12 TEK CİDDİ KAYNAK teyidiyle açıldı)",
  yayin_adayi:true },

// ── e) 1667 · KANDİYE ─────────────────────────────────────────────────────

{ id:"savas-hikayesi-kandiye-1667-lagim-savasi",
  tur:"savas-hikayesi",
  baslik:"Kandiye'de yer altı savaşı: üç katlı lağımlar ve karşı lağımlar",
  olay:["1667-05-25|Fâzıl Ahmed Paşa'nın Kandiye kuşatması başladı"],
  kisa:"Kandiye kuşatması çağdaşlarca 'lağım savaşlarıyla ünlü' sayıldı; Osmanlılar surlara metrisle ilerleyemeyince önce yer altında üç katlı lağım kazıp üzerine siper yürüttüler.",
  metin:"Göger'e göre müdafiler kalenin hemen her cephesine lağım hazırlamış, bu yüzden metrisler bir noktadan sonra ilerleyememişti. Osmanlı savaş yönetimi o güne dek pek görülmeyen bir yöntem uyguladı: önce yer altı, taban suyu, orta ve toprağa yakın ('püskürme') derinlikte üç ayrı lağım kazılıp güvene alındıktan sonra metrisler 15-20 metre ilerletiliyordu. Karşı lağıma rastlayan taraf barut koyup patlatır veya ona duman verirdi; Evliya Çelebi müdafilerin cephanesinde yakıldığında öldürücü koku çıkaran maddeler bulunduğunu yazar (Göger bu sayılara/ayrıntılara şüpheyle yaklaşır). Zinkeisen kuşatmayı o zamana kadar görülen en muhteşem lağım savaşı sayar.",
  kesinlik:"tartismali",
  kaynak:"Veysel Göger, 'Taş Yasdanup Toprak Döşenenler: Kandiye Kuşatması Örneğinde Osmanlı Askerlerinin Metristeki Mücadele ve Yaşamı (1667-1669)', Osmanlı Araştırmaları / The Journal of Ottoman Studies LII (2018), s. 41-78 (lağım bölümü s. 47-49; Bingöl Üniv. PDF kopyası, okundu; PDF metin çıktısında Türkçe karakterler kayıp). Mühürdar Hasan Ağa, Cevâhirü't-Tevârîh; Mustafa b. Musa; Evliya Çelebi; De la Guillatière; Zinkeisen: Göger'in kaynakları, OKUNMADI, dipnottan.",
  ic_not:"Atlas tarihi 25 Mayıs 1667; Göger 'Mayıs 1667'de metris yapımına başlama emri' der, gün vermez (Göger s. 42). Evliya Çelebi'nin cephanede 'kötü koku' verdiği maddeler Göger'de Evliya'dan aktarılır; kesin değil, abartı olabilir. 'En muhteşem lağım savaşı' Zinkeisen yargısıdır (Göger dn. 22, OKUNMADI). Venedik tarafı kaynağı (Morosini'nin lağım savunması; Setton 1991) okunmadı. Tek makale; çift teyit YOK.",
  yayin_adayi:false },

{ id:"magazin-kandiye-1667-ordugah-carsi",
  tur:"magazin",
  baslik:"Kandiye önünde ordugâh bir şehre dönüştü: çarşı, hamam, kahvehane",
  olay:["1667-05-25|Fâzıl Ahmed Paşa'nın Kandiye kuşatması başladı"],
  kisa:"İki buçuk yıl süren kuşatmada Osmanlı askerleri metrislerin gerisindeki siper hendeklerini dükkânlı bir çarşıya çevirdi; Evliya Çelebi'nin sayıları şüpheli, çarşının varlığı değil.",
  metin:"Göger'in aktardığına göre Evliya Çelebi kuşatmanın başında kalenin batısında metrislerin gerisinde kuzey-güney doğrultusunda büyük bir siper yolu açıldığını, yaklaşık altı ayda bir şehir çarşısı gibi dükkânlarla dolduğunu yazar; sonradan yapılan yeni yolda bakkal, kasap, bozahane vardı. Doğu cephesindeki metrislerde sebilhane, gasilhane ve kahvehane kurulmuştu. Evliya 160 mescit, 40 hamam ve üç bin sebilhane saydı; Göger bu sayıları 'şüpheli' bulur ama bu yapıların varlığından şüphe edilemeyeceğini ekler. Padişah fermanları yüksek sesle okunur, asker 'taş yastık, toprak döşek' yaşar, ama yağmur, veba ve humma ölümlere yol açardı.",
  kesinlik:"tartismali",
  kaynak:"Veysel Göger, 'Taş Yasdanup Toprak Döşenenler: Kandiye Kuşatması Örneğinde Osmanlı Askerlerinin Metristeki Mücadele ve Yaşamı (1667-1669)', Osmanlı Araştırmaları / The Journal of Ottoman Studies LII (2018), s. 41-78 (özet ve ordugâh bölümü, s. 52-54; okundu). Evliya Çelebi Seyahatnâmesi VIII (Kahraman-Dağlı-Dankoff, YKY 2003), s. 170-254: Göger'in dipnotundan, OKUNMADI.",
  ic_not:"Rakamlar (160/40/3000) yalnız Evliya'da; Göger bunları 'şüpheli' bulur. Göger ordugâh yerleşimini 'Kandiye önü' diye genel tarif eder, çarşının yerinin planı Ek-2 haritadadır (görülmedi). Kandiye'nin kuşatma altındaki Venedikli nüfusu bu kartta yok. Çift teyit YOK.",
  yayin_adayi:false }

];
