// GÜNEY ASYA KRONOLOJİSİ — Racput · Sind · Ladakh · Travankur · Nepal · Manipur
// (+ Delhi Sultanlığı ve Bâbürlü'nün YALNIZ bu devletlerle kesişen kolları)
//
// Sahibi: GÜNEY ASYA KRONOLOJİ oturumu.  Şartname: oturumlar/KRONOLOJI-SARTNAME.md
// AD ALANI: window.KRONOLOJI_GUNEY_ASYA   (dosya adındaki ayırt edici parça
//           değişken adında da var — CLAUDE.md §7 son maddesi)
//
// 🔴 ÇAKIŞMA NOTU: data/kronoloji_hindistan.js (131 madde) ÜLKE ölçeğindedir ve
//    Bâbürlü (57) + Delhi Sultanlığı (22) maddelerinin ağırlığını taşır. Bu dosya
//    ONA DOKUNMAZ; burada Bâbürlü/Delhi ancak yukarıdaki altı devletle KESİŞTİĞİ
//    yerde geçer (M-1064 ile HİNDİSTAN KRONOLOJİ oturumuna bildirildi).
//
// ⚠️ KAYNAK DURUMU — ölçüldü, uydurulmadı (CLAUDE.md §4):
//    TDV'de MADDE VAR : nepal · sind · multan · ecmir · kesmir · gucerat ·
//                       delhi-sultanligi · babur · ekber-sah · cihangir ·
//                       sah-cihan · evrengzib · suriler · seylan · tibet
//    TDV'de MADDE YOK : ladakh/ladak · travankur · manipur · racput/rajput/
//                       mevar/marvar/citor/udeypur/caypur/bikaner/codhpur ·
//                       tetta/sehvan/bakkar/argun/kalhoralar/talpurlar (302)
//    ⇒ Bunlar §4'ün "TANECİKLİK boşluğu"dur: TDV bölgeyi görüyor ama o incelikte
//      konuşmuyor. Standart akademik kaynak MEŞRU ve `kaynak:` alanında AÇIKÇA
//      yazılı. Gizlenmedi.
//    🔴 ÖLÇÜLMÜŞ TUZAK: `ekber` slug'ı HTTP 200 döner, <title> "EKBER" yazar,
//      ama GÖVDESİ BOİLERPLATE — doğru madde `ekber-sah`. Aynı şekilde `amber`
//      200 döner ve Racput şehri Amber'i DEĞİL, kokulu madde amberi anlatır.
//      (§4 tuzak ② ve ④, bu dosyada iki kez daha ölçüldü.)

