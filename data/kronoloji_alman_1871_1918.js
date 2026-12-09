// =====================================================================
// ALMANYA 1871-1918 — KRONOLOJİ (Alman İmparatorluğu / Kaiserreich)
// =====================================================================
// window.KRONOLOJI_ALMAN_1871_1918 — Almanya-A6 · 9 Aralık 2026.
// data/devletler.js'e ve index.html'e DOKUNULMADI. `kimlik` alanı YAZILMADI (araç verir).
//
// KÜNYE YOK NOTU: Kaiserreich için devletler.js'te ayrı künye yoktur; maddelerde
// `devlet:"almanya"` yazıldı (yaklaşıklık). Prusya'ya özgü madde `devlet:"prusya"`.
//
// MÜKERRER TARAMASI (data/kronoloji*.js, olaylar*.js, devletler.js gömülü kronolojiler):
// ZATEN VAR, YAZILMADI: Kulturkampf Mayıs Yasaları 1873-05-11 · Sozialistengesetz 1878-10-19 ·
// Sağlık sigortası 1883-06-15 · Berlin Kongo Konferansı 1884-11-15 · Genel Senet 1885-02-26 ·
// II. Wilhelm tahta çıkışı 1888-06-15 · Bismarck'ın görevden alınması 1890-03-20 · Şam ziyareti
// 1898-11-08 · Bağdat Demiryolu Antlaşması 1903-03-05 · Herero 1904-01-12 (devletler.js) ·
// Tanca 1905-03-31 · Algeciras 1906-04-07 (kronoloji_cok_fas) · Agadir 1911-07-01 · Liman von Sanders
// 1913-12-14 · Osmanlı-Alman ittifakı 1914-08-02 · Belçika işgali 1914-08-04 · Almanya'nın Fransa'ya
// savaş ilanı 1914-08-03 (kronoloji_fransa) · Tannenberg 1914-08-30 · Marne 1914-09-05
// (kronoloji_fransa) · Verdun 1916-02-21 · Jutland 1916-05-31 · Somme 1916-07-01
// (kronoloji_ingiltere) · ABD'nin savaş ilanı 1917-04-06 · Brest-Litovsk 1918-03-03 · Bahar Taarruzu
// 1918-03-21 · Wilhelm'in tahttan çekilişi 1918-11-09 · Compiègne 1918-11-11 · Dreibund 1882-05-20
// (kronoloji_italya) · Zweibund 1879-10-07 (kronoloji_habsburg) · Helgoland-Zanzibar 1890-07-01 ·
// Kiautschou 1898-03-06 · Samoa 1899-12-02. Zabern'in yalnız "1913 sonu" yıl kaydı devletler.js'te var;
// gün taşıyan madde burada yazıldı.
//
// KAYNAK DİSİPLİNİ: "AÇILDI/OKUNDU" = sayfa WebFetch ile bu oturumda açılıp gün sayfadan okundu
// (DHM LeMO Jahreschronik, LeMO konu sayfası, TDV, archives.gov). WebFetch özet/parafraz döndürdüğü
// için d: metinleri yalnız sayfanın söylediğini taşır. Başlık/UA taklidi yok; Vikipedi dayanak değil.
// Açılamayan: https://avalon.law.yale.edu/20th_century/zimmermann.asp — açılamadı: HTTP 404.
// history.state.gov: arama sonucunda çıkmadı, açılmadı (okunmadı).
// Gün takvimi: LeMO Jahreschronik Batı (Gregoryen) günleri verir; Rusya'yla ilgili 1917-12-05
// maddesinde LeMO'nun hangi takvimi verdiği sayfada belirtilmemiş (Almanya-Rusya ateşkesi, Gregoryen
// kabul edildi; Jülyen karşılığı doğrulanmadı).
// =====================================================================

