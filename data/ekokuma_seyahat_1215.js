// ============================================================================
// EK OKUMA — SEYAHAT / ANI (PİLOT, 10 kart) · UMIT 15 Aralık 2026
// ============================================================================
// Emre'nin isteği (MAC koordinatörü aktardı): gezginlerin seyahat notları ve anıları
// uygun kronoloji maddelerine bağlanır. Yeni tür kimliği: "seyahat-ani".
//
// 🔴 AD ALANI: bu dosya YALNIZ window.EKOKUMA_SEYAHAT_1215 tanımlar.
// 🔴 YÜKLEME BORCU: `EKOKUMA_TUR`da "seyahat-ani" satırı ve `_EKOKUMA_DOSYA_ADLARI`nda
//    "ekokuma_seyahat_1215" YOKTUR (js/app.js KASA'da; bu dal dokunmadı). Tanımsız tür
//    sessizce kaybolur; o güne dek kartların hepsi yayin_adayi:false.
// 🔴 yayin_adayi:false — açılışı LAB okur; okunmadan yayına girmez.
//
// YÖNTEM: birincil metin açılıp okundu (Project Gutenberg #10636/#12410 Yule-Cordier;
//   Lee 1829 + Defrémery-Sanguinetti 1854 archive.org; Seyahatname 2. ve 10. kitap
//   archive.org YKY neşri — telifli, yalnız kısa alıntı + kendi cümlelerimizle özet).
//   Her kartta GEZGİNİN ANLATIMI olgu diye yazılmadı: "…anlatır / …yazar" kipi + kesinlik:"iddia".
//   İkinci bağımsız akademik kaynak çoğu kartta OKUNAMADI (TDV 403, taranmış PDF); her kartın
//   ic_not'unda "ikinci kaynak: …" satırı bunu açıkça söyler. Hassas pasajlar (yamyamlık
//   rivayeti, Zenc akınları, cinsel/aşağılayıcı tasvir) KARTA ALINMADI.
// Gezginlerin yılları metinde yazılı değildir; atlas maddesinin günü/yılı ikincil literatürdendir.
// ============================================================================
window.EKOKUMA_SEYAHAT_1215 = [
{
  id: "seyahat-polo-kokocin-1291", tur: "seyahat-ani", yayin_adayi: false,
  baslik: "Marco Polo'nun anlatımı: Çin'den bir İlhanlı gelini ile ayrılış",
  olay: ["1291-01-01|Marco Polo, İlhanlı prensesini götürmek üzere Çin'den ayrıldı"],
  kisa: "Polo, İlhanlı Argun'a gelin gidecek 17 yaşındaki Kököçin'i götüren heyetle Çin'den denizden yola çıktığını yazar.",
  metin: "Marco Polo'ya göre İlhanlı Argun, ölen eşinin akrabası bir gelin istedi; elçiler 17 yaşında 'çok güzel' Kököçin'i seçti. Kara yolu bir kadın için çok yorucu olduğundan elçiler denizi bilen Polo ailesini yanlarına istedi ve Kubilay isteksizce izin verdi. Polo, ayrılırken gelinin ağladığını anlatır. Dikkat: bu, Polo'nun kendi anlatımıdır. Argun yolculuk sürerken öldüğünden gelin sonunda Gazan'ın eşi oldu; ayrılış yılı kaynaklarda 1291 başı mı 1292 mi diye tartışılır.",
  kesinlik: "tartismali",
  kaynak: "Birincil: Yule-Cordier, The Travels of Marco Polo (3. bs. 1903), I. kitap, giriş bölüm XVII-XVIII, gutenberg.org/cache/epub/10636/pg10636.txt (okundu). İkinci: P. Pelliot, Notes on Marco Polo I, s.409 (ayrılış 1291 başı; dsr.nii.ac.jp/toyobunko/III-2-F-c-104/V-1/page/0409.html.en, okundu).",
  ic_not: "Gün: m-007764 yalnız yıl (1291-01-01). Ayrılış 1291 (Pelliot) ↔ 1292 (yaygın) ↔ varış 1293-94 (Hammer/Yule notu): çelişki, CELISKI-DEFTERI'ne yazılmadı (ikinci kaynak tek, Cleaves HJAS 36 (1976) 181-203 okunmadı). Polo'nun anlatısında Argun hayatta imiş gibi okunur; Argun 1291'de öldü. 'Üç baron / Manzi kralının kızı' ayrıntıları teyitsiz, kartta yok."
},
{
  id: "seyahat-polo-ferlec-1292", tur: "seyahat-ani", yayin_adayi: false,
  baslik: "Polo'nun gördüğü Ferlec: Müslüman tüccarların Müslümanlaştırdığı kıyı kenti",
  olay: ["1292-01-01|Marco Polo Ferlec'te (Perlak) halkın Müslüman olduğunu yazdı (1292)"],
  kisa: "Polo, Sumatra'nın Ferlec kentinde yalnız şehirlilerin Müslüman olduğunu, tüccarların bunu sağladığını yazar.",
  metin: "Polo, Sumatra'daki sekiz krallıktan Ferlec için Müslüman tüccarların sık uğradığını ve yalnız 'şehirlilerin' Muhammed'in dinine geçtiğini söyler. İç kesimdeki halkı ise ayrı bir din ve yaşayışta gösterir. Bu satır, Güneydoğu Asya'da İslam'ın erken yayılışına dair eldeki en eski yabancı gözlemlerden biri sayılır. Yule, kronolojiye göre İslam'ın Ferlec'e ~1205'ten önce gelmiş olabileceğini not eder. Polo'nun iç bölge halkı hakkındaki sözleri duyuma dayanır; kart bunları aktarmaz.",
  kesinlik: "iddia",
  kaynak: "Yule-Cordier, Marco Polo II, III. kitap, bölüm IX 'Ferlec and Basma', gutenberg.org/cache/epub/12410/pg12410.txt (okundu). İkinci kaynak: OKUNAMADI (A. Reid 1984 taranmış görüntü; Hirosue PDF şifreli).",
  ic_not: "Hassas ve duyuma dayalı iç-bölge anlatımı kasten alınmadı. Yıl (1292) Polo metninde yazmaz, Yule kronolojisinden. Maddenin kendisi (m-007783) Polo'nun yazdığı olguyu 'Polo yazdı' diye veriyor; bu kart onu gezginin anlatımı olarak çerçeveler. İkinci bağımsız akademik kaynak borçta."
},
{
  id: "seyahat-polo-samudra-1292", tur: "seyahat-ani", yayin_adayi: false,
  baslik: "Polo Samudra'da beş ay mahsur kalıyor: muson beklerken kurulan hendek",
  olay: ["1292-01-01|Marco Polo Samudra'da (Pasai) beş ay kaldı; Ferlec Müslümanlarını ve Lambri'yi anlattı"],
  kisa: "Polo rüzgâr yüzünden Samudra'da beş ay kaldığını, adamlarının karaya hendek kazıp tahta set kurduğunu yazar.",
  metin: "Polo'nun anlatımına göre filo muson rüzgârı yüzünden Samudra krallığında beş ay beklemek zorunda kaldı. Yaklaşık iki bin kişilik grup karaya çıkıp kendini korumak için hendek ve tahta set yaptı; yerliler yiyecek getirdi. Polo ağaç özünden yapılan 'şarabı' ve hindistan cevizini tarif eder. Kuzey Yıldızı'nın artık görünmediğini de not eder. Polo bu krallığın halkından 'putperest' diye söz eder; Pasai'nin Müslüman olduğunu yazmaz. Yule'nin notuna göre Pasai'nin İslamlaşması Polo'dan hemen sonradır.",
  kesinlik: "iddia",
  kaynak: "Yule-Cordier, Marco Polo II, III. kitap, bölüm X 'Samara' ve notlar, gutenberg.org/cache/epub/12410/pg12410.txt (okundu). İkinci kaynak: OKUNAMADI.",
  ic_not: "Başlıktaki 'Pasai' Yule'nin eşlemesi (Samara=Samudra-Pasai); Polo'nun yazdığı 'Samara'. Madde başlığı (m-007785) Samudra=Pasai der; Polo'nun halkı 'putperest' diye anlatması maddenin 'Müslüman' çerçevesiyle uyuşmaz (Ferlec ile Samudra ayrı krallık): kartta ayrım korundu. 'Yamyam' korkusu anlatısı alınmadı (hassas, duyum)."
},
{
  id: "seyahat-polo-maabar-inci-1292", tur: "seyahat-ani", yayin_adayi: false,
  baslik: "Polo'nun Maabar'ı: inci avı ve kralın boynundaki 104 inci",
  olay: ["1292-01-01|Marco Polo, Çin dönüşünde Pandya ülkesine ('Maabar') uğrayıp sarayın zenginliğini ve inci ticaretini tasvir etti (Yule-Cordier çevirisi, 'The Book of Ser Marco Polo'; Nilakanta Sastri ile doğrulandı)"],
  kisa: "Polo, Pandya kıyısında nisan-mayıs inci avını ve her gün 104 dua okuyan kralın boynundaki inci-yakut dizisini anlatır.",
  metin: "Polo, Seylan ile ana kara arasındaki sığ körfezde (10-12 kulaç derinlik) nisan-mayıs aylarında dalgıçların inci çıkardığını yazar; kral avın onda birini alır, 'balık büyücüleri' de bir pay alır. Kralın boynunda 104 iri inci ve yakuttan bir dizi olduğunu, bunu her gün 104 dua için kullandığını anlatır. Yule, inci avı anlatısının 'özünde hâlâ doğru' olduğunu belirtir. Polo'nun 'halk çıplaktır' gibi genellemeleri ve büyücü anlatıları gezginin gözlemi/duyumudur, olgu diye alınmamalıdır.",
  kesinlik: "iddia",
  kaynak: "Yule-Cordier, Marco Polo II, III. kitap, bölüm XVI-XVII, gutenberg.org/cache/epub/12410/pg12410.txt (okundu; 'inci avı özünde doğru' Yule Not 2). İkinci bağımsız kaynak okunmadı (Yule notları aynı neşir, bağımsız değil); madde kaydı (m-023596) Nilakanta Sastri ile doğrulandığını belirtir, o kaynak bu turda açılmadı.",
  ic_not: "Maddenin yılı (1292) Polo metninde yazmaz. Kral, 500 eş ve ihraç yasağı ayrıntıları kartta yok (özet sınırı). 'Çıplak halk' ve 'balık büyüsü' Polo'nun çerçevesi olarak not edildi."
},
{
  id: "seyahat-ibn-battuta-kilve-1331", tur: "seyahat-ani", yayin_adayi: false,
  baslik: "İbn Battûta Kilve'de: tamamen ahşaptan, Mombasa'da bir gece",
  olay: ["1331-01-01|İbn Battûta'nın Kilve, Mombasa ve Makdişu'yu ziyareti"],
  kisa: "İbn Battûta, Mombasa'yı muz ve limon dolu bir ada, Kilve'yi ahşap evleriyle en güzel kentlerden biri olarak anlatır.",
  metin: "Makdişu'dan Doğu Afrika kıyısı boyunca denizle inen İbn Battûta, Mombasa'da yalnız bir gece kalır; adayı muz ve limon bolluğuyla, Şafiî mezhebinden dindar bir halkla anlatır. Kilve'yi 'en güzel ve en iyi kurulmuş kentlerden' sayar; evleri ahşaptandır. Sultanının cömertliği nedeniyle 'Ebü'l-Mevâhib' (bağışlar sahibi) lakabını taşıdığını, ganimetin beşte birini şer'î esaslara göre ayırdığını yazar. Zenc kavimlerine dair genellemeleri çağının Arap kategorisidir. Anlatımın yılı metinde yazılı değildir.",
  kesinlik: "iddia",
  kaynak: "Lee, The Travels of Ibn Batuta (1829), 'Zanguebar' bölümü s.57-58 (archive.org/download/b28406084/b28406084_djvu.txt, okundu); Defrémery-Sanguinetti, Voyages d'Ibn Batoutah II (1854) s.191-194 (archive.org bub_gb_VuyOecTYXpUC, okundu). İkinci kaynak: OKUNAMADI (TDV 'İbn Battûta' 403; Freeman-Grenville/Chittick bulunamadı).",
  ic_not: "Yıl (c.1331) metinden değil ikincil literatürden; TDV teyidi okunamadı. Kilve sultanının 'Zenc'e akın ve ganimet' ayrıntısı HASSAS (esirlik/şiddet bağlamı), karta alınmadı. Mombasa'da yalnız bir gece kaldığı D-S dipnotundadır."
},
{
  id: "seyahat-ibn-battuta-saray-kefe-1333", tur: "seyahat-ani", yayin_adayi: false,
  baslik: "İbn Battûta Kefe'de çan sesine şaşırıyor, Saray'da 13 cami sayıyor",
  olay: ["1333-01-01|İbn Battûta Saray'ı ve Kefe'yi gördü — hanlığın zirvesindeki şehir hayatının tanıklığı"],
  kisa: "Kefe'de Ceneviz limanını ve çan sesini, Saray'da 13 camili, çok milletli ve çok geniş bir kenti anlatır.",
  metin: "İbn Battûta Kefe'yi (Caffa) Hristiyan, çoğu Cenevizli, çok gemili bir limanı olan büyük bir kent diye anlatır. İlk kez kilise çanı duyunca korktuğunu, minareye çıkıp ezan okutturduğunu yazar. Altın Orda'nın başkenti Saray'ı 'en güzel kentlerden' sayar: bir ucundan ötesine bir günün yarısı atla gidilir, on üç büyük cami, Moğol, As, Kıpçak, Çerkes, Rus ve Rum mahalleleri vardır. Boyut ve mahalle sayıları gezginin gözlemidir; kentin gerçek ölçüsü arkeolojiyle karşılaştırılmadı.",
  kesinlik: "iddia",
  kaynak: "Defrémery-Sanguinetti II s.357-358 (Kefe), s.446-447 (Saray); Lee 1829 (archive.org b28406084, okundu). İkinci kaynak: BULUNAMADI.",
  ic_not: "Yıl (c.1333) ikincil literatürden. D-S dipnotuna göre 'Altun-Taş' etimolojisi yanlış. 'Bütün halkı kâfirdir' türü hüküm gezginin dinî çerçevesidir, kartta olgu olarak verilmedi. Saray ölçüsü abartı olabilir; arkeolojik teyit okunmadı."
},
{
  id: "seyahat-ibn-battuta-ahiler-1330", tur: "seyahat-ani", yayin_adayi: false,
  baslik: "İbn Battûta'yı şaşırtan Ahîler: yabancıya kapı açan genç kardeşlik",
  olay: ["1330-01-01|İbn Battûta Anadolu'ya gelip Ankara dahil pek çok şehirde Ahilerin hükümeti fiilen yönettiğine bizzat tanık oldu ('bu ülkede bir şehirde hükümdar yoksa Ahiler hükümeti yönetir')"],
  kisa: "İbn Battûta, Anadolu'da Ahîlerin yabancıyı ağırlama gelenek ve zaviyelerini 'dünyada eşi yok' diye anlatır.",
  metin: "İbn Battûta, Türkmen şehirlerinde 'Ahî' denen bir gençler kardeşliği bulduğunu yazar: aynı meslekten ya da yoksul gençler bir reis seçer, zaviye açar, gündüz çalışıp akşam kazançlarını misafir ağırlamaya harcarlar; misafir yoksa kendileri yemek yer, şarkı söyleyip dans eder. Antalya'da yırtık giysili bir gencin kendisini Türkçe davet etmesine şaşırır; sonra bu grubun iki yüz ipek tüccarından oluştuğunu öğrenir. 'Dünyada bunlar gibisi yoktur' sözü gezginin övgü retoriğidir.",
  kesinlik: "iddia",
  kaynak: "Lee 1829, 'Anatolia' bölümü s.68-70; D-S II s.260-262 (archive.org, okundu). İkinci: N. Çağatay, 'Fütüvvetçilikle Ahiliğin Ayrıntıları', Belleten 40/159 (1976) 423-438 (yalnız özet okundu: Ahîlik bilgisi büyük ölçüde İbn Battûta'ya dayanır). TDV 'Ahîlik' 403.",
  ic_not: "Madde (m-023797) İbn Battûta'ya 'hükümdar yoksa Ahîler hükümeti yönetir' sözünü atfeder; okunan Lee ve D-S pasajlarında (Antalya ve genel Ahî tasviri) bu cümle görülmedi, yalnız ağırlama ve düzen anlatısı okundu: atfın kaynağı doğrulanmalı (gün yok, yalnız 1330). Çağatay özeti dışında tam makale okunmadı."
},
{
  id: "seyahat-evliya-habes-1672", tur: "seyahat-ani", yayin_adayi: false,
  baslik: "Evliya Çelebi'nin Habeş Eyaleti: Sevâkin'in on iki günü",
  olay: ["1672-01-01|Evliya Çelebi'nin Habeş Eyaleti'ni gezmesi"],
  kisa: "Evliya, Sevâkin'de on iki gün kaldığını, ada kentin su sıkıntısını ve Musova, Harkova yöneticilerini anlatır.",
  metin: "Evliya Seyahatname'nin onuncu kitabında Habeş eyaletinin Sevâkin, Musova ve Harkova kıyı kentlerini anlatır. Sevâkin'de 'on iki gün' kaldığını, ada kentin 260 evli, tek minareli bir yer olduğunu, suyun karadan kayıkla taşındığını ve kaymakamın paşaya yılda 100 kese verdiğini yazar. Harkova'da güçlü yerel komutan Kara Naib'in misafiri olur. Evliya eyaletin fethini II. Selim dönemine bağlar; hakemli bir çalışma Zeyla 1520, Sevâkin 1524, eyalet 1555 verir, yani Evliya'nın tarihi tartışmalıdır.",
  kesinlik: "tartismali",
  kaynak: "Evliya Çelebi, Seyahatname X. kitap (YKY neşri, Bağdat 304 yazması), varak Y 435-441 (archive.org/details/EvliyelebiSeyahatnmesiX, okundu; telifli neşir, kısa özet). İkinci: M. Özkan, ESAM 4(2) 2023 (arama özeti, tam metin okunmadı); Çetin, Akademik İncelemeler 2015 (özet).",
  ic_not: "Fetih tarihi çelişkisi (Evliya 'Selim II/H.938' ↔ Özkan 1520-1555) CELISKI-DEFTERI adayı; ikinci kaynak tam okunmadığından satır yazılmadı, BORÇ. Evliya'nın yerli halk tasvirleri aşağılayıcı üslup taşır (cinsel/ten rengi metaforları): HASSAS, karta alınmadı. H.1083 (1672-73) metinde yazılı, ay-gün çevrilmedi."
},
{
  id: "seyahat-evliya-zeyla-1673", tur: "seyahat-ani", yayin_adayi: false,
  baslik: "Evliya Çelebi Zeyla'da bir ay: iki kapılı kale ve Portekiz gümrüğü",
  olay: ["1673-01-01|Evliya Çelebi'nin Zeyla'da bir ay kalması"],
  kisa: "Evliya Zeyla'da bir ay kaldığını; denize ve karaya açılan kapılı, 70 toplu kaleyi ve fildişi-kakule ticaretini anlatır.",
  metin: "Evliya, 'Zeyla'da safa edip kâmil bir ay' kaldığını yazar. Kenti Bahr-i Muhit kıyısında, bir kapısı denize bir kapısı karaya açılan, yedi yüz askerli ve yetmiş toplu kalesiyle anlatır; kaymakam paşaya yılda 40 kese öder. Portekiz gemilerinin gümrüğü 'silah tehdidiyle' ödediğini, Hint tüccarlarının fildişi, kakule ve misk ticareti yaptığını yazar. Seyahatnamenin bu bölümünün çoğu yerli halk hakkında aşağılayıcı ve cinsel nitelikte pasajlardır; kart yalnız kale ve ticaret anlatısını alır.",
  kesinlik: "iddia",
  kaynak: "Seyahatname X. kitap, 'Evsâf-ı şehr-i kadim Zeyla', varak Y 442a-b (archive.org/details/EvliyelebiSeyahatnmesiX, okundu; telifli neşir, kısa alıntı/özet). İkinci kaynak: OKUNAMADI (TDV 403; Çetin 2015 yalnız özet).",
  ic_not: "HASSAS pasajlar (yerli halkın cinsel/fiziksel tasviri, aşağılayıcı sıfatlar) karta alınmadı. Zeyla fetih tarihi (938/Selim II) Özkan 2023 ile çelişir (bkz. seyahat-evliya-habes-1672). 'Ateşperest' etiketi Hint (Bânyân) tüccarlara Evliya'nın yaftasıdır."
},
{
  id: "seyahat-evliya-tiflis-1647", tur: "seyahat-ani", yayin_adayi: false,
  baslik: "Evliya Çelebi anlatıyor: Kür kıyısında iki kale ve Tiflis'in sıcak suları",
  olay: ["1647-01-01|Evliya Çelebi Tiflis'i ziyaret etti"],
  kisa: "Evliya, Tiflis'i Kür üzerinde köprüyle bağlı iki kale, 70 burç ve sıcak su hamamlarıyla anlatır.",
  metin: "Seyahatname'nin ikinci kitabında Evliya, Tiflis'i Kür (Kura) nehri kıyısındaki yalçın kayalar üzerinde 'birbirine mukabil iki kale' ile anlatır; aralarında büyük bir köprü vardır. Büyük kalenin 70 burcu, hanın sarayı ve üç bin nöbetçisi olduğunu, kentte sıcak su (ılıca), şeftali ve üzüm bulunduğunu yazar. 986'daki Lala Mustafa Paşa fethini aktarır. Bölümün büyük kısmı derleme bilgidir; Evliya'nın kenti gerçekten gördüğü ayrıntılı gün/anlatı olarak doğrulanmamıştır.",
  kesinlik: "iddia",
  kaynak: "Seyahatname II. kitap, Şavşadistân/Tiflis bölümü, varak 319a-320a (archive.org/details/EvliyelebiSeyahatnmesiII, okundu; telifli neşir, özet). İkinci: Küpeli, 'Evliya Çelebi'nin İlk İran Seyahati Güzergâhı…', Türk Dünyası İncelemeleri Dergisi 11(2), s.69-98 (dergipark.org.tr/en/pub/egetdid/article/380532; yalnız özet okundu, Tiflis ayrıntısı özette yok).",
  ic_not: "Metinde ziyaret günü yazılı değil; H.1057 (1647) yalnız seyahat yılı. Gürcü köylerine ilişkin 'kefere' yargısı önyargılı dindir, karta alınmadı. 'Gezi mi, derleme mi' ayrımı belirsiz: kart 'anlatır' kipinde. Tam ikinci kaynak okunmadı (borç)."
}
];
