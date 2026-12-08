// ============================================================================
// EK OKUMA — BİZANS (DOĞU ROMA) · DİLİM R4 · 1081-1453 · 6 kart
// ============================================================================
// Yazan: ROMA programı, dalga 4 · 8 Aralık 2026 · dal roma-R4-1208-ekokuma
// Şema: data/ekokuma.js ("sebep-sonuc") ve data/ekokuma_savas.js ("savas-hikayesi")
// ile AYNI alan adları; yeni anahtar yok.
//
// 🔴 AD ALANI: bu dosya YALNIZ window.EKOKUMA_BIZANS_R4 tanımlar. index.html'e
//    SATIR EKLENMEDİ (yükleyiciye bağlamak KASA/bağlama dalının işi).
//
// ── OKUNAN KAYNAKLAR (hepsi tam metin olarak okundu, yerel kopya
//    Documents\atlas-kaynaklar\roma-r4\ ve roma-r4b\; repoya girmez) ───────────
//   · Anna Komnene, The Alexiad, çev. E. A. S. Dawes (London 1928), IV. kitap
//     (Dyrrhachion), X. kitap (Haçlıların geçişi).
//   · The Cambridge Medieval History IV (1923), Komnenoslar ve Birinci Haçlı
//     Seferi bölümü, s. 336-337.
//   · Niketas Choniates, O City of Byzantium: Annals, çev. H. J. Magoulias
//     (Wayne State UP 1984). 🔴 METİNDEKİ KÖŞELİ PARANTEZLİ GÜNLER
//     ([5-6 July 1203], [13 April 1204]…) ÇEVİRMENİN HESABIDIR, Choniates'in
//     değil; kartlarda böyle beyan edildi. Choniates kendi metninde ise yalnız
//     bazı ay-gün ifadeleri (ör. "12 Nisan, Büyük Perhiz'in altıncı
//     haftasının Pazartesisi") bulunur.
//   · D. M. Nicol, The Byzantine Family of Kantakouzenos (Dumbarton Oaks 1968),
//     VI. Ioannes maddesi (dipnotlar Kantakouzenos ve Gregoras'a göndermedir).
//   · Doukas, Decline and Fall of Byzantium, çev. H. J. Magoulias (Wayne State
//     UP 1975): XIII-XVIII ve XXX. bölümler ile Magoulias'ın bölüm özetleri ve
//     dipnotları (🔴 dipnottaki günler Magoulias'ın derlemesidir).
// OKUNMADI: TDV'nin ilgili maddeleri bu partide açılmadı; Miryokefalon (1176)
// ve VIII. Mikhael/1261 bu partiye ALINMADI (kaynak okunmadan yazılmadı).
// 1204-1261 İznik dönemi başka makinenin işidir.
//
// ── OLAY BAĞI ──────────────────────────────────────────────────────────────
// `olay:` değerleri, kronoloji dosyalarındaki bir maddenin `t:` değeriyle
// BİREBİR kopyalandı: data/kronoloji_bizans.js (main) ve
// origin/roma-R4-1208-a (kronoloji_bizans_r4a.js). Eşleşen madde bulunmayan
// anlar (örn. Dyrrhachion'un iki ayrı gününe karşılık yalnız 1081-10-18 var;
// 26 Ekim 1341 Kantakouzenos'un ilanı; 12 Nisan/13 Nisan 1204) olay'a
// YAZILMADI, rapora listelendi.
// ============================================================================

