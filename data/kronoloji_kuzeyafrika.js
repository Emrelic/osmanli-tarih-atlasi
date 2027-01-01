// =====================================================================
// KUZEY AFRİKA — DEVLET KRONOLOJİLERİ (ilk tur, 22 Ağustos 2026)
// Beş künye: merini · sadi (+ fas'ın Alevî devamı) · hafsi · zeyyani ·
// trablusgarp-ocagi
// =====================================================================
// ⚠️ HENÜZ CANLI DEĞİL. index.html'e ve arac/girdi.py'ye bağlanmadı;
//    devletler.js'teki künyelerle birleştirmeyi koordinatör yapar.
//    Bu dosya devletler.js'e DOKUNMAZ.
//
// ── NİÇİN VAR ──────────────────────────────────────────────────────
// Fas, Osmanlı'nın hiçbir dönemde alamadığı tek Kuzey Afrika devleti
// (Vâdilmehâzin 1578). Hafsî (Tunus) ve Zeyyânî (Tilimsan) ise
// Osmanlı-İspanya çekişmesinin sahnesi; Trablusgarp Ocağı üçüncü ocak.
// Bugüne dek atlasta bu coğrafya yalnız "Barbaros şunu aldı" diye
// görünüyordu.
//
// ── onem / dunya ─────────────────────────────────────────────────
// onem  BU KÜNYENİN kendi tarihi için ağırlık (künyeden künyeye değişir,
//       "kötü/iyi" skalası DEĞİL — bir hanedanın SONU da onem:5'tir)
// dunya OLAYIN kendisine ait, HER DOSYADA AYNI olmak zorunda
//   5 çağ kapatan/açan, bölge dışını değiştiren
//   4 iki+ büyük gücün sınırını değiştiren (Vâdilmehâzin, Rio Salado,
//     Tunus'un el değiştirmeleri, ABD-Trablus savaşları)
//   3 iki devlet arası kalıcı etkili savaş/antlaşma
//   2 bölgesel etki (Merini-Zeyyani sınır çekişmeleri)
//   1 yalnız iç mesele
// ⚠️ Bu dosya dunya değerlerini İLK KEZ atıyor; data/olaylar*.js ve
//    savaslar.js ile ÇAPRAZ KONTROL EDİLMEDİ — ölçmedim, yazıyorum.
//
// ── yer_id — ÖLÇÜLEN BOŞLUKLAR (rapora da yazıldı) ──────────────────
// VAR: Fas (Fez) · Merakeş · Rabat · Agadir · Tanca · Sebte (Ceuta) ·
//      Tunus · Sûse · Mehdiye · Cerbe (Djerba) · Cezayir · Oran ·
//      Tilimsan · Trablus · Bingazi · Derne · Tobruk · Murzuk (Fizan) ·
//      Gao · Timbuktu
// YOK (yer_id:"" bırakıldı, koordinatöre bildirildi):
//      Sûs bölgesi (Sâdî doğuş yeri) · Sicilmâse · Selâ · Fâzâz ·
//      Vâdilmehâzin/Ksar el-Kebir (1578 SAVAŞ ALANI — önemli eksik) ·
//      Meknas/Miknas (Mevlây İsmâil başkenti) · Safi · Azemmûr · Bâdis ·
//      Kasrüssagīr
//
// ── kaynak ────────────────────────────────────────────────────────
// Birincil TDV: meriniler · sadiler · tunus · tilimsan · trablusgarp ·
// fas. Vikipedi kullanılmadı.
// =====================================================================

