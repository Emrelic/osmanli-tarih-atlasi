// ============================================================================
// YERLEŞİM — HİNT PRENSLİKLERİ, 12 Eylül 2026 (KITA 8)
// ============================================================================
// data/yerlesimler.js ile AYNI ŞEMA. Alan sözlüğü: VERI-YAPISI.md.
//
// ---------------------------------------------------------------------------
// 🔴 BU DOSYA BUGÜN HİÇBİR YERDEN OKUNMUYOR — ve bu KASITLI BİR BEYANDIR
// ---------------------------------------------------------------------------
// Sevk (M-3553) yalnız `index.html` ayağını uyardı. ÖLÇTÜM, İKİNCİ bir ayak
// daha var ve haritayı asıl O belirliyor:
//     grep hint0912 arac/girdi.py   → BOŞ   ⇒ MOTOR bu dosyayı okumuyor
//     grep hint0912 index.html      → BOŞ   ⇒ TARAYICI bu dosyayı okumuyor
// `CLAUDE.md §5`: *"HANGİ DOSYA CANLI — tek doğru kaynak `arac/girdi.py`
// `GIRDI_DOSYALARI`."* İki satır da BENİM DOSYAM DEĞİL (§7), yazmadım.
// ⇒ Teslimde açıkça bildiriliyor (`D099`: hiçbir aletin glob'una girmeyen
//   artefakt, yapılmamış olmakla aynı sonucu verir).
//
// ---------------------------------------------------------------------------
// 🔴 VE SEVKİN ÖNCÜLÜ ÜÇTE ÜÇ ÇÜRÜDÜ — dört noktadan ÜÇÜ ZATEN VARDI
// ---------------------------------------------------------------------------
// Sevk: *"dört prenslik başkentinin HİÇBİRİNİN noktası yok ... → 0 kayıt"*.
// `denetim/ARAC-NORMAL-0903.py` normalleştiricisiyle ve AYRICA konum ekseniyle
// ölçüldü (`D054` · `D066`):
//     Gvalyar (Gwalior)   ZATEN VAR   0,0 km   yerlesimler_asya.js
//     İndor (Indore)      ZATEN VAR   0,1 km   yerlesimler_asya.js
//     Kolhapûr            ZATEN VAR   0,0 km   yerlesimler_asya.js
//     Baroda / Vadodara   YOK         en yakın 41,6 km (Çampâner)   ← TEK GERÇEK EKSİK
// ⇒ Dördü de yazılsaydı ÜÇ MÜKERRER nokta doğardı (`D002`).
//
// ⚠️ VE AD EKSENİ TEK BAŞINA YETMEDİ: atlas onları "Gvalyar (Gwalior)" ve
// "İndor (Indore)" diye PARANTEZLİ ÇİFT ADLA yazmış; normalleştirilmiş ad
// eşleşmesi ikisini de KAÇIRDI, KONUM ekseni yakaladı. `D054`in bir kademe
// ötesi: normalleştirici gerekli ama YETERLİ DEĞİL.
//
// ---------------------------------------------------------------------------
// 🔴 ASIL EKSİK NOKTA DEĞİL, DÖNEM — dört künyenin DÖRDÜ DE veride 0 KEZ
// ---------------------------------------------------------------------------
//     gvalyar 0 · indor 0 · kolhapur 0 · baroda 0  dönem (bütün atlas tarandı)
// Mevcut üç noktanın zinciri `maratha` ile 1923-10-29'a kadar gidiyor:
//     Gvalyar   … 1784-01-01 → 1923-10-29  maratha
//     İndor     … 1732-01-01 → 1923-10-29  maratha
//     Kolhapûr  … 1659-01-01 → 1923-10-29  maratha
// ⇒ O üç künyenin haritada görünmesi için gereken şey NOKTA DEĞİL, bu
//   `maratha` dönemlerinin BÖLÜNMESİ. Ve o kayıtlar `yerlesimler_asya.js`te,
//   yani BENİM DOSYAM DEĞİL (`§7`) — teklif teslim raporunda, YAZILMADI.
// 🟢 Künye ✓ (devletler.js) · renk ✓ (renkler.py:3144-3149) · nokta 3/4 ✓
//    EKSİK HALKA YALNIZ DÖNEM.
// ============================================================================

