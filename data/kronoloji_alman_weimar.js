// =====================================================================
// ALMANYA — WEIMAR CUMHURİYETİ 1918-1933 KRONOLOJİSİ
// =====================================================================
// window.KRONOLOJI_ALMAN_WEIMAR — Almanya-A7 · 9 Aralık 2026.
// data/devletler.js'e ve index.html'e DOKUNULMADI. `kimlik` YAZILMADI (araç verir).
// `devlet:` = "almanya": devletler.js'te Weimar'a ait ayrı künye YOK (yalnız `almanya`
// çatı künyesi 1945'e uzanır; `saksonya-weimar` Saxe-Weimar-Eisenach büyük dükalığıdır,
// Weimar Cumhuriyeti DEĞİL).
//
// MÜKERRER TARAMASI (kronoloji_almanya.js, kronoloji_cok_1923_1945.js, kronoloji_cok_1dunya_*.js,
// olaylar*.js, devletler.js gömülü kronolojiler): şu olaylar ZATEN VAR, TEKRAR YAZILMADI:
// Kaiser'in tahttan çekilmesi/cumhuriyet ilanı (1918-11-09), Versay imzası (1919-06-28),
// Weimar Anayasası kabulü (1919-08-11), Ruhr işgali (1923-01-11), Rentenmark (1923-11-15),
// Locarno (1925-10-16), Kara Salı/Büyük Buhran (1929-10-29), Hindenburg'un ölümü (1934),
// Reichstag yangını/Yetki Kanunu (1933). Hitler'in şansölyeliği (1933-01-30) A8'e bırakıldı.
// Görev listesindeki "Dawes Planı 1924" için raporun yayımı (1924-04-09) değil Reichstag
// kabulü (1924-08-29) yazıldı; "Young Planı 1929" için 1929-06-07 uzman raporu + 1930-03-12
// Reichstag onayı yazıldı.
//
// KAYNAK DİSİPLİNİ: `kaynak:` "AÇILDI/OKUNDU" diyorsa o sayfa WebFetch ile açılıp gün/olgu
// metinden okunmuştur (DHM LeMO sayfaları ve LeMO Jahreschronik 1919-1932, bpb Politiklexikon,
// bpb IZPB Zeittafel, LPB-BW). Hiçbir tarih hafızadan yazılmadı. Vikipedi kullanılmadı.
// Çelişkiler `ic_not`ta iki kaynağıyla beyan edildi.
// =====================================================================

