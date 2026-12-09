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

{ t:"1817-10-18", devlet:"alman-konfederasyonu", b:"Wartburg Festivali: Burschenschaft öğrencilerinin birlik ve özgürlük gösterisi", tur:"siyaset", onem:3, dunya:2, kapsam:"ic", yer_id:"Eisenach",
  etiket:["siyaset","konu-siyasi"],
  d:"Eisenach yakınındaki Wartburg'da Reform'un 300. yılı ve Leipzig Muharebesi'nin dördüncü yıldönümü vesilesiyle yaklaşık 500 Burschenschaft üyesi öğrenci ve profesör bir araya geldi; on bir üniversiteden katılım oldu. Toplantıda Alman birliği ve özgürlüğü istendi, gericilikle suçlanan bazı yazılar yakıldı; bu, yetkililerin dikkatini çekti.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO Jahreschronik «1817» (dhm.de/lemo/jahreschronik/1817) — Wartburgfest 18.-19. Ekim 1817, ~500 Burschenschaftler, 11 üniversite, 300. Reform yıldönümü, Leipzig'in 4. yıldönümü",
  ic_not:"LeMO Jahreschronik 18-19 Ekim 1817 (iki gün) verir; atlas t=18 Ekim (ilk gün). Arama özeti (LeMO Zeitstrahl, sayfa açılmadı) yalnız 18 Ekim der." },

{ t:"1832-05-27", devlet:"alman-konfederasyonu", b:"Hambach Festivali: Pfalz'da 20-30 bin kişilik ulusal birlik ve özgürlük gösterisi", tur:"siyaset", onem:4, dunya:3, kapsam:"ic", yer_id:"Neustadt an der Weinstraße",
  etiket:["siyaset","konu-siyasi"],
  d:"Neustadt an der Weinstraße yakınındaki Hambach Şatosu'nda 20-30 bin kişi toplandı; konuşmacılar ulusal birlik, düşünce, basın ve toplanma özgürlüğü ile prenslik yönetiminin sona ermesini istedi. Festival, 1848 devrimine giden Vormärz döneminin başlangıcı sayılır. Bavyera'nın yasak girişimi tutmadı; Alman Konfederasyonu sonradan baskı önlemleri aldı.",
  kaynak:"AÇILDI/OKUNDU: bpb «Vor 190 Jahren: Hambacher Fest» (bpb.de/kurz-knapp/hintergrund-aktuell/508682/vor-190-jahren-hambacher-fest/) — 26. ve 27. Mayıs 1832, 20-30 bin katılımcı; AÇILDI/OKUNDU: DHM LeMO Zeitstrahl «Das Hambacher Fest 1832» (dhm.de/lemo/kapitel/vormaerz-und-revolution/der-deutsche-bund/das-hambacher-fest-1832) — 27.-30. Mayıs 1832; LeMO Jahreschronik «1832» — 27.-30.5.",
  ic_not:"ÇELİŞKİ: bpb 26-27 Mayıs 1832; LeMO (Zeitstrahl ve Jahreschronik) 27-30 Mayıs 1832. İki kaynakta ortak gün 27 Mayıs (pazar, ana kutlama günü) olduğu için t=27 Mayıs. Katılımcı sayısı iki kaynakta 20.000-30.000 ile tutarlı." },

{ t:"1832-07-05", devlet:"alman-konfederasyonu", b:"Alman Konfederasyonu Meclisi (Bundestag) basın ve dernek özgürlüğünü kısıtladı", tur:"kanun", onem:3, dunya:2, kapsam:"ic", yer_id:"Frankfurt",
  etiket:["siyaset","hukuk","konu-siyasi","konu-hukuk"],
  d:"Hambach'ın ardından Frankfurt'taki Bundestag sansürü sertleştirdi ve dernek ile toplanma özgürlüğünü tamamen bastırdı; Baden'in liberal basın yasasının federal hukukla çeliştiğine hükmetti ve Büyük Dük Leopold'un yasayı geri çekmesi gerekti.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO Jahreschronik «1832» (dhm.de/lemo/jahreschronik/1832) — «5.7.: Der Bundestag in Frankfurt schränkt die Pressefreiheit … ein»",
  ic_not:"Sayfa «Sechs Artikel» adını anmaz; madde yalnız sayfadaki olguyu yazar (karar adı eklenmedi)." },

