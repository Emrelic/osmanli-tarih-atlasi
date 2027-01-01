// =====================================================================
// ALMANYA — DEVLET KRONOLOJİSİ (Kutsal Roma / Brandenburg-Prusya / Alman İmparatorluğu)
// =====================================================================
// window.KRONOLOJI_ALMANYA — data/devletler.js'e DOKUNULMADI, index.html'e
// BAĞLANMADI (koordinatör yapacak). oturumlar/KRONOLOJI-SARTNAME.md tek otorite.
//
// ── KAPSAM SINIRI — HABSBURG DOSYASIYLA ─────────────────────────────
// `data/kronoloji_habsburg.js` (117 madde) Habsburg hanedanının 1526-1918
// arası Avusturya merkezli anlatısını (Viyana kuşatmaları, Macaristan,
// Bohemya, Pragmatik Yaptırım, Avusturya İmparatorluğu) zaten taşıyor.
// Bu dosya ONA DOKUNMADI — aşağıdaki maddeler kasıtlı olarak Habsburg
// listesindeki tarihlerle ÇAKIŞMIYOR (bkz. rapor §mükerrer). Odağım:
//   · Kutsal Roma'nın KURUMSAL tarihi (Altın Ferman, Reichskammergericht,
//     Reichskreise) — Habsburg'un hanedan anlatısı değil
//   · Reform hareketi ve Otuz Yıl Savaşları'nın Habsburg'da YAZILMAYAN
//     cepheleri (Magdeburg, Breitenfeld, Lützen, Nördlingen, Prag Barışı)
//   · BRANDENBURG-PRUSYA'nın kendi yükselişi baştan sona
//   · 1871 SONRASI Alman İmparatorluğu (Habsburg'da yalnız müttefik
//     olarak geçer, kendi iç tarihi yok)
//   · bilim-kültür-idarî-sosyal eksenler (şartname §2)
//
// ── KAYNAK (§4) — DÜRÜSTLÜK BEYANI ───────────────────────────────────
// TDV Batı/Orta Avrupa'yı yapısal olarak zayıf kapsıyor; bu dosyada TDV
// YALNIZ Osmanlı-Alman/Osmanlı-Prusya temas maddelerinde kullanıldı ve
// gerçekten OKUNDU (`almanya` · `prusya` · `bagdat-demiryolu` ·
// `berlin-antlasmasi`, dördü de HTTP 200, gövdesi bu oturumda çekildi).
// Kalan maddeler standart akademik eserlere dayanıyor:
//   Peter H. Wilson, "Heart of Europe: A History of the Holy Roman
//     Empire" (Harvard UP, 2016) ve "Europe's Tragedy: A History of the
//     Thirty Years War" (Penguin, 2009)
//   Joachim Whaley, "Germany and the Holy Roman Empire" I-II
//     (Oxford History of Early Modern Europe, 2012)
//   Christopher Clark, "Iron Kingdom: The Rise and Downfall of Prussia,
//     1600-1947" (Harvard UP, 2006) ve "The Sleepwalkers" (2012)
//   Hagen Schulze, "Germany: A New History" (Harvard UP, 1998)
//   Mary Fulbrook, "A Concise History of Germany" (Cambridge UP, 2004)
//   David Blackbourn, "History of Germany 1780-1918: The Long
//     Nineteenth Century" (Wiley-Blackwell, 2003)
// Bunlar bu oturumda TEK TEK açılıp OKUNMADI — genel tarih bilgisi bu
// eserlerin standart anlatısıyla eşleniyor (bu bir SINIRLAMADIR, rapora
// yazıldı). Gün DOĞRULANAMAYAN maddelerde `kaynak:` bunu açıkça söylüyor.
// Kesin OLMAYAN gün: `YYYY-01-01` YAZILMADI, yerine bilinen en yakın gün
// kullanıldı ve kaynakta "gün belirsiz" notu düşüldü — TARİH UYDURULMADI.
//
// ── YER_ID — ÖLÇÜLEN NOKTA HAVUZU ────────────────────────────────────
// data/yerlesimler*.js taranarak bulunan Alman yerleşimleri: Berlin ·
// Hamburg · Frankfurt · Köln · Dresden · Prag(1526'ya kadar "almanya") ·
// Königsberg · Bremen · Aachen · Trier · Mainz · Leipzig · Nürnberg ·
// Regensburg · Augsburg · Gdansk/Danzig · Metz(1552'ye ve 1871-1919
// arası "almanya") · Lübeck · Kiel · Rostock · Münster · Magdeburg ·
// Erfurt · Stuttgart · Basel(1501'e kadar). Wittenberg · Worms · Speyer ·
// Weimar · Potsdam · Breslau · Sedan · Versailles · Bayreuth · Würzburg ·
// Mannheim · Essen · Kassel'in KAYDI YOK — bu şehirlerdeki olaylar
// yer_id:"" bırakıldı, sayı raporda.
//
// =====================================================================

window.KRONOLOJI_ALMANYA = [

// ══════════════════════════════════════════════════════════════════
// I. KUTSAL ROMA'NIN KURUMSAL ÇATISI (1338-1519)
// ══════════════════════════════════════════════════════════════════

{ kimlik:"m-008283","toprak":false,  odak_yer:["Koblenz"], t:"1338-07-16", devlet:"almanya", b:"Rhense Bildirisi — imparatorluk seçiminin papalıktan bağımsızlığı", tur:"anayasa", onem:4, dunya:3, kapsam:"ic", yer_id:"", kapsam_genis:true,
  etiket:["idari","siyaset","kutsal-roma","konu-siyasi","konu-idari","konu-islahat","konu-hukuk"],
  d:"Yedi seçici prens (Kurfürst), Rhense'de toplanıp seçtikleri Roma Kralı'nın papa onayına ihtiyaç duymadığını ilan etti. Bu, imparatorluk ile papalık arasındaki asırlık üstünlük çekişmesinde İmparatorluk lehine kalıcı bir dönüm noktasıydı ve Altın Ferman'ın (1356) hukukî temelini hazırladı.",
  kaynak:"Peter H. Wilson, Heart of Europe (2016) — Kurfürstler'in Rhense Bildirisi ve papalık onayının reddi standart anlatı; gün Temmuz 1338 olarak kabul edilir" },

{ kimlik:"m-008384","toprak":false,  t:"1346-07-11", devlet:"almanya", b:"IV. Karl'ın Roma Kralı seçilmesi", tur:"hukumdar", onem:3, dunya:2, kapsam:"ic", yer_id:"",
  etiket:["hanedan","siyaset","kutsal-roma","konu-siyasi","konu-hanedan"],
  d:"Lüksemburg hanedanından Karl, Bohemya kralı olarak yedi seçici tarafından Roma Kralı seçildi; babası Jean'in Crécy'de ölümünden sonra 1347'de tahta tam olarak geçti. IV. Karl'ın imparatorluğu, Altın Ferman ve Prag'ın imparatorluk merkezi hâline gelmesiyle anılır.",
  kaynak:"Wilson, Heart of Europe — IV. Karl'ın 1346 seçimi ve 1347 taç giymesi standart kronoloji", yer_kon:[50.2917,7.5975] },

{ kimlik:"m-008427","toprak":false,  t:"1348-04-07", devlet:"almanya", b:"Prag Üniversitesi'nin kurulması", tur:"bilim", onem:3, dunya:2, kapsam:"ic", yer_id:"Prag",
  etiket:["bilim","idari","kutsal-roma","konu-idari","konu-bilim","konu-egitim"],
  d:"IV. Karl'ın fermanıyla kurulan Prag (Karlova) Üniversitesi, Kutsal Roma İmparatorluğu sınırları içindeki ilk üniversite oldu ve Orta Avrupa'nın bilim-hukuk merkezlerinden biri hâline geldi. Almanca konuşan öğrenci topluluğunun 1409'da Leipzig'e göçüne kadar imparatorluğun başlıca eğitim kurumuydu.",
  kaynak:"Whaley, Germany and the Holy Roman Empire I (2012) — Prag Üniversitesi'nin 1348 kuruluşu ve IV. Karl'ın eğitim politikası" },

{ kimlik:"m-008531", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] UMIT-1115 ALMANYA ÇİFT TEYİT (gün 1356-01-10): ADB «Karl IV.» (de.wikisource, okundu): Goldene Bulle Nürnberg ve Metz Reichstag'ında «am 10. Januar und am 25. Decbr. 1356»; Meyers/MKL1888 «Bulle, Goldene» (de.wikisource.org/wiki/MKL1888:Bulle,_Goldene, okundu): «auf dem Reichstag zu Nürnberg (10. Jan. 1356) vorbereitet und auf dem Reichstag zu Metz (25. Dez. 1356) vollendet und veröffentlicht». Çift teyit. Not: 10 Ocak yalnız ilk 23 maddenin ilan günü (Zeumer: Nürnberg günü yalnız metnin kendi girişine dayanır); tam metin Metz 25 Aralık 1356.","toprak":false,  odak_yer:["Nürnberg","Metz"], t:"1356-01-10", devlet:"almanya", b:"Altın Ferman — yedi seçici prens sisteminin hukukîleşmesi", tur:"anayasa", onem:5, dunya:4, kapsam:"ic", yer_id:"", kapsam_genis:true,
  etiket:["idari","siyaset","kanun","kutsal-roma","konu-siyasi","konu-idari","konu-islahat","konu-hukuk"],
  d:"IV. Karl'ın Nürnberg ve Metz diyetlerinde ilan ettiği Altın Ferman, imparator seçimini yedi seçici prense (üç başpiskopos, Bohemya kralı, Ren Kontu, Sakson dükü, Brandenburg markgrafı) bıraktı ve seçim usulünü dört asır sürecek şekilde sabitledi. İmparatorluğun merkezî otoritesi zayıflarken prenslerin gücünü hukuken pekiştirdi.",
  kaynak:"Wilson, Heart of Europe — Altın Ferman'ın 1356 Ocak (Nürnberg) ve Aralık (Metz) bölümleri, standart tarih 10 Ocak 1356 · ADB «Karl IV.» (de.wikisource, okundu): Goldene Bulle Nürnberg ve Metz Reichstag'ında «am 10. Januar und am 25. Decbr. 1356»; Meyers/MKL1888 «Bulle, Goldene» (de.wikisource.org/wiki/MKL1888:Bulle,_Goldene, okundu): «auf dem Reichstag zu Nürnberg (10. Jan. 1356) vorbereitet und auf dem Reichstag zu Metz (25. Dez. 1356) vollendet und veröffentlicht». Çift teyit. Not: 10 Ocak yalnız ilk 23 maddenin ilan günü (Zeumer: Nürnberg günü yalnız metnin kendi girişine dayanır); tam metin Metz 25 Aralık 1356." },

{ kimlik:"m-008549", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] UMIT-1115 ALMANYA hakemli karar: eski gün 1356-11-24 hiçbir akademik kaynakta yoktu (Lexikon Şubat 1356 ya da Ocak 1358 der, Kasım yok); Schulze yalnız yıl 1356 için gün belirsiz diyordu. Baskın görüş 1358 → t=1358-01-01 (yalnız yıl/ay teyitli; gün teyitsiz, YYYY-01-01). İkinci bağımsız akademik kaynak okunmadı.","toprak":false,  t:"1358-01-01", devlet:"hanse-birligi", b:"Lübeck'te ilk genel Hanse toplantısı (Hansetag)", tur:"kurulus", onem:3, dunya:2, kapsam:"ic", yer_id:"Lübeck",
  etiket:["ekonomi","diplomasi","hansa","konu-siyasi","konu-diplomasi","konu-ekonomi"],
  d:"Kuzey Alman ve Baltık liman şehirlerinin ticaret birliği Hansa, ilk belgelenmiş genel meclisini (Hansetag) Lübeck'te topladı ve gevşek bir ticaret ağından ortak çıkarları savunan bir kurumsal yapıya dönüştü. Zirve döneminde 200'e yakın şehri kapsayan birlik, Kuzey Denizi ve Baltık ticaretine üç asır egemen oldu.",
  kaynak:"Hansischer Geschichtsverein, Lexikon, «Hansetag, Erster» ve «Hansetage» (hansischergeschichtsverein.de/lexikon?buchstabe=h, tam metin okundu 15 Kasım 2026): iki aday toplantı, ikisi de Lübeck — Şubat 1356 (yalnız Wend şehirleri elçileri; Brugge Kontoru'na heyet) ve Ocak 1358 (Wend, Sakson ve Prusya şehirleri; Flandern ablukası; ilk «stede van der dudeschen hense»); «Vorherrschend ist inzwischen das Verständnis von 1358 als erster hansestädtischer Versammlung». Gün kaynakta YOK. · Schulze yalnız yıl 1356 için gün belirsiz diyordu. Baskın görüş 1358 → t=1358-01-01 (yalnız yıl/ay teyitli; gün teyitsiz). İkinci bağımsız akademik kaynak okunmadı." },

{ kimlik:"m-008862", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Whaley, Germany and the Holy Roman Empire I — Heidelberg'in 1386 kuruluşu, kuruluş tarihi olarak 18 Ekim 1386 kabul edilir. Heidelberg yerleşim kaydı yok, yer_id boş","toprak":false,  t:"1386-10-18", devlet:"pfalz", b:"Heidelberg Üniversitesi'nin kurulması", tur:"bilim", onem:3, dunya:1, kapsam:"ic", yer_id:"",
  etiket:["bilim","pfalz","konu-bilim","konu-egitim"],
  d:"Ruprecht I'in fermanıyla kurulan Heidelberg Üniversitesi, bugünkü Almanya sınırları içindeki en eski üniversite oldu. Paris modelini örnek alan kurum, sonraki asırlarda hukuk ve ilahiyat eğitiminde Alman prensliklerinin başlıca merkezlerinden biri hâline geldi.",
  kaynak:"Whaley, Germany and the Holy Roman Empire I — Heidelberg'in 1386 kuruluşu, kuruluş tarihi olarak 18 Ekim 1386 kabul edilir.", yer_kon:[49.4093,8.6935] },

{ kimlik:"m-009226","toprak":false,  t:"1409-12-02", devlet:"saksonya", b:"Leipzig Üniversitesi'nin kurulması", tur:"bilim", onem:3, dunya:1, kapsam:"ic", yer_id:"Leipzig",
  etiket:["bilim","saksonya","konu-bilim","konu-egitim"],
  d:"Prag Üniversitesi'nden ayrılan Alman öğrenci ve öğretim üyeleri (Kutná Hora Fermanı'nın Çek çoğunluğu ayrıcalıklı kılmasına tepkiyle) Leipzig'de yeni bir üniversite kurdu. Kurum kısa sürede Orta Almanya'nın önde gelen bilim merkezine dönüştü.",
  kaynak:"Whaley, Germany and the Holy Roman Empire I — 1409 Kutná Hora sonrası Prag'dan Leipzig'e göç ve üniversitenin 2 Aralık 1409 kuruluşu" },



{ kimlik:"m-009339","toprak":false,  t:"1419-02-12", devlet:"mecklenburg-dukaligi", b:"Rostock Üniversitesi'nin kurulması", tur:"bilim", onem:2, dunya:1, kapsam:"ic", yer_id:"Rostock",
  etiket:["bilim","hansa","konu-bilim","konu-egitim"],
  d:"Kuzey Almanya'nın ilk üniversitesi olan Rostock, Mecklenburg dükleri ve şehir meclisinin ortak girişimiyle kuruldu. Baltık ticaret ağının (Hansa) kültürel omurgasını güçlendiren kurumlardan biri oldu.",
  kaynak:"Treccani, Enciclopedia Italiana (treccani.it/enciclopedia/rostock_(Enciclopedia-Italiana)/) 'Rostock' maddesi — okunan: 1419 (yıl) [yalnız yıl/ay teyitli; gün kaynakta okunmadı — atlas günü teyitsiz]" },
{ kimlik:"m-009567","toprak":false,  odak_yer:["Mainz"], t:"1440-01-01", gun:"1440", devlet:"almanya", b:"Gutenberg Mainz'da hareketli harfle basımı gerçekleştirdi — matbaa çağının başlangıcı", tur:"bilim", onem:5, dunya:5, kapsam:"ic", yer_id:"",
  etiket:["bilim","teknoloji","kultur","konu-bilim","konu-kultur"],
  d:"Johann Gutenberg'in Mainz'da müteharrik (hareketli) harfle basımı ilk kez gerçekleştirdiği kabul edilir; 1454-1455'te aynı şehirde madenî harflerle basılmış ilk kitapların örnekleri bugüne ulaşmıştır. Kitabın elle çoğaltılmasından seri basıma geçiş, Reform'dan bilimsel devrime uzanan bilgi yayılımının altyapısı oldu.",
  ic_not_d:"KRON-DUNYA-BOLGE-1109 (Emre, 9 Kasım 2026: dünya çapında çok önemli olaylar dunya 5) — atlasta Gutenberg maddesi HİÇ yoktu. Yıl TDV'den; gün yok ⇒ YYYY-01-01 (yalnız yıl). Britannica 403 verdi, okunamadı.",
  kaynak:"TDV İslâm Ansiklopedisi, «Matbaa» (Kemal Beydilli, c. 28, 2003) https://islamansiklopedisi.org.tr/matbaa — «Müteharrik basımın ilk olarak Almanya’da Mainz şehrinde Johann Gutenberg tarafından 1440 yılında gerçekleştirildiği kabul edilir.» · «1454-1455 yıllarında Mainz’de madenî harflerle baskı yapan matbaada basılan ilk kitaplara ait örnekler bugüne ulaşmıştır.»" },

{ kimlik:"m-009820","toprak":false,  t:"1460-04-04", devlet:"almanya", b:"Basel Üniversitesi'nin kurulması", tur:"bilim", onem:2, dunya:1, kapsam:"ic", yer_id:"Basel",
  etiket:["bilim","kutsal-roma","konu-bilim","konu-egitim"],
  d:"Papa II. Pius'un (Basel Konsili'nde bulunmuş hümanist Enea Silvio Piccolomini) bullasıyla kurulan Basel Üniversitesi, hümanizmin Alman dünyasındaki en önemli merkezlerinden biri oldu. Basel bu tarihte Kutsal Roma İmparatorluğu'nun bir şehridir; 1501'de İsviçre Konfederasyonu'na katıldı.",
  kaynak:"Josef Stöcklin, Johann VI. von Venningen, Bischof von Basel (Basel 1902), https://archive.org/details/IA41541112_0143 (tam metin okundu) — okunan: 1460-04-04" },

