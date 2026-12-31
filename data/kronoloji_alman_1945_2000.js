// =====================================================================
// ALMANYA 1945-2000 — KRONOLOJİ (işgal, iki devlet, Soğuk Savaş, birleşme)
// =====================================================================
// window.KRONOLOJI_ALMAN_1945_2000 — Almanya-A9 · 9 Aralık 2026.
// data/devletler.js'e ve index.html'e DOKUNULMADI. `kimlik` alanı YAZILMADI (araç verir).
//
// MÜKERRER TARAMASI: devletler.js künyelerine gömülü kronolojilerde (almanya-federal-
// cumhuriyeti-bati, almanya-demokratik-cumhuriyeti, almanya-birlesik, almanya-muttefik-isgali,
// berlin-bati) şu olaylar ZATEN VAR, bu dosyada TEKRAR YAZILMADI: Potsdam Anlaşması (1945-08-02),
// Bizone (1947-01-01), Berlin Ablukası başlangıcı (1948-06-24) ve sonu (1949-05-12), Adenauer
// şansölye (1949-09-15), DDR kuruluşu (1949-10-07), AKÇT/Paris 1951, Paris Anlaşmaları
// (1955-05-05), NATO (1955-05-09), Varşova Paktı (1955-05-14), Roma Antlaşmaları (1957-03-25),
// Berlin Duvarı (1961-08-13), Elysée (1963-01-22), 17 Haziran 1953, Brandt şansölye
// (1969-10-21), Temel Antlaşma (1972-12-21), Dörtlü Berlin Anlaşması (1971-09-03), Kohl
// (1982-10-01), Duvarın açılması (1989-11-09), Krenz (1989-10-18), Volkskammer seçimi
// (1990-03-18), parasal birlik (1990-07-01), Birleşme Antlaşması (1990-08-31), birleşme
// (1990-10-03), Maastricht (1992-02-07), Berlin başkent kararı (1991-06-20), son Rus askerleri
// (1994-08-31), Schröder (1998-10-27), Bundestag-Reichstag (1999-04-19), Euro banknot (2002).
//
// KAYNAK DİSİPLİNİ: `kaynak:` "AÇILDI/OKUNDU" diyorsa o sayfa WebFetch ile açılıp gün/olgu
// metinden okunmuştur (bpb Deutschland-Chronik, bpb Hintergrund, Bundestag Textarchiv,
// Bundeswehr, US State Dept Office of the Historian). `kaynak:"okunmadı"` olan maddelerde
// gün yalnız arama sonucu özetinden gelir, sayfa AÇILMAMIŞTIR (kaynaklı sayılmaz; `ic_not`ta
// yazılı). Hiçbir tarih uydurulmadı; çelişkiler `ic_not`ta iki kaynağıyla beyan edildi.
// Vikipedi kullanılmadı.
// =====================================================================

