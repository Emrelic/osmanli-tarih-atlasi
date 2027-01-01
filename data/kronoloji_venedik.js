// =====================================================================
// VENEDİK CUMHURİYETİ — DEVLET KRONOLOJİSİ (pilot, 20 Ağustos 2026)
// =====================================================================
// ⚠️ HENÜZ CANLI DEĞİL. `index.html`e ve `arac/girdi.py`ye bağlanmadı;
//    `data/devletler.js` ile birleştirmeyi koordinatör yapar.
//
// ── ŞEMA — M-0873 kesin hâli ─────────────────────────────────────────
//   `onem`  1-5  BU DOSYANIN DEVLETİ (Venedik) için ağırlık
//   `dunya` 1-5  OLAYIN kendisine ait — HER DOSYADA AYNI olmak zorunda
// ⚠️ İkisi de İYİLİK/KÖTÜLÜK skalası DEĞİL. 1669 Kandiye bir Venedik
//    YENİLGİSİDİR ve burada `onem:5`tir.
//
// 🔴 `dunya` HİZALAMASI — M-0880'de HERKESE ilan ettiğim değerlerle birebir:
//    1453-05-29 → 5 · 1684-03-05 → 3 · 1699-01-26 → 4 · 1718-07-21 → 3
//
// ── NİÇİN BU DEVLET BÖYLE ANLATILIYOR ────────────────────────────────
// Emre'nin ölçütü: *"O DEVLETİN O MİLLETİN ÖNEM VERDİĞİ ŞEKİLDE."*
// Venedik tarihyazımının ağırlık merkezi Osmanlı savaşları DEĞİLDİR;
// merkezde **anayasal düzen** (Serrata · Onlar Konseyi · 1582 Correzione),
// **deniz ticareti** ve **Terraferma'ya dönüş** vardır.
//
// 🔴 VE BU CÜMLE BİR KEZ ÖLÇÜMLE ÇÜRÜDÜ. Dosyanın 68 maddelik ilk
//    sürümünde başlık *"iç meseleler kasten yüksek tutuldu"* diyordu;
//    ölçüm **iç 11 / dış 57 (%16)** dedi — yani başlık yanlıştı, dosya
//    Osmanlı cephesinden yazılmıştı ve bu tam da Habsburg dosyasında
//    ölçtüğüm kusurun tekrarıydı. İç kalemler kaynaklandırılarak eklendi.
//    📌 `§1.5`in dersi: elle yazılan iddia bayatlar; ölçülen iddia bayatlamaz.
//
// ── ÖLÇÜLEN DURUM (elle yazılmadı, sayıldı) ─────────────────────────
//   madde        86        ⚠️ HEDEF 100-150 İDİ — ALTINDA KALDI, sebebi aşağıda
//   onem         5=24 · 4=45 · 3=14 · 2=3 · 1=0     (5 oranı %28)
//   dunya        5=2 · 4=5 · 3=19 · 2=39 · 1=21
//   kapsam       dış 67 · iç 19  (iç oranı %22)
//   kaynak       atıflı 48 · "bulunamadı" 38 · "DOĞRULANMADI" damgalı 57
//   sıra         kronolojik ✓ · mükerrer gün 0 · alan eksiği 0
//
// 🔴 NİÇİN 86'DA DURDURULDU — ve bu bir tercih, kusur değil:
//    Kalan kalemleri yazmak için elimde OKUNMUŞ kaynak yoktu. 14 madde
//    daha eklemek `bulunamadı` oranını %44'ten %50'nin üstüne çıkarırdı.
//    ⇒ Sayıyı tutturmak için kaynaksız madde yazmak, dosyayı iyileştirmez
//      GÖRÜNTÜSÜNÜ iyileştirir. Eksik SAYIYLA bildirildi; kaynak damarı
//      açılınca (Treccani 'Storia di Venezia' ciltleri) tamamlanabilir.
//
// 🔴 VE `onem` SKALASI BİR KEZ YENİDEN AYARLANDI: ilk yazımda `onem:5`
//    39/86 (%45) çıktı — bir skala her şeye 5 verirse AYIRT ETMEYİ
//    bırakır. 15 madde 5'ten 4'e düşürüldü; her birinin gerekçesi
//    ölçüm betiğinde yazılı (savaşın BAŞLAMASI dönüm değildir, dönüm
//    onu bitiren antlaşmadır; aynı sürecin üç halkasına üç kez 5
//    vermek tek olayı üç kez saymaktır).
//
// ── KAPSAM ───────────────────────────────────────────────────────────
// **1281-1797.** Atlas penceresi 1281'de başlar; cumhuriyetin daha eski
// kazanımları (Girit 1204 · Negroponte · Modon-Koron) ayrı madde DEĞİL,
// açılış maddesinin içinde anlatıldı — pencere dışına madde yazmak, hiç
// görünmeyecek bir kayıt üretmek olurdu.
//
// ── KAYNAK (§4) ──────────────────────────────────────────────────────
// GÖVDESİ OKUNAN: TDV `venedik` · `girit` · `kibris` · `mora` ·
//   Treccani (Istituto della Enciclopedia Italiana): Serrata · Onlar
//   Konseyi · Chioggia · Lodi · Cambrai · Agnadello · Terraferma'nın
//   fethi · 1582 Correzione · 1646 aggregazione onerosa · 1797 çöküşü ·
//   depo `data/savaslar.js` (deniz savaşlarının gün hassasiyeti)
// TDV SLUG SINAVI: 🟢 venedik · kibris · girit · mora · inebahti ·
//   ceneviz · egriboz · modon · koron · kandiye · resmo · korfu ·
//   dalmacya   🔴 preveze (302) · hanya (302)
//
// 🔴 OKUMADIĞIM ESERE ATIF YAZILMADI. Gününü doğrulayamadığım her maddede
//    `kaynak:` bunu açıkça söyler; oranı teslim raporunda sayıyla verildi.
// =====================================================================

window.KRONOLOJI_VENEDIK = [

// ══════════════════════════════════════════════════════════════════
// I. DENİZ İMPARATORLUĞU VE ANAYASAL DÜZEN (1281-1400)
// ══════════════════════════════════════════════════════════════════

{ kimlik:"m-007638", "ic_not_d_da4": "DOGUASYA4-0101: okura görünen editör notu çıkarıldı: «Atlas penceresi açıldığında Venedik,»","toprak":false,  odak_yer:["Kandiye (Girit)","Modon","Koron","Eğriboz"], t:"1281-01-01", b:"Levant imparatorluğu — XIII. yüzyıl sonunda Venedik'in elindekiler", ic_not_b:"eski b: Levant imparatorluğu — atlasın açılışında Venedik'in elindekiler", tur:"kurulus", onem:4, dunya:2, kapsam:"dis", yer_id:"", kapsam_genis:true,
  etiket:["toprak-kazanc","ekonomi","konu-askeri","konu-siyasi","konu-ekonomi"],
  d:"XIII. yüzyılın sonunda Venedik, Dördüncü Haçlı Seferi'nin paylaşımından doğan bir deniz imparatorluğunun sahibidir: Girit 1204'te 100.000 gümüş karşılığında devralınmıştır; Eğriboz, Modon ve Koron limanları ile Ege'deki dukalıklar ağın öteki halkalarıdır. Bu bir toprak devleti değil, bir liman ve rota zinciridir ve cumhuriyetin bütün siyaseti onu açık tutmaya dayanır.",
  kaynak:"TDV `girit` (gövdesi okundu): \"12 Ağustos 1204'te yapılan bir anlaşma ile Girit'i 100.000 gümüş karşılığında Venedikliler'e bıraktı\" · TDV `venedik`: \"Dalmaçya sahilinde ve Ege denizindeki pek çok yer Venedik'e bağlı idi\"" },

{ kimlik:"m-007714", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Treccani, Dizionario Biografico degli Italiani, 'DANDOLO, Giovanni' — AJAN OKUDU (WebFetch özeti; Mac teyidi bekliyor): https://www.treccani.it/enciclopedia/giovanni-dandolo_res-cf80ef38-87eb-11dc-8e9d-0016357eee51_(Dizionario-Biografico)/ — «nel 1284 infatti venne coniata la moneta d'oro veneziana chiamata ducato o zecchino» [yalnız yıl teyitli; gün (31 Ekim) teyitsiz — kaynakta gün/ay yok]","toprak":false,  t:"1284-10-31", b:"Duka altınının basılması", tur:"reform", onem:4, dunya:2, kapsam:"ic", yer_id:"Venedik",
  etiket:["ekonomi","reform","konu-ekonomi","konu-islahat"],
  d:"Venedik kendi altın sikkesini basmaya başladı; duka iki buçuk asır boyunca Akdeniz ticaretinin en güvenilir para birimi oldu. Cumhuriyetin gücü donanmasından önce parasının itibarına dayanıyordu.",
  kaynak:"Treccani, Dizionario Biografico degli Italiani, 'DANDOLO, Giovanni' (özetten görüldü) https://www.treccani.it/enciclopedia/giovanni-dandolo_res-cf80ef38-87eb-11dc-8e9d-0016357eee51_(Dizionario-Biografico)/ — «nel 1284 infatti venne coniata la moneta d'oro veneziana chiamata ducato o zecchino» [yalnız yıl teyitli; gün (31 Ekim) teyitsiz — kaynakta gün/ay yok]" },

{ kimlik:"m-007769", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] TDV İslâm Ansiklopedisi, 'HALÎL b. KALAVUN' — KOORDİNATÖR OKUDU (Mac tarayıcısı, 9 Aralık 2026; TDV tam metninden birebir: «17 Cemâziyelevvel 690 (18 Mayıs 1291) akşamı Templier şövalyelerinin tarikat binası dışında Akkâ’nın tamamı müslümanların eline geçti» ve «6 Mart 1291’de Kahire’den yola çıkan Memlük ordusu 5 Nisan’da Akkâ önüne ulaştı»; Templier binasının 28 Mayıs günü bu sayfada okunmadı): https://islamansiklopedisi.org.tr/halil-b-kalavun — «17 Cemâziyelevvel 690 (18 Mayıs 1291) akşamı Templier şövalyelerinin tarikat binası dışında» (Akkâ'nın tamamı Müslümanların eline geçti; Templier binası ayrı cümlede 28 Mayıs)","toprak":true,  t:"1291-05-18", b:"Akkâ'nın düşüşü — Levant ticaretinin yeniden kurulması", tur:"kriz", onem:3, dunya:3, kapsam:"dis", yer_id:"Akkâ",
  etiket:["ekonomi","din","konu-siyasi","konu-ekonomi","konu-din"],
  d:"Haçlı devletlerinin son limanı düşünce Venedik'in Suriye kıyısındaki ayrıcalıklı üsleri sona erdi. Cumhuriyet ticaretini Memlük Mısır'ı ve Karadeniz üzerinden yeniden kurdu; papalık ambargolarına rağmen Müslüman devletlerle çalışma geleneği burada başlar.",
  kaynak:"TDV İslâm Ansiklopedisi, 'HALÎL b. KALAVUN' https://islamansiklopedisi.org.tr/halil-b-kalavun — «17 Cemâziyelevvel 690 (18 Mayıs 1291) akşamı Templier şövalyelerinin tarikat binası dışında» (Akkâ'nın tamamı Müslümanların eline geçti; Templier binası ayrı cümlede 28 Mayıs; bu gün sayfada okunmadı) · atlas günü 18 Mayıs ile örtüşür" },

{ kimlik:"m-007837", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Dikkat: GÜN DOĞRULANMADI","toprak":false,  t:"1297-02-28", b:"Serrata — Büyük Konsey'in kapanması", tur:"reform", onem:5, dunya:1, kapsam:"ic", yer_id:"Venedik",
  etiket:["anayasa","reform","konu-islahat","konu-hukuk"],
  d:"Büyük Konsey üyeliği, belirlenmiş patrisyen ailelerin yirmi beş yaşını dolduran erkeklerine bağlandı. Yaygın kanaat bunu halkı dışlayan bir darbe sayar; ölçülen etki ise yönetici sınıfın genişletilmesi ve hizip kavgalarının yatıştırılmasıydı. Venedik'in beş yüz yıl sürecek anayasal düzeni bu kararla kuruldu.",
  kaynak:"Treccani, 'Serrata del maggior consiglio': \"un ampliamento della classe dirigente, attuato per moderare le lotte di fazione\"; üyelik 25 yaşını dolduran patrisyenlere ayrıldı · gün doğrulanmadı" },

{ kimlik:"m-007847","toprak":false,  t:"1298-09-08", b:"Curzola deniz bozgunu — Ceneviz rekabetinin zirvesi", tur:"savas", onem:4, dunya:2, kapsam:"dis", 
  etiket:["askeri","konu-askeri"],
  d:"Dalmaçya açıklarında Ceneviz donanmasına yenilen Venedik ağır kayıp verdi; esirler arasında Marco Polo da vardı ve seyahatnâmesini Cenova zindanında yazdırdı. İki cumhuriyetin bir asır sürecek mücadelesi bu dönemde keskinleşti.",
  kaynak:"Treccani, Enciclopedia Italiana, 'Curzola' https://www.treccani.it/enciclopedia/curzola_(Enciclopedia-Italiana)/ — «Presso Curzola si combatté l'8 settembre 1298 un'importante battaglia navale» · Treccani DBI 'DANDOLO, Andrea' — https://www.treccani.it/enciclopedia/andrea-dandolo_res-cd42714e-87eb-11dc-8e9d-0016357eee51_(Dizionario-Biografico)/ — «lo scontro decisivo ebbe inizio al mattino dell'8 settembre» (Venedik filosu önceki akşam 7 Eylül'de geldi) · atlas günü 8 Eylül ile örtüşür",
  ic_not:"Kaynak günü farkı: Treccani DBI 'GRADENIGO, Pietro' (https://www.treccani.it/enciclopedia/pietro-gradenigo_(Dizionario-Biografico)/) «nelle acque di Curzola a opera di Lamba Doria (7 sett. 1298)» der; EI 'Curzola' ve DBI 'DANDOLO, Andrea' 8 Eylül der, atlas 8 Eylül'de kaldı (2 kaynak, hakem kuralı). Çelişki defteri adayı. Jülyen kaynak günü, çevrilmedi. | [01.01.2027: kaynak alanından taşınan çalışma notu] Treccani, Enciclopedia Italiana, 'Curzola' — KOORDİNATÖR OKUDU (Mac tarayıcısı, 9 Aralık 2026; EI cümlesi birebir): https://www.treccani.it/enciclopedia/curzola_(Enciclopedia-Italiana)/ — «Presso Curzola si combatté l'8 settembre 1298 un'importante battaglia navale»", yer_id:"Korçula (Kurzola)" },

{ kimlik:"m-007987","toprak":false,  t:"1310-06-15", b:"Tiepolo-Querini tertibi ve Onlar Konseyi'nin kurulması", tur:"kurulus", onem:5, dunya:1, kapsam:"ic", yer_id:"Venedik",
  etiket:["anayasa","isyan","konu-siyasi","konu-isyan","konu-islahat","konu-hukuk"],
  d:"14-15 Haziran 1310'da patrisyenler Baiamonte Tiepolo ve Marco Querini rejimi devirmeye kalkıştı ve başarısız oldu. Sonucunda Onlar Konseyi kuruldu, 15 Haziran Aziz Vitus günü olarak devlet bayramı ilan edildi. Konsey cumhuriyetin en korkulan ve en uzun ömürlü kurumu olacaktı.",
  kaynak:"Treccani, 'Le istituzioni della repubblica' / 'Politica e giustizia': \"congiura del 14-15 giugno 1310\"; Onlar Konseyi'nin kuruluşu ve 15 Haziran'ın devlet bayramı ilanı" },