window.KRONOLOJI_KUZEYAFRIKA = [

// ══════════════════════════════════════════════════════════════════
// I. MERÎNÎLER (1196-1549)
// ══════════════════════════════════════════════════════════════════

{ taraflar: ["merini"], kimlik:"m-006267","toprak":true,  t:"1196-01-01", b:"Abdülhak b. Mahyû, Zenâte Merînî boyunun beyliğini kurdu", tur:"kurulus", onem:5, dunya:1, kapsam:"ic", yer_id:"",
  etiket:["hanedan","konu-siyasi","konu-hanedan"],
  d:"Abdülhak, henüz Muvahhid hizmetindeyken Zenâte Berberî boyu Merînîlerin beyliğini kurdu; hanedanın kuruluşu olarak kabul edilir. Bağımsızlaşma bir asrı bulacak bir sürece yayıldı.",
  kaynak:"TDV `meriniler`: 592/1196'da Abdülhak tahta geçti, hanedanın kurucusu olarak kabul edildi" },

{ kimlik:"m-006604","toprak":false,  taraflar:["merini"], t:"1216-01-01", b:"Tâze'de Muvahhid ordusuna zafer", tur:"savas", onem:3, dunya:1, kapsam:"dis", 
  etiket:["askeri","konu-askeri"],
  d:"Merînîler 20.000 kişilik bir Muvahhid ordusunu Tâze'de yenilgiye uğrattı; bağımsızlaşma sürecinin ilk büyük askerî başarısı.",
  kaynak:"TDV `meriniler`: \"613 (1216) yılında üzerlerine gönderilen 20.000 kişilik Muvahhid ordusunu yenip Tâze’yi (Tâzâ) ele geçirdiler.\"", yer_id:"Tâze (Taza)" },

{ kimlik:"m-007224","toprak":false,  taraflar:["merini"], t:"1255-01-01", b:"Fas yakınlarında ikinci büyük Muvahhid zaferi", tur:"savas", onem:4, dunya:2, kapsam:"dis", 
  etiket:["askeri","konu-askeri"],
  d:"80.000 kişilik bir Muvahhid ordusu Fas yakınlarında mağlûp edildi; Merînîlerin kuzey Fas'taki üstünlüğü perçinlendi.",
  kaynak:"TDV `meriniler`: \"653 (1255) yılında 80.000 kişilik Muvahhid ordusunu Fas yakınlarında mağlûp etti.\"", yer_id:"Fas (Fez)" },

{ kimlik:"m-007277","toprak":false,  odak_yer:["Fas"], taraflar:["merini"], t:"1258-01-01", b:"Ebû Yûsuf Ya'kūb saltanata geçti", tur:"hanedan", onem:4, dunya:1, kapsam:"ic", yer_id:"",
  etiket:["hanedan","konu-hanedan"],
  d:"Hanedanın en güçlü hükümdarlarından Ebû Yûsuf Ya'kūb saltanata geçti; onun döneminde Muvahhid Devleti kesin olarak sona erdirilecek ve Endülüs'e büyük seferler düzenlenecekti.",
  kaynak:"TDV `meriniler`: 656/1258'de Ebû Yûsuf Ya'kūb saltanata geçti" },

{ kimlik:"m-007490","toprak":true,  taraflar:["merini"], t:"1270-01-01", b:"Merakeş alınarak Muvahhidler Devleti sona erdirildi", tur:"toprak-kazanc", onem:5, dunya:3, kapsam:"dis", yer_id:"Merakeş",
  etiket:["askeri","toprak-kazanc","konu-askeri"],
  d:"Ebû Yûsuf Ya'kūb Merakeş'i ele geçirerek bir asırdır Kuzey Afrika ve Endülüs'e hükmeden Muvahhidler Devleti'ni tarihe gömdü; Merînîler artık bölgenin tek hâkimiydi.",
  kaynak:"TDV `meriniler`: 668/1270'te Merakeş ele geçirilerek Muvahhidler Devleti sona erdirildi" },

{ taraflar: ["merini"], kimlik:"m-007551","toprak":true,  t:"1274-01-01", b:"Tanca ve Sebte zaptedildi", tur:"toprak-kazanc", onem:3, dunya:1, kapsam:"dis", yer_id:"Tanca",
  etiket:["askeri","toprak-kazanc","konu-askeri"],
  d:"Merînîler, Cebelitârık Boğazı'na hâkim iki liman şehri Tanca ve Sebte'yi ele geçirerek Endülüs'e geçiş kapısını denetim altına aldı.",
  kaynak:"TDV `meriniler`: 672/1273-74'te Tanca ve Sebte zaptedildi" },

{ kimlik:"m-007568","toprak":false,  taraflar:["merini"], t:"1275-09-08", b:"İsticce'de Kastilya ordusuna zafer (Endülüs seferi)", tur:"savas", onem:4, dunya:3, kapsam:"dis", yer_id:"",
  etiket:["askeri","konu-askeri"],
  d:"Ebû Yûsuf Ya'kūb'un Endülüs'teki Nasrîlere yardıma çıkan ilk büyük seferi, İsticce (Ecija) yakınlarında Kastilya ordusunu bozguna uğrattı.",
  kaynak:"TDV `meriniler`: 15 Rebîülevvel 674/8 Eylül 1275'te İsticce savaşında Kastilya ordusunu mağlûp etti", yer_kon:[37.5417,-5.0819] },

{ kimlik:"m-008314", toprak:false, taraflar:["merini", "granada", "kastilya"], t:"1340-10-30", b:"Rio Salado'da (Tarîf) Kastilya-Portekiz ittifakına yenilgi", tur:"savas", onem:5, dunya:4, kapsam:"dis", yer_id:"", etiket:["askeri", "toprak-kayip", "konu-askeri"], d:"Ebü'l-Hasan'ın büyük Endülüs ordusu, Tarîf yakınında XI. Alfonso (Kastilya) ile IV. Alfonso'nun (Portekiz) birleşik kuvvetlerine yenildi. Yenilgi Merînîlerin Endülüs'e askerî müdahale kapasitesini kalıcı olarak kırdı ve Reconquista'nın önündeki son büyük Müslüman deniz aşırı ordusunu tasfiye etti.", kaynak:"TDV `meriniler`: \"Ancak Nasrî Sultanı Ebü’l-Haccâc I. Yûsuf kumandasındaki birliklerin kendisine katılmasına rağmen Tarîf civarında Kastilya Kralı XI. Alfonso ve Portekiz Kralı IV. Alfonso’nun birleşik kuvvetleri karşısında yenildi (8 Cemâziyelevvel 741 / 30 Ekim 1340).\"", yer_kon:[36.0128, -5.6076], odak_yer:["Motril"], ic_not_ikiz:"İKİZ-0101: aynı olayı anlatan maddeler birleştirildi. «Nasrî-Merînî müttefik kuvvetleri Río Salado'da Kastilya-Aragon-Portekiz ittifakına ağır yenildi; Tarîf kuşatması kaldırıldı; Cezîretülhadrâ 1344'te kaybedildi ve barış yapıldı» (m-023870, devletler.js, 1340-10-30) notu: eski b: Nasrî-Merînî müttefik kuvvetleri Río Salado'da Kastilya-Aragon-Portekiz ittifakına ağır yenildi; Cezîretülhadrâ ve Tarîf kaybedildi, 1344'te barış yapıldı (TDV nasriler, olayı isimsiz anlatıyor; tam gün Britannica 'Battle of Río Salado' — taneciklik boşluğu) | Tarîf 13 Ekim 1292'den beri Kastilya'daydı (J. A. Ortega Espinosa, Almoraima 60, 2024; atlas noktası aynı), 1340'ta kaybedilmedi: başlık düzeltildi (GEZI-IBERYA-KALAN-3112). ‖ «Río Salado Savaşı'nda Merînî-Gırnata ittifakını yendi» (m-023871, devletler.js, 1340-10-30)" },

{ kimlik:"m-007491","toprak":true,  taraflar:["merini"], t:"1270-01-01", b:"Abdülvâdîler (Zeyyânîler) bağımsızlaşarak Tilimsan'ı kurdu", tur:"toprak-kayip", onem:3, dunya:2, kapsam:"dis", yer_id:"Tilimsan",
  etiket:["toprak-kayip","konu-askeri"],
  d:"Merînîler Abdülvâdîlere yenilerek Tilimsan çevresindeki denetimini kaybetti; bölgede üçüncü büyük Berberî hanedanı (Zeyyânîler) bağımsızlaştı.",
  kaynak:"TDV `meriniler`: \"668/1270'te Abdülvâdîlere yenilip onlar bağımsız hale geldi\" · bkz. [[zeyyani]]" },

{ kimlik:"m-007956","toprak":false,  taraflar:["merini"], t:"1307-01-01", b:"Sekiz yıllık Tilimsan kuşatması ve sultanın suikastle ölümü", tur:"savas", onem:4, dunya:2, kapsam:"dis", yer_id:"Tilimsan",
  etiket:["askeri","kusatma","konu-askeri","konu-kisiler"],
  d:"Ebû Ya'kūb Yûsuf'un Tilimsan kuşatması sekiz yıl üç ay sürdü, şehir teslim edilmedi; kuşatma sırasında sultan suikaste kurban gitti.",
  kaynak:"TDV `meriniler`: 706/1306-1307'de Tilimsan kuşatması 8 yıl 3 ay sürdü; suikasta uğrayıp öldü" },

{ kimlik:"m-008264","toprak":true,  taraflar:["merini","zeyyani"], t:"1337-01-01", b:"Tilimsan ele geçirilerek Abdülvâdîler hâkimiyeti (geçici) sona erdi", tur:"toprak-kazanc", onem:4, dunya:2, kapsam:"dis", yer_id:"Tilimsan",
  etiket:["askeri","toprak-kazanc","konu-askeri"],
  ic_not_ham_d:"Ebü'l-Hasan Ali, Tilimsan'ı ele geçirerek Abdülvâdî hâkimiyetine son verdi; on yıl sürecek bir Merînî ilhak dönemi başladı. Şehir 1348'de yine Abdülvâdîlere dönecekti (bkz. [[zeyyani]]).", d:"Ebü'l-Hasan Ali, Tilimsan'ı ele geçirerek Abdülvâdî hâkimiyetine son verdi; on yıl sürecek bir Merînî ilhak dönemi başladı. Şehir 1348'de yine Abdülvâdîlere dönecekti.",
  kaynak:"TDV `meriniler`: 737/1337'de Tilimsan ele geçirilerek Abdülvâdîler hâkimiyeti sona erdirildi", ic_not_ikiz:"LAB2-3112 birleştirme: kronoloji_kuzeyafrika.js dosyasındaki 1337-01-01 «Merînîler Tilimsan'ı ele geçirdi» kaydı aynı olaydı, buraya alındı. Birleşen kaydın kaynağı: TDV `tilimsan`: Merînî fethi (1337) · bkz. TDV `meriniler`. ic_not_d: LAB2-3112 d’den taşındı: bkz. [[merini]] — aynı olay, dunya değeri o dosyayla tutarlı. || HAVVA1850-0101: 1337-01-01 «Merinîler Tilimsan'ı kısa süreliğine ele geçirdi» kaydı aynı olaydı, buraya birleştirildi." },

{ kimlik:"m-008396","yer":"Tunus, Annaba, Gabes, Nefta, Kafsa","odak_yer":["Tunus","Annaba","Gabes","Nefta","Kafsa"], "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] gezi-arap5 30.12.2026 · TOPRAK1-0101: yeni işgal dilimlerinin yerleri eklendi. · Koşu 1231b'ye yetişmedi; 1231b'den sonraki ilk tam koşuda görünür. · KUSUR6-0101: silinen m-981099 ile birleştirildi (aynı kaynak, s.291-292: Kafsa ve Gabes beyleri ile öteki Cerîd şeyhleri); Nefta metinde adıyla geçmez, Cerîd içinde sayıldı (BEYANLI YAKLAŞIKLIK). · KUSUR6-0101: yeni işgal dilimlerinin yerleri eklendi.","toprak":true,  taraflar:["merini"], t:"1347-09-15", b:"Tunus'a girilip Hafsî toprakları alındı", tur:"toprak-kazanc", onem:4, dunya:3, kapsam:"dis", yer_id:"Tunus",
  etiket:["askeri","toprak-kazanc","konu-askeri"],
  d:"Ebü'l-Hasan Ali'nin ordusu 15 Eylül 1347'de Tunus'a girdi. Bicâye, Kostantîne ve Annaba ile güneydeki Kafsa, Gabes ve Cerîd şehirleri de ona bağlandı; Merînî gücü kısa süreliğine bütün Mağrib'e yayıldı.",
  kaynak:"E. Mercier, Histoire de l'Afrique septentrionale II (1888), s. 291-292 (OKUNDU; İbn Haldûn'a dayanır): Ebü'l-Hasan yazın Bicâye ve Kostantîne'yi aldı, 15 Eylül 1347'de Tunus'a girdi; Biskra ve Cerîd şeyhleri de bağlılık bildirdi. İki şehrin alınış günü metinde yok, Tunus'un günüyle yazıldı · önceki: TDV `meriniler`: 748/1347'de Tunus şehrine girerek Hafsîlerin topraklarını aldı · E. Mercier, Histoire de l'Afrique septentrionale II (Paris 1888; archive.org histoiredelafriq02merc_0, okundu), s.291-292","gun":"15 Eylül 1347","kesinlik":"gun"},

{ kimlik:"m-008419", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] E. Mercier, Histoire de l'Afrique septentrionale II (1888), s. 297-298 (OKUNDU; İbn Haldûn'a dayanır): Ebû Saîd Osman 1348 Eylül'ünün sonunda Tilimsan'a girdi; ay hassasiyeti. Kayrevan savaşı 10 Nisan'da olduğu için yıl başı günü olamazdı ¦ gezi-arap5 30.12.2026","toprak":true,  taraflar:["merini"], t:"1348-09-01", b:"Merînîler on yıllık Tilimsan hâkimiyetini kaybetti", tur:"toprak-kayip", onem:3, dunya:2, kapsam:"dis", yer_id:"Tilimsan",
  etiket:["toprak-kayip","konu-askeri"],
  d:"Abdülvâdîler Tilimsan'ı geri alarak on yıllık Merînî hâkimiyetine son verdi.",
  kaynak:"E. Mercier, Histoire de l'Afrique septentrionale II (1888), s. 297-298 (OKUNDU; İbn Haldûn'a dayanır): Ebû Saîd Osman 1348 Eylül'ünün sonunda Tilimsan'a girdi; ay düzeyinde. Kayrevan savaşı 10 Nisan'da olduğu için yıl başı günü olamazdı · önceki: TDV `meriniler`: \"Bu arada Abdülvâdîler de Tilimsân’ı geri alarak on yıl süren Merînî hâkimiyetinden kurtuldular (749/1348).\"","kesinlik":"ay","gun":"Eylül 1348 sonu"},

{ kimlik:"m-008485","ic_not":"TOPRAK1-0101: H79: 1357 olayları 'aynı yıl' diye anlatılıyordu.","toprak":true,  taraflar:["merini"], t:"1352-01-01", b:"Ebû İnân Tilimsan'a girdi, Abdülvâdîlerin ikinci hükümranlığı sona erdi", tur:"toprak-kazanc", onem:4, dunya:2, kapsam:"dis", yer_id:"Tilimsan",
  etiket:["askeri","toprak-kazanc","konu-askeri"],
  d:"Ebû İnân, babası Ebü'l-Hasan'ın işini tamamlayıp Tilimsan'ı yeniden ilhak etti ve Abdülvâdîlerin ikinci hükümranlığına son verdi. Kostantîne ile Tunus'a beş yıl sonra, 1357'de yürüdü.",
  kaynak:"TDV `meriniler` (kayıttaki alıntı) · E. Mercier, Histoire de l'Afrique septentrionale II (Paris 1888; archive.org histoiredelafriq02merc_0, okundu), XVIII. bölüm: Kostantîne temmuz-ağustos, Tunus ağustos-eylül 1357" },

{ kimlik:"m-008461","toprak":false,  odak_yer:["Fas"], taraflar:["merini"], t:"1350-01-01", b:"Ebû İnân babasını tahttan feragate zorladı", tur:"isyan", onem:3, dunya:1, kapsam:"ic", yer_id:"",
  etiket:["isyan","hanedan","konu-isyan","konu-hanedan"],
  d:"Ebû İnân, Medgūsa'da (Ümmürrebî vadisi) babası Ebü'l-Hasan'ı tahttan feragate mecbur ederek iktidarı ele geçirdi.",
  kaynak:"TDV `meriniler`: \"Ebû İnân Ümmürrebî vadisinde (Medgūsa) cereyan eden savaştan galip çıkarak Cebelülhintâte’ye sığınan babasını tahttan feragate mecbur etti (751/1350).\"" },

{ kimlik:"m-008555","toprak":false,  odak_yer:["Fas"], taraflar:["merini"], t:"1358-01-01", b:"Ebû İnân boğularak öldürüldü", tur:"olum", onem:4, dunya:1, kapsam:"ic", yer_id:"",
  etiket:["hanedan","konu-kisiler","konu-hanedan"],
  d:"Merînî gücünün zirvesindeki hükümdar Ebû İnân sarayında boğularak öldürüldü; ölümünün ardından hanedan on yıllar sürecek bir taht kavgaları dönemine girdi.",
  kaynak:"TDV `meriniler`: 759/1358'de Ebû İnân boğularak öldü" },

