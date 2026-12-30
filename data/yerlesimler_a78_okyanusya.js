// ======================================================================
// A-OKYANUSYA-0078 — 1923 A katmanı: Yeni Gine · Pasifik adaları ·
// Yeni Zelanda · Tazmanya · Avustralya iç kesimi
// şartname: oturumlar/BITIR-1923-0078.md · sınav: denetim/A-OKYANUSYA-0078-sina.py
// ölçüm: denetim/A-OKYANUSYA-0078-olc.py · rapor: denetim/A-OKYANUSYA-0078.md
//
// KURAL: kuruluşu kaynakta olan istasyon → `kur:` = o gün/yıl, `s:` kur'dan.
// Kuruluşu BULUNAMAYAN ama sömürge öncesinde de var olan yer → `kur:` YAZILMAZ,
// sömürge öncesi `kasitli_bosluk` + `bos:"veri-yok"` (kaynak susuyor),
// emsal: Port Moresby / Madang (yerlesimler_emilme.js).
// 📌 Koordinatlar gazete (OSM/Nominatim, standart gazetteer) değerleridir —
// KAYNAKLI DEĞİL; tarihler kaynaklıdır. 8 nokta (Tarawa, Kavieng, Greymouth,
// Port Hedland, Thursday Island, Weipa, Funafuti, Hokitika, Jaluit) denetle.py kara
// maskesi önerisine 0,5–3,8 km kaydırıldı.
// ======================================================================