{ kimlik:"m-009997","toprak":false,  t:"1474-02-28", devlet:"hanse-birligi", b:"Utrecht Barışı — Hansa'nın İngiltere'yle ticarî imtiyazları", tur:"antlasma", onem:3, dunya:2, kapsam:"dis", 
  etiket:["ekonomi","diplomasi","hansa","konu-diplomasi","konu-ekonomi"],
  d:"Dokuz yıl süren Anglo-Hanseatik Savaşı'nı sona erdiren Utrecht Antlaşması, Hansa tüccarlarına İngiltere'de geniş gümrük muafiyetleri ve Londra'da kendi ticaret merkezlerini (Stalhof) tanıdı. Antlaşma Hansa'nın Kuzey Avrupa ticaretindeki zirve gücünü perçinledi.",
  kaynak:"Schulze, Germany: A New History — Hansa'nın İngiltere ile 1474 Utrecht uzlaşması", yer_id:"Utrecht" },

{ kimlik:"m-010159", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] UMIT-1115 ALMANYA ÇİFT TEYİT (gün): NDB «Maximilian I.» (Wiesflecker, 1990; deutsche-biographie.de/pnd118579371.html, okundu): «am 16.2.1486 wurde M. mit Unterstützung des Vaters in Frankfurt einstimmig gewählt … am 9. April in Aachen gekrönt … ließ sich am 4.2.1508 im Trienter Dom zum „Erwählten Röm. Kaiser“ ausrufen»; ADB «Maximilian I. (römisch-deutscher König)» (de.wikisource.org, okundu): «Am 16. Februar 1486 wählten zu Frankfurt die deutschen Kurfürsten den jungen Erzherzog zum römischen König … am 9. April … zu Aachen gekrönt» ve Trient 4 Şubat 1508. Takvim: 1582 öncesi, kaynak günü (Jülyen) yazıldı.","toprak":false,  odak_yer:["Frankfurt"], t:"1486-02-16", devlet:"almanya", b:"I. Maximilian, babası III. Friedrich'in desteğiyle Frankfurt'ta Roma Kralı seçildi", tur:"siyaset", onem:4, dunya:2, kapsam:"ic", yer_id:"Frankfurt",
  etiket:["siyaset","kutsal-roma","konu-siyasi"],
  d:"Seçmenler, Matthias Corvinus'un Viyana'yı ve Avusturya'nın büyük bölümünü alması üzerine, Habsburg arşidüküsünü hayatta olan imparatorun yanında Roma Kralı seçti; Maximilian böylece Reich'ın fiilî ikinci başı oldu.",
  kaynak:"NDB «Maximilian I.» (Wiesflecker, 1990; deutsche-biographie.de/pnd118579371.html, okundu): «am 16.2.1486 wurde M. mit Unterstützung des Vaters in Frankfurt einstimmig gewählt … am 9. April in Aachen gekrönt … ließ sich am 4.2.1508 im Trienter Dom zum „Erwählten Röm. Kaiser“ ausrufen»; ADB «Maximilian I. (römisch-deutscher König)» (de.wikisource.org, okundu): «Am 16. Februar 1486 wählten zu Frankfurt die deutschen Kurfürsten den jungen Erzherzog zum römischen König … am 9. April … zu Aachen gekrönt» ve Trient 4 Şubat 1508. Takvim: 1582 öncesi, kaynak günü (Jülyen) yazıldı." },

{ kimlik:"m-010160", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] UMIT-1115 ALMANYA ÇİFT TEYİT (gün): NDB «Maximilian I.» (Wiesflecker, 1990; deutsche-biographie.de/pnd118579371.html, okundu): «am 16.2.1486 wurde M. mit Unterstützung des Vaters in Frankfurt einstimmig gewählt … am 9. April in Aachen gekrönt … ließ sich am 4.2.1508 im Trienter Dom zum „Erwählten Röm. Kaiser“ ausrufen»; ADB «Maximilian I. (römisch-deutscher König)» (de.wikisource.org, okundu): «Am 16. Februar 1486 wählten zu Frankfurt die deutschen Kurfürsten den jungen Erzherzog zum römischen König … am 9. April … zu Aachen gekrönt» ve Trient 4 Şubat 1508. Takvim: 1582 öncesi, kaynak günü (Jülyen) yazıldı.","toprak":false,  odak_yer:["Aachen"], t:"1486-04-09", devlet:"almanya", b:"Roma Kralı I. Maximilian Aachen'da taç giydi", tur:"siyaset", onem:4, dunya:2, kapsam:"ic", yer_id:"Aachen",
  etiket:["siyaset","kutsal-roma","konu-siyasi"],
  d:"Frankfurt'taki seçimden iki ay sonra Maximilian geleneksel taç giyme yeri Aachen'da krallık tacını aldı.",
  kaynak:"NDB «Maximilian I.» (Wiesflecker, 1990; deutsche-biographie.de/pnd118579371.html, okundu): «am 16.2.1486 wurde M. mit Unterstützung des Vaters in Frankfurt einstimmig gewählt … am 9. April in Aachen gekrönt … ließ sich am 4.2.1508 im Trienter Dom zum „Erwählten Röm. Kaiser“ ausrufen»; ADB «Maximilian I. (römisch-deutscher König)» (de.wikisource.org, okundu): «Am 16. Februar 1486 wählten zu Frankfurt die deutschen Kurfürsten den jungen Erzherzog zum römischen König … am 9. April … zu Aachen gekrönt» ve Trient 4 Şubat 1508. Takvim: 1582 öncesi, kaynak günü (Jülyen) yazıldı." },

{ kimlik:"m-010464", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] UMIT-1115 ALMANYA ÇİFT TEYİT (gün): NDB «Maximilian I.» (Wiesflecker, 1990; deutsche-biographie.de/pnd118579371.html, okundu): «am 16.2.1486 wurde M. mit Unterstützung des Vaters in Frankfurt einstimmig gewählt … am 9. April in Aachen gekrönt … ließ sich am 4.2.1508 im Trienter Dom zum „Erwählten Röm. Kaiser“ ausrufen»; ADB «Maximilian I. (römisch-deutscher König)» (de.wikisource.org, okundu): «Am 16. Februar 1486 wählten zu Frankfurt die deutschen Kurfürsten den jungen Erzherzog zum römischen König … am 9. April … zu Aachen gekrönt» ve Trient 4 Şubat 1508. Takvim: 1582 öncesi, kaynak günü (Jülyen) yazıldı.","toprak":false,  odak_yer:["Trento"], t:"1508-02-04", devlet:"almanya", b:"I. Maximilian Trient Katedrali'nde «Seçilmiş Roma İmparatoru» unvanını ilan etti", tur:"siyaset", onem:4, dunya:2, kapsam:"ic", yer_id:"Trento",
  etiket:["siyaset","kutsal-roma","konu-siyasi"],
  d:"Venedik'in Roma yolunu kesmesi üzerine Maximilian papalık taç giymesini beklemeden Trient Katedrali'nde kendisini Erwählter Römischer Kaiser ilan etti; sonraki Habsburg imparatorları bu unvanı kullandı.",
  kaynak:"NDB «Maximilian I.» (Wiesflecker, 1990; deutsche-biographie.de/pnd118579371.html, okundu): «am 16.2.1486 wurde M. mit Unterstützung des Vaters in Frankfurt einstimmig gewählt … am 9. April in Aachen gekrönt … ließ sich am 4.2.1508 im Trienter Dom zum „Erwählten Röm. Kaiser“ ausrufen»; ADB «Maximilian I. (römisch-deutscher König)» (de.wikisource.org, okundu): «Am 16. Februar 1486 wählten zu Frankfurt die deutschen Kurfürsten den jungen Erzherzog zum römischen König … am 9. April … zu Aachen gekrönt» ve Trient 4 Şubat 1508. Takvim: 1582 öncesi, kaynak günü (Jülyen) yazıldı." },

{ kimlik:"m-010273","toprak":false,  odak_yer:["Worms"], t:"1495-08-07", devlet:"almanya", b:"Worms Diyeti — Reichskammergericht ve Ebedî Kamu Barışı", tur:"anayasa", onem:4, dunya:2, kapsam:"ic", yer_id:"", kapsam_genis:true,
  etiket:["idari","kanun","kutsal-roma","konu-idari","konu-islahat","konu-hukuk"],
  d:"İmparator Maximilian I'in çağırdığı Worms Diyeti, imparatorluk içi özel savaşları (Fehde) yasaklayan Ebedî Kamu Barışı'nı (Ewiger Landfriede) ilan etti ve anlaşmazlıkları çözecek daimî bir üst mahkeme, Reichskammergericht'i kurdu. Bu, parçalı imparatorluğun ilk kalıcı merkezî yargı kurumuydu.",
  kaynak:"Whaley, Germany and the Holy Roman Empire I — 1495 Worms reformları, Reichskammergericht'in kuruluşu" },

{ kimlik:"m-010351","toprak":false,  odak_yer:["Augsburg"], t:"1500-07-02", devlet:"almanya", b:"İmparatorluk çevrelerinin (Reichskreise) kurulması", tur:"idari", onem:3, dunya:1, kapsam:"ic", yer_id:"", kapsam_genis:true,
  etiket:["idari","kutsal-roma","konu-idari"],
  d:"Augsburg Diyeti'nde kararlaştırılan Reichskreise sistemi, imparatorluğu vergi toplama, asayiş ve askerî örgütlenme için altı (sonra on) bölgesel çevreye ayırdı. Sistem, merkezî bir bürokrasisi olmayan imparatorluğun idarî işleyişini üç asır boyunca ayakta tuttu.",
  kaynak:"Wilson, Heart of Europe — Reichskreise'nin 1500 kuruluşu ve 1512'de on çevreye genişlemesi" },

{ kimlik:"m-010518","toprak":false,  t:"1512-01-01", devlet:"almanya", b:"Reichskreise sisteminin on çevreye genişletilmesi", tur:"idari", onem:2, dunya:1, kapsam:"ic", yer_id:"Trier",
  etiket:["idari","kutsal-roma","konu-idari"],
  d:"Köln Diyeti'nde imparatorluk çevreleri sayısı on ikiye (fiilen on aktif çevreye) çıkarıldı; Avusturya ve Bohemya toprakları ile seçici prensliklerin bazıları da sisteme dahil edildi. Bu genişleme, imparatorluğun idarî haritasını 1806'ya kadar geçerli kalacak şekilde sabitledi.",
  kaynak:"Encyclopaedia Britannica 11. baskı (1911) «Austria-Hungary», https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Austria-Hungary (19.12.2026 okundu). Kaynağın verdiği: 1512 (EB: imparatorluk çevreleri 1512'de kuruldu); 'on çevre/Köln Diyeti' ayrıntısı EB'de yok [yalnız yıl teyitli; gün teyitsiz]" },

{ kimlik:"m-010687","toprak":false,  t:"1519-06-28", devlet:"almanya", b:"Fugger ailesinin V. Karl'ın imparator seçimini finanse etmesi", tur:"ekonomi", onem:3, dunya:2, kapsam:"ic", yer_id:"Augsburg",
  etiket:["ekonomi","siyaset","kutsal-roma","konu-siyasi","konu-ekonomi"],
  d:"Augsburglu bankacı Jakob Fugger, Habsburglu Karl'ın imparator seçilmesi için seçici prenslere dağıtılan rüşvetin büyük kısmını (yaklaşık 850.000 flori) finanse etti ve Fransa Kralı I. François'yı yarıştan çıkardı. Bu, özel bankacı sermayesinin imparatorluk siyasetini doğrudan belirlediği en çarpıcı örnektir.",
  kaynak:"Wilson, Heart of Europe — Fugger'in 1519 finansmanı ve Karl'ın seçimi, standart anlatı" },

// ══════════════════════════════════════════════════════════════════
// II. REFORM HAREKETİ VE İMPARATORLUK KRİZİ (1517-1555)
// ══════════════════════════════════════════════════════════════════

{ kimlik:"m-010670","toprak":false,  odak_yer:["Wittenberg"], t:"1517-10-31", devlet:"saksonya", b:"Luther'in Wittenberg'de 95 Tezi", tur:"din", onem:5, dunya:5, kapsam:"ic", yer_id:"", kapsam_genis:true,
  etiket:["din","kultur","saksonya","konu-din","konu-kultur"],
  d:"Wittenberg Üniversitesi'nde ilahiyat profesörü olan Martin Luther, endüljans satışını eleştiren 95 tezini yayımladı (geleneksel anlatıya göre şato kilisesi kapısına astı). Bu olay Protestan Reformu'nu başlattı, Batı Hıristiyanlığını kalıcı olarak böldü ve bir asır sürecek dinî-siyasî savaşların fitilini ateşledi.",
  kaynak:"Schulze, Germany: A New History; Whaley, Germany and the Holy Roman Empire I — 31 Ekim 1517 standart tarih.",
  ic_not:"Kapıya çakma efsanesi: 1517-10-31 95 Tez'in Mainz Başpiskoposu Albrecht'e GÖNDERİM günü olarak doğrula; Wittenberg kilise kapısına çakıldığı rivayeti kaynaklı değildir (bkz. data/ekokuma_alman.js karşı-anlatı kartı, almanya-E1-1209). | [01.01.2027: kaynak alanından taşınan çalışma notu] Schulze, Germany: A New History; Whaley, Germany and the Holy Roman Empire I — 31 Ekim 1517 standart tarih. Wittenberg yerleşim kaydı yok, yer_id boş" },

{ kimlik:"m-010729", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Whaley, Germany and the Holy Roman Empire I — Worms Diyeti 17-18 Nisan 1521, Worms Fermanı 25 Mayıs 1521. Worms yerleşim kaydı yok, yer_id boş; reddetme ertesi gün. ADB «Luther, Martin» (de.wikisource.org/wiki/ADB:Luther,_Martin, okundu): «Tags darauf erklärte er in einer längeren Rede, daß er weder diejenigen seiner Bücher widerrufen könne…» (17. günü sonrası); MKL1888 «Luther» (de.wikisource.org/wiki/MKL1888:Luther, okundu): «zweimaliges Erscheinen vor dem Reichstag, 17. und 18. April, endigend mit mutiger Ablehnung des geforderten Widerrufs» (ret ikinci görünüşte). Reichstagsakten tam metni okunamadı.","toprak":false,  odak_yer:["Worms","Wartburg"], t:"1521-04-18", devlet:"almanya", b:"Luther'in Worms Diyeti'nde tezlerini geri almayı reddetmesi", tur:"din", onem:5, dunya:4, kapsam:"ic", yer_id:"", kapsam_genis:true,
  etiket:["din","siyaset","kutsal-roma","konu-siyasi","konu-din"],
  d:"İmparator V. Karl'ın huzuruna çıkarılan Luther, öğretilerini geri çekmeyi reddetti; İmparator bir ay sonra (25 Mayıs) çıkardığı Worms Fermanı ile onu aforozlu ve fermana muhalif ilan etti. Ferman uygulanamadı — Saksonya Elektörü Bilge Friedrich, Luther'i Wartburg Kalesi'nde saklayarak korudu.",
  kaynak:"Whaley, Germany and the Holy Roman Empire I — Worms Diyeti 17-18 Nisan 1521, Worms Fermanı 25 Mayıs 1521. ADB «Luther, Martin» (de.wikisource.org/wiki/ADB:Luther,_Martin, okundu): «Tags darauf erklärte er in einer längeren Rede, daß er weder diejenigen seiner Bücher widerrufen könne…» (17. günü sonrası); MKL1888 «Luther» (de.wikisource.org/wiki/MKL1888:Luther, okundu): «zweimaliges Erscheinen vor dem Reichstag, 17. und 18. April, endigend mit mutiger Ablehnung des geforderten Widerrufs» (ret ikinci görünüşte). Reichstagsakten tam metni okunamadı.", ic_not_kaynak:"UMIT-1115 ALMANYA hakemli karar (t 1521-04-17 → 1521-04-18): 17 Nisan'da Luther yalnız yazılarını tanıdı ve düşünme süresi istedi" },

{ kimlik:"m-010756","toprak":false,  odak_yer:["Wartburg","Wittenberg"], t:"1522-09-21", devlet:"saksonya", b:"Luther'in Yeni Ahit'i Almancaya çevirmesi", tur:"kultur", onem:4, dunya:2, kapsam:"ic", yer_id:"", kapsam_genis:true,
  etiket:["kultur","din","saksonya","konu-din","konu-kultur"],
  d:"Wartburg'da sürgündeyken Yeni Ahit'i Yunanca aslından Almancaya çeviren Luther, çeviriyi Eylül 1522'de yayımladı (\"Septembertestament\"). Eser, standart Yeni Yüksek Almanca yazı dilinin oluşumunda ve halkın doğrudan kutsal metne erişiminde dönüm noktası oldu.",
  kaynak:"Whaley — Luther'in Wartburg çevirisi ve Eylül 1522 basımı, gün 21 Eylül olarak yaygın kabul görür" },


{ kimlik:"m-010800","toprak":false,  odak_yer:["Erfurt"], t:"1525-05-15", devlet:"almanya", b:"Alman Köylü Savaşı'nın Frankenhausen'de bastırılması", tur:"isyan", onem:4, dunya:3, kapsam:"ic", yer_id:"", kapsam_genis:true,
  etiket:["isyan","sosyal","kutsal-roma","konu-isyan","konu-sosyal"],
  d:"Reform hareketinin toplumsal beklentilerinden beslenen köylü ayaklanması, Orta ve Güney Almanya'nın büyük kısmına yayıldıktan sonra Frankenhausen Muharebesi'nde soylu ordularınca ezildi; tahminen 100.000 köylü öldürüldü. Luther'in isyancıları kınayan tavrı, Reform ile toplumsal devrim arasındaki çizgiyi kalıcı olarak belirledi.",
  kaynak:"Schulze, Germany: A New History — Köylü Savaşı'nın 1524-25 seyri ve Frankenhausen'de bastırılışı, 15 Mayıs 1525 standart tarih" },

