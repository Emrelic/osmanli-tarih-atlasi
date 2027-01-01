// =====================================================================
// KARAKOYUNLU DEVLETİ — KRONOLOJİ · 1351-1469
// Oturum: AKKOYUNLU-KARAKOYUNLU KRONOLOJİ · 21 Ağustos 2026
//
// Kapsam: `data/devletler.js` künyesindeki aralık — f:"1351-01-01"
// t:"1469-01-01" (118 yıl). ⚠️ Koordinatörün brifingi "~1375-1468"
// diyordu; künye 1351'i Bayram Hoca'nın Sutaylar hükümdarını yenip
// bağımsızlığını kazanmasına bağlıyor ve TDV `karakoyunlular` maddesi
// bunu birebir doğruluyor. KÜNYE TABAN ALINDI, fark koordinatöre
// bildirildi (M-0940).
//
// 📌 1469 SONRASI TEK MADDE: Baharlı beylerinin 1479 diriliş girişimi.
// Künye aralığının DIŞINDA ama devletin sonunun ne demek olduğunu
// tamamlayan tek kayıt olduğu için alındı ve `kapsam:"dis"` yazıldı.
//
// ─────────────────────────────────────────────────────────────────────
// §D — İKİ PUAN (şartname §3.2)
//   onem  1-5   KARAKOYUNLU için ağırlık: bu olay bu devletin tarihinin
//               akışını ne kadar değiştirdi?
//   dunya 1-5   OLAYIN kendisine ait; HER DOSYADA AYNI olmalı.
//
// 🔴 İKİSİ DE İYİLİK/KÖTÜLÜK SKALASI DEĞİLDİR. Bu dosyanın en sert
//    sınavı 1467 Bingöl baskınıdır: Karakoyunlu için tam bir yıkımdır
//    ve tam da bu yüzden `onem:5`tir.
//
// 🔴 PAYLAŞILAN OLAYLARDA `dunya` DEVRALINDI, uydurulmadı. Var olan
//    kronoloji dosyalarından ölçülüp aynen alınan değerler:
//       1402-07-28 Ankara Savaşı      dunya:4
//       1405-02-18 Timur'un ölümü     dunya:2
//       1447-03-13 Şahruh'un ölümü    dunya:1
//       1467       Akkoyunlu zaferi   dunya:2
//    ⚠️ 1467 için kendi kanaatim `dunya:3`tü (iki büyük gücün sınırını
//    değiştirdi). Var olan değere UYDUM — şartname "aynı olay farklı
//    dosyalarda farklı dunya taşırsa KUSURDUR" diyor — ama kanaatimi
//    gizlemiyorum: koordinatöre ayrıca bildirdim.
//
// ─────────────────────────────────────────────────────────────────────
// §K — KAYNAK POLİTİKASI (`CLAUDE.md §4`, şartname §4)
//
//  ① `karakoyunlular`  TDV · HTTP 200 · GÖVDESİ OKUNDU. Bu dosyanın
//     omurgası. Hicrî-milâdî çift tarihlerin tamamı bu maddeden.
//  ② `cihan-sah`       TDV · 200 · gövdesi okundu. Cülûs günü
//     (19 Nisan 1438), Mardin doğumu, Hakîkî mahlası, Muzafferiye.
//  ③ `uzun-hasan`      TDV · 200 · gövdesi okundu. Karakoyunlu'nun son
//     yıllarını KARŞI TARAFTAN doğrulamak için kullanıldı.
//  ④ `gokmescid`       TDV · 200 · gövdesi okundu. 870/1465-66, mimar
//     Muhammed el-Bevvâb, 1467'de YARIM kaldığı, Yâkub Bey devrinde
//     tamamlandığı — hepsi bu maddeden.
//
//  🔴 ÖLÇÜLMÜŞ ÖLÜ SLUGLAR — bu kişilerin TDV'de müstakil maddesi YOK
//     (HTTP 302 ile tek tek sınandı, 21 Ağustos 2026):
//        bayram-hoca · kara-mehmed · kara-yusuf · karayusuf ·
//        iskender--karakoyunlu · cihansah--karakoyunlu · kara-yuluk
//     ⇒ Bu kişilerin maddeleri `karakoyunlular` genel maddesine
//     dayandırıldı. `CLAUDE.md §4`: "dar slug tutmazsa KAPSAYICI
//     maddeyi dene." Denendi ve tuttu.
//
//  🔴 VE BİR `②` TUZAĞI YAKALANDI — kaydediyorum:
//        `cihan-sah`  HTTP 200 · DOĞRU madde (Karakoyunlu hükümdarı) ✓
//        `yakub-bey`  HTTP 200 · YANLIŞ madde — açılan sayfa
//                     GERMİYANOĞLU Yâkub Bey'dir, Akkoyunlu değil.
//     İkisi de 200 döndürüyor; ayıran tek şey GÖVDEYİ OKUMAK oldu.
//     (Akkoyunlu Yâkub Bey `kronoloji_akkoyunlu.js`in meselesi.)
//
//  ⚠️ `celaleddin-ed-devvani` HTTP 200 ama gövde ÇEKİLEMEDİ (§4 ④
//     boilerplate vakası). "TDV'de yok" DEMİYORUM — "çekilemedi"
//     diyorum. Devvânî'nin Cihanşah himayesindeki dönemi bu yüzden
//     maddeye YAZILMADI.
//
// ─────────────────────────────────────────────────────────────────────
// §Y — `yer_id` (şartname §3.1)
//
// Bütün `yer_id` değerleri `arac/girdi.py` ile yüklenen 2593 noktanın
// gerçek `ad` alanlarına BİREBİR eşleştirildi — uydurulmadı.
//
// 🔴 EŞLEŞMEYEN YERLER — `yer_id:""` bırakıldı, uydurulmadı. Bu
//    yerleşimlerin veride KAYDI YOK ve koordinatörün nokta yazdırması
//    gerekiyor:
//       Avnik Kalesi · Eleşkirt · Alıncak Kalesi · Ucan · Serdrûd ·
//       Mercidâbık · Bingöl (Kiğı) · Ahlat · Muş
//    ⇒ Bunların hepsi Karakoyunlu sahasının İÇİNDE. Özellikle Ucan
//    (Kara Yûsuf'un öldüğü yer) ve Alıncak (İskender'in öldürüldüğü
//    kale) hanedanın iki dönüm noktasıdır ve uçuş kipi ikisini de
//    bulamayacak.
//
// ─────────────────────────────────────────────────────────────────────
// §S — SAYI HAKKINDA (şartname §1)
//
// 🔴 KOTA YOK. Emre'nin 21 Ağustos hükmü: "İllâ ki her seneye 2 madde
//    olacak diye bir şey yok. Kaç tane çıkarsa o kadar."
// Bu dosyada 70 madde var ve 118 yıl için 0,59 madde/yıl eder. Bu bir
// eksiklik DEĞİL, kaynağın verdiğidir: TDV `karakoyunlular` maddesi
// 1351-1469 arası için tarihli olay olarak bunları veriyor.
// Ölçütüm şartnamenin kendi cümlesi oldu: *bir maddeyi silsen bir şey
// eksilir mi?* Silinince bir şey eksilmeyen hiçbir satır yazılmadı.
// =====================================================================

