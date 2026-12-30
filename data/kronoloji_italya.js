// =====================================================================
// İTALYA — DEVLET DEVLET KRONOLOJİ (İTALYA KRONOLOJİ oturumu, 21 Ağustos 2026)
// =====================================================================
// ⚠️ HENÜZ CANLI DEĞİL. `index.html`e ve `arac/girdi.py`ye bağlanmadı;
//    bağlamayı OSMANGAZİ (koordinatör) yapar.
//
// ── NİÇİN TEK DOSYA AMA YEDİ DEVLET ──────────────────────────────────
// Emre'nin talimatı birebir: *"Venedik'i yaptık. İtalya deyince diğer
// İtalyan devletlerini de gerekirse İtalya başlığı altında TEKER TEKER
// geçeceksin."* Venedik'in kendi dosyası (`kronoloji_venedik.js`, 86
// madde) zaten var — burada MÜKERRER YAZILMADI. Venedik yalnız başka
// bir İtalyan devletiyle ilişkisi üzerinden (Ceneviz-Venedik savaşları,
// Floransa'yla mukayese) geçti, odak hep öteki devlette.
//
// Her maddede HANGİ siyasî yapının olayı olduğu hem `b:` başlığında hem
// `etiket:` içinde açıkça yazılı — devlet adı etiketin bir parçası
// (`papalik` · `napoli` · `ceneviz` · `milano` · `floransa`/`toskana` ·
// `piyemonte` · `italya-birlik` · `siena` · `ferrara`).
//
// ── ŞEMA — KRONOLOJI-SARTNAME.md §3 ──────────────────────────────────
//   `onem`  1-5  BU MADDENİN DEVLETİ için ağırlık (dosyadan dosyaya değişir)
//   `dunya` 1-5  OLAYIN kendisine ait — HER DOSYADA AYNI olmak zorunda
// 🔴 HİZALAMA — projede zaten var olan değerlerle birebir alındı:
//    1453-05-29 → 5 (CLAUDE.md / Venedik dosyası) · 1571-10-07 → 4 (Venedik) ·
//    1298-09-08 → 2 (Venedik, Curzola) — bu dosyada AYNI değerler kullanıldı.
// ⚠️ İkisi de İYİLİK/KÖTÜLÜK skalası DEĞİL. 1525 Pavia bir Fransız
//    bozgunudur; Milano açısından `onem:5`tir çünkü dükalığın kaderini
//    belirler.
//
// ── NİÇİN BU DEVLETLER BÖYLE SEÇİLDİ ──────────────────────────────────
// Koordinatörün listesi: Papalık · Napoli/İki Sicilya · Ceneviz · Milano
// (Visconti-Sforza) · Floransa→Toskana (Medici) · Savoya→Sardinya→İtalya
// Krallığı · Ferrara/Modena (Este) · Mantova (Gonzaga) · Siena · Lucca ·
// Pisa. ⚠️ ÖLÇÜLDÜ: `data/devletler.js`de Mantova, Lucca, Pisa için AYRI
// bir `id:` YOK (Mantova `mantua` harita-kimliği olarak bir yerde geçiyor
// olabilir ama bu dosyanın ilk turunda ELE ALINMADI — bkz. rapor §⑦).
// Bu turda yazılan yedi devlet: Papalık · Napoli/İki Sicilya · Ceneviz ·
// Milano · Floransa/Toskana · Siena · Ferrara(Este) · Savoya→Piyemonte→
// İtalya Krallığı.
//
// ── `data/devletler.js`teki EMBEDDED KRONOLOJİ İLE İLİŞKİ ────────────
// `devletler.js` her İtalyan devleti için zaten kısa (4-6 maddelik) bir
// `kronoloji:` dizisi taşıyordu ve TARİHLERİ BU DOSYADA DOĞRULAMA TABANI
// olarak kullanıldı (1395-05-11 Milano dükalığı · 1282-03-30 Sicilya
// Akşamı · 1861-03-17 İtalya Krallığı gibi tarihlerin hepsi oradan
// birebir alındı, ayrı ayrı yeniden araştırılmadı). Bu dosya onları
// MÜKERRER ETMEDİ — genişletti, kaynakladı, yer_id ekledi, konu
// dağılımını (§2) zenginleştirdi.
//
// ── KAYNAK (§4) ────────────────────────────────────────────────────
// TDV GÖVDESİ OKUNAN: `napoli` (Otranto/1861 bacağı) · `trablusgarp`.
// TDV CANLI ama GÖVDESİ BU TURDA OKUNMADI: `inebahti` · `sicilya`.
// TDV ÖLÜ (302, doğrulandı bu turda): `otranto` · `roma--sehir` ·
//   `milano` · `floransa`.
// 🔴 22 Ağustos 2026 DÜZELTMESİ — İLK YAZIMDA 24 KAYIT VİKİPEDİ'Yİ TEK
//   DAYANAK OLARAK KULLANIYORDU (`denetle_kronoloji.py` ⑨. dal, koordinatör
//   ölçtü). Hepsi bu turda AKADEMİK kaynakla değiştirildi:
//   Encyclopaedia Britannica (WebSearch snippet üzerinden, doğrudan fetch
//   403 verdi: Sicilya Akşamı · Charles VIII · Marignano · Pavia ·
//   Cateau-Cambrésis · Viyana Kongresi'nin iki maddesi · Avignon Papalığı ·
//   Trent Konsili açılışı · Floransa Katedrali kubbesi) ve Treccani —
//   Istituto della Enciclopedia Italiana (bu kez gövdesi WebFetch ile
//   GERÇEKTEN OKUNDU, birebir İtalyanca alıntıyla: Urban VI · Clement VII ·
//   Martin V · Roma'nın Yağmalanması · Trent Konsili kapanışı · Galileo
//   davası · Roma'nın alınması 1870 · Bin Seferi'nin iki tarihi · İtalya
//   Krallığı'nın ilanı · Londra Antlaşması · Avusturya-Macaristan'a savaş
//   ilanı · Roma Yürüyüşü) ve TDV İslâm Ansiklopedisi (Sakız Adası'nın
//   Osmanlı'ya ilhakı, `sakiz-adasi` slug'ı gövdesiyle okundu).
//   Urban VI'nın seçim günü Britannica (8 Nisan, yaygın kabul) ile Treccani
//   (7 Nisan, ilk oylama) arasında AÇIKÇA farklı — ikisi de kaynağıyla
//   maddede duruyor, 8 Nisan esas alındı.
// OKUMADIĞIM ESERE ATIF YAZILMADI. Doğrulanmamış her maddede kaynak
// alanı bunu açıkça söylüyor.
//
// ── ÖLÇÜLEN DURUM (elle yazılmadı, sayılacak — bkz. teslim raporu) ────
//   (rapor mesajında sayıyla verildi)
// =====================================================================