window.YERLESIMLER_A78_OKYANUSYA = [

// --------------------------------------------------------------------
// YENİ GİNE — Hollanda kesimi
// --------------------------------------------------------------------

{ ad:"Merauke", tur:"liman", lat:-8.4932, lon:140.4018, g:1, k:1,
  kur:"1902-02-12",
  kaynak:"J. Kroesen raporu 'Merauke, den 25sten Februari 1902', yeniden basım: A. Overweel, Irian Jaya Source Materials No. 13 (Leiden, 1995), papuaerfgoed.org/sites/default/files/collectie/files/2004-10/Overweel_1995_Topics_13.pdf — gemi 11 Şubat'ta Merauke nehri ağzına demirledi, \"waarbinnen het schip tegen den middag van den volgenden dag … geloodst werd\" (ertesi gün öğlene doğru kurulacak yere çekildi); kışlalara 13'ünde girildi. ⚠️ 12 Şubat kuruluş seferinin YERE VARDIĞI gündür; rapor ayrı bir resmî kuruluş günü vermiyor.",
  s:[{f:"1902-02-12",t:"1945-09-02",d:"hollanda-dogu-hint"},{f:"1945-09-02",t:"1949-12-27",d:"hollanda-dogu-hint",kaynak:"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin kapanış kırılmasını anlatan kronoloji maddesi «Hollanda Doğu Hint Adaları'nın egemenliği Endonezya Birleşik Devletleri'ne devredilir; Batavia, Surabaya, Padang, …» (1949-12-27, taraf kolu) kaynağı — TDV İslâm Ansiklopedisi, 'Endonezya' (islamansiklopedisi.org.tr/endonezya) — «Böylece yaklaşık 350 yıl devam eden sömürge dönemi fiilen sona ermiş oldu (27 Aralık 1949).» · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil"},{f:"1949-12-27",t:"1962-10-01",d:"hollanda",kaynak:"Hollanda Yeni Ginesi (Batı Yeni Gine) 1949-12-27 Lahey devrine DAHİL EDİLMEDİ, Hollanda Krallığı idaresinde kaldı: Round Table Conference Hague 1949 devir metni Batı Yeni Gine statüsünü bir yıl içinde müzakereye bıraktı; New York Antlaşması 15 Ağustos 1962 (UNTS vol. 437 I-6311). Hollanda Doğu Hint künyesi 1949-12-27'de kapandığı için pencere sahibi d:hollanda. UMIT 1115c okyanusya."},{f:"1962-10-01",t:"1963-05-01",d:"untea",kaynak:"UNTEA 1962-10-01..1963-05-01: BM UNSF tarihçesi peacekeeping.un.org/mission/past/unsfbackgr.html ; New York Antlaşması 15 Ağustos 1962, UNTS 437 I-6311; künye untea.",ic_not:"BM geçici idaresi (işgal ya da egemenlik devri değil); beyanlı yaklaşıklık. Gün dayanağı: John Saltford (https://resources.huygens.knaw.nl/papoeawestnieuwguinea/papers_pdf/saltford) UNTEA 1 Ekim 1962 - 1 Mayıs 1963. 15 Ağustos 1962 antlaşması ve mutabakatları (UNTS c.437 no.6311-6312) bu günleri kesin belirlemez: güvenlik gücü en geç 1 Ekim 1962, Endonezya'ya devir 1 Mayıs 1963'ten sonra mümkün olan en kısa sürede. d: günü gerekçesi: antlaşma imzada (15 Ağustos 1962) egemenlik devretmiyor (UNTS 6311, md. II ve XXVIII), devir aşamalı; Saltford."},{f:"1963-05-01",t:"2000-12-31",d:"endonezya-cumhuriyeti",kaynak:"Endonezya 1963-05-01: UNTEA idareyi devretti (BM UNSF tarihçesi, peacekeeping.un.org/mission/past/unsfbackgr.html). Önceki pencere kaynağı (Office of the Historian; Britannica Indonesia) 1949-12-27 Endonezya iddiası Batı Yeni Gine için hatalıydı.",ic_not:"Endonezya idaresi 1 Mayıs 1963'te başlar; uluslararası tanınma ayrı olaylardır (2 Ağustos 1969 Act of Free Choice; BM Genel Kurulu'nun 1969'da raporu not etmesi). Gün dayanağı: John Saltford (https://resources.huygens.knaw.nl/papoeawestnieuwguinea/papers_pdf/saltford) UNTEA 1 Ekim 1962 - 1 Mayıs 1963. 15 Ağustos 1962 antlaşması ve mutabakatları (UNTS c.437 no.6311-6312) bu günleri kesin belirlemez: güvenlik gücü en geç 1 Ekim 1962, Endonezya'ya devir 1 Mayıs 1963'ten sonra mümkün olan en kısa sürede. d: günü gerekçesi: antlaşma imzada (15 Ağustos 1962) egemenlik devretmiyor (UNTS 6311, md. II ve XXVIII), devir aşamalı; Saltford."}],
  isg:[{f:"1942-03-09",t:"1945-09-02",d:"meiji-japonya",kesinlik:"yil",kaynak:"isg: dönüşümü (ANTIGRAVITY-1223 M-0021/22/23, Emre tek ölçüt: 1932 sonrası tanınmayan işgal her yerde isg:; de jure sahip s:de sürer, tarihler değişmedi) — JAPON ASKERÎ İŞGALİ (ayrı künye yok; meiji-japonya boyasıyla gösterilir — künye 1868-1947 dönemi kapsar): Hollanda Doğu Hint Adaları: Java'daki Hollanda teslimi (9 Mart 1942, Britannica 'Pacific War'); adalara göre fiilî işgal 1942 Ocak-Mart arası farklı günlerdir — noktaya özgü gün teyitsiz, bölgesel tek tarih. Bitiş 1945-09-02: Tokyo Körfezi'nde teslim belgesi (meiji-japonya künye maddesi); yerel teslimler Eylül 1945'te sürdü. Atlas ufkunda bağımsız 'Japon işgal idaresi' künyesi bulunmadığı için meiji-japonya kullanıldı. · GDA-OKYANUSYA ikinci tur, 29 Ekim 2026"}] },

{ ad:"Fakfak", tur:"liman", lat:-2.9261, lon:132.2961, g:1, k:1,
  kur:"1898-12-01",
  kaynak:"J. Kroesen raporu 'Fakfak, 9 Januari 1899', Overweel 1995 (Irian Jaya Source Materials No. 13): \"Inmiddels werd door den Resident het Bestuur dezer Afdeeling op den 1sten December te Fakfak geïnstalleerd en de Nederlandsche vlag geheschen.\" (1898) — resmî idare kuruluş günü.",
  s:[{f:"1898-12-01",t:"1945-09-02",d:"hollanda-dogu-hint"},{f:"1945-09-02",t:"1949-12-27",d:"hollanda-dogu-hint",kaynak:"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin kapanış kırılmasını anlatan kronoloji maddesi «Hollanda Doğu Hint Adaları'nın egemenliği Endonezya Birleşik Devletleri'ne devredilir; Batavia, Surabaya, Padang, …» (1949-12-27, taraf kolu) kaynağı — TDV İslâm Ansiklopedisi, 'Endonezya' (islamansiklopedisi.org.tr/endonezya) — «Böylece yaklaşık 350 yıl devam eden sömürge dönemi fiilen sona ermiş oldu (27 Aralık 1949).» · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil"},{f:"1949-12-27",t:"1962-10-01",d:"hollanda",kaynak:"Hollanda Yeni Ginesi (Batı Yeni Gine) 1949-12-27 Lahey devrine DAHİL EDİLMEDİ, Hollanda Krallığı idaresinde kaldı: Round Table Conference Hague 1949 devir metni Batı Yeni Gine statüsünü bir yıl içinde müzakereye bıraktı; New York Antlaşması 15 Ağustos 1962 (UNTS vol. 437 I-6311). Hollanda Doğu Hint künyesi 1949-12-27'de kapandığı için pencere sahibi d:hollanda. UMIT 1115c okyanusya."},{f:"1962-10-01",t:"1963-05-01",d:"untea",kaynak:"UNTEA 1962-10-01..1963-05-01: BM UNSF tarihçesi peacekeeping.un.org/mission/past/unsfbackgr.html ; New York Antlaşması 15 Ağustos 1962, UNTS 437 I-6311; künye untea.",ic_not:"BM geçici idaresi (işgal ya da egemenlik devri değil); beyanlı yaklaşıklık. Gün dayanağı: John Saltford (https://resources.huygens.knaw.nl/papoeawestnieuwguinea/papers_pdf/saltford) UNTEA 1 Ekim 1962 - 1 Mayıs 1963. 15 Ağustos 1962 antlaşması ve mutabakatları (UNTS c.437 no.6311-6312) bu günleri kesin belirlemez: güvenlik gücü en geç 1 Ekim 1962, Endonezya'ya devir 1 Mayıs 1963'ten sonra mümkün olan en kısa sürede. d: günü gerekçesi: antlaşma imzada (15 Ağustos 1962) egemenlik devretmiyor (UNTS 6311, md. II ve XXVIII), devir aşamalı; Saltford."},{f:"1963-05-01",t:"2000-12-31",d:"endonezya-cumhuriyeti",kaynak:"Endonezya 1963-05-01: UNTEA idareyi devretti (BM UNSF tarihçesi, peacekeeping.un.org/mission/past/unsfbackgr.html). Önceki pencere kaynağı (Office of the Historian; Britannica Indonesia) 1949-12-27 Endonezya iddiası Batı Yeni Gine için hatalıydı.",ic_not:"Endonezya idaresi 1 Mayıs 1963'te başlar; uluslararası tanınma ayrı olaylardır (2 Ağustos 1969 Act of Free Choice; BM Genel Kurulu'nun 1969'da raporu not etmesi). Gün dayanağı: John Saltford (https://resources.huygens.knaw.nl/papoeawestnieuwguinea/papers_pdf/saltford) UNTEA 1 Ekim 1962 - 1 Mayıs 1963. 15 Ağustos 1962 antlaşması ve mutabakatları (UNTS c.437 no.6311-6312) bu günleri kesin belirlemez: güvenlik gücü en geç 1 Ekim 1962, Endonezya'ya devir 1 Mayıs 1963'ten sonra mümkün olan en kısa sürede. d: günü gerekçesi: antlaşma imzada (15 Ağustos 1962) egemenlik devretmiyor (UNTS 6311, md. II ve XXVIII), devir aşamalı; Saltford."}],
  isg:[{f:"1942-03-09",t:"1945-09-02",d:"meiji-japonya",kesinlik:"yil",kaynak:"isg: dönüşümü (ANTIGRAVITY-1223 M-0021/22/23, Emre tek ölçüt: 1932 sonrası tanınmayan işgal her yerde isg:; de jure sahip s:de sürer, tarihler değişmedi) — JAPON ASKERÎ İŞGALİ (ayrı künye yok; meiji-japonya boyasıyla gösterilir — künye 1868-1947 dönemi kapsar): Hollanda Doğu Hint Adaları: Java'daki Hollanda teslimi (9 Mart 1942, Britannica 'Pacific War'); adalara göre fiilî işgal 1942 Ocak-Mart arası farklı günlerdir — noktaya özgü gün teyitsiz, bölgesel tek tarih. Bitiş 1945-09-02: Tokyo Körfezi'nde teslim belgesi (meiji-japonya künye maddesi); yerel teslimler Eylül 1945'te sürdü. Atlas ufkunda bağımsız 'Japon işgal idaresi' künyesi bulunmadığı için meiji-japonya kullanıldı. · GDA-OKYANUSYA ikinci tur, 29 Ekim 2026"}] },

// --------------------------------------------------------------------
// YENİ GİNE — Papua (İngiliz Yeni Ginesi → Avustralya 1906-09-01)
// --------------------------------------------------------------------

{ ad:"Daru", tur:"liman", lat:-9.0763, lon:143.2092, g:1, k:1,
  kasitli_bosluk:true, bos:"veri-yok",
  neden:"İstasyonun kuruluş yılı BULUNAMADI (Australian Historical Studies 56(4), 2024 makalesinin '1890'da Daru istasyonu' cümlesi yalnız arama özetinde görüldü, gövde okunamadı — dayanak yapılmadı). 1884 öncesi için kaynak susuyor ⇒ veri-yok.",
  kaynak:"1884-11-06 himaye bildirisi (Commodore Erskine, Port Moresby): \"All that portion of the southern shores of New Guinea commencing from the boundary of that portion of the country claimed by the Government of the Netherlands on the 141st meridian of east longitude to East Cape, with all islands adjacent thereto…\" — metin: PNG Ulusal Mahkemesi, In re Era Taora Land (vlex.com/vid/daera-guba-on-behalf-922787798); 1911 Encyclopaedia Britannica 'New Guinea'. Daru (143,2°D) bu kıyıya bitişik adadır. 1906-09-01 Papua'nın Avustralya'ya devri: atlasın Samarai/Port Moresby kayıtlarıyla aynı kırılma.",
  s:[{f:"1884-11-06",t:"1906-09-01",d:"ingiltere",kaynak:"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin kapanış kırılmasını anlatan kronoloji maddesi «Papua Bolgesi Avustralya idaresine devredildi (Papua Kanunu 1905)» (1906-09-01, taraf kolu) kaynağı — IBS No.160 s.3 (\"placed under Australian administration in September 1906\"); Avustralya Parlamentosu Egitim Ofisi (Parliamentary Education Office) - \"1 September 1906\" · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil"},{f:"1906-09-01",t:"1949-07-01",d:"avustralya",kaynak:"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin açılış kırılmasını anlatan kronoloji maddesi «Papua Bolgesi Avustralya idaresine devredildi (Papua Kanunu 1905)» (1906-09-01, taraf kolu) kaynağı — IBS No.160 s.3 (\"placed under Australian administration in September 1906\"); Avustralya Parlamentosu Egitim Ofisi (Parliamentary Education Office) - \"1 September 1906\" · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil"},{f:"1949-07-01",t:"1975-09-16",d:"papua-yeni-gine-avustralya",kaynak:"https://history.state.gov/countries/papua-new-guinea"},{f:"1975-09-16",t:"2000-12-31",d:"papua-yeni-gine",kaynak:"https://history.state.gov/countries/papua-new-guinea"}] },

{ ad:"Kokoda", tur:"sehir", lat:-8.8791, lon:147.7378, g:0, k:0,
  kur:"1904-01-01",
  kaynak:"H. Nelson, C. Ballard, J. Burton vd., Kokoda Track–Brown River Preliminary Social Mapping Study (ANU Enterprise, 2009), png-data.sprep.org: kronolojide \"1904 Kokoda Station established\"; metinde \"Once Kokoda station was established in 1904, the walking track from Sogeri to Kokoda came into regular use.\" YIL hassasiyeti (§4: 1904-01-01). 'Haziran 1904' yalnız web özetlerinde — kullanılmadı.",
  s:[{f:"1904-01-01",t:"1906-09-01",d:"ingiltere",kaynak:"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin kapanış kırılmasını anlatan kronoloji maddesi «Papua Bolgesi Avustralya idaresine devredildi (Papua Kanunu 1905)» (1906-09-01, taraf kolu) kaynağı — IBS No.160 s.3 (\"placed under Australian administration in September 1906\"); Avustralya Parlamentosu Egitim Ofisi (Parliamentary Education Office) - \"1 September 1906\" · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil"},{f:"1906-09-01",t:"1949-07-01",d:"avustralya",kaynak:"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin açılış kırılmasını anlatan kronoloji maddesi «Papua Bolgesi Avustralya idaresine devredildi (Papua Kanunu 1905)» (1906-09-01, taraf kolu) kaynağı — IBS No.160 s.3 (\"placed under Australian administration in September 1906\"); Avustralya Parlamentosu Egitim Ofisi (Parliamentary Education Office) - \"1 September 1906\" · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil"},{f:"1949-07-01",t:"1975-09-16",d:"papua-yeni-gine-avustralya",kaynak:"https://history.state.gov/countries/papua-new-guinea"},{f:"1975-09-16",t:"2000-12-31",d:"papua-yeni-gine",kaynak:"https://history.state.gov/countries/papua-new-guinea"}] },

// --------------------------------------------------------------------
// YENİ GİNE — Alman Yeni Ginesi → Avustralya
// Avustralya kırılması: 1914-09-17 (Herbertshöhe teslim şartları — atlasın
// Rabaul/Madang/Finschhafen kırılması). Kaynak yerin KENDİ işgal gününü
// veriyorsa o gün yazıldı (Kavieng, Kieta, Lorengau) — devletin teslimi ≠
// o yerin alınışı (CLAUDE.md §3.5 "ters yön").
// --------------------------------------------------------------------

{ ad:"Aitape (Eitape)", tur:"liman", lat:-3.1374, lon:142.3475, g:1, k:1,
  kur:"1906-01-01",
  kaynak:"Deutsches Kolonial-Lexikon (H. Schnee ed., 1920), Bd. I, 'Eitape': \"Die Regierungsstation wurde im Jahre 1906 errichtet.\" (archive.org/details/bub_gb_jYszAQAAMAAJ). YIL hassasiyeti. İşgal günü BULUNAMADI (S.S. Mackenzie, The Australians at Rabaul, AWM Resmî Tarih c. X, Holmes'ün 11 Aralık 1914 raporu: \"Other stations will be visited … such as Eitape and Morobe … but there is no immediate hurry\") ⇒ 1914-09-17 teslim günü kullanıldı, bu bir HUKUKÎ gündür, çıkarma günü değil.",
  s:[{f:"1906-01-01",t:"1914-09-17",d:"almanya",kaynak:"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin kapanış kırılmasını anlatan kronoloji maddesi «Avustralya kuvvetleri Alman Yeni Ginesi'ni isgal etti (Rabaul/Toma kapitulasyonu)» (1914-09-17, taraf kolu) kaynağı — Australian War Memorial, Operations against German Pacific territories (awm.gov.au/collection/E84777); AWM, A hundred years on: the AN&MEF (awm.gov.au/articles/blog/australian-naval-and-military-expeditionary-force-100-years) — «Rabaul was occupied, unopposed, by troops from Berrima on 12 September. ... they surrendered German New Guinea on 17 September. | On 17 September terms had been reached … · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil"},{f:"1914-09-17",t:"1949-07-01",d:"avustralya",kaynak:"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin açılış kırılmasını anlatan kronoloji maddesi «Avustralya kuvvetleri Alman Yeni Ginesi'ni isgal etti (Rabaul/Toma kapitulasyonu)» (1914-09-17, taraf kolu) kaynağı — Australian War Memorial, Operations against German Pacific territories (awm.gov.au/collection/E84777); AWM, A hundred years on: the AN&MEF (awm.gov.au/articles/blog/australian-naval-and-military-expeditionary-force-100-years) — «Rabaul was occupied, unopposed, by troops from Berrima on 12 September. ... they surrendered German New Guinea on 17 September. | On 17 September terms had been reached … · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil"},{f:"1949-07-01",t:"1975-09-16",d:"papua-yeni-gine-avustralya",kaynak:"https://history.state.gov/countries/papua-new-guinea"},{f:"1975-09-16",t:"2000-12-31",d:"papua-yeni-gine",kaynak:"https://history.state.gov/countries/papua-new-guinea"}] },

{ ad:"Vanimo", tur:"liman", lat:-2.6817, lon:141.3028, g:0, k:0,
  kasitli_bosluk:true, bos:"veri-yok",
  neden:"Kuruluş yılı BULUNAMADI. S.S. Mackenzie, The Australians at Rabaul (AWM Resmî Tarih c. X), bl. XVIII yerin 1915-16'da var olduğunu gösteriyor: \"from Wanimo (a trading and recruiting outpost of the New Guinea Company) on Angriff's Harbour, a road runs…\". '1918 devriye karakolu' iddiası yalnız içerik çiftliğinde — reddedildi. 1884 öncesi için kaynak susuyor ⇒ veri-yok.",
  kaynak:"Alman dönemi başlangıcı — gün komşudan: Herbertshöhe/Madang kaydı · kaynağı National Library of Australia, 'German colonies in the Pacific' (Almanya 1884'te Kaiser-Wilhelmsland'ı ilhak etti). ⚠️ Komşu 600 km uzakta; aynı ilhak sürecidir ama 'yakın konum' şartı zayıf — kırılma yeni bir tarih ÜRETMEZ, var olanı kullanır. Avustralya: 1914-09-17 teslim günü (hukukî gün).",
  s:[{f:"1884-11-03",t:"1914-09-17",d:"almanya",kaynak:"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin kapanış kırılmasını anlatan kronoloji maddesi «Avustralya kuvvetleri Alman Yeni Ginesi'ni isgal etti (Rabaul/Toma kapitulasyonu)» (1914-09-17, taraf kolu) kaynağı — Australian War Memorial, Operations against German Pacific territories (awm.gov.au/collection/E84777); AWM, A hundred years on: the AN&MEF (awm.gov.au/articles/blog/australian-naval-and-military-expeditionary-force-100-years) — «Rabaul was occupied, unopposed, by troops from Berrima on 12 September. ... they surrendered German New Guinea on 17 September. | On 17 September terms had been reached … · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil"},{f:"1914-09-17",t:"1949-07-01",d:"avustralya",kaynak:"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin açılış kırılmasını anlatan kronoloji maddesi «Avustralya kuvvetleri Alman Yeni Ginesi'ni isgal etti (Rabaul/Toma kapitulasyonu)» (1914-09-17, taraf kolu) kaynağı — Australian War Memorial, Operations against German Pacific territories (awm.gov.au/collection/E84777); AWM, A hundred years on: the AN&MEF (awm.gov.au/articles/blog/australian-naval-and-military-expeditionary-force-100-years) — «Rabaul was occupied, unopposed, by troops from Berrima on 12 September. ... they surrendered German New Guinea on 17 September. | On 17 September terms had been reached … · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil"},{f:"1949-07-01",t:"1975-09-16",d:"papua-yeni-gine-avustralya",kaynak:"https://history.state.gov/countries/papua-new-guinea"},{f:"1975-09-16",t:"2000-12-31",d:"papua-yeni-gine",kaynak:"https://history.state.gov/countries/papua-new-guinea"}] },

{ ad:"Kavieng (Käwieng)", tur:"liman", lat:-2.5815, lon:150.8108, g:1, k:1,
  kur:"1900-01-01",
  kaynak:"Deutsches Kolonial-Lexikon (1920), Bd. I, 'Deutsch-Neuguinea': \"im Jahre 1900 … eine Station eingerichtet, die später den Namen „Käwieng“ erhielt\" (YIL; '30 Haziran 1900' yalnız kaynaksız Vikipedi'de — kullanılmadı). İşgal: S.S. Mackenzie, The Australians at Rabaul (AWM Resmî Tarih c. X), bl. VII: \"The Nusa arrived at Kawieng on the afternoon of October 17th. No opposition was offered to the landing, the British flag was immediately hoisted.\" (1914); kronoloji: \"Oct. 17 – A.N. & M.E.F. occupies New Ireland\".",
  s:[{f:"1900-01-01",t:"1914-10-17",d:"almanya"},{f:"1914-10-17",t:"1949-07-01",d:"avustralya",kaynak:"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin kapanış kırılmasını anlatan kronoloji maddesi «Papua ve Yeni Gine Yasası ile Avustralya idaresindeki Papua ve Yeni Gine Toprakları tek idarî birim olur; Port Moresby, …» (1949-07-01, taraf kolu) kaynağı — legislation.gov.au, Papua and New Guinea Act 1949 (C1949A00009); High Court of Australia, Fishwick v Cleland (1960) 106 CLR 186 · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil"},{f:"1949-07-01",t:"1975-09-16",d:"papua-yeni-gine-avustralya",kaynak:"https://history.state.gov/countries/papua-new-guinea"},{f:"1975-09-16",t:"2000-12-31",d:"papua-yeni-gine",kaynak:"https://history.state.gov/countries/papua-new-guinea"}] },

{ ad:"Kieta", tur:"liman", lat:-6.2167, lon:155.6333, g:1, k:1,
  kur:"1905-01-01",
  kaynak:"Deutsches Kolonial-Lexikon (1920), Bd. I: \"Im Jahre 1905 wurden auch die Salomoninseln in die Verwaltung einbezogen und dort eine Regierungsstation in der Bucht von Kieta … gegründet.\" (YIL). İşgal: S.S. Mackenzie, The Australians at Rabaul (AWM Resmî Tarih c. X), bl. VII: \"Watson's force arrived at Kieta at noon on December 9th … the German colours were hauled down; the British flag was hoisted.\" (1914).",
  s:[{f:"1905-01-01",t:"1914-12-09",d:"almanya"},{f:"1914-12-09",t:"1949-07-01",d:"avustralya",kaynak:"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin kapanış kırılmasını anlatan kronoloji maddesi «Papua ve Yeni Gine Yasası ile Avustralya idaresindeki Papua ve Yeni Gine Toprakları tek idarî birim olur; Port Moresby, …» (1949-07-01, taraf kolu) kaynağı — legislation.gov.au, Papua and New Guinea Act 1949 (C1949A00009); High Court of Australia, Fishwick v Cleland (1960) 106 CLR 186 · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil"},{f:"1949-07-01",t:"1975-09-16",d:"papua-yeni-gine-avustralya",kaynak:"https://history.state.gov/countries/papua-new-guinea"},{f:"1975-09-16",t:"2000-12-31",d:"papua-yeni-gine",kaynak:"https://history.state.gov/countries/papua-new-guinea"}] },

{ ad:"Lorengau (Manus)", tur:"liman", lat:-2.0226, lon:147.2712, g:1, k:1,
  kur:"1911-01-01",
  kaynak:"Deutsches Kolonial-Lexikon (1920), Bd. I: \"Erst 1911 ist dort eine Station und zwar im Osten der Hauptinsel Manus, am Seeadlerhafen, gegründet worden.\" (YIL; istasyonun resmî adı 'Manus'). İşgal: S.S. Mackenzie, The Australians at Rabaul (AWM Resmî Tarih c. X), bl. VII: sefer 19 Kasım'da Rabaul'dan ayrıldı, \"The British flag was hoisted at Lorengau, Nares Harbour\"; sayfa başlığı '18th–21st Nov., 1914'. 🔴 AY hassasiyeti: gün OCR'da okunamadı (18-21 Kasım arası) ⇒ 1914-11-01 AYI kodlar, 'ayın 1'i' değildir (D213).",
  s:[{f:"1911-01-01",t:"1914-11-01",d:"almanya"},{f:"1914-11-01",t:"1949-07-01",d:"avustralya",kaynak:"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin kapanış kırılmasını anlatan kronoloji maddesi «Papua ve Yeni Gine Yasası ile Avustralya idaresindeki Papua ve Yeni Gine Toprakları tek idarî birim olur; Port Moresby, …» (1949-07-01, taraf kolu) kaynağı — legislation.gov.au, Papua and New Guinea Act 1949 (C1949A00009); High Court of Australia, Fishwick v Cleland (1960) 106 CLR 186 · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil"},{f:"1949-07-01",t:"1975-09-16",d:"papua-yeni-gine-avustralya",kaynak:"https://history.state.gov/countries/papua-new-guinea"},{f:"1975-09-16",t:"2000-12-31",d:"papua-yeni-gine",kaynak:"https://history.state.gov/countries/papua-new-guinea"}] },

// --------------------------------------------------------------------
// PASİFİK ADALARI
// --------------------------------------------------------------------

{ ad:"Apia", tur:"liman", lat:-13.8345, lon:-171.7631, g:1, k:1,
  kasitli_bosluk:true, bos:"veri-yok",
  neden:"1889 öncesi Apia için atlasta künye YOK (Berlin Senedi'nden önceki Samoa tek devlet değildi; yıl-yıl kaynaklı sahiplik bulunamadı). 1889-1900 arası `samoa-kralligi` künyesiyle DOLDURULDU (AVUSTRALYA-II, 29 Ekim 2026).",
  kaynak:"Almanya: Te Papa Tongarewa (collections.tepapa.govt.nz/topic/10134): \"hoisting of the imperial German flag at Mulinu'u Peninsula on the island of Upolu in Samoa on March 1, 1900\". Yeni Zelanda: J. Jennings, 'Pacific Islands', 1914-1918-online (International Encyclopedia of the First World War): \"New Zealand troops landed at Matautu, Apia on 29 August 1914 and took control of German (Western) Samoa without a struggle\"; Britannica 'Samoa': manda 1920. ⚠️ 1914-1920 ASKERÎ işgal; atlasın Alman Yeni Ginesi emsali (Rabaul 1914-09-17 `s:`) izlendi — `isg:` mi `s:` mi hükmü koordinatörde.",
  s:[{f:"1889-06-14",t:"1900-03-01",d:"samoa-kralligi",kesinlik:{t:"gun"},kaynak:"Başlangıç 14 Haziran 1889: Berlin Genel Senedi imza günü (Wikisource/Bevans metni; ABD Senatosu GPO 1903 Tutuila). Te Papa Tongarewa, German-Pacific relations: the precolonial period (tepapa.govt.nz) — sayfa AÇILDI: Malietoa Laupepa «recognised as king by the Treaty of Berlin Act in 1889»; Berlin Senedi günü okunamadı (yalnız yıl). Bitiş: Almanya bayrağı 1 Mart 1900 (Te Papa topic/10134)."},{f:"1900-03-01",t:"1914-08-29",d:"almanya"},{f:"1914-08-29",t:"1962-01-01",d:"yeni-zelanda",kaynak:"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin kapanış kırılmasını anlatan kronoloji maddesi «Batı Samoa, Yeni Zelanda vesayetinden çıkıp bağımsız Samoa oldu; Apia başkent olarak bağımsız devlete geçti.» (1962-01-01, yer kolu) kaynağı — Treaty of Friendship between New Zealand and Western Samoa (1 Ocak 1962); UN Trusteeship Council / UNGA Res. 1626 (XVI) · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil"},{f:"1962-01-01",t:"2000-12-31",d:"bagimsiz-samoa",kaynak:"DEVRALMA (DUNYA-1102 D adımı, 2 Kasım 2026): künye bagimsiz-samoa f ucunun kaynağı — UN Photo (media.un.org/photo/en/asset/oun7/oun7638914); UN DHL research guide Western Samoa (research.un.org/en/docs/tc/westernsamoa: A/RES/1626 (XVI), 18 Oct 1961) — «to terminate the United Nations trusteeship in Western Samoa when the territory accedes to independence on 1 January 1962» · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil · önceki kaynak yasak listede, değiştirildi: Britannica 'Samoa'"}] },

{ ad:"Pago Pago", tur:"liman", lat:-14.2755, lon:-170.7048, g:1, k:1,
  kasitli_bosluk:true, bos:"veri-yok",
  neden:"1889 öncesi Tutuila için atlasta künye YOK. 1889-1900 arası `samoa-kralligi` künyesiyle DOLDURULDU (AVUSTRALYA-II, 29 Ekim 2026); 1900-04-17 sonrası `amerikan-samoasi` tek künyedir (eski `abd` 1900-1923 dönemi, pencere-ucu 1923-10-29 yapaylığıydı, kaldırıldı).",
  kaynak:"Library of Congress kaydı: 'Historical sketch of the naval administration of the Government of American Samoa, April 17, 1900–July 1, 1951'; Tutuila ve Aunu'u devir senedi Pago Pago'da \"on the 17th day of April, 1900, immediately prior to the raising of the United States Flag\" imzalandı; Britannica 'Samoa': \"in 1899 the United States annexed eastern Samoa\" (1899 antlaşması, fiilî devir 1900-04-17).",
  s:[{f:"1889-06-14",t:"1900-04-17",d:"samoa-kralligi",kesinlik:{t:"gun"},kaynak:"Başlangıç 14 Haziran 1889: Berlin Genel Senedi imza günü (Wikisource/Bevans metni; ABD Senatosu GPO 1903 Tutuila). Te Papa Tongarewa, German-Pacific relations: the precolonial period — Berlin Senedi 1889 (yalnız yıl); bitiş: Tutuila ve Aunu'u devir senedi 17 Nisan 1900 (Library of Congress kaydı, bkz. kaynak)."},{f:"1900-04-17",t:"2000-12-31",d:"amerikan-samoasi",kaynak:"FRUS 1929 I d855 (history.state.gov); Library of Congress devir senedi 17 Nisan 1900"}] },

{ ad:"Nauru (Yaren)", isg:[{f:"1942-08-26",t:"1945-09-13",d:"meiji-japonya",kaynak:"POSTIT-537: Y. Tanaka, apjjf.org/yuki-tanaka/3441: 22 Ağustos 1942 bombardımanından 'Four days later' çıkarma (gün hesapla) · AWM C190463: 13 Eylül 1945 Avustralya taburu adayı aldı"}], tur:"liman", lat:-0.5471, lon:166.9163, g:1, k:1,
  
  
  kaynak:"N. Viviani, Nauru: Phosphate and Political Progress (ANU Press, 1970; nauru-data.sprep.org/system/files/viviani_1970.pdf): \"On 16 April 1888 the German Emperor proclaimed the inclusion…\" (kâğıt üstünde) · \"It was not until 1 October 1888 that the gunboat Eber could be diverted to land men on Nauru\" · \"incorporation of Nauru into the Imperial German Protectorate of the Marshall Islands on 1 October 1888\" ⇒ fiilî gün 1888-10-01. Teslim: \"The German Administrator formally surrendered on [6] November 1914\" (OCR '(i'; Naval Historical Society of Australia: \"6 November 1914 … the British flag was raised\"). İdare: \"An Australian military officer, Captain Norrie, administered Nauru until a deputy commissioner for the Western Pacific, Mr C. Workman, took over. In December 1917 Mr G. B. Smith-Rewse, a former official in the British Colonial Service, became Administrator and held that position until June 1921.\" ⇒ 1914-1921 İNGİLİZ (Batı Pasifik) idaresi; 1919-07-02 Nauru Adası Antlaşması: \"administered by an Administrator to be appointed by the Australian Government\" ⇒ Avustralya Haziran 1921'den. 🔴 AY hassasiyeti: 1921-06-01 AYI kodlar (D213); yeni yöneticinin günü bulunamadı. Manda 1920-12-17 British Empire'a verildi (egemen İngiliz İmp.; idare Avustralya).",
  s:[{f:"1281-01-01",t:"1888-10-01",d:"nauru-kabileleri",kesinlik:{f:"yuzyil",t:"yil"},kaynak:"ZİNCİR/KÜNYE (D1-KUNYE-1118): `nauru-kabileleri` künyesi (devletler.js; f 1281 ATLAS UFKU, kuruluş yılı DEĞİL). BEYANLI YAKLAŞIKLIK: nokta bir topluluk/halk alanını temsil eder. Önceki beyan gerekçesi: 1888 öncesi Nauru için künye yok; kaynak susuyor."},{f:"1888-10-01",t:"1914-11-06",d:"almanya"},{f:"1914-11-06",t:"1921-06-01",d:"ingiltere"},{f:"1921-06-01",t:"1947-11-01",d:"avustralya",kaynak:"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin kapanış kırılmasını anlatan kronoloji maddesi «Nauru, Avustralya idaresinde BM vesayetine alindi (Yaren)» (1947-11-01, yer kolu) kaynağı — UN General Assembly Resolution 140 (II), 1 November 1947; UN Trusteeship Council, Nauru (un.org) · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil"},{f:"1947-11-01",t:"1968-01-31",d:"nauru-vesayeti",kaynak:"https://history.state.gov/countries/nauru"},{f:"1968-01-31",t:"2000-12-31",d:"nauru-cumhuriyeti",kaynak:"https://history.state.gov/countries/nauru"}] },

{ ad:"Papeete", tur:"liman", lat:-17.5374, lon:-149.566, g:1, k:1,
  kaynak:"FranceArchives kaydı: \"Demande de protectorat de la reine Pomaré (9 septembre 1842) ; acceptation du protectorat par le contre-amiral Dupetit-Thouars (9 septembre 1842)\" (francearchives.gouv.fr/fr/facomponent/d377de11925f333a01dd935d641b80ee23cb852a) · Archives de la Polynésie française: \"Le 29 juin 1880, Pomare V, dernier souverain de Tahiti, cède les territoires du Protectorat à la France\" · Loi du 30 décembre 1880 (mjp.univ-perp.fr/constit/pf1880.htm). Himaye → sömürge egemen DEĞİŞTİRMEZ (Tulagi emsali: himaye `s:`); 1880 kırılma üretmez. `fransa-cumhuriyet` künyesi 1792 sonrası bütün Fransız rejimlerini kapsar (1842 Temmuz Monarşisi dahil).",
  s:[{"f":"1281-01-01","t":"1842-09-09","d":"tahiti","kesinlik":{"f":"yuzyil","t":"ay"},"kaynak":"ZİNCİR/KÜNYE (D1-OKYGDA-1118): `tahiti` künyesi — Cemiyet Adaları şeflikleri (f ~1025: Wilmshurst vd. 2011, PNAS, radyokarbon; t 1842). Tahiti'de 1815'e (Pomare II'nin Te Feipi zaferi) dek rakip şeflikler vardı; künye başlığı bunu söyler. BEYANLI YAKLAŞIKLIK: nokta bir kasaba değil Tahiti adasının şeflik alanını temsil eder (Papeete kasabasının kuruluş yılı bulunamadı; bu dönem kasabaya değil alana dayanır). f 1281 = ATLAS UFKU. Önceki hâli sahipsiz (bos:veri-yok) · aynı sahipli ardışık dilim birleştirildi · MADDESIZ 30.12.2026"},{"f":"1842-09-09","t":"2000-12-31","d":"fransa-cumhuriyet"}] },

{ ad:"Avarua (Rarotonga)", tur:"liman", lat:-21.2075, lon:-159.7708, g:1, k:1,
  kaynak:"Britannica 'Cook Islands': \"The British government eventually complied in 1888\" (himaye; YIL hassasiyeti — 27 Eylül/27 Ekim 1888 adayları yalnız Vikipedi'de). NZ: New Zealand Legislation, 'Cook, etc, Islands Boundaries and Inclusion in New Zealand Proclamation 1901' (SR 1901/531, legislation.govt.nz/regulation/imperial/1901/0531/4.0/DLM1101.html): \"do hereby proclaim and appoint 11 June 1901 to be the date on and after which the boundaries of the Colony shall be and be deemed to be extended\".",
  s:[{f:"1281-01-01",t:"1888-01-01",d:"rarotonga",kesinlik:{f:"yuzyil",t:"yil"},kaynak:"ZİNCİR/KÜNYE (D1-OKYGDA-1118): `rarotonga` künyesi (Rarotonga ve Cook Adaları şeflikleri; sözlü gelenekte ~1250 iskân — Britannica «Cook Islands»; Te Ara, Pacific Islands and New Zealand). Avarua'nın 1888 Britanya himayesine dek Rarotonga'nın ariki şeflik alanında olduğu künyenin kendi gövdesidir. BEYANLI YAKLAŞIKLIK: nokta adanın şeflik alanını temsil eder; bitiş YIL hassasiyetinde (1888, gün bulunamadı; mevcut sonraki dönemin başlangıcıyla aynı). f 1281 = ATLAS UFKU. Önceki hâli sahipsiz (bos:veri-yok)"},{f:"1888-01-01",t:"1901-06-11",d:"ingiltere",kesinlik:{f:"yil",t:"gun"},kaynak:"Başlangıç YIL hassasiyetinde: Britannica «Cook Islands» (1888) ve Te Ara, Pacific Islands and New Zealand (arama özeti: güney adalar 1888'de İngiliz himayesi, High Commissioner of the Western Pacific altında; PacLII Cook Islands legal history). Gün (27 Ekim?) hiçbir hakemli/kurumsal kaynakta bulunamadı. Bitiş: SR 1901/531 bildirisi, 11 Haziran 1901."},{f:"1901-06-11",t:"2000-12-31",d:"yeni-zelanda",kaynak:"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin açılış kırılmasını anlatan kronoloji maddesi «Yeni Zelanda sınırları Cook Adaları ve Niue'yi kapsayacak şekilde genişledi» (1901-06-11, taraf kolu) kaynağı — teara.govt.nz — Te Ara, Yeni Zelanda Ansiklopedisi, resmî/akademik kaynak · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil"}] },

{ ad:"Hagåtña (Agaña)", isg:[{f:"1941-12-10",t:"1944-07-31",d:"meiji-japonya",kaynak:"POSTIT-537: NPS 'Surrender of Guam to the Japanese' (nps.gov/articles/000) · USMC resmî tarihi, Guam böl.6 (ibiblio.org/hyperwar): 31 Temmuz 1944 öğlen Agana alındı"}], kur:"1668-06-16", kesinlik:"gun", neden:"ILK-GECIS-1118 (sahne kuralı, Emre 18 Kasım 2026) · Şırnak kalıbı: kur: KURULUŞ DEĞİL, İLK YAZILI TANIK — haritada görünme için ALT SINIR; yerleşim daha önce var olmuş olabilir, kaynak bunu dışlamıyor. Tanık: Cizvit Sanvitores 16 Haziran 1668'de Hagåtña'ya vardı ve üssünü kurdu. — Journal of Pacific Archaeology (2020), Guam ispanyol sömürgesi makalesi (pacificarchaeology.org, makale 304) <https://pacificarchaeology.org/index.php/journal/article/download/304/396/3040> · Not: Tur 2: yazılı kaynakta Hagåtña ile ilk temas/Cizvit kuruluşu; ön-temas Chamorro köyü (Latte Dönemi MS 900-1700) var, arkeolojik tarih Hagåtña için okunamadı. Magellan 1521 Umatac'a iner, Hagåtña değil.", tur:"sehir", lat:13.4748, lon:144.7516, g:1, k:1,
  kaynak:"İspanya: Guampedia (University of Guam), 'Father Diego Luis de San Vitores': 16 Haziran 1668'de San Vitores San Diego gemisiyle Guam'a geldi, dört rahip, dört birader ve 32 askerle; Cizvit merkezi Hagåtña'ya kuruldu. ABD: Guampedia, D.L. Platt, 'Spanish-American War': \"On 20 June, the USS Charleston sailed into Guam's Apra Harbor\" … \"The following day, 21 June, Glass sent Lieutenant William Braunersreuther to deliver an ultimatum to Marina.\" … \"After the Spanish authorities surrendered to the Americans in Piti, the American flag was raised over Fort Santa Cruz\" (1898). ⚠️ Teslim günü iki cümlenin birlikte okunmasından (21 Haziran); NHHC 'a couple days' diyor. Haziran 1898 – Ağustos 1899 arası fiilî ABD idaresi yok (NHHC: ilk deniz valisi 7 Ağustos 1899).",
  s:[{f:"1668-06-16",t:"1898-06-21",d:"ispanya"},{f:"1898-06-21",t:"2000-12-31",d:"abd"}] },

{ ad:"Garapan (Saipan)", tur:"liman", lat:15.191, lon:145.7467, g:0, k:0,
  kaynak:"İspanya başlangıcı — gün komşudan: Hagåtña (Agaña) · Guampedia 'Father Diego Luis de San Vitores' (1668-06-16 Marianalar misyonunun başlangıcı; aynı süreç, ~200 km). Almanya: D.H.R. Spennemann (Charles Sturt University), marshall.csu.edu.au/CNMI/CNMIBIB/Introduction.html: \"On 17 November 1899 at four in the afternoon, the Spanish government formally handed the reigns of administration\". Japonya: aynı sayfa \"At the time of the Japanese occupation of Saipan in October 1914\" — 🔴 AY hassasiyeti, 1914-10-01 AYI kodlar (D213); '14 Ekim' yalnız Vikipedi'de (Peattie aktarımı), kitap açık erişimde değil.",
  s:[{f:"1281-01-01",t:"1668-06-16",d:"chamorro",kesinlik:{f:"yuzyil",t:"gun"},kaynak:"ZİNCİR/KÜNYE (D1-OKYGDA-1118): `chamorro` künyesi (Chamorro/Mariana toplulukları; Latte Dönemi ~MS 800-1700) — Guampedia (University of Guam), «Ancient CHamoru Warfare» ve «Father Diego Luis de San Vitores» (1668-06-16 İspanyol misyonu = bu dönemin bitişi, mevcut sonraki dönemle aynı gün). BEYANLI YAKLAŞIKLIK: Chamorro toplulukları köy/klan düzeyinde örgütlüydü (merkezi devlet yok), künye 'topluluklar' türündedir. f 1281 = ATLAS UFKU. Önceki hâli sahipsiz (bos:veri-yok)"},{f:"1668-06-16",t:"1899-11-17",d:"ispanya"},{f:"1899-11-17",t:"1919-06-28",d:"almanya",kaynak:"F8 (Emre 5.10.2026): askerî işgal sahiplik değildir → isg:; de jure devir Versay imzası 28.6.1919 md.119 «Germany renounces in favour of the Principal Allied and Associated Powers all her rights and titles over her oversea possessions» (Treaty of Versailles, Part IV Sec. I, Yale Avalon Project, avalon.law.yale.edu/imt/partiv.asp; tam metin okundu 23.12.2026, ANTIGRAVITY-1223 M-0023) — Kamerun/Togo emsali; fiilî işgal başlangıcı isg:ta"},{f:"1919-06-28",t:"1947-07-18",d:"meiji-japonya"},{f:"1947-07-18",t:"1986-11-03",d:"pasifik-adalari-vesayet-toprak",kaynak:"BM vesayet anlasmasi 1947-07-18"},{f:"1986-11-03",t:"2000-12-31",d:"abd",kaynak:"Covenant yururluk 1986-11-03 (US Code Title 48)"}],
  isg:[{f:"1914-10-01",t:"1919-06-28",d:"meiji-japonya",kaynak:"isg: dönüşümü (ANTIGRAVITY-1223 M-0023 / F8): Japon askerî işgali 1914 — F8 (Emre 5.10.2026): askerî işgal sahiplik değildir → isg:; de jure devir Versay imzası 28.6.1919 md.119 «Germany renounces in favour of the Principal Allied and Associated Powers all her rights and titles over her oversea possessions» (Treaty of Versailles, Part IV Sec. I, Yale Avalon Project, avalon.law.yale.edu/imt/partiv.asp; tam metin okundu 23.12.2026, ANTIGRAVITY-1223 M-0023) — Kamerun/Togo emsali; fiilî işgal başlangıcı isg:ta · önceki dönem kaynağı: (yok)"}] },

{ ad:"Kolonia (Pohnpei)", tur:"liman", lat:6.9643, lon:158.2091, g:1, k:1,
  kur:"1887-03-14",
  kaynak:"F.X. Hezel, Micronesian Seminar (micsem.org/pubs/books/catholic/pohnpei/): \"On March 14, 1887, the ship anchored off the northern coast of Pohnpei at Mesenieng, the site of the new Spanish colony.\" (egemenlik ilanı Nisan 1887, günü okunamadı) · Hezel, 'Spanish Capuchins in the Carolines': \"On October 12, 1899, the German flag was raised over Ponape, bringing to an end the thirteen year period of Spanish sovereignty in the Carolines.\" · Japonya: micsem Pohnpei kitabı: \"on an October day in 1914 a Japanese warship steamed into the harbor, disgorged hundreds of troops, and announced the seizure of the island.\" 🔴 AY hassasiyeti (1914-10-01 AYI kodlar).",
  s:[{f:"1887-03-14",t:"1899-10-12",d:"ispanya"},{f:"1899-10-12",t:"1919-06-28",d:"almanya",kaynak:"F8 (Emre 5.10.2026): askerî işgal sahiplik değildir → isg:; de jure devir Versay imzası 28.6.1919 md.119 «Germany renounces in favour of the Principal Allied and Associated Powers all her rights and titles over her oversea possessions» (Treaty of Versailles, Part IV Sec. I, Yale Avalon Project, avalon.law.yale.edu/imt/partiv.asp; tam metin okundu 23.12.2026, ANTIGRAVITY-1223 M-0023) — Kamerun/Togo emsali; fiilî işgal başlangıcı isg:ta"},{f:"1919-06-28",t:"1947-07-18",d:"meiji-japonya"},{f:"1947-07-18",t:"1986-11-03",d:"pasifik-adalari-vesayet-toprak",kaynak:"BM vesayeti"},{f:"1986-11-03",t:"2000-12-31",d:"mikronezya-federe-devletleri",kaynak:"Compact of Free Association yururluk 1986-11-03"}],
  isg:[{f:"1914-10-01",t:"1919-06-28",d:"meiji-japonya",kaynak:"isg: dönüşümü (ANTIGRAVITY-1223 M-0023 / F8): Japon askerî işgali 1914 — F8 (Emre 5.10.2026): askerî işgal sahiplik değildir → isg:; de jure devir Versay imzası 28.6.1919 md.119 «Germany renounces in favour of the Principal Allied and Associated Powers all her rights and titles over her oversea possessions» (Treaty of Versailles, Part IV Sec. I, Yale Avalon Project, avalon.law.yale.edu/imt/partiv.asp; tam metin okundu 23.12.2026, ANTIGRAVITY-1223 M-0023) — Kamerun/Togo emsali; fiilî işgal başlangıcı isg:ta · önceki dönem kaynağı: (yok)"}] },

{ ad:"Jaluit (Jabor)", tur:"liman", lat:5.8533, lon:169.6341, g:1, k:1,
  
  
  kaynak:"D.H.R. Spennemann (Charles Sturt University), antlaşma metni marshall.csu.edu.au/Marshalls/html/history/Treaty1885.html: \"Jaluit, Marshall Inseln, den 15 October 1885\"; 'Administrators of the German Marshall Islands' (…/german2/admin.html): \"1886, 13 September — Protectorate declared\" · \"1914, 3 October — Japanese occupy Jaluit\". Alman başlangıcı olarak antlaşma günü alındı; 1886 ilanı notta.",
  s:[{f:"1281-01-01",t:"1885-10-15",d:"marshall-irojlari",kesinlik:{f:"yuzyil",t:"yil"},kaynak:"ZİNCİR/KÜNYE (D1-KUNYE-1118): `marshall-irojlari` künyesi (devletler.js; f 1281 ATLAS UFKU, kuruluş yılı DEĞİL). BEYANLI YAKLAŞIKLIK: nokta bir topluluk/halk alanını temsil eder. Önceki beyan gerekçesi: 1885 öncesi Marshall Adaları için künye yok; kaynak susuyor."},{f:"1885-10-15",t:"1919-06-28",d:"almanya",kaynak:"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin kapanış kırılmasını anlatan kronoloji maddesi «Japonya, Alman Mikronezyasi'ni isgal ederek Kuzey Marianalar'da Saipan'dan baslayarak Tinian'i Almanya'dan aldi.» (1914-10-14, yer kolu) kaynağı — https://habeleinstitute.org/wiki/Establishment_of_the_Japanese_Mandate (1948 ABD Donanma el kitabi: Saipan 14 Ekim 1914) · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil · F8 (Emre 5.10.2026): askerî işgal sahiplik değildir → isg:; de jure devir Versay imzası 28.6.1919 md.119 «Germany renounces in favour of the Principal Allied and Associated Powers all her rights and titles over her oversea possessions» (Treaty of Versailles, Part IV Sec. I, Yale Avalon Project, avalon.law.yale.edu/imt/partiv.asp; tam metin okundu 23.12.2026, ANTIGRAVITY-1223 M-0023) — Kamerun/Togo emsali; fiilî işgal başlangıcı isg:ta"},{f:"1919-06-28",t:"1947-07-18",d:"meiji-japonya",kaynak:"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin açılış kırılmasını anlatan kronoloji maddesi «Japonya, Alman Mikronezyasi'ni isgal ederek Kuzey Marianalar'da Saipan'dan baslayarak Tinian'i Almanya'dan aldi.» (1914-10-14, yer kolu) kaynağı — https://habeleinstitute.org/wiki/Establishment_of_the_Japanese_Mandate (1948 ABD Donanma el kitabi: Saipan 14 Ekim 1914) · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil"},{f:"1947-07-18",t:"1986-10-21",d:"pasifik-adalari-vesayet-toprak",kaynak:"BM vesayeti"},{f:"1986-10-21",t:"2000-12-31",d:"marshall-adalari",kaynak:"Compact of Free Association yururluk 1986-10-21"}],
  isg:[{f:"1914-10-03",t:"1919-06-28",d:"meiji-japonya",kaynak:"isg: dönüşümü (ANTIGRAVITY-1223 M-0023 / F8): Japon askerî işgali 1914 — F8 (Emre 5.10.2026): askerî işgal sahiplik değildir → isg:; de jure devir Versay imzası 28.6.1919 md.119 «Germany renounces in favour of the Principal Allied and Associated Powers all her rights and titles over her oversea possessions» (Treaty of Versailles, Part IV Sec. I, Yale Avalon Project, avalon.law.yale.edu/imt/partiv.asp; tam metin okundu 23.12.2026, ANTIGRAVITY-1223 M-0023) — Kamerun/Togo emsali; fiilî işgal başlangıcı isg:ta · önceki dönem kaynağı: DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin açılış kırılmasını anlatan kronoloji maddesi «Japonya, Alman Mikronezyasi'ni isgal ederek Kuzey Marianalar'da Saipan'dan baslayarak Tinian'i Almanya'dan aldi.» (1914-10-14, yer kolu) kaynağı — https://habeleinstitute.org/wiki/Establishment_of_the_Japanese_Mandate (1948 ABD Donanma el kitabi: Saipan 14 Ekim 1914) · BEYANLI: olayın kaynağıdır,"}] },

{ ad:"Tarawa (Bairiki)", tur:"liman", lat:1.3375, lon:173.0117, g:1, k:1,
  kasitli_bosluk:true, bos:"veri-yok",
  neden:"1892 öncesi Gilbert Adaları için künye yok; kaynak susuyor.",
  kaynak:"US Department of State, Foreign Relations of the United States 1892, belge 184: \"from the 27th of May, 1892, when his proclamation of assumption of British protection over the Gilbert Islands was issued at Apamama.\" Britannica 'Kiribati': 1892 himaye, 1916'dan itibaren Gilbert ve Ellice Adaları Kolonisi (statü değişimi, egemen değişmez). ⚠️ Gün TAKIMADA bildirisinin günüdür (Abemama); Tarawa'ya özgü bayrak günü bulunamadı.",
  s:[{f:"1892-05-27",t:"1976-01-01",d:"gilbert-ellice-kolonisi",kaynak:"C. Moore, Making Mala / Protecting Solomon Islanders, ANU Press 2017, böl.1 (press-files.anu.edu.au/downloads/press/n5664/pdf/ch01.pdf): Gilbert ve Ellice himayeleri 1892'de başladı, tek elden yönetildi, 1916'da tek taç kolonisi oldu · koloni 1.1.1976'da kapandı (künye)"},{f:"1976-01-01",t:"1979-07-12",d:"ingiltere",kaynak:"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin kapanış kırılmasını anlatan kronoloji maddesi «Gilbert Adaları Kiribati adıyla Britanya'dan bağımsız oldu» (1979-07-12, yer kolu) kaynağı — Kiribati Independence Order 1979 (UK); Commonwealth Secretariat: Kiribati · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil"},{f:"1979-07-12",t:"2000-12-31",d:"kiribati",kaynak:"DEVRALMA (DUNYA-1102 D adımı, 2 Kasım 2026): künye kiribati f ucunun kaynağı — Kiribati Act 1979 (c. 27) s.1 ve Kiribati Independence Order 1979 (SI 1979/719) — legislation.gov.uk/ukpga/1979/27/body/enacted ; /uksi/1979/719/made — «On and after 12th July 1979 (in this Act referred to as Independence Day) | Order: shall come into operation on 12th July 1979 | Kiribati is a sovereign democratic Republic.» · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil · önceki kaynak yasak listede, değiştirildi: Britannica (ilgili ulke maddeleri); BM/antlasma ve bagimsizlik tarihleri"}] },

{ ad:"Banaba (Ocean Island)", tur:"liman", lat:-0.8581, lon:169.5351, g:0, k:0,
  kasitli_bosluk:true, bos:"veri-yok",
  neden:"1900 öncesi için künye yok; kaynak susuyor.",
  kaynak:"Britannica 'Banaba': \"Sighted in 1804 by the British ship Ocean, the island was annexed by Britain in 1900.\" YIL hassasiyeti (§4: 1900-01-01). ⚠️ Britannica koloniye katılış yılında kendiyle çelişiyor (Banaba maddesi 1919, Kiribati maddesi 1916) — egemen değişmediği için kırılma üretmez.",
  s:[{f:"1900-01-01",t:"1979-07-12",d:"ingiltere",kaynak:"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin kapanış kırılmasını anlatan kronoloji maddesi «Gilbert Adaları Kiribati adıyla Britanya'dan bağımsız oldu» (1979-07-12, yer kolu) kaynağı — Kiribati Independence Order 1979 (UK); Commonwealth Secretariat: Kiribati · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil"},{f:"1979-07-12",t:"2000-12-31",d:"kiribati",kaynak:"DEVRALMA (DUNYA-1102 D adımı, 2 Kasım 2026): künye kiribati f ucunun kaynağı — Kiribati Act 1979 (c. 27) s.1 ve Kiribati Independence Order 1979 (SI 1979/719) — legislation.gov.uk/ukpga/1979/27/body/enacted ; /uksi/1979/719/made — «On and after 12th July 1979 (in this Act referred to as Independence Day) | Order: shall come into operation on 12th July 1979 | Kiribati is a sovereign democratic Republic.» · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil · önceki kaynak yasak listede, değiştirildi: Britannica (ilgili ulke maddeleri); BM/antlasma ve bagimsizlik tarihleri"}] },

{ ad:"Funafuti", tur:"liman", lat:-8.5225, lon:179.2027, g:0, k:0,
  kasitli_bosluk:true, bos:"veri-yok",
  neden:"1892 öncesi Ellice Adaları için künye yok; kaynak susuyor.",
  kaynak:"Britannica 'Tuvalu': \"the group, then known as the Ellice Islands, became a British protectorate in 1892 and part of the Gilbert and Ellice Islands Colony in 1916.\" YIL hassasiyeti (§4: 1892-01-01); 'HMS Curacoa 9-16 Ekim 1892' yalnız Vikipedi'de — kullanılmadı.",
  s:[{f:"1892-01-01",t:"1975-10-01",d:"gilbert-ellice-kolonisi",kaynak:"C. Moore, Making Mala / Protecting Solomon Islanders, ANU Press 2017, böl.1 (press-files.anu.edu.au/downloads/press/n5664/pdf/ch01.pdf): Gilbert ve Ellice himayeleri 1892'de başladı, tek elden yönetildi, 1916'da tek taç kolonisi oldu · Ellice 1.10.1975'te ayrıldı (m-035655)"},{f:"1975-10-01",t:"1978-10-01",d:"ingiltere",kaynak:"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin kapanış kırılmasını anlatan kronoloji maddesi «Tuvalu (eski Ellice Adaları) Britanya'dan bağımsız oldu» (1978-10-01, yer kolu) kaynağı — Tuvalu Independence Order 1978 (UK); Commonwealth Secretariat: Tuvalu · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil"},{f:"1978-10-01",t:"2000-12-31",d:"tuvalu",kaynak:"DEVRALMA (DUNYA-1102 D adımı, 2 Kasım 2026): künye tuvalu f ucunun kaynağı — Tuvalu Act 1978 (c. 20), s.1(1) — legislation.gov.uk/ukpga/1978/20/enacted — «On and after 1st October 1978 (in this Act referred to as Independence Day) ... Her Majesty's Government in the United Kingdom shall have no responsibility for the government of Tuvalu» · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil · önceki kaynak yasak listede, değiştirildi: Britannica (ilgili ulke maddeleri); BM/antlasma ve bagimsizlik tarihleri"}] },

{ ad:"Hilo", tur:"liman", lat:19.7074, lon:-155.0816, g:1, k:1,
  kaynak:"Britannica 'Kamehameha I': \"by 1795 had brought all the islands but Kauai and Niihau under his control\" (künye `hawaii-kralligi` f:1795-01-01). ABD: US Office of the Historian (history.state.gov): \"formal U.S. annexation of Hawaii on August 12, 1898\" — atlasın Honolulu kırılmasıyla aynı gün. ⚠️ KÜNYE BOŞLUĞU: 1893-01-17 Geçici Hükümet ve 1894-07-04 Hawaii Cumhuriyeti için atlasta kimlik yok (Hawaii Devlet Arşivi); `hawaii-kralligi` 1893-1898'i de kaplıyor — künye işi, bu kayıt künyeyi izler.",
  s:[{f:"1281-01-01",t:"1795-01-01",d:"hawaii-seflikleri",kesinlik:{f:"yuzyil",t:"yil"},kaynak:"ZİNCİR/KÜNYE (D1-OKYGDA-1118): `hawaii-seflikleri` künyesi (devletler.js; f 1190 Wilmshurst 2011 radyokarbon, t 1795) — Allen MS 2014, Marquesan Colonisation Chronologies…, Journal of Pacific Archaeology 5(2):1-17 (Hawaii iskânı ~XI-XIII. yy) · Mills, A New View of Kaua'i as The Separate Kingdom after 1810 (evols.library.manoa.hawaii.edu): Kamehameha I 1795'e dek Kauai/Niihau hariç tüm adaları denetledi. BEYANLI YAKLAŞIKLIK: nokta bir moku/ali'i şefliğini temsil eder; 1281-1795 arası şeflik sınırları (Hawai'i adası moku'ları, Maui) değişti ve atlasta modellenmedi. f 1281 = ATLAS UFKU, kuruluş tarihi değil. Önceki hâli sahipsiz (bos:kabile beyanı) idi"},{f:"1795-01-01",t:"1893-01-17",d:"hawaii-kralligi"},{f:"1893-01-17",t:"1898-08-12",d:"hawaii-cumhuriyeti",kaynak:"Public Law 103-150 (Apology Resolution), 107 Stat. 1510, govinfo.gov/content/pkg/STATUTE-107/pdf/STATUTE-107-Pg1510.pdf (17 Ocak 1893 Geçici Hükümet; 4 Temmuz 1894 Hawaii Cumhuriyeti; 7 Temmuz 1898 Newlands kararı); ABD Dışişleri Tarihçi Ofisi history.state.gov/countries/hawaii (12 Ağustos 1898 resmî ilhak)"},{f:"1898-08-12",t:"2000-12-31",d:"abd"}] },

{ ad:"Lahaina", tur:"liman", lat:20.8739, lon:-156.6777, g:1, k:1,
  kaynak:"Britannica 'Kamehameha I': \"by 1795 had brought all the islands but Kauai and Niihau under his control\" (Maui dahil). ABD: US Office of the Historian: \"formal U.S. annexation of Hawaii on August 12, 1898\". ⚠️ 1893-1898 künye boşluğu Hilo kaydında yazılı.",
  s:[{f:"1281-01-01",t:"1795-01-01",d:"hawaii-seflikleri",kesinlik:{f:"yuzyil",t:"yil"},kaynak:"ZİNCİR/KÜNYE (D1-OKYGDA-1118): `hawaii-seflikleri` künyesi (devletler.js; f 1190 Wilmshurst 2011 radyokarbon, t 1795) — Allen MS 2014, Marquesan Colonisation Chronologies…, Journal of Pacific Archaeology 5(2):1-17 (Hawaii iskânı ~XI-XIII. yy) · Mills, A New View of Kaua'i as The Separate Kingdom after 1810 (evols.library.manoa.hawaii.edu): Kamehameha I 1795'e dek Kauai/Niihau hariç tüm adaları denetledi. BEYANLI YAKLAŞIKLIK: nokta bir moku/ali'i şefliğini temsil eder; 1281-1795 arası şeflik sınırları (Hawai'i adası moku'ları, Maui) değişti ve atlasta modellenmedi. f 1281 = ATLAS UFKU, kuruluş tarihi değil. Önceki hâli sahipsiz (bos:kabile beyanı) idi"},{f:"1795-01-01",t:"1893-01-17",d:"hawaii-kralligi"},{f:"1893-01-17",t:"1898-08-12",d:"hawaii-cumhuriyeti",kaynak:"Public Law 103-150 (Apology Resolution), 107 Stat. 1510, govinfo.gov/content/pkg/STATUTE-107/pdf/STATUTE-107-Pg1510.pdf (17 Ocak 1893 Geçici Hükümet; 4 Temmuz 1894 Hawaii Cumhuriyeti; 7 Temmuz 1898 Newlands kararı); ABD Dışişleri Tarihçi Ofisi history.state.gov/countries/hawaii (12 Ağustos 1898 resmî ilhak)"},{f:"1898-08-12",t:"2000-12-31",d:"abd"}] },

{ ad:"Waimea (Kauai)", tur:"liman", lat:21.956, lon:-159.670, g:1, k:1,
  kaynak:"L. W. Greene, A Cultural History of Three Traditional Hawaiian Sites on the West Coast of Hawai'i Island, National Park Service, 1993 (kamu malı; npshistory.com/publications/hawaii/greene/chap1.htm, chap4.htm): Cook geldiğinde Kaua'i ile Ni'ihau ayrı bir krallıktı; Kaumualiʻi Waimea Nehri ağzında kale yaptırdı; Kamehameha'yı hükümdar tanıdı ve Kaua'i'yi yönetmeyi sürdürdü; krallığın birleşmesi 1810. Koordinat Waimea Nehri ağzı için yaklaşık değerdir (kaynaktan alınmadı).",
  d:[], s:[{f:"1281-01-01",t:"1810-01-01",d:"hawaii-seflikleri",kesinlik:{f:"yuzyil",t:"yil"},kaynak:"ZİNCİR: L. W. Greene, A Cultural History of Three Traditional Hawaiian Sites on the West Coast of Hawai'i Island, National Park Service, 1993 (kamu malı; npshistory.com/publications/hawaii/greene/chap1.htm): Kaua'i ve Ni'ihau ayrı şeflik, 1810'a dek. BEYANLI YAKLAŞIKLIK: f 1281 = atlas ufku, kuruluş tarihi değil; nokta adanın şefliğini temsil eder. · NPS, Wailua Complex of Heiau, National Register adaylık formu, s.19 (https://historichawaii.org/wp-content/uploads/Kauai_Wailua_Wailua-Complex-of-Heiau_NR-Nomination-Form.pdf, okundu 30.12.2026): «Kauai remained unconquered and politically independent» (kısa bağlılık dönemleri dışında) · BEYAN: Greene metni tarayıcı başlığıyla okunmuştu, düz istekte açılmadı, yeniden okunmadı · KAYNAK-TEMIZLIK-3012"},{f:"1810-01-01",t:"1893-01-17",d:"hawaii-kralligi",kesinlik:{f:"yil"},kaynak:"L. W. Greene, A Cultural History of Three Traditional Hawaiian Sites on the West Coast of Hawai'i Island, National Park Service, 1993 (kamu malı; npshistory.com/publications/hawaii/greene/chap4.htm): «Kamehameha was acknowledged as sovereign while Ka'umu'ali'i continued to rule Kaua'i» ve «Upon unification of the Hawaiian kingdom in 1810». Yalnız yıl. BEYAN: 1810 sonrası Kaumualiʻi ada yöneticisi olarak kaldı (bağlı krallık); ayrı künye yok. · NPS, Wailua Complex of Heiau, National Register adaylık formu, s.19 (https://historichawaii.org/wp-content/uploads/Kauai_Wailua_Wailua-Complex-of-Heiau_NR-Nomination-Form.pdf, okundu 30.12.2026): «Kaumualii, the last king of Kauai, ceded the Island to Kamehameha I in 1810» · BEYAN: Greene metni tarayıcı başlığıyla okunmuştu, düz istekte açılmadı, yeniden okunmadı · KAYNAK-TEMIZLIK-3012"},{f:"1893-01-17",t:"1898-08-12",d:"hawaii-cumhuriyeti",kaynak:"Public Law 103-150 (Apology Resolution), 107 Stat. 1510 (17 Ocak 1893 Geçici Hükümet); ABD Dışişleri Tarihçi Ofisi history.state.gov/countries/hawaii (12 Ağustos 1898 ilhak). Honolulu zinciriyle aynı."},{f:"1898-08-12",t:"2000-12-31",d:"abd",kaynak:"Public Law 103-150 (Apology Resolution), 107 Stat. 1510 (17 Ocak 1893 Geçici Hükümet); ABD Dışişleri Tarihçi Ofisi history.state.gov/countries/hawaii (12 Ağustos 1898 ilhak). Honolulu zinciriyle aynı."}] },

// --------------------------------------------------------------------
// YENİ ZELANDA — emsal Auckland (yerlesimler_ek30.js): s yeni-zelanda kur'dan
// Te Ara / NZHistory gövdeleri Wayback kopyasından okundu (bot engeli).
// "1966" = An Encyclopaedia of New Zealand (1966), teara.govt.nz/en/1966/…
// --------------------------------------------------------------------

{ ad:"Dunedin", tur:"sehir", lat:-45.8742, lon:170.5036, g:1, k:1,
  kur:"1848-03-23",
  kaynak:"NZHistory (Ministry for Culture and Heritage), 'Scottish settlers arrive in Otago' (nzhistory.govt.nz/scottish-settlers-arrive-otago), tarih 23 Mart 1848: \"Otago celebrates the arrival of the immigrant ship John Wickliffe as the founding day of the province.\" Te Ara 'Otago places': \"The town was founded in 1848.\"",
  s:[{f:"1848-03-23",t:"2000-12-31",d:"yeni-zelanda"}] },

{ ad:"Invercargill", tur:"sehir", lat:-46.4132, lon:168.3538, g:1, k:1,
  kur:"1856-01-01",
  kaynak:"An Encyclopaedia of New Zealand (1966), 'Invercargill': \"By October 1856 there was quite a little settlement…\"; ilk arsa satışı 20 Mart 1857. Te Ara 'Southland region' s.6: J.T. Thomson sokakları 1856'da çizdi. YIL hassasiyeti.",
  s:[{f:"1856-01-01",t:"2000-12-31",d:"yeni-zelanda"}] },

{ ad:"Nelson (Yeni Zelanda)", tur:"sehir", lat:-41.2706, lon:173.284, g:1, k:1,
  kur:"1842-02-01",
  kaynak:"NZHistory, 'New Zealand Company settlers arrive in Nelson', tarih 1 Şubat 1842: \"The Fifeshire arrived in Nelson with immigrants for the New Zealand Company's first settlement in the South Island.\" (Öncü parti 9 Ekim 1841'de gelip yeri seçti — 1966 Ansiklopedisi 'Nelson'.)",
  s:[{f:"1842-02-01",t:"2000-12-31",d:"yeni-zelanda"}] },

{ ad:"New Plymouth", tur:"sehir", lat:-39.0556, lon:174.0752, g:1, k:1,
  kur:"1841-01-01",
  kaynak:"An Encyclopaedia of New Zealand (1966), 'New Plymouth': \"In 1841 the chief surveyor of the Plymouth Company commenced laying out the town and, in March, the first settlers arrived in the William Bryan.\" YIL hassasiyeti (ay Mart metinde).",
  s:[{f:"1841-01-01",t:"2000-12-31",d:"yeni-zelanda"}] },

{ ad:"Napier", tur:"sehir", lat:-39.4928, lon:176.912, g:1, k:1,
  kur:"1855-01-01",
  kaynak:"Te Ara, 'Hawke's Bay places': \"Founded in 1855 by the government, Napier (formerly known as Ahuriri) is Hawke's Bay's oldest town.\" ⚠️ 1966 Ansiklopedisi '1865'te Domett çizdi' diyor — Domett 1850'lerin ortasında bölgedeydi; Te Ara (2005) esas alındı, çelişki bildirildi.",
  s:[{f:"1855-01-01",t:"2000-12-31",d:"yeni-zelanda"}] },

{ ad:"Gisborne", tur:"sehir", lat:-38.6623, lon:178.0176, g:1, k:1,
  kur:"1870-01-01",
  kaynak:"Te Ara, 'East Coast places': \"The town was laid out in 1870 and named Gisborne…\" YIL hassasiyeti.",
  s:[{f:"1870-01-01",t:"2000-12-31",d:"yeni-zelanda"}] },

{ ad:"Whanganui", tur:"sehir", lat:-39.9301, lon:175.0479, g:1, k:1,
  kur:"1840-02-06",
  kaynak:"Te Ara, 'Whanganui places': \"One of New Zealand's oldest cities, founded in 1840…\" YIL hassasiyeti; 1840-01-01 künye (`yeni-zelanda` f:1840-02-06) penceresinin dışına düştüğü için künyenin günü devralındı — KAYNAKSIZ gün (§4 hassasiyet kuralı).",
  s:[{f:"1840-02-06",t:"2000-12-31",d:"yeni-zelanda"}] },

{ ad:"Hamilton (Yeni Zelanda)", tur:"sehir", lat:-37.787, lon:175.2793, g:1, k:1,
  kur:"1864-08-24",
  kaynak:"An Encyclopaedia of New Zealand (1966), 'Hamilton': \"The advance party of 118 men under Captain W. Steele landed from the river gunboat Rangiriri on 24 August 1864\". Te Ara 'Waikato places': \"Hamilton was established in 1864 by the 4th Waikato militia.\"",
  s:[{f:"1864-08-24",t:"2000-12-31",d:"yeni-zelanda"}] },

{ ad:"Rotorua", tur:"sehir", lat:-38.1368, lon:176.2497, g:1, k:1,
  kur:"1881-01-01",
  kaynak:"Te Ara, 'Thermal pools and spas': \"Starting in 1881 the government obtained about 2,000 hectares around Lake Rotorua, including all the best springs. Rotorua was declared a township…\" YIL hassasiyeti.",
  s:[{f:"1881-01-01",t:"2000-12-31",d:"yeni-zelanda"}] },

{ ad:"Taupō", tur:"sehir", lat:-38.6857, lon:176.0702, g:0, k:0,
  kur:"1868-01-01",
  kaynak:"Te Ara, 'Volcanic plateau places': \"Taupō's urban history can be dated to the establishment of an armed constabulary post in 1868\". ⚠️ 1966 Ansiklopedisi 1869 diyor — Te Ara (2005) esas, çelişki bildirildi.",
  s:[{f:"1868-01-01",t:"2000-12-31",d:"yeni-zelanda"}] },

{ ad:"Greymouth", tur:"sehir", lat:-42.4588, lon:171.2204, g:1, k:1,
  kur:"1865-01-01",
  kaynak:"An Encyclopaedia of New Zealand (1966), 'Greymouth': \"The town site was laid out by Rochfort in 1865.\" YIL hassasiyeti.",
  s:[{f:"1865-01-01",t:"2000-12-31",d:"yeni-zelanda"}] },

{ ad:"Timaru", tur:"sehir", lat:-44.397, lon:171.255, g:1, k:1,
  kur:"1853-01-01",
  kaynak:"Te Ara, 'South Canterbury region' s.6: \"In 1853 the Rhodeses bought land behind Caroline Bay and laid out a town.\" YIL hassasiyeti.",
  s:[{f:"1853-01-01",t:"2000-12-31",d:"yeni-zelanda"}] },

{ ad:"Blenheim", tur:"sehir", lat:-41.5134, lon:173.9612, g:1, k:1,
  kur:"1856-01-01",
  kaynak:"An Encyclopaedia of New Zealand (1966), 'Blenheim': \"The town was laid out in 1856 on 300 acres of land held jointly by Henry Seymour and Alfred Fell.\" (Te Ara yalnız '1850s'.) YIL hassasiyeti.",
  s:[{f:"1856-01-01",t:"2000-12-31",d:"yeni-zelanda"}] },

{ ad:"Whangārei", tur:"sehir", lat:-35.7251, lon:174.3237, g:1, k:1,
  kur:"1839-01-01",
  kasitli_bosluk:true, bos:"kabile",
  neden:"1839 kereste yerleşimi ile 1840-02-06 Waitangi arası: Māori iwi yönetimi — emsal ve kaynak atlasın 'Aotearoa Māori Yerleşimi' kaydı (yerlesimler_ek30.js, Te Ara).",
  kaynak:"Te Ara, 'Northland places' s.15: \"Whangārei began as a timber-milling site in 1839, but the first Europeans fled to Auckland for a time during the 1840s…\" YIL hassasiyeti.",
  s:[{f:"1840-02-06",t:"2000-12-31",d:"yeni-zelanda"}] },

{ ad:"Hokitika", tur:"sehir", lat:-42.7211, lon:170.9681, g:1, k:1,
  kur:"1864-01-01",
  kaynak:"An Encyclopaedia of New Zealand (1966), 'Hokitika': \"During the last six months of 1864 a straggling mining camp came into existence at Hokitika.\" YIL hassasiyeti.",
  s:[{f:"1864-01-01",t:"2000-12-31",d:"yeni-zelanda"}] },

{ ad:"Queenstown (Yeni Zelanda)", tur:"sehir", lat:-45.0312, lon:168.6626, g:0, k:0,
  kur:"1862-01-01",
  kaynak:"Te Ara, 'Otago places': altın \"was discovered on the Shotover River in November 1862. A town sprang to life\". YIL hassasiyeti (§4: 1862-01-01) — ⚠️ kasaba Kasım 1862 SONRASIdır; 1 Ocak kodlaması yalnız yıl bilgisini taşır.",
  s:[{f:"1862-01-01",t:"2000-12-31",d:"yeni-zelanda"}] },

// --------------------------------------------------------------------
// TAZMANYA — emsal Hobart: ingiltere → 1901-01-01 avustralya
// Kaynak: A. Alexander (ed.), The Companion to Tasmanian History (UTAS),
// Wayback kopyasından okundu. Strahan / Queenstown yalnız arama özeti — YAZILMADI.
// --------------------------------------------------------------------

{ ad:"Launceston", tur:"sehir", lat:-41.4332, lon:147.1441, g:1, k:1,
  kur:"1806-01-01",
  kaynak:"Companion to Tasmanian History (UTAS), 'Launceston': Paterson'ın aradığı yer \"he found at Riching's Park at the confluence of the Tamar, North and South Esk Rivers. The settlement moved in 1806.\" Britannica 'Launceston': yerleşim George Town'dan (1804) geldi. YIL hassasiyeti.",
  s:[{f:"1806-01-01",t:"1825-12-03",d:"yeni-guney-galler"},{f:"1825-12-03",t:"1901-01-01",d:"van-diemens-land"},{f:"1901-01-01",t:"2000-12-31",d:"avustralya"}] },

// Midlands — Hobart ↔ Launceston köprüsü (Değişmez 7: 162 km'lik kopukluk)
{ ad:"Oatlands (Tazmanya)", tur:"sehir", lat:-42.3, lon:147.37, g:0, k:0,
  kur:"1821-06-03",
  kaynak:"Companion to Tasmanian History (UTAS), 'Oatlands' (Wayback kopyası): \"Oatlands, on the shores of Lake Dulverton, was named and selected as a township by Governor Macquarie on 3 June 1821, and by 1827 a survey and street plan had been laid out by surveyor William Sharland. It quickly became a vital link between Hobart and Launceston\".",
  s:[{f:"1821-06-03",t:"1825-12-03",d:"yeni-guney-galler"},{f:"1825-12-03",t:"1901-01-01",d:"van-diemens-land"},{f:"1901-01-01",t:"2000-12-31",d:"avustralya"}] },

{ ad:"Campbell Town (Tazmanya)", tur:"sehir", lat:-41.93, lon:147.49, g:0, k:0,
  kur:"1821-01-01",
  kaynak:"Companion to Tasmanian History (UTAS), 'Campbell Town' (Wayback kopyası): \"Campbell Town was named by Governor Lachlan Macquarie in 1821 after his wife's family. There was already some European settlement in the area.\" — 1821 ADLANDIRMA yılıdır; bölgede daha önce dağınık yerleşim vardı (ihtiyatlı alt sınır). YIL hassasiyeti.",
  s:[{f:"1821-01-01",t:"1825-12-03",d:"yeni-guney-galler"},{f:"1825-12-03",t:"1901-01-01",d:"van-diemens-land"},{f:"1901-01-01",t:"2000-12-31",d:"avustralya"}] },

{ ad:"Devonport (Tazmanya)", tur:"liman", lat:-41.1806, lon:146.3464, g:0, k:0,
  kur:"1850-01-01",
  kaynak:"Companion to Tasmanian History, 'Devonport': \"Devonport originally comprised two small townships which were set aside as reserves in 1850\" (Torquay ve Formby; 1890'da birleşti). YIL hassasiyeti.",
  s:[{f:"1850-01-01",t:"1901-01-01",d:"van-diemens-land"},{f:"1901-01-01",t:"2000-12-31",d:"avustralya"}] },

{ ad:"Burnie", tur:"liman", lat:-41.0526, lon:145.9061, g:0, k:0,
  kur:"1827-01-01",
  kaynak:"Companion to Tasmanian History, 'Burnie': \"Burnie, on the shores of Emu Bay, was first settled in 1827 by the Van Diemen's Land Company's chief surveyor, Henry Hellyer\". YIL hassasiyeti.",
  s:[{f:"1827-01-01",t:"1901-01-01",d:"van-diemens-land"},{f:"1901-01-01",t:"2000-12-31",d:"avustralya"}] },

{ ad:"St Helens (Tazmanya)", tur:"sehir", lat:-41.32, lon:148.24, g:0, k:0,
  kur:"1834-01-01",
  kaynak:"Companion to Tasmanian History, 'St Helens': \"In 1833 a whale fishery was established at Binalong Bay… The next year St Helens received its name, when a military station was established…\" ⚠️ Tarih ADLANDIRMA + askerî istasyon yılıdır, kasaba ilanı değil. YIL hassasiyeti.",
  s:[{f:"1834-01-01",t:"1901-01-01",d:"van-diemens-land"},{f:"1901-01-01",t:"2000-12-31",d:"avustralya"}] },

// --------------------------------------------------------------------
// AVUSTRALYA — iç kesim ve kıyı boşlukları · emsal: ingiltere → 1901 avustralya
// Alice Springs YAZILAMADI: atlasın 'Avustralya İç Kesimi (Orta — Arrernte)'
// beyanı (ek30) AYNI konumda (0,2 km) — 3 km kuralı. Bkz. rapor.
// --------------------------------------------------------------------

{ ad:"Hermannsburg (Ntaria)", tur:"sehir", lat:-23.943, lon:132.778, g:0, k:0,
  kur:"1877-01-01",
  kaynak:"NT Place Names Register (Northern Territory Government), kayıt 22429: \"Hermannsburg was established by Lutheran Missionaries in 1877.\" YIL hassasiyeti.",
  s:[{f:"1877-01-01",t:"1911-01-01",d:"kuzey-bolgesi-sa"},{f:"1911-01-01",t:"2000-12-31",d:"avustralya"}] },

{ ad:"Katherine", tur:"sehir", lat:-14.465, lon:132.2635, g:0, k:0,
  kur:"1871-01-01",
  kaynak:"Britannica 'Katherine': \"The town began as a repeater station for the Overland Telegraph Line, which reached the site in 1871.\" YIL hassasiyeti.",
  s:[{f:"1871-01-01",t:"1911-01-01",d:"kuzey-bolgesi-sa"},{f:"1911-01-01",t:"2000-12-31",d:"avustralya"}] },

{ ad:"Coober Pedy", tur:"sehir", lat:-29.0135, lon:134.7544, g:0, k:0,
  kur:"1915-01-01",
  kaynak:"Britannica 'Coober Pedy': \"Opals were discovered there in February 1915 by a boy, Willie Hutchison…\" YIL hassasiyeti (ay Şubat metinde).",
  s:[{f:"1915-01-01",t:"2000-12-31",d:"avustralya"}] },

{ ad:"Fitzroy Crossing", tur:"sehir", lat:-18.1833, lon:125.5833, g:0, k:0,
  kur:"1903-01-01",
  kaynak:"Landgate (WA), 'History of country town names — Fitzroy Crossing': \"The town however was settled around the turn of the century, being first shown on maps in 1903.\" ⚠️ 1903 VARLIĞIN ilk kanıtıdır, kuruluş değil (ihtiyatlı alt sınır). YIL hassasiyeti.",
  s:[{f:"1903-01-01",t:"2000-12-31",d:"avustralya"}] },

{ ad:"Norseman", tur:"sehir", lat:-32.2, lon:121.7833, g:0, k:0,
  kur:"1895-05-01",
  kaynak:"Landgate (WA), 'History of country town names — Norseman': \"The townsite was gazetted in May 1895.\" AY hassasiyeti (D213: 05-01 ayı kodlar).",
  s:[{f:"1895-05-01",t:"1901-01-01",d:"bati-avustralya"},{f:"1901-01-01",t:"2000-12-31",d:"avustralya"}] },

{ ad:"Menzies (Batı Avustralya)", tur:"sehir", lat:-29.6833, lon:121.0333, g:0, k:0,
  kur:"1895-08-01",
  kaynak:"Landgate (WA), 'History of country town names — Menzies': \"The townsite was gazetted in August 1895.\" AY hassasiyeti.",
  s:[{f:"1895-08-01",t:"1901-01-01",d:"bati-avustralya"},{f:"1901-01-01",t:"2000-12-31",d:"avustralya"}] },

{ ad:"Mount Magnet", tur:"sehir", lat:-28.0667, lon:117.85, g:0, k:0,
  kur:"1895-01-01",
  kaynak:"Landgate (WA), 'History of country town names — Mount Magnet': \"the survey was carried out in 1894 and the townsite gazetted in 1895.\" YIL hassasiyeti.",
  s:[{f:"1895-01-01",t:"1901-01-01",d:"bati-avustralya"},{f:"1901-01-01",t:"2000-12-31",d:"avustralya"}] },

{ ad:"Port Hedland", tur:"liman", lat:-20.3143, lon:118.5864, g:0, k:0,
  kur:"1896-01-01",
  kaynak:"Landgate (WA), 'History of country town names — Port Hedland': \"Following the survey of lots the townsite of Port Hedland was gazetted in 1896.\" YIL hassasiyeti.",
  s:[{f:"1896-01-01",t:"1901-01-01",d:"bati-avustralya"},{f:"1901-01-01",t:"2000-12-31",d:"avustralya"}] },

{ ad:"Albany (Batı Avustralya)", tur:"liman", lat:-35.0228, lon:117.8814, g:1, k:1,
  kur:"1826-12-25",
  kaynak:"Western Australian Museum, 'The story of the Brig Amity': Lockyer'in seferi King George Sound'a \"…on Christmas Day, December the 25th 1826\" ulaştı. Britannica 'Albany': \"In 1826 the first European settlement in the state… Frederickstown… was established there\".",
  s:[{f:"1826-12-25",t:"1831-03-07",d:"yeni-guney-galler"},{f:"1831-03-07",t:"1901-01-01",d:"bati-avustralya"},{f:"1901-01-01",t:"2000-12-31",d:"avustralya"}] },

{ ad:"Bunbury", tur:"liman", lat:-33.3271, lon:115.6414, g:0, k:0,
  kur:"1841-01-01",
  kaynak:"Heritage Council of WA (inHerit), 'Bunbury Bathing Pavilion': \"The townsite of Bunbury was surveyed and gazetted in 1841.\" YIL hassasiyeti.",
  s:[{f:"1841-01-01",t:"1901-01-01",d:"bati-avustralya"},{f:"1901-01-01",t:"2000-12-31",d:"avustralya"}] },

{ ad:"Cooktown", tur:"liman", lat:-15.465, lon:145.25, g:1, k:1,
  kur:"1873-10-25",
  kaynak:"Queensland Parks and Wildlife Service, 'Endeavour River National Park — Culture and history': \"Cooktown (initially called Cook's Town) was established when a party… landed on the south bank of the Endeavour River on 25 October 1873\". Queensland Places: 1 Haziran 1874'te Cooktown adını aldı.",
  s:[{f:"1873-10-25",t:"1901-01-01",d:"queensland"},{f:"1901-01-01",t:"2000-12-31",d:"avustralya"}] },

{ ad:"Thursday Island (Port Kennedy)", tur:"liman", lat:-10.5679, lon:142.2148, g:1, k:1,
  kur:"1878-01-01",
  kaynak:"Queensland Places (University of Queensland), 'Thursday Island': \"In 1878 Port Kennedy, Thursday Island, was settled…\" YIL hassasiyeti.",
  s:[{f:"1878-01-01",t:"1901-01-01",d:"queensland"},{f:"1901-01-01",t:"2000-12-31",d:"avustralya"}] },

{ ad:"Weipa Misyonu", tur:"sehir", lat:-12.6759, lon:141.8851, g:0, k:0,
  kur:"1898-01-01",
  kaynak:"Queensland Places, 'Weipa': \"Weipa was established as an Aboriginal mission by the Presbyterian Church in 1898…\" YIL hassasiyeti. ⚠️ Koordinat misyon/Napranum alanı için YAKLAŞIK.",
  s:[{f:"1898-01-01",t:"1901-01-01",d:"queensland"},{f:"1901-01-01",t:"2000-12-31",d:"avustralya"}] },

{ ad:"Oenpelli (Gunbalanya)", tur:"sehir", lat:-12.325, lon:133.056, g:0, k:0,
  kur:"1906-01-01",
  kaynak:"NT Place Names Register, kayıt 329: \"Originally established by Paddy Cahill as his homestead in 1906…\" YIL hassasiyeti. ⚠️ CMS misyonu Ekim 1925 — pencere dışı; kayıt 1906 çiftliğidir.",
  s:[{f:"1906-01-01",t:"2000-12-31",d:"avustralya"}] },

{ ad:"Roper River Misyonu (Ngukurr)", tur:"sehir", lat:-14.73, lon:134.73, g:0, k:0,
  kur:"1908-01-01",
  kaynak:"NT Place Names Register, kayıt 22448: \"…established by the Church Mission Society in 1908 on the banks of the Roper River\". YIL hassasiyeti. ⚠️ Koordinat bugünkü Ngukurr için YAKLAŞIK; ilk misyon yeri ayrıca doğrulanmadı.",
  s:[{f:"1908-01-01",t:"2000-12-31",d:"avustralya"}] },

{ ad:"Mount Gambier", tur:"sehir", lat:-37.8284, lon:140.7804, g:1, k:1,
  kur:"1854-01-01",
  kaynak:"Britannica 'Mount Gambier': \"A private settlement called Gambier Town was founded in 1854 there by Hastings Cuningham\". ⚠️ State Library of SA (Manning) Sturt'ün daha önce 'Gambierton'ı çizdiğini, Cunningham'ın 'bazen yanlışlıkla' kurucu sayıldığını söylüyor (tarihsiz) — kasaba 1854'ten ÖNCE de olabilir; 1854 ihtiyatlı alt sınır.",
  s:[{f:"1854-01-01",t:"1901-01-01",d:"guney-avustralya"},{f:"1901-01-01",t:"2000-12-31",d:"avustralya"}] },

// ----------------------------------------------------------------------
// AVUSTRALYA-II (29 Ekim 2026): YENİ HEBRİDLER / VANUATU ve YENİ ZELANDA BİRLEŞİK KABİLELERİ
// ----------------------------------------------------------------------

{ ad:"Port Vila", tur:"liman", lat:-17.7334, lon:168.3273, g:1, k:1,
  ic_not:"MÜKERRER BİRLEŞTİRME (ASIRET-DEVLETSIZ-DERLEME-1118): yerlesimler_ek_pasifik_adalar.js 'Port Vila (Efate)' (aynı koordinat, bos:veri-yok, 1000-2000 __BOSLUK__) bu kayda katıldı. Ondan taşınan kaynak: Convention between the UK and France respecting the New Hebrides, imza 20 Ekim 1906, onay belgeleri değişimi 9 Ocak 1907 (UK Treaty Series 1907 No. 3, treaties.fcdo.gov.uk/data/Library2/pdf/1907-TS0003.pdf) — yürürlük günü belirsiz.",
  
  
  kaynak:"Yeni Hebridler Kondominyumu: UK Parlamentosu antlaşma kaydı (20 Ekim 1906, arama özeti) ve ANU Press (Woodward, A Political Memoir of the Anglo-French Condominium of the New Hebrides); Vanuatu bağımsızlığı: Office of the Historian, Vanuatu (history.state.gov/countries/vanuatu) — sayfa AÇILDI: «gained its independence on July 30, 1980».",
  s:[{f:"1281-01-01",t:"1906-10-20",d:"vanuatu-topluluklari",kesinlik:{f:"yuzyil",t:"yil"},kaynak:"ZİNCİR/KÜNYE (D1-KUNYE-1118): `vanuatu-topluluklari` künyesi (devletler.js; f 1281 ATLAS UFKU, kuruluş yılı DEĞİL). BEYANLI YAKLAŞIKLIK: nokta bir topluluk/halk alanını temsil eder. Önceki beyan gerekçesi: Port Vila'nın kuruluş yılı BULUNAMADI; 1906 Sözleşmesi'nden önce adalar tek devletin değildi (Anglo-Fransız Ortak Deniz Komisyonu dönemi 1887-1906 künyeye alınmadı). Koordinat gazete (OSM/GeoNames) değeridir, KAYNAKLI DEĞİL."},{f:"1906-10-20",t:"1980-07-30",d:"yeni-hebridler-kondominyumu"},{f:"1980-07-30",t:"2000-12-31",d:"vanuatu",kaynak:"Office of the Historian, Vanuatu"}] },

{ ad:"Waitangi (Bay of Islands)", tur:"kasaba", lat:-35.268, lon:174.079, g:1, k:1,
  
  
  kaynak:"DigitalNZ 32375930 / Archives New Zealand IA9-1 (digitalnz.org/records/32375930) — sayfa AÇILDI: He Whakaputanga 28 Ekim 1835, Waitangi'de 34 rangatira. Waitangi Antlaşması 6 Şubat 1840 (mevcut kronoloji_ingiltere maddesi).",
  s:[{f:"1281-01-01",t:"1835-10-28",d:"maori-iwi",kesinlik:{f:"yuzyil",t:"yil"},kaynak:"ZİNCİR/KÜNYE (D1-KUNYE-1118): `maori-iwi` künyesi (devletler.js; f 1281 ATLAS UFKU, kuruluş yılı DEĞİL). BEYANLI YAKLAŞIKLIK: nokta bir topluluk/halk alanını temsil eder. Önceki beyan gerekçesi: 1835 öncesi için kaynaklı sahiplik BULUNAMADI (Northland iwi/hapu özerkti, ortak devlet yoktu); yerin kuruluş yılı da bulunamadı. Koordinat mevcut kronoloji maddesinden (kronoloji_ingiltere, yer_kon) alındı, KAYNAKLI DEĞİL."},{f:"1835-10-28",t:"1840-02-06",d:"yeni-zelanda-birlesik-kabileler"},{f:"1840-02-06",t:"2000-12-31",d:"yeni-zelanda"}] },


];
