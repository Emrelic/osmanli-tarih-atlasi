// =====================================================================
// ARABİSTAN — DEVLET KRONOLOJİSİ (1. tur, 22 Ağustos 2026)
// Oturum: ARABISTAN KRONOLOJI (eski ad: SONNET HAZIR KITA 74) · koordinatör: OSMANGAZI
// =====================================================================
// ⚠️ HENÜZ CANLI DEĞİL. `index.html`e ve `arac/girdi.py`ye bağlanmadı;
//    koordinatör bağlar. Bu dosya `devletler.js`e DOKUNMAZ.
//
// ── GÖREV (M-1051) — ÜÇ KÜNYE, ÖLÇÜLEN GİBİ ─────────────────────────
// Koordinatörün verdiği dizin/ömür sayıları `data/devletler.js`teki
// gömülü `kronoloji:` dizileriyle BİREBİR doğrulandı:
//   umman       dizin 6 · ömür 299 yıl  (1624-1923)  ✓ doğrulandı
//   benihalid   dizin 7 · ömür 160 yıl  (1670-1830)  ✓ doğrulandı
//   yemen-zeydi dizin 5 · ömür 1026 yıl (897-1923)   ✓ doğrulandı
//
// ── ARANAN ÜÇ KÜNYE — BULGULAR ────────────────────────────────────────
//   "sud"           YOK — ama Suûdî hattı zaten AYRI üç künyeye bölünmüş:
//                   suud-birinci (1744-1818) · suud-ikinci (1824-1891) ·
//                   suud-ucuncu (1902-1923). Eksik değil, bölünmüş.
//   "serif-mekke"   YOK, ve bu GERÇEK BİR BOŞLUK OLABİLİR — aşağı bak.
//   "hicaz"         yalnız `hicaz-kralligi` var (1916-1923, Şerif Hüseyin
//                   sonrası). 1517-1916 arası (399 yıl) için ayrı künye YOK.
//
// 🔴 BULGU — KOORDİNATÖRE BİLDİRİLECEK (bu dosyada İŞLENMEDİ, çünkü
// `devletler.js` benim dosyam değil): TDV `hicaz` ve `mekke` maddeleri
// AÇIKÇA anlatıyor ki 1517-1916 arası Mekke, kendi şerif ailesince
// (Şerîf Berekât · Mes'ûd · Sürûr · Gālib · Hüseyin...) Osmanlı
// bağlılığı altında YARI ÖZERK yönetildi — vezir rütbeli, imparatorluk
// fermanıyla atanan, kendi siyasi sürekliliği olan bir kurum. Bugün
// haritada bu 399 yıl muhtemelen doğrudan "osmanli" ya da "hicaz-kralligi"
// öncesi boşluk olarak görünüyor olabilir (ÖLÇMEDİM — bu benim dosyam
// değil). Yeni künye açmak koordinatörün kararı; ben yalnız ARADIM ve
// BULDUM, `devletler.js`e DOKUNMADIM.
//
// ── KAYNAK DOĞRULAMASI — HTTP kodu + gövde okundu ─────────────────────
//   🟢 CANLI, gövde okundu: uman · lahsa · yemen · yarubiler ·
//      said-b-sultan · hicaz · mekke · vehhabilik · necid ·
//      abdulaziz-b-suud · serif-huseyin · suudiler · zeydiyye
//   🔴 ÖLÜ (302): halid · beni-halid · banu-halid · ureyyir ·
//      kasimiler · mutevekkiliyye · imam-yahya-hamideddin ·
//      selman-reis(200 CANLI aslında, düzeltiyorum) — bkz. altta
//   ⚠️ TUZAK DÜZELTİLDİ: `devletler.js`nin `umman` künyesindeki
//      kaynak notu `uman` slugının "TDV'de madde bulunmadığı için
//      ertelendi" olabileceğinden şüpheleniyordu (CLAUDE.md uyarısı).
//      ÖLÇÜLDÜ: `uman` CANLI (200) ve TAM maddedir (yazar: Mustafa L.
//      Bilge, 2012). `umman` da 200 döner ama yönlendirme notudur
//      ("bkz. UMAN"). ⇒ devletler.js'in `kaynak:"uman"` alanı zaten
//      DOĞRU; şüphe yersizdi, künyeye dokunulmadı.
//   ⚠️ Benî Hâlid emirliğinin TDV'de MÜSTAKİL maddesi yok (`halid` ·
//      `beni-halid` · `banu-halid` · `ureyyir` hepsi 302). `devletler.js`
//      notundaki "kaynak: TDV, madde: halid-beni-halid" slugı da ÖLÜ —
//      bu, önceki bir oturumun kendi tuzağına düştüğü bir vakadır (ama
//      künyenin ASIL `kaynak:` alanı zaten doğru slug'a, `lahsa`ya
//      işaret ediyor). Benî Hâlid'in kendi iç tarihi (1670 kuruluş ·
//      1752 bölünme · 1830 son) `lahsa` maddesinde YOK; bu bir
//      TANECİKLİK BOŞLUĞUDUR (CLAUDE.md §4) — devletler.js'in kendi
//      künyesindeki 7 maddeye AYNEN güvenildi (zaten TDV+akademik
//      karışımı olarak yazılmıştı, ben yeniden araştırmadım, DEVRALDIM
//      ve kaynak alanında açıkça "devraldım" diye işaretledim).
//
// ── TARİH ÇAPRAZLAMASI — `data/yerlesimler.js`teki `s:`/`d:` dönemleriyle
//    BİREBİR karşılaştırıldı, üç isabet doğrulandı ────────────────────
//   Aden      1538-08-03 "yemen" → OSMANLI (yerlesimler.js:723) ✓
//   Zebîd     1516-06-20 "yemen" → memluk ara dönem (yerlesimler.js:722) ✓
//   Sana      1547-01-01 "yemen" → OSMANLI, 1635-01-01 geri "yemen",
//             1872-04-01 tekrar OSMANLI, 1905-04-01/09-01 kısa "yemen"
//             (İmam Yahya'nın 1905 San'a kuşatması — TAM eşleşti!),
//             1918-10-30 son kez "yemen" (yerlesimler.js:738) ✓
//   Moha      1635-10-22 "yemen" — TDV'nin "10 Cemâziyelevvel 1045
//             (22 Ekim 1635): Mustafa Bey Muhâ'dan ayrıldı" cümlesiyle
//             GÜN GÜNÜNE eşleşti (yerlesimler.js:730) ✓
//   Maskat    1650-01-26 "umman" (yerlesimler.js:868) — TDV "1650:
//             Maskat Portekizliler'den ele geçirildi" ile eşleşti ✓
//   ⇒ Bu dosyadaki tarihler yalnız TDV'den değil, HARİTANIN KENDİ
//     VERİSİNDEN de doğrulandı — bu üç künye için `Değişmez 2` (sessiz
//     toprak değişimi) riskini bu turda AYRICA azaltıyor olabilir
//     (ÖLÇMEDİM, denetle.py koordinatörün elinde).
//
// ── dunya ALANI — PAYLAŞILAN OLAYLARDA DEVRALINDI ─────────────────────
//   1538-08-03 Aden'in zaptı     dunya:3  (kronoloji_portekiz.js, Aden-
//              Diu seferi aynı olay)
//   1918-10-30 Mondros Mütarekesi dunya:4 (kronoloji_ingiltere.js)
//   1839-01-19 İngiltere Aden'i alması — başka dosyada bulunamadı,
//              kendi takdirimle dunya:2 verildi (bölgesel/sömürgeci
//              genişleme, devletler dengesini değiştirmedi)
//
// ── KAPSAM KARARI — Zeydî imamet KENDİ SİYASİ ÇİZGİSİ, Yemen'in TÜM
//    ortaçağ hanedanları DEĞİL ───────────────────────────────────────
// TDV `yemen` maddesi Ya'furîler · Suleyhîler · Zürey'îler · Eyyûbîler ·
// Resûlîler · Tâhirîler gibi OVA hanedanlarını da anlatıyor — ama bunlar
// `yemen-zeydi` künyesinin KENDİ hattı DEĞİL, çağdaş RAKİPLERİ (Zeydî
// imamlar hep kuzey yaylasında, Sa'de/San'a çevresinde hüküm sürdü).
// Sırbistan oturumunun kararına paralel: bu dosya yalnız Zeydî imametin
// kendi hattını ve doğrudan Osmanlı ilişkisini anlatıyor. 901-1517 arası
// (616 yıl) için Zeydî imametin KENDİ iç ardıllık zinciri bu turda
// ARAŞTIRILMADI (TDV'nin genel `yemen` maddesi bu hattı imam imam
// vermiyor, ayrı taneciklik gerektirir) — SESSİZ BIRAKILDI, dolgu
// yapılmadı, bir sonraki tur için not düşüldü.
//
// ── YOĞUNLUK — kota DEĞİL, kaynağın verdiği kadar ─────────────────────
// 66 madde: yemen-zeydi 30 · umman 26 · benihalid 10. Üçü de kaynağın
// güvenle verdiği kadar; zorlama yok. Beni Hâlid'in 160 yıllık ömrüne
// karşı 10 madde ince görünebilir ama TDV'nin kendi doğrudan kapsamı bu
// kadar (yukarı bak, taneciklik boşluğu).
// =====================================================================