{ kimlik:"m-009218","ic_not":"TOPRAK1-0101: H85: Fas veride kesintisiz Merînî; Mercier üstünlük ve armağan alışverişi yazar, ilhak yazmaz. · KUSUR6-0101: yıl çelişkili: TDV 812/1409; Mercier II s.398 Ebû Fâris'in Merînî ülkesine girişini 1431 Tilimsan seferine bağlar (Ç-KUSUR6-0101-1).","toprak":false,  taraflar:["merini"], t:"1409-01-01", b:"Hafsî sultanının Fas’a yürüyüşü", tur:"toprak-kayip", onem:5, dunya:2, kapsam:"dis", yer_id:"Fas (Fez)",
  etiket:["toprak-kayip","konu-askeri"],
  d:"Hafsî sultanı Ebû Fâris Fas üzerine yürüdü. Hafsîlerin Kuzey Afrika'daki üstünlüğü bu yıllarda belirginleşti; Merînî hanedanı Fas'ta kalsa da eski gücünü yitirdi.",
  kaynak:"TDV `meriniler` (kayıttaki alıntı: 812/1409) · E. Mercier, Histoire de l'Afrique septentrionale II (Paris 1888; archive.org histoiredelafriq02merc_0, okundu), Abou-Farès bölümü" },

/* m-009297 mükerrer, silindi: m-009303 ile aynı olay (Sebte 21.8.1415) (30.12.2026) */

{ kimlik:"m-009791","toprak":true,  taraflar:["merini"], t:"1458-01-01", b:"Kasrüssagīr Portekizlilerin eline geçti", tur:"toprak-kayip", onem:3, dunya:2, kapsam:"dis", yer_id:"",
  etiket:["toprak-kayip","konu-askeri"],
  d:"Portekiz kıyı işgallerini sürdürerek Kasrüssagīr'i ele geçirdi.",
  kaynak:"TDV `meriniler`: \"Kasrüssagīr (Kasrımasmûde) şehri (862/1458) ve Tanca (869/1465) Portekizliler’in eline geçti.\"", yer_kon:[35.8494,-5.5667] },

{ kimlik:"m-009874","toprak":true,  taraflar:["merini"], t:"1465-01-01", b:"Son Merînî sultanı Abdülhak öldürüldü, hanedan sona erdi", tur:"son", onem:5, dunya:3, kapsam:"dis", yer_id:"Fas (Fez)",
  etiket:["toprak-kayip","hanedan","konu-askeri","konu-siyasi","konu-kisiler","konu-hanedan"],
  d:"Fas'ta çıkan ayaklanmada son Merînî sultanı Abdülhak öldürüldü ve hanedan sona erdi. Şehri altı yıl kadar şerif Muhammed b. İmrân yönetti; sonra iktidar eski Merînî vezirleri Vattâsîlere geçti.",
  kaynak:"TDV `meriniler`: \"869/1465'te Merînî Sultanı Abdülhak öldürülerek Merînîler Devleti sona erdi\" · M. García-Arenal, «The revolution of Fās in 869/1465 and the death of Sultan 'Abd al-ḥaqq al-Marīnī», BSOAS 41 (1978), dipnotlar (Cambridge sayfasında okundu; gövde okunmadı)", ic_not:"[yalnız yıl teyitli; gün teyitsiz] Aynı TDV maddesi Tanca'nın işgalini de 1465'e koyar; Tanca 28 Ağustos 1471'de geçti (m-009965), bu cümle 30.12.2026'da maddeden çıkarıldı." },

{ kimlik:"m-007860", taraflar:["merini"], t:"1299-01-01", b:"Mansûre şehri kuruldu (Tilimsan kuşatması karargâhı)", tur:"kultur", onem:2, dunya:1, kapsam:"dis", 
  etiket:["mimari","kurum","imar","konu-burokrasi","konu-kultur","konu-imar"],
  d:"Sekiz yıl süren Tilimsan kuşatması sırasında ordugâh olarak Mansûre şehri kuruldu; köşkler, resmî binalar ve hamamlar inşa edildi — bir kuşatma karargâhının kalıcı şehre dönüşümü.",
  kaynak:"TDV `meriniler`: 698/1299'da Mansûre şehri kuruldu; bu sırada köşkler, binalar, hamamlar yapıldı", yer_id:"Tilimsan" },

{ kimlik:"m-008103","toprak":false,  taraflar:["merini"], t:"1323-01-01", b:"Medresetü'l-Attârîn inşa edildi", tur:"bilim", onem:2, dunya:1, kapsam:"ic", yer_id:"Fas (Fez)",
  etiket:["bilim","mimari","imar","konu-bilim","konu-imar","konu-egitim"],
  d:"Fas'ta, Merînî medrese mimarisinin özgün örneklerinden Medresetü'l-Attârîn inşa edildi; hanedan, başkentini bir ilim merkezine dönüştürme siyasetini bu tür kurumlarla sürdürdü.",
  kaynak:"TDV `meriniler`: \"723/1323'e ait kaynaklar Medresetü'l-Attârîn'in inşasını gösterir\"" },

{ kimlik:"m-007926","toprak":false,  odak_yer:["Fas"], taraflar:["merini"], t:"1304-01-01", b:"İlk resmî hac kafilesi yola çıktı", tur:"din", onem:2, dunya:1, kapsam:"dis", yer_id:"",
  etiket:["din","konu-din"],
  d:"Merînî hükümdarlığı himayesinde ilk resmî hac kafilesi Mekke'ye yola çıktı; hanedanın dinî meşruiyet ve hac yolu güvenliği siyasetinin erken bir göstergesi.",
  kaynak:"TDV `meriniler`: 703/1303-1304'te ilk hac kafilesi yola çıktı" },

// ══════════════════════════════════════════════════════════════════
// II. SÂDÎLER (1511-1659) — bkz. devletler.js id:"sadi"
// ══════════════════════════════════════════════════════════════════

{ taraflar: ["sadi"], kimlik:"m-010510","toprak":false,  t:"1511-01-01", b:"Muhammed b. Abdurrahman es-Sa'dî Sûs'ta cihad emîri ilân edildi", tur:"kurulus", onem:5, dunya:1, kapsam:"ic", yer_id:"",
  etiket:["hanedan","konu-siyasi","konu-hanedan"],
  d:"Muhammed b. Abdurrahman es-Sa'dî, Sûs bölgesinde elli kadar kabile reisinden biat alarak cihad emîri oldu — İber yarımadası ve Portekiz'in kıyı işgallerine karşı direniş söylemiyle yükselen Sâdî hanedanının başlangıcı.",
  kaynak:"TDV `sadiler`: 916/1511'de Muhammed b. Abdurrahman es-Sa'dî, Sûs bölgesinde cihad emîri olarak atandı", kapsam_genis:true, odak_yer:["Tarûdant"], ic_not_ikiz:"LAB2-3112 birleştirme: sadi künyesindeki 1511-01-01 «Muhammed, elli kadar kabile reisinden Sûs bölgesinin cihad emîri olarak biat aldı (916)» kaydı aynı olaydı, buraya alındı. Birleşen kaydın kaynağı (dayanak sayılmadı): yıl künyeden: TDV «Sa'dîler»: 916/1511 [yalnız yıl teyitli; gün teyitsiz]", ic_not:"LAB2-3112 (denetim): odak_yer Fas → Tarûdant: olay Sûs bölgesindedir, Tarûdant bölgenin atlastaki noktasıdır." },

{ kimlik:"m-010638","toprak":false,  odak_yer:["Fas"], taraflar:["sadi"], t:"1517-01-01", b:"Kurucunun vefatı, Ahmed el-A'rec tahta geçti", tur:"hanedan", onem:3, dunya:1, kapsam:"ic", yer_id:"",
  etiket:["hanedan","konu-kisiler","konu-hanedan"],
  d:"Hanedanın kurucusu Muhammed'in vefatının ardından oğlu Ahmed el-A'rec tahta geçti.",
  kaynak:"TDV `sadiler`: 923/1517'de Muhammed'in vefatı; Ahmed el-A'rec'in tahta geçmesi" },

{ kimlik:"m-010995","toprak":false,  odak_yer:["Fas"], taraflar:["sadi"], t:"1537-01-01", b:"Portekiz ile üç yıllık antlaşma", tur:"antlasma", onem:2, dunya:2, kapsam:"dis", yer_id:"",
  etiket:["diplomasi","antlasma","konu-diplomasi"],
  d:"Sâdîler, kıyı kalelerini elinde tutan Portekiz ile üç yıllık bir antlaşma imzaladı.",
  kaynak:"TDV `sadiler`: 1537'de Portekiz ile 3 yıllık antlaşma imzalanması" },

{ kimlik:"m-011066","toprak":true,  taraflar:["sadi"], t:"1541-01-01", b:"Agadir ele geçirildi, Safî ve Azemmûr Portekiz'ce boşaltıldı", tur:"toprak-kazanc", onem:4, dunya:3, kapsam:"dis", yer_id:"Agadir",
  etiket:["askeri","toprak-kazanc","konu-askeri"],
  d:"Sâdîler Agadir'i ele geçirdi ve Safî kalesini kuşattı; baskı altındaki Portekiz, Safî ve Azemmûr limanlarını tahliye etti — Fas kıyısındaki bir asırlık Portekiz varlığının geri çekilişi başladı.",
  kaynak:"TDV `sadiler`: \"1541'de Agādîr'in ele geçirilmesi\" · \"1541'de Safî Kalesi kuşatılması; Portekizlilerin Safî ve Azemmûr'u terketmesi\"" },

