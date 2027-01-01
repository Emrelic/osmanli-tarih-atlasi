// =====================================================================
// SIRBİSTAN — DEVLET KRONOLOJİSİ (1. tur, 22 Ağustos 2026)
// Oturum: SIRBİSTAN KRONOLOJİ · koordinatör: OSMANGAZI
// =====================================================================
// ⚠️ HENÜZ CANLI DEĞİL. `index.html`e ve `arac/girdi.py`ye bağlanmadı;
//    koordinatör bağlar. Bu dosya `devletler.js`e DOKUNMAZ.
//
// ── KAPSAM — DÖRT KÜNYE, ÜÇ DEĞİL ─────────────────────────────────────
// Şartname üç künyeden bahsediyordu (sirbistan-nemanjic · sirbistan-
// prensligi · sirbistan-kralligi); ölçüm DÖRDÜNCÜSÜNÜ buldu ve
// koordinatöre bildirildi (M-1020): `sirp-despotlugu` (1402-1459-06-20).
// Dördünün `devletler.js`teki `ozet` alanları birbirini açıkça zincirler
// ("Devam: bkz. [[sirp-despotlugu]]" → "...4 asırlık kopukluk var" →
// [1459-1804 BOŞLUK, KASITLI — Osmanlı doğrudan idaresi, ayrı Sırp
// devleti yok] → sirbistan-prensligi → sirbistan-kralligi). Bu dosya
// 1217-1918 arası dört evreyi de kapsıyor.
//
// 1459-1804 arası (345 yıl) için ayrı bir devlet kimliği YOKTUR ve
// KASITLI: `sirp-despotlugu` künyesinin kendi özeti "modern Sırbistan'la
// 4 asırlık kopukluk var" diyor. Bu pencerede yazılan maddeler (Peç
// Patrikliği, Büyük Göç, Belgrad Antlaşması) Sırp bakış açısından
// önemlidir ama bir SIRP DEVLETİ yoktur — metnin kendisi bunu açıkça
// söylüyor, `d:` alanına devlet uydurulmadı.
//
// ── ŞEMA ÇELİŞKİSİ — bildirildi (M-1022), KORPUS GELENEĞİ izlendi ─────
// Şartname `d:` alanını "devlet kimliği" olarak tanımlıyordu. Var olan
// 25 `kronoloji_*.js` dosyasının TAMAMI tarandı: `d:` HİÇBİRİNDE devlet
// kimliği değil, 2-4 cümlelik AÇIKLAMA METNİDİR (olaylar*.js'teki `d:`
// ile aynı gelenek) ve `arac/denetle_kronoloji.py` bu alanı hiç
// denetlemiyor. Bu dosya KORPUS GELENEĞİNE uydu: `d:` açıklama metni,
// hangi Sırp siyasi yapısının (Nemanjić / Despotluk / devletsiz-Osmanlı
// dönemi / Prenslik / Krallık) geçerli olduğu METNİN İÇİNDE açıkça
// belirtiliyor.
//
// ── `dunya` ALANI — PAYLAŞILAN OLAYLARDA DEVRALINDI ───────────────────
//   1389-06-15 I. Kosova Savaşı        dunya:4  (kronoloji_bizans.js)
//   1448-10-17 II. Kosova Savaşı       dunya:3  (kronoloji_macaristan.js)
//   1739-09-18 Belgrad Antlaşması      dunya:3  (kronoloji_habsburg.js)
//     ⚠️ kronoloji_kirim.js AYNI olaya dunya:2 veriyor — İKİ DOSYA
//     BİRBİRİYLE ÇELİŞİYOR (benim yazdığım değil, var olan bir kusur).
//     Bildirildi (M-1021); habsburg'un değeri alındı çünkü coğrafi
//     bağlam (Balkan/Tuna sınırı) oraya daha yakın.
//   1829-09-14 Edirne Antlaşması       dunya:3  (kronoloji_rusya.js)
//   1878-03-03 Ayastefanos Antlaşması  dunya:3  (kronoloji_rusya.js)
//   1878-07-13 Berlin Antlaşması       dunya:4  (kronoloji_rusya.js ·
//                                       kronoloji_almanya.js ·
//                                       kronoloji_habsburg.js ·
//                                       kronoloji_ingiltere.js — DÖRDÜ
//                                       DE 4'te birleşiyor)
//   1908-10-06 Bosna-Hersek ilhak krizi dunya:4 (kronoloji_habsburg.js)
//     ⚠️ habsburg dosyası bu günü "GÜN DOĞRULANMADI" diye işaretlemiş;
//     aynı çekince burada da taşınıyor.
//
// ── TARİH ÇELİŞKİLERİ — bildirildi (M-1021), TDV/araştırılmış tarih
//    kullanıldı, düzeltme BU DOSYADA YAPILMADI (devletler.js ve
//    olaylar_ek.js benim dosyam değil) ────────────────────────────────
//   Semendire'nin ilk düşüşü: devletler.js `1439-08-18` diyor,
//     olaylar_ek.js `1439-08-27` diyor. Duşan-dönemi tarihleri
//     (1346-04-16 · 1355-12-20 · 1371-09-26) devletler.js'te akademik
//     literatürle BİREBİR eşleştiği için o künyenin dikkatle
//     araştırıldığı görüldü ⇒ burada devletler.js'in `1439-08-18`
//     tarihi kullanıldı.
//   Özerklik fermanı: devletler.js `sirbistan-prensligi` künyesi
//     `1830-08-30` diyor; TDV `sirbistan` maddesinin kendi cümlesi
//     "17 Ekim 1830'da verilen bir imtiyaz fermanıyla Sırplar muhtar
//     bir idare elde etti" diyor. `CLAUDE.md §4`: TDV çelişirse TDV
//     esastır ⇒ bu dosyada `1830-10-17` kullanıldı.
//
// ── KAYNAK (`CLAUDE.md §4`) ────────────────────────────────────────────
// TDV birincil, HTTP koduyla ve gövde okunarak doğrulandı:
//   CANLI (200, gövde okundu) → sirbistan · kosova · semendire ·
//     belgrad · nis · uskup · karadag · berlin-antlasmasi ·
//     ayastefanos-antlasmasi
//   ÖLÜ (302) → karayorgi · milos-obrenovic · karadorde-petrovic ·
//     obrenovic · birinci-sirp-isyani · ikinci-sirp-isyani ·
//     stefan-dusan · sirp-despotlugu · nemanya · lazar-hrebeljanovic ·
//     pec-patrikligi
//   ⇒ Sırp hükümdar/isyan liderleri için TDV'nin müstakil maddesi YOK;
//     anlatı genel `sirbistan` maddesine dağılmış (macaristan.js'teki
//     Hunyadi János vakasının aynısı). `kaynak:` alanına `TDV \`sirbistan\`
//     ...` diye yazıldı.
// TDV'nin kapsamadığı ayrıntılar (1594 Banat ayaklanması BULUNAMADI —
// dahil edilmedi; 1903 Mayıs Darbesi TDV'de yok, akademik kaynağa
// dayandı) `CLAUDE.md §4`teki "taneciklik boşluğu" kuralına göre
// işaretlendi: standart akademik referans (B. Jelavich, "History of the
// Balkans", Cambridge University Press, 1983 — 19. yüzyıl Sırp
// tarihinin standart İngilizce el kitabı) kullanıldı, `kaynak:` alanında
// AÇIKÇA belirtildi.
//
// ── YOĞUNLUK — kota DEĞİL ──────────────────────────────────────────────
// 1594 Banat ayaklanması ve 1833 altı nahiye ilhakı gibi bazı bilinen
// olaylar bu turda BULUNAMADI/atlandı (kaynak hızlı doğrulanamadı);
// dolgu yapılmadı, sayı kaynağın verdiği kadar.
// =====================================================================

