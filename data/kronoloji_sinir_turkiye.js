// =====================================================================
// TÜRKİYE SINIR KRONOLOJİSİ — E / F / D sınır değişiklikleri (D1-TURKIYE · 16 Eylül 2026)
// =====================================================================
// window.KRONOLOJI_SINIR_TURKIYE — oturumlar/GERIYE-SARMA-0916.md ADIM 3.
// Biçim: data/kronoloji_almanya.js ile AYNI (oturumlar/KRONOLOJI-SARTNAME.md §3) + `taraflar`
// (ilgili İKİ devletin kimliği) + `hat` (data/d_sinirlar.js kayıt kimliği).
// index.html'e BAĞLANMADI — koordinatör bağlar.
//
// Kapsam: data/d_sinirlar.js'teki E ve D kayıtlarının BAŞLANGIÇLARI (G1: 1923 → 1918-11-11,
// ve G1 kayıtlarının 1918 öncesine uzanan başlangıçları). 1920-04-23 Osmanlı → TBMM kimlik
// geçişi bir SINIR DEĞİŞİKLİĞİ DEĞİLDİR, madde yazılmadı.
// Kaynak: IBS (ABD Dışişleri International Boundary Study) 28 · 29 · 41 · 49 · 163 tam metin;
// TDV kars · edirne · mudanya-mutarekesi · lozan-antlasmasi; M. Budak, ATAM Dergisi XIII/38 (1997).

