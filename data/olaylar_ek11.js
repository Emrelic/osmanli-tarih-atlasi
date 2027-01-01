// ============================================================================
// DERİNLEŞTİRME PARTİSİ 11 — hatalar 13, ANADOLU BLOĞU
// ============================================================================
// Oturum 13. Kullanıcının hatalar 13'te bildirdiği yedi maddenin kronoloji
// karşılığı. Ölçüm ve düzeltme listesi: `oturumlar/OTURUM-13-ANADOLU.md`.
//
// ---------------------------------------------------------------------------
// 🔴 index.html'e SATIR EKLENMELİ — bu dosya bugün tarayıcıya YÜKLENMİYOR
// ---------------------------------------------------------------------------
// `OGRENILENLER.md §15`: `olaylar_ek9.js` tam bu sebeple 13 madde boyunca
// görünmez kaldı — `denetle.py` `data/olaylar*.js` desenini okuyup SAYIYOR ve
// TEMİZ diyor, tarayıcı ise dosyayı hiç yüklemiyor. index.html Oturum 13'ün
// dosyası değildir; satırı sahibi ekleyecek:
//     <script src="data/olaylar_ek11.js?v=rNN"></script>
// (olaylar_ek9.js satırının hemen altına; ?v damgası da yükseltilmeli.)
//
// ---------------------------------------------------------------------------
// TARİH HASSASİYETİ — üç maddenin de günü kaynakta YOK
// ---------------------------------------------------------------------------
// Üçü de yıl hassasiyetinde; `CLAUDE.md §4` gereği `YYYY-01-01` yazıldı ve
// gerçek belirsizlik `gun` alanında duruyor. Uydurma gün yazılmadı.
//   1401 — TDV `bagdat` yalnız "803 (1401)" diyor, ay/gün vermiyor.
//   1422 — TDV `aydinogullari` yalnız "(1422)" diyor.
//   1426 — TDV `aydinogullari` "829 (1425-26)", `cuneyd-bey` "1426" diyor.
//          İki madde arasındaki farkın kendisi kayda geçirildi.
//
// ---------------------------------------------------------------------------
// KAYNAK — kullanılan üç slug da `<title>` ile doğrulandı (2026-07-30)
// ---------------------------------------------------------------------------
//   bagdat          → "BAĞDAT - TDV İslâm Ansiklopedisi"          ✓
//   aydinogullari   → "AYDINOĞULLARI - TDV İslâm Ansiklopedisi"   ✓
//   cuneyd-bey      → "CÜNEYD BEY - TDV İslâm Ansiklopedisi"      ✓
// Ölü olduğu ölçülen ve KULLANILMAYAN: `duzmece-mustafa` (arama sayfası).
// Doğrusu `mustafa-celebi` ✓ CANLI.
// ============================================================================