window.KRONOLOJI_SIRBISTAN = [

// ───────────────────────── NEMANJİÇ KRALLIĞI/İMPARATORLUĞU (1217-1402)

{ taraflar: ["sirbistan-nemanjic"], kimlik:"m-006620","toprak":true,  t:"1217-01-01", b:"Sırbistan Krallığı ilan edildi (Stefan İlk-Taçlı)", tur:"kurulus",
  onem:5, dunya:2, kapsam:"ic", etiket:["kurulus","siyaset","konu-siyasi"],
  yer_id:"",
  d:"Stefan Nemanja'nın oğlu Stefan, papadan aldığı taçla kendini kral ilan etti ve Nemanjić hanedanının krallığını kurdu.", ic_not_d:"Bu tarih Sırp devlet geleneğinin başlangıcı sayılır ve devletler.js'teki `sirbistan-nemanjic` künyesinin f: tarihidir.",
  kaynak:"TDV `sirbistan`: '1217'de burada Sırbistan Krallığı ilân edildi.'" },

{ kimlik:"m-008189","toprak":false,  taraflar:["sirbistan-nemanjic"], t:"1331-01-01", b:"Stefan Duşan tahta çıktı", tur:"hukumdar",
  onem:4, dunya:1, kapsam:"ic", etiket:["hukumdar","konu-hanedan"],
  yer_id:"",
  d:"Stefan Duşan'ın tahta çıkışıyla Sırp Krallığı'nın en geniş sınırlarına ulaşacağı ve imparatorluğa dönüşeceği dönem başladı; Bizans'ın Balkanlar'daki zayıflığından yararlanarak Makedonya, Epir ve Teselya'ya doğru genişledi.",
  kaynak:"TDV `sirbistan` — genel hanedan anlatısı", ic_not_kaynak:"tahta çıkış yılı devletler.js `sirbistan-nemanjic` künyesiyle doğrulandı." },

{ taraflar: ["sirbistan-nemanjic"], kimlik:"m-008378","toprak":true,  t:"1346-04-16", b:"Duşan imparatorluk tacı giydi (Üsküp meclisi)", tur:"hukumdar",
  onem:5, dunya:3, kapsam:"dis", etiket:["hukumdar","siyaset","konu-siyasi","konu-hanedan"],
  yer_id:"Üsküp",
  d:"Duşan kendini 'Sırpların ve Rumların çarı' ilan ederek Bizans'a rakip bir imparatorluk kurdu, başkentini Serez'e taşıdı. Taç giyme töreni 16 Nisan 1346 Paskalya günü Üsküp'te yapıldı.", ic_not_d:"TDV maddesi olayı '1345'te' verip gün belirtmiyor; taç giyme töreninin gününü (Paskalya, 16 Nisan 1346, Üsküp) standart akademik literatür kesinleştiriyor.",
  kaynak:"TDV `sirbistan`: '1345'te kendisini Sırplar'ın ve Yunanlılar'ın çarı ve hükümdarı ilân etti.' Gün: akademik (J.V.A. Fine, The Late Medieval Balkans, 1994)", ic_not_kaynak:"devletler.js künyesiyle de örtüşüyor.", ic_not_ikiz:"IKIZ-3112: devletler.js 1346-04-16 «Üsküp'te resmî imparatorluk tacı giydi, başkenti Serez'e taşıdı» kaydı bu maddeyle aynı olaydı, buraya birleştirildi. Birleşen kaydın kaynağı: Hrvatska enciklopedija (Leksikografski zavod Miroslav Krleža), madde: stefan-dusan, https://www.enciklopedija.hr/clanak/stefan-dusan (19.12.2026 okundu). Kaynağın verdiği: 1346, Paskalya günü (Üsküp'te taç; Paskalya gününün takvim karşılığı kaynakta verilmiyor) · 30.12.2026 gün teyidi: Pravoslavnaya Entsiklopediya, «Serbskaya pravoslavnaya tserkov», https://www.pravenc.ru/text/2662564.html — 16 Nisan 1346 (Paskalya)" },

{ taraflar: ["sirbistan-nemanjic"], kimlik:"m-008523","toprak":true,  t:"1355-12-20", b:"Duşan'ın ani ölümü, imparatorluğun parçalanması başladı", tur:"bolunme",
  onem:4, dunya:2, kapsam:"ic", etiket:["olum","bolunme","konu-siyasi","konu-kisiler"],
  yer_id:"",
  d:"Duşan'ın beklenmedik ölümüyle güçlü merkezî otorite çöktü; imparatorluk bölgesel beyliklere (Vukašin Mrnjavčević, Lazar Hrebeljanović ve diğerleri) parçalanmaya başladı. Bu parçalanma on altı yıl sonra Çirmen'de, otuz dört yıl sonra Kosova'da Osmanlı karşısındaki toplu direnç zaafının temelini oluşturdu.",
  kaynak:"TDV `sirbistan`: devletin '...Duşan'ın ölümüyle parçalandı'; gün akademik literatürle doğrulandı.", ic_not_kaynak:"(devletler.js `sirbistan-nemanjic` özeti)", odak_yer:["Serez"], ic_not_ikiz:"IKIZ-3112: devletler.js 1355-12-20 «Duşan'ın ani ölümüyle imparatorluk parçalanmaya başladı» kaydı bu maddeyle aynı olaydı, buraya birleştirildi. Birleşen kaydın kaynağı: Hrvatska enciklopedija (Leksikografski zavod Miroslav Krleža), madde: stefan-dusan, https://www.enciklopedija.hr/clanak/stefan-dusan · 30.12.2026: Pravoslavnaya Entsiklopediya «Nemaniçi» 20(?).12.1355 verir (soru işaretli) arandı, gün bulunamadı" },

{ taraflar: ["osmanli", "sirbistan-nemanjic"], kimlik:"m-008688", t:"1371-09-26", b:"Çirmen (Meriç) Savaşı — ağır yenilgi", tur:"savas",
  onem:4, dunya:3, kapsam:"dis", etiket:["savas","konu-askeri"],
  yer_id:"Çirmen",
  d:"Parçalanmış Sırp beylikleri Vukašin ve Uglješa kardeşlerin ordusu, Meriç nehri kıyısında Osmanlı akıncı kuvvetlerine ağır bir yenilgiye uğradı; Makedonya'daki Sırp direnişinin belkemiği burada kırıldı ve Kosova'ya giden yol açıldı.",
  kaynak:"TDV `sirbistan`: '1371 Çirmen ve 1389 Kosova savaşları ile Osmanlı ordularına karşı yenilgiye uğrayan Sırplar...' Gün akademik kaynaktan (26 Eylül 1371, standart tarih).", ic_not_ikiz:"IKIZ-3112: devletler.js 1371-09-26 «Çirmen (Meriç) Savaşı'nda ağır yenilgi» kaydı bu maddeyle aynı olaydı, buraya birleştirildi." },

{ taraflar: ["osmanli", "sirbistan-nemanjic"], kimlik:"m-008902","toprak":true, yer_id:"Kosova Ovası (Kosovo Polje)",  t:"1389-06-15", b:"I. Kosova Savaşı — Balkan ittifakı yenildi, I. Murad ve Knez Lazar öldü", tur:"savas",
  onem:5, dunya:4, kapsam:"dis", etiket:["savas","ittifak","konu-askeri","konu-diplomasi"],
  
  d:"Knez Lazar önderliğindeki Balkan ittifakı Kosova Ovası'nda I. Murad karşısında yenildi; I. Murad savaş meydanında öldürüldü, Lazar da esir düşüp idam edildi. Sırp beyleri Osmanlı üstünlüğünü Çirmen yenilgisinden (1371) sonra zaten tanımıştı.", ic_not_d:"Yenilgiyle Sırp Krallığı Osmanlı'ya haraca bağlandı ve bu tarih Sırp millî hafızasında (Kosova destanı, Vidovdan/Aziz Vitus günü anması) merkezi bir yer tutar. dunya puanı kronoloji_bizans.js'teki aynı olayla eşleştirildi.",
  kaynak:"TDV `kosova`: 'Osmanlılar Balkanlar'da daha kalıcı olarak yerleşmiş ve Sırp Krallığı Osmanlı tâbiiyetine girmişti.' · TDV kosova-savaslari (F. Emecen) https://islamansiklopedisi.org.tr/kosova-savaslari · TDV bayezid-i (H. İnalcık) https://islamansiklopedisi.org.tr/bayezid-i", ic_not_ikiz:"IKIZ-3112: devletler.js 1389-06-15 «I. Kosova Savaşı; Osmanlı hâkimiyeti daha Çirmen zaferinden sonra kabul edilmişti» kaydı bu maddeyle aynı olaydı, buraya birleştirildi. ic_not: BALKAN-DUZELTME-1208: eski b: «I. Kosova Savaşı sonrası Osmanlı'ya haraca bağlandı». Yeni b yukarıda; t değişmedi (savaş günü). Gerekçe: TDV kosova-savaslari «Çirmen zaferinden sonra I. Murad’ın baskısı karşısında onun hâkimiyetini kabul etmek zorunda kaldı»; Stefan Lazareviç antlaşmasının günü verilmiyor (TDV bayezid-i), 15 Haziran'a bağlanamaz.", ic_not_b:"SART-3112: eski b: «I. Kosova Savaşı — Sırp Krallığı Osmanlı tâbiiyetine girdi». ÇELİŞKİ: TDV kosova tâbiiyeti bu savaşa bağlar; TDV kosova-savaslari (F. Emecen) hâkimiyetin Çirmen'den (1371) sonra kabul edildiğini yazar. Gövde Emecen'i izler, başlık onunla uyumlu hâle getirildi (Ç-KOSOVA-TABILIK)." },

// ───────────────────────── SIRP DESPOTLUĞU (1402-1459)

{ taraflar: ["sirp-despotlugu"], "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] TDV `sirbistan` genel anlatısı + akademik (Fine, The Late Medieval Balkans) — gün TDV'de verilmiyor, YYYY-01-01.", kimlik:"m-009092","toprak":true, t:"1402-01-01", b:"Sırp Despotluğu'nun kuruluşu (Stefan Lazareviç)", tur:"kurulus",
  onem:4, dunya:2, kapsam:"ic", etiket:["kurulus","siyaset","konu-siyasi"],
  yer_id:"",
  d:"Ankara Savaşı'nda (1402) Osmanlı yenilgisinin doğurduğu Fetret Devri'nden yararlanan Stefan Lazareviç, Bizans'tan 'despot' unvanını aldı ve Sırp Despotluğu'nu kurdu; başkent sonradan Belgrad oldu. Bu, Nemanjiç krallığının Osmanlı vasallığı altında dönüşmüş devamıdır.", ic_not_d:"(devletler.js `sirp-despotlugu` künyesi)",
  kaynak:"TDV `sirbistan` genel anlatısı + akademik (Fine, The Late Medieval Balkans) — gün TDV'de verilmiyor.", odak_yer:["Belgrad"], ic_not_ikiz:"IKIZ-3112: devletler.js 1402-01-01 «Stefan Lazarević tarafından kuruldu, Osmanlı vasalı» kaydı bu maddeyle aynı olaydı, buraya birleştirildi. Birleşen kaydın kaynağı: Hrvatska enciklopedija (Leksikografski zavod Miroslav Krleža), madde: stefan-lazarevic, https://www.enciklopedija.hr/clanak/stefan-lazarevic (19.12.2026 okundu). Kaynağın verdiği: Ankara (1402) sonrası despotluk; Osmanlı vasallığından çıktı, 1403/04'te Macar himayesi [olay teyitli; tarih teyitsiz] · 30.12.2026: Hrvatska enciklopedija «Nemanjići» (yalnız 1402) arandı, gün bulunamadı" },


{ kimlik:"m-009563", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] TDV `semendire` + devletler.js `sirp-despotlugu` künyesi (1439-08-18).","toprak":true,  taraflar:["sirp-despotlugu"], t:"1439-08-27", ic_not_t:"eski gün 1439-08-18 (devletler.js künyesinden devralınmıştı); TDV semendire: 27 Ağustos 1439 (16 Rebîülevvel 843); devletler.js ve yerleşim zincirleri 08-27 (kron-balkan, 28 Eki 2026)", b:"Semendire'nin ilk düşüşü", tur:"toprak-kayip",
  onem:4, dunya:2, kapsam:"dis", etiket:["toprak-kayip","kusatma","konu-askeri"],
  yer_id:"Semendire",
  d:"II. Murad'ın kuşatmasıyla despotluğun başkenti Semendire ilk kez Osmanlı'ya düştü; Sırbistan geçici olarak doğrudan ilhak edildi. Beş yıl sonra Edirne-Segedin Antlaşması'yla iade edilecektir.", ic_not_d:"Gün devletler.js künyesinden alındı; olaylar_ek.js aynı olayı 1439-08-27 olarak veriyor — çelişki bildirildi (M-1021), düzeltme bu dosyanın kapsamı dışında.",
  kaynak:"TDV `semendire` + atlasın sirp-despotlugu kaydı (1439-08-18).", ic_not_ikiz:"IKIZ-3112: devletler.js 1439-08-27 «Semendire ilk kez Osmanlı'ya düştü» kaydı bu maddeyle aynı olaydı, buraya birleştirildi. Birleşen kaydın kaynağı: TDV: semendire: 27 Ağustos 1439 (KRONO-BALKAN-B-0929 §2)" },