window.KRONOLOJI_GUNEY_ASYA = [

// ═══════════════════════════════════════════════════════════════════════════
// SİND — Sûmrâ → Semmâ → Ergunlu/Tarhan → Bâbürlü → Kalhora → Talpur
// künye: sind  ·  1281-01-01 → 1843-02-17  ·  562 yıl
// ═══════════════════════════════════════════════════════════════════════════

{ kimlik:"m-007654","toprak":false,  taraflar:["sind"], t:"1281-01-01", b:"Sind'de Sûmrâ hânedanının hâkimiyeti sürüyordu", tur:"kurulus", onem:3, dunya:1, kapsam:"ic",
  etiket:["hanedan","siyaset","konu-siyasi","konu-hanedan"], yer_id:"Tatta (Thatta)",
  d:"Aşağı İndus vadisi, XI. yüzyıldan beri yerli Sûmrâ hânedanının elindeydi; merkezleri Muhammed Tûr ve çevresiydi. 1281'de Sind, Delhi Sultanlığı'nın kuzeybatı ucunda yarı bağımsız bir bölge görünümündeydi.", ic_not_d:"LAB-3112 d’den taşındı: [Sind — Sûmrâ] … Atlasın açıldığı tarihte",
  kaynak:"sind (TDV) — bölgenin İslâm öncesi ve Sûmrâ dönemi anlatımı" },

{ kimlik:"m-007845","toprak":false,  taraflar:["sind"], t:"1298-01-01", b:"Sind üzerinden gelen Moğol akınları Delhi Sultanlığı'nı zorladı", tur:"savas", onem:3, dunya:2, kapsam:"dis",
  etiket:["askeri","akin","konu-askeri"], yer_id:"Multan",
  d:"Çağatay ulusundan gelen akıncı kolları İndus'u geçerek Multan ve Sind üzerinden Delhi'ye yöneldi. Alâeddin Halacî'nin sınır kaleleri güçlendirmesi ve Multan'ı ileri karakol saymasının sebebi bu baskıdır; Sind, iki büyük güç arasında bir tampon hâline geldi.", ic_not_d:"LAB-3112 d’den taşındı: [Sind]",
  kaynak:"multan (TDV); Peter Jackson, The Delhi Sultanate: A Political and Military History (Cambridge 1999)" },

{ kimlik:"m-008217","toprak":false,  taraflar:["sind"], t:"1333-09-12", b:"İbn Battûta İndus'u geçerek Sind'e girdi", tur:"sosyal", onem:3, dunya:2, kapsam:"dis",
  etiket:["seyahat","kultur","konu-kultur","konu-sosyal"], yer_id:"Multan",
  d:"Faslı seyyah 1 Muharrem 734'te İndus nehrini geçtiğini yazar; oradan Multan'a ulaşarak Delhi'ye giden yolu tuttu. Seyahatnâmesi Sind'in şehirleri, tarikat çevreleri ve Tuğluk idaresi hakkında dönemin en ayrıntılı gözlemini bırakmıştır.", ic_not_d:"LAB-3112 d’den taşındı: [Sind]",
  kaynak:"ibn-battuta (TDV); er-Riḥle, Sind ve Multan bölümleri" },

{ kimlik:"m-008475","toprak":false,  taraflar:["sind","delhi-sultanligi"], t:"1351-03-20", b:"Sultan Muhammed b. Tuğluk, Semmâ isyanını bastırmak için çıktığı Sind seferinde öldü", tur:"olum", onem:4, dunya:3, kapsam:"dis",
  etiket:["hukumdar","olum","askeri","konu-askeri","konu-kisiler","konu-isyan","konu-hanedan"], yer_id:"Tatta (Thatta)",
  d:"Tuğluk sultanı, Tatta yakınlarında Semmâ kabilesi üzerine yürürken ordugâhında hastalanarak öldü. Ölümü Delhi'nin Sind üzerindeki baskısını bir anda kaldırdı ve bölgede yerli hânedanın önünü açtı — bir seferin ortasında ölen hükümdar, kazanılmış toprağı da beraberinde götürdü.", ic_not_d:"LAB-3112 d’den taşındı: [Sind / Delhi Sultanlığı]",
  kaynak:"sind (TDV); tugluklular (TDV)" },

{ kimlik:"m-008471","toprak":true,  taraflar:["sind"], t:"1351-01-01", b:"Semmâ hânedanı Sind'de hâkimiyeti ele geçirdi", tur:"kurulus", onem:5, dunya:2, kapsam:"ic",
  etiket:["kurulus","hanedan","konu-siyasi","konu-hanedan"], yer_id:"Tatta (Thatta)",
  d:"Yerli Semmâ kabilesi Sûmrâ idaresine son vererek Sind'e hâkim oldu; hânedan reisleri 'Câm' unvanını taşıdı. Semmâ dönemi XVI. yüzyıla kadar sürecek ve Tatta'yı bölgenin ilim ve mimarî merkezine dönüştürecekti.", ic_not_d:"LAB-3112 d’den taşındı: [Sind — Semmâ]",
  kaynak:"sind (TDV): \"Hindu Semmâ kabilesi tarafından zaptedildi (1351) ve XVI. yüzyıla kadar onların hâkimiyeti altında kaldı\"", ic_not_gasya0101:"GASYA-0101: ikizleri m-023964 bu maddeye birleştirildi. Silinen metinler: m-023964 (1351-01-01): «Samma hânedanı Sûmraların yerini aldı, merkez Tatta oldu»" },

{ kimlik:"m-008591","toprak":false,  taraflar:["sind"], t:"1362-01-01", b:"Fîrûz Şah Tuğluk'un birinci Sind seferi başarısızlıkla sonuçlandı", tur:"savas", onem:3, dunya:2, kapsam:"dis",
  etiket:["askeri","sefer","konu-askeri"], yer_id:"Tatta (Thatta)",
  d:"Delhi sultanı Semmâ Câmı'nı itaate zorlamak için büyük bir orduyla Tatta önlerine geldi; kıtlık, salgın ve İndus'un taşması ordunun çözülmesine yol açtı ve sultan Gucerât'a çekilmek zorunda kaldı. Sefer, Delhi'nin Sind üzerindeki idarî iddiasının artık askerî güçle desteklenemediğini gösterdi.", ic_not_d:"LAB-3112 d’den taşındı: [Sind]",
  kaynak:"firuz-sah (TDV); sind (TDV)" },

{ kimlik:"m-008633","toprak":true,  taraflar:["sind"], t:"1367-01-01", b:"İkinci sefer sonunda Semmâ Câmı Delhi'nin üstünlüğünü kabul etti", tur:"antlasma", onem:3, dunya:2, kapsam:"dis",
  etiket:["antlasma","tabiiyet","konu-siyasi","konu-diplomasi"], yer_id:"Tatta (Thatta)",
  d:"Fîrûz Şah'ın ikinci seferi Câm'ın teslim olması ve Delhi'ye götürülmesiyle bitti. Bağlılık biçimseldi: Semmâ idaresi yerinde kaldı, vergi ve hutbe dışında Sind fiilen kendi hânedanınca yönetilmeye devam etti.", ic_not_d:"LAB-3112 d’den taşındı: [Sind — Semmâ]",
  kaynak:"firuz-sah (TDV); sind (TDV)" },

{ kimlik:"m-009030","toprak":true,  taraflar:["sind"], t:"1398-01-01", b:"Timur'un Hindistan seferi Sind'i Delhi'nin denetiminden büsbütün kopardı", tur:"savas", onem:4, dunya:4, kapsam:"dis",
  etiket:["askeri","cozulme","konu-askeri"], yer_id:"Multan",
  d:"Timur'un Multan'ı ve Delhi'yi çiğneyen seferi Tuğluk devletini parçaladı. Sind'de Semmâ Câmları bundan sonra hiçbir merkezî otoriteye vergi ödemedi; bölge tam bağımsız bir sultanlık gibi davranmaya başladı.", ic_not_d:"LAB-3112 d’den taşındı: [Sind]",
  kaynak:"timur (TDV); sind (TDV)" },

{ kimlik:"m-009827","toprak":false,  taraflar:["sind"], t:"1461-01-01", b:"Câm Nizâmeddin (Câm Nindo) Semmâ tahtına çıktı", tur:"hukumdar", onem:5, dunya:2, kapsam:"ic",
  etiket:["hukumdar","kultur","konu-hanedan","konu-kultur"], yer_id:"Tatta (Thatta)",
  d:"Yaklaşık yarım asır süren saltanatı Sind'in altın çağı sayılır: Tatta bir ilim merkezine dönüştü, Makli tepesindeki büyük nekropolün en görkemli yapıları bu dönemde yükseldi ve bölge, Gucerât ile Horasan arasındaki ticaretin kavşağı oldu.", ic_not_d:"LAB-3112 d’den taşındı: [Sind — Semmâ]",
  kaynak:"bulunamadı — TDV'de müstakil maddesi yok (Semmâ hânedanı `sind` maddesi içinde geçer). Dayanak: M. H. Panhwar, Six Hundred Years of Soomra and Samma Rule; Cambridge History of India, III; 19.12.2026: EB1911'de arandı, tarih bulunamadı" },

{ kimlik:"m-010463","toprak":false,  taraflar:["sind"], t:"1508-01-01", b:"Câm Nizâmeddin öldü, Semmâ hânedanı çözülmeye başladı", tur:"olum", onem:4, dunya:1, kapsam:"ic",
  etiket:["olum","kriz","konu-siyasi","konu-kisiler","konu-hanedan"], yer_id:"Tatta (Thatta)",
  d:"Uzun ve istikrarlı saltanatın ardından taht kavgaları başladı; Câm Fîrûz'un çocuk yaşta tahta çıkması, kuzeyden gelen Ergun baskısına karşı direnci kırdı. Bir hânedanın en parlak hükümdarını kaybetmesi, çoğu zaman toprak kaybından önce gelir.", ic_not_d:"LAB-3112 d’den taşındı: [Sind — Semmâ]",
  kaynak:"bulunamadı — dayanak: M. H. Panhwar, a.g.e.; Cambridge History of India, III; 19.12.2026: yeni kaynak okunmadı" },

{ kimlik:"m-010700","toprak":true,  taraflar:["sind"], t:"1520-01-01", b:"Şah Beg Ergun Tatta'yı ele geçirdi; Sind Türk asıllı Ergun hânedanına geçti", tur:"toprak-kazanc", onem:5, dunya:2, kapsam:"dis",
  etiket:["fetih","hanedan","konu-askeri","konu-hanedan"], yer_id:"Tatta (Thatta)",
  d:"Kandehar'dan Bâbür'ün baskısıyla güneye inen Şah Beg, Câm Fîrûz'u yenerek Tatta'ya girdi ve şehri yağmaladı. Semmâ hâkimiyeti sona erdi; Sind, Orta Asya kökenli bir askerî hânedanın eline geçti. (Kaynaklarda 1520 ve 1521 tarihleri birlikte geçer.)", ic_not_d:"LAB-3112 d’den taşındı: [Sind — Ergunlu]",
  kaynak:"sind (TDV): \"XVI. yüzyılda Türk asıllı Argun hânedanının eline geçti\"; tarih için Cambridge History of India, III", ic_not_gasya0101:"GASYA-0101: ikizleri m-025005 bu maddeye birleştirildi. Silinen metinler: m-025005 (1520-01-01): «Şah Beg Ergun Sind'i alıp Ergunlu (Argun) idaresini kurdu»" },

{ kimlik:"m-010781","toprak":false,  taraflar:["sind"], t:"1524-01-01", ic_not_t:"TDV İslâm Ansiklopedisi 'Hüseyin Şah Argun': 'Şah Bey'in 1524'te ölümü üzerine yerine ... oğlu Hüseyin Şah geçti' (Şah Hasan = Hüseyin Şah). Eski yıl 1522 Bâbür'ün Kandehar'ı alışıdır. Yalnız yıl (gün yok). (KASA SALI kuyruğu L2-31; KASA PAZAR 4 Kasım 2026)", b:"Şah Beg Ergun öldü, yerine oğlu Şah Hasan geçti", tur:"hukumdar", onem:3, dunya:1, kapsam:"ic",
  etiket:["hukumdar","konu-kisiler","konu-hanedan"], yer_id:"Tatta (Thatta)",
  d:"Şah Hasan Ergun, babasının kurduğu idareyi Bakkar ve Tatta arasında iki merkezli biçimde sürdürdü. Onun döneminde Sind, Bâbürlü ile Safevî arasındaki güç boşluğunda dengede durmayı becerdi.", ic_not_d:"LAB-3112 d’den taşındı: [Sind — Ergunlu]",
  kaynak:"Cambridge History of India III: Turks and Afghans (ed. W. Haig, 1928), archive.org/details/cambridgehistory0000wols, s.502 (Sind ve Multan, Sammas and Arghuns): \"Shah Beg Arghun died in 1524, and was succeeded by his son Shah Husain\"" },

{ kimlik:"m-011065","toprak":false,  taraflar:["sind","babur-imparatorlugu"], t:"1541-01-01", b:"Hümâyun, Şîr Şah'a yenildikten sonra Sind'e sığındı", tur:"kriz", onem:4, dunya:3, kapsam:"dis",
  etiket:["surgun","siyaset","konu-siyasi","konu-demografi"], yer_id:"Tatta (Thatta)",
  d:"Kannauc bozgunundan sonra Hindistan'ı kaybeden Hümâyun, Şah Hasan Ergun'dan yardım umarak Sind'e geçti; umduğunu bulamayınca Racputana çöllerine ve oradan İran'a yöneldi. Bâbürlü hânedanının en kırılgan yılları Sind'de geçti.", ic_not_d:"LAB-3112 d’den taşındı: [Sind / Bâbürlü]",
  kaynak:"humayun-sah bulunamadı (302); dayanak: ekber-sah (TDV) ve suriler (TDV) maddeleri" },

{ kimlik:"m-011087","toprak":false,  odak_yer:["Delhi"], taraflar:["sind","babur-imparatorlugu"], t:"1542-10-14", b:"Ekber Şah, Sind'deki Ömerkût Kalesi'nde doğdu", tur:"dogum", onem:4, dunya:4, kapsam:"dis",
  etiket:["dogum","hukumdar","konu-kisiler","konu-hanedan"], yer_id:"",
  d:"Bâbürlü hânedanının en büyük hükümdarı, babası Hümâyun sürgündeyken bir Racput kalesinde dünyaya geldi. Doğum yeri Ömerkût, Sind çölünün doğu ucunda Sodha Racputlarının elindeydi — imparatorluğun kaderini belirleyecek hükümdar, kaçak bir kafilenin konakladığı sınır kalesinde doğdu.", ic_not_d:"yer_id boş: Ömerkût atlasın yerleşim kayıtlarında yok. · LAB-3112 d’den taşındı: [Sind / Bâbürlü]",
  kaynak:"ekber-sah (TDV): \"4 Receb 949'da (14 Ekim 1542) Sind'deki Ömerkût Kalesi'nde doğdu\"" },


{ kimlik:"m-011275","toprak":false,  taraflar:["sind"], t:"1555-01-01", b:"Portekiz filosu Tatta'yı yağmalayıp yaktı", tur:"savas", onem:4, dunya:3, kapsam:"dis",
  etiket:["askeri","deniz","yagma","konu-askeri"], yer_id:"Tatta (Thatta)",
  d:"Îsâ Han Tarhan'ın müttefik olarak çağırdığı Portekiz gemileri, beklediği ödemeyi alamayınca şehri basıp ateşe verdi. Sind'in en zengin liman-şehri bir günde harabeye döndü; olay, Hint Okyanusu'ndaki Portekiz üstünlüğünün iç sulara kadar uzandığını gösterdi.", ic_not_d:"LAB-3112 d’den taşındı: [Sind]",
  kaynak:"sind (TDV): \"Bölge bu dönemde Portekizliler'in saldırılarına uğradı\"; ayrıntı: Cambridge History of India, III" },

{ kimlik:"m-011340","toprak":false,  taraflar:["sind"], t:"1558-01-01", b:"Tatta'da Dabgîr Camii inşa edildi", tur:"kultur", onem:3, dunya:1, kapsam:"ic",
  etiket:["mimari","cami","imar","konu-din","konu-kultur","konu-imar"], yer_id:"Tatta (Thatta)",
  d:"966 tarihli kitâbesiyle bilinen cami, Sind mimarîsinin Lûdî ve Bâbürlü etkilerini nasıl kendi tuğla-çini geleneğiyle birleştirdiğini gösterir. Portekiz yağmasından hemen sonra yükselmesi, şehrin kendini toparlama hızının işaretidir.", ic_not_d:"LAB-3112 d’den taşındı: [Sind]",
  kaynak:"sind (TDV): \"Tatta'daki 966 (1558-59) tarihli Dabgîr Camii\"" },

{ kimlik:"m-011565","toprak":true,  taraflar:["sind","babur-imparatorlugu"], t:"1573-01-01", b:"Ekber Şah, merkezi Bakkar olan Yukarı Sind'i Bâbürlü topraklarına kattı", tur:"toprak-kazanc", onem:4, dunya:2, kapsam:"dis",
  etiket:["fetih","tabiiyet","konu-askeri","konu-siyasi"], yer_id:"Şikârpûr",
  d:"Ergun-Tarhan hânedanının ikiye bölünmesinden yararlanan Ekber, önce kuzeyi aldı. Bakkar sancağı böylece Bâbürlü sûbe düzenine bağlandı ve İndus'un yukarı akışı Agra'nın denetimine girdi.", ic_not_d:"yer_id: Bakkar atlasın kayıtlarında yok; en yakın kayıtlı yerleşim Şikârpûr'dur. · LAB-3112 d’den taşındı: [Sind / Bâbürlü]",
  kaynak:"sind (TDV): \"Ekber Şah tarafından önce 981'de (1573) merkezi Bakkar olan Yukarı Sind\"" },

{ kimlik:"m-011813","toprak":true,  taraflar:["sind","babur-imparatorlugu"], t:"1591-01-01", b:"Aşağı Sind (Tatta) Bâbürlü topraklarına katıldı", tur:"toprak-kazanc", onem:5, dunya:3, kapsam:"dis",
  etiket:["fetih","son","konu-askeri","konu-siyasi"], yer_id:"Tatta (Thatta)",
  d:"Abdürrahim Hân-ı Hânân kumandasındaki ordu Mirza Cânî Beg Tarhan'ı yenerek Tatta'yı aldı; iki yüz yetmiş yıl süren yerli hânedanlar dönemi kapandı ve Sind bir Bâbürlü sûbesine dönüştü. İndus deltası, Agra'nın Hint Okyanusu'na açılan kapısı oldu.", ic_not_d:"LAB-3112 d’den taşındı: [Sind / Bâbürlü]",
  kaynak:"sind (TDV): \"1591'de merkezi Tatta (Thatta) olan Aşağı Sind zaptedilmek suretiyle Bâbürlü topraklarına katıldı\"", yer:"Tatta (Thatta) · Sehvan (Sehwan)" },

{ kimlik:"m-012434","toprak":false,  taraflar:["sind","babur-imparatorlugu"], t:"1643-01-01", b:"Tatta'da Cami-i Mescid'in inşasına başlandı", tur:"kultur", onem:4, dunya:2, kapsam:"ic",
  etiket:["mimari","cami","imar","konu-din","konu-kultur","konu-imar"], yer_id:"Tatta (Thatta)",
  d:"Şah Cihan'ın emriyle yükselen büyük cami, doksan üç kubbesi ve akustiğiyle Bâbürlü tuğla mimarîsinin Sind'deki zirvesidir; 1648'e kadar süren inşaat, imparatorluğun taşra şehirlerine de başkent ölçeğinde eser bırakma iddiasının kanıtıdır.", ic_not_d:"LAB-3112 d’den taşındı: [Sind / Bâbürlü]",
  kaynak:"sind (TDV): \"1053-1058 (1643-1648) arasında inşa edilen Cami-i Mescid\"" },

{ kimlik:"m-013082","toprak":false,  taraflar:["sind"], t:"1701-01-01", b:"Kalhora hânedanı Sind'de fiilî iktidara yükseldi", tur:"kurulus", onem:4, dunya:1, kapsam:"ic",
  etiket:["hanedan","kurulus","konu-siyasi","konu-hanedan"], yer_id:"Haydarâbâd (Sind)",
  d:"Bir sûfî-toprak ağası ailesi olarak yükselen Kalhoralar, Bâbürlü merkezinin zayıflamasıyla İndus vadisinde vergi ve asker toplama yetkisini eline aldı. Dinî önderlikle toprak sahipliğini birleştiren bu model, Sind'de bir asır sürecek yeni bir siyasî düzenin temeli oldu.", ic_not_d:"LAB-3112 d’den taşındı: [Sind — Kalhora]",
  kaynak:"Imperial Gazetteer of India (1908 Oxford baskısı) c.22 (Sind maddesi, History) s.398: \"about 1701, Yar Muhammad Kalhora ... seized Shikarpur, ... grant from Aurangzeb\"; archive.org/details/imperialgazettee22grea" },

{ kimlik:"m-013554","toprak":true,  taraflar:["sind"], t:"1740-01-01", b:"Nâdir Şah Sind'i hâkimiyeti altına aldı", tur:"isgal", onem:4, dunya:3, kapsam:"dis",
  etiket:["isgal","askeri","konu-askeri"], yer_id:"Tatta (Thatta)",
  d:"Delhi'yi yağmalayan Avşarlı hükümdarı, dönüş yolunda İndus vadisini de itaat altına aldı ve Kalhora idaresinden ağır bir yıllık vergi bağladı. Sind'in yönü bir kez daha batıya, İran ve Afganistan'a çevrildi.", ic_not_d:"LAB-3112 d’den taşındı: [Sind]",
  kaynak:"sind (TDV): \"1153'te (1740) Avşarlı hânedanının kurucusu Nâdir Şah'ın ... ele geçirdiği Sind\"" },

{ kimlik:"m-013652","toprak":false,  odak_yer:["Haydarâbâd (Sind)","Tatta (Thatta)"], taraflar:["sind"], t:"1752-01-01", b:"Sindî şairi Şah Abdüllatîf Bhitâî öldü", tur:"kultur", onem:5, dunya:2, kapsam:"ic",
  etiket:["edebiyat","tasavvuf","konu-kisiler","konu-din","konu-sanat","konu-kultur"], yer_id:"", odak_kimlik:["sind"],
  d:"Şah Cû Risâlo adlı divanıyla Sindî'yi bir edebiyat dili hâline getiren mutasavvıf şair, halk destanlarını tasavvufî bir dille yeniden yazdı. Sind kimliğinin bugün de en güçlü ortak zemini onun şiiridir — bir dilin klasiği, çoğu zaman bir devletten uzun yaşar.", ic_not_d:"yer_id boş: Bhit Şah atlasın yerleşim kayıtlarında yok. · LAB-3112 d’den taşındı: [Sind]",
  kaynak:"Annemarie Schimmel, Sindhi Literature (A History of Indian Literature, Wiesbaden 1974; archive.org SindhiLiterature-AnnemarieSchimmel tam metin okundu): Şâh Abdüllatîf 1689 doğumlu, 'there he died in 1752' (Bhit); H. T. Sorley, Shah Abdul Latif of Bhit: His Poetry, Life and Times (Oxford UP 1940; archive.org shahabdullatifofbhit) s.1689-1752 ve zaman çizelgesi '1752 Death of Abdul Latif Shah at Bhit'" },

{ kimlik:"m-013661","toprak":true,  taraflar:["sind"], t:"1754-01-01", b:"Ahmed Şah Dürrânî Sind'i vergiye bağladı", tur:"isgal", onem:4, dunya:3, kapsam:"dis",
  etiket:["isgal","tabiiyet","konu-askeri","konu-siyasi"], yer_id:"Şikârpûr",
  d:"Afgan hükümdarı, Nâdir Şah'ın mirasını devralarak Kalhora idaresini kendine bağladı; Sind bundan sonra Kâbil'e vergi ödeyen bir tâbi bölge sayıldı. Şikârpûr, Afgan-Hint ticaretinin ve Sindî sarraflarının merkezi olarak yükseldi.", ic_not_d:"LAB-3112 d’den taşındı: [Sind]",
  kaynak:"sind (TDV); ahmed-sah-durrani (TDV)" },

{ kimlik:"m-013852","toprak":false,  taraflar:["sind"], t:"1772-01-01", b:"İngiliz Doğu Hindistan Şirketi Sind'de ilk fabrikasını kurdu", tur:"ekonomi", onem:4, dunya:3, kapsam:"dis",
  etiket:["ticaret","somurge","konu-siyasi","konu-ekonomi","konu-sanayi"], yer_id:"Tatta (Thatta)",
  d:"Şirketin ticaret acentesi, İndus deltasında kalıcı bir ayak izi bıraktı. Askerî fetihten yetmiş yıl önce gelen bu ticarî yerleşme, İngiliz nüfuzunun Sind'e önce tüccar kılığında girdiğini gösterir.", ic_not_d:"LAB-3112 d’den taşındı: [Sind]",
  kaynak:"sind (TDV): \"İngiliz Doğu Hindistan Şirketi 1772'de ilk fabrikasını kurdu\"" },

{ kimlik:"m-014017","toprak":true,  taraflar:["sind"], t:"1783-01-01", b:"Talpur sülâlesinden Mîr Feth Ali Han Sind'e hâkim oldu", tur:"kurulus", onem:5, dunya:2, kapsam:"ic",
  etiket:["hanedan","kurulus","konu-siyasi","konu-hanedan"], yer_id:"Haydarâbâd (Sind)",
  d:"Belûç asıllı Talpurlar, Halani'de Kalhora ordusunu yenerek idareyi devraldı ve merkezi Haydarâbâd'a taşıdı. 'Mîr'ler ülkeyi aile kolları arasında paylaşarak yönettiler — bu paylaşımlı yapı altmış yıl sonra İngilizler karşısındaki en büyük zaafları olacaktı.", ic_not_d:"LAB-3112 d’den taşındı: [Sind — Talpur]",
  kaynak:"sind (TDV): \"1783'te Tâlpûr sülâlesinden Mîr Feth Ali Han Sind'e hâkim olduysa da\"", ic_not_gasya0101:"GASYA-0101: ikizleri m-026462 bu maddeye birleştirildi. Silinen metinler: m-026462 (1783-01-01): «Talpur emîrleri Kalhoraları devirip Sind'e hâkim oldu»" },

{ kimlik:"m-015000","toprak":false,  odak_yer:["Aror (Alor, Rohri yakını)","Haydarâbâd (Sind)"], taraflar:["sind"], t:"1827-01-01", b:"Sindî şairi Sachal Sarmast öldü", tur:"kultur", onem:3, dunya:1, kapsam:"ic",
  etiket:["edebiyat","tasavvuf","konu-kisiler","konu-din","konu-sanat","konu-kultur"], yer_id:"", odak_kimlik:["sind"],
  d:"Yedi dilde şiir söylediği rivayet edilen mutasavvıf şair, vahdet-i vücûd düşüncesini halk diline taşıdı. Şah Abdüllatîf'ten sonra Sindî edebiyatının ikinci büyük adıdır.", ic_not_d:"yer_id boş: Daraza atlasın yerleşim kayıtlarında yok. · LAB-3112 d’den taşındı: [Sind — Talpur]",
  kaynak:"bulunamadı — TDV'de müstakil madde bulunamadı; dayanak: Annemarie Schimmel, Pearls from the Indus; 19.12.2026: yeni kaynak okunmadı" },

{ kimlik:"m-015274","toprak":true,  taraflar:["sind"], t:"1839-02-03", b:"İngiliz kuvvetleri Karaçi'yi işgal etti", tur:"isgal", onem:4, dunya:3, kapsam:"dis",
  etiket:["isgal","liman","konu-askeri","konu-ulastirma"], yer_id:"Karaçi",
  d:"Birinci Afgan Savaşı'na giden ordunun ikmal hattını güvenceye almak için donanma Karaçi'yi topa tuttu ve şehri aldı. Talpur mîrleri, İndus'un serbest seyrüseferini ve İngiliz garnizonunu kabul eden bir antlaşmaya zorlandı.", ic_not_d:"LAB-3112 d’den taşındı: [Sind — Talpur]",
  kaynak:"Imperial Gazetteer of India (1908 Oxford baskısı) c.22 Sind s.400-401: 1839'da Bombay'dan gönderilen yedek kuvvet Karaçi yakınında Manora kalesini işgal etti; c.15 Karachi madde: 1838 nüfus 14.000, Talpur dönemi · H. H. Dodwell (ed.), The Cambridge History of India V: British India (Cambridge 1929; archive.org cambridgehistory035098mbp, okundu) s. 527: «on 3 February, 1839, Karachi passed into the hands of the English»", kesinlik:"gun", ic_not_gasya0101:"GASYA-0101: haritadaki kırılma gününe alındı; Imperial Gazetteer yalnız 1839 der.", gun:"3 Şubat 1839" },

{ "ic_not": "IKIZ-ASYA-0101: birleştirilen m-027448 (devletler.js, t 1843-02-17, b «Miyânî Savaşı'nda İngilizlere yenilen Talpurlar Sind'i kaybetti»)", kimlik:"m-015361","toprak":true,  taraflar:["sind","ingiliz-hindistani"], t:"1843-02-17", b:"Miyânî Muharebesi: Talpur ordusu Napier karşısında bozguna uğradı", tur:"savas", onem:5, dunya:3, kapsam:"dis",
  etiket:["askeri","yenilgi","son","konu-askeri","konu-siyasi"], yer_id:"Haydarâbâd (Sind)",
  d:"Sir Charles Napier'in çok daha küçük fakat topçu bakımından üstün kuvveti, Haydarâbâd'ın kuzeyindeki Miyânî'de Belûç ordusunu dağıttı. Mîrler teslim oldu; altı asırlık yerli hânedanlar çizgisi bu muharebeyle kapandı.", ic_not_d:"LAB-3112 d’den taşındı: [Sind — Talpur]",
  kaynak:"sind (TDV): \"nihayet 1843'te imparatorluğun Bombay eyaletine bağlandı\"; muharebe için Cambridge History of India, V" },

{ kimlik:"m-015362", "ic_not_d_da4": "DOGUASYA4-0101: okura görünen editör notu çıkarıldı: «; bölge bundan sonra ayrı bir siyasî varlık olarak haritada görünmeyecekti»","toprak":true,  taraflar:["sind","ingiliz-hindistani"], t:"1843-03-24", b:"Dubba Muharebesi Sind'in fethini tamamladı", tur:"savas", onem:4, dunya:2, kapsam:"dis",
  etiket:["askeri","son","konu-askeri","konu-siyasi"], yer_id:"Haydarâbâd (Sind)",
  d:"Mîrpûr mîri Şîr Muhammed'in son direnişi Haydarâbâd yakınlarında kırıldı. Sind İngiliz Hindistanı'na katılarak Bombay eyaletine bağlandı.", ic_not_d:"LAB-3112 d’den taşındı: [Sind]",
  kaynak:"sind (TDV); Cambridge History of India, V" },

// ═══════════════════════════════════════════════════════════════════════════
// NEPAL — Malla krallıkları → Gorkha/Şah hânedanı → Rana idaresi
// künye: nepal  ·  1281-01-01 → 1923-10-29  ·  642 yıl
// ═══════════════════════════════════════════════════════════════════════════

{ kimlik:"m-007880","toprak":true,  taraflar:["nepal"], t:"1300-01-01", b:"Nepal, Alâeddin Halacî döneminde Delhi Sultanlığı'nın himayesine girdi", gun:"Alâeddin Halacî devri (1296-1316)", tur:"tabiiyet", onem:4, dunya:2, kapsam:"dis",
  etiket:["tabiiyet","siyaset","konu-siyasi"], yer_id:"Katmandu",
  d:"Kuzey Hindistan'ı birleştiren Halacî baskısı Himalaya eteklerine kadar ulaştı ve Katmandu vadisinin krallıkları Delhi'nin üstünlüğünü tanıdı. Himaye Alâeddin'in saltanatı (1296-1316) içindedir; yılı kesin değildir.", ic_not_d:"TDV himayeyi Alâeddin'in saltanatına — 1296-1316 — bağlar, gün vermez; madde saltanatın ortasına yerleştirildi. · LAB-3112 d’den taşındı: [Nepal — Malla]",
  kaynak:"nepal (TDV): \"Nepal, Alâeddin Halacî zamanında (1296-1316) Delhi Sultanlığı'nın himayesine girdi\"" },

{ kimlik:"m-008472","toprak":true,  taraflar:["nepal"], t:"1351-01-01", b:"Bengal Sultanı Şemseddin İlyas Şah Katmandu'yu ele geçirdi", tur:"savas", onem:5, dunya:3, kapsam:"dis",
  etiket:["askeri","yagma","konu-askeri"], yer_id:"Katmandu",
  d:"Bengal ordusu Himalaya vadisine girip başşehri aldı ve zengin ganimetle döndü; Paşupatinâth başta olmak üzere vadinin tapınakları büyük zarar gördü. Nepal tarihinde 'İlyas Şah istilâsı' bir dönüm noktası sayılır — vadi ilk defa dışarıdan gelen bir orduyla yüzleşti.", ic_not_d:"LAB-3112 d’den taşındı: [Nepal — Malla] … (TDV bu tarihi 752/1351 verir; Batı literatüründe 1349 da geçer.)",
  kaynak:"nepal (TDV): \"752 (1351) yılında Bengal Sultanı Şemseddin İlyas Şah, Nepal'e bir sefer düzenleyip Katmandu'yu ele geçirdi\"" },

{ kimlik:"m-008574","toprak":true,  taraflar:["nepal"], t:"1360-01-01", b:"Nepal, III. Fîrûz Şah Tuğluk'un hâkimiyetini kabul etti", gun:"III. Fîrûz Şah Tuğluk devri", tur:"tabiiyet", onem:3, dunya:2, kapsam:"dis",
  etiket:["tabiiyet","konu-siyasi"], yer_id:"Katmandu",
  d:"Bengal istilâsının açtığı boşlukta vadi krallıkları Delhi'nin üstünlüğünü yeniden tanımak zorunda kaldı. Bağlılık uzaktan ve biçimseldi; Himalaya coğrafyası, hiçbir Hint imparatorluğunun burada kalıcı garnizon tutmasına izin vermedi.", ic_not_d:"TDV yıl vermiyor; madde Fîrûz Şah'ın saltanatının erken yıllarına yerleştirildi. · LAB-3112 d’den taşındı: [Nepal — Malla]",
  kaynak:"nepal (TDV): \"ancak bir süre sonra Delhi Sultanı III. Fîrûz Şah Tuğluk'un hâkimiyetini kabul etmek zorunda kaldı\"" },

{ kimlik:"m-008796","toprak":true,  taraflar:["nepal"], t:"1382-01-01", b:"Cayasthiti Malla vadinin tek hükümdarı oldu", tur:"hukumdar", onem:5, dunya:2, kapsam:"ic",
  etiket:["hukumdar","birlesme","konu-siyasi","konu-hanedan"], yer_id:"Katmandu",
  d:"İstilâ sonrası dağılan Katmandu vadisini yeniden tek elde toplayan hükümdar, Nepal'in klasik idarî ve toplumsal düzeninin kurucusu sayılır. Saltanatı, yıkımdan sonra gelen bir toparlanma devrinin ders kitabı örneğidir.", ic_not_d:"LAB-3112 d’den taşındı: [Nepal — Malla]",
  kaynak:"EBSCO Research Starters, Reign of Sthitimalla, https://ebsco.com/research-starters/history/reign-sthitimalla (19.12.2026 okundu): 1382 taç giyme; 1395 ölüm · Önceki: Encyclopaedia Britannica 11. baskı (1911) «Nepal», https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Nepal (19.12.2026 okundu). Kaynağın verdiği: Jayasthiti Malla saltanatı 1386-1429 (EB1911; el yazması 1385-1391)", ic_not: "Hakemli karar 19.12.2026 (HAVVA, #193): atlas tarihi kaldı. 1382 taç giyme. Ansiklopedi düzeyi; güncel akademik kaynak aranmalı." },

{ kimlik:"m-008914","toprak":false,  taraflar:["nepal"], t:"1390-01-01", b:"Cayasthiti Malla kast ve hukuk düzenini kanunlaştırdı", tur:"idari", onem:5, dunya:2, kapsam:"ic",
  etiket:["hukuk","sosyal","reform","konu-idari","konu-islahat","konu-sosyal","konu-hukuk"], yer_id:"Katmandu",
  d:"Newar toplumunu altmış dört meslek grubuna ayıran, evlilik, miras ve ceza kurallarını yazıya geçiren düzenleme, Nepal toplumsal yapısını yüzyıllarca belirledi. Bir hükümdarın en kalıcı eseri çoğu zaman kazandığı savaş değil, yazdırdığı kanundur.", ic_not_d:"LAB-3112 d’den taşındı: [Nepal — Malla]",
  kaynak:"bulunamadı — dayanak: D. R. Regmi, Medieval Nepal; Cambridge History of India; 19.12.2026: EB1911'de arandı, tarih bulunamadı" },

{ kimlik:"m-009444", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Encyclopaedia Britannica 11. baskı (1911) «Nepal», https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Nepal (19.12.2026 okundu). Kaynağın verdiği: Jayasthiti 1429'a kadar hüküm sürdü, Yakşa Malla ondan sonraki hükümdar; EB: krallık onun döneminde dörde bölündü [tarih çelişkili; atlas günü değiştirilmedi, bkz. CELISKI-DEFTERI]","toprak":false,  taraflar:["nepal"], t:"1428-01-01", b:"Yakşa Malla tahta çıktı; Nepal en geniş sınırlarına ulaştı", tur:"hukumdar", onem:4, dunya:2, kapsam:"ic",
  etiket:["hukumdar","toprak-kazanc","konu-askeri","konu-hanedan"], yer_id:"Katmandu",
  d:"Yakşa Malla döneminde krallık doğuda Sikkim'e, güneyde Terai ovalarına, kuzeyde Tibet sınırına dayandı. Bhaktapur'un surları ve saray yapıları bu dönemde bugünkü hâlini almaya başladı.", ic_not_d:"LAB-3112 d’den taşındı: [Nepal — Malla]",
  kaynak:"Encyclopaedia Britannica 11. baskı (1911) «Nepal», https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Nepal (19.12.2026 okundu). Kaynağın verdiği: Jayasthiti 1429'a kadar hüküm sürdü, Yakşa Malla ondan sonraki hükümdar; EB: krallık onun döneminde dörde bölündü [tarih çelişkili]" },

{ kimlik:"m-010119","toprak":true,  taraflar:["nepal"], t:"1482-01-01", b:"Yakşa Malla'nın ölümüyle vadi üç bağımsız krallığa bölündü", tur:"bolunme", onem:5, dunya:2, kapsam:"ic",
  etiket:["bolunme","kriz","konu-siyasi","konu-kisiler"], yer_id:"Katmandu",
  d:"Miras, oğullar arasında Katmandu, Patan ve Bhaktapur olarak paylaşıldı. Üç krallık üç asır boyunca birbiriyle çekişti; bu bölünme hem sanatta olağanüstü bir rekabet doğurdu hem de XVIII. yüzyılda Gorkha fethini mümkün kıldı.", ic_not_d:"LAB-3112 d’den taşındı: [Nepal — Malla]",
  kaynak:"nepal (TDV): \"Nepal XV. yüzyılda Katmandu, Bhaktapur ve Patan adlı üç bağımsız krallığa bölündü\"" },

{ kimlik:"m-010335","toprak":false,  taraflar:["nepal"], t:"1500-01-01", b:"Müslüman tüccarlar Katmandu'ya yerleşmeye başladı", gun:"XV. yüzyıl sonları", tur:"sosyal", onem:3, dunya:1, kapsam:"ic",
  etiket:["ticaret","din","goc","konu-ekonomi","konu-din","konu-sosyal","konu-demografi"], yer_id:"Katmandu",
  d:"Keşmir ve Kuzey Hindistan'dan gelen tüccarların ardından sûfîler de vadiye yerleşti; Nepal'in bugünkü küçük müslüman cemaatinin kökeni bu döneme iner.", ic_not_d:"TDV 'XV. yüzyıl sonları' der, yıl vermez; madde yüzyıl dönümüne yerleştirildi. · LAB-3112 d’den taşındı: [Nepal — Malla]",
  kaynak:"nepal (TDV): \"XV. yüzyıl sonlarında ilk olarak müslüman tüccarlar Katmandu'ya geldi, onların ardından sûfîler gelip bölgeye yerleşti\"" },

{ kimlik:"m-011944","toprak":false,  taraflar:["nepal"], t:"1600-01-01", b:"Bâbürlü etkisi Nepal sarayının kılık kıyafet ve âdetlerine girdi", gun:"XVI. yüzyıldan itibaren", tur:"kultur", onem:3, dunya:1, kapsam:"dis",
  etiket:["kultur","etkilesim","konu-kultur","konu-imar","konu-sosyal"], yer_id:"Katmandu",
  d:"Güneydeki büyük imparatorlukla artan temas, Malla saraylarında Bâbürlü giyim tarzını, saray protokolünü ve minyatür zevkini yaygınlaştırdı. Nepal, hiç fethedilmeden bir imparatorluğun kültür yörüngesine girdi.", ic_not_d:"TDV 'XVI. yüzyıldan itibaren' der, yıl vermez. · LAB-3112 d’den taşındı: [Nepal — Malla]",
  kaynak:"nepal (TDV): \"Nepal idarecileri günlük hayat tarzı ve kılık kıyafetlerinde Bâbürlüler'in etkisine girdi\"" },

{ kimlik:"m-012409", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] S. Lévi, Le Népal (1905), https://archive.org/details/lenpaltudehisto03lvgoog (19.12.2026 okundu). Kaynağın verdiği: Lévi: 1639; madde 1641 [tarih çelişkili; atlas günü değiştirilmedi, bkz. CELISKI-DEFTERI]","toprak":false,  taraflar:["nepal"], t:"1641-01-01", b:"Pratap Malla Katmandu tahtına çıktı", tur:"hukumdar", onem:4, dunya:1, kapsam:"ic",
  etiket:["hukumdar","kultur","konu-hanedan","konu-kultur"], yer_id:"Katmandu",
  d:"Şair-kral olarak anılan Pratap Malla döneminde Hanuman Dhoka sarayı genişletildi, Katmandu meydanları bugünkü görünümünü kazandı ve vadi sanatı zirveye çıktı. Üç krallık arasındaki rekabet, üç ayrı saray meydanı bırakmıştır.", ic_not_d:"LAB-3112 d’den taşındı: [Nepal — Malla]",
  kaynak:"S. Lévi, Le Népal (1905), https://archive.org/details/lenpaltudehisto03lvgoog (19.12.2026 okundu). Kaynağın verdiği: Lévi: 1639; madde 1641 [tarih çelişkili]" },

{ kimlik:"m-012528","toprak":false,  taraflar:["nepal"], t:"1650-01-01", b:"Nepal-Tibet ticaret ve darphane antlaşması", tur:"ekonomi", onem:4, dunya:2, kapsam:"dis",
  etiket:["ticaret","antlasma","para","konu-diplomasi","konu-ekonomi"], yer_id:"Katmandu",
  d:"Katmandu, Tibet için gümüş sikke basma imtiyazını ve Lhasa ticaretinin aracılığını elde etti. Himalaya geçitleri üzerindeki bu tekel, üç Malla krallığının zenginliğinin kaynağıydı — ve bir asır sonra Gorkha ile Tibet'i karşı karşıya getirecek asıl sebep de buydu.", ic_not_d:"LAB-3112 d’den taşındı: [Nepal — Malla]",
  kaynak:"John Whelpton, A History of Nepal (Cambridge 2005; archive.org tam metin) s.33: 'By 1650 Kathmandu had achieved privileged status for its own citizens in Lhasa, the right to mint Tibet's coinage ... and an agreement that all Tibet's trade with India would be channelled through the Kathmandu Valley'; kronoloji tablosu: '1650 (or earlier) Treaty with Tibet gives Kathmandu joint control over the Kuti and Kirong Passes, the right to mint Tibet's coinage...'" },

{ kimlik:"m-013580","toprak":false,  taraflar:["nepal"], t:"1743-01-01", b:"Pritvi Narayan Şah Gorkha tahtına çıktı", tur:"hukumdar", onem:5, dunya:2, kapsam:"ic",
  etiket:["hukumdar","kurulus","konu-siyasi","konu-hanedan"], yer_id:"Katmandu",
  d:"Batıdaki küçük Gorkha beyliğinin başına geçen hükümdar, ömrünü Katmandu vadisini ele geçirmeye adadı. Bugünkü Nepal Krallığı'nın kurucusu sayılır.", ic_not_d:"LAB-3112 d’den taşındı: [Nepal — Gorkha] … (TDV birleşmeyi 1742'ye bağlar; akademik literatür cülûsu 1743, vadinin fethini 1768-1769 olarak verir — iki tarih ayrı maddelerde tutulur.)",
  kaynak:"nepal (TDV): \"Gurka hânedanından Pritvi Narayan 1742'de ... Nepal Krallığı'nın temelini attı\"; tarih ayrımı için Cambridge History of India" },

