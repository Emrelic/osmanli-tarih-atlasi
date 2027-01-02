// ============================================================================
// DERİNLEŞTİRME PARTİSİ 9 — OSMANLI AFRİKASI'NIN EKSİK KIRILMA MADDELERİ
// ============================================================================
// Bu parti Oturum 14'ün (Osmanlı Afrikası, 153 nokta) BORCUNU kapatır.
//
// Oturum 14 `olaylar*.js`'e yazma yetkisi olmadan çalıştı. Her `d:`/`v:` dönem
// sınırı Değişmez 2 gereği ±30 gün içinde bir kronoloji maddesi istediği için,
// gerçek tarihi kapsanmayan yedi yerleşimin sınırı mevcut bir kırılmaya
// YUVARLANDI ve dosyada `⚠️` ile işaretlendi. Üç dönem ise (Tabarka'nın
// Ceneviz devri, Kerene'nin Mısır işgali, Tokar'ın Mehdî devri) maddesi
// olmadığı için HİÇ YAZILAMADI.
//
// `OGRENILENLER.md §8`: **bilinmeyen tarih yuvarlanmaz, komşusundan alınır.**
// Bu dosya o kuralı uygular — önce madde yazılır, sonra tarih gerçeğine çekilir.
//
// ---------------------------------------------------------------------------
// TARİH HASSASİYETİ — hangi madde gün, hangisi yıl
// ---------------------------------------------------------------------------
// Altı maddenin günü kaynaktan doğrulandı:
//   1741-06-12 Tabarka · 1843-06-12 Sîdî Bel Abbès · 1852-12-04 Ağvât ·
//   1874-11-02 El-Fâşir · 1883-12-23 Slatin'in teslimi · 1884-06-03 Hewett
// Beş maddede yalnız YIL doğrulanabildi ve `CLAUDE.md §4` gereği `YYYY-01-01`
// yazıldı; gerçek ay `gun` alanında duruyor:
//   1840 Kesela · 1841 Muaskar · 1843 Şelif-Tenes (Nisan) · 1844 Nedrûme ·
//   1872 Bogos · 1882 Mîzâb (Kasım) · 1884 Tokar
// Uydurma gün YAZILMADI. Gün bulunduğunda madde ve yerleşim birlikte
// düzeltilmelidir.
//
// ---------------------------------------------------------------------------
// KAYNAK — kullanılan slugların hepsi doğrulandı
// ---------------------------------------------------------------------------
// Zaten doğrulanmış kümeden (data/olaylar*.js `kaynak:` alanları):
//   cezayir · tilimsan · huseyniler · hidiv · sudan · kavalali-mehmed-ali-pasa
// Bu oturumda `<title>` ile YENİ doğrulananlar (CLAUDE.md §4 ölü slug tuzağı):
//   darfur      → "DÂRFÛR - TDV İslâm Ansiklopedisi"      ✓ CANLI
//   habesistan  → "HABEŞİSTAN - TDV İslâm Ansiklopedisi"  ✓ CANLI
//                 (kısa çapraz gönderme maddesi: "bk. ETİYOPYA")
//
// ⚠️ ENTEGRASYON: bu dosya `index.html`'e <script> satırı ve `js/app.js`'in
// 778-785. satırlarındaki concat zincirine EKLENMEDİKÇE yüklenmez. Denetim
// `data/olaylar*.js` deseniyle okuduğu için TEMİZ görünür ama yayın maddeleri
// göstermez — `olaylar_ek8.js` bu yüzden dört commit boyunca 404 verdi
// (`OGRENILENLER.md §4`). `py arac/denetle_yayin.py` ile doğrulanmalı.
// ============================================================================