{ kimlik:"m-008423","toprak":false,  t:"1348-01-01", b:"Kara Ölüm", tur:"kriz", onem:4, dunya:3, kapsam:"ic", yer_id:"Venedik",
  etiket:["kriz","ekonomi","konu-siyasi","konu-ekonomi","afet","afet-salgin"],
  d:"Veba şehri vurdu ve nüfusun büyük bir bölümü öldü; salgın Venedik'in doğu ticaret ağı üzerinden Avrupa'ya taşınan yolun ucundaydı. Cumhuriyet karantina uygulamalarının ilk örneklerini bu salgınlar zincirinde geliştirdi.",
  kaynak:"Treccani, Storia di Venezia, 'Le \"temporali calamità\"' — alıntı doğrulanamadı (9 Aralık 2026: sayfa metni tarandı, 1348 yıl düzeyinde; '25 gennaio 1348' ve 'fine del mese di marzo' cümleleri bulunamadı → alıntı kullanılmaz): https://www.treccani.it/enciclopedia/le-temporali-calamita_(Storia-di-Venezia)/ — «la scossa tellurica era cominciata il 25 gennaio 1348» · «la peste giunse a Venezia dal mare» (1348'in ilk haftaları) · «prima della fine del mese di marzo 1348» (Venedik'te vebanın ilk resmî izi) · nüfus kaybının ORANI doğrulanamadığı için metinde sayı VERİLMEDİ",
  ic_not:"KARAR (HAVVA, 11 Aralık 2026): t 1348-01-25 → 1348-01-01. 25 Ocak 1348 kaynakta DEPREMİN günüdür. Treccani Storia di Venezia (Tenenti) sayfası 11.12.2026 HAVVA'da yeniden okundu, cümleler birebir var: «Nell'area lagunare la scossa tellurica era cominciata il 25 gennaio 1348» · «Senza alcun dubbio la peste giunse a Venezia dal mare» … «nelle prime settimane del 1348» · «nessun riflesso ufficiale della peste sia stato rinvenuto a Venezia prima della fine del mese di marzo 1348» · salgın «occupò i mesi da marzo a giugno». Vebanın varışı yalnız '1348'in ilk haftaları' → gün yok, YYYY-01-01 (yıl hassasiyeti, beyanlı). 9 Aralık'taki 'cümle bulunamadı' notu sayfanın kesik okunmasından; geçersiz. | [01.01.2027: kaynak alanından taşınan çalışma notu] Treccani, Storia di Venezia, 'Le \"temporali calamità\"' — AJAN ALINTISI MAC'TE DOĞRULANAMADI (9 Aralık 2026: koordinatör sayfa metnini taradı, 1348 yıl düzeyinde; '25 gennaio 1348' ve 'fine del mese di marzo' cümleleri bulunamadı → alıntı kullanılmaz): https://www.treccani.it/enciclopedia/le-temporali-calamita_(Storia-di-Venezia)/ — «la scossa tellurica era cominciata il 25 gennaio 1348»" },

{ kimlik:"m-008521","toprak":false,  t:"1355-04-17", b:"Doge Marino Faliero'nun idamı", tur:"isyan", onem:4, dunya:1, kapsam:"ic", yer_id:"Venedik",
  etiket:["anayasa","isyan","konu-kisiler","konu-isyan","konu-islahat","konu-hukuk"],
  d:"Kişisel iktidar kurmaya kalkışan doge, Onlar Konseyi tarafından yargılanıp idam edildi; portresi Büyük Konsey salonunda siyah bir perdeyle örtüldü. Venedik anlatısında bu, hiçbir kişinin kurumların üstüne çıkamayacağının en sert kanıtıdır.",
  kaynak:"Treccani, Dizionario Biografico degli Italiani, 'FALIER, Marino' (G. Ravegnani, c. 44, 1994), https://www.treccani.it/enciclopedia/marino-falier_(Dizionario-Biografico)/ — «Il 17 apr. 1355 venne infine giudicato il doge» · «La sentenza fu eseguita al tramonto e il F. venne decapitato»",
  ic_not:"HÜKÜM günü 17 Nisan 1355 OKUNDU (DBI: «Il 17 apr. 1355 venne infine giudicato il doge»; Jülyen, 1582 öncesi kaynak günü). İnfaz 'al tramonto' hükmün devamıdır ama DBI infazın aynı gün olduğunu açık yazmaz; tek kaynak — infaz günü okunmadı, t hüküm gününü taşır (MACAIR 9 Aralık kararı). | [01.01.2027: kaynak alanından taşınan çalışma notu] KOORDİNATÖR OKUDU (Mac tarayıcısı, 9 Aralık 2026; birebir cümle): Treccani, Dizionario Biografico degli Italiani, 'FALIER, Marino' (G. Ravegnani, c. 44, 1994), https://www.treccani.it/enciclopedia/marino-falier_(Dizionario-Biografico)/ — «Il 17 apr. 1355 venne infine giudicato il doge»" },

{"kimlik":"m-008557", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Hrvatska enciklopedija, ZADARSKI MIR (https://enciklopedija.hr/clanak/zadarski-mir) — «dana 18. II. 1358. u sakristiji crkve samostana sv. Frane u Zadru; Venecija se odrekla 'prava na Dalmaciju od polovice Kvarnera do područja Drača'» (KASA SALI kuyruğu L2-10; KASA PAZAR 4 Kasım 2026) ¦ önceki: bulunamadı — gün DOĞRULANMADI ¦ TDV `dalmacya` slug CANLI (gövdesi OKUNMADI)","toprak":true,"t":"1358-02-18","b":"Zadar Antlaşması — Dalmaçya'nın Macaristan'a bırakılması","tur":"toprak-kayip","onem":4,"dunya":2,"kapsam":"dis","yer_id":"Zadar (Zara)","etiket":["antlasma","toprak-kayip","konu-askeri","konu-diplomasi"],"d":"Macaristan Krallığı karşısında yenilen Venedik, Dalmaçya kıyısındaki bütün şehirlerinden vazgeçti ve doge \"Dalmaçya dukası\" unvanını bıraktı. Adriyatik'in doğu kıyısı ancak elli yıl sonra geri alınabildi.","kaynak":"Hrvatska enciklopedija, ZADARSKI MIR (https://enciklopedija.hr/clanak/zadarski-mir) — «dana 18. II. 1358. u sakristiji crkve samostana sv. Frane u Zadru; Venecija se odrekla 'prava na Dalmaciju od polovice Kvarnera do područja Drača'» · önceki: bulunamadı — gün doğrulanmadı · TDV `dalmacya` madde CANLI (gövdesi OKUNMADI)","odak_yer":["Zadar (Zara)","Nin"],"taraflar":["macaristan","venedik"]},

{ kimlik:"m-008609","toprak":false,  t:"1363-08-08", b:"Girit'te Aziz Titus isyanı — sömürge yönetimine karşı ayaklanma", tur:"isyan", onem:4, dunya:1, kapsam:"ic", yer_id:"Kandiye (Girit)",
  etiket:["isyan","milliyetcilik","konu-siyasi","konu-isyan"],
  d:"Adadaki Venedikli yerleşimciler, ağırlaşan vergilere karşı yerli Rum soylularla birleşip ayaklandı ve kendi \"Azit Titus Cumhuriyeti\"ni ilan etti. Ayaklanma paralı askerlerle bastırıldı; sömürge idaresinin merkezle çatışabildiğini gösteren en açık vakadır.",
  kaynak:"Treccani, DBI 'TREVISAN, Nicolò' https://www.treccani.it/enciclopedia/nicolo-trevisan_(Dizionario-Biografico)/ — «ove dall'8 agosto 1363, sotto la guida di Tito Venier e Giovanni Calergi, era in atto la rivolta di Candia»",
  ic_not:"KARAR (HAVVA, 11 Aralık 2026): t 1363-08-09 → 1363-08-08. Okunan tek akademik kaynak Treccani DBI 'TREVISAN, Nicolò' (G. Gullino, c. 96, 2019) iki kez birebir okundu (MAC 9.12, HAVVA 11.12): «dall'8 agosto 1363 … era in atto la rivolta di Candia»; sayfada '9 agosto' yok. 9 Ağustos'u veren okunmuş kaynak yok (arama özeti dayanak değil) → 8 Ağustos. TDV «Girit» yalnız 1363 yılını verir. Tek kaynak; çift teyit yok. | [01.01.2027: kaynak alanından taşınan çalışma notu] Treccani, DBI 'TREVISAN, Nicolò' — KOORDİNATÖR OKUDU (Mac tarayıcısı, 9 Aralık 2026; DBI cümlesi birebir): https://www.treccani.it/enciclopedia/nicolo-trevisan_(Dizionario-Biografico)/ — «ove dall'8 agosto 1363, sotto la guida di Tito Venier e Giovanni Calergi, era in atto la rivolta di Candia»", "taraflar":["venedik", "girit-venedik"], "ic_not_ikiz":"IKIZ-BALKAN-HARITA-0101: devletler.js 1363-01-01 «Venedikli feodal beyler Aziz Titus İsyanı'nı başlattı; Kandiye isyancıların eline geçti.» (m-024031) kaydı bu maddeyle aynı olaydı, buraya birleştirildi. Birleşen kaydın kaynağı: TDV İslâm Ansiklopedisi, «Girit» https://islamansiklopedisi.org.tr/girit — «Girit’te 1333, 1342 ve 1363’te ayaklanmalar meydana geldi» ; https://en.wikipedia.org/wiki/Kingdom_of_Candia (Detorakis 1986, s.187)" },

{ kimlik:"m-008742", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] yalnız yıl teyitli (1378); gün (1 Temmuz) DOĞRULANMADI","toprak":false,  t:"1378-07-01", b:"Chioggia Savaşı'nın başlaması", tur:"savas", onem:4, dunya:2, kapsam:"dis", yer_id:"Venedik",
  etiket:["askeri","konu-askeri"],
  d:"Ceneviz, Macaristan ve Padova ile birleşerek Venedik'i kuşatma altına aldı. Cumhuriyetin varlığı, kurulduğundan beri hiç olmadığı kadar tehdit altındaydı.",
  kaynak:"Treccani, Enciclopedia Italiana, 'Chioggia' (arama özeti: savaş 1378-1381, Torino Barışı ile biter; sayfa AÇILMADI) · yalnız yıl teyitli (1378); gün (1 Temmuz) doğrulanmadı" },

{ kimlik:"m-008786", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Dikkat: GÜN DOĞRULANMADI", t:"1381-08-08", b:"Torino Barışı — Ceneviz rekabetinin kırılması ve otuz ailenin konseye alınması", tur:"antlasma", onem:5, dunya:2, kapsam:"dis", yer_id:"Torino",
  etiket:["antlasma","anayasa","konu-diplomasi","konu-islahat","konu-hukuk"],
  d:"Ceneviz'in Doğu Akdeniz'deki üstünlük iddiası kırıldı ve Venedik rakipsiz deniz gücü hâline geldi. İçeride savaşta öne çıkan otuz aile istisnaî olarak Büyük Konsey'e alındı; bu, 1360-61 vebası ve savaşla yitirilen kırk dört ailenin yerini doldurmak içindi. Bir dış zaferin anayasal düzeni gevşetmesi Serrata'dan sonraki tek örnektir.",
  kaynak:"Treccani, 'Andamento demografico della nobiltà veneziana': \"Dopo la vittoriosa guerra di Chioggia (1381) l'accesso al Maggior Consiglio fu eccezionalmente aperto a trenta famiglie\"; 1360-61 vebası ve 44 aile kaybı · gün doğrulanmadı" },

{ kimlik:"m-008906", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Dikkat: gün DOĞRULANMADI","toprak":false,  t:"1390-01-01", b:"Osmanlı ile ilk ticaret imtiyazları", tur:"antlasma", onem:4, dunya:2, kapsam:"dis", yer_id:"İstanbul",
  etiket:["ekonomi","diplomasi","konu-diplomasi","konu-ekonomi"],
  d:"Venedik, yükselen Osmanlı Devleti'yle ilk ticarî imtiyaz anlaşmasını yaptı; ardından çok sayıda anlaşma geldi. Cumhuriyetin Osmanlı siyaseti baştan beri iki yönlüdür: kalelerini savunmak ve ticaretini sürdürmek. Bu ikilik dört asır boyunca hiç çözülmedi.",
  kaynak:"TDV `venedik` (gövdesi okundu): ticarî imtiyazlar ilk olarak 1390'da kuruldu, ardından çok sayıda anlaşma yapıldı · gün doğrulanmadı" },

// ══════════════════════════════════════════════════════════════════
// II. TERRAFERMA'YA DÖNÜŞ VE İLK OSMANLI ÇATIŞMALARI (1400-1454)
// ══════════════════════════════════════════════════════════════════

{ kimlik:"m-009163","toprak":true,  t:"1405-01-01", b:"Padova, Verona ve Vicenza'nın alınması — Terraferma siyaseti", tur:"toprak-kazanc", onem:5, dunya:2, kapsam:"dis", yer_id:"Padova",
  etiket:["toprak-kazanc","askeri","konu-askeri"],
  d:"Carrara hâkimiyetine son verilerek Padova, Verona ve Vicenza cumhuriyete katıldı. Yüzyıllardır denize dönük olan Venedik ilk kez ciddi bir kara devleti oldu; bu tercih üç yüz yıl boyunca kaynakları deniz ile kara arasında bölecek ve her Osmanlı savaşında ikilem üretecekti.",
  kaynak:"Treccani, 'La conquista della terraferma' (Terraferma genişlemesi) · Dikkat: şehirlerin ALINIŞ GÜNLERİ doğrulanmadı" },


{ kimlik:"m-009316","toprak":false,  t:"1416-05-29", b:"Gelibolu deniz savaşı — Osmanlı donanmasının imhası", tur:"savas", onem:4, dunya:2, kapsam:"dis", yer_id:"Gelibolu",
  etiket:["askeri","konu-askeri"],
  d:"Pietro Loredan komutasındaki Venedik donanması Gelibolu önünde Osmanlı donanmasını dağıttı. İki devletin ilk büyük deniz çatışmasıdır ve Venedik'in bir asır sürecek denizdeki üstünlüğünü tescil etti.",
  kaynak:"TDV `venedik`: ilk çatışma dönemi 1415-1419, Osmanlı donanmasının imhasıyla", ic_not_kaynak:"depo `data/savaslar.js` (1416-05-29)" },

{ kimlik:"m-009364", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Dikkat: GÜN DOĞRULANMADI","toprak":true,  t:"1420-10-01", b:"Friuli'nin fethi — Aquileia patrikliğinin sonu", tur:"toprak-kazanc", onem:4, dunya:2, kapsam:"dis", yer_id:"Udine",
  etiket:["toprak-kazanc","askeri","konu-askeri","konu-din"],
  d:"Venedik kuvvetleri Sacile, Feltre, Belluno, Cadore, Udine, Aquileia ve Monfalcone'yi işgal etti. İki yıllık harekâtla Aquileia patriği Friuli'deki hâkimiyetinden edildi ve Macaristan kralının yukarı Adriyatik'i denetleme umudu boşa çıktı.",
  kaynak:"Treccani, 'La conquista della terraferma': \"Entro l'autunno del 1420 Arcelli aveva occupato Sacile, Feltre, Belluno, Cadore, Udine, Aquileia e Monfalcone\"; patriğin Friuli hâkimiyetinden edilmesi ve Macar kralının umudunun boşa çıkması · gün doğrulanmadı" },

{ kimlik:"m-009393", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Dikkat: gün DOĞRULANMADI","toprak":true,  t:"1423-01-01", b:"Selânik'in Bizans'tan devralınması", tur:"toprak-kazanc", onem:4, dunya:2, kapsam:"dis", yer_id:"Selanik",
  etiket:["toprak-kazanc","askeri","konu-askeri"],
  d:"Bizans savunamadığı Selânik'i Venedik'e devretti ve cumhuriyet Osmanlı ilerleyişinin tam önüne yerleşti. Şehir yedi yıl elde tutulabildi; Venedik'in Balkan anakarasında tuttuğu tek büyük şehirdir.",
  kaynak:"TDV `venedik` (gövdesi okundu): 1423-1430 çatışma dönemi, Selânik'in ele geçirilmesi sırasında · gün doğrulanmadı" },

{ kimlik:"m-009438","toprak":true,  t:"1428-01-01", b:"Brescia ve Bergamo'nun alınması — Terraferma'nın en geniş hâli", tur:"toprak-kazanc", onem:4, dunya:2, kapsam:"dis", yer_id:"Brescia",
  etiket:["toprak-kazanc","konu-askeri"],
  d:"Milano ile savaşlar sonunda Brescia ve Bergamo katıldı, kara sınırı Adda nehrine dayandı. Venedik artık İtalya'nın en büyük bölgesel devletlerinden biriydi; seksen yıl sonra bütün Avrupa'yı karşısına alacak kıskançlık burada doğdu.",
  kaynak:"Treccani, Enciclopedia Italiana, 'FILIPPO MARIA Visconti' (özetten görüldü) https://www.treccani.it/enciclopedia/filippo-maria-visconti-duca-di-milano_(Enciclopedia-Italiana)/ — «firmò la pace di Ferrara (19 aprile 1428), con la quale cedette Brescia e Bergamo a Venezia» · Treccani Storia di Venezia 'La conquista della terraferma' — «Con la pace di Ferrara, all'inizio del 1428, Bergamo veniva ceduta a Venezia» (gün yok)",
  ic_not:"Atlas t=1428-01-01 yıl damgasıdır; kaynak günü 19 Nisan 1428'dir (Jülyen, çevrilmedi). t DEĞİŞTİRİLMEDİ (senkron/sınır bağı Mac'te değerlendirilecek). Başka bir Treccani girdisi 18 Nisan der — yalnız arama özetinden, sayfa açılmadı. | [01.01.2027: kaynak alanından taşınan çalışma notu] Treccani, Enciclopedia Italiana, 'FILIPPO MARIA Visconti' — AJAN OKUDU (WebFetch özeti; Mac teyidi bekliyor): https://www.treccani.it/enciclopedia/filippo-maria-visconti-duca-di-milano_(Enciclopedia-Italiana)/ — «firmò la pace di Ferrara (19 aprile 1428), con la quale cedette Brescia e Bergamo a Venezia»" },

{ kimlik:"m-009472", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Dikkat: GÜN DOĞRULANMADI","toprak":true,  t:"1430-03-29", b:"Selânik'in kaybı", tur:"toprak-kayip", onem:4, dunya:2, kapsam:"dis", yer_id:"Selanik",
  etiket:["askeri","toprak-kayip","konu-askeri"],
  d:"II. Murad Selânik'i aldı ve Venedik'in Ege'deki en büyük kara mevzii düştü. Cumhuriyet Osmanlı ile doğrudan savaşın maliyetini ilk kez böyle ölçtü; bundan sonra bir asır boyunca çatışmadan kaçınmayı tercih etti.",
  kaynak:"TDV `venedik`: 1423-1430 dönemi ve Selânik'in ele geçirilmesi · gün doğrulanmadı" },

{ kimlik:"m-009586", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Treccani, DBI 'GHILINI, Simonino' — AJAN OKUDU (WebFetch özeti; Mac teyidi bekliyor): https://www.treccani.it/enciclopedia/simonino-ghilini_(Dizionario-Biografico)/ — «Il 20 novembre venne firmata la pace tra il duca e la lega.»","toprak":true,  t:"1441-11-20", b:"Cremona Barışı — Milano ile sınırın çizilmesi", tur:"antlasma", onem:3, dunya:1, kapsam:"dis", yer_id:"",
  etiket:["antlasma","toprak-kazanc","konu-askeri","konu-diplomasi"],
  d:"Milano ile yapılan barış Venedik'in Lombardiya'daki kazanımlarını tescil etti ve Adda sınırını sabitledi. Cumhuriyet artık İtalya'nın beş büyük devletinden biriydi.",
  kaynak:"Treccani, DBI 'GHILINI, Simonino' (özetten görüldü) https://www.treccani.it/enciclopedia/simonino-ghilini_(Dizionario-Biografico)/ — «Il 20 novembre venne firmata la pace tra il duca e la lega.» · Treccani Storia di Venezia 'La conquista della terraferma' — «fu nel suo campo a Cavriana che venne firmata la pace, nel 1441» · atlas günü 20 Kasım ile örtüşür; barış Cavriana'da (Sforza kampı) imzalandı, 'Cremona' adı Sforza'ya Cremona'nın verilmesinden gelir", yer_kon:[45.1327,10.0227] },

{ kimlik:"m-009725", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Dikkat: Okunan TDV `venedik` maddesi 1453'ü Venedik açısından İŞLEMİYOR; tarih ve `dunya:5` ortak çapa listesinden alındı. Venedik'e ETKİSİ için ayrı kaynak açılamadı — `bulunamadı`","toprak":true,  t:"1453-05-29", b:"İstanbul'un fethi — Levant düzeninin çöküşü", tur:"savas", onem:5, dunya:5, kapsam:"dis", yer_id:"İstanbul",
  etiket:["askeri","ekonomi","konu-askeri","konu-ekonomi"],
  d:"Bizans'ın sonu, Venedik'in iki buçuk asırdır üzerine kurulu olduğu Doğu Akdeniz düzenini ortadan kaldırdı; şehirdeki Venedik kolonisi ağır kayıp verdi ve balyos idam edildi. Cumhuriyet bundan sonra ticaretini imparatorluğun mirasçısıyla anlaşarak sürdürmek zorunda kalacaktı.",
  kaynak:"Dikkat: Okunan TDV `venedik` maddesi 1453'ü Venedik açısından İŞLEMİYOR; tarih ortak listeden alındı. Venedik'e ETKİSİ için ayrı kaynak açılamadı — `bulunamadı`" },

{ kimlik:"m-009751","toprak":false,  t:"1454-04-09", b:"Lodi Barışı — İtalya'da güçler dengesi", tur:"antlasma", onem:5, dunya:3, kapsam:"dis", yer_id:"",
  etiket:["antlasma","diplomasi","konu-diplomasi"],
  d:"Milano ve Venedik delegeleri arasında iki taraflı görüşülen barış Lombardiya'da statükoyu kurdu: Venedik Polesine'i Ferrara'ya bıraktı, Milano'dan Crema'yı aldı ve Francesco Sforza'nın dukalık unvanını tanıdı. Bu barış İtalya'da kırk yıl sürecek beş devletli denge sisteminin temeli sayılır.",
  kaynak:"Treccani, 'Venezia e la politica italiana: 1454-1530': \"La pace di Lodi fu negoziata bilateralmente tra delegati milanesi e veneziani nell'aprile 1454\"; Polesine Ferrara'ya, Crema Milano'dan, Sforza'nın unvanı tanındı · Dikkat: ayın GÜNÜ doğrulanmadı", yer_kon:[45.3142,9.5034] },

// ══════════════════════════════════════════════════════════════════
// III. OSMANLI İLE İLK BÜYÜK SAVAŞ VE OKYANUS DARBESİ (1463-1503)
// ══════════════════════════════════════════════════════════════════


{ kimlik:"m-009948", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] TDV `egriboz` slug CANLI (gövdesi OKUNMADI) ¦ Dikkat: GÜN DOĞRULANMADI","toprak":true,  t:"1470-07-12", b:"Eğriboz'un (Negroponte) kaybı", tur:"toprak-kayip", onem:4, dunya:2, kapsam:"dis", yer_id:"Eğriboz",
  etiket:["askeri","toprak-kayip","konu-askeri"],
  d:"Ege'deki en değerli Venedik üssü olan Eğriboz Osmanlı eline geçti. Kaybın Venedik'te yarattığı şok, bir deniz imparatorluğunun artık savunmada olduğunun ilk açık kabulüdür.",
  kaynak:"TDV `egriboz` madde CANLI (gövdesi OKUNMADI) · gün doğrulanmadı" },

