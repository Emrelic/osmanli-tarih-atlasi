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
// R3 TEYİT DALGASI (8 Aralık 2026) — ek okunan kaynaklar (archive.org tam metin; yerelde
// atlas-kaynaklar\roma-r3\): The Cambridge Medieval History II (1913): Diehl (Justinian'ın batı fethi,
// s. 13 Decimum/Tricamarum, Taginae), Baynes bölüm IX (Ninova, s. 298), C. H. Becker bölüm XI
// (Yermük, s. 344), E. W. Brooks bölüm XIII (s. 391-417; Konstantinopolis saldırıları s. 397);
// CMH IV (1923): E. W. Brooks bölüm V (s. 119-138) ve Kronolojik Tablo, Bulgar bölümü s. 233;
// E. W. Brooks, JHS 18 (1898) s. 182-208; Mango-Scott, The Chronicle of Theophanes Confessor
// (Oxford 1997); A. A. Vasiliev, Byzance et les Arabes I (Bruxelles 1935) s. 156, 170, 437-445;
// TDV «Bizans» (8.12.2026). Okunmadı: Procopius (yalnız Bury/CMH aktarımı), Kaegi, Donner,
// Caetani, Muir'in Yermük bölümü yalnız taranmıştır (634 sayar).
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
  kaynak:"Bury, Later Roman Empire (1889) I 374-377 (Prokopios'tan aktarım), okundu ; CMH II (1913), Justinian'ın doğu yönetimi/Pers savaşı bölümü: «signal victory at Dara in 530, the first victory won against Persia for many years» (sayfa OCR'da okunamadı), okundu",
  ic_not:"ÇİFT TEYİT (yıl 530): Bury 1889 + CMH II (1913). Bury yılı 530 verir; Perozes'in Nisibis'e Haziran'da vardığı Theophanes'ten aktarılır, muharebe günü verilmez; CMH II gün vermez ⇒ YYYY-01-01. TDV'de ayrı madde aranmadı." },

{ t:"0533-09-13", kesinlik:"gun", tur:"meydan", ad:"Ad Decimum Muharebesi",
  taraf_metin:"Vandal Krallığı (Gelimer)", sonuc:"zafer", galip:"bizans", taraf:["bizans","vandal"],
  ozet:"Belisarios Kartaca'ya yürürken şehrin 10 mil dışında Vandallarla çarpıştı; Gelimer kardeşi Ammatas'ın ölümünün yasına gömülünce Vandallar bozuldu, Belisarios iki gün sonra Kartaca'ya girdi.",
  kaynak:"Bury, Later Roman Empire (1889) I 386, okundu ; CMH II (1913), Diehl, Justinian'ın batı fethi bölümü, s. 13: «On September 13 the battle of Decimum was fought, and shattered Gelimer's hopes by a single blow, while Carthage … fell into the conqueror's hands undefended», okundu",
  ic_not:"GÜN 13 Eylül 533: CMH II (Diehl, s. 13) açıkça yazar; Bury 1889 yalnız «Eylül 533» der (ay uyumlu). Gün tek kaynaklı (CMH II; Bury ayı teyit eder, günü vermez); Procopius'un kendi metni okunmadı ⇒ 'çift teyit' yalnız ay/yıl içindir. Önceki sürüm 0533-01-01 yıl düzeyindeydi." },

{ t:"0533-01-01", kesinlik:"yil", tur:"meydan", ad:"Tricamarum (Tricamaron) Muharebesi",
  taraf_metin:"Vandal Krallığı (Gelimer)", sonuc:"zafer", galip:"bizans", taraf:["bizans","vandal"],
  ozet:"Gelimer, Sardinya'dan dönen kardeşi Tzazo ile birleşip Kartaca yakınında Belisarios'a karşı çıktı; Tzazo öldü, Vandallar bozguna uğradı, kral Numidya dağlarına kaçtı.",
  kaynak:"Bury, Later Roman Empire (1889) I 386, okundu ; CMH II (1913), Diehl, s. 13: «on the day of Tricamarum (mid-Dec. 533) the Byzantine cavalry again overcame the impetuosity of the barbarians … the final and decisive defeat», okundu",
  ic_not:"ÇİFT TEYİT (yıl 533; ay Aralık): Bury 1889 (yıl sonundan önce) + CMH II (Diehl, s. 13: «mid-Dec. 533», Aralık ortası). Gün YOK (CMH II gün rakamı vermez, Procopius okunmadı) ⇒ YYYY-01-01; ay (Aralık ortası) CMH II'den beyan edildi, tek kaynaklı." },