{ kimlik:"m-013785","toprak":false,  taraflar:["nepal"], t:"1767-01-01", b:"Kinloch kumandasındaki İngiliz seferi Gorkha kuvvetleri karşısında geri püskürtüldü", tur:"savas", onem:4, dunya:2, kapsam:"dis",
  etiket:["askeri","zafer","konu-askeri"], yer_id:"Katmandu",
  d:"Katmandu kralının yardım çağrısı üzerine gönderilen Doğu Hindistan Şirketi birliği, sıtma ve dağ savaşı karşısında dağıldı. Şirketin Himalaya'da aldığı bu ilk yenilgi, Nepal'in kırk yedi yıl daha dışarıdan müdahalesiz kalmasını sağladı.", ic_not_d:"LAB-3112 d’den taşındı: [Nepal — Gorkha]",
  kaynak:"S. Lévi, Le Népal (1905), https://archive.org/details/lenpaltudehisto04lvgoog · Encyclopaedia Britannica 11. baskı (1911) «Nepal», https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Nepal (19.12.2026 okundu). Kaynağın verdiği: Ekim-Aralık 1767; EB1911 1765 der, Lévi dönemin misyoner kayıtlarına dayanır [yalnız yıl teyitli; gün teyitsiz]" },

{ "ic_not": "IKIZ-ASYA-0101: birleştirilen m-026357 (devletler.js, t 1768-09-25, b «Prithvi Narayan Shah, Kathmandu'yu alıp Nepal Krallığı'nın kuruluşunu resmen ilân etti; başkentini Gorkha'dan Kathmandu'ya taşıdı») | IKIZ-ASYA-0101 denetim: kaynak alanındaki çalışma notu: 🔴 KÜNYENİN KENDİ f:/t: GÜNÜNE DAYANILMADI (CLAUDE.md §4 uyarısı) — bulunamadı (TDV), standart akademik kaynak, GÜN hassasiyeti (25 Eylül 1768) çevrimiçi ikincil kaynaklarla ('Prithvi Narayan Shah') BAĞIMSIZ doğrulandı.", "odak_yer": ["Katmandu"], kimlik:"m-013799","toprak":true,  taraflar:["nepal"], t:"1768-09-25", b:"Pritvi Narayan Şah Katmandu'yu ele geçirdi", tur:"toprak-kazanc", onem:5, dunya:3, kapsam:"ic",
  etiket:["fetih","birlesme","konu-askeri","konu-siyasi"], yer_id:"Katmandu",
  d:"Yıllarca süren kuşatma ve abluka, İndra Câtrâ bayramının kalabalığından yararlanılan bir baskınla sonuçlandı; Cayaprakâş Malla kaçtı. Pritvi Narayan Şah Nepal Krallığı'nın kuruluşunu ilân ederek başkentini Gorkha'dan Katmandu'ya taşıdı. Modern Nepal devletinin kuruluş günü sayılan bu tarih, üç asırlık Malla bölünmüşlüğünün sonudur.", ic_not_d:"LAB-3112 d’den taşındı: [Nepal — Gorkha]",
  kaynak:"Daniel Wright (ed.), History of Nepal, translated from the Parbatiya (Cambridge 1877), archive.org/details/india.history.resource.646, Gorkha bölümü: \"14th of Bhadon Sudi, N.S. 888 (A.D. 1768), Prithwinarayana entered Kantipur\"; Soy listesi: Pazar günü 14 Bhadon Sudi, S.1825 (1768)", ic_not_gasya0101:"GASYA-0101: ikizleri m-026356 bu maddeye birleştirildi. Silinen metinler: m-026356 (1768-09-25): «Prithvi Narayan Şah Katmandu'yu alıp vadiyi Gorkha yönetiminde birleştirdi»" },

{ kimlik:"m-013809","toprak":true,  taraflar:["nepal"], t:"1769-01-01", b:"Patan ve Bhaktapur da alındı; vadi tek yönetimde birleşti", tur:"birlesme", onem:5, dunya:2, kapsam:"ic",
  etiket:["fetih","birlesme","son","konu-askeri","konu-siyasi"], yer_id:"Katmandu",
  d:"Katmandu'nun düşmesinden birkaç ay sonra öteki iki Malla başşehri de teslim oldu. Başşehir Katmandu'ya taşındı ve Gorkha hânedanı, doğuya ve batıya doğru genişlemesini buradan yürüttü.", ic_not_d:"LAB-3112 d’den taşındı: [Nepal — Gorkha]",
  kaynak:"nepal (TDV): \"Katmandu bu dönemde ülkenin başşehri oldu\"; ayrıntı: L. Stiller, a.g.e.", ic_not_gasya0101:"GASYA-0101: ikizleri m-026363 bu maddeye birleştirildi. Silinen metinler: m-026363 kaynağı: 🔴 KÜNYENİN KENDİ f:/t: GÜNÜNE DAYANILMADI — bulunamadı (TDV), standart akademik kaynak, çevrimiçi ikincil kaynaklarla ('Battle of Bhaktapur') BAĞIMSIZ doğrulandı. | m-026363 (1769-01-01): «Bhaktapur Savaşı'nda Prithvi Narayan Shah zafer kazanıp Kathmandu Vadisi'nin tamamının denetimini ele geçirdi»" },

{ kimlik:"m-014068","toprak":false,  taraflar:["nepal"], t:"1788-01-01", b:"Nepal-Tibet savaşı başladı", tur:"savas", onem:4, dunya:3, kapsam:"dis",
  etiket:["askeri","ticaret","konu-askeri","konu-ekonomi"], yer_id:"Şigatse",
  d:"Sikke ayarı ve tuz-ticaret imtiyazları yüzünden çıkan anlaşmazlık savaşa dönüştü; Gorkha kuvvetleri Tibet'in güney vadilerine girdi ve 1791'de Taşilhunpo Manastırı'nı yağmaladı. Himalaya'nın iki yakası arasındaki ticaret dengesi bir daha eskisi gibi olmadı.", ic_not_d:"LAB-3112 d’den taşındı: [Nepal — Gorkha]",
  kaynak:"S. Lévi, Le Népal (1905), https://archive.org/details/lenpaltudehisto03lvgoog · Encyclopaedia Britannica 11. baskı (1911) «Nepal», https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Nepal (19.12.2026 okundu). Kaynağın verdiği: Eylül 1788'den sonra Tibet sınırı aşıldı; EB1911 işgali 1790'a koyar [yalnız yıl teyitli; gün teyitsiz]", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [teyit]: Mac okuyucu 16.12 (B-KAYNAK-1202-2b): 'Bahadur Shah initiated a significant incursion into Tibet in 1788'; Kyirong antlaşması 1789. Yalnız yıl teyitli; gün teyitsiz." },

{ kimlik:"m-014204", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Encyclopaedia Britannica 11. baskı (1911) «Nepal», https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Nepal (19.12.2026 okundu). Kaynağın verdiği: Lévi barışı Eylül 1792'ye koyar; madde 2 Ekim 1792. EB1911 yalnız 1792 [tarih çelişkili; atlas günü değiştirilmedi, bkz. CELISKI-DEFTERI]","toprak":false,  taraflar:["nepal"], t:"1792-10-02", b:"Betravati Antlaşması: Çin ordusu Nepal'i barışa zorladı", tur:"antlasma", onem:5, dunya:4, kapsam:"dis",
  etiket:["antlasma","yenilgi","konu-askeri","konu-diplomasi"], yer_id:"Katmandu",
  d:"Fukanggan kumandasındaki Çin-Mançu ordusu Katmandu'ya birkaç günlük mesafeye kadar ilerledi; Nepal yağmayı iade etmeyi ve Pekin'e beş yılda bir elçi göndermeyi kabul etti. Bir Himalaya krallığının Çin İmparatorluğu ile doğrudan çarpıştığı bu savaş, bölgedeki üç büyük gücün — Nepal, Tibet-Çin ve İngiliz Hindistanı — sınırlarını fiilen çizdi.", ic_not_d:"LAB-3112 d’den taşındı: [Nepal — Gorkha]",
  kaynak:"S. Lévi, Le Népal (1905), https://archive.org/details/lenpaltudehisto01lvgoog · Encyclopaedia Britannica 11. baskı (1911) «Nepal», https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Nepal (19.12.2026 okundu). Kaynağın verdiği: Lévi barışı Eylül 1792'ye koyar; madde 2 Ekim 1792. EB1911 yalnız 1792 [tarih çelişkili]" },

{ kimlik:"m-014519","toprak":false,  taraflar:["nepal"], t:"1806-04-01", b:"Bhimsen Thapa muhtâr (başvezir) olarak iktidarı ele aldı", tur:"darbe", onem:4, dunya:1, kapsam:"ic",
  etiket:["darbe","siyaset","darbe-siyasi","konu-siyasi","konu-darbe"], yer_id:"Katmandu",
  d:"Saray kırımının ardından yönetimi eline alan Thapa, otuz yıl boyunca ülkeyi kralın adına yönetti ve orduyu Avrupa usulünde düzenlemeye çalıştı. Nepal'de gerçek iktidarın kraldan başvezire kayması ilk defa bu dönemde kalıcılaştı.", ic_not_d:"LAB-3112 d’den taşındı: [Nepal — Gorkha]",
  kaynak:"Whelpton, A History of Nepal (2005) kronoloji s.xi-xii: '1806 April Assassination of Rana Bahadur Shah and beginning of Bhimsen Thapa's predominance'; metin: 'in 1806 he was himself assassinated... Bhimsen Thapa seized control'; Landon, Nepal I (1928) Ek II başbakanlar listesi: Bhim Sen Thapa Prime Minister '?th April 1806' (gün OCR'da okunamadı)" },

{ kimlik:"m-014754","toprak":false,  taraflar:["nepal"], t:"1814-11-01", b:"İngiliz-Nepal (Gorkha) Savaşı başladı", tur:"savas", onem:5, dunya:3, kapsam:"dis",
  etiket:["askeri","savas","konu-askeri"], yer_id:"Katmandu",
  d:"Terai sınırındaki karakol anlaşmazlıkları Doğu Hindistan Şirketi'nin savaş ilânıyla sonuçlandı. Dört koldan yürüyen İngiliz ordusu, dağ savaşında beklemediği bir direnişle karşılaştı; Gorkha askerinin ünü — ve sonraki 'Gurkha' alaylarının kökeni — bu savaştan doğdu.", ic_not_d:"LAB-3112 d’den taşındı: [Nepal — Gorkha]",
  kaynak:"nepal (TDV): \"1814-1816 yıllarındaki İngiliz-Nepal savaşı\"; ayrıntı: John Pemble, The Invasion of Nepal" },


{ "ic_not": "IKIZ-ASYA-0101: birleştirilen m-027487 (devletler.js, t 1846-09-15, b «Kot katliamıyla Rana ailesi fiilî iktidarı ele geçirdi, krallar sembolik kaldı»)", "odak_yer": ["Katmandu"], kimlik:"m-015410","toprak":false,  taraflar:["nepal"], t:"1846-09-14", b:"Kot Katliamı: Jung Bahadur Rana iktidarı ele geçirdi", tur:"darbe", onem:5, dunya:2, kapsam:"ic",
  etiket:["darbe","siyaset","darbe-siyasi","konu-siyasi","konu-darbe"], yer_id:"Katmandu",
  d:"Saray avlusunda toplanan devlet adamlarının kılıçtan geçirilmesiyle Jung Bahadur tek hâkim güç hâline geldi. Kral saltanatta kaldı, iktidar ise babadan oğula geçen Rana başvezirlerine devredildi; bu düzen 1951'e kadar sürecekti.", ic_not_d:"LAB-3112 d’den taşındı: [Nepal — Rana]",
  kaynak:"nepal (TDV): \"1846 yılında Jung Bahadur Rana adlı kumandan, bir ayaklanma ile bütün devlet adamı ve yöneticileri öldürerek ... idaresini ele geçirdi\"" },

{ kimlik:"m-015562","toprak":false,  taraflar:["nepal"], t:"1854-01-06", kesinlik:"gun", ic_not_t:"LAB-3112: t 1854-01-01 → 1854-01-06; dayanak: promulgated on 6 January 1854 · LAB-3112c (sayfa görülmedi, geri dönüş): t 1854-01-06 → 1854-01-01 (eski yıl günü); aday: 6 Ocak 1854; Michaels, The Muluki Ain of 1854 (heiUP, açık erişim) bu turda açılmadı; kayıttaki dayanak: Michaels (ed./çev.), The Muluki Ain of 1854: Nepal's First Legal Code (Heidelberg UP 2021, açık erişim), Giriş: \"promulgated on 6 January 1854 (7th day bright half of Pausa VS 1910)\"; archive.org/details/heiUP-769-978-3-96822-035-2 · LAB-3112d (sayfa açıldı, gün görüldü): t 1854-01-01 → 1854-01-06; Michaels, The Muluki Ain of 1854, Giriş (archive.org tam metin): «promulgated on 6 January 1854»; aynı yerdeki dipnot 4 takvim hesabının 5 ya da 6 Ocak verdiğini yazar", b:"Muluki Ain: Nepal'in ilk genel kanunnâmesi yürürlüğe girdi", tur:"idari", onem:5, dunya:2, kapsam:"ic",
  etiket:["hukuk","reform","sosyal","konu-idari","konu-islahat","konu-sosyal","konu-hukuk"], yer_id:"Katmandu",
  d:"Jung Bahadur'un çıkarttığı kanunnâme ceza, miras, evlilik ve kast ilişkilerini tek metinde topladı ve ülkenin bütün halklarını tek bir hiyerarşik düzene bağladı. Nepal'in modern devlet olma yolundaki en kapsamlı hukuk metnidir — ve toplumsal eşitsizliği de aynı ölçüde kalıcılaştırmıştır.", ic_not_d:"LAB-3112 d’den taşındı: [Nepal — Rana]",
  kaynak:"Michaels (ed./çev.), The Muluki Ain of 1854: Nepal's First Legal Code (Heidelberg UP 2021, açık erişim), Giriş: \"promulgated on 6 January 1854 (7th day bright half of Pausa VS 1910)\"; archive.org/details/heiUP-769-978-3-96822-035-2" },


{ kimlik:"m-015633","toprak":false,  taraflar:["nepal"], t:"1857-12-01", b:"Nepal birlikleri Hindistan ayaklanmasında İngilizler'in yanında savaştı", tur:"askeri", onem:4, dunya:3, kapsam:"dis",
  etiket:["askeri","ittifak","konu-askeri","konu-diplomasi","konu-isyan"], yer_id:"Leknev (Lucknow)",
  d:"Jung Bahadur Rana bizzat kumanda ettiği kuvvetle Leknev kuşatmasına katıldı. Bu destek karşılığında Nepal, Sugauli'de kaybettiği Terai topraklarının bir bölümünü geri aldı ve Rana idaresi İngiliz güvencesine kavuştu — bir iç savaşa dışarıdan katılmak, kaybedilmiş toprağı geri getirdi.", ic_not_d:"LAB-3112 d’den taşındı: [Nepal — Rana]",
  kaynak:"nepal (TDV): \"Bahadur Rana, İngilizler'e karşı 1857'de Hindistan'da gerçekleşen ayaklanmada Nepal askerlerinin İngiliz ordusunda savaşmasına izin verdi\"" },

{ kimlik:"m-016619","toprak":false,  taraflar:["nepal"], t:"1901-06-26", b:"Dev Şemşer'in devrilmesiyle Rana idaresinde reform denemesi sona erdi", tur:"kriz", onem:3, dunya:1, kapsam:"ic",
  etiket:["siyaset","reform","konu-siyasi","konu-islahat"], yer_id:"Katmandu",
  d:"Okul açmak, gazete çıkarmak ve kölelik reformuna girişmek isteyen başvezir, birkaç ay içinde aile içi bir darbeyle uzaklaştırıldı. Rana düzeninin kendi içinden gelen değişimi bile kaldıramadığı bu vaka, XX. yüzyıl başındaki durgunluğun sebebini açıklar.", ic_not_d:"LAB-3112 d’den taşındı: [Nepal — Rana]",
  kaynak:"Landon, Nepal I (1928) Ek II başbakanlar listesi ve Rana soy tablosu: Deva Sham Sher Prime Minister 5 Mart 1901, 'removed from office 26th June 1901', ö. 20 Şubat 1914; Whelpton (2005) s.~: Dev Şemşer 1901'de maharaja, kardeşlerince 114 gün sonra devrildi (Bir'in ölümünü 'Nisan 1901' yazar, Landon 5 Mart)" },


// ═══════════════════════════════════════════════════════════════════════════
// RACPUT DEVLETLERİ — Mevâr (Sisodiya) · Mârvâr (Rathor) · Amber/Caypûr
// (Kachvâhâ) · Bîkâner · Caysalmer
// künye: racput  ·  1281-01-01 → 1923-10-29  ·  642 yıl
// ═══════════════════════════════════════════════════════════════════════════



{ kimlik:"m-007994","toprak":true,  odak_yer:["Çitor"], taraflar:["racput"], t:"1311-01-01", b:"Calor'un düşmesiyle Racputana'nın batı direnişi kırıldı", tur:"savas", onem:4, dunya:2, kapsam:"dis",
  etiket:["askeri","toprak-kayip","konu-askeri"], yer_id:"",
  d:"Kânhadadeva'nın Calor'daki direnişinin kırılmasıyla Delhi, Gucerât yolunu tamamen açtı. Racput beylikleri bundan sonra yaklaşık bir nesil boyunca doğrudan sultanlık idaresi altında kaldı.", ic_not_d:"yer_id boş: Calor atlasın kayıtlarında yok. · LAB-3112 d’den taşındı: [Racput — Songara Çevhân]",
  kaynak:"Imperial Gazetteer of India (1908 Oxford baskısı) c.14 (Jalor maddesi): Altamsh 1210 sonrası \"about 100 years later, Ala-ud-din ... captured it from Kanardeo Chauhan\"; Cambridge History of India III: Turks and Afghans (ed. W. Haig, 1928), archive.org/details/cambridgehistory0000wols, s.111-112: Kaner Deo'nun düşüşü yıl verilmeden anlatılır (1305 sonrası, 1308 seferinden önce)" },

{ kimlik:"m-008133","toprak":true,  taraflar:["racput"], t:"1326-01-01", b:"Hammîr Singh Çitor'u geri alarak Sisodiya hânedanını kurdu", tur:"kurulus", onem:5, dunya:2, kapsam:"ic",
  etiket:["kurulus","hanedan","toprak-kazanc","konu-askeri","konu-siyasi","konu-hanedan"], yer_id:"Çitor (Chittorgarh)",
  d:"Tuğluk merkezinin dikkati Dekken'e kayınca Guhila soyunun bir yan kolundan gelen Hammîr, kaleyi geri aldı ve Mevâr'ı yeniden bağımsız bir devlet hâline getirdi. Bugün 'Mevâr Rânâları' denince anlaşılan Sisodiya çizgisi buradan başlar.", ic_not_d:"LAB-3112 d’den taşındı: [Racput — Mevâr]",
  kaynak:"J. Tod, Annals and Antiquities of Rajasthan, c. I (ed. W. Crooke, 1920), https://archive.org/details/annalsantiquitie01todj (19.12.2026 okundu). Kaynağın verdiği: Hammîr Çitor'u geri aldı; Tod saltanatını 1301-64 verir, geri alış yılı okunmadı [olay teyitli; tarih teyitsiz]" },

{ kimlik:"m-009534", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] J. Tod, Annals and Antiquities of Rajasthan, c. I (ed. W. Crooke, 1920), https://archive.org/details/annalsantiquitie01todj (19.12.2026 okundu). Kaynağın verdiği: Tod: 1440 (Samvat 1496); madde 1437 [tarih çelişkili; atlas günü değiştirilmedi, bkz. CELISKI-DEFTERI]","toprak":false,  taraflar:["racput"], t:"1437-01-01", b:"Rânâ Kumbha, Mâlvâ sultanını Sârangpûr'da yendi", tur:"savas", onem:4, dunya:2, kapsam:"dis",
  etiket:["askeri","zafer","konu-askeri"], yer_id:"Mandu (Mândû)",
  d:"Mevâr'ın en güçlü hükümdarı, Mâlvâ Sultanı Mahmûd Halacî'yi yenerek Racputana'nın önde gelen devleti hâline geldi. Zaferin anısına Çitor'da yükseltilen Vijaya Stambha (Zafer Kulesi), Racput mimarîsinin sembolü olacaktı.", ic_not_d:"yer_id: Sârangpûr kayıtlarda yok; Mâlvâ'nın merkezi Mandu alındı. · LAB-3112 d’den taşındı: [Racput — Mevâr]",
  kaynak:"J. Tod, Annals and Antiquities of Rajasthan, c. I (ed. W. Crooke, 1920), https://archive.org/details/annalsantiquitie01todj (19.12.2026 okundu). Kaynağın verdiği: Tod: 1440 (Samvat 1496); madde 1437 [tarih çelişkili]" },

{ kimlik:"m-009648","toprak":false,  taraflar:["racput"], t:"1448-01-01", b:"Çitor'da Vijaya Stambha (Zafer Kulesi) tamamlandı", tur:"kultur", onem:4, dunya:2, kapsam:"ic",
  etiket:["mimari","kultur","imar","konu-kultur","konu-imar"], yer_id:"Çitor (Chittorgarh)",
  d:"Dokuz katlı, otuz yedi metrelik kule Rânâ Kumbha'nın Mâlvâ zaferi için yaptırıldı ve yüzeyi Hindu tanrı kabartmalarıyla kaplandı. Bir askerî zaferin taşa çevrilmiş hâli olarak Racput kimliğinin görsel merkezi oldu.", ic_not_d:"LAB-3112 d’den taşındı: [Racput — Mevâr]",
  kaynak:"bulunamadı — dayanak: Cambridge History of India, III; Percy Brown, Indian Architecture (Hindu dönemi); 19.12.2026: EB1911'de arandı, tarih bulunamadı" },

{ kimlik:"m-010476","toprak":false,  taraflar:["racput"], t:"1509-01-01", b:"Rânâ Sangâ Mevâr tahtına çıktı", tur:"hukumdar", onem:5, dunya:2, kapsam:"ic",
  etiket:["hukumdar","konu-hanedan"], yer_id:"Çitor (Chittorgarh)",
  d:"Sangrâm Singh (Rânâ Sangâ) döneminde Mevâr, Mâlvâ ve Gucerât sultanlıklarını yenerek Kuzey Hindistan'ın en güçlü Hindu devleti hâline geldi. Delhi tahtı boşaldığında Racput birliğinin başına geçme ihtimali ilk defa gerçekçi göründü.", ic_not_d:"LAB-3112 d’den taşındı: [Racput — Mevâr]",
  kaynak:"babur (TDV): \"Çitor Racası Rânâ Sangâ\"; ayrıntı: Cambridge History of India, IV" },

{ "ic_not": "IKIZ-ASYA-0101: birleştirilen m-010836 (kronoloji_hindistan.js, t 1527-03-16, b «Bâbür, Khanwa'da Racput ittifakını yendi») notları: ic_not_d: LAB-3112 d’den taşındı: [Bâbürlü]", kimlik:"m-010837","toprak":false,  taraflar:["racput","babur-imparatorlugu"], t:"1527-03-16", b:"Hânüvâ Meydan Savaşı: Bâbür, Rânâ Sangâ'yı bozguna uğrattı", tur:"savas", onem:5, dunya:2, kapsam:"dis",
  etiket:["askeri","yenilgi","donum","konu-askeri","toprak-kazanc"], yer_id:"Bharatpûr",
  d:"Biyâne yakınlarındaki Hânüvâ'da Mevar racası Rânâ Sangâ önderliğinde toplanan Racput konfederasyonu, Bâbür'ün ateşli silah ve araba istihkâmına dayalı düzeni karşısında dağıldı. Pânîpet Delhi'yi verdi, Hânüvâ Hindistan'ı verdi: bu yenilgiden sonra Racput devletleri bir daha ortak bir imparatorluk iddiası taşıyamadı. Savaş alanı bugünkü Bharatpûr çevresindedir.", ic_not_d:"yer_id: Hânüvâ kayıtlarda yok · LAB-3112 d’den taşındı: [Racput — Mevâr / Bâbürlü]",
  kaynak:"babur (TDV): \"taraflar Biyâne yakınlarındaki Hânüvâ'da karşılaştılar\" ve \"Çitor Racası Rânâ Sangâ'ya karşı kazanılan zafer\" · Haig-Burn (eds.), The Cambridge History of India, Vol. IV: The Mogul Period, Cambridge UP 1937, https://archive.org/details/dli.ernet.242786 — Hanua (Khanua) savasi 16 Mart 1527 teyit" },