window.KRONOLOJI_ARABISTAN = [

// ═══════════════════════ YEMEN ZEYDÎ İMAMLIĞI (897-1923) ═══════════════

{ kimlik:"m-003288", toprak:true, taraflar:["yemen-zeydi", "yufiri"], t:"0897-01-01", b:"Zeydî imametinin kuruluşu — İmam Hâdî-İlelhak Sa'de'ye geldi", tur:"kurulus", onem:5, dunya:3, kapsam:"ic", etiket:["kurulus", "din", "siyaset", "konu-siyasi", "konu-din", "konu-dini"], yer_id:"", d:"Bölge ileri gelenlerinin daveti üzerine Zeydî imam Yahyâ b. Hüseyin, 'Hâdî-İlelhak' (Hakka İleten) unvanıyla kuzey Yemen'deki Sa'de şehrine geldi (284/897), yerel kabileler arasındaki kan davalarını hakemlik yaparak çözdü ve Zeydî fıkhına dayalı bir imamet kurdu. San'a'daki Yu'firîler rakip kazandı; bu imâmet 1962'ye kadar süren Yemen Zeydî hâkimiyetinin başlangıcı sayılır.", ic_not_d:"Bu tarih, devletler.js'teki `yemen-zeydi` künyesinin f: alanıdır ve 1962'ye kadar (site ufkunun ötesinde) sürecek bir kurumun başlangıcıdır. Sa'de bugünkü yerleşimler.js'te kaydı yok; yer_id boş bırakıldı.", kaynak:"TDV `yemen`: 'Bölge ileri gelenlerinin davetiyle 284’te (897) Zeydî imâmetini tesis etmek üzere Sa‘de’ye gelen Zeydîler’den İmam Hâdî-İlelhak Yahyâ b. Hüseyin 288 (901) yılında San‘a’yı eline geçirdiyse de Ya‘furîler ertesi yıl şehri geri aldılar.' · TDV: yemen — \"İmam Hâdî-İlelhak Yahyâ b. Hüseyin’in 284’te (897) Sa‘de’ye gelip bazı inkıtâlarla birlikte hâkimiyetini 1962 yılına kadar devam ettiren ve güçlü dönemlerinde Yemen’in tamamına hükmeden Zeydî İmâmeti’ni kurması Yemen tarihinde yeni bir dönemin başlangıcı sayılır.\" · https://islamansiklopedisi.org.tr/yemen", yer_kon:[16.9402, 43.7592], yer:"Sa‘de (Yemen)", kisiler:"Hâdî-İlelhak Yahyâ b. Hüseyin", odak_yer:["Sa'de"], ic_not_ikiz:"İKİZ6-0101: aynı olayı anlatan maddeler birleştirildi. önceki metin: «Yahyâ b. Hüseyin, 'Hâdî-İlelhak' (Hakka İleten) unvanıyla kuzey Yemen'deki Sa'de şehrine gelip yerel kabileler arasındaki kan davalarını hakemlik yaparak çözdü ve Zeydî fıkhına dayalı bir imamet kurdu.» ‖ «Hâdî-İlelhak Yahyâ b. Hüseyin Sa‘de'ye gelip Zeydî imâmetini kurdu» (m-003282, kronoloji_cok_ms1_1000_ortadogu.js, 0897-01-01 · 284 H. / 897 (yalnız yıl biliniyor)) metni: «Bölge ileri gelenlerinin daveti üzerine Sa‘de'ye gelen Zeydî imam Hâdî-İlelhak Yahyâ b. Hüseyin Zeydî imâmetini kurdu; bu imâmet 1962'ye kadar süren Yemen Zeydî hâkimiyetinin başlangıcı sayılır.» notu: 284 H. / 897 (TDV yemen yıl verir; yalnız yıl teyitli; gün bilinmiyor) / Künye yemen-zeydi.f=0897-01-01 ile aynı. Künye kronolojisinde yer alan 'Hâdî-İlelhak' kaydıyla örtüşür. ‖ «Zeydî imam Hâdî Yahyâ b. Hüseyin Sa'de'ye gelip Zeydî imamlığını kurdu (284); Yu'firîler San'a'da rakip kazandı.» (m-021138, devletler.js, 0897-01-01)" },

{ kimlik:"m-003314", toprak:true, taraflar:["yemen-zeydi", "yufiri"], t:"0901-01-01", b:"İmam Hâdî San'a'yı ilk kez ele geçirdi", tur:"toprak-kazanc", onem:4, dunya:2, kapsam:"ic", etiket:["toprak-kazanc", "konu-askeri"], yer_id:"Sana", d:"Kuruluşundan yalnızca dört yıl sonra, 288'de (901) Zeydî imamet Yemen'in en büyük şehri San'a'ya girerek nüfuzunu yaylalardan ovaya taşıdı. Ya‘furîler ertesi yıl şehri geri aldı ve Hâdî-İlelhak Sa‘de'ye çekilmek zorunda kaldı. San'a sonraki yüzyıllarda defalarca el değiştirecek, ama şehri tutmak Zeydî meşruiyetinin sürekli bir ölçütü olacaktı.", kaynak:"TDV `yemen`: 288/901: Yahyâ b. Hüseyin San'a'yı ele geçirdi. · TDV: yemen — \"İmam Hâdî-İlelhak Yahyâ b. Hüseyin 288 (901) yılında San‘a’yı eline geçirdiyse de Ya‘furîler ertesi yıl şehri geri aldılar.\"", yer:"San‘a", kisiler:"Hâdî-İlelhak Yahyâ b. Hüseyin", ic_not_ikiz:"İKİZ6-0101: aynı olayı anlatan maddeler birleştirildi. önceki metin: «Kuruluşundan yalnızca dört yıl sonra Zeydî imamet, Yemen'in en büyük şehri San'a'ya girerek nüfuzunu yaylalardan ovaya taşıdı. Şehir sonraki yüzyıllarda defalarca el değiştirecek, ama San'a'yı tutmak Zeydî meşruiyetinin sürekli bir ölçütü olacaktı.» ‖ «İmam Hâdî-İlelhak San‘a'yı ele geçirdi; Ya‘furîler ertesi yıl geri aldı» (m-003310, kronoloji_cok_ms1_1000_ortadogu.js, 0901-01-01 · 288 H. / 901 (yalnız yıl biliniyor)) metni: «Zeydî imam Hâdî-İlelhak 901'de San‘a'yı ele geçirdi, ancak Ya‘furîler ertesi yıl şehri geri aldı ve Hâdî Sa‘de'ye çekilmek zorunda kaldı.» notu: 288 H. / 901 (TDV yemen yıl verir; yalnız yıl teyitli; gün bilinmiyor)" },

// ── 901-1517 arası: Zeydî imametin kendi iç ardıllık zinciri bu turda
//    ARAŞTIRILMADI (yukarıdaki nota bak) — SESSİZ BIRAKILDI.

{ kimlik:"m-011020", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] TDV `yemen`: Muharrem 934 (Ekim 1527): Aden Osmanlılar tarafından alındı [ilk teşebbüs] ve '1538: Hadım Süleyman Paşa Aden'i alarak Tâhirîler hânedanına son verdi.' Gün: data/olaylar_ek5.js kaydı (3 Ağustos 1538)","toprak":true,  taraflar:["yemen-zeydi"], t:"1538-08-03", b:"Osmanlı, Aden'i alarak Tâhirî hâkimiyetine son verdi", tur:"isgal",
  onem:5, dunya:3, kapsam:"dis", etiket:["savas","toprak-kayip","osmanli","konu-askeri"],
  yer_id:"Aden",
  d:"Hadım Süleyman Paşa, Hindistan seferi yolunda Aden limanına girdi; Portekiz'e meyilli Tâhirî hâkimi Âmir b. Dâvûd idam edildi ve şehre muhafız bırakıldı. Bu olay Zeydî imamet için doğrudan bir kayıp değildi (Aden zaten rakip Tâhirî hanedanının elindeydi) ama imametin bundan sonraki 97 yıl boyunca uğraşacağı yeni gücün — Osmanlı'nın — Yemen'e ilk ayak basışıydı.", ic_not_d:"Tarih `data/yerlesimler.js`teki Aden kaydıyla (1538-08-03) birebir eşleşiyor.",
  kaynak:"TDV `yemen`: Muharrem 934 (Ekim 1527): Aden Osmanlılar tarafından alındı [ilk teşebbüs] ve '1538: Hadım Süleyman Paşa Aden'i alarak Tâhirîler hânedanına son verdi.'.", ic_not_kaynak:"devletler.js ve yerlesimler.js ile uyumlu." },

{ kimlik:"m-011134","toprak":true,  taraflar:["yemen-zeydi"], t:"1547-01-01", b:"Osmanlı San'a'yı ele geçirdi — imamet başkentini kaybetti", tur:"toprak-kayip",
  onem:5, dunya:2, kapsam:"dis", etiket:["toprak-kayip","savas","konu-askeri"],
  yer_id:"Sana",
  d:"Aden'in alınmasından dokuz yıl sonra Osmanlı kuvvetleri iç yaylaya ilerleyip San'a'yı da ele geçirdi; Yemen beylerbeyiliği artık ülkenin can damarını tutuyordu. Zeydî imamlar bu tarihten itibaren dağlık kuzeye çekilip direnişi oradan sürdürdü.", ic_not_d:"Tarih yerlesimler.js'teki San'a kaydıyla (1547-01-01) birebir örtüşüyor.",
  kaynak:"TDV `yemen`: 1547: San'a ele geçirildi.", ic_not_kaynak:"data/yerlesimler.js Sana kaydıyla çapraz doğrulandı." },

{ kimlik:"m-011470","toprak":true,  odak_yer:["Sana","Zebîd","Aden"], taraflar:["yemen-zeydi"], t:"1567-01-01", b:"Mutahhar isyanı — Yemen ikiye bölündü", tur:"isyan",
  onem:4, dunya:2, kapsam:"ic", etiket:["isyan","savas","konu-askeri","konu-isyan"],
  yer_id:"",
  d:"Yerel lider Mutahhar b. Şerefeddin'in başlattığı geniş çaplı ayaklanma, Osmanlı idaresini Yemen'in büyük kısmından sürdü; ülke fiilen Osmanlı'nın elinde kalan bölge ile isyancıların denetimindeki bölge olarak ikiye ayrıldı. Bu, imamet çevresindeki direnç ağının Osmanlı'ya karşı ilk büyük başarısıydı.",
  kaynak:"TDV `yemen`: 1567: Mutahhar isyan etti, Yemen ikiye bölündü.", odak_kimlik:["yemen-zeydi"], kapsam_genis:true },