{ kimlik:"m-010036", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Treccani, DBI 'MALVEZZI, Ludovico' — AJAN OKUDU (WebFetch özeti; Mac teyidi bekliyor): https://www.treccani.it/enciclopedia/ludovico-malvezzi_(Dizionario-Biografico)/ — «il 30 ottobre quattro squadre di uomini d'arme di Venezia si scontrarono a Gradisca d'Isonzo con i Turchi»","toprak":false,  t:"1477-10-30", b:"Osmanlı akıncılarının Friuli'ye ulaşması", tur:"savas", onem:4, dunya:2, kapsam:"dis", yer_id:"Udine",
  etiket:["askeri","konu-askeri"],
  d:"Akıncı birlikleri Isonzo'yu geçip Friuli'yi yaktı; yangınlar Venedik'in çan kulesinden görüldü. Savaşın cumhuriyetin kendi kara topraklarına dayanması, barış talebini kaçınılmaz kıldı.",
  kaynak:"Treccani, DBI 'MALVEZZI, Ludovico' (özetten görüldü) https://www.treccani.it/enciclopedia/ludovico-malvezzi_(Dizionario-Biografico)/ — «il 30 ottobre quattro squadre di uomini d'arme di Venezia si scontrarono a Gradisca d'Isonzo con i Turchi» · atlas günü 30 Ekim ile örtüşür; kaynak Gradisca çarpışmasını tarihler (akının tamamını değil)" },

{ kimlik:"m-010071","odak_yer":["İşkodra"], "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] depo `data/savaslar.js` (1479-01-25, 'İstanbul (Venedik)'; topraklar: İşkodra ve Arnavutluk kıyısı Osmanlı'ya, Ege'de bazı adalar)","toprak":true,  t:"1479-01-25", b:"İstanbul Antlaşması — birinci savaşın sonu", tur:"antlasma", onem:5, dunya:3, kapsam:"dis", yer_id:"İstanbul",
  etiket:["antlasma","toprak-kayip","ekonomi","konu-askeri","konu-diplomasi","konu-ekonomi"],
  d:"Venedik İşkodra ile Arnavutluk kıyısını ve Ege'deki bazı adalarını bıraktı; karşılığında yıllık ödeme koşuluyla ticaret imtiyazlarını ve Galata'daki balyosunu geri aldı. Cumhuriyetin kalıcı formülü burada belirdi: toprak verip ticareti korumak.",
  kaynak:"atlasın savaş kaydı (1479-01-25, 'İstanbul (Venedik)'; topraklar: İşkodra ve Arnavutluk kıyısı Osmanlı'ya, Ege'de bazı adalar) · TDV `venedik`" },

{ kimlik:"m-010126","toprak":true,  t:"1482-05-03", b:"Ferrara Savaşı ve Polesine'in alınması", tur:"toprak-kazanc", onem:3, dunya:1, kapsam:"dis", yer_id:"Ferrara",
  etiket:["askeri","toprak-kazanc","konu-askeri"],
  d:"Ferrara'ya karşı açılan savaş sonunda Polesine bölgesi Venedik'e geçti. Kazanç küçüktü ama İtalya'da Venedik'e karşı ittifak kurma alışkanlığını pekiştirdi — Cambrai'nin provası sayılır.",
  kaynak:"Encyclopaedia Britannica 11. baskı (1911) «Venice», https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Venice (19.12.2026 okundu). Kaynağın verdiği: Bagnolo barışı 1484 (Polesine/Rovigo 1484 barışıyla Venedik'e geçti; madde 1482 başlangıç gününü taşıyor) [tarih çelişkili]",
  ic_not:"ÇELİŞKİ (V9a; madde değiştirilmedi): atlas t=1482-05-03; Treccani Storia di Venezia, Mallett, 'Venezia e la politica italiana: 1454-1530' (https://www.treccani.it/enciclopedia/venezia-e-la-politica-italiana-1454-1530_(Storia-di-Venezia)/): «L'attacco a Ferrara iniziato il 1° maggio 1482»; Polesine'in Venedik'e kalıcı geçişi Bagnolo Barışı «7 agosto 1484» (Venedik Apulia limanlarını iade etti, Polesine'de telafi). Koordinatör Mac'te okudu (9 Aralık 2026): Treccani sayfası «Il 1° maggio 1482 si scatenò su Ferrara l'attacco concertato di due armate» (aynı sayfada iki yerde 1° maggio); atlas günü 3 Mayıs, tek bağımsız kaynak yok → hakem bekliyor, t DEĞİŞMEDİ. | [01.01.2027: kaynak alanından taşınan çalışma notu] Encyclopaedia Britannica 11. baskı (1911) «Venice», https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Venice (19.12.2026 okundu). Kaynağın verdiği: Bagnolo barışı 1484 (Polesine/Rovigo 1484 barışıyla Venedik'e geçti; madde 1482 başlangıç gününü taşıyor) [tarih çelişkili; atlas günü değiştirilmedi, bkz. CELISKI-DEFTERI]" },

{ kimlik:"m-010188","toprak":true,  t:"1489-02-26", b:"Kıbrıs'ın devralınması", tur:"toprak-kazanc", onem:4, dunya:2, kapsam:"dis", yer_id:"Lefkoşa",
  etiket:["toprak-kazanc","hanedan","konu-askeri","konu-hanedan"],
  d:"Kraliçe Caterina Cornaro'nun tahttan feragatiyle Kıbrıs'ın idaresi doğrudan cumhuriyete geçti. Ada, Girit'ten sonra Venedik'in ikinci büyük denizaşırı toprağı oldu ve seksen bir yıl elde tutuldu.",
  kaynak:"TDV `kibris` (gövdesi okundu): \"26 Şubat 1489'da tahttan feragat etmesiyle Kıbrıs'ın idaresini ellerine aldılar\"" },

{ kimlik:"m-010259","toprak":false,  odak_yer:["Venedik","Milano","Napoli"], t:"1494-09-01", b:"İtalya Savaşları'nın başlaması", tur:"savas", onem:4, dunya:4, kapsam:"dis", yer_id:"",
  etiket:["askeri","diplomasi","konu-askeri","konu-diplomasi"],
  d:"Fransa Kralı VIII. Charles'ın İtalya'ya inmesiyle yarımada büyük güçlerin savaş alanına döndü ve Lodi dengesi çöktü. Venedik bundan sonra kendi ölçeğindeki rakiplerle değil, kıta imparatorluklarıyla uğraşacaktı.",
  kaynak:"Treccani, Enciclopedia Italiana 'Carlo VIII re di Francia' (https://www.treccani.it/enciclopedia/carlo-viii-re-di-francia_(Enciclopedia-Italiana)/) (özetten görüldü) «Ma, finalmente, il 22 agosto 1494 C. lasciava Vienne: il 9 settembre era ad Asti» (Alp geçişi günü verilmiyor).",
  ic_not:"V9c: atlas t=1494-09-01 (ay başı) tam bir olaya bağlı değil; kaynak 22 Ağustos'ta Vienne'den hareket, 9 Eylül'de Asti. İstilanın 'başlama günü' tanımı belirsiz; t değişmedi, DOĞRULANMADI damgası sürer. | [01.01.2027: kaynak alanından taşınan çalışma notu] Treccani, Enciclopedia Italiana 'Carlo VIII re di Francia' (https://www.treccani.it/enciclopedia/carlo-viii-re-di-francia_(Enciclopedia-Italiana)/) — AJAN OKUDU (WebFetch özeti; Mac teyidi bekliyor): «Ma, finalmente, il 22 agosto 1494 C. lasciava Vienne: il 9 settembre era ad Asti» (Alp geçişi günü verilmiyor).", kapsam_genis:true },

{ kimlik:"m-010270","toprak":false,  t:"1495-07-06", b:"Fornovo ve Venedik Ligi", tur:"savas", onem:3, dunya:2, kapsam:"dis", yer_id:"",
  etiket:["askeri","ittifak","konu-askeri","konu-diplomasi"],
  d:"Venedik'in öncülük ettiği lig, Fransız ordusunu Fornovo'da karşıladı ve İtalya'dan çekilmesini sağladı. Cumhuriyet kısa bir süre için yarımadanın hakemi gibi göründü; bu görüntü on üç yıl sonra Cambrai'yi doğuracaktı.",
  kaynak:"Treccani, Storia di Venezia, M. E. Mallett, 'Venezia e la politica italiana: 1454-1530', https://www.treccani.it/enciclopedia/venezia-e-la-politica-italiana-1454-1530_(Storia-di-Venezia)/ — «Il 6 luglio, mentre scendeva a valle dagli Appennini, trovò ad attenderlo a Fornovo l'esercito della Lega»",
  ic_not:"DOĞRULANDI (V9a, Treccani Mallett): 6 Temmuz (1495). | [01.01.2027: kaynak alanından taşınan çalışma notu] KOORDİNATÖR OKUDU (Mac tarayıcısı, 9 Aralık 2026; birebir cümle; V9a ajan özeti tek başına sayılmadı): Treccani, Storia di Venezia, M. E. Mallett, 'Venezia e la politica italiana: 1454-1530', https://www.treccani.it/enciclopedia/venezia-e-la-politica-italiana-1454-1530_(Storia-di-Venezia)/ — «Il 6 luglio, mentre scendeva a valle dagli Appennini, trovò ad attenderlo a Fornovo l'esercito della Lega»", yer_kon:[44.7075,10.1075] },

