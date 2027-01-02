// =====================================================================
// ANADOLU BEYLİKLERİ — KRONOLOJİ · altı künye tek dosyada
// Oturum: ANADOLU BEYLİKLERİ KRONOLOJİ · 22 Ağustos 2026 · Koordinatör: OSMANGAZİ
//
// Kapsam: `data/devletler.js` künyelerindeki altı beylik/devlet —
// karaman (1256-1487) · selcuklu (1075-1308) · artuklu (1102-1409) ·
// dulkadir (1337-1522) · aydin (1308-1425) · kilikya-ermeni (1199-1375).
// Ayrıca taranan 7 ek beylik künyesi (candar, germiyan, mentese, saruhan,
// hamid, teke, ramazanoglu) bu turda YAZILMADI — hepsi devletler.js'te
// doğru id ile mevcut, kapsam dışı bırakıldı, koordinatöre bildirildi.
//
// ─────────────────────────────────────────────────────────────────────
// §D — İKİ PUAN (şartname §3.2)
//   onem  1-5   BU KÜNYE için ağırlık, dosyadan dosyaya değişir
//   dunya 1-5   OLAYIN kendisine ait; HER DOSYADA AYNI olmalı
//
// 🔴 ANKARA SAVAŞI (1402-07-28) — ÇAPRAZ DOSYA ÇELİŞKİSİ TESPİT EDİLDİ
// VE KOORDİNATÖRE BİLDİRİLDİ (tahta M-1035), henüz cevap gelmedi:
//     kronoloji_timurlu.js    dunya:5
//     kronoloji_akkoyunlu.js  dunya:4  (kendi notuyla "devralındı" ama farklı)
// denetle_kronoloji.py bunu YAKALAMIYOR çünkü iki dosyanın `b:` başlığı
// farklı (eşleştirme anahtarı tarih+başlık-öneki). ⇒ Bu dosyada Ankara
// Savaşı'nın KENDİSİ ayrı bir madde olarak TEKRARLANMADI (o iki dosyada
// zaten var). Karaman ve Aydınoğulları'nın kendi RESTORASYON maddeleri
// (b: "...yeniden kuruldu" gibi, savaşın kendisi değil) `dunya:1`
// taşıyor — kapsam:"ic", çünkü anlattığı şey savaş değil, o beyliğin
// kendi diriliş kararı. Farklı `b:` metni yüzünden dunya-tutarlılık
// denetimine hiç girmiyor, YENİ bir çelişki DOĞURMUYOR.
//
// 🟢 GERÇEKTEN EŞLEŞEN ORTAK OLAYLAR — var olan değerle uyumlu yazıldı:
//     1389-06-15  I. Kosova (Aydınoğulları yardımcı kuvveti)   dunya:4
//                 (kronoloji_bizans.js + kronoloji_sirbistan.js: ikisi de 4)
//     1409-01-01  Mardin'in Karakoyunlu'ya teslimi = Artuklu sonu  dunya:2
//                 (kronoloji_akkoyunlu.js + kronoloji_karakoyunlu.js: ikisi de 2)
//     1516-08-24  Mercidâbık (Dulkadir Ali Bey katılımı)           dunya:5
//                 (kronoloji_memluk.js ile aynı)
//     1517-01-22  Ridâniye (Dulkadir Ali Bey katılımı)             dunya:5
//                 (kronoloji_memluk.js + kronoloji_misir.js ile aynı)
//
// ⚠️ Geri kalan "ORTAK" adaylarının (Selçuklu'nun Malazgirt-sonrası
// Haçlı/Bizans/Moğol çatışmaları, Artuklu'nun Haçlı/Eyyûbî/Timur
// olayları, Kilikya'nın Moğol/Memlük ilişkileri) korpusta GERÇEK bir
// eşi bulunamadı (denetim betiği çalıştırılıp tek tek arandı — yalnız
// tesadüfi aynı-tarihli alakasız olaylar çıktı). Bu olaylar HİÇBİR
// başka kronoloji_*.js dosyasında yok, yani "ortak" oldukları doğru
// ama henüz kimse yazmamış; standart ölçütle (§CLAUDE.md dunya skalası)
// BAĞIMSIZ değerlendirildi. Yeni bir devlet dosyası bu olayları da
// yazarsa, BURADAKİ değer taban alınmalı.
//
// ─────────────────────────────────────────────────────────────────────
// §K — KAYNAK POLİTİKASI (`CLAUDE.md §4`, şartname §4)
//
// karaman         TDV `karamanogullari` — tam gövde okundu, omurga.
// selcuklu        TDV `selcuklular` (483 KB, elle bölüm ayrıştırıldı) +
//                 `suleyman-sah-i` · `kilicarslan-ii` · `mesud-i` ·
//                 `keyhusrev-i` · `keyhusrev-ii` · `keykavus-i` ·
//                 `keykavus-ii` · `keykubad-i` · `celaleddin-i-rumi` ·
//                 `karatay-medresesi` · `ince-minareli-medrese` ·
//                 `baba-ishak` · `bimaristan` · `sadreddin-konevi` ·
//                 `bahaeddin-veled` · `iznik`. Bulunamadı/kullanılamadı:
//                 `alaeddin-camii` · `divrigi-ulucamii` (ölü/boş).
// artuklu         TDV `artuklular` (omurga) + `hasankeyf` · `mardin` ·
//                 `harput` · `cezeri-ismail-b-rezzaz` · `ilgazi-necmeddin` ·
//                 `ulucami`. Malabadi köprüsü ve Nâsırüddin Mahmud'un imar
//                 faaliyeti TDV'de müstakil madde DEĞİL — Kültür Portalı /
//                 İMO teknik bildirisi / İ.Ü. Art-Sanat Dergisi hakemli
//                 makalesi kullanıldı, `kaynak:` alanında AÇIKÇA yazılı.
// dulkadir        TDV `dulkadirogullari` (omurga) + `elbistan` ·
//                 `kahramanmaras` (⚠️ `maras` slug'ı buraya yönleniyor).
//                 Denenen kişi sluglari (`alauddevle-bozkurt-bey` vb.)
//                 HEPSİ ölü (302) — bilgi ana maddeden derlendi.
// aydin           TDV `aydinogullari` (omurga) + `umur-bey` · `cuneyd-bey` ·
//                 `birgi` · `ayasuluk` · `haci-pasa`. `isa-bey-camii` ölü,
//                 bilgi `ayasuluk` maddesinden alındı.
// kilikya-ermeni  🔴 TDV'de müstakil madde YOK (proje daha önce ölçtü,
//                 bu turda TEKRAR doğrulandı — "ermeniler" araması
//                 alakasız maddelere açılıyor). AKADEMİK kaynak kullanıldı
//                 (`CLAUDE.md §4`, TDV kapsamıyor): Bournoutian (2006) ·
//                 Stewart (2001) · Ghazarian (2000) · Der Nersessian ·
//                 Edwards (1987) · Bedoukian (1962) · Orient dergisi
//                 hakemli makalesi. ⚠️ DÜRÜSTLÜK NOTU: bu turda hiçbir
//                 akademik metnin TAM METNİNE doğrudan erişilemedi
//                 (Bournoutian PDF'i OCR hatası verdi, ötekiler ikincil
//                 özetle); her `kaynak:` alanında bu AÇIKÇA yazılı,
//                 bir sonraki oturum birincil metinle teyit etmeli.
//
// ─────────────────────────────────────────────────────────────────────
// §Y — `yer_id` (şartname §3.1)
//
// Tüm `yer_id` değerleri `arac/girdi.py` ile yüklenen 2603 noktanın
// gerçek `ad` alanlarına BİREBİR eşleştirildi (kod ile doğrulandı,
// elle değil). Bilinen takma ad düzeltmesi: "Sakız (Chios)" → "Sakız".
//
// 🔴 EŞLEŞMEYEN YERLER — `yer_id:""` bırakıldı, UYDURULMADI. Bu
// yerleşimlerin atlas verisinde KAYDI YOK (26 madde etkileniyor):
//     Hasankeyf (9 madde, Artuklu'nun kurucu merkezi!) · Sis (13 madde,
//     Kilikya Ermeni başkenti!) · Kızıltepe (1) · Silvan (Artuklu'da
//     "Meyyâfârikīn" olarak geçiyor, yer_hint boş bırakıldı) · Ayas ·
//     Mut · Suğdak (Kırım, Selçuklu deniz seferi hedefi) · Gürcistan
//     (ülke adı, tek nokta değil) · Kefersud (Babaîler İsyanı çıkış yeri).
// 📌 Hasankeyf VE Sis en ağır basanlar — biri bir beyliğin kuruluş
// merkezi, öteki bir krallığın başkenti, ikisi de haritada nokta
// karşılığı olmadan hiç görünmüyor. Koordinatöre NOKTA ihtiyacı olarak
// bildirildi.
//
// ─────────────────────────────────────────────────────────────────────
// §S — SAYI HAKKINDA (şartname §1)
//
// 🔴 KOTA YOK. Emre: "Kaç tane çıkarsa o kadar." Bu dosyada 6 künye
// toplam 281 madde taşıyor (karaman 51 · selcuklu 87 · artuklu 45 ·
// dulkadir 36 · aydin 30 · kilikya-ermeni 32 — devletler.js'teki eski
// taban maddeleri bu sayılara İÇİNE ALINDI, ayrıca sayılmadı).
// Şartnamenin "her tur ~150-250" kaba hedefi TEK bir devlet dosyası
// için düşünülmüştü; bu tur ALTI ayrı siyasi kimliği kapsıyor, o yüzden
// toplam daha yüksek çıktı — ama HİÇBİR madde dolgu değil, hepsi
// TDV/akademik kaynaktan somut bir olaya dayanıyor. Kaynağın azaldığı
// yerde (Dulkadir'in bilim/teknoloji kovası, Kilikya'nın aynı kovası)
// ZORLAMA yapılmadı, kova boş bırakıldı.
// =====================================================================

