// ============================================================================
// EK OKUMA — BİZANS (DOĞU ROMA), DİLİM R3 · 395-1081 (6 kart)
// ============================================================================
// Yazan: ROMA programı, R3 ek okuma partisi · 8 Aralık 2026 · dal roma-R3-1208-ekokuma
// Şema: data/ekokuma.js ("sebep-sonuc") ve data/ekokuma_savas.js ("savas-hikayesi")
// ile aynı alan adları; `ic_not` yalnız kaynak çelişkisini beyan eder (ROMA-SEMA-1208).
// Ad alanı: YALNIZ window.EKOKUMA_BIZANS_R3 tanımlar. index.html'e satır EKLENMEDİ,
// yükleyici listesine eklenmedi — bu dosya var olan hiçbir dosyaya dokunmaz.
//
// ── OKUNAN KAYNAKLAR (tam metin, 8 Aralık 2026 oturumunda yerelden okundu) ──
//   J. B. Bury, History of the Later Roman Empire (1889), I. cilt: Nika (s. 340-345),
//     hukuk çalışmaları (s. 365-369); II. cilt: Ayasofya (s. 48-52). archive.org, kamu malı.
//   Theophanes Confessor, The Chronicle (çev. C. Mango-R. Scott, Oxford 1997):
//     Ayasofya'nın kutsanması, 558 çöküşü ve 562 yeniden kutsama kayıtları.
//   Cambridge Medieval History II (1913): ch. IX (N. H. Baynes, Herakleios'un savaşı,
//     s. 289-300) ve ch. XIII (E. W. Brooks, İstanbul kuşatması, s. 397).
//   Cambridge Medieval History IV (1923): ch. I-II (Ch. Diehl, İsaurialılar ve
//     ikonoklazm, s. 1-41).
//   TDV İslâm Ansiklopedisi: «Yermük Savaşı» (Mustafa Fayda), «Mesleme b. Abdülmelik»
//     (Hasan Kurt), «Bizans».
// ── OKUNMAYAN: Bury 1923 baskısı (LacusCurtius) bu partide AÇILMADI; E. W. Brooks,
//   JHS 1898 taraması okunaksız (OCR) olduğundan dayanak yapılmadı.
// ── KURAL: metinler kaynaktan KOPYALANMADI, okunup kendi cümlelerimle yazıldı.
//   Kaynakta olmayan hiçbir cümle karta konmadı. Çelişkiler `tartisma`/`ic_not`ta.
//   `olay:` değerleri R3 kronoloji dallarındaki `t:` değerleriyle BİREBİR eşleşir
//   (origin/roma-R3-1208-a|b|c).
// ============================================================================
window.EKOKUMA_BIZANS_R3 = [

{ id:"savas-nika-532", tur:"savas-hikayesi",
  baslik:"Nika Ayaklanması (Ocak 532)",
  kisa:"Birbirinin düşmanı iki taraftar grubu aynı gün el ele verdi, imparator kaçmayı düşündü; bir imparatoriçenin konuşması işi çevirdi.",
  tarih_metin:"13-19 Ocak 532 (Jülyen)",
  yer:"Konstantinopolis (İstanbul), Hipodrom ve imparatorluk sarayı",
  taraflar:[
    { ad:"İmparator Iustinianos'un yönetimi", komutan:"Belisarios · Gepid komutan Mundus · hadım Narses", kuvvet:"yaklaşık 3500 kişilik saray muhafızı, Belisarios'un zırhlı süvarileri, Mundus'un Herul birliği" },
    { ad:"Mavi ve Yeşil taraftar grupları (ortak slogan: Nika)", komutan:"imparator ilan edilen Hypatios", kuvvet:"kaynakta toplam sayı verilmez" }
  ],
  oncesi:"Bury'ye göre Iustinianos, aşırı huysuzlaşan Mavi grubun bile elinden kurtulmak istiyordu. 13 Ocak'ta Yeşiller Hipodrom'da imparatora, özellikle eski bir Yeşil olup yeni hanedanda Mavi sayılan muhafız Calapodius'un baskısından yakındı; Maviler imparatoru tuttu, sokaklarda kanlı kavgalar çıktı. Yedi mahkûmdan beşi sorunsuz idam edildi; biri Mavi, biri Yeşil iki kişide cellat işi beceremedi, ikisi de iki kez canlı yere düştü ve St. Conon rahipleri onları yakındaki manastıra kaçırdı. Bu olay iki grubu birleştirdi; çığlıkları 'Nika' (yen) oldu. En nefret edilenler praetorium valisi Kapadokyalı Ioannes, quaestor Tribonianos ve şehir valisi Eudemios'tu.",
  akis:"14-18 Ocak arası beş gün şehir yangın ve sokak savaşına sahne oldu. 14 Ocak'ta Iustinianos üç bakanı görevden aldı ama ayaklanma dinmedi; Bury, Anastasios'un yeğenlerini isteyen hizbin para dağıtarak ateşi körüklediğini yazar. Belisarios Chalke kapısından çıkınca isyancılar Chalke revağını yaktı; yangın senato binasına ve Ayasofya'ya yayıldı. 18 Ocak pazar sabahı Iustinianos Hipodrom'da İncil'le çıkıp af sözü verdi, 'Yalan söylüyorsun!' diye karşılandı; sarayda tuttuğu senatörleri, aralarında Anastasios'un yeğenleri Hypatios ve Pompeios'u dışarı saldı. Kalabalık Hypatios'u yakalayıp 19 Ocak pazartesi Konstantin Forumu'nda altın zincirle taçlandırdı. Sarayda Ioannes kaçmayı önerdi, Belisarios da katıldı; İmparatoriçe Theodora 'saltanat güzel bir kefendir' diyerek kalmayı seçtirdi. Narses Mavileri parayla koparttı, Belisarios Hipodrom'a batı kapısından, Mundus ölüler kapısından girdi.",
  sonuc:"Hipodrom'da yapılan kıyımda, Bury'nin aktardığına göre, yaklaşık 35.000 kişi öldü; Hypatios ve Pompeios idam edildi. Bury, bu zaferin Bizans tarihinin belirgin özelliği olan mutlakiyeti oturttuğunu, Procopius'un da isyanı senato ve halk için ölümcül saydığını yazar. Mavi ve Yeşil çekişmesi sürdü ama bir daha tahtı sarsmadı. Yanan Ayasofya'nın yerine yenisi yapıldı (bkz. Ayasofya kartı).",
  tartisma:"Hypatios'un ilan günü: Bury (1889) Hipodrom'daki 'af' sahnesini pazar 18 Ocak, taç giymeyi pazartesi 19 Ocak olarak verir; Bury'nin 1923 baskısı bu partide açılmadığı için orada farklı bir gün olup olmadığı bilinmiyor. Marcellinus ayaklanmayı baştan sona Anastasios yanlılarının işi gösterir; Bury bu görüşün Iustinianos'ça da desteklenmiş olabileceğini belirtir.",
  kesinlik:"tartismali",
  olay:["0532-01-18"],
  ic_not:"Gün: Bury 1889 c. I s. 343 (Pazar 18 Ocak af sahnesi, Pazartesi 19 Ocak Hypatios'un taç giyişi ve kıyım). R3 kronoloji maddesi t:0532-01-18 'Hypatios'u ilan etti' diyor; iki kaynak bir gün farkla ayrışıyor, taraf seçilmedi.",
  kaynak:"J. B. Bury, History of the Later Roman Empire (1889), c. I, s. 340-345 (archive.org, okundu)",
  gorsel:null, gorsel_kaynak:"aranmadı" },

{ id:"bizans-iustinianos-hukuk-derlemesi", tur:"sebep-sonuc",
  kisa:"Bin üç yüz yıllık hukuk üç yılda 50 kitaba sığdırıldı; kitap sayısını bile 'yedi kere yedi artı bir' hesabı belirledi.",
  sebep:{ b:"Iustinianos'un imparatorluk fermanlarını tek, güncel bir kodekste toplayan Kodeks'i yürürlüğe koyması", t:"0529-04-07" },
  sonuc:{ b:"Hukukçu görüşlerini 50 kitapta toplayan Digesta'nın (Pandectae) yayımlanması", t:"0533-12-16" },
  bag:"Bury'ye göre Kodeks yalnızca imparator fermanlarını derliyordu ve güncellenmeye mahkûmdu; Digesta ise yetkili hukukçuların görüşlerini derledi ve 'son' sayılabilirdi, çünkü o hukukçular çoktan ölmüştü. Üçüncü adım, öğrenciler için yazılan Institutiones'ti.",
  metin:"Elde 438'de yayımlanan Theodosius Kodeksi vardı ama kopyası az, hacmi büyüktü; sonradan çıkan pek çok ferman da dağınıktı, mahkemelerde yazılı hukuka uyulmadığı oluyordu. Iustinianos 13 Şubat 528'de, aralarında Tribonianos'un bulunduğu on kişilik bir komisyon kurdu; çelişkileri ve eskimiş kuralları ayıklayan Kodeks 7 Nisan 529'da yayımlandı. Daha zor iş, hukukçuların cevaplarını (responsa prudentium) derlemekti. Bury, Tribonianos başkanlığında on yedi uzmanın 530 Aralığı'nda göreve başladığını, işi tam üç yılda bitirdiğini yazar; ortaya çıkan 50 kitaplık Digesta'nın 1300 yıllık hukuku ayıklanmış biçimde içerdiği söylenir ve fermanı 16 Aralık 533 tarihlidir. Bu arada dört kitaplık Institutiones, Gaius'un yorumlarından uyarlanıp öğrenciler için hazırlandı; İstanbul ve Beyrut hukuk okullarının müfredatı değişti. Bury, kitap sayısını (50 = 7×7+1) ve öğrencilere okutulan 36 kitabı Pisagorcu sayı mistisizmine bağlar. Kodeks'in ilk baskısından beş yıl sonra güncel bir ikinci baskı çıktı; bugüne ulaşan odur. Bury, komisyonun kuruluş gününü ana metinde 15, dipnotta 17 Aralık 530 olarak verir.",
  kesinlik:"kesin",
  zincir:[],
  olay:["0529-04-07","0533-11-21","0533-12-16"],
  ic_not:"Bury 1889 c. I s. 366-369: komisyonun kuruluşu ana metinde 15 Aralık 530, dipnotta 17 Aralık 530. İki gün de kartta beyan edildi, biri seçilmedi.",
  kaynak:"J. B. Bury, History of the Later Roman Empire (1889), c. I, s. 365-369 (archive.org, okundu)" },

{ id:"bizans-ayasofya-yapimi", tur:"sebep-sonuc",
  kisa:"Yanıp yıkılan kilise altı yıldan kısa sürede yeniden açıldı; yirmi yıl sonra çöken kubbesi bu kez daha yüksek yapıldı.",
  sebep:{ b:"Nika ayaklanmasında Büyük Kilise'nin (Ayasofya) yanıp çökmesi", t:"0532-01-18" },
  sonuc:{ b:"Iustinianos'un yeniden yaptırdığı Ayasofya'nın törenle açılması", t:"0537-12-27" },
  bag:"Bury'ye göre Konstantin'in Hagia Sophia'sı iki kez yanmıştı: Arkadios döneminde ve Nika'da. Ayaklanma dindikten kırk gün sonra enkaz kaldırıldı ve çok daha geniş bir kilise için yer açıldı.",
  metin:"Yapının başına Trallesli Anthemios geçti; Miletoslu Isidoros ve Ignatios yardımcısıydı. Bury, Efes ve öteki antik tapınaklardan sütun söküldüğünü, mermerin Mısır, Atina, Kyklad adaları, Proconnesus, Kyzikos ve Troas'tan getirildiğini yazar. Bina yaklaşık 241 ayak boyunda, 224 ayak genişliğinde; kubbe yerden 179 ayak yüksekte ve kırk pencereyle aydınlanıyor. Bury'nin anlattığına göre temelin atılışından beş yıl on bir ay sonra tamamlanıp patrikçe kutsandı: Bury 26 Aralık 537 verir, Theophanes ise 27 Aralık der ve Patrik Menas'ın imparatorla birlikte alayla Aziz Anastasia'dan yürüdüğünü ekler. Theophanes'in kaydına göre 7 Mayıs 558 Salı günü, depremlerle çatlayan kubbe onarılırken Isauria'lı işçilerin elinde kutsal bölümün doğu kemeri çöktü; ciborium, kutsal masa ve ambon altında kaldı. Theophanes, mühendislerin masraftan kaçınıp kubbeyi taşıyan ayakları delerek askıyı altından sağlamlaştırmadığını, imparatorun yeni ayaklar yaptırıp kubbeyi ilkinden yirmi ayak daha yüksek kurdurduğunu yazar. İkinci kutsama 24 Aralık'ta, Patrik Eutychios ve imparatorun katılımıyla yapıldı.",
  kesinlik:"tartismali",
  zincir:[],
  olay:["0532-01-18","0537-12-27","0558-05-07","0562-12-24"],
  ic_not:"Açılış günü: Bury 1889 c. II s. 52 '26 Aralık 537' (OCR 237 diye okunuyor, bağlamdan 537); Theophanes (Mango-Scott) 27 Aralık. İki kaynak bir gün ayrışıyor; R3 maddesi 27 Aralık (TDV Ayasofya, bu partide okunmadı) kullanıyor, taraf seçilmedi. 558 yılı Theophanes'te Iustinianos'un 32. ve Eutychios'un 7. yılı kaydından okundu; 24 Aralık kaydı Iustinianos'un 36. yılı altında.",
  kaynak:"J. B. Bury, History of the Later Roman Empire (1889), c. II, s. 48-52 (archive.org, okundu) · Theophanes, The Chronicle of Theophanes Confessor (Mango-Scott, Oxford 1997), Iustinianos 32. ve 36. yıl kayıtları ve Menas'ın kutsama kaydı (okundu)" },

{ id:"savas-herakleios-sasani-628", tur:"savas-hikayesi",
  baslik:"Herakleios'un İran Savaşı (623-628) ve Yermük (636)",
  kisa:"İmparatorluk Sâsânîleri yenip Kudüs'ü geri aldı; sekiz yıl sonra Yermük'te Suriye'yi kaybetti.",
  tarih_metin:"623-628 (Baynes'in kronolojisine göre) · 20 Ağustos 636",
  yer:"Ermenistan, Ninova, Dastagerd; İstanbul surları (626); Yermük vadisi",
  taraflar:[
    { ad:"Bizans (Doğu Roma)", komutan:"İmparator Herakleios · kardeşi Theodoros · Yermük'te Theodoros Trithurios", kuvvet:"sefer ordusu sayısı kaynakta verilmez; Yermük'te İbn İshak 100.000, Kaegi çok daha az" },
    { ad:"Sâsânî İranı (626'da ayrıca Avarlar, Slavlar, Bulgarlar, Gepidler)", komutan:"Hüsrev II · Şahrbaraz · Şahin · Rahzadh", kuvvet:"kaynakta toplam sayı verilmez" },
    { ad:"Müslüman orduları (636, Yermük)", komutan:"Ebû Ubeyde b. Cerrâh · Hâlid b. Velîd", kuvvet:"25.000'den fazla" }
  ],
  oncesi:"Baynes'e göre Sâsânîler 614'te Kudüs'ü aldı: şehir kuşatmanın yirmi birinci gününde (3 ya da 5 Mayıs 614) düştü, 57.000 ölü ve 35.000 esirden söz edilir, Patrik Zacharias ve Kutsal Haç İran'a götürüldü. 617'de Avarlar barış toplantısı bahanesiyle başkenti basmaya çalıştı; 619'da Şahrbaraz Mısır'a girip İskenderiye'yi kuşattı. Herakleios 25 Mart 623'te başkentten ayrıldı, 20 Nisan'da Ermenistan'a girdi. Ganzaka'yı alıp ateş tapınağını yıktı; 624'te Ermenistan'da savaştı, 625'te batıya döndü.",
  akis:"626'da Avar, Bulgar, Slav ve Gepidler, İranlıların desteğiyle İstanbul'u kuşattı: 29 Haziran'da 30.000'lik öncü Melanthias'a vardı, 29 Temmuz'da ordu surlar önünde konakladı. Roma donanması denizi tuttuğu için Slav tekneleri Haliç'te battı, Kadıköy'deki Şahrbaraz karşıya geçemedi; kağan şehrin önüne gelişinin on birinci gününde kuşatma aletlerini yakıp çekildi. Aynı yıl Theodoros Şahin'i yendi. 627 sonbaharında Herakleios Hazarların yardımıyla son sefere çıktı, 12 Aralık 627'de Ninova'da Rahzadh'ı yendi (Rahzadh savaşta öldü); Ocak 628'de Dastagerd'i savaşsız aldı, 300 Roma sancağı geri alındı. Ktesiphon'u almaya gücü yetmeyince geri çekildi. 3 Nisan 628'de Ganzaka'ya gelen elçi, Hüsrev'in şiddetli ölümünü ve oğlu Siroes'in barış istediğini bildirdi; 8 Nisan'da Herakleios başkente savaşın bittiğini haber verdi.",
  sonuc:"Barışın tam şartları belli değil; Baynes Haç'ın iadesini ve İran ordularının imparatorluk topraklarından çekilmesini sayar. Herakleios Haç'ı 23 Mart 629'da Kudüs'e geri koydu. Baynes, bu savaşın iki tarafı da zayıflattığını ve güneyden gelen istilacılara yol açtığını yazar. TDV'ye göre Herakleios'un Antakya'da kalıp Theodoros Trithurios'u gönderdiği ordu, 12 Receb 15'te (20 Ağustos 636) Yermük'te Müslümanlara yenildi; sağ kalanlar Filistin, Antakya, Halep, el-Cezîre ve Ermenistan yönüne dağıldı. Herakleios Eylül 636'da İstanbul'a döndü. Müslümanlar Antakya, Halep, Kudüs, Kayseri'yi aldı ve Mısır'a yöneldi.",
  tartisma:"Baynes, bu bölümün kronolojisinin 'dönemin öteki yazarlarının benimsediğinden farklı' olduğunu kendisi uyarır; Theophanes aynı seferi 622/3 başlığı altında anlatır. Yermük'in yılı: Taberî'nin râvisi Seyf b. Ömer 634 der, İbn İshak, Vâkıdî, Halîfe b. Hayyât ve Medâinî 636 der; TDV 636'yı tercih eder. Bizans ordusunun mevcudu 80.000 ile 400.000 arasında farklı verilir, Kaegi çok daha azını savunur.",
  kesinlik:"tartismali",
  olay:["0628-04-08"],
  ic_not:"R3 kronolojisi 611'de 'Sâsânîler Antakya'yı aldı' der; Baynes (CMH II s. 289) Antakya önündeki savaşı 613'e koyar (kendi kronolojisi). Bu çelişki yüzünden 0611-01-01 maddesi olay: listesine alınmadı. Yermük (636) için R3 kronolojisinde madde yok, bağ kurulamadı.",
  kaynak:"N. H. Baynes, Cambridge Medieval History II (1913), c. IX, s. 289-300 (okundu) · Theophanes Confessor, Chronicle (Mango-Scott 1997), AM 6115 (okundu) · TDV: yermuk-savasi (Mustafa Fayda, DİA 43, 2013, s. 485-486)",
  gorsel:null, gorsel_kaynak:"aranmadı" },

{ id:"bizans-ikonoklazm-726-843", tur:"sebep-sonuc",
  kisa:"Bir imparator yanardağ patlamasını Tanrı'nın gazabı saydı; ardından yüzyıldan uzun süren bir 'resim kavgası' başladı.",
  sebep:{ b:"III. Leon'un tasvirlere karşı ilk fermanı (ikonoklazmın başlangıcı)", t:"0726-01-01" },
  sonuc:{ b:"İkonların iadesinin Ayasofya'da törenle kutlanması (Ortodoksluk Bayramı)", t:"0843-03-11" },
  bag:"Diehl'e göre III. Leon 726'da Thera ile Therasia arasındaki volkanik patlamayı Tanrı'nın öfkesinin işareti saydı ve dini 'putperestliğe benzeyen' alışkanlıklardan arındırmaya karar verdi. Diehl, Theophanes'in 'Müslümanlar ve Yahudilere yaranmak istedi' iddiasını efsane sayar.",
  metin:"Diehl, ikonlara tapınmanın o çağda ev, dükkân ve giysilere kadar yayıldığını, ikonların çocuklara vaftiz babası seçildiğini anlatır; Asya kökenli III. Leon bunu putperestliğin geri dönüşü gibi görüyordu, ayrıca manastırların vergisiz toprakları ve asker-işçi çekmesi devleti zayıflatıyordu. Fermana İstanbul'da isyanla, Yunanistan'da karşı imparator ilanıyla, İtalya'da 727'de Papa II. Gregorius'un yönettiği ayaklanmayla karşılık verildi; Patrik Germanos Ocak 730'da ikonları savunduğu için azledildi. V. Konstantinos 10 Şubat 753'te Hiereia sarayında 338 piskoposu topladı; konsil ikon ibadetini mahkûm etti, ardından 765'ten sonra manastırlara karşı sert baskı başladı. İrene, 24 Eylül 787'de 350 piskoposla İznik'te yedinci genel konsili topladı ve ikonlara saygıyı (tapınmayı değil) geri verdi; TDV'ye göre bu hareket İrene'nin İznik konsiliyle sona erdi. V. Leon 815'te Ayasofya'da yeni bir sinod toplayıp ikonları yeniden yasakladı; Diehl'e göre bu ikinci dönem 25 yıl sürdü. Theophilos'un ölümünün ardından Theodora naipliğinde Şubat 843'te toplanan konsil ikonları iade etti, Theophilos'u lanetten muaf tuttu. Diehl iade alayını Büyük Perhizin ilk pazarına, 19 Şubat 843'e koyar.",
  kesinlik:"tartismali",
  zincir:[],
  olay:["0726-01-01","0754-02-10","0815-04-01","0843-03-11"],
  ic_not:"Hiereia: Diehl (CMH IV s. 14) konsilin 10 Şubat 753'te açıldığını ve Ağustos sonuna kadar sürdüğünü yazar; R3 kronolojisi 10 Şubat 754 diyor. İade günü: Diehl (s. 41) Büyük Perhizin ilk pazarını 19 Şubat 843 verir; R3 kronolojisi 11 Mart 843. Her iki fark da bu partide çözülmedi, taraf seçilmedi.",
  kaynak:"Ch. Diehl, Cambridge Medieval History IV (1923), c. I-II, s. 1-41 (okundu) · TDV: bizans (DİA 6, 1992, s. 230-244, okundu)" },

{ id:"savas-istanbul-arap-kusatmalari", tur:"savas-hikayesi",
  baslik:"İstanbul'un Arap Kuşatmaları (674-677 ve 717-718)",
  kisa:"Arap donanması yedi yaz İstanbul'a saldırdı, ardından iki yıl süren büyük kuşatma da çözüldü; Rum ateşi ve fırtına belirleyiciydi.",
  tarih_metin:"674-677 · Ağustos 717 - Ağustos 718 (TDV'de farklı: Ağustos 716 - Ağustos 717)",
  yer:"İstanbul, Marmara, Kyzikos (Kapıdağ yarımadası)",
  taraflar:[
    { ad:"Bizans (Doğu Roma)", komutan:"IV. Konstantinos (674-677) · III. Leon (717-718)", kuvvet:"kaynakta verilmez" },
    { ad:"Emevî Devleti", komutan:"Muaviye'nin donanması (674-677) · Mesleme b. Abdülmelik (717-718)", kuvvet:"717-718 için TDV: yaklaşık 100.000 kişilik ordu, 1800 gemi" }
  ],
  oncesi:"Brooks'a göre Araplar İstanbul'a ilk saldırıyı 669 baharında Kadıköy'den Trakya'ya geçerek yaptı, ama ciddi kuşatma kurmadılar. 673'te donanma Smyrna ve Likya'da kışladı, Rodos'a yerleşti; Konstantinos da Syrialı mimar Callinicus'un icat ettiği Rum ateşli yangın gemileri hazırladı. 674 baharında Arap filosu İstanbul önüne geldi, Kyzikos'u alıp Nisan'dan Eylül'e kadar şehre saldırdı, sonuç alamadan kışı Kyzikos'ta geçirdi. TDV'ye göre 717-718 kuşatmasından önce Müslüman akınları 712'de Amasya'yı, 713'te Yalvaç'ı almıştı.",
  akis:"Brooks, Kyzikos'taki filonun 677'ye kadar her yıl İstanbul'a saldırdığını, kayıp çok olunca çekildiğini yazar; dönüşte Pamfilya kıyısında fırtınaya yakalandı, kalanlar Kibyrrhaiot Bizans filosunca vuruldu. 678'de Mardait istilası ve bu bozgun Muaviye'yi barışı haraçla satın almaya zorladı. Diehl'e göre III. Leon'un tahta çıkmasından birkaç ay sonra Araplar karadan ve denizden İstanbul'a saldırdı (15 Ağustos 717); kuşatma bir yıl sürdü. Leon, Arap donanmasındaki Mısırlı Hıristiyan mürettebatın bir kısmını karşı tarafa çekti, Bulgarları devreye soktu, Rum ateşiyle gemileri yaktı. TDV, Mesleme'nin Eylül 715'te Dâbık'tan yola çıkıp Sardes ve Bergama'yı fethettiğini, Çanakkale Boğazı'ndan Trakya'ya geçip kuşatmayı Ağustos 716'da başlattığını yazar.",
  sonuc:"Diehl'e göre Mesleme çekildiğinde yaklaşık 150.000 kişi kaybetmişti ve filosundan fırtınada yalnız on gemi kurtuldu; Diehl, Arap fetih dalgasının doğuda bu zaferle kırıldığını yazar. TDV'ye göre halife Süleyman'ın ölümünden sonra Ömer b. Abdülazîz Ağustos 717'de kuşatmanın kaldırılmasını emretti; kuşatma sırasında Bizans'ın izniyle İstanbul'da bir mescit yapıldığı rivayet edilir. TDV'nin 'Bizans' maddesi kuşatmayı iki yıl sürmüş gösterir.",
  tartisma:"717-718 kuşatmasının tarihi kaynaklarda ayrışır: Diehl (CMH IV, s. 2) 15 Ağustos 717'de başlayıp bir yıl sürdüğünü ve Ağustos 718'de bittiğini yazar; TDV Mesleme maddesi (Hasan Kurt) Ağustos 716'da başlayıp Ağustos 717'de bittiğini, TDV Bizans maddesi ise 715'te başlayıp iki yıl sürdüğünü verir. TDV'nin kendi maddeleri de birbirini tutmuyor; taraf seçilmedi. 674-677: Brooks kuşatmanın 677'den uzun sürmediğini, 678'de Papa'ya yapılan çağrıya dayandırır.",
  kesinlik:"tartismali",
  olay:["0668-07-15","0712-01-01","0713-01-01"],
  ic_not:"R3 kronolojisinde 717-718 ve 674-677 kuşatmaları için madde yok; olay: yalnız öncül bağlar (668 Kadıköy, 712 Amasya, 713 Yalvaç). Kuşatmanın kendi günü ve yılı için TDV (716-717) ile CMH IV (717-718) çelişir; Brooks JHS 1898 okunaksız olduğundan hakem kaynak olarak kullanılamadı.",
  kaynak:"E. W. Brooks, Cambridge Medieval History II (1913), c. XIII, s. 397 (okundu) · Ch. Diehl, Cambridge Medieval History IV (1923), c. I, s. 2 (okundu) · TDV: mesleme-b-abdulmelik (Hasan Kurt, DİA 29, 2004, s. 318-319) · TDV: bizans (DİA 6, 1992)",
  gorsel:null, gorsel_kaynak:"aranmadı" }

];
