// data/savaslar_bizans_r3.js — ROMA-R3-savas · Bizans savaşları, dilim R3 = 395-1081 · 12 kayıt
// ===========================================================================
// 8 Aralık 2026 · dal roma-R3-1208-savas · ad alanı: window.SAVASLAR_BIZANS_R3
//
// ŞEMA: data/savaslar.js başlık yorumundaki {t, tur, ad, taraf_metin, sonuc, taraf, galip, lat, lon}
// alanları. Ek alanlar (şemaya yeni): kesinlik ("gun"|"yil"), ozet, kaynak, ic_not.
// `sonuc` BİZANS cephesinden okunur (zafer = Bizans kazandı). `seri` YAZILMADI: SERILER'de
// 395-1081'i kapsayan seri yok (mevcut "bizans" serisi Osmanlı-Bizans 1302-1461).
// Bu dizi window.SAVASLAR'a kendiliğinden katılmaz (bağlama index.html/app.js sahibinin işi).
//
// OKUNAN KAYNAKLAR:
//  · J. B. Bury, A History of the Later Roman Empire from Arcadius to Irene (395-800), London 1889
//    (archive.org tam metin, okundu): I 374-377 (Daras), 386 (Ad Decimum, Tricamarum), 413 (Taginae);
//    II 241-242 (Ninova), 263-265 (Yermuk), 401-403 (718 kuşatması), 405-406 (Akroinon).
//  · J. B. Bury, A History of the Eastern Roman Empire from the Fall of Irene to the Accession of
//    Basil I (802-867), London 1912 (archive.org tam metin, okundu): s. 343-345 (Pliska/811);
//    Amorion bölümü (838 seferi, dipnot: kuşatma tarihleri).
//  · TDV İslâm Ansiklopedisi: «Malazgirt Muharebesi», «Yermük Savaşı», «İstanbul» (fetih/kuşatma
//    bölümü), «Mesleme b. Abdülmelik» (islamansiklopedisi.org.tr, 8.12.2026 okundu).
//
// KOORDİNAT: yalnız atlastaki mevcut yerleşimin koordinatı kullanıldı: Malazgirt, Amorion, İstanbul.
// Öteki kayıtlarda lat/lon BOŞ (savaş yeri atlasta yerleşim olarak yok ya da muharebe yeri
// yerleşimden ayrı): Daras, Ad Decimum, Tricamarum, Taginae, Ninova (muharebe «Ninova yöresi»,
// yerleşim kaydı var ama yer tam o değil), Yermük, Akroinon, Pliska (felaket Verbitsa geçidinde).
// ===========================================================================