{ t:"0552-01-01", kesinlik:"yil", tur:"meydan", ad:"Taginae (Busta Gallorum) Muharebesi",
  taraf_metin:"Doğu Got Krallığı (Totila)", sonuc:"zafer", galip:"bizans", taraf:["bizans","dogu-got"],
  ozet:"Narses'in ordusu küçük bir tepeyi önce tutup kanatlarını güçlendirdi; Totila mızrakla yetinen süvarisine güvendi, Got ordusu bozuldu, Totila ölümcül yaralanıp öldü.",
  kaynak:"Bury, Later Roman Empire (1889) I 413 (+ dipnot), okundu ; CMH II (1913), Diehl, s. 17: «He encountered the Goths in the Apennines at Taginae (May or June 552), not far from the site of Busta Gallorum where, Procopius tells us, Camillus repulsed the Gauls», okundu",
  ic_not:"ÇİFT TEYİT (yıl 552; ad Taginae): Bury 1889 + CMH II (Diehl, s. 17). ÇELİŞKİ (ay, çözülmemiş): Bury «Temmuz ya da Ağustos 552»; CMH II «Mayıs ya da Haziran 552» — iki okunan kaynak çelişir, üçüncü kaynak (Procopius, Evagrios, Ostrogorsky vb.) okunmadı ⇒ HAKEMLİK SÜRÜYOR: okunan Bury + Diehl, okunamayan Procopius/diğerleri; gün ve ay seçilmedi ⇒ YYYY-01-01. Muharebe yeri tartışmalı (Sassoferrato/Scheggia) ⇒ koordinat yok. «Taginae» adı CMH II metninde doğrulandı (önceki BORÇ kapandı); Bury metninde OCR'da bulunamamıştı." },

{ t:"0627-12-12", kesinlik:"gun", tur:"meydan", ad:"Ninova Muharebesi",
  taraf_metin:"Sâsânî (Hüsrev II, komutan Razates)", sonuc:"zafer", galip:"bizans", taraf:["bizans","sasani"],
  ozet:"Herakleios, Ninova ve Gaugamela yöresinde Pers komutanı Razates'le çarpıştı; Razates tek dövüşte öldü, gece biten muharebe Bizans'ın ezici zaferiyle sonuçlandı.",
  kaynak:"Bury, Later Roman Empire (1889) II 241-242 (+ dipnot), okundu ; Mango-Scott, Chronicle of Theophanes (1997), AM 6118 [AD 625/6] bölümü: «Battle was given on Saturday, 12 December» (dipnot: «12 Dec. fell on a Saturday in 627»; yıl 626 değil 627, çünkü Hüsrev Şubat 628'de öldürüldü), okundu ; CMH II (1913), N. H. Baynes, bölüm IX, s. 298: «Here (12 Dec.) he won a decisive victory over Rāhzādh», okundu",
  ic_not:"GÜN 12 Aralık 627 ÇİFT TEYİT: Theophanes (Mango-Scott çevirisi; Cumartesi, hafta günü 627 Jülyen takvimine uyar) + Baynes CMH II s. 298. Bury 1889 dipnotu muharebeyi Theophanes'in 15. indiktion Aralık'ına koyar, gerçekte 1. indiktion (627-628) içindedir ⇒ Aralık 627 (aynı sonuç). Üç okuma ortak birincil kaynak Theophanes'e dayanabilir. Önceki sürüm 0627-01-01 yıl düzeyindeydi. Not: Ninova tarihi 626 (Theophanes AM yılı) değil 627'dir (Mango-Scott)." },