{ t:"1837-11-18", devlet:"hannover", b:"Göttinger Sieben: Hannover'de anayasanın askıya alınmasına profesör protestosu", tur:"siyaset", onem:3, dunya:2, kapsam:"ic", yer_id:"Göttingen",
  etiket:["siyaset","konu-siyasi"],
  d:"Kral Ernst August 1 Kasım 1837'de Hannover Krallığı'nın anayasasını kaldırınca Göttingen'de yedi profesör (Albrecht, Dahlmann, Ewald, Gervinus, Jacob ve Wilhelm Grimm, Weber) 18 Kasım'da açıkça protesto etti. Kral onları görevden aldı; olay Almanya'da büyük yankı yaptı.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO Jahreschronik «1837» (dhm.de/lemo/jahreschronik/1837) — anayasanın kaldırılması 1.11.1837; 18.11.1837 yedi profesörün protestosu; görevden alma tarihi sayfada yok",
  ic_not:"Görevden alma günü sayfada yok; madde yalnız 18 Kasım protestosuna bağlı. Hannover-Britanya kişisel birliği 1837-06-20 (kronoloji_almanya.js) ayrı kayıtlıdır." },

// ══ II. 1848-1849 DEVRİMİ VE SONRASI ═════════════════════════════════

{ t:"1848-03-05", devlet:"alman-konfederasyonu", b:"Heidelberg Toplantısı: Frankfurt'ta Vorparlament toplanmasının kararı", tur:"siyaset", onem:3, dunya:2, kapsam:"ic", yer_id:"Heidelberg",
  etiket:["siyaset","konu-siyasi"],
  d:"Muhalefet milletvekilleri Heidelberg'de toplanarak Frankfurt am Main'de bir Vorparlament (ön meclis) toplanması kararını aldı; bu karar ulusal meclis seçimlerine giden yolu açtı.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO Jahreschronik «1848» (dhm.de/lemo/jahreschronik/1848) — «5.3.: Heidelberger Versammlung … Vorparlament in Frankfurt»",
  ic_not:"" },

{ t:"1848-03-24", devlet:"prusya", b:"Schleswig-Holstein'de Danimarka'dan bağımsızlık ilanı (Erhebung)", tur:"siyaset", onem:4, dunya:2, kapsam:"ic", yer_id:"Kiel",
  etiket:["siyaset","savas","konu-siyasi"],
  d:"Schleswig-Holstein Danimarka'dan ayrıldığını ilan etti; Alman Konfederasyonu bunu 12 Nisan'da tanıdı ve Schleswig'den Danimarka birliklerinin zorla çıkarılmasına karar verdi. Bu, Alman-Danimarka savaşının (1848-1851) başlangıcıdır.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO Jahreschronik «1848» (dhm.de/lemo/jahreschronik/1848) — 24.3. Schleswig-Holstein Erhebung; 12.4. Bundestag kararı",
  ic_not:"devlet:'prusya' yaklaşıklıktır: Schleswig-Holstein hareketine ayrı künye yok; savaşı Prusya birlikleri yürüttü. Sayfa 12 Nisan'ı Konfederasyon tanıması ve zorla çıkarma kararı olarak verir (iki olgu ayrı gün değil, aynı satır)." },

{ t:"1848-03-31", devlet:"alman-konfederasyonu", b:"Frankfurt Vorparlamentosu toplandı", tur:"siyaset", onem:4, dunya:2, kapsam:"ic", yer_id:"Frankfurt",
  etiket:["siyaset","konu-siyasi"],
  d:"Frankfurt'taki Paulskirche'de 31 Mart-3 Nisan 1848 arasında toplanan Vorparlament, kurucu bir Ulusal Meclis için seçim yapılmasına karar verdi.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO Jahreschronik «1848» (dhm.de/lemo/jahreschronik/1848) — «31.3.-3.4.: Vorparlament … Paulskirche»",
  ic_not:"Toplantı 31.3.-3.4. dört gün; t ilk gün." },

