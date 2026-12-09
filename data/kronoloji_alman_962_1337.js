// =====================================================================
// ALMANYA 962-1337 — KRONOLOJI (Kutsal Roma omurgası: Ottonlar, Salier, Staufer, Interregnum, Habsburg-Nassau-Luxemburg)
// =====================================================================
// window.KRONOLOJI_ALMAN_962_1337 — Almanya-A1 · 9 Aralık 2026.
// data/devletler.js'e ve index.html'e DOKUNULMADI. `kimlik` alanı YAZILMADI (araç verir).
// `devlet:` = devletler.js'teki gerçek id'ler: almanya (Kutsal Roma 962-1806), saksonya-dukaligi.
//
// MÜKERRER TARAMASI (data/kronoloji*.js + olaylar*.js, 962-1337 arası; node ile yüklenip tarandı).
// ZATEN VAR, TEKRAR YAZILMADI: I. Otto imparatorluk tacı 962-02-02 · Privilegium Ottonianum 962-02-13 ·
// II. Konrad seçimi 1024-09-04 · Burgonya mirası 1032 · Worms Sinodu 1076 · Canossa 1077-01-28 ·
// IV. Heinrich'in 1084 tacı · V. Heinrich'in 1111-04-13 tacı · Worms Konkordatosu 1122-09-23 ·
// III. Konrad seçimi 1138-03-07 · Barbarossa seçimi 1152-03-05 ve tacı 1155-06-18 · Privilegium Minus 1156 ·
// Milano 1162 · Legnano 1176-05-29 · Venedik Barışı 1177 · Konstanz Barışı 1183-06-25 ·
// Barbarossa'nın ölümü 1190-06-10 · VI. Heinrich Sicilya 1194 · II. Friedrich tacı 1220-11-22 ·
// Melfi 1231 · Cortenuova 1237 · II. Friedrich'in ölümü 1250-12-13 · Interregnum (IV. Konrad) 1254-05-21 ·
// Konradin 1268 · Rudolf'un Aachen tacı 1273-10-24 · Viyana Barışı 1276-11-21 · Marchfeld 1278-08-26 ·
// Augsburg 1282-12-27. Henry the Lion'un 1180 düşüşü "1180-01-01" yıl hassasiyetli sınır
// kaydıyla (saksonya-dukaligi, kronoloji_sinir_once1281_zincir_bati) VAR; aşağıdaki Gelnhausen
// maddesi (1180-04-13) onun GÜN hassasiyetli kronoloji karşılığıdır, gün kaynakta okunmuştur.
//
// KAYNAK DİSİPLİNİ: "AÇILDI/OKUNDU" = sayfa WebFetch ile bu oturumda açılıp o gün/olgu sayfadan
// okunmuştur. Bütün sayfalar Deutsche Biographie (deutsche-biographie.de: NDB + ADB metinleri).
// Açılamayan: Britannica «Battle of Lechfeld» (https://www.britannica.com/topic/Battle-of-Lechfeld) — 403
// (aşılmadı). Regesta Imperii / dMGH bu oturumda açılmadı (arama yalnız Deutsche Biographie sayfalarına
// götürdü); bu yüzden gün/ay kesişimi Regesta ile TEYİT EDİLMEDİ — madde başına tek kaynak (NDB/ADB)
// vardır, "çift teyit" iddiası YOK. Vikipedi kullanılmadı. Başlık/UA taklidi yapılmadı.
// 962-1337 Orta Çağ: bütün günler Jülyen takvimi (Alman devletleri 1582 öncesi), kaynakta yazan gündür, çevrilmedi.
// 940'lar boş bırakıldı: 962 öncesi olay; Almanya künyesi 962'de başlar (hayalet devlet riski).
// =====================================================================