// 🔴 29 Eylül 2026 — KRONO-ITALYA-0929: global KRONOLOJI_ITALYA → KRONOLOJI_COK_ITALYA.
//    Eski ad `italya` künyesine (1861+) bağlanıp 164 anakronik maddeyi oraya yığıyordu;
//    artık her madde `devlet:`/`devletler:` ile olayın günü var olan künyeye gider (ORTAK §4.1).
//    Kayıt: denetim/KRONO-ITALYA-0929-DUZELTME.md · araç: denetim/ARAC-KRONO-ITALYA-0929-BAGLA.py
window.KRONOLOJI_COK_ITALYA = [

// ══════════════════════════════════════════════════════════════════
// I. PAPALIK DEVLETİ (Roma) — 756-1870
// ══════════════════════════════════════════════════════════════════

{ kimlik:"m-007639","toprak":false,  odak_yer:["Roma","Ravenna"], devlet:"papalik", t:"1281-01-01", b:"Papalık — XIII. yüzyıl sonunda Orta İtalya'daki durum", ic_not_b:"eski b: Papalık — atlas açılışında Orta İtalya'daki durum", tur:"kurulus", onem:3, dunya:2, kapsam:"ic", yer_id:"", kapsam_genis:true,
  etiket:["papalik","kurulus","konu-siyasi"],
  d:"Atlas penceresi açıldığında Papalık Devleti, Ravenna'dan Roma çevresine uzanan bir toprak şeridine sahip dünyevi bir hükümdarlıktır (756'da Frank kralı Pepin'in bağışıyla doğmuştu). Ama papaların çoğu bu dönemde Roma soylularının çekişmeleriyle boğuşur ve sık sık Orvieto, Viterbo ya da Perugia'da ikamet eder — kurumun kendi başkentinde güvende olmadığı bir çağdır.",
  kaynak:"Treccani Enciclopedia dei Papi «Martino IV», https://www.treccani.it/enciclopedia/martino-iv_(Enciclopedia-dei-Papi)/ (19.12.2026 okundu). Kaynağın verdiği: 1281 (Martin IV Orvieto'da kutsandı, 23 Mart 1281; hiç Roma'ya yerleşmedi; papalar Orvieto/Perugia/Viterbo'yu tercih etti) [yalnız yıl teyitli; gün teyitsiz] · 30.12.2026: kaynakta gösterilen Treccani/akademik sayfa (Martino IV) tarandı; madde bir güne değil döneme ait, gün bulunamadı" },

{ kimlik:"m-007803","toprak":false,  devlet:"papalik", t:"1294-12-13", b:"Celestine V'in istifası — tarihte ilk gönüllü papalık istifası", tur:"olum", onem:4, dunya:2, kapsam:"ic", yer_id:"",
  etiket:["papalik","kriz","konu-siyasi","konu-kisiler"],
  d:"Sekiz aylık bir papalıktan sonra keşiş Pietro da Morrone (Celestine V), makamın idarî yükünü taşıyamayacağını söyleyip istifa etti — Benedict XVI'nın 2013'teki istifasına kadar tek örnek olarak kaldı. Yerine seçilen VIII. Boniface, halefinin dönüşünü engellemek için onu hapse attırdı; Celestine hapiste öldü.",
  kaynak:"Cambridge Medieval History vol. VII (Decline of Empire and Papacy), Cambridge UP 1932; archive.org in.ernet.dli.2015.179600, ch. I; Treccani Bonifacio VIII (Enciclopedia dei Papi) — okunan: 1294 (yıl; Celestinus V Temmuz-Aralık 1294, Bonifacio 23 Aralık 1294'te seçildi) · 30.12.2026 gün teyidi: DBI «Celestino V», https://www.treccani.it/enciclopedia/papa-celestino-v_(Dizionario-Biografico)/ : 13 Aralık 1294 feragat", yer_id:"Napoli" },

{ kimlik:"m-007905","toprak":false,  devlet:"papalik", t:"1302-11-18", b:"Unam Sanctam fermanı — papalık üstünlüğünün en sert ifadesi", tur:"din", onem:4, dunya:3, kapsam:"dis", yer_id:"Roma",
  etiket:["papalik","din","konu-din"],
  d:"VIII. Boniface, Fransa Kralı IV. Philip ile vergi ve yargı yetkisi çekişmesinin ortasında, ruhanî iktidarın dünyevî iktidarın üstünde olduğunu ilan eden fermanı yayımladı. Bu, papalığın siyasî krallara karşı en iddialı beyanıydı — ve bir yıl içinde tam tersi bir tokat yiyecekti.",
  kaynak:"Cambridge Medieval History vol. VII (Decline of Empire and Papacy), Cambridge UP 1932; archive.org in.ernet.dli.2015.179600 ch. XI s.~314; Treccani Enciclopedia dei Papi 'Bonifacio VIII' (treccani.it/enciclopedia/bonifacio-viii_(Enciclopedia-dei-Papi)/) — okunan: 18 Kasım 1302" },

{ kimlik:"m-007921","toprak":false,  devlet:"papalik", t:"1303-09-07", b:"Anagni Olayı — Fransız ajanlarının papayı tutuklaması", tur:"kriz", onem:5, dunya:4, kapsam:"dis", yer_id:"",
  etiket:["papalik","kriz","diplomasi","konu-siyasi","konu-diplomasi"],
  d:"IV. Philip'in adamları Guillaume de Nogaret önderliğinde Anagni'deki papalık sarayını bastı, VIII. Boniface'i üç gün tutsak tuttu. Papa kısa süre sonra öldü; olay, ortaçağ papalığının Fransa krallığı karşısındaki gücünün sonunu simgeler ve altı yıl içinde papalığın Avignon'a taşınmasının zeminini hazırlar.",
  kaynak:"Cambridge Medieval History vol. VII (Decline of Empire and Papacy), Cambridge UP 1932; archive.org in.ernet.dli.2015.179600 ch. I s.16; Treccani Enciclopedia dei Papi 'Bonifacio VIII' — okunan: 7 Eylül 1303", yer_kon:[41.735,13.152] },

{ kimlik:"m-007977","toprak":false,  devlet:"papalik", t:"1309-03-09", b:"Avignon Papalığı'nın başlaması", tur:"kurulus", onem:5, dunya:4, kapsam:"dis", yer_id:"",
  etiket:["papalik","kriz","konu-siyasi"],
  d:"V. Clement, papalık dairesini Roma'dan Fransa'nın güneyindeki Avignon'a taşıdı; papalar burada yaklaşık yetmiş yıl (\"Babil sürgünü\" olarak anılan dönem) Fransız krallarının etkisi altında yaşadı. Roma'nın dinî ve siyasî ağırlığı bu süre boyunca ciddi biçimde zayıfladı.",
  kaynak:"Encyclopaedia Britannica, 'Clement V': \"He arrived there on March 9, 1309\"", ic_not_kaynak:"(WebSearch ile alıntılandı)", yer_id:"Avignon" },

{ kimlik:"m-008409","toprak":false,  devlet:"papalik", t:"1348-01-01", b:"Kara Ölüm Avignon'u vurur", tur:"salgin", onem:3, dunya:3, kapsam:"ic", yer_id:"",
  etiket:["papalik","kriz","konu-siyasi","afet","afet-salgin"],
  d:"Veba Avignon'daki papalık sarayına ulaştı; Papa VI. Clement, salgının Yahudilere atfedilmesini kınayan ve onları koruyan bir ferman yayımladı — dönemin yaygın komplo teorisine karşı nadir bir resmî tavırdır. Şehir nüfusunun büyük bölümü öldü.",
  kaynak:"archive.org tam metin arama (FTS), Campbell, The Black Death and the men of learning (1931) [id blackdeathmenofl0000camp] — okunan: Guy de Chauliac: veba Avignon'da Ocak 1348'de göründü (yıl-ay) [yalnız yıl/ay teyitli; gün kaynakta okunmadı — atlas günü teyitsiz] · 30.12.2026: DBI/Enc. dei Papi «Clemente VI», Treccani «peste» arandı, gün bulunamadı", yer_id:"Avignon" },

{ kimlik:"m-008734","toprak":false,  devlet:"papalik", t:"1377-01-17", b:"Papalığın Roma'ya dönüşü", tur:"kurulus", onem:4, dunya:3, kapsam:"dis", yer_id:"Roma",
  etiket:["papalik","diplomasi","konu-siyasi","konu-diplomasi"],
  d:"XI. Gregory, büyük ölçüde Sienalı mistik Catherine'in ısrarlı çağrılarıyla papalık dairesini Avignon'dan Roma'ya geri taşıdı. Dönüş, papalığın Fransız vesayetinden çıkma girişimiydi — ama bir yıl sonra Batı Skizması patlak verecek ve papalık bu kez ikiye bölünecekti.",
  kaynak:"Treccani, Enciclopedia dei Papi, Gregorio XI, https://www.treccani.it/enciclopedia/gregorio-xi_(Enciclopedia-dei-Papi)/ — okunan: 17 gennaio 1377" },

{ kimlik:"m-008740","toprak":false,  devlet:"papalik", t:"1378-04-08", b:"VI. Urban'ın seçilmesi — Batı Skizması'nın fitili", tur:"kriz", onem:5, dunya:4, kapsam:"dis", yer_id:"Roma",
  etiket:["papalik","kriz","konu-siyasi"],
  d:"Roma halkının baskısı altında toplanan konklav, İtalyan Bartolomeo Prignano'yu VI. Urban adıyla papa seçti. Fransız kardinaller seçimin baskı altında yapıldığını ileri sürüp beş ay sonra Cenevreli Robert'i rakip papa (VII. Clement) ilan edecek, Katolik dünyası kırk yıl sürecek bir bölünmeye girecekti.",
  kaynak:"Encyclopaedia Britannica ('Western Schism', WebSearch ile alıntılandı) 8 Nisan diyor; Treccani, Dizionario Biografico degli Italiani 'URBANO VI, papa' ilk oylamayı 7 Nisan'a koyuyor: \"Nel primo scrutinio (7 aprile) il Collegio cardinalizio... elesse con tredici voti Prignano\" — 8 Nisan (yaygın kabul edilen ilan/tören günü) esas alındı, gün farkı AÇIKÇA not edildi", ic_not_kaynak:"(gövdesi WebFetch ile okundu)" },

{ kimlik:"m-008744","toprak":false,  devlet:"papalik", t:"1378-09-20", b:"Rakip papa VII. Clement'in seçilmesi — skizma resmileşir", tur:"bolunme", onem:4, dunya:4, kapsam:"dis", yer_id:"",
  etiket:["papalik","kriz","konu-siyasi"],
  d:"Fondi'de toplanan on üç kardinal, VI. Urban'ın seçimini geçersiz ilan edip Cenevreli Robert'i VII. Clement adıyla papa seçti; Clement kısa süre sonra Avignon'a yerleşti. Katolik Avrupa artık iki papaya bölünmüştü — İngiltere ve Kutsal Roma-Cermen İmparatorluğu Roma'yı, Fransa ve müttefikleri Avignon'u tanıyordu.",
  kaynak:"Treccani, Dizionario Biografico degli Italiani, 'CLEMENTE VII, antipapa': \"il 20 sett. 1378, nella cappella del castello dei Caetani, elessero all'unanimità papa Roberto di Ginevra\"", ic_not_kaynak:"(gövdesi WebFetch ile okundu)", yer_kon:[41.356,13.427] },

{ kimlik:"m-009324","toprak":false,  devlet:"papalik", t:"1417-11-11", b:"Martin V'in seçilmesi — Batı Skizması'nın sona ermesi", tur:"kurulus", onem:5, dunya:4, kapsam:"dis", yer_id:"",
  etiket:["papalik","diplomasi","konu-siyasi","konu-diplomasi"],
  d:"Konstanz Konsili, üç rakip papa iddiasını da geçersiz kılıp Oddone Colonna'yı Martin V adıyla tek papa seçti. Otuz dokuz yıllık bölünme sona erdi; Martin V birkaç yıl içinde papalık dairesini kesin olarak Roma'ya taşıyacaktı.",
  kaynak:"Treccani, Enciclopedia dei Papi, 'Martino V': \"Dopo la proclamazione della sede vacante, il 30 maggio 1417, Oddone fu eletto papa l'11 novembre 1417, all'ora decima\"", ic_not_kaynak:"(gövdesi WebFetch ile okundu)", yer_id:"Konstanz" },

{ kimlik:"m-009641","toprak":false,  devlet:"papalik", t:"1447-03-06", b:"V. Nicholas'ın seçilmesi — Rönesans papalığının başlangıcı", tur:"kultur", onem:4, dunya:3, kapsam:"ic", yer_id:"Roma",
  etiket:["papalik","kultur","bilim","konu-bilim","konu-kultur"],
  d:"Hümanist bir akademisyen olan Tommaso Parentucelli, papa seçilince Vatikan Kütüphanesi'nin çekirdeğini oluşturacak elyazması koleksiyonunu toplamaya başladı ve Roma'yı yeniden bir sanat-bilim merkezi olarak imar etti. Bu tarihten sonraki papalar, kilisenin siyasî otoritesi kadar Rönesans kültürünün de hamileri olacaktı.",
  kaynak:"Treccani, Enciclopedia dei Papi, Niccolo V, https://www.treccani.it/enciclopedia/niccolo-v_(Enciclopedia-dei-Papi)/ — okunan: 6 marzo 1447" },

{ kimlik:"m-010230","toprak":false,  devlet:"papalik", t:"1492-08-11", b:"VI. Alexander'ın (Borgia) papa seçilmesi", tur:"hukumdar", onem:4, dunya:2, kapsam:"ic", yer_id:"Roma",
  etiket:["papalik","hanedan","konu-hanedan"],
  d:"İspanyol kökenli Rodrigo Borgia'nın papalığı, kilisenin dünyevî iktidar kaygılarının hanedan çıkarlarıyla ne kadar iç içe geçebildiğinin en tartışmalı örneği oldu; oğlu Cesare Borgia'nın İtalya'da yürüttüğü fetih siyaseti, Machiavelli'nin \"Prens\"ine doğrudan ilham verecekti.",
  kaynak:"Treccani, Enciclopedia dei Papi, Alessandro VI, https://www.treccani.it/enciclopedia/alessandro-vi_(Enciclopedia-dei-Papi)/ — okunan: 11 agosto 1492" },

{ kimlik:"m-010405", devlet:"papalik", t:"1503-11-01", b:"II. Julius'un papa seçilmesi — 'Savaşçı Papa'", tur:"hukumdar", onem:4, dunya:2, kapsam:"dis", yer_id:"Roma",
  etiket:["papalik","askeri","konu-askeri","konu-hanedan"],
  d:"Giuliano della Rovere, bizzat zırh kuşanıp ordu sevk ederek Papalık Devleti'nin topraklarını genişletti; aynı zamanda Michelangelo ve Bramante'yi Vatikan'a çağırıp Rönesans sanatının en büyük himaye dönemini başlattı.",
  kaynak:"Treccani, Enciclopedia dei Papi, Giulio II, https://www.treccani.it/enciclopedia/giulio-ii_(Enciclopedia-dei-Papi)/ — okunan: 1 novembre 1503" },

{ kimlik:"m-010434","toprak":false,  devlet:"papalik", t:"1506-04-18", b:"Yeni Aziz Petrus Bazilikası'nın temelinin atılması", tur:"mimari", onem:3, dunya:3, kapsam:"ic", yer_id:"Roma",
  etiket:["papalik","mimari","kultur","imar","konu-kultur","konu-imar"],
  d:"II. Julius, Konstantin döneminden kalma eski bazilikayı yıktırıp yerine Bramante'nin tasarladığı devasa yeni yapının temelini attı. İnşaat yüz yirmi yıl sürecek, Michelangelo'nun kubbesiyle Hristiyanlığın en büyük mimari simgelerinden biri olacaktı — ve endülüjans satışlarıyla finansmanı, birkaç yıl sonra Luther'in tepkisini tetikleyen unsurlardan biri olacaktı.",
  kaynak:"Enciclopedia Italiana, \"Vaticano, Stato della Citta del\", Treccani https://www.treccani.it/enciclopedia/stato-della-citta-del-vaticano_(Enciclopedia-Italiana)/ ; DBI \"Bramante, Donato\" https://www.treccani.it/enciclopedia/donato-bramante_(Dizionario-Biografico)/ — okunan: 1506-04-18" },

{ kimlik:"m-010531","toprak":false,  devlet:"papalik", t:"1512-10-31", b:"Sistine Şapeli tavan freskinin açılışı", tur:"kultur", onem:4, dunya:3, kapsam:"ic", yer_id:"Roma",
  etiket:["papalik","kultur","kultur","konu-kultur"],
  d:"Michelangelo dört yıllık çalışmanın ardından şapel tavanındaki fresk döngüsünü tamamladı; Yaratılış sahneleri, Batı sanat tarihinin en çok tanınan imgeleri arasına girdi. Papa II. Julius eseri Azizler Yortusu arifesinde açtırdı.",
  kaynak:"archive.org tam metin arama (FTS), Vecchi, Michelangelo (1990) [id michelangelo0000vecc], kronoloji — okunan: 31 October 1512 tavan açıldı" },

{ kimlik:"m-010724","toprak":false,  devlet:"papalik", t:"1521-01-03", b:"Luther'in aforoz edilmesi (Decet Romanum Pontificem)", tur:"din", onem:4, dunya:4, ic_not_dunya:"KRON-DUNYA-BOLGE-1109: 5→4 — Reform'un çağ açan maddesi 1517-10-31 (5); aforoz onun devamı", kapsam:"dis", yer_id:"Roma",
  etiket:["papalik","din","reform","konu-din","konu-islahat"],
  d:"X. Leo, tezlerinden vazgeçmeyen Martin Luther'i kilise topluluğundan resmen dışladı. Kararın pratik sonucu sınırlıydı — Luther Almanya'da güçlü prenslerin korumasındaydı — ama sembolik olarak Katolik Avrupa'nın dinî birliğinin artık geri döndürülemez biçimde çatladığının ilanıydı.",
  kaynak:"archive.org tam metin arama (FTS), Ocker, Luther, Conflict, and Christendom (CUP 2018) [id lutherconflictch0000ocke] — okunan: Decet Romanum Pontificem, 3 January 1521" },

{ kimlik:"m-010839","toprak":false,  devlet:"papalik", t:"1527-05-06", b:"Roma'nın Yağmalanması", tur:"kriz", onem:5, dunya:4, kapsam:"dis", yer_id:"Roma",
  etiket:["papalik","askeri","kriz","konu-askeri","konu-siyasi"],
  d:"İmparator V. Karl'ın maaşı ödenmemiş İspanyol-Alman paralı askerleri Roma'ya girip şehri günlerce yağmaladı, binlerce kişiyi öldürdü; Papa VII. Clement Castel Sant'Angelo'ya sığınmak zorunda kaldı. Olay, Rönesans Roma'sının ihtişamının fiilen sona erdiği tarih olarak anılır ve papalığın İtalyan Savaşları'ndaki bağımsız siyasetinin sonunu getirdi.",
  kaynak:"Treccani, Dizionario di Storia, 'Sacco di Roma': \"L'attacco alla città, che mise a rischio la vita del pontefice, il quale si salvò rifugiandosi in Castel Sant'Angelo, iniziò il 6 maggio 1527\"", ic_not_kaynak:"(gövdesi WebFetch ile okundu)" },

{ kimlik:"m-011124","toprak":false,  devlet:"papalik", t:"1545-12-13", b:"Trent Konsili'nin açılması", tur:"din", onem:5, dunya:5, kapsam:"dis", yer_id:"",
  etiket:["papalik","din","reform","konu-din","konu-islahat"],
  d:"Katolik kilisesi, Reform karşısındaki doktriner ve kurumsal cevabını on sekiz yıl sürecek bu konsille şekillendirmeye başladı — Kutsal Kitap'ın yorum tekeli, ayin biçimi, ruhban eğitimi ve endülüjans uygulamaları burada yeniden tanımlandı. Konsil, Katolik Avrupa'nın sonraki üç yüzyıllık dinî çerçevesini kurdu.",
  kaynak:"Encyclopaedia Britannica, 'Council of Trent': \"opened on December 13, 1545, and closed on December 4, 1563, after twenty-five formal sessions\"; Treccani 'dicembre 1545' ay/yılını doğrudan fetch ile doğruladı", ic_not_kaynak:"(WebSearch ile alıntılandı)", yer_id:"Trento" },

{ kimlik:"m-011415","toprak":false,  devlet:"papalik", t:"1563-12-04", b:"Trent Konsili'nin kapanması", tur:"din", onem:4, dunya:4, kapsam:"dis", yer_id:"",
  etiket:["papalik","din","reform","konu-din","konu-islahat"],
  d:"Konsilin son oturumu Papa IV. Pius döneminde tamamlandı; kararları sonraki papalarca resmî kilise doktrini olarak onaylandı ve Karşı-Reform'un temel metni hâline geldi.",
  kaynak:"Treccani, 'Concilio di Trento': kapanışın \"4 dicembre 1563\" tarihinde \"proclamata\" edildiği belirtiliyor", ic_not_kaynak:"(gövdesi WebFetch ile okundu)", yer_id:"Trento" },

{ kimlik:"m-011954","toprak":false,  devlet:"papalik", t:"1600-02-17", b:"Giordano Bruno'nun yakılması", tur:"din", onem:3, dunya:3, kapsam:"ic", yer_id:"Roma",
  etiket:["papalik","din","bilim","konu-bilim","konu-din"],
  d:"Filozof ve eski Dominiken keşişi Bruno, evrenin sonsuz ve çok sayıda güneş sistemi barındırdığı görüşü dâhil bir dizi sapkınlık suçlamasıyla Roma Engizisyonu'nca Campo de' Fiori'de diri diri yakıldı. Vaka, kilisenin bilimsel-kozmolojik spekülasyona tahammülünün sınırlarının en sert örneği olarak anılır.",
  kaynak:"Treccani, Dizionario Biografico degli Italiani (DBI), Giordano Bruno, https://www.treccani.it/enciclopedia/giordano-bruno_(Dizionario-Biografico)/ — okunan: giovedì 17 febbraio 1600" },

{ kimlik:"m-012320","toprak":false,  devlet:"papalik", t:"1633-06-22", b:"Galileo Galilei'nin Roma Engizisyonu'nca mahkûm edilmesi", tur:"bilim", onem:4, dunya:4, kapsam:"ic", yer_id:"Roma",
  etiket:["papalik","bilim","din","konu-bilim","konu-din"],
  d:"Galileo, Güneş merkezli evren modelini savunduğu için \"şiddetle sapkınlıktan şüpheli\" bulundu, görüşlerinden vazgeçmeye ve ev hapsinde yaşamaya mahkûm edildi. Dava, kilisenin bilimsel otoriteyle ilişkisinin en çok anılan kırılma noktası oldu ve üç yüz elli yıl sonra (1992) Vatikan resmen özür diledi.",
  kaynak:"Treccani, 'Galileo Galilei': \"La mattina del 22 giugno 1633 fu condotto in una sala del convento di Santa Maria sopra Minerva a Roma e fu fatto inginocchiare durante la lettura della sentenza che lo condannava all'incarcerazione\"", ic_not_kaynak:"(gövdesi WebFetch ile okundu)" },

{ kimlik:"m-014333","toprak":true,  devlet:"papalik", t:"1798-02-15", b:"Roma Cumhuriyeti'nin ilanı — Papa VI. Pius'un sürgünü", tur:"isgal", onem:5, dunya:3, kapsam:"dis", yer_id:"Roma",
  etiket:["papalik","kriz","isgal","konu-askeri","konu-siyasi","konu-demografi"],
  d:"Fransız Devrim orduları Roma'ya girip Papalık Devleti'ni ilga edip Roma Cumhuriyeti'ni ilan etti; Papa VI. Pius Fransa'ya sürgüne gönderildi ve orada öldü. Papalığın dünyevî iktidarı ilk kez bu kadar doğrudan bir işgalle askıya alındı.",
  kaynak:"Treccani, Enciclopedia dei Papi, Pio VI, https://www.treccani.it/enciclopedia/pio-vi_(Enciclopedia-dei-Papi)/ — okunan: 10 febbraio 1798 Fransızlar Roma'ya girer; 15 febbraio cumhuriyet ilanı" },

{ kimlik:"m-014589","toprak":true,  devlet:"papalik", t:"1809-05-17", b:"Napolyon'un Papalık topraklarını ilhak etmesi", tur:"isgal", onem:5, dunya:3, kapsam:"dis", yer_id:"Roma",
  etiket:["papalik","isgal","kriz","konu-askeri","konu-siyasi"],
  d:"Napolyon, Papa VII. Pius'u aforoz etmesi üzerine Fransız kuvvetlerine papayı tutuklatıp 1814'e kadar hapsetti; Papalık toprakları doğrudan Fransız İmparatorluğu'na katıldı. Bu, papalığın kurumsal tarihindeki en uzun süreli tutsaklık dönemidir.",
  kaynak:"data/devletler.js `papalik` embedded kronoloji: \"TDV kapsamıyor — akademik kaynak: Ambrogio Caiani, 'To Kidnap a Pope', Yale UP 2021\" (bu dosyanın tarihi oradan alındı, ayrıca doğrulanmadı)" },

{ kimlik:"m-014737","toprak":true,  devlet:"papalik", t:"1814-05-24", b:"Papalık Devleti'nin restorasyonu", tur:"kurulus", onem:4, dunya:2, kapsam:"dis", yer_id:"Roma",
  etiket:["papalik","diplomasi","konu-siyasi","konu-diplomasi"],
  d:"Napolyon'un düşüşünün ardından Papa VII. Pius Roma'ya döndü ve Viyana Kongresi Papalık Devleti'ni büyük ölçüde eski sınırlarıyla yeniden kurdu.",
  kaynak:"Enciclopedia dei Papi, \"L'eta contemporanea\", Treccani https://www.treccani.it/enciclopedia/l-eta-contemporanea_(Enciclopedia-dei-Papi)/ — okunan: 1814-05-24" },

{ kimlik:"m-015457","toprak":false,  devlet:"papalik", t:"1848-11-24", b:"Papa IX. Pius'un Roma'dan Gaeta'ya kaçışı", tur:"kriz", onem:4, dunya:3, kapsam:"ic", yer_id:"Roma",
  etiket:["papalik","kriz","isyan","konu-siyasi","konu-isyan"],
  d:"1848 devrimleri Roma'ya sıçrayınca ve başbakanı Pellegrino Rossi suikaste kurban gidince Papa, kılık değiştirip Napoli Krallığı topraklarındaki Gaeta'ya kaçtı. Kısa süre sonra Roma'da cumhuriyet ilan edilecekti.",
  kaynak:"Dizionario Biografico degli Italiani, \"Pio IX\", Treccani https://www.treccani.it/enciclopedia/pio-ix-papa-beato_(Dizionario-Biografico)/ — okunan: 1848-11-24" },

{ kimlik:"m-015468","toprak":true,  devlet:"papalik", t:"1849-02-09", b:"Roma Cumhuriyeti'nin ilanı (Mazzini)", tur:"kurulus", onem:4, dunya:3, kapsam:"ic", yer_id:"Roma",
  etiket:["papalik","milliyetcilik","isyan","konu-siyasi","konu-isyan"],
  d:"Giuseppe Mazzini önderliğinde, Papa'nın yokluğunda demokratik bir cumhuriyet ilan edildi; Giuseppe Garibaldi şehrin savunmasını üstlendi. Kısa ömürlü cumhuriyet, İtalyan milliyetçi hareketinin ilk somut devlet deneyimlerinden biri oldu.",
  kaynak:"Treccani, Enciclopedia Italiana on line, Pio IX, https://www.treccani.it/enciclopedia/pio-ix-papa/ — okunan: 9 febbr. 1849 cumhuriyet ilan edildi" },

{ kimlik:"m-015482","toprak":true,  devlet:"papalik", t:"1849-07-03", b:"Fransız müdahalesiyle Roma Cumhuriyeti'nin sonu", tur:"son", onem:4, dunya:3, kapsam:"dis", yer_id:"Roma",
  etiket:["papalik","askeri","konu-askeri","konu-siyasi"],
  d:"Fransa Cumhurbaşkanı Louis-Napolyon Bonapart'ın gönderdiği kuvvetler, Katolik oy tabanını gözeterek Roma Cumhuriyeti'ni bastırdı ve Papa'nın dönüşünü sağladı; Fransız garnizonu 1870'e kadar Roma'da kalıp Papalık Devleti'nin fiilî güvencesi oldu.",
  kaynak:"Enciclopedia Italiana, \"Romana, Repubblica\", Treccani https://www.treccani.it/enciclopedia/repubblica-romana_(Enciclopedia-Italiana)/ — okunan: 1849-07-03" },

{ kimlik:"m-015953","toprak":false,  devlet:"papalik", t:"1870-07-18", b:"Papalık Yanılmazlığı dogmasının ilanı", tur:"din", onem:4, dunya:3, kapsam:"ic", yer_id:"Roma",
  etiket:["papalik","din","konu-din"],
  d:"I. Vatikan Konsili, papanın resmî sıfatla (ex cathedra) inanç ve ahlâk konularında yanılmaz olduğunu dogma hâline getirdi — tam da İtalyan birlik kuvvetlerinin Roma kapılarına dayandığı haftalarda. Konsil, Fransız-Prusya Savaşı'nın patlak vermesiyle yarıda kesildi.",
  kaynak:"archive.org tam metin arama (FTS), Vatican I Session 4 of 18 July 1870, Pastor aeternus (Tanner, Decrees atıfları; ör. 'Consolidation of Roman Primacy...' makalesi, 'Primacy of the Pope...') — okunan: 18 July 1870" },

{ kimlik:"m-015961","toprak":true,  devletler:["papalik","italya"], t:"1870-09-20", b:"Roma'nın işgali — Papalık Devleti'nin dünyevî iktidarının sonu", tur:"son", onem:5, dunya:5, kapsam:"dis", yer_id:"Roma",
  etiket:["papalik","isgal","milliyetcilik","konu-askeri","konu-siyasi"],
  d:"Fransa'nın Sedan'da yenilip Roma garnizonunu çekmesinden bir ay sonra İtalyan Krallığı orduları Porta Pia'dan gedik açıp şehre girdi; Papa IX. Pius direnmeyip kendini \"Vatikan mahpusu\" ilan etti. On bir yüzyıllık Papalık Devleti'nin dünyevî hükümranlığı sona erdi ve İtalyan birleşmesi fiilen tamamlandı — Roma sorunu ancak 1929 Laterano Antlaşmaları'yla çözülecekti.",
  kaynak:"Treccani, Dizionario di Storia, 'Questione romana': \"Il 20 sett. 1870 le truppe italiane entrarono a Roma\"", ic_not_kaynak:"(gövdesi WebFetch ile okundu) | tarih data/devletler.js `papalik` (t:) ve `italya` embedded kronolojisiyle birebir uyumlu" },

{ kimlik:"m-015985","toprak":false,  devlet:"italya", t:"1871-05-13", b:"Garanti Kanunu — Papa'nın statüsünün tek taraflı düzenlenmesi", tur:"kanun", onem:3, dunya:2, kapsam:"ic", yer_id:"Roma",
  etiket:["papalik","idari","konu-idari","konu-hukuk"],
  d:"İtalyan parlamentosu, Papa'ya kişisel dokunulmazlık ve Vatikan'ı yönetme hakkı tanıyan ama egemenlik iddiasını tanımayan bir kanun çıkardı. Papalık kanunu tek taraflı ve dayatma sayıp reddetti; anlaşmazlık altmış yıl sürecekti.",
  kaynak:"archive.org tam metin arama (FTS), Cardinale, The Holy See and the international order (1976) [id holyseeinternati0000card] — okunan: Law of Guarantees, 13 May 1871" },

// ══════════════════════════════════════════════════════════════════
// II. NAPOLİ KRALLIĞI / İKİ SİCİLYA (Napoli · Palermo · Messina · Otranto)
// ══════════════════════════════════════════════════════════════════

{ kimlik:"m-007675","toprak":true,  devlet:"napoli", t:"1282-03-30", b:"Sicilya Akşamı — eski Sicilya Krallığı'nın ikiye bölünmesi", tur:"isyan", onem:5, dunya:5, kapsam:"dis", yer_id:"Palermo",
  etiket:["napoli","isyan","toprak-kayip","konu-askeri","konu-isyan"],
  d:"Palermo'da akşam ayini çanları çalarken patlak veren halk ayaklanması, adadaki Fransız Anjou garnizonunu birkaç hafta içinde katletti; Sicilyalılar tacı Aragon Kralı III. Peter'e teklif etti. İsyan, eski Sicilya Krallığı'nı kalıcı biçimde ikiye böldü: ada Aragon hanedanına geçti, Napoli merkezli anakara Anjou hanedanında kaldı — Akdeniz güç dengesini Aragon lehine değiştiren epokal bir kırılmadır.",
  kaynak:"Encyclopaedia Britannica, 'Sicilian Vespers': \"a riot that took place in a church outside Palermo at the hour of vespers on Easter Monday, March 30, 1282 ... The people of Palermo followed suit and massacred 2,000 French inhabitants of the city the night of March 30-31\"", ic_not_kaynak:"(WebSearch ile alıntılandı) | tarih data/devletler.js `napoli` embedded kronolojisiyle birebir uyumlu" },

{ kimlik:"m-007678","toprak":true,  devlet:"napoli", t:"1282-08-30", b:"III. Peter'ın Sicilya'ya çıkıp taç giymesi", tur:"hukumdar", onem:4, dunya:3, kapsam:"dis", yer_id:"Palermo",
  etiket:["napoli","hanedan","konu-hanedan"],
  d:"Aragon Kralı III. Peter, Sicilyalıların çağrısı üzerine adaya çıkıp Palermo'da kral ilan edildi; bu, İber yarımadasındaki bir hanedanın İtalya'da kalıcı bir taç kazandığı ilk büyük örnektir ve iki yüzyıl sürecek Aragon-İspanyol İtalya siyasetinin başlangıcıdır.",
  kaynak:"archive.org tam metin arama (FTS), Runciman, The Sicilian Vespers (CUP 1958) [id sicilianvespersh0000runc_r2x9] — okunan: 30 August 1282 Aragon ordusu Trapani'ye çıktı" },

{ kimlik:"m-007903","toprak":true,  devlet:"napoli", t:"1302-08-31", b:"Caltabellotta Antlaşması — bölünmenin resmileşmesi", tur:"antlasma", onem:4, dunya:4, kapsam:"dis", yer_id:"",
  etiket:["napoli","antlasma","toprak-kayip","konu-askeri","konu-diplomasi"],
  d:"Yirmi yıllık savaşın ardından imzalanan antlaşma, Sicilya Akşamı'nın fiilî bölünmesini hukuken tescil etti: ada (\"Trinacria Krallığı\") Aragon hanedanına, anakaradaki Napoli Krallığı Anjou hanedanına bırakıldı. İki ayrı Sicilya tacı fikri buradan doğdu ve bir buçuk asır sonra Alfonso V'in birleştirmesine kadar sürdü.",
  kaynak:"Treccani, Enciclopedia Italiana on line, caltabellotta, https://www.treccani.it/enciclopedia/caltabellotta/ — okunan: 1302 · 30.12.2026 gün teyidi: Enc. Italiana «Caltabellotta», https://www.treccani.it/enciclopedia/caltabellotta_(Enciclopedia-Italiana)/ : barış 31 Ağustos 1302", yer_kon:[37.577,13.216] },

{ kimlik:"m-009595","toprak":true,  devlet:"napoli", t:"1442-06-02", b:"Alfonso V'in Napoli'yi fethedip iki tacı birleştirmesi", tur:"toprak-kazanc", onem:5, dunya:3, kapsam:"dis", yer_id:"Napoli",
  etiket:["napoli","hanedan","toprak-kazanc","konu-askeri","konu-hanedan"],
  d:"Aragon Kralı Alfonso V, uzun bir kuşatmanın ardından Napoli'yi ele geçirip Anjou hanedanına son verdi; Sicilya Akşamı'ndan bir buçuk asır sonra ada ve anakara ilk kez tek bir hükümdarın elinde birleşti.",
  kaynak:"Treccani, Dizionario Biografico degli Italiani (DBI), Alfonso V d'Aragona, https://www.treccani.it/enciclopedia/alfonso-v-d-aragona-re-di-sicilia-re-di-napoli_(Dizionario-Biografico)/ — okunan: 2 giugno 1442" },

{ kimlik:"m-009799","toprak":true,  devlet:"napoli", t:"1458-06-27", b:"Alfonso'nun ölümü — Napoli ile Aragon'un yeniden ayrılması", tur:"bolunme", onem:4, dunya:2, kapsam:"ic", yer_id:"Napoli",
  etiket:["napoli","hanedan","konu-siyasi","konu-kisiler","konu-hanedan"],
  d:"Alfonso'nun ölümüyle Aragon tacı kardeşine, Napoli ise gayrimeşru oğlu Ferrante'ye kaldı; birleşme kısa ömürlü oldu ve iki taç tekrar ayrıldı — ancak 1504'te İspanyol tacı altında kalıcı olarak birleşecekti.",
  kaynak:"Treccani, Dizionario Biografico degli Italiani (DBI), Alfonso V d'Aragona (aynı madde) — okunan: 27 giugno 1458" },

{ kimlik:"m-010089","toprak":true,  devlet:"napoli", t:"1480-08-11", b:"Otranto'nun Osmanlı çıkarmasıyla işgali", tur:"isgal", onem:5, dunya:4, kapsam:"dis", yer_id:"Otranto",
  etiket:["napoli","isgal","askeri","konu-askeri"],
  d:"Gedik Ahmed Paşa komutasındaki Osmanlı donanması Otranto'ya çıkarma yaptı, şehri top ateşiyle, savaşarak ele geçirdi — Osmanlı kuvvetlerinin İtalyan anakarasına ayak bastığı tek örnektir. İşgal, Napoli Krallığı'nı ve Papalık'ı derin bir paniğe sürükledi; II. Mehmed'in ölümü (1481) üzerine Osmanlı garnizonu geri çekildi.", ic_not_d:"A2 §4b: 'kısa süreli bir katliamın ardından' TDV otranto-seferi ile uyuşmuyordu · eski kaynak: data/devletler.js `napoli` embedded kronoloji (TDV `napoli` maddesinden alınmış): \"Otranto, Osmanlı çıkarmasıyla kısa süreliğine işgal edildi (1481'de geri alındı)\" · eski ifade: şehri kısa süreli bir katliamın ardından ele geçirdi",
  kaynak:"otranto-seferi (TDV): hisar toplarla zaptedildi, direnen ileri gelenlerin bir kısmı idam edildi; ölü sayısının abartıldığı kaydedilir" },

{ kimlik:"m-010108","toprak":true,  devlet:"napoli", t:"1481-09-10", b:"Otranto'nun geri alınması", tur:"toprak-kazanc", onem:4, dunya:3, kapsam:"dis", yer_id:"Otranto",
  etiket:["napoli","askeri","toprak-kazanc","konu-askeri"],
  d:"II. Mehmed'in ölümünün ardından Osmanlı garnizonu tahliye olunca, Napoli Kralı I. Ferrante'nin oğlu Calabria Dükü Alfonso komutasındaki kuvvetler şehri geri aldı; bir yıllık işgal İtalya'nın hafızasında derin iz bıraktı.", ic_not_d:"eski kaynak: bulunamadı — gün YAKLAŞIK, standart akademik konsensüs; data/devletler.js embedded notundaki \"1481'de geri alındı\" ile uyumlu, gün ayrıca doğrulanmadı",
  kaynak:"bayezid-ii (TDV): Türk garnizonu Napoli kuvvetlerine teslim oldu (10 Eylül 1481) — gün DOĞRULANDI · otranto-seferi" },

{ kimlik:"m-010267","toprak":true,  devlet:"napoli", t:"1495-02-22", b:"Charles VIII'in Napoli'ye girmesi — İtalyan Savaşları'nın açılışı", tur:"isgal", onem:5, dunya:5, kapsam:"dis", yer_id:"Napoli",
  etiket:["napoli","isgal","askeri","konu-askeri"],
  d:"Fransa Kralı VIII. Charles, Napoli tahtı üzerindeki Anjou iddiasını öne sürerek İtalya'yı boydan boya geçip Napoli'ye girdi ve kendini kral ilan etti. Girişi kısa sürdü — bir İtalyan Ligi bir yıl içinde onu geri çekilmeye zorladı — ama olay, altmış beş yıl sürecek İtalyan Savaşları'nı başlattı ve İtalya'yı Fransız-İspanyol-Habsburg rekabetinin savaş alanına çevirdi.",
  kaynak:"Encyclopaedia Britannica, 'Charles VIII': \"Charles entered Naples in triumph on Feb. 22, 1495, and was crowned there on May 12\"", ic_not_kaynak:"(WebSearch ile alıntılandı)" },

{ kimlik:"m-010271","toprak":false,  devlet:"napoli", t:"1495-07-06", b:"Fornovo Savaşı — İtalyan Ligi'nin Fransızları geri püskürtmesi", tur:"savas", onem:4, dunya:3, kapsam:"dis", yer_id:"",
  etiket:["napoli","askeri","konu-askeri"],
  d:"Venedik, Milano, Papalık, İspanya ve İmparator'un oluşturduğu İtalyan Ligi, Napoli'den çekilen Fransız ordusunu Fornovo'da karşıladı; savaş taktik olarak berabere bitse de Fransızların İtalya'dan çıkışını hızlandırdı.",
  kaynak:"archive.org tam metin arama (FTS), Camesasca, Mantegna (1992) [id mantegna0000came] + Treccani Enc.It. fornovo-di-taro — okunan: 6 July 1495", yer_kon:[44.693,10.1] },

{ kimlik:"m-010406","toprak":true,  devlet:"napoli", t:"1503-12-28", b:"Garigliano Savaşı — İspanya'nın Napoli'yi kesin ele geçirmesi", tur:"savas", onem:4, dunya:4, kapsam:"dis", yer_id:"",
  etiket:["napoli","askeri","toprak-kayip","konu-askeri"],
  d:"İspanyol komutan Gonzalo Fernández de Córdoba, Fransız kuvvetlerini Garigliano nehri kıyısında kesin biçimde yenerek Napoli üzerindeki Fransız iddiasına son verdi. Krallık bundan sonra iki yüzyıl boyunca İspanyol tacına bağlı bir vicekrallık olarak yönetilecekti.",
  kaynak:"Dizionario Biografico degli Italiani, \"Colonna, Fabrizio\", Treccani https://www.treccani.it/enciclopedia/fabrizio-colonna_(Dizionario-Biografico)/ ; DBI \"Medici, Piero de'\" https://www.treccani.it/enciclopedia/piero-de-medici_res-18265fb6-dcdf-11df-9ef0-d5ce3506d72e_(Dizionario-Biografico)/ — okunan: 1503-12-28 · 30.12.2026 gün teyidi: Treccani on line «Fernández de Córdoba, Gonzalo», https://www.treccani.it/enciclopedia/fernandez-de-cordoba-gonzalo-detto-il-gran-capitano ve DBI «Medici, Piero de'» : Garigliano 28 Aralık 1503 [atlas günü 1503-12-29 → 1503-12-28]", yer_kon:[41.246,13.813] },

{ kimlik:"m-010410","toprak":true,  devlet:"napoli", t:"1504-01-01", b:"Napoli'nin İspanyol vicekrallığına dönüşmesi", tur:"idari", onem:4, dunya:3, kapsam:"ic", yer_id:"Napoli",
  etiket:["napoli","idari","konu-idari"],
  d:"Aragon Kralı II. Ferdinand, Napoli'yi doğrudan İspanyol tacına bağlı bir vicekrallık statüsüne aldı; kendi kralı olan bağımsız Napoli dönemi burada sona erdi ve iki asır sürecek İspanyol valilikleri dönemi başladı.",
  kaynak:"Treccani Enciclopedia Italiana «Napoli», https://www.treccani.it/enciclopedia/napoli_(Enciclopedia-Italiana)/ (19.12.2026 okundu). Kaynağın verdiği: 14 Mayıs 1503 (Gonzalo de Córdoba Napoli'yi tuttu, şehir İspanyol eyaleti oldu); madde 1504 [tarih çelişkili; atlas günü değiştirilmedi, bkz. CELISKI-DEFTERI]" },

{ kimlik:"m-012483","toprak":false,  devlet:"napoli", t:"1647-07-07", b:"Masaniello İsyanı — Napoli'de halk ayaklanması", tur:"isyan", onem:4, dunya:2, kapsam:"ic", yer_id:"Napoli",
  etiket:["napoli","isyan","sosyal","konu-isyan","konu-sosyal"],
  d:"Balık satıcısı Tommaso Aniello (Masaniello), ağırlaşan meyve vergisine karşı Napoli halkını ayaklandırıp birkaç gün için şehrin fiilî yöneticisi oldu. İsyan bastırıldı ama İspanyol yönetiminin vergi siyasetine karşı biriken öfkenin gücünü gösterdi.",
  kaynak:"Treccani, Enciclopedia Italiana on line, Masaniello, https://www.treccani.it/enciclopedia/masaniello/ — okunan: 7 luglio 1647" },

{ kimlik:"m-012573","toprak":false,  devlet:"napoli", t:"1656-01-01", b:"Napoli vebası", tur:"salgin", onem:3, dunya:2, kapsam:"ic", yer_id:"Napoli",
  etiket:["napoli","kriz","konu-siyasi","afet","afet-salgin"],
  d:"Avrupa'nın en kalabalık şehirlerinden biri olan Napoli'de patlak veren veba salgını, nüfusun önemli bir bölümünü yok etti; şehrin demografik ve iktisadî ağırlığı yüzyıl sonuna kadar toparlanamadı.",
  kaynak:"Enciclopedia Italiana, \"Napoli\", Treccani https://www.treccani.it/enciclopedia/napoli_(Enciclopedia-Italiana)/ — okunan: 1656" },

{ kimlik:"m-013206","toprak":true,  devlet:"napoli", t:"1713-04-11", b:"Utrecht Antlaşması — Napoli'nin Avusturya'ya geçmesi", tur:"antlasma", onem:4, dunya:3, kapsam:"dis", yer_id:"",
  etiket:["napoli","antlasma","toprak-kayip","konu-askeri","konu-diplomasi"],
  d:"İspanyol Veraset Savaşı'nı sonlandıran antlaşmalar zinciri, Napoli Krallığı'nı İspanyol Habsburglarından Avusturya Habsburglarına devretti; İspanyol vicekrallığı dönemi burada sona erdi.",
  kaynak:"Treccani, Enciclopedia Italiana on line, Utrecht, https://www.treccani.it/enciclopedia/utrecht/ — okunan: 11 aprile 1713 (Fransa; Savoy, İngiltere vb. ile)", yer_id:"Utrecht" },

{ kimlik:"m-013452","toprak":true,  devlet:"napoli", t:"1734-05-25", b:"Bitonto Muharebesi — Bourbon Napoli Krallığı'nın kuruluşu", tur:"kurulus", onem:5, dunya:3, kapsam:"dis", yer_id:"",
  etiket:["napoli","askeri","hanedan","konu-askeri","konu-siyasi","konu-hanedan"],
  d:"İspanyol Bourbon prensi Carlos, Bitonto'da Avusturya kuvvetlerini yenip Napoli'yi ele geçirdi; krallık böylece bir asır aradan sonra yeniden bağımsız bir taç olarak kuruldu ve Bourbon hanedanının Güney İtalya'daki iki asırlık hâkimiyeti başladı.",
  kaynak:"TDV İslâm Ansiklopedisi, «napoli» (islamansiklopedisi.org.tr/napoli) [yalnız yıl teyitli; gün teyitsiz] · 30.12.2026: ÇELİŞKİ: DBI «Carlo di Borbone» 24 Mayıs, Enc. Italiana «Borbone» 25 Mayıs 1734; gün değiştirilmedi arandı, gün bulunamadı", yer_kon:[41.107,16.69] },

{ kimlik:"m-013469","toprak":false,  devlet:"napoli", t:"1735-07-03", b:"Carlos'un Napoli ve Sicilya kralı olarak taç giymesi", tur:"hukumdar", onem:3, dunya:2, kapsam:"ic", yer_id:"Palermo",
  etiket:["napoli","hanedan","konu-hanedan"],
  d:"Carlos, Bitonto zaferinin ardından Palermo Katedrali'nde resmen Napoli ve Sicilya kralı ilan edildi; bu, Bourbon hanedanının İtalya'daki uzun saltanatının başlangıç töreniydi.",
  kaynak:"Treccani, DBI, Carlo di Borbone, https://www.treccani.it/enciclopedia/carlo-di-borbone-re-di-napoli-e-di-sicilia_(Dizionario-Biografico)/ — okunan: 3 luglio 1735 Palermo katedralinde Napoli ve Sicilya kralı olarak taç giydi" },

{ kimlik:"m-014367","toprak":true,  devlet:"napoli", t:"1799-01-23", b:"Parthenopean Cumhuriyeti'nin ilanı", tur:"kurulus", onem:4, dunya:2, kapsam:"ic", yer_id:"Napoli",
  etiket:["napoli","milliyetcilik","kriz","konu-siyasi"],
  d:"Fransız Devrim orduları Napoli'ye girince Bourbon kralı Sicilya'ya kaçtı, yerel cumhuriyetçiler Fransız desteğiyle kısa ömürlü Parthenopean Cumhuriyeti'ni ilan etti. Cumhuriyet beş ay bile sürmedi ama İtalyan siyasî tarihinde ilk cumhuriyetçi deneylerden biri olarak anıldı.",
  kaynak:"Enciclopedia Italiana, \"Napoletana, Repubblica\", Treccani https://www.treccani.it/enciclopedia/repubblica-napoletana_(Enciclopedia-Italiana)/ — okunan: 1799-01-23" },

{ kimlik:"m-014380","toprak":true,  devlet:"napoli", t:"1799-06-13", b:"Kardinal Ruffo'nun Napoli'yi geri alması", tur:"son", onem:4, dunya:2, kapsam:"ic", yer_id:"Napoli",
  etiket:["napoli","askeri","din","konu-askeri","konu-siyasi","konu-din"],
  d:"Kardinal Fabrizio Ruffo'nun topladığı köylü milisi (Sanfedisti — \"kutsal iman ordusu\"), Parthenopean Cumhuriyeti'ni bastırıp Bourbon hanedanının dönüşünü sağladı; cumhuriyetçilere yönelik kanlı bir infaz dalgası izledi.",
  kaynak:"Treccani, DBI, Fabrizio Ruffo, https://www.treccani.it/enciclopedia/fabrizio-ruffo_(Dizionario-Biografico)/ — okunan: 13 giugno 1799 Napoli'ye saldırı" },

{ kimlik:"m-014518","toprak":true,  devlet:"napoli", t:"1806-03-30", b:"Joseph Bonaparte Napoli kralı oldu", tur:"hukumdar", onem:4, dunya:3, kapsam:"dis", yer_id:"Napoli",
  etiket:["napoli","isgal","hanedan","konu-askeri","konu-hanedan"],
  d:"1806 başında Napolyon'un ordusu krallığı işgal edince Bourbon hanedanı Sicilya'ya sürüldü; Napolyon önce ağabeyi Joseph Bonaparte'ı, sonra kız kardeşinin kocası Joachim Murat'ı Napoli tahtına oturttu. Krallık böylece bir Fransız vasal devletine dönüştü.",
  kaynak:"Jean Tulard, 'Bonaparte, Joseph', Fondation Napoléon (Dictionnaire Napoléon, 1999), https://www.napoleon.org/en/history-of-the-two-empires/biographies/bonaparte-joseph/ · Dizionario Biografico degli Italiani, 'Bonaparte, Giuseppe' (Treccani), https://www.treccani.it/enciclopedia/giuseppe-bonaparte-re-di-napoli_(Dizionario-Biografico)/ (19.12.2026 okundu). Kaynağın verdiği: Napolyon'un tacı 31 Mart 1806 (Tulard); Joseph 15 Şubat'ta Napoli'ye girdi, krallığa ilanı haberi 11 Mart'ta ulaştı (DBI) [tarih çelişkili; atlas günü değiştirilmedi, bkz. CELISKI-DEFTERI]", ic_not:"17.12 EMRELIC K5-KALAN [celiski]: 30 Mart 1806 işgal günü değil: DBI'ye göre ordu Ocak 1806'da sınırı geçti, Joseph 15 Şubat'ta Napoli'ye girdi; Tulard tacı 31 Mart 1806'ya koyuyor. Enciclopedia Italiana (1933) 30 Mart'tan itibaren yönettiğini yazıyor; yani 30 Mart krallık tarihi. [k2: J. Tulard, Dictionnaire Napoléon, 1999, II, s. 85-86, https://www.napoleon.org/en/history-of-the-two-empires/biographies/bonaparte-joseph/] | 17.12 P6: başlık «Napolyon'un Napoli'yi işgal etmesi» → «Joseph Bonaparte Napoli kralı oldu» (gün aynı). 30 Mart krallık tarihidir: Enciclopedia Italiana (1933) ve Tulard (31 Mart); işgal Ocak-15 Şubat 1806 (DBI, Scirocco)" },

{ kimlik:"m-014772","toprak":true,  devlet:"napoli", t:"1815-05-20", b:"Joachim Murat'ın yenilgisi — Napolyoncu Napoli'nin sonu", tur:"son", onem:4, dunya:2, kapsam:"dis", yer_id:"",
  etiket:["napoli","askeri","konu-askeri","konu-siyasi"],
  d:"Napolyon'un Elba'dan dönüşüyle cesaretlenen Murat, İtalya'yı birleştirme umuduyla Avusturya'ya savaş açtı ama yenildi; Napolyoncu Napoli Krallığı sona erdi ve Bourbon hanedanı tahta döndü. Murat birkaç ay sonra geri dönüş girişiminde yakalanıp idam edildi.",
  kaynak:"bulunamadı (19.12.2026 arandı; eski kayıt yalnız atlas dosyasını gösteriyordu, o dayanak sayılmaz)", yer_kon:[43.209,13.284] },

{ kimlik:"m-014806","toprak":true,  devlet:"napoli", t:"1816-12-08", b:"İki Sicilya Krallığı'nın resmen kurulması", tur:"kurulus", onem:4, dunya:2, kapsam:"ic", yer_id:"Napoli",
  etiket:["napoli","idari","konu-siyasi","konu-idari"],
  d:"Bourbon Kralı I. Ferdinand, Napoli ve Sicilya taçlarını tek bir hukukî varlık olan \"İki Sicilya Krallığı\"nda birleştirdi; iki ayrı kurumsal miras (biri anakara, biri ada) böylece resmen tek devlete dönüştü.",
  kaynak:"archive.org tam metin arama (FTS), Gregory, Sicily: the insecure base (1988) [id sicilyinsecureba0000greg] — okunan: 8 December 1816 Napoli ve Sicilya krallığı birleşti ilan" },

{ kimlik:"m-014854","toprak":false,  devlet:"napoli", t:"1820-07-02", b:"Carbonari İsyanı — anayasa talebiyle ayaklanma", tur:"isyan", onem:4, dunya:2, kapsam:"ic", yer_id:"Napoli",
  etiket:["napoli","isyan","anayasa","konu-isyan","konu-islahat","konu-hukuk"],
  d:"Gizli Carbonari örgütünün öncülüğünde subaylar ayaklanıp Kral I. Ferdinand'a İspanyol tipi bir anayasa kabul ettirdi; İtalyan milliyetçi-anayasacı hareketinin ilk büyük gövde gösterisiydi ve kısa sürecekti.",
  kaynak:"Treccani, Dizionario Biografico degli Italiani (DBI), Carlo Alberto, https://www.treccani.it/enciclopedia/carlo-alberto-re-di-sardegna_(Dizionario-Biografico)/ — okunan: 2 luglio 1820 Napoli'de alaylar ayaklandı; 13 luglio anayasa" },

{ kimlik:"m-014879","toprak":false,  devlet:"napoli", t:"1821-03-07", b:"Avusturya müdahalesiyle anayasanın iptali", tur:"savas", onem:4, dunya:3, kapsam:"dis", yer_id:"",
  etiket:["napoli","askeri","anayasa","konu-askeri","konu-islahat","konu-hukuk"],
  d:"Kutsal İttifak adına harekete geçen Avusturya orduları, Rieti-Antrodoco'da anayasacı kuvvetleri yenip anayasayı iptal ettirdi; Metternich sisteminin İtalya'daki liberal hareketleri bastırma kararlılığının ilk somut örneğiydi.",
  kaynak:"archive.org tam metin arama (FTS), Goodman?, The Unification of Italy (1986) [id unificationofita0000gooc] — okunan: Rieti savaşı 7 March 1821 (Avusturya; anayasa sonrası) · 30.12.2026 gün teyidi: DBI «Pepe, Guglielmo», https://www.treccani.it/enciclopedia/guglielmo-pepe_(Dizionario-Biografico)/ : Rieti taarruzu 7 Mart 1821", yer_kon:[42.404,12.863] },

{ kimlik:"m-015694","toprak":false,  devlet:"napoli", t:"1860-05-11", b:"Garibaldi'nin Bin'i Marsala'ya çıkar", tur:"isgal", onem:5, dunya:4, ic_not_dunya:"KRON-DUNYA-BOLGE-1109: 5→4 — İtalyan birliği için çağ açan madde 1861-03-17 (5); sefer adımları 4", kapsam:"dis", yer_id:"",
  etiket:["napoli","milliyetcilik","askeri","konu-askeri","konu-siyasi"],
  d:"Giuseppe Garibaldi, Cenova'dan yola çıkan yaklaşık bin gönüllü kızıl gömlekliyle Sicilya'nın batı kıyısındaki Marsala'ya çıkarma yaptı; bu küçük sefer, İki Sicilya Krallığı'nı birkaç ay içinde çökertip İtalyan birleşmesini geri döndürülemez hâle getirecekti — Risorgimento'nun en simgesel askeri harekâtıdır.", ic_not_d:"Marsala yerleşim veri tabanında kayıtlı değil.",
  kaynak:"Treccani, Dizionario di Storia, 'Spedizione dei Mille': \"sbarcarono a Marsala l'11 maggio 1860\"", ic_not_kaynak:"(gövdesi WebFetch ile okundu)", yer_kon:[37.799,12.436] },

{ kimlik:"m-015695","toprak":false,  devlet:"napoli", t:"1860-05-15", b:"Calatafimi Savaşı — Bin'in ilk zaferi", tur:"savas", onem:4, dunya:3, kapsam:"dis", yer_id:"",
  etiket:["napoli","askeri","milliyetcilik","konu-askeri","konu-siyasi"],
  d:"Sayıca çok üstün Bourbon kuvvetlerine karşı Garibaldi'nin gönüllüleri Calatafimi'de ilk zaferini kazandı; \"Burada ya İtalya'yı yaratırız ya ölürüz\" sözü bu savaşa atfedilir ve sefer boyunca moral kaynağı oldu.",
  kaynak:"Treccani, Dizionario di Storia, 'Spedizione dei Mille': \"Il giorno dopo le truppe borboniche erano battute in un durissimo scontro a Calatafimi\" (14 Mayıs Salemi diktatörlük ilanının ertesi günü, yani 15 Mayıs)", ic_not_kaynak:"(gövdesi WebFetch ile okundu)", yer_kon:[37.914,12.861] },

{ kimlik:"m-015696","toprak":true,  devlet:"napoli", t:"1860-05-27", b:"Palermo ayaklanması ve Garibaldi'nin şehre girmesi", tur:"isgal", onem:4, dunya:4, kapsam:"dis", yer_id:"Palermo",
  etiket:["napoli","askeri","milliyetcilik","konu-askeri","konu-siyasi","konu-isyan"],
  d:"Garibaldi'nin kuvvetleri, şehir içindeki halk ayaklanmasıyla eşzamanlı olarak Palermo'ya girdi; birkaç günlük sokak çatışmasının ardından Bourbon garnizonu şehri terk etmek zorunda kaldı — Sicilya'nın fiilî ele geçirilişiydi.",
  kaynak:"Treccani, Dizionario Biografico degli Italiani (DBI), Garibaldi, https://www.treccani.it/enciclopedia/giuseppe-garibaldi_(Dizionario-Biografico)/ ; Treccani, Enciclopedia Italiana on line, spedizione-dei-mille — okunan: 27-31 maggio (DBI); 27-29 maggio (Enc.It.) · 30.12.2026 gün teyidi: Enc. Italiana «Spedizione dei Mille», https://www.treccani.it/enciclopedia/spedizione-dei-mille_(Enciclopedia-Italiana)/ : Gibilrossa'dan 26/27 Mayıs gecesi Palermo'ya" },

{ kimlik:"m-015702","toprak":true,  devlet:"napoli", t:"1860-07-20", b:"Milazzo Savaşı — Sicilya'nın son Bourbon direnişinin kırılması", tur:"savas", onem:3, dunya:2, kapsam:"dis", yer_id:"",
  etiket:["napoli","askeri","konu-askeri"],
  d:"Messina yakınındaki Milazzo'da Garibaldi'nin kuvvetleri son büyük Bourbon direnişini de kırdı; Sicilya'nın tamamı birkaç hafta içinde Garibaldi'nin kontrolüne geçti.",
  kaynak:"Treccani, Dizionario Biografico degli Italiani (DBI), Garibaldi (aynı madde) — okunan: 20 luglio 1860 Milazzo", yer_kon:[38.221,15.241] },

{ kimlik:"m-015707","toprak":true,  devlet:"napoli", t:"1860-09-07", b:"Garibaldi'nin Napoli'ye girmesi", tur:"isgal", onem:4, dunya:4, ic_not_dunya:"KRON-DUNYA-BOLGE-1109: 5→4 — İtalyan birliği için çağ açan madde 1861-03-17 (5); sefer adımları 4", kapsam:"dis", yer_id:"Napoli",
  etiket:["napoli","milliyetcilik","askeri","konu-askeri","konu-siyasi"],
  d:"Bourbon Kralı II. Francesco şehri savunmadan terk edince Garibaldi trenle Napoli'ye girdi; halk onu kurtarıcı olarak karşıladı. Krallığın başkenti bir tek kurşun atılmadan düşmüştü — Risorgimento'nun en simgesel anlarından biri.",
  kaynak:"Treccani, Dizionario Biografico degli Italiani (DBI), Garibaldi (aynı madde) — okunan: 7 settembre 1860 Napoli'ye girdi" },

{ kimlik:"m-015709","toprak":false,  devlet:"napoli", t:"1860-10-01", b:"Volturno Savaşı — Bourbon karşı taarruzunun kırılması", tur:"savas", onem:4, dunya:4, kapsam:"dis", yer_id:"",
  etiket:["napoli","askeri","konu-askeri"],
  d:"II. Francesco'nun Gaeta'ya çekilen ordusu, kaybettiği toprakları geri almak için Volturno nehri hattında büyük bir karşı taarruz başlattı; Garibaldi'nin gönüllüleri saldırıyı püskürttü. Bu, İki Sicilya'nın bağımsızlığını askerî olarak geri kazanma umudunun fiilen sona erdiği savaştır.",
  kaynak:"Treccani, Enciclopedia Italiana on line, volturno, https://www.treccani.it/enciclopedia/volturno/ — okunan: 1° ottobre 1860 saldırı", yer_kon:[41.081,14.253] },

{ kimlik:"m-015712","toprak":true,  devlet:"napoli", t:"1860-10-21", b:"Halkoylaması — İki Sicilya'nın İtalya Krallığı'na katılımı", tur:"birlesme", onem:4, dunya:4, kapsam:"ic", yer_id:"Napoli",
  etiket:["napoli","milliyetcilik","anayasa","konu-siyasi","konu-islahat","konu-hukuk"],
  d:"Napoli ve Sicilya'da yapılan halkoylamasında ezici çoğunluk Sardinya-Piyemonte Krallığı'na (yakında İtalya Krallığı'na) katılım yönünde oy kullandı; Garibaldi fethettiği toprakları resmen Kral II. Vittorio Emanuele'ye devretti.",
  kaynak:"Enciclopedia Italiana, \"Plebiscito\", Treccani https://www.treccani.it/enciclopedia/plebiscito_(Enciclopedia-Italiana)/ ; Enc.It. \"Sicilia\" https://www.treccani.it/enciclopedia/sicilia_(Enciclopedia-Italiana)/ — okunan: 1860-10-21" },

{ kimlik:"m-015728","toprak":true,  devlet:"napoli", t:"1861-02-13", b:"Gaeta'nın düşüşü — Bourbon direnişinin sonu", tur:"son", onem:5, dunya:4, kapsam:"dis", yer_id:"",
  etiket:["napoli","askeri","son","konu-askeri","konu-siyasi"],
  d:"II. Francesco'nun sığındığı son kale Gaeta, üç aylık kuşatmanın ardından İtalyan-Piyemonte kuvvetlerine teslim oldu; kral sürgüne çıktı. İki Sicilya Krallığı'nın altı yüzyıllık kesintisiz siyasî varlığı böylece fiilen sona erdi.",
  kaynak:"Enciclopedia Italiana (1933), «Gaeta», Treccani, https://www.treccani.it/enciclopedia/gaeta_(Enciclopedia-Italiana)/ (19.12.2026 okundu). Kaynağın verdiği: 13 Şubat (1860-61 kuşatması)", yer_kon:[41.213,13.571], ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [teyit]: DBI: \"capitolazione, conclusa il 13 febbr. 1861\" cümlesi okundu; atlas günüyle uyumlu. Tek kaynak; ikinci kaynak okunmadı." },

// ══════════════════════════════════════════════════════════════════
// III. CENOVA (CENEVİZ) CUMHURİYETİ (Cenova)
// ══════════════════════════════════════════════════════════════════

{ kimlik:"m-007367","toprak":false,  devlet:"cenova", t:"1261-03-13", b:"Nymphaeum Antlaşması — Karadeniz kapısının açılması", tur:"antlasma", onem:4, dunya:3, kapsam:"dis", yer_id:"",
  etiket:["ceneviz","antlasma","ekonomi","konu-diplomasi","konu-ekonomi"],
  d:"Bizans İmparatoru VIII. Mihail, Latin İmparatorluğu'nu devirme mücadelesinde desteğine karşılık Cenova'ya Karadeniz'de geniş ticaret ayrıcalıkları tanıdı. Antlaşma, cumhuriyetin Kırım kıyısında (Kefe başta olmak üzere) bir asır sürecek koloni ağının hukukî temelini attı.",
  kaynak:"TDV İslâm Ansiklopedisi, «ceneviz» (islamansiklopedisi.org.tr/ceneviz)", yer_kon:[38.427,27.415] },

{ kimlik:"m-007710","toprak":false,  devlet:"cenova", t:"1284-08-06", b:"Meloria Deniz Savaşı — Pisa'nın deniz gücü olarak sonu", tur:"savas", onem:5, dunya:3, kapsam:"dis", yer_id:"",
  etiket:["ceneviz","askeri","konu-askeri"],
  d:"Cenova donanması, rakip deniz cumhuriyeti Pisa'yı Meloria açıklarında ağır bir yenilgiye uğrattı; binlerce Pisalı esir alındı. Savaş, Pisa'nın Akdeniz'deki deniz gücü olma iddiasını fiilen bitirdi ve Cenova'yı Batı Akdeniz'in tartışmasız hâkimi yaptı.",
  kaynak:"Treccani, Enciclopedia Italiana on line, meloria, https://www.treccani.it/enciclopedia/meloria/ — okunan: 1284 · 30.12.2026 gün teyidi: Enc. Italiana «Meloria», https://www.treccani.it/enciclopedia/meloria_(Enciclopedia-Italiana)/ : savaş 6 Ağustos (1284)", yer_kon:[43.545,10.22] },

{ kimlik:"m-007848","toprak":false,  devlet:"cenova", t:"1298-09-08", b:"Curzola deniz zaferi — Venedik rekabetinin zirvesi", tur:"savas", onem:4, dunya:2, kapsam:"dis", yer_id:"",
  etiket:["ceneviz","askeri","konu-askeri"],
  d:"Dalmaçya açıklarında Venedik donanmasını ağır yenilgiye uğratan Cenova, esirler arasında yakaladığı Marco Polo'yu Cenova zindanına attı — Polo seyahatnâmesini burada bir hücre arkadaşına dikte ettirdi. İki cumhuriyetin bir asrı aşan deniz rekabeti bu zaferle zirveye çıktı.",
  kaynak:"Enciclopedia Italiana (Treccani) «Curzola», https://www.treccani.it/enciclopedia/curzola_(Enciclopedia-Italiana)/ (19.12.2026 okundu). Kaynağın verdiği: 8 Eylül 1298", yer_id:"Korçula (Kurzola)" },

{ kimlik:"m-008374","toprak":true,  devlet:"cenova", t:"1266-01-01", b:"Kefe kolonisinin kurulması", tur:"toprak-kazanc", onem:4, dunya:2, kapsam:"dis", yer_id:"",
  etiket:["ceneviz","ekonomi","toprak-kazanc","konu-askeri","konu-ekonomi"],
  d:"Cenova, Kırım'ın güney kıyısında Kefe (Caffa) kolonisini kurdu; koloni bir buçuk asır boyunca cumhuriyetin Karadeniz-İpek Yolu ticaretindeki en kârlı üssü ve Doğu Avrupa köle ticaretinin ana limanı olacaktı.",
  kaynak:"A. T. Özcan, «Altın Orda Hanlığı Zamanında Karadeniz'in Kafkasya Sahillerinde Cenovalı Tüccarlar», Marmara Türkiyat Araştırmaları Dergisi VII/1 (2020), s. 91-105, doi:10.16985/mtad.752865, https://dergipark.org.tr/en/download/article-file/1151076 (19.12.2026 okundu; hakemli): yerleşme izni 1266 ile 1268 arasında · TDV «Kefe»: 1266 civarı (önceki oturumda okundu) · Enciclopedia Italiana (1930) «Caffa», https://www.treccani.it/enciclopedia/caffa_(Enciclopedia-Italiana)/ · Encyclopaedia Britannica 11. baskı (1911) «Theodosia», https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Theodosia (19.12.2026 okundu). Kaynağın verdiği: 1266'dan kısa süre sonra [yalnız yıl düzeyinde, yaklaşık; gün teyitsiz] · 30.12.2026: kaynakta gösterilen Treccani/akademik sayfalar (DergiPark mtad.752865, Enc. Italiana «Caffa») arandı, gün bulunamadı", ic_not:"Hakemli karar 19.12.2026 (HAVVA, #193): Ölçüt yeniden bakıldı: hakemli güncel kaynak Özcan 2020 izni 1266-1268 arasına koyar, kesin yıl tartışmalıdır; 1266 alt sınırdır. 1346-01-01 → 1266-01-01. TDV, Enciclopedia Italiana ve EB1911 1266 civarını verir; harita da Kefe'yi 1266'dan Ceneviz gösterir.", yer_id:"Kefe" },

{ kimlik:"m-008390","toprak":false,  devlet:"cenova", t:"1347-01-01", b:"Kefe kuşatması ve Kara Ölüm'ün Avrupa'ya taşınması", tur:"salgin", onem:3, dunya:4, ic_not_dunya:"KRON-DUNYA-BOLGE-1109: 5→4 — Kara Ölüm 1346 Altın Orda maddesinde 5; aynı salgının tekrarları 4", kapsam:"dis", yer_id:"",
  etiket:["ceneviz","kriz","salgin","konu-siyasi","afet","afet-salgin"],
  d:"Altın Orda kuvvetlerinin Kefe'yi kuşatması sırasında, kuşatmacıların vebadan ölen cesetleri mancınıkla surların içine atmasıyla salgının kente sıçradığı anlatılır; kaçan Cenevizli tüccar gemileri hastalığı 1347 sonunda Sicilya'ya, oradan bütün Avrupa'ya taşıdı. Kara Ölüm'ün Avrupa'ya girişinin en çok anılan öyküsü, tek bir Ceneviz kolonisinden başlar ve kıtanın nüfusunun üçte birini silecek bir felakete dönüşür.",
  kaynak:"Vasiliev, A. A., History of the Byzantine Empire 324-1453, Univ. of Wisconsin Press 1952 (archive.org/details/vasiliev-1952-hbe, djvu tam metin), Black Death bolumu ; Enc.Italiana \"Caffa\" https://www.treccani.it/enciclopedia/caffa_(Enciclopedia-Italiana)/ — okunan: 1346-1348 [yalnız yıl/ay teyitli; gün kaynakta okunmadı — atlas günü teyitsiz] · 30.12.2026: Enc. Italiana «Caffa» arandı, gün bulunamadı", yer_id:"Kefe" },

{ kimlik:"m-008759","toprak":true,  devlet:"cenova", t:"1379-08-16", b:"Chioggia'nın ele geçirilmesi — Venedik lagününe girilmesi", tur:"savas", onem:4, dunya:2, kapsam:"dis", yer_id:"",
  etiket:["ceneviz","askeri","konu-askeri"],
  d:"Macaristan ve Padova ile ittifak hâlindeki Cenova donanması Chioggia'yı ele geçirip Venedik lagününün içine kadar girdi — cumhuriyet tarihinin Venedik'e en yaklaştığı andır. Ama Venedik'in çaresizlik içinde topladığı yeni donanma bir yıl içinde dengeyi tersine çevirecekti.",
  kaynak:"Storia di Venezia (Treccani) «La lotta contro Genova», https://www.treccani.it/enciclopedia/la-lotta-contro-genova_(Storia-di-Venezia)/ (19.12.2026 okundu). Kaynağın verdiği: 16 Ağustos 1379", yer_kon:[45.219,12.279] },

{ kimlik:"m-008788","toprak":false,  devlet:"cenova", t:"1381-08-08", b:"Torino Barışı — Chioggia Savaşı'nın sona ermesi", tur:"antlasma", onem:4, dunya:2, kapsam:"dis", yer_id:"",
  etiket:["ceneviz","antlasma","konu-diplomasi"],
  d:"Savoya Kontu'nun arabuluculuğuyla imzalanan barış, Cenova'nın lagüne girmesine rağmen savaşı kesin bir zaferle bitiremediğini tescil etti; iki cumhuriyet arasındaki üstünlük mücadelesi bundan sonra giderek Venedik lehine dönecekti.",
  kaynak:"Treccani Enciclopedia Italiana «Chioggia», https://www.treccani.it/enciclopedia/chioggia_(Enciclopedia-Italiana)/ (19.12.2026 okundu). Kaynağın verdiği: 1381 (Torino antlaşması ile sona erdi; gün verilmiyor) · 30.12.2026 gün teyidi: Enc. Italiana «Torino», https://www.treccani.it/enciclopedia/torino_(Enciclopedia-Italiana)/ : barış 8 Ağustos 1381", yer_id:"Torino" },

{ kimlik:"m-009727","toprak":true,  devlet:"cenova", t:"1453-06-01", gun:"Haziran 1453 başı (857 Cemaziyelevvel sonu); gün TDV ifadesi", b:"İstanbul'un fethi — Galata'nın (Pera) Osmanlı'ya bağlanması", tur:"toprak-kayip", onem:5, dunya:5, kapsam:"dis", yer_id:"",
  ic_not_gun:"HAKEM (LAB 15.12.2026, Ç-LAB-1215-5 kapandı): 29 Mayıs fetih günüdür, Galata'nın bağlanma günü değil. TDV GALATA (İ. Ortaylı, c.13 s.303-307) ahidnâme '857 Cemâziyelevveli sonlarında (1453 Haziran başları)'; Cemâziyelevvel 857 = 12 Mayıs–10 Haziran 1453 (tablo) ∩ Haziran → 1453-06-01; İnalcık, Ottoman Galata 1453-1553 (2010) özeti 'ahd-name of June 1, 1453'. Karar 1453-06-01; t taşıma (çeviri anahtarı + kırılma ±30 gün) yazıcı işi, borç.",
  etiket:["ceneviz","toprak-kayip","kriz","konu-askeri","konu-siyasi"],
  d:"II. Mehmed'in İstanbul'u fethiyle, Haliç karşısındaki Ceneviz kolonisi Galata (Pera) tarafsızlığını koruyamayıp teslim oldu; Osmanlı yönetimi kolonizasyon ayrıcalıklarının çoğunu tanısa da, cumhuriyetin Boğaz'daki bağımsız siyasî varlığı fiilen sona erdi. Bu, Cenova'nın Doğu Akdeniz koloni ağının çözülüşünün ilk büyük halkasıdır.",
  kaynak:"TDV İslâm Ansiklopedisi, 'Galata' (Fatih ahidnâmesi, 857 Cemâziyelevvel sonu = 1453 Haziran başı)", ic_not_kaynak:"`dunya` hizalaması 5 korundu", ic_not_t:"UMIT 15.12.2026 (koordinatör görevi, A1): t 1453-05-29 → 1453-06-01. Eski gün İstanbul'un fetih gününün (29 Mayıs) devralınmasıydı; Galata teslimi ayrı olay: TDV 'Galata' maddesi Fatih ahidnâmesini 857 Cemâziyelevvel sonu (Haziran başı) verir. 1 Haziran = 'Haziran başı' için ayın ilk günü (tam gün TDV'de yok, hicrî sonu 7-8 Haziran'a düşebilir; yaklaşıklık beyanlı). Ikinci bağımsız akademik kaynak okunmadı. Ikiz kayıtlar DOKUNULMADI: m-009731 (kronoloji_italya_sehir.js, anahtarların teslimi 1453-05-29, TDV 'Ceneviz' 29 Mayıs okuması) ve m-024586 (devletler.js galata-pera künye, 1453-05-29): bu ikisi teslim günü, m-009727 ise ahidnâme/bağlanma. Künye t (devletler.js galata-pera 1453-05-29) ve ceviri_*: KRONOLOJI_ITALYA:1453-05-29 anahtarı yok (grep 0), çeviri dizini değişikliği gerekmiyor; kapı ölçer.", yer_id:"İstanbul" },

{ kimlik:"m-009757", devlet:"cenova", t:"1346-06-15", b:"Sakız Adası'nın Maona şirketi idaresine geçmesi", tur:"idari", onem:3, dunya:2, kapsam:"ic", yer_id:"",
  etiket:["ceneviz","ekonomi","konu-idari","konu-ekonomi"],
  d:"Cenova'nın Ege'deki en değerli kolonisi Sakız (Chios), doğrudan devlet yönetimi yerine Giustiniani ailesinin başını çektiği bir hissedarlar şirketi olan Maona'nın idaresine bırakıldı — ortaçağ Avrupa'sının erken bir özel-sermaye sömürgecilik modelidir.",
  kaynak:"Frankika (École française d'Athènes) «Occupation de Chios (1346-1566)», https://frankika.efa.gr/en/node/14709 (19.12.2026 okundu; Argenti 1958'in Ceneviz arşiv belgeleri) · TDV «Sakız Adası» (A. F. Örenç, c. 36, s. 6-10): 15-21 Haziran 1346 (önceki oturumda okundu) · Encyclopaedia Britannica 11. baskı (1911) «Chios», https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Chios · Enciclopedia Italiana (1933) «Genova», https://www.treccani.it/enciclopedia/genova_(Enciclopedia-Italiana)/ (19.12.2026 okundu): 1346", ic_not:"Hakemli karar 19.12.2026 (HAVVA, #193): Ölçüt yeniden bakıldı: 1346 yılı güncel akademik kaynakta (École française d'Athènes) teyitli; 15 Haziran günü yalnız TDV'dendir. 1455-01-01 → 1346-06-15. TDV günü, EB1911 ve Enciclopedia Italiana yılı verir; 1455 için dayanak bulunamadı; harita da 1346-06-15 gösterir.", yer_id:"Sakız" },

{ kimlik:"m-009810","toprak":true,  devlet:"cenova", t:"1459-06-20", b:"Amasra kolonisinin Osmanlı'ya düşmesi", tur:"toprak-kayip", onem:3, dunya:2, kapsam:"dis", yer_id:"",
  etiket:["ceneviz","toprak-kayip","konu-askeri"],
  d:"Fatih Sultan Mehmed'in Karadeniz seferi sırasında Cenova'nın Anadolu kıyısındaki kolonisi Amasra, direnmeden Osmanlı'ya teslim oldu; Karadeniz kıyısındaki Ceneviz varlığının tasfiyesinin ilk adımlarından biriydi.",
  kaynak:"Kenan İnan, 'Trabzon’un Osmanlılar Tarafından Fethi' (KTÜ; DergiPark), https://dergipark.org.tr/tr/download/article-file/219243 (19.12.2026 okundu). Kaynağın verdiği: 1459 (yalnız yıl; 20 Haziran görülmedi) [yalnız yıl teyitli; gün teyitsiz] · 30.12.2026: DergiPark 219243, Treccani arama (Amasra/Amastri), TDV (403, okunamadı) arandı, gün bulunamadı", yer_id:"Amasra" },

{ kimlik:"m-010007","toprak":true,  devlet:"cenova", t:"1475-06-06", b:"Kefe'nin Osmanlı'ya düşmesi", tur:"toprak-kayip", onem:5, dunya:4, kapsam:"dis", yer_id:"",
  etiket:["ceneviz","toprak-kayip","askeri","konu-askeri"],
  d:"Gedik Ahmed Paşa komutasındaki Osmanlı donanması Kefe'yi kuşatıp birkaç gün içinde teslim aldı; cumhuriyetin bir buçuk asırlık Kırım koloni ağının kalbi kayboldu. Kefe'nin düşüşü, Cenova'nın Karadeniz'deki ekonomik varlığının fiilen sonu anlamına geliyordu.",
  kaynak:"TDV İslâm Ansiklopedisi, «kefe» (islamansiklopedisi.org.tr/kefe) · 30.12.2026 gün teyidi: Enc. Italiana «Caffa», https://www.treccani.it/enciclopedia/caffa_(Enciclopedia-Italiana)/ : şehrin teslimi 6 Haziran 1475", yer_id:"Kefe" },

{ kimlik:"m-010852","toprak":false,  devlet:"cenova", t:"1528-09-12", b:"Andrea Doria'nın anayasa reformu", tur:"anayasa", onem:5, dunya:2, kapsam:"ic", yer_id:"Cenova",
  etiket:["ceneviz","anayasa","reform","islahat","konu-islahat","konu-hukuk"],
  d:"Amiral Andrea Doria, Fransız nüfuzundan koparıp İmparator V. Karl'la ittifaka giren cumhuriyette aristokratik bir anayasa reformu yaptı; iki yılda bir seçilen doge sistemiyle iç hizip çatışmalarını dizginleyen bu düzen, cumhuriyetin 1797'ye kadar sürecek son siyasî çerçevesi oldu.",
  kaynak:"Dizionario Biografico degli Italiani, 'Doria, Andrea' (Treccani), https://www.treccani.it/enciclopedia/andrea-doria_(Dizionario-Biografico)/ (19.12.2026 okundu). Kaynağın verdiği: 1528 (anayasa reformu yılı; 12 Eylül görülmedi) [yalnız yıl teyitli; gün teyitsiz] · 30.12.2026: DBI «Doria, Andrea», Enc. Italiana «Doria» ve «Genova» (yalnız Doria'nın 9/13 Eylül 1528 girişi) arandı, gün bulunamadı", ic_not:"16.12 MAC OKUYUCU K5 [celiski]: Mac okuyucu (K5, E-51) FARKLI GÜN/YIL, tek kaynak, çift teyit YOK: Doria 9 Eylül 1528'de Cenova önüne geldi (EI Genova: 13'ünde şehri aldı); 12 Eylül ve reform günü görülmedi; \"il 9 settembre 1528\"; EI Andrea Doria, T andrea-doria_(Enciclopedia-Italiana)/ ; T genova_(Enciclopedia-Italiana)/ ÖNERİ (uygulanmadı, karar KASA/Emre): atlas günü DEĞİŞTİRİLMEDİ (tek kaynak farkı → CELISKI-DEFTERI); ikinci bağımsız kaynak gelirse düzelt" },

{ kimlik:"m-011456","toprak":true,  devlet:"cenova", t:"1566-04-14", b:"Sakız Adası'nın Osmanlı'ya ilhakı — son Ege kolonisinin kaybı", tur:"toprak-kayip", onem:5, dunya:3, kapsam:"dis", yer_id:"",
  etiket:["ceneviz","toprak-kayip","konu-askeri"],
  d:"Kaptan-ı Derya Piyale Paşa'nın donanması Sakız'ı işgal edip Giustiniani ailesinin iki asırlık Maona idaresine son verdi; Cenova'nın Doğu Akdeniz'deki son kolonisi de böylece kayboldu ve cumhuriyet artık yalnızca Ligurya kıyısı ve Korsika'ya sıkışmış bir güç hâline geldi.",
  kaynak:"TDV İslâm Ansiklopedisi, 'Sakız Adası': \"Kaptanıderyâ Piyâle Paşa tarafından çatışma olmaksızın zaptedildi. Cenevizliler İstanbul'a gönderildi (24 Ramazan 973 / 14 Nisan 1566) ... Bu fetihle Sakız'da 220 yıl süren Maona hâkimiyeti son buldu\"", ic_not_kaynak:"(gövdesi WebFetch ile okundu, slug `sakiz-adasi` canlı) | data/devletler.js `cenova` embedded kronolojisiyle birebir uyumlu", yer_id:"Sakız" },

{ kimlik:"m-012848","toprak":false,  devlet:"cenova", t:"1684-05-17", b:"Fransız donanmasının Cenova'yı bombalaması", tur:"kriz", onem:3, dunya:2, kapsam:"dis", yer_id:"Cenova",
  etiket:["ceneviz","askeri","kriz","konu-askeri","konu-siyasi"],
  d:"XIV. Louis, cumhuriyetin İspanya'ya kadırga satmasını bahane ederek donanmasını Cenova'ya gönderdi; şehir günlerce bombalandı, doge bizzat Versailles'a gidip özür dilemek zorunda kaldı — küçük bir cumhuriyetin büyük güçler karşısındaki kırılganlığının açık göstergesi.",
  kaynak:"Enciclopedia Italiana, \"Genova\", Treccani https://www.treccani.it/enciclopedia/genova_(Enciclopedia-Italiana)/ — okunan: 1684-05-17" },

{ kimlik:"m-013606","toprak":false,  devlet:"cenova", t:"1746-12-05", b:"Balilla İsyanı — Avusturya işgaline karşı halk ayaklanması", tur:"isyan", onem:3, dunya:1, kapsam:"ic", yer_id:"Cenova",
  etiket:["ceneviz","isyan","konu-isyan"],
  d:"Avusturya Veraset Savaşı sırasında şehri işgal eden Avusturya kuvvetlerine karşı, Balilla lakaplı bir çocuğun attığı taşla başladığı söylenen halk ayaklanması, işgalcileri birkaç gün içinde kovdu — Cenova yurtseverlik anlatısının en çok tekrarlanan efsanesidir.",
  kaynak:"Treccani, Enciclopedia Italiana on line, balilla, https://www.treccani.it/enciclopedia/balilla/ — okunan: 5 dicembre 1746" },

{ kimlik:"m-013795","toprak":true,  devlet:"cenova", t:"1768-05-15", b:"Korsika'nın Fransa'ya satılması", tur:"toprak-kayip", onem:4, dunya:3, kapsam:"dis", yer_id:"Bastia (Korsika)",
  etiket:["ceneviz","toprak-kayip","antlasma","konu-askeri","konu-diplomasi"],
  d:"Korsikalı isyancılara (Pasquale Paoli önderliğinde) karşı adayı bir türlü tam denetim altına alamayan Cenova, Versailles Antlaşması'yla adanın egemenlik haklarını Fransa'ya devretti. Bir yıl sonra adada doğacak Napolyon Bonapart, bu yüzden Fransız vatandaşı olarak dünyaya gelecekti.",
  kaynak:"Treccani, Enciclopedia Italiana on line, corsica, https://www.treccani.it/enciclopedia/corsica/ — okunan: 1768 Versailles antlaşması · 30.12.2026 gün teyidi: Enc. Italiana «Genova», https://www.treccani.it/enciclopedia/genova_(Enciclopedia-Italiana)/ : Versailles antlaşması 15 Mayıs 1768", yer_kon:[48.804,2.121] },

{ kimlik:"m-014315","toprak":true,  devlet:"cenova", t:"1797-06-14", b:"Napolyon'un cumhuriyeti ilga etmesi — Ligurya Cumhuriyeti'nin kuruluşu", tur:"son", onem:5, dunya:3, kapsam:"dis", yer_id:"Cenova",
  etiket:["ceneviz","isgal","son","konu-askeri","konu-siyasi"],
  d:"Napolyon'un İtalya Seferi sırasında Cenova, aristokratik anayasası feshedilip Fransız modelinde bir Ligurya Cumhuriyeti'ne dönüştürüldü; yedi yüzyıllık bağımsız Ceneviz Cumhuriyeti böylece resmen sona erdi.",
  kaynak:"TDV İslâm Ansiklopedisi, «ceneviz» (islamansiklopedisi.org.tr/ceneviz) · 30.12.2026 gün teyidi: Enc. Italiana «Genova», https://www.treccani.it/enciclopedia/genova_(Enciclopedia-Italiana)/ : yeni demokratik hükümet 14 Haziran (1797)" },

{ kimlik:"m-014780","toprak":true,  devlet:"sardinya-piyemonte", t:"1815-06-09", b:"Viyana Kongresi — Cenova'nın Sardinya-Piyemonte'ye katılması", tur:"toprak-kayip", onem:4, dunya:2, kapsam:"dis", yer_id:"Cenova",
  etiket:["ceneviz","diplomasi","konu-askeri","konu-diplomasi"],
  d:"Viyana Kongresi Nihaî Senedi, kısa ömürlü bağımsız cumhuriyet ilanını (1814) tanımayıp Cenova'yı doğrudan Savoya hanedanının Sardinya-Piyemonte Krallığı'na kattı; şehir bir asrı aşkın süre bu krallığın en önemli liman kenti olarak kalacaktı.",
  kaynak:"Encyclopaedia Britannica, 'Italy — The restoration period': \"His kingdom was later restored, with the addition of Genoa, by the Final Act of the Congress of Vienna (June 9, 1815) ... the Vienna settlement dismantled the three aristocratic republics of Venice, Genoa, and Lucca; it strengthened Piedmont\"", ic_not_kaynak:"(WebSearch ile alıntılandı)" },

// ══════════════════════════════════════════════════════════════════
// IV. MİLANO DÜKALIĞI (Milano) — Visconti-Sforza
// ══════════════════════════════════════════════════════════════════

{ kimlik:"m-008996", devlet:"milano-dukaligi", t:"1395-05-11", b:"Gian Galeazzo Visconti'nin dük unvanını alması", tur:"kurulus", onem:5, dunya:3, kapsam:"ic", yer_id:"Milano",
  etiket:["milano","hanedan","kurulus","konu-siyasi","konu-hanedan"],
  d:"Visconti hanedanının başındaki Gian Galeazzo, İmparator Wenceslaus'tan büyük bir meblağ karşılığında \"Milano Dükü\" unvanını satın aldı; şehir devletinden hanedanlığa geçiş resmileşti. Gian Galeazzo, ölümüne kadar (1402) dükalığı Kuzey ve Orta İtalya'nın en güçlü devletine dönüştürecekti.",
  kaynak:"Dizionario Biografico degli Italiani, «Gian Galeazzo Visconti», Treccani, https://www.treccani.it/enciclopedia/gian-galeazzo-visconti-duca-di-milano_(Dizionario-Biografico)/ (19.12.2026 okundu). Kaynağın verdiği: 11 Mayıs 1395", ic_not:"16.12 MAC OKUYUCU K5 [teyit]: Mac okuyucu (K5, E-52) BULUNDU, tek kaynak, çift teyit YOK: 11 Mayıs 1395; \"L'11 maggio 1395 ... l'atteso riconoscimento fu concesso\"; DBI Gian Galeazzo Visconti, T gian-galeazzo-visconti-duca-di-milano_(Dizionario-Biografico)/" },

{ kimlik:"m-009117","toprak":false,  devlet:"milano-dukaligi", t:"1402-09-03", b:"Gian Galeazzo'nun ölümü — genişlemenin durması", tur:"olum", onem:4, dunya:2, kapsam:"ic", yer_id:"Milano",
  etiket:["milano","hanedan","konu-kisiler","konu-hanedan","afet","afet-salgin"],
  d:"Floransa'yı bile kuşatma tehdidine sokacak kadar genişleyen dükalığın kurucusu, vebadan öldü; genç varisleri döneminde toprakların büyük bölümü elden çıktı ve dükalık iç çekişmelerle sarsıldı.",
  kaynak:"Treccani, Dizionario Biografico degli Italiani (DBI), Gian Galeazzo Visconti, https://www.treccani.it/enciclopedia/gian-galeazzo-visconti-duca-di-milano_(Dizionario-Biografico)/ — okunan: 3 sett. 1402 Melegnano" },

{ kimlik:"m-009644","toprak":true,  devlet:"milano-dukaligi", t:"1447-08-13", b:"Son Visconti dükünün ölümü — Ambrosian Cumhuriyeti'nin ilanı", tur:"bolunme", onem:4, dunya:2, kapsam:"ic", yer_id:"Milano",
  etiket:["milano","hanedan","kriz","konu-siyasi","konu-kisiler","konu-hanedan"],
  d:"Filippo Maria Visconti'nin varissiz ölümüyle hanedan sona erdi; Milanolular kısa ömürlü bir cumhuriyet (Ambrosian Cumhuriyeti) ilan etti. Ama iç çekişmeler ve dış tehditler karşısında cumhuriyet üç yıl bile dayanamayacaktı.",
  kaynak:"archive.org tam metin arama (FTS), Machiavelli, The Prince (Cambridge Texts, ed. Skinner/Price, 1988/1999) editör notu [id princemachiavelli00mach] — okunan: Filippo Maria Visconti died on 13 August 1447" },

{ kimlik:"m-009681","toprak":true,  devlet:"milano-dukaligi", t:"1450-03-25", b:"Francesco Sforza'nın dük olması", tur:"hukumdar", onem:5, dunya:3, kapsam:"ic", yer_id:"Milano",
  etiket:["milano","hanedan","kurulus","konu-siyasi","konu-hanedan"],
  d:"Ünlü paralı asker kumandanı Francesco Sforza, Visconti'nin kızıyla evliliğinden gelen iddiasını orduyla destekleyip Ambrosian Cumhuriyeti'ne son verdi ve dükalığı yeni bir hanedanla yeniden kurdu. Sforza hattı, bir asır boyunca dükalığı Rönesans'ın en zengin saraylarından birine dönüştürecekti.",
  kaynak:"Dizionario Biografico degli Italiani, 'Francesco I Sforza, duca di Milano' (Treccani), https://www.treccani.it/enciclopedia/francesco-i-sforza-duca-di-milano_(Dizionario-Biografico)/ (19.12.2026 okundu). Kaynağın verdiği: DBI: 3 Mart 1450 ducal gücün devri, 22 Mart tören/biat, 24 Mart Milano'ya kalıcı dönüş; 25 Mart geçmiyor [tarih çelişkili; atlas günü değiştirilmedi, bkz. CELISKI-DEFTERI]", ic_not:"16.12 EMRELIC K5-KALAN [celiski]:  [k2: DBI: 25 Şubat 1450 ayaklanma, 26 Şubat ilk giriş, 3 Mart ducal gücün devri (11 Mart genel meclis onayı), 22 Mart tören/biat, 24 Mart Milano'ya kalıcı dönüş; '25 Mart' DBI'de geçmiyor (25 Mart yalnız Vikipedi/Wikidata). Atlas 25 Mart 1450; DBI'ye göre dük olma 3 Mart (devir)/22 Mart (biat) arası. İkinci kaynak okunmadı.]" },

{ kimlik:"m-009752", devlet:"milano-dukaligi", t:"1454-04-09", b:"Lodi Barışı — İtalyan Ligi'nin kurulması", tur:"antlasma", onem:4, dunya:4, kapsam:"dis", yer_id:"",
  etiket:["milano","antlasma","diplomasi","konu-diplomasi"],
  d:"Milano, Venedik, Floransa, Napoli ve Papalık arasında imzalanan barış, beş büyük İtalyan devletini karşılıklı güvenlik garantisi veren bir dengeye (İtalyan Ligi) bağladı. Kırk yıl sürecek bu göreli barış dönemi, Rönesans kültürünün en parlak on yıllarına zemin hazırladı — 1494'te Fransız işgaliyle çökecekti.",
  kaynak:"Treccani, Enciclopedia Italiana on line, lodi, https://www.treccani.it/enciclopedia/lodi/ — okunan: 9 aprile 1454", yer_kon:[45.314,9.503] },

{ kimlik:"m-010027","toprak":false,  devlet:"milano-dukaligi", t:"1476-12-26", b:"Galeazzo Maria Sforza'nın suikastı", tur:"kriz", onem:3, dunya:1, kapsam:"ic", yer_id:"Milano",
  etiket:["milano","kriz","suikast","konu-siyasi","konu-kisiler"],
  d:"Zalim yönetimiyle tanınan dük, Aziz İstefanos Kilisesi'nde üç genç soylu tarafından bıçaklanarak öldürüldü; suikastçılar kısa sürede yakalanıp idam edildi ama olay, tahta genç bir çocuğun (Gian Galeazzo Sforza) geçmesine ve amcası Ludovico'nun fiilî iktidarı ele geçirmesine yol açtı.",
  kaynak:"Treccani, Dizionario Biografico degli Italiani (DBI), Galeazzo Maria Sforza, https://www.treccani.it/enciclopedia/galeazzo-maria-sforza-duca-di-milano_(Dizionario-Biografico)/ — okunan: 26 dic. 1476" },

{ kimlik:"m-010262","toprak":false,  devlet:"milano-dukaligi", t:"1494-10-22", b:"Ludovico 'il Moro'nun fiilen dük olması — Fransızları davet etmesi", tur:"hukumdar", onem:5, dunya:3, ic_not_dunya:"KRON-DUNYA-BOLGE-1109: 5→3 — İtalyan Savaşları'nın açılışı 1495-02-22 maddesinde (5); bu bir dük değişimi", kapsam:"dis", yer_id:"Milano",
  etiket:["milano","hanedan","diplomasi","konu-diplomasi","konu-hanedan"],
  d:"Yeğeni Gian Galeazzo'nun şüpheli ölümüyle Ludovico Sforza fiilen dük oldu; Napoli krallığının kendisine düşman olmasından çekinerek Fransa Kralı VIII. Charles'ı İtalya'ya davet etti. Bu davet, altmış beş yıl sürecek İtalyan Savaşları'nın doğrudan fitili oldu — Ludovico'nun kendisi de bu savaşların kurbanı olacaktı.",
  kaynak:"Dizionario Biografico degli Italiani, \"Gian Galeazzo Maria Sforza\", Treccani https://www.treccani.it/enciclopedia/gian-galeazzo-maria-sforza-duca-di-milano_(Dizionario-Biografico)/ — okunan: 1494-10-22" },

{ kimlik:"m-010269","toprak":false,  devlet:"milano-dukaligi", t:"1495-04-02", b:"Leonardo da Vinci'nin 'Son Akşam Yemeği'ne başlaması", tur:"kultur", onem:4, dunya:3, kapsam:"ic", yer_id:"Milano",
  etiket:["milano","kultur","kultur","konu-kultur"],
  d:"Ludovico Sforza'nın himayesinde Milano'da çalışan Leonardo, Santa Maria delle Grazie manastırının yemekhane duvarına \"Son Akşam Yemeği\" freskini yapmaya başladı; üç yıl sürecek eser, Batı resim sanatının en çok incelenen ve kopyalanan yapıtlarından biri olacaktı.",
  kaynak:"Treccani Dizionario Biografico «Leonardo da Vinci», https://www.treccani.it/enciclopedia/leonardo-da-vinci_(Dizionario-Biografico)/ (19.12.2026 okundu). Kaynağın verdiği: yaklaşık 1494-1498 (DBI: Cenacolo yürütme süresi «circa 1494-98»; 9 Şubat 1498'de bitmiş ilan edildi) [tarih çelişkili; atlas günü değiştirilmedi, bkz. CELISKI-DEFTERI]" },

{ kimlik:"m-010322","toprak":true,  devlet:"milano-dukaligi", t:"1499-10-06", b:"Fransız Kralı XII. Louis'nin Milano'yu işgal etmesi", tur:"isgal", onem:4, dunya:4, kapsam:"dis", yer_id:"Milano",
  etiket:["milano","isgal","askeri","konu-askeri"],
  d:"Kendi Visconti soyundan gelen iddiayı öne süren XII. Louis, dükalığı işgal edip Ludovico Sforza'yı kovdu; Ludovico bir yıl sonra İsviçreli paralı askerlerle geri dönmeye çalışsa da yenilip Fransa'da esir düştü ve orada öldü.",
  kaynak:"Dizionario Biografico degli Italiani, \"Ludovico Sforza detto il Moro\", Treccani https://www.treccani.it/enciclopedia/ludovico-sforza-detto-il-moro-duca-di-milano_(Dizionario-Biografico)/ ; ayrica Treccani \"Italia\" (storia moderna) https://www.treccani.it/enciclopedia/italia/ — okunan: 1499-10-06" },

{ kimlik:"m-010526","toprak":true,  devlet:"milano-dukaligi", t:"1512-12-29", b:"Massimiliano Sforza'nın dükalığa dönüşü", tur:"hukumdar", onem:3, dunya:2, kapsam:"dis", yer_id:"Milano",
  etiket:["milano","hanedan","konu-hanedan"],
  d:"İsviçre ve Kutsal İttifak kuvvetleri Fransızları geçici olarak Milano'dan çıkarınca, Ludovico'nun oğlu Massimiliano Sforza dük ilan edildi; ama bu geri dönüş kısa ömürlü olacak, üç yıl sonra Marignano'da Fransızlar şehri yeniden alacaktı.",
  kaynak:"Encyclopaedia Britannica 11. baskı (1911) «Milan», https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Milan (19.12.2026 okundu). Kaynağın verdiği: Ravenna Savaşı'ndan (1512) sonra Massimiliano yeniden tahta; 1515'e dek İsviçre desteğiyle tuttu; gün yok · 30.12.2026 gün teyidi: DBI «Massimiliano Sforza», https://www.treccani.it/enciclopedia/massimiliano-sforza-duca-di-milano_(Dizionario-Biografico)/ : Milano'ya resmî giriş 29 Aralık 1512 (20 Haziran'da vekili girmişti) [atlas günü 1512-06-01 → 1512-12-29]" },

{ kimlik:"m-010585","toprak":true,  devlet:"milano-dukaligi", t:"1515-09-13", b:"Marignano Savaşı — Fransa'nın Milano'yu geri alması", tur:"savas", onem:5, dunya:4, kapsam:"dis", yer_id:"",
  etiket:["milano","askeri","toprak-kayip","konu-askeri"],
  d:"Yeni Fransa Kralı I. François, iki gün süren kanlı bir savaşta İsviçreli paralı askerleri yenip Milano Kalesi'ni ele geçirdi; dükalık yeniden Fransız kontrolüne girdi. Savaş, dönemin en ağır kayıplı çarpışmalarından biri olarak \"devlerin savaşı\" diye anıldı.",
  kaynak:"Encyclopaedia Britannica, 'Battle of Marignano': \"The Battle of Marignano (Sept. 13-14, 1515) was a French victory over a Swiss army in the first Italian campaign of Francis I of France ... the battle resulted in the French recovery of Milan\"", ic_not_kaynak:"(WebSearch ile alıntılandı)", yer_kon:[45.359,9.323] },

{ kimlik:"m-010742","toprak":true,  devlet:"milano-dukaligi", t:"1521-11-19", b:"İmparator-Papa ittifakının Fransızları Milano'dan çıkarması", tur:"savas", onem:3, dunya:2, kapsam:"dis", yer_id:"Milano",
  etiket:["milano","askeri","konu-askeri"],
  d:"V. Karl ve Papa X. Leo'nun kurduğu ittifak, Milano'yu Fransızlardan geri alıp Francesco II Sforza'yı yeniden dük ilan etti; ama dükalık artık fiilen İmparator'un vesayeti altında bir taşra yönetimine dönüşmüştü.",
  kaynak:"Encyclopaedia Britannica 11. baskı (1911) «Milan», https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Milan (19.12.2026 okundu). Kaynağın verdiği: 1522 (EB Milan: «In 1522 the imperialists entered Milan and proclaimed Francesco Sforza»); madde 1521-11-19 [tarih çelişkili; atlas günü değiştirilmedi, bkz. CELISKI-DEFTERI]" },

{ kimlik:"m-010797","toprak":false,  devlet:"milano-dukaligi", t:"1525-02-24", b:"Pavia Savaşı — Fransa Kralı'nın esir düşmesi", tur:"savas", onem:5, dunya:5, kapsam:"dis", yer_id:"",
  etiket:["milano","askeri","toprak-kayip","konu-askeri"],
  d:"İmparator V. Karl'ın kuvvetleri, Milano'yu geri almaya çalışan I. François'in ordusunu Pavia'da imha etti; kralın kendisi esir düştü. Savaş, Habsburg üstünlüğünün İtalya'da kesin biçimde tesis edildiği dönüm noktasıdır ve Avrupa güç dengesini bir nesil boyunca V. Karl lehine değiştirdi.",
  kaynak:"Encyclopaedia Britannica, 'Battle of Pavia': \"The Battle of Pavia on February 24, 1525, resulted in the annihilation of the French army and the capture of King Francis I by Habsburg forces\"", ic_not_kaynak:"(WebSearch ile alıntılandı)", yer_kon:[45.185,9.156] },

{ kimlik:"m-010970","toprak":true,  devlet:"milano-dukaligi", t:"1535-11-01", b:"Son Sforza dükünün ölümü — Milano'nun İspanyol tacına katılması", tur:"bolunme", onem:5, dunya:4, kapsam:"dis", yer_id:"Milano",
  etiket:["milano","hanedan","toprak-kayip","konu-askeri","konu-siyasi","konu-kisiler","konu-hanedan"],
  d:"Francesco II Sforza'nın varissiz ölümüyle hanedan sona erdi; İmparator V. Karl dükalığı doğrudan kendi tacına (sonradan oğlu İspanya Kralı II. Felipe'ye) kattı. Milano bundan sonra bağımsız bir hanedanlık değil, İspanyol-Habsburg imparatorluğunun bir eyaleti olarak yönetilecekti.",
  kaynak:"G. Benzoni, Dizionario Biografico degli Italiani (Treccani) «Francesco II Sforza», https://www.treccani.it/enciclopedia/francesco-ii-sforza-duca-di-milano_(Dizionario-Biografico)/ (19.12.2026 okundu). Kaynağın verdiği: 1 Kasım'ı 2 Kasım 1535'e bağlayan gece", ic_not:"16.12 MAC OKUYUCU K5 [teyit]: Mac okuyucu (K5, E-54) BULUNDU, tek kaynak, çift teyit YOK: 1/2 Kasım 1535 gecesi ölüm; \"nella notte tra il 1° e il 2 nov. 1535\"; DBI Francesco II Sforza, T francesco-ii-sforza-duca-di-milano_(Dizionario-Biografico)/" },

{ kimlik:"m-011362", devlet:"milano-dukaligi", t:"1559-04-03", b:"Cateau-Cambrésis Antlaşması — İspanyol Milano'sunun teyidi", tur:"antlasma", onem:4, dunya:4, kapsam:"dis", yer_id:"",
  etiket:["milano","antlasma","diplomasi","konu-diplomasi"],
  d:"Fransa'yı İtalyan Savaşları'ndan kesin olarak çekilmeye zorlayan antlaşma, İspanya'nın Milano ve Napoli üzerindeki hâkimiyetini uluslararası hukukta tescil etti; altmış beş yıl süren savaşlar dönemi böylece kapandı ve İtalya'da bir buçuk asır sürecek İspanyol üstünlüğü dönemi başladı.",
  kaynak:"Encyclopaedia Britannica, 'Peace of Cateau-Cambrésis': \"The Peace of Cateau-Cambrésis (April 3, 1559) was an agreement marking the end of the 65-year (1494-1559) struggle between France and Spain for the control of Italy, leaving Habsburg Spain the dominant power there for the next 150 years ... Henry also restored Corsica to Genoa and renounced his hereditary claim to Milan\"", ic_not_kaynak:"(WebSearch ile alıntılandı)", yer_kon:[50.101,3.545] },

{ kimlik:"m-012270","toprak":false,  devlet:"milano-dukaligi", t:"1630-01-01", b:"Milano vebası", tur:"salgin", onem:3, dunya:2, kapsam:"ic", yer_id:"Milano",
  etiket:["milano","kriz","konu-siyasi","afet","afet-salgin"],
  d:"Otuz Yıl Savaşları sırasında Alp geçitlerinden bulaşan veba, Lombardiya'yı vurdu; şehir nüfusunun önemli bir bölümü öldü. Salgın, on yedinci yüzyıl İtalyan edebiyatının en tanınmış romanı Alessandro Manzoni'nin \"Nişanlılar\"ında (I Promessi Sposi) ölümsüzleştirilecekti.",
  kaynak:"Enciclopedia Italiana, \"Milano\", Treccani https://www.treccani.it/enciclopedia/milano_(Enciclopedia-Italiana)/ — okunan: 1630" },

{ kimlik:"m-013125","toprak":true,  devlet:"milano-dukaligi", t:"1706-09-07", b:"Torino Savaşı — Fransızların Milano'dan çıkarılması", tur:"savas", onem:4, dunya:3, kapsam:"dis", yer_id:"",
  etiket:["milano","askeri","konu-askeri"],
  d:"İspanyol Veraset Savaşı sırasında Savoya-Avusturya ittifakı Fransız kuşatma ordusunu Torino'da yenilgiye uğrattı; bu zafer, Fransa'nın Kuzey İtalya'daki nüfuzunu kırıp Milano'nun Avusturya Habsburglarına geçmesinin yolunu açtı.",
  kaynak:"Enciclopedia Italiana, \"Torino\", Treccani https://www.treccani.it/enciclopedia/torino_(Enciclopedia-Italiana)/ — okunan: 1706-09-07", yer_id:"Torino" },

{ kimlik:"m-013216","toprak":true,  devlet:"milano-dukaligi", t:"1714-03-07", b:"Milano'nun resmen Avusturya Habsburglarına geçmesi", tur:"toprak-kayip", onem:5, dunya:3, kapsam:"dis", yer_id:"Milano",
  etiket:["milano","antlasma","toprak-kayip","konu-askeri","konu-diplomasi"],
  d:"İspanyol Veraset Savaşı'nı bitiren Utrecht ve Rastatt antlaşmaları zinciri, Milano Dükalığı'nı İspanyol tacından Avusturya Habsburglarına devretti; dükalık bu tarihten Napolyon'a kadar Viyana'dan yönetilen bir eyalet olacaktı.",
  kaynak:"Enciclopedia Italiana (1936), 'Rastatt', https://www.treccani.it/enciclopedia/rastatt_(Enciclopedia-Italiana)/ (19.12.2026 okundu). Kaynağın verdiği: 7 Mart 1714 (Rastatt barışı; Milano dükalığı İmparatorluğa) [ansiklopedi düzeyi; güncel akademik kaynak aranmalı] · 30.12.2026 gün teyidi: Enc. Italiana «Rastatt», https://www.treccani.it/enciclopedia/rastatt_(Enciclopedia-Italiana)/ : barış 7 Mart 1714", ic_not:"16.12 MAC OKUYUCU K5 [teyit]: Mac okuyucu (K5, E-55) BULUNDU, tek kaynak, çift teyit YOK: (yıl); 1714 (Rastatt, 7 Mart 1714); \"Fu conclusa il 7 marzo 1714\"; EI Rastatt, T rastatt_(Enciclopedia-Italiana)/" },

{ kimlik:"m-014283","toprak":true,  devlet:"milano-dukaligi", t:"1796-05-15", b:"Napolyon'un Milano'ya girmesi", tur:"isgal", onem:4, dunya:4, kapsam:"dis", yer_id:"Milano",
  etiket:["milano","isgal","askeri","konu-askeri"],
  d:"Genç general Napolyon Bonapart, İtalya Seferi'nin açılış zaferlerinin ardından Milano'ya muzaffer biçimde girdi; iki asırlık Avusturya yönetimi burada fiilen sona erdi ve şehir kısa süre içinde Fransız güdümündeki bir cumhuriyetin başkenti olacaktı.",
  kaynak:"Enciclopedia Italiana, \"Milano\", Treccani https://www.treccani.it/enciclopedia/milano_(Enciclopedia-Italiana)/ — okunan: 1796-05-15" },

{ kimlik:"m-014319","toprak":true,  devlet:"italya-napolyon", t:"1797-07-09", b:"Cisalpine Cumhuriyeti'nin ilanı", tur:"kurulus", onem:4, dunya:3, kapsam:"dis", yer_id:"Milano",
  etiket:["milano","kurulus","siyaset","konu-siyasi"],
  d:"Napolyon, Milano merkezli fethettiği toprakları birleştirip Fransız modelinde bir Cisalpine Cumhuriyeti kurdu; bu, İtalyan topraklarının modern anlamda tek bir devlet çatısı altında birleştirilmesinin ilk (ve kısa ömürlü) denemesiydi.",
  kaynak:"archive.org tam metin arama (FTS), British Museum, Guide to the Exhibition of Historical Medals (1924) [id guidetoexhibitio0000vari] — okunan: Cisalpine Republic 9 July 1797" },

{ kimlik:"m-014768","toprak":true,  devlet:"milano-dukaligi", t:"1815-04-07", b:"Lombardiya-Venedik Krallığı'nın Avusturya'ya bağlanması", tur:"toprak-kayip", onem:4, dunya:3, kapsam:"dis", yer_id:"Milano",
  etiket:["milano","diplomasi","toprak-kayip","konu-askeri","konu-diplomasi"],
  d:"Viyana Kongresi, Milano ve Venedik'i birleştirip Avusturya İmparatorluğu'na bağlı özerk bir Lombardiya-Venedik Krallığı olarak yeniden düzenledi; bu düzenleme, otuz beş yıl sonra İtalyan milliyetçi hareketinin en büyük hedef tahtası hâline gelecekti.",
  kaynak:"Encyclopaedia Britannica, 'Italy — The restoration period': \"Austria was compensated with Lombardy and Venice ... according to the Final Act of the congress, Francis I of Austria also became king of Lombardy-Venetia. On April 7, 1815, Francis I proclaimed the formation of the kingdom of Lombardy-Venetia\"; toprak devri Nihaî Senet'le (9 Haziran 1815) tescillendi, krallık ilanı 7 Nisan 1815'tir", ic_not_kaynak:"(WebSearch ile alıntılandı)" },

{ kimlik:"m-015441","toprak":true,  devlet:"milano-dukaligi", t:"1848-03-18", b:"Milano'nun Beş Günü — Avusturya garnizonuna karşı ayaklanma", tur:"isyan", onem:4, dunya:3, kapsam:"ic", yer_id:"Milano",
  etiket:["milano","isyan","milliyetcilik","konu-siyasi","konu-isyan"],
  d:"Milano halkı beş gün süren sokak çatışmalarıyla Avusturya garnizonunu şehirden kovdu; ayaklanma, 1848 Avrupa devrimler dalgasının İtalya'daki en etkili patlamalarından biriydi ve Sardinya-Piyemonte'yi I. Bağımsızlık Savaşı'nı açmaya sürükledi.",
  kaynak:"archive.org tam metin arama (FTS), Sigmann, 1848: the romantic and democratic revolutions in Europe (1973) [id 1848romanticdemo0000sigm] — okunan: 18-22 Mart (Beş Gün)" },

{ kimlik:"m-015668","toprak":true,  devlet:"milano-dukaligi", t:"1859-06-08", b:"Piyemonte-Fransız kuvvetlerinin Milano'ya girmesi", tur:"isgal", onem:5, dunya:4, kapsam:"dis", yer_id:"Milano",
  etiket:["milano","milliyetcilik","askeri","konu-askeri","konu-siyasi"],
  d:"Magenta zaferinin ardından II. Vittorio Emanuele ve III. Napolyon, coşkuyla karşılandıkları Milano'ya birlikte girdi; Avusturya'nın kırk dört yıllık Lombardiya yönetimi burada fiilen sona erdi.",
  kaynak:"Treccani, \"Risorgimento\" https://www.treccani.it/enciclopedia/risorgimento/ — okunan: 1859-06-08" },

{ kimlik:"m-015678","toprak":true,  devlet:"milano-dukaligi", t:"1859-11-10", b:"Zürih Antlaşması — Lombardiya'nın Sardinya-Piyemonte'ye bırakılması", tur:"antlasma", onem:4, dunya:3, kapsam:"dis", yer_id:"",
  etiket:["milano","antlasma","son","konu-siyasi","konu-diplomasi"],
  d:"II. Bağımsızlık Savaşı'nı resmen sonlandıran antlaşma, Avusturya'nın Lombardiya'dan (Venedik hariç) çekilmesini ve bölgenin Sardinya-Piyemonte'ye katılmasını tescil etti; Milano Dükalığı'nın bağımsız-taşra tarihi burada son buldu, şehir birleşecek İtalya'nın en büyük sanayi merkezi olacaktı.",
  kaynak:"Dizionario Biografico degli Italiani, 'Paglia, Enrico' (Treccani), https://www.treccani.it/enciclopedia/enrico-paglia_(Dizionario-Biografico)/ · Dizionario di Storia (2010), 'Lombardo-Veneto, regno' (Treccani), https://www.treccani.it/enciclopedia/regno-lombardo-veneto_(Dizionario-di-Storia)/ (19.12.2026 okundu). Kaynağın verdiği: 10 Kasım 1859", yer_id:"Zürih", ic_not:"16.12 MAC OKUYUCU K5 [teyit]: Mac okuyucu (K5, E-56) BULUNDU, tek kaynak, çift teyit YOK: 10 Kasım 1859; \"Le 10 novembre fut signée à Zurich la paix\"; HLS Autriche, https://hls-dhs-dss.ch/fr/articles/046995/" },

// ══════════════════════════════════════════════════════════════════
// V. FLORANSA CUMHURİYETİ / TOSKANA BÜYÜK DÜKALIĞI (Floransa) — Medici
// ══════════════════════════════════════════════════════════════════

{ kimlik:"m-007788","toprak":false,  devlet:"floransa", t:"1293-01-18", b:"Adalet Kararnâmeleri — lonca yönetiminin pekişmesi", tur:"anayasa", onem:4, dunya:2, kapsam:"ic", yer_id:"Floransa",
  etiket:["floransa","anayasa","reform","konu-islahat","konu-hukuk"],
  d:"Floransa, soylu (magnat) ailelerin siyasî haklarını kısıtlayıp yönetimi tüccar ve zanaatkâr loncalarının (popolo) eline veren kararnâmeleri kabul etti; cumhuriyetin sonraki iki asırlık lonca-temelli siyasî yapısının hukukî temelini attı.",
  kaynak:"Guido Pampaloni, 'Ordinamenti di Giustizia', Enciclopedia Dantesca (1970), Treccani, https://www.treccani.it/enciclopedia/ordinamenti-di-giustizia_(Enciclopedia-Dantesca)/ (19.12.2026 okundu). Kaynağın verdiği: Ocak 1293 · 30.12.2026 gün teyidi: aynı madde, asıl nüsha Konseylerce 18 Ocak 1293'te onaylandı; Enciclopedia Italiana «Firenze» de 18 Ocak 1293 verir [atlas günü 1293-01-01 → 1293-01-18]", ic_not:"16.12 MAC OKUYUCU K5 [teyit]: Mac okuyucu (K5, E-57) BULUNDU, tek kaynak, çift teyit YOK: (yıl); 1293; \"La severa politica antimagnatizia degli anni 1293-95\"; DBI Giano della Bella, T giano-della-bella_(Dizionario-Biografico)/" },

{ kimlik:"m-007896","toprak":false,  devlet:"floransa", t:"1302-03-10", b:"Dante Alighieri'nin sürgün edilmesi", tur:"siyaset", onem:4, dunya:2, kapsam:"ic", yer_id:"Floransa",
  etiket:["floransa","kultur","siyaset","konu-siyasi","konu-kultur","konu-demografi"],
  d:"Beyaz Guelph hizbinin bir üyesi olan Dante, Kara Guelph'lerin şehri ele geçirmesiyle rüşvet suçlamasıyla gıyaben mahkûm edildi ve bir daha Floransa'ya dönemedi. Sürgün, İtalyan edebiyatının kurucu eseri sayılan \"İlahi Komedya\"nın yazılmasının dolaylı sebebi oldu.",
  kaynak:"Treccani, Dizionario Biografico degli Italiani (DBI), Dante Alighieri, https://www.treccani.it/enciclopedia/dante-alighieri_(Dizionario-Biografico)/ — okunan: 10 marzo 1302 ölüm cezası hükmü (ilk hüküm Ocak 1302 sonu)" },

{ kimlik:"m-008410","toprak":false,  devlet:"floransa", t:"1348-01-01", b:"Kara Ölüm'ün Floransa'yı vurması", tur:"salgin", onem:4, dunya:3, kapsam:"ic", yer_id:"Floransa",
  etiket:["floransa","kriz","kultur","konu-siyasi","konu-kultur","afet","afet-salgin"],
  d:"Veba, Floransa nüfusunun belki de yarısını birkaç ay içinde silip süpürdü. Şehirdeki yıkımın tanıklığı, Giovanni Boccaccio'nun on genç Floransalının vebadan kaçıp anlattığı yüz hikâyeyi topladığı \"Decameron\"a doğrudan ilham verecekti — İtalyan düzyazısının kurucu eserlerinden biri.",
  kaynak:"Enciclopedia Italiana, \"Firenze\", Treccani https://www.treccani.it/enciclopedia/firenze_(Enciclopedia-Italiana)/ — okunan: 1348" },

{ kimlik:"m-008743","toprak":false,  devlet:"floransa", t:"1378-07-20", b:"Ciompi İsyanı — yün işçilerinin ayaklanması", tur:"isyan", onem:4, dunya:2, kapsam:"ic", yer_id:"Floransa",
  etiket:["floransa","isyan","sosyal","konu-isyan","konu-sosyal"],
  d:"Loncalara bile kabul edilmeyen alt tabaka yün işçileri (ciompi) ayaklanıp kısa süreliğine kendi temsilcilerini yönetime soktu; Avrupa tarihinin en erken belgelenmiş işçi ayaklanmalarından biri sayılır. Hareket birkaç yıl içinde bastırıldı ama loncasız emekçilerin siyasî talebini ilk kez gündeme getirdi.",
  kaynak:"Treccani, Enciclopedia Italiana on line, ciompi, https://www.treccani.it/enciclopedia/ciompi/ — okunan: 20 luglio 1378" },

{ kimlik:"m-009019","toprak":false,  devlet:"floransa", t:"1397-01-01", b:"Medici Bankası'nın kurulması", tur:"ekonomi", onem:5, dunya:3, kapsam:"ic", yer_id:"Floransa",
  etiket:["floransa","ekonomi","hanedan","konu-hanedan","konu-ekonomi"],
  d:"Giovanni di Bicci de' Medici, ailenin bankacılık işini Floransa'da kurumsallaştırdı; şube ağı kısa sürede Roma'dan Londra'ya, Bruges'e kadar uzanacak ve Medici hanedanının servetinin (dolayısıyla siyasî iktidarının) temeli olacaktı. Banka, papalık maliyesinin de fiilen kasadarı hâline geldi.",
  kaynak:"Dizionario Biografico degli Italiani, \"Medici, Giovanni di Bicci de'\", Treccani https://www.treccani.it/enciclopedia/giovanni-di-bicci-de-medici_res-0d7a7119-9b6c-11e6-9e53-00271042e8d9_(Dizionario-Biografico)/ — okunan: 1397" },

{ kimlik:"m-009079","toprak":false,  devlet:"floransa", t:"1401-01-01", b:"Vaftizhane kapı yarışması — Rönesans'ın simgesel açılışı", tur:"kultur", onem:3, dunya:3, kapsam:"ic", yer_id:"Floransa",
  etiket:["floransa","kultur","kultur","konu-kultur"],
  d:"Floransa Katedrali Vaftizhanesi'nin bronz kapılarını yapacak sanatçıyı belirlemek için düzenlenen yarışmayı Lorenzo Ghiberti, rakibi Filippo Brunelleschi'ye karşı kazandı; yarışma, sanat tarihçilerince Rönesans'ın Floransa'daki simgesel başlangıç noktalarından biri sayılır. Yenilen Brunelleschi enerjisini mimarîye yöneltip otuz beş yıl sonra kubbeyi inşa edecekti.",
  kaynak:"archive.org tam metin arama (FTS), Hollingsworth, Patronage in Renaissance Italy (1994) [id patronageinrenai0000holl] — okunan: 1401 Vaftizhane kapıları yarışması [yalnız yıl/ay teyitli; gün kaynakta okunmadı — atlas günü teyitsiz] · 30.12.2026: DBI «Ghiberti, Lorenzo» arandı, gün bulunamadı" },

{ kimlik:"m-009509","toprak":false,  devlet:"floransa", t:"1434-09-26", b:"Cosimo de' Medici'nin sürgünden dönüp fiilî iktidarı ele geçirmesi", tur:"hukumdar", onem:5, dunya:3, kapsam:"ic", yer_id:"Floransa",
  etiket:["floransa","hanedan","kurulus","konu-siyasi","konu-hanedan","konu-demografi"],
  d:"Rakip Albizzi ailesince bir yıl önce sürgüne gönderilen Cosimo, müttefiklerinin şehirdeki yeni seçim sonuçlarıyla geri çağrılıp Floransa'ya döndü ve resmî bir unvan taşımadan, cumhuriyetin kurumlarını arkadan yöneterek fiilî hükümdar hâline geldi. Medici hanedanının altmış yıl sürecek (aralıklı) hâkimiyeti burada başlar.",
  kaynak:"TDV İslâm Ansiklopedisi, «toskana» (islamansiklopedisi.org.tr/toskana) [yalnız yıl teyitli; gün teyitsiz] · 30.12.2026: DBI «Medici, Cosimo» (yalnız Eylül 1434), DBI «Albizzi, Rinaldo», F. Ricciardelli, Hispania 2015 arandı, gün bulunamadı" },

{ kimlik:"m-009527","toprak":false,  devlet:"floransa", t:"1436-03-25", b:"Floransa Katedrali kubbesinin açılışı", tur:"mimari", onem:4, dunya:4, kapsam:"ic", yer_id:"Floransa",
  etiket:["floransa","mimari","kultur","imar","konu-kultur","konu-imar"],
  d:"Filippo Brunelleschi'nin, Roma'dan beri hiçbir mimarın çözemediği kadar geniş bir açıklığı iskelesiz kubbeyle örtme problemini yeni bir çifte-kabuk tekniğiyle çözmesiyle inşa edilen kubbe, Papa IV. Eugenius tarafından resmen açılıp katedral kutsandı. Yapı, mühendislik tarihinde bir dönüm noktası ve Floransa Rönesansı'nın en görünür simgesi oldu.",
  kaynak:"Opera di Santa Maria del Fiore (Floransa Katedrali'nin resmî kurumu, WebFetch ile okundu): \"Il 25 marzo 1436 veniva consacrata Santa Maria del Fiore\" (Papa IV. Eugenius tarafından); Encyclopaedia Britannica 'The Duomo': \"The completed structure was consecrated in 1436\" — Treccani'de bu tarihi doğrudan veren sayfa bulunamadı, doğrulama kurumsal kaynak+Britannica ile yapıldı", ic_not_kaynak:"(WebSearch)" },

{ kimlik:"m-009560","toprak":false,  devlet:"floransa", t:"1439-07-06", b:"Floransa Konsili — Doğu-Batı kilise birliği bildirisi", tur:"din", onem:4, dunya:4, kapsam:"dis", yer_id:"Floransa",
  etiket:["floransa","din","diplomasi","konu-diplomasi","konu-din"],
  d:"Bizans İmparatoru VIII. İoannis ve Ortodoks kilisesi temsilcilerinin katıldığı konsil, Katolik ve Ortodoks kiliselerini birleştiren Laetentur Caeli bildirisini imzaladı; birlik Bizans'ta halk tarafından reddedilip fiilen uygulanamasa da, konsilin Floransa'da toplanması şehri kısa süreliğine Hristiyan dünyasının diplomatik merkezine dönüştürdü ve Bizanslı bilginlerin getirdiği Yunan elyazmaları Floransa hümanizmini besledi.",
  kaynak:"Enciclopedia Italiana, \"Ferrara-Firenze, Concilio di\" (P. Paschini), Treccani https://www.treccani.it/enciclopedia/concilio-di-ferrara-firenze_(Enciclopedia-Italiana)/ — okunan: 1439-07-06" },

{ kimlik:"m-009935","toprak":false,  devlet:"floransa", t:"1469-12-02", b:"Lorenzo de' Medici'nin ('Muhteşem') iktidara gelmesi", tur:"hukumdar", onem:4, dunya:3, kapsam:"ic", yer_id:"Floransa",
  etiket:["floransa","hanedan","kultur","konu-hanedan","konu-kultur"],
  d:"Babası Piero'nun ölümüyle yirmi yaşındaki Lorenzo, Medici hanedanının başına geçti; yirmi üç yıl sürecek yönetimi boyunca hem İtalya'nın diplomatik dengesinin kilit ismi hem de Botticelli, genç Michelangelo gibi sanatçıların en cömert hamisi olacaktı — Floransa Rönesansı'nın zirve dönemi onun adıyla anılır.",
  kaynak:"Dizionario Biografico degli Italiani, \"Medici, Lorenzo de'\", Treccani https://www.treccani.it/enciclopedia/lorenzo-de-medici_(Dizionario-Biografico)/ ; Enciclopedia Italiana https://www.treccani.it/enciclopedia/medici-lorenzo-de-detto-il-magnifico_(Enciclopedia-Italiana)/ — okunan: 1469-12-02 · 30.12.2026 gün teyidi: DBI «Medici, Lorenzo de'», https://www.treccani.it/enciclopedia/lorenzo-de-medici_(Dizionario-Biografico)/ : Piero'nun ölümü 2 Aralık 1469" },

{ kimlik:"m-010049","toprak":false,  devlet:"floransa", t:"1478-04-26", b:"Pazzi Komplosu", tur:"kriz", onem:4, dunya:3, kapsam:"ic", yer_id:"Floransa",
  etiket:["floransa","kriz","din","konu-siyasi","konu-din"],
  d:"Rakip Pazzi ailesinin, papalığın da örtülü desteğiyle düzenlediği suikast girişiminde Lorenzo'nun kardeşi Giuliano katedralde bıçaklanarak öldürüldü, Lorenzo yaralı kurtuldu. Komplocuların acımasızca cezalandırılması ve Papa'nın Floransa'yı aforoz etmesiyle patlak veren kriz, iki yıl süren bir savaşa dönüştü.",
  kaynak:"Treccani, Dizionario Biografico degli Italiani (DBI), Lorenzo de' Medici, https://www.treccani.it/enciclopedia/lorenzo-de-medici_(Dizionario-Biografico)/ — okunan: domenica 26 apr. 1478" },

{ kimlik:"m-010263","toprak":false,  devlet:"floransa", t:"1494-11-09", b:"Medicilerin sürgün edilmesi", tur:"bolunme", onem:5, dunya:2, kapsam:"ic", yer_id:"Floransa",
  etiket:["floransa","kriz","hanedan","konu-siyasi","konu-hanedan","konu-demografi"],
  d:"Charles VIII'in İtalya'yı işgali sırasında Fransızlara karşı zayıf duruşuyla halkın güvenini kaybeden Piero de' Medici, şehirden kovuldu; Medici bankasının malları yağmalandı. Cumhuriyet, keşiş Girolamo Savonarola'nın giderek artan dinî-siyasî etkisi altına girecekti.",
  kaynak:"Treccani, Dizionario Biografico degli Italiani (DBI), Savonarola, https://www.treccani.it/enciclopedia/girolamo-savonarola_(Dizionario-Biografico)/ ; Treccani, Enciclopedia Italiana on line, piero-de-medici — okunan: 9 novembre 1494" },

{ kimlik:"m-010283","toprak":false,  devlet:"floransa", t:"1497-02-07", b:"'Kibirler Ateşi' — Savonarola'nın gösterişe karşı ayini", tur:"din", onem:3, dunya:2, kapsam:"ic", yer_id:"Floransa",
  etiket:["floransa","din","kultur","konu-din","konu-kultur"],
  d:"Savonarola'nın çağrısıyla toplanan Floransalılar, kozmetik, kumar aletleri, \"ahlâksız\" kitaplar ve resimleri (kimi Botticelli tuvalleri dâhil olduğu iddia edilir) meydanda topluca yaktı; ünlü vaizin şehir üzerindeki dinî-otoriter etkisinin zirvesiydi — bir yıldan az sürede kendisi de aforoz edilip idam edilecekti.",
  kaynak:"Treccani, Dizionario Biografico degli Italiani (DBI), Savonarola (aynı madde) — okunan: 7 febbraio (martedì grasso) 1497" },

{ kimlik:"m-010301","toprak":false,  devlet:"floransa", t:"1498-05-23", b:"Savonarola'nın idamı", tur:"olum", onem:4, dunya:2, kapsam:"ic", yer_id:"Floransa",
  etiket:["floransa","din","kriz","konu-siyasi","konu-kisiler","konu-din"],
  d:"Papa VI. Alexander'ı sapkınlıkla suçlayan ve aforoz edilen Savonarola, Floransa halkının da desteğini yitirince yargılanıp asılarak ve cesedi yakılarak idam edildi. Cumhuriyet bir süre daha (Medicisiz) yönetime devam etti.",
  kaynak:"Treccani, Dizionario Biografico degli Italiani (DBI), Savonarola (aynı madde) — okunan: 23 maggio 1498" },

{ kimlik:"m-010530","toprak":false,  devlet:"floransa", t:"1512-09-01", b:"Medicilerin İspanyol desteğiyle dönüşü", tur:"hukumdar", onem:4, dunya:2, kapsam:"dis", yer_id:"Floransa",
  etiket:["floransa","hanedan","askeri","konu-askeri","konu-hanedan"],
  d:"Kutsal İttifak'ın parçası olarak İspanyol kuvvetleri yakındaki Prato'yu acımasızca yağmalayınca Floransa direnmeden teslim oldu; Medici hanedanı on sekiz yıllık aradan sonra İspanyol süngüsünün gölgesinde şehre geri döndü.",
  kaynak:"Dizionario Biografico degli Italiani, \"Medici, Giuliano de'\", Treccani https://www.treccani.it/enciclopedia/giuliano-de-medici_(Dizionario-Biografico)/ ; DBI \"Leone X\" https://www.treccani.it/enciclopedia/papa-leone-x_(Dizionario-Biografico)/ — okunan: 1512-09-01" },

{ kimlik:"m-010536","toprak":false,  devlet:"floransa", t:"1513-01-01", b:"Machiavelli'nin 'Prens'i yazması", tur:"felsefe", onem:4, dunya:3, kapsam:"ic", yer_id:"Floransa",
  etiket:["floransa","felsefe","kultur","konu-din","konu-kultur"],
  d:"Medicilerin dönüşüyle görevinden atılan diplomat Niccolò Machiavelli, kırsaldaki sürgününde İtalyan Savaşları'nın kaotik siyasetini gözlemleyerek \"Il Principe\"yi kaleme aldı; eser (1532'de ölümünden sonra basılacak) siyaset felsefesinde ahlâkı iktidarın gerçekliğinden ayıran modern yaklaşımın kurucu metinlerinden biri sayılır.",
  kaynak:"Treccani, \"Machiavelli, Niccolo\" https://www.treccani.it/enciclopedia/niccolo-machiavelli/ — okunan: 1513 [yalnız yıl/ay teyitli; gün kaynakta okunmadı — atlas günü teyitsiz] · 30.12.2026: kaynakta gösterilen Treccani/akademik sayfa (Machiavelli) arandı, gün bulunamadı" },

{ kimlik:"m-010840","toprak":false,  devlet:"floransa", t:"1527-05-17", b:"Medicilerin ikinci kez kovulması — cumhuriyetin geri gelişi", tur:"bolunme", onem:4, dunya:2, kapsam:"ic", yer_id:"Floransa",
  etiket:["floransa","kriz","hanedan","konu-siyasi","konu-hanedan"],
  d:"Roma'nın Yağmalanması haberi Floransa'ya ulaşınca (Medici Papa VII. Clement'in başına gelen felaket, ailenin şehirdeki itibarını da sarstı) halk yeniden ayaklanıp Medicileri kovdu ve cumhuriyeti yeniden ilan etti; bu son cumhuriyet deneyi üç yıl sürecekti.",
  kaynak:"Dizionario Biografico degli Italiani, \"Capponi, Niccolo\", Treccani https://www.treccani.it/enciclopedia/niccolo-capponi_(Dizionario-Biografico)/ — okunan: 1527-05-17 · 30.12.2026 gün teyidi: DBI «Capponi, Niccolò», https://www.treccani.it/enciclopedia/niccolo-capponi_(Dizionario-Biografico)/ : Medicilerin şehirden ayrılışı 17 Mayıs 1527 [atlas günü 1527-05-16 → 1527-05-17]" },

{ kimlik:"m-010886","toprak":true,  devlet:"floransa", t:"1530-08-12", b:"İmparator kuşatmasıyla cumhuriyetin düşmesi", tur:"kusatma", onem:5, dunya:2, kapsam:"dis", yer_id:"Floransa",
  etiket:["floransa","askeri","kriz","konu-askeri","konu-siyasi"],
  d:"İmparator V. Karl ile barışan Papa VII. Clement'in isteğiyle İmparatorluk kuvvetleri Floransa'yı on ay kuşattı; açlıktan tükenen şehir teslim oldu. Cumhuriyet böylece kesin olarak sona erdi; İmparator, genç Alessandro de' Medici'yi şehrin ilk kalıtsal dükü ilan edecekti.",
  kaynak:"archive.org tam metin arama (FTS), Blockmans, Emperor Charles V 1500-1558 (2002) [id emperorcharlesv10000bloc]; Vecchi, Michelangelo (1990) — okunan: 12 August 1530 Florence surrendered" },

{ kimlik:"m-010996","toprak":true,  devlet:"toskana", t:"1537-01-09", b:"Cosimo I'in dük olması", tur:"hukumdar", onem:4, dunya:2, kapsam:"ic", yer_id:"Floransa",
  etiket:["floransa","hanedan","konu-hanedan"],
  d:"Alessandro'nun bir akrabası tarafından suikastle öldürülmesinin ardından on yedi yaşındaki Cosimo dük ilan edildi; kısa sürede rakip cumhuriyetçileri Montemurlo'da yenip iktidarını pekiştirdi ve Toskana'yı otuz yedi yıl boyunca merkezî bir bürokratik devlete dönüştürecekti.",
  kaynak:"Encyclopaedia Britannica 11. baskı (1911) «Italy», https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Italy (19.12.2026 okundu). Kaynağın verdiği: 1537 (Alessandro'nun öldürülmesi üzerine Cosimo dük yapıldı; gün yok) · 30.12.2026 gün teyidi: DBI «Cosimo I de' Medici», https://www.treccani.it/enciclopedia/cosimo-i-de-medici-duca-di-firenze-granduca-di-toscana_(Dizionario-Biografico)/ : seçim 9 Ocak 1537 (6 Ocak Alessandro'nun öldürülme gecesidir) [atlas günü 1537-01-06 → 1537-01-09]" },

{ kimlik:"m-011509", devlet:"toskana", t:"1569-08-27", b:"Toskana Büyük Dükalığı unvanının kabulü", tur:"kurulus", onem:5, dunya:3, kapsam:"ic", yer_id:"Floransa",
  etiket:["floransa","toskana","hanedan","konu-siyasi","konu-hanedan"],
  d:"Papa V. Pius, Cosimo I'i \"Toskana Büyük Dükü\" unvanıyla taçlandırdı; Floransa merkezli devlet böylece bölgesel bir dükalıktan resmî bir büyük dükalığa yükseldi — Avrupa hanedan hiyerarşisinde krallığın hemen altındaki en yüksek unvanlardan biriydi.",
  kaynak:"Dizionario Biografico degli Italiani, 'Pio V, papa, santo' (Treccani), https://www.treccani.it/enciclopedia/pio-v-papa-santo_(Dizionario-Biografico)/ · Dizionario Biografico degli Italiani, 'Cosimo I de' Medici' (Treccani; taç giyme 5 Mart 1570), https://www.treccani.it/enciclopedia/cosimo-i-de-medici-duca-di-firenze-granduca-di-toscana_(Dizionario-Biografico)/ (19.12.2026 okundu). Kaynağın verdiği: 27 Ağustos 1569 (bula)", ic_not:"16.12 MAC OKUYUCU K5 [teyit]: Mac okuyucu (K5, E-58) BULUNDU, tek kaynak, çift teyit YOK: 27 Ağustos 1569; \"la bolla con cui il 27 agosto 1569 Pio V\"; DBI Pio V, T pio-v-papa-santo_(Dizionario-Biografico)/" },

{ kimlik:"m-012095","toprak":false,  devlet:"toskana", t:"1610-03-13", b:"Galileo'nun 'Sidereus Nuncius'unun yayımlanması", tur:"bilim", onem:4, dunya:4, kapsam:"ic", yer_id:"Floransa",
  etiket:["floransa","bilim","kultur","konu-bilim","konu-kultur"],
  d:"Padova'da teleskopla yaptığı gözlemleri (Jüpiter'in dört uydusu, Ay'ın engebeli yüzeyi) yayımlayan Galileo, kısa süre sonra Toskana Büyük Dükü'nün baş matematikçisi ve filozofu unvanıyla Floransa'ya döndü. Medici sarayının himayesi, gözlemsel astronominin kilise doktrinine meydan okumasının kurumsal zeminini oluşturdu.",
  kaynak:"Dizionario Biografico degli Italiani, \"Galilei, Galileo\", Treccani https://www.treccani.it/enciclopedia/galileo-galilei_(Dizionario-Biografico)/ ; Enciclopedia Italiana https://www.treccani.it/enciclopedia/galileo-galilei_(Enciclopedia-Italiana)/ — okunan: 1610-03 [yalnız yıl/ay teyitli; gün kaynakta okunmadı — atlas günü teyitsiz] · 30.12.2026: DBI ve Enc. Italiana «Galilei» (yalnız Mart 1610) arandı, gün bulunamadı" },

{ kimlik:"m-013501", devlet:"toskana", t:"1737-07-09", b:"Medici hanedanının sona ermesi", tur:"bolunme", onem:5, dunya:2, kapsam:"ic", yer_id:"Floransa",
  etiket:["floransa","toskana","hanedan","konu-siyasi","konu-hanedan"],
  d:"Son Medici büyük dükü Gian Gastone'nin varissiz ölümüyle, iki buçuk asırlık Medici hâkimiyeti sona erdi; taç önceden yapılan Avrupa diplomatik anlaşmaları uyarınca Habsburg-Lorraine hanedanına geçti — dükalık artık Viyana'dan atanan bir naip tarafından yönetilecekti.",
  kaynak:"TDV İslâm Ansiklopedisi, «toskana» (islamansiklopedisi.org.tr/toskana) · 30.12.2026 gün teyidi: DBI «Gian Gastone de' Medici», https://www.treccani.it/enciclopedia/gian-gastone-i-de-medici-granduca-di-toscana_(Dizionario-Biografico)/ : ölüm 9 Temmuz 1737" },

{ kimlik:"m-014058","toprak":false,  devlet:"toskana", t:"1786-11-30", b:"Toskana'nın ölüm cezasını kaldıran ilk Avrupa devleti olması", tur:"kanun", onem:4, dunya:4, kapsam:"ic", yer_id:"Floransa",
  etiket:["floransa","toskana","hukuk","reform","konu-islahat","konu-hukuk"],
  d:"Büyük Dük Pietro Leopoldo (sonradan İmparator II. Leopold), Cesare Beccaria'nın \"Suçlar ve Cezalar Hakkında\" eserinden etkilenerek yeni ceza kanununda idam cezasını ve işkenceyi kaldırdı; Toskana böylece modern tarihte ölüm cezasını resmen ilga eden ilk devlet oldu — Avrupa hukuk tarihinde bir dönüm noktasıdır.",
  kaynak:"Dizionario Biografico degli Italiani, \"Pietro Leopoldo d'Asburgo-Lorena\", Treccani https://www.treccani.it/enciclopedia/pietro-leopoldo-d-asburgo-lorena-granduca-di-toscana-poi-imperatore-del-sacro-romano-impero-come-leopoldo-ii_(Dizionario-Biografico)/ — okunan: 1786-11-30" },

{ kimlik:"m-014374","toprak":true,  devlet:"toskana", t:"1799-03-25", b:"Fransız işgali — Fransızlar Floransa'ya girdi", tur:"isgal", onem:3, dunya:2, kapsam:"dis", yer_id:"Floransa",
  etiket:["floransa","toskana","isgal","konu-askeri"],
  d:"1799 Mart'ında Fransız kuvvetleri Toskana'nın tamamını işgale başladı ve 25 Mart'ta direnişle karşılaşmadan Floransa'ya girdi; kendisine ülkeyi terk etmesi bildirilen Büyük Dük III. Ferdinando 27 Mart'ta Viyana'ya ayrıldı. Etruria Krallığı bu işgalle kurulmadı: Toskana, 1801 Lunéville Barışı uyarınca Parma infantı Ludovico'ya verilecekti.",
  kaynak:"Dizionario Biografico degli Italiani, «Ferdinando III di Asburgo-Lorena», Treccani https://www.treccani.it/enciclopedia/ferdinando-iii-di-asburgo-lorena-granduca-di-toscana_(Dizionario-Biografico)/ (30.12.2026 okundu): 16 Mart 1799 işgal başladı, 25 Mart Floransa'ya giriş, 27 Mart büyük dükün ayrılışı; Lunéville (9 Şubat 1801) Toskana'yı Ludovico'ya verdi · DBI «Maria Luisa di Borbone, regina d'Etruria»: Ağustos 1801'de Floransa'da Etruria kralı" },

{ kimlik:"m-014749","toprak":true,  devlet:"toskana", t:"1814-05-01", b:"Habsburg-Lorraine restorasyonu", tur:"kurulus", onem:3, dunya:1, kapsam:"dis", yer_id:"Floransa",
  etiket:["floransa","toskana","diplomasi","konu-siyasi","konu-diplomasi"],
  d:"Napolyon'un düşüşüyle Viyana Kongresi, Toskana Büyük Dükalığı'nı Habsburg-Lorraine hanedanına iade etti; büyük dükalık, İtalyan yarımadasının en istikrarlı ve göreceli olarak reformcu yönetimlerinden biri olarak bir kez daha kırk beş yıl sürecekti.",
  kaynak:"Encyclopaedia Britannica 11. baskı (1911) «Italy», https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Italy (19.12.2026 okundu). Kaynağın verdiği: 1814-15 Paris/Viyana düzenlemesi (Paris Antlaşması 12 Haziran 1814, Viyana Nihai Senedi 9 Haziran 1815); gün yok [olay teyitli; tarih teyitsiz] · 30.12.2026: DBI «Ferdinando III» (Floransa'ya dönüş 17 Eylül 1814), Enc. Italiana (Toskana'ya Nisan 1814'te yeniden hükümdar); gün 1814-09-01 → 1814-05-01: Rospigliosi'nin III. Ferdinando adına devralması (storiadifirenze.org, Comune di Firenze; m-991007 ve yerleşim kırılması aynı gün)" },

{ kimlik:"m-015660","toprak":true,  devlet:"toskana", t:"1859-04-27", b:"Büyük Dük II. Leopold'un devrilmesi", tur:"isyan", onem:5, dunya:3, kapsam:"ic", yer_id:"Floransa",
  etiket:["floransa","toskana","milliyetcilik","konu-siyasi","konu-isyan"],
  d:"II. Bağımsızlık Savaşı'nın patlak vermesiyle Floransa'da milliyetçi bir hareket, Büyük Dük II. Leopold'u kansız biçimde tahttan indirip geçici bir hükümet kurdu; Toskana böylece kendi isteğiyle Piyemonte önderliğindeki birleşme sürecine katılan ilk devletlerden biri oldu.",
  kaynak:"Treccani, DBI, Leopoldo II d'Asburgo-Lorena, https://www.treccani.it/enciclopedia/leopoldo-ii-di-asburgo-lorena-granduca-di-toscana_(Dizionario-Biografico)/ — okunan: 27 apr. 1859 Büyük Dük Toskana'yı terk etti" },

{ kimlik:"m-015688","toprak":true,  devlet:"toskana", t:"1860-03-22", b:"Halkoylamasıyla Sardinya-Piyemonte'ye katılım", tur:"birlesme", onem:5, dunya:4, kapsam:"ic", yer_id:"Floransa",
  etiket:["floransa","toskana","milliyetcilik","anayasa","konu-siyasi","konu-islahat","konu-hukuk"],
  d:"Toskana'da yapılan halkoylamasında ezici çoğunluk Sardinya-Piyemonte Krallığı'na katılım yönünde oy kullandı; üç asırlık ayrı Toskana devleti tarihi burada resmen son buldu.",
  kaynak:"Treccani, 'I plebisciti e le elezioni', L'Unificazione, https://www.treccani.it/enciclopedia/i-plebisciti-e-le-elezioni_(L'Unificazione)/ · Enciclopedia Italiana (1935), 'Plebiscito' (Treccani), https://www.treccani.it/enciclopedia/plebiscito_(Enciclopedia-Italiana)/ (19.12.2026 okundu): 22 Mart 1860 (kralın kabulü); plebisit 11-12 Mart · Önceki: Dizionario di Storia (2010), 'Toscana' (Treccani), https://www.treccani.it/enciclopedia/toscana_(Dizionario-di-Storia)/ · Enciclopedia Italiana (1935), 'Plebiscito', https://www.treccani.it/enciclopedia/plebiscito_(Enciclopedia-Italiana)/ (19.12.2026 okundu). Kaynağın verdiği: Plebisit 11-12 Mart 1860 (EI) / 15 Mart 1860 (Dizionario di Storia); 22 Mart görülmedi · 30.12.2026: Treccani «I plebisciti», Enc. Italiana «Plebiscito» ve «Toscana» (oylama 11-12 Mart) arandı, gün bulunamadı", ic_not:"Hakemli karar 19.12.2026 (HAVVA, #193): atlas tarihi kaldı. Plebisit 11-12 Mart, kralın kabulü 22 Mart 1860. Ansiklopedi düzeyi; güncel akademik kaynak aranmalı. Önceki not: 16.12 MAC OKUYUCU K5 [teyit]: Mac okuyucu (K5, E-59) KISMEN, tek kaynak, çift teyit YOK: plebisit 11-12 Mart 1860 (EI Toscana: 15 Mart); 22 Mart kararnamesi görülmedi; EI Plebiscito, T plebiscito_(Enciclopedia-Italiana)/ [yalnız yıl/kısmi teyitli; gün teyitsiz olabilir]" },

{ kimlik:"m-015831","toprak":false,  devlet:"italya", t:"1865-02-03", b:"Floransa'nın İtalya Krallığı'nın geçici başkenti olması", tur:"idari", onem:3, dunya:2, kapsam:"ic", yer_id:"Floransa",
  etiket:["floransa","idari","konu-idari"],
  d:"Napolyon III'ün Roma'daki Fransız garnizonunu koruma şartıyla imzalattığı Eylül Sözleşmesi uyarınca, yeni İtalya Krallığı'nın başkenti Torino'dan Floransa'ya taşındı; Floransa, 1870'te Roma'nın alınmasının ardından 1871'de başkent oraya taşınana kadar ülkenin başkenti oldu.",
  kaynak:"Enciclopedia Italiana, \"Parlamento\" https://www.treccani.it/enciclopedia/parlamento_(Enciclopedia-Italiana)/ ; Treccani \"Firenze\" https://www.treccani.it/enciclopedia/firenze/ ; DBI \"Poggi, Giuseppe\" https://www.treccani.it/enciclopedia/giuseppe-poggi_(Dizionario-Biografico)/ — okunan: 1865 [yalnız yıl/ay teyitli; gün kaynakta okunmadı — atlas günü teyitsiz] · 30.12.2026: kaynakta gösterilen Treccani/akademik sayfalar (Parlamento, Firenze, DBI Poggi) arandı, gün bulunamadı" },

// ══════════════════════════════════════════════════════════════════
// VI. SIENA CUMHURİYETİ VE ESTE DEVLETİ (FERRARA/MODENA) — küçük devletler
// ══════════════════════════════════════════════════════════════════

{ kimlik:"m-007355","toprak":false,  devlet:"siena", t:"1260-09-04", b:"Montaperti Savaşı — Siena'nın Floransa'yı ağır yenilgiye uğratması", tur:"savas", onem:5, dunya:2, kapsam:"dis", yer_id:"",
  etiket:["siena","askeri","konu-askeri"],
  d:"Ghibelline (İmparator yanlısı) Siena, sürgündeki Floransalı Ghibellinelerin ve Napoli Kralı Manfred'in desteğiyle Guelph (Papa yanlısı) Floransa ordusunu Montaperti'de ağır bir yenilgiye uğrattı— Dante bu savaşın kanla kızaran Arbia nehrini \\\"İlahi Komedya\\\"da anacaktı. Zafer kısa sürdü: dokuz yıl sonra Floransa aynı ittifak dengesiyle intikamını alacaktı.", ic_not_d:"(Bu olay `data/devletler.js`de zaten kayıtlı; pencere öncesi (1260) olduğu için açılış madde olarak, sonraki dönemin arka planını vermek üzere alındı.)",
  kaynak:"Encyclopaedia Britannica 11. baskı (1911), «Siena», https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Siena (19.12.2026 okundu). Kaynağın verdiği: 4 Eylül 1260", yer_kon:[43.32,11.451], ic_not:"16.12 MAC OKUYUCU K5 [teyit]: Mac okuyucu (K5, E-60) BULUNDU, tek kaynak, çift teyit YOK: 4 Eylül 1260; \"Il 4 settembre 1260 a Montaperti\"; DBI Provenzano Salvani, T provenzano-salvani_(Dizionario-Biografico)/" },

{ kimlik:"m-008411","toprak":false,  devlet:"siena", t:"1348-01-01", b:"Kara Ölüm'ün Siena'yı vurması — katedral genişletme projesinin terki", tur:"salgin", onem:4, dunya:2, kapsam:"ic", yer_id:"",
  etiket:["siena","kriz","mimari","konu-siyasi","konu-imar","afet","afet-salgin"],
  d:"Veba, Siena nüfusunun büyük bir bölümünü öldürdü; şehrin o dönemde Hristiyanlığın en büyük katedrali olmayı hedefleyen devasa genişletme projesi (bugün yalnız yarım kalan duvarlarıyla görülür) işçi ve kaynak kıtlığı yüzünden terk edildi. Salgın öncesi zenginliğinin zirvesindeki cumhuriyet, bu tarihten sonra bir daha eski gücüne kavuşamadı.",
  kaynak:"Treccani \"Siena\" https://www.treccani.it/enciclopedia/siena/ ; Enciclopedia Italiana \"Siena\" https://www.treccani.it/enciclopedia/siena_(Enciclopedia-Italiana)/ — okunan: 1348 [yalnız yıl/ay teyitli; gün kaynakta okunmadı — atlas günü teyitsiz] · 30.12.2026: kaynakta gösterilen Treccani/akademik sayfalar (Siena) arandı, gün bulunamadı", yer_id:"Siena" },

{ kimlik:"m-011277","toprak":true,  devlet:"siena", t:"1555-04-17", b:"Siena'nın Floransa-İspanyol kuvvetlerine teslimi", tur:"son", onem:5, dunya:3, kapsam:"dis", yer_id:"",
  etiket:["siena","askeri","son","konu-askeri","konu-siyasi"],
  d:"Cosimo I'in Floransa'sı ile İspanya'nın müttefik kuvvetleri, on dört ay süren açlık kuşatmasının ardından cumhuriyeti teslim aldı; birkaç yıl sonra Cateau-Cambrésis Antlaşması Siena'yı resmen Toskana Büyük Dükalığı'na kattı. Üç yüz elli yıllık bağımsız cumhuriyet tarihi böylece sona erdi.",
  kaynak:"Enciclopedia Italiana (1936), «Siena», Treccani, https://www.treccani.it/enciclopedia/siena_(Enciclopedia-Italiana)/ (19.12.2026 okundu). Kaynağın verdiği: 17 Nisan 1555", yer_id:"Siena", ic_not:"16.12 MAC OKUYUCU K5 [teyit]: Mac okuyucu (K5, E-61) BULUNDU, tek kaynak, çift teyit YOK: 17 Nisan 1555; \"si arrese a C. I il 17 apr. 1555\"; DBI Cosimo I, T cosimo-i-de-medici-duca-di-firenze-granduca-di-toscana_(Dizionario-Biografico)/" },

{ kimlik:"m-006983","toprak":true,  devlet:"ferrara", t:"1240-01-01", b:"Este ailesinin Ferrara'da beyliğini kurması", tur:"kurulus", onem:4, dunya:1, kapsam:"ic", yer_id:"",
  etiket:["ferrara","este","kurulus","konu-siyasi"],
  d:"Kuzey İtalya'nın en eski hanedanlarından biri olan Este ailesi, Po nehri deltasındaki Ferrara'da kalıcı bir senyörlük kurdu; hanedan sonraki altı asır boyunca Rönesans İtalya'sının en uzun ömürlü küçük saraylarından birini yönetecekti.",
  kaynak:"Dizionario Biografico degli Italiani, 'Salinguerra Torelli' (Treccani), https://www.treccani.it/enciclopedia/salinguerra-torelli_(Dizionario-Biografico)/ (19.12.2026 okundu). Kaynağın verdiği: Haziran 1240 [yalnız yıl ve ay teyitli; gün teyitsiz] · 30.12.2026: DBI «Salinguerra Torelli», Enc. Italiana «Ferrara» (yalnız yıl/ay) arandı, gün bulunamadı", yer_id:"Ferrara", ic_not:"16.12 MAC OKUYUCU K5 [teyit]: Mac okuyucu (K5, E-62) BULUNDU, tek kaynak, çift teyit YOK: (yıl); Haziran 1240; \"nel giugno del 1240 ... il plurisecolare dominio estense\"; DBI Salinguerra Torelli, T salinguerra-torelli_(Dizionario-Biografico)/ [yalnız yıl/kısmi teyitli; gün teyitsiz olabilir]" },

{ kimlik:"m-009955", devlet:"ferrara", t:"1471-04-14", b:"Papalık'ın 'Ferrara Dükü' unvanını tanıması", tur:"kurulus", onem:3, dunya:1, kapsam:"ic", yer_id:"",
  etiket:["ferrara","este","hanedan","konu-siyasi","konu-hanedan"],
  d:"Papa, Este hanedanının beyliğini resmen dükalık statüsüne yükseltti; Ferrara sarayı bu dönemde İtalya'nın en zengin edebiyat ve müzik merkezlerinden birine dönüşecekti.",
  kaynak:"Dizionario Biografico degli Italiani, 'Borso d'Este' (Treccani), https://www.treccani.it/enciclopedia/borso-d-este-duca-di-modena-reggio-e-ferrara_(Dizionario-Biografico)/ (19.12.2026 okundu). Kaynağın verdiği: 14 Nisan 1471 (Roma, yatırım töreni) · 30.12.2026 gün teyidi: DBI «Borso d'Este», https://www.treccani.it/enciclopedia/borso-d-este-duca-di-modena-reggio-e-ferrara_(Dizionario-Biografico)/ : yatırım töreni 14 Nisan 1471", yer_id:"Roma", ic_not:"16.12 MAC OKUYUCU K5 [teyit]: Mac okuyucu (K5, E-63) BULUNDU, tek kaynak, çift teyit YOK: (yıl); 14 Nisan 1471 (yatırım töreni); \"a Roma il 14 apr. 1471\"; DBI Borso d'Este, T borso-d-este-duca-di-modena-reggio-e-ferrara_(Dizionario-Biografico)/" },

{ kimlik:"m-010592","toprak":false,  devlet:"ferrara", t:"1516-01-01", b:"Ariosto'nun 'Çılgın Orlando'yu yayımlaması", tur:"kultur", onem:4, dunya:3, kapsam:"ic", yer_id:"",
  etiket:["ferrara","este","kultur","kultur","konu-kultur"],
  d:"Este sarayının şairi Ludovico Ariosto, şövalyelik destanı geleneğini ironiyle harmanlayan \"Orlando Furioso\"nun ilk baskısını Ferrara'da yayımladı; eser, İtalyan edebiyatının en etkili şiir yapıtlarından biri olarak sonraki yüzyılların Avrupa edebiyatını (Spenser, Cervantes) doğrudan etkileyecekti.",
  kaynak:"Treccani, DBI, Ludovico Ariosto, https://www.treccani.it/enciclopedia/ludovico-ariosto_(Dizionario-Biografico)/ — okunan: Orlando furioso ilk baskı Ferrara 1516 [yalnız yıl/ay teyitli; gün kaynakta okunmadı — atlas günü teyitsiz] · 30.12.2026: DBI «Ariosto» (yalnız 1516) arandı, gün bulunamadı", yer_id:"Ferrara" },

{ kimlik:"m-011906","toprak":true,  devlet:"ferrara", t:"1598-01-12", b:"Ferrara'nın Papalık Devleti'ne ilhakı", tur:"toprak-kayip", onem:5, dunya:2, kapsam:"dis", yer_id:"",
  etiket:["ferrara","este","toprak-kayip","konu-askeri"],
  d:"Meşru (evlilik-içi) bir varis bırakmadan ölen dük Alfonso II'nin ardından Papa VIII. Clement, feodal hukuku gerekçe göstererek Ferrara'yı doğrudan Papalık Devleti'ne kattı; Este hanedanı payitahtını kuzeydeki Modena'ya taşımak zorunda kaldı.",
  kaynak:"Dizionario Biografico degli Italiani, 'Clemente VIII, papa' (Treccani), https://www.treccani.it/enciclopedia/papa-clemente-viii_(Dizionario-Biografico)/ (19.12.2026 okundu). Kaynağın verdiği: 12 Ocak 1598 (Cesare d'Este'nin feragati) · 30.12.2026 gün teyidi: DBI «Clemente VIII», https://www.treccani.it/enciclopedia/papa-clemente-viii_(Dizionario-Biografico)/ : feragat 12 Ocak 1598", yer_id:"Ferrara", ic_not:"16.12 MAC OKUYUCU K5 [teyit]: Mac okuyucu (K5, E-64) BULUNDU, tek kaynak, çift teyit YOK: (yıl); 1598; \"La devoluzione del ducato alla Chiesa (1598)\"; T ferrara/" },

{ "taraflar": ["ferrara","sardinya-piyemonte"], "ic_not_gece": "gece kararı (18.12.2026, devletsiz): taraf eklendi: ferrara, sardinya-piyemonte (madde metnindeki taraf, künye penceresi içinde).", kimlik:"m-015653","toprak":true,  devlet:"ferrara", t:"1860-03-18", b:"Modena'nın Sardinya-Piyemonte'ye katılması", tur:"birlesme", onem:5, dunya:3, kapsam:"ic", yer_id:"",
  etiket:["ferrara","este","milliyetcilik","son","konu-siyasi"],
  d:"II. Bağımsızlık Savaşı'nın yarattığı devrimci dalgada Modena'daki Este dükü tahtından indirildi ve bölge halkoylamasıyla Sardinya-Piyemonte'ye katıldı; altı asırlık Este hanedanlığı böylece son buldu.",
  kaynak:"Dizionario Biografico degli Italiani, «Farini, Luigi Carlo», https://www.treccani.it/enciclopedia/luigi-carlo-farini_(Dizionario-Biografico)/: plebisit 11-12 Mart 1860, sonuç 18 Mart'ta krala sunuldu · Treccani, Modena (yerleşim zinciri, 1860-03-18) · 30.12.2026 gün teyidi: DBI «Farini, Luigi Carlo», https://www.treccani.it/enciclopedia/luigi-carlo-farini_(Dizionario-Biografico)/ : Emilia oylaması 11-12 Mart, sonuçların Torino'da krala sunuluşu 18 Mart 1860", yer_id:"Modena", ic_not:"17.12 P6: eski 1859-01-01 → 1860-03-18 (eski Ferrara künye ucundan devralınmıştı; plebisit Mart 1860; Modena yerleşim kırılması zaten 1860-03-18). || 16.12 MAC OKUYUCU K5 [celiski]: Mac okuyucu (K5, E-65) FARKLI GÜN/YIL, tek kaynak, çift teyit YOK: (yıl); Sardinya'ya katılım plebisitle Mart 1860 (1859: dük ayrıldı, Farini diktatörlüğü); \"per il plebiscito del marzo 1860\"; EI Modena, T modena_(Enciclopedia-Italiana)/ ÖNERİ (uygulanmadı, karar KASA/Emre): atlas günü DEĞİŞTİRİLMEDİ (tek kaynak farkı → CELISKI-DEFTERI); ikinci bağımsız kaynak gelirse düzelt" },

// ══════════════════════════════════════════════════════════════════
// VII. SAVOYA → SARDİNYA-PİYEMONTE KRALLIĞI → İTALYA KRALLIĞI (Torino → Roma)
// ══════════════════════════════════════════════════════════════════

{ kimlik:"m-009312", devlet:"savoya", t:"1416-02-19", b:"Savoya'nın dükalığa yükseltilmesi", tur:"kurulus", onem:4, dunya:2, kapsam:"ic", yer_id:"",
  etiket:["piyemonte","savoya","hanedan","konu-siyasi","konu-hanedan"],
  d:"İmparator Sigismund, VIII. Amedeo'yu Alp geçitlerini denetleyen kadim Savoya kontluğunun dükü ilan etti; hanedan bu unvanla üç asır boyunca Fransa ile İtalya arasındaki jeopolitik menteşe konumunu koruyacaktı.",
  kaynak:"Dizionario Biografico degli Italiani, 'Amedeo VIII, duca di Savoia' (Treccani), https://www.treccani.it/enciclopedia/amedeo-viii-duca-di-savoia_(Dizionario-Biografico)/ (19.12.2026 okundu). Kaynağın verdiği: 1416 (yalnız yıl; 19 Şubat okunmuş kaynakta yok) [yalnız yıl teyitli; gün teyitsiz] · 30.12.2026: ÇELİŞKİ: Enc. Italiana «Amedeo VIII» dükalık 9 Şubat 1416 (DBI yalnız 1416); 19 Şubat okunan metinde yok; gün değiştirilmedi arandı, gün bulunamadı", yer_id:"Chambéry", ic_not:"16.12 MAC OKUYUCU K5 [teyit]: Mac okuyucu (K5, E-66) KISMEN, tek kaynak, çift teyit YOK: (yıl); 1416; 19 Şubat görülmedi; \"Due anni dopo (1416) ... Sigismondo concesse\"; DBI Amedeo VIII, T amedeo-viii-duca-di-savoia_(Dizionario-Biografico)/ [yalnız yıl/kısmi teyitli; gün teyitsiz olabilir]" },

{ kimlik:"m-011404","toprak":false,  devlet:"savoya", t:"1563-02-07", b:"Başkentin Chambéry'den Torino'ya taşınması", tur:"idari", onem:3, dunya:1, kapsam:"ic", yer_id:"Torino",
  etiket:["piyemonte","savoya","idari","konu-idari"],
  d:"II. Emanuele Filiberto, hanedanın Alp'in Fransa tarafındaki geleneksel başkenti Chambéry'den, İtalyan tarafındaki Torino'ya taşınmasına karar verdi; bu, Savoya hanedanının ağırlık merkezinin giderek İtalya'ya kaymasının simgesel başlangıcıydı.",
  kaynak:"Enciclopedia Italiana, \"Torino\", Treccani https://www.treccani.it/enciclopedia/torino_(Enciclopedia-Italiana)/ ; Treccani \"Torino\" https://www.treccani.it/enciclopedia/torino/ — okunan: 1563-02-07 · 30.12.2026 gün teyidi: Enc. Italiana «Torino», https://www.treccani.it/enciclopedia/torino_(Enciclopedia-Italiana)/ ve https://www.treccani.it/enciclopedia/torino/ : dükün törenle girişi ve başkentin yerleşmesi 7 Şubat 1563 [atlas günü 1563-01-01 → 1563-02-07]" },

{ kimlik:"m-013304","toprak":true,  devletler:["savoya","sardinya-piyemonte"], t:"1720-08-02", b:"Sardinya Krallığı unvanının alınması", tur:"kurulus", onem:5, dunya:3, kapsam:"dis", yer_id:"Torino",
  etiket:["piyemonte","savoya","hanedan","kurulus","konu-siyasi","konu-hanedan"],
  d:"II. Vittorio Amedeo, kısa süre önce elde ettiği Sicilya tacını Avusturya ile takas ederek Sardinya Krallığı unvanını aldı; Savoya hanedanı böylece \"dük\"lükten \"kral\"lığa yükseldi — bu unvan bir buçuk asır sonra birleşik İtalya'nın kraliyet çatısı olacaktı.",
  kaynak:"Dizionario Biografico degli Italiani, 'Vittorio Amedeo II di Savoia' (Treccani), https://www.treccani.it/enciclopedia/vittorio-amedeo-ii-di-savoia_(Dizionario-Biografico)/ (19.12.2026 okundu). Kaynağın verdiği: 1720 (Sicilya-Sardinya takası kabulü 18 Mart 1720; 2 Ağustos görülmedi) [yalnız yıl teyitli; gün teyitsiz] · 30.12.2026: DBI ve Enc. Italiana «Vittorio Amedeo II», Enc. Italiana «Sardegna» (adaya yerleşme 2 Eylül 1720) arandı, gün bulunamadı", ic_not:"16.12 MAC OKUYUCU K5 [teyit]: Mac okuyucu (K5, E-67) KISMEN, tek kaynak, çift teyit YOK: (yıl); 1720 teslim (18 Mart 1720 Dörtlü İttifak'a katılım); 2 Ağustos görülmedi; DBI ve EI Vittorio Amedeo II, T vittorio-amedeo-ii-di-savoia_(Dizionario-Biografico)/ [yalnız yıl/kısmi teyitli; gün teyitsiz olabilir]" },

{ kimlik:"m-014356","toprak":true,  devlet:"sardinya-piyemonte", t:"1798-12-09", b:"Piyemonte'nin Fransa'ya ilhakı", tur:"isgal", onem:4, dunya:2, kapsam:"dis", yer_id:"",
  etiket:["piyemonte","isgal","konu-askeri"],
  d:"Fransız Devrim orduları önceki yıllarda Savoy ve Nice'i ilhak etmişti; şimdi de anakara Piyemonte doğrudan Fransız idaresine alındı, kraliyet hanedanı ada olan Sardinya'ya sığınmak zorunda kaldı — krallığın en küçüldüğü dönemdir.",
  kaynak:"archive.org tam metin arama (FTS), Dwyer, Napoleon: the path to power (2008) [id napoleonpathtopo0000dwye] — okunan: December 1798 Charles Emmanuel IV Piyemonte · 30.12.2026 gün teyidi: DBI «Carlo Emanuele IV», https://www.treccani.it/enciclopedia/carlo-emanuele-iv-di-savoia-re-di-sardegna_(Dizionario-Biografico)/ : kraliyet ailesi 9 Aralık 1798 akşamı Torino'dan ayrıldı", yer_id:"Torino" },

{ kimlik:"m-014735","toprak":true,  devlet:"sardinya-piyemonte", t:"1814-05-20", b:"Viyana sonrası restorasyon — Cenova'nın eklenmesi", tur:"kurulus", onem:4, dunya:2, kapsam:"dis", yer_id:"Torino",
  etiket:["piyemonte","diplomasi","konu-siyasi","konu-diplomasi"],
  d:"Napolyon'un düşüşüyle Savoya hanedanı Torino'ya döndü; Viyana Kongresi krallığı yalnız eski sınırlarına iade etmekle kalmayıp eski Ceneviz Cumhuriyeti topraklarını da katarak genişletti — krallık böylece Kuzeybatı İtalya'nın en güçlü devleti hâline geldi.",
  kaynak:"Encyclopaedia Britannica 11. baskı (1911) «Italy», https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Italy (19.12.2026 okundu). Kaynağın verdiği: 9 Haziran 1815 (Viyana Nihai Senedi; Cenova'nın Sardunya Krallığı'na eklenmesi); Paris Antlaşması 12 Haziran 1814; madde 1814-05-20 [tarih çelişkili; atlas günü değiştirilmedi, bkz. CELISKI-DEFTERI]" },

{ kimlik:"m-014880","toprak":false,  devlet:"sardinya-piyemonte", t:"1821-03-10", b:"Piyemonte İsyanı — anayasa talebi", tur:"isyan", onem:4, dunya:2, kapsam:"ic", yer_id:"Torino",
  etiket:["piyemonte","isyan","anayasa","konu-isyan","konu-islahat","konu-hukuk"],
  d:"Napoli'deki Carbonari isyanından ilhamla subaylar anayasa talebiyle ayaklandı; Kral I. Vittorio Emanuele tahttan çekildi, kardeşi Carlo Felice ise Avusturya yardımıyla isyanı bastırdı. Hareket bastırılsa da, Piyemonte'de liberal-milliyetçi fikirlerin köklerini derinleştirdi.",
  kaynak:"Treccani, Dizionario Biografico degli Italiani (DBI), Carlo Alberto (aynı madde) — okunan: 10 marzo 1821 Pinerolo/Alessandria isyan söylentileri, kral Torino'ya döner · 30.12.2026 gün teyidi: DBI «Carlo Alberto», https://www.treccani.it/enciclopedia/carlo-alberto-re-di-sardegna_(Dizionario-Biografico)/ : 10 Mart 1821 Pinerolo/Alessandria isyan haberleri, kral Torino'ya döndü" },

{ kimlik:"m-015435","toprak":false,  devlet:"sardinya-piyemonte", t:"1848-03-04", b:"Statuto Albertino'nun ilanı", tur:"anayasa", onem:5, dunya:3, kapsam:"ic", yer_id:"Torino",
  etiket:["piyemonte","anayasa","reform","konu-islahat","konu-hukuk"],
  d:"Kral Carlo Alberto, 1848 devrim dalgasının baskısıyla anayasal bir monarşi kuran Statuto Albertino'yu ilan etti; belge yalnız Piyemonte'de değil, 1861'de bütün birleşik İtalya Krallığı'nın (ve 1946'ya kadar) temel anayasası olarak kalacaktı — İtalya siyasî tarihinin en uzun ömürlü anayasal metnidir.",
  kaynak:"Treccani, Dizionario Biografico degli Italiani (DBI), Carlo Alberto (aynı madde) — okunan: Statuto 4 Mart'ta imzalandı, 5 mart 1848 yayımlandı · 30.12.2026 gün teyidi: DBI «Carlo Alberto», https://www.treccani.it/enciclopedia/carlo-alberto-re-di-sardegna_(Dizionario-Biografico)/ : Statuto 4 Mart 1848 imzalandı (yayımı 5 Mart)" },

{ kimlik:"m-015443","toprak":false,  devlet:"sardinya-piyemonte", t:"1848-03-23", b:"I. Bağımsızlık Savaşı'nın başlaması", tur:"savas", onem:4, dunya:3, kapsam:"dis", yer_id:"",
  etiket:["piyemonte","askeri","milliyetcilik","konu-askeri","konu-siyasi"],
  d:"Milano'nun Avusturya'ya karşı ayaklanmasından cesaret alan Carlo Alberto, Lombardiya'yı \"kurtarma\" gerekçesiyle Avusturya'ya savaş açtı; savaş bir yıl sonra Piyemonte'nin Novara'da ağır yenilgisiyle sonuçlanacak olsa da, İtalyan milliyetçi hareketinin ilk düzenli ordu-devlet girişimiydi.",
  kaynak:"Enciclopedia Italiana (1933), «Italia», Treccani, https://www.treccani.it/enciclopedia/italia_(Enciclopedia-Italiana)/ (19.12.2026 okundu). Kaynağın verdiği: 23 Mart 1848", yer_id:"Torino", ic_not:"16.12 MAC OKUYUCU K5 [teyit]: Mac okuyucu (K5, E-68) BULUNDU, tek kaynak, çift teyit YOK: 23 Mart 1848 (savaş kararı); \"il 23 marzo ... decideva l'entrata in guerra\"; DBI Carlo Alberto, T carlo-alberto-re-di-sardegna_(Dizionario-Biografico)/" },

{ kimlik:"m-015471","toprak":false,  devlet:"sardinya-piyemonte", t:"1849-03-23", b:"Novara Savaşı yenilgisi — Carlo Alberto'nun tahttan çekilmesi", tur:"savas", onem:4, dunya:3, kapsam:"dis", yer_id:"",
  etiket:["piyemonte","askeri","konu-askeri"],
  d:"Avusturya Mareşali Radetzky, Piyemonte ordusunu Novara'da kesin bir yenilgiye uğrattı; Carlo Alberto aynı gün tahttan çekilip sürgüne gitti, yerine oğlu II. Vittorio Emanuele geçti. Yenilgiye rağmen yeni kral, Statuto Albertino'yu yürürlükte tutarak Piyemonte'yi İtalya'da anayasal düzenin tek kalesi hâline getirdi.",
  kaynak:"Treccani, Enciclopedia Italiana on line, novara, https://www.treccani.it/enciclopedia/novara/ ; Treccani, Dizionario Biografico degli Italiani (DBI), Carlo Alberto — okunan: 23 marzo 1849", yer_kon:[45.446,8.622] },

{ kimlik:"m-015534","toprak":false,  devlet:"sardinya-piyemonte", t:"1852-11-04", b:"Cavour'un başbakan olması", tur:"siyaset", onem:5, dunya:2, kapsam:"ic", yer_id:"Torino",
  etiket:["piyemonte","siyaset","diplomasi","konu-siyasi","konu-diplomasi"],
  d:"Camillo Benso di Cavour, Piyemonte hükümetinin başına geçti; ekonomik modernleşme ve büyük güçlerle dikkatli ittifaklar kurma stratejisiyle, İtalyan birleşmesini askerî değil diplomatik bir proje hâline getirecek adamdı. Sonraki dokuz yıl, esasen onun siyasetinin tarihidir.",
  kaynak:"Enciclopedia Italiana, \"Cavour\", Treccani https://www.treccani.it/enciclopedia/cavour-camillo-benso-conte-di_(Enciclopedia-Italiana)/ — okunan: 1852-11-04" },

{ kimlik:"m-015586","toprak":false,  devlet:"sardinya-piyemonte", t:"1855-01-10", b:"Kırım Savaşı'na katılım kararı", tur:"diplomasi", onem:4, dunya:3, kapsam:"dis", yer_id:"Torino",
  etiket:["piyemonte","diplomasi","askeri","konu-askeri","konu-diplomasi"],
  d:"Cavour, doğrudan bir çıkarı olmamasına rağmen küçük bir kolordu göndererek Osmanlı-İngiliz-Fransız ittifakı yanında Kırım Savaşı'na katıldı; hesap, savaş sonrası Paris Barış Kongresi'nde Piyemonte'ye \"İtalyan meselesi\"ni büyük güçlerin önüne getirme fırsatı vermekti — ve tam da öyle oldu.",
  kaynak:"W. R. Thayer, The Life and Times of Cavour, c. I (Boston 1914), archive.org lifetimescavour01thayuoft, s.327 (Kırım ittifakı bölümü): 'Early that very evening (January 10) the preliminary papers were signed' — 10 Ocak 1855 akşamı ön protokol imzalandı" },

{ kimlik:"m-015648","toprak":false,  devlet:"sardinya-piyemonte", t:"1858-07-21", b:"Plombières görüşmesi — Cavour-Napolyon III gizli anlaşması", tur:"diplomasi", onem:5, dunya:4, kapsam:"dis", yer_id:"",
  etiket:["piyemonte","diplomasi","konu-diplomasi"],
  d:"Cavour, Fransa İmparatoru III. Napolyon ile gizlice buluşup Avusturya'ya karşı ortak bir savaş ve savaş sonrası toprak paylaşımı (Piyemonte Lombardiya-Venedik'i alacak, Fransa karşılığında Savoy ve Nice'i alacak) üzerinde anlaştı; bu gizli pazarlık, bir yıl sonraki II. Bağımsızlık Savaşı'nın diplomatik zeminini kurdu.",
  kaynak:"W. R. Thayer, The Life and Times of Cavour, c. I (Boston 1914), archive.org lifetimescavour01thayuoft, s.528: 'It was Wednesday, July 21, 1858. At eleven o'clock Cavour was shown ... into the Emperor's cabinet' (Cavour 20 Temmuz akşamı Plombières'e ulaştı)", yer_kon:[47.965,6.458] },

{ kimlik:"m-015661","toprak":false,  devlet:"sardinya-piyemonte", t:"1859-04-29", b:"II. Bağımsızlık Savaşı'nın başlaması", tur:"savas", onem:4, dunya:4, kapsam:"dis", yer_id:"",
  etiket:["piyemonte","askeri","milliyetcilik","konu-askeri","konu-siyasi"],
  d:"Avusturya, Piyemonte'nin seferberliğini durdurmasını isteyen bir ültimatom verip reddedilince savaş ilan etti — tam olarak Cavour'un Plombières'te tasarladığı senaryoydu. Fransız-Piyemonte ordusu birkaç ay içinde Lombardiya'yı ele geçirecekti.",
  kaynak:"W. R. Thayer, The Life and Times of Cavour, c. II (Boston 1914), archive.org lifetimesofcavou02thay, Austrian ultimatum bölümü: 'At last, on the 29th, the vanguard and three army corps crossed the Ticino at Gravellone and two other corps at Bereguardo' (Gyulai, 29 Nisan 1859)", yer_id:"Torino" },

{ kimlik:"m-015665","toprak":false,  devlet:"sardinya-piyemonte", t:"1859-06-04", b:"Magenta Savaşı", tur:"savas", onem:4, dunya:3, kapsam:"dis", yer_id:"",
  etiket:["piyemonte","askeri","konu-askeri"],
  d:"Fransız-Piyemonte kuvvetleri Avusturya ordusunu Magenta'da yenip Milano yolunu açtı; savaş sırasında kullanılan koyu mor-kırmızı boya rengine bu zaferin adı verildi (magenta rengi).",
  kaynak:"W. R. Thayer, The Life and Times of Cavour, c. II (Boston 1914), archive.org lifetimesofcavou02thay, Magenta bölümü: 'At eight o'clock on the morning of June 4 Mellinet's division of the Guard left Trecate, reached San Martino ... crossed' (savaş 4 Haziran 1859)", yer_kon:[45.465,8.879] },

{ kimlik:"m-015673","toprak":false,  devlet:"sardinya-piyemonte", t:"1859-06-24", b:"Solferino Savaşı", tur:"savas", onem:5, dunya:4, kapsam:"dis", yer_id:"",
  etiket:["piyemonte","askeri","konu-askeri"],
  d:"On dokuzuncu yüzyılın en büyük çaplı savaşlarından biri olan Solferino'da Fransız-Piyemonte ordusu Avusturya'yı kesin biçimde yendi. Savaş alanındaki korkunç manzarayı gören İsviçreli işadamı Henry Dunant'ın tanıklığı, birkaç yıl sonra Uluslararası Kızılhaç Komitesi'nin kurulmasına doğrudan yol açacaktı — savaşın İtalyan birleşmesi dışındaki en kalıcı mirası budur.",
  kaynak:"W. R. Thayer, The Life and Times of Cavour, c. II (Boston 1914), archive.org lifetimesofcavou02thay, Solferino bölümü: 'the 24th of June, 1859'; 'at 6 A. M. on June 24, when the great battle began'", yer_kon:[45.373,10.567] },

{ kimlik:"m-015674","toprak":true,  devlet:"sardinya-piyemonte", t:"1859-07-11", b:"Villafranca Ateşkesi", tur:"antlasma", onem:4, dunya:3, kapsam:"dis", yer_id:"",
  etiket:["piyemonte","antlasma","diplomasi","konu-diplomasi"],
  d:"III. Napolyon, Prusya'nın müdahale tehdidinden ve savaşın beklenenden kanlı gitmesinden ürkerek Cavour'a danışmadan Avusturya ile ateşkes imzaladı; Piyemonte yalnız Lombardiya'yı aldı, Venedik Avusturya'da kaldı. Cavour öfkeyle istifa etti ama Lombardiya kazanımı kalıcı oldu.",
  kaynak:"Dizionario di Storia (2010), 'Villafranca, armistizio di' (Treccani), https://www.treccani.it/enciclopedia/armistizio-di-villafranca_(Dizionario-di-Storia)/ (19.12.2026 okundu). Kaynağın verdiği: 11 Temmuz 1859 (ön barış; ateşkes 8-11 Temmuz)", yer_kon:[45.352,10.845], ic_not:"16.12 MAC OKUYUCU K5 [teyit]: Mac okuyucu (K5, E-69) BULUNDU, tek kaynak, çift teyit YOK: 11 Temmuz 1859 (ön barış; ateşkes 8-11 Temmuz); \"I preliminari di pace furono conclusi l'11 luglio\"; T armistizio-di-villafranca_(Dizionario-di-Storia)/" },

{ kimlik:"m-015689","toprak":true,  devlet:"sardinya-piyemonte", t:"1860-03-24", b:"Torino Antlaşması — Nice ve Savoy'un Fransa'ya devri", tur:"toprak-kayip", onem:4, dunya:3, kapsam:"dis", yer_id:"Torino",
  etiket:["piyemonte","toprak-kayip","antlasma","konu-askeri","konu-diplomasi"],
  d:"Plombières'teki gizli sözün gereği yerine getirildi: Piyemonte, Fransız desteğinin karşılığı olarak hanedanın kadim beşiği Savoy'u ve Nice'i (Garibaldi'nin doğum yeri) Fransa'ya devretti — birleşme sürecinin İtalya'nın kendi eski topraklarından ödediği tek büyük bedeldi.",
  kaynak:"W. R. Thayer, The Life and Times of Cavour, c. II (Boston 1914), archive.org lifetimesofcavou02thay, Nice-Savoy bölümü: Torino Antlaşması'nın 24 Mart'ta imzalandığı ('the Treaty on March 24'); Nice plebisiti 15 Nisan; ayrıca Bolton King, A History of Italian Unity 1814-1871 (London 1899), archive.org rshistoryofitali02kinguoft, s.~120 plebisitler 15-22 Nisan" },

{ kimlik:"m-015718","toprak":true,  devlet:"sardinya-piyemonte", t:"1860-11-04", b:"Orta İtalya plebisitlerinin sonuçlanması", tur:"birlesme", onem:4, dunya:4, kapsam:"ic", yer_id:"Torino",
  etiket:["piyemonte","milliyetcilik","anayasa","konu-siyasi","konu-islahat","konu-hukuk"],
  d:"Toskana, Parma, Modena ve Papalık'ın kuzey eyaletleri (Romagna, Marche, Umbria) halkoylamalarıyla art arda Piyemonte'ye katıldı; birleşme, Garibaldi'nin güneydeki askerî fetihleriyle eşzamanlı olarak kuzeyde diplomatik-anayasal yoldan tamamlanıyordu.",
  kaynak:"Encyclopaedia Britannica 11. baskı (1911) «Victor Emmanuel II.», https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Victor_Emmanuel_II. (19.12.2026 okundu). Kaynağın verdiği: 1859-60 (Toskana, dükalıklar ve Romagna Piyemonte'ye katıldı); 4 Kasım günü doğrulanmadı [olay teyitli; tarih teyitsiz] · 30.12.2026: kaynak bağlantısı açılmadı (404); 4 Kasım 1860 için gün teyidi yok arandı, gün bulunamadı" },

{ kimlik:"m-015733","toprak":true,  devletler:["sardinya-piyemonte","italya"], t:"1861-03-17", b:"İtalya Krallığı'nın ilanı", tur:"kurulus", onem:5, dunya:5, kapsam:"ic", yer_id:"Torino",
  etiket:["italya-birlik","milliyetcilik","kurulus","konu-siyasi"],
  d:"Torino'da toplanan yeni parlamento, II. Vittorio Emanuele'yi birleşik İtalya Krallığı'nın kralı ilan etti — unvanını \"II. Vittorio Emanuele\" olarak koruyarak (Sardinya kralı sayısını sürdürerek) Piyemonte'nin öncü rolünü simgeledi. On üç asır sonra İtalyan yarımadası (Venedik ve Roma hariç) ilk kez tek bir devlet çatısı altında birleşti.",
  kaynak:"Treccani, 'Vittorio Emanuele II re d'Italia' (L'Unificazione, gövdesi WebFetch ile okundu): \"il 17 marzo 1861, venne proclamato dal primo Parlamento italiano re d'Italia\"", ic_not_kaynak:"tarih data/devletler.js `italya` (f:) ile birebir uyumlu" },

{ kimlik:"m-015741","toprak":false,  devlet:"italya", t:"1861-06-06", b:"Cavour'un ölümü", tur:"olum", onem:4, dunya:2, kapsam:"ic", yer_id:"Torino",
  etiket:["italya-birlik","siyaset","konu-siyasi","konu-kisiler"],
  d:"Birleşmenin mimarı Cavour, krallığın ilanından yalnızca üç ay sonra ateşli bir hastalıktan öldü; Roma ve Venedik'in henüz krallığa katılmadığı, \"işin bittiği\" bir anda liderini kaybeden genç devlet, birleşmeyi tamamlama görevini onsuz üstlenecekti.",
  kaynak:"W. R. Thayer, The Life and Times of Cavour, c. II (Boston 1914), archive.org lifetimesofcavou02thay, Cavour'un ölümü: 'he died at a quarter to seven in the morning. It was Thursday, June 6, 1861'" },

{ kimlik:"m-015768","toprak":false,  devlet:"italya", t:"1862-08-29", b:"Aspromonte — Garibaldi'nin Roma seferinin durdurulması", tur:"kriz", onem:3, dunya:2, kapsam:"ic", yer_id:"",
  etiket:["italya-birlik","askeri","kriz","konu-askeri","konu-siyasi"],
  d:"Garibaldi, hükümetin onayı olmadan Roma'yı Papalık'tan almak için gönüllü topladı; kral II. Vittorio Emanuele, Fransa'yı kızdırmaktan çekinerek düzenli orduyu Garibaldi'nin üstüne gönderdi ve Aspromonte'de kısa bir çatışmada Garibaldi yaralanıp esir alındı — birleşme hareketinin kendi içindeki devlet-gönüllü gerilimini açığa çıkaran olaydır.",
  kaynak:"G. Basile, Storia della ferita del generale Garibaldi toccata il 29 agosto 1862 in Aspromonte (1863; archive.org b22333538, başlık ve giriş alıntısı) (archive.org tam metin arama alıntısı; kitap gövdesi açılamadı); ayrıca Bolton King (1899) s.244 okundu", yer_kon:[38.17,15.9] },

{ kimlik:"m-015849","toprak":false,  devlet:"italya", t:"1866-06-20", b:"III. Bağımsızlık Savaşı'nın ilanı", tur:"savas", onem:4, dunya:4, kapsam:"dis", yer_id:"",
  etiket:["italya-birlik","askeri","milliyetcilik","konu-askeri","konu-siyasi"],
  d:"İtalya, Prusya ile ittifak kurup Avusturya'ya savaş açtı; amaç, Avusturya Prusya'ya karşı savaşırken Venedik'i almaktı. İtalyan ordusu Custoza'da karada, donanması Lissa'da denizde yenilse de, Prusya'nın Königgrätz'de kazandığı zafer İtalya'yı savaşın galip tarafına taşıdı.",
  kaynak:"TDV İslâm Ansiklopedisi, «italya» (islamansiklopedisi.org.tr/italya): Venedik 1866'da İtalya topraklarına katıldı · 30.12.2026 gün teyidi: Treccani «Risorgimento», https://www.treccani.it/enciclopedia/risorgimento/ ve Dizionario di Storia «Italia», https://www.treccani.it/enciclopedia/italia_(Dizionario-di-Storia)/ : savaş ilanı 20 Haziran 1866", yer_id:"Floransa" },

{ kimlik:"m-015860","toprak":true,  devlet:"italya", t:"1866-10-21", b:"Venedik plebisiti", tur:"birlesme", onem:5, dunya:4, kapsam:"ic", yer_id:"Venedik",
  etiket:["italya-birlik","milliyetcilik","venedik","konu-siyasi"],
  d:"Savaş alanında yenilmiş olmasına rağmen, Prusya'nın zaferinden yararlanan İtalya, Avusturya'nın Venedik'i önce Fransa'ya devretmesi (Fransa'nın ardından İtalya'ya bırakması) yoluyla bölgeyi devraldı; halkoylamasında Venedik ve çevresi ezici çoğunlukla İtalya Krallığı'na katılmayı onayladı. Beş asırlık bağımsız (sonra Avusturya idaresindeki) Venedik tarihi burada İtalya'nın bir vilayeti olarak devam etti.",
  kaynak:"Mattern, The Employment of the Plebiscite in the Determination of Sovereignty (Johns Hopkins Press 1920), s.93 (archive.org employmentofple00matt, metin açılıp okundu): 'The vote in favor of annexation was cast in local assemblies on October 21-22'; 4 Kasım 1866 kraliyet kararnamesi '21 ve 22 Ekim' toplantılarına atıf yapar" },

{ kimlik:"m-015891","toprak":false,  devlet:"italya", t:"1867-11-03", b:"Mentana Savaşı — Garibaldi'nin ikinci Roma girişiminin durdurulması", tur:"savas", onem:3, dunya:2, kapsam:"dis", yer_id:"",
  etiket:["italya-birlik","askeri","konu-askeri"],
  d:"Garibaldi'nin gönüllüleri yine hükümetin onayı olmadan Roma'ya yürüdü; ama Roma'yı koruyan Fransız garnizonu (yeni icat edilen Chassepot tüfekleriyle) gönüllüleri Mentana'da kesin biçimde durdurdu. Roma sorunu ancak üç yıl sonra, Fransa'nın kendi savaşıyla meşgul olmasıyla çözülecekti.",
  kaynak:"J. W. Bush, Venetia Redeemed: Franco-Italian Relations 1864-1866 (1967), archive.org venetiaredeemedf0000bush: 'the battle of Mentana on November 3, 1867' (archive.org tam metin arama alıntısı; kitap gövdesi açılamadı); ayrıca Bolton King (1899) s.354 savaşı anlatır, gün yazmaz", yer_kon:[42.032,12.643] },

{ kimlik:"m-015990","toprak":false,  devlet:"italya", t:"1871-07-02", b:"Roma'nın resmen başkent olması", tur:"idari", onem:4, dunya:3, kapsam:"ic", yer_id:"Roma",
  etiket:["italya-birlik","idari","konu-idari"],
  d:"Roma'nın önceki yıl alınmasının ardından kral II. Vittorio Emanuele şehre resmî girişini yaptı ve başkent Floransa'dan Roma'ya taşındı; İtalya Krallığı'nın toprak ve idari birleşmesi böylece fiilen tamamlandı.",
  kaynak:"Encyclopaedia Britannica 11. baskı (1911) «Victor Emmanuel II.», https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Victor_Emmanuel_II. (19.12.2026 okundu). Kaynağın verdiği: 2 Temmuz 1871 (EB Victor Emmanuel II); aynı ansiklopedinin «Italy» maddesi Temmuz 1872 yazıyor (iç tutarsızlık)" },

{ kimlik:"m-016249","toprak":false,  devlet:"italya", t:"1882-05-20", b:"Üçlü İttifak'ın imzalanması", tur:"ittifak", onem:5, dunya:5, kapsam:"dis", yer_id:"",
  etiket:["italya-birlik","ittifak","diplomasi","konu-diplomasi"],
  d:"İtalya, Fransa ile Tunus üzerine yaşadığı sömürge rekabetinin ardından Almanya ve Avusturya-Macaristan ile savunma amaçlı bir ittifak imzaladı — ironik biçimde, Avusturya'ya karşı üç bağımsızlık savaşı vermiş bir devlet, şimdi o devletle aynı ittifak masasındaydı. Bu ittifak sistemi, otuz iki yıl sonra I. Dünya Savaşı'nın patlak vermesindeki blok yapısının kurucu taşlarından biri olacaktı.",
  kaynak:"A. F. Pribram, The Secret Treaties of Austria-Hungary 1879-1914, c. I (Harvard UP 1920), s.64 ve sonrası: 'The Triple Alliance of 1882 ... Vienna, May 20, 1882'; ayrıca The Background of the War (1918) 'signed at Vienna, May 20, 1882, by Count Kalnoky ... and Count Robilant'", yer_id:"Viyana" },

{ kimlik:"m-016512","toprak":false,  devlet:"italya", t:"1896-03-01", b:"Adwa Savaşı yenilgisi", tur:"savas", onem:4, dunya:3, kapsam:"dis", yer_id:"",
  etiket:["italya-birlik","askeri","kolonyalizm","konu-askeri","konu-siyasi"],
  d:"İtalya'nın Habeşistan'ı sömürgeleştirme girişimi, İmparator II. Menelik'in ordusuna Adwa'da ağır bir yenilgiyle sonuçlandı — bir Afrika devletinin bir Avrupa sömürgeci gücünü açık savaşta yenip bağımsızlığını koruduğu, dönemin nadir örneklerinden biri. Yenilgi İtalya'da hükümetin düşmesine yol açtı ve sömürge hırslarını on beş yıl geciktirdi.",
  kaynak:"TDV İslâm Ansiklopedisi, 'İtalya' maddesi (islamansiklopedisi.org.tr/italya): 'İtalya, Adova'da utanç verici bir hezimet yaşamış (1 Mart 1896)'", yer_id:"Adua" },

{ kimlik:"m-016607","toprak":false,  devlet:"italya", t:"1900-07-29", b:"I. Umberto'nun suikastı", tur:"olum", onem:3, dunya:1, kapsam:"ic", yer_id:"",
  etiket:["italya-birlik","kriz","suikast","konu-siyasi","konu-kisiler"],
  d:"Kral I. Umberto, anarşist Gaetano Bresci tarafından Monza'da tabancayla öldürüldü; suikast, Bresci'nin bir yıl önce hükümetin işçi gösterilerine ateş açtırmasının (Bava-Beccaris Katliamı) intikamıydı. Tahta oğlu III. Vittorio Emanuele geçti.",
  kaynak:"TDV İslâm Ansiklopedisi, 'İtalya' maddesi (islamansiklopedisi.org.tr/italya): '29 Temmuz 1900 tarihinde Umberto öldürülünce yerine III. Vittorio Emanuele kral oldu'", yer_kon:[45.584,9.274] },

{ kimlik:"m-016752","toprak":false,  devlet:"italya", t:"1908-12-28", b:"Messina Depremi", tur:"felaket", onem:4, dunya:2, kapsam:"ic", yer_id:"Messina",
  etiket:["italya-birlik","kriz","konu-siyasi","afet","afet-deprem","afet-volkan-firtina"],
  d:"Sicilya-Kalabriya boğazını vuran 7,1 büyüklüğündeki deprem ve ardından gelen tsunami, Messina şehrinin neredeyse tamamını yıktı; tahmini yüz binin üzerinde can kaybıyla Avrupa tarihinin en yıkıcı doğal afetlerinden biri oldu.",
  kaynak:"Proceedings of the American Philosophical Society 48 (1909): 'disaster that overwhelmed Messina, Reggio and vicinity on December 28, 1908'; ayrıca Historical Seismograms and Earthquakes of the World (1988) 'December 28, 1908, Messina earthquake' (archive.org tam metin arama alıntısı; kitap gövdesi açılamadı)" },

{ kimlik:"m-016803","toprak":false,  devlet:"italya", t:"1911-09-29", b:"Trablusgarp Savaşı'nın ilanı", tur:"savas", onem:5, dunya:4, kapsam:"dis", yer_id:"",
  etiket:["italya-birlik","askeri","kolonyalizm","konu-askeri","konu-siyasi"],
  d:"İtalya, Osmanlı Devleti'ne son Kuzey Afrika vilayeti Trablusgarp'ı devretmesi için ültimatom verip reddedilince savaş ilan etti; bu, İtalya'nın birleşmesinden sonraki ilk büyük sömürgeci savaşıydı ve tarihte uçağın askerî amaçla ilk kez kullanıldığı çatışma olarak da anılır.",
  kaynak:"TDV `trablusgarp-savasi`, gövde AYNEN: \"29 Eylül'de ilân edilen savaş\" · hassasiyet: GÜN. Daha önce kaydedilen \"1 Eylül 1911\" çelişkisi YANLIŞ SLUG'dan doğmuştu (`trablusgarp` = yer maddesi, savaşın maddesi değil); doğru maddenin gövdesi atlasla ÇELİŞMİYOR, çelişki KAPANDI", yer_id:"Roma" },

{ kimlik:"m-016805","toprak":true,  devlet:"italya", t:"1911-10-05", b:"Trablus'un işgali", tur:"isgal", onem:4, dunya:3, kapsam:"dis", yer_id:"",
  etiket:["italya-birlik","askeri","kolonyalizm","konu-askeri","konu-siyasi"],
  d:"İtalyan donanmasının bombardımanının ardından deniz piyadeleri Trablus şehrine çıkarma yaptı; kısa sürede kıyı şeridi ele geçirilse de iç bölgelerdeki (Osmanlı destekli, Mustafa Kemal'in de gönüllü katıldığı) direniş yıllarca sürecekti.",
  kaynak:"Treccani Enciclopedia Italiana «Tripoli», https://www.treccani.it/enciclopedia/tripoli_(Enciclopedia-Italiana)/ (19.12.2026 okundu). Kaynağın verdiği: 5 Ekim 1911 (Trablus şehri İtalyanlarca işgal edildi)", yer_id:"Trablus" },

{ kimlik:"m-016833","toprak":true,  devlet:"italya", t:"1912-05-04", b:"Rodos ve Oniki Ada'nın işgali", tur:"isgal", onem:4, dunya:3, kapsam:"dis", yer_id:"",
  etiket:["italya-birlik","askeri","kolonyalizm","konu-askeri","konu-siyasi"],
  d:"İtalya, Osmanlı'yı barışa zorlamak için Trablusgarp cephesinin dışında Ege'de bir ikinci cephe açıp Rodos ve çevresindeki on iki adayı işgal etti; adaların \"geçici\" olduğu antlaşmayla belirtilse de fiiliyatta otuz yıldan uzun süre İtalyan idaresinde kalacaktı.",
  kaynak:"TDV İslâm Ansiklopedisi, «oniki-ada» (islamansiklopedisi.org.tr/oniki-ada): İtalya 28 Nisan - 20 Mayıs 1912 arasında Rodos dahil adaları işgal etti [dönem teyitli; 4 Mayıs günü TDV'de yok]", yer_id:"Rodos" },

{ kimlik:"m-016852","toprak":true,  devlet:"italya", t:"1912-10-18", b:"Uşi (Ouchy/Lozan) Antlaşması", tur:"antlasma", onem:4, dunya:3, kapsam:"dis", yer_id:"",
  etiket:["italya-birlik","antlasma","kolonyalizm","konu-siyasi","konu-diplomasi"],
  d:"Osmanlı Devleti, Balkan Savaşı'nın patlak vermesiyle iki cepheli savaşı sürdüremeyeceğini görüp İsviçre'nin Uşi şehrinde imzalanan antlaşmayla Trablusgarp ve Bingazi'yi İtalya'ya bıraktı; Kuzey Afrika'daki son Osmanlı toprağı böylece kaybedildi.",
  kaynak:"TDV `trablusgarp` (gövdesi okundu): \"1912'de İsviçre'nin Uşi (Ouchy/Lozan) şehrinde yapılan antlaşma ile Osmanlı Devleti, Afrika'daki bu son vilâyetini İtalya'ya terkettiğini kabul etti\" — WebFetch ile doğrulandı", ic_not_kaynak:"tarih data/devletler.js `italya` ve `oniki-ada-italyan` embedded kronolojisiyle birebir uyumlu", yer_id:"Lozan" },

{ kimlik:"m-016963","toprak":false,  devlet:"italya", t:"1914-08-03", b:"Tarafsızlık ilanı", tur:"diplomasi", onem:4, dunya:3, kapsam:"dis", yer_id:"Roma",
  etiket:["italya-birlik","diplomasi","konu-diplomasi"],
  d:"I. Dünya Savaşı patlak verince İtalya, Üçlü İttifak'ın yalnız savunma savaşlarında geçerli olduğunu ileri sürerek (Avusturya-Macaristan'ın Sırbistan'a saldırısı saldırgan bir hareketti) tarafsızlığını ilan etti; hükümet aslında hangi tarafa katılırsa daha çok toprak kazanacağını hesaplayan gizli pazarlıklara girmişti.",
  kaynak:"Treccani Dizionario Biografico «Antonio Salandra», https://www.treccani.it/enciclopedia/antonio-salandra_(Dizionario-Biografico)/ · Treccani Enciclopedia Italiana «Guerra mondiale», https://www.treccani.it/enciclopedia/guerra-mondiale_(Enciclopedia-Italiana)/ (19.12.2026 okundu). Kaynağın verdiği: 3 Ağustos 1914 (DBI Salandra); EI «Guerra mondiale» 2 Ağustos 1914 yazıyor" },

{ kimlik:"m-017055", devlet:"italya", t:"1915-04-26", b:"Londra Gizli Antlaşması", tur:"antlasma", onem:4, dunya:4, kapsam:"dis", yer_id:"",
  etiket:["italya-birlik","antlasma","diplomasi","konu-diplomasi"],
  d:"İtalya, İtilaf Devletleri ile gizlice imzaladığı antlaşmada Trentino, Güney Tirol, Trieste, İstria ve Dalmaçya'nın büyük kısmını vaat edilmesi karşılığında bir ay içinde İtilaf saflarında savaşa girmeyi kabul etti; bu vaatlerin savaş sonunda ancak kısmen tutulması, faşizmin yükselişini besleyecek \"sakatlanmış zafer\" söyleminin temelini atacaktı.",
  kaynak:"Treccani, Dizionario Biografico, 'Sonnino, Sidney Costantino, barone': \"portò l'Italia in guerra a fianco dell'Intesa con la firma del Patto di Londra (26 apr. 1915)\"", ic_not_kaynak:"(gövdesi WebFetch ile okundu)", yer_id:"Londra" },

{ kimlik:"m-017062","toprak":false,  devlet:"italya", t:"1915-05-23", b:"Avusturya-Macaristan'a savaş ilanı", tur:"savas", onem:5, dunya:5, kapsam:"dis", yer_id:"Roma",
  etiket:["italya-birlik","askeri","ittifak","konu-askeri","konu-diplomasi"],
  d:"İtalya, Londra Antlaşması'ndaki taahhüdünü yerine getirip eski müttefiki Avusturya-Macaristan'a savaş ilan etti; Almanya'ya karşı savaş ilanı ise ancak 1916'da gelecekti. İtalya böylece I. Dünya Savaşı'na fiilen girdi ve Alp cephesinde üç yıl sürecek yıpratıcı bir mevzi savaşı başladı.",
  kaynak:"Treccani, Dizionario Biografico, 'Avarna, Giuseppe, duca di Gualtieri': \"il 23, secondo le istruzioni del governo, consegnava a Burian la dichiarazione di guerra dell'Italia\" (Viyana büyükelçisi Avarna'nın Avusturya Dışişleri Bakanı'na savaş ilanını teslim ettiği gün)", ic_not_kaynak:"(gövdesi WebFetch ile okundu) | tarih data/devletler.js `italya` embedded kronolojisiyle birebir uyumlu" },

{ kimlik:"m-017234","toprak":false,  devlet:"italya", t:"1917-10-24", b:"Caporetto Bozgunu", tur:"savas", onem:5, dunya:4, kapsam:"dis", yer_id:"",
  etiket:["italya-birlik","askeri","konu-askeri"],
  d:"Alman takviyeli Avusturya-Macaristan kuvvetleri, yeni sızma taktikleriyle İtalyan cephesini Caporetto'da yardı; İtalyan ordusu yüz kilometreden fazla geri çekilmek zorunda kaldı, yüz binlerce asker esir düştü. Bozgun, İtalyan siyasî hafızasında ulusal utancın simgesi olarak kaldı (\"Caporetto\" kelimesi İtalyancada hâlâ \"büyük felaket\" anlamında kullanılır).",
  kaynak:"John Buchan, A History of the Great War, c. IV (London 1922), archive.org historyofgreatwa0004john_y6r0, 'Caporetto and the Piave' bölümü: 'Dawn broke on the 24th in thick mist and driving rain' (24 Ekim 1917 saldırı)", yer_kon:[46.246,13.579] },

{ kimlik:"m-017351","toprak":false,  devlet:"italya", t:"1918-10-24", b:"Vittorio Veneto Zaferi'nin başlaması", tur:"savas", onem:4, dunya:4, kapsam:"dis", yer_id:"",
  etiket:["italya-birlik","askeri","konu-askeri"],
  d:"Caporetto'nun tam bir yıl dönümünde başlatılan büyük İtalyan taarruzu, çökmekte olan Avusturya-Macaristan ordusunu kesin biçimde dağıttı; zafer, İtalya'nın savaştan galip çıkmasını sağladı ve Caporetto'nun utancını simgesel olarak sildi.",
  kaynak:"John Buchan, A History of the Great War, c. IV (London 1922), archive.org historyofgreatwa0004john_y6r0, Piave bölümü: 'Meantime, on Thursday, the 24th, the Grappa battle had begun'; Piave geçişi 26 Ekim civarı", yer_kon:[45.977,12.302] },

{ kimlik:"m-017370", devlet:"italya", t:"1918-11-03", b:"Villa Giusti Mütarekesi — Avusturya-Macaristan'ın teslimi", tur:"antlasma", onem:5, dunya:4, kapsam:"dis", yer_id:"",
  etiket:["italya-birlik","antlasma","son","konu-siyasi","konu-diplomasi"],
  d:"Vittorio Veneto zaferinin ardından Avusturya-Macaristan, İtalya ile ateşkes imzalayıp savaştan çekildi; mütareke, çok uluslu imparatorluğun dağılma sürecini de hızlandırdı. Trentino ve Trieste böylece fiilen İtalyan kontrolüne geçti.",
  kaynak:"John Buchan, A History of the Great War, c. IV (London 1922), archive.org historyofgreatwa0004john_y6r0, ekler, s.450: 'Terms of Armistice with Austria-Hungary (Signed on November 3, 1918)'", yer_id:"Padova" },

{ kimlik:"m-017454","toprak":true,  devlet:"italya", t:"1919-03-28", b:"Antalya ve çevresinin işgali", tur:"isgal", onem:4, dunya:3, kapsam:"dis", yer_id:"",
  etiket:["italya-birlik","isgal","kolonyalizm","konu-askeri","konu-siyasi"],
  d:"Londra Antlaşması'nda vaat edilen ama Paris Barış Konferansı'nda tam karşılığını bulamayan İtalya, Yunan çıkarmasından önce davranıp Antalya ve Güneybatı Anadolu'yu tek taraflı işgal etti; işgal, Millî Mücadele'nin güney-batı cephelerinden birini oluşturdu ve 1921'de İtalyan-Türk anlaşmasıyla sona erecekti.",
  kaynak:"Çeltikci, O., İstiklal Harbinde Antalya ve Havalisinde Kurulan Müdafaa-i Hukuk Cemiyeti ve Faaliyetleri (DergiPark), https://dergipark.org.tr/en/download/article-file/90164 (19.12.2026 okundu): 28 Mart 1919 · Önceki: Mevlüt Çelebi, 'Atatürk Dönemi ve Sonrasında Türkiye-İtalya İlişkilerini Etkileyen Faktörler' (Bahar 2015), https://dergipark.org.tr/en/download/article-file/675385 (19.12.2026 okundu). Kaynağın verdiği: 28 Mart 1919 (Regina Elena'dan çıkarma)", ic_not: "Hakemli karar 19.12.2026 (HAVVA, #193): 1919-04-28 → 1919-03-28. Iki akademik kaynak (Çelebi 2015, Çeltikci) 28 Mart 1919 verir; künye ve harita da bu gündedir.", yer_id:"Antalya" },

{ kimlik:"m-017498","toprak":true,  devlet:"italya", t:"1919-09-12", b:"D'Annunzio'nun Fiume'yi işgali", tur:"isgal", onem:4, dunya:3, kapsam:"ic", yer_id:"",
  etiket:["italya-birlik","milliyetcilik","kriz","konu-askeri","konu-siyasi"],
  d:"Şair-asker Gabriele D'Annunzio, Paris Barış Konferansı'nın İtalya'ya vermediği Fiume limanını birkaç bin gönüllüyle işgal edip \"Kaptanlık\" ilan etti; on beş ay süren bu işgal, resmî hükümetin yetkisini tanımayan bir paramiliter hareketin ilk büyük örneği olarak faşizmin estetiğine ve yöntemlerine doğrudan model oldu.",
  kaynak:"P. Cannistraro (ed.), Historical Dictionary of Fascist Italy (Greenwood 1982): 'D'Annunzio's coup at Fiume, on September 12, 1919'; Mussolini's Italy (1973) 'September 12. At 11 a.m. d'Annunzio entered Fiume' (archive.org tam metin arama alıntısı; kitap gövdesi açılamadı)", yer_kon:[45.327,14.442] },

{ kimlik:"m-017717","toprak":false,  devlet:"italya", t:"1922-10-28", b:"Roma Yürüyüşü — Mussolini'nin iktidara gelişi", tur:"darbe", onem:5, dunya:5, kapsam:"ic", yer_id:"Roma",
  etiket:["italya-birlik","kriz","siyaset","darbe-askeri","konu-siyasi","konu-darbe"],
  d:"Binlerce Kara Gömlekli faşist milis, Benito Mussolini önderliğinde Roma'ya doğru yürüyüşe geçti; Kral III. Vittorio Emanuele, sıkıyönetim ilan edip orduyla müdahale etmek yerine iki gün sonra Mussolini'yi hükümeti kurmaya davet etti. Tek bir silah patlamadan gerçekleşen bu iktidar devri, İtalya'da yirmi bir yıl sürecek faşist rejimin başlangıcı ve 20. yüzyıl Avrupa siyasetinin en dönüştürücü olaylarından biri oldu.",
  kaynak:"Treccani, Dizionario di Storia, 'Marcia su Roma': \"Manifestazione di carattere eversivo, organizzata dal Partito nazionale fascista il 28 ottobre 1922\"; Mussolini fiilen 30 Ekim'de Roma'ya ulaştı, Yürüyüş'ün kendisi ve kralın hükümet kurma daveti 28-29 Ekim'dedir", ic_not_kaynak:"(gövdesi WebFetch ile okundu)" },

// ══════════════════════════════════════════════════════════════════
// VIII. RÖNESANS, BİLİM VE SANAT — kova dengesini düzeltmek için eklenen kesit
// ══════════════════════════════════════════════════════════════════
// 🔴 İlk 181 maddenin ölçümü kova dağılımını %72 askerî-siyasî / %1 bilim /
// %4 kültür-sanat gösterdi — şartname §2'nin "en sık yapılan hata" dediği
// tam örüntü. Bu on bir madde onu düzeltmek için SONRADAN eklendi; her biri
// yine kendi devletine (etiket) bağlı, ayrı bir "genel İtalya kültürü"
// başlığı DEĞİL.

{ kimlik:"m-010250","toprak":false,  devlet:"milano-dukaligi", t:"1494-01-01", b:"Luca Pacioli'nin çift girişli muhasebeyi kodifiye etmesi (Milano bağlantısı)", tur:"ekonomi", onem:4, dunya:4, kapsam:"ic", yer_id:"Milano",
  etiket:["milano","bilim","ekonomi","konu-bilim","konu-ekonomi"],
  d:"Toskanalı keşiş-matematikçi Luca Pacioli, 'Summa de Arithmetica, Geometria, Proportioni et Proportionalita' adlı eserinde Venedikli tüccarların pratikte kullandığı çift girişli muhasebe yöntemini ilk kez sistemli biçimde yazıya döktü (kitap Venedik'te basıldı). Pacioli birkaç yıl sonra Ludovico Sforza'nın Milano sarayına yerleşip Leonardo da Vinci ile aynı çatı altında çalışacak, ona geometri dersleri verecekti — modern muhasebenin kurucu metni Milano-Venedik-Floransa üçgeninin ortak ürünüdür.",
  kaynak:"Summa de arithmetica, geometria, proportioni et proportionalita (Venedik 1494): Hart, The World of Leonardo da Vinci (1962) 'Pacioli's own book, printed at Venice in 1494'; Accounting History (1995) kaynak sayfası aynı yılı verir (archive.org tam metin arama alıntısı; kitap gövdesi açılamadı)" },

{ kimlik:"m-010459","toprak":false,  devlet:"papalik", t:"1508-01-01", b:"Raphael'in Vatikan Odaları'nı (Stanze) çalışmaya başlaması", tur:"kultur", onem:4, dunya:3, kapsam:"ic", yer_id:"Roma",
  etiket:["papalik","kultur","kultur","konu-kultur"],
  d:"Papa II. Julius, genç Raphael'i Vatikan sarayının özel dairelerini freskle donatmakla görevlendirdi; buradaki 'Atina Okulu' (Antik filozofları Rönesans sanatçılarının yüzleriyle betimleyen kompozisyon), Batı sanatının klasik-Hristiyan sentezinin en çok yeniden üretilen imgelerinden biri oldu.",
  kaynak:"Vatican Museums, Rome (1968): 'Raphael began painting in the Stanza della Segnatura (1508-1511)'; Raphael, Frescos (1903) 'went to Rome and began painting the Stanza della Segnatura, in 1508' (archive.org tam metin arama alıntısı; kitap gövdesi açılamadı)" },

{ kimlik:"m-011724","toprak":false,  devlet:"papalik", t:"1582-10-04", b:"Gregoryen takviminin ilanı", tur:"bilim", onem:5, dunya:5, kapsam:"dis", yer_id:"Roma",
  etiket:["papalik","bilim","reform","konu-bilim","konu-islahat"],
  d:"Papa XIII. Gregory, Jülyen takviminin astronomik yılla biriken sapmasını düzeltmek için hazırlanan yeni takvimi bir fermanla yürürlüğe koydu; 4 Ekim'i izleyen gün doğrudan 15 Ekim ilan edildi. Katolik Avrupa'nın çoğu birkaç yıl içinde, Protestan ve Ortodoks dünyası ise yüzyıllar sonra benimseyecekti — bugün dünyanın neredeyse tamamının kullandığı sivil takvimin kaynağı, papalığın bilimsel-idarî otoritesinin en kalıcı mirasıdır.",
  kaynak:"Treccani Enciclopedia Italiana «Calendario», https://www.treccani.it/enciclopedia/calendario_(Enciclopedia-Italiana)/ (19.12.2026 okundu). Kaynağın verdiği: 4 Ekim 1582'den 15 Ekim'e geçiş (Gregorius XIII)" },

{ kimlik:"m-011176","toprak":false,  devlet:"toskana", t:"1550-01-01", b:"Vasari'nin 'Sanatçıların Hayatları'nı yayımlaması", tur:"kultur", onem:4, dunya:3, kapsam:"ic", yer_id:"Floransa",
  etiket:["floransa","kultur","kultur","konu-kultur"],
  d:"Ressam-mimar Giorgio Vasari, Floransa merkezli İtalyan Rönesans sanatçılarının (Giotto'dan Michelangelo'ya) biyografilerini topladığı 'Le Vite' adlı eserini yayımladı; kitap yalnız bir kaynak değil, sanat tarihi disiplininin kendisinin kurucu metni sayılır ve 'Rönesans' kavramının kendisini büyük ölçüde bu anlatı biçimlendirmiştir.",
  kaynak:"Rowland & Charney, The Collector of Lives: Giorgio Vasari and the Invention of Art (2017): 'publication of the Lives in 1550' (archive.org tam metin arama alıntısı; kitap gövdesi açılamadı)" },

{ kimlik:"m-011697","toprak":false,  devlet:"toskana", t:"1581-01-01", b:"Uffizi Galerisi'nin kurulması", tur:"kultur", onem:3, dunya:2, kapsam:"ic", yer_id:"Floransa",
  etiket:["floransa","toskana","kultur","kultur","konu-kultur"],
  d:"Büyük Dük I. Francesco, babası Cosimo I'in idarî büro binası (uffizi — 'ofisler') olarak yaptırdığı yapının üst katını Medici koleksiyonunun sergilendiği bir galeriye dönüştürdü; dünyanın ilk modern sanat müzelerinden biri sayılan Uffizi, bugün hâlâ Rönesans resminin en zengin koleksiyonlarından birini barındırıyor.",
  kaynak:"G. Fossi, Uffizi: Art, History, Collections (Giunti 2004/2010): 'museum in Modern Europe date back to 1581. In that year Francesco I de' Medici set up a Gallery' (archive.org tam metin arama alıntısı; kitap gövdesi açılamadı)" },

{ kimlik:"m-011959","toprak":false,  devlet:"toskana", t:"1600-10-06", b:"İlk opera 'Euridice'nin Floransa'da sahnelenmesi", tur:"kultur", onem:4, dunya:4, kapsam:"ic", yer_id:"Floransa",
  etiket:["floransa","kultur","kultur","konu-sanat","konu-kultur"],
  d:"Bestecı Jacopo Peri'nin, Floransalı hümanist bir çevrenin (Camerata) antik Yunan tragedyasını müzikle canlandırma deneylerinden doğan 'Euridice'si, Fransa Kralı IV. Henri ile Maria de' Medici'nin düğün kutlamaları vesilesiyle sahnelendi; günümüze tam metniyle ulaşan ilk opera olarak kabul edilir ve Floransa'yı bu yeni sanat formunun doğum yeri yapar — opera birkaç on yıl içinde Venedik ve sonra bütün Avrupa'ya yayılacaktı.",
  kaynak:"Palisca, Studies in the History of Italian Music and Music Theory (Oxford 1994) 'performance shortly after 6 October 1600'; From Composition to Performance: Musicians at Work (1997) 'Peri and Rinuccini's Euridice in the Pitti Palace on 6 October 1600'; Classical Italian Songs (1955) aynı (archive.org tam metin arama alıntısı; kitap gövdesi açılamadı)" },

{ kimlik:"m-009685","toprak":false,  devlet:"cenova", t:"1451-01-01", b:"Kristof Kolomb'un Cenova'da doğması", tur:"kultur", onem:4, dunya:4, kapsam:"ic", yer_id:"Cenova",
  etiket:["ceneviz","kultur","kesif","konu-kultur","konu-kesif"],
  d:"Dünya tarihini değiştirecek 1492 seferinin kaptanı, bir Cenevizli dokumacı ailesinin oğlu olarak dünyaya geldi (kesin doğum günü belgelenmemiştir, yıl tarihçilerce yaygın kabul görür). Kolomb'un Cenova'da denizcilik ve haritacılık öğrenmesi, cumhuriyetin uzun deniz ticareti geleneğinin dolaylı ama en kalıcı mirası sayılır — kendisi İspanya adına sefer yapacak, doğduğu cumhuriyetin bu keşiften doğrudan payı olmayacaktı.",
  kaynak:"Fuson, The Log of Christopher Columbus (1987/1992): 'born circa 1451, by his own testimony in Genoa'; The Truth about Columbus (1957) doğum yılı 'uncertain'; Guinness Book of Records 1492: 'probably in 1451 or early in 1452' (archive.org tam metin arama alıntısı; kitap gövdesi açılamadı)" },

{ kimlik:"m-013500","toprak":false,  devlet:"napoli", t:"1737-11-04", b:"San Carlo Operası'nın açılışı", tur:"kultur", onem:3, dunya:2, kapsam:"ic", yer_id:"Napoli",
  etiket:["napoli","kultur","kultur","konu-sanat","konu-kultur"],
  d:"Bourbon Kralı Carlos'un emriyle inşa edilen Teatro di San Carlo, dönemin Avrupa'sının en büyük opera binası olarak açıldı; Napoli bu tarihten itibaren, kendi bestecileriyle (Neapolitan opera okulu — Alessandro Scarlatti, Pergolesi, Cimarosa) 18. yüzyıl Avrupa müziğinin en etkili merkezlerinden birine dönüştü.",
  kaynak:"Treccani Enciclopedia Italiana «Napoli», https://www.treccani.it/enciclopedia/napoli_(Enciclopedia-Italiana)/ (19.12.2026 okundu). Kaynağın verdiği: 4 Kasım 1737 (EI Napoli: açılış 4 Kasım 1737); madde 4 Mayıs [atlas günü 1737-05-04 idi, kaynağa göre 1737-11-04 yapıldı]" },

{ kimlik:"m-013616","toprak":false,  devlet:"napoli", t:"1748-01-01", b:"Pompeii kazılarının başlaması", tur:"bilim", onem:4, dunya:4, kapsam:"ic", yer_id:"Napoli",
  etiket:["napoli","bilim","kultur","konu-bilim","konu-kultur"],
  d:"Bourbon Kralı Carlos'un emriyle, MS 79'da Vezüv'ün küllerinin altında kalan Roma şehri Pompeii'de sistemli kazılara başlandı (Herculaneum'da birkaç yıl önce başlamıştı); buluntular Avrupa'da neoklasik sanat akımını doğrudan besledi ve modern arkeoloji disiplininin doğuşuna zemin hazırladı — Napoli Krallığı'nın bilim tarihine en kalıcı katkısı budur.",
  kaynak:"Pompeii AD 79: The Treasure of Rediscovery (1979) kronoloji: '1748 Excavation begun at Pompeii on the Via di Nola' (archive.org tam metin arama alıntısı; kitap gövdesi açılamadı)" },

{ kimlik:"m-013951","toprak":false,  devlet:"milano-dukaligi", t:"1778-08-03", b:"La Scala Operası'nın açılışı", tur:"kultur", onem:4, dunya:3, kapsam:"ic", yer_id:"Milano",
  etiket:["milano","kultur","kultur","konu-sanat","konu-kultur"],
  d:"Avusturya idaresindeki Milano'da, önceki tiyatronun yanmasının ardından inşa edilen Teatro alla Scala açıldı; bina kısa sürede dünyanın en prestijli opera sahnelerinden biri hâline geldi ve on dokuzuncu yüzyılda Verdi'nin çoğu eserinin prömiyerine ev sahipliği yapacaktı.",
  kaynak:"Museo Teatrale alla Scala (2010): 'La Scala opened on 3 August 1778 with Antonio Salieri's Europa riconosciuta'; Beauvert, Opera Houses of the World (1996) ve Opera in Italy Today (1995) aynı gün (archive.org tam metin arama alıntısı; kitap gövdesi açılamadı)" },

{ kimlik:"m-013757","toprak":false,  devlet:"milano-dukaligi", t:"1764-01-01", b:"Beccaria'nın 'Suçlar ve Cezalar Hakkında'yı Milano'da yayımlaması", tur:"felsefe", onem:5, dunya:4, kapsam:"ic", yer_id:"Milano",
  etiket:["milano","felsefe","hukuk","reform","konu-din","konu-islahat","konu-hukuk"],
  d:"Milanolu hukukçu Cesare Beccaria, işkenceyi ve ölüm cezasını sistemli biçimde eleştiren 'Dei Delitti e delle Pene'yi anonim yayımladı; eser hızla bütün Avrupa'ya çevrildi ve modern ceza hukukunun (suçun cezayla orantılılığı, işkencenin reddi) kurucu metni sayıldı. Yirmi iki yıl sonra komşu Toskana'nın ölüm cezasını kaldıran ilk Avrupa devleti olmasının (bkz. Floransa bölümü) doğrudan fikrî kaynağıdır.",
  kaynak:"Gibson, Born to Crime: Cesare Lombroso and the Origins of Biological Criminology (2002): 'On Crimes and Punishments published in 1764'; Encyclopedia of Prisons & Correctional Facilities (2005) aynı yıl (archive.org tam metin arama alıntısı; kitap gövdesi açılamadı)" },

];