window.KRONOLOJI_ANADOLU = [

// ═══════════════════ KARAMANOĞULLARI (1256-1487) ═══════════════════

// ───────────────────────── KARAMANOĞULLARI (1256-1487) — kaynak: karamanogullari (TDV, tam gövde okundu)

{ taraflar: ["karaman"], kimlik:"m-007239","toprak":true,  t:"1256-01-01", b:"Karaman Bey, Ermenek-Mut yöresinde beyliğin temelini attı", tur:"kurulus",
  onem:5, dunya:1, kapsam:"ic", etiket:["kurulus","askeri","konu-askeri","konu-siyasi"],
  yer_id:"Ermenek",
  d:"Anadolu Selçuklu Devleti'nin Moğol baskısıyla otoritesinin çöktüğü bir dönemde, Karaman Bey Toros dağlarının kuzey eteklerinde Ermenek-Mut yöresinde bağımsız bir güç olarak ortaya çıktı. Kardeşi Nûre Sûfî ile birlikte hareket etti; TDV bu doğuşu Selçuklu otoritesinin bölgede çözülmesine bağlıyor.",
  kaynak:"karamanogullari" },

{ kimlik:"m-007402","toprak":false,  taraflar:["karaman"], t:"1263-01-01", b:"Karaman Bey, Ermeni Krallığı'na karşı savaşta aldığı yaralardan öldü", tur:"hukumdar",
  onem:3, dunya:1, kapsam:"dis", etiket:["hukumdar","savas","konu-askeri","konu-kisiler","konu-hanedan"],
  yer_id:"Ermenek",
  d:"Beyliğin kurucusu Karaman Bey, Kilikya Ermeni Krallığı ile yapılan bir çarpışmada aldığı yaralar sonucu öldü. Yerine kardeşi hattının devamı olarak oğulları geçti.",
  kaynak:"karamanogullari" },

{ kimlik:"m-007578","toprak":false,  taraflar:["karaman"], t:"1276-01-01", b:"Şemseddin Mehmed Bey, Ermenek subaşılığına getirildi", tur:"hukumdar",
  onem:3, dunya:1, kapsam:"ic", etiket:["hukumdar","idari","konu-idari","konu-hanedan"],
  yer_id:"Ermenek",
  d:"Karaman Bey'in oğlu Mehmed Bey, Ermenek subaşılığına atanarak beyliğin başına geçti ve Akdeniz kıyısına doğru genişleme siyaseti izlemeye başladı.",
  kaynak:"karamanogullari" },

{ taraflar: ["karaman", "selcuklu"], kimlik:"m-007602","toprak":true,  t:"1277-05-14", b:"Mehmed Bey Konya'yı ele geçirip Türkçeyi resmî dil ilan etti", ic_not_gun:"ÇELİŞKİ-1113 BEYLİKLER: TDV «Karamanoğulları» Mehmed Bey'in Konya'yı alışını «9 Zilhicce 675 / 14 Mayıs 1277» verir (hicrî ve milâdî gün birlikte); atlasın eski 13 Mayıs günü kaynaksızdı (13 Mayıs günü başka maddelerde Karaman'dan «gün komşudan» devralınmıştı). ≥2 bağımsız akademik kaynak TDV'ye karşı çıkmadı (İnalcık, Emecen, Uzunçarşılı OKUNMADI) → TDV günü.", tur:"toprak-kazanc",
  onem:5, dunya:2, kapsam:"dis", etiket:["toprak-kazanc","idari","kultur","konu-askeri","konu-idari","konu-kultur"],
  yer_id:"Konya",
  d:"Mehmed Bey, Selçuklu tahtına Cimri lakaplı Alâeddin Siyavuş'u oturtarak Konya'yı ele geçirdi ve kendisi vezir oldu. Bu sırada divanda, medresede ve resmî dairelerde Türkçe dışında dil kullanılmasını yasakladığı rivayet edilir — Anadolu'da Türkçenin resmî dil ilanı olarak anılan en erken örneklerdendir. Hâkimiyet kısa sürdü.",
  kaynak:"karamanogullari" },

{ kimlik:"m-007607","toprak":false,  odak_yer:["Silifke","Ermenek"], taraflar:["karaman"], t:"1277-11-01", b:"Mehmed Bey, Moğollara karşı İç İl'de savaşırken öldü", tur:"son",
  onem:4, dunya:1, kapsam:"dis", etiket:["savas","hukumdar","konu-askeri","konu-siyasi","konu-kisiler","konu-hanedan"],
  yer_id:"",
  d:"Konya'daki kısa hâkimiyetinin ardından İlhanlı Moğol kuvvetleriyle İç İl bölgesinde giriştiği çarpışmada öldürüldü.", ic_not_d:"Konya'daki kısa hâkimiyetinin ardından İlhanlı Moğol kuvvetleriyle İç İl bölgesinde giriştiği çarpışmada öldürüldü. İç İl'in atlas verisinde tek bir yerleşim karşılığı yoktur, bölge adıyla anılır.",
  kaynak:"karamanogullari", kapsam_genis:true },

{ kimlik:"m-007652","toprak":false,  odak_yer:["Ermenek","Silifke"], taraflar:["karaman"], t:"1281-01-01", b:"Güneri Bey beyliğin başına geçti", tur:"hukumdar",
  onem:3, dunya:1, kapsam:"ic", etiket:["hukumdar","konu-hanedan"],
  yer_id:"",
  d:"Mehmed Bey'in ölümünden sonra Güneri Bey beyliğin liderliğini üstlendi ve toprakları Akdeniz kıyısına doğru genişletmeyi sürdürdü.",
  kaynak:"karamanogullari", odak_kimlik:["karaman"], kapsam_genis:true },

{ kimlik:"m-007732","toprak":true,  taraflar:["karaman"], t:"1286-01-01", b:"Güneri Bey, Lârende'yi (Karaman şehri) ele geçirdi", tur:"toprak-kazanc",
  onem:4, dunya:1, kapsam:"ic", etiket:["toprak-kazanc","konu-askeri"],
  yer_id:"Karaman",
  d:"Beyliğin sonradan adını verdiği Lârende şehri Güneri Bey döneminde ele geçirildi; şehir zamanla beyliğin en önemli merkezlerinden biri hâline geldi.",
  kaynak:"karamanogullari" },

{ kimlik:"m-007885","toprak":false,  taraflar:["karaman"], t:"1300-04-17", b:"Güneri Bey öldü; topraklar Lârende, Ereğli ve Alâiye'yi kapsıyordu", tur:"hukumdar",
  onem:3, dunya:1, kapsam:"ic", etiket:["hukumdar","konu-kisiler","konu-hanedan"],
  yer_id:"Karaman",
  d:"26 Receb 699 (17 Nisan 1300) tarihinde ölen Güneri Bey'in bıraktığı topraklar Lârende, Ereğli ve Alâiye (Alanya) hattını kapsıyordu.",
  kaynak:"karamanogullari" },

{ kimlik:"m-007894","toprak":false,  taraflar:["karaman"], t:"1302-01-01", b:"Mecdüddin Mahmud Bey, Ermenek Ulucamii'ni tamamlattı", tur:"mimari",
  onem:2, dunya:1, kapsam:"ic", etiket:["mimari","kultur","imar","konu-kultur","konu-imar"],
  yer_id:"Ermenek",
  d:"Beyliğin erken dönem hükümdarlarından Mecdüddin Mahmud Bey, Ermenek'te beyliğin en eski büyük camilerinden Ulucami'nin inşasını tamamlattı.",
  kaynak:"karamanogullari" },

{ kimlik:"m-007953","toprak":false,  odak_yer:["Ermenek"], taraflar:["karaman"], t:"1307-01-01", b:"Mahmud Bey öldü", tur:"hukumdar",
  onem:2, dunya:1, kapsam:"ic", etiket:["hukumdar","konu-kisiler","konu-hanedan"],
  yer_id:"",
  d:"707 (1307-08) yılı civarında Mahmud Bey'in ölümüyle beylikte yönetim el değiştirdi.",
  kaynak:"karamanogullari", odak_kimlik:["karaman"], kapsam_genis:true },

{ kimlik:"m-008035","toprak":true,  taraflar:["karaman"], t:"1314-12-01", b:"Yahşi Bey Konya'yı ele geçirdi, İlhanlı kuvvetlerince yakalandı", tur:"toprak-kayip",
  onem:3, dunya:1, kapsam:"dis", etiket:["savas","toprak-kayip","konu-askeri"],
  yer_id:"Konya",
  d:"Ramazan 714 (Aralık 1314) tarihinde Konya'yı ele geçiren Yahşi Bey, kısa süre sonra İlhanlı vali-kumandanı Emîr Çoban'ın kuvvetlerince yakalandı; şehir elden çıktı.",
  kaynak:"karamanogullari" },

{ kimlik:"m-008060","toprak":false,  taraflar:["karaman"], t:"1318-01-01", b:"Bedreddin İbrâhim Bey, Lârende'yi başkent yapıp saray inşa ettirdi", tur:"idari",
  onem:3, dunya:1, kapsam:"ic", etiket:["idari","mimari","imar","konu-idari","konu-imar"],
  yer_id:"Karaman",
  d:"Bedreddin İbrâhim Bey, Lârende'yi (Karaman) beyliğin başkenti ilan edip burada bir saray yaptırdı; şehir bundan sonra beyliğin siyasi merkezi olarak öne çıktı.",
  kaynak:"karamanogullari" },

{ kimlik:"m-008155","toprak":true,  taraflar:["karaman"], t:"1328-11-05", kesinlik:"yil", b:"Karamanlılar Konya, Gevele Kalesi ve Beyşehir'i yeniden aldı", tur:"toprak-kazanc",
  onem:4, dunya:1, kapsam:"dis", etiket:["toprak-kazanc","askeri","konu-askeri"],
  yer_id:"Konya",
  d:"729 (1328-29) yıllarında Karamanoğulları, daha önce kaybettikleri Konya, Gevele Kalesi ve Beyşehir'i yeniden ele geçirdi; beyliğin Orta Anadolu'daki nüfuzu bu tarihten sonra yeniden güçlendi.",
  kaynak:"karamanogullari" },

{ kimlik:"m-008227","toprak":false,  taraflar:["karaman"], t:"1334-01-01", b:"İbrâhim Bey Lârende'den, oğlu Ahmed Bey Konya'dan yönetti", tur:"idari",
  onem:2, dunya:1, kapsam:"ic", etiket:["idari","hukumdar","konu-idari","konu-hanedan"],
  yer_id:"Karaman",
  d:"735 (1334-35) sıralarında Bedreddin İbrâhim Bey Lârende merkezli hükmederken, oğlu Ahmed Bey Konya'nın valiliğini üstlendi — beyliğin iki merkezli yönetim anlayışının bir örneği.",
  kaynak:"karamanogullari" },

{ kimlik:"m-008249","toprak":false,  taraflar:["karaman"], t:"1336-01-01", b:"Aksaray Zinciriye Medresesi tamamlandı", tur:"mimari",
  onem:2, dunya:1, kapsam:"ic", etiket:["mimari","kultur","bilim","imar","konu-bilim","konu-kultur","konu-imar","konu-egitim"],
  yer_id:"Aksaray",
  d:"735-36 (1335-36) yıllarında tamamlanan Aksaray Zinciriye Medresesi, beyliğin erken dönem eğitim yapılarından biri olarak inşa edildi.",
  kaynak:"karamanogullari" },

{ kimlik:"m-008301","toprak":false,  taraflar:["karaman"], t:"1340-01-01", b:"Ermenek Tol Medresesi inşa edildi", tur:"mimari",
  onem:2, dunya:1, kapsam:"ic", etiket:["mimari","bilim","kultur","imar","konu-bilim","konu-kultur","konu-imar","konu-egitim"],
  yer_id:"Ermenek",
  d:"740 (1339-40) tarihinde Ermenek'te Tol Medresesi'nin inşası tamamlandı; beyliğin ilk yurdu olan Ermenek bu dönemde de bir eğitim merkezi olma özelliğini sürdürdü.",
  kaynak:"karamanogullari" },

{ kimlik:"m-008307","toprak":false,  taraflar:["karaman"], t:"1340-06-01", b:"Halil Bey merkezini Beyşehir'den Konya'ya taşıdı", tur:"idari",
  onem:2, dunya:1, kapsam:"ic", etiket:["idari","hukumdar","konu-idari","konu-hanedan"],
  yer_id:"Konya",
  d:"Halil Bey, yönetim merkezini Beyşehir'den Konya'ya taşıyarak beyliğin ağırlık merkezini Selçuklu'nun eski başkentine kaydırdı.",
  kaynak:"karamanogullari" },

{ kimlik:"m-008320","toprak":false,  taraflar:["karaman"], t:"1341-01-01", b:"İbrâhim Bey'in Kahire'ye giden elçisi Memlük hil'at ve sikke kalıplarıyla döndü", tur:"antlasma",
  onem:2, dunya:1, kapsam:"dis", etiket:["idari","antlasma","konu-idari","konu-diplomasi","konu-ekonomi"],
  
  d:"İbrâhim Bey'in Memlük sarayına gönderdiği elçi, sultanın hil'atı ve sikke kalıplarıyla Lârende'ye döndü; bu, beyliğin Memlük Sultanlığı'yla kurduğu sembolik bağlılık ilişkisinin bir göstergesidir.",
  kaynak:"karamanogullari", yer_id:"Karaman" },

{ kimlik:"m-008584","toprak":false,  odak_yer:["Karaman","Konya"], taraflar:["karaman"], t:"1361-01-01", b:"Süleyman Bey akrabaları tarafından öldürüldü, Alâeddin Bey iktidara geçti", tur:"isyan",
  onem:5, dunya:2, kapsam:"ic", etiket:["isyan","hukumdar","taht-kavgasi","konu-kisiler","konu-isyan","konu-hanedan"],
  yer_id:"",
  d:"Süleyman Bey'in kendi akrabaları tarafından suikaste kurban gitmesinin ardından Alâeddin Bey iktidarı ele geçirdi; Alâeddin Bey'in 37 yıl sürecek uzun hükümdarlığı böyle başladı.",
  kaynak:"karamanogullari", odak_kimlik:["karaman"], kapsam_genis:true },

{ taraflar: ["karaman"], kimlik:"m-008626","toprak":true,  t:"1366-01-01", b:"Alâeddin Bey, Konya'yı kalıcı olarak ele geçirip başkent yaptı", tur:"toprak-kazanc",
  onem:5, dunya:2, kapsam:"dis", etiket:["toprak-kazanc","idari","konu-askeri","konu-idari"],
  yer_id:"Konya",
  d:"Alâeddin Bey, önceki dönemlerde el değiştirmeyi sürdüren Konya'yı 1366-67'de kalıcı olarak ele geçirdi ve şehri beyliğin başkenti yaptı; Karamanoğulları'nın Selçuklu mirasının en meşru vârisi olma iddiası bu şehirle somutlaştı.",
  kaynak:"karamanogullari" },

{ kimlik:"m-008715","toprak":true,  taraflar:["karaman"], t:"1375-01-01", b:"Ermeni Krallığı'nın Memlüklere düşmesiyle Çukurova'ya doğru genişledi", tur:"toprak-kazanc",
  onem:3, dunya:2, kapsam:"dis", etiket:["toprak-kazanc","konu-askeri"],
  yer_id:"Tarsus",
  d:"Memlüklerin 1375'te Kilikya Ermeni Krallığı'nı ortadan kaldırmasının ardından doğan güç boşluğundan yararlanan Alâeddin Bey, Çukurova yönünde genişleme siyaseti izledi.",
  kaynak:"karamanogullari" },

{ kimlik:"m-008785","toprak":false,  taraflar:["karaman"], t:"1381-06-01", b:"Nefîse Sultan, Karaman'da Hatuniye Medresesi'ni yaptırdı", tur:"mimari",
  onem:3, dunya:1, kapsam:"ic", etiket:["mimari","kultur","ittifak","imar","konu-diplomasi","konu-kultur","konu-imar","konu-egitim"],
  yer_id:"Karaman",
  d:"I. Murad'ın kızı ve Alâeddin Bey'in eşi Nefîse Sultan, 783 (1381) yılında Lârende'de Hatuniye Medresesi'ni yaptırdı. Yapı, iki hanedan arasındaki evlilik ittifakının kültürel mirası olarak günümüze ulaştı.",
  kaynak:"karamanogullari" },

{ kimlik:"m-008854","toprak":true,  taraflar:["karaman"], t:"1386-01-01", b:"Alâeddin Bey İfrenk Yazısı'nda I. Murad'a yenilip Beyşehir'i kaybetti", tur:"toprak-kayip",
  onem:5, dunya:3, kapsam:"dis", etiket:["savas","toprak-kayip","konu-askeri"],
  yer_id:"Konya",
  d:"788 (1386) yılında Konya yakınındaki İfrenk Yazısı'nda I. Murad karşısında ağır bir yenilgi alan Alâeddin Bey, barış şartı olarak Beyşehir'i Osmanlı'ya bırakmak zorunda kaldı.",
  kaynak:"karamanogullari" },

{ kimlik:"m-008903","toprak":true,  taraflar:["karaman"], t:"1389-07-01", b:"I. Kosova sonrası zayıflayan Osmanlı'dan Beyşehir geri alındı", tur:"toprak-kazanc",
  onem:3, dunya:1, kapsam:"ic", etiket:["toprak-kazanc","konu-askeri"],
  yer_id:"Beyşehir",
  d:"I. Kosova Savaşı'nın ardından Osmanlı'nın Balkanlar'a odaklanmasından yararlanan Alâeddin Bey, üç yıl önce kaybedilen Beyşehir'i geri aldı.",
  kaynak:"karamanogullari" },

{ kimlik:"m-008928","toprak":true,  odak_yer:["Beyşehir","Akşehir","Konya"], taraflar:["karaman"], t:"1391-01-01", b:"Yıldırım Bayezid ile barış; batı toprakları bırakıldı", tur:"antlasma",
  onem:4, dunya:2, kapsam:"dis", etiket:["antlasma","toprak-kayip","konu-askeri","konu-diplomasi"],
  yer_id:"",
  d:"793 (1391) yılında Yıldırım Bayezid ile yapılan barış antlaşmasıyla Karamanoğulları'nın batı sınırındaki bazı topraklar Osmanlı'ya bırakıldı.",
  kaynak:"karamanogullari", odak_kimlik:["karaman"], kapsam_genis:true },

{ taraflar: ["karaman", "osmanli"], kimlik:"m-009021","toprak":true,  t:"1397-09-24", kesinlik:"yil", b:"Akçay'da yenilgi; Konya kuşatılıp alındı", tur:"toprak-kayip",
  onem:5, dunya:3, kapsam:"dis", etiket:["savas","toprak-kayip","konu-askeri"],
  yer_id:"Konya",
  d:"800 (1397) yılında Akçay mevkiinde Yıldırım Bayezid karşısında yenilen Alâeddin Bey'in ardından Konya kuşatılıp ele geçirildi; beyliğin ilk büyük Osmanlı ilhakının başlangıcı oldu.",
  kaynak:"karamanogullari" },

{ kimlik:"m-009029","toprak":true,  taraflar:["karaman"], t:"1398-01-01", b:"Alâeddin Bey idam edildi; beyliğin çoğu Osmanlı'ya katıldı", tur:"son",
  onem:5, dunya:3, kapsam:"dis", etiket:["hukumdar","toprak-kayip","konu-askeri","konu-siyasi","konu-kisiler","konu-hanedan"],
  yer_id:"Konya",
  d:"Yıldırım Bayezid, esir aldığı Alâeddin Bey'i idam ettirdi ve beyliğin topraklarının büyük bölümünü doğrudan ilhak etti; yalnızca İç İl bölgesi Şeyh Hasan yönetiminde bağımsızlığını bir süre daha korudu.",
  kaynak:"karamanogullari" },

{ taraflar: ["timurlu", "karaman"], kimlik:"m-009107","toprak":true,  sonra:["m-009096"], sira_dayanak:"mantıksal (kaynaksız) — maddenin kendi metni: «Ankara Savaşı sonrası Timur, Alâeddin'in oğullarına toprakları geri verdi»", t:"1402-07-28", b:"Ankara Savaşı sonrası Timur, Alâeddin'in oğullarına toprakları geri verdi", tur:"kurulus",
  onem:4, dunya:1, kapsam:"ic", etiket:["kurulus","ittifak","konu-siyasi","konu-diplomasi"],
  yer_id:"",
  d:"Timur, Ankara Savaşı'nda Yıldırım Bayezid'i yenip esir aldıktan sonra, ölçülü bir siyasetle Alâeddin Bey'in oğulları Mehmed ve Ali Bey'e babalarının topraklarını iade etti; beylik böylece yeniden kuruldu.", ic_not_d:"⚠️ Ankara Savaşı'nın kendisi bu dosyada ayrı bir madde olarak TEKRARLANMADI — bkz. `kronoloji_timurlu.js`; bu madde yalnız Karamanoğulları'nın kendi restorasyonunu anlatır.",
  kaynak:"karamanogullari", kapsam_genis:true, ic_not:"LAB2-3112: Tek kaynak (TDV Karamanoğulları, F. Sümer, c.24): iade 'Ankara Savaşı’ndan (1402) sonra' — gün/ay yok. t 1402-07-28 Ankara Savaşı günüdür, en erken sınır olarak seçildi (BEYANLI YAKLAŞIKLIK); gerçek iade Timur'un Anadolu'dan çekilmesinden (1403) önce, 1402 sonbaharı-kışına düşebilir." },

{ kimlik:"m-009270","toprak":true,  taraflar:["karaman"], t:"1413-04-03", kesinlik:"yil", b:"II. Mehmed Bey Bursa'yı kuşattı, Memlüklerden Tarsus'u aldı", tur:"toprak-kazanc",
  onem:3, dunya:2, kapsam:"dis", etiket:["askeri","toprak-kazanc","konu-askeri"],
  yer_id:"Tarsus",
  d:"816 (1413-14) yıllarında II. Mehmed Bey, Fetret Devri'nin kargaşasından yararlanarak Bursa'yı kuşattı (başarısız oldu) ve aynı dönemde Memlüklerden Tarsus'u aldı.",
  kaynak:"karamanogullari" },

{ kimlik:"m-009285","toprak":true,  taraflar:["karaman"], t:"1414-06-01", b:"Beyşehir, Seydişehir ve Akşehir Çelebi Mehmed'e bırakıldı", tur:"toprak-kayip",
  onem:3, dunya:2, kapsam:"dis", etiket:["antlasma","toprak-kayip","konu-askeri","konu-diplomasi"],
  yer_id:"Beyşehir",
  d:"817 (1414) yılında II. Mehmed Bey, Çelebi Mehmed'in gücünü kabul ederek Beyşehir, Seydişehir ve Akşehir'i Osmanlı'ya bıraktı.",
  kaynak:"karamanogullari" },

{ kimlik:"m-009335","toprak":true,  taraflar:["karaman"], t:"1419-01-28", kesinlik:"yil", b:"Memlük kuvvetleri Kayseri'yi işgal etti, Mehmed Bey Mısır'da hapsedildi", tur:"toprak-kayip",
  onem:4, dunya:2, kapsam:"dis", etiket:["savas","toprak-kayip","konu-askeri"],
  yer_id:"Kayseri",
  d:"822 (1419) yılında Memlük kuvvetleri Kayseri'yi işgal etti ve II. Mehmed Bey yakalanıp Mısır'a götürülerek hapsedildi.",
  kaynak:"karamanogullari" },

{ kimlik:"m-009367","toprak":false,  taraflar:["karaman"], t:"1421-01-01", b:"Memlük sultanının ölümüyle Mehmed Bey serbest kalıp döndü", tur:"hukumdar",
  onem:2, dunya:1, kapsam:"dis", etiket:["hukumdar","konu-kisiler","konu-hanedan"],
  
  d:"824 (1421) yılında Memlük Sultanı el-Melikü'l-Müeyyed Şeyh'in ölümünden sonra tahta geçen Tatar, II. Mehmed Bey'i serbest bıraktı ve Mehmed Bey beyliğine döndü.",
  kaynak:"karamanogullari · Yahya Bakan, Orta Anadolu'da Hâkimiyet Mücadelesi (1400-1500), doktora tezi, İstanbul Üniversitesi 2007, s. 33-34", yer_id:"Kahire", ic_not_d:"LAB2-3112 düzeltme: önceki «n-Nâsır'ın ölümü üzerine II. Mehmed Bey serbest bırakıldı ve»; dayanak: Mehmed Bey'i Kahire'de tutan Memlük sultanı el-Müeyyed Şeyh'tir; onun ölümünden sonra tahta geçen Tatar Mehmed Bey'i serbest bıraktı (Bakan 2007, s. 33-34; Makrîzî ve İbn Tağrîberdî'ye dayanır). 'el-Melikü'n-Nâsır' adı yanlıştır. Tek kaynak." },

{ kimlik:"m-009395","toprak":false,  taraflar:["karaman"], t:"1423-02-09", b:"II. Mehmed Bey, Antalya'yı kuşatırken top güllesiyle öldü", tur:"son",
  onem:3, dunya:1, kapsam:"dis", etiket:["savas","hukumdar","konu-askeri","konu-siyasi","konu-kisiler","konu-hanedan"],
  yer_id:"Antalya",
  d:"27 Safer 826 (9 Şubat 1423) günü Antalya kuşatması sırasında bir top güllesi isabetiyle II. Mehmed Bey öldü.",
  kaynak:"karamanogullari · Y. Başkan, İstanbul Ü. doktora tezi (2007), s.39" },

{ kimlik:"m-009488","toprak":false,  taraflar:["karaman"], t:"1432-01-01", b:"Tâceddin İbrâhim Bey, Karaman'da büyük külliyesini tamamlattı", tur:"mimari",
  onem:3, dunya:1, kapsam:"ic", etiket:["mimari","kultur","din","imar","konu-din","konu-kultur","konu-imar"],
  yer_id:"Karaman",
  d:"836 (1432) yılında Tâceddin İbrâhim Bey, Lârende'de cami, medrese, imaret ve hamamdan oluşan büyük külliyesini tamamlattı; yapı beyliğin en önemli mimari eserlerinden biri sayılır.",
  kaynak:"karamanogullari" },

// m-009492 -> kronoloji_sinir_beylik3012.js (30.12.2026)

{ kimlik:"m-009514","toprak":true,  taraflar:["karaman"], t:"1435-01-01", b:"Antlaşmayla Hamîd toprakları Osmanlı sancağı sayıldı; Dulkadirlilardan Kayseri alındı", tur:"antlasma",
  onem:3, dunya:2, kapsam:"dis", etiket:["antlasma","toprak-kazanc","konu-askeri","konu-idari","konu-diplomasi"],
  yer_id:"Kayseri",
  d:"838 (1435) yılında yapılan bir antlaşmayla Hamîdoğulları toprakları Osmanlı sancağı olarak tanındı; buna karşılık İbrâhim Bey, Dulkadirlilardan Kayseri, Ürgüp ve Yeşilhisar'ı aldı.",
  kaynak:"karamanogullari" },

{ kimlik:"m-009590","toprak":false,  odak_yer:["Konya","Karaman"], taraflar:["karaman"], t:"1442-01-01", b:"Macar saldırılarıyla eşzamanlı akın; II. Murad karşılık verdi", tur:"savas",
  onem:4, dunya:2, kapsam:"dis", etiket:["askeri","savas","konu-askeri"],
  yer_id:"",
  d:"846 (1442) yılında Macarların Osmanlı'ya karşı giriştiği saldırılarla eşzamanlı olarak İbrâhim Bey Osmanlı topraklarına akınlar düzenledi; II. Murad bu harekete karşılık beylik topraklarında yıkıcı bir sefer yaptı.",
  kaynak:"karamanogullari", odak_kimlik:["karaman"], kapsam_genis:true },

{ kimlik:"m-009609","toprak":true,  odak_yer:["Konya","Karaman"], taraflar:["karaman"], t:"1444-08-01", b:"İbrâhim Bey ile II. Murad arasında antlaşma; Osmanlı üstünlüğü kabul edildi", tur:"antlasma",
  onem:4, dunya:2, kapsam:"dis", etiket:["antlasma","vassal","konu-siyasi","konu-diplomasi"],
  yer_id:"",
  d:"Ağustos 1444'te İbrâhim Bey ile II. Murad arasında yapılan antlaşmayla Karamanoğulları Osmanlı üstünlüğünü kabul edip rehine verdi.",
  kaynak:"karamanogullari", odak_kimlik:["karaman"], kapsam_genis:true },

{ kimlik:"m-009647","toprak":true,  taraflar:["karaman"], t:"1448-01-01", b:"İbrâhim Bey Kıbrıs'tan Körkes Kalesi'ni aldı, Konya'yı yeniden başkent yaptı", tur:"toprak-kazanc",
  onem:2, dunya:1, kapsam:"dis", etiket:["toprak-kazanc","idari","konu-askeri","konu-idari"],
  yer_id:"Konya",
  d:"İbrâhim Bey, Kıbrıs Krallığı'ndan Körkes (Korikos) Kalesi'ni aldı ve yönetim merkezini yeniden Konya'ya taşıdı.",
  kaynak:"karamanogullari" },

{ kimlik:"m-009861","toprak":false,  taraflar:["karaman"], t:"1464-01-01", b:"Tâceddin İbrâhim Bey, Gevele Kalesi'ne giderken öldü", tur:"hukumdar",
  onem:3, dunya:1, kapsam:"ic", etiket:["hukumdar","konu-kisiler","konu-hanedan"],
  yer_id:"Karaman",
  d:"869 (1464) yılında Gevele Kalesi'ne giderken yolda ölen Tâceddin İbrâhim Bey, Lârende'de defnedildi. 37 yılı aşkın hükümdarlığı beyliğin son istikrarlı dönemiydi.",
  kaynak:"karamanogullari" },

{ kimlik:"m-009872","toprak":false,  odak_yer:["Konya","Karaman","Ermenek"], taraflar:["karaman"], t:"1465-01-01", b:"Pîr Ahmed, Osmanlı desteğiyle kardeşi İshak'ı yenip beyliğin tamamına hâkim oldu", tur:"isyan",
  onem:4, dunya:2, kapsam:"dis", etiket:["isyan","hukumdar","ittifak","konu-diplomasi","konu-isyan","konu-hanedan"],
  yer_id:"",
  d:"870 (1465) yılında Fâtih Sultan Mehmed'in desteğini alan Pîr Ahmed, kardeşi İshak'ı yenerek beyliğin tamamına hâkim oldu; İshak aynı yıl öldü.",
  kaynak:"karamanogullari", odak_kimlik:["karaman"], kapsam_genis:true },

{ kimlik:"m-009916","toprak":true,  taraflar:["karaman"], t:"1468-04-01", b:"Osmanlılar Gevele ve Konya'yı aldı, Pîr Ahmed dağlara çekildi", tur:"toprak-kayip",
  onem:5, dunya:3, kapsam:"dis", etiket:["savas","toprak-kayip","konu-askeri"],
  yer_id:"Konya",
  d:"Nisan 1468'de Fâtih'in seferi Gevele Kalesi ve Konya'nın Osmanlı'ya geçmesiyle sonuçlandı; Pîr Ahmed direnişini dağlık İç İl bölgesine taşımak zorunda kaldı.",
  kaynak:"karamanogullari" },

{ kimlik:"m-009957","toprak":true,  taraflar:["karaman"], t:"1471-01-01", b:"Kasım Bey, Akkoyunlu desteğiyle Konya'yı kısa süre geri aldı", tur:"isyan",
  onem:3, dunya:2, kapsam:"dis", etiket:["isyan","ittifak","konu-diplomasi","konu-isyan"],
  yer_id:"Konya",
  d:"Kasım Bey, Akkoyunlu Uzun Hasan'ın desteğini alarak Konya'yı kısa bir süreliğine geri aldıysa da kalıcı olamadı.",
  kaynak:"karamanogullari" },

{ kimlik:"m-009995","toprak":true,  odak_yer:["Ermenek","Silifke","Anamur"], taraflar:["karaman"], t:"1474-01-01", b:"Osmanlı seferi dağlık ve kıyı bölgeleri de tam denetime aldı", tur:"toprak-kayip",
  onem:4, dunya:2, kapsam:"dis", etiket:["askeri","toprak-kayip","konu-askeri"],
  yer_id:"",
  d:"1474 seferiyle Osmanlı, Karamanoğulları'nın hâlâ direniş gösterdiği dağlık ve kıyı bölgelerini de tam denetim altına aldı.",
  kaynak:"karamanogullari", kapsam_genis:true },

{ kimlik:"m-009996","toprak":true,  odak_yer:["Kayseri"], taraflar:["karaman"], t:"1474-01-01", b:"Gedik Ahmed Paşa'nın 1474 seferiyle Karaman Beyliği tam anlamıyla kontrol altına alındı; Kayseri'de Osmanlı idaresi kuruldu", tur:"toprak-kayip",
  onem:3, dunya:1, kapsam:"dis", etiket:["askeri","toprak-kayip","konu-askeri"],
  yer_id:"Kayseri",
  d:"15. yüzyılda Dulkadıroğulları, Ramazanoğulları ve Karamanoğulları arasında birkaç kez el değiştiren Kayseri, 879/1474'te Gedik Ahmed Paşa'nın Karaman Beyliği'ni kontrol altına almasıyla Osmanlı idaresine girdi ve Karaman beylerbeyiliğine bağlı sancak merkezi oldu.",
  kaynak:"TDV İslâm Ansiklopedisi, «Kayseri» https://islamansiklopedisi.org.tr/kayseri (879/1474) ; «Karamanoğulları» https://islamansiklopedisi.org.tr/karamanogullari", ic_not_t:"TDV yalnız yıl verir (879/1474); 1474-01-01 yıl hassasiyeti", ic_not_b:"LAB2-3112 düzeltme: önceki «Paşa Karamanoğulları'nı sona erdirdi»; dayanak: Tek kaynak (TDV Karamanoğulları, F. Sümer): 1474 seferi beyliği 'tam anlamıyla kontrol altına aldı'; hânedan sona ermedi — Kasım Bey II. Bayezid'e tâbi Silifke'de yaşadı, 1483'te öldü; İç İl'de Turgutoğlu Mahmud 1487'ye, Mustafa Bey 1500-1501 isyanına kadar hânedan iddiası sürdü. 'sona erdirdi' ifadesi kaldırıldı.", ic_not_d:"LAB2-3112 düzeltme: önceki «Karamanoğulları'nı sona erdirmesiyle»; dayanak: Tek kaynak (TDV Karamanoğulları, F. Sümer): 1474 seferi beyliği 'tam anlamıyla kontrol altına aldı'; hânedan sona ermedi — Kasım Bey II. Bayezid'e tâbi Silifke'de yaşadı, 1483'te öldü; İç İl'de Turgutoğlu Mahmud 1487'ye, Mustafa Bey 1500-1501 isyanına kadar hânedan iddiası sürdü. 'sona erdirdi' ifadesi kaldırıldı." },

{ kimlik:"m-010133","toprak":false,  odak_yer:["Ermenek","Silifke"], taraflar:["karaman"], t:"1483-01-01", b:"Kasım Bey öldü; İç İl'de Turgutoğlu Mahmud bey seçildi", tur:"hukumdar",
  onem:3, dunya:1, kapsam:"ic", etiket:["hukumdar","konu-kisiler","konu-hanedan"],
  yer_id:"",
  d:"Kasım Bey'in ölümünün ardından Karamanlı ileri gelenleri İç İl bölgesinde Turgutoğlu Mahmud'u bey olarak seçti; beyliğin son kalıntısı bu şekilde bir süre daha sürdü.",
  kaynak:"karamanogullari", kapsam_genis:true },

{ taraflar: ["memluk"], kimlik:"m-010163","toprak":true,  t:"1487-01-01", b:"Mahmud Bey Halep'e kaçtı; Karamanoğulları tarihe karıştı", tur:"son",
  onem:5, dunya:2, kapsam:"dis", etiket:["son","toprak-kayip","konu-askeri","konu-siyasi"],
  
  d:"892 (1487) yılında Mahmud Bey'in Memlük yanlısı tutumu üzerine gelen Osmanlı askerî harekâtı karşısında Halep'e kaçmasıyla Karamanoğulları'nın son kalıntısı da ortadan kalktı; iki asrı aşkın süren beylik tarihe karıştı.",
  kaynak:"karamanogullari", yer_id:"Halep" },

{ kimlik:"m-008766","toprak":false,  odak_yer:["Karaman"], taraflar:["karaman"], t:"1380-01-01", b:"Alâeddin Bey'in siparişiyle Yârcânî \"Karamannâme\"yi kaleme aldı", tur:"kultur",
  onem:3, dunya:1, kapsam:"ic", etiket:["kultur","edebiyat","konu-kultur"],
  yer_id:"",
  d:"Alâeddin Bey döneminde (1361-1398), Yârcânî mahlaslı bir şair, beyliğin tarihini şehnâme tarzında anlatan Farsça \"Karamannâme\"yi kaleme aldı. Eser, beyliğin tarihi için tek kaynak niteliğindedir; 16. yüzyıl başında Şikârî tarafından Türkçe nesre çevrilecektir.", ic_not_d:"LAB-3112 d’den taşındı: (1361-1398, kesin tarih TDV'de verilmiyor), … TDV'nin de belirttiği gibi",
  kaynak:"karamanogullari", odak_kimlik:["karaman"], kapsam_genis:true },

{ kimlik:"m-009062","toprak":false,  odak_yer:["Karaman","Konya"], taraflar:["karaman"], t:"1400-01-01", b:"Bölge tahıl, yün, deri, halı ve at ihraç ediyordu", tur:"ekonomi",
  onem:2, dunya:1, kapsam:"ic", etiket:["ekonomi","ticaret","konu-ekonomi"],
  yer_id:"",
  d:"Karamanoğulları toprakları buğday, arpa, yulaf ve pamuk üretiyor, ünlü Karaman koyunu ve soylu atlar yetiştiriyordu; tahıl, yün, deri, halı ve at Kıbrıs, Venedik, Ceneviz ve Memlük Sultanlığı'na ihraç ediliyordu.", ic_not_d:"(Tarih belirsiz, dönem geneli için temsilî tarih seçildi.)",
  kaynak:"karamanogullari", odak_kimlik:["karaman"], kapsam_genis:true },

{ kimlik:"m-008456","toprak":false,  odak_yer:["Karaman","Konya"], taraflar:["karaman"], t:"1350-01-01", b:"Türkmen oymak konfederasyonlarına dayanan toplumsal yapı", tur:"sosyal",
  onem:1, dunya:1, kapsam:"ic", etiket:["sosyal","idari","konu-idari","konu-sosyal"],
  yer_id:"",
  d:"Beylik, Türkmen oymak konfederasyonlarına dayanıyordu; hanedan toprakları aile üyeleri ve ileri gelen beyler arasında pay ediyordu. Zâviye ve tekkeler bölgede yaygındı, Konya'da Mevlevî geleneği güçlüydü.", ic_not_d:"(Tarih belirsiz, dönem geneli için temsilî tarih seçildi.)",
  kaynak:"karamanogullari", odak_kimlik:["karaman"], kapsam_genis:true },

{ kimlik:"m-009480","toprak":false,  taraflar:["karaman"], t:"1431-01-01", b:"Aksaray Ulucamii tamamlandı", tur:"mimari",
  onem:2, dunya:1, kapsam:"ic", etiket:["mimari","kultur","imar","konu-kultur","konu-imar"],
  yer_id:"Aksaray",
  d:"1431 yılında Aksaray'da beyliğin büyük camilerinden Ulucami'nin inşası tamamlandı.",
  kaynak:"karamanogullari" },

{ kimlik:"m-009583","toprak":false,  taraflar:["karaman"], t:"1441-01-01", b:"Mut'ta Lâl Ağa Camii yaptırıldı", tur:"mimari",
  onem:1, dunya:1, kapsam:"ic", etiket:["mimari","imar","konu-din","konu-imar"],
  yer_id:"",
  d:"1441 civarında Mut'ta Lâl Ağa Camii inşa edildi.", ic_not_d:"1441 civarında Mut'ta Lâl Ağa Camii inşa edildi; Mut'un atlas verisinde ayrı bir yerleşim kaydı bulunmuyor.",
  kaynak:"karamanogullari", yer_kon:[36.6469,33.4386] },

// ═══════════════════ ANADOLU (TÜRKİYE) SELÇUKLU DEVLETİ (1075-1308) ═══════════════════

{ kimlik:"m-004769","toprak":true,  taraflar:["buyuk-selcuklu","bizans"], t:"1071-08-26", b:"Malazgirt zaferi Anadolu'nun kapısını açtı", tur:"savas",
  onem:5, dunya:5, kapsam:"dis", etiket:["Malazgirt", "Büyük Selçuklu", "Bizans", "konu-askeri"],
  yer_id:"",
  d:"Büyük Selçuklu Sultanı Alparslan, Bizans İmparatoru IV. Romanos Diogenes'i Malazgirt'te ağır bir yenilgiye uğrattı; bu zafer Türkmen boylarının önündeki son büyük engeli kaldırarak Anadolu'nun kapılarını açtı. Anadolu Selçuklu Devleti'ni kuracak olan I. Süleyman Şah da bu fetih dalgasının içinde yer aldı.", ic_not_d:"(TDV `selcuklular` maddesinin taşıdığı baştaki bağlam; devletin kendisi 1075'te kurulacaktır.)",
  kaynak:"selcuklular", yer_kon:[39.1467,42.5397] },

{ kimlik:"m-004806","toprak":true,  ayni:"m-004846", taraflar:["selcuklu"], t:"1078-01-01", ic_not:"Çelişki: TDV «İznik» ana metni 1078, aynı madde Azîmî'den 1075 (467) fethini de aktarır. Yerleşim dilimi ve m-004846 ile aynı yıl (1078) alındı; CELISKI-DEFTERI Ç-POSTIT-1216-1 (post-it #227).", b:"I. Süleyman Şah tarafından kuruldu, İznik başkent oldu", tur:"kurulus",
  onem:5, dunya:2, kapsam:"ic", etiket:["kurulus", "İznik", "Süleyman Şah", "konu-siyasi"],
  yer_id:"İznik",
  d:"Malazgirt sonrası Anadolu'ya yayılan Türkmen beyleri arasından I. Süleyman Şah, İznik'i merkez edinerek Anadolu Selçuklu Devleti'ni kurdu. Devlet, kısa sürede Batı Anadolu'da Bizans'a karşı en güçlü Türk siyasi teşekkülü hâline geldi.",
  kaynak:"selcuklular" },

{ kimlik:"m-004864","toprak":false,  odak_yer:["İznik"], taraflar:["selcuklu"], t:"1080-01-01", b:"Fetih sonrası nüfus ve iskân politikası", tur:"sosyal",
  onem:2, dunya:1, kapsam:"ic", etiket:["iskan", "göç", "tehcir", "Rumlar", "konu-sosyal", "konu-demografi"],
  yer_id:"",
  d:"Kuruluş yıllarında Selçuklular, Bizans idaresindeki Batı Anadolu'ya akın yaptıklarında ele geçirdikleri Rum ailelerini kendi ülkelerine göç ettirip geniş araziler, çiftçilik araçları vererek beş yıl vergiden muaf tutuyordu; din ve milliyet farkı gözetmeyen bu adil yönetim sebebiyle Bizans idaresindeki bazı Rumlar da kendiliğinden Selçuklu topraklarına göç ediyordu.",
  kaynak:"selcuklular", kapsam_genis:true },

{ kimlik:"m-004880","toprak":true,  taraflar:["selcuklu"], t:"1081-01-01", b:"Süleyman Şah - Bizans barış antlaşması (Drakon Çayı sınırı)", tur:"antlasma",
  onem:3, dunya:3, kapsam:"dis", etiket:["Bizans", "antlaşma", "sınır", "konu-idari", "konu-diplomasi"],
  yer_id:"İzmit",
  d:"I. Süleyman Şah ile İmparator I. Aleksios Komnenos arasında yapılan antlaşmayla İzmit-İstanbul arasındaki Drakon (Dragos) çayı iki devlet arasında sınır kabul edildi. Bizans kaynaklarına göre Selçuklu hükümdarı Boğaziçi kıyılarında gümrük daireleri kurdurup gemilerden vergi almaktaydı.",
  kaynak:"selcuklular" },

{ kimlik:"m-004890","toprak":true,  taraflar:["selcuklu"], t:"1082-01-01", b:"Süleyman Şah sultan unvanını aldı", tur:"hukumdar",
  onem:2, dunya:2, kapsam:"ic", etiket:["unvan", "Süleyman Şah", "konu-hanedan"],
  yer_id:"İznik",
  d:"I. Süleyman Şah 1082 yılında sultan unvanını alarak Anadolu Selçuklu Devleti'nin bağımsız hükümdarlığını pekiştirdi.",
  kaynak:"selcuklular" },

{ kimlik:"m-004894","toprak":true,  taraflar:["selcuklu"], t:"1082-06-01", b:"Çukurova seferi: Tarsus, Adana, Misis'in fethi", tur:"toprak-kazanc",
  onem:3, dunya:2, kapsam:"ic", etiket:["Çukurova", "fetih", "konu-askeri"],
  yer_id:"Adana",
  d:"I. Süleyman Şah Çukurova'ya düzenlediği seferle Tarsus, Adana, Aynizerbâ ve Misis şehir ve kalelerini fethetti (1082-1083).",
  kaynak:"selcuklular" },

{ kimlik:"m-004909","toprak":true,  taraflar:["selcuklu"], t:"1084-12-12", b:"Antakya'nın fethi", tur:"toprak-kazanc",
  onem:4, dunya:3, kapsam:"dis", etiket:["Antakya", "fetih", "konu-askeri"],
  yer_id:"Antakya",
  d:"Antakya halkının şehri teslim edeceği haberi üzerine I. Süleyman Şah oğulları Kılıcarslan ve Dâvud ile birlikte Antakya'ya gitti ve şehri 12 Aralık 1084'te (477) kolayca ele geçirdi.",
  kaynak:"selcuklular" },

{ taraflar: ["selcuklu", "suriye-selcuklu"], kimlik:"m-004941","toprak":false,  t:"1086-06-04", b:"Süleyman Şah'ın Ayn Seylem'de ölümü", tur:"son",
  onem:4, dunya:2, kapsam:"dis", etiket:["Süleyman Şah", "Tutuş", "ölüm", "konu-siyasi", "konu-kisiler"],
  yer_id:"Halep",
  d:"Halep'i kuşatan I. Süleyman Şah'ın ordusu, Suriye Selçuklu Hükümdarı Tutuş'un kuvvetleriyle Aynüseylem'de karşılaştı; Emîr Çubuk'un saf değiştirmesi ve Artuk Bey'in manevralarıyla bozguna uğradı (18 Safer 479 / 4 Haziran 1086). Süleyman Şah bir rivayete göre savaşta öldü, diğerine göre intihar etti; Halep Mezarlığı'na defnedildi.",
  kaynak:"selcuklular" },

{ kimlik:"m-005010","toprak":false,  ayni:"m-005024", sonra:["m-005015"], sira_dayanak:"mantıksal (kaynaksız) — maddenin kendi metni: «Melikşah'ın ölümü üzerine serbest bırakılan Kılıcarslan»", taraflar:["selcuklu"], t:"1093-01-01", ic_not:"Post-it #227: 1092-01-01 Melikşah'ın ölümünden (19.11.1092) önceye düşüyordu; metin '1092 sonu - 1093 başı' diyor, m-005024 ile aynı yıl alındı.", b:"I. Kılıcarslan'ın İznik'e dönüp tahta çıkışı", tur:"hukumdar",
  onem:3, dunya:2, kapsam:"ic", etiket:["Kılıcarslan", "tahta çıkış", "konu-hanedan"],
  yer_id:"İznik",
  d:"Melikşah'ın ölümü üzerine serbest bırakılan Kılıcarslan, Yâvegiyye Türkmenleri'nden kalabalık bir topluluğu yanına alarak İznik'e döndü ve 1092 sonu - 1093 başında şehri Ebü'l-Kāsım'ın kardeşi Ebü'l-Gāzî'den teslim aldı.",
  kaynak:"selcuklular" },

{ kimlik:"m-005058","toprak":false,  taraflar:["selcuklu"], t:"1096-10-21", b:"Halk Haçlı Seferi'nin (Pierre l'Ermite) imhası", tur:"savas",
  onem:3, dunya:3, kapsam:"dis", etiket:["Haçlı Seferi", "Pierre l'Ermite", "konu-askeri"],
  yer_id:"İznik",
  d:"I. Kılıcarslan, keşiş Pierre l'Ermite idaresindeki köylü ve maceracılardan oluşan Halk Haçlı Seferi ordusunu 1 Zilkade 489 / 21 Ekim 1096'da hemen hemen tamamen imha etti.",
  kaynak:"selcuklular" },

{ kimlik:"m-005076","toprak":true,  ayni:"m-005075", taraflar:["selcuklu"], t:"1097-06-19", b:"I. Haçlı Seferi: İznik Bizans'a teslim edildi, başkent Konya'ya taşındı", tur:"toprak-kayip",
  onem:5, dunya:4, kapsam:"dis", etiket:["İznik", "I. Haçlı Seferi", "başkent", "konu-askeri", "konu-idari"],
  yer_id:"İznik",
  d:"I. Haçlı Seferi ordusunun kuşattığı İznik'te yardım ümidi kalmayan Selçuklu garnizonu, Bizans kumandanı Manuel Butumites'le anlaşarak şehri 19 Haziran 1097'de Bizans'a teslim etti; şehir Haçlılara değil Bizans'a geçti. Başkentini kaybeden I. Kılıcarslan, devletin merkezini Orta Anadolu'da Konya'ya taşımak zorunda kaldı — bu, Selçuklu tarihinin en kalıcı stratejik dönüşümlerinden biridir.",
  kaynak:"selcuklular",
  ic_not_kaynak:"IZNIK-1097-1010: başlık 'I. Haçlı Seferi İznik'i aldı' idi — TDV'ye göre şehir Haçlılara DEĞİL Bizans'a teslim edildi (D206). TDV `iznik` gövdesi GET 200 (10 Ekim 2026), birebir: \"… gören Türkler, Bizans Kumandanı Manuel Butumites’le anlaşarak şehri ona teslim ettiler (19 Haziran 1097).\" · TDV `haclilar`: \"Yardım alma ümidi kalmayan İznik garnizonu da şehri Bizans imparatoruna teslim etmeyi tercih etti (19 Haziran 1097). İznik’i ele geçirip yağmalayamayan Haçlılar bir hafta sonra …\" · TDV `selcuklular` (kaynak alanı) yalnız ay verir: \"… İznik kaybedildi (Haziran 1097) …\"; gün iznik/haclilar'dan. · TDV `konya`: \"Selçuklular’ın İznik’i 19 Haziran 1097’de Bizans’a teslim etmesi üzerine Selçuklu hükümdar ailesi tarafından Konya başşehir olarak seçildi.\"" },

{ kimlik:"m-005079","toprak":false,  taraflar:["selcuklu"], t:"1097-07-01", b:"Eskişehir (Dorylaion) yenilgisi", tur:"idari",
  onem:4, dunya:4, kapsam:"dis", etiket:["Konya", "başkent", "I. Haçlı Seferi", "konu-idari"],
  yer_id:"Eskişehir",
  d:"İznik'in kaybından sonra I. Kılıcarslan'ın ordusu Eskişehir yakınında Haçlı ordusuna yenildi (Temmuz 1097). Selçuklular Marmara ve Batı Anadolu'yu Bizans'a bırakıp Orta Anadolu'ya çekilmek zorunda kaldı; Kılıcarslan Konya'yı devletin yeni merkezi yaptı.",
  kaynak:"selcuklular" },

{ kimlik:"m-005147","toprak":false,  taraflar:["selcuklu"], t:"1101-01-01", b:"Niksar'da Haçlı ordusunun yok edilmesi", tur:"savas",
  onem:3, dunya:3, kapsam:"dis", etiket:["Haçlı Seferi", "Danişmendliler", "ittifak", "konu-askeri", "konu-diplomasi"],
  yer_id:"Niksar",
  d:"I. Kılıcarslan, Danişmendli Gümüştegin Gazi ile ittifak yaparak Antakya Prinkepsi Bohemound'u kurtarmak için Niksar'a yürüyen Lombard Haçlı ordusuna karşı 1101'de parlak bir zafer kazandı; diğer Haçlı güçleri de Ereğli (Konya) yakınlarında yok edildi.",
  kaynak:"selcuklular" },

{ kimlik:"m-005169","toprak":true,  taraflar:["selcuklu"], t:"1103-01-01", b:"Elbistan ve Maraş Ermenilerinin Haçlılardan kurtarılması", tur:"savas",
  onem:2, dunya:2, kapsam:"dis", etiket:["Ermeniler", "Elbistan", "konu-askeri"],
  yer_id:"Elbistan",
  d:"Haçlılar'dan zulüm görmüş olan Elbistan Ermenileri'nin ricası üzerine I. Kılıcarslan Haçlıları buradan ve Maraş'tan uzaklaştırdı.",
  kaynak:"selcuklular" },

{ kimlik:"m-005210","toprak":true,  taraflar:["selcuklu"], t:"1106-09-02", b:"Malatya'nın fethi", tur:"toprak-kazanc",
  onem:3, dunya:2, kapsam:"ic", etiket:["Malatya", "fetih", "konu-askeri"],
  yer_id:"Malatya",
  d:"Danişmendli Gümüştegin Gazi'nin ölümünün ardından I. Kılıcarslan, doğunun mâmur şehirlerinden Malatya'yı 1 Muharrem 500 / 2 Eylül 1106'da ele geçirdi.",
  kaynak:"selcuklular" },

{ kimlik:"m-005223","toprak":false,  taraflar:["selcuklu"], t:"1107-07-13", b:"I. Kılıcarslan'ın Habur Nehri'nde ölümü", tur:"son",
  onem:3, dunya:2, kapsam:"dis", etiket:["Kılıcarslan", "Muhammed Tapar", "ölüm", "konu-siyasi", "konu-kisiler"],
  yer_id:"Musul",
  d:"Güneydoğu Anadolu beylerine güvenerek Büyük Selçuklu Hükümdarı Muhammed Tapar'ın Musul valisi Çavlı Sakavu ile savaşa giren I. Kılıcarslan, müttefiklerinin ayrılması üzerine esir düşmemek için Habur çayına atını sürdü ve boğularak öldü (500/1107).",
  kaynak:"selcuklular" },

{ kimlik:"m-005249","toprak":false,  taraflar:["selcuklu"], t:"1110-01-01", b:"Melikşah (Şâhinşah)'ın Konya'da tahta çıkışı", tur:"hukumdar",
  onem:2, dunya:1, kapsam:"ic", etiket:["Melikşah", "taht", "konu-hanedan"],
  yer_id:"Konya",
  d:"Büyük Selçuklu Sultanı Muhammed Tapar, Anadolu'daki otorite boşluğu üzerine I. Kılıcarslan'ın büyük oğlu Melikşah'ı (Şâhinşah) Konya'ya gönderdi; Melikşah 503 (1110) yılında tahta oturdu.",
  kaynak:"selcuklular" },

{ kimlik:"m-005297","toprak":false,  taraflar:["selcuklu"], t:"1116-01-01", b:"I. Mesud'un kardeşinden tahtı alması", tur:"hukumdar",
  onem:3, dunya:2, kapsam:"ic", etiket:["Mesud", "taht kavgası", "Danişmendliler", "konu-hanedan"],
  yer_id:"Konya",
  d:"Kayınpederi Danişmendli Emîr Gazi'nin desteğiyle Mesud, hükümdarlığı ağabeyi Melikşah'ın elinden aldı (510/1116); Melikşah'ın gözlerine mil çekildi ve ertesi yıl öldürüldü.",
  kaynak:"mesud-i" },

{ kimlik:"m-005501","toprak":true,  taraflar:["selcuklu"], t:"1134-01-01", b:"Emîr Gazi'nin ölümü, Ankara ve Kastamonu'nun ilhakı", tur:"toprak-kazanc",
  onem:2, dunya:1, kapsam:"ic", etiket:["Danişmendliler", "Ankara", "Kastamonu", "konu-askeri", "konu-kisiler"],
  yer_id:"Ankara",
  d:"Danişmendli Emîr Gazi'nin 1134'te ölümü üzerine I. Mesud, Ankara ve Kastamonu dahil önemli toprakları Selçuklu topraklarına kattı.",
  kaynak:"mesud-i" },

{ kimlik:"m-005566","toprak":false,  odak_yer:["Konya","Kastamonu","Elbistan"], taraflar:["selcuklu"], t:"1140-01-01", b:"İlk Selçuklu parasının basılması", tur:"idari",
  onem:3, dunya:2, kapsam:"ic", etiket:["para", "sikke", "I. Mesud", "konu-idari", "konu-ekonomi"],
  yer_id:"",
  d:"Anadolu'da ilk Selçuklu parası I. Mesud tarafından bastırıldı; onun hükümdarlığının başında Konya, Niğde ve Afyonkarahisar bölgeleriyle sınırlı olan Selçuklu ülkesi öldüğünde Eskişehir, Ankara, Çankırı, Kastamonu ve Elbistan'ı da içine alacak şekilde genişlemişti.",
  kaynak:"mesud-i", kapsam_genis:true },

{ kimlik:"m-005625","toprak":false,  taraflar:["selcuklu"], t:"1146-01-01", b:"Bizans İmparatoru Manuel'in Konya seferinin püskürtülmesi", tur:"savas",
  onem:3, dunya:3, kapsam:"dis", etiket:["Bizans", "Manuel Komnenos", "konu-askeri"],
  yer_id:"Konya",
  d:"Bizans İmparatoru Manuel Komnenos, Türkmen akınlarına karşılık vermek için büyük bir orduyla Konya'ya kadar geldiyse de başarı gösteremeyip ağır kayıplarla geri döndü ve bir daha I. Mesud ile savaşmadı.",
  kaynak:"selcuklular" },

{ kimlik:"m-005654","toprak":false,  taraflar:["selcuklu"], t:"1147-10-26", b:"Dorylaeum'da (Eskişehir) Alman Haçlı ordusunun yenilgisi", tur:"savas",
  onem:4, dunya:4, kapsam:"dis", etiket:["II. Haçlı Seferi", "III. Konrad", "Eskişehir", "konu-askeri"],
  yer_id:"Eskişehir",
  d:"I. Mesud, II. Haçlı Seferi kapsamında Anadolu'ya geçen Alman İmparatoru III. Konrad'ın ordusunu Eskişehir yöresinde ağır bir yenilgiye uğrattı; imparator çok az bir kuvvetle İstanbul'a dönebildi.",
  kaynak:"mesud-i" },

{ kimlik:"m-005676","toprak":true,  taraflar:["selcuklu"], t:"1149-01-01", b:"Maraş'ın Haçlılardan (Josselin) alınması", tur:"toprak-kazanc",
  onem:2, dunya:2, kapsam:"dis", etiket:["Maraş", "Haçlılar", "konu-askeri"],
  yer_id:"Maraş",
  d:"I. Mesud ve oğlu Kılıcarslan, Urfa Kontu II. Josselin'den Maraş'ı fethetti.",
  kaynak:"mesud-i" },

{ kimlik:"m-005740","toprak":false,  taraflar:["selcuklu"], t:"1155-01-01", b:"I. Mesud'un ölümü, II. Kılıcarslan'ın tahta çıkışı", tur:"hukumdar",
  onem:3, dunya:2, kapsam:"ic", etiket:["Mesud", "Kılıcarslan", "veraset", "konu-kisiler", "konu-hanedan"],
  yer_id:"Konya",
  d:"I. Mesud 550 (1155) yılında öldü; yerine oğlu II. Kılıcarslan geçti. Mesud'un ölümü sırasında Selçuklu ülkesi büyük ölçüde genişlemiş, Batılılar Anadolu'yu 'Turchia' adıyla anmaya başlamıştı.",
  kaynak:"selcuklular" },

{ kimlik:"m-005823","toprak":false,  taraflar:["selcuklu"], t:"1162-01-01", b:"II. Kılıcarslan'ın İstanbul'da Bizans ile barışı", tur:"antlasma",
  onem:2, dunya:2, kapsam:"dis", etiket:["Bizans", "barış", "İstanbul", "konu-diplomasi"],
  yer_id:"İstanbul",
  d:"II. Kılıcarslan 1000 süvariyle İstanbul'a giderek İmparator Manuel Komnenos ile bir barış antlaşması müzakere etti.",
  kaynak:"kilicarslan-ii" },

{ kimlik:"m-005950","toprak":true,  taraflar:["selcuklu"], t:"1174-01-01", b:"Sivas, Niksar, Tokat'ın Danişmendlilerden alınması", tur:"toprak-kazanc",
  onem:3, dunya:2, kapsam:"ic", etiket:["Danişmendliler", "Sivas", "konu-askeri"],
  yer_id:"Sivas",
  d:"Musul-Halep Atabegi Nûreddin Zengî'nin ölümünün ardından II. Kılıcarslan, Danişmendlilerden Sivas, Niksar, Tokat ve Komana'yı ele geçirdi.",
  kaynak:"kilicarslan-ii" },

{ kimlik:"m-005988","toprak":false,  taraflar:["selcuklu"], t:"1176-09-17", b:"II. Kılıçarslan, Myriokephalon'da Bizans'ı yendi", tur:"savas",
  onem:5, dunya:4, kapsam:"dis", etiket:["Myriokephalon", "Bizans", "Manuel Komnenos", "konu-askeri"],
  yer_id:"",
  d:"Bizans İmparatoru I. Manuel Komnenos, Selçuklu başkenti Konya'yı ele geçirmek amacıyla düzenlediği büyük seferde Frigya'daki Myriokephalon (Miryokefalon) geçidinde II. Kılıçarslan'a ağır bir yenilgiye uğradı (17 Eylül 1176). Bizans'ın Anadolu içlerine yönelik son büyük askerî girişimi olan bu bozgun, Anadolu'nun Türkleşmesinin artık geri döndürülemez olduğunu tescil etti — çağdaşları bu zaferi ikinci bir Malazgirt olarak andı.",
  kaynak:"selcuklular", yer_kon:[38.2967,29.735] },

{ kimlik:"m-006008","toprak":true,  taraflar:["selcuklu"], t:"1178-01-01", b:"Danişmendli topraklarının Selçuklu Devleti'ne ilhakı", tur:"toprak-kazanc",
  onem:5, dunya:2, kapsam:"ic", etiket:["Danişmendliler", "ilhak", "Kayseri", "Malatya", "konu-askeri", "konu-siyasi"],
  yer_id:"Kayseri",
  d:"574'te (1178) Kayseri, Sivas, Niksar, Tokat, Amasya ve Malatya'yı elinde tutan Danişmendli topraklarının Selçuklu topraklarına katılmasıyla hem siyasî-millî birlik kuruldu hem de Anadolu Selçuklu Devleti büyük bir devlet durumuna yükseldi.",
  kaynak:"selcuklular" },

{ kimlik:"m-006080","toprak":true,  taraflar:["selcuklu"], t:"1184-01-01", b:"II. Kılıcarslan'ın ülkeyi on bir oğlu arasında taksimi", tur:"bolunme",
  onem:4, dunya:2, kapsam:"ic", etiket:["taksim", "şehzadeler", "konu-siyasi"],
  yer_id:"Konya",
  d:"II. Kılıcarslan hayatının son yıllarında (580/1184-85) ülkesini on bir oğlu arasında paylaştırdı; böylece büyük gayretlerle kurduğu birleşik Selçuklu ülkesi on bir parçaya bölündü.",
  kaynak:"kilicarslan-ii" },

{ kimlik:"m-006105","toprak":true,  taraflar:["selcuklu"], t:"1185-01-01", b:"Amisos (Samsun) limanının fethi", tur:"ekonomi",
  onem:3, dunya:1, kapsam:"ic", etiket:["Samsun", "liman", "Karadeniz ticareti", "konu-ekonomi", "konu-ulastirma"],
  yer_id:"Samsun",
  d:"İç ve dış ticareti geliştirmek amacıyla ticaret yollarının güvenliğini sağlamaya yönelik politika çerçevesinde Karadeniz kıyısındaki önemli liman şehri Amisos (Samsun) yaklaşık 1185'te fethedildi; bu, Sinop ve Antalya ile birlikte Selçuklu deniz ticaret ağının temel taşlarından biri oldu.",
  kaynak:"selcuklular" },

{ kimlik:"m-006226","toprak":false,  taraflar:["selcuklu"], t:"1192-08-26", b:"II. Kılıcarslan'ın ölümü", tur:"son",
  onem:3, dunya:2, kapsam:"ic", etiket:["Kılıcarslan", "ölüm", "Aksaray", "konu-siyasi", "konu-kisiler"],
  yer_id:"Aksaray",
  d:"II. Kılıcarslan, Aksaray kuşatması sırasında 26 Ağustos 1192'de öldü ve Konya'ya defnedildi. Yerine oğlu I. Gıyâseddin Keyhusrev geçti.",
  kaynak:"kilicarslan-ii" },

{ kimlik:"m-006266","toprak":false,  taraflar:["selcuklu"], t:"1196-01-01", b:"II. Süleyman Şah'ın kardeşini tahttan indirmesi", tur:"isyan",
  onem:3, dunya:1, kapsam:"ic", etiket:["taht kavgası","Keyhusrev","taht-kavgasi","konu-isyan","konu-hanedan"],
  yer_id:"Konya",
  d:"I. Gıyâseddin Keyhusrev, kardeşi II. Süleyman Şah tarafından tahttan indirildi (593/1196); Süleyman Şah kardeşlerinin topraklarını da ele geçirerek ülkenin siyasî birliğini yeniden kurmaya çalıştı.",
  kaynak:"keyhusrev-i" },

{ kimlik:"m-006349","toprak":false,  odak_yer:["Erzurum","Tiflis"], taraflar:["selcuklu"], t:"1202-01-01", b:"II. Süleyman Şah'ın Gürcistan seferi", tur:"savas",
  onem:2, dunya:1, kapsam:"dis", etiket:["Gürcistan", "sefer", "konu-askeri"],
  yer_id:"",
  d:"II. Süleyman Şah 1202'de Gürcistan'a düzenlediği seferden bir netice elde edemedi.",
  kaynak:"selcuklular", kapsam_genis:true },

{ kimlik:"m-006399","toprak":false,  taraflar:["selcuklu"], t:"1204-01-01", b:"II. Süleyman Şah'ın ölümü, III. Kılıcarslan'ın tahta çıkışı", tur:"hukumdar",
  onem:2, dunya:1, kapsam:"ic", etiket:["veraset", "III. Kılıcarslan", "konu-kisiler", "konu-hanedan"],
  yer_id:"Konya",
  d:"II. Süleyman Şah 1204'te vefat etti; yerine geçen oğlu III. Kılıcarslan'ın yedi sekiz ay süren hükümdarlığı sırasında Isparta yöresi fethedildi.",
  kaynak:"selcuklular" },

{ kimlik:"m-006428","toprak":false,  taraflar:["selcuklu"], t:"1204-06-01", b:"I. Keyhusrev'in İstanbul'a sığınması", tur:"vassal",
  onem:2, dunya:2, kapsam:"dis", etiket:["Bizans", "İstanbul", "sürgün", "IV. Haçlı Seferi", "konu-siyasi", "konu-demografi"],
  yer_id:"İstanbul",
  d:"Tahttan indirilmesinin ardından çeşitli saraylarda sürgün yaşayan I. Gıyâseddin Keyhusrev, IV. Haçlı Seferi'nin İstanbul'u işgalinin ardından şehre sığındı ve Manuel Mavrozomes'in kızıyla evlendi.",
  kaynak:"keyhusrev-i" },

{ kimlik:"m-006444","toprak":false,  taraflar:["selcuklu"], t:"1205-01-01", b:"I. Keyhusrev'in ikinci kez tahta çıkışı", tur:"hukumdar",
  onem:3, dunya:1, kapsam:"ic", etiket:["Keyhusrev", "ikinci saltanat", "konu-hanedan"],
  yer_id:"Konya",
  d:"I. Gıyâseddin Keyhusrev 601 (1205) yılında Selçuklu tahtına ikinci kez çıktı ve oğullarını bölge valisi olarak atadı.",
  kaynak:"keyhusrev-i" },

{ kimlik:"m-006467","toprak":false,  taraflar:["selcuklu"], t:"1206-01-01", b:"Kayseri Gevher Nesibe Darüşşifası ve Tıp Medresesi'nin kuruluşu", tur:"bilim",
  onem:4, dunya:2, kapsam:"ic", etiket:["tıp","hastane","Kayseri","Gevher Nesibe","imar","konu-bilim","konu-imar","konu-egitim"],
  yer_id:"Kayseri",
  d:"I. Gıyâseddin Keyhusrev ve kız kardeşi Gevher Nesibe Hatun tarafından Kayseri'de Gevher Nesibe Darüşşifası ve bitişiğindeki Gıyâseddin Keyhusrev Tıp Medresesi kuruldu; Anadolu Selçuklu döneminin en erken şifahane-tıp medresesi kompleksidir.",
  kaynak:"bimaristan" },

{ kimlik:"m-006478","toprak":true,  taraflar:["selcuklu"], t:"1207-01-01", b:"Antalya'nın fethi", tur:"toprak-kazanc",
  onem:4, dunya:2, kapsam:"ic", etiket:["Antalya", "liman", "fetih", "konu-askeri", "konu-ulastirma"],
  yer_id:"Antalya",
  d:"I. Gıyâseddin Keyhusrev, ikinci sultanlığı döneminde Denizli ve Antalya yörelerini ele geçirdi (603/1207); Antalya'nın fethi Selçuklu ticaretine büyük katkı sağladı.",
  kaynak:"selcuklular" },

{ kimlik:"m-006543","toprak":false,  taraflar:["selcuklu"], t:"1211-01-01", b:"I. Keyhusrev'in Alaşehir'de ölümü", tur:"son",
  onem:3, dunya:2, kapsam:"dis", etiket:["Laskaris", "İznik Rum İmparatorluğu", "ölüm", "konu-siyasi", "konu-kisiler"],
  yer_id:"Alaşehir",
  d:"I. Gıyâseddin Keyhusrev, İznik Rum İmparatoru Theodoros Laskaris'e karşı giriştiği savaşta 607 (1211) yılında öldü ve Konya'daki türbesine defnedildi. Yerine büyük oğlu I. İzzeddin Keykâvus geçti.",
  kaynak:"keyhusrev-i" },

{ kimlik:"m-006573","toprak":false,  taraflar:["selcuklu"], t:"1214-01-01", b:"I. Keykâvus'un fütüvvet teşkilatına girişi", tur:"sosyal",
  onem:3, dunya:1, kapsam:"ic", etiket:["Ahilik", "fütüvvet", "Sühreverdi", "konu-din", "konu-sosyal"],
  yer_id:"Konya",
  d:"I. İzzeddin Keykâvus, Abbâsî Halifesi Nâsır-Lidînillâh'ın elçisi Şehâbeddin es-Sühreverdî vasıtasıyla fütüvvet teşkilatına girdi (1214); bu olay Anadolu'da Ahiliğin ortaya çıkışının başlangıcı kabul edilir.",
  kaynak:"selcuklular" },

{ kimlik:"m-006578","toprak":true,  taraflar:["selcuklu"], t:"1214-11-02", b:"Sinop'un fethi", tur:"toprak-kazanc",
  onem:4, dunya:2, kapsam:"ic", etiket:["Sinop", "liman", "Trabzon Rum", "konu-askeri", "konu-ulastirma"],
  yer_id:"Sinop",
  d:"I. İzzeddin Keykâvus, Karadeniz'in önemli limanı Sinop'u 26 Cemâziyelâhir 611 / 2 Kasım 1214'te fethetti; Trabzon Rum İmparatoru'nu esaretten kurtararak Trabzon'u 1243'e kadar Selçuklu'ya tâbi kıldı.",
  kaynak:"keykavus-i" },

{ kimlik:"m-006605","toprak":true,  taraflar:["selcuklu"], t:"1216-01-22", b:"Antalya'nın Franklardan geri alınması", tur:"toprak-kazanc",
  onem:3, dunya:2, kapsam:"ic", etiket:["Antalya", "Franklar", "konu-askeri"],
  yer_id:"Antalya",
  d:"I. İzzeddin Keykâvus, Frank kontrolüne geçmiş olan Antalya'yı 30 Ramazan 612 / 22 Ocak 1216'da geri aldı ve şehre Mübârizüddin Ertokuş'u vali tayin etti.",
  kaynak:"keykavus-i" },

{ kimlik:"m-006608","toprak":true,  odak_yer:["Vahga","Sis (Kozan)"], taraflar:["selcuklu"], t:"1216-06-01", b:"Çukurova Ermeni Krallığı ile tâbiiyet antlaşması", tur:"antlasma",
  onem:2, dunya:2, kapsam:"dis", etiket:["Ermeni Krallığı", "haraç", "konu-diplomasi"],
  yer_id:"",
  d:"Çinçin ve Hacın kalelerindeki zaferlerin ardından I. İzzeddin Keykâvus, Ermeni Krallığı'nı yıllık 20.000 altın haraç ödemeye ve Selçuklu üstünlüğünü tanımaya mecbur bıraktı.",
  kaynak:"keykavus-i", kapsam_genis:true },

{ kimlik:"m-006619","toprak":false,  taraflar:["selcuklu"], t:"1217-01-01", b:"Sivas Keykâvus Darüşşifası'nın inşası", tur:"bilim",
  onem:3, dunya:1, kapsam:"ic", etiket:["hastane","Sivas","tıp","imar","konu-bilim","konu-imar"],
  yer_id:"Sivas",
  d:"I. İzzeddin Keykâvus 1217'de Sivas'ta kendi adını taşıyan darüşşifayı (hastane) yaptırdı; sultan 1220'de bu hastanenin türbesine defnedildi.",
  kaynak:"bimaristan" },

{ kimlik:"m-006662","toprak":false,  taraflar:["selcuklu"], t:"1220-01-01", b:"I. Keykâvus'un ölümü, I. Alâeddin Keykubad'ın tahta çıkışı", tur:"hukumdar",
  onem:3, dunya:2, kapsam:"ic", etiket:["veraset", "Keykubad", "konu-kisiler", "konu-hanedan"],
  yer_id:"Sivas",
  d:"I. İzzeddin Keykâvus Şevval 616 (Ocak 1220) içinde Viranşehir yakınında öldü; kardeşi I. Alâeddin Keykubad Sivas'ta sultan ilân edilip ardından Konya'da halifenin de tasdikiyle tahta oturdu.",
  kaynak:"keykubad-i" },

{ kimlik:"m-006705","toprak":true,  taraflar:["selcuklu"], t:"1222-01-01", b:"Alanya (Kalonoros)'ın fethi ve tersanenin kuruluşu", tur:"toprak-kazanc",
  onem:4, dunya:2, kapsam:"ic", etiket:["Alanya","tersane","Akdeniz","imar","islahat","konu-askeri","konu-imar","konu-islahat"],
  yer_id:"Alanya",
  d:"I. Alâeddin Keykubad, Antalya'nın doğusundaki Kalonoros Kalesi'ni 619 (1222) yılında alıp yeniden inşa ettirerek Alâiye adını verdi; burada bir tersane kurdurdu.",
  kaynak:"keykubad-i" },

{ kimlik:"m-006720","toprak":false,  odak_yer:["Antalya","Alanya"], taraflar:["selcuklu"], t:"1223-01-01", b:"Venedik ve Kıbrıs Frankları ile ticarî antlaşmalar", tur:"idari",
  onem:2, dunya:1, kapsam:"dis", etiket:["Venedik", "Kıbrıs", "ticaret antlaşması", "konu-idari", "konu-diplomasi"],
  yer_id:"",
  d:"Antalya ve Alâiye limanlarının fethinin ardından deniz ticaretine hâkim olan Venedikliler ve Kıbrıs Frankları ile ticarî anlaşmalar yapılarak Selçuklu dış ticaretinin güvenliği ve gelişmesi sağlandı.",
  kaynak:"selcuklular", kapsam_genis:true },

{ kimlik:"m-006728","toprak":true,  taraflar:["selcuklu"], t:"1224-01-01", b:"Suğdak seferi", tur:"toprak-kazanc",
  onem:3, dunya:2, kapsam:"dis", etiket:["Kırım", "Suğdak", "ticaret", "konu-askeri", "konu-ekonomi"],
  yer_id:"",
  d:"Hüsâmeddin Çoban komutasındaki Selçuklu donanması Karadeniz'in kuzeyindeki Suğdak şehrini fethetti (1224); Çoban burada bir cami yaptırıp görevliler tayin etti. Sefer Selçukluların ticarete verdiği önemi göstermektedir.",
  kaynak:"selcuklular", yer_kon:[44.8482,34.9728] },

{ kimlik:"m-006731","toprak":false,  taraflar:["selcuklu"], t:"1224-06-01", b:"I. Keykubad'ın Konya'da hastane ve ulucamiler yaptırması", tur:"mimari",
  onem:2, dunya:1, kapsam:"ic", etiket:["Konya", "hastane", "ulucami", "imar", "konu-bilim", "konu-imar"],
  yer_id:"Konya",
  d:"İmar faaliyetleri ve hayırseverliğiyle tanınan I. Alâeddin Keykubad, Orta Anadolu şehirlerinde çeşitli ulucamiler yaptırdı ve Konya'da bir hastahane inşa ettirdi.",
  kaynak:"keykubad-i" },

{ kimlik:"m-006757","toprak":true,  taraflar:["selcuklu"], t:"1226-01-01", b:"Kâhta, Hısnımansûr ve Çemişkezek'in Artuklulardan alınması", tur:"toprak-kazanc",
  onem:2, dunya:1, kapsam:"ic", etiket:["Artuklular", "Kâhta", "konu-askeri"],
  yer_id:"Kâhta",
  d:"I. Alâeddin Keykubad 623 (1226) yılında Artuklulardan Kâhta, Hısnımansûr ve Çemişkezek'i aldı.",
  kaynak:"keykubad-i" },

{ kimlik:"m-006772","toprak":false,  taraflar:["selcuklu"], t:"1227-01-01", b:"Bahâeddin Veled ve ailesinin (Mevlânâ) Konya'ya yerleşmesi", tur:"sosyal",
  onem:3, dunya:2, kapsam:"ic", etiket:["Mevlânâ", "Bahâeddin Veled", "göç", "konu-sosyal", "konu-demografi"],
  yer_id:"Konya",
  d:"Moğol istilâsı endişesiyle 1219 sonlarında Belh'ten ayrılan Bahâeddin Veled, Malatya, Erzincan, Akşehir ve yedi yıl kaldığı Lârende (Karaman) üzerinden geçerek yaklaşık 1226-1228'de oğlu Celâleddin (Mevlânâ) ile birlikte Konya'ya yerleşti.",
  kaynak:"bahaeddin-veled" },

{ kimlik:"m-006789","toprak":true,  taraflar:["selcuklu"], t:"1228-01-01", b:"Mengücükoğulları Beyliği'nin ilhakı", tur:"toprak-kazanc",
  onem:3, dunya:1, kapsam:"ic", etiket:["Mengücükoğulları", "Erzincan", "konu-askeri"],
  yer_id:"Erzincan",
  d:"I. Alâeddin Keykubad 625 (1228) yılında Erzincan-Kemah çevresindeki Mengücükoğulları Beyliği'ni ortadan kaldırarak topraklarını Selçuklu Devleti'ne kattı.",
  kaynak:"keykubad-i" },

{ kimlik:"m-006814","toprak":false,  taraflar:["selcuklu"], t:"1229-01-01", b:"Sultan Hanı kervansaraylarının inşası", tur:"ekonomi",
  onem:3, dunya:1, kapsam:"ic", etiket:["kervansaray","ticaret yolu","Sultan Hanı","imar","konu-ekonomi","konu-imar"],
  yer_id:"Konya",
  d:"I. Alâeddin Keykubad, biri Konya-Aksaray, diğeri Kayseri-Sivas yolu üzerinde olmak üzere Sultan Hanı adını taşıyan iki muhteşem kervansaray yaptırdı; bu yapılar ticaret yollarının güvenliğini sağlama politikasının simgesi oldu.",
  kaynak:"keykubad-i" },

{ taraflar: ["selcuklu", "harizmsah"], kimlik:"m-006834","toprak":false,  t:"1230-01-01", b:"Yassıçemen Savaşı", tur:"savas",
  onem:4, dunya:4, kapsam:"dis", etiket:["Celâleddin Harizmşah", "Eyyûbîler", "ittifak", "konu-askeri", "konu-diplomasi"],
  yer_id:"Erzincan",
  d:"I. Alâeddin Keykubad, Eyyûbî müttefikleriyle birlikte Erzincan yakınındaki Yassıçemen'de Celâleddin Harizmşah'ın ordusunu 627 (1230) yılında ağır bir yenilgiye uğrattı; bu zaferle Selçuklu sınırları doğuda Erzurum ötesine ve Van gölü havzasına ulaştı.",
  kaynak:"keykubad-i" },

{ kimlik:"m-006839","toprak":false,  taraflar:["selcuklu"], t:"1230-06-01", b:"Ahi Evran'ın esnaf teşkilatını kurması", tur:"sosyal",
  onem:3, dunya:1, kapsam:"ic", etiket:["Ahilik", "esnaf", "Ahi Evran", "konu-ekonomi", "konu-din", "konu-sosyal"],
  yer_id:"Kayseri",
  d:"Ahî unvanıyla anılan Şeyh Nasîrüddin Mahmûd el-Hûyî'nin (Ahi Evran) I. Alâeddin Keykubad döneminde Anadolu'da esnaf teşkilatı olan Ahiliğin örgütlenmesini kurduğu belirtilir.",
  kaynak:"selcuklular" },

{ kimlik:"m-006857","toprak":false,  taraflar:["selcuklu"], t:"1231-02-23", b:"Bahâeddin Veled'in Konya'da vefatı", tur:"sosyal",
  onem:2, dunya:1, kapsam:"ic", etiket:["Bahâeddin Veled", "Mevlânâ", "ölüm", "konu-kisiler", "konu-sosyal"],
  yer_id:"Konya",
  d:"Mevlânâ'nın babası, döneminin önde gelen âlim ve sûfîlerinden Bahâeddin Veled, 18 Rebîülâhir 628 / 23 Şubat 1231'de bir cuma günü Konya'da vefat etti.",
  kaynak:"bahaeddin-veled" },

{ kimlik:"m-006885","toprak":false,  taraflar:["selcuklu"], t:"1234-01-01", b:"Muhyiddin İbnü'l-Arabî'nin Malatya ve Konya'daki faaliyetleri", tur:"kultur",
  onem:3, dunya:1, kapsam:"ic", etiket:["İbnü'l-Arabî", "tasavvuf", "vahdet-i vücûd", "konu-din", "konu-kultur"],
  yer_id:"Malatya",
  d:"Vahdet-i vücûd görüşleriyle İslâm düşüncesini derinden etkileyen Muhyiddin İbnü'l-Arabî, Sadreddin Konevî'nin babası Mecdüddin İshak ile birlikte Bağdat'tan Anadolu'ya gelip Malatya ve Konya'da ilim-irfan meclisleri düzenledi, talebe yetiştirdi ve dönemin Selçuklu sultanlarına nasihatlerde bulundu; 1240'taki ölümüne kadar Konevî'nin en önemli hocası oldu.",
  kaynak:"sadreddin-konevi" },

{ kimlik:"m-006902","toprak":false,  taraflar:["selcuklu"], t:"1235-01-01", b:"Çankırı Atabey Ferruh Hastahanesi'nin inşası", tur:"bilim",
  onem:2, dunya:1, kapsam:"ic", etiket:["hastane","Çankırı","imar","konu-bilim","konu-imar"],
  yer_id:"Çankırı",
  d:"Anadolu Selçuklu döneminde Çankırı'da Atabey Ferruh Hastahanesi 1235 yılında inşa edildi.",
  kaynak:"bimaristan" },

{ kimlik:"m-006946","toprak":false,  taraflar:["selcuklu"], t:"1237-05-31", b:"I. Alâeddin Keykubad'ın ölümü", tur:"son",
  onem:4, dunya:2, kapsam:"ic", etiket:["Keykubad", "ölüm", "zehirlenme", "konu-siyasi", "konu-kisiler"],
  yer_id:"Kayseri",
  d:"Anadolu Selçuklu Devleti'nin altın çağını yaşatan I. Alâeddin Keykubad, 4 Şevval 634 / 31 Mayıs 1237'de bir ziyafette zehirlenerek öldü ve Konya'ya defnedildi. Ölümüyle devletin yükseliş devri sona erdi, yerine geçen oğlu II. Gıyâseddin Keyhusrev ile çöküş devri başladı.",
  kaynak:"keykubad-i" },

{ kimlik:"m-006991","toprak":false,  odak_yer:["Hısn-ı Mansûr (Adıyaman)","Malatya","Kırşehir"], taraflar:["selcuklu"], t:"1240-01-01", b:"Babaîler İsyanı", tur:"isyan",
  onem:5, dunya:2, kapsam:"ic", etiket:["Babaîler", "Baba İlyas", "Baba İshak", "Türkmenler", "konu-isyan"],
  yer_id:"",
  d:"Yoksulluk içindeki Malatya-Maraş Türkmenleri, Vefâî şeyhi Baba İlyas-ı Horasânî'nin halifesi Baba İshak öncülüğünde Kefersud (Adıyaman yakını) bölgesinde ayaklandı; Adıyaman, Gerger, Kâhta ve Malatya'yı ele geçirip Selçuklu kuvvetlerini yendiler. Sultan II. Gıyâseddin Keyhusrev korkuyla Kubâdâbâd sarayına kaçtı. İsyan sonunda Kırşehir'in Malya ovasında zırhlı Frank süvarileriyle takviyeli Selçuklu ordusu tarafından kanlı biçimde bastırıldı; Baba İshak öldürüldü.",
  kaynak:"baba-ishak", kapsam_genis:true },

{ kimlik:"m-006998","toprak":true,  taraflar:["selcuklu"], t:"1240-06-01", b:"Âmid (Diyarbakır)'in Selçuklu topraklarına katılması", tur:"toprak-kazanc",
  onem:2, dunya:1, kapsam:"ic", etiket:["Âmid", "Diyarbakır", "konu-askeri"],
  yer_id:"Diyarbakır",
  d:"II. Gıyâseddin Keyhusrev'in ilk saltanat yıllarında Âmid (Diyarbakır) Selçuklu topraklarına katıldı (1240); bu tarihte devlet sınırları Erzurum'un doğusundan Van gölüne, Urfa-Ayıntab'dan Nur dağlarına, batıda Dalaman'dan Sakarya'ya uzanıyordu.",
  kaynak:"selcuklular" },

{ kimlik:"m-007011","toprak":false,  taraflar:["selcuklu"], t:"1241-01-01", b:"Sadreddin Konevî'nin Konya'ya yerleşmesi", tur:"kultur",
  onem:2, dunya:1, kapsam:"ic", etiket:["Sadreddin Konevî", "tasavvuf", "konu-din", "konu-kultur"],
  yer_id:"Konya",
  d:"Malatya doğumlu mutasavvıf Sadreddin Konevî, hocası İbnü'l-Arabî'nin ölümünden sonra yaklaşık 1241'de Konya'ya yerleşti; burada devlet adamları ve âlimlerle yakın ilişkiler kurdu, Mevlânâ Celâleddîn-i Rûmî ile yakın dostluk geliştirdi.",
  kaynak:"sadreddin-konevi" },

{ kimlik:"m-007050","toprak":false,  taraflar:["selcuklu"], t:"1243-07-01", b:"Kösedağ Savaşı'nda Moğollara ağır yenilgi", tur:"savas",
  onem:5, dunya:4, kapsam:"dis", etiket:["Kösedağ", "Moğollar", "yenilgi", "konu-askeri"],
  yer_id:"",
  d:"II. Gıyâseddin Keyhusrev komutasındaki Selçuklu ordusu, Sivas-Erzincan arasındaki Kösedağ'da Moğol kumandanı Baycu Noyan'ın kuvvetlerine ağır bir yenilgiye uğradı. Bozgun, Anadolu Selçuklu Devleti'nin bağımsız bir güç olarak sonunun başlangıcı sayılır; ardından gelen tâbiiyet antlaşmasıyla devlet fiilen Moğol/İlhanlı vesayetine girdi.",
  kaynak:"selcuklular", yer_kon:[40.02,37.85] },

{ kimlik:"m-007053","toprak":true,  taraflar:["selcuklu"], t:"1243-07-15", b:"Kösedağ sonrası Moğollara tâbiiyet antlaşması", tur:"vassal",
  onem:4, dunya:4, kapsam:"dis", etiket:["Moğollar", "haraç", "İlhanlı", "konu-siyasi", "konu-diplomasi"],
  yer_id:"Tokat",
  d:"Kösedağ bozgununun ardından vezir Müezzebüddin Ali, Moğol kumandanı Baycu Noyan ile görüşerek Selçuklu Devleti'nin Moğollara tâbi olmasını ve yıllık 360.000 dirhem, 10.000 koyun, 1000 sığır-deve haraç ödemeyi kabul etti.",
  kaynak:"keyhusrev-ii" },

{ kimlik:"m-007059","toprak":false,  taraflar:["selcuklu"], t:"1244-11-29", gun:"26 Cemâziyelâhir 642 (29 Kasım 1244, Jülyen); Eflâkî anlatısı", b:"Mevlânâ'nın Şems-i Tebrîzî ile karşılaşması", tur:"kultur",
  onem:4, dunya:1, kapsam:"ic", etiket:["Mevlânâ", "Şems-i Tebrîzî", "tasavvuf", "konu-din", "konu-kultur"],
  yer_id:"Konya",
  d:"1244 yılında Konya'da Şems-i Tebrîzî ile karşılaşan Mevlânâ Celâleddîn-i Rûmî'nin coşkulu tasavvuf anlayışı bu buluşmayla şekillendi; bu dönem Mevlevîliğin fikrî temellerinin atıldığı süreç olarak kabul edilir.",
  kaynak:"celaleddin-i-rumi; TDV Şems-i Tebrîzî (Eflâkî: Konya'ya 26 Cemâziyelâhir 642 / 29 Kasım 1244); B. A. Çetinkaya, Mevlana'nın Hakikat Temaşa Ettiği Ayna: Tebrizli Şems, EKEV Akademi Dergisi 10/29 (2006), dn.52 (Füruzanfer, Mevlana Celaleddin s.75: 26 Cemazelahir 642 / 29 Kasım 1244)", ic_not_t:"UMIT 15.12.2026 (koordinatör görevi A2): t 1244-01-01 → 1244-11-29. Kaynaklar: TDV 'Şems-i Tebrîzî' (Eflâkî) ve Çetinkaya 2006 dn.52 (Füruzanfer'e atıfla) aynı günü verir; tabular hicrî çeviri 26 Cemâziyelâhir 642 = 29 Kasım 1244 Jülyen (1582 öncesi, kaynak günü yazıldı, çevrilmedi). BAĞIMSIZLIK SINIRI: iki kaynak da Eflâkî'ye (Menâkıbü'l-ârifîn) dayanır; ikinci BAĞIMSIZ birincil kaynak (Sipehsâlâr, Sultan Veled) okunmadı. ÇELİŞKİLER: (1) Çetinkaya gövdesi '23 Ekim 1244' yazar, kendi dn.52 ise 29 Kasım der (iç tutarsızlık); (2) Füruzanfer günü 'Cumartesi' verir, Jülyen 29 Kasım 1244 Salı'ya düşer (hafta günü güvenilmez); (3) Füruzanfer başka yerde yılı 1245 verir; (4) bazı kaynaklar ilk karşılaşmayı Konya değil Dımaşk/Halep gösterir (Eflâkî II s.193, Füruzanfer s.185; TDV aktarımı) — 1244 Konya karşılaşması Eflâkî'nin geleneğidir. İki bağımsız kaynakla çürütme yok → TDV günü esas. Geri alma kolay: bağımsız kaynak 23 Ekim ya da başka gün verirse t değişir; çift teyit yoksa 'kesin' sayılmaz (CELISKI Ç-TARTISMA-3)." },

{ kimlik:"m-007078","toprak":false,  taraflar:["selcuklu"], t:"1246-01-01", b:"II. Gıyâseddin Keyhusrev'in ölümü, II. İzzeddin Keykâvus'un tahta çıkışı", tur:"hukumdar",
  onem:2, dunya:1, kapsam:"ic", etiket:["veraset", "Keykâvus", "konu-kisiler", "konu-hanedan"],
  yer_id:"Alanya",
  d:"II. Gıyâseddin Keyhusrev 1246'da yaklaşık yirmi beş yaşında Alâiye'de öldü. Devlet adamları oğlu II. İzzeddin Keykâvus'u Akşehir'in Altuntaş köyünde sultan ilân etti (643/1246).",
  kaynak:"keyhusrev-ii" },

{ kimlik:"m-007128","toprak":false,  taraflar:["selcuklu"], t:"1249-01-01", b:"Üç kardeşin müşterek saltanatının başlaması", tur:"idari",
  onem:3, dunya:1, kapsam:"ic", etiket:["müşterek saltanat", "Celâleddin Karatay", "konu-idari", "konu-hanedan"],
  yer_id:"Konya",
  d:"Emîr Celâleddin Karatay, çıkan taht krizini çözmek için II. İzzeddin Keykâvus, IV. Rükneddin Kılıcarslan ve II. Alâeddin Keykubad'ı birlikte sultan ilân etti; üçü adına hutbe okunup para bastırıldı. Böylece Anadolu Selçuklu tarihinde ilk müşterek saltanat devri başladı (1249-1254).",
  kaynak:"keykavus-ii" },

{ kimlik:"m-007170","toprak":false,  taraflar:["selcuklu"], t:"1251-01-01", b:"Karatay Medresesi'nin inşası", tur:"mimari",
  onem:3, dunya:1, kapsam:"ic", etiket:["Karatay Medresesi","Konya","mimari","imar","konu-imar","konu-egitim"],
  yer_id:"Konya",
  d:"Emîr Celâleddin Karatay, Konya'da 649 (1251) yılında adını taşıyan medreseyi yaptırdı; merkezi kubbeli avlusu ve zengin çini dekorasyonuyla Selçuklu medrese mimarisinin başyapıtlarından biridir.",
  kaynak:"karatay-medresesi" },

{ kimlik:"m-007206","toprak":false,  taraflar:["selcuklu"], t:"1254-01-01", b:"IV. Kılıcarslan'ın Ahmedhisarı'nda yenilgisi", tur:"savas",
  onem:2, dunya:1, kapsam:"ic", etiket:["kardeş kavgası", "Ahmedhisarı", "konu-askeri"],
  yer_id:"Kayseri",
  d:"Celâleddin Karatay ve II. Keykubad'ın ölümünden sonra anlaşmazlığa düşen II. İzzeddin Keykâvus ile IV. Kılıcarslan, Kayseri yakınındaki Ahmedhisarı'nda savaştı; Kılıcarslan yenilerek Kayseri'de müstakil sultanlığını kaybetti (652/1254).",
  kaynak:"keykavus-ii" },

{ kimlik:"m-007268","toprak":false,  taraflar:["selcuklu"], t:"1257-05-01", b:"II. Keykâvus'un yeniden tahta çıkışı", tur:"hukumdar",
  onem:2, dunya:1, kapsam:"ic", etiket:["taht", "Baycu Noyan", "konu-hanedan"],
  yer_id:"Konya",
  d:"Moğol kumandanı Baycu'nun Anadolu'dan ayrılmasından sonra II. İzzeddin Keykâvus, 14 Rebîülâhir 655 / 1 Mayıs 1257'de Konya'da tekrar tahta oturtuldu.",
  kaynak:"selcuklular" },

{ kimlik:"m-007300","toprak":true,  taraflar:["selcuklu"], t:"1259-01-01", b:"Ülkenin Mengü Han kararıyla ikiye bölünmesi", tur:"bolunme",
  onem:4, dunya:2, kapsam:"dis", etiket:["Moğollar", "Mengü Han", "bölünme", "konu-siyasi"],
  yer_id:"Konya",
  d:"Büyük Moğol Kağanı Mengü Han'ın yarlığıyla Anadolu Selçuklu ülkesi II. İzzeddin Keykâvus ile IV. Kılıcarslan arasında ikiye bölündü (657/1259); Kızılırmak'ın doğusu Kılıcarslan'a bırakıldı.",
  kaynak:"selcuklular" },

{ kimlik:"m-007385","toprak":false,  taraflar:["selcuklu"], t:"1262-01-01", b:"II. Keykâvus'un Bizans'a sığınması ve Dobruca'ya Türkmen yerleşimi", tur:"vassal",
  onem:3, dunya:3, kapsam:"dis", etiket:["Bizans", "Dobruca", "Sarı Saltuk", "göç", "konu-siyasi", "konu-demografi"],
  yer_id:"İstanbul",
  d:"Moğol hâkimiyetini kabul etmek istemeyen II. İzzeddin Keykâvus, askerleri ve kendisine bağlı Türkmenlerle birlikte İstanbul'a gidip Bizans İmparatoru VIII. Mikhail Palaiologos'a sığındı (660/1262). Beraberindeki Türkmenler -aralarında Sarı Saltuk da vardı- Dobruca'ya yerleştirildi; bugün Moldova'da yaşayan Gagauzlar bu Türkmenlerin torunlarıdır.",
  kaynak:"selcuklular" },

{ kimlik:"m-007416","toprak":false,  taraflar:["selcuklu"], t:"1264-01-01", b:"İnce Minareli Medrese (Sahip Ata Dârülhadisi)'nin inşası", tur:"mimari",
  onem:2, dunya:1, kapsam:"ic", etiket:["İnce Minareli Medrese","Konya","Sahip Ata","imar","konu-imar","konu-egitim"],
  yer_id:"Konya",
  d:"Selçuklu veziri Sâhib Ata Fahreddin Ali tarafından mimar Kölük b. Abdullah'a Konya'da yaptırılan dârülhadis (hadis medresesi), bitişiğindeki cami ve ince minaresiyle tanınır; yapının kesin inşa tarihi belirsiz olmakla birlikte 1265 tarihli vakfiye kaydından önceye aittir.",
  kaynak:"ince-minareli-medrese" },

{ kimlik:"m-007436","toprak":false,  taraflar:["selcuklu"], t:"1266-01-01", b:"IV. Kılıcarslan'ın Moğollar tarafından öldürtülmesi", tur:"son",
  onem:3, dunya:1, kapsam:"ic", etiket:["Muînüddin Pervâne", "suikast", "konu-siyasi", "konu-kisiler"],
  yer_id:"Konya",
  d:"Vezir Muînüddin Pervâne, Sinop'u mülk olarak almaya zorladığı IV. Kılıcarslan'ı Moğollara öldürttü (664/1266) ve yerine onun çocuk yaştaki oğlu III. Gıyâseddin Keyhusrev'i geçirdi; devlete rakipsiz olarak Pervâne hâkim oldu.",
  kaynak:"selcuklular" },

{ kimlik:"m-007523","toprak":false,  taraflar:["selcuklu"], t:"1272-01-01", b:"Kastamonu Ali b. Pervâne Hastahanesi'nin inşası", tur:"bilim",
  onem:2, dunya:1, kapsam:"ic", etiket:["hastane","Kastamonu","imar","konu-bilim","konu-imar"],
  yer_id:"Kastamonu",
  d:"Kastamonu'da Ali b. Pervâne Hastahanesi 1272 yılında inşa edildi.",
  kaynak:"bimaristan" },

{ kimlik:"m-007543","toprak":false,  taraflar:["selcuklu"], t:"1273-12-17", b:"Mevlânâ Celâleddîn-i Rûmî'nin vefatı", tur:"kultur",
  onem:5, dunya:2, kapsam:"ic", etiket:["Mevlânâ", "tasavvuf", "Şeb-i Arus", "konu-kisiler", "konu-din", "konu-kultur"],
  yer_id:"Konya",
  d:"Konya'da müderrislik yaparken Şems-i Tebrîzî'nin etkisiyle coşkulu bir tasavvuf anlayışı geliştiren ve Mesnevî'siyle bütün halkı derinden etkileyen Mevlânâ Celâleddîn-i Rûmî 17 Aralık 1273'te Konya'da vefat etti.",
  kaynak:"celaleddin-i-rumi" },

{ kimlik:"m-007550","toprak":false,  taraflar:["selcuklu"], t:"1274-01-01", b:"Sadreddin Konevî'nin vefatı", tur:"kultur",
  onem:2, dunya:1, kapsam:"ic", etiket:["Sadreddin Konevî", "ölüm", "konu-kisiler", "konu-kultur"],
  yer_id:"Konya",
  d:"İbnü'l-Arabî'nin fikirlerinin Anadolu'da yayılmasında başrol oynayan Sadreddin Konevî 673 (1274) yılında Konya'da vefat etti.",
  kaynak:"sadreddin-konevi" },

{ kimlik:"m-007560","toprak":false,  taraflar:["selcuklu"], t:"1275-01-01", b:"Tokat Gökmedrese (Pervâne Darüşşifası)'nin inşası", tur:"bilim",
  onem:3, dunya:1, kapsam:"ic", etiket:["hastane","Tokat","Pervâne","imar","konu-bilim","konu-imar"],
  yer_id:"Tokat",
  d:"Vezir Muînüddin Süleyman Pervâne, Tokat'ta Gökmedrese adıyla da bilinen darüşşifasını 1275 yılında yaptırdı.",
  kaynak:"bimaristan" },

{ kimlik:"m-007599","toprak":false,  taraflar:["selcuklu"], t:"1277-04-15", b:"Elbistan Savaşı: Baybars'ın Moğolları yenmesi", tur:"savas",
  onem:4, dunya:4, kapsam:"dis", etiket:["Memlükler", "Baybars", "Moğollar", "konu-askeri"],
  yer_id:"Elbistan",
  d:"Muînüddin Pervâne'nin çağrısı üzerine Anadolu'ya gelen Memlük Sultanı Baybars, Elbistan ovasında Moğol ordusunu ağır bir yenilgiye uğrattı (Zilkade 675 / Nisan 1277) ve Kayseri'de büyük sevgi gösterileriyle karşılandı; ancak Pervâne'nin kararsız tutumu yüzünden Anadolu'yu Moğol tahakkümünden kurtarma girişimi sonuçsuz kaldı.",
  kaynak:"selcuklular", ic_not:"HAKEM 17.12 (HAVVA): gün 1277-04-01 -> 1277-04-15. Kaynak: Fırat Üniv. SBD (DergiPark 715900): 10 Zilkade 675 / 15 Nisan 1277; Keleş, TDA 123/242 (2019) s.63-72." },

{ kimlik:"m-007603","toprak":true,  taraflar:["selcuklu"], t:"1277-05-14", b:"Cimri hadisesi: Karamanoğlu'nun Konya'yı ele geçirmesi", tur:"isyan",
  onem:4, dunya:1, kapsam:"ic", etiket:["Karamanoğulları", "Cimri", "Alâeddin Siyavuş", "konu-isyan"],
  yer_id:"Konya",
  d:"Moğollara karşı mücadele eden Karamanoğlu Mehmed Bey, Eşrefoğulları ve Menteşeoğulları ile ittifak yaparak II. Keykâvus'un oğlu olduğunu iddia eden Alâeddin Siyavuş'u (Cimri) Selçuklu sultanı ilân etti; 9 Zilhicce 675'te (14 Mayıs 1277) Konya'yı ele geçirip ertesi gün Cimri'yi tahta oturttu.",
  kaynak:"selcuklular" },

{ kimlik:"m-007606","toprak":false,  taraflar:["selcuklu"], t:"1277-06-20", b:"Karamanoğlu Mehmed Bey'in öldürülmesi", tur:"son",
  onem:2, dunya:1, kapsam:"ic", etiket:["Karamanoğulları", "Mehmed Bey", "konu-siyasi", "konu-kisiler"],
  yer_id:"Konya",
  d:"Moğol-Selçuklu kuvvetleri karşısında tutunamayan Karamanoğlu Mehmed Bey 17 Muharrem 676'da (20 Haziran 1277) öldürüldü.",
  kaynak:"selcuklular" },

{ kimlik:"m-007625","toprak":false,  taraflar:["selcuklu"], t:"1279-05-30", b:"Cimri (Alâeddin Siyavuş)'nin öldürülmesi", tur:"son",
  onem:2, dunya:1, kapsam:"ic", etiket:["Cimri", "isyan sonu", "konu-siyasi", "konu-kisiler", "konu-isyan"],
  yer_id:"Konya",
  d:"Mehmed Bey'den iki yıl sonra Alâeddin Siyavuş (Cimri) 17 Muharrem 678'de (30 Mayıs 1279) öldürüldü; Cimri hadisesi böylece sona erdi.",
  kaynak:"selcuklular" },

{ kimlik:"m-007702","toprak":false,  taraflar:["selcuklu"], t:"1284-01-01", b:"II. Mesud'un Konya'da tahta çıkışı", tur:"hukumdar",
  onem:2, dunya:1, kapsam:"ic", etiket:["II. Mesud", "İlhanlı vesayeti", "konu-hanedan"],
  yer_id:"Konya",
  d:"İlhanlı Hükümdarı Argun Han'ın desteğiyle sultan ilân edilen II. Mesud, önce Kayseri'de ardından Konya'da tahta çıktı (683/1284); halk için bir ümit ışığı olsa da 'gölge hükümdar' olmaktan öteye gidemedi, ülke Moğol vali ve kumandanlarının tahakkümü altında kaldı.",
  kaynak:"selcuklular" },

{ kimlik:"m-007722","toprak":false,  taraflar:["selcuklu"], t:"1285-01-01", b:"Mevlevîlik tarikatının Sultan Veled tarafından teşkilatlanması", tur:"kultur",
  onem:3, dunya:2, kapsam:"ic", etiket:["Mevlevîlik", "Sultan Veled", "tarikat", "konu-din", "konu-kultur"],
  yer_id:"Konya",
  d:"Mevlânâ'nın vefatının ardından oğlu Sultan Veled, babasının çevresinde oluşan dervişleri kurumsal bir tarikat hâline getirerek Mevlevîliği teşkilatlandırdı.",
  kaynak:"celaleddin-i-rumi" },

{ kimlik:"m-007844","toprak":true,  taraflar:["selcuklu"], t:"1298-01-01", b:"III. Alâeddin Keykubad'ın tahta çıkışı ve Osman Gazi'ye beylik verilmesi", tur:"idari",
  onem:3, dunya:2, kapsam:"dis", etiket:["Osman Gazi", "beylik", "III. Keykubad", "konu-idari", "konu-hanedan"],
  yer_id:"Konya",
  d:"II. Mesud'un Gāzân Han tarafından hükümdarlıktan uzaklaştırılmasının ardından kardeşinin oğlu III. Alâeddin Keykubad tahta çıkarıldı (697/1298). Bir rivayete göre Karacahisar'ın, diğer bir rivayete göre Bilecik-Yarhisar-İnegöl'ün fethi üzerine Osman Gazi'ye sancak, davul, kılıç, at ve hil'at göndererek beylik tevcih ettiği kaydedilir.",
  kaynak:"selcuklular" },

{ kimlik:"m-007895","toprak":false,  taraflar:["selcuklu"], t:"1302-01-01", b:"II. Mesud'un ikinci kez tahta çıkışı", tur:"hukumdar",
  onem:2, dunya:1, kapsam:"ic", etiket:["II. Mesud", "ikinci saltanat", "konu-hanedan"],
  yer_id:"Konya",
  d:"Halktan zorla para toplayan III. Alâeddin Keykubad tahttan uzaklaştırılıp II. Mesud 702 (1302) yılında ikinci defa tahta çıkarıldı; bu dönemi de başarısız geçen II. Mesud 708'de (1308) öldü.",
  kaynak:"selcuklular" },

{ taraflar: ["selcuklu", "ilhanli"], kimlik:"m-007964","toprak":true,  t:"1308-01-01", b:"Son Selçuklu sultanının ölümüyle devlet fiilen sona erdi", tur:"son",
  onem:5, dunya:3, kapsam:"ic", etiket:["son", "II. Mesud", "konu-siyasi", "konu-kisiler"],
  yer_id:"Konya",
  d:"İkinci kez tahta çıkan II. Mesud'un 708 (1308) yılında ölümüyle Anadolu Selçuklu Devleti'nin sultanlar zinciri sona erdi; devlet fiilen dağılmış, toprakları çoktan beri Moğol valilerinin ve Anadolu beyliklerinin eline geçmişti. Selçuklu'nun bıraktığı siyasi miras üzerine kurulan beylikler arasından Osmanlı, birliği yeniden sağlayacaktı.",
  kaynak:"selcuklular" },


// ═══════════════════ ARTUKOĞULLARI (1102-1409) ═══════════════════

{ taraflar: ["buyuk-selcuklu"], kimlik:"m-004671","toprak":false,  t:"1063-01-01", b:"Artuk Bey Sultan Alparslan'ın hizmetine girdi", tur:"kurulus",
  onem:3, dunya:1, kapsam:"dis", etiket:["Artuk Bey", "Alparslan", "ön tarih", "konu-siyasi"],
  yer_id:"", kapsam_genis:true,
  d:"Döğer boyundan bir beyin oğlu olan Artuk Bey 1063'te Büyük Selçuklu Sultanı Alparslan'ın hizmetine girdi. Malazgirt zaferinin ardından Anadolu'ya geçti, sonra Suriye Selçuklu meliki Tutuş'un hizmetinde Kudüs bölgesine yerleşti. Oğulları Sökmen ve İlgazi'nin kuracağı Hasankeyf ve Mardin kolları onun adını taşıyacaktı.",
  kaynak:"artuklular" },

{ taraflar: ["artuklu"], kimlik:"m-005157","toprak":true,  t:"1102-01-01", b:"Sökmen Bey Hasankeyf'i ele geçirip Artuklu kolunu kurdu", tur:"kurulus",
  onem:5, dunya:3, kapsam:"ic", etiket:["kurulus", "Hasankeyf", "Sökmen", "konu-siyasi"],
  yer_id:"",
  d:"Musul Emîri Kürboğa'nın ölümünden sonra Hasankeyf naibi Türkmen Mûsâ, Artuk Bey'in oğlu Sökmen'den yardım istedi. Sökmen rakibi Çökürmüş'ü yenip Hasankeyf'i ele geçirdi ve burada Artuklular'ın Hasankeyf (Hısnıkeyfâ) kolunu kurdu. Bu kol 1232'ye kadar bölgede hüküm sürecekti.",
  kaynak:"artuklular", yer_kon:[37.7128,41.4067] },

{ kimlik:"m-005207","toprak":true,  taraflar:["artuklu"], t:"1106-01-01", b:"Necmeddin İlgazi Mardin'i ele geçirip Mardin kolunu kurdu", tur:"kurulus",
  onem:5, dunya:3, kapsam:"ic", etiket:["kurulus", "Mardin", "İlgazi", "konu-siyasi"],
  yer_id:"Mardin",
  d:"Artuk Bey'in oğlu Necmeddin İlgazi, maiyetindeki Türkmenlerle Mardin'e gidip idareyi ele aldı ve 500 (1106) yılında Selçuklu Devleti'ne tâbi olarak Artukluların Mardin kolunu kurdu. Bu kol üç asra yakın sürecek ve Artuklu hânedanının en uzun ömürlü kolu olacaktı — 1409'a kadar ayakta kalacaktı.",
  kaynak:"artuklular" },

{ kimlik:"m-005269","toprak":true,  taraflar:["artuklu"], t:"1112-01-01", b:"Belek b. Behrâm Harput'a hâkim oldu, Harput kolu doğdu", tur:"toprak-kazanc",
  onem:4, dunya:2, kapsam:"ic", etiket:["Harput", "Belek", "Çubukoğulları", "konu-askeri", "konu-kisiler"],
  yer_id:"Harput (Elazığ)",
  d:"1085 civarında Çubuk Bey tarafından kurulan Çubukoğulları Beyliği'nin merkezi olan Harput, Artuklu beyi Belek b. Behrâm tarafından ele geçirilerek bu küçük beyliğe son verildi. Böylece Harput ve çevresindeki Palu, Çemişkezek toprakları Artuklu hâkimiyetine girdi ve Harput kolunun temeli atıldı.",
  kaynak:"harput" },

{ kimlik:"m-005308","toprak":true,  taraflar:["artuklu"], t:"1117-05-05", b:"İlgazi Halep'in idaresini ele aldı", tur:"toprak-kazanc",
  onem:4, dunya:2, kapsam:"dis", etiket:["Halep", "İlgazi", "Selçuklu", "konu-askeri"],
  yer_id:"Halep",
  d:"Haçlı baskısı altında bunalan Halep ileri gelenlerinin daveti üzerine şehre giden Necmeddin İlgazi, Muharrem 511 (Mayıs 1117) tarihinde idareyi ele aldı. Bu adımla Halep'teki Selçuklu meliklik yönetimi fiilen sona erdi ve Mardin Artukluları bölgenin en güçlü Müslüman gücü hâline geldi.",
  kaynak:"ilgazi-necmeddin" },

{ kimlik:"m-005340","toprak":false,  taraflar:["artuklu"], t:"1119-06-28", b:"Tel İfrîn (Sarmada) Savaşı'nda Haçlı ordusu imha edildi", tur:"savas",
  onem:5, dunya:3, kapsam:"dis", etiket:["savas", "Haclilar", "Sarmada", "Roger", "konu-askeri"],
  yer_id:"Halep",
  d:"Necmeddin İlgazi, Antakya Prinkepsi Roger de Salerno komutasındaki Haçlı ordusunu Tel İfrîn vadisinde 17 Rebîülevvel 513 (28 Haziran 1119) tarihinde ağır bir yenilgiye uğrattı; Haçlı tarihçileri bu bozgunu 'Ager Sanguinis' (Kan Tarlası) olarak andı. Zafer, Mardin Artuklularının bölgedeki Haçlı varlığına karşı en büyük başarılarından biri oldu.",
  kaynak:"ilgazi-necmeddin" },

{ kimlik:"m-005371","toprak":false,  taraflar:["artuklu"], t:"1122-11-19", b:"Necmeddin İlgazi vefat etti, Timurtaş tahta çıktı", tur:"hukumdar",
  onem:3, dunya:2, kapsam:"ic", etiket:["hukumdar", "İlgazi", "Timurtaş", "konu-hanedan"],
  yer_id:"Mardin",
  d:"Mardin kolunun kurucusu Necmeddin İlgazi 17 Ramazan 516 (19 Kasım 1122) tarihinde yolculuk sırasında vefat etti. Yerine oğlu Timurtaş geçti; Timurtaş döneminde Halep üzerindeki Artuklu hâkimiyeti bir süre daha sürdü.",
  kaynak:"ilgazi-necmeddin" },

{ kimlik:"m-005606","toprak":false,  taraflar:["artuklu"], t:"1144-01-01", b:"Fahreddin Kara Arslan Hasankeyf tahtına çıktı", tur:"hukumdar",
  onem:4, dunya:2, kapsam:"ic", etiket:["hukumdar", "Hasankeyf", "Kara Arslan", "konu-hanedan"],
  yer_id:"",
  d:"Dâvud'un ölümü üzerine Hasankeyf Artuklu tahtına Fahreddin Kara Arslan geçti. Uzun ve imar faaliyetleriyle dolu saltanatı boyunca (1144-1167) Dicle üzerindeki ünlü köprüyü yaptırdı ve Harput bölgesini beyliğin topraklarına kattı.",
  kaynak:"hasankeyf", yer_kon:[37.7128,41.4067] },

{ kimlik:"m-005626","toprak":false,  taraflar:["artuklu"], t:"1146-01-01", b:"Harput Ulu Camii Fahreddin Kara Arslan tarafından yaptırıldı", tur:"mimari",
  onem:3, dunya:2, kapsam:"ic", etiket:["mimari","cami","Harput","imar","konu-din","konu-imar"],
  yer_id:"Harput (Elazığ)",
  d:"Harput Ulucamii, kitâbesine göre 541 (1146-47) yılında Fahreddin Kara Arslan tarafından yaptırıldı. Cami, Artuklu döneminin Harput'ta bugüne ulaşan en önemli anıtsal eserlerinden biridir.",
  kaynak:"harput" },

{ kimlik:"m-005640","toprak":false,  taraflar:["artuklu"], t:"1147-01-01", b:"Malabadi (Silvan) Köprüsü Timurtaş tarafından yaptırıldı", tur:"mimari",
  onem:3, dunya:2, kapsam:"ic", etiket:["mimari","kopru","Silvan","Timurtaş","imar","konu-imar","konu-ulastirma"],
  yer_id:"",
  d:"Mardin Artuklu hükümdarı Timurtaş b. İlgazi, Batman Suyu üzerinde inşa ettirdiği ve kitâbesine göre 542 (1147-48) yılında tamamlanan Malabadi Köprüsü'nü yaptırdı; İbnü'l-Ezrak inşaatın 541'de (1146) başladığını yazar. Tek gözlü, dönemine göre olağanüstü büyük kemerli köprü, güneş-aslan kabartmaları ve insan figürleriyle Artuklu taş işçiliğinin en özgün örneklerinden biridir.",
  kaynak:"bulunamadı — TDV'de Malabadi köprüsü için müstakil madde bulunamadı; dayanak: T.C. Kültür ve Turizm Bakanlığı Kültür Portalı ve İnşaat Mühendisleri Odası Su Yapıları Sempozyumu bildirisi; 19.12.2026: EB1911 ve açık erişimli temel kitaplarda arandı, bulunamadı", yer_kon:[38.1394,41.0125] },

{ kimlik:"m-005648", taraflar:["artuklu"], t:"1147-06-01", b:"Musul Atabegi Seyfeddin Gazi Mardin'e saldırdı", tur:"savas",
  onem:3, dunya:1, kapsam:"dis", etiket:["savas", "Musul", "Seyfeddin Gazi", "konu-askeri"],
  yer_id:"Mardin",
  d:"Musul Atabegi Seyfeddin Gazi, Mardin Artukluları üzerine yıkıcı bir sefer düzenledi ve şehri tahrip etti. Bu saldırı, Artukluların 12. yüzyıl ortasında Musul Atabegliği ile girdiği gerilimli komşuluk ilişkisinin bir örneğidir.",
  kaynak:"mardin" },

{ kimlik:"m-005690","toprak":true,  taraflar:["artuklu"], t:"1150-01-01", b:"Kara Arslan Harput ve Gerger'i Artuklu topraklarına kattı", tur:"toprak-kazanc",
  onem:3, dunya:2, kapsam:"ic", etiket:["toprak-kazanc", "Harput", "Gerger", "konu-askeri"],
  yer_id:"Harput (Elazığ)",
  d:"Fahreddin Kara Arslan, saltanatı sırasında Harput ve Gerger kalelerini ele geçirerek Hasankeyf koluna bağladı. Böylece Hasankeyf ve Harput kolları bir süre için aynı hükümdarın idaresinde birleşti.",
  kaynak:"artuklular" },

{ kimlik:"m-005707","toprak":false,  taraflar:["artuklu"], t:"1152-01-01", b:"Necmeddin Alpı Mardin tahtına çıktı", tur:"hukumdar",
  onem:1, dunya:1, kapsam:"ic", etiket:["hukumdar", "Mardin", "Alpı", "konu-hanedan"],
  yer_id:"Mardin",
  d:"Timurtaş'ın ardından Mardin Artuklu tahtına Necmeddin Alpı geçti. Saltanatı 1176'ya kadar sürdü.",
  kaynak:"artuklular" },

{ kimlik:"m-005741","toprak":false,  taraflar:["artuklu"], t:"1155-01-01", b:"Hasankeyf Dicle Köprüsü Kara Arslan tarafından yaptırıldı", tur:"mimari",
  onem:4, dunya:3, kapsam:"ic", etiket:["mimari","kopru","Hasankeyf","Dicle","imar","konu-imar","konu-ulastirma"],
  yer_id:"",
  d:"Fahreddin Kara Arslan, göçebe ve tüccar geçişini kolaylaştırmak amacıyla Dicle üzerinde ünlü Hasankeyf Köprüsü'nü yaptırdı; kesin yapım yılı belli olmamakla birlikte hükümdarlığı yıllarına (1144-1167) tarihlenir. Devasa ayakları bugün de ayakta olan köprü, Artuklu mühendisliğinin en tanınmış simgelerinden biri hâline geldi.",
  kaynak:"hasankeyf", yer_kon:[37.7128,41.4067] },

{ kimlik:"m-005872","toprak":false,  taraflar:["artuklu"], t:"1167-01-01", b:"Nûreddin Muhammed Hasankeyf tahtına çıktı", tur:"hukumdar",
  onem:2, dunya:1, kapsam:"ic", etiket:["hukumdar", "Hasankeyf", "Nureddin Muhammed", "konu-hanedan"],
  yer_id:"",
  d:"Kara Arslan'ın ölümü üzerine Hasankeyf Artuklu tahtına oğlu Nûreddin Muhammed geçti. Döneminde beylik, yükselen Eyyûbî gücüyle giderek yakınlaşan bir ilişki içine girdi.",
  kaynak:"hasankeyf", yer_kon:[37.7128,41.4067] },

{ kimlik:"m-005983","toprak":false,  taraflar:["artuklu"], t:"1176-01-01", b:"II. Kutbüddin İlgazi Mardin tahtına çıktı", tur:"hukumdar",
  onem:2, dunya:1, kapsam:"ic", etiket:["hukumdar", "Mardin", "İlgazi II", "konu-hanedan"],
  yer_id:"Mardin",
  d:"Necmeddin Alpı'nın ölümü üzerine Mardin Artuklu tahtına II. Kutbüddin İlgazi geçti. Saltanatı 1184'e kadar sürdü.",
  kaynak:"artuklular" },

{ kimlik:"m-005996","toprak":false,  taraflar:["artuklu"], t:"1177-01-01", b:"Mardin Ulu Camii'nin minaresi bu döneme tarihlenir", tur:"mimari",
  onem:4, dunya:2, kapsam:"ic", etiket:["mimari","cami","Mardin","imar","konu-din","konu-imar"],
  yer_id:"Mardin",
  d:"On altı ayrı kitâbe taşıyan Mardin Ulu Camii'nin tam inşa tarihi kesin olarak aydınlatılamamıştır, ancak minaresinin alt kısmındaki kitâbe 572 (1176-77) tarihini vermektedir. Cami, Artuklu döneminden günümüze ulaşan en büyük ve en görkemli ibadet yapısı olarak Mardin'in simgelerinden biridir.",
  kaynak:"ulucami" },

{ kimlik:"m-006063","toprak":true,  taraflar:["artuklu"], t:"1183-01-01", b:"Âmid, Selâhaddin tarafından fethedilip Hasankeyf koluna verildi", tur:"toprak-kazanc",
  onem:4, dunya:2, kapsam:"dis", etiket:["toprak-kazanc", "Amid", "Selahaddin", "Eyyubi", "konu-askeri"],
  yer_id:"Diyarbakır",
  d:"Selâhaddin Eyyûbî, Âmid'i (Diyarbakır) kuşatıp fethettikten sonra şehri Hasankeyf Artuklu hükümdarı Nûreddin Muhammed'e devretti. Bu devirle birlikte Hasankeyf kolunun merkezi fiilen Âmid'e kaydı ve beylik Eyyûbîlerle sıkı bir bağlılık ilişkisine girdi.",
  kaynak:"artuklular" },

{ kimlik:"m-006081","toprak":false,  taraflar:["artuklu"], t:"1184-01-01", b:"II. Kutbüddin İlgazi öldü, Hüsâmeddin Yavlak Arslan tahta çıktı", tur:"hukumdar",
  onem:2, dunya:1, kapsam:"ic", etiket:["hukumdar", "Mardin", "Yavlak Arslan", "konu-kisiler", "konu-hanedan"],
  yer_id:"Mardin",
  d:"II. Kutbüddin İlgazi'nin ölümü üzerine Mardin Artuklu tahtına Hüsâmeddin Yavlak Arslan geçti. Onun döneminde beylik, güçlenen Eyyûbî baskısına karşı bağımsızlığını korumaya çalıştı.",
  kaynak:"artuklular" },

{ kimlik:"m-006106","toprak":false,  taraflar:["artuklu"], t:"1185-01-01", b:"Kutbüddin II. Sökmen Hasankeyf tahtına çıktı", tur:"hukumdar",
  onem:2, dunya:1, kapsam:"ic", etiket:["hukumdar", "Hasankeyf", "Sökmen II", "konu-hanedan"],
  yer_id:"",
  d:"Nûreddin Muhammed'in ölümüyle Hasankeyf-Âmid Artuklu tahtına Kutbüddin II. Sökmen geçti. Onun sarayında, genç mühendis El-Cezerî mesleğinin ilk yıllarını geçirmeye başladı.",
  kaynak:"hasankeyf", yer_kon:[37.7128,41.4067] },

{ kimlik:"m-006116","toprak":true,  taraflar:["artuklu"], t:"1185-06-01", b:"İmâdüddin Ebû Bekir Harput'ta bağımsız beylik kurdu", tur:"bolunme",
  onem:3, dunya:2, kapsam:"ic", etiket:["bolunme", "Harput", "Ebu Bekir", "konu-siyasi"],
  yer_id:"Harput (Elazığ)",
  d:"Hasankeyf hükümdarı Dâvud'un kardeşi İmâdüddin Ebû Bekir, Harput'ta Hasankeyf kolundan ayrı, bağımsız bir Artuklu hâkimiyeti kurdu. Böylece Harput kolu ikinci kez ayrı bir yönetim olarak ortaya çıktı ve 1234'teki Selçuklu fethine kadar sürdü.",
  kaynak:"harput" },

{ kimlik:"m-006301","toprak":false,  taraflar:["artuklu"], t:"1199-01-01", b:"Eyyûbîler Mardin kuşatmasından çekildi", tur:"savas",
  onem:3, dunya:1, kapsam:"dis", etiket:["savas", "Mardin", "Eyyubi", "konu-askeri"],
  yer_id:"Mardin",
  d:"Eyyûbî kuvvetleri Mardin'i kuşatmalarına rağmen şehri ele geçiremeyip kuşatmadan çekildi. Mardin Artukluları böylece bağımsızlıklarını bir süre daha koruyabildi.",
  kaynak:"artuklular" },

{ kimlik:"m-006319","toprak":false,  taraflar:["artuklu"], t:"1200-01-01", b:"Nâsırüddin Mahmud Hasankeyf-Âmid tahtına çıktı", tur:"hukumdar",
  onem:4, dunya:3, kapsam:"ic", etiket:["hukumdar", "Amid", "Nasireddin Mahmud", "konu-hanedan"],
  yer_id:"Diyarbakır",
  d:"Kutbüddin II. Sökmen'in ardından Hasankeyf-Âmid Artuklu tahtına Nâsırüddin Melik Sâlih Mahmud geçti. 1222'ye kadar sürecek saltanatı, imar faaliyetleri ve El-Cezerî'nin baş mühendis olarak sarayında çalıştığı dönemle tanınır.",
  kaynak:"TDV İslâm Ansiklopedisi, 'Artuklular' (https://islamansiklopedisi.org.tr/artuklular, okundu); Marsden's Numismata Orientalia Illustrata (Baker); Moneta Imperii Romani-Byzantini (2009, sikke kataloğu) — okunan: 1200 (yıl; AH 597-619 / 1200-1222) [yalnız yıl/ay teyitli; gün kaynakta okunmadı — atlas günü teyitsiz]" },

{ kimlik:"m-006350","toprak":true,  taraflar:["artuklu"], t:"1202-01-01", b:"El-Melikü'l-Eşref'in kuşatmasıyla Mardin Eyyûbî hâkimiyetini tanıdı", tur:"vassal",
  onem:4, dunya:2, kapsam:"dis", etiket:["vassal", "Mardin", "Eyyubi", "konu-siyasi"],
  yer_id:"Mardin",
  d:"Eyyûbî hükümdarı el-Melikü'l-Eşref Mardin'i kuşatınca Artuklular direnemeyip Eyyûbî üstünlüğünü kabul etti. Bu tarihten itibaren Mardin Artukluları fiilen Eyyûbî tâbiliğinde bir beylik konumuna geriledi.",
  kaynak:"artuklular" },

{ kimlik:"m-006400","toprak":false,  taraflar:["artuklu"], t:"1204-01-01", b:"Kızıltepe (Dunaysır) Ulu Camii yaptırıldı", tur:"mimari",
  onem:3, dunya:2, kapsam:"ic", etiket:["mimari","cami","Kiziltepe","Dunaysir","imar","konu-din","konu-imar"],
  yer_id:"",
  d:"Mardin Artukluları, 1204-1205 yıllarında Dunaysır'da (bugünkü Kızıltepe) anıtsal Ulu Camii'yi inşa ettirdi. Yapı, döneminin taş işçiliği ve süsleme sanatının en zengin örneklerinden biri olarak kabul edilir.",
  kaynak:"artuklular", yer_kon:[37.1928,40.5928] },

{ kimlik:"m-006445","toprak":false,  taraflar:["artuklu"], t:"1205-01-01", b:"El-Cezerî otomatlar kitabını tamamladı", tur:"bilim",
  onem:5, dunya:3, kapsam:"ic", etiket:["bilim", "El-Cezeri", "mekanik", "otomat", "konu-bilim"],
  yer_id:"Diyarbakır",
  d:"1181-1206 yılları arasında Âmid'de (Diyarbakır) Artuklu sarayının himayesinde çalışan mühendis İsmâil b. Rezzâz el-Cezerî, Emîr Nâsırüddin Mahmud'un isteği üzerine kaleme aldığı Kitâb fî Ma'rifeti'l-Hiyeli'l-Hendesiyye adlı eserini 1205'te tamamladı. Altı bölümden oluşan kitap su saatleri, otomatik müzik aletleri, su pompaları ve çeşitli mekanik aletleri konu alır; el-Cezerî kendisini mucit değil, öncekilerin aletlerini mükemmelleştiren bir mühendis olarak tanımlar.",
  kaynak:"cezeri-ismail-b-rezzaz" },

{ kimlik:"m-006491","toprak":false,  taraflar:["artuklu"], t:"1208-01-01", b:"Yedi Kardeş Burcu inşa edildi", tur:"mimari",
  onem:3, dunya:2, kapsam:"ic", etiket:["mimari","burc","Diyarbakir","Nasireddin Mahmud","imar","konu-imar"],
  yer_id:"Diyarbakır",
  d:"Nâsırüddin Mahmud döneminde (1200-1222) Âmid surlarının güçlendirilmesi kapsamında Yedi Kardeş Burcu 1208-1209 yıllarında inşa edildi. Aynı dönemde Devegeçidi Köprüsü de hükümdarın imar programının bir parçası olarak yapıldı.",
  kaynak:"Gönül Öney, Anadolu Selçuklu Mimari Süslemesi ve El Sanatları (archive.org/details/anadolu-selcuklu-mimari-suslemesi-ve-el-sanatlari-gonul-oney, FTS parçası); Yaşar Çoruhlu, Türk Sanatında Hayvan Sembolizmi; TDV 'Artuklular' (Yedi Kardeş burcu Artuklu yapısı) — okunan: 1208-1209 [yalnız yıl/ay teyitli; gün kaynakta okunmadı — atlas günü teyitsiz]" },

{ kimlik:"m-006706","toprak":false,  taraflar:["artuklu"], t:"1222-01-01", b:"Melik Mesud Hasankeyf-Âmid tahtına çıktı", tur:"hukumdar",
  onem:2, dunya:1, kapsam:"ic", etiket:["hukumdar", "Hasankeyf", "Mesud", "konu-hanedan"],
  
  d:"Nâsırüddin Mahmud'un ölümü üzerine Hasankeyf-Âmid Artuklu tahtına oğlu Melik Mesud geçti. Onun saltanatı, kolun 1232'deki Eyyûbî ilhakıyla sona erecek son dönemdi.",
  kaynak:"hasankeyf", yer_id:"Diyarbakır" },

{ taraflar: ["eyyubi", "artuklu"], kimlik:"m-006865","toprak":true,  t:"1232-01-01", b:"El-Melikü'l-Kâmil Hasankeyf'i ilhak etti, Hasankeyf kolu sona erdi", tur:"son",
  onem:5, dunya:2, kapsam:"dis", etiket:["son", "Hasankeyf", "Eyyubi", "Kamil", "konu-siyasi"],
  yer_id:"",
  d:"Eyyûbî hükümdarı el-Melikü'l-Kâmil önce Âmid'i, ardından 629 (1232) yılında Hasankeyf'i işgal ederek Artukluların Hasankeyf koluna son verdi. Şehir ve çevresi, el-Melikü'l-Kâmil'in oğlu es-Sâlih Eyyûb'un idaresine bırakıldı; böylece beyliğin en eski kolu 130 yıllık hâkimiyetinin ardından tarih sahnesinden çekildi.",
  kaynak:"hasankeyf", yer_kon:[37.7128,41.4067] },

{ kimlik:"m-006889","toprak":true,  taraflar:["artuklu"], t:"1234-08-01", b:"Anadolu Selçukluları Harput Kalesi'ni fethetti, Harput kolu sona erdi", tur:"toprak-kayip",
  onem:5, dunya:2, kapsam:"dis", etiket:["toprak-kayip", "Harput", "Selcuklu", "son", "konu-askeri", "konu-siyasi"],
  yer_id:"Harput (Elazığ)",
  d:"Anadolu Selçuklu Sultanlığı, Ağustos 1234'te kumandan Kemâleddin Kamyar'ı Harput Kalesi'ni fethetmekle görevlendirdi. Kale ele geçirilince Artukluların Harput kolu sona erdi ve bölge Selçuklu hâkimiyetine girdi.",
  kaynak:"harput" },

{ kimlik:"m-006973","toprak":false,  taraflar:["artuklu"], t:"1239-01-01", b:"Artuk Arslan öldü, I. Necmeddin Gazi Mardin tahtına çıktı", tur:"hukumdar",
  onem:2, dunya:1, kapsam:"ic", etiket:["hukumdar", "Mardin", "Necmeddin Gazi", "konu-kisiler", "konu-hanedan"],
  yer_id:"Mardin",
  d:"Mardin Artuklu hükümdarı Artuk Arslan'ın ölümü üzerine tahta I. Necmeddin Gazi geçti. Onun saltanatı, Moğol istilasının bölgeye ulaştığı döneme denk geldi.",
  kaynak:"artuklular" },

{ kimlik:"m-007258","toprak":true,  taraflar:["artuklu"], t:"1257-01-01", b:"Moğollar bölgeye girdi, Hülâgû Meyyâfârikīn'in fethini emretti", tur:"savas",
  onem:4, dunya:2, kapsam:"dis", etiket:["savas", "Mogol", "Hulagu", "vassal", "konu-askeri", "konu-siyasi"],
  yer_id:"",
  d:"Moğollar 1252'den itibaren Diyarbekir-Mardin bölgesine girmeye başladı; İlhanlı hükümdarı Hülâgû, 1257'de kumandanı Yaşmut'u Meyyâfârikīn'in (Silvan) fethiyle görevlendirdi. Mardin Artukluları bu tarihten sonra fiilen Moğol/İlhanlı tâbiliğine girdi.",
  kaynak:"artuklular", yer_kon:[38.1394,41.0125] },

{ kimlik:"m-007334","toprak":false,  taraflar:["artuklu"], t:"1260-01-01", b:"Necmeddin Gazi öldü, Kara Arslan Mardin tahtına çıktı", tur:"hukumdar",
  onem:2, dunya:1, kapsam:"ic", etiket:["hukumdar", "Mardin", "Kara Arslan", "konu-kisiler", "konu-hanedan"],
  yer_id:"Mardin",
  d:"I. Necmeddin Gazi'nin ölümü üzerine Mardin Artuklu tahtına Kara Arslan geçti. Saltanatı boyunca beylik, İlhanlı tâbiliği altında sınırlı bir özerklikle varlığını sürdürdü.",
  kaynak:"artuklular" },

{ kimlik:"m-007792","toprak":false,  taraflar:["artuklu"], t:"1293-01-01", b:"Kara Arslan öldü, Şemseddin Dâvud ve ardından II. Necmeddin Gazi tahta çıktı", tur:"hukumdar",
  onem:2, dunya:1, kapsam:"ic", etiket:["hukumdar", "Mardin", "Davud", "konu-kisiler", "konu-hanedan"],
  yer_id:"Mardin",
  d:"Kara Arslan'ın ölümüyle Mardin tahtına önce Şemseddin Dâvud, kısa süre sonra 1294'te II. Necmeddin Gazi geçti. Hızlı el değiştiren bu dönem, beyliğin İlhanlı tâbiliği altındaki iç istikrarsızlığını yansıtır.",
  kaynak:"artuklular" },

{ kimlik:"m-007796","toprak":false,  taraflar:["artuklu"], t:"1293-06-01", b:"Deyrülzafaran Manastırı Süryani Ortodoks Patrikhanesi merkezi oldu", tur:"sosyal",
  onem:3, dunya:2, kapsam:"ic", etiket:["sosyal", "suryani", "Deyrulzafaran", "din", "konu-din", "konu-sosyal"],
  yer_id:"Mardin",
  d:"Mardin yakınındaki Deyrülzafaran Manastırı 1293 yılından itibaren Süryani Ortodoks Patrikhanesi'nin merkezi hâline geldi ve bu konumunu 1932'ye kadar korudu. Elli iki patriğin mezarının bulunduğu manastırın bu dönemde patrikhane merkezi olması, Artuklu idaresi altında Süryani cemaatinin dinî varlığını sürdürebildiğini gösterir.",
  kaynak:"mardin" },

{ kimlik:"m-008004","toprak":false,  taraflar:["artuklu"], t:"1312-01-01", b:"El-Melikü's-Sâlih Mardin tahtına çıktı", tur:"hukumdar",
  onem:3, dunya:2, kapsam:"ic", etiket:["hukumdar", "Mardin", "Salih", "konu-hanedan"],
  yer_id:"Mardin",
  d:"II. Necmeddin Gazi'nin ardından Mardin Artuklu tahtına el-Melikü's-Sâlih geçti ve 1364'e kadar elli yılı aşan uzun bir saltanat sürdü. Onun döneminde beylik, İlhanlı Devleti'nin 1336'da yıkılmasının ardından bölgesel güç dengelerinin yeniden şekillendiği bir sürece girdi.",
  kaynak:"artuklular" },

{ kimlik:"m-008039","toprak":false,  taraflar:["artuklu"], t:"1315-01-01", b:"Memlük valisi Mardin'i yağmalattı", tur:"savas",
  onem:3, dunya:1, kapsam:"dis", etiket:["savas", "Memluk", "yagma", "konu-askeri"],
  yer_id:"Mardin",
  d:"Memlük Sultanlığı'nın valisi Şehâbeddin Karatay, Mardin'e bir sefer düzenleyerek şehri yağmalattı. Bu olay, Artukluların artık bölgedeki büyük güçlerin (Memlük, İlhanlı) baskısı altında kırılgan bir tâbi beylik hâline geldiğini gösterir.",
  kaynak:"artuklular" },

{ kimlik:"m-008457","toprak":false,  odak_yer:["Hasankeyf","Diyarbakır","Mardin","Meyyâfârikīn"], taraflar:["artuklu"], t:"1350-01-01", b:"Dicle üzerindeki köprüler ticaret yolunu güvence altına aldı", tur:"ekonomi",
  onem:2, dunya:2, kapsam:"ic", etiket:["ekonomi","ticaret","Dicle","kopru","imar","konu-ekonomi","konu-imar","konu-ulastirma"],
  yer_id:"", odak_kimlik:["artuklu"], kapsam_genis:true,
  d:"Hasankeyf ve Malabadi köprüleri gibi Artuklu döneminde inşa edilen geçitler, Dicle ve kollarını aşan kervan yollarını güvenli hâle getirerek Doğu Anadolu-Kuzey Mezopotamya arasındaki İpek Yolu koluna hizmet etti. Bu altyapı, Diyarbakır-Mardin-Hasankeyf üçgeninin bölgesel ticaret merkezi olarak üç asır boyunca önemini korumasını sağladı.",
  kaynak:"bulunamadı — TDV'de müstakil ekonomik değerlendirme yok; genel çıkarım, dayanak: artuklular ve hasankeyf maddelerindeki mimari/ticarî bağlam; 19.12.2026: EB1911 ve açık erişimli temel kitaplarda arandı, bulunamadı" },

{ kimlik:"m-008833","toprak":false,  taraflar:["artuklu"], t:"1385-01-01", b:"Sultan Îsâ Medresesi tamamlandı", tur:"mimari",
  onem:3, dunya:2, kapsam:"ic", etiket:["mimari","medrese","Mardin","imar","konu-imar","konu-egitim"],
  yer_id:"Mardin",
  d:"Mecdüddin Îsâ döneminde inşasına başlanan Sultan Îsâ Medresesi 787 (1385) yılında tamamlandı. Yapı, Artuklu döneminin son yüzyılındaki mimari faaliyetin en önemli örneklerinden biridir.",
  kaynak:"mardin" },

{ kimlik:"m-008976","toprak":false,  taraflar:["artuklu"], t:"1394-01-01", b:"Timur Mardin'i ilk kez kuşattı", tur:"savas",
  onem:4, dunya:2, kapsam:"dis", etiket:["savas", "Timur", "kusatma", "konu-askeri"],
  yer_id:"Mardin",
  d:"Timur'un orduları 1394'te Mardin'i kuşattı; kuşatma sırasında şehir ve Mardin Ulu Camii zarar gördü. Mecdüddin Îsâ, Timur'un gücü karşısında bağımsızlığını ancak tâbilik pahasına koruyabildi.",
  kaynak:"mardin" },

{ kimlik:"m-008998","toprak":false,  taraflar:["artuklu"], t:"1395-06-01", b:"Memlük Sultanı Berkuk, Mecdüddin Îsâ'ya hil'at gönderdi", tur:"vassal",
  onem:2, dunya:1, kapsam:"dis", etiket:["vassal", "Memluk", "Berkuk", "konu-siyasi"],
  yer_id:"Mardin",
  d:"Memlük Sultanı Berkuk, Timur tehdidine karşı Mardin Artuklu hükümdarı Mecdüddin Îsâ'ya hil'at (onur kaftanı) göndererek onunla ittifak ilişkisini pekiştirdi. Bu jest, Artukluların Timur'a karşı Memlük himayesi arayışının bir göstergesidir.",
  kaynak:"artuklular" },

{ kimlik:"m-009067","toprak":false,  taraflar:["artuklu"], t:"1400-06-01", b:"Timur Mardin'i ikinci kez kuşattı", tur:"savas",
  onem:4, dunya:2, kapsam:"dis", etiket:["savas", "Timur", "kusatma", "konu-askeri"],
  yer_id:"Mardin",
  d:"1400-1401 yıllarında Timur, Mardin'i ikinci kez kuşattı ve şehrin tahkimatını ciddi biçimde tahrip etti. Mecdüddin Îsâ bu kuşatmadan da güçlükle sıyrılabildi.",
  kaynak:"mardin" },

{ kimlik:"m-009129","toprak":true,  taraflar:["artuklu"], t:"1403-01-01", b:"Timur Mardin'i üçüncü kez kuşattı, Îsâ affedildi", tur:"vassal",
  onem:3, dunya:2, kapsam:"dis", etiket:["vassal", "Timur", "Isa", "konu-siyasi"],
  yer_id:"Mardin",
  d:"Timur 1403'te Mardin'i tekrar kuşattı; Mecdüddin Îsâ özür dileyip boyun eğince Timur şehri bağışladı. Böylece Mardin Artukluları, Timur'un tâbiliğinde varlığını bir süre daha sürdürebildi.",
  kaynak:"artuklular" },

{ kimlik:"m-009183","toprak":false,  taraflar:["artuklu"], t:"1406-01-01", b:"Mecdüddin Îsâ, Akkoyunlu Kara Osman'a karşı savaşta öldürüldü", tur:"hukumdar",
  onem:4, dunya:2, kapsam:"dis", etiket:["hukumdar", "Akkoyunlu", "Isa", "olum", "konu-kisiler", "konu-hanedan"],
  yer_id:"Mardin",
  d:"Mecdüddin Îsâ, yükselen Akkoyunlu beyi Kara Osman'a karşı giriştiği muharebede 809'da (1406) öldürüldü. Yerine geçen Şehâbeddin Ahmed, beyliğin son üç yılına başkanlık edecekti.",
  kaynak:"artuklular" },

{ taraflar: ["artuklu", "karakoyunlu"], kimlik:"m-009217","toprak":true,  t:"1409-01-01", b:"Mardin Karakoyunlu Kara Yûsuf'a teslim edildi, Artuklu Beyliği sona erdi", tur:"son",
  onem:5, dunya:2, kapsam:"dis", etiket:["son", "Mardin", "Karakoyunlu", "Kara Yusuf", "konu-siyasi"],
  yer_id:"Mardin",
  d:"Son Mardin Artuklu hükümdarı Şehâbeddin Ahmed, artan Karakoyunlu baskısı karşısında direnemeyip Mardin'i Kara Yûsuf'a teslim etti. Böylece 1102'de Sökmen Bey'in Hasankeyf'i almasıyla başlayan Artuklu hâkimiyeti, üç yüzyıllık serüveninin ardından tarihe karıştı.",
  kaynak:"artuklular" },


// ═══════════════════ DULKADİROĞULLARI (1337-1522) ═══════════════════

{ kimlik:"m-008260","toprak":true,  taraflar:["dulkadir"], t:"1337-01-01", b:"Zeyneddin Karaca Bey tarafından kuruldu", tur:"kurulus",
  onem:5, dunya:1, kapsam:"ic", etiket:["kurulus", "Karaca Bey", "konu-siyasi"],
  yer_id:"Elbistan",
  d:"Zeyneddin Karaca Bey, Elbistan çevresinde toplanan Türkmen aşiretlerinin desteğiyle Dulkadır Beyliği'ni kurdu. Beylik, kuruluşundan itibaren Osmanlı ile Memlûk Sultanlığı arasındaki tampon konumunu iki asra yakın sürdürecekti.",
  kaynak:"dulkadirogullari" },

{ taraflar: ["dulkadir"], kimlik:"m-008277","toprak":false,  t:"1338-01-01", b:"Elbistan beyliğin başkenti oldu", tur:"idari",
  onem:3, dunya:2, kapsam:"ic", etiket:["başkent", "Elbistan", "idari merkez", "konu-idari"],
  yer_id:"Elbistan",
  d:"Yeni kurulan Dulkadır Beyliği'nin idarî merkezi Elbistan oldu. Zeyneddin Karaca Bey'in çevresinde toplanan Türkmen aşiretleri bölgeye yerleşerek şehri beyliğin siyasi merkezi hâline getirdi.",
  kaynak:"elbistan" },

{ kimlik:"m-008285","toprak":false,  taraflar:["dulkadir"], t:"1339-01-01", b:"Hurman yolunda Çavlı Han kervansarayı kuruldu", tur:"ekonomi",
  onem:2, dunya:1, kapsam:"ic", etiket:["ticaret yolu","kervansaray","Çavlı Han","imar","konu-ekonomi","konu-imar"],
  yer_id:"Elbistan",
  d:"Elbistan yakınlarında, Hurman yolu üzerinde Çavlı Han adlı bir kervansaray kuruldu. Bu yapı, Dulkadır topraklarının Anadolu ile Suriye arasındaki ticaret yolu üzerindeki stratejik konumunu güçlendirdi.",
  kaynak:"elbistan" },

{ kimlik:"m-008342","toprak":false,  odak_yer:["Elbistan","Maraş","Halep"], taraflar:["dulkadir"], t:"1343-01-01", b:"Halep kervanı Dulkadır topraklarında soyuldu", tur:"ekonomi",
  onem:2, dunya:1, kapsam:"dis", etiket:["ticaret", "kervan", "Halep", "konu-ekonomi"],
  yer_id:"", odak_kimlik:["dulkadir"], kapsam_genis:true,
  d:"Halep'ten gelen büyük bir ticaret kervanı Dulkadır beyliği topraklarında soyuldu. Bu olay, beyliğin Suriye-Anadolu ticaret yolu üzerindeki konumunun hem ekonomik fırsat hem de güvenlik sorunu barındırdığını gösterir.",
  kaynak:"dulkadirogullari" },

{ kimlik:"m-008501","toprak":false,  taraflar:["dulkadir"], t:"1353-12-11", b:"Karaca Bey idam edildi, Halil Bey tahta çıktı", tur:"hukumdar",
  onem:4, dunya:1, kapsam:"dis", etiket:["hükümdar değişimi", "Memlük", "idam", "konu-kisiler", "konu-hanedan"],
  yer_id:"Elbistan",
  d:"Beyliğin kurucusu Zeyneddin Karaca Bey, Memlükler tarafından idam edildi. Yerine oğlu Halil Bey tahta çıkarak beyliğin başına geçti.",
  kaynak:"dulkadirogullari" },

{ kimlik:"m-008738","toprak":true,  taraflar:["dulkadir","memluk"], t:"1378-01-01", b:"Halil Bey Harput'u yeniden aldı; Berkuk Halep kuvvetlerini Dulkadırlılar üzerine gönderdi", tur:"toprak-kazanc",
  onem:2, dunya:1, kapsam:"dis", etiket:["Harput", "Memlük", "konu-askeri"],
  yer_id:"Harput (Elazığ)",
  ic_not_ham_gun:"1378 — YIL hassasiyeti; Harput'un geri alınışı 1378'den ÖNCE (yılı TDV'de yok), 1378 Berkuk'un karşı seferinin yılıdır", gun:"1378 (yalnız yıl biliniyor)",
  d:"Dulkadıroğlu Halil Bey, Memlükler'e teslim etmek zorunda kaldığı Harput'u yeniden ele geçirdi. Bunun üzerine Memlük ordularının kumandanı Berkuk, 1378'de Mübârek Şah komutasındaki Halep kuvvetlerini Dulkadırlılar'ın üzerine gönderdi; Mübârek Şah savaş meydanında öldürüldü.",
  kaynak:"dulkadirogullari",
  ic_not_kaynak:"TDV `dulkadirogullari` (Refet Yinanç, 1994) gövdesi okundu (9 Ekim 2026, HARPUT-DULKADIR-1009), birebir: \"Ancak Mısır hükümetinin harekete geçmesi üzerine Harput’u Memlükler’e teslim etmek zorunda kaldı. Bununla beraber Halil Bey on yıl sonra bu şehri tekrar ele geçirdi. Bu olay üzerine Memlük orduları kumandanı Berkuk, 1378’de Mübârek Şah emrindeki Halep kuvvetlerini Dulkadırlılar üzerine sevketti.\"" },

{ kimlik:"m-008749","toprak":false,  odak_yer:["Yumurtalık"], taraflar:["dulkadir"], t:"1379-01-01", b:"Ayas Savaşı'nda Memlükler yenildi", tur:"savas",
  onem:3, dunya:1, kapsam:"dis", etiket:["Ayas", "Memlük", "zafer", "konu-askeri"],
  yer_id:"", odak_kimlik:["dulkadir"], kapsam_genis:true,
  d:"Dulkadırlı kuvvetleri, Ayas Savaşı'nda Memlük kumandanı Timurbay'ı yenilgiye uğrattı. Bu zafer, beyliğin Memlük baskısına karşı güçlü direniş gösterebildiği dönemlerden biriydi.",
  kaynak:"dulkadirogullari" },


{ kimlik:"m-008821","toprak":true,  taraflar:["dulkadir"], t:"1384-01-01", b:"Halil Bey Maraş'ı geri aldı", tur:"toprak-kazanc",
  onem:3, dunya:1, kapsam:"dis", etiket:["Maraş", "geri alma", "konu-askeri"],
  yer_id:"Maraş",
  d:"Karaca Bey'in oğlu Halil Bey, 1381'de Memlüklere kaptırılan Maraş'ı geri almayı başardı. Şehir yeniden Dulkadır hâkimiyetine girdi.",
  kaynak:"kahramanmaras" },

{ kimlik:"m-008855","toprak":false,  odak_yer:["Elbistan","Maraş"], taraflar:["dulkadir"], t:"1386-01-01", b:"Halil Bey hançerlenerek öldürüldü", tur:"hukumdar",
  onem:3, dunya:1, kapsam:"ic", etiket:["hükümdar değişimi", "suikast", "konu-kisiler", "konu-hanedan"],
  yer_id:"", odak_kimlik:["dulkadir"], kapsam_genis:true,
  d:"Halil Bey hançerlenerek öldürüldü ve yerine Şaban Süli (Sevli) Bey beyliğin başına geçti. Bu dönemde beylik, Memlük baskısı altında istikrarsız bir yönetim değişimi yaşadı.",
  kaynak:"dulkadirogullari" },

{ kimlik:"m-008991","toprak":false,  odak_yer:["Elbistan","Maraş"], taraflar:["dulkadir"], t:"1395-01-01", b:"Sevli Bey, Memlük Sultanı Berkuk'un emriyle öldürüldü", tur:"hukumdar",
  onem:3, dunya:1, kapsam:"dis", etiket:["hükümdar değişimi", "Memlük", "konu-kisiler", "konu-hanedan"],
  yer_id:"", odak_kimlik:["dulkadir"], kapsam_genis:true,
  d:"Şaban Süli (Sevli) Bey, Memlük Sultanı Berkuk'un emriyle öldürüldü. Yerine Sadaka Bey tahta çıktı, ancak onun hükümdarlığı da kısa sürdü.",
  kaynak:"dulkadirogullari" },

{ kimlik:"m-009040","toprak":false,  odak_yer:["Elbistan","Maraş"], taraflar:["dulkadir"], t:"1399-08-02", kesinlik:"gun", b:"Yıldırım Bayezid desteğiyle Nasîrüddin Mehmed Bey tahta çıktı", tur:"ittifak",
  onem:4, dunya:1, kapsam:"dis", etiket:["Osmanlı", "ittifak", "Yıldırım Bayezid", "konu-diplomasi", "konu-hanedan"],
  yer_id:"", odak_kimlik:["dulkadir"], kapsam_genis:true,
  d:"Osmanlı Padişahı Yıldırım Bayezid'in yardımıyla Sadaka Bey tahttan indirilerek yerine Nasîrüddin Mehmed Bey geçirildi. Bu olay, Dulkadıroğulları'nın Memlük himayesinden çıkıp Osmanlı nüfuz alanına girişinin ilk önemli adımıydı.",
  kaynak:"dulkadirogullari · A. Kılıç, Avrasya Uluslararası Araştırmalar Dergisi 9/27 (2021), s.441: 2 Ağustos 1399", ic_not_t:"GEZI-BEYLIK-3012: eski t yıl başıydı (1399-01-01)" },

{ kimlik:"m-009063","toprak":false,  taraflar:["dulkadir"], t:"1400-01-01", b:"Timur'un Anadolu seferi karşısında direniş", tur:"savas",
  onem:3, dunya:2, kapsam:"dis", etiket:["Timur", "istila", "direniş", "konu-askeri", "konu-isyan"],
  yer_id:"Sivas",
  d:"Nasîrüddin Mehmed Bey, Timur'un Anadolu'ya yönelik büyük seferi sırasında bölgeyi savunmaya çalıştı. Timur kuvvetlerinin bu istilası, dönemin bütün Anadolu beylikleri gibi Dulkadıroğulları'nı da derinden sarstı.",
  kaynak:"dulkadirogullari" },

// m-009533 -> kronoloji_sinir_beylik3012.js (30.12.2026)

{ kimlik:"m-009571","toprak":false,  odak_yer:["Elbistan","Kahire"], taraflar:["dulkadir"], t:"1440-01-01", b:"Mehmed Bey'in kızı Memlük Sultanı Çakmak ile evlendirildi", tur:"ittifak",
  onem:4, dunya:1, kapsam:"dis", etiket:["evlilik", "Memlük", "Çakmak", "konu-diplomasi", "konu-hanedan"],
  yer_id:"", odak_kimlik:["dulkadir"], kapsam_genis:true,
  d:"Nasîrüddin Mehmed Bey, kızlarından birini Memlük Sultanı Çakmak ile evlendirerek Memlüklerle ittifakını pekiştirdi. Bu evlilik, beyliğin Osmanlı ve Memlük arasında sürdürdüğü dengeleyici siyasetin bir örneğiydi.",
  kaynak:"dulkadirogullari" },

{ kimlik:"m-009591","toprak":false,  odak_yer:["Elbistan","Maraş"], taraflar:["dulkadir"], t:"1442-01-01", b:"Nasîrüddin Mehmed Bey vefat etti, Süleyman Bey tahta çıktı", tur:"hukumdar",
  onem:3, dunya:1, kapsam:"ic", etiket:["hükümdar değişimi","konu-hanedan"],
  yer_id:"", odak_kimlik:["dulkadir"], kapsam_genis:true,
  d:"Uzun süre beyliği yöneten Nasîrüddin Mehmed Bey seksen yaşını aşkın bir ömrün ardından vefat etti. Yerine oğlu Süleyman Bey tahta çıkarak nispeten sakin bir dönem başlattı.",
  kaynak:"dulkadirogullari" },

{ kimlik:"m-009594","toprak":false,  taraflar:["dulkadir"], t:"1442-06-01", b:"Maraş Ulucami'nin inşasına başlandı", tur:"mimari",
  onem:2, dunya:1, kapsam:"ic", etiket:["cami","mimari","Ulucami","imar","konu-imar"],
  yer_id:"Maraş",
  d:"Süleyman Bey döneminde Maraş'ta Ulucami'nin inşasına başlandı; yapı 1442-1454 yılları arasında tamamlandı. Cami, beyliğin önemli şehri Maraş'taki en önemli erken dönem eserlerinden biri oldu.",
  kaynak:"kahramanmaras", ic_not_d:"LAB2-3112 düzeltme: önceki «başkent»; dayanak: 1442'de Dulkadir merkezi Elbistan'dı; Maraş'ın merkez oluşu sonradır (atlas m-010421, 1505). Özkarcı 2003: 'Elbistan uzun yıllar beyliğin merkezi olmuştur' (taşınma yılını vermez)." },

{ kimlik:"m-009677","toprak":false,  odak_yer:["Elbistan","Edirne"], taraflar:["dulkadir"], t:"1450-01-01", b:"Sitti Hatun, Şehzade Mehmed ile evlendirildi", tur:"ittifak",
  onem:5, dunya:1, kapsam:"dis", etiket:["evlilik", "Osmanlı", "Sitti Hatun", "Şehzade Mehmed", "konu-diplomasi", "konu-hanedan"],
  yer_id:"", odak_kimlik:["dulkadir"], kapsam_genis:true,
  d:"Süleyman Bey, kızı Sitti Hatun'u II. Murad'ın oğlu Şehzade Mehmed (sonraki Fâtih Sultan Mehmed) ile evlendirdi. Bu evlilik, Dulkadıroğulları'nın Osmanlı hanedanıyla kurduğu en üst düzey akrabalık bağlarından biri oldu.",
  kaynak:"dulkadirogullari" },

{ kimlik:"m-009748","toprak":false,  odak_yer:["Elbistan","Maraş"], taraflar:["dulkadir"], t:"1454-01-01", b:"Süleyman Bey öldü, Melik Arslan Bey tahta çıktı", tur:"hukumdar",
  onem:3, dunya:1, kapsam:"ic", etiket:["hükümdar değişimi","konu-kisiler","konu-hanedan"],
  yer_id:"", odak_kimlik:["dulkadir"], kapsam_genis:true,
  d:"Barış ve sükûn içinde geçen bir dönemin ardından Süleyman Bey öldü. Yerine oğlu Melik Arslan Bey tahta çıktı.",
  kaynak:"dulkadirogullari" },

{ kimlik:"m-009862","toprak":true,  taraflar:["dulkadir"], t:"1464-01-01", b:"Melik Arslan Bey Kayseri'yi kaybetti, Şehsuvar Bey tahta çıktı", tur:"hukumdar",
  onem:3, dunya:1, kapsam:"ic", etiket:["hükümdar değişimi", "Kayseri", "Karaman", "konu-hanedan"],
  yer_id:"Kayseri",
  d:"Melik Arslan Bey döneminde Kayseri, Karamanoğulları'nın eline geçti. Kısa süre sonra Şehsuvar Bey beyliğin başına geçerek Memlüklere karşı sert bir mücadele dönemi başlattı.",
  kaynak:"dulkadirogullari" },

{ kimlik:"m-009958","toprak":false,  taraflar:["dulkadir"], t:"1471-01-01", b:"Memlük kumandanı Yeşbek'in seferinde Elbistan yağmalandı", tur:"toprak-kayip",
  onem:3, dunya:1, kapsam:"dis", etiket:["Memlük", "yağma", "Yeşbek", "konu-askeri"],
  yer_id:"Elbistan",
  d:"Memlük kumandanı Yeşbek'in düzenlediği seferde Şehsuvar Bey'in kuvvetleri Savron deresi civarında yenilgiye uğradı ve Elbistan yağmalandı. Bu yenilgi, Şehsuvar Bey'in bir yıl sonraki idamına giden sürecin habercisiydi.",
  kaynak:"elbistan" },

{ kimlik:"m-009973","toprak":false,  odak_yer:["Elbistan","Maraş"], taraflar:["dulkadir"], t:"1472-01-01", b:"Şehsuvar Bey Memlükler tarafından idam edildi", tur:"hukumdar",
  onem:4, dunya:1, kapsam:"dis", etiket:["idam", "Memlük", "hükümdar değişimi", "konu-kisiler", "konu-hanedan"],
  yer_id:"", odak_kimlik:["dulkadir"], kapsam_genis:true,
  d:"Memlüklere karşı uzun süre direnen Şehsuvar Bey yakalanarak idam edildi. Yerine Memlük yanlısı bir siyaset izleyen Şahbudak Bey tahta çıktı.",
  kaynak:"dulkadirogullari" },

{ kimlik:"m-010080","toprak":false,  odak_yer:["Elbistan","Maraş"], taraflar:["dulkadir"], t:"1480-01-01", b:"Alâüddevle Bozkurt Bey, kardeşi Şahbudak'ı yenerek tahta çıktı", tur:"hukumdar",
  onem:4, dunya:1, kapsam:"ic", etiket:["hükümdar değişimi","konu-hanedan"],
  yer_id:"", odak_kimlik:["dulkadir"], kapsam_genis:true,
  d:"Alâüddevle Bozkurt Bey, kardeşi Şahbudak Bey'i yenilgiye uğratarak beyliğin başına geçti. Onun otuz beş yılı aşkın hükümdarlığı, beyliğin Osmanlı'ya yakınlaştığı ve nihayet ilhak edildiği döneme denk geldi.",
  kaynak:"dulkadirogullari" },

{ kimlik:"m-010098","toprak":false,  taraflar:["dulkadir"], t:"1481-01-01", b:"Elbistan'da iki cami ve medrese yaptırıldı", tur:"mimari",
  onem:2, dunya:1, kapsam:"ic", etiket:["cami","medrese","Elbistan","imar","konu-din","konu-imar","konu-egitim"],
  yer_id:"Elbistan",
  d:"Alâüddevle Bey döneminde Elbistan'da iki cami ve bir medrese inşa edildi; âlim ve şeyhler himaye görerek şehrin dinî-kültürel hayatı canlandı. Bu imar faaliyetleri, Elbistan'ın başkentlik konumunu Maraş'a devretmeden önceki son parlak dönemini yansıtır.",
  kaynak:"elbistan" },

{ kimlik:"m-010363","toprak":false,  taraflar:["dulkadir"], t:"1501-01-01", b:"Maraş Ulucami, Alâüddevle Bozkurt tarafından yenilendi", tur:"mimari",
  onem:2, dunya:1, kapsam:"ic", etiket:["cami","mimari","yenileme","imar","konu-imar"],
  yer_id:"Maraş",
  d:"Alâüddevle Bozkurt Bey, 1501-1502 yıllarında babası Süleyman Bey'in yaptırdığı Maraş Ulucami'sini yeniden inşa ettirip genişletti. Bu imar faaliyeti, Alâüddevle döneminin geniş çaplı eser yaptırma siyasetinin bir parçasıydı.",
  kaynak:"kahramanmaras" },

{ kimlik:"m-010421","toprak":false,  taraflar:["dulkadir"], t:"1505-01-01", b:"Beylik merkezi Maraş'a taşındı", tur:"idari",
  onem:3, dunya:2, kapsam:"ic", etiket:["başkent", "Maraş", "idari merkez", "konu-idari"],
  yer_id:"Maraş",
  d:"Dulkadır Beyliği'nin merkezi, uzun süre başkentlik yapan Elbistan'dan Maraş'a taşındı. Bu değişiklik, Elbistan'ın Memlük-Dulkadır çatışmalarında tahribata uğramasının ve Maraş'ın stratejik öneminin artmasının sonucuydu.",
  kaynak:"elbistan" },

{ kimlik:"m-010445","toprak":false,  taraflar:["dulkadir"], t:"1507-01-01", b:"Şah İsmâil'in Safevî ordusu Elbistan'ı yağmaladı", tur:"savas",
  onem:3, dunya:2, kapsam:"dis", etiket:["Safevi", "Şah İsmail", "yağma", "konu-askeri"],
  yer_id:"Elbistan",
  d:"Şah İsmâil komutasındaki Safevî ordusu, doğuya yönelik seferi sırasında Dulkadır topraklarına girip Elbistan'ı yağmaladı. Bu saldırı, beyliğin Osmanlı-Memlûk-Safevî üçgeninde ne kadar kırılgan bir konumda olduğunu bir kez daha gösterdi.",
  kaynak:"dulkadirogullari" },

{ kimlik:"m-010475","toprak":false,  taraflar:["dulkadir"], t:"1509-01-01", b:"Maraş Hatuniye Camii yaptırıldı", tur:"mimari",
  onem:2, dunya:1, kapsam:"ic", etiket:["cami","mimari","Şemse Hatun","imar","konu-din","konu-imar"],
  yer_id:"Maraş",
  d:"Alâüddevle Bozkurt Bey'in hanımı Şemse Hatun, Maraş'ta kendi adıyla anılan Hatuniye Camii'ni yaptırdı. Şemse Hatun'un türbesi, bu caminin altında yer almaktadır.",
  kaynak:"kahramanmaras" },

{ kimlik:"m-010494","toprak":false,  taraflar:["dulkadir"], t:"1510-01-01", b:"Maraş'ta Taşmedrese ve diğer medreseler inşa edildi", tur:"mimari",
  onem:2, dunya:1, kapsam:"ic", etiket:["medrese","mimari","külliye","imar","konu-imar","konu-egitim"],
  yer_id:"Maraş",
  d:"Alâüddevle Bozkurt Bey, Maraş'ta Taşmedrese'yi ve Bağdâdiye, Neveviyye ile İmaret medreselerini yaptırdı. Bu eserler, XVI. yüzyıl başında beyliğin son döneminde gerçekleştirilen geniş çaplı bir imar hareketinin parçasıydı.",
  kaynak:"kahramanmaras" },

{ kimlik:"m-010554","toprak":false,  odak_yer:["Elbistan","Maraş"], taraflar:["dulkadir"], t:"1514-01-01", b:"Alâüddevle Çaldıran seferine asker göndermedi", tur:"isyan",
  onem:4, dunya:2, kapsam:"dis", etiket:["Osmanlı", "Çaldıran", "itaatsizlik", "konu-isyan"],
  yer_id:"", odak_kimlik:["dulkadir"], kapsam_genis:true,
  d:"Yavuz Sultan Selim'in Safevîler üzerine düzenlediği Çaldıran seferi sırasında Alâüddevle Bozkurt Bey, istenen desteği göndermeyi reddetti. Bu tutum, Osmanlı-Dulkadır ilişkilerini bozarak bir yıl sonraki Turnadağ Savaşı'nın zeminini hazırladı.",
  kaynak:"dulkadirogullari" },

{ taraflar: ["dulkadir", "osmanli"], kimlik:"m-010582","toprak":true,  t:"1515-06-13", ic_not_gun:"ÇELİŞKİ-1113 BEYLİKLER: TDV «Dulkadiroğulları» 13 Haziran 1515 (Ördekli, Göksun-Andırın) verir; olaylar_ek5 ve künye tabi zaten 13 Haziran; atlasın künye/kronoloji günü 12 Haziran'dı → TDV günü. Turnadağ adı TDV'de geçmez.", b:"Turnadağ Savaşı'nda Alâüddevle Yavuz'a yenilip öldürüldü", tur:"savas",
  onem:5, dunya:3, kapsam:"dis", etiket:["Turnadağ", "Yavuz", "Alâüddevle", "yenilgi", "konu-askeri", "konu-kisiler"],
  yer_id:"",
  d:"Çaldıran seferine destek vermeyi reddeden Alâüddevle Bozkurt Bey'e karşı Yavuz Sultan Selim'in gönderdiği ordu, Turnadağ'da Dulkadır kuvvetlerini ağır bir yenilgiye uğrattı; Alâüddevle savaş meydanında öldürüldü. Bu yenilgi, beyliğin bağımsızlığının fiilen sona erdiği dönüm noktasıdır — bir gün sonra yerine geçen Şehsuvaroğlu Ali Bey Osmanlı tâbiiyetini kabul edecekti.",
  kaynak:"dulkadirogullari", yer_kon:[38.2,37.2] },

{ kimlik:"m-010583","toprak":true,  odak_yer:["Elbistan","Maraş"], taraflar:["dulkadir"], t:"1515-06-13", b:"Şehsuvaroğlu Ali Bey Osmanlı'ya tâbi oldu", tur:"vassal",
  onem:5, dunya:1, kapsam:"dis", etiket:["Osmanlı", "tabiiyet", "Ali Bey", "konu-siyasi"],
  yer_id:"", kapsam_genis:true,
  d:"Turnadağ Savaşı'nda Alâüddevle'nin ölümünün ardından Şehsuvaroğlu Ali Bey beyliğin başına geçti ve Osmanlı hâkimiyetini tanıyarak tâbi statüsünde yönetime devam etti. Bu, beyliğin bağımsızlığının fiilen sona erdiği ama tüzel varlığının yedi yıl daha sürdüğü bir dönemin başlangıcıydı.",
  kaynak:"dulkadirogullari" },

{ kimlik:"m-010615","toprak":false,  odak_yer:["Halep","Elbistan"], taraflar:["dulkadir"], t:"1516-08-24", b:"Ali Bey Mercidâbık Savaşı'na katıldı", tur:"savas",
  onem:3, dunya:5, kapsam:"dis", etiket:["Mercidâbık", "Memlük", "Osmanlı", "konu-askeri"],
  yer_id:"", kapsam_genis:true,
  d:"Osmanlı'ya tâbi olan Şehsuvaroğlu Ali Bey, Yavuz Sultan Selim'in Memlüklere karşı yürüttüğü Mercidâbık Savaşı'na Osmanlı ordusu safında katıldı. Bu katılım, beyliğin Osmanlı'ya bağlılığının askerî bir kanıtıydı.",
  kaynak:"dulkadirogullari" },


{ kimlik:"m-010682","toprak":false,  odak_yer:["Hattuşa","Kırşehir"], taraflar:["dulkadir"], t:"1519-01-01", b:"Bozoklu Şeyh Celâl isyanının bastırılmasına katkı", tur:"isyan",
  onem:2, dunya:1, kapsam:"dis", etiket:["isyan", "Bozok", "Osmanlı hizmeti", "konu-isyan", "konu-din"],
  yer_id:"", kapsam_genis:true,
  d:"Osmanlı'ya tâbi olan Şehsuvaroğlu Ali Bey, Bozok bölgesinde patlak veren Şeyh Celâl isyanının bastırılmasına yardımcı oldu. Bu, beyliğin Osmanlı'ya bağlılığının ve tâbi statüsünün bir göstergesiydi.",
  kaynak:"dulkadirogullari" },

{ kimlik:"m-010726","toprak":false,  odak_yer:["Şam"], taraflar:["dulkadir"], t:"1521-01-27", b:"Canbirdi Gazâlî isyanının bastırılmasına katkı", tur:"isyan",
  onem:3, dunya:2, kapsam:"dis", etiket:["isyan", "Şam", "Canbirdi Gazâlî", "konu-isyan"],
  yer_id:"", kapsam_genis:true,
  d:"Şehsuvaroğlu Ali Bey, Şam beylerbeyi Canbirdi Gazâlî'nin Osmanlı'ya karşı başlattığı ayaklanmanın bastırılmasında Osmanlı kuvvetlerine destek verdi: sefere katılması için kendisine emir gönderilmişti ve isyancı ordu 27 Ocak 1521'de Mastaba'da bozguna uğradı. Bu, beyliğin son yıllarında Osmanlı'ya sadakatinin bir başka göstergesiydi.",
  kaynak:"TDV `canbirdi-gazali`: '27 Ocak 1521'de yapılan savaşta Canbirdi'nin ordusu bozguna uğradı.' · 'Dulkadırlı Şehsuvaroğlu Ali Bey ve Ramazanoğlu Pîrî Bey'e sefere katılmaları için emirler gönderildi.' · önceki dayanak: dulkadirogullari · (yazım TDV'ye uyduruldu: Canberdi → Canbirdi; `canberdi-gazali` slugu 302 ÖLÜ)" },

{ taraflar: ["osmanli", "dulkadir"], kimlik:"m-010747","toprak":true,  t:"1522-01-01", b:"Maraş merkezli Osmanlı eyaleti kuruldu", tur:"idari",
  onem:5, dunya:2, kapsam:"dis", etiket:["ilhak", "eyalet", "Maraş", "konu-siyasi", "konu-idari"],
  yer_id:"Maraş",
  d:"Şehsuvaroğlu Ali Bey'in öldürülmesinin ardından Dulkadır ülkesi doğrudan Osmanlı topraklarına katıldı ve Maraş merkez olmak üzere bir beylerbeyilik/eyalet hâline getirildi. Böylece iki yüzyıla yakın süredir Osmanlı-Memlük arasında tampon bölge olan beylik, idarî olarak da Osmanlı sistemine dâhil oldu.",
  kaynak:"dulkadirogullari" },


// ═══════════════════ AYDINOĞULLARI (1308-1425) ═══════════════════

{ taraflar: ["bizans", "germiyan"], kimlik:"m-007954","toprak":true,  t:"1307-01-01", b:"Birgi'nin fethi", tur:"toprak-kazanc",
  onem:4, dunya:1, kapsam:"ic", etiket:["Birgi", "fetih", "başkent", "konu-askeri", "konu-idari"],
  yer_id:"Birgi",
  d:"Aydınoğlu Mehmed Bey, Aydın bölgesindeki hâkimiyetini pekiştirirken Birgi'yi ele geçirdi. Şehir kısa süre sonra kurduğu beyliğin merkezi hâline geldi.",
  kaynak:"birgi" },

{ taraflar: ["aydin"], kimlik:"m-007965","toprak":true,  t:"1308-01-01", b:"Aydınoğulları Beyliği'nin kuruluşu", tur:"kurulus",
  onem:5, dunya:1, kapsam:"ic", etiket:["kuruluş", "Mehmed Bey", "beylik", "konu-siyasi"],
  yer_id:"Birgi",
  d:"Mübârizüddin Gazi Mehmed Bey, Birgi merkez olmak üzere Aydınoğulları Beyliği'ni kurdu. Beylik kısa sürede Batı Anadolu'nun Ege kıyısındaki en güçlü Türkmen beyliklerinden biri hâline geldi.",
  kaynak:"aydinogullari" },

{ kimlik:"m-008005","toprak":false,  taraflar:["aydin"], t:"1312-01-01", b:"Mehmed Bey Ulu Camii ve külliyesinin inşası", tur:"mimari",
  onem:3, dunya:1, kapsam:"ic", etiket:["Ulu Cami","külliye","Birgi","imar","konu-din","konu-imar"],
  yer_id:"Birgi",
  d:"Mehmed Bey, Birgi'de cami, türbe ve medreseden oluşan bir külliye inşa ettirdi (712/1312). Ulu Cami olarak da anılan bu yapı, dönemin yıkımlarından günümüze ulaşabilen en önemli tarihî anıt olarak kabul edilir; türbede Umur Bey, İsa Bey ve Bahadır Bey gibi hânedan üyeleri de gömülüdür.",
  kaynak:"birgi" },

{ kimlik:"m-008070","toprak":false,  taraflar:["aydin"], t:"1319-01-01", b:"Sakız (Chios) adasına akın", tur:"savas",
  onem:2, dunya:1, kapsam:"dis", etiket:["Sakız", "Chios", "akın", "donanma", "konu-askeri"],
  yer_id:"Sakız",
  d:"Aydınoğulları donanması Ege'deki deniz gücünü göstererek Sakız adasına akın düzenledi. Bu, beyliğin erken dönem deniz seferlerinden biridir.",
  kaynak:"aydinogullari" },

{ taraflar: ["aydin", "bizans"], kimlik:"m-008171","toprak":true,  t:"1329-01-01", b:"İzmir Liman Kalesi'nin (Aşağı Kale) fethi", tur:"toprak-kazanc",
  onem:5, dunya:2, kapsam:"dis", etiket:["İzmir", "liman", "Martino Zaccaria", "Ceneviz", "konu-askeri", "konu-ulastirma"],
  yer:"İzmir, Urla", yer_id:"İzmir",
  d:"Aydınoğulları, Umur Bey'in kuşatmasıyla İzmir'in liman kesimini (Aşağı Kale) Ceneviz beyi Martino Zaccaria'dan aldı; şehrin yukarı kalesi (Kadifekale) 1317'den beri Aydınoğulları'ndaydı. İzmir kısa sürede beyliğin donanma üssü ve fiilî başkenti hâline geldi.",
  kaynak:"aydinogullari · H. Arslan, İnsan ve Toplum Bilimleri Araştırmaları Dergisi 5/2 (2016) · F. Adıtatar, Tarih Araştırmaları Dergisi 39/68 (2020), s. 183 ve 199" },

{ kimlik:"m-008228","toprak":false,  taraflar:["aydin"], t:"1334-01-01", b:"Mehmed Bey'in ölümü, Umur Bey'in cülûsu", tur:"hukumdar",
  onem:4, dunya:1, kapsam:"ic", etiket:["Umur Bey", "cülus", "hükümdar", "konu-kisiler", "konu-hanedan"],
  yer_id:"Birgi",
  d:"Mehmed Bey'in ölümü üzerine oğlu Umur Bey beyliğin başına geçti. Umur Bey'in dönemi, beyliğin Ege'deki deniz gücünün ve gazâ faaliyetlerinin zirve noktası olacaktı.",
  kaynak:"aydinogullari" },

{ kimlik:"m-008232","toprak":false,  taraflar:["aydin"], t:"1334-09-01", b:"Umur Bey'in Haçlı donanmasını İzmir önünde püskürtmesi", tur:"savas",
  onem:3, dunya:2, kapsam:"dis", etiket:["İzmir", "Haçlı donanması", "savunma", "konu-askeri"],
  yer_id:"İzmir",
  d:"İzmir'e saldıran bir Haçlı donanması Umur Bey tarafından geri püskürtüldü. Bu, İzmir'in Latin güçlerin hedefi hâline geldiği uzun mücadelenin ilk büyük çatışmalarından biriydi.",
  kaynak:"umur-bey" },

{ kimlik:"m-008238","toprak":true,  taraflar:["aydin"], t:"1335-01-01", b:"Umur Bey'in Mora seferi ve Alaşehir'in fethi", tur:"toprak-kazanc",
  onem:3, dunya:1, kapsam:"dis", etiket:["Mora", "Alaşehir", "Saruhanoğulları", "sefer", "konu-askeri"],
  
  d:"Umur Bey, Saruhanoğulları ile birlikte Yunanistan ve Mora'ya seferler düzenledi; aynı dönemde Alaşehir'i ele geçirdi. Bu seferler beyliğin hem Anadolu'daki hem Ege'nin karşı kıyısındaki etkisini genişletti.",
  kaynak:"aydinogullari", yer_id:"Alaşehir" },

{ kimlik:"m-008325","toprak":false,  odak_yer:["İzmir","Dimetoka"], taraflar:["aydin"], t:"1341-06-15", b:"Umur Bey'in Kantakuzenos'un başlıca destekçisi olması", tur:"ittifak",
  onem:3, dunya:2, kapsam:"dis", etiket:["Kantakuzenos", "Bizans", "iç savaş", "ittifak", "konu-diplomasi"],
  yer_id:"",
  d:"Bizans İmparatoru III. Andronikos'un ölümünün ardından başlayan Bizans iç savaşında Umur Bey, Kantakuzenos'un en önemli destekçilerinden biri olarak öne çıktı. Bu ittifak Umur Bey'i Ege'de belirleyici bir güç konumuna taşıdı.",
  kaynak:"aydinogullari", odak_kimlik:["aydin"], kapsam_genis:true },

{ kimlik:"m-008331","toprak":false,  odak_yer:["İzmir","Dimetoka"], taraflar:["aydin"], t:"1342-01-01", b:"Umur Bey'in 380 gemi ve 20.000 askerle Trakya seferi", tur:"ittifak",
  onem:4, dunya:2, kapsam:"dis", etiket:["Trakya", "Kantakuzenos", "donanma", "sefer", "konu-askeri", "konu-diplomasi"],
  yer_id:"",
  d:"Umur Bey, Kantakuzenos'a destek amacıyla 380 gemi ve yaklaşık 20.000 askerden oluşan büyük bir donanmayla Trakya'ya çıktı. Bu, Aydınoğulları donanmasının kaydedilen en büyük deniz aşırı seferlerinden biriydi.",
  kaynak:"umur-bey", odak_kimlik:["aydin"], kapsam_genis:true },

{ taraflar: ["aydin", "rodos-sovalyeleri"], kimlik:"m-008359","toprak":true,  t:"1344-10-28", b:"İzmir Liman Kalesi'nin Haçlılar tarafından alınması", tur:"toprak-kayip",
  onem:5, dunya:3, kapsam:"dis", etiket:["İzmir", "liman", "Haçlı seferi", "kayıp", "konu-askeri", "konu-ulastirma"],
  yer_id:"İzmir",
  d:"Papalık, Venedik, Kıbrıs ve Hospitalier şövalyelerinin kurduğu Haçlı donanması (Aziz Birliği donanması), yaklaşık iki buçuk yıllık kuşatma baskısının ardından İzmir'in liman kesimini (Aşağı Kale) ele geçirdi. Umur Bey buna karşı ölene kadar sürecek bir baskı ve kuşatma politikası izledi. 1348'de kaleyi geri almaya çalışırken öldü; liman kalesi 1402'ye dek Latinlerin elinde kaldı.",
  kaynak:"aydinogullari · Kenneth M. Setton, The Papacy and the Levant 1204-1571, c. I (American Philosophical Society, 1976)", ic_not_ikiz:"IKIZ-3112: kronoloji_rodos_sovalyeleri.js 1344-10-28 «İzmir Limanı Kalesi'nin Haçlı birliğince alınması» kaydı bu maddeyle aynı olaydı, buraya birleştirildi. Birleşen kaydın kaynağı: Kenneth M. Setton, The Papacy and the Levant 1204-1571, c. I (American Philosophical Society, 1976)" },

{ kimlik:"m-008368","toprak":false,  taraflar:["aydin"], t:"1345-01-17", b:"Umur Bey'in müttefik Türk donanmalarıyla Haçlı filosunu yenmesi", tur:"savas",
  onem:3, dunya:2, kapsam:"dis", etiket:["Haçlı donanması", "deniz savaşı", "ittifak", "konu-askeri", "konu-diplomasi"],
  yer_id:"İzmir",
  d:"Umur Bey, diğer Türkmen beylikleriyle birlikte oluşturduğu müttefik donanmayla Haçlı filosuna karşı önemli bir zafer kazandı. Ancak bu zafer İzmir Liman Kalesi'ni geri almaya yetmedi.",
  kaynak:"aydinogullari" },

{ kimlik:"m-008424","toprak":false,  taraflar:["aydin"], t:"1348-03-01", b:"Umur Bey'in İzmir Aşağı Kale kuşatmasında şehid düşmesi", tur:"hukumdar",
  onem:5, dunya:2, kapsam:"ic", etiket:["Umur Bey", "ölüm", "İzmir", "kuşatma", "konu-kisiler", "konu-hanedan"],
  yer_id:"İzmir",
  d:"Umur Bey, İzmir Aşağı Kale'yi geri almak için sürdürdüğü kuşatma sırasında bir okla vurularak şehid düştü (748/Mart 1348), otuz dokuz yaşındaydı. Naaşı Birgi'de babası Mehmed Bey'in türbesine defnedildi.",
  kaynak:"umur-bey" },

{ kimlik:"m-008434","toprak":false,  taraflar:["aydin"], t:"1348-08-18", b:"Hızır Bey'in Latinlerle ağır şartlı barış antlaşması", tur:"antlasma",
  onem:4, dunya:2, kapsam:"dis", etiket:["Hızır Bey", "antlaşma", "Latinler", "konu-diplomasi"],
  yer_id:"İzmir",
  d:"Umur Bey'in ölümünün ardından beyliğin başına geçen kardeşi Hızır Bey, Latin güçleriyle ağır şartlı bir barış antlaşması imzaladı. Bu antlaşma İzmir Liman Kalesi'nin fiilen Latinlerde kaldığını kabul ediyordu.",
  kaynak:"aydinogullari" },

{ kimlik:"m-008499","toprak":false,  taraflar:["aydin"], t:"1353-04-01", b:"Venedik ile ticaret antlaşmasının kesinleşmesi", tur:"antlasma",
  onem:3, dunya:1, kapsam:"dis", etiket:["Venedik", "ticaret", "antlaşma", "konu-diplomasi", "konu-ekonomi"],
  yer_id:"İzmir",
  d:"Hızır Bey döneminde Venedik ile görüşülen ticaret antlaşması nihai hâline kavuştu ve iki ay sonra Girit tarafından da onaylandı. Antlaşma, Aydınoğulları limanlarının İtalyan ticaret ağına daha sıkı bağlanmasını sağladı.",
  kaynak:"aydinogullari" },

{ kimlik:"m-008680","toprak":false,  taraflar:["aydin"], t:"1371-01-01", b:"İsa Bey'in Venedik antlaşmasını yenilemesi", tur:"antlasma",
  onem:2, dunya:1, kapsam:"dis", etiket:["İsa Bey", "Venedik", "ticaret", "konu-diplomasi", "konu-ekonomi"],
  yer_id:"Ayasuluk (Selçuk)",
  d:"İsa Bey, selefi Hızır Bey'in Venedik ile yaptığı ticaret antlaşmasını yeniledi. Bu, Ayasuluk limanının Venedik ve Ceneviz tüccarları için ticaret merkezi olma konumunu sürdürdü.",
  kaynak:"aydinogullari" },

{ kimlik:"m-008710","toprak":false,  taraflar:["aydin"], t:"1374-01-01", b:"İsa Bey Camii'nin Ayasuluk'ta inşası", tur:"mimari",
  onem:4, dunya:1, kapsam:"ic", etiket:["İsa Bey Camii","Ayasuluk","mimari","imar","konu-din","konu-imar"],
  yer_id:"Ayasuluk (Selçuk)",
  d:"İsa Bey, Ayasuluk'ta yüksek sanat değeriyle öne çıkan büyük camisini inşa ettirdi (776/1374-75). Yapı, Anadolu Türk mimarisinde Selçuklu-Beylikler dönemi geçiş sürecinin önemli örneklerinden biri sayılır.",
  kaynak:"ayasuluk" },

{ kimlik:"m-008716","toprak":false,  taraflar:["aydin"], t:"1375-01-01", b:"Hacı Paşa'nın Ayasuluk kadılığına ve saray hekimliğine tayini", tur:"bilim",
  onem:3, dunya:1, kapsam:"ic", etiket:["Hacı Paşa", "tıp", "kadı", "Ayasuluk", "konu-bilim", "konu-imar", "konu-hukuk"],
  yer_id:"Ayasuluk (Selçuk)",
  d:"Kahire'de Ekmeleddin el-Bâbertî'nin öğrencisi olarak yetişen Celâleddin Hızır (Hacı Paşa), Aydınoğlu İsa Bey'in daveti üzerine Anadolu'ya geldi. İsa Bey onu Ayasuluk kadılığına ve saray hekimliğine getirdi; 'Hacı Paşa' unvanının da beylik tarafından bir lütuf olarak verildiği düşünülür.", ic_not_d:"Kesin tayin tarihi TDV maddesinde belirtilmemiştir, tahmini bir tarih verilmiştir.",
  kaynak:"haci-pasa" },

{ kimlik:"m-008834","toprak":false,  taraflar:["aydin"], t:"1385-01-01", b:"Hacı Paşa'nın Şifâü'l-eskâm'ı kaleme alması", tur:"bilim",
  onem:3, dunya:2, kapsam:"ic", etiket:["Hacı Paşa", "Şifâü'l-eskâm", "tıp eseri", "konu-bilim"],
  yer_id:"Birgi",
  d:"Hacı Paşa, Ayasuluk ve Birgi medreselerinde müderrislik yaparken tıp alanındaki en önemli eseri Şifâü'l-eskâm'ı ve Anadolu'da yazılan ilk Türkçe tıp kitaplarından bazılarını kaleme aldı.", ic_not_d:"LAB-3112 d’den taşındı: Kesin yazım tarihi belirsiz olup dönem tahminidir.",
  kaynak:"haci-pasa" },

{ kimlik:"m-008900","toprak":false,  taraflar:["aydin"], t:"1389-06-15", b:"Aydınoğulları yardımcı kuvvetlerinin I. Kosova Savaşı'na katılması", tur:"ittifak",
  onem:2, dunya:4, kapsam:"dis", etiket:["Kosova", "Osmanlı", "yardımcı kuvvet", "konu-diplomasi"],
  yer_id:"",
  d:"Aydınoğulları'na bağlı yardımcı birlikler, I. Kosova Savaşı'nda Osmanlı ordusu safında yer aldı. Bu katılım, beyliğin Yıldırım Bayezid dönemine doğru giderek artan Osmanlı bağımlılığının bir işaretiydi.",
  kaynak:"aydinogullari", yer_kon:[42.63,21.12] },

{ taraflar: ["aydin", "osmanli"], kimlik:"m-008912","toprak":true,  t:"1390-01-01", b:"İsa Bey'in Yıldırım Bayezid'e tabi olması, ilk ilhak", tur:"vassal",
  onem:5, dunya:2, kapsam:"ic", etiket:["Bayezid", "tabiiyet", "ilhak", "İsa Bey", "konu-siyasi"],
  yer_id:"", odak_yer:["Birgi","Tire","Ayasuluk (Selçuk)"], kapsam_genis:true,
  d:"Yıldırım Bayezid'in Batı Anadolu beyliklerine yönelik seferi sonrasında İsa Bey Osmanlı tabiiyetini kabul etti; beylik toprakları fiilen Osmanlı idaresine geçti. İsa Bey'e yalnız Tire çevresinin idaresi bırakıldı.",
  kaynak:"aydinogullari" },

{ kimlik:"m-008919","toprak":true,  taraflar:["aydin"], t:"1390-06-01", b:"Tire'nin İsa Bey'e bırakılan idari merkez olması", tur:"idari",
  onem:3, dunya:1, kapsam:"ic", etiket:["Tire", "idari merkez", "İsa Bey", "konu-idari"],
  yer_id:"Tire",
  d:"Bayezid'e tabi olduktan sonra İsa Bey'e beyliğin eski topraklarından yalnızca Tire ve çevresinin yönetimi bırakıldı. Bu düzenleme, beyliğin siyasi varlığını sınırlı biçimde 1390 sonrasına taşıyan idari çerçeveyi oluşturdu.",
  kaynak:"aydinogullari" },

{ taraflar: ["aydin", "timurlu"], kimlik:"m-009108","toprak":true,  sonra:["m-009096"], sira_dayanak:"mantıksal (kaynaksız) — maddenin kendi metni: «Ankara Savaşı sonrası Timur'un toprakları iadesi, yeniden kuruluş»", t:"1402-07-28", b:"Ankara Savaşı sonrası Timur'un toprakları iadesi, yeniden kuruluş", tur:"kurulus",
  onem:5, dunya:1, kapsam:"ic", etiket:["Timur", "Ankara Savaşı", "yeniden kuruluş", "konu-siyasi"],
  yer_id:"", kapsam_genis:true,
  d:"Timur'un Ankara Savaşı'nda Yıldırım Bayezid'i yenilgiye uğratmasının ardından, Anadolu beylikleri arasında Aydınoğulları toprakları da eski hânedan mensuplarına iade edildi. Bu, beyliğin kısa süreli ikinci varlık döneminin başlangıcıdır.",
  kaynak:"aydinogullari" },

{ kimlik:"m-009130","toprak":false,  odak_yer:["Birgi","İzmir","Ayasuluk (Selçuk)"], taraflar:["aydin"], t:"1403-01-01", b:"Musa Bey'in ölümü, II. Umur'un cülûsu", tur:"hukumdar",
  onem:2, dunya:1, kapsam:"ic", etiket:["Musa Bey", "II. Umur", "cülus", "konu-kisiler", "konu-hanedan"],
  yer_id:"", odak_kimlik:["aydin"], kapsam_genis:true,
  d:"Timur sonrası dönemde beyliğin başında bulunan Musa Bey'in ölümü üzerine yerine II. Umur geçti. Bu dönem, Cüneyd Bey ve Kara Hasan'ın İzmir ile Ayasuluk'ta güç kazandığı çalkantılı bir geçiş sürecidir.",
  kaynak:"cuneyd-bey" },

{ kimlik:"m-009169", odak_yer:["Alaşehir","Sart","İzmir"], taraflar:["aydin"], t:"1405-01-01", b:"II. Umur'un ölümü, Cüneyd Bey'in tek başına hâkimiyeti", tur:"hukumdar",
  onem:4, dunya:1, kapsam:"ic", etiket:["Cüneyd Bey", "II. Umur", "hâkimiyet", "konu-kisiler", "konu-hanedan"],
  yer_id:"", odak_kimlik:["aydin"], kapsam_genis:true,
  d:"II. Umur'un ölümünün ardından Fâtih İbrâhim Bey'in oğlu Cüneyd Bey, Alaşehir, Salihli ve Nif gibi yerleri de ele geçirerek beylik topraklarının tek hâkimi konumuna geldi. Cüneyd Bey'in yönetimi, Osmanlı şehzadeleriyle kurduğu değişken ittifaklarla belirlenecekti.",
  kaynak:"cuneyd-bey" },

{ kimlik:"m-009281","toprak":true,  taraflar:["aydin"], t:"1414-03-23", kesinlik:"yil", ic_not_t:"1 Ocak → 23 Mart: hicrî 817 ile 1414’ün kesişiminin ilk günü, m-009302 ve haritayla aynı (yıl düzeyi) · DUZELT-MACAR-3112", b:"Çelebi Mehmed'in İzmir'i alması, Cüneyd Bey'in Niğbolu'ya sürgünü", tur:"toprak-kayip",
  onem:4, dunya:2, kapsam:"ic", etiket:["Çelebi Mehmed", "İzmir", "sürgün", "Niğbolu", "konu-askeri", "konu-demografi"],
  yer_id:"İzmir",
  d:"Osmanlı tahtını yeniden birleştiren I. Mehmed (Çelebi Mehmed), Cüneyd Bey üzerindeki baskısını artırarak İzmir'i ele geçirdi. Cüneyd Bey, Niğbolu sancakbeyliğine atanarak Anadolu'dan uzaklaştırıldı (817/1414-15).",
  kaynak:"cuneyd-bey" },

{ kimlik:"m-009336","toprak":false,  odak_yer:["İzmir","Selanik","İstanbul"], taraflar:["aydin"], t:"1419-01-01", b:"Cüneyd Bey'in Düzmece Mustafa isyanına katılması", tur:"isyan",
  onem:3, dunya:2, kapsam:"ic", etiket:["Düzmece Mustafa", "isyan", "Selanik", "konu-isyan"],
  yer_id:"", kapsam_genis:true,
  d:"Cüneyd Bey, Osmanlı tahtına iddia eden Düzmece Mustafa'nın isyanına destek verdi; isyan bastırılınca Selanik'e kaçtı. Ardından yakalanarak İstanbul'da bir manastıra hapsedildi.",
  kaynak:"cuneyd-bey" },

{ kimlik:"m-009385","toprak":true,  odak_yer:["İzmir","Ayasuluk (Selçuk)","Birgi"], taraflar:["aydin"], t:"1422-01-01", b:"Cüneyd Bey'in II. Murad'a destek sözüyle beyliği yeniden ele geçirmesi", tur:"toprak-kazanc",
  onem:3, dunya:1, kapsam:"ic", etiket:["Cüneyd Bey", "II. Murad", "yeniden kuruluş", "konu-askeri"],
  yer_id:"", odak_kimlik:["aydin"], kapsam_genis:true,
  d:"I. Mehmed'in ölümünün ardından yeniden Düzmece Mustafa'ya destek veren, ancak sonrasında II. Murad'a bağlılık sözü karşılığında serbest bırakılan Cüneyd Bey, eski Aydınoğulları topraklarını yeniden ele geçirdi. Bu, beyliğin son ve en kısa ömürlü canlanma dönemidir.",
  kaynak:"cuneyd-bey" },

{ kimlik:"m-009405","toprak":false,  taraflar:["aydin"], t:"1424-01-01", b:"Hacı Paşa'nın Birgi'de vefatı", tur:"sosyal",
  onem:2, dunya:1, kapsam:"ic", etiket:["Hacı Paşa", "vefat", "Birgi", "konu-kisiler", "konu-sosyal"],
  yer_id:"Birgi",
  d:"Anadolu'da yazılan ilk Türkçe tıp kitaplarının müellifi Hacı Paşa, uzun yıllar bağlı kaldığı Birgi'de vefat etti (827/1424). Mezarı üzerine 1935'te bir mermer anıt dikildi.",
  kaynak:"haci-pasa" },

{ kimlik:"m-009420","toprak":true,  odak_yer:["Aydın","Kuşadası"], taraflar:["aydin"], t:"1426-01-01", kesinlik:"yil", ic_not_t:"1425-06-01 → 1426-01-01: 829 (13 Kasım 1425-1 Kasım 1426) ile TDV cuneyd-bey’in 1426’sının kesişimi, m-009423 ile aynı gün (yıl düzeyi). 1 Haziran 1425 İzmir ve çevresinin alınışıdır (m-009419) · DUZELT-MACAR-3112", b:"Cüneyd Bey'in yakalanıp idam edilmesi, kesin Osmanlı ilhakı", tur:"son",
  onem:5, dunya:3, kapsam:"ic", etiket:["Cüneyd Bey", "idam", "ilhak", "II. Murad", "konu-siyasi", "konu-kisiler"],
  yer_id:"", kapsam_genis:true,
  d:"Cüneyd Bey, Akhisar yakınında uğradığı askerî yenilgi, Ceneviz donanmasının deniz ablukası ve beklediği Karamanoğlu desteğinin gelmemesi üzerine İpsili'de teslim oldu. II. Murad onu yakalatıp bütün ailesiyle birlikte idam ettirdi (829/1425-26); Aydınoğulları toprakları kesin olarak Osmanlı Devleti'ne katıldı.", ic_not_d:"TDV maddesi kesin ayı/günü vermediği için yıl aralığı (1425-26) not düşülmüştür.",
  ic_not:"M. Adak, «İzmiroğlu Cüneyd Bey», Tarih Araştırmaları Dergisi 41/71 (2022), s. 259 (okundu 30.12.2026): Cüneyd 1425’te yenilip İpsili’ye çekildi, teslimi 1425-26 · Doukas, bölüm 28 (Bonn 1834, s. 192-196; okundu 30.12.2026): Halil Bey, Cüneyd’in oğlunu yendikten sonra Nif’e ve Ayasuluk’a girdi ve bölge kendisine verildi; Cüneyd İpsili’de sonra kuşatıldı · DUZELT-MACAR-3112", kaynak:"cuneyd-bey" },


// ═══════════════════ KİLİKYA ERMENİ KRALLIĞI (1199-1375) ═══════════════════

{ taraflar: ["kilikya-ermeni"], kimlik:"m-006304","toprak":true,  t:"1199-01-06", b:"Levon (I/II), Tarsus'ta taç giyip ilk kral oldu", tur:"kurulus",
  onem:5, dunya:2, kapsam:"ic", etiket:["kurulus", "taç", "Levon", "konu-siyasi", "konu-hanedan"],
  yer_id:"Tarsus",
  d:"Levon, Tarsus Katedrali'nde Kutsal Roma İmparatoru VI. Heinrich'in gönderdiği tacı giyerek Kilikya Ermeni Krallığı'nın ilk kralı oldu; papalık temsilcisi tarafından da kutsandı. Böylece bölgedeki Ermeni beyliği resmen bir krallığa dönüştü (Bournoutian 2006, s.32).",
  kaynak:"Bournoutian, A Concise History of the Armenian People (2006)" },

{ kimlik:"m-006335","toprak":false,  taraflar:["kilikya-ermeni"], t:"1201-01-01", b:"Cenevizlilerle ticaret antlaşması, ayrıcalıklar Venedik'e de genişletildi", tur:"ekonomi",
  onem:3, dunya:2, kapsam:"dis", etiket:["Ceneviz", "Venedik", "ticaret", "konu-ekonomi"],
  yer_id:"",
  d:"Kral I. Levon, Ceneviz Cumhuriyeti'ne ithalat-ihracat vergilerinden muafiyet ve Sis başta olmak üzere şehirlerde ticarethane açma izni tanıdı; kısa süre sonra aynı ayrıcalıklar Venedik'e de genişletildi. Bu antlaşmalar Kilikya'yı Akdeniz ticaret ağına bağladı.",
  kaynak:"Bournoutian, A Concise History of the Armenian People (2006); ikincil özetten derlendi (AGBU 'Merchants from Ararat')", yer_kon:[37.4522,35.8283] },

{ kimlik:"m-006645","toprak":false,  odak_yer:["Sis (Kozan)"], taraflar:["kilikya-ermeni"], t:"1219-01-01", b:"I. Levon öldü, Zabel'in tahtı büyük bir veraset krizine yol açtı", tur:"hukumdar",
  onem:3, dunya:2, kapsam:"ic", etiket:["veraset", "kriz", "Zabel", "konu-siyasi", "konu-kisiler", "konu-hanedan"],
  yer_id:"", kapsam_genis:true,
  d:"Kral I. Levon öldü, tahta kızı Zabel (İsabella) geçti; naiplik ve Zabel'in kiminle evleneceği meselesi büyükler arasında yıllarca süren bir taht kavgasına (Raymond-Roupen krizi) yol açtı. Kriz 1226'da Hetum'un naib/koca olarak öne çıkmasına dek sürdü.",
  kaynak:"Ghazarian, The Armenian Kingdom in Cilicia During the Crusades (2000); ikincil özetten derlendi" },

{ kimlik:"m-006758","toprak":false,  odak_yer:["Sis (Kozan)"], taraflar:["kilikya-ermeni"], t:"1226-01-01", b:"Hetum I kral oldu, Hetumid hanedanı başladı", tur:"hukumdar",
  onem:4, dunya:2, kapsam:"ic", etiket:["Hetum I", "hanedan", "taç", "konu-hanedan"],
  yer_id:"",
  d:"Zabel'le evlenen Baron Hetum kral unvanını aldı; Rubenid hanedanı sona erip Hetumid hanedanı kuruldu. Hetum I'in 44 yıllık saltanatı krallığın Moğol ittifakı politikasının temelini attı.",
  kaynak:"Der Nersessian, The Kingdom of Cilician Armenia (A History of the Crusades, ed. Setton); ikincil özetten derlendi", kapsam_genis:true },

{ kimlik:"m-006763","toprak":false,  odak_yer:["Sis (Kozan)","Tarsus"], taraflar:["kilikya-ermeni"], t:"1226-06-01", b:"Sis ve Tarsus darphaneleri gümüş dram sikkelerini bastı", tur:"ekonomi",
  onem:2, dunya:1, kapsam:"ic", etiket:["gümüş", "dram", "darphane", "konu-ekonomi"],
  yer_id:"",
  d:"Sis ve Tarsus'taki kraliyet darphaneleri, krallığın simgesi hâline gelen gümüş 'dram' (tram) sikkelerini bastı; Doğu-Batı ticaretinden gelen zenginlik dönemin zengin ikonografili sikkelerine yansıdı. II. Levon döneminde ekonomik sıkıntı sikkelerin küçülüp hafiflemesine yol açtı.",
  kaynak:"Bedoukian, Coinage of Cilician Armenia (American Numismatic Society, 1962); ikincil özetten derlendi", kapsam_genis:true },

{ kimlik:"m-007041", odak_yer:["Sis (Kozan)","Kayseri"], taraflar:["kilikya-ermeni"], t:"1243-01-01", b:"Moğol kumandanı Baycu ile ön anlaşma", tur:"ittifak",
  onem:2, dunya:2, kapsam:"dis", etiket:["Moğol", "Baycu", "ittifak", "konu-diplomasi"],
  yer_id:"", kapsam_genis:true,
  d:"Anadolu'ya ilerleyen Moğol ordusu kumandanı Baycu Noyan ile Hetum I arasında ön bir anlaşma yapıldı; bu, krallığın Memlükler yerine Moğollarla ittifak stratejisinin ilk adımıydı.",
  kaynak:"Stewart, The Armenian Kingdom and the Mamluks (2001); ikincil özetten derlendi" },

{ taraflar: ["kilikya-ermeni", "mogol-imparatorlugu"], kimlik:"m-007098","toprak":false,  t:"1247-01-01", b:"Kral Hetum I, Karakurum'a elçi gönderip Moğollarla ilk temas kurdu", tur:"ittifak",
  onem:3, dunya:2, kapsam:"dis", etiket:["Moğol", "ittifak", "Sempat", "konu-diplomasi"],
  
  d:"Kral Hetum I, kardeşi Sparapet Sempat'ı Karakurum'a gönderip Möngke Han'ın kardeşiyle Memlüklere karşı bir ittifak zemini aradı — krallığın sonraki on yıllarına damgasını vuracak Moğol ittifakı siyasetinin ilk adımıydı. Hetum'un 1254'teki bizzat ziyareti bu temasın devamıdır (Bournoutian 2006, s.45).",
  kaynak:"Bournoutian, A Concise History of the Armenian People (2006)", yer_id:"Karakurum" },

{ kimlik:"m-007171","toprak":false,  odak_yer:["Silifke"], taraflar:["kilikya-ermeni"], t:"1251-01-01", b:"Korikos deniz kalesi Hetum I döneminde genişletildi", tur:"mimari",
  onem:2, dunya:1, kapsam:"ic", etiket:["Korikos","kale","tahkimat","imar","konu-askeri","konu-imar"],
  yer_id:"", kapsam_genis:true,
  d:"Doğu Akdeniz kıyısındaki stratejik Korikos deniz kalesi, daha önce I. Levon (1206) tarafından onarılmış, ardından Hetum I (1251) döneminde genişletilerek Kilikya'nın en güçlü kıyı tahkimatlarından birine dönüştürüldü; kayaya bitişik ada üzerindeki kale, kıyı kalesiyle birlikte krallığın deniz savunmasının omurgasını oluşturdu.",
  kaynak:"Robert W. Edwards, The Fortifications of Armenian Cilicia (Dumbarton Oaks Studies XXIII, 1987); ikincil özetten derlendi (armenianarchitecture.org), doğrudan tarama yapılamadı" },

{ kimlik:"m-007214","toprak":false,  taraflar:["kilikya-ermeni"], t:"1254-09-13", b:"Hetum I bizzat Karakurum'da Möngke Han'ın huzurunda", tur:"ittifak",
  onem:4, dunya:2, kapsam:"dis", etiket:["Moğol", "Karakurum", "Möngke Han", "konu-diplomasi"],
  
  d:"Hetum I bizzat Orta Asya'yı geçerek Moğol başkenti Karakurum'a ulaştı ve 13 Eylül 1254'te Möngke Han'ın huzuruna çıktı; ittifakı bizzat yeniledi, Ermeni kilisesi ve halkı için ayrıcalıklar içeren fermanlar aldı. Yolculuk maiyetindeki tarihçi Kirakos Gandzaketsi tarafından kayda geçirildi.",
  kaynak:"Bournoutian (2006); Ghazarian (2000); ikincil özetten derlendi", yer_id:"Karakurum" },

{ kimlik:"m-007240","toprak":false,  odak_yer:["Birecik"], taraflar:["kilikya-ermeni"], t:"1256-01-01", b:"Toros Roslin'in ilk imzalı minyatürlü İncil'i", tur:"kultur",
  onem:3, dunya:2, kapsam:"ic", etiket:["minyatür", "Toros Roslin", "Hromkla", "konu-sanat", "konu-kultur"],
  yer_id:"", kapsam_genis:true,
  d:"Kilikya Ermeni minyatür okulunun en büyük ustası Toros Roslin, patrikhane atölyesinin bulunduğu Hromkla'da imzasını taşıyan ilk İncil nüshasını tamamladı (1256); Bizans ve Haçlı sanatını sentezleyen üslubuyla 1267-68'e dek yedi eser üretti.",
  kaynak:"Der Nersessian, Miniature Painting in the Armenian Kingdom of Cilicia (Dumbarton Oaks, 1993); ikincil özetten derlendi, doğrudan tarama yapılamadı" },

{ taraflar: ["memluk", "kilikya-ermeni"], kimlik:"m-007335","toprak":false,  t:"1260-01-01", b:"Ayn Câlût sonrası Memlük akınları başladı", tur:"toprak-kayip",
  onem:3, dunya:2, kapsam:"dis", etiket:["Memlük", "Ayn Calut", "akin", "konu-askeri"],
  yer_id:"",
  d:"İlhanlı Moğolları'nın Ayn Câlût'ta Memlüklere yenilip Suriye'den çekilmesinin ardından, artık Moğol koruması zayıflayan Kilikya Ermeni Krallığı Memlük akınlarının doğrudan hedefi hâline geldi; bu baskı 1266'daki Mari Bozgunu'nda doruğa çıkacaktı.",
  kaynak:"Bournoutian, A Concise History of the Armenian People (2006)", kapsam_genis:true },

{ kimlik:"m-007346","toprak":false,  odak_yer:["Sis (Kozan)","Antakya"], taraflar:["kilikya-ermeni"], t:"1260-06-01", b:"Sparapet Sempat, Antakya hukuk kodeksini Ermeniceye çevirdi", tur:"idari",
  onem:3, dunya:2, kapsam:"ic", etiket:["hukuk", "Sempat", "Assizes", "konu-idari", "konu-hukuk"],
  yer_id:"",
  d:"Baş komutan (sparapet) Sempat, Eski Fransızca yazılmış Antakya Prensliği hukuk kodeksi Assises d'Antioche'u Orta Ermeniceye çevirdi — orijinali kaybolan kodeksin günümüze ulaşan tek nüshasıdır. Sempat ayrıca Mhitar Goş'un kodeksine dayanan kendi Datastanagirk' (Yargı Kitabı) hukuk metnini kaleme aldı; reform, tüccarlar için tutarlı vergilendirme ve hukukî koruma getirdi.",
  kaynak:"Sophene Books akademik dizi özeti (Assizes of Antioch çevirisi üzerine); kesin çeviri tarihi belirsiz, Sempat'ın sparapetlik dönemine (ö.1276) dayanır, ikincil özetten derlendi", kapsam_genis:true },

{ kimlik:"m-007454","toprak":false,  odak_yer:["Misis (Yakapınar)","Adana","Tarsus","Yumurtalık"], taraflar:["kilikya-ermeni"], t:"1266-08-24", b:"Mari Bozgunu — Memlük akını Kilikya'yı yakıp yıktı", tur:"savas",
  onem:5, dunya:2, kapsam:"dis", etiket:["Memlük", "Baybars", "Mari", "bozgun", "konu-askeri"],
  yer_id:"",
  d:"Hetum I Moğol yardımı istemek için İlhanlı sarayındayken, Sultan Baybars'ın kumandanları El-Mansur Ali ve Kalavun Kilikya'ya girdi; oğulları Leon ve Toros'un savunması Mari mevkiinde bozguna uğradı. Memlükler ardından Mamistra, Adana, Tarsus ve Ayas'ı 20 gün yağmaladı, yaklaşık 40.000 Ermeni esir alındı.",
  kaynak:"Stewart (2001); Ghazarian (2000); ikincil özetten derlendi", kapsam_genis:true },

{ kimlik:"m-007498","toprak":false,  odak_yer:["Sis (Kozan)"], taraflar:["kilikya-ermeni"], t:"1270-10-28", b:"Hetum I öldü, III. Levon tahta çıktı", tur:"hukumdar",
  onem:3, dunya:1, kapsam:"ic", etiket:["veraset", "Levon III", "konu-kisiler", "konu-hanedan"],
  yer_id:"",
  d:"Hetum I, tahtı oğlu III. Levon'a bıraktıktan kısa süre sonra öldü.",
  kaynak:"Der Nersessian (Setton ed.); ikincil özetten derlendi", kapsam_genis:true },

{ kimlik:"m-007751","toprak":false,  odak_yer:["Sis (Kozan)"], taraflar:["kilikya-ermeni"], t:"1289-01-01", b:"III. Levon zehirlendi, II. Hetum tahta geçti", tur:"hukumdar",
  onem:3, dunya:1, kapsam:"ic", etiket:["veraset", "zehirlenme", "konu-hanedan"],
  yer_id:"",
  d:"Kral III. Levon arsenikle zehirlenerek öldü; yerine oğlu II. Hetum geçti. II. Hetum'un saltanatı, tahttan üç kez çekilip üç kez geri dönmesiyle krallığın en istikrarsız dönemine sahne oldu.",
  kaynak:"Bournoutian (2006); ikincil özetten derlendi", odak_kimlik:["kilikya-ermeni"], kapsam_genis:true },

{ kimlik:"m-007794","toprak":false,  odak_yer:["Misis (Yakapınar)","Sis (Kozan)"], taraflar:["kilikya-ermeni"], t:"1293-04-01", b:"II. Hetum tahttan çekildi, Fransisken keşiş oldu", tur:"idari",
  onem:2, dunya:1, kapsam:"ic", etiket:["Fransisken", "feragat", "Toros III", "konu-idari"],
  yer_id:"", odak_kimlik:["kilikya-ermeni"], kapsam_genis:true,
  d:"II. Hetum tahtı kardeşi III. Toros'a bırakıp Mamistra'da Fransisken tarikatına katıldı; ancak fiilî nüfuzunu 'Büyük Baron' sıfatıyla korudu.",
  kaynak:"Bournoutian (2006); ikincil özetten derlendi" },

{ kimlik:"m-007824","toprak":false,  odak_yer:["Sis (Kozan)"], taraflar:["kilikya-ermeni"], t:"1296-01-01", b:"Sempat, kardeşlerini alaşağı etti: Toros boğduruldu, Hetum kör edildi", tur:"isyan",
  onem:4, dunya:1, kapsam:"ic", etiket:["Sempat","iç çatışma","kör etme","taht-kavgasi","konu-isyan","konu-hanedan"],
  yer_id:"",
  d:"Taht kavgasında kardeş Sempat, III. Toros'u boğdurttu ve II. Hetum'u dağlayarak kısmen kör ettirdi, tahtı ele geçirdi; üç yıl sonra bir başka kardeş III. Konstantin tarafından devrildi.",
  kaynak:"Bournoutian (2006); ikincil özetten (soy kütüğü kaynaklarıyla çapraz kontrol)", odak_kimlik:["kilikya-ermeni"], kapsam_genis:true },

{ kimlik:"m-007857","toprak":false,  taraflar:["kilikya-ermeni"], t:"1299-01-01", b:"II. Hetum yeniden tahtta, Gazan Han'ın Suriye seferine katıldı", tur:"ittifak",
  onem:3, dunya:2, kapsam:"dis", etiket:["Gazan Han", "Moğol", "sefer", "konu-askeri", "konu-diplomasi"],
  
  d:"Kısmen iyileşen II. Hetum tahta üçüncü kez döndü ve İlhanlı hükümdarı Gazan Han'ın Suriye seferine katıldı; ortak kuvvetler Vadi el-Hazandar'da (Humus yakını) Memlükleri yendi.",
  kaynak:"Stewart (2001); ikincil özetten derlendi", yer_id:"Humus" },

{ kimlik:"m-007955","toprak":false,  taraflar:["kilikya-ermeni"], t:"1307-01-01", b:"Sis Konsili: Ermeni Kilisesi Roma ile birliği kabul etti", tur:"kultur",
  onem:4, dunya:2, kapsam:"ic", etiket:["Sis Konsili", "Katoliklik", "birlik", "konu-din", "konu-kultur"],
  yer_id:"",
  d:"Papa V. Clement'in Batı'dan askerî yardım karşılığında dayattığı baskıyla, Kral II. Levon (IV), babası eski kral II. Hetum ve yeni seçilen Katolikos III. Kostantin önderliğinde toplanan konsil, Katolik doktrinini ve Roma'nın üstünlüğünü kabul etti.",
  kaynak:"Council of Sis literatürü, ikincil akademik özetten derlendi (doğrudan birincil tarama yapılamadı); Bournoutian (2006)", yer_kon:[37.4522,35.8283] },

{ kimlik:"m-007959","toprak":false,  taraflar:["kilikya-ermeni"], t:"1307-11-17", b:"II. Hetum ve kral II. Levon, Moğol kumandanı Bilarga tarafından öldürüldü", tur:"isyan",
  onem:5, dunya:2, kapsam:"dis", etiket:["suikast","Bilarga","Moğol","darbe-siyasi","konu-kisiler","konu-isyan","konu-darbe"],
  yer_id:"",
  d:"Kilikya'daki Moğol garnizon kumandanı, Müslüman Bilarga, başkent Sis'te cami inşa etme niyetini duyurunca II. Hetum İlhanlı hükümdarı Olcaytu'ya şikâyet etti; öfkelenen Bilarga eski kral II. Hetum'u ve genç kral II. Levon'u Anazarva yakınındaki otağına çağırıp maiyetleriyle katletti. Olcaytu, Bilarga'yı bu cinayet yüzünden idam ettirdi.",
  kaynak:"Stewart, The Armenian Kingdom and the Mamluks (2001); ikincil özetten derlendi, doğrudan doğrulama önerilir", yer_kon:[37.2667,35.9167] },

{ kimlik:"m-007966","toprak":false,  odak_yer:["Adana"], taraflar:["kilikya-ermeni"], t:"1308-01-01", b:"Adana Konsili: 1307 kilise birliği reddedildi", tur:"kultur",
  onem:3, dunya:1, kapsam:"ic", etiket:["Adana Konsili", "tepki", "konu-din", "konu-kultur"],
  yer_id:"", odak_kimlik:["kilikya-ermeni"], kapsam_genis:true,
  d:"Büyük Ermenistan'daki ruhban sınıfının ve halkın güçlü tepkisi üzerine toplanan Adana Konsili, Sis Konsili'nin (1307) kararlarını reddetti; 1309'daki altıncı Sis Konsili bu reddi resmîleştirdi.",
  kaynak:"Council of Sis literatürü, ikincil akademik özetten derlendi" },

{ kimlik:"m-007969","toprak":false,  odak_yer:["Sis (Kozan)"], taraflar:["kilikya-ermeni"], t:"1308-06-01", b:"Oşin, Bilarga'yı yenip tahta çıktı", tur:"hukumdar",
  onem:3, dunya:1, kapsam:"ic", etiket:["Oşin", "taht", "Bilarga", "konu-hanedan"],
  yer_id:"",
  d:"Kral II. Hetum ve II. Levon'un katlinden sonra Oşin, Bilarga'nın kuvvetlerini yenerek Kilikya'dan sürdü ve İlhanlı hükümdarı Olcaytu'nun desteğiyle taç giydi.",
  kaynak:"Stewart (2001); ikincil özetten derlendi", odak_kimlik:["kilikya-ermeni"], kapsam_genis:true },

{ kimlik:"m-008086","toprak":false,  odak_yer:["Sis (Kozan)"], taraflar:["kilikya-ermeni"], t:"1320-07-20", b:"Oşin öldü, IV. Levon tahta geçti", tur:"hukumdar",
  onem:2, dunya:1, kapsam:"ic", etiket:["veraset","konu-kisiler","konu-hanedan"],
  yer_id:"",
  d:"Kral Oşin 37 yaşında öldü; oğlu IV. Levon (bazı kaynaklarda V. Levon) tahta geçti — Hetumid hanedanının son kralı olacaktı.",
  kaynak:"Bournoutian (2006); ikincil özetten derlendi", odak_kimlik:["kilikya-ermeni"], kapsam_genis:true },

{ kimlik:"m-008095","toprak":true,  taraflar:["kilikya-ermeni"], t:"1322-01-01", b:"Memlükler Malatya'yı ele geçirdi", tur:"toprak-kayip",
  onem:2, dunya:2, kapsam:"dis", etiket:["Malatya", "Memlük", "İlhanlı", "konu-askeri"],
  yer_id:"Eski Malatya (Battalgazi)",
  d:"Memlük Suriye valisi Tengiz'in kumandasındaki kuvvetler, İlhanlı müttefiki bölgesindeki Malatya'yı ele geçirip ilhak etti; bu, Kilikya'nın Moğol ittifakının artık sınırları koruyamadığının işaretiydi.",
  kaynak:"Bournoutian (2006); ikincil özetten derlendi" },

{ kimlik:"m-008123","toprak":false,  odak_yer:["Yumurtalık"], taraflar:["kilikya-ermeni"], t:"1325-01-01", b:"Ayas limanı yeniden inşa edildi", tur:"ekonomi",
  onem:3, dunya:1, kapsam:"ic", etiket:["Ayas","liman","ticaret","imar","islahat","konu-ekonomi","konu-imar","konu-islahat","konu-ulastirma"],
  yer_id:"", odak_kimlik:["kilikya-ermeni"], kapsam_genis:true,
  d:"Önceki Memlük akınlarında tahrip olan Ayas limanı krallık tarafından yeniden inşa edildi ve Memlük Sultanlığı tarafından ticaret limanı olarak tanındı; İtalyan tüccarlar (özellikle Cenevizliler) faaliyetlerine devam etti.",
  kaynak:"\"The Armenian Kingdom of Cilicia and the Mamluk Sultanate\", Orient dergisi (jstage.jst.go.jp) — hakemli akademik makale" },

// m-008261 (Ayas 1337) -> kronoloji_sinir_iberya3012.js (30.12.2026)

{ kimlik:"m-008326","toprak":false,  taraflar:["kilikya-ermeni"], t:"1341-08-28", b:"IV. Levon kendi baronları tarafından öldürüldü", tur:"isyan",
  onem:5, dunya:1, kapsam:"ic", etiket:["suikast","baronlar","Hetumid sonu","darbe-siyasi","konu-kisiler","konu-isyan","konu-darbe"],
  yer_id:"",
  d:"Batı yanlısı politikaları ve Katolik Kilisesi ile uzlaşma çabaları yerli baronları kızdıran IV. Levon, 1337'deki yeni Memlük saldırısı sırasında Sis kalesine sığınmışken kendi baronları tarafından öldürüldü — Hetumid hanedanının son kralıydı.",
  kaynak:"Bournoutian (2006); ikincil özetten derlendi", yer_kon:[37.4522,35.8283] },

{ kimlik:"m-008332","toprak":false,  odak_yer:["Sis (Kozan)"], taraflar:["kilikya-ermeni"], t:"1342-01-01", b:"Guy de Lusignan, II. Konstantin adıyla taç giydi", tur:"hukumdar",
  onem:4, dunya:2, kapsam:"ic", etiket:["Lusignan", "hanedan değişimi", "taç", "konu-hanedan"],
  yer_id:"",
  d:"IV. Levon'un vârissiz ölümü üzerine, Kıbrıs Lusignan hanedanından anne tarafından akraba Guy de Lusignan tahta davet edildi ve II. Konstantin adıyla taç giydi; Hetumid hanedanı yerini Lusignanlara bıraktı.",
  kaynak:"Bournoutian (2006); ikincil özetten derlendi", odak_kimlik:["kilikya-ermeni"], kapsam_genis:true },

{ kimlik:"m-008357","toprak":false,  odak_yer:["Sis (Kozan)"], taraflar:["kilikya-ermeni"], t:"1344-04-17", b:"II. Konstantin bir ayaklanmada öldürüldü", tur:"isyan",
  onem:3, dunya:1, kapsam:"ic", etiket:["isyan","Lusignan","darbe-siyasi","konu-kisiler","konu-isyan","konu-darbe"],
  yer_id:"",
  d:"Yerli baronların yabancı (Latin) hanedana duyduğu güvensizlik yeniden patladı; II. Konstantin bir isyanda öldürüldü, yerine uzak akraba III. Konstantin geçti.",
  kaynak:"Bournoutian (2006); ikincil özetten derlendi", odak_kimlik:["kilikya-ermeni"], kapsam_genis:true },


{ taraflar: ["kibris-krallik"], kimlik:"m-008720","toprak":false,  t:"1375-06-01", b:"Kilikya Ermenilerinin Kıbrıs'a göçü", tur:"sosyal",
  onem:3, dunya:1, kapsam:"dis", etiket:["göç", "Kıbrıs", "diaspora", "konu-sosyal", "konu-demografi"],
  yer_id:"", kapsam_genis:true,
  d:"Sis'in düşüşünün ardından soylular, din adamları ve halktan pek çok Ermeni, akraba Lusignan hanedanının yönettiği Kıbrıs Krallığı'na sığındı; ada üzerinde kalıcı bir Ermeni cemaati oluştu ve krallığın kültürel mirası (el yazmaları, zanaatlar) oraya taşındı.",
  kaynak:"Bournoutian (2006); genel Kıbrıs-Ermeni tarihi literatürü — kesin rakamlar doğrulanamadı, ikincil özetten derlendi" },

{ taraflar: ["memluk"], kimlik:"m-008806","toprak":false, yer_id:"Kahire",  t:"1382-10-01", b:"VI. Levon Kahire esaretinden fidyeyle kurtuldu", tur:"sosyal",
  onem:3, dunya:2, kapsam:"dis", etiket:["esaret", "fidye", "Kastilya", "konu-kisiler", "konu-sosyal"],
  kapsam_genis:true,
  d:"Krallığın son kralı VI. Levon, Sis'in düşüşünden sonra ailesiyle Kahire'de yedi yıl esir tutuldu; Kastilya Kralı I. Juan'ın ödediği fidyeyle 1382'de serbest bırakıldı ve Fransa'ya sığınarak ömrünün geri kalanını Avrupa saraylarında Haçlı seferi çağrısı yaparak geçirdi; 1393'te Paris'te öldü, Saint-Denis yakınındaki Célestins kilisesine gömüldü.",
  kaynak:"Bournoutian (2006); genel Lusignan hanedanı literatürü — ikincil özetten derlendi, doğrudan doğrulama önerilir" },


];