{ taraflar: ["sirp-despotlugu", "osmanli", "macaristan"], "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] devletler.js `sirp-despotlugu` künyesi + TDV `semendire`.", kimlik:"m-009613","toprak":true,  t:"1444-08-15", b:"Edirne-Segedin Antlaşması ile Semendire ve despotluk toprakları iade edildi", tur:"toprak-kazanc",
  onem:3, dunya:2, kapsam:"dis", etiket:["antlasma","toprak-kazanc","konu-askeri","konu-diplomasi"],
  yer_id:"Semendire",
  d:"II. Murad ile Macar Kralı I. Ulászló arasındaki barışın bir parçası olarak Sırp Despotluğu'nun toprakları Đurađ Branković'e iade edildi; despotluk kısa bir soluklanma dönemine girdi. Bu barış aynı yıl sonunda Varna'da Macar tarafınca bozulacaktır.",
  kaynak:"atlasın sirp-despotlugu kaydı + TDV `semendire`.", ic_not_ikiz:"IKIZ-3112: devletler.js 1444-08-15 «Segedin Antlaşması ile Semendire ve despotluk toprakları geri verildi» kaydı bu maddeyle aynı olaydı, buraya birleştirildi." },

{ kimlik:"m-009656", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] kronoloji_macaristan.js (1448-10-17, dunya:3) + akademik (Fine) — despotluğun tarafsızlığı için.","toprak":false,  yer_kon:[42.63,21.12], ic_not_odak:"ODAK-3112: II. Kosova savaş alanı · konum: atlasın m-009655 maddesi", taraflar:["sirp-despotlugu"], t:"1448-10-17", b:"II. Kosova Savaşı — despotluğun tarafsızlığı", tur:"savas",
  onem:2, dunya:3, kapsam:"dis", etiket:["savas","konu-askeri"],
  yer_id:"",
  d:"Hunyadi János'un Osmanlı'ya karşı düzenlediği haçlı seferi, Sırp Despotluğu topraklarından geçerken Đurađ Branković'in desteğini alamadı; despotluk, 1444'te iade edilen topraklarını yeniden tehlikeye atmamak için tarafsız kaldı ve hatta bazı kaynaklara göre Macar ordusunun geçişini engelledi.", ic_not_d:"II. Murad'ın zaferiyle Osmanlı'nın Balkanlar'daki konumu kalıcılaştı. dunya puanı kronoloji_macaristan.js'teki aynı olayla eşleştirildi.",
  kaynak:"Fine (despotluğun tarafsızlığı için)" },