{ t:"1848-06-28", devlet:"alman-konfederasyonu", b:"Frankfurt Ulusal Meclisi Arşidük Johann'ı Reichsverweser seçti", tur:"siyaset", onem:4, dunya:2, kapsam:"ic", yer_id:"Frankfurt",
  etiket:["siyaset","konu-siyasi"],
  d:"Ulusal Meclis, geçici merkezî yürütme için Arşidük Johann'ı geniş çoğunlukla Reichsverweser (imparatorluk naibi) seçti; tartışma 17-28 Haziran sürmüştü.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO Jahreschronik «1848» (dhm.de/lemo/jahreschronik/1848) — «28.6.: … Erzherzog Johann zum Reichsverweser gewählt»; görüşme 17.-28.6.",
  ic_not:"" },

{ t:"1848-08-26", devlet:"prusya", b:"Malmö Ateşkesi: Prusya Danimarka ile ateşkes imzaladı", tur:"antlasma", onem:3, dunya:2, kapsam:"ic", yer_id:"Malmö",
  etiket:["antlasma","savas","konu-siyasi"],
  d:"İngiltere ve Rusya'nın baskısıyla Prusya, Danimarka ile Malmö'de ateşkes imzaladı. Frankfurt Ulusal Meclisi 5 Eylül'de reddetti, 16 Eylül'de kabul etti; bu çelişki Frankfurt'ta Eylül ayaklanmasına yol açtı.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO Jahreschronik «1848» (dhm.de/lemo/jahreschronik/1848) — «26.8.: … Waffenstillstand von Malmö»; 5.9. ret, 16.9. kabul",
  ic_not:"" },

{ t:"1848-09-17", devlet:"alman-konfederasyonu", b:"Frankfurt Eylül Ayaklanması: Malmö Ateşkesi tepkisi, iki milletvekili öldürüldü", tur:"isyan", onem:3, dunya:2, kapsam:"ic", yer_id:"Frankfurt",
  etiket:["isyan","siyaset","konu-siyasi"],
  d:"Malmö Ateşkesi'nin kabulüne tepki olarak Frankfurt'ta çıkan ayaklanmada muhafazakâr milletvekilleri Felix von Lichnowsky ve Hans von Auerswald öldürüldü; Prusya ve Avusturya birlikleri ayaklanmayı bastırdı.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO Jahreschronik «1848» (dhm.de/lemo/jahreschronik/1848) — «17./18.9.: Septemberaufstand»",
  ic_not:"Sayfa 17./18. Eylül verir (iki gün); t ilk gün. Ölümlerin hangi günde olduğu sayfada ayrılmaz." },

{ t:"1849-04-28", devlet:"prusya", b:"IV. Friedrich Wilhelm imparatorluk tacını kesin olarak reddetti", tur:"siyaset", onem:5, dunya:3, kapsam:"ic", yer_id:"Berlin",
  etiket:["siyaset","konu-siyasi"],
  d:"3 Nisan'daki koşullu ret sonrası kral 28 Nisan 1849'da imparatorluk onurunu kesin biçimde reddetti. Bunun üzerine Reichsministerpräsident Heinrich von Gagern 10 Mayıs'ta istifa etti.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO Jahreschronik «1849» (dhm.de/lemo/jahreschronik/1849) — «28. April: Endgültige Ablehnung»; Gagern istifası 10 Mayıs",
  ic_not:"3 Nisan 1849 koşullu ret ayrı maddede (kronoloji_almanya.js) kayıtlıdır." },

{ t:"1849-05-26", devlet:"prusya", b:"Üç Kral İttifakı (Dreikönigsbündnis): Prusya, Hannover, Saksonya birlik politikasında anlaştı", tur:"antlasma", onem:3, dunya:2, kapsam:"ic", yer_id:"Berlin",
  etiket:["antlasma","siyaset","konu-siyasi"],
  d:"Hannover ve Saksonya, küçük-Alman birleşmesini Prusya önderliğinde hedefleyen birlik politikasını kabul etti; ittifak sonradan Erfurt Birliği girişiminin dayanağı oldu.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO Jahreschronik «1849» (dhm.de/lemo/jahreschronik/1849) — «26. Mai: Dreikönigsbündnis … Hannover und Saxony … kleindeutsche Einigung»",
  ic_not:"1850 sayfası ittifaktan söz etmez; madde 1849 sayfasına dayanır." },