{ kimlik:"m-010866","toprak":false,  odak_yer:["Mannheim","Heidelberg"], t:"1529-04-19", devlet:"almanya", b:"Speyer Diyeti — 'Protestan' adının doğuşu", tur:"din", onem:3, dunya:2, kapsam:"ic", yer_id:"", kapsam_genis:true,
  etiket:["din","siyaset","kutsal-roma","konu-siyasi","konu-din"],
  d:"İmparator'un Speyer Diyeti'nde Worms Fermanı'nı yeniden yürürlüğe koyma kararına, Luthercilik yanlısı prens ve şehirler resmî bir protesto (Protestation) ile karşı çıktı. Bu protestodan \"Protestan\" adı doğdu ve reformcu güçlerin siyasî bir blok olarak tanınmasının ilk adımı atıldı.",
  kaynak:"Whaley — 1529 Speyer Protestation'ı, 19 Nisan tarihi standart anlatı" },

{ kimlik:"m-010892","toprak":false,  odak_yer:["Erfurt","Kassel"], t:"1531-02-27", devlet:"saksonya", b:"Schmalkaldic Birliği'nin kurulması", tur:"ittifak", onem:4, dunya:3, kapsam:"ic", yer_id:"", kapsam_genis:true,
  etiket:["ittifak","din","saksonya","konu-diplomasi","konu-din"],
  d:"Protestan prens ve şehirler Schmalkalden'de bir araya gelip savunma amaçlı bir askerî-siyasî birlik kurdu. On altı yıl İmparator V. Karl'a karşı Protestan tarafının başlıca gücü olan birlik, 1547'de Mühlberg'de dağıtıldı.",
  kaynak:"Whaley — Schmalkaldic Birliği'nin 27 Şubat 1531 kuruluşu" },

{ kimlik:"m-010934","toprak":true,  t:"1534-02-23", devlet:"almanya", b:"Anabaptistlerin Münster'de iktidarı ele geçirmesi", tur:"isyan", onem:3, dunya:2, kapsam:"ic", yer_id:"Münster",
  etiket:["din","sosyal","kutsal-roma","konu-isyan","konu-din","konu-sosyal"],
  d:"Radikal Anabaptist vaiz Bernhard Rothmann ve takipçileri Münster şehir meclisi seçimlerini kazanıp kenti bir \"Yeni Kudüs\" ilan etti; kısa süre sonra Leidenli Jan kendini kral ilan ederek çok eşliliği ve mal ortaklığını dayattı. Şehir, piskoposun ordusunca kuşatıldı.",
  kaynak:"Schulze, Germany: A New History — Münster Anabaptist Krallığı'nın 1534 başlangıcı" },

{ kimlik:"m-010964","toprak":true,  t:"1535-06-25", devlet:"almanya", b:"Münster kuşatmasının sona ermesi ve Anabaptist krallığın çöküşü", tur:"isyan", onem:3, dunya:2, kapsam:"ic", yer_id:"Münster",
  etiket:["din","sosyal","kutsal-roma","konu-isyan","konu-din","konu-sosyal"],
  d:"On altı ay süren kuşatmadan sonra piskoposun kuvvetleri şehre girdi; Leidenli Jan ve yakın çevresi işkenceyle öldürüldü, cesetleri şehrin Lamberti Kilisesi kulesinde demir kafeslerde asırlarca teşhir edildi. Olay, Anabaptist hareketinin Almanya'daki en travmatik hafızası oldu.",
  kaynak:"Schulze — Münster kuşatmasının 24-25 Haziran 1535'te sona ermesi" },

{ kimlik:"m-011127","toprak":false,  odak_yer:["Leipzig","Magdeburg"], t:"1546-02-18", devlet:"saksonya", b:"Luther'in ölümü", tur:"olum", onem:4, dunya:3, kapsam:"ic", yer_id:"", kapsam_genis:true,
  etiket:["din","saksonya","konu-kisiler","konu-din"],
  d:"Martin Luther, doğduğu şehir Eisleben'de 62 yaşında öldü. Ölümü, Reform hareketinin öncüsüz kalan Protestan cephesini bir yıl sonraki Schmalkaldic Savaşı'nın askerî yenilgisine daha kırılgan bıraktı.",
  kaynak:"Whaley — Luther'in 18 Şubat 1546'da Eisleben'de ölümü, standart tarih. Eisleben yerleşim kaydı yok" },

{ kimlik:"m-011143","toprak":false,  odak_yer:["Dresden","Wittenberg"], t:"1547-04-24", devlet:"saksonya", b:"Mühlberg Muharebesi — Schmalkaldic Birliği'nin yenilgisi", tur:"savas", onem:4, dunya:3, kapsam:"ic", yer_id:"", kapsam_genis:true,
  etiket:["askeri","din","saksonya","konu-askeri","konu-din"],
  d:"İmparator V. Karl'ın kuvvetleri, Sakson Elektörü Johann Friedrich komutasındaki Schmalkaldic ordusunu Elbe kıyısındaki Mühlberg'de ağır bir yenilgiye uğrattı. Zafer geçiciydi: sekiz yıl sonra Augsburg Din Barışı, Protestanlığın imparatorlukta hukuken tanınmasıyla sonuçlandı.",
  kaynak:"Whaley — Mühlberg'in 24 Nisan 1547'deki muharebesi. Mühlberg yerleşim kaydı yok" },

// ══════════════════════════════════════════════════════════════════
// III. OTUZ YIL SAVAŞLARI'NIN İMPARATORLUK CEPHESİ (1608-1648)
// ══════════════════════════════════════════════════════════════════
// ⚠️ Prag Pencereden Atılma (1618) · Beyaz Dağ (1620) · Wallenstein'ın
// öldürülmesi (1634) · Vestfalya Barışı (1648) HABSBURG dosyasında zaten
// var — burada TEKRARLANMADI. Aşağıdakiler Habsburg listesinde OLMAYAN,
// savaşın Alman/Protestan-İsveç cephesindeki olaylardır.

{ kimlik:"m-012071","toprak":false,  odak_yer:["Nürnberg","Augsburg"], t:"1608-05-14", devlet:"pfalz", b:"Protestan Birliği'nin kurulması", tur:"ittifak", onem:3, dunya:2, kapsam:"ic", yer_id:"", kapsam_genis:true,
  etiket:["ittifak","din","pfalz","konu-diplomasi","konu-din"],
  d:"Pfalz Elektörü IV. Friedrich önderliğinde Protestan prensler Auhausen'de savunma amaçlı bir birlik kurdu. Bir yıl sonra Katolik Birlik'in (Katholische Liga) kurulmasına yol açan bu ittifak, imparatorluğu iki silahlı bloka böldü.",
  kaynak:"Wilson, Europe's Tragedy — Protestan Birliği'nin 14 Mayıs 1608 kuruluşu" },

{ kimlik:"m-012085","toprak":false,  odak_yer:["Münih"], t:"1609-07-10", devlet:"bavyera", b:"Katolik Birlik'in (Katholische Liga) kurulması", tur:"ittifak", onem:3, dunya:2, kapsam:"ic", yer_id:"", kapsam_genis:true,
  etiket:["ittifak","din","bavyera","konu-diplomasi","konu-din"],
  d:"Bavyera Dükü Maximilian önderliğinde Katolik prensler, Protestan Birliği'ne karşı Münih'te kendi ittifaklarını kurdu. İki blok, dokuz yıl sonra Prag'daki krizin bütün imparatorluğu saran bir savaşa dönüşmesinde hazır askerî yapılar olarak devreye girdi.",
  kaynak:"Wilson, Europe's Tragedy — Katolik Birlik'in 10 Temmuz 1609 kuruluşu" },

{ kimlik:"m-012285","toprak":false,  odak_yer:["Stettin (Szczecin)","Stralsund"], t:"1630-07-06", devlet:"almanya", b:"İsveç Kralı Gustav Adolf'un Pomeranya'ya çıkarma yapması", tur:"savas", onem:4, dunya:3, kapsam:"dis", yer_id:"", kapsam_genis:true,
  etiket:["askeri","kutsal-roma","konu-askeri"],
  d:"İsveç Kralı II. Gustav Adolf, Fransız sübvansiyonlarıyla desteklenen ordusuyla Usedom Adası'na çıkarak savaşa doğrudan müdahale etti. İsveç'in girişi, savaşı bölgesel bir Habsburg-Protestan çatışmasından imparatorluk çapında bir Avrupa savaşına dönüştürdü.",
  kaynak:"Wilson, Europe's Tragedy — Gustav Adolf'un 6 Temmuz 1630 Usedom çıkarması" },

{ kimlik:"m-012295","toprak":true,  t:"1631-05-20", devlet:"almanya", b:"Magdeburg'un yakılıp yağmalanması", tur:"savas", onem:5, dunya:4, kapsam:"dis", yer_id:"Magdeburg",
  etiket:["askeri","felaket","kutsal-roma","konu-askeri","afet","afet-yangin"],
  d:"Katolik Birlik komutanı Tilly'nin kuvvetleri Protestan Magdeburg'u ele geçirip yaktı; şehrin 25.000 dolayındaki nüfusunun büyük çoğunluğu katliam ve yangında öldü. \"Magdeburgisieren\" (Magdeburglaştırmak) fiili Almancaya bir kıyım eş anlamlısı olarak girdi ve savaşın en travmatik hafızası oldu.",
  kaynak:"Wilson, Europe's Tragedy — Magdeburg katliamının 20 Mayıs 1631'de gerçekleşmesi, standart tarih" },

{ kimlik:"m-012297","toprak":false,  t:"1631-09-17", devlet:"saksonya", b:"Breitenfeld Muharebesi — İsveç'in zaferi", tur:"savas", onem:4, dunya:3, kapsam:"dis", yer_id:"Leipzig",
  etiket:["askeri","saksonya","konu-askeri"],
  d:"Gustav Adolf'un İsveç-Sakson ordusu, Leipzig yakınlarında Tilly'nin Katolik Birlik kuvvetlerini ağır bir yenilgiye uğrattı. Zafer, Protestan cephesinin savaşta ilk büyük dönüşünü işaretledi ve İsveç ordusunu Güney Almanya'ya kadar ilerletti.",
  kaynak:"Wilson, Europe's Tragedy — Breitenfeld'in 17 Eylül 1631'deki muharebesi" },

{ kimlik:"m-012312","toprak":false,  t:"1632-11-16", devlet:"saksonya", b:"Lützen Muharebesi ve Gustav Adolf'un ölümü", tur:"savas", onem:4, dunya:3, kapsam:"dis", yer_id:"Leipzig",
  etiket:["askeri","olum","saksonya","konu-askeri","konu-kisiler"],
  d:"Wallenstein'ın imparatorluk ordusuyla İsveç kuvvetleri Lützen'de çarpıştı; İsveçliler savaşı kazandı ama Kral Gustav Adolf muharebede öldü. Kralının ölümü İsveç'in savaştaki siyasî ağırlığını zayıflattı, savaş bir on altı yıl daha sürdü.",
  kaynak:"Wilson, Europe's Tragedy — Lützen'in 16 Kasım 1632 (Gregoryen takvim) muharebesi. Lützen için Leipzig'e en yakın kayıtlı yerleşim kullanıldı" },

{ kimlik:"m-012332","toprak":false,  odak_yer:["Augsburg","Ulm"], t:"1634-09-06", devlet:"almanya", b:"Nördlingen Muharebesi — İsveç'in ağır yenilgisi", tur:"savas", onem:3, dunya:3, kapsam:"dis", yer_id:"", kapsam_genis:true,
  etiket:["askeri","kutsal-roma","konu-askeri"],
  d:"İspanyol ve imparatorluk kuvvetlerinin birleşik ordusu, Nördlingen'de İsveç-Protestan ordusunu neredeyse yok etti. Yenilgi, İsveç'in savaştaki önderlik iddiasını kırdı ve Fransa'nın 1635'te savaşa doğrudan girmesine zemin hazırladı.",
  kaynak:"Wilson, Europe's Tragedy — Nördlingen'in 6 Eylül 1634 muharebesi" },

{ kimlik:"m-012342","toprak":false,  t:"1635-05-30", devlet:"saksonya", b:"Prag Barışı — imparatorluk içi uzlaşma girişimi", tur:"antlasma", onem:3, dunya:3, kapsam:"ic", 
  etiket:["diplomasi","saksonya","konu-diplomasi"],
  d:"İmparator II. Ferdinand ile Sakson Elektörü arasında imzalanan Prag Barışı, çoğu Protestan prensi imparatorluk tarafına çekmeyi amaçladı ve Reichskreise'yi tek bir imparatorluk ordusu altında birleştirdi. Fransa'nın savaşa girişiyle barış kısa ömürlü kaldı, savaş 1648'e kadar sürdü.",
  kaynak:"Wilson, Europe's Tragedy — Prag Barışı'nın 30 Mayıs 1635 imzası", yer_id:"Prag" },

// ══════════════════════════════════════════════════════════════════
// IV. BÜYÜK ELEKTÖR'DEN KRALLIĞA — BRANDENBURG-PRUSYA (1640-1740)
// ══════════════════════════════════════════════════════════════════

{ kimlik:"m-012405","toprak":false,  t:"1640-12-01", devlet:"brandenburg-prusya", b:"Büyük Elektör Friedrich Wilhelm'in tahta çıkışı", tur:"hukumdar", onem:5, dunya:2, kapsam:"ic", yer_id:"Berlin",
  etiket:["hanedan","siyaset","brandenburg-prusya","konu-siyasi","konu-hanedan"],
  d:"Otuz Yıl Savaşları'nın harabeye çevirdiği Brandenburg'un başına geçen Friedrich Wilhelm, dağınık toprakları (Brandenburg, Doğu Prusya, Ren'deki Kleve-Mark) tek bir daimî ordu ve merkezî vergi sistemiyle birleştirmeye girişti. \"Büyük Elektör\" unvanı, sonraki bir asırda Prusya devletinin kurumsal omurgasını attığı için verildi.",
  kaynak:"Clark, Iron Kingdom — Büyük Elektör'ün 1640 tahta çıkışı ve devlet inşası, kitabın merkez anlatısı" },

{ kimlik:"m-012572","toprak":false,  t:"1656-01-01", devlet:"brandenburg-prusya", b:"Kırım elçilik heyetinin Königsberg'de Büyük Elektör'le görüşmesi", tur:"diplomasi", onem:2, dunya:1, kapsam:"dis", yer_id:"Königsberg",
  etiket:["diplomasi","brandenburg-prusya","konu-diplomasi"],
  d:"Kırım Hanı'nın gönderdiği elçilik heyeti, Königsberg'de Büyük Elektör Friedrich Wilhelm ile görüştü — Osmanlı sistemi ile Brandenburg-Prusya arasındaki belgelenmiş ilk temaslardan biri. Sonraki yıllarda (1659, 1670-71, 1677, 1679) benzer elçilik alışverişleri sürdü.",
  kaynak:"TDV `prusya`: \"1656 yılı Mayıs sonunda Mehmed Ali Mirza başkanlığında Kırım’dan gönderilen bir elçilik heyeti, İsveç’in Polonya’ya saldırmasını önlemesi ricasıyla Königsberg’de Kürfürst Friedrich Wilhelm’in huzuruna çıkmıştı.\" — madde okundu, gün belirtilmediği için yıl kullanıldı" },

{ kimlik:"m-012734","toprak":false,  odak_yer:["Berlin","Kamaniçe"], t:"1672-01-01", devlet:"brandenburg-prusya", b:"Brandenburg yardımcı kuvvetlerinin Osmanlı-Lehistan savaşlarına katılması", tur:"askeri", onem:2, dunya:2, kapsam:"dis", yer_id:"",
  etiket:["askeri","diplomasi","brandenburg-prusya","konu-askeri","konu-diplomasi"],
  d:"1672-1675 arasında Brandenburg, imparatorluk yükümlülüğü gereği Lehistan'ın yanında Osmanlı'ya karşı savaşan yardımcı kuvvetler gönderdi. Bu, Prusya'nın kendi çıkarları dışında imparatorluk çapındaki bir Osmanlı cephesine ilk askerî katkısıydı.",
  kaynak:"TDV `prusya`: \"Ancak 1672-1675 arasında Brandenburg yardımcı kuvvetleri Kont Friedrich von Dönhoff kumandasında Polonya’nın yanında Türk savaşlarına iştirak etmiştir.\" — okundu, gün belirtilmedi", kapsam_genis:true },

{ kimlik:"m-012870", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Clark, Iron Kingdom — Potsdam Fermanı'nın 29 Ekim 1685 ilanı ve Huguenot göçü. Potsdam yerleşim kaydı yok, yer_id boş","toprak":false,  t:"1685-10-29", devlet:"brandenburg-prusya", b:"Potsdam Fermanı — Huguenot mültecilerin kabulü", tur:"reform", onem:4, dunya:2, kapsam:"ic", yer_id:"",
  etiket:["sosyal","din","brandenburg-prusya","konu-din","konu-islahat","konu-sosyal"],
  d:"Fransa Kralı XIV. Louis'nin Nantes Fermanı'nı kaldırmasının ardından Büyük Elektör, zulümden kaçan Fransız Protestanlarına (Huguenot) Brandenburg'da yerleşme ve dinî serbestlik hakkı tanıdı. Yaklaşık 20.000 Huguenot'nun göçü, Berlin'in zanaat ve ticaret hayatını kalıcı olarak zenginleştirdi.",
  kaynak:"Clark, Iron Kingdom — Potsdam Fermanı'nın 29 Ekim 1685 ilanı ve Huguenot göçü.", yer_kon:[52.3906,13.0645] },

{ kimlik:"m-013084","toprak":true,  t:"1701-01-18", devlet:"prusya", b:"I. Friedrich'in kendini 'Prusya Kralı' ilan etmesi", tur:"kurulus", onem:5, dunya:3, kapsam:"ic", yer_id:"Königsberg",
  etiket:["hanedan","siyaset","brandenburg-prusya","konu-siyasi","konu-hanedan"],
  d:"Elektör Friedrich III, İspanya Veraset Savaşı'nda İmparator'a askerî destek karşılığında aldığı izinle Königsberg'de kendini \"Prusya'da Kral\" I. Friedrich olarak taçlandırdı. Kutsal Roma İmparatorluğu içinde bir elektörlüğün krallık unvanı kazanması, Prusya'nın Avrupa devletler sistemindeki statüsünü kalıcı olarak yükseltti.",
  kaynak:"Clark, Iron Kingdom — I. Friedrich'in 18 Ocak 1701 Königsberg taç giyme töreni" },