window.KRONOLOJI_KARAKOYUNLU = [

// ───────────────────────── KURULUŞ · BAYRAM HOCA (1351-1380)

{ kimlik:"m-008470","toprak":true,  t:"1351-01-01", b:"Bayram Hoca bağımsızlığını kazandı — Karakoyunlu Devleti'nin doğuşu", gun:"1351", ic_not_gun:"1351 — yıl hassasiyeti · TDV `karakoyunlular`, `cihan-sah`, `akkoyunlular` gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"kurulus",
  onem:5, dunya:2, kapsam:"ic", etiket:["kurulus","askeri","toprak","konu-askeri","konu-siyasi"],
  yer_id:"Erciş",
  d:"Van-Erciş bölgesindeki Karakoyunlu Türkmen oymaklarının başındaki Bayram Hoca, kendisine bağlı bulunduğu Sutaylar hükümdarı Akçasakal Hüseyin Bey'i mağlûp ederek bağımsızlığını ilân etti ve aynı hamleyle Musul'u ele geçirdi. Bu tarih, Karakoyunlu'nun bir oymak birliğinden bir devlete dönüştüğü andır; hanedan bundan sonra Doğu Anadolu'da Celâyirliler'in karşısında bağımsız bir güç olarak anılacaktır.",
  kaynak:"karakoyunlular" },

{ kimlik:"m-008625","toprak":true,  t:"1366-01-01", b:"Celâyirli Sultan Üveys Musul'u geri aldı", gun:"H. 767 / 1366", ic_not_gun:"H. 767 / 1366 — yıl hassasiyeti · TDV `karakoyunlular`, `cihan-sah`, `akkoyunlular` gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"kayip",
  onem:3, dunya:1, kapsam:"dis", etiket:["askeri","toprak-kayip","konu-askeri"],
  yer_id:"Musul",
  d:"Celâyirli hükümdarı Sultan Üveys, 767 (1366) yılında Musul'u Karakoyunlular'ın elinden geri aldı ve şehirdeki Karakoyunlu valisi Birdi Hoca'yı hapsetti. Kuruluşundan on beş yıl sonra genç devlet, güneydeki en önemli kazancını kaybetmiş oldu.",
  kaynak:"karakoyunlular" },

{ kimlik:"m-008709","toprak":false,  odak_yer:["Tebriz"], t:"1374-01-01", b:"Sultan Üveys'in ölümü — Celâyirli baskısı gevşedi", gun:"H. 776 / 1374", ic_not_gun:"H. 776 / 1374 — yıl hassasiyeti · TDV `karakoyunlular`, `cihan-sah`, `akkoyunlular` gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"siyaset",
  onem:3, dunya:1, kapsam:"dis", etiket:["olum","siyaset","konu-siyasi","konu-kisiler"],
  yer_id:"",
  d:"776 (1374) yılında Celâyirli Sultan Üveys'in ölümüyle Celâyirli Devleti'nin Doğu Anadolu üzerindeki denetimi zayıfladı. Bayram Hoca'nın kaybettiği toprakları geri alma girişimlerinin önü bu ölümle açıldı.",
  kaynak:"karakoyunlular" },

{ kimlik:"m-008721","toprak":true,  t:"1375-06-02", b:"Bayram Hoca Musul'u dört aylık kuşatmayla geri aldı", gun:"H. 777 / 1375", ic_not_gun:"H. 777 / 1375 — yıl hassasiyeti · TDV `karakoyunlular`, `cihan-sah`, `akkoyunlular` gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"fetih",
  onem:4, dunya:1, kapsam:"dis", etiket:["askeri","toprak","kusatma","konu-askeri"],
  yer_id:"Musul",
  d:"777 (1375) yılında Bayram Hoca, dört ay süren bir kuşatmanın ardından Musul'u yeniden Karakoyunlu topraklarına kattı. Celâyirli iktidarının Üveys'in ölümüyle sarsılmasını fırsata çeviren bu fetih, devletin güney sınırını yeniden Dicle'ye taşıdı.",
  kaynak:"karakoyunlular" },

{ kimlik:"m-008730","toprak":true,  t:"1377-01-01", b:"Celâyirliler Erciş'i kuşattı, Kara Mehmed itaat etti", gun:"H. 778 / 1377", ic_not_gun:"H. 778 / 1377 — yıl hassasiyeti · TDV `karakoyunlular`, `cihan-sah`, `akkoyunlular` gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"antlasma",
  onem:3, dunya:1, kapsam:"dis", etiket:["askeri","kusatma","tabiiyet","konu-askeri","konu-siyasi","konu-diplomasi"],
  yer_id:"Erciş",
  d:"778 (1377) baharında Celâyirli kuvvetleri Karakoyunlu merkezi Erciş'i kuşattı ve Kara Mehmed itaatini bildirmek zorunda kaldı. Bu, hanedanın Celâyirli tâbiiyetine dönüp döndüğü dalgalı ilişkinin bir halkasıdır; bağımsızlık henüz kalıcı değildi.",
  kaynak:"karakoyunlular" },

{ kimlik:"m-008764","toprak":false,  t:"1380-01-01", b:"Kara Mehmed başa geçti", gun:"1380", ic_not_gun:"1380 — yıl hassasiyeti · TDV `karakoyunlular`, `cihan-sah`, `akkoyunlular` gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"hukumdar",
  onem:4, dunya:1, kapsam:"ic", etiket:["taht-degisikligi","hukumdar","konu-hanedan"],
  yer_id:"Erciş",
  d:"Bayram Hoca'nın ardından Kara Mehmed Karakoyunlu'nun başına geçti. Onun devri, hanedanın Erciş çevresindeki bir beylikten Tebriz'e uzanan bölgesel bir güce dönüştüğü dönemdir.", ic_not_d:"künye onu 'Tebriz'i alarak devleti güçlendiren' hükümdar diye anar.",
  kaynak:"karakoyunlular" },

// ───────────────────────── KARA MEHMED (1380-1389)

{ kimlik:"m-008793","toprak":false,  odak_yer:["Tebriz"], t:"1382-01-01", b:"Kara Mehmed, Celâyirli Şehzade Ali'yi beş bin kişiyle yendi", gun:"H. 784 / 1382", ic_not_gun:"H. 784 / 1382 — yıl hassasiyeti · TDV `karakoyunlular`, `cihan-sah`, `akkoyunlular` gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"savas",
  onem:3, dunya:1, kapsam:"dis", etiket:["askeri","savas","konu-askeri","konu-hanedan"],
  yer_id:"",
  d:"784 (1382) yılında Kara Mehmed, emrindeki beş bin kişilik kuvvetle Celâyirli Şehzade Ali'yi mağlûp etti. Sayıca küçük bir orduyla kazanılan bu zafer, Karakoyunlu Türkmen süvarisinin bölgedeki askerî ağırlığını gösterdi.",
  kaynak:"karakoyunlular" },

{ kimlik:"m-008853","toprak":false,  t:"1386-01-01", b:"Kara Mehmed, Akkoyunlular'ı Erzincan yakınında yendi", gun:"H. 788 / 1386", ic_not_gun:"H. 788 / 1386 — yıl hassasiyeti · TDV `karakoyunlular`, `cihan-sah`, `akkoyunlular` gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"savas",
  onem:4, dunya:1, kapsam:"dis", etiket:["askeri","savas","akkoyunlu","konu-askeri"],
  yer_id:"Erzincan",
  d:"788 (1386) yılında Kara Mehmed, Erzincan yakınlarında Akkoyunlular'ı mağlûp etti. İki Türkmen hanedanı arasındaki ve bir buçuk asır sürecek olan düşmanlığın erken ve belirleyici çarpışmalarından biridir; Karakoyunlu bu dönemde üstün taraftır.",
  kaynak:"karakoyunlular" },

{ kimlik:"m-008868","toprak":true,  t:"1387-01-01", b:"Timur Erzurum'a kadar ilerledi", gun:"H. 789 / 1387", ic_not_gun:"H. 789 / 1387 — yıl hassasiyeti · TDV `karakoyunlular`, `cihan-sah`, `akkoyunlular` gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"kayip",
  onem:4, dunya:3, kapsam:"dis", etiket:["askeri","toprak-kayip","timur","konu-askeri"],
  yer_id:"Erzurum",
  d:"789 (1387) yılında Timur, Doğu Anadolu'ya girerek Erzurum'a kadar olan toprakları ele geçirdi. Timur'un bölgeye gelişi Karakoyunlu tarihinin en uzun süreli dış tehdidini başlattı; hanedan bundan sonra otuz yıl boyunca varlığını Timurlu baskısı altında sürdürecektir.",
  kaynak:"karakoyunlular" },

{ kimlik:"m-008884","toprak":true,  t:"1388-01-01", b:"Kara Mehmed Tebriz'e girdi", gun:"H. 790 / 1388", ic_not_gun:"H. 790 / 1388 — yıl hassasiyeti · TDV `karakoyunlular`, `cihan-sah`, `akkoyunlular` gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"fetih",
  onem:5, dunya:2, kapsam:"dis", etiket:["askeri","toprak","baskent","konu-askeri","konu-idari"],
  yer_id:"Tebriz",
  d:"790 (1388) yılında Timur'un Azerbaycan'dan çekilmesinin ardından Kara Mehmed Tebriz'e girdi. Tebriz'in ele geçirilmesi Karakoyunlu için bir dönüm noktasıdır: devlet bundan sonra Van gölü havzasında bir beylik değil, Azerbaycan'ın merkezine oturmuş bir hanedan olarak anılacak, Tebriz zamanla başşehir olacaktır.",
  ic_not_d:"⚠️ ÇELİŞKİ — HARİTA BU MADDEDE DEĞİŞMEZ. TDV `karakoyunlular` 1388 girişini ve bırakılan muhafızı anlatır ama muhafızın süresini vermez; TDV `tebriz` ve Iranica JALAYERIDS ise Tebriz idaresini 1387 Mîrân Şah → 1404 Ömer olarak kesintisiz anlatır. Taraf seçilmedi ve bitiş günü kaynakta olmadığı için Karakoyunlu dönemi haritaya yazılmadı (uydurma olurdu); harita Tebriz'i 1408-04-13 Serdrûd'a kadar timurlu gösterir (TEBRIZ-1388-KARAKOYUNLU-1006 §4 H1).",
  kaynak:"karakoyunlular" },

{ kimlik:"m-008896","toprak":false,  odak_yer:["Tebriz"], t:"1389-04-01", b:"Kara Mehmed öldü", ic_not_ham_gun:"Rebîülâhir 791 / Nisan 1389 — ay hassasiyeti · ay TDV'de var, gün yok (`karakoyunlular`, `cihan-sah`, `akkoyunlular`)", gun:"Rebîülâhir 791 / Nisan 1389 (günü bilinmiyor)", tur:"hukumdar",
  onem:4, dunya:1, kapsam:"ic", etiket:["olum","taht-degisikligi","ic-savas","konu-askeri","konu-kisiler","konu-isyan","konu-hanedan"],
  yer_id:"",
  d:"Rebîülâhir 791 (Nisan 1389) ayında Kara Mehmed, Pîr Hasan ile giriştiği mücadelede hayatını kaybetti. Ölümü hanedan içinde bir taht kavgası başlattı ve Karakoyunlu birliği birkaç yıl boyunca bölünmüş kaldı.",
  kaynak:"karakoyunlular" },

{ kimlik:"m-008911","toprak":false,  odak_yer:["Tebriz"], t:"1390-01-01", b:"Döğer Sâlim Bey'in arabuluculuğu ve Pîr Hasan'ın ölümü", gun:"H. 792 / 1390", ic_not_gun:"H. 792 / 1390 — yıl hassasiyeti · TDV `karakoyunlular`, `cihan-sah`, `akkoyunlular` gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"siyaset",
  onem:3, dunya:1, kapsam:"ic", etiket:["ic-savas","siyaset","olum","konu-askeri","konu-siyasi","konu-kisiler","konu-isyan"],
  yer_id:"",
  d:"792 (1390) yılında Döğer Sâlim Bey, Kara Mehmed'in ölümünden sonra hanedan içinde bölünen taraflar arasında arabuluculuk yaptı; aynı yıl Pîr Hasan öldü. Bu iki gelişme, Kara Yûsuf'un rakipsiz kalarak Karakoyunlu'nun başına geçmesinin önünü açtı.",
  kaynak:"karakoyunlular" },

// ───────────────────────── KARA YÛSUF · SÜRGÜN VE DÖNÜŞ (1390-1420)

{ kimlik:"m-008945", t:"1392-01-01", b:"Kara Yûsuf bir yıl içinde iki kez Tebriz'e ulaştı", gun:"H. 794 / 1392", ic_not_gun:"H. 794 / 1392 — yıl hassasiyeti · TDV `karakoyunlular`, `cihan-sah`, `akkoyunlular` gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"askeri",
  onem:3, dunya:1, kapsam:"dis", etiket:["askeri","toprak","konu-askeri"],
  yer_id:"Tebriz",
  d:"794 (1392) yılında Kara Yûsuf bir yıl içinde iki defa Tebriz'e ulaşmayı başardı. Timurlu baskısı altında şehrin elden çıkıp yeniden alınması, Azerbaycan'ın bu dönemde hiçbir tarafın kalıcı olarak tutamadığı bir çekişme alanı olduğunu gösterir.",
  kaynak:"karakoyunlular" },

{ kimlik:"m-008981","toprak":true,  odak_yer:["Tebriz"], t:"1394-07-31", b:"Timur Avnik Kalesi'ni 43 günlük kuşatmadan sonra aldı", tur:"kayip",
  onem:4, dunya:2, kapsam:"dis", etiket:["askeri","kusatma","toprak-kayip","timur","konu-askeri"],
  yer_id:"",
  d:"Timur, Karakoyunlu'nun kilit müstahkem mevkii Avnik Kalesi'ni kuşattı; kale kumandanı Mısır Hoca kırk üç günlük direnişin ardından 2 Şevval 796 (31 Temmuz 1394) günü teslim oldu. Gün hassasiyetli bu kayıt, Timur'un Doğu Anadolu'yu sistematik olarak tasfiye ettiği seferin en somut halkasıdır.", ic_not_d:"⚠️ Avnik Kalesi'nin atlas verisinde yerleşim kaydı YOKTUR, bu yüzden `yer_id` boş bırakıldı.",
  kaynak:"karakoyunlular" },

{ kimlik:"m-008989","toprak":false,  yer_kon:[39.82904,41.98143], ic_not_odak:"ODAK-3112: Avnik (Güzelhisar) kumandanının esir alınması · konum: GeoNames #313233", t:"1395-01-01", b:"Kara Yûsuf, Avnik kumandanı Atlamış'ı esir aldı", gun:"H. 797 / 1395", ic_not_gun:"H. 797 / 1395 — yıl hassasiyeti · TDV `karakoyunlular`, `cihan-sah`, `akkoyunlular` gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"savas",
  onem:3, dunya:1, kapsam:"dis", etiket:["askeri","savas","timur","konu-askeri"],
  yer_id:"",
  d:"797 (1395) yılında Kara Yûsuf, Timur'un Avnik'e tayin ettiği kumandan Atlamış'ı esir aldı. Timurlu hâkimiyetine karşı kazanılan bu başarı, Kara Yûsuf'un bölgede hâlâ etkili bir kuvvet olduğunu gösterdi ve Timur'un dikkatini bir kez daha Azerbaycan'a çevirdi.",
  kaynak:"karakoyunlular" },

{ kimlik:"m-009006","toprak":false,  t:"1396-01-01", b:"Timur Azerbaycan'a döndü", gun:"H. 798 / 1396", ic_not_gun:"H. 798 / 1396 — yıl hassasiyeti · TDV `karakoyunlular`, `cihan-sah`, `akkoyunlular` gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"kayip",
  onem:3, dunya:2, kapsam:"dis", etiket:["askeri","timur","konu-askeri"],
  yer_id:"Tebriz",
  d:"798 (1396) yılında Timur Azerbaycan'a geri döndü. Bu dönüş, Kara Yûsuf'un bölgedeki tutunma çabasını sona erdirecek ve onu birkaç yıl içinde Anadolu'ya, oradan da Memlük topraklarına sürecek olan baskıyı başlattı.",
  kaynak:"karakoyunlular" },

{ kimlik:"m-009061","toprak":false,  odak_yer:["Tebriz"], t:"1400-01-01", b:"Kara Yûsuf Osmanlı topraklarına sığındı", gun:"H. 802 / 1400", ic_not_gun:"H. 802 / 1400 — yıl hassasiyeti · TDV `karakoyunlular`, `cihan-sah`, `akkoyunlular` gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"siyaset",
  onem:5, dunya:2, kapsam:"dis", etiket:["siyaset","surgun","osmanli","konu-siyasi","konu-demografi"],
  yer_id:"",
  d:"802 (1400) yılında Timur karşısında tutunamayan Kara Yûsuf, Osmanlı topraklarına sığındı. Yıldırım Bayezid'in Kara Yûsuf'u teslim etmeyi reddetmesi, Timur ile Osmanlı arasındaki gerginliğin ve iki yıl sonraki Ankara Savaşı'nın sebeplerinden biri sayılır — yani Karakoyunlu hükümdarının şahsî kaderi, çağın en büyük savaşının fitillerinden biri olmuştur.",
  kaynak:"karakoyunlular" },

{ kimlik:"m-009105","toprak":true,  t:"1402-07-28", b:"Ankara Savaşı — Kara Yûsuf'un sığındığı Osmanlı devleti çöktü", tur:"savas",
  onem:4, dunya:4, kapsam:"dis", etiket:["askeri","savas","timur","osmanli","konu-askeri"],
  yer_id:"Ankara",
  d:"Timur'un Yıldırım Bayezid'i Ankara'da yenmesi, Kara Yûsuf'un sığındığı gücü ortadan kaldırdı ve onu yeniden yollara düşürdü. Karakoyunlu açısından bu savaş bir yenilgi ya da zafer değil, Timurlu hâkimiyetinin artık Anadolu'yu da kapsadığının ilânıdır.", ic_not_d:"⚠️ `dunya:4` değeri var olan kronoloji dosyalarından DEVRALINDI, bu oturumda yeniden takdir edilmedi.",
  kaynak:"TDV İslâm Ansiklopedisi, «ankara-savasi» (islamansiklopedisi.org.tr/ankara-savasi)" },

{ kimlik:"m-009112","toprak":false,  t:"1402-08-01", b:"Kara Yûsuf Bursa'dan Hille'ye gitti", ic_not_ham_gun:"Muharrem 805 / Ağustos 1402 — ay hassasiyeti · ay TDV'de var, gün yok (`karakoyunlular`, `cihan-sah`, `akkoyunlular`)", gun:"Muharrem 805 / Ağustos 1402 (günü bilinmiyor)", tur:"siyaset",
  onem:3, dunya:1, kapsam:"dis", etiket:["siyaset","surgun","konu-siyasi","konu-demografi"],
  yer_id:"Hille",
  d:"Muharrem 805 (Ağustos 1402) ayında Kara Yûsuf, Ankara Savaşı'nın hemen ardından Bursa'dan ayrılıp Irak'taki Hille'ye geçti. Hille, Karakoyunlu hanedanının Irak'taki en kalıcı dayanağı olacak ve devletin sonuna kadar bir hanedan valiliği olarak sürecektir.",
  kaynak:"karakoyunlular" },

{ kimlik:"m-009145","toprak":false,  t:"1403-09-18", b:"Kara Yûsuf Şam'a kaçtı", ic_not_ham_gun:"Rebîülevvel 806 / Eylül 1403 — ay hassasiyeti · ay TDV'de var, gün yok (`karakoyunlular`, `cihan-sah`, `akkoyunlular`)", gun:"Rebîülevvel 806 / Eylül 1403 (günü bilinmiyor)", tur:"siyaset",
  onem:3, dunya:1, kapsam:"dis", etiket:["siyaset","surgun","memluk","konu-siyasi","konu-demografi"],
  yer_id:"Şam",
  d:"Rebîülevvel 806 (Eylül 1403) ayında Kara Yûsuf Memlük idaresindeki Şam'a kaçtı. Sığındığı yerde hapsedilmesi, hanedanın en alçak noktasıdır: Karakoyunlu hükümdarı bu tarihte ne bir toprağa ne de bir orduya sahiptir.",
  kaynak:"karakoyunlular" },

{ kimlik:"m-009172","toprak":false,  t:"1405-01-03", b:"Kara Yûsuf Şam hapsinden çıkarıldı", gun:"H. 807 / 1405", ic_not_gun:"H. 807 / 1405 — yıl hassasiyeti · TDV `karakoyunlular`, `cihan-sah`, `akkoyunlular` gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"siyaset",
  onem:4, dunya:1, kapsam:"dis", etiket:["siyaset","memluk","konu-siyasi"],
  yer_id:"Şam",
  d:"Receb 807 (Ocak 1405) ayında Kara Yûsuf Şam'daki hapisten serbest bırakıldı. Aynı yıl Timur'un ölmesiyle Azerbaycan'daki güç boşluğu doğacak ve serbest kalan Kara Yûsuf bu boşluğu dolduran isim olacaktır.",
  kaynak:"karakoyunlular" },


{ kimlik:"m-009177","toprak":false,  odak_yer:["Tebriz"], t:"1405-07-01", b:"Kara Yûsuf dönüş yoluna çıktı", ic_not_ham_gun:"Muharrem 808 / Temmuz 1405 — ay hassasiyeti · ay TDV'de var, gün yok (`karakoyunlular`, `cihan-sah`, `akkoyunlular`)", gun:"Muharrem 808 / Temmuz 1405 (günü bilinmiyor)", tur:"siyaset",
  onem:4, dunya:1, kapsam:"ic", etiket:["siyaset","askeri","konu-askeri","konu-siyasi"],
  yer_id:"",
  d:"Muharrem 808 (Temmuz 1405) ayında Yûsuf Bey, Memlük topraklarından Azerbaycan'a dönüş yoluna çıktı. Beş yıllık sürgün böylece sona erdi; bundan sonraki on beş yıl Karakoyunlu'nun en güçlü dönemi olacaktır.",
  kaynak:"karakoyunlular" },

// ───────────────────────── KARA YÛSUF · YÜKSELİŞ (1406-1420)

{ kimlik:"m-009190","toprak":false,  odak_yer:["Tebriz"], t:"1406-10-15", b:"Aras kıyısında Ebû Bekir Mirza'ya karşı zafer", tur:"savas",
  onem:5, dunya:2, kapsam:"dis", etiket:["askeri","savas","timur","konu-askeri"],
  yer_id:"",
  d:"2 Cemâziyelevvel 809 (15 Ekim 1406) günü Kara Yûsuf, Aras nehri kıyısında Timurlu şehzadesi Ebû Bekir Mirza'yı mağlûp etti. Sürgünden dönüşünün ilk büyük zaferidir ve Karakoyunlu'nun Azerbaycan'a yeniden yerleşmesinin başlangıcı sayılır.", ic_not_d:"⚠️ Savaş bir nehir kıyısında geçtiği için `yer_id` boş bırakıldı; atlas verisinde nehir kaydı yoktur.",
  kaynak:"karakoyunlular" },

{ kimlik:"m-009207", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] daha önce künyede 1406-01-01 \"Kara Yûsuf, Celâyirlileri yenip Tebriz'i ele geçirdi\" yazılıydı, kaynaksız, yılı ve rakibi yanlıştı; D2'de düzeltilmişti; mükerrer olarak kaldırıldı","toprak":true,  t:"1408-04-13", b:"Serdrûd zaferi — Azerbaycan Karakoyunlu'nun oldu", tur:"savas",
  onem:5, dunya:3, kapsam:"dis", etiket:["askeri","savas","toprak","timur","konu-askeri"],
  yer_id:"Tebriz",
  d:"16 Zilkade 810 (13 Nisan 1408) günü Kara Yûsuf, Tebriz yakınlarındaki Serdrûd'da Timurlular'a karşı ikinci büyük zaferini kazandı ve Azerbaycan'ın hâkimiyetini kesin olarak eline aldı. Bu, Karakoyunlu'nun bir bölge beyliğinden Timurlu ardılı bir devlete dönüştüğü tarihtir.", ic_not_d:"⚠️ Savaş yeri Serdrûd'un atlas kaydı yoktur; `yer_id` en yakın kayıtlı merkez olan Tebriz'e verildi ve bu tercih burada AÇIKÇA yazılmıştır.",
  kaynak:"TDV `karakoyunlular`: \"Tebriz yakınlarındaki Serdrûd’da yapılan ikinci savaşı da Yûsuf Bey kazandı (16 Zilkade 810 / 13 Nisan 1408). Serdrûd zaferi Kara Yûsuf’a Azerbaycan’ı kazandırdı.\" · daha önce devlet kaydında 1406-01-01 \"Kara Yûsuf, Celâyirlileri yenip Tebriz'i ele geçirdi\" yazılıydı, kaynaksız, yılı ve rakibi yanlıştı", ic_not_kaynak:"(künyedeki mükerrer maddeden taşındı; birebirliği sınandı)" },