{ kimlik:"m-010956","toprak":true,  taraflar:["racput"], t:"1535-01-01", b:"Gucerât Sultanı Bahadır Şah Çitor'u aldı; kalede ikinci cevher yaşandı", tur:"savas", onem:4, dunya:2, kapsam:"dis",
  etiket:["askeri","kusatma","konu-askeri"], yer_id:"Çitor (Chittorgarh)",
  d:"Rânâ Sangâ'nın ölümünden sonra zayıflayan Mevâr, Gucerât ordusunun kuşatmasına dayanamadı. Kale kısa süre sonra geri alındıysa da Mevâr'ın Racputana'daki önderliği bir daha eski gücüne kavuşmadı.", ic_not_d:"LAB-3112 d’den taşındı: [Racput — Mevâr]",
  kaynak:"gucerat (TDV) — Bahadır Şah'ın kuzey seferleri; ayrıntı: Cambridge History of India, IV", ic_not_t:"GASYA-0101: madde haritadaki kırılma gününe alındı; 8 Mart 1535 günü CHI III'te arandı, bulunamadı (yalnız yıl) — [yalnız yıl teyitli; gün teyitsiz].", kesinlik:"yil", gun:"1535 (yıl)", ic_not:"GASYA-0101: W. Haig (ed.), The Cambridge History of India III: Turks and Afghans (Cambridge 1928; archive.org in.ernet.dli.2015.76553, okundu) s. 330-331: kuşatma anlatılır, gün yok; s. 531: «Chitor fell in 1534» · Ç-GASYA-0101-6 · [yalnız yıl teyitli; gün teyitsiz]" },

{ kimlik:"m-011397","toprak":false,  taraflar:["racput"], t:"1562-01-01", b:"Amber Racası Bhâra Mel kızını Ekber Şah'a vererek Bâbürlü ittifakını kurdu", tur:"evlilik", onem:5, dunya:3, kapsam:"dis",
  etiket:["ittifak","evlilik","siyaset","konu-siyasi","konu-diplomasi","konu-hanedan"], yer_id:"Caypûr (Jaipur)",
  d:"Kachvâhâ hânedanının itaat arzı ve akrabalık bağı, Bâbürlü idaresinde Hindulara üst düzey görev yolunu açtı. Bu tek evlilik, imparatorluğun sonraki yüz elli yılını taşıyacak Racput subay sınıfını doğurdu — Ekber'in en kalıcı siyasî buluşu bir savaş değil bir akrabalıktı. (Amber, Caypûr'un hemen kuzeyindedir; şehir 1727'de buraya taşındı.)", ic_not_d:"yer_id yakın kayıtlı yerleşime bağlandı; konum açıklaması okur metninde bırakıldı · LAB-3112 d’den taşındı: [Racput — Amber / Bâbürlü]",
  kaynak:"ekber-sah (TDV): \"Câypûr Racası Bhar Mel 1562'de Ekber Şah'a itaat arzederek kızını ona verdi. Böylece Racpût tesiri Bâbürlü sarayında nüfuz kazandı\"" },

{ kimlik:"m-011488","toprak":true,  taraflar:["racput","babur-imparatorlugu","guhila-mevar"], t:"1568-02-23", b:"Ekber Şah Çitor'u fethetti", tur:"savas", onem:5, dunya:2, kapsam:"dis",
  etiket:["askeri","kusatma","toprak-kayip","konu-askeri"], yer_id:"Çitor (Chittorgarh)",
  d:"Dört ay süren kuşatmanın ardından kale düştü; Ekber, direnişin sürmesini engellemek için kalenin savunucularını ve halkını kılıçtan geçirtti. Mevâr merkezini bir daha geri alamadı ve başşehrini batıdaki dağlık Udeypûr'a taşıdı.", ic_not_d:"LAB-3112 d’den taşındı: [Racput — Mevâr / Bâbürlü]",
  kaynak:"ekber-sah (TDV): fethedilen yerler arasında \"Çitor\" sayılır; tarih ve ayrıntı: Cambridge History of India, IV · ekber-sah (TDV, içerik okundu 2026-08-21) · G. N. Sharma, Mewar and the Mughal Emperors (Agra, 1962) · John F. Richards, The Mughal Empire (Cambridge UP, 1993). Sayfa verilmedi.", ic_not_gasya0101:"GASYA-0101: ikizleri m-011487, m-025307, m-011484 bu maddeye birleştirildi. Silinen metinler: m-011487 (1568-02-23): «Ekber Şah Çitor Kalesi'ni fethetti» — Dört aylık kuşatma sonunda Mevar Racputlarının merkezi Çitor'u alan Ekber, Racputlarla ilerleyen yıllarda evlilik ittifakları yoluyla kalıcı bir uzlaşma kuracak, birçok Racput beyini imparatorluk hizmetine (mansabdâr) alacaktı. | m-025307 (1568-01-01): «Ekber Çitor'u kuşatıp aldı, Racput direnişinin merkezi kırıldı» | m-011484 (1568-01-01): «Ekber Çitor'u kuşatıp aldı - Mevar Udaipur'a taşındı» — Babürlü Ekber'in 1567-1568 kuşatmasıyla Çitor düştü; Mevar Ranası II. Udai Singh dağlara çekildi ve yeni başkent Udaipur'u kurdu." },

{ kimlik:"m-011358","toprak":false,  taraflar:["racput"], t:"1559-01-01", b:"Rânâ Udey Singh Udeypûr'u kurdu", tur:"kurulus", onem:4, dunya:1, kapsam:"ic",
  etiket:["sehircilik","baskent","konu-siyasi","konu-idari","konu-imar"], yer_id:"Udeypûr (Udaipur)",
  d:"Çitor'un savunulamayacağını gören rânâ, Aravalli dağlarının içinde göl kenarında yeni bir başşehir kurdu. Coğrafyayı savunma stratejisine çeviren bu tercih, Mevâr'ın Bâbürlü baskısı altında varlığını sürdürmesini sağladı.", ic_not_d:"LAB-3112 d’den taşındı: [Racput — Mevâr]",
  kaynak:"Imperial Gazetteer of India (1908 Oxford baskısı) c.24 (Udaipur State, History) s.89: \"Udai Singh (1537-72). He founded Udaipur city in 1559\"; archive.org/details/imperialgazettee24grea" },

{ kimlik:"m-011605", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] TARİH (30.12.2026 HAVVA, ay düzeyi): G.N. Sharma, Mewar and the Mughal Emperors (1954); HCIP VII: Haziran 1576","toprak":false,  taraflar:["racput","babur-imparatorlugu"], t:"1576-06-01", ic_not_t:"[yalnız yıl teyitli; gün teyitsiz] C. Talbot, The Last Hindu Emperor (CUP 2015) böl.5; JESHO 55 (2012): 1576 — yalnız yıl; eski gün 06-18 okunmadı (KASA SALI kuyruğu, teyit kampanyası kuralı, KASA 4 Kasım 2026)", b:"Haldigâtî Muharebesi: Mahârânâ Pratap ile Bâbürlü ordusu çarpıştı", tur:"savas", onem:5, dunya:3, kapsam:"dis",
  etiket:["askeri","direnis","konu-askeri","konu-isyan"], yer_id:"Udeypûr (Udaipur)",
  d:"Ekber'in Racput kumandanı Man Singh'in yönettiği ordu ile Mahârânâ Pratap'ın kuvvetleri dar bir dağ geçidinde karşılaştı. Muharebe Bâbürlü lehine bitse de Pratap ele geçirilemedi ve dağlarda yirmi yıl süren bir gerilla direnişi başlattı — Racputların Racputlarla savaştığı bu meydan, imparatorluğun hem gücünün hem çelişkisinin resmidir. (Haldigâtî geçidi Udeypûr'un kuzeyindedir.)", ic_not_d:"yer_id yakın kayıtlı yerleşime bağlandı; konum açıklaması okur metninde bırakıldı · LAB-3112 d’den taşındı: [Racput — Mevâr / Bâbürlü]",
  kaynak:"Imperial Gazetteer of India (1908 Oxford baskısı) c.24 s.90: \"suffered a severe defeat at Haldighat in 1576\"; Tod, Annals and Antiquities of Rajasthan (Bundi bölümü): S.1632 = 1576 \"Rana Pertap fought the battle of Huldighat against Sultan Selim\" · TARİH: G.N. Sharma, Mewar and the Mughal Emperors (1954); HCIP VII: Haziran 1576" },

{ kimlik:"m-011899","toprak":false,  taraflar:["racput"], t:"1597-01-19", b:"Mahârânâ Pratap öldü", tur:"olum", onem:5, dunya:2, kapsam:"ic",
  etiket:["olum","hukumdar","konu-kisiler","konu-hanedan"], yer_id:"Udeypûr (Udaipur)",
  d:"Ömrünü Bâbürlü tâbiiyetini reddederek geçiren rânâ, ölümünden önce Çitor dışındaki toprakların çoğunu geri almıştı. Boyun eğmeyi reddeden hükümdar imgesi, Racput hâfızasında bir ölçüt hâline geldi.", ic_not_d:"LAB-3112 d’den taşındı: [Racput — Mevâr]",
  kaynak:"Imperial Gazetteer of India (1908 Oxford baskısı) c.24 s.90: \"Pratap Singh I (1572-97)\"" },

{ kimlik:"m-012027","toprak":false,  taraflar:["racput"], t:"1605-01-01", b:"Çâvend'de Râgamâlâ dizisi resmedildi; Mevâr minyatür ekolü doğdu", tur:"kultur", onem:4, dunya:2, kapsam:"ic",
  etiket:["kultur","minyatur","konu-kisiler","konu-sanat","konu-kultur"], yer_id:"Udeypûr (Udaipur)",
  d:"Ressam Nisârüddin'in Çâvend'de tamamladığı Râgamâlâ albümü, tarihi kesin olarak bilinen ilk Racput minyatür dizisidir. Bâbürlü sarayının İran etkisindeki üslûbundan ayrı, parlak renkli ve halk anlatısına yakın bir resim dili burada kuruldu. (Çâvend, Udeypûr yakınlarındaki geçici başşehirdir.)", ic_not_d:"yer_id yakın kayıtlı yerleşime bağlandı; konum açıklaması okur metninde bırakıldı · LAB-3112 d’den taşındı: [Racput — Mevâr]",
  kaynak:"Kumar Sangram Singh, Mewar Painting (Nawalgarh; archive.org mewarpainting250215std tam metin): 'Amar Singh (1597-1620)... a set of Raga-Mala painted at Chavanda in 1605... executed by Nirsaradi'; Moti Chandra'dan: 'The beginning of the Mewar school, at least as seen in 1605...'" },

{ kimlik:"m-012142","toprak":true,  taraflar:["racput","babur-imparatorlugu","guhila-mevar"], t:"1615-02-05", b:"Mevâr, Cihangir'le antlaşma yaparak Bâbürlü üstünlüğünü kabul etti", tur:"antlasma", onem:5, dunya:3, kapsam:"dis",
  etiket:["antlasma","tabiiyet","konu-siyasi","konu-diplomasi"], yer_id:"Udeypûr (Udaipur)",
  d:"Şehzade Hurrem'in (Şah Cihan) yürüttüğü sefer sonunda Rânâ Amar Singh anlaşmaya oturdu. Mevâr, Racput devletleri arasında en son boyun eğen oldu; buna karşılık rânâ'nın bizzat saraya gitmemesi ve kız vermemesi kabul edildi — teslimiyet, şartları pazarlık edilmiş bir teslimiyetti.", ic_not_d:"LAB-3112 d’den taşındı: [Racput — Mevâr / Bâbürlü]",
  kaynak:"sah-cihan (TDV): \"Bâbürlü ordusunda ilk önemli faaliyeti 1024'te (1615) Racpûtlar'a karşı başarıyla tamamladığı Mevar seferidir\" · Sharma, Mewar and the Mughal Emperors (1962) · Richards, The Mughal Empire (1993). Sayfa verilmedi.", ic_not_gasya0101:"GASYA-0101: ikizleri m-025517, m-012140 bu maddeye birleştirildi. Silinen metinler: m-025517 (1615-01-01): «Mevar, Bâbürlülerle uzlaşarak özerkliğini koruyan bir düzene geçti» | m-012140 (1615-01-01): «Mevar-Babürlü antlaşması - Amar Singh Cihangir'in üstünlüğünü kabul etti» — Uzun süren Babürlü baskısından sonra Rana Amar Singh barış yaptı; Çitor Mevar'a iade edildi, Rana'nın sarayda bulunması şartı kaldırıldı.", yer:"Udeypûr (Udaipur) · Çitor (Chittorgarh)" },

{ kimlik:"m-012613","toprak":false,  taraflar:["racput","babur-imparatorlugu"], t:"1659-03-23", b:"Dârâ Şükûh, Ecmîr yakınlarındaki Deorâî'de bozguna uğradı", tur:"savas", onem:4, dunya:3, kapsam:"dis",
  etiket:["askeri","taht-kavgasi","konu-askeri","konu-hanedan"], yer_id:"Ecmîr (Ajmer)",
  d:"Racput desteğine güvenen şehzade, Evrengzîb karşısında üç gün süren savaşı kaybetti. Racput devletlerinin taht kavgasında seçtiği taraf, sonraki yirmi yılın Bâbürlü-Racput ilişkisini belirledi.", ic_not_d:"LAB-3112 d’den taşındı: [Racput / Bâbürlü]",
  kaynak:"evrengzib (TDV): \"Dârâ Şükûh'u da Ecmîr yakınlarında üç gün süren savaşta bozguna uğrattı (23 Mart 1659)\"" },

{ "ic_not": "IKIZ-ASYA-0101: birleştirilen m-012793 (kronoloji_hindistan.js, t 1679-04-02, b «Evrengzîb gayrimüslimlerden cizyeyi yeniden koydu») notları: ic_not_d: LAB-3112 d’den taşındı: [Bâbürlü]", kimlik:"m-012794","toprak":false,  odak_yer:["Delhi","Agra"], taraflar:["babur-imparatorlugu","racput"], t:"1679-04-02", b:"Evrengzîb cizyeyi yeniden koydu", tur:"idari", onem:5, dunya:2, kapsam:"dis",
  etiket:["vergi","din","kriz","konu-siyasi","konu-idari","konu-ekonomi","konu-din","reform","konu-islahat"], yer_id:"", odak_kimlik:["babur-imparatorlugu"],
  d:"Ekber'in 1564'te kaldırdığı gayri müslim vergisini Evrengzîb şer'î hukuka bağlılığın gereği olarak yeniden koydu. Karar Racput devletleriyle imparatorluk arasındaki uzlaşmanın temelini sarstı, Racput ve Maratha direnişini güçlendirdi. Vergi bir maliye kararıydı; sonucu ise imparatorluğun en sadık askerî ortağını kaybetmesi oldu.", ic_not_d:"LAB-3112 d’den taşındı: [Bâbürlü / Racput]",
  kaynak:"evrengzib (TDV) — Racpûtlar'ın destek çekmesi ve isyanlar bölümü; tarih için Cambridge History of India, IV · evrengzib (TDV, içerik okundu 2026-08-21)" },

{ kimlik:"m-012790","toprak":true,  taraflar:["racput","babur-imparatorlugu"], t:"1679-01-01", b:"Mârvâr'ın ilhakı üzerine Bâbürlü-Racput Savaşı başladı", tur:"savas", onem:5, dunya:3, kapsam:"dis",
  etiket:["askeri","isyan","konu-askeri","konu-isyan"], yer_id:"Codhpûr (Jodhpur)",
  d:"Mahârâca Cesvent Singh'in 1678'de ölümünün ardından Evrengzîb Codhpûr'u doğrudan idareye bağlamak isteyince Rathorlar ayaklandı; Mevâr da onlara katıldı. Bir asırlık ittifak, tek bir veraset müdahalesiyle savaşa döndü.", ic_not_d:"LAB-3112 d’den taşındı: [Racput — Mârvâr / Bâbürlü]",
  kaynak:"evrengzib (TDV): \"1678 yılında Mârvârlı Maharaca Cesvent Singh'in ölümünden sonra Bâbürlü-Racpût ilişkileri bozuldu ve taraflar arasında savaş başladı\"" },

{ kimlik:"m-012810","toprak":false,  taraflar:["racput","babur-imparatorlugu"], t:"1681-01-01", b:"Evrengzîb, Rânâ Râc Singh'le barış antlaşması imzaladı", tur:"antlasma", onem:4, dunya:2, kapsam:"dis",
  etiket:["antlasma","baris","konu-diplomasi"], yer_id:"Ecmîr (Ajmer)",
  d:"Oğlu Ekber'in isyanı üzerine cepheyi kapatmak zorunda kalan padişah Mevâr'la anlaştı; Mârvâr'ın direnişi ise yıllarca sürdü. İmparatorluk aynı anda Dekken'de, Racputana'da ve kendi hânedanı içinde savaşıyordu.", ic_not_d:"LAB-3112 d’den taşındı: [Racput — Mevâr / Bâbürlü]",
  kaynak:"evrengzib (TDV): \"Evrengzîb Ecmîr'de ordugâh kurup savaşı yakından takip ettiği sırada oğlu Ekber Şah'ın isyan etmesi üzerine Rânâ Rac Singh'le barış antlaşması yaptı (1681)\"" },

{ kimlik:"m-013131","toprak":true,  taraflar:["racput"], t:"1707-03-03", b:"Acît Singh Codhpûr'u geri aldı", tur:"toprak-kazanc", onem:4, dunya:2, kapsam:"ic",
  etiket:["toprak-kazanc","bagimsizlik","konu-askeri","konu-siyasi"], yer_id:"Codhpûr (Jodhpur)",
  d:"Evrengzîb'in ölümüyle Mârvâr, otuz yıl süren Bâbürlü işgalinden kurtuldu. Racput devletleri bundan sonra imparatorluğun tâbisi değil, taht kavgalarında taraf tutan bağımsız güçler gibi davrandı.", ic_not_d:"LAB-3112 d’den taşındı: [Racput — Mârvâr]",
  kaynak:"Imperial Gazetteer of India (1908 Oxford baskısı) c.14 (Jodhpur State, History): \"On Aurangzeb's death in 1707 Ajit Singh proceeded to Jodhpur... recovered his capital\"; archive.org/details/imperialgazettee14grea", ic_not_t:"GASYA-0101: madde haritadaki kırılma gününe (Evrengzîb'in ölümü, 3 Mart 1707) alındı; CHI IV s. 320-321 ölüm haberi üzerine Codhpûr'u geri aldığını yazar, gün vermez.", kesinlik:"yil", gun:"1707 (yıl)", ic_not:"GASYA-0101: Imperial Gazetteer of India XIV (1908), «Jodhpur State»: Acît Singh Evrengzîb'in 1707'deki ölümü üzerine başkenti geri aldı; yazılı gün ölüm günüdür (3 Mart 1707), alınış günü okunmadı · [yalnız yıl teyitli; gün teyitsiz]" },

{ kimlik:"m-013141","toprak":false,  taraflar:["racput"], t:"1708-01-01", b:"Mevâr, Mârvâr ve Amber üçlü Racput ittifakını kurdu", tur:"ittifak", onem:4, dunya:2, kapsam:"ic",
  etiket:["ittifak","siyaset","konu-siyasi","konu-diplomasi"], yer_id:"Udeypûr (Udaipur)",
  d:"Debâri'de bir araya gelen üç hânedan, Bâbürlü müdahalesine karşı ortak hareket etmeye ve birbirlerine kız vermeye karar verdi. İttifak kısa ömürlü oldu — ortak düşman kalkınca aralarındaki veraset çekişmeleri geri döndü.", ic_not_d:"LAB-3112 d’den taşındı: [Racput]",
  kaynak:"Imperial Gazetteer of India (1908 Oxford baskısı) c.14 (Jodhpur State): \"In the following year [1708] he became a party to the triple alliance with Udaipur and Jaipur\"; Sambhar muharebesi 1709" },

{ kimlik:"m-013361","toprak":false,  taraflar:["racput"], t:"1724-01-01", b:"Savâî Cey Singh II Delhi'de ilk rasathanesini kurdu", tur:"bilim", onem:4, dunya:2, kapsam:"dis",
  etiket:["astronomi","bilim","imar","konu-bilim","konu-imar"], yer_id:"Delhi",
  d:"Amber racası, Bâbürlü padişahı Muhammed Şah'ın izniyle taş ve kireçten dev astronomi aletleri kurdurdu. Yantra Mantra adı verilen bu yapılar, teleskop çağının eşiğinde çıplak gözle ulaşılabilecek en yüksek hassasiyeti hedefliyordu.", ic_not_d:"LAB-3112 d’den taşındı: [Racput — Amber]",
  kaynak:"G. R. Kaye, The Astronomical Observatories of Jai Singh (Calcutta 1918; archive.org in.ernet.dli.2015.70372 tam metin), Delhi Rasathanesi bölümü (par. 42 'History')" },

{ kimlik:"m-013401","toprak":false,  taraflar:["racput"], t:"1727-11-29", ic_not_t:"A. Johnson-Roehr, JSAH 72/1 (2013) s.33: 'foundation ceremony … on 29 November 1727 (Pausa Vadi 1, VS 1784)'; aynı makale dn.25 tithi'yi 28 Kasım çevirir, Bhojanasāra 13 Aralık der. (KASA SALI kuyruğu L2-64; KASA PAZAR 4 Kasım 2026)", b:"Caypûr şehri kuruldu", tur:"sehircilik", onem:5, dunya:3, kapsam:"ic",
  etiket:["sehircilik","baskent","mimari","imar","konu-idari","konu-imar"], yer_id:"Caypûr (Jaipur)",
  d:"Cey Singh II, dar bir dağ vadisindeki Amber'i bırakıp ovada ızgara planlı, dokuz bloklu yeni bir başşehir kurdurdu. Hint mimarî geleneğiyle geometrik şehir planlamasını birleştiren Caypûr, çağının en bilinçli tasarlanmış şehirlerinden biridir.", ic_not_d:"LAB-3112 d’den taşındı: [Racput — Amber]",
  kaynak:"Jadunath Sarkar, A History of Jaipur (archive.org a-history-of-jaipur-jadunath-sarkar tam metin), Jaipur şehrinin kuruluşu bölümü: sankalpa (kuruluş ayini) 18 Kasım 1727 (Or. 1271, J.R. No.101 belgelerine atıf); Jai Niwas sarayının temeli 1725; ayrıca Kaye, a.g.e.: 'Jaipur about 1728'" },