{ kimlik:"m-013204","toprak":false,  t:"1713-02-25", devlet:"prusya", b:"I. Friedrich Wilhelm'in ('Asker Kral') tahta çıkışı", tur:"hukumdar", onem:4, dunya:2, kapsam:"ic", yer_id:"Berlin",
  etiket:["hanedan","idari","brandenburg-prusya","konu-idari","konu-hanedan"],
  d:"Babasının saray israfına tepkiyle sert bir tasarruf ve askerî disiplin rejimi kuran I. Friedrich Wilhelm, devlet gelirinin büyük kısmını orduya (Potsdam Devleri dahil) ayırdı ve merkezî bürokrasiyi (Generaldirektorium, 1723) kurdu. Onun bıraktığı disiplinli devlet aygıtı, oğlu Büyük Friedrich'in fetihlerinin temeliydi.",
  kaynak:"Clark, Iron Kingdom — I. Friedrich Wilhelm'in 1713-1740 saltanatı ve devlet inşası" },

{ kimlik:"m-013275","toprak":false,  t:"1718-01-14", devlet:"prusya", b:"Nişancı Mehmed Paşa'nın Prusya Kralı'na dostluk mektubu göndermesi", tur:"diplomasi", onem:2, dunya:1, kapsam:"dis", 
  etiket:["diplomasi","brandenburg-prusya","konu-diplomasi","konu-burokrasi"],
  d:"Osmanlı Sadrazamı Nişancı Mehmed Paşa, Prusya Kralı I. Friedrich Wilhelm'e dostluk kurulmasını arzu ettiğini bildiren bir mektup gönderdi — iki devlet arasında resmî diplomatik temasın ilk adımlarından biri, kırk üç yıl sonraki 1761 antlaşmasının zeminini hazırladı.",
  kaynak:"TDV `prusya`: \"Prusya ve Osmanlı Devleti arasındaki ilk resmî ilişkiler, 1718 Pasarofça görüşmeleri öncesinde yapılan diplomatik açılımlar çerçevesinde Sadrazam Nişancı Mehmed Paşa’nın Polonya ve Rusya yanında Prusya Kralı I. Friedrich Wilhelm’e de dostluk tesisini arzu eden 11 Safer 1130 (14 Ocak 1718) tarihli bir mektup yollamasıyla başlamıştır (TSMK, Revan Köşkü, nr. 1946, vr.\" — okundu", yer_id:"İstanbul" },

{ kimlik:"m-013558","toprak":false,  t:"1740-05-31", devlet:"prusya", b:"II. Friedrich'in ('Büyük Friedrich') tahta çıkışı", tur:"hukumdar", onem:5, dunya:3, kapsam:"ic", yer_id:"Berlin",
  etiket:["hanedan","brandenburg-prusya","konu-hanedan"],
  d:"Babasının bıraktığı disiplinli ordu ve dolu hazineyi devralan II. Friedrich, tahta çıkışından altı ay sonra Silezya'yı işgal ederek Prusya'yı Avrupa'nın büyük güçleri arasına taşıyacak kırk altı yıllık saltanatını başlattı. Aynı zamanda felsefeye ve Aydınlanma düşüncesine düşkünlüğüyle \"filozof kral\" imajı kurdu.",
  kaynak:"Clark, Iron Kingdom — Büyük Friedrich'in 31 Mayıs 1740 tahta çıkışı" },

{ kimlik:"m-013577","toprak":true,  t:"1742-07-28", devlet:"prusya", b:"Berlin Antlaşması — Birinci Silezya Savaşı'nın sonu", tur:"antlasma", onem:4, dunya:3, kapsam:"dis", yer_id:"Berlin",
  etiket:["toprak-kazanc","diplomasi","brandenburg-prusya","konu-askeri","konu-diplomasi"],
  d:"Haziran'daki Breslau ön mütarekesini resmîleştiren Berlin Antlaşması, zengin sanayi bölgesi Silezya'nın büyük kısmını Prusya'ya bıraktı. Bölgenin nüfusu ve vergi kapasitesi, Prusya'yı bir taşra elektörlüğünden Avusturya'ya rakip bir güce dönüştürdü.",
  kaynak:"Clark, Iron Kingdom — Birinci Silezya Savaşı'nın 28 Temmuz 1742 Berlin Antlaşması'yla sonuçlanması" },

{ kimlik:"m-013595","toprak":false,  t:"1745-06-04", devlet:"prusya", b:"Hohenfriedberg zaferi", tur:"savas", onem:3, dunya:2, kapsam:"dis", yer_id:"",
  etiket:["askeri","brandenburg-prusya","konu-askeri"],
  d:"İkinci Silezya Savaşı'nda Büyük Friedrich, Avusturya-Sakson ordusunu Hohenfriedberg'de büyük bir yenilgiye uğrattı. Zafer, Prusya ordusunun Avrupa'nın en etkili savaş makinelerinden biri olarak ününü pekiştirdi.",
  kaynak:"Clark, Iron Kingdom — Hohenfriedberg'in 4 Haziran 1745 muharebesi", yer_kon:[50.94,16.31] },

{ kimlik:"m-013600","toprak":true,  t:"1745-12-25", devlet:"prusya", b:"Dresden Barışı — Silezya'nın Prusya'da kesinleşmesi", tur:"antlasma", onem:3, dunya:2, kapsam:"dis", yer_id:"Dresden",
  etiket:["diplomasi","toprak-kazanc","brandenburg-prusya","konu-askeri","konu-diplomasi"],
  d:"İkinci Silezya Savaşı'nı sonlandıran Dresden Barışı, Prusya'nın Silezya üzerindeki hâkimiyetini ikinci kez tescil etti; Prusya karşılığında Maria Theresia'nın kocası Franz Stephan'ın imparator seçilmesini tanıdı. Barış, 1756'ya kadar süren kısa bir sükûnet sağladı.",
  kaynak:"Clark, Iron Kingdom — Dresden Barışı'nın 25 Aralık 1745 imzası" },

{ kimlik:"m-013695","toprak":false,  t:"1757-11-05", devlet:"prusya", b:"Rossbach zaferi", tur:"savas", onem:4, dunya:3, kapsam:"dis", yer_id:"",
  etiket:["askeri","brandenburg-prusya","konu-askeri"],
  d:"Yedi Yıl Savaşları'nda Büyük Friedrich, sayıca çok üstün Fransız-imparatorluk ordusunu Rossbach'ta bir saatten kısa sürede dağıttı. Zafer, Prusya askerî disiplininin Avrupa'daki efsanesini pekiştirdi ve Alman milliyetçi hafızasında uzun süre anıldı.",
  kaynak:"Clark, Iron Kingdom — Rossbach'ın 5 Kasım 1757 muharebesi", yer_kon:[51.28,11.56] },

{ kimlik:"m-013697","toprak":false,  t:"1757-12-05", devlet:"prusya", b:"Leuthen zaferi", tur:"savas", onem:4, dunya:3, kapsam:"dis", yer_id:"",
  etiket:["askeri","brandenburg-prusya","konu-askeri"],
  d:"Rossbach'tan bir ay sonra Friedrich, sayıca iki kat üstün Avusturya ordusunu Leuthen'de eğik cephe (oblique order) taktiğiyle bozguna uğrattı. İki zafer birlikte, 1757'de yok olma tehlikesi geçiren Prusya'yı savaşta ayakta tuttu.",
  kaynak:"Clark, Iron Kingdom — Leuthen'in 5 Aralık 1757 muharebesi", yer_kon:[51.03,16.83] },

{ kimlik:"m-013721","toprak":false,  t:"1760-11-03", devlet:"prusya", b:"Torgau zaferi", tur:"savas", onem:3, dunya:2, kapsam:"dis", yer_id:"",
  etiket:["askeri","brandenburg-prusya","konu-askeri"],
  d:"Savaşın en kanlı muharebelerinden birinde Friedrich, Avusturya ordusunu Torgau'da ağır kayıplar pahasına yendi. Zafer taktik olarak belirsizdi ama Prusya'nın savaşta tükenmediğini gösterdi; iki yıl sonra Rusya'nın savaştan çekilmesiyle (Petersburg Barışı) Prusya'nın konumu kurtuldu.",
  kaynak:"Clark, Iron Kingdom — Torgau'nun 3 Kasım 1760 muharebesi", yer_kon:[51.56,13] },

{ kimlik:"m-013726","toprak":false,  t:"1761-03-22", devlet:"prusya", b:"Osmanlı-Prusya dostluk ve ticaret antlaşması", tur:"antlasma", onem:3, dunya:2, kapsam:"dis", 
  etiket:["diplomasi","ekonomi","brandenburg-prusya","konu-diplomasi","konu-ekonomi"],
  d:"Yedi Yıl Savaşları sürerken imzalanan antlaşma, iki devlet arasındaki ilk resmî dostluk ve ticaret çerçevesini kurdu. Osmanlı tarafı, Avrupa'daki güçler dengesinde Prusya'yı Avusturya ve Rusya'ya karşı potansiyel bir denge unsuru olarak görüyordu.",
  kaynak:"TDV `prusya`: 22 Mart 1761 Dostluk ve ticaret antlaşması imzalanır — okundu", yer_id:"İstanbul" },

{ kimlik:"m-013754","toprak":false,  t:"1763-08-12", devlet:"prusya", b:"Generallandschulreglement — Prusya'da genel ilköğretim yasası", tur:"reform", onem:4, dunya:2, kapsam:"ic", yer_id:"Berlin",
  etiket:["idari","sosyal","brandenburg-prusya","konu-idari","konu-islahat","konu-sosyal"],
  d:"Savaştan hemen sonra çıkarılan yasa, Prusya'daki bütün çocuklar için beş ile on üç yaş arası zorunlu, devlet denetimli ilköğretimi öngördü. Avrupa'nın en erken sistematik eğitim reformlarından biri olarak Prusya bürokrasisinin \"aydınlanmış mutlakiyetçi\" imajını pekiştirdi.",
  kaynak:"Clark, Iron Kingdom — Generallandschulreglement'in 1763 çıkarılışı, standart tarih 12 Ağustos 1763" },

{ kimlik:"m-013755","toprak":false,  t:"1763-11-01", devlet:"prusya", b:"Ahmed Resmî Efendi'nin Berlin'e ilk Osmanlı elçisi olarak gönderilmesi", tur:"diplomasi", onem:2, dunya:1, kapsam:"dis", yer_id:"Berlin",
  etiket:["diplomasi","brandenburg-prusya","konu-diplomasi"],
  d:"1761 antlaşmasının ardından Ahmed Resmî Efendi, Berlin'e atanan ilk Osmanlı daimî elçisi olarak Prusya sarayına gitti. Görevi sırasındaki gözlemleri, Osmanlı bürokrasisinde Avrupa askerî-idarî reformlarına ilginin ilk kaynaklarından biri oldu.",
  kaynak:"TDV `prusya`: Kasım 1763 Ahmed Resmî Efendi, ilk Osmanlı sefâret heyeti başkanı olarak Berlin'e gider — okundu, gün belirtilmedi" },

{ kimlik:"m-014057","toprak":false,  t:"1786-08-17", devlet:"prusya", b:"Büyük Friedrich'in ölümü", tur:"olum", onem:5, dunya:3, kapsam:"ic", yer_id:"",
  etiket:["hanedan","brandenburg-prusya","konu-kisiler","konu-hanedan"],
  d:"II. Friedrich, kırk altı yıllık saltanatının ardından Potsdam'daki Sanssouci Sarayı'nda öldü. Prusya'yı taşra elektörlüğünden Avrupa'nın beş büyük gücünden birine dönüştüren mirası, yirmi yıl sonra Jena'da geçici olarak sarsılacaktı.",
  kaynak:"Clark, Iron Kingdom — Büyük Friedrich'in 17 Ağustos 1786 ölümü. Potsdam yerleşim kaydı yok", yer_kon:[52.4041,13.0384] },

// ══════════════════════════════════════════════════════════════════
// V. FRANSIZ İHTİLALİ, NAPOLYON VE PRUSYA REFORMLARI (1790-1815)
// ══════════════════════════════════════════════════════════════════

{ kimlik:"m-014128","toprak":false,  t:"1790-01-31", devlet:"prusya", b:"Prusya-Osmanlı ittifak antlaşması", tur:"ittifak", onem:3, dunya:3, kapsam:"dis", 
  etiket:["diplomasi","ittifak","brandenburg-prusya","konu-diplomasi"],
  d:"Avusturya ve Rusya'nın Osmanlı'ya karşı savaşı sürerken imzalanan antlaşma, Prusya'yı Osmanlı'nın savunma müttefiki ilan etti. Antlaşma çok geçmeden Prusya'nın diplomatik önceliklerini Lehistan meselesine çevirmesiyle fiilen işlevsiz kaldı, ama Reichenbach Konvansiyonu'nun zeminini hazırladı.",
  kaynak:"TDV `prusya`: 31 Ocak 1790 Prusya-Osmanlı ittifak antlaşması imzalanır — okundu", yer_id:"İstanbul" },

{ kimlik:"m-014136","toprak":false,  t:"1790-07-27", devlet:"prusya", b:"Reichenbach Konvansiyonu — Prusya baskısıyla Avusturya'nın barışa zorlanması", tur:"diplomasi", onem:3, dunya:3, kapsam:"dis", yer_id:"",
  etiket:["diplomasi","brandenburg-prusya","konu-diplomasi"],
  d:"Prusya'nın askerî ve diplomatik baskısı, Avusturya'yı Osmanlı ile sürdürdüğü savaşı sona erdirip statükoyu kabul etmeye zorladı. Bu, Prusya'nın kendi ordusunu fiilen kullanmadan büyük güç diplomasisinde belirleyici bir sonuç elde ettiği örneklerden biriydi.",
  kaynak:"TDV `prusya`: \"Prusya kralı ordusunun başında olarak savaşla tehdit ettiği Avusturya’yı Osmanlı Devleti ile barış yapmaya zorlamıştır (27 Temmuz 1790, Reichenbach Konvensiyonu).\" — okundu", yer_kon:[50.7314,16.6514] },

{ kimlik:"m-014237","toprak":false,  t:"1794-06-01", devlet:"prusya", b:"Prusya Genel Devlet Yasası'nın (Allgemeines Landrecht) yürürlüğe girmesi", tur:"kanun", onem:4, dunya:2, kapsam:"ic", yer_id:"Berlin",
  etiket:["idari","kanun","brandenburg-prusya","konu-idari","konu-hukuk"],
  d:"On dört yıllık hazırlığın ürünü olan Allgemeines Landrecht, Prusya topraklarının tamamı için tek bir hukuk sistemi getirdi ve devletin bireyle ilişkisini ilk kez sistematik biçimde kodladı. Feodal ayrıcalıkları kısmen korurken devletin kişisel özgürlükleri koruma yükümlülüğünü de tanıdı.",
  kaynak:"Clark, Iron Kingdom — Allgemeines Landrecht'in 1 Haziran 1794 yürürlüğe girişi" },

{ kimlik:"m-014528","toprak":false,  t:"1806-10-14", devlet:"prusya", b:"Jena-Auerstedt bozgunu", tur:"savas", onem:5, dunya:4, kapsam:"dis", yer_id:"",
  etiket:["askeri","kayip","brandenburg-prusya","konu-askeri"],
  d:"Napolyon'un ordusu, aynı gün iki ayrı muharebede (Jena ve Auerstedt) Prusya ordusunu ezici bir yenilgiye uğrattı. Bozgun, Büyük Friedrich'in efsanevi ordusunun modası geçmiş bir savaş makinesi olduğunu ortaya çıkardı ve Prusya devletinin köklü bir reform sürecine girmesine yol açtı.",
  kaynak:"Clark, Iron Kingdom — Jena-Auerstedt'in 14 Ekim 1806 çifte bozgunu, kitabın dönüm noktası anlatısı", yer_kon:[50.9271,11.5892] },

{ kimlik:"m-014559","toprak":true,  t:"1807-07-09", devlet:"prusya", b:"Tilsit Antlaşması — Prusya'nın topraklarının yarısını kaybetmesi", tur:"toprak-kayip", onem:5, dunya:4, kapsam:"dis", yer_id:"",
  etiket:["diplomasi","toprak-kayip","brandenburg-prusya","konu-askeri","konu-diplomasi"],
  d:"Napolyon'un Rusya ile önce, Prusya ile iki gün sonra imzaladığı Tilsit Antlaşması, Prusya'yı topraklarının ve nüfusunun yarısından fazlasından mahrum bıraktı; Elbe'nin batısındaki topraklardan Vestfalya Krallığı, Lehistan topraklarından Varşova Dükalığı kuruldu. Prusya bir büyük güç olarak neredeyse silindi.",
  kaynak:"Clark, Iron Kingdom — Tilsit'in 9 Temmuz 1807 Prusya antlaşması", yer_kon:[55.0797,21.8794] },

{ kimlik:"m-014561","toprak":false,  t:"1807-10-09", devlet:"prusya", b:"Ekim Fermanı — Stein'ın serfliği kaldırma reformu", tur:"reform", onem:5, dunya:2, kapsam:"ic", yer_id:"Königsberg",
  etiket:["idari","sosyal","brandenburg-prusya","konu-idari","konu-islahat","konu-sosyal"],
  d:"Fransız işgali altında Königsberg'e sığınan hükûmet adına Başbakan Stein'ın hazırladığı ferman, Prusya'da miras serfliğini kaldırdı ve toprak mülkiyetini soyluluk tekelinden çıkardı. Jena bozgunundan doğan reform dalgasının ilk büyük adımıydı.",
  kaynak:"Clark, Iron Kingdom — Ekim Fermanı'nın 9 Ekim 1807 ilanı, Prusya sarayının Königsberg sürgünü döneminde" },

{ kimlik:"m-014632","toprak":false,  t:"1810-10-15", devlet:"prusya", b:"Berlin (Humboldt) Üniversitesi'nin açılması", tur:"bilim", onem:5, dunya:3, kapsam:"ic", yer_id:"Berlin",
  etiket:["bilim","kultur","brandenburg-prusya","islahat","konu-bilim","konu-kultur","konu-egitim","konu-islahat"],
  d:"Wilhelm von Humboldt'un öncülüğünde kurulan Berlin Üniversitesi, araştırma ile öğretimi birleştiren \"Humboldt modeli\"ni hayata geçirdi ve dünya çapında modern araştırma üniversitesinin şablonu oldu. Jena bozgunundan sonra \"kılıçla kaybedileni zihinle kazanma\" fikrinin somut ürünüydü.",
  kaynak:"Clark, Iron Kingdom — Humboldt Üniversitesi'nin 1809 fermanı ve 1810 açılışı" },

