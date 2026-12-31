// =====================================================================
// ALMANYA 1815-1871 — KRONOLOJİ (Alman Konfederasyonu'ndan Kaiserreich'a birleşme)
// =====================================================================
// window.KRONOLOJI_ALMAN_1815_1871 — Almanya-A5 · 9 Aralık 2026.
// data/devletler.js'e ve index.html'e DOKUNULMADI. `kimlik` alanı YAZILMADI (araç verir).
//
// KÜNYE YOK NOTU: "Kuzey Alman Konfederasyonu" (1866/67-1871) ve Alman İmparatorluğu için
// devletler.js'te ayrı künye bulunmadığından bu maddelerde `devlet:"almanya"` yazıldı
// (Kaiserreich'ın künyesi `almanya`); Kuzey Alman Konfederasyonu maddeleri de "almanya"ya
// bağlıdır, bu bir yaklaşıklıktır (ayrı id yok). Prusya, Hannover, Habsburg vb. için
// devletler.js'teki gerçek id'ler kullanıldı (alman-konfederasyonu, prusya, habsburg, hannover).
//
// MÜKERRER TARAMASI (data/kronoloji_*.js ve olaylar*.js): şu olaylar ZATEN VAR, TEKRAR
// YAZILMADI: Alman Konfederasyonu kuruluşu 1815-06-08 · Prusya Gümrük Yasası 1818-05-26 ·
// Karlsbad Kararları 1819-09-20 (kronoloji_habsburg) · Zollverein 1834-01-01 · Mart Devrimi
// Berlin 1848-03-18 · Frankfurt Paulskirche açılışı 1848-05-18 · Reichsverfassung ve Kaiserwahl
// 1849-03-28 · Kaiserdeputation/taç reddi 1849-04-03 · Olmütz 1850-11-29 (Erfurt Birliği
// çöküşü) · Bismarck başbakanlığı 1862-09-23 · II. Schleswig Savaşı 1864-02-01 · Viyana
// Barışı 1864-10-30 (kronoloji_sinir_avrupa_bati) · Königgrätz 1866-07-03 · Prag Barışı
// 1866-08-23 · Kuzey Alman Konfederasyonu Anayasası 1867-04-16 · Fransa'nın savaş ilanı
// 1870-07-19 · Sedan 1870-09-02 · imparatorluk ilanı 1871-01-18 · Reich Anayasası 1871-04-16
// · Frankfurt Barışı 1871-05-10.
//
// KAYNAK DİSİPLİNİ: "AÇILDI/OKUNDU" = o sayfa WebFetch ile bu oturumda açılıp gün/olgu sayfadan
// okunmuştur (DHM LeMO Jahreschronik, LeMO Zeitstrahl, bpb Hintergrund aktuell). Açılamayan:
// documentarchiv.de «Emser Depesche» (http://www.documentarchiv.de/nzjh/ndbd/emser-depesche.html)
// — açılamadı: SSL handshake failure (SSLV3_ALERT_HANDSHAKE_FAILURE). Başlık/UA taklidi yapılmadı.
// Vikipedi kullanılmadı. Bütün günler Gregoryen (Alman devletleri).
// =====================================================================