{ t:"0636-08-20", kesinlik:"gun", tur:"meydan", ad:"Yermük Savaşı",
  taraf_metin:"Müslüman Araplar (Hâlid b. Velîd)", sonuc:"yenilgi", galip:"hulefa-yi-rasidin", taraf:["bizans","hulefa-yi-rasidin"],
  ozet:"Suriye'de Bizans egemenliğini sona erdiren savaş; Hâlid b. Velîd'in komutasındaki Müslümanlar, Baanes/Theodoros komutasındaki ve Gassânî yardımcılarla güçlenmiş Bizans ordusunu Yermük (Hieromax) kıyısında yendi.",
  kaynak:"TDV, «Yermük Savaşı» (Mustafa Fayda; başlıkta «15/636»; metinde «12 Receb 15 (20 Ağustos 636)», Süryânî kaynağa göre de 20 Ağustos 636 = Selevkos 947) okundu; Bury (1889) II 263-265 okundu ; CMH II (1913), C. H. Becker, bölüm XI, s. 344: «The decisive stroke in these fights, extending over months, happened on 20 Aug. 636», okundu ; Mango-Scott, Theophanes (1997), AM 6126 [AD 633/4], dipnot 2: Loos ayı «July in the Macedonian calendar. The day of the week corresponds to AD 636», okundu",
  ic_not:"HAKEMLİ KARAR (yıl ve gün): ÇELİŞKİ — Bury 1889 savaşı 634 sonu (Ağustos) sayar, 636'yı «temelsiz» bulur (Theophanes 6125/6126 A.M., Weil'a dayanır; Bury dipnotta çoğu tarihçinin 636'yı kabul ettiğini de yazar); Finlay iki Yermük savaşı öne sürer (634, 636); Muir (1883, taranmış, yalnız bölüm başlığı okundu) 634 sayar; TDV 636 ve 20 Ağustos. TDV (Seyf b. Ömer'in 13/634 rivayetine karşı İbn İshak, Vâkıdî, Halîfe b. Hayyât, Medâinî'nin 15 tarihini seçer; Süryânî çağdaş kaynak 20 Ağustos 636 verir). Hakem: (1) CMH II (Becker) s. 344: 20 Ağustos 636 (bağımsız akademik kaynak); (2) Mango-Scott 1997: Theophanes'in Hiermouchas bilgisinin 'haftanın günü AD 636'ya uyar' (Salı 23 Loos; yılın 636 olduğunu doğrular, günü 20 Ağustos'tan farklı verir: Theophanes'in ilk gün 'Salı 23 Loos'u 636 Temmuz'una denk gelir, çok günlü çarpışmanın ilk günü olabilir). Bağımsız ≥2 akademik kaynak (Becker, Mango-Scott) TDV ile aynı yılı verir; 20 Ağustos 636 günü TDV + Becker. SEÇİLEN: 20 Ağustos 636 (Jülyen). Bury'nin 634'ü reddedildi (Bury'nin kendi dipnotu da çoğunluğun 636 dediğini yazar). Önceki sürüm 0636-01-01 yıl düzeyindeydi ve TDV'nin 20 Ağustos'unu atlamıştı." },

{ t:"0674-01-01", kesinlik:"yil", tur:"kusatma", ad:"Emevî donanmasının İstanbul kuşatması (674-678)",
  taraf_metin:"Emevî Hilâfeti (Muâviye)", sonuc:"zafer", galip:"bizans", taraf:["bizans","emevi"],
  lat:41.008, lon:28.98, bitis:"0678-01-01",
  ozet:"674'te büyük bir donanmayla karadan ve denizden başlayan kuşatma 678'e kadar sürdü; surlar aşılamadı, Müslüman gemileri Grek ateşiyle yakıldı.",
  kaynak:"TDV, «İstanbul» md. (fetih/kuşatmalar bölümü), okundu ; CMH II (1913), E. W. Brooks, bölüm XIII, s. 397: «the combined fleet appeared before Constantinople in spring 674, and after occupying Cyzicus assailed the city without success from April to September … attacked Constantinople each year down to 677 … when the loss in men and ships compelled it to withdraw»; dipnot: papaya 678'de İstanbul'a temsilci çağrısı kuşatmanın 677'den uzun sürmediğini gösterir; Mardaite akını (678) ve barış, okundu",
  ic_not:"ÇİFT TEYİT (yıl 674 başlangıç): TDV + Brooks 1913. Başlangıç ayı: Brooks «ilkbahar 674» (saldırı Nisan-Eylül 674) — ay beyanı tek kaynaklı; gün yok ⇒ YYYY-01-01. BİTİŞ ÇELİŞKİSİ (beyan): TDV «678'e kadar sürdü»; Brooks 677'de donanmanın çekildiğini, 678'de Mardaite akını ve barışın geldiğini yazar (kuşatma 677'den uzun sürmedi, dipnot). Bitiş 678 TDV'den kaldı (barış/çekilişin tamamlandığı yıl); 677 Brooks beyanıdır; ikinci bağımsız akademik kaynak ikisini ayıracak şekilde okunmadı ⇒ TDV bitişi kalır. Komutan adı TDV'de yok; Brooks Sufyan/Fadala/Kays'ı anar (maddeye yazılmadı). Koordinat: atlastaki İstanbul yerleşimi (41.008, 28.98)." },