{ t:"1850-03-20", devlet:"prusya", b:"Erfurt Birlik Parlamentosu toplandı (küçük-Alman birlik anayasası)", tur:"siyaset", onem:3, dunya:2, kapsam:"ic", yer_id:"Erfurt",
  etiket:["siyaset","anayasa","konu-siyasi"],
  d:"Erfurt Unionsparlament 20 Mart-29 Nisan 1850 arasında Prusya önderliğinde küçük-Alman bir devlet öngören birlik anayasasını görüştü. Girişim, Avusturya'nın direnişi ve 29 Kasım 1850 Olmütz ile çöktü.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO Jahreschronik «1850» (dhm.de/lemo/jahreschronik/1850) — «20.3.-29.4.: Erfurter Unionsparlament»",
  ic_not:"Aynı sayfada Prusya anayasasının 31 Ocak 1850'de yürürlüğe girdiği de yer alır (madde yazılmadı)." },

{ t:"1850-09-01", devlet:"alman-konfederasyonu", b:"Alman Konfederasyonu Meclisi Prusya'sız Frankfurt'ta yeniden çalışmaya başladı", tur:"siyaset", onem:3, dunya:2, kapsam:"ic", yer_id:"Frankfurt",
  etiket:["siyaset","konu-siyasi"],
  d:"Avusturya'nın öncülüğünde Bundestag, Prusya ve müttefikleri olmadan Frankfurt'ta çalışmaya yeniden başladı; bu, Olmütz'e giden yolda Konfederasyon'un eski düzeninin geri getirilmesi adımıdır. Prusya elçisi Olmütz'den sonra Bundestag'a döndü.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO Jahreschronik «1850» (dhm.de/lemo/jahreschronik/1850) — «1.9.: Der Bundestag … nimmt in Frankfurt ohne Preußen … seine Arbeit wieder auf»",
  ic_not:"" },

{ t:"1850-12-23", devlet:"alman-konfederasyonu", b:"Dresden Konferansları başladı: Alman Konfederasyonu'nu reform girişimi", tur:"diplomasi", onem:2, dunya:1, kapsam:"ic", yer_id:"Dresden",
  etiket:["diplomasi","siyaset","konu-siyasi"],
  d:"Konfederasyon'un yeniden düzenlenmesi için Dresden Konferansları 23 Aralık 1850'de başladı ve Mayıs 1851'e kadar sürdü; somut bir reform çıkmadı.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO Jahreschronik «1850» (dhm.de/lemo/jahreschronik/1850) — «23.12.: Dresdener Konferenzen … bis Mai 1851»",
  ic_not:"Sayfa sonucun reformsuz kaldığını yazmaz; 'somut reform çıkmadı' ifadesi madde metnindedir ve sayfadan teyitsizdir (Olmütz sonrası Konfederasyon eski düzende kaldı)." },

// ══ III. 1859-1865 ════════════════════════════════════════════════════

{ t:"1859-09-16", devlet:"prusya", b:"Frankfurt'ta Deutscher Nationalverein kuruldu", tur:"siyaset", onem:3, dunya:2, kapsam:"ic", yer_id:"Frankfurt",
  etiket:["siyaset","konu-siyasi"],
  d:"İtalyan Società Nazionale'yi örnek alan Deutscher Nationalverein Frankfurt am Main'de kuruldu; Avusturya'sız, Prusya önderliğinde küçük-Alman ulus devleti isteyenleri bir araya getirdi.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO Jahreschronik «1859» (dhm.de/lemo/jahreschronik/1859) — «16.9.1859: … Deutscher Nationalverein»",
  ic_not:"devlet:'prusya' yaklaşıklık: derneğin ayrı künyesi yok, programı Prusya önderliğidir." },