{ kimlik:"m-010297","toprak":false,  odak_yer:["Venedik","İskenderiye","Beyrut"], t:"1498-05-20", b:"Ümit Burnu yolunun açılması — baharat tekelinin kırılması", tur:"kriz", onem:5, dunya:5, kapsam:"dis", yer_id:"", kapsam_genis:true,
  etiket:["ekonomi","kriz","konu-siyasi","konu-ekonomi"],
  d:"Portekiz gemilerinin Ümit Burnu üzerinden Hindistan'a varması, Venedik'in üzerine kurulu olduğu Levant baharat ticaretinin tekelini kırdı. Cumhuriyetin zenginliği bir savaşla değil bir deniz yolunun keşfiyle sarsıldı; Venedik tarihyazımında düşüşün başlangıcı çoğu zaman buraya konur.",
  kaynak:"Treccani, 'Gama, Vasco da' (https://www.treccani.it/enciclopedia/vasco-da-gama/) (özetten görüldü) «Da Melinda volse quindi a oriente attraversando l'Oceano Indiano e sbarcò presso Calicut (maggio 1498).» (yalnız ay-yıl)",
  ic_not:"V9c: yalnız AY teyitli (Mayıs 1498); gün (atlas 20 Mayıs) bulunamadı. Bir arama özeti Treccani 'Mare' maddesinde '18 maggio 1498' diyordu — sayfa açılmadı, dayanak değil. t değişmedi. | [01.01.2027: kaynak alanından taşınan çalışma notu] Treccani, 'Gama, Vasco da' (https://www.treccani.it/enciclopedia/vasco-da-gama/) — AJAN OKUDU (WebFetch özeti; Mac teyidi bekliyor): «Da Melinda volse quindi a oriente attraversando l'Oceano Indiano e sbarcò presso Calicut (maggio 1498).» (yalnız ay-yıl)" },

{ kimlik:"m-010318","toprak":false,  t:"1499-08-12", b:"Sapienza (Zonchio) deniz bozgunu", tur:"savas", onem:4, dunya:2, kapsam:"dis", yer_id:"Modon",
  etiket:["askeri","konu-askeri"],
  d:"Venedik donanması Mora açıklarında Osmanlı donanmasına yenildi; cumhuriyetin açık denizde bir Osmanlı filosuna kaybettiği ilk büyük muharebedir. Denizdeki dokunulmazlık efsanesi burada sona erdi.",
  kaynak:"TDV `venedik`: 1499-1502 savaş dönemi", ic_not_kaynak:"depo `data/savaslar.js` (1499-08-12)" },

{"kimlik":"m-010355","toprak":true,"t":"1500-08-10","b":"Modon ve Koron'un kaybı — \"cumhuriyetin iki gözü\"","tur":"toprak-kayip","onem":4,"dunya":2,"kapsam":"dis","yer_id":"Modon","etiket":["askeri","toprak-kayip","konu-askeri"],"d":"Mora'nın güneyindeki iki liman beş gün arayla düştü: Modon 10 Ağustos'ta, Koron 15 Ağustos'ta. Venedikliler bu iki kaleye \"cumhuriyetin iki gözü\" derdi, çünkü Doğu'ya giden bütün gemiler oradan su alırdı; kayıpları Levant seferlerinin güvenliğini kalıcı olarak zayıflattı.","kaynak":"TDV «Modon»: «14 Muharrem 906'da (10 Ağustos 1500) … Modon'u ele geçirdi» · Koron günü: (TDV «II. Bayezid», 15 Ağustos) · W. Miller, The Latins in the Levant (1908; archive.org cu31924028238297, okundu), s. 496-497","gun":"Modon 10 Ağustos, Koron 15 Ağustos 1500","odak_yer":["Modon"],"ic_not":"Koron'un kendi günü m-038654'tedir (15 Ağustos); harita iki şehri kendi gününde değiştirir. Modon için 9 Ağustos diyen kaynaklar: Ç-LAB-1216-71; W. Miller, The Latins in the Levant (1908; archive.org cu31924028238297, okundu), s. 496 da 9 Ağustos Pazar der · duzelt-mora-3112 · Çelişki: Ç-MODON-1500 | [01.01.2027: kaynak alanından taşınan çalışma notu] TDV «Modon» (depo önbelleği KRONO-ITALYA-0929, okundu): «14 Muharrem 906'da (10 Ağustos 1500) … Modon'u ele geçirdi» ¦ Koron günü: m-038654 (TDV «II. Bayezid», 15 Ağustos)"},

{ kimlik:"m-010387","odak_yer":["Modon","Koron","İnebahtı"], "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Dikkat: hem GÜN hem YIL kesinliği DOĞRULANMADI (TDV 1502, yaygın adlandırma 1503)","toprak":true,  t:"1503-01-01", b:"İkinci savaşın sonu", tur:"antlasma", onem:4, dunya:2, kapsam:"dis", 
  etiket:["antlasma","toprak-kayip","konu-askeri","konu-diplomasi"],
  d:"Barış Mora'daki kayıpları tescil etti ve Venedik'in Osmanlı karşısındaki geri çekilişinin ikinci halkası oldu. Ticaret imtiyazları yine korundu.",
  kaynak:"TDV `venedik`: 1499-1502 savaş dönemi · Dikkat: hem GÜN hem YIL kesinliği doğrulanmadı (TDV 1502, yaygın adlandırma 1503)", yer_id:"İstanbul" },

// ══════════════════════════════════════════════════════════════════
// IV. CAMBRAI LİGİ VE AKDENİZ'İN BÖLÜŞÜMÜ (1508-1573)
// ══════════════════════════════════════════════════════════════════

{ kimlik:"m-010472","toprak":false,  t:"1508-12-10", b:"Cambrai Ligi — bütün Avrupa'nın Venedik'e karşı ittifakı", tur:"ittifak", onem:5, dunya:4, kapsam:"dis", yer_id:"",
  etiket:["ittifak","diplomasi","konu-diplomasi"],
  d:"Papa II. Julius'un öncülüğünde Fransa, İspanya ve İmparatorluk gizlice Cambrai'de birleşti; açık amaç Venedik'in Terraferma'daki üstünlüğünü kırmaktı. Paylaşım önceden yapılmıştı: Padova, Verona, Vicenza, Treviso, Friuli ve İstriya imparatora; Brescia, Bergamo, Crema ve Cremona Fransa'ya.",
  kaynak:"Treccani, 'Cambrai, lega di': \"costituita segretamente a Cambrai il 10 dicembre 1508\"; şehir paylaşım listesi birebir", yer_kon:[50.174,3.2333] },

{ kimlik:"m-010483","toprak":true,  t:"1509-05-14", b:"Agnadello bozgunu — Terraferma'nın bir günde kaybı", tur:"savas", onem:5, dunya:3, kapsam:"dis", yer_id:"",
  etiket:["askeri","toprak-kayip","konu-askeri"],
  d:"Fransız ordusu Adda'yı geçip Venedik ordusunu Vailate'de dağıttı. Tek bir muharebeyle yüz yılda kurulmuş kara imparatorluğu çözüldü; Venedik tarihyazımında Agnadello cumhuriyetin gördüğü en ağır askerî felakettir.",
  kaynak:"Treccani, 'Agnadello, battaglia di': \"Il 14 maggio 1509 le truppe veneziane subirono una clamorosa sconfitta\"; Fransız ordusu 10 Mayıs'ta Adda'yı geçti, 14'ünde Vailate'de bozguna uğrattı", yer_kon:[45.4167,9.6167] },

{ kimlik:"m-010487","toprak":true,  t:"1509-07-17", b:"Padova'nın geri alınması — çöküşün durdurulması", tur:"toprak-kazanc", onem:4, dunya:2, kapsam:"dis", yer_id:"Padova",
  etiket:["askeri","toprak-kazanc","konu-askeri"],
  d:"Agnadello'dan iki ay sonra Padova geri alındı ve imparator Trentino'da püskürtüldü. Cumhuriyetin yıkılmayıp ligi diplomasiyle dağıtması, Venedik anlatısında devletin dayanıklılığının kanıtı sayılır.",
  kaynak:"Treccani, 'Cambrai, lega di': \"Nel luglio 1509 Padova tornò in mano veneziana e Massimiliano fu respinto nel Trentino (ottobre)\" · Dikkat: ayın GÜNÜ doğrulanmadı" },

{ kimlik:"m-010601","toprak":false,  t:"1516-03-29", b:"Ghetto'nun kurulması", tur:"reform", onem:3, dunya:2, kapsam:"ic", yer_id:"Venedik",
  etiket:["din","reform","konu-din","konu-islahat"],
  d:"Yahudilerin şehrin belirli bir adasında oturmasını zorunlu kılan karar alındı; \"ghetto\" kelimesi buradaki döküm ocağının adından bütün Avrupa diline geçti. Karar bir dışlama olduğu kadar, cemaati şehirde tutma tercihinin de belgesidir.",
  kaynak:"Treccani, Storia di Venezia, 'Gli stranieri e la città', https://www.treccani.it/enciclopedia/gli-stranieri-e-la-citta_(Storia-di-Venezia)/ — «risale al 29 marzo 1516» (Senato kararı)",
  ic_not:"DOĞRULANDI (V9a, Treccani Storia di Venezia): 29 Mart 1516 (Venedik takvimi more veneto'da 1515 yazılabilir; kaynak Gregoryen yıl 1516 veriyor). | [01.01.2027: kaynak alanından taşınan çalışma notu] KOORDİNATÖR OKUDU (Mac tarayıcısı, 9 Aralık 2026; birebir cümle; V9a ajan özeti tek başına sayılmadı): Treccani, Storia di Venezia, 'Gli stranieri e la città', https://www.treccani.it/enciclopedia/gli-stranieri-e-la-citta_(Storia-di-Venezia)/ — «risale al 29 marzo 1516» (Senato kararı)" },

{ kimlik:"m-010623", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Dikkat: GÜN DOĞRULANMADI","toprak":true,  t:"1516-10-01", b:"Brescia'nın geri alınması — Terraferma'nın toparlanması", tur:"toprak-kazanc", onem:4, dunya:2, kapsam:"dis", yer_id:"Brescia",
  etiket:["toprak-kazanc","diplomasi","konu-askeri","konu-diplomasi"],
  d:"Marignano zaferinin ardından Venedik Brescia'yı geri aldı ve kara toprakları büyük ölçüde yeniden kuruldu. Cumhuriyet bundan sonra İtalya'da yayılmacı değil, elindekini koruyan bir güç olarak davranacaktı.",
  kaynak:"Treccani, 'Cambrai, lega di': \"nel 1516 Venezia riprese Brescia\"; Marignano zaferi Eylül 1515 · gün doğrulanmadı" },

{ kimlik:"m-010770","toprak":false,  t:"1523-05-20", b:"Andrea Gritti'nin doge seçilmesi ve \"renovatio urbis\"", tur:"hanedan", onem:3, dunya:1, kapsam:"ic", yer_id:"Venedik",
  etiket:["anayasa","kultur","konu-hanedan","konu-kultur","konu-islahat","konu-hukuk"],
  d:"Cambrai felaketinden sonra seçilen doge, cumhuriyetin itibarını mimari ve törenle yeniden kurma programını başlattı. San Marco meydanının bugünkü hâli büyük ölçüde bu programın ürünüdür; siyasî güç kaybının kültürel yatırımla telafisi Venedik'e özgü bir cevaptır.",
  kaynak:"Treccani, Dizionario Biografico degli Italiani, 'GRITTI, Andrea' (c. 59, 2002), https://www.treccani.it/enciclopedia/andrea-gritti_(Dizionario-Biografico)/ — «nel tardo pomeriggio del 20 maggio 1523» (seçim, asgari 25 oy) · «una renovatio esaltante l'imago urbis»",
  ic_not:"DOĞRULANDI (V9a, Treccani DBI Gritti): seçim 20 Mayıs 1523. | [01.01.2027: kaynak alanından taşınan çalışma notu] KOORDİNATÖR OKUDU (Mac tarayıcısı, 9 Aralık 2026; birebir cümle; V9a ajan özeti tek başına sayılmadı): Treccani, Dizionario Biografico degli Italiani, 'GRITTI, Andrea' (c. 59, 2002), https://www.treccani.it/enciclopedia/andrea-gritti_(Dizionario-Biografico)/ — «nel tardo pomeriggio del 20 maggio 1523» (seçim, asgari 25 oy)" },

{ kimlik:"m-010872","toprak":true,  t:"1529-12-23", b:"Bologna Barışı — İtalya savaşlarından çekilme", tur:"antlasma", onem:4, dunya:3, kapsam:"dis", yer_id:"",
  etiket:["antlasma","diplomasi","konu-diplomasi"],
  d:"Venedik, Şarlken'le anlaşarak Puglia limanlarından ve Romagna'daki iddialarından vazgeçti ve İtalya savaşlarının dışına çıktı. Cumhuriyet bundan sonra iki yüz yıl boyunca büyük güç savaşlarına katılmayacak, gücünü yalnız Osmanlı cephesinde kullanacaktı.",
  kaynak:"Storia di Venezia 'Venezia dal rinascimento all'età barocca' (https://www.treccani.it/enciclopedia/venezia-dal-rinascimento-all-eta-barocca_(Storia-di-Venezia)/) (özetten görüldü) «Il trattato di pace, concluso il 23 dicembre 1529 e ratificato, pure a Bologna, il 5 gennaio 1530, stabiliva che Cervia e Ravenna dovevano tornare a far parte dello Stato pontificio» (parça alıntı; Puglia limanları için aynı sayfa: «che aveva già riavuto i porti delle coste pugliesi»). Atlas günü 1529-12-23 ÖRTÜŞÜR (V9b'deki 'bulunamadı' bu sayfa açılmadığı içindi). Enciclopedia Italiana 'Bologna' ve DBI 'Clemente VII' arama listesinde çıktı, açılmadı.",
  ic_not:"V9c: 23 Aralık 1529 (imza) ve 5 Ocak 1530 (onay) tek akademik kaynakta; ikinci bağımsız kaynak okunmadı, 'çift teyit' DEĞİL. t değişmedi. | [01.01.2027: kaynak alanından taşınan çalışma notu] Storia di Venezia 'Venezia dal rinascimento all'età barocca' (https://www.treccani.it/enciclopedia/venezia-dal-rinascimento-all-eta-barocca_(Storia-di-Venezia)/) — AJAN OKUDU (WebFetch özeti; Mac teyidi bekliyor): «Il trattato di pace, concluso il 23 dicembre 1529 e ratificato, pure a Bologna, il 5 gennaio 1530, stabiliva che Cervia e Ravenna dovevano tornare a far parte dello Stato pontificio» (parça alıntı; Puglia limanları için aynı sayfa: «che aveva già riavuto i porti delle coste pugliesi»). Atlas günü 1529-12-23 ÖRTÜŞÜR (V9b'deki 'bulunamadı' bu sayfa açılmadığı içindi). Enciclopedia Italiana 'Bologna' ve DBI 'Clemente VII' arama listesinde çıktı, açılmadı.", yer_kon:[44.4949,11.3426] },

{ kimlik:"m-011002", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] TDV `korfu` slug CANLI","toprak":false,  t:"1537-08-25", b:"Korfu kuşatması ve üçüncü savaşın başlaması", tur:"savas", onem:4, dunya:2, kapsam:"dis", yer_id:"Korfu",
  etiket:["askeri","kusatma","konu-askeri"],
  d:"Osmanlı donanması Korfu'yu kuşattı; kuşatma kaldırıldı ama savaş Ege'deki Venedik adalarına yayıldı. Korfu cumhuriyetin Adriyatik kapısıydı ve elde tutulması hayatî sayılıyordu.",
  kaynak:"TDV `venedik`: 1537-1540 çatışma dönemi · TDV `korfu` madde CANLI", ic_not_kaynak:"depo `data/savaslar.js` (1537-08-25)" },

