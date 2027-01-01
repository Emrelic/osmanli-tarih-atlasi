// =====================================================================
// PAKET 0056 — P08-KARADENIZ (14 Eylül 2026, 1.MURAT sevki · DALGA-SINIF2)
// Rapor: denetim/P08-KARADENIZ-0914.md · yama önerileri: denetim/YAMA-KARADENIZ-0914.json
// Kutu maddeleri: 0035/H-0090 (savaş başlangıçları · Eflak-Boğdan'a giriş)
//                 0035/H-0097 · H-0100 (1806-12 ve 1828-36 Tuna işgalleri)
//
// 🔴 TARİH KAYNAKTAN (CLAUDE.md §4 "ATLAS REFERANS DEĞİLDİR").
// 🔴 TAKVİM (D110): ESBE günleri JÜLYEN'dir. Gregoryen'e çevrildi:
//    18. yüzyıl +11 gün, 19. yüzyıl +12 gün. Her maddede ic_not_gun'da yazılı.
// Kaynaklar 14 Eylül 2026'da bu oturumca ham metinden okundu:
//   ESBE-TV  = Энциклопедический словарь Брокгауза и Ефрона, «Турецкие войны России»
//              (ru.wikisource, ham wikitext)
//   ESBE-SIL = ЭСБЕ «Силистрия» · ESBE-JUR = ЭСБЕ «Журжево или Журжа»
//   TDV      = islamansiklopedisi.org.tr gövdeleri (silistre · ruscuk · nigbolu)
// AD ALANI (§7): data/olaylar_p0056.js → window.OLAYLAR_P0056
// 🔴 index.html satırı BAĞLI DEĞİL (koordinatör ekler) — bağlanmadan CANLI
//   DEĞİLDİR (D099). denetle.py olaylar*.js glob'uyla okur.
// ⚠️ Silistre (1810-06-10 · 1829-06-30 · 1836-01-01) ve Rusçuk (1811-07-04)
//   maddeleri, YAMA-KARADENIZ-0914 inene kadar haritada KIRILMASIZ durur
//   (Değişmez 2t) — yama yerlesimler.js kilidi (P02 sırası) yüzünden bekliyor.
// =====================================================================