{ taraflar: ["sadi", "merini"], kimlik:"m-011166","toprak":true,  t:"1549-01-31", b:"Fas şehrine girilip Vattâsî hâkimiyetine son verildi", tur:"toprak-kazanc", onem:5, dunya:3, kapsam:"dis", yer_id:"Fas (Fez)",
  etiket:["askeri","toprak-kazanc","konu-askeri"],
  d:"Muhammed eş-Şeyh, Fas şehrine girerek Vattâsî hâkimiyetine son verdi; Sâdîler artık bütün Fas'ın tek hâkimiydi.",
  kaynak: "TDV «Vattâsîler»: 2 Muharrem 956 / 31 Ocak 1549; Castries, Les Sources inédites de l'Histoire du Maroc, Espagne I (Paris, 1921), s. 144-146, 155 n. 1: Yeni Fas 31 Ocak, Eski Fas 28 Ocak 1549 · TDV «sadiler»: 956/1549'da Fas şehrine giriş; Vattâsî hâkimiyetine son verilmesi", ic_not_d:"LAB2-3112 d’den taşındı: bkz. [[fas]] (ülke şemsiye kimliği bu tarihte başlıyor).", ic_not_ikiz:"LAB2-3112 birleştirme: sadi künyesindeki 1549-01-31 «Fas şehrine girip Vattâsî hâkimiyetine son verdi (956)» kaydı aynı olaydı, buraya alındı.", ic_not_kaynak:"LAB2-3112: kaynak alanından iç notlar ayıklandı; önceki: TDV «Vattâsîler»: 2 Muharrem 956 / 31 Ocak 1549; Castries, Les Sources inédites de l'Histoire du Maroc, Espagne I (Paris, 1921), s. 144-146, 155 n. 1: Yeni Fas 31 Ocak, Eski Fas 28 Ocak 1549 (OKUNDU) · gezi-arap4 30.12.2026 · önceki: TDV `sadiler`: 956/1549'da Fas şehrine giriş; Vattâsî hâkimiyetine son verilmesi" },

{ kimlik:"m-011318","toprak":false,  odak_yer:["Fas"], taraflar:["sadi"], t:"1557-01-01", b:"Muhammed eş-Şeyh Osmanlı ordusunca öldürüldü, Abdullah tahta geçti", tur:"olum", onem:5, dunya:3, kapsam:"dis", yer_id:"",
  etiket:["hanedan","konu-kisiler","konu-hanedan","konu-din"],
  d:"1554'te Osmanlıları Fas'tan çıkaran Muhammed eş-Şeyh, üç yıl sonra bir Osmanlı harekâtı sırasında öldürüldü; yerine oğlu Abdullah (Gālib-Billâh) geçti. Osmanlı-Sâdî çekişmesi bir kuşak daha sürecekti.", ic_not_d:"⚠️ Kaynağın verdiği yer adı ('Derna dağları') Trablusgarp'taki Derne ile KARIŞTIRILMASIN — Fas içinde bir yerdir, atlasın Derne noktasıyla eşleştirilmedi.",
  kaynak:"TDV `sadiler`: 964/1557'de Muhammed eş-Şeyh'in Osmanlı ordusu tarafından Derna dağlarında öldürülmesi · \"964/1557'de Abdullah (Gālib-Billâh) tahta geçişi\"" },

{ kimlik:"m-011421","toprak":true,  taraflar:["sadi"], t:"1564-01-01", b:"İspanyollar Bâdis'i ele geçirdi", tur:"toprak-kayip", onem:2, dunya:2, kapsam:"dis", 
  etiket:["toprak-kayip","konu-askeri"],
  d:"İspanya, Akdeniz kıyısındaki Bâdis adasını ele geçirdi.", ic_not_d:"(Bâdis'in TDV'de müstakil maddesi yok; bilgi `sadiler` maddesinden alındı.)",
  kaynak:"TDV `sadiler`: 1564'te İspanyolların Bâdis adasını ele geçirmesi", yer_id:"Bâdis (Peñón de Vélez)" },

{ kimlik:"m-011606", taraflar:["sadi"], t:"1576-01-01", b:"Osmanlı desteğiyle Abdülmelik Fas'a girdi", tur:"savas", onem:5, dunya:3, kapsam:"dis", yer_id:"Fas (Fez)",
  etiket:["askeri","hanedan","konu-askeri","konu-hanedan"],
  d:"Osmanlı kuvvetlerinin desteğiyle Abdülmelik Fas'a girdi; kısa süre sonra Mu'tasım unvanıyla tahta oturdu. Osmanlı-Sâdî ilişkisi bu kez bir düşmanlık değil ittifak biçimini aldı.",
  kaynak:"TDV `sadiler`: 983/1576'da Osmanlı kuvvetleriyle Abdülmelik'in Fas'a girişi · \"19 Rebîülâhir 984/16 Temmuz 1576'da Abdülmelik'in Mu'tasım unvanıyla tahta oturması\"" },

{ kimlik:"m-011649","toprak":false,  taraflar:["sadi"], t:"1578-08-04", b:"Vâdilmehâzin (Üç Kral) Savaşı — Portekiz Haçlı ordusu imha edildi", tur:"savas", onem:5, dunya:4, kapsam:"dis", yer_id:"",
  etiket:["askeri","toprak-kayip","konu-askeri"],
  d:"Portekiz Kralı Sebastião'nun bizzat başında bulunduğu Haçlı ordusu Vâdilmehâzin'de (Alcácer Quibir) bozguna uğratıldı; kral savaş alanında öldü, Abdülmelik de aynı gün hastalıktan öldü, Ahmed el-Mansûr tahta geçti. Portekiz tahtı vâris bırakmadan boşaldı ve iki yıl sonra İspanya Kralı II. Felipe Portekiz tacını ele geçirdi (1580 İber Birliği) — savaş, Fas sınırları dışında bir Avrupa hanedan krizini doğrudan tetikledi.", ic_not_d:"⚠️ Savaş alanı (Ksar el-Kebir/Alcácer Quibir) atlasın yerleşim veri tabanında YOK, yer_id boş bırakıldı.",
  kaynak:"TDV `sadiler`: 30 Cemâziyelevvel 986/4 Ağustos 1578'de Vâdilmehâzin (Üç Kral) savaşında Portekiz Haçlı ordusunun mağlûbiyeti · \"Abdülmelik'in hastalıktan savaş alanında ölümü\" · \"Ahmed el-Mansûr'un tahta geçişi\" — İber Birliği bağlantısı genel akademik bilgi, TDV maddesinde işlenmiyor", yer_kon:[35.006,-5.904] },

{ kimlik:"m-011775","toprak":false,  odak_yer:["Fas"], taraflar:["sadi"], t:"1588-01-01", b:"Ahmed el-Mansûr Osmanlı'ya vergiyi kesti", tur:"idari", onem:3, dunya:2, kapsam:"dis", yer_id:"",
  etiket:["diplomasi","konu-idari","konu-diplomasi","konu-ekonomi"],
  d:"Ahmed el-Mansûr, İstanbul'a gönderdiği vergiyi kesti; ardından yumuşatıcı bir elçilik heyeti gönderdi. Sâdîlerin Osmanlı'ya karşı fiilî bağımsızlığının bir göstergesi.",
  kaynak:"TDV `sadiler`: 1588'de Ahmed el-Mansûr'un Osmanlıya vergi göndermemesi; ardından elçilik heyeti gönderilmesi" },

{ taraflar:["songhay-imparatorlugu", "sadi", "fas"], kimlik:"m-011816", toprak:true, t:"1591-03-13", b:"Tondibi zaferiyle Songhay İmparatorluğu yıkıldı, Sudan fethedildi", tur:"toprak-kazanc", onem:5, dunya:4, kapsam:"dis", yer_id:"Timbuktu", etiket:["askeri", "toprak-kazanc", "konu-askeri"], d:"Fas'ın Sâdî sultanı Ahmed el-Mansûr'un ateşli silahlarla donanmış ordusu Tondibi'de Batı Afrika'nın en büyük gücü Songhay İmparatorluğu'nu yıktı ve Timbuktu dahil Sudan bölgesini fethetti; trans-Sahra altın ve köle ticaretinin denetimi el değiştirdi, Songhay'ın çöküşü bölgenin siyasi haritasını yeniden çizdi.", kaynak:"TDV `sadiler`: 999/1591'de Tondibi savaşıyla Songay Sultanlığının yıkılması; Sudan'ın fethi", ic_not:"HAKEM 17.12 (HAVVA): gün 1591-04-13 -> 1591-03-13. Kaynak: Hunwick, Timbuktu and the Songhay Empire (2003) s.189-192 (17 Cemaziyelevvel 999); Kaba, JAH 22/4 (1981) s.457. Tarih es-Sudan (Houdas) 12 Nisan okuması seçilmedi.", ic_not_ikiz:"AFRIKA-3112 birleştirme: songhay-imparatorlugu künyesindeki 1591-03-13 «Tondibi Savaşı'nda Fas (Sâdî) ordusuna yenilip yıkıldı» kaydı aynı olaydı, buraya alındı. ic_not_b: eski b: Tondibi Savaşı'nda Fas (Sâdî) ordusuna yenilip yıkıldı (bkz. [[fas]]) | İKİZ-0101: aynı olayı anlatan maddeler birleştirildi. «Ahmed el-Mansûr'un ordusu Tondibi zaferiyle Songhay İmparatorluğu'nu yıktı» (m-025415, devletler.js, 1591-03-13) notu: HAKEM 17.12 (HAVVA): gün 1591-04-13 -> 1591-03-13. Kaynak: Hunwick, Timbuktu and the Songhay Empire (2003) s.189-192 (17 Cemaziyelevvel 999); Kaba, JAH 22/4 (1981) s.457. Tarih es-Sudan (Houdas) 12 Nisan okuması seçilmedi. ‖ «Tondibi zaferiyle Songhay İmparatorluğu'nu yıkıp Timbuktu'yu ele geçirdi» (m-025416, devletler.js, 1591-03-13) notu: HAKEM 17.12 (HAVVA): gün 1591-04-13 -> 1591-03-13. Kaynak: Hunwick, Timbuktu and the Songhay Empire (2003) s.189-192 (17 Cemaziyelevvel 999); Kaba, JAH 22/4 (1981) s.457. Tarih es-Sudan (Houdas) 12 Nisan okuması seçilmedi.", odak_yer:["Fas"] },

{ kimlik:"m-011817","toprak":false,  taraflar:["sadi"], t:"1591-06-01", b:"Sudan seferinden ganimet: 20.000 köle, altın, fildişi", tur:"ekonomi", onem:3, dunya:2, kapsam:"dis", yer_id:"Timbuktu",
  etiket:["ekonomi","konu-ekonomi"],
  d:"Tondibi zaferinin ardından Sâdî ordusu yaklaşık 20.000 köle ile büyük miktarda altın ve fildişi ganimeti Fas'a taşıdı; Sâdî hazinesi Sudan altınıyla dolduğu için Ahmed el-Mansûr'a 'ez-Zeheb' (Altınlı) lakabı yakıştırıldı.",
  kaynak:"TDV `sadiler`: \"Sudan seferinden 20.000 civarında köle ve bol miktarda altın ve fildişi ile dönüldü.\"" },