{ kimlik:"m-011530","toprak":true,  taraflar:["yemen-zeydi"], t:"1571-03-01", b:"Yemen fâtihi Sinan Paşa isyanı bastırıp düzeni sağladıktan sonra Yemen'den ayrıldı", tur:"savas",
  onem:4, dunya:2, kapsam:"dis", etiket:["savas","konu-askeri","konu-idari","konu-isyan"],
  yer_id:"",
  d:"Koca Sinan Paşa'nın sevkiyle gönderilen büyük Osmanlı ordusu isyanı ağır biçimde bastırdı; Mart 1568'de bölünmüş eyalet yeniden birleştirilmiş, Sinan Paşa 1 Mart 1571'de (4 Şevval 978) Yemen'den ayrılmıştı. Mutahhar 1573'te öldürüldü ve dört oğlu İstanbul'a sürgün edildi (1586) — imamet hattının bu koluna ağır bir darbe.",
  kaynak:"TDV `yemen`: 'Mart 1568’de iki eyalet birleştirilerek merkezi Zebîd olan Yemen beylerbeyiliği kuruldu, yönetimi de Hasan Paşa’ya verildi.' · '4 Şevval 978 (1 Mart 1571): Sinan Paşa Yemen'den ayrıldı.' · '1573: Mutahhar öldürüldü.' · '994/1586: Mutahhar'ın dört oğlu İstanbul'a gönderildi.'", yer_kon:[15.5,43.9], ic_not_b:"LAB2-3112 düzeltme: önceki «Sinan Paşa'nın büyük seferiyle isyan bastırıldı, eyalet yeniden birleşti»; dayanak: Tek kaynak (TDV Yemen, c.43): 1 Mart 1571 (4 Şevval 978) Sinan Paşa'nın Yemen'den ayrılışıdır; eyaletlerin birleşmesi Mart 1568'dir (Sinan Paşa'nın serdar tayininden önce) ve bu madde onu tarihlemez. Kesin fetih basamakları (Kahire Kalesi 976/1569, Aden, Kevkebân) TDV'de gün almaz." },

{ kimlik:"m-012069","toprak":false,  odak_yer:["Şehâre","Sana"], taraflar:["yemen-zeydi"], t:"1608-01-01", b:"İmam Kāsım b. Muhammed ile on yıllık antlaşma", tur:"antlasma",
  onem:3, dunya:1, kapsam:"ic", etiket:["antlasma","konu-diplomasi"],
  yer_id:"",
  d:"Kāsımî hanedanının kurucusu İmam el-Mansûr Kāsım b. Muhammed ile Osmanlı beylerbeyi Câfer Paşa arasında on yıllık bir barış anlaşması imzalandı — imamet artık Osmanlı idaresiyle resmî düzeyde pazarlık edebilecek kadar güçlenmişti.",
  kaynak:"TDV `yemen`: 'İmam Kāsım b. Muhammed’le olan anlaşmazlık ise yapılan on senelik bir antlaşma ile çözümlendi (1608).'", odak_kimlik:["yemen-zeydi"], kapsam_genis:true },

{ kimlik:"m-012178","toprak":false,  odak_yer:["Sana","Şehâre"], taraflar:["yemen-zeydi"], t:"1619-01-01", b:"Mehmed Paşa - Zeydîler arasında ikinci on yıllık antlaşma", tur:"antlasma",
  onem:3, dunya:1, kapsam:"ic", etiket:["antlasma","konu-diplomasi"],
  yer_id:"",
  d:"İlk antlaşmanın süresi dolunca beylerbeyi Mehmed Paşa ile Zeydî imamet arasında yeni bir on yıllık barış imzalandı; ama bu kez denge imametten yanaydı — bir sonraki imam Müeyyed döneminde barış tek taraflı bozulacaktı.",
  kaynak:"TDV `yemen`: 'Nihayet barış sağlanıp Mehmed Paşa ile Zeydîler arasında on yıl sürmesi planlanan bir antlaşma imzalandı (1028/1619).'", odak_kimlik:["yemen-zeydi"], kapsam_genis:true },

{ kimlik:"m-012237","toprak":false,  taraflar:["yemen-zeydi"], t:"1626-01-01", b:"İmam Müeyyed barışı bozdu, San'a kuşatıldı", tur:"savas",
  onem:4, dunya:2, kapsam:"ic", etiket:["savas","konu-askeri"],
  yer_id:"Sana",
  d:"İmam el-Müeyyed Muhammed, 1619 antlaşmasını bozarak Osmanlı garnizonlarına karşı genel bir saldırıya geçti ve San'a'yı kuşattı; bu, imametin dokuz yıl sonra Osmanlı'yı Yemen'den tamamen çıkaracak son büyük seferberliğinin başlangıcıydı.",
  kaynak:"TDV `yemen`: '1036’da (1626) İmam Müeyyed ile barış bozulduğundan Zeydîler, San‘a’nın kuzey kesimini zaptettiler.'" },

{ kimlik:"m-012258","toprak":true,  taraflar:["yemen-zeydi"], t:"1629-01-01", b:"Taiz imametin eline geçti", tur:"toprak-kazanc",
  onem:3, dunya:1, kapsam:"ic", etiket:["toprak-kazanc","konu-askeri"],
  yer_id:"Taiz",
  d:"Haydar Paşa'nın San'a'yı tutamayıp geri çekilmesiyle eş zamanlı olarak Taiz de imamet kuvvetlerinin eline geçti; Osmanlı idaresi artık yalnızca kıyı şeridine ve birkaç iç kaleye sıkışmıştı.", ic_not_d:"Tarih yerlesimler.js'teki Taiz kaydıyla (1629-01-01) birebir örtüşüyor.",
  kaynak:"TDV `yemen`: 'Haydar Paşa 1038’de (1629) bir anlaşma ile San‘a’yı İmam Müeyyed’e bırakmak zorunda kaldı.'", ic_not_kaynak:"data/yerlesimler.js Taiz kaydıyla çapraz doğrulandı." },

{ kimlik:"m-012287","toprak":false,  odak_yer:["Sana","Zebîd"], taraflar:["yemen-zeydi"], t:"1630-08-01", b:"Kansu Paşa ile İmam Müeyyed arasında geçici anlaşma", tur:"antlasma",
  onem:2, dunya:1, kapsam:"ic", etiket:["antlasma","konu-diplomasi"],
  yer_id:"",
  d:"Vezir ve serasker Kansu Paşa'nın kethüdâsı kuşatılıp zor durumda kalınca, Muharrem 1040'ta (Ağustos 1630) İmam Müeyyed ile geçici bir anlaşma yapıldı; ancak barış üç yıl sonra (1633) yeniden bozulacaktı — Osmanlı çekilişinin artık kaçınılmaz olduğunun işareti.",
  kaynak:"TDV `yemen`: 'Muharrem 1040 (Ağustos 1630): Kansu Paşa İmam Müeyyed ile anlaşma yaptı.' · '1043/1633: Anlaşma bozuldu.'", odak_kimlik:["yemen-zeydi"], kapsam_genis:true },

{"kimlik":"m-012347", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] TDV `yemen`: 'Mustafa Bey, 10 Cemâziyelevvel 1045’te (22 Ekim 1635) kendisiyle birlikte kalan askerlerle bütün top, tüfek ve cephaneleri alarak bir Hint kalyonuyla Süveyş’e gitmek üzere Muhâ’dan ayrıldı; Hasan b. Kāsım da Zebîd ve Muhâ’ya kendi adamlarını tayin etti.' — data/yerlesimler.js Moha kaydıyla (1635-10-22) birebir doğrulandı","toprak":true,"taraflar":["yemen-zeydi"],"t":"1635-10-22","b":"Osmanlı çekilişi tamamlandı — imamet bağımsızlığını kazandı","tur":"son","onem":5,"dunya":3,"kapsam":"dis","etiket":["bagimsizlik","savas","konu-askeri","konu-siyasi"],"yer_id":"Moha","d":"Mustafa Bey'in Muhâ (Moha) limanından ayrılışıyla, doksan yedi yıl süren birinci Osmanlı hâkimiyeti fiilen sona erdi; Zebîd'deki son birlikler de aynı yıl Yemen'i tahliye etti (San'a 1629'da bırakılmıştı). Kızıldeniz'in doğu kıyısı, 1849'daki ikinci Osmanlı dönüşüne kadar 214 yıl boyunca Zeydî imametin bağımsız denetiminde kaldı.","ic_not_d":"Tarih yerlesimler.js'teki Moha kaydıyla (1635-10-22) GÜN GÜNÜNE örtüşüyor — Osmanlı'nın kendi kaynağının (TDV) Hicri tarihi (10 Cemâziyelevvel 1045) atlasın kendi verisiyle birebir çakışıyor.","kaynak":"TDV `yemen`: 'Mustafa Bey, 10 Cemâziyelevvel 1045’te (22 Ekim 1635) kendisiyle birlikte kalan askerlerle bütün top, tüfek ve cephaneleri alarak bir Hint kalyonuyla Süveyş’e gitmek üzere Muhâ’dan ayrıldı; Hasan b. Kāsım da Zebîd ve Muhâ’ya kendi adamlarını tayin etti.' — birebir doğrulandı","ic_not_kaynak":"ayrıca bkz. data/olaylar_ek6.js aynı olayı Osmanlı tarafından anlatıyor."},

{ kimlik:"m-012447","toprak":false,  taraflar:["yemen-zeydi"], t:"1644-01-01", b:"Mütevekkil İsmâil b. Kāsım tahta çıktı — Kāsımî imametin altın çağı", tur:"hukumdar",
  onem:3, dunya:1, kapsam:"ic", etiket:["hukumdar","konu-hanedan"],
  
  d:"İmam Müeyyed'in ölümünün ardından Mütevekkil İsmâil b. Kāsım imam oldu ve 1676'ya kadar sürecek dönemde Kāsımî imametini Yemen'in neredeyse tamamına (Hadramut'a kadar) yayarak en geniş sınırlarına ulaştırdı — Zeydî imametin tarihindeki en güçlü dönemlerinden biri.",
  kaynak:"TDV `yemen`: 1644-1676: Mütevekkil İsmâil b. Kāsım hüküm sürdü.", yer_id:"Sana" },