window.SAVASLAR_BIZANS_R3 = [

{ t:"0530-01-01", kesinlik:"yil", tur:"meydan", ad:"Daras (Dara) Muharebesi",
  taraf_metin:"Sâsânî (Perozes)", sonuc:"zafer", galip:"bizans", taraf:["bizans","sasani"],
  ozet:"Belisarios, Daras surlarının önüne kazdırdığı hendek düzeniyle Pers mirranı Perozes'in ordusunu yendi; Bury, Persler için uzun süredir ilk yenilgi olduğunu aktarır.",
  kaynak:"Bury, Later Roman Empire (1889) I 374-377 (Prokopios'tan aktarım), okundu",
  ic_not:"Bury yılı 530 verir; Perozes'in Nisibis'e Haziran'da vardığı Theophanes'ten aktarılır, muharebe günü verilmez ⇒ YYYY-01-01. TDV'de ayrı madde aranmadı." },

{ t:"0533-01-01", kesinlik:"yil", tur:"meydan", ad:"Ad Decimum Muharebesi",
  taraf_metin:"Vandal Krallığı (Gelimer)", sonuc:"zafer", galip:"bizans", taraf:["bizans","vandal"],
  ozet:"Belisarios Kartaca'ya yürürken şehrin 10 mil dışında Vandallarla çarpıştı; Gelimer kardeşi Ammatas'ın ölümünün yasına gömülünce Vandallar bozuldu, Belisarios iki gün sonra Kartaca'ya girdi.",
  kaynak:"Bury, Later Roman Empire (1889) I 386, okundu",
  ic_not:"Bury yalnız «Eylül 533» der; gün yok ⇒ yıl hassasiyeti." },

{ t:"0533-01-01", kesinlik:"yil", tur:"meydan", ad:"Tricamarum (Tricamaron) Muharebesi",
  taraf_metin:"Vandal Krallığı (Gelimer)", sonuc:"zafer", galip:"bizans", taraf:["bizans","vandal"],
  ozet:"Gelimer, Sardinya'dan dönen kardeşi Tzazo ile birleşip Kartaca yakınında Belisarios'a karşı çıktı; Tzazo öldü, Vandallar bozguna uğradı, kral Numidya dağlarına kaçtı.",
  kaynak:"Bury, Later Roman Empire (1889) I 386, okundu",
  ic_not:"Bury Ad Decimum'dan sonraki ikinci savaşı yıl sonundan önce der (533); gün/ay yok." },

{ t:"0552-01-01", kesinlik:"yil", tur:"meydan", ad:"Taginae (Busta Gallorum) Muharebesi",
  taraf_metin:"Doğu Got Krallığı (Totila)", sonuc:"zafer", galip:"bizans", taraf:["bizans","dogu-got"],
  ozet:"Narses'in ordusu küçük bir tepeyi önce tutup kanatlarını güçlendirdi; Totila mızrakla yetinen süvarisine güvendi, Got ordusu bozuldu, Totila ölümcül yaralanıp öldü.",
  kaynak:"Bury, Later Roman Empire (1889) I 413 (+ dipnot), okundu",
  ic_not:"Bury: «Temmuz ya da Ağustos 552»; Prokopios gün vermez, Bury da kesin gün bulamadığını yazar ⇒ yıl hassasiyeti. Muharebe yeri tartışmalı (Sassoferrato/Scheggia) ⇒ koordinat yok. «Taginae» adı Bury metninde okunmadı (OCR'da bulunamadı); ad Bury'nin anlatısındaki muharebe için geleneksel addır — adın kaynakta doğrulanması BORÇ." },

{ t:"0627-01-01", kesinlik:"yil", tur:"meydan", ad:"Ninova Muharebesi",
  taraf_metin:"Sâsânî (Hüsrev II, komutan Razates)", sonuc:"zafer", galip:"bizans", taraf:["bizans","sasani"],
  ozet:"Herakleios, Ninova ve Gaugamela yöresinde Pers komutanı Razates'le çarpıştı; Razates tek dövüşte öldü, gece biten muharebe Bizans'ın ezici zaferiyle sonuçlandı.",
  kaynak:"Bury, Later Roman Empire (1889) II 241-242 (+ dipnot), okundu",
  ic_not:"Bury dipnotu: Theophanes muharebeyi «15. indiktion Aralık»ına koyar, gerçekte 1. indiktion (627-628) içindedir ⇒ Aralık 627; gün yok ⇒ YYYY-01-01." },

{ t:"0636-01-01", kesinlik:"yil", tur:"meydan", ad:"Yermük Savaşı",
  taraf_metin:"Müslüman Araplar (Hâlid b. Velîd)", sonuc:"yenilgi", galip:"hulefa-yi-rasidin", taraf:["bizans","hulefa-yi-rasidin"],
  ozet:"Suriye'de Bizans egemenliğini sona erdiren savaş; Hâlid b. Velîd'in komutasındaki Müslümanlar, Baanes/Theodoros komutasındaki ve Gassânî yardımcılarla güçlenmiş Bizans ordusunu Yermük (Hieromax) kıyısında yendi.",
  kaynak:"TDV, «Yermük Savaşı» (15/636, yalnız yıl) okundu; Bury (1889) II 263-265 okundu",
  ic_not:"ÇELİŞKİ: TDV 15/636; Bury savaşı 634 sonu (Ağustos) sayar, 636'yı «temelsiz» bulur (Theophanes 6125/6126 A.M., Weil'a dayanır) ve dipnotta çoğu tarihçinin 636'yı kabul ettiğini yazar; Finlay iki Yermük savaşı öne sürer (634, 636). TDV esas ⇒ 636, gün yok. İkinci bağımsız teyit (Muir/Caetani/Kaegi) OKUNMADI — hakemli karar BORÇ." },

{ t:"0674-01-01", kesinlik:"yil", tur:"kusatma", ad:"Emevî donanmasının İstanbul kuşatması (674-678)",
  taraf_metin:"Emevî Hilâfeti (Muâviye)", sonuc:"zafer", galip:"bizans", taraf:["bizans","emevi"],
  lat:41.008, lon:28.98, bitis:"0678-01-01",
  ozet:"674'te büyük bir donanmayla karadan ve denizden başlayan kuşatma 678'e kadar sürdü; surlar aşılamadı, Müslüman gemileri Grek ateşiyle yakıldı.",
  kaynak:"TDV, «İstanbul» md. (fetih/kuşatmalar bölümü), okundu",
  ic_not:"TDV yalnız yıl verir («674'te başladı, 678'e kadar sürdü») ve komutan adı vermez. Kuşatmanın ayrıntılı gün kaydı okunmadı. Koordinat: atlastaki İstanbul yerleşimi (41.008, 28.98)." },

{ t:"0717-08-15", kesinlik:"gun", tur:"kusatma", ad:"Mesleme'nin İstanbul kuşatması (717-718)",
  taraf_metin:"Emevî Hilâfeti (Mesleme, Süleyman)", sonuc:"zafer", galip:"bizans", taraf:["bizans","emevi"],
  lat:41.008, lon:28.98,
  ozet:"Mesleme 80.000 kişilik orduyla 15 Ağustos'ta şehri kuşattı, ardından 1 Eylül'de Süleyman donanmayla geldi; III. Leon Grek ateşiyle nakliye gemilerini yaktı, kıştan ve açlıktan yıpranan Araplar çekildi.",
  kaynak:"Bury, Later Roman Empire (1889) II 401-403 (+ dipnot), okundu; TDV «İstanbul» ve «Mesleme b. Abdülmelik» okundu",
  ic_not:"ÇELİŞKİ: Bury 15 Ağustos 717 (Theophanes 6209 A.M. 716-717 verir; Bury dipnotu Arapların 716-717 koyduğunu, Theophanes'in indiktion kaymasıyla öne aldığını söyler). TDV «Mesleme»: «Zilhicce 97 / Ağustos 716»da kuşatma, kaldırma emri 99/Ağustos 717; TDV «İstanbul»: 717-718, Leon'un gayretiyle. Gün 15 Ağustos Bury'den (717); 716 sayan TDV Mesleme tarihi ile bir yıl fark vardır, TDV esastır kuralıyla hakemli karar (iki bağımsız akademik kaynak) YAPILMADI — BORÇ. Bitiş (718) kaynakta gün olarak okunmadı." },

{ t:"0739-01-01", kesinlik:"yil", tur:"meydan", ad:"Akroinon Muharebesi",
  taraf_metin:"Emevî Hilâfeti (Malik, Seyyid Battâl)", sonuc:"zafer", galip:"bizans", taraf:["bizans","emevi"],
  ozet:"90.000 kişilik Emevî seferinde Malik ve Seyyid Battâl komutasındaki 20.000 süvari Anadolikon temasından ilerledi; III. Leon ve oğlu Konstantinos Akroinon'da onları ağır yendi, Battâl savaş meydanında öldü.",
  kaynak:"Bury, Later Roman Empire (1889) II 405-406, okundu",
  ic_not:"Bury «Leon'un son yılı (739)» der; yalnız yıl. Başka kaynaklarda 740 verilebilir — ikinci kaynak OKUNMADI, hakemli karar BORÇ." },

{ t:"0811-07-26", kesinlik:"gun", tur:"meydan", ad:"Pliska seferi: Verbitsa geçidi felaketi",
  taraf_metin:"Birinci Bulgar Devleti (Krum)", sonuc:"yenilgi", galip:"birinci-bulgar", taraf:["bizans","birinci-bulgar"],
  ozet:"I. Nikephoros 811'de Pliska'yı yağmalayıp yaktı; geri dönerken dar bir geçide kapanan Bizans ordusu gece baskınına uğradı, imparator ve çok sayıda komutan öldü.",
  kaynak:"Bury, Eastern Roman Empire (1912) s. 343-345, okundu",
  ic_not:"Bury: «Bu felaket 26 Temmuz'da oldu» (Pazar sabahı, şafağa yakın); Pliska'ya 20 Temmuz'da varıldı, Pliska'nın yakılışı bunun arasındadır. Felaket Verbitsa (Veregava'ya komşu) geçidindedir, Pliska'da değil ⇒ koordinat boş." },

{ t:"0838-08-01", kesinlik:"gun", tur:"kusatma", ad:"Amorion kuşatması",
  taraf_metin:"Abbâsî Hilâfeti (Mu'tasım)", sonuc:"yenilgi", galip:"abbasi", taraf:["bizans","abbasi"],
  lat:39.0202, lon:31.2956, bitis:"0838-08-13",
  ozet:"Halife Mu'tasım'ın 838 seferinde Amorion kuşatıldı; surların zayıf yerini bir komutan (Boiditzes) ele verdi, şehir düştü.",
  kaynak:"Bury, Eastern Roman Empire (1912), Amorion seferi bölümü ve kuşatma tarihleri dipnotu, okundu",
  ic_not:"Bury dipnotu: Afşin/Aşnas Amorion önüne Perşembe 1 Ağustos'ta vardı, halife 2 Ağustos'ta; fiilî harekât 3 Ağustos'ta; şehrin düşüşü Ya'kûbî'ye göre Ramazan Salı 13 Ağustos (kuşatma ~12-13 gün). Başlangıç = Aşnas'ın varışı. Tabari Cuma=6 Ramazan'ı Bury yanlış bulur. Bitiş 13 Ağustos Ya'kûbî'ye dayanır." },

{ t:"1071-08-26", kesinlik:"gun", tur:"meydan", ad:"Malazgirt Muharebesi",
  taraf_metin:"Büyük Selçuklu Devleti (Alp Arslan)", sonuc:"yenilgi", galip:"buyuk-selcuklu", taraf:["bizans","buyuk-selcuklu"],
  lat:39.1461, lon:42.5409,
  ozet:"Alp Arslan, Ahlat-Malazgirt arasındaki Rahve ovasında öğleden geceye süren meydan muharebesinde IV. Romanos Diogenes'in ordusunu ağır yendi, imparatoru esir aldı; barışta Antakya, Urfa, Menbic ve Malazgirt Selçuklulara bırakıldı.",
  kaynak:"TDV, «Malazgirt Muharebesi» (27 Zilkade 463 / 26 Ağustos 1071 Cuma) okundu",
  ic_not:"Gün TDV'den (hicrî + mîlâdî, Cuma). İkinci akademik kaynakla çift teyit OKUNMADI. Koordinat atlastaki Malazgirt (Manzikert) yerleşiminden; muharebe Malazgirt yakınındaki Rahve ovasında." },

];