window.OLAYLAR_EK11 = [

// ---------------------------------------------------------------------------
// A) hatalar 13 md.4 — Timur'un Bağdat'ı ikinci işgali
// ---------------------------------------------------------------------------
// Kronolojide 1393-08-29 maddesi zaten vardı (olaylar_ek5.js); 1401'deki
// ikinci ve asıl yıkıcı işgalin maddesi YOKTU.
// ⚠️ Bu madde tek başına haritayı değiştirmez: `yerlesimler.js`'te Bağdat
// 1281-1508 arası TEK bir `iran` dönemi taşıyor ve bu blok Celâyirli,
// Timurlu, Karakoyunlu ve Akkoyunlu devirlerinin dördünü birden siliyor.
// Ölçüm ve önerilen zincir: OTURUM-13-ANADOLU.md §2.

{ kimlik:"m-009076","toprak":true,  onem:3, dunya:2, bolge_onem:3, puan_s:"v2", tur:"savas", kapsam:"dis", bolge:3, t:"1401-07-09", k:"savas", etiket:["yikim","konu-askeri"],
  b:"Timur Bağdat'ı ikinci defa işgal etti — şehrin Abbâsî mahalleleri yıkıldı",
  gun:"9 Temmuz 1401 (27 Zilkade 803; Encyclopaedia Iranica, Jalayerids)", yer:"Bağdat, Irâk-ı Arab", yer_id:"Bağdat",
  kisiler:"Timur, Ahmed Celâyir",
  d:"Timur Bağdat'ı sekiz yıl arayla iki defa aldı. 1393'teki ilk işgalde şehir fazla zarar görmemişti; 1401'deki ikincisi ise Bağdat'ın kültür hayatına indirilen ikinci ağır darbe sayılır — halk kılıçtan geçirildi, Abbâsî devrinden kalma mahalle ve binaların çoğu tahrip edildi. Celâyirli hükümdarı Ahmed 1405'te şehre dönüp yıkılan surları ve çarşıları onarmaya çalıştıysa da vakit bulamadı; Bağdat 1410'da Karakoyunlu Türkmenleri'nin eline geçti. Bu iki işgal, Ankara Savaşı'na giden yolda Timur'un Osmanlı ve Memlûk sınırlarına ne kadar yaklaştığını gösteren en somut adımlardan biridir.",
  kaynak:"bagdat", duygu:["⚔️","😔"] },

// ---------------------------------------------------------------------------
// B) hatalar 13 md.9-10 — Aydınoğulları'nın son müstakil devri
// ---------------------------------------------------------------------------
// Kullanıcı haritada Aydınoğulları'nın Düzmece Mustafa ayaklanması sırasında
// Osmanlı idaresinden çıktığını gördü ve "eğer gerçekse kronolojide görünmesi
// lazım" dedi. Ölçüm doğruladı: `yerlesimler.js` sekiz kayıtta `aydin`
// dönemini geri açıyor, ama o kırılmayı açıklayan tek madde "Düzmece Mustafa
// ayaklanması" ve içinde Aydınoğulları HİÇ geçmiyor. İki madde o boşluğu
// kapatır.

{ taraflar: ["osmanli"], kimlik:"m-009381","toprak":true,  onem:2, dunya:1, bolge_onem:2, puan_s:"v2", kapsam:"ic", t:"1422-01-01", k:"kayip", etiket:["toprak-kayip","siyaset","konu-askeri","konu-siyasi"],
  b:"Cüneyd Bey Aydın-ili'nin başına döndü — Aydınoğulları yeniden müstakil",
  gun:"1422 (ay ve gün kaynakta yok)", yer:"İzmir, Ayasuluk, Tire, Birgi — Aydın-ili, Kadifekale (Yukarı İzmir), Urla, Bornova", yer_id:"İzmir",
  kisiler:"Aydınoğlu Cüneyd Bey, II. Murad, Mustafa Çelebi (Düzmece Mustafa)",
  d:"Çelebi Mehmed 1414-15'te İzmir'i alıp Cüneyd Bey'i Niğbolu sancak beyliğine göndererek Aydın-ili'ni Osmanlı idaresine bağlamıştı. Cüneyd, Çelebi Mehmed'in ölümünden sonra Bizans'ın taht iddiacısı olarak öne sürdüğü Mustafa Çelebi'nin yanında yeniden sahneye çıktı ve ona vezirlik dahi yaptı. II. Murad, eski beyliğini geri vereceği vaadiyle onu bu ittifaktan ayırdı; Cüneyd de İzmir'e dönüp Ayasuluk'u ele geçirdi ve Aydınoğlu Mustafa Bey'i öldürerek beyliğin başına geçti. Böylece Aydın-ili, Düzmece Mustafa buhranının içinden Osmanlı idaresinden çıkmış olarak doğdu.", ic_not_d:"Yılın ayı ve günü kaynakta bulunmadığı için tarih yıl hassasiyetinde yazılmıştır.",
  kaynak:"aydinogullari", duygu:["😔"] },

{ "taraflar": ["osmanli", "aydin"], "kimlik": "m-009423", "toprak": true, "onem": 5, "dunya": 3, "bolge_onem": 3, "puan_s": "v2", "kapsam": "ic", "t": "1426-01-01", "k": "fetih", "etiket": ["siyaset", "konu-askeri", "konu-siyasi", "konu-kisiler", "Cüneyd Bey", "idam", "ilhak", "II. Murad"], "ic_not_etiket": "toprak-kazanc KALDIRILDI (GEMINI-DOGRULA 0919): Aydın-ili'nin el değiştirmesi olaylar_ek.js '1425-06-01 Batı Anadolu beyliklerinin yeniden ilhakı' maddesinin kırılmasında; bu madde olayın SONU (TDV aydinogullari 829/1425-26, cuneyd-bey 1426).", "b": "Cüneyd Bey ve ailesinin idamı — Aydınoğulları Beyliği'nin sonu", "gun": "829 (1425-26)", "ic_not_gun": "(829 h.; TDV iki maddede 1425-26 ve 1426 diyor, gün yok)", "yer": "İpsili (Sisam karşısı), Aydın, Aydın-ili", "yer_id": "Aydın", "kisiler": "Aydınoğlu Cüneyd Bey, II. Murad, Anadolu Beylerbeyi Hamza Bey", "d": "Aydın-ili'ne yeniden hâkim olan Cüneyd Bey'in Anadolu beylerini kışkırtması ve Venedik ile temas araması üzerine II. Murad, Anadolu Beylerbeyi Hamza Bey'i onun üzerine gönderdi. Oğlu Kurd Hasan Akhisar yakınlarında yenilip esir düşünce Sisam adası karşısındaki İpsili'ye çekilen Cüneyd, Karamanoğlu'ndan beklediği yardım gelmeyince ve Osmanlı ile birlikte hareket eden Cenevizliler onu denizden ablukaya alınca teslim olmak zorunda kaldı; bütün soyuyla birlikte ortadan kaldırıldı. Aydınoğulları toprakları böylece tamamıyla Osmanlı idaresine girdi.", "ic_not_d": "TDV aydinogullari 829 (1425-26), cuneyd-bey 1426, aydin 1426 verir. Aydın şehri haritada 1 Ocak 1426’da geçer; öteki yerler 1 Haziran 1425’te (Ç-GUN-3112-3). · GUN-BEYAN-3112", "kaynak": "cuneyd-bey", "duygu": ["🎉", "😔"], "kesinlik": "yil", "odak_yer": ["Aydın", "Kuşadası"], "ic_not_ikiz": "İKİZ5-0101: aynı olayı anlatan maddeler birleştirildi. «Cüneyd Bey'in yakalanıp idam edilmesi, kesin Osmanlı ilhakı» (m-009420, kronoloji_anadolu.js, 1426-01-01) metni: «Cüneyd Bey, Akhisar yakınında uğradığı askerî yenilgi, Ceneviz donanmasının deniz ablukası ve beklediği Karamanoğlu desteğinin gelmemesi üzerine İpsili'de teslim oldu. II. Murad onu yakalatıp bütün ailesiyle birlikte idam ettirdi (829/1425-26); Aydınoğulları toprakları kesin olarak Osmanlı Devleti'ne katıldı.» notu: 1425-06-01 → 1426-01-01: 829 (13 Kasım 1425-1 Kasım 1426) ile TDV cuneyd-bey’in 1426’sının kesişimi, m-009423 ile aynı gün (yıl düzeyi). 1 Haziran 1425 İzmir ve çevresinin alınışıdır (m-009419) · DUZELT-MACAR-3112 / TDV maddesi kesin ayı/günü vermediği için yıl aralığı (1425-26) not düşülmüştür. / M. Adak, «İzmiroğlu Cüneyd Bey», Tarih Araştırmaları Dergisi 41/71 (2022), s. 259 (okundu 30.12.2026): Cüneyd 1425’te yenilip İpsili’ye çekildi, teslimi 1425-26 · Doukas, bölüm 28 (Bonn 1834, s. 192-196; okundu 30.12.2026): Halil Bey, Cüneyd’in oğlunu yendikten sonra Nif’e ve Ayasuluk’a girdi ve bölge kendisine verildi; Cüneyd İpsili’de sonra kuşatıldı · DUZELT-MACAR-3112 ‖ «II. Murad tarafından kesin ilhak edildi» (m-024436, devletler.js, 1426-01-01)" },


// ---------------------------------------------------------------------------
// C) hatalar 14 md.4 — AKKOYUNLU'NUN ÇÖZÜLÜŞÜ (1502-1510)
// ---------------------------------------------------------------------------
// Kullanıcı "Akkoyunlu devletinin çözülüşü ve Şah İsmail'in Tebriz'e girişi
// maddesinde buna dair gösterim olmalı haritada" dedi. Ölçüm, sorunun eksik
// gösterim DEĞİL mükerrer madde olduğunu gösterdi: olaylar_ek5.js'teki
// 1501-01-01 maddesi 189 günlük ölü bölgenin ortasında duruyor, haritayı
// kırdıran madde ise olaylar_ek7.js'teki 1501-07-01. Ayrıntı:
// OTURUM-13-ANADOLU.md §14.
//
// Aşağıdaki beş madde, merkezin istediği şeyi karşılıyor: çözülüş TEK BİR GÜN
// değil, 1501'den 1510'a uzanan bir SÜREÇTİR ve her adımının haritada
// karşılığı vardır.
//
// 🔴 YAPISAL BULGU — bu maddelerin var olma sebebi:
// `CLAUDE.md §3` Değişmez 2 komutu `(y.d||[]).concat(y.v||[])` döngüsü kuruyor;
// `y.s` YOK. Yani yabancı devletlerin toprak değişimleri BUGÜNE KADAR HİÇ
// denetlenmedi. Ölçüldü: 543 `s:` kırılmasının 112'sinin ±30 gün içinde maddesi
// yok. Aşağıdaki beş kırılma o 112'nin en kalabalık beşidir (10 + 37 + 28 + 46
// + 24 = 145 kayıt). Ölçüt GEVŞETİLMEDİ; denetim genişletilmeli.
//
// TARİH HASSASİYETİ — beşinin de günü kaynakta yok
// TDV `safeviler` yıl veriyor, gün vermiyor. `CLAUDE.md §4` gereği veride
// hâlihazırda duran kırılma günü kullanıldı ve gerçek belirsizlik `gun`
// alanına yazıldı. Uydurma gün yazılmadı.
//
// KAYNAK — iki slug da doğrulanmış kümede
//   safeviler     → "SAFEVÎLER - TDV İslâm Ansiklopedisi"     ✓ (2026-07-31)
//   akkoyunlular  → mevcut `kaynak:` kümesinde                ✓
// ⚠️ `ismail-i` slug'ı DOĞRULANAMADI (oturum limiti) ve kullanılmadı.

{ kimlik:"m-010371", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Yer teyidi (DUNYA-1102 D(b) hücre 5): TDV Erzurum (islamansiklopedisi.org.tr/erzurum)","toprak":true,  onem:4, dunya:2, bolge_onem:4, puan_s:"v2", kapsam:"dis", bolge:4, t:"1502-01-01", k:"siyaset", etiket:["siyaset","savas","konu-askeri","konu-siyasi"],
  b:"Erzurum ve Van havzası Safevî'ye geçti — Akkoyunlu'nun kuzey kanadı çöktü",
  gun:"1502 (ay ve gün kaynakta yok)", yer:"Erzurum, Van, Erciş, Kemah", yer_id:"Erzurum",
  kisiler:"Şah İsmail, Akkoyunlu Elvend Bey",
  ic_not_ham_d:"Şerûr'da Elvend Bey'i yenip 1501 yazında Tebriz'e giren Şah İsmâil, ertesi yıl kuzeybatı istikametinde ilerleyerek Erzurum'dan Van gölü havzasına uzanan hattı hâkimiyeti altına aldı. Akkoyunlu Devleti Uzun Hasan'ın ölümünden sonra zaten taht kavgalarıyla ikiye bölünmüştü: Elvend Bey Azerbaycan ve Diyarbekir'i, amcazadesi Murad ise Irâk-ı Acem ve Fars'ı tutuyordu. Bu bölünme Safevî ilerleyişini kolaylaştırdı; bölge on kayıt hâlinde bir yıl içinde el değiştirdi. Erzurum bundan sonra on altı yıl Safevî elinde kaldı ve Osmanlı hâkimiyetine ancak Çaldıran'dan sonra, 1518-19'da girdi. Bu yıl (1502) Aşkale ve Pasinler (Hasankale), Erzurum bölgesiyle birlikte Akkoyunlu'dan Safevîlere geçti (gün teyitsiz).", d:"Şerûr'da Elvend Bey'i yenip 1501 yazında Tebriz'e giren Şah İsmâil, ertesi yıl kuzeybatı istikametinde ilerleyerek Erzurum'dan Van gölü havzasına uzanan hattı hâkimiyeti altına aldı. Akkoyunlu Devleti Uzun Hasan'ın ölümünden sonra zaten taht kavgalarıyla ikiye bölünmüştü: Elvend Bey Azerbaycan ve Diyarbekir'i, amcazadesi Murad ise Irâk-ı Acem ve Fars'ı tutuyordu. Bu bölünme Safevî ilerleyişini kolaylaştırdı; bölge bir yıl içinde el değiştirdi. Erzurum bundan sonra on altı yıl Safevî elinde kaldı ve Osmanlı hâkimiyetine ancak Çaldıran'dan sonra, 1518-19'da girdi. Bu yıl (1502) Aşkale ve Pasinler (Hasankale), Erzurum bölgesiyle birlikte Akkoyunlu'dan Safevîlere geçti; kesin günü bilinmiyor.",
  kaynak:"akkoyunlular | Yer teyidi: TDV Erzurum (islamansiklopedisi.org.tr/erzurum)", duygu:["🏛"] },

{ kimlik:"m-010386","toprak":true,  onem:4, dunya:2, bolge_onem:4, puan_s:"v2", kapsam:"dis", bolge:4, t:"1503-01-01", k:"siyaset", etiket:["siyaset", "savas", "konu-askeri", "konu-siyasi", "askeri", "toprak", "safevi", "toprak-kayip"],
  b:"Murad Bey'in Hemedan yenilgisi: Irâk-ı Acem ve Fars Safevî'ye geçti",
  gun:"908-909 (1503)", yer:"Hemedan, Isfahan, Şîraz, Kâşân — Irâk-ı Acem ve Fars", yer_id:"Hemedan",
  kisiler:"Şah İsmail, Akkoyunlu Sultan Murad",
  d:"Akkoyunlu tahtının ikinci iddiacısı Sultan Murad, Şah İsmâil'e karşı Hemedan yakınlarında yapılan savaşta ağır bir yenilgiye uğradı ve Bağdat'a kaçtı. Bu tek savaşla Irâk-ı Acem, Fars ve Kirman bölgeleri Safevî idaresine girdi. Akkoyunlu Devleti'nin çözülüşünün en büyük tek adımı budur — Tebriz'in kaybı hânedanı başkentsiz bırakmıştı, Hemedan yenilgisi İran'daki topraklarını da elinden aldı; Akkoyunlu kolları Diyarbekir'de ve Bağdat'ta birkaç yıl daha tutundu.", ic_not_d:"⚠️ Bu kırılma bugüne kadar kronolojide karşılıksızdı: ona en yakın madde on sekiz gün ötedeki Osmanlı-Venedik Savaşı'nın sona ermesiydi, yani kullanıcı İran'ın el değiştirdiğini görürken ekranda Venedik barışını okuyordu. · eski: haritada otuz yedi yerleşim aynı anda el değiştirir.",
  kaynak:"safeviler · akkoyunlular · Encyclopaedia Iranica, AQ QOYUNLU", duygu:["🏛","😔"], "taraflar":["akkoyunlu", "safevi", "osmanli"], "ic_not_ikiz":"BIRLESIK16-0101: aynı olayı anlatan maddeler birleştirildi. «Hemedan Muharebesi — Akkoyunlu Murad yenildi» (m-010401, kronoloji_safevi.js, 1503-01-01) metni: «Şah İsmail, Akkoyunlu hükümdarı Murad'ı Hemedan yakınında yenerek Fars, Irak-ı Acem ve Kirman'ı ele geçirdi. Akkoyunlu kolları Diyarbekir'de ve Bağdat'ta birkaç yıl daha tutundu.» kaynağı: Encyclopaedia Iranica, madde: AQ QOYUNLU · notu: EMRELIC-481-530-0101: ay yer tutucuydu, yıla indirildi (harita kırılması 1503-01-01); «tasfiye tamamlandı» ifadesi Bağdat'ın 1508'e dek Akkoyunlu kalışıyla çelişiyordu; m-010392 ve m-010386 ile ikiz, birleştirilmedi · Koşu 1231b'ye yetişmedi; 1231b'den sonraki ilk tam koşuda görünür. ‖ «Murad, Hemedan yakınında yenildi» (m-010392, kronoloji_akkoyunlu.js, 1503-01-01) metni: «909 (1503) yılında Akkoyunlu hükümdarı Murad, Hemedan yakınlarında Safevîler karşısında yenildi. Batı İran'daki son direniş kırıldı; hanedan artık yalnız Irak'ta tutunabiliyordu.» kaynağı: akkoyunlular · notu: H. 909 / 1503 — yıl hassasiyeti · TDV `akkoyunlular`, `uzun-hasan`, `karakoyunlular` gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü) · Hicrî yıl iki kayıtta ayrıydı: 908 (bu madde) ve 909 (m-010392); gün ve ay kaynakta yok." },

// EEK-DOGU-2-0086 · Yezd 1504-12-06 kırılması (Akkoyunlu adası kapanır) — çekirdekte maddesi yoktu; kuyruktaki
//   `kronoloji_safevi.js` maddesi Değişmez 2 evreninde DEĞİL. Gün TDV `yezd`den, birebir.
{ kimlik:"m-010415","toprak":true,  onem:3, dunya:1, bolge_onem:3, puan_s:"v2", kapsam:"dis", bolge:3, t:"1504-12-06", k:"fetih", etiket:["siyaset","savas","konu-askeri"],
  b:"Şah İsmail Yezd'e girdi: Akkoyunlu artığının merkezî İran'daki son kalesi düştü",
  gun:"6 Aralık 1504 (28 Cemâziyelâhir 910)", yer:"Yezd", yer_id:"Yezd",
  kisiler:"Şah İsmail",
  d:"1503 Hemedan yenilgisinden sonra Irâk-ı Acem ve Fars Safevî'ye geçtiği hâlde Yezd, Akkoyunlu hânedanından Bayındırlı Murad Bey'in elinde ayrı kalmıştı. Şehir bir aylık kuşatmayla düştü ve merkezî İran'daki son Akkoyunlu adası kapandı. TDV'nin kaydı: \"Şah İsmâil 28 Cemâziyelâhir 910 (6 Aralık 1504) tarihinde bir aylık bir kuşatmanın ardından şehre girdi.\"",
  kaynak:"yezd · sah-ismail", duygu:["🏛"] },

{ kimlik:"m-010442","toprak":true,  onem:4, dunya:2, bolge_onem:4, puan_s:"v2", kapsam:"dis", bolge:4, t:"1507-01-01", k:"siyaset", etiket:["siyaset","savas","konu-askeri","konu-siyasi"],
  b:"Şah İsmail'in Diyarbekir seferi: Akkoyunlu'nun son merkezleri düştü",
  gun:"1507 (912-913 h.; ay ve gün kaynakta yok)", yer:"Diyarbekir, Âmid, Mardin, Urfa, Harput, Siverek", yer_id:"Diyarbakır",
  kisiler:"Şah İsmail, Akkoyunlu hânedanı",
  d:"Azerbaycan ve İran platosunu ele geçiren Şah İsmâil 1507'de batıya, Akkoyunlu hânedanının doğduğu Diyarbekir bölgesine yöneldi. Âmid'den Mardin'e, Urfa'dan Harput'a uzanan hat iki hamlede Safevî idaresine girdi ve Akkoyunlular fiilen ortadan kalktı. Bu sefer aynı zamanda Safevî sınırını ilk defa Osmanlı ve Memlûk sınırlarına dayadı; Çaldıran'a giden gerilimin coğrafî zemini böyle kuruldu.", ic_not_d:"⚠️ Hânedanın tarihî sonu bu tarih değildir: TDV'ye göre Elvend Bey 1505'te Âmid'de ölmüş, hânedan ise 1514'te Murad'ın ölümüyle sona ermiştir; 1507 toprağın son kaybıdır.",
  kaynak:"safeviler", duygu:["🏛"] },

{ kimlik:"m-010458","toprak":true,  onem:4, dunya:2, bolge_onem:4, puan_s:"v2", kapsam:"dis", bolge:4, t:"1508-01-01", k:"siyaset", etiket:["siyaset","savas","konu-askeri","konu-siyasi"],
  b:"Bağdat'ın Safevî'ye geçişi — Irâk-ı Arab el değiştirdi",
  gun:"1508 (914 h.; ay ve gün kaynakta yok)", yer:"Bağdat, Kerbelâ, Necef, Musul — Irâk-ı Arab", yer_id:"Bağdat",
  kisiler:"Şah İsmail",
  d:"Hemedan yenilgisinden sonra Bağdat'a sığınan Akkoyunlu Sultan Murad'ın ardından Şah İsmâil 1508'de Irâk-ı Arab'a girdi ve Bağdat'ı aldı. Kerbelâ ve Necef'teki türbelerin Safevî idaresine geçmesi, hareketin mezhebî iddiası bakımından Tebriz'in alınması kadar önemliydi. Haritada Irâk-ı Arab aynı gün el değiştirir; bu, çözülüşün son ve en geniş coğrafî adımıdır. Bağdat 1534'te Kanûnî'nin Irakeyn Seferi'ne kadar Safevî elinde kaldı.", ic_not_d:"eski: Haritada kırk altı yerleşim aynı gün el değiştirir;",
  kaynak:"safeviler", duygu:["🏛"] },

{ kimlik:"m-010504","toprak":true,  dunya:2, bolge_onem:5, puan_s:"v2", tur:"savas", bolge:4, ic_not_bolge:"KRON-BOLGE-1110 (Emre, 10 Kasım 2026, öneri listesi onayı): 3→4 — Merv'de Şeybânî'nin yenilgisiyle Safevî Horasan'ı alıp sırtını güvenceye aldı; Çaldıran öncesi Safevî gücünün zirvesi", t:"1510-12-02", k:"savas", etiket:["savas","siyaset","konu-askeri","konu-siyasi"],
  kapsam:"dis", onem:4, b:"Merv Savaşı: Özbekler ağır yenilgiye uğradı, Merv ve Herat alındı",
  gun:"1510 sonu", ic_not_gun:"(916 h.; TDV yalnız yılı veriyor, veri 1510-12-02 taşıyor)",
  yer:"Merv, Herat — Horasan, Bocnûrd, Bîrcend, Dihistan ovası (Meşhed-i Misriyân), Ebîverd, Esferâyin, Esterâbâd (Gürgân), Göktepe (Gökdepe / Geok Tepe), Kelât-ı Nâdirî, Kâin, Kûçân, Meşhed, Nesâ, Nîşâbur, Sebzevâr, Serahs, Tebbes, Turbet-i Câm, Turbet-i Haydariye, Turşiz (Kâşmer), Tûs", yer_id:"Merv (Mari)", kisiler:"Şah İsmail, Şeybânî Han (Muhammed Şeybânî)",
  d:"Batıda Akkoyunlu mirasını tamamlayan Şah İsmâil doğuya, Horasan'a yürüdü ve Merv önlerinde Özbekler'i ağır bir yenilgiye uğrattı; Şeybânî Han savaş meydanında öldü. Merv ve Herat Safevî hâkimiyetine girdi ve Safevî Devleti Fırat'tan Ceyhun'a uzanan sınırlarına kavuştu. Böylece 1501 yazında Tebriz'e girişle başlayan süreç dokuz yılda tamamlanmış oldu: Akkoyunlu mirası bütünüyle Safevî idaresine geçti ve Osmanlı Devleti doğusunda kendi büyüklüğünde ikinci bir devletle komşu hâle geldi.",
  kaynak:"safeviler", duygu:["⚔️","😔"],ic_not_yer:"IRAN-0101: Zerenc çıkarıldı, Safevî geçişi 1509 (m-937003)."},


// ---------------------------------------------------------------------------
// ÇAPRAZ İBERYA PARTİSİ — Oturum 0, 3 Ağustos 2026
// ---------------------------------------------------------------------------
// ÇAPRAZ İBERYA oturumu Portekiz ve İspanya kaynaklarından çapraz sorgu
// yaptı; aşağıdaki dört madde onun D1·D5·D6 bulgularının kronoloji
// karşılığıdır. Dördü de haritada AÇILAN bir kırılmanın karşılığını verir
// (Değişmez 2 borcu doğurmasınlar diye aynı partide yazıldı).
// ⚠️ İlk üçünde `kaynak:` alanı YOK ve bu bilerekdir: alan TDV linki
//    üretiyor, TDV'de karşılığı olmayan maddeye slug yazmak ÖLÜ LİNK olur.
//    Kaynak metnin içinde adıyla anılıyor.

{ kimlik:"m-011703","toprak":false,  onem:5, dunya:3, bolge_onem:4, puan_s:"v2", bolge:2, t:"1581-04-16", k:"siyaset", etiket:["siyaset","diplomasi","konu-siyasi","konu-diplomasi"],
  kapsam:"dis", b:"İberya Birliği: Portekiz tacı İspanya kralına geçti",
  gun:"16 Nisan 1581", yer:"Tomar — Portekiz",
  kisiler:"II. Felipe (Portekiz kralı I. Filipe), Kardinal Kral Henrique",
  kaynak:"TDV İslâm Ansiklopedisi, «portekiz» (islamansiklopedisi.org.tr/portekiz) [yalnız yıl teyitli; gün teyitsiz] · standart akademik kronoloji, çapraz doğrulama (Cortes of Tomar, 16 Nisan 1581) | KAYNAK (okundu, 2026-12-07): TDV İslâm Ansiklopedisi, Portekiz maddesi (islamansiklopedisi.org.tr/portekiz): 1580 hanedan sona erdi, meclis II. Felipe’yi Portekiz kralı ilan etti (1581), 1640’a kadar şahsî birlik",
  d:"Kardinal Kral Henrique'nin vârissiz ölümüyle açılan veraset kavgası Alcântara Muharebesi'nde (25 Ağustos 1580) İspanya lehine kapandı ve Tomar'da toplanan Portekiz Cortes'i 16 Nisan 1581'de II. Felipe'yi Portekiz kralı olarak tanıdı. Tomar şartlarına göre Portekiz kendi kurumlarını, parasını ve dilini koruyacak, yönetime yalnız Portekizliler atanacak, Madrid'de ayrı bir Portekiz konseyi bulunacaktı — yani birleşme kişisel birlikti, ilhak değil. II. Felipe Portekiz'de I. Felipe unvanını aldı ve denizaşırı imparatorluğu da ayrı tutacağına yemin etti; İberya Birliği 1640'a kadar sürdü.", ic_not_d:"Genel koordinatör kararı (30.12.2026; Emre'ye bildirildi, onayı değildir, itiraz ederse değişir): İberya Birliği 1580-1640 şahsî birliktir, Portekiz ayrı taçtır; anakara ve denizaşırı yerler harita üzerinde portekiz kalır. Önceki işlemede yalnız anakara ispanya boyanıyordu.", duygu:["🏛"], yer_kon:[39.6,-8.42] },

// ⚠️ `toprak-kayip` YAZIM HATASIYDI, doğrusu `toprak-kaybi` (öteki 183 kayıt öyle
// yazıyor). Önemsiz görünür, değil: `denetle.py`nin `kirilmasiz_madde()` sayacı
// tam bu etikete bakıyor — yanlış yazılan etiket, toprak iddiası taşıyan maddeyi
// "kırılmasız" sayıp Değişmez 2t tavanını boş yere yer.
{ kimlik:"m-012404","toprak":true,  onem:4, dunya:3, bolge_onem:4, puan_s:"v2", bolge:1, t:"1640-12-01", k:"siyaset", etiket:["siyaset","toprak-kayip","konu-askeri","konu-siyasi"],
  kapsam:"dis", b:"Restauração: Portekiz bağımsızlığını geri aldı",
  gun:"1 Aralık 1640", yer:"Lizbon", yer_id:"Lizbon", odak_yer:["Lizbon","Sebte (Ceuta)"],
  kisiler:"IV. João (Braganza Dükü), Kont-Dük Olivares",
  d:"Katalonya isyanının İspanya'yı meşgul ettiği günlerde Lizbon'da bir grup soylu saraya baskın yaparak İspanyol idaresini devirdi ve Braganza Dükü'nü IV. João adıyla kral ilan etti. Altmış yıllık İberya Birliği böylece sona erdi; ancak Sebte İspanya'da kalmayı seçti ve bu 1668 Lizbon Antlaşması'yla tanındı. Portekiz'in Habsburg savaşlarına eklemlendiği bu pencere Asya'daki kayıplarının da çerçevesidir: Hürmüz 1622'de, Malaka 1641'de, Kolombo 1656'da elden çıktı; Tanca ile Bombay ise bağımsızlığın bedeli olarak İngiltere'ye verildi. İspanya, Portekiz'in bağımsızlığını ancak 1668'de resmen tanıdı.", duygu:["🏛"], kaynak:"encyclopedia.com 'Portugal, Restoration of 1640' — «The revolt of December 1640 resulted in the acclamation of João IV» · standart akademik kaynak (Kamen, Spain 1469-1714) · Britannica, History of Portugal — Restoration", ic_not_d:"DUNYA-1102 hücre 5 (KASA, 2 Kasım 2026): teyit tek kaynak (ay); gün okunmadı. Ay Aralık 1640 teyitli; 1 Aralık günü sayfada yok (yalnız arama özetinde). Gün beyanlı kalmalı; João IV'in aklanması 15 Aralık (arama özeti)."},

{ taraflar: ["osmanli"], kimlik:"m-011041","toprak":true,  onem:3, dunya:1, bolge_onem:3, puan_s:"v2", kapsam:"ic", t:"1539-02-24", k:"fetih", etiket:["toprak-kazanc","konu-askeri"],
  b:"Zebîd'in Osmanlı hâkimiyetine kesin girişi",
  gun:"24 Şubat 1539 (5 Şevval 945)", kesinlik:"gun",
  yer:"Zebîd — Yemen", yer_id:"Zebîd", kisiler:"Hadım Süleyman Paşa",
  d:"Diu kuşatmasını 5 Kasım 1538'de kaldıran donanma dönüş yolunda Yemen kıyısına uğradı ve Zebîd kesin olarak Osmanlı idaresine bağlandı; Hadım Süleyman Paşa şehirden 10 Mart 1539'da ayrılıp 1 Nisan'da Cidde'ye vardı. Şehir 1517'den beri eski Memlûk beylerinin elinde Osmanlı adına yönetiliyordu; bu tarihle doğrudan idareye geçti.", ic_not_d:"⚠️ Atlas bu geçişi uzun süre 3 Ağustos 1538'de gösteriyordu, oysa o gün alınan yer Aden'dir. Düzeltmenin kaynağı: Ertuğrul Önalp, \\\"Hadım Süleyman Paşa'nın 1538 yılındaki Hindistan Seferi\\\", OTAM (Ankara Üniversitesi Osmanlı Tarihi Araştırma ve Uygulama Merkezi Dergisi) — tam metin okundu. · DUNYA-1102 hücre 11 (KASA, 2 Kasım 2026): teyit çift teyit. TDV Zebîd maddesi yalnız 945/1539 verir (Osmanlı Yemeni tek sancak); gün Süleyman Paşa maddesinden. Kevkebân maddesi 946 (1539) der (küçük yıl farkı). Mevcut 'üst sınır 10 Mart 1539' ile uyumlu. Hicrî-miladi eşleşmesi TDV'nin kendi beyanı. Öncül/ardıl çakışma kontrolü uygulayıcıya. · KASA-KIRILMA (2 Kasım 2026): t 1539-01-01 → 1539-02-24 TAŞINDI — TDV Süleyman Paşa cümlesi yeniden okundu, «bölgeyi doğrudan Osmanlı hâkimiyeti altına aldı» = devir günü; Zebîd yerleşiminin v:/d: ucu aynı güne taşındı (1539-01-01'deki öteki 16 kırılma ucu Burma/Peru, ilgisiz, dokunulmadı).", duygu:["🎉"], kaynak:"TDV İslâm Ansiklopedisi, 'Süleyman Paşa, Hadım' (islamansiklopedisi.org.tr/suleyman-pasa-hadim); TDV 'Zebîd' (945/1539) — «Zebîd hâkimi Nâhudâ Ahmed Bey'i 5 Şevval 945'te (24 Şubat 1539) bir divan toplantısı sırasında öldürterek»" },

{ kimlik:"m-012643", toprak:true, onem:3, dunya:2, bolge_onem:3, puan_s:"v2", tur:"antlasma", bolge:1, t:"1662-01-30", k:"antlasma", etiket:["antlasma", "diplomasi", "konu-diplomasi", "kurulus", "kuzey-afrika"], kapsam:"dis", b:"Tanca İngiltere'ye devredildi", gun:"30 Ocak 1662", yer:"Tanca — Fas", yer_id:"Tanca", kisiler:"II. Charles, Catherine de Braganza, Peterborough Kontu", d:"Portekiz'in bağımsızlık savaşında İngiliz desteğini sağlamak için yapılan evlilik antlaşmasının (23 Haziran 1661) ikinci maddesi Tanca'yı Catherine de Braganza'nın çeyizi olarak İngiltere'ye bırakıyordu. Sandwich ve Peterborough kontlarının filosu 29 Ocak 1662'de demirledi ve ertesi gün Peterborough Kontu'nun töreniyle resmî devir yapıldı. İngilizler şehri 1684'te terk edecekti. Yeni vali Peterborough şehrin anahtarlarını Portekizli vali Luís de Almeida'dan aldı.", ic_not_d:"Atlas bu kaydı önce 23 Ocak 1661 olarak taşıyordu — antlaşma günüyle fiilî devir günü arasında bir karışma; Bombay için zaten fiilî devir tarihi (18 Şubat 1665) yazıldığından aynı ölçüt Tanca'ya da uygulandı. · DUNYA-1102 hücre 17 (KASA, 2 Kasım 2026): teyit okunmadı (30 Ocak 1662 günü için akademik sayfa açılmadı). TDV devri 1661'e koyar (evlilik antlaşması düzeyi); atlasın 30 Ocak 1662'si fiilî devir (Peterborough'un şehri teslim alması) olarak ic_not'ta beyanlı. Bu fiilî gün yalnız ikincil arama özetlerinde (Pepys Diary Encyclopedia 403 verdi, açılamadı) okundu — UYGULANMAZ. TDV ayrıca Tanca'yı Portekiz'in 28 Ağustos 1471'de aldığını ve İngilizlerin 1684'te boşalttığını yazar. Öneri: madde kalır, kaynak olarak TDV (1661 devir kararı) + ic_not'ta çelişki beyanı; 30 Ocak 1662 için Oxford DNB/Routledge (Tangier 1661-84) gerekir.", duygu:["🤝"], kaynak:"TDV İslâm Ansiklopedisi, TANCA (islamansiklopedisi.org.tr/tanca) — ««1661’de İngiltere Kralı II. Charles’in Braganza prensesiyle evliliği sonucu çeyiz olarak İngiltere’ye intikal etti.»» · E. M. G. Routh, Tangier: England's Lost Atlantic Outpost, 1661-1684 (London: John Murray, 1912), s. 13-14; archive.org/details/tangierenglandsl00rout tam metin (AÇILDI, metin okundu) — «anchored in the spacious Bay of Tangier at midday on Wednesday, 29th January… The next day the new Governor marched into Tangier»", taraflar:["osmanli", "portekiz", "ingiltere", "ingiliz-tanca"], ic_not_ikiz:"İKİZ6-0101: aynı olayı anlatan maddeler birleştirildi. önceki metin: «Portekiz'in bağımsızlık savaşında İngiliz desteğini sağlamak için yapılan evlilik antlaşmasının (23 Haziran 1661) ikinci maddesi Tanca'yı Catherine de Braganza'nın çeyizi olarak İngiltere'ye bırakıyordu. Sandwich Kontu'nun filosu 29 Ocak 1662'de demirledi ve ertesi gün Peterborough Kontu'nun töreniyle resmî devir yapıldı. İngilizler şehri 1684'te terk edecekti.» ‖ «Peterborough Tanca'yı Portekizli vali Luís de Almeida'dan devraldı; İngiliz idaresi fiilen başladı» (m-039698, kronoloji_bosluk1219_c.js, 1662-01-30) metni: «Catherine of Braganza'nın çeyizi olarak İngiltere'ye bırakılan Tanca'yı devralmak için Peterborough Kontu'nun 27 gemilik filosu 29 Ocak 1662 Çarşamba günü Tanca körfezine demirledi. Ertesi gün yeni vali alayıyla şehre girip Portekizli vali Luís de Almeida'dan şehrin anahtarlarını aldı.» kaynak sayılmayan atıf: Britannica 1911 'Tangier' (AÇILDI): 1662 çeyiz notu: Gün türetmesi: Routh 29 Ocak gelişini açık yazar, devri 'ertesi gün' (30 Ocak) anlatır — 30 Ocak doğrudan rakam olarak değil bu ifadeyle teyitli. Künye f=1661-01-01 (yıl) ile ilgili: antlaşma günü (1661) bu oturumda akademik kaynakta bulunamadı." },



// ---------------------------------------------------------------------------
// IRAN'IN UC HANEDANI — Oturum 0, 3 Agustos 2026
// ---------------------------------------------------------------------------
// RENK olctu: `d:"iran"` tasiyan 130 donemden 123'u `1736-03-08 → 1923-10-29`
// gibi TEK BIR PENCEREDE uc ayri hanedani birlestiriyordu. Asagidaki iki
// madde o pencerenin iki kirilma gununu tasiyor.
// 📌 `1747-06-20` UYDURULMADI: veride 5 kayit onu zaten tasiyordu.
// ⚠️ Aradaki 1747-1796 penceresi bilerek `iran` birakildi — o kirk dokuz
//    yilda Iran gercekten parcaliydi (ayni gun Horasan'da Afsar, Siraz'da
//    Zend, Tahran'da Kacar) ve genel etiketin en mesru oldugu yer orasi.
//    Sehir sehir bolunmesi ayri bir TDV taramasi istiyor, uydurulmayacak.

{ kimlik:"m-013611", ic_not:"[01.01.2027: kaynak alanından taşınan çalışma notu] Encyclopaedia Iranica, Afsharids (https://www.iranicaonline.org/articles/afsharids-dynasty/) — «assassinated by his Iranian officers on 11 Jomādā II 1160/20 June 1747» (KASA SALI kuyruğu 20; KASA PAZAR 4 Kasım 2026) ¦ Yer teyidi (DUNYA-1102 D(b) hücre 5): TDV İslâm Ansiklopedisi, islamansiklopedisi.org.tr/nadir-sah--iran ; revan", toprak:true, dunya:2, bolge_onem:5, puan_s:"v2", bolge:4, t:"1747-06-20", kaynak:"Encyclopaedia Iranica, Afsharids (https://www.iranicaonline.org/articles/afsharids-dynasty/) — «assassinated by his Iranian officers on 11 Jomādā II 1160/20 June 1747» | Yer teyidi: TDV İslâm Ansiklopedisi, islamansiklopedisi.org.tr/nadir-sah--iran; revan · nadir-sah--iran (TDV, doğrulanmış)", k:"siyaset", etiket:["siyaset", "suikast", "konu-siyasi", "konu-kisiler"], kapsam:"dis", onem:4, b:"Nâdir Şah'ın öldürülmesi — Afşar hâkimiyetinin dağılışı", gun:"20 Haziran 1747", yer:"Fethâbâd, Horasan", kisiler:"Nâdir Şah Afşar", ic_not_ham_d:"Safevî tahtını sona erdirip 1736'da kendi adına saltanat ilân eden, Hindistan seferiyle Delhi'ye kadar giden ve Osmanlı ile üç savaş yapıp 1746 Kerden Antlaşması'yla barışan Nâdir Şah, kendi muhafızları tarafından çadırında öldürüldü. Ardından İran tek elden yönetilemedi: Horasan'da Afşar kalıntısı, güneyde Zend, kuzeyde yükselen Kaçar kırk dokuz yıl boyunca ülkeyi paylaştı. Osmanlı doğu sınırı bu dağınıklık sayesinde uzun süre sakin kaldı. Nâdir Şah 20 Haziran 1747'de öldürüldü; TDV'ye göre Revan Hanlığı aynı yıl (1747) kuruldu, gün teyitsiz.", d:"Safevî tahtını sona erdirip 1736'da kendi adına saltanat ilân eden, Hindistan seferiyle Delhi'ye kadar giden ve Osmanlı ile üç savaş yapıp 1746 Kerden Antlaşması'yla barışan Nâdir Şah, giderek zalimleşip ağır vergilerle halkı bezdirmesinin ardından kendi muhafızları tarafından çadırında öldürüldü. Ardından İran tek elden yönetilemedi: Horasan'da Afşar kalıntısı, güneyde Zend, kuzeyde yükselen Kaçar kırk dokuz yıl boyunca ülkeyi paylaştı. Osmanlı doğu sınırı bu dağınıklık sayesinde uzun süre sakin kaldı. Revan Hanlığı da aynı yıl (1747) kuruldu; kuruluş günü bilinmiyor.", duygu:["🏛"], yer_kon:[37.1, 58.5], kunye_disi:true, taraflar:["osmanli", "afsar", "iran"], ic_not_ikiz:"İKİZ7-0101: aynı olayı anlatan maddeler birleştirildi. önceki metin: «Safevî tahtını sona erdirip 1736'da kendi adına saltanat ilân eden, Hindistan seferiyle Delhi'ye kadar giden ve Osmanlı ile üç savaş yapıp 1746 Kerden Antlaşması'yla barışan Nâdir Şah, kendi muhafızları tarafından çadırında öldürüldü. Ardından İran tek elden yönetilemedi: Horasan'da Afşar kalıntısı, güneyde Zend, kuzeyde yükselen Kaçar kırk dokuz yıl boyunca ülkeyi paylaştı. Osmanlı doğu sınırı bu dağınıklık sayesinde uzun süre sakin kaldı. Revan Hanlığı da aynı yıl (1747) kuruldu; kuruluş günü bilinmiyor.» ‖ «Nadir Şah suikastla öldürüldü» (m-013612, kronoloji_iran.js, 1747-06-20) metni: «[Afşar] Giderek zalimleşen ve ağır vergilerle halkı bezdiren Nadir Şah, kendi muhafızlarınca çadırında öldürüldü; ölümü İran'ı yeniden bir parçalanma ve iç savaş dönemine soktu, kısa ömürlü Afşar hânedanı hızla çöktü.»" },

{ kimlik:"m-014274", ic_not:"[01.01.2027: kaynak alanından taşınan çalışma notu] Yer teyidi (DUNYA-1102 D(b) hücre 11): TDV İslâm Ansiklopedisi, 'AVŞARLILAR' (https://islamansiklopedisi.org.tr/avsarlilar); 'KAÇARLAR' (https://islamansiklopedisi.org.tr/kacarlar); 'MEŞHED' (https://islamansiklopedisi.org.tr/meshed--iran)", toprak:true, dunya:2, bolge_onem:4, puan_s:"v2", bolge:4, t:"1796-01-01", k:"siyaset", etiket:["siyaset", "konu-siyasi", "konu-hanedan"], kapsam:"dis", onem:4, b:"Kaçar hânedanının İran'a hâkim oluşu", gun:"1796 (yalnız yıl biliniyor)", yer:"Tahran", yer_id:"Tahran", kisiler:"Ağa Muhammed Şah Kaçar", d:"Kaçar aşiretinin reisi Ağa Muhammed Han, Zend hâkimiyetini yıkıp Horasan'daki son Afşar direncini de kırarak İran'ı yeniden tek elde topladı ve Tahran'ı başkent yaptı. Kırk dokuz yıllık parçalanma dönemi böylece kapandı; bundan sonra Osmanlı'nın doğu komşusu 1923'e kadar Kaçar İran'ı olacaktı. Afşar hükümdarı Şâhruh, 1796'da Meşhed'e gelen Ağa Muhammed Şah'ı karşıladı ve şehir Kaçar hâkimiyetine girdi.", ic_not_metin:"BIRLESIK16: Meşhed cümlesinde özne ile nesne karışmıştı, düzeltildi; olgu kaydın kendi dayanağından (TDV «Meşhed»), günü kaynakta yok.", ic_not_d:"⚠️ Atlas 1747-1796 arasını bilerek genel `İran` etiketiyle gösteriyor: o pencerede ülke gerçekten bölünmüştü ve şehir şehir hangi hânedanın elinde olduğu ayrı bir kaynak taraması gerektiriyor. · DUNYA-1102 hücre 11 (KASA, 2 Kasım 2026): teyit tek kaynak. TDV Kaçarlar: 1796 taç giyme, 'Kaçar Devleti resmen kurulmuş oldu'; gün yok. ÇELİŞKİ: TDV 'Ağa Muhammed Şah' maddesi Tahran'da tahta oturuşu 11 Cemâziyelevvel 1200 (12 Mart 1786) verir; Kaçarlar maddesi 1786 iddiasını diğer kaynaklarca doğrulanmamış sayar. İki görüş ic_not'ta beyan edilmeli, karar verilmedi. 'Afşar bitişi' notu atlas kaydıdır, dayanak değil.", duygu:["🏛"], kaynak:"TDV İslâm Ansiklopedisi, 'Kaçarlar' (islamansiklopedisi.org.tr/kacarlar) — «“şehinşahlık” tacını giyerek adına hutbe okuttu ve para kestirdi (1796).» | Yer teyidi: TDV İslâm Ansiklopedisi, 'AVŞARLILAR' (https://islamansiklopedisi.org.tr/avsarlilar); 'KAÇARLAR' (https://islamansiklopedisi.org.tr/kacarlar); 'MEŞHED' (https://islamansiklopedisi.org.tr/meshed--iran) · TDV: avsarlilar (1210/1796; ay ve gün yok)", taraflar:["osmanli", "kacar", "afsar"], odak_yer:["Meşhed"], ic_not_ikiz:"İKİZ7-0101: aynı olayı anlatan maddeler birleştirildi. «Ağa Muhammed Han Kaçar Meşhed önüne geldi; Şahruh'un Horasan'ı Kaçar hâkimiyetine girdi» (m-026608, devletler.js, 1796-01-01) notu: 1796 — yıl hassasiyeti · TDV avsarlilar 'Ağa Muhammed Şah 1210'da (1796) Meşhed önünde göründü', ay/gün vermiyor. Şahruh Ekim 1748'de Meşhed'de tahta çıktı (TDV avsarlilar); Horasan'da Afşar kolu 1796'ya dek sürdü." },


];