{ t:"1862-03-29", devlet:"prusya", b:"Prusya-Fransa Ticaret Antlaşması; Zollverein üyeleri de katıldı", tur:"ekonomi", onem:3, dunya:2, kapsam:"ic", yer_id:"Berlin",
  etiket:["ekonomi","antlasma","konu-ekonomi"],
  d:"Prusya ile Fransa arasında imzalanan ticaret antlaşmasına öteki Zollverein üyeleri de katıldı; Orta ve Batı Avrupa'da geniş bir serbest ticaret bölgesi doğdu ve Zollverein içinde Prusya'nın ağırlığı arttı.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO Jahreschronik «1862» (dhm.de/lemo/jahreschronik/1862) — «29. März 1862: preußisch-französischer Handelsvertrag … Zollverein-Mitglieder traten bei»",
  ic_not:"Madde metnindeki 'Prusya'nın ağırlığı arttı' yorumu sayfadan okunmadı (çıkarım); sayfa yalnız antlaşma ve serbest ticaret bölgesini yazar." },

{ t:"1863-05-23", devlet:"almanya", b:"Lassalle Leipzig'de Allgemeiner Deutscher Arbeiterverein'i (ADAV) kurdu", tur:"siyaset", onem:3, dunya:2, kapsam:"ic", yer_id:"Leipzig",
  etiket:["siyaset","konu-siyasi","konu-toplumsal"],
  d:"Ferdinand Lassalle yerel işçi dernek ve komitelerinden Leipzig'de ADAV'ı kurdu; Almanya'nın ulusal ölçekli ilk işçi partisi sayılır.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO Jahreschronik «1863» (dhm.de/lemo/jahreschronik/1863) — «23. Mai 1863: ADAV, Leipzig, Ferdinand Lassalle»",
  ic_not:"Künye yok notu: 1863'te 'almanya' künyesi (Kaiserreich) henüz mevcut devlet değildir; alan Alman Konfederasyonu'na bağlıdır, ama olayın ulusal-Alman niteliği nedeniyle 'almanya' yazıldı (yaklaşıklık)." },

{ t:"1863-08-16", devlet:"habsburg", b:"Frankfurt Prensler Kongresi (Fürstentag): Avusturya'nın Konfederasyon reformu tasarısı", tur:"diplomasi", onem:3, dunya:2, kapsam:"ic", yer_id:"Frankfurt",
  etiket:["diplomasi","siyaset","konu-siyasi"],
  d:"Alman prensleri Konfederasyon'un reformunu görüşmek üzere 16 Ağustos-1 Eylül 1863'te Frankfurt'ta toplandı. Avusturya'nın reform önerisi başarısız oldu; Prusya kralı Bismarck'ın ısrarıyla toplantıya gitmedi.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO Jahreschronik «1863» (dhm.de/lemo/jahreschronik/1863) — «Fürstentag Frankfurt (16.8.-1.9.1863)»",
  ic_not:"" },

{ t:"1864-04-18", devlet:"prusya", b:"Prusya birlikleri Düppel Siperleri'ni aldı", tur:"savas", onem:3, dunya:2, kapsam:"ic", yer_id:"Sønderborg",
  etiket:["askeri","savas","konu-askeri"],
  d:"II. Schleswig Savaşı'nda Prusya birlikleri Düppel (Dybbøl) mevzilerinde Danimarka kuvvetlerine kesin bir zafer kazandı; 28 Haziran'da Alsen adasına çıkarma yapıldı ve savaş 30 Ekim Viyana Barışı ile bitti.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO Jahreschronik «1864» (dhm.de/lemo/jahreschronik/1864) — «18. April: Düppel … entscheidender Sieg»",
  ic_not:"Alsen çıkarması için sayfa 28 Haziran, resim yazısı 29 Haziran verir (bir gün fark); bu madde yalnız Düppel'e dayanır." },