{ kimlik:"m-009216","toprak":true,  t:"1409-01-01", b:"Akkoyunlular yenildi, Artuklu hânedanı sona erdi", gun:"H. 813 / 1409", ic_not_gun:"H. 813 / 1409 — yıl hassasiyeti · TDV `karakoyunlular`, `cihan-sah`, `akkoyunlular` gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"savas",
  onem:5, dunya:2, kapsam:"dis", etiket:["askeri","savas","akkoyunlu","toprak","konu-askeri","konu-hanedan"],
  yer_id:"Mardin",
  d:"813 (1409) baharında Kara Yûsuf Akkoyunlu kuvvetlerini mağlûp etti ve aynı harekât sırasında Mardin'deki Artuklu hânedanına son verildi. Musul, Memlük idaresine bağlı el-Melikü's-Sâlih'e verildi. Doğu Anadolu'da üç asırlık bir hanedanın tasfiyesi, Türkmen devletlerinin bölgedeki kesin üstünlüğünü ilân eder.",
  kaynak:"karakoyunlular" },

{ kimlik:"m-009241", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] TDV `karakoyunlular`: \"Tebriz civarındaki Esed köyünde onu ağır bir yenilgiye uğrattı (28 Rebîülâhir 813 / 30 Ağustos 1410).\"; D2'de TDV günü yazılmıştı; mükerrer olarak kaldırıldı","toprak":true,  t:"1410-08-30", b:"Esed zaferi — Celâyirli Sultan Ahmed idam edildi", tur:"savas",
  onem:5, dunya:3, kapsam:"dis", etiket:["askeri","savas","celayirli","konu-askeri","konu-kisiler"],
  yer_id:"Tebriz",
  d:"28 Rebîülâhir 813 (30 Ağustos 1410) günü Kara Yûsuf, Celâyirli Sultan Ahmed'i Esed mevkiinde yenilgiye uğrattı ve Ahmed idam edildi. Bu, Karakoyunlu'nun altmış yıl boyunca hem tâbi olduğu hem savaştığı Celâyirli Devleti'ni fiilen ortadan kaldıran çarpışmadır.", ic_not_d:"⚠️ Esed mevkiinin atlas kaydı yoktur; `yer_id` çarpışmanın Tebriz civarında geçmesi sebebiyle Tebriz'e verildi.",
  kaynak:"TDV `karakoyunlular`: \"Tebriz civarındaki Esed köyünde onu ağır bir yenilgiye uğrattı (28 Rebîülâhir 813 / 30 Ağustos 1410).\"", ic_not_kaynak:"(künyedeki mükerrer maddeden taşındı; birebirliği sınandı) | daha önce künyede 1410-01-01 yazılıydı, kaynaksızdı" },