{ t:"0717-08-15", kesinlik:"gun", tur:"kusatma", ad:"Mesleme'nin İstanbul kuşatması (717-718)",
  taraf_metin:"Emevî Hilâfeti (Mesleme, Süleyman)", sonuc:"zafer", galip:"bizans", taraf:["bizans","emevi"],
  lat:41.008, lon:28.98,
  ozet:"Mesleme 80.000 kişilik orduyla 15 Ağustos'ta şehri kuşattı, ardından 1 Eylül'de Süleyman donanmayla geldi; III. Leon Grek ateşiyle nakliye gemilerini yaktı, kıştan ve açlıktan yıpranan Araplar çekildi.",
  kaynak:"Bury, Later Roman Empire (1889) II 401-403 (+ dipnot), okundu; TDV «İstanbul» ve «Mesleme b. Abdülmelik» okundu; TDV «Bizans» okundu (715); Mango-Scott, Theophanes (1997), AM 6209-6210, s. 544-546 okundu; CMH IV (1923) Brooks bölüm V s. 119 okundu; Brooks JHS 18 (1898) s. 195-196 okundu",
  ic_not:"HAKEMLİ KARAR (yıl, gün): ÇELİŞKİ — TDV «Mesleme b. Abdülmelik»: Mesleme Eylül 715'te Dâbık'tan hareket etti, «İstanbul'u muhasara altına aldı (Zilhicce 97 / Ağustos 716)», kuşatmayı «99 yılı başlarında (Ağustos 717)» kaldırdı; TDV «Bizans» «715 yılında … kuşattılar, iki yıl devam eden kuşatma»; TDV «İstanbul» 717-718 (yani TDV'nin kendi maddeleri 715/716/717 arasında kendi içinde çelişir). Bury 1889 15 Ağustos 717 (Theophanes). Hakem kaynaklar: (1) [Mango-Scott-1997] Theophanes AM 6209 [AD 716/17], s. 544-546: «Masalmas laid siege to the City on 15 August … On 1 September of the 1st indiction [717] Souleiman sailed up with his fleet», dipnot 17: «AD 717»; ayrılış AM 6210: «on 15 August, the Hagarenes moved off» = 15 Ağustos 718; (2) [Brooks-1923] CMH IV, bölüm V, s. 119: Mesleme Trakya'ya geçip İstanbul önüne geldi, «On 1 September a fleet under … Sulaimān joined him … Omar II … recalled the Muslim armament (15 August 718)», «the expedition of 716-718»; (3) [Brooks-1898] JHS 18, s. 195-196: Taberî Mesleme'nin gönderilişini hicrî 98'e (25 Ağu 716-13 Ağu 717) koyar, kuşatmanın hicrî 99'a (14 Ağu 717-2 Ağu 718) uzandığını gösterir; (4) TDV «İstanbul» 717-718. Brooks CMH IV s. 119 Arap ordusunun III. Leon'un cülûsunda (25 Mart 717) hâlâ batı Anadolu'da olduğunu yazar, yani İstanbul önüne varış 717'dir; TDV Mesleme maddesinin 716'sı (Zilhicce 97 / Ağustos 716) bu iki kaynakla uzlaşmaz, seferin başlangıç yılı (Eylül 715-716 Anadolu harekâtı) ile İstanbul'un muhasarasını birleştirmiş görünür (bu açıklama tahmindir; TDV'nin hangi kaynağa dayandığı okunmadı). SEÇİLEN: kuşatmanın İstanbul önünde başlangıcı 15 Ağustos 717, kaldırılış 15 Ağustos 718. Bağımsız ≥2 akademik kaynak (Mango-Scott, Brooks 1923) + TDV 'İstanbul' md. aynı 717'dir. GÜN UYARISI: 15 Ağustos'un tek birincil kaynağı Theophanes'tir; Mango-Scott dipnotu (n. 16) tam bir yıl sürmesinin olası olmadığını (15 Ağustos Meryem Ana'nın Koimesis bayramıdır), Nikephoros'un 13 ay süre vermesinin başlangıcın 15 Temmuz olabileceğini gösterdiğini yazar; Brooks (CMH IV s. 119) başlangıcı «Temmuz» gösterir (Mesleme'nin Trakya'ya varışı). Gün 15 Ağustos kaynaktaki sayıdır; beyanlıdır." },

