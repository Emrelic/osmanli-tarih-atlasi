// EKO-VEZIR · DALGA-0064 H-0020 · Cami mimarisi tarzları ve dönemleri.
// Önce data/ekokuma_mimari.js ve ekokuma_mimari2.js okundu (CLAUDE.md §7 — o dosyalar
// başka oturuma ait, buraya kopyalanmadı). Onlarda zaten yoğun işlenen dönemler
// (klasik/Sinan: Üç Şerefeli, Şehzade, Süleymaniye, Selimiye; Osmanlı barok:
// Nuruosmaniye, Fatih Camii 1767-71 yeniden yapımı; Lâle Devri bağlamı: Sâdâbâd)
// burada TEKRAR ANLATILMADI — yalnız sentez kartında adlarıyla anılıp çapraz
// bağlandı. Bu dosya yalnız iki boşluğu dolduruyor: "erken Osmanlı" (Bursa Ulu
// Camii) ve "ampir/eklektik" (Nusretiye Camii — mimari.js'teki Dolmabahçe Sarayı
// bir SARAY, cami değil), artı beş dönemi bir arada özetleyen bir sentez kartı.
// tur:"teknik-bilimsel" kullanıldı — mimari.js'in kendi gerekçesiyle aynı: ayrı
// bir "mimari" tur EKOKUMA_TUR'da tanımlı değil, app.js değişikliği gerektirmeden
// mevcut bir tur'a oturtuldu.
window.EKOKUMA_CAMITARZ = [
  {
    id: "camitarz-bes-donem",
    ic_not: "kısmî teyit (çift teyit DEĞİL): kart sentez; yalnız iki dayanak ayağı ikinci kaynakla okundu — Bursa Ulucami (Yıldırım-Kara, 21. Yüzyılda Eğitim ve Toplum 4/12, 2015: 1396-1399 inşa, 20 kubbe) ve Nusretiye (Arslan, Arış Dergisi; Oral Patacı, Akademik Bakış 59, 2017: 1823-1826, barok-ampir). Üç Şerefeli, Selimiye, Nuruosmaniye 1749, Fatih Camii 1767-71, Sâdâbâd, Lâle Devri bağı akademik kaynakla okunmadı. | K6 kısmî teyit (çift teyit DEĞİL): TDV uc-serefeli, selimiye-edirne, fatih-camii maddeleri; Nuruosmaniye okunmadı; FARK/teyitsiz: kartın kendi kaynağı olduğundan bağımsız ikinci tanık sayılmadı, bağımsız akademik tam metin okunmadı | K6 K6 MAC teyit turu 16.12 (H-86): T. Çelik, S. Özgencil, «İstanbul Fatih Külliyesi Binalarında Yapısal Sorunlar ve Nedenleri», Beykent Univ. Journal of Science and Engineering 5/1-2 (2012) pdf s.12  (Hadîkatü'l-Cevâmi'e atıfla) | Sonuc: 1766/1771 teyitli; Üç Şerefeli ve Selimiye tarihleri akademik ikinci metinde okunmadı. | K6 çift teyit: Uysal, Troyacademy 5/1 (2020) — Üç Şerefeli 1437-1447, altıgen baldaken; Edirne Camileri ve Selimiye Sempozyumu (2021, Diyanet yay.) — Selimiye 1568-1575 arası, sekiz ayak; İnce-Ekmekci, Sanat Tarihi Dergisi 30/1 (2021) — Nuruosmaniye 1749-1755. Tam metin; Fatih 1766, Ulucami ve Nusretiye önceki turlarda. FARK: Selimiye bitişi 1574/1575; Lâle Devri bağı yorumdur, ayrıca teyit edilmedi.",
    tur: "mimari",
    baslik: "Osmanlı Cami Mimarisinde Beş Üslup Dönemi",
    kisa: "Erken Osmanlı'dan 19. yüzyıl ampir-eklektik üsluba, yaklaşık beş asırlık bir mimari yolculuk.",
    metin: "Osmanlı cami mimarisi tek bir üslupta donmadı; yaklaşık beş asır boyunca birbirini izleyen, her biri kendi dönemin zevkini ve teknik birikimini taşıyan aşamalardan geçti.\n\n" +
      "Erken dönemde (14-15. yüzyıl, Bursa ve İznik merkezli) 'çok kubbeli cami' ve 'ters T planlı zaviyeli cami' tipleri egemendi — kare veya dikdörtgen mekânı çok sayıda küçük-orta kubbeyle örtme arayışı, merkezî tek büyük kubbeye henüz ulaşamamış bir teknik aşamayı yansıtır.\n\n" +
      "Klasik dönem (16. yüzyıl, Mimar Sinan ve öncesi) merkezî kubbe sorununu çözdü: Üç Şerefeli Camii'nin (Edirne, 1437-1447) 'merkezî planlı camilerin ilk örneği' sayılan altı desteğinden başlayıp Şehzade ve Süleymaniye camileriyle olgunlaşan, Selimiye Camii'nde (Edirne) sekiz ayak üzerine oturan devasa tek kubbeyle zirveye ulaşan bir mühendislik ve estetik geleneğidir.\n\n" +
      "Lâle Devri (1718-1730) doğrudan yeni bir cami üslubu doğurmadı, ama Sâdâbâd gibi bahçe-kasır kompleksleriyle Batı'ya (özellikle Fransız bahçe sanatına) açılan bir zevk değişikliğini başlattı — bu değişiklik birkaç on yıl sonra cami mimarisine de yansıyacaktı.\n\n" +
      "Osmanlı barok (18. yüzyıl ortası) o açılımın cami mimarisindeki karşılığıdır: Nuruosmaniye Camii'nin (temeli 1749) kavisli cepheleri, oval avlusu ve yoğun bezemesi, klasik dönemin sade geometrisinden kesin bir kopuştur; Fatih Camii'nin 1766 depreminden sonra 1767-71'de barok üslupla yeniden inşası aynı geçişin ikinci büyük örneğidir.\n\n" +
      "Ampir/eklektik dönem (19. yüzyıl, özellikle II. Mahmud sonrası) Balyan ailesi mimarlarının elinde Avrupa'nın barok ve empire (ampir) üsluplarını harmanladı — Nusretiye Camii bu dönemin doğrudan örneğidir; aynı üslup sarayda Dolmabahçe'de de görülür.\n\n" +
      "Beş dönem art arda gelse de birbirini tümüyle silmedi: klasik dönem kompozisyon ilkeleri (merkezî kubbe, çift minare) sonraki dönemlerde de korunurken, yalnız cephe bezemesi ve süsleme dili değişti.",
    not: "Bu kart bir sentezdir; her dönemin somut örnek yapısı ayrı kartlarda anlatılır: klasik dönem için Üç Şerefeli Camii, Şehzade Camii, Süleymaniye, Selimiye; Osmanlı barok için Nuruosmaniye, Fatih Camii; Lâle Devri bağlamı için Sadâbad; erken Osmanlı ve ampir/eklektik için Bursa Ulucami ve Nusretiye Camii kartları.",
    kesinlik: "kesin",
    // UYGULA-KART-0930 (0064/H-0020): olay:[] ile hiçbir maddede görünmüyordu;
    // soru 1749-01-19 Nuruosmaniye maddesinde (olaylar_ek14.js:52) soruldu.
    olay: ["1749-01-19|Nuruosmaniye"],
    kaynak: "TDV İslâm Ansiklopedisi: ulucami, nuruosmaniye-kulliyesi, sultan-ahmed-camii-ve-kulliyesi, nusretiye-camii — burada ve ilgili ek okuma kartlarında ayrı ayrı kaynaklanmış maddelerin sentezi.",
  },
  {
    id: "camitarz-bursa-ulucami",
    ic_not: "kısmî teyit (çift teyit DEĞİL): TDV Ulucami + Yıldırım-Kara, Bursa Ulu Camii Mihrap Yazıları, 21. Yüzyılda Eğitim ve Toplum 4/12 (2015), s.30 — 1396 başlangıç (Niğbolu ganimeti), 1399 bitiş, mimar İvaz Paşa ya da Ali Neccar belirsiz, uyuşur. FARK: mihrap tezyinatının 1862 Tevfik Paşa onarımı olduğu teyit edilmedi; Yıldırım-Kara Ressam Tevfik Paşa'yı Abdülmecid devrine (E. Yücel) ve rivayetle 19. yy sonuna bağlar, bugünkü mihrabı 1904 Mehmed'e verir; 55x69 m ve minber kitabe 802 ikinci kaynakta okunmadı. | K6 kısmî teyit (çift teyit DEĞİL): H. Wilde, Brussa: eine Entwickelungsstätte türkischer Architektur (Berlin 1909), Almanca tam metin, s.32-35 — yirmi bölümlü plan (19 kubbe + ortada sonradan camla kapatılan açıklık), altında şadırvan, üç kapı uyuşur. FARK: Wilde yapının I. Murad’da başlayıp I. Mehmed’de 1421’de bittiğini yazar (eski görüş; kart kitabeye göre 802/1399-1400 der). Ölçüler, mimar, mihrap onarımı teyit edilmedi.",
    tur: "mimari",
    baslik: "Bursa Ulu Camii — Erken Osmanlı'nın Çok Kubbeli Başyapıtı",
    kisa: "1399-1400'de tamamlanan yirmi kubbeli Ulu Cami, merkezî tek kubbeye henüz ulaşmamış erken Osmanlı mimarisinin anıtsal örneğidir.",
    metin: "Bursa Ulu Camii, I. Bayezid (Yıldırım) döneminde inşa edilip 802 (1399-1400) yılında tamamlandı — minberindeki kitabe bu tarihi taşır. Mimarının kesin kimliği tartışmalıdır; Ali Neccâr ve Hacı İvaz Paşa adları kaynaklarda geçen adaylardandır.\n\n" +
      "Cami, yaklaşık 55×69 metrelik dikdörtgen bir alanı on iki kare kesitli ayak üzerine oturan yirmi kubbeyle örter — dönemin İslâm mimarisinde 'çok kubbeli cami' (ya da 'ulu cami') diye adlandırılan, tek büyük merkezî kubbe yerine çok sayıda eşit boyutlu kubbeyle geniş bir mekânı kapatma arayışının Anadolu'daki en büyük ve en olgun örneklerinden biridir. Ortadaki kubbenin altında, on iki kenarlı mermer bir şadırvanın üzerinde açık bir aydınlık feneri (oculus) bulunur; bu, hem mekâna doğal ışık hem havalandırma sağlayan işlevsel bir çözümdür.\n\n" +
      "Caminin minberi de kendi başına bir sanat eseridir: el-Hâc Muhammed b. Abdülazîz İbnü'd-Dakkî imzalı, çivi kullanılmadan geçme (kündekârî) teknikle işlenmiş ceviz ağacından yapılmış, 6666 parçadan oluştuğu (Kur'an'daki âyet sayısına denk geldiği) söylenir. İki yüzünde nadir görülen bir motif olarak yıldız ve gezegen (güneş sistemi) tasvirleri bulunur. Mihraptaki süsleme ise 1862'de Tevfik Paşa'nın yaptırdığı bir onarıma aittir.\n\n" +
      "Ulu Cami, İstanbul'un fethinden yarım asır önce, Osmanlı mimarisinin henüz kendi klasik üslubunu (tek büyük merkezî kubbe, ince kalem gibi çift minare) oluşturmadığı bir evrede, imparatorluğun başkenti Bursa'da yükselen bir 'geçiş dönemi' anıtıdır — bir sonraki asırda Üç Şerefeli ve Şehzade camileriyle olgunlaşacak merkezî kubbe arayışının henüz çok-kubbeli çözümde durduğu evreyi somutlaştırır.",
    not: "TDV'nin okunan metni Ulu Cami'yi doğrudan Yeşil Cami ya da Edirne Eski Cami ile karşılaştırmıyor; burada da böyle bir kıyaslama kurulmadı, yalnız kaynağın verdiği bilgiler aktarıldı.",
    kesinlik: "kesin",
    olay: ["1399-06-01"],
    kaynak: "TDV İslâm Ansiklopedisi, \"Ulucami\" (Bursa) — https://islamansiklopedisi.org.tr/ulucami",
  },
  {
    id: "camitarz-nusretiye-camii",
    ic_not: "çift teyit: TDV Nusretiye Camii (kartın kaynağı) + D. Arslan, Tarihsel Konumu ve Mimarisiyle Nusretiye Camii, Arış Dergisi (Mehmed Raif, Mir'at-ı İstanbul 1238 Ca 12 yangın) + Ö. Oral Patacı, Ampir Üslubunda Bir Sultan Camii: Nusretiye, Akademik Bakış 59 (2017) — yangın 24 Şubat 1823, inşa Haziran 1823, açılış 8 Nisan 1826, barok-ampir, Tophane Camii adı uyuşur; FARK: mimar Krikor Balyan; Arslan Abdülhalim Bey/Rasim Ağa görüşünü de anar; Arslan nusret adını Allah'ın yardımı diye de okur; Arslan TDV'yi de kullanır.",
    tur: "mimari",
    baslik: "Nusretiye Camii — 19. Yüzyıl Ampir-Barok Karışımı Üslup",
    kisa: "Tophane'de 1823-1826 arasında inşa edilen Nusretiye Camii, Avrupa'nın barok ve empire (ampir) üsluplarını harmanlayan bir 19. yüzyıl Osmanlı cami örneğidir.",
    metin: "İstanbul Tophane'de 24 Şubat 1823'teki büyük bir yangının Top Arabacıları Kışlası ile birlikte yok ettiği eski mescidin yerine II. Mahmud'un emriyle yeni bir cami yaptırıldı. İnşaata Haziran 1823'te başlandı, yapı 8 Nisan 1826'da tamamlandı.\n\n" +
      "Caminin mimarı, 19. yüzyıl Osmanlı mimarisine damgasını vuran Balyan ailesinden Krikor Amira Kalfa'dır (Balyan). Yapı, TDV'nin kendi tanımıyla, 'Avrupa'nın barok ve empire (ampir) üsluplarının karma bir şekilde uygulandığı' bir örnektir — klasik Osmanlı cami şemasının (kare planlı harim, tek büyük kubbe, çift minare) üzerine 19. yüzyıl Avrupa mimarisinin kavisli, hareketli çizgileri ve yoğun neoklasik/ampir süsleme dili eklenmiştir. Dikdörtgen planlı harimin kubbesi dört büyük kemer ve köşe tromplarına (pandantif) oturur; çift şerefeli iki minare dikey vurguyu güçlendirir, dönemin tabiriyle 'gösterişli bir eser'dir.\n\n" +
      "Caminin 'Nusretiye' (zafer/yardım anlamına gelen 'nusret'ten) adı, II. Mahmud'un aynı dönemde Yeniçeri Ocağı'nı ortadan kaldırmasıyla (Vak'a-i Hayriyye, Haziran 1826) ilişkilendirilerek verilmiştir — yani caminin adı, dönemin en büyük siyasi-askerî dönüşümünü anmaktadır.\n\n" +
      "Nusretiye Camii, klasik/Sinan döneminin sade geometrik dili ile Osmanlı barokunun (Nuruosmaniye) kavisli cephelerinin ötesine geçip Avrupa'nın 19. yüzyıl üslup repertuarını doğrudan camiye taşıyan bir dönemin örneğidir; aynı üslup anlayışı birkaç on yıl sonra bir saray yapısı olarak Dolmabahçe'de de sürecektir.",
    not: "Kart yalnız camiyi anlatır; Dolmabahçe Sarayı (aynı üslup dönemi, ama bir saray) ayrı bir kartta işlenmiştir, burada tekrarlanmadı.",
    kesinlik: "kesin",
    // UYGULA-KRONOLOJI-0930 · 0073/H-0016: kart kendi maddesine taşındı (1826-04-08,
    // olaylar_kronoeksik_0921.js:49); Vak'a-i Hayriyye maddesinde alakasız kalıyordu.
    olay: ["1826-04-08|Nusretiye"],
    kaynak: "TDV İslâm Ansiklopedisi, \"Nusretiye Camii\" — https://islamansiklopedisi.org.tr/nusretiye-camii",
  },
];