{ t:"1865-08-14", devlet:"prusya", b:"Gastein Sözleşmesi: Schleswig Prusya'ya, Holstein Avusturya'ya; Lauenburg Prusya ile kişisel birlik", tur:"antlasma", onem:4, dunya:3, kapsam:"ic", yer_id:"Bad Gastein",
  etiket:["antlasma","diplomasi","konu-siyasi"],
  d:"Prusya ile Avusturya, Danimarka'dan alınan dukalıkların ortak yönetimini bölüştürdü: Schleswig Prusya idaresine, Holstein Avusturya idaresine verildi; Lauenburg Avusturya'ya tazminat ödenerek Prusya ile kişisel birlikle bağlandı. Sözleşme Prusya-Avusturya ilişkilerinde gerilimi ertelemiş, 1866 savaşının zeminini hazırlamıştır.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO Jahreschronik «1865» (dhm.de/lemo/jahreschronik/1865) — «Gasteiner Konvention: 14. August 1865 … Schleswig/Holstein … Lauenburg Personalunion gegen Entschädigung»",
  ic_not:"Madde metninin son cümlesi ('gerilimi ertelemiş…zemin') sayfada yok, bağlam yorumudur; sayfa yalnız sözleşmenin içeriğini ve gününü yazar. 7 Haziran 1866'da Prusya'nın Holstein'a girişi (LeMO 1866) sözleşmeyi bozdu. Salzburg onayı arama özetinden, sayfa açılmadı." },

// ══ IV. 1866-1871 ═══════════════════════════════════════════════════

{ t:"1866-04-08", devlet:"prusya", b:"Prusya-İtalya Govone Antlaşması: Avusturya'ya karşı üç aylık ittifak", tur:"antlasma", onem:4, dunya:3, kapsam:"ic", yer_id:"Berlin",
  etiket:["antlasma","diplomasi","konu-siyasi"],
  d:"Prusya, İtalya ile üç ay süreli bir ittifak imzalayarak Avusturya'ya karşı İtalyan desteğini sağladı; ertesi gün (9 Nisan) Bundestag'a Konfederasyon reformu ve ulusal meclis seçimi önerdi.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO Jahreschronik «1866» (dhm.de/lemo/jahreschronik/1866) — «8.4.: Govone-Vertrag … auf drei Monate befristet»; 9.4. Bundesreform önerisi",
  ic_not:"" },

{ t:"1866-06-14", devlet:"alman-konfederasyonu", b:"Bundestag Prusya'ya karşı Bundesexekution kararı aldı; Prusya Konfederasyon'dan çıktı", tur:"kriz", onem:5, dunya:3, kapsam:"ic", yer_id:"Frankfurt",
  etiket:["siyaset","savas","konu-siyasi"],
  d:"Prusya'nın 7 Haziran'da Avusturya yönetimindeki Holstein'a girmesinin ardından Bundestag 9'a karşı 6 oyla Prusya'ya karşı federal infaz (Bundesexekution) kararı aldı; Prusya Konfederasyon'dan çıktığını bildirdi. 21 Haziran'da Prusya'nın savaş ilanı duyuruldu ve Alman Savaşı başladı.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO Jahreschronik «1866» (dhm.de/lemo/jahreschronik/1866) — «14.6.: Der Bundestag beschließt mit 9 zu 6 Stimmen die Bundesexekution gegen Preußen; Preußen tritt aus»; 7.6. Holstein; 21.6. savaş ilanı",
  ic_not:"Sayfa Sachsen'in işgalini anmaz; madde yazılmadı. Alman Konfederasyonu'nun hukuken dağılışı Prag Barışı (1866-08-23) ile kayıtlıdır." },

{ t:"1866-07-26", devlet:"prusya", b:"Nikolsburg Ön Barışı: Prusya ve Avusturya savaşı bitirdi", tur:"antlasma", onem:4, dunya:3, kapsam:"ic", yer_id:"Mikulov",
  etiket:["antlasma","diplomasi","konu-siyasi"],
  d:"Königgrätz'in ardından Prusya ve Avusturya, Bismarck'ın isteğiyle Nikolsburg'da (Mikulov) ön barışı imzaladı; kesin barış 23 Ağustos'ta Prag'da imzalandı.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO Jahreschronik «1866» (dhm.de/lemo/jahreschronik/1866) — «26.7.: Vorfrieden von Nikolsburg»",
  ic_not:"" },

