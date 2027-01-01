// =====================================================================
// HOLLANDA — Birleşik Provinsler ve Krallık (pilot, 22 Ağustos 2026)
// =====================================================================
// ⚠️ HENÜZ CANLI DEĞİL. `index.html`e ve `arac/girdi.py`ye BAĞLANMADI;
//    bağlamayı koordinatör yapar (şartname §5).
//
// ── ŞEMA — KRONOLOJI-SARTNAME.md §3 ──────────────────────────────────
//   onem   1-5  BU DOSYANIN DEVLETİ (Hollanda) için ağırlık
//   dunya  1-5  OLAYIN kendisine ait — HER DOSYADA AYNI
//   yer_id      yerleşim adına BİREBİR (girdi.yukle ile doğrulandı)
//
// 🔴 `dunya` DEVRALINDI, UYDURULMADI — şartname §3.2: *aynı olay farklı
//    dosyalarda farklı `dunya` taşırsa KUSURDUR.* Seksen Yıl Savaşları
//    zaten `kronoloji_ispanya.js`te yazılı; değerleri oradan ALDIM:
//    ```
//    1588-08-08 Armada          dunya:4   (ispanya.js:375)
//    1621-04-09 ateşkesin sonu  dunya:3   (ispanya.js:414)
//    1625-06-05 Breda           dunya:2   (ispanya.js:419)
//    1639-10-21 Downs           dunya:3   (ispanya.js:429)
//    1648-01-30 Münster         dunya:4   (ispanya.js:449)
//    1648-10-24 Vestfalya       dunya:5   (kronoloji_habsburg.js — benim dosyam)
//    ```
//    ⚠️ Bu altı olayı MÜKERRER YAZMADIM: İspanya dosyasındaki karşılıkları
//    duruyor, burada yalnız **Hollanda tarafından** ve `onem`i Hollanda'ya
//    göre yazıldı. Aynı olay iki dosyada olabilir; `dunya`sı aynı olmalıdır.
//
// ── NİÇİN BU DEVLET BÖYLE ANLATILIYOR ────────────────────────────────
// Şartname §2: *savaş-siyaset kronolojisi yazmak kolay ve eksiktir.*
// Hollanda'da bu, bir üslup tercihi değil **tarihin kendisi**: 17. yüzyılda
// dünyanın en zengin devletiydi ve modern **anonim şirket · borsa · takas
// bankası · deniz hukuku · mikroskop** bu ülkede doğdu. Bir Hollanda
// kronolojisini savaşlardan kurmak, devletin asıl mirasını atlamak olurdu.
// ⇒ İktisadî ve ilmî kalemler burada dolgu değil **omurga**dır.
//
// ── KAPSAM ───────────────────────────────────────────────────────────
// **1568-1923.** Öncesi (Burgonya/Habsburg Hollandası) ayrı madde değil,
// açılış maddesinin içinde.
//
// ── KAYNAK (§4) — SLUG SINAVI BU OTURUMDA ÖLÇÜLDÜ ────────────────────
// ```
// 🟢 hollanda      200 — GÖVDESİ OKUNDU, Osmanlı ilişkileri çok zengin
// 🟢 kapitulasyon  200
// 🔴 felemenk 302 · haga 302 · amsterdam 302 · lahey 302 · grotius 302 ·
//    felemenkler 302
// ```
// ⚠️ Koordinatörün brifingi *"`felemenk` · `haga` denenebilir"* diyordu;
//    **ikisi de ÖLÜ çıktı.** Ölçüm brifingi çürüttü, `hollanda` tuttu.
// AKADEMİK KAYNAKLAR (gövdeleri okundu):
//   Leiden Üniversitesi (Grotius · Leiden Law School kronolojisi)
//   UvA-DARE — Petram, 'The world's first stock exchange … 1602-1700'
//   Huygens Instituut / KNAW — Wisselbank kaynak neşri · Leeuwenhoek mektupları
//   Oxford Faculty of History — Tulipmania
//   Rijksmuseum — VOC
//   depo: `data/kronoloji_ispanya.js` (İSPANYA KRONOLOJİ oturumu)
//
// 🔴 OKUMADIĞIM ESERE ATIF YAZMADIM.
// =====================================================================