{ taraflar: ["sirp-despotlugu", "osmanli"], kimlik:"m-009812","toprak":true,  t:"1459-06-20", b:"Semendire'nin düşüşü — Sırp Despotluğu'nun sonu", tur:"son",
  onem:5, dunya:3, kapsam:"dis", etiket:["toprak-kayip","son","konu-askeri","konu-siyasi"],
  yer_id:"Semendire",
  d:"Fâtih Sultan Mehmed'in kuşatmasıyla Semendire teslim oldu ve Sırp Despotluğu ortadan kalktı; Sırbistan bir Osmanlı sancağı hâline geldi.", ic_not_d:"Bu tarihten 1804'e (Birinci Sırp Ayaklanması) kadar 345 yıl boyunca ayrı bir Sırp devleti YOKTUR — devletler.js'in kendi ifadesiyle 'modern Sırbistan'la 4 asırlık kopukluk var.'",
  kaynak:"TDV `sirbistan`: '1459'da Smederevo'nun (Semendire) ele geçirilişiyle Sırp Despotluğu ortadan kaldırıldı.'", kunye:["sirp-despotlugu"], ic_not_ikiz:"IKIZ-3112: devletler.js 1459-06-20 «Smederevo'nun düşüşüyle despotluk sona erdi» kaydı bu maddeyle aynı olaydı, buraya birleştirildi. Birleşen kaydın kaynağı: Hrvatska enciklopedija (Leksikografski zavod Miroslav Krleža), madde: srbija, https://www.enciklopedija.hr/clanak/srbija (19.12.2026 okundu). Kaynağın verdiği: 1459 (Sırp Despotluğu'nun kalan toprakları Osmanlıca alındı; gün verilmiyor) [yalnız yıl teyitli; gün teyitsiz] · 30.12.2026: Hrvatska enciklopedija «Smederevo» (yalnız 1459) arandı, gün bulunamadı ic_not: TDV teyit 30.12.2026 (KASA okudu): semendire — 20 Haziran 1459" },

// ───────────────────────── OSMANLI DOĞRUDAN İDARESİ (1459-1804) — ayrı Sırp devleti YOK

{ kimlik:"m-009851", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] TDV `sirbistan` — gün verilmiyor, YYYY-01-01.","toprak":false,  odak_yer:["Peç (Pejë)"], taraflar:["sirbistan-eyaleti"], t:"1463-01-01", b:"Peç (İpek) Patrikliği kaldırıldı", tur:"din",
  onem:3, dunya:1, kapsam:"ic", etiket:["din","konu-din"],
  yer_id:"",
  d:"Sırp Ortodoks Kilisesi'nin bağımsız patrikliği kaldırıldı; Sırp kiliseleri doğrudan Fener Rum Ortodoks Patrikhânesi'ne bağlandı. Bu dönemde Sırbistan'ın kendi devleti yoktur; kilise, Sırp kimliğinin sürdüğü tek kurumsal çatıydı.",
  kaynak:"TDV `sirbistan`.", kunye:["sirbistan-eyaleti"] },

{ kimlik:"m-011321","toprak":false,  odak_yer:["Peç (Pejë)"], taraflar:["sirbistan-eyaleti"], t:"1557-01-01", b:"Peç Patrikliği ihya edildi (Sokollu Mehmed Paşa)", tur:"din",
  onem:4, dunya:2, kapsam:"ic", etiket:["din","konu-din"],
  yer_id:"",
  d:"Sırp asıllı Sadrazam Sokollu Mehmed Paşa'nın da rolüyle, doksan dört yıl önce kaldırılmış olan Peç Patrikliği yeniden ihya edildi; ilk patrik Sokollu'nun akrabası Makarije Sokolović oldu. İhya, Sırp Ortodoks kimliğinin Osmanlı idaresi altında kurumsal olarak sürmesini sağladı.",
  kaynak:"TDV `sirbistan`: 'XVI. yüzyılın ortalarında Sokullu Mehmed Paşa'nın da rolüyle daha önce kaldırılmış olan Peç (İpek) patrikliği yeniden ihya edildi (1557).'", kunye:["sirbistan-eyaleti"] },

