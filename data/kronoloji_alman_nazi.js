// =====================================================================
// NAZİ ALMANYASI 1933-1945 — KRONOLOJİ (Almanya-A8, 9 Aralık 2026)
// =====================================================================
// window.KRONOLOJI_ALMAN_NAZI — kimlik alanı YAZILMADI (araç verir: node arac/kronoloji_kimlik.js ver --yaz).
// index.html ve devletler.js'e DOKUNULMADI. Şema = data/kronoloji_almanya.js.
// devlet:"almanya" (Nazi dönemi için ayrı künye id'si devletler.js'te yok).
//
// KAYNAK DİSİPLİNİ: her maddenin günü, bu oturumda AÇILIP OKUNAN sayfadan alındı
// (USHMM Holocaust Encyclopedia "Key Dates" sayfaları, DHM LeMO, Avalon Project).
// Okunmayan/açılamayan kaynaklardan madde YAZILMADI.
//
// MÜKERRER ATLANANLAR (zaten kronoloji_cok_1923_1945.js'te): Yetki Kanunu 1933-03-23,
// Uzun Bıçaklar 1934-06-30, Hindenburg'un ölümü 1934-08-02, Anschluss 1938-03-12,
// Münih 1938-09-29, Kristallnacht 1938-11-09/10, Molotov-Ribbentrop 1939-08-23,
// Fransa seferi 1940-05-10, Barbarossa 1941-06-22, Stalingrad 1943-02-02, Normandiya
// 1944-06-06, Hitler'in ölümü 1945-04-30.
// AÇILAMAYAN KAYNAKLAR: britannica.com (Kursk, Dresden, Bulge, Britain, Berlin, Reichstag fire) HTTP 403;
// dhm.de/lemo/.../austritt-aus-dem-voelkerbund-1933 404; iwm.org.uk 403; nationalww2museum.org/.../ve-day 404;
// history.army.mil DNS yok; USHMM "world-war-ii-in-europe-key-dates" 502. Bu yüzden Milletler Cemiyeti'nden
// çekilme, Britanya Savaşı, Kursk, Dresden, Berlin muharebesi, Reims imzası YAZILMADI.
// ÇELİŞKİ (mevcut atlas maddesiyle): atlasta Almanya'nın zorunlu askerliği 1935-03-16; USHMM 1935 Key Dates
// sayfasında bu madde 17 Mart altında. Bu dosyaya alınmadı; mevcut madde (m-?) ayrıca gözden geçirilmeli.
// =====================================================================