{ kimlik:"m-011983","toprak":false,  odak_yer:["Fas"], taraflar:["sadi"], t:"1602-01-01", b:"Veliahtın isyanı bastırıldı", tur:"isyan", onem:3, dunya:1, kapsam:"ic", yer_id:"",
  etiket:["isyan","konu-isyan"],
  d:"Veliaht Muhammed eş-Şeyh el-Me'mûn'un isyanı bastırılıp kendisi hapsedildi; hanedanın taht kavgaları döneminin habercisiydi.",
  kaynak:"TDV `sadiler`: 1011/1602'de veliaht Muhammed eş-Şeyh el-Me'mûn'un isyanının bastırılması; hapsedilmesi" },

{ kimlik:"m-011996","toprak":false,  taraflar:["sadi"], t:"1603-01-01", b:"Ahmed el-Mansûr vebadan öldü, taht kavgaları başladı", tur:"olum", onem:5, dunya:2, kapsam:"ic", yer_id:"Merakeş",
  etiket:["hanedan","konu-kisiler","konu-hanedan","afet","afet-salgin"],
  d:"Sâdîlerin en güçlü hükümdarı Ahmed el-Mansûr vebadan öldü; ardından yarım asra yakın sürecek, ülkeyi paramparça edecek bir taht kavgaları dönemi başladı.",
  kaynak:"TDV `sadiler`: 1012/1603'te Ahmed el-Mansûr'un vebadan ölümü" },

{ kimlik:"m-012092","toprak":true,  odak_yer:["Fas (Fez)","Merakeş"], taraflar:["sadi"], t:"1610-01-01", b:"Ülke Fas ve Merakeş emirlikleri olarak fiilen ikiye bölündü", tur:"bolunme", onem:5, dunya:2, kapsam:"ic", yer_id:"",
  etiket:["hanedan","toprak-kayip","konu-askeri","konu-siyasi","konu-hanedan"],
  d:"On yıla yakın süren taht kavgalarının ardından ülke kuzeyde Fas, güneyde Merakeş merkezli iki ayrı emirliğe bölündü; bu bölünme hanedanın 1659'daki sonuna kadar sürdü.",
  kaynak:"TDV `sadiler`: Ülkenin Merakeş (güney) ve Fas (kuzey) emirlikleri olarak bölünmesi (1019/1610 dolayları)", odak_kimlik:["sadi"], kapsam_genis:true },

{ taraflar: ["sadi"], kimlik:"m-012611","toprak":true,  t:"1659-01-01", b:"Ahmed el-Abbas öldürülerek Sâdî hanedanı sona erdi", tur:"son", onem:5, dunya:3, kapsam:"ic", yer_id:"Merakeş",
  etiket:["hanedan","konu-siyasi","konu-kisiler","konu-hanedan"],
  d:"Son Sâdî hükümdarı Ahmed el-Abbas, Şebbâne liderleri tarafından öldürüldü; bir buçuk asırlık hanedan sona erdi. İktidar, Sûs'tan yükselen yeni bir şerif ailesine, Alevîlere (Filalîlere) geçecekti.",
  kaynak:"TDV `sadiler`: 1069/1659'da Ahmed el-Abbas'ın Şebbâne liderleri tarafından öldürülmesi; Sâdîler hânedanının sona ermesi", ic_not_d:"LAB2-3112 d’den taşındı: — bkz. [[fas]]", ic_not_ikiz:"LAB2-3112 birleştirme: sadi künyesindeki 1659-01-01 «İç çekişmeler sonucu son Sâdî sultanı öldürüldü, hanedan sona erdi (1069)» kaydı aynı olaydı, buraya alındı. Birleşen kaydın kaynağı (dayanak sayılmadı): yıl künyeden: TDV «Sa'dîler» (1511-1659) [yalnız yıl teyitli; gün teyitsiz]" },

{ kimlik:"m-011682","toprak":false,  odak_yer:["Merakeş","Fas (Fez)"], taraflar:["sadi"], t:"1580-01-01", b:"Osmanlı ordu teşkilâtı örnek alınarak reform", tur:"idari", onem:3, dunya:1, kapsam:"ic", yer_id:"",
  etiket:["reform","konu-idari","konu-islahat"],
  d:"Abdülmelik ve Ahmed el-Mansûr döneminde Osmanlı'da tanınan idari deneyim örnek alınarak devlet teşkilâtlanması ve ordu (özellikle ateşli silah birlikleri) reformları yapıldı — ironik biçimde Osmanlı'ya karşı bağımsızlığını koruyan bir devlet, gücünü kısmen Osmanlı modelinden aldı.", ic_not_d:"⚠️ TDV yalnız \\\"Abdülmelik ve Ahmed el-Mansûr devrinde\\\" diyor, kesin yıl vermiyor; saltanat başlangıcı (1578) yaklaşık tarih olarak kullanıldı.",
  kaynak:"TDV `sadiler`: Abdülmelik ve Ahmed el-Mansûr devrinde Osmanlı sistemi örnek alınarak devlet teşkilâtlanması ve ordu reformları", odak_kimlik:["sadi"], kapsam_genis:true },

{ kimlik:"m-011839","toprak":false,  taraflar:["sadi"], t:"1593-01-01", b:"Kasrü'l-bedî' Sarayı inşa edildi", tur:"kultur", onem:3, dunya:2, kapsam:"ic", yer_id:"Merakeş",
  etiket:["mimari","imar","konu-kultur","konu-imar"],
  d:"Ahmed el-Mansûr, Tondibi zaferinin Sudan altınıyla finanse edilen görkemli Kasrü'l-bedî' Sarayı'nı Merakeş'te inşa ettirdi; saray, dönemin İber ve Osmanlı saraylarıyla rekabet eden bir güç gösterisiydi.", ic_not_d:"⚠️ TDV yalnız \\\"Ahmed el-Mansûr devrinde\\\" diyor; saltanatının ortası (1593) yaklaşık tarih olarak kullanıldı, gün doğrulanmadı.",
  kaynak:"TDV `sadiler`: Ahmed el-Mansûr devrinde Kasrü'l-bedî' Sarayı'nın Merakeş'te inşası" },

{ kimlik:"m-011868","toprak":false,  odak_yer:["Merakeş","Agadir"], taraflar:["sadi"], t:"1595-01-01", b:"Fransa, İngiltere, Hollanda ile ticarî ilişkiler kuruldu", tur:"ekonomi", onem:3, dunya:2, kapsam:"dis", yer_id:"",
  etiket:["ekonomi","diplomasi","konu-diplomasi","konu-ekonomi"],
  d:"Ahmed el-Mansûr döneminde Sâdîler, şeker ve Sudan altını ticareti üzerinden Fransa, İngiltere ve Hollanda ile doğrudan ticarî ilişkiler kurdu — Fas'ın Avrupa devletleriyle Osmanlı arabuluculuğu olmaksızın kurduğu ilk düzenli ilişkiler.", ic_not_d:"⚠️ TDV kesin yıl vermiyor, saltanatının sonu yaklaşık tarih olarak kullanıldı.",
  kaynak:"TDV `sadiler`: Ahmed el-Mansûr devrinde Fransa, İngiltere, Hollanda gibi Avrupa devletleriyle ticarî ilişkiler kurulması", odak_kimlik:["sadi"], kapsam_genis:true },

// ══════════════════════════════════════════════════════════════════
// III. HAFSÎLER (TUNUS, 1229-1574)
// ══════════════════════════════════════════════════════════════════

{ taraflar: ["hafsi"], kimlik:"m-006815","toprak":true,  t:"1229-01-01", b:"Ebû Zekeriyyâ Tunus'u fethetti, Hafsî hanedanı kuruldu", tur:"kurulus", onem:5, dunya:2, kapsam:"ic", yer_id:"Tunus",
  etiket:["hanedan","toprak-kazanc","konu-askeri","konu-siyasi","konu-hanedan"],
  d:"Kābis valisi Ebû Zekeriyyâ, Muvahhidler'den bağımsızlaşarak Tunus üzerine yürüdü ve şehre girip bütün İfrîkıye'ye hâkim oldu; Hafsî hanedanının kuruluşu.",
  kaynak:"TDV `tunus`: Ebû Zekeriyyâ el-Hafsî'nin Tunus'u fethi ve Hafsî hânedanının kurulması" },

{ taraflar: ["hafsi"], kimlik:"m-007129","toprak":false,  t:"1249-01-01", b:"Şemmâiyye Medresesi inşa edildi", tur:"bilim", onem:2, dunya:1, kapsam:"ic", yer_id:"Tunus",
  etiket:["bilim","mimari","imar","konu-bilim","konu-imar","konu-egitim"],
  d:"Hafsîler, Tunus'ta sonraki medrese mimarisine örnek teşkil edecek Şemmâiyye Medresesi'ni inşa ettirdi.",
  kaynak:"TDV `tunus`: Şemmâiyye Medresesinin inşası (1249)" },

{ kimlik:"m-007493","toprak":false,  taraflar:["hafsi"], t:"1270-07-18", b:"Sekizinci Haçlı Seferi püskürtüldü", tur:"savas", onem:5, dunya:4, kapsam:"dis", yer_id:"Tunus",
  etiket:["askeri","konu-askeri","afet","afet-salgin"],
  d:"Fransa Kralı IX. Louis'nin başında bulunduğu büyük bir Haçlı ordusu Tunus sahillerine saldırdı; veba salgını kralın ve askerlerinin büyük bölümünü telef etti, sefer Tunus surlarına ulaşamadan dağıldı. Ortaçağ Haçlı seferleri döneminin son büyük deniz aşırı seferlerinden biriydi.",
  kaynak:"TDV `tunus`: \"büyük bir Haçlı ordusunun başında Tunus sahillerine saldırdı… veba salgını yüzünden kral ve askerlerin büyük bölümü telef oldu\" (1270)" },

{ kimlik:"m-007740","toprak":false,  taraflar:["hafsi"], t:"1287-01-01", b:"Mehdiye Pizalı-Cenevizli korsanlarca yağmalandı", tur:"savas", onem:2, dunya:2, kapsam:"dis", yer_id:"Mehdiye",
  etiket:["askeri","konu-askeri"],
  d:"İtalyan korsan filoları Mehdiye'yi baskınla tahrip etti; Hafsî sahillerinin Akdeniz korsanlığına açık kırılganlığının erken bir örneği.",
  kaynak:"TDV `tunus`: Pizalı ve Cenevizli korsanlar Mehdiye'yi tahrip etti (1287)" },

