// =====================================================================
// BİZANS (DOĞU ROMA) İMPARATORLUĞU — KRONOLOJİ · 641-867 (dilim R3b, ikinci tur)
// Roma programı, 8 Aralık 2026. Kapsam: Herakleios'un ölümünden sonra
// Arap baskısı, İsauria hanedanı ve ikonoklazm, Irene, Nikephoros hanedanı,
// Amorion hanedanı, III. Mikhail'in sonu. Ağırlık 700'lerde.
//
// ŞEMA: data/kronoloji_bizans.js ile aynı (onem = Bizans için ağırlık,
// dunya = olayın devletler sistemine etkisi). `kimlik` YOK: kimliği araç verir.
//
// KULLANICIYA GÖRÜNEN METİN (b, d) YALNIZ OKUNAN KAYNAKTAN YAZILDI; okunmamış
// bilgi b/d içine alınmadı (ikinci tur düzeltmesi).
//
// KAYNAK DURUMU:
//  OKUNDU  TDV İslâm Ansiklopedisi «Bizans» (islamansiklopedisi.org.tr/bizans) gövdesi.
//  OKUNDU  [Bury-1889] J. B. Bury, A History of the Later Roman Empire from Arcadius
//          to Irene (395-800), c. II, London 1889 (kamu malı; archive.org
//          historyoflaterro02buryuoft, tam metin) — kronoloji tablosu ve metin.
//  OKUNDU  [Bury-1912] J. B. Bury, A History of the Eastern Roman Empire from the Fall
//          of Irene to the Accession of Basil I (802-867), London 1912 (archive.org
//          historyofeastern00buryuoft, tam metin).
//  OKUNDU (R3 teyit dalgası, 8 Aralık 2026; archive.org tam metin, yerelde atlas-kaynaklar\roma-r3\):
//   [Brooks-1913] E. W. Brooks, «The Successors of Heraclius to 717», The Cambridge Medieval
//          History II, Cambridge 1913, bölüm XIII, s. 391-417 (archive.org cambridgemedieva02buryuoft).
//   [Becker-1913] C. H. Becker, «The Expansion of the Saracens — The East», CMH II, s. 329-364.
//   [Baynes-1913] N. H. Baynes, CMH II bölüm IX (Herakleios), s. ~298 (Ninova).
//   [Brooks-1923] E. W. Brooks, «The Struggle with the Saracens (717-867)», CMH IV, Cambridge 1923,
//          bölüm V, s. 119-138 ve CMH IV Kronolojik Tablo (archive.org cambridgemedieva04buryuoft).
//   [Brooks-1898] E. W. Brooks, «The Arabs in Asia Minor (641-750), from Arabic Sources», JHS 18
//          (1898), s. 182-208 (archive.org, Arap kaynaklarının hicrî-mîlâdî yıl listesi).
//   [Mango-Scott-1997] C. Mango & R. Scott, The Chronicle of Theophanes Confessor, Oxford 1997
//          (Theophanes çevirisi + ayrıntılı kronoloji dipnotları; archive.org).
//   [Vasiliev-1935] A. A. Vasiliev, Byzance et les Arabes I: La dynastie d'Amorium (820-867),
//          Bruxelles 1935 (Corpus Bruxellense Historiae Byzantinae 1; archive.org tam metin), s. 156,
//          170, 188, 282 ve «Chronologie des relations byzantino-arabes» (s. 437-445).
//   Not: Theophanes'e dayanan günlerde [Bury-1889], [Bury-1912] ve [Mango-Scott-1997] aynı birincil
//          kaynağı (Theophanes) farklı akademik okumalarla verir; bu günler «çift teyit (ortak birincil
//          kaynak: Theophanes)» diye beyan edilmiştir, kaynak bağımsızlığı yalnız akademik okuma düzeyindedir.
//  OKUNMADI Ostrogorsky, Treadgold, Kaldellis, ODB, CHBE, PBW, De Imperatoribus
//          Romanis, Theophanes Yunanca metni (yalnız Mango-Scott çevirisi okundu).
//          TDV «Konstans II», «Irene», «Krum», «İkonoklazm» maddelerinde istenen bilgi
//          yok ya da bulunamadı (slug aramaları arama sayfasına düştü).
//  OKUNDU (TDV, 8.12.2026): «Bizans», «Yermük Savaşı», «Mesleme b. Abdülmelik».
//  Bury 1889/1912 eski ama akademik (dipnotlu) yayındır; modern kronolojiyle
//  yıl farkı görülen yerler ic_not'ta çelişki olarak beyan edildi.
//  Günler Jülyen, kaynaktaki gibi (çevrilmedi). Çift teyit yalnız ic_not'ta yazılı olanlarda.
//
// ZATEN VAR (yazılmadı): 674 kuşatma · 681 Bulgar devleti · 717-03-25 III. Leon ·
//  718-08-15 kuşatmanın kalkışı · 782 Irene-Harun barışı · 787-09-24 II. İznik ·
//  800-12-25 Karl'ın taçlanması · 806 Herakleia · 811-07-26 Pliska ·
//  813 Versinikia/Edirne · 814 Krum'un ölümü · 827 Girit/Sicilya ·
//  838-08-12 Amorion · 860-06-18 Rus saldırısı · 864 Boris.
//
// BİLİNEN BOŞLUK / ÇİFT: 783 Thrakesion maddesi bu turda ÇIKARILDI (TDV 782-783
//  aralık verir, Bury 1889 yılı 782'ye bağlamaz; sıra şüphesi kaynakla çözülemedi).
//  Girit fethi TDV 824, atlasta 827: bu dosyada yazılmadı.
// =====================================================================
window.KRONOLOJI_BIZANS_R3B = [

// ═══════════ I. HERAKLEIOS HANEDANININ SONU, ARAP BASKISI (641-717) ═══════════
{ t:"0641-09-01", kesinlik:"ay", gun:"Eylül 641", b:"II. Konstans imparator olarak taçlandı", tur:"hukumdar",
  onem:3, dunya:2, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler","konu-hanedan"],
  yer_id:"İstanbul",
  d:"Herakleios'un torunu, III. Konstantinos'un oğlu Konstans, Eylül 641'de imparator (Augustus) olarak taçlandı; halk ona Konstantinos adını verdi, Konstans diye anıldı. Saltanatı 668'e kadar sürdü.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» (islamansiklopedisi.org.tr/bizans) — okundu: «torunu II. Konstans (641-668) hâkim oldu.» ; [Brooks-1913] CMH II, bölüm XIII, s. 391-392: «they gave the new Augustus the name of Constantine, though … popularly known as Constans (Sept.)» — okundu",
  ic_not:"Yıl TDV + Brooks 1913 ile teyitli (çift teyit, yıl 641); AY (Eylül 641) tek kaynaklı (Brooks 1913 parantez içi «Sept.»), gün yok. Önceki sürüm 0641-01-01 yıl düzeyindeydi; Konstans'ın taçlanması Şubat 641'deki Herakleios ölümünden (641-02-11, başka kronolojide var) ve III. Konstantinos'un ölümünden (24 Mayıs 641, Brooks s. 391) sonradır. Brooks s. 393 dipnotu Herakleios sonrası olayların ayrıntı ve kronolojisinin «çok kuşkulu» olduğunu belirtir." },

{ t:"0655-01-01", gun:"(yıl)", b:"Phoinix (Zâtüssavârî) deniz savaşı — Bizans filosu yenildi", tur:"savas",
  onem:4, dunya:3, kapsam:"dis", etiket:["savas","konu-askeri"],
  yer_id:"",
  d:"Lykia kıyısında Phoinix açıklarında Arap donanması Bizans filosuna karşı savaştı; Bizans bu ilk büyük deniz savaşını kaybetti.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» — okundu: «655’te yapılan ilk büyük deniz savaşını da (Zâtüssavârî) kaybeden Bizans.» ; [Bury-1889] c. II, kronoloji tablosu 655 «Naval battle of Phoenix» ve bölüm «Battle of Phoenix» (Constans'ın Lykia'da Phoinix'te filoyla beklediği anlatılır) — okundu",
  ic_not:"ÇİFT TEYİT (yıl): TDV «Bizans» 655 + Bury 1889 tablo 655; üçüncü okunan kaynak Brooks 1913 (CMH II, bölüm XIII, s. 393-394: Abu'l-A'war ilkbahar 655'te Lykia'daki Phoinix'e gönderildi, imparatorun bizzat katıldığı deniz savaşını Araplar kazandı, Bizans filosu neredeyse yok oldu) de 655'tedir. TDV «Zâtüssavârî» (yalnız arama özeti okundu) «31/652 veya 34/655» der; okunmuş kaynaklar 655'te birleşir. Brooks yalnız mevsim (ilkbahar) verir, gün yok; Brooks s. 393 dipnotu bu dönemin kronolojisinin kuşkulu olduğunu söyler. Gün yok." },

{ t:"0662-01-01", gun:"(yıl)", b:"II. Konstans İtalya seferine çıktı", tur:"siyaset",
  onem:3, dunya:2, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler"],
  yer_id:"İstanbul",
  d:"İmparator II. Konstans İstanbul'dan ayrılıp Batı'ya yöneldi; yolda Atina'ya uğradı. Roma'yı ve Sicilya'daki Syrakusa'yı ziyaret etti ve 668'deki ölümüne kadar Batı'da kaldı.",
  kaynak:"[Bury-1889] c. II, kronoloji tablosu 662 «Constans sets out for Italy» ve bölüm «Constans goes to the West», «Constans at Rome and Syracuse» — okundu",
  ic_not:"Yıl 662: Bury 1889 tablo 662 + Brooks 1913 (CMH II s. 394: «In 662 he invaded the duchy of Benevento», Benevento kuşatması, kışı Napoli'de geçirme). ÇELİŞKİ/BELİRSİZLİK (beyan): [Mango-Scott-1997] Theophanes AM 6153 (AD 660/1) imparatorun İstanbul'dan ayrılışını yazar; Mango-Scott dipnotu ayrılış tarihinin belirsiz olduğunu, İmparatorun Güney İtalya'ya uzun süre Yunanistan'da kaldıktan sonra 663 baharında vardığını söyler (Mango-Scott AM 6153 dipnot 2). Yani 662 sefer yılıdır, İstanbul'dan ayrılış günü ve yılı kaynaklarda belirsizdir (660/661-662); gün teyitsiz. Roma'ya giriş 5 Temmuz 663'tür (Brooks s. 394; başka kayıt olarak yazılmadı). TDV «Bizans» bu seferi anmaz. 'Batı'da kaldı' ifadesi Bury'nin ve Brooks'un Syrakusa'da öldürüldüğünü yazmasına dayanır." },

{ t:"0663-01-01", gun:"(yıl)", b:"Arapların yıllık Anadolu akınları başladı", tur:"siyaset",
  onem:4, dunya:2, kapsam:"ic", etiket:["siyaset","konu-askeri","toprak-kayip"],
  yer_id:"",
  d:"Bu yıldan itibaren her yıl Anadolu'ya Arap akınları yapıldı.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» — okundu: «663’ten itibaren her yıl Anadolu’ya akınlar.» ; [Bury-1889] c. II, kronoloji tablosu 663 «Saracens invade Romania in this and following years» — okundu",
  ic_not:"ÇİFT TEYİT (yıl): TDV «Bizans» + Bury 1889 tablo. Üçüncü: Brooks 1898 (JHS 18, s. 184-185, Arapça kaynaklar): Anadolu'ya akın hicrî 42 (26 Nis 662-14 Nis 663) ve 43 (15 Nis 663-3 Nis 664) yıllarında kayıtlıdır; Theophanes AM 6154 (Mango-Scott: 'AH 42 ya da 43 akını') aynı akını anar. TDV 663; Arap kayıtları 662/663-663/664 sınırında. Gün yok." },

{ t:"0668-07-15", gun:"15 Temmuz 668 (Jülyen)", b:"II. Konstans Syrakusa'da (Sicilya) hamamda öldürüldü", tur:"hukumdar",
  onem:4, dunya:2, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler"],
  yer_id:"",
  d:"Batı'da bulunan imparator II. Konstans, Syrakusa'daki Daphne denen hamamda, Andreas'ın başına gümüş bir ibrikle vurmasıyla öldürüldü; ordu Mzhezh adlı bir Ermeniyi imparator ilan etti, ama Şubat 669'da bu girişim çöktü. Yerine oğlu IV. Konstantinos geçti.",
  kaynak:"[Brooks-1913] CMH II, bölüm XIII, s. 395: «in 668 a plot was formed … Andrew, son of Troilus … killed him by striking him on the head with a silver ewer (15 July)», isyanın çöküşü Şubat 669 — okundu ; [Bury-1889] c. II, bölüm «Constans at Rome and Syracuse — His death»: «In the year 668 Constans was assassinated at Syracuse in the baths called Daphne»; tablo 668 — okundu ; [Mango-Scott-1997] Theophanes AM 6160 [AD 667/8] (Syrakusa'da «Daphne» denen hamamda, gün yok) — okundu ; TDV «Bizans» — okundu: II. Konstans (641-668), IV. Konstantinos 668-685",
  ic_not:"ÇİFT TEYİT (yıl 668): Bury 1889 + Brooks 1913 + TDV «Bizans» (saltanat aralığı) + Theophanes AM 6160 (667/8; Mango-Scott). GÜN (15 Temmuz) tek kaynaklı (Brooks 1913 s. 395); Bury ve Theophanes gün vermez, ikinci gün kaynağı okunmadı ⇒ gün 'tek kaynak' beyanlıdır. Mango-Scott AM 6160 dipnotu: E. W. Brooks, BZ 17 (1908), 455-9 Konstantinos'un Sicilya seferinin tarihselliğini reddeder (bu, babasının ölümü sonrası seferle ilgilidir, ölüm olayını etkilemez). Önceki sürüm 0668-01-01 yıl düzeyindeydi." },

{ t:"0668-07-15", gun:"15 Temmuz 668 (Jülyen; babasının ölümü günü)", b:"IV. Konstantinos tek imparator oldu; Araplar 668'de Kadıköy'e ulaştı", tur:"hukumdar",
  onem:4, dunya:2, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler","konu-askeri"],
  yer_id:"İstanbul",
  d:"II. Konstans'ın ölümüyle IV. Konstantinos tek imparator oldu (668-685); 654'ten beri ortak Augustus idi. TDV'ye göre Arap orduları 668'de Kadıköy'e kadar ilerledi, Boğaz'ı ertesi yıl (669) geçip İstanbul'u kuşattı; Brooks de 669 baharında Trakya'ya geçildiğini, ciddi bir kuşatma yapılmadığını yazar.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» — okundu: «IV. Konstantinos devri (668-685)… 663'ten itibaren her yıl Anadolu'ya akınlar yapan Emevî orduları 668'de Kadıköy'e kadar ilerlemiş ve ertesi yıl gelen takviye kuvvetleriyle Boğaz'ı geçerek İstanbul'u kuşatmıştır» ; [Brooks-1913] CMH II, bölüm XIII, s. 395-397: Konstantinos'un Nisan 654'te Augustus yapılışı (s. 394), Arapların Kadıköy'e ilerleyişi, «in spring 669 crossed to Thrace and attacked Constantinople … No serious siege was however undertaken» — okundu ; [Bury-1889] c. II, tablo 668 «Constantine IV» — okundu",
  ic_not:"ÇİFT TEYİT (cülûs yılı 668): TDV + Bury 1889 + Brooks 1913. Gün (15 Temmuz) babasının ölümü gününden türetilmiştir (Brooks 1913 s. 395, tek kaynak); Konstantinos'un tek başına iktidarı bu günle başlar, fiilî kontrol Mzhezh isyanının Şubat 669'da çökmesiyle kesinleşir. DÜZELTME: önceki sürüm 'aynı yıl Kadıköy'e ulaşıp Boğaz'ı geçti' diyordu; TDV Boğaz'ın ertesi yıl (669) geçildiğini söyler, Brooks da 669 baharını verir. Kadıköy ilerleyişi 668 (TDV), yalnız yıl; gün yok." },

{ t:"0680-11-07", gun:"7 Kasım 680 (Jülyen)", b:"VI. Genel Konsil (III. Konstantinopolis) saraydaki kubbeli salonda toplandı", tur:"din",
  onem:4, dunya:2, kapsam:"ic", etiket:["din","konu-siyasi","konu-kultur"],
  yer_id:"İstanbul",
  d:"IV. Konstantinos'un başkanlığında toplanan konsil on sekiz oturum yaptı; Roma piskoposu temsilci gönderdi, İstanbul ve Antakya patrikleri bizzat katıldı. Oturumlar yaklaşık bir yıl sürüp 16 Eylül 681'de son buldu. Bu konsilde papa Honorius'un da lanetlendiği kaydedilir.",
  kaynak:"[Bury-1889] c. II, bölüm «Sixth Ecumenical Council», s. 316-317 (Mansi XI, 208 vd.; Hefele III, 235 vd.'a dayanır): «met in a domed chamber (trullus) in the imperial palace on the 7th of November … the last being held on the 16th of September 681» — okundu",
  ic_not:"GÜN (7 Kasım 680) ve bitiş (16 Eylül 681) ÇİFT TEYİT: Bury 1889 (s. 316-317; yıl 680 ibarede açıkça yazılmamış, konsilin 681'de bittiği yazılı olduğundan 680 türetilmişti) + [Brooks-1913] CMH II, bölüm XIII, s. 404-405: Roma temsilcileri 10 Eylül'de İstanbul'a vardı, «chief officers of state (7 Nov.)», oturumlar «continued to 16 Sept. 681» (yıl 680 başlığı «Sixth General Council [670-681»; sinod Roma'da 27 Mart 680'de toplanmıştı) + [Mango-Scott-1997] Theophanes AM 6172 dipnotu 3: «The council convened on 7 Nov. 680 and adjourned on 16 Sept. 681» — okundu. Üç okuma Mansi/akta kaynağına dayanır (ortak birincil kaynak: konsil aktaları)." },

{ t:"0685-09-01", kesinlik:"ay", gun:"Eylül 685 (başı)", b:"IV. Konstantinos öldü; II. Iustinianos tek imparator oldu (ilk saltanat)", tur:"hukumdar",
  onem:3, dunya:2, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler","konu-hanedan"],
  yer_id:"İstanbul",
  d:"IV. Konstantinos 685'te Eylül başında dizanteriden öldü; oğlu II. Iustinianos (685'te Augustus yapılmıştı) tek imparator oldu. İlk saltanatı 695'e kadar sürdü.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» — okundu: II. Iustinianos'un ilk saltanatı 685-695 ; [Brooks-1913] CMH II, bölüm XIII, s. 406: «Constantine in 685 crowned Justinian as Augustus … at the beginning of September he died of dysentery, and the boy Justinian became sole emperor» — okundu ; [Mango-Scott-1997] Theophanes AM 6177 [AD 684/5]: «the pious emperor Constantine died after a reign of 17 years and Justinian, his son, became emperor» (ay/gün yok) — okundu",
  ic_not:"ÇİFT TEYİT (yıl 685): TDV + Brooks 1913 + Theophanes AM 6177 (Mango-Scott). AY (Eylül başı) tek kaynaklı (Brooks 1913), gün yok. Brooks 1913 s. 406'da 685 Temmuz'unda (7 Temmuz) Abd-al-Malik'le barış yapıldığını da yazar (Mango-Scott AM 6176 dipnotu Elias Nis.'e göre 7 Temmuz 685; Theophanes'in tarihi bir yıl erken). Önceki sürüm 0685-01-01 yıl düzeyindeydi." },

{ t:"0695-01-01", gun:"(yıl; Brooks: 695 sonlarına doğru)", b:"II. Iustinianos devrildi, burnu ve dili kesilip Kırım'a sürüldü", tur:"isyan",
  onem:4, dunya:2, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler"],
  yer_id:"İstanbul",
  d:"Hapisten çıkarılan Leontios'un ayaklanması sonunda II. Iustinianos tahttan indirildi, burnu ve dili kesilip Kırım'daki Cherson'a sürüldü; yerine Leontios geçti. 705'te Bulgar yardımıyla tahta geri döndü (705 başka kronolojide yazılıdır).",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» — okundu: «695’te burnu kesilerek Kırım’a sürülmüştü.» ; [Brooks-1913] CMH II, bölüm XIII, s. 409-410: «One night towards the end of 695 … Leontius was content with cutting off his nose and tongue … banishing him to Cherson» — okundu",
  ic_not:"ÇİFT TEYİT (yıl 695): TDV + Brooks 1913 (695 sonlarına doğru bir gece; ay yok, gün yok). Okunan iki kaynak (TDV, Brooks) gün vermez; Theophanes'in bu darbeyi anlatan bölümü (Mango-Scott 1997) okunmadı ⇒ gün teyitsiz, YYYY-01-01. Brooks'un aynı sayfadaki sonraki bölümü (s. 410, «Deposition of Leontius») Leontios'un sonraki devrilişidir, bu olay değildir." },

{ t:"0712-01-01", gun:"(yıl)", b:"Araplar Amasya'yı aldı", tur:"toprak-kayip",
  onem:3, dunya:1, kapsam:"ic", etiket:["toprak-kayip","konu-askeri"],
  yer_id:"Amasya",
  d:"Arap kuvvetleri Amasya'yı ele geçirdi.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» — okundu: «712’de Amasya ve 713’te Yalvaç’ı zaptettiler.» ; [Bury-1889] c. II, kronoloji tablosu (712 satırı «Amasea taken by Saracens») — okundu",
  ic_not:"ÇİFT TEYİT (yıl): TDV + Bury 1889 tablo; üçüncü: Brooks 1913 (CMH II, bölüm XIII, s. 414: «In 712 Maslama and his nephews … took Sebastia, Gazelon, and Amasia») — okundu. Kalıcı ilhak değil, ele geçirmedir; harita sahipliği için kullanılmaz. Gün yok (hiçbir okunan kaynak gün vermez)." },

{ t:"0713-01-01", gun:"(yıl)", b:"Araplar Pisidia Antiokheiası'nı (Yalvaç) aldı", tur:"toprak-kayip",
  onem:3, dunya:1, kapsam:"ic", etiket:["toprak-kayip","konu-askeri"],
  yer_id:"Yalvaç",
  d:"Arap kuvvetleri Pisidia Antiokheiası'nı, bugünkü Yalvaç'ı ele geçirdi.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» — okundu: «712’de Amasya ve 713’te Yalvaç’ı zaptettiler.» ; [Bury-1889] c. II, tablo 713 «Saracens take Pisidian Antioch» — okundu",
  ic_not:"ÇİFT TEYİT (yıl): TDV + Bury 1889 tablo; üçüncü: Brooks 1913 (CMH II, s. 414: «In 713 … 'Abbas took Antioch in Pisidia and returned with numerous captives») — okundu. Kalıcı ilhak değil. Gün yok." },

// ═══════════ II. İSAURİA HANEDANI VE İKONOKLAZM (717-802) ═══════════
{ t:"0726-01-01", gun:"(yıl)", b:"III. Leon ikonlara karşı ilk fermanı çıkardı: ikonoklazm başladı", tur:"din",
  onem:5, dunya:2, kapsam:"ic", etiket:["din","konu-siyasi","konu-kultur"],
  yer_id:"İstanbul",
  d:"III. Leon, ikon (resim) kullanımına karşı ilk emri çıkardı; ikonoklazm bu tarihten itibaren sayılır.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» — okundu: «III. Leon’un 726 yılında başlattığı» ikonoklazm ; [Bury-1889] c. II, tablo 726 «First decree against image-worship» ve metin «Leo issued his first decree against the worship of images in 726» — okundu",
  ic_not:"ÇİFT TEYİT (yıl 726): TDV «Bizans» + Bury 1889; üçüncü: CMH IV (1923) Kronolojik Tablo «726 Edict against images» — okundu. ÇELİŞKİ: TDV «Hristiyanlık» (yalnız arama özeti) ikonoklazmı «730'dan 843'e» verir; Mango-Scott 1997 (Theophanes AM 6218 dipnotu) Vita Stephani iunioris'e göre Chalke kapısındaki Mesih ikonunun kaldırılması olayının 730'da olduğunu, bu olayın tarihselliğinin de tartışıldığını (Auzepy) yazar; yani 730 ayrı bir olayın (Chalke) yılı olabilir, ilk fermanın yılı 726 üç kaynakta birleşir. TDV «Hristiyanlık» maddesi okunmadı. Gün yok." },

{ t:"0740-01-01", gun:"(yıl)", b:"Akroinon savaşı — Araplar Bizans'a yenildi", tur:"savas",
  onem:4, dunya:2, kapsam:"dis", etiket:["savas","konu-askeri"],
  yer_id:"",
  d:"Akroinon'da (Afyonkarahisar yakınları), Dorylaion'un güneyinde, III. Leon ve oğlu Konstantinos, Malik ve Abdullah el-Battâl komutasındaki Arap süvarilerini bozguna uğrattı; iki komutan da öldü.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» — okundu: III. Leon'un Akroinon'da bir müslüman ordusunu bozguna uğratarak «(740)» kazandığı başarı ; [Bury-1889] c. II, bölüm «Battle of Acroinon» s. 405-406 (739) — okundu ; [Mango-Scott-1997] Theophanes AM 6231 [AD 738/9], s. 570-571: Süleyman «Mayıs, 8. indiktion»da 90.000 kişiyle saldırdı, Malik ve Battal Akroinos'ta yenildi; dipnot 1: «AD 740» — okundu ; [Brooks-1923] CMH IV, bölüm V, s. 121: «For 740 a great invasion was planned. Sulaiman crossed the frontier in May … Malik and Battal … besieged Acroinon; but these last were routed by Leo himself and both killed» — okundu ; [Brooks-1898] JHS 18, s. 201-202: Tabarî'ye göre Battâl hicrî 122'de (7 Ara 739-25 Kas 740) öldü — okundu",
  ic_not:"HAKEMLİ KARAR (yıl): ÇELİŞKİ — Bury 1889 savaşı 739'a (Leon'un son yılı) koyar; CMH IV kronolojik tablosu da «739 Battle of Acroinon» der (aynı CMH IV'ün Brooks metni ise 740 yazar: iç tutarsızlık); TDV «Bizans» 740. Hakem: (1) Mango-Scott 1997, Theophanes'in 'Mayıs, 8. indiktion' saldırısını (8. indiktion = 1 Eyl 739-31 Ağu 740) AD 740 olarak çevirir; (2) Brooks 1923 (CMH IV s. 121) metni 740 yazar, Süleyman Mayıs'ta sınırı geçti; (3) Brooks 1898, Taberî'nin Battâl'ın ölümünü hicrî 122'ye (7 Ara 739-25 Kas 740) koyduğunu yazar, yaz seferi 740'a düşer. Bağımsız en az iki akademik kaynak (Mango-Scott, Brooks) TDV ile aynı 740'ı verir; Bury 1889'un 739'u Theophanes'in AM 6231 yılını (738/9) çevirmeden almasından kaynaklanır. SEÇİLEN: 740. Seferin Mayıs'ta başladığı kaynakta yazılı (Theophanes), muharebe günü yoktur ⇒ gün yok. Bu karar savaşlar dosyasında (data/savaslar_bizans_r3.js, Akroinon) aynen uygulandı." },

{ t:"0741-06-18", gun:"18 Haziran 741 (Jülyen)", b:"III. Leon öldü; V. Konstantinos tahta çıktı", tur:"hukumdar",
  onem:4, dunya:2, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler","konu-hanedan"],
  yer_id:"İstanbul",
  d:"III. Leon 18 Haziran 741'de öldü; oğlu V. Konstantinos imparator oldu (741-775). Theophanes'e göre Leon 24 yıl, 2 ay, 25 gün hüküm sürmüştü (25 Mart 717'den).",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» — okundu: III. Leon (717-741), V. Konstantinos (741-775) ; [Mango-Scott-1997] Theophanes AM 6232 [AD 739/40], s. 571-572: «Leo reigned from 25 March of the 15th indiction until 18 June of the 9th indiction … in that same year of the 9th indiction, on 18 June, Leo died … his son Constantine became emperor»; dipnot 8: «AD 741» — okundu ; [Brooks-1923] CMH IV, bölüm V, s. 121: «Constantine V, who had succeeded Leo in June 741» — okundu ; [Brooks-1898] JHS 18, s. 202 dipnot: «Leo died in June 741» — okundu ; [Bury-1889] c. II (Leon'un ölümü 18 Haziran, ardılın Haziran 741'de Anadolu'ya geçtiği ve tarihçilerin olayı 741'e yerleştirdiği) — okundu",
  ic_not:"HAKEMLİ KARAR (yıl): ÇELİŞKİ — Bury 1889 tablosunda Leon'un ölümü 740 (Theophanes'in AM 6232'sinin 739/40 sayılmasından); CMH IV kronolojik tablosu da «740 Death of Leo III» der (CMH IV Brooks metni ise 741 yazar: iç tutarsızlık). TDV «Bizans» 741; Mango-Scott 1997 (Theophanes: 9. indiktion = Eyl 740-Ağu 741, dipnot 'AD 741'), Brooks 1923 ve Brooks 1898 de Haziran 741 yazar. Bağımsız ≥2 akademik kaynak TDV ile aynı: SEÇİLEN 741. GÜN: 18 Haziran Theophanes'in açık tarihidir (Mango-Scott; Bury de aynı günü yazar) — çift teyit (ortak birincil kaynak Theophanes), Konstantinos'un saltanat süresi 34 yıl 2 ay 26 gün (→ 14 Eylül 775, aşağıdaki IV. Leon maddesi) bu günle aritmetik olarak tutarlıdır. Önceki sürüm 0741-01-01 yıl düzeyindeydi." },

{ t:"0754-02-10", gun:"10 Şubat 754 (Jülyen; konsil açılışı)", b:"Hiereia (Hieria) konsili toplandı: ikonoklazm kilise adına onaylandı", tur:"din",
  onem:4, dunya:2, kapsam:"ic", etiket:["din","konu-siyasi","konu-kultur"],
  yer_id:"İstanbul",
  d:"V. Konstantinos, patrik Anastasios'un ölümünden sonra 338 piskoposu Boğaz'ın Asya yakasındaki Hiereia sarayında topladı. Konsil 10 Şubat'ta açıldı, 8 Ağustos'a kadar sürdü; kararlar 27 Ağustos'ta Forum'da halka ilan edildi ve ikonlara saygıyı kınadı. Konsilin ardından Blachernai'deki Meryem kilisesinin duvarlarındaki resimler sökülmüştür.",
  kaynak:"[Mango-Scott-1997] Theophanes AM 6245 [AD 752/3], s. 590-591: «convened in the palace of Hiereia an illegal assembly of 338 bishops … Starting on 10 February, they went on until 8 August of the same 7th indiction … On the 27th of the same month the emperor went up to the Forum»; dipnot 4: «AD 754» — okundu ; [CMH-IV-1923] CMH IV (Cambridge 1923), ikonoklast imparatorlar bölümü (yazar adı OCR'da doğrulanmadı; sayfa numarası okunamadı): «on 10 February 753 three hundred and thirty-eight bishops met in the palace of Hieria … 10 February to the end of August 753» (yıl 753; gün 10 Şubat) ve kronolojik tablo «753 Iconoclastic Council of Hieria» — okundu ; [Finlay] History of the Byzantine Empire 716-1057, «council of 754» — okundu ; [Bury-1889] c. II, tablo 753 «Council at Constantinople in favour of iconoclasm», bölüm «Council of 753 A.D.» (St. Maria in Blachernae duvar resimlerinin 753 sinodundan sonra sökülüşü) — okundu",
  ic_not:"HAKEMLİ KARAR (yıl ve gün): ÇELİŞKİ — Bury 1889 ve CMH IV'ün Diehl bölümü ile kronolojik tablosu 753 yazar; Mango-Scott 1997 (Theophanes) ve Finlay 754 yazar. TDV «Bizans» bu konsili anmaz (okundu; TDV'de ayrı madde bulunamadı). Hakem gerekçesi: Theophanes konsilin 10 Şubat'ta başlayıp 8 Ağustos'ta bittiğini '7. indiktion' ile verir; 7. indiktion 1 Eyl 753-31 Ağu 754'tür, yani Şubat-Ağustos 754'e düşer (Theophanes'in AM 6245'i 752/3 yazması onun bilinen yıl kaymasıdır; Mango-Scott dipnotu 'AD 754'). Bury'nin 753'ü AM yılından türetilmiştir. İKİ BAĞIMSIZ GÜN TEYİDİ: 10 Şubat açılış günü hem Theophanes'te (Mango-Scott) hem Diehl'de (CMH IV, yıl 753 yazmış olsa da) aynıdır ⇒ gün çift teyit; yıl 754 Mango-Scott + Finlay (iki akademik kaynak) karşı Bury + CMH IV'ün iki bölümü (CMH IV'ün iki bölümü birbirinden bağımsız sayılmaz, Bury'nin editörlüğündeki aynı cilt): SEÇİLEN 754 (indiktion argümanı belirleyici). ÜÇÜNCÜ BAĞIMSIZ KAYNAK (dalga 4 hakemlik, okundu): Vasiliev, History of the Byzantine Empire (1952 İng. baskısı), «The Iconoclastic Epoch (717-867)» bölümü, s. 260: konsil «gathered in the year 754» — Mango-Scott 1997 + Finlay + Vasiliev 1952 üç bağımsız kaynak 754'te birleşir; 753'ü veren Bury 1889 ve CMH IV (tek editör çizgisi). Karar 754 kesinleşti; 10 Şubat açılış günü Theophanes ve CMH IV'te ortaktır. Eski sürüm 0753-01-01 idi; Hieria sarayı Bury 1889'da «close to Chalcedon» (Kadıköy yakını) diye geçer; yer 'İstanbul' yaklaşıktır. Tek günlük olay değil, 10 Şubat-8 Ağustos oturumudur: t açılış günüdür." },

{ t:"0775-09-14", gun:"14 Eylül 775 (Jülyen)", b:"V. Konstantinos öldü; IV. Leon tahta çıktı", tur:"hukumdar",
  onem:2, dunya:1, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler","konu-hanedan"],
  yer_id:"İstanbul",
  d:"Bulgarlara karşı sefere çıkan V. Konstantinos bacaklarındaki çıbanlar ve ateşle hastalanıp Eylül'de dönüş yolunda gemide öldü; yerine oğlu IV. Leon imparator oldu (775-780). Theophanes'e göre Konstantinos babasının ölümünden sonra 34 yıl 2 ay 26 gün hüküm sürmüştü.",
  kaynak:"[Mango-Scott-1997] Theophanes AM 6267 [AD 774/5]: «on 14 September of the 14th indiction … he miserably died on board his chelandion … He had reigned as sole emperor after his father's death 34 years, 2 months, and 26 days»; AM 6232 metni: «reigned … until 14 September of the 14th indiction»; dipnot 9: «AD 775» — okundu ; TDV İslâm Ansiklopedisi, «Bizans» — okundu: V. Konstantinos (741-775), IV. Leon (775-780) ; [Bury-1889] c. II, tablo 775 «Leo IV. Expedition against Bulgaria. Death of Constantine» — okundu",
  ic_not:"ÇİFT TEYİT (yıl 775): TDV + Bury 1889 tablo + Mango-Scott. GÜN (14 Eylül; Konstantinos'un ölümü, IV. Leon'un cülûsu aynı güne alındı): Theophanes'in açık tarihi, iki yerde (AM 6232 ve AM 6267) tutarlı, 18 Haziran 741 + 34 y 2 a 26 g = 14 Eylül 775 aritmetiği doğrular; Bury tablo yalnız yıl verir. Gün kaynağı tek (Theophanes, Mango-Scott çevirisi) ⇒ 'çift teyit' yalnız yıl içindir. Leon IV'ün cülûsunun ölüm gününden ayrı bir günde olup olmadığı okunan kaynaklarda belirtilmez." },

{ t:"0780-09-08", gun:"8 Eylül 780 (Jülyen)", b:"IV. Leon öldü; VI. Konstantinos tahta çıktı, annesi Irene naip oldu", tur:"hukumdar",
  onem:4, dunya:2, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler","konu-hanedan"],
  yer_id:"İstanbul",
  d:"IV. Leon öldü; yerine karısı Irene ve on yaşındaki oğlu VI. Konstantinos geçti. Irene naip olarak yönetime hâkim oldu.",
  kaynak:"[Bury-1889] c. II: «Leo IV died on the 8th of September 780, and was succeeded by his wife Irene and his son Constantine, then ten …» — okundu ; TDV İslâm Ansiklopedisi, «Bizans» — okundu: VI. Konstantinos (780-797), annesi Irene naip",
  ic_not:"ÇİFT TEYİT (yıl 780): Bury 1889 + TDV. GÜN (8 Eylül) çift teyit: Bury 1889 + [Mango-Scott-1997] Theophanes AM 6272 [AD 779/80] «On 8 September of the 4th indiction Constantine's son Leo died … reign of 5 years less 6 days» ve AM 6273 «on 8 September of the 4th indiction … Irene together with her son Constantine … entrusted with the Empire» — okundu (ortak birincil kaynak: Theophanes; iki ayrı akademik okuma). Saltanat süresi aritmetiği (775-09-14'ten 5 yıl eksi 6 gün = 8 Eylül 780) tutarlıdır." },

{ t:"0797-08-15", gun:"15 Ağustos 797 (Jülyen)", b:"Irene oğlu VI. Konstantinos'un gözlerini çıkartıp tek başına hükümdar oldu", tur:"hukumdar",
  onem:4, dunya:2, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler"],
  yer_id:"İstanbul",
  d:"İmparator VI. Konstantinos yakalanıp sarayda doğduğu Mor Oda'ya kapatıldı ve dokuzuncu saatte gözleri çıkarıldı. Irene bundan sonra tek başına hüküm sürdü (797-802).",
  kaynak:"[Bury-1889] c. II, s. 488: Haziran 797'de suikast girişimi, ardından «at the ninth hour (15th August) put out his eyes» — okundu ; TDV İslâm Ansiklopedisi, «Bizans» — okundu: Irene tek başına (797-802)",
  ic_not:"ÇİFT TEYİT (yıl 797): Bury + TDV + Mango-Scott 1997 (Theophanes AM 6289 [AD 796/7]) + CMH IV tablo («797 Deposition of Constantine VI. Irene becomes Emperor»). GÜN HAKEMLİĞİ (dalga 4; Vasiliev 1952 ve CMH IV tablosu yeniden okundu): ÇELİŞKİ 15 / 19 Ağustos / 17 Temmuz. Vasiliev 1952 (Irene bölümü; sayfa belirlenmedi) yalnız 797 verir, gün vermez; CMH IV (Diehl, ikonoklast imparatorlar bölümü) körleştirmeyi tek cümleyle 17 Temmuz'a bağlar ve tabloda «797 (17 July)» yazar, yani 17 Temmuz'u körleştirme günü gibi sunar, oysa Theophanes'te 17 Temmuz kaçış/yakalanma başlangıcıdır. 15 Ağustos: Theophanes metni (de Boor) + Bury 1889 + Mango-Scott çeviri metni; 19 Ağustos yalnız Mango-Scott'un dipnottaki tahmini düzeltmesidir (hafta günü hesabı). İki bağımsız akademik kaynağın aynı günde birleştiği tarih yoktur ⇒ CLAUDE.md «eşitse mevcut gün kalır»: 15 Ağustos KALDI, beyanlı, gün çifte teyitli DEĞİL. Ay (Ağustos) Bury + Mango-Scott + Kleinchronik'le teyitlidir. Önceki not: Theophanes metni (de Boor okuyuşu, Bury ve Mango-Scott çevirisi) «Saturday morning, 15 August … about the 9th hour they blinded him» der; Mango-Scott dipnotu (AM 6289, dipnot 8): metindeki «Ağustos» de Boor'un düzeltmesidir (yazmalarda «Temmuz»); «15 Aug. was a Tuesday. Probably Saturday the 19th is meant» (Cumartesi 19 Ağustos 797); körleştirmenin Temmuz değil Ağustos'ta olduğunu Kleinchronik teyit eder. CMH IV tablosu 797'nin 17 Temmuz'unu verir (Theophanes'te 17 Temmuz, Konstantinos'un kaçışının/yakalanmasının başladığı gündür, körleştirme günü değil; Mango-Scott: 'Thursday' denmiş ama 17 Temmuz 797 Pazartesi'dir). Okunan kaynaklardan hiçbiri 15 ya da 19'u iki bağımsız kaynakla desteklemez; ay (Ağustos) teyitli, gün 15 (Theophanes sayısı, Bury) mı 19 (Mango-Scott'un hafta günü düzeltmesi) mı belirsiz. 15 Ağustos kaynaktaki sayı olduğu için kaldı, BEYANLIDIR. TDV özeti oğlunun 'öldürüldüğünü' söyler; Bury körleştirmeyi anlatır — biçim farkı beyan edildi, başlıkta Bury'nin anlattığı biçim yazıldı." },

{ t:"0798-01-01", gun:"(yıl)", b:"Bizans Abbâsîlere yeni haraç ödedi", tur:"diplomasi",
  onem:3, dunya:1, kapsam:"dis", etiket:["siyaset","konu-diplomasi","konu-askeri"],
  yer_id:"",
  d:"Irene yönetimi bu yıl Abbâsîlere yeni bir haraç ödemesi yaptı.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» — okundu: haraç ödemesi «(798)».",
  ic_not:"Yalnız yıl teyitli. 782 haracı başka kronolojide yazılıdır." },

// ═══════════ III. NİKEPHOROS ve AMORİON HANEDANLARI (802-867) ═══════════
{ t:"0802-10-31", gun:"31 Ekim 802 (Jülyen; gece)", b:"Irene devrildi, I. Nikephoros imparator ilan edildi", tur:"hukumdar",
  onem:4, dunya:2, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler","konu-hanedan"],
  yer_id:"İstanbul",
  d:"Bir grup patrikios, 31 Ekim gecesi sarayın Chalke kapısından girip Nikephoros'u imparator ilan etti; Irene gözaltına alındı ve ertesi sabah Patrik Tarasios Nikephoros'u taçlandırdı.",
  kaynak:"[Bury-1912] c. I, s. 6: «On the night of October 31 the conspirators appeared before the Brazen Gate (Chalke) … proclaiming Nicephorus as Emperor … ceremony of coronation was performed for Nicephorus by the Patriarch Tarasius» — okundu ; TDV «Bizans» — okundu: Irene devrildi, Nikephoros I (802-811)",
  ic_not:"ÇİFT TEYİT (yıl 802): Bury 1912 + TDV. GÜN (31 Ekim) çift teyit: Bury 1912 + [Mango-Scott-1997] Theophanes AM 6295 [AD 802/3], s. 654: «on 31 October of the 11th indiction, at the 4th hour of the night as Monday was about to dawn, Nikephoros … rebelled against the most pious Irene» — okundu (ortak birincil kaynak Theophanes; 31 Ekim 802 Jülyen takvimde gerçekten Pazartesi'dir, hafta günü tutarlı). Taçlanma ertesi sabahtır (Bury 1912)." },

{ t:"0815-04-01", kesinlik:"ay", gun:"Nisan 815", b:"V. Leon'un çağırdığı sinodla ikinci ikonoklast dönem başladı", tur:"din",
  onem:4, dunya:2, kapsam:"ic", etiket:["din","konu-siyasi","konu-kultur"],
  yer_id:"İstanbul",
  d:"Nisan 815'te toplanan sinodun kararlarına uyuldu; bu sinod ikinci ikonoklast dönemin başlangıcı sayılır. Bury'ye göre birinci dönem elli yıldan fazla, V. Leon'un başlattığı ikinci dönem ise otuz yıldan az sürdü.",
  kaynak:"[Bury-1912] ikonoklazm bölümü: «the Synod of April a.d. 815 submitted to the resolutions of …»; birinci dönem «more than fifty», ikinci «less than thirty years» — okundu",
  ic_not:"Yalnız ay teyitli (Nisan 815; gün yok), tek kaynak. TDV bu sinodu yazmaz. Sinodun V. Leon'un çağrısıyla toplandığı b'de Bury'nin ikinci dönemi 'Leo the Armenian'a bağlamasına dayanır." },

{ t:"0816-01-01", gun:"(yıl; Bury 815-816)", b:"Bizans ile Bulgar Hanı Omurtag arasında otuz yıllık barış antlaşması", tur:"antlasma",
  onem:4, dunya:2, kapsam:"dis", etiket:["antlasma","konu-diplomasi","konu-askeri"],
  yer_id:"",
  d:"Krum'un ölümünden sonra Han Omurtag'ın ilk işi Bizans'la resmî bir barış yapmak oldu; antlaşma otuz yıl için geçerli sayıldı. Esir değişimini ve kaçakların iadesini düzenleyen metnin bir özeti Pliska'da mermer sütuna yazılmıştır.",
  kaynak:"[Bury-1912] s. 360 (c. XI): «formal treaty of peace with the Roman Empire (a.d. 815-816) … should continue in force for thirty years»; c. III, s. 100: «treaty for thirty years» — okundu",
  ic_not:"Yalnız yıl (815-816 aralığı) teyitli; 816 seçildi. Tek kaynak (Bury 1912). Krum'un ölümü (814) başka kronolojide var." },

{ t:"0820-12-25", gun:"25 Aralık 820 (Jülyen)", b:"V. Leon sarayda öldürüldü; II. Mikhail imparator ilan edildi, Amorion hanedanı başladı", tur:"hukumdar",
  onem:4, dunya:2, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler","konu-hanedan"],
  yer_id:"İstanbul",
  d:"Noel arifesinde komplo sebebiyle tutuklanan Mikhail'i kurtarmak isteyen suikastçılar, ruhban cüppesi giyip sarayın şapelinde saklandı ve Noel ayini sırasında V. Leon'u öldürdü; Mikhail imparator oldu. Böylece 867'ye kadar sürecek Amorion hanedanı başladı.",
  kaynak:"[Bury-1912] c. II, s. 49-52 («Christmas Eve, a.d. 820»; Noel ayininde V. Leon'un öldürülüşü; Patrik'in Mikhail'i taçlandırması) — okundu ; [Vasiliev-1935] s. 437 (kronoloji tablosu: «820, 25 décembre. Michel monte sur le trône») — okundu ; [CMH-IV-1923] Kronolojik Tablo «820 (25 Dec.) Murder of Leo V and accession of Michael II» — okundu ; TDV «Bizans» — okundu: Amorion hanedanı 820",
  ic_not:"ÇİFT TEYİT (yıl 820): Bury 1912 + TDV. GÜN 25 Aralık: gün rakamını açıkça veren iki kaynak bulundu — [Vasiliev-1935] «Chronologie des relations byzantino-arabes», s. 437: «820, 25 décembre. Michel monte sur le trône» ve [CMH-IV-1923] Kronolojik Tablo: «820 (25 Dec.) Murder of Leo V and accession of Michael II the Amorian» — okundu. Böylece önceki sürümdeki 'gün Noel anlatısından türetildi' notu giderildi; Bury 1912 anlatısı (Noel arifesi tutuklama, Noel ayininde cinayet) bu günle uyumludur (25 Aralık 820 Jülyen'de Salı). Not: Vasiliev ve CMH IV tablosu cinayet ile cülûsu aynı güne koyar; Taberî (Vasiliev 1935, s. 281 çevresi) bu olayı hicrî 200'e (815-816) yerleştirerek hatalıdır, kullanılmadı. Bury dipnotunda Nikitas'ın cinayeti Pharos kilisesinde yerleştirdiği not edilir (yer farkı)." },

{ t:"0820-01-01", gun:"(yıl; 820-823)", b:"Thomas isyanı başladı (820-823)", tur:"isyan",
  onem:3, dunya:1, kapsam:"ic", etiket:["siyaset","konu-askeri","konu-siyasi"],
  yer_id:"İstanbul",
  d:"Komutan Thomas'ın II. Mikhail'e karşı çıkardığı isyan üç yıl sürdü.",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» — okundu: Thomas isyanı «(820-823)».",
  ic_not:"Yıl aralığı TDV'den (820-823). ÇELİŞKİ/İNCELİK (beyan): Bury 1912 (c. II, s. 86-87) isyanın erken evrelerinin kesin ayırt edilemediğini, Michael'ın cülûsunda (Aralık 820) zaten yayılmış olduğunu, tarih verilmediğini yazar (Bury, V. Leon'un isyana küçük bir kuvvet gönderdiğini ve Thomas'ın onu yendiğini anlatır); Thomas'ın Araplarla ittifakı 821'dedir; Konstantinopolis kuşatması Aralık 821'de başlar (Bury 1912; Vasiliev 1935 s. 437: «821-823. Soulèvement de Thomas», «821, décembre. Début du premier siège»); CMH IV tablosu isyanı «822» koyar (muhtemelen kuşatmanın ana yılı). Bu nedenle başlangıç 820 (TDV; V. Leon sırasında erken evre) ile 821 (Bury/Vasiliev'in kesin olarak izlediği ilk tarih) arasında dururken kayıt 820'de bırakıldı (yıl düzeyi; kaynaklar ayrı bir gün/ay vermez); bitiş 823 üç kaynakta (TDV, Bury, Vasiliev) aynıdır. Bury 1912'de 823 baharındaki Bulgar müdahalesi 'iç savaşın dönüm noktası' diye geçer (c. III, s. 100), maddeye alınmadı." },

{ t:"0829-10-01", kesinlik:"ay", gun:"Ekim 829", b:"II. Mikhail öldü, Theophilos tahta çıktı", tur:"hukumdar",
  onem:3, dunya:2, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler","konu-hanedan"],
  yer_id:"İstanbul",
  d:"II. Mikhail Ekim 829'da öldü; oğlu Theophilos imparator oldu (829-842).",
  kaynak:"[Bury-1912] c. II, dipnot: «his [Michael's] death (Oct. 829)» — okundu ; TDV İslâm Ansiklopedisi, «Bizans» — okundu: Theophilos (829-842)",
  ic_not:"ÇİFT TEYİT (yıl 829): Bury 1912 + TDV. Ay Bury'den (Ekim); gün yok." },

{ t:"0838-07-22", gun:"22 Temmuz 838 (Jülyen)", b:"Dazimon (Kazova/Tokat) Savaşı — Theophilos Afşin'in ordusuna karşı savaştı", tur:"savas",
  onem:4, dunya:2, kapsam:"dis", etiket:["savas","toprak-kayip","konu-askeri"],
  yer_id:"Tokat",
  d:"Theophilos, Halife Mu'tasım'ın doğu ordusunu getiren Afşin'le Dazimon (bugünkü Tokat) ovasında, Türkçesiyle Kazova'da savaştı. Bu savaş Mu'tasım'ın 838 seferinin bir aşamasıdır; sefer Amorion'un alınmasıyla sonuçlandı (838-08-12 başka kronolojide var).",
  kaynak:"TDV İslâm Ansiklopedisi, «Bizans» — okundu: «Dazimon (Kazova) Savaşı 22 Temmuz» (838) ; [Bury-1912] Mu'tasım seferi bölümü, Dazimon anlatısı ve dipnot: «Tabari's date for the battle, July 22, can hardly be right» — okundu ; [Vasiliev-1935] s. 156 ve s. 441 — okundu ; [CMH-IV-1923] Brooks, bölüm V, s. 130 — okundu",
  ic_not:"HAKEMLİ KARAR (gün): ÇELİŞKİ — TDV «Bizans» 22 Temmuz. Bury 1912 (s. 264-265 dipnotu): Taberî'nin tarihi «Perşembe, Şa'bân 25» (=22 Temmuz) hafta günüyle uyuşmaz (22 Temmuz 838 Jülyen takvimde Pazartesi'dir) ve Amorion kuşatmasının başlamasından (1 Ağustos) önce daha uzun zaman geçmiş olmalıdır; Bury 22 Temmuz'a itiraz eder, ama yerine başka gün önermez. [Vasiliev-1935] s. 156 ve s. 441 kronoloji tablosu: «le jeudi 25 de ša'bān (22 juillet)… 838, 22 juillet. Défaite de Théophile par Afšīn dans la plaine de Dazimon» (Taberî III, 1242-1243'e dayanır) — okundu. [CMH-IV-1923] Brooks bölümü s. 130: «the battle which followed near Dazimon (24 July)» — okundu (24 Temmuz). Sonuç: 22 Temmuz'u TDV + Vasiliev verir (ikisi de Taberî tarihine dayanır), 24 Temmuz'u yalnız Brooks (CMH IV) verir, Bury güne itiraz eder ama alternatif vermez. Bağımsız ikinci kaynak TDV ile aynı günü verdiği için SEÇİLEN: 22 Temmuz; itirazlar (Bury hafta günü, Brooks 24 Temmuz) beyan edildi. Bury'nin hafta günü itirazı Vasiliev'in kendi hesabında da geçerli kalır (Vasiliev Taberî'yi aktarır, hafta günü uyuşmazlığına değinmez) — hakemlik bu noktada TDV günüyle kapanmıştır, hafta günü kaynak çelişkisi olarak beyanlıdır." },

{ t:"0842-01-20", gun:"20 Ocak 842 (Jülyen)", b:"Theophilos öldü; küçük yaştaki III. Mikhail tahta çıktı", tur:"hukumdar",
  onem:4, dunya:2, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler","konu-hanedan"],
  yer_id:"İstanbul",
  d:"Theophilos dizanteriden öldü; yerine oğlu III. Mikhail geçti. TDV'ye göre ikonoklazm Theophilos'un ölümüyle kesin olarak sona erdi.",
  kaynak:"[Bury-1912] Theophilos'un ölümü bölümü: «Theophilus died of dysentery on January 20, a.d. 842»; Ek (kronoloji): «Michael III. came to the throne January 21, 842, and died September 23, 867» — okundu ; TDV İslâm Ansiklopedisi, «Bizans» — okundu: III. Mikhail (842-867); ikonoklazmın kesin sonu Theophilos'un ölümüyle ; [Vasiliev-1935] s. 188: «il mourut le 20 janvier 842» — okundu",
  ic_not:"ÇİFT TEYİT (yıl 842): Bury + TDV. GÜN (20 Ocak) çift teyit: Bury 1912 + [Vasiliev-1935] s. 188: «il mourut le 20 janvier 842» (Mu'tasım'ın ölümünden iki hafta sonra, 6 Ocak) ve s. 280 çevresinde «Théophile mourut effectivement le 20 janvier 842» (Taberî'nin 842 kaydını doğrulayan not) — okundu. Bury'nin iki ayrı yeri 20 Ocak (ölüm) ve 21 Ocak (cülûs) verir; ölüm günü olan 20 Ocak seçildi (Vasiliev de 20 Ocak der, 21 Ocak'ı yazmaz)." },

{ t:"0843-03-11", gun:"11 Mart 843 (Jülyen; Büyük Perhizin ilk pazarı)", b:"İkonların iadesi Ayasofya'da törenle kutlandı: Ortodoksluk Bayramı", tur:"din",
  onem:5, dunya:2, kapsam:"ic", etiket:["din","konu-siyasi","konu-kultur"],
  yer_id:"İstanbul",
  d:"İkonlara saygının yeniden kabul edilişi, Büyük Perhizin ilk pazarında Ayasofya'da ağır bir ayinle kutlandı. İkonoklazm böylece resmen sona erdi.",
  kaynak:"[Bury-1912] ikonoların iadesi bölümü: «orthodoxy was celebrated by a solemn festival service in St. Sophia, on the first Sunday in Lent (March 11, a.d. 843)» — okundu ; [Vasiliev-1935] s. 442 (kronoloji tablosu: «843, 11 mars. Rétablissement de l'Orthodoxie») ve Ek V s. 418-421 — okundu",
  ic_not:"ÇİFT TEYİT (gün): Bury 1912 («first Sunday in Lent, March 11, a.d. 843») + [Vasiliev-1935] s. 442, kronoloji tablosu: «843, 11 mars. Rétablissement de l'Orthodoxie» ve Ek V (s. 418-421, «Sur l'année du rétablissement de l'orthodoxie»: 842 Şubat tarihi reddedilir, Theophilos'un ölümü 20 Ocak 842'den sonra gerekli hazırlıkların bu kadar kısa sürede sığmayacağı gerekçesiyle) — okundu. Ek V'in iç gerekçesi okundu, tamamı okunmadı. TDV «Bizans» ve «İkonoklazm» 843'ü yazmaz (okundu). Hafta günü: 11 Mart 843 Jülyen takvimde Pazar'dır (Büyük Perhizin ilk pazarı ile tutarlı). HAKEMLİ KARAR (dalga 4): ÇELİŞKİ — CMH IV (Diehl, Cambridge 1923) «on the first Sunday in Lent (19 February 843)» yazar; Bury 1912 ve Vasiliev (History of the Byzantine Empire, 1952, İng., «Iconoclastic Epoch» bölümü: «on the first Sunday in Lent, on the eleventh day of March, 843 A.D.») 11 Mart verir. Vasiliev 1935 ile 1952 aynı yazar olduğundan tek kaynak sayılır; Bury ile Vasiliev birbirinden bağımsız iki akademik kaynaktır ⇒ 11 Mart. Bağımsız iç kontrol (hesap, kaynak değil): Jülyen Paskalya 843 = 22 Nisan; Büyük Perhizin ilk pazarı Paskalya'dan 42 gün önce = 11 Mart. 19 Şubat 843 de Pazar'dır ama Perhiz öncesine düşer; Diehl'in «first Sunday in Lent» ifadesiyle kendi tarihi çelişir. SEÇİLEN: 11 Mart 843 (değişmedi). Okunmayan: TDV «Theodora» maddesinde 843 geçmez (okundu)." },

{ t:"0867-09-23", gun:"23 Eylül 867 (Jülyen)", b:"III. Mikhail öldürüldü; I. Basileios imparator oldu", tur:"son",
  onem:5, dunya:2, kapsam:"ic", etiket:["siyaset","konu-siyasi","konu-kisiler","konu-hanedan"],
  yer_id:"İstanbul",
  d:"III. Mikhail 23 Eylül 867'de öldü ve Amorion hanedanı sona erdi; yerine Basileios geçti. Mikhail'in saltanatı yirmi beş yıl sekiz ay sürmüştü.",
  kaynak:"[Bury-1912] Ek (kronoloji): «Michael III. came to the throne January 21, 842, and died September 23, 867, so that his whole reign lasted twenty-five years, eight months» — okundu ; TDV İslâm Ansiklopedisi, «Bizans» — okundu: III. Mikhail (842-867) öldürüldü, Basileios tahta çıktı «(867)» ; [Vasiliev-1935] s. 282: «Michel III fut tué dans la nuit du 23 septembre 867» — okundu",
  ic_not:"ÇİFT TEYİT (yıl 867): Bury + TDV. GÜN (23 Eylül) çift teyit: Bury 1912 + [Vasiliev-1935] s. 282: «Michel III fut tué dans la nuit du 23 septembre 867» — okundu (Vasiliev 'gece' der: olay 22/23 Eylül gecesine düşebilir; tarih 23 Eylül olarak alındı). Bury ayrıca Basileios'un 866'da ortak imparator yapıldığını ve Mikhail'in öldürüldüğünü anlatır; ortaklık maddeye alınmadı." },

];