{ kimlik:"m-012948", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] TDV `sirbistan`: 'Osmanlılar’ın rakiplerine destek veren Patrik Arsenije III. Crnojević, 1690 yılında büyük bir grupla (Sırp kaynaklarına göre yaklaşık 37.000 Sırp ailesiyle) Kosova’yı terkederek Karlofça’ya (Karlovci) göç etti ve Avusturya imparatorunun sağladığı imtiyazla burada dinî bir merkez kurdu.' Gün verilmiyor, YYYY-01-01.","toprak":false,  odak_yer:["Peç (Pejë)","Belgrad","Varadin (Petrovaradin)"], taraflar:["sirbistan-eyaleti"], t:"1690-01-01", b:"Büyük Sırp Göçü (Arsenije III Crnojević)", tur:"toprak-kayip",
  onem:4, dunya:2, kapsam:"ic", etiket:["goc","din","konu-askeri","konu-din","konu-demografi"],
  yer_id:"",
  d:"Osmanlı-Avusturya savaşında (1683-1699) Habsburg tarafını tutan Sırplar, savaş Osmanlı lehine döndüğünde Osmanlı misillemesinden korkarak Patrik Arsenije III Crnojević önderliğinde Kosova ve çevresini terk edip kuzeye, Habsburg topraklarındaki Karlofça'ya göç etti (tahminen on binlerce aile). Göç, Kosova'nın etnik demografisini kalıcı biçimde değiştirdi ve modern Sırp-Arnavut anlaşmazlığının köklerinden biri sayılır.",
  kaynak:"TDV `sirbistan`: 'Osmanlılar’ın rakiplerine destek veren Patrik Arsenije III. Crnojević, 1690 yılında büyük bir grupla (Sırp kaynaklarına göre yaklaşık 37.000 Sırp ailesiyle) Kosova’yı terkederek Karlofça’ya (Karlovci) göç etti ve Avusturya imparatorunun sağladığı imtiyazla burada dinî bir merkez kurdu.'.", kunye:["sirbistan-eyaleti"] },


{ kimlik:"m-013777","toprak":false,  odak_yer:["Peç (Pejë)"], taraflar:["sirbistan-eyaleti"], t:"1766-01-01", b:"Peç Patrikliği kalıcı olarak kaldırıldı", tur:"din",
  onem:3, dunya:1, kapsam:"ic", etiket:["din","konu-din"],
  yer_id:"",
  d:"Peç Patrikliği bu kez kalıcı olarak kaldırıldı ve bölgedeki Sırp kiliseleri yeniden Fener Rum Ortodoks Patrikhânesi'ne bağlandı; Sırp kilisesinin kurumsal özerkliği 1832'ye (Sırp Ortodoks Kilisesi'nin özerklik kazanmasına) kadar kesintiye uğradı.",
  kaynak:"TDV `sirbistan`: '1766'da kaldırılarak bölgedeki kiliseler yeniden Fener Rum Ortodoks Patrikhânesi'ne bağlandı.'", kunye:["sirbistan-eyaleti"] },

// ───────────────────────── SIRBİSTAN PRENSLİĞİ (1804-1882) — ulusal hareket, özerklik, bağımsızlık

{ taraflar: ["sirbistan-prensligi", "osmanli"], "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] TDV `sirbistan`: '1804'te Karadjordje (Djordje Petkoviç) liderliğinde Sırp isyanı patlak verdi.' Gün: devletler.js künyesi + akademik (B. Jelavich, History of the Balkans, 1983).", kimlik:"m-014466","toprak":false, yer_id:"Orašac (Aranđelovac)",  t:"1804-02-14", b:"Birinci Sırp Ayaklanması başladı (Kara Yorgi)", tur:"isyan",
  onem:5, dunya:3, kapsam:"dis", etiket:["isyan","kurulus","konu-siyasi","konu-isyan"],
  
  d:"Belgrad sancağındaki yeniçeri (dahi) zorbalığına ve 'knezlerin katliamı'na (Seča knezova, Ocak 1804) tepki olarak Georgije Petrović (Kara Yorgi/Karadjordje) önderliğinde Orašac meclisinde ayaklanma ilan edildi.", ic_not_d:"Bu tarih devletler.js `sirbistan-prensligi` künyesinin f: tarihidir ve modern Sırp devlet sürekliliğinin başlangıcı sayılır.",
  kaynak:"TDV `sirbistan`: '1804'te Karadjordje (Djordje Petkoviç) liderliğinde Sırp isyanı patlak verdi.' Gün: akademik (B. Jelavich, History of the Balkans, 1983).", ic_not_ikiz:"IKIZ-3112: devletler.js 1804-02-14 «Birinci Sırp İsyanı (Kara Yorgi)» kaydı bu maddeyle aynı olaydı, buraya birleştirildi. Birleşen kaydın kaynağı: 30.12.2026: Larousse «Serbie : histoire», Hrvatska enciklopedija «Karađorđe», «Srpski ustanci» (yalnız 1804) arandı, gün bulunamadı · 30.12.2026: Treccani EI «Serbia» (Şubat 1804 Oraşaç toplantısı; 14 Şubat günü yok) — ay teyitli ic_not: TDV teyit 30.12.2026 (KASA okudu): sirbistan — 1804 (yıl)" },

{"kimlik":"m-014513","toprak":true,"taraflar":["sirbistan-prensligi"],"t":"1807-01-06","b":"Belgrad Kalesi’nin Sırp isyancılarca ele geçirilmesi","tur":"savas","onem":4,"dunya":2,"kapsam":"dis","etiket":["savas","toprak-kazanc","konu-askeri","konu-isyan"],"yer_id":"Belgrad","d":"Guşanç Ali’nin teslim olup gitmesinden sonra Süleyman Paşa Belgrad Kalesi’nin kapılarını yeniden kapattı. Kuşatmayı yenileyen isyancıların bir kolu 6 Ocak 1807’de ansızın kaleye girip onu ele geçirdi; 300 top isyancılara kaldı. Yıl başında Užice ve Soko kaleleri dışında bütün Belgrad paşalığı isyancıların elindeydi. Mart ayında şehirdeki Türkler toplu hâlde öldürüldü.","ic_not_d":"Eski 1806-01-01 kaynaksız yıl temsiliydi; Aslantaş «Ocak 1807», Ranke şehir 12 Aralık 1806 (m-948004) · GEZI-OSMANLI3-3012","kaynak":"G. Yakschitch, L’Europe et la résurrection de la Serbie (1907; archive.org IA41552823_0002, okundu 01.01.2027), s. 112-113 ve VI. bölüm özeti (kıyım) · L. Ranke, A History of Servia and the Servian Revolution (archive.org historyofservias00rankuoft, okundu), IX. bölüm (kıyım, Mart 1807) · TDV «sirbistan» (yıl vermeden)", "ic_not":"SIRPISYAN-0101: gün 1807-01-01 → 1807-01-06, kalenin alınışı (Yakschitch s. 112).", "kesinlik":"gun", "gun":"6 Ocak 1807", "yer":"Belgrad Kalesi, Hisarcık, Çaçak, Ćuprija"},

{ kimlik:"m-014686","toprak":true,  taraflar:["sirbistan-prensligi"], t:"1813-01-01", b:"Ayaklanmanın bastırılması, Belgrad'ın geri alınışı", tur:"savas",
  onem:4, dunya:2, kapsam:"dis", etiket:["savas","toprak-kayip","konu-askeri","konu-isyan"],
  yer_id:"Belgrad",
  d:"Bükreş Antlaşması'yla (1812) Rusya ile barışan Osmanlı Devleti, ayaklanmayı bastırmak için serbest kalan gücünü Sırbistan'a yöneltti; Belgrad yeniden ele geçirildi ve Kara Yorgi Avusturya'ya kaçtı. Doğrudan Osmanlı idaresi kısa süreliğine yeniden kuruldu; iki yıl içinde İkinci Ayaklanma patlak verecektir.",
  kaynak:"TDV `sirbistan`: '1813'te tamamıyla bastırılarak Belgrad ele geçirildi.'" },