{ kimlik:"m-008229","toprak":true,  taraflar:["hafsi"], t:"1334-01-01", b:"Cerbe adası geri alındı", tur:"toprak-kazanc", onem:2, dunya:1, kapsam:"dis", yer_id:"Cerbe (Djerba)",
  etiket:["askeri","toprak-kazanc","konu-askeri"],
  d:"1284'te Hıristiyanların eline geçen Cerbe adası Hafsîler tarafından yeniden fethedildi.",
  kaynak:"TDV `tunus`: 1284'te hıristiyanların eline geçen Cerbe adasının Hafsîler tarafından tekrar fethilmesi (1334)" },

{ kimlik:"m-008671","toprak":false,  taraflar:["hafsi"], t:"1370-01-01", b:"I. Ebü'l-Abbas Ahmed el-Müstansır Hafsîlere yeniden itibar kazandırdı", tur:"hanedan", onem:4, dunya:1, kapsam:"ic", yer_id:"Tunus",
  etiket:["hanedan","konu-hanedan"],
  d:"I. Ebü'l-Abbas Ahmed el-Müstansır'ın uzun hükümdarlığı (1370-1394) Hafsîler devletine yeniden itibar kazandırdı; hanedanın ikinci parlak dönemi.",
  kaynak:"TDV `tunus`: \"'yeniden itibar kazandırdı'\" (I. Ebü'l-Abbas Ahmed el-Müstansır'ın hükümdarlığı, 1370-1394)" },

{ kimlik:"m-009535","toprak":false,  taraflar:["hafsi"], t:"1437-01-01", b:"Müntasıriyye Medresesi inşa edildi", tur:"bilim", onem:2, dunya:1, kapsam:"ic", yer_id:"Tunus",
  etiket:["bilim","mimari","imar","konu-bilim","konu-imar","konu-egitim"],
  d:"Hafsîlerin ikinci parlak döneminde Tunus'ta Müntasıriyye Medresesi inşa edildi.",
  kaynak:"TDV `tunus`: Müntasıriyye Medresesinin inşası (1437)" },

{ kimlik:"m-010175", taraflar:["hafsi"], t:"1488-01-01", b:"Ebû Amr Osman'ın ölümü ve ikinci parlak dönemin sonu", tur:"olum", onem:4, dunya:1, kapsam:"ic", yer_id:"Tunus",
  etiket:["hanedan","konu-kisiler","konu-hanedan"],
  d:"Sultan Ebû Amr Osman'ın ölümünün ardından devlet karışıklığa girdi ve Avrupa devletlerinin sahil saldırıları yoğunlaştı — hanedanın çöküş sürecinin başlangıcı.",
  kaynak:"TDV `tunus`: Sultan ölümünün ardından devlet karışıklığa girdi; Avrupa devletlerinin saldırıları yoğunlaştı (1488)" },

{ kimlik:"m-010941", toprak:true, taraflar:["hafsi"], t:"1534-09-22", b:"Barbaros Hayreddin Paşa Tunus'u fethetti", tur:"savas", onem:5, dunya:4, kapsam:"dis", yer_id:"Tunus", etiket:["askeri", "toprak-kayip", "konu-askeri"], d:"Osmanlı kaptan-ı deryası Barbaros Hayreddin Paşa, Tunus şehri ile Halkulvâdî (La Goletta) kalesini ele geçirdi; Hafsî hanedanı fiilen bağımlı hâle geldi. Osmanlı-İspanya Akdeniz rekabetinin dönüm noktalarından biri.", kaynak:"TDV `tunus`: Barbaros Hayreddin Paşa'nın Tunus ve Halkulvâdî'nin fethi (1534) · TDV «barbaros-hayreddin-pasa» (22 Eylül 1534) · Karşı kaynak: Emrah Naki, OTAM 40 (Güz 2016), s. 131 (https://dergipark.org.tr/en/download/article-file/2160306): «15 Ağustos 1534'de askerlerini Benzert (Bizerte)'de karaya çıkaran Barbaros Hayrettin Paşa, üç gün sonra Tunus kentini zapt etti» (18 Ağustos 1534)", ic_not:"postit #574: 1534-08-16 -> 1534-09-22 (eski gün kaynaksızdı); m-010943, m-010944, m-025120 ve Tunus/Annaba kırılmasıyla hizalandı. Naki 2016 18 Ağustos der, TDV günü kaldı: CELISKI-DEFTERI Ç-TUNUS-1534.", odak_yer:["Tunus"], ic_not_ikiz:"İKİZ-0101: aynı olayı anlatan maddeler birleştirildi. «Barbaros Hayreddin Paşa Tunus'u aldı, ertesi yıl V. Karl geri verdi» (m-025120, devletler.js, 1534-09-22) notu: postit #574: 1534-01-01 -> 1534-09-22; Osmanlı m-010943, İspanya m-010944 ve Tunus/Annaba yerleşim kırılmasıyla hizalandı. Naki (2016, s.131) 18 Ağustos 1534 der; 22 Eylül (TDV) kaldı: CELISKI-DEFTERI Ç-TUNUS-1534. | [01.01.2027: kaynak alanından taşınan çalışma notu] TDV «barbaros-hayreddin-pasa» (22 Eylül 1534; Osmanlı m-010943, İspanya m-010944 ve Tunus/Annaba yerleşim kırılmasıyla uyumlu)" },



// ══════════════════════════════════════════════════════════════════
// IV. ZEYYÂNÎLER (TİLİMSAN/ABDÜLVÂDÎLER, 1236-1554)
// ══════════════════════════════════════════════════════════════════

{ taraflar: ["zeyyani"], kimlik:"m-006904","toprak":true,  t:"1235-01-01", b:"Yağmurasen b. Zeyyân Tilimsan'da hanedanını kurdu", tur:"kurulus", onem:5, dunya:1, kapsam:"ic", yer_id:"Tilimsan",
  etiket:["hanedan","konu-siyasi","konu-hanedan"],
  d:"Yağmurasen b. Zeyyân, Abdülvâdî Berberîlerinin reisliğinde Tilimsan merkezli hanedanını kurdu; Merînî ve Hafsî hanedanları arasına sıkışmış üçüncü büyük Mağrib devleti doğdu.",
  kaynak:"TDV `tilimsan`: Zeyyânîler'in kuruluşu (Yağmurasen b. Zeyyân, 632/1235)" },

{ kimlik:"m-007861","toprak":false,  taraflar:["zeyyani"], t:"1299-01-01", b:"Merînî kuşatması — şehir 120.000 can pahasına düşmedi", tur:"savas", onem:5, dunya:2, kapsam:"dis", yer_id:"Tilimsan",
  etiket:["askeri","kusatma","konu-askeri"],
  d:"Merînîlerin sekiz yıl üç ay süren kuşatması Tilimsan'ı düşüremedi; kaynağa göre kuşatma boyunca 120.000 Tilimsanlı hayatını kaybetti — Mağrib tarihinin en uzun ve en kanlı kuşatmalarından biri.",
  kaynak:"TDV `tilimsan`: \"120.000 Tilimsânlı'nın ölmesi pahasına şehir teslim edilmedi\" (1299-1307) · bkz. [[merini]]" },

{ kimlik:"m-007957","toprak":false,  taraflar:["zeyyani"], t:"1307-01-01", b:"Kuşatma sonrası yeniden imar", tur:"idari", onem:3, dunya:1, kapsam:"ic", yer_id:"Tilimsan",
  etiket:["reform","konu-idari","konu-islahat"],
  d:"Sekiz yıllık kuşatmanın kaldırılmasının ardından I. Ebû Zeyyân Muhammed, şehrin yıkıntılarını tamir ettirdi.",
  kaynak:"TDV `tilimsan`: I. Ebû Zeyyân Muhammed yıkıntıları tamir etti (1304-1308)" },

{ kimlik:"m-008065","toprak":false,  taraflar:["zeyyani"], t:"1318-01-01", b:"I. Ebû Taşfin döneminde mimari gelişme", tur:"kultur", onem:3, dunya:1, kapsam:"ic", yer_id:"Tilimsan",
  etiket:["mimari","imar","konu-kultur","konu-imar"],
  d:"I. Ebû Taşfin'in hükümdarlığı (1318-1337) döneminde beş saray inşa edildi; Zeyyânî mimarisinin altın çağı.",
  kaynak:"TDV `tilimsan`: \"I. Ebû Tâşfîn Dönemi — beş saray ve mimari gelişme\" (1318-1337)" },


{ kimlik:"m-008420","toprak":true,  taraflar:["zeyyani"], t:"1348-09-01", b:"Abdülvâdîler Tilimsan'ı geri aldı", tur:"toprak-kazanc", onem:4, dunya:2, kapsam:"dis", yer_id:"Tilimsan",
  etiket:["askeri","toprak-kazanc","konu-askeri"],
  d:"Osman ve kardeşi Ebû Sâbit önderliğindeki Abdülvâdîler (Zeyyânîler), on yıllık Merînî ilhakının ardından Tilimsan'ı geri aldı ve hânedanı yeniden kurdu.",
  kaynak:"E. Mercier, Histoire de l'Afrique septentrionale II (1888), s. 297-298 (İbn Haldûn'a dayanır): Ebû Saîd Osman 1348 Eylül'ünün sonunda Tilimsan'a girdi. Kayrevan savaşı 10 Nisan'da olduğu için yıl başı günü olamazdı · TDV «tilimsan» · TDV «meriniler»: \"Bu arada Abdülvâdîler de Tilimsân’ı geri alarak on yıl süren Merînî hâkimiyetinden kurtuldular (749/1348).\" · TDV: abdulvadiler — 'Osman (1348-1352) ve kardeşi Ebû Sâbit vasıtasıyla Merînîler'in hâkimiyetinden kurtuldular (1348)'","kesinlik":"ay","gun":"Eylül 1348 sonu", "ic_not_d":"LAB2-3112 d’den taşındı: bkz. [[merini]].", "kisiler":"Osman (1348-1352) · Ebû Sâbit", "ic_not_ikiz":"LAB2-3112 birleştirme: kronoloji_cok_ince_misir_orta_asya.js dosyasındaki 1348-09-01 «Zeyyânîler Merinî hâkimiyetinden kurtulup Tilimsân'ı yeniden ele aldı» kaydı aynı olaydı, buraya alındı. ic_not_t: TDV yalnız yıl verir.", "ic_not_kaynak":"LAB2-3112: kaynak alanından iç notlar ayıklandı; önceki: E. Mercier, Histoire de l'Afrique septentrionale II (1888), s. 297-298 (OKUNDU; İbn Haldûn'a dayanır): Ebû Saîd Osman 1348 Eylül'ünün sonunda Tilimsan'a girdi; ay hassasiyeti. Kayrevan savaşı 10 Nisan'da olduğu için yıl başı günü olamazdı · gezi-arap5 30.12.2026 · önceki: TDV `tilimsan` · TDV `meriniler`: \"Bu arada Abdülvâdîler de Tilimsân’ı geri alarak on yıl süren Merînî hâkimiyetinden kurtuldular (749/1348).\" · önceki: TDV: abdulvadiler — 'Osman (1348-1352) ve kardeşi Ebû Sâbit vasıtasıyla Merînîler'in hâkimiyetinden kurtuldular (1348)'"},