window.KRONOLOJI_ALMAN_1815_1871 = [

// ══ I. VORMÄRZ (1815-1847) ══════════════════════════════════════════

{ kimlik:"m-034126","toprak":false,  t:"1832-05-27", devlet:"alman-konfederasyonu", b:"Hambach Festivali: Pfalz'da 20-30 bin kişilik ulusal birlik ve özgürlük gösterisi", tur:"siyaset", onem:4, dunya:3, kapsam:"ic", yer_id:"", yer_kon:[49.3251,8.1179],
  etiket:["siyaset","konu-siyasi"],
  d:"Neustadt an der Weinstraße yakınındaki Hambach Şatosu'nda 20-30 bin kişi toplandı; konuşmacılar ulusal birlik, düşünce, basın ve toplanma özgürlüğü ile prenslik yönetiminin sona ermesini istedi. Festival, 1848 devrimine giden Vormärz döneminin başlangıcı sayılır. Bavyera'nın yasak girişimi tutmadı; Alman Konfederasyonu sonradan baskı önlemleri aldı.",
  kaynak:"AÇILDI/OKUNDU: bpb «Vor 190 Jahren: Hambacher Fest» (bpb.de/kurz-knapp/hintergrund-aktuell/508682/vor-190-jahren-hambacher-fest/) — 26. ve 27. Mayıs 1832, 20-30 bin katılımcı; AÇILDI/OKUNDU: DHM LeMO Zeitstrahl «Das Hambacher Fest 1832» (dhm.de/lemo/kapitel/vormaerz-und-revolution/der-deutsche-bund/das-hambacher-fest-1832) — 27.-30. Mayıs 1832; LeMO Jahreschronik «1832» — 27.-30.5.",
  ic_not:"ÇELİŞKİ: bpb 26-27 Mayıs 1832; LeMO (Zeitstrahl ve Jahreschronik) 27-30 Mayıs 1832. İki kaynakta ortak gün 27 Mayıs (pazar, ana kutlama günü) olduğu için t=27 Mayıs. Katılımcı sayısı iki kaynakta 20.000-30.000 ile tutarlı." },

{ kimlik:"m-034127","toprak":false,  t:"1832-07-05", devlet:"alman-konfederasyonu", b:"Alman Konfederasyonu Meclisi (Bundestag) basın ve dernek özgürlüğünü kısıtladı", tur:"kanun", onem:3, dunya:2, kapsam:"ic", yer_id:"Frankfurt",
  etiket:["siyaset","hukuk","konu-siyasi","konu-hukuk"],
  d:"Hambach'ın ardından Frankfurt'taki Bundestag sansürü sertleştirdi ve dernek ile toplanma özgürlüğünü tamamen bastırdı; Baden'in liberal basın yasasının federal hukukla çeliştiğine hükmetti ve Büyük Dük Leopold'un yasayı geri çekmesi gerekti.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO Jahreschronik «1832» (dhm.de/lemo/jahreschronik/1832) — «5.7.: Der Bundestag in Frankfurt schränkt die Pressefreiheit … ein»",
  ic_not:"Sayfa «Sechs Artikel» adını anmaz; madde yalnız sayfadaki olguyu yazar (karar adı eklenmedi)." },

{ kimlik:"m-034136","toprak":false,  t:"1837-11-18", devlet:"hannover", b:"Göttinger Sieben: Hannover'de anayasanın askıya alınmasına profesör protestosu", tur:"siyaset", onem:3, dunya:2, kapsam:"ic", yer_id:"", yer_kon:[51.5328,9.9352],
  etiket:["siyaset","konu-siyasi"],
  d:"Kral Ernst August 1 Kasım 1837'de Hannover Krallığı'nın anayasasını kaldırınca Göttingen'de yedi profesör (Albrecht, Dahlmann, Ewald, Gervinus, Jacob ve Wilhelm Grimm, Weber) 18 Kasım'da açıkça protesto etti. Kral onları görevden aldı; olay Almanya'da büyük yankı yaptı.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO Jahreschronik «1837» (dhm.de/lemo/jahreschronik/1837) — anayasanın kaldırılması 1.11.1837; 18.11.1837 yedi profesörün protestosu; görevden alma tarihi sayfada yok",
  ic_not:"Görevden alma günü sayfada yok; madde yalnız 18 Kasım protestosuna bağlı. Hannover-Britanya kişisel birliği 1837-06-20 (kronoloji_almanya.js) ayrı kayıtlıdır." },

// ══ II. 1848-1849 DEVRİMİ VE SONRASI ═════════════════════════════════

{ kimlik:"m-034151","toprak":false,  t:"1848-03-05", devlet:"alman-konfederasyonu", b:"Heidelberg Toplantısı: Frankfurt'ta Vorparlament toplanmasının kararı", tur:"siyaset", onem:3, dunya:2, kapsam:"ic", yer_id:"Heidelberg",
  etiket:["siyaset","konu-siyasi"],
  d:"Muhalefet milletvekilleri Heidelberg'de toplanarak Frankfurt am Main'de bir Vorparlament (ön meclis) toplanması kararını aldı.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO Jahreschronik «1848» (dhm.de/lemo/jahreschronik/1848) — «5.3.: Heidelberger Versammlung … Vorparlament in Frankfurt»",
  ic_not:"" },

{ kimlik:"m-034155","toprak":false,  t:"1848-03-31", devlet:"alman-konfederasyonu", b:"Frankfurt Vorparlamentosu toplandı", tur:"siyaset", onem:4, dunya:2, kapsam:"ic", yer_id:"Frankfurt",
  etiket:["siyaset","konu-siyasi"],
  d:"Frankfurt'taki Paulskirche'de 31 Mart-3 Nisan 1848 arasında toplanan Vorparlament, kurucu bir Ulusal Meclis için seçim yapılmasına karar verdi.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO Jahreschronik «1848» (dhm.de/lemo/jahreschronik/1848) — «31.3.-3.4.: Vorparlament … Paulskirche»",
  ic_not:"Toplantı 31.3.-3.4. dört gün; t ilk gün." },

{ kimlik:"m-034158","toprak":false,  t:"1848-06-28", devlet:"alman-konfederasyonu", b:"Frankfurt Ulusal Meclisi Arşidük Johann'ı Reichsverweser seçti", tur:"siyaset", onem:4, dunya:2, kapsam:"ic", yer_id:"Frankfurt",
  etiket:["siyaset","konu-siyasi"],
  d:"Ulusal Meclis, geçici merkezî yürütme için Arşidük Johann'ı geniş çoğunlukla Reichsverweser (imparatorluk naibi) seçti; tartışma 17-28 Haziran sürmüştü.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO Jahreschronik «1848» (dhm.de/lemo/jahreschronik/1848) — «28.6.: … Erzherzog Johann zum Reichsverweser gewählt»; görüşme 17.-28.6. · DHM/HdG LeMO, Chronik 1848 (dhm.de/lemo/jahreschronik/1848)",
  ic_not:"", ic_not_ikiz:"ORTAAVRUPA-3112, silinen ikiz: m-027534 1848-07-12 «1848 devrimleri sırasında Bundesversammlung kendini feshetti.» (data/devletler.js)" },

{ kimlik:"m-034160","toprak":false,  t:"1848-09-17", devlet:"alman-konfederasyonu", b:"Frankfurt Eylül Ayaklanması: Malmö Ateşkesi tepkisi, iki milletvekili öldürüldü", tur:"isyan", onem:3, dunya:2, kapsam:"ic", yer_id:"Frankfurt",
  etiket:["isyan","siyaset","konu-siyasi"],
  d:"Malmö Ateşkesi'nin kabulüne tepki olarak Frankfurt'ta çıkan ayaklanmada muhafazakâr milletvekilleri Felix von Lichnowsky ve Hans von Auerswald öldürüldü; Prusya ve Avusturya birlikleri ayaklanmayı bastırdı.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO Jahreschronik «1848» (dhm.de/lemo/jahreschronik/1848) — «17./18.9.: Septemberaufstand»",
  ic_not:"Sayfa 17./18. Eylül verir (iki gün); t ilk gün. Ölümlerin hangi günde olduğu sayfada ayrılmaz." },

{ kimlik:"m-034164","toprak":false,  t:"1849-04-28", devlet:"prusya", b:"IV. Friedrich Wilhelm imparatorluk tacını kesin olarak reddetti", tur:"siyaset", onem:5, dunya:3, kapsam:"ic", yer_id:"Berlin",
  etiket:["siyaset","konu-siyasi"],
  d:"3 Nisan'daki koşullu ret sonrası kral 28 Nisan 1849'da imparatorluk onurunu kesin biçimde reddetti. Bunun üzerine Reichsministerpräsident Heinrich von Gagern 10 Mayıs'ta istifa etti.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO Jahreschronik «1849» (dhm.de/lemo/jahreschronik/1849) — «28. April: Endgültige Ablehnung»; Gagern istifası 10 Mayıs",
  ic_not:"3 Nisan 1849 koşullu ret ayrı maddede (kronoloji_almanya.js) kayıtlıdır." },

{ kimlik:"m-034165","toprak":false,  t:"1849-05-26", devlet:"prusya", b:"Üç Kral İttifakı (Dreikönigsbündnis): Prusya, Hannover, Saksonya birlik politikasında anlaştı", tur:"antlasma", onem:3, dunya:2, kapsam:"ic", yer_id:"Berlin",
  etiket:["antlasma","siyaset","konu-siyasi"],
  d:"Hannover ve Saksonya, küçük-Alman birleşmesini Prusya önderliğinde hedefleyen birlik politikasını kabul etti.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO Jahreschronik «1849» (dhm.de/lemo/jahreschronik/1849) — «26. Mai: Dreikönigsbündnis … Hannover und Saxony … kleindeutsche Einigung»",
  ic_not:"1850 sayfası ittifaktan söz etmez; madde 1849 sayfasına dayanır." },

{ kimlik:"m-034168","toprak":false,  t:"1850-03-20", devlet:"prusya", b:"Erfurt Birlik Parlamentosu toplandı (küçük-Alman birlik anayasası)", tur:"siyaset", onem:3, dunya:2, kapsam:"ic", yer_id:"Erfurt",
  etiket:["siyaset","anayasa","konu-siyasi"],
  d:"Erfurt Unionsparlament 20 Mart-29 Nisan 1850 arasında Prusya önderliğinde küçük-Alman bir devlet öngören birlik anayasasını görüştü. 29 Kasım 1850 Olmütz Punktasyonu Prusya'nın önderliğindeki birlik planını sona erdirdi.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO Jahreschronik «1850» (dhm.de/lemo/jahreschronik/1850) — «20.3.-29.4.: Erfurter Unionsparlament»",
  ic_not:"Aynı sayfada Prusya anayasasının 31 Ocak 1850'de yürürlüğe girdiği de yer alır (madde yazılmadı)." },

{ kimlik:"m-034169","toprak":false,  t:"1850-09-01", devlet:"alman-konfederasyonu", b:"Alman Konfederasyonu Meclisi Prusya'sız Frankfurt'ta yeniden çalışmaya başladı", tur:"siyaset", onem:3, dunya:2, kapsam:"ic", yer_id:"Frankfurt",
  etiket:["siyaset","konu-siyasi"],
  d:"Bundestag, Prusya ve müttefikleri olmadan Frankfurt'ta çalışmaya yeniden başladı; Prusya'nın elçisi 29 Kasım 1850 Olmütz Punktasyonu'ndan sonra Bundestag'a döndü.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO Jahreschronik «1850» (dhm.de/lemo/jahreschronik/1850) — «1.9.: Der Bundestag … nimmt in Frankfurt ohne Preußen … seine Arbeit wieder auf»",
  ic_not:"" },

{ kimlik:"m-034170","toprak":false,  t:"1850-12-23", devlet:"alman-konfederasyonu", b:"Dresden Konferansları başladı: Alman Konfederasyonu'nu reform girişimi", tur:"diplomasi", onem:2, dunya:1, kapsam:"ic", yer_id:"Dresden",
  etiket:["diplomasi","siyaset","konu-siyasi"],
  d:"Konfederasyon'un yeniden düzenlenmesi için Dresden Konferansları 23 Aralık 1850'de başladı ve Mayıs 1851'e kadar sürdü.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO Jahreschronik «1850» (dhm.de/lemo/jahreschronik/1850) — «23.12.: Dresdener Konferenzen … bis Mai 1851»",
  ic_not:"" },

// ══ III. 1859-1865 ════════════════════════════════════════════════════

{ kimlik:"m-034184","toprak":false,  t:"1859-09-16", devlet:"prusya", b:"Frankfurt'ta Deutscher Nationalverein kuruldu", tur:"siyaset", onem:3, dunya:2, kapsam:"ic", yer_id:"Frankfurt",
  etiket:["siyaset","konu-siyasi"],
  d:"İtalyan Società Nazionale'yi örnek alan Deutscher Nationalverein Frankfurt am Main'de kuruldu; Avusturya'sız, Prusya önderliğinde küçük-Alman ulus devleti isteyenleri bir araya getirdi.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO Jahreschronik «1859» (dhm.de/lemo/jahreschronik/1859) — «16.9.1859: … Deutscher Nationalverein»",
  ic_not:"devlet:'prusya' yaklaşıklık: derneğin ayrı künyesi yok, programı Prusya önderliğidir." },

{ kimlik:"m-034193","toprak":false,  t:"1862-03-29", devlet:"prusya", b:"Prusya-Fransa Ticaret Antlaşması; Zollverein üyeleri de katıldı", tur:"ekonomi", onem:3, dunya:2, kapsam:"ic", yer_id:"Berlin",
  etiket:["ekonomi","antlasma","konu-ekonomi"],
  d:"Prusya ile Fransa arasında imzalanan ticaret antlaşmasına öteki Zollverein üyeleri de katıldı; Orta ve Batı Avrupa'da geniş bir serbest ticaret bölgesi doğdu.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO Jahreschronik «1862» (dhm.de/lemo/jahreschronik/1862) — «29. März 1862: preußisch-französischer Handelsvertrag … Zollverein-Mitglieder traten bei»",
  ic_not:"" },

{ kimlik:"m-034195","toprak":false,  t:"1863-05-23", devlet:"almanya", b:"Lassalle Leipzig'de Allgemeiner Deutscher Arbeiterverein'i (ADAV) kurdu", tur:"siyaset", onem:3, dunya:2, kapsam:"ic", yer_id:"Leipzig",
  etiket:["siyaset","konu-siyasi","konu-toplumsal"],
  d:"Ferdinand Lassalle yerel işçi dernek ve komitelerinden Leipzig'de ADAV'ı kurdu; Almanya'nın ulusal ölçekli ilk işçi partisi sayılır.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO Jahreschronik «1863» (dhm.de/lemo/jahreschronik/1863) — «23. Mai 1863: ADAV, Leipzig, Ferdinand Lassalle»",
  ic_not:"Künye yok notu: 1863'te 'almanya' künyesi (Kaiserreich) henüz mevcut devlet değildir; alan Alman Konfederasyonu'na bağlıdır, ama olayın ulusal-Alman niteliği nedeniyle 'almanya' yazıldı (yaklaşıklık)." },

{ kimlik:"m-034201","toprak":true,  t:"1865-08-14", devlet:"prusya", b:"Gastein Sözleşmesi: Schleswig Prusya'ya, Holstein Avusturya'ya; Lauenburg Prusya ile kişisel birlik", tur:"antlasma", onem:4, dunya:3, kapsam:"ic", yer_id:"", yer_kon:[47.1153,13.1347], odak_yer:["Flensburg","Kiel"],
  etiket:["antlasma","diplomasi","konu-siyasi"],
  d:"Prusya ile Avusturya, Danimarka'dan alınan dukalıkların ortak yönetimini bölüştürdü: Schleswig Prusya idaresine, Holstein Avusturya idaresine verildi; Lauenburg Avusturya'ya tazminat ödenerek Prusya ile kişisel birlikle bağlandı.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO Jahreschronik «1865» (dhm.de/lemo/jahreschronik/1865) — «Gasteiner Konvention: 14. August 1865 … Schleswig/Holstein … Lauenburg Personalunion gegen Entschädigung»",
  ic_not:"7 Haziran 1866'da Prusya'nın Holstein'a girişi LeMO 1866 sayfasında Gastein Sözleşmesi'ne aykırı diye geçer." },

// ══ IV. 1866-1871 ═══════════════════════════════════════════════════

{ kimlik:"m-034202","toprak":false,  t:"1866-04-08", devlet:"prusya", b:"Prusya-İtalya Govone Antlaşması: Avusturya'ya karşı üç aylık ittifak", tur:"antlasma", onem:4, dunya:3, kapsam:"ic", yer_id:"Berlin",
  etiket:["antlasma","diplomasi","konu-siyasi"],
  d:"Prusya, İtalya ile üç ay süreli bir ittifak imzalayarak Avusturya'ya karşı İtalyan desteğini sağladı; ertesi gün (9 Nisan) Bundestag'a Konfederasyon reformu ve ulusal meclis seçimi önerdi.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO Jahreschronik «1866» (dhm.de/lemo/jahreschronik/1866) — «8.4.: Govone-Vertrag … auf drei Monate befristet»; 9.4. Bundesreform önerisi",
  ic_not:"" },

{ kimlik:"m-034205","toprak":false,  t:"1866-07-26", devlet:"prusya", b:"Nikolsburg Ön Barışı: Prusya ve Avusturya savaşı bitirdi", tur:"antlasma", onem:4, dunya:3, kapsam:"ic", yer_id:"", yer_kon:[48.8069,16.6384],
  etiket:["antlasma","diplomasi","konu-siyasi"],
  d:"Königgrätz'in ardından Prusya ve Avusturya, Bismarck'ın isteğiyle Nikolsburg'da (Mikulov) ön barışı imzaladı; kesin barış 23 Ağustos'ta Prag'da imzalandı.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO Jahreschronik «1866» (dhm.de/lemo/jahreschronik/1866) — «26.7.: Vorfrieden von Nikolsburg»",
  ic_not:"" },

{ kimlik:"m-034211","toprak":false,  t:"1867-02-12", devlet:"almanya", b:"Kuzey Alman Konfederasyonu kurucu Reichstag seçimi (genel erkek oy hakkı)", tur:"siyaset", onem:3, dunya:3, kapsam:"ic", yer_id:"Berlin",
  etiket:["siyaset","konu-siyasi"],
  d:"Kuzey Alman Konfederasyonu'nun kurucu Reichstag seçimleri 25 yaşını dolduran erkeklerin genel oy hakkıyla yapıldı; meclis 24 Şubat'ta anayasayı görüşmeye başladı.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO Jahreschronik «1867» (dhm.de/lemo/jahreschronik/1867) — «12.2.: Wahlen zum konstituierenden Reichstag … allgemeines Männerwahlrecht ab 25»; 24.2. görüşme",
  ic_not:"KÜNYE YOK: devlet:'almanya' yaklaşıklık (Kuzey Alman Konfederasyonu künyesi yok)." },

{ kimlik:"m-034212","toprak":true,  t:"1867-07-01", devlet:"almanya", b:"Kuzey Alman Konfederasyonu Anayasası yürürlüğe girdi; Prusya kralı federal başkan", tur:"anayasa", onem:4, dunya:3, kapsam:"ic", yer_id:"Berlin",
  etiket:["anayasa","siyaset","konu-siyasi"],
  d:"Çoğunlukla Bismarck'ın taslağına dayanan Kuzey Alman Konfederasyonu anayasası 1 Temmuz 1867'de yürürlüğe girdi; Prusya Kralı federal başkanlığı üstlendi. 14 Temmuz'da Wilhelm I, Bismarck'ı konfederasyon şansölyesi atadı.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO Jahreschronik «1867» (dhm.de/lemo/jahreschronik/1867) — «1.7.: Verfassung des Norddeutschen Bundes tritt in Kraft»; 14.7. Bismarck Bundeskanzler",
  ic_not:"KÜNYE YOK: devlet:'almanya' yaklaşıklık. Kabul günü 1867-04-16 ayrı kayıtlıdır; bu madde yürürlük günüdür." },

{ kimlik:"m-034213","toprak":false,  t:"1868-01-01", devlet:"almanya", b:"Zollverein'de Zollbundesrat ve Zollparlament kuruldu", tur:"ekonomi", onem:3, dunya:2, kapsam:"ic", yer_id:"Berlin",
  etiket:["ekonomi","siyaset","konu-ekonomi"],
  d:"8 Temmuz 1867 antlaşmalarına göre Zollverein'in elçiler konferansının yerini 1 Ocak 1868'de Zollbundesrat ve Zollparlament aldı.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO Jahreschronik «1868» (dhm.de/lemo/jahreschronik/1868) — «1.1.1868: Zollbundesrat und Zollparlament … Verträge vom 8. Juli 1867»",
  ic_not:"Sayfa Zollparlament'in ilk toplantı/seçim gününü vermez; madde yalnız kurumsal yürürlüğe girişin 1 Ocak 1868 olduğunu yazar." },

{ kimlik:"m-034219","toprak":false,  t:"1870-07-13", devlet:"prusya", b:"Ems Telgrafı: Bismarck kısaltılmış Emser Depesche'yi basına verdi", tur:"kriz", onem:5, dunya:4, kapsam:"ic", yer_id:"", yer_kon:[50.3352,7.7129],
  etiket:["diplomasi","siyaset","konu-siyasi"],
  d:"İspanya tahtına Hohenzollern adaylığı tartışmasında Fransız elçi Benedetti, Bad Ems'te Kral I. Wilhelm'den adaylığın bir daha yinelenmeyeceğine dair kalıcı söz istedi; kral reddetti ve olayı Bismarck'a telgrafla bildirdi. Bismarck aynı gün metni kısaltıp keskinleştirerek yayımladı; metin Almanya'da ve Fransa'da öfke uyandırdı. Fransa 19 Temmuz'da savaş ilan etti.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO Zeitstrahl «Emser Depesche» (dhm.de/lemo/kapitel/kaiserreich/aussenpolitik/emser-depesche) — 2.7. adaylık, 12.7. çekilme, 13.7. Ems ve yayım, 19.7. savaş ilanı; AÇILDI/OKUNDU: DHM LeMO Jahreschronik «1870» — 13.7. Bad Ems, Emser Depesche aynı gün basına",
  ic_not:"AÇILAMADI: http://www.documentarchiv.de/nzjh/ndbd/emser-depesche.html — SSL handshake failure (SSLV3_ALERT_HANDSHAKE_FAILURE); denenmiş tek kez, aşılmadı. Jahreschronik adaylığa ilişkin 6.7.'de Fransız savaş tehdidini yazar, Zeitstrahl 2.7.'de adaylığın açıklandığını yazar (farklı olgular). Telgrafı gönderenin Abeken olduğu yalnız arama özetinden (GHDI), sayfa açılmadı; maddeye girmedi." },

{ kimlik:"m-034222","toprak":true,  odak_yer:["Berlin","Münih"], t:"1870-11-15", devlet:"almanya", b:"Novemberverträge: Kuzey Alman Konfederasyonu ile güney devletleri Alman federal devleti için anlaştı", tur:"antlasma", onem:5, dunya:3, kapsam:"ic", yer_id:"",
  etiket:["antlasma","kurulus","konu-siyasi"],
  d:"15-25 Kasım 1870'de Kuzey Alman Konfederasyonu ile Baden, Hessen, Württemberg ve Bavyera Novemberverträge ile bir Alman federal devleti kurmakta anlaştı. 3 Aralık'ta Bavyera Kralı II. Ludwig 'Kaiserbrief' ile I. Wilhelm'in Alman İmparatoru olmasını önerdi; 9-10 Aralık'ta Kuzey Alman Reichstag'ı anlaşmaları onayladı ve 'Deutsches Reich' ile 'Deutscher Kaiser' adlarını kabul etti.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO Jahreschronik «1870» (dhm.de/lemo/jahreschronik/1870) — «15.-25.11.: Novemberverträge … 3.12.: Kaiserbrief … 9./10.12.: Reichstag billigt»",
  ic_not:"Sayfa 15-25 Kasım (on bir gün) verir; t ilk gün. İmzalanma yeri sayfada yok (yer_id boş). KÜNYE YOK: devlet:'almanya' yaklaşıklık. 18 Ocak 1871 ilanı ayrı kayıtlıdır." },

{ kimlik:"m-034227","toprak":false,  t:"1871-03-03", devlet:"almanya", b:"Alman İmparatorluğu'nun ilk Reichstag seçimi", tur:"siyaset", onem:3, dunya:2, kapsam:"ic", yer_id:"Berlin",
  etiket:["siyaset","konu-siyasi"],
  d:"İmparatorluğun ilk Reichstag seçimlerinde Ulusal Liberaller yaklaşık yüzde 30 oyla en büyük parti oldu.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO Jahreschronik «1871» (dhm.de/lemo/jahreschronik/1871) — «3. März: erste Reichstagswahl, Nationalliberale ~30 %»",
  ic_not:"Reich Anayasası'nın Reichstag'da kabulü sayfada 14 Nisan, yürürlük 4 Mayıs olarak geçer; kronoloji_almanya.js'teki 1871-04-16 kaydı (ilan günü) ile farklıdır, çelişki bu dosyada çözülmedi, o kayıt düzeltilmeli mi diye sorulabilir." }

];
