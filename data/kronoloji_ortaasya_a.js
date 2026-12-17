// -*- coding: utf-8 -*-
// KRONOLOJI_ORTAASYA_A — Orta Asya hanlıkları (Buhara · Hîve · Hokand) ve Rus ilerleyişi, 1868-1888
// Parça ortaasya_a, 9 Aralık 2026. Her madde kaynağı AÇILIP OKUNARAK yazıldı (ham metin, py -I ile tarandı).
// OKUNDU: Eugene Schuyler, "Turkistan: Notes of a Journey in Russian Turkistan, Khokand, Bukhara and Kuldja",
//   2 cilt, 1876 (archive.org: turkistannotesof01schu, turkistannotesof02schu — tam metin);
//   G. N. Curzon, "Russia in Central Asia in 1889" (archive.org: russiaincentral01curzgoog — tam metin);
//   TDV "Hokand Hanlığı", "Hîve Hanlığı", "Şeybânî Han (Muhammed)", "Abdullah Han", "Buhara Hanlığı", "Özbekler",
//   "Ubeydullah Han" (islamansiklopedisi.org.tr; yalnız günlü cümleler alındı); EB1911 "Khokand" (en.wikisource).
// OKUNAMADI / BULUNAMADI: en.wikisource.org action=raw 403-429 (Wikimedia hata sayfası; aşılmadı); EB1911 "Bokhara" ve
//   "Khiva" madde adresleri 404; TDV "Nasrullah Han" ve "Aleksandr Kaufmann" madde adresleri yok (arama sayfası döndü);
//   TDV Buhara Hanlığı/Ubeydullah Han maddelerinde gün yok (yıl-yalnız). dergipark/Vámbéry "History of Bokhara" açılmadı.
// TAKVİM: Schuyler anlatı günleri Batı (Gregoryen) takvimidir: kendi "X (Y)" kalıplarında İLK gün Jülyen, parantez
//   Gregoryen (ör. "June 23 (July 5), 1868"). Kanıt: anlatıdaki "June 10" (Hîve'nin teslimi) atlasın zaten Gregoryene
//   çevirdiği 1873-06-10 (TDV 29 Mayıs Jülyen) ile örtüşür; Hocend "June 5, 1866" de atlasta 1866-06-05'tir. Curzon
//   Batı günleri verir. Rus resmî tarihleri Jülyen ise karşılığı ic_not'ta iki günüyle yazıldı.
window.KRONOLOJI_ORTAASYA_A = [

// === A) HÎVE SEFERİ 1873 (Kaufmann; Schuyler II, "The Khivan campaign") ==============================
{ taraflar: ["rusya", "hive"], kimlik:"m-039096","toprak":false,  t:"1873-05-30", b:"Kaufmann'ın Türkistan müfrezesi Ceyhun'u (Amu Derya) geçmeye başladı", tur:"savas", onem:3, dunya:1, kapsam:"dis",
  etiket:["askeri","hive","rus-ilerleyisi"],
  yer_id:"Hîve",
  d:"Taşkent ve Cizzak'tan gelen Rus kuvvetleri Hîve topraklarına girmek için Ceyhun'un karşı yakasına geçişe 30 Mayıs'ta başladı; geçiş 3 Haziran'da tamamlandı. Hanlığın başkentine giden yol böylece açıldı.",
  kaynak:"Eugene Schuyler, Turkistan, cilt II (1876), Hîve seferi bölümü: \"The passage of the Amu was begun on May 30 and ended on June 3.\" (archive.org/details/turkistannotesof02schu)",
  ic_not:"Schuyler anlatı günü (Batı takvimi); Hîve'nin teslimi için atlasta zaten Gregoryen 1873-06-10 kullanılıyor, aynı sistem." },
{ taraflar: ["rusya", "hive"], kimlik:"m-039097","toprak":true,  t:"1873-06-04", b:"Ruslar Hazarasp'ı savaşsız aldı; Hîve Hanı Seyyid Muhammed Rahim mektup gönderdi", tur:"toprak-kayip", onem:3, dunya:1, kapsam:"dis",
  etiket:["askeri","hive","rus-ilerleyisi"],
  yer_id:"Hîve",
  d:"Düşman tarafından terk edilen Hazarasp kalesi 4 Haziran'da Rus ordusunca işgal edildi; Kaufmann burada Hîve Hanı'nın mektubunu aldı ve 8 Haziran'da küçük bir garnizon bırakıp başkente doğru yola çıktı.",
  kaynak:"Eugene Schuyler, Turkistan, cilt II (1876): \"The town of Hazarasp was occupied on June 4, after being abandoned by the enemy. Here General Kaufmann received a letter from the Khan Seid Mohammed Rahim...\"; \"On June 8 ... set off on the road to Khiva\"",
  ic_not:"Schuyler anlatı günü (Batı takvimi); 'Seid Mohammed Rahim' = II. Muhammed Rahim (Seyyid Muhammed Rahim Bahadır Han)." },
{ taraflar: ["hive", "rusya"], kimlik:"m-039098","toprak":true,  t:"1873-06-14", b:"Hîve Hanı Seyyid Muhammed Rahim Rus karargâhına gelip teslim oldu", tur:"hukumdar", onem:4, dunya:2, kapsam:"dis",
  etiket:["siyaset","hive","rus-ilerleyisi"],
  yer_id:"Hîve",
  d:"Şehrin 10 Haziran'da Ruslara teslim olmasından sonra Yomut Türkmenleri arasında bulunan han, Kaufmann'ın 13 Haziran sabahı gönderdiği mektup üzerine Hîve'ye uğramadan ertesi akşam Rus kampına gelip kendini teslim etti. Hanlık bu adımdan sonra Rus himayesi altında yönetilecekti.",
  kaynak:"Eugene Schuyler, Turkistan, cilt II (1876): \"This was sent on the morning of June 13, and on the evening of the next day the Khan, without going to Khiva, came to the Russian camp and gave himself up.\"",
  ic_not:"Schuyler anlatı günü (Batı takvimi). Atlasın 1873-06-10 (Hîve'nin alınışı) maddesinin ardılıdır; himaye antlaşması günü (1873-08-24) ayrı madde." },
{ taraflar: ["hive"], kimlik:"m-039099","toprak":false,  t:"1873-06-24", b:"Han Hîve'de kölelik ticaretinin kaldırılması emrini yayımladı", tur:"idari", onem:3, dunya:2, kapsam:"ic",
  etiket:["siyaset","hive","kolelik"],
  yer_id:"Hîve",
  d:"General Kaufmann'ın direktifiyle Hîve Hanı 24 Haziran'da halkına kölelik ve köle ticaretini kaldıran emri yayımladı; Rus müdahalesinden sonra hanlığın iç düzeninde atılan ilk resmî adımlardan biriydi. Schuyler, Hîvelilerin kölelerini kaybetmemek için kaçmak isteyenleri hapsedip işkenceden geçirdiğini de aktarır.",
  kaynak:"Eugene Schuyler, Turkistan, cilt II (1876): \"On June 24, therefore, by the direction of General Kaufmann, the Khan issued an order to his people abolishing slavery\"",
  ic_not:"Schuyler anlatı günü (Batı takvimi). Emrin fiilen uygulanma düzeyi bu kaynakta ölçülmedi." },
{ taraflar: ["rusya", "hive"], kimlik:"m-039100","toprak":false,  t:"1873-07-19", b:"Golovatchev'in Yomut Türkmenlerine karşı cezalandırma seferi başladı", tur:"savas", onem:3, dunya:2, kapsam:"dis",
  etiket:["askeri","hive","turkmen","rus-ilerleyisi"],
  yer_id:"Hîve",
  d:"Kaufmann, Yomut ağalarına 300.000 ruble tazminat salıp 19 Temmuz'da General Golovatchev'i Hazavat kanalı yönüne gönderdi; müfreze köyleri yaktı ve çok sayıda Yomut'u öldürdü. Sefer 30 Temmuz'a kadar sürdü; Ağustos başında Türkmen heyetleri merhamet dilemeye geldi.",
  kaynak:"Eugene Schuyler, Turkistan, cilt II (1876): \"General Golovatchef set out on July 19 ...\"; \"General Golovatchef's campaign against the Turkomans lasted until July 30\"; \"place a contribution of 300,000 rubles upon the Yomuds ... from July 19\"",
  ic_not:"Schuyler anlatı günü (Batı takvimi). Schuyler resmî Rus raporlarının zayiat bilgisini çelişkili bulur; ölü sayısı bu maddede yazılmadı." },
{ taraflar: ["buhara", "rusya"], kimlik:"m-039101","toprak":false,  t:"1873-10-10", b:"Buhara Emiri Muzafferüddin yeni Rus antlaşmasını imzaladı", tur:"antlasma", onem:3, dunya:2, kapsam:"dis",
  etiket:["diplomasi","buhara","rus-ilerleyisi"],
  yer_id:"Buhara",
  d:"Hîve seferinin ardından Rus elçisi Struve Buhara'ya gönderildi; emir 1868 düzenini pekiştiren yeni antlaşmayı imzaladı. Metne, emirin Rus çarına minnet ve bağlılığı ifade eden bir madde eklendi; bu, Buhara'nın Rusya'ya bağımlılığının hukuken derinleşmesidir.",
  kaynak:"Eugene Schuyler, Turkistan, cilt II (1876): \"This treaty was signed by the Amir on September 28 (October 10), 1873\"",
  ic_not:"Kaynak Jülyen 28 Eylül'ü ve Gregoryen 10 Ekim'i birlikte verir; atlas günü Gregoryen 10 Ekim. Madde gün sınırı eşiği: 1868-07-05 (himaye) maddesiyle aynı sistem." },

// === B) HOKAND 1875-1876 (Hudayâr'ın kaçışı → ilhak; Schuyler II, "Khokand" bölümü) ===================
{ taraflar: ["hokand", "rusya"], kimlik:"m-039103","toprak":false,  t:"1875-08-03", b:"Hudayâr Han ordusunun dağılması üzerine Rus elçilerine sığınıp Hokand'dan ayrıldı", tur:"hukumdar", onem:4, dunya:2, kapsam:"ic",
  etiket:["siyaset","hokand","isyan"],
  yer_id:"Hokand",
  d:"Hanın isyancılara karşı 3 Ağustos'a konan yürüyüşünden önceki gece ordunun çoğu ve ikinci oğlu Madamin Bey isyancılara katıldı. Hudayâr Han, Rus heyetinin korumasında 643 kişilik maiyetiyle şehirden çıkıp iki günlük bir yolculukla Hocend'e ulaştı; hazinesinden önemli bir bölümü de beraberinde götürdü. Hanlığın başına oğlu Nasreddin geçti.",
  kaynak:"Eugene Schuyler, Turkistan, cilt II (1876), Hokand ayaklanması anlatısı: \"The march was fixed for August 3, but during the preceding night the greater part of the Khan's army ... abandoned him ... a ride of two days ... reached Hodjent in safety.\"; EB1911 'Khokand': \"[Khudayar] was compelled to flee in 1875, when a new Holy War against Russia was proclaimed\"",
  ic_not:"Gün sınırlıdır: kaynak 'yürüyüşün 3 Ağustos'a konduğunu, ordunun ondan önceki gece dağıldığını' söyler; kaçış (ayrılış) günü bu cümleden 3 Ağustos olarak alındı, kesin ayrılış saati okunmadı. Varış Hocend'e iki gün sonradır. TDV 'Hokand Hanlığı' günü vermez (yalnız 'Ekim 1875' Polat Bey). Rus misyonu Hokand'a 25 Temmuz 1875'te varmıştı (Schuyler)." },
{ taraflar: ["rusya", "hokand"], kimlik:"m-039104","toprak":true,  t:"1875-09-10", b:"Kaufmann'ın ordusu Hokand şehrinin kapılarını ve surlarını savaşsız işgal etti", tur:"isgal", onem:4, dunya:2, kapsam:"dis",
  etiket:["askeri","hokand","rus-ilerleyisi"],
  yer_id:"Hokand",
  d:"Hocend'den yürüyen Rus ordusu direnişle karşılaşmadan 10 Eylül'de Hokand'ın kapılarını ve surlarının bir kısmını tuttu; yeni Han Nasreddin Kaufmann'ı karşılamaya çıktı. Şehir böylece Rus askerî denetimi altına girdi, ama kuzeydeki Margilan, Andican ve Namangan teslim olmadı.",
  kaynak:"Eugene Schuyler, Turkistan, cilt II (1876): \"No resistance, however, was offered, and on September 10 the troops occupied the gates and part of the walls without a shot. The Khan came out to meet General Kaufmann\"",
  ic_not:"Schuyler anlatı günü (Batı takvimi; Namangan mektubunu 'September 27 (October 9)' diye Jülyen/Gregoryen yazar, yani anlatı Batı sistemindedir). Hokand'ın tam ilhakı için bkz. 1876-03-02." },
{ taraflar: ["rusya", "hokand"], kimlik:"m-039105","toprak":false,  t:"1875-10-12", b:"General Trotzki Andican'ı fırtınayla girip yaktı, ardından geri çekildi", tur:"savas", onem:3, dunya:1, kapsam:"dis",
  etiket:["askeri","hokand","rus-ilerleyisi"],
  yer_id:"Andican",
  d:"Namangan'dan 10 Ekim'de yola çıkan 14.000 kişilik Rus müfrezesi 12 Ekim'de Andican'a sokaklarda çarpışarak girdi, çarşıyı ve saray çevresini yakıp topa tuttu, sonra geri çekildi; 15 Ekim'de Namangan yönüne döndü. Schuyler'e göre Rus resmî raporlarına rağmen bu bir işgal değil, başarısız bir cezalandırma girişimiydi.",
  kaynak:"Eugene Schuyler, Turkistan, cilt II (1876): \"This expedition set out on October 10, and on the evening of the next day encamped a few miles from Andijan. ... General Trotzky ... entered the city the next day.\"; \"On October 15 he retired in the direction of Namangan\"",
  ic_not:"Gün hesabı: 10 Ekim çıkış + ertesi akşam (11 Ekim) kamp + 'ertesi gün' girdi = 12 Ekim (çıkarım; cümlede 'October 12' yazmaz, zayiat 'October 12 to 16' diye başlar — bu da 12'yi doğrular). Schuyler anlatı günü (Batı takvimi)." },
{ taraflar: ["rusya", "hokand"], kimlik:"m-039108","toprak":true,  t:"1876-01-20", b:"Skobelev'in birlikleri Andican'ı fırtınayla aldı", tur:"toprak-kayip", onem:4, dunya:2, kapsam:"dis",
  etiket:["askeri","hokand","rus-ilerleyisi"],
  yer_id:"Andican",
  d:"Skobelev 6 Ocak'ta Namangan'dan çıkıp Andican önüne geldi; 20 Ocak'ta İskilik köyü fırtınayla alındı, topçu şehri bombardımana tuttu ve iki saldırı kolu şehir merkezine girdi. Ertesi gün şehir muhalefetsiz işgal edildi; Rus kaybı iki ölü, yedi yaralı olarak bildirilmiştir.",
  kaynak:"Eugene Schuyler, Turkistan, cilt II (1876): \"On January 20 the village of Iskylik was taken by storm ... two storming-columns entered ... The next day the troops met with no opposition and occupied the city.\"; TDV 'Hokand Hanlığı': \"8 Ocak 1876 tarihinde Endican Ruslar tarafından işgal edildi\"",
  ic_not:"ÇELİŞKİ (kaynak beyanı): TDV 8 Ocak 1876 der (takvim yazmaz; Jülyen 8 Ocak = Gregoryen 20 Ocak); Schuyler Batı takvimiyle fırtınayı 20 Ocak, şehre girişi 21 Ocak verir. İki kaynak bağımsız okunduğunda TDV'nin Jülyen günü Gregoryen karşılığı olan 20 Ocak ile Schuyler'in fırtına günü örtüşür; atlas günü 20 Ocak. Schuyler'in 'şehre giriş' 21 Ocak günü ayrıca ic_not'ta kalır. (Hakem: üçüncü kaynak okunmadı.)" },
{ taraflar: ["rusya", "hokand"], kimlik:"m-039110","toprak":false,  t:"1876-02-05", b:"Abdurrahman Aftobaçı Skobelev'e kayıtsız şartsız teslim oldu", tur:"son", onem:3, dunya:1, kapsam:"ic",
  etiket:["siyaset","hokand","isyan"],
  yer_id:"Andican",
  d:"Andican'ın alınışından sonra Fergana'daki ayaklanmanın başlıca önderi Abdurrahman Aftobaçı 1 Şubat'ta görüşme önerdi, 5 Şubat'ta yapılan görüşmede Batır Tura ve diğer reislerle birlikte kayıtsız şartsız teslim oldu. Bunun ardından bütün ülke Rus insafına kaldı.",
  kaynak:"Eugene Schuyler, Turkistan, cilt II (1876): \"on February 1 Abdurrahman made proposals for a conference, which was held on the 5th, and he surrendered unconditionally, together with Batyr Tiura, Isfendyar, and other chiefs\"",
  ic_not:"Schuyler anlatı günü (Batı takvimi). Teslim gününün 5 Şubat olup olmadığı: 'konferans 5'inde yapıldı ve teslim oldu' cümlesinden alındı." },
{ taraflar: ["rusya"], kimlik:"m-039111","toprak":true,  t:"1876-03-02", b:"Çar II. Aleksandr Hokand'ın Rusya'ya ilhakı emrini imzaladı; Fergana vilayeti kuruldu", tur:"toprak-kayip", onem:4, dunya:2, kapsam:"dis",
  etiket:["siyaset","hokand","ilhak"],
  yer_id:"Hokand",
  d:"Çar'ın tahta çıkış yıldönümünde imzaladığı emirle Hokand Hanlığı topyekûn ilhak edildi; General Kolpakovski halka duyurdu, ülke Fergana vilayeti adıyla Skobelev'in yönetimine verildi. Hudayâr'ın hanlığı böylece fiilen sona erdi.",
  kaynak:"Eugene Schuyler, Turkistan, cilt II (1876): \"On the anniversary of his accession (March 2) the Emperor signed an order for the annexation of Khokand ... the district of Ferghana (its ancient name). It was placed under the rule of General Scobelef.\"; EB1911 'Khokand': \"in February 1876, by the capture of Andijan and Khokand and the annexation of the Khokand khanate to Russia\"",
  ic_not:"TAKVİM/ÇELİŞKİ: atlasın devletler.js hokand künyesi ve kronoloji_ozbek/kronoloji_rusya maddeleri 1876-02-19 yazar; 19 Şubat 1876 Jülyen = 2 Mart 1876 Gregoryen, Schuyler'in Batı takvimi 2 Mart'ı ile birebir örtüşür. Yani atlasın 1876-02-19'u Jülyen günüdür ve CLAUDE.md'ye göre (1582 sonrası atlas günü Gregoryendir) 1876-03-02'ye çevrilmelidir; künye t'si ve ilgili kırılma maddesi sahibi tarafından taşınmalı. Bu madde o düzeltmeyi taşır; kırılma tarihi künyeyle birlikte kaydırılmadığı sürece Değişmez 2 komşuluğuna dikkat." },

// === C) TRANSHAZAR / TRANSKASPİ DEMİRYOLU ve Ahal-Merv (Curzon, "Russia in Central Asia in 1889") ======
{ taraflar: ["rusya", "afganistan"], kimlik:"m-039130","toprak":false,  t:"1885-03-30", b:"Kuşka (Penjdeh) çatışması: General Komarov'un Rus birlikleri Afganları yendi", tur:"savas", onem:4, dunya:3, kapsam:"dis",
  etiket:["askeri","turkmen","rus-ilerleyisi","buyuk-oyun"],
  yer_id:"Merv",
  d:"Merv'in 1884'te Rusya'ya katılmasından sonra Rus birlikleri Afgan sınırındaki Penjdeh'e ilerledi; 30 Mart 1885'te Kuşka nehri kıyısında General Komarov'un birlikleriyle Afgan kuvvetleri çarpıştı. Olay İngiltere'de büyük heyecan yarattı ve iki devleti savaşın eşiğine getirdi; Transhazar demiryolunun niteliğini askerî bir tehdit olarak yeniden tanımlattı.",
  kaynak:"G. N. Curzon, Russia in Central Asia in 1889 (1889): \"the famous affray on the Kushk between General Komaroff's troops and the Afghans on March 30, 1885, that so deeply stirred public opinion in this country, and all but embroiled the two nations in war.\"",
  ic_not:"Curzon Batı takvimiyle yazar. Rus kaynaklarında 18 Mart (Jülyen) = 30 Mart (Gregoryen) olarak geçtiği bilinir ama bu eşleşme bu oturumda ikinci kaynaktan okunmadı; atlas günü Curzon'un 30 Mart'ıdır." },
{ taraflar: ["rusya"], kimlik:"m-039133","toprak":false,  t:"1885-12-11", b:"Transhazar demiryolunun ilk treni Aşkabad'a ulaştı", tur:"bilim", onem:3, dunya:2, kapsam:"dis",
  etiket:["ekonomi","ulasim","turkmen","rus-ilerleyisi"],
  yer_id:"Aşkabad",
  d:"Kızıl Arvat'tan 136 mil ilerleyen Transhazar hattının ilk treni, 1882'de yeni kurulan Transhazar vilayetinin başkenti yapılan Aşkabad'a vardı. Hat, 1884'te ilhak edilen Merv'e ve oradan Semerkant'a uzatılmak üzere sürdürüldü.",
  kaynak:"G. N. Curzon, Russia in Central Asia in 1889 (1889): \"On December 11, 1885, the first train ran into Askabad (136 miles from Kizil Arvat), which had in 1882 been made the capital of the newly constituted province\"",
  ic_not:"Curzon Batı takvimiyle yazar; Rus resmî günü Jülyen ise 29 Kasım olurdu, bu okunmadı." },
{ taraflar: ["rusya"], kimlik:"m-039135","toprak":false,  t:"1886-07-14", b:"Transhazar demiryolu Merv'e ulaştı", tur:"bilim", onem:3, dunya:2, kapsam:"dis",
  etiket:["ekonomi","ulasim","turkmen","rus-ilerleyisi"],
  yer_id:"Merv",
  d:"Demiryolu Hazar kıyısından 500 mil ilerleyerek 14 Temmuz 1886'da 'Dünyanın Kraliçesi' Merv'e erişti; hat Koşit Han Kalesi'nin surlarını kesiyordu. Böylece Rus askerî ve ticarî gücü Ceyhun'a doğru yaklaştı.",
  kaynak:"G. N. Curzon, Russia in Central Asia in 1889 (1889): \"On July 14, 1886, the whilom 'Queen of the World' was reached, 500 miles from the Caspian\"; \"in February 1884, Merv had been quietly annexed\"",
  ic_not:"Curzon Batı takvimiyle yazar. Merv'in ilhakı Curzon'da yalnız ay verilir (Şubat 1884), atlas künyesinde 1884-01-01 olarak durur; bu madde ona dokunmaz." },
{ taraflar: ["rusya"], kimlik:"m-039139","toprak":false,  t:"1888-05-27", b:"Transhazar demiryolunun Semerkant'a ulaşması törenle kutlandı", tur:"bilim", onem:4, dunya:2, kapsam:"dis",
  etiket:["ekonomi","ulasim","buhara","rus-ilerleyisi"],
  yer_id:"Semerkant",
  d:"7 Şubat 1887 tarihli ukazla izin verilen Semerkant hattı, Mayıs 1888 açılış töreni için zamanında bitirildi; 27 Mayıs'ta bayraklarla donatılmış, askerle dolu bir tören treni top ve bando sesleri arasında Doğu'nun eski başkenti Semerkant'a girdi. Hat Buhara Emirliği'ni Rus demiryolu ağına bağladı.",
  kaynak:"G. N. Curzon, Russia in Central Asia in 1889 (1889): \"The imperial ukase authorising the latter was issued on February 7, 1887. This work was nominally completed in time for the ceremony of inauguration in May, 1888, and on the 27th of that month a triumphal train ... steamed ... into the ancient capital of the East.\"",
  ic_not:"Curzon Batı takvimiyle yazar. 'Nominally completed' ifadesi hattın fiilen sonradan tamamlandığı anlamına gelir; madde yalnız tören/gelişi tarihler." }
];
// Okunamayan/yararlanılamayan: en.wikisource EB1911 raw (Wikimedia bot reddi, aşılmadı); EB1911 Bokhara/Khiva (404);
// TDV nasrullah-han / aleksandr-kaufmann (madde yok); Vámbéry "History of Bokhara" (okunmadı).