{ t:"0740-01-01", kesinlik:"yil", tur:"meydan", ad:"Akroinon Muharebesi",
  taraf_metin:"Emevî Hilâfeti (Malik, Seyyid Battâl)", sonuc:"zafer", galip:"bizans", taraf:["bizans","emevi"],
  ozet:"90.000 kişilik Emevî seferinde Malik ve Seyyid Battâl komutasındaki 20.000 süvari Anadolikon temasından ilerledi; III. Leon ve oğlu Konstantinos Akroinon'da onları ağır yendi, Battâl savaş meydanında öldü.",
  kaynak:"Bury, Later Roman Empire (1889) II 405-406, okundu ; TDV «Bizans»: «III. Leon'un Akroinon'da (Afyonkarahisar yakınları) bir müslüman ordusunu bozguna uğratarak (740) kazandığı başarı», okundu ; Mango-Scott, Theophanes (1997), AM 6231 [AD 738/9], s. 570-571 (dipnot 1: «AD 740»), okundu ; CMH IV (1923) Brooks bölüm V, s. 121, okundu ; Brooks JHS 18 (1898) s. 201-202, okundu",
  ic_not:"HAKEMLİ KARAR (yıl): ÇELİŞKİ — Bury 1889 «Leon'un son yılı (739)» der; CMH IV kronolojik tablosu da «739» yazar; TDV «Bizans» 740. Hakem: Mango-Scott 1997 Theophanes'in «Mayıs, 8. indiktion» saldırısını AD 740'a çevirir; Brooks CMH IV s. 121 metni «For 740 a great invasion … Sulaiman crossed the frontier in May … Malik and Battal … routed by Leo himself and both killed» (740); Brooks JHS 1898 Taberî'ye göre Battâl'ın hicrî 122'de (7 Ara 739-25 Kas 740) öldüğünü yazar, yaz seferi 740. İki bağımsız akademik kaynak (Mango-Scott, Brooks) TDV'nin 740'ını doğrular; SEÇİLEN 740 (kronoloji dosyası data/kronoloji_bizans_r3b.js Akroinon maddesiyle aynı yıl, aynı karar). Bury'nin 739'u Theophanes'in AM 6231 yılının (738/9) çevrilmemesinden doğar. Gün yok (Theophanes seferin Mayıs'ta başladığını yazar, muharebe günü verilmez) ⇒ YYYY-01-01. Ayrıntı: Mango-Scott AM 6231 dipnotları: komutanlar Abdullah el-Battâl (sonradan Seyyid Battal) ve Malik b. Şu'ayb; Süleyman b. Hişam 60.000 askerle Kapadokya'ya yöneldi." },

{ t:"0811-07-26", kesinlik:"gun", tur:"meydan", ad:"Pliska seferi: Verbitsa geçidi felaketi",
  taraf_metin:"Birinci Bulgar Devleti (Krum)", sonuc:"yenilgi", galip:"birinci-bulgar", taraf:["bizans","birinci-bulgar"],
  ozet:"I. Nikephoros 811'de Pliska'yı yağmalayıp yaktı; geri dönerken dar bir geçide kapanan Bizans ordusu gece baskınına uğradı, imparator ve çok sayıda komutan öldü.",
  kaynak:"Bury, Eastern Roman Empire (1912) s. 343-345, okundu ; CMH IV (1923), Bulgar bölümü s. 233: «On 26 July the Greek army was annihilated … an Emperor had fallen in battle», okundu ; Mango-Scott, Theophanes (1997), AM 6303: «These things happened on 26 July of the 4th indiction», s. 672-673, okundu",
  ic_not:"GÜN 26 Temmuz 811 ÇİFT TEYİT: Bury 1912 + CMH IV s. 233 + Mango-Scott 1997 (Theophanes AM 6303; Mango-Scott dipnotu Treadgold'un Bulgaristan'a girişi 20 Temmuz'dan 11 Temmuz'a düzeltme önerisini anar ama 'felaketin 26 Temmuz'a kesin tarihli olduğunu' yazar). ÇELİŞKİ (beyan): CMH IV'ün başka bir bölümü (Diehl/Bizans bölümü) «25 July 811» yazar; üç okuma 26 Temmuz'da birleşir. Ortak birincil kaynak: Theophanes. Bury: «Bu felaket 26 Temmuz'da oldu» (Pazar sabahı, şafağa yakın); Pliska'ya 20 Temmuz'da varıldı, Pliska'nın yakılışı bunun arasındadır. (26 Temmuz 811 Jülyen takvimde Cumartesi'dir; Bury'nin 'Pazar sabahı' ifadesi şafağı sonraki güne kaydırabilir, kaynak çelişkisi olarak beyan edilir.) Felaket Verbitsa (Veregava'ya komşu) geçidindedir, Pliska'da değil ⇒ koordinat boş." },