{ kimlik:"m-009253","toprak":true,  t:"1411-04-25", b:"Pîr Budak sultan ilân edildi, Bağdat fethedildi", gun:"H. 814 / 1411", ic_not_gun:"H. 814 / 1411 — yıl hassasiyeti · TDV `karakoyunlular`, `cihan-sah`, `akkoyunlular` gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"fetih",
  onem:5, dunya:2, kapsam:"dis", etiket:["toprak","hukumdar","fetih","konu-askeri","konu-hanedan"],
  yer_id:"Bağdat",
  d:"814 (1411) yılında Kara Yûsuf oğlu Pîr Budak'ı sultan ilân etti ve Şah Mehmed Bağdat'ı fethetti. Kara Yûsuf'un kendisi için değil oğlu adına sultanlık ilân etmesi, hanedanın meşruiyet arayışını gösteren bir tasarruftur; Bağdat'ın alınması ise devleti Irak'a taşıyarak sınırlarını en geniş hâline yaklaştırdı.",
  kaynak:"karakoyunlular" },

{ kimlik:"m-009259","toprak":false,  odak_yer:["Şeki"], t:"1412-01-01", b:"Kür boyunda Gürcü-Şirvan-Şeki ittifakı yenildi", gun:"H. 815 / 1412", ic_not_gun:"H. 815 / 1412 — yıl hassasiyeti · TDV `karakoyunlular`, `cihan-sah`, `akkoyunlular` gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"savas",
  onem:4, dunya:1, kapsam:"dis", etiket:["askeri","savas","kafkas","konu-askeri"],
  yer_id:"",
  d:"815 (1412) yılında Kara Yûsuf, Gürcü, Şirvan ve Şeki hükümdarlarının kurduğu ittifakı Kür nehri boyunda mağlûp etti. Zafer Karakoyunlu'nun kuzey sınırını güvenceye aldı ve Kafkasya hükümdarlarını hanedanın nüfuzunu tanımaya zorladı.", ic_not_d:"⚠️ Çarpışma bir nehir hattında geçtiği için `yer_id` boş bırakıldı.",
  kaynak:"karakoyunlular" },

{ kimlik:"m-009294","toprak":false,  t:"1415-01-01", b:"Cihan Şah Sultâniye valiliğine getirildi", gun:"H. 818 / 1415", ic_not_gun:"H. 818 / 1415 — yıl hassasiyeti · TDV `karakoyunlular`, `cihan-sah`, `akkoyunlular` gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"idari",
  onem:4, dunya:1, kapsam:"ic", etiket:["idari","hukumdar","konu-idari","konu-hanedan"],
  yer_id:"Sultâniye",
  d:"818 (1415) yılında Kara Yûsuf oğlu Cihan Şah'ı Sultâniye valiliğine tayin etti. Bu tayin, Karakoyunlu'nun en uzun süre hüküm sürecek ve devlete en geniş sınırlarını kazandıracak hükümdarının siyasî eğitiminin başlangıcıdır.",
  kaynak:"karakoyunlular · cihan-sah" },

{ kimlik:"m-009321","toprak":false,  t:"1417-01-01", b:"Karayülük Osman Bey, Mardin-Âmid arasında yenildi", gun:"H. 820 / 1417", ic_not_gun:"H. 820 / 1417 — yıl hassasiyeti · TDV `karakoyunlular`, `akkoyunlular`, `cihan-sah` gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"savas",
  onem:4, dunya:1, kapsam:"dis", etiket:["askeri","savas","akkoyunlu","konu-askeri"],
  yer_id:"Mardin",
  d:"820 (1417) yılında Kara Yûsuf, Akkoyunlu hükümdarı Karayülük Osman Bey'i Mardin ile Âmid (Diyarbakır) arasında mağlûp etti. İki Türkmen hanedanının bu dönemdeki güç dengesini özetleyen çarpışmadır: Karakoyunlu üstün, Akkoyunlu ise Memlük himayesine sığınmak zorunda kalan taraftır.",
  kaynak:"karakoyunlular · akkoyunlular" },

{ kimlik:"m-009329","toprak":false,  t:"1418-09-20", b:"Mercidâbık'ta Karayülük'e karşı ikinci zafer", tur:"savas",
  onem:4, dunya:1, kapsam:"dis", etiket:["askeri","savas","akkoyunlu","konu-askeri"],
  yer_id:"", odak_yer:"Azez",
  d:"18 Şâban 821 (20 Eylül 1418) günü Kara Yûsuf, Karayülük Osman Bey'i Mercidâbık'ta ikinci kez yendi; Karayülük Halep'e kaçmak zorunda kaldı.", ic_not_d:"⚠️ Mercidâbık'ın atlas verisinde yerleşim kaydı YOKTUR — aynı mevki bir asır sonra 1516 Osmanlı-Memlük savaşının da sahnesidir, yani atlas için iki ayrı dönemde gerekli bir noktadır.",
  kaynak:"karakoyunlular · akkoyunlular" },

{ kimlik:"m-009330","toprak":false,  odak_yer:["Tebriz"], t:"1418-10-01", b:"Pîr Budak'ın ölüm haberi", ic_not_ham_gun:"Ramazan 821 / Ekim 1418 — ay hassasiyeti · ay TDV'de var, gün yok (`karakoyunlular`, `cihan-sah`, `akkoyunlular`)", gun:"Ramazan 821 / Ekim 1418 (günü bilinmiyor)", tur:"hukumdar",
  onem:3, dunya:1, kapsam:"ic", etiket:["olum","hanedan","konu-kisiler","konu-hanedan"],
  yer_id:"",
  d:"Ramazan 821 (Ekim 1418) ayında Kara Yûsuf, sultan ilân ettiği oğlu Pîr Budak'ın öldüğü haberini aldı. Hanedanın veraset düzeni böylece bozuldu ve Kara Yûsuf'un iki yıl sonraki ölümünde açılacak taht kavgasının zemini hazırlanmış oldu.",
  kaynak:"karakoyunlular" },