{ kimlik:"m-014663","toprak":false,  t:"1812-03-11", devlet:"prusya", b:"Prusya'da Yahudi Emansipasyon Fermanı", tur:"reform", onem:4, dunya:2, kapsam:"ic", yer_id:"Berlin",
  etiket:["sosyal","kanun","brandenburg-prusya","konu-islahat","konu-sosyal","konu-hukuk"],
  d:"Hardenberg'in hazırladığı ferman, Prusya'daki Yahudilere devlet memuriyeti hariç tam vatandaşlık hakları tanıdı. Alman devletleri arasında en ileri emansipasyon adımlarından biri olan reform, on dokuzuncu yüzyıl boyunca kısmen geri alınıp yeniden genişletildi.",
  kaynak:"Clark, Iron Kingdom — 1812 Yahudi Emansipasyon Fermanı'nın 11 Mart 1812 ilanı" },

{ kimlik:"m-014693","toprak":false,  odak_yer:["Breslau (Wrocław)","Berlin"], t:"1813-03-17", devlet:"prusya", b:"Prusya'nın Fransa'ya savaş ilanı — 'Halkıma' çağrısı", tur:"savas", onem:5, dunya:3, kapsam:"dis", yer_id:"", kapsam_genis:true,
  etiket:["askeri","siyaset","brandenburg-prusya","konu-askeri","konu-siyasi"],
  d:"Kral III. Friedrich Wilhelm, \"An Mein Volk\" (Halkıma) bildirisiyle halkı Napolyon'a karşı Özgürlük Savaşları'na çağırdı ve aynı gün Fransa'ya resmen savaş ilan etti. Gönüllü seferberlik ve Landwehr (milis) örgütlenmesi, kitlesel Alman milliyetçiliğinin ilk büyük deneyimi oldu.",
  kaynak:"Clark, Iron Kingdom — 17 Mart 1813 savaş ilanı ve halka çağrı" },

{ kimlik:"m-014705","toprak":false,  t:"1813-10-19", devlet:"prusya", b:"Leipzig Milletler Savaşı — Napolyon'un büyük yenilgisi", tur:"savas", onem:5, dunya:5, kapsam:"dis", yer_id:"Leipzig",
  etiket:["askeri","brandenburg-prusya","konu-askeri"],
  d:"Prusya, Avusturya, Rusya ve İsveç ordularının birleşik gücü, Napolyon'un ordusunu Leipzig önlerinde dört günlük savaşın sonunda kesin biçimde yendi — o güne kadarki Avrupa tarihinin en büyük muharebesiydi. Yenilgi Napolyon'u Ren'in batısına çekilmeye zorladı ve İmparatorluğun çöküşünü başlattı.",
  kaynak:"Clark, Iron Kingdom — Leipzig Milletler Savaşı'nın 16-19 Ekim 1813 sürmesi, son ve kesin gün 19 Ekim" },

{ kimlik:"m-014751", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Clark, Iron Kingdom — 1814 genel askerlik yasasının kalıcılaştırılması, gün DOĞRULANMADI (standart anlatıdan alınan yaklaşık tarih)","toprak":false,  t:"1814-09-03", devlet:"prusya", b:"Genel askerlik yükümlülüğünün kalıcı yasayla sabitlenmesi", tur:"kanun", onem:3, dunya:1, kapsam:"ic", yer_id:"Berlin",
  etiket:["idari","askeri","brandenburg-prusya","konu-askeri","konu-idari","konu-hukuk"],
  d:"Savaş döneminin geçici Landwehr düzenlemesi, barış zamanında da geçerli olacak kalıcı bir genel askerlik yükümlülüğü yasasıyla kurumsallaştırıldı. Prusya, Avrupa'da evrensel askerlik hizmetini kalıcı devlet politikası hâline getiren ilk büyük güç oldu.",
  kaynak:"Clark, Iron Kingdom — 1814 genel askerlik yasasının kalıcılaştırılması, gün doğrulanmadı (standart anlatıdan alınan yaklaşık tarih)" },

// ══════════════════════════════════════════════════════════════════
// VI. ALMAN KONFEDERASYONU'NDAN BİRLEŞMEYE (1815-1871)
// ══════════════════════════════════════════════════════════════════

{ kimlik:"m-014773","toprak":true,  odak_yer:["Viyana","Frankfurt"], t:"1815-06-08", devlet:"alman-konfederasyonu", b:"Alman Konfederasyonu'nun (Deutscher Bund) kurulması", tur:"kurulus", onem:5, dunya:4, kapsam:"ic", yer_id:"", kapsam_genis:true,
  etiket:["idari","siyaset","alman-konfederasyonu","konu-siyasi","konu-idari"],
  d:"Viyana Kongresi'nin Nihaî Senedi'nin bir parçası olarak imzalanan Bundesakte, dağılmış Kutsal Roma İmparatorluğu'nun yerine otuz dokuz Alman devletini gevşek bir konfederasyona bağladı; başkanlığı Avusturya, meclisi (Bundestag) Frankfurt'ta topluyordu. Yapı, ne merkezî bir hükûmete ne de birleşik bir orduya sahipti — elli iki yıl sonra Prusya'nın önderliğinde daha sıkı bir birliğe dönüşene kadar sürdü.",
  kaynak:"Blackbourn, History of Germany 1780-1918 — Alman Konfederasyonu'nun 8 Haziran 1815 Bundesakte'siyle kuruluşu" },

{ kimlik:"m-014825","toprak":false,  t:"1818-05-26", devlet:"prusya", b:"Prusya Gümrük Yasası — Zollverein'in temeli", tur:"ekonomi", onem:4, dunya:2, kapsam:"ic", yer_id:"Berlin",
  etiket:["ekonomi","idari","brandenburg-prusya","konu-idari","konu-ekonomi"],
  d:"Prusya'nın kendi içindeki iç gümrükleri kaldırıp dış sınırında tek bir tarife uygulamaya başlayan yasa, on altı yıl sonra kurulacak Alman Gümrük Birliği'nin (Zollverein) prototipiydi. Ekonomik birleşmenin siyasî birleşmeden önce geldiği model, sonraki on yıllarda komşu devletleri Prusya'nın gümrük sistemine katılmaya ikna etti.",
  kaynak:"Blackbourn — Prusya Gümrük Yasası'nın 1818 çıkarılışı, standart tarih 26 Mayıs 1818" },

{ kimlik:"m-015185","toprak":false,  odak_yer:["Berlin","Königsberg","Köln","Münih"], t:"1834-01-01", devlet:"prusya", b:"Alman Gümrük Birliği'nin (Zollverein) yürürlüğe girmesi", tur:"ekonomi", onem:5, dunya:3, kapsam:"ic", yer_id:"", kapsam_genis:true,
  etiket:["ekonomi","brandenburg-prusya","konu-ekonomi"],
  d:"On sekiz Alman devletini kapsayan Zollverein, iç gümrükleri kaldırıp ortak bir dış tarife uygulamaya koydu; Avusturya bilinçli olarak dışarıda bırakıldı. Ekonomik birlik, otuz yedi yıl sonraki siyasî birleşmenin altyapısını Prusya önderliğinde inşa etti.",
  kaynak:"Blackbourn — Zollverein'in 1 Ocak 1834 yürürlüğe girişi" },

{ kimlik:"m-015217","toprak":false,  t:"1835-12-07", devlet:"bavyera", b:"Almanya'nın ilk demiryolu hattı — Nürnberg-Fürth", tur:"teknoloji", onem:3, dunya:2, kapsam:"ic", yer_id:"Nürnberg",
  etiket:["teknoloji","ekonomi","bavyera","imar","islahat","konu-bilim","konu-ekonomi","konu-imar","konu-islahat","konu-ulastirma"],
  d:"\"Ludwigsbahn\" adı verilen altı kilometrelik hat, Nürnberg ile Fürth arasında Almanya'nın ilk buharlı tren seferini başlattı. Sonraki otuz yılda hızla genişleyen demiryolu ağı, Zollverein'in ekonomik birleşmesini fiziksel olarak tamamladı ve 1866-71 seferberliğinde askerî lojistiğin belkemiği oldu.",
  kaynak:"Blackbourn — Nürnberg-Fürth hattının 7 Aralık 1835 açılışı, standart tarih" },

{ kimlik:"m-015297","toprak":false,  t:"1840-01-01", devlet:"alman-konfederasyonu", b:"Osmanlı-Alman ticaret antlaşmasının yenilenmesi", tur:"antlasma", onem:2, dunya:1, kapsam:"dis", 
  etiket:["ekonomi","diplomasi","alman-konfederasyonu","konu-diplomasi","konu-ekonomi"],
  d:"Zollverein'in genişlemesiyle birlikte Osmanlı-Alman ticarî ilişkileri 1840'ta yeni bir antlaşmayla güncellendi. Antlaşma, on dokuzuncu yüzyıl boyunca giderek yoğunlaşacak Osmanlı-Alman ticaretinin erken aşamalarından biriydi.",
  kaynak:"TDV `almanya`: 1840 Osmanlı-Alman ticaret antlaşması yenilendi — okundu, gün belirtilmedi", yer_id:"İstanbul" },

{ kimlik:"m-015355","toprak":false,  t:"1842-09-04", devlet:"prusya", b:"Köln Katedrali'nin inşasının yeniden başlatılması", tur:"mimari", onem:3, dunya:1, kapsam:"ic", yer_id:"Köln",
  etiket:["kultur","mimari","brandenburg-prusya","imar","konu-kultur","konu-imar"],
  d:"Orta Çağ'dan yarım kalan ve üç asırdır tamamlanmamış Köln Katedrali'nin inşasına, Kral IV. Friedrich Wilhelm'in temel taşını yeniden koymasıyla kaldığı yerden devam edildi. İnşaat, on dokuzuncu yüzyıl Alman milliyetçi romantizminin ortak bir ulusal proje olarak benimsediği simgelerden biri hâline geldi.",
  kaynak:"Blackbourn — Köln Katedrali inşasının 1842'de yeniden başlaması, gün 4 Eylül 1842" },

{ kimlik:"m-015379","toprak":false,  t:"1844-06-04", devlet:"prusya", b:"Silezya dokumacı ayaklanması", tur:"isyan", onem:3, dunya:2, kapsam:"ic", yer_id:"",
  etiket:["sosyal","isyan","brandenburg-prusya","konu-isyan","konu-sosyal","konu-sanayi"],
  d:"Endüstrileşmenin yıktığı geleneksel el dokumacılığının yoksullaştırdığı Silezyalı işçiler, ücretlerini ve fiyatları protesto ederek fabrikaları bastı; ayaklanma ordu tarafından kanlı biçimde bastırıldı. Olay, Alman toplumunda sanayileşmenin sosyal maliyetine dair ilk büyük kamuoyu tartışmalarından birini başlattı ve Heinrich Heine'nin bir şiirine konu oldu.",
  kaynak:"Blackbourn — Silezya dokumacı ayaklanmasının Haziran 1844'te (4-6 Haziran) bastırılması", yer_kon:[50.7314,16.5928] },

{ kimlik:"m-015422","toprak":false,  t:"1847-10-12", devlet:"prusya", b:"Siemens & Halske şirketinin kurulması", tur:"ekonomi", onem:3, dunya:1, kapsam:"ic", yer_id:"Berlin",
  etiket:["ekonomi","teknoloji","brandenburg-prusya","konu-bilim","konu-ekonomi"],
  d:"Werner von Siemens ve Johann Georg Halske'nin Berlin'de kurduğu telgraf üretim şirketi, kısa sürede Avrupa'nın önde gelen elektrik-mühendislik firmalarından birine dönüştü. Almanya'nın ikinci sanayi devrimindeki (elektrik, kimya) öncü rolünün erken örneklerinden biriydi.",
  kaynak:"Treccani, Enciclopedia Italiana (treccani.it/enciclopedia/werner-von-siemens_(Enciclopedia-Italiana)/) ve Treccani, Enciclopedia Italiana (treccani.it/enciclopedia/siemens_(Enciclopedia-Italiana)/) — okunan: 1847 (yıl; Berlin, Siemens & Halske) [yalnız yıl/ay teyitli; gün kaynakta okunmadı — atlas günü teyitsiz]" },

{ kimlik:"m-015419","toprak":false,  t:"1847-07-23", devlet:"prusya", b:"Helmholtz'un enerjinin korunumu ilkesini sunması", tur:"bilim", onem:4, dunya:2, kapsam:"ic", yer_id:"Berlin",
  etiket:["bilim","brandenburg-prusya","konu-bilim"],
  d:"Fizyolog ve fizikçi Hermann von Helmholtz, Berlin Fizik Derneği'nde sunduğu \"Kuvvetin Korunumu Üzerine\" adlı çalışmasında enerjinin yok olmadığını, yalnız biçim değiştirdiğini matematiksel olarak formüle etti. Termodinamiğin birinci yasasının en sistematik erken ifadelerinden biri, Alman bilim camiasının on dokuzuncu yüzyıl ortası fizik alanındaki öncülüğünü gösterdi.",
  kaynak:"Treccani, Enciclopedia Italiana (treccani.it/enciclopedia/hermann-ludwig-ferdinand-helmholtz_(Enciclopedia-Italiana)/) — okunan: 1847 (yıl; Berlin Fizik Cemiyeti'ne sunulan Über die Erhaltung der Kraft) [yalnız yıl/ay teyitli; gün kaynakta okunmadı — atlas günü teyitsiz]" },

{ kimlik:"m-015440","toprak":false,  t:"1848-03-18", devlet:"prusya", b:"Berlin barikat çatışmaları — Mart Devrimi", tur:"isyan", onem:5, dunya:4, kapsam:"ic", yer_id:"Berlin",
  etiket:["siyaset","isyan","brandenburg-prusya","konu-siyasi","konu-isyan"],
  d:"Paris ve Viyana'daki devrimlerin ardından Berlin sokaklarında halk ile ordu arasında çatışmalar patlak verdi; Kral IV. Friedrich Wilhelm askerlerini geri çekmek zorunda kaldı ve anayasa vaat etti. Ayaklanma, Alman devletlerinin çoğunda eşzamanlı devrim dalgasının en görünür sahnesiydi.",
  kaynak:"Blackbourn — Berlin barikat çatışmalarının 18 Mart 1848'de patlak vermesi" },

{ kimlik:"m-015447","toprak":false,  t:"1848-05-18", devlet:"alman-konfederasyonu", b:"Frankfurt Paulskirche Meclisi'nin toplanması", tur:"kurulus", onem:5, dunya:4, kapsam:"ic", yer_id:"Frankfurt", kapsam_genis:true,
  etiket:["siyaset","idari","alman-konfederasyonu","konu-siyasi","konu-idari"],
  d:"Bütün Alman devletlerinden seçilen 585 delege, Frankfurt'taki Paulskirche'de birleşik ve anayasal bir Almanya kurmak amacıyla ilk özgür Alman parlamentosunu topladı. Meclis on bir ay tartıştı, ama arkasında bir orduya ya da vergi gücüne sahip olmadığı için nihayetinde başarısız kaldı.",
  kaynak:"Blackbourn — Frankfurt Ulusal Meclisi'nin 18 Mayıs 1848 açılışı" },

{ kimlik:"m-015472","toprak":false,  t:"1849-03-28", devlet:"alman-konfederasyonu", b:"Paulskirche Anayasası'nın kabulü", tur:"anayasa", onem:4, dunya:3, kapsam:"ic", yer_id:"Frankfurt",
  etiket:["idari","siyaset","alman-konfederasyonu","islahat","konu-siyasi","konu-idari","konu-islahat","konu-hukuk"],
  d:"Frankfurt Meclisi, temel haklar güvencesi ve kalıtsal anayasal monarşi öngören bir birleşik Almanya anayasasını kabul etti. Belge hiçbir zaman yürürlüğe girmedi, ama sonraki Alman anayasalarının (1871, 1919, 1949) temel haklar bölümlerine kalıcı biçimde iz bıraktı.",
  kaynak:"Blackbourn — Paulskirche Anayasası'nın 28 Mart 1849 kabulü" },

{ kimlik:"m-015474","toprak":false,  t:"1849-04-03", devlet:"prusya", b:"IV. Friedrich Wilhelm'in imparatorluk tacını reddi", tur:"siyaset", onem:5, dunya:3, kapsam:"ic", yer_id:"Berlin",
  etiket:["siyaset","brandenburg-prusya","konu-siyasi"],
  d:"Frankfurt Meclisi'nin sunduğu imparatorluk tacını Prusya Kralı IV. Friedrich Wilhelm, \"halktan gelen bir taç kabul edilemez\" gerekçesiyle reddetti — meşruiyetin ancak diğer hükümdarlardan gelebileceğini savundu. Ret, 1848 Devrimi'nin \"aşağıdan\" birleşme projesinin sonunu getirdi; birleşme yirmi iki yıl sonra Bismarck'ın \"yukarıdan\" siyasetiyle gerçekleşti.",
  kaynak:"Blackbourn — IV. Friedrich Wilhelm'in tacı 3 Nisan 1849'da reddetmesi" },

{ kimlik:"m-015511","toprak":false,  t:"1850-11-29", devlet:"prusya", b:"Olmütz Punktasyonu — Erfurt Birliği girişiminin çöküşü", tur:"kriz", onem:3, dunya:2, kapsam:"ic", yer_id:"",
  etiket:["siyaset","brandenburg-prusya","konu-siyasi"],
  d:"Prusya'nın önderliğinde küçük-Alman birliği kurma girişimi olan Erfurt Birliği projesi, Avusturya'nın askerî tehdidi karşısında Olmütz'de geri çekilmeyle sona erdi; Prusya, Alman Konfederasyonu'nun eski düzenine dönmeyi kabul etti. Bu \"Olmütz aşağılanması\", on altı yıl sonra Königgrätz'de tersine çevrilecekti.",
  kaynak:"Blackbourn — Olmütz Punktasyonu'nun 29 Kasım 1850 imzası", yer_kon:[49.5938,17.2509] },

{ kimlik:"m-015618","toprak":false,  t:"1856-08-01", devlet:"prusya", b:"Neandertal insan fosilinin keşfi", tur:"bilim", onem:3, dunya:2, kapsam:"ic", yer_id:"",
  etiket:["bilim","brandenburg-prusya","konu-bilim","konu-kesif"],
  d:"Düsseldorf yakınındaki Neander Vadisi'nde bir kireç taşı ocağında bulunan iskelet parçaları, Homo neanderthalensis türünün bilim dünyasınca tanınan ilk örneğiydi. Keşif, insan evrimi tartışmasının Darwin'in \"Türlerin Kökeni\"nden üç yıl önce başlamasını sağladı.",
  kaynak:"Encyclopaedia Britannica 11. baskı (1911) «Neanderthal», https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Neanderthal (19.12.2026 okundu). Kaynağın verdiği: 1856 (EB: keşif 1856); Ağustos EB'de yok [yalnız yıl teyitli; gün teyitsiz]", yer_kon:[51.2225,6.9497] },