{ kimlik:"m-013434", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] J. Tod, Annals and Antiquities of Rajasthan, c. III (ed. W. Crooke, 1920), https://archive.org/details/annalsantiquitie03todj (19.12.2026 okundu). Kaynağın verdiği: Tod'un dipnotu Cey Singh'in tablolarını 1728'de bitirdiğini yazar; madde 1732 [tarih çelişkili; atlas günü değiştirilmedi, bkz. CELISKI-DEFTERI]","toprak":false,  taraflar:["racput"], t:"1732-01-01", b:"Zîc-i Muhammed Şâhî tamamlandı", tur:"bilim", onem:4, dunya:3, kapsam:"ic",
  etiket:["astronomi","bilim","kitap","konu-bilim","konu-kultur"], yer_id:"Caypûr (Jaipur)",
  d:"Cey Singh'in rasathanelerinde yapılan ölçümlerle hazırlanan yıldız cetveli, Uluğ Bey'in zîcinin Hindistan'daki devamı sayılır. Cizvit misyonerler aracılığıyla Avrupa astronomi eserlerini de inceleyen raca, Hint, İslâm ve Avrupa geleneklerini tek bir çalışmada buluşturdu.", ic_not_d:"LAB-3112 d’den taşındı: [Racput — Amber]",
  kaynak:"J. Tod, Annals and Antiquities of Rajasthan, c. III (ed. W. Crooke, 1920), https://archive.org/details/annalsantiquitie03todj (19.12.2026 okundu). Kaynağın verdiği: Tod'un dipnotu Cey Singh'in tablolarını 1728'de bitirdiğini yazar; madde 1732 [tarih çelişkili]" },

{ kimlik:"m-013456","toprak":false,  taraflar:["racput"], t:"1734-07-17", b:"Hurda Konferansı: Racput devletleri Maratha baskısına karşı birleşme kararı aldı", tur:"diplomasi", onem:4, dunya:2, kapsam:"ic",
  etiket:["ittifak","diplomasi","konu-diplomasi"], yer_id:"Ecmîr (Ajmer)",
  d:"Maratha akınlarının Racputana'ya yayılması üzerine bütün racalar bir araya geldi ve ortak savunma sözü verdi. Karar kâğıt üstünde kaldı; birkaç yıl içinde devletler ayrı ayrı Marathalarla anlaşmayı tercih etti. (Hurda, Ecmîr'in güneyindedir.)", ic_not_d:"yer_id yakın kayıtlı yerleşime bağlandı; konum açıklaması okur metninde bırakıldı · LAB-3112 d’den taşındı: [Racput]",
  kaynak:"bulunamadı — dayanak: Satish Chandra, Parties and Politics at the Mughal Court; Cambridge History of India, IV; 19.12.2026: EB1911'de arandı, tarih bulunamadı" },

{ kimlik:"m-014822","toprak":true,  taraflar:["racput"], t:"1818-01-13", b:"Mevâr İngilizler'le tâbilik antlaşması imzaladı", tur:"antlasma", onem:5, dunya:3, kapsam:"dis",
  etiket:["antlasma","tabiiyet","somurge","konu-siyasi","konu-diplomasi"], yer_id:"Udeypûr (Udaipur)",
  d:"Maratha ve Pindârî yağmalarından bunalan Mevâr, dış siyasetini Doğu Hindistan Şirketi'ne devretti ve koruma karşılığında vergi ödemeyi kabul etti. Aynı yıl içinde Mârvâr, Bîkâner, Caypûr ve Caysalmer de benzer antlaşmalar imzaladı; Racputana bir bütün olarak İngiliz himayesine girdi.", ic_not_d:"LAB-3112 d’den taşındı: [Racput — Mevâr]",
  kaynak:"C. U. Aitchison, A Collection of Treaties, Engagements and Sanads III (Rajputana; archive.org india.history.resource.84884, okundu), Udaipur No. I, md. 10 ve imza satırı: «Done at Delhi, this 13th day of January»", ic_not_kaynak:"(EMRELİC okuması)", kesinlik:"gun", gun:"13 Ocak 1818" },

{ kimlik:"m-015626","toprak":false,  taraflar:["racput"], t:"1857-06-01", b:"Racput devletleri Hindistan ayaklanmasında İngiliz idaresine bağlı kaldı", tur:"siyaset", onem:4, dunya:3, kapsam:"dis",
  etiket:["siyaset","isyan","konu-siyasi","konu-isyan"], yer_id:"Ecmîr (Ajmer)",
  d:"Ayaklanma Racputana'daki İngiliz garnizonlarına da sıçradı, fakat racaların hiçbiri isyana katılmadı. Bu tercih, 1858 sonrası kurulan Taç idaresinde Racput devletlerinin iç muhtariyetini korumasını sağladı — ve prensliklerin İngiliz Hindistanı'nda 1947'ye kadar sürecek yerini belirledi.", ic_not_d:"LAB-3112 d’den taşındı: [Racput]",
  kaynak:"Jadunath Sarkar, A History of Jaipur (archive.org a-history-of-jaipur-jadunath-sarkar tam metin), 'Jaipur during the Mutiny' bölümü: Sir George Lawrence'tan alıntı (Mayıs 1857-Şubat 1859 arasında Racputana'nın 19 devletinden hiçbiri sadakatten sapmadı)" },

// ═══════════════════════════════════════════════════════════════════════════
// LADAKH — Namgyal hânedanı
// künye: ladak  ·  1281-01-01 → 1834-01-01  ·  553 yıl
// ═══════════════════════════════════════════════════════════════════════════

{ kimlik:"m-007655","toprak":false,  taraflar:["ladak"], t:"1281-01-01", b:"Ladakh, Maryul krallığı olarak Batı Tibet hânedanının elindeydi", tur:"kurulus", onem:3, dunya:1, kapsam:"ic",
  etiket:["hanedan","siyaset","konu-siyasi","konu-hanedan"], yer_id:"Leh (Ladakh)",
  d:"İndus'un yukarı vadisindeki krallık, Tibet İmparatorluğu'nun dağılmasından sonra kurulan Batı Tibet hânedanlarının bir koluydu. Budist manastır düzeni ve Tibet dili, bölgeyi Hindistan'dan çok Lhasa'ya bağlıyordu.", ic_not_d:"LAB-3112 d’den taşındı: [Ladakh — Maryul]",
  kaynak:"L. Petech, The Kingdom of Ladakh c. 950-1842 A.D. (Roma 1977; archive.org dli.pahar.3498 tam metin), I-III. bölüm (s.21-22): 13.-14. yy Ladakh'ı karanlık dönem; Moğol idaresi dışı; sKyid-lde Nyi-ma-mgon soyu (Batı Tibet hânedanı)" },

{ kimlik:"m-009818","toprak":true,  taraflar:["ladak"], t:"1460-01-01", b:"Lhaçen Bhagan Namgyal hânedanını kurdu", tur:"kurulus", onem:5, dunya:1, kapsam:"ic",
  etiket:["kurulus","hanedan","konu-siyasi","konu-hanedan"], yer_id:"Leh (Ladakh)",
  d:"Basgo ve Şey beylikleri arasında bölünmüş ülkeyi birleştiren Bhagan, 'zafer' anlamına gelen Namgyal adını hânedan adı yaptı. Bu hânedan, dört asır boyunca Ladakh'ı yönetecek ve Orta Asya'nın en yüksek irtifadaki devletini ayakta tutacaktı.", ic_not_d:"LAB-3112 d’den taşındı: [Ladakh — Namgyal]",
  kaynak:"L. Petech, The Kingdom of Ladakh c. 950-1842 A.D. (Roma 1977; archive.org dli.pahar.3498 tam metin), IV. bölüm (s.24-26, 28)", ic_not_gasya0101:"GASYA-0101: ikizleri m-024619 bu maddeye birleştirildi. Silinen metinler: m-024619 (1460-01-01): «Bhagan, Leh halkıyla ittifak kurup Maryul kralı Lodrö Chokden'i tahttan indirerek 'Namgyal' (muzaffer) soyadını aldı ve hanedanı kurdu»" },

{ kimlik:"m-010899","toprak":false,  taraflar:["ladak"], t:"1532-01-01", b:"Mirza Haydar Duglat'ın seferi Ladakh'ı yağmaladı", tur:"savas", onem:4, dunya:2, kapsam:"dis",
  etiket:["askeri","akin","konu-askeri"], yer_id:"Leh (Ladakh)",
  d:"Kâşgar'dan gelen Duglat kuvvetleri İndus vadisine girip manastırları yağmaladı ve Tibet'e doğru ilerlemeye çalıştı; seferi durduran şey direnişten çok irtifa ve kış oldu. Târîh-i Reşîdî'nin bu bölümü, Ladakh hakkındaki en erken müslüman gözlemidir.", ic_not_d:"LAB-3112 d’den taşındı: [Ladakh — Namgyal]",
  kaynak:"L. Petech, The Kingdom of Ladakh c. 950-1842 A.D. (Roma 1977; archive.org dli.pahar.3498 tam metin), s.26-28 (Mirza Haidar Duglat'ın hatıraları, Târîh-i Reşîdî)" },

{ kimlik:"m-011945","toprak":false,  taraflar:["ladak"], t:"1600-01-01", b:"Skardu emîri Ali Mîr Şîr Han Ladakh'ı yendi; Camyang Namgyal esir düştü", tur:"savas", onem:4, dunya:2, kapsam:"dis",
  etiket:["askeri","yenilgi","evlilik","konu-askeri","konu-hanedan"], yer_id:"", odak_yer:["Leh (Ladakh)"],
  d:"Baltistan'ın müslüman emîri Ladakh'ı istilâ etti; barış, kralın emîrin kızı Gyal Hatun ile evlenmesiyle kuruldu. Bu evlilikten doğan Senge Namgyal, hem Budist bir kralın oğlu hem müslüman bir emîrin torunuydu — ve Ladakh'ın en büyük hükümdarı olacaktı.", ic_not_d:"yer_id boş: Skardu atlasın kayıtlarında yok. · LAB-3112 d’den taşındı: [Ladakh — Namgyal]",
  kaynak:"L. Petech, The Kingdom of Ladakh c. 950-1842 A.D. (Roma 1977; archive.org dli.pahar.3498 tam metin), V. bölüm (s.32-34, 50): Ali Mir (Skardu dmag-dpon) 'Jam-dbyans-rnam-rgyal'ı yendi ve esir aldı" },

{ kimlik:"m-012150","toprak":false,  taraflar:["ladak"], t:"1616-01-01", b:"Senge Namgyal tahta çıktı", tur:"hukumdar", onem:5, dunya:2, kapsam:"ic",
  etiket:["hukumdar","mimari","imar","konu-hanedan","konu-imar"], yer_id:"Leh (Ladakh)",
  d:"'Aslan Kral' lakabıyla anılan hükümdar, Leh'i başşehir yapıp dokuz katlı sarayını inşa ettirdi, Hemis ve Hanle manastırlarını kurdu ve krallığı Batı Tibet'e kadar genişletti. Ladakh'ın siyasî ve mimarî zirvesi onun saltanatıdır.", ic_not_d:"LAB-3112 d’den taşındı: [Ladakh — Namgyal]",
  kaynak:"L. Petech, The Kingdom of Ladakh c. 950-1842 A.D. (Roma 1977; archive.org dli.pahar.3498 tam metin), V. bölüm (s.34-36): Jam-dbyans'ın 1616 civarı ölümü; Seng-ge-rnam-rgyal 26 yıl sonra 1642'de öldü" },

{ kimlik:"m-012277","toprak":false,  taraflar:["ladak"], t:"1630-01-01", b:"Hemis Manastırı kuruldu", tur:"din", onem:4, dunya:1, kapsam:"ic",
  etiket:["din","mimari","manastir","imar","konu-din","konu-imar"], yer_id:"Leh (Ladakh)",
  d:"Senge Namgyal'in Drukpa Kagyü tarikatına vakfettiği manastır, Ladakh'ın en büyük ve en zengin dinî kurumu oldu. Manastırlara toprak bağışlamak Ladakh'ta hem bir ibadet hem de bir devlet idaresi biçimiydi: vadi vadi örgütlenen manastırlar, kralın taşradaki gözüydü.", ic_not_d:"LAB-3112 d’den taşındı: [Ladakh — Namgyal]",
  kaynak:"L. Petech, The Kingdom of Ladakh c. 950-1842 A.D. (Roma 1977; archive.org dli.pahar.3498 tam metin), VI. bölüm (s.59-62, He-mis): sTag-ts'an-ras-pa ve Hemis kuruluşu" },

{ kimlik:"m-012390","toprak":false,  taraflar:["ladak","babur-imparatorlugu"], t:"1639-08-25", b:"Bâbürlü birliği Ladakh kralı Senge Namgyal'ı yendi", tur:"savas", onem:4, dunya:2, kapsam:"dis",
  etiket:["askeri","tabiiyet","konu-askeri","konu-siyasi"], yer_id:"Leh (Ladakh)",
  d:"Keşmir valisinin gönderdiği Hüseyin Beg komutasındaki birlik, Karpi yakınlarında Ladakh kralı Senge Namgyal'ın kuvvetleriyle karşılaştı. Kral yenilince vergi vaat etti, ama vergi hiç ödenmedi ve Ladakh bağımsız kaldı. Cami yaptırma, hutbe okutma ve sikke bastırma sözü sonradan, Evrengzîb devrinde verildi.", ic_not_d:"LAB-3112 d’den taşındı: [Ladakh — Namgyal / Bâbürlü] · LAB2-3112 düzeltme: önceki «Şah Cihan'ın Keşmir valisi dağ geçitlerini aşarak Ladakh'ı vergiye bağladı; kral, Leh'te bir cami yaptırmayı ve Bâbürlü adına sikke bastırmayı kabul etti. Himalaya'nın kuzey yüzü ilk defa bir Hint imparatorluğunun nüfuz alanına gir»; dayanak: t notunda",
  kaynak:"L. Petech, The Kingdom of Ladakh c. 950-1842 A.D. (Roma 1977), s. 50-51", ic_not_t:"LAB2-3112: t 1639-01-01 → 1639-08-25; dayanak: Tek kaynak: Petech 1977 (Lahori'nin Bâdşâhnâme'sine dayanarak): sefer 14 Safer 1049 / 16 Haziran 1639'da çıktı, mK'ar-bu çarpışması 24 Rebîülâhir / 25 Ağustos 1639; Senge Namgyal yalnız vergi vaat etti, ödemedi. Cami/hutbe/sikke şartı 1663'te Evrengzîb'e gelen elçilikte söz verildi; uzlaşma haberi saraya 19 Aralık 1665 (N.S.) ulaştı (Petech). Komutan Zafer Han değil Hüseyin Beg (vali Ali Merdan Han).", ic_not_b:"LAB2-3112 düzeltme: önceki «Keşmir valisi Zafer Han'ın seferi Ladakh'ı Bâbürlü tâbiiyetine soktu»; dayanak: t notunda", ic_not_kaynak:"LAB2-3112: önceki kaynak alanı: kesmir (TDV) — Bâbürlü Keşmir idaresi; ayrıntı: L. Petech, The Kingdom of Ladakh" },

{ kimlik:"m-012791","toprak":false,  taraflar:["ladak"], t:"1679-01-01", b:"Tibet-Ladakh-Bâbürlü Savaşı başladı", tur:"savas", onem:5, dunya:3, kapsam:"dis",
  etiket:["askeri","din","ittifak","konu-askeri","konu-diplomasi","konu-din"], yer_id:"Leh (Ladakh)",
  d:"Ladakh'ın Bhutan yanlısı Drukpa tarikatını desteklemesi, Lhasa'daki Gelugpa hükûmetini harekete geçirdi ve Tibet-Moğol ordusu Ladakh'a girdi. Bir mezhep çekişmesinden doğan savaş, üç devleti — Ladakh, Tibet ve Bâbürlü Keşmir'ini — aynı cepheye taşıdı.", ic_not_d:"LAB-3112 d’den taşındı: [Ladakh — Namgyal]",
  kaynak:"L. Petech, The Kingdom of Ladakh c. 950-1842 A.D. (Roma 1977; archive.org dli.pahar.3498 tam metin), VII. bölüm (s.69-72): Tibet-Moğol seferi emri 7 Temmuz 1679; Ra-la mK'ar-dmar savaşı sonbahar 1679", ic_not_gasya0101:"GASYA-0101: ikizleri m-025883 bu maddeye birleştirildi. Silinen metinler: m-025883 (1681-01-01): «Tibet-Ladakh-Moğol savaşı başladı, krallık Bâbürlü yardımıyla ayakta kaldı»" },

{ kimlik:"m-012822","toprak":false,  taraflar:["ladak","babur-imparatorlugu"], t:"1683-01-01", b:"Bâbürlü yardımı Basgo kuşatmasını kaldırdı", tur:"savas", onem:4, dunya:2, kapsam:"dis",
  etiket:["askeri","ittifak","konu-askeri","konu-diplomasi"], yer_id:"Leh (Ladakh)",
  d:"Üç yıl kuşatılan Basgo Kalesi, Keşmir'den gelen Bâbürlü kuvvetleriyle kurtarıldı. Yardımın bedeli ağırdı: Ladakh, Leh'te cuma camii yaptırmayı, Bâbürlü sikkesi kullanmayı ve Keşmir'e yıllık vergi ödemeyi kabul etti. (Basgo, Leh'in batısındadır.)", ic_not_d:"yer_id yakın kayıtlı yerleşime bağlandı; konum açıklaması okur metninde bırakıldı · LAB-3112 d’den taşındı: [Ladakh — Namgyal / Bâbürlü]",
  kaynak:"L. Petech, The Kingdom of Ladakh c. 950-1842 A.D. (Roma 1977; archive.org dli.pahar.3498 tam metin), VII. bölüm (s.74-76): Basgo kuşatması, Fidai Han komutasında Babür müdahalesi (Keşmir valisi İbrahim Han 1678-85)" },

{ kimlik:"m-012843","toprak":true,  taraflar:["ladak"], t:"1684-01-01", b:"Tingmosgang Antlaşması Ladakh-Tibet sınırını çizdi", tur:"antlasma", onem:5, dunya:3, kapsam:"dis",
  etiket:["antlasma","sinir","ticaret","konu-idari","konu-diplomasi","konu-ekonomi"], yer_id:"Leh (Ladakh)",
  d:"Antlaşma Ladakh'ın batı sınırını Lhari akarsuyunda sabitledi, Batı Tibet'i Lhasa'ya bıraktı ve Ladakh'ın Lhasa'ya üç yılda bir hediye göndermesini şart koştu. Yün ticareti tekeli de düzenlendi; bu metin, XX. yüzyıla kadar bölgedeki sınır tartışmalarının dayanağı oldu.", ic_not_d:"LAB-3112 d’den taşındı: [Ladakh — Namgyal]",
  kaynak:"L. Petech, The Kingdom of Ladakh c. 950-1842 A.D. (Roma 1977; archive.org dli.pahar.3498 tam metin), VII. bölüm (s.76-80): Tibet-Ladakh antlaşması 1684 baharında; 6. 'Brug-c'en'in Ladakh misyonu", ic_not_gasya0101:"GASYA-0101: ikizleri m-025900 bu maddeye birleştirildi. Silinen metinler: m-025900 (1684-01-01): «Savaş, Tingmosgang (Temisgam) Antlaşması ile sona erdi: sınır Demchok'a çekildi, Ladakh'a pashmina tekeli verildi, karşılığında Lhasa'ya üç yılda bir haraç ve Tibet Budizmi'ni koruma yükümlülüğü getirildi»" },

{ kimlik:"m-015190","toprak":true,  taraflar:["ladak"], t:"1834-01-01", b:"Zorâver Singh'in Dogra ordusu Ladakh'ı fethetti", tur:"isgal", onem:5, dunya:3, kapsam:"dis",
  etiket:["isgal","son","toprak-kayip","konu-askeri","konu-siyasi"], yer_id:"Leh (Ladakh)",
  d:"Cammû racası Gulâb Singh'in kumandanı, kış şartlarında dağ geçitlerini aşarak Ladakh'a girdi ve Namgyal hânedanının bağımsızlığına son verdi. Krallık Cammû'ya bağlandı; 1846'da kurulacak Cammû-Keşmir prensliğinin en büyük parçası bu fetihle elde edildi.", ic_not_d:"LAB-3112 d’den taşındı: [Ladakh — Namgyal]",
  kaynak:"L. Petech, The Kingdom of Ladakh c. 950-1842 A.D. (Roma 1977; archive.org dli.pahar.3498 tam metin), IX. bölüm (s.139-146): Zorawar Singh Ladakh seferi (Temmuz 1834'te Kaştvar'dan yürüdü)", ic_not_gasya0101:"GASYA-0101: m-027314 (1834-01-01) da birleştirildi: «Zorâver Singh'in Dogra seferi krallığı sona erdirdi»" },

// ═══════════════════════════════════════════════════════════════════════════
// TRAVANKUR — Venâd → Travankur Krallığı
// künye: travankur  ·  1281-01-01 → 1923-10-29  ·  642 yıl
// ═══════════════════════════════════════════════════════════════════════════

{ kimlik:"m-007858","toprak":false,  taraflar:["travankur"], t:"1299-01-01", b:"Ravi Varma Kulaşekhara Venâd tahtına çıktı", tur:"hukumdar", onem:5, dunya:2, kapsam:"ic",
  etiket:["hukumdar","toprak-kazanc","konu-askeri","konu-hanedan"], yer_id:"Kolam (Quilon)",
  d:"Malabar sahilinin güney ucundaki küçük krallığın başına geçen hükümdar, Pândya ve Çola topraklarına yürüyerek Venâd'ı Güney Hindistan'ın belirleyici gücü hâline getirdi. Travankur'un hânedan çizgisi bu saltanattan başlatılır.", ic_not_d:"LAB-3112 d’den taşındı: [Travankur — Venâd]",
  kaynak:"V. Nagam Aiya, The Travancore State Manual I (Trivandrum 1906; archive.org dli.ernet.234524 tam metin), Part III-IV (Kulasekhara Perumal bölümü, sayfa kaydedilmedi): 'ruling over Kerala in 1299 A.D. with Quilon as capital'" },

{ kimlik:"m-008007","toprak":true,  odak_yer:["Trivandrum"], taraflar:["travankur"], t:"1312-01-01", b:"Ravi Varma Kulaşekhara Kançi'de imparatorluk tacını giydi", tur:"toprak-kazanc", onem:5, dunya:3, kapsam:"dis",
  etiket:["fetih","toren","konu-askeri","konu-kultur"], yer_id:"",
  d:"Pândya taht kavgasından yararlanan Venâd kralı Madurai'yi ve ardından Kançipuram'ı aldı; kendini bütün Güney Hindistan'ın hükümdarı ilân etti. Zafer kalıcı olmadı — birkaç yıl içinde Delhi Sultanlığı'nın Dekken seferleri bölgenin bütün dengelerini alt üst etti.", ic_not_d:"yer_id boş: Kançipuram atlasın yerleşim kayıtlarında yok. · LAB-3112 d’den taşındı: [Travankur — Venâd]",
  kaynak:"V. Nagam Aiya, The Travancore State Manual I (Trivandrum 1906; archive.org dli.ernet.234524 tam metin), Part III-IV (Ravi Varma Kulasekhara, sayfa kaydedilmedi): '46 yaşında, yani 1312 veya 1313'te, Vegavati kıyısında Kançipuram'da taç giydi'" },


{ kimlik:"m-012633","toprak":true,  taraflar:["travankur","portekiz","hollanda"], t:"1661-12-08", b:"Hollandalılar Kolam'ı Portekizliler'den aldı", tur:"savas", onem:4, dunya:3, kapsam:"dis",
  etiket:["deniz","somurge","ticaret","konu-askeri","konu-siyasi","konu-ekonomi"], yer_id:"Kolam (Quilon)",
  d:"Hollanda Doğu Hindistan Şirketi'nin Malabar seferi, Portekiz'in bir buçuk asırlık baharat tekelini sona erdirdi. Venâd bundan sonra Hollanda ile hem ticaret ortağı hem rakip olarak yaşamak zorunda kaldı.", ic_not_d:"LAB-3112 d’den taşındı: [Travankur — Venâd]",
  kaynak:"V. Nagam Aiya, The Travancore State Manual I (Trivandrum 1906; archive.org dli.ernet.234524 tam metin), Part IV ('Dutch' bölümü, sayfa kaydedilmedi: Van Goens Aralık 1661'de Kollam önüne geldi, Kollam'ı aldı; 1662 Ekim Kochi)", kesinlik:"ay", gun:"Aralık 1661", ic_not_t:"GASYA-0101: madde haritadaki kırılmayla aynı güne alındı; Nagam Aiya Aralık 1661 der, CHI V s. 49 donanmanın Ekim 1661'de göründüğünü yazar; 8 Aralık günü teyitsiz." },

