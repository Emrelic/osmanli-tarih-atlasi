// -*- coding: utf-8 -*-
// KRONOLOJI_ORTA_ASYA — Altın Orda ardılı hanlıklar, Kazak Hanlığı, Tarım
// havzası hanlıkları, Oyrat/Cungar ve Türkmen boyları (1281-1923)
// ---------------------------------------------------------------------------
// 22 Ağustos 2026, oturumlar/KRONOLOJI-SARTNAME.md şemasına göre yazıldı.
// `onem:` bu dosyanın konusu (ilgili Orta Asya kimliği) için ağırlık;
// `dunya:` olayın KENDİSİNE ait, HER dosyada AYNI olması gereken 1-5 puan.
//
// 🔴 KAPSAM KARARI — bu dosya DOKUZ kimliği kapsıyor. Koordinatörün verdiği
// beş künyeden ÜÇÜNÜN gerçek `id:`si başkaydı; ölçüldü ve düzeltildi (M-1071):
//   kazan (1437-1552) · astarhan (1466-1556) · nogay (1440-1783) ·
//   sibir-hanligi (1430-1598) · kazak-hanligi (1465-1847) ·
//   cungar (1634-1758) · yarkent-hanligi (1514-1705) ·
//   mogulistan (1347-1680) · yakub-beg (1865-1878) · turkmen (1600-1884)
//   ⚠️ "kasgar" diye bir künye YOKTUR — koordinatörün o adla kastettiği
//      coğrafya mogulistan + yarkent-hanligi + yakub-beg üçlüsüdür.
//   ⚠️ "kirgiz" künyesi de YOKTUR; devletler.js'in 431 künyesinin hiçbirinde
//      geçmiyor. Kırgızlarla ilgili tarihli olaylar ayrı bir kimliğe
//      bağlanmadan, geçtikleri coğrafyanın maddesi içinde yazıldı.
//   ⚠️ "kasim" (Kasım Hanlığı, 1452-1681) BİLEREK DIŞARIDA — koordinatörün
//      listesinde yok, kendi başıma kapsam genişletmedim. Kronolojisi hâlâ
//      boş; koordinatöre bildirildi (M-1071 §3).
//
// 🔴 TEKRARLAMA YASAĞI — ÖLÇÜLDÜ, sonra yazıldı.
// 30 kronoloji dosyası (3248 madde) node ile yüklenip tarandı. Aşağıdaki
// çapa olaylar BAŞKA dosyalarda ZATEN var ve bu dosyada TEKRARLANMADI:
//   1437 Kazan'ın ayrılışı · 1466 Astarhan'ın ayrılışı · 1502 Büyük Orda'nın
//   sonu · 1521 Sâhib Giray'ın Kazan tahtı · 1549 ve 1556 Astarhan ·
//   1552 Kazan'ın fethi · 1569 Don-Volga seferi · 1581 Yermak'ın seferi ·
//   1449 Tumu · 1755 Qianlong'un Cungar seferleri · 1759 Altışehir ·
//   1878 Zuo Zongtang'ın yeniden fethi.
//   ⇒ altinorda · kirim · rusya · cin · ozbek dosyalarındalar. Bu dosya
//   onların ARASINI dolduruyor: hanlıkların KENDİ iç tarihini.
//
// 🔴 ÖLÇÜLMÜŞ ÇELİŞKİ — BENİM DOSYAMDA DEĞİL, ama bildiriyorum (§3.2):
//   1552 Kazan fethi   kronoloji_rusya.js dunya:3  ·  kronoloji_kirim.js dunya:4
//   1556 Astarhan ilhakı  kronoloji_rusya.js dunya:3 · kronoloji_kirim.js dunya:4
//   Aynı olay iki dosyada iki farklı `dunya` taşıyor; şartname bunu KUSUR
//   sayıyor. Bu dosyadaki komşu maddeler dunya:4 çizgisine göre puanlandı.
//   Ayrıca 1552 fethinin GÜNÜ de çelişiyor: rusya.js 1552-10-02, TDV
//   (kazan-hanligi) 15 Ekim 1552. Düzeltme benim yetkimde değil — koordinatör.
//
// KAYNAK DİSİPLİNİ (KRONOLOJI-SARTNAME.md §4 / CLAUDE.md §4):
//   Bu turda HTTP kodu VE GÖVDESİ OKUNARAK doğrulanan TDV slugları (2026-08-22):
//     kazan-hanligi · astarhan-hanligi · nogaylar · sibir-hanligi · kucum-han ·
//     kazaklar · kazakistan · kasgar · yakub-beg · kalmuklar · kirgizlar ·
//     turkmenler · kasim-hanligi
//   🔴 ÖLÜ / TUZAK ÇIKANLAR (ölçüm sonucu, gizlenmiyor):
//     ejderhan-hanligi → HTTP 200 ama madde DEĞİL, "bk. ASTARHAN HANLIĞI"
//        yönlendirme kabuğu. ⚠️ data/devletler.js `astarhan` künyesi
//        `kaynak:"ejderhan-hanligi"` diyor — yani kaynak alanı bir maddeye
//        değil bir yönlendirmeye işaret ediyor. Gerçek madde astarhan-hanligi.
//     dogu-turkistan → aynı sınıf, yönlendirme kabuğu.
//     cungarlar · yarkent · altisehir · mangit · astarhan · hive · altin-orda ·
//     ebul-hayr-han · abulhayr · kokand · turkistan--sehir · tasken · ozbek-hani
//        → 302, madde YOK.
//   ⇒ Cungar/Kalmuk için TDV'nin müstakil maddesi `kalmuklar`dır; Cungar
//     Hanlığı orada "Doğu Kalmukları" başlığı altında anlatılıyor.
//
// 🔴 TANECİKLİK BOŞLUĞU (CLAUDE.md §4) — açıkça yazıyorum:
//   TDV bu coğrafyayı KAPSIYOR ama bazı taneciklerde SUSUYOR. Kazak
//   Hanlığı'nın han han listesi `kazaklar` maddesinde YOK, `kazakistan`
//   maddesinin TARİH bölümünde VAR — dar madde tutmayınca kapsayıcı madde
//   denendi ve tuttu (§4 "dar slug tutmazsa genel maddeyi dene").
//   Cungar hanlarının saltanat yılları yalnız `kalmuklar` maddesinde,
//   Türkmen boy tarihi yalnız `turkmenler` maddesinde bulunabildi.
//
// KAPSAM ic/dis — kimliğin kendi iç meselesi (taht, boy kavgası, hukuk,
// edebiyat, göç) → "ic". Yabancı bir güçle ilişki (sefer, işgal, antlaşma,
// ilhak, elçilik) → "dis".
//
// yer_id — `data/yerlesimler*.js`teki adla BİREBİR eşleşen, bu dosya için
// girdi.yukle() ile DOĞRULANMIŞ küme: Kazan · Sviyajsk · Bulgar (Bolgar) ·
// Kasimov · Suzdal · Nijniy Novgorod · Hlınov (Vyatka) · Ufa · Samara ·
// Saratov · Tsaritsyn · Astrahan · Saray (Selitrennoye) · Guryev (Atyrau) ·
// Mangışlak · Emba (Cem) · Uralsk (Yayık) · Orenburg · Orsk · Kuban Nogay
// bozkırı · Rın kumulları (Volga-Yayık arası) · Kalmuk bozkırı ·
// Stavropol–Kuma bozkırı · Bozkır (Deşt-i Kıpçak) · Kazak bozkırı (Turgay) ·
// Kazak bozkırı (Sarısu) · Kazak bozkırı (İşim) · Tobolsk (İsker) ·
// Tümen (Çimgi-Tura) · Kızıl-Tura · Abalak · Tara · Berezov · Surgut ·
// Mangazeya · Omsk · Baraba bozkırı · Semipalatinsk · Ust-Kamenogorsk ·
// Türkistan (Yesi) · Taşkent · Çimkent · Almatı (Vernıy) · Hokand · Oş ·
// Semerkant · Buhara · Hîve · Köhne Ürgenç (Gürgenç) · Merv (Mari) ·
// Serahs · Aşkabad · Nesâ · Kızılarvat · Krasnovodsk (Türkmenbaşı) ·
// Karakum · Esterâbâd (Gürgân) · Kaşgar · Yarkent (Şaçe) · Hotan ·
// Kuça (Kuqa) · Turfan · Hâmi (Kumul) · Ürümçi (Dihua) · Gulca (Yining) ·
// Cungarya havzası · Zaysan · Çöçek (Tarbagatay) · Altay (Şara Sume) ·
// Kobdo (Hovd) · Lhasa · Perm.
//
// 🔴 YERLEŞİM KAYDI OLMAYAN YERLER — bu maddeler `yer_id:""` bırakıldı,
// UYDURULMADI (şartname §3.1). Koordinatöre sayıyla bildirildi:
//   Göktepe (1879/1881) · Saraycık (Nogay başkenti) · Akmescid-Kızılorda
//   (1853) · Sığnak · Otrar · Sayram · Suzak · Kökçetav · Akmola · Irgız ·
//   Balkaş · Isık Göl · Pişpek (Bişkek) · Evliyaata (Taraz) · Aksu · Talas.
//   ⚠️ TUZAK: `Akmescid` adında bir nokta VAR ama KIRIM'daki Akmescid'dir
//   (44,95°K / 34,10°D) — Kızılorda'nın 2900 km batısı. Kullanılmadı.
//
window.KRONOLOJI_ORTA_ASYA = [

// === A) KAZAN HANLIĞI (1437-1556) ==========================================
// TDV kazan-hanligi: "Hanlığın hüküm sürdüğü 115 yıl içinde on dokuz defa han
// değişmiş, on beş han tahta çıkmıştır." Bu dosya o on dokuz değişimin
// kaynağın tarihlediklerini yazıyor.


{"kimlik":"m-009557","toprak":false,"taraflar":["kazan"],"t":"1439-01-01","b":"Uluğ Muhammed'in ilk Moskova seferi netice vermedi","tur":"savas","onem":3,"dunya":1,"kapsam":"dis","etiket":["askeri","savas","konu-askeri"],"yer_id":"Kazan","d":"Kazan merkezli olarak Moskova Knezliği'ne karşı mücadeleyi sürdüren Uluğ Muhammed Han'ın 1439'da düzenlediği ilk sefer sonuç vermedi. Han, Altın Orda'yı yeniden canlandırma hedefiyle Moskova'nın etrafında toplanan Slav beylerinin kendisini hükümdar tanımasını istiyordu; bu hedef beş yıl sonraki ikinci seferin gerekçesi oldu.","kaynak":"kazan-hanligi (TDV)","odak_yer":["Moskova"],"kesinlik":"yil"},

{ kimlik:"m-009625","toprak":false,  taraflar:["kazan"], t:"1445-07-07", b:"Suzdal Savaşı — Büyük Knez II. Vasili esir düştü", tur:"savas", onem:5, dunya:3, kapsam:"dis",
  etiket:["askeri","savas","toprak-kazanc","konu-askeri"],
  yer_id:"Suzdal",
  d:"1444 sonbaharında açılan ikinci Moskova seferi 7 Temmuz 1445'te Suzdal civarındaki meydan savaşıyla sonuçlandı: Ruslar yeniden yenildi, Büyük Knez Vasili ve kardeşi Mihail esir düştü. Vasili, o çağ için çok büyük bir yekûn tutan 200.000 ruble fidye ödemek zorunda kaldı. Kazan Hanlığı bu tarihten itibaren bağımsız bir devlet statüsüne kavuşmuş sayılır.",
  kaynak:"kazan-hanligi (TDV — '7 Temmuz 1445’te Kazan kuvvetleriyle Moskova ordusu arasında Suzdal şehri civarında vuku bulan meydan savaşında Ruslar yeniden mağlûp oldular')", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [teyit]: Çift teyit: TDV Kazan Hanlığı (7 Temmuz 1445, Suzdal civarında meydan savaşı; Vasili ve kardeşi Mihail esir) + Konak 2012 (Hudyakov'dan aktarım: '1445'te ... 7 Temmuz'da Suzdal yakınındaki Spaso-Yemtimyev surları önünde' savaş, Rus ordusu kılıçtan geçirildi, büyük knez esir; 200 bin ruble fidye). Gün ve fidye iki kaynakta aynı. Konvansiyon: konvansiyon: 1582 öncesi, kaynaktaki gün olduğu gibi (Jülyen) yazılır. Not: Konak ikinci ayrı kaynak değil Rus tarih yazımından (Hudyakov) aktarır; yine de TDV'den bağımsız bir akademik zincirdir. k1 (TDV) kayıttaki alıntı/atıfla okundu, bu oturumda TDV'ye curl 403 verdiği için yeniden çekilmedi. [k2: Konak, İsmet, 'Moskova Knezliği'nin Bağımsızlığa Geçişinde Türk-Moğol Dünyasının Rolü', Türkiyat Mecmuası 22 (Bahar 2012), s. 115-120 (Hudyakov, Kurat 1954 s.227 ve Yakubovskiy'ye dayanır); https://dergipark.org.tr/en/download/article-file/173052]" },

{"kimlik":"m-009626","toprak":false,"taraflar":["kazan"],"t":"1445-08-01","b":"Kāsım Hanlığı'nın kurulmasına Moskova rıza gösterdi","tur":"kurulus","onem":3,"dunya":2,"kapsam":"dis","etiket":["siyaset","antlasma","hanedan","konu-siyasi","konu-diplomasi","konu-hanedan"],"yer_id":"Kasimov","d":"Suzdal yenilgisinin şartlarından biri, Uluğ Muhammed'in oğlu Kāsım'a Oka nehri üzerinde Mişerler'le meskûn Hankirman (Kasımov) şehrinin merkez yapılarak bir hanlık kurulmasına izin verilmesiydi. Hanlık 1450’lerin başında kuruldu; böylece Moskova'nın hemen yanı başında Cengiz soyundan bir hanlık doğdu. Kāsım Hanlığı yirmi yıl sonra Kazan'ın en tehlikeli rakibine dönüşecekti.","kaynak":"kazan-hanligi (TDV)","ic_not_kaynak":"künye: data/devletler.js kasim (1452-1681)","ic_not":"16.12 YENİ-DÜNYALAR DENETİMİ [teyit]: Çift teyit (yıl): TDV + Konak 2012 (Suzdal anlaşmasından sonra Vasili, Ulu Muhammed'in oğlu Kâsım'a Oka çevresinde toprak vermeyi taahhüt etti; Meşçera bölgesinde Kâsım Hanlığı ortaya çıktı). Ağustos (ay) bilgisini Konak vermiyor, 'okunmadı'; kayıt 1445-08-01 ay hassasiyetinde tutulabilir ama ayın 1'i kesin gün değildir. Uyarı: devletler.js künyesi 1452 diyor, kronoloji maddesi 1445; fark künyenin 'fiilî bağımsız hanlık' ile 'kuruluş izni' ayrımından olabilir, künyeye dokunmadım. [k2: Konak, İsmet, 'Moskova Knezliği'nin Bağımsızlığa Geçişinde Türk-Moğol Dünyasının Rolü', Türkiyat Mecmuası 22 (Bahar 2012), s. 115-120 (Hudyakov, Kurat 1954 s.227 ve Yakubovskiy'ye dayanır); https://dergipark.org.tr/en/download/article-file/173052] ÖNERİ (uygulanmadı, karar KASA/Emre): Yıl 1445 teyitli; ay (Ağustos) teyitsiz. Künye 1452 ile 1445 arasındaki 7 yıl fark için sınıflandırma gerekir (ardıl yapı mı, künye genişlemesi mi).","kesinlik":"yil","ic_not_gezi":"kuruluş ve harita değişimi m-009701’de (1452; TDV 1445[?] / 1452-1456) · KIRIM-3112 (30.12.2026)"},

{ kimlik:"m-009627", taraflar:["kazan"], t:"1445-09-01", b:"Mahmud (Mahmutek) tahta çıktı — hanlığın kuruluş süreci tamamlandı", tur:"hukumdar", onem:4, dunya:2, kapsam:"ic",
  etiket:["hanedan","hukumdar","kurulus","konu-siyasi","konu-hanedan"],
  yer_id:"Kazan",
  d:"Uluğ Muhammed'in vefatının ardından Belev ve Suzdal savaşlarında kahramanlık gösteren büyük oğlu Mahmud tahta geçti; Rus kaynaklarında Mahmutek diye anılır. Kazan Hanlığı'nın kuruluşunu 1437 yerine bu tarihe koyan ikinci bir tarihyazımı görüşü vardır. Mahmud'un on yedi yıllık devri, hanlığın barış içinde geçen tek uzun dönemidir.",
  kaynak:"kazan-hanligi (TDV)", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [celiski]: Kısmî çelişki: Konak 2012 (s. 117), 1445 anlaşmasından sonra Moskova'dan gelecek ganimetler yüzünden Ulu Muhammed'in büyük oğlu Mahmudek'in 'babasını bu zenginliklerden alıkoyarak öldürdüğünü' ve kardeşler Kâsım ile Yakub'un bu yüzden kaçtığını yazıyor; atlas metni 'vefatının ardından Mahmud tahta geçti' diyor (ölüm biçimi nötr). Atlas 1445-09-01 'ay' hassasiyeti Konak'ta yok: 'okunmadı'. 1445 yılı iki kaynakta uyuşuyor. [k2: Konak, İsmet, 'Moskova Knezliği'nin Bağımsızlığa Geçişinde Türk-Moğol Dünyasının Rolü', Türkiyat Mecmuası 22 (Bahar 2012), s. 115-120 (Hudyakov, Kurat 1954 s.227 ve Yakubovskiy'ye dayanır); https://dergipark.org.tr/en/download/article-file/173052] ÖNERİ (uygulanmadı, karar KASA/Emre): b'de 'vefatının ardından' yerine kaynakların çelişkisi (TDV doğal ölüm/Konak ve Rus yıllıkları: oğlu tarafından öldürülme) ic_not'ta beyan edilmeli; ay teyitsiz." },

{ kimlik:"m-009842","toprak":false,  taraflar:["kazan"], t:"1462-01-01", b:"Halil Han tahta çıktı", tur:"hukumdar", onem:2, dunya:1, kapsam:"ic",
  etiket:["hanedan","hukumdar","konu-hanedan"],
  yer_id:"Kazan",
  d:"Mahmud Han'ın ölümü üzerine yerine oğlu Halil geçti. Saltanatı beş yıl sürdü ve 1467'de kardeşi İbrâhim tarafından tahttan indirildi. Bu indirme, hanlığın sonuna kadar sürecek taht kavgalarının başlangıcıdır.",
  kaynak:"kazan-hanligi (TDV)" },

{"kimlik":"m-009898","toprak":false,"taraflar":["kazan"],"t":"1467-01-01","b":"İbrâhim Han kardeşini indirdi — Kazan'da taht kavgaları başladı","tur":"hukumdar","onem":3,"dunya":1,"kapsam":"ic","etiket":["hanedan","hukumdar","kriz","konu-siyasi","konu-hanedan"],"yer_id":"Kazan","d":"İbrâhim'in kardeşi Halil'i tahttan indirmesiyle Kazan Hanlığı'nda taht kavgaları başladı. Muhalif grup, Kāsım Hanlığı'nın kurucusu ve İbrâhim'in üvey babası olan Kāsım'ın adaylığını öne sürdü. Kaynak, hanlığın 115 yılda on dokuz han değişimi yaşadığını ve bunun devletin felâketini hızlandıran iki sebepten biri olduğunu kaydeder.","kaynak":"kazan-hanligi (TDV)","ic_not_birlesim":"KIRIM-3112 (30.12.2026), aynı olayın ikiz maddeleri birleştirildi; silinen: m-024666 1467-01-01 «İbrâhim, Halil'i tahttan indirerek Kazan hanı olur (1467-1478).» (devletler.js); kaynağı: https://islamansiklopedisi.org.tr/kazan-hanligi (TDV, Kazan Hanlığı)"},

{"kimlik":"m-009901","toprak":false,"taraflar":["kazan"],"t":"1467-10-01","b":"Kāsım'ın ve III. İvan'ın Kazan hücumu püskürtüldü","tur":"savas","onem":3,"dunya":2,"kapsam":"dis","etiket":["askeri","savas","hanedan","konu-askeri","konu-hanedan"],"yer_id":"Kazan","d":"Kazan tahtına geçmeyi planlayan Kāsım, dağınık Rus knezliklerini Moskova etrafında toplayan III. İvan'dan yardım istedi; İvan bu isteği memnuniyetle karşıladı. Ekim 1467'de Kāsım'ın kuvvetleri ile Rus birlikleri Kazan'a hücum ettiyse de geri püskürtüldü. Bu müdahale, iki hanlığı birbirine düşman etti ve Kazan'ın Rus merkezine yakın güçlü dayanağını kaybetmesine yol açtı.","kaynak":"kazan-hanligi (TDV)","ic_not_birlesim":"KIRIM-3112 (30.12.2026), aynı olayın ikiz maddeleri birleştirildi; silinen: m-024667 1467-01-01 «Ekim 1467'de Kâsım'ın ve III. İvan'ın gönderdiği kuvvetler Kazan'a saldırır ve geri püskürtülür.» (devletler.js); kaynağı: https://islamansiklopedisi.org.tr/kazan-hanligi (TDV, Kazan Hanlığı)"},

{ kimlik:"m-009913","toprak":false,  taraflar:["kazan"], t:"1468-01-01", b:"Nijniy Novgorod bozgunu — İbrâhim Rus baskınını ağır yenilgiyle cevapladı", tur:"savas", onem:3, dunya:1, kapsam:"dis",
  etiket:["askeri","savas","konu-askeri"],
  yer_id:"Nijniy Novgorod",
  d:"Rus kuvvetleri, İbrâhim'in Kazan'da bulunmadığı bir sırada âni bir baskın düzenledi. Kuvvetlerini toplayan İbrâhim, Nijni Novgorod'a çekilen Rusları ağır bir yenilgiye uğrattı ve çok sayıda esirle Kazan'a döndü. Ancak III. İvan'ın karşı yürüyüşü üzerine esirleri serbest bırakıp barış istemek zorunda kaldı; bu döngü İbrâhim'in ölümüne kadar sürdü.",
  kaynak:"kazan-hanligi (TDV)" },

{"kimlik":"m-010166","toprak":true,"taraflar":["kazan","moskova"],"t":"1487-07-09","b":"Kazan ilk defa Rus işgaline uğradı — başşehir düştü","tur":"isgal","onem":5,"dunya":3,"kapsam":"dis","etiket":["askeri","isgal","toprak-kayip","konu-askeri"],"yer_id":"Kazan","d":"9 Temmuz 1487'de başşehir Kazan Ruslar tarafından ilk defa işgal edildi. Moskova hanlığı tamamen ortadan kaldıracak güçte olmadığı ya da onu Kāsım Hanlığı gibi tâbi bir devlet olarak tutmayı tercih ettiği için III. İvan, Kazan tahtına Muhammed Emin'i çıkardı. Kazan Hanlığı'nın altmış beş yıl sürecek Moskova nüfuzu devri bu tarihte başlar.","kaynak":"kazan-hanligi (TDV)","ic_not":"16.12 YENİ-DÜNYALAR DENETİMİ [teyit]: çift teyit: TDV + Kurat (DTCF Dergisi) 9 Temmuz 1487'de Rus birliklerinin Kazan'a girdiğini aynı günle veriyor. Konvansiyon: 1582-10-15 öncesi, kaynak günü yazılır (Jülyen olası, çevrilmedi). TDV'nin ek maddesi m-010167 (10 Temmuz han seçme hakkı) bu iki kaynakta ayrıca okunmadı. [k2: Akdes Nimet Kurat, 'Kazan Hanlığı (1437-1556)', Ankara Üniversitesi DTCF Dergisi, s.~230-239 https://dergipark.org.tr/tr/download/article-file/2152582 ('9 Temmuz 1487 tarihinde Kazan'a rus kıt'aları girdi')]","ic_not_birlesim":"KIRIM-3112 (30.12.2026), aynı olayın ikiz maddeleri birleştirildi; silinen: m-024798 1487-07-09 «III. İvan'ın seferi sonucu Moskova yanlısı bir han tahta çıkarıldı, hanlık fiilen vasal oldu» (devletler.js); kaynağı: TDV İslâm Ansiklopedisi, «Kazan Hanlığı»: Kazan «9 Temmuz 1487 tarihinde» Ruslar'ın eline geçti (WebFetch özeti; ÇELİŞKİ-1113 ALTIN-ORDA: atlas yıl yer tutucusu 1487-01-01 → TDV günü; ikinci akademik kaynak OKUNMADI) | m-038640 1487-01-01 «Kazan Hanlığı Moskova'nın vasalı yapıldı» (kronoloji_rusya_knez.js); metni: «III. İvan'ın ordusu Kazan'ı kuşatıp Muhammed Emin'in yerine Moskova'ya bağlı Ali Han'ı oturttu; Kazan sonraki yarım yüzyıl Moskova'nın nüfuz alanında kaldı.»; kaynağı: Halperin, Russia and the Golden Horde (Indiana UP, 1985); Crummey, The Formation of Muscovy 1304-1613 (Longman, 1987) [okunmadı] | Karamzin, Istoriya Gosudarstva Rossiyskogo (19. yy kaynak), ru.wikisource.org, Том VI/Глава IV: Kazan'da Magmet-Amin 'присяжник и данник России' (okundu)"},

{ kimlik:"m-010167","toprak":true,  taraflar:["kazan"], t:"1487-07-10", b:"Han seçme hakkı Moskova'nın onayına bağlandı", tur:"antlasma", onem:4, dunya:2, kapsam:"dis",
  etiket:["siyaset","antlasma","idari","konu-siyasi","konu-idari","konu-diplomasi"],
  yer_id:"Kazan",
  d:"İşgalin ardından Kazan Hanlığı ile Moskova arasında karşılıklı münasebetleri tayin eden bir anlaşma yapıldı: Kazanlılar Ruslara karşı savaşmayacak ve Moskova büyük knezinin muvafakati olmadan kendilerine han seçmeyeceklerdi. Bu madde, bir hanlığın hükümranlığını doğrudan sınırlayan ilk yazılı taahhüttür ve Kazan'ın iç siyasetini bundan böyle Moskova belirler.",
  kaynak:"kazan-hanligi (TDV)" },

{"kimlik":"m-010379","toprak":false,"taraflar":["kazan"],"t":"1502-01-02","b":"Muhammed Emin üçüncü defa Kazan tahtına çıkarıldı","tur":"hukumdar","onem":2,"dunya":1,"kapsam":"dis","etiket":["hanedan","hukumdar","konu-hanedan"],"yer_id":"Kazan","d":"Moskova'nın adayı Muhammed Emin 1502'de üçüncü kez Kazan tahtına oturtuldu. Bu, III. İvan'ın Kazan ve Kāsım hanlarına ödenen yıllık vergiyi kesmesinin ve tahta kendi adayını seçtirmeyi başarmasının en açık örneğidir.","kaynak":"kazan-hanligi (TDV)","ic_not":"16.12 YENİ-DÜNYALAR DENETİMİ [teyit]: çift teyit (yıl+ay): TDV + Kurat Ocak 1502'de Abdüllatif'in indirildiğini yazar; atlasın 1502-01-02 (gün sentinel). Kurat'ta gün yok; atlasın '02' günü uydurma sentinel olmamalı. [k2: A. N. Kurat, DTCF Dergisi s.~233 ('1502 yılı Ocak ayında Kazan'a gelen bir rus elçisi tarafından Abdüllatif tahttan indirilerek ... Beloozero'ya sürüldü'; Muhammed Emin yeniden han) https://dergipark.org.tr/tr/download/article-file/2152582] ÖNERİ (uygulanmadı, karar KASA/Emre): t: 1502-01-02 -> 1502-01-01 (ay hassasiyeti; gün kaynakta yok).","kesinlik":"yil"},

{ kimlik:"m-010422","toprak":false,  taraflar:["kazan"], t:"1505-01-01", b:"Muhammed Emin beklenmedik biçimde Moskova'ya karşı sefer açtı", tur:"savas", onem:3, dunya:2, kapsam:"dis",
  etiket:["askeri","savas","siyaset","konu-askeri","konu-siyasi"],
  yer_id:"Kazan",
  d:"Moskova'nın kendi eliyle tahta oturttuğu Muhammed Emin, 1505'te hiç beklenmedik bir şekilde Moskova'ya karşı sefer açtı. Kukla sanılan bir hanın bağımsız hareket edebildiğini gösteren bu dönüş, Kazan'da Rus nüfuzunun hiçbir zaman tam olmadığının kanıtıdır.",
  kaynak:"kazan-hanligi (TDV)", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [teyit]: Çift teyit: Ertürk 2026 '1502'de han olan Muhammed Emin ... 1505'te Moskova'ya karşı sefer açtı; Nogay desteğiyle Rus ordusu yenildi' (Kurat 1987'ye dayanır). Yalnız yıl; gün/ay kaynakta yok ve 1505-01-01 yıl-hassasiyeti kalmalı. [k2: Ertürk, Hatice, 'Bir Anne, Bir Kadın, Bir Hükümdar: Kazan'dan Moskova'ya Süyün Bike'nin Mücadelesi', MANAS Sosyal Araştırmalar Dergisi 15/2 (2026), s. 840 vd. (Kurat 1972/1987, Vernadsky 2021, Saray 1998'e dayanır; dergi TR Dizin durumu doğrulanmadı); https://dergipark.org.tr/tr/download/article-file/4933654]" },

{"kimlik":"m-010437","toprak":false,"taraflar":["kazan"],"t":"1506-05-22","b":"Muhammed Emin Han Rus ordusunu Kazan önünde yendi","tur":"savas","onem":3,"dunya":2,"kapsam":"dis","etiket":["askeri","savas","konu-askeri"],"yer_id":"Kazan","d":"22 Mayıs 1506'da Rus ordusu Kazan kuvvetleri karşısında ağır bir yenilgi aldı. Bir ay sonra 22 Haziran'da ikinci bir Rus ordusu daha mağlûp edildi. Bu iki yenilgi, Moskova'nın Kazan'ı 1552'ye kadar askerî yoldan alamayacağını gösterdi.","kaynak":"kazan-hanligi (TDV)","ic_not_birlesim":"KIRIM-3112 (30.12.2026), aynı olayın ikiz maddeleri birleştirildi; silinen: m-024902 1506-05-22 «Muhammed Emin'in Moskova'ya karşı açtığı seferde Rus ordusu Kazan'da yenilir (22 Mayıs 1506).» (devletler.js); kaynağı: https://islamansiklopedisi.org.tr/kazan-hanligi (TDV, Kazan Hanlığı) | m-010436 1506-05-22 «Muhammed Emin Han'ın Kazan'ı Rus ordularını yendi (22 Mayıs ve 22 Haziran 1506)» (kronoloji_cok_ince_misir_orta_asya.js); metni: «1502'de üçüncü kez Kazan tahtına getirilen Muhammed Emin 1505'te beklenmedik biçimde Moskova'ya karşı sefer açtı; 22 Mayıs ve 22 Haziran 1506'da Rus orduları yenildi ve 1487'den beri süren Moskova vesayeti sarsıldı.»; kaynağı: TDV: kazan-hanligi — '22 Mayıs ve 22 Haziran 1506'da Rus orduları mağlûp edildi.'"},

{"kimlik":"m-010438","toprak":false,"taraflar":["kazan"],"t":"1506-06-22","b":"İkinci Rus ordusu da mağlûp edildi","tur":"savas","onem":2,"dunya":1,"kapsam":"dis","etiket":["askeri","savas","konu-askeri"],"yer_id":"Kazan","d":"Mayıs bozgununun ardından gönderilen ikinci Rus ordusu 22 Haziran 1506'da yine yenildi. Muhammed Emin'in bu iki zaferi hanlığa yirmi yıla yakın bir nefes aldırdı; Rus baskısı ancak onun ölümünden sonra tekrar arttı.","kaynak":"kazan-hanligi (TDV)","ic_not_birlesim":"KIRIM-3112 (30.12.2026), aynı olayın ikiz maddeleri birleştirildi; silinen: m-024903 1506-06-22 «Rus orduları Kazan önünde ikinci kez yenilir (22 Haziran 1506).» (devletler.js); kaynağı: https://islamansiklopedisi.org.tr/kazan-hanligi (TDV, Kazan Hanlığı)"},

{ kimlik:"m-010448","toprak":false,  taraflar:["kazan"], t:"1507-01-01", b:"Kazan'da Türkçe bir tefsir kitabı yazıldı", tur:"kultur", onem:3, dunya:1, kapsam:"ic",
  etiket:["kultur","din","edebiyat","konu-din","konu-kultur"],
  yer_id:"Kazan",
  d:"1507 yılında Kazan'da Türkçe bir tefsir kitabının kaleme alınması, kaynağın hanlıkta İslâm dininin ve şehir hayatının erken geliştiğine örnek olarak gösterdiği belgedir. Aynı bağlamda İdil Bulgar Devleti'nden kalan kanalizasyon sistemi ve hamamlar da zikredilir; Kazan bir bozkır ordugâhı değil, yerleşik bir şehir kültürüdür.",
  kaynak:"kazan-hanligi (TDV)" },

{"kimlik":"m-010683","toprak":false,"taraflar":["kazan"],"t":"1519-04-01", "ic_not_t":"LAB-3112: t 1519-01-01 → 1519-04-01; dayanak: Nisan'da Kazan'a gelerek tahta çıkış merasimi yapıldı","b":"Şah Ali tahta geçti — Moskova'nın adayı geri döndü","tur":"hukumdar","onem":2,"dunya":1,"kapsam":"dis","etiket":["hanedan","hukumdar","konu-hanedan"],"yer_id":"Kazan","d":"Muhammed Emin'in ölümünden sonra Moskova'nın adayı Şah Ali Kazan tahtına geçti. Onun hanlığı iki yıl sürdü; Kazan'daki muhalifleri Kırım hanını yardıma çağırınca taht el değiştirdi ve hanlık Moskova ile Bahçesaray arasındaki çekişmenin sahasına dönüştü.","kaynak":"kazan-hanligi (TDV) · A. N. Kurat, DTCF Dergisi, s. 234: Nisan 1519'da Kazan'da tahta çıkış merasimi, https://dergipark.org.tr/tr/download/article-file/2152582","ic_not":"16.12 YENİ-DÜNYALAR DENETİMİ [teyit]: çift teyit (yıl): TDV + Kurat: Şah Ali 1519'da Kazan tahtına döndü. Kurat iki tarih verir: Şubat 1519 Moskova'da hanlık ilanı, Nisan 1519 Kazan'da tahta çıkış. Atlasın 1519-01-01 yıl hassasiyetinde; 'tahta geçti' için Nisan 1519'a ay inebilir ama gün yok. [k2: A. N. Kurat, DTCF Dergisi s.~234 ('Şah-Ali, Şubat 1519 tarihinde, Moskova'da Kazan hanı ilân edildi; Nisan'da Kazan'a gelerek tahta çıkış merasimi yapıldı') https://dergipark.org.tr/tr/download/article-file/2152582] ÖNERİ (uygulanmadı, karar KASA/Emre): İstenirse ay hassasiyeti: t: 1519-04-01 (Kazan'da tahta çıkış) — gün kaynakta yok, yıl hassasiyeti de kabul. · GÜNCEL (LAB-3112): bu nottaki yıl düzeyi eskidi, t artık 1519-04-01","ic_not_birlesim":"KIRIM-3112 (30.12.2026), aynı olayın ikiz maddeleri birleştirildi; silinen: m-025002 1519-01-01 «Moskova'nın adayı Şah Ali Kazan tahtına geçer.» (devletler.js); kaynağı: https://islamansiklopedisi.org.tr/kazan-hanligi (TDV, Kazan Hanlığı)","kesinlik":"ay"},

{"kimlik":"m-010768","toprak":false,"taraflar":["kazan"],"t":"1523-01-02","b":"Kırım-Kazan iş birliği sona erdi","tur":"siyaset","onem":3,"dunya":2,"kapsam":"dis","etiket":["diplomasi","siyaset","ittifak","konu-siyasi","konu-diplomasi"],"yer_id":"Kazan","d":"1523'te Kırım tahtına geçen Saâdet Giray, Moskova ile dost geçinme siyaseti izlediği için Kırım-Kazan iş birliği bitti. Kazan hanı Sâhib Giray, Moskova'ya tek başına karşı duramayacağını bilerek Osmanlılardan yardım yolları aradı, fakat bundan pek bir sonuç çıkmadı. Kazan'ın yalnızlaşması bu tarihte başlar.","kaynak":"kazan-hanligi (TDV)","kesinlik":"yil"},

{"kimlik":"m-010783","toprak":false,"taraflar":["kazan"],"t":"1524-01-01","b":"Rus kuşatması sonuçsuz kaldı","tur":"savas","onem":2,"dunya":1,"kapsam":"dis","etiket":["askeri","kusatma","konu-askeri"],"yer_id":"Kazan","d":"1524'te Kazan yeniden Ruslar tarafından kuşatıldı; muhasaradan bir sonuç elde edilemedi. Şehrin bu tarihte hâlâ ele geçirilememesi, 1552'deki büyük seferin niçin 150 top ve İngiliz mühendisi gerektirdiğini açıklar.","kaynak":"kazan-hanligi (TDV)","ic_not_birlesim":"KIRIM-3112 (30.12.2026), aynı olayın ikiz maddeleri birleştirildi; silinen: m-025051 1524-01-01 «Ruslar Kazan'ı kuşatır ancak sonuç alamaz; bir yıl önce Saâdet Giray'ın Kırım tahtına geçmesiyle Kırım-Kazan iş birliği sona ermiştir.» (devletler.js); kaynağı: https://islamansiklopedisi.org.tr/kazan-hanligi (TDV, Kazan Hanlığı)","kesinlik":"yil"},

{"kimlik":"m-010883","toprak":true,"taraflar":["kazan"],"t":"1530-01-01","b":"İkinci kuşatma Kazan'ı vergiye bağladı","tur":"antlasma","onem":3,"dunya":2,"kapsam":"dis","etiket":["askeri","antlasma","ekonomi","konu-askeri","konu-diplomasi","konu-ekonomi"],"yer_id":"Kazan","d":"1530'da Ruslar Kazan'ı yeniden kuşattı ve bu defa hanlık anlaşmak zorunda kaldı. Rus nüfuzu tekrar arttığı gibi Kazanlılar her yıl çara belirli bir vergi ödemeyi de kabul ettiler. Askerî üstünlük hâlâ kesin değildi, ama malî tâbiiyet bu tarihte kuruldu.","kaynak":"kazan-hanligi (TDV)","ic_not_birlesim":"KIRIM-3112 (30.12.2026), aynı olayın ikiz maddeleri birleştirildi; silinen: m-025104 1530-01-01 «Ruslar Kazan'ı yeniden kuşatır; Kazan Moskova ile anlaşıp yıllık vergi ödemek zorunda kalır.» (devletler.js); kaynağı: https://islamansiklopedisi.org.tr/kazan-hanligi (TDV, Kazan Hanlığı)","kesinlik":"yil"},

{"kimlik":"m-011038","toprak":false,"taraflar":["kazan"],"t":"1539-01-01","b":"Muhammed Yâr'ın Tuhfe-i Merdân'ı yazıldı","tur":"kultur","onem":3,"dunya":1,"kapsam":"ic","etiket":["kultur","edebiyat","konu-kultur"],"yer_id":"Kazan","d":"Kazan Hanlığı devrinin tanınmış şairi Muhammed Yâr 1539'da Tuhfe-i Merdân adlı eserini kaleme aldı. Aynı dönemde Alpamşa, Çora Batır ve Edige destanları halk arasında çok yaygındı; hanlığın son yıllarındaki siyasî çöküş, edebî üretimin durduğu anlamına gelmiyordu.","kaynak":"kazan-hanligi (TDV)","kesinlik":"yil"},

{ kimlik:"m-011084","toprak":false,  taraflar:["kazan"], t:"1542-01-01", b:"Muhammed Yâr'ın Nûr-i Sudûr'u tamamlandı", tur:"kultur", onem:2, dunya:1, kapsam:"ic",
  etiket:["kultur","edebiyat","konu-kultur"],
  yer_id:"Kazan",
  d:"Şair Muhammed Yâr 1542'de ikinci eseri Nûr-i Sudûr'u yazdı. Kazan Hanlığı devrinden kalan yazılı malzeme azdır; devrin edebî ve idarî dili hakkındaki en önemli belge, Tataristan Devlet Müzesi'nde saklanan Sâhib Giray Han Yarlığı'dır.",
  kaynak:"kazan-hanligi (TDV)" },

{"kimlik":"m-011147","toprak":false,"taraflar":["kazan"],"t":"1548-01-01","b":"Çocuk han Ütemiş Giray tahta çıkarıldı, idare Süyünbike'ye kaldı","tur":"hukumdar","onem":3,"dunya":1,"kapsam":"ic","etiket":["hanedan","hukumdar","kriz","konu-siyasi","konu-hanedan"],"yer_id":"Kazan","d":"Hanlığın son yıllarında iktidarı elinde tutan zümre, barışı koruyabilmek için çocuk yaştaki Ütemiş Giray'ı han ilân etti; fiilî idare annesi Süyünbike'nin elindeydi. Kaynağa göre bu zümre han seçiminde Moskova'nın arzusuna boyun eğmek ve topraktan fedakârlık etmek gibi ağır şartlara katlanmak zorunda kalmıştı.","kaynak":"kazan-hanligi (TDV)","kesinlik":"yil"},

{"kimlik":"m-011180","toprak":false,"taraflar":["kazan"],"t":"1550-01-01","b":"Süyünbike Kazan'da bir kütüphane kurdu","tur":"kultur","onem":3,"dunya":1,"kapsam":"ic","etiket":["kultur","bilim","imar","konu-bilim","konu-kultur","konu-imar"],"yer_id":"Kazan","d":"XVI. yüzyılın ortalarında Safâ Giray’ın eşi Süyünbike, Kazan’da bir kütüphane kurdu. Kütüphane, 1552 istilâsında yağmalanan kültür mirasının bir parçasıdır.","kaynak":"kazan-hanligi (TDV) — yıl YAKLAŞIK, kaynak 'XVI. yüzyıl ortaları' diyor","kesinlik":"yaklasik","ic_not_gezi":"kesin yıl kaynakta yok (TDV: XVI. yüzyıl ortaları) · KIRIM-3112 (30.12.2026)"},

{"kimlik":"m-011193","toprak":false,"taraflar":["kazan"],"t":"1551-08-11", "gun": "11 Ağustos 1551", "ic_not_t":"LAB-3112: t 1551-01-01 → 1551-08-11; dayanak: 11 Ağustos (1551) günü Süyüm-Bike ve oğlu Ruslara teslim edildiler","b":"Süyünbike ile oğlu Ütemiş Giray Moskova'ya teslim edildi","tur":"kriz","onem":4,"dunya":2,"kapsam":"dis","etiket":["siyaset","kriz","hanedan","konu-siyasi","konu-hanedan"],"yer_id":"Kazan","d":"Kazan'daki iktidar zümresi, barışın korunması için çocuk han Ütemiş Giray ile annesi Süyünbike'yi Moskova'ya teslim etmek zorunda kaldı. Bir hanedanın kendi hanını rehin vermesi, hanlığın siyasî iradesinin fiilen bittiğinin işaretidir; Kazan Tatar hâfızasında Süyünbike bu teslimle millî bir sembol hâline gelmiştir.","kaynak":"kazan-hanligi (TDV) · A. N. Kurat, DTCF Dergisi, s. 236: «11 Ağustos (1551) günü Süyüm-Bike ve oğlu Ruslara teslim edildiler», https://dergipark.org.tr/tr/download/article-file/2152582","ic_not":"16.12 YENİ-DÜNYALAR DENETİMİ [duzeltme]: Atlas kaydı 1551-01-01 (yıl hassasiyeti); Kurat gün veriyor: 11 Ağustos 1551. TDV yılı (1551) ile çelişmez, günü eklemek hassasiyet iyileştirmesi. Tek akademik kaynak okundu; TDV günü yok. 16 Ağustos 1551'de Şah Ali tekrar Kazan'a girdi (Kurat). Konvansiyon: 1551 < 1582, kaynak günü. [k2: A. N. Kurat, DTCF Dergisi s.~236 ('11 Ağustos (1551) günü Süyüm-Bike ve oğlu Ruslara teslim edildiler') https://dergipark.org.tr/tr/download/article-file/2152582] ÖNERİ (uygulanmadı, karar KASA/Emre): t: 1551-01-01 -> 1551-08-11 (Kurat, tek kaynak; ikinci kaynak bulunursa 'çift teyit' yazılır); gun alanı '11 Ağustos 1551'. Aynı kaynakta çelişen adaylar yok. · GÜNCEL (LAB-3112): bu nottaki yıl düzeyi eskidi, t artık 1551-08-11","ic_not_birlesim":"KIRIM-3112 (30.12.2026), aynı olayın ikiz maddeleri birleştirildi; silinen: m-025223 1551-01-01 «Çocuk yaşta han ilan edilen Ütemiş Giray ile annesi Süyünbike Moskova'ya teslim edilir (1548-1551).» (devletler.js); kaynağı: https://islamansiklopedisi.org.tr/kazan-hanligi (TDV, Kazan Hanlığı)","kesinlik":"gun"},

{"kimlik":"m-011218","toprak":false,"taraflar":["kazan"],"t":"1552-01-15","b":"Yâdigâr Han Kazan tahtına davet edildi — son direniş","tur":"hukumdar","onem":4,"dunya":2,"kapsam":"ic","etiket":["hanedan","hukumdar","isyan","konu-isyan","konu-hanedan"],"yer_id":"Kazan","d":"Astarhan Hanı Kāsım'ın oğlu Yâdigâr, 1552'de Kazan tahtına davet edildi. Gelişiyle halkın güveni arttı, Kazan'ın dağ tarafı Ruslara karşı ayaklanıp tekrar merkezle birleşti ve Ruslar arasında panik başladı. Moskova'ya karşı sefer açan Kırım orduları Tula'ya kadar ilerledi; bu hareketler IV. İvan'ın büyük Kazan seferinin doğrudan sebebi oldu.","kaynak":"kazan-hanligi (TDV) — gün YAKLAŞIK, kaynak yalnız yıl veriyor","ic_not_birlesim":"KIRIM-3112 (30.12.2026), aynı olayın ikiz maddeleri birleştirildi; silinen: m-025230 1552-01-01 «Astarhan Hanı Kâsım'ın oğlu Yâdigâr Kazan tahtına davet edilir; Kazan'ın son hanı olur.» (devletler.js); kaynağı: https://islamansiklopedisi.org.tr/kazan-hanligi (TDV, Kazan Hanlığı)"},

{ kimlik:"m-011225", toprak:false, taraflar:["kazan", "rusya"], t:"1552-08-20", b:"IV. İvan 150.000 asker ve 150 topla Kazan'a ulaştı", tur:"savas", onem:4, dunya:3, kapsam:"dis", etiket:["askeri", "kusatma", "teknoloji", "konu-askeri", "konu-bilim", "konu-siyasi"], yer_id:"Kazan", d:"IV. İvan, 150.000 asker, 150 top ve İngiliz mühendisi Butler'in kumandasındaki istihkâm kıtasıyla Kazan üzerine yürüdü ve ordu 20 Ağustos 1552'de şehrin önüne vardı. Kuşatma 23 Ağustos'ta başladı. Lağım ve topçu tekniğinin bozkır hanlıklarına karşı ilk kez bu ölçekte kullanılması, sonraki bütün Rus doğu genişlemesinin şablonunu kurdu. Sefer, Astarhanlı Yâdigâr'ın Kazan tahtına davet edilmesinin ardından açılmıştı.", kaynak:"kazan-hanligi (TDV — '20 Ağustos 1552'de Kazan'a ulaşarak 23 Ağustos'ta şehri kuşattı') · TDV: kazan-hanligi — 'Rus ordusu 20 Ağustos 1552'de Kazan'a ulaşarak 23 Ağustos'ta şehri kuşattı.'", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [teyit]: çift teyit: TDV + Kurat: 20 Ağustos 1552 varış günü ve 150 bin asker/150 top rakamı aynı. Konvansiyon: 1552 < 1582-10-15, kaynak günü (Jülyen olası) yazılır, çevrilmedi. [k2: A. N. Kurat, 'Kazan Hanlığı (1437-1556)', DTCF Dergisi s.~237 ('Rus ordusu ... 20 Ağustos (1552) günü Kazan yakınına vardılar'; ordu 150 bin kişi, 150 top) https://dergipark.org.tr/tr/download/article-file/2152582]", kisiler:"IV. İvan, Yâdigâr Han", ic_not_ikiz:"İKİZ6-0101: aynı olayı anlatan maddeler birleştirildi. «IV. İvan'ın ordusu Kazan'ı kuşattı» (m-011226, kronoloji_cok_ince_misir_orta_asya.js, 1552-08-23 · 23 Ağustos 1552) metni: «Astarhanlı Yâdigâr'ın Kazan tahtına davet edilmesinin ardından IV. İvan 150.000 asker ve 150 topla Kazan üzerine yürüdü; Rus ordusu 20 Ağustos 1552'de şehre ulaştı ve 23 Ağustos'ta kuşatmaya başladı.» notu: KIRIM-3112 (30.12.2026), aynı olayın ikiz maddeleri birleştirildi; silinen: m-025232 1552-08-23 «IV. İvan'ın ordusu Kazan'a ulaştıktan (20 Ağustos) üç gün sonra şehir kuşatılır.» (devletler.js); kaynağı: https://islamansiklopedisi.org.tr/kazan-hanligi (TDV, Kazan Hanlığı)" },


{ taraflar: ["rusya"], kimlik:"m-011234", t:"1552-10-16", b:"Kazan direnişi şehrin düşüşünden sonra da sürdü", tur:"isyan", onem:3, dunya:2, kapsam:"ic",
  etiket:["askeri","isyan","sosyal","konu-askeri","konu-isyan","konu-sosyal"],
  yer_id:"Kazan",
  d:"Kazan 1552'de işgal edildiği hâlde ülkenin fiiliyatta ele geçirilmesi ve kitle hâlindeki millî hareketin bastırılması XVI. yüzyılın sonuna kadar sürmüştür. Yani bir başşehrin düşüşü ile bir ülkenin fethi arasında kırk yılı aşan bir fark vardır.",
  kaynak:"kazan-hanligi (TDV)" },

// === B) ASTARHAN (EJDERHAN) HANLIĞI (1466-1556) ============================
// TDV astarhan-hanligi. ⚠️ devletler.js'in gösterdiği `ejderhan-hanligi`
// slug'ı bir madde DEĞİL, yönlendirme kabuğudur (ölçüldü, dosya başına bak).

{ kimlik:"m-009885","toprak":false,  taraflar:["astarhan"], t:"1466-01-02", b:"Kāsım Han'ın saltanatı başladı — hanlığın en uzun huzur devri", tur:"hukumdar", onem:5, dunya:2, kapsam:"ic",
  etiket:["hanedan","hukumdar","kurulus","konu-siyasi","konu-hanedan"],
  yer_id:"Astrahan",
  d:"Altın Orda hükümdarlarından Küçük Muhammed Han'ın torunu Kāsım Han, Hazar'ın kuzey sahilindeki Astarhan şehrini merkez yaparak hanlığı kurdu ve 1490'a kadar hüküm sürdü. Kurulduğu bölgenin ticarî öneminden ötürü hanlık kısa sürede gelişti. Kāsım ve kardeşi Abdülkerim'in dönemleri, hanlığın sulh ve sükûn içinde yaşadığı en uzun devri meydana getirir.",
  kaynak:"astarhan-hanligi (TDV, madde: astarhan-hanligi — içerik okundu, 2026-08-22)" },

{ kimlik:"m-010203","toprak":false,  taraflar:["astarhan"], t:"1490-01-01", b:"Abdülkerim Han tahta çıktı", tur:"hukumdar", onem:3, dunya:1, kapsam:"ic",
  etiket:["hanedan","hukumdar","konu-hanedan"],
  yer_id:"Astrahan",
  d:"Kāsım Han'ın ardından kardeşi Abdülkerim Han 1504'e kadar hüküm sürdü. Kardeşinin devriyle birlikte bu dönem, hanlığın sulh ve sükûn içinde yaşadığı en uzun devirdir; Mengli Giray'ın 1502'de Saray'ı yıkmasından sonra Astarhan yirmi yıla yakın Kırım nüfuzu altında kaldı.",
  kaynak:"astarhan-hanligi (TDV)", ic_not_d:"LAB2-3112 düzeltme: önceki «on dört yıl, hanlığın dışarıdan müdahale görmeden yaşadığı son dönemdir; 1502'de Saray'ın yıkılmasıyla dengeler tamamen değişecektir»; dayanak: Abdülkerim'in bitişi: TDV 1504; Koç 2012 (Türk Dünyası İncelemeleri Dergisi XII/1) Abdülkerim'i 1509'da hâlâ Astarhan'da kontrolü elinde tutan han olarak anar — çelişki beyanı, TDV esas. 'Dışarıdan müdahale görmeden' ifadesi TDV'de yok; TDV 'sulh ve sükûn içinde en uzun devir' der." },

{ "kimlik": "m-010383", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] astarhan-hanligi (TDV) — gün YAKLAŞIK; olayın kendisi kronoloji_altinorda.js ve kronoloji_kirim.js'te 1502-01-01 tarihiyle ZATEN var, bu madde onun ASTARHAN'A ETKİSİDİR", "toprak": true, "taraflar": ["astarhan"], "t": "1502-06-01", "b": "Saray'ın yıkılışından sonra Astarhan Kırım nüfuzuna girdi", "tur": "siyaset", "onem": 4, "dunya": 2, "kapsam": "dis", "etiket": ["siyaset", "diplomasi", "kriz", "konu-siyasi", "konu-diplomasi", "konu-imar"], "yer_id": "Astrahan", "d": "Osmanlı Devleti'nden top ve silâh alan Kırım Hanı Mengli Giray'ın Saray şehrini tahrip etmesinden sonra Saray Hanlığı'nın toprakları Kırım ile Nogaylar arasında paylaşıldı. Astarhan bu olaydan sonra yirmi yıla yakın bir süre Kırım Hanlığı'nın nüfuzu altına girdi. Hanlığın kendi hanları, Kırım'ın müdahaleleri yüzünden ne başarılı olabildi ne de iç huzursuzluğu önleyebildi.", "kaynak": "astarhan-hanligi (TDV).", "kesinlik": "yaklasik", "odak_yer": ["Yeni Saray (Tsarev)"], "ic_not_ikiz": "İKİZ-0101: aynı olayı anlatan maddeler birleştirildi. «Kırım Hanı Mengli Giray, Osmanlı desteğiyle Saray şehrini yıktı; hanlık ~20 yıl Kırım nüfuzuna girdi» (m-024875, devletler.js, 1502-06-01)" },

{ kimlik:"m-011256", taraflar:["astarhan"], t:"1554-07-01", b:"Derviş Han Rus desteğiyle Astarhan tahtına oturtuldu", tur:"hukumdar", onem:4, dunya:2, kapsam:"dis",
  etiket:["hanedan","hukumdar","siyaset","konu-siyasi","konu-hanedan"],
  yer_id:"Astrahan",
  d:"Kazan'ı yıkma emeline 1552'de ulaşan Rus Çarı IV. İvan, daha önce kendisine sığınmış olan Şeyh Haydar Han'ın oğlu Derviş Han'ı Temmuz 1554'te Astarhan hükümdarı yaptı; yeni han 9 Temmuz'da Moskova ile anlaşma imzaladı. Kukla han yoluyla ilhak, Kazan'da denenip başarısız olan yöntemin burada tekrarıdır; iki yıl sonra hanlık doğrudan işgal edilecektir.",
  kaynak:"TDV İslâm Ansiklopedisi, «Astarhan Hanlığı» md. · Dinçer Koç, «Aşağı İdil Boyunda Hâkimiyet Mücadelesi ve Astarhan (Hacı Tarhan) Hanlığı», Türk Dünyası İncelemeleri Dergisi XII/1 (2012), s. 455-494", ic_not_t:"LAB2-3112: t 1554-01-01 → 1554-07-01; dayanak: Tek kaynak (Koç 2012, Türk Dünyası İncelemeleri Dergisi XII/1): Ruslar 2 Temmuz 1554'te Astarhan'ı savaşsız işgal etti, Derviş Ali'yi tahta oturttu, 9 Temmuz 1554 anlaşmasıyla hanlık IV. İvan'ın hâkimiyetine girdi. TDV'deki 1552 Kazan'ın alınışını tarihler, Derviş'in tahta çıkışını değil. Günler Rus kroniklerinden; Jülyen/Gregoryen beyanı kaynakta yok.", ic_not_d:"LAB2-3112 düzeltme: önceki «Astarhan hükümdarı yapt»; dayanak: t notunda", kesinlik:"ay", ic_not_ikiz:"LAB2-3112 birleştirme: astarhan künyesindeki 1552-01-01 «IV. İvan, Kazan'ı aldıktan sonra Derviş Han'ı Ejderhan tahtına çıkarıp fiilen vasal yaptı» kaydı aynı olaydı, buraya alındı. Birleşen kaydın günü 1552-01-01 idi.", ic_not_kaynak:"LAB2-3112: kaynak alanından iç notlar ayıklandı; önceki: astarhan-hanligi (TDV) — yıl YAKLAŞIK, kaynak sırayı verip günü vermiyor · Dinçer Koç, «Aşağı İdil Boyunda Hâkimiyet Mücadelesi ve Astarhan (Hacı Tarhan) Hanlığı», Türk Dünyası İncelemeleri Dergisi XII/1 (2012), s. 455-494" },

{ taraflar: ["buhara"], "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] astarhan-hanligi (TDV — 'sığındıkları Buhara'da varlıklarını sürdürmüşlerdir, bk. BUHARA, CANOĞULLARI'); hanedanın 1599'da iktidara gelişi kronoloji_ozbek.js'te ZATEN var, tekrarlanmadı · TOPRAK1-0101: H98: 2 Haziran günü kayıtta dayanaksızdı, yıla indirildi; sahip değişimi Astrahan’dadır, Buhara’da sınır değişmez.", kimlik:"m-011308","gun":"1556 (yalnız yıl)","toprak":false,  t:"1556-01-01", b:"Astarhan hanedanı Buhara'ya sığındı — Canoğulları hânedanı doğdu", tur:"hanedan", onem:5, dunya:3, kapsam:"dis",
  etiket:["hanedan","siyaset","goc","konu-siyasi","konu-kisiler","konu-hanedan","konu-demografi"],
  yer_id:"Buhara",
  d:"Rus işgalinden sonra Astarhan hanları sülâlesi Buhara'ya sığındı ve orada varlığını sürdürdü. Bu sülâle, 1599'da Şeybânîlerin yerini alarak Buhara'da Canoğulları (Astrahanlılar/Astarhanîler) adıyla iktidara gelecektir. Yani Astarhan Hanlığı siyaseten yıkılmış, hânedan olarak Mâverâünnehir'de devam etmiştir.",
  kaynak:"astarhan-hanligi (TDV — 'sığındıkları Buhara'da varlıklarını sürdürmüşlerdir, bk. BUHARA, CANOĞULLARI')" },

{ taraflar: ["osmanli", "rusya"], kimlik:"m-011319","toprak":false,  t:"1557-01-01", b:"Hac yolu kapandı — Orta Asya müslümanları İstanbul'a elçi gönderdi", tur:"din", onem:4, dunya:3, kapsam:"dis",
  etiket:["din","diplomasi","ticaret","konu-diplomasi","konu-ekonomi","konu-din"],
  yer_id:"Astrahan",
  d:"Rusların Astarhan'a kadar inmesi, Orta Asya müslümanlarının Hazar'ın kuzeyinden İstanbul ile münasebetlerini kesti ve hac için Mekke'ye gitmelerini tamamen imkânsız hâle getirdi. Müslüman halk İstanbul'a mektup ve elçiler göndererek acil yardım istedi. Bu şikâyetler, Osmanlı Devleti'ni Don-Volga kanalı projesine ve 1569 Astarhan seferine sevk eden doğrudan sebeptir.",
  kaynak:"astarhan-hanligi (TDV) — yıl YAKLAŞIK, kaynak işgal sonrası diyor, gün vermiyor" },

{ taraflar: ["osmanli", "rusya"], kimlik:"m-011504","toprak":false,  t:"1569-04-01", b:"Don-Volga kanalı projesi arazide çöktü", tur:"kesif", onem:3, dunya:3, kapsam:"dis",
  etiket:["teknoloji","askeri","diplomasi","konu-askeri","konu-diplomasi","konu-bilim","konu-ulastirma","konu-kesif"],
  yer_id:"Tsaritsyn",
  d:"Kefe Beyi Kasım Bey kumandasındaki Türk kuvvetleri ve teknisyenleri 1569 ilkbaharında Don-Volga yöresine giderek kanal kazısına başladı; arazi tahmin edilenden çok daha engebeli çıktı. Kırım hanının merkezden gelen emre rağmen hiçbir yardımda bulunmaması işi büsbütün çıkmaza soktu ve Kasım Bey Kırım'a döndü. Osmanlı hükümeti bölgenin kanal için elverişsiz olduğu kanaatine vardı; proje daha uygun bir yer ve zamana ertelendi.", ic_not_d:"⚠️ Seferin kendisi kronoloji_rusya.js ve kronoloji_ozbek.js'te var; bu madde MÜHENDİSLİK tarafıdır.",
  kaynak:"astarhan-hanligi (TDV)" },

{ taraflar: ["osmanli", "rusya"], kimlik:"m-011640","toprak":false,  t:"1578-01-01", b:"III. Murad'ın Rus çarı nezdindeki teşebbüsleri sonuç vermedi", tur:"diplomasi", onem:2, dunya:2, kapsam:"dis",
  etiket:["diplomasi","siyaset","konu-siyasi","konu-diplomasi"],
  yer_id:"Astrahan",
  d:"Kanal projesinin ertelenmesinden sonra III. Murad zamanında Rus çarı nezdinde yapılan diplomatik teşebbüsler de olumlu sonuç vermedi. Böylece Astarhan meselesi Osmanlı için askerî bir hedef olmaktan çıkıp kalıcı bir kayba dönüştü ve Hazar'ın kuzey kapısı bir daha açılmadı.",
  kaynak:"astarhan-hanligi (TDV) — yıl YAKLAŞIK, kaynak yalnız 'III. Murad zamanında' diyor" },

// === C) NOGAY ORDASI (1440-1783) ===========================================
// TDV nogaylar. Merkez: Nogay beyinin kışlık ikametgâhı Saraycık —
// ⚠️ Saraycık'ın yerleşim kaydı YOK, o maddeler yer_id:"" bırakıldı.

{"taraflar":["altinorda","nogay"],"kimlik":"m-009361","toprak":true,"t":"1420-06-01","b":"Edige öldü, oğulları Mangıt beyliğini kurdu","tur":"kurulus","onem":5,"dunya":2,"kapsam":"ic","etiket":["hanedan","kurulus","siyaset","konu-siyasi","konu-kisiler","konu-hanedan"],"yer_id":"","odak_kimlik":["altinorda"],"d":"Cuci ulusunda söz sahibi beylerden Edige'nin 823 (1420) yılında ölümünden sonra oğulları Deştikıpçak'taki siyasî faaliyetlerde yer aldılar ve bazı hanların yanında emirlik yürüttüler. Nogay beylerinin atası sayılan Edige, Mangıt boyundandı; Nogay ordasının yönetim kadrosunu bu boy teşkil eder, halk tabakasının esas unsuru ise Kıpçak Türkleridir.","ic_not_d":"⚠️ Olayın Altın Orda tarafı kronoloji_altinorda.js'te ZATEN var; bu madde Nogay ordasının KURULUŞ tarafıdır.","kaynak":"nogaylar (TDV, madde: nogaylar — içerik okundu, 2026-08-22)","ic_not_birlesim":"KIRIM-3112 (30.12.2026), aynı olayın ikiz maddeleri birleştirildi; silinen: m-024416 1420-01-01 «Mangıt beyi Edigü öldü; ardından oğulları konfederasyonun çekirdeğini oluşturdu» (devletler.js)","odak_yer":["Saraycık","Uralsk (Yayık)"],"kunye_disi":true,"kesinlik":"yil","ic_not_gezi":"nogay künyesi 1440’ta başlar; madde doğuşu hazırlar (kunye_disi) · KIRIM-3112 (30.12.2026)"},

{"kimlik":"m-010338","toprak":false,"odak_yer":["Guryev (Atyrau)","Uralsk (Yayık)"],"taraflar":["nogay"],"t":"1500-01-01","b":"Mûsâ Mirza Nogayların beyi olarak anılmaya başlandı","tur":"hukumdar","onem":3,"dunya":1,"kapsam":"ic","etiket":["hanedan","hukumdar","konu-hanedan"],"yer_id":"","odak_kimlik":["nogay"],"d":"XVI. yüzyılın başında Nogayların beyi olarak Mûsâ Mirza'nın adı geçer. Bu yüzyılın ilk yarısında Nogay ordası, Kırım Hanlığı ve diğer Türk hanlıkları ile ilişkilerinde önemli bir yere sahipti. Orda İdil'in sol kıyısından İrtiş kollarına, doğuda Emba üzerinden Aral'a kadar uzanıyordu.","kaynak":"nogaylar (TDV) — yıl YAKLAŞIK, kaynak 'XVI. yüzyılın başında' diyor","kesinlik":"yil"},

{"kimlik":"m-011257","toprak":false,"odak_yer":["Guryev (Atyrau)","Uralsk (Yayık)","Astrahan"],"taraflar":["nogay"],"t":"1554-01-01","b":"Yûsuf Mirza öldürüldü — orda Osmanlı ve Moskova taraftarı diye ikiye bölündü","tur":"bolunme","onem":5,"dunya":2,"kapsam":"ic","etiket":["siyaset","kriz","hanedan","taht-kavgasi","konu-siyasi","konu-kisiler","konu-hanedan"],"yer_id":"","odak_kimlik":["nogay"],"d":"Osmanlı taraftarı Yûsuf Mirza ile Moskova taraftarı kardeşi İsmâil Mirza arasındaki mücadele Yûsuf'un öldürülmesiyle sonuçlandı ve yüzyılın ortasında orda bölünmeye uğradı. Bir bozkır konfederasyonunun iç kavgası, iki büyük devletin dış siyaseti hâline gelmişti; bölünme bir daha onarılamadı.","kaynak":"nogaylar (TDV) — yıl YAKLAŞIK, kaynak 'yüzyılın ortasında' diyor","ic_not_birlesim":"KIRIM-3112 (30.12.2026), aynı olayın ikiz maddeleri birleştirildi; silinen: m-025259 1557-01-01 «Osmanlı yanlısı Yûsuf Mirza ile Moskova yanlısı İsmâil Mirza arasındaki çekişme konfederasyonu ikiye böldü» (devletler.js)","kesinlik":"yil"},

{"taraflar":["nogay"],"kimlik":"m-011320","toprak":true,"t":"1557-01-01","b":"Küçük Nogay ordası kuruldu — Kadı Mirza İdil'i geçti","tur":"kurulus","onem":4,"dunya":2,"kapsam":"ic","etiket":["siyaset","kurulus","goc","konu-siyasi","konu-demografi"],"yer_id":"Kuban Nogay bozkırı","d":"Nogay uruklarının bir bölümü İsmâil Mirza'nın yanından ayrılarak Kadı (Kazi) Mirza'nın idaresinde 964-965 (1557-1558) yıllarında İdil nehrini geçti. Kırım hanından himaye gören bu grup, Kabarda bölgesiyle Azak denizi arasındaki topraklara yerleştirildi ve burada oluşturulan ordaya Küçük Nogay adı verildi. Böylece tek bir orda yerine iki ayrı Nogay siyasî gövdesi doğdu.","kaynak":"nogaylar (TDV)","ic_not_birlesim":"KIRIM-3112 (30.12.2026), aynı olayın ikiz maddeleri birleştirildi; silinen: m-025266 1558-01-01 «Kadı Mirza'nın grubu Volga'yı geçip Küçük Nogay Ordası'nı kurdu, Büyük Nogay bozkırda kaldı» (devletler.js)","kesinlik":"yil"},

{"kimlik":"m-011369","toprak":true,"taraflar":["nogay"],"t":"1560-01-01","b":"Bucak ordası kuruldu — Nogaylar Basarabya'ya taşındı","tur":"kurulus","onem":3,"dunya":2,"kapsam":"dis","etiket":["siyaset","kurulus","goc","konu-siyasi","konu-demografi"],"yer_id":"Akkirman","d":"XVI. yüzyıl içinde Nogaylardan bir grup tarafından, adını Basarabya'nın güneyindeki Bucak'tan alan yeni bir orda kuruldu; Ruslar buna Belgorod ordası adını verdi. Ayrıca Aral çevresinde Altavul (Altıulı) ordası bulunuyordu. Nogay adının Tuna ağzından Aral'a kadar dağılması bu parçalanmanın sonucudur.","kaynak":"nogaylar (TDV) — yıl YAKLAŞIK, kaynak 'XVI. yüzyıl içinde' diyor","odak_yer":["Akkirman"],"kesinlik":"yaklasik"},

{ kimlik:"m-011407","toprak":false,  odak_yer:["Guryev (Atyrau)","Uralsk (Yayık)","Astrahan"], taraflar:["nogay"], t:"1563-01-01", b:"İsmâil ve Tin Ahmed Mirza devrinde Rus baskısı sürdü", tur:"siyaset", onem:2, dunya:1, kapsam:"dis",
  etiket:["siyaset","diplomasi","konu-siyasi","konu-diplomasi"],
  yer_id:"", odak_kimlik:["nogay"],
  d:"Büyük Nogay ordası üzerindeki yoğun Moskova baskısı İsmâil Mirza ve Tin Ahmed Mirza zamanında (1563-1578) da sürdü. Rusya bu devirlerde Nogaylarla ilişkilerini görünüşte dostluk çerçevesinde tutma politikası izliyordu; oysa aynı yüzyıla ait Rus belgeleri Moskova'nın düşmanları sıralanırken hem Büyük hem Küçük Nogay ordasını sayıyordu.",
  kaynak:"nogaylar (TDV)" },

{ kimlik:"m-011505","toprak":false,  taraflar:["nogay"], t:"1569-06-01", b:"Nogaylar Astarhan seferini istediler ama yardım etmediler", tur:"diplomasi", onem:3, dunya:2, kapsam:"dis",
  etiket:["diplomasi","askeri","siyaset","konu-askeri","konu-siyasi","konu-diplomasi"],
  yer_id:"Astrahan",
  d:"977 (1569) yılındaki Astarhan seferine Osmanlı Devleti'ni yönlendirenler arasında Nogaylar da vardı; fakat sefer sırasında herhangi bir yardımda bulunmadılar. Bir seferi isteyip desteklememek, Nogay ordasının bölünmüşlüğünün ve hiçbir tarafa tam bağlanamayışının en somut örneğidir.", ic_not_d:"⚠️ Seferin kendisi kronoloji_rusya.js ve kronoloji_ozbek.js'te ZATEN var.",
  kaynak:"nogaylar (TDV)" },

{ kimlik:"m-011643","toprak":false,  odak_yer:["Guryev (Atyrau)","Uralsk (Yayık)","Astrahan"], taraflar:["nogay"], t:"1578-01-02", b:"Urus Mirza Rus baskısına direndi", tur:"hukumdar", onem:3, dunya:1, kapsam:"dis",
  etiket:["hanedan","hukumdar","askeri","konu-askeri","konu-hanedan"],
  yer_id:"", odak_kimlik:["nogay"],
  d:"Büyük Nogay ordasının beyi Urus Mirza (1578-1590) Rus baskısına karşı direndiyse de Rus yönetiminin etkisi onun zamanında da sürdü. Bu dönemde Büyük Nogay ordasından bazı gruplar zaman zaman Rus topraklarına ganimet amaçlı akınlar düzenlediler.",
  kaynak:"nogaylar (TDV)" },

{"taraflar":["rusya","nogay"],"kimlik":"m-011758","toprak":true,"t":"1586-01-01","b":"Moskova, Nogayları kuşatmak için Samara ve Ufa'yı kurdu","tur":"idari","onem":4,"dunya":2,"kapsam":"dis","etiket":["askeri","idari","toprak-kayip","konu-askeri","konu-idari"],"yer_id":"Samara","d":"İdil dolaylarında güvenliği sağlamak ve Büyük Nogayları etkisiz hâle getirmek için Moskova Çarlığı 1586'da Samara ve Ufa şehirlerini kurdu. Şehir kurmak, bozkır konfederasyonlarına karşı Rusya'nın bulduğu asıl silâhtı: her yeni kale bir otlak yolunu kesiyordu.","kaynak":"nogaylar (TDV)","ic_not_birlesim":"KIRIM-3112 (30.12.2026), aynı olayın ikiz maddeleri birleştirildi; silinen: m-025400 1586-01-01 «Moskova'nın Samara (1586), Tsaritsın (1589) ve Saratov (1590) kalelerini kurmasıyla akınları sınırlandı» (devletler.js)","kesinlik":"yil"},

{"kimlik":"m-011786","toprak":true,"taraflar":["nogay"],"t":"1589-01-01","b":"Tsaritsyn kalesi kuruldu","tur":"idari","onem":3,"dunya":1,"kapsam":"dis","etiket":["askeri","idari","konu-askeri","konu-idari"],"yer_id":"Tsaritsyn","d":"Samara ve Ufa'nın ardından 1589'da Tsaritsin kuruldu. Bu hat, Astarhan'ı güvenlik altında tutmayı ve Nogayların İdil'i geçişini kontrol etmeyi hedefliyordu.","kaynak":"nogaylar (TDV)","kesinlik":"yil"},

{"kimlik":"m-011799","toprak":true,"taraflar":["nogay"],"t":"1590-01-01","b":"Saratov kalesi kuruldu — İdil hattı tamamlandı","tur":"idari","onem":3,"dunya":1,"kapsam":"dis","etiket":["askeri","idari","konu-askeri","konu-idari"],"yer_id":"Saratov","d":"1590'da Saratov'un kurulmasıyla Samara-Ufa-Tsaritsin-Saratov hattı tamamlandı. Dört şehir beş yıl içinde kuruldu ve Büyük Nogay ordasının hareket sahasını kalıcı biçimde daralttı.","kaynak":"nogaylar (TDV)","kesinlik":"yil"},

{ kimlik:"m-011948","toprak":false,  odak_yer:["Guryev (Atyrau)","Uralsk (Yayık)","Bahçesaray"], taraflar:["nogay"], t:"1600-01-01", b:"İşterek Mirza Kırım'ı atlayıp doğrudan Osmanlı ile görüşmek istedi", tur:"diplomasi", onem:3, dunya:1, kapsam:"dis",
  etiket:["diplomasi","siyaset","konu-siyasi","konu-diplomasi"],
  yer_id:"", odak_kimlik:["nogay"],
  d:"XVII. yüzyılın başında Büyük Nogay ordasının beyi olan İşterek Mirza, Kırım Hanlığı'nın aracılığı olmadan Osmanlı Devleti ile görüşmeler yapmak ve Rusya ile İran'a karşı kendi çıkarına bir siyaset izlemek istedi; bunda başarılı olamadı. Nogayların kendi adına bir dış siyaset kurma çabası bu denemeyle bitmiştir.",
  kaynak:"nogaylar (TDV) — yıl YAKLAŞIK, kaynak 'XVII. yüzyılın başında' diyor" },

{"kimlik":"m-012278","toprak":false,"taraflar":["nogay"],"t":"1630-01-01","b":"Kalmuk istilâsı Nogayları böldü","tur":"kriz","onem":4,"dunya":2,"kapsam":"dis","etiket":["askeri","goc","kriz","konu-askeri","konu-siyasi","konu-demografi"],"yer_id":"Rın kumulları (Volga-Yayık arası)","d":"XVII. yüzyılda Nogayların yaşadığı en büyük sıkıntı Kalmuk istilâsı oldu. Ağır baskı sonucu Nogaylardan bir bölümü Osmanlı-Kırım koruması altındaki alana kaçtı, bir bölümü de Kalmukların idaresi altına girdi. Doğudan gelen Kalmuk göçü ile batıdan gelen Rus kaleleri arasında sıkışan orda, bu tarihten sonra bir daha toparlanamadı.","kaynak":"nogaylar (TDV) — yıl YAKLAŞIK, kaynak 'XVII. yüzyılda' diyor; Kalmuk göçünün kendi tarihi bu dosyanın G bölümündedir","kesinlik":"yil"},

{"kimlik":"m-012448","toprak":false,"taraflar":["nogay"],"t":"1644-01-01","b":"Kabarda seferi — Kafkas ve Nogay güçleri Kalmukları yendi","tur":"savas","onem":3,"dunya":2,"kapsam":"dis","etiket":["askeri","savas","ittifak","konu-askeri","konu-diplomasi"],"yer_id":"Stavropol–Kuma bozkırı","d":"1644'te Kalmuklar, Nogayları kendi yanlarına çekmek ve onları eski topraklarına döndürmek için Kabarda bölgesine sefer yaptılar. Kafkas topluluklarıyla Nogayların birleşik güçleri Kalmukları yenilgiye uğrattı. Ancak Kalmukların tehdit ve baskıları sürdü; aynı yıllarda Rus hükümeti bozkırın Nogaylardan arındırılması planını uygulamaya koydu.","kaynak":"nogaylar (TDV)","ic_not_birlesim":"KIRIM-3112 (30.12.2026), aynı olayın ikiz maddeleri birleştirildi; silinen: m-012446 1644-01-01 «Kalmuklar Nogayları geri çekmek için Kabarda'ya sefer yaptı» (kronoloji_cok_ince_misir_orta_asya.js); metni: «İdil'e yerleşen Kalmuklar, Nogayları kendi yanlarına çekmek ve onları eski topraklarına döndürmek için Kabarda bölgesine sefer düzenledi; Nogay yurdu İdil ile Kuban arasında Kalmuk baskısı altına girdi.»; kaynağı: TDV: nogaylar (NOGAYLAR) — '1644'te Kalmuklar, Nogaylar'ı kendi yanlarına çekmek ve onları eski topraklarına döndürmek için Kabarda bölgesine sefer yaptılar.'","kesinlik":"yil"},

{"kimlik":"m-013070","taraflar":["nogay"],"t":"1700-01-01","b":"Nogaylar dört ayrı ordaya bölünmüş hâlde Kırım'a bağlandı","tur":"bolunme","onem":3,"dunya":1,"kapsam":"dis","etiket":["siyaset","idari","konu-siyasi","konu-idari"],"yer_id":"Kuban Nogay bozkırı","d":"XVIII. yüzyıl başlarında Nogaylar daha da parçalandı: bir kısmı Kırım yarımadasında yaşarken Yedisan, Camboyluk, Bucak ve Kuban Nogayları Kırım Hanlığı'nın hâkimiyeti altındaydı. Osmanlı ile Rusya arasındaki Nogay meselesi bundan sonra Kırım meselesine bağlı olarak yürüdü.","kaynak":"nogaylar (TDV) — yıl YAKLAŞIK, kaynak 'XVIII. yüzyıl başlarında' diyor","kesinlik":"yil"},

{ taraflar: ["rusya"], kimlik:"m-014024","toprak":false,  t:"1783-07-01", b:"Suvarov kıyımı — Nogay direnişi ezildi", tur:"son", onem:5, dunya:3, kapsam:"dis",
  etiket:["askeri","isyan","sosyal","konu-askeri","konu-siyasi","konu-isyan","konu-sosyal"],
  yer_id:"Kuban Nogay bozkırı",
  d:"Kırım'ın Rusya denetimine sokulmasından sonra Nogaylar kendilerine yapılan muameleye tepki gösterdiler; 1783'te General Suvarov ve Leontyev kumandasındaki kuvvetler onları ağır bir yenilgiye ve kıyıma uğrattı. Nogay ordası siyasî bir varlık olarak bu tarihte sona erer; bundan sonrası göç tarihidir.",
  kaynak:"nogaylar (TDV) — ay YAKLAŞIK, kaynak yalnız yıl veriyor" },

{ taraflar: ["rusya", "osmanli"], kimlik:"m-015504","toprak":false,  t:"1850-01-01", b:"Kuban ve Stavropol Nogaylarının Osmanlı topraklarına göçü başladı", tur:"sosyal", onem:4, dunya:2, kapsam:"dis",
  etiket:["sosyal","goc","konu-sosyal","konu-demografi"],
  yer_id:"Stavropol–Kuma bozkırı",
  d:"XIX. yüzyılda Nogayların hayatını belirleyen en önemli olay göçtür ve Rus Çarlığı bunu özellikle teşvik etmiştir; sebepleri arasında Nogayların denetiminin güçlüğü ve verimli Nogay arazilerine el konulması sayılır. 1850'li yılların sonunda önce Kuban ve Stavropol Nogayları, ardından Tavrida (Kırım) Nogayları göç etmeye başladı.",
  kaynak:"nogaylar (TDV) — yıl YAKLAŞIK, kaynak '1850'li yılların sonu' diyor" },

{ taraflar: ["osmanli", "rusya"], kimlik:"m-015828","toprak":false,  t:"1865-01-01", b:"Kitlesel göç sona erdi — Nogaylar Anadolu'ya iskân edildi", tur:"sosyal", onem:4, dunya:2, kapsam:"dis",
  etiket:["sosyal","goc","konu-sosyal","konu-demografi"],
  yer_id:"", odak_yer:["Ankara", "Konya", "Kırşehir", "Sivas", "Adana"],
  d:"1865'e kadar kitleler hâlinde, sonra küçük kafilelerle devam eden göçle Nogaylar Anadolu'da Çukurova, Ankara, Konya, Kırşehir ve Sivas gibi bölgelere iskân edildiler. Bir bozkır konfederasyonunun nüfusunun büyük kısmı böylece Osmanlı toprağına taşındı; bugün Türkiye'deki Nogay yerleşimleri bu göçün ürünüdür.",
  kaynak:"nogaylar (TDV)" },

{ taraflar: ["sovyet-rusya"], kimlik:"m-017692","toprak":false,  t:"1922-04-01", b:"Nogay kurultayı Açikulak'ta toplandı — Dağıstan'da kalma kararı", tur:"siyaset", onem:3, dunya:1, kapsam:"ic",
  etiket:["siyaset","sosyal","konu-siyasi","konu-sosyal"],
  yer_id:"", odak_yer:["Stavropol–Kuma bozkırı", "Terek deltası (Kızlar)"],
  d:"Nogayların birinci kurultayı 1922'de Açikulak'ta yapıldı; aynı yılın Nisan ayındaki bir başka toplantıda yetkililer hangi bölgede kalmak istediklerini sordu ve Nogay temsilcileri Dağıstan topraklarında kalmayı tercih etti. Toplantıda kısmî özerklik vaadinde bulunuldu, ancak bu söz yerine getirilmedi.",
  kaynak:"nogaylar (TDV)" },

// === D) SİBİR HANLIĞI (1430-1598) ==========================================
// TDV sibir-hanligi + kucum-han. Tümen Hanlığı adıyla da bilinir.

{"taraflar":["altinorda"],"kimlik":"m-009356","toprak":true,"t":"1420-01-02","b":"Şeybânî Hacı Muhammed Tura’da hanlığın temelini attı","tur":"kurulus","onem":5,"dunya":2,"kapsam":"ic","etiket":["kurulus","hanedan","siyaset","konu-siyasi","konu-hanedan"],"yer_id":"Tümen (Çimgi-Tura)","d":"Toktamış'ın ölümünden (1405) sonra Altın Orda'nın doğu kısmına Cengiz Han'ın torunu Şeybân'ın soyundan gelenler hâkim oldu. Hanlığın kurucusu olarak Şeybânî Hacı Muhammed (1420-1430) ve oğlu Mahmutek (1430-?) kabul edilir. Merkezi Çimgi-Tura (bugünkü Tümen) olan bu yapı, 1420'lerin sonlarından itibaren Şeybânî Devleti içinde yarı bağımsız bir konum kazandı.","kaynak":"sibir-hanligi (TDV, madde: sibir-hanligi — içerik okundu, 2026-08-22)","ic_not_gezi":"metin yarı bağımsızlığı 1420’lerin sonuna koyar; atlas Sibir Hanlığı’nı 1430’dan gösterir · KIRIM-3112 (30.12.2026)","kesinlik":"yil"},

{"kimlik":"m-010099","toprak":false,"taraflar":["sibir-hanligi"],"t":"1481-01-01","b":"İbak Han, Büyük Orda Hanı Ahmed ile mücadeleye girdi","tur":"savas","onem":4,"dunya":2,"kapsam":"dis","etiket":["askeri","siyaset","hanedan","konu-askeri","konu-siyasi","konu-hanedan"],"yer_id":"Tümen (Çimgi-Tura)","d":"Mahmutek'in ardından kaynaklarda adı en çok geçen han Seyit-İbrahim'dir (İbak). Altın Orda'nın devamı sayılan Büyük Orda'nın hanı Ahmed'le mücadelesi, onun devrinin en önemli siyasî olaylarındandır. İbak Han ayrıca Kazan Hanlığı'ndaki taht kavgalarına faal olarak katıldı ve orada Rusların yayılmasına karşı başarılı bir siyaset izledi.","kaynak":"sibir-hanligi (TDV)","kesinlik":"yil"},

{ kimlik:"m-010134","toprak":false,  taraflar:["sibir-hanligi"], t:"1483-01-01", b:"İbak Han III. İvan ile ittifak antlaşması imzaladı", tur:"antlasma", onem:3, dunya:2, kapsam:"dis",
  etiket:["diplomasi","antlasma","ittifak","konu-diplomasi"],
  yer_id:"Tümen (Çimgi-Tura)",
  d:"İbak Han, Rus Knezi III. İvan'la dostluk kurup bir ittifak anlaşması imzaladı. Bir asır sonra Sibirya'yı fethedecek olan devletle ilk resmî bağ böyle kuruldu; kaynak, bu antlaşmaya rağmen Rusların Kazan ve Astarhan'ı aldıktan sonra dikkatlerini Sibirya'ya çevirdiğini kaydeder.",
  kaynak:"sibir-hanligi (TDV)" },

{"kimlik":"m-010241","toprak":false,"taraflar":["sibir-hanligi"],"t":"1493-01-01","b":"İbak Han öldürüldü — taht Şeybânîlerden Tayboğa soyuna geçti","tur":"hanedan","onem":4,"dunya":1,"kapsam":"ic","etiket":["hanedan","kriz","siyaset","taht-kavgasi","konu-siyasi","konu-kisiler","konu-hanedan"],"yer_id":"Tümen (Çimgi-Tura)","d":"İbak Han 1493'te Muhammed Tayboğa tarafından öldürüldü ve Tümen Hanlığı tahtı Şeybânîlerden Tayboğa soyuna mensup hanların eline geçti. Cengiz soyundan olmayan bir hânedanın tahta çıkması, hanlığı Orta Asya'daki Şeybânîlerden nisbeten bağımsız hâle getirdi.","kaynak":"sibir-hanligi (TDV)","ic_not_birlesim":"KIRIM-3112 (30.12.2026), aynı olayın ikiz maddeleri birleştirildi; silinen: m-010238 1493-01-01 «İbak Han öldürüldü; Tümen/Sibir tahtı Şeybânîlerden Tayboğa soyuna geçti» (kronoloji_cok_ince_misir_orta_asya.js); metni: «Büyük Orda hanı Ahmed'le mücadele eden (1481) ve Moskova ile ittifak kuran (1483) İbak Han, Muhammed Tayboğa tarafından öldürüldü; hanlık tahtı Şeybânî soyundan Tayboğa soyuna geçti.»; kaynağı: TDV: sibir-hanligi (SİBİR HANLIĞI) — 'Ancak 1493'te Muhammed Tayboğa tarafından öldürüldü, böylece Tümen Hanlığı tahtı Şeybânîler'den Tayboğa soyuna mensup hanların eline geçti.'"},

{ kimlik:"m-010266","toprak":false,  taraflar:["sibir-hanligi"], t:"1495-01-01", b:"Başşehir İsker'e taşındı — hanlık artık Sibir Hanlığı", tur:"idari", onem:5, dunya:2, kapsam:"ic",
  etiket:["idari","siyaset","konu-siyasi","konu-idari"],
  yer_id:"Tobolsk (İsker)",
  d:"Muhammed Tayboğa başşehrini Sibir (Tatarcası İsker, yani eski kale) şehrine taşıyınca hanlık Sibir Hanlığı adıyla anılmaya başlandı. Buradaki halka, hanlığa ve sonradan bütün bölgeye verilen Sibir adı, bir Türk kavmi olan Sabirlerden gelmektedir. Yani bugünkü Sibirya coğrafyasının adı bu başşehir değişikliğinden doğmuştur.",
  kaynak:"sibir-hanligi (TDV) — yıl YAKLAŞIK, kaynak taşınmayı 1493 sonrasına koyup gün vermiyor", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [teyit]: çift teyit (yıl): TDV (1493 sonrası) + İsker makalesi (1495) ile Karakulak (İbak dönemi sınırı 1495) 1495'i destekliyor; yıl 1495 olarak yazılı, gün kaynakta yok. İbak'ın ölüm yılı için 1495 ile 1493 arası yaklaşıklık TDV'de 'yaklaşık' diye beyanlı; makale 1495'i açık yazıyor. [k2: İsker arkeoloji makalesi, Uluslararası Türk Dünyası Arkeolojik Araştırmalar Dergisi 6/2 (2023) https://dergipark.org.tr/tr/download/article-file/2850354 ('1495 yılında Taybuga kökenli Muhammed Bey İbak Han'ı öldürerek devletin merkezini Çimgi-Tura'dan İsker'e taşımıştır'); Karakulak 2019 (Sibir Hanlığı 1464-1495 İbak dönemi)]" },

{"kimlik":"m-011235","toprak":true,"taraflar":["sibir-hanligi"],"t":"1552-11-01","b":"Ediger Han Moskova'ya elçi gönderip Rus hâkimiyetine girmek istediğini bildirdi", "ic_not_b":"LAB-3112 düzeltme: «hâkimiyetini kabul etti» → «hâkimiyetine girmek istediğini bildirdi»; dayanak: d ve k: TDV sibir-hanligi «Moskova'ya elçi gönderip Rus çarının hâkimiyetine girmek istediğini bildirdi»; silinen ikiz: «hâkimiyetini tanımak istedi»","tur":"diplomasi","onem":4,"dunya":2,"kapsam":"dis","etiket":["diplomasi","siyaset","ekonomi","konu-siyasi","konu-diplomasi","konu-ekonomi"],"yer_id":"Tobolsk (İsker)","d":"1552'de Kazan'ın düşüşünün ardından Ediger (Yâdigâr) Han, bir yandan yaklaşan Rus tehlikesini azaltmak, bir yandan da Şeybânîlerin baskısına karşı koyabilmek için Moskova'ya elçi gönderip Rus çarının hâkimiyetine girmek istediğini bildirdi. IV. İvan teklifi kabul etti ve bölge halkını vergiye bağladı. Çarın yarlığına göre vergiye tâbi nüfus 40.000 kişiydi; hanların askerî birlikleri ise ancak 1000-2000 kişi kadardı.","kaynak":"sibir-hanligi (TDV) — ay YAKLAŞIK, kaynak 'daha 1552'de' diyor","ic_not_birlesim":"KIRIM-3112 (30.12.2026), aynı olayın ikiz maddeleri birleştirildi; silinen: m-011213 1552-01-01 «Ediger Han Moskova'ya elçi gönderip Rus çarının hâkimiyetini tanımak istedi» (kronoloji_cok_ince_misir_orta_asya.js); metni: «Tayboğa soyundan Ediger Han, yaklaşan Rus tehlikesini azaltmak ve Şeybânîlerin baskısına karşı koyabilmek için Moskova'ya elçi gönderip çarın hâkimiyetine girmek istediğini bildirdi; IV. İvan'ın yarlığında vergiye tâbi nüfus 40.000 olarak yazıldı.»; kaynağı: TDV: sibir-hanligi — 'Daha 1552'de Ediger (Yâdigâr) Han … Moskova'ya elçi gönderip Rus çarının hâkimiyetine girmek istediğini bildirdi.'"},

{"taraflar":["sibir-hanligi"],"kimlik":"m-011408","toprak":true,"t":"1563-01-01","b":"Küçüm Han İsker'i ele geçirdi — Şeybânî hânedanı geri döndü","tur":"hukumdar","onem":5,"dunya":2,"kapsam":"ic","etiket":["hanedan","hukumdar","askeri","konu-askeri","konu-hanedan"],"yer_id":"Tobolsk (İsker)","d":"Ediger Han'ın Moskova'ya tâbiiyet teklifi üzerine 1563'te Şeybânî Küçüm Han, halkın desteğiyle İrtiş üzerindeki İsker şehrinin ve Batı Sibir Hanlığı'nın idaresini ele geçirdi. Tayboğa soyundan gelen hanlara karşı kazandığı bu başarıyla Cengizli hânedanı tahta döndü. Küçüm, İrtiş ve Tobol Tatarlarıyla Baraba çölündeki Tatarları da hâkimiyeti altına aldı.","kaynak":"kucum-han (TDV, madde: kucum-han — içerik okundu, 2026-08-22) + sibir-hanligi","ic_not":"16.12 YENİ-DÜNYALAR DENETİMİ [teyit]: çift teyit: TDV + Karakulak 2019 + İsker makalesi (2023): 1563 yılı üç kaynakta aynı. Gün/ay hiçbirinde yok (YYYY-01-01 uygun). Konvansiyon: Miladi yıl, takvim farkı yıl hassasiyetinde etkisiz. [k2: Karakulak 2019 (Yadigâr ve Bekbulat 1563'te Küçüm tarafından öldürüldü) s.~276 https://dergipark.org.tr/tr/download/article-file/891110; İsker arkeoloji makalesi, Uluslararası Türk Dünyası Arkeolojik Araştırmalar Dergisi 6/2 (2023), https://dergipark.org.tr/tr/download/article-file/2850354 (1563'te Yadigâr Ahmet Giray ve Küçüm'e yenildi, yönetim yeniden Şeybanîlere geçti)]","ic_not_birlesim":"KIRIM-3112 (30.12.2026), aynı olayın ikiz maddeleri birleştirildi; silinen: m-025282 1563-01-01 «Şeybânî Küçüm Han Tayboğa soyunu yenip tahtı ele geçirdi» (devletler.js)","kesinlik":"yil"},

{ kimlik:"m-011513","toprak":false,  taraflar:["sibir-hanligi"], t:"1570-01-01", b:"Küçüm Han Kazan'dan din âlimleri getirtti — Sibirya'nın İslâmlaşması", tur:"din", onem:4, dunya:2, kapsam:"ic",
  etiket:["din","kultur","sosyal","konu-din","konu-kultur","konu-sosyal"],
  yer_id:"Tobolsk (İsker)",
  d:"Küçüm Han ülkesini imar ederken bölgede yaşayan halkların Şamanizm ve Mecûsîlik inançları yerine İslâmiyet'in yayılmasına çalıştı ve bu iş için Kazan'dan pek çok din âlimi getirtti. Bu konuda babası aracılığıyla kardeşi Ahmed Giray'ın ya da Buhara Hanı Abdullah'ın kendisine yardımcı olduğu rivayet edilir. Batı Sibirya'nın müslüman Tatar kimliği bu siyasetin ürünüdür.",
  kaynak:"kucum-han (TDV) — yıl YAKLAŞIK, kaynak dönemi verip gün vermiyor" },

{ kimlik:"m-011547","toprak":true,  taraflar:["sibir-hanligi"], t:"1572-01-01", b:"Küçüm Han Ruslara vergi ödemeyi kabul etti", tur:"antlasma", onem:2, dunya:1, kapsam:"dis",
  etiket:["diplomasi","ekonomi","konu-diplomasi","konu-ekonomi"],
  yer_id:"Tobolsk (İsker)",
  d:"1569 yılından itibaren artan Rus baskıları karşısında Küçüm Han 1572'de vergi ödemeyi kabul etti. Bu tâbiiyet bir yıl bile sürmedi; ertesi yıl han çarlık elçisini öldürtecek ve ilişkiler tamamen kesilecekti.",
  kaynak:"kucum-han (TDV)", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [celiski]: Çelişki (anlam): Gür 2021, Küçüm'ün 1572'de 'Rusya'nın kendi meseleleriyle ilgilendiği bir dönemde Moskova'ya vergi vermeyi bıraktığını' yazıyor; atlas maddesi 1572'de 'Ruslara vergi ödemeyi kabul etti' diyor (ters yön). Yıl aynı, olayın yönü çelişiyor. Hangisi doğru TDV gövdesine ve ikinci bir akademik kaynağa (Kurat-Temir 1976, Ünal 2015) bakılarak hakemle çözülmeli: 'okunmadı'. [k2: Gür, Selcen, 'Yermak Timofeyeviç'in Rusya'nın Sibirya'daki Hâkimiyet Figürü Olarak Topluma Kabul Ettirilmesinde Sanatın Kullanımı', AHBV Edebiyat Fakültesi Dergisi (HEFAD) 4 (2021), s. 63-73 (Ünal 2015, Kurat-Temir 1976'ya dayanan ikincil anlatım; sanat tarihi makalesi, kronoloji için zayıf dayanak); https://dergipark.org.tr/en/download/article-file/1626429] ÖNERİ (uygulanmadı, karar KASA/Emre): b'nin yönü (kabul etti / bıraktı) teyit edilmeden değiştirilmemeli; öneri: TDV kucum-han gövdesini ve Ünal 2015 s. 616'yı yeniden oku. · LAB2-3112: Yön: kabul (Topsakal-Yılmaz 2021, İÜ Tarih Dergisi 75). Yıl çelişkisi: Topsakal-Yılmaz 1571, TDV kucum-han 1572 (TDV esas). Kopuş 20 Temmuz 1573 (Mametkul'un Çusova baskını, Çebukov heyetinin öldürülmesi). Gür 2021'in '1572'de vergiyi bıraktı' ifadesi desteklenmiyor." },

{ kimlik:"m-011566","toprak":false,  taraflar:["sibir-hanligi"], t:"1573-01-01", b:"Çarlık elçisi öldürüldü, Muhammed Kul Perm'e gönderildi", tur:"savas", onem:4, dunya:2, kapsam:"dis",
  etiket:["askeri","diplomasi","kriz","konu-askeri","konu-siyasi","konu-diplomasi","konu-kisiler"],
  yer_id:"Perm",
  d:"Küçüm Han 1573'te çarlık elçisini öldürttü ve en güvendiği adamı Muhammed Kul'u Perm üzerine gönderdi; böylece Rusya ile Sibir Hanlığı arasındaki ilişkiler tamamen kesildi. Rus çarı Sibir'in Moskova'ya uzaklığı sebebiyle üzerine gidemedi. Perm bölgesindeki bu akın, Stroganov ailesinin sekiz yıl sonra Yermak'ı tutmasının doğrudan gerekçesi olacaktı.",
  kaynak:"kucum-han (TDV)", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [teyit]: çift teyit (yıl): TDV + Aça 2020 (1573'te Küçüm'ün yeğeni Mametkul'un baskınları); Karakulak ise 1572/1573 sıralamasında farklı vurgular. Elçinin öldürülmesi olayı ve 'Perm üzerine gönderildi' ayrıntısı bu iki makalede ayrıca okunmadı; yıl 1573 uyumlu, olay ayrıntısı TDV'ye bağlı. Karakulak'ın 6 Ağustos 1572 Stroganov gramotasını (Rus devleti müdahale izni) kaydetmesi 1572-1573 yılını yaklaşıklık sınırı olarak gösterir. [k2: Karakulak 2019 s.~275 ('1573'de Stroganovların talebiyle ...' ); Aça 2020 (1573 Stroganovlar ile Sibir Hanlığı arasında aktif savaş; Mametkul Rus yerleşimlerine saldırdı) https://dergipark.org.tr/tr/download/article-file/1178521]" },

{ kimlik:"m-011705","toprak":false,  taraflar:["sibir-hanligi"], t:"1581-07-01", ic_not_t:"LAB-3112c (sayfa görülmedi, geri dönüş): t değişmedi, kesinlik ay; aday: Temmuz 1581; TDV/kucum-han denenmedi (site 403 veriyor); kayıttaki dayanak: kucum-han (TDV)", kesinlik:"ay", b:"Babahasan çarpışması — tüfekli Kazaklar karşısında ilk yenilgi", tur:"savas", onem:4, dunya:2, kapsam:"dis",
  etiket:["askeri","savas","teknoloji","konu-askeri","konu-bilim"],
  yer_id:"Tobolsk (İsker)",
  d:"Temmuz 1581'de Babahasan köyü yakınında beş gün süren çarpışmada Küçüm'ün kuvvetleri, ateşli silâhlarla donatılmış Rus Kazaklarına karşı koyamadı. Perm bölgesinde büyük topraklara sahip Stroganov ailesi, kürk elde etmek amacıyla Yermak başkanlığındaki birliği Küçüm'ün üzerine göndermişti.", ic_not_d:"⚠️ Seferin başlangıcı kronoloji_rusya.js'te 1581-09-01 olarak ZATEN var; bu madde ilk muharebedir.",
  kaynak:"kucum-han (TDV)" },

{ kimlik:"m-011712","toprak":true,  taraflar:["sibir-hanligi"], t:"1581-09-14", b:"Yermak Atık şehrini istilâ etti", tur:"savas", onem:2, dunya:1, kapsam:"dis",
  etiket:["askeri","isgal","konu-askeri"],
  yer_id:"Tobolsk (İsker)",
  d:"Yermak, Karaça Kül gölü yakınındaki Karaça şehrini aldıktan sonra 14 Eylül 1581'de küçük bir şehir olan Atık'ı istilâ etti. Bu ilerleyiş, İrtiş boyundaki yerleşimlerin birbiri ardına düşmesinin başlangıcıdır.",
  kaynak:"kucum-han (TDV)", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [celiski]: 14 Eylül 1581 'Atık şehri' günü yalnız TDV'de; okunan hiçbir akademik kaynak bu günü vermedi. Yermak seferinin 1581 mi 1582 mi başladığı Skrynnikov-sonrası literatürde 1582 (Aça: 1 Eylül 1582 hareket; Forsyth dipnotu); Karakulak 2019 kronik geleneğiyle 1581 (Yesipov 7089). 1 Eylül 1582 hareket doğruysa 14 Eylül 1581 olamaz. Gün okunmadı, çelişki beyan. [k2: Forsyth 1992 ss.29-30 (Yermak 1581 sonbahar çıkış, Ekim 1582 Sibir'in alınışı; Skrynnikov 1582 dipnotu); Aça 2020 (1 Eylül 1582 hareket)] ÖNERİ (uygulanmadı, karar KASA/Emre): Yok (m-011713 ile birlikte karar)." },

{ kimlik:"m-011713","toprak":false,  taraflar:["sibir-hanligi"], t:"1581-10-23", b:"Çuaş Burnu Savaşı — Küçüm'ün ordusu dağıldı", tur:"savas", onem:5, dunya:3, kapsam:"dis",
  etiket:["askeri","savas","toprak-kayip","konu-askeri"],
  yer_id:"Tobolsk (İsker)",
  d:"Tobol deltasından 2 km yukarıda, İrtiş'in doğu kıyısındaki Çuaş burnunda iki taraf karşılaştı; ilk çarpışmada üstünlük sağlanamadı, ancak 23 Ekim'deki ikinci savaşta Küçüm'ün kuvvetleri bozguna uğradı ve dağıldı. Han 25 Ekim gecesi ailesiyle İsker'den ayrıldı, Yermak ertesi gün şehre girdi. Rusya'nın Asya'ya açılışı bu muharebeyle başlar.",
  kaynak:"kucum-han (TDV)", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [celiski]: YIL ÇELİŞKİSİ (Yermak bloğu): TDV 'Küçüm Han' maddesi savaşı 23 Ekim 1581'e koyuyor. Forsyth (Cambridge 1992) seferin 1581 sonbaharında çıktığını ama Tatar başkenti Sibir'in ve İrtiş savaşının Ekim 1582'de olduğunu yazar ve dipnotta Skrynnikov'un (1986) 1582 dediğini kaydeder; Aça (2020) Chusovaya'dan hareketi 1 Eylül 1582 ve Kaşlık savaşını 26 Ekim 1582 verir; Karakulak (2019) kroniklere uyup İsker girişini 26 Ekim 1581 yazar (Yesipov kroniği 7089/1581). Yani kaynaklar 1581 (eski kronik gelenek, TDV, Karakulak) ve 1582 (Skrynnikov okulu, Forsyth, Aça) diye ikiye ayrılıyor; gün (23 Ekim) yalnız TDV ve kronik geleneğinde var, Forsyth günü vermiyor. Takvim: yıl 1582 doğruysa olay 1582-10-15 sonrasında kalır ve Rus kaynağı Jülyendir (+10 gün): 23 Ekim 1582 Jülyen = 2 Kasım 1582 Gregoryen; 26 Ekim (Aça'nın savaş günü) = 5 Kasım. 'Hakemli karar' kuralı: TDV'ye karşı bağımsız iki akademik kaynak (Forsyth + Skrynnikov-izli Aça) 1582 diyor ama ikisi de 23 Ekim gününü teyit etmiyor; Skrynnikov'un kendi metni (Russian History 13/1, 1986) okunamadı. Bu yüzden düzeltme uygulanmadı, çelişki beyan ediliyor. [k2: James Forsyth, A History of the Peoples of Siberia: Russia's North Asian Colony 1581-1990 (Cambridge UP, 1992), 'Siberia Invaded' bölümü ss. ~29-30 (+ s.30 dipnot: R. G. Skrynnikov, Sibirskaya ekspeditsiya Yermaka, 2. bs., Novosibirsk 1986, ss. 168-9, 249-50); Mehmet Aça, İdil-Ural Araştırmaları Dergisi 2/1 (2020) s.111-132 https://dergipark.org.tr/tr/download/article-file/1178521; Mesut Karakulak, Çanakkale Araştırmaları Türk Yıllığı 17/27 (2019) s.273-296 https://dergipark.org.tr/tr/download/article-file/891110; Forsyth: https://archive.org/details/james-forsyth-a-history-of-the-peoples-of-siberia-russias-north-asian-colony-1581-1990-1992_202601] ÖNERİ (uygulanmadı, karar KASA/Emre): t: 1581-10-23 -> 1582-11-02 (Jülyen 23 Ekim 1582 + 10 gün) ADAY; yıl 1581->1582 (Forsyth+Skrynnikov+Aça), gün için Skrynnikov 1986 veya Solodkin 'Ermakovo vzyatie Sibiri' (2010) okunmadan değiştirme. Aynı blok: m-011712 (14 Eylül 1581 Atık), m-011705 (Temmuz 1581 Babahasan), m-011715 (22 Aralık 1581 heyet; Aça: heyet 1583 yazında Moskova'ya vardı, çar yardımı 1583) birlikte 1582 kaymasına tabidir." },

{ kimlik:"m-011715","toprak":true,  taraflar:["sibir-hanligi"], t:"1581-12-22", b:"Yermak Moskova'ya heyet gönderip Sibirya'yı çara sundu", tur:"diplomasi", onem:4, dunya:3, kapsam:"dis",
  etiket:["diplomasi","siyaset","toprak-kazanc","konu-askeri","konu-siyasi","konu-diplomasi"],
  yer_id:"Tobolsk (İsker)",
  d:"Yermak 22 Aralık 1581'de Moskova'ya bir heyet göndererek çardan Sibirya'yı yönetecek bir kişi istedi; böylece hem fethettiği toprakları Rusya'ya bağlamayı hem de kendisini affettirmeyi planlıyordu. Çar İvan, 10 Mayıs 1583'te vali düzeyinde bir yönetici ve silâhlı güç gönderdi. Bir kaçak Kazak reisinin şahsî seferi, böylece devlet siyaseti hâline geldi.",
  kaynak:"kucum-han (TDV)", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [celiski]: 22 Aralık 1581 günü okunan kaynaklarda yok. Aça (2020) Yermak'ın heyetini 1583 baharında gönderdiğini ve 1583 yazında Moskova'ya vardığını yazar (1582 hareket kronolojisi); Karakulak (2019) Kasım 1582 tarihli çar gramotasından söz eder (yani 1581 sonunda heyet yok). TDV'nin 22 Aralık 1581'i 1581-başlangıç kronolojisine bağlı. [k2: Aça 2020 (heyet 1583 yazında Moskova'ya vardı; çar 1583'te destek gönderdi), Karakulak 2019 (Kasım 1582 tarihli gramota)] ÖNERİ (uygulanmadı, karar KASA/Emre): m-011713 kararına bağla; tek başına dokunma." },


{ kimlik:"m-011761","toprak":true,  taraflar:["sibir-hanligi"], t:"1586-07-29", b:"Ruslar Çimgi-Tura yakınında Tümen'i kurdu", tur:"idari", onem:4, dunya:2, kapsam:"dis",
  etiket:["askeri","idari","toprak-kayip","konu-askeri","konu-idari"],
  yer_id:"Tümen (Çimgi-Tura)",
  d:"Rus askerleri 29 Temmuz 1586'da, Tatarların Çimgi-Tura dedikleri şehrin yanına yerleşti ve burada Tümen'i kurdu; Tobolsk ertesi yıl, 1587'de kuruldu. Küçüm Han ile rakibi Sayedek'in çatışması bu yerleşmeyi kolaylaştırdı.",
  kaynak:"kucum-han (TDV) · J. Forsyth, A History of the Peoples of Siberia (1992), s. 33 · I. L. Man'kova (SO RAN), s. 67: Tobolsk 1587", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [celiski]: ÇELİŞKİ: başlık Tümen ve Tobolsk'u aynı yıla (1586) koyuyor; Forsyth Tyumen 1586, Tobolsk 1587 der. 29 Temmuz 1586 günü yalnız TDV'de; Rus kaynak özetinde 29 Temmuz 1586 Tyumen'in kuruluşu olarak geçer (özet, doğrudan okunmadı). 29 Temmuz 1586 Jülyen ise Gregoryen 8 Ağustos 1586; 1582-10-15 sonrası olduğu için Gregoryen yazılmalı. Not: İsker makalesi 1588'i 'şehrin merkezî Rus kuvvetlerince ele geçirildiği yıl' olarak veriyor (Tobolsk kuruluşu 1587 ile ilişkisi belirsiz). [k2: Forsyth 1992 s.33 ('Tyumen was built near the ruins of Chimgi-tura in 1586, followed by Tobolsk near the site of Sibir in 1587'); İsker makalesi (2023) 1586'dan itibaren Rus kuvvetlerinin batıya yöneldiği, 1588'de şehrin ele geçtiği] ÖNERİ (uygulanmadı, karar KASA/Emre): b: 'Tümen ve Tobolsk kuruldu' ayrılmalı: Tyumen 1586 (gün 29 Temmuz Jülyen = 8 Ağustos Gregoryen, kaynak teyidi gerekir), Tobolsk 1587 (ayrı madde; Forsyth). Tobolsk için gün okunmadı.", ic_not_b:"LAB2-3112 düzeltme: önceki «Tara yakınına yerleşti; Tümen ve Tobolsk kurul»; dayanak: Tobolsk 1587'de kuruldu (Man'kova, СО РАН; Forsyth 1992 s. 33; SNL): başlıktaki 1586 yalnız Tümen için geçerli. Tümen Çimgi-Tura harabesi yanında kuruldu (Forsyth; Topsakal-Yılmaz 2021: 'Çimgi-Tura (Bugünkü Tümen)'); d'deki 'Tara' Tura'nın yanlışıdır. 29 Temmuz 1586 günü yalnız TDV'de, takvimi belirsiz.", ic_not_d:"LAB2-3112 düzeltme: önceki «da Tara'ya yakın bir yere, Tatarların Çinki dedikleri şehrin yanına yerleşti; ardından Ruslar bölgede kalıcı olmak için Tümen ve Tobolsk şehirlerini kurdular»; dayanak: Tobolsk 1587'de kuruldu (Man'kova, СО РАН; Forsyth 1992 s. 33; SNL): başlıktaki 1586 yalnız Tümen için geçerli. Tümen Çimgi-Tura harabesi yanında kuruldu (Forsyth; Topsakal-Yılmaz 2021: 'Çimgi-Tura (Bugünkü Tümen)'); d'deki 'Tara' Tura'nın yanlışıdır. 29 Temmuz 1586 günü yalnız TDV'de, takvimi belirsiz." },

{ kimlik:"m-011818","toprak":false,  taraflar:["sibir-hanligi"], t:"1591-08-01", b:"Küçüm'ün ordusu dağıtıldı, oğlu Ebülhayr esir alındı", tur:"savas", onem:3, dunya:1, kapsam:"dis",
  etiket:["askeri","savas","konu-askeri"],
  yer_id:"Tobolsk (İsker)",
  d:"Ruslar 8 Temmuz 1591'de Küçüm Han'ın üzerine yürüdü; 1 Ağustos'ta başlayan kısa çarpışmada hanın askerlerinin birçoğu öldü, bir kısmı esir alındı. Esirler arasında Küçüm'ün Ebülhayr adındaki bir oğlu ile iki hanımı da vardı. Buna rağmen han kendini yenilmiş saymadı ve fırsat buldukça saldırılarını sürdürdü.",
  kaynak:"kucum-han (TDV)", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [teyit]: çift teyit (yalnız YIL): TDV + Karakulak 2019: 1591'de Koltsov-Masalski seferinde Küçüm'ün oğlu Ebulhayr esir. 1 Ağustos günü Karakulak'ta yok. 1591 Jülyen (1582-10-15 sonrası): 8 Temmuz ve 1 Ağustos Jülyen olabilir; Gregoryen karşılık +10 gün (11 Temmuz değil 18 Temmuz; 1 Ağustos -> 11 Ağustos). TDV günlerinin takvimi belirtilmemiş. [k2: Karakulak 2019 s.~38 dn. (1591'de Voyvoda Koltsov-Masalski'nin seferinde Ebulhayr/Abdul-Hair esir düştü) https://dergipark.org.tr/tr/download/article-file/891110] ÖNERİ (uygulanmadı, karar KASA/Emre): Gün takvimi belirsiz: 1591-08-01 Jülyen ise 1591-08-11 (Gregoryen). Kaynak günü okunmadan değiştirme." },

{"kimlik":"m-011828","toprak":true,"taraflar":["sibir-hanligi"],"t":"1592-01-01","b":"Pilim ve Surgut kuruldu — kale hattı kuzeye uzandı","tur":"idari","onem":3,"dunya":1,"kapsam":"dis","etiket":["idari","askeri","konu-askeri","konu-idari"],"yer_id":"Surgut","d":"Ruslar 1592'de Pilim ve Surgut gibi yeni şehirlerin inşasına başladı. Bu, bölgede Küçüm'e karşı stratejik konumlarının güçlenmesi anlamına geliyordu; kürk ticaretinin kuzey kolu böylece doğrudan devlet kontrolüne girdi.","kaynak":"kucum-han (TDV)","ic_not":"16.12 YENİ-DÜNYALAR DENETİMİ [celiski]: ÇELİŞKİ: Forsyth Berezov'u 1593'e, Surgut'u 1594'e koyar; TDV üçünü 1592'ye koyuyor. Rus akademik literatürde (bir Tümen Üniversitesi makalesi özeti) Berezov için 1593/1594 tartışması var; Pelym 1592 de yaygın. Tek akademik kaynak okundu, TDV ile çelişkide ikinci bağımsız kaynak okunmadı. [k2: Forsyth 1992 s.~35 (Berezov 1593, Obdorsk iki yıl sonra; Surgut 1594)] ÖNERİ (uygulanmadı, karar KASA/Emre): Yok; ikinci kaynak (örn. Zuev/Miller veya BRE tam metin) okunana dek 1592'yi 'çelişkili' beyan et. Aynı kayıttaki cok_rusya madde m-011867 (Obdorsk 1595) ile Forsyth uyumlu. · KURBIT-0101: Berezov 1593'e ayrıldı (m-995322; V. D. Puzanov, «Березов: город и гарнизон на севере Сибири», Vestnik ugrovedeniya 2 (17), 2014, s. 121 (okundu); I. D. Gorşkov ve ark., Vestnik SurGPU 3 (96), 2025, s. 119 (okundu)); Surgut'un yılı ayrıca sınanmadı","kesinlik":"yil"},


{"taraflar":["sibir-hanligi","rusya"],"kimlik":"m-011924","toprak":true,"t":"1598-08-20","b":"Küçüm Han'ın son savaşı — Sibir Hanlığı sona erdi","tur":"son","onem":5,"dunya":3,"kapsam":"dis","etiket":["askeri","savas","son","konu-askeri","konu-siyasi"],"yer_id":"Baraba bozkırı","d":"4 Ağustos 1598'de Tara'dan başlayan harekâtla Küçüm, bugünkü Novosibirsk yakınlarında kuşatıldı; 20 Ağustos'taki son savaşta yenildi ve oğlu Gali ile birkaç taraftarı yanında kaçmayı başardı. Ölenler arasında oğlu Kanay ile iki torunu vardı, esirlerin bir kısmı kurşuna dizildi, kalanları asıldı. Hanın ailesi Moskova'ya gönderildi ve Sibir Hanlığı siyasî bir varlık olarak bitti.","kaynak":"kucum-han (TDV)","ic_not":"16.12 YENİ-DÜNYALAR DENETİMİ [teyit]: çift teyit (yalnız YIL ve OLAY): TDV + Karakulak 2019 + Forsyth 1992 1598'de Küçüm'ün son yenilgisini ve Voyeykov seferini aynı yıla koyuyor. 20 Ağustos günü okunan akademik kaynaklarda YOK; Rus kaynakları tarihi Jülyen verir (20 Ağustos 1598 Jülyen = 30 Ağustos 1598 Gregoryen), TDV'nin 20 Ağustos'unun hangi takvimde olduğu belirtilmemiş. 'Sibir Hanlığı siyasî varlık olarak bitti' yorumu tartışmalı: Forsyth 'political entity beyond repair' diyor; 1598 sonrası Küçüm torunlarının direnişi 1670'lere uzanır. [k2: Karakulak 2019 s.~291 (1598'de Andrey Voyeykov komutasında Ruslar Küçüm'ü saf dışı bıraktı; oğlu Kanay öldü) https://dergipark.org.tr/tr/download/article-file/891110; Forsyth 1992 s.34 ('final defeat on the ageing Kuchum in the Baraba steppe in 1598'); Dergipark 4415635 (2025) 1582-1598 işgal süreci] ÖNERİ (uygulanmadı, karar KASA/Emre): Gün için Gregoryen karşılığı doğrulanana dek t korunur ama ic_not'a 'gün Jülyen olabilir, +10 gün' uyarısı eklenmeli. 1598-08-20 Jülyen ise 1598-08-30 olmalı (Skrynnikov/Voyeykov raporu okunmadan değiştirme).","ic_not_birlesim":"KIRIM-3112 (30.12.2026), aynı olayın ikiz maddeleri birleştirildi; silinen: m-025440 1598-08-20 «Küçüm Han'ın son yenilgisi — hanlık sona erdi, Batı Sibirya Rusya'ya geçti» (devletler.js); kaynağı: TDV İslâm Ansiklopedisi, Küçüm Han maddesi, https://islamansiklopedisi.org.tr/kucum-han («20 Ağustos 1598» son yenilgi)"},

{ taraflar: ["nogay"], kimlik:"m-011970","toprak":false,  t:"1601-01-01", b:"Küçüm Han Nogayların yanında öldürüldü", tur:"olum", onem:3, dunya:1, kapsam:"ic",
  etiket:["hanedan","olum","konu-kisiler","konu-hanedan"],
  yer_id:"", odak_kimlik:["nogay"],
  d:"1598 çarpışmasından sonra kaynaklarda Küçüm Han'la ilgili bilgi yer almaz; sınırlı bilgiler onun Nogayların yanına gittiğini ve kısa zaman sonra Nogaylar tarafından öldürüldüğünü söyler. Ebülgazi Bahadır Han, kırk yıl padişahlık yapıp Rus istilâsının ardından Mangıt halkının yanına kaçtığını ve orada öldüğünü yazar. Ölüm tarihi kesin değildir.", ic_not_d:"kaynak yıl vermez",
  kaynak:"kucum-han (TDV) — tarih YAKLAŞIK ve kaynak kesin gün vermiyor, 'kısa bir zaman sonra' diyor", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [teyit]: Çift teyit (yıl): UNESCO V (Sibir bölümü) 'with the death of Küchüm Khan in 1601, the khanate of western Siberia ceased to exist'. 'Nogayların yanında' ayrıntısı UNESCO'da yok: 'okunmadı'. Yıl 1601 iki kaynakta uyumlu; gün yok, 1601-01-01 yıl hassasiyeti. [k2: Adle, C.; Habib, I. (ed.), History of Civilizations of Central Asia, cilt V: Development in contrast: from the sixteenth to the mid-nineteenth century, UNESCO, Paris 2003 (ISBN 978-92-3-103876-1); tam metin okundu: https://archive.org/details/history-of-civilizations-of-central-asia-v.-5-kashmir-treasure]" },

{ kimlik:"m-011800","toprak":false,  taraflar:["sibir-hanligi"], t:"1590-01-02", b:"Seyfi Çelebi Küçüm Han'ı Osmanlı sarayına tanıttı", tur:"kultur", onem:2, dunya:1, kapsam:"dis",
  etiket:["kultur","diplomasi","edebiyat","konu-diplomasi","konu-kultur","konu-imar"],
  yer_id:"Tobolsk (İsker)",
  d:"998 (1590) yılında eserini kaleme alan defterdar Seyfi Çelebi, Küçüm Han'dan bahsederken onun Kazak taifesinden Tura vilâyetinin padişahı olduğunu, Cengiz Han neslinden geldiğini, müslüman olup Hanefî mezhebine mensup bulunduğunu belirtir. Bu kayıt, Sibirya'daki mücadeleden Osmanlı sarayının da haberdar olduğunu gösteren tek çağdaş Osmanlı belgesidir.",
  kaynak:"kucum-han (TDV — Seyfi Çelebi, L'ouvrage de Seyfī Çelebī, s. 89)" },

{ taraflar: ["rusya"], kimlik:"m-012016","toprak":true,  t:"1604-01-01", b:"Sibirya'nın zaptı tamamlandı — çarın unvanına yeni bir ibare eklendi", tur:"idari", onem:4, dunya:3, kapsam:"dis",
  etiket:["idari","siyaset","toprak-kazanc","konu-askeri","konu-siyasi","konu-idari"],
  yer_id:"Mangazeya",
  d:"Sibirya'nın tamamen zaptı 1593-1604 yıllarında tamamlandı; bundan sonra Rus çarının unvanına bütün Sibirya topraklarının hükümdarı ibaresi eklendi. Bir unvan değişikliği, Moskova'nın bir Avrupa knezliğinden bir Asya imparatorluğuna dönüşmesinin resmî kaydıdır.",
  kaynak:"sibir-hanligi (TDV)" },

{ kimlik:"m-011370","toprak":false,  taraflar:["sibir-hanligi"], t:"1560-01-02", b:"Sibir Hanlığı'nın ticaret ağı: Orta Asya'dan kumaş, hanlıktan kürk", tur:"ekonomi", onem:3, dunya:1, kapsam:"ic",
  etiket:["ekonomi","ticaret","sosyal","konu-ekonomi","konu-sosyal"],
  yer_id:"Tobolsk (İsker)",
  d:"Çimgi-Tura ve Sibir şehirlerinin yanı sıra hanlıkta yirmiden fazla şehir vardı (Kızıl-Tura, Karaçin, Taşatkan, Abalak, Tarhankale). Ahali hayvancılık, dericilik, ziraat, demircilik, kuyumculuk, avcılık, balıkçılık ve ticaretle uğraşıyordu; Orta Asya, Nogay Ordası, Kazan Hanlığı ve Rus Devleti ile ticarî ilişkiler gelişmişti. Orta Asya'dan kumaş, elbise, halı, süs eşyası ve ilâç ithal edilirken hanlık av kuşu ile kürk ihraç ediyordu.",
  kaynak:"sibir-hanligi (TDV) — tarih TEMSİLÎ, kaynak dönem betimliyor gün vermiyor" },

// === E) KAZAK HANLIĞI (1465-1847) ve ÜÇ CÜZ ================================
// 🔴 ÖLÇÜM NOTU: külliyatta "Kazak" geçen 20 maddenin 17'si UKRAYNA/DON
// KAZAKLARI'dır (Pereyaslav, Hmelnitski, Zaporojye). Kazak HANLIĞI'na ait
// olan yok denecek kadar azdı — kelime çakışması kapsamı VAR gösteriyordu.
// TDV kazaklar maddesi etnografik; siyasî omurga kazakistan maddesinin
// TARİH bölümünden alındı (§4 "dar slug tutmazsa kapsayıcı maddeyi dene").

{ kimlik:"m-009875", taraflar:["kazak-hanligi"], t:"1465-01-02", b:"Ebülhayr'a tâbi olmayan boylar Çu ile Talas arasına çekildi — Kazak adı doğdu", tur:"kurulus", onem:5, dunya:3, kapsam:"ic",
  etiket:["kurulus","siyaset","sosyal","konu-siyasi","konu-kisiler","konu-sosyal"],
  yer_id:"", odak_yer:["Taraz (Evliya-Ata)", "Balasagun (Ak-Beşim)"],
  d:"Ebülhayr Han'ın (1428-1468) teşkilâtlandırdığı Özbek devletinde, halkını Moğol saldırılarından koruyamayan hükümdarı hükümdar saymadığını bildiren bir grup ayrılıp kuzeye çekildi ve Çu ile Talas nehirleri arasında hâkimiyet kurdu. Kendi başına buyruk, yiğit, bekâr anlamlarına gelen Kazak adıyla anılmaya başlandılar; bu adlandırma etnik değil sosyal bir gerekçeye dayanır.", ic_not_d:"⚠️ Çu-Talas bölgesinin yerleşim kaydı yok, yer_id boş bırakıldı.",
  kaynak:"kazaklar + kazakistan (TDV, madde: kazaklar ve kazakistan — içerik okundu, 2026-08-22)", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [teyit]: Çift teyit (yıl, kısmî): UNESCO V (Kazak Hanlığı bölümü, dipnot 7) 'In the Tārīkh-i Rashīdī, Haydar Dughlāt puts the beginning of the reign of the Kazakh sultans in 1465-6' (Klyashtorny-Sultanov 1992 s. 240'a dayanır); göç 'late 1450s to the end of the 1460s' sürdü (~200.000 kişi). Yıl 1465 ile 1466 ikilemi kaynakta var, atlas 1465-01-02 yıl hassasiyetinde; 'Çu-Talas arası' ayrıntısı bu pasajda okunmadı. [k2: Adle, C.; Habib, I. (ed.), History of Civilizations of Central Asia, cilt V: Development in contrast: from the sixteenth to the mid-nineteenth century, UNESCO, Paris 2003 (ISBN 978-92-3-103876-1); tam metin okundu: https://archive.org/details/history-of-civilizations-of-central-asia-v.-5-kashmir-treasure]" },

{ kimlik:"m-010082","toprak":false,  taraflar:["kazak-hanligi"], t:"1480-01-01", b:"Burunduk Han'ın merkezî idare kurma teşebbüsü başarısız oldu", tur:"hukumdar", onem:3, dunya:1, kapsam:"ic",
  etiket:["hanedan","hukumdar","idari","konu-idari","konu-hanedan"],
  yer_id:"Türkistan (Yesi)",
  d:"Burunduk Han (1480-1511) önderliğinde ilk merkezî idare kurma teşebbüsleri başarılı olmadı. Kazaklar bu dönemde ulu cüz, orta cüz ve küçük cüz adlarıyla üç merkezli bir idare sistemini deniyorlardı; Kazak olmayanlar cüz yerine orda kelimesini kullanır.",
  kaynak:"kazakistan (TDV)" },

{ kimlik:"m-010394","toprak":true,  taraflar:["kazak-hanligi"], t:"1503-01-01", b:"Kasım Han birliği sağladı — ilk birleşik Kazak Hanlığı", tur:"kurulus", onem:5, dunya:3, kapsam:"ic",
  etiket:["kurulus","hukumdar","idari","konu-siyasi","konu-idari","konu-hanedan"],
  yer_id:"Türkistan (Yesi)",
  d:"Kasım Han zamanında (1503-1523) Kazaklar birliği sağladı; ilk birleşik Kazak Hanlığı XVI. yüzyıl başlarında onun tarafından kuruldu. Bu dönemde Kazak nüfusu hızla arttı ve artan nüfusun otlak ihtiyacı sınırların genişlemesini getirdi. Bazı küçük Moğol kabilelerinin katılmasıyla sayıları 1 milyonu aştı.",
  kaynak:"kazakistan + kazaklar (TDV)" },

{ kimlik:"m-010764","toprak":true,  taraflar:["kazak-hanligi"], t:"1523-01-01", b:"Tâhir Han devrinde merkezî idare bozuldu — üç cüz yeniden ayrıldı", tur:"bolunme", onem:4, dunya:2, kapsam:"ic",
  etiket:["siyaset","idari","kriz","konu-siyasi","konu-idari"],
  yer_id:"Türkistan (Yesi)",
  d:"Kasım Han'ın yerine geçen oğlu Tâhir Han döneminde (1523-1533) merkezî idare bozuldu ve halk yeniden cüzlerin etrafında toplandı. Prensipte hanlığın birliği devam etse de uygulamada bu tamamen baştaki hanın kabiliyetine bağlıydı; güçlü hanlar arasındaki boşluklarda cüzler müstakil hareket ediyordu.",
  kaynak:"kazakistan (TDV)", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [teyit]: Çift teyit (yıl): UNESCO V (s. ~95): 'Tāhir became khan (1523–33). But he too proved unequal to the task of keeping his subjects together. His horde of 400,000 is said to have suddenly deserted him'. Yıl 1523; gün yok (01-01 yıl hassasiyeti). [k2: Adle, C.; Habib, I. (ed.), History of Civilizations of Central Asia, cilt V: Development in contrast: from the sixteenth to the mid-nineteenth century, UNESCO, Paris 2003 (ISBN 978-92-3-103876-1); tam metin okundu: https://archive.org/details/history-of-civilizations-of-central-asia-v.-5-kashmir-treasure]" },

{ kimlik:"m-011012", taraflar:["kazak-hanligi"], t:"1538-01-01", b:"Hak Nazar Han cüzleri yeniden merkezî otorite altında topladı", tur:"hukumdar", onem:4, dunya:2, kapsam:"ic",
  etiket:["hukumdar","idari","siyaset","konu-siyasi","konu-idari","konu-hanedan"],
  yer_id:"Türkistan (Yesi)",
  d:"Kasım Han'ın küçük oğlu Hak Nazar (1538-1581), Kazakları tekrar bir araya toplamayı ve merkezî otorite altına almayı başardı. Kırk üç yıllık saltanatı, hanlığın en uzun ve en toparlanmış devridir.",
  kaynak:"kazakistan (TDV)", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [teyit]: Çift teyit (yıl): UNESCO V (s. ~95): 'Qāsim Khan's son, Haqq Nazar Khan (1538–80)' devrinde Kazak gücünün yeniden dirilişi. 'Cüzleri yeniden merkezî otorite altında topladı' ifadesi aynen yok ama 'revival of Kazakh power' evet; yıl 1538 iki kaynakta aynı. Gün/ay yok. [k2: Adle, C.; Habib, I. (ed.), History of Civilizations of Central Asia, cilt V: Development in contrast: from the sixteenth to the mid-nineteenth century, UNESCO, Paris 2003 (ISBN 978-92-3-103876-1); tam metin okundu: https://archive.org/details/history-of-civilizations-of-central-asia-v.-5-kashmir-treasure]" },

{ kimlik:"m-011514","toprak":false,  taraflar:["kazak-hanligi"], t:"1570-01-01", b:"Hak Nazar Taşkent'i işgal etti — Özbeklere karşı üstünlük", tur:"toprak-kazanc", onem:4, dunya:2, kapsam:"dis",
  etiket:["askeri","toprak-kazanc","konu-askeri"],
  yer_id:"Taşkent",
  d:"Hak Nazar Han güneye, Türkistan bölgesine yönelerek Taşkent'i işgal etti ve Özbeklere karşı üstünlük sağladı. Kazak Hanlığı'nın bozkırdan çıkıp Siriderya boyundaki yerleşik şehirlere uzanması bu seferle başlar; bu hat sonraki iki yüzyılın çekişme sahasıdır.",
  kaynak:"kazakistan (TDV) — yıl YAKLAŞIK, kaynak Hak Nazar dönemini verip gün vermiyor", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [celiski]: Çelişki: UNESCO V (Jenkinson 1558-9 aktarımı) Kazakların 'Taşkent'i tehdit ettiğini' ve Hak Nazar'ın 1560'tan önce Moğolistan'ı işgal ettiğini yazıyor; 1570'te 'Taşkent'i işgal etti' ifadesi bulunmuyor. Atlas 1570 yılı da 'kaynak dönemi verip gün vermiyor' diye yaklaşık. İşgal fiili ve yıl teyitsiz. [k2: Adle, C.; Habib, I. (ed.), History of Civilizations of Central Asia, cilt V: Development in contrast: from the sixteenth to the mid-nineteenth century, UNESCO, Paris 2003 (ISBN 978-92-3-103876-1); tam metin okundu: https://archive.org/details/history-of-civilizations-of-central-asia-v.-5-kashmir-treasure] ÖNERİ (uygulanmadı, karar KASA/Emre): Taşkent işgali için yıl ve fiil (tehdit mi işgal mi) TDV gövdesi ve Barthold ile yeniden sınanmalı.", "ic_not_t4": "TOPRAK4-0201: sahiplik kırılması yok; Hak Nazar'ın Taşkent'i tuttuğunu gösteren ikinci kaynak bulunamadı (HCCA V, s. 95-96 yalnız Nogay ve Moğulistan seferlerini anlatır)" },

{ kimlik:"m-011597","toprak":false,  taraflar:["kazak-hanligi"], t:"1575-01-01", b:"Oyratların ilk büyük Kazak seferi püskürtüldü", tur:"savas", onem:3, dunya:2, kapsam:"dis",
  etiket:["askeri","savas","konu-askeri"],
  yer_id:"Semipalatinsk",
  d:"Moğol kabileleri arasındaki mücadelenin sona ermesi üzerine Altan Han idaresindeki Oyratlar, XVI. yüzyılın ikinci yarısında 40.000 ailelik bir kuvvetle Kazak Hanlığı'nın doğu topraklarına hücum ettiler. Bu hücum Hak Nazar Han tarafından püskürtüldü. Kazak-Oyrat mücadelesi böylece başladı ve iki yüzyıl sürdü.", ic_not_d:"LAB-3112 düzeltme: «Doğu Kazakistan'a» → «Kazak Hanlığı'nın doğu topraklarına»; dayanak: kaynak: kazakistan (TDV) 'XVI. yüzyılın ikinci yarısında'",
  kaynak:"kazakistan (TDV) — yıl YAKLAŞIK, kaynak 'XVI. yüzyılın ikinci yarısında' diyor" },

{ kimlik:"m-011728","toprak":false,  taraflar:["kazak-hanligi"], t:"1583-01-01", b:"Tevekkel Han tahta çıktı — güneye genişleme siyaseti sürdü", tur:"hukumdar", onem:3, dunya:1, kapsam:"ic",
  etiket:["hanedan","hukumdar","konu-hanedan"],
  yer_id:"Türkistan (Yesi)",
  d:"Hak Nazar'ın ardından başa geçen Tevekkel Han (1583-1598) selefinin Türkistan'a yönelme siyasetini sürdürdü. Onun devri, Kazak Hanlığı'nın sınırlarının Mâverâünnehir topraklarına dayandığı en geniş andır.",
  kaynak:"kazakistan (TDV)", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [celiski]: ÇELİŞKİ: UNESCO V (Kazak Hanlığı bölümü, s. ~96) 'Shighay Khan (1580–2) ... the next khan was his son, Tevke (Tevekkel, Tevkel, possibly a Turkic form of Tavakkul, 1582–98)'; indeks de 'Tevke Khan (Tevekkel, Tavakkul, 1582–98)'. Atlas 1583-01-01. Bir yıl fark; TDV ve ikinci bir kaynak çelişkiyi çözmeli. Konvansiyon: yalnız yıl, 01-01 yıl-hassasiyeti. [k2: Adle, C.; Habib, I. (ed.), History of Civilizations of Central Asia, cilt V: Development in contrast: from the sixteenth to the mid-nineteenth century, UNESCO, Paris 2003 (ISBN 978-92-3-103876-1); tam metin okundu: https://archive.org/details/history-of-civilizations-of-central-asia-v.-5-kashmir-treasure] ÖNERİ (uygulanmadı, karar KASA/Emre): t: 1583 -> 1582 olabilir (UNESCO V); hakemli karar için ikinci bağımsız akademik kaynak (Barthold, Turkestan; Howorth) gerek — öneri, uygulama değil." },

{ kimlik:"m-011857","toprak":true,  taraflar:["kazak-hanligi"], t:"1598-01-01", b:"Tevekkel Han Taşkent, Semerkant, Ahsi ve Andican'ı ele geçirdi", tur:"toprak-kazanc", onem:4, dunya:3, kapsam:"dis",
  etiket:["askeri","toprak-kazanc","konu-askeri"],
  yer_id:"Semerkant",
  d:"II. Abdullah Han'ın ölümünün ardından Tevekkel Han büyük bir orduyla Mâverâünnehir'e girdi; Ahsi, Andican, Taşkent ve Semerkant'ı aldı. Semerkant'ı Özbekler kısa sürede geri aldı, Taşkent ile Türkistan Kazaklarda kaldı.", ic_not_d:"LAB-3112 düzeltme: «Kazakistan'ın» → «Kazak Hanlığı'nın»; dayanak: kaynak: kazakistan (TDV) Tevekkel dönemi · LAB2-3112 düzeltme: önceki «Tevekkel Han Taşkent, Yesi (Türkistan) ve Semerkant'ı ele geçirerek Kazak Hanlığı'nın sınırlarını Mâverâünnehir'e kadar genişletti. Bir bozkır hanlığının Timurlu başşehrine girmesi, Orta Asya'daki güç dengesinin XVI. yüzyıl sonundaki en büyük kaymasıdır»; dayanak: t notunda",
  kaynak:"History of Civilizations of Central Asia V (UNESCO 2003), s. 46-47, 97 · H. H. Howorth, History of the Mongols II/2 (London 1880), s. 638-639 · TDV İslâm Ansiklopedisi, «Kazakistan» md. (yıl vermez)", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [celiski]: Çelişki/teyitsiz: UNESCO c.V'te Taşkent'i Tevekkel değil II. Abdullah'ın kuvvetlerinin aldığı, Tevekkel'in ise 1594'te Özbeklere karşı Rus yardımı aradığı ve ancak 1598'de Abdullah'ın ölümü sırasında Kazak akını yaptığı yazılıdır; Taşkent-Yesi-Semerkant'ın 1594'te Tevekkel tarafından alındığı ifadesi okunan hiçbir akademik kaynakta bulunamadı. Atlas «1594-01-01» yıl da ikinci kaynakla destekli değil. Barthold Four Studies I (Kazaklar bölümü, s. 157-160) arandı, Tevekkel geçmiyor. TDV 'kazakistan' ifadesi tek dayanak kaldı; hakemli karar için ek kaynak (Howorth, Burton, Levshin) okunmadı. [k2: History of Civilizations of Central Asia, V (UNESCO 2003): «Tevke (Tevekkel) 1582–98»; 1594'te Çar Fyodor'a elçi yolladı (Özbek II. Abdullah ve Küçüm'e karşı destek); «After numerous campaigns, [ʿAbdullāh Khān II's] troops conquered Tashkent»; Abdullah Han «died in 1598 while preparing to deal with a Kazakh invasion under Tevke Khan» — https://archive.org/details/history-of-civilizations-of-central-asia-v.-5-kashmir-treasure] ÖNERİ (uygulanmadı, karar KASA/Emre): Taşkent, Yesi ve Semerkant ele geçirme iddiası TDV dışında teyitsiz; ikinci kaynak bulunana kadar t:1594-01-01 değiştirilmemeli ama ic_not'a \"yalnız TDV; UNESCO c.V Taşkent'i II. Abdullah'a, Tevekkel'in Özbek seferini 1598'e bağlar\" notu yazılmalı. Haritada bu maddeye bağlı Taşkent/Yesi/Semerkant sahipliği kırılması varsa kaynak kuralı için ek araştırma gerekir.", ic_not_t:"LAB2-3112: t 1594-01-01 → 1598-01-01; dayanak: Fetih yılı 1598 (UNESCO V s.97 ve s.46-47; Howorth II/2 s.638-639; ikisi de İskender Münşî'ye dayanır): fetih II. Abdullah'ın ölümünden SONRA. 1594 Tevekkel'in Çar Fyodor'a elçi yolladığı yıldır (UNESCO V s.96; Howorth s.638). TDV kazakistan 1594 okuması teyit edilmedi; TDV o oturumda 403. Gün yok.", ic_not_b:"LAB2-3112 düzeltme: önceki «Yesi ve Semerkant»; dayanak: t notunda", kesinlik:"yil", ic_not_kaynak:"LAB2-3112: önceki kaynak alanı: kazakistan (TDV) — yıl YAKLAŞIK, kaynak Tevekkel dönemini verip gün vermiyor" },

{ kimlik:"m-011913","toprak":false,  taraflar:["kazak-hanligi"], t:"1598-01-02", b:"Tevekkel Han'ın Buhara kuşatması kırıldı", tur:"savas", onem:4, dunya:2, kapsam:"dis",
  etiket:["askeri","savas","toprak-kayip","konu-askeri"],
  yer_id:"Buhara",
  d:"Tevekkel Han II. Abdullah Han'ın ölümünün ardından Buhara'yı kuşattı. Son Şeybânî hükümdarı Pîr Muhammed'i destekleyen Bâkī Muhammed, Kazak kuvvetlerini geri çekilmeye mecbur etti ve kendisine Semerkant valiliği verildi. Kazakların Mâverâünnehir'e uzanan ilerleyişi burada durdu.",
  kaynak:"kazakistan (TDV) · TDV İslâm Ansiklopedisi, «Canoğulları» md. (A. Özaydın)", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [celiski]: ÇELİŞKİ (içerik): UNESCO V (Buhara bölümü) 'Abdullāh Khān died in 1598 while preparing to deal with a Kazakh invasion under Tevke Khan' — yani Tevke 1598'de Abdullah Han'a Buhara önünde yenilmedi; Abdullah Han hazırlık sırasında öldü, Tevke'nin hanlığı da 1598'de bitti (1582–98). Atlas 'Buhara önünde II. Abdullah'a yenildi' diyor; kaynak bu savaşı anmıyor ('okunmadı'). Yıl 1598 uyumlu, olay biçimi ve 01-02 günü teyitsiz. [k2: Adle, C.; Habib, I. (ed.), History of Civilizations of Central Asia, cilt V: Development in contrast: from the sixteenth to the mid-nineteenth century, UNESCO, Paris 2003 (ISBN 978-92-3-103876-1); tam metin okundu: https://archive.org/details/history-of-civilizations-of-central-asia-v.-5-kashmir-treasure] ÖNERİ (uygulanmadı, karar KASA/Emre): b/başlık: 'Tevekkel Buhara önünde yenildi' ifadesi teyitsiz; öneri TDV kazakistan gövdesindeki cümleyi yeniden oku, başka kaynakla (Barthold) karşılaştır.", ic_not_b:"LAB2-3112 düzeltme: önceki «Han Buhara önünde II. Abdullah'a yenildi»; dayanak: TDV kazakistan '1598'deki son seferinde ... II. Abdullah Han (1557-1599) tarafından mağlûp edildi' der; TDV abdullah-han Abdullah'ın 1598 başlarında öldüğünü, TDV canoğulları Buhara'yı kuşatan Kazakları Bâkī Muhammed'in geri çektirdiğini yazar; UNESCO HCCA V de Abdullah'ın Tevke'ye karşı hazırlanırken öldüğünü söyler (16.12 denetimi). Yıl 1598; gün teyitsiz [yalnız yıl].", ic_not_d:"LAB2-3112 düzeltme: önceki «Han'ın 1598'deki son seferi, Buhara'da birliği yeniden sağlayan II. Abdullah Han (1557-1599) tarafından bozguna uğratıldı. Kazakların Mâverâünnehir'e uzanan ilerleyişi burada durdu ve güney sınırı bir daha bu kadar ilerlemedi»; dayanak: TDV kazakistan '1598'deki son seferinde ... II. Abdullah Han (1557-1599) tarafından mağlûp edildi' der; TDV abdullah-han Abdullah'ın 1598 başlarında öldüğünü, TDV canoğulları Buhara'yı kuşatan Kazakları Bâkī Muhammed'in geri çektirdiğini yazar; UNESCO HCCA V de Abdullah'ın Tevke'ye karşı hazırlanırken öldüğünü söyler (16.12 denetimi). Yıl 1598; gün teyitsiz [yalnız yıl]." },

{ kimlik:"m-011921","toprak":false,  taraflar:["kazak-hanligi"], t:"1598-06-01", b:"Oras Muhammed Han Batı Sibirya'da esir düştü — Ruslar Kazakları Küçüm'e karşı kullandı", tur:"diplomasi", onem:3, dunya:2, kapsam:"dis",
  etiket:["diplomasi","askeri","siyaset","konu-askeri","konu-siyasi","konu-diplomasi"],
  yer_id:"Tobolsk (İsker)",
  d:"Tevekkel Han güneyde Buhara ile savaşırken yeğeni Oras Muhammed Han, Batı Sibirya'da Ruslara karşı verdiği mücadeleyi kaybederek esir düştü. Ruslar, onun serbest bırakılması karşılığında Tevekkel Han'ı, Sibirya müslümanlarının istiklâlini savunan Küçüm Han'a karşı savaşa zorladılar; bu savaşta iki han da büyük zayiat verdi. İki Türk hanlığını birbirine kırdırma yöntemi ilk kez burada işledi.",
  kaynak:"kazakistan (TDV) — ay YAKLAŞIK" },

{ kimlik:"m-011929","toprak":false,  taraflar:["kazak-hanligi"], t:"1598-12-01", b:"İşim Han tahta çıktı — Oyrat ve Rus baskısının başladığı devir", tur:"hukumdar", onem:3, dunya:1, kapsam:"ic",
  etiket:["hanedan","hukumdar","konu-hanedan"],
  yer_id:"Türkistan (Yesi)",
  d:"Tevekkel Han'ın ardından Kazakların hükümdarı olan İşim Han (1598-1628) döneminde hanlık iki yönden birden tehdit altına girdi: doğudan Moğol asıllı Oyratlar, Kalmuklar ve Cungarlar, kuzeyden Ruslar. Bu iki cepheli baskı hanlığın sonuna kadar sürecektir.",
  kaynak:"kazakistan (TDV) — ay YAKLAŞIK" },

{ kimlik:"m-012339","toprak":false,  taraflar:["kazak-hanligi"], t:"1635-01-02", b:"Khu Urluk'un Kalmukları Kazak bozkırını yağmaladı", tur:"savas", onem:4, dunya:2, kapsam:"dis",
  etiket:["askeri","savas","goc","konu-askeri","konu-demografi"],
  yer_id:"Kazak bozkırı (Turgay)",
  d:"Oyratlar, yeni liderleri Khu Urluk zamanında kalabalık bir Kalmuk kabilesiyle birleşerek yeniden saldırdı ve Kazak bozkırlarını yağmaladı. Aynı istilâ Mangışlak'taki Türkmen boylarını da yerinden etti ve Kazak bozkırının batısına kadar uzandı; Kalmuklar Ural ile İdil arasında bir devlet kurdular. Kalmuk saldırılarından zayıf düşen Kazaklarda, liderleri Bolat Han'ın ölümüyle kopmalar başladı ve üç orda ayrı hanlıklara dönüştü.", ic_not_d:"LAB-3112 düzeltme: «Batı Kazakistan'a» → «Kazak bozkırının batısına»; dayanak: kaynak: kazakistan (TDV)",
  kaynak:"kazakistan (TDV) — yıl YAKLAŞIK; Kalmuk göçünün kendi tarihi bu dosyanın G bölümünde" },

{ kimlik:"m-012800","toprak":false,  taraflar:["kazak-hanligi"], t:"1680-01-02", b:"Tavke Han — Jeti Jargı ile Türk töresi yazıya geçirildi", tur:"kanun", onem:4, dunya:2, kapsam:"ic",
  etiket:["kanun","idari","kultur","konu-idari","konu-kultur","konu-hukuk"],
  yer_id:"Türkistan (Yesi)",
  d:"Tavke Han (1680-1718), jeti jargı (yedi yargı, yedi prensip) denilen Türk töresini yazılı hâle getirdi ve birleşik Kazak halkının son hükümdarı oldu. Sözlü bozkır hukukunun kanunname hâline gelmesi, Kazak siyasî geleneğinin en kalıcı ürünüdür; yüz elli yıl sonra Kenasarı aynı metni yeniden yürürlüğe koyacaktır.",
  kaynak:"kazakistan (TDV)" },


{ kimlik:"m-013346","toprak":true,  taraflar:["kazak-hanligi"], t:"1723-01-01", b:"Büyük cüz Kalmuklara boyun eğdi — Aktaban Şubırındı yılları", tur:"toprak-kayip", onem:4, dunya:2, kapsam:"dis",
  etiket:["askeri","toprak-kayip","sosyal","konu-askeri","konu-sosyal"],
  yer_id:"Çimkent",
  d:"Almatı, Evliyaata, Çimkent, Talas ve Yedisu bölgelerini kapsayan, on bir Kazak boyunu içine alan büyük cüz, Moğolistan sınırına yakınlığı sebebiyle Kalmukların hücumuna uğradı ve 1723'te boyun eğdi. Sayram, Türkistan ve Taşkent işgal edildi. Kazak halk hâfızasında bu yıllar büyük felâket dönemi olarak anılır.",
  kaynak:"kazakistan (TDV) · History of Civilizations of Central Asia V (UNESCO 2003), s. 98 (okundu 02.01.2027): «Sayram, Turkestan and Tashkent were occupied by the invaders»", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [teyit]: Çift teyit (yıl): UNESCO V 'In 1723 the Dzungar rulers suddenly moved their armies into Kazakhstan ... Aqtaban-shubirindi' (Kazak Büyük Cüz'ün Cungar işgali altına girişi 'Aktaban Şubırındı'). Atlas 'Büyük cüz Kalmuklara boyun eğdi' ifadesi yorumdur; yıl 1723 uyumlu. [k2: Adle, C.; Habib, I. (ed.), History of Civilizations of Central Asia, cilt V: Development in contrast: from the sixteenth to the mid-nineteenth century, UNESCO, Paris 2003 (ISBN 978-92-3-103876-1); tam metin okundu: https://archive.org/details/history-of-civilizations-of-central-asia-v.-5-kashmir-treasure]", "odak_yer": ["Çimkent", "Taşkent", "Sayram (İsficâb)"], "ic_not_t4": "TOPRAK4-0201: TDV hâkimiyetin sonunu 1750 başları, HCCA V (s. 99) 1758 verir; harita 1758'dedir (Ç-TOPRAK4-0201-1). Almatı yöresi haritada 1681'den beri Cungar'da" },

{ kimlik:"m-013430", taraflar:["kazak-hanligi"], t:"1731-10-21", b:"Ebülhayr Han ve küçük cüz beyleri Rusya'ya katılma belgesini imzaladı", tur:"antlasma", onem:5, dunya:3, kapsam:"dis",
  etiket:["diplomasi","antlasma","siyaset","konu-siyasi","konu-diplomasi"],
  yer_id:"Uralsk (Yayık)",
  d:"Küçük cüzün başındaki Ebülhayr Han Cungar tehdidine karşı Rusya'dan yardım isteyince Tevkelev elçi olarak bozkıra gönderildi. 10 Ekim 1731'de (Jülyen; 21 Ekim) toplanan Kazak ileri gelenleri önünde katılma belgesini önce Ebülhayr, ardından Bukenbay, İset, Mirza Hudaynazar ve 27 bey imzaladı. Toplantıda Rus himayesi yerine barış isteyenler çoğunluktaydı; bazı liderler ancak Tevkelev'in baskısıyla sadakat sözü verdi.",
  kaynak:"History of Civilizations of Central Asia V (UNESCO 2003), s. 100 (okundu 02.01.2027): «On 10 October Tevkelev summoned the Kazakh leaders to a meeting at which the legal act on the voluntary incorporation of the Little Horde into Russia was signed by Abu'l Khayr, followed by Bukenbay, Iset and his brother Mirza Khuday Nazar, and a further 27 Kazakh chiefs» · TDV İslâm Ansiklopedisi, «Kazakistan» (şûranın barış kararı ve Tevkelev'in tehdidi)", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [celiski]: ÇELİŞKİ (içerik): UNESCO V (Kazakistan Rusya'da bölümü) 'On 10 October [1731] Tevkelev summoned the Kazakh leaders to a meeting at which the legal act on the voluntary incorporation of the Little Horde into Russia was signed by Abū'l Khayr, followed by Bukenbay, Iset ...' — gün 10 Ekim 1731 atlas ile aynı, ancak kaynak Küçük Cüz'ün Rusya'ya katılma belgesinin İMZALANDIĞINI söylüyor; atlas başlığı 'Rus himayesi reddedildi ama kale izni verildi'. UNESCO V ayrıca 15 Aralık 1731'de Orta Cüz'e (Semeke Han) teklif gönderildiğini yazıyor (Orta Cüz'ün yanıtı bu kaynakta yok). UYARI: Rus kaynaklarının günü Jülyen (18. yy farkı 11 gün); UNESCO tarih sistemini belirtmiyor, bu yüzden CLAUDE.md Jülyen/Gregoryen kuralı için gün çevrimi okunmadı. [k2: Adle, C.; Habib, I. (ed.), History of Civilizations of Central Asia, cilt V: Development in contrast: from the sixteenth to the mid-nineteenth century, UNESCO, Paris 2003 (ISBN 978-92-3-103876-1); tam metin okundu: https://archive.org/details/history-of-civilizations-of-central-asia-v.-5-kashmir-treasure] ÖNERİ (uygulanmadı, karar KASA/Emre): b'nin 'reddedildi' ifadesi UNESCO V ile çelişir (Küçük Cüz imzaladı); öneri TDV gövdesindeki 'Han Şûrası' cümlesini ve Orta Cüz yanıtını yeniden oku; gün 1731-10-10 teyit ama Jülyen/Gregoryen beyanı gerekir.", ic_not_b:"LAB2-3112 düzeltme: önceki «— Rus himayesi reddedildi ama kale izni verildi»; dayanak: İçerik çelişkisi: TDV şûranın himaye yerine barışı seçtiğini, bazı liderlerin sadakat sözü verdiğini; Karakulak 2019 (Gazi Türkiyat 25) ve UNESCO HCCA V Küçük Orda'nın Rus hâkimiyetine girdiğini yazar. Gün 10 Ekim 1731 TDV ve UNESCO'da aynı; Rus belgelerine dayanıyorsa Jülyen olabilir (Gregoryen 21 Ekim) — kaynaklar takvim belirtmiyor, çevrilmedi. Karakulak 5 Ekim 1731'de Tevkelev'in Manitöbe'ye vardığını yazar.", "gun": "10 Ekim 1731 (Jülyen) / 21 Ekim 1731", "ic_not_ikiz": "TOPRAK4-0201: «Küçük Cüz, Rusya'nın himayesini kabul etti» (m-026137, devletler.js, 1731-01-01) bu maddeyle birleşti; gün Jülyen sayılıp çevrildi (10 > 21 Ekim), yerleşim kırılması da 1731-10-21'dedir. TDV ile HCCA'nın çelişkisi Ç-TOPRAK4-0201-2" },

{ kimlik:"m-013460","toprak":true,  taraflar:["kazak-hanligi"], t:"1735-01-01", b:"Orenburg Kalesi tamamlandı — ve amaç dışı kullanıldı", tur:"idari", onem:4, dunya:3, kapsam:"dis",
  etiket:["askeri","idari","toprak-kayip","konu-askeri","konu-idari"],
  yer_id:"Orenburg",
  d:"Or ile Ural nehirleri arasında bir yıl içinde tamamlanan Orenburg Kalesi, verilen izin dışında kullanıldı ve özellikle Rusya'nın Başkırt ülkesini işgalinde önemli rol oynadı. Başkırt ileri gelenleri Kazak cüzlerine elçi gönderip Ruslara topraklarında üs vermemelerini istedi. Ebülhayr Han orta cüz hanını ortak harekete çağırdı, çağrısı reddedilince tek başına savaşmaktan çekindi.",
  kaynak:"kazakistan (TDV)" },

{ kimlik:"m-013525","toprak":false,  taraflar:["kazak-hanligi"], t:"1739-01-01", b:"Abılay Han Çin tehdidine karşı Ruslardan yardım istedi", tur:"diplomasi", onem:3, dunya:2, kapsam:"dis",
  etiket:["diplomasi","siyaset","konu-siyasi","konu-diplomasi"],
  yer_id:"Kazak bozkırı (İşim)",
  d:"Irgız ve Turgay nehirlerinden Siriderya'ya, Altay ile Tarbagatay dağlarından Balkaş'a uzanan orta cüz hem Kalmuklar hem Ruslar tarafından tehdit ediliyordu. Abılay Han denge arayışıyla Çinlilere yaklaştı; Çinlilerin tâbiiyet istemesi üzerine 1739'da Ruslardan yardım istedi. Rusların da orta cüzü kendi idaresine sokmaya kalkışması hanı yeniden müttefik değiştirmeye sevketti.",
  kaynak:"kazakistan (TDV)" },

{ kimlik:"m-013618","toprak":false,  taraflar:["kazak-hanligi"], t:"1748-01-01", b:"Ebülhayr Han öldürüldü — yerine Nur Ali geçti", tur:"hukumdar", onem:3, dunya:1, kapsam:"ic",
  etiket:["hanedan","hukumdar","kriz","taht-kavgasi","konu-siyasi","konu-kisiler","konu-hanedan"],
  yer_id:"Uralsk (Yayık)",
  d:"Ebülhayr Han 1748'de rakipleri tarafından öldürüldü; yerine bir zamanlar Ruslara rehin bıraktığı büyük oğlu Nur Ali getirildi (1748-1775). Rehin verilen bir şehzadenin han olması, Rus nüfuzunun küçük cüzde ne kadar derinleştiğini gösterir.",
  kaynak:"kazakistan (TDV)" },

{ kimlik:"m-013682","toprak":false,  taraflar:["kazak-hanligi"], t:"1756-09-02", b:"Kazakların Ural'ın sağ yakasına geçmesi yasaklandı", tur:"kanun", onem:3, dunya:1, kapsam:"dis",
  etiket:["kanun","idari","ekonomi","konu-idari","konu-ekonomi","konu-hukuk"],
  yer_id:"Uralsk (Yayık)",
  d:"Bütün Kazak cüzlerini himayeleri altına alan Ruslar bir müddet sonra Kazaklara tebaa muamelesi yapmaya başladı: 2 Eylül 1756'da yayımlanan tebliğle Kazakların Ural'ın sağ yakasına geçmesi ve Rus askerî mevkilerine 12-15 kilometreden fazla yaklaşması yasaklandı. Göçebe bir toplum için otlak yasağı, hükümranlık kaybından önce gelen ekonomik yıkımdır.",
  kaynak:"kazakistan (TDV)" },

{ kimlik:"m-013717","toprak":false,  taraflar:["kazak-hanligi"], t:"1760-01-01", b:"Ural kıyıları yasak bölge ilân edildi — küçük cüzde düşmanlık açığa çıktı", tur:"kanun", onem:3, dunya:1, kapsam:"dis",
  etiket:["kanun","ekonomi","isyan","konu-isyan","konu-ekonomi","konu-hukuk"],
  yer_id:"Uralsk (Yayık)",
  d:"1760'ta çıkarılan fermanla küçük cüz Kazaklarının en verimli otlak yeri olan Ural nehri kıyıları yasak bölge ilân edildi. Bu, Kazakların Ruslara karşı düşmanlığını açık hâle getirdi ve on üç yıl sonra Pugaçev isyanına verilecek desteğin zeminini hazırladı.",
  kaynak:"kazakistan (TDV)" },

{ kimlik:"m-013874","toprak":false,  taraflar:["kazak-hanligi"], t:"1773-10-01", b:"Kazaklar Pugaçev isyanını desteklediler", tur:"isyan", onem:3, dunya:2, kapsam:"dis",
  etiket:["isyan","askeri","sosyal","konu-askeri","konu-isyan","konu-sosyal"],
  yer_id:"Orenburg",
  d:"Don Kossaklarının lideri Emelyan İvanoviç Pugaçev'in 1773'te başlattığı isyan başta Kazaklar olmak üzere Başkırtlar ve Kalmuklar tarafından da desteklendi. İsyanın bastırılmasının ardından küçük cüz yavaş yavaş Rus hâkimiyetine girdi.", ic_not_d:"⚠️ İsyanın kendisi kronoloji_rusya.js'te 1773-09-17 tarihiyle ZATEN var; bu madde KAZAK tarafıdır.",
  kaynak:"kazakistan (TDV) — ay YAKLAŞIK", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [teyit]: Çift teyit (yıl): UNESCO V 'active participation of the Kazakhs in the peasant war of 1773–5 led by Pugachev'. Ay (Ekim) kaynakta yok: 'okunmadı'. [k2: Adle, C.; Habib, I. (ed.), History of Civilizations of Central Asia, cilt V: Development in contrast: from the sixteenth to the mid-nineteenth century, UNESCO, Paris 2003 (ISBN 978-92-3-103876-1); tam metin okundu: https://archive.org/details/history-of-civilizations-of-central-asia-v.-5-kashmir-treasure]" },

{ kimlik:"m-013902","toprak":true,  taraflar:["kazak-hanligi"], t:"1758-01-01", b:"Abılay Han Cungarları Kazak topraklarından çıkardı; Sayram ve Çimkent yeniden Kazak Hanlığı'nda", tur:"toprak-kazanc", onem:3, dunya:1, kapsam:"dis",
  etiket:["askeri","toprak-kazanc","idari","konu-askeri","konu-idari"],
  yer_id:"Çimkent",
  d:"Çin'in Cungar Hanlığı'nı yıkması üzerine orta cüz hanı Abılay, 1758'de Cungarları Kazak topraklarından çıkardı. Sayram, Çimkent ve Suzak gibi merkezler Abılay'ın yönetimine girdi.",
  kaynak:"History of Civilizations of Central Asia V (UNESCO 2003), s. 99 (okundu 02.01.2027): «the overthrow of the Dzungar empire by the Chinese enabled the Kazakhs, under Khan Ablai of the Middle Horde, to drive out the Dzungars from Kazakh lands in 1758» · TDV İslâm Ansiklopedisi, «Kazakistan»: Sayram, Çimkent ve Suzak'ın Abılay'ın yönetimine girişi (yıl vermez)", "kesinlik": "yil", "odak_yer": ["Çimkent", "Sayram (İsficâb)", "Taşkent", "Almatı (Vernıy)"], "ic_not_t4": "TOPRAK4-0201: 1775 yılı kaynakta yoktu (eski not: yıl yaklaşık); kırılma 1758 ve HCCA aynı yılı verir. Suzak haritada 1468'den beri Kazak Hanlığı'nda" },

{ kimlik:"m-013984","toprak":false,  taraflar:["kazak-hanligi"], t:"1781-01-02", b:"Abılay Han vefat etti — huzur dönemi bitti", tur:"olum", onem:4, dunya:1, kapsam:"ic",
  etiket:["hanedan","olum","konu-kisiler","konu-hanedan"],
  yer_id:"Kazak bozkırı (İşim)",
  d:"Abılay Han'ın 1781'de vefatıyla orta cüzdeki huzur dönemi sona erdi. Yerine geçen oğlu Abdullah Han zamanında Ruslar orta cüze baskıya başladı; Abdullah babası gibi Çin'e meyledip baskıyı önlemeye çalıştıysa da başaramadı.",
  kaynak:"kazakistan (TDV)" },

{ kimlik:"m-014005","toprak":false,  taraflar:["kazak-hanligi"], t:"1782-04-20", b:"Abdullah Han bir seyahat sırasında Ruslar tarafından esir alındı", tur:"kriz", onem:3, dunya:1, kapsam:"dis",
  etiket:["siyaset","kriz","hanedan","konu-siyasi","konu-hanedan"],
  yer_id:"Kazak bozkırı (İşim)",
  d:"Orta cüz hanı Abdullah Han, 20 Nisan 1782'de bir seyahat esnasında Ruslar tarafından esir alındı. Bunun üzerine orta cüz hanı olan Veli Han Ruslara karşı açıkça mücadele başlattı ve güney sınırını emniyete almak için Buhara Emirliği ve Çin ile dostane ilişkiler kurdu.",
  kaynak:"kazakistan (TDV)" },

{ kimlik:"m-014027","toprak":false,  taraflar:["kazak-hanligi"], t:"1783-09-01", b:"Sırım Batur ayaklanması ilk zaferini kazandı", tur:"isyan", onem:4, dunya:2, kapsam:"dis",
  etiket:["isyan","askeri","sosyal","konu-askeri","konu-isyan","konu-sosyal"],
  yer_id:"Uralsk (Yayık)",
  d:"Ruslar en verimli topraklara el koyup buralara Kossakları yerleştirince, ağır vergiler ve anlaşmalara aykırı yeni kaleler tepkiyi isyana çevirdi. Sırım Batur etrafında pek çok kimseyi topladı ve 1783 sonbaharında Rus ve Kossak birliklerine karşı ilk başarısını kazandı. İkinci başarısını Sagız-Uil ve Temi ırmakları çevresini geri alarak elde etti; mücadele Kazaklar arasında millî bir hüviyet kazandı.",
  kaynak:"kazakistan (TDV) — gün YAKLAŞIK, kaynak '1783 sonbaharında' diyor", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [teyit]: Çift teyit (yıl): UNESCO V 'the rebellion headed by Srym Datov (d. 1802), which lasted from 1783 to 1797'. Başlangıç yılı 1783 uyumlu; 'ilk zafer' ve eylül ayı okunmadı. [k2: Adle, C.; Habib, I. (ed.), History of Civilizations of Central Asia, cilt V: Development in contrast: from the sixteenth to the mid-nineteenth century, UNESCO, Paris 2003 (ISBN 978-92-3-103876-1); tam metin okundu: https://archive.org/details/history-of-civilizations-of-central-asia-v.-5-kashmir-treasure]" },

{ kimlik:"m-014047","toprak":false,  taraflar:["kazak-hanligi"], t:"1785-01-01", b:"Igelstrom kurultayı — Sırım Batur başkanlığında taht şûrası kuruldu", tur:"idari", onem:3, dunya:1, kapsam:"dis",
  etiket:["idari","siyaset","antlasma","konu-siyasi","konu-idari","konu-diplomasi"],
  yer_id:"Orenburg",
  d:"Millî ayaklanmayı çevredeki birlikleriyle bastıramayan Rus hükümeti, Orenburg Valisi Baron Igelstrom'u elçi göndererek 1785'te bir halk kurultayı toplattı. Kurultayda halk temsilcileri Kazakların iç işlerine karışılmamasını şart koştu ve Sırım Batur başkanlığında bir taht şûrası kurulup idarî işlerin bu şûra tarafından yürütülmesini istedi. Ruslar kabul etti, beş altı yıl sonra yeniden baskıya başladı.",
  kaynak:"kazakistan (TDV)" },

{ kimlik:"m-014297","toprak":false,  taraflar:["kazak-hanligi"], t:"1796-12-01", b:"Kış salgını hayvanları kırdı — planlanan sefer yapılamadı", tur:"salgin", onem:3, dunya:1, kapsam:"ic",
  etiket:["sosyal","ekonomi","salgin","konu-ekonomi","konu-sosyal","afet","afet-salgin"],
  yer_id:"Kazak bozkırı (Turgay)",
  d:"1796-1797 kışında çıkan salgın hastalık yüzünden Kazakların hayvanlarının çoğu öldü ve baharda yapılması düşünülen sefer gerçekleştirilemedi. Göçebe bir ordunun seferi hayvan varlığına bağlıdır; bir hayvan salgını, bir savaşı kaybetmekle aynı sonucu verir.",
  kaynak:"kazakistan (TDV) — gün YAKLAŞIK, kaynak '1796-1797 kışında' diyor" },

{ kimlik:"m-014383","toprak":false,  taraflar:["kazak-hanligi"], t:"1799-08-13", b:"Kazaklar Rus mahkemelerine bağlandı — töre hukuku kırıldı", tur:"kanun", onem:4, dunya:2, kapsam:"dis",
  etiket:["kanun","idari","konu-idari","konu-hukuk"],
  yer_id:"Orenburg",
  d:"13 Ağustos 1799'da ceza hukuku değiştirildi ve suçluların Kazak mahkemeleri yerine Rus mahkemelerinde yargılanması karara bağlandı. Töre esasına göre yürüyen bir toplumun yargı yetkisinin elinden alınması, Tavke Han'ın jeti jargısını fiilen yürürlükten kaldırdı.",
  kaynak:"kazakistan (TDV)" },

{ kimlik:"m-014390","toprak":false,  taraflar:["kazak-hanligi"], t:"1800-01-01", b:"Han seçimleri Rus hükümetinin tasdikine bağlandı", tur:"kanun", onem:3, dunya:1, kapsam:"dis",
  etiket:["kanun","idari","siyaset","konu-siyasi","konu-idari","konu-hukuk"],
  yer_id:"Orenburg",
  d:"1800 yılından itibaren seçilen her Kazak hanının Rus hükümeti tarafından tasdiki şartı getirildi. Üç yüzyıl önce Kazan Hanlığı'na dayatılan aynı madde, üç asır sonra bozkırın öteki ucunda tekrarlandı; Rusya'nın hanlıkları içeriden çözme yöntemi değişmemişti.",
  kaynak:"kazakistan (TDV)" },

{ kimlik:"m-014619","toprak":false,  taraflar:["kazak-hanligi"], t:"1810-05-25", b:"Küçük cüzün bölünmesi için han seçimi emri çıkarıldı", tur:"idari", onem:3, dunya:1, kapsam:"dis",
  etiket:["idari","siyaset","kriz","konu-siyasi","konu-idari"],
  yer_id:"Orenburg",
  d:"Ruslar küçük cüzün kesin olarak parçalanmasına karar verince, 25 Mayıs 1810'da Rusya İçişleri bakanı hanın iç ihtilâflardan ötürü yeniden seçilmesine dair emir çıkardı. Aynı yıl 10.000 kişilik Kazak Temsilciler Meclisi Orenburg'da toplandı ve Rus tesiriyle iki rakip grup doğdu; her biri meclisi kendi hanıyla terketti. Böylece küçük cüz ikiye bölündü.",
  kaynak:"kazakistan (TDV)" },

{ kimlik:"m-014662","toprak":false,  taraflar:["kazak-hanligi"], t:"1812-01-01", b:"Bökey Han hanlığını ilân etti — orta cüz iki hanlı kaldı", tur:"bolunme", onem:3, dunya:1, kapsam:"ic",
  etiket:["siyaset","hanedan","kriz","konu-siyasi","konu-hanedan"],
  yer_id:"Karkaralinsk (Karkaralı)",
  d:"Ruslar Kazakların birleşmesini engellemek için Kıpçak, Argın, Nayman, Kerey, Vak ve Kongırat boyları arasında karışıklık çıkarmaya girişti; nihayet Argın boyu sultanı Bökey 1812'de hanlığını ilân ederek orta cüzü iki hanlı duruma düşürdü. İki hanın mücadelesi Kazaklara büyük zarar verdi; 1817'de Bökey'in, 1819'da Veli Han'ın ölümü bu sıkıntıyı bitirdiyse de yerlerine dirayetli bir han gelmedi.",
  kaynak:"kazakistan (TDV)", "ic_not_t4": "TOPRAK4-0201: Argın yurdu orta cüzdür; eski odak (Rın kumulları) İç Orda'nın yeriydi. Odak Argın boyunun yaylası sayılan Karkaralı ve Kökçetav'dır (BEYANLI, TDV yer vermez)", "odak_yer": ["Karkaralinsk (Karkaralı)", "Kökçetav (Kokçetav)"] },

{ kimlik:"m-014910","toprak":false,  taraflar:["kazak-hanligi"], t:"1822-06-22", b:"Sibirya Kazakları nizamnamesi — 319 madde, hanlık kaldırıldı", tur:"kanun", onem:4, dunya:2, kapsam:"dis",
  ic_not_t:"UMIT-1115 ortaasya 2. tur — HAKEM: gün 22 Haziran 1822 KORUNDU (1. turdaki 03 Ağustos düzeltmesi GERİ ALINDI). TDV «kazakistan» (gövde okundu 15 Kasım 2026) AYNEN: «22 Haziran 1822'de Rus hükümeti, 319 maddeden meydana gelen Sibirya Kazakları'nın statüsünü tebliğ etti.» Karşı veri: Мырзатаева-Каримова-Абдрахманов, Вестник КазНПУ им. Абая 2024 №83(4) (okundu): «22 июля 1822 года был введен «Устав о сибирских киргизах»» (22 Temmuz Jülyen = 3 Ağustos Gregoryen); Irkutsk İzvestiya 2017 (okundu) yalnız yıl. TDV'ye karşı gün için yalnız BİR okunmuş bağımsız kaynak var; CLAUDE.md hakem kuralı iki ister ⇒ TDV günü kalır. TDV'nin «tebliğ etti» (ilan) ile makalenin «введен» (yürürlüğe girdi/onay) fiilleri farklı olay olabilir; ikinci okunmuş kaynak bulunursa yenilenir. Takvim: TDV günü Jülyen mi Gregoryen mi belirtilmiyor.",
  etiket:["kanun","idari","reform","konu-idari","konu-islahat","konu-hukuk"],
  yer_id:"Omsk",
  d:"22 Haziran 1822'de Rus hükümeti, 319 maddeden oluşan Sibirya Kazaklarının statüsünü tebliğ etti. Orta cüzde han ve sultanlar tarafından yürütülen kabile esaslı idare kaldırıldı; yerine kendisine Rus binbaşısı rütbesi verilecek ve Rusların emriyle hareket edecek bir yönetici sultan (ağa sultan) seçme usulü getirildi. 1819'da Veli Han'ın ölümünden sonra zaten yasaklanmış olan han seçimi böylece hukuken de tarihe karıştı.",
  kaynak:"TDV «kazakistan» (gövde okundu 15 Kasım 2026): «22 Haziran 1822'de Rus hükümeti, 319 maddeden meydana gelen Sibirya Kazakları'nın statüsünü tebliğ etti.» · TDV «kazaklar» 1822, 1824, 1867, 1868 ve 1891 düzenlemelerini Rus yönetiminin temeli sayar", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [teyit]: Çift teyit (yıl): UNESCO V 'The Regulations governing the Siberian Kazakhs were adopted in 1822 ... The rule of the khan was abolished. Administrative districts (okrugs) were established'. Gün (22 Haziran) ve '319 madde' UNESCO'da yok: 'okunmadı'. UYARI: Rus yönetimi belgeleri Jülyen tarihlidir (19. yy farkı 12 gün); TDV'nin 22 Haziran'ı Jülyen mi Gregoryen mi belirsiz. CLAUDE.md Jülyen/Gregoryen kuralı (1582 sonrası atlas günü Gregoryen) uyarınca bu gün çevrilmeli ya da çevrilmediği beyan edilmeli. [k2: Adle, C.; Habib, I. (ed.), History of Civilizations of Central Asia, cilt V: Development in contrast: from the sixteenth to the mid-nineteenth century, UNESCO, Paris 2003 (ISBN 978-92-3-103876-1); tam metin okundu: https://archive.org/details/history-of-civilizations-of-central-asia-v.-5-kashmir-treasure] ÖNERİ (uygulanmadı, karar KASA/Emre): Gün 1822-06-22: Jülyen/Gregoryen durumu ic_not'ta beyan edilmeli (kaynak sistemi belirtmiyor); gün ancak ikinci kaynakla kesinleşir." },

{ kimlik:"m-014933","toprak":true,  taraflar:["kazak-hanligi"], t:"1824-01-01", b:"1824 düzenlemesi küçük cüzde de hanlığı kaldırdı", tur:"kanun", onem:3, dunya:1, kapsam:"dis",
  etiket:["kanun","idari","reform","konu-idari","konu-islahat","konu-hukuk"],
  yer_id:"Orenburg",
  d:"1822'yi izleyen 1824 düzenlemesiyle Rus idaresinin çerçevesi küçük cüze de yayıldı. Kaynak, 1822, 1824, 1867, 1868 ve 1891 düzenlemelerini 1917'ye kadar sürecek Rus yönetiminin temeli olarak sayar. Bu beş metin, bir göçebe siyasî düzenin yerine bir sömürge idaresinin geçişinin belgeleridir.",
  kaynak:"kazaklar (TDV)", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [teyit]: Çift teyit (yıl): UNESCO V 'the Regulations governing the Orenburg Kazakhs in 1824 ... the rule of the khan was abolished' (Orta ve Küçük cüzde). Atlas '1824 düzenlemesi küçük cüzde de hanlığı kaldırdı' ile uyumlu. [k2: Adle, C.; Habib, I. (ed.), History of Civilizations of Central Asia, cilt V: Development in contrast: from the sixteenth to the mid-nineteenth century, UNESCO, Paris 2003 (ISBN 978-92-3-103876-1); tam metin okundu: https://archive.org/details/history-of-civilizations-of-central-asia-v.-5-kashmir-treasure]" },

{ kimlik:"m-015232","toprak":false,  taraflar:["kazak-hanligi"], t:"1837-01-02", b:"Kenasarı Kasımoğlu ayaklanması başladı — 20.000 silâhlı", tur:"isyan", onem:5, dunya:3, kapsam:"dis",
  etiket:["isyan","askeri","siyaset","konu-askeri","konu-siyasi","konu-isyan"],
  yer_id:"Kazak bozkırı (İşim)",
  d:"Orta cüzde verimli toprakların alınması, ağır vergiler ve stratejik noktalara yeni kaleler yapılmak istenmesi üzerine halk ayaklandı; Abılay Han'ın torunu Sultan Kenasarı Kasımoğlu liderliğinde ilk anda 20.000 kişiye yakın silâhlı kuvvet toplandı. Kenasarı, dedesi zamanındaki hanlık sisteminin yeniden tesisini, işgal edilen toprakların boşaltılmasını ve kalelerin yıktırılmasını istedi; Ruslar reddedince mücadele başladı.",
  kaynak:"kazakistan (TDV)", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [celiski]: ÇELİŞKİ: UNESCO V Kenesarı ayaklanmasını '1824–47' arasında veriyor ('began in 1824'); atlas ve TDV 1837 diyor (1837-01-02, 20.000 silâhlı). Yaygın tarih yazımında Kenesarı hareketi 1837-1847 olarak geçer; UNESCO'nun 1824'ü Kazak ayaklanmaları dizisini tek hat sayan bir derleme olabilir. Hangisi? Hakemli karar için ikinci bağımsız kaynak yok: 'okunmadı'. 01-02 yıl-hassasiyeti işaretidir. [k2: Adle, C.; Habib, I. (ed.), History of Civilizations of Central Asia, cilt V: Development in contrast: from the sixteenth to the mid-nineteenth century, UNESCO, Paris 2003 (ISBN 978-92-3-103876-1); tam metin okundu: https://archive.org/details/history-of-civilizations-of-central-asia-v.-5-kashmir-treasure] ÖNERİ (uygulanmadı, karar KASA/Emre): Değişiklik önerilmiyor; ic_not'a 'UNESCO V 1824 diyor' beyanı eklenmeli, başka kaynakla (Kurat-Temir, Soviet Kazak ansiklopedisi) teyit aranmalı. · LAB2-3112: Çift teyit (yıl): Kenesarı hareketinin başı 1837 — TDV kazakistan '(1837)', Selçuk-Gümbür 2022, Ava-Doğan 2022 (başlık '1837-1847'). UNESCO HCCA V'in '1824-47'si hareketin Sarcan Kasımoğlu önderliğindeki ilk evresini (1824-1836, Ava-Doğan 2022) katar. Gün yok; 01-02 yıl yer tutucusudur, kesinlik 'yil' olmalı.", kesinlik:"yil" },

{ kimlik:"m-015246","toprak":false,  taraflar:["kazak-hanligi"], t:"1837-11-15", b:"İsatay Tayman ayaklanması ilk savaşı kazandı", tur:"isyan", onem:3, dunya:1, kapsam:"dis",
  etiket:["isyan","askeri","konu-askeri","konu-isyan"],
  yer_id:"Rın kumulları (Volga-Yayık arası)",
  d:"Küçük cüzden ayrılan Bökey Ordası'nda, Rus taraftarı Cihangir Han'ın halka ait otlakları bazı şahıslara satması ve Ural hattında yeni kalelere izin vermesi üzerine Berş boyu önderi İsatay Tayman ayaklandı. 15 Kasım 1837'deki ilk savaş Kazakların lehine sonuçlandı. Aynı yıl orta cüzde Kenasarı, küçük cüzde İsatay ayaklandı; iki hareket birleşemedi.",
  kaynak:"kazakistan (TDV)", ic_not_d:"LAB2-3112 düzeltme: önceki «cüzde»; dayanak: Cihangir (Jangir) Han, 1801'de Küçük Cüz'den ayrılan Bökey (İç) Ordası'nın hanıdır (1823-1845; Kara 2021, Bayniyazov); 1824'te kaldırılan Orenburg Küçük Cüz hanlığıdır (Ava-Doğan 2022: 1822 ve 1824 tüzükleri). İki madde çelişmez." },

{ kimlik:"m-015255","toprak":false,  taraflar:["kazak-hanligi"], t:"1838-01-02", b:"Kenasarı Irgız ve Turgay bölgelerini Ruslardan geri aldı", tur:"toprak-kazanc", onem:4, dunya:2, kapsam:"dis",
  etiket:["askeri","toprak-kazanc","isyan","konu-askeri","konu-isyan"],
  yer_id:"Kazak bozkırı (Turgay)",
  d:"Kenasarı 1838'de Rus işgalindeki Irgız ve Turgay bölgelerini geri almayı başardı; yüzyıllardır otlak olarak kullanılan bu verimli toprakların kurtarılması halk arasında sevinçle karşılandı. Kenasarı ayrıca aksakallar meclisi kurmuş, Tavke Han'ın yarı şeriat yarı töreden oluşan kanunlarını yeniden yürürlüğe koymuş, sürgündeki Polonyalı subayların yardımıyla tüfek imal ettirmişti.",
  kaynak:"kazakistan (TDV)", "ic_not_t4": "TOPRAK4-0201: haritada değişim yok: Irgız ve Turgay 1847'ye dek Kazak Hanlığı; 1838 öncesi Rus tutuşu kaynakta okunmadı" },

{ kimlik:"m-015261","toprak":false,  taraflar:["kazak-hanligi"], t:"1838-07-12", b:"İsatay Tayman ayaklanması bastırıldı", tur:"isyan", onem:3, dunya:1, kapsam:"dis",
  etiket:["isyan","askeri","konu-askeri","konu-isyan"],
  yer_id:"Rın kumulları (Volga-Yayık arası)",
  d:"12 Temmuz 1838'deki ikinci savaşı Ruslar kazandı ve küçük cüz halkı boyun eğmek zorunda kaldı. Kenasarı'nın mücadelesi ise dokuz yıl daha sürecekti; iki ayaklanmanın ayrı ayrı ezilmesi, cüzlerin birleşememesinin bedelidir.",
  kaynak:"kazakistan (TDV)" },

{ kimlik:"m-015363","toprak":false,  taraflar:["kazak-hanligi"], t:"1843-06-05", b:"General Lebedev ve Bisyanov'un saldırısı püskürtüldü", tur:"savas", onem:3, dunya:1, kapsam:"dis",
  etiket:["askeri","savas","isyan","konu-askeri","konu-isyan"],
  yer_id:"Kazak bozkırı (Turgay)",
  d:"5 Haziran 1843'te General Lebedev ile General Bisyanov kumandasındaki birlikler Kenasarı üzerine yürüdü ve başarısızlığa uğradı. Bu sırada Kenasarı, Hokand Hanlığı'na karşı Buhara Emirliği ile bir ittifak kurmuştu; ittifak, üçe ayrılmış Türkistan hanlıkları arasında yeni bir mücadeleyi başlattı.",
  kaynak:"kazakistan (TDV)" },

{ kimlik:"m-015383","toprak":false,  taraflar:["kazak-hanligi"], t:"1844-08-14", b:"Kenasarı büyük zafer kazandı — Buhara ve Hîve onu Kazakların hanı tanıdı", tur:"savas", onem:4, dunya:2, kapsam:"dis",
  etiket:["askeri","savas","diplomasi","konu-askeri","konu-diplomasi"],
  yer_id:"Kazak bozkırı (Turgay)",
  d:"14 Ağustos 1844'te yapılan savaşı da kazanan Kenasarı'nın şöhreti daha da arttı ve Buhara ile Hîve hanları tarafından Kazakların hanı olarak tanındı. Bir isyan liderinin komşu devletlerce hükümdar tanınması, hanlığın hukuken diriltildiği tek andır.",
  kaynak:"kazakistan (TDV)" },

{ kimlik:"m-015393","toprak":false,  taraflar:["kazak-hanligi"], t:"1845-05-01", b:"Kenasarı Rus hâkimiyetini tanımayı reddetti", tur:"diplomasi", onem:3, dunya:1, kapsam:"dis",
  etiket:["diplomasi","siyaset","isyan","konu-siyasi","konu-diplomasi","konu-isyan"],
  yer_id:"Kazak bozkırı (Turgay)",
  d:"Ruslar anlaşma yolları aramaya başladı ve Mayıs 1845'te gelen heyet Kenasarı'dan Rusya'nın hâkimiyetini tanımasını istedi; Kenasarı bunu reddetti. Daha önce çarla görüşmek için Petersburg'a davet edildiğinde de görüşmenin şartı olarak işgal edilen Kazak topraklarından çıkılmasını öne sürmüştü.",
  kaynak:"kazakistan (TDV)" },

{ kimlik:"m-015394", taraflar:["kazak-hanligi"], t:"1845-09-01", b:"Kenasarı Karatav'ı boşaltmak zorunda kaldı", tur:"toprak-kayip", onem:3, dunya:1, kapsam:"dis",
  etiket:["askeri","toprak-kayip","konu-askeri"],
  yer_id:"Kazak bozkırı (Sarısu)",
  d:"Orenburg ve Sibirya'daki ordularıyla iki koldan saldıran Ruslara 1845 sonbaharına kadar dayanamayan Kenasarı kuvvetleri Karatav bölgesini boşaltarak önce Kök-Köl'e, bir yıl sonra Alatav istikametine çekildi. Kenasarı mücadeleyi bütün çabalarına rağmen üç cüze yayamamış, küçük ve büyük cüz gerekli desteği vermemişti.",
  kaynak:"kazakistan (TDV) — gün YAKLAŞIK, kaynak '1845 sonbaharına kadar' diyor" },

{ taraflar: ["kazak-hanligi"], kimlik:"m-015416","toprak":true,  t:"1847-01-01", b:"Kenasarı Kırgızlar tarafından öldürüldü — Kazak Hanlığı bitti", tur:"son", onem:5, dunya:3, kapsam:"dis",
  etiket:["askeri","son","siyaset","konu-askeri","konu-siyasi","konu-kisiler"],
  yer_id:"",
  d:"Alatav'a çekilen Kenasarı'nın birliklerine, Rusların kışkırtmasıyla Kırgızlar saldırdı. Böyle bir baskını beklemeyen Kenasarı, Kırgız topraklarını terkedip Çu ırmağının yukarı mecrasındaki Mey-Tuble vahasına çekildi; ikinci bir baskın sonucu adamlarıyla birlikte esir alındı ve öldürüldü. Kazak Hanlığı'nın siyasî varlığı bu tarihte sona erer.", ic_not_d:"⚠️ Mey-Tuble ve Alatav için yerleşim kaydı yok.",
  kaynak:"kazakistan (TDV) — gün YAKLAŞIK, kaynak yılı 1847 olarak veriyor (bibliyografyada 1843-1847)", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [teyit]: Çift teyit (yıl): UNESCO V 'the uprising of Khan Kenesari Kasymov and his intrepid lieutenant Naurazbey began in 1824 and lasted until 1847, when both ... were captured and tortured to death by Kyrgyz chiefs'. Ölüm yılı 1847 TDV ile aynı. Not: bibliyografik 1843-1847 aralığı UNESCO'da yok. [k2: Adle, C.; Habib, I. (ed.), History of Civilizations of Central Asia, cilt V: Development in contrast: from the sixteenth to the mid-nineteenth century, UNESCO, Paris 2003 (ISBN 978-92-3-103876-1); tam metin okundu: https://archive.org/details/history-of-civilizations-of-central-asia-v.-5-kashmir-treasure]" },

{ taraflar: ["hokand"], kimlik:"m-015431","toprak":false,  t:"1848-01-01", b:"Sultan Sâdık 20.000 aile ile Hokand Hanlığı'na katıldı", tur:"siyaset", onem:3, dunya:1, kapsam:"dis",
  etiket:["siyaset","goc","askeri","konu-askeri","konu-siyasi","konu-demografi"],
  yer_id:"Türkistan (Yesi)",
  d:"Kenasarı'nın ölümüyle millî mücadele ruhu zayıfladı. Kardeşi Sultan Sâdık, kendisine bağlı 20.000 aile ile Türkistan ve Karatav bölgelerine yerleşip Hokand Hanlığı'nın hâkimiyetine girdi ve Hokand ordusunda pansad unvanıyla hanlığın kuzey sınırını Ruslara karşı savundu. Kazak direnişi böylece başka bir devletin ordusuna taşındı.",
  kaynak:"kazakistan (TDV) — yıl YAKLAŞIK" },

{ taraflar: ["rusya"], kimlik:"m-015571", odak_yer:["Akmola (Akmolinsk)","Uralsk (Yayık)","Petropavlovsk (Kızılcar)"],"toprak":true,  t:"1854-06-22", b:"I. Nikola fermanı — bütün Kazak toprakları Rusya'ya bağlandı", tur:"son", onem:5, dunya:3, kapsam:"dis",
  etiket:["idari","kanun","toprak-kayip","konu-askeri","konu-siyasi","konu-idari","konu-hukuk"],
  yer_id:"Orenburg",
  d:"Rus Çarı I. Nikola, 22 Haziran 1854'te bir ferman çıkararak bütün Kazak topraklarının Rusya hâkimiyeti altına geçtiğini ve Kazakların Rus kanunlarına tâbi olduğunu ilân etti. Buna karşılık bazı boy beyleri Rus hâkimiyetini reddederek mücadeleyi sürdürdü; bozkırın hukukî ilhakı ile fiilî teslimi arasındaki fark yıllarca sürdü.",
  kaynak:"kazakistan (TDV)" },

{ taraflar: ["hive", "rusya"], kimlik:"m-016034","toprak":false,  t:"1873-06-01", b:"Sultan Sâdık Kâşgar'dan Hîve'ye geçip Ruslara karşı savundu", tur:"savas", onem:2, dunya:1, kapsam:"dis",
  etiket:["askeri","siyaset","konu-askeri","konu-siyasi"],
  yer_id:"Hîve",
  d:"1860'tan sonra Rusların Hokand Hanlığı'na saldırıp Hokand kuvvetlerini yenmesi üzerine Sultan Sâdık Kâşgar'a gidip Yâkub Bey'in yardımcısı oldu; 1873'te Hîve'ye geçerek Ruslara karşı bu hanlığın müdafaasında bulundu. Tek bir Kazak sultanının izlediği yol, Rus ilerleyişine karşı Türkistan'ın üç ayrı cephesinin nasıl birbirine bağlandığını gösterir.",
  kaynak:"kazakistan (TDV) — ay YAKLAŞIK" },

{ taraflar: ["rusya"], kimlik:"m-015900","toprak":false,  t:"1868-01-01", b:"1867-1868 nizamnameleri — toprak devlet malı ilân edildi", tur:"reform", onem:4, dunya:2, kapsam:"dis",
  etiket:["reform","kanun","ekonomi","sosyal","konu-ekonomi","konu-islahat","konu-sosyal","konu-hukuk"],
  yer_id:"Türkistan (Yesi)",
  d:"Rus idaresinin en radikal değişim alanı toprak ve mülkiyet oldu: bütün topraklar devlet malı ilân edilerek otlakların kullanım ve paylaşımı hükümet yöneticilerinin eline bırakıldı, Kazaklar göçebeliği ve hayvancılığı bırakıp yerleşik hayata ve ziraata zorlandı. Bu, geleneksel Kazak toplumunun ekonomik ve sosyal yapısını bozdu; alınan toprakların bir kısmına Rus göçmenler iskân edildi.",
  kaynak:"kazaklar (TDV)" },

{ taraflar: ["rusya"], kimlik:"m-015944","toprak":false,  t:"1870-01-01", b:"Orenburg'da dinî okullar açıldı — İslâm Kazaklar arasında yaygınlaştı", tur:"din", onem:3, dunya:1, kapsam:"ic",
  etiket:["din","kultur","sosyal","konu-din","konu-kultur","konu-egitim","konu-sosyal"],
  yer_id:"Orenburg",
  d:"XIX. yüzyılın ikinci yarısından itibaren İslâm, Kazaklar arasında önemli bir sosyal ve moral dinamik hâline geldi; Orenburg gibi merkezlerde dinî okullar açıldı ve dinî eğitim yaygınlaştı. Rusların İslâmiyet'i hâkimiyetlerine engel sayıp karşı koymalarına rağmen pek çok Kazak topluluğu sosyal ve hukukî düzenlemelerini İslâmî esaslara dayandırmaya başladı.",
  kaynak:"kazaklar (TDV) — yıl YAKLAŞIK, kaynak 'XIX. yüzyılın ikinci yarısından itibaren' diyor" },

{ taraflar: ["rusya"], kimlik:"m-016430","toprak":false,  t:"1891-01-01", b:"Kazak bozkırında 1891 nizamnamesi — Rus idaresinin son çerçevesi", tur:"reform", onem:3, dunya:1, kapsam:"dis",
  etiket:["reform","kanun","idari","konu-idari","konu-islahat","konu-hukuk"],
  yer_id:"Orenburg",
  d:"1891 düzenlemesi, 1917'ye kadar sürecek Rus yönetiminin son hukukî çerçevesini kurdu. Aynı dönemde geleneksel Kazak aristokrasisinin yerini iki kollu yeni bir aydın grubu aldı: Orenburg, Omsk ve Semipalatinsk'teki devlet okullarından yetişen seküler kadrolar ve Cedîdciliği benimseyen muhafazakârlar. Her ikisinin ortak noktası Rus politikalarına karşı olmaktı.",
  kaynak:"kazaklar (TDV)" },

{ taraflar: ["rusya"], kimlik:"m-016694","toprak":false,  t:"1905-11-01", b:"1905 Rus devrimi Kazak siyasî hayatını açtı", tur:"siyaset", onem:3, dunya:2, kapsam:"dis",
  etiket:["siyaset","sosyal","kultur","konu-siyasi","konu-kisiler","konu-kultur","konu-sosyal"],
  yer_id:"Orenburg",
  d:"1905 Rus devrimi Kazak siyasî hayatına yeni açılımlar getirdi: din adamlarının desteğini alan aydınlar siyasî ve kültürel alanda daha hür hareket etme imtiyazı aldı, siyasî partiler kuruldu, gazete ve dergi neşriyatındaki bazı kısıtlamalar kaldırıldı. Kazaklar İslâm'ın Ortodoksluk ile aynı hukukî çerçevede tanınmasını, topraklarının iadesini ve Kazak topraklarında yalnız Kazakların tam vatandaşlık hakkına sahip olmasını talep etmeye başladı.",
  kaynak:"kazaklar (TDV) — ay YAKLAŞIK" },

{ taraflar: ["rusya"], kimlik:"m-017142","toprak":false,  t:"1916-07-01", b:"1916 ayaklanması — seferberlik fermanı bozkırı ateşe verdi", tur:"isyan", onem:4, dunya:3, kapsam:"dis",
  etiket:["isyan","askeri","sosyal","konu-askeri","konu-isyan","konu-sosyal"],
  yer_id:"Kazak bozkırı (Turgay)",
  d:"I. Dünya Savaşı sırasında Rusların on sekiz-kırk üç yaş arası erkekleri askere almak istemesi üzerine 1916'da büyük bir ayaklanma çıktı; arka planda uzun süreli toprak politikası rahatsızlığı, ağır vergiler ve savaş döneminde el konulan Kazak kaynakları vardı. Rus ordusu otoritesini büyük kayıplarla yeniden sağladı, fakat Kazak-Rus ilişkileri bir daha bu gerginlikten kurtulamadı.",
  kaynak:"kazaklar + kazakistan (TDV) — ay YAKLAŞIK" },

{ taraflar: ["rusya-gecici-hukumet"], kimlik:"m-017202","toprak":false,  t:"1917-04-01", b:"Orenburg'da ilk Umumi Kazak Kurultayı toplandı", tur:"siyaset", onem:4, dunya:2, kapsam:"ic",
  etiket:["siyaset","idari","kultur","konu-siyasi","konu-idari","konu-kultur"],
  yer_id:"Orenburg",
  d:"Nisan 1917'de Orenburg'da toplanan ilk umumi Kazak kurultayı resmen siyasî otonomi, idarede ve okullarda Kazak Türkçesinin resmî dil olması taleplerini gündeme getirdi. Birkaç ay sonraki ikinci ve üçüncü kurultaylarda ordu kurma, anayasa hazırlama ve seçim yapma kararı alındı; Alaş Partisi ve ardından Alaş Orda hükümeti bu kararlardan doğdu.",
  kaynak:"kazaklar + kazakistan (TDV)" },

{ taraflar:["alas-ozerkligi"], kimlik:"m-017256", toprak:true, t:"1917-12-26", b:"Alaş Orda — Kazakistan muhtariyetini ilân etti", tur:"kurulus", onem:5, dunya:3, kapsam:"ic", etiket:["siyaset", "kurulus", "idari", "konu-siyasi", "konu-idari"], yer_id:"Orenburg", d:"Rusya'da iç savaş sürerken Aralık 1917'de Kazakistan muhtariyetini ilân etti; kurulan hükümetin adı Alaş Orda oldu. Bu, Kenasarı'nın 1847'deki ölümünden bu yana Kazakların kendi adına kurduğu ilk siyasî otoritedir ve iki yıl yaşayacaktır.", kaynak:"TDV İslâm Ansiklopedisi, «Kazakistan» (Aralık 1917) ; History of Civilizations of Central Asia, Vol. VI (UNESCO, Paris 2005), s.161, 249: İkinci Bütün Kazak Kurultayı 5-13 Aralık 1917’de toplandı, özerklik orada ilan edildi · TDV İslâm Ansiklopedisi, «KAZAKİSTAN» https://islamansiklopedisi.org.tr/kazakistan — «Kazakistan muhtariyetini ilân etti (Aralık 1917)… hükümetin adı Alaş Orda oldu» [yalnız yıl teyitli; gün teyitsiz] · 30.12.2026: e-history.kz (show/9232) kurultayı 5-12 Aralık (eski takvim) = 18-25 Aralık tarihlendirir; özerklik kararının 13 Aralık (eski) = 26 Aralık günü teyit edilemedi, gün değiştirilmedi", ic_not:"GEZI-ORTAASYA-3012: gün 1917-12-13 (Jülyen) idi, 1917-12-26 (Gregoryen) yapıldı. Kaynak kurultayın son gününü verir, ilan gününü ayrıca yazmaz.", odak_yer:["Orenburg"], ic_not_ikiz:"İKİZ7-0101: aynı olayı anlatan maddeler birleştirildi. «Orenburg'daki II. Bütün Kazak Kurultayı Alaş özerkliğini ilan eder, 25 üyeli geçici halk konseyi Alaş Orda'yı ve Alihan Bökeyhanov başkanlığındaki geçici hükûmeti kurar.» (m-028958, devletler.js, 1917-12-26) kaynak sayılmayan atıf: Wikipedia 'Alash Autonomy' (ikincil) https://en.wikipedia.org/wiki/Alash_Autonomy; qalam.global 'Three years of autonomy' https://qalam.global/en/articles/tri-goda-avtonomii-ru notu: [01.01.2027: kaynak alanından taşınan çalışma notu] 30.12.2026: e-history.kz (show/9232) kurultayı 5-12 Aralık (eski takvim) = 18-25 Aralık tarihlendirir; özerklik kararının 13 Aralık (eski) = 26 Aralık günü teyit edilemedi, gün değiştirilmedi (CELISKI-DEFTERI.md)" },

{ taraflar: ["sovyet-rusya", "alas-ozerkligi"], kimlik:"m-017431","toprak":true,  t:"1919-01-01", b:"Kızılordu Kazakistan'ı işgal etti", tur:"isgal", onem:4, dunya:2, kapsam:"dis",
  etiket:["askeri","isgal","siyaset","konu-askeri","konu-siyasi"],
  yer_id:"Orenburg",
  d:"1919'da Kızılordu birlikleri Kazakistan'ı işgal ederek özerk Kazakistan'ın yerine 20 Ağustos 1920'de Kazak Özerk Sovyet Sosyalist Cumhuriyeti'ni kurdu. Alaş Orda önderlerinin çoğu 10 Aralık 1919'da Sovyet iktidarını tanıdı; Kırgız Devrim Komitesi Alaş Orda kurumlarını Mart 1920'de kaldırdı. 1924'te yeni Sovyet cumhuriyetlerinin teşkili sırasında ilâve edilen topraklarla Kazakistan'ın bugünkü sınırları belirlendi.",
  kaynak:"kazakistan (TDV) — gün YAKLAŞIK · Encyclopedia of Russian History, «Alash Orda» (encyclopedia.com, okundu 02.01.2027)" },

// === F) KIRGIZLAR ==========================================================
// 🔴 devletler.js'te "kirgiz" künyesi YOKTUR (431 künyenin tam metin taraması).
// Bu maddeler ayrı bir kimliğe bağlanmadan, geçtikleri coğrafyanın olayı
// olarak yazıldı. Ayrı künye açılması koordinatörün kararıdır.

{ taraflar: ["mogol-imparatorlugu", "yenisey-kirgiz"], kimlik:"m-006480","toprak":true,  t:"1207-01-01", b:"Kırgızlar Cengiz Han'a itaat eden ilk Türk kavmi oldu", tur:"siyaset", onem:4, dunya:2, kapsam:"dis",
  etiket:["siyaset","askeri","konu-askeri","konu-siyasi"],
  yer_id:"",
  d:"Cengiz Han, Merkit ve Naymanlarla olan savaşları sırasında Kırgızları da itaat altına aldı (1207). Kaynak, Kırgızların Cengiz Han'a itaat eden ilk Türk kavmi olduğunu kaydeder. 1217'de direnmeye kalkıştılarsa da ertesi yıl Cengiz'in oğlu Cuci tarafından yenilgiye uğratılıp tekrar imparatorluğa bağlandılar.",
  kaynak:"kirgizlar (TDV, madde: kirgizlar — içerik okundu, 2026-08-22)", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [teyit]: Çift teyit (yıl): UNESCO V (Kırgızlar bölümü) 'In 1207 the Kyrgyz beks ... in southern Siberia were obliged to submit to Chinggis Khan'. 'Cengiz Han'a itaat eden ilk Türk kavmi olması' iddiası kaynakta yok: 'okunmadı' (sıralama çıkarım). Konvansiyon: Gizli Tarih/Cuveynî kaynaklı 1207 (alternatif 1208 tartışması beyan edilmeli; okunmadı). [k2: Adle, C.; Habib, I. (ed.), History of Civilizations of Central Asia, cilt V: Development in contrast: from the sixteenth to the mid-nineteenth century, UNESCO, Paris 2003 (ISBN 978-92-3-103876-1); tam metin okundu: https://archive.org/details/history-of-civilizations-of-central-asia-v.-5-kashmir-treasure] ÇİFT TEYİT (UMIT 16.12.2026, yıl düzeyi): TDV İslâm Ansiklopedisi «Kırgızlar» md. + Isakov, Yenisey Kırgızları ile Cengiz Oğullarının Siyasi Münasebetleri (XIII. Yüzyıl), DOI 10.7816/sad-01-03-03, s.3-4 (Barthold'dan: 1207'de Cengiz'e bağlanan ilk Türk kavmi; Cuci'nin 1207 Yenisey seferi)." },

{ taraflar:["mogol-imparatorlugu", "yenisey-kirgiz"], kimlik:"m-006633", toprak:true, t:"1218-01-01", b:"Cuci Kırgız direnişini bastırdı", tur:"savas", onem:2, dunya:1, kapsam:"dis", etiket:["askeri", "savas", "konu-askeri"], yer_id:"", d:"1217'de Moğollara karşı direnmeye kalkışan Kırgızlar, ertesi yıl Cengiz Han'ın oğlu Cuci tarafından yenilgiye uğratılıp tekrar imparatorluğa bağlandılar. Bu tarihten sonra Kırgızlar uzun süre Kalmuk ve Kazak hâkimiyeti altında, göçebe hayat tarzı içinde tecrit edilmiş biçimde yaşadı.", kaynak:"kirgizlar (TDV) · TDV İslâm Ansiklopedisi, İsmail Türkoğlu, \"Kırgızlar\" md., 2019, https://islamansiklopedisi.org.tr/kirgizlar («1217’de Moğollar’a karşı direnmeye kalkıştılarsa da ertesi yıl Cengiz Han’ın oğlu Cuci tarafından yenilgiye uğratılıp tekrar imparatorluğa bağlandılar.») | TDV İslâm Ansiklopedisi, Mustafa Kafalı, \"Cengiz Han\" md., 1993, https://islamansiklopedisi.org.tr/cengiz-han («Daha sonra oğlu Cuci’yi Kırgızlar üzerine sevkederek âsi Kırgız ilini hâkimiyeti altına aldı.»)", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [teyit]: Çift teyit (yıl): UNESCO V 'When they rose against him in 1218 their rebellion was put down by troops headed by Jöchi, the eldest son of Chinggis Khan'. Gün yok, 1218-01-01 yıl-hassasiyeti. [k2: Adle, C.; Habib, I. (ed.), History of Civilizations of Central Asia, cilt V: Development in contrast: from the sixteenth to the mid-nineteenth century, UNESCO, Paris 2003 (ISBN 978-92-3-103876-1); tam metin okundu: https://archive.org/details/history-of-civilizations-of-central-asia-v.-5-kashmir-treasure]", yer:"Yenisey", odak_yer:["Karakurum"], ic_not_ikiz:"İKİZ6-0101: aynı olayı anlatan maddeler birleştirildi. «Cuci Kırgızları yenip yeniden imparatorluğa bağladı» (m-006632, kronoloji_cok_dogu_500_1281.js, 1218-01-01 · 1218 (ay-gün yok)) metni: «Cengiz Han'ın oğlu Cuci Kırgız direnişini ertesi yıl (1218) bastırıp âsi Kırgız ilini yeniden Moğol hâkimiyetine soktu.» notu: Cengiz Han md. bu seferi 1217 anlatısı içinde, Kırgızlar md. 1218 olarak verir (iki TDV yılı bir yıl ayrışıyor): Kırgızlar md. esas alındı." },


{ kimlik:"m-012531","toprak":false,  t:"1650-01-01", b:"Kırgızların İslâmlaşması tamamlandı", tur:"din", onem:3, dunya:1, kapsam:"ic",
  etiket:["din","sosyal","kultur","konu-din","konu-kultur","konu-sosyal"],
  yer_id:"",
  d:"Kırgızlar, müslüman Türk toplulukları arasında İslâmiyet'i en geç kabul edenlerdendir; İslâm'a geçişleri XVI-XVII. yüzyıllarda tamamlanmıştır. Bu geç kabul, bölgedeki öteki Türk hanlıklarıyla siyasî ilişkilerinin de geç kurulmasının sebeplerinden biridir.",
  kaynak:"kirgizlar (TDV) — tarih TEMSİLÎ, kaynak yüzyıl aralığı veriyor" },

{ taraflar: ["qing-hanedani", "hokand"], kimlik:"m-015755","toprak":true,  t:"1862-01-01", b:"Kırgız kumandanı Sâdık Bey Kâşgar'a girdi", tur:"savas", onem:3, dunya:1, kapsam:"dis",
  etiket:["askeri","siyaset","konu-askeri","konu-siyasi"],
  yer_id:"Kaşgar",
  d:"1862'de Kırgız kumandanı Sâdık Bey Kâşgar'a girdi; iki yıl sonra 1864'te Ruslara tâbi oldu. Bu iki tarih, Kırgızların Tarım havzasındaki hanlık mücadelesine karıştığı ve ardından Rus idaresine geçtiği kısa pencereyi işaretler.",
  kaynak:"kirgizlar (TDV)" },

{ taraflar: ["rusya"], kimlik:"m-015801","toprak":true,  t:"1864-01-01", b:"Kırgızlar Rus hâkimiyetine girdi", tur:"toprak-kayip", onem:4, dunya:2, kapsam:"dis",
  etiket:["siyaset","toprak-kayip","konu-askeri","konu-siyasi"],
  yer_id:"", odak_yer:["Narın (Naryn)", "Issık Göl havzası", "Oş"],
  d:"Kâşgar'a giren Sâdık Bey 1864'te Ruslara tâbi oldu ve Kırgızların yaşadığı topraklar Rus idaresine geçti. Bu topraklar 1917'ye kadar Türkistan Genel Valiliği'nin Semireçye, Sirderya, Fergana ve Semerkant bölgelerine dahil edildi.",
  kaynak:"kirgizlar (TDV)" },

{ taraflar: ["rusya"], kimlik:"m-016790","toprak":false,  t:"1911-01-01", b:"İlk Kırgızca kitaplar basıldı", tur:"kultur", onem:3, dunya:1, kapsam:"ic",
  etiket:["kultur","edebiyat","bilim","konu-bilim","konu-kultur"],
  yer_id:"Kazan",
  d:"Göçebe hayat süren Kırgızlar arasında maarif geç yayıldı. Kırgızca ilk kitaplar 1911'de basıldı: M. Şamırkanov'un Kazan'da çıkan Kıssa Zilzalisı (Zelzele hikâyesi) ve K. Sarsekeev'in Ufa'da çıkan Alippe (Elifbâ). Bir yıl sonra I. Arabaev'in Orenburg'da basılan Cazuu Örnöktörü'nden başka eser yok gibidir.",
  kaynak:"kirgizlar (TDV)" },

{ taraflar: ["rusya"], kimlik:"m-017138","toprak":false,  t:"1916-06-25", b:"II. Nikola'nın fermanı Kırgız ayaklanmasını başlattı", tur:"isyan", onem:4, dunya:2, kapsam:"dis",
  etiket:["isyan","askeri","sosyal","konu-askeri","konu-isyan","konu-sosyal"],
  yer_id:"", odak_yer:["Issık Göl havzası", "Balasagun (Ak-Beşim)"],
  d:"25 Haziran 1916'da Çar II. Nikola'nın fermanıyla on dokuz-kırk üç yaş arası bütün Kırgız erkekleri cephe gerisinde çalıştırılmak üzere göreve çağrıldı; Kırgızlar ayaklandı ve isyan kısa sürede bütün Türkistan'a yayıldı. Çarlık idaresi olağan üstü hâl ilân edip yüzlerce kişiyi katletti, Kırgızları Çu ve Isık Göl vadilerinden dağlara sürüp 4 milyon hektar toprağa el koydu; halk açlığa mahkûm edildi ve binlerce insan öldü.",
  kaynak:"kirgizlar (TDV)" },

// === G) TARIM HAVZASI: MOĞULİSTAN → YARKENT (SA'İDİYYE) → HOCALAR →
//        YÂKUB BEY (1347-1878) ==============================================
// ⚠️ Koordinatörün "kasgar (Yarkend)" dediği kimlik devletler.js'te YOK.
// Gerçeği ÜÇ künyedir: mogulistan · yarkent-hanligi · yakub-beg.
// TDV kasgar maddesi şehir tarihidir ve üçünü de kapsar; yarkent slug'ı ÖLÜ.

{ kimlik:"m-008397", ic_not:"[01.01.2027: kaynak alanından taşınan çalışma notu] devletler.js mogulistan künyesi — TDV'de müstakil madde YOK, dayanak standart akademik kaynak", toprak:true, taraflar:["mogulistan"], t:"1347-01-02", b:"Tuğluk Timur Çağatay ulusunun doğu kanadında han ilân edildi — Moğulistan doğdu", tur:"kurulus", onem:5, dunya:3, kapsam:"ic", etiket:["kurulus", "hanedan", "siyaset", "konu-siyasi", "konu-kisiler", "konu-hanedan"], yer_id:"Gulca (Yining)", d:"Çağatay Hanlığı'nın doğuya çekilen kolu, 1347'de Tuğluk Timur'un han ilân edilmesiyle ayrı bir siyasî gövde hâline geldi. Moğulistan diye anılan bu yapı, batı ucu 1514'te Yarkent Hanlığı'na dönüşene ve Turfan kolu Cungar fethine kadar üç yüz otuz yıl sürdü.", ic_not_d:"⚠️ Modern Moğolistan (Bogd Hanlık, 1911) ile karıştırılmamalıdır, aralarında 231 yıl vardır.", kaynak:"Encyclopaedia Iranica «Central Asia v»: 747-48/1347 [yalnız yıl teyitli; gün teyitsiz]", ic_not_kaynak:"(künyenin kendi beyanı)", odak_yer:["Almalık"], ic_not_ikiz:"İKİZ2-0101: aynı olayı anlatan maddeler birleştirildi. «Tuğluk Timur, Çağatay ulusunun doğu kanadında han ilân edildi» (m-023927, devletler.js, 1347-01-01) notu: [01.01.2027: kaynak alanından taşınan çalışma notu] yıl künyeden: Encyclopaedia Iranica «Central Asia v»: 747-48/1347 [yalnız yıl teyitli; gün teyitsiz] | kaynaktan çıkan parça: atlasın mogulistan kaydı — TDV'de müstakil madde YOK, dayanak standart akademik kaynak" },

{ kimlik:"m-009042","toprak":false,  taraflar:["mogulistan"], t:"1399-01-01", b:"Mirza İskender Kâşgar, Yârkend ve Aksu'yu zaptetti", tur:"toprak-kazanc", onem:3, dunya:2, kapsam:"dis",
  etiket:["askeri","toprak-kazanc","konu-askeri"],
  yer_id:"Kaşgar",
  d:"XIV. yüzyılın ikinci yarısından itibaren Kâşgar ve çevresine Moğol asıllı Duğlatlar hâkim olmuştu. Timur Hârizm'e sefer düzenlerken onların üzerine de ordu sevketti; 1399'da gönderdiği torunu Mirza İskender, Yârkend ve Aksu ile birlikte Kâşgar'ı da zaptetti. Tarım havzası böylece Timurlu nüfuzuna girdi.",
  kaynak:"kasgar (TDV, madde: kasgar — içerik okundu, 2026-08-22)", "ic_not_t4": "TOPRAK4-0201: haritada değişim yok: üç şehir Moğulistan'da kalır; sefer mi, garnizonlu alış mı kaynakta okunmadı" },

{ kimlik:"m-009133","toprak":true,  taraflar:["mogulistan"], t:"1403-01-01", b:"Ankara Savaşı'ndan getirilen Kara Tatarlar Kâşgar taraflarına yerleştirildi", tur:"sosyal", onem:2, dunya:2, kapsam:"dis",
  etiket:["sosyal","goc","konu-sosyal","konu-demografi"],
  yer_id:"Kaşgar",
  d:"Hoten, Endican ve Kâşgar'ı Şâhruh'un oğlu İbrâhim Sultan'a veren Timur, Ankara Savaşı'ndan sonra Anadolu'dan getirdiği 30.000 çadır Kara Tatar'ın bir kısmını Kâşgar taraflarına yerleştirdi. Anadolu'dan Tarım havzasına yapılan bu zorunlu göç, iki uç coğrafyayı tek bir siyasî kararla birbirine bağlayan ender vakalardandır.",
  kaynak:"kasgar (TDV) — yıl YAKLAŞIK, kaynak Ankara Savaşı sonrasını işaret ediyor" },

{ kimlik:"m-009310","toprak":true,  taraflar:["mogulistan"], t:"1416-01-01", b:"Uluğ Bey Kâşgar'a hâkim oldu, Duğlatlar Tarım'dan uzaklaştırıldı", tur:"toprak-kazanc", onem:3, dunya:1, kapsam:"dis",
  etiket:["askeri","siyaset","hanedan","konu-askeri","konu-siyasi","konu-hanedan","konu-sanayi"],
  yer_id:"Kaşgar",
  d:"1416'da Timur'un torunu Uluğ Bey, Emîrek Ahmed'in idaresindeki Kâşgar'a da hâkim oldu ve aynı yıl Duğlatlar Tarım havzasından tamamen uzaklaştırıldı. Ancak Duğlatlar geri döndü ve Kâşgar'ı tekrar ele geçirerek 1499 veya 1514'e kadar hüküm sürdü.",
  kaynak:"kasgar (TDV)", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [teyit]: çift teyit (yıl): TDV kasgar + Barthold; [yalnız yıl teyitli; gün teyitsiz] — Barthold olayı 1416'nın Mart-Nisan seferi sonrasına yerleştirir, yani 1416-01-01 gerçek olaydan öncedir; sınıra bağlı değilse t:1416-01-01 konvansiyonu (yıl bilinen madde) uygundur. Duğlatların Tarım'dan uzaklaştırılması kısmı Barthold'da ayrıca okunmadı. [k2: V. V. Barthold, Four Studies II: Ulugh-Beg (Brill 1958), §39 ve Ek B: «1416. Ulugh-beg on the Sir-Darya against the Uzbeks (March-April). He annexes Kashghar. Embassy from Moghulistan»; Ahmad'ın Herat'a bahar 1416'da dönüşü, Kâşgar'da vali bırakılması — https://archive.org/details/barthold-1963-four-studies-history-central-asia-v-2]" },



{ kimlik:"m-012043", toprak:true, taraflar:["mogulistan", "yarkent-hanligi"], t:"1606-01-01", b:"Emîr İsmâil Kâşgar'ın idaresini ele aldı", tur:"hukumdar", onem:3, dunya:1, kapsam:"ic", etiket:["hanedan", "hukumdar", "konu-hanedan"], yer_id:"Kaşgar", d:"1606'da Çağatay hânedanına mensup Emîr İsmâil Kâşgar'a hâkim oldu. Onun zamanında halk üzerinde büyük nüfuzu bulunan Âfâk Hoca yükselecek ve hanlığın siyasî iradesi hânedandan tarikat şeyhlerine geçecekti.", kaynak:"kasgar (TDV)", odak_yer:["Yarkent"], ic_not_ikiz:"İKİZ4-0101: aynı olayı anlatan maddeler birleştirildi. «Çağatay hânedanından Emîr İsmâil Kâşgar'ın idaresini eline aldı» (m-025479, devletler.js, 1606-01-01)" },

{ taraflar:["yarkent-hanligi", "cungar"], kimlik:"m-012779", toprak:true, t:"1678-01-01", b:"Âfâk Hoca Kalmuk desteğiyle emîr oldu — hocalar dönemi başladı", tur:"din", onem:5, dunya:3, kapsam:"dis", etiket:["din", "siyaset", "isgal", "konu-askeri", "konu-siyasi", "konu-din"], yer_id:"Kaşgar", d:"Halk üzerinde büyük nüfuzu bulunan Âfâk (Appak, Abak) Hoca, Kalmukların yardımıyla 1678'de Kâşgar'ın emîri oldu. Böylece başlayan Hocalar dönemi XIX. yüzyıla kadar devam etti. Dinî bir liderliğin yabancı bir göçebe gücün süngüsüyle siyasî iktidara dönüşmesi, Tarım havzasının iki yüz yıllık kaderini belirledi.", kaynak:"kasgar (TDV)", odak_yer:["Yarkent"], ic_not_ikiz:"İKİZ2-0101: aynı olayı anlatan maddeler birleştirildi. «Âfâk Hoca, Kalmuk desteğiyle şehrin emîri oldu; Hocalar dönemi başladı» (m-025863, devletler.js, 1678-01-01)" },

{"kimlik":"m-012815","toprak":true,"taraflar":["cungar","yarkent-hanligi"],"t":"1680-01-01","b":"Galdan Han Kâşgar ve Yarkent'i aldı","tur":"toprak-kazanc","onem":4,"dunya":3,"kapsam":"dis","etiket":["askeri","toprak-kazanc","isgal","konu-askeri"],"yer_id":"Kaşgar","d":"Cungar Hanlığı'nın önemli hükümdarlarından Galdan Han, 1679'da Hami ile Turfan'ı aldıktan sonra 1680'de Kâşgar, Yarkent ve Hoten'i hâkimiyetine soktu, Yarkent Hanı İsmâil'i esir etti. Tarım havzasının hanlıkları böylece Cungar tâbiiyetine girdi.","kaynak":"kalmuklar (TDV, madde: kalmuklar) · History of Civilizations of Central Asia V (UNESCO 2003), s. 149 (J. Miyawaki), s. 188 (Ma Dazheng) · Hodong Kim, Holy War in China (Stanford UP 2004), s. 8","ic_not":"16.12 YENİ-DÜNYALAR DENETİMİ [celiski]: ÇELİŞKİ: UNESCO V (Tarım havzası bölümü) 'Galdan invaded the Chaghatayid khanate and took Ismā'īl Khan prisoner in 1680'; dipnot 39: 'The date for Galdan's expedition is variously given, ranging from 1678 to 1683. The year 1680 seems to have been accepted by most authorities, though Zlatkin suggests 1679.' 1682 yalnız Yarkent'te isyan ve Abdurreşid'in İli'ye kaçışı için verilmiş. Atlas 1682-01-01 'Kaşgar'ı ve bütün Moğolistan'ı fethetti'. Yıl çelişkili, kaynak aralığı beyan ediyor. [k2: Adle, C.; Habib, I. (ed.), History of Civilizations of Central Asia, cilt V: Development in contrast: from the sixteenth to the mid-nineteenth century, UNESCO, Paris 2003 (ISBN 978-92-3-103876-1); tam metin okundu: https://archive.org/details/history-of-civilizations-of-central-asia-v.-5-kashmir-treasure] ÖNERİ (uygulanmadı, karar KASA/Emre): t: 1682 -> 1680 (UNESCO V; çoğunluk görüşü) — uygulamadan önce Zlatkin 1964 / Barthold ile hakem; ic_not'ta 1678-1683 aralığı beyan edilmeli. · ÇELİŞKİ: UNESCO, HCCA V, s.193 dipnot 39: seferin yılı 1678-1683 arasında verilir, çoğu kaynak 1680 der. TDV günü (1682) şimdilik kaldı; defterde. · GEZI-ORTAASYA2-3012", "ic_not_t":"LAB2-3112: t 1682-01-01 → 1680-01-01; dayanak: HAKEMLİ KARAR (31.12.2026): yıl 1680. Çelişki: TDV kalmuklar 1682 (kayıttaki okuma; TDV bu oturumda 403, yeniden okunmadı). Teyit: J. Miyawaki, UNESCO HCCA V bölüm 6 (2003) s.149, 157 — 1680; Ma Dazheng, UNESCO HCCA V bölüm 7 (2003) s.188 — 1680, s.193 dn.39 aralık 1678-1683, çoğunluk 1680; Hodong Kim 2004 s.8 'ca. 1680' (dayanağı Churas Khronika, Akimushkin 1976). Howorth I s.623 1678 (azınlık). 1682 UNESCO V'te yalnız Yarkent isyanı/Abdurreşid'in İli'ye kaçışıdır. 'Bütün Moğolistan' 1688 Halha seferidir (UNESCO V s.149).", "ic_not_b":"LAB2-3112 düzeltme: önceki «Kâşgar'ı ve bütün Moğolistan'ı fethetti»; dayanak: t notunda", "ic_not_d":"LAB2-3112 düzeltme: önceki «Hanlığı adıyla tanınan Doğu Kalmuklarının önemli hükümdarlarından Galdan Han, Halhaları da egemenliği altına alarak 1682'de Kâşgar'ı ve arkasından bütün Moğolistan'ı feth»; dayanak: t notunda", "kesinlik":"yil", "ic_not_kaynak":"LAB2-3112: kaynak alanından iç notlar ayıklandı; önceki: kalmuklar (TDV, madde: kalmuklar — içerik okundu, 2026-08-22) · History of Civilizations of Central Asia V (UNESCO 2003), s. 149 (J. Miyawaki), s. 188 (Ma Dazheng) · Hodong Kim, Holy War in China (Stanford UP 2004), s. 8"},

{ taraflar:["yarkent-hanligi", "cungar"], kimlik:"m-013120", toprak:true, t:"1705-01-01", b:"Yarkent Hanlığı fiilen sona erdi", tur:"son", onem:5, dunya:2, kapsam:"dis", etiket:["siyaset", "son", "toprak-kayip", "konu-askeri", "konu-siyasi"], yer_id:"Yarkent (Şaçe)", d:"Cungar hâkimiyetinin pekişmesiyle Yarkent (Sa'îdiyye) Hanlığı fiilen sona erdi. Tarım havzasında Çağatay soyundan gelen hânedanın 191 yıllık idaresi böylece bitti; bölgeyi bundan sonra Hocalar Cungar denetiminde yönetecekti.", kaynak:"atlasın yarkent-hanligi kaydı — TDV müstakil madde vermiyor, dayanak standart akademik kaynak", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [celiski]: ÇELİŞKİ: UNESCO V 'the dynasty, with its 14 successive khans, continued to rule until its extinction in 1696'; 'The khanate lingered on ... until 1696'; 1696'da Muhammed Mü'min han atandı ve Yarkent beyleri Kırgızlarla birlikte onu esir aldı, Cungar birlikleri güneye yürüdü. Atlas 1705 'fiilen sona erdi'. Kaynak tutarlı olarak 1696 veriyor; 1705 teyit bulmadı. Künye atlas kaydıdır, dayanak sayılmaz (CLAUDE.md 'Atlas referans değildir'). [k2: Adle, C.; Habib, I. (ed.), History of Civilizations of Central Asia, cilt V: Development in contrast: from the sixteenth to the mid-nineteenth century, UNESCO, Paris 2003 (ISBN 978-92-3-103876-1); tam metin okundu: https://archive.org/details/history-of-civilizations-of-central-asia-v.-5-kashmir-treasure] ÖNERİ (uygulanmadı, karar KASA/Emre): t: 1705 -> 1696 (UNESCO V); künye yarkent-hanligi uç yılı ayrıca (devlet öldüyse dönemi KISALT sınıfı) gözden geçirilmeli; Değişmez 2 bağı olabilir. | [01.01.2027: kaynak alanından taşınan çalışma notu] devletler.js yarkent-hanligi künyesi — TDV müstakil madde vermiyor, dayanak standart akademik kaynak", odak_yer:["Yarkent"], ic_not_ikiz:"İKİZ5-0101: aynı olayı anlatan maddeler birleştirildi. «Cungar hâkimiyetinin pekişmesiyle hanlık fiilen sona erdi» (m-025999, devletler.js, 1705-01-01)" },



{ ic_not:"BORC5-0201: Kim («At the beginning of January 1865») ve Boulger («first days of January, 1865») ay başında birleşir. TDV'nin 1000 kişi sayısı ikisiyle çelişir (Kim birkaç yüz, Boulger Hokand'da 68), metinden çıkarıldı.",  kimlik:"m-015830","toprak":false,  taraflar:["yakub-beg"], t:"1865-01-01", ic_not_t:"LAB-3112: t 1865-01-15 → 1865-01-01; dayanak: yakub-beg (TDV, madde: yakub-beg — içerik okundu, 2026-08-22) — gün YAKLAŞIK, kaynak 'Ocak 1865' diyor · LAB-3112c (sayfa görülmedi, geri dönüş): t 1865-01-01 → 1865-01-15 (eski gün); aday: Ocak 1865; TDV/yakub-beg denenmedi (site 403 veriyor); kayıttaki dayanak: yakub-beg (TDV, madde: yakub-beg — içerik okundu, 2026-08-22) — gün YAKLAŞIK, kaynak 'Ocak 1865' diyor", kesinlik:"ay", b:"Yâkub Beg Hokand'dan Kâşgar'a gönderildi", tur:"savas", onem:4, dunya:2, kapsam:"dis",
  etiket:["askeri","siyaset","konu-askeri","konu-siyasi"],
  yer_id:"Kaşgar",
  d:"Kâşgar Hanı Gasıp Sıddık Beg, Kâşgar ve Yenihisar kalelerindeki Çin birliğiyle başa çıkamayınca Hokand Hanlığı'ndan yardım istedi. Hokand'ın fiilî hâkimi başkumandan Âlim Kul küçük bir birlikle Yâkub Beg'i gönderdi. Oş'ta sayısı birkaç yüze çıkan birlik Ocak 1865 başında Kâşgar'a vardı. Çinlilere karşı koyan Yâkub Beg halkın takdirini kazandı ve on üç yıl sürecek devletinin ilk adımını attı.",
  kaynak:"yakub-beg (TDV, madde: yakub-beg — içerik okundu, 2026-08-22) — gün YAKLAŞIK, kaynak 'Ocak 1865' diyor · Ho-dong Kim, Holy War in China: The Muslim Rebellion and State in Chinese Central Asia 1864-1877 (Stanford UP 2004), «Occupation of Kashghar» öncesi · D. C. Boulger, The Life of Yakoob Beg (1878), s. 102-103" },

{ kimlik:"m-015844","toprak":true,  taraflar:["yakub-beg"], t:"1866-01-01", b:"Yenihisar, Yârkend ve Hoten ele geçirildi", tur:"toprak-kazanc", onem:4, dunya:2, kapsam:"dis",
  etiket:["askeri","toprak-kazanc","konu-askeri"],
  yer_id:"Hotan",
  d:"Çarpışmalarda öldürülen Gasıp Sıddık Beg'in yerine han ilân edilen Hoca Büzürg Han Töre, Yâkub Beg'i kumandanlığa getirip geniş yetkiler verdi. Büzürg Han'ın yetersizliğinden faydalanıp askerî ve mülkî kadrolara hâkim olan Yâkub Beg, 1866'da Yenihisar'ı, Kâşgar Yenişehiri'ni, Yârkend ve Hoten'i ele geçirdi.",
  kaynak:"yakub-beg (TDV)" },

{ taraflar: ["yakub-beg"], kimlik:"m-015866","toprak":true,  t:"1866-01-01", b:"Yâkub Beg Büzürg Han'ı tutuklayıp Kâşgar'ın hükümdarı oldu", tur:"kurulus", onem:5, dunya:3, kapsam:"ic",
  etiket:["siyaset","kurulus","hukumdar","konu-siyasi","konu-hanedan"],
  yer_id:"Kaşgar",
  d:"Yâkub Beg, adına savaştığı Büzürg Han'ı 1866 baharında bertaraf edip Kâşgar'da hükümdarlığı kendi üstüne aldı. «Atalık gazi» unvanını ona Buhara emîri verdi. Çağdaşlarına göre Orta Asya'da ilk defa yarı modern bir devlet kurulmuştu.",
  kaynak:"Hodong Kim, Holy War in China (Stanford UP 2004), s. 87-88, 99-100 · D. C. Boulger, The Life of Yakoob Beg (London 1878), s. 117-118 · TDV İslâm Ansiklopedisi, «Yâkub Beg» md.", ic_not_t:"LAB2-3112: t 1867-01-01 → 1866-01-01; dayanak: Büzürg Han'ın bertarafı ve Yâkub Beg'in hükümdarlığı 1866 (Kim 2004 s.87-88: 1866 erken baharı; Boulger 1878 s.117-118, 1865 sonu Yarkent seferinin ardından). Atalık Gazi unvanı için iki kaynak ayrışır: Boulger 1866, Kim 1868 (Buhara emîri verdi). 1867 hiçbir okunan kaynakta yok.", ic_not_b:"LAB2-3112 düzeltme: önceki «kendini atalık Gazi ba-devlet ilân etti»; dayanak: t notunda", ic_not_d:"LAB2-3112 düzeltme: önceki «Aksu, Kuça ve Karaşehir'i de alarak hâkimiyet alanını genişleten Yâkub Beg, Büzürg Han Töre'nin iktidarına son verip kendisini Atalık Gazi Ba-Devlet (mesut hükümdar) unvanıyla Kâşgar Hanlığı'nın yeni hâkimi ilân ett»; dayanak: t notunda", kesinlik:"yil", ic_not_kaynak:"LAB2-3112: önceki kaynak alanı: yakub-beg (TDV)", ic_not:"LAB2-3112 (denetim): 1867 kırılmaları (Kuça, Aksu, Uçturfan, Karaşar, Kökşaal) m-015861'e bağlıdır." },

{ kimlik:"m-015945", taraflar:["yakub-beg"], t:"1870-01-01", b:"Dunganlar Urumçi'den uzaklaştırıldı", tur:"savas", onem:3, dunya:1, kapsam:"dis",
  etiket:["askeri","savas","konu-askeri"],
  yer_id:"Ürümçi (Dihua)",
  d:"Doğu Türkistan'daki müstakil hanlıkları kendi yönetimi altında birleştirmek isteyen Yâkub Beg, Çinliler ve Dunganlarla (Tungan) mücadeleye girişti ve onları 1870'te Urumçi'den uzaklaştırdı. Bir yıl sonra, Rusların işgal ettiği Kulca dışında bütün Doğu Türkistan onun egemenliğine girecekti.",
  kaynak:"yakub-beg (TDV)" },

{ taraflar: ["yakub-beg", "osmanli"], kimlik:"m-016006","toprak":false,  t:"1872-01-01", b:"Kâşgar elçilik heyeti gönderdi — Abdülaziz'e biat", ic_not_b:"LAB-3112 düzeltme: «İstanbul'a geldi» → «gönderdi»; dayanak: detay: «1872'de Sultan Abdülaziz'e … bir elçilik heyeti göndererek»; TDV Yâkub Han Kâşgarî: 16 Haziran 1873'te huzura kabul", tur:"diplomasi", onem:4, dunya:3, kapsam:"dis",
  etiket:["diplomasi","din","siyaset","konu-siyasi","konu-diplomasi","konu-din"],
  yer_id:"Kaşgar",
  d:"Yâkub Beg, 1872'de Sultan Abdülaziz'e yeğeni Seyyid Yâkub Han Kâşgarî başkanlığında bir elçilik heyeti göndererek yardım ve himaye istedi; kendisine biat ettiğini bildirip Kâşgar Hanlığı'nın Osmanlı toprağı gibi kabul edilmesini, askerî malzeme ve uzman subay talep etti. Padişahın emriyle bir askerî heyet ve malzeme Hindistan üzerinden Doğu Türkistan'a gönderildi; yapılan törenle Yâkub Beg'e Emîr unvanı verildi.",
  kaynak:"yakub-beg + kasgar (TDV)" },

{ kimlik:"m-016013","toprak":false,  taraflar:["yakub-beg"], t:"1872-06-08", b:"Rusya ile ticaret antlaşması imzalandı", tur:"antlasma", onem:3, dunya:2, kapsam:"dis",
  etiket:["antlasma","diplomasi","ticaret","konu-diplomasi","konu-ekonomi"],
  yer_id:"Kaşgar",
  d:"Yâkub Beg konumunu sağlamlaştırmak için 8 Haziran 1872'de Rus Çarlığı ile bir ticaret antlaşması imzaladı. Bu, kurduğu devletin bir büyük güç tarafından fiilen tanınması demekti.",
  kaynak:"yakub-beg (TDV)" },

{ kimlik:"m-016014","toprak":false,  taraflar:["yakub-beg"], t:"1872-09-01", b:"Hutbe Sultan Abdülaziz adına okundu, paralara adı yazıldı", tur:"din", onem:4, dunya:2, kapsam:"dis",
  etiket:["din","siyaset","diplomasi","konu-siyasi","konu-diplomasi","konu-din"],
  yer_id:"Kaşgar",
  d:"1872'den itibaren Kâşgar'da ve diğer yerlerde hutbeler Padişah Abdülaziz adına okundu; Yâkub Beg Osmanlı bayrağını göndere çektirdi ve bastırdığı altın ve gümüş paralara Osmanlı padişahının adını yazdırdı. Hutbe ve sikke, İslâm hukukunda hükümranlığın iki alâmetidir; ikisinin de İstanbul'a bağlanması, Osmanlı hilâfetinin Tarım havzasına kadar uzandığı tek dönemdir.",
  kaynak:"kasgar (TDV) — ay YAKLAŞIK, kaynak '1872'den itibaren' diyor" },

{ kimlik:"m-016050","toprak":false,  taraflar:["yakub-beg"], t:"1874-02-02", b:"Hindistan'daki İngiliz idaresiyle antlaşma imzalandı", tur:"antlasma", onem:3, dunya:2, kapsam:"dis",
  etiket:["antlasma","diplomasi","konu-diplomasi"],
  yer_id:"Kaşgar",
  d:"Yâkub Beg 2 Şubat 1874'te Hindistan'daki İngiliz koloni idaresiyle bir antlaşma imzaladı; böylece kurduğu devlet İngiltere, Rusya ve Osmanlı Devleti tarafından resmen tanınmış oldu. Üç imparatorluğun aynı anda tanıdığı bu küçük devlet, Büyük Oyun'un Orta Asya'daki en kısa ömürlü aktörüdür.",
  kaynak:"yakub-beg (TDV)" },

{ kimlik:"m-016068","toprak":false,  taraflar:["yakub-beg"], t:"1875-01-01", b:"Emirliğin babadan oğula geçmesi kabul edildi", tur:"idari", onem:2, dunya:1, kapsam:"dis",
  etiket:["idari","siyaset","hanedan","konu-siyasi","konu-idari","konu-hanedan"],
  yer_id:"Kaşgar",
  d:"1875'ten itibaren Kâşgar emirliğinin babadan oğula geçmesi kabul edildi. II. Abdülhamid'in tahta çıkması üzerine Yâkub Beg, Seyyid Yâkub Han'ı bir defa daha İstanbul'a gönderip yeni taleplerde bulundu; fakat bu girişimler iki yıl sonra ölümüyle yarım kaldı.",
  kaynak:"kasgar + yakub-beg (TDV)" },

{ kimlik:"m-016121","toprak":true,  taraflar:["yakub-beg"], t:"1877-05-16", b:"Çin ordusu Turfan'ı ele geçirdi", tur:"savas", onem:3, dunya:2, kapsam:"dis",
  etiket:["askeri","savas","toprak-kayip","konu-askeri"],
  yer_id:"Turfan",
  d:"Çin'in Mançu hükümetinin General Zuo Zongtang ve General Liu Cintang kumandasında yolladığı ordu Ağustos 1876'da Urumçi'yi aldı ve 1877 baharında Kâşgar'a doğru ilerledi; Aksu etrafındaki Davançıng Geçidi civarında şiddetli çarpışmalar oldu. Sayıca üstün düşman karşısında geri çekilmek zorunda kalan Yâkub Beg antlaşma teklifi gönderdi. Çinliler 16 Mayıs 1877'de Turfan'ı da ele geçirdiler.",
  kaynak:"yakub-beg (TDV) · Hodong Kim, Holy War in China (Stanford UP 2004), s. 166: Urumçi 19 Ağustos 1876 · D. C. Boulger, The Life of Yakoob Beg (London 1878), s. 238-239: Ağustos 1876 sonu", ic_not_d:"LAB2-3112 düzeltme: önceki «1877 baharında General Zuo Zongtang ve General Liu Cintang kumandasında yolladığı ordu Kumul ve Urumçi'yi işgal edip»; dayanak: Çift teyit: Ürümçi Ağustos 1876'da düştü (Kim 2004 s.166: 19 Ağustos 1876; Boulger 1878 s.238-239: Ağustos sonu 1876). Kayıttaki TDV yakub-beg okumasının 'Kumul ve Urumçi 1877 baharında' ifadesi (TDV bu oturumda 403, yeniden okunamadı) Ürümçi için iki kaynakla çelişir; 1877-05-29 maddesinin 1876'sı doğru. Turfan günü çelişkili: Kim 26 Nisan 1877, TDV 16 Mayıs 1877; ikinci bağımsız kaynak bulunamadı." },

{ taraflar: ["yakub-beg"], kimlik:"m-016124","toprak":false,  t:"1877-05-29", b:"Yâkub Beg vefat etti — cevabı öğrenemeden", tur:"olum", onem:5, dunya:3, kapsam:"ic",
  etiket:["olum","siyaset","hanedan","konu-siyasi","konu-kisiler","konu-hanedan"],
  yer_id:"Kaşgar",
  d:"Yâkub Beg, antlaşma teklifinin kabul edilip edilmediğini öğrenemeden 29 Mayıs 1877'de vefat etti; bazı kaynaklarda bir suikasta kurban gittiği, Hoten Valisi Niyaz Beg ile yardımcısı Aşur Beg'in yaverine para vererek zehirlettiği kaydedilir. Ölümü üzerine oğulları arasında taht kavgaları ve beylerin kendilerini hükümdar ilân etmeleriyle başlayan iç savaş, Kâşgar Hanlığı'nın çöküşüne zemin hazırladı.",
  kaynak:"yakub-beg (TDV)", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [celiski]: Kısmî çelişki: UNESCO VI (Çin Sincan bölümü) '... destroying Agbor's royal power. ... Agbor had reached an impasse, and he committed suicide at Korla military camp' (Agbor = Yâkub Beg); Turfan harekâtı '1877 ilkbaharının sonunda'. Atlas 'Yâkub Beg vefat etti' (ölüm biçimi nötr, gün 29 Mayıs). 1877 yılı ve ilkbahar sonu uyumlu ama ölüm şekli (intihar/hastalık-zehir tartışması) ve 29 Mayıs günü UNESCO'da yok: 'okunmadı'. Tartışma ic_not'ta beyan edilmeli. [k2: Adle, C.; Palat, M. K.; Tabyshalieva, A. (ed.), History of Civilizations of Central Asia, cilt VI: Towards the contemporary period, UNESCO, Paris 2005 (ISBN 92-3-103985-7); tam metin okundu: https://archive.org/details/history-of-civilizations-of-central-asia-v.-6-kashmir-treasure] ÖNERİ (uygulanmadı, karar KASA/Emre): b'de ölüm biçimi nötr kalmalı; 'intihar mı vefat mı' tartışması için ikinci akademik kaynak (Kim, Holy War in China; Kurat) gerekli." },

{ kimlik:"m-016137","toprak":true,  taraflar:["yakub-beg"], t:"1877-12-16", b:"Çin orduları Kâşgar'a girdi", tur:"isgal", onem:4, dunya:2, kapsam:"dis",
  etiket:["askeri","isgal","son","konu-askeri","konu-siyasi"],
  yer_id:"Kaşgar",
  d:"Kısa süren iç çatışmanın ardından duruma hâkim olan oğlu Beg Kulı Beg ertesi yıl Hokand'a kaçtı; Çin orduları 16 Aralık 1877'de Kâşgar'ı işgal etti. Esir alınan Türk subayları İngilizlere teslim edildi ve Yâkub Beg'in Kâşgar merkezli devleti sona erdi.", ic_not_d:"⚠️ Doğu Türkistan'ın tamamının fethi (16 Mart 1878) kronoloji_cin.js'te ZATEN var.",
  kaynak:"yakub-beg (TDV)" },

{ taraflar: ["qing-hanedani"], kimlik:"m-016314", t:"1884-11-18", b:"Çin Doğu Türkistan (Sinkiang) vilâyetini kurdu", tur:"idari", onem:5, dunya:2, kapsam:"dis",
  etiket:["idari","siyaset","konu-siyasi","konu-idari"],
  yer_id:"Ürümçi (Dihua)",
  d:"1884'te Çin yönetimi bölgede Doğu Türkistan (Sinkiang) vilâyetini kurdu; ancak vilâyet üzerindeki kontrolü tam değildi. Tarım havzası böylece hanlık statüsünden bir Çin eyaletine dönüştürüldü ve bu idarî çerçeve bugüne kadar sürdü.",
  kaynak:"kasgar (TDV) — gün YAKLAŞIK, kaynak yalnız yıl veriyor", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [duzeltme]: Tek okunmuş gün kaynağı: UNESCO VI (Çin Sincan bölümü) 'In 1884 the Qing ratified the change in Xinjiang's status and declared it a province. On 17 November 1884 the imperial government sanctioned the establishment of a police commissioner and chief civil servant for Xinjiang. On 19 November 1884 the court appointed Liu Jintang ...'. Atlas 1884-11-18 'yaklaşık gün'; UNESCO 17 Kasım (onay) ve 19 Kasım (atama) veriyor. Çin takvimi → Batı çevirisi bölüm editörlerince yapılmış ('ninth month'), bağımsız çift kaynak yok. Kural: gün kaynaklıysa uydurma gün yerine kaynaklı gün tercih edilir. [k2: Adle, C.; Palat, M. K.; Tabyshalieva, A. (ed.), History of Civilizations of Central Asia, cilt VI: Towards the contemporary period, UNESCO, Paris 2005 (ISBN 92-3-103985-7); tam metin okundu: https://archive.org/details/history-of-civilizations-of-central-asia-v.-6-kashmir-treasure] ÖNERİ (uygulanmadı, karar KASA/Emre): t: 1884-11-18 -> 1884-11-17 (UNESCO VI: imparatorluk onayı); ikinci kaynak (Millward, Beyond the Pass / Cambridge History of China 11) ile teyit ve Çin takvimi dönüşümü ic_not'ta beyan edilmeli. Eyalet ilânının hangi güne bağlanacağı (17 onay / 19 atama) hakemle karar verilmeli." },

// === H) OYRAT / KALMUK / CUNGAR HANLIĞI (1416-1758) ve İDİL KALMUKLARI =====
// 🔴 TDV'de `cungarlar` slug'ı ÖLÜ (302). Konu `kalmuklar` maddesindedir ve
// Cungar Hanlığı orada "Doğu Kalmukları" başlığı altında anlatılır.

{ taraflar: ["kuzey-yuan"], kimlik:"m-009311","toprak":true,  t:"1416-01-02", b:"Togan Han bütün Oyratları tek devlet otoritesi altında topladı", tur:"kurulus", onem:5, dunya:3, kapsam:"ic",
  etiket:["kurulus","hanedan","askeri","konu-askeri","konu-siyasi","konu-hanedan"],
  yer_id:"Cungarya havzası",
  d:"Yuan hânedanının 1368'de yıkılıp Moğolların Çin'den çıkarılmasından sonra Moğolistan'a dönenler Oyratlar (Batı Moğolları) ve Halhalar (Doğu Moğolları) olmak üzere ikiye ayrılmıştı. Oyrat Hanlığı'nın kurucusu Togan (Togon) Han 1416'da bütün Oyratları bir devlet otoritesi altında topladı. Cengiz Han döneminde ordunun sol kanadını teşkil ettikleri için Moğolca sol el anlamındaki cengi gar denilen bu topluluğun adı sonradan Cungar'a dönüşmüştür.",
  kaynak:"kalmuklar (TDV)" },

{ taraflar: ["mogulistan"], kimlik:"m-009327","toprak":false,  t:"1418-01-01", b:"Togan Han Çağatay Hanı Muhammed Veys'i üç defa yendi", tur:"savas", onem:3, dunya:2, kapsam:"dis",
  etiket:["askeri","savas","toprak-kazanc","konu-askeri"],
  yer_id:"Gulca (Yining)",
  d:"Oyratları birleştiren Togan Han önce müslüman Çağatay Hanlığı'na saldırdı ve Muhammed Veys Han'ı üç defa üst üste mağlûp ederek topraklarının büyük bir kısmını ele geçirdi. Oyrat-müslüman mücadelesi bu seferlerle başlar ve üç yüz kırk yıl sürer.",
  kaynak:"kalmuklar (TDV) — yıl YAKLAŞIK, kaynak Togan Han dönemini verip gün vermiyor" },

{ taraflar: ["kuzey-yuan"], kimlik:"m-009507","toprak":false,  t:"1434-01-01", b:"Togan Han, Halha lideri Arugtay'ı öldürdü", tur:"savas", onem:2, dunya:1, kapsam:"dis",
  etiket:["askeri","savas","konu-askeri","konu-kisiler"],
  yer_id:"Karakurum",
  d:"Togan Han 1434'te devamlı savaştıkları Halhaların lideri Arugtay'ı öldürdüyse de bu halka baş eğdiremedi. Batı ve Doğu Moğolları arasındaki bu bölünme, iki asır boyunca bozkırın en belirleyici siyasî hattı olacaktı.",
  kaynak:"kalmuklar (TDV)" },

{ taraflar: ["kuzey-yuan"], kimlik:"m-009558","toprak":true,  t:"1439-01-01", b:"Esen Tayşi bütün Moğolları birleştirdi — Oyrat Hanlığı zirvede", tur:"hukumdar", onem:5, dunya:3, kapsam:"ic",
  etiket:["hukumdar","askeri","siyaset","konu-askeri","konu-siyasi","konu-hanedan"],
  yer_id:"Cungarya havzası",
  d:"Togan Han'ın yerine 1439'da geçen oğlu Esen Tayşi, babasının başaramadığını başardı ve bütün Moğolları yönetimi altında birleştirerek Oyrat Hanlığı'nı Çin İmparatorluğu karşısındaki en büyük güç hâline getirdi. Devletin sınırları Sinkiang ve Çin Seddi'nden Balkaş gölüne kadar uzandı.",
  kaynak:"kalmuklar (TDV)" },

{ taraflar: ["ebulhayr-ozbek-ulusu"], kimlik:"m-009640","toprak":true,  t:"1447-01-01", b:"Esen Tayşi Özbek Hanı Ebülhayr'ı vergiye bağladı, İli Kazaklarını sürdü", tur:"savas", onem:4, dunya:2, kapsam:"dis",
  etiket:["askeri","toprak-kazanc","goc","konu-askeri","konu-ekonomi","konu-demografi"],
  yer_id:"Almatı (Vernıy)",
  d:"1447'de Türkistan'a dönen Esen Tayşi, Özbek Hanı Ebülhayr Han'ı vergiye bağladı; arkasından İli Kazaklarını yurtlarından atıp akınlarını Batı Sibirya'nın Tobol ve İşim bölgelerine kadar uzattı. Bu baskı, Ebülhayr'a tâbi olmayan boyların kuzeye çekilerek Kazak adını almasının arka planındaki askerî sebeptir.",
  kaynak:"kalmuklar (TDV)" },

{ taraflar: ["hive"], kimlik:"m-012017","toprak":true,  t:"1604-01-01", b:"Torgut beyi Horluk Hârizm'i istilâ etti — batıya göç başladı", tur:"savas", onem:4, dunya:3, kapsam:"dis",
  etiket:["askeri","goc","isgal","konu-askeri","konu-demografi"],
  yer_id:"Köhne Ürgenç (Gürgenç)",
  d:"Esen Tayşi'den sonra Oyrat-Halha savaşları yeniden başlamış ve Moğol birliği dağılmıştı. 1604'te Horluk adlı bir Torgut beyi önce Hârizm'i istilâ etti; ardından 1618'den 1632'ye kadar süren göç dalgaları hâlinde kendi ulusunu batıya, İdil boylarına taşıdı. Bu, Moğol kökenli bir halkın Avrupa'ya en yakın noktaya yerleşmesiyle sonuçlanan son büyük bozkır göçüdür.",
  kaynak:"kalmuklar (TDV)" },

{ taraflar: ["kalmuk-hanligi"], kimlik:"m-012308", "ic_not_ikiz": "TOPRAK5-0201: m-025590 (devletler.js kalmuk-hanligi, 1630-01-01, «Torgut Kalmuklarının Kho-Örlük önderliğinde Aşağı Volga'ya gelip yerleşmesiyle Volga Kalmuk Hanlığı'nın çekirdeği oluşur») buraya birleştirildi; 1630 kaynaksızdı. Howorth, History of the Mongols I (1876): Urluk 1632 dolayında Astrahan çevresinde.","toprak":true,  t:"1632-01-01", b:"İdil Kalmukları Hanlığı kuruldu", tur:"kurulus", onem:5, dunya:3, kapsam:"ic",
  etiket:["kurulus","goc","siyaset","konu-siyasi","konu-demografi"],
  yer_id:"Kalmuk bozkırı",
  d:"On dört yıl süren göç dalgalarının sonunda Horluk, İdil (Volga) boylarında İdil Kalmukları Hanlığı'nı kurdu (1632). Yaklaşık aynı yıllarda doğuda, Cungarya'da Hara Hula adlı başka bir bey eski Oyrat Hanlığı'nı yeniden canlandırdı. Böylece tek bir halk, biri Hazar'ın kuzeyinde biri Tanrı dağlarının kuzeyinde iki ayrı devlete bölündü.",
  kaynak:"kalmuklar (TDV)" },

{ kimlik:"m-012328","toprak":true,  taraflar:["cungar"], t:"1634-01-01", b:"Cungar Hanlığı kuruldu: Hara Hula öldü, oğlu Erdeni Batur başa geçti", tur:"kurulus", onem:5, dunya:3, kapsam:"ic",
  etiket:["kurulus","siyaset","hanedan","konu-siyasi","konu-hanedan"],
  yer_id:"Cungarya havzası",
  d:"Cungar beyi Hara Hula, yenilgilerin ardından Tanrı dağlarının kuzeyine çekilmiş ve yeni bir Moğol ittifakının önderi olmuştu. 1634'te yerine geçen oğlu Batur, ertesi yıl Dalay Lama'dan Erdeni Batur Hongtaycı unvanını aldı ve Cungarları yönetimi altında birleştirdi.",
  kaynak:"History of Civilizations of Central Asia V (UNESCO 2003), s. 156 (okundu 02.01.2027): «Ba'atur Khongtaiji's reign lasted from 1634 to 1653. In 1635 the Dalai Lama conferred on him the title of Erdeni Ba'atur Khongtaiji» · TDV İslâm Ansiklopedisi, «Kalmuklar»", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [celiski]: ÇELİŞKİ: UNESCO V 'Khara Khula (?–1634) ... the first chief of the Dzungars' ve 'a powerful Dzungar khanate arose in 1635 ... founded by Erdeni Ba'atur Khongtaiji, the son of Khara Khula, who had died in 1634'; ayrıca 'the Dzungar empire (1635–1759)'. Atlas 'Hara Hula 1634'te Oyrat Hanlığı'nı yeniden canlandırdı' diyor. Kaynağa göre Hara Hula 1634'te öldü, hanlığı oğlu Erdeni Batur 1635'te kurdu. Künye 1634-1758 ile UNESCO'nun 1635-1759 çerçevesi arası bir yıllık kayma var; yıl-hassasiyeti 01-02 kayıtlıdır. [k2: Adle, C.; Habib, I. (ed.), History of Civilizations of Central Asia, cilt V: Development in contrast: from the sixteenth to the mid-nineteenth century, UNESCO, Paris 2003 (ISBN 978-92-3-103876-1); tam metin okundu: https://archive.org/details/history-of-civilizations-of-central-asia-v.-5-kashmir-treasure] ÖNERİ (uygulanmadı, karar KASA/Emre): b ve kişi: 'Hara Hula' -> 'Erdeni Batur Hongtayci'; t: 1634 -> 1635 (UNESCO V). Künye uç yılları (1634/1758) için ayrı hakem gerekir; öneri, uygulama değil. | [01.01.2027: kaynak alanından taşınan çalışma notu] kalmuklar (TDV) + devletler.js cungar künyesi (1634-1758)", "kesinlik": "yil", "odak_yer": ["Cungarya havzası", "Gulca (Yining)"], "ic_not_ikiz": "TOPRAK4-0201: «Erdeni Batur, Oyrat boylarını birleştirip Cungar Hanlığı'nı kurdu» (m-025607, devletler.js, 1634-01-01) bu maddeyle birleşti; kaynaksız ek bilgisi: İli'nin güneyindeki Tekes vadisi ile Yulduz havzası hanlığın toprakları arasındaydı" },

{ taraflar: ["cungar"], kimlik:"m-013028","toprak":true,  t:"1697-01-01", b:"Sevang Rabdan bütün Cungar yurduna hâkim oldu", tur:"hukumdar", onem:4, dunya:3, kapsam:"ic",
  etiket:["hukumdar","toprak-kazanc","askeri","konu-askeri","konu-hanedan"],
  yer_id:"Cungarya havzası",
  d:"Galdan'ın 1697'de ölmesiyle Sevang Rabdan (ö. 1727) bütün Cungar otlaklarına hâkim oldu. Onun ve oğlu Galdan Sereng'in (1727-1745) devrinde devlet en geniş sınırlarına ulaştı; Taşkent 1723'te alındı.",
  kaynak:"kalmuklar (TDV) · History of Civilizations of Central Asia V (UNESCO 2003), s. 97-98, 157-158", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [celiski]: ÇELİŞKİ: UNESCO V 'the accession of Cewang Arabtan (Tsewangraptan) as Dzungar chief (1688–1727)' ve 'Galdan's nephew, Cewang Arabtan (Tsewangraptan, 1688–1727)'; Galdan (1671–97). Atlas 1697. Fark: 1688 (Cewang Arabtan'ın fiilî iktidarı) / 1697 (Galdan'ın ölümü ve Qing tarafından tanınma). Aynı kaynak hem 1688 hem Galdan'ı 1697'ye kadar veriyor, yani kaynak 'iki iktidar' dönemini ayırıyor. Hakemli karar için ikinci kaynak gerekli: 'okunmadı'. [k2: Adle, C.; Habib, I. (ed.), History of Civilizations of Central Asia, cilt V: Development in contrast: from the sixteenth to the mid-nineteenth century, UNESCO, Paris 2003 (ISBN 978-92-3-103876-1); tam metin okundu: https://archive.org/details/history-of-civilizations-of-central-asia-v.-5-kashmir-treasure] ÖNERİ (uygulanmadı, karar KASA/Emre): Olay 'tahta çıktı' ise 1688; 'Galdan sonrası tek hâkim' ise 1697 — b'nin hangisini kastettiği TDV gövdesinden belirlenmeli; ic_not'ta iki yıl beyan edilmeli.", ic_not_b:"LAB2-3112 düzeltme: önceki «tahta çıktı — Taşkent dahil bütün Orta Asya»; dayanak: 1697 Galdan'ın ölümüyle bütün Cungar'a hâkim oluştur (UNESCO V s.157-158). Kaynak 1688/1689'u Galdan'a isyan ve İli-Tarım denetimi (1691) için verir (UNESCO V s.149; Howorth I s.627); 1694'te Dalay Lama'dan kongtayci unvanı aldı. Taşkent'in Cungarlara geçişi 1723'tür (UNESCO V s.97-98; Howorth II/2 s.642). Tek kaynak: 1697 tarihi yalnız UNESCO V'te (Ma bölümü) okundu.", ic_not_d:"LAB2-3112 düzeltme: önceki «Galdan Han'ın ardından gelen Sevang Rabdan (1697-1727) ve Galdan Sereng (1727-1745), Taşkent dahil bütün Orta Asya'yı ele geçirerek devleti en geniş sınırlarına ulaştırdılar. Cungar Hanlığı bu dönemde Kazak cüzlerini, Tarım havzasını ve Halha Moğollarını aynı anda denetleyen tek güçtü»; dayanak: 1697 Galdan'ın ölümüyle bütün Cungar'a hâkim oluştur (UNESCO V s.157-158). Kaynak 1688/1689'u Galdan'a isyan ve İli-Tarım denetimi (1691) için verir (UNESCO V s.149; Howorth I s.627); 1694'te Dalay Lama'dan kongtayci unvanı aldı. Taşkent'in Cungarlara geçişi 1723'tür (UNESCO V s.97-98; Howorth II/2 s.642). Tek kaynak: 1697 tarihi yalnız UNESCO V'te (Ma bölümü) okundu.", kesinlik:"yil", "odak_yer": ["Cungarya havzası", "Gulca (Yining)"] },

{ kimlik:"m-013363","toprak":true,  taraflar:["cungar"], t:"1724-01-01", b:"İdil Kalmukları Rusya'ya bağlandı", tur:"toprak-kayip", onem:4, dunya:2, kapsam:"dis",
  etiket:["siyaset","toprak-kayip","konu-askeri","konu-siyasi"],
  yer_id:"Kalmuk bozkırı",
  d:"Batıdaki İdil Kalmukları, sırasıyla hüküm süren Horluk, Dayçin, Bunçuk ve Ayuke'nin hanlıkları sırasında bir yandan Kırım Hanlığı bir yandan Rus Çarlığı ile savaşarak bağımsızlıklarını korudularsa da 1724'te Rusya'ya bağlandılar.", ic_not_d:"TREN-0201: «Doksan iki yıllık bağımsız Kalmuk hanlığı böylece sona erdi» cümlesi çıkarıldı; hanlık Rusya’ya bağlı olarak 1771’e dek sürer (künye kalmuk-hanligi).",
  kaynak:"kalmuklar (TDV)" },

{ kimlik:"m-013393","toprak":false,  taraflar:["cungar"], t:"1727-01-01", b:"Galdan Sereng tahta çıktı", tur:"hukumdar", onem:3, dunya:2, kapsam:"ic",
  etiket:["hukumdar","hanedan","konu-hanedan"],
  yer_id:"Cungarya havzası",
  d:"Sevang Rabdan'ın ardından Galdan Sereng (1727-1745) hanlığı devraldı ve devletin en geniş sınırlarını korudu. Onun ölümünden sonra çıkan dâhilî kargaşalık, Çin'in on üç yıl içinde Cungar egemenliğine son vermesinin fırsatı olacaktır.",
  kaynak:"kalmuklar (TDV)", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [teyit]: Çift teyit (yıl): UNESCO V 'the Dzungar ruler Galdan Cering (Galdan Tseren) (1727–45)'. Yıl 1727 aynı, gün yok. [k2: Adle, C.; Habib, I. (ed.), History of Civilizations of Central Asia, cilt V: Development in contrast: from the sixteenth to the mid-nineteenth century, UNESCO, Paris 2003 (ISBN 978-92-3-103876-1); tam metin okundu: https://archive.org/details/history-of-civilizations-of-central-asia-v.-5-kashmir-treasure]" },

{ taraflar: ["qing-hanedani", "cungar"], kimlik:"m-013700","toprak":true,  t:"1758-01-01", b:"Cungar halkının imhası — 500.000'den fazla kişi kılıçtan geçirildi", tur:"son", onem:5, dunya:4, kapsam:"dis",
  etiket:["askeri","son","sosyal","konu-askeri","konu-siyasi","konu-sosyal"],
  yer_id:"Cungarya havzası",
  d:"Galdan Sereng'in ardından ortaya çıkan iç kargaşalıktan faydalanan Çin İmparatoru Çienlong birkaç yıl içinde Cungar egemenliğine son verdi ve asker-sivil 500.000'den fazla kişiyi kılıçtan geçirerek Cungar halkını ortadan kaldırdı (1758). Bu, bir devletin yıkılması değil bir halkın imhasıdır ve Orta Asya'nın demografik haritasını kalıcı olarak değiştirmiştir.", ic_not_d:"⚠️ Seferlerin Çin tarafı kronoloji_cin.js'te 1755-01-01 tarihiyle ZATEN var.",
  kaynak:"kalmuklar (TDV)", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [teyit]: Çift teyit (yıl): UNESCO V 'the war begun in 1756 by the Qing against the Dzungar empire (1635–1759) ended in a crushing victory ... with a complete destruction of the Dzungar khanate in 1758. The Qing conquest was carried out with much bloodshed'. 500.000 rakamı UNESCO'da yok: 'okunmadı'. Yıl 1758 uyumlu (UNESCO başka yerde '1759' çerçeve yılını da veriyor). [k2: Adle, C.; Habib, I. (ed.), History of Civilizations of Central Asia, cilt V: Development in contrast: from the sixteenth to the mid-nineteenth century, UNESCO, Paris 2003 (ISBN 978-92-3-103876-1); tam metin okundu: https://archive.org/details/history-of-civilizations-of-central-asia-v.-5-kashmir-treasure]" },


{ taraflar: ["rusya"], kimlik:"m-013882","toprak":false,  t:"1774-01-01", b:"Geride kalan Kalmuklar Pugaçev ayaklanmasına katıldı", tur:"isyan", onem:3, dunya:1, kapsam:"dis",
  etiket:["isyan","askeri","sosyal","konu-askeri","konu-isyan","konu-sosyal"],
  yer_id:"Kalmuk bozkırı",
  d:"Ubaşi'nin göçünden sonra geride kalan Kalmuklar Pugaçev ayaklanmasına (1773-1774) katıldılar. Ayaklanmanın bastırılmasının ardından sayıları 50.000 civarına düşen Kalmukların yerleşim merkezlerine 10 kilometreden daha yakına gelmeleri yasaklandı.",
  kaynak:"kalmuklar (TDV)" },

{ taraflar: ["rusya"], kimlik:"m-016412","toprak":false,  t:"1890-01-01", b:"Sart Kalmuklar İslâm'a girip Isık Göl civarına yerleşti", tur:"din", onem:2, dunya:1, kapsam:"ic",
  etiket:["din","goc","sosyal","konu-din","konu-sosyal","konu-demografi"],
  yer_id:"", odak_yer:["Issık Göl havzası"],
  d:"XIX. yüzyılın sonlarında Kalmukların Sünnî Müslümanlığı benimseyen küçük bir kısmı Orta Asya'ya göç etti ve Isık Göl civarına yerleşerek Sart (sert) Kalmuk adıyla tanındı. Bir Budist halkın küçük bir kolunun İslâmlaşması, üç asırlık Kalmuk-Türk mücadelesinin en beklenmedik sonucudur.", ic_not_d:"⚠️ Isık Göl için yerleşim kaydı yok.",
  kaynak:"kalmuklar (TDV) — yıl YAKLAŞIK, kaynak 'XIX. yüzyılın sonlarında' diyor" },

{ taraflar: ["sovyet-rusya"], kimlik:"m-017599", t:"1920-11-04", b:"Astarhan yöresinde özerk Kalmuk bölgesi kuruldu", tur:"idari", onem:3, dunya:1, kapsam:"ic",
  etiket:["idari","siyaset","konu-siyasi","konu-idari"],
  yer_id:"Astrahan",
  d:"Aşağı İdil bozkırlarında göçebe hayat süren İdil Kalmukları, 4 Kasım 1920'de Astarhan yöresinde Rusya'ya tâbi özerk bir Kalmuk bölgesi (oblast) kurulması için izin aldılar. Üç yüz yıl önce Cungarya'dan gelen göçün varış noktası, böylece bir idarî birim olarak tescillendi.",
  kaynak:"kalmuklar (TDV)" },

// === I) TÜRKMEN BOYLARI (1314-1884) ========================================
// devletler.js `turkmen` künyesi: Türkmen Aşiret Konfederasyonları
// (Yomut, Teke, Salur, Göklen, Eymir), 1600-1884.
// ⚠️ Külliyatta "Türkmen" geçen 38 maddenin çoğu AKKOYUNLU/KARAKOYUNLU
// Türkmenleridir; Hazar ötesi Türkmenleri için ölçülen kapsama ~4 maddeydi.

{ taraflar: ["altinorda"], kimlik:"m-008027","toprak":false,  t:"1314-01-01", b:"Ersarı Bay, Şeyh Şeref'e Muînü'l-mürîd'i yazdırdı", tur:"kultur", onem:3, dunya:1, kapsam:"ic",
  etiket:["kultur","din","edebiyat","konu-din","konu-kultur"],
  yer_id:"Köhne Ürgenç (Gürgenç)",
  d:"Hazar'ın doğu kıyısında ve Balhan dağları yöresinde bulunan Ersarı oymağına adını veren Ersarı Bay, XIV. yüzyılda yaşamış ve Ürgençli Şeyh Şeref'e 713 (1314) yılında dinî meselelere dair Türkçe Muînü'l-mürîd adlı bir eser yazdırmıştır. Bu, Türkmen boylarının kendi Türkçeleriyle dinî metin ürettiklerini gösteren en erken tarihli kayıttır.",
  kaynak:"turkmenler (TDV, madde: turkmenler — içerik okundu, 2026-08-22)" },

{ taraflar: ["turkmen"], "kunye_disi":true, kimlik:"m-010342","toprak":false,  t:"1500-01-02", b:"Mangışlak Salurları İçki ve Taşkı diye ikiye ayrıldı", tur:"sosyal", onem:3, dunya:1, kapsam:"ic",
  etiket:["sosyal","siyaset","konu-siyasi","konu-sosyal"],
  yer_id:"Mangışlak",
  d:"XVI. yüzyılın başlarında Mangışlak yarımadasındaki Türkmenlerin pek çoğu Salur boyuna mensuptu ve İçki (iç) Salur ile Taşkı (dış) Salur adlarıyla iki kola ayrılmıştı. İçki Salurlar yarımadanın kıyı kesiminde, Taşkı Salurlar Hârizm'den gelen ana yol üzerindeydi; Taşkı Salur, Teke, Sarık ve Yomut oymakları tarafından temsil ediliyordu. Bugünkü Türkmen boy haritasının çekirdeği bu ayrımdır.",
  kaynak:"turkmenler (TDV) — yıl YAKLAŞIK, kaynak 'XVI. yüzyılın başlarında' diyor" },

{ taraflar: ["nogay"], kimlik:"m-011371","toprak":false,  t:"1560-01-03", b:"Nogay akınları Teke ve Yomutları Küren dağına göçürdü", tur:"sosyal", onem:3, dunya:1, kapsam:"dis",
  etiket:["sosyal","goc","askeri","konu-askeri","konu-sosyal","konu-demografi"],
  yer_id:"Kızılarvat",
  d:"XVI. yüzyılın ikinci yarısının ortalarında Emba suyu kıyılarında oturan ve kendilerine Nogay da denilen Mangıtların akınlarına dayanamayan Teke ve Yomutlar, Küçük Balhan ile Kızılarvat ortasındaki Küren dağı çevresine göç etti. Türkmen boylarının Mangışlak'tan güneye kayışı bu akınlarla başlar.",
  kaynak:"turkmenler (TDV) — yıl YAKLAŞIK, kaynak 'XVI. yüzyılın ikinci yarısının ortalarında' diyor" },

{ taraflar: ["hive"], kimlik:"m-011598","toprak":false,  t:"1575-01-01", b:"Ceyhun yatak değiştirdi — bütün Türkmenlerin ekonomisi darbe yedi", tur:"ekonomi", onem:4, dunya:2, kapsam:"ic",
  etiket:["ekonomi","sosyal","cografya","konu-darbe","konu-ekonomi","konu-sosyal","konu-kesif"],
  yer_id:"Köhne Ürgenç (Gürgenç)",
  d:"1575-1578 yılları arasında Ceyhun (Amuderya) yeniden yatak değiştirerek Hazar yerine Aral gölüne dökülmeye başladı. Irmak boyunda oturan Adaklı Hızır Eli, Ali Eli ve Teveciler bundan doğrudan etkilendi ve bütün Türkmenlerin ekonomik hayatı darbe yedi. Bir nehrin yatağını değiştirmesi, bir savaş kadar belirleyici bir tarihî olaydır.", ic_not_d:"LAB-3112 d’den taşındı: kaynağın ifadesiyle",
  kaynak:"turkmenler (TDV)" },

{ kimlik:"m-011953","toprak":false,  taraflar:["turkmen"], t:"1600-01-02", b:"Şah Abbas, Eymir beyi Ali Yâr'ı Esterâbâd valiliğine tayin etti", tur:"idari", onem:3, dunya:1, kapsam:"dis",
  etiket:["idari","diplomasi","siyaset","konu-siyasi","konu-idari","konu-diplomasi"],
  yer_id:"Esterâbâd (Gürgân)",
  d:"Etrek ve Gürgen çayları boylarında yaşayan Eymir ve Salurlara Safevî ve Yaka Türkmeni adı verilirdi. Safevî Hükümdarı Şah Abbas, hem Türkmen akınlarını durdurmak hem de Esterâbâd'ın Özbeklerin eline geçmesini önlemek için Eymirlerin beyi Ali Yâr'ı han unvanıyla Esterâbâd valiliğine tayin etti. Bir boy beyinin imparatorluk valisi yapılması, Safevîlerin bozkır sınırını yönetme yöntemidir.",
  kaynak:"turkmenler (TDV) — yıl YAKLAŞIK, kaynak Şah Abbas dönemini işaret ediyor" },


{ kimlik:"m-013635","toprak":false,  taraflar:["turkmen"], t:"1750-01-01", b:"Yomutlar Esterâbâd'da Oklu'ların yerini aldı, Kaçarlara destek verdi", tur:"siyaset", onem:3, dunya:2, kapsam:"dis",
  etiket:["siyaset","askeri","hanedan","konu-askeri","konu-siyasi","konu-hanedan"],
  yer_id:"Esterâbâd (Gürgân)",
  d:"XVIII. yüzyılda Esterâbâd bölgesinde Oklu'ların yerini Salur boyundan gelen Yomutlar aldı; bunlar Afşarlar ve Zendlerle mücadelelerinde Kaçarlara yardım ettiler. İranlı bir tarihçiye göre Kaçar Devleti'nin kurucusu Ağa Muhammed Şah'ın annesi, Yomutların başbuğu Begenç'in kızıydı. İran'da yeni bir hânedanın kuruluşunda Türkmen boylarının payı budur.",
  kaynak:"turkmenler (TDV) — yıl YAKLAŞIK, kaynak 'XVIII. yüzyılda' diyor" },

{ kimlik:"m-014836","toprak":false,  taraflar:["turkmen"], t:"1819-01-01", b:"Muravyev listesi — Türkmen nüfusu 285.000 çadır sayıldı", tur:"sosyal", onem:3, dunya:1, kapsam:"dis",
  etiket:["sosyal","bilim","ekonomi","konu-bilim","konu-ekonomi","konu-sosyal"],
  yer_id:"Krasnovodsk (Türkmenbaşı)",
  d:"1819'da düzenlenen Muravyev listesine göre Esen Eli 8000, Göklenler 40.000 çadır; Salur'a mensup oymaklardan Teke 50.000, Salur 4000, Ersarı 100.000, Yomut 40.000, Sarık 20.000, Sakar 20.000 çadır gösterilmiştir. Toplam 285.000 çadırlık Türkmen nüfusunun 237.000'i (yüzde 83'ü) Salur boyuna mensuptu. Bu, Türkmen boylarının ilk sistematik sayımıdır.",
  kaynak:"turkmenler (TDV)" },

{ kimlik:"m-014934","toprak":true,  taraflar:["turkmen"], t:"1824-01-02", b:"Teke ve Salurlar Hîve hanlarından yeni Merv'i aldı", tur:"toprak-kazanc", onem:4, dunya:2, kapsam:"dis",
  etiket:["askeri","toprak-kazanc","konu-askeri"],
  yer_id:"Merv (Mari)",
  d:"XIX. yüzyıl başlarında Hîve Hanlığı'nın Kungratların eline geçmesi, Buhara Hanlığı ile İran şahlığının zayıflaması Türkmenlere daha fazla hareket serbestliği verdi. 1824'te Teke ve Salurlar, Hîve hanlarına ait yeni Merv'i zaptederek ele geçirdikleri esirleri Buhara hanına gönderdiler. Tekeler bundan sonra tek başlarına gittikçe kuvvetlendi.",
  kaynak:"turkmenler (TDV)" },

{ kimlik:"m-015592","toprak":false,  taraflar:["turkmen"], t:"1855-06-01", b:"Kuşid Han Serahs'ta Hîve hanını yendi — han savaş meydanında kaldı", tur:"savas", onem:4, dunya:2, kapsam:"dis",
  etiket:["askeri","savas","konu-askeri"],
  yer_id:"Serahs",
  d:"Teke başbuğu Kuşid Han, Hîve Hükümdarı Muhammed Emin Han'ı 1855'te Serahs yakınında ağır bir yenilgiye uğrattı ve Hîve hanı savaş meydanında kaldı. Kuşid Han, yeni Hîve hükümdarı Abdullah Han'ı da aynı âkıbete uğrattı.", ic_not_d:"⚠️ Olayın Hîve/Özbek tarafı kronoloji_ozbek.js'te ZATEN var; bu madde TÜRKMEN tarafıdır — kim yendi, niçin yendi.",
  kaynak:"turkmenler (TDV) — ay YAKLAŞIK" },

{ kimlik:"m-015682","toprak":false,  taraflar:["turkmen"], t:"1860-01-01", b:"Kuşid Han toplu Kaçar ordusuna karşı parlak zafer kazandı", tur:"savas", onem:4, dunya:2, kapsam:"dis",
  etiket:["askeri","savas","konu-askeri"],
  yer_id:"Merv (Mari)",
  d:"Teke başbuğu Kuşid Han 1860'ta toplarla mücehhez Kaçar ordusuna karşı parlak bir zafer kazandı. Topsuz bir göçebe boyun modern topçuya sahip bir imparatorluk ordusunu yenmesi, Türkmen atlı taktiğinin son büyük başarısıdır; İran bir daha Merv'e yürümedi.",
  kaynak:"turkmenler (TDV)" },

{ kimlik:"m-015778","toprak":false,  taraflar:["turkmen"], t:"1863-01-01", b:"VÁMBÉRY listesi — nüfus 196.500 çadıra düşmüştü", tur:"sosyal", onem:2, dunya:1, kapsam:"dis",
  etiket:["sosyal","bilim","konu-bilim","konu-sosyal"],
  yer_id:"Hîve",
  d:"Macar seyyah Vámbéry'nin 1863 tarihli listesine göre Türkmen nüfusu 196.500 çadırdı ve bunun 172.500'ü (yüzde 87'si) Salur boyundan çıkan oymaklardan oluşuyordu. Kırk dört yılda 285.000'den 196.500'e düşen bu sayı, savaşlar ve göçlerin boy nüfusları üzerindeki etkisini gösterir.",
  kaynak:"turkmenler (TDV)" },

{ kimlik:"m-016035","toprak":true,  taraflar:["turkmen"], t:"1873-06-10", b:"Rusların Hîve'yi alması Türkmenlerin dengesini bozdu", tur:"isgal", onem:4, dunya:3, kapsam:"dis",
  etiket:["askeri","isgal","siyaset","konu-askeri","konu-siyasi"],
  yer_id:"Hîve",
  d:"Türkmen boyları, Hîve ile Buhara ile İran arasındaki boşlukta hareket serbestliği bulmuşlardı; 1873'te Rusların Hîve Hanlığı'nı egemenlikleri altına alması bu dengeyi bozdu. Bundan sonra Türkmenlerin karşısında bölgesel hanlıklar değil doğrudan bir imparatorluk ordusu vardı.",
  kaynak:"turkmenler (TDV) — gün YAKLAŞIK; Hîve'nin düşüşü Rus/Özbek dosyalarının konusudur", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [teyit]: çift teyit (yıl): TDV + UNESCO c.V; [yalnız yıl teyitli; gün teyitsiz] — 10 Haziran 1873 günü okunan kaynaklarda yok. Not: UNESCO «savaşmadan» der; Hîve'nin teslimi (Haziran 1873) literatürde yaygın ama bu iki kaynakta gün yok; MacGahan/Schuyler (Hîve Seferi) okunmadı. [k2: History of Civilizations of Central Asia, V (UNESCO 2003): «Finally in 1873 Russia subjugated Khiva without a blow being struck» — https://archive.org/details/history-of-civilizations-of-central-asia-v.-5-kashmir-treasure] ÖNERİ (uygulanmadı, karar KASA/Emre): Sınıra bağlı değilse t:1873-06-10 → 1873-01-01; bağlıysa «[yalnız yıl teyitli; gün teyitsiz]» notuyla kalır." },

{ "taraflar": ["rusya", "turkmen"], "kimlik": "m-016195", "toprak": false, "yer_id": "", "t": "1879-09-01", "b": "Birinci Göktepe — Türkmenler Rus ordusunu ağır yenilgiye uğrattı", "tur": "savas", "onem": 5, "dunya": 3, "kapsam": "dis", "etiket": ["askeri", "savas", "konu-askeri"], "d": "Türkmenlerin çarın hâkimiyetini kabul etme teklifini şiddetle reddetmesi üzerine 1879'da harekete geçen Ruslar, Göktepe'de ağır bir yenilgiye uğradı (Eylül 1879). Bu, XIX. yüzyılda bir Rus ordusunun Orta Asya'da aldığı en ağır yenilgidir.", "ic_not_d": "⚠️ Göktepe için proje yerleşim kümesinde nokta YOK; yer_id boş bırakıldı, uydurulmadı.", "kaynak": "turkmenler (TDV) — gün YAKLAŞIK, kaynak 'Eylül 1879' diyor", "odak_yer": ["Göktepe (Gökdepe / Geok Tepe)"], "ic_not_ikiz": "İKİZ6-0101: aynı olayı anlatan maddeler birleştirildi. «Ruslar Göktepe'de ilk seferde ağır bir yenilgiye uğradı» (m-028131, devletler.js, 1879-09-01)" },

{ kimlik:"m-016216","toprak":true,  taraflar:["turkmen"], t:"1881-01-01", b:"Ruslar Türkmen elini imparatorluklarına kattı", tur:"son", onem:5, dunya:3, kapsam:"dis",
  etiket:["askeri","isgal","toprak-kayip","konu-askeri","konu-siyasi"],
  yer_id:"Aşkabad",
  d:"Göktepe'deki başarı uzun sürmedi: Ruslar 1881'de Türkmen elini imparatorluklarına kattılar. Beş asırlık boy konfederasyonlarının bağımsız hareket devri böylece kapandı; Merv 1884'te teslim olunca Rus Türkistanı'nın güney sınırı Afganistan'a dayanacaktı.",
  kaynak:"turkmenler (TDV)" }

,

// === J) KÜLTÜR · BİLİM · EDEBİYAT — ayrı bölüm, ve NİÇİN AYRI ==============
// 🔴 ÖLÇÜM: ilk yazımdan sonra konu dağılımı ölçüldü ve askerî/siyasî kova
// %87 çıktı; şartname §2 kabaca %40 hedefliyor. Sebebi ölçüldü: bu dokuz
// kimliğin kaynakları (TDV kazan-hanligi · nogaylar · sibir-hanligi ·
// kazaklar · kalmuklar · turkmenler) ezici çoğunlukla SİYASÎ-ASKERÎ anlatı
// veriyor; göçebe hanlıklardan geriye yazılı kültür mirası az kalmıştır ve
// kaynak susuyorsa madde UYDURULMAZ (§1). Aşağıdaki altı kalem, kaynağın
// GERÇEKTEN tarih verdiği kültür/bilim olaylarıdır — sayıyı yükseltmek için
// değil, kaynak konuştuğu için yazılmıştır.
// ⚠️ Yine de dağılım hedefin çok altında kalıyor; bu bir EKSİKLİK olarak
// raporlanmıştır, kapatılmış gibi gösterilmemiştir.

{ taraflar: ["cagatay"], kimlik:"m-007146","toprak":false,  t:"1250-01-01", b:"Kâşgar'da Mesûdiye Medresesi yaptırıldı", tur:"bilim", onem:3, dunya:1, kapsam:"ic",
  etiket:["bilim","kultur","mimari","imar","konu-bilim","konu-kultur","konu-imar","konu-egitim"],
  yer_id:"Kaşgar",
  d:"Cengiz Han ülkesini oğulları arasında taksim edince Kâşgar Çağatay Han'ın payına düşmüş, ancak idaresi Buhara Emîri Mahmud Yalavaç'a ve ardından oğlu Mesud Yalavaç'a bırakılmıştı. Şehirdeki Mesûdiye Medresesi Mesud Yalavaç tarafından yaptırılmıştır. Moğol idaresi altında Tarım havzasında kurulan bu medrese, bölgenin İslâmî ilim geleneğinin sürdüğünün delilidir.", ic_not_d:"⚠️ Tarih YAKLAŞIKTIR: kaynak yıl vermiyor, Mesud Yalavaç'ın valilik dönemine tarihlenmiştir.",
  kaynak:"kasgar (TDV, madde: kasgar — içerik okundu, 2026-08-22); YIL YAKLAŞIK, kaynak gün/yıl vermiyor" },

{ taraflar: ["turkmen"], kimlik:"m-013441","toprak":false,  t:"1733-01-01", b:"Mahtumkulu doğdu — Türkmen edebî dilinin kurucusu", tur:"kultur", onem:5, dunya:2, kapsam:"ic",
  etiket:["kultur","edebiyat","din","konu-kisiler","konu-din","konu-kultur"],
  yer_id:"Esterâbâd (Gürgân)",
  d:"Göklen uruğunun Gerkez kabilesinden Mahtumkulu, genellikle kabul edildiğine göre 1146'da (1733) Etrek ile Gürgen nehirleri arasındaki Hacıgovşan'da doğdu. Babası Dövletmemet Azadi de şairdi. Buhara'daki Kükeltaş ve Hîve'deki Şirgazi medreselerinde okudu, Şirgazi'de talebe halifesi oldu ve orada Türkmenler için bir bölüm açıldı. Kendisinden öncekiler gibi klasik Türk edebiyat diliyle değil canlı Türkmen şivesiyle yazarak Türkmen edebî dilinin doğuşunu sağladı.",
  kaynak:"mahtumkulu (TDV, madde: mahtumkulu — içerik okundu, 2026-08-22); doğum yılı kaynağın kendi ifadesiyle 'genellikle kabul edildiğine göre'", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [teyit]: çift teyit (yıl): TDV + UNESCO c.V (1733-1783); [yalnız yıl teyitli; gün teyitsiz]. Not: Mahtumkulu'nun doğum yılı literatürde 1724-1733 arasında değişir (okunmadı); iki okunan kaynak 1733'te birleşiyor. Ölüm (m-014020, 1783) için de aynı iki kaynak 1783'ü verir. [k2: History of Civilizations of Central Asia, V (UNESCO 2003), Türkmen edebiyatı bölümü: «Makhtumkuli (Makhdum-Qulı Firaqı) (1733–83)» — https://archive.org/details/history-of-civilizations-of-central-asia-v.-5-kashmir-treasure]" },

{ taraflar: ["turkmen"], kimlik:"m-014020","toprak":false,  t:"1783-01-02", b:"Mahtumkulu'nun ölümü — beş yüz şiir, tek bir halkın sesi", tur:"olum", onem:4, dunya:1, kapsam:"ic",
  etiket:["kultur","edebiyat","olum","konu-kisiler","konu-kultur"],
  yer_id:"Esterâbâd (Gürgân)",
  d:"Şairin 1197'den (1783) sonraki bir tarihte öldüğü sanılmaktadır; tesbit edilen şiirlerinin sayısı 500'ü bulur. Türkmen kabileleri arasında kanlı çarpışmaların yaşandığı, İran Şahlığı ve Hîve Hanlığı'nın Türkmenlerle mücadeleye giriştiği bir dönemde yerinden edilen, esir pazarlarında satılan halkına yanmış ve Türkmen birliğini sağlamayı en büyük ideal saymıştır. XVIII. yüzyıl Türkmen sosyal hayatının analizi onun şiirlerinden yapılabilmektedir.", ic_not_d:"⚠️ Ölüm tarihi kesin değildir, kaynak '1783'ten sonra' diyor.",
  kaynak:"mahtumkulu (TDV) — TARİH YAKLAŞIK, kaynak kesin yıl vermiyor", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [teyit]: çift teyit (yıl): TDV + UNESCO c.V; [yalnız yıl teyitli; gün teyitsiz]; kayıt zaten «TARİH YAKLAŞIK» beyanlı, UNESCO 1783'ü kesin verdiği için beyan hafifletilebilir. [k2: History of Civilizations of Central Asia, V (UNESCO 2003): «(1733–83)» — https://archive.org/details/history-of-civilizations-of-central-asia-v.-5-kashmir-treasure]" },

{ taraflar: ["turkmen"], kimlik:"m-015348","toprak":false,  t:"1842-01-01", b:"Mahtumkulu'nun şiirlerinin yayımlanması başladı", tur:"kultur", onem:3, dunya:1, kapsam:"ic",
  etiket:["kultur","edebiyat","bilim","konu-bilim","konu-kultur"],
  yer_id:"Aşkabad",
  d:"Mahtumkulu'nun şiirlerinin yayımlanması işi 1842'de başladı ve XX. yüzyılın başlarından itibaren hakkındaki araştırmalarla birlikte sürdü; Taşkent (1907), Astırhan (1911), Bakü ve Aşkābâd baskıları bunu izledi. Divanının 100'den fazla nüshası bulunmaktadır. Sözlü bir boy edebiyatının matbu bir millî edebiyata dönüşmesi bu yayınlarla başlar.",
  kaynak:"mahtumkulu (TDV)" },

{ taraflar: ["rusya"], kimlik:"m-015603","toprak":false,  t:"1856-01-01", b:"Çokan Velihanoğlu Manas destanı'nın bir varyantını derledi", tur:"kultur", onem:4, dunya:2, kapsam:"ic",
  etiket:["kultur","edebiyat","bilim","konu-bilim","konu-kultur"],
  yer_id:"", odak_yer:["Issık Göl havzası", "Narın (Naryn)"],
  d:"Dünyanın en hacimli destanı olan Manas'ı bilim dünyasına ilk duyuran, Cengiz Han soyundan gelen Kazak bilgini Çokan Velihanoğlu'dur; 1856'da Kırgızistan'da yaptığı gezi sırasında destanın bir varyantını derledi. Destanın 840 civarında Yenisey Kırgızlarının Uygur ve Çinlilerle savaşları sırasında oluşmaya başladığı, XVI-XVII. yüzyıllarda Kırgız-Kalmuk savaşlarıyla zenginleştiği kabul edilir.", ic_not_d:"⚠️ Derlemenin yapıldığı yer için birebir yerleşim kaydı yok.",
  kaynak:"manas-destani (TDV, madde: manas-destani — içerik okundu, 2026-08-22)" },

{ taraflar: ["rusya"], kimlik:"m-016318","toprak":false,  t:"1885-01-01", b:"Radloff Manas derlemelerini Petersburg'da yayımladı", tur:"bilim", onem:3, dunya:1, kapsam:"dis",
  etiket:["bilim","kultur","edebiyat","konu-bilim","konu-kultur"],
  yer_id:"St. Petersburg",
  d:"W. Radloff, 1862, 1864 ve 1869 yıllarındaki Kırgızistan gezilerinde Manas'tan parçalar derleyip yazıya geçirdi ve bunları Proben der Volkslitteratur der türkischen Stämme adlı eserinin V. cildinde (St. Petersburg 1885) Kırgızca, Rusça ve Almanca olarak yayımladı. Velihanoğlu'nun 1861'de Rus Coğrafya Derneği dergisinde çıkardığı Kökütey Han'ın Aşı bölümüyle birlikte bu yayın, Kırgız sözlü geleneğinin dünya bilimine girişidir.",
  kaynak:"manas-destani (TDV)" }

];