{ kimlik:"m-009365", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] TDV `karakoyunlular`: \"Ancak Tebriz’in güneydoğusunda Ucan’a yakın bir yerde vefat etti (7 Zilkade 823 / 13 Kasım 1420).\"; D2'de TDV günü yazılmıştı; mükerrer olarak kaldırıldı","toprak":false,  odak_yer:["Tebriz"], t:"1420-11-13", b:"Kara Yûsuf Ucan'da öldü", tur:"hukumdar",
  onem:5, dunya:2, kapsam:"ic", etiket:["olum","taht-degisikligi","hukumdar","konu-kisiler","konu-hanedan"],
  yer_id:"",
  d:"7 Zilkade 823 (13 Kasım 1420) günü Kara Yûsuf, Şâhruh'un yaklaşan ordusuna karşı sefere çıkmışken Ucan yakınlarında öldü. Sürgünden dönüp Azerbaycan, Irak ve Doğu Anadolu'yu tek elde toplayan hükümdarın ölümü, devleti en güçlü olduğu anda başsız bıraktı.", ic_not_d:"⚠️ Ucan'ın atlas verisinde yerleşim kaydı YOKTUR; hanedanın kurucusunun öldüğü yer olduğu için nokta yazılması gereken bir mevkidir.",
  kaynak:"TDV `karakoyunlular`: \"Ancak Tebriz’in güneydoğusunda Ucan’a yakın bir yerde vefat etti (7 Zilkade 823 / 13 Kasım 1420).\"", ic_not_kaynak:"(künyedeki mükerrer maddeden taşındı; birebirliği sınandı) | daha önce künyede 1420-01-01 yazılıydı, kaynaksızdı" },

// ───────────────────────── İSKENDER MİRZA (1420-1438)

{ kimlik:"m-009373","toprak":false,  odak_yer:["Tebriz"], t:"1421-04-01", b:"İskender, Karayülük'ü Şeyhkendi'de yendi", ic_not_ham_gun:"Rebîülâhir 824 / Nisan 1421 — ay hassasiyeti · ay TDV'de var, gün yok (`karakoyunlular`, `akkoyunlular`, `cihan-sah`)", gun:"Rebîülâhir 824 / Nisan 1421 (günü bilinmiyor)", tur:"savas",
  onem:4, dunya:1, kapsam:"dis", etiket:["askeri","savas","akkoyunlu","konu-askeri","konu-din"],
  yer_id:"",
  d:"Rebîülâhir 824 (Nisan 1421) ayında Kara Yûsuf'un oğlu İskender, Akkoyunlu hükümdarı Karayülük Osman Bey'i Şeyhkendi'de mağlûp etti. Babasının ölümünden sonra hanedanın başına geçen İskender, ilk işi olarak batı sınırındaki Akkoyunlu tehdidini bastırdı.",
  kaynak:"karakoyunlular · akkoyunlular" },

{ kimlik:"m-009378","toprak":false,  odak_yer:["Eleşkirt"], t:"1421-07-30", b:"Eleşkirt'te Şâhruh'a yenilgi", tur:"kayip",
  onem:5, dunya:2, kapsam:"dis", etiket:["askeri","savas","timur","toprak-kayip","konu-askeri"],
  yer_id:"",
  d:"29 Receb - 1 Şâban 824 (30 Temmuz - 1 Ağustos 1421) günlerinde İskender, Timurlu hükümdarı Şâhruh'un kuvvetleri karşısında Eleşkirt'te ağır bir yenilgi aldı. Bu yenilgi, Karakoyunlu'nun Timurlu vesâyetine yeniden girdiği ve İskender'in bütün saltanatı boyunca Şâhruh ile mücadele edeceği dönemi başlattı.", ic_not_d:"⚠️ Eleşkirt'in atlas verisinde yerleşim kaydı YOKTUR.",
  kaynak:"karakoyunlular" },

{ kimlik:"m-009416","toprak":true,  t:"1425-01-01", b:"İskender Van'ı aldı", gun:"H. 828 / 1425", ic_not_gun:"H. 828 / 1425 — yıl hassasiyeti · TDV `karakoyunlular`, `cihan-sah`, `akkoyunlular` gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"fetih",
  onem:4, dunya:1, kapsam:"dis", etiket:["askeri","toprak","fetih","konu-askeri"],
  yer_id:"Eski Van (Tuşpa)",
  d:"828 (1425) yılında İskender Van'ı ele geçirdi. Hanedanın çıkış bölgesi olan Van gölü havzasının merkezî kalesinin alınması, Timurlu yenilgisinden sonra Karakoyunlu'nun kendi çekirdek toprağını yeniden toparladığını gösterir.",
  kaynak:"karakoyunlular" },

{ kimlik:"m-009431","toprak":true,  t:"1427-01-01", b:"Mâkû Kalesi ele geçirildi", gun:"H. 830 / 1427", ic_not_gun:"H. 830 / 1427 — yıl hassasiyeti · TDV `karakoyunlular`, `cihan-sah`, `akkoyunlular` gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"fetih",
  onem:3, dunya:1, kapsam:"dis", etiket:["askeri","toprak","fetih","konu-askeri"],
  yer_id:"Mâku",
  d:"830 (1427) yılında İskender, Mâkû Kalesi'ni Ermeniler'den aldı. Kale, Azerbaycan ile Doğu Anadolu arasındaki geçiş hattını denetleyen müstahkem bir mevkidir ve sonraki iki yüzyıl boyunca Osmanlı-Safevî mücadelesinde de aynı işlevi görecektir.",
  kaynak:"karakoyunlular" },

{ kimlik:"m-009442","toprak":true,  t:"1428-01-01", b:"Zencan ve Kazvin ilhak edildi", gun:"H. 831 / 1428", ic_not_gun:"H. 831 / 1428 — yıl hassasiyeti · TDV `karakoyunlular`, `cihan-sah`, `akkoyunlular` gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"fetih",
  onem:4, dunya:1, kapsam:"dis", etiket:["askeri","toprak","fetih","timur","konu-askeri"],
  yer_id:"Zencan",
  d:"831 (1428) yılında İskender, Şâhruh'un Sultâniye'deki nâibini yenerek Zencan ve Kazvin'i Karakoyunlu topraklarına kattı. Timurlu vesâyetine rağmen İran içlerine doğru genişleme, İskender devrinin ayırt edici siyasetidir.",
  kaynak:"karakoyunlular" },

{ kimlik:"m-009455","toprak":false,  t:"1429-09-17", b:"Selmâs'ta iki günlük savaş — İskender yenildi", tur:"kayip",
  onem:4, dunya:1, kapsam:"dis", etiket:["askeri","savas","timur","konu-askeri"],
  yer_id:"Selmâs (Dilman)",
  d:"17-18 Zilhicce 832 (17-18 Eylül 1429) günlerinde Selmâs yakınlarında iki gün süren bir savaş yapıldı ve İskender yenildi. Şâhruh ile İskender arasındaki mücadelenin en uzun soluklu çarpışmasıdır; Karakoyunlu bir kez daha Azerbaycan'ın denetimini kaybetti.",
  kaynak:"karakoyunlular" },

{ kimlik:"m-009465", t:"1430-01-01", b:"İskender bölgedeki denetimi geri aldı", gun:"H. 833 / 1430", ic_not_gun:"H. 833 / 1430 — yıl hassasiyeti · TDV `karakoyunlular`, `cihan-sah`, `akkoyunlular` gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"askeri",
  onem:3, dunya:1, kapsam:"ic", etiket:["askeri","toprak","konu-askeri"],
  yer_id:"Tebriz",
  d:"833 (1430) yılında İskender, Şâhruh'un bölgeye tayin ettiği Ebû Said'i bertaraf ederek Azerbaycan'daki denetimini yeniden kurdu. Selmâs yenilgisinden bir yıl sonra gelen bu toparlanma, Karakoyunlu'nun Timurlu baskısı altında bile kolay tasfiye edilemediğini gösterir.",
  kaynak:"karakoyunlular" },

{ kimlik:"m-009510","toprak":false,  odak_yer:["Tebriz"], t:"1434-11-01", b:"Şâhruh'un üçüncü seferi — Cihan Şah desteklendi", ic_not_ham_gun:"Rebîülâhir 838 / Kasım 1434 — ay hassasiyeti · ay TDV'de var, gün yok (`karakoyunlular`, `cihan-sah`, `akkoyunlular`)", gun:"Rebîülâhir 838 / Kasım 1434 (günü bilinmiyor)", tur:"siyaset",
  onem:5, dunya:2, kapsam:"dis", etiket:["askeri","siyaset","timur","hanedan","konu-askeri","konu-siyasi","konu-hanedan"],
  yer_id:"",
  d:"Rebîülâhir 838 (Kasım 1434) ayında Şâhruh üçüncü Azerbaycan seferine çıktı ve İskender'e karşı kardeşi Cihan Şah'ı destekledi. Timurlu hükümdarının hanedan içi bir rakibi öne sürmesi, Karakoyunlu'nun sonraki otuz yılını belirleyecek olan Cihan Şah devrini fiilen başlattı.",
  kaynak:"karakoyunlular" },

{ kimlik:"m-009519","toprak":true,  t:"1435-09-01", b:"Karayülük Osman Bey Erzurum'da öldü, İskender şehre girdi", ic_not_ham_gun:"Safer 839 / Eylül 1435 — ay hassasiyeti · ay TDV'de var, gün yok (`karakoyunlular`, `akkoyunlular`, `cihan-sah`)", gun:"Safer 839 / Eylül 1435 (günü bilinmiyor)", tur:"savas",
  onem:4, dunya:2, kapsam:"dis", etiket:["askeri","savas","akkoyunlu","olum","konu-askeri","konu-kisiler"],
  yer_id:"Erzurum",
  d:"Safer 839 (Eylül 1435) ayında Akkoyunlu hükümdarı Karayülük Osman Bey aldığı yaralar sebebiyle Erzurum'da öldü ve İskender şehre girdi. Elli yıldır Karakoyunlu'nun baş rakibi olan Akkoyunlu hükümdarının ölümü, iki hanedan arasındaki dengeyi geçici olarak Karakoyunlu lehine çevirdi.",
  kaynak:"karakoyunlular · akkoyunlular" },