{ kimlik:"m-013411","toprak":true,  taraflar:["travankur"], t:"1729-01-01", b:"Marthanda Varma tahta çıktı; Travankur Krallığı kuruldu", tur:"kurulus", onem:5, dunya:2, kapsam:"ic",
  etiket:["kurulus","hukumdar","reform","konu-siyasi","konu-hanedan","konu-islahat"], yer_id:"Trivandrum (Thiruvananthapuram)",
  d:"Feodal beylerin (Ettuveettil Pillamar) vesayetini kanlı biçimde kıran genç hükümdar, dağınık Venâd'ı merkezî bir krallığa dönüştürdü ve modern Travankur'un kurucusu sayıldı. Düzenli ordu, düzenli vergi ve tek merkez — üçü de onun eseridir.", ic_not_d:"LAB-3112 d’den taşındı: [Travankur]",
  kaynak:"V. Nagam Aiya, The Travancore State Manual I (Trivandrum 1906; archive.org dli.ernet.234524 tam metin), s.333 ve 'Modern History' girişi: Martanda Varma 904 M.E. (1729 A.D.) tahta çıktı; 'founder of modern Travancore'", ic_not_gasya0101:"GASYA-0101: ikizleri m-026121 bu maddeye birleştirildi. Silinen metinler: m-026121 (1729-01-01): «Marthanda Varma tahta geçip küçük beylikleri birleştirdi»" },

{ kimlik:"m-013569","toprak":false,  taraflar:["travankur","hollanda-dogu-hint"],yer_id:"Kolaçel (Colachel)",  t:"1741-08-10", b:"Kolaçel Muharebesi: Travankur, Hollanda Doğu Hindistan Şirketi'ni yendi", tur:"savas", onem:5, dunya:4, kapsam:"dis",
  etiket:["askeri","zafer","somurge","konu-askeri","konu-siyasi"],
  d:"Marthanda Varma'nın ordusu, Hollanda çıkarma kuvvetini sahilde bozguna uğrattı ve kumandan De Lannoy dahil çok sayıda esir aldı. Bir Asya devletinin bir Avrupa sömürge şirketini açık muharebede yenmesi nâdirdi; Hollanda'nın Malabar'daki yayılması bu günden sonra durdu.", ic_not_d:"yer_id: Kolaçel (Colachel) atlas noktası (KASA 09.12: birleşimde düşen boş yer_id kaldırıldı). · LAB-3112 d’den taşındı: [Travankur]",
  kaynak:"P. Shungoonny Menon, A History of Travancore (1878), https://archive.org/details/ahistorytravanc00menogoog (19.12.2026 okundu). Kaynağın verdiği: 1741 (Malabar yılı 916); gün okunmadı [yalnız yıl teyitli; gün teyitsiz]", ic_not_gasya0101:"GASYA-0101: ikizleri m-026184, m-026186 bu maddeye birleştirildi. Silinen metinler: m-026184 kaynağı: 🔴 KÜNYENİN KENDİ f:/t: GÜNÜNE DAYANILMADI — bulunamadı (TDV), standart akademik kaynak, çevrimiçi ikincil kaynaklarla ('Travancore-Dutch War') BAĞIMSIZ doğrulandı. | m-026184 (1741-01-01): «Travankur, Colachel Savaşı'nda Hollanda Doğu Hindistan Şirketi'ni kesin biçimde yendi; Hollanda'nın Güney Hindistan'daki askerî gücü fiilen sona erdi» | m-026186 (1741-08-10): «Kolaçel'de Hollanda Doğu Hindistan Şirketi kuvvetleri yenildi»" },

{ kimlik:"m-013593","toprak":false,  taraflar:["travankur"], t:"1745-01-01", b:"De Lannoy Travankur ordusunu Avrupa usulünde yeniden düzenledi", tur:"askeri", onem:4, dunya:2, kapsam:"ic",
  etiket:["askeri","reform","teknoloji","konu-askeri","konu-bilim","konu-islahat"], yer_id:"Trivandrum (Thiruvananthapuram)",
  d:"Esir düşen Hollandalı kumandan, kralın hizmetine girerek piyade talimini, topçuyu ve istihkâm yapımını Travankur ordusuna taşıdı. Yenilen tarafın subayını orduyu kurmakla görevlendirmek, XVIII. yüzyıl Hindistan'ında askerî modernleşmenin tipik yoluydu.", ic_not_d:"LAB-3112 d’den taşındı: [Travankur]",
  kaynak:"P. Shungoonny Menon, A History of Travancore (1878), https://archive.org/details/ahistorytravanc00menogoog (19.12.2026 okundu). Kaynağın verdiği: De Lannoy sepoyları Avrupa usulünde eğitti; yıl vermiyor [olay teyitli; tarih teyitsiz]" },

{ kimlik:"m-013636","toprak":true,  taraflar:["travankur"], t:"1750-01-03", b:"Trippadidânam: kral ülkeyi Padmanâbha tapınağına bağışladı", tur:"din", onem:5, dunya:2, kapsam:"ic",
  etiket:["din","hukuk","mesruiyet","konu-din","konu-hukuk"], yer_id:"Trivandrum (Thiruvananthapuram)",
  d:"Marthanda Varma krallığı resmen Padmanâbhasvâmî tapınağının tanrısına devretti ve kendisini onun 'kulu' (dâsa) sayarak yönetmeye devam etti. Egemenliği bir tanrıya bağlamak, hânedan içi taht kavgalarını meşruiyet zemininde bitiren olağan dışı bir hukukî çözümdü.", ic_not_d:"LAB-3112 d’den taşındı: [Travankur]",
  kaynak:"V. Nagam Aiya, The Travancore State Manual I (Trivandrum 1906; archive.org dli.ernet.234524 tam metin), s.362 (Dedication of Travancore to Sri Padmanabhaswamy): '5 Makaram 925 M.E. (Ocak 1750 A.D.)'" },

{ kimlik:"m-014118","toprak":false,  taraflar:["travankur","meysur"], t:"1789-12-29", b:"Tipu Sultan'ın ordusu Nedumkotta hattına saldırdı", tur:"savas", onem:5, dunya:4, kapsam:"dis",
  etiket:["askeri","savunma","konu-askeri","konu-bilim"], yer_id:"Koçin (Kochi)",
  d:"Travankur'un kuzey sınırındaki uzun toprak-sur hattına yapılan gece saldırısı püskürtüldü ve Tipu'nun kendisi yaralanarak geri çekildi. Saldırı, İngilizler'in müttefiki sayılan Travankur'a yapıldığı için Üçüncü Meysûr Savaşı'nın doğrudan sebebi oldu. (Nedumkotta hattı Koçin sınırı boyunca uzanıyordu.)", ic_not_d:"yer_id yakın kayıtlı yerleşime bağlandı; konum açıklaması okur metninde bırakıldı · LAB-3112 d’den taşındı: [Travankur / Meysûr]",
  kaynak:"meysur ilgili TDV maddesi bulunamadı; dayanak: A. Sreedhara Menon, a.g.e.; Cambridge History of India, V" },

{ kimlik:"m-014478", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] C. U. Aitchison, Treaties, Engagements and Sanads c.X (Madras), içindekiler (https://archive.org/download/in.ernet.dli.2015.206811/2015.206811.A-Collection_djvu.txt) — ««dated 12th January 1805»» (KASA SALI kuyruğu L2-84; KASA PAZAR 4 Kasım 2026)","toprak":true,  taraflar:["travankur","ingiliz-hindistani"], t:"1805-01-01", b:"Travankur İngilizler'le tâbilik antlaşması imzaladı", tur:"antlasma", onem:5, dunya:3, kapsam:"dis",
  etiket:["antlasma","tabiiyet","somurge","konu-siyasi","konu-diplomasi"], yer_id:"Trivandrum (Thiruvananthapuram)",
  d:"Yardımcı kuvvet (subsidiary alliance) düzenine bağlanan krallık, ağır bir yıllık ödeme karşılığında iç işlerinde serbest kaldı. Bağımsız dış siyaset sona erdi; Travankur, İngiliz Hindistanı'nın en büyük prensliklerinden biri olarak XX. yüzyıla girdi.", ic_not_d:"LAB-3112 d’den taşındı: [Travankur]",
  kaynak:"C. U. Aitchison, Treaties, Engagements and Sanads c.X (Madras), içindekiler (https://archive.org/download/in.ernet.dli.2015.206811/2015.206811.A-Collection_djvu.txt) — ««dated 12th January 1805»» · önceki: bulunamadı — dayanak: C. U. Aitchison, Treaties, Engagements and Sanads; Cambridge History of India, V", ic_not_kaynak:"(EMRELİC okuması)", ic_not_gasya0101:"GASYA-0101: m-026796 (1805-01-01) da birleştirildi: «Krallık İngiliz himâyesine girdi, tahtı korundu»" },

{ kimlik:"m-014585","toprak":false,  taraflar:["travankur"], t:"1809-01-11", b:"Velu Thampi Dalavâ Kundara Bildirisi'ni okuyarak İngilizler'e karşı ayaklandı", tur:"isyan", onem:5, dunya:2, kapsam:"dis",
  etiket:["isyan","direnis","konu-isyan"], yer_id:"Kolam (Quilon)",
  d:"Başbakan Velu Thampi, halkı İngiliz mukiminin idaresine karşı silâhlanmaya çağıran bildiriyi ilân etti. Ayaklanma birkaç ay içinde bastırıldı ve Velu Thampi hayatına son verdi; Travankur'un iç muhtariyeti daha da daraldı. (Kundara, Kolam yakınlarındadır.)", ic_not_d:"yer_id yakın kayıtlı yerleşime bağlandı; konum açıklaması okur metninde bırakıldı · LAB-3112 d’den taşındı: [Travankur]",
  kaynak:"V. Nagam Aiya, The Travancore State Manual I (Trivandrum 1906; archive.org dli.ernet.234524 tam metin), s.433-447 (Velu Tampi insurrection): Kundara bildirisi '1 Makaram 984 M.E. (Ocak 1809 A.D.)'" },

{ kimlik:"m-014815","toprak":false,  taraflar:["travankur"], t:"1817-06-01", b:"Rani Gouri Parvati Bai eğitim fermanını ilân etti", tur:"idari", onem:5, dunya:3, kapsam:"ic",
  etiket:["egitim","reform","sosyal","konu-idari","konu-egitim","konu-islahat","konu-sosyal"], yer_id:"Trivandrum (Thiruvananthapuram)",
  d:"Devletin bütün tebaasının eğitim masrafını üstlendiğini bildiren ferman, Hindistan'da bir hükümdarın halk eğitimini devlet görevi saydığı en erken metinlerdendir. Kerala'nın bugünkü yüksek okuryazarlık düzeyinin kökleri bu karara bağlanır.", ic_not_d:"LAB-3112 d’den taşındı: [Travankur]",
  kaynak:"bulunamadı — dayanak: A. Sreedhara Menon, a.g.e.; Robin Jeffrey, The Decline of Nayar Dominance; 19.12.2026: yeni kaynak okunmadı" },

{ kimlik:"m-015675","toprak":false,  taraflar:["travankur"], t:"1859-07-26", b:"Çannâr Bildirisi: alt kastlı kadınlara üst beden örtünme hakkı tanındı", tur:"sosyal", onem:5, dunya:3, kapsam:"ic",
  etiket:["sosyal","kast","hukuk","konu-sosyal","konu-hukuk"], yer_id:"Trivandrum (Thiruvananthapuram)",
  d:"Otuz yılı aşkın süren direnişin ardından çıkarılan ferman, Nâdâr kadınlarının üst bedenlerini örtmesini serbest bıraktı. Bir giyim kuralı gibi görünen mesele, kast düzeninin bedende görünür kılınmasına karşı ilk büyük toplumsal zaferdi.", ic_not_d:"LAB-3112 d’den taşındı: [Travankur]",
  kaynak:"V. Nagam Aiya, The Travancore State Manual I (Trivandrum 1906; archive.org dli.ernet.234524 tam metin), Shanar disturbances bölümü (sayfa kaydedilmedi): 'A Royal Proclamation was accordingly issued on the 26th July 1859 abolishing all restrictions... upper parts of Shanar women'" },

{ kimlik:"m-016369","toprak":false,  taraflar:["travankur"], t:"1888-01-01", b:"Travankur Kanun Meclisi kuruldu", tur:"idari", onem:4, dunya:3, kapsam:"ic",
  etiket:["idari","reform","meclis","konu-idari","konu-islahat","konu-hukuk"], yer_id:"Trivandrum (Thiruvananthapuram)",
  d:"Hint prenslikleri arasında ilk defa bir yasama meclisi burada toplandı. Danışma yetkisi sınırlıydı, fakat prenslik idaresinin temsilî kurumlara açılabileceğini gösteren örnek oldu ve 1904'te halk meclisiyle genişletildi.", ic_not_d:"LAB-3112 d’den taşındı: [Travankur]",
  kaynak:"V. Nagam Aiya, The Travancore State Manual I (Trivandrum 1906; archive.org dli.ernet.234524 tam metin), 'Chief reforms' bölümü (sayfa kaydedilmedi): 'Travancore Legislative Council, Regulation II of 1063 (M.E.)'" },