{ kimlik:"m-008486","toprak":true,  taraflar:["zeyyani"], t:"1352-01-01", b:"Merînîler Tilimsan'ı ikinci kez aldı", tur:"toprak-kayip", onem:4, dunya:2, kapsam:"dis", yer_id:"Tilimsan",
  etiket:["toprak-kayip","konu-askeri"],
  d:"Merînî hükümdarı Ebû İnân, Tilimsan'ı ikinci kez ele geçirerek Abdülvâdîlerin ikinci hükümranlık dönemine son verdi. Abdülvâdî (Zeyyânî) devletinde böylece ikinci bir fetret devri başladı.",
  kaynak:"TDV «Tilimsân» · TDV «Merînîler»: \"759/1358'de Ebû İnân Tilimsân'a girdi\" · TDV İslâm Ansiklopedisi, «Abdülvâdîler» md.: 1352", ic_not_d:"LAB2-3112 d’den taşındı: bkz. [[merini]].", kisiler:"Ebû İnân", ic_not_ikiz:"LAB2-3112 birleştirme: kronoloji_cok_ince_misir_orta_asya.js dosyasındaki 1352-01-01 «Merinî Ebû İnân Tilimsân'ı yeniden aldı — ikinci fetret» kaydı aynı olaydı, buraya alındı. Birleşen kaydın kaynağı: TDV: abdulvadiler — 'Merînîler'den Ebû İnân tarafından 1352'de Tilimsân'ın tekrar zaptedilmesi ile Abdülvâdîler Devleti'nde ikinci bir fetret devri başladı.'. ic_not_t: TDV yalnız yıl verir.", ic_not_kaynak:"LAB2-3112 (denetim): önceki kaynak alanı: TDV `tilimsan` · TDV `meriniler`: \"759/1358'de Ebû İnân Tilimsân'a girdi\" · TDV İslâm Ansiklopedisi, «Abdülvâdîler» md.: 1352" },

{ kimlik:"m-008576","ic_not":"önceki metin «kalıcı bağımsızlık … bir asır daha (1554)» diyordu; 1370-1372 Merînî işgaliyle çelişiyordu · HAVVA1850-0101","toprak":true,  taraflar:["zeyyani"], t:"1360-01-01", b:"Merînî harekâtı başarısız kaldı, Abdülvâdîler bağımsızlığını geri kazandı", tur:"toprak-kazanc", onem:5, dunya:2, kapsam:"dis", yer_id:"Tilimsan",
  etiket:["askeri","toprak-kazanc","konu-askeri"],
  d:"Ebû İnân’ın ölümünden sonra Merînîlerin Orta Mağrib’deki yeni harekâtından sonuç çıkmadı, Abdülvâdî toprakları Merînî hâkimiyetinden çıktı. Merînîler 1370-1372 arasında Tilimsan’ı bir kez daha alacaktı.",
  kaynak:"TDV `tilimsan` · TDV `meriniler`: \"Ebû Sâlim, 761 (1360) yılında Mağrib-i Evsat’ta gerçekleştirdiği harekâttan bir netice alamadı ve Abdülvâdîler’in toprakları Merînî hâkimiyetinden çıktı.\"", ic_not_d:"LAB2-3112 d’den taşındı: bkz. [[merini]]." },

{ kimlik:"m-009467","toprak":false,  taraflar:["zeyyani"], t:"1430-01-01", b:"İç kale surları yeniden yaptırıldı", tur:"kultur", onem:2, dunya:1, kapsam:"ic", yer_id:"Tilimsan",
  etiket:["mimari","imar","konu-kultur","konu-imar"],
  d:"Ebü'l-Abbas Ahmed, Tilimsan'ın iç kale surlarını yeniden yaptırdı.",
  kaynak:"TDV `tilimsan`: Surların onarımı (1430-1431)" },

{ kimlik:"m-010511","ic_not":"başlık «Şehir İspanyollar tarafından ele geçirildi» idi. TDV «işgal» (1511) der, Mercier yalnız vasallık (1512) verir; haritada İspanyol dilimi açılmadı (Ç-HAVVA1850-0101-1) · HAVVA1850-0101","kesinlik":"yil","toprak":true,  taraflar:["zeyyani"], t:"1511-01-01", b:"Tilimsan’daki Zeyyânîler İspanya’ya bağımlı oldu", tur:"vassal", onem:5, dunya:3, kapsam:"dis", yer_id:"Tilimsan",
  etiket:["askeri","toprak-kayip","konu-askeri"],
  d:"İspanya, Oran ve Mersalkebir’i aldıktan sonra Zeyyânî emîrini vergiye bağladı. Hanedan Tilimsan’da kaldı, ama fiilen İspanyol vesayetine girdi.",
  kaynak:"E. Mercier, Histoire de l’Afrique septentrionale III (1891, okundu 1.01.2027), hükümdar tablosu: emîr 1512’de «devient vassal de l’Espagne» · TDV `tilimsan`: İspanyol işgali (1511)" },

{ kimlik:"m-010639","toprak":true,  taraflar:["zeyyani"], t:"1517-01-01", b:"Oruç Reis şehri İspanyol işgalinden kurtardı", tur:"savas", onem:5, dunya:3, kapsam:"dis", yer_id:"Tilimsan",
  etiket:["askeri","konu-askeri"],
  d:"Osmanlı hizmetindeki denizci Oruç Reis (Barbaros'un ağabeyi), Tilimsan'ı İspanyol işgalinden kurtardı — Osmanlı korsan-denizcilerinin Orta Mağrib'e ilk büyük müdahalesi ve Cezayir Ocaklığı'nın doğuşuna giden sürecin bir parçası. Halk onu coşkuyla karşıladı.",
  kaynak:"TDV «Tilimsân»: \"923'te (1517) şehri İspanyol işgalinden kurtardı\" · TDV İslâm Ansiklopedisi, «Abdülvâdîler» md.: 1517", kisiler:"Oruç Reis", ic_not_ikiz:"LAB2-3112 birleştirme: kronoloji_cok_ince_misir_orta_asya.js dosyasındaki 1517-01-01 «Oruç Reis Tilimsân'ı zaptetti» kaydı aynı olaydı, buraya alındı. Birleşen kaydın kaynağı: TDV: abdulvadiler — '…1517'de Tilimsân'ı zaptetti.' · TDV: tilimsan — 'Oruç Reis 923'te (1517) şehri İspanyol işgalinden kurtardı…'. ic_not_t: TDV yalnız yıl verir. ic_not_d: LAB2-3112 d’den taşındı: TDV Tilimsân maddesine göre", ic_not_kaynak:"LAB2-3112 (denetim): önceki kaynak alanı: TDV `tilimsan`: \"923'te (1517) şehri İspanyol işgalinden kurtardı\" · TDV İslâm Ansiklopedisi, «Abdülvâdîler» md.: 1517" },

{ kimlik:"m-010862","kisiler":"Hızır Reis (Barbaros Hayreddin)","kesinlik":"yil","ic_not_ikiz":"HAVVA1850-0101: 1529-01-01 «Hızır Reis (Barbaros) Tilimsân'ı zaptedip Zeyyânî emîrini nüfuzuna aldı» kaydı aynı olaydı, buraya birleştirildi. Eski metni: Hızır Reis Tilimsân'ı zaptetti ve idaresini bir Zeyyânî emîrine bırakarak şehri Cezayir'in nüfuzu altına aldı. 1534'te Tunus'ta İspanyollara yenilmesinin ardından Tilimsân emîri İspanyollarla hareket etmeye başladı. Birleşen kaydın kaynağı: TDV: tilimsan — 'Hızır Reis (Barbaros Hayreddin) 1529'da Tilimsân'ı zaptedip buranın idaresini II. …'. ic_not_t: TDV yalnız yıl verir. ⚠️ Hanedanın sonu: abdulvadiler 1550 der, tilimsan 960/1553 'kesin biçimde ele geçirildi' der; künye 1553'ü kullanıyor — iki TDV maddesi çelişiyor, bildirildi..","bolge_onem":3,"toprak":true,  taraflar:["zeyyani"], t:"1529-01-01", b:"Hızır Reis (Barbaros) Tilimsan’ı alıp Zeyyânî emîrini Cezayir’in nüfuzuna bağladı", tur:"savas", onem:3, dunya:2, kapsam:"dis", yer_id:"Tilimsan",
  etiket:["askeri","konu-askeri","konu-hanedan"],
  d:"Barbaros Hayreddin (Hızır Reis) şehri aldı ve idaresini II. Ebû Muhammed Abdullah’a bıraktı. Tilimsan bundan sonra Osmanlı ile İspanya arasında el değiştiren bir tampon bölge oldu; 1534’te Tunus’ta yenilgiye uğrayınca emîr yeniden İspanyollara yaklaştı.",
  kaynak:"TDV `tilimsan`: Hızır Reis'in müdahalesi (1529) · E. Mercier, Histoire de l’Afrique septentrionale III (1891, okundu 1.01.2027): emîr 1529’dan (Peñon’un alınışı) sonra Hayreddin’e boyun eğdi · TDV «Tilimsân»: «Hızır Reis (Barbaros Hayreddin) 1529’da Tilimsân’ı zaptedip …» (birleşen kayıttan)" },

{ kimlik:"m-011067","toprak":false,  taraflar:["zeyyani"], t:"1541-01-01", b:"Taht kavgası, İspanya müdahale etti", tur:"isyan", onem:3, dunya:2, kapsam:"ic", yer_id:"Tilimsan",
  etiket:["isyan","konu-isyan"],
  d:"Ebû Abdullah ile Ebû Ahmed arasındaki taht kavgasına İspanya müdahale etti; Zeyyânî içindeki hizipler artık dışarıdan yönlendiriliyordu.",
  kaynak:"TDV `tilimsan`: Taht kavgası (1541)" },