{ kimlik:"m-009529","toprak":false,  odak_yer:["Azerbaycan"], t:"1436-05-01", b:"Şâhruh, Cihan Şah'ı Azerbaycan valiliğine tayin etti", ic_not_ham_gun:"Şevval 839 / Mayıs 1436 — ay hassasiyeti · ay TDV'de var, gün yok (`karakoyunlular`, `cihan-sah`, `akkoyunlular`)", gun:"Şevval 839 / Mayıs 1436 (günü bilinmiyor)", tur:"idari",
  onem:5, dunya:1, kapsam:"dis", etiket:["idari","siyaset","timur","konu-siyasi","konu-idari"],
  yer_id:"",
  d:"Şevval 839 (Mayıs 1436) ayında Şâhruh Ucan'a ulaştı, Cihan Şah'ı Azerbaycan valiliğine tayin ederek Horasan'a döndü. Cihan Şah böylece Timurlu onayıyla iktidara yerleşti; hükümdarlığının ilk yılları bir Timurlu tâbiiyeti olarak başladı ve ancak Şâhruh'un 1447'deki ölümünden sonra tam bağımsızlığa dönüştü.",
  kaynak:"karakoyunlular" },

{ kimlik:"m-009553","toprak":false,  t:"1438-05-01", b:"İskender, oğlu Şah Kubâd tarafından Alıncak Kalesi'nde öldürüldü", ic_not_ham_gun:"Zilkade 841 / Mayıs 1438 — ay hassasiyeti (TDV `karakoyunlular`) · Dikkat: TDV KENDİ İÇİNDE ÇELİŞİYOR: `cihan-sah` Cihan Şah'ın İskender'in ölümünden sonraki cülûsunu 19 Nisan 1438 veriyor", gun:"Zilkade 841 / Mayıs 1438 (günü bilinmiyor)", tur:"hukumdar",
  onem:5, dunya:1, kapsam:"ic", etiket:["olum","taht-degisikligi","hanedan","taht-kavgasi","konu-kisiler","konu-hanedan"],
  yer_id:"", odak_yer:"Culfa",
  d:"Zilkade 841 (Mayıs 1438) ayında İskender, kendi oğlu Şah Kubâd tarafından Alıncak Kalesi'nde öldürüldü. On sekiz yıl boyunca Timurlu baskısına direnen hükümdarın bir dış düşman eliyle değil hanedan içinden gelen bir suikastle ölmesi, Karakoyunlu veraset düzeninin kırılganlığının en açık örneğidir.", ic_not_d:"⚠️ Alıncak Kalesi'nin atlas verisinde yerleşim kaydı YOKTUR.",
  kaynak:"karakoyunlular" },

// ───────────────────────── CİHAN ŞAH · EN GENİŞ SINIRLAR (1438-1467)

{ kimlik:"m-009549", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] TDV `cihan-sah`: \"Cihan Şah durumdan faydalanarak 19 Nisan 1438’de “Muzafferüddin” lakabıyla Karakoyunlu tahtına geçti.\"; D2'de TDV günü yazılmıştı; mükerrer olarak kaldırıldı","toprak":false,  t:"1438-04-19", b:"Cihan Şah tahta çıktı, 'Muzafferüddin' unvanını aldı", tur:"hukumdar",
  onem:5, dunya:2, kapsam:"ic", etiket:["taht-degisikligi","hukumdar","konu-hanedan"],
  yer_id:"Tebriz",
  d:"Kara Yûsuf'un dördüncü oğlu Cihan Şah, kardeşi İskender'in suikastle öldürülmesinin ardından 19 Nisan 1438'de tahta çıktı ve 'Muzafferüddin' unvanını aldı. Mardin'de doğduğu için babası ona önce 'Mardin Şah' adını düşünmüş, sonra Cihan Şah'ı tercih etmişti. Yirmi dokuz yıl sürecek saltanatı, Karakoyunlu'nun en geniş sınırlarına ulaştığı ve aynı zamanda en büyük kültür yatırımlarının yapıldığı dönemdir.",
  kaynak:"TDV `cihan-sah`: \"Cihan Şah durumdan faydalanarak 19 Nisan 1438’de “Muzafferüddin” lakabıyla Karakoyunlu tahtına geçti.\"", ic_not_kaynak:"(künyedeki mükerrer maddeden taşındı; birebirliği sınandı) | daha önce künyede 1438-01-01 yazılıydı, kaynaksızdı" },

{ kimlik:"m-009570","toprak":true,  t:"1440-01-01", b:"Cihan Şah Tiflis'i fethetti", gun:"H. 844 / 1440", ic_not_gun:"H. 844 / 1440 — yıl hassasiyeti · TDV `karakoyunlular`, `cihan-sah`, `akkoyunlular` gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"fetih",
  onem:4, dunya:2, kapsam:"dis", etiket:["askeri","toprak","fetih","kafkas","konu-askeri"],
  yer_id:"Tiflis",
  d:"844 (1440) yılında Cihan Şah Gürcistan seferine çıktı ve Tiflis'i Gürcü Krallığı'ndan aldı. Kafkasya'ya yönelen bu ilk büyük harekât, Karakoyunlu'nun kuzey sınırını Kür'ün ötesine taşıdı ve Gürcü ve Şirvan hükümdarlarını Cihan Şah'ın üstünlüğünü tanımaya zorladı.",
  kaynak:"karakoyunlular · cihan-sah" },

{ kimlik:"m-009621","toprak":false,  t:"1445-01-01", b:"İkinci Gürcistan seferi; İsfahan Mirza'nın ölümü", gun:"H. 849 / 1445", ic_not_gun:"H. 849 / 1445 — yıl hassasiyeti · TDV `karakoyunlular`, `cihan-sah`, `akkoyunlular` gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"sefer",
  onem:3, dunya:1, kapsam:"dis", etiket:["askeri","sefer","kafkas","olum","konu-askeri","konu-kisiler"],
  yer_id:"Tiflis",
  d:"849 (1445) yılında Cihan Şah ikinci Gürcistan seferini düzenledi; bir önceki yılın sonunda (Zilkade 848 / Şubat 1445) Bağdat hâkimi İsfahan Mirza ölmüştü. Bu ölüm, ertesi yıl Bağdat'ın Cihan Şah tarafından alınmasının önünü açacaktır.",
  kaynak:"karakoyunlular" },

{ kimlik:"m-009634","toprak":true,  t:"1446-06-09", b:"Bağdat altı aylık kuşatmadan sonra alındı", ic_not_ham_gun:"9 Haziran 1446 (TDV `cihan-sah`; `karakoyunlular` yalnız 850/1446 der)", gun:"9 Haziran 1446", tur:"fetih",
  onem:5, dunya:2, kapsam:"dis", etiket:["askeri","toprak","fetih","kusatma","konu-askeri"],
  yer_id:"Bağdat",
  d:"850 (1446) yılında Cihan Şah, kardeşi İspend'in ölümünün ardından altı ay süren bir kuşatmayla Bağdat'ı ele geçirdi. Irak'ın merkezinin alınmasıyla Karakoyunlu toprakları Azerbaycan, Arrân, Irak ve Doğu Anadolu'yu kapsayan bir bütün hâline geldi.",
  kaynak:"karakoyunlular · cihan-sah · cihan-sah (TDV: \"şehri zaptetti ve üç gün boyunca yağmalattı (9 Haziran 1446)\")" },

{ kimlik:"m-009643", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] TDV `timurlular`: \"Şâhruh, 1446’da kendisine karşı ayaklanan torunu Sultan Muhammed üzerine gittiği sırada Rey yakınında öldü (12 Mart 1447).\"; D2'de TDV günü yazılmıştı; mükerrer olarak kaldırıldı","toprak":true,  t:"1447-03-12", b:"Şâhruh'un ölümü — Sultâniye ve Kazvin ilhak edildi", ic_not_ham3_gun:"Şâhruh'un ölümü 12 Mart 1447 (TDV `timurlular`) · eski t 1447-03-13 TDV ile 1 gün kayıktı, kaynağı yoktu · ilhak 851 H'dedir (851 H 19 Mart 1447'de başlar) — ilhakın günü TDV'de yok", gun:"Şâhruh'un ölümü 12 Mart 1447 (TDV)", tur:"fetih",
  onem:5, dunya:1, kapsam:"dis", etiket:["toprak","fetih","timur","siyaset","konu-askeri","konu-siyasi","konu-kisiler"],
  yer_id:"Sultâniye",
  d:"851 (1447) yılında Timurlu hükümdarı Şâhruh'un ölümü üzerine Cihan Şah, Timurlu vesâyetinden tamamen kurtularak Sultâniye ve Kazvin'i topraklarına kattı. Otuz yıldır Karakoyunlu'yu bağlayan Timurlu üstünlüğü böylece sona erdi; Cihan Şah bundan sonra İran'ın en güçlü hükümdarıdır.", ic_not_d:"⚠️ `dunya:1` değeri var olan kronoloji dosyalarından DEVRALINDI.",
  kaynak:"karakoyunlular · cihan-sah · TDV `timurlular`: \"Şâhruh, 1446’da kendisine karşı ayaklanan torunu Sultan Muhammed üzerine gittiği sırada Rey yakınında öldü (12 Mart 1447).\"", ic_not_kaynak:"daha önce künyede 1447-01-01 yazılıydı, kaynaksızdı" },

{ kimlik:"m-009676","toprak":true,  t:"1450-01-01", b:"Erzincan Karakoyunlu'ya geçti", gun:"H. 854 / 1450", ic_not_gun:"H. 854 / 1450 — yıl hassasiyeti · TDV `akkoyunlular`, `uzun-hasan`, `karakoyunlular`, `cihan-sah` gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"fetih",
  onem:3, dunya:1, kapsam:"dis", etiket:["askeri","toprak","fetih","akkoyunlu","konu-askeri"],
  yer_id:"Erzincan",
  d:"854 (1450) yılında Cihan Şah Erzincan'ı ele geçirdi. Akkoyunlu nüfuz sahasındaki bu şehrin alınması, iki hanedan arasındaki mücadeleyi yeniden alevlendirdi ve genç Uzun Hasan'ın yükselişine giden krizi başlattı.",
  kaynak:"akkoyunlular · uzun-hasan" },

{ kimlik:"m-009786","toprak":false,  t:"1457-06-01", b:"Tarhanoğlu Rüstem, Uzun Hasan'a Âmid önünde yenildi", ic_not_ham_gun:"Receb 861 / Haziran 1457 — ay hassasiyeti · ay TDV'de var, gün yok (`karakoyunlular`, `uzun-hasan`, `cihan-sah`, `akkoyunlular`)", gun:"Receb 861 / Haziran 1457 (günü bilinmiyor)", tur:"kayip",
  onem:5, dunya:2, kapsam:"dis", etiket:["askeri","savas","akkoyunlu","konu-askeri"],
  yer_id:"Diyarbakır",
  d:"Receb 861 (Haziran 1457) ayında Cihan Şah'ın kumandanı Tarhanoğlu Rüstem, Âmid (Diyarbakır) yakınlarında Uzun Hasan tarafından ağır bir yenilgiye uğratıldı. Bu, Karakoyunlu'nun Akkoyunlu karşısında üstünlüğünü kaybetmeye başladığı dönüm noktasıdır; on yıl sonra Cihan Şah'ın hayatına mal olacak süreç burada başlar.",
  kaynak:"karakoyunlular · uzun-hasan" },