window.OLAYLAR_EK9 = [

// ---------------------------------------------------------------------------
// A) CEZAYİR — Fransız işgalinin kasaba kasaba tarihleri
// ---------------------------------------------------------------------------
// Oturum 14 bu altı yeri 1844-03-04 (Biskra) ve 1854-12-02 (Tuggurt)
// kırılmalarına yuvarlamıştı. Aşağıdaki maddeler yazıldıktan sonra
// yerlesimler_afrika.js'te gerçek tarihlerine çekildiler.

{ kimlik:"m-015358","toprak":true,  onem:3, dunya:1, bolge_onem:2, puan_s:"v2", kapsam:"dis", bolge:2, t:"1843-01-01", k:"kayip", etiket:["toprak-kayip","konu-askeri"],
  b:"Şelif vadisi ve Tenes'in işgali — Orléansville'in kurulması",
  gun:"1843 (Nisan)", yer:"Şelif vadisi, Tenes, Dahra", kisiler:"Mareşal Bugeaud",
  d:"Abdülkādir'i takip edebilmek için Fransızlar 1843 Nisanında Şelif vadisinin ortasında Orléansville adlı yeni bir şehir kurdular; aynı yıl kıyıdaki Tenes limanı da işgal edildi. Böylece Cezayir ile Vehrân arasındaki iç koridor Fransız denetimine girdi ve Dahra dağlarındaki direniş kuşatıldı. Aynı yılın 16 Mayısında Abdülkādir'in göçer kampı 'smala' tesadüfen bulunup dağıtıldı.", ic_not_d:"Ayı bilinmekle birlikte günü doğrulanamadığı için yıl hassasiyetinde yazılmıştır.",
  kaynak:"tenes · cezayir", ic_not_osmanli3112:"Nisan 1843'e taşıma geri alındı: okunabilen TDV cezayir metninde Orléansville'in kuruluşu ve ayı bulunamadı; TDV tenes yalnız «1843 yılında Fransa tarafından işgal edildi» der.", duygu:["😔"], yer_id:"Şelif" },

{ kimlik:"m-015365","toprak":true,  onem:2, dunya:1, bolge_onem:2, puan_s:"v2", kapsam:"dis", bolge:2, t:"1843-06-12", k:"kayip", etiket:["toprak-kayip","konu-askeri"],
  b:"Sîdî Bel Abbès müstahkem kampının kurulması",
  gun:"12 Haziran 1843", yer:"Sîdî Bel Abbès, Vehrân eyaleti", kisiler:"Mareşal Bugeaud, General Bedeau",
  d:"Bugeaud 12 Haziran 1843'te General Bedeau'ya Sîdî Bel Abbès'te hendekli ve surlu bir müstahkem kamp kurma emrini verdi; inşaata 18 Haziranda başlandı ve aynı yılın kasımında Yabancı Lejyon'un bir taburu buraya yerleşti. Kamp, Vehrân ile Tilimsan arasındaki iç ovayı denetleyen kalıcı bir üs oldu.", ic_not_d:"Oturum 14 bu noktayı 1844-03-04'e yuvarlamıştı; gerçek tarih budur.",
  kaynak:"cezayir", duygu:["😔"], yer_id:"Sîdî Bel Abbès" },

{ kimlik:"m-015369","toprak":true,  onem:3, dunya:1, bolge_onem:3, puan_s:"v2", kapsam:"dis", bolge:2, t:"1844-01-01", k:"kayip", etiket:["toprak-kayip","konu-askeri"],
  b:"Nedrûme ve Fas sınır kuşağının Fransız denetimine geçişi",
  gun:"1844", yer:"Nedrûme, Tilimsan çevresi, Fas sınırı", kisiler:"Mareşal Bugeaud, Abdülkādir el-Cezâirî",
  d:"Abdülkādir'in 1843'te Fas'a çekilmesinden sonra Tilimsan'ın kuzeybatısındaki Nedrûme ve Trâra kıyısı Fransız denetimine girdi. 14 Ağustos 1844'teki Isly Muharebesi Fas ordusunu bozguna uğrattı ve iki ülke arasındaki sınır 18 Mart 1845 Lâlla Mağniye Sözleşmesi'yle çizildi; Nedrûme bu çizginin Cezayir tarafında kaldı.", ic_not_d:"Günü doğrulanamadığı için yıl hassasiyetinde yazılmıştır.",
  kaynak:"tilimsan", duygu:["😔"], yer_id:"Nedrûme" },

{ kimlik:"m-015536", toprak:true, onem:3, dunya:1, bolge_onem:3, puan_s:"v2", kapsam:"dis", bolge:2, t:"1852-12-04", k:"kayip", etiket:["toprak-kayip", "savas", "konu-askeri", "fetih", "cezayir-isgali"], b:"Ağvât'ın (Laghouat) düşüşü — Sahra kapısının açılması", gun:"4 Aralık 1852", yer:"Ağvât (Laghouat)", kisiler:"General Pélissier", d:"General Pélissier altı bin kişilik bir kuvvetle 21 Kasım 1852'de Ağvât'ı kuşattı ve 4 Aralıkta şehir kanlı bir hücumla düştü. Ağvât, Tell ile Sahra arasındaki geçişi tutan vaha şehriydi; düşmesi Fransız ilerleyişini çöl kervan yollarına açtı ve Mîzâb konfederasyonunun bir yıl içinde vergiye bağlanmasının önünü hazırladı. Direniş Varglalı şerif Muhammed b. Abdullah'ın çevresinde toplanmıştı. Hücumun ardından halka karşı ağır bir kıyım yaşandı; Ağvât ertesi yıl Fransız askerî 'cercle' merkezi yapıldı.", ic_not_d:"Oturum 14 bu tarihi 1854-12-02'ye (Tuggurt) yuvarlamak zorunda kalmıştı.", kaynak:"cezayir · ANOM coğrafî dizin 'Laghouat (Algérie)' — 'Ville indigène prise par les Français en 1852, chef-lieu du cercle créé l'année suivante' · gün: Conseil de Paris, anma kararı gerekçesi (2023) ve Algérie Poste 'Génocide de Laghouat 04 Décembre 1852' — kurumsal, akademik değil · TDV 'mizab' Ağvât'ı Osmanlı dönemi vergisiyle anar, 1852 günü vermez.", duygu:["😔"], yer_id:"Ağvât", taraflar:["osmanli", "cezayir-fransiz", "fransa-cumhuriyet"], ic_not_ikiz:"İKİZ7-0101: aynı olayı anlatan maddeler birleştirildi. «Pélissier'in Laghouat'ı (Ağvât) basması» (m-015537, kronoloji_cok_fransa.js, 1852-12-04 · 4 Aralık 1852 (hücum günü; kuşatma 21 Kasım'da başladı). ANOM yalnız yılı verir; gün Paris Belediye Meclisi 2023 anma kararı ve Algérie Poste pulunda — akademik eserde açılıp görülmedi.) metni: «Varglalı şerif Muhammed b. Abdullah çevresinde toplanan direniş üzerine General Pélissier altı bin kişilik kuvvetle 21 Kasım 1852'de Ağvât'ı (Laghouat) kuşattı. 4 Aralık'taki hücumla şehir alındı ve ardından halka karşı ağır bir kıyım yaşandı. Ağvât ertesi yıl Fransız askerî 'cercle' merkezi yapıldı; Tell ile Sahra arasındaki geçiş Fransız eline geçti.»" },

{ kimlik:"m-016239", toprak:true, onem:3, dunya:2, bolge_onem:3, puan_s:"v2", kapsam:"dis", bolge:2, t:"1882-11-30", k:"kayip", etiket:["toprak-kayip", "konu-askeri", "konu-siyasi"], b:"Mîzâb vahalarının (Gardâye) ilhakı", gun:"30 Kasım 1882", yer:"Gardâye, Mîzâb vahaları", kisiler:"—", d:"Mîzâb'ın İbâzî şehirleri 1852'de Fransa'ya vergi ödemeyi kabul etmiş, 1853'ten beri Fransız himayesi altında iç idarelerini korumuştu; 30 Kasım 1882 bildirisiyle bölge doğrudan Fransız topraklarına katıldı ve Gardâye askerî idareye bağlandı. Bildiri gerekçe olarak şehirlerin düzeni koruma sözünü tutmamasını gösterdi. Böylece kuzey Sahra'nın son özerk kuşağı da hukuken sona erdi.", ic_not_d:"Ayı bilinmekle birlikte günü doğrulanamadığı için yıl hassasiyetinde yazılmıştır.", kaynak:"cezayir · 29 Nisan 1853 himaye antlaşması ve 30 Kasım 1882 bildirisi (Rouard de Card 1906, s. 94; Amat 1888, s. 26; https://mjp.univ-perp.fr/constit/dz1830.htm); L. Rinn, Le royaume d’Alger sous le dernier dey, madde 129 «Confédération du Mzab (1853, protectorat; 1882, annexion)» (https://archive.org/details/leroyaumedalgers00rinn)", ic_not_osmanli3112:"t 1882-01-01 → 1882-11-30: ilhak bildirisi 30 Kasım 1882 (Rouard de Card 1906, s. 94; m-301213 kaydının kaynağı); öneri 1 Kasım'dı. m-301213 ile aynı olay: ikiz adayı, borç defterinde.", duygu:["😔"], yer_id:"Gardâye", taraflar:["osmanli", "fransa-cumhuriyet", "mzab-konfederasyonu"], yer_kon:[32.49, 3.673], odak_yer:["Gardâye"], ic_not_ikiz:"İKİZ4-0101: aynı olayı anlatan maddeler birleştirildi. önceki metin: «Mîzâb'ın İbâzî şehirleri 1852'de Fransa'ya vergi ödemeyi kabul etmiş ama iç idarelerini korumuştu; otuz yıl sonra, 1882'de bölge doğrudan Fransız topraklarına katıldı ve Gardâye askerî idareye bağlandı. Böylece kuzey Sahra'nın son özerk kuşağı da hukuken sona erdi.» ‖ «Fransa Mîzâb'ı ilhak etti» (m-301213, olaylar_ek10.js, 1882-11-30) metni: «1853'ten beri iç işlerinde serbest bir Fransız himayesi olan Mîzâb konfederasyonu 30 Kasım 1882 bildirisiyle ilhak edildi. Bildiri gerekçe olarak şehirlerin düzeni koruma sözünü tutmamasını gösterdi.» ‖ «Fransa Mîzâb'ı ilhak ettiğini ilan etti.» (m-188212, devletler.js, 1882-11-30)" },

// ---------------------------------------------------------------------------
// B) DARFUR — sultanlığın Mısır'a ilhakı ve Mehdî'ye geçişi
// ---------------------------------------------------------------------------
// Oturum 14 Darfur'a HİÇ NOKTA KOYMAMIŞTI çünkü `darfur` kimliği renkler.py'de
// yoktu ve `funj` yazmak açık bir hata olurdu (Darfur hiçbir zaman Func'a bağlı
// değildi). Bu iki madde, El-Fâşir'in `v:` sınırlarını kapatır.

{ taraflar: ["osmanli"], kimlik:"m-016056","toprak":true,  onem:4, dunya:1, bolge_onem:3, puan_s:"v2", kapsam:"ic", t:"1874-11-02", k:"fetih", etiket:["toprak-kazanc","savas","konu-askeri"],
  b:"Darfur Sultanlığı'nın Mısır'a ilhakı — Zübeyr Paşa El-Fâşir'e girdi",
  gun:"2 Kasım 1874", yer:"El-Fâşir, Menevâşî, Darfur", kisiler:"Zübeyr Rahmet Paşa, Sultan İbrâhim Muhammed el-Hüseyin",
  d:"Fildişi ve köle ticaretiyle güçlenen Zübeyr Rahmet Paşa, Remington tüfekleriyle donattığı kuvvetlerle 25 Ekim 1874'te Menevâşî'de Fur ordusunu dağıttı; Sultan İbrâhim muharebede öldü. Zübeyr 2 Kasımda El-Fâşir'e çarpışmadan girdi ve 1603'ten beri süren Keyra hânedanının hükümdarlığı fiilen sona erdi. Darfur böylece Kavalalı Mısır'ının Sudan eyaletlerine katıldı; ama Keyra ailesinin dağlardaki direnişi 1891'e kadar sürdü.",
  kaynak:"darfur", duygu:["🎉"], yer_id:"El-Fâşir" },

{ taraflar: ["osmanli"], "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Yer teyidi (DUNYA-1102 D(b), 3 Kasım 2026): https://islamansiklopedisi.org.tr/muhammed-ahmed-el-mehdi (TDV İslâm Ansiklopedisi, 'MUHAMMED AHMED el-MEHDÎ')", kimlik:"m-016277","toprak":true,  onem:3, dunya:1, bolge_onem:3, puan_s:"v2", kapsam:"ic", t:"1883-12-23", k:"kayip", etiket:["toprak-kayip","isyan","konu-askeri","konu-isyan"],
  b:"Darfur'un Mehdî kuvvetlerine geçişi — Slatin Paşa'nın teslimi",
  gun:"23 Aralık 1883", yer:"Darfur, Dara, El-Fâşir", kisiler:"Rudolf Slatin Paşa, Şeyh Madibbo b. Ali, Muhammed Ahmed el-Mehdî",
  d:"Darfur genel valisi Slatin Paşa, 1882'den beri Rizeykāt kabilesinin Mehdîci ayaklanmasıyla uğraşıyordu; askerlerinin yenilgileri onun hıristiyan oluşuna yüklediğini düşünerek 1883'te açıkça müslüman oldu ve Abdülkādir adını aldı. Hicks Paşa'nın ordusunun kasım 1883'te Kordofan'da yok edilmesinden sonra direnişin anlamı kalmadı ve 23 Aralık 1883'te Emîr Madibbo'ya teslim oldu. Darfur'daki küçük Mısır karakolları da kısa sürede aynı yolu izledi; on yıllık Türk-Mısır idaresi bitti. Cebel Merre'de ise Dârfûr hanedanından Sultan Dudbenga direndi; dağ, o Eylül 1884'te yakalanınca Mehdî idaresine girdi.",
  kaynak:"darfur · Yer teyidi: https://islamansiklopedisi.org.tr/muhammed-ahmed-el-mehdi (TDV İslâm Ansiklopedisi, 'MUHAMMED AHMED el-MEHDÎ')", duygu:["😔"], yer_id:"Darfur" },

{ taraflar: ["osmanli"], kimlik:"m-016290","toprak":true,  onem:3, dunya:1, bolge_onem:2, puan_s:"v2", kapsam:"ic", t:"1884-01-15", k:"kayip", etiket:["toprak-kayip","isyan","konu-askeri","konu-isyan"],
  b:"Fâşir garnizonunun Mehdîcilere teslimi",
  gun:"15 Ocak 1884", yer:"El-Fâşir", kisiler:"Rudolf Slatin Paşa, Emîr Zogal",
  d:"Slatin'in 23 Aralık 1883'teki teslimiyetinden sonra da Fâşir kalesindeki Mısır garnizonu direndi. Yedi günlük kuşatmada kuyuları kaybeden garnizon 15 Ocak 1884'te teslim oldu; silahlar bırakılıp kale Mehdîcilere geçti.",
  kaynak:"Slatin, Fire and Sword in the Sudan (London 1896; Gutenberg #41035) Bölüm IX: 'after a seven days' siege the garrison was obliged to submit, on the 15th of January'", ic_not_d:"Yıl metinde örtük: aynı bölümde Gretli'nin gelişi '20th of December, 1883'. KUTU-VERI-1015 B 0076/H-0065", duygu:["😔"], yer_id:"El-Fâşir" },

// ---------------------------------------------------------------------------
// C) TABARKA — iki yüz yıllık Ceneviz devrinin sonu
// ---------------------------------------------------------------------------
// Oturum 14 Tabarka'yı öteki Tunus noktaları gibi 1574'te Osmanlı yazmıştı,
// çünkü 1741 devralması için madde yoktu. Gerçekte ada 1544'ten beri Cenevizli
// Lomellini ailesinin elindeydi ve hiç Osmanlı idaresine girmemişti.

{ taraflar: ["osmanli"], kimlik:"m-013567","toprak":true,  onem:3, dunya:1, bolge_onem:2, puan_s:"v2", kapsam:"ic", t:"1741-06-20", k:"fetih", etiket:["toprak-kazanc","savas","konu-askeri"],
  b:"Tabarka'nın Cenevizlilerden alınması — Lomellini mercan imtiyazının sonu",
  gun:"20 Haziran 1741", yer:"Tabarka adası, Tunus", kisiler:"Ali Paşa (Hüseynî), Lomellini ailesi",
  d:"Cenevizli Lomellini ailesinin elindeki Tabarka adası, mercan avcılığı yapılan bir hıristiyan yerleşmesiydi. Hüseynî hânedanından Ali Paşa, ailenin adayı elden çıkarma girişimini haber alınca kuvvet gönderdi ve 20 Haziran 1741'de adayı ele geçirdi; yüzlerce kişi esir alındı. Tabarka bu tarihten sonra Tunus ocaklığının idaresine girdi.",
  ic_not_kaynak:"post-it #194 (26 Kasım 2026): 1741-06-12 → 1741-06-20. Hollanda konsolosu Hudson'ın 26.06.1741 tarihli mektubu (Bitossi s. 235) adanın ayın 20'sinde alındığını yazar; Lomellino 18-20 Haziran verir (aralık, tam bağımsız gün teyidi sayılmaz); geç bir anonim anlatı 11 Haziran'ı anar. TDV yalnız yıl. 1544 antlaşması ve «1500 kişi» dayanaksızdı, silindi.", kaynak:"huseyniler · C. Bitossi, «Per una storia dell'insediamento genovese di Tabarca. Fonti inedite (1540-1770)», Atti della Società Ligure di Storia Patria n.s. XXXVII/2 (1997), belge 7-9, s. 235 vd. (okuma 26.11.2026)", duygu:["🎉"], yer_id:"Tabarka" },

// ---------------------------------------------------------------------------
// D) BOGOS (KERENE) — Mısır'ın Habeşistan içine tek kalıcı ilerleyişi
// ---------------------------------------------------------------------------

{ kimlik:"m-015998", toprak:true, onem:3, dunya:2, bolge_onem:3, puan_s:"v2", kapsam:"ic", t:"1872-01-01", k:"fetih", etiket:["toprak-kazanc", "konu-askeri", "askeri"], b:"Bogos (Kerene) bölgesinin Mısır'a ilhakı", gun:"1872", yer:"Kerene, Bogos, Bilen ülkesi", kisiler:"Werner Munzinger Paşa, Hidiv İsmâil", d:"Hidiv İsmâil'in Kızıldeniz'in batı kıyısında kurduğu 'Doğu Sudan ve Kızıldeniz Sahili' vilâyetinin valisi Werner Munzinger Paşa, 1872'de Bilen halkının yaşadığı Bogos bölgesini ve merkezi Kerene'yi Mısır'a bağladı. Bu, Mısır'ın Habeş yaylasının kenarına yaptığı en kalıcı ilerleyişti ve Habeşistan ile on iki yıl süren bir sınır anlaşmazlığı başlattı; İsmâil Paşa'nın Afrika'da bir imparatorluk kurma çabasının parçasıydı.", ic_not_d:"Günü doğrulanamadığı için yıl hassasiyetinde yazılmıştır.", kaynak:"hidiv · hidiv (TDV)", duygu:["🎉"], yer_id:"Kerene", taraflar:["osmanli", "misir-kavalali"], ic_not_ikiz:"İKİZ4-0101: aynı olayı anlatan maddeler birleştirildi. önceki metin: «Hidiv İsmâil'in Kızıldeniz'in batı kıyısında kurduğu 'Doğu Sudan ve Kızıldeniz Sahili' vilâyetinin valisi Werner Munzinger Paşa, 1872'de Bilen halkının yaşadığı Bogos bölgesini ve merkezi Kerene'yi Mısır'a bağladı. Bu, Mısır'ın Habeş yaylasının kenarına yaptığı en kalıcı ilerleyişti ve Habeşistan ile on iki yıl süren bir sınır anlaşmazlığı başlattı.» ‖ «Bogos (Kerene) bölgesinin Mısır'a ilhakı» (m-016004, kronoloji_misir.js, 1872-01-01 · 1872) metni: «Hidiv İsmâil'in Kızıldeniz'in batı kıyısında kurduğu vilâyetin valisi Werner Munzinger Paşa, Bilen halkının yaşadığı Bogos bölgesini Mısır'a bağladı. Bu, Mısır'ın Habeş yaylasının kenarına yaptığı en kalıcı ilerleyişti ve Habeşistan ile on iki yıl süren bir sınır anlaşmazlığı başlattı — İsmail Paşa'nın Afrika'da bir kolonyal imparatorluk kurma hırsının bir parçası.» notu: 1872 — yıl hassasiyeti · TDV `misir`, `kavalali-mehmed-ali-pasa`, `ibrahim-pasa-kavalali`, `ali-bey-bulutkapan` gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü) / data/olaylar_ek9.js:129'da zaten doğrulanmış, Mısır perspektifine uyarlandı" },

{ taraflar:["osmanli", "habesistan"], kimlik:"m-016299", toprak:true, dunya:3, bolge_onem:3, puan_s:"v2", tur:"antlasma", t:"1884-06-03", k:"antlasma", etiket:["antlasma", "toprak-kayip", "diplomasi", "konu-askeri", "konu-diplomasi", "toprak"], kapsam:"ic", onem:5, b:"Hewett (Adua) Antlaşması — Bogos'un Habeşistan'a bırakılması", gun:"3 Haziran 1884", yer:"Adua, Habeşistan", kisiler:"Amiral William Hewett, Yohannes IV, Hidiv Tevfik", d:"Mehdî ayaklanması Sudan'daki Mısır garnizonlarını kuşatınca İngiltere, Habeşistan'ın yardımını almak için 3 Haziran 1884'te Adua'da Yohannes IV ile antlaşma imzaladı. Antlaşmanın ikinci maddesi Bogos'u Habeşistan'a geri veriyor, karşılığında Habeşistan kuşatılmış garnizonların Masavva üzerinden tahliyesine yol açıyordu. Kerene böylece on iki yıllık Mısır idaresinden çıktı; beş yıl sonra bölge İtalyan Eritresi'ne katılacaktı. Antlaşmaya göre Masavva limanından Habeşistan'a (Etiyopya) silâh dâhil bütün malların transit geçişi serbest olacaktı; ülkenin denize çıkışı ilk defa antlaşmayla güvence altına alınmıştı, ama İtalya bir yıl sonra bu güvenceyi çiğnedi.", kaynak:"habesistan · TDV `etiyopya`: \"Sudan'daki Mehdî hareketi sebebiyle 1884'te imzalanan Adve Antlaşması Mısır, Etiyopya ve İngiltere arasında akdedildi\" · TDV `masavva`: \"1884 Adve Antlaşması\"", duygu:["🤝"], yer_id:"Adua", ic_not_ikiz:"İKİZ6-0101: aynı olayı anlatan maddeler birleştirildi. «Hewett (Adve) Antlaşması — Bogos'un Habeşistan'a bırakılması» (m-016300, kronoloji_dogu_afrika.js, 1884-06-03) metni: «Sudan'daki Mehdî hareketi sebebiyle Mısır, Etiyopya ve İngiltere arasında Adve (Hewett) Antlaşması imzalandı; Bogos (Kerene) bölgesi Habeşistan'a bırakıldı ve Masavva limanından Etiyopya'ya silâh dâhil bütün malların transit geçişi serbest bırakıldı. Etiyopya'nın denize çıkışı ilk defa antlaşmayla güvence altına alındı — ve bir yıl sonra İtalya bu güvenceyi çiğneyecektir.» notu: gün olaylar_ek9.js 1884-06-03 kaydından alındı / 16.12 YENİ-DÜNYALAR DENETİMİ [teyit]: çift teyit: TDV etiyopya/masavva (yalnız 1884) + Hertslet (birincil antlaşma neşri: \"Adowa, 3rd June, 1884\"); konvansiyon: Gregoryen. Atlas günü olaylar_ek9.js'ten gelmişti; birincil neşirle doğrulandı. Bogos'un bırakılması Madde metni ayrıca okunmadı. [k2: E. Hertslet, The Map of Africa by Treaty, Londra: Foreign Office, 1896 baskısı (https://archive.org/details/mapofafricabytre01hert), Cilt I, No.3: \"TREATY, Great Britain, Ethiopia, and Egypt. Signed at Adowa, 3rd June, 1884\" (Hewett, Mason; \"Adowa, 3rd June, 1884\")]" },

// ---------------------------------------------------------------------------
// E) TOKAR — Doğu Sudan'ın sekiz yıllık Mehdî devri
// ---------------------------------------------------------------------------

// DENETIM-K27-1016: buradaki 1884-01-01 "Doğu Sudan'ın Mehdî kuvvetlerine geçişi — Tokar'ın kaybı" maddesi SİLİNDİ:
//   aynı olayın GÜNLÜ maddeleri KARAR-UYG-1015 ile olaylar_ek16.js'e yazıldı (Sinkat 1884-02-08 · Sevâkin 1884-02-09 ·
//   Tokar 1884-02-20 — Royle / Wingate) ve Tokar kaydı artık 1884-02-20'de kırılıyor; yıl maddesi mükerrer kalmıştı
//   (mükerrer denetimi: 'Tokar'ın Mehdî kuvvetlerine teslimi' ile başlık çifti). Gövdesindeki 1891 geri alışı
//   olaylar_ek16 1891-02-19 (Tokar) ve 1891-03-03 (Sinkat) maddelerinde.

// ---------------------------------------------------------------------------
// F) KESELA — Taka bölgesinin fethi
// ---------------------------------------------------------------------------
// Oturum 14 Kesela'nın kuruluş gününü bilmediği için 1840-07-15'i SEÇMİŞTİ
// (Londra Antlaşması maddesiyle aynı güne düşsün diye). Bu madde o seçimi
// gereksiz kılar; yerleşim kaydı 1840-01-01'e çekildi.

{ taraflar: ["osmanli"], kimlik:"m-015296","toprak":true,  onem:3, dunya:1, bolge_onem:2, puan_s:"v2", kapsam:"ic", t:"1840-01-01", k:"fetih", etiket:["toprak-kazanc","konu-askeri"],
  b:"Taka seferi ve Kesela merkezinin kuruluşu",
  gun:"1840", yer:"Kesela, Taka, Atbara-Gaş havzası", kisiler:"Ahmed Paşa Ebû Vidân, Kavalalı Mehmed Ali Paşa",
  d:"Sudan hükümdarı Ahmed Paşa Ebû Vidân'ın 1840'taki Taka seferi sırasında askerî-idarî bir merkez kuruldu; Kesela şehri bu merkezin çevresinde büyüdü. Sefer bölgedeki Hadendova'yı tam itaate alamadı.", ic_not_d:"Günü doğrulanamadığı için yıl hassasiyetinde yazılmıştır.",
  ic_not_kaynak:"post-it #194 (26 Kasım 2026): Eski dayanak TDV «Kavalalı Mehmed Ali Paşa» Kesela'yı anmıyor. Holt'a göre sefer Hadendova'yı itaate alamadı; «Taka'nın fethi» aşırıydı. Kervan yolu, Habeş sınırı ve mudîriyet iddialarına dayanak bulunamadı, silindi.", kaynak:"kesela · P. M. Holt, «Egypt and the Nile valley», J. E. Flint (ed.), The Cambridge History of Africa, c. 5, 1976, s. 32 (okuma 26.11.2026)", duygu:["🎉"], yer_id:"Kesela" },

// ===========================================================================
// İKİNCİ PARTİ (hatalar 11 · md.18/41/42/43/44/51/56)
// ===========================================================================
// Aşağıdaki on üç madde ÖLÇÜLMÜŞ bir kusuru kapatır. Değişmez 2 "her kırılmanın
// ±30 gün içinde maddesi olsun" der ve denetim 451/451 ile TEMİZ raporluyor —
// ama maddenin DOĞRU madde olduğunu sormuyor. Ölçüldü, üç kırılma alâkasız bir
// maddenin altında beliriyordu:
//
//   Konstantin 1837-10-13  →  "Cebel-i Dürûz ayaklanması"   (+2 gün, SURİYE)
//   Zeyla      1884-01-01  →  "Reji İdaresi kuruldu"        (+0 gün, TÜTÜN)
//   Murzuk     1577-01-01  →  "İstanbul Rasathanesi kuruldu"(+0 gün)
//
// Kullanıcının md.18'de sorduğu "Cezayir'den Fransa'ya geçen parça bu maddeyle
// mi ilgili" sorusunun cevabı budur: HAYIR. Cebel-i Dürûz Suriye'de Havran'da,
// Konstantin Cezayir'in doğusunda; iki gün arayla düştükleri için denetim ikisini
// eşleştirmişti. Bu maddelerden sonra eşleşme +0 güne iner.
//
// TDV slugları — hepsi bu turda <title> ile doğrulandı:
//   urabi-pasa            → "URÂBÎ PAŞA - TDV İslâm Ansiklopedisi"            ✓
//   trablusgarp-savasi    → "TRABLUSGARP SAVAŞI - TDV İslâm Ansiklopedisi"    ✓
//   muhammed-ahmed-el-mehdi → "MUHAMMED AHMED el-MEHDÎ - …"                   ✓
//   aden                  → "ADEN - TDV İslâm Ansiklopedisi"                  ✓
//   tunus                 → "TUNUS - TDV İslâm Ansiklopedisi"                 ✓
//   senusiyye             → "SENÛSİYYE - TDV İslâm Ansiklopedisi"             ✓
//   abdulkadir-el-cezairi → "ABDÜLKĀDİR el-CEZÂİRÎ - …"                       ✓
// ===========================================================================

// ---------------------------------------------------------------------------
// G) KONSTANTİN — md.18'in gerçek sebebi
// ---------------------------------------------------------------------------

{ taraflar:["osmanli", "konstantin-beyligi"], kimlik:"m-015241", toprak:true, onem:4, dunya:1, bolge_onem:3, puan_s:"v2", kapsam:"ic", t:"1837-10-13", k:"kayip", etiket:["toprak-kayip", "savas", "konu-askeri"], b:"Konstantin'in düşüşü — doğu Cezayir beyliğinin sonu", gun:"13 Ekim 1837", yer:"Konstantin (Kostantîne), doğu Cezayir", kisiler:"Ahmed Bey, Mareşal Valée, General Damrémont", d:"Cezayir'in 1830'da düşmesinden sonra doğu beylerbeyliği dağılmadı: son bey Ahmed, Konstantin'de kendi idaresini sürdürdü ve Osmanlı adına hareket ettiğini ilân etti. Fransızların 1836'daki ilk seferi bozgunla bitti; ikinci sefer 6 Ekim 1837'de şehri kuşattı, kumandan Damrémont 12 Ekimde top ateşiyle öldü ve 13 Ekimde surlar aşılarak şehir sokak sokak alındı. Ahmed Bey dağlara çekildi ve ancak 1848'de teslim oldu. Bu tarih, Cezayir'in doğusunda üç yüz yıllık Osmanlı-Türk idaresinin fiilî bitişidir.", ic_not_d:"Denetim bu kırılmayı iki gün sonraki Cebel-i Dürûz ayaklanması maddesiyle eşleştiriyordu — bu madde o eşleşmeyi düzeltir.", kaynak:"cezayir · Revue historique des Armées 224 (2001), s. 136 (Persée), J. Fiorini'nin Constantine, le tournant de la conquête kitabının tanıtımı: Konstantin 13 Ekim 1837'de alındı; M. Émerit, Revue française d'histoire d'outre-mer 66 (1979), s. 244-245: Hacı Ahmed güneyde 1848'e dek direndi · https://www.persee.fr/doc/rharm_0035-3299_2001_num_224_3_5046_t1_0136_0000_5 · «La prise de Constantine, le 13 octobre 1837, marque le tournant de la conquête» (okundu)", duygu:["😔"], yer_id:"Konstantin", odak_yer:["Konstantin"], ic_not_ikiz:"İKİZ7-0101: aynı olayı anlatan maddeler birleştirildi. «Fransız ordusu Konstantin'i kuşatıp aldı; son bey Ahmed Bey 1848'e kadar güneyde direndi ama beyliğin fiilî sonu budur.» (m-027364, devletler.js, 1837-10-13) notu: [01.01.2027: kaynak alanından taşınan çalışma notu] Çok kaynaklı, tutarlı, iyi belgelenmiş tarih — Encyclopaedia Britannica 'History of Algeria' (WebSearch özeti) + ResearchGate makalesi · Kaynak Britannica yerine yenilendi; kaynakta karşılığı okunmayan cümleler çıkarıldı. · BRITANNICA1-0101 · Koşu 1231b'ye yetişmedi; 1231b'den sonraki ilk tam koşuda görünür." },

// ---------------------------------------------------------------------------
// G1) EMÎR ABDÜLKĀDİR — md.23'ün cevabı
// ---------------------------------------------------------------------------
// Kullanıcının sorusu: "Cezayir işgalinden sonra hâlâ Osmanlı pembesi görünen
// iç bölgeler: bağ kaldı mı?" Cevap HAYIR — ve sebebi ölçüldü: 27 kayıt
// `v:"Cezayir Ocaklığı (dayı idaresi)"` etiketini 1830-07-05'ten SONRA da
// taşıyor (Tuggurt'ta 24 yıl, Biskra'da 14, Konstantin'de 7). Ocaklık 5 Temmuz
// 1830'da lağvedildi; o topraklarda 1830'dan sonra duran şey Osmanlı değil,
// doğuda Ahmed Bey'in beyliği, batıda Emîr Abdülkādir'in devletiydi.
// Bu madde, düzeltmenin ihtiyaç duyduğu kırılmayı önceden açar.

{ kimlik:"m-015155","taraflar":["abdulkadir"],"ic_not_ikiz":"HAVVA1850-0101: 1832-11-22 «Batı Cezayir kabileleri tarafından emîrü'l-mü'minîn ilan edildi» kaydı aynı olaydı, buraya birleştirildi.","toprak":true,  onem:4, dunya:1, bolge_onem:3, puan_s:"v2", kapsam:"dis", bolge:2, t:"1832-11-22", k:"fetih", etiket:["isyan","konu-askeri","konu-isyan"],
  b:"Emîr Abdülkādir'in devletinin kuruluşu — batı Cezayir'de direnişin merkezîleşmesi",
  gun:"22 Kasım 1832", yer:"Muaskar, Tagdempt, batı ve orta Cezayir", kisiler:"Abdülkādir el-Cezâirî, Muhyiddin el-Hasenî",
  d:"Cezayir'in düşüşünden sonra dağılan direniş, Kādirî şeyhi Muhyiddin'in oğlu genç Abdülkādir etrafında toplandı; 22 Kasım 1832'de Muaskar yakınlarında kabile reisleri ona 'emîrü'l-mü'minîn' sıfatıyla biat etti. Kurduğu yapı bir kabile ittifakı değil düzenli bir devletti: darphanesi, barut imalâthanesi, vergi düzeni ve Tagdempt'te bir başkenti vardı. Fransa 1837 Tâfnâ Antlaşması'yla hâkimiyetini resmen tanıdı. Abdülkādir Osmanlı'ya değil Fas sultanı Abdurrahman'ın metbûiyetine sığındı; yani bu topraklar 1832'den sonra Osmanlı tâbiiyeti değildir. 23 Aralık 1847'de teslim oldu ve Osmanlı Devleti de aynı yıl Cezayir üzerindeki haklarının sona erdiğini ilân etti.",
  kaynak:"abdulkadir-el-cezairi", duygu:["🎉"], yer_id:"Muaskar" },

// ---------------------------------------------------------------------------
// G2) FİZAN — YAZILDI, SONRA SİLİNDİ (çakışma kaydı)
// ---------------------------------------------------------------------------
// Murzuk'un 1577-01-01 kırılması ölçüldüğünde "İstanbul Rasathanesi kuruldu"
// maddesine +0 gün bağlıydı; Sahra'nın ortasındaki 215.417 km²'lik petek bir
// rasathane maddesinin altında el değiştiriyordu. Buraya bir madde yazdım.
//
// 🔴 BAŞKA BİR OTURUM AYNI ANDA AYNI GÜNE YAZMIŞ: `olaylar_ek8.js`,
// "Fizan'ın Osmanlı tâbiiyetine girmesi — Murzuk", kaynak:"fizan".
// Mükerrer denetimi yakaladı (aynı kişi + AYNI gün). Benimki silindi —
// ek8'inki daha önce yazılmış ve içerik olarak yeterli.
//
// Kalan tek fark rapora taşındı: TDV `fizan` maddesi sancak teşkilâtını
// **1551 Trablus fethine** bağlıyor, 1577'ye ayrı bir hüküm vermiyor.
// Atlastaki 1577 tarihinin kaynağı doğrulanamadı → OTURUM-14-DUZELTMELER.md §4.

// ---------------------------------------------------------------------------
// H) MISIR'IN İNGİLİZ İŞGALİ — md.41 · md.42
// ---------------------------------------------------------------------------
// ⚠️ Bu iki madde işgalin ADIMLARIDIR. İşgalin kendisi için mevcut
// "1882-09 Mısır'ın İngiliz işgali" maddesi duruyor; ama AY hassasiyetinde ve
// CLAUDE.md §8 gün istiyor. Düzeltmesi merkez oturumda (bkz. OTURUM-14-DUZELTMELER.md).

{ taraflar:["osmanli", "misir-kavalali"], kimlik:"m-016251", toprak:true, onem:5, dunya:5, bolge_onem:5, puan_s:"v2", kapsam:"ic", t:"1882-07-11", k:"kayip", etiket:["toprak-kayip", "savas", "konu-askeri", "askeri"], b:"İskenderiye'nin bombardımanı ve İngiliz çıkarması", gun:"11-12 Temmuz 1882 (bombardıman) · 15 Temmuz (işgal)", yer:"İskenderiye", yer_id:"İskenderiye", kisiler:"Ahmed Urâbî Paşa, Amiral Seymour, Hidiv Tevfik", d:"Urâbî Paşa'nın önderliğindeki subay hareketi hidivi denetim altına alınca İngiltere Süveyş yolunun güvenliğini bahane ederek müdahale etti. Amiral Seymour'un filosu 11-12 Temmuz 1882'de İskenderiye'nin sahil tabyalarını bombaladı; şehirde çıkan yangın ve yağmadan sonra 15 Temmuzda İngiliz birlikleri karaya çıktı. Osmanlı Devleti hukuken hükümran olduğu bir vilâyetinde bu harekâta engel olamadı ve müdahaleye katılma çağrısını da cevapsız bıraktı. Böylece otuz iki yıl sürecek işgalin ilk adımı atılmış oldu.", kaynak:"urabi-pasa · urabi-pasa (TDV)", duygu:["😔"], ic_not_ikiz:"İKİZ2-0101: aynı olayı anlatan maddeler birleştirildi. «İskenderiye'nin bombardımanı — İngiliz işgalinin ilk adımı» (m-016252, kronoloji_misir.js, 1882-07-11) metni: «Urâbî Paşa'nın önderliğindeki milliyetçi subay hareketi hidivi denetim altına alınca İngiltere Süveyş yolunun güvenliğini bahane ederek müdahale etti; Amiral Seymour'un filosu İskenderiye'nin sahil tabyalarını bombaladı ve İngiliz birlikleri karaya çıktı. Osmanlı Devleti hukuken hükümran olduğu bu vilayette harekâta engel olamadı — Mısır'ın Urâbî hareketiyle kazanmaya çalıştığı ulusal özerklik, tam tersine otuz iki yıl sürecek bir işgali tetikledi.» notu: data/olaylar_ek9.js:239'da zaten doğrulanmış, Mısır perspektifine uyarlandı" },

{ kimlik:"m-016254", toprak:false, onem:5, dunya:5, bolge_onem:5, puan_s:"v2", tur:"savas", kapsam:"ic", t:"1882-09-13", k:"kayip", etiket:["toprak-kayip", "savas", "konu-askeri", "askeri"], b:"Tel el-Kebîr Muharebesi — Urâbî ordusunun dağılması", gun:"13 Eylül 1882", yer:"Tellülkebîr, Şarkıyye", kisiler:"Ahmed Urâbî Paşa, General Garnet Wolseley", d:"Wolseley kuvvetlerini Süveyş Kanalı üzerinden İsmâiliye'ye çıkarıp çölden yürüterek 13 Eylül 1882 şafağında Tel el-Kebîr'deki Mısır siperlerine baskın yaptı; muharebe bir saatte bitti. Urâbî ertesi gün teslim oldu ve İngiliz süvarisi aynı gün Kahire'ye girdi. Bu tarihten sonra Mısır'ın malî, askerî ve dış işleri fiilen İngiliz denetimine geçti; Osmanlı hükümranlığı ise hukuken 1914'e kadar sürdü.", ic_not_d:"Atlasta bu ikilik `isg:` işgal örtüsüyle gösterilir: taban rengi tâbi Mısır, üstündeki tarama İngiliz denetimi.", kaynak:"urabi-pasa · urabi-pasa (TDV)", duygu:["😔"], yer_kon:[30.5636, 31.9928], taraflar:["osmanli", "misir-kavalali"], yer_id:"", ic_not_ikiz:"İKİZ2-0101: aynı olayı anlatan maddeler birleştirildi. «Tel el-Kebîr Muharebesi — Urâbî ordusunun dağılması» (m-016256, kronoloji_misir.js, 1882-09-13) metni: «General Wolseley kuvvetlerini Süveyş Kanalı üzerinden İsmâiliye'ye çıkarıp çölden yürüterek Mısır siperlerine baskın yaptı; muharebe bir saatte bitti, Urâbî teslim oldu ve İngiliz süvarisi aynı gün Kahire'ye girdi. Bu tarihten sonra Mısır'ın malî, askerî ve dış işleri fiilen İngiliz denetimine geçti; Osmanlı hükümranlığı hukuken 1914'e kadar sürecek olsa da, Mısır'ın kaderi artık Londra'da belirleniyordu — 'Mısır Mısırlılarındır' sloganıyla başlayan hareket, ülkeyi tam tersi bir sonuca sürüklemişti.» notu: data/olaylar_ek9.js:245'te zaten doğrulanmış, Mısır perspektifine uyarlandı" },

// ---------------------------------------------------------------------------
// I) TRABLUSGARP SAVAŞI — md.56, İtalyan çıkarmaları adım adım
// ---------------------------------------------------------------------------
// Bugün haritada Libya 1912-10-15'e (Uşi) kadar hiç değişmiyor; oysa İtalyan
// işgali BİR YIL ÖNCE, Ekim 1911'de tamamlandı. Aradaki on iki ay `isg:` örtüsü
// ister — düzeltme listesi merkez oturumda.

{ taraflar: ["osmanli"], kimlik:"m-016806","toprak":true,  onem:3, dunya:1, bolge_onem:3, puan_s:"v2", kapsam:"ic", t:"1911-10-08", k:"kayip", etiket:["savas","konu-askeri"],
  b:"Tobruk'a İtalyan çıkarması — Trablusgarp'ta ilk işgal",
  gun:"8 Ekim 1911", yer:"Tobruk, Berka (Cyrenaica)", kisiler:"—",
  d:"İtalya 29 Eylül 1911'de savaş ilân etti ve donanması 25-26 Eylülde kıyıyı abluka altına aldı. İlk kara harekâtı 8 Ekimde Tobruk'a yapıldı: küçük Osmanlı garnizonu iç bölgeye çekildi ve liman çarpışmasız işgal edildi. Tobruk, Mısır sınırına en yakın Osmanlı limanıydı; düşmesi Berka'nın doğu kanadını açtı ve İtalyan kuvvetlerinin kıyı boyunca batıya yürümesini kolaylaştırdı.",
  kaynak:"trablusgarp-savasi", duygu:["😔"], yer_id:"Tobruk" },

{ taraflar:["osmanli", "italya", "trablusgarp-ocagi"], kimlik:"m-016807", toprak:true, onem:5, dunya:3, bolge_onem:3, puan_s:"v2", kapsam:"ic", t:"1911-10-09", k:"kayip", etiket:["savas", "konu-askeri", "askeri"], b:"Trablus şehrinin İtalyanlara teslim olması", gun:"9 Ekim 1911", yer:"Trablus (Tripoli)", kisiler:"Neşet Bey, Amiral Faravelli", d:"Trablus, İtalyan ablukası ve üç gün bombardımandan sonra 9 Ekim 1911'de teslim oldu; kısa sürede Tobruk (8 Ekim), Derne (16 Ekim) ve Bingazi (21 Ekim) de işgal edildi. Osmanlı kuvvetleri şehri savunmak yerine Aziziye ve Garyan'a çekilerek iç bölgede direnişi örgütlemeyi seçtiler; Enver ve Mustafa Kemal beylerin katıldığı bu direniş, İtalyanları savaşın sonuna kadar kıyı şeridine hapsetti. Yani şehir düştüğü hâlde vilâyetin içi Osmanlı denetiminde kaldı.", ic_not_d:"atlasta bu, taban rengi Osmanlı, üstü İtalyan taraması olarak gösterilmelidir.", kaynak:"trablusgarp-savasi · TDV `trablusgarp-savasi`: 9 Ekim 1911 Trablusgarp şehrinin teslimi · \"8 Ekim 1911 Tobruk işgali\" · \"16 Ekim 1911 Derne işgali\" · \"21 Ekim 1911 Bingazi işgali\"", duygu:["😔"], yer_id:"Trablus", odak_yer:["Trablus"], ic_not_ikiz:"İKİZ-0101: aynı olayı anlatan maddeler birleştirildi. «Trablus şehri İtalyan işgaline düştü» (m-016808, kronoloji_kuzeyafrika.js, 1911-10-09) metni: «İtalyan ablukasının ardından Trablus şehri teslim oldu; kısa sürede Tobruk (8 Ekim), Derne (16 Ekim) ve Bingazi (21 Ekim) de işgal edildi.» ‖ «İtalya işgal etti (Trablusgarp Savaşı)» (m-028807, devletler.js, 1911-10-09)" },

{ taraflar:["osmanli", "italya"], kimlik:"m-016811", toprak:true, onem:3, dunya:2, bolge_onem:2, puan_s:"v2", kapsam:"ic", t:"1911-10-16", k:"kayip", etiket:["savas", "konu-askeri", "askeri"], b:"Derne'nin İtalyan çıkarmasıyla elden çıkışı", gun:"16 Ekim 1911", yer:"Derne, Berka", kisiler:"—", d:"Tobruk'tan sonra sıra Berka'nın ikinci limanı Derne'ye geldi; şehir 16 Ekim 1911'de işgal edildi. Derne çevresindeki yayla, Senûsiyye tarikatının en yoğun olduğu bölgeydi ve Şeyh Ahmed Şerîf'in cihad çağrısıyla toplanan mücahitler İtalyanları liman çevresinde kuşatılmış hâlde tuttu. İşgal şehirle sınırlı kaldı, ardalanına hiç yayılamadı. Şehir kısa süre sonra Enver Bey'in örgütlediği yerel direnişin cephe hatlarından biri oldu.", kaynak:"trablusgarp-savasi · TDV `trablusgarp-savasi`: Derne işgali (16 Ekim 1911)", duygu:["😔"], yer_id:"Derne", ic_not_ikiz:"İKİZ7-0101: aynı olayı anlatan maddeler birleştirildi. «Derne İtalyan işgaline girdi» (m-016812, kronoloji_kuzeyafrika.js, 1911-10-16) metni: «İtalyan kuvvetleri Derne'yi işgal etti; şehir kısa süre sonra Enver Bey'in örgütlediği yerel direnişin cephe hatlarından biri olacaktı.»" },

{ taraflar:["osmanli", "italya"], kimlik:"m-016813", toprak:true, onem:3, dunya:2, bolge_onem:2, puan_s:"v2", kapsam:"ic", t:"1911-10-21", k:"kayip", etiket:["savas", "konu-askeri", "konu-idari", "askeri"], b:"Bingazi'ye İtalyan çıkarması — Berka sancağının merkezinin kaybı", gun:"21 Ekim 1911", yer:"Bingazi", yer_id:"Bingazi", kisiler:"—", d:"Berka'nın merkezi ve Trablusgarp vilâyetinin ikinci büyük limanı olan Bingazi 21 Ekim 1911'de, kıyıdaki dördüncü ve en önemli çıkarmayla işgal edildi. Böylece İtalya, savaş ilânından üç hafta sonra vilâyetin bütün büyük limanlarını (Trablus, Tobruk, Derne, Bingazi) elinde tutuyordu; ama hiçbirinin ardalanına giremedi. Savaşın kalan bir yılı, kıyıdaki bu dört noktadan içeri doğru sonuçsuz hamlelerle geçti.", kaynak:"trablusgarp-savasi · TDV `trablusgarp-savasi`: Bingazi işgali (21 Ekim 1911)", duygu:["😔"], ic_not_ikiz:"İKİZ-0101: aynı olayı anlatan maddeler birleştirildi. «Bingazi İtalyan işgaline girdi» (m-016814, kronoloji_kuzeyafrika.js, 1911-10-21) metni: «İtalyan kuvvetleri Bingazi'yi işgal ederek Trablusgarp vilayetinin ikinci büyük limanını da ele geçirdi.»" },

{ taraflar: ["osmanli"], "ic_not_d_da4": "DOGUASYA4-0101: okura görünen editör notu çıkarıldı: «Kararnâme bu yüzden haritada Osmanlı rengini değiştirmez — hukukî sahiplik 1912'ye kadar Osmanlı'dadır, İtalyan denetimi taralı işgal olarak gösterilir.»", kimlik:"m-016817","toprak":true,  onem:3, dunya:2, bolge_onem:3, puan_s:"v2", kapsam:"ic", t:"1911-11-05", k:"kayip", etiket:["diplomasi","konu-askeri","konu-diplomasi"],
  b:"İtalya'nın tek taraflı ilhak kararnâmesi",
  gun:"5 Kasım 1911", yer:"Roma · Trablusgarp ve Berka", kisiler:"—",
  d:"İtalya, savaş sürerken 5 Kasım 1911'de bir kararnâme çıkararak Trablusgarp ve Berka'yı ilhak ettiğini ilân etti. Osmanlı Devleti bunu tanımadı ve savaş bir yıl daha sürdü; ilhak ancak 18 Ekim 1912 Uşi Antlaşması'yla hukukî geçerlilik kazandı. Hukukî sahiplik 1912'ye kadar Osmanlı'da kaldı.", ic_not_d:"eski: Kararnâme bu yüzden haritada TABAN RENGİNİ değiştirmez — de jure sahiplik 1912'ye kadar Osmanlı'dadır, İtalyan denetimi işgal örtüsüdür.",
  kaynak:"trablusgarp-savasi", duygu:["😔"], yer_id:"Trablus", odak_yer:["Trablus","Bingazi","Derne","Tobruk"], ic_not_yer:"Kararnâme Roma'da çıktı; kamera ilhakın konusu olan bölgeye bakar · gezi-osmanli9-3112" },

// ---------------------------------------------------------------------------
// J) MEHDÎ DEVLETİ — md.43, ilerleyiş ve geri fetih
// ---------------------------------------------------------------------------
// Bugün veride yalnız 1885-01-26 (Hartum) ve 1899-01-19 (İngiltere) var; yani
// Mehdî devleti tek hamlede doğup tek hamlede yıkılıyor gibi görünüyor.
// Aşağıdaki dört madde arasını doldurur.

{ taraflar:["osmanli", "misir-kavalali", "turk-misir-sudani"], kimlik:"m-016274", toprak:false, onem:4, dunya:3, bolge_onem:3, puan_s:"v2", tur:"savas", kapsam:"ic", t:"1883-11-05", k:"kayip", etiket:["toprak-kayip", "savas", "isyan", "konu-askeri", "konu-isyan", "askeri"], b:"Şeykan bozgunu — Hicks Paşa ordusunun yok edilişi", gun:"5 Kasım 1883", yer:"Şeykan, Kordofan", kisiler:"William Hicks Paşa, Muhammed Ahmed el-Mehdî", d:"Kahire'den gönderilen ve yaklaşık on bin kişilik Mısır kuvvetine kumanda eden emekli İngiliz subayı Hicks Paşa, Kordofan çölünde susuz ve kılavuzsuz ilerlerken 5 Kasım 1883'te Şeykan'da Muhammed Ahmed el-Mehdî'nin kuvvetlerince kuşatıldı ve ordu neredeyse tamamen imha edildi. Bu bozgun Sudan'daki Mısır idaresinin belkemiğini kırdı: aralık ayından itibaren Darfur ve Bahrülgazâl teslim oldu, Kordofan'ın tamamı Mehdî'ye geçti. Hartum'un düşüşüne giden yol buradan başlar. Mısır'ın Sudan'da altmış yıldır süren hâkimiyeti çözülmeye başladı.", kaynak:"muhammed-ahmed-el-mehdi · muhammed-ahmed-el-mehdi (TDV) · TDV İslâm Ansiklopedisi, Muhammed Ahmed el-Mehdî ve Mehdîler https://islamansiklopedisi.org.tr/muhammed-ahmed-el-mehdi", ic_not_osmanli3112:"d değişti; dayanak: Kayıt içi: madde sırası 2443 (23 Aralık 1883), madde sırası 2447 · Darfur: TDV sudan (Aralık 1883).", duygu:["😔"], yer_id:"Kordofan (Ubeyyid)", odak_yer:["Kordofan (Ubeyyid)"], ic_not_ikiz:"İKİZ6-0101: aynı olayı anlatan maddeler birleştirildi. önceki metin: «Kahire'den gönderilen ve yaklaşık on bin kişilik Mısır kuvvetine kumanda eden emekli İngiliz subayı Hicks Paşa, Kordofan çölünde susuz ve kılavuzsuz ilerlerken 5 Kasım 1883'te Şeykan'da Mehdî kuvvetlerince kuşatıldı ve ordu neredeyse tamamen imha edildi. Bu bozgun Sudan'daki Mısır idaresinin belkemiğini kırdı: aralık ayından itibaren Darfur ve Bahrülgazâl teslim oldu, Kordofan'ın tamamı Mehdî'ye geçti. Hartum'un düşüşüne giden yol buradan başlar.» ‖ «Şeykan bozgunu — Sudan'daki Mısır idaresinin çöküşünün başlangıcı» (m-016276, kronoloji_misir.js, 1883-11-05) metni: «Kahire'den gönderilen ve emekli İngiliz subayı Hicks Paşa'nın kumandasındaki on bin kişilik Mısır kuvveti, Kordofan çölünde susuz ve kılavuzsuz ilerlerken Muhammed Ahmed el-Mehdî'nin kuvvetlerince kuşatılıp neredeyse tamamen imha edildi. Bu bozgun, Mısır'ın altmış yıldır süregelen Sudan hâkimiyetinin belkemiğini kırdı — bir ay içinde Darfur ve Kordofan'ın tamamı elden çıktı, Hartum'un düşüşüne giden yol buradan başladı.» notu: data/olaylar_ek9.js:295'te zaten doğrulanmış, Mısır perspektifine uyarlandı ‖ «Şeykan'da General Hicks komutasındaki Mısır ordusu Mehdî kuvvetlerince imha edildi.» (m-028196, devletler.js, 1883-11-05) notu: ODAK-3112: Şeykan, Ubeyyid'in güneyinde ≈" },

{ taraflar:["osmanli", "misir-kavalali"], kimlik:"m-016527", toprak:true, onem:3, dunya:2, bolge_onem:3, puan_s:"v2", kapsam:"ic", t:"1896-09-23", k:"fetih", etiket:["toprak-kazanc", "savas", "konu-askeri", "askeri"], b:"Dongola'nın geri alınışı — Nil boyu seferinin başlaması", gun:"23 Eylül 1896", yer:"Dongola, Kerma, Nil'in üçüncü çağlayanı", kisiler:"Herbert Kitchener, Abdullah b. Muhammed et-Teâyişî", d:"İtalyanların Adua'da yenilmesinden sonra İngiltere, Mısır ordusunu Kitchener kumandasında Nil boyunca güneye yürüttü. Demiryolu çölde ilerledikçe ikmal sorunu çözüldü ve Dongola vilâyeti 23 Eylül 1896'da geri alındı. On bir yıllık Mehdî idaresi burada sona erdi; sefer iki yıl daha sürerek Ümmüdurman'a ulaşacaktı. Sudan'ın yeniden fethinin başlangıcı olan bu sefer bir İngiliz-Mısır ortak seferiydi; Mısır ordusu fiilen İngiliz komutası altında savaşıyordu.", ic_not_d:"Atlasta Dongola'nın Mehdî döneminin bu tarihte bitmesi gerekir — bugün Hartum'la aynı güne (1899) bağlı görünüyor.", kaynak:"sudan · sudan (TDV)", duygu:["🎉"], yer_id:"Dongola", odak_yer:["Dongola", "Kerma"], ic_not_ikiz:"İKİZ6-0101: aynı olayı anlatan maddeler birleştirildi. «Dongola'nın geri alınışı — Sudan'ın yeniden fethinin başlaması» (m-016528, kronoloji_misir.js, 1896-09-23) metni: «İngiltere, Mısır ordusunu Kitchener kumandasında Nil boyunca güneye yürüttü; demiryolu çölde ilerledikçe ikmal sorunu çözüldü ve Dongola geri alındı. On bir yıllık Mehdî idaresi burada sona erdi — ama bu artık Mısır'ın kendi seferinden çok, İngiliz-Mısır ortak seferiydi; Mısır ordusu fiilen İngiliz komutası altında savaşıyordu.» notu: data/olaylar_ek9.js:301'de zaten doğrulanmış, Mısır perspektifine uyarlandı" },

{ kimlik:"m-016560", ic_not:"[01.01.2027: kaynak alanından taşınan çalışma notu] Yer teyidi (DUNYA-1102 D(b), 3 Kasım 2026): TDV İslâm Ansiklopedisi, 'Sudan' ve 'Dârfûr' (islamansiklopedisi.org.tr/sudan, /darfur)", toprak:true, onem:5, dunya:3, bolge_onem:4, puan_s:"v2", tur:"savas", kapsam:"ic", t:"1898-09-02", k:"fetih", etiket:["toprak-kazanc", "savas", "konu-askeri", "askeri", "ingiltere", "misir", "afrika"], b:"Ümmüdurman Muharebesi — Mehdî devletinin yıkılışı", gun:"2 Eylül 1898", yer:"Ümmüdurman (Omdurman), Hartum karşısı · Ümmü Dermân", kisiler:"Herbert Kitchener, Abdullah b. Muhammed et-Teâyişî", d:"Kitchener'ın topçu ve makineli tüfekle donanmış İngiliz-Mısır ordusu 2 Eylül 1898'de Ümmüdurman önünde Halife Abdullah et-Teâyişî'nin kuvvetlerini birkaç saatte dağıttı. Ertesi gün Hartum'a girildi ve on üç yıl önce Gordon'un öldürüldüğü sarayda bayrak çekildi. Mehdî devletinin başkenti düştü; Halife 1899 sonunda takip harekâtında öldürüldü. Fiilî hâkimiyet bu tarihte el değiştirir — 19 Ocak 1899 ise idarenin hukukî çerçevesini kuran antlaşmadır. Mehdî devletinin bu yenilgisiyle Dârfûr (El-Fâşir, Nyala, Cenîne, Kutum vd.) Ali Dinar’ın yeniden kurduğu Dârfûr Sultanlığı’na geçti. Mısır, on üç yıl önce kaybettiği Sudan'ı geri kazandı, ama artık kendi adına değil, İngiliz-Mısır ortak egemenliği (kondominyum) adına. Halife Kasım 1899'a dek yakalanmamıştı.", kaynak:"sudan · Yer teyidi: TDV İslâm Ansiklopedisi, 'Sudan' ve 'Dârfûr' (islamansiklopedisi.org.tr/sudan, /darfur) · sudan (TDV) · National Army Museum, «The Battle of Omdurman» https://www.nam.ac.uk/whats-on/battle-omdurman — 2 Eylül 1898; «effectively dismantled the Mahdist power»; «Egypt and Sudan» https://www.nam.ac.uk/explore/egypt-and-sudan — Mehdîler ~27.000 kayıp, Anglo-Mısır 43 ölü", duygu:["🎉", "😔"], yer_id:"Hartum", taraflar:["osmanli", "misir-kavalali", "darfur", "ingiltere", "mehdi"], odak_yer:["El-Fâşir"], ic_not_ikiz:"İKİZ-0101: aynı olayı anlatan maddeler birleştirildi. «Ümmüdurman Muharebesi — Mehdî devletinin yıkılışı» (m-016561, kronoloji_misir.js, 1898-09-02) metni: «Kitchener'ın topçu ve makineli tüfekle donanmış İngiliz-Mısır ordusu Ümmüdurman önünde Halife Abdullah'ın kuvvetlerini birkaç saatte dağıttı; ertesi gün Hartum'a girildi. Mısır, on üç yıl önce kaybettiği Sudan'ı geri kazanıyordu — ama artık kendi adına değil, İngiliz-Mısır ortak egemenliği (kondominyum) adına.» notu: data/olaylar_ek9.js:307'de zaten doğrulanmış, Mısır perspektifine uyarlandı ‖ «Mehdî Devleti'nin yıkılmasıyla Ali Dinar sultanlığı yeniden kurdu» (m-028558, devletler.js, 1898-09-02) notu: eski b: Mehdî Devleti'nin yıkılmasıyla Ali Dinar sultanlığı yeniden kurdu (bkz. [[mehdi]]) | İKİZ6-0101: aynı olayı anlatan maddeler birleştirildi. «Omdurman Savaşı — Kitchener Mehdî devletini yendi» (m-039157, kronoloji_ingiltere_birlesik2.js, 1898-09-02) metni: «Kitchener komutasındaki Anglo-Mısır ordusu modern tüfek ve makineli tüfeklerle Halife Abdullah'ın Mehdî ordusunu Omdurman'da yok etti. Savaş Mehdî gücünü fiilen ortadan kaldırdı; Halife Kasım 1899'a dek yakalanmadı.» notu: Gün NAM sayfasında okundu (iki sayfa). Aynı gün kronoloji_misir.js ve devletler.js'te kayıtlı; bu madde İngiliz yönüdür. KAMERA ODAĞI (KASA 09.12): atlasta 'Omdurman' noktası yok; odak en yakın kayıtlı yer 'Hartum'e verildi — BEYANLI YAKLAŞIKLIK. ‖ «Kitchener'in Ömdürman zaferiyle devlet yıkıldı» (m-028559, devletler.js, 1898-09-02)" },


// ---------------------------------------------------------------------------
// K) KIZILDENİZ — md.44, Zeyla'nın yanlış maddeye bağlanması
// ---------------------------------------------------------------------------

{ taraflar: ["osmanli"], kimlik:"m-016279","toprak":true,  onem:3, dunya:1, bolge_onem:3, puan_s:"v2", kapsam:"ic", t:"1884-01-01", k:"kayip", etiket:["toprak-kayip","diplomasi","konu-askeri","konu-diplomasi"],
  b:"Zeyla ve Somali sahilinin İngiliz idaresine geçişi",
  gun:"1884", yer:"Zeyla, Berbera, Bulhar, Somali sahili", kisiler:"Hidiv Tevfik, Aden siyasî mukimi",
  d:"Mehdî ayaklanması Mısır'ın Sudan ve Kızıldeniz garnizonlarını çökertince Kahire, Habeş kıyısındaki uzak karakollarını boşaltmak zorunda kaldı. Aden'deki İngiliz idaresi 1884'te Zeyla ve Berbera'ya asker çıkardı; 1884-1886 arasında Somali kabile reisleriyle himaye antlaşmaları imzalanarak İngiliz Somalilandı kuruldu. 1559'dan beri Habeş eyaletine bağlı olan Zeyla böylece elden çıktı.", ic_not_d:"Denetim bu kırılmayı aynı güne düşen 'Reji İdaresi' maddesiyle eşleştiriyordu; bu madde o eşleşmeyi düzeltir. Günü doğrulanamadığı için yıl hassasiyetinde yazılmıştır.",
  kaynak:"aden", ic_not_osmanli3112:"TEK KAYNAK, d değişti; dayanak: madde sırası 2455 kaynak: Hertslet c.I No.93 (bu oturumda okunmadı)", duygu:["😔"], yer_id:"Zeyla", odak_yer:["Zeyla","Bulhar"] },

// ---------------------------------------------------------------------------
// L) TUNUS — md.51, işgalin ikinci adımı
// ---------------------------------------------------------------------------
// ⚠️ md.51'in asıl talebi mevcut "1881-05-12 Tunus'un işgali ve Düyûn-ı
// Umûmiyye" maddesinin AYRILMASIDIR. İki olayın birbiriyle ilgisi yok:
// Düyûn-ı Umûmiyye 20 Aralık 1881 Muharrem Kararnâmesi'yle kuruldu ve TDV'nin
// `duyun-i-umumiyye` maddesi Tunus'tan hiç söz etmiyor. Zaten doğru tarihli
// ayrı bir madde de var (1881-12-20). Birleşik maddenin düzeltilmesi merkez
// oturumda; bu madde işgalin tamamlanışını ekler.

{ taraflar:["osmanli", "tunus-beyligi-fransiz"], kimlik:"m-016268", toprak:true, onem:4, dunya:1, bolge_onem:3, puan_s:"v2", tur:"antlasma", kapsam:"ic", t:"1883-06-08", k:"kayip", etiket:["antlasma", "diplomasi", "konu-askeri", "konu-diplomasi"], b:"Mersâ (La Marsa) Sözleşmesi — Tunus himayesinin tamamlanması", gun:"8 Haziran 1883", yer:"Mersâ (La Marsa), Tunus", kisiler:"Ali Bey, Paul Cambon", d:"12 Mayıs 1881 tarihli Bardo (Kasrüssaîd) Antlaşması Tunus'un dış işlerini Fransa'ya bırakmış ama iç idareyi beye bırakmıştı; iki yıl sonra 8 Haziran 1883'te imzalanan Mersâ Sözleşmesi malî ve idarî reformları da Fransız denetimine verdi ve himayeyi tamamladı. Osmanlı Devleti Tunus üzerindeki hükümranlık iddiasını sürdürdü ve işgali hiçbir zaman tanımadı, ama fiilî bir karşı adım atamadı. Böylece 1574'ten beri Osmanlı ocaklığı olan Tunus resmen Fransız himayesine girdi.", kaynak:"tunus · La Marsa Sözleşmesi tarihi (8 Haziran 1883) çok kaynaklı tutarlı", duygu:["😔"], yer_id:"Tunus", odak_yer:["Tunus"], ic_not_ikiz:"İKİZ6-0101: aynı olayı anlatan maddeler birleştirildi. «La Marsa Sözleşmesi ile Tunus Beyi'nin iç işler yetkisi daha da kısıtlandı; Fransız himayesi fiilen doğrudan yönetime dönüştü.» (m-028191, devletler.js, 1883-06-08) kaynak sayılmayan atıf: Encyclopaedia Britannica 'Treaty of Bardo' ilişkili anlatım (arama özetinden; metin doğrudan görülmedi) notu: [01.01.2027: kaynak alanından taşınan çalışma notu] Encyclopaedia Britannica 'Treaty of Bardo' ilişkili anlatım — WebSearch özetinden (403); La Marsa Sözleşmesi tarihi (8 Haziran 1883) çok kaynaklı tutarlı" },

// ---------------------------------------------------------------------------
// N) NAPOLYON'UN MISIR İŞGALİ — md.6
// ---------------------------------------------------------------------------
// Kullanıcı: "Napolyon'un Mısır işgali haritada görünmüyor." Doğru — veride
// 1798-1801 arası HİÇBİR İZ yok; Kahire 1517'den 1805'e kesintisiz `d:`.
// Bu bir İŞGAL, yani `isg:` örtüsü sınıfı: Osmanlı hükümranlığı hukuken sürdü,
// Fransa üç yıl fiilen orada oldu. Örtü önerisi OTURUM-14-DUZELTMELER.md §16.
//
// ⚠️ Oturum 2'nin D-4 kuralı gereği örtünün BAŞI ve SONU maddeli olmak zorunda;
// aşağıdaki 1798-07-01 ve 1801-09-02 maddeleri tam onun için yazıldı.
//
// 🔴 İKİ MADDE YAZILDI, SONRA SİLİNDİ — mükerrer denetimi yakaladı:
//   1798-07-01 "Napolyon'un Mısır'a çıkarması"  ×  olaylar.js    1798-07     (oran 0.60)
//   1801-09-02 "Fransızların Mısır'dan tahliyesi" × olaylar_ek5.js 1801-10-09 (oran 0.60)
// Napolyon devri kronolojide ZATEN vardı (olaylar.js 1798-07 · ek5'te
// 1798-09-03 savaş ilânı · 1799-05-20 Akkâ Savunması · 1801-10-09 tahliye);
// eksik olan HARİTA tarafıydı, kronoloji değil. Yazmadan önce 1798-1801
// aralığını taramamıştım — 1830-1914'ü taramıştım. Aynı hatanın (Fizan) ikinci
// tekrarı: DOSYA ayrı, TARİH UZAYI ORTAK.
// Örtünün iki ucu zaten maddeli olduğu için D-4 kendiliğinden sağlanıyor:
//   başı 1798-07 (+0 gün) · sonu 1801-10-09 (+0 gün)
//
// KALAN İKİ MADDE gerçekten eksikti ve mükerrer değil:
//   1798-07-21 Piramitler — Kahire'nin düşüşü hiçbir yerde yoktu
//   1799-03-18 Akkâ kuşatmasının BAŞLAMASI — ek5'teki 1799-05-20 kuşatmanın
//              PÜSKÜRTÜLMESİ, ayrı olay (63 gün arayla, denetim ayırt etti)
//
// 🔴 KAYNAK DURUMU AÇIKÇA: TDV'nin `kahire` maddesi yalnızca "1798" yılını
// veriyor, gün vermiyor; `aris` maddesi 18 Şubat 1799 (Arîş'in işgali),
// 17 Kasım 1799 (Osmanlıların geri alışı) ve 24 Ocak 1800 (Arîş Antlaşması)
// veriyor ama tahliyeyi "aynı yıl" diye geçiyor — bu tarihen eksiktir, Arîş
// Antlaşması İngiltere'ce reddedildi ve Fransızlar 1801'e kadar kaldı.
// Yalnız Akkâ kuşatmasının günü TDV'de kesin: 18 Mart 1799 (`akka`).
// Piramitler'in günü standart kayıttan alındı ve maddede işaretlendi.

{ taraflar: ["osmanli"], kimlik:"m-014346","toprak":true,  onem:5, dunya:3, bolge_onem:5, puan_s:"v2", tur:"savas", kapsam:"ic", t:"1798-07-21", k:"kayip", etiket:["toprak-kayip","savas","konu-askeri"],
  b:"Piramitler Muharebesi ve Kahire'nin Fransızlarca alınması",
  gun:"21 Temmuz 1798 (gün standart kayıttan)", yer:"Îmbâbe, Giza, Kahire", kisiler:"Napolyon Bonapart, Murad Bey, İbrâhim Bey",
  d:"Napolyon İskenderiye'den Nil boyunca güneye yürüdü ve 21 Temmuz 1798'de Giza karşısındaki Îmbâbe'de Murad Bey'in Kölemen süvarisini karşıladı. Kare düzenindeki Fransız piyadesi süvari hücumlarını kırdı; Kölemen ordusu dağıldı ve Kahire iki gün sonra direnişsiz teslim oldu. Murad Bey Yukarı Mısır'a, İbrâhim Bey Suriye'ye çekildi. Fransızlar Kahire'de bir dîvân kurup idareyi ulemâ eliyle yürütmeye çalıştılar; 1798 Ekiminde ve 1800 Martında iki büyük Kahire ayaklanması çıktı.",
  kaynak:"kahire", duygu:["😔"], yer_id:"Kahire" },

{ taraflar: ["osmanli"], kimlik:"m-014373","toprak":false,  onem:4, dunya:3, bolge_onem:4, puan_s:"v2", kapsam:"ic", t:"1799-03-18", k:"kayip", etiket:["savas","konu-askeri"],
  b:"Napolyon'un Akkâ kuşatması — Suriye seferinin durdurulması",
  gun:"18 Mart 1799", yer:"Akkâ (Acre), Filistin sahili", kisiler:"Napolyon Bonapart, Cezzâr Ahmed Paşa, Sidney Smith",
  d:"Osmanlı'nın Mısır'ı geri almak için hazırladığı kuvvetleri dağıtmak isteyen Napolyon 1799 başında Suriye'ye yürüdü; Arîş'i 18 Şubatta, Yafa'yı martta aldı ve 18 Mart 1799'da Akkâ'yı kuşattı. Cezzâr Ahmed Paşa'nın savunması ve İngiliz amirali Sidney Smith'in denizden desteği kuşatmayı iki ay boyunca kırdı; kuşatma topları denizde ele geçirildiği için surlar aşılamadı. Napolyon mayısta çekildi ve bu yenilgi Fransız işgalinin en uç noktası oldu.", ic_not_d:"Bu tarih atlasta toprak değiştirmez — işgalin sınırını gösterdiği için yazılmıştır.",
  kaynak:"akka", duygu:["😔"], yer_id:"Akkâ" },

// ---------------------------------------------------------------------------
// M) ALÂİYE — Afrika DIŞI, tek istisna
// ---------------------------------------------------------------------------
// ⚠️ Bu madde Anadolu'ya ait; bu dosya Afrika içindir. Petek kilidi sırasında
// merkez oturumun açık bıraktığı Alâiye sorusuna bakıldı ve cevap bir kırılma
// düzeltmesi gerektirdi. Elimdeki tek kronoloji dosyası burası olduğu için
// buraya yazıldı — başka dosyaya taşınması gerekiyorsa taşınabilir.
//
// SORU: Alâiye ayrı bir beylik mi, Karamanoğulları'nın kolu mu?
// CEVAP: ikisi de değil — ÖNCE kol, SONRA Memlük toprağı.
// TDV `alaiye-beyligi` (<title> ✓ CANLI) birebir: "Karaman b. Savcı Bey
// tarafından 1427 yılında 5000 altın karşılığında Memlük Sultanı Barsbay'a
// satıldı." Yani beyliğin son 44 yılı Karamanlı değil MEMLÜK'tür.
//
// Veride bugün `alaiye` dönemi 1471'e kadar sürüyor; 1427'de bitmeli ve araya
// `memluk` girmeli (OTURUM-14-DUZELTMELER.md §14). Bu madde o kırılmayı açar.
//
// ⚠️ 1427-01-01'de ZATEN İKİ MADDE VAR (Tâceddinoğulları'nın ilhakı ·
// Belgrad'ın Macaristan'a bırakılması). Değişmez 2 onlarla +0 gün geçerdi ama
// Alâiye'nin satılışı Niksar'ın ilhakı maddesinin altında belirirdi — §11'deki
// yanlış-eşleşme sınıfı. Mükerrer denetimi bu üçünü ayırt ediyor (ortak kişi ve
// ortak kök yok); yine de uygulamadan önce kontrol edilmeli.

{ kimlik:"m-009428", toprak:true, onem:3, dunya:1, bolge_onem:3, puan_s:"v2", kapsam:"dis", bolge:3, t:"1427-01-01", k:"kayip", etiket:["toprak-kayip", "diplomasi", "konu-askeri", "konu-diplomasi"], b:"Alâiye'nin Memlük Sultanı Barsbay'a satılması", gun:"1427", yer:"Alâiye (Alanya), İçel sahili", yer_id:"Alanya", kisiler:"Karaman b. Savcı Bey, Memlük Sultanı Barsbay", d:"1293'te Karamanoğlu Mecdüddin Mahmud Bey'in ele geçirdiği Alâiye, Karamanoğulları'nın bir kolu tarafından yönetilen ayrı bir beylik hâline gelmişti; İbn Battûta 1333'te idarenin Karamanoğlu Yûsuf Bey'de olduğunu kaydeder. Karaman b. Savcı Bey 1427'de şehri beş bin altın karşılığında Memlük Sultanı Barsbay'a sattı ve Alâiye Memlük idaresine girdi. Akdeniz'in bu kilit limanı böylece Osmanlı'nın güneye açılan yolunda Memlük elinde bir engel oldu; 1471'de Gedik Ahmed Paşa kuşatınca son bey Kılıcarslan şehri teslim etti.", ic_not_d:"Günü doğrulanamadığı için yıl hassasiyetinde yazılmıştır.", kaynak:"alaiye-beyligi", duygu:["😔"], taraflar:["osmanli", "alaiye", "memluk", "karaman"], odak_yer:["Alanya"], ic_not_ikiz:"İKİZ5-0101: aynı olayı anlatan maddeler birleştirildi. «Karamanoğulları, Alâiye'yi 5000 altına Memlûk sultanına sattı» (m-024442, devletler.js, 1427-01-01)" },

];