{ t:"1866-08-18", devlet:"almanya", b:"Prusya ve kuzey Alman devletleri Kuzey Alman Konfederasyonu'nu kurmak için antlaşma imzaladı", tur:"kurulus", onem:4, dunya:3, kapsam:"ic", yer_id:"Berlin",
  etiket:["kurulus","antlasma","konu-siyasi"],
  d:"Prusya ile küçük kuzey Alman devletleri 18 Ağustos 1866'da Kuzey Alman Konfederasyonu'nun (Norddeutscher Bund) kuruluşu için antlaşmalar imzaladı. Güney devletleriyle (Württemberg, Baden 13/17 Ağustos; Bavyera 22 Ağustos) ayrı barış ve ittifaklar yapıldı.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO Jahreschronik «1866» (dhm.de/lemo/jahreschronik/1866) — «18.8.: … Verträge zur Gründung des Norddeutschen Bundes»; 13./17.8. Württemberg-Baden; 22.8. Bavyera",
  ic_not:"KÜNYE YOK: Kuzey Alman Konfederasyonu için devletler.js'te künye yok; 'almanya' (Kaiserreich) yazıldı, yaklaşıklıktır. Anayasa kabulü 1867-04-16 (kronoloji_almanya.js)." },

{ t:"1867-02-12", devlet:"almanya", b:"Kuzey Alman Konfederasyonu kurucu Reichstag seçimi (genel erkek oy hakkı)", tur:"siyaset", onem:3, dunya:3, kapsam:"ic", yer_id:"Berlin",
  etiket:["siyaset","konu-siyasi"],
  d:"Kuzey Alman Konfederasyonu'nun kurucu Reichstag seçimleri 25 yaşını dolduran erkeklerin genel oy hakkıyla yapıldı; meclis 24 Şubat'ta anayasayı görüşmeye başladı.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO Jahreschronik «1867» (dhm.de/lemo/jahreschronik/1867) — «12.2.: Wahlen zum konstituierenden Reichstag … allgemeines Männerwahlrecht ab 25»; 24.2. görüşme",
  ic_not:"KÜNYE YOK: devlet:'almanya' yaklaşıklık (Kuzey Alman Konfederasyonu künyesi yok)." },

{ t:"1867-07-01", devlet:"almanya", b:"Kuzey Alman Konfederasyonu Anayasası yürürlüğe girdi; Prusya kralı federal başkan", tur:"anayasa", onem:4, dunya:3, kapsam:"ic", yer_id:"Berlin",
  etiket:["anayasa","siyaset","konu-siyasi"],
  d:"Çoğunlukla Bismarck'ın taslağına dayanan Kuzey Alman Konfederasyonu anayasası 1 Temmuz 1867'de yürürlüğe girdi; Prusya Kralı federal başkanlığı üstlendi. 14 Temmuz'da Wilhelm I, Bismarck'ı konfederasyon şansölyesi atadı.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO Jahreschronik «1867» (dhm.de/lemo/jahreschronik/1867) — «1.7.: Verfassung des Norddeutschen Bundes tritt in Kraft»; 14.7. Bismarck Bundeskanzler",
  ic_not:"KÜNYE YOK: devlet:'almanya' yaklaşıklık. Kabul günü 1867-04-16 ayrı kayıtlıdır; bu madde yürürlük günüdür." },

{ t:"1868-01-01", devlet:"almanya", b:"Zollverein'de Zollbundesrat ve Zollparlament kuruldu", tur:"ekonomi", onem:3, dunya:2, kapsam:"ic", yer_id:"Berlin",
  etiket:["ekonomi","siyaset","konu-ekonomi"],
  d:"8 Temmuz 1867 antlaşmalarına göre Zollverein'in elçiler konferansının yerini 1 Ocak 1868'de Zollbundesrat ve Zollparlament aldı; güney Alman devletlerini de içeren ortak bir ekonomik parlamento doğdu.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO Jahreschronik «1868» (dhm.de/lemo/jahreschronik/1868) — «1.1.1868: Zollbundesrat und Zollparlament … Verträge vom 8. Juli 1867»",
  ic_not:"Sayfa Zollparlament'in ilk toplantı/seçim gününü vermez; madde yalnız kurumsal yürürlüğe girişin 1 Ocak 1868 olduğunu yazar. 'Güney devletlerini de içeren' ifadesi sayfada yok (çıkarım)." },