{ kimlik:"m-011026", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Dikkat: TDV `preveze` slug'ı ÖLÜ (302) | KAYNAKNOT2: kaynak alanından çıkan: Dikkat: TDV `preveze` maddesi ÖLÜ (302)","toprak":false,  t:"1538-09-28", b:"Preveze deniz savaşı", tur:"savas", onem:4, dunya:3, kapsam:"dis", yer_id:"Preveze",
  etiket:["askeri","ittifak","konu-askeri","konu-diplomasi"],
  d:"Andrea Doria komutasındaki Haçlı donanması Preveze'de Barbaros Hayreddin Paşa karşısında bozguna uğradı. Yenilgi, Akdeniz'in doğu yarısında üstünlüğün Osmanlı'ya geçtiği an olarak okunur ve Venedik'i iki yıl içinde tek başına barışa zorladı.",
  kaynak:"Atlasın kendi kaydı; maddeye özel kaynak yazılmadı", ic_not_kaynak:"depo `data/savaslar.js` (1538-09-28) | ölçüldü, CLAUDE.md §4'te de kayıtlı" },

{ kimlik:"m-011055","odak_yer":["Anabolu (Nauplion)","Monemvasia"], "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Dikkat: GÜN DOĞRULANMADI","toprak":true,  t:"1540-10-02", b:"Üçüncü savaşın sonu — Ege mevzilerinin bırakılması", tur:"antlasma", onem:4, dunya:2, kapsam:"dis", 
  etiket:["antlasma","toprak-kayip","konu-askeri","konu-diplomasi"],
  d:"Venedik tek başına barış yaparak Nauplia ve Malvasia ile Ege'deki son mevzilerinden bazılarını bıraktı ve tazminat ödedi. Müttefiklerinden ayrı barış yapması, ticaret çıkarını ittifak dayanışmasının önünde tutmasının açık örneğidir.",
  kaynak:"TDV `venedik`: 1537-1540 çatışma dönemi · gün doğrulanmadı", yer_id:"İstanbul" },

{ kimlik:"m-011519","toprak":true,  t:"1570-09-09", b:"Lefkoşa'nın düşüşü", tur:"toprak-kayip", onem:4, dunya:3, kapsam:"dis", yer_id:"Lefkoşa",
  etiket:["askeri","kusatma","toprak-kayip","konu-askeri"],
  d:"Kıbrıs'ın fethi Lefkoşa'nın alınmasıyla başladı; şehir yağmalandı ve savunma çöktü. Ada, Girit'ten sonra Venedik'in en büyük denizaşırı varlığıydı.",
  kaynak:"TDV `kibris` (gövdesi okundu): \"8 Rebîülâhir 978'de (9 Eylül 1570) Lefkoşe'nin fethiyle başlamış\"", ic_not_kaynak:"depo `savaslar.js` (1570-07-25 kuşatma başı)" },

{ kimlik:"m-011534","toprak":false,  t:"1571-05-20", b:"Kutsal Birlik'in kurulması", tur:"ittifak", onem:4, dunya:3, kapsam:"dis", yer_id:"Roma",
  etiket:["ittifak","diplomasi","din","konu-diplomasi","konu-din"],
  d:"Papalık, İspanya ve Venedik Osmanlı'ya karşı birleşti. Venedik ittifaka Kıbrıs'ı kurtarmak için girdi; ittifak bir deniz zaferi kazandıracak ama adayı geri getirmeyecekti.",
  kaynak:"HAKEMLİ KARAR: 20 Mayıs 1571 anlaşma/imza günü — TDV, Treccani DBI «Surian» ve Enciclopedia dei Papi (Treccani) birbirinden bağımsız üç kaynak 20 Mayıs'ı verir. Önceki atlas günü 25 Mayıs. · TDV İslâm Ansiklopedisi, 'İNEBAHTI DENİZ SAVAŞI' (özetten görüldü) https://islamansiklopedisi.org.tr/inebahti-deniz-savasi — «Kıbrıs’ı kurtarmak için bir Haçlı ittifakı kuruldu (20 Mayıs 1571).»",
  ic_not:"1571-05-25 → 1571-05-20 (venedik-HK). 25 Mayıs, capitula'nın okunup yemin edildiği gündür (Enciclopedia dei Papi; Archivio di Stato di Venezia SRSP XVI) — ayrı bir olay, bu maddenin günü değil; Pastor ve ASVe capitula metni açılmadı (okunmadı). Gün Gregoryen. Çeviri anahtarı yok (KRONOLOJI_VENEDIK çevrilmemiş). || ÖNCEKİ NOT (venedik-V9b2, hakemden önce): ÇELİŞKİ: atlas günü 25 Mayıs 1571; TDV 20 Mayıs 1571 der. 25 Mayıs yalnız arama sonuçlarında (Vikipedi/studenti.it/filodiritto '20-25 maggio') görüldü — dayanak sayılmadı. Hakem: TDV günü esas; bağımsız ≥2 akademik kaynak 25 Mayıs derse seçilir. t DEĞİŞTİRİLMEDİ; Mac'te Treccani/akademik teyit gerekir. | [01.01.2027: kaynak alanından taşınan çalışma notu] HAKEMLİ KARAR (MACAIR 9 ARALIK 2026; denetim/VENEDIK-HAKEM-1209.md): 20 Mayıs 1571 anlaşma/imza günü — TDV, Treccani DBI «Surian» ve Enciclopedia dei Papi (Treccani) birbirinden bağımsız üç kaynak 20 Mayıs'ı verir. Önceki atlas günü 25 Mayıs. ¦ TDV İslâm Ansiklopedisi, 'İNEBAHTI DENİZ SAVAŞI' — AJAN OKUDU (WebFetch özeti; Mac teyidi bekliyor): https://islamansiklopedisi.org.tr/inebahti-deniz-savasi — «Kıbrıs’ı kurtarmak için bir Haçlı ittifakı kuruldu (20 Mayıs 1571).»" },

{"kimlik":"m-011537","toprak":true,"t":"1571-08-01","b":"Magosa'nın düşüşü — Kıbrıs'ın kaybı","tur":"toprak-kayip","onem":4,"dunya":3,"kapsam":"dis","yer_id":"Magosa","etiket":["askeri","toprak-kayip","konu-askeri"],"d":"On bir aylık savunmanın ardından Magosa teslim oldu ve Kıbrıs'ın fethi tamamlandı. Komutan Marcantonio Bragadin'in öldürülmesi, Venedik'te İnebahtı seferinin en güçlü propaganda gerekçesi oldu.","kaynak":"TDV `kibris` (gövdesi okundu): \"9 Rebîülevvel 979'da (1 Ağustos 1571) Magosa'nın iltihakıyla tamamlanmıştır\"","kesinlik":"gun"},

{ kimlik:"m-011542", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] TDV `inebahti` slug CANLI (gövdesi OKUNMADI)","toprak":false,  t:"1571-10-07", b:"İnebahtı (Lepanto) deniz zaferi", tur:"savas", onem:5, dunya:4, kapsam:"dis", yer_id:"İnebahtı",
  etiket:["askeri","ittifak","konu-askeri","konu-diplomasi"],
  d:"Kutsal Birlik donanması İnebahtı'da Osmanlı donanmasını imha etti; Venedik kadırgaları filonun en büyük tek unsuruydu. Zafer Avrupa'da çağ açan bir olay gibi kutlandı, ama Kıbrıs geri alınamadı ve Osmanlı donanması bir yıl içinde yeniden kuruldu — Venedik tarihyazımı bu tezadı özellikle işler.",
  kaynak:"TDV `inebahti` madde CANLI (gövdesi OKUNMADI)", ic_not_kaynak:"depo `data/savaslar.js` (1571-10-07)" },

{ kimlik:"m-011570","odak_yer":["Lefkoşa","Magosa"],"toprak":true,  t:"1573-03-07", b:"Osmanlı-Venedik Antlaşması — Kıbrıs'ın terki", tur:"antlasma", onem:5, dunya:3, kapsam:"dis", yer_id:"İstanbul",
  etiket:["antlasma","toprak-kayip","ekonomi","konu-askeri","konu-diplomasi","konu-ekonomi"],
  d:"Venedik Kıbrıs'ı Osmanlılara terk etmeyi ve 300.000 duka tazminat ödemeyi kabul etti. İnebahtı zaferinden bir buçuk yıl sonra imzalanan bu antlaşma, deniz zaferinin siyasî olarak nasıl sonuçsuz kalabildiğinin belgesidir; müttefikleri Venedik'i ayrı barış yapmakla suçladı.",
  kaynak:"TDV `kibris` (gövdesi okundu): \"3 Zilkade 980 (7 Mart 1573) tarihli Osmanlı-Venedik Antlaşması ile ... Venedik Kıbrıs'ı Osmanlılar'a terketmeyi ve 300.000 duka tazminat ödemeyi kabul etmiştir\"" },

// ══════════════════════════════════════════════════════════════════
// V. TARAFSIZLIK, ANAYASAL AYAR VE KRİZ (1573-1645)
// ══════════════════════════════════════════════════════════════════

{ kimlik:"m-011626","toprak":false,  t:"1577-05-20", b:"Doge Sarayı yangını", tur:"kriz", onem:2, dunya:1, kapsam:"ic", yer_id:"Venedik",
  etiket:["kriz","kultur","konu-siyasi","konu-kultur","konu-imar","afet","afet-yangin"],
  d:"Doge Sarayı'nda çıkan yangın Büyük Konsey salonunu ve içindeki resimleri yok etti. Yeniden yapım, cumhuriyetin kendini anlattığı görsel programın baştan kurulması fırsatına dönüştü.",
  kaynak:"Storia di Venezia, 'Le \"paure\" della società veneziana' (https://www.treccani.it/enciclopedia/le-paure-della-societa-veneziana-le-calamita-le-sconfitte-i-nemici-esterni-ed-interni_(Storia-di-Venezia)/) — yalnız YIL 1577: «l'altro incendio del 20 dicembre 1577 in palazzo Ducale» · «segue a quello, meno rovinoso ma pur grave dell'11 maggio 1574» · «che devasta numerose sale e minaccia per un attimo di estendersi alla Zecca e alla Libreria» (üç parça alıntı).",
  ic_not:"Mac okuması: 1577 yangını TEYİTLİ (yıl); AY/GÜN sayfada YOK → '20 Aralık' okunmadı; atlas 20 Mayıs de doğrulanmadı; t değişmedi. ÇELİŞKİ (V9c; t DEĞİŞTİRİLMEDİ): atlas t=1577-05-20; Treccani 'Le paure' yangını 20 ARALIK 1577 diye tarihliyor, 11 Mayıs 1574 ise daha önceki (daha hafif) yangındır. Atlas gününün ay hatası/1574 yangınıyla karışma ihtimali var. Mac'te birebir teyit + ikinci kaynak (DBI 'Antonio da Ponte' arama listesinde, açılmadı) sonrası t'nin 1577-12-20'ye alınması önerilir (Değişmez 2 etkisi yok: kapsam ic). | [01.01.2027: kaynak alanından taşınan çalışma notu] Storia di Venezia, 'Le \"paure\" della società veneziana' (https://www.treccani.it/enciclopedia/le-paure-della-societa-veneziana-le-calamita-le-sconfitte-i-nemici-esterni-ed-interni_(Storia-di-Venezia)/) — KOORDİNATÖR OKUDU (Mac tarayıcısı, 9 Aralık 2026; SdV «Le paure della società veneziana…» birebir: «…quelli del 1569 in Arsenale e quello del 1577 in palazzo Ducale») — yalnız YIL 1577: «l'altro incendio del 20 dicembre 1577 in palazzo Ducale»" },

{ kimlik:"m-011716", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Dikkat: GÜN DOĞRULANMADI","toprak":false,  t:"1582-01-01", b:"1582 Correzione — Onlar Konseyi'nin yetkilerinin kısılması", tur:"reform", onem:5, dunya:1, kapsam:"ic", yer_id:"Venedik",
  etiket:["anayasa","reform","konu-islahat","konu-hukuk"],
  d:"Anayasal düzeltme, Onlar Konseyi'nin yanındaki \"zonta\"yı kaldırdı, konseyin dış siyasete müdahale imkânını elinden aldı ve onu asıl işlevine — ceza yargısına — geri döndürdü. Yetki Senato'ya kaydı; buna karşılık Devlet Engizisyoncuları güçlendi. Venedik anayasal tarihinde Serrata'dan sonraki en önemli ayardır.",
  kaynak:"Treccani, 'Le riforme' / 'Il corpo aristocratico': \"La correzione soppresse la 'zonta', tolse al Consiglio dei Dieci la possibilità di intervenire nella politica estera, e lo riportò alle sue funzioni originarie di organo della giustizia penale\"; Devlet Engizisyoncularının güç kazanması · gün doğrulanmadı" },

{ kimlik:"m-011767","toprak":false,  t:"1587-04-01", b:"Banco della Piazza di Rialto — devlet bankası", tur:"reform", onem:3, dunya:2, kapsam:"ic", yer_id:"Venedik",
  etiket:["ekonomi","reform","konu-ekonomi","konu-islahat"],
  d:"Özel bankaların ardarda batması üzerine cumhuriyet kendi kamu bankasını kurdu. Avrupa'da devlet güvenceli mevduat bankacılığının erken örneklerinden biridir.",
  kaynak:"Treccani, DBI 'CONTARINI, Tommaso' (https://www.treccani.it/enciclopedia/tommaso-contarini_(Dizionario-Biografico)/) «l'11 apr. 1587, quando, col \"Banco della piazza di Rialto\" nasce la prima banca pubblica a Venezia» · «28 dic. 1584, quando si deliberano l'istituzione del banco pubblico e l'abolizione dei privati» (parça alıntı); Storia di Venezia 'La finanza pubblica' (https://www.treccani.it/enciclopedia/la-finanza-pubblica_(Storia-di-Venezia)/) (özetten görüldü) «l'11 aprile 1587 approvava l'istituzione di un banco pubblico, che prese il nome di Banco della Piazza di Rialto». iki kaynakta da aynı (iki Treccani kaydı).",
  ic_not:"TEYİTLİ: 11 Nisan 1587 = Senato'nun banka kurma KARARI günü (MACAIR 9 Aralık Mac okuması); atlas 1 Nisan ay-başı damgası ile çelişki gerçek; t değişmedi, değişiklik önerisi 1587-04-11 (karar günü olarak beyanlı). ÇELİŞKİ (V9c; t DEĞİŞTİRİLMEDİ): atlas t=1587-04-01 (ay-başı damgası); kaynaklar 11 NİSAN 1587 (Senato onayı/banka doğuşu). Aradaki fark 10 gün; atlas 'yıl-ay' damgası gibi duruyor. Mac teyidi sonrası t'nin 1587-04-11'e alınması önerilir. | [01.01.2027: kaynak alanından taşınan çalışma notu] Treccani, DBI 'CONTARINI, Tommaso' (https://www.treccani.it/enciclopedia/tommaso-contarini_(Dizionario-Biografico)/) — KOORDİNATÖR OKUDU (Mac tarayıcısı, 9 Aralık 2026; sayfa metninden birebir; SdV «La finanza pubblica»: «Il senato, così, l'11 aprile 1587 approvava l'istituzione di un banco pubblico, che prese il nome di Banco della Piazza di Rialto» — 11 Nisan 1587 SENATO KARAR günüdür; DBI Contarini yalnız «1587»): «l'11 apr. 1587, quando, col \"Banco della piazza di Rialto\" nasce la prima banca pubblica a Venezia» ¦ «28 dic. 1584, quando si deliberano l'istituzione del banco pubblico e l'abolizione dei privati» (parça alıntı); Storia di Venezia 'La finanza pubblica' (https://www.treccani.it/enciclopedia/la-finanza-pubblica_(Storia-di-Venezia)/) — AJAN OKUDU (WebFetch özeti; Mac teyidi bekliyor): «l'11 aprile 1587 approvava l'istituzione di un banco pubblico, che prese il nome di Banco della Piazza di Rialto». ÇİFT TEYİT (iki Treccani kaydı; ikisi aynı kurumdan, tam bağımsızlık Mac'te sorgulanmalı)." },

