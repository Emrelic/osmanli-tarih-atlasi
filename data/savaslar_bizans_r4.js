// data/savaslar_bizans_r4.js — ROMA programı, dalga 2, dilim R4 (1081-1453): Bizans savaşları / kuşatmaları
// Ad alanı: window.SAVASLAR_BIZANS_R4. Şema: data/savaslar.js SAVASLAR kaydı
//   {t, tur, ad, taraf_metin, sonuc, lat, lon, taraf, galip, bitis} + kaynak + ic_not.
// sonuc: Osmanlı'nın taraf olduğu kayıtlarda (Bayezid ablukası, Selanik 1430) Osmanlı cephesinden;
//   Osmanlı'nın taraf olmadığı kayıtlarda BİZANS cephesinden (zafer|yenilgi); Bizans'ın taraf olmadığı
//   Sarısu kaydı "belirsiz". Kazanan galip: ile verilir; kaynakta açık galibi olmayan kayıtta galip yoktur.
// lat/lon: yalnız atlastaki mevcut yerleşimin koordinatı (data/yerlesimler*.js). Yerleşimi olmayan
//   yer (Miryokefalon, Levunion, Sarısu/Dorylaion ovası) için koordinat BOŞ bırakıldı.
// seri: yalnız Osmanlı-Bizans kayıtlarında ("bizans" serisi 1302-1461); öncesine seri verilmedi.
// Mükerrer taraması (data/savaslar.js): Koyunhisar 1302, Pelekanon 1329, İstanbul 1422, İstanbul 1453,
//   Niğbolu 1396, Varna 1444, Mûsâ Çelebi'nin İstanbul kuşatması 1411 ZATEN VAR — yazılmadı.
// Okunan kaynaklar (okundu): TDV İslâm Ansiklopedisi maddeleri "Kılıçarslan II", "Haçlılar", "İstanbul",
//   "Bayezid I", "Kılıçarslan I", "Çaka Bey", "Murad II", "Miryokefalon"; Anna Komnene, The Alexiad,
//   İng. çev. E. A. S. Dawes (1928), archive.org `alexiad-english-dawes-1928` tam metin.
// Hicrî/Jülyen: 1582 öncesi gün kaynaktaki gündür (Jülyen); çevirme yapılmadı.
window.SAVASLAR_BIZANS_R4 = [
{ t:"1081-10-18", tur:"meydan", ad:"Dyrrhachion (Draç) muharebesi", taraf_metin:"Normanlar (Robert Guiscard)", sonuc:"yenilgi", lat:41.323, lon:19.455, taraf:["bizans","sicilya-kralligi"], galip:"sicilya-kralligi",
  ozet:"I. Aleksios, Dyrrhachion önünde Robert Guiscard'ın ordusuna karşı çıktı; Bizans ordusu surların dışında ağır yenildi ve imparator ancak atının çevikliğiyle kurtuldu.",
  kaynak:"Anna Komnene, The Alexiad, çev. E. A. S. Dawes (1928), Kitap IV (Robert'ın 15 Ekim'de kamp kurması; 'on October 18th of the fifth Indiction' gece köprüyü geçişi) ve Kitap IV-V özeti (Dawes giriş: 'The Byzantines are severely defeated outside Durazzo') — okundu (archive.org alexiad-english-dawes-1928).",
  ic_not:"Gün: Dawes metni Robert'ın köprüyü gece '18 Ekim'de geçtiğini, muharebenin ertesi sabah düzenlendiğini söyler; muharebe günü olarak 18 Ekim yazıldı, 18/19 Ekim ihtimali kaynak metinden ayrılamadı (Jülyen). Taraf: Robert kaynakta Apulia dükü; atlasta Norman devlet kimliği 'sicilya-kralligi' (Norman Sicilya Kontluğu dahil) ile eşleştirildi, yaklaşıklıktır. Venedik donanması ayrı deniz çarpışmalarında Bizans yanındaydı, bu karar muharebesinde taraf yazılmadı." },

{ t:"1087-01-01", tur:"meydan", ad:"Dristra (Silistre) muharebesi", taraf_metin:"Peçenekler", sonuc:"yenilgi", lat:44.117, lon:27.260, taraf:["bizans","pecenek-konfederasyonu"], galip:"pecenek-konfederasyonu",
  ozet:"Aleksios, Peçeneklere karşı yürüttüğü baharındaki seferde Dristra yakınında ağır yenildi ve kutsal sancağını bırakmak zorunda kaldı.",
  kaynak:"Anna Komnene, The Alexiad, çev. Dawes (1928), Giriş'te Kitap VII özeti ('next spring (1087)... a grievous defeat near Dristra, close to the Danube') — okundu. Gün okunamadı: özet yalnız 1 Ağustos 1087 tutulmasını (Chalandon'a göre) ve bahar seferini söyler.",
  ic_not:"Yalnız yıl teyitli (1087); YYYY-01-01 yazıldı, gün bilinmiyor. Dristra = Silistre eşleşmesi atlas yerleşim adından kurulmuştur (Dawes metninde 'Dristra'), TDV'den ayrıca teyit edilmedi." },

{ t:"1091-04-29", tur:"meydan", ad:"Levunion (Lebunium) muharebesi", taraf_metin:"Peçenekler (Aleksios'un yanında Kumanlar)", sonuc:"zafer", taraf:["bizans","pecenek-konfederasyonu","kipcak"], galip:"bizans",
  ozet:"Aleksios ve müttefiki Kumanlar, Lebunium tepesi dibinde Peçenekleri yendi; Peçenek halkı ağır bir yıkıma uğradı.",
  kaynak:"Anna Komnene, The Alexiad, çev. Dawes (1928), Kitap VIII ('the third day of the week, the twenty ninth of April') ve Giriş özeti ('the Greek victory of Lebunium (April 29, 1091)') — okundu.",
  ic_not:"Gün 29 Nisan (Jülyen) metindedir; yıl 1091 Dawes giriş özetinden. Koordinat: atlasta Lebunium yerleşimi yok, boş. Kumanlar için atlas künyesi 'kipcak' kullanıldı." },

{ t:"1092-01-01", tur:"kusatma", ad:"Midilli kuşatması (Çaka Bey)", taraf_metin:"Çaka Bey Beyliği", sonuc:"zafer", lat:39.106, lon:26.554, taraf:["bizans","caka-beyligi"], galip:"bizans",
  ozet:"Bizans kara ve deniz kuvvetleri Midilli'yi kuşattı; Çaka Bey askerinin serbest çıkışı şartıyla adayı teslim etti, ancak Bizanslılar şartı bozup donanmasını yok etti.",
  kaynak:"TDV İslâm Ansiklopedisi, 'Çaka Bey' maddesi — okundu (1092 yılı; gün verilmez).",
  ic_not:"Yalnız yıl teyitli; YYYY-01-01. TDV, Çaka'nın ölümünü 488/1095 verir, Anna Komnene 1097'ye koyar (bu kayıtta kullanılmadı)." },

{ t:"1097-05-06", bitis:"1097-06-19", tur:"kusatma", ad:"İznik kuşatması (Birinci Haçlı Seferi)", taraf_metin:"Haçlılar ve Bizans", sonuc:"zafer", lat:40.429, lon:29.721, taraf:["selcuklu","bizans"], galip:"bizans",
  ozet:"Haçlıların İznik kuşatması 6 Mayıs 1097'de başladı; Kılıçarslan'ın yardım girişimi başarısız kaldı ve şehir Haçlı genel saldırısından önce, 19 Haziran 1097'de Bizans komutanı Butumites'e teslim edildi. Kılıçarslan'ın eşi ve çocukları İstanbul'a götürüldü.",
  kaynak:"TDV İslâm Ansiklopedisi, 'Kılıçarslan I' maddesi (21 Cemâziyelevvel 490 = 6 Mayıs 1097; 6 Receb 490 = 19 Haziran 1097); TDV 'Haçlılar' maddesi (19 Haziran 1097 teslim) — okundu. Çift teyit: iki TDV maddesi aynı bitiş gününü verir (ikisi de aynı ansiklopediden, bağımsız akademik teyit değil).",
  ic_not:"Hicrî-miladî çevirisi TDV'nin kendi parantezidir. 'selcuklu' künyesi Anadolu Selçuklu'dur (f:1075)." },

{ t:"1097-06-30", bitis:"1097-07-01", tur:"meydan", ad:"Sarısu (Bathys) ovası muharebesi (Eskişehir yakınları)", taraf_metin:"Birinci Haçlı ordusu", sonuc:"belirsiz", taraf:["selcuklu"],
  ozet:"Kılıçarslan Eskişehir'e ilerleyen Haçlıları Sarısu ovasında karşıladı; Türkler 30 Haziran 1097'de hücuma geçip Haçlı karargâhını kuşattı, ikinci Haçlı ordusunun gelişiyle iki ordu birleşti ve 1 Temmuz'da Haçlı karşı saldırısı üzerine Kılıçarslan çekildi.",
  kaynak:"TDV İslâm Ansiklopedisi, 'Kılıçarslan I' maddesi — okundu ('30 Haziran 1097 tarihinde hücuma geçip Haçlı karargâhını kuşattılar'; çekilme 1 Temmuz 1097).",
  ic_not:"Haçlı ordusu için atlasta devlet kimliği yok; taraf yalnız Selçuklu yazıldı, taraf_metin Haçlıları anar. Madde 'Dorylaion' adını kullanmaz, Sarısu (Bathys) ovası der. Koordinat boş (Eskişehir yerleşimi 39.776/30.520 ova için yaklaşıktır, yazılmadı)." },

{ t:"1176-09-17", tur:"meydan", ad:"Miryokefalon muharebesi", taraf_metin:"Bizans (I. Manuel Komnenos)", sonuc:"yenilgi", taraf:["selcuklu","bizans"], galip:"selcuklu",
  ozet:"Bütün ağırlıklarıyla geçide giren Bizans ordusu, yamaçlarda mevzilenmiş Türklerin ani saldırısına uğradı ve akşama kadar süren saldırıda tamamen imha edildi; savaş Bizans'ın Anadolu'yu geri alma ümidini yok etti.",
  kaynak:"TDV İslâm Ansiklopedisi, 'Kılıçarslan II' maddesi ('Akşama kadar devam eden saldırı sonunda Bizans ordusu tamamen imha edildi (17 Eylül 1176)') — okundu; TDV 'Miryokefalon' maddesi yalnız '1176' yılını verir — okundu.",
  ic_not:"Gün 17 Eylül 1176 yalnız TDV Kılıçarslan II maddesindedir (Miryokefalon maddesi yalnız yıl); çelişki yok. İkinci bağımsız akademik kaynak okunmadı. Koordinat boş: atlasta Miryokefalon yerleşimi yok." },

{ t:"1203-06-24", bitis:"1203-07-17", tur:"kusatma", ad:"İstanbul kuşatması (Dördüncü Haçlı Seferi, 1203)", taraf_metin:"Haçlılar ve Venedik", sonuc:"yenilgi", lat:41.008, lon:28.980, taraf:["bizans","venedik"],
  ozet:"Haçlı filosu 24 Haziran 1203'te İstanbul önlerine geldi; 17 Temmuz'da Venedikliler surlarda gedik açınca imparator şehirden kaçtı, 1 Ağustos 1203'te IV. Aleksios Angelos unvanını aldı.",
  kaynak:"TDV İslâm Ansiklopedisi, 'Haçlılar' maddesi ('Haçlı filosu 24 Haziran 1203'te İstanbul önlerine geldi'; '17 Temmuz günü Venedikliler surlarda gedik açınca imparator şehirden kaçtı') — okundu.",
  ic_not:"Haçlılar için atlasta devlet kimliği yok; taraf Bizans ve Venedik. bitis imparatorun kaçtığı gündür. Madde saldırı yönetimini ayrıntılandırmaz." },

{ t:"1204-04-06", bitis:"1204-04-13", tur:"kusatma", ad:"İstanbul'un Haçlılarca zaptı (1204)", taraf_metin:"Haçlılar ve Venedik", sonuc:"yenilgi", lat:41.008, lon:28.980, taraf:["bizans","venedik"],
  ozet:"6 Nisan'daki ilk Haçlı saldırısı durduruldu, bir hafta sonraki saldırıda şehir düştü (13 Nisan 1204); Enrico Dandolo ve Haçlı reislerinin izniyle üç gün yağmalandı; Bizans toprakları Haçlılarla Venedikliler arasında paylaşıldı ve Latin İmparatorluğu kuruldu.",
  kaynak:"TDV İslâm Ansiklopedisi, 'Haçlılar' maddesi ('6 Nisan'da yapılan ilk Haçlı saldırısı durduruldu... (13 Nisan 1204)'); 'İstanbul' maddesi ('Haçlılar şehri zaptettiler (13 Nisan 1204)') — okundu.",
  ic_not:"t: ilk saldırı günüdür (1204'te kuşatmanın başlangıç günü TDV'de ayrı verilmez); bitis fetih günüdür. Haçlılar için atlasta devlet kimliği yok. Latin İmparatorluğu künyesi f:1204-04-13 ile uyumludur." },

{ t:"1261-07-25", tur:"kusatma", ad:"İstanbul'un Bizans'ça geri alınışı (1261)", taraf_metin:"İznik birlikleri", sonuc:"zafer", lat:41.008, lon:28.980, taraf:["iznik-imparatorlugu","latin-imparatorlugu"], galip:"iznik-imparatorlugu",
  ozet:"İznik birlikleri 25 Temmuz 1261'de İstanbul'daki Batı hâkimiyetine son vermeyi başardı.",
  kaynak:"TDV İslâm Ansiklopedisi, 'İstanbul' maddesi ('25 Temmuz 1261'de İznik birlikleri... şehirdeki Batı hâkimiyetine son vermeyi başardı') — okundu.",
  ic_not:"Bu kayıtta yalnız TDV'nin tek cümlesi kullanıldı; fetih biçimi ve komutanlar okunmadı. Taraf kimliği 'iznik-imparatorlugu' (künye f:1204-04-13, t:1261-07-25); şehir geri alınınca Bizans ardıl olarak sürer." },

{ t:"1394-01-01", tur:"kusatma", ad:"Yıldırım Bayezid'in İstanbul kuşatması ve ablukası (1394-1402)", taraf_metin:"Bizans (Manuel II)", sonuc:"belirsiz", lat:41.008, lon:28.980, taraf:["osmanli","bizans"], seri:"bizans",
  ozet:"Yedi yıldır abluka altında tutulan İstanbul 1394 ilkbaharında yeniden sıkı kuşatma altına alındı; 1396'da Haçlı kuvvetlerinin Balkanlara girdiği haberiyle kuşatma kaldırıldı, 1400 baharında başlayan ve şiddetlenen muhasara Timur'un Anadolu'ya girmesiyle sona erdi. II. Manuel yardım için 10 Aralık 1399'da Avrupa'ya gitti.",
  kaynak:"TDV İslâm Ansiklopedisi, 'Bayezid I' maddesi ('1394 ilkbaharında yeniden sıkı bir kuşatma'; Manuel Avrupa'ya gitti, 10 Aralık 1399); 'İstanbul' maddesi (1396 kaldırma, 1400 baharı muhasara, Timur) — okundu.",
  ic_not:"Yalnız yıl/mevsim teyitli (1394 ilkbahar); YYYY-01-01. Kuşatma tek olay değil, kesintili bir abluka: 'İstanbul' maddesi 1396 ve 1400 muhasaralarını, 'Bayezid I' maddesi 1394 ve 1399 hızlanmasını anar. Madde 'yedi yıldır' abluka diyor; başlangıç yılı okunan kaynakta yok. bitis yazılmadı (Timur'un girişi günü verilmez)." },

{ t:"1430-03-29", tur:"kusatma", ad:"Selanik'in fethi (II. Murad, 1430)", taraf_metin:"Venedik", sonuc:"zafer", lat:40.640, lon:22.944, taraf:["osmanli","venedik"], galip:"osmanli", seri:"venedik",
  ozet:"Venedik'in 1423'te devraldığı Selanik, 4 Receb 833'te (29 Mart 1430) sabaha karşı yapılan genel taarruzla Osmanlılarca alındı.",
  kaynak:"TDV İslâm Ansiklopedisi, 'Murad II' maddesi ('4 Receb'de (29 Mart) sabaha karşı yapılan genel bir taarruzla kale alındı'; Venedik'in 1423'te devralışı) — okundu.",
  ic_not:"Selanik 1423'te Bizans'tan Venedik'e geçmişti; savaş Bizans'la değil Venedik'le yapılmıştır, Bizans-Selanik zincirinin sonu olduğu için bu dilime alındı. TDV tarihleri hicrî+miladî birlikte verir." }
];