window.KRONOLOJI_SINIR_TURKIYE = [

{ kimlik:"m-016740","toprak":true,  t:"1908-10-05", devlet:"bulgaristan-kralligi", taraflar:["osmanli","bulgaristan-kralligi"], hat:"d1908-bg-bagimsiz-eski",
  b:"Bulgaristan bağımsızlığını ilan etti — Osmanlı-Bulgar hattı fiilen devletler arası sınır oldu", tur:"bolunme", onem:3, dunya:3, kapsam:"dis", yer_id:"Sofya",
  etiket:["bagimsizlik","sinir","konu-siyasi"],
  d:"Tâbi Bulgaristan Prensliği bağımsızlığını ilan etti; Prens Ferdinand çar unvanını aldı. Berlin Antlaşması'ndan kalan Osmanlı-Bulgar sınırı yerinde kaldı, ama hat artık iki bağımsız devlet arasında fiilî bir sınırdı. Osmanlı bağımsızlığı henüz tanımamıştı.",
  kaynak:"TDV bulgaristan (Nazif Kuyucuklu): 'Bulgaristan 5 Ekim 1908 tarihinde bağımsızlığını ilân ettikten sonra'" },

{ kimlik:"m-016757","toprak":false,  t:"1909-04-19", devlet:"osmanli", taraflar:["osmanli","bulgaristan-kralligi"], hat:"d1909-osm-bg-eski",
  b:"İstanbul'da Türk-Bulgar Protokolü — Osmanlı Bulgaristan'ın bağımsızlığını tanıdı", tur:"antlasma", onem:3, dunya:2, kapsam:"dis", yer_id:"Sofya",
  etiket:["antlasma","sinir","konu-siyasi"],
  d:"Rusya'nın aracılığıyla İstanbul'da imzalanan protokolle Osmanlı Devleti Bulgaristan'ın bağımsızlığını tanıdı. Böylece Istranca'daki eski Osmanlı-Bulgar sınırı hukuken iki devlet arasındaki hat oldu; bu kesim bugün de Türkiye-Bulgaristan sınırının parçasıdır.",
  kaynak:"Ş. Doğan, 'Rus Kaynakları Işığında Bulgaristan'ın Bağımsızlık İlanı', Balkan Araştırma Enstitüsü Dergisi 9/2 (2020) s.322 · IBS No. 49 s.9" },

{ kimlik:"m-016908","toprak":true,  t:"1913-05-30", devlet:"osmanli", taraflar:["osmanli","bulgaristan-kralligi"], hat:"d1913-londra-enez-midye",
  b:"Londra Antlaşması — Enez-Midye hattının batısı Balkan müttefiklerine bırakıldı", tur:"antlasma", onem:5, dunya:3, kapsam:"dis", yer_id:"İstanbul",
  etiket:["antlasma","sinir","toprak-kaybi","konu-siyasi"],
  d:"I. Balkan Savaşı'nı bitiren Londra Antlaşması, Osmanlı'nın Enez-Midye çizgisinin batısındaki bütün Rumeli topraklarını müttefiklere bırakmasını öngördü; Edirne de bu çizginin batısında kalıyordu. Çizgi yalnız iki ucuyla tarif edilmişti. Batı Trakya'yı da alan Bulgaristan'ın yüzölçümü 111.000 km²'ye çıktı, ama müttefikler paylaşımda anlaşamadı ve hemen ardından İkinci Balkan Savaşı başladı. II. Balkan Savaşı'nda Edirne geri alındı ve sınır 29 Eylül 1913 İstanbul Antlaşması'yla yeniden çizildi.",
  kaynak:"TDV bulgaristan: '30 Mayıs 1913 tarihinde imzalanan Londra Antlaşması' · Londra Antlaşması md. II (Wikisource neşri) · IBS No. 49 s.10", ic_not_ikiz:"IKIZ-3112: kronoloji_balkan.js 1913-05-30 «Londra Antlaşması — I. Balkan Savaşı sona erdi» kaydı bu maddeyle aynı olaydı, buraya birleştirildi." },

{ kimlik:"m-016930", t:"1913-09-29", devlet:"osmanli", taraflar:["osmanli","bulgaristan-kralligi"], hat:"d1913-osm-bg-dogu",
  b:"İstanbul Antlaşması — Osmanlı-Bulgar sınırının tarifi", tur:"antlasma", onem:4, dunya:2, kapsam:"dis", yer_id:"Mustafapaşa (Svilengrad)",
  etiket:["antlasma","sinir","konu-siyasi"],
  d:"II. Balkan Savaşı'nı Osmanlı-Bulgar cephesinde bitiren antlaşmanın 1. maddesi iki devlet arasındaki sınırı tarif etti ve Edirne Osmanlı'da kaldı. Rezve'den Tunca'ya kadarki kesim bugünkü Türkiye-Bulgaristan sınırıyla aynıdır; Tunca batısındaki kesim 1915'te değiştirildi.",
  kaynak:"IBS No. 49 Bulgaria–Turkey (1965) s.9-10: 'signed at Constantinople, September 16/29, 1913' · 'it exactly follows the former Turco-Bulgarian frontier'" },

{ kimlik:"m-016937", t:"1913-11-17", devlet:"osmanli", taraflar:["osmanli","kacar"], hat:"d1913-osm-ir-1",
  b:"İstanbul Protokolü — Türk-İran sınırının tahdidi", tur:"antlasma", onem:3, dunya:2, kapsam:"dis", yer_id:"Kasr-ı Şîrîn",
  etiket:["antlasma","sinir","konu-siyasi"],
  d:"Osmanlı ve İran temsilcileri İngiliz ve Rus elçileriyle birlikte, 1847 Erzurum Antlaşması'na dayanan Türk-İran sınırının tarifini imzaladı. Karma komisyon Ekim 1914'e kadar hattı Kotur çevresindeki yaklaşık 40 mil dışında yerinde işaretledi. 1923'teki Türkiye-İran sınırı bu hattır; 1932 ve 1937'de üç kesimde değişti.",
  kaynak:"IBS No. 28 Iran–Turkey (1964) s.5-7 · H. Efe–M. Kızıl, ERZSOSDE X-I (2017) s.77-90" },

{ kimlik:"m-017082", t:"1915-09-06", devlet:"osmanli", taraflar:["osmanli","bulgaristan-kralligi"], hat:"d1915-osm-bg",
  b:"Sofya Sözleşmesi — Osmanlı-Bulgar sınırının düzeltilmesi", tur:"antlasma", onem:3, dunya:2, kapsam:"dis", yer_id:"Dimetoka",
  etiket:["antlasma","sinir","konu-siyasi"],
  d:"Bulgaristan'ın savaşa Osmanlı yanında girmesi öncesinde imzalanan sözleşme, 1913 İstanbul Antlaşması'nın Osmanlı-Bulgar sınırını düzeltti. Hattın Doğu Trakya kesimi 1921'de Neuilly komisyonunca işaretlendi ve Lozan'da teyit edildi.",
  kaynak:"IBS No. 49 Bulgaria–Turkey (1965) s.10-12 — 'signed at Sofia, August 24 (September 6), 1915'" },

{ "ic_not": "BORC-0101C BALKAN-0101-59: Temmuz 1920 (kayıttaki TDV alıntısı, Edirne). | BORCC-DENETIM-0101: t 1920-01-01 → 1920-07-26 (ay TDV'den; 26 Temmuz Edirne'nin yerleşim kırılması günü, gün komşudan)", "gun": "Temmuz 1920", kimlik:"m-017510","toprak":true,  t:"1920-07-26", devlet:"yunanistan", taraflar:["yunanistan","bulgaristan-kralligi"], hat:"d1920-yunan-isgal-bg",
  b:"Doğu Trakya'nın Yunan işgali — Bulgar sınırında fiilî taraf değişti", tur:"isgal", onem:3, dunya:2, kapsam:"dis", yer_id:"Edirne",
  etiket:["isgal","sinir","konu-siyasi","konu-askeri"],
  d:"Temmuz 1920'de Yunan ordusu Edirne dahil Doğu Trakya'yı işgal etti. Hukukî Osmanlı-Bulgar hattı değişmedi, ama hattın Türk yakasında fiilen Yunan idaresi kuruldu. Sevr Antlaşması hiç yürürlüğe girmediği için bu durum hukukî değil fiilîdir. İşgal Mudanya Mütarekesi'yle sona erdi.",
  kaynak:"TDV edirne (M. Tayyib Gökbilgin): 'Temmuz 1920'de Yunan işgaline uğradı' — gün vermiyor", kesinlik:"ay" },


{ kimlik:"m-017661", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Yer teyidi (DUNYA-1102 D(b), 3 Kasım 2026): International Boundary Study No. 29, Turkey–U.S.S.R. (library.law.fsu.edu/.../ibs029.pdf) — açıldı, okundu", t:"1921-10-13", devlet:"tbmm-turkiye", taraflar:["tbmm-turkiye","sovyet-rusya"], hat:"d1923-tr-sscb-ermenistan",
  b:"Kars Antlaşması — doğu sınırının Kafkas cumhuriyetleriyle teyidi", tur:"antlasma", onem:4, dunya:2, kapsam:"dis", yer_id:"Kars",
  etiket:["antlasma","sinir","konu-siyasi"],
  d:"TBMM Hükûmeti, Sovyet Rusya'nın katılımıyla Ermenistan, Gürcistan ve Azerbaycan sovyet cumhuriyetleriyle Moskova Antlaşması'nın sınırını teyit eden antlaşmayı imzaladı. Kars ile Ardahan bu antlaşmayla Türkiye'de, Batum Gürcistan'da kaldı. Bu olayla Sarp (Karadeniz kıyısındaki sınır başı) Türkiye'ye geçti.",
  kaynak:"TDV kars · TDV agri: '16 Mart 1921 Moskova ve 13 Ekim 1921 Kars antlaşmalarıyla' · IBS No. 29 s.6 · Yer teyidi: International Boundary Study No. 29, Turkey–U.S.S.R. (library.law.fsu.edu/.../ibs029.pdf) — açıldı, okundu · TDV 'Kars' ve 'Ağrı' (maddenin kaynağı) · TDV İslâm Ansiklopedisi, 'Kars' maddesi (islamansiklopedisi.org.tr/kars): \"Moskova (16 Mart 1921) ve Kars (13 Ekim 1921) antlaşmalarıyla...\"; Bolat, ADAM Akademi, DergiPark (dergipark.org.tr/en/pub/adamakademi/issue/51862/449827): \"13 Ekim 1921 tarihinde, Türkiye ile Rusya, Ermenistan, Gürcistan ve Azerbaycan arasında imzalanan Kars Antlaşması\"", yer:"Kars", kisiler:"Kâzım Karabekir", gun:"13 Ekim 1921", bolge_onem:3, toprak:true, ic_not_ikiz:"IKIZ-3112: kronoloji_rusya_sscb.js 1921-10-13 «Kars Antlaşması Türk-Sovyet sınırını kesinleştirdi» kaydı bu maddeyle aynı olaydı, buraya birleştirildi. ic_not: DOĞRULANDI 13 Ekim 1921 (TDV + DergiPark). Aynı DergiPark makalesinin İngilizce özeti Moskova'yı '13 Kasım 1921' yazıyor (açık yazım hatası; TDV 16 Mart esas)." },

{ kimlik:"m-017665", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Yer teyidi (DUNYA-1102 D(b), 3 Kasım 2026): International Boundary Study No. 163, Syria–Turkey (1978) (library.law.fsu.edu/.../ibs163.pdf) — açıldı, okundu", t:"1921-10-20", devlet:"tbmm-turkiye", taraflar:["tbmm-turkiye","suriye-lubnan-mandasi"], hat:"d1923-tr-sy-dogu",
  b:"Ankara İtilafnamesi — Türkiye-Suriye sınırının tarifi", tur:"antlasma", onem:4, dunya:3, kapsam:"dis", yer_id:"Ankara",
  etiket:["antlasma","sinir","konu-siyasi"],
  d:"Fransa ile imzalanan itilafnamenin 8. maddesi sınırı Payas'ın hemen güneyinden Meydan-ı Ekbez'e, oradan Kilis'i Türkiye'de bırakarak Çobanbey istasyonuna çizdi. Hat Nusaybin'e kadar Bağdat demiryolunu, sonra Nusaybin-Cizre eski yolunu izliyordu; İskenderun Sancağı Suriye'de kaldı. Ayrıntılı tahdit 1926-1930 protokolleriyle yapıldı. Bu olayla Qaţţīnah (Çobanbey–Nusaybin demiryolunun güneyi) Fransız Suriye mandasına bırakıldı.",
  kaynak:"M. Budak, 'Ankara İtilafnâmesi Sürecinde Suriye Sınırı Üzerindeki Tartışmalar', Atatürk Araştırma Merkezi Dergisi XIII/38 (1997) s.405-406 · IBS No. 163 Syria–Turkey (1978) s.3-4 · Yer teyidi: International Boundary Study No. 163, Syria–Turkey (1978) (library.law.fsu.edu/.../ibs163.pdf) — açıldı, okundu" },

{ kimlik:"m-017715","toprak":true,  t:"1922-10-14", devlet:"tbmm-turkiye", taraflar:["tbmm-turkiye","yunanistan"], hat:"d1922-mudanya-meric",
  b:"Mudanya ateşkes hattı Meriç'te yürürlüğe girdi — Yunan kuvvetleri Doğu Trakya'dan çekiliyor", tur:"antlasma", onem:4, dunya:2, kapsam:"dis", yer_id:"Mudanya",
  etiket:["antlasma","sinir","isgal","konu-siyasi","konu-askeri"],
  d:"11 Ekim'de imzalanan Mudanya Mütarekesi'ne Yunanistan 14 Ekim'de katıldı. Yunan kuvvetleri denizden Bulgar sınırına kadar Meriç'in öbür yakasına çekilecek, Doğu Trakya on beş günde boşaltılacaktı. Karaağaç dahil Meriç'in sağ kıyısı barışa kadar müttefik işgalinde kaldı. Böylece Türk-Yunan fiilî sınırı Meriç oldu.",
  kaynak:"TDV mudanya-mutarekesi (Cezmi Eraslan) md. 2, 3, 5 · IBS No. 41 Greece–Turkey (1964) s.4: 'signed the Mudania Armistice three days later on October 14, 1922'" },

{ kimlik:"m-017744", t:"1923-07-24", devlet:"tbmm-turkiye", taraflar:["tbmm-turkiye","yunanistan"], hat:"d1923-tr-gr-1",
  b:"Lozan Antlaşması — Türk-Yunan sınırı Meriç ve Karaağaç dirseğiyle belirlendi", tur:"antlasma", onem:5, dunya:4, kapsam:"dis", yer_id:"Edirne",
  etiket:["antlasma","sinir","konu-siyasi"],
  d:"Lozan'ın 2. maddesi Türk-Yunan sınırını Meriç mecrası olarak belirledi; Arda kavşağından Bosnaköy'ün aşağısına kadar Karaağaç'ı Türkiye'de bırakan bir kara hattı çizildi. Mudanya'nın fiilî hattı böylece hukukî sınıra dönüştü. Hat 1925-26'da karma komisyonca işaretlendi.",
  kaynak:"Lozan Antlaşması md. 2/2 (TTK tam metin) · TDV lozan-antlasmasi · IBS No. 41 s.2" },

{ kimlik:"m-017745", t:"1923-07-24", devlet:"tbmm-turkiye", taraflar:["tbmm-turkiye","bulgaristan-kralligi"], hat:"d1923-tr-bg",
  b:"Lozan Antlaşması — Türk-Bulgar sınırının teyidi", tur:"antlasma", onem:3, dunya:2, kapsam:"dis", yer_id:"Rezve (Rezovo)",
  etiket:["antlasma","sinir","konu-siyasi"],
  d:"Lozan'ın 2. maddesi Rezve ağzından Meriç'teki üçlü noktaya kadar Bulgaristan'ın o gün tahdit edilmiş güney sınırını Türkiye sınırı olarak kabul etti. Hat 1921'de işaretlenmişti; üçlü nokta 1926'da sabitlendi.",
  kaynak:"Lozan Antlaşması md. 2/1 (TTK tam metin): 'Bulgaristanın elyevm tahdit edilmiş olduğu şekilde cenup hududu' · IBS No. 49 s.10-12" }

];