{ kimlik:"m-011808","toprak":false,  t:"1591-01-01", b:"Rialto Köprüsü'nün taştan yapılması", tur:"kultur", onem:2, dunya:1, kapsam:"ic", yer_id:"Venedik",
  etiket:["kultur","ekonomi","imar","konu-ekonomi","konu-kultur","konu-imar","konu-ulastirma"],
  d:"Büyük Kanal'ın tek geçidi ahşaptan taşa çevrildi. Köprü, ticaretin kalbi olan Rialto pazarının kalıcılığının simgesi sayıldı.",
  kaynak:"Encyclopaedia Britannica 11. baskı (1911) «Venice», https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Venice (19.12.2026 okundu). Kaynağın verdiği: 1588-1591 (mevcut taş köprü Antonio da Ponte, yapım yılları) [yalnız yıl teyitli; gün teyitsiz]" },

{ kimlik:"m-012045","toprak":false,  t:"1606-04-17", b:"Aforoz krizi (Interdetto) — kilise karşısında devletin üstünlüğü", tur:"kriz", onem:5, dunya:2, kapsam:"ic", yer_id:"Venedik",
  etiket:["din","anayasa","diplomasi","konu-siyasi","konu-diplomasi","konu-din","konu-islahat","konu-hukuk"],
  d:"Papa V. Paulus, ruhbanı devlet mahkemesinde yargılayan cumhuriyeti aforoz etti. Venedik boyun eğmedi; Paolo Sarpi'nin savunmasıyla devletin dünyevî işlerde kiliseden bağımsızlığını savundu ve kriz Venedik lehine kapandı. Avrupa'da devlet-kilise tartışmasının dönüm noktalarından biridir.",
  kaynak:"Treccani Dizionario Biografico «Paolo Sarpi», https://www.treccani.it/enciclopedia/paolo-sarpi_(Dizionario-Biografico)/ · Encyclopaedia Britannica 11. baskı (1911) «Venice», https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Venice (19.12.2026 okundu). Kaynağın verdiği: Nisan 1606 (Interdetto ilanı; gün verilmiyor) [yalnız yıl ve ay teyitli; gün teyitsiz]", ic_not:"16.12 MAC OKUYUCU K5 [teyit]: Mac okuyucu (K5, E-13) BULUNDU, tek kaynak, çift teyit YOK: 17 Nisan 1606; \"nel concistoro del 17 apr. 1606\"; DBI Orazio Mattei, T orazio-mattei_(Dizionario-Biografico)/" },

{ kimlik:"m-012137","toprak":false,  odak_yer:["Fiume (Rijeka)","Gradisca d'Isonzo","Venedik"], t:"1615-01-01", b:"Uskok Savaşı — Avusturya ile Adriyatik çatışması", tur:"savas", onem:3, dunya:2, kapsam:"dis", yer_id:"",
  etiket:["askeri","konu-askeri"],
  d:"Adriyatik'te korsanlık yapan Uskoklar yüzünden Venedik ile Habsburg Avusturyası çatıştı. Savaş, cumhuriyetin Adriyatik'i \"kendi körfezi\" sayan iddiasını savunmak için verdiği son büyük mücadeledir.",
  kaynak:"Encyclopaedia Britannica 11. baskı (1911) «Uskoks», https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Uskoks · Treccani Enciclopedia Italiana «Venezia», https://www.treccani.it/enciclopedia/venezia_(Enciclopedia-Italiana)/ (19.12.2026 okundu). Kaynağın verdiği: 1615 (açık savaşın başlangıcı, EB «Uskoks»); EI Venezia «Gradisca savaşı» 1616-17 diyor [yalnız yıl teyitli; gün teyitsiz]", kapsam_genis:true, ic_not:"16.12 MAC OKUYUCU K5 [teyit]: Mac okuyucu (K5, E-14) BULUNDU, tek kaynak, çift teyit YOK: (yıl); 1615 (19 Aralık 1615 Venedik taarruzu); \"Il 19 dicembre 1615 i Veneziani piombarono\"; EI Uscocchi, T uscocchi_(Enciclopedia-Italiana)/ [yalnız yıl/kısmi teyitli; gün teyitsiz olabilir]" },

{ kimlik:"m-012167","toprak":false,  t:"1618-05-18", b:"\"İspanya tertibi\" — gerçekliği tartışmalı bir komplo", tur:"kriz", onem:3, dunya:1, kapsam:"ic", yer_id:"Venedik",
  etiket:["kriz","diplomasi","konu-siyasi","konu-diplomasi"],
  d:"Onlar Konseyi, İspanyol elçiliğinin cumhuriyeti devirmeyi planladığı gerekçesiyle toplu infazlar yaptırdı. Tertibin gerçekten var olup olmadığı bugün de tartışmalıdır; vaka, Venedik'in gizli yargı düzeninin hem gücünü hem gölgesini gösterir.",
  kaynak:"Treccani Enciclopedia Italiana «Venezia», https://www.treccani.it/enciclopedia/venezia_(Enciclopedia-Italiana)/ (19.12.2026 okundu). Kaynağın verdiği: 1619 (EI Venezia: Bedmar'ın Venedik'teki entrikası «1619»; gün yok, tertip/infaz ayrıca anlatılmıyor) [tarih çelişkili]", ic_not:"16.12 MAC OKUYUCU K5 [teyit]: Mac okuyucu (K5, E-15) KISMEN, tek kaynak, çift teyit YOK: 12-18 Mayıs 1618 arası olaylar; tek gün olarak 18 görülmedi; \"tra il 12 e il 18 maggio 1618\"; Storia di Venezia, T le-paure-della-societa-veneziana-le-calamita-le-sconfitte-i-nemici-esterni-ed-interni_(Storia-di-Venezia)/ [yalnız yıl/kısmi teyitli; gün teyitsiz olabilir] | [01.01.2027: kaynak alanından taşınan çalışma notu] Treccani Enciclopedia Italiana «Venezia», https://www.treccani.it/enciclopedia/venezia_(Enciclopedia-Italiana)/ (19.12.2026 okundu). Kaynağın verdiği: 1619 (EI Venezia: Bedmar'ın Venedik'teki entrikası «1619»; gün yok, tertip/infaz ayrıca anlatılmıyor) [tarih çelişkili; atlas günü değiştirilmedi, bkz. CELISKI-DEFTERI]" },

{ kimlik:"m-012269","toprak":false,  t:"1630-01-01", b:"Büyük veba", tur:"kriz", onem:5, dunya:2, kapsam:"ic", yer_id:"Venedik",
  etiket:["kriz","ekonomi","konu-siyasi","konu-ekonomi","afet","afet-salgin"],
  d:"1630-31 salgını şehir nüfusunun büyük bir bölümünü götürdü ve iş gücünü, denizciliği, imalatı birlikte vurdu. Salgın sonrası adanan Santa Maria della Salute kilisesi felaketin kalıcı anıtı oldu; ekonomik toparlanma bir daha eski düzeye ulaşmadı.",
  kaynak:"Encyclopaedia Britannica 11. baskı (1911) «Venice», https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Venice (19.12.2026 okundu). Kaynağın verdiği: 1630 (veba; Salute kilisesi vebanın dinmesi anısına) [yalnız yıl teyitli; gün teyitsiz]", ic_not:"16.12 MAC OKUYUCU K5 [teyit]: Mac okuyucu (K5, E-16) BULUNDU, tek kaynak, çift teyit YOK: (yıl); 1630-31; \"peste del 1630-31\"; EI Venezia, T venezia_(Enciclopedia-Italiana)/ [yalnız yıl/kısmi teyitli; gün teyitsiz olabilir]" },

// ══════════════════════════════════════════════════════════════════
// VI. GİRİT SAVAŞI VE MORA (1645-1699)
// ══════════════════════════════════════════════════════════════════

{ kimlik:"m-012462", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] künyedeki \"Girit (Kandiye) Savaşı başladı\" maddesinin (1645-01-01, mükerrer silmede kaldırıldı) olayı BUDUR","toprak":false,  t:"1645-06-23", b:"Girit Savaşı başladı — Osmanlı donanması Aya Todori önüne geldi", gun:"23 Haziran 1645 — donanmanın Aya Todori adası önüne gelişi (Menekşe 2021); adadaki iki kale iki günde alındı, karaya çıkış ertesi gün · bu madde eski 1645-08-22 maddesinin BÖLÜNMESİYLE doğdu", tur:"savas", onem:5, dunya:3, kapsam:"dis", yer_id:"Hanya",
  etiket:["askeri","konu-askeri"],
  d:"Malta seferi diye İstanbul'dan çıkan Osmanlı donanması Navarin'den ayrıldıktan sonra asıl hedefin Girit olduğunu açıkladı ve Hanya'nın kuzeybatısındaki Aya Todori adası önüne geldi; adadaki iki Venedik kalesi iki günde alındı. Yirmi dört yıl sürecek savaş, Venedik tarihinin en uzun ve en pahalı mücadelesi oldu.",
  kaynak:"Metin Menekşe, \"17. Yüzyılda Osmanlı Devleti’nde Makbul iken Maktul Olan Bir Devlet Adamı: Kaptan-ı Derya Silahdâr Yusuf Paşa (1604-1646)\", Stratejik ve Sosyal Araştırmalar Dergisi 5/3 (2021), DOI 10.30692/sisad.987261: \"Bundan sonra donanma, 23 Haziran günü, Hanya’nın kuzeybatısındaki Aya Todori Adası önüne gelmiş ve Girit sahiline çok yakın olan bu adadaki iki kale iki günde zapt edilmiştir\" — cümle donanmanın ada önüne gelişini tarihliyor · aynı makalede Kâtib Çelebi aktarımı: \"Rebî‘ülâhırın yirmi sekizinde (23 Haziran 1645) muhâsara etdiklerinde\" · Atlasın devlet kaydındaki \"Girit (Kandiye) Savaşı başladı\" maddesinin (1645-01-01, mükerrer silmede kaldırıldı) olayı BUDUR", "taraflar":["venedik", "girit-venedik"], "ic_not_ikiz":"IKIZ-BALKAN-HARITA-0101: devletler.js 1645-06-24 «Girit Savaşı başladı: Osmanlı kuvvetleri 24 Haziran 1645’te Hanya önünde siper kazdı, kale 22 Ağustos’ta teslim alındı.» (m-025689) kaydı bu maddeyle aynı olaydı, buraya birleştirildi. Birleşen kaydın kaynağı: S. Pekdoğan, «Girit Seferi’nin İlk Safhasına Işık Tutan Bir Kaynak: Pîrî Paşazâde Hüseyin ve Eseri Târih-i Feth-i Hanya», Akademik Tarih ve Araştırmalar Dergisi 12 (2025), 58-87 (https://dergipark.org.tr/tr/download/article-file/4619822): 24 Haziran · «Girit’in Fethine Işık Tutan Bir Eser: Tevârîh-i Cezîre-i Girid», Trakya Üniversitesi Sosyal Bilimler Dergisi 2019, 433-451 (https://dergipark.org.tr/tr/download/article-file/746097): 29 Cemâziyelâhir 1055 = 22 Ağustos 1645 · Enciclopedia Italiana «Creta»: çıkarma Haziran 1645 (okundu 31.12.2026)" },

{ kimlik:"m-012467", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Dikkat: GÜN DOĞRULANMADI ¦ Dikkat: TDV `hanya` slug'ı ÖLÜ (302, ölçüldü); mükerrer olarak kaldırıldı | KAYNAKNOT2: kaynak alanından çıkan: Dikkat: TDV `hanya` maddesi ÖLÜ (302, ölçüldü); mükerrer olarak kaldırıldı ¦ madde 1006'da BÖLÜNDÜ: \"savaşın başlaması\" kısmı 1645-06-23 maddesine geçti ¦ gün doğrulanmadı","toprak":true,  t:"1645-08-22", b:"Hanya'nın fethi — elli dört günlük kuşatmanın sonu", ic_not_ham_gun:"22 Ağustos 1645 — Hanya Kalesi'nin fethi (Menekşe 2021) · Dikkat: aynı makalede 19 Ağustos 1645 Venedik'in TESLİM TEKLİFİ günüdür (Adıyeke 2002 aktarımı) ve makalenin İngilizce özeti fethi yanlışlıkla \"August 19, 1645\" diye veriyor — makale kendi içinde uyumsuz, BEYAN", gun:"22 Ağustos 1645", tur:"savas", onem:5, dunya:3, kapsam:"dis", yer_id:"Hanya",
  etiket:["askeri","kusatma","konu-askeri"],
  d:"Osmanlı ordusu elli dört gün süren bir kuşatmadan sonra Hanya Kalesi'ni aldı; Yusuf Paşa \"Hanya Fâtihi\" unvanını kazandı.",
  kaynak:"TDV `girit` (gövdesi okundu): \"elli dört gün süren bir kuşatmadan sonra Hanya Kalesi'ni aldı\" (1055/1645) · TDV `venedik`: 1645-1669 dönemi · gün: Metin Menekşe, \"17. Yüzyılda Osmanlı Devleti’nde Makbul iken Maktul Olan Bir Devlet Adamı: Kaptan-ı Derya Silahdâr Yusuf Paşa (1604-1646)\", Stratejik ve Sosyal Araştırmalar Dergisi 5/3 (2021), DOI 10.30692/sisad.987261: \"22 Ağustos 1645 tarihinde Hanya Kalesi’ni fethederek “Hanya Fâtihi” unvanını almıştır.\" — cümle kalenin fethini tarihliyor", ic_not_kaynak:"daha önce künyede 1645-01-01 yazılıydı, kaynaksız (yıl hassasiyeti)" },

{ kimlik:"m-012473", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Dikkat: GÜN DOĞRULANMADI","toprak":false,  t:"1646-03-01", b:"Patrisyenliğin satışa çıkarılması — savaşın anayasal bedeli", tur:"reform", onem:5, dunya:1, kapsam:"ic", yer_id:"Venedik",
  etiket:["anayasa","ekonomi","konu-ekonomi","konu-islahat","konu-hukuk"],
  d:"Girit savaşının malî yükü altında cumhuriyet, Büyük Konsey'e kabul edilme hakkını 100.000 duka karşılığında satışa çıkardı. 1646 ile 1718 arasında yüz yirmiden fazla aile bu imkândan yararlandı; Altın Kitap toptan değil, vaka vaka açıldı. Serrata'nın üç buçuk asırlık kapalılığı bir savaş masrafı yüzünden delindi.",
  kaynak:"Treccani, 'Il corpo aristocratico' / 'La società veneziana': \"la Repubblica mise in vendita per 100.000 ducati il diritto di essere accolti in Maggior Consiglio, e fra il 1646 e il 1718 più di centoventi famiglie approfittarono\"; Şubat-Mart 1646 kararnamesi Senato'da kabul, Büyük Konsey'de reddedildi, Libro d'oro vaka vaka açıldı · gün doğrulanmadı" },

{ kimlik:"m-012502","toprak":false,  t:"1648-01-01", b:"Kandiye kuşatmasının başlaması", tur:"savas", onem:4, dunya:3, kapsam:"dis", yer_id:"Kandiye (Girit)",
  etiket:["askeri","kusatma","konu-askeri"],
  d:"Girit'in başkenti Kandiye kuşatıldı; kuşatma aralıklarla yirmi bir yıl sürecek ve Avrupa tarihinin en uzun kuşatması olarak anılacaktı. Şehri savunmak için bütün Katolik Avrupa'dan gönüllü geldi.",
  kaynak:"TDV `kandiye` madde CANLI", ic_not_kaynak:"depo `data/savaslar.js` (1648-05-01)",
  ic_not:"GÜN OKUNMADI (venedik-HK2, MACAIR 9 Aralık): t 1648-05-01 atlas günüdür; TDV «Kandiye» ve «Girit» maddelerinde kuşatma başlangıç günü YOK (Kandiye: «yaklaşık yirmi üç yıl süren abluka ve kuşatma»); kuşatma başlangıcı ~1645/46 anlatılır, 1648 kaynakta okunmadı. t değişmedi. · t 1648-05-01 → 1648-01-01: 1 Mayıs okunmuş kaynakta yok; yıl Treccani DBI «Villa, Ghiron Francesco». BALKAN-HARITA-0101 | [01.01.2027: kaynak alanından taşınan çalışma notu] TDV `kandiye` slug CANLI", "kesinlik":"yil", "gun":"1648", "taraflar":["venedik", "girit-venedik"], "ic_not_ikiz":"IKIZ-BALKAN-HARITA-0101: devletler.js 1648-01-01 «Kandiye kuşatması 1648'de başladı.» (m-025710) kaydı bu maddeyle aynı olaydı, buraya birleştirildi. Birleşen kaydın kaynağı: «VILLA, Ghiron Francesco», Dizionario Biografico degli Italiani (Treccani), https://www.treccani.it/enciclopedia/ghiron-francesco-villa_(Dizionario-Biografico)/: «all'assedio di Candia (1648-69)» (30.12.2026 okundu); yılı taşır. Treccani Dizionario di Storia kuşatmayı 1649'dan başlatır (çelişki defteri)" },