{ t:"1870-07-13", devlet:"prusya", b:"Ems Telgrafı: Bismarck kısaltılmış Emser Depesche'yi basına verdi", tur:"kriz", onem:5, dunya:4, kapsam:"ic", yer_id:"Bad Ems",
  etiket:["diplomasi","siyaset","konu-siyasi"],
  d:"İspanya tahtına Hohenzollern adaylığı tartışmasında Fransız elçi Benedetti, Bad Ems'te Kral I. Wilhelm'den adaylığın bir daha yinelenmeyeceğine dair kalıcı söz istedi; kral reddetti ve olayı Bismarck'a telgrafla bildirdi. Bismarck aynı gün metni kısaltıp keskinleştirerek yayımladı; metin Almanya'da ve Fransa'da öfke uyandırdı. Fransa 19 Temmuz'da savaş ilan etti.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO Zeitstrahl «Emser Depesche» (dhm.de/lemo/kapitel/kaiserreich/aussenpolitik/emser-depesche) — 2.7. adaylık, 12.7. çekilme, 13.7. Ems ve yayım, 19.7. savaş ilanı; AÇILDI/OKUNDU: DHM LeMO Jahreschronik «1870» — 13.7. Bad Ems, Emser Depesche aynı gün basına",
  ic_not:"AÇILAMADI: http://www.documentarchiv.de/nzjh/ndbd/emser-depesche.html — SSL handshake failure (SSLV3_ALERT_HANDSHAKE_FAILURE); denenmiş tek kez, aşılmadı. Jahreschronik adaylığa ilişkin 6.7.'de Fransız savaş tehdidini yazar, Zeitstrahl 2.7.'de adaylığın açıklandığını yazar (farklı olgular). Telgrafı gönderenin Abeken olduğu yalnız arama özetinden (GHDI), sayfa açılmadı; maddeye girmedi." },

{ t:"1870-11-15", devlet:"almanya", b:"Novemberverträge: Kuzey Alman Konfederasyonu ile güney devletleri Alman federal devleti için anlaştı", tur:"antlasma", onem:5, dunya:3, kapsam:"ic", yer_id:"",
  etiket:["antlasma","kurulus","konu-siyasi"],
  d:"15-25 Kasım 1870'de Kuzey Alman Konfederasyonu ile Baden, Hessen, Württemberg ve Bavyera Novemberverträge ile bir Alman federal devleti kurmakta anlaştı. 3 Aralık'ta Bavyera Kralı II. Ludwig 'Kaiserbrief' ile I. Wilhelm'in Alman İmparatoru olmasını önerdi; 9-10 Aralık'ta Kuzey Alman Reichstag'ı anlaşmaları onayladı ve 'Deutsches Reich' ile 'Deutscher Kaiser' adlarını kabul etti.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO Jahreschronik «1870» (dhm.de/lemo/jahreschronik/1870) — «15.-25.11.: Novemberverträge … 3.12.: Kaiserbrief … 9./10.12.: Reichstag billigt»",
  ic_not:"Sayfa 15-25 Kasım (on bir gün) verir; t ilk gün. İmzalanma yeri sayfada yok (yer_id boş). KÜNYE YOK: devlet:'almanya' yaklaşıklık. 18 Ocak 1871 ilanı ayrı kayıtlıdır." },

{ t:"1871-03-03", devlet:"almanya", b:"Alman İmparatorluğu'nun ilk Reichstag seçimi", tur:"siyaset", onem:3, dunya:2, kapsam:"ic", yer_id:"Berlin",
  etiket:["siyaset","konu-siyasi"],
  d:"İmparatorluğun ilk Reichstag seçimlerinde Ulusal Liberaller yaklaşık yüzde 30 oyla en büyük parti oldu.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO Jahreschronik «1871» (dhm.de/lemo/jahreschronik/1871) — «3. März: erste Reichstagswahl, Nationalliberale ~30 %»",
  ic_not:"Reich Anayasası'nın Reichstag'da kabulü sayfada 14 Nisan, yürürlük 4 Mayıs olarak geçer; kronoloji_almanya.js'teki 1871-04-16 kaydı (ilan günü) ile farklıdır, çelişki bu dosyada çözülmedi, o kayıt düzeltilmeli mi diye sorulabilir." }

];