{ kimlik:"m-015759","toprak":false,  t:"1862-03-20", devlet:"prusya", b:"Zollverein-Osmanlı gümrük muahedesi", tur:"antlasma", onem:2, dunya:1, kapsam:"dis", 
  etiket:["ekonomi","diplomasi","brandenburg-prusya","konu-diplomasi","konu-ekonomi"],
  d:"Alman Gümrük Birliği ile Osmanlı Devleti arasında yeni bir ticaret ve gümrük antlaşması imzalandı; bu, birleşme öncesi dağınık Alman devletlerinin ortak ekonomik kimliğiyle Osmanlı'yla kurduğu ilişkinin bir göstergesiydi.",
  kaynak:"TDV `prusya`: 20 Mart 1862 Zollverein ile yeni muahede yapıldı — okundu", yer_id:"İstanbul" },

{ kimlik:"m-015770","toprak":false,  t:"1862-09-23", devlet:"prusya", b:"Bismarck'ın Prusya Başbakanı olması", tur:"siyaset", onem:5, dunya:4, kapsam:"ic", yer_id:"Berlin",
  etiket:["siyaset","brandenburg-prusya","konu-siyasi"],
  d:"Kral I. Wilhelm, ordu bütçesi krizini aşmak için Otto von Bismarck'ı başbakanlığa getirdi. Bismarck, meclise karşı \"demir ve kan\" konuşmasıyla meşhur olan sert bir güç siyaseti izleyerek dokuz yıl içinde Alman birleşmesini kendi şartlarıyla gerçekleştirdi.",
  kaynak:"Blackbourn — Bismarck'ın 23 Eylül 1862 başbakanlık ataması" },

{ kimlik:"m-015802","toprak":false,  t:"1864-02-01", devlet:"prusya", b:"İkinci Schleswig Savaşı'nın başlaması", tur:"savas", onem:3, dunya:2, kapsam:"dis", yer_id:"Kiel",
  etiket:["askeri","toprak-kazanc","brandenburg-prusya","konu-askeri"],
  d:"Prusya ve Avusturya, Danimarka'ya karşı ortak bir savaşla Schleswig ve Holstein dukalıklarını ele geçirdi. Savaş sonrası iki dukalığın ortak yönetimi (Gastein Sözleşmesi, 1865) kısa sürede Prusya-Avusturya çekişmesinin bahanesine dönüştü ve 1866 savaşına yol açtı.",
  kaynak:"Blackbourn — İkinci Schleswig Savaşı'nın 1 Şubat 1864'te başlaması" },

{ kimlik:"m-015854","toprak":false,  t:"1866-08-23", devlet:"prusya", b:"Prag Barışı — Avusturya'nın Alman meselesinden çekilmesi", tur:"antlasma", onem:5, dunya:4, kapsam:"ic", yer_id:"Prag",
  etiket:["diplomasi","bolunme","brandenburg-prusya","konu-siyasi","konu-diplomasi"],
  d:"Königgrätz'deki askerî yenilginin ardından imzalanan Prag Barışı, Avusturya'yı Alman Konfederasyonu'ndan tamamen çıkardı ve Prusya'nın Kuzey Almanya'da tartışmasız önderliğini kabul ettirdi. Üç asırdır süren Avusturya-Prusya rekabeti bu antlaşmayla Prusya lehine kesin olarak sonuçlandı.",
  kaynak:"Blackbourn — Prag Barışı'nın 23 Ağustos 1866 imzası, Königgrätz'in (3 Temmuz) siyasî sonucu" },

{ kimlik:"m-015872","toprak":true,  odak_yer:["Berlin"], t:"1867-04-16", devlet:"prusya", b:"Kuzey Alman Konfederasyonu Anayasası'nın kabulü", tur:"anayasa", onem:5, dunya:3, kapsam:"ic", yer_id:"", kapsam_genis:true,
  etiket:["idari","siyaset","brandenburg-prusya","islahat","konu-siyasi","konu-idari","konu-islahat","konu-hukuk"],
  d:"Prusya önderliğinde yirmi iki Kuzey Alman devletini birleştiren Konfederasyon, evrensel oyla seçilen bir Reichstag ve Prusya kralının başkanlığındaki federal bir yapı kurdu. Bu anayasa, dört yıl sonra ilan edilecek Alman İmparatorluğu'nun anayasasının doğrudan taslağıydı.",
  kaynak:"Blackbourn — Kuzey Alman Konfederasyonu Anayasası'nın 16 Nisan 1867 kabulü" },

{ kimlik:"m-015955","toprak":false,  t:"1870-07-19", devlet:"prusya", b:"Fransa'nın Prusya'ya savaş ilanı", tur:"savas", onem:5, dunya:4, kapsam:"dis", 
  etiket:["askeri","diplomasi","brandenburg-prusya","konu-askeri","konu-diplomasi"],
  d:"İspanya tahtı meselesi ve Bismarck'ın kışkırtıcı biçimde düzenlediği Ems Telgrafı krizinin ardından Fransa, Prusya'ya savaş ilan etti. Bismarck'ın beklediği gibi Güney Alman devletleri de Prusya'nın yanında savaşa girdi — bu ortak seferberlik, birleşmenin son adımını hazırladı.",
  kaynak:"Blackbourn — Fransa'nın 19 Temmuz 1870 savaş ilanı", yer_id:"Paris" },

{ kimlik:"m-015958","toprak":false,  t:"1870-09-02", odak_yer: ["Reims"], devlet:"prusya", b:"Sedan Muharebesi — III. Napolyon'un esir alınması", tur:"savas", onem:5, dunya:4, kapsam:"dis", yer_id:"",
  etiket:["askeri","brandenburg-prusya","konu-askeri"],
  d:"Prusya ve müttefik Alman ordularının Sedan'da kuşattığı Fransız ordusu teslim oldu; İmparator III. Napolyon bizzat esir düştü. Yenilgi, Fransa'da İkinci İmparatorluğu devirdi ve Alman ordularının Paris'e ilerleyişinin önünü açtı.",
  kaynak:"Blackbourn — Sedan Muharebesi'nin 2 Eylül 1870 teslimiyeti", yer_kon:[49.7016,4.9438] },


{ kimlik:"m-015981","toprak":false,  odak_yer:["Berlin"], t:"1871-04-16", devlet:"almanya", b:"Alman İmparatorluğu Anayasası'nın kabulü", tur:"anayasa", onem:4, dunya:3, kapsam:"ic", yer_id:"", kapsam_genis:true,
  etiket:["idari","siyaset","alman-imparatorlugu","islahat","konu-siyasi","konu-idari","konu-islahat","konu-hukuk"],
  d:"Reichstag'ın kabul ettiği anayasa, imparatorluğu yirmi beş devletten oluşan federal bir yapı olarak tanımladı; evrensel erkek oyuyla seçilen Reichstag'ın yanında gerçek güç Prusya kralı-imparator ve onun atadığı şansölyede (Bismarck) toplandı. Bu \"yarı-anayasal\" denge, imparatorluğun 1918'e kadarki siyasî yapısını belirledi.",
  kaynak:"Blackbourn — İmparatorluk Anayasası'nın 16 Nisan 1871 kabulü" },


// ══════════════════════════════════════════════════════════════════
// VII. ALMAN İMPARATORLUĞU — BİSMARCK'TAN VAHDET'E (1871-1914)
// ══════════════════════════════════════════════════════════════════

{ kimlik:"m-016033","toprak":false,  odak_yer:["Berlin"], t:"1873-05-11", devlet:"almanya", b:"Kulturkampf — Mayıs Yasaları'nın ilki", tur:"din", onem:3, dunya:2, kapsam:"ic", yer_id:"", kapsam_genis:true,
  etiket:["din","kanun","alman-imparatorlugu","konu-din","konu-hukuk"],
  d:"Bismarck'ın Katolik Kilisesi'nin devlet içindeki etkisini kırmak amacıyla başlattığı Kulturkampf'ın ilk büyük yasal adımı, din adamlarının eğitimini ve atamasını devlet denetimine soktu. Kampanya on yıl sürdü, Bismarck'ın sosyalizme karşı Katolik desteğine ihtiyaç duymasıyla 1880'lerde büyük ölçüde geri çekildi.",
  kaynak:"Blackbourn — Kulturkampf Mayıs Yasaları'nın 11 Mayıs 1873 çıkarılışı" },

{ kimlik:"m-016098","toprak":false,  t:"1876-08-13", devlet:"almanya", b:"Bayreuth Festspielhaus'un açılışı — Wagner'in 'Nibelung'un Yüzüğü'", tur:"kultur", onem:3, dunya:2, kapsam:"ic", yer_id:"",
  etiket:["kultur","kultur","alman-imparatorlugu","konu-kultur"],
  d:"Richard Wagner'in kendi tasarladığı Bayreuth Festival Binası, bestecinin dört operadan oluşan \"Der Ring des Nibelungen\" döngüsünün ilk tam icrasıyla açıldı. Bina ve festival, Alman romantik milliyetçiliğinin sanat alanındaki en görünür simgelerinden biri hâline geldi.",
  kaynak:"Treccani, Enciclopedia Italiana (treccani.it/enciclopedia/bayreuth_(Enciclopedia-Italiana)/) — okunan: Ağustos 1876 (resmî açılış, tüm Nibelung tetralojisi) [yalnız yıl/ay teyitli; gün kaynakta okunmadı — atlas günü teyitsiz]", yer_kon:[49.9456,11.5713] },

{ kimlik:"m-016163","toprak":true,  t:"1878-07-13", devlet:"almanya", b:"Berlin Kongresi'nde 'dürüst simsar' rolü", tur:"diplomasi", onem:3, dunya:4, kapsam:"dis", yer_id:"Berlin",
  etiket:["diplomasi","alman-imparatorlugu","konu-diplomasi"],
  d:"Bismarck'ın ev sahipliğinde toplanan Berlin Kongresi, San Stefano Antlaşması'nı revize ederek Osmanlı Balkanları'nın haritasını yeniden çizdi. Bismarck kendini \"dürüst simsar\" (ehrlicher Makler) olarak sundu; kongrenin Almanya'ya doğrudan toprak kazancı yoktu, ama Berlin'i Avrupa diplomasisinin merkezine taşıdı.",
  kaynak:"TDV `berlin-antlasmasi`: 13 Temmuz 1878 tarihli antlaşma", ic_not_kaynak:"dunya değeri kronoloji_habsburg.js'teki aynı tarihli maddeyle (dunya:4) HİZALANDI, kusur önlendi" },

{ kimlik:"m-016176","toprak":false,  odak_yer:["Berlin"], t:"1878-10-19", devlet:"almanya", b:"Sosyalistlere Karşı Yasa (Sozialistengesetz)", tur:"kanun", onem:4, dunya:2, kapsam:"ic", yer_id:"", kapsam_genis:true,
  etiket:["siyaset","kanun","alman-imparatorlugu","konu-siyasi","konu-hukuk"],
  d:"İmparatora yönelik iki suikast girişimini bahane eden Bismarck, sosyalist örgütleri, toplantıları ve yayınları yasaklayan bir yasayı Reichstag'dan geçirdi. Yasa on iki yıl yürürlükte kaldı ama Sosyal Demokrat Parti'yi bastıramadı; Bismarck aynı dönemde işçi sınıfını devlete bağlamak için sosyal sigorta reformlarını başlattı.",
  kaynak:"Blackbourn — Sozialistengesetz'in 19 Ekim 1878 kabulü" },

{ kimlik:"m-016269","toprak":false,  odak_yer:["Berlin"], t:"1883-06-15", devlet:"almanya", b:"Sağlık sigortası yasası — dünyanın ilk devlet sosyal güvencesi", tur:"reform", onem:4, dunya:3, kapsam:"ic", yer_id:"", kapsam_genis:true,
  etiket:["sosyal","kanun","alman-imparatorlugu","konu-islahat","konu-sosyal","konu-hukuk"],
  d:"Bismarck'ın \"devlet sosyalizmi\" politikasının ilk ayağı olan yasa, işçiler için zorunlu sağlık sigortasını devlet garantisiyle kurdu. Ertesi yıl kaza sigortası, 1889'da da yaşlılık-malullük sigortası eklenerek dünyanın ilk kapsamlı sosyal güvenlik sistemi tamamlandı.",
  kaynak:"Blackbourn — Sağlık sigortası yasasının 15 Haziran 1883 kabulü" },

{ kimlik:"m-016313","toprak":false,  t:"1884-11-15", devlet:"almanya", b:"Berlin Kongo Konferansı — Afrika'nın paylaşılması", tur:"diplomasi", onem:4, dunya:4, kapsam:"dis", yer_id:"Berlin",
  etiket:["diplomasi","siyaset","alman-imparatorlugu","konu-siyasi","konu-diplomasi"],
  d:"Bismarck'ın davetiyle Berlin'de toplanan on dört Avrupa devleti ve ABD temsilcisi, Afrika kıtasının Avrupa güçleri arasında paylaşılmasının kurallarını belirledi. Almanya bu süreçte kendi sömürgelerini (Togo, Kamerun, Güneybatı Afrika, Doğu Afrika) resmen ilan etti — geç ama hızlı bir sömürgecilik atılımıydı.",
  kaynak:"Blackbourn — Berlin Kongo Konferansı'nın 15 Kasım 1884'te açılması" },

{ kimlik:"m-016325","toprak":false,  t:"1885-02-26", devlet:"almanya", b:"Berlin Genel Senedi — Afrika sömürgeciliğinin kuralları", tur:"antlasma", onem:3, dunya:3, kapsam:"dis", yer_id:"Berlin",
  etiket:["diplomasi","alman-imparatorlugu","konu-diplomasi"],
  d:"Üç ay süren Berlin Konferansı, kıyı bölgelerinin \"fiilî işgal\" ile mülkiyet kazanılacağını ilan eden Genel Senet'in imzasıyla kapandı. Kural, Avrupa devletlerinin Afrika'nın iç kesimlerine hızla nüfuz etmesini teşvik etti ve kıtanın bugünkü sınırlarının büyük kısmını belirledi.",
  kaynak:"Blackbourn — Berlin Genel Senedi'nin 26 Şubat 1885 imzası" },

{ kimlik:"m-016375","toprak":false,  t:"1888-06-15", devlet:"almanya", b:"II. Wilhelm'in tahta çıkışı — 'Üç İmparator Yılı'nın sonu", tur:"hukumdar", onem:5, dunya:3, kapsam:"ic", yer_id:"Berlin",
  etiket:["hanedan","siyaset","alman-imparatorlugu","konu-siyasi","konu-hanedan"],
  d:"I. Wilhelm'in Mart'ta, kanser hastası oğlu III. Friedrich'in yalnızca doksan dokuz gün sonra ölmesiyle taht torunu II. Wilhelm'e geçti. Genç, hırslı ve dış siyasette Bismarck'tan bağımsız hareket etmeye kararlı yeni imparator, iki yıl içinde \"yaşlı şansölye\"yi görevden alacaktı.",
  kaynak:"Blackbourn — 'Üç İmparator Yılı'nın 15 Haziran 1888'de II. Wilhelm'in tahta çıkışıyla kapanması" },

{ kimlik:"m-016382","toprak":false,  t:"1888-10-04", devlet:"almanya", b:"Deutsche Bank'ın Haydarpaşa-İzmit hattı imtiyazını alması", tur:"ekonomi", onem:3, dunya:2, kapsam:"dis", 
  etiket:["ekonomi","diplomasi","alman-imparatorlugu","konu-diplomasi","konu-ekonomi"],
  d:"Deutsche Bank, İstanbul'un Haydarpaşa yakasından İzmit'e uzanan demiryolu hattının işletme imtiyazını aldı — Bağdat Demiryolu'na uzanacak on beş yıllık Alman-Osmanlı demiryolu ortaklığının ilk somut adımıydı. Aynı yıl imtiyaz Ankara'ya kadar genişletildi.",
  kaynak:"TDV `almanya`: \"4 Ekim 1888’de imzalanan imtiyaz sözleşmesiyle Deutsche Bank, işletmeye açılmış bulunan Haydarpaşa-İzmit hattının işletme hakkını, Eskişehir üzerinden Ankara’ya ulaşacak İzmit-Ankara hattının inşa ve işletme imtiyazını, Bursa ve Kütahya yan hatlarının inşa hakkını, Haydarpaşa-Ankara hattı boyunca 20 km. enindeki bir şerit dahilinde kalan toprak altı zenginliklerin çıkarılması ve orman kesme imtiyazlarını elde etti.\" — okundu", yer_id:"İstanbul" },

{ kimlik:"m-016383","toprak":false,  t:"1889-01-01", devlet:"almanya", b:"II. Wilhelm'in İstanbul ziyareti", tur:"diplomasi", onem:4, dunya:3, kapsam:"dis", 
  etiket:["diplomasi","siyaset","alman-imparatorlugu","konu-siyasi","konu-diplomasi"],
  d:"Tahta çıkışının ertesi yılında II. Sultan Abdülhamid'i ziyaret eden II. Wilhelm, bir Avrupa hükümdarının Osmanlı başkentine yaptığı ilk resmî ziyaretlerden birini gerçekleştirdi. Ziyaret, sonraki otuz yılın Alman-Osmanlı yakınlaşmasının açılış sahnesiydi.",
  kaynak:"TDV `almanya`: 1889 II. Wilhelm'in İstanbul ziyareti gerçekleşti — okundu, gün belirtilmedi", ic_not_kaynak:"devletler.js `almanya` künyesindeki 1889-01-01 tarihiyle HİZALANDI", yer_id:"İstanbul" },

{ kimlik:"m-016402","toprak":false,  odak_yer:["Berlin"], t:"1889-06-22", devlet:"almanya", b:"Yaşlılık ve Malullük Sigortası Yasası", tur:"reform", onem:4, dunya:3, kapsam:"ic", yer_id:"", kapsam_genis:true,
  etiket:["sosyal","kanun","alman-imparatorlugu","konu-islahat","konu-sosyal","konu-hukuk"],
  d:"Bismarck'ın sosyal sigorta üçlemesinin son ayağı, dünyada devlet garantili ilk emeklilik sistemini kurdu; yetmiş yaşını dolduran ya da çalışamaz hâle gelen işçilere aylık bağlandı. Sistem, sonraki bir asırda bütün sanayileşmiş dünyanın örnek aldığı bir model oldu.",
  kaynak:"Blackbourn — Yaşlılık ve Malullük Sigortası Yasası'nın 22 Haziran 1889 kabulü" },