window.KRONOLOJI_ALMAN_962_1337 = [

// ══ I. OTTONLAR VE SALİERLER (962-1125) ═════════════════════════════

{ t:"0983-06-29", devlet:"almanya", b:"Slav ayaklanması: Elbe Slavları Havelberg'e saldırdı", tur:"isyan", onem:4, dunya:2, kapsam:"ic", yer_id:"Havelberg",
  etiket:["savas","konu-siyasi"],
  d:"Haziran 1983'te Elbe Slavları Havelberg'e saldırdı ve Sakson garnizonunu öldürdü. Ayaklanma I. Otto'nun doğuda yürüttüğü misyon çalışmasını yıktı.",
  kaynak:"AÇILDI/OKUNDU: Deutsche Biographie «Otto II.» (deutsche-biographie.de/sfz74083.html) — ADB: «Am 29. Juni 983 griffen sie Havelberg an, machten die sächsische Besatzung nieder»; NDB: Haziran 983 büyük Slav ayaklanması, I. Otto'nun misyon eserini yok etti",
  ic_not:"Jülyen kaynak günü (ADB). Aynı sayfada Cotrone yenilgisi 13.7.982 (NDB) / 13-15 Temmuz arasında (ADB, gün kesin değil) verilir; gün kesinleşmediği için ayrı madde yazılmadı." },

{ t:"0996-05-21", devlet:"almanya", b:"III. Otto Roma'da Aziz Petrus'ta imparator tacı giydi", tur:"hukumdar", onem:4, dunya:3, kapsam:"ic", yer_id:"Roma",
  etiket:["siyaset","konu-siyasi"],
  d:"III. Otto, 21 Mayıs 996'da Aziz Petrus Bazilikası'nda Papa V. Gregor tarafından imparator tacı giydi.",
  kaynak:"AÇILDI/OKUNDU: Deutsche Biographie «Otto III.» (deutsche-biographie.de/sfz74084.html) — NDB: «der ihn am 21.5.996 in St. Peter zum Kaiser krönte»",
  ic_not:"Jülyen kaynak günü. Aynı sayfada başka tam tarih: ölümü 23 Ocak 1002 (ADB, Paterno)." },

{ t:"1002-06-07", devlet:"almanya", b:"II. Heinrich Mainz'da Roma kralı olarak kutsandı ve taç giydi", tur:"hukumdar", onem:3, dunya:2, kapsam:"ic", yer_id:"Mainz",
  etiket:["siyaset","konu-siyasi"],
  d:"II. Heinrich, III. Otto'nun ölümünden sonra Bavyera ve Frank ileri gelenlerince seçildi ve 7 Haziran'da Mainz Başpiskoposu tarafından kutsanıp taç giydirildi. Sakson ileri gelenlerinin tanıması Merseburg'da 25 Temmuz'da yapıldı.",
  kaynak:"AÇILDI/OKUNDU: Deutsche Biographie «Heinrich II.» (deutsche-biographie.de/sfz53169.html) — NDB: «am 7. Juni vom Erzbischof gesalbt und gekrönt»; ADB: «feierlichen Anerkennung in Merseburg am 25. Juli»",
  ic_not:"Jülyen kaynak günü. Sayfa alıntılarında yıl cümlenin kendisinde değil, çevreleyen 1002 olaylarından okunur. Arama özeti (açılmayan Heidelberg dergi makalesi) 6 Haziran 1002 dedi; açılmadığı için çelişki olarak sayılmadı." },

{ t:"1014-02-14", devlet:"almanya", b:"II. Heinrich Roma'da imparator tacı giydi", tur:"hukumdar", onem:3, dunya:2, kapsam:"ic", yer_id:"Roma",
  etiket:["siyaset","konu-siyasi"],
  d:"II. Heinrich 14 Şubat 1014'te Roma'da imparator olarak taç giydi.",
  kaynak:"AÇILDI/OKUNDU: Deutsche Biographie «Heinrich II.» (deutsche-biographie.de/sfz53169.html) — NDB: «am 14.2.1014 in Rom zum Kaiser gekrönt wurde»",
  ic_not:"Jülyen kaynak günü. Aynı sayfada ölümü 13 Temmuz 1024 (ADB, Grona)." },

{ t:"1027-03-26", devlet:"almanya", b:"II. Konrad Roma'da imparator tacı giydi", tur:"hukumdar", onem:4, dunya:3, kapsam:"ic", yer_id:"Roma",
  etiket:["siyaset","konu-siyasi"],
  d:"II. Konrad, 26 Mart 1027'de Paskalya günü Roma'da imparator olarak taç giydi.",
  kaynak:"AÇILDI/OKUNDU: Deutsche Biographie «Konrad II. (Salier)» (deutsche-biographie.de/sfz57382.html) — ADB: «krönte ihn am Ostertage (26. März) des J. 1027 zum Kaiser»; NDB yalnız «Ostern 1027»",
  ic_not:"Jülyen kaynak günü (ADB; NDB günü vermez, Paskalya der). Aynı sayfada 1037 Lehensconstitution 20 Mayıs (ADB), NDB yalnız Mayıs 1037; ayrı madde yazılmadı." },

{ t:"1046-12-20", devlet:"almanya", b:"Sutri Sinodu: III. Heinrich iki papayı görevden aldırdı", tur:"din", onem:4, dunya:3, kapsam:"ic", yer_id:"Sutri",
  etiket:["din","siyaset","konu-din"],
  d:"III. Heinrich, 20 Aralık 1046'daki Sutri Sinodu'nda VI. Gregor ile III. Silvester'in görevden alındığını ilan ettirdi; Roma'da kısa süre sonra IX. Benedikt de aynı akıbete uğradı.",
  kaynak:"AÇILDI/OKUNDU: Deutsche Biographie «Heinrich III.» (deutsche-biographie.de/sfz49299.html) — NDB: Sutri sinodunda Gregor VI. ve Silvester III. için görevden alma ilanı; ADB aynı gün (20 Aralık)",
  ic_not:"Jülyen kaynak günü. Arama özeti Clemens II maddesinin Roma sinodunu 23/24 Aralık verdiğini söyledi (açılmadı)." },

{ t:"1046-12-25", devlet:"almanya", b:"III. Heinrich ve Agnes Roma'da imparator tacı giydi; II. Clemens papa oldu", tur:"hukumdar", onem:4, dunya:3, kapsam:"ic", yer_id:"Roma",
  etiket:["siyaset","din","konu-siyasi"],
  d:"25 Aralık 1046'da Bamberg Piskoposu Suidger, II. Clemens adıyla papa seçildi; aynı gün III. Heinrich ve eşi Agnes Aziz Petrus'ta ondan imparatorluk tacını aldı.",
  kaynak:"AÇILDI/OKUNDU: Deutsche Biographie «Heinrich III.» (deutsche-biographie.de/sfz49299.html) — NDB: «Am gleichen Tage empfing H. gemeinsam mit seiner Gemahlin Agnes von ihm die Kaiserkrone»; 25 Aralık papa seçimiyle aynı gün",
  ic_not:"Jülyen kaynak günü. 25 Aralık günü NDB'de papa seçimi için açıkça yazılı, taç «aynı gün» ifadesiyle bağlanıyor. Aynı sayfada ölümü 5 Ekim 1056 (ADB/NDB) — ayrı madde." },

{ t:"1056-10-05", devlet:"almanya", b:"III. Heinrich Bodfeld'de öldü", tur:"olum", onem:3, dunya:2, kapsam:"ic", yer_id:"Bodfeld",
  etiket:["siyaset","konu-siyasi"],
  d:"III. Heinrich 5 Ekim 1056'da Harz'daki Bodfeld'de öldü.",
  kaynak:"AÇILDI/OKUNDU: Deutsche Biographie «Heinrich III.» (deutsche-biographie.de/sfz49299.html) — ADB: «gestorben am 5. October 1056» Bodfeld; NDB aynı gün",
  ic_not:"Jülyen kaynak günü." },

{ t:"1062-01-01", devlet:"almanya", b:"Kaiserswerth darbesi: Anno, genç IV. Heinrich'i kaçırıp naipliğe son verdi", tur:"siyaset", onem:3, dunya:2, kapsam:"ic", yer_id:"Köln",
  etiket:["siyaset","konu-siyasi"],
  d:"Köln Başpiskoposu Anno, 11 yaşındaki IV. Heinrich'i bir gemiyle Köln'e kaçırdı ve imparatoriçe Agnes'in naipliğine son verdi (Kaiserswerth darbesi).",
  kaynak:"AÇILDI/OKUNDU: Deutsche Biographie «Heinrich IV. (Salier)» (deutsche-biographie.de/sfz70049.html) — NDB: «indem Anno den 11jährigen H. zu Schiff nach Köln entführte und der Regentschaft der Kaiserin ein Ende setzte»; AÇILDI/OKUNDU: Deutsche Biographie «Anno» (deutsche-biographie.de/sfz69351.html) — ADB: «im Mai 1062 in Kaiserswerth», NDB: «nach 31.3.1062»",
  ic_not:"GÜN YOK: ADB Mayıs 1062, NDB yalnız 31 Mart 1062'den sonra der; gün kaynakta bulunmadığı için YYYY-01-01 (yıl hassasiyeti) yazıldı. Arama özeti Nisan 1062 dedi (sayfa açılmadı)." },

{ t:"1076-02-22", devlet:"almanya", b:"Papa VII. Gregor IV. Heinrich'i aforoz etti", tur:"din", onem:5, dunya:3, kapsam:"ic", yer_id:"Roma",
  etiket:["din","siyaset","konu-din"],
  d:"Papa VII. Gregor, 22 Şubat'ta kralı aforoz etti.",
  kaynak:"AÇILDI/OKUNDU: Deutsche Biographie «Heinrich IV. (Salier)» (deutsche-biographie.de/sfz70049.html) — ADB: «indem er am 22. Februar den König bannte» (1076 yılı çevreleyen Worms/Trebur olaylarından)",
  ic_not:"Jülyen kaynak günü. Aynı sayfada ADB Worms Sinodu'nu '24. Januar 1077' yazar, NDB ise 24.1. (1076) — ADB'de yıl çelişkisi; Worms maddesi zaten başka dosyada olduğundan burada kullanılmadı." },

{ t:"1077-03-15", devlet:"almanya", b:"Forchheim'da Rudolf von Rheinfelden karşı kral seçildi", tur:"siyaset", onem:4, dunya:2, kapsam:"ic", yer_id:"Forchheim",
  etiket:["siyaset","konu-siyasi"],
  d:"Papa taraftarı prensler 15 Mart 1077'de Forchheim'da Swabia Dükü Rudolf'u karşı kral seçti.",
  kaynak:"AÇILDI/OKUNDU: Deutsche Biographie «Heinrich IV. (Salier)» (deutsche-biographie.de/sfz70049.html) — NDB: «erhoben am 15.3.1077 in Forchheim den Schwabenherzog Rudolf zum Gegenkönig»",
  ic_not:"Jülyen kaynak günü. Canossa (1077-01-28) zaten kayıtlıdır." },

{ t:"1106-08-07", devlet:"almanya", b:"IV. Heinrich Lüttich'te (Liège) öldü", tur:"olum", onem:3, dunya:2, kapsam:"ic", yer_id:"Liège",
  etiket:["siyaset","konu-siyasi"],
  d:"Imparator IV. Heinrich 7 Ağustos 1106'da Lüttich'te öldü.",
  kaynak:"AÇILDI/OKUNDU: Deutsche Biographie «Heinrich IV. (Salier)» (deutsche-biographie.de/sfz70049.html) — ADB: «starb der Kaiser am 7. August 1106 ... in Lüttich»",
  ic_not:"Jülyen kaynak günü. V. Heinrich'in 1105 zorunlu tahttan indirmesi NDB'de yalnız yıl (1105) olarak geçer; ayrı madde yazılmadı." },

{ t:"1125-08-30", devlet:"almanya", b:"Lothar von Süpplingenburg (Saksonya) Roma kralı seçildi", tur:"hukumdar", onem:4, dunya:2, kapsam:"ic", yer_id:"Mainz",
  etiket:["siyaset","konu-siyasi"],
  d:"V. Heinrich'in ölümünden sonra seçim görüşmeleri 24 Ağustos 1125'te başladı; 30 Ağustos'ta Saksonya Dükü Lothar kral seçildi. Aachen'de 13 Eylül 1125'te taç giydi.",
  kaynak:"AÇILDI/OKUNDU: Deutsche Biographie «Lothar III.» (deutsche-biographie.de/sfz70555.html) — ADB: «am 30. August wurde L. von Sachsen zum König gewählt»; NDB: «Am 13.9.1125 wurde L. von EB Friedrich von Köln in Aachen gekrönt»",
  ic_not:"Jülyen kaynak günü. 4 Haziran 1133 imparator tacı (ADB) ve ölümü 4 Aralık 1137 aynı sayfada; V. Heinrich'in ölümü 1125-05-23 başka dosyada kayıtlı." },

{ t:"1133-06-04", devlet:"almanya", b:"III. Lothar ve Richenza Roma'da Papa II. Innocentius'tan taç giydi", tur:"hukumdar", onem:3, dunya:2, kapsam:"ic", yer_id:"Roma",
  etiket:["siyaset","konu-siyasi"],
  d:"Lothar ve eşi Richenza 4 Haziran 1133'te Papa II. Innocentius tarafından taçlandırıldı.",
  kaynak:"AÇILDI/OKUNDU: Deutsche Biographie «Lothar III.» (deutsche-biographie.de/sfz70555.html) — ADB: «Am 4. Juni 1133 wurden L. und Richenza durch Innocenz gekrönt»",
  ic_not:"Jülyen kaynak günü." },

// ══ II. STAUFER VE WELFLER (1138-1250) ══════════════════════════════

{ t:"1180-04-13", devlet:"saksonya-dukaligi", b:"Gelnhausen Reichstag'ı: Aslan Henry'nin Saksonya Dükalığı bölüştürüldü", tur:"bolunme", onem:5, dunya:3, kapsam:"ic", yer_id:"Gelnhausen",
  etiket:["siyaset","konu-siyasi"],
  d:"Aslan Henry'nin imparatorluk lehenleri Ocak 1180'de Würzburg'da prensler hükmüyle elinden alınmıştı; 13 Nisan 1180'de Gelnhausen'de Saksonya Dükalığı yeniden dağıtıldı. Eylül 1180'de Bavyera, Wittelsbach'lı Otto'ya lehen verildi. Henry Kasım 1181'de Erfurt'ta boyun eğdi, dükalıklardan vazgeçti, Braunschweig ve Lüneburg allodyal mülkleri kendisine kaldı.",
  kaynak:"AÇILDI/OKUNDU: Deutsche Biographie «Heinrich der Löwe» (deutsche-biographie.de/sfz70083.html) — ADB: «am 13. April 1180 wurde zu Gelnhausen das Herzogthum Sachsen vertheilt»; NDB: «im April 1180 ... Gelnhausen», «im September 1180 Pfalzgraf Otto von Wittelsbach belehnt», «im November (1181) ... Erfurt»",
  ic_not:"Jülyen kaynak günü (ADB 13 Nisan; NDB yalnız Nisan 1180). Yıl hassasiyetli sınır kaydı '1180-01-01 Aslan Henry Saksonya dükalığını kaybetti' (kronoloji_sinir_once1281_zincir_bati) bu maddenin kaba karşılığıdır — Değişmez 2 için gün hassasiyetli kronoloji karşılığı. Sayfada 1158 Münih kuruluşu yok (NDB: 1157'de Föhring pazarı kaldırıldı); o yüzden eklenmedi." },

{ t:"1189-05-11", devlet:"almanya", b:"Barbarossa'nın III. Haçlı Seferi ordusu Regensburg'dan kara yoluna çıktı", tur:"savas", onem:4, dunya:3, kapsam:"ic", yer_id:"Regensburg",
  etiket:["savas","konu-din"],
  d:"11 Mayıs'tan itibaren ordu, Regensburg'dan Viyana'ya kadar Tuna'yı izleyen kara yoluna çıktı.",
  kaynak:"AÇILDI/OKUNDU: Deutsche Biographie «Friedrich I. Barbarossa» (deutsche-biographie.de/sfz69823.html) — NDB: «Seit 11. Mai dem Landweg des Heeres von Regensburg bis Wien auf der Donau folgend»",
  ic_not:"Jülyen kaynak günü. 'Seit 11. Mai' cümlesinde yıl yazmaz; 1189 çevreleyen Nürnberg Hoftag'ı (1189 başı) bağlamından okunur. Sayfa 100.000 karakterden sonrası okunmadı. Barbarossa'nın ölümü 1190-06-10 zaten kayıtlı." },

{ t:"1191-04-15", devlet:"almanya", b:"VI. Heinrich Roma'da Papa III. Coelestin'den imparator tacı giydi", tur:"hukumdar", onem:3, dunya:2, kapsam:"ic", yer_id:"Roma",
  etiket:["siyaset","konu-siyasi"],
  d:"VI. Heinrich'i yeni seçilen Papa III. Coelestin 15 Nisan 1191'de imparator olarak taçlandırdı.",
  kaynak:"AÇILDI/OKUNDU: Deutsche Biographie «Heinrich VI.» (deutsche-biographie.de/sfz70050.html) — NDB: «krönte ihn der neugewählte Coelestin III. am 15.4.1191 zum Kaiser»",
  ic_not:"Jülyen kaynak günü. Bu gün 14 Nisan değil, NDB 15 Nisan der. Sicilya tacı 25 Aralık 1194 zaten başka kayıtta." },

{ t:"1198-03-08", devlet:"almanya", b:"Staufer partisi Mühlhausen'de Philipp von Schwaben'i kral seçti", tur:"hukumdar", onem:4, dunya:2, kapsam:"ic", yer_id:"Mühlhausen",
  etiket:["siyaset","konu-siyasi"],
  d:"Philipp'in seçimi Mart 1198'de Ichtershausen ve Mühlhausen'de yapıldı; Mainz'da 8 Eylül 1198'de taç giydi.",
  kaynak:"AÇILDI/OKUNDU: Deutsche Biographie «Philipp von Schwaben» (deutsche-biographie.de/sfz74515.html) — NDB: «zu Ichtershausen/Thür. u. Mühlhausen am 3. u. 8.3.1198»; ADB: «Am 6. März 1198 zu Ichtershausen ... am 8. zu Mühlhausen»; NDB: «Am 8.9.1198 ... gekrönt ... in Mainz»",
  ic_not:"Jülyen kaynak günü. ÇELİŞKİ: Ichtershausen günü NDB 3 Mart, ADB 6 Mart; Mühlhausen için ikisi de 8 Mart. t = ortak gün olan 8 Mart (Mühlhausen)." },

{ t:"1198-06-09", devlet:"almanya", b:"Welf partisi Otto IV'ü kral seçti: Alman tahtında çifte seçim", tur:"hukumdar", onem:4, dunya:2, kapsam:"ic", yer_id:"Köln",
  etiket:["siyaset","konu-siyasi"],
  d:"Köln Başpiskoposu Adolf başta olmak üzere Welf yanlısı prensler 9 Haziran 1198'de Otto'yu seçti; 12 Temmuz 1198'de Aachen'de taç giydi. Philipp ile Otto arasındaki çekişme 1208'e kadar sürdü.",
  kaynak:"AÇILDI/OKUNDU: Deutsche Biographie «Otto IV.» (deutsche-biographie.de/sfz74085.html) — NDB: «Am 9.6.1198 wählten ihn Ebf. Adolf von Köln»; «Am 12.7.1198 wurde O. in der Aachener Münsterkirche»; AÇILDI/OKUNDU: «Philipp von Schwaben» (sfz74515) — «am 9.6.1198 gewählten Welfen Otto»",
  ic_not:"Jülyen kaynak günü. İki NDB makalesi aynı günü verir; ADB Otto için 'ausgerufen' (ilan) der, NDB 'gewählt' — tutarsızlık yalnız fiil seçimindedir." },

{ t:"1208-06-21", devlet:"almanya", b:"Philipp von Schwaben Bamberg'de Pfalzgraf Otto von Wittelsbach tarafından öldürüldü", tur:"olum", onem:4, dunya:2, kapsam:"ic", yer_id:"Bamberg",
  etiket:["siyaset","konu-siyasi"],
  d:"Kral Philipp 21 Haziran 1208'de Bamberg'de, yeğeninin düğünü sırasında Pfalzgraf Otto von Wittelsbach tarafından öldürüldü.",
  kaynak:"AÇILDI/OKUNDU: Deutsche Biographie «Philipp von Schwaben» (deutsche-biographie.de/sfz74515.html) — NDB: «als er am 21. Juni in der Bamberger Pfalz von Pfalzgf. Otto v. Wittelsbach ermordet wurde»; ADB: «am 21. Juni 1208 zu Bamberg ermordet»",
  ic_not:"Jülyen kaynak günü. Mekân ayrıntısı NDB'de 'Bamberger Pfalz', ADB'de 'bischöflichen Palaste'; gün iki kaynakta aynı." },

{ t:"1209-10-04", devlet:"almanya", b:"IV. Otto Roma'da Papa III. Innocentius'tan imparator tacı giydi", tur:"hukumdar", onem:4, dunya:3, kapsam:"ic", yer_id:"Roma",
  etiket:["siyaset","konu-siyasi"],
  d:"Papa III. Innocentius, Otto'yu 4 Ekim 1209'da Aziz Petrus'ta imparator olarak taçlandırdı. Papa Otto'yu 18 Kasım 1210'da açıkça aforoz etti.",
  kaynak:"AÇILDI/OKUNDU: Deutsche Biographie «Otto IV.» (deutsche-biographie.de/sfz74085.html) — NDB: «am 4.10.1209 im Petersdom zum Kaiser krönte»; NDB: «Am 18.11.1210 exkommunizierte der Papst O. öffentlich»",
  ic_not:"Jülyen kaynak günü. Aynı sayfada Bouvines 27 Temmuz 1214 (başka dosyada kayıtlı) ve ölümü 19 Mayıs 1218 (ADB)." },

{ t:"1212-12-05", devlet:"almanya", b:"II. Friedrich Frankfurt'ta kral seçildi", tur:"hukumdar", onem:4, dunya:3, kapsam:"ic", yer_id:"Frankfurt",
  etiket:["siyaset","konu-siyasi"],
  d:"II. Friedrich 5 Aralık 1212'de Frankfurt'ta çok sayıda prens tarafından kral seçildi; 9 Aralık'ta Mainz'da Başpiskopos Siegfried tarafından taç giydi. 25 Temmuz 1215'te Aachen'de bir kez daha taçlandırıldı.",
  kaynak:"AÇILDI/OKUNDU: Deutsche Biographie «Friedrich II.» (deutsche-biographie.de/gnd118535765.html) — NDB: «Am 5.12.1212 wurde F. in Frankfurt am Main von zahlreichen Fürsten zum König gewählt», «am 9.12. in Mainz durch EB Sigfrid gekrönt», «Am 25.7.1215 ... in Aachen»",
  ic_not:"Jülyen kaynak günü. Sicilya Altın Bullası (1212) ve imparator tacı 1220-11-22 başka dosyada kayıtlı." },

{ t:"1213-07-12", devlet:"almanya", b:"Eger Altın Bulla'sı: II. Friedrich kilise-siyaset taleplerini prenslerin onayıyla tanıdı", tur:"antlasma", onem:3, dunya:2, kapsam:"ic", yer_id:"Cheb",
  etiket:["siyaset","hukuk","konu-din"],
  d:"II. Friedrich 12 Temmuz 1213'te Eger'de, Alman prenslerinin onayıyla papanın kilise-siyaset taleplerinin hepsini tanıdı.",
  kaynak:"AÇILDI/OKUNDU: Deutsche Biographie «Friedrich II.» (deutsche-biographie.de/gnd118535765.html) — NDB: «Am 12.7.1213 erkannte F. in Eger mit Zustimmung der deutschen Fürsten alle kirchenpolitischen Forderungen ...» (sayfanın 100.000 karakterden sonrası okunmadı)",
  ic_not:"Jülyen kaynak günü. 'Altın Bulla' adı bu sayfada geçmez; ad Deutsche Biographie'nin Siegfried II maddesinin arama özetinden gelir (sayfa açılmadı) — başlıktaki ad olarak tutuldu, d: yalnız NDB cümlesine dayanır." },

{ t:"1239-03-20", devlet:"almanya", b:"Papa, II. Friedrich'i ikinci kez aforoz etti", tur:"din", onem:4, dunya:2, kapsam:"ic", yer_id:"Roma",
  etiket:["din","siyaset","konu-din"],
  d:"Papa, 20 Mart 1239'da II. Friedrich'i ikinci kez aforoz etti.",
  kaynak:"AÇILDI/OKUNDU: Deutsche Biographie «Friedrich II.» (deutsche-biographie.de/gnd118535765.html) — NDB: «sprach der Papst unter fadenscheinigen Vorwänden am 20.3.1239 zum 2. Male die Exkommunikation über F. aus»",
  ic_not:"Jülyen kaynak günü. Papanın adı alıntıda yoktur; d: papanın adını yazmaz." },

{ t:"1245-07-17", devlet:"almanya", b:"Lyon Konsili II. Friedrich'in tahttan indirildiğini ilan etti", tur:"din", onem:5, dunya:3, kapsam:"ic", yer_id:"Lyon",
  etiket:["din","siyaset","konu-din"],
  d:"Papa 17 Temmuz 1245'te Lyon'da imparatorun azledildiğini ilan etti.",
  kaynak:"AÇILDI/OKUNDU: Deutsche Biographie «Friedrich II.» (deutsche-biographie.de/gnd118535765.html) — ADB: «sprach er am 17. Juli 1245 zu Lyon die Absetzung des Kaisers aus»",
  ic_not:"Jülyen kaynak günü (ADB). Papanın adı sayfa alıntısında yok; d: yalnız Papa der.",
 },

// ══ III. INTERREGNUM VE HABSBURG-NASSAU-LUXEMBURG (1246-1337) ═════════

{ t:"1246-05-22", devlet:"almanya", b:"Veitshöchheim'da Heinrich Raspe karşı kral seçildi", tur:"hukumdar", onem:3, dunya:2, kapsam:"ic", yer_id:"Würzburg",
  etiket:["siyaset","konu-siyasi"],
  d:"Prensler 22 Mayıs 1246'da Würzburg yakınındaki Veitshöchheim'da Heinrich Raspe'yi seçti. Raspe 5 Ağustos 1246'da Nidda'da IV. Konrad'ı yendi.",
  kaynak:"AÇILDI/OKUNDU: Deutsche Biographie «Heinrich Raspe» (deutsche-biographie.de/gnd118883690.html) — NDB: «wählten H. am 22.5.1246 in Veitshöchheim bei Würzburg»; NDB: «Am 5. 8. griff H. ihn an der Nidda an und siegte»",
  ic_not:"Jülyen kaynak günü. Ölüm günü ÇELİŞKİ: NDB başlığı 16.2.1247, ADB metni 17.2.1247 (Wartburg); ölüm maddesi yazılmadı (kronoloji_cok_once1281_avrupa2 'Landgraf Heinrich Raspe ... 1247-02-16' ve sinir kaydı 1247-02-17 zaten var)." },

{ t:"1257-01-13", devlet:"almanya", b:"Richard von Cornwall Frankfurt kapılarında kral seçildi: 1257 çifte seçimi", tur:"hukumdar", onem:4, dunya:3, kapsam:"ic", yer_id:"Frankfurt",
  etiket:["siyaset","konu-siyasi"],
  d:"Richard von Cornwall 13 Ocak 1257'de Frankfurt kapılarında kral seçildi; 17 Mayıs 1257'de Yükseliş Bayramı'nda Aachen'de taç giydi. 1 Nisan 1257'de Trier Başpiskoposu Frankfurt'ta Kastilya'lı Alfonso'yu da kral seçti; Alfonso Almanya'yı bizzat yönetmeyi hiç düşünmedi.",
  kaynak:"AÇILDI/OKUNDU: Deutsche Biographie «Richard von Cornwall» (deutsche-biographie.de/sfz74612.html) — NDB: «Sie erfolgte am 13.1.1257 vor den Toren Frankfurts»; «am Fest Christi Himmelfahrt, dem 17.5.1257, gekrönt»; «Erst am 1. April ... Alfons von Kastilien zum röm. Kg. gewählt»",
  ic_not:"Jülyen kaynak günü (NDB ve ADB her üç günde de aynı). Interregnum'un başlangıcı IV. Konrad'ın ölümü (1254-05-21) başka dosyada kayıtlı." },

{ t:"1273-10-01", devlet:"almanya", b:"Rudolf von Habsburg Frankfurt'ta Roma kralı seçildi", tur:"hukumdar", onem:5, dunya:3, kapsam:"ic", yer_id:"Frankfurt",
  etiket:["siyaset","konu-siyasi"],
  d:"Rudolf, 1 Ekim 1273'te seçildi ve 24 Ekim 1273'te Aachen'de Köln Başpiskoposu Engelbert tarafından taçlandırıldı. 11 Kasım 1274'te Nürnberg Reichstag'ı toplandı ve II. Ottokar aleyhine işlemler başladı; 24 Haziran 1275'te Ottokar'a imparatorluk yasağı (Reichsacht) ilan edildi.",
  kaynak:"AÇILDI/OKUNDU: Deutsche Biographie «Rudolf I.» (deutsche-biographie.de/sfz74667.html) — ADB: «Die Wahl selbst erfolgte am 1. October 1273»; NDB: Reichsacht 24.6.1275; ADB: «Am 11. November 1274 trat der Reichstag in Nürnberg zusammen»",
  ic_not:"Jülyen kaynak günü. Aynı gün kaynak çelişkisi: arama özeti habsburger.net'in 29 Eylül 1273 verdiğini söyledi (sayfa AÇILMADI, çelişki sayılmadı). Aachen tacı 1273-10-24 zaten kayıtlı; burada seçim günü ayrıdır." },

{ t:"1292-05-05", devlet:"almanya", b:"Adolf von Nassau Frankfurt'ta kral seçildi", tur:"hukumdar", onem:3, dunya:2, kapsam:"ic", yer_id:"Frankfurt",
  etiket:["siyaset","konu-siyasi"],
  d:"Nassau Kontu Adolf, Mainz Başpiskoposu Gerhard von Eppenstein tarafından tüm seçmenler adına 5 Mayıs 1292'de Frankfurt'ta kral seçildi ve 24 Haziran'da Aachen'de taç giydi.",
  kaynak:"AÇILDI/OKUNDU: Deutsche Biographie «Adolf von Nassau» (deutsche-biographie.de/sfz35116.html) — NDB: «am 5.5.1292 zu Frankfurt vom Erzbischof von Mainz, Gerhard von Eppenstein, im Namen aller Kurfürsten zum König erkoren»; «am 24.6. in Aachen gekrönt»",
  ic_not:"Jülyen kaynak günü. 24 Haziran tacı için sayfa yılı yazmaz (1292 çevreleyen metinden)." },

{ t:"1298-06-23", devlet:"almanya", b:"Mainz Başpiskoposu Adolf von Nassau'nun tahttan indirildiğini ilan etti", tur:"siyaset", onem:3, dunya:2, kapsam:"ic", yer_id:"Mainz",
  etiket:["siyaset","konu-siyasi"],
  d:"Mainz Başpiskoposu 23 Haziran 1298'de Adolf'un azledildiğini ilan etti.",
  kaynak:"AÇILDI/OKUNDU: Deutsche Biographie «Adolf von Nassau» (deutsche-biographie.de/sfz35116.html) — NDB: «am 23.6.1298 die Absetzung A.s verkünden»",
  ic_not:"Jülyen kaynak günü." },

{ t:"1298-07-02", devlet:"almanya", b:"Göllheim Muharebesi: Adolf von Nassau öldü, Albrecht üstün çıktı", tur:"savas", onem:4, dunya:2, kapsam:"ic", yer_id:"Göllheim",
  etiket:["savas","konu-siyasi"],
  d:"Adolf 2 Temmuz 1298'de Ren Pfalzı'ndaki Göllheim'da öldü. Albrecht zaferden sonra tacı kendisi almadı; seçmenler Adolf'un ölümüne dayanan ikinci bir seçim yaptı, 27 Temmuz 1298'de Frankfurt'ta yeniden seçildi ve 24 Ağustos'ta Aachen'de taç giydi.",
  kaynak:"AÇILDI/OKUNDU: Deutsche Biographie «Adolf von Nassau» (deutsche-biographie.de/sfz35116.html) — NDB: «In der Schlacht bei Göllheim ... fand A. am 2.7.1298 den Tod»; AÇILDI/OKUNDU: «Albrecht I.» (deutsche-biographie.de/sfz69311.html) — NDB: «Am 27.7.1298 wurde A. in Frankfurt erneut gewählt und am 24. 8. in Aachen gekrönt»",
  ic_not:"Jülyen kaynak günü. ÇELİŞKİ: Albrecht maddesinin ADB bölümü Göllheim için 'am 2. Juni 1298' der; Adolf maddesinin NDB'si 2 Temmuz der; 2 Temmuz seçildi (NDB, daha yeni; Adolf'un ölümü 23 Haziran azlinden sonra). 24.8. tacı için sayfa yılı yazmaz (1298 bağlamdan)." },

{ t:"1308-05-01", devlet:"almanya", b:"I. Albrecht Habsburg yurdunda öldürüldü", tur:"olum", onem:3, dunya:2, kapsam:"ic", yer_id:"Brugg",
  etiket:["siyaset","konu-siyasi"],
  d:"Kral I. Albrecht 1 Mayıs 1308'de Habsburg'un ata topraklarında, Brugg/Reuss yakınında öldürüldü.",
  kaynak:"AÇILDI/OKUNDU: Deutsche Biographie «Albrecht I.» (deutsche-biographie.de/sfz69311.html) — NDB: «wurde er am 1.5.1308 in den habsburgischen Stammlanden ermordet»; başlık: «ermordet 1.5.1308 Brugg/Reuss»",
  ic_not:"Jülyen kaynak günü." },

{ t:"1308-11-27", devlet:"almanya", b:"VII. Heinrich (Luxemburg) Frankfurt'ta Roma kralı seçildi", tur:"hukumdar", onem:4, dunya:3, kapsam:"ic", yer_id:"Frankfurt",
  etiket:["siyaset","konu-siyasi"],
  d:"Altı seçmen 27 Kasım 1308'de Frankfurt'ta Heinrich'i Roma kralı seçti; 6 Ocak 1309'da Aachen'de taç giydi.",
  kaynak:"AÇILDI/OKUNDU: Deutsche Biographie «Heinrich VII.» (deutsche-biographie.de/sfz53172.html) — NDB: «wählten sechs Kurfürsten in Frankfurt am 27.11.1308 H. zum römischen König»; «Am 6.1.1309 wurde H. in Aachen gekrönt»; ADB aynı seçim günü",
  ic_not:"Jülyen kaynak günü." },

{ t:"1311-01-06", devlet:"almanya", b:"VII. Heinrich Milano'da Lombardların demir tacını aldı", tur:"hukumdar", onem:4, dunya:3, kapsam:"ic", yer_id:"Milano",
  etiket:["siyaset","konu-siyasi"],
  d:"VII. Heinrich 1310 sonbaharında az bir birlikle (yaklaşık 5.000 kişi) İtalya'ya hareket etti; yılbaşında Milano'ya girdi ve 6 Ocak 1311'de Lombardlar tacını aldı.",
  kaynak:"AÇILDI/OKUNDU: Deutsche Biographie «Heinrich VII.» (deutsche-biographie.de/sfz53172.html) — NDB: «wo er am 6.1.1311 die Krone der Langobarden empfing»; ADB: «Nur mit sehr geringer Mannschaft (etwa 5000 Mann) trat H. im Herbst 1310 den Zug nach Italien an»",
  ic_not:"Jülyen kaynak günü. 'Demir taç' adı sayfada geçmez; başlıkta sayfadaki ifade kullanıldı sayılır (Lombardlar tacı)." },

{ t:"1312-06-29", devlet:"almanya", b:"VII. Heinrich Roma'da üç kardinal tarafından imparator tacı giydi", tur:"hukumdar", onem:4, dunya:3, kapsam:"ic", yer_id:"Roma",
  etiket:["siyaset","konu-siyasi"],
  d:"VII. Heinrich 29 Haziran 1312'de, papanın görevlendirdiği üç kardinal tarafından Roma'da imparator tacı giydi.",
  kaynak:"AÇILDI/OKUNDU: Deutsche Biographie «Heinrich VII.» (deutsche-biographie.de/sfz53172.html) — NDB: «Dort wurde H. am 29.6.1312 durch die vom Papst bestimmten drei Kardinäle zum römischen Kaiser gekrönt»",
  ic_not:"Jülyen kaynak günü." },

{ t:"1313-08-24", devlet:"almanya", b:"VII. Heinrich Buonconvento'da öldü", tur:"olum", onem:4, dunya:3, kapsam:"ic", yer_id:"Buonconvento",
  etiket:["siyaset","konu-siyasi"],
  d:"VII. Heinrich 24 Ağustos 1313'te Buonconvento'da öldü.",
  kaynak:"AÇILDI/OKUNDU: Deutsche Biographie «Heinrich VII.» (deutsche-biographie.de/sfz53172.html) — NDB: «Am 24.8.1313 starb H. in Buonconvento»",
  ic_not:"Jülyen kaynak günü. Cenova'nın VII. Heinrich'e teslimi (1311) başka dosyada kayıtlıdır." },

{ t:"1314-10-19", devlet:"almanya", b:"Frankfurt çifte seçimi: Friedrich der Schöne ve ertesi gün Ludwig der Bayer seçildi", tur:"hukumdar", onem:5, dunya:3, kapsam:"ic", yer_id:"Frankfurt",
  etiket:["siyaset","konu-siyasi"],
  d:"Habsburg'lu Friedrich der Schöne, dört prens tarafından Frankfurt-Sachsenhausen'de 19 Ekim 1314'te seçildi; ertesi gün Wittelsbach'lı Ludwig der Bayer de seçildi. Friedrich, 28 Eylül 1322'de Mühldorf'ta esir alındı; Ludwig 5 Eylül 1325 tarihli Münih Antlaşması'yla krallığın ortak yürütülmesini kabul etti.",
  kaynak:"AÇILDI/OKUNDU: Deutsche Biographie «Friedrich der Schöne» (deutsche-biographie.de/gnd118535781.html) — NDB: «wurde er am 19.10.1314 von 4 Fürsten bei Sachsenhausen erwählt, tags darauf sein Vetter Ludwig der Bayer»; NDB: «am 28.9.1322 bei Mühldorf gefangen genommen»; «Vertrage von München (5.9.1325)»",
  ic_not:"Jülyen kaynak günü. ÇELİŞKİ: Ludwig der Bayer maddesi (gnd118574957) Friedrich'in seçimini 20.10.1314, Ludwig'inkini ertesi gün verir; Friedrich maddesi 19/20 Ekim. t = 19.10 (Friedrich'in kendi NDB maddesi). Taç günleri de çelişir: ADB Friedrich 25 Ekim Bonn; Ludwig maddesi 27 Kasım — maddeye konmadı. Mühldorf, Friedrich maddesinde 28 Eylül 1322 (Ludwig maddesi de 28 Eylül)." },

{ t:"1322-09-28", devlet:"almanya", b:"Mühldorf Muharebesi: Ludwig der Bayer Friedrich der Schöne'yi esir aldı", tur:"savas", onem:4, dunya:2, kapsam:"ic", yer_id:"Mühldorf",
  etiket:["savas","konu-siyasi"],
  d:"28 Eylül 1322'de Mühldorf'ta yapılan kesin muharebede Friedrich der Schöne esir alındı.",
  kaynak:"AÇILDI/OKUNDU: Deutsche Biographie «Friedrich der Schöne» (deutsche-biographie.de/gnd118535781.html) — NDB: «Als F. endlich am 28.9.1322 bei Mühldorf gefangen genommen worden war»; AÇILDI/OKUNDU: «Ludwig der Bayer» (gnd118574957) — NDB: «kam es am 28. September zur Entscheidungsschlacht bei Mühldorf am Inn»",
  ic_not:"Jülyen kaynak günü. İki bağımsız NDB makalesi aynı günü verir. Arama özeti başka bir madde için 22.9.1322 dedi (açılmadı)." },

{ t:"1328-01-17", devlet:"almanya", b:"Ludwig der Bayer Roma'da şehir temsilcileri eliyle imparator tacı giydi", tur:"hukumdar", onem:4, dunya:3, kapsam:"ic", yer_id:"Roma",
  etiket:["siyaset","din","konu-siyasi"],
  d:"Ludwig'in imparator taçlandırması 17 Ocak 1328'de Roma şehrinin dört temsilcisince yapıldı.",
  kaynak:"AÇILDI/OKUNDU: Deutsche Biographie «Ludwig der Bayer» (deutsche-biographie.de/gnd118574957.html) — NDB: «am 17.1.1328 von vier Vertretern der Stadt vorgenommen» (sayfanın 100.000 karakterden sonrası okunmadı)",
  ic_not:"Jülyen kaynak günü. Rhense Bildirisi 1338-07-16 kronoloji_almanya.js'te kayıtlı (bu sayfa 'Mitte Juli' der)." }

];