{ taraflar: ["sirbistan-prensligi", "osmanli"], "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] TDV `sirbistan`: 'İkinci Sırp isyanı Miloş Obrenoviç isimli bir Sırp knezinin önderliğinde 1815 yılında patlak verdi.' Gün: devletler.js künyesi + akademik (Jelavich).", kimlik:"m-014770","toprak":false, yer_id:"Takova (Takovo)",  t:"1815-04-23", b:"İkinci Sırp Ayaklanması (Miloš Obrenović)", tur:"isyan",
  onem:5, dunya:3, kapsam:"dis", etiket:["isyan","konu-isyan"],
  
  d:"Knez Miloš Obrenović önderliğinde Takovo meclisinde ikinci ayaklanma ilan edildi. Birincinin aksine Miloš, tam bağımsızlık yerine müzakere yoluyla özerklik hedefledi; bu pragmatik çizgi 1830 fermanına giden yolu açtı ve Obrenović hanedanının temelini attı.",
  kaynak:"TDV `sirbistan`: 'İkinci Sırp isyanı Miloş Obrenoviç isimli bir Sırp knezinin önderliğinde 1815 yılında patlak verdi.' Gün: akademik (Jelavich).", ic_not_ikiz:"IKIZ-3112: devletler.js 1815-04-23 «İkinci Sırp İsyanı (Miloš Obrenović)» kaydı bu maddeyle aynı olaydı, buraya birleştirildi. Birleşen kaydın kaynağı: 30.12.2026: Hrvatska enciklopedija «Srpski ustanci» (yalnız 1815) arandı, gün bulunamadı ic_not: TDV teyit 30.12.2026 (KASA okudu): sirbistan — 1815 (yıl)" },

{ kimlik:"m-014998","toprak":false,  taraflar:["sirbistan-prensligi"], t:"1826-10-07", b:"Akkerman Sözleşmesi — Sırp haklarının genişletilmesi garanti edildi", tur:"antlasma",
  onem:2, dunya:2, kapsam:"dis", etiket:["antlasma","diplomasi","konu-diplomasi"],
  yer_id:"Akkirman",
  d:"Osmanlı-Rus Akkerman Sözleşmesi'nin bir maddesi, 1812 Bükreş Antlaşması'nda Sırplara tanınan hakların genişletilerek uygulanmasını Osmanlı Devleti'ne taahhüt ettirdi; Rusya böylece Sırp özerklik davasının resmî hâmisi konumunu pekiştirdi.",
  kaynak:"akademik: B. Jelavich, History of the Balkans (1983) — TDV `sirbistan` maddesi bu antlaşmadan ayrıca bahsetmiyor, akademik kaynağa dayanıldı." },

{ kimlik:"m-015066", taraflar:["sirbistan-prensligi"], t:"1829-09-14", b:"Edirne Antlaşması — Osmanlı-Rus savaşının sonu, Sırp özerkliğinin yolu açıldı", tur:"antlasma",
  onem:3, dunya:3, kapsam:"dis", etiket:["antlasma","konu-diplomasi"],
  yer_id:"Edirne",
  d:"1828-1829 Osmanlı-Rus Savaşı'nı bitiren Edirne Antlaşması, Sırbistan'a yeni haklar tanıyan bir fermanın çıkarılmasını öngördü; bu ferman bir yıl sonra (1830) yayımlanacaktır.", ic_not_d:"dunya puanı kronoloji_rusya.js'teki aynı olayla eşleştirildi.",
  kaynak:"TDV `sirbistan`: Osmanlı Devleti 'bir fermanla Sırplar'a yeni haklar tanıdı'", ic_not_kaynak:"kronoloji_rusya.js (1829-09-14, dunya:3)." },

{ taraflar: ["sirbistan-prensligi", "osmanli"], kimlik:"m-015098","toprak":true,  t:"1830-10-17", b:"Özerklik fermanı (Hatt-ı Şerif) yayımlandı", tur:"antlasma",
  onem:5, dunya:3, kapsam:"dis", etiket:["antlasma","kurulus","konu-siyasi","konu-diplomasi"],
  yer_id:"",
  d:"Osmanlı Devleti'nin verdiği imtiyaz fermanıyla Sırbistan, Osmanlı'ya bağlı ama kendi prensi (Miloš Obrenović, kalıtsal unvanla) ve kendi idaresiyle yönetilen özerk bir prenslik hâline geldi. Ferman 12 Aralık 1830’da Belgrad’da, Miloş ile Hüseyin Paşa’nın önünde Türkçe ve Sırpça okundu.", ic_not_d:"⚠️ TARİH: devletler.js `sirbistan-prensligi` künyesi bu olayı `1830-08-30` olarak veriyor; TDV maddesinin kendi cümlesi '17 Ekim 1830' diyor. `CLAUDE.md §4` gereği TDV esas alındı, çelişki bildirildi (M-1021).",
  kaynak:"TDV `sirbistan`: '17 Ekim 1830'da verilen bir imtiyaz fermanıyla Sırplar muhtar bir idare elde etti.' · tören: G. Yakschitch, L’Europe et la résurrection de la Serbie (1907; archive.org IA41552823_0002, okundu 01.01.2027), s. 478", odak_yer:["Belgrad"], ic_not_ikiz:"IKIZ-3112: devletler.js 1830-10-17 «Özerklik fermanla tanındı» kaydı bu maddeyle aynı olaydı, buraya birleştirildi. Birleşen kaydın kaynağı: TDV: sirbistan: 'Nihayet 17 Ekim 1830'da verilen bir imtiyaz fermanıyla Sırplar muhtar bir idare elde etti.'", ic_not:"SIRPISYAN-0101: törenin günü eklendi." },

{ kimlik:"m-015867","toprak":true,  taraflar:["sirbistan-prensligi"], t:"1867-01-01", b:"Osmanlı garnizonları Sırp kalelerinden çekildi", tur:"toprak-kazanc",
  onem:5, dunya:2, kapsam:"dis", etiket:["toprak-kazanc","idari","konu-askeri","konu-idari"],
  yer_id:"Belgrad",
  d:"Özerk Sırp yönetimi, Osmanlı askerî idaresinde kalan son dört kaledeki (Belgrad, Fethülislâm, Semendire, Böğürdelen) garnizonların geri çekilmesini sağladı; Sırbistan'daki fiilî Osmanlı askerî varlığı burada sona erdi ve tam bağımsızlığa giden yolda kritik bir eşik aşıldı.", ic_not_d:"TDV gün vermiyor, YYYY-01-01.",
  kaynak:"TDV `sirbistan`: '1867'de Özerk Sırp yönetimi Osmanlı askerî idaresinde bulunan Belgrad, Fethülislâm, Semendire ve Böğürdelen kalelerindeki garnizonların geri çekilmesiyle buralardaki egemenliğini güçlendirdi.'" },