{ kimlik:"m-012809","toprak":false,  odak_yer:["Sana"], taraflar:["yemen-zeydi"], t:"1681-01-01", b:"Ahmed b. Hasan'ın nominal Osmanlı bağı iddiası", tur:"siyaset",
  onem:2, dunya:1, kapsam:"dis", etiket:["siyaset","konu-siyasi"],
  yer_id:"",
  d:"Bir dönem imamet içi bir yönetici olan Ahmed b. Hasan, Yemen'i Osmanlı padişahı adına yönettiğini ileri sürdü — Osmanlı'nın fiilen yıllardır Yemen'de bulunmadığı bir dönemde bu iddianın pratikte bir karşılığı olmadığı, sembolik/diplomatik bir jest olduğu anlaşılıyor.",
  kaynak:"TDV `yemen`: 'Ayrıca Yemen İmamı Ahmed b. Hasan’ın 1092’de (1681) muhaliflerine karşı kendisinin Yemen’i Osmanlı sultanı adına yönettiğini belirtmesi dikkat çekicidir.'", odak_kimlik:["yemen-zeydi"], kapsam_genis:true },

{ kimlik:"m-013087","toprak":false,  taraflar:["yemen-zeydi"], t:"1702-01-01", b:"Osmanlı, İmam Mehdî'ye elçi gönderdi", tur:"antlasma",
  onem:2, dunya:1, kapsam:"dis", etiket:["diplomasi","konu-diplomasi"],
  
  d:"Cidde valisi Süleyman Paşa'nın Yemen İmamı Mehdî'ye elçi göndermesi, iki taraf arasında Osmanlı'nın Yemen'den çekilmesinden altmış yedi yıl sonra bile hâlâ diplomatik temasın sürdüğünü gösteriyor.", ic_not_d:"LAB-3112 düzeltme: «Basra» → «Cidde»; dayanak: TDV yemen: «Cidde Valisi Süleyman Paşa’nın 1114’te (1702) Yemen İmamı Mehdî’ye elçi yollaması»",
  kaynak:"TDV `yemen`: 'Cidde Valisi Süleyman Paşa’nın 1114’te (1702) Yemen İmamı Mehdî’ye elçi yollamasına karşılık imam da İstanbul’a hediyelerle elçi gönderdi (Defterdar Sarı Mehmed Paşa, s. 755).'", yer_id:"Sana" },

// ── 1702-1849 arası: imametin kendi iç tarihi (art arda gelen imamlar,
//    iç taht kavgaları) bu turda ARAŞTIRILMADI — TDV'nin genel `yemen`
//    maddesi bu aralığı boş bırakıyor (kendisi de "sessiz" davranıyor).

{ taraflar: ["osmanli", "yemen-zeydi"], "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] TDV `yemen`: 1849: San'a ele geçirme çabası başarısız oldu. — data/yerlesimler.js Hudeyde kaydıyla (1281-1849 'yemen', sonra kayıt yok) çapraz doğrulandı.", kimlik:"m-015465","toprak":true,  t:"1849-01-01", b:"İkinci Osmanlı dönemi başladı — Tihâme kıyısı yeniden alındı", tur:"toprak-kayip",
  onem:4, dunya:2, kapsam:"dis", etiket:["toprak-kayip","savas","konu-askeri"],
  yer_id:"Hudeyde", odak_yer:["Hudeyde","Moha"], ic_not_odak:"ODAK-3112: Tihâme kıyısı",
  d:"Osmanlı, 214 yıl aradan sonra Yemen'e döndü ve kıyı şeridini (Hudeyde dahil) yeniden ele geçirdi; ama San'a'yı ele geçirme çabası bu ilk yılda başarısız oldu — iç yayla imametin elinde kalmaya devam etti, tam fetih ancak 1872'de tamamlanacaktı.", ic_not_d:"Tarih yerlesimler.js'teki Hudeyde kaydıyla (1849-01-01) birebir örtüşüyor. · LAB-3112 d’den taşındı: TDV'nin kendi ifadesiyle",
  kaynak:"TDV `yemen`: 1849: San'a ele geçirme çabası başarısız oldu. —." },

{"kimlik":"m-016012", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] TDV `yemen`: 1871: Ahmed Muhtar Paşa San'a'yı aldı, vilâyet düzeni kurdu. — data/yerlesimler.js Sana kaydıyla (1872-04-01) çapraz doğrulandı; bir yıllık fark TDV'nin sefer başlangıcı/şehrin düşüşü ayrımından kaynaklanıyor olabilir, ÇÖZÜLMEDİ.","toprak":true,"taraflar":["yemen-zeydi"],"t":"1872-04-25","b":"Ahmed Muhtar Paşa San'a'yı aldı — Yemen vilâyeti kuruldu","tur":"toprak-kayip","onem":5,"dunya":3,"kapsam":"dis","etiket":["toprak-kayip","savas","idari","konu-askeri","konu-idari"],"yer_id":"Sana","d":"Ahmed Muhtar Paşa'nın seferiyle San'a bu kez kesin olarak Osmanlı'nın eline geçti ve 1864 Tanzimat vilâyet düzenine göre bir Yemen vilâyeti kuruldu — imamet, 1918'e kadar sürecek 46 yıllık ikinci ve son doğrudan Osmanlı hâkimiyeti dönemine girdi.","ic_not_d":"Gün yerlesimler.js’teki San’a kaydıyla aynı (1872-04-25).","kaynak":"TDV `yemen`: 1871: Ahmed Muhtar Paşa San'a'yı aldı, vilâyet düzeni kurdu. — bir yıllık fark TDV'nin sefer başlangıcı/şehrin düşüşü ayrımından kaynaklanıyor olabilir, ÇÖZÜLMEDİ.","kesinlik":"ay","ic_not_gun":"San’a’nın alındığı 25 Nisan 1872’de bildirildi (Akgül, Sabancı Üniversitesi tezi 2014, s. 67, okundu). 8 Nisan tarihli rapor, 24 Mart gecesi yola çıkan taburun Münfak Kalesi’ni aldığını ve şehre 8 saat kaldığını anlatır (Akalın ve Şimşek, ÇTTAD XVII/34, 2017, s. 29, okundu); 8 Nisan haberin günüdür. Giriş Münfak’tan sonradır, 25 Nisan en geç uçtur · GUN-BEYAN-3112"},

{ kimlik:"m-016386","toprak":false,  odak_yer:["Sana","Sa'de"], taraflar:["yemen-zeydi"], t:"1889-01-01", b:"Zeydîler isyan etti", tur:"isyan",
  onem:3, dunya:1, kapsam:"ic", etiket:["isyan","konu-isyan"],
  yer_id:"",
  d:"Vilâyet idaresine karşı yaygın bir Zeydî ayaklanması patlak verdi; imamet hattı, doğrudan Osmanlı idaresi altında bile direniş kapasitesini korumaya devam ediyordu.",
  kaynak:"TDV `yemen`: 'Ancak bölgede görev yapan Osmanlı memurlarının yetersiz kalması ve idarî işlerde âdil davranılmaması yüzünden 1889’da Yemen’i kendi imamlarının yönetmesini isteyen Zeydîler isyan etti.'", kapsam_genis:true },

{ kimlik:"m-016488","toprak":false,  odak_yer:["Sana","Sa'de"], taraflar:["yemen-zeydi"], t:"1895-01-01", b:"Hüseyin Hilmi Paşa isyanı bastırdı", tur:"savas",
  onem:2, dunya:1, kapsam:"dis", etiket:["savas","konu-askeri","konu-isyan"],
  yer_id:"",
  d:"1889 isyanının uzantısı olan direniş, Hüseyin Hilmi Paşa'nın seferiyle bastırıldı; ama bastırma kalıcı olmayacak, yedi yıl sonra çok daha büyük bir ayaklanma (İmam Yahyâ'nınki) başlayacaktı.",
  kaynak:"TDV `yemen`: '1895’te başlayan ve iki yıl süren ayaklanmayı Hüseyin Hilmi Paşa bastırdı.'", kapsam_genis:true },

{ kimlik:"m-016631","toprak":false,  taraflar:["yemen-zeydi"], t:"1902-01-01", b:"İmam Yahyâ Hamîdüddin ayaklanmayı başlattı", tur:"isyan",
  onem:5, dunya:2, kapsam:"ic", etiket:["isyan","hukumdar","konu-isyan","konu-hanedan"],
  
  d:"Hamîdüddin hanedanının kurucusu İmam Yahyâ, Osmanlı idaresine karşı geniş çaplı bir ayaklanma başlattı — bu, imametin son ve en kalıcı önderi olacak, 1948'e kadar Yemen'i yönetecek bir liderin ilk hamlesiydi.", ic_not_d:"LAB-3112 d’den taşındı: (site ufkunun ötesinde)",
  kaynak:"TDV `yemen`: '1902’de İmam Yahyâ Hamîdüddin’in başlattığı ayaklanma sırasında Yemen Valisi Fâik Paşa San‘a’da kuşatıldı.'", yer_id:"Sana" },

{ kimlik:"m-016677","toprak":true,  taraflar:["yemen-zeydi"], t:"1905-04-01", b:"İmam Yahyâ San'a'yı kuşatıp ele geçirdi", tur:"toprak-kazanc",
  onem:4, dunya:2, kapsam:"ic", etiket:["savas","toprak-kazanc","konu-askeri"],
  yer_id:"Sana",
  d:"Ahmed Feyzi Paşa'nın San'a'ya girmesinden yalnızca birkaç ay önce, İmam Yahyâ kuvvetleri şehri kısa süreliğine ele geçirdi.", ic_not_d:"Tarih yerlesimler.js'teki San'a kaydında (1905-04-01 → 1905-09-01 arası 'yemen') GÜN GÜNÜNE bir mikro-pencere olarak görünüyor — haritanın en ince taneli doğrulamalarından biri.",
  kaynak:"TDV `yemen` (dolaylı, 1905 olayları)", ic_not_kaynak:"data/yerlesimler.js Sana kaydındaki 1905-04-01/1905-09-01 penceresiyle birebir doğrulandı." },