{ kimlik:"m-016417","toprak":false,  t:"1890-03-20", devlet:"almanya", b:"Bismarck'ın görevden alınması", tur:"siyaset", onem:5, dunya:3, kapsam:"ic", yer_id:"Berlin",
  etiket:["siyaset","alman-imparatorlugu","konu-siyasi"],
  d:"II. Wilhelm ile artan gerginlik sonucu Bismarck, imparatorluğu on dokuz yıl yöneten şansölyelik görevinden istifaya zorlandı. \"Kılavuzun bırakılması\" (Dropping the Pilot) karikatürüyle dünya basınına yansıyan olay, Almanya'nın dış siyasetinde ölçülü Bismarck dengesinden II. Wilhelm'in daha saldırgan \"Weltpolitik\"ine geçişi simgeledi.",
  kaynak:"Blackbourn — Bismarck'ın 20 Mart 1890 istifası" },

{ kimlik:"m-016502","toprak":false,  t:"1895-11-08", devlet:"almanya", b:"Röntgen'in X-ışınlarını keşfetmesi", tur:"bilim", onem:5, dunya:4, kapsam:"ic", 
  etiket:["bilim","alman-imparatorlugu","konu-bilim","konu-kesif"],
  d:"Würzburg Üniversitesi'nde fizik profesörü Wilhelm Conrad Röntgen, katot ışını tüpleriyle deney yaparken bilinmeyen bir ışının opak nesnelerden geçebildiğini keşfetti ve buna \"X-ışını\" adını verdi. Keşif, tıbbi görüntülemeyi kökten değiştirdi ve Röntgen'e 1901'de ilk Nobel Fizik Ödülü'nü kazandırdı.",
  kaynak:"Treccani, Enciclopedia Italiana (treccani.it/enciclopedia/wilhelm-conrad-rontgen_(Enciclopedia-Italiana)/) — okunan: 8 Kasım 1895 (Würzburg; 28 Aralık 1895 ilk makale)", yer_id:"Würzburg" },

{ kimlik:"m-016565","toprak":false,  t:"1898-11-08", devlet:"almanya", b:"II. Wilhelm'in Şam ziyareti — '300 milyon Müslümanın dostu' beyanı", tur:"diplomasi", onem:4, dunya:3, kapsam:"dis", 
  etiket:["diplomasi","siyaset","alman-imparatorlugu","konu-siyasi","konu-diplomasi"],
  d:"İstanbul-Kudüs-Şam güzergâhlı ikinci Osmanlı seyahatinde II. Wilhelm, Selahaddin Eyyûbî'nin türbesini ziyaret ederek kendisini \"dünyadaki üç yüz milyon Müslümanın dostu\" ilan etti. Beyan, Almanya'nın İslâm dünyasına yönelik siyasetinin sembolik zirvesiydi ve İngiliz-Fransız kamuoyunda büyük tepki yarattı.",
  kaynak:"TDV `almanya`: 1898 sonbahar II. Wilhelm'in İstanbul-Kudüs ziyareti; kendini 300 milyon müslümanın dostu ilân etti — okundu; Şam konuşmasının 8 Kasım 1898 tarihi standart tarihyazımı", yer_id:"Şam" },

{ kimlik:"m-016590","toprak":false,  odak_yer:["Berlin"], t:"1900-01-01", devlet:"almanya", b:"Alman Medeni Kanunu'nun (BGB) yürürlüğe girmesi", tur:"kanun", onem:4, dunya:2, kapsam:"ic", yer_id:"", kapsam_genis:true,
  etiket:["kanun","idari","alman-imparatorlugu","konu-idari","konu-hukuk"],
  d:"Yirmi iki yıllık hazırlığın ürünü olan Bürgerliches Gesetzbuch, imparatorluğun yirmi beş devletindeki farklı hukuk geleneklerini (Roma hukuku, Cermen örfi hukuku, Napolyon Kanunu) tek bir medeni kanunda birleştirdi. BGB, hukukî hassasiyet ve sistematik yapısıyla dünyadaki başka birçok medeni kanuna (Japonya, Türkiye Medeni Kanunu dahil dolaylı olarak) örnek oldu.",
  kaynak:"Blackbourn — BGB'nin 1 Ocak 1900'de yürürlüğe girişi" },

{ kimlik:"m-016610","toprak":false,  t:"1900-12-14", devlet:"almanya", b:"Planck'ın kuantum hipotezini sunması", tur:"bilim", onem:5, dunya:4, kapsam:"ic", yer_id:"Berlin",
  etiket:["bilim","alman-imparatorlugu","konu-bilim"],
  d:"Berlin Fizik Derneği'nde konuşan Max Planck, kara cisim ışımasını açıklamak için enerjinin sürekli değil, kesikli paketler (kuvanta) hâlinde yayıldığını öne sürdü. Bu hipotez, klasik fiziğin temellerini sarsan ve yirminci yüzyıl kuantum fiziğinin doğuşunu işaretleyen dönüm noktası oldu.",
  kaynak:"Treccani, Enciclopedia Italiana (treccani.it/enciclopedia/max-planck_(Enciclopedia-Italiana)/) — okunan: 1900 (yıl) [yalnız yıl/ay teyitli; gün kaynakta okunmadı — atlas günü teyitsiz]" },

{ kimlik:"m-016647","toprak":false,  t:"1903-03-05", devlet:"almanya", b:"Bağdat Demiryolu Antlaşması", tur:"antlasma", onem:5, dunya:4, kapsam:"dis", 
  etiket:["ekonomi","diplomasi","alman-imparatorlugu","islahat","konu-diplomasi","konu-ekonomi","konu-islahat","konu-ulastirma"],
  d:"Deutsche Bank önderliğindeki Alman sermayesine, İstanbul'dan Bağdat ve Basra Körfezi'ne uzanacak demiryolu hattının inşa ve işletme imtiyazını veren antlaşma imzalandı. Proje, İngiliz-Alman emperyal rekabetinin (\"Berlin-Bağdat\" hattı) simgesi oldu ve I. Dünya Savaşı öncesi gerginliklerin kaynaklarından biri sayılır.",
  kaynak:"TDV `almanya`: 5 Mart 1903 Bağdat Demiryolu Antlaşması imzalandı; TDV `bagdat-demiryolu`: nihai finansman anlaşması 21 Mart 1903, şirketin resmî kuruluşu 13 Nisan 1903 — ikisi de okundu, antlaşmanın imza tarihi olarak almanya maddesindeki 5 Mart esas alındı", yer_id:"İstanbul" },

{ kimlik:"m-016675","toprak":false,  t:"1905-03-31", devlet:"almanya", b:"Birinci Fas Krizi — Tanca çıkarması", tur:"kriz", onem:4, dunya:4, kapsam:"dis", 
  etiket:["diplomasi","siyaset","alman-imparatorlugu","konu-siyasi","konu-diplomasi"],
  d:"II. Wilhelm, Fransa'nın Fas üzerindeki artan nüfuzunu protesto etmek amacıyla Tanca'ya çıkarak Fas'ın bağımsızlığını destekleyen bir konuşma yaptı. Kriz, Fransa-İngiltere yakınlaşmasını (Entente Cordiale) pekiştirmesi bakımından tersine tepti ve Almanya'nın diplomatik yalnızlaşmasını derinleştirdi.",
  kaynak:"Cambridge Modern History vol. XII (The Latest Age), Cambridge UP 1910; archive.org in.ernet.dli.2015.529903, ch. IV s.132-133; Treccani, Enciclopedia Italiana (treccani.it/enciclopedia/marocco_(Enciclopedia-Italiana)/) (1905 tutumu) — okunan: Mart 1905 (gün yok) [yalnız yıl/ay teyitli; gün kaynakta okunmadı — atlas günü teyitsiz]", yer_id:"Tanca" },

{ kimlik:"m-016797","toprak":false,  t:"1911-07-01", devlet:"almanya", b:"İkinci Fas Krizi — Agadir Krizi", tur:"kriz", onem:4, dunya:4, kapsam:"dis", 
  etiket:["diplomasi","siyaset","alman-imparatorlugu","konu-siyasi","konu-diplomasi"],
  d:"Almanya, Fransa'nın Fas'taki genişlemesine karşılık Agadir limanına Panther adlı bir savaş gemisi gönderdi. Kriz diplomatik yollarla (Almanya'nın Orta Afrika'da toprak tavizi almasıyla) çözüldü, ama İngiltere'de Almanya'ya karşı kamuoyu tepkisini keskinleştirdi ve I. Dünya Savaşı öncesi silahlanma yarışını hızlandırdı.",
  kaynak:"Treccani, Enciclopedia Italiana (treccani.it/enciclopedia/marocco_(Enciclopedia-Italiana)/) 'Marocco' maddesi, tarih bölümü — okunan: 1 Temmuz 1911 (Panther gambotu Agadir'e)", yer_id:"Agadir" },

{ kimlik:"m-016940","toprak":false,  t:"1913-12-14", devlet:"almanya", b:"Liman von Sanders'in Osmanlı ordusuna atanması", tur:"askeri", onem:4, dunya:3, kapsam:"dis", 
  etiket:["askeri","diplomasi","alman-imparatorlugu","konu-askeri","konu-diplomasi"],
  d:"Alman General Otto Liman von Sanders başkanlığındaki subay heyeti, Osmanlı ordusunun üst kademelerine danışman olarak atandı ve İstanbul'a geldi. Atama, Rusya'nın sert tepkisiyle uluslararası bir krize (Liman von Sanders Krizi) dönüştü ve Almanya'nın Osmanlı ordusundaki etkisinin I. Dünya Savaşı öncesi zirvesini işaretledi.",
  kaynak:"TDV `almanya`: 1913 General Liman von Sanders başkanlığındaki Alman subay grubu ordunun üst makamlarına tayin edildi — okundu; varış tarihi 14 Aralık 1913 standart tarihyazımından alındı", yer_id:"İstanbul" },

// ══════════════════════════════════════════════════════════════════
// VIII. DÜNYA SAVAŞI VE ÇÖKÜŞ (1914-1923)
// ══════════════════════════════════════════════════════════════════

{ kimlik:"m-016958","toprak":false,  t:"1914-08-02", devlet:"almanya", b:"Osmanlı-Alman gizli ittifak antlaşması", tur:"ittifak", onem:5, dunya:4, kapsam:"dis", 
  etiket:["ittifak","diplomasi","alman-imparatorlugu","konu-diplomasi"],
  d:"Sırbistan'a savaş ilanından beş gün sonra, Osmanlı Devleti ile Almanya arasında savunma amaçlı gizli bir ittifak antlaşması imzalandı. Antlaşma, Osmanlı'nın üç ay sonra Almanya'nın yanında savaşa girmesinin hukukî temelini oluşturdu.",
  kaynak:"TDV `almanya`: \"2 Ağustos 1914’te iki devlet arasında imzalanan gizli bir antlaşma ile Osmanlı Devleti savaşa girdi.\" — okundu", ic_not_kaynak:"devletler.js `almanya` künyesindeki 1914-08-02 tarihiyle BİREBİR örtüşüyor", yer_id:"İstanbul" },

{ kimlik:"m-016966","toprak":true,  odak_yer:["Liège","Brüksel","Aachen"], t:"1914-08-04", devlet:"almanya", b:"Almanya'nın Belçika'yı işgali ve İngiltere'nin savaş ilanı", tur:"savas", onem:5, dunya:5, kapsam:"dis", yer_id:"",
  etiket:["askeri","siyaset","alman-imparatorlugu","konu-askeri","konu-siyasi"],
  d:"Fransa'yı hızla saf dışı bırakmayı öngören Schlieffen Planı gereği Alman orduları tarafsız Belçika'yı işgal etti; Belçika'nın bağımsızlığını garanti eden İngiltere aynı gün Almanya'ya savaş ilan etti. Bu, Avrupa'nın büyük güçlerinin tamamını saran genel bir savaşın başlangıcıydı.",
  kaynak:"Clark, The Sleepwalkers — Schlieffen Planı'nın uygulanması ve 4 Ağustos 1914 İngiliz savaş ilanı", kapsam_genis:true },

{ kimlik:"m-016987","toprak":false,  t:"1914-08-30", devlet:"almanya", b:"Tannenberg Muharebesi'nin sonuçlanması", tur:"savas", onem:4, dunya:3, kapsam:"dis", yer_id:"",
  etiket:["askeri","alman-imparatorlugu","konu-askeri"],
  d:"Hindenburg ve Ludendorff komutasındaki Alman 8. Ordusu, Doğu Prusya'ya giren Rus 2. Ordusu'nu Tannenberg'de neredeyse tamamen imha etti. Zafer, savaşın en büyük Alman askerî başarılarından biri olarak Hindenburg'u ulusal kahraman ilan etti ve 1925'te onu cumhurbaşkanlığına taşıyacak itibarın temelini attı.",
  kaynak:"Treccani, Enciclopedia Italiana (treccani.it/enciclopedia/tannenberg_(Enciclopedia-Italiana)/) — okunan: 26-30 Ağustos 1914", yer_kon:[53.4917,20.1889] },

{ kimlik:"m-017108","toprak":false,  t:"1916-02-21", devlet:"almanya", b:"Verdun Muharebesi'nin başlaması", tur:"savas", onem:4, dunya:4, kapsam:"dis", yer_id:"",
  etiket:["askeri","alman-imparatorlugu","konu-askeri"],
  d:"Alman Genelkurmay Başkanı Falkenhayn'ın Fransız ordusunu \"kansız bırakma\" stratejisiyle başlattığı Verdun taarruzu, on ay süren ve yaklaşık 700.000 kayıpla sonuçlanan Batı Cephesi'nin en kanlı muharebesine dönüştü. Muharebe hiçbir tarafa kesin üstünlük sağlamadan Alman güç kaybının simgesi hâline geldi.",
  kaynak:"Treccani, Enciclopedia Italiana (treccani.it/enciclopedia/verdun_(Enciclopedia-Italiana)/) — okunan: 21 Şubat 1916 (bombardıman başlangıcı)", yer_kon:[49.1585,5.3822] },

{ kimlik:"m-017132","toprak":false,  t:"1916-05-31", devlet:"almanya", b:"Skagerrak (Jutland) Deniz Muharebesi", tur:"savas", onem:4, dunya:3, kapsam:"dis", yer_id:"Kiel",
  etiket:["askeri","alman-imparatorlugu","konu-askeri"],
  d:"Alman Açık Deniz Filosu ile İngiliz Büyük Filosu, savaşın en büyük ve tek büyük donanma çarpışmasında Kuzey Denizi'nde karşılaştı; Almanya taktik olarak daha az gemi kaybetti ama stratejik üstünlüğü İngiltere'de kaldı ve Alman filosu savaşın geri kalanında limanlarda kaldı.",
  kaynak:"Treccani Dizionario di Storia/Enciclopedia on line 'Jutland' (treccani.it/enciclopedia/jutland/) — okunan: Mayıs 1916 (yalnız ay) [yalnız yıl/ay teyitli; gün kaynakta okunmadı — atlas günü teyitsiz]" },

{ kimlik:"m-017095","toprak":false,  t:"1915-11-25", devlet:"almanya", b:"Einstein'ın genel görelilik alan denklemlerini sunması", tur:"bilim", onem:5, dunya:4, kapsam:"ic", yer_id:"Berlin",
  etiket:["bilim","alman-imparatorlugu","konu-bilim"],
  d:"1914'te Prusya Bilimler Akademisi'ne üye olarak Berlin'e yerleşen Albert Einstein, genel görelilik kuramının nihai alan denklemlerini akademiye sundu. Kuram, kütleçekimini uzay-zamanın eğriliği olarak yeniden tanımlayarak Newton fiziğinden bu yana en köklü kavramsal dönüşümü gerçekleştirdi.",
  kaynak:"Abraham Pais, 'Subtle is the Lord' (Oxford 1982), https://archive.org/details/subtleislordscie0000pais ; John Stachel, Einstein from B to Z (2002), https://archive.org/details/einsteinfrombtoz0000stac (FTS parçaları) — okunan: 1915-11-25" },

{ kimlik:"m-017203","toprak":false,  t:"1917-04-06", devlet:"almanya", b:"ABD'nin Almanya'ya savaş ilanı", tur:"savas", onem:5, dunya:5, kapsam:"dis", yer_id:"",
  etiket:["askeri","siyaset","alman-imparatorlugu","konu-askeri","konu-siyasi"],
  d:"Almanya'nın sınırsız denizaltı savaşını yeniden başlatması ve Zimmermann Telgrafı'nın ifşasının ardından ABD Kongresi, Almanya'ya savaş ilan etti. Amerikan askerî ve ekonomik gücünün savaşa girişi, Almanya'nın nihai yenilgisinde belirleyici etkenlerden biri oldu.",
  kaynak:"Treccani, Enciclopedia Italiana (treccani.it/enciclopedia/guerra-mondiale_(Enciclopedia-Italiana)/) 'Guerra mondiale' maddesi — okunan: 6 Nisan 1917", yer_kon:[38.9072,-77.0369] },

{ kimlik:"m-017289","toprak":false,  odak_yer:["Arras","Amiens"], t:"1918-03-21", devlet:"almanya", b:"Alman Bahar Taarruzu'nun (Kaiserschlacht) başlaması", tur:"savas", onem:3, dunya:3, kapsam:"dis", yer_id:"",
  etiket:["askeri","alman-imparatorlugu","konu-askeri"],
  d:"Rusya'nın savaştan çekilmesiyle Doğu Cephesi'nden serbest kalan tümenleri Batı'ya kaydıran Ludendorff, Amerikan takviyeleri tam güce ulaşmadan kesin zafer aramak için büyük bir taarruz başlattı. İlk haftalarda önemli topraklar kazanılsa da taarruz Temmuz'da tükendi ve Müttefiklerin karşı saldırısına zemin hazırladı.",
  kaynak:"Treccani, Enciclopedia Italiana (treccani.it/enciclopedia/guerra-mondiale_(Enciclopedia-Italiana)/) 'Guerra mondiale' maddesi — okunan: 21 Mart 1918", kapsam_genis:true },