{ kimlik:"m-016096","toprak":false,  odak_yer:["Belgrad"], taraflar:["sirbistan-prensligi"], t:"1876-06-30", b:"Sırbistan Osmanlı Devleti'ne savaş ilan etti", tur:"savas",
  onem:4, dunya:3, kapsam:"dis", etiket:["savas","konu-askeri"],
  yer_id:"",
  d:"1875'te Bosna-Hersek'te başlayan Hristiyan köylü ayaklanmalarının Balkanlar'a yayılması üzerine Sırbistan ve Karadağ Osmanlı Devleti'ne savaş ilan etti; Sırp ordusu Rus gönüllü general Çernayev komutasında saldırıya geçti ama yenilgiye uğradı — nihai bağımsızlık ancak 1877-78 Osmanlı-Rus Savaşı'nın sonunda gelecektir.",
  kaynak:"TDV `sirbistan`: '1875'te Bosna-Hersek'te başlayan isyanlar üzerine Sırbistan ve Karadağ Osmanlı Devleti'ne karşı savaşa girdi.' Gün: akademik (Jelavich)." },

{ kimlik:"m-016152","toprak":true,  odak_yer:["Belgrad"], taraflar:["sirbistan-prensligi"], t:"1878-03-03", b:"Ayastefanos (San Stefano) Antlaşması — bağımsızlık ilk kez tanındı", tur:"antlasma",
  onem:4, dunya:3, kapsam:"dis", etiket:["antlasma","konu-diplomasi"],
  yer_id:"",
  d:"1877-78 Osmanlı-Rus Savaşı'nı bitiren Ayastefanos Antlaşması'yla Osmanlı Devleti, Romanya, Karadağ ve Sırbistan'ın bağımsızlıklarını ilk kez kabul etti; Sırbistan'a Niş şehri de verildi.", ic_not_d:"Antlaşma, Avrupa devletlerinin (özellikle İngiltere'nin) itirazıyla dört ay sonra Berlin'de yeniden ele alınacaktır. dunya puanı kronoloji_rusya.js'teki aynı olayla eşleştirildi.",
  kaynak:"TDV `ayastefanos-antlasmasi`: 'Osmanlı Devleti Romanya, Karadağ ve Sırbistan'ın bağımsızlıklarını kabul edecekti'", ic_not_kaynak:"kronoloji_rusya.js (1878-03-03, dunya:3)." },

{ taraflar: ["sirbistan-prensligi", "osmanli"], kimlik:"m-016169","toprak":true,  t:"1878-07-13", b:"Berlin Antlaşması — bağımsızlık kesinleşti, Niş ve Pirot katıldı", tur:"antlasma",
  onem:5, dunya:4, kapsam:"dis", etiket:["antlasma","kurulus","konu-siyasi","konu-diplomasi"],
  yer_id:"Berlin",
  d:"Ayastefanos'un Avrupa güçlerince revize edilmesiyle imzalanan Berlin Antlaşması, Sırbistan'ın tam bağımsızlığını uluslararası düzeyde kesin biçimde tescil etti ve Niş ile Pirot şehirlerini Sırbistan'a bıraktı. Dört asır süren Osmanlı bağlılığı burada resmen sona erdi.",
  kaynak:"TDV `berlin-antlasmasi`: 'Sırbistan'ın bağımsızlığı tanınacak, kendisine Niş ve Pirot verilecekti.'", ic_not_ikiz:"IKIZ-3112: devletler.js 1878-07-13 «Berlin Kongresi'nde tam bağımsızlık tanındı» kaydı bu maddeyle aynı olaydı, buraya birleştirildi. Birleşen kaydın kaynağı: TDV sirbistan: Berlin Antlaşması Sırbistan ve Karadağ'ın bağımsızlığını tanıdı (gün TDV'de yok); Berlin Antlaşması md. 34, 13 Temmuz 1878 (AJIL Supplement 1908) ic_not_t: tür 'son' idi; künye t=1882-03-06 (krallık) olduğundan 'son' yalnız künye bitişine konur (kron-balkan, 28 Eki 2026)", ic_not_puan:"dunya puanı dört ayrı kronoloji dosyasıyla (rusya, almanya, habsburg, ingiltere) eşleştirildi — dördü de 4'te birleşiyor." },

// ───────────────────────── SIRBİSTAN KRALLIĞI (1882-1918)


{ kimlik:"m-016341","toprak":false,  odak_yer:["Belgrad"], taraflar:["sirbistan-kralligi"], t:"1885-11-14", b:"Sırp-Bulgar Savaşı başladı", tur:"savas",
  onem:3, dunya:2, kapsam:"dis", etiket:["savas","konu-askeri"],
  yer_id:"",
  d:"Bulgaristan'ın Doğu Rumeli eyaletini ilhak ederek Balkan güç dengesini bozmasına tepki olarak Sırbistan Bulgaristan'a savaş açtı; kısa savaş Sırbistan'ın Slivnitsa'da yenilgisiyle sonuçlandı ve Avusturya-Macaristan arabuluculuğuyla durduruldu. Gün akademik kaynaktan (standart tarih 14 Kasım 1885).",
  kaynak:"TDV `sirbistan`: 'Bulgaristan 1885'te Doğu Rumeli eyaletini ilhak edince Sırbistan Bulgaristan'a savaş açtı.' Gün: akademik (Jelavich)." },

{ kimlik:"m-016649","toprak":false,  taraflar:["sirbistan-kralligi"], t:"1903-06-11", b:"Mayıs Darbesi — Obrenović hanedanının sonu, Karađorđević'e geçiş", tur:"siyaset",
  onem:4, dunya:2, kapsam:"ic", etiket:["siyaset","hukumdar","darbe-askeri","konu-siyasi","konu-darbe","konu-hanedan"],
  yer_id:"Belgrad",
  d:"Bir grup subay Kral I. Aleksandar Obrenović ile eşi Kraliçe Draga'yı saray baskınında öldürdü; taht, Kara Yorgi'nin torunu I. Petar Karađorđević'e geçti. Darbe, Sırbistan'ın dış politikasını Avusturya-Macaristan'dan uzaklaştırıp Rusya'ya yaklaştıran bir dönüm noktası oldu.", ic_not_d:"TDV `sirbistan` bu olaydan bahsetmiyor — `CLAUDE.md §4` taneciklik kuralı gereği standart akademik kaynağa dayanıldı.",
  kaynak:"Encyclopaedia Britannica 11. baskı (1911) «Servia», https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Servia (19.12.2026 okundu). Kaynağın verdiği: 11 Haziran 1903 (EB Gregoryen; suikast gecenin ilk saatlerinde) · E. Migliorini ve ötekiler, Treccani, Enciclopedia Italiana, «Serbia» (tarih bölümü): «Nella notte dal 10 all'11 giugno 1903 una congiura di ufficiali soppresse il re, la regina», https://www.treccani.it/enciclopedia/serbia_(Enciclopedia-Italiana)/ (30.12.2026 metni okundu)", ic_not_ikiz:"IKIZ-3112: devletler.js 1903-06-11 «Mayıs Darbesi: subaylar saraya girip Kral Aleksandar'ı ve Draga'yı öldürdü (Eski takvimle 29 Mayıs); ardından I. Petar kral seçildi.» kaydı bu maddeyle aynı olaydı, buraya birleştirildi. Eski takvimle 29 Mayıs 1903. ic_not: Kaynak 10/11 Haziran gecesi der; 11 Haziran uyumlu. Gregoryen." },