window.KRONOLOJI_ALMAN_WEIMAR = [

// ══ I. DEVRİM VE KURUCU YILLAR (1918-1920) ═══════════════════════════

{ t:"1918-11-11", devlet:"almanya", b:"Compiègne Ateşkesi: Erzberger ve Foch ateşkesi imzaladı, I. Dünya Savaşı'nda silahlar sustu", tur:"antlasma", onem:5, dunya:5, kapsam:"dis", yer_id:"",
  etiket:["diplomasi","askeri","weimar-cumhuriyeti","konu-diplomasi"],
  d:"Cumhuriyetin ilanından iki gün sonra, 11 Kasım 1918 sabahı Matthias Erzberger ile Mareşal Ferdinand Foch Compiègne ormanındaki bir tren vagonunda ateşkesi imzaladı. Ateşkes aynı gün yürürlüğe girdi; saat 11.00'de boru sinyalleri cephelerde çatışmaların bittiğini duyurdu. Şartlar Almanya'da geniş ölçüde fazla ağır ve aşağılayıcı bulundu.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO «Waffenstillstand 1918» (dhm.de/lemo/kapitel/erster-weltkrieg/kriegsverlauf/waffenstillstand-1918) — «Am Morgen des 11. November 1918 unterzeichneten Matthias Erzberger und Ferdinand Foch … der noch am selben Tag in Kraft trat»; «Um 11.00 Uhr gaben Trompetensignale an den Fronten das Ende der Kampfhandlungen bekannt»",
  ic_not:"Arama özetinde (açılmadı) Britannica 'imza 05:00' diyor; LeMO yalnız 'sabah' diyor — gün her ikisinde 11 Kasım." },

{ t:"1919-01-05", devlet:"almanya", b:"Berlin'de Ocak Ayaklanması (Spartakist ayaklanması) başladı", tur:"isyan", onem:4, dunya:3, kapsam:"ic", yer_id:"Berlin",
  etiket:["siyaset","isyan","weimar-cumhuriyeti","konu-siyasi"],
  d:"Berlin Emniyet Müdürü Emil Eichhorn'un (USPD) görevden alınmasının ardından USPD ve KPD yanlıları ile devrimci sendika delegeleri 5 Ocak 1919'da Berlin'de silahlı ayaklanma başlattı; Vorwärts binası ve matbaalar işgal edildi. Yeterince hazırlanmamış ayaklanma 12 Ocak'ta çöktü ve toplam 165 can aldı. Ayaklanmanın bastırılması 19 Ocak'taki Ulusal Meclis seçiminin yapılmasının önünü açtı.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO «Januaraufstand 1919» (dhm.de/lemo/kapitel/weimarer-republik/revolution-191819/januaraufstand-1919) — «am 5. Januar 1919 in Berlin einen bewaffneten Aufstand … insgesamt 165 Opfer»; LeMO Jahreschronik 1919 (dhm.de/lemo/jahreschronik/1919): «5.1. … 12.1.: Der Aufstand endet. Insgesamt kommen bei den Kämpfen 165 Menschen ums Leben»",
  ic_not:"'Spartakist ayaklanması' adlandırması tartışmalıdır (LeMO sayfası 'Januaraufstand' der; rosalux.de arama özetinde 'Spartakusaufstand efsanedir' görüşü AÇILMADI, okunmadı). Bitiş günü LeMO sayfasında yazılı değil ('einen Tag später'), 12 Ocak Jahreschronik'ten." },

{ t:"1919-01-15", devlet:"almanya", b:"Karl Liebknecht ve Rosa Luxemburg yakalanıp öldürüldü", tur:"olum", onem:3, dunya:3, kapsam:"ic", yer_id:"Berlin",
  etiket:["siyaset","weimar-cumhuriyeti","konu-siyasi"],
  d:"KPD'nin kurucu önderleri Karl Liebknecht ile Rosa Luxemburg, Ocak ayaklanmasının bastırılmasından sonra 15 Ocak 1919'da Garde-Schützen-Kavallerie-Division mensuplarınca yakalanıp öldürüldü. Katillere sonradan (14 Mayıs 1919) son derece hafif hapis cezaları verildi.",
  kaynak:"AÇILDI/OKUNDU: LeMO Jahreschronik 1919 (dhm.de/lemo/jahreschronik/1919) — «15.1.: Karl Liebknecht und Rosa Luxemburg werden … ermordet»; «14.5.: … zu äußerst milden Freiheitsstrafen»",
  ic_not:"LeMO Januaraufstand sayfası yalnız 'wenige Tage später' der (gün yok); gün Jahreschronik'ten." },

{ t:"1919-01-19", devlet:"almanya", b:"Ulusal Meclis (Nationalversammlung) seçimi: kadınlar ilk kez oy kullandı", tur:"siyaset", onem:5, dunya:3, kapsam:"ic", yer_id:"Berlin",
  etiket:["siyaset","secim","weimar-cumhuriyeti","konu-siyasi"],
  d:"Kurucu Ulusal Meclis seçiminde seçmenlerin yüzde 83'ü oy kullandı; kadınlar ilk kez oy hakkını kullandı. SPD 165, USPD 22 sandalye aldı; KPD seçime girmedi.",
  kaynak:"AÇILDI/OKUNDU: LeMO Jahreschronik 1919 (dhm.de/lemo/jahreschronik/1919) — «19.1.: 83 Prozent der Wahlberechtigten beteiligen sich … SPD 165 Sitze, USPD 22 … Frauen wählen erstmals»; bpb IZPB Zeittafel «Weimarer Republik» (bpb.de/shop/zeitschriften/izpb/weimarer-republik-346/333544/zeittafel/): 19 Ocak seçim",
  ic_not:"" },

{ t:"1919-02-11", devlet:"almanya", b:"Ulusal Meclis Friedrich Ebert'i Reich Cumhurbaşkanı seçti", tur:"siyaset", onem:4, dunya:2, kapsam:"ic", yer_id:"",
  etiket:["siyaset","weimar-cumhuriyeti","konu-siyasi"],
  d:"6 Şubat'ta Berlin'deki istikrarsızlık yüzünden Weimar'da toplanan Ulusal Meclis 11 Şubat 1919'da Friedrich Ebert'i Reich Cumhurbaşkanı seçti; Ebert, Philipp Scheidemann'a hükûmeti kurma görevi verdi. 13 Şubat'ta SPD, DDP ve Zentrum'dan oluşan 'Weimar Koalisyonu' hükûmeti kuruldu.",
  kaynak:"AÇILDI/OKUNDU: LeMO Jahreschronik 1919 (dhm.de/lemo/jahreschronik/1919) — «6.2.: Die verfassunggebende Nationalversammlung eröffnet … in Weimar»; «11.2.: … wählt Friedrich Ebert zum Reichspräsidenten»; «13.2.: … Weimarer Koalition»; bpb IZPB Zeittafel: «11. Feb.: Ebert zum Reichspräsidenten gewählt»",
  ic_not:"" },

{ t:"1919-07-31", devlet:"almanya", b:"Ulusal Meclis Weimar Anayasası'nı 262 'evet' - 75 'hayır' oyla kabul etti", tur:"anayasa", onem:4, dunya:2, kapsam:"ic", yer_id:"",
  etiket:["siyaset","anayasa","weimar-cumhuriyeti","konu-hukuk"],
  d:"Ulusal Meclis 31 Temmuz 1919'da anayasayı 262 evet, 75 hayır oyuyla kabul etti. Cumhurbaşkanı Ebert metni 11 Ağustos'ta imzaladı (atlasta ayrı madde: 1919-08-11); anayasa 14 Ağustos 1919'da Reichsgesetzblatt'ta yayımlanarak yürürlüğe girdi.",
  kaynak:"AÇILDI/OKUNDU: LeMO Jahreschronik 1919 (dhm.de/lemo/jahreschronik/1919) — «31.7.: Mit 262 Ja- zu 75 Nein-Stimmen …»; «11.8.: Ebert unterzeichnet»; «14.8.: … tritt … mit der Veröffentlichung im Reichsgesetzblatt in Kraft»; bpb IZPB Zeittafel: «14. Aug.: Weimarer Verfassung in Kraft»",
  ic_not:"Kronoloji_almanya.js'te 1919-08-11 'kabulü' maddesi var (Blackbourn, imza günü); bu madde Meclis oylaması (31.7) ve yürürlüğü (14.8) ayrı olaylar olarak ekler, çelişki değil — farklı olaylar." },

{ t:"1920-01-10", devlet:"almanya", b:"Versay Antlaşması yürürlüğe girdi; Milletler Cemiyeti çalışmaya başladı", tur:"antlasma", onem:5, dunya:5, kapsam:"dis", yer_id:"",
  etiket:["diplomasi","antlasma","weimar-cumhuriyeti","konu-diplomasi"],
  d:"28 Haziran 1919'da imzalanan Versay Antlaşması 10 Ocak 1920'de yürürlüğe girdi. Almanya savaşın sorumlusu sayıldı, geniş topraklarını ve bütün sömürgelerini yitirdi; Ren bölgesi geçici olarak silahsızlandırıldı, ordusu ağır biçimde sınırlandırıldı ve çok büyük tazminat yüküne girdi. Antlaşmanın içindeki Milletler Cemiyeti Misakı da böylece yürürlüğe girdi.",
  kaynak:"AÇILDI/OKUNDU: bpb Politiklexikon «Versailler Vertrag» (bpb.de/kurz-knapp/lexika/politiklexikon/18413/versailler-vertrag/) — «den am 10.1.1920 in Kraft getretenen Friedensvertrag»; LeMO Jahreschronik 1920 (dhm.de/lemo/jahreschronik/1920): «10.1.: Der Friedensvertrag von Versailles tritt in Kraft»; bpb IZPB Zeittafel: «10. Jan. 1920: Der Völkerbund nimmt seine Arbeit auf»",
  ic_not:"Arama özetinde (sayfa AÇILMADI, okunmadı) KAS takviminde 20 Ocak 1920 'onay' tarihi geçiyor; bpb ve LeMO 10 Ocak der, 10 Ocak yazıldı." },

{ t:"1920-03-13", devlet:"almanya", b:"Kapp-Lüttwitz Darbesi: Ehrhardt Deniz Tugayı Berlin'deki hükûmet bölgesini işgal etti", tur:"isyan", onem:4, dunya:3, kapsam:"ic", yer_id:"Berlin",
  etiket:["siyaset","isyan","askeri","weimar-cumhuriyeti","konu-siyasi"],
  d:"General Walther von Lüttwitz komutasındaki Ehrhardt Deniz Tugayı 13 Mart 1920 sabahı erkenden Berlin'in hükûmet bölgesini işgal etti; Wolfgang Kapp kendini şansölye ilan etti. Reichswehr darbecilere karşı harekete geçmedi, Şansölye Bauer ve Cumhurbaşkanı Ebert ile birlikte hükûmet Berlin'den kaçtı. Sendikaların 16 Mart'ta ilan ettiği genel greve 12 milyon işçi katıldı; bürokrasinin direnişi ve grev üzerine Kapp 17 Mart'ta istifasını duyurdu. Grev Ruhr'da 'Kızıl Ruhr Ordusu' ayaklanmasını doğurdu (Reichswehr 2 Nisan'da girdi).",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO «Kapp-Putsch» (dhm.de/lemo/kapitel/weimarer-republik/innenpolitik/kapp/) — «am frühen Morgen des 13. März an der Spitze der ihm unterstehenden Marinebrigade Ehrhardt das Berliner Regierungsviertel besetzte»; LeMO Jahreschronik 1920 (dhm.de/lemo/jahreschronik/1920): «13.3. Marinebrigade Ehrhardt …; 16.3. Zwölf Millionen Arbeiter … Generalstreik; 17.3. Kapp gibt seinen Rücktritt … bekannt»; «15.3. Rote Ruhrarmee»; «2.4. Reichswehreinheiten marschieren ins Ruhrgebiet ein»",
  ic_not:"Bitiş günü: LeMO Kapp sayfası 'nach vier Tagen beendet' der (gün yazmaz, 17 Mart çıkarım); LeMO Jahreschronik 17.3. Kapp'ın istifasını yazar — 17 Mart bu ikinci kaynaktan." },

// ══ II. KRİZ YILLARI (1922-1924) ══════════════════════════════════════

{ t:"1922-04-16", devlet:"almanya", b:"Rapallo Antlaşması: Almanya ile Sovyet Rusya diplomatik ilişkileri yeniledi", tur:"antlasma", onem:4, dunya:4, kapsam:"dis", yer_id:"",
  etiket:["diplomasi","antlasma","weimar-cumhuriyeti","konu-diplomasi"],
  d:"Cenova Konferansı sırasında Rapallo'da 16 Nisan 1922'de imzalanan antlaşmayla Almanya, 1918'de kesilen diplomatik ilişkilerini Sovyet Rusya ile yeniden kurdu; iki taraf savaş giderleri ve savaş zararları için karşılıklı tazminat taleplerinden vazgeçti. Almanya, Rus kamulaştırmalarından etkilenen Alman mülkiyeti için talep haklarından vazgeçti. Batılı devletleri şaşırtan antlaşma Alman milliyetçilerinin Dışişleri Bakanı Rathenau'ya karşı öfkesini artırdı.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO «Vertrag von Rapallo» (dhm.de/lemo/kapitel/weimarer-republik/aussenpolitik/vertrag-von-rapallo) — «Die Verhandlungen führten am 16. April 1922 zu einem …»; «nahm Deutschland seine 1918 abgebrochenen diplomatischen Beziehungen zu Sowjetrussland wieder auf»; «Beide Seiten verzichteten gegenseitig auf Ersatz der Kriegskosten und der Kriegsschäden»",
  ic_not:"" },

{ t:"1922-06-24", devlet:"almanya", b:"Dışişleri Bakanı Walther Rathenau suikastla öldürüldü", tur:"olum", onem:4, dunya:3, kapsam:"ic", yer_id:"Berlin",
  etiket:["siyaset","weimar-cumhuriyeti","konu-siyasi"],
  d:"Dışişleri Bakanı Walther Rathenau 24 Haziran 1922 sabahı Berlin-Grunewald'da Dışişleri Bakanlığı'na giderken aşırı sağcı 'Consul' örgütü mensuplarınca öldürüldü. Şansölye Wirth Reichstag'daki anma konuşmasında milliyetçi basını sorumlu tuttu ('Der Feind steht rechts'); Berlin'de 400 binden fazla kişi cumhuriyet için yürüdü. Hükûmet suikastın ertesi günü iki kararname çıkardı; bunlar Temmuz'da Cumhuriyeti Koruma Yasası'yla değiştirildi.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO «Ermordung Rathenaus 1922» (dhm.de/lemo/kapitel/weimarer-republik/innenpolitik/ermordung-rathenaus-1922) — «Am Morgen des 24. Juni 1922 wurde der Außenminister Walther Rathenau in Berlin-Grunewald … von Angehörigen der rechtsextremen Organisation Consul (OC) ermordet»; «in Berlin weit über 400.000 Menschen»",
  ic_not:"Cumhuriyeti Koruma Yasası'nın günü (18 Temmuz 1922) yalnız arama özetinde (Bundestag sayfası AÇILMADI) görüldü, bu maddeye yazılmadı." },

{ t:"1923-09-26", devlet:"almanya", b:"Stresemann Ruhr'daki pasif direnişin sona erdiğini duyurdu", tur:"siyaset", onem:4, dunya:2, kapsam:"ic", yer_id:"",
  etiket:["siyaset","ekonomi","weimar-cumhuriyeti","konu-siyasi"],
  d:"Şansölye Gustav Stresemann 26 Eylül 1923'te Ruhr işgaline karşı yürütülen pasif direnişin kesildiğini ve tazminat teslimatlarına dönüleceğini duyurdu. Ocak'ta Şansölye Cuno'nun çağrısıyla başlayan direniş devleti ağır parasal yüke ve hiperenflasyona sürüklemişti; DNVP dışındaki bütün büyük partiler Stresemann'ın önerisini 24 Eylül'de desteklemişti.",
  kaynak:"AÇILDI/OKUNDU: LeMO Jahreschronik 1923 (dhm.de/lemo/jahreschronik/1923) — «13.1.: Reichskanzler Cuno ruft zum passiven Widerstand auf»; «24.9. … alle großen Parteien außer der DNVP unterstützen Stresemanns Vorschlag»; «26.9.: Stresemann verkündet den Abbruch des passiven Widerstands»",
  ic_not:"" },

{ t:"1923-11-08", devlet:"almanya", b:"Hitler-Ludendorff (Birahane) Darbesi: Münih'te Bürgerbräukeller baskını, ertesi gün Feldherrnhalle'de bastırıldı", tur:"isyan", onem:4, dunya:4, kapsam:"ic", yer_id:"",
  etiket:["siyaset","isyan","weimar-cumhuriyeti","konu-siyasi"],
  d:"8 Kasım 1923 akşamı Hitler ve NSDAP yandaşları Münih'teki Bürgerbräukeller'de planlı bir toplantıyı basıp 'ulusal devrim'i ilan etti. 9 Kasım öğle saatlerinde Feldherrnhalle'ye yürüyüş 12.45'te açılan ateşle dağıldı; dört polis ve 16 gösterici öldü. NSDAP darbeden sonra yasaklandı (Seeckt 23 Kasım'da NSDAP, DVFP ve KPD'yi Reich çapında yasakladı); Hitler 11 Kasım'da tutuklandı.",
  kaynak:"AÇILDI/OKUNDU: LPB Baden-Württemberg «Hitlerputsch: 8./9.11.1923» (lpb-bw.de/hitlerputsch) — «Am Abend des 8. November 1923 stürmten Hitler und seine Gefolgsleute der NSDAP eine geplante Kundgebung»; «Um 12:45 Uhr fielen unter ungeklärten Umständen Schüsse»; «Vier Polizisten und 16 Demonstranten»; LeMO Jahreschronik 1923 (dhm.de/lemo/jahreschronik/1923): «8.-9.11. … Bürgerbräukeller … Feldherrnhalle … NSDAP verboten»; «11.11. Hitler wird verhaftet»; «23.11. Seeckt verbietet NSDAP, DVFP und KPD»",
  ic_not:"LPB sayfası 411 bin karakter uzunluğunda; yalnız ilk 100 bin karakter okundu, ölü sayısı bu bölümden." },

// ══ III. İSTİKRAR DÖNEMİ (1924-1929) ══════════════════════════════════

{ t:"1924-04-01", devlet:"almanya", b:"Hitler beş yıl kale hapsine mahkûm edildi (Münih Halk Mahkemesi)", tur:"siyaset", onem:3, dunya:3, kapsam:"ic", yer_id:"",
  etiket:["siyaset","hukuk","weimar-cumhuriyeti","konu-hukuk"],
  d:"Münih Halk Mahkemesi 1 Nisan 1924'te Hitler'i ve üç sanığı asgari süre olan beş yıl kale hapsine mahkûm etti; Ludendorff beraat etti. Hitler cömert bir şartlı tahliye süresiyle 20 Aralık 1924'te kale hapsinden çıktı.",
  kaynak:"AÇILDI/OKUNDU: LeMO Jahreschronik 1924 (dhm.de/lemo/jahreschronik/1924) — «Das Münchner Volksgericht verurteilt Hitler und drei weitere Angeklagte zu fünf Jahren Festungshaft, dem Mindeststrafmaß. Ludendorff wird freigesprochen»; «20.12.: Hitler erhält eine großzügige Bewährungsfrist und wird aus der Festungshaft entlassen»",
  ic_not:"Tek kaynak (LeMO Jahreschronik 1924, 1.4.); ikinci kaynakla teyit edilmedi." },

{ t:"1924-08-29", devlet:"almanya", b:"Reichstag Dawes yasalarını kabul etti (Dawes Planı, tazminat yeniden düzenlendi)", tur:"antlasma", onem:5, dunya:4, kapsam:"dis", yer_id:"",
  etiket:["ekonomi","diplomasi","weimar-cumhuriyeti","konu-ekonomi"],
  d:"Charles Dawes başkanlığındaki uzmanlar komitesinin 9 Nisan 1924'te yayımladığı plan tazminat ödemelerini yalnızca Almanya'nın ekonomik gücüne bağlıyor, toplam tutar ve süre koymuyordu; yıllık yük 1 milyar Reichsmark'tan başlayıp beş yılda 2,5 milyara çıkacaktı, Reichsbahn ve Reichsbank uluslararası denetime girecekti. Reichstag Dawes yasalarını 29 Ağustos 1924'te, DNVP grubunun yaklaşık yarısının desteğiyle kabul etti; plan Fransa'nın Ruhr'dan çekilmesini de içeriyordu. Plana bağlı yabancı krediler 1924-1929 arasında sanayi üretimini yüzde 50 artırdı.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO «Dawes-Plan» (dhm.de/lemo/kapitel/weimarer-republik/aussenpolitik/dawesplan) — «veröffentlichte am 9. April 1924 einen neuen Finanzierungsplan … stimmte am 29. August 1924 im Reichstag auch die Hälfte der Abgeordneten der» DNVP; LeMO Jahreschronik 1924 (dhm.de/lemo/jahreschronik/1924): «29.8.: Mit der Zustimmung von fast der Hälfte der deutschnationalen Fraktion nimmt der Reichstag die Dawes-Gesetze an»; bpb IZPB Zeittafel: Ağu-Eyl 1924 Dawes Planı kabul/yürürlük",
  ic_not:"Londra Konferansı 16.7-16.8.1924 (Jahreschronik). Yürürlük tarihi (1 Eylül 1924) ve Londra protokol imzası (30 Ağustos / 26 Ağustos çelişkisi) yalnız arama özetlerinde göründü, AÇILMADI — yazılmadı. LeMO Dawes sayfası yürürlük günü vermez." },

{ t:"1925-02-28", devlet:"almanya", b:"Cumhurbaşkanı Friedrich Ebert öldü", tur:"olum", onem:4, dunya:2, kapsam:"ic", yer_id:"Berlin",
  etiket:["siyaset","weimar-cumhuriyeti","konu-siyasi"],
  d:"Cumhuriyetin ilk Cumhurbaşkanı Friedrich Ebert 28 Şubat 1925'te öldü. Ölümü, Weimar tarihinin ilk halk oylamasıyla cumhurbaşkanı seçimini (29 Mart ve 26 Nisan 1925) gündeme getirdi.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO «Reichspräsidentenwahl 1925» (dhm.de/lemo/kapitel/weimarer-republik/innenpolitik/reichspraesidentenwahl-1925) — Ebert'in 28 Şubat 1925'te öldüğü; «Am 29. März fand … die erste unmittelbare Reichspräsidentenwahl» statt; bpb IZPB Zeittafel: «28. Feb. 1925 Ebert'in ölümü»",
  ic_not:"" },

{ t:"1925-04-26", devlet:"almanya", b:"Paul von Hindenburg ikinci turda Reich Cumhurbaşkanı seçildi (% 48,3)", tur:"siyaset", onem:5, dunya:3, kapsam:"ic", yer_id:"",
  etiket:["siyaset","secim","weimar-cumhuriyeti","konu-siyasi"],
  d:"29 Mart 1925'teki ilk turda yedi aday yarıştı ve mutlak çoğunluğu kimse alamadı. Weimar koalisyon partileri ikinci tur (26 Nisan) için Zentrum'dan Wilhelm Marx üzerinde birleşti; sağ bloğun adayı olan eski Mareşal Hindenburg 14,6 milyon oyla (% 48,3) Marx'ın (% 45,3) az farkla önüne geçerek seçildi. KPD adayı Ernst Thälmann iki turda da yarıştı.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO «Reichspräsidentenwahl 1925» (dhm.de/lemo/kapitel/weimarer-republik/innenpolitik/reichspraesidentenwahl-1925) — «Für den zweiten Wahlgang am 26. April 1925 einigten sich die Parteien …»; «mit 14,6 Millionen Stimmen (48,3 Prozent) knapp vor Marx (45,3 Prozent)»; «trat Ernst Thälmann zu beiden Wahlgängen an»",
  ic_not:"BVP'nin Marx yerine Hindenburg'u önermesi arama özetinde (GHDI, AÇILMADI) görüldü, maddeye yazılmadı." },

{ t:"1926-09-08", devlet:"almanya", b:"Almanya Milletler Cemiyeti'ne daimi Konsey üyeliğiyle oybirliğiyle kabul edildi", tur:"diplomasi", onem:4, dunya:4, kapsam:"dis", yer_id:"Cenevre",
  etiket:["diplomasi","weimar-cumhuriyeti","konu-diplomasi"],
  d:"Almanya, Locarno'nun ardından Milletler Cemiyeti'ne daimi Konsey üyeliğiyle oybirliğiyle kabul edildi; Dışişleri Bakanı Gustav Stresemann Cenevre'de Genel Kurul'a hitap etti. Bu, Almanya'nın savaş sonrası uluslararası topluluğa dönüşünü simgeledi.",
  kaynak:"AÇILDI/OKUNDU: LeMO Jahreschronik 1926 (dhm.de/lemo/jahreschronik/1926) — «8.9.: Einstimmige Aufnahme Deutschlands in den Völkerbund mit einem ständigen Ratssitz»; Uni Wuppertal «Germany's admission to the League of Nations» (uni-wuppertal.de/en/third-mission/science-communication/jahr100wissen-/-100-years-ago/2026/voelkerbund/) — AÇILDI, yalnız '10 September 1926' der",
  ic_not:"ÇELİŞKİ: LeMO Jahreschronik 8 Eylül 1926; Uni Wuppertal 10 Eylül 1926 ('admission … on 10 September 1926'); GHDI/Bundestag arama özetleri de 10 Eylül (Stresemann'ın Genel Kurul konuşması 10.9.1926, bu sayfalar AÇILMADI). Atlas görev gereği ve LeMO'ya göre 8 Eylül (kabul oylaması) yazıldı; 10 Eylül töreni/konuşma günü olabilir — üçüncü bağımsız kaynakla (Cemiyet Genel Kurul tutanağı) teyit edilmedi." },

{ t:"1929-06-07", devlet:"almanya", b:"Young Planı uzman raporu Paris'te imzalandı (112 milyar altın mark, 58 yıl)", tur:"antlasma", onem:4, dunya:3, kapsam:"dis", yer_id:"",
  etiket:["ekonomi","diplomasi","weimar-cumhuriyeti","konu-ekonomi"],
  d:"Owen D. Young başkanlığındaki uzmanlar komitesi 11 Şubat-7 Haziran 1929 arasında tazminatı yeniden düzenledi; Alman heyeti 4 Mayıs'ta 58 yılda 112 milyar altın markı kabul etti. Plan 7 Haziran'da Paris'te imzalandı: yıllık yaklaşık 2 milyar altın mark ve Dawes Planı'ndaki ekonomik denetimlerin kaldırılması. Plana karşı Hugenberg, Hitler ve başkalarının 9 Temmuz'da kurduğu komite halk oylaması başlattı; oylama 22 Aralık 1929'da başarısız oldu ama kampanya NSDAP'ye yaradı.",
  kaynak:"AÇILDI/OKUNDU: LeMO Jahreschronik 1929 (dhm.de/lemo/jahreschronik/1929) — «11.2.: Young … Neuregelung der deutschen Reparationszahlungen»; «4.5.: … 112 Milliarden Goldmark in 58 Jahren»; «7.6.: Der Young-Plan wird in Paris unterzeichnet»; «9.7.: … Reichsausschuss für das Volksbegehren»; «22.12.: Volksentscheid gegen den Young-Plan scheitert»; bpb IZPB Zeittafel: Şub-Haz 1929 Paris'te Young Planı",
  ic_not:"Jahreschronik '7.6.' için 'Young-Plan unterzeichnet' der; plan Haziran 1929'da uzman raporu, Reichstag onayı 12 Mart 1930'dur (ayrı madde)." },

// ══ IV. BUHRAN VE ÇÖKÜŞ (1930-1932) ═══════════════════════════════════

{ t:"1930-03-12", devlet:"almanya", b:"Reichstag Young Planı'nı üçüncü okumada 270'e karşı 192 oyla kabul etti", tur:"antlasma", onem:3, dunya:2, kapsam:"ic", yer_id:"Berlin",
  etiket:["ekonomi","siyaset","weimar-cumhuriyeti","konu-ekonomi"],
  d:"Reichstag 12 Mart 1930'da Young Planı'nı üçüncü okumada 270'e karşı 192 oyla onayladı. 18 Mart'ta da yeni bir Cumhuriyeti Koruma Yasası büyük çoğunlukla kabul edildi.",
  kaynak:"AÇILDI/OKUNDU: LeMO Jahreschronik 1930 (dhm.de/lemo/jahreschronik/1930) — «12.3.: Mit 270 zu 192 Stimmen billigt der Reichstag in dritter Lesung den Young-Plan»; «18.3.: Der Reichstag nimmt mit großer Mehrheit ein neues Gesetz zum Schutz der Republik an»",
  ic_not:"Oy sayısı çelişkisi: LeMO 270-192; arama özetinde (BLB Karlsruhe dönem kroniği, OCR; AÇILMADI) 265-192 görüldü. Madde LeMO'yu izler, 265 maddeye yazılmadı." },

{ t:"1930-03-29", devlet:"almanya", b:"Müller hükûmeti düştü; Hindenburg Heinrich Brüning'e kabine kurma görevi verdi (Başkanlık kabineleri dönemi)", tur:"siyaset", onem:5, dunya:3, kapsam:"ic", yer_id:"Berlin",
  etiket:["siyaset","weimar-cumhuriyeti","konu-siyasi"],
  d:"İşsizlik sigortası primlerinin yarım puan artırılması tartışmasında SPD, Zentrum, DDP ve DVP'li Büyük Koalisyon'un Hermann Müller hükûmeti 27 Mart 1930'da istifa etti. Hindenburg 29 Mart'ta Zentrum grup başkanı Heinrich Brüning'i kabine kurmakla görevlendirdi; Brüning 31 Mart'ta yeni kabinesini tanıttı. Bu azınlık hükûmeti Reichstag çoğunluğuna değil Cumhurbaşkanı'nın olağanüstü hâl kararnamelerine (md. 48) dayanan 'başkanlık kabineleri' dönemini başlattı.",
  kaynak:"AÇILDI/OKUNDU: LeMO Jahreschronik 1930 (dhm.de/lemo/jahreschronik/1930) — «27.3.: Rücktritt der Reichsregierung unter Reichskanzler Hermann Müller (SPD)»; «29.3.: Reichspräsident Hindenburg beauftragt Heinrich Brüning (Zentrum) mit der Kabinettsbildung»; «31.3.: Brüning stellt sein neues Kabinett vor»; bpb IZPB Zeittafel: Mart 1930 Brüning şansölye",
  ic_not:"Gün çelişkisi: LeMO Jahreschronik 29 Mart (görevlendirme) / 31 Mart (kabine tanıtımı); arama özetinde LeMO 'Präsidialkabinette' sayfası 29 Mart 'atama', GHDI 'Das Kabinett Brüning, 30 Mart 1930' (bu iki sayfa AÇILMADI). Madde Jahreschronik'in açılmış günlerini izler (29 Mart)." },

{ t:"1930-06-30", devlet:"almanya", b:"Son Fransız askerleri Ren bölgesinden ayrıldı (Rheinland tahliyesi)", tur:"askeri", onem:4, dunya:3, kapsam:"ic", yer_id:"Köln",
  etiket:["askeri","diplomasi","weimar-cumhuriyeti","konu-askeri"],
  d:"Versay'ın öngördüğünden beş yıl önce, 30 Haziran 1930'da son Fransız birlikleri Ren bölgesini terk etti. Tahliye, 1929 Ağustos'undaki Lahey Konferansı'nda 30 Haziran 1930'a kadar tamamlanması vaadiyle kararlaştırılmıştı.",
  kaynak:"AÇILDI/OKUNDU: LeMO Jahreschronik 1930 (dhm.de/lemo/jahreschronik/1930) — «30.6.: Die letzten französischen Truppen verlassen das Rheinland»; LeMO Jahreschronik 1929 (dhm.de/lemo/jahreschronik/1929): «30.8.: … Räumung des gesamten Rheinlandes bis zum 30. Juni 1930 … fünf Jahre früher»",
  ic_not:"" },

{ t:"1930-09-14", devlet:"almanya", b:"Reichstag seçimi: NSDAP 12'den 107 sandalyeye çıkarak ikinci parti oldu (% 18,3)", tur:"siyaset", onem:5, dunya:4, kapsam:"ic", yer_id:"Berlin",
  etiket:["siyaset","secim","weimar-cumhuriyeti","konu-siyasi"],
  d:"14 Eylül 1930 seçiminde NSDAP % 18,3 oyla ikinci büyük parti oldu ve Reichstag'a 107 vekille (önceki 12) girdi; SPD on sandalye yitirirken KPD, Zentrum ve BVP oylarını az artırdı. Sonuç, Weimar'ın parlamenter çoğunluk üretme kapasitesini daha da zayıflattı.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO nesnesi «Ergebnis der Reichstagswahl am 14. September 1930» (dhm.de/lemo/bestand/objekt/reichstagswahl-14-september-1930) — «Sie wurde mit 18,3% zweitstärkste Partei und zog mit 107 Abgeordneten (vorher: 12) in den Reichstag ein … verlor die SPD zehn Mandate»; LeMO Jahreschronik 1930: «14.9. … 12 auf 107 Sitze»; bpb IZPB Zeittafel: «Sept. 1930: NSDAP 18,3 %»",
  ic_not:"" },

{ t:"1931-07-13", devlet:"almanya", b:"Danat-Bank çöktü; Alman bankacılık krizi (14 Temmuz'da banka gişeleri kapatıldı)", tur:"kriz", onem:4, dunya:3, kapsam:"ic", yer_id:"Berlin",
  etiket:["ekonomi","kriz","weimar-cumhuriyeti","konu-ekonomi"],
  d:"Yabancı kredilerin çekilmesi üzerine Reich'ın üçüncü büyük bankası Danat-Bank 13 Temmuz 1931'de çöktü. Bankalara hücum başlayınca Hindenburg 14 Temmuz'da kararnameyle banka gişelerini iki gün kapattı ve ödemeleri kısıtladı. Yıl sonunda işsizlik 5,6 milyona ulaştı.",
  kaynak:"AÇILDI/OKUNDU: LeMO Jahreschronik 1931 (dhm.de/lemo/jahreschronik/1931) — «13.7.: Zusammenbruch des drittgrößten Geldinstituts des Deutschen Reichs … 14.7.: … Bankschalter … zwei Tage geschlossen»; «31.12.: Arbeitslosigkeit erreicht 5,6 Millionen»; bpb IZPB Zeittafel: Temmuz 1931 bankalar kapandı",
  ic_not:"Jahreschronik 1931'de Kreditanstalt'tan söz edilmez; maddeye yazılmadı. Tek kaynak." },

{ t:"1932-04-10", devlet:"almanya", b:"Cumhurbaşkanlığı seçimi ikinci tur: Hindenburg % 53 ile Hitler'i yendi", tur:"siyaset", onem:4, dunya:3, kapsam:"ic", yer_id:"",
  etiket:["siyaset","secim","weimar-cumhuriyeti","konu-siyasi"],
  d:"13 Mart 1932'deki ilk turda Hindenburg % 49,6, Hitler % 30,1, Thälmann % 13,2 aldı; kimse mutlak çoğunluğu bulamadı. 10 Nisan 1932'deki ikinci turda Hindenburg % 53, Hitler % 36,8, Thälmann % 10,2 oy aldı ve Hindenburg yeniden seçildi.",
  kaynak:"AÇILDI/OKUNDU: LeMO Jahreschronik 1932 (dhm.de/lemo/jahreschronik/1932) — «13.3.: … Hindenburg 49,6 %, Hitler 30,1 %, Thälmann 13,2 % … 10.4.: … Hindenburg 53 %, Hitler 36,8 %, Thälmann 10,2 %»; bpb IZPB Zeittafel: Mart-Nis 1932 Hindenburg Hitler'e karşı kazandı",
  ic_not:"Jahreschronik 13.4. maddesinde Brüning'in SA ve SS'i yasakladığı yazılır; 10 Nisan sırası sayfada 13 Nisan'dan sonradır (sayfa içi sıra hatası), tarihler maddede olduğu gibi yazıldı." },

{ t:"1932-05-30", devlet:"almanya", b:"Brüning kabinesi istifasını duyurdu; Hindenburg Franz von Papen'i şansölye yaptı", tur:"siyaset", onem:4, dunya:2, kapsam:"ic", yer_id:"Berlin",
  etiket:["siyaset","weimar-cumhuriyeti","konu-siyasi"],
  d:"General Kurt von Schleicher'in Mayıs başından beri hazırladığı entrikanın sonunda Savunma Bakanı Groener 12 Mayıs'ta istifa etmiş, Brüning kabinesi 30 Mayıs 1932'de istifasını duyurmuştu. Hindenburg Schleicher'in önerisiyle Franz von Papen'i atadı; 'Baronlar Kabinesi' kuruldu, Schleicher Reichswehr Bakanı oldu. 4 Haziran'da Reichstag feshedildi ve seçim 31 Temmuz'a konuldu; Papen aynı günlerde Zentrum'dan ayrıldı (3 Haziran).",
  kaynak:"AÇILDI/OKUNDU: LeMO Jahreschronik 1932 (dhm.de/lemo/jahreschronik/1932) — «12.5.: Groener tritt … zurück»; «30.5.: Das Kabinett Brüning gibt seinen Rücktritt bekannt»; «31.5.: … Hindenburg ernennt Papen»; «4.6.: … Reichstag aufgelöst»; LeMO Biografie Papen (dhm.de/lemo/biografie/franz-papen): «1. Juni: … beruft Hindenburg Papen zum Nachfolger … 3. Juni: Papen tritt aus der Zentrumspartei aus»",
  ic_not:"ÇELİŞKİ (aynı kurumun iki sayfası): LeMO Jahreschronik 1932'de Papen'in atanması 31 Mayıs; LeMO Papen biyografisi 1 Haziran. Madde istifa gününü (30.5.) taşır; atama günü iki kaynak arasında 31 Mayıs/1 Haziran ayrışır, üçüncü kaynakla çözülmedi." },

{ t:"1932-07-09", devlet:"almanya", b:"Lozan Anlaşması: Almanya'nın tazminat yükümlülüğü 3 milyar Reichsmark'lık son ödemeye indirildi", tur:"antlasma", onem:4, dunya:3, kapsam:"dis", yer_id:"",
  etiket:["ekonomi","diplomasi","weimar-cumhuriyeti","konu-diplomasi"],
  d:"16 Haziran 1932'de başlayan Lozan Konferansı'nda Fransa, İngiltere ve ABD tazminat düzenlemesini yeniden ele almaya hazır olduğunu bildirdi. Papen hükûmeti 9 Temmuz 1932'de Lozan Anlaşması'yla yalnızca 3 milyar Reichsmark'lık bir kapanış ödemesi üstlendi (ödeme hiç yapılmadı); Young Planı fiilen sona erdi ve Alman tazminat yükümlülükleri kapandı.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO «Konferenz von Lausanne» (dhm.de/lemo/kapitel/weimarer-republik/aussenpolitik/konferenz-von-lausanne) — «Auf der am 16. Juni 1932 beginnenden Konferenz von Lausanne … verpflichtete sich am 9. Juli 1932 in dem Abkommen von Lausanne … zum Abschluss der deutschen Reparationsverpflichtungen»; LeMO Jahreschronik 1932: «16.6.-9.7.: Lausanne … drei Milliarden Reichsmark»",
  ic_not:"Papen biyografi sayfası konferansı '17. Juni - 9. Juli' verir (başlangıç 16 ya da 17 Haziran farkı); bitiş günü her üç LeMO kaynağında 9 Temmuz." },

{ t:"1932-07-20", devlet:"almanya", b:"Preußenschlag: Papen kararnameyle Prusya'daki Braun hükûmetini görevden aldı", tur:"siyaset", onem:5, dunya:3, kapsam:"ic", yer_id:"Berlin",
  etiket:["siyaset","weimar-cumhuriyeti","konu-siyasi","konu-hukuk"],
  d:"20 Temmuz 1932'de Hindenburg bir olağanüstü hâl kararnamesiyle 1920'den beri görevde olan Otto Braun (SPD) başkanlığındaki Prusya hükûmetini görevden aldı; Şansölye Papen Prusya Reich Komiseri oldu, Essen Belediye Başkanı Franz Bracht Carl Severing'in yerine İçişleri Bakanı olarak Papen'in vekili sayıldı. Gerekçe 17 Temmuz'daki 'Altona Kanlı Pazarı' ve Prusya'nın düzeni sağlayamayacağı iddiasıydı. SPD ve sendikalar direnmedi (kitlesel işsizlik yüzünden genel grevi anlamsız saydılar). Leipzig Staatsgerichtshof Ekim 1932'de komiser atamasını caiz buldu; Prusya polisinin merkezî denetimi 1933'te Hitler'in işine yaradı.",
  kaynak:"AÇILDI/OKUNDU: DHM LeMO «Preußenschlag» (dhm.de/lemo/kapitel/weimarer-republik/innenpolitik/preussenschlag) — Prusya hükûmetinin 20 Temmuz 1932'de görevden alınması, 24 Nisan 1932 Landtag seçiminden beri çoğunluğunun olmaması, Papen'in Reich Komiseri atanması; LeMO Jahreschronik 1932: «20.7.: Preußenschlag … für abgesetzt erklärt»; LeMO Papen biyografisi: «20. Juli: Papen setzt … die preußische Regierung unter Otto Braun ab»",
  ic_not:"Mahkeme kararı tarihi çelişkisi: LeMO Preußenschlag sayfası 'Oktober 1932' der; LeMO Jahreschronik 1932 '25.10.' (Reichsgericht 'vom Ansatz her für verfassungskonform') yazar — aynı kararın iki anlatımı (gün 25 Ekim yalnız Jahreschronik'te). FES arama özeti (AÇILMADI): Reich'ın Prusya hükûmetini görevden alamayacağı görüşü; maddeye yazılmadı." },

{ t:"1932-07-31", devlet:"almanya", b:"Reichstag seçimi: NSDAP % 37,4 ile en büyük parti oldu", tur:"siyaset", onem:5, dunya:4, kapsam:"ic", yer_id:"Berlin",
  etiket:["siyaset","secim","weimar-cumhuriyeti","konu-siyasi"],
  d:"31 Temmuz 1932 seçiminde NSDAP % 37,4 oyla en büyük parti oldu; SPD % 21,6'da kaldı. Seçim hiçbir hükûmet kurulabilir çoğunluk üretmedi. 12 Eylül'de Papen aleyhine 554 oydan 512'siyle güvensizlik önergesi kabul edilince Reichstag yeniden feshedildi ve seçim 6 Kasım'a konuldu.",
  kaynak:"AÇILDI/OKUNDU: LeMO Jahreschronik 1932 (dhm.de/lemo/jahreschronik/1932) — «31.7.: Reichstagswahl: NSDAP 37,4 %, SPD 21,6 % … keinerlei regierungsfähige Mehrheiten»; «12.9.: Misstrauensvotum gegen Papen … 512 von 554 Stimmen … Auflösung»; LeMO Biografie Papen: «31. Juli: … NSDAP … 37,4 Prozent»",
  ic_not:"" },

{ t:"1932-11-06", devlet:"almanya", b:"Reichstag seçimi: NSDAP oyu % 33,1'e geriledi ama en büyük parti kaldı", tur:"siyaset", onem:4, dunya:3, kapsam:"ic", yer_id:"Berlin",
  etiket:["siyaset","secim","weimar-cumhuriyeti","konu-siyasi"],
  d:"6 Kasım 1932 seçiminde NSDAP % 33,1 aldı (4,3 puan kayıp), yine en büyük parti kaldı; SPD % 20,4. Papen, DNVP dışındaki bütün partilerin güvenini yitirince 17 Kasım'da istifa etti.",
  kaynak:"AÇILDI/OKUNDU: LeMO Jahreschronik 1932 (dhm.de/lemo/jahreschronik/1932) — «6.11.: Reichstagswahl: NSDAP 33,1 % (…4,3 Prozentpunkte), SPD 20,4 %»; «17.11.: Papen tritt zurück … alle Parteien außer der DNVP …»; LeMO Biografie Papen: «17. November: Papen tritt zurück … Sein Nachfolger wird Schleicher»",
  ic_not:"Jahreschronik 17.11. istifayı yazar, 3 Aralık'ta Hindenburg Schleicher'i atar (aşağıdaki madde); Papen biyografisi '17 Kasım … halefi Schleicher' diyerek halefliği istifa gününe bağlar — atama günü Jahreschronik'e göre 3 Aralık." },

{ t:"1932-12-03", devlet:"almanya", b:"Hindenburg Kurt von Schleicher'i şansölye atadı; Strasser'le NSDAP'yi bölme planı", tur:"siyaset", onem:4, dunya:2, kapsam:"ic", yer_id:"Berlin",
  etiket:["siyaset","weimar-cumhuriyeti","konu-siyasi"],
  d:"Hindenburg 3 Aralık 1932'de Papen'i bırakıp General Kurt von Schleicher'i şansölye atadı. Schleicher, NSDAP'nin Gregor Strasser'in başındaki sol kanadını kazanarak partiyi bölmeyi planlıyordu; Strasser 8 Aralık'ta parti görevlerinden istifa etti. Schleicher 19 Aralık'ta 9 Ağustos tarihli özel mahkeme kararnamesini kaldırdı. Hükûmeti 30 Ocak 1933'te Hitler'in şansölyeliğiyle sona erdi (ayrı kronolojide).",
  kaynak:"AÇILDI/OKUNDU: LeMO Jahreschronik 1932 (dhm.de/lemo/jahreschronik/1932) — «3.12.: Hindenburg lässt Papen fallen und ernennt Schleicher … Die NSDAP steht dadurch vor einer Zerreißprobe»; «8.12.: Strasser legt seine Parteiämter nieder»; «19.12.: … Notverordnung … wird aufgehoben»",
  ic_not:"Tek kaynak (LeMO Jahreschronik 1932); bpb IZPB Zeittafel yalnız 'Dez. 1932: Schleicher şansölye' der (gün yok)." },

];