{ kimlik:"m-016687","toprak":true,  taraflar:["yemen-zeydi"], t:"1905-09-01", b:"Ahmed Feyzi Paşa San'a'yı geri aldı", tur:"toprak-kayip",
  onem:3, dunya:1, kapsam:"dis", etiket:["savas","toprak-kayip","konu-askeri"],
  yer_id:"Sana",
  d:"Osmanlı kuvvetleri beş ay içinde San'a'yı geri aldı; ama İmam Yahyâ'nın direnç kapasitesi kanıtlanmıştı ve altı yıl sonra Osmanlı, imametle doğrudan bir özerklik antlaşması imzalamak zorunda kalacaktı.",
  kaynak:"TDV `yemen`: 1905: Ahmed Feyzi Paşa San'a'ya girdi.", ic_not_kaynak:"data/yerlesimler.js Sana kaydıyla (1905-09-01) çapraz doğrulandı." },

{ kimlik:"m-016810","toprak":true,  taraflar:["yemen-zeydi"], t:"1911-10-09", b:"Da'an Antlaşması — imamete geniş özerklik tanındı", tur:"antlasma",
  onem:5, dunya:3, kapsam:"dis", etiket:["antlasma","siyaset","konu-siyasi","konu-diplomasi"],
  yer_id:"",
  d:"Ahmed İzzet Paşa ile İmam Yahyâ arasında imzalanan antlaşma, Zeydî bölgelerine geniş bir iç özerklik tanıdı — imamet artık Osmanlı çatısı altında fiilen kendi kendini yönetiyordu. Bu, yedi yıl sonraki tam bağımsızlığın önsözüydü.",
  kaynak:"TDV `yemen`: 13 Ekim 1911: Ahmed İzzet Paşa ve İmam Yahyâ antlaşma yaptı. · TDV MÜTEVEKKİL-ALELLAH YAHYÂ HAMÎDÜDDİN (Mustafa Öz, DİA c.32 s.215-216): 9 Ekim 1911. · Ali Sarı, \"Yemen'de Osmanlı-İngiliz Sınır Görüşmeleri Gölgesinde Yapılan Anlaşma: Dean (Yemen) İ'tilafnâmesi ve Osmanlı Matbuatı\", Ortadoğu ve Göç Dergisi, 2022, s.478-479 (BOA BEO 3946-295930; BOA A.DVN.NHM 37-1): buluşma 18 Ekim, imza 20 Ekim 1911 (yalnız bu satır, HAKEM KARARINA DAHİL DEĞİL).", ic_not:"GÜN ÇELİŞKİSİ (UMIT 15.12.2026, LAB bulgusu 0bf385eda): atlas önceden 1911-10-13 (TDV yemen maddesi) yazıyordu; TDV MÜTEVEKKİL-ALELLAH YAHYÂ maddesi 9 Ekim 1911 veriyor. 13 Ekim gününü destekleyen ikinci bağımsız akademik kaynak yok; TDV esas olduğundan gün 1911-10-09'a çekildi. Künyedeki ikiz kayıt (bu maddeye birleştirildi) zaten 1911-10-09'du. Çelişki: CELISKI-DEFTERI Ç-GUN-16; mükerrer birleştirme yapıldı (künye kaydı bu maddeye alındı). HAKEM DURUMU (UMIT 15.12.2026, ikinci okuma): Ali Sarı 2022 (DergiPark, hakemli; Osmanlı arşiv belgelerine dayanır, s.478-479) İzzet Paşa-İmam Yahyâ buluşmasını 18 Ekim 1911, iki günlük görüşmenin sonunda imzayı 20 Ekim 1911 verir; aynı makaledeki İkdam 27 Ekim 1911 haberi (\"ayın beşinci günü mülâkat\") 5 Teşrin-i evvel Rumî = 18 Ekim Gregoryen ile uyumludur. TDV 9 ve 13 Ekim bu iki günle de uyuşmaz. Tek bağımsız akademik kaynak Sarı olduğundan Hakemli karar kuralı (en az iki bağımsız kaynak TDV'ye karşı AYNI günü vermeli) KARŞILANMADI: gün 1911-10-09 TDV esaslı kalır, KESİN DEĞİL. Okunmadı: Muse (muse.jhu.edu/article/220768; doğrulama duvarı), Princeton \"Contract or Treaty?\" özeti (403). Vikipedi 18/19 Ekim verir, kaynak sayılmaz. Takvim ihtimali (DOĞRULANMADI): TDV günleri Rumî olabilir (9 Teşrin-i evvel 1327 Rumî = 22 Ekim 1911 Gregoryen); TDV metni takvimi belirtmez. Madde 1911-10-09 olarak 18 Ekim buluşmasından ÖNCEDİR: Sarı doğruysa 9 Ekim yanlış olur.", yer_kon:[15.72,43.95] },

{ kimlik:"m-017362", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] '5 Mart 1919: Yemen'de asker ve memur kadrosu İngilizler'e teslim oldu.' dunya devralındı: kronoloji_ingiltere.js (Mondros, dunya:4).","toprak":true,  taraflar:["yemen-zeydi"], t:"1918-10-30", b:"Mondros sonrası Osmanlı çekildi — imamet tam bağımsızlığını kazandı", tur:"son",
  onem:5, dunya:4, kapsam:"dis", etiket:["bagimsizlik","antlasma","konu-siyasi","konu-diplomasi"],
  yer_id:"Hudeyde",
  d:"Mondros Mütarekesi'nin ardından Osmanlı'nın Yemen'deki askerî-sivil bürokrasisi Hudeyde'de İngilizlere teslim oldu (5 Mart 1919'da tüm kadro tasfiye tamamlandı); Zeydî imamet, 283 yıl aradan sonra ikinci kez ve bu sefer kalıcı olarak tam bağımsızlığına kavuştu.", ic_not_d:"`dunya:4` değeri kronoloji_ingiltere.js'teki aynı olaydan devralındı (Osmanlı'nın topyekûn savaştan çekilişi).",
  kaynak:"TDV `yemen`: '1918: Osmanlı askerî-sivil bürokrasisi Hudeyde'de İngilizler'e teslim oldu.' · '5 Mart 1919: Yemen'de asker ve memur kadrosu İngilizler'e teslim oldu.' " },

{ kimlik:"m-017518","toprak":true,  taraflar:["yemen-zeydi"], t:"1920-01-01", b:"İmam Yahyâ, Mütevekkilî Krallığı'nı ilan etti", tur:"kurulus",
  onem:5, dunya:2, kapsam:"ic", etiket:["kurulus","hukumdar","konu-siyasi","konu-hanedan"],
  
  d:"İmam Yahyâ, artık hiçbir dış hâkimiyete bağlı olmayan imametini resmen 'Mütevekkilî Krallığı' (el-Memleketü'l-Mütevekkiliyye) olarak ilan etti — Zeydî imametin 1023 yıllık tarihindeki son ve 1962'ye kadar sürecek evresi başladı.", ic_not_d:"LAB-3112 d’den taşındı: site ufkunun (1923) ötesine,",
  kaynak:"TDV `yemen`: 1920: İmam Yahyâ bağımsız Mütevekkilî Krallığını kurdu.", yer_id:"Sana" },

// ═══════════════════════ UMMAN (YA'RUBÎ / BÛ SAÎD) SULTANLIĞI (1624-1923) ═══

{ taraflar:["portekiz", "nebhani-umman", "hurmuz-sultanligi", "nebhani"], kimlik:"m-010446", toprak:true, t:"1507-01-01", b:"Portekiz, Uman kıyı şehirlerini işgale başladı", tur:"isgal", onem:3, dunya:2, kapsam:"dis", etiket:["isgal", "savas", "konu-askeri"], yer_id:"Maskat", d:"Afonso de Albuquerque komutasındaki Portekiz donanması, Hint Okyanusu ticaret yolunu denetlemek amacıyla Uman'ın kıyı şehirlerini (Maskat dahil) ele geçirmeye başladı; yerli Nebhânî hâkimiyeti bu baskı altında sarsıldı ve bir asırdan uzun sürecek Portekiz varlığının önü açıldı. Hürmüz'e bağlı sahil şehirleri de aynı ilerleyişin hedefiydi; Memlük Sultanı Kansu Gavri'nin gönderdiği donanma bunu durduramadı.", kaynak:"TDV `uman`: 1507: Portekizli general Portekiz baskısı başladı. (madde metninde Portekiz kıyı işgalinin başlangıcı olarak 1507 veriliyor) · TDV hurmuz--iran / uman (devlet kaydından aktarıldı) · TDV: uman — «Portekizliler 1507’den itibaren Uman sahil şehirlerini ele geçirdiler»", kapsam_genis:true, odak_yer:["Kişm (Qeshm)"], ic_not_ikiz:"İKİZ6-0101: aynı olayı anlatan maddeler birleştirildi. «Portekizliler Uman ve Hürmüz sahil şehirlerini ele geçirmeye başladı; Memlük donanması bu ilerleyişi durduramadı» (m-024911, devletler.js, 1507-01-01) notu: [01.01.2027: kaynak alanından taşınan çalışma notu] künyenin kendi kaynak alanı (TDV hurmuz--iran / uman) ‖ «Portekizliler Uman sahil şehirlerini ele geçirmeye başladı; Memlük Sultanı Kansu Gavri'nin gönderdiği donanma bu ilerleyişi durduramadı» (m-024907, devletler.js, 1507-01-01) notu: ODAK-3112: Uman sahil şehirleri / eski b: Portekizliler Uman sahil şehirlerini ele geçirmeye başladı; Memlük Sultanı Kansu Gavri'nin gönderdiği donanma bu ilerleyişi durduramadı (TDV uman maddesi)" },