{ kimlik:"m-016428","toprak":false,  taraflar:["travankur"], t:"1891-01-01", b:"Malayâlî Muhtırası devlet görevlerinde yerli halka pay istedi", tur:"sosyal", onem:4, dunya:2, kapsam:"ic",
  etiket:["sosyal","siyaset","dilekce","konu-siyasi","konu-sosyal","konu-hukuk"], yer_id:"Trivandrum (Thiruvananthapuram)",
  d:"On binden fazla imzayla krala sunulan dilekçe, üst düzey memurlukların Tamil brahmanlarının elinde toplanmasına itiraz etti. Hindistan'da kitlesel imza toplayan ilk siyasî dilekçelerden biridir ve bölge siyasetinin temsil eksenini belirlemiştir.", ic_not_d:"LAB-3112 d’den taşındı: [Travankur]",
  kaynak:"bulunamadı — dayanak: Robin Jeffrey, The Decline of Nayar Dominance; 19.12.2026: yeni kaynak okunmadı", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [teyit]: Mac okuyucu 16.12 (B-KAYNAK-1202-2a): muhtıra Maharaja Sri Moolam Thirunal'a 11 Ocak 1891'de, 10038 imzayla sunuldu. Tek akademik tanık (çift teyit YOK); atlas 1891-01-01 gün placeholder'ı. ÖNERİ (uygulanmadı, karar KASA/Emre): tek kaynak olduğu için gün değiştirilmedi; ikinci bağımsız kaynak bulunursa 1891-01-11" },

// ═══════════════════════════════════════════════════════════════════════════
// MANİPUR — Ningthouca hânedanı
// künye: manipur  ·  1281-01-01 → 1923-10-29  ·  642 yıl
// ═══════════════════════════════════════════════════════════════════════════

{ kimlik:"m-007656","toprak":false,  taraflar:["manipur"], t:"1281-01-01", b:"Manipûr vadisi Ningthouca hânedanının idaresindeydi", tur:"kurulus", onem:3, dunya:1, kapsam:"ic",
  etiket:["hanedan","siyaset","konu-siyasi","konu-hanedan"], yer_id:"İmphâl (Manipûr)",
  d:"Assam ile Burma arasındaki dağların ortasındaki vadi, Meitei halkının Ningthouca hânedanı tarafından yönetiliyordu. Saray vakayinâmesi Çeitharol Kumbaba, hükümdarların yıllarını kesintisiz kaydeden ender Güneydoğu Asya kaynaklarındandır.", ic_not_d:"LAB-3112 d’den taşındı: [Manipûr — Ningthouca]",
  kaynak:"Gangmumei Kamei, History of Manipur Vol.1 Precolonial Period (archive.org tam metin), bölüm 'Successors of Khumomba: Moiramba' (sayfa kaydedilmedi; Khumomba 1263-78, Moiramba 1278-1302)" },

{ kimlik:"m-009897","toprak":false,  taraflar:["manipur"], t:"1467-01-01", b:"Kyamba tahta çıktı", tur:"hukumdar", onem:4, dunya:1, kapsam:"ic",
  etiket:["hukumdar","toprak-kazanc","konu-askeri","konu-hanedan"], yer_id:"İmphâl (Manipûr)",
  d:"Uzun saltanatı boyunca Kyamba vadinin çevresindeki tepe kabilelerini bağladı ve doğudaki Şan devletiyle ilişki kurdu. Manipûr'un bir vadi beyliğinden bölgesel bir krallığa dönüşmesi onun dönemine tarihlenir.", ic_not_d:"LAB-3112 d’den taşındı: [Manipûr — Ningthouca]",
  kaynak:"Gangmumei Kamei, History of Manipur Vol.1 Precolonial Period (archive.org tam metin), 'Kyamba' bölümü (s.~195-196): Ningthouba 1467'de 24 yaşında tahta çıktı; Kyamba 1467-1508" },

{ kimlik:"m-009941","toprak":true,  taraflar:["manipur"], t:"1470-01-01", b:"Manipûr ile Pong (Şan) krallığı Kyang Khampat'ı birlikte aldı", tur:"ittifak", onem:4, dunya:2, kapsam:"dis",
  etiket:["askeri","ittifak","konu-askeri","konu-diplomasi"], yer_id:"", odak_yer:["İmphâl (Manipûr)", "Ava (İnwa)"],
  d:"Meitei ordusu Şan müttefikiyle Kabav vadisine yürüdü; ganimet olarak getirilen Vişnu heykeli, Manipûr'da Hindu tapınmasının ilk resmî izi sayılır. Askerî bir sefer, bölgenin din tarihini de değiştirdi.", ic_not_d:"yer_id boş: Kyang Khampat atlasın kayıtlarında yok. · LAB-3112 d’den taşındı: [Manipûr — Ningthouca]",
  kaynak:"Gangmumei Kamei, History of Manipur Vol.1 Precolonial Period (archive.org tam metin), s.195-196 (Kyang seferi, Pong kralı Khekkhomba ile ortak): '1470 A.D. during the third year of Thangwai Ningthouba'; Khambat için Kamei s.~210'a bakıldı" },

{ kimlik:"m-012042","toprak":false,  taraflar:["manipur"], t:"1606-01-01", b:"Khagemba doğudan gelen istilâyı püskürttü; müslüman esirler vadiye yerleştirildi", tur:"savas", onem:5, dunya:2, kapsam:"dis",
  etiket:["askeri","goc","din","konu-askeri","konu-din","konu-demografi"], yer_id:"İmphâl (Manipûr)",
  d:"Kaçâr üzerinden gelen kuvvetleri yenen kral, esir aldığı müslüman askerleri vadiye yerleştirdi ve onlara toprak verdi. Manipûr'un bugünkü Pangal (Meitei müslüman) cemaati buradan doğdu; tuğla yapımı ve yeni zanaatlar da onlarla birlikte geldi.", ic_not_d:"LAB-3112 d’den taşındı: [Manipûr — Ningthouca]",
  kaynak:"bulunamadı — dayanak: Gangmumei Kamei, A History of Manipur; Çeitharol Kumbaba; 19.12.2026: yeni kaynak okunmadı" },

{ kimlik:"m-013150","toprak":false,  taraflar:["manipur"], t:"1709-08-01", ic_not_t:"LAB-3112: t 1709-01-01 → 1709-08-01; dayanak: Agustos 1709'da tahta cikti · LAB-3112c (sayfa görülmedi, geri dönüş): t 1709-08-01 → 1709-01-01 (eski yıl günü); aday: Ağustos 1709; Kamei, History of Manipur (archive.org) bu turda açılmadı; kayıttaki dayanak: Gangmumei Kamei, History of Manipur: Pre-colonial Period (archive.org, tam metin okundu): Garibaniwaza (Pamheiba) babasi Charairongba'nin olumunden 40 gun sonra Agustos 1709'da tahta cikti (Garibaniwaza bolumu, s. 239-240 civari). Yil teyitli · LAB-3112d (sayfa açıldı, gün görüldü): t 1709-01-01 → 1709-08-01; Kamei, History of Manipur, Vol. 1 (archive.org tam metin): «Garibaniwaza ascended the throne of Manipur in August, 1709, forty days after the death of his father»", kesinlik:"ay", b:"Pamheiba (Garîb Nevâz) tahta çıktı", tur:"hukumdar", onem:5, dunya:2, kapsam:"ic",
  etiket:["hukumdar","reform","konu-hanedan","konu-islahat"], yer_id:"İmphâl (Manipûr)",
  d:"Kırk yıla yakın süren saltanatı Manipûr'un en güçlü dönemidir: ordu yeniden düzenlendi, Burma'ya arka arkaya seferler yapıldı ve devletin adı bu dönemde 'Manipûr' olarak yerleşti.", ic_not_d:"LAB-3112 d’den taşındı: [Manipûr — Ningthouca]",
  kaynak:"Gangmumei Kamei, History of Manipur: Pre-colonial Period (archive.org, tam metin okundu): Garibaniwaza (Pamheiba) babasi Charairongba'nin olumunden 40 gun sonra Agustos 1709'da tahta cikti (Garibaniwaza bolumu, s. 239-240 civari). Yil teyitli", ic_not_kaynak:"gun atlasta 01-01 (ay Agustos)" },

{ "ic_not": "IKIZ-ASYA-0101: birleştirilen m-026065 (devletler.js, t 1717-10-01, b «Kral Pamheiba (Garibaniwaz), Vaişnavist Hinduizm'e resmen geçip bunu krallığın resmî dini ilan etti; yerli Meitei inanç geleneklerine (Sanamahizm) karşı saray içi dirençle karşılaştı») notları: ic_not_b: LAB-3112 b’den taşındı: (MDPI Religions 12(12):1041, 2021, Cheitharol Kumbaba'ya dayanarak)", "odak_yer": ["İmphâl"], kimlik:"m-013264","toprak":false,  taraflar:["manipur"], t:"1717-01-01", ic_not_t:"LAB-3112: t 1717-01-01 → 1717-10-01; dayanak: Ekim 1717'de Gopal Das'tan · LAB-3112b (yeniden sınama): t 1717-10-01 → 1717-01-01; aday: Ekim 1717; Kamei bu ayda kralın Gopal Das'tan inisiyasyonunu tarihler, devlet dini ilanını değil", kesinlik:"yil", b:"Garîb Nevâz Vaişnava Hinduizmini devlet dini yaptı", tur:"din", onem:5, dunya:2, kapsam:"ic",
  etiket:["din","reform","kultur","konu-din","konu-kultur","konu-islahat"], yer_id:"İmphâl (Manipûr)",
  d:"Bengal'den gelen Ramanandî öğretisini benimseyen kral Pamheiba (Garîb Nevâz), Meitei geleneksel inancının (Sanamahi) yerine Vaişnava tapınmasını geçirdi ve saray içinde dirençle karşılaştı; eski kutsal metinler yakıldı ve Bengal alfabesi resmî yazı oldu. Manipûr kültüründe bugün de tartışılan bu kopuş, bir kralın kararıyla gerçekleşti.", ic_not_d:"LAB-3112 d’den taşındı: [Manipûr — Ningthouca]",
  kaynak:"Gangmumei Kamei, History of Manipur: Pre-colonial Period (archive.org, tam metin okundu): Cheitharol Kumbaba'ya dayanarak Ekim 1717'de Gopal Das'tan Vaisnavizm inisiyasyonu; Vaisnavizm devlet dini oldu, Shanta Das ile 1720 sonrasi yayginlasti ('Conversion into Vaishnavism' bolumu)" },

{ kimlik:"m-013511","toprak":false,  taraflar:["manipur"], t:"1738-01-01", b:"Manipûr ordusu Burma başşehri Ava'nın önlerine kadar ilerledi", tur:"savas", onem:4, dunya:3, kapsam:"dis",
  etiket:["askeri","akin","konu-askeri"], yer_id:"Ava (İnwa)",
  d:"Garîb Nevâz'ın süvari akınları Çindvin'i geçip Burma başşehrinin eteklerine ulaştı. Küçük bir vadi krallığının Toungoo hânedanını bu ölçüde sarsması, Burma'da hânedan değişimine giden çözülmenin sebeplerinden sayılır.", ic_not_d:"LAB-3112 d’den taşındı: [Manipûr — Ningthouca]",
  kaynak:"Gangmumei Kamei, History of Manipur: Pre-colonial Period (archive.org, tam metin okundu): 'Sack of Sagaing, 1738' bolumu: Garibaniwaza 1738'de Chindwin'i gecip Ava onlerine/Sagaing'e ulasti (G. E. Harvey'den alinti)" },

{ kimlik:"m-013699","toprak":false,  taraflar:["manipur"], t:"1758-01-01", b:"Konbaung hânedanının karşı seferleri Manipûr'u yıprattı", tur:"savas", onem:4, dunya:2, kapsam:"dis",
  etiket:["askeri","yagma","konu-askeri","konu-hanedan"], yer_id:"İmphâl (Manipûr)",
  d:"Burma'da yeni kurulan Konbaung hânedanı, önceki akınların hesabını sormak üzere vadiye girdi. Bu tarihten sonra Manipûr, Burma'nın tekrarlanan seferleri ve iç taht kavgaları arasında sıkışıp kaldı.", ic_not_d:"LAB-3112 d’den taşındı: [Manipûr — Ningthouca]",
  kaynak:"Gangmumei Kamei, History of Manipur: Pre-colonial Period (archive.org, tam metin okundu): 'Burmese Invasions, 1758' bolumu: Konbaung (Alaungpaya sonrasi) 1758 istilasi, kral ve halk daglara kacti" },

{ kimlik:"m-013739","toprak":false,  taraflar:["manipur"], t:"1762-09-14", b:"Manipûr, İngilizler'le ilk antlaşmasını imzaladı", tur:"antlasma", onem:4, dunya:3, kapsam:"dis",
  etiket:["antlasma","diplomasi","konu-diplomasi"], yer_id:"İmphâl (Manipûr)",
  d:"Burma baskısı karşısında yardım arayan Raca Cey Singh, Doğu Hindistan Şirketi ile bir ittifak metni imzaladı. Vaad edilen kuvvet gelmedi, ama antlaşma Manipûr'u İngiliz Hindistanı'nın siyasî ufkuna soktu.", ic_not_d:"LAB-3112 d’den taşındı: [Manipûr — Ningthouca]",
  kaynak:"Gangmumei Kamei, History of Manipur: Pre-colonial Period (archive.org, tam metin okundu): 'Treaty with the East India Company, 1762' bolumu: antlasma 14 Eylul 1762'de yapildi, Bengal Hukumeti 4 Ekim 1762'de onayladi (Verelst-Gourashyam); ayrica Gangmumei Kamei, A History of Modern Manipur (1826-2000) (archive.org, tam metin okundu): 14 Eylul 1762 Chittagong" },

{ "ic_not": "IKIZ-ASYA-0101: birleştirilen m-027085 (devletler.js, t 1819-01-01, b «Birmanya işgali 'Yedi Yıllık Yıkım' diye anılan dönemi başlattı»)", "odak_yer": ["İmphâl"], kimlik:"m-014835","toprak":true,  taraflar:["manipur"], t:"1819-01-01", b:"Yedi Yıllık Yıkım (Çahi Taret Khuntakpa) başladı: Burma işgali", tur:"isgal", onem:5, dunya:3, kapsam:"dis",
  etiket:["isgal","yikim","goc","konu-askeri","konu-demografi"], yer_id:"İmphâl (Manipûr)",
  d:"Burma kralının cülûs törenine katılmayı reddeden Manipûr'a yürüyen ordu vadiyi işgal etti; yedi yıl süren yağma ve sürgün, nüfusun büyük bölümünün Kaçâr ve Assam'a kaçmasına yol açtı. Manipûr tarihinin en ağır yıkımı bu dönemdir.", ic_not_d:"LAB-3112 d’den taşındı: [Manipûr — Ningthouca]",
  kaynak:"Gangmumei Kamei, A History of Modern Manipur (1826-2000) (archive.org, tam metin okundu): 'The Seven Years Devastation (1819-1826)' - Chahi Taret Khuntakpa" },

{ kimlik:"m-014980","toprak":true,  taraflar:["manipur"], t:"1826-02-24", b:"Yandabo Antlaşması Manipûr'un bağımsızlığını tanıdı", tur:"antlasma", onem:5, dunya:4, kapsam:"dis",
  etiket:["antlasma","bagimsizlik","konu-siyasi","konu-diplomasi"], yer_id:"İmphâl (Manipûr)",
  d:"Birinci İngiliz-Burma Savaşı'nı bitiren antlaşmayla Burma, Manipûr ve Assam üzerindeki iddialarından vazgeçti; Gambhîr Singh tahta döndü. Bir Himalaya-Burma sınır krallığının kaderi, iki büyük gücün masasında belirlendi.", ic_not_d:"LAB-3112 d’den taşındı: [Manipûr — Ningthouca]",
  kaynak:"Gangmumei Kamei, A History of Modern Manipur (1826-2000) (archive.org, tam metin okundu): 'Treaty of Yandabo, 24 February 1826' - Gambhir Singh'in bagimsizligi tanindi", ic_not_gasya0101:"GASYA-0101: ikizleri m-027199 bu maddeye birleştirildi. Silinen metinler: m-027199 (1826-02-24): «Yandabo Antlaşması'nın 2. maddesiyle Ava Kralı Manipûr üzerindeki iddialarından vazgeçip Gambhir Singh'i bağımsız hükümdar tanıdı; Birmanya işgali resmen sona erdi»" },

{ kimlik:"m-015191","toprak":true,  taraflar:["manipur"], t:"1834-01-09", kesinlik:"gun", ic_not_t:"LAB-3112: t 1834-01-01 → 1834-01-09; dayanak: 9 Ocak 1834'te Kabaw'i Ava'ya devretti · LAB-3112c (sayfa görülmedi, geri dönüş): t 1834-01-09 → 1834-01-01 (eski yıl günü); aday: 9 Ocak 1834; Kamei, A History of Modern Manipur (archive.org) bu turda açılmadı; kayıttaki dayanak: Gangmumei Kamei, A History of Modern Manipur (1826-2000) (archive.org, tam metin okundu): 'Cession of Kabaw Valley, 1834': Grant ve Pemberton 9 Ocak 1834'te Kabaw'i Ava'ya devretti · LAB-3112d (sayfa açıldı, gün görüldü): t 1834-01-01 → 1834-01-09; Kamei, A History of Modern Manipur (archive.org tam metin): «The cession of the Kabaw Valley occurred on 9 January, 1834»", b:"Kabav vadisi İngiliz hakemliğiyle Burma'ya bırakıldı", tur:"toprak-kayip", onem:4, dunya:2, kapsam:"dis",
  etiket:["sinir","toprak-kayip","konu-askeri","konu-idari"], yer_id:"", odak_yer:["İmphâl (Manipûr)", "Ava (İnwa)"],
  d:"Manipûr'un doğusundaki verimli vadi, İngiliz hakemliğiyle Burma'ya devredildi ve karşılığında krallığa yıllık ödeme bağlandı. Sınır çizen tarafın kendisi olmadığı bir kararla toprak kaybetmek, tâbi devlet olmanın bedeliydi.", ic_not_d:"yer_id boş: Kabav vadisi atlasın kayıtlarında yok. · LAB-3112 d’den taşındı: [Manipûr — Ningthouca]",
  kaynak:"Gangmumei Kamei, A History of Modern Manipur (1826-2000) (archive.org, tam metin okundu): 'Cession of Kabaw Valley, 1834': Grant ve Pemberton 9 Ocak 1834'te Kabaw'i Ava'ya devretti" },

{ kimlik:"m-016434","toprak":false,  taraflar:["manipur"], t:"1891-03-24", b:"İngiliz birliklerinin İmphâl baskını Manipûr Savaşı'nı başlattı", tur:"kriz", onem:4, dunya:2, kapsam:"ic",
  etiket:["darbe","kriz","darbe-siyasi","konu-siyasi","konu-darbe","konu-imar"], yer_id:"İmphâl (Manipûr)",
  d:"Eylül 1890'daki saray darbesinde Mihrace Surçandra tahtını bırakıp ülkeden ayrıldı, kardeşi Kulaçandra tahta geçti. İngilizler darbenin güçlü adamı veliaht Tikendracît Singh'i tutuklayıp sürmek istedi ve 24 Mart 1891 sabahı evini bastı. Gün boyu süren çatışmanın ardından Assam Baş Komiseri Quinton ve yanındaki İngiliz görevliler sarayda öldürüldü.", ic_not_d:"LAB-3112 d’den taşındı: [Manipûr — Ningthouca]",
  kaynak:"Jyotirmoy Roy, History of Manipur (Calcutta: Firma K. L. Mukhopadhyay, 1958), s.120-121 (Eylül 1890 darbesi), s.134-138 (24 Mart 1891 baskını ve idamlar)" },

{ kimlik:"m-016435","toprak":true,  taraflar:["manipur"], t:"1891-04-23", b:"Khongcom Muharebesi: Manipûr direnişi kırıldı", tur:"savas", onem:5, dunya:3, kapsam:"dis",
  etiket:["askeri","yenilgi","son","konu-askeri","konu-siyasi"], yer_id:"İmphâl (Manipûr)",
  d:"Paona Bricabâşî kumandasındaki Meitei kuvvetleri, üç koldan gelen İngiliz ordusuna Khongcom tepesinde karşı koydu ve son askere kadar direndi. Yenilgiyle krallığın bağımsızlığı sona erdi; Manipûr, İngiliz himayesinde bir prensliğe dönüştürüldü. (Khongcom, İmphâl'in güneydoğusundadır.)", ic_not_d:"yer_id yakın kayıtlı yerleşime bağlandı; konum açıklaması okur metninde bırakıldı · LAB-3112 d’den taşındı: [Manipûr — Ningthouca]",
  kaynak:"bulunamadı — dayanak: Gangmumei Kamei, a.g.e.; Cambridge History of India, VI; 19.12.2026: EB1911'de arandı, tarih bulunamadı · The Imperial Gazetteer of India, XVII (Oxford 1908; archive.org nüshası, okundu 1.01.2027), s. 188 (savaşın akışı; Khongcom adı geçmez)" },

{ "ic_not": "IKIZ-ASYA-0101: birleştirilen m-028378 (devletler.js, t 1891-08-13, b «Anglo-Manipûr Savaşı'nın ardından Senapati Tikendrajit Singh ve Thangal General İmphal'da halka açık şekilde asıldı; bugün Manipûr'da Vatanseverler Günü olarak anılır»)", "odak_yer": ["İmphâl"], kimlik:"m-016440","toprak":false,  taraflar:["manipur","ingiliz-hindistani"], t:"1891-08-13", b:"Tikendracît Singh ve Thangal General idam edildi", tur:"olum", onem:4, dunya:2, kapsam:"dis",
  etiket:["idam","direnis","konu-kisiler","konu-isyan"], yer_id:"İmphâl (Manipûr)",
  d:"Anglo-Manipûr Savaşı'nın ardından direnişin iki önderi İmphâl'de halka açık biçimde asıldı. İdam günü Manipûr'da bugün Vatanseverler Günü olarak anılır; Meitei siyasî hâfızasının en güçlü sembollerinden biridir.", ic_not_d:"LAB-3112 d’den taşındı: [Manipûr — Ningthouca]",
  kaynak:"Gangmumei Kamei, A History of Modern Manipur (1826-2000) (archive.org, tam metin okundu): Thangal General ve Tikendrajit 13 Agustos 1891'de 17.00'de Imphal pazarinda halk onunde asildi (s. 181)" },

{ kimlik:"m-016666","toprak":false,  taraflar:["manipur"], t:"1904-10-01", b:"Birinci Nupi Lan: kadınların angarya isyanı", tur:"sosyal", onem:4, dunya:2, kapsam:"ic",
  etiket:["isyan","sosyal","kadin","konu-isyan","konu-sosyal"], yer_id:"İmphâl (Manipûr)",
  d:"İngiliz idaresinin erkeklere yüklediği zorunlu inşaat angaryasına karşı İmphâl çarşısındaki kadınlar ayaklandı ve emri geri çektirdi. 'Kadınlar savaşı' adıyla anılan bu hareket, Manipûr'da kadınların siyasî öznelik geleneğinin başlangıcı sayılır.", ic_not_d:"LAB-3112 d’den taşındı: [Manipûr]",
  kaynak:"bulunamadı — dayanak: Gangmumei Kamei, A History of Manipur; Manjusri Chaki-Sircar, Feminism in a Traditional Society; 19.12.2026: yeni kaynak okunmadı" },

{ kimlik:"m-017182","toprak":false,  taraflar:["manipur"], t:"1917-12-19", kesinlik:"gun", ic_not_t:"LAB-3112: t 1917-01-01 → 1917-12-19; dayanak: 19 Aralik 1917'de Ithai'ye saldiriyla basladi · LAB-3112c (sayfa görülmedi, geri dönüş): t 1917-12-19 → 1917-01-01 (eski yıl günü); aday: 19 Aralık 1917; Kamei, A History of Modern Manipur (archive.org) bu turda açılmadı; kayıttaki dayanak: Gangmumei Kamei, A History of Modern Manipur (1826-2000) (archive.org, tam metin okundu): 'The Kuki Rebellion (1917-1919)': isyan 19 Aralik 1917'de Ithai'ye saldiriyla basladi (Ekim 1917'de huzursuzluk) · LAB-3112d (sayfa açıldı, gün görüldü): t 1917-01-01 → 1917-12-19; Kamei, A History of Modern Manipur (archive.org tam metin): «The Kuki rebellion started from 19 December 1917 when the rebels attacked Ithai»", b:"Kuki ayaklanması başladı", tur:"isyan", onem:4, dunya:2, kapsam:"ic",
  etiket:["isyan","kabile","konu-isyan"], yer_id:"İmphâl (Manipûr)",
  d:"I. Dünya Savaşı için Fransa'ya işçi taburu toplanmasına direnen tepe kabileleri iki yıl süren bir ayaklanma başlattı. İsyanın bastırılmasından sonra tepe bölgeleri vadiden ayrı bir idarî düzene bağlandı — Manipûr'un XX. yüzyıl boyunca sürecek vadi-tepe ayrımı buradan doğdu.", ic_not_d:"LAB-3112 d’den taşındı: [Manipûr]",
  kaynak:"Gangmumei Kamei, A History of Modern Manipur (1826-2000) (archive.org, tam metin okundu): 'The Kuki Rebellion (1917-1919)': isyan 19 Aralik 1917'de Ithai'ye saldiriyla basladi (Ekim 1917'de huzursuzluk)" },

// ═══════════════════════════════════════════════════════════════════════════
// KÜLTÜR · BİLİM · SOSYAL · İKTİSAT DENGELEMESİ
// Şartname §2: her 100 maddede kabaca 40 askerî-siyasî · 15 idarî · 15 bilim ·
// 15 kültür · 10 sosyal-dinî · 5 iktisadî. Birinci turda oran 101/127 çıktı
// (askerî-siyasî %79). Aşağıdaki maddeler DOLGU DEĞİLDİR: her biri kaynağı
// gösterilebilen ve silindiğinde kronolojiden bir şey eksilten olaylardır.
// ═══════════════════════════════════════════════════════════════════════════

// ── SİND ───────────────────────────────────────────────────────────────────

{ kimlik:"m-010477","toprak":false,  taraflar:["sind"], t:"1509-01-01", b:"Makli nekropolü Semmâ döneminde büyük anıt mezarlarla genişledi", tur:"kultur", onem:4, dunya:2, kapsam:"ic",
  etiket:["mimari","mezar","kultur","imar","konu-kultur","konu-imar"], yer_id:"Tatta (Thatta)",
  d:"Tatta'nın batısındaki tepede kurulan mezarlık, altı yüzyıl boyunca sultanların, âlimlerin ve şeyhlerin gömüldüğü devasa bir taş işçiliği müzesine dönüştü. Hindu tapınak süslemesiyle İran kubbe geleneğini aynı yapıda buluşturan üslûbu, Sind'in iki dünya arasındaki yerini taşa çevirir.", ic_not_d:"LAB-3112 d’den taşındı: [Sind — Semmâ]",
  kaynak:"sind (TDV) — Tatta türbeleri (Câm Nizâmeddin, Îsâ Han, Mirza Canbeg) ve taş işçiliği bölümü" },

{ kimlik:"m-011825","toprak":false,  taraflar:["sind","babur-imparatorlugu"], t:"1592-01-01", b:"Tatta, Bâbürlü döneminde bir ilim ve tercüme merkezi hâline geldi", tur:"kultur", onem:3, dunya:2, kapsam:"ic",
  etiket:["ilim","medrese","kitap","konu-bilim","konu-kultur","konu-egitim"], yer_id:"Tatta (Thatta)",
  d:"Fetihten sonra şehirde çok sayıda medrese ve kütüphane kuruldu; Sindli hekimler, matematikçiler ve hadis âlimleri bütün Hint dünyasında tanındı. Sind'in İslâm ilimlerine katkısı, siyasî ağırlığının çok üstündedir.", ic_not_d:"LAB-3112 d’den taşındı: [Sind / Bâbürlü]",
  kaynak:"sind (TDV): \"Sind'de yetişen ünlü sûfî, âlim, şair ve edipler\" listesi ve Abbâsî dönemi tercüme faaliyeti" },

{ kimlik:"m-012188","toprak":false,  taraflar:["sind","babur-imparatorlugu"], t:"1620-01-01", b:"Deniz İpek yolu Sind limanlarını Basra körfezine bağladı", tur:"ekonomi", onem:3, dunya:2, kapsam:"dis",
  etiket:["ticaret","liman","yol","konu-ekonomi","konu-ulastirma"], yer_id:"Tatta (Thatta)",
  d:"Kuzeyden sahile inen ipek ve pamuklu kumaş, Sind ve Gucerât limanlarından Basra ve Aden'e, oradan İskenderiye üzerinden Avrupa'ya taşınıyordu. Tatta'nın zenginliği tarımdan değil, bu geçiş trafiğinden geliyordu — ve delta kapandığında şehir de söndü.", ic_not_d:"LAB-3112 d’den taşındı: [Sind / Bâbürlü]",
  kaynak:"sind (TDV): \"Deniz İpek yolu da kuzeyden sahile gelerek Sind ve Gucerât limanlarından Basra körfezine ... varıyordu\"" },

{ kimlik:"m-015540","toprak":false,  taraflar:["ingiliz-hindistani"], t:"1853-01-01", b:"Sindî için Arap alfabesine dayalı resmî yazı düzeni kabul edildi", tur:"kultur", onem:4, dunya:2, kapsam:"dis",
  etiket:["dil","yazi","egitim","konu-kultur","konu-egitim"], yer_id:"Karaçi",
  d:"Fetihten on yıl sonra idare, o güne kadar birkaç farklı alfabeyle yazılan Sindî için tek bir Arap harfli imlâ belirledi. Karar dilin matbaaya girmesini ve okul kitabı basılmasını mümkün kıldı; Sindî bugün de bu alfabeyle yazılır.", ic_not_d:"LAB-3112 d’den taşındı: [Sind]",
  kaynak:"sind (TDV): \"Bölge genelinde Ârî dillerden Sindî konuşulur ve müslümanlar tarafından Arap alfabesiyle ... yazılır\"; kararın tarihi için Cambridge History of India, V" },

// ── RACPUT ─────────────────────────────────────────────────────────────────

{ kimlik:"m-010173","toprak":true,  taraflar:["racput"], t:"1488-01-01", b:"Rao Bîka Bîkâner'i kurdu", tur:"sehircilik", onem:4, dunya:1, kapsam:"ic",
  etiket:["sehircilik","kurulus","konu-siyasi","konu-imar"], yer_id:"Bikaner",
  d:"Mârvâr hânedanından ayrılan Rao Bîka, Thar çölünün kuzeyinde kendi devletini kurdu. Çöl ortasında bir başşehir kurmak, su ve kervan yolu denetimini elinde tutmakla mümkündü; Bîkâner iki asır boyunca Multan-Delhi kervan hattının anahtarı oldu.", ic_not_d:"LAB-3112 d’den taşındı: [Racput — Bîkâner]",
  kaynak:"Imperial Gazetteer of India, Provincial Series: Rajputana (1908) (archive.org in.ernet.dli.2015.207013, tam metin okundu), Bikaner State bolumu s. 402: Bika 1485'te kaleyi kurdu, sehrin insasina 1488'de baslandi · Imperial Gazetteer of India, c. VIII (Oxford, 1908), 'Bikaner State'", ic_not_gasya0101:"GASYA-0101: ikizleri m-010172 bu maddeye birleştirildi. Silinen metinler: m-010172 (1488-01-01): «Rao Bîka, Bîkâner şehrini kurup ayrı bir Rathor devleti oluşturdu» — Rao Codha'nın oğlu Rao Bîka, Thar çölünün kuzeyinde Cangaldeş bölgesini fethederek kendi adını taşıyan Bîkâner'i kurdu; Bîkâner, Mârvâr'dan ayrı bir Racput devleti olarak 1947'ye kadar sürdü." },

{ kimlik:"m-011136","toprak":false,  taraflar:["racput"], t:"1547-01-01", b:"Mîrâ Bâî'nin bhakti şiiri Racputana'da yayıldı", tur:"din", onem:4, dunya:2, kapsam:"ic",
  etiket:["edebiyat","din","kadin","konu-din","konu-kultur","konu-sosyal"], yer_id:"Çitor (Chittorgarh)",
  d:"Mevâr sarayına gelin gelen prenses, saray hayatını bırakıp Krişna'ya adanmış şiirler söyledi. Kast ve cinsiyet sınırlarını aşan bhakti hareketinin en tanınmış sesi oldu; şiirleri bugün de Kuzey Hindistan'ın ortak repertuvarındadır. (Ölüm yılı kaynaklarda 1546-1548 arasında verilir.)", ic_not_d:"LAB-3112 d’den taşındı: [Racput — Mevâr]",
  kaynak:"UCLA South Asia Center (Religions: Mirabai), https://southasia.ucla.edu/religions/gurus-saints/mirabai (19.12.2026 okundu): Doğum 1498; ölüm yaklaşık 1546; kocası Bhoj Raj, Rana Sanga'nın veliahdı · Önceki: Encyclopaedia Britannica 11. baskı (1911) «Hindostani Literature», https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Hindostani_Literature (19.12.2026 okundu). Kaynağın verdiği: EB1911: Mîrâ Bâî 15. yüzyıl başında doğdu, 1413'te evlendi; 1469'da kocası öldürüldü", ic_not:"Hakemli karar 19.12.2026 (HAVVA, #193): atlas tarihi kaldı. Mîrâ Bâî 1498 doğumludur, ölümü 1546 dolayı; EB1911'in 15. yüzyıl tarihleri yanlıştır. Önceki not: 16.12 YENİ-DÜNYALAR DENETİMİ [celiski]: Mac okuyucu 16.12: 1547 Mîrâ Bâî'nin ÖLÜM yılıdır ('died in Dwarka in 1547; some sources cite 1573'); öteki sayfalar 1546. Maddenin 'şiir Racputana'da yayıldı' ifadesinin 1547 ile tarihlenmesi dayanaksız; Hawley okunmadı. ÖNERİ (uygulanmadı, karar KASA/Emre): madde yıl tarihi ölüm yılına bağlıysa başlık yeniden yazılmalı (karar KASA/Emre)" },

{ kimlik:"m-011826","toprak":false,  taraflar:["racput"], t:"1592-01-01", b:"Man Singh Amber Sarayı'nı inşa ettirdi", tur:"kultur", onem:4, dunya:2, kapsam:"ic",
  etiket:["mimari","saray","imar","konu-hanedan","konu-kultur","konu-imar"], yer_id:"Caypûr (Jaipur)",
  d:"Ekber'in Racput kumandanı, Bâbürlü sarayında gördüğü bahçe ve avlu düzenini kendi kalesine taşıdı. Amber Sarayı, Racput savunma mimarîsiyle Bâbürlü zarafetinin birleştiği ilk büyük örnektir — ittifakın taştan karşılığı.", ic_not_d:"LAB-3112 d’den taşındı: [Racput — Amber]",
  kaynak:"bulunamadı — dayanak: Percy Brown, Indian Architecture (İslâm dönemi); Cambridge History of India, IV; 19.12.2026: yeni kaynak okunmadı" },

{ kimlik:"m-013716","toprak":false,  taraflar:["racput"], t:"1760-01-01", b:"Kişangarh ekolünde Bani Thani üslûbu doğdu", tur:"kultur", onem:3, dunya:2, kapsam:"ic",
  etiket:["kultur","minyatur","konu-kisiler","konu-sanat","konu-kultur"], yer_id:"Ecmîr (Ajmer)",
  d:"Uzun boyun, keskin burun ve badem gözle tanınan üslûp, Racput minyatürünün en özgün dalını oluşturdu. Bâbürlü sarayının çöküşüyle başkentten dağılan ressamların taşra saraylarında bulduğu himaye, Hint resminde bir merkezsizleşme ve çeşitlenme dönemi başlattı. (Kişangarh, Ecmîr'in kuzeyindedir.)", ic_not_d:"yer_id yakın kayıtlı yerleşime bağlandı; konum açıklaması okur metninde bırakıldı · LAB-3112 d’den taşındı: [Racput — Kişangarh]",
  kaynak:"bulunamadı — dayanak: B. N. Goswamy, Indian painting üzerine çalışmaları; Cambridge History of India, IV; 19.12.2026: yeni kaynak okunmadı", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [celiski]: Mac okuyucu 16.12: Kişangarh eseri 'circa 1750-1775'; Savant Singh saltanatı 1748-1757. 1760 tek yıl olarak kesin değil; kesin yıl veren akademik metin okunmadı." },

{ kimlik:"m-015899","toprak":false,  taraflar:["racput"], t:"1868-01-01", b:"Racputana'da büyük kıtlık yaşandı", tur:"sosyal", onem:4, dunya:2, kapsam:"ic",
  etiket:["kitlik","salgin","demografi","konu-sosyal","konu-demografi","afet","afet-kitlik","afet-salgin"], yer_id:"Codhpûr (Jodhpur)",
  d:"Musonun iki yıl üst üste gelmemesi çöl kuşağında ağır bir kıtlığa yol açtı; Mârvâr ve Bîkâner'de nüfusun önemli bir bölümü öldü ya da göç etti. Kıtlık, prensliklerin sınırlı maliyesinin böyle bir felâketi tek başına karşılayamadığını gösterdi ve İngiliz idaresinin iç işlere müdahalesini artırdı.", ic_not_d:"LAB-3112 d’den taşındı: [Racput]",
  kaynak:"Imperial Gazetteer of India, Provincial Series: Rajputana (1908) (archive.org in.ernet.dli.2015.207013, tam metin okundu): 1868-9 Rajputana kitligi (triple famine, 1868 yagmurlari gec/az, Agustos'ta kesildi)" },

// ── LADAKH ─────────────────────────────────────────────────────────────────

{ kimlik:"m-012529","toprak":false,  taraflar:["ladak"], t:"1650-01-01", b:"Ladakh, Tibet yünü ile Keşmir şal sanayii arasındaki tekeli elinde tuttu", tur:"ekonomi", onem:4, dunya:2, kapsam:"dis",
  etiket:["ticaret","tekel","yol","konu-ekonomi","konu-ulastirma","konu-sanayi"], yer_id:"Leh (Ladakh)",
  d:"Batı Tibet'in ince keçi yünü (paşmina) yalnız Ladakh üzerinden Keşmir'e geçebiliyordu. Dünyanın en pahalı şallarının ham maddesi bu dar geçitten akıyordu; Leh'in bir dağ kasabası olmaktan çıkıp uluslararası bir kervan merkezi hâline gelmesinin sebebi budur.", ic_not_d:"LAB-3112 d’den taşındı: [Ladakh — Namgyal]",
  kaynak:"bulunamadı — dayanak: L. Petech, The Kingdom of Ladakh; J. Rizvi, Trans-Himalayan Caravans; 19.12.2026: yeni kaynak okunmadı" },

{ kimlik:"m-012680","toprak":false,  taraflar:["ladak"], t:"1666-01-01", b:"Leh'te Cuma Camii yapıldı", tur:"din", onem:3, dunya:1, kapsam:"ic",
  etiket:["mimari","cami","din","imar","konu-din","konu-imar"], yer_id:"Leh (Ladakh)",
  d:"Bâbürlü tâbiiyetinin şartlarından biri olarak başşehrin meydanında yükselen cami, Budist bir krallığın merkezine yerleşen müslüman cemaatin de ibadet yeri oldu. Leh çarşısı bundan sonra Keşmirli, Baltî ve Orta Asyalı tüccarların ortak mekânıydı.", ic_not_d:"LAB-3112 d’den taşındı: [Ladakh — Namgyal]",
  kaynak:"Luciano Petech, The Kingdom of Ladakh c. 950-1842 AD (Roma 1977) (archive.org dli.pahar.3498, tam metin okundu): Leh Camii Seyh Muhyiddin tarafindan H.1077 (1666/7)'de yapildi, cami kitabesi; Aurangzeb karsiligi 1666 basi" },

// ── NEPAL ──────────────────────────────────────────────────────────────────

{ kimlik:"m-013088", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] S. Lévi, Le Népal (1905), https://archive.org/details/lenpaltudehisto04lvgoog (19.12.2026 okundu). Kaynağın verdiği: Lévi: Bhûpatîndra Malla'nın beş katlı tapınağı 1703; madde 1702 [tarih çelişkili; atlas günü değiştirilmedi, bkz. CELISKI-DEFTERI]","toprak":false,  taraflar:["nepal"], t:"1702-01-01", b:"Bhaktapur'da Nyatapola Tapınağı tamamlandı", tur:"kultur", onem:4, dunya:2, kapsam:"ic",
  etiket:["mimari","tapinak","kultur","imar","konu-din","konu-kultur","konu-imar"], yer_id:"Katmandu",
  d:"Bhupatindra Malla'nın yaptırdığı beş katlı pagoda, vadinin en yüksek yapısıdır ve yüzyıllar boyunca depremlerde ayakta kaldı. Malla krallıklarının birbiriyle yarıştığı alan savaş kadar mimarîydi; her başşehir ötekinden daha görkemli bir meydan kurmaya çalıştı. (Bhaktapur, Katmandu vadisindedir.)", ic_not_d:"yer_id yakın kayıtlı yerleşime bağlandı; konum açıklaması okur metninde bırakıldı · LAB-3112 d’den taşındı: [Nepal — Malla]",
  kaynak:"S. Lévi, Le Népal (1905), https://archive.org/details/lenpaltudehisto04lvgoog (19.12.2026 okundu). Kaynağın verdiği: Lévi: Bhûpatîndra Malla'nın beş katlı tapınağı 1703; madde 1702 [tarih çelişkili]" },

{ kimlik:"m-015570","toprak":false,  taraflar:["nepal"], t:"1854-06-01", b:"Durbar Okulu açıldı: Nepal'de modern eğitimin başlangıcı", tur:"idari", onem:4, dunya:2, kapsam:"ic",
  etiket:["egitim","reform","konu-idari","konu-egitim","konu-islahat"], yer_id:"Katmandu",
  d:"İngiltere seyahatinden dönen Jung Bahadur, saray çevresinin çocukları için İngilizce eğitim veren bir okul kurdurdu. Eğitim uzun süre yalnız yönetici sınıfa açık kaldı; Nepal'in XX. yüzyıla çok düşük okuryazarlıkla girmesinin sebebi bu sınırlamadır.", ic_not_d:"LAB-3112 d’den taşındı: [Nepal — Rana]",
  kaynak:"bulunamadı — dayanak: John Whelpton, A History of Nepal; Cambridge History of India, VI; 19.12.2026: EB1911'de arandı, tarih bulunamadı", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [celiski]: Mac okuyucu 16.12 (B-KAYNAK-1202-2a): özet 'established in 1854 AD by Janga Bahadur Rana'; metin s.5 İngiliz okulu Thapathali'de 7 Ashoj 1910 B.S. (yaklaşık Eylül 1853) açıldı, s.2 '1853 AD'. Haziran 1854 için dayanak yok; yıl 1853/1854 ayrışıyor (makale kendi içinde). ÖNERİ (uygulanmadı, karar KASA/Emre): gün/ay teyitsiz; ikinci kaynak gelene dek atlas günü yıl hassasiyetinde okunmalı" },

{ kimlik:"m-016388","toprak":false,  taraflar:["nepal"], t:"1889-01-01", b:"Bîr Hastahanesi kuruldu: Nepal'in ilk modern hastahanesi", tur:"bilim", onem:4, dunya:2, kapsam:"ic",
  etiket:["tip","saglik","kurum","islahat","imar","konu-burokrasi","konu-bilim","konu-imar","konu-islahat"], yer_id:"Katmandu",
  d:"Başvezir Bîr Şemşer'in kurdurduğu hastahane, ülkeye modern cerrahi ve aşı uygulamasını getirdi. Rana idaresinin dışa kapalı siyasetine rağmen tıp ve mühendislik alanında Hindistan'dan bilgi aktarımı sürdü.", ic_not_d:"LAB-3112 d’den taşındı: [Nepal — Rana]",
  kaynak:"John Whelpton, A History of Nepal (Cambridge 2005) (archive.org, tam metin okundu): 'In 1889, Bir Shamsher established the Bir Hospital' (Rana infrastructure bolumu)" },

{ kimlik:"m-016616","toprak":false,  taraflar:["nepal"], t:"1901-05-06", b:"Gorkhapatra gazetesi çıkmaya başladı", tur:"kultur", onem:4, dunya:2, kapsam:"ic",
  etiket:["basin","dil","kultur","konu-kultur"], yer_id:"Katmandu",
  d:"Nepalce yayımlanan ilk gazete, aynı zamanda ülkenin ilk süreli yayınıydı. Sıkı denetim altında çıkmasına rağmen Nepalce'nin standart yazı dili hâline gelmesinde belirleyici rol oynadı.", ic_not_d:"LAB-3112 d’den taşındı: [Nepal — Rana]",
  kaynak:"John Whelpton, A History of Nepal (Cambridge 2005) (archive.org, tam metin okundu): Dev Shamsher (1901) Nepal'in ilk gazetesi Gorkhapatra'yi kurdu; Chandra Shamsher 1901'den itibaren maharaja" },

{ kimlik:"m-017261","toprak":false,  taraflar:["nepal"], t:"1918-01-01", b:"Tri-Chandra Koleji açıldı: Nepal'in ilk yüksek öğretim kurumu", tur:"bilim", onem:4, dunya:2, kapsam:"ic",
  etiket:["egitim","kurum","konu-burokrasi","konu-bilim","konu-egitim"], yer_id:"Katmandu",
  d:"Başvezir Çandra Şemşer'in kurdurduğu kolej, o güne kadar yüksek öğrenim için Hindistan'a gitmek zorunda kalan Nepallilere ülke içinde imkân sağladı. Rivayete göre Çandra Şemşer koleji açarken 'kendi tabutuma çivi çakıyorum' demiştir — ve haklı çıktı: Rana karşıtı hareketin kadroları buradan yetişti.", ic_not_d:"LAB-3112 d’den taşındı: [Nepal — Rana]",
  kaynak:"bulunamadı — dayanak: John Whelpton, A History of Nepal; 19.12.2026: yeni kaynak okunmadı" },

{ kimlik:"m-017563","toprak":false,  taraflar:["nepal"], t:"1920-07-01", b:"Nepal'de sati (dul yakma) yasaklandı", tur:"sosyal", onem:5, dunya:3, kapsam:"ic",
  etiket:["sosyal","hukuk","kadin","konu-sosyal","konu-hukuk"], yer_id:"Katmandu",
  d:"Çandra Şemşer'in ilânıyla, kocası ölen kadınların yakılması suç sayıldı. Hindistan'da 1829'da yasaklanan uygulamanın Nepal'de doksan yıl daha sürmesi, ülkenin dışa kapalılığının toplumsal bedelidir.", ic_not_d:"LAB-3112 d’den taşındı: [Nepal — Rana]",
  kaynak:"Landon, Nepal II (1928) Ek (Chandra Sham Sher'in Nepal'e dair bildirisi): 'In 1920 sati ... was definitely and resolutely forbidden by the Nepalese Government'; Whelpton (2005) s.~ sözlük: Chandra Shamsher sati'nin resmî kaldırılmasından sorumlu (tarih vermez)" },

// ── TRAVANKUR ──────────────────────────────────────────────────────────────

{ kimlik:"m-011969","toprak":false,  taraflar:["travankur"], t:"1601-01-01", b:"Padmanâbhapuram Sarayı'nın ahşap yapıları yükseldi", tur:"kultur", onem:4, dunya:2, kapsam:"ic",
  etiket:["mimari","saray","kultur","imar","konu-hanedan","konu-kultur","konu-imar"], yer_id:"Trivandrum (Thiruvananthapuram)",
  d:"Muson yağmurlarına göre tasarlanmış, taş temel üzerine tamamen ahşaptan kurulan saray, Kerala mimarîsinin en büyük örneğidir. Eğimli çatılar, oyma tavanlar ve doğal havalandırma, iklimin mimarîyi nasıl belirlediğinin ders kitabı örneğidir. (Padmanâbhapuram, Trivandrum'un güneyindedir.)", ic_not_d:"yer_id yakın kayıtlı yerleşime bağlandı; konum açıklaması okur metninde bırakıldı · LAB-3112 d’den taşındı: [Travankur — Venâd]",
  kaynak:"bulunamadı — dayanak: A. Sreedhara Menon, A Survey of Kerala History; Percy Brown, Indian Architecture (Hindu dönemi); 19.12.2026: yeni kaynak okunmadı" },

{ kimlik:"m-012530","toprak":false,  taraflar:["travankur"], t:"1650-01-01", b:"Kottârakkara'da Râmanâttam doğdu: Kathakali'nin başlangıcı", tur:"kultur", onem:5, dunya:3, kapsam:"ic",
  etiket:["kultur","tiyatro","dans","konu-kisiler","konu-sanat","konu-kultur"], yer_id:"Kolam (Quilon)",
  d:"Kottârakkara racasının Râmâyana'yı sahnelemek için geliştirdiği oyun biçimi, yüz boyama, el işaretleri (mudra) ve davul eşliğiyle Kathakali'ye dönüştü. Hindistan'ın en tanınan klasik tiyatro geleneklerinden biri, bir taşra sarayının kültürel rekabetinden doğdu. (Kottârakkara, Kolam'ın doğusundadır.)", ic_not_d:"yer_id yakın kayıtlı yerleşime bağlandı; konum açıklaması okur metninde bırakıldı · LAB-3112 d’den taşındı: [Travankur — Venâd]",
  kaynak:"bulunamadı — dayanak: A. Sreedhara Menon, A Survey of Kerala History; Farley Richmond v.dğr., Indian Theatre: Traditions of Performance; 19.12.2026: yeni kaynak okunmadı" },

{ kimlik:"m-014684","toprak":false,  taraflar:["travankur"], t:"1813-01-01", b:"Travankur'da çiçek aşısı uygulaması başladı", tur:"bilim", onem:4, dunya:3, kapsam:"ic",
  etiket:["tip","saglik","reform","konu-bilim","konu-islahat"], yer_id:"Trivandrum (Thiruvananthapuram)",
  d:"Krallık, hânedan üyelerinden başlayarak yaygın aşılama programı yürüttü. Jenner'in yönteminin bulunuşundan sadece on beş yıl sonra bir Hint prensliğinde devlet eliyle uygulanması, Travankur'un XIX. yüzyıl boyunca sağlık ve eğitimde öne çıkmasının ilk işaretidir.", ic_not_d:"LAB-3112 d’den taşındı: [Travankur]",
  kaynak:"T. K. Velu Pillai, The Travancore State Manual, IV (Trivandrum 1940) (archive.org in.ernet.dli.2015.93848, tam metin okundu): Travancore Regenti Gouri Parvathi Bayi cicek asisi bolumunu 988 M.E. (~1812/13)'de kurdu" },

{ kimlik:"m-014897","toprak":false,  taraflar:["travankur"], t:"1821-10-01", b:"Kottayam'da matbaa kuruldu; Malayalam basılı kitapla tanıştı", tur:"kultur", onem:5, dunya:3, kapsam:"ic",
  etiket:["matbaa","dil","egitim","imar","islahat","konu-bilim","konu-kultur","konu-imar","konu-egitim","konu-islahat"], yer_id:"Koçin (Kochi)",
  d:"Misyoner Benjamin Bailey'nin döktüğü Malayalam harfleriyle çalışan matbaa, dilin ilk sözlüğünü ve okul kitaplarını bastı. Basılı Malayalam, Kerala'nın yüksek okuryazarlık geleneğinin teknik temeli oldu. (Kottayam, Koçin'in güneydoğusundadır.)", ic_not_d:"yer_id yakın kayıtlı yerleşime bağlandı; konum açıklaması okur metninde bırakıldı · LAB-3112 d’den taşındı: [Travankur]",
  kaynak:"[I. H.] Hacker, A Hundred Years in Travancore 1806-1906 (London 1908; archive.org ahundredyearsin00hackgoog tam metin): Mead 1820'de Nagercoil'de matbaa kurdu, 'the first printing press ever introduced into Travancore, preceding the Kottayam press by about a year'" },

{ kimlik:"m-015231","toprak":false,  taraflar:["travankur"], t:"1837-01-01", b:"Trivandrum Rasathanesi kuruldu", tur:"bilim", onem:4, dunya:3, kapsam:"ic",
  etiket:["astronomi","bilim","kurum","imar","konu-burokrasi","konu-bilim","konu-imar"], yer_id:"Trivandrum (Thiruvananthapuram)",
  d:"Svâti Tirunal'in himayesinde John Caldecott tarafından kurulan rasathane, yer manyetizması ve meteoroloji ölçümleriyle uluslararası ağlara veri sağladı. Bir Hint prensliğinin kendi parasıyla kurduğu ilk modern bilim kurumlarındandır.", ic_not_d:"LAB-3112 d’den taşındı: [Travankur]",
  kaynak:"P. Shungoonny Menon, A History of Travancore (1878), https://archive.org/details/ahistorytravanc00menogoog · Encyclopaedia Britannica 11. baskı (1911) «Trivandrum», https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Trivandrum (19.12.2026 okundu). Kaynağın verdiği: Rasathane Trivandrum'da kuruldu, başına Caldecott geçti; okunan pasajda yıl yok [olay teyitli; tarih teyitsiz]" },

{ kimlik:"m-015400", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] TARİH (30.12.2026 HAVVA, ay düzeyi): P. Shungoonny Menon, A History of Travancore (1878), s. 437-440: Aralik 1846","toprak":false,  taraflar:["travankur"], t:"1846-12-01", b:"Svâti Tirunal'in ölümüyle Karnatik müziğinde bir dönem kapandı", tur:"kultur", onem:4, dunya:2, kapsam:"ic",
  etiket:["muzik","kultur","olum","konu-kisiler","konu-sanat","konu-kultur"], yer_id:"Trivandrum (Thiruvananthapuram)",
  d:"Kendisi de dört yüzü aşkın eser besteleyen kral, Tanjavur'dan gelen müzisyenleri sarayında toplayarak Travankur'u Güney Hindistan müziğinin merkezlerinden biri yaptı. Hükümdarın bizzat besteci olması, prenslik saraylarının sanat hâmiliğinde ne kadar ileri gidebildiğini gösterir.", ic_not_d:"LAB-3112 d’den taşındı: [Travankur]",
  kaynak:"P. Shungoonny Menon, A History of Travancore (1878), https://archive.org/details/ahistorytravanc00menogoog (19.12.2026 okundu). Kaynağın verdiği: Mihrace 1846'da öldü; son hastalık günü 25 Aralık 1846 [yalnız yıl teyitli; gün teyitsiz] · TARİH: P. Shungoonny Menon, A History of Travancore (1878), s. 437-440: Aralik 1846" },

// ── MANİPUR ────────────────────────────────────────────────────────────────

{ kimlik:"m-013959","toprak":false,  taraflar:["manipur"], t:"1779-01-01", b:"Bhâgyaçandra Ras Lîlâ dansını oluşturdu: Manipûrî klasik dansı doğdu", tur:"kultur", onem:5, dunya:3, kapsam:"ic",
  etiket:["dans","kultur","din","konu-kisiler","konu-din","konu-sanat","konu-kultur"], yer_id:"İmphâl (Manipûr)",
  d:"Burma sürgününden dönen kral, Krişna tapınmasını Meitei dans geleneğiyle birleştirerek yeni bir sahne biçimi kurdu. Yumuşak hareketleri ve işlemeli kostümüyle Manipûrî, Hindistan'ın sekiz klasik dansından biri olarak kabul edilir — Vaişnava dönüşümünün en kalıcı ürünü bir savaş değil bir danstır.", ic_not_d:"LAB-3112 d’den taşındı: [Manipûr — Ningthouca]",
  kaynak:"bulunamadı — dayanak: Gangmumei Kamei, A History of Manipur; Saryu Doshi, Manipuri dansı üzerine çalışmaları; 19.12.2026: yeni kaynak okunmadı" },

{ kimlik:"m-015656","toprak":false,  taraflar:["manipur"], t:"1859-01-01", b:"Manipûr'un Sagol Kangcei oyunu modern poloya kaynaklık etti", tur:"sosyal", onem:3, dunya:3, kapsam:"dis",
  etiket:["spor","kultur","etkilesim","konu-kultur","konu-spor","konu-sosyal"], yer_id:"İmphâl (Manipûr)",
  d:"Vadide yüzyıllardır oynanan atlı sopa oyunu, Silçar'daki İngiliz çay plantasyonu görevlilerinin dikkatini çekti ve kurulan ilk kulüp oyunu 'polo' adıyla dünyaya yaydı. Küçük bir dağ krallığının gündelik eğlencesi, bir asır içinde küresel bir spora dönüştü.", ic_not_d:"LAB-3112 d’den taşındı: [Manipûr]",
  kaynak:"bulunamadı — dayanak: Gangmumei Kamei, A History of Manipur; H. Chatterjee, polo tarihi üzerine derlemeler; 19.12.2026: EB1911'de arandı, tarih bulunamadı" },

{ kimlik:"m-016429","toprak":false,  taraflar:["manipur"], t:"1891-01-01", b:"Çeitharol Kumbaba vakayinâmesi kesintisiz kaydını sürdürdü", tur:"kultur", onem:4, dunya:2, kapsam:"ic",
  etiket:["tarih","kitap","kultur","konu-kultur"], yer_id:"İmphâl (Manipûr)",
  d:"Saray müverrihlerinin yüzyıllardır tuttuğu vakayinâme, bağımsızlığın kaybedildiği yılı da kaydetti. Güneydoğu Asya'da bu kadar uzun ve düzenli tutulmuş yerli kayıt azdır; Manipûr tarihinin yazılabilmesi doğrudan bu deftere bağlıdır.", ic_not_d:"LAB-3112 d’den taşındı: [Manipûr]",
  kaynak:"bulunamadı — dayanak: Saroj N. Arambam Parratt, The Court Chronicle of the Kings of Manipur: Cheitharon Kumpapa (Routledge); 19.12.2026: yeni kaynak okunmadı" }

];