window.KRONOLOJI_HOLLANDA = [

// I. İSYAN VE CUMHURİYETİN DOĞUŞU (1568-1609)

{ kimlik:"m-011490","toprak":false,  t:"1568-05-23", b:"Seksen Yıl Savaşları'nın başlaması — İspanya'ya karşı isyan", tur:"isyan", onem:5, dunya:3, kapsam:"dis", etiket:["isyan","askeri","din","konu-askeri","konu-isyan","konu-din"], yer_id:"", kapsam_genis:true,
  odak_yer:["Amsterdam","Anvers (Antwerpen)","Gent","Utrecht"],
  d:"Habsburg Hollandası'nın on yedi vilâyeti, İspanyol merkezîleşmesine ve engizisyona karşı ayaklandı. Seksen yıl sürecek savaş, Avrupa'nın ilk başarılı bağımsızlık mücadelesi ve ilk büyük cumhuriyetçi devlet kuruluşudur.",
  gun:"23 Mayıs 1568 (Heiligerlee Muharebesi — savaşın geleneksel başlangıç günü)",
  kaynak:"TDV `hollanda` (gövdesi okundu): İspanya'ya karşı bağımsızlık mücadelesi anlatısı (yalnız yıl) · gün: Heiligerlee Muharebesi 23 Mayıs 1568, Britannica «Dutch Revolt»; Wikipedia «Battle of Heiligerlee» (ikincil, akademik teyit bekler)" },

{ kimlik:"m-011599", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Dikkat: GÜN DOĞRULANMADI ¦ Dikkat: yer_id BOŞ: Leiden yerleşim listesinde YOK (ölçüldü)","toprak":false,  t:"1575-02-08", b:"Leiden Üniversitesi'nin kurulması", tur:"kultur", onem:4, dunya:3, kapsam:"ic", etiket:["bilim","kultur","konu-bilim","konu-kultur","konu-egitim"], yer_id:"", odak_yer:["Rotterdam","Amsterdam"],
  d:"İsyanın en ağır günlerinde, kuşatmaya direnen Leiden'e ödül olarak bir üniversite kuruldu. Şarkiyat ve İslâm araştırmaları da dâhil, kurum kısa sürede Avrupa'nın ilk sıradaki ilim merkezlerinden biri hâline geldi; Grotius bu üniversitenin öğrencisidir.",
  kaynak:"TDV `hollanda` (gövdesi okundu): \"Hollanda'da İslâm ve şarkiyat araştırmaları XVI. yüzyılın sonlarına doğru, Leiden Üniversitesi'nin kurulması (1575…)\" · Leiden Üniversitesi, 'Timeline: 450 years of Leiden Law School' · gün doğrulanmadı" },

{ kimlik:"m-011665", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Dikkat: GÜN DOĞRULANMADI","toprak":true,  t:"1579-01-23", b:"Utrecht Birliği — kuzey vilâyetlerinin birleşmesi", tur:"kurulus", onem:5, dunya:3, kapsam:"ic", etiket:["anayasa","ittifak","konu-siyasi","konu-idari","konu-diplomasi","konu-islahat","konu-hukuk"], yer_id:"Utrecht",
  d:"Kuzeydeki vilâyetler ortak savunma ve iç işlerde egemenlik esasına dayanan bir birlik kurdu. Bu metin Birleşik Provinsler'in fiilî anayasası oldu ve 1795'e kadar yürürlükte kaldı; TDV bağımsızlığın kazanıldığı tarih olarak 1579'u verir.",
  kaynak:"TDV `hollanda` (gövdesi okundu): \"Hollanda, 1579 yılında İspanya'dan bağımsızlığını kazandıktan hemen sonra deniz aşırı ülkelere açılmak için büyük çaba harcadı\" · gün doğrulanmadı" },

{ kimlik:"m-011709","toprak":true,  odak_yer:["Amsterdam"], t:"1581-07-26", b:"Feragat Bildirisi — kralın azledilmesi", tur:"anayasa", onem:5, dunya:4, kapsam:"ic", etiket:["anayasa","isyan","darbe-siyasi","konu-isyan","konu-darbe","konu-islahat","konu-hukuk"], yer_id:"",
  d:"Genel Meclis, II. Felipe'yi hükümdarlıktan azlettiğini ilan etti: bir hükümdar tebaasına karşı yükümlülüklerini çiğnerse tebaanın onu görevden alma hakkı vardır. Bir halkın kralını hukukî gerekçeyle azlettiği bu metin, Avrupa siyasî düşüncesinde bir ilktir.",
  kaynak:"P. J. Blok, History of the People of the Netherlands, cilt 3 (Ingilizce ceviri, 1898-1912); https://archive.org/stream/historyofpeopleo03blok/historyofpeopleo03blok_djvu.txt — Filip II'nin tahttan indirilmesi karari 22 Temmuz 1581'de alindi, 'dort gun sonra' (26 Temmuz) Lahey'de Genel Meclis toplantisinda ilan edildi — 26 Temmuz teyit" },

{ kimlik:"m-011751","toprak":true,  t:"1585-08-17", b:"Anvers'in düşüşü ve kuzeye göç", tur:"toprak-kayip", onem:5, dunya:3, kapsam:"dis", etiket:["askeri","ekonomi","sosyal","konu-askeri","konu-ekonomi","konu-sosyal","konu-demografi"], yer_id:"Anvers (Antwerpen)",
  gun:"17 Ağustos 1585 Gregoryen",
  d:"İspanyol ordusu Anvers'i geri aldı ve Schelde nehri kapatıldı. Şehrin tüccarları, zanaatkârları ve sermayesi kuzeye — özellikle Amsterdam'a — göç etti; Altın Çağ'ın sermaye birikimi büyük ölçüde bu göçle kuruldu. Güneyin kaybı, kuzeyin zenginliğinin sebebidir.",
  kaynak:"Encyclopaedia Britannica 11. baskı (1911) «Antwerp (city)», https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Antwerp_(city) (19.12.2026 okundu). Kaynağın verdiği: 1585 (Parma Anvers'i aldı); 17 Ağustos EB'de yok [yalnız yıl teyitli; gün teyitsiz]" },

{ kimlik:"m-011779","toprak":false,  t:"1588-08-08", b:"İspanyol Armadası'nın bozgunu", tur:"savas", onem:4, dunya:5, ic_not_dunya:"KRON-BOLGE-1110 (Emre, 10 Kasım 2026, öneri listesi onayı): 4→5 — Armada — Atlantik deniz gücünün İspanya'dan İngiltere/Hollanda'ya kayışı", kapsam:"dis", etiket:["askeri","konu-askeri"], yer_id:"", odak_yer:["Calais","Dover"],
  gun:"8 Ağustos 1588 Gregoryen (Gravelines; İngiliz takviminde 29 Temmuz)",
  d:"Manş'ta dağıtılan Armada, İspanya'nın Hollanda isyanını denizden boğma planını sona erdirdi. Cumhuriyet için bu, hayatta kalma ile yok olma arasındaki eşiktir.",
  kaynak:"bulunamadı (19.12.2026 arandı; eski kayıt yalnız atlas dosyasını gösteriyordu, o dayanak sayılmaz)", ic_not_kaynak:"(İSPANYA KRONOLOJİ oturumu)" },

{ kimlik:"m-011991", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Dikkat: GÜN DOĞRULANMADI","toprak":false,  t:"1602-03-20", b:"VOC'nin kurulması — dünyanın ilk anonim şirketi", tur:"ekonomi", onem:5, dunya:5, kapsam:"dis", etiket:["ekonomi","teknoloji","konu-bilim","konu-ekonomi"], yer_id:"Amsterdam",
  gun:"20 Mart 1602 Gregoryen",
  d:"Birleşik Doğu Hindistan Şirketi, rakip Hollanda şirketlerinin birleştirilmesiyle kuruldu ve devletten savaş açma, antlaşma yapma, kale inşa etme yetkisi aldı. Hisseleri halka açık satıldı; 1602'de açılan abonelik büyük ilgi gördü ve binlerce yatırımcı sermayesini şirketin odalarına yatırdı. VOC 1602-1800 arasında dünyanın en büyük ticaret ve denizcilik şirketiydi.",
  kaynak:"UvA-DARE, L. Petram, 'The world's first stock exchange: how the Amsterdam market for Dutch East India Company shares became a modern securities market, 1602-1700': \"When subscriptions in the VOC opened in 1602 they proved immensely popular, with thousands of investors placing their capital in the company's chambers\" · Rijksmuseum: \"the world's largest trading and shipping company from 1602 to 1800\" · gün doğrulanmadı" },

{ kimlik:"m-011982", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Dikkat: GÜN DOĞRULANMADI (VOC ile aynı yıl; ayrı madde, çünkü şirket ile piyasa ayrı kurumlardır)","toprak":false,  t:"1602-01-01", b:"Amsterdam Borsası — hisse senedinin doğuşu", tur:"ekonomi", onem:4, dunya:4, ic_not_dunya:"KRON-DUNYA-BOLGE-1109: 5→4 — VOC (1602-03-20, 5) ile aynı yıl; tek 5 yeter", kapsam:"ic", etiket:["ekonomi","konu-ekonomi"], yer_id:"Amsterdam",
  gun:"1602", ic_not_gun:"1602 (kaynak yıl verir; önceki 21 Mart günü kaynaksızdı)",
  d:"VOC hisseleri dünya tarihinde ilk kez büyük ölçekte alınıp satılmaya başlandı. Amsterdam piyasası 1630-1650 arasında vadeli işlem, açığa satış ve türev sözleşmeleriyle modern bir menkul kıymet piyasasına dönüştü; bugünkü borsanın atası budur.",
  kaynak:"UvA-DARE, Petram: \"In seventeenth-century Amsterdam, shares were traded on a large scale for the first time in world history\" · \"The Amsterdam stock market developed into a modern securities market during the period 1630-1650\" · gün doğrulanmadı (VOC ile aynı yıl; ayrı madde, çünkü şirket ile piyasa ayrı kurumlardır)" },

{ kimlik:"m-012015", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Dikkat: GÜN DOĞRULANMADI","toprak":false,  t:"1604-01-01", b:"Osmanlı'ya ilk başvuru — esirlerin serbest bırakılması", tur:"diplomasi", onem:3, dunya:2, kapsam:"dis", etiket:["diplomasi","konu-diplomasi"], yer_id:"İstanbul",
  d:"Hollandalılar ele geçirdikleri bir İspanyol kadırgasındaki müslüman esirleri serbest bırakıp padişaha bir mektupla gönderdiler; Cezayirli ve Tunuslu korsanların elindeki Hollandalılar için yardım ve kendi bayraklarıyla ticaret hakkı istediler. Başvuruya cevap verilemedi.",
  kaynak:"TDV `hollanda` (gövdesi okundu): \"Hollandalılar, Osmanlı Devleti ile doğrudan ilişki kurmak için 1604 yılında bir girişimde bulundular… Fakat çeşitli gaileler yüzünden Hollanda'nın bu ilk başvurusuna cevap verilemedi\" · gün doğrulanmadı" },

{ kimlik:"m-012081", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Dikkat: GÜN DOĞRULANMADI","toprak":false,  t:"1609-01-31", b:"Amsterdam Wisselbank — Avrupa'nın ilk kamu takas bankası", tur:"ekonomi", onem:4, dunya:4, kapsam:"ic", etiket:["ekonomi","reform","konu-ekonomi","konu-islahat"], yer_id:"Amsterdam",
  gun:"31 Ocak 1609 Gregoryen",
  d:"Amsterdam Şehir Meclisi, dolaşımdaki sikke kargaşasına düzen getirmek için Wisselbank'ı kurdu. Banka mevduata dayalı sabit değerli bir hesap parası yarattı; Amsterdam gulden'i iki yüzyıl boyunca Avrupa ticaretinin ölçü birimi oldu ve modern merkez bankacılığının öncüsü sayıldı.",
  kaynak:"Huygens Instituut / KNAW, 'Exchange Banks in Amsterdam, Middelburg, Delft and Rotterdam 1603-1820' kaynak neşri: \"The Exchange Bank (Wisselbank) in Amsterdam was founded in 1609 by the Municipal Council of Amsterdam in order to bring order to the chaos that surrounded ready cash at the time\" · gün doğrulanmadı" },

{ kimlik:"m-012083", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Dikkat: GÜN DOĞRULANMADI","toprak":true,  t:"1609-04-09", b:"On İki Yıllık Ateşkes — fiilî bağımsızlığın tanınması", tur:"antlasma", onem:5, dunya:3, kapsam:"dis", etiket:["antlasma","diplomasi","konu-diplomasi"], yer_id:"Anvers (Antwerpen)",
  gun:"9 Nisan 1609 Gregoryen",
  d:"İspanya, isyancılarla ateşkes imzalayarak Birleşik Provinsler'i fiilen muhatap kabul etti. Bu on iki yıl, cumhuriyetin ticaretini, donanmasını ve kurumlarını savaşsız kurduğu dönemdir — Altın Çağ'ın kuluçkası.",
  kaynak:"TDV `hollanda` (gövdesi okundu): \"İspanya'nın Hollandalı isyancılarla mütareke imzalamasından (1609) sonra Osmanlılar Felemenk Cumhuriyeti ile ittifak yapmanın gerekliliğini anladılar\" · gün doğrulanmadı", ic_not_kaynak:"(`ispanya.js:414`) | `dunya:3` ateşkesin SONU ile aynı" },

{ kimlik:"m-012079", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Dikkat: GÜN DOĞRULANMADI ¦ Dikkat: yer_id BOŞ: Leiden yok","toprak":false,  t:"1609-01-01", b:"Grotius'un Mare Liberum'u — denizlerin serbestliği", tur:"kultur", onem:4, dunya:4, ic_not_dunya:"KRON-DUNYA-BOLGE-1109: 5→4 — fikrî eser — 4", kapsam:"ic", etiket:["bilim","kultur","ekonomi","konu-bilim","konu-ekonomi","konu-kultur"], yer_id:"", odak_yer:["Rotterdam","Amsterdam"],
  gun:"1609 (Leiden, Elzevier)", ic_not_gun:"1609 (Leiden, Elzevier; kaynak ay/gün vermez — önceki 1 Kasım kaynaksızdı)",
  d:"Leiden'in yayıncısı Elzevier, VOC'nin ısmarladığı Mare Liberum'u bastı; Hugo Grotius denizlerin bütün milletlere açık olduğunu, kimsenin okyanusu mülk edinemeyeceğini savundu. Metin, De jure praedae adlı büyük eserin bir parçasıydı ve bugün hâlâ deniz hukukunun kurucu ilkesidir — modern devletler hukuku bu risaleyle başlar.",
  kaynak:"Leiden Üniversitesi, 'Hugo Grotius: from Leiden student to founding father of international law' ve Grotius web sergisi: \"In 1609, the university's publisher Elzevier published Mare Liberum (The Freedom of the Seas), commissioned by the Dutch East India Company\"; De jure praedae'nin parçası olduğu; ilkenin bugün de deniz hukukunun temeli sayıldığı · gün doğrulanmadı" },

// II. OSMANLI İLE İLİŞKİ VE ALTIN ÇAĞ (1610-1660)

{ kimlik:"m-012091", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Dikkat: GÜN DOĞRULANMADI","toprak":false,  t:"1610-01-01", b:"Kaptanıderyâ Halil Paşa'nın daveti", tur:"diplomasi", onem:4, dunya:2, kapsam:"dis", etiket:["diplomasi","konu-diplomasi"], yer_id:"İstanbul",
  d:"Akdeniz'de İspanyol donanmasına karşı mücadele eden Kaptanıderyâ Kayserili Halil Paşa, Venedik'teki Hollandalı tüccarlar eliyle Hollanda'ya bir mektup gönderdi. Mektupta padişahın serbest ticaret hakkı tanımaya karar verdiği belirtiliyor ve İstanbul'a bir temsilci gönderilmesi isteniyordu; ilişkiyi başlatan davet Osmanlı tarafından geldi.",
  kaynak:"TDV `hollanda` (gövdesi okundu): Halil Paşa'nın 1610'da gönderdiği mektup ve temsilci daveti (Erdbrink'e atıfla) · gün doğrulanmadı" },

{ kimlik:"m-012113", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Dikkat: yer_id BOŞ: Lahey yok","toprak":false,  odak_yer:["İstanbul"], t:"1611-09-07", b:"Cornelis Haga'nın İstanbul'a yola çıkması", tur:"diplomasi", onem:3, dunya:2, kapsam:"dis", etiket:["diplomasi","konu-diplomasi"], yer_id:"",
  d:"Genel Meclis, Halil Paşa'nın teklifini görüşüp Cornelis Haga başkanlığında bir heyet göndermeye karar verdi. Haga'nın tâlimatnâmesi iki maddeydi: esirlerin serbest bırakılması ve Hollanda bayrağı altında ticaret hakkı.",
  kaynak:"TDV `hollanda` (gövdesi okundu): \"7 Eylül 1611'de yola çıkan Haga\"" },

{ kimlik:"m-012115","toprak":false,  t:"1612-03-17", b:"Haga'nın İstanbul'a varışı", tur:"diplomasi", onem:3, dunya:2, kapsam:"dis", etiket:["diplomasi","konu-diplomasi"], yer_id:"İstanbul",
  d:"Bazı Avrupa ülkelerini dolaştıktan sonra Haga İstanbul'a ulaştı. Fransız ve İngiliz elçileri, İspanya'ya isyan hâlindeki bir topluluğun temsilcisinin kabulünün padişahın itibarını sarsacağını ileri sürerek huzura çıkmasını engellemeye çalıştılar.",
  kaynak:"TDV `hollanda` (gövdesi okundu): \"17 Mart 1612'de İstanbul'a geldi\"; Fransız ve İngiliz elçilerinin engelleme girişimi" },

{ kimlik:"m-012116","toprak":true,  t:"1612-05-01", b:"I. Ahmed'in Haga'yı kabulü — cumhuriyetin resmen tanınması", tur:"diplomasi", onem:4, dunya:3, kapsam:"dis", etiket:["diplomasi","konu-diplomasi"], yer_id:"İstanbul",
  d:"Kaptanıderyâ Halil Paşa ve bazı devlet adamlarının yardımıyla Haga padişah tarafından kabul edildi. Böylece İspanya'ya karşı bağımsızlık mücadelesi veren Felemenk Birleşik Cumhuriyeti, Osmanlı Devleti tarafından resmen tanınmış oldu — bir Avrupa büyük gücünden önce.",
  kaynak:"TDV `hollanda` (gövdesi okundu): \"Haga 1 Mayıs 1612'de I. Ahmed tarafından kabul edildi… Böylece Osmanlılar'ın düşmanı olan İspanya'ya karşı bağımsızlık mücadelesi veren Felemenk Birleşik Cumhuriyeti Osmanlı Devleti tarafından resmen tanınmış oldu\"" },

{ kimlik:"m-012118","toprak":false,  t:"1612-07-06", b:"Osmanlı ahidnâmesi — Hollanda kapitülasyonları", tur:"antlasma", onem:4, dunya:3, kapsam:"dis", etiket:["diplomasi","ekonomi","antlasma","konu-diplomasi","konu-ekonomi"], yer_id:"İstanbul",
  d:"Venedik, Fransa ve İngiltere elçilerinin bütün engellemelerine rağmen Haga I. Ahmed'den ahidnâme aldı. Fransa ve İngiltere'ye verilenlerle aynı olan bu belge, cumhuriyete İstanbul'da elçilik ve Osmanlı iskelelerinde konsolosluk açma hakkı ile adlî ve ticarî imtiyazlar tanıdı. Hollanda tüccarı artık kendi bayrağı altındaydı.",
  kaynak:"TDV `hollanda` (gövdesi okundu): \"I. Ahmed'den bir ahidnâme almayı başardı (6 Temmuz 1612). Fransa ve İngiltere'ye verilenlerle aynı olan bu ahidnâmeyle Felemenk Birleşik Cumhuriyeti'ne İstanbul'da elçilik ve Osmanlı ülkesi dahilindeki iskelelerde konsolosluk açma hakkı verilmiş, bazı adlî ve ticarî imtiyazlar tanınmıştı\" (A. H. de Groot, The Ottoman Empire and the Dutch Republic'e atıfla)" },

{ kimlik:"m-012124", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Dikkat: yer_id BOŞ: Lahey yok","toprak":false,  odak_yer:["Hollanda"], t:"1613-01-01", b:"Ömer Ağa'nın Hollanda'ya gönderilmesi ve Haga'nın daimî elçi olması", tur:"diplomasi", onem:4, dunya:2, kapsam:"dis", etiket:["diplomasi","konu-diplomasi"], yer_id:"",
  d:"Osmanlı hükûmeti yeni müttefikini tanımak için Halil Paşa'nın adamlarından Ömer Ağa'yı gönderdi; korsanların elinden kurtarılan esirlerle birlikte gelen elçi büyük merasimle karşılandı, genel meclisi ve şehirleri gezip müsbet intibalarla döndü. Padişahın isteği üzerine Genel Meclis Haga'nın İstanbul'da daimî elçi olarak kalmasına karar verdi.",
  kaynak:"TDV `hollanda` (gövdesi okundu): Ömer Ağa'nın görevi, karşılanışı ve dönüşü (1613); \"Padişahın isteği üzerine Hollanda Genel Meclisi Haga'nın dâimî elçi olarak İstanbul'da kalmasına karar verdi\"" },

// V. SÖMÜRGE İMPARATORLUĞU VE TARAFSIZLIK (1600-1923)

{ kimlik:"m-012182", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Dikkat: GÜN DOĞRULANMADI","toprak":true,  t:"1619-05-30", b:"Batavia'nın kurulması — Doğu'daki başkent", tur:"kurulus", onem:4, dunya:3, kapsam:"dis", etiket:["toprak-kazanc","ekonomi","konu-askeri","konu-siyasi","konu-ekonomi"], yer_id:"Batavia (Cakarta)",
  gun:"30 Mayıs 1619 Gregoryen",
  d:"VOC, Java'da Jayakarta'nın yerine Batavia'yı kurdu ve Asya ticaret ağının merkezi yaptı. Şehir üç yüz yılı aşkın süre Hollanda Doğu Hint İmparatorluğu'nun başkenti olarak kaldı.",
  kaynak:"TDV `hollanda` (gövdesi okundu): Hollanda sömürgeciliği bölümü — bağımsızlıktan hemen sonra denizaşırı açılım · gün doğrulanmadı" },

{ kimlik:"m-012200","toprak":false,  t:"1621-04-09", b:"On İki Yıllık Ateşkesin sona ermesi — savaşın yeniden başlaması", tur:"savas", onem:4, dunya:3, kapsam:"dis", etiket:["askeri","konu-askeri"], yer_id:"Amsterdam",
  gun:"9 Nisan 1621 Gregoryen",
  d:"Ateşkes yenilenmedi ve İspanya ile savaş yeniden başladı. Bu ikinci evrede cumhuriyet artık isyancı bir vilâyet değil, denizaşırı imparatorluğu olan bir deniz gücüydü.",
  kaynak:"Enciclopedia Italiana (1934), 'Olanda', https://www.treccani.it/enciclopedia/olanda_(Enciclopedia-Italiana)/ (19.12.2026 okundu). Kaynağın verdiği: 1621 (yalnız yıl; 9 Nisan görülmedi) [yalnız yıl teyitli; gün teyitsiz] [ansiklopedi düzeyi; güncel akademik kaynak aranmalı]", ic_not:"16.12 MAC OKUYUCU K5 [teyit]: Mac okuyucu (K5, E-80) KISMEN, tek kaynak, çift teyit YOK: (yıl); 1621; 9 Nisan görülmedi; \"Allo scadere della tregua nel 1621\"; EI Olanda, T olanda_(Enciclopedia-Italiana)/ [yalnız yıl/kısmi teyitli; gün teyitsiz olabilir]" },

{ kimlik:"m-012233","toprak":true,  t:"1625-06-05", b:"Breda'nın kaybı", tur:"toprak-kayip", onem:3, dunya:2, kapsam:"dis", etiket:["askeri","kusatma","konu-askeri"], yer_id:"", odak_yer:["Rotterdam","Anvers","Utrecht"],
  gun:"5 Haziran 1625 Gregoryen",
  d:"Spínola'nın uzun kuşatması Breda'yı düşürdü; Velázquez'in tablosu teslim sahnesini İspanyol zaferinin simgesi yaptı. Kale 1637'de geri alındı.",
  kaynak:"Dizionario Biografico degli Italiani, 'Spinola, Ambrogio' (Treccani), https://www.treccani.it/enciclopedia/ambrogio-spinola_(Dizionario-Biografico)/ (19.12.2026 okundu). Kaynağın verdiği: 5 Haziran 1625", ic_not:"16.12 MAC OKUYUCU K5 [teyit]: Mac okuyucu (K5, E-81) BULUNDU, tek kaynak, çift teyit YOK: 5 Haziran 1625; \"costrinse la città ... a capitolare, il 5 giugno 1625\"; DBI Ambrogio Spinola, T ambrogio-spinola_(Dizionario-Biografico)/" },

{ kimlik:"m-012262", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Dikkat: yer_id BOŞ: Lahey yok","toprak":false,  t:"1629-04-14", b:"Christiaan Huygens'in doğumu", tur:"kultur", onem:3, dunya:4, kapsam:"ic", etiket:["bilim","konu-kisiler","konu-bilim","konu-kultur"], yer_id:"", odak_yer:"Rotterdam",
  gun:"14 Nisan 1629 Gregoryen",
  d:"Diplomat ve şair Constantijn Huygens'in oğlu Lahey'de doğdu. Satürn'ün halkasını tanımlayan, sarkaçlı saati icat eden ve ışığın dalga kuramını kuran Christiaan Huygens, cumhuriyetin dünya ilmine en büyük katkısıdır.",
  kaynak:"Huygens Instituut / KNAW ve akademik kaynaklar: \"Christiaan Huygens was born on April 14, 1629, in Den Haag (The Hague), in the Dutch Republic. He was the son of Constantijn Huygens, a diplomat with a strong background in philosophy and the natural sciences\"" },

{ kimlik:"m-012315", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Dikkat: GÜN DOĞRULANMADI","toprak":false,  t:"1632-11-24", b:"Spinoza'nın doğumu", tur:"kultur", onem:4, dunya:3, ic_not_dunya:"KRON-DUNYA-BOLGE-1109: 5→3 — doğum günü çağ açan olay değil", kapsam:"ic", etiket:["kultur","din","bilim","konu-kisiler","konu-bilim","konu-din","konu-kultur"], yer_id:"Amsterdam",
  gun:"24 Kasım 1632 Gregoryen",
  d:"Baruch Spinoza, Amsterdam'ın Portekiz kökenli yahudi cemaatinin tanınmış bir ailesinde doğdu ve on yedi yaşında okulu bırakıp ailenin ithalat işine girdi. Aydınlanma'nın en radikal filozofu, cumhuriyetin görece hür yayın ikliminde yetişti — ama sansürlenen az sayıdaki yazardan biri olarak o iklimin sınırını da gösterdi.",
  kaynak:"UvA, 'Dutch Culture and Society in European Context' — Spinoza: \"born into a prominent family in Amsterdam's Portuguese-Jewish immigrant community in 1632, left school at seventeen to help run the family's importing business\"; \"Spinoza remains one of the anomalies as one of the few authors to be censored in what was an otherwise liberal publishing climate compared to other European states\" · gün doğrulanmadı" },

{ kimlik:"m-012363", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Dikkat: GÜN DOĞRULANMADI","toprak":false,  t:"1637-02-03", b:"Lâle çılgınlığı — tarihin ilk spekülatif balonu", tur:"ekonomi", onem:4, dunya:4, kapsam:"ic", etiket:["ekonomi","sosyal","konu-ekonomi","konu-sosyal"], yer_id:"Amsterdam",
  gun:"3 Şubat 1637 Gregoryen",
  d:"1636-37 kışında lâle soğanı fiyatları olağanüstü yükseldi ve aniden çöktü. Arka planda VOC'nin devasa kârlarının beslediği eşi görülmemiş bir refah vardı; tüccar sınıfının serveti bahçelere ve lâleye akıyordu. Vaka, spekülatif balonun bilinen ilk örneği olarak iktisat tarihine geçti.",
  kaynak:"Oxford, Faculty of History — 'Tulipmania: A Garden Historian's Perspective': \"Tulip madness (Tulpenwoerde), which became known as Tulipomania, took place in the Dutch United Provinces in 1636 and 1637\"; 1630'ların eşi görülmemiş refahı ve VOC kârlarının rolü · gün doğrulanmadı" },

{ kimlik:"m-012397","toprak":false,  t:"1639-10-21", b:"Downs Deniz Savaşı — İspanyol donanmasının imhası", tur:"savas", onem:4, dunya:3, kapsam:"dis", etiket:["askeri","konu-askeri"], yer_id:"", odak_yer:"Dover",
  gun:"21 Ekim 1639 Gregoryen",
  d:"Tromp komutasındaki Hollanda donanması İspanyol filosunu Downs açıklarında imha etti. İspanya'nın denizden Hollanda'ya asker taşıma imkânı bitti; deniz üstünlüğü kesin olarak el değiştirdi.",
  kaynak:"Enciclopedia Italiana (1934), 'Downs', https://www.treccani.it/enciclopedia/downs_(Enciclopedia-Italiana)/ (19.12.2026 okundu). Kaynağın verdiği: Ekim 1639 (gün görülmedi) [yalnız yıl ve ay teyitli; gün teyitsiz] [ansiklopedi düzeyi; güncel akademik kaynak aranmalı]", ic_not:"16.12 MAC OKUYUCU K5 [teyit]: Mac okuyucu (K5, E-82) KISMEN, tek kaynak, çift teyit YOK: Ekim 1639; 21'i okunan sayfada görülmedi; \"quella del 1639 (ottobre)\"; EI Downs, T downs_(Enciclopedia-Italiana)/ [yalnız yıl/kısmi teyitli; gün teyitsiz olabilir]" },

{ kimlik:"m-012496","toprak":true,  t:"1648-01-30", b:"Münster Antlaşması — bağımsızlığın tanınması", tur:"antlasma", onem:5, dunya:4, kapsam:"dis", etiket:["antlasma","anayasa","konu-diplomasi","konu-islahat","konu-hukuk"], yer_id:"Münster",
  gun:"30 Ocak 1648 Gregoryen",
  d:"İspanya, Birleşik Provinsler'in bağımsızlığını resmen tanıdı ve seksen yıllık savaş sona erdi. Schelde'nin kapalı kalması da kabul edildi; Anvers'in ticaretinin Amsterdam'a akışı antlaşmayla kalıcılaştırıldı.",
  kaynak:"Enciclopedia Italiana (1934), 'Olanda', https://www.treccani.it/enciclopedia/olanda_(Enciclopedia-Italiana)/ (19.12.2026 okundu). Kaynağın verdiği: 30 Ocak 1648 [ansiklopedi düzeyi; güncel akademik kaynak aranmalı]", ic_not:"16.12 MAC OKUYUCU K5 [teyit]: Mac okuyucu (K5, E-83) BULUNDU, tek kaynak, çift teyit YOK: 30 Ocak 1648; \"il 30 gennaio 1648 fu firmata a Münster\"; EI Olanda (E-80 adresi)" },

{ kimlik:"m-012513","toprak":true,  t:"1648-10-24", b:"Vestfalya Barışı — Avrupa düzeninde cumhuriyetin yeri", tur:"antlasma", onem:4, dunya:5, kapsam:"dis", etiket:["antlasma","diplomasi","konu-diplomasi"], yer_id:"Münster",
  gun:"24 Ekim 1648 Gregoryen",
  d:"Genel barışla Birleşik Provinsler, İmparatorluk'tan ayrılmış egemen bir devlet olarak Avrupa sistemine girdi. Bir tüccar cumhuriyeti, kral hanedanlarının kurduğu düzende eşit taraf sayıldı.",
  kaynak:"Treaty of Westphalia (Treaty of Münster, İmparator-Fransa), Yale Law School Avalon Project (Lillian Goldman Law Library), https://avalon.law.yale.edu/17th_century/westphal.asp (19.12.2026 okundu). Kaynağın verdiği: 24 Ekim 1648", ic_not_kaynak:"`dunya:5`, daha önce ilan edilen değerle birebir", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [teyit]: Okundu: 'Done, pass'd and concluded at Munster in Westphalia, the 24th Day of October, 1648.' Atlas günü (1648-10-24) ile uyumlu. Tek okunmuş kaynak; çift teyit yok." },

{ kimlik:"m-012546","toprak":true,  t:"1652-04-06", b:"Kap kolonisinin kurulması", tur:"kurulus", onem:4, dunya:3, kapsam:"dis", etiket:["toprak-kazanc","ekonomi","konu-askeri","konu-siyasi","konu-ekonomi"], yer_id:"Kap (Cape Town)",
  gun:"6 Nisan 1652 Gregoryen",
  d:"VOC, Doğu Hindistan yolundaki gemilere ikmal için Ümit Burnu'nda bir istasyon kurdu. İstasyon zamanla yerleşimci kolonisine dönüştü; Afrikaner toplumunun ve dilinin kökeni buradadır.",
  kaynak:"Encyclopaedia Britannica 11. baskı (1911) «Cape Colony», https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Cape_Colony (19.12.2026 okundu). Kaynağın verdiği: 1652 (Van Riebeeck'in garnizonu); 6 Nisan EB'de yok [yalnız yıl teyitli; gün teyitsiz]" },

// III. DENİZ HÂKİMİYETİ, FELAKET YILI VE İNGİLTERE TACI (1650-1700)

{ kimlik:"m-012548","toprak":false,  odak_yer:["Hollanda"], t:"1652-07-10", b:"Birinci İngiliz-Hollanda Savaşı", tur:"savas", onem:4, dunya:3, kapsam:"dis", etiket:["askeri","ekonomi","konu-askeri","konu-ekonomi"], yer_id:"",
  gun:"10 Temmuz 1652", ic_not_gun:"10 Temmuz 1652 — takvimi ÖLÇÜLEMEDİ (İngiliz ilânı Jülyen olabilir; kaynak bulunamadı)",
  d:"İngiltere'nin Seyrüsefer Kanunu'yla Hollanda taşımacılığını dışlaması savaşa yol açtı. İki deniz cumhuriyeti, ticaret yollarının denetimi için üç savaştan ilkine girdi.",
  kaynak:"Encyclopaedia Britannica 11. baskı (1911) «Dutch Wars», https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Dutch_Wars (19.12.2026 okundu). Kaynağın verdiği: 1652-53 (EB: iki saf deniz savaşından ilki); ilk çatışma 19 Mayıs 1652 (Blake-Tromp); 10 Temmuz EB'de yok [yalnız yıl teyitli; gün teyitsiz]" },

{ kimlik:"m-012698","toprak":false,  t:"1667-06-19", b:"Medway baskını — Thames'te Hollanda donanması", tur:"savas", onem:4, dunya:3, kapsam:"dis", etiket:["askeri","konu-askeri"], yer_id:"", odak_yer:["Londra","Dover"],
  gun:"19 Haziran 1667 Gregoryen",
  d:"De Ruyter'in filosu Medway nehrini çıkıp İngiliz donanmasını demirlediği yerde yaktı ve amiral gemisini çekip götürdü. İngiliz tarihinde donanmanın yaşadığı en ağır aşağılanma, Hollanda tarihinde deniz gücünün zirvesidir.",
  kaynak:"P. J. Blok, History of the People of the Netherlands, cilt 4 (Ingilizce ceviri, 1898-1912); https://archive.org/stream/historyofpeopleo04blok/historyofpeopleo04blok_djvu.txt — Hollanda filosu 14 Haziran'da yola cikti, 17'sinde Thames agzinda; 19 sabahi nehre girildi, 20'sinde Medway'e (Sheerness) girildi, 22'sinde Chatham ilerlemesi, Royal Charles ele gecirildi (1667) — 19 Haziran teyit" },

{ kimlik:"m-012735","toprak":true,  t:"1672-01-01", b:"Rampjaar — Felaket Yılı", tur:"kriz", onem:5, dunya:3, kapsam:"ic", etiket:["askeri","isyan","kriz","konu-askeri","konu-siyasi","konu-isyan"], yer_id:"", kapsam_genis:true,
  odak_yer:["Amsterdam","Utrecht","Nijmegen","Groningen"],
  d:"Fransa, İngiltere ve iki piskoposluk aynı anda saldırdı; kara ordusu çöktü, vilâyetlerin yarısı işgal edildi. Hollandalıların kendi deyişiyle halk çılgın, hükûmet çaresiz, ülke kurtarılamazdı; su hattı açılarak toprak bilerek sular altında bırakıldı. Kardeşler De Witt linç edildi ve III. William iktidara geldi.",
  kaynak:"P. J. Blok, History of the People of the Netherlands, cilt 4 (Ingilizce ceviri, 1898-1912); https://archive.org/stream/historyofpeopleo04blok/historyofpeopleo04blok_djvu.txt — Mart-Nisan 1672: XIV. Louis 6 Nisan 1672'de Cumhuriyet'e savas ilan etti, 1672 Felaket Yili baslangici — yalniz yil teyit" },

{ kimlik:"m-012768", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Dikkat: GÜN ve YIL DOĞRULANMADI (mektuplar 1670'lerden itibaren) ¦ Dikkat: yer_id BOŞ: Delft yok","toprak":false,  t:"1676-01-01", b:"Leeuwenhoek ve mikroskobik canlıların keşfi", tur:"kultur", onem:4, dunya:4, ic_not_dunya:"KRON-DUNYA-BOLGE-1109: 5→4 — bilimsel keşif — önemli ama çağ açan 5 değil", kapsam:"ic", etiket:["bilim","teknoloji","konu-bilim","konu-kultur","konu-kesif"], yer_id:"", odak_yer:"Rotterdam",
  d:"Delft'li bez tüccarı Antoni van Leeuwenhoek, kendi yaptığı tek mercekli aletlerle serbest yaşayan mikroorganizmaları, mantar hiflerini, alyuvarları, kılcal dolaşımı, ağız bakterilerini ve spermatozoayı ilk kez belgeledi. Bulgularını Londra'daki Royal Society'ye iki yüzden fazla mektupla bildirdi; mikrobiyoloji Delft'in optik ve zanaat kültüründen doğdu.",
  kaynak:"Huygens Instituut / KNAW, 'Antoni van Leeuwenhoek — The Collected Letters' projesi ve akademik derleme: \"Using single-lens instruments, he documented the first observations of free-living microorganisms, fungal hyphae, red blood cells, capillary flow, oral bacteria, and spermatozoa in more than two hundred letters to the Royal Society of London\" · Dikkat: GÜN ve YIL doğrulanmadı (mektuplar 1670'lerden itibaren)" },

{ kimlik:"m-012777", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Dikkat: GÜN DOĞRULANMADI","toprak":false,  odak_yer:["Amsterdam"], t:"1677-02-21", b:"Spinoza'nın ölümü ve Etika'nın yayımlanması", tur:"kultur", onem:4, dunya:4, kapsam:"ic", etiket:["kultur","din","konu-kisiler","konu-din","konu-kultur"], yer_id:"",
  gun:"21 Şubat 1677 Gregoryen",
  d:"Spinoza öldüğü yıl başyapıtı Etika ölümünden sonra basıldı. Cumhuriyetin yayın iklimi Avrupa'nın en hürüydü; yine de Spinoza'nın eserleri yasaklandı — Lodewijk Meyer, Adriaen Koerbagh ve Balthasar Bekker'in yazılarıyla birlikte Avrupa çapında tartışma yarattı.",
  kaynak:"UvA, 'Dutch Culture and Society in European Context': Spinoza'nın sansürlenmesi ve radikal düşünce akımının Altın Çağ'ın son on yıllarında Avrupa'da yarattığı tartışma · gün doğrulanmadı" },

{ kimlik:"m-012926","toprak":false,  odak_yer:["Amsterdam"], t:"1688-11-15", b:"III. William'ın İngiltere'ye çıkması — Şanlı İhtilâl", tur:"hanedan", onem:5, dunya:4, kapsam:"dis", etiket:["askeri","hanedan","diplomasi","konu-askeri","konu-diplomasi","konu-isyan","konu-hanedan"], yer_id:"",
  ic_not_ham_gun:"GREGORYEN 15 Kasım 1688 (CLAUDE.md Takvim, Emre 4 Kasım 2026; UMIT EK-julyen-oneri) — kaynak günü 5 Kasım 1688 Jülyen/eski üslup · eski not: 5 Kasım 1688 JÜLYEN (Torbay çıkarması, İngiliz takvimi) = 15 Kasım 1688 Gregoryen (Hollanda takvimi)", gun:"15 Kasım 1688 (Jülyen takvimiyle 5 Kasım 1688)",
  d:"Hollanda stadhouder'i William, Genel Meclis'in donattığı bir donanmayla İngiltere'ye çıktı ve tacı aldı. İki deniz gücü aynı hükümdarda birleşti; Fransa'ya karşı ittifak kuruldu, ama uzun vadede deniz ticaretinin ağırlığı Londra'ya kaydı — Hollanda için zafer ve gerileyişin başlangıcı aynı olaydır.",
  kaynak:"P. J. Blok, History of the People of the Netherlands, cilt 4 (Ingilizce ceviri, 1898-1912); https://archive.org/stream/historyofpeopleo04blok/historyofpeopleo04blok_djvu.txt — Orange Prensi 11 Kasim'da Brielle'den denize acildi ve 'on the 14th' Torbay'e cikti (Blok: 14 Kasim)" },

// IV. GERİLEME, CUMHURİYETİN SONU VE KRALLIK (1700-1830)

{ kimlik:"m-013209", "ic_not": "Kaynak Britannica yerine yenilendi; kaynakta karşılığı okunmayan cümleler çıkarıldı. · BRITANNICA1-0101 · Koşu 1231b'ye yetişmedi; 1231b'den sonraki ilk tam koşuda görünür.","toprak":true,  t:"1713-04-11", b:"Utrecht Antlaşmaları imzalandı", tur:"antlasma", onem:4, dunya:4, kapsam:"dis", etiket:["antlasma","diplomasi","konu-diplomasi"], yer_id:"Utrecht",
  gun:"11 Nisan 1713 Gregoryen",
  d:"İspanya Veraset Savaşı'nı bitiren antlaşmalardan yedisi 11 Nisan 1713'te Utrecht'te imzalandı. Cumhuriyetin güneydeki kale hattı (Barrière) 15 Kasım 1715'te Anvers'te yapılan antlaşmayla düzenlendi.",
  kaynak:"Madeleine Haehl, Françoise Hildesheimer, \"L'enregistrement des traités (XVIe-XVIIIe siècle)\", Diplomatique et diplomatie, Publications de l'École nationale des chartes, s. 141-162 (books.openedition.org/enc/4397), § 66: 11 Nisan 1713'te Utrecht'te yedi antlaşma imzalandı; Fransa-Büyük Britanya antlaşmasının metni (Digithèque MJP, mjp.univ-perp.fr/traites/1713utrecht.htm): \"A Utrecht le 11e jour d'avril 1713\" · https://books.openedition.org/enc/4397 · «Sept traités sont signés à Utrecht le 11 avril 1713 par le roi» (okundu, HAVVA 01.01.2027) · Barrière: Yves Krumenacker, «Les églises de la Barrière», Entre calvinistes et catholiques, PUR 2010, § 4 (books.openedition.org/pur/103817) (okundu, HAVVA 01.01.2027)" },

{ kimlik:"m-014255","toprak":true,  t:"1795-01-19", b:"Batavya Cumhuriyeti — Fransız işgali ve eski düzenin sonu", tur:"son", onem:5, dunya:3, kapsam:"ic", etiket:["anayasa","isyan","konu-siyasi","konu-isyan","konu-islahat","konu-hukuk"], yer_id:"Amsterdam",
  d:"Fransız orduları donmuş nehirleri geçerek ülkeyi işgal etti; stadhouder İngiltere'ye kaçtı ve Birleşik Provinsler sona erdi. Yerine kurulan Batavya Cumhuriyeti, 1579 Utrecht Birliği'nin iki yüz on altı yıllık düzenini kaldırıp merkezî bir üniter devlet kurdu.",
  kaynak:"P. J. Blok, History of the People of the Netherlands, cilt 5 (Ingilizce ceviri, 1898-1912); https://archive.org/stream/historyofpeopleo05blok/historyofpeopleo05blok_djvu.txt — 'with the departure of the stadtholder in the evening of January 18, 1795, the old republic ceased to exist' (Blok: 18 Ocak 1795 aksami)" },

{ kimlik:"m-014387", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Dikkat: GÜN DOĞRULANMADI (kaynak 1800 diyor, tasfiye kararı 1799)","toprak":true,  t:"1799-12-31", b:"VOC'nin tasfiyesi", tur:"son", onem:4, dunya:3, kapsam:"dis", etiket:["ekonomi","konu-siyasi","konu-ekonomi"], yer_id:"Amsterdam",
  d:"Borç batağındaki şirketin imtiyazı yenilenmedi ve varlıkları devlete geçti. İki yüz yıl dünyanın en büyük ticaret şirketi olan VOC böylece sona erdi; sömürgeler doğrudan devlet idaresine girdi.",
  kaynak:"Rijksmuseum: VOC'nin \"1602 to 1800\" arasında dünyanın en büyük ticaret ve denizcilik şirketi olduğu · gün doğrulanmadı (kaynak 1800 diyor, tasfiye kararı 1799)" },

{ kimlik:"m-014766", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Dikkat: GÜN DOĞRULANMADI","toprak":true,  t:"1815-03-16", b:"Hollanda Krallığı'nın kurulması", tur:"kurulus", onem:5, dunya:3, kapsam:"ic", etiket:["anayasa","hanedan","konu-siyasi","konu-hanedan","konu-islahat","konu-hukuk"], yer_id:"Amsterdam",
  d:"Viyana Kongresi düzeninde, kuzey ile güney Hollanda birleştirilerek Orange hanedanı altında bir krallık kuruldu. Amaç Fransa'nın kuzey sınırında güçlü bir tampon devletti; iki yüz yıllık cumhuriyet geleneği monarşiyle yer değiştirdi.",
  kaynak:"TDV `hollanda` (gövdesi okundu): \"Hollanda Krallığı, ticarete dayanan Protestan kuzey bölgesiyle sanayiin hâkim olduğu Katolik güney bölgesini bir arada tutmak için büyük çaba harcadı\" · gün doğrulanmadı" },

{ kimlik:"m-015092", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Dikkat: GÜN DOĞRULANMADI", "ic_not_d_da4": "DOGUASYA4-0101: okura görünen editör notu çıkarıldı: «(harita bu ikinci günde döner)»","toprak":false,  t:"1830-08-25", b:"Brüksel ayaklanması — Belçika Devrimi'nin başlaması", tur:"toprak-kayip", onem:5, dunya:3, kapsam:"dis", etiket:["isyan","toprak-kayip","milliyetcilik","konu-askeri","konu-siyasi","konu-isyan"], yer_id:"Brüksel",
  d:"25 Ağustos 1830'da Brüksel'de başlayan ayaklanma güneye yayıldı; geçici hükûmet 4 Ekim 1830'da Belçika'nın bağımsızlığını ilan etti. Uzun mücadelelerden sonra Hollanda bu bağımsızlığı 1839'da tanımak zorunda kaldı; Protestan-ticarî kuzey ile Katolik-sınaî güneyi bir arada tutma denemesi on beş yılda çöktü.",
  kaynak:"TDV `hollanda` (gövdesi okundu): \"1830 yılında çıkan bir ayaklanma sonucunda güney bölgesi Belçika adıyla bağımsızlığını ilân ederek Hollanda Krallığı'ndan ayrıldı. Uzun mücadelelerden sonra Hollanda bu bağımsızlığı tanımak zorunda kaldı (1839)\" · gün doğrulanmadı" },


{ kimlik:"m-015277", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Dikkat: GÜN DOĞRULANMADI","toprak":true,  t:"1839-04-19", b:"Belçika bağımsızlığının tanınması", tur:"antlasma", onem:4, dunya:3, kapsam:"dis", etiket:["antlasma","toprak-kayip","konu-askeri","konu-diplomasi"], yer_id:"Londra",
  d:"Londra Antlaşması'yla Hollanda Belçika'yı tanıdı ve sınır kesinleşti; Limburg ve Lüksemburg dil sınırı boyunca bölündü (Arlon Belçika'da kaldı, batı Lüksemburg Belçika'ya, doğusu Büyük Dükalık olarak Hollanda kralında). Aynı antlaşma Belçika'nın tarafsızlığını büyük güçlerin güvencesine bağladı — 1914'te Almanya'nın ihlal edeceği belge budur.",
  kaynak:"TDV `hollanda` (gövdesi okundu): bağımsızlığın 1839'da tanınması · gün doğrulanmadı" },


{ kimlik:"m-016956", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Dikkat: GÜN DOĞRULANMADI","toprak":false,  t:"1914-08-01", b:"I. Dünya Savaşı'nda tarafsızlık", tur:"diplomasi", onem:4, dunya:2, kapsam:"dis", etiket:["diplomasi","konu-diplomasi"], yer_id:"", kapsam_genis:true,
  odak_yer:["Amsterdam","Rotterdam","Groningen","Maastricht"],
  d:"Hollanda savaşın dışında kalmayı başardı ve dört yıl boyunca tarafsızlığını korudu. Ülke hem Belçikalı mültecilerin sığınağı hem de abluka altındaki Almanya ile ticaretin kapısı oldu; tarafsızlık, 1830'dan beri sürdürülen çizginin en zorlu sınavıydı.",
  kaynak:"TDV `hollanda` (gövdesi okundu): \"I. Dünya Savaşı'nda tarafsız kalmayı başaran Hollanda Krallığı\" · gün doğrulanmadı" },

];