{ kimlik:"m-011096","toprak":false,  taraflar:["zeyyani"], t:"1543-01-01", b:"İspanyollar şehri yirmi gün yağmaladı", tur:"savas", onem:4, dunya:2, kapsam:"dis", yer_id:"Tilimsan",
  etiket:["askeri","konu-askeri"],
  d:"İspanyol kuvvetleri Tilimsan'ı yirmi gün boyunca yağmaladı ve halka büyük işkenceler uyguladı — hanedanın son on yılının en yıkıcı olayı.",
  kaynak:"TDV `tilimsan`: \"Yirmi gün boyunca şehri yağmalayan İspanyollar halka büyük işkenceler uyguladılar\" (1543)" },


// ══════════════════════════════════════════════════════════════════
// V. TRABLUSGARP OCAĞI (KARAMANLI HANEDANI, 1551-1911)
// ══════════════════════════════════════════════════════════════════

{ taraflar: ["osmanli", "rodos-sovalyeleri"], "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] devletler.js'teki mevcut kayıt Turgut Reis'i öne çıkarıyordu, TDV'nin asıl kumandanı (Sinan Paşa) ile birlikte verildi", kimlik:"m-011201","toprak":true,  t:"1551-08-15", b:"Sinan Paşa'nın donanması Trablus'u fethetti", tur:"kurulus", onem:5, dunya:3, kapsam:"dis", yer_id:"Trablus",
  etiket:["askeri","toprak-kazanc","konu-askeri","konu-siyasi"],
  d:"Kaptan-ı derya Sinan Paşa kumandasındaki Osmanlı donanması, Malta Şövalyeleri'nin elindeki Trablus'u ele geçirdi; sefere katılan Turgut Reis, fetih sonrası bölgenin ilk yerel gücü oldu. Kuzey Afrika'daki üçüncü ve en doğudaki Osmanlı ocağının kuruluşu. Kayıp, şövalyelerin Kuzey Afrika'daki yükümlülüğünü bitirdi ve Malta'yı Osmanlı'nın bir sonraki hedefi yaptı.",
  kaynak:"TDV `trablusgarp`: \"Kaptanıderyâ Sinan Paşa kumandasındaki Osmanlı donanması şehri ele geçirdi (12 Şâban 958/15 Ağustos 1551)\" · TDV'nin asıl kumandanı (Sinan Paşa) ile birlikte verildi · TDV 'trablusgarp' md. · TDV 'turgut-reis' md. · Mallia-Milanes (ed.), Hospitaller Malta 1530-1798", ic_not_ikiz:"IKIZ-3112: kronoloji_rodos_sovalyeleri.js 1551-08-15 «Trablusgarp'ın kaybı — Şarlken'in şartının çöküşü» kaydı bu maddeyle aynı olaydı, buraya birleştirildi." },

{ kimlik:"m-011298","toprak":false,  taraflar:["trablusgarp-ocagi"], t:"1556-01-01", b:"Turgut Reis beylerbeyi atandı", tur:"idari", onem:4, dunya:1, kapsam:"ic", yer_id:"Trablus",
  etiket:["reform","konu-idari","konu-islahat"],
  d:"Turgut Reis, Trablusgarp beylerbeyi olarak atandı; dokuz yıl sürecek yönetimi boyunca Osmanlı hâkimiyetini Fizan'a kadar genişletti.",
  kaynak:"TDV `trablusgarp`: Turgut Reis beylerbeyilikle atandı; dokuz yıllık yönetim dönemi başladı (Fizan'a kadar) (1556)" },

{ kimlik:"m-013182","toprak":true,  taraflar:["trablusgarp-ocagi"], t:"1711-01-01", b:"Ahmed Karamanlı özerk hanedanlığını kurdu", tur:"bolunme", onem:5, dunya:2, kapsam:"ic", yer_id:"Trablus",
  etiket:["hanedan","konu-siyasi","konu-hanedan"],
  d:"Ahmed Karamanlı, merkezî Osmanlı idaresinden fiilen bağımsız bir hanedan kurarak Trablusgarp'ı yarı bağımsız bir eyalete dönüştürdü; hanedan 1835'e kadar sürecekti.",
  kaynak:"TDV `trablusgarp`: Yarı bağımsız eyalet konumuna geçiş; Karamanlı ailesinin yönetimi başladı (1711)" },

{ kimlik:"m-014408","toprak":false,  taraflar:["trablusgarp-ocagi"], t:"1801-05-14", b:"ABD ile Birinci Barbary Savaşı başladı", tur:"savas", onem:4, dunya:4, kapsam:"dis", yer_id:"Trablus",
  etiket:["askeri","konu-askeri"],
  d:"Yusuf Karamanlı'nın ticaret gemilerinden haraç talebini reddeden genç Amerika Birleşik Devletleri ile Trablusgarp arasında çatışmalar başladı; ABD donanması limanı abluka altına aldı, gemiler karşılıklı el değiştirdi. ABD'nin kıtası dışında verdiği ilk savaş olarak Amerikan deniz tarihinde dönüm noktasıdır.",
  kaynak:"TDV `trablusgarp`: Ticaret gemilerinden vergi alınması nedeniyle çatışmalar; gemi kaçırılması ve liman ablukası (1796-1805)" },

{ kimlik:"m-014488","toprak":false,  taraflar:["trablusgarp-ocagi"], t:"1805-06-10", b:"Barbary Savaşı Trablus lehine sona erdi", tur:"antlasma", onem:3, dunya:3, kapsam:"dis", yer_id:"Trablus",
  etiket:["diplomasi","konu-diplomasi"],
  d:"ABD ile Trablusgarp arasındaki savaş bir antlaşmayla sona erdi; Yusuf Karamanlı bağımsız bir güç olarak Batı'yla doğrudan savaşıp masaya oturabildiğini göstermiş oldu.",
  kaynak:"TDV `trablusgarp`: Barbary savaşlarının 1805'te sona ermesi — gün TDV maddesinde verilmiyor, ABD tarihyazımından (Trablusgarp Antlaşması, 10 Haziran 1805) alındı, ayrıca doğrulanmalı" },

{ kimlik:"m-015209","toprak":true,  taraflar:["trablusgarp-ocagi"], t:"1835-01-01", b:"Osmanlı doğrudan idareyi yeniden tesis etti", tur:"toprak-kazanc", onem:5, dunya:2, kapsam:"ic", yer_id:"Trablus",
  etiket:["reform","konu-askeri","konu-islahat"],
  d:"Osmanlı, Karamanlı hanedanına son vererek Trablusgarp'ta doğrudan idareyi yeniden kurdu; vilayette Tanzimat ve yeni teşkilat (teşkîlât-ı cedîde) uygulamaya konuldu.",
  kaynak:"TDV `trablusgarp`: \"Tekrar merkeze bağlanan Trablusgarp'ta Tanzimat ve teşkîlât-ı cedîde\" (1835)" },



{ taraflar: ["italya", "osmanli"], kimlik:"m-016812","toprak":true,  t:"1911-10-16", b:"Derne İtalyan işgaline girdi", tur:"toprak-kayip", onem:3, dunya:2, kapsam:"dis", yer_id:"Derne",
  etiket:["askeri","toprak-kayip","konu-askeri"],
  d:"İtalyan kuvvetleri Derne'yi işgal etti; şehir kısa süre sonra Enver Bey'in örgütlediği yerel direnişin cephe hatlarından biri olacaktı.",
  kaynak:"TDV `trablusgarp-savasi`: Derne işgali (16 Ekim 1911)" },



{ taraflar:["osmanli", "italya", "italyan-libya"], kimlik:"m-016853", toprak:true, t:"1912-10-18", b:"Uşi Antlaşması — Osmanlı hâkimiyeti resmen sona erdi", tur:"son", onem:5, dunya:3, kapsam:"dis", yer_id:"Trablus", etiket:["diplomasi", "toprak-kayip", "konu-askeri", "konu-siyasi", "konu-diplomasi", "italya-birlik", "antlasma", "kolonyalizm"], d:"Uşi (Ouchy) Antlaşması ile Osmanlı Devleti Trablusgarp ve Bingazi üzerindeki egemenlik hakkından fiilen çekildi; 361 yıllık Osmanlı hâkimiyeti (Sinan Paşa'nın 1551 fethinden bu yana) sona erdi. Antlaşma aynı zamanda Balkan Savaşı arifesinde Osmanlı'nın Avrupa'daki konumunu da zayıflattı.", kaynak:"TDV `trablusgarp-savasi`: 18 Ekim 1912 Uşi Barış Antlaşması · TDV `trablusgarp` (gövdesi okundu): \"1912'de İsviçre'nin Uşi (Ouchy/Lozan) şehrinde yapılan antlaşma ile Osmanlı Devleti, Afrika'daki bu son vilâyetini İtalya'ya terkettiğini kabul etti\". · EBSCO Research Starters, Italy Annexes Libya; Caravan Magazine, Italo-Turkish War (https://caravanmagazine.in/editors-pick/italo-turkish-war)", yer:"Lozan", odak_yer:["Bingazi"], ic_not_ikiz:"İKİZ-0101: aynı olayı anlatan maddeler birleştirildi. «Uşi (Ouchy/Lozan) Antlaşması» (m-016852, kronoloji_italya.js, 1912-10-18) metni: «Osmanlı Devleti, Balkan Savaşı'nın patlak vermesiyle iki cepheli savaşı sürdüremeyeceğini görüp İsviçre'nin Uşi şehrinde imzalanan antlaşmayla Trablusgarp ve Bingazi'yi İtalya'ya bıraktı; Kuzey Afrika'daki son Osmanlı toprağı böylece kaybedildi.» notu: [01.01.2027: kaynak alanından taşınan çalışma notu] TDV `trablusgarp` (gövdesi okundu): \"1912'de İsviçre'nin Uşi (Ouchy/Lozan) şehrinde yapılan antlaşma ile Osmanlı Devleti, Afrika'daki bu son vilâyetini İtalya'ya terkettiğini kabul etti\" — WebFetch ile doğrulandı / tarih data/devletler.js `italya` ve `oniki-ada-italyan` embedded kronolojisiyle birebir uyumlu ‖ «Uşi (Ouchy) Antlaşması: Osmanlı Trablusgarb ve Bingazi'yi İtalya'ya bırakır.» (m-028828, devletler.js, 1912-10-18) notu: #580: b'den tasinan kaynak/calisma notu: (kaynaklar 12/15/18 Ekim verir)" },

];