{ t:"0838-08-01", kesinlik:"gun", tur:"kusatma", ad:"Amorion kuşatması",
  taraf_metin:"Abbâsî Hilâfeti (Mu'tasım)", sonuc:"yenilgi", galip:"abbasi", taraf:["bizans","abbasi"],
  lat:39.0202, lon:31.2956, bitis:"0838-08-12",
  ozet:"Halife Mu'tasım'ın 838 seferinde Amorion kuşatıldı; surların zayıf yerini bir komutan (Boiditzes) ele verdi, şehir on iki günlük kuşatmadan sonra düştü.",
  kaynak:"Bury, Eastern Roman Empire (1912), Amorion seferi bölümü ve kuşatma tarihleri dipnotu, okundu ; TDV «Bizans»: «on iki günlük bir kuşatmadan sonra şehri 12 Ağustos'ta zaptetti» ve TDV «Mu'tasım-Billâh»: «17 Ramazan 223 (12 Ağustos 838) tarihinde fethedildi», okundu ; Vasiliev, Byzance et les Arabes I (1935) s. 170 («Amorium tomba, vraisemblablement, le 12 août») ve s. 441 kronoloji tablosu («838, 1er août. Début du siège d'Amorium. 838, 12 août … Prise d'Amorium»), okundu",
  ic_not:"HAKEMLİ KARAR (bitiş günü): ÇELİŞKİ — Bury 1912 dipnotu: Ya'kûbî'ye göre şehir Ramazan'da Salı günü düştü = 13 Ağustos (Aşnas'ın varışı Perşembe 1 Ağustos, halife 2 Ağustos; fiilî harekât 3 Ağustos; kuşatma 12-13 gün; Tabari'nin Cuma = 6 Ramazan'ını Bury yanlış bulur). TDV «Mu'tasım-Billâh» ve TDV «Bizans» 12 Ağustos (17 Ramazan 223) verir; Vasiliev 1935 de Ya'kûbî'nin 17 Ramazan tarihini 12 Ağustos'a çevirir («vraisemblablement») ve tablosuna 12 Ağustos'u yazar. Bağımsız bir akademik kaynak (Vasiliev) TDV ile aynı günü verdiği ve ikisinin 12 günlük kuşatma süresi 1 Ağustos başlangıcıyla tutarlı olduğu için SEÇİLEN: 12 Ağustos 838 (bitiş 0838-08-12; önceki 13 Ağustos Bury'dendi; atlasın data/kronoloji_cok_ms1_1000_ortadogu.js 838-08-12 maddesiyle de uyumlu). Beyan: Bury'nin 13 Ağustos'u hafta günü (Salı) hesabına dayanır; 12 Ağustos 838 Jülyen takvimde Pazartesi'dir, 13 Ağustos Salı'dır. Başlangıç 1 Ağustos: Bury + Vasiliev (Taberî) + TDV (12 günlük kuşatma, 12 Ağustos'tan geriye) — çift teyit (Aşnas'ın Amorion önüne varışı; halife 2 Ağustos'ta)." },

{ t:"1071-08-26", kesinlik:"gun", tur:"meydan", ad:"Malazgirt Muharebesi",
  taraf_metin:"Büyük Selçuklu Devleti (Alp Arslan)", sonuc:"yenilgi", galip:"buyuk-selcuklu", taraf:["bizans","buyuk-selcuklu"],
  lat:39.1461, lon:42.5409,
  ozet:"Alp Arslan, Ahlat-Malazgirt arasındaki Rahve ovasında öğleden geceye süren meydan muharebesinde IV. Romanos Diogenes'in ordusunu ağır yendi, imparatoru esir aldı; barışta Antakya, Urfa, Menbic ve Malazgirt Selçuklulara bırakıldı.",
  kaynak:"TDV, «Malazgirt Muharebesi» (27 Zilkade 463 / 26 Ağustos 1071 Cuma) okundu",
  ic_not:"Gün TDV'den (hicrî + mîlâdî, Cuma). İkinci akademik kaynakla çift teyit OKUNMADI. Koordinat atlastaki Malazgirt (Manzikert) yerleşiminden; muharebe Malazgirt yakınındaki Rahve ovasında." },

];