window.KRONOLOJI_ALMAN_1871_1918 = [

{ t:"1871-07-08", devlet:"prusya", b:"Prusya Kültür Bakanlığı'nın Katolik dairesinin kaldırılması — Kulturkampf'ın başlangıcı", tur:"din", onem:3, dunya:2, kapsam:"ic", yer_id:"Berlin",
  etiket:["siyaset","din","konu-siyasi"],
  d:"Prusya Kültür Bakanlığı'nın Katolik dairesi kaldırıldı; sayfa bunu devletle siyasî Katoliklik arasındaki 'Kulturkampf'ın başlangıcı olarak niteler.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO Jahreschronik «1871» (dhm.de/lemo/jahreschronik/1871) — 8.7.: Prusya Kültür Bakanlığı'nın Katolik dairesi kaldırılır, 'Beginn des Kulturkampfes'",
  ic_not:"Devlet kimliği Prusya (bakanlık Prusya'nındır). Kulturkampf'ın Mayıs Yasaları (1873-05-11) kronoloji_almanya.js'te ayrı kayıtlıdır." },

{ t:"1871-12-10", devlet:"almanya", b:"Kanzelparagraph yürürlüğe girdi — Kulturkampf'ın ilk devlet önlemlerinden", tur:"kanun", onem:3, dunya:2, kapsam:"ic", yer_id:"Berlin",
  etiket:["siyaset","hukuk","din","konu-siyasi","konu-hukuk"],
  d:"Kanzelparagraph imparatorluk yasası olarak yürürlüğe girdi. Ceza kanununa eklenen madde, kamu huzurunu tehlikeye sokan siyasî açıklamaların minberden yapılmasını cezalandırılabilir kıldı; sayfa onu siyasî Katoliklik karşıtı Kulturkampf'ın ilk devlet önlemlerinden biri sayar.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO Jahreschronik «1871» (dhm.de/lemo/jahreschronik/1871) — 10.12.: Kanzelparagraph Reich yasası olarak yürürlükte",
  ic_not:"Tek kaynak (LeMO); gün sayfadan okundu. Çift teyit yok." },

{ t:"1873-10-22", devlet:"almanya", b:"I. Wilhelm Schönbrunn Sözleşmesi'ne katıldı — Dreikaiserabkommen", tur:"ittifak", onem:3, dunya:3, kapsam:"dis", yer_id:"Berlin",
  etiket:["diplomasi","ittifak","konu-diplomasi"],
  d:"I. Wilhelm, Schönbrunn Sözleşmesi'ne katıldı; sözleşme Üç İmparator Anlaşması (Dreikaiserabkommen) haline geldi. Sayfaya göre amacı Fransa'yı yalnızlaştırmak ve Fransız-Rus ittifakını önlemekti.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO Jahreschronik «1873» (dhm.de/lemo/jahreschronik/1873) — 22.10.: Wilhelm I. tritt der Schönbrunner Konvention bei",
  ic_not:"Tek kaynak. Avusturya ve Rusya tarafının katılış günleri sayfada ayrı verilmedi; madde yalnız Wilhelm'in katılışına bağlıdır." },

{ t:"1887-06-18", devlet:"almanya", b:"Almanya-Rusya gizli Reasürans Antlaşması (Rückversicherungsvertrag)", tur:"antlasma", onem:4, dunya:3, kapsam:"dis", yer_id:"Berlin",
  etiket:["diplomasi","antlasma","konu-diplomasi"],
  d:"Almanya ve Rusya, üç yıllık karşılıklı tarafsızlık öngören gizli Reasürans Antlaşması'nı imzaladı; gizli protokol Rusya'nın Balkan çıkarlarını destekliyordu.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO Jahreschronik «1887» (dhm.de/lemo/jahreschronik/1887) — 18.6.: geheimer Rückversicherungsvertrag, 3 yıl, karşılıklı tarafsızlık, gizli protokol",
  ic_not:"Tek kaynak. Sayfa aynı yıl 23.4.: Rusya'nın Dreikaiservertrag'ın uzatılmasını reddettiğini de verir (ayrı madde yazılmadı)." },

{ t:"1890-03-27", devlet:"almanya", b:"Yeni hükümet Rusya ile Reasürans Antlaşması'nı uzatmayı reddetti", tur:"diplomasi", onem:4, dunya:3, kapsam:"dis", yer_id:"Berlin",
  etiket:["diplomasi","konu-diplomasi"],
  d:"Bismarck'ın görevden alınmasının ardından yeni hükümet, Rusya ile yapılan Reasürans Antlaşması'nın uzatılmasını reddetti; sayfa bunu Bismarck'ın ittifak sisteminden bilinçli bir ayrılış olarak niteler.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO Jahreschronik «1890» (dhm.de/lemo/jahreschronik/1890) — 27.3.: Rückversicherungsvertrag'ın uzatılmaması",
  ic_not:"Tek kaynak. Bismarck'ın görevden alınışı (1890-03-20) kronoloji_almanya.js'te kayıtlıdır." },

{ t:"1890-09-30", devlet:"almanya", b:"Sosyalistlere Karşı Yasa (Sozialistengesetz) sona erdi", tur:"kanun", onem:4, dunya:2, kapsam:"ic", yer_id:"Berlin",
  etiket:["siyaset","hukuk","konu-siyasi","konu-hukuk"],
  d:"Sosyalistlere Karşı Yasa'nın süresi doldu; uzatma girişimi Ocak ayında Reichstag'da başarısız olmuştu.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO Jahreschronik «1890» (dhm.de/lemo/jahreschronik/1890) — 30.9.: Sozialistengesetz läuft aus; Ocak'ta uzatma girişimi Reichstag'da geçmedi",
  ic_not:"Yasanın çıkışı (1878-10-19) kronoloji_almanya.js'tedir. Aynı sayfa 20.2.1890 Reichstag seçiminde SPD'nin %19,7 ile en çok oy aldığını verir (ayrı madde yazılmadı)." },

{ t:"1898-03-28", devlet:"almanya", b:"Tirpitz'in hazırladığı Birinci Filo Yasası Reichstag'ca kabul edildi", tur:"kanun", onem:4, dunya:4, kapsam:"dis", yer_id:"Berlin",
  etiket:["siyaset","askeri","konu-askeri"],
  d:"Tirpitz'in hazırladığı ilk Filo Yasası (Flottengesetz) Reichstag tarafından kabul edildi. Sayfa aynı yıl 30 Nisan'da filo inşasını desteklemek üzere Alman Filo Derneği'nin (Deutscher Flottenverein) kurulduğunu da verir.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO Jahreschronik «1898» (dhm.de/lemo/jahreschronik/1898) — 28.3.: 'Das von General Alfred von Tirpitz ausgearbeitete erste Flottengesetz wird vom Reichstag verabschiedet'",
  ic_not:"Ön araştırmada anılan 1898-04-10 günü bu sayfada yok; okunmadı, kullanılmadı. LeMO'nun 28 Mart günü Reichstag kabulünü verir; Kaiser onayı/ilan günü okunmadı." },

{ t:"1899-12-23", devlet:"almanya", b:"Bağdat Demiryolu için ön imtiyaz anlaşması", tur:"antlasma", onem:4, dunya:3, kapsam:"dis", yer_id:"",
  etiket:["diplomasi","ekonomi","antlasma","konu-diplomasi"],
  d:"Bağdat Demiryolu için ön imtiyaz anlaşması imzalandı; esas imtiyaz anlaşması 21 Ocak 1902'de imzalandı. Anlaşma 99 yıl süreliydi ve ilk otuz yıl dolunca devlete şirketin satın alınması hakkını veriyordu.",
  kaynak:"AÇILDI/OKUNDU: TDV İslâm Ansiklopedisi «Bağdat Demiryolu» (islamansiklopedisi.org.tr/bagdat-demiryolu) — '23 Aralık 1899'da ön imtiyaz anlaşması, 21 Ocak 1902'de esas imtiyaz anlaşması imzalandı'; AÇILDI/OKUNDU: DHM LeMO Jahreschronik «1899» (dhm.de/lemo/jahreschronik/1899)",
  ic_not:"ÇELİŞKİ: TDV ön imtiyaz günü 23 Aralık 1899; LeMO Jahreschronik 30.12.1899'da Alman öncülüğündeki Avrupa konsorsiyumunun Bağdat Demiryolu imtiyazını aldığını, finansmanın Deutsche Bank'tan geleceğini verir. Üçüncü bağımsız akademik kaynak okunmadı; hakemli kural gereği TDV günü (23 Aralık) kaldı. 1903-03-05 Bağdat Demiryolu Antlaşması kronoloji_almanya.js'tedir." },

{ t:"1908-10-28", devlet:"almanya", b:"II. Wilhelm'in Daily Telegraph röportajı — Daily-Telegraph-Affäre", tur:"siyaset", onem:4, dunya:3, kapsam:"ic", yer_id:"Berlin",
  etiket:["siyaset","diplomasi","konu-siyasi"],
  d:"II. Wilhelm'in İngiliz Daily Telegraph gazetesine verdiği röportaj yayımlandı; Kaiser'in İngiltere'nin Boer Savaşı stratejisine ilişkin sözleri Almanya'da ve yurtdışında ağır eleştiri aldı. Sayfaya göre Reichstag üyesi Paul Singer 10 Kasım'da savaş ve barış konusunda parlamentoya söz hakkı veren bir anayasa değişikliği istedi; Wilhelm 17 Kasım'da gelecekte anayasal sorumluluklara uyacağını kabul etti.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO Jahreschronik «1908» (dhm.de/lemo/jahreschronik/1908) — 28.10., 10.11., 17.11.1908",
  ic_not:"Tek kaynak. Röportajın içeriği sayfada yalnız 'Boer Savaşı stratejisine ilişkin sözler' olarak geçer; ayrıntı yazılmadı." },

{ t:"1912-01-12", devlet:"almanya", b:"Reichstag seçimi — SPD en büyük grup oldu", tur:"siyaset", onem:4, dunya:3, kapsam:"ic", yer_id:"Berlin",
  etiket:["siyaset","konu-siyasi"],
  d:"Reichstag seçiminde SPD oyların %34,8'ini aldı; 25 Ocak'taki ikinci turlardan sonra 110 sandalyeyle en büyük grup oldu. Katılım %84,6'ydı; seçim kampanyası yükselen gıda fiyatları altında geçtiği için 'Açlık seçimi' (Hungerwahl) diye anıldı.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO Jahreschronik «1912» (dhm.de/lemo/jahreschronik/1912) — 12.1.: Reichstagswahl, SPD %34,8; 25.1. ikinci turlardan sonra 110 sandalye",
  ic_not:"t = seçim günü (12.1.); sandalye dağılımı 25 Ocak ikinci turlarla netleşti. Tek kaynak." },

{ t:"1913-06-30", devlet:"almanya", b:"Reichstag Wehrvorlage'yi üçüncü okumada kabul etti — barış zamanı ordu 661.478'e", tur:"kanun", onem:3, dunya:3, kapsam:"ic", yer_id:"Berlin",
  etiket:["siyaset","askeri","konu-askeri"],
  d:"Reichstag, hükûmetin getirdiği Wehrvorlage'yi üçüncü okumada kabul etti; yasa barış zamanı ordu mevcudunu 117.267 kişi artırarak 31 Ekim 1915'e kadar 661.478'e çıkarıyordu.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO Jahreschronik «1913» (dhm.de/lemo/jahreschronik/1913) — 30.6.: Wehrvorlage 3. okuma, +117.267, toplam 661.478",
  ic_not:"Tek kaynak." },

{ t:"1913-11-06", devlet:"almanya", b:"Zabern olayı — subayların sivillere kötü davranışına karşı protestolar", tur:"siyaset", onem:3, dunya:2, kapsam:"ic", yer_id:"Saverne",
  etiket:["siyaset","konu-siyasi"],
  d:"Zabern'de subayların yerel halka kötü muamelesine karşı protestolar başladı ve olay ulusal bir tartışmaya dönüştü. Sayfaya göre 30 Kasım'da Şansölye Bethmann Hollweg ile Prusya Savaş Bakanı Falkenhayn olayı sona erdirmeyi görüşmek üzere Kaiser'in bulunduğu Donaueschingen'e gitti; 5 Aralık'ta Wilhelm II Zabern'deki taburların geçici olarak başka yere nakline emir verdi.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO Jahreschronik «1913» (dhm.de/lemo/jahreschronik/1913) — 6.11., 30.11., 5.12.",
  ic_not:"devletler.js'te yalnız '1913 sonu' yıl düzeyinde bir Zabern kaydı vardır; bu madde gün taşır. Tek kaynak." },

{ t:"1914-07-05", devlet:"almanya", b:"Alman 'Blankoscheck' — Avusturya-Macaristan'a sınırsız ittifak güvencesi", tur:"diplomasi", onem:5, dunya:5, kapsam:"dis", yer_id:"Berlin",
  etiket:["diplomasi","konu-diplomasi"],
  d:"Almanya, Avusturya-Macaristan'a koşulsuz ittifak bağlılığı güvencesi verdi ('Alman Blankoscheck'i). Sayfa bu güvenceyi 5./6. Temmuz olarak tarihler.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO Jahreschronik «1914» (dhm.de/lemo/jahreschronik/1914) — 5./6.7.: 'Deutsche Zusicherung der uneingeschränkten Bündnistreue gegenüber Österreich-Ungarn (Deutscher Blankoscheck)'",
  ic_not:"LeMO iki günü (5./6.7.) birlikte verir; t = ilk gün. Aynı sayfa Temmuz Krizi'nin akışını da verir: 23.7. Avusturya-Macaristan'ın Sırbistan'a 48 saatlik ültimatomu, 28.7. savaş ilanı." },

{ t:"1914-08-01", devlet:"almanya", b:"Almanya genel seferberlik ilan etti ve Rusya'ya savaş ilan etti", tur:"savas", onem:5, dunya:5, kapsam:"dis", yer_id:"Berlin",
  etiket:["savas","diplomasi","konu-askeri"],
  d:"Almanya genel seferberlik ilan etti ve Rusya'ya savaş ilan etti. Sayfaya göre bir gün önce, 31 Temmuz'da, II. Wilhelm 'Tehdit eden Savaş Tehlikesi' durumunu ilan etmişti; Rusya 30 Temmuz'da genel seferberlik ilan etmişti.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO Jahreschronik «1914» (dhm.de/lemo/jahreschronik/1914) — 1.8.: Deutsche Generalmobilmachung und Kriegserklärung an Russland; 30.7., 31.7.",
  ic_not:"LeMO Batı (Gregoryen) günlerini verir; Rusya'nın 30.7. seferberliğinde Jülyen karşılığı sayfada belirtilmedi. Almanya'nın Fransa'ya savaş ilanı (1914-08-03) kronoloji_fransa.js'tedir." },

{ t:"1914-08-10", devlet:"almanya", b:"Goeben ve Breslau Çanakkale Boğazı'na girdi", tur:"askeri", onem:4, dunya:3, kapsam:"dis", yer_id:"Çanakkale",
  etiket:["savas","askeri","konu-askeri"],
  d:"Alman muharebe kruvazörü Goeben ve küçük kruvazör Breslau Çanakkale Boğazı'na girdi.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO Jahreschronik «1914» (dhm.de/lemo/jahreschronik/1914) — 10.8.: Goeben ve Breslau Dardanellen'e giriyor",
  ic_not:"Osmanlı-Alman ittifakı 1914-08-02 ayrı kayıtlıdır. Gemilerin Osmanlı donanmasına devri sayfada yok; yazılmadı. TDV'de 'Yavuz' maddesi bu oturumda açılmadı (okunmadı)." },

{ t:"1916-08-01", gun:"Ağustos 1916", kesinlik:"ay", devlet:"almanya", b:"Hindenburg Programı — 'topyekûn savaş' için seferberlik (ay hassasiyeti)", tur:"ekonomi", onem:4, dunya:3, kapsam:"ic", yer_id:"Berlin",
  etiket:["siyaset","ekonomi","askeri","konu-askeri"],
  d:"Hindenburg ve Ludendorff'un Ağustos 1916 sonunda Yüksek Ordu Komutanlığı'nı devralmasından sonra 'Hindenburg Programı' denen 'topyekûn savaş' seferberliği ilan edildi. Sayfaya göre program cephane teminini ikiye, makineli tüfek ve topçu üretimini üçe katlamayı, askerlik hizmetini 16-60 yaş erkeklere genişletmeyi ve savaşla ilgili işlerde kadın zorunlu çalışmasını öngörüyordu.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO «Hindenburg-Programm» (dhm.de/lemo/kapitel/erster-weltkrieg/industrie-und-wirtschaft/hindenburg-programm) — OHL'nin devralınışı 'Ende August 1916', talepler 'zwei Tage später'; AÇILDI/OKUNDU: GHDI «The Hindenburg Program (1916)» (germanhistorydocs.org) — belge yalnız '1916'",
  ic_not:"GÜN OKUNMADI: sayfalar yalnız 'Ağustos 1916 sonu' ve 'iki gün sonra' der; kesin gün yazılmadı. t = YYYY-MM-01 yer tutucudur (yalnız ay teyitli). 3. OHL'nin devralınışı (1916-08-29) ayrı maddedir. Ay hassasiyeti gun alanıyla (Ağustos 1916) gösterilir; t günü gerçek gün değildir." },

{ t:"1916-08-29", devlet:"almanya", b:"Falkenhayn'ın yerine Hindenburg ve Ludendorff 3. Yüksek Ordu Komutanlığı'nı devraldı", tur:"askeri", onem:4, dunya:3, kapsam:"ic", yer_id:"Berlin",
  etiket:["siyaset","askeri","konu-askeri"],
  d:"Falkenhayn Genelkurmay Başkanlığı'ndan alındı; yeni (3.) Yüksek Ordu Komutanlığı'nı (OHL) Paul von Hindenburg ve Erich Ludendorff oluşturdu.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO Jahreschronik «1916» (dhm.de/lemo/jahreschronik/1916) — 29.8.1916",
  ic_not:"Tek kaynak." },

{ t:"1916-12-02", devlet:"almanya", b:"Reichstag 'Vaterländisches Hilfsdienstgesetz'i kabul etti", tur:"kanun", onem:3, dunya:2, kapsam:"ic", yer_id:"Berlin",
  etiket:["siyaset","hukuk","ekonomi","konu-hukuk"],
  d:"Reichstag, SPD muhalefetinin (SAG) oylarına karşı 'Vatan Hizmeti Yasası'nı (Vaterländisches Hilfsdienstgesetz) kabul etti; 17-60 yaş arası bütün erkekler savaş ekonomisinde hizmete çağrılabilir hale geldi.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO Jahreschronik «1916» (dhm.de/lemo/jahreschronik/1916) — 2.12.1916 Reichstag kararı; AÇILDI/OKUNDU: DHM LeMO «Hindenburg-Programm» sayfası — yasa 5 Aralık 1916'da yürürlüğe girdi",
  ic_not:"İKİ GÜN: Reichstag kararı 2.12. (Jahreschronik), yürürlük 5.12. (LeMO konu sayfası). t = kabul günü; çelişki değil iki farklı olgu." },

{ t:"1916-12-12", devlet:"almanya", b:"Merkezî Devletler barış görüşmeleri önerisi", tur:"diplomasi", onem:3, dunya:3, kapsam:"dis", yer_id:"Berlin",
  etiket:["diplomasi","konu-diplomasi"],
  d:"Merkezî Devletler savaşın sona erdirilmesi için görüşme başlatmayı önerdi. Sayfaya göre 18 Aralık'ta ABD Başkanı Wilson savaşan taraflara somut koşullarını bildirmelerini isteyen bir barış notu gönderdi; 30 Aralık'ta Müttefikler Merkezî Devletler'in önerisini reddetti.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO Jahreschronik «1916» (dhm.de/lemo/jahreschronik/1916) — 12.12., 18.12., 26.12., 30.12.1916",
  ic_not:"Tek kaynak." },

{ t:"1917-02-01", devlet:"almanya", b:"Almanya sınırsız denizaltı savaşına başladı", tur:"savas", onem:5, dunya:5, kapsam:"dis", yer_id:"",
  etiket:["savas","askeri","konu-askeri"],
  d:"Alman İmparatorluğu, Britanya çevresindeki ve Akdeniz'deki yasak bölgelerde denizaltı savaşına kısıtlamasız başladı. Sayfaya göre 3 Şubat'ta ABD Almanya ile diplomatik ilişkileri kesti.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO Jahreschronik «1917» (dhm.de/lemo/jahreschronik/1917) — 1.2.1917; 3.2.1917; AÇILDI/OKUNDU: archives.gov Zimmermann Telegram metni: 'We intend to begin on the first of February unrestricted submarine warfare'",
  ic_not:"İki kaynak (LeMO, telgraf metni) 1 Şubat'ta uyuşur. ABD'nin savaş ilanı (1917-04-06) kronoloji_almanya.js'tedir." },

{ t:"1917-03-01", devlet:"almanya", b:"Zimmermann Telgrafı Amerikan basınında yayımlandı", tur:"diplomasi", onem:4, dunya:4, kapsam:"dis", yer_id:"",
  etiket:["diplomasi","konu-diplomasi"],
  d:"Zimmermann imzalı Alman telgrafı, Meksika'ya savaşta ittifak ve cömert mali destek önerisini içeriyordu; telgraf 24 Şubat 1917'de Britanya tarafından Wilson'a verildi, haberi 1 Mart 1917'de Amerikan basınında geniş yer buldu.",
  kaynak:"AÇILDI/OKUNDU: US National Archives, Milestone Documents «Zimmermann Telegram» (archives.gov/milestone-documents/zimmermann-telegram) — Britanya 24 Şubat'ta Wilson'a verdi; basın 1 Mart 1917; metin: 'make war together, make peace together, generous financial support'; AÇILDI/OKUNDU: DHM LeMO Jahreschronik «1917» — 17.1.",
  ic_not:"ÖN ARAŞTIRMADA ANILAN 16 OCAK: telgrafın gönderim günü archives.gov sayfasında yok (okunmadı); LeMO 17.1.'de 'Amerikan istihbaratı' deşifre etti der (bu, archives.gov'un Britanya anlatımıyla uyuşmaz; çelişki beyan edildi, madde bu günü taşımıyor). Avalon Project sayfası açılamadı: https://avalon.law.yale.edu/20th_century/zimmermann.asp — HTTP 404; history.state.gov açılmadı. t = basında yayım günü." },

{ t:"1917-07-19", devlet:"almanya", b:"Reichstag 'Friedensresolution' kabul etti — ilhaksız barış çağrısı", tur:"siyaset", onem:4, dunya:3, kapsam:"ic", yer_id:"Berlin",
  etiket:["siyaset","diplomasi","konu-siyasi"],
  d:"Reichstag, Zentrum, İlerlemeci Parti ve SPD oylarıyla ilhaksız bir 'uzlaşma barışı' (Verständigungsfrieden) isteyen kararı kabul etti. Sayfaya göre kararı 6 Temmuz'da Matthias Erzberger istemişti; 13 Temmuz'da Bethmann Hollweg istifa etti ve yerine Georg Michaelis geçti.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO Jahreschronik «1917» (dhm.de/lemo/jahreschronik/1917) — 6.7., 13.7., 19.7.1917",
  ic_not:"Tek kaynak." },

{ t:"1917-12-05", devlet:"almanya", b:"Brest-Litovsk'ta Almanya-Rusya arasında on günlük ateşkes", tur:"antlasma", onem:4, dunya:4, kapsam:"dis", yer_id:"Brest-Litovsk",
  etiket:["antlasma","diplomasi","savas","konu-diplomasi"],
  d:"Brest-Litovsk'ta Alman İmparatorluğu ile Rusya arasında on günlük ateşkes kararlaştırıldı. Sayfaya göre Rus Sovyet hükûmeti 28 Kasım'da ateşkes önermiş, Almanya ve Avusturya-Macaristan kabul etmişti; ateşkes 15 Aralık'ta 14 Ocak 1918'e uzatıldı ve barış görüşmeleri 22 Aralık'ta başladı.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO Jahreschronik «1917» (dhm.de/lemo/jahreschronik/1917) — 28.11., 5.12., 15.12., 22.12.1917",
  ic_not:"Takvim: LeMO'nun günlerinin Gregoryen mi Jülyen mi olduğu sayfada belirtilmedi; Batı kaynağı olarak Gregoryen kabul edildi, Jülyen karşılığı doğrulanmadı. Brest-Litovsk Barışı (1918-03-03) devletler.js'te kayıtlıdır." },

{ t:"1918-10-03", devlet:"almanya", b:"II. Wilhelm, Prens Max von Baden'i Reichskanzler atadı", tur:"siyaset", onem:4, dunya:3, kapsam:"ic", yer_id:"Berlin",
  etiket:["siyaset","konu-siyasi"],
  d:"II. Wilhelm, liberal sayılan Prens Max von Baden'i Reichskanzler atadı; Ludendorff'un isteğiyle çoğunluk partileri yeni hükûmette temsil edildi.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO Jahreschronik «1918» (dhm.de/lemo/jahreschronik/1918) — 3.10.1918",
  ic_not:"Tek kaynak." },

{ t:"1918-10-04", devlet:"almanya", b:"Max von Baden 14 Nokta temelinde ABD Başkanı'na ateşkes başvurusu yaptı", tur:"diplomasi", onem:4, dunya:4, kapsam:"dis", yer_id:"Berlin",
  etiket:["diplomasi","savas","konu-diplomasi"],
  d:"Yüksek Ordu Komutanlığı'nın baskısıyla Max von Baden, 14 Nokta temelinde Amerikan Başkanı'na ateşkes başvurusu gönderdi. Sayfaya göre 23 Ekim'de Wilson parlamentarizasyonu yetersiz buldu.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO Jahreschronik «1918» (dhm.de/lemo/jahreschronik/1918) — 4.10., 23.10.1918",
  ic_not:"Tek kaynak." },

{ t:"1918-10-28", devlet:"almanya", b:"Reichstag parlamentarizasyon yasasını kabul etti", tur:"kanun", onem:4, dunya:3, kapsam:"ic", yer_id:"Berlin",
  etiket:["siyaset","hukuk","konu-siyasi","konu-hukuk"],
  d:"Reichstag parlamentarizasyon yasasını kabul etti; hükûmet artık Reichstag'ın güvenine bağlı hale geldi.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO Jahreschronik «1918» (dhm.de/lemo/jahreschronik/1918) — 28.10.1918",
  ic_not:"Tek kaynak." },

{ t:"1918-11-03", devlet:"almanya", b:"Kiel Denizci İsyanı", tur:"isyan", onem:5, dunya:4, kapsam:"ic", yer_id:"Kiel",
  etiket:["ayaklanma","siyaset","konu-askeri"],
  d:"Kiel'de denizciler ayaklandı. Sayfaya göre 28 Ekim'de planlanan büyük harekât karşısında Wilhelmshaven'de açık deniz filosu denizcileri isyan etmişti; 4 Kasım'da Kiel'de işçi ve asker konseyleri iktidarı devraldı ve ayaklanma başka şehirlere yayıldı.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO Jahreschronik «1918» (dhm.de/lemo/jahreschronik/1918) — 28.10., 3.11., 4.11.1918",
  ic_not:"Tek kaynak. Wilhelm'in tahttan çekilişi (1918-11-09) kronoloji_almanya.js'tedir." },

];