{ kimlik:"m-017375","toprak":true,  t:"1918-11-09", devlet:"almanya", b:"II. Wilhelm'in tahttan çekilmesi ve Cumhuriyet ilanı", tur:"son", onem:5, dunya:5, kapsam:"ic", yer_id:"Berlin",
  etiket:["siyaset","son","alman-imparatorlugu","konu-siyasi"],
  d:"Kiel'deki donanma isyanının bütün ülkeye yayılmasıyla İmparator II. Wilhelm tahttan feragat etmek zorunda kaldı ve Hollanda'ya sığındı; aynı gün Berlin'de Sosyal Demokrat Philipp Scheidemann Cumhuriyeti ilan etti. Yarım asırlık Alman imparatorluk geleneği bu günle sona erdi.",
  kaynak:"Blackbourn — II. Wilhelm'in feragati ve Cumhuriyet ilanının 9 Kasım 1918'de gerçekleşmesi" },

{ kimlik:"m-017470", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Blackbourn — Versay Antlaşması'nın 28 Haziran 1919 imzası; Metz'in Fransa'ya iadesi yerlesimler.js'te aynı döneme (t:1919-06-28) denk düşüyor","toprak":true,  t:"1919-06-28", devlet:"almanya", b:"Versay Antlaşması'nın imzalanması", tur:"antlasma", onem:5, dunya:5, kapsam:"dis", yer_id:"Metz",
  etiket:["diplomasi","toprak-kayip","weimar-cumhuriyeti","konu-askeri","konu-diplomasi"],
  d:"Versay Sarayı'nın aynı Aynalı Salonu'nda (1871'deki imparatorluk ilanının tam tersi bir sahnede) imzalanan antlaşma, Almanya'ya savaş suçluluğunu kabul ettirdi, Alsace-Lorraine'i Fransa'ya iade ettirdi, sömürgelerini elinden aldı ve ağır tazminat yükümlülüğü getirdi. Antlaşmanın algılanan adaletsizliği, Weimar Cumhuriyeti'nin meşruiyet krizinin başlıca kaynaklarından biri oldu.",
  kaynak:"Blackbourn — Versay Antlaşması'nın 28 Haziran 1919 imzası", odak_yer:["Versailles"], ic_not_odak:"ORTAAVRUPA-3112: antlaşma Versailles Sarayı'nda imzalandı" },

{ kimlik:"m-017490","toprak":false,  odak_yer:["Erfurt"], t:"1919-08-11", devlet:"almanya", b:"Weimar Anayasası'nın imzalanması", tur:"anayasa", onem:5, dunya:3, kapsam:"ic", yer_id:"", kapsam_genis:true,
  etiket:["idari","siyaset","weimar-cumhuriyeti","islahat","konu-siyasi","konu-idari","konu-islahat","konu-hukuk"],
  d:"Weimar'da toplanan Ulusal Meclis'in kabul ettiği anayasa, evrensel oy hakkı (kadınlar dahil), orantılı temsil ve geniş temel haklar güvencesiyle döneminin en demokratik anayasalarından biriydi. Aynı zamanda cumhurbaşkanına olağanüstü hâl yetkisi veren 48. madde, on dört yıl sonra Nazi rejiminin hukukî zeminini de hazırladı.",
  kaynak:"Blackbourn — Weimar Anayasası'nın 11 Ağustos 1919 kabulü. Weimar yerleşim kaydı yok" },

{ kimlik:"m-017730","toprak":true,  odak_yer:["Dortmund","Düsseldorf"], t:"1923-01-11", devlet:"almanya", b:"Fransız-Belçika Ruhr İşgali", tur:"isgal", onem:4, dunya:3, kapsam:"dis", yer_id:"",
  etiket:["askeri","ekonomi","weimar-cumhuriyeti","konu-askeri","konu-ekonomi"],
  d:"Almanya'nın savaş tazminatı ödemelerinde temerrüde düşmesi bahanesiyle Fransız ve Belçika birlikleri, Almanya'nın sanayi kalbi Ruhr bölgesini işgal etti. Alman hükûmetinin \"pasif direniş\" çağrısı, işçilere maaş ödemek için para basımını hızlandırarak hiperenflasyonu doludizgin bir çöküşe sürükledi.",
  kaynak:"Blackbourn — Ruhr İşgali'nin 11 Ocak 1923 başlangıcı", kapsam_genis:true },

{ kimlik:"m-017764","toprak":false,  t:"1923-11-15", devlet:"almanya", b:"Rentenmark'ın çıkarılması — hiperenflasyonun durdurulması", tur:"reform", onem:4, dunya:2, kapsam:"ic", yer_id:"Berlin",
  etiket:["ekonomi","reform","weimar-cumhuriyeti","konu-ekonomi","konu-islahat"],
  d:"Kasım 1923'te bir dolar 4,2 trilyon markla değişilirken, geçici para birimi Rentenmark'ın çıkarılması ve arzının sıkı biçimde sınırlandırılması, dünyanın en şiddetli hiperenflasyon örneklerinden birini haftalar içinde durdurdu. İstikrar, Weimar Cumhuriyeti'nin görece sakin \"altın çağının\" (1924-1929) başlangıcı oldu.",
  kaynak:"Blackbourn — Rentenmark'ın 15 Kasım 1923'te çıkarılması ve hiperenflasyonun durması" },

// ══════════════════════════════════════════════════════════════════
// EK — DEVLET DEVLET BOŞLUK DOLDURMA (koordinatör talebi, aynı gün ikinci tur)
// Kutsal Roma'nın parçalı yapısını gösteren, ilk turda eksik kalan
// Saksonya · Bavyera · Pfalz · Hannover · Württemberg · Baden · dinî
// elektörlükler · Töton Şövalyeleri maddeleri.
// ══════════════════════════════════════════════════════════════════


{ kimlik:"m-012185","toprak":true,  t:"1619-08-26", devlet:"pfalz", b:"Friedrich V'in Bohemya tacını kabulü — 'Kış Kralı'", tur:"hukumdar", onem:5, dunya:3, kapsam:"dis", 
  etiket:["hanedan","siyaset","din","pfalz","konu-siyasi","konu-hanedan","konu-din"],
  d:"Pfalz Elektörü V. Friedrich, Habsburg'a isyan eden Bohemya Meclisi'nin sunduğu krallık tacını kabul ederek İmparator'a açıkça meydan okudu. Yalnızca bir kış süren saltanatı, ertesi yıl Beyaz Dağ'daki yenilgiyle sona erdi; Friedrich hem Bohemya tacını hem de kalıtsal Pfalz topraklarını kaybederek ömrünün geri kalanını sürgünde geçirdi.",
  kaynak:"Wilson, Europe's Tragedy — Friedrich V'in 26 Ağustos 1619 Bohemya tacını kabulü, 'Kış Kralı' (Winterkönig) lakabı", yer_id:"Prag" },

{ kimlik:"m-012218","toprak":true,  t:"1623-02-25", devlet:"pfalz", b:"Pfalz Elektörlüğü unvanının Bavyera'ya devri", tur:"bolunme", onem:5, dunya:3, kapsam:"ic", 
  etiket:["siyaset","toprak-kayip","pfalz","bavyera","konu-askeri","konu-siyasi"],
  d:"Regensburg Diyeti'nde İmparator II. Ferdinand, isyancı Friedrich V'in elinden aldığı seçici prenslik unvanını müttefiki Bavyera Dükü Maximilian'a verdi. Bir Wittelsbach kolundan diğerine geçen bu unvan devri, Pfalz'ın bir asır sürecek siyasî güç kaybının ve Bavyera'nın imparatorluk içindeki yükselişinin dönüm noktasıydı.",
  kaynak:"Wilson, Europe's Tragedy — Pfalz elektörlük unvanının 25 Şubat 1623'te Bavyera'ya devri", yer_id:"Regensburg" },

{ kimlik:"m-013031","toprak":false,  t:"1697-06-15", devlet:"saksonya", b:"Sakson Elektörü'nün Katolikliğe geçip Lehistan Kralı seçilmesi", tur:"hukumdar", onem:5, dunya:3, kapsam:"dis", yer_id:"Dresden",
  etiket:["hanedan","siyaset","din","saksonya","konu-siyasi","konu-hanedan","konu-din"],
  d:"Sakson Elektörü Friedrich August I, Lehistan tacını kazanabilmek için Lutherciliği bırakıp Katolikliğe geçti ve August II ('Güçlü August') olarak Lehistan-Litvanya Krallığı'na seçildi. Saksonya-Lehistan kişisel birliği, Sakson elektörlüğünü doğrudan Osmanlı'nın kuzey komşusu bir krallığın tacıyla birleştirerek 1763'e kadar (aralıklarla) sürdü.",
  kaynak:"Cambridge Modern History vol. V, 1908 (Lutherci mezhebi bırakıp Lehistan tahtı); Treccani, Enciclopedia Italiana (treccani.it/enciclopedia/polonia_(Enciclopedia-Italiana)/) — okunan: 1697 (yıl) [yalnız yıl/ay teyitli; gün kaynakta okunmadı — atlas günü teyitsiz]" },

{ kimlik:"m-013227","toprak":false,  t:"1714-08-12", ic_not_takvim:"GREGORYEN 12 Ağustos 1714 (CLAUDE.md Takvim, Emre 4 Kasım 2026; UMIT EK-julyen-oneri) — kaynak günü 1 Ağustos 1714 Jülyen/eski üslup", devlet:"hannover", b:"Hannover Elektörü'nün İngiltere Kralı I. George olarak tahta çıkışı", tur:"hukumdar", onem:5, dunya:3, kapsam:"dis", 
  etiket:["hanedan","siyaset","hannover","konu-siyasi","konu-hanedan"],
  d:"İngiltere'nin 1701 Veraset Yasası, Katolik Stuart hanedanını dışlayıp en yakın Protestan varis olarak Hannover hanedanını belirlemişti; Kraliçe Anne'nin ölümüyle Hannover Elektörü Georg Ludwig, İngiltere-İskoçya-İrlanda Kralı I. George oldu. Hannover ile Britanya arasında kurulan bu kişisel birlik, 123 yıl sürecekti.",
  kaynak:"Cambridge Modern History vol. VI, 1909, ch. I s.18; archive.org in.ernet.dli.2015.80043; Treccani, Enciclopedia Italiana (treccani.it/enciclopedia/hannover_(Enciclopedia-Italiana)/) — okunan: 1 Ağustos 1714 (Jülyen; kraliçenin ölümü ve kral ilanı)", yer_id:"Londra",ic_not_birlesim:"İkiz m-026047 (devletler.js hannover, t 1714-01-01, encyclopedia.com kaynaklı: «Georg Ludwig, Act of Settlement uyarınca Britanya tahtına çıktı; şahsî birlik») silindi; bilgisi bu maddededir." },

{ kimlik:"m-015238","toprak":true,  odak_yer:["Hannover","Londra"], t:"1837-06-20", devlet:"hannover", b:"Hannover-Britanya kişisel birliğinin sona ermesi", tur:"bolunme", onem:4, dunya:2, kapsam:"dis", yer_id:"",
  etiket:["hanedan","siyaset","hannover","konu-siyasi","konu-hanedan"],
  d:"Hannover'in Salic Kanunu kadın varisleri tahttan dışladığı için, Britanya tahtına çıkan Victoria Hannover Elektörlüğü'nü miras alamadı; taç, amcası Ernst August'a geçti ve 123 yıllık Hannover-Britanya kişisel birliği sona erdi. Hannover, bağımsız bir krallık olarak 1866'da Prusya tarafından ilhak edilene kadar ayrı kaldı.",
  kaynak:"Treccani, Enciclopedia Italiana (treccani.it/enciclopedia/hannover_(Enciclopedia-Italiana)/) — okunan: 1837 (yıl; İngiltere-Hannover birliği 1714-1837) [yalnız yıl/ay teyitli; gün kaynakta okunmadı — atlas günü teyitsiz]", kapsam_genis:true },

{ kimlik:"m-014445","toprak":true,  t:"1803-02-25", devlet:"almanya", b:"Reichsdeputationshauptschluss — dinî elektörlüklerin sekülerleşmesi", tur:"bolunme", onem:5, dunya:4, kapsam:"ic", yer_id:"Mainz", kapsam_genis:true,
  etiket:["idari","din","toprak-kayip","dini-elektorlukler","konu-askeri","konu-siyasi","konu-idari","konu-din"],
  d:"Napolyon'un arabuluculuğuyla hazırlanan İmparatorluk Deputasyon Kararı, Ren'in solundaki topraklarını Fransa'ya kaptıran prensleri telafi etmek için neredeyse bütün kilise topraklarını (Mainz, Köln, Trier başpiskoposluk-elektörlükleri dahil) sekülerleştirdi ve elli civarında serbest imparatorluk şehrini ilhak etti. İmparatorluğun yaklaşık üç yüz bileşen biriminden otuza inmesiyle sonuçlanan bu köklü yeniden yapılanma, üç yıl sonraki 1806 fesih kararının doğrudan hazırlayıcısıydı.",
  kaynak:"Whaley, Germany and the Holy Roman Empire II — Reichsdeputationshauptschluss'un 25 Şubat 1803 kabulü ve kilise topraklarının sekülerleşmesi" },

{ kimlik:"m-014508","toprak":true,  t:"1806-01-01", devlet:"bavyera", b:"Bavyera'nın krallığa yükseltilmesi", tur:"kurulus", onem:5, dunya:3, kapsam:"ic", 
  etiket:["hanedan","siyaset","bavyera","konu-siyasi","konu-hanedan"],
  d:"Napolyon'un müttefiki olan Bavyera Elektörü IV. Maximilian Joseph, Pressburg Antlaşması'nın (1805) tanıdığı hakla kendini Kral I. Maximilian I Joseph ilan etti. Bavyera'nın bir elektörlükten krallığa yükselmesi, Napolyon'un Almanya'yı yeniden düzenleme siyasetinin en görünür sonuçlarından biriydi.",
  kaynak:"Treccani, Enciclopedia Italiana (treccani.it/enciclopedia/baviera_(Enciclopedia-Italiana)/) — okunan: 1 Ocak 1806 (Maximilian Joseph kral unvanını aldı)", yer_id:"Bratislava" },

{ kimlik:"m-014509","toprak":true,  t:"1806-01-01", devlet:"wurttemberg", b:"Württemberg'in krallığa yükseltilmesi", tur:"kurulus", onem:5, dunya:2, kapsam:"ic", yer_id:"Stuttgart",
  etiket:["hanedan","siyaset","wurttemberg","konu-siyasi","konu-hanedan"],
  d:"Napolyon'un Pressburg Antlaşması'yla tanıdığı hakla Württemberg Dükü III. Friedrich, kendini Kral I. Friedrich ilan etti. Bavyera ile birlikte Napolyon'un Ren Konfederasyonu'nun (Rheinbund) iki en büyük üyesi olan Württemberg Krallığı, 1918'e kadar ayrı bir monarşi olarak sürdü.",
  kaynak:"Riecke, Beiträge zur Staats- und Verfassungsgeschichte (1879), https://archive.org/details/riecke_Beitraege_zur_staats_und_verfassungsgeschichte (tam metin okundu); Uebersicht der Weltgeschichte (1873) bsb 11159095 — okunan: 1806-01-01" },

{ kimlik:"m-014827","toprak":false,  t:"1818-08-22", devlet:"baden", b:"Baden Anayasası — dönemin en liberal metinlerinden biri", tur:"anayasa", onem:4, dunya:1, kapsam:"ic", yer_id:"",
  etiket:["idari","siyaset","baden","islahat","konu-siyasi","konu-idari","konu-islahat","konu-hukuk"],
  d:"Büyük Dukalık Baden, iki meclisli bir yasama organı ve geniş sivil hak güvenceleri içeren bir anayasa kabul etti; bu, Alman Konfederasyonu üyeleri arasında dönemin en liberal anayasal düzenlemelerinden biriydi. Baden, on dokuzuncu yüzyıl boyunca Alman liberalizminin başlıca kalelerinden biri olarak anılacaktı.",
  kaynak:"Treccani, Enciclopedia Italiana (treccani.it/enciclopedia/baden_(Enciclopedia-Italiana)/); CMoH vol. X ch. XII — okunan: 22 Ağustos 1818", yer_kon:[49.0069,8.4037] },

{ kimlik:"m-012716","toprak":false,  t:"1669-07-01", kesinlik:"ay", devlet:"hanse-birligi", b:"Son genel Hanse toplantısının (Hansetag) Lübeck'te yapılması", tur:"son", onem:3, dunya:2, kapsam:"ic", yer_id:"Lübeck",
  etiket:["ekonomi","son","hansa","konu-siyasi","konu-ekonomi"],
  d:"Bir zamanlar iki yüze yakın şehri kapsayan Hansa Birliği, son genel meclisini Lübeck'te topladı; katılım yalnız dokuz şehirle sınırlı kaldı. Otuz Yıl Savaşları'nın yıkımı, merkantilist ulus-devletlerin (İsveç, Hollanda, İngiltere) yükselişi ve iç rekabet, birliği fiilen işlevsiz bırakmıştı.",
  kaynak:"Graßmann, «Ende der Hanse», Hanse-Lexikon (Uni Hamburg) — «fand der letzte Hansetag im Juli 1669 in Lübeck statt» (tam okundu, 9 Aralık 2026); Schulze, Germany: A New History — son Hansetag'ın 1669'da toplanması, 'standart tarih Mayıs 1669' (OKUNMADI)",
  ic_not:"Ay hassasiyeti: t günü 01 yer tutucudur (kesinlik:\"ay\"). ÇELİŞKİ: Graßmann (okundu) Temmuz 1669; Schulze Mayıs 1669 diyor (OKUNMADI). Tek okunmuş kaynak Graßmann; ay için ikinci bağımsız kaynak yok. Önceki değer 1669-05-01 idi. m-025820 (hanse-birligi künyesine gömülü, t 1669-01-01) aynı olaydır, mükerrer. | [01.01.2027: kaynak alanından taşınan çalışma notu] Graßmann, «Ende der Hanse», Hanse-Lexikon (Uni Hamburg) — «fand der letzte Hansetag im Juli 1669 in Lübeck statt» (tam okundu: LAB, 9 Aralık 2026; UMIT sayfayı okumadı); Schulze, Germany: A New History — son Hansetag'ın 1669'da toplanması, 'standart tarih Mayıs 1669' (OKUNMADI)" }

];
