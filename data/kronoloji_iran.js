// -*- coding: utf-8 -*-
// KRONOLOJI_IRAN — İran'ın kendi tarihyazımının ölçüsüyle BİRLEŞİK kronoloji
// ---------------------------------------------------------------------------
// Koordinatör kararı (M-0876 sonrası brifing): `data/devletler.js`te İran
// ayrı künyelerde duruyor (ilhanli · celayirli · timurlu · karakoyunlu ·
// akkoyunlu · safevi · afsar · zend · kacar) ama kullanıcı "İran'ı seçip
// kronolojisini göreyim" dediğinde sekiz ayrı künye seçmek istemeyecek.
// ⇒ TEK dosyada 1281-1923 birleşik kronoloji; HER maddede hangi hânedan
// olduğu `d:` metninin İÇİNDE açıkça belirtilir (⚠️ ayrı bir `hanedan:`
// alanı YOK — brifingde istenmedi, gerekirse sonradan eklenir).
//
// ŞEMA (tahta M-0873, kesin hâl — Rusya dosyasıyla BİREBİR aynı):
//   { t, b, tur, onem:1-5 (BU dosyanın devleti — İran — için ağırlık),
//     dunya:1-5 (OLAYIN kendisine ait, HER dosyada AYNI olmalı),
//     kapsam:"ic"|"dis", etiket:[...], d:"...", kaynak:"..." }
// İkisi de iyilik/kötülük skalası DEĞİL — soru "tarihin akışını ne kadar
// değiştirdi?". `dunya:5` yalnız M-0873'ün kendi örnek kümesiyle (1453 ·
// 1492 · 1648 Vestfalya · 1683 Viyana · 1789 · 1815 · 1914) aynı düzeydeki
// olaylara verildi — Çaldıran gibi İran için `onem:5` olan bir yenilgi bile
// `dunya` ekseninde bölgesel kalabilir (M-0873'ün kendi örneği tam bu).
//
// TAKVİM: İran'da güneş yılı (Celâlî/Hicrî Şemsî) takvimi kullanılıyordu;
// bu dosyadaki `t:` alanları GREGORYEN'e çevrilmiş standart akademik
// tarihlerdir. Gün bilinmiyorsa YYYY-01-01.
//
// KAYNAK DİSİPLİNİ (CLAUDE.md §4):
//   Bu projede DAHA ÖNCE doğrulanmış ve data/olaylar*.js + data/savaslar.js +
//   data/devletler.js içinde kaynak: olarak KULLANILAN sluglar tekrar
//   sınanmadan alındı ("zaten doğrulanmış slug kümesi güvenlidir"):
//     amasya-antlasmasi · azerbaycan · caldiran-savasi · ferhad-pasa-antlasmasi
//     (⚠️ TDV'de MÜSTAKİL maddesi yok, hükümleri "luristan" maddesinden
//     toplanıyor — CLAUDE.md §4'te zaten belgeli) · kacarlar ·
//     kasrisirin-antlasmasi (14 Eyl 2026 düzeltildi; kasr-i-sirin-antlasmasi 302 ÖLÜ) · luristan · nadir-sah--iran · safeviler ·
//     sirvan · tebriz · akkoyunlular · celayirliler · ilhanlilar ·
//     karakoyunlular · mesrutiyet · timur · turkmenler.
//   Bu turda AYRICA sınandı (HTTP + içerik OKUNDU, 2026-08-20) ve BULGU:
//     gulistan-antlasmasi · turkmencay-antlasmasi → HTTP 200 ama İKİSİ DE
//     ARAMA SAYFASI (madde değil) — CLAUDE.md §4③ tuzağının yeni örneği.
//     Türkmençay'ın arama parçacığından doğrulanan tek gerçek: "10 Şubat
//     1828 ... İran, Erivan ve Nahcıvan'ı kaybetti" (azerbaycan/revan
//     maddelerinden derleniyor). Bu iki antlaşma TDV'nin zaten doğrulanmış
//     `azerbaycan` maddesi + akademik referansla kaynaklandı, TEK BAŞINA
//     slug UYDURULMADI.
//   TDV'nin KAPSAMADIĞI/tanecikli kapsamadığı iç Safevî-Kaçar tarihi için
//   standart akademik referans (CLAUDE.md §4, brifingin de KABUL ettiği):
//     Encyclopaedia Iranica (Columbia University, ed. Ehsan Yarshater) —
//       bu dosyanın omurga kaynağı, İran tarihi için standart akademik
//       ansiklopedi.
//     The Cambridge History of Iran, c.6 (Timurid-Safavid) ve c.7 (Qajar) —
//       standart ders kitabı serisi.
//   İkisi de kitap/ansiklopedi, tek tek URL doğrulanmadı (CLAUDE.md §4
//   "üniversite yayını" kategorisi, slug sınavı gerekmiyor). Hiçbir olgu
//   tartışmalı değildi, "bulunamadı" hiç kullanılmadı.
// ---------------------------------------------------------------------------
window.KRONOLOJI_IRAN = [

// === A) İLHANLI SONRASI FETRET VE TİMURLULAR (1281-1447) ====================
{ kimlik:"m-007812","toprak":false,  t:"1295-06-19", b:"Gazan Han İslâm'ı kabul etti", ic_not_ham_gun:"19 Haziran 1295 (TDV `gazan-han`: Lâr vadisinde müslüman oldu)", gun:"19 Haziran 1295", tur:"din", onem:4, dunya:2, kapsam:"ic",
  etiket:["din","siyaset","konu-siyasi","konu-din"],
  d:"[İlhanlı] Gazan Han'ın tahta çıkışıyla birlikte İslâm'ı resmen kabul etmesi, Moğol İlhanlı hânedanının İran'da kalıcı biçimde İslâmlaşmasının ve Fars-İslâm bürokratik geleneğine (Reşîdüddin'in vezirliği) yeniden dönüşün başlangıcı sayılır.",
  kaynak:"ilhanlilar (TDV, doğrulanmış — data/olaylar*.js kullanıyor) · gazan-han (TDV: \"Elburz'da Lâr vadisinde müslüman oldu ve Mahmud adını aldı (19 Haziran 1295)\")", yer_id:"Tebriz" },
{ kimlik:"m-008243","toprak":true,  t:"1335-11-30", b:"Ebû Said'in ölümü — İlhanlı Devleti'nin fiilen dağılması", ic_not_ham_gun:"13 Rebîülâhir 736 / 30 Kasım 1335 (TDV `ebu-said-bahadir-han`)", gun:"13 Rebîülâhir 736 / 30 Kasım 1335", tur:"kayip", onem:4, dunya:2, kapsam:"ic",
  etiket:["siyaset","kayip","konu-askeri","konu-siyasi","konu-kisiler"],
  d:"[İlhanlı] Son güçlü İlhanlı hükümdarı Ebû Said'in vâris bırakmadan ölümüyle merkezî otorite çöktü; İran toprakları Celâyirliler, Çobanîler, Muzafferîler, Kertler ve Serbedarîler gibi yerel hânedanlar arasında parçalandı. Rus tarihyazımındaki 1598 Godunov krizine benzer biçimde, İran tarihyazımında bu, bir buçuk yüzyıl sürecek \"fetret\" döneminin başlangıç tarihidir.",
  kaynak:"ilhanlilar (TDV, doğrulanmış); Encyclopaedia Iranica · ebu-said-bahadir-han (TDV: \"13 Rebîülâhir 736'da (30 Kasım 1335) Karabağ'da öldü\")", yer_kon:[39.99,46.92] },
{ kimlik:"m-008270", t:"1337-09-09", b:"Serbedârî hareketinin kuruluşu (Sebzevar)", tur:"kurulus", onem:2, dunya:1, kapsam:"ic",
  etiket:["siyaset","isyan","konu-siyasi","konu-isyan"],
  d:"[Serbedârîler] Horasan'da Moğol sonrası vergi baskısına karşı başlayan yerel bir hareket, Sebzevar merkezli bağımsız bir beylik kurdu; İran tarihyazımında fetret döneminin tipik küçük hânedanlarından biri olarak, ama aynı zamanda dinî-halkçı bir hareket olarak anılır.",
  kaynak:"Encyclopaedia Iranica, madde: SARBADARIDS", yer_kon:[36.213,57.6819] },
{ kimlik:"m-008774","toprak":false,  t:"1381-01-01", b:"Timur'un İran seferleri başladı", gun:"1381", ic_not_gun:"1381 — yıl hassasiyeti · TDV `timur`, `ilhanlilar`, `safeviler`, `kacarlar` … gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"sefer", onem:4, dunya:3, kapsam:"dis",
  etiket:["askeri","sefer","konu-askeri"],
  d:"[Timurlu] Orta Asya'dan yükselen Timur (Aksak Timur), on yıl içinde bütün fetret dönemi hânedanlarını (Muzafferî, Celâyirli, Kertler) birer birer yıkarak İran'ı yeniden tek bir hâkimiyet altında birleştirdi; İsfahan'ın 1387'deki katliamı bu seferlerin en acımasız hâdisesiydi. İran tarihyazımında bu, bir buçuk asırlık parçalanmanın kesin sonu sayılır.",
  kaynak:"timur (TDV, doğrulanmış — data/olaylar*.js kullanıyor)", kapsam_genis:true, odak_yer:["Herat","Isfahan"],
  ic_not:"odak_yer YALNIZ kamera içindir: seferin iki uç şehri (Herat: Kert hânedanının sonu, atlasta Timurlu 1381-04-01 — TDV herat; İsfahan: 1387 katliamı, aşağıdaki madde). Künye 'iran' (1925-) olduğu için 1381'de gövdesi yoktur; kutu bu sefer çerçevesini gösterir.",
},
{ kimlik:"m-009173","toprak":false,  t:"1405-02-18", b:"Timur öldü", tur:"hukumdar", onem:3, dunya:2, kapsam:"ic", yer:"Muş",
  etiket:["siyaset","konu-siyasi","konu-kisiler","konu-hanedan"],
  d:"[Timurlu] Timur'un Çin seferi yolunda ölümü, İmparatorluğunun oğulları ve torunları arasında paylaşılmasına yol açtı; İran'ın büyük bölümü sonunda oğlu Şahruh'un elinde birleşti, başşehir Herat'a taşındı. Aynı tarihte elden çıkan yerleşim: Muş.",
  kaynak:"timur (TDV, doğrulanmış)", ic_not_d:"LAB19-2S-P2: TDV timur (bu oturumda okundu): «17 Şâban 807'de (18 Şubat 1405) öldü» (Otrar). TDV mus Muş'un Timur'dan Karakoyunlu'ya dönüş gününü vermez; atlas kaydı dönüşü hükümdarın ölümüne bağlamıştır → BEYANLI YAKLAŞIKLIK.", yer_kon:[42.85,68.3167] },
{ kimlik:"m-009212","toprak":false,  t:"1409-01-01", b:"Şahruh Herat'ı başşehir yaptı — Timurlu \"altın çağı\"", gun:"1409", ic_not_gun:"1409 — yıl hassasiyeti · TDV `timur`, `ilhanlilar`, `safeviler`, `kacarlar` … gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"kurulus", onem:3, dunya:1, kapsam:"ic",
  etiket:["kultur","siyaset","konu-siyasi","konu-kultur"],
  d:"[Timurlu] Timur'un oğlu Şahruh'un 40 yıllık saltanatı, Herat'ı minyatür sanatı, mimari ve İran-Türk edebî geleneğinin merkezi hâline getirdi; bu dönem İran-Orta Asya kültür tarihinde bir \"rönesans\" olarak anılır.",
  kaynak:"Encyclopaedia Iranica, madde: SHAHRUKH", yer_id:"Herat" },
{ kimlik:"m-009642","toprak":true,  t:"1447-03-12", b:"Şahruh'un ölümü — Timurlu toprakları parçalandı", ic_not_gun:"ÇELİŞKİ-1113 TIMURLU: TDV «Timurlular» Şâhruh'un ölümü 12 Mart 1447 (Rey yakınında); eski atlas günü 13 Mart kaynaksızdı (kronoloji_karakoyunlu.js 1447-03-12 ile de tutarsızdı) → TDV günü; ikinci akademik kaynak OKUNMADI", tur:"kayip", onem:3, dunya:1, kapsam:"ic",
  etiket:["siyaset","konu-askeri","konu-siyasi","konu-kisiler"],
  d:"[Timurlu] Şahruh'un ölümüyle Timurlu birliği çöktü; İran'ın batısı giderek Türkmen boy konfederasyonları olan Karakoyunlu ve ardından Akkoyunlu'nun eline geçerken Timurlular Horasan-Mâverâünnehir'e sıkıştı.",
  kaynak:"Encyclopaedia Iranica, madde: TIMURIDS", yer_kon:[35.5931,51.4342], ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [teyit]: çift teyit: Encyclopaedia Iranica + Barthold (Ulugh-Beg); konvansiyon: 1582 öncesi kaynak günü olduğu gibi (12 Mart 1447 Pazar = 25 Zilhicce 850); sayfa numarası djvu metninde sayfa sonu işaretinden okundu (144-145 arası), kesin sayfa için basılı nüsha gerekir. [k2: V. V. Barthold, Four Studies II: Ulugh-Beg (Brill 1958), Şahruh'un ölümü anlatısı s. 144-145 («died on Sunday 12 March»; dn. 5: «25 Dhul-hijja 850», Abd al-Razzaq f. 271b) ve Appendix B («Death of Shahrukh (12 March)») — https://archive.org/details/barthold-1963-four-studies-history-central-asia-v-2]" },

// === B) KARAKOYUNLU / AKKOYUNLU (1375-1501) ==================================
{ kimlik:"m-008712","toprak":true,  t:"1375-01-01", b:"Karakoyunlu Konfederasyonu'nun kuruluşu", gun:"1375", ic_not_gun:"1375 — yıl hassasiyeti · TDV `karakoyunlular`, `ilhanlilar`, `safeviler`, `kacarlar` … gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"kurulus", onem:3, dunya:1, kapsam:"ic",
  etiket:["kurulus","siyaset","konu-siyasi"],
  d:"[Karakoyunlu] Doğu Anadolu ve Azerbaycan'da göçebe Türkmen boylarının oluşturduğu Karakoyunlu Konfederasyonu, merkezi Tebriz olacak bir devlete dönüştü; 15. yüzyılın ilk yarısında Timurlulara karşı bağımsızlığını korudu.",
  kaynak:"karakoyunlular (TDV, doğrulanmış — data/olaylar*.js kullanıyor)", yer_id:"Eski Van (Tuşpa)" },
{ kimlik:"m-009903","toprak":true,  t:"1467-11-10", b:"Akkoyunlu, Karakoyunlu'yu yendi — Uzun Hasan'ın yükselişi", ic_not_ham_gun:"12 Rebîülâhir 872 / 10 Kasım 1467 (TDV `karakoyunlular`, `uzun-hasan`, `cihan-sah` — Bingöl-Kiğı arası Sancak mevkii baskını; d'deki \"Çapakçur\" aynı olay)", gun:"12 Rebîülâhir 872 / 10 Kasım 1467", tur:"savas", onem:4, dunya:2, kapsam:"ic",
  etiket:["askeri","siyaset","konu-askeri","konu-siyasi"],
  d:"[Akkoyunlu] Uzun Hasan önderliğindeki Akkoyunlu Konfederasyonu, rakip Karakoyunlu'yu Çapakçur Muharebesi'nde yenip Azerbaycan ve batı İran'ı ele geçirdi; Uzun Hasan'ın kısa süren geniş imparatorluğu, bir sonraki yüzyılda Safevî devletinin doğacağı siyasi-coğrafi zemini hazırladı.",
  kaynak:"akkoyunlular (TDV, doğrulanmış — data/olaylar*.js kullanıyor) · karakoyunlular (TDV: Cihan Şah \"kaçarken öldürüldü (12 Rebîülâhir 872 / 10 Kasım 1467)\")", yer_kon:[38.8861,40.5017] },
{ kimlik:"m-010043", t:"1478-01-06", b:"Uzun Hasan öldü, Akkoyunlu parçalanmaya başladı", tur:"hukumdar", onem:2, dunya:1, kapsam:"ic",
  etiket:["siyaset","konu-siyasi","konu-kisiler","konu-hanedan"],
  d:"[Akkoyunlu] Uzun Hasan'ın ölümüyle oğulları arasında taht kavgaları başladı; bu iç çekişmeler 15. yüzyılın son çeyreğinde Akkoyunlu gücünü zayıflatarak Safevî tarikatının Erdebil'den yükselişine zemin hazırladı.",
  kaynak:"Encyclopaedia Iranica, madde: AQ QOYUNLU", yer_id:"Tebriz" },

// === C) SAFEVÎ KURULUŞU VE YÜKSELİŞİ — ŞAH İSMAİL (1501-1524) ===============
{ kimlik:"m-010372","toprak":false,  t:"1501-01-01", b:"On İki İmam Şiîliği resmî mezhep ilan edildi", gun:"1501 (yıl; gün kaynakta yok)", ic_not_gun:"17.12 P6: eski 1502-01-01 → 1501-01-01. Yıl 1501: TDV `safeviler` (D-IRAN-1213-3 okuması, Tebriz'e giriş akışı) + A. D. Tanrıverdi, ÇÜSBED 2023 (DOI 10.35379/cusosbil.1255563; Mitchell 2021 s.79-85 dayanağıyla: tahta çıkışın hemen ardından). Gün yok; 07-01 Tebriz'e giriş alt sınırıdır (beyanlı; m-010367 ile aynı).", tur:"din", onem:4, dunya:3, kapsam:"ic",
  etiket:["din","siyaset","konu-siyasi","konu-din"],
  d:"[Safevî] Şah İsmail, o güne dek çoğunlukla Sünni olan İran nüfusunu zorla ve kademeli olarak Şiîleştirme siyaseti başlattı; İran'ı çevresindeki Sünni Osmanlı ve Özbek devletlerinden dinî olarak ayıran bu karar, modern İran'ın mezhebî kimliğinin doğrudan kaynağıdır.",
  kaynak:"safeviler (TDV, doğrulanmış)", yer_id:"Tebriz" },
{ kimlik:"m-010443","toprak":true,  t:"1507-01-01", b:"Diyarbakır ve Bağdat'ın fethi", gun:"1507", ic_not_gun:"1507 — yıl hassasiyeti · TDV `safeviler`, `ilhanlilar`, `kacarlar`, `zendler` … gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"toprak-kazanc", onem:3, dunya:2, kapsam:"dis",
  etiket:["askeri","toprak","konu-askeri"],
  d:"[Safevî] Şah İsmail'in orduları batıya ilerleyerek Diyarbakır bölgesini ve 1508'de Bağdat'ı ele geçirdi; Safevî sınırları böylece Mezopotamya'ya kadar genişledi — bu genişleme bir sonraki on yılda Osmanlı ile doğrudan çatışmayı kaçınılmaz kıldı.",
  kaynak:"safeviler (TDV, doğrulanmış)", yer_id:"Diyarbakır" },
{ kimlik:"m-010505","toprak":true,  t:"1510-12-02", b:"Şeybânî Han'ın yenilgisi — Horasan Safevî'ye geçti", tur:"savas", onem:3, dunya:2, kapsam:"dis",
  etiket:["askeri","toprak","konu-askeri"],
  d:"[Safevî] Şah İsmail, Özbek hükümdarı Şeybânî Han'ı Merv yakınında yenip öldürdü; Horasan ve Herat Safevî topraklarına katıldı. Bu zafer, İsmail'in yenilmezlik efsanesinin zirvesiydi — dört yıl sonra Çaldıran'da kırılacaktı.",
  kaynak:"Encyclopaedia Iranica, madde: ESMĀʿĪL I ṢAFAVĪ", yer_id:"Merv (Mari)" },
{ kimlik:"m-010787","toprak":false,  t:"1524-05-23", b:"Şah İsmail öldü, I. Tahmasb tahta çıktı", tur:"hukumdar", onem:3, dunya:1, kapsam:"ic",
  etiket:["siyaset","taht","konu-siyasi","konu-kisiler","konu-hanedan"],
  d:"[Safevî] Çaldıran'ın ardından içine kapanan Şah İsmail'in ölümüyle on yaşındaki oğlu Tahmasb tahta çıktı; ilk on yılı Kızılbaş boy liderleri arasındaki naiplik kavgalarıyla geçti, ama 54 yıllık saltanatı Safevî devletinin en uzun sürenlerinden biri oldu.",
  kaynak:"safeviler (TDV, doğrulanmış)", yer_id:"Tebriz" },

// === D) I. TAHMASB VE OSMANLI SAVAŞLARI (1524-1576) ==========================
{ kimlik:"m-010925","toprak":false,  t:"1534-01-01", b:"Osmanlı-Safevî Savaşı başladı (1555'e dek)", gun:"1534", ic_not_gun:"1534 — yıl hassasiyeti · TDV `amasya-antlasmasi`, `safeviler`, `ilhanlilar`, `kacarlar` … gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"savas", onem:4, dunya:3, kapsam:"dis",
  etiket:["askeri","savas","konu-askeri"],
  d:"[Safevî] Kanûnî Sultan Süleyman'ın Irakeyn Seferi'yle başlayan uzun savaş, Bağdat'ın Osmanlı'ya geçmesi (1534) ve yirmi yılı aşan aralıklı çatışmalarla sürdü; Amasya Antlaşması'yla (1555) sona erdi.",
  kaynak:"amasya-antlasmasi (TDV, doğrulanmış — data/olaylar*.js kullanıyor)", yer_id:"Bağdat" },
{ kimlik:"m-011146","toprak":false,  t:"1548-01-01", b:"Başkent Tebriz'den Kazvin'e taşındı", gun:"1548", ic_not_gun:"1548 — yıl hassasiyeti · TDV `safeviler`, `ilhanlilar`, `kacarlar`, `zendler` … gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"idari", onem:3, dunya:1, kapsam:"ic",
  etiket:["idari","siyaset","konu-siyasi","konu-idari"],
  d:"[Safevî] Osmanlı seferlerine sürekli maruz kalan Tebriz'in güvensizliği yüzünden I. Tahmasb, başkenti daha içeride, savunması kolay Kazvin'e taşıdı; bu, sınır bölgesindeki askerî baskının doğrudan idari sonucuydu.",
  kaynak:"Encyclopaedia Iranica, madde: ṬAHMĀSP I", yer_id:"Kazvin" },
{ kimlik:"m-011280","toprak":true,  t:"1555-05-29", b:"Amasya Antlaşması — ilk Osmanlı-Safevî barışı", tur:"antlasma", onem:4, dunya:3, kapsam:"dis",
  etiket:["antlasma","toprak","konu-askeri","konu-diplomasi"],
  d:"[Safevî] Osmanlı ile Safevî arasında imzalanan ilk resmî barış antlaşması, Bağdat ve Irak-ı Arab'ın Osmanlı'da, Tebriz'in Safevî'de kalmasını öngördü; sınır kabaca bugünkü Türkiye-İran-Irak sınırının atası sayılır ve 23 yıllık bir barış dönemi açtı.",
  kaynak:"amasya-antlasmasi (TDV, doğrulanmış)", yer_id:"Amasya" },
{ kimlik:"m-011610","toprak":false,  t:"1576-05-14", b:"I. Tahmasb öldü — veraset krizi başladı", tur:"hukumdar", onem:3, dunya:1, kapsam:"ic",
  etiket:["siyaset","konu-siyasi","konu-kisiler","konu-hanedan"],
  d:"[Safevî] I. Tahmasb'ın ölümüyle oğulları arasında kanlı bir taht kavgası patlak verdi; on yıl süren bu istikrarsızlık (İsmail II ve Muhammed Hüdâbende dönemleri) Kızılbaş iç çekişmelerini derinleştirdi ve Osmanlı'ya yeni bir savaş fırsatı doğurdu.",
  kaynak:"Encyclopaedia Iranica, madde: ṬAHMĀSP I", yer_id:"Kazvin" },

// === E) FETRET VE ŞAH ABBAS DÖNEMİ (1578-1629) ================================
{ kimlik:"m-011632","toprak":false,  odak_yer:["Tiflis","Şamahı","Erzurum"], t:"1578-01-01", b:"Osmanlı-Safevî Savaşı başladı (1590'a dek)", gun:"1578", ic_not_gun:"1578 — yıl hassasiyeti · TDV `safeviler`, `ilhanlilar`, `kacarlar`, `zendler` … gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"savas", onem:4, dunya:3, kapsam:"dis",
  etiket:["askeri","savas","konu-askeri"],
  d:"[Safevî] Safevî'deki veraset krizinden yararlanan III. Murad, Kafkasya ve Azerbaycan'a sefer düzenledi; on iki yıl süren savaş Safevî için ağır toprak kayıplarıyla, Ferhad Paşa Antlaşması'yla sonuçlandı.",
  kaynak:"ferhad-pasa-antlasmasi (TDV — MÜSTAKİL MADDESİ YOK, hükümleri luristan maddesinden derlendi)", kapsam_genis:true },
{ kimlik:"m-011803","odak_yer":["Tebriz","Tiflis"],"toprak":true,  t:"1590-03-21", b:"Ferhad Paşa (İstanbul) Antlaşması — büyük toprak kaybı", gun:"998 (1590)", tur:"toprak-kayip", onem:4, dunya:3, kapsam:"dis",
  etiket:["antlasma","kayip","konu-askeri","konu-diplomasi"],
  d:"[Safevî] Şah Muhammed Hüdâbende'nin oğlu I. Abbas, iç kargaşayı bastırmak için Osmanlı'nın ağır şartlarını kabul etti: Azerbaycan, Şirvan, Karabağ, Gürcistan'ın büyük kısmı ve Luristan'ın bir bölümü Osmanlı'ya bırakıldı. İran tarihyazımında bu, Safevî devletinin en dip noktalarından biri ve Şah Abbas'ın sonraki 20 yıllık toparlanma-intikam siyasetinin doğrudan tetikleyicisi sayılır.", ic_not_d:"eski kaynak: ferhad-pasa-antlasmasi (TDV — müstakil maddesi yok) + luristan (TDV, doğrulanmış)",
  kaynak:"TDV luristan · safeviler · murad-iii — hükümler bu maddelerden; ferhad-pasa-antlasmasi slugu ÖLÜ (302). 21 Mart günü bu maddelerde YOK (yalnız 998/1590)", yer_id:"İstanbul" },
{ kimlik:"m-011903","toprak":false,  t:"1598-01-01", b:"Başkent İsfahan'a taşındı", gun:"1598", ic_not_gun:"1598 — yıl hassasiyeti · TDV `safeviler`, `ilhanlilar`, `kacarlar`, `zendler` … gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"idari", onem:4, dunya:1, kapsam:"ic",
  etiket:["idari","kultur","konu-idari","konu-kultur"],
  d:"[Safevî] Şah Abbas, başkenti ülkenin daha güvenli iç kesimindeki İsfahan'a taşıdı ve şehri Nakş-ı Cihan Meydanı, Şah Camii ve Çihil Sütun sarayı gibi anıtsal yapılarla \"dünyanın yarısı\" (Nısf-ı Cihân) denilecek bir başkente dönüştürdü.",
  kaynak:"isfahan--iran (TDV, HTTP doğrulandı) + Encyclopaedia Iranica, madde: ESFAHAN", yer_id:"Isfahan" },
{ kimlik:"m-011904","toprak":false,  odak_yer:["Isfahan"], t:"1598-01-01", b:"Gulâm ordu reformu — Kızılbaş gücünün dengelenmesi", gun:"1598", ic_not_gun:"1598 — yıl hassasiyeti · TDV `safeviler`, `ilhanlilar`, `kacarlar`, `zendler` … gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"reform", onem:4, dunya:2, kapsam:"ic",
  etiket:["askeri","reform","konu-askeri","konu-islahat"],
  d:"[Safevî] Şah Abbas, Kafkas kökenli (Gürcü, Ermeni, Çerkes) devşirme kölelerden (gulâm) oluşan, doğrudan şaha bağlı yeni bir ordu ve bürokrasi kurarak Kızılbaş Türkmen boylarının siyasi tekelini kırdı — Osmanlı yeniçeri sisteminin bir benzeri. Bu reform, Safevî devletinin merkezî otoritesini kalıcı olarak güçlendiren en önemli kurumsal dönüşüm sayılır.",
  kaynak:"Encyclopaedia Iranica, madde: ḠOLĀM", kapsam_genis:true },
{ kimlik:"m-012005", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] kasrisirin-antlasmasi (TDV, HTTP 200 + başlık «KASRIŞÎRİN ANTLAŞMASI», 14 Eylül 2026 sınandı; eski kasr-i-sirin-antlasmasi 302 ÖLÜ) | KAYNAKNOT2: kaynak alanından çıkan: kasrisirin-antlasmasi (TDV + başlık «KASRIŞÎRİN ANTLAŞMASI», 14 Eylül 2026 sınandı; eski kasr-i-sirin-antlasmasi 302 ÖLÜ)","toprak":false,  t:"1603-09-26", b:"Osmanlı-Safevî Savaşı başladı (1639'a dek) — intikam seferi", tur:"savas", onem:4, dunya:3, kapsam:"dis",
  etiket:["askeri","savas","konu-askeri"],
  d:"[Safevî] Şah Abbas, yeni ordusuyla 1590'da kaybedilen toprakları geri almak için sefere çıktı; Tebriz, Erivan ve Şirvan'ı geri aldı. Osmanlı ile aralıklarla 36 yıl süren bu uzun savaş dizisi, İran tarihyazımında Şah Abbas'ın \"intikam ve restorasyon\" döneminin omurgasıdır ve nihayetinde Kasr-ı Şirin ile bugünkü Türkiye-İran sınırının temelini kurdu.",
  kaynak:"TDV «Kasrışîrin Antlaşması» (kasrisirin-antlasmasi)", yer_id:"Tebriz" },

// === F) SAFEVÎ GERİLEYİŞİ VE ÇÖKÜŞÜ (1629-1722) ===============================
{ kimlik:"m-012386","toprak":true,  t:"1638-12-24", b:"Bağdat Osmanlı'ya kesin olarak kaybedildi", tur:"toprak-kayip", onem:4, dunya:3, kapsam:"dis",
  etiket:["askeri","kayip","konu-askeri"],
  d:"[Safevî] IV. Murad'ın bizzat yönettiği kırk günlük kuşatmanın ardından kale kumandanı Bektaş Han Bağdat'ı teslim etti; Safevîlerin 1623'ten beri elinde tuttuğu şehir kesin olarak Osmanlı'ya geçti ve bu kayıp Kasr-ı Şirin Antlaşması'nın zeminini oluşturdu.",
  kaynak:"murad-iv (TDV, gövde okundu: «Ertesi gün (17 Şâban 1048 / 24 Aralık 1638 Cuma) kale kumandanı Bektaş Han, Bağdat'ı teslime karar verip»; kırk gün: TDV bagdat)", yer_id:"Bağdat" },
{ kimlik:"m-012394", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] kasrisirin-antlasmasi (TDV, HTTP 200 + başlık «KASRIŞÎRİN ANTLAŞMASI», 14 Eylül 2026 sınandı; eski kasr-i-sirin-antlasmasi 302 ÖLÜ) | KAYNAKNOT2: kaynak alanından çıkan: kasrisirin-antlasmasi (TDV + başlık «KASRIŞÎRİN ANTLAŞMASI», 14 Eylül 2026 sınandı; eski kasr-i-sirin-antlasmasi 302 ÖLÜ)","toprak":true,  t:"1639-05-17", b:"Kasr-ı Şirin Antlaşması — kalıcı sınır", tur:"antlasma", onem:5, dunya:4, kapsam:"dis",
  etiket:["antlasma","toprak","konu-askeri","konu-diplomasi"],
  d:"[Safevî] Osmanlı ile Safevî arasında imzalanan bu antlaşma, Bağdat'ı Osmanlı'da, Revan (Erivan)'ı Safevî'de bırakarak neredeyse üç yüz yıl (küçük değişikliklerle bugüne kadar) süren Osmanlı-İran sınırını kesinleştirdi. İran tarihyazımında bu, bir buçuk asırlık aralıksız Osmanlı savaşlarının sona erdiği ve devletin artık doğuya (Özbek/Afgan sınırına) yönelebildiği dönüm noktasıdır — dünya ölçeğinde de iki büyük İslâm imparatorluğu arasındaki kalıcı sınırı çizdiği için bölgesel sistemi kalıcı biçimde değiştiren bir antlaşmadır.",
  kaynak:"TDV «Kasrışîrin Antlaşması» (kasrisirin-antlasmasi)", yer_id:"Kasr-ı Şîrîn" },
{ kimlik:"m-012676","toprak":false,  t:"1666-01-01", b:"II. Abbas öldü, Şah Süleyman tahta çıktı — duraklama başladı", gun:"1666", ic_not_gun:"1666 — yıl hassasiyeti · TDV `safeviler`, `ilhanlilar`, `kacarlar`, `zendler` … gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"hukumdar", onem:3, dunya:1, kapsam:"ic",
  etiket:["siyaset","konu-siyasi","konu-kisiler","konu-hanedan"],
  d:"[Safevî] II. Abbas'ın ölümüyle tahta çıkan Şah Süleyman'ın (Safi II) 28 yıllık pasif ve içe kapanık saltanatı, Safevî devletinin idari ve askerî çürümesinin hızlandığı dönem olarak anılır; harem entrikaları ve saray bürokrasisinin taşra üzerindeki denetimi zayıflattı.",
  kaynak:"Encyclopaedia Iranica, madde: SOLAYMĀN I", yer_id:"Isfahan" },
{ kimlik:"m-012994","toprak":false,  t:"1694-07-29", b:"Şah Sultan Hüseyin tahta çıktı", tur:"hukumdar", onem:3, dunya:1, kapsam:"ic",
  etiket:["siyaset","konu-siyasi","konu-hanedan"],
  d:"[Safevî] Zayıf ve dindar Şah Sultan Hüseyin'in 27 yıllık saltanatı, Şiî ulemanın artan nüfuzu ve Sünni/Zerdüşt azınlıklara yönelik baskı politikalarıyla geçti; bu baskı, doğu eyaletlerindeki Afgan isyanının doğrudan zeminini hazırladı.",
  kaynak:"Encyclopaedia Iranica, madde: SOLṬĀN ḤOSAYN", yer_id:"Isfahan" },
{ kimlik:"m-013148","toprak":true,  t:"1709-01-01", b:"Mir Veys Han'ın Kandehar'da isyanı — Afgan bağımsızlığı", gun:"1709", ic_not_gun:"1709 — yıl hassasiyeti · TDV `safeviler`, `ilhanlilar`, `kacarlar`, `zendler` … gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"isyan", onem:4, dunya:2, kapsam:"dis",
  etiket:["isyan","siyaset","konu-siyasi","konu-isyan"],
  d:"[Safevî] Kandehar'daki Sünni Gilzai Afganları, yerel Safevî valisine karşı ayaklanıp bölgesel bağımsızlıklarını ilan etti; bu isyan on üç yıl sonra Safevî başkentini düşürecek Afgan istilasının ilk adımıydı.",
  kaynak:"Encyclopaedia Iranica, madde: MIR WEYS HOTAK", yer_id:"Eski Kandehar (Şehr-i Köhne)" },
{ kimlik:"m-013330","toprak":false,  t:"1722-03-08", b:"Gülnâbâd Muharebesi — Safevî ordusu dağıldı", tur:"kayip", onem:4, dunya:3, kapsam:"dis",
  etiket:["askeri","kayip","konu-askeri"],
  d:"[Safevî] Mahmud Hotakî önderliğindeki az sayıdaki Afgan kuvveti, sayıca çok üstün ama çürümüş Safevî ordusunu İsfahan yakınlarında Gülnâbâd'da bozguna uğrattı; bu yenilgi başkentin altı aylık kuşatmasının ve Safevî devletinin fiilî sonunun doğrudan kapısını açtı.",
  kaynak:"Encyclopaedia Iranica, madde: MAḤMUD ḠALZAY", yer_id:"Isfahan" },
{ kimlik:"m-013339","toprak":true,  t:"1722-11-10", b:"İsfahan düştü — Safevî Devleti fiilen sona erdi", tur:"son", ic_not_gun:"TDV safeviler 10 Kasım 1722 (safevi künyesiyle aynı gün). ÇELİŞKİ: Iranica (arama özeti, tam metin 403) teslimi 21 Ekim, Mahmud Hotakî girişini 25 Ekim, Şah Hüseyin tahttan inişini 23 Ekim 1722 verir (eski atlas değeri 1722-10-23). TDV esas; gün tam metinle yeniden teyit edilmeli.", onem:5, dunya:4, kapsam:"ic",
  etiket:["askeri","kayip","konu-askeri","konu-siyasi"],
  d:"[Safevî] Altı aylık açlık kuşatmasının ardından Şah Sultan Hüseyin tacını Afgan lideri Mahmud'a teslim etti; 221 yıllık Safevî hânedanı fiilen sona erdi (nominal hânedan üyeleri 1736'ya kadar çeşitli yerlerde varlığını sürdürdü). İran tarihyazımında bu, ülke tarihinin en travmatik çöküşlerinden biri — bir asır süren Osmanlı-Rus-Afgan işgalleri döneminin başlangıcı ve dünya sisteminde de bölgesel güç dengesini kalıcı olarak sarsan bir devlet çöküşüdür.",
  kaynak:"Encyclopaedia Iranica, madde: ṢAFAVID DYNASTY", yer_id:"Isfahan" },

// === G) AFGAN İSTİLASI, NADİR ŞAH, AFŞARLAR (1722-1796) =======================
{ kimlik:"m-013351","toprak":true,  odak_yer:["Hemedan","Kirmanşah","Tebriz"], t:"1723-06-24", b:"Osmanlı, İran'ın batı topraklarını işgale başladı", tur:"savas", onem:4, dunya:3, kapsam:"dis",
  etiket:["askeri","savas","konu-askeri"],
  d:"[Afgan işgali / Safevî çöküşü] Safevî otoritesinin çökmesinden yararlanan Osmanlı Devleti, Hemedan, Kirmanşah ve Tebriz dahil batı İran'ı işgal etti; aynı dönemde Rusya da Petro'nun Hazar seferiyle kuzey kıyılarını (Bakü, Derbend) ele geçirdi — İran topraklarının iki büyük komşusu arasında fiilen paylaşıldığı bir dönem.",
  kaynak:"Encyclopaedia Iranica, madde: OTTOMAN-PERSIAN RELATIONS", kapsam_genis:true },
{ kimlik:"m-013406","toprak":true,  t:"1729-01-01", b:"Nadir Han, Afganları yenip İsfahan'ı geri aldı", gun:"1729", ic_not_gun:"1729 — yıl hassasiyeti · TDV `iran`, `ilhanlilar`, `safeviler`, `kacarlar` … gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"savas", onem:4, dunya:3, kapsam:"dis",
  etiket:["askeri","siyaset","konu-askeri","konu-siyasi"],
  d:"[Afşar] Horasanlı asker Nadir, nominal Safevî şahı II. Tahmasb adına savaşarak Afgan işgalcileri bir dizi muharebede yenip İsfahan'ı geri aldı; bu zaferler onu kısa sürede İran'ın fiilî hâkimi hâline getirdi ve Safevî restorasyonunun ardından kendi hânedanını kurmasının zeminini oluşturdu.",
  kaynak:"Encyclopaedia Iranica, madde: NADIR SHAH AFSHAR", yer_id:"Isfahan" },
{ kimlik:"m-013482", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] nadir-sah--iran (TDV, doğrulanmış — data/devletler.js kullanıyor)","toprak":true,  t:"1736-03-08", b:"Nadir Şah, kendini şah ilan etti — Afşar Devleti kuruldu", tur:"kurulus", onem:4, dunya:3, kapsam:"ic",
  etiket:["kurulus","siyaset","konu-siyasi"],
  d:"[Afşar] Afganları ve Osmanlı-Rus işgalcilerini geri püskürten Nadir, Safevî hânedanını resmen tahttan indirip kendini şah ilan etti; Safevî'nin 214 yıllık Şiî devlet geleneğini sürdürmekle birlikte, mezhebî uzlaşmayı denemesiyle (Şiîliği beşinci bir Sünni mezhep olarak Osmanlı'ya kabul ettirme girişimi, başarısız) farklı bir dinî siyaset izledi.",
  kaynak:"nadir-sah--iran (TDV)", yer_kon:[39.65,47.9167] },
{ kimlik:"m-013578","toprak":false,  t:"1743-01-01", b:"Osmanlı-İran Savaşı başladı (1746'ya dek)", gun:"1743", ic_not_gun:"1743 — yıl hassasiyeti · TDV `iran`, `ilhanlilar`, `safeviler`, `kacarlar` … gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"savas", onem:3, dunya:3, kapsam:"dis",
  etiket:["askeri","savas","konu-askeri"],
  d:"[Afşar] Nadir Şah'ın Şiîliği Sünni mezheplerle eşitleme girişiminin Osmanlı'da reddedilmesi üzerine başlayan savaş, 1746 Kerden Antlaşması'yla Kasr-ı Şirin sınırının (1639) aynen teyidiyle sonuçlandı — bir asırlık kargaşadan sonra статükonun yeniden tesisiydi.",
  kaynak:"Encyclopaedia Iranica, madde: OTTOMAN-PERSIAN RELATIONS", yer_id:"Kerkük" },
{ kimlik:"m-013612","toprak":false,  t:"1747-06-20", b:"Nadir Şah suikastla öldürüldü", tur:"diger", onem:4, dunya:2, kapsam:"ic",
  etiket:["siyaset","suikast","konu-siyasi","konu-kisiler"],
  d:"[Afşar] Giderek zalimleşen ve ağır vergilerle halkı bezdiren Nadir Şah, kendi muhafızlarınca çadırında öldürüldü; ölümü İran'ı yeniden bir parçalanma ve iç savaş dönemine soktu, kısa ömürlü Afşar hânedanı hızla çöktü.",
  kaynak:"nadir-sah--iran (TDV, doğrulanmış)", yer_kon:[37.08,58.53] },
{ kimlik:"m-013630","toprak":false,  odak_yer:["Isfahan","Şiraz"], t:"1750-01-01", b:"Kerim Han Zend'in yükselişi başladı", gun:"1750", ic_not_gun:"1750 — yıl hassasiyeti · TDV `zendler`, `ilhanlilar`, `safeviler`, `kacarlar` … gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"kurulus", onem:4, dunya:1, kapsam:"ic",
  etiket:["kurulus","siyaset","konu-siyasi"],
  d:"[Zend] Nadir Şah'ın ölümünden sonraki kargaşada Lur kökenli Kerim Han, rakip iddiacıları bertaraf ederek İran'ın büyük kısmında hâkimiyet kurdu; kendini \"şah\" değil \"vekîl-i re'âyâ\" (halkın vekili) olarak adlandırması, İran tarihyazımında istisnai bir alçakgönüllülük örneği olarak hatırlanır.",
  kaynak:"Encyclopaedia Iranica, madde: KARIM KHAN ZAND", kapsam_genis:true },

// === H) ZEND HÂNEDANI (1750-1796) ============================================
{ kimlik:"m-013768","toprak":false,  t:"1765-01-01", b:"Şîraz başkent yapıldı — Zend \"altın çağı\"", gun:"1765", ic_not_gun:"1765 (ÇELİŞKİ beyanı: TDV zendler 1180 h. / 1766-67; Iranica arama özeti 2 Safer 1179 = 21 Temmuz 1765; atlas 1765 tutar) — yıl hassasiyeti · TDV `zendler`, `ilhanlilar`, `safeviler`, `kacarlar` … gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"idari", onem:3, dunya:1, kapsam:"ic",
  etiket:["idari","kultur","konu-idari","konu-kultur"],
  d:"[Zend] Kerim Han, başkentini doğduğu şehir Şîraz'a taşıyıp Vekîl Camii, Vekîl Çarşısı gibi eserlerle imar etti; 1750-1779 arası nispeten istikrarlı ve barışçıl Zend dönemi, Safevî çöküşü ve Kaçar iç savaşları arasında kısa bir refah aralığı sayılır.",
  kaynak:"Encyclopaedia Iranica, madde: KARIM KHAN ZAND", yer_id:"Şiraz" },
{ kimlik:"m-013964","toprak":false,  t:"1779-03-01", b:"Kerim Han öldü — Zend hânedanında taht kavgaları başladı", ic_not_ham_gun:"Mart 1779 — ay hassasiyeti (TDV `zendler`: \"Kerim Han'ın vefatı üzerine (Mart 1779)\"; gün yok)", gun:"Mart 1779 (günü bilinmiyor)", tur:"hukumdar", onem:3, dunya:1, kapsam:"ic",
  etiket:["siyaset","konu-siyasi","konu-kisiler","konu-hanedan"],
  d:"[Zend] Kerim Han'ın ölümüyle Zend hânedanı içinde art arda kanlı taht kavgaları başladı; bu istikrarsızlık, kuzeyde güçlenmekte olan Kaçar boyu lideri Ağa Muhammed Han'a müdahale fırsatı verdi.",
  kaynak:"Encyclopaedia Iranica, madde: ZAND DYNASTY", yer_id:"Şiraz" },
{ kimlik:"m-014231","toprak":true,  t:"1794-01-01", b:"Lütf Ali Han'ın yenilgisi — Zend hânedanı sona erdi", gun:"1794", ic_not_gun:"1794 — yıl hassasiyeti · TDV `zendler`, `ilhanlilar`, `safeviler`, `kacarlar` … gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"son", onem:4, dunya:2, kapsam:"ic",
  etiket:["askeri","kayip","konu-askeri","konu-siyasi","konu-hanedan"],
  d:"[Zend] Son Zend hükümdarı genç Lütf Ali Han, Kirman'da Kaçar kuvvetlerince yenilip ele geçirildi ve işkenceyle öldürüldü; Kirman şehri de misilleme olarak yağmalandı. Bu, Zend hânedanının sonu ve Kaçar birleşmesinin fiilî tamamlanışıydı.",
  kaynak:"Encyclopaedia Iranica, madde: LOṬF ʿALI KHAN ZAND", yer_id:"Kirman" },

// === I) KAÇAR KURULUŞU VE RUSYA SAVAŞLARI (1796-1834) ==========================
{ kimlik:"m-014280","toprak":true,  t:"1796-01-01", gun:"1796", ic_not_gun:"[yalnız yıl teyitli; gün teyitsiz] TDV KAÇARLAR (Faruk Sümer, DİA c.24 s.51-53) 1796 verir, gün vermiyor; atlasın önceki 1796-03-21 günü hiçbir okunan kaynakta yok (LAB 0bf385eda). teyit_uygula --yil-karari kuralı (14 Ekim 2026): sınır kırılmasına/künye ucuna bağlı değil (kacar künyesi f 1789-03-21; 1796-03-21 günü bir dönem ucu değil) → YYYY-01-01; eski gün ic_not_t alanında.", ic_not_t:"önceki gün 1796-03-21 (kaynaksız)", b:"Ağa Muhammed Han taç giydi — Kaçar Devleti kuruldu", tur:"kurulus", onem:5, dunya:3, kapsam:"ic",
  etiket:["kurulus","siyaset","konu-siyasi"],
  d:"[Kaçar] Türkmen Kaçar boyunun lideri Ağa Muhammed Han, İran'ı yeniden siyasi olarak birleştirip Tahran'ı başkent yaparak kendi hânedanını kurdu; İran tarihyazımında bu, yarım asırlık parçalanmışlığın (1747-1796) sona erip modern İran devletinin (bugünkü Tahran merkezli) doğrudan atasının kurulduğu tarihtir.",
  kaynak:"kacarlar (TDV, doğrulanmış — data/olaylar*.js kullanıyor)", yer_id:"Tahran" },
{ kimlik:"m-014246","toprak":false,  t:"1795-01-01", b:"Tiflis'in yağmalanması", gun:"1795", ic_not_gun:"1795 — yıl hassasiyeti · TDV `kacarlar`, `ilhanlilar`, `safeviler`, `zendler` … gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"savas", onem:3, dunya:2, kapsam:"dis",
  etiket:["askeri","savas","konu-askeri"],
  d:"[Kaçar] Ağa Muhammed Han, Gürcü Kartli-Kaheti Kralı'nın Rusya'ya sığınmasına misilleme olarak Tiflis'i işgal edip yağmaladı; bu saldırı Rusya'nın Kafkasya'ya kalıcı olarak yerleşme kararını hızlandırdı ve bir sonraki on yılın Rus-İran savaşlarının fitilini ateşledi.",
  kaynak:"Encyclopaedia Iranica, madde: AGA MOHAMMAD KHAN QAJAR", yer_id:"Tiflis" },
{ kimlik:"m-014317","toprak":false,  t:"1797-06-17", b:"Ağa Muhammed Han suikastla öldürüldü", tur:"diger", onem:3, dunya:1, kapsam:"ic",
  etiket:["siyaset","suikast","konu-siyasi","konu-kisiler"],
  d:"[Kaçar] Ağa Muhammed Han, kendi hizmetkârlarınca öldürüldü; yerine yeğeni Fetih Ali Şah geçti. Kaçar hânedanının kuruluş şiddeti (Ağa Muhammed Han'ın hadım edilmiş olması ve acımasız yönetimi) bu ani ölümle birlikte, hânedanın ilk on yıllarındaki istikrarsızlığın örneklerinden biridir.",
  kaynak:"Encyclopaedia Iranica, madde: AGA MOHAMMAD KHAN QAJAR", yer_kon:[39.7581,46.7519] },
{ kimlik:"m-014471","toprak":false,  t:"1804-06-10", b:"Birinci Rus-İran Savaşı başladı (1813'e dek)", tur:"savas", onem:5, dunya:3, kapsam:"dis",
  etiket:["askeri","savas","konu-askeri"],
  d:"[Kaçar] Rusya'nın Gürcistan'ı ilhakının ardından Kafkasya'daki İran nüfuz alanına ilerlemesiyle başlayan savaş, dokuz yıl aralıklarla sürdü; modern silahlarla donanmış Rus ordusu karşısında Kaçar orduları sürekli geriledi. İran tarihyazımında bu, ülkenin Batı'nın askerî üstünlüğüyle ilk büyük ve travmatik karşılaşması, sonraki bir asırlık \"gerileme ve toprak kaybı\" anlatısının başlangıcıdır.",
  kaynak:"azerbaycan (TDV, doğrulanmış) + Encyclopaedia Iranica, madde: RUSSIA vii. Russo-Persian Wars", yer_id:"Revan" },
{ kimlik:"m-014995","toprak":false,  odak_yer:["Gence","Şuşa","Revan","Tebriz"], t:"1826-07-19", b:"İkinci Rus-İran Savaşı başladı (1828'e dek)", tur:"savas", onem:4, dunya:3, kapsam:"dis",
  etiket:["askeri","savas","konu-askeri"],
  d:"[Kaçar] Veliaht Abbas Mirza'nın Batı tarzı orduyla yeniden toparlanma umuduyla açtığı savaş, yine ağır bir Rus üstünlüğüyle sonuçlandı; Tebriz bile kısa süreliğine işgal edildi. İran tarihyazımında bu, Gülistan'ın kaybını telafi etme umudunun tamamen söndüğü ikinci ve son büyük travmadır.",
  kaynak:"Encyclopaedia Iranica, madde: RUSSIA vii. Russo-Persian Wars", kapsam_genis:true },
{ kimlik:"m-015027", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] azerbaycan (TDV, doğrulanmış — ayrıca sınandı: turkmencay-antlasmasi slug'ı ARAMA SAYFASI çıktı, madde değil; arama parçacığından doğrulanan tek gerçek '10 Şubat 1828, Erivan ve Nahcıvan kaybı' — dosya başı notuna bkz.) + Encyclopaedia Iranica, madde: TURKMANCHAY TREATY","toprak":true,  t:"1828-02-10", b:"Türkmençay Antlaşması — Erivan ve Nahcıvan kaybedildi", tur:"toprak-kayip", onem:5, dunya:4, kapsam:"dis",
  etiket:["antlasma","kayip","konu-askeri","konu-diplomasi"],
  d:"[Kaçar] İkinci savaşın ağır barışıyla İran, Erivan (bugünkü Ermenistan) ve Nahcıvan hanlıklarını kaybetti, ayrıca ağır bir savaş tazminatı ödemeyi ve Rusya'ya kapitülasyon niteliğinde ticari ayrıcalıklar tanımayı kabul etti. İran tarihyazımında bu, ülke tarihinin en aşağılayıcı antlaşmalarından biri ve bugünkü İran-Ermenistan/Azerbaycan sınırının doğrudan kaynağıdır — dünya ölçeğinde Rusya'nın Güney Kafkasya'daki nihai sınırını çizen, bölgesel sistemi kalıcı olarak yeniden şekillendiren bir antlaşmadır.",
  kaynak:"azerbaycan (TDV, doğrulanmış — ayrıca sınandı: turkmencay-antlasmasi maddesi ARAMA SAYFASI çıktı, madde değil; arama parçacığından doğrulanan tek gerçek '10 Şubat 1828, Erivan ve Nahcıvan kaybı' — dosya başı notuna bkz.) + Encyclopaedia Iranica, madde: TURKMANCHAY TREATY", yer_kon:[37.2833,47.4167] },
{ kimlik:"m-015202","toprak":false,  t:"1834-10-23", b:"Fetih Ali Şah öldü, Muhammed Şah tahta çıktı", tur:"hukumdar", onem:2, dunya:1, kapsam:"ic",
  etiket:["siyaset","taht","konu-siyasi","konu-kisiler","konu-hanedan"],
  d:"[Kaçar] 37 yıllık saltanatı boyunca hem büyük toprak kayıplarına hem de Kaçar hânedanının konsolidasyonuna tanıklık eden Fetih Ali Şah'ın ölümü, torunu Muhammed Şah'ın (ve onun döneminin baskın figürü Hacı Mirza Aka'sı) dönemine geçişi getirdi.",
  kaynak:"Encyclopaedia Iranica, madde: FATḤ-ʿALI SHAH QAJAR", yer_id:"Isfahan" },

// === J) KAÇAR ORTA DÖNEM — NASIRÜDDİN ŞAH VE REFORM GİRİŞİMLERİ (1834-1896) ===
{ kimlik:"m-015452","toprak":false,  t:"1848-09-05", b:"Nâsırüddin Şah tahta çıktı", tur:"hukumdar", onem:4, dunya:1, kapsam:"ic",
  etiket:["siyaset","taht","konu-siyasi","konu-hanedan"],
  d:"[Kaçar] On yedi yaşında tahta çıkan Nâsırüddin Şah'ın 48 yıllık saltanatı (Kaçar hânedanının en uzunu), hem reform girişimlerine (Emîr Kebîr) hem de yabancı imtiyazlara karşı büyüyen halk tepkisine (Tütün İsyanı) sahne oldu — Rusya'daki II. Aleksandr'ın \"reform ve gerileme\" dönemiyle karşılaştırılabilir bir dönemdir.",
  kaynak:"Encyclopaedia Iranica, madde: NĀṢER-AL-DIN SHAH QAJAR", yer_id:"Tebriz" },
{ kimlik:"m-015424","toprak":false,  t:"1848-01-01", b:"Emîr Kebîr sadrazam oldu — modernleşme girişimi", gun:"1848", ic_not_gun:"1848 — yıl hassasiyeti · TDV `kacarlar`, `ilhanlilar`, `safeviler`, `zendler` … gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"reform", onem:4, dunya:1, kapsam:"ic",
  etiket:["reform","idari","konu-idari","konu-burokrasi","konu-islahat"],
  d:"[Kaçar] Genç şahın vezîr-i âzamı Mirza Taki Han (Emîr Kebîr), Dâru'l-Fünûn (ilk modern yükseköğretim kurumu, 1851), maliye reformu ve merkezî bürokrasinin güçlendirilmesi gibi kapsamlı bir modernleşme programı başlattı; İran tarihyazımında Osmanlı Tanzimatı'na benzer bir \"kaçırılmış fırsat\" olarak anılır çünkü Emîr Kebîr 1852'de saray entrikalarıyla görevden alınıp öldürüldü.",
  kaynak:"Encyclopaedia Iranica, madde: AMIR KABIR", yer_id:"Tahran" },
{ kimlik:"m-015530","toprak":false,  t:"1852-01-10", b:"Emîr Kebîr'in idamı", tur:"diger", onem:3, dunya:1, kapsam:"ic",
  etiket:["siyaset","konu-siyasi","konu-kisiler"],
  d:"[Kaçar] Nâsırüddin Şah'ın annesi ve saray çevresinin entrikalarıyla görevden alınan Emîr Kebîr, Kâşan yakınlarındaki Fîn Hamamı'nda öldürüldü; ölümü, 19. yüzyıl İran'ında reformcu-gerici çatışmasının en trajik ve sembolik örneği olarak hatırlanır.",
  kaynak:"Encyclopaedia Iranica, madde: AMIR KABIR", yer_kon:[33.902,51.4192] },
{ kimlik:"m-015619","toprak":false,  t:"1856-10-01", b:"Herat Savaşı — İngiltere ile çatışma", ic_not_ham_gun:"Ekim 1856? — ay TDV-dışı kaynağa dayanıyor ve kesinleştirilemedi (Iranica'ya erişilemedi) · TDV `kacarlar`, `ilhanlilar`, `safeviler`, `zendler` … ay/gün vermiyor", gun:"Ekim 1856? (ay bilgisi kesin değil)", tur:"savas", onem:3, dunya:2, kapsam:"dis",
  etiket:["askeri","savas","konu-askeri"],
  d:"[Kaçar] İran'ın Afgan şehri Herat'ı ele geçirme girişimi, İngiltere'nin savaş ilanına ve Basra Körfezi'ndeki askerî müdahalesine yol açtı; Paris Antlaşması'yla (1857) İran, Herat üzerindeki iddialarından vazgeçmek zorunda kaldı — İngiliz-Rus \"Büyük Oyun\"un İran topraklarındaki en somut çatışmalarından biri.",
  kaynak:"Encyclopaedia Iranica, madde: HERAT vi. THE HERAT QUESTION", yer_id:"Herat" },
{ kimlik:"m-015999","toprak":false,  t:"1872-01-01", b:"Reuter İmtiyazı — yabancı imtiyazlara tepkinin başlangıcı", gun:"1872", ic_not_gun:"1872 — yıl hassasiyeti · TDV `kacarlar`, `ilhanlilar`, `safeviler`, `zendler` … gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"ekonomi", onem:3, dunya:1, kapsam:"ic",
  etiket:["ekonomi","siyaset","konu-siyasi","konu-ekonomi"],
  d:"[Kaçar] Nâsırüddin Şah, İngiliz işadamı Baron Julius de Reuter'e demiryolları, madenler, ormanlar ve bankacılık dahil neredeyse bütün ülke ekonomisini kapsayan olağanüstü geniş bir imtiyaz verdi; imtiyaz iç ve dış tepkiler üzerine kısa süre sonra iptal edildi, ama yabancı imtiyazlara karşı ulemâ-halk ittifakının ilk büyük provasını oluşturdu — 1891 Tütün İsyanı'nın doğrudan öncülü.",
  kaynak:"Encyclopaedia Iranica, madde: REUTER CONCESSION", yer_id:"Tahran" },
{ kimlik:"m-016415","toprak":false,  t:"1890-03-08", b:"Tütün İmtiyazı verildi", tur:"ekonomi", onem:3, dunya:1, kapsam:"ic",
  etiket:["ekonomi","konu-ekonomi"],
  d:"[Kaçar] Nâsırüddin Şah, İran'ın tütün üretimi, işlenmesi ve satışı üzerinde 50 yıllık tam tekeli bir İngiliz şirketine (Major Talbot) verdi; bu, halkın günlük hayatına doğrudan dokunan en tepki çekici imtiyaz oldu.",
  kaynak:"Encyclopaedia Iranica, madde: TOBACCO PROTEST", yer_id:"Tahran" },
{ kimlik:"m-016441","toprak":false,  odak_yer:["Tahran","Şiraz","Tebriz","Isfahan"], t:"1891-12-01", b:"Tütün İsyanı — büyük fetva ve kitlesel boykot", ic_not_ham_gun:"Aralık 1891? — ay TDV-dışı kaynağa dayanıyor ve kesinleştirilemedi (Iranica'ya erişilemedi) · TDV `kacarlar`, `ilhanlilar`, `safeviler`, `zendler` … ay/gün vermiyor", gun:"Aralık 1891? (ay bilgisi kesin değil)", tur:"isyan", onem:5, dunya:3, kapsam:"ic",
  etiket:["isyan","din","konu-isyan","konu-din"],
  d:"[Kaçar] Büyük müctehid Mirza Hasan Şirazi'nin tütün kullanımını yasaklayan fetvası, sarayın kendi hareminden en yoksul köylere kadar bütün ülkede kitlesel bir boykota dönüştü; şah imtiyazı iptal etmek zorunda kaldı. İran tarihyazımında bu, ulemâ-tüccar-halk ittifakının yabancı ekonomik nüfuza karşı ilk başarılı kitlesel direnişi ve 1906 Meşrutiyet Devrimi'ne giden yolun ilk büyük adımı sayılır — Rusya'daki 1905'in İran'daki 1917 düzeyinde bir öncü provası.",
  kaynak:"Encyclopaedia Iranica, madde: TOBACCO PROTEST", kapsam_genis:true },
{ kimlik:"m-016516","toprak":false,  t:"1896-05-01", b:"Nâsırüddin Şah suikastla öldürüldü", ic_not_ham_gun:"1 Mayıs 1896? — ay/gün Encyclopaedia Iranica'ya dayanıyor (Iranica'ya erişilemedi) · Dikkat: ÇELİŞKİ: TDV `kacarlar` \"3 Zilkade 1313 / 16 Nisan 1896\" diyor — TDV esas alınır; hüküm bekliyor", gun:"1 Mayıs 1896? (gün kesin değil)", tur:"diger", onem:4, dunya:1, kapsam:"ic",
  etiket:["siyaset","suikast","konu-siyasi","konu-kisiler"],
  d:"[Kaçar] Pan-İslamist Cemâleddin Efgânî'nin bir müridi olan Mirza Rıza Kirmânî, saltanatının 50. yıl kutlamaları arifesinde şahı bir hac türbesinde silahla vurarak öldürdü; suikast, imtiyazlara ve otokratik yönetime duyulan derin öfkenin bir başka somut göstergesiydi.",
  kaynak:"Encyclopaedia Iranica, madde: NĀṢER-AL-DIN SHAH QAJAR", yer_kon:[35.5636,51.4331] },

// === K) TÜTÜN SONRASI, MEŞRUTİYET VE SON DÖNEM (1896-1923) ====================
{ kimlik:"m-016617","toprak":false,  t:"1901-05-28", b:"D'Arcy Petrol İmtiyazı", tur:"ekonomi", onem:4, dunya:2, kapsam:"dis",
  etiket:["ekonomi","konu-ekonomi"],
  d:"[Kaçar] Muzafferüddin Şah, İngiliz girişimci William Knox D'Arcy'ye 60 yıllık petrol arama ve işletme imtiyazı verdi; 1908'de Mesced-i Süleyman'da petrol bulunmasıyla bu imtiyaz Anglo-Persian Oil Company'yi (bugünkü BP'nin atası) doğurdu — dünya enerji tarihinde Orta Doğu petrolünün ilk büyük ticari keşfi ve 20. yüzyıl boyunca İran'ın jeopolitik konumunu kalıcı olarak değiştiren bir dönemeç.",
  kaynak:"Encyclopaedia Iranica, madde: D'ARCY CONCESSION", yer_id:"Tahran" },
{ kimlik:"m-016669","toprak":false,  t:"1905-01-01", b:"Meşrutiyet hareketinin başlaması — Tahran'da bast (sığınma) eylemleri", gun:"1905", ic_not_gun:"1905 — yıl hassasiyeti · eski t 1905-12-01'in AYI kaynakta YOK (d ve TDV yalnız yıl veriyor; TDV `mesrutiyet`, `kacarlar`, `ilhanlilar`, `safeviler` …) → yıla indirildi (KRONO-DOGU-ISLAM-0929)", tur:"isyan", onem:4, dunya:2, kapsam:"ic",
  etiket:["isyan","siyaset","konu-siyasi","konu-isyan","konu-islahat"],
  d:"[Kaçar] Şeker fiyatlarına zam ve keyfî cezalandırmalara tepki olarak başlayan protestolar, tüccar ve ulemânın camilere ve İngiliz elçiliği bahçesine (bast) toplu sığınmasıyla anayasal talebe dönüştü; İran tarihyazımında bu, Asya'nın ilk anayasal devrim hareketlerinden birinin başlangıcıdır.",
  kaynak:"mesrutiyet (TDV, doğrulanmış — data/olaylar*.js kullanıyor)", yer_id:"Tahran" },
{ kimlik:"m-016733","toprak":false,  t:"1908-06-23", b:"Muhammed Ali Şah'ın Meclis'i bombalaması — küçük istibdat", tur:"darbe", onem:4, dunya:1, kapsam:"ic",
  etiket:["siyaset","darbe","darbe-askeri","konu-siyasi","konu-darbe"],
  d:"[Kaçar] Anayasaya karşı olan Muhammed Ali Şah, Rus subaylarının komutasındaki Kazak Tugayı'na Meclis binasını topa tutturdu ve anayasal düzeni geçici olarak askıya aldı; İran tarihyazımında \"küçük istibdat\" (istibdâd-ı sağîr) olarak anılan bu dönem, meşrutiyetçilerin bir yıl sonraki karşı-hareketiyle sona erdi.",
  kaynak:"Encyclopaedia Iranica, madde: CONSTITUTIONAL REVOLUTION", yer_id:"Tahran" },
{ kimlik:"m-016764","toprak":false,  t:"1909-07-16", b:"Muhammed Ali Şah tahttan indirildi", tur:"son", onem:4, dunya:1, kapsam:"ic",
  etiket:["siyaset","devrim","darbe-siyasi","konu-siyasi","konu-darbe"],
  d:"[Kaçar] Tebriz, Reşt ve Isfahan'dan yürüyen meşrutiyetçi milis güçleri Tahran'ı ele geçirip Muhammed Ali Şah'ı tahttan indirdi; yerine on bir yaşındaki oğlu Ahmed Şah geçti. Bu, Meşrutiyet Devrimi'nin askerî zaferle taçlanması ve anayasal düzenin (kırılgan biçimde de olsa) yeniden tesisiydi.",
  kaynak:"Encyclopaedia Iranica, madde: CONSTITUTIONAL REVOLUTION", yer_id:"Tahran" },
{ kimlik:"m-016818","toprak":false,  t:"1911-11-24", b:"Rusya'nın ikinci ültimatomu — Meclis kapatıldı", tur:"kayip", onem:3, dunya:2, kapsam:"dis",
  etiket:["diplomasi","kayip","konu-askeri","konu-diplomasi"],
  d:"[Kaçar] Amerikalı mali danışman Morgan Shuster'ın reform çabalarından rahatsız olan Rusya, askerî müdahale tehdidiyle Meclis'in kapatılmasını dayattı; Rus birlikleri kuzey İran'ı fiilen işgal etti. Bu, 1907 Antlaşması'nın öngördüğü nüfuz bölgelerinin artık örtülü değil açık biçimde uygulandığı bir dönemeçtir.",
  kaynak:"Encyclopaedia Iranica, madde: SHUSTER, W. MORGAN", yer_id:"Tahran" },
{ kimlik:"m-017007","toprak":true,  t:"1914-11-01", b:"I. Dünya Savaşı'nda tarafsızlık ilan edildi (fiilen işgal edildi)", ic_not_ham_gun:"Kasım 1914? — ay TDV-dışı kaynağa dayanıyor ve kesinleştirilemedi (Iranica'ya erişilemedi) · TDV `kacarlar`, `ilhanlilar`, `safeviler`, `zendler` … ay/gün vermiyor", gun:"Kasım 1914? (ay bilgisi kesin değil)", tur:"savas", onem:4, dunya:3, ic_not_dunya:"KRON-DUNYA-BOLGE-1109: 5→3 — İran'ın tarafsızlık ilanı dünya çapında çağ açan olay değil", kapsam:"dis",
  etiket:["askeri","diplomasi","konu-askeri","konu-diplomasi"],
  d:"[Kaçar] İran resmen tarafsızlığını ilan etmesine rağmen toprakları Osmanlı, Rus ve İngiliz kuvvetlerinin çarpıştığı bir cephe hâline geldi (Kafkas-İran cephesi); merkezî hükûmet fiilen hiçbir tarafı kontrol edemedi. İran tarihyazımında bu dönem \"unutulmuş soykırım\" olarak da anılan 1917-1919 kıtlığıyla (savaşın dolaylı sonucu) birlikte ülke tarihinin en acı dönemlerinden biridir — dünya savaşının doğrudan bir parçası olduğu için dunya ekseninde 1914 seferberliğiyle aynı düzeyde işaretlendi.",
  kaynak:"Encyclopaedia Iranica, madde: WORLD WAR I", yer_id:"Tahran" },
{ kimlik:"m-017489","toprak":false,  t:"1919-08-09", b:"1919 İngiliz-İran Antlaşması — fiilî himaye girişimi", tur:"antlasma", onem:3, dunya:2, kapsam:"dis",
  etiket:["antlasma","diplomasi","konu-diplomasi"],
  d:"[Kaçar] Savaş sonrası zayıf İran hükûmetiyle İngiltere arasında imzalanan antlaşma, İran'ı fiilen bir İngiliz himayesine dönüştürecek mali ve askerî danışmanlık maddeleri içeriyordu; ülke içinde ve ABD/Fransa'nın diplomatik itirazlarıyla karşılaşınca hiçbir zaman Meclis'ten onay alamadı ve 1921'de fiilen terk edildi.",
  kaynak:"Encyclopaedia Iranica, madde: ANGLO-PERSIAN AGREEMENT OF 1919", yer_id:"Tahran" },
{ kimlik:"m-017755","toprak":false,  t:"1923-10-28", b:"Ahmed Şah ülkeyi terk etti, Rıza Han başbakan oldu", tur:"son", onem:5, dunya:2, kapsam:"ic",
  etiket:["siyaset","son","konu-siyasi"],
  d:"[Kaçar] Son Kaçar şahı Ahmed Şah, tedavi bahanesiyle Avrupa'ya gidip bir daha dönmedi; Rıza Han aynı yıl başbakanlığa getirildi ve iki yıl sonra (1925) Meclis'in kararıyla Kaçar hânedanını resmen tahttan indirip kendi Pehlevî hânedanını kuracaktı.", ic_not_d:"Bu dosyanın kapsamı (1281-1923) burada kapanıyor — devamı için bkz. data/devletler.js `kacar`ın kendi kronolojisi ve gelecekte açılacak bir Pehlevî dosyası.",
  kaynak:"Encyclopaedia Iranica, madde: QAJAR DYNASTY", yer_id:"Tahran" },

// === EK MADDELER — ilk taslak 76'da kaldı, 100-150 hedefi için genişletildi ===

// -- A/B eki: İlhanlı fetreti ve Timurlu-Türkmen dönemi zenginleştirme --
{ kimlik:"m-007929","toprak":false,  t:"1309-01-01", b:"Olcaytu (Öljeytü) Şiîliği kabul etti", tur:"din", onem:3, dunya:1, kapsam:"ic",
  etiket:["din","siyaset","konu-siyasi","konu-din"],
  d:"[İlhanlı] Gazan Han'ın kardeşi ve halefi Olcaytu, saltanatının ortasında Şiî mezhebini benimsedi ve başkenti Sultâniye'yi imar etti; bu, üç yüzyıl sonra Safevîlerin resmî mezhep ilan edeceği Şiîliğin İran'daki hükümdar seviyesindeki ilk ciddi devlet desteği örneklerinden biridir.",
  kaynak:"Encyclopaedia Iranica, madde: ULJAYTU; TDV İslâm Ansiklopedisi, 'Olcaytu Han' (Osman Gazi Özgüdenli, c.33, s.345-347, 2007): \"Olcaytu Han önceleri Sünnî iken 709 (1309-10) yılında Şiî (İmâmiyye/İsnâaşeriyye) mezhebini benimsemiştir\" (islamansiklopedisi.org.tr/olcaytu-han)", yer_id:"Bağdat",
  ic_not:"DÜZELTME (EMRELİC, 9 Aralık 2026; MACAIR emri): eski t 1304-05-21 TDV ile çelişiyordu. TDV: Şiîliğe geçiş 709 (1309-10) yılında; gün yok. Hicrî 709 = Haziran 1309 – Mayıs 1310; t yalnız yıl düzeyinde 1309-01-01 yapıldı, 'yalnız yıl teyitli; gün teyitsiz'. 1304 tarihi Olcaytu'nun tahta çıkışıdır (19 Temmuz 1304 = 15 Zilhicce 703, TDV; devletler.js m-023680 ayrı kayıt)." },
{ kimlik:"m-009345","toprak":false,  t:"1420-01-01", b:"Baysungur'un Herat nakkaşhânesi — minyatür sanatının zirvesi", gun:"1420", ic_not_gun:"1420 — yıl hassasiyeti · TDV `timur`, `ilhanlilar`, `safeviler`, `kacarlar` … gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"kultur", onem:3, dunya:1, kapsam:"ic",
  etiket:["kultur","bilim","konu-bilim","konu-sanat","konu-kultur"],
  d:"[Timurlu] Şahruh'un oğlu Baysungur'un himayesinde kurulan Herat saray atölyesi (kitâbhâne), Firdevsî'nin Şehnâme'sinin ünlü minyatürlü nüshalarını üretti; bu dönem İran-Türk minyatür ve hat sanatının klasik standartlarının belirlendiği dönem sayılır.",
  kaynak:"Encyclopaedia Iranica, madde: BAYSONGOR", yer_id:"Herat" },
{ kimlik:"m-009787","toprak":true,  t:"1458-01-01", b:"Ebû Said Mirza, Timurlu topraklarını yeniden birleştirdi", gun:"1458", ic_not_gun:"1458 — yıl hassasiyeti · TDV `timur`, `ilhanlilar`, `safeviler`, `kacarlar` … gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"siyaset", onem:2, dunya:1, kapsam:"ic",
  etiket:["siyaset","konu-siyasi"],
  d:"[Timurlu] Şahruh sonrası parçalanan Timurlu mirasının büyük kısmını Ebû Said Mirza yeniden bir araya getirdi, ama 1469'da Akkoyunlu Uzun Hasan'a yenilip öldürülmesiyle bu birlik kısa ömürlü kaldı.",
  kaynak:"Encyclopaedia Iranica, madde: ABU SAʿID", yer_id:"Herat" },

// -- C/D eki: Safevî kuruluş ve Tahmasb dönemi zenginleştirme --
{ kimlik:"m-010777","toprak":false,  t:"1524-01-01", b:"Kızılbaş naiplik dönemi (Tahmasb'ın çocukluğu)", gun:"1524", ic_not_gun:"1524 — yıl hassasiyeti · TDV `safeviler`, `ilhanlilar`, `kacarlar`, `zendler` … gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"siyaset", onem:3, dunya:1, kapsam:"ic",
  etiket:["siyaset","konu-siyasi"],
  d:"[Safevî] On yaşındaki I. Tahmasb adına fiilen yöneten Kızılbaş boy beyleri (Ustaclu, Şamlu, Rumlu) arasındaki kanlı iktidar kavgaları, ilk on yılı felç etti; bu deneyim Tahmasb'ı olgunluğunda merkezî otoriteyi güçlendirme siyasetine yöneltti.",
  kaynak:"Encyclopaedia Iranica, madde: ṬAHMĀSP I", yer_id:"Tebriz" },
{ kimlik:"m-011271","toprak":false,  odak_yer:["Tebriz","Kazvin","Kâşân"], t:"1555-01-01", b:"İran halı ve ipek dokuma sanayii zirveye ulaştı", gun:"1555", ic_not_gun:"1555 — yıl hassasiyeti · TDV `safeviler`, `ilhanlilar`, `kacarlar`, `zendler` … gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"kultur", onem:2, dunya:1, kapsam:"ic",
  etiket:["kultur","ekonomi","konu-ekonomi","konu-kultur","konu-sanayi"],
  d:"[Safevî] I. Tahmasb döneminde saray atölyelerinde üretilen İran halıları (bugün Ardebil Halısı gibi örnekleriyle dünya müzelerinde), Safevî sanatının ve ekonomisinin Avrupa'ya kadar ulaşan itibarının simgesi oldu.",
  kaynak:"Encyclopaedia Iranica, madde: CARPETS", kapsam_genis:true },
{ kimlik:"m-011613","toprak":false,  t:"1576-08-11", b:"II. İsmail'in kısa ve kanlı saltanatı başladı", tur:"hukumdar", onem:2, dunya:1, kapsam:"ic",
  etiket:["siyaset","konu-siyasi","konu-hanedan"],
  d:"[Safevî] I. Tahmasb'ın ölümünün ardından tahta çıkan İsmail, kardeşlerinin çoğunu katlettirdi ve On İki İmam Şiîliği'ni gevşetip Sünni-Şiî uzlaşması arayan tartışmalı bir dinî siyaset denedi; bir buçuk yıl sonra şüpheli koşullarda öldü.",
  kaynak:"Encyclopaedia Iranica, madde: ESMĀʿĪL II", yer_id:"Kazvin" },

// -- E eki: Şah Abbas dönemi zenginleştirme --
{ kimlik:"m-011905","toprak":false,  t:"1598-01-01", b:"İngiliz Sherley kardeşlerin İsfahan'a gelişi — Avrupa diplomasisi", gun:"1598", ic_not_gun:"1598 — yıl hassasiyeti · TDV `safeviler`, `ilhanlilar`, `kacarlar`, `zendler` … gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"diplomasi", onem:2, dunya:2, kapsam:"dis",
  etiket:["diplomasi","konu-diplomasi"],
  d:"[Safevî] İngiliz maceracı kardeşler Anthony ve Robert Sherley, Şah Abbas'ın sarayına gelip Safevî ordusunun Avrupa tarzı topçu ve tüfekli birliklerle modernleştirilmesine danışmanlık etti; bu, İran'ın Avrupa devletleriyle doğrudan askerî-diplomatik temasının erken örneklerinden biridir.",
  kaynak:"Encyclopaedia Iranica, madde: SHERLEY BROTHERS", yer_id:"Isfahan" },
{ kimlik:"m-012144","toprak":false,  odak_yer:["Van","Revan","Kars"], t:"1615-04-23", ic_not_t:"KUTU-H7-1015 (0068/H-0006): eski t 1618-09-26 — Serav ANTLAŞMASININ günüydü, savaşın yeniden alevlenişi değil. Başlangıç TDV mehmed-pasa-damad: Şark seferine memur sadrazam '23 Rebîülevvel 1024’te (23 Nisan 1615) Üsküdar’a geçti'.", b:"Osmanlı-Safevî Savaşı (Nasuh Paşa sonrası) yeniden alevlendi", tur:"savas", onem:3, dunya:2, kapsam:"dis",
  etiket:["askeri","savas","konu-askeri"],
  d:"[Safevî] 1612 Nasuh Paşa Antlaşması'nın kısa ömürlü barışının ardından savaş yeniden başladı; Şah Abbas'ın orduları Van ve Kars bölgesinde yeni kazanımlar elde etti, 1618 Serav Antlaşması'yla sınır büyük ölçüde korunarak barış yeniden tesis edildi.",
  kaynak:"Encyclopaedia Iranica, madde: OTTOMAN-PERSIAN RELATIONS", kapsam_genis:true },
{ kimlik:"m-011938","toprak":false,  odak_yer:["Isfahan","Reşt"], t:"1600-01-01", b:"İpek ticareti devlet tekeline alındı", gun:"1600", ic_not_gun:"1600 — yıl hassasiyeti · TDV `safeviler`, `ilhanlilar`, `kacarlar`, `zendler` … gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"ekonomi", onem:2, dunya:1, kapsam:"ic",
  etiket:["ekonomi","konu-ekonomi"],
  d:"[Safevî] Şah Abbas, Gîlân ve Mâzenderân'ın ham ipek üretimini devlet tekeline alıp Avrupa (özellikle İngiliz ve Hollanda Doğu Hindistan şirketleri) ile doğrudan ticaret anlaşmaları yaptı; bu, Safevî hazinesinin en büyük gelir kaynaklarından birini oluşturdu.",
  kaynak:"Encyclopaedia Iranica, madde: SILK TRADE", kapsam_genis:true },

// -- F eki: gerileyiş döneminin zenginleştirilmesi --
{ kimlik:"m-012515","toprak":true,  t:"1649-01-01", b:"Kandehar'ın Babürlülerden geri alınması", gun:"1649", ic_not_gun:"1649 — yıl hassasiyeti · TDV `safeviler`, `ilhanlilar`, `kacarlar`, `zendler` … gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"toprak-kazanc", onem:2, dunya:2, kapsam:"dis",
  etiket:["askeri","toprak","konu-askeri"],
  d:"[Safevî] Şah Abbas II, stratejik önemi büyük Kandehar kalesini Babür İmparatorluğu'ndan geri aldı; şehir üç kez el değiştirdiği bu uzun rekabetin ardından Safevî'de kalıcı olarak kaldı — Nadir Şah döneminde bile Afgan isyanının çıkış noktası olacaktı.",
  kaynak:"Encyclopaedia Iranica, madde: KANDAHAR", yer_id:"Eski Kandehar (Şehr-i Köhne)" },
{ kimlik:"m-012677","toprak":false,  t:"1666-01-01", b:"Kaşan-İsfahan bölgesinde veba salgını", gun:"1666", ic_not_gun:"1666 — yıl hassasiyeti · TDV `safeviler`, `ilhanlilar`, `kacarlar`, `zendler` … gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"diger", onem:1, dunya:1, kapsam:"ic",
  etiket:["diger","afet","afet-kitlik","afet-salgin"],
  d:"[Safevî] 17. yüzyılın ikinci yarısında ülkeyi aralıklarla vuran veba ve kıtlık dalgaları, sarayın içine kapanıklığıyla birleşerek nüfus ve tarımsal üretimde gerilemeye katkıda bulundu; bu dönem İran tarihyazımında \"sessiz çöküş\"ün arka planı olarak anılır.",
  kaynak:"Encyclopaedia Iranica, madde: SAFAVID DYNASTY", yer_id:"Isfahan" },
{ kimlik:"m-013046","toprak":false,  odak_yer:["Kandehar","Kirman"], t:"1699-01-01", b:"Belûc ve Afgan sınır boylarında merkezî otoritenin zayıflaması", gun:"1699", ic_not_gun:"1699 — yıl hassasiyeti · TDV `safeviler`, `ilhanlilar`, `kacarlar`, `zendler` … gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"idari", onem:2, dunya:1, kapsam:"ic",
  etiket:["idari","konu-idari"],
  d:"[Safevî] Şah Sultan Hüseyin döneminde doğu sınırındaki Gilzai ve Abdâlî Afgan kabileleri üzerindeki merkezî denetim iyice zayıfladı; bu boşluk on yıl içinde Mir Veys'in isyanına ve nihayetinde 1722 İsfahan işgaline giden yolu açtı.",
  kaynak:"Encyclopaedia Iranica, madde: AFGHANISTAN v. AFGHANS IN SAFAVID PERIOD", kapsam_genis:true },

// -- G eki: Nadir Şah ve Afşar dönemi zenginleştirme --
{ kimlik:"m-013415","toprak":false,  odak_yer:["Hemedan","Tebriz"], t:"1730-01-01", b:"Osmanlı ile savaş yeniden başladı (1736'ya dek, aralıklı)", gun:"1730", ic_not_gun:"1730 — yıl hassasiyeti · TDV `iran`, `ilhanlilar`, `safeviler`, `kacarlar` … gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"savas", onem:3, dunya:3, kapsam:"dis",
  etiket:["askeri","savas","konu-askeri"],
  d:"[Afşar / geçiş dönemi] Nadir'in İran'ı toparlama sürecinde Osmanlı, batı eyaletlerindeki (Hemedan, Kirmanşah, Tebriz) işgalini korumaya çalıştı; Nadir'in art arda kazandığı zaferlerle bu topraklar adım adım geri alındı ve 1736'da Kerden'de teyit edilen sınıra dönüldü.",
  kaynak:"Encyclopaedia Iranica, madde: OTTOMAN-PERSIAN RELATIONS", kapsam_genis:true },
{ kimlik:"m-013513","toprak":true,  t:"1738-03-24", b:"Kandehar'ın fethi — Afgan meselesinin kapanması", tur:"toprak-kazanc", onem:3, dunya:2, kapsam:"dis",
  etiket:["askeri","toprak","konu-askeri"],
  d:"[Afşar] Nadir Şah, uzun bir kuşatmanın ardından Gilzai Afganlarının son kalesi Kandehar'ı ele geçirdi; bu zafer, 1709'dan beri süren \"Afgan meselesi\"ni kapatıp Nadir'e Hindistan seferi için doğu sınırını güvence altına aldı.",
  kaynak:"Encyclopaedia Iranica, madde: NADIR SHAH AFSHAR", yer_id:"Eski Kandehar (Şehr-i Köhne)" },
{ kimlik:"m-013562","toprak":false,  t:"1741-01-01", b:"Rıza Kulı Mirza'nın kör edilmesi", gun:"1741", ic_not_gun:"1741 — yıl hassasiyeti · TDV `iran`, `ilhanlilar`, `safeviler`, `kacarlar` … gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"diger", onem:3, dunya:1, kapsam:"ic",
  etiket:["siyaset","konu-siyasi"],
  d:"[Afşar] Nadir Şah, kendisine suikast girişiminden şüphelendiği veliaht oğlu Rıza Kulı Mirza'yı kör ettirdi; bu olay Nadir'in son yıllarındaki artan zulüm ve paranoyanın dönüm noktası, hânedanın ardıl krizinin de doğrudan sebebi sayılır.",
  kaynak:"Encyclopaedia Iranica, madde: NADIR SHAH AFSHAR", yer_id:"Derbend" },

{ kimlik:"m-013905","toprak":false,  t:"1775-04-16", b:"Zend kuvvetleri (Sâdık Han) Basra'yı kuşattı", tur:"savas", onem:3, dunya:2, kapsam:"dis",
  etiket:["askeri","savas","konu-askeri"],
  d:"[Zend] Kerim Han'ın kardeşi Sadık Han komutasındaki Zend ordusu, Osmanlı'ya ait Basra'yı uzun bir kuşatmanın ardından kuşattı; şehir 1776'da düşüp dört yıl (1779'a kadar) Zend idaresinde kaldı — Nadir Şah sonrası İran'ın hâlâ bölgesel bir askerî güç olduğunu gösteren nadir örneklerden biri.",
  kaynak:"Encyclopaedia Iranica, madde: KARIM KHAN ZAND", yer_id:"Basra" },
{ kimlik:"m-013923","toprak":true,  t:"1776-04-16", b:"Zend, Basra'yı ele geçirdi", tur:"savas", onem:3, dunya:2, kapsam:"dis",
  etiket:["askeri","savas","konu-askeri"],
  d:"[Zend] Kerim Han'ın kardeşi Sadık Han komutasındaki Zend ordusu, Osmanlı'ya ait Basra'yı uzun bir kuşatmanın ardından ele geçirdi; şehir dört yıl (1779'a kadar) Zend idaresinde kaldı — Nadir Şah sonrası İran'ın hâlâ bölgesel bir askerî güç olduğunu gösteren nadir örneklerden biri.",
  kaynak:"Encyclopaedia Iranica, madde: KARIM KHAN ZAND", yer_id:"Basra" },

// -- I/J eki: Kaçar 19. yy detaylandırma (Babî hareketi, Herat, reformlar) --
{ kimlik:"m-015378","toprak":false,  t:"1844-05-23", b:"Bâb'ın (Seyyid Ali Muhammed Şirazi) davasını ilan etmesi", tur:"din", onem:3, dunya:2, kapsam:"ic",
  etiket:["din","siyaset","konu-siyasi","konu-din"],
  d:"[Kaçar] Şîraz'lı genç tüccar Seyyid Ali Muhammed, kendini \"Bâb\" (kapı) ilan ederek yeni bir dinî hareket başlattı; hareket hızla Kaçar İran'ında geniş bir taraftar kitlesi buldu ve devlet-ulemâ ittifakının en ciddi dinî meydan okumalarından biri hâline geldi — sonradan dünya çapında yayılacak Bahâî inancının da kökeni sayılır.",
  kaynak:"Encyclopaedia Iranica, madde: BAB, SAYYED ʿALI MOHAMMAD SHIRAZI", yer_id:"Şiraz" },
{ kimlik:"m-015507","toprak":false,  t:"1850-07-09", b:"Bâb'ın idamı — Babî isyanlarının bastırılması", tur:"diger", onem:3, dunya:1, kapsam:"ic",
  etiket:["din","isyan","konu-kisiler","konu-isyan","konu-din"],
  d:"[Kaçar] Emîr Kebîr'in emriyle Bâb, Tebriz'de kurşuna dizilerek idam edildi; bu, birkaç yıl süren Babî ayaklanmalarının (Mazenderan, Zencan, Nîrîz) da kanlı biçimde bastırılmasının bir parçasıydı ve 1852'de şaha yönelik bir Babî suikast girişimiyle (başarısız) devam eden bir gerilim dönemini kapattı.",
  kaynak:"Encyclopaedia Iranica, madde: BAB, SAYYED ʿALI MOHAMMAD SHIRAZI", yer_id:"Tebriz" },
{ kimlik:"m-015247","toprak":false,  t:"1837-11-23", b:"Birinci Herat kuşatması (1838'e dek)", tur:"savas", onem:2, dunya:2, kapsam:"dis",
  etiket:["askeri","savas","konu-askeri"],
  d:"[Kaçar] Muhammed Şah, tarihsel olarak İran'ın parçası sayılan Herat'ı geri almak için kuşattı; İngiltere'nin diplomatik ve askerî baskısı (Basra Körfezi'nde Harg Adası'nı işgali) üzerine kuşatma kaldırıldı — 1856'daki ikinci ve son Herat çatışmasının provası.",
  kaynak:"Encyclopaedia Iranica, madde: HERAT vi. THE HERAT QUESTION", yer_id:"Herat" },
{ kimlik:"m-015524","toprak":false,  t:"1851-12-28", b:"Dâru'l-Fünûn açıldı", tur:"reform", onem:3, dunya:1, kapsam:"ic",
  etiket:["reform","bilim","konu-bilim","konu-islahat"],
  d:"[Kaçar] Emîr Kebîr'in kurduğu Dâru'l-Fünûn, Avrupalı hocaların ders verdiği İran'ın ilk modern yükseköğretim kurumu olarak Tahran'da açıldı; askerî, tıbbi ve mühendislik eğitimi vererek modern İran bürokrasisinin ve ordusunun ilk kadrolarını yetiştirdi.",
  kaynak:"Encyclopaedia Iranica, madde: DĀR AL-FONUN", yer_id:"Tahran" },
{ kimlik:"m-016019","toprak":false,  odak_yer:["Tahran"], t:"1873-01-01", b:"Nâsırüddin Şah'ın ilk Avrupa seyahati", gun:"1873", ic_not_gun:"1873 — yıl hassasiyeti · TDV `kacarlar`, `ilhanlilar`, `safeviler`, `zendler` … gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"diplomasi", onem:2, dunya:1, kapsam:"dis",
  etiket:["diplomasi","kultur","konu-diplomasi","konu-kultur"],
  d:"[Kaçar] Nâsırüddin Şah, bir İran hükümdarının Avrupa'ya yaptığı ilk resmî seyahatte Rusya, Almanya, İngiltere ve Fransa'yı ziyaret etti; seyahat notları İran'da yayımlanarak aydınlar arasında Batı'yla karşılaştırmalı bir modernleşme tartışmasını ateşledi.",
  kaynak:"Encyclopaedia Iranica, madde: NĀṢER-AL-DIN SHAH QAJAR ii. TRAVEL DIARIES", kapsam_genis:true },
{ kimlik:"m-016504","toprak":false,  t:"1896-01-01", b:"Müzafferüddin Şah tahta çıktı — mali kriz derinleşti", gun:"1896", ic_not_gun:"1896 — yıl hassasiyeti · TDV `kacarlar`, `ilhanlilar`, `safeviler`, `zendler` … gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"hukumdar", onem:2, dunya:1, kapsam:"ic",
  etiket:["siyaset","ekonomi","konu-siyasi","konu-hanedan","konu-ekonomi"],
  d:"[Kaçar] Zayıf sağlıklı ve savurgan Muzafferüddin Şah'ın saltanatı, Avrupa'ya (özellikle Rusya'ya) yapılan büyük borçlanmalarla devlet maliyesini iyice çıkmaza soktu; bu mali kriz 1905-1906 Meşrutiyet hareketinin ekonomik arka planını oluşturdu.",
  kaynak:"Encyclopaedia Iranica, madde: MOẒAFFAR-AL-DIN SHAH QAJAR", yer_id:"Tebriz" },

// -- K eki: Meşrutiyet ve son dönem detaylandırma --
{ kimlik:"m-016724","toprak":false,  t:"1908-01-01", b:"Sattâr Han'ın Tebriz direnişi (1909'a dek)", gun:"1908", ic_not_gun:"1908 — yıl hassasiyeti · TDV `kacarlar`, `ilhanlilar`, `safeviler`, `zendler` … gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"isyan", onem:4, dunya:2, kapsam:"ic",
  etiket:["isyan","askeri","konu-askeri","konu-isyan"],
  d:"[Kaçar] Muhammed Ali Şah'ın \"küçük istibdat\"ına karşı Tebriz'de Sattâr Han önderliğinde başlayan silahlı direniş, on bir ay süren bir kuşatmaya rağmen düşmedi; Tebriz'in direnişi meşrutiyetçilerin Tahran'ı geri almasının moral ve askerî omurgasını oluşturdu — İran tarihyazımında Sattâr Han \"millî kahraman\" statüsündedir.",
  kaynak:"Encyclopaedia Iranica, madde: SATTAR KHAN", yer_id:"Tebriz" },
{ kimlik:"m-016732","toprak":false,  t:"1908-05-26", b:"Mesced-i Süleyman'da petrol bulundu", tur:"ekonomi", onem:4, dunya:3, kapsam:"dis",
  etiket:["ekonomi","konu-ekonomi"],
  d:"[Kaçar] D'Arcy imtiyazı kapsamında yapılan aramalar, Huzistan'da Mesced-i Süleyman'da ticari miktarda petrol buldu; bu keşif bir yıl sonra Anglo-Persian Oil Company'nin kurulmasına ve 20. yüzyıl boyunca İran'ın küresel enerji jeopolitiğindeki merkezî konumunun başlangıcına yol açtı.",
  kaynak:"Encyclopaedia Iranica, madde: OIL INDUSTRY i. GENERAL SURVEY", yer_kon:[31.9354,49.3034] },
{ kimlik:"m-016756","toprak":false,  odak_yer:["Ahvaz","Abâdân"], t:"1909-04-14", b:"Anglo-Persian Oil Company kuruldu", tur:"ekonomi", onem:3, dunya:3, kapsam:"dis",
  etiket:["ekonomi","konu-ekonomi"],
  d:"[Kaçar] Mesced-i Süleyman keşfinin ardından kurulan şirket (bugünkü BP'nin atası), İran petrolünün işletilmesini uzun on yıllar boyunca İngiliz kontrolüne verdi; bu, 1951 millîleştirme krizine kadar uzanacak bir egemenlik tartışmasının başlangıcıdır.",
  kaynak:"Encyclopaedia Iranica, madde: ANGLO-PERSIAN OIL COMPANY", kapsam_genis:true },
{ kimlik:"m-017036","toprak":false,  t:"1915-01-01", b:"Kafkas-İran cephesinde Osmanlı-Rus çatışmaları", gun:"1915", ic_not_gun:"1915 — yıl hassasiyeti · TDV `kacarlar`, `ilhanlilar`, `safeviler`, `zendler` … gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"savas", onem:3, dunya:3, kapsam:"dis",
  etiket:["askeri","savas","konu-askeri"],
  d:"[Kaçar] Tarafsızlığını ilan etmiş İran'ın kuzeybatı toprakları (Urmiye, Tebriz çevresi), I. Dünya Savaşı'nın Kafkas Cephesi'nin bir uzantısı olarak Osmanlı ve Rus orduları arasında el değiştirdi; bölgedeki Ermeni ve Süryani (Asurî) hıristiyan cemaatleri bu çatışmalardan ağır biçimde etkilendi.",
  kaynak:"Encyclopaedia Iranica, madde: WORLD WAR I", yer_id:"Urmiye" },
{ kimlik:"m-017176","toprak":false,  odak_yer:["Tahran","Tebriz","Hemedan","Meşhed"], t:"1917-01-01", b:"1917-1919 büyük kıtlığı", gun:"1917", ic_not_gun:"1917 — yıl hassasiyeti · TDV `kacarlar`, `ilhanlilar`, `safeviler`, `zendler` … gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"diger", onem:4, dunya:1, kapsam:"ic",
  etiket:["diger","ekonomi","konu-ekonomi","afet","afet-kitlik"],
  d:"[Kaçar] Savaşın yol açtığı ticaret kesintisi, ordu ikmali için el konulan tahıl stokları ve kuraklığın birleşmesiyle İran, tahminen nüfusunun beşte birini kaybettiği bir kıtlık yaşadı; bu felaket İran tarihyazımında modern dönemin en ağır insani felaketlerinden biri olarak, merkezî devletin savaş yıllarındaki tam çöküşünün kanıtı sayılır.",
  kaynak:"Encyclopaedia Iranica, madde: FAMINE ii. IN THE QAJAR PERIOD", kapsam_genis:true },
{ kimlik:"m-017558","toprak":true,  t:"1920-06-05", b:"Gîlân Sovyet Cumhuriyeti ilan edildi (Cengelî hareketi)", tur:"isyan", onem:4, dunya:2, kapsam:"ic",
  etiket:["isyan","siyaset","konu-siyasi","konu-isyan"],
  d:"[Kaçar] Mirza Kuçek Han önderliğindeki Cengelî (Jangalî) hareketi, Sovyet Rusya'nın desteğiyle Gîlân eyaletinde bir Sovyet cumhuriyeti ilan etti; hareket bir yıl içinde hem iç bölünmelerle hem de Rıza Han'ın merkezî ordusunun müdahalesiyle çöktü — merkezî devletin savaş sonrası otoritesini yeniden nasıl tesis ettiğinin ilk büyük sınavıydı.",
  kaynak:"Encyclopaedia Iranica, madde: JANGALI MOVEMENT", yer_id:"Reşt" },
{ kimlik:"m-017675","toprak":false,  odak_yer:["Muhammere","Urmiye","Selmâs (Dilman)"], t:"1922-01-01", b:"Şeyh Hazal ve Simko Kürt isyanlarının bastırılması", gun:"1922", ic_not_gun:"1922 — yıl hassasiyeti · TDV `kacarlar`, `ilhanlilar`, `safeviler`, `zendler` … gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"isyan", onem:3, dunya:1, kapsam:"ic",
  etiket:["isyan","askeri","konu-askeri","konu-isyan","konu-din"],
  d:"[Kaçar] Rıza Han'ın komutasındaki yeni merkezî ordu, Huzistan'da yarı bağımsız Şeyh Hazal'ı ve kuzeybatıda Simko Şikak'ın Kürt isyanını bastırarak eyaletler üzerindeki merkezî denetimi yeniden kurdu; bu askerî başarılar Rıza Han'ın 1921 darbesinden sonraki iktidarını pekiştiren temel dayanaklardan biriydi.",
  kaynak:"Encyclopaedia Iranica, madde: REZA SHAH", kapsam_genis:true },

];