{ kimlik:"m-012580", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] depo `data/savaslar.js` (1656-06-26, kayıtta 'Çanakkale bozgunu' — Osmanlı bakışıyla adlandırılmış)","toprak":false,  t:"1656-06-26", b:"Çanakkale deniz zaferi — Boğaz'ın ablukası", tur:"savas", onem:4, dunya:3, kapsam:"dis", yer_id:"Çanakkale",
  etiket:["askeri","konu-askeri"],
  d:"Venedik donanması Çanakkale Boğazı'nın çıkışında Osmanlı donanmasını bozguna uğrattı ve Boğaz'ı kapattı. İstanbul'da yiyecek sıkıntısı baş gösterdi; abluka, Köprülü Mehmed Paşa'nın sadrazamlığa getirilmesinin doğrudan sebeplerinden biri sayılır.",
  kaynak:"atlasın savaş kaydı (1656-06-26)" },

{ kimlik:"m-012589", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] depo `data/savaslar.js` (1657-07-19, 'Çanakkale zaferi')","toprak":false,  t:"1657-07-19", b:"Çanakkale'de ablukanın kırılması", tur:"savas", onem:4, dunya:2, kapsam:"dis", yer_id:"Çanakkale",
  etiket:["askeri","konu-askeri"],
  d:"Köprülü Mehmed Paşa'nın donanması Boğaz ablukasını kırdı ve Venedik'in İstanbul'u tehdit etme imkânı sona erdi. Girit Savaşı'nda inisiyatif kalıcı olarak Osmanlı'ya geçti.",
  kaynak:"atlasın savaş kaydı (1657-07-19)" },

{ kimlik:"m-012720","toprak":true,  t:"1669-09-06", b:"Kandiye'nin teslimi — Girit'in kaybı", tur:"toprak-kayip", onem:5, dunya:3, kapsam:"dis", yer_id:"Kandiye (Girit)",
  etiket:["askeri","toprak-kayip","konu-askeri"],
  d:"İki buçuk yıl süren son kuşatma aşamasının ardından on sekiz maddelik bir teslim anlaşması imzalandı ve Kandiye Osmanlılara bırakıldı. Dört buçuk asırlık Girit hâkimiyeti sona erdi; Venedik'te bu, deniz imparatorluğunun bittiği tarih sayılır. Adada yalnız Suda, Spinalonga ve Granbosa kaleleri Venedik'te kaldı.",
  kaynak:"TDV `girit` (gövdesi okundu): \"9 Rebîülâhir 1080'de (6 Eylül 1669) imzalanan on sekiz maddelik bir teslim anlaşmasıyla\"; kuşatmanın \"iki buçuk yıl\" sürdüğü; Spinalonga ve Suda 1715'te, Granbosa 1692'de alındı" },

{ kimlik:"m-012847", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Dikkat: GÜN DOĞRULANMADI ¦ `dunya:3` — Habsburg kronolojisindeki aynı olayla birebir aynı","toprak":false,  t:"1684-03-05", b:"Kutsal İttifak'a katılma", tur:"ittifak", onem:4, dunya:4, kapsam:"dis", yer_id:"",
  etiket:["ittifak","diplomasi","konu-diplomasi"],
  d:"Viyana bozgunundan sonra kurulan ittifaka Venedik de girdi ve on beş yıl sürecek son büyük taarruzuna başladı. Girit'i kaybetmiş bir cumhuriyet için bu, kayıpları telafi etmenin son fırsatıydı.",
  kaynak:"gün doğrulanmadı · Habsburg kronolojisindeki aynı olayla birebir aynı", yer_kon:[48.3069,14.2858] },

{ kimlik:"m-012860", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Dikkat: GÜN DOĞRULANMADI","toprak":false,  t:"1685-06-01", b:"Mora seferinin başlaması — Morosini'nin taarruzu", tur:"savas", onem:4, dunya:2, kapsam:"dis", yer_id:"Koron",
  etiket:["askeri","toprak-kazanc","konu-askeri"],
  d:"Francesco Morosini kumandasındaki büyük donanma Mora'ya çıkarma yaptı ve iki yıl içinde bütün yarımadayı ele geçirdi. Venedik iki yüz yıl sonra ilk kez Osmanlı'dan toprak alıyordu; Morosini'ye \"Peloponnesiacus\" unvanı verildi.",
  kaynak:"TDV `mora` (gövdesi okundu): \"1095 (1684) ile 1097 (1686) yılları arasındaki savaşlar sırasında Francesco Morosini kumandasındaki büyük bir donanma Mora'ya çıkarma yaparak bütün yarımadayı ele geçirdi\" · gün doğrulanmadı" },

{ kimlik:"m-012902","toprak":true,  t:"1687-09-26", b:"Atina'nın alınması ve Parthenon'un patlaması", tur:"savas", onem:4, dunya:2, kapsam:"dis", yer_id:"Atina",
  etiket:["askeri","kultur","konu-askeri","konu-kultur"],
  d:"Morosini'nin ordusu Atina'yı kuşattı; Akropolis'te cephanelik olarak kullanılan Parthenon bir Venedik humbarasıyla infilak etti. Askerî olarak küçük, kültürel olarak kalıcı bir olaydır ve Mora seferinin en çok anılan sahnesidir.",
  kaynak:"TDV İslâm Ansiklopedisi, 'ATİNA' (https://islamansiklopedisi.org.tr/atina) (özetten görüldü) «21 Eylül 1687'de Francesco Morosini idaresindeki Venedikliler Atina'yı kuşattıklarında» (kuşatmanın BAŞLANGICI) · «caminin orta kısmının tamamen yıkılarak harap olduğu bilinmektedir» (patlama günü verilmiyor).",
  ic_not:"V9c: patlama/Atina'nın alınma günü (atlas 26 Eylül) TDV'de YOK: yalnız kuşatma başlangıcı 21 Eylül 1687. 26 Eylül iddiası DOĞRULANMADI; t değişmedi. Aranacak: Mommsen 1941 AJA 'The Venetians in Athens and the destruction of the Parthenon in 1687' (TDV kaynakçası; okunmadı). | [01.01.2027: kaynak alanından taşınan çalışma notu] TDV İslâm Ansiklopedisi, 'ATİNA' (https://islamansiklopedisi.org.tr/atina) — AJAN OKUDU (WebFetch özeti; Mac teyidi bekliyor): «21 Eylül 1687'de Francesco Morosini idaresindeki Venedikliler Atina'yı kuşattıklarında» (kuşatmanın BAŞLANGICI)" },

{ kimlik:"m-012924", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] depo `data/savaslar.js` (1688-10-20, 'Eğriboz savunması')","toprak":false,  t:"1688-10-20", b:"Eğriboz kuşatmasının başarısızlığı", tur:"savas", onem:4, dunya:2, kapsam:"dis", yer_id:"Eğriboz",
  etiket:["askeri","kusatma","konu-askeri"],
  d:"Morosini'nin Eğriboz'u geri alma girişimi savunma karşısında kırıldı ve ordu salgınla eridi. Venedik'in Ege'deki en değerli kaybını telafi etme umudu burada bitti.",
  kaynak:"atlasın savaş kaydı (1688-10-20)" },

{ kimlik:"m-012978", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Dikkat: gün DOĞRULANMADI","toprak":true,  t:"1692-01-01", b:"Granbosa Kalesi'nin kaybı", tur:"toprak-kayip", onem:2, dunya:1, kapsam:"dis", yer_id:"",
  etiket:["askeri","toprak-kayip","konu-askeri"],
  d:"Girit'in kuzeybatısındaki Granbosa Kalesi Osmanlılar tarafından alındı ve adada kalan üç Venedik mevziinden biri düştü.",
  kaynak:"TDV `girit` (gövdesi okundu): \"Granbosa Kalesi ise 1692 yılında ele geçirilmişti\" · gün doğrulanmadı", ic_not_kaynak:"depo `savaslar.js` (1692-01-01)", yer_kon:[35.6119,23.5814] },

{ kimlik:"m-012998","toprak":true,  t:"1694-09-21", b:"Sakız'ın alınması", tur:"toprak-kazanc", onem:3, dunya:1, kapsam:"dis", yer_id:"Sakız",
  etiket:["askeri","toprak-kazanc","konu-askeri"],
  d:"Venedik donanması Sakız adasını ele geçirdi ve Ege'de yeniden bir üs kazandı. Kazanç beş ay sürdü.",
  kaynak:"TDV İslâm Ansiklopedisi, «sakiz-adasi» (islamansiklopedisi.org.tr/sakiz-adasi)" },

{"kimlik":"m-013007","toprak":true,"t":"1695-02-22","b":"Sakız'ın geri kaybedilmesi","tur":"toprak-kayip","onem":3,"dunya":1,"kapsam":"dis","yer_id":"Sakız","etiket":["askeri","toprak-kayip","konu-askeri"],"d":"Osmanlı donanması adayı geri aldı ve Venedik çekilmek zorunda kaldı. Kaybın sorumluları Venedik'te yargılandı; cumhuriyetin komutanlarını hesaba çekme geleneğinin son örneklerindendir.","kaynak":"TDV İslâm Ansiklopedisi, 'SAKIZ ADASI' (https://islamansiklopedisi.org.tr/sakiz-adasi) «Osmanlı filosunun karşı harekâtı sonucu 22 Şubat 1695'te adaya asker çıkarıldı ve kale kolayca alındı»: «Ancak Osmanlı filosunun karşı harekâtı sonucu 22 Şubat 1695'te adaya asker çıkarıldı ve kale kolayca alındı.»","ic_not":"TEYİTLİ: 22 Şubat 1695 = asker çıkarma ve kalenin alınışı (MACAIR Mac okuması); atlas 9 Şubat ile çelişki gerçek; ikinci bağımsız kaynak yok → tek TDV; t değişmedi. ÇELİŞKİ (V9c; t DEĞİŞTİRİLMEDİ): atlas t=1695-02-09; TDV 22 Şubat 1695 (çıkarma ve kalenin alınışı). Fark 13 gün; 1695 Jülyen/Rumî-Gregoryen (10 gün) kayması tek başına açıklamaz. TDV 'AHMED II' maddesinde 21 Eylül 1695 geçen ayrı bir ifade var (Malta/Papalık gemileri; farklı olay, okunmadı). Mac'te ikinci bağımsız kaynakla hakemli karar gerekir; teyit çıkmazsa TDV günü esastır. | [01.01.2027: kaynak alanından taşınan çalışma notu] TDV İslâm Ansiklopedisi, 'SAKIZ ADASI' (https://islamansiklopedisi.org.tr/sakiz-adasi) — KOORDİNATÖR OKUDU (Mac tarayıcısı, 9 Aralık 2026; TDV «Sakız Adası», Ali Fuat Örenç, birebir): «Osmanlı filosunun karşı harekâtı sonucu 22 Şubat 1695'te adaya asker çıkarıldı ve kale kolayca alındı»: «Ancak Osmanlı filosunun karşı harekâtı sonucu 22 Şubat 1695'te adaya asker çıkarıldı ve kale kolayca alındı.»","ic_not_t":"Eski gün 1695-02-09. İkinci bağımsız kaynak bulundu: K. M. Setton, Venice, Austria, and the Turks in the Seventeenth Century (1991) (OKUNDU 30.12.2026): Venedikliler Sakız’ı 21 Şubat 1695 gecesi boşalttı; TDV çıkarma ve alınış için 22 Şubat der. Dilimle hizalandı. Koşu 1228’e yetişmedi; 1228’den sonraki ilk tam koşuda görünür · DENIZ-KOMSU-3012"},

{ kimlik:"m-013052","odak_yer":["Mora","Anabolu (Nauplion)"], "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] TDV `karlofca` slug CANLI ¦ `dunya:4` — Habsburg kronolojisiyle birebir aynı","toprak":true,  t:"1699-01-26", b:"Karlofça Antlaşması — Mora'nın Venedik'e bırakılması", tur:"toprak-kazanc", onem:5, dunya:4, kapsam:"dis", yer_id:"",
  etiket:["antlasma","toprak-kazanc","konu-askeri","konu-diplomasi"],
  d:"Antlaşmayla Mora yarımadası Venedik'te kaldı; cumhuriyet iki yüz yıl sonra ilk kez Osmanlı'dan toprak kazanarak bir savaştan çıktı. Bu kazanç Venedik'te büyük gurur kaynağı oldu ama yalnız on altı yıl sürdü.",
  kaynak:"TDV `karlofca` madde CANLI · Habsburg kronolojisiyle birebir aynı", ic_not_kaynak:"depo `data/savaslar.js` (1699-01-26)", yer_kon:[45.2019,19.9339] },

// ══════════════════════════════════════════════════════════════════
// VII. SON SAVAŞ VE CUMHURİYETİN SONU (1700-1797)
// ══════════════════════════════════════════════════════════════════

{ kimlik:"m-013232","toprak":false,  t:"1714-12-08", b:"Son Osmanlı-Venedik Savaşı'nın başlaması", tur:"savas", onem:4, dunya:2, kapsam:"dis", 
  etiket:["askeri","konu-askeri"],
  d:"Osmanlı Devleti Mora'yı geri almak için savaş ilan etti. Venedik bu savaşa yalnız girdi; Karlofça'nın kazancını koruyacak ne donanması ne müttefiki vardı.",
  kaynak:"TDV `venedik`: 1714-1718 son çatışma dönemi", ic_not_kaynak:"depo `data/savaslar.js` (savas_basi 1714-12-08)", yer_id:"İstanbul" },

{ kimlik:"m-013245", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Dikkat: GÜN DOĞRULANMADI (kaynak '1715 yazı' diyor)","toprak":true,  t:"1715-09-07", b:"Mora'nın kaybı — Damad Ali Paşa harekâtı", gun:"26 Haziran – 7 Eylül 1715 (ordunun Mora'ya girişinden son kalenin teslimine)", ic_not_gun:"İKİ ADAY (Sarıkaya & Göger 2018): 1715-06-26 = ordunun Mora'ya GİRİŞİ (fetihnâme: \"mâh-ı Cumâdelâhıra'nın yigirmi üçüncü günü … Mora Cezîresi içine dühûl eyleyüp\", dipnot \"23 Cumâdelâhır 1127 = 26 Haziran 1715\") · 1715-09-07 = son kalenin teslimi (\"Benefşe de 7 Eylül’de teslim oldu\"). SEÇİLEN 09-07, çünkü makale yeniden hâkimiyeti bu teslimden SONRAKİ cümleye bağlıyor: \"Böylece Mora’daki Osmanlı hâkimiyeti yeniden tesis edildi\" — maddenin olayı (geri alınış/kayıp) girişi değil TAMAMLANMAYI anlatır. 06-26 bu maddenin değil, seferin BAŞLANGICININ günüdür · eski t 1715-07-01 kaynaksızdı", tur:"toprak-kayip", onem:5, dunya:2, kapsam:"dis", yer_id:"Anabolu (Nauplion)",
  etiket:["askeri","toprak-kayip","konu-askeri"],
  d:"Damad Ali Paşa'nın harekâtıyla Osmanlılar bir yaz mevsiminde bütün yarımadayı geri aldı; aynı sefer sırasında Girit'te kalan Suda ve Spinalonga kaleleri de düştü. Karlofça'nın kazancı on altı yılda geri verilmiş oldu.",
  kaynak:"TDV `mora` (gövdesi okundu): \"Damad Ali Paşa'nın askerî harekâtı sonucu (1127/1715 yazı) Mora'ya geri geldiklerinde\" · TDV `girit`: \"Spinalonga ile Suda kaleleri ... 1127 (1715) yılında ... Mora seferi sırasında fethedildi\" · gün doğrulanmadı (kaynak '1715 yazı' diyor) · gün: Hüseyin Sarıkaya & Veysel Göger, \"Mora’nın Yeniden Fethine Dair Osmanlıların Hazırladıkları Fetihnâme (1715)\", Tarih Dergisi 67 (2018), DOI 10.26650/TurkJHist.2018.369193" },