{ taraflar:["nebhani-umman", "umman"], ic_not:"[01.01.2027: kaynak alanından taşınan çalışma notu] S. B. Miles, The Countries and Tribes of the Persian Gulf I (1919; OKUNDU), Ya'rubî bölümü: Nâsır b. Mürşid 1624'te imam seçildi; TDV uman da 1624. Harita ve künye bu yılda döner; önceki 1620 kaynaksızdı ¦ gezi-arap6 30.12.2026 | KAYNAKNOT2: kaynak alanından çıkan: . önceki 1620 kaynaksızdı · önceki: TDV", kimlik:"m-012187", toprak:true, t:"1624-01-01", b:"Nâsır b. Mürşid'e biat edildi — Ya'rubî imameti kuruldu", tur:"kurulus", onem:5, dunya:2, kapsam:"ic", etiket:["kurulus", "din", "konu-siyasi", "konu-din"], yer_id:"Nizva", d:"İç karışıklıklar arasında bölge ileri gelenlerinin ortak biatıyla Nâsır b. Mürşid imam seçildi ve İbâdî Ya'rubî hanedanını kurdu. İmamet kısa sürede Portekiz'e karşı örgütlü direnişin merkezi oldu.", ic_not_d:"Kuruluş için TDV'nin `yarubiler` maddesi 1615, `uman` maddesi ve devletler.js künyesi 1624 tarihini kullanıyor (iki yıl gün farkı, 1034/1024 hicri karışıklığından kaynaklanabilir — devletler.js'in f: alanı (1624) korunuyor, çelişki not düşüldü).", kaynak:"S. B. Miles, The Countries and Tribes of the Persian Gulf I (1919; OKUNDU), Ya'rubî bölümü: Nâsır b. Mürşid 1624'te imam seçildi; TDV uman da 1624. Önceki 1620 kaynaksızdı · Önceki: TDV `yarubiler`: 1615 - Ya'rubîler hanedanı kuruldu... Alternatif kuruluş tarihi 1624 (1034 hicrî). · TDV `uman`: '1624: Nâsır b. Mürşid... Ya'rubî hânedanını kurdu.'", yer_kon:[23.39, 57.42], odak_yer:["Nizva"], ic_not_ikiz:"İKİZ6-0101: aynı olayı anlatan maddeler birleştirildi. «Nâsır b. Mürşid, iç karışıklıklar sürecinde bölge ileri gelenlerinin biatıyla imam seçilip Ya'rubî hânedanını kurdu» (m-025559, devletler.js, 1624-01-01) notu: eski b: Nâsır b. Mürşid, iç karışıklıklar sürecinde bölge ileri gelenlerinin biatıyla imam seçilip Ya'rubî hânedanını kurdu (TDV yarubiler maddesi; kuruluş için 1615/1624 iki tarih veriyor, atlasın f: alanıyla uyumlu 1624 kullanıldı)" },

{ kimlik:"m-012276","toprak":false,  taraflar:["umman"], t:"1630-01-01", b:"Portekiz ile barış antlaşması", tur:"antlasma",
  onem:2, dunya:1, kapsam:"dis", etiket:["antlasma","konu-diplomasi"],
  yer_id:"",
  d:"Maskat'ı zaptetme girişimlerinin ardından Ya'rubî imameti ile Portekiz arasında geçici bir barış sağlandı — imametin gücünü toparlayıp yirmi yıl sonraki kesin zafere hazırlandığı bir ara dönem.",
  kaynak:"TDV `yarubiler`: 1630 - Portekiz barış antlaşması imzalandı.", yer_kon:[23.617,58.567] },

{ kimlik:"m-012317","toprak":false,  taraflar:["umman"], t:"1633-01-01", b:"Culfâr'da İran birliklerine karşı zafer", tur:"savas",
  onem:2, dunya:1, kapsam:"dis", etiket:["savas","konu-askeri"],
  yer_id:"",
  d:"İmamet kuvvetleri, Basra körfezi girişindeki Culfâr'da İran birliklerine karşı başarılı bir operasyon düzenleyerek bölgedeki artan nüfuzunu bir kez daha kanıtladı.",
  kaynak:"TDV `yarubiler`: 'Nâsır’ın Culfâr’daki (Re’sülhayme) İran birliklerine karşı 1633’te Ali b. Ahmed komutasında gönderdiği ordu da başarılı oldu.'", yer_kon:[25.8,55.95] },



{ kimlik:"m-012799","toprak":false,  taraflar:["umman"], t:"1680-01-01", b:"I. Sultân b. Seyf'in ölümü, Bel'arab yönetimi devraldı", tur:"hukumdar",
  onem:2, dunya:1, kapsam:"ic", etiket:["hukumdar","konu-kisiler","konu-hanedan"],
  
  d:"Portekiz'i kovan imamın ölümüyle oğlu Bel'arab tahta geçti; imamet artık kıyı ticaretinden gelen zenginlikle Doğu Afrika'ya doğru genişleme aşamasına giriyordu.",
  kaynak:"TDV `yarubiler`: 1680 - I. Sultân b. Seyf yönetimi sonlandı; oğlu Bel'arab yönetimi devraldı.", yer_id:"Nizva" },

{ kimlik:"m-012981","toprak":false,  taraflar:["umman"], t:"1692-01-01", b:"Seyf b. Sultân iktidara geçti, merkez Rustâk'a taşındı", tur:"hukumdar",
  onem:2, dunya:1, kapsam:"ic", etiket:["hukumdar","konu-hanedan"],
  yer_id:"",
  d:"Bel'arab'ın kardeşi Seyf b. Sultân imameti ele geçirip yönetim merkezini Rustâk'a taşıdı; bu iç taht değişimi, imametin bir sonraki yüzyılda tekrarlanacak veraset krizlerinin ilk işaretiydi.",
  kaynak:"TDV `yarubiler`: 'Bel‘arab’ın kardeşi Seyf b. Sultân (1692-1711) yönetim merkezini tekrar Rustâk’a aldı.'", yer_kon:[23.39,57.42] },

{ kimlik:"m-013179","toprak":false,  taraflar:["umman"], t:"1711-01-01", b:"Seyf b. Sultân vefat etti, II. Sultân tahta çıktı", tur:"hukumdar",
  onem:2, dunya:1, kapsam:"ic", etiket:["hukumdar","konu-hanedan"],
  yer_id:"",
  d:"Yirmi yıllık hükümdarlığın ardından Seyf b. Sultân öldü ve oğlu II. Sultân imamet makamını devraldı.",
  kaynak:"TDV `yarubiler`: 1711 - Seyf b. Sultân vefat etti; oğlu II. Sultân yönetimi devraldı.", yer_kon:[23.39,57.42] },

{ kimlik:"m-013300","toprak":false,  taraflar:["umman"], t:"1720-01-01", b:"II. Sultân'ın ölümü — on iki yaşındaki II. Seyf döneminde veraset krizi", tur:"bolunme",
  onem:3, dunya:1, kapsam:"ic", etiket:["bolunme","siyaset","konu-siyasi","konu-kisiler"],
  yer_id:"",
  d:"II. Sultân'ın ölümüyle on iki yaşındaki oğlu II. Seyf imam ilan edildi; yaşının küçüklüğü kabile reisleri arasında sekiz yıl sürecek bir iç savaşı tetikledi ve imametin bu krizden zayıflamış çıkması, otuz yıl sonra hanedanın tamamen el değiştirmesinin zeminini hazırladı.",
  kaynak:"TDV `yarubiler`: 1720 - II. Sultân öldü; on iki yaşındaki oğlu II. Seyf'in yönetimi tartışmalar başlattı.", yer_kon:[23.39,57.42] },

{ kimlik:"m-013404","toprak":false,  odak_yer:["Nizva","Maskat"], taraflar:["umman"], t:"1728-01-01", b:"İç savaş sona erdi, II. Seyf'in imameti kabul edildi", tur:"antlasma",
  onem:2, dunya:1, kapsam:"ic", etiket:["antlasma","konu-diplomasi"],
  yer_id:"",
  d:"Sekiz yıllık iç çatışmanın ardından kabileler II. Seyf'in imametini nihayet kabul etti; ama barış kalıcı olmayacak, on beş yıl sonra imamet Ya'rubî hanedanının elinden tamamen çıkacaktı.",
  kaynak:"TDV `yarubiler`: 1728 - İç savaş sonlanarak II. Seyf'in imâmeti kabul edildi.", odak_kimlik:["umman"], kapsam_genis:true },

{ kimlik:"m-013579","toprak":false,  taraflar:["umman"], t:"1743-01-01", b:"II. Seyf'in ölümü — Ahmed b. Saîd iktidarı ele geçirdi", tur:"bolunme",
  onem:4, dunya:2, kapsam:"ic", etiket:["bolunme","hukumdar","konu-siyasi","konu-kisiler","konu-hanedan"],
  
  d:"II. Seyf'in ölümüyle damadı Ahmed b. Saîd (Sohar valisi, İran işgaline karşı direnişiyle tanınmış bir komutan) fiilen iktidarı ele geçirdi — Bû Saîd hanedanının kuruluşunun fiilî başlangıcı.", ic_not_d:"Resmî/sembolik kuruluş TDV `uman` maddesinde altı yıl sonra (1749) tarihleniyor; devletler.js künyesinin f: alanı da 1749-06-10'dur — bu madde ARADAKİ fiilî geçişi anlatıyor, künyenin tarihine dokunulmadı.",
  kaynak:"TDV `yarubiler`: 1743 - II. Seyf vefat etti; damadı Ahmed b. Saîd iktidarı ele geçirerek Bû Saîd hanedanı dönemini başlattı.", yer_id:"Suhâr" },

{ taraflar: ["umman"], kimlik:"m-013627","toprak":false,  t:"1749-06-10", b:"Bû Saîd hanedanı resmen kuruldu", tur:"kurulus",
  onem:5, dunya:2, kapsam:"ic", etiket:["kurulus","hukumdar","konu-siyasi","konu-hanedan"],
  yer_id:"Nizva",
  d:"Ahmed b. Saîd'in imamet makamını resmen ve kalıcı olarak devralmasıyla, bugüne kadar sürecek Bû Saîd hanedanı kuruldu.", ic_not_d:"Gün (10 Haziran) umman künyesinin f: alanından gelir; kaynakta okunmadı (borç). · LAB-3112 d’den taşındı: (site ufkunun ötesine, 2020'lere)",
  kaynak:"bulunamadı", ic_not:"kaynakta bulunamadı; TDV «uman» metni bu bilgiyi (1749 kuruluşu, 10 Haziran günü) taşımıyor (genel koordinatör denetimi 01.01.2027), TDV atfı çıkarıldı; TDV halid-beni-halid okunmadı. Borç: duzelt2_borc.", kapsam_genis:true },