window.KRONOLOJI_ALMAN_NAZI = [

{ kimlik:"m-034435", "ic_not_d_da4": "DOGUASYA4-0101: okura görünen editör notu çıkarıldı: «(bu kararname atlasta ayrıca kayıtlıdır, 1933-02-28)»","toprak":false,  t:"1933-02-27", devlet:"almanya", b:"Reichstag binası yangınla yandı", tur:"rejim", onem:4, dunya:4, kapsam:"ic", yer_id:"Berlin",
  etiket:["siyaset","rejim","nazi-almanyasi","konu-siyasi"],
  d:"Berlin'deki Reichstag (parlamento) binası kundaklama sonucu yandı. Ertesi gün çıkarılan kararnameyle temel haklar askıya alındı; yangın muhalefete karşı olağanüstü hâl uygulamalarının gerekçesi yapıldı.",
  kaynak:"USHMM, '1933: Key Dates' https://encyclopedia.ushmm.org/content/en/article/1933-key-dates (OKUNDU): \"February 27 The German parliament (Reichstag) building burns down due to arson.\"",
  ic_not:"Gün açılan sayfadan okundu. Yangının failinin kim olduğu tartışması bu maddede hükme bağlanmadı; yalnız USHMM'nin 'arson' ifadesi alındı. Britannica 'Reichstag fire' sayfası açılamadı: HTTP 403." },

{ kimlik:"m-034436","toprak":false,  odak_yer:["Münih"], t:"1933-03-22", devlet:"almanya", b:"Dachau'da ilk SS toplama kampı kuruldu", tur:"rejim", onem:4, dunya:4, kapsam:"ic", yer_id:"",
  etiket:["rejim","baski","nazi-almanyasi","konu-siyasi"],
  d:"Dachau kasabası yakınında SS, rejimin siyasi muhaliflerini hapsetmek üzere ilk SS yönetimli toplama kampını kurdu. Kamp sonraki toplama kampı sisteminin örneği oldu.",
  kaynak:"USHMM, '1933: Key Dates' https://encyclopedia.ushmm.org/content/en/article/1933-key-dates (OKUNDU): \"March 22 Outside the town of Dachau, Germany, the SS ... the first SS-managed concentration camp to incarcerate political opponents of the regime.\"",
  ic_not:"Gün açılan sayfadan okundu; tek kaynak." },

{ kimlik:"m-034437","toprak":false,  odak_yer:["Berlin"], t:"1933-04-01", devlet:"almanya", b:"Yahudilere ait işyerlerine ülke çapında boykot", tur:"rejim", onem:3, dunya:3, kapsam:"ic", yer_id:"",
  etiket:["rejim","yahudi-karsiti","nazi-almanyasi","konu-siyasi","konu-toplumsal"],
  d:"Nazi Partisi üyeleri ve bağlı örgütler, Almanya genelinde Yahudilere ait işyerlerine yönelik boykot düzenledi ve uyguladı. Boykot, Yahudileri ekonomik hayattan dışlayan sonraki yasal ve idari önlemlerin ilkidir.",
  kaynak:"USHMM, '1933: Key Dates' https://encyclopedia.ushmm.org/content/en/article/1933-key-dates (OKUNDU): \"April 1 Nazi Party members and affiliated organizations organize and implement a nationwide boycott of Jewish-owned businesses in Germany.\"",
  ic_not:"Gün açılan sayfadan okundu; tek kaynak." },

{ kimlik:"m-034438","toprak":false,  odak_yer:["Berlin"], t:"1933-04-07", devlet:"almanya", b:"Meslek Memurluğunun Yeniden Kurulması Yasası: Yahudiler ve muhalifler devlet görevinden dışlandı", tur:"hukuk", onem:4, dunya:3, kapsam:"ic", yer_id:"",
  etiket:["hukuk","rejim","yahudi-karsiti","nazi-almanyasi","konu-hukuk"],
  d:"Alman hükûmeti, Yahudileri ve siyasi muhalifleri bütün kamu görevlerinden dışlayan Meslek Memurluğunun Yeniden Kurulması Yasası'nı çıkardı. Yasa, Yahudilere karşı ilk yasal ayrımcılık düzenlemesidir.",
  kaynak:"USHMM, '1933: Key Dates' https://encyclopedia.ushmm.org/content/en/article/1933-key-dates (OKUNDU): \"April 7 ... the Law for the Restoration of the Professional Civil Service, which excludes Jews and political opponents from all civil service positions.\"",
  ic_not:"Gün açılan sayfadan okundu; tek kaynak. Yasanın Türkçe adı çeviridir (Gesetz zur Wiederherstellung des Berufsbeamtentums)." },

{ kimlik:"m-034439","toprak":false,  t:"1933-05-10", devlet:"almanya", b:"Nazi destekli öğrenci örgütleri kitap yaktı", tur:"rejim", onem:3, dunya:3, kapsam:"ic", yer_id:"Berlin",
  etiket:["kultur","rejim","nazi-almanyasi","konu-kultur"],
  d:"Nazi Partisi üyelerinin desteklediği Alman öğrenci örgütleri, Yahudi yazarların, siyasi muhaliflerin ve liberal aydınların kitaplarını toplu hâlde yaktı.",
  kaynak:"USHMM, '1933: Key Dates' https://encyclopedia.ushmm.org/content/en/article/1933-key-dates (OKUNDU): \"May 10 German student organizations supported by Nazi Party members held book burnings. They burn books written by Jews, political opponents, and liberal intellectuals.\"",
  ic_not:"Gün açılan sayfadan okundu. Sayfa yer belirtmediği için yer_id Berlin kayıtta tek yer olarak seçildi; yangınlar birçok Alman şehrinde yapıldı (sayfada şehir sayılmıyor)." },

{ kimlik:"m-034441","toprak":false,  t:"1935-09-15", devlet:"almanya", b:"Nürnberg Yasaları: Reich Yurttaşlık Yasası ve Alman Kanı ve Onurunu Koruma Yasası", tur:"hukuk", onem:5, dunya:5, kapsam:"ic", yer_id:"Nürnberg",
  etiket:["hukuk","rejim","yahudi-karsiti","nazi-almanyasi","konu-hukuk","konu-siyasi"],
  d:"Hitler, Nürnberg'deki Nazi Partisi kongresinde Reich Yurttaşlık Yasası'nı ve Alman Kanı ve Onurunu Koruma Yasası'nı duyurdu. Yasalar Yahudileri ikinci sınıf yurttaş yaptı; Yahudilerle 'Alman ya da akraba kanlı' kişiler arasındaki evlilikleri yasakladı ve cinsel ilişkiyi suç saydı. Sonradan Romanlara ve siyahlara da uygulandı.",
  kaynak:"USHMM, '1935: Key Dates' https://encyclopedia.ushmm.org/content/en/article/1935-key-dates (OKUNDU): \"September 15 The German government decrees the Reich Citizenship Law and the Law for the Protection of the German Blood and Honor. Hitler announces the measures at the Nazi Party rally in Nuremberg.\"",
  ic_not:"Gün açılan sayfadan okundu; tek kaynak." },

{ kimlik:"m-034443","toprak":false,  t:"1936-08-01", devlet:"almanya", b:"Berlin Yaz Olimpiyatları açıldı", tur:"spor", onem:3, dunya:4, kapsam:"ic", yer_id:"Berlin",
  etiket:["spor","propaganda","nazi-almanyasi","konu-kultur"],
  d:"Berlin'de dünyanın birçok ülkesinden sporcu ve seyircinin katıldığı Yaz Olimpiyatları açıldı. Nazi hükûmeti oyunları propaganda başarısı olarak kullandı; yabancı gözlemcilere saygın görünmek için Yahudi karşıtı gösterileri geçici olarak gizledi ve ayrımcı uygulamaları frenledi.",
  kaynak:"USHMM, '1936: Key Dates' https://encyclopedia.ushmm.org/content/en/article/1936-key-dates (OKUNDU): \"August 1 The Summer Olympic Games open in Berlin, attended by athletes and spectators from countries around the world.\"",
  ic_not:"Açılış günü açılan sayfadan okundu (kapanış günü okunmadı). Sayfanın propaganda yorumu özetlendi." },

{ kimlik:"m-034457","toprak":false,  odak_yer:["Krakov"], t:"1940-05-20", devlet:"almanya", b:"SS, Auschwitz I toplama kampını Oświęcim yakınında kurdu", tur:"rejim", onem:4, dunya:4, kapsam:"ic", yer_id:"",
  etiket:["rejim","baski","nazi-almanyasi","konu-siyasi"],
  d:"SS yönetimi, işgal altındaki Polonya'da Oświęcim şehri yakınında Auschwitz toplama kampını (Auschwitz I) kurdu. Kamp, sonradan Auschwitz-Birkenau imha merkezini de içeren kompleksin çekirdeğidir.",
  kaynak:"USHMM, '1940: Key Dates' https://encyclopedia.ushmm.org/content/en/article/1940-key-dates (OKUNDU): \"May 20 SS authorities establish the Auschwitz concentration camp (Auschwitz I) outside the Polish city of Oswiecim\"",
  ic_not:"Gün açılan sayfadan okundu; tek kaynak. Kapsam: olay Polonya'da gerçekleşse de Alman SS yönetiminin eylemidir." },

{ kimlik:"m-034465","toprak":false,  t:"1940-11-15", devlet:"almanya", b:"Varşova gettosu mühürlendi", tur:"rejim", onem:4, dunya:4, kapsam:"ic", yer_id:"Varşova",
  etiket:["rejim","baski","yahudi-karsiti","nazi-almanyasi","konu-toplumsal"],
  d:"Alman makamları, Genel Valilik (Generalgouvernement) içindeki Varşova gettosunun mühürlenmesini emretti. Yahudi nüfus şehrin ayrılmış bölgesine kapatıldı.",
  kaynak:"USHMM, '1940: Key Dates' https://encyclopedia.ushmm.org/content/en/article/1940-key-dates (OKUNDU): \"November 15 German authorities order the Warsaw ghetto in the Generalgouvernement to be sealed.\"",
  ic_not:"Gün açılan sayfadan okundu; tek kaynak. Not: sayfa 'emretti' (order) diyor; fiilî mühürlemenin günü sayfada ayrıca yok." },

{ kimlik:"m-034467","toprak":false,  odak_yer:["Kiev"], t:"1941-09-29", devlet:"almanya", b:"Babi Yar katliamı: Kiev yakınında yaklaşık 33.000 kişi vuruldu", tur:"rejim", onem:4, dunya:4, kapsam:"ic", yer_id:"",
  etiket:["rejim","baski","yahudi-karsiti","nazi-almanyasi","konu-askeri"],
  d:"Ukrayna'daki Üst SS ve Polis Lideri Friedrich Jeckeln'in komuta ve koordinasyonunda, SS ve polis birlikleri, Ukraynalı yardımcılar ve Alman askerlerin desteğiyle Kiev dış mahallesindeki Babi Yar yarında yaklaşık 33.000 kişiyi, çoğu Yahudi olmak üzere, vurdu. İzleyen aylarda aynı yerde binlerce Yahudi, Roman ve Sovyet savaş esiri öldürüldü.",
  kaynak:"USHMM, '1941: Key Dates' https://encyclopedia.ushmm.org/content/en/article/1941-key-dates (OKUNDU): \"September 29-30 ... shoot approximately 33,000 persons, mostly Jews, at the Babi Yar ravine on the outskirts of Kiev, Ukraine.\"",
  ic_not:"Sayfa 29-30 Eylül aralığını verir; atlasta eylemin ilk günü 29 Eylül yazıldı. Kapsam 'ic' seçildi (Alman SS/polis eylemi); işgal topraklarında gerçekleşti." },

{ kimlik:"m-034469","toprak":false,  odak_yer:["Łódź"], t:"1941-12-08", devlet:"almanya", b:"Chełmno imha merkezinde öldürmeler başladı", tur:"rejim", onem:4, dunya:4, kapsam:"ic", yer_id:"",
  etiket:["rejim","baski","yahudi-karsiti","nazi-almanyasi","konu-toplumsal"],
  d:"Łódź'ün yaklaşık 65 km kuzeybatısındaki Chełmno imha merkezinde öldürme faaliyeti başladı. Merkez Aralık 1941-Nisan 1943 ile Haziran 1944-Ocak 1945 arasında işletildi.",
  kaynak:"USHMM, '1941: Key Dates' https://encyclopedia.ushmm.org/content/en/article/1941-key-dates (OKUNDU): \"December 8 Killing operations begin at the Chełmno killing center, located about 40 miles northwest of Łódź. The killing center operates from December 1941 until April 1943 and then from June 1944 until January 1945.\"",
  ic_not:"Gün açılan sayfadan okundu; tek kaynak." },

{ kimlik:"m-034471","toprak":false,  t:"1942-01-20", devlet:"almanya", b:"Wannsee Konferansı: Avrupa çapında 'Yahudi Sorununun Nihai Çözümü' koordinasyonu", tur:"rejim", onem:5, dunya:5, kapsam:"ic", yer_id:"Berlin",
  etiket:["rejim","yahudi-karsiti","nazi-almanyasi","konu-siyasi"],
  d:"RSHA şefi Reinhard Heydrich, Berlin dışındaki bir villada Wannsee Konferansı'nı topladı. Alman devleti ve Nazi Partisi'nin kilit yetkililerine Avrupa çapında 'Yahudi Sorununun Nihai Çözümü'nün koordinasyonuna dair planları sundu.",
  kaynak:"USHMM, '1942: Key Dates' https://encyclopedia.ushmm.org/content/en/article/1942-key-dates (OKUNDU): \"January 20 Reich Security Main Office (RSHA) chief Reinhard Heydrich convenes the Wannsee Conference in a villa outside Berlin ... presents plans to coordinate a European-wide 'Final Solution of the Jewish Question'\"",
  ic_not:"Gün açılan sayfadan okundu; tek kaynak." },

{ kimlik:"m-034472","toprak":false,  t:"1942-07-22", devlet:"almanya", b:"Varşova gettosundan Treblinka'ya toplu sürgün başladı", tur:"rejim", onem:4, dunya:4, kapsam:"ic", yer_id:"Varşova",
  etiket:["rejim","baski","yahudi-karsiti","nazi-almanyasi","konu-toplumsal"],
  d:"22 Temmuz-21 Eylül 1942 arasında Alman SS ve polis makamları, yardımcı birliklerin desteğiyle, Varşova gettosundan yaklaşık 265.000 Yahudiyi Treblinka imha merkezine sürdü; sürgün harekâtı sırasında gettoda yaklaşık 35.000 Yahudi öldürüldü.",
  kaynak:"USHMM, '1942: Key Dates' https://encyclopedia.ushmm.org/content/en/article/1942-key-dates (OKUNDU): \"Between July 22 and September 21 ... deport approximately 265,000 Jews from the Warsaw ghetto to the Treblinka killing center. German forces kill approximately 35,000 Jews in the ghetto during the deportation operation.\"",
  ic_not:"Başlangıç günü açılan sayfadan okundu; tek kaynak." },

{ kimlik:"m-034474","toprak":false,  t:"1943-02-18", devlet:"almanya", b:"Goebbels Sportpalast'ta 'Total Savaş' ilan etti", tur:"siyaset", onem:3, dunya:3, kapsam:"ic", yer_id:"Berlin",
  etiket:["siyaset","propaganda","nazi-almanyasi","konu-siyasi"],
  d:"Propaganda Bakanı Joseph Goebbels, Stalingrad yenilgisinden sonra, yaklaşık 3.000 seçilmiş dinleyicinin önünde Berlin Sportpalast'ında 'Total Savaş'ı (Totaler Krieg) ilan etti. Konuşma, nihai zafere dair büyüyen kuşkuları bastırma girişimiydi.",
  kaynak:"DHM LeMO, 'Totaler Krieg' https://www.dhm.de/lemo/kapitel/der-zweite-weltkrieg/kriegsverlauf/totaler-krieg (OKUNDU): \"Am 18. Februar 1943 proklamierte Reichspropagandaminister Joseph Goebbels den 'Totalen Krieg'.\"; ikinci sayfa 'stalingrad' aynı günü verir; Sportpalast yeri bir sayfada geçti, diğerinde geçmedi.",
  ic_not:"Çift sayfa teyidi aynı kuruma (DHM) aittir, bağımsız çift teyit sayılmaz. Gün ve 'Sportpalast, yaklaşık 3000 seçilmiş dinleyici' bilgisi açılan DHM sayfalarından okundu." },

{ kimlik:"m-034480","toprak":false,  odak_yer:["Königsberg","Berlin"], t:"1944-07-20", devlet:"almanya", b:"Stauffenberg ve ortakları Hitler'e suikast girişiminde bulundu", tur:"siyaset", onem:4, dunya:4, kapsam:"ic", yer_id:"",
  etiket:["siyaset","direnis","nazi-almanyasi","konu-siyasi"],
  d:"Albay Claus von Stauffenberg ve diğer komplocular Hitler'e suikast girişiminde bulundu. Hitler sağ kurtuldu, darbe başarısız oldu; rejim kitlesel idamlar ve Alman sivil toplumuna yönelik sert bir baskıyla karşılık verdi.",
  kaynak:"USHMM, '1944: Key Dates' https://encyclopedia.ushmm.org/content/en/article/1944-key-dates (OKUNDU): \"German Colonel Claus von Stauffenberg and other conspirators attempt to assassinate Adolf Hitler\" (July 20).",
  ic_not:"Gün açılan sayfadan okundu; tek kaynak." },

{ kimlik:"m-034486","toprak":true,  yer_kon:[50.03437,19.21037], ic_not_odak:"ODAK-3112: Auschwitz = Oświęcim · konum: GeoNames #3089658", t:"1945-01-27", devlet:"almanya", b:"Sovyet birlikleri Auschwitz'i kurtardı", tur:"savas", onem:4, dunya:5, kapsam:"ic", yer_id:"",
  etiket:["savas","nazi-almanyasi","konu-askeri","toprak-kayip"],
  d:"Sovyet birlikleri Auschwitz'i kurtardı; ana kamp ve alt kamplarda geride bırakılmış yaklaşık 7.000 tutuklu buldu.",
  kaynak:"USHMM, '1945: Key Dates' https://encyclopedia.ushmm.org/content/en/article/1945-key-dates (OKUNDU): \"January 27 Soviet troops liberate Auschwitz, finding approximately 7,000 prisoners left behind in the main camp and its subcamps.\"",
  ic_not:"Gün açılan sayfadan okundu; tek kaynak. Olay Sovyet askerî eylemidir; kapsam yine de ic işaretlendi (Nazi Almanyası dosyasında kalsın diye)." },

{ kimlik:"m-034490","toprak":true,  odak_yer:["Reims"], t:"1945-05-07", devlet:"almanya", b:"Alman silahlı kuvvetleri Batıda kayıtsız şartsız teslim oldu", tur:"son", onem:5, dunya:5, kapsam:"ic", yer_id:"",
  etiket:["savas","son","nazi-almanyasi","konu-askeri"],
  d:"Alman silahlı kuvvetleri Batı cephesinde 7 Mayıs 1945'te kayıtsız şartsız teslim oldu; Doğu'da teslim 9 Mayıs'ta gerçekleşti. Müttefikler 8 Mayıs 1945'i Avrupa'da Zafer Günü (V-E Day) ilan etti.",
  kaynak:"USHMM, '1945: Key Dates' https://encyclopedia.ushmm.org/content/en/article/1945-key-dates (OKUNDU): \"May 7-9 German armed forces surrender unconditionally in the West on May 7 and in the East on May 9. Allied forces proclaim May 8, 1945, to be Victory in Europe Day (V-E Day).\"",
  ic_not:"Gün (7 Mayıs Batı) açılan sayfadan okundu; tek kaynak. İmza yeri (Reims) bu oturumda açılan kaynakta doğrulanmadı, yazılmadı. Hitler'in ölümü (30 Nisan) atlasta ayrı maddedir." },

];