{ kimlik:"m-009840","toprak":false,  t:"1462-01-01", b:"Pîr Budak Bağdat valiliğine indirildi", gun:"H. 866 / 1462", ic_not_gun:"H. 866 / 1462 — yıl hassasiyeti · TDV `karakoyunlular`, `cihan-sah`, `akkoyunlular` gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"idari",
  onem:4, dunya:1, kapsam:"ic", etiket:["idari","hanedan","ic-savas","konu-askeri","konu-idari","konu-isyan","konu-hanedan"],
  yer_id:"Bağdat",
  d:"866 (1462) yılında Cihan Şah, oğlu Pîr Budak'ı yalnızca Bağdat valiliğini kabul etmeye zorladı. Baba ile oğul arasındaki bu çekişme, devletin en güçlü göründüğü anda hanedan içinde açılan ve iki yıl sonra bir iç savaşa dönüşecek olan yarıktır.",
  kaynak:"karakoyunlular" },

{ kimlik:"m-009865","toprak":false,  t:"1464-12-15", b:"Bağdat'ın bir yıllık kuşatması başladı", tur:"kusatma",
  onem:4, dunya:1, kapsam:"ic", etiket:["askeri","kusatma","ic-savas","hanedan","konu-askeri","konu-isyan","konu-hanedan"],
  yer_id:"Bağdat",
  d:"15 Rebîülâhir 869 (15 Aralık 1464) günü Cihan Şah, isyan eden oğlu Pîr Budak'ın elindeki Bağdat'ı kuşatmaya başladı. Bir yılı aşkın süren bu kuşatma, Karakoyunlu ordusunun en verimli yıllarını bir iç savaşta tüketmesine yol açtı.",
  kaynak:"karakoyunlular" },

{ kimlik:"m-009887","toprak":false,  t:"1466-06-15", b:"Bağdat kuşatması bitti, Pîr Budak idam edildi", tur:"ic-savas",
  onem:4, dunya:1, kapsam:"ic", etiket:["ic-savas","olum","hanedan","idari","konu-askeri","konu-idari","konu-kisiler","konu-isyan","konu-hanedan"],
  yer_id:"Bağdat",
  d:"1 Zilkade 870 (15 Haziran 1466) günü Bağdat kuşatması sona erdi, Pîr Budak idam edildi ve şehrin valiliğine Tuvacı Alpavut Muhammed getirildi. Cihan Şah kendi oğlunu idam ettirerek isyanı bastırdı, ancak ordusu yıpranmış ve Akkoyunlu tehdidiyle yüzleşeceği anda zayıf düşmüştü.",
  kaynak:"karakoyunlular" },

{ kimlik:"m-009905","toprak":false,  odak_yer:["Tebriz"], t:"1467-11-10", b:"Bingöl baskını — Cihan Şah öldürüldü", tur:"kayip",
  onem:5, dunya:2, kapsam:"dis", etiket:["askeri","savas","olum","akkoyunlu","donum-noktasi","konu-askeri","konu-siyasi","konu-kisiler"],
  yer_id:"",
  d:"12 Rebîülâhir 872 (10 Kasım 1467) günü Cihan Şah, Bingöl-Kiğı arasında Uzun Hasan'ın şafak baskınında öldürüldü; altı bin asker, iki oğlu (Muhammedî ve Yûsuf) ve bütün emîrleri esir düştü. Cesedi Tebriz'de kendi yaptırdığı Muzafferiye Medresesi'ne gömüldü. Yirmi dokuz yıllık saltanatın ve fiilen Karakoyunlu Devleti'nin sonudur: hanedan bundan sonra iki yıl daha yaşayacak ama bir daha toparlanamayacaktır.", ic_not_d:"⚠️ Bingöl ve Kiğı'nın atlas verisinde yerleşim kaydı YOKTUR — bir hanedanın bittiği yerin haritada karşılığı bulunmuyor. `dunya:2` var olan kayıttan DEVRALINDI.",
  kaynak:"karakoyunlular · cihan-sah · uzun-hasan" },

// ───────────────────────── ÇÖKÜŞ (1467-1469)

{ kimlik:"m-009917","toprak":false,  odak_yer:["Tebriz"], t:"1468-07-01", b:"Hasan Ali'nin yenilgisi", ic_not_ham_gun:"Zilhicce 872 / Temmuz 1468 — ay hassasiyeti · ay TDV'de var, gün yok (`karakoyunlular`, `cihan-sah`, `akkoyunlular`)", gun:"Zilhicce 872 / Temmuz 1468 (günü bilinmiyor)", tur:"kayip",
  onem:4, dunya:1, kapsam:"dis", etiket:["askeri","savas","akkoyunlu","konu-askeri"],
  yer_id:"",
  d:"Zilhicce 872 (Temmuz 1468) ayında Cihan Şah'ın oğlu Hasan Ali, babasının ölümünden sonra hanedanı toparlama çabasında yenilgiye uğradı. Karakoyunlu artık bir devlet değil, kaçan bir hanedan kalıntısıdır.",
  kaynak:"karakoyunlular" },

{ kimlik:"m-009919","toprak":false,  t:"1468-09-01", b:"Merend'de Uzun Hasan'a ikinci yenilgi", ic_not_ham_gun:"Safer 873 / Eylül 1468 — ay hassasiyeti · ay TDV'de var, gün yok (`uzun-hasan`, `karakoyunlular`, `cihan-sah`, `akkoyunlular`)", gun:"Safer 873 / Eylül 1468 (günü bilinmiyor)", tur:"kayip",
  onem:4, dunya:1, kapsam:"dis", etiket:["askeri","savas","akkoyunlu","konu-askeri"],
  yer_id:"Merend",
  d:"Safer 873 (Eylül 1468) ayında Uzun Hasan, Hasan Ali'yi Merend'de bir kez daha mağlûp etti. Azerbaycan'ın merkezindeki bu yenilgiyle Karakoyunlu'nun Tebriz'e dönme ihtimali de ortadan kalktı.",
  kaynak:"uzun-hasan" },

{ kimlik:"m-009930","toprak":true,  t:"1469-04-01", b:"Hasan Ali öldürüldü — Karakoyunlu hanedanı sona erdi", ic_not_ham_gun:"Şevval 873 / Nisan 1469 — ay hassasiyeti · ay TDV'de var, gün yok (`karakoyunlular`, `uzun-hasan`, `cihan-sah`, `akkoyunlular`)", gun:"Şevval 873 / Nisan 1469 (günü bilinmiyor)", tur:"kayip",
  onem:5, dunya:2, kapsam:"dis", etiket:["olum","donum-noktasi","akkoyunlu","konu-askeri","konu-siyasi","konu-kisiler","konu-hanedan"],
  yer_id:"Hemedan",
  d:"Şevval 873 (Nisan 1469) ayında Uzun Hasan'ın oğlu Uğurlu Mehmed, Hemedan yakınlarında Hasan Ali'yi yenip öldürdü. Bayram Hoca'nın 1351'de kurduğu devlet, yüz on sekiz yıl sonra son hükümdarının ölümüyle tarih sahnesinden çekildi ve bütün toprakları Akkoyunlu'ya geçti.",
  kaynak:"karakoyunlular · uzun-hasan" },

{ kimlik:"m-009926","toprak":false,  odak_yer:["Tebriz"], t:"1469-01-01", b:"Yûsuf Mirza öldürüldü, son direniş kırıldı", gun:"H. 873 / 1469", ic_not_gun:"H. 873 / 1469 — yıl hassasiyeti · eski t 1469-06-01'in AYI kaynakta YOK (d ve TDV yalnız yıl veriyor; TDV `karakoyunlular`, `cihan-sah`, `akkoyunlular`) → yıla indirildi (KRONO-DOGU-ISLAM-0929)", tur:"kayip",
  onem:4, dunya:1, kapsam:"dis", etiket:["olum","askeri","akkoyunlu","konu-askeri","konu-kisiler"],
  yer_id:"",
  d:"873 (1469) yılında Uğurlu Mehmed, Karakoyunlu hanedanının son mukavemet odağı olan Yûsuf Mirza'yı yenip öldürdü. Hanedandan geriye yalnız Irak'taki Hille valiliği kaldı.",
  kaynak:"karakoyunlular" },

{ kimlik:"m-009936","toprak":true,  t:"1469-12-19", b:"Son Hille valisi idam edildi — Irak'ta Akkoyunlu düzeni kuruldu", tur:"kayip",
  onem:4, dunya:1, kapsam:"dis", etiket:["olum","idari","akkoyunlu","toprak-kayip","konu-askeri","konu-idari","konu-kisiler"],
  yer_id:"Hille",
  d:"14 Cemâziyelâhir 874 (19 Aralık 1469) günü Karakoyunlu'nun son Hille valisi idam edildi ve Irak'ta Akkoyunlu hâkimiyeti kuruldu. Kara Yûsuf'un 1402'de sürgünde sığındığı Hille, altmış yedi yıl sonra hanedanın son toprağı olarak elden çıktı.",
  kaynak:"karakoyunlular" },

{ kimlik:"m-010062","toprak":false,  t:"1479-01-01", b:"Baharlı beylerinin diriliş girişimi Kirman'da başarısız oldu", gun:"H. 884 / 1479", ic_not_gun:"H. 884 / 1479 — yıl hassasiyeti · TDV `karakoyunlular`, `cihan-sah`, `akkoyunlular` gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"isyan",
  onem:3, dunya:1, kapsam:"dis", etiket:["askeri","isyan","akkoyunlu","konu-askeri","konu-isyan"],
  yer_id:"Kirman",
  d:"884 (1479) yılında Baharlı beyleri Horasan'dan hareketle Karakoyunlu Devleti'ni yeniden kurmaya giriştiler; Kirman'ı ele geçirdilerse de Akkoyunlular karşısında tutunamadılar. Bu, hanedanın son siyasî hareketidir.", ic_not_d:"⚠️ Künye aralığının (t:1469) DIŞINDADIR ve bilerek alınmıştır: bir devletin 'sonu'nun ne zaman kesinleştiğini ancak bu başarısız girişim gösterir.",
  kaynak:"karakoyunlular" },