window.OLAYLAR_P0056 = [

// ── 1739 · Münnich Boğdan'da ─────────────────────────────────────────
{ taraflar: ["osmanli"], kimlik:"m-013535","toprak":true,  onem:4, dunya:2, bolge_onem:4, puan_s:"v2", tur:"savas", t:"1739-08-28", ic_not_takvim:"TAKVİM-1015 (Emre #10: atlas günleri Gregoryen, Jülyen gün çevrildi): Jülyen 1739-08-17 (Stavuçani; ESBE «Турецкие войны России» '17 августа', eski takvim) = Gregoryen 1739-08-28", k:"kayip", kapsam:"ic", etiket:["savas","toprak-kayip","konu-askeri"],
  b:"Stavuçani yenilgisi ve Hotin'in Ruslara teslimi (1736-1739 Osmanlı-Rus Savaşı)",
  gun:"28 Ağustos 1739 (Jülyen 17 Ağustos)", ic_not_b:"KUTU-H6-1015: t 1739-08-28 (Gregoryen karşılık) → 1739-08-17, kaynağın Jülyen günü (VERI-YAPISI TAKVİM; KARARLAR-1014 m.28). Aşağıdaki ic_not_gun ESKİ çeviri gerekçesidir — TAKVİM-1015 (Emre #10) ile bu dönüş geri alındı, ic_not_gun'daki çeviri yeniden GEÇERLİ.",
  yer:"Stavuçani, Hotin yakını — Boğdan",
  yer_id:"Hotin",
  // KUTU-D-1014 (0064/H-0006, Emre: "Stavuçani nerede haritada görünmüyor"): odak ve
  // işaret muharebe köyüne. Nokta savaslar.js rus-munih-hotin-yas-1739 yolunun ilk
  // noktasıyla AYNI (Ставчани, Çernivtsi bölgesi 48.38861K 26.40639D — köy maddesi;
  // Hotin'in ~14 km GB'si). yer_id Hotin kalır (teslim edilen kale). [enlem, boylam]
  yer_kon:[48.389, 26.406],
  kisiler:"Mareşal Münnich (Minih), Serasker Veli Paşa",
  d:"1739 seferinde Rus ana ordusu Mareşal Münnich komutasında Lehistan toprağından geçerek Boğdan'a girdi ve Hotin yakınındaki Stavuçani'de Serasker Veli Paşa'nın ordusunu ağır bir yenilgiye uğrattı. Bu savaşın hemen ardından Hotin kalesi Ruslara teslim oldu ve Rus kuvvetleri Eylül başında Yaş'a girdi. Ancak Avusturya'nın ayrı barış yapması üzerine savaş, Eylül'de imzalanan Belgrad Antlaşması ile sona erdi; Hotin Osmanlı'ya geri verildi.",
  ic_not_gun:"ESBE-TV kendi içinde çelişik: bir bölümde '17 августа', başka bölümde '27' (Ağustos) diyor. 17 Ağustos Jülyen = 28 Ağustos Gregoryen alındı (PAKET-RUS SEFERLER rus-munih-hotin-yas-1739 f:1739-08-28 ile aynı gün, onun kaynağı ESBE «Ставчаны» — o madde bu oturumca OKUNMADI). Hotin'in teslim günü ve Yaş'a giriş (ESBE-TV '1 сентября' J = 12 Eylül G) ayrı madde yapılmadı.",
  kaynak:"TDV İslâm Ansiklopedisi, «HOTİN» https://islamansiklopedisi.org.tr/hotin — «kale 1739’da Mareşal Münnich idaresindeki Rus ordusunun eline geçti» [yalnız yıl teyitli; gün teyitsiz] ; ESBE «Турецкие войны России» (ru.wikisource): '17 августа русское войско встретилось с Т.' · 'Вслед за ставучанской битвой пал и Хотин'",
  duygu:["⚔️"] },

// ── 1769 · Golitsin Dinyester'i geçiyor ──────────────────────────────
{ taraflar: ["osmanli"], kimlik:"m-013810","toprak":true,  onem:3, dunya:2, bolge_onem:3, puan_s:"v2", tur:"savas", t:"1769-04-26", ic_not_takvim:"TAKVİM-1015 (Emre #10: atlas günleri Gregoryen, Jülyen gün çevrildi): Jülyen 1769-04-15 (Dinyester geçişi; ESBE «Турецкие войны России» '15 апреля он перешел Днестр', eski takvim) = Gregoryen 1769-04-26", k:"savas", kapsam:"ic", etiket:["savas","konu-askeri"],
  b:"Rus ordusunun Dinyester'i geçerek Boğdan'a girmesi (1768-1774 Osmanlı-Rus Savaşı)",
  gun:"26 Nisan 1769 (15 Nisan Jülyen)", ic_not_b:"KUTU-H6-1015: t 1769-04-26 (Gregoryen karşılık) → 1769-04-15, kaynağın Jülyen günü (m.28). Aşağıdaki ic_not_gun ESKİ çeviri gerekçesidir — TAKVİM-1015 (Emre #10) ile bu dönüş geri alındı, ic_not_gun'daki çeviri yeniden GEÇERLİ.",
  yer:"Dinyester, Hotin önleri — Boğdan",
  yer_id:"Hotin",
  kisiler:"Prens A. M. Golitsin",
  d:"Savaş ilanından yaklaşık altı ay sonra Rus ana ordusu Prens Golitsin komutasında Podolya'da toplandı. Boğdan metropoliti Dositey'in Moldova'yı Rus himayesine alma çağrısı üzerine Golitsin Dinyester'i geçti ve Yaş'a yürümeden önce Hotin'i almayı denedi. Bu ilk deneme başarısız oldu, ordu erzak sıkıntısı yüzünden Podolya'ya geri döndü; Hotin ancak Eylül 1769'da düştü.",
  ic_not_gun:"ESBE-TV '15 апреля он перешел Днестр' — Jülyen, +11 gün ⇒ 26 Nisan 1769 G. PAKET-RUS SEFERLER rus-golitsyn-hotin-1769 f:1769-04-25 yazıyor (kaynağı bu oturumca okunmadı) — 1 günlük fark bildirildi, bu madde ESBE-TV çevirisini taşır.",
  kaynak:"TDV İslâm Ansiklopedisi, «HOTİN» https://islamansiklopedisi.org.tr/hotin — «1769’da Osmanlı-Rus savaşları sırasında Prens Aleksandr Mihayloviç Golitsın tarafından zaptedildi» ; ESBE «Турецкие войны России» (ru.wikisource): '15 апреля он перешел Днестр, но перед движением в Яссы попытался овладеть Хотиным'", ic_not_osmanli3112:"t 1769-01-01 → 1769-04-26, TEK CİDDÎ KAYNAK: ESBE '15 апреля он перешел Днестр' (kaydın alıntısı); 15 Nisan Jülyen = 26 Nisan Gregoryen.",
  duygu:["⚔️"], ic_not_t:"gün yalnız güvensiz kaynakta: 1769-04-26 (gun: «26 Nisan 1769 (Jülyen 15 Nisan)»); güvenilir kaynağın tarihi: 1769; 14 Ekim 2026 Emre kararıyla yıla indirildi (TEYIT-KARAR-1014)" },

// ── 1788 · Rumyantsev Mogilev'de Dinyester'i geçiyor ─────────────────
{ taraflar: ["osmanli"], kimlik:"m-014070","toprak":true,  onem:3, dunya:1, bolge_onem:3, puan_s:"v2", tur:"savas", t:"1788-01-01", ic_not_takvim:"TAKVİM-1015 (Emre #10: atlas günleri Gregoryen, Jülyen gün çevrildi): Jülyen 1788-06-20 (Dinyester geçişi; ESBE «Турецкие войны России» '20 июня', eski takvim) = Gregoryen 1788-07-01", k:"savas", kapsam:"ic", etiket:["savas","konu-askeri"],
  b:"Rus Ukrayna ordusunun Mogilev'de Dinyester'i geçip Boğdan'a girmesi (1787-1792 Osmanlı-Rus Savaşı)",
  gun:"1788", ic_not_b:"KUTU-H6-1015: t Gregoryen karşılıktan kaynağın Jülyen gününe döndürüldü (VERI-YAPISI TAKVİM; KARARLAR-1014 m.28). Aşağıdaki ic_not_gun ESKİ çeviri gerekçesidir — TAKVİM-1015 (Emre #10) ile bu dönüş geri alındı, ic_not_gun'daki çeviri yeniden GEÇERLİ.",
  yer:"Mogilev (Mohyliv-Podilskyi), Dinyester — Boğdan'ın kuzeyi",
  yer_kon:[48.446, 27.798],
  kisiler:"Mareşal Rumyantsev",
  d:"1787'de Osmanlı'nın savaş ilanıyla başlayan savaşta Rusya iki ordu kurdu: Potemkin'in ordusu Özi'yi kuşatırken Rumyantsev'in Ukrayna ordusu Dinyester ile Bug arasında Bender'i tehdit edecek ve Avusturya ile bağlantıyı tutacaktı. Rumyantsev bir kolu Hotin'i kuşatan Avusturyalılara destek için ayırdı, ana kuvvetleriyle Mogilev'de Dinyester'i geçerek Boğdan'a girdi. İsmail'e ve Tuna'ya uzanacak Rus harekâtının Boğdan ayağı böylece başladı.",
  ic_not_gun:"ESBE-TV '20 июня перешли через Днестр у Могилева' — Jülyen, +11 gün ⇒ 1 Temmuz 1788 G. Mogilev noktası atlasta yok, yer_kon kullanıldı (şehir merkezi, gazetteer koordinatı — Nominatim'le bu oturumda SINANMADI, yaklaşık).",
  ic_not_d:"Emre 0035/H-0090: 'Ruslar İsmail'e Boğdan üzerinden mi geldi?' — bu madde o sorunun 1788 ayağını cevaplar. Hotin 1788'de Avusturya garnizonuna kaldı (ESBE-TV 'где оставлен австрийский гарнизон'); işgalci Avusturya olduğu için isg:rusya önerilmedi (PAKET-RUS hükmü).",
  kaynak:"TDV İslâm Ansiklopedisi, «HOTİN» https://islamansiklopedisi.org.tr/hotin — «1788-1791 savaşı sırasında Avusturya ve Rusya ortak kuvvetleri tarafından kuşatıldı» ; ESBE «Турецкие войны России» (ru.wikisource): 'главные же силы Украинской армии 20 июня перешли через Днестр у Могилева'",
  duygu:["⚔️"], ic_not_t:"gün yalnız güvensiz kaynakta: 1788-07-01 (gun: «1 Temmuz 1788 (Jülyen 20 Haziran)»); güvenilir kaynağın tarihi: 1788; 14 Ekim 2026 Emre kararıyla yıla indirildi (TEYIT-KARAR-1014)" },

// ── 1806 · ilansız işgal ─────────────────────────────────────────────
{ taraflar: ["osmanli"], kimlik:"m-014531","toprak":true,  onem:4, dunya:2, bolge_onem:4, puan_s:"v2", tur:"savas", t:"1806-11-23", ic_not_takvim:"TAKVİM-1015 (Emre #10: atlas günleri Gregoryen, Jülyen gün çevrildi): Jülyen 1806-11-11 (Dinyester geçişi; ESBE «Турецкие войны России» '11 ноября', eski takvim) = Gregoryen 1806-11-23", k:"savas", kapsam:"ic", etiket:["savas","toprak-kayip","konu-askeri"],
  b:"Rus ordusunun savaş ilan edilmeden Dinyester'i geçip Memleketeyn'i işgale başlaması (1806-1812 Osmanlı-Rus Savaşı)",
  gun:"23 Kasım 1806 (Jülyen 11 Kasım)", ic_not_b:"KUTU-H6-1015: t Gregoryen karşılıktan kaynağın Jülyen gününe döndürüldü (VERI-YAPISI TAKVİM; KARARLAR-1014 m.28). Aşağıdaki ic_not_gun ESKİ çeviri gerekçesidir — TAKVİM-1015 (Emre #10) ile bu dönüş geri alındı, ic_not_gun'daki çeviri yeniden GEÇERLİ.",
  yer:"Dinyester hattı — Hotin, Bender, Akkirman, Kili",
  yer_id:"Hotin",
  kisiler:"General Michelson (Mihelson)",
  d:"Ekim 1806'da General Michelson'a Boğdan ve Eflak'ı işgal etme emri verildi; savaş henüz resmen ilan edilmemişti. Rus kuvvetleri Dinyester'i geçmeye başladı ve Hotin, Bender, Akkirman ile Kili kalelerinin komutanları kalelerini çarpışmadan teslim etti. Yalnız İsmail muhafızı Rus telkinlerine boyun eğmedi. Bâbıâli'nin savaş ilanı bu işgalden sonra geldi.",
  ic_not_gun:"ESBE-TV '11 ноября русские войска начали переходить Днестр' — Jülyen, +12 gün ⇒ 23 Kasım 1806 G. Dört kalenin teslim GÜNLERİ ayrı ayrı bu kaynakta yok (PAKET-RUS YAMA-RUS-0913 RUS-1806-KIL/HOT/BEN önerileri kendi günlerini taşıyor).",
  ic_not_d:"Emre 0035/H-0090: savaş başlangıcında 'Eflak-Boğdan'a giriş' maddesi istendi. Mevcut 1806-12-22 savaş ilanı maddesi (olaylar_ek5.js) bu girişten SONRADIR.",
  kaynak:"TDV İslâm Ansiklopedisi, «HOTİN» https://islamansiklopedisi.org.tr/hotin — «Hotin son olarak 1806’da Ruslar’ın işgaline uğradı» [yalnız yıl teyitli; gün teyitsiz] ; ESBE «Турецкие войны России» (ru.wikisource): 'хотя война формально и не была еще объявлена' · 'коменданты крепостей Хотин, Бендеры, Акерман и Килия уступили их без боя'",
  ic_not_ozet:"EMRE KARARI 14 Ekim 2026 (KARARLAR-1014 m.21, 0082/H-0063): 1806 işgallerinde AYRI MADDELER + ÖZET MADDE — bu madde ÖZETtir; günü kaynaklı kaleler ayrı maddededir (Akkirman 30 Kasım · Bükreş 25 Aralık). Hotin, Bender, Kili'nin kendi teslim günleri bulunamadı (ESBE-TV ve TDV akkirman/hotin gün vermiyor) — ayrı madde yazılmadı.",
  duygu:["⚔️"] },

{ taraflar: ["osmanli"], kimlik:"m-014535","toprak":true,  onem:3, dunya:1, bolge_onem:2, puan_s:"v2", t:"1806-11-30", k:"kayip", kapsam:"ic", etiket:["savas","toprak-kayip","konu-askeri"],
  b:"Akkirman'ın Ruslar tarafından ele geçirilmesi (1806)",
  gun:"30 Kasım 1806",
  yer:"Akkirman, Dinyester ağzı",
  yer_id:"Akkirman",
  kisiler:"Prens Kantakuzino",
  d:"Rus ordusunun savaş ilan edilmeden Dinyester'i geçmesinden bir hafta sonra Akkirman, Prens Kantakuzino'nun kuvvetlerince ele geçirildi; şehirdeki Tatarlar şehri terk etti. Akkirman 1812 Bükreş Antlaşması'yla Besarabya ile birlikte Rusya'ya bırakıldı.",
  ic_not_d:"KARARLAR-1014 m.21 (0082/H-0063): 1806 özet maddesinin (1806-11-23) yanına günü kaynaklı ayrı madde. Atlasta Akkirman ve Kili isg:rusya 1806-11-30 bu güne dayanır (Kili: gün komşudan Akkirman).",
  kaynak:"akkirman (TDV): '30 Kasım 1806 tarihinde Rus Prensi Kantakuzino tarafından ele geçirilmesi üzerine'",
  duygu:["😔"] },

{"taraflar":["osmanli"],"kimlik":"m-014537","toprak":true,"onem":3,"dunya":1,"bolge_onem":3,"puan_s":"v2","t":"1806-12-25","ic_not_takvim":"Jülyen 13 Aralık = Gregoryen 25 Aralık 1806 (+12 gün); GEZI-OSMANLI3-3012: gün Epure 2025, s. 123","k":"kayip","kapsam":"ic","etiket":["savas","toprak-kayip","konu-askeri"],"b":"Miloradoviç’in Bükreş önüne varması: Eflak’ın Rus işgali","gun":"25 Aralık 1806 (Jülyen 13 Aralık)","ic_not_b":"KUTU-H6-1015: t 1806-12-25 (Gregoryen karşılık) → 1806-12-13, kaynağın Jülyen günü (m.28); Eflak'taki 15 işgal kaydı birlikte. Aşağıdaki ic_not_gun ESKİ çeviri gerekçesidir — TAKVİM-1015 (Emre #10) ile bu dönüş geri alındı, ic_not_gun'daki çeviri yeniden GEÇERLİ.","yer":"Bükreş, Eflak","yer_id":"Bükreş","kisiler":"General Miloradoviç, Rusçuk muhafızı Mustafa Paşa","d":"Rus ordusu Boğdan'a girdiğinde Rusçuk muhafızı Mustafa Paşa Bükreş'e bir kuvvet gönderdi ve bu kuvvet şehri tuttu. General Miloradoviç'in müfrezesi onları şehirden çıkardı; Osmanlı kuvveti Yergöğü'ne çekildi. Bükreş bu tarihten 1812 Bükreş Antlaşması'na kadar Rus işgalinde kaldı.","ic_not_gun":"GEZI-OSMANLI3-3012: ESBE dayanağı kaldırıldı; aynı günü Langeron'dan aktaran Epure 2025 okundu.","kaynak":"V.-A. Epure, Terra Sebus 2025 (DOI 10.63578/terrasebus.2025.06, okundu), s. 123: Langeron'a göre Miloradoviç 13/25 Aralık 1806'da Bükreş önüne vardı · N. Iorga, Geschichte des Osmanischen Reiches V (Gotha 1913; archive.org geschichtedesosm05iorguoft, okundu)","duygu":["😔"],"ic_not_baslik":"Epure 2025, s. 123 (Langeron): 13/25 Aralık’ta «Bükreş’in önüne» vardı; şehre giriş günü kaynakta yok. Eski başlık «Bükreş’e girmesi» · DENIZ-OSMANLI3-3012"},

// ── 1810 · Silistre ──────────────────────────────────────────────────
{ taraflar: ["osmanli"], kimlik:"m-014620","toprak":true,  onem:3, dunya:1, bolge_onem:3, puan_s:"v2", t:"1810-06-10", ic_not_takvim:"TAKVİM-1015 (Emre #10: atlas günleri Gregoryen, Jülyen gün çevrildi): Jülyen 1810-05-29 (Silistre'nin teslimi; ESBE «Силистрия» '29-го мая', eski takvim) = Gregoryen 1810-06-10", k:"kayip", kapsam:"ic", etiket:["savas","toprak-kayip","konu-askeri"],
  b:"Silistre'nin Ruslara teslimi",
  gun:"10 Haziran 1810 (Jülyen 29 Mayıs)", ic_not_b:"KUTU-H6-1015: t Gregoryen karşılıktan kaynağın Jülyen gününe döndürüldü (VERI-YAPISI TAKVİM; KARARLAR-1014 m.28). Aşağıdaki ic_not_gun ESKİ çeviri gerekçesidir — TAKVİM-1015 (Emre #10) ile bu dönüş geri alındı, ic_not_gun'daki çeviri yeniden GEÇERLİ.",
  yer:"Silistre, Tuna'nın sağ yakası",
  yer_id:"Silistre",
  kisiler:"General N. M. Kamenski",
  d:"1809 sonbaharında Bagration'un kuşatmasına dayanan Silistre, 1810 seferinde başkumandan Kamenski'nin emriyle yeniden kuşatıldı. Mayıs sonunda başlayan kuşatma işleri birkaç gün sürdü ve kale, garnizonun serbestçe çıkması şartıyla teslim oldu. Aynı günlerde Pazarcık fırtınayla alındı, Hezargrad düştü. Ruslar Silistre'yi bir yıl tuttu; 1811 baharında Kutuzov surları havaya uçurup kaleyi bıraktı.",
  ic_not_gun:"ESBE «Силистрия» '29-го мая крепость была сдана' — Jülyen, +12 ⇒ 10 Haziran 1810 G. 🔴 KAYNAK ÇELİŞKİSİ (1 gün): ESBE-TV aynı olayı '30 сдалась Силистрия' (30 Mayıs J = 11 Haziran G) diye veriyor. Özel madde («Силистрия») esas alındı, çelişki bildirildi. TDV silistre yalnız '1810'da şehir Ruslar tarafından bombalandı' der, gün vermez.",
  ic_not_d:"Veride Silistre'nin 1810-1811 işgal kaydı YOK (olaylar_ek21.js 1811-05-01 'Silistre'nin tahliyesi' maddesi kırılmasız duruyor). Öneri: YAMA-KARADENIZ-0914 SIL-1810.",
  kaynak:"ESBE «Силистрия» (ru.wikisource): '29-го мая крепость была сдана на условии свободного…' · ESBE «Турецкие войны России»: '30 сдалась Силистрия' · TDV silistre",
  duygu:["😔"] },

// ── 1810 · Niğbolu ve Kule ───────────────────────────────────────────
{ taraflar: ["osmanli"], kimlik:"m-014631","toprak":true,  onem:3, dunya:1, bolge_onem:2, puan_s:"v2", t:"1810-10-01", k:"kayip", kapsam:"ic", etiket:["savas","toprak-kayip","konu-askeri"],
  b:"Niğbolu ve Kule'nin (Turnu) direnmeden Ruslara teslimi",
  gun:"Ekim 1810",
  kesinlik:"ay",
  yer:"Niğbolu ve Kule (Turnu Măgurele), Tuna boyu",
  yer_id:"Niğbolu",
  kisiler:"General N. M. Kamenski, General Kutuzov",
  d:"Rusçuk ve Yergöğü'nün teslim olmasının ardından başkumandan Kamenski Sırbistan sınırına kadar Tuna kalelerini almak için nehir boyunca batıya yürüdü. Niğbolu ve karşı yakadaki Kule direnmeden teslim oldu; Rus müfrezeleri Plevne, Lofça ve Selvi'yi alıp tahkimatını yıktı. Ruslar Niğbolu'yu altı ay tuttu ve 1811 Nisanında kaleyi havaya uçurarak bıraktı.",
  ic_not_gun:"TDV nigbolu yalnız ayı verir ('1810 yılı Ekim ayında'); ESBE-TV yürüyüşün başlangıcını '9 окт.' (J = 21 Ekim G) verir, teslim günü yok. Ay kodu 1810-10-01 + kesinlik:'ay'. Veride Niğbolu isg:rusya f:1810-10-01 kesinlik alanı taşımıyor — YAMA-KARADENIZ NIG-KES.",
  kaynak:"TDV nigbolu: '1810 yılı Ekim ayında … Kutuzov'un kuvvetleri tarafından ele geçirildi' · ESBE «Турецкие войны России»: 'Никополь и Турно сдались без сопротивления'",
  duygu:["😔"] },

// ── 1811 · Rusçuk muharebesi ve boşaltma ─────────────────────────────
{ taraflar: ["osmanli"], kimlik:"m-014646", onem:3, dunya:2, bolge_onem:3, puan_s:"v2", tur:"savas", t:"1811-07-04", ic_not_takvim:"TAKVİM-1015 (Emre #10: atlas günleri Gregoryen, Jülyen gün çevrildi): Jülyen 1811-06-22 (Rusçuk muharebesi; ESBE «Турецкие войны России» 'а 22 атаковал', eski takvim) = Gregoryen 1811-07-04", k:"savas", kapsam:"ic", etiket:["savas","toprak-kazanc","konu-askeri"],
  b:"Rusçuk Muharebesi ve Kutuzov'un Rusçuk'u yıkıp Tuna'nın sol yakasına çekilmesi",
  gun:"4 Temmuz 1811 (Jülyen 22 Haziran) — muharebe; çekilişin günü kaynakta yok", ic_not_b:"KUTU-H6-1015: t Gregoryen karşılıktan kaynağın Jülyen gününe döndürüldü (VERI-YAPISI TAKVİM; KARARLAR-1014 m.28). Aşağıdaki ic_not_gun ESKİ çeviri gerekçesidir — TAKVİM-1015 (Emre #10) ile bu dönüş geri alındı, ic_not_gun'daki çeviri yeniden GEÇERLİ.",
  yer:"Rusçuk, Tuna'nın sağ yakası",
  yer_id:"Rusçuk",
  kisiler:"General Kutuzov, Sadrazam Ahmed Paşa",
  d:"Haziran başında Şumnu'dan çıkan sadrazam Rusçuk önünde Rus ordusuna saldırdı, yenilerek güneydeki tahkimli mevziine çekildi. Kutuzov kazandığı bu muharebeye rağmen Rusçuk'ta kalmayı tehlikeli buldu; kalenin istihkâmlarını yıktırdı ve bütün kuvvetlerini Tuna'nın sol yakasına geçirdi. Sadrazam boşaltılan Rusçuk'u yeniden aldı. Böylece Kaminski'nin kanlı bir kuşatmanın ardından 26 Eylül 1810'da teslim aldığı şehirde Rus tutuşu dokuz ay sürmüş oldu. TDV'nin kaydına göre Kutuzov ayrılmadan önce şehir etrafındaki istihkâmın ve ortaçağ kalesinin havaya uçurulmasını emretti; çıkan yangında 1810'da şehirde bulunan otuz sekiz caminin on ikisi ve sekiz mescidden ikisi bütünüyle yıkıldı. Aynı yılın sonbaharında Osmanlı ordusunun Tuna'yı geçmesi Slobozia kuşatmasıyla sonuçlanacaktı.",
  ic_not_gun:"ESBE-TV 'а 22 атаковал русских у Рущука' (Haziran, Jülyen, +12 ⇒ 4 Temmuz 1811 G). Çekiliş günü birincil kaynakta doğrulanamadı: arama özetlerinde 27 Haziran J (=9 Tem G) ve BRE'ye atfedilen '28 июня (10 июля)' geçiyor, ikisi de metinden okunamadı. ⇒ Veride Rusçuk isg t:1811-07-04 ALT SINIR (muharebe günü; tahliye bundan sonra). TDV ruscuk '1811 Haziranı' Jülyen Haziranı olarak okunur. Eski olaylar_ek21.js 1811-06-01 'Kutuzov Rusçuk'u boşalttı' maddesi (TDV ay kodu, muharebeden 33 gün ÖNCE) bu maddeye BİRLEŞTİRİLDİ — KIRILMASIZ-9, 19 Eyl 2026, 1.MURAT M-4632 (B). BRE doğrulanırsa isg t → 1811-07-10.",
  kaynak:"ESBE «Турецкие войны России» (ru.wikisource): 'Кутузов … разрушив его укрепления, переправил все войска на левый берег' · 'По отступлении Кутузова на левый берег визирь занял Рущук' · TDV ruscuk",
  duygu:["⚔️"] },

// ── 1828 · Prut geçişi ───────────────────────────────────────────────
{ taraflar:["osmanli", "eflak", "bogdan"], kimlik:"m-015035", toprak:true, onem:4, dunya:2, bolge_onem:4, puan_s:"v2", tur:"savas", t:"1828-05-07", ic_not_takvim:"TAKVİM-1015 (Emre #10: atlas günleri Gregoryen, Jülyen gün çevrildi): Jülyen 1828-04-25 (Rus kolordusunun Memleketeyn'e girişi; ESBE «Турецкие войны России» '25 апр.', eski takvim) = Gregoryen 1828-05-07", k:"savas", kapsam:"ic", etiket:["savas", "toprak-kayip", "konu-askeri", "eflak", "bogdan", "rusya"], b:"Rus 6. Piyade Kolordusunun Prut'u geçip Memleketeyn'e girmesi (1828-1829 Osmanlı-Rus Savaşı)", gun:"7 Mayıs 1828 (Jülyen 25 Nisan)", ic_not_b:"KUTU-H6-1015: t Gregoryen karşılıktan kaynağın Jülyen gününe döndürüldü (VERI-YAPISI TAKVİM; KARARLAR-1014 m.28). Aşağıdaki ic_not_gun ESKİ çeviri gerekçesidir — TAKVİM-1015 (Emre #10) ile bu dönüş geri alındı, ic_not_gun'daki çeviri yeniden GEÇERLİ.", yer:"Prut — Boğdan ve Eflak", yer_id:"Yaş", kisiler:"Mareşal Wittgenstein, General Geismar", d:"Rusya'nın 26 Nisan 1828'deki savaş ilanının ardından Mareşal Wittgenstein'ın ordusu harekâta geçti. 6. Piyade Kolordusu Prut'u geçerek Boğdan ve Eflak'a girdi, öncüsü General Geismar komutasında Küçük Eflak'a yöneldi. Birkaç gün sonra 7. Kolordu İbrail'i kuşattı; 3. Kolordu ise İsmail ile Reni arasında Tuna'yı geçmeye hazırlandı. Memleketeyn 1834'e kadar Rus işgalinde kalacaktı. Ruslar, savaş tazminatı ödenene kadar Memleketeyn'de kalmaya karar vermişti.", ic_not_gun:"ESBE-TV '25 апр. 6-й пех. корпус вступил в княжества' — Jülyen, +12 ⇒ 7 Mayıs 1828 G. Mevcut 1828-04-26 savaş başlangıcı maddesi (olaylar_ek5.js) ilanı, bu madde girişi tarihler. PAKET-RUS isg önerisi (Yaş·Bükreş 1828 f:05-07) bu kırılmayı taşır.", kaynak:"TDV İslâm Ansiklopedisi, «EDİRNE ANTLAŞMASI» https://islamansiklopedisi.org.tr/edirne-antlasmasi — «Rusya ise … savaş açmıştı (26 Nisan 1828). … Ruslar Boğdan’a girdikleri» [yalnız yıl teyitli; gün teyitsiz] ; ESBE «Турецкие войны России» (ru.wikisource): '25 апр. 6-й пех. корпус вступил в княжества' · '1 мая 7-й пех. корпус обложил крепость Браилов' · TDV `edirne-antlasmasi` (savaş ilanı 26 Nisan 1828) · TDV `bogdan` · Brockhaus-Efron (ESBE), «Турецкие войны России»", duygu:["⚔️"], ic_not_ikiz:"İKİZ6-0101: aynı olayı anlatan maddeler birleştirildi. önceki metin: «Rusya'nın savaş ilanının ardından Mareşal Wittgenstein'ın ordusu harekâta geçti. 6. Piyade Kolordusu Prut'u geçerek Boğdan ve Eflak'a girdi, öncüsü General Geismar komutasında Küçük Eflak'a yöneldi. Birkaç gün sonra 7. Kolordu İbrail'i kuşattı; 3. Kolordu ise İsmail ile Reni arasında Tuna'yı geçmeye hazırlandı. Memleketeyn 1834'e kadar Rus işgalinde kalacaktı.» ‖ «Rus ordusu Prut'u geçti — Memleketeyn yeniden işgal edildi» (m-015034, kronoloji_cok_romanya.js, 1828-05-07 · 7 Mayıs 1828 (Jülyen takvimi)) metni: «Rusya'nın 26 Nisan 1828'de savaş açmasının ardından Rus ordusu Prut'u geçip Eflak ve Boğdan'ı işgal etti. Ruslar, savaş tazminatı ödenene kadar Memleketeyn'de kalmaya karar verdiler.» notu: TAKVİM-1015 (Emre #10: atlas günleri Gregoryen, Jülyen gün çevrildi): Jülyen 1828-04-25 (Rus kolordusunun Memleketeyn'e girişi; ESBE «Турецкие войны России» '25 апр.', eski takvim) = Gregoryen 1828-05-07 / 7 Mayıs 1828 (ESBE: 25 Nisan Jülyen) — gün komşudan: Yaş/Bükreş işgal kaydı, kaynağı ESBE «Турецкие войны России»" },

// ── 1829 · Silistre ikinci kez ───────────────────────────────────────
{ taraflar: ["osmanli"], kimlik:"m-015058","toprak":true,  onem:3, dunya:1, bolge_onem:3, puan_s:"v2", t:"1829-06-30", ic_not_takvim:"TAKVİM-1015 (Emre #10: atlas günleri Gregoryen, Jülyen gün çevrildi): Jülyen 1829-06-18 (Silistre'nin teslimi; ESBE «Турецкие войны России» '18 июня крепость эта сдалась', eski takvim) = Gregoryen 1829-06-30", k:"kayip", kapsam:"ic", etiket:["savas","toprak-kayip","konu-askeri"],
  b:"Silistre'nin Dibiç'e teslimi — 1836'ya kadar sürecek Rus işgali",
  gun:"30 Haziran 1829 (Jülyen 18 Haziran)", ic_not_b:"KUTU-H6-1015: t Gregoryen karşılıktan kaynağın Jülyen gününe döndürüldü (VERI-YAPISI TAKVİM; KARARLAR-1014 m.28). Aşağıdaki ic_not_gun ESKİ çeviri gerekçesidir — TAKVİM-1015 (Emre #10) ile bu dönüş geri alındı, ic_not_gun'daki çeviri yeniden GEÇERLİ.",
  yer:"Silistre, Tuna'nın sağ yakası",
  yer_id:"Silistre",
  kisiler:"General Dibiç (Diebitsch), General Schilder",
  d:"1829 seferinin başında yeni Rus başkumandanı Dibiç ilk hedef olarak Silistre'yi seçti. General Schilder'in yönettiği kuşatma işlerine garnizon inatla karşı koydu; Dibiç kuvvetlerinin bir kısmını kuşatmada bırakıp sadrazamın arkasına yürüdü. Kuşatma sürdü ve kale teslim oldu. Ruslar Silistre'yi savaş bittikten sonra da 1836'ya kadar ellerinde tuttular.",
  ic_not_gun:"ESBE-TV 'и 18 июня крепость эта сдалась' (1829 bağlamı, Jülyen, +12 ⇒ 30 Haziran 1829 G). TDV silistre '1827-1828 savaşı esnasında Ruslar tekrar Silistre'yi aldılar' diyor — TDV yılı ESBE'nin kuşatma kronolojisiyle çelişiyor (ESBE 1828 kuşatması sonuçsuz, teslim 1829). Gün veren ESBE esas alındı, çelişki bildirildi.",
  ic_not_d:"Veride Silistre 1829-1836 Rus işgali YOK. Öneri: YAMA-KARADENIZ SIL-1829.",
  kaynak:"ESBE «Турецкие войны России» (ru.wikisource): 'осада Силистрии шла успешно, и 18 июня крепость эта сдалась' · ESBE «Силистрия»: 'В 1829 г. новый главнокомандующий, ген. Дибич, избрал первым предметом своих действий С.' · TDV silistre",
  duygu:["😔"] },

// ── 1836 · Silistre boşaltıldı ───────────────────────────────────────
{"taraflar":["osmanli"],"kimlik":"m-015221","toprak":true,"onem":2,"dunya":1,"bolge_onem":2,"puan_s":"v2","t":"1836-09-11","k":"siyaset","kapsam":"ic","etiket":["toprak-kazanc","konu-diplomasi"],"b":"Rusların Silistre'yi boşaltması","gun":"11 Eylül 1836","yer":"Silistre","yer_id":"Silistre","d":"1829 Edirne Antlaşması'ndan sonra Ruslar Silistre'yi boşaltmadı ve savaş tazminatının ödenmesini bekledi. Son taksitin ardından kale 11 Eylül 1836'da boşaltıldı. Rus askerlerinin çekilmesinden sonra vali Selim Paşa yarısı yıkılmış şehrin ortasına büyük, tek kubbeli bir cami yaptırdı.","ic_not_gun":"GEZI-OSMANLI3-3012: gün Cem Düzen, Karadeniz Araştırmaları XXIII/91 (2026), s. 1683 (BOA, HAT 1600/83), okundu; tahliyenin tazminata bağlanması da aynı makaledendir.","kaynak":"Cem Düzen, «Aşağı Tuna'da Osmanlı-Rus Mücadelesi: 1828-1829 Savaşı'nda Silistre'nin Tahkimi, Muhasarası, İşgali ve Tahliyesi», Karadeniz Araştırmaları XXIII/91 (2026), s. 1683 (https://dergipark.org.tr/tr/download/article-file/6206540) · TDV silistre: 'Ruslar 1836'ya kadar Silistre'yi ellerinde tuttular' · 'Rus askerlerinin şehri boşaltmasının ardından Vali Selim Paşa'","duygu":["📌"]},

// ── 1853 · Prut geçişi ───────────────────────────────────────────────
// KUTU-G2-1014 (0035/H-0090): savaş ilanından (1853-10-04) üç ay önce, ilansız işgal.
{ taraflar: ["osmanli"], kimlik:"m-015547","toprak":true,  onem:4, dunya:3, bolge_onem:4, puan_s:"v2", tur:"savas", t:"1853-07-03", ic_not_takvim:"TAKVİM-1015 (Emre #10: atlas günleri Gregoryen, Jülyen gün çevrildi): Jülyen 1853-06-21 (Rus öncü kuvvetinin Prut geçişi; VE (Sytin) «Восточная война 1853—56 гг.» '21 июня', eski takvim) = Gregoryen 1853-07-03", k:"savas", kapsam:"ic", etiket:["savas","konu-askeri"],
  b:"Rus ordusunun Prut'u geçip Memleketeyn'i (Eflak-Boğdan) işgale başlaması — Kırım Savaşı'na giden yol",
  gun:"3 Temmuz 1853 (Jülyen 21 Haziran)", ic_not_b:"KUTU-H6-1015: t Gregoryen karşılıktan kaynağın Jülyen gününe döndürüldü (VERI-YAPISI TAKVİM; KARARLAR-1014 m.28). Aşağıdaki ic_not_gun ESKİ çeviri gerekçesidir — TAKVİM-1015 (Emre #10) ile bu dönüş geri alındı, ic_not_gun'daki çeviri yeniden GEÇERLİ.",
  yer:"Prut — Besarabya ile Boğdan arasındaki sınır",
  yer_id:"Yaş",
  kisiler:"Prens Mihail Gorçakov, General Anrep-Elmpt, I. Nikola",
  d:"Kudüs'teki kutsal yerler anlaşmazlığında Menşikov'un istekleri Bâbıâli'ce reddedilince Çar I. Nikola, Osmanlı'ya bağlı Tuna beyliklerinin 'Türkiye haklı taleplerimizi karşılayana dek rehin olarak' işgalini emretti. Prens Gorçakov komutasındaki ordunun öncüsü Prut'u geçti ve on iki gün sonra Bükreş'e ulaştı; arkasından ana kuvvet üç kol hâlinde beyliklere yayıldı. Savaş ilan edilmeden yapılan bu işgal Avrupa'da diplomatik krize, Ekim 1853'te de Osmanlı'nın savaş ilanına yol açtı; Ruslar beylikleri ancak 1854 yazında Avusturya'nın baskısıyla boşalttı.",
  ic_not_gun:"Военная энциклопедия (Sytin, 1911-1915) «Восточная война 1853—56 гг.» (ru.wikisource ВЭ/ВТ): '21 июня авангард армии … под нач. г.-ад. гр. Анрепа-Эльмпта, переправился через Прут и 3 июля вступил в Бухарест' — Jülyen, +12 ⇒ 3 Temmuz 1853 G (Bükreş: 15 Temmuz G). ESBE «Восточная война» işgal emrini ('в залог') verir, gün vermez. TDV (abdulmecid · memleketeyn · paris-antlasmasi) gün vermez (KUTU-COZUM-1014 ölçümü). Candan Badem, The Ottomans and the Crimean War (1853-1856), doktora tezi, Sabancı Üniv. 2007, s. 78: 'On 2 July the Russian armies … crossed the river Pruth' (takvim belirtilmez; haber Bâbıâli'ye 7 Temmuz'da ulaştı) — bir günlük fark, çözülmedi; öncünün geçişi için Sytin'in Jülyen günü esas alındı. Bükreş gününün dayanağı: Ye. P. Kovalevski, Voyna s Turtsiyey i razrıv s zapadnımi derjavami v 1853 i 1854 godah (archive.org kovalevskijepvojnasturtsiejirazryvszap94, okundu): öncü 3 Temmuz Jülyen (15 Temmuz 1853) günü Bükreş'e vardı, 6 Temmuz Jülyen (18 Temmuz) günü şehirden geçti. Rus işgali 30.12.2026'da isg: dilimi olarak yazıldı (Boğdan 3 Temmuz, Eflak 15 Temmuz 1853). Koşu 1228'e yetişmedi; 1228'den sonraki ilk tam koşuda görünür. · gezi-osmanli9-3112",
  kaynak:"Военная энциклопедия (Sytin, 1911-1915), «Восточная война 1853—56 гг.» (ru.wikisource): '21 июня авангард армии … переправился через Прут и 3 июля вступил в Бухарест' · ESBE «Восточная война»: 'приказал русским войскам (80 тыс.) занять … дунайские княжества … «в залог»'",
  duygu:["⚔️"] },

];