window.YERLESIMLER_HINT0912 = [

// ── BARODA (VADODARA) — Gaikvad hanedanının başkenti ────────────────────────
// KONUM: 22,3072°K / 73,1812°D (Vadodara şehir merkezi).
// KADEME k:2 (eyalet merkezi) — gerekçe: Maratha Konfederasyonu'nun dört büyük
//   üye devletinden birinin başkenti. Komşu emsal: Ahmedâbâd k:2 · Sûrat k:3 ·
//   Kanbâyet k:3 · Çampâner k:4. SEÇİMDİR, ölçüm değil.
// ZİNCİR: komşuların zinciri emsal alındı (`D084` — komşusunun kullandığı günü
//   kullanmak kendi gününü seçmekten dayanaklıdır). Kanbâyet · Broaç · Sûrat
//   üçü de: racput → delhi-sultanligi (1304) → gucerat-sultanligi (1407) →
//   babur-imparatorlugu (1573-02-26). Baroda'da yalnız SON halka farklı.
// 🔴 1407 seçildi, 1484 DEĞİL: 1484 Çampâner'in KENDİ fetih günü (Mahmud
//   Begada), yere özgü; 1407 Gucerât Sultanlığı'nın kuruluşu ve üç komşunun
//   üçü de onu kullanıyor.
{ ad:"Baroda (Vadodara)", kur:"0812-01-01", kesinlik:"yil", neden:"ILK-GECIS-1118 (sahne kuralı, Emre 18 Kasım 2026) · Şırnak kalıbı: kur: KURULUŞ DEĞİL, İLK YAZILI TANIK — haritada görünme için ALT SINIR; yerleşim daha önce var olmuş olabilir, kaynak bunu dışlamıyor. Tanık: En eski kayıt 812 tarihli bir bağış belgesidir: Ankottaka'ya bağlı Vadapadraka köyü. — Encyclopaedia Britannica, Vadodara <https://www.britannica.com/place/Vadodara-India> · Not: Ankottaka (Akota) daha eski yerleşim; 10. yy'da Vadapadraka onu geride bıraktı.", tur:"sehir", lat:22.3072, lon:73.1812, g:0, k:2, d:[],
  // 🔴 DİKKAT — BU DEĞER TEK BİR DİZGİDİR, SATIRLAR `+` İLE BİRLEŞİR.
  // İlk yazımda satırları YAN YANA koymuştum (`"a" "b"`); o PYTHON/C
  // sözdizimidir, JavaScript'te SyntaxError'dır ve dosya hem tarayıcıda hem
  // motorda ÇÖKTÜ. 1.MURAT yakaladı (M-3564). Ders: bir dosyayı YAZMAK, onun
  // AYRIŞTIRILABİLDİĞİNİ göstermez — bu, aşağıdaki "iki ayak" uyarısının
  // ÜÇÜNCÜ ayağı ve en temeli.
  kaynak:"TDV `hindistan` (HTTP 200, gövde okundu): hânedan listesinde " +
         "\"Gaikwar hânedanı (1721-1858)\" — künyenin f:1721 YILI DOĞRULANDI. " +
         "⚠️ GÜN TDV'de YOK, `1721-01-01` §4'ün 'yıl biliniyor, gün bilinmiyor' " +
         "yazımıdır. ⚠️ 1858 bir HÂNEDAN LİSTESİ aralığıdır (Şirket idaresinin " +
         "sonu), atlasın 1923-10-29'u ise PENCERE SONUDUR — ikisi de bir " +
         "'yıkılış' iddiası DEĞİLDİR. 🔴 TDV `baroda` ve `vadodara` slugları " +
         "302 ÖLÜ. 🔴 TDV `gucerat` (200) 'Baroda'yı ANIYOR ama modern sanayi " +
         "şehri olarak ve bibliyografyada — KÜNYEYİ DESTEKLEMİYOR (§4 tuzak ⑧: " +
         "ad gövdede geçiyor ≠ gövde onu tarihliyor). 📌 Ve 'Gaikvad' araması " +
         "TDV'de BOŞ döner; madde Gaikwar yazıyor — §4'ün Türkçe yazım " +
         "ekseni, bu turda beni de ısırdı.",
  s:[{"f":"1281-01-01","t":"1299-01-01","d":"racput"},{"f":"1299-01-01","t":"1407-01-01","d":"delhi-sultanligi","kaynak":"K. S. Lal, History of the Khaljis (1950; archive.org history-of-the-khaljis-k.-s.-lal, okundu), s. 83-86: ordu Delhi'den 24 Şubat 1299'da çıktı, Patan alındı, Nusret Han Kanbâyet'e yürüdü; W. Haig (ed.), The Cambridge History of India III: Turks and Afghans (Cambridge 1928; archive.org in.ernet.dli.2015.76553, okundu) s. 100 · GASYA-0101: 1304 → 1299 (yıl); kentin kendi adıyla tarihli tanığı yok, eyalet merkezi Patan izlendi · BEYANLI YAKLAŞIKLIK · önceki: DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin kapanış kırılmasını anlatan kronoloji maddesi «Gucerat Sultanlığı Wadhwan'yi Delhi Sultanlığı'dan devraldı — Wadhwan» (1407-01-01, taraf kolu) kaynağı — The Imperial Gazetteer of India, vol. VIII, Oxford 1908, «Bombay Presidency: History», s. 282-285 (archive.org dli.ernet.11615): “Zafar Khan ... was left more and more to himself ... and finally assumed the title of king in 1407” ; Gazetteer of the Bombay Presidency, vol. VIII: Kathiawar, Bombay 1884 (archive.org in.ernet.dli.2015.281422), Wadhwan maddesi: Wadhwan parganası Gucerat padişahı Ahmed … · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil","kesinlik":{"f":"yil"}},{f:"1407-01-01", t:"1573-02-26", d:"gucerat-sultanligi",kaynak:"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin açılış kırılmasını anlatan kronoloji maddesi «Gucerat Sultanlığı Wadhwan'yi Delhi Sultanlığı'dan devraldı — Wadhwan» (1407-01-01, taraf kolu) kaynağı — The Imperial Gazetteer of India, vol. VIII, Oxford 1908, «Bombay Presidency: History», s. 282-285 (archive.org dli.ernet.11615): “Zafar Khan ... was left more and more to himself ... and finally assumed the title of king in 1407” ; Gazetteer of the Bombay Presidency, vol. VIII: Kathiawar, Bombay 1884 (archive.org in.ernet.dli.2015.281422), Wadhwan maddesi: Wadhwan parganası Gucerat padişahı Ahmed … · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil"},{f:"1573-02-26", t:"1721-01-01", d:"babur-imparatorlugu"},{f:"1721-01-01", t:"1949-05-01", d:"baroda"},{f:"1949-05-01",t:"2000-12-31",d:"hindistan-cumhuriyeti",kaynak:"Britannica India; Baroda 1 Mayis 1949'da Bombay Eyaleti'ne katildi"}] },

];