window.KRONOLOJI_ALMAN_1945_2000 = [

// ══ I. İŞGAL DÖNEMİ (1945-1949) ═══════════════════════════════════════

{ kimlik:"m-034503","toprak":false,  t:"1946-04-21", devlet:"almanya-muttefik-isgali", b:"Sovyet bölgesinde SED'in kurulması (KPD-SPD zorla birleşmesi)", tur:"siyaset", onem:4, dunya:3, kapsam:"ic", yer_id:"Berlin",
  etiket:["siyaset","isgal","konu-siyasi"],
  d:"Sovyet işgal bölgesinde KPD ile SPD birleştirilerek Almanya Sosyalist Birlik Partisi (SED) kuruldu. Birleşme Sovyet askerî idaresinin (SMAD) baskısıyla gerçekleşti; Wilhelm Pieck ve Otto Grotewohl eş başkan oldu. SED, 1949'dan sonra Doğu Almanya'nın tek hâkim partisine dönüştü.",
  kaynak:"AÇILDI/OKUNDU: bpb Deutschland-Chronik «21./22. April 1946» (bpb.de/themen/zeit-kulturgeschichte/deutschland-chronik/131179/21-22-april-1946/) — «Zwangsvereinigung der KPD mit der SPD in der SBZ gegründet»; Pieck ve Grotewohl eş başkan",
  ic_not:"Kaynakta başlık '21./22. Nisan 1946' (iki günlük birleşme kongresi); atlas t=21 Nisan (kongrenin ilk günü). Bir gün sonrası 22 Nisan da kaynakla uyumlu." },

{ kimlik:"m-034505","toprak":false,  t:"1946-10-01", devlet:"almanya-muttefik-isgali", b:"Nürnberg Uluslararası Askerî Mahkemesi'nin karar günü; ana yargılamanın sonu", tur:"siyaset", onem:5, dunya:5, kapsam:"ic", yer_id:"Nürnberg",
  etiket:["hukuk","isgal","konu-hukuk"],
  d:"Nürnberg'de 20 Kasım 1945'te başlayan ana savaş suçlularını yargılama davası 1 Ekim 1946'da karar duyurusuyla sona erdi. Mahkeme, Nasyonal Sosyalist rejimin üst düzey temsilcilerini barışa, savaşa ve insanlığa karşı suçlardan yargıladı.",
  kaynak:"KISMEN OKUNDU: Bundesarchiv «Der Nürnberger Prozess 1945/46» (bundesarchiv.de/themen-entdecken/online-entdecken/themenbeitraege/die-welt-klagt-an-ns-verbrecher-vor-gericht/) — «Vom 20. November 1945 bis zum 1. Oktober 1946 mussten sich hochrangige Repräsentanten des NS-Regimes…» (sayfanın ilk 100.000 karakteri okundu; karar ayrıntısı bölümü okunamadı)",
  ic_not:"Karar okuma 30 Eylül-1 Ekim 1946 (bpb arama özeti, sayfa açılmadı). İnfaz 16 Ekim ve Göring'in intiharı yalnız arama özetindendir, sayfa okunmadı; maddeye kaynaklı olgu olarak yalnız '20 Kasım 1945 - 1 Ekim 1946' dava aralığı girer. Sanık sayısı kaynaklarda 21/22 diye değişir." },

{ kimlik:"m-034512","toprak":false,  odak_yer:["Frankfurt"], t:"1948-06-20", devlet:"almanya-muttefik-isgali", b:"Batı bölgelerinde para reformu: Reichsmark yerine Deutsche Mark", tur:"ekonomi", onem:4, dunya:3, kapsam:"ic", yer_id:"",
  etiket:["ekonomi","isgal","konu-ekonomi"],
  d:"Üç Batı işgal bölgesinde Reichsmark kaldırılıp Deutsche Mark (DM) getirildi: kişi başı 40 DM kota (sonradan 20 DM daha), birikimler 10:1, ücret ve kira 1:1 çevrildi. Fiyat ve ücret denetimleri kalktı; reform Batı Almanya 'ekonomik mucize'sinin başlangıcı sayılır. Sovyetler kendi para reformuyla karşılık verdi ve 24 Haziran'da Berlin ablukasını başlattı.",
  kaynak:"AÇILDI/OKUNDU: bpb Deutschland-Chronik «20.-21. Juni 1948» (bpb.de/themen/zeit-kulturgeschichte/deutschland-chronik/131237/20-21-juni-1948/) — «Die Deutsche Mark (DM) tritt an die Stelle der Reichsmark (RM)», kişi başı 40+20 DM, 10:1 / 1:1; Ludwig Erhard",
  ic_not:"Çift gün beyanı: bpb 20.-21. Haziran 1948 (yürürlük 20 Haziran). DHM LeMO (arama özeti, sayfa açılmadı): Batılılar uygulamayı 18 Haziran'da duyurdu, Sovyet bölgesi 23 Haziran'da kendi reformunu yaptı." },

{ kimlik:"m-034513","toprak":false,  t:"1948-06-26", devlet:"almanya-muttefik-isgali", b:"Berlin Hava Köprüsü'nün başlaması (ABD 'Operation Vittles')", tur:"siyaset", onem:4, dunya:4, kapsam:"ic", yer_id:"Berlin",
  etiket:["siyaset","isgal","konu-siyasi"],
  d:"Sovyetler 24 Haziran 1948'de Batı Berlin'e kara ve su yollarını kesince ABD 26 Haziran'da 'Operation Vittles' adlı hava ikmalini başlattı; İngiltere iki gün sonra 'Operation Plainfare' ile katıldı. Şehir ablukanın sonuna (12 Mayıs 1949) kadar havadan beslendi.",
  kaynak:"AÇILDI/OKUNDU: US State Dept Office of the Historian, «The Berlin Blockade and the Airlift» (history.state.gov/milestones/1945-1952/berlin-airlift) — «started on June 24, 1948»; Airlift «June 26, 1948»; İngiltere iki gün sonra",
  ic_not:"Kaynak ablukanın sonunu iki yerde 11 Mayıs 1949 ve 12 Mayıs 1949 diye veriyor (kendi içinde çelişik); atlas künyesindeki 12 Mayıs korunuyor, bu madde yalnız hava köprüsü başlangıcını yazar. Madde, o gün yaşayan künyeye bağlandı (önce 'berlin-bati' idi; olay günü o künyenin ömrü dışında)." },

{ kimlik:"m-034514","toprak":false,  odak_yer:["Bonn"], t:"1948-09-01", devlet:"almanya-muttefik-isgali", b:"Parlamentarischer Rat Bonn'da toplandı; Temel Yasa çalışmaları başladı", tur:"anayasa", onem:4, dunya:2, kapsam:"ic", yer_id:"",
  etiket:["siyaset","anayasa","isgal","konu-siyasi","konu-hukuk"],
  d:"Batı bölgelerinin eyalet meclislerince seçilen Parlamentarischer Rat, Bonn'daki Museum Koenig'in Lichthof salonunda açıldı ve Federal Almanya'nın anayasası olacak Temel Yasa'yı (Grundgesetz) hazırlamaya başladı. Başkanlığa Konrad Adenauer seçildi.",
  kaynak:"AÇILDI/OKUNDU: bpb «Grundgesetz und Parlamentarischer Rat — Kurzüberblick» (bpb.de/geschichte/deutsche-geschichte/grundgesetz-und-parlamentarischer-rat/38975/kurzueberblick) — «1. September 1948: Parlamentarischer Rat konstituiert … Lichthof Museum Koenig, Bonn»",
  ic_not:"Adenauer'in başkanlığı yalnız arama özetinden (Bundestag/bpb), kaynak sayfada okunmadı; madde metni bu cümleyi taşıyorsa teyitsizdir." },

{ kimlik:"m-034518","toprak":true,  odak_yer:["Bonn"], t:"1949-05-08", devlet:"almanya-muttefik-isgali", b:"Parlamentarischer Rat Temel Yasa'yı 53'e 12 oyla kabul etti", tur:"anayasa", onem:4, dunya:3, kapsam:"ic", yer_id:"",
  etiket:["siyaset","anayasa","konu-siyasi","konu-hukuk"],
  d:"Parlamentarischer Rat, üçüncü okumada Temel Yasa'yı 53 oya karşı 12 oyla kabul etti. Üç Batılı askerî vali 12 Mayıs'ta onayladı, 11 eyalet parlamentosundan 10'u uygun buldu; metin 23 Mayıs 1949'da ilan edildi ve 24 Mayıs'ta yürürlüğe girdi.",
  kaynak:"AÇILDI/OKUNDU: bpb «Grundgesetz und Parlamentarischer Rat — Kurzüberblick» (bpb.de/geschichte/deutsche-geschichte/grundgesetz-und-parlamentarischer-rat/38975/kurzueberblick) — «8. Mai 1949 … mit 53 gegen 12 Stimmen»; 12 Mayıs vali onayı; 23 Mayıs 'verkündet'; 24 Mayıs yürürlük",
  ic_not:"Kaynak 23 Mayıs'ı 'verkündet' (ilan), 24 Mayıs'ı yürürlük günü verir; devletler.js künyesi BRD f=1949-05-23. İki gün farkı çelişki değil, ilan/yürürlük ayrımıdır; künye kararı bu maddede değiştirilmedi." },

{ kimlik:"m-034520","toprak":false,  odak_yer:["Bonn"], t:"1949-08-14", devlet:"almanya-federal-cumhuriyeti-bati", b:"İlk Federal Meclis (Bundestag) seçimi", tur:"siyaset", onem:4, dunya:3, kapsam:"ic", yer_id:"",
  etiket:["siyaset","konu-siyasi"],
  d:"Batı Almanya'nın ilk Bundestag seçimi yapıldı: CDU/CSU 139, SPD 131 sandalye aldı. Milletvekillerinin %60'ı bölge çoğunluk oyuyla, %40'ı liste nispî oyuyla belirlendi; %5 barajı getirildi. Seçimin ardından Adenauer şansölye oldu.",
  kaynak:"AÇILDI/OKUNDU: bpb Deutschland-Chronik «14. August 1949» (bpb.de/themen/zeit-kulturgeschichte/deutschland-chronik/131322/14-august-1949/) — «knapp vor der SPD (131 Mandate)»; %60 doğrudan / %40 liste; %5 baraj",
  ic_not:"CDU/CSU'nun 139 sandalyesi bpb sayfasında açıkça değil, Bundestag Kalenderblatt arama özetinde (sayfa açılmadı) yazar; bpb sayfası yalnız SPD 131'i verir." },

{ kimlik:"m-034523","toprak":false,  odak_yer:["Bonn"], t:"1949-11-22", devlet:"almanya-federal-cumhuriyeti-bati", b:"Petersberg Anlaşması: Batı Almanya'nın dış ilişki ve uluslararası kuruluşlara kapısı", tur:"antlasma", onem:3, dunya:2, kapsam:"ic", yer_id:"",
  etiket:["diplomasi","konu-diplomasi"],
  d:"Müttefik Yüksek Komiserleri ile Başbakan Konrad Adenauer Petersberg Anlaşması'nı imzaladı.",
  kaynak:"bpb Deutschland-Chronik, 22. November 1949: https://www.bpb.de/themen/zeit-kulturgeschichte/deutschland-chronik/131364/22-november-1949/ (okundu, 12.12.2026)",
  ic_not:"Gün açılan sayfadan okundu. Tek kaynak. Anlaşmanın şartları okunmadığı için metinden çıkarıldı." },

// ══ II. İKİ DEVLET VE SOĞUK SAVAŞ (1950-1970) ═════════════════════════

{ kimlik:"m-034527","toprak":false,  odak_yer:["Berlin","Bonn"], t:"1952-03-10", devlet:"almanya-federal-cumhuriyeti-bati", b:"Stalin Notu: tarafsız birleşik Almanya teklifi", tur:"diplomasi", onem:4, dunya:4, kapsam:"ic", yer_id:"",
  etiket:["diplomasi","konu-diplomasi"],
  d:"Sovyetler Birliği üç Batılı güce, tüm-Alman hükûmetiyle bir barış antlaşması yapılmasını, Almanya'nın yabancı birliklerin çekilmesinden sonra tarafsızlaştırılmasını ve Potsdam sınırlarında birleşmesini öneren nota verdi. Batılılar 25 Mart 1952 tarihli yanıtlarında serbest tüm-Alman seçimlerinden önce antlaşma görüşmesini reddetti; Adenauer bu tutumu açıkça destekledi.",
  kaynak:"AÇILDI/OKUNDU: bpb Deutschland-Chronik «10. März 1952» (bpb.de/themen/zeit-kulturgeschichte/deutschland-chronik/131381/10-maerz-1952/) — «Stalin schlägt den drei Westmächten vor, einen Friedensvertrag mit einer gesamtdeutschen Regierung»; Batı yanıtı 25 Mart 1952",
  ic_not:"Notun fiilen 'Stalin tarafından' mı yoksa Dışişleri'nce mi verildiği tartışmalıdır; bpb sayfası 'Stalin' der (Bundestag arama özeti: Gromyko Moskova'daki üç büyükelçiye teslim etti; sayfa açılmadı). Teklifin samimiyeti bugün tartışmalı (Rus arşivleriyle 'engelleme manevrası' tezi)." },

{ kimlik:"m-034529","toprak":false,  odak_yer:["Lüksemburg"], t:"1952-09-10", devlet:"almanya-federal-cumhuriyeti-bati", b:"Lüksemburg Tazminat Anlaşması (Federal Almanya-İsrail)", tur:"antlasma", onem:4, dunya:4, kapsam:"ic", yer_id:"",
  etiket:["diplomasi","tazminat","konu-diplomasi"],
  d:"Şansölye Adenauer ile İsrail Dışişleri Bakanı Moshe Sharett, Lüksemburg belediye binasının küçük resepsiyon salonunda Federal Almanya'nın İsrail'e ve Yahudi mağdurlara yönelik tazminat anlaşmasını imzaladı. Bundestag 18 Mart 1953'te onayladı; anlaşma 1965'te kurulan diplomatik ilişkilerin zeminini hazırladı.",
  kaynak:"AÇILDI/OKUNDU: Deutscher Bundestag Textarchiv «10. September 1952: Adenauer unterschreibt Wiedergutmachungsverträge mit Israel» (bundestag.de/dokumente/textarchiv/1952-09-10-wiedergutmachungsvertraege-israel-209256) — «Am Morgen des 10. September 1952»; Adenauer ve Sharett; Luxemburger Stadthaus",
  ic_not:"Tutar çelişkisi: Bundestag sayfası 'drei Milliarden DM' yazar; arama özetlerindeki 3,45 milyar DM sayfada geçmez. Madde metnine tutar YAZILMADI. Onay günü 18 Mart 1953 ve 1965 ilişkileri yalnız arama özetinden (sayfa açılmadı)." },

{ kimlik:"m-034532","toprak":false,  odak_yer:["Londra"], t:"1953-02-27", devlet:"almanya-federal-cumhuriyeti-bati", b:"Londra Alman Dış Borçları Anlaşması", tur:"antlasma", onem:3, dunya:3, kapsam:"ic", yer_id:"",
  etiket:["ekonomi","diplomasi","konu-ekonomi"],
  d:"Federal Almanya, Alman dış borçlarını düzenleyen Londra Borç Anlaşması'nı 20 devletle imzaladı.",
  kaynak:"bpb Deutschland-Chronik, 27. Februar 1953: https://www.bpb.de/themen/zeit-kulturgeschichte/deutschland-chronik/131360/27-februar-1953/ (okundu, 12.12.2026)",
  ic_not:"Gün ve '20 Staaten' açılan sayfadan okundu. Tek kaynak. Önceki metindeki 'yaklaşık 65 alacaklı devlet' ve sonuç yorumu okunmamış özetten geldiği için çıkarıldı." },

{ kimlik:"m-034543","toprak":false,  odak_yer:["Bonn"], t:"1955-11-12", devlet:"almanya-federal-cumhuriyeti-bati", b:"Bundeswehr'in kuruluş günü: ilk subaylara atama belgeleri", tur:"kurulus", onem:3, dunya:3, kapsam:"ic", yer_id:"",
  etiket:["askeri","konu-askeri"],
  d:"Bonn'da Ermekeil Kışlası'nın taşıt salonunda Savunma Bakanlığı'nın 101 çalışanına atama belgeleri verildi; bu tarih Bundeswehr'in resmî kuruluş günü sayılır. Tarih, Prusyalı reformcu Scharnhorst'un 200. doğum yıldönümü olduğu için seçildi.",
  kaynak:"AÇILDI/OKUNDU: Bundeswehr «Bundeswehr feiert Gründungstag» (bundeswehr.de/de/selbstverstaendnis/geschichte-bundeswehr/gruendung-bundeswehr/gruendungstag) — 12 Kasım 1955; Ermekeil Kışlası taşıt salonu; 101 kişi",
  ic_not:"Sayı: Bundeswehr sayfası ve bpb 101; ZMSBw arama özeti 100 kişi katıldı, 101 belge diye ayrışır (sayfa açılmadı). Scharnhorst 200. yıl gerekçesi arama özetinden (Bundeswehr sayfası)." },

{ kimlik:"m-034546","toprak":false,  odak_yer:["Durlach (Karlsruhe)"], t:"1956-08-17", devlet:"almanya-federal-cumhuriyeti-bati", b:"Federal Anayasa Mahkemesi KPD'yi anayasaya aykırı ilan edip kapattı", tur:"siyaset", onem:3, dunya:2, kapsam:"ic", yer_id:"",
  etiket:["siyaset","hukuk","konu-hukuk"],
  d:"Beş yıllık davanın sonunda Federal Anayasa Mahkemesi, Alman Komünist Partisi'ni (KPD) 'özgürlükçü demokratik düzenle bağdaşmaz' bularak feshetti, ikame örgütlerini yasakladı ve mal varlığına el koydu. Mahkeme, yasağın birleşmeyi hukuken ya da siyaseten engellemeyeceği görüşündeydi.",
  kaynak:"AÇILDI/OKUNDU: bpb Deutschland-Chronik «17. August 1956» (bpb.de/themen/zeit-kulturgeschichte/deutschland-chronik/131461/17-august-1956/) — «Das Gericht ordnet die Auflösung der KPD an»; ikame örgüt yasağı ve mal varlığı müsaderesi" },

{ kimlik:"m-034573","toprak":false,  t:"1963-06-26", devlet:"berlin-bati", b:"Kennedy'nin Batı Berlin ziyareti: «Ich bin ein Berliner»", tur:"diplomasi", onem:3, dunya:4, kapsam:"ic", yer_id:"Berlin",
  etiket:["diplomasi","konu-diplomasi"],
  d:"ABD Başkanı John F. Kennedy, Batı Berlin'de Schöneberg Belediyesi önünde yaklaşık 450.000 kişiye seslendi ve konuşmayı «Ich bin ein Berliner» sözüyle bitirdi. Duvar'ın inşasından iki yıl sonra yapılan konuşma, ABD'nin Batı Berlin'e bağlılığının sembolü oldu.",
  kaynak:"AÇILDI/OKUNDU: bpb «Kennedy-Rede \"Ich bin ein Berliner\"» (bpb.de/kurz-knapp/taegliche-dosis-politik/522315/kennedy-rede-ich-bin-ein-berliner/) — 26 Haziran 1963; ~450.000 dinleyici",
  ic_not:"Dinleyici sayısı: bpb ~450.000; DHM arama özeti 'bir milyondan fazla' (şehirdeki karşılayıcılar, sayfa açılmadı). Konuşma yeri 'Schöneberger Rathaus' arama özetinden (DHM)." },

{ kimlik:"m-034574","toprak":false,  t:"1963-12-20", devlet:"almanya-federal-cumhuriyeti-bati", b:"Frankfurt Auschwitz Davası'nın başlaması", tur:"siyaset", onem:4, dunya:4, kapsam:"ic", yer_id:"Frankfurt",
  etiket:["hukuk","toplum","konu-hukuk"],
  d:"Frankfurt'ta Auschwitz görevlilerinin yargılandığı dava 22 sanıkla başladı (ikisi sonradan hastalık nedeniyle ayrıldı); dava Federal Almanya'da Nasyonal Sosyalist suçlarla yüzleşmenin dönüm noktası oldu. Kararlar 19-20 Ağustos 1965'te açıklandı.",
  kaynak:"AÇILDI/OKUNDU: bpb APuZ «Der Frankfurter Auschwitz-Prozess» (bpb.de/shop/zeitschriften/apuz/204287/der-frankfurter-auschwitz-prozess/) — başlangıç 20 Aralık 1963; 22 sanık; karar 19/20 Ağustos 1965",
  ic_not:"Karar günü kaynaklarda 19/20 Ağustos 1965 (bpb), Jasch/Kaiser alıntısı arama özetinde 25 Ağustos 1965 (sayfa açılmadı); bu madde yalnız dava başlangıcını yazar." },

{ kimlik:"m-034584","toprak":false,  odak_yer:["Moskova"], t:"1970-08-12", devlet:"almanya-federal-cumhuriyeti-bati", b:"Moskova Antlaşması (Federal Almanya-SSCB)", tur:"antlasma", onem:4, dunya:4, kapsam:"ic", yer_id:"",
  etiket:["diplomasi","ostpolitik","konu-diplomasi"],
  d:"Brandt ve Scheel ile Kosigin ve Gromiko, Brejnev'in huzurunda Moskova Antlaşması'nı imzaladı. İki devlet Avrupa'nın mevcut coğrafi durumunu esas aldı; Federal hükûmet ilk kez İkinci Dünya Savaşı sonrası toprak değişikliklerini sorgulamamayı üstlendi, sınırlar dokunulmaz sayıldı. Alman birliği hakkında tek taraflı mektup ilişikti. Bundestag 17 Mayıs 1972'de onayladı.",
  kaynak:"AÇILDI/OKUNDU: bpb Deutschland-Chronik «12. August 1970» (bpb.de/themen/zeit-kulturgeschichte/deutschland-chronik/131825/12-august-1970/) — «Erstmals stellt daher eine Bundesregierung die territorialen Veränderungen des Zweiten Weltkriegs nicht mehr infrage»; imzacılar Brandt/Scheel ve Kosigin/Gromiko, Brejnev hazır",
  ic_not:"İmza yeri (Kremlin Katharinensaal) ve 17 Mayıs 1972 onay / 3 Haziran 1972 yürürlük yalnız arama özetinden (bpb 'Hintergrund aktuell'), Chronik sayfasında yer adı yok; madde metnine yer adı yazılmadı." },

{ kimlik:"m-034585","toprak":false,  t:"1970-12-07", devlet:"almanya-federal-cumhuriyeti-bati", b:"Varşova Antlaşması ve Brandt'ın Varşova Gettosu anıtı önünde diz çökmesi", tur:"antlasma", onem:4, dunya:4, kapsam:"ic", yer_id:"Varşova",
  etiket:["diplomasi","ostpolitik","konu-diplomasi"],
  d:"Brandt ve Başbakan Cyrankiewicz Varşova'da antlaşmayı imzaladı: mevcut sınırlar dokunulmaz sayıldı, Oder-Neisse hattı Polonya'nın batı sınırı olarak teyit edildi, taraflar toprak talebinden vazgeçti. İmzadan kısa süre önce Brandt, Varşova Gettosu Ayaklanması anıtı önünde diz çöktü; hareket Ostpolitik'in sembolü oldu.",
  kaynak:"AÇILDI/OKUNDU: bpb «Vor 50 Jahren: Unterzeichnung des Warschauer Vertrags» (bpb.de/kurz-knapp/hintergrund-aktuell/322405/vor-50-jahren-unterzeichnung-des-warschauer-vertrags/) — 7 Aralık 1970; Brandt ve Cyrankiewicz; «die westliche Staatsgrenze der Volksrepublik Polen»",
  ic_not:"Alman kamuoyu tepkisi (Spiegel anketi %41 uygun / %48 abartılı) yalnız arama özetinden (Bundestag belgesi, açılmadı), maddeye girmedi." },

// ══ III. DETANT VE GERİLİM (1972-1987) ════════════════════════════════

{ kimlik:"m-034587","toprak":false,  odak_yer:["Münih"], t:"1972-09-05", devlet:"almanya-federal-cumhuriyeti-bati", b:"Münih Olimpiyatı'nda İsrail takımına saldırı", tur:"siyaset", onem:4, dunya:4, kapsam:"ic", yer_id:"",
  etiket:["terör","konu-siyasi"],
  d:"Münih Olimpiyatları sırasında 'Kara Eylül' üyeleri İsrail takımının kaldığı yere girdi, iki sporcuyu orada öldürüp dokuz kişiyi rehin aldı. Fürstenfeldbruck hava üssünde 5-6 Eylül gecesi başarısız kurtarma harekâtında dokuz rehinenin tamamı, bir polis ve sekiz saldırganın beşi öldü. Olay üzerine 26 Eylül 1972'de Sınır Koruma Grubu 9 (GSG 9) kuruldu.",
  kaynak:"AÇILDI/OKUNDU: bpb «Münchner Olympia-Attentat von 1972» (bpb.de/kurz-knapp/hintergrund-aktuell/512600/muenchner-olympia-attentat-von-1972/) — 5 Eylül 1972; 2 sporcu yerinde, 9 rehine; kurtarma 6 Eylül gecesi; GSG 9 26 Eylül 1972",
  ic_not:"Rehine sayısı kaynaklarda 9 / 11 diye sayılır (bpb arama özeti: toplam 11 İsrailli, 2 yerinde + 9 kurtarma sırasında); bu sayfa 2+9 verir, aynı sayıdır." },

{ kimlik:"m-034588","toprak":false,  odak_yer:["New Amsterdam (New York)"], t:"1973-09-18", devlet:"almanya-federal-cumhuriyeti-bati", b:"İki Alman devletinin BM'ye kabulü", tur:"diplomasi", onem:4, dunya:3, kapsam:"ic", yer_id:"",
  etiket:["diplomasi","konu-diplomasi"],
  d:"Temel Antlaşma'nın ardından Federal Almanya ve Demokratik Almanya Birleşmiş Milletler'e kabul edildi. Dört müttefik güç, üyeliğin müttefik hak ve sorumluluklarını etkilemeyeceğini 9 Kasım 1972'de bildirmişti. İki koltuk 3 Ekim 1990'daki birleşmeyle tek koltuğa indi.",
  kaynak:"AÇILDI/OKUNDU: bpb Deutschland-Chronik «18. September 1973» (bpb.de/themen/zeit-kulturgeschichte/deutschland-chronik/131840/18-september-1973/) — «Die beiden deutschen Staaten werden in die UNO aufgenommen»; 9 Kasım 1972 dört güç bildirisi",
  ic_not:"DDR'nin 133., BRD'nin 134. üye oluşu ve bayrakların ertesi gün çekilmesi yalnız arama özetlerinden (bpb), maddeye girmedi." },

{ kimlik:"m-034590","toprak":false,  odak_yer:["Bonn"], t:"1974-05-06", devlet:"almanya-federal-cumhuriyeti-bati", b:"Brandt'ın şansölyelikten istifası (Guillaume Olayı)", tur:"hukumdar", onem:4, dunya:3, kapsam:"ic", yer_id:"",
  etiket:["siyaset","konu-siyasi"],
  d:"Şansölye Willy Brandt, özel yardımcısı Günter Guillaume'un 24 Nisan 1974'te DDR casusu olarak tutuklanması üzerine siyasî ve kişisel sorumluluğu üstlenip istifa etti; SPD başkanlığını korudu. Kaynak, görevden yorgunluk, hükûmet krizleri ve zayıf liderliği de nedenler arasında sayar. Halefi Helmut Schmidt 16 Mayıs'ta seçildi.",
  kaynak:"AÇILDI/OKUNDU: bpb Deutschland-Chronik «6. Mai 1974» (bpb.de/themen/zeit-kulturgeschichte/deutschland-chronik/131704/6-mai-1974/) — «Willy Brandt (SPD) tritt als Bundeskanzler zurück»; Guillaume 24 Nisan 1974 tutuklandı",
  ic_not:"Bir bpb Deutschlandarchiv yazısı istifayı 5 Mayıs diye verir (arama özeti, sayfa açılmadı); bpb Chronik ve Bundestag 6 Mayıs. Schmidt'in 16 Mayıs seçilmesi yalnız arama özetinden." },

{ kimlik:"m-034594","toprak":false,  t:"1977-09-05", devlet:"almanya-federal-cumhuriyeti-bati", b:"RAF, işveren başkanı Hanns Martin Schleyer'i kaçırdı (Alman Sonbaharı)", tur:"siyaset", onem:4, dunya:3, kapsam:"ic", yer_id:"Köln",
  etiket:["terör","konu-siyasi"],
  d:"Kızıl Ordu Fraksiyonu (RAF), Köln'de işveren birliği başkanı Hanns Martin Schleyer'i kaçırdı; amaç hapisteki RAF üyelerinin serbest bırakılmasıydı. Olay, Federal Almanya'nın eski cumhuriyet döneminin en büyük iç siyasî sınavı sayılan 'Alman Sonbaharı'nı başlattı.",
  kaynak:"AÇILDI/OKUNDU: bpb «Vor 45 Jahren: Entführung der \"Landshut\"» (bpb.de/kurz-knapp/hintergrund-aktuell/514196/vor-45-jahren-entfuehrung-der-landshut/) — «5 September: The RAF kidnaps … Hanns Martin Schleyer»",
  ic_not:"Köln yeri yalnız arama özetinden (bpb 'Die Opfer der RAF'), açılan sayfada geçmez." },

{ kimlik:"m-034595","toprak":false,  odak_yer:["Mogadişu"], t:"1977-10-18", devlet:"almanya-federal-cumhuriyeti-bati", b:"Mogadişu'da GSG 9 Landshut'u bastı; Schleyer öldürüldü", tur:"siyaset", onem:4, dunya:4, kapsam:"ic", yer_id:"",
  etiket:["terör","konu-siyasi"],
  d:"13 Ekim'de FHKC'li dört kişilik komando Lufthansa'nın Landshut uçağını kaçırmıştı. 18 Ekim'de saat 00.05'te GSG 9 birliği uçağı Mogadişu'da bastı: tüm rehineler kurtarıldı, üç kaçıran öldü, biri ağır yaralandı. Aynı gün Schleyer öldürüldü; cesedi 19 Ekim'de Fransa'nın Mulhouse kentinde bir arabanın bagajında bulundu.",
  kaynak:"AÇILDI/OKUNDU: bpb «Vor 45 Jahren: Entführung der \"Landshut\"» (bpb.de/kurz-knapp/hintergrund-aktuell/514196/vor-45-jahren-entfuehrung-der-landshut/) — 13 Ekim kaçırma; 18 Ekim 00.05 baskın; 19 Ekim ceset Mulhouse",
  ic_not:"Ölüm günü kaynaklarda 18 veya 19/20 Ekim diye değişir (bpb arama özeti); bu sayfa 'murdered 18 October, found 19 October' verir." },

{ kimlik:"m-034602","toprak":false,  odak_yer:["Brüksel"], t:"1979-12-12", devlet:"almanya-federal-cumhuriyeti-bati", b:"NATO Çift Karar (Doppelbeschluss) Brüksel'de alındı", tur:"ittifak", onem:3, dunya:4, kapsam:"dis", yer_id:"",
  etiket:["askeri","soguk-savas","konu-askeri","konu-diplomasi"],
  d:"NATO dışişleri ve savunma bakanları Brüksel'de orta menzilli ABD füzelerinin Batı Avrupa'ya konuşlandırılmasına ilişkin çift karar aldı. Bundestag 22 Kasım 1983'te konuşlandırmayı onayladı.",
  kaynak:"AÇILDI/OKUNDU: bpb «22. November 1983: Bundestag bestätigt Entscheidung zum NATO-Doppelbeschluss» (bpb.de/kurz-knapp/hintergrund-aktuell/280816/22-november-1983-bundestag-bestaetigt-entscheidung-zum-nato-doppelbeschluss/) — «NATO … 12 Aralık 1979 Brüksel»",
  ic_not:"Tek sayfaya dayanır; 'SS-20' ve 'dört yıl içinde görüşme başarısızsa' ayrıntıları yalnız arama özetinden (Bundestag), açılan sayfada geçmez, maddede olgu olarak güvenilmemeli." },

{ kimlik:"m-034603","toprak":false,  odak_yer:["Durlach (Karlsruhe)"], t:"1980-01-13", devlet:"almanya-federal-cumhuriyeti-bati", b:"Die Grünen federal parti olarak kuruldu (Karlsruhe)", tur:"kurulus", onem:3, dunya:2, kapsam:"ic", yer_id:"",
  etiket:["siyaset","konu-siyasi"],
  d:"Karlsruhe'deki federal delegeler toplantısında ekolojist, sosyal, tabandan demokrat ve şiddetsiz ilkelerle Yeşiller (Die Grünen) federal parti olarak kuruldu.",
  kaynak:"AÇILDI/OKUNDU: bpb Deutschland-Chronik «14. November 1982» (bpb.de/themen/zeit-kulturgeschichte/deutschland-chronik/132040/14-november-1982/) — «Auf der Bundesdelegiertenversammlung am 13. 1. 1980 in Karlsruhe hatten sich Die Grünen als Bundespartei konstituiert»",
  ic_not:"Kongre 12-13 Ocak 1980 iki gündü (bpb arama özeti ve Bundestag); bpb Chronik cümlesi 13 Ocak'ı verir, atlas t=13. '1983'te Bundestag'a giriş' kaynakta okunmadı (hafızadan; kanıt değil)." },

{ kimlik:"m-034614","toprak":false,  odak_yer:["Bonn"], t:"1983-11-22", devlet:"almanya-federal-cumhuriyeti-bati", b:"Bundestag NATO Çift Karar uyarınca ABD füzelerinin konuşlanmasını onayladı", tur:"siyaset", onem:3, dunya:4, kapsam:"ic", yer_id:"",
  etiket:["askeri","soguk-savas","konu-askeri","konu-siyasi"],
  d:"Bundestag, Federal Almanya'ya yeni ABD orta menzilli füzelerinin konuşlandırılmasını isimli oylamada 296 evet, 226 hayır, 1 çekimserle onayladı. Ülke genelinde yaklaşık 1,3 milyon kişi protesto etti.",
  kaynak:"AÇILDI/OKUNDU: bpb «22. November 1983: Bundestag bestätigt Entscheidung zum NATO-Doppelbeschluss» (bpb.de/kurz-knapp/hintergrund-aktuell/280816/22-november-1983-bundestag-bestaetigt-entscheidung-zum-nato-doppelbeschluss/) — «296 Ja, 226 Nein, 1 Enthaltung»; ~1,3 milyon gösterici ülke genelinde",
  ic_not:"Oy sayısı çelişkisi: bpb sayfası 296 evet; Bundestag arama özeti (sayfa açılmadı) '285 oy' der. Sayfa açılmadığından bpb sayısı yazıldı, çelişki beyan edildi." },

{ kimlik:"m-034616","toprak":false,  t:"1987-09-07", devlet:"almanya-demokratik-cumhuriyeti", b:"Honecker'in Bonn'a ilk resmî ziyareti (7-11 Eylül 1987)", tur:"diplomasi", onem:3, dunya:3, kapsam:"ic", yer_id:"Bonn",
  etiket:["diplomasi","konu-diplomasi"],
  d:"DDR Devlet Konseyi Başkanı ve SED Genel Sekreteri Erich Honecker, Şansölye Kohl'un daveti üzerine Federal Almanya'ya ilk resmî ziyaretini yaptı; DDR marşı ve bayrağıyla tam protokol onurlarıyla karşılandı. 8 Eylül'de çevre bilgisi, radyasyon koruması ve bilim-teknik işbirliği alanında üç anlaşma imzalandı; temel görüş ayrılıkları, özellikle ulusal soru, sürdü.",
  kaynak:"AÇILDI/OKUNDU: bpb Deutschland-Chronik «7.-11. Sept. 1987» (bpb.de/themen/zeit-kulturgeschichte/deutschland-chronik/132081/7-11-sept-1987/) — «mit allen protokollarischen Ehren, u. a. mit DDR-Hymne und DDR-Flagge»; «Drei Abkommen … am 8. 9. 1987»",
  ic_not:"Chronik başlığı 7-11 Eylül aralığıdır; atlas t=7 Eylül aralığın ilk günü (karşılama günü: bpb Deutschlandarchiv arama özeti, sayfa açılmadı)." },

// ══ IV. BARIŞÇIL DEVRİM VE BİRLEŞME (1989-2000) ═══════════════════════

{ kimlik:"m-034624","toprak":false,  odak_yer:["Sopron"], t:"1989-09-11", devlet:"almanya-demokratik-cumhuriyeti", b:"Macaristan batı sınırını DDR vatandaşlarına açtı", tur:"siyaset", onem:4, dunya:4, kapsam:"ic", yer_id:"",
  etiket:["siyaset","konu-siyasi"],
  d:"Macaristan, İçişleri Bakanı István Horváth'ın talimatıyla gece yarısı batı sınırını tüm DDR vatandaşlarına açtı. Üç günde yaklaşık 15.000, ay sonuna dek yaklaşık 30.000 kişi Avusturya üzerinden Federal Almanya'ya geçti. DDR 'Nacht-und-Nebel-Aktion' diye protesto etti, Macaristan karşı çıktı.",
  kaynak:"AÇILDI/OKUNDU: bpb Deutschland-Chronik «11. September 1989» (bpb.de/themen/zeit-kulturgeschichte/deutschland-chronik/132210/11-september-1989/) — «Ungarn öffnet um 0 Uhr auf Anweisung des Innenministers István Horváth seine Westgrenze für alle DDR-Bürger»; ~15.000 / ~30.000",
  ic_not:"19 Ağustos 1989 Sopron 'Paneuropa Pikniği' yalnız arama özetinden, ayrı madde yazılmadı." },

{ kimlik:"m-034625","toprak":false,  t:"1989-10-09", devlet:"almanya-demokratik-cumhuriyeti", b:"Leipzig Pazartesi gösterisi: güç kullanılmadı", tur:"isyan", onem:4, dunya:3, kapsam:"ic", yer_id:"Leipzig",
  etiket:["siyaset","baris-devrimi","konu-siyasi"],
  d:"Pazartesi dualarının ardından Leipzig'de yaklaşık 75.000 kişi, 17 Haziran 1953'ten beri en büyük protestoyu düzenledi ('Wir sind das Volk', 'Neues Forum zulassen'). Polis, askerî birlikler ve işyeri savaş grupları müdahale etmedi; SED yönetimi güç kullanmaktan çekindi. 'Leipziger Sechs' barışçıl diyalog çağrısı yaptı.",
  kaynak:"AÇILDI/OKUNDU: bpb Deutschland-Chronik «9. Oktober 1989» (bpb.de/themen/zeit-kulturgeschichte/deutschland-chronik/132190/9-oktober-1989/) — «ca. 75 000 Bürger»; «größten Protestkundgebung seit dem 17. 6. 1953»",
  ic_not:"Katılımcı sayısı: bpb Chronik 75.000; bpb arama özetinde çoğu bpb sayfası ~70.000 der (sayfalar açılmadı). Chronik sayısı yazıldı." },

{ kimlik:"m-034628", odak_yer:["Moskova"], t:"1990-09-12", devlet:"almanya-federal-cumhuriyeti-bati", taraflar:["almanya-federal-cumhuriyeti-bati","almanya-demokratik-cumhuriyeti"], b:"İki Artı Dört Antlaşması Moskova'da imzalandı", tur:"antlasma", onem:5, dunya:5, kapsam:"ic", yer_id:"",
  etiket:["diplomasi","konu-diplomasi"],
  d:"Moskova'daki Hotel Oktyabrskaya'da iki Alman devletinin (Lothar de Maizière, Hans-Dietrich Genscher) ve dört müttefik gücün (Şevardnadze, Baker, Hurd, Dumas) dışişleri bakanları, Almanya'ya ilişkin nihai düzenleme antlaşmasını imzaladı. Antlaşma müttefiklerin Berlin ve Almanya üzerindeki haklarını sona erdirdi; yürürlüğü 15 Mart 1991'e öngörülmüştü. Belge, birleşik Almanya'nın dış sınırını ve egemenlik rejimini de belirledi.",
  kaynak:"AÇILDI/OKUNDU: Deutscher Bundestag «12. September 1990: Zwei-plus-Vier-Vertrag» (bundestag.de/dokumente/textarchiv/1990-09-12-zwei-plus-vier-vertrag-202422) — «12. September 1990 im Hotel Oktjabrskaja in Moskau»; imzacılar; «zum 15. März 1991 in Kraft treten sollte» · Auswärtiges Amt, Vertragssammlung statusliste, BGBl. II 1990 S. 1317 (okundu); PA-X (Edinburgh) antlaşma metni, 'Done at Moscow' (okundu); CVCE (okundu)",
  ic_not:"Yürürlüğün gerçek günü Bundestag sayfasında teyitsiz (planlı gün), devletler.js künyesi (LoC) 1991-03-15 verir; bu madde yalnız imza gününü yazar. Resmî Gazete sayfası (BGBl. 1990 II) bpb 1317, Wikisource 1318 diye ayrışır (arama özeti, sayfalar açılmadı). Madde, o gün yaşayan künyeye bağlandı (önce 'almanya-birlesik' idi; olay günü o künyenin ömrü dışında).", ic_not_ikiz:"IKIZ-3112: devletler.js 1990-09-12 «İki Artı Dört (Nihai Düzenleme) Antlaşması Moskova'da imzalandı: iki Alman devleti ile dört işgalci güç, birleşik Almanya'nın dış sınırını ve egemenlik rejimini belirledi.» kaydı bu maddeyle aynı olaydı, buraya birleştirildi. ic_not: ÇİFT TEYİT: AA resmî tablo (imza 12.09.1990, tüm taraflar) + PA-X metni. BGBl taranmış resim OKUNMADI; UN Treaty Series 1696 okunmadı; Zelikow-Rice, Sarotte okunmadı." },

{ kimlik:"m-034630","toprak":false,  odak_yer:["Bonn"], t:"1991-11-14", devlet:"almanya-birlesik", b:"Bundestag Stasi Belgeleri Yasası'nı kabul etti", tur:"kanun", onem:3, dunya:2, kapsam:"ic", yer_id:"",
  etiket:["hukuk","konu-hukuk"],
  d:"Bundestag, Stasi arşivlerine erişimi düzenleyen Stasi Belgeleri Yasası'nı (StUG) büyük çoğunlukla kabul etti. Yasa 20 Aralık 1991 tarihini taşır ve 29 Aralık 1991'de yürürlüğe girdi.",
  kaynak:"Deutscher Bundestag, Webarchiv 2011: https://www.bundestag.de/webarchiv/textarchiv/2011/36573262_kw46_stasi_unterlagen-206914 (açıldı, 12.12.2026); yürürlük günü Bundesarchiv, yasa tarihi bpb Deutschland-Chronik 20. Dezember 1991",
  ic_not:"Üç ayrı gün vardır: 14 Kasım Bundestag kabulü (bu madde), 20 Aralık yasanın tarihi, 29 Aralık yürürlük. Kabul gününün birebir alıntısı alınmadı." },

{ kimlik:"m-034635","toprak":false,  odak_yer:["Brüksel"], t:"1998-05-02", devlet:"almanya-birlesik", b:"Euro'ya geçecek 11 AB üyesi Brüksel'de belirlendi (Almanya dahil)", tur:"ekonomi", onem:3, dunya:4, kapsam:"ic", yer_id:"",
  etiket:["ekonomi","avrupa","konu-ekonomi"],
  d:"AB devlet ve hükûmet başkanları, Almanya dahil on bir üye devletin ortak paraya geçeceğine oybirliğiyle karar verdi.",
  kaynak:"Avrupa Merkez Bankası, EMU tarihi: https://www.ecb.europa.eu/ecb/history-arts-culture/history/emu/html/index.de.html (okundu, 12.12.2026)",
  ic_not:"ECB 2 Mayıs 1998 der; bpb 'In der Nacht vom 2. auf den 3. Mai' der (bpb.de/kurz-knapp/hintergrund-aktuell/159105/15-jahre-euro-beschluss/). Kararın resmî günü olarak 2 Mayıs alındı." }

];