window.EKOKUMA_BIZANS_R4 = [

{ id:"savas-dyrrhachion-1081", tur:"savas-hikayesi",
  baslik:"Dyrrhachion Savaşı (Ekim 1081)",
  kisa:"Yenilen imparator, kendisini kovalayan dokuz Norman'ın mızraklarının arasında kılıcını yere saplayıp ayakta kalmaya çalıştı.",
  tarih_metin:"15 Ekim 1081 imparatorun ordugâhı · 18 Ekim gecesi Robert'in köprüyü geçmesi · ertesi sabah çarpışma (Anna Komnene'ye göre)",
  yer:"Dyrrhachium (Durazzo) önü, Charzanes ırmağı ile Aziz Nikolaos ve Aziz Theodoros şapelleri arasındaki kıyı şeridi",
  taraflar:[
    { ad:"Bizans ordusu ve Venedik donanması", komutan:"İmparator I. Aleksios Komnenos · Dyrrhachium valisi Georgios Palaiologos · Dalmaçya beyi Bodinus (müttefik)", kuvvet:"Alexiad bu çarpışma için toplam sayı vermez; okunmadı" },
    { ad:"Norman ordusu", komutan:"Robert Guiscard · oğlu Bohemund · Kont Amicetas", kuvvet:"Alexiad bu çarpışma için toplam sayı vermez; okunmadı" }
  ],
  oncesi:"Anna Komnene'ye göre Robert Guiscard haziranda denizi geçti, fırtınada gemilerini yitirdi ama Valona'yı ilk saldırıda aldı ve Dyrrhachium'u kuşattı. İmparator Aleksios elindeki gücün Robert'inkinin ancak küçük bir kısmı olduğunu görerek Doğu'daki Selçuklu sultanından yardım istedi, Venedikliler'e de altın mühürlü ferman vaadiyle donanma hazırlattı. Venedik gemileri Dyrrhachium önünde Bohemund'un filosunu bozguna uğrattı (Anna'nın anlatısına göre). Aleksios 15 Ekim'de şehrin yakınındaki Aziz Nikolaos şapeline gelip araziyi inceledi. Georgios Palaiologos ile tecrübeli komutanlar savaşmayıp küçük çatışmalarla Robert'i yıpratmayı önerdi.",
  akis:"Aleksios gece saldırısıyla Norman ordugâhını önden ve arkadan sarmayı planlıyordu. Robert ise 18 Ekim gecesi boş çadırlarını bırakıp köprüyü geçti ve Aziz Theodoros şapelinde savaş düzeni aldı. Aleksios da ordusunu kıyıya yakın yamaçlarda dizdi. Çift ağızlı balta taşıyan askerleri öne sürülen birlik, Normanlar'a erken ve yorgun girdi ve şapele sığınanlarla birlikte yakıldı. Robert, Bizans safını parçalara böldü. Üç Norman süvarisi imparatora saldırdı; Biri ıskaladı, birinin kolunu Aleksios kesti; üçüncünün mızrağından atının sağrısına yatarak kurtuldu. Müttefik Bodinus bütün gün seyrettikten sonra Norman zaferini görünce hiç savaşmadan çekildi, Selçuklu askerleri de kaçtı. Aleksios yalnız kaldı ve geri çekildi; Kake Pleura'da dokuz Norman onu mızraklarıyla kuşattı.",
  sonuc:"Robert imparatorluk çadırını ve ordunun bütün donanımını bulunduğu Aziz Nikolaos kilisesini aldı. Anna Komnene'nin anlatısında çarpışma Normanlar'ın zaferiyle biter: Latinler ordu donanımının bulunduğu kiliseyi aldı. Savaştan sonraki gelişmeler bu kartta okunmadığı için anlatı burada biter.",
  tartisma:"Anna, Robert'in köprüyü geçişini 'beşinci indiction'un 18 Ekim'i' diye verir; asıl çarpışma ertesi sabahtır. Atlas kronolojisindeki madde 18 Ekim'i taşır (kronoloji_bizans_r4a.js, hakemli karar notu orada). Alexiad, Anna'nın babası Aleksios için yazdığı bir eserdir; Bodinus'un amacına dair yorumlar ('yardım edecekmiş gibi bekledi') yazarındır.",
  kesinlik:"tartismali",
  olay:["1081-10-18"],
  kaynak:"Anna Komnene, Alexiad, çev. E. A. S. Dawes (1928), IV. kitap (Dyrrhachion bölümleri; 'October 15' ve 'October 18th of the fifth Indiction' ifadeleri okundu) — OKUNDU (yerel: atlas-kaynaklar\\roma-r4\\alexiad.txt)",
  gorsel:null, gorsel_kaynak:"aranmadı" },

{ id:"bizans-haclilar-istanbul-1096", tur:"sebep-sonuc",
  kisa:"Haçlıları İstanbul'dan geçiren imparator, surlara saldıran Latinlere karşı Kutsal Hafta Cuması'nda bile okları hedefsiz atmalarını emretti.",
  sebep:{ b:"Münzevi Pierre'in halk kalabalığının Ağustos 1096 başında İstanbul'a ulaşması ve Aleksios'un onları Boğaz'ın karşısına geçirmesi", t:"1096-08-01" },
  sonuc:{ b:"Godefroi de Bouillon'un 1096 sonunda gelip 1097 baharında imparatora bağlılık yemini etmesi: ele geçirilecek eski Roma toprakları imparatorun valisine teslim edilecekti", t:"1096-12-23" },
  bag:"Anna Komnene'ye göre İmparator, Pierre'in ardında gelen kontlara aynı yemini teker teker aldırarak kalabalık ordunun kente girmesini önlemek ve topraklarının eski sahibine dönmesini sağlamak istedi.",
  metin:"Cambridge Medieval History IV'e göre Pierre'in grupları 1 Ağustos 1096'da İstanbul'a vardı, 5 Ağustos'ta karşıya geçirildi; Nikaia yakınında Selçuklular'ın pususuna düştüler. Godefroi 1096 sonunda geldi ve Nisan 1097 başına kadar surların önünde kaldı. Anna Komnene bir Kutsal Hafta Cuması'nda Latinler'in, kontların hapsedildiği söylentisiyle surlara saldırdığını, Aleksios'un iç savaştan ve günün kutsallığından ötürü askerlerine hedefi vurmadan ok atmalarını emrettiğini anlatır. Ertesi gün Vermandois Kontu Hugues, Godefroi'ya yemin etmesini tavsiye etti. Godefroi yemin etti, para aldı, imparatorun sofrasında ağırlandı ve Pelekanon'a geçti. Anna'ya göre Bohemund gibi bazıları yolculuğu gerçekte başkenti ele geçirmek için fırsat sayıyordu.",
  kesinlik:"tartismali",
  zincir:[],
  olay:["1096-08-01","1096-12-23"],
  kaynak:"Anna Komnene, Alexiad, çev. Dawes (1928), X. kitap (Pierre, Godfrey, Hugh, Raoul bölümleri) — OKUNDU; Cambridge Medieval History IV (1923), s. 336-337 ('arrived by 1 August 1096', 'passage began on 5 August', 'end of 1096', 'beginning of April 1097') — OKUNDU. Not: Anna gün vermez ve olayı 'Kutsal Hafta Cuması'na bağlar; CMH Godefroi'nın Nisan 1097 başına kadar kaldığını yazar, ikisi uyumludur; atlas t değerleri (1096-08-01, 1096-12-23) madde günleridir, Alexiad'dan okunmadı." },

{ id:"savas-istanbul-1204", tur:"savas-hikayesi",
  baslik:"Dördüncü Haçlı Seferi: İstanbul'un alınması ve yağması (1203-1204)",
  kisa:"Kent düşerken içeride olan Choniates, yağmanın ve Ayasofya'da olanların görgü tanığıdır.",
  tarih_metin:"Temmuz 1203 Haliç zinciri ve Blakhernai önü · 8-12 Nisan 1204 son saldırı (Magoulias'ın köşeli parantez günleri çevirmenin hesabıdır)",
  yer:"İstanbul: Pera kıyısındaki zincir kalesi, Kosmidion, Blakhernai sarayı, Petria Kapısı, Ayasofya",
  taraflar:[
    { ad:"Latin (Haçlı ve Venedik) ordusu", komutan:"Choniates'te 'Latinler' ve 'Franklar' olarak anılır; komutan adı bu kartta okunan bölümlerde verilmez", kuvvet:"okunmadı" },
    { ad:"Bizans savunması", komutan:"1204'te imparator Alexios Doukas (Choniates'te 'Doukas'); 1203'te III. Alexios Angelos ve ardından II. Isaakios", kuvvet:"okunmadı" }
  ],
  oncesi:"Choniates'e göre Venedik donanması Korfu'da yirmi gün bekledi (Magoulias: 4-24 Mayıs 1203), sonra İstanbul'a geldi; Kalkedon ve Üsküdar'a demirledi. Magoulias'a göre 5-6 Temmuz 1203'te Latinler zinciri koruyan kaleyi alıp zinciri kırdı ve bütün donanma Haliç'e girdi. 10-11 Temmuz'da Kosmidion önünde, Blakhernai sarayını gören bir tepede kamp kurdular. II. Isaakios 17-18 Temmuz 1203'te yeniden imparator ilan edildi. Ocak-Şubat 1204'te kentte karışıklık çıktı ve Alexios Doukas imparatorluk nişanlarını aldı (Magoulias: 28 Ocak; ilan 2 ya da 6 Şubat).",
  akis:"8 Nisan 1204'te Latinlerin büyük gemileri, merdivenleri ve kuşatma makineleriyle Evergetes Manastırı'ndan Blakhernai'ya kadar surlara yanaştı. 9 Nisan'da saldırdılar, Bizanslılar püskürttü. 12 Nisan Pazartesi günü saldırı bir önceki cuma günkünden de şiddetliydi: iki asker Petria Kapısı karşısındaki kuleye atladı, 'Peter' adlı iri bir şövalye kapıdan girdi. Choniates'e göre yüksek tepedeki binlerce asker tek bir adamdan kaçtı, Altın Kapı'da yeni örülmüş duvarı yıkıp dağıldı. Gece Latinler doğu mahallelerini yaktı, imparatorun çadırını yağmalayıp Blakhernai sarayını aldı. Doukas halkı toplamaya çalıştı ama inandıramadı; herkes eşyasını saklamak ya da kaçmak peşindeydi.",
  sonuc:"Magoulias şehrin düştüğü günü köşeli parantezle 13 Nisan 1204 olarak hesaplar: yağmacılar evlere yerleşti, eşyayı aldı, saklı hazineleri aradı. Ayasofya'daki sunak parçalanıp paylaşıldı; gümüş kaplamaları sökmek için kilisenin içine yük hayvanları sokuldu, kaygan mermerde kayan hayvanlar bıçaklandı, kan ve pislik zemini kapladı. Choniates ailesiyle birlikte beş gün sonra, 17 Nisan 1204 Cumartesi, şehirden ayrıldı; bir Venedikli tanıdığı onları korumuştu.",
  tartisma:"Choniates yalnız 12 Nisan'ı (Pazartesi) kendi metninde belirtir; şehrin düştüğü gün (13 Nisan) ve diğer günler Magoulias'ın köşeli parantez hesabıdır. Bu kartta Choniates ile aynı bölümler okundu; Latin tarafı kaynakları (Villehardouin, Robert de Clari) okunmadı, bu yüzden olay yalnız Bizans görgü tanığının gözünden anlatılır.",
  kesinlik:"tartismali",
  olay:["1203-06-24"],
  kaynak:"Niketas Choniates, O City of Byzantium: Annals, çev. H. J. Magoulias (1984), Alexios Angelos ve Alexios Doukas bölümleri (Kerkyra'dan Kosmidion'a çıkarma, Nisan 1204 saldırıları, 'Following the Fall of Constantinople', Ayasofya'daki yağma) — OKUNDU (yerel: roma-r4b\\chon.txt)",
  gorsel:null, gorsel_kaynak:"aranmadı" },

{ id:"bizans-kantakouzenos-orhan-1341", tur:"sebep-sonuc",
  kisa:"İç savaşta imparatorun yardımına çağırılan Türk birlikleri, 1354'te Gelibolu'ya yerleşti.",
  sebep:{ b:"III. Andronikos'un 14-15 Haziran 1341 gecesi ölmesiyle başlayan iç savaşta VI. Ioannes Kantakouzenos'un rakiplerine karşı Türk birlikleri tutması", t:"1341-06-15" },
  sonuc:{ b:"2 Mart 1354 depreminden sonra Orhan'ın oğlu Süleyman'ın Trakya kentlerine, Gelibolu'ya dâhil, kalıcı olarak yerleşmesi", t:"1354-03-02" },
  bag:"Nicol'e göre Kantakouzenos iç savaşta defalarca Türk birliklerinden yararlandı; 1354 depreminden sonra Türkler, Orhan'ın oğlu Süleyman'ın teşvikiyle yıkık Trakya kentlerine yerleşti ve imparatorun itirazı sonuç vermedi.",
  metin:"Kantakouzenos, kendisini 26 Ekim 1341'de Didymoteichon'da imparator ilan ettirdi. Aydın Emiri Umur'un 29.000 asker getirmesi, 1346 yaz başında Orhan'ın kızı Theodora'yla evlenmesi ve 2 Şubat 1347 gecesi Altın Kapı altından kente girmesi anlatının önemli noktalarıdır. Nicol'e göre 1352'de rakibi V. Ioannes'e karşı Orhan'dan bir kez daha ordu istedi; Orhan'ın oğlu Süleyman 10-12 bin atlıyla Meriç'te Sırp ve Bulgar müttefikleri yendi. 2 Mart 1354 depreminden sonra Türkler Gelibolu'ya yerleşti. Kantakouzenos Süleyman'a 40.000 hyperpyra tazminat önerdi, Orhan'la Nikomedeia'da görüşme sözü verdiği hâlde Orhan gelmedi. 10 Aralık 1354'te saraydaki törenle tahttan çekildi ve Joasaph adıyla keşiş oldu.",
  kesinlik:"tartismali",
  zincir:[],
  olay:["1341-06-15","1347-02-02","1354-03-02","1354-01-01"],
  kaynak:"D. M. Nicol, The Byzantine Family of Kantakouzenos (Dumbarton Oaks 1968), VI. Ioannes maddesi (26 Ekim 1341 ilanı; Umur'un gelişi; Theodora'nın Orhan'la evliliği 1346; 2 Şubat 1347; 1352 Meriç zaferi; 2 Mart 1354 depremi; 10 Aralık 1354 tahttan çekilme) — OKUNDU (yerel: roma-r4b\\kantakuz.txt). Dipnotta Nicol, Kantakouzenos'un Orhan'la 'Tzympe'nin iadesi' konusunda anlaştığı iddiasını inandırıcı bulmaz. Atlas maddesi 1354-01-01 yıl hassasiyetlidir; Nicol 10 Aralık 1354 verir (beyan)." },

{ id:"bizans-manuel-ii-batiya-1399", tur:"sebep-sonuc",
  kisa:"Bir Bizans imparatoru Londra'ya gitti; Batı'dan yardım gelmedi; abluka, Bayezid'in Ankara'da Timur'a yenilmesiyle kalktı.",
  sebep:{ b:"Bayezid'in İstanbul çevresindeki köyleri boşaltıp on bini aşkın askerle kentin giriş-çıkışını tutması, kentte kıtlığın baş göstermesi", t:"1391-01-01" },
  sonuc:{ b:"II. Manuel'in 1399'dan 1403'e kadar süren Batı gezisi: Venedik, Milano, Paris, Londra", t:"1399-01-01" },
  bag:"Doukas'a göre Bayezid kente savaş açmadı, yalnızca ablukada tuttu; Manuel papaya, Fransa kralına ve Macar kralına mektup yazıp teslim olmak üzere olduklarını bildirdi; sonunda yardım aramak için bizzat yola çıktı.",
  metin:"Doukas, abluka sırasında kentte ekmek, şarap, yağ ve odun kalmadığını, halkın saray kirişlerini yakıt diye söktüğünü yazar. Magoulias'ın dipnotuna göre Manuel 10 Aralık 1399'da Venedik galerisiyle Mora'ya, sonra Nisan 1400'de Venedik'e gitti; 8 Haziran 1400'de Paris yakınındaki Charenton'da Fransa Kralı VI. Charles tarafından karşılandı, 13 Aralık'ta Canterbury'de, 21 Aralık 1400'de Londra'da IV. Henry'nin huzurunda bulundu. Şubat 1401 ortasında İngiltere'den ayrıldı. Hiçbir devlet vaadini yerine getirmedi. 28 Temmuz 1402'de Ankara'da Timur Bayezid'i yenince Manuel 21 Kasım 1402'de Paris'ten, Şubat 1403'te Cenova'dan ayrıldı, 9 Haziran 1403'te İstanbul'a döndü. Yolculuk Magoulias'a göre üç buçuk yılı aşkın sürdü.",
  kesinlik:"tartismali",
  zincir:[],
  olay:["1391-01-01","1399-01-01","1400-12-01","1402-07-28"],
  kaynak:"Doukas, Decline and Fall of Byzantium, çev. Magoulias (1975), XIII-XIV (abluka ve Manuel'in mektupları), XVI (Ankara, 28 Temmuz 1402) ve s. 282-283 dipnotu (gezi günleri) — OKUNDU (yerel: roma-r4b\\doukas.txt). Beyan: gezi günleri Doukas'ın metninde değil Magoulias'ın dipnotundadır; Doukas'ın kendi anlatısı yalnız Venedik, Milano, Cenova, Floransa, Ferrara ve Fransa'yı sayar, Londra'yı anmaz. Atlas maddesi 1399-01-01 yıl hassasiyetlidir; Magoulias 10 Aralık 1399 verir. Atlas 1400-12-01 madde ay hassasiyetlidir; Magoulias 21 Aralık 1400 verir." },

{ id:"bizans-floransa-birligi-1439", tur:"sebep-sonuc",
  kisa:"Birlik yeminini imzalayan piskoposlar döndüklerinde halka 'inancımızı sattık' dedi.",
  sebep:{ b:"VIII. Ioannes'in birlik meclisi için Patrik Ioseph'le birlikte 1437'de İtalya'ya gitmesi", t:"1437-01-01" },
  sonuc:{ b:"Floransa'da imzalanan birliğin İstanbul'da kabul görmemesi; Aralık 1452'de Ayasofya'da yapılan birlik ayinini halkın terk etmesi", t:"1452-12-12" },
  bag:"Doukas'a göre imza atan metropolitler döndüklerinde 'Frankların korkusundan imzaladık' dedi; Magoulias'ın bölüm özetine göre Ayasofya'daki birlik ayininden sonra halk kiliseden uzak durdu.",
  metin:"Doukas'a göre imparator papanın masraflarını karşılamasıyla Venedik, sonra Ferrara'ya gitti; Ferrara'da veba çıkınca toplantı Floransa'da bitti. Rum tarafın sözcüsü Efes Metropoliti Markos, Latin tarafınki Kardinal Julian'dı; Bessarion, Isidoros, Gemistos ve Scholarios da vardı. Karar metni (horos) Kutsal Ruh'un 'Baba'dan Oğul aracılığıyla' çıktığını söylüyordu; yalnız Markos imzalamadı. Magoulias'ın bölüm özetinde birlik 6 Temmuz 1439 olarak geçer. Döndüklerinde imparatorun eşi ve Despot Demetrios'un eşi ölmüştü. Doukas, imza atan bazılarının imzadan önce para istediğini de yazar. Sultan II. Murad önce kuşkulandı, elçiler Doğu ile Batı'nın yalnız dogma konusunda görüştüğünü anlatınca rahatladı.",
  kesinlik:"tartismali",
  zincir:[],
  olay:["1437-01-01","1439-07-06","1452-12-12"],
  kaynak:"Doukas, Decline and Fall of Byzantium, çev. Magoulias (1975), XXX. bölüm (1-9. fıkralar) ile Magoulias'ın bölüm özetleri — OKUNDU (yerel: roma-r4b\\doukas.txt). Beyan: 6 Temmuz 1439 ve 12 Aralık 1452 günleri Magoulias'ın özet tablosundan alındı (metindeki OCR '1489' yanlışlığı '1439' olarak okundu); Doukas'ın kendi XXX. bölümü günü yazmaz. Kartta Latin ve Rum meclis belgeleri okunmadı." }

];
