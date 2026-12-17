// ============================================================================
// EK OKUMA — OSMANLI ÇEKİRDEĞİ B3 (Viyana 1529 geri çekilme, Bağdat 1534 giriş, halife seçimi 1922; Gelibolu 1354, Safevî 1501, Pîrî Reis 1513, Tomanbay) (12 Aralık 2026)
// AD ALANI: yalnız window.EKOKUMA_D1_OSM_B3. index.html / js/app.js / başka dosyaya DOKUNULMADI; yükleyici satırı KASA'ya borçtur.
// KAYNAK DURUMU (12 Aralık 2026): TDV (islamansiklopedisi.org.tr) bu makineden HTTP 403 verir — TDV OKUNMADI, hiçbir olgu TDV'ye dayandırılmadı.
//   AÇILIP OKUNAN (PDF → pdftotext; indirilenler Documents\atlas-kaynaklar\d1-osmanli-b-1212\c\ altında):
//   (1) Hester D. Jenkins, Ibrahim Pasha, Grand Vizir of Suleiman the Magnificent, Columbia Univ. Studies in History, Economics and Public Law 46/2, 1911
//       (archive.org ibrahimpashagran00jenkuoft) — 1911 tarihli, Avrupa kaynaklı eski doktora monografisi;
//   (2) Remzi Kılıç, 'Bağdat'ın Osmanlı Hakimiyetine Girmesi ve Kanûnî'nin Bağdat'taki Faaliyetleri', İslam Medeniyetinde Bağdat Uluslararası Sempozyumu
//       (7-9 Kasım 2008, İstanbul) bildirisi (isamveri.org/pdfdrg/D195119/2008/2008_KILICR.pdf) — OCR bozuk harfli, olgular tutarlı yerlerden alındı;
//   (3) Zekeriya Akman, İTOBİAD 8/4 (2019), s. 2424-2440 (dergipark article-file 840572);
//   (4) İdris Yücel, 'Fransız Belgelerinde Son Halife Abdülmecid ve Türkiye'de Hilafetin Kaldırılması', Atatürk Yolu 61 (Güz 2017), s. 467-492 (dergipark 675825);
//   (5) Metin Tetik, 'Gelibolu Yarımadası'nda İlk Osmanlıların Fetih Güzergâhı ve Gelibolu'nun Fethi (1354)', Osmanlı Araştırmaları LXI (2023), s. 43-82 (osmanliarastirmalari.isam.org.tr);
//   (6) Hacer Ateş, 'Osmanlı İlerleyişi Esnasında Trakya Şehirlerinin Durumu', Güney-Doğu Avrupa Araştırmaları Dergisi 37 (2021), s. 125-156 (dergipark 1547362);
//   (7) Sebahattin Şimşir, 'Şah İsmail: Hayatı ve Şahsiyeti', ATDD 6/5 (Kış 2019), s. 74-86 (dergipark 970144);
//   (8) Aytaç Yürükçü, 'Kitab-ı Bahriye ... and Understand His World Map of 1513', Proc. Int. Cartographic Association 2 (2019), ICC 2019 Tokyo, doi 10.5194/ica-proc-2-154-2019;
//   (9) Şehnaz Biçer Özcan, İdil 8/55 (2019), s. 421-... (idildergisi.com/makale/pdf/1551265674.pdf);
//   (10) Muhammed Yusuf Akbak, 'Gölge Oyununda Varlık Tasavvuru: Sûfî Bir Bakış', Sufiyye 15 (Aralık 2023), s. 263-264 (dergipark 3395847).
// MÜKERRER ÖNLEME: ekokuma*.js grep'lendi. Zaten kartlı: hilâfet devri rivayeti 1517 (tartisma-mutevekkil-hilafet-devri-rivayeti, ekokuma_rivayet.js);
//   Ridâniye/Tomanbay'ın Kahire direnişi (savas-ridaniye-1517, tartisma-kahire-halki-ridaniye-sonrasi-1517); Irakeyn karar/gerekçe (ekokuma_d1_osm_b1_1212.js);
//   Vahdeddin'in ayrılışı (padisah2 magazin kartları, TDV'ye dayalı); saltanatın kaldırılması (sebep-sonuc-saltanat-kaldirildi-halife-kaldi-1922).
//   Aşağıdaki kartlar bunlarda OLMAYAN açılardır.
// TÜR NOTU: tur:"teknik-bilimsel" + id öneki nesne- = nesne-teknik'e taşınacak (EK-OKUMA.md ④).
// KARTSIZ / BORÇ:
//   - d) 1517-09-11 hilâfet devri rivayeti: KART YAZILMADI — zaten kartlı (tartisma-mutevekkil-hilafet-devri-rivayeti); yeni açı için kaynak aranmadı.
//   - e) Tomanbay'ın idamı (m-010656): yalnız 'gölge oyunu rivayeti' kartı yazıldı. İdamın kendisi (Hayır Bey'in tavsiyesi, 14 gün sonra, halkın önünde)
//     için akademik, açılıp okunan kaynak BULUNAMADI (aramada yalnız TDV 'tomanbay' [403, OKUNMADI], Ankara Ü. açık ders notu [akademik makale değil, kullanılmadı],
//     Vikipedi/ekşi/popüler siteler çıktı). İbn İyâs tercümesi / Şükrî-i Bitlisî Selimnâme OKUNMADI (denenmedi: metin erişimi aranmadı).
//   - a) Viyana 1529 geri çekilme: yalnız Jenkins (1911) okundu, 2 kart. DergiPark'ta 1529'un geri çekilmesini işleyen makale BULUNAMADI (aramada yalnız 1683/1532 makaleleri).
//     Yelçe, 'Between a brilliant retreat and a tragic defeat' (Brill 2021, s. 305-322) tam metin kısıtlı (Sabancı repo 'yalnız personel') — OKUNMADI.
//     Osmanlı kronikleri (Feridun Bey, Celâlzâde, Kemalpaşazâde), Emecen, Kunt OKUNMADI. Geri dönüş günü (14/15/16 Ekim) için akademik teyit YOK.
//   - b) Bağdat 1534: Kılıç (2008) tek kaynak (3 kart); ikinci bağımsız akademik kaynak bulunamadı. Kılıç'ın dayandığı kronikler (Celâlzâde, Peçevi, Nişancı Mehmed,
//     Matrakçı, Süheylî) dipnottan — OKUNMADI. Gökbilgin (Belleten 21) Eylül 1534'te bittiği için bu konuyu kapsamaz (b1 dosyası).
//   - c) Halife seçimi: Akman + Yücel okundu; Eken (1990 YL tezi), TBMM zabıtları (1960/1985) dipnottan — OKUNMADI. TDV 'abdulmecid-efendi' OKUNMADI (403).
//   - f) Şah İsmail/Tebriz 1501: Şimşir (2019) genel hayat makalesi, Osmanlı yanı Emecen'e (2003) atıfla; Emecen OKUNMADI. Şarur/Tebriz'in GÜNÜ hiçbir okunan kaynakta yok.
//   - g) Pîrî Reis: primer neşirler (İnan, McIntosh 2000, Kahle 1933) ve haritanın kendi metni OKUNMADI; yalnız Yürükçü + Özcan.
//   - h) Gelibolu 1354: Tetik + Ateş okundu (4 kart); Kantakuzenos, Gregoras, Nicol, İnalcık, Emecen dipnottan — OKUNMADI.
// ============================================================================
window.EKOKUMA_D1_OSM_B3 = [

// ── I. VİYANA KUŞATMASI 1529 (2) ───────────────────────────────────────────
{ id:"sebep-sonuc-viyana-1529-kusatmanin-kaldirilmasi", tur:"sebep-sonuc",
  baslik:"Viyana 1529: kuşatma neden kaldırıldı? Yağmur, toplar, kış ve 12 Ekim'deki toplantı",
  olay:["1529-09-27|I. Viyana Kuşatması"],
  kisa:"Jenkins'e göre ordu yağmur yüzünden kuşatma toplarını geride bırakmıştı; sadrazam 12 Ekim'de bir hücum daha isteyip ardından çekilme sözü verdi, 14 Ekim'deki hücum da geri püskürtülünce çekilme işareti verildi.",
  metin:"Jenkins'in anlatımına göre Osmanlı ordusu ağır yağmurlar yüzünden kuşatma toplarını geride bırakmış, yalnız sahra topları ve tüfekle gelmişti; surların altına kazılan lağımlar, savunmacıların karşı lağımlarıyla boşa çıktı. Sadrazam İbrahim Paşa 12 Ekim'de Rumeli beylerini toplayıp ordunun hoşnutsuzluğunu ve açlığını açıkça söyledi, bir hücum daha istedi; hücum ne sonuç verirse versin ardından geri çekilme işareti vereceğine söz verdi. Hücum geri püskürtülünce 14 Ekim'de çekilme işareti verildi. Jenkins sebepleri şöyle sıralar: kış yaklaşıyordu, erzak bu kadar uzun bir sefere yetmiyordu, ordunun morali bozulmuştu ve her yandan yardım geldiği biliniyordu.",
  kesinlik:"tartismali",
  kaynak:"OKUNAN: Hester Donaldson Jenkins, Ibrahim Pasha, Grand Vizir of Suleiman the Magnificent, Studies in History, Economics and Public Law (Columbia Univ.) cilt 46 sayı 2, New York 1911, 'Ibrahim the General' bölümü, s. ~100-102 (baskı sayfa başlıkları 101-102; PDF https://archive.org/details/ibrahimpashagran00jenkuoft). Jenkins'in dayandığı Hammer (1829), Gévay, Schimmer, Ellesmere yalnız dipnottan: OKUNMADI.",
  ic_not:"tur: sebep-sonuc. TEK ve ESKİ (1911) kaynak; Avrupa kaynaklarına (Hammer, Gévay, Schimmer, Ellesmere) dayanır, Osmanlı kronikleri değil. Karta Jenkins'in sayıları (300.000 Osmanlı, 16.000 savunmacı, 72 top) ALINMADI: kaynaksız ve sonraki akademik çalışmalarla doğrulanmadı. GÜN: Jenkins çekilme işaretini 14 Ekim verir; Atlas maddesinin gun alanı '27 Eylül – 16 Ekim 1529'; popüler sitelerde 15/16 Ekim de görüldü — akademik teyit YOK, Atlas günü bu kartla değiştirilmez. 'Kuşatma toplarını geride bıraktı' ifadesi Jenkins'te var; hangi şehirde bırakıldığını söylemez. Okunmadı: Yelçe (Brill 2021, erişim kısıtlı), Emecen, Feridun Bey/Celâlzâde, TDV (403). Çift teyit YOK → kesinlik tartismali.",
  yayin_adayi:false },

{ id:"tartisma-viyana-1529-ibrahim-pasha-rusvet-iddiasi", tur:"tartisma",
  baslik:"1529: İbrahim Paşa elçilerin altınıyla kuşatmayı mı kaldırttı?",
  olay:["1529-09-27|I. Viyana Kuşatması"],
  kisa:"Dönemin bazı Avrupalı tarihçileri sadrazamın elçilerin altınına karşılık kuşatmayı kaldırdığını yazmıştı; Jenkins bunu belgesiz bulup reddeder.",
  metin:"Jenkins'e göre dönemin Avrupalı tarihçileri İbrahim Paşa'nın elçilerin altınıyla satın alınıp Viyana kuşatmasını kaldırdığını ileri sürmüştü. Jenkins, Habsburg-Osmanlı yazışmalarını toplayan Gévay derlemesinde İbrahim'in Avusturyalılarla gizli ilişkisini gösteren bir mektubun bulunmadığını, başka hiçbir derlemede ya da Avusturyalıların kendi yazılarında da anılmadığını söyler. Tersine, Ferdinand'ın 1535-36 tarihli mektupları İbrahim'in barışı koruma çabalarına teşekkür eder. Jenkins ayrıca İbrahim'in sultandan aldığı serveti Habsburg'un verebileceğiyle kıyaslar ve iddiayı 'çok yetersiz veriye' dayandığı için reddeder.",
  kesinlik:"iddia",
  kaynak:"OKUNAN: Jenkins, Ibrahim Pasha, Grand Vizir of Suleiman the Magnificent, Columbia Univ. Studies 46/2, 1911, s. ~86-87 (gifts/bribes bölümü) ve sonuç bölümü ('Was he a traitor or not?'). Baudier, Gévay, Brosch Jenkins'in dipnotlarından: OKUNMADI.",
  ic_not:"tur: tartisma. Karttaki 'iddia' Avrupalı çağdaş tarihçilerin iddiasıdır; ret Jenkins'indir (1911, tek kaynak, kendi 'belge bulunamadı' argümanı). Osmanlı tarafından bir karşı tanıklık okunmadı. Kaynağı sayfa numarasıyla tam sınanamadı: PDF'te sayfa başlıkları 86 ve [192]/[207] baskı numaraları karışık — sayfa 'yaklaşık' verildi.",
  yayin_adayi:false },

// ── BAĞDAT 1534 (3) ────────────────────────────────────────────────────────
{ id:"savas-hikayesi-irakeyn-1534-tebrizden-bagdada-kar-ve-top", tur:"savas-hikayesi",
  baslik:"Tebriz'den Bağdat'a: kaçan şah, kar ve toprağa gömülen toplar",
  olay:["1534-11-28|Bağdat'ın fethi — Irakeyn Seferi"],
  kisa:"Şah Tahmasb temas vermeden çekilirken Osmanlı ordusu kar ve soğukla yıprandı; Kılıç'a göre 10 Kasım 1534'te yüz kadar büyük top gömüldü ve ordu doğrudan Bağdat'a yöneldi.",
  metin:"Kılıç'a göre Şah Tahmasb, geçmişten ders alıp yiyecek, içecek ve yakacak bırakmadan çekilerek ve temas vermeyerek Osmanlı ordusunu yıpratma taktiğini sefer boyunca sürdürdü. Sultaniye'de kar ve soğuk başlamış, Ebher yakınında çıkan telaşta askerler baskın var sanıp birbirine girmişti. Ekim'in son haftasında padişah şahı kovalamaktan vazgeçip kışı Bağdat'ta geçirmeye, yazın şahla yeniden savaşmaya karar verdi. Kılıç, 10 Kasım 1534'te yüz kadar büyük topun kundaklarının yakılıp toprağa gömüldüğünü; 19 Kasım'da Şimran'da (Dokuz Ölüm Nehri) 'belki binlerce' insan ve hayvanın boğulduğunu yazar.",
  kesinlik:"tartismali",
  kaynak:"OKUNAN: Remzi Kılıç, 'Bağdat'ın Osmanlı Hakimiyetine Girmesi ve Kanûnî'nin Bağdat'taki Faaliyetleri', İslam Medeniyetinde Bağdat (Medinetü's-Selam) Uluslararası Sempozyumu, 7-9 Kasım 2008, İstanbul, s. ~586-590 (https://isamveri.org/pdfdrg/D195119/2008/2008_KILICR.pdf; OCR bozuk harfli). Kılıç'ın dayandığı Peçevi, Nişancı Mehmed, Matrakçı Nasuh, Solakzâde, Kırzıoğlu dipnottan: OKUNMADI.",
  ic_not:"tur: savas-hikayesi. TEK ikincil kaynak; 'binlerce' sayısı yazarın kendi hedgesidir ('belki'), karta aynen öyle girdi. Mevcut b1 kartları sefer KARARINI (Bağdat mı Tebriz mi, şaha şah gerek) işler; bu kart Tebriz sonrası yolculuğu işler. Okunmadı: Matrakçı Beyân-ı Menâzil (Yurdaydın neşri), Peçevi. Çift teyit YOK.",
  yayin_adayi:false },

{ id:"sebep-sonuc-bagdat-1534-kansiz-teslim", tur:"sebep-sonuc",
  baslik:"Bağdat'ın düşüşü: vali şehri boşalttı, anahtarlar 29 Kasım'da padişaha verildi",
  olay:["1534-11-28|Bağdat'ın fethi — Irakeyn Seferi"],
  kisa:"Kılıç'a göre Bağdat Beylerbeyi Tekelü Mehmed Han 16 Kasım 1534'te teslime hazır olduklarını bildirip şehri direnmeden boşalttı; İbrahim Paşa 28 Kasım'da girdi, anahtarlar 29'unda, padişah 30'unda ulaştı.",
  metin:"Kılıç'a göre Kanunî 16 Kasım 1534'te Kasr-ı Şîrîn'i geçip Hanikin konağına geldiğinde, Bağdat Beylerbeyi Tekelü Mehmed Han'ın adamı Hoca Hüseyin gelip şehrin teslime hazır olduğunu bildirdi. Vali, şahtan aldığı emirle hiç direnmeden ailesi ve eşyasıyla gemilerle çıkıp Basra ve Dizful yoluyla Şiraz'a gitti. Yağma ve tahribi önlemek için 22 Kasım'da öncü kuvvetle gönderilen İbrahim Paşa 28 Kasım'da şehre kansız ve valisiz girdi; kale burçlarına Osmanlı bayrakları çekildi. Emîr-i âlem Câfer Bey anahtarları 29 Kasım'da padişaha verdi. Kanunî 30 Kasım'da büyük törenle şehre girdi, 7 Aralık'ta ordugâhtan şehre taşınıp kışlamaya başladı.",
  kesinlik:"kesin",
  kaynak:"OKUNAN: Remzi Kılıç, 'Bağdat'ın Osmanlı Hakimiyetine Girmesi ve Kanûnî'nin Bağdat'taki Faaliyetleri', İslam Medeniyetinde Bağdat Uluslararası Sempozyumu (7-9 Kasım 2008), s. ~589-594, 'Kanûnî'nin Bağdat'taki Faaliyetleri (30 Kasım 1534 - 1 Nisan 1535)' bölümü (https://isamveri.org/pdfdrg/D195119/2008/2008_KILICR.pdf). Dipnottaki Celâlzâde Tabakâtü'l-memâlik, Peçevi, Danişmend Kronoloji, Gökbilgin İA 'Süleyman I' OKUNMADI.",
  ic_not:"tur: sebep-sonuc. TEK ikincil kaynak (OCR bozuk); aynı dipnot kümesi (Celâlzâde, Peçevi, Danişmend) tarih tutarlılığını destekler ama okunmadı → çift teyit YOK. GÜN FARKI: Atlas maddesi m-010947 t=1534-12-04, gun='Aralık 1534 başı'; Kılıç'ta öncü girişi 28 Kasım, anahtarlar 29 Kasım, padişahın girişi 30 Kasım, şehre taşınma 7 Aralık — hiçbiri 4 Aralık değil. Madde gününün hangi olaya bağlandığı BORÇ (Değişmez 2 çevresinde ±30 gün içinde kalıyor; taşıma kararı KASA'nın). Çelişki: Kılıç, 'iki gün içinde' vali çıkışını anlatır ama gün vermez; 22 Kasım öncü gönderimi tarihi Celâlzâde'ye dayanır (dipnot 32), okunmadı.",
  yayin_adayi:false },

{ id:"sebep-sonuc-bagdat-1534-ebu-hanife-turbesi-ilk-is", tur:"sebep-sonuc",
  baslik:"Bağdat'a girmeden Ebû Hanîfe'nin kabrine: Kanunî'nin ilk adımları",
  olay:["1534-11-28|Bağdat'ın fethi — Irakeyn Seferi"],
  kisa:"Kılıç'a göre Kanunî Bağdat'a girmeden önce İmâm-ı Âzam'ın kabrini ziyaret edip türbe yaptırdı, sonra Mûsâ Kâzım ve Abdülkadir Geylânî türbelerini onarttı; yazar bunu Sünnî ve Şiî halkı memnun eden bir adım sayar.",
  metin:"Kılıç'a göre padişah Bağdat'a girmeden önce, orduyu şehre sokmadan, askerin tümüyle İmâm-ı Âzam Ebû Hanîfe'nin mezarını ziyaret edip dua etti; kabri buldurup çini ile süslü bir türbe ve cami yapılmasını emretti. Sonra İmam Mûsâ Kâzım ve Abdülkadir Geylânî türbelerini ziyaret edip kubbe ve onarımlarını yaptırdı; sonraki aylarda Kûfe, Kerbelâ ve Necef'teki Ehl-i Beyt makamlarını da ziyaret edip onarttı. Kılıç bu adımların hem Sünnî hem Şiî halkı memnun ettiğini, şehrin yağma ve talanını önlediğini yazar; bu değerlendirme yazarın yorumudur.",
  kesinlik:"kesin",
  kaynak:"OKUNAN: Remzi Kılıç, 'Bağdat'ın Osmanlı Hakimiyetine Girmesi ve Kanûnî'nin Bağdat'taki Faaliyetleri', İslam Medeniyetinde Bağdat Uluslararası Sempozyumu (7-9 Kasım 2008), s. ~590-594 (https://isamveri.org/pdfdrg/D195119/2008/2008_KILICR.pdf). Dipnottaki Âlî Künhü'l-ahbâr, Karaçelebizâde, Solakzâde OKUNMADI.",
  ic_not:"tur: sebep-sonuc. Tek ikincil kaynak; olguların (ziyaret, türbe emri) yanında 'iki mezhebi memnun bırakma' yazarın yorumudur ve metinde öyle belirtildi. Kerbelâ/Necef ziyaretinin tarihi (Aralık 1534 mi, 1535 baharı mı) kaynakta ayrılmamış. Çift teyit YOK.",
  yayin_adayi:false },

// ── HALİFE SEÇİMİ 1922 (3) ─────────────────────────────────────────────────
{ id:"sebep-sonuc-halife-secimi-1922-bos-makam-senet-ve-fetva", tur:"sebep-sonuc",
  baslik:"Vahdeddin gidince makam 'boş' sayıldı: Refet Paşa'nın aldığı senet ve Vehbi Efendi'nin fetvası",
  olay:["1922-11-17|VI. Mehmed Vahdeddin'in İstanbul'dan ayrılışı ve Abdülmecid Efendi'nin halife seçilmesi"],
  kisa:"Akman'a göre Vahdeddin 17 Kasım 1922'de İngiliz zırhlısıyla ayrılınca meclis, seçimden önce Abdülmecid Efendi'den meclis kararlarına uyacağına dair imzalı senet alınmış olarak, Şer'iye Vekili'nin fetvasıyla makamı boşalmış saydı.",
  metin:"Akman'a göre Vahdeddin 17 Kasım 1922'de İngiliz zırhlısıyla İstanbul'dan ayrıldı. Refet Paşa durumu Ankara'ya bildirdi ve halife adayı Abdülmecid Efendi'den, meclisin kararlarına uyacağına dair imzalı senedi aldı. TBMM 18 Kasım'da gizli celsede toplandı; Rauf Bey ülkede halife bulunmadığını, seçimi geciktirmenin yeni sorunlar doğurabileceğini söyledi. Şer'iye Vekili Vehbi Efendi, İngilizlere sığınan Vahdeddin'in halifeliğinin fiilen bittiğini bildiren bir fetva hazırladı; bazı vekillerin isteğiyle fetvaya Vahdeddin'in hâl edildiği ibaresi eklendi. Mustafa Kemal, geçmişte memleketi yıkmak için çok fetva verildiğini, bu yüzden fetvaların meclis oyuna sunulması gerektiğini söyledi; fetva açık oturumda oybirliğiyle kabul edildi.",
  kesinlik:"kesin",
  kaynak:"OKUNAN: Zekeriya Akman, 'Abdülmecid Efendi'nin Hayatı ve Halife Seçilmesinde Türkiye Büyük Millet Meclisinde Yaşanan Tartışmalar', İnsan ve Toplum Bilimleri Araştırmaları Dergisi (İTOBİAD) 8/4 (2019), s. 2426-2436 (https://dergipark.org.tr/en/pub/itobiad/article/599202). Akman'ın dayandığı TBMM Zabıt Ceridesi (1960, 1985), Satan (2016), Eken (1990 YL tezi) dipnottan: OKUNMADI.",
  ic_not:"tur: sebep-sonuc. Mevcut kartlar (padisah2: Vahdeddin'in ayrılışı, TDV'ye dayalı; saltanatın kaldırılması) ayrılışı ve saltanatı işler; bu kart meclisin boşluğu nasıl hukuken kapattığını (senet, fetva) işler. Akman'ın 18 Kasım gizli celse / ertesi sabah açık oturum sırası ve oybirliği ile fetva kabulü açık oturum için yazılıdır. Atlas maddesi gun='17-19 Kasım 1922', t=1922-11-17 (ayrılış). Seçim günü kaynaklarda 18 (gizli oturum) / 19 Kasım (açık oturum) ayrışır; TDV 19 Kasım diyor (arama özeti — TDV OKUNMADI, 403). Çift teyit: Vahdeddin'in 17 Kasım'da ayrılması yalnız Akman'da (Yücel'de bulunamadı).",
  yayin_adayi:false },

{ id:"tartisma-halife-secimi-1922-istanbulda-mi-ankarada-mi", tur:"tartisma",
  baslik:"1922: Yeni halife İstanbul'da mı kalsın, Ankara'ya mı getirilsin?",
  olay:["1922-11-17|VI. Mehmed Vahdeddin'in İstanbul'dan ayrılışı ve Abdülmecid Efendi'nin halife seçilmesi"],
  kisa:"Akman'ın aktardığı meclis tartışmasında bazı vekiller seçilecek halifenin İstanbul'da İngiliz etkisinde kalacağını söyledi; Mustafa Kemal ise makamı şimdilik İstanbul'da bırakmaktan yana oldu ve yetki sınırlarını sonraya bıraktı.",
  metin:"Akman'a göre bazı vekiller işgal altındaki İstanbul'da kalacak bir halifenin İngilizlerin etkisinde kalacağını ve esir halifeye biatın caiz olamayacağını savundu; halifenin Ankara'ya getirilmesini isteyen takrirler verildi. Karşı görüş, halifeyi İstanbul'dan çıkarmanın ileride barış görüşmelerinde meclisin İstanbul'a önem vermediği izlenimini vereceğiydi. Mustafa Kemal, hilafet makamını kurtarmanın Türkiye'nin görevi olduğunu, makamı bugünkü şartlarda başka yere nakletmenin doğru olmayacağını söyledi; halifenin nerede kalacağı ve yetkisinin sınırlarının sonra tartışılmasını istedi. Mustafa Kemal ayrıca meclisin Türk milleti adına karar verdiğini ve kararının bütün İslam âlemini bağlamayacağını belirtti.",
  kesinlik:"kesin",
  kaynak:"OKUNAN: Zekeriya Akman, İTOBİAD 8/4 (2019), s. 2431-2435 (https://dergipark.org.tr/en/pub/itobiad/article/599202; TBMM 1985 zabıtlarına dayanır, zabıt OKUNMADI).",
  ic_not:"tur: tartisma. Tartışmanın varlığı kesindir (zabıt anlatımı); karttaki yorumlar vekillere ve Mustafa Kemal'e atfedilmiştir. Akman'ın kendi değerlendirmesi: meclis kendini 'hilafet makamının üstünde gördü' ve 'tek yetkili makam' saydı — bu karta yorum olarak alınmadı. Yetkilerin ayrıntılı dökümü okunan iki makalede YOK (konu 'sonra tartışılsın' denip bırakıldı); 'yetkiler' için bulunamadı. Çift teyit YOK.",
  yayin_adayi:false },

{ id:"sebep-sonuc-halife-secimi-1922-oylama-148-oy", tur:"sebep-sonuc",
  baslik:"Halife seçimi: iki oturum, 148 oy ve sayıları tutmayan oy dökümü",
  olay:["1922-11-17|VI. Mehmed Vahdeddin'in İstanbul'dan ayrılışı ve Abdülmecid Efendi'nin halife seçilmesi"],
  kisa:"Abdülmecid Efendi 148 oyla seçildi; iki makale 148 üzerinde birleşir, ama öteki adayların oy sayıları ve toplam katılım bakımından ayrışır.",
  metin:"Akman'a göre gizli celsedeki oylamada Abdülmecid Efendi 'büyük bir çoğunlukla' seçildi; oturum gizli olduğu için ertesi sabah, gazeteci ve memurların da alındığı açık oturum yapıldı ve gizli oylamaya geçildi: 162 kişinin katıldığı oylamada 148 oy Abdülmecid Efendi'ye, 42 oy Abdürrahim Efendi'ye, 3 oy Selim Efendi'ye çıktı, dokuz kişi çekimser kaldı. Yücel, Fransız temsilcisi Pelle'in 19 Kasım 1922 telgrafına dayanarak, Abdülmecid'in 148 oyla seçildiğini, Selim'in 3 ve Abdürrahim'in 2 oy aldığını yazar. Yücel'e göre Abdülmecid 24 Kasım sabahı Ankara'dan gelen TBMM temsilcileriyle Topkapı Sarayı'ndaki Hırka-i Şerif Dairesi'nde biat töreniyle fiilen halife oldu.",
  kesinlik:"tartismali",
  kaynak:"OKUNAN: (1) Zekeriya Akman, İTOBİAD 8/4 (2019), s. 2435-2436 (https://dergipark.org.tr/en/pub/itobiad/article/599202). (2) İdris Yücel, 'Fransız Belgelerinde Son Halife Abdülmecid ve Türkiye'de Hilafetin Kaldırılması', Atatürk Yolu 61 (Güz 2017), s. 472-473, dipnot 17 ve 'biat' paragrafı (https://dergipark.org.tr/en/download/article-file/675825). Pelle telgrafı (MAÉ, Levant 1918-1940, Turquie, c. 110, No 17, 19 Kasım 1922) ve TBMM zabıtları dipnottan: OKUNMADI.",
  ic_not:"tur: sebep-sonuc. ÇELİŞKİ (iki kaynak): Akman — 162 katılım; 148 + 42 + 3 + 9 = 202, yani Akman'ın kendi sayıları toplamda 162'ye uymaz; Yücel — Abdürrahim 2, Selim 3 oy, 'toplam 148'. 148 oyu iki kaynak da verir (Yücel Fransız diplomatik telgrafına, Akman TBMM zabıtlarına dayanır; ikisi birbirinden bağımsız görünüyor) → 148 için çift teyit; öteki sayılar kartta çelişkisiyle verildi. Gün: Akman 'ertesi sabah açık oturum' (19 Kasım), Yücel 19 Kasım telgrafı (oy 'önceki akşam' yapılmış) — seçimin gün-ayrıntısı Atlas'ın '17-19 Kasım' aralığıyla uyumludur. Okunmadı: Eken (1990), TBMM zabıtları, TDV (403).",
  yayin_adayi:false },

// ── ŞAH İSMAİL'İN TEBRİZ'İ ALMASI 1501 — OSMANLI BAĞLAMI (1) ───────────────
{ id:"tartisma-safevi-1501-osmanli-kronikleri-ve-yoneticiler", tur:"tartisma",
  baslik:"Osmanlı Şah İsmail'in çıkışını nasıl gördü? Kronikçiler zorlandı, yöneticiler önlem aldı",
  olay:["1501-07-01|Şah İsmail'in Tebriz'i alması: Safevî Devleti'nin kuruluşu"],
  kisa:"Şimşir'in Emecen'den aktardığına göre çağdaş Osmanlı kronikleri yeni Safevî devletini anlamakta ve aktarmakta zorlandı; yöneticiler ise Anadolu ile bağlantıyı kesmeye yönelik sert önlemler aldı.",
  metin:"Şimşir'e göre Safevî Devleti, 1501 yazında Şerur'da Akkoyunlu Elvend Mirza'nın yenilmesi ve Tebriz'in alınmasıyla kuruldu; İsmail Tebriz'de şah olup Şiîliği resmî mezhep ilan etti. Emecen'e dayanan aktarıma göre Osmanlı ile sınırdaş olan bu yeni devletin dinî-siyasî misyonunu dönemin çağdaş Osmanlı kronikleri muhtemelen anlamakta ve aktarmakta zorlandı. Örnek olarak II. Bayezid'in emriyle yazılan Kemalpaşazâde tarihinin ilk versiyonu gösterilir: sonradan sert fetvalar ve Şiîliğe karşı risale yazacak olan Kemalpaşazâde, meseleyi katı dinî çekişme diliyle değil yumuşak ifadelerle aktarır. Aynı aktarıma göre Osmanlı yöneticileri ise İsmail'in çıkışını yakından izleyip Anadolu ile irtibatı kesmeye yönelik radikal tedbirler aldı ve bunda başarılı oldu.",
  kesinlik:"tartismali",
  kaynak:"OKUNAN: Sebahattin Şimşir, 'Şah İsmail: Hayatı ve Şahsiyeti', ATDD (Yaqub Mahmudov 80. Yıl Armağan Sayısı) 6/5 (Kış 2019), s. 79-80 (https://dergipark.org.tr/en/download/article-file/970144). Emecen, 'Osmanlı Devleti'nin Şark Meselesi'nin Ortaya Çıkışı', Tarihten Günümüze Türk-İran İlişkileri Sempozyumu (Ankara 2003), s. 34, 42 ve Ocak, Kalenderîler (1999), s. 122 yalnız Şimşir'in dipnotundan: OKUNMADI. TDV 'Şah İsmail' (Gündüz) OKUNMADI (403).",
  ic_not:"tur: tartisma. Karttaki Osmanlı yargısı Şimşir'in Emecen'den aktarımıdır; Emecen'in orijinali okunmadı, ifade 'muhtemelen' kipiyle taşındı. TARİH: Şimşir Şerur'u 'Temmuz-Ağustos 1501' verir (metinde '15015' basım hatası), dipnotta Gündüz'ün (TDV) 1502'yi verdiğini kaydeder; Atlas t=1501-07-01, gun='1501 yazı' (ay-düzeyi, gün kaynağı yok). Şarur/Tebriz'in GÜNÜ okunan kaynakta YOK; Atlas günü bu kartla doğrulanmadı. Şimşir'in makalesi genel hayat özetidir (dergi adı PDF'te yalnız 'ATDD' kısaltmasıyla, tam adı doğrulanmadı). Çift teyit YOK.",
  yayin_adayi:false },

// ── PÎRÎ REİS 1513 (2) ─────────────────────────────────────────────────────
{ id:"nesne-pirireis-1513-dunya-haritasi", tur:"nesne-teknik",
  baslik:"Pîrî Reis'in 1513 haritası: ceylan derisi üzerine, Gelibolu'da çizilmiş bir parça",
  olay:["1513-01-01|Pîrî Reis, günümüze ulaşan en eski dünya haritasını çizdi"],
  kisa:"Haritanın kendi notuna göre Pîrî Reis onu Gelibolu'da çizdi; elimizdeki yalnız bir parçadır, 1929'da Topkapı Sarayı'nda bulundu ve 1517'de Mısır'ın alınmasından sonra Yavuz'a sunuldu.",
  metin:"Yürükçü'nün aktardığı nota göre harita, Kemal Reis'in yeğeni Pîrî'nin elinden Gelibolu'da 9 Mart-7 Nisan 1513 arasında çizildi; ceylan derisine renkli yapılmıştır. Eldeki, doğu yanındaki notların ortadan kesilmiş olmasından anlaşıldığı gibi bütün haritanın yalnız bir parçasıdır. Özcan parçanın parşömen üzerinde ve 90x60 cm olduğunu, güneybatı Avrupa, kuzeybatı Afrika ile güneydoğu ve orta Amerika kıyılarını gösterdiğini, dağların kabartma, nehirlerin kalın çizgi, taşlık yerlerin siyah, kumluk ve sığlıkların kırmızı noktalarla gösterildiğini yazar. İki makale de parçanın 1929'da Topkapı Sarayı'nda Müze Müdürü Halil Ethem Eldem tarafından bulunduğunu; Özcan ve Yürükçü haritanın 1517'de Mısır'ın alınmasından sonra Yavuz Selim'e sunulduğunu belirtir.",
  kesinlik:"kesin",
  kaynak:"OKUNAN: (1) Aytaç Yürükçü, 'Kitab-ı Bahriye (Book of Navigation), Commemoration of the Pîrî Reis and Understand His World Map of 1513', Proceedings of the International Cartographic Association 2 (2019), 29th ICC Tokyo, bölüm 4.1-4.2 ve dipnot 2 (https://uefconnect.uef.fi/wp-content/uploads/2022/04/Kitab_i_Bahriye_Book_of_Navigation_Piri_Reis_2019.pdf; doi 10.5194/ica-proc-2-154-2019; özet-tabanlı tek-kör hakemli bildiri). (2) Şehnaz Biçer Özcan, 'Türk Amirali Pîrî Reis'in Dünya Haritasındaki (1528) Desenin Analizi', idil 8/55 (2019), 'Piri Reis'in Dünya Haritası ve Deseni' bölümü (https://www.idildergisi.com/makale/pdf/1551265674.pdf; DOI 10.7816/idil-08-55-16). İnan (1954/1983), Tekeli (1985), Bayat (1998), McIntosh (2000), Kahle (1933) yalnız dipnottan: OKUNMADI.",
  ic_not:"tur: teknik-bilimsel → nesne-teknik'e taşınacak. 1929'da bulunuş ve 1517'de sunuş İKİ makalede de var (Yürükçü; Özcan, Bayat/İnan'a dayanarak) → çift teyit; ancak ikisi de ikincil/özet düzeyde, birinin yazarı doktora öğrencisi (bildiri), öbürü güzel sanatlar/desen makalesi — haritacılık tarihinde birincil uzman kaynak (İnan, McIntosh) okunmadı. ÇELİŞKİ/TUZAK: Özcan makalesinin başlığı '1528 haritası' der ama metinde 1513 haritasını '1517 tarihli dünya haritası' diye adlandırır (resim altı yazıları da) — 1517 harita tarihi değil sunuş tarihidir; karta yalnız sunuş olarak alındı. GÜN: '9 Mart-7 Nisan 1513' Yürükçü'nün Deniz Kuvvetleri 2014 yayınından aktardığı çevirinin ('Muharrem 919') karşılığıdır; hicrî-miladî çevrimi doğrulanmadı, Atlas t'sine (1513-01-01, yıl hassasiyeti) uygulanmadı — madde günü 1513-03-09..04-07 aralığına çekilebilir mi: KASA/Değişmez 2 kararı BORÇ. Ceylan derisi (Yürükçü) / parşömen (Özcan) uyumludur.",
  yayin_adayi:false },

{ id:"tartisma-pirireis-1513-kolomb-haritasi-notu", tur:"tartisma",
  baslik:"Pîrî Reis, Kolomb'un haritasını gerçekten kullandı mı? Haritanın kendi notu",
  olay:["1513-01-01|Pîrî Reis, günümüze ulaşan en eski dünya haritasını çizdi"],
  kisa:"Haritadaki nota göre Pîrî Reis Amerika kıyılarını Kolomb'un haritasından yararlanarak çizdi; Kolomb'un haritası günümüzde yoktur, bu yüzden iddia doğrudan sınanamaz.",
  metin:"Yürükçü'nün aktardığı nota göre Pîrî Reis, Antilya kıyıları ve adaları için Kolomb'un haritasından yararlandığını yazar; notta Kemal Reis'in elinde esir bir İspanyol'un Kolomb'la bu topraklara üç kez gittiğini anlattığı ve Kolomb'un önce bir kitaptan batıda kıyılar ve adalar bulunduğunu öğrendiği, Ceneviz beylerinden destek göremeyip İspanya kralından iki gemi aldığı anlatılır. Özcan, kullanılan haritanın Kolomb'un 1498'de çizip İspanya'ya gönderdiği harita olduğunun 'sanıldığını' ve bu haritanın günümüzde mevcut olmadığını yazar; bu yüzden Pîrî Reis'in parçasının önemi artar. Yürükçü, Kolomb'un kayıp 1498 haritasını Pîrî Reis'in parçasında arayan Kahle'nin 1933 tarihli kitabını anar.",
  kesinlik:"iddia",
  kaynak:"OKUNAN: (1) Aytaç Yürükçü, ICA Proceedings 2 (2019), bölüm 4.1-4.2 ve Şekil 1 alt yazısı (https://uefconnect.uef.fi/wp-content/uploads/2022/04/Kitab_i_Bahriye_Book_of_Navigation_Piri_Reis_2019.pdf). (2) Şehnaz Biçer Özcan, idil 8/55 (2019), 'Piri Reis'in Dünya Haritası ve Deseni' öncesi paragraf (https://www.idildergisi.com/makale/pdf/1551265674.pdf). Haritanın orijinal notu, Kahle (1933), Tekeli (1985) OKUNMADI.",
  ic_not:"tur: tartisma. Kart 'Kolomb haritası' iddiasının Pîrî Reis'in KENDİ notundan geldiğini söyler; bağımsız teyit (Kolomb'un haritasının varlığı) YOK ve harita kayıptır, bu yüzden 'iddia'. İspanyol esirin anlattığı yolculuk ayrıntıları (Kolomb'un kitabı, Ceneviz reddi) notun anlatımıdır, tarihî olgu olarak verilmedi. Yürükçü bu nota 'Kolomb'un haritasından yararlanıldı' derken doğrudan alıntı yapar; çeviri Deniz Kuvvetleri 2014 yayınına aittir, yayın okunmadı. Çift teyit (iki makalenin aynı iddiayı aktarması) ≠ bağımsız teyit: ikisi de nota/Tekeli'ye dayanır.",
  yayin_adayi:false },

// ── GELİBOLU'NUN ALINIŞI 1354 (4) ──────────────────────────────────────────
{ id:"sebep-sonuc-gelibolu-1354-deprem-surlari-yikti", tur:"sebep-sonuc",
  baslik:"Gelibolu'nun surlarını yıkan deprem ve Süleyman Paşa'nın karşıya geçişi",
  olay:["1354-03-02|Gelibolu'nun alınışı — Rumeli'de kalıcı köprübaşı"],
  kisa:"1-2 Mart 1354'te Trakya kıyılarını vuran deprem Gelibolu'ya ve surlarına ağır zarar verdi; Süleyman Paşa o sırada Anadolu yakasındaydı ve hemen karşıya geçti.",
  metin:"Tetik'in aktardığı Bizans kaynaklarına göre 1-2 Mart 1354'te Eceabat'tan Tekirdağ'a kadar Trakya kıyılarını yıkıntıya çeviren büyük bir deprem oldu; Gelibolu Yarımadası'nda surlar yarıldı, evler çöktü, Gelibolu ağır hasar gördü. Süleyman Paşa o sırada Biga'daydı (Ateş'e göre Karabiga'da) ve hemen Trakya'ya geçti. Ateş'e göre depremle yıkılan surlar kenti savunmasız bırakmış, Osmanlılar kısa sürede şehre hâkim olmuştu. Tetik, depremden birkaç gün sonra Boğaz'dan geçen Selanik piskoposu Grigorios Palamas'ın anılarında Gelibolu'nun depremden çok kısa süre sonra ele geçirildiğine dikkat çektiğini yazar. Tetik ise kentin ağır hasara rağmen hâlâ güçlü tahkimata sahip olduğunu, tekfurun ancak bütün yarımada ele geçirildikten sonra teslim olduğunu yazar.",
  kesinlik:"tartismali",
  kaynak:"OKUNAN: (1) Metin Tetik, 'Gelibolu Yarımadası'nda İlk Osmanlıların Fetih Güzergâhı ve Gelibolu'nun Fethi (1354)', Osmanlı Araştırmaları / The Journal of Ottoman Studies LXI (2023), s. 47-49 ve 70-71 (https://osmanliarastirmalari.isam.org.tr/dergi/article/download/2/1121/3354). (2) Hacer Ateş, 'Osmanlı İlerleyişi Esnasında Trakya Şehirlerinin Durumu Hakkında Bir Değerlendirme', Güney-Doğu Avrupa Araştırmaları Dergisi 37 (2021), s. 140-142 ve dipnot 82-88 (https://dergipark.org.tr/tr/download/article-file/1547362). Kantakuzenos, Gregoras, Nicol, Ozansoy dipnottan: OKUNMADI.",
  ic_not:"tur: sebep-sonuc. ÇİFT TEYİT: iki bağımsız akademik makale (Tetik 2023 ve Ateş 2021) 1-2 Mart 1354 depremini ve Süleyman Paşa'nın karşıya geçişini birlikte verir. GÜN: Atlas t=1354-03-02 DEPREM GÜNÜDÜR, alınışın günü değil; Tetik/Ateş Gelibolu'nun düştüğü günü vermez ('depremden kısa süre sonra'). Ateş dipnot 82: bazı Bizans kaynaklarına göre deprem 1 Mart'ta 19:30'da, bir başka bilgiye göre 1 Mart gecesi 02:00 sularında — 'gece 1-2 Mart' bu yüzden iki gün yazılır. Yer farkı: Tetik 'Biga', Ateş 'Pegai (Karabiga)' (Nicol'a dayanır) — ikisi de Anadolu yakası, ayrım karta alındı. Tetik'in dipnotu: Neşrî Süleyman Paşa'nın ölümünü Gelibolu fethinden önceye koyar; İnalcık 1357 der (genel kabul). || 18.12 MAC bağımsız tam metin sınaması (Tetik + Ateş): surların yıkılıp kentin hemen alınması yalnız Ateş; Tetik'in ayrışan görüşü eklendi, kesinlik tartismali; açıldı.",
  yayin_adayi:true },

{ id:"tartisma-gelibolu-1354-abluka-mi-deprem-mi", tur:"tartisma",
  baslik:"Gelibolu 1352'den beri kuşatılmış mıydı, yoksa fetih depremden mi başladı?",
  olay:["1354-03-02|Gelibolu'nun alınışı — Rumeli'de kalıcı köprübaşı"],
  kisa:"Ateş'e göre Osmanlılar Gelibolu'yu depremden önce yaklaşık iki yıl abluka altında tutmuştu; Tetik ise Rumeli fetihlerinin 1352'de değil, 1-2 Mart 1354 depreminden sonra başladığını 'kuvvetle vurgular'.",
  metin:"Ateş, Süleyman Paşa'nın Çimpe'den hem Trakya içlerine hem Gelibolu yönüne akın yaptığını, kentin yaklaşık iki yıla yakın abluka altında tutulduğunu ve deprem olmasa ablukanın ne kadar süreceğinin tahmin edilemeyeceğini yazar. Tetik ise Rumeli fetihlerinin 1352'de değil, 1-2 Mart 1354 depreminden sonra başlamış olabileceğini kuvvetle vurgular; 1352'de Süleyman Paşa'nın Meriç'te Sırp ve Bulgar kuvvetlerini yenip Çimpe'ye yerleştiğini, depreme kadar Çimpe'nin iadesi konusunun görüşüldüğünü anlatır. Ateş, Osmanlı kaynaklarındaki kronolojik sorunun Çimpe'nin alınışının Gelibolu'nun fethiyle karışmasından kaynaklandığını, İnalcık ve Emecen'in bunu incelediğini belirtir.",
  kesinlik:"tartismali",
  kaynak:"OKUNAN: (1) Hacer Ateş, Güney-Doğu Avrupa Araştırmaları Dergisi 37 (2021), s. 139-142, dipnot 89 (https://dergipark.org.tr/tr/download/article-file/1547362). (2) Metin Tetik, Osmanlı Araştırmaları LXI (2023), s. 43 (özet), 47-48, 70-71 (https://osmanliarastirmalari.isam.org.tr/dergi/article/download/2/1121/3354). İnalcık, 'Osmanlı Sultanı Orhan', s. 85-87; Emecen, İlk Osmanlılar..., s. 65-67 yalnız dipnottan: OKUNMADI.",
  ic_not:"tur: tartisma. ÇELİŞKİ (iki kaynak, kronoloji): Ateş — ablukanın depremden ÖNCE ~2 yıl sürdüğü (Âşıkpaşazâde/Neşrî çizgisi, abluka sonrası depremle fetih); Tetik — Gelibolu Yarımadası'ndaki fetihlerin depremden SONRA başladığı (Bizans kaynaklarına dayanır; Enverî ve Âşıkpaşazâde anlatılarını 'deprem havadisinin yansıması' sayar, dipnot 120). Karar verilmedi; üçüncü kaynak (İnalcık, Emecen, Nicol) okunmadı. Tetik'in tezi 'olabilir' ve 'kuvvetle vurgulandı' kipindedir; kesin hüküm değil. Atlas t=1354-03-02 depremdir, bu tartışma alınış gününü belirsiz bırakır.",
  yayin_adayi:false },

{ id:"sebep-sonuc-gelibolu-1354-cinbi-iade-pazarligi", tur:"sebep-sonuc",
  baslik:"Çimpe Kalesi'nin iadesi: 10.000 altınlık pazarlık depremle suya düştü",
  olay:["1354-03-02|Gelibolu'nun alınışı — Rumeli'de kalıcı köprübaşı"],
  kisa:"Kantakuzenos, Süleyman Paşa'nın yerleştiği Çimpe Kalesi'nin geri verilmesini istedi; iki makale 10.000 altın/hyperpyra tazminattan söz eder, ama kimin neyi istediği ayrışır; deprem pazarlığı bitirdi.",
  metin:"Tetik'e göre Süleyman Paşa Çimpe'ye yerleşip çevresini denetimine alınca Kantakuzenos, Orhan'la dostluğuna güvenerek kalenin iadesini istedi; Süleyman Paşa kalenin fetih hakkıyla kendisinin olduğunu ileri sürüp teslim için 10.000 altın tazminat talep etti. İki taraf anlaşma şartlarını kabul edip uygulamaya koyacakları sırada 1-2 Mart 1354 depremi oldu; Biga'daki Süleyman Paşa anlaşmayı hiçe sayıp hemen Trakya'ya geçti. Ateş ise Kantakuzenos'un Çimpe'nin teslimi için Süleyman Paşa'ya 10.000 hyperpyra tazminat vererek iade talep ettiğini yazar; Süleyman Paşa bu sırada akınlara ve Gelibolu ablukasına devam ediyordu.",
  kesinlik:"tartismali",
  kaynak:"OKUNAN: (1) Metin Tetik, Osmanlı Araştırmaları LXI (2023), s. 47-48 ve dipnot 16-20 (https://osmanliarastirmalari.isam.org.tr/dergi/article/download/2/1121/3354). (2) Hacer Ateş, Güney-Doğu Avrupa Araştırmaları Dergisi 37 (2021), s. 139 (https://dergipark.org.tr/tr/download/article-file/1547362). Kantakuzenos (Bonn 1832 neşri, s. 242, 276-279), Gregoras, Oikonomides 'The Tzympe Affair' dipnottan: OKUNMADI.",
  ic_not:"tur: sebep-sonuc. ÇELİŞKİ (iki kaynak): Tetik — Süleyman Paşa 10.000 altın tazminat TALEP etti (karşılığında iade), anlaşma kabul edilip uygulanacakken deprem oldu; Ateş — Kantakuzenos 10.000 hyperpyra tazminat VEREREK iade istedi, Süleyman Paşa vazgeçmedi. Her ikisinde de miktar 10.000 ve ikisi de Çimpe'nin iade pazarlığını depremden önceye koyar; kimin hangi adımı attığı farklı anlatılır, karar verilmedi. Tetik dipnot 16: Kantakuzenos kalenin Türklerce ele geçirildiğini iddia etti, Gregoras ise Kantakuzenos'un kaleyi Türklere üs olarak verdiğini yazar — Bizans kaynakları arasında da çelişki var. Cinbi'nin yeri bilinmiyor (Tetik Şarköy-Evreşe arası 'Cintepe' önerir).",
  yayin_adayi:false },

{ id:"sebep-sonuc-gelibolu-1354-konstantiniyyede-sok", tur:"sebep-sonuc",
  baslik:"Gelibolu'nun düşüşü İstanbul'da nasıl karşılandı?",
  olay:["1354-03-02|Gelibolu'nun alınışı — Rumeli'de kalıcı köprübaşı"],
  kisa:"Ateş'e göre Gelibolu'nun elden çıkması Konstantinopolis'te 'şok etkisi' yarattı; başkentin doğrudan hedef olacağı korkusuyla pek çok kişi Batı'ya gitmek için şehirden ayrıldı.",
  metin:"Ateş'e göre Gelibolu, Trakya'ya güneyden gelebilecek tehdidi önleyebilecek tek nokta olarak görülüyordu; Osmanlıların eline geçmesi Konstantinopolis'te 'şok etkisi' yarattı ve başkentin doğrudan hedef olacağı korkusu üst düzeye çıktı. Ateş'e göre Gelibolu'nun Türkler tarafından alınmasının ardından kentteki pek çok kişi Batı'ya gitmek için şehirden ayrıldı, elden çıkış ortak imparator Kantakuzenos'un iktidarının sarsılmasına yol açtı. Aynı makale Süleyman Paşa'nın surları onarttığını, Anadolu'dan getirttiği halkı bölgeye yerleştirdiğini ve Gelibolu'yu Rumeli'deki akınlarının merkezi yaptığını yazar.",
  kesinlik:"tartismali",
  kaynak:"OKUNAN: Hacer Ateş, 'Osmanlı İlerleyişi Esnasında Trakya Şehirlerinin Durumu Hakkında Bir Değerlendirme', Güney-Doğu Avrupa Araştırmaları Dergisi 37 (2021), s. 142-143 ve dipnot 92-93 (https://dergipark.org.tr/tr/download/article-file/1547362). Ateş'in dipnotlarında gösterdiği kaynaklar (92, 93) OKUNMADI.",
  ic_not:"tur: sebep-sonuc. Tek kaynak; 'şok etkisi' ve göç iddiası Ateş'in kendi anlatımıdır (dayanak dipnot 92-93, görünmedi). Tetik'te bu konu yok. Gelibolu'nun hangi gün düştüğü belirsiz olduğundan etkinin tarihi de kaynakta yoktur. Çift teyit YOK.",
  yayin_adayi:false },

// ── TOMANBAY'IN İDAMI 1517 (1) ─────────────────────────────────────────────
{ id:"tartisma-tomanbay-idami-golge-oyunu-rivayeti", tur:"tartisma",
  baslik:"Tomanbay'ın asılışı gölge oyunu olarak mı sahnelendi? Karagöz'ün Anadolu'ya gelişi rivayeti",
  olay:["1517-04-13|Tomanbay'ın Bâbüzüveyle'de idamı ve Memlük Devleti'nin sonu"],
  kisa:"Bir rivayete göre Roda adasındaki bir hayalî Tomanbay'ın asılışını gölge oyunuyla gösterdi, Yavuz beğenip onu İstanbul'a götürdü; Akbak bunu gölge oyununun Anadolu'ya gelişi bağlamında aktarır.",
  metin:"Akbak, gölge oyununun Anadolu'ya XVI. yüzyılda Yavuz Sultan Selim'in Mısır seferiyle geldiğini yazar. Yavuz'un Tomanbay'ı 1517'de Bâbüzüveyle'de astırmasının ardından Roda adasındaki bir hayalî asılışı bir gölge oyunuyla sergilemiş; gösteri Yavuz'un hoşuna gitmiş, hayalîye altın ve elbise vermiş ve İstanbul'a dönerken sanatçıyı yanına almıştır. Aynı yerde, kaynaklarda Yavuz'la birlikte İstanbul'a gelen sanatçıların altı yüz kadar olduğu, bir kısmının üç yıl sonra Mısır'a döndüğü, bir kısmının İstanbul'da kaldığı da ifade edilir.",
  kesinlik:"rivayet",
  kaynak:"OKUNAN: Muhammed Yusuf Akbak, 'Gölge Oyununda Varlık Tasavvuru: Sûfî Bir Bakış', Sufiyye 15 (Aralık 2023), s. 263-264 (https://dergipark.org.tr/tr/download/article-file/3395847). Akbak'ın dayandığı Metin And, 'Karagöz Üzerindeki Bilgilere Yeni Katkılar' (2019) s. 17-22 ve Saim Sakaoğlu, Türk Gölge Oyunu Karagöz (2003), s. 27 yalnız dipnottan: OKUNMADI. İdamın yeri ve yılı için Akbak TDV 'Tomanbay' (Kanat) maddesini gösterir: OKUNMADI (403).",
  ic_not:"tur: tartisma. 'Rivayet' etiketi: aktarılan hikâyenin (hayalî, Roda adası, altın ve elbise hediyesi, altı yüz sanatçı) ilk el kaynağı Akbak'ın metninde gösterilmemiş; yalnız And (2019) dipnotuna dayanır, o da okunmadı. Akbak'ın makalesi tasavvuf-gölge oyunu üzerinedir, tarih makalesi değildir; Memlük dönemi Kahire'sinde gölge oyununun daha eskiden varlığı (Selâhaddîn-i Eyyûbî sarayı, makalenin sonraki sayfası) Anadolu'ya 'Yavuz'la geldi' iddiasını zorlar — tartışma okunmadı. İdam günü (13 Nisan 1517) bu kaynakta YOK; Atlas günü bu kartla doğrulanmadı. İdamın kendisi için akademik kaynak bulunamadı (başlık notuna bakınız). ÇİFT TEYİT (UMIT 17.12.2026, yıl düzeyi): Akbak, Sufiyye 15, 2023 + Amila Buturović, The Shadow Play in Mamluk Egypt, Mamlūk Studies Review VII/1, 2003, s.149-176, doi 10.6082/M1P26W7W (İbn İyâs rivayeti).",
  yayin_adayi:false }

];