// ───────────────────────── KÜLTÜR · MİMARÎ · İLİM · DİN · İKTİSAT

{ kimlik:"m-009870","toprak":false,  t:"1465-01-01", b:"Tebriz'de Gökmescid (Mescid-i Kebûd) inşasına başlandı", gun:"H. 870 / 1465", ic_not_gun:"H. 870 / 1465 — yıl hassasiyeti · TDV `gokmescid`, `karakoyunlular`, `cihan-sah`, `akkoyunlular` gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"mimari",
  onem:5, dunya:2, kapsam:"ic", etiket:["mimari","kultur","din","kultur","imar","konu-din","konu-kultur","konu-imar"],
  yer_id:"Tebriz",
  d:"Cihan Şah, 870 (1465-66) yılında Tebriz'de mimar Muhammed el-Bevvâb'a bir külliye yaptırmaya başladı; mimarın adı çini kitâbede bugün hâlâ okunabilmektedir. Mavi çinilerle kaplı olduğu için halk arasında Mescid-i Kebûd (Gökmescid) diye anılan yapı, büyük ve hafifçe sivrilen bir kubbe ile onu çevreleyen üç alçak kubbeli mekândan oluşur ve Büyük Selçuklu mimarî ilkelerinin merkezî plana uyarlanmış hâlidir. Uzmanlarca İran'ın günümüzde sanat değeri en yüksek eserlerinden biri sayılır.",
  kaynak:"gokmescid · karakoyunlular · cihan-sah" },

{ kimlik:"m-009906","toprak":false,  t:"1467-11-10", b:"Gökmescid banisinin ölümüyle yarım kaldı", tur:"mimari",
  onem:3, dunya:1, kapsam:"ic", etiket:["mimari","kultur","konu-kisiler","konu-kultur","konu-imar"],
  yer_id:"Tebriz",
  ic_not_ham_d:"Cihan Şah'ın Uzun Hasan tarafından öldürüldüğü gün Gökmescid henüz tamamlanmamıştı ve inşaat yarım kaldı. Yapı ancak sonraki yıllarda, Akkoyunlu hükümdarı Ebû Muzaffer Yâkub Bahadır Han devrinde, hanımı ve kızı Sâliha Hatun'un katkılarıyla bitirilebildi. Karakoyunlu'nun en büyük eserinin kaderi, hükümdarın ölümüyle aynı andadır. 📌 Ve eseri bitiren, onu öldürenin oğludur.", d:"Cihan Şah'ın Uzun Hasan tarafından öldürüldüğü gün Gökmescid henüz tamamlanmamıştı ve inşaat yarım kaldı. Yapı ancak sonraki yıllarda, Akkoyunlu hükümdarı Ebû Muzaffer Yâkub Bahadır Han devrinde, hanımı ve kızı Sâliha Hatun'un katkılarıyla bitirilebildi. Karakoyunlu'nun en büyük eserinin kaderi, hükümdarın ölümüyle aynı andadır. Ve eseri bitiren, onu öldürenin oğludur.", ic_not_d:"Bu madde bilerek Bingöl baskınıyla aynı güne yazıldı.",
  kaynak:"gokmescid" },

{ kimlik:"m-009907","toprak":false,  t:"1467-11-10", b:"Cihan Şah, Tebriz'de kendi yaptırdığı Muzafferiye Medresesi'ne gömüldü", tur:"kultur",
  onem:3, dunya:1, kapsam:"ic", etiket:["mimari","kultur","din","imar","konu-din","konu-kultur","konu-imar","konu-egitim"],
  yer_id:"Tebriz",
  d:"Bingöl baskınında öldürülen Cihan Şah'ın cesedi Tebriz'e getirilerek kendi yaptırdığı Muzafferiye Medresesi'ne defnedildi. Külliyenin medrese kanadının banisinin türbesi hâline gelmesi, Karakoyunlu hükümdarlarının kendi eserleriyle kurdukları bağı gösterir.",
  kaynak:"cihan-sah" },

{ kimlik:"m-009550","toprak":false,  t:"1438-04-19", b:"Cihan Şah'ın 'Hakîkî' mahlasıyla Türkçe divanı", tur:"kultur",
  onem:4, dunya:1, kapsam:"ic", etiket:["kultur","edebiyat","kultur","konu-kultur"],
  yer_id:"Tebriz",
  d:"Cihan Şah, 'Hakîkî' mahlasıyla Türkçe şiirler yazdı ve Azerî edebiyatında müstakil bir yer edindi. Bir hükümdarın devlet dili olarak Farsça'nın hâkim olduğu bir çevrede Türkçe divan sahibi olması, Karakoyunlu'nun Türkmen kimliğini kültür alanında da sürdürdüğünün göstergesidir.", ic_not_d:"⚠️ TARİH HAKKINDA: kaynak divanın telif yılını VERMİYOR; madde, şairliğin hükümdarlık kimliğinin bir parçası olması sebebiyle cülûs gününe bağlandı. Bu bir TERCİHTİR, ölçüm değildir ve gizlenmiyor.",
  kaynak:"cihan-sah · karakoyunlular" },

{ kimlik:"m-009551","toprak":false,  t:"1438-04-19", b:"Hanedan içinde bir şairler halkası: Pîr Budak, Hüseyin Ali, Şah Saray ve Ârâyiş", gun:"Cihan Şah devri", tur:"kultur",
  onem:3, dunya:1, kapsam:"ic", etiket:["kultur","edebiyat","sosyal","konu-hanedan","konu-sanat","konu-kultur","konu-imar","konu-sosyal"],
  yer_id:"Tebriz",
  d:"Cihan Şah'ın oğulları Pîr Budak ile Hüseyin Ali ve kızları Şah Saray ile Ârâyiş şair olarak tanınmıştır. Hanedanın hem erkek hem kadın üyelerinin edebî üretimde bulunması, Karakoyunlu sarayının yalnız askerî değil edebî bir muhit de olduğunu gösterir.", ic_not_d:"TARİH HAKKINDA: kaynak bu şairliklerin dönemini yıl olarak vermiyor; madde Cihan Şah'ın cülûsuna bağlandı ve bu bir tercihtir.",
  kaynak:"karakoyunlular" },

{ kimlik:"m-009628","toprak":false,  t:"1446-01-01", b:"Cihan Şah'ın âlim himayesi ve Molla Câmî ile mektuplaşması", gun:"1446", ic_not_gun:"1446 — yıl hassasiyeti · TDV `karakoyunlular`, `cihan-sah`, `akkoyunlular` gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"bilim",
  onem:3, dunya:1, kapsam:"ic", etiket:["bilim","kultur","din","konu-bilim","konu-din","konu-kultur"],
  yer_id:"Tebriz",
  d:"Cihan Şah, aralarında Celâleddin ed-Devvânî'nin de bulunduğu âlimleri himaye etti ve Molla Câmî ile edebî mektuplaşmalar yürüttü, sarayında ilim meclisleri kurdu.", ic_not_d:"⚠️ TARİH HAKKINDA: `celaleddin-ed-devvani` maddesi HTTP 200 döndürdüğü hâlde GÖVDESİ ÇEKİLEMEDİ, bu yüzden Devvânî'nin Karakoyunlu sarayındaki dönemi tarihlendirilemedi; madde devletin en güçlü olduğu Bağdat fethi yılına bağlandı. Bu bir tercihtir. 'TDV'de yok' DEMİYORUM — 'çekilemedi' diyorum.",
  kaynak:"TDV İslâm Ansiklopedisi, «karakoyunlular» (islamansiklopedisi.org.tr/karakoyunlular) [olay teyitli; tarih teyitsiz]" },

{ kimlik:"m-009552","toprak":false,  odak_yer:["Tebriz"], t:"1438-04-19", b:"Dört halife adına para basımı — Sünnî çizginin sürdüğünün delili", gun:"Karakoyunlu devri", tur:"din",
  onem:4, dunya:1, kapsam:"ic", etiket:["din","ekonomi","sosyal","konu-ekonomi","konu-din","konu-sosyal"],
  yer_id:"", kapsam_genis:true,
  d:"Karakoyunlu hükümdarları dört halifenin adını taşıyan sikkeler bastırdılar. Bu, aynı dönemde Şeyh Cüneyd-i Safevî gibi isimlerin öncülüğünde Şiî hareketlerin bölgede yayılmasına rağmen hanedanın resmî çizgisinde Sünnî unsurların sürdüğünü gösterir. Karakoyunlu'nun mezhep kimliği bu yüzden tek renkli değildir: sikke Sünnî, çevredeki tarikat hareketi Şiîdir ve ikisi aynı devlette yan yana durmaktadır.", ic_not_d:"TARİH HAKKINDA: kaynak sikkelerin basım yılını vermiyor; madde Cihan Şah'ın cülûsuna bağlandı, bir tercihtir. `kapsam_genis` sayılabilecek imparatorluk çapında bir uygulamadır, bu yüzden `yer_id` boştur.",
  kaynak:"karakoyunlular" },

{ kimlik:"m-009629","toprak":false,  odak_yer:["Tebriz","Bağdat"], t:"1446-01-01", b:"Malî teşkilât: muhassıl ve tahvildarlar eliyle şer'î ve örfî vergi düzeni", gun:"Karakoyunlu devri", tur:"idari",
  onem:3, dunya:1, kapsam:"ic", etiket:["idari","ekonomi","hukuk","konu-idari","konu-ekonomi","konu-hukuk"],
  yer_id:"", kapsam_genis:true,
  d:"Karakoyunlu Devleti, muhassıl ve tahvildar gibi malî görevliler eliyle hem şer'î hem örfî vergileri toplayan bir maliye teşkilâtı işletiyordu; bu gelirler geniş saray bürokrasisini ve orduyu finanse ediyordu.", ic_not_d:"TARİH HAKKINDA: kaynak bu teşkilâtın kuruluş yılını vermiyor; madde devletin sınırlarının en geniş olduğu ve teşkilâtın en çok yüklendiği Bağdat fethi yılına bağlandı. Bir tercihtir. İmparatorluk çapında olduğu için `yer_id` boştur.",
  kaynak:"karakoyunlular" },

];