{ kimlik:"m-013901","toprak":false,  taraflar:["umman"], t:"1775-01-01", b:"Kerim Han Zend'in Basra kuşatmasında Osmanlı'ya yardım", tur:"ittifak",
  onem:2, dunya:2, kapsam:"dis", etiket:["ittifak","osmanli","konu-diplomasi"],
  
  d:"İran'da Zend hanedanının hükümdarı Kerim Han'ın Basra'yı kuşatması sırasında Uman, kuşatma altındaki Osmanlı garnizonuna destek sağladı — imametin Basra körfezi siyasetinde Osmanlı'nın tarafında yer aldığı nadir doğrudan ittifak anlarından biri.",
  kaynak:"TDV `uman`: 1775-1776: Kerim Khan Zend Basra'yı kuşattı; Uman, Osmanlı Basra'sına yardım etti.", yer_id:"Basra" },

{ taraflar: ["umman", "ingiltere"], kimlik:"m-014332","toprak":false,  t:"1798-01-18", b:"İngiltere ile 'kavilnâme' — Maskat'ta İngiliz temsilciliği açıldı", tur:"antlasma",
  onem:4, dunya:2, kapsam:"dis", etiket:["antlasma","diplomasi","konu-diplomasi"],
  yer_id:"Maskat",
  d:"Uman ile İngiltere arasında imzalanan 'kavilnâme' adlı anlaşmayla İngilizler Maskat'ta ilk temsilciliklerini açtı; bu, imametin bir sonraki yüzyıl boyunca giderek derinleşecek İngiliz bağımlılığının başlangıç noktasıydı.",
  kaynak:"TDV `uman`: 18 Ocak 1798: İngiltere ile kavilnâme adlı anlaşma imzalandı, İngilizler Maskat'ta temsilcilik açtı." },

{ kimlik:"m-014462","toprak":false,  taraflar:["umman"], t:"1804-01-01", b:"Saîd b. Sultân tahta çıktı", tur:"hukumdar",
  onem:4, dunya:2, kapsam:"ic", etiket:["hukumdar","konu-hanedan"],
  yer_id:"Maskat",
  d:"Babasının deniz savaşında ölümü üzerine on üç yaşındaki Saîd b. Sultân, kardeşi Sâlim'le birlikte Uman, Basra körfezi adaları ve Zengibar topraklarını yönetmeye başladı — elli iki yıl sürecek ve Uman'ı bir Hint Okyanusu ticaret imparatorluğuna dönüştürecek bir hükümdarlığın başlangıcı.",
  kaynak:"TDV `said-b-sultan`: 1804 - Babasının deniz savaşında ölümünün ardından tahta çıktı; Uman, Basra körfezi adaları ve Zengibar topraklarını kardeşi Sâlim'le birlikte yönetti." },

{ kimlik:"m-014511","toprak":false,  odak_yer:["Nizva"], taraflar:["umman"], t:"1806-01-01", b:"Kuzeni Bedr b. Seyf bertaraf edildi", tur:"siyaset",
  onem:2, dunya:1, kapsam:"ic", etiket:["siyaset","konu-siyasi"],
  yer_id:"",
  d:"Suûdîler'in desteklediği kuzeni Bedr b. Seyf'i bertaraf ederek Saîd b. Sultân kendi iktidarını sağlamlaştırdı — Uman'ın kuzey Arabistan'daki Vehhâbî nüfuzuyla ilk doğrudan sürtüşmelerinden biri.",
  kaynak:"TDV `said-b-sultan`: 1806 - Suûdîler'in desteklediği kuzeni Bedr b. Sayf'ı bertaraf ederek iktidarını sağlamlaştırdı." },

{ kimlik:"m-014868","toprak":false,  odak_yer:["Nizva"], taraflar:["umman"], t:"1821-01-01", b:"Kardeşi Sâlim'in ölümüyle tek hükümdar oldu", tur:"hukumdar",
  onem:2, dunya:1, kapsam:"ic", etiket:["hukumdar","konu-kisiler","konu-hanedan"],
  yer_id:"",
  d:"On yedi yıl süren ortak yönetimin ardından kardeşi Sâlim'in ölümüyle Saîd b. Sultân, Uman ve Zengibar topraklarının tek hâkimi oldu.",
  kaynak:"TDV `said-b-sultan`: 1821 - Kardeşi Sâlim'in ölümüyle tek hükümdar oldu." },

{ kimlik:"m-014932","toprak":false,  taraflar:["umman"], t:"1824-01-01", b:"Hac ziyareti — Kavalalı Mehmed Ali Paşa tarafından ağırlandı", tur:"antlasma",
  onem:2, dunya:1, kapsam:"dis", etiket:["diplomasi","din","konu-diplomasi","konu-din"],
  
  d:"Saîd b. Sultân hac için Hicaz'a gitti ve orada Mısır valisi Kavalalı Mehmed Ali Paşa tarafından ağırlandı — Uman hükümdarının Osmanlı sistemi içindeki en yüksek rütbeli bir figürle doğrudan temasının nadir örneklerinden biri.",
  kaynak:"TDV `uman`: 1824: Saîd b. Sultân hac yaptı; Muhammed Ali Paşa tarafından onurlandırıldı.", yer_id:"Mekke" },

{ kimlik:"m-015024", taraflar:["umman"], t:"1828-01-01", b:"Zengibar'a yerleşti", tur:"siyaset",
  onem:3, dunya:2, kapsam:"dis", etiket:["siyaset","ekonomi","konu-siyasi","konu-ekonomi"],
  
  d:"Saîd b. Sultân, fildişi ve köle ticaretinin merkezi olan Zengibar'ın stratejik önemini fark ederek burada uzun süreli ikamete başladı — hanedanın ağırlık merkezinin Arap yarımadasından Doğu Afrika'ya kaymasının başlangıcı.",
  kaynak:"TDV `said-b-sultan`: 1828 - Zengibar'a taşındı, fildişi ve köle ticareti için önemli bir merkez olarak tanıdı.", yer_id:"Zanzibar (Zengibar)" },


{ kimlik:"m-015303","toprak":false,  taraflar:["umman"], t:"1840-01-01", b:"Zengibar resmen başkent ilan edildi", tur:"hukumdar",
  onem:4, dunya:2, kapsam:"dis", etiket:["idari","siyaset","konu-siyasi","konu-idari","konu-hanedan"],
  
  d:"Saîd b. Sultân, Zengibar'ı resmî başkent ilan ederek nüfuzunu Mogadişu'dan Cape Delgado'ya kadar genişletti — bu tarihten sonra Uman/Zengibar imparatorluğunun ağırlık merkezi kalıcı olarak Afrika'ya taşındı ve on altı yıl sonraki bölünmenin zemini hazırlandı.",
  kaynak:"TDV `said-b-sultan`: 1840 - Zengibar'ı resmî başkent ilan etti; Mogadişu'dan Cape Delgado'ya nüfuz genişletti.", yer_id:"Zanzibar (Zengibar)" },

{ kimlik:"m-015503","toprak":false,  taraflar:["umman"], t:"1850-01-01", b:"Osmanlı'nın Cidde valisi Hasib Paşa'yı ziyaret etti", tur:"antlasma",
  onem:2, dunya:1, kapsam:"dis", etiket:["diplomasi","konu-diplomasi"],
  
  d:"Saîd b. Sultân, Osmanlı'nın Cidde valisi Hasib Paşa'yı ziyaret ederek Kızıldeniz'in iki yakasındaki güç merkezleri arasında nadir bir doğrudan temas daha kurdu.",
  kaynak:"TDV `uman`: '1850’de tekrar hacca giden Seyyid Saîd, Osmanlı Devleti’nin Cidde Valisi Hasib Paşa’yı ziyaret etti ( BA , I.HR, 72/3488).'", yer_id:"Cidde" },

{ taraflar: ["umman", "umman-zengibar"], kimlik:"m-015601","toprak":true,  t:"1856-01-01", b:"Saîd b. Sultân'ın ölümü — ülke Maskat ve Zengibar arasında bölündü", tur:"bolunme",
  onem:5, dunya:3, kapsam:"dis", etiket:["bolunme","olum","konu-siyasi","konu-kisiler"],
  yer_id:"",
  d:"Elli iki yıllık hükümdarlığın ardından Saîd b. Sultân Maskat'tan Zengibar'a deniz yolculuğu sırasında öldü ve Zengibar'a gömüldü. Mirası oğulları arasında bölündü: Mâcid Zengibar'da, Süveynî (Thuwaini) Maskat'ta kaldı — Uman ve Zengibar'ın iki ayrı devlete dönüşme sürecinin fiilî başlangıcı.",
  kaynak:"TDV `uman`: 1856: Saîd b. Sultân'ın ölümüyle ülke, Zengibar'da kalan oğlu Mâcid ile Maskat'ta kalan oğlu Süveynî arasında paylaştırıldı. · TDV `said-b-sultan`: 'Uman, Hürmüz Boğazı ve Doğu Afrika tarihinde önemli bir rol oynayan Bû Saîd hânedanının en başarılı sultanı sayılan Saîd b. Sultân 1856 yılında Maskat’tan Zengibar’a gitmek için çıktığı deniz yolculuğu sırasında vefat etti ve hânedanın Zengibar’daki kabristanına gömüldü.'", kapsam_genis:true, odak_yer:["Zanzibar (Zengibar)","Maskat"], ic_not_ikiz:"AFRIKA-3112 birleştirme: umman-zengibar künyesindeki 1856-10-19 «Said bin Sultan'ın ölümüyle Umman ve Zengibar iki ayrı sultanlığa bölündü» kaydı aynı olaydı, buraya alındı. Birleşen kaydın günü 1856-10-19 idi. sayısal/özel ad taşıyan ek bilgi yalnız Vikipedi, Britannica, basın ya da kaynaksız; metne alınmadı: ölüm günü 19 Ekim 1856 (birleşen kayıt kaynaksızdı; TDV «said b. sultân» 31.12.2026'da 403, okunmadı). Kalan kaydın yıl günü korundu; borç." },