{ taraflar: ["habsburg", "sirbistan-kralligi", "osmanli"], "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] kronoloji_habsburg.js (1908-10-06, dunya:4) — TDV `avusturya`: 'otuz yıldır fiilen idare ettiği Bosna-Hersek'i resmen ilhak etmiştir (1908)' ¦ Dikkat: GÜN DOĞRULANMADI (habsburg dosyasından devralındı).", kimlik:"m-016746","toprak":true,  t:"1908-10-06", b:"Bosna-Hersek'in ilhakı — Sırbistan'ın savaş tehdidi", tur:"kriz",
  onem:5, dunya:4, kapsam:"dis", etiket:["kriz","diplomasi","konu-siyasi","konu-diplomasi"],
  yer_id:"Saraybosna",
  d:"Avusturya-Macaristan'ın otuz yıldır fiilen idare ettiği Bosna-Hersek'i resmen ilhak etmesi Sırbistan'da büyük öfkeyle karşılandı; Sırbistan (Rusya'nın desteğiyle) seferberlik ilan edip savaş tehdidinde bulundu, ancak Rusya'nın 1905 sonrası zayıflığı nedeniyle geri adım atmak zorunda kaldı. 1914'teki Saraybosna suikastının arkasında duran örgüt de bu krizin doğurduğu radikalleşmenin ürünüdür.", ic_not_d:"Kriz, 1914'e giden Sırp-Avusturya geriliminin başlangıç noktalarından biridir. dunya puanı kronoloji_habsburg.js'teki aynı olayla eşleştirildi; o dosya günü 'GÜN DOĞRULANMADI' diye işaretlemiş, aynı çekince burada da geçerli.",
  kaynak:"TDV `avusturya`: 'otuz yıldır fiilen idare ettiği Bosna-Hersek'i resmen ilhak etmiştir (1908)' · gün doğrulanmadı (habsburg dosyasından devralındı). · Der Erste Weltkrieg (ww1.habsburger.net), 'Die Annexionskrise 1908'", ic_not_ikiz:"IKIZ-3112: kronoloji_habsburg.js 1908-10-06 «Bosna-Hersek'in ilhakı ve ilhak krizi» kaydı bu maddeyle aynı olaydı, buraya birleştirildi. Birleşen kaydın kaynağı: Der Erste Weltkrieg, 'Die Annexionskrise 1908': uluslararası algı, Sırbistan ve Rusya'nın savaş tehdidi, 1911'de kurulan örgütün radikalleşmeyle bağı" },

{ taraflar: ["sirbistan-kralligi", "osmanli"], kimlik:"m-016847","toprak":true,  t:"1912-10-18", b:"Sırbistan Osmanlı Devleti’yle savaşa girdi: Birinci Balkan Savaşı", tur:"savas",
  onem:5, dunya:4, kapsam:"dis", etiket:["savas","toprak-kazanc","konu-askeri"],
  yer_id:"",
  d:"Osmanlı hükûmeti 17 Ekim 1912’de Belgrad ve Sofya’daki elçilerini geri çağırıp Sırbistan ile Bulgaristan’a savaş ilan etti. Karadağ 8 Ekim’de savaşa girmişti; Yunanistan 18 Ekim’de katıldı.", ic_not_d:"Tarih devletler.js `sirbistan-kralligi` künyesiyle eşleşiyor.",
  kaynak:"W. Miller, The Ottoman Empire and its Successors (1923; archive.org ottomanempireitsmill, okundu 01.01.2027)",ic_not_liste3112:"t 1912-10-08 → 1912-10-18: Sırbistan'ın savaşa girişi; künyedeki hakemli karar (BALKAN-DUZELTME-1208). 8 Ekim yalnız Karadağ'ındır.", ic_not:"TOPLUKURAL-0101: savaşın sonucu (Kosova, Vardar Makedonyası) ilk günden çıkarıldı; yerler kendi günlerinin maddelerindedir." },

{"taraflar":["sirbistan-kralligi","bulgaristan-kralligi"],"kimlik":"m-016927","toprak":true,"yer_id":"","t":"1913-08-10","b":"Bükreş Antlaşması — İkinci Balkan Savaşı'nın sonu, toprak kazanımları kesinleşti","tur":"antlasma","onem":4,"dunya":3,"kapsam":"dis","etiket":["antlasma","toprak-kazanc","konu-askeri","konu-diplomasi"],"d":"Eski müttefiki Bulgaristan'a karşı savaşan Sırbistan, Bükreş Antlaşması'yla Birinci Balkan Savaşı'nda kazandığı Vardar Makedonyası topraklarını kalıcı olarak güvence altına aldı; Sırbistan'ın yüzölçümü ve nüfusu neredeyse iki katına çıktı. Bu kazanım, bir yıl sonra patlak verecek I. Dünya Savaşı'nda Avusturya-Macaristan'ın Sırbistan'ı büyüyen bir tehdit olarak görmesine katkıda bulundu. Savaş boyunca Bulgarların elinde olan Doyran da Sırbistan'a geçti.","kaynak":"TDV `sirbistan` genel anlatısı + akademik (Jelavich, History of the Balkans) — antlaşmanın tam tarihi (10 Ağustos 1913) standart kaynaklarla doğrulandı.","yer":"Doyran, Vardar Makedonyası","ic_not":"Doyran eklendi: harita kasabayı 10 Ağustos 1913’e dek Bulgar gösterir (V. Gjorgjiev 2013, s. 76) · GEZI-OSMANLI8-3112"},

{ taraflar: ["yugoslavya", "sirbistan-kralligi"], "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] devletler.js `sirbistan-kralligi` künyesi (t:'1918-12-01') + TDV `sirbistan` genel anlatısı.", kimlik:"m-017416","toprak":true,  t:"1918-12-01", b:"Sırp-Hırvat-Sloven Krallığı'nın kuruluşuyla birleşme", tur:"son",
  onem:5, dunya:3, kapsam:"dis", etiket:["kurulus","son","konu-siyasi"],
  yer_id:"Belgrad",
  d:"I. Dünya Savaşı'nın sonunda Sırbistan Krallığı, Avusturya-Macaristan'ın dağılmasından doğan Sloven-Hırvat-Sırp Devleti ile birleşerek Sırp-Hırvat-Sloven Krallığı'nı (sonradan Yugoslavya) kurdu; Sırbistan Krallığı bağımsız bir devlet olarak burada sona erdi.", ic_not_d:"Tarih devletler.js `sirbistan-kralligi` künyesinin t: tarihidir — bu dosyanın kapsamı burada kapanıyor.",
  kaynak:"atlasın sirbistan-kralligi kaydı (t:'1918-12-01') + TDV `sirbistan` genel anlatısı.", kunye:["sirbistan-kralligi"], ic_not_ikiz:"IKIZ-3112: devletler.js 1918-12-01 «Sırp-Hırvat-Sloven Krallığı'nın kuruluşuyla birleşti» kaydı bu maddeyle aynı olaydı, buraya birleştirildi. Birleşen kaydın kaynağı: Hrvatska enciklopedija (Leksikografski zavod Miroslav Krleža), madde: jugoslavija, https://www.enciklopedija.hr/clanak/jugoslavija (19.12.2026 okundu). Kaynağın verdiği: 1 Aralık 1918 (SHS Krallığı kuruldu)" },

];