{ kimlik:"m-013257", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] TDV `korfu` slug CANLI","toprak":false,  t:"1716-08-20", b:"Korfu savunması — son zafer", tur:"savas", onem:4, dunya:2, kapsam:"dis", yer_id:"Korfu",
  etiket:["askeri","kusatma","konu-askeri"],
  d:"Osmanlı kuşatması Korfu önünde kırıldı ve ada elde kaldı. Cumhuriyetin Osmanlı'ya karşı kazandığı son askerî başarıdır; Adriyatik kapısı 1797'ye kadar Venedik'te kaldı.",
  kaynak:"TDV `korfu` madde CANLI", ic_not_kaynak:"depo `data/savaslar.js` (1716-08-20)" },

{ kimlik:"m-013280","toprak":true,  t:"1718-07-21", b:"Pasarofça Antlaşması — Mora'nın 1715'te Osmanlı'ya geçişi fiilen korundu (Mora antlaşma metninde anılmaz)", tur:"antlasma", onem:5, dunya:3, kapsam:"dis", yer_id:"",
  etiket:["antlasma","toprak-kayip","konu-askeri","konu-diplomasi"],
  d:"21 Temmuz 1718'de imzalanan yirmi altı maddelik antlaşmayla Osmanlı, savaşta zaptettiği Çuha Adası'nı (Çuka/Kythira, Cerigo) Venedik'e iade etti; Ayamavra (Lefkada) da 1715'te geçtiği Osmanlı elinden Venedik'e terk edildi ve 1797'ye dek Venedik'te kaldı. Venedik ayrıca Korfu karşısındaki Butrinto sahil şehrini, İfrindos, Preveze ve Voniçe'yi aldı; karşılığında Bosna-Ragusa arasında serbest yol bırakılıp üç palanka Osmanlı sınırlarına katıldı. Mora antlaşma metninde anılmadı — 1715'te Osmanlı'ya geçmişti. Cumhuriyetin Osmanlı ile savaşları burada sona erdi.",
  kaynak:"TDV `pasarofca-antlasmasi` (gövdesi okundu): imza 22 Şâban 1130 / 21 Temmuz 1718; Çuka iadesi; Butrinto, İfrindos, Preveze, Voniçe · TDV `ayamavra`: \"1718'de Pasarofça Antlaşması ile ada Venedik'e terkedildi\" · Habsburg kronolojisiyle birebir aynı · d düzeltildi (eski metin 'Korfu bırakıldı' diyordu; TDV Korfu'dan söz etmiyor)", yer_kon:[44.62,21.19],
  ic_not:"BAŞLIK DÜZELTİLDİ (venedik-HK, MACAIR 9 ARALIK onayı; denetim/VENEDIK-HAKEM-1209.md §9): eski başlık «Mora'nın kesin kaybı» yanıltıcıydı — Mora fiilen 1715'te Osmanlı'ya geçti (m-013245, TDV `mora`), TDV Pasarofça metni Mora, Suda ve İşşimolanga'dan hiç söz etmez (Venedik bunları istemişti); antlaşma Mora'daki fiilî durumu değiştirmedi. 'Onaylandı' diye ayrıca yazılmadı: metin anmadığı için hukukî onay kaynakta okunmadı. Karlofça m-013052 doğru (Treccani Carlowitz). t ve kimlik değişmedi. | [01.01.2027: kaynak alanından taşınan çalışma notu] `dunya:3` — Habsburg kronolojisiyle birebir aynı" },

{ kimlik:"m-013293","toprak":false,  odak_yer:["Venedik"], t:"1720-01-01", b:"Silahlı tarafsızlık siyasetine geçiş", tur:"diplomasi", onem:4, dunya:1, kapsam:"dis", yer_id:"", kapsam_genis:true,
  etiket:["diplomasi","konu-diplomasi"],
  d:"Pasarofça'dan sonra cumhuriyet bütün Avrupa savaşlarının dışında kalmayı ilke edindi ve donanmasını yalnız Barbaresk korsanlara karşı kullandı. Bu tercih yetmiş yıl barış getirdi ama Venedik'i Avrupa siyasetinde giderek görünmez kıldı.",
  kaynak:"bulunamadı — gün doğrulanmadı (yıl damgası); 19.12.2026: EB1911, Treccani ve Hrvatska enciklopedija'da arandı, bulunamadı", ic_not:"16.12 MAC OKUYUCU K5 [teyit]: Mac okuyucu (K5, E-17) KISMEN, tek kaynak, çift teyit YOK: tarafsızlık siyaseti 1718 Pasarofça sonrasına bağlanıyor; 1720 yılı görülmedi; EI Venezia (aynı adres) [yalnız yıl/kısmi teyitli; gün teyitsiz olabilir] | [01.01.2027: kaynak alanından taşınan çalışma notu] bulunamadı — gün DOĞRULANMADI (yıl damgası); 19.12.2026: EB1911, Treccani ve Hrvatska enciklopedija'da arandı, bulunamadı" },

{ kimlik:"m-013664","toprak":false,  t:"1761-08-12", b:"Angelo Querini vakası — anayasal muhalefetin bastırılması", tur:"kriz", onem:3, dunya:1, kapsam:"ic", yer_id:"Venedik",
  etiket:["anayasa","kriz","konu-siyasi","konu-islahat","konu-hukuk"],
  d:"Devlet Engizisyoncularının yetkilerini sınırlamak isteyen patrisyen Angelo Querini tutuklandı ve reform tartışması bastırıldı. Cumhuriyetin son yüzyılında anayasal düzeltme girişimlerinin neden sonuçsuz kaldığının tipik örneğidir.",
  kaynak:"Dizionario Biografico degli Italiani, «Querini, Angelo», https://www.treccani.it/enciclopedia/angelo-querini_(Dizionario-Biografico)/: 12-13 Ağustos 1761 gecesi tutuklandı", ic_not:"17.12 P6: eski 1755-01-01 (kaynaksız) → 1761-08-12 (DBI; tek akademik kaynak, karşısında atlasın kaynaksız yılı; ikinci kaynak okunamadı). || 16.12 MAC OKUYUCU K5 [celiski]: Mac okuyucu (K5, E-18) FARKLI GÜN/YIL, tek kaynak, çift teyit YOK: (yıl); Querini'nin tutuklanması 12/13 Ağustos 1761; inquisitorlerle açık çatışma 1758 sonrası; 1755'te bir \"vaka\" görülmedi; \"nella notte tra il 12 e il 13 agosto 1761\"; DBI Angelo Querini, T angelo-querini_(Dizionario-Biografico)/ [yalnız yıl/kısmi teyitli; gün teyitsiz olabilir] ÖNERİ (uygulanmadı, karar KASA/Emre): atlas günü DEĞİŞTİRİLMEDİ (tek kaynak farkı → CELISKI-DEFTERI); ikinci bağımsız kaynak gelirse düzelt" },

{ kimlik:"m-014040","toprak":false,  t:"1784-05-01", b:"Angelo Emo'nun Kuzey Afrika seferi — donanmanın son harekâtı", tur:"savas", onem:3, dunya:1, kapsam:"dis", yer_id:"Tunus",
  etiket:["askeri","konu-askeri"],
  d:"Amiral Angelo Emo, Venedik ticaretine saldıran Tunus'a karşı bir bombardıman harekâtı yürüttü. Cumhuriyetin son ciddi deniz seferidir; Emo'nun ölümünden sonra donanma bir daha büyük bir harekât yapmadı.",
  kaynak:"Treccani, DBI 'EMO, Angelo' (https://www.treccani.it/enciclopedia/angelo-emo_res-b26e58d3-87ec-11dc-8e9d-0016357eee51_(Dizionario-Biografico)/) (özetten görüldü) «Il 6 marzo 1784 fu nominato capitano straordinario della flotta inviata contro Tunisi» · «il 5 ottobre attaccò Susa, nell'aprile 1785 ripeté l'assalto per tre notti consecutive» · «dal 15 al 17 agosto bombardò Sfax» (yıl cümlede yok; 1785 bağlamı).",
  ic_not:"V9c: atlas t=1784-05-01 (sefer başı) DOĞRULANMADI: DBI 6 Mart 1784 (görevlendirme), 5 Ekim 1784 (Susa), Ağustos 1785 (Sfax; 15-17). 'Tunus bombardımanı Haziran 1784' iddiası (DBI Carburi, arama özeti) okunmadı. t değişmedi; madde birden çok aşamayı kapsıyor. || 16.12 MAC OKUYUCU K5 [teyit]: Mac okuyucu (K5, E-19) KISMEN, tek kaynak, çift teyit YOK: (yıl doğru); 6 Mart 1784 komutan atandı, 5 Ekim Susa'ya saldırdı; 1 Mayıs görülmedi; \"Il 6 marzo 1784 fu nominato capitano straordinario\"; DBI Angelo Emo, T angelo-emo_res-b26e58d3-87ec-11dc-8e9d-0016357eee51_(Dizionario-Biografico)/ [yalnız yıl/kısmi teyitli; gün teyitsiz olabilir] | [01.01.2027: kaynak alanından taşınan çalışma notu] Treccani, DBI 'EMO, Angelo' (https://www.treccani.it/enciclopedia/angelo-emo_res-b26e58d3-87ec-11dc-8e9d-0016357eee51_(Dizionario-Biografico)/) — AJAN OKUDU (WebFetch özeti; Mac teyidi bekliyor): «Il 6 marzo 1784 fu nominato capitano straordinario della flotta inviata contro Tunisi»" },

{ kimlik:"m-014095","toprak":false,  t:"1789-03-09", b:"Ludovico Manin'in doge seçilmesi — son doge", tur:"hanedan", onem:3, dunya:1, kapsam:"ic", yer_id:"Venedik",
  etiket:["anayasa","konu-hanedan","konu-islahat","konu-hukuk"],
  d:"Cumhuriyetin yüz yirminci ve son dogesi seçildi. Sekiz yıl sonra cumhuriyetin feshine başkanlık edecekti.",
  kaynak:"Treccani, 'Manìn, Ludovico': cumhuriyetin Fransız silahlarıyla devrildiği anda (Mayıs 1797) doge olduğu · Dikkat: SEÇİM GÜNÜ doğrulanmadı",
  ic_not:"ÇELİŞKİ (MACAIR 9 Aralık 2026 kararı; t DEĞİŞMEDİ): atlas 1789-03-09; Treccani DBI «MANIN, Lodovico Giovanni» (cilt 69) «il 9 maggio 1789» (iki kez birebir okundu); ikinci bağımsız akademik kaynak bulunamadı (Storia di Venezia 'La fine...' tam metin: seçim günü yok) → hakem bekliyor. Karşı madde: kronoloji_venedik_son_yuzyil_1718_1797.js 1789-05-09. Renier ölümü 14 Şubat 1789 (DBI Renier)." },

{ kimlik:"m-014310","toprak":false,  t:"1797-04-20", b:"Lido olayı — Fransız gemisine ateş açılması", tur:"kriz", onem:4, dunya:1, kapsam:"dis", yer_id:"Venedik",
  etiket:["askeri","kriz","konu-askeri","konu-siyasi"],
  d:"Lido'nun ağzındaki bataryalar, girmesi yasak sulara giren bir Fransız savaş gemisine ateş açtı ve kaptanı öldürdü. Napolyon bunu savaş gerekçesi saydı; olay, üç hafta sonraki feshin doğrudan bahanesi oldu.",
  kaynak:"Storia di Venezia, 'La fine della repubblica aristocratica' (https://www.treccani.it/enciclopedia/la-fine-della-repubblica-aristocratica_(Storia-di-Venezia)/) (özetten görüldü) «il 20 aprile un inconsulto tentativo da parte di una piccola nave francese di entrare nel porto di Venezia» · «fu impedito da Domenico Pizzamano, il deputato al castello di S. Andrea, con un bombardamento e un arrembaggio» · «che lasciò alcuni morti sulla tolda, tra i quali il comandante della nave» (parça alıntı; 'affare Laugier'). Atlas günü 1797-04-20 ÖRTÜŞÜR.",
  ic_not:"V9c: gün 20 Nisan 1797 tek akademik kaynakta; ikinci bağımsız kaynak okunmadı. Kaynak 'Lido' demiyor: 'porto di Venezia', S. Andrea kalesi (Lido ağzında). Gemi adı (Libérateur d'Italie) bu sayfada geçmedi; başka Treccani sayfasının arama özetinden, dayanak sayılmadı. || 17.12 EMRELIC K5-KALAN [teyit]: İki kaynak 20 Nisan 1797'de uyumlu (Da Mosto: akşam; gemi Liberateur, komutan Laugier). Yazar adı arama sonucundan alındı, metinde ayrıca doğrulanmadı. [k2: A. Da Mosto, 'Domenico Pizzamano', Nuovo Archivio Veneto, 1912, https://archive.org/stream/nuovoarchiviovenetons23/nuovoarchiviovenetons23_djvu.txt] | [01.01.2027: kaynak alanından taşınan çalışma notu] Storia di Venezia, 'La fine della repubblica aristocratica' (https://www.treccani.it/enciclopedia/la-fine-della-repubblica-aristocratica_(Storia-di-Venezia)/) — AJAN OKUDU (WebFetch özeti; Mac teyidi bekliyor): «il 20 aprile un inconsulto tentativo da parte di una piccola nave francese di entrare nel porto di Venezia»" },

{ kimlik:"m-014312", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Dikkat: GÜN DOĞRULANMADI (kaynak 'Mayıs 1797' diyor)","toprak":true,  t:"1797-05-12", b:"Büyük Konsey'in kendini feshi — cumhuriyetin sonu", tur:"son", onem:5, dunya:3, kapsam:"ic", yer_id:"Venedik",
  etiket:["anayasa","askeri","konu-askeri","konu-siyasi","konu-islahat","konu-hukuk"],
  d:"Napolyon'un tehdidi altında Büyük Konsey son kez toplandı ve cumhuriyeti feshetme kararı aldı; son doge Ludovico Manin görevi bıraktı. Bin yıllık cumhuriyet bir muharebe verilmeden sona erdi — Venedik belleğinde bu en ağır utanç anıdır.",
  kaynak:"Treccani, 'Manìn, Ludovico': Manin, cumhuriyetin Fransız silahlarıyla devrildiği anda (Mayıs 1797) dogeydi; \"Il doge abbandonò il potere con dignitosa fermezza\" · gün doğrulanmadı (kaynak 'Mayıs 1797' diyor)" },

{ kimlik:"m-014325", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] `dunya:4` — Habsburg dosyasında bu gün YOK; değer ötekiler için REFERANSTIR","toprak":true,  t:"1797-10-17", b:"Campoformio Antlaşması — Venedik'in Avusturya'ya verilmesi", tur:"son", onem:5, dunya:4, kapsam:"dis", yer_id:"",
  etiket:["antlasma","toprak-kayip","diplomasi","konu-askeri","konu-siyasi","konu-diplomasi"],
  d:"Napolyon, Venedik'i ve topraklarını Avusturya'ya bıraktı; bağımsızlık kesin olarak sona erdi ve şehir sonradan Lombardo-Veneto'nun parçası oldu. Venedik'in bir pazarlık kozu olarak devredilmesi, İtalyan tarihyazımında bağımsızlık kaybının simgesi sayılır.",
  kaynak:"Treccani, 'Manìn, Ludovico': \"Con il trattato di Campoformio (1797) Venezia fu ceduta da Napoleone all'Austria e, perduta l'indipendenza, entrò a far parte del Lombardo-Veneto\" · Habsburg dosyasında bu gün YOK; değer ötekiler için REFERANSTIR", yer_kon:[46.0167,13.1667] },

];