{ taraflar: ["umman", "umman-zengibar"], kimlik:"m-015754","toprak":true,  t:"1862-01-01", b:"Zengibar ve Uman ayrı devletler olarak tanındı", tur:"antlasma",
  onem:4, dunya:2, kapsam:"dis", etiket:["antlasma","bolunme","konu-siyasi","konu-diplomasi"],
  yer_id:"Nizva",
  d:"İngiltere, Fransa ve Almanya'nın ortak kararıyla Zengibar ve Uman birbirinden tamamen bağımsız iki ayrı devlet olarak resmen tanındı — 1856'daki fiilî bölünme, altı yıl sonra uluslararası hukuken de kesinleşti.",
  kaynak:"TDV `uman`: 1862: İngiltere, Fransa ve Almanya'nın kararıyla Zengibar ve Uman birbirinden bağımsız iki ayrı devlet olarak tanındı.", kapsam_genis:true },

{ kimlik:"m-015843","toprak":false,  taraflar:["umman"], t:"1866-01-01", b:"Sultan Süveynî, oğlu Salim tarafından öldürüldü", tur:"olum",
  onem:2, dunya:1, kapsam:"ic", etiket:["olum","siyaset","taht-kavgasi","konu-siyasi","konu-kisiler","konu-hanedan"],
  yer_id:"Maskat",
  d:"Maskat kolunun hükümdarı Süveynî, kendi oğlu Sâlim tarafından öldürüldü — hanedanın Maskat şubesindeki iç istikrarsızlığın bir başka örneği.",
  kaynak:"TDV `uman`: 1866: Sultan Thuwaini murdered by son Salim." },

{ kimlik:"m-015897","toprak":false,  odak_yer:["Nizva"], taraflar:["umman"], t:"1868-01-01", b:"Azzam b. Kays, Bû Saîd hattından son imam oldu", tur:"hukumdar",
  onem:2, dunya:1, kapsam:"ic", etiket:["hukumdar","din","konu-hanedan","konu-din"],
  yer_id:"",
  d:"Azzam b. Kays'ın imamet makamına gelmesiyle Bû Saîd hattından gelen son İbâdî imam tahta çıktı; bu tarihten sonra Maskat sultanlığı fiilen dünyevi bir monarşiye dönüşecekti.",
  kaynak:"TDV `uman`: 1868: Azzam b. Kays becomes last imam from Bu Said line." },

// ═══════════════════════ BENÎ HÂLİD EMİRLİĞİ (LAHSA) (1670-1830) ═══════

{ taraflar: ["osmanli"], kimlik:"m-011135", es_madde:"m-011170","toprak":true,  t:"1547-01-01", b:"Osmanlı, Lahsa'yı Basra beylerbeyiliğine bağladı", tur:"isgal",
  onem:2, dunya:1, kapsam:"dis", etiket:["idari","osmanli","konu-askeri","konu-idari"],
  
  d:"Osmanlı Devleti, doğu Arabistan'daki Lahsa (el-Hasâ) bölgesini idari olarak Basra beylerbeyiliğine bağladı — bu, Benî Hâlid emirliğinin 1670'te bu topraktan Osmanlı'yı çıkarana kadar sürecek ilk doğrudan Osmanlı idaresi dönemidir.",
  kaynak:"TDV `lahsa`: 1547: Osmanlı Devleti bölgeyi Basra beylerbeyiliğine bağladı.", yer_id:"Lahsa" },

{ taraflar: ["osmanli"], kimlik:"m-011238", es_madde:"m-011170","toprak":false,  t:"1553-01-01", b:"Lahsa beylerbeyiliğe yükseltildi", tur:"idari",
  onem:2, dunya:1, kapsam:"dis", etiket:["idari","konu-idari"],
  
  d:"Lahsa'nın idari statüsü beylerbeyiliğe yükseltildi ve yerel Âl-i Hamîd kabilesi yönetimde söz sahibi oldu — Osmanlı'nın bölgeyi doğrudan değil yerel aracılar üzerinden yönetme eğiliminin bir örneği; bu eğilim on yedi yıl sonra Benî Hâlid'in bağımsızlığını ilan etmesini kolaylaştıracaktı.",
  kaynak:"TDV `lahsa`: 1553 sonrası: Lahsâ beylerbeyiliğe yükseltildi; Âl-i Hamîd kabilesi yönetimde.", yer_id:"Lahsa" },

{ taraflar: ["benihalid"], "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] devletler.js `benihalid` künyesi (TDV `lahsa` + akademik kaynak karışımı, künyenin kendi notunda belirtilmiş); TDV `lahsa` maddesi bu spesifik olayı doğrudan içermiyor (taneciklik boşluğu).", kimlik:"m-012724","toprak":true,  t:"1670-01-01", b:"Berrâk b. Guraybir, Hufuf'u alarak Benî Hâlid emirliğini kurdu", tur:"kurulus",
  onem:5, dunya:2, kapsam:"ic", etiket:["kurulus","toprak-kazanc","konu-askeri","konu-siyasi"],
  
  d:"Berrâk b. Guraybir, Lahsa'nın merkezi Hufuf'u ele geçirip Osmanlı idaresine son vererek bedevi Benî Hâlid emirliğini kurdu.", ic_not_d:"bu, devletler.js'teki `benihalid` künyesinin f: alanıdır. TDV'nin `lahsa` maddesinde bu kuruluş olayı doğrudan anlatılmıyor — devletler.js'in kendi araştırdığı bilgiye güvenilerek DEVRALINDI.",
  kaynak:"atlasın benihalid kaydı (TDV `lahsa` + akademik kaynak karışımı); TDV `lahsa` maddesi bu spesifik olayı doğrudan içermiyor (taneciklik boşluğu).", yer_id:"Lahsa" },

{ taraflar: ["benihalid"], kimlik:"m-012963","toprak":false,  t:"1691-01-01", b:"Muhammed b. Berrâk, Necid'e akınlarını sürdürdü", tur:"toprak-kazanc",
  onem:2, dunya:1, kapsam:"dis", etiket:["savas","konu-askeri"],
  yer_id:"Katîf",
  d:"Kurucunun oğlu Muhammed, emirliğin nüfuzunu iç Necid'e doğru akınlarla genişletmeye devam etti — Benî Hâlid'in bölgesel bir güç olarak konumunu pekiştiren bir dönem.",
  kaynak:"TDV İslâm Ansiklopedisi, «halid-beni-halid» (islamansiklopedisi.org.tr/halid-beni-halid) [yalnız yıl teyitli; gün teyitsiz]", ic_not:"1691 Muhammed b. Berrâk'ın ölüm yılıdır; Berrâk'ın ölümünden (1680) sonra Muhammed ölümüne kadar Necid'e sefer düzenledi (TDV halid-beni-halid). Tarih değiştirilmedi.", kapsam_genis:true },


{ taraflar: ["benihalid"], kimlik:"m-013650","toprak":false,  t:"1752-01-01", b:"Süleyman el-Hamîdî tahttan indirildi — iç çekişmeler başladı", tur:"bolunme",
  onem:3, dunya:1, kapsam:"ic", etiket:["bolunme","siyaset","taht-kavgasi","konu-siyasi","konu-darbe","konu-hanedan"],
  
  d:"Emirin tahttan indirilmesiyle Benî Hâlid içinde taht kavgaları başladı; bu iç zayıflama, kırk üç yıl sonra Suûdî ilhakının önünü açan etkenlerden biri olacaktı.",
  kaynak:"TDV İslâm Ansiklopedisi, «halid-beni-halid» (islamansiklopedisi.org.tr/halid-beni-halid) [yalnız yıl teyitli; gün teyitsiz]", yer_id:"Lahsa" },


{ taraflar: ["benihalid", "misir-kavalali"], kimlik:"m-014819","gun":"1818 (gün bilinmiyor)","toprak":false,  t:"1818-09-09", b:"İbrâhim Paşa'nın Vehhâbî seferinin ardından emirlik geçici olarak yeniden kuruldu", tur:"toprak-kazanc",
  onem:4, dunya:2, kapsam:"dis", etiket:["toprak-kazanc","savas","konu-askeri"],
  
  d:"Kavalalı Mehmed Ali Paşa'nın oğlu İbrâhim Paşa'nın I. Suûdî Devleti'ni yıkan büyük seferi sonrası Suûdî liderleri idam edilince, Mâcid ve Muhammed kardeşler Lahsa'ya girip Osmanlı padişahı adına hutbe okutarak Benî Hâlid emirliğini geçici olarak yeniden kurdu.",
  kaynak:"bulunamadı", ic_not:"kaynakta bulunamadı; TDV «lahsa» metni bu bilgileri (Mâcid ve Muhammed kardeşlerin Lahsa'ya girip hutbe okutması, emirliğin yeniden kurulması) taşımıyor (genel koordinatör denetimi 01.01.2027), TDV atfı çıkarıldı; TDV halid-beni-halid okunmadı. Borç: duzelt2_borc. · TOPRAK1-0101: E46: olay İbrâhim Paşa seferinden sonradır; 1 Ocak yer tutucusu seferden önceye düşüyordu. Gün Lahsa kaydının kırılma günüdür, olayın kendi günü bulunamadı.", yer_id:"Lahsa" },

{ taraflar: ["benihalid"], kimlik:"m-015075","toprak":true, yer_id:"Lahsa",  t:"1830-01-01", b:"Mâcid el-Ureyyir'in ölümü — emirlik kesin olarak sona erdi", tur:"son",
  onem:5, dunya:2, kapsam:"ic", etiket:["olum","son","konu-siyasi","konu-kisiler"],
  
  d:"Mâcid el-Ureyyir'in Aklâ savaşında ölmesiyle Lahsa, II. Suûdî Devleti'nin (Necid Emirliği) denetimine geçti ve Benî Hâlid emirliği 160 yıllık varlığının ardından kesin olarak sona erdi.",
  kaynak:"bulunamadı", ic_not:"kaynakta bulunamadı; TDV «lahsa» metni bu bilgileri (1830 Aklâ savaşı, Mâcid el-Ureyyir'in ölümü) taşımıyor (genel koordinatör denetimi 01.01.2027), TDV atfı çıkarıldı; TDV halid-beni-halid okunmadı. TEYİTSİZ. Borç: duzelt2_borc." }

];
