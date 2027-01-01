// =====================================================================
// OLAYLAR_2S0920 — Değişmez 2s borcu (YABANCI-YABANCI toprak değişimi)
// AMERIKA-KRONO-0920 oturumu · 20 Eylül 2026 · görevlendiren 1.MURAT
// =====================================================================
// NİÇİN VAR: DENETIM-YER-0920'nin yer şartından sonra `py arac/denetle.py`
// 201 AÇIK 2s kırılması ölçüyor. Bu dosya o borcun ilk partisini kapatır.
//
// ⚠️ HENÜZ CANLI DEĞİL — index.html'e bağlamayı 1.MURAT yapacak.
//
// 🔴 YER ŞARTI: `denetle.py` bir kırılmayı ancak HER yerleşimi açıklanmışsa
// kapatır. Bu yüzden her maddenin `yer` alanı o kırılmanın BÜTÜN
// yerleşimlerini tek tek sayar — kısaltma yapılmadı, madde şişse de.
//
// KAYNAK: hepsi TDV İslâm Ansiklopedisi, her slug 20 Eylül 2026'da
// HTTP 200 ile doğrulandı ve gövdesi OKUNARAK alıntılandı (alıntılar
// `kaynak:` alanında AYNEN tırnak içindedir). Vikipedi dayanak DEĞİL.
// Ölü slug tuzağına düşülen iki madde: `hersek` ve `temesvar` yönlendirme
// gövdesi döndü (`bosna-hersek` · `timisvar`) — doğrusu kullanıldı.
//
// 🔴 TDV GÜNÜ ATLASIN GÜNÜNÜ TUTMAYAN ÜÇ MADDE — tarih KAYNAĞIN günüdür,
// kırılmaya ÇEKİLMEDİ (CLAUDE.md §4 "atlas referans değildir"):
//   1912-10-02 Priştine  (atlas kırılması 1912-10-22, 20 gün fark)
//   1912-11-18 Manastır  (atlas kırılması 1912-11-19, TDV "14-18 Kasım")
//   1552-08-01 Lugoş     (atlas kırılması 1552-08-06, TDV yalnız "Ağustos")
// Üçü de ±30 gün penceresinde kaldığı için kırılmayı kapatır; farkı
// `ic_not_d` alanında yazdım. Veri düzeltmesi ÖNERİSİ teslim mesajındadır.
// =====================================================================

window.OLAYLAR_2S0920 = [

// ── 1387 · Karaferye ─────────────────────────────────────────────────
{ taraflar: ["osmanli"], "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] hassasiyet: GÜN ¦ NOT: TDV aynı maddede ÇELİŞKİLİ iki tarih daha verir (Meteora yazmasına göre 1385-86; Aya Yorgi kitâbesine göre 9 Nisan 1433) ve bunları kendisi 'zihin karıştıran' diye niteler — atlas verisi 8 Mayıs 1387'yi taşıdığı için o gün alındı", kimlik:"m-008876","toprak":true,  t:"1387-05-08", k:"fetih", onem:3, dunya:2, kapsam:"ic", yer_id:"Karaferye (Veria)",
  b:"Karaferye'nin (Veria) Osmanlı hâkimiyetine girmesi",
  gun:"8 Mayıs 1387", yer:"Karaferye (Veria)", kisiler:"I. Murad, Çandarlı Halil Hayreddin Paşa",
  etiket:["askeri","toprak-kazanc","konu-askeri"],
  d:"Selânik'in 1387'de teslim olmasıyla aynı yıl içinde Aşağı Makedonya'nın iç kesimindeki Karaferye de Osmanlı hâkimiyetine girdi. Şehir, Selânik ile Teselya arasındaki yolun düğüm noktasıydı.",
  kaynak:"TDV `karaferye` — AYNEN: \"Diğer Yunan kaynakları ise şehrin Türkler tarafından alınmasının 8 Mayıs 1387'de olduğunu yazar.\" · NOT: TDV aynı maddede çelişen iki tarih daha verir (Meteora yazmasına göre 1385-86; Aya Yorgi kitâbesine göre 9 Nisan 1433) ve bunları kendisi 'zihin karıştıran' diye niteler — atlas verisi 8 Mayıs 1387'yi taşıdığı için o gün alındı" },

// ── 1552 · Lugoş ─────────────────────────────────────────────────────
{"taraflar":["osmanli"],"kimlik":"m-011223","toprak":true,"t":"1552-08-06","k":"fetih","onem":2,"dunya":2,"kapsam":"ic","yer_id":"Lugos (Lugoj)","b":"Lugoş (Lugoj) ve Karánşebeş kalelerinin fethi — Temeşvar seferinin devamı","gun":"6 Ağustos 1552 (TDV: Ağustos)","yer":"Lugos (Lugoj), Karánşebeş (Caransebeş), Banat","kisiler":"Kara Ahmed Paşa","etiket":["askeri","toprak-kazanc","konu-askeri"],"d":"Temeşvar kalesi üç haftalık direnişten sonra 26 Temmuz 1552'de teslim oldu. Ağustosta Lugoş ve Karánşebeş kaleleri de alındı; Mureş vadisi boyunca on beş kale ele geçirildi ve merkezi Temeşvar olan yeni bir beylerbeyilik kuruldu.","kaynak":"TDV `timisvar` (`temesvar` yönlendirme gövdesi döndürür) — AYNEN: \"Üç haftalık direnişten sonra 4 Şâban 959'da (26 Temmuz 1552) kale garnizonu teslim oldu.\" ve \"Ağustosta Lugoş (Lugoj) ve Karánşebeş (Caransebeş) kaleleri fethedildi. Mureş vadisi boyunca on beş kale ele geçirildi.\" · kaynak yalnız ay verir","ic_not_d":"Atlas kırılması 1552-08-06'da duruyor; TDV yalnız 'Ağustosta' der, gün vermez. Tarih kaynağın hassasiyetinde (ay) yazıldı, kırılmanın gününe ÇEKİLMEDİ — fark 5 gün, pencere içinde.","ic_not":"t ay başından 6 Ağustos'a: Lugos ve Karánsebes kayıtlarının günü (Bánlaky 13. cilt, depodaki okuma); TDV yalnız «Ağustosta» der · GEZI-OSMANLI3-3012 | [01.01.2027: kaynak alanından taşınan çalışma notu] hassasiyet: AY (Ağustos 1552)"},

/* ═══════════════════════════════════════════════════════════════════
   🔴 BEŞ MADDE YAZILDI VE GERİ ÇEKİLDİ (20 Eylül 2026, aynı oturum)

   1672-10-18 Bucaş · 1699-01-26 Karlofça · 1718-07-21 Pasarofça ·
   1856-03-30 Paris · 1923-07-24 Lozan maddelerini yazdım; `denetle.py`
   "mükerrer madde: 5 şüpheli çift" diye İHLAL verdi. Sebep: BU BEŞ OLAYIN
   MADDESİ ZATEN VAR (data/olaylar.js:99, :103 · data/olaylar_ek5.js:346,
   :516 ve Lozan maddesi). Kırılmanın açık görünmesinin sebebi maddenin
   YOKLUĞU değil, mevcut maddenin `yer` alanının DAR olması:
       olaylar.js:99  Bucaş   → yer:"Bucaş, Podolya"
       olaylar.js:103 Karlofça→ yer:"Karlofça, Sırbistan"
   Kırılmadaki Braslav, Vinnitsa, Kamaniçe, Nadin, Vrana… bu alanda
   geçmiyor, yer şartı da her yerleşimi tek tek soruyor.
   ⇒ DOĞRU ÇARE İKİNCİ MADDE DEĞİL: ya mevcut maddenin `yer` alanı
   genişletilmeli, ya da yerleşimlere `m:` (bölge) yazılmalı — Braslav ve
   Vinnitsa'da (yerlesimler_ukrayna_0916.js) `m:` alanı HİÇ YOK; `m:"Podolya"`
   yazılsa mevcut Bucaş/Karlofça maddesi kırılmayı kendiliğinden kapatır.
   İkisi de BAŞKA OTURUMUN dosyası ⇒ yazmadım, teslimde önerdim.
   ═══════════════════════════════════════════════════════════════════ */

// ── 1912 · Priştine ──────────────────────────────────────────────────
{ taraflar: ["osmanli"], "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] hassasiyet: GÜN", kimlik:"m-016857","toprak":true,  t:"1912-10-22", k:"kayip", onem:3, dunya:3, kapsam:"ic", yer_id:"Priştine",
  b:"Priştine'nin Sırp ordusunun eline geçmesi",
  gun:"22 Ekim 1912", yer:"Priştine, Kosova", kisiler:"Sırp ordusu",
  etiket:["askeri","toprak-kaybi","konu-askeri"],
  d:"Birinci Balkan Savaşı'nda Kosova'ya giren Sırp ordusu Priştine'yi aldı ve şehirde yeniden Sırplaştırma siyaseti başladı. Priştine'nin düşüşü, Kosova vilâyetindeki Osmanlı direnişinin çözülmesinin ilk halkalarındandır.",
  kaynak:"Yakup Ahbab, 'Kuzey Makedonya 1912', İÜ Tarih Dergisi (dergipark 353908) s.8: 'Sırbistan I. Ordusu 19 Ekim günü sınırı geçerek … 20 ve 22 Ekim’de Priştine Sırp kuvvetleri tarafından ele geçirilmiştir' · Ayşe Özkan, Tarihin Peşinde 15, s.12: '21 Ekim’de Priştine' · TDV `pristine` '2 Ekim 1912' der (aşağıda)",
  ic_not_d:"KUTU-H6-1015 (0076/H-0151): madde 2 Ekim'den 22 Ekim'e alındı. TDV `pristine` AYNEN \"2 Ekim 1912 tarihinde Sırp ordusu Priştine'yi alarak…\" der; ama Sırbistan savaşı 18 Ekim'de ilân etti ve ordusu 19 Ekim'de sınırı geçti (Ahbab, Özkan) — 2 Ekim Jülyen okunsa da (15 Ekim G) savaş öncesine düşer ⇒ TDV rakamı hatalı sayıldı, iki akademik kaynağın günü alındı. Atlas verisi zaten 1912-10-22. Eski not: 'Madde TDV'nin gününe yazıldı (atlas referans değildir)'." },

// ── 1912 · Manastır ──────────────────────────────────────────────────
{ taraflar: ["osmanli"], kimlik:"m-016880","toprak":true,  t:"1912-11-18", k:"kayip", onem:3, dunya:3, kapsam:"ic", yer_id:"Manastır",
  b:"Manastır'ın Sırp kuvvetlerince işgali",
  gun:"14-18 Kasım 1912", yer:"Manastır (Bitola)", kisiler:"Sırp kuvvetleri",
  etiket:["askeri","toprak-kaybi","konu-askeri"],
  d:"Birinci Balkan Savaşı'nda Makedonya'nın en önemli idarî ve askerî merkezlerinden Manastır, beş gün süren çarpışmaların ardından Sırp kuvvetlerinin eline geçti. Şehrin kaybı, Osmanlı Devleti'nin Makedonya'daki varlığının fiilen sona ermesi demekti.",
  kaynak:"TDV `manastir--makedonya` (`manastir` maddesi CANLI ama YANLIŞ madde — manastır kurumunu anlatır) — AYNEN: \"Manastır 14-18 Kasım 1912'de Sırp kuvvetleri tarafından işgal edildi\"",
  ic_not_d:"Atlas kırılması 1912-11-19'da duruyor; TDV 14-18 Kasım aralığını verir. Tarih aralığın SON gününe yazıldı, kırılmanın gününe çekilmedi (1 gün fark).", "odak_yer":["Manastır", "Pirlepe (Prilep, Makedonya)"], "ic_not":"TOPRAKSIZ-DUZELT-0101: Pirlepe'nin (Prilep) kendi günü okunmadı; harita bu günü komşu şehirden alır (BEYANLI YAKLAŞIKLIK). | [01.01.2027: kaynak alanından taşınan çalışma notu] TDV `manastir--makedonya` (`manastir` slug'ı CANLI ama YANLIŞ madde — manastır kurumunu anlatır) — AYNEN: \"Manastır 14-18 Kasım 1912'de Sırp kuvvetleri tarafından işgal edildi\" ¦ hassasiyet: GÜN (aralığın son günü alındı)" },

// ── 1912 · Arnavutluk'un istiklâli ───────────────────────────────────
{"taraflar":["osmanli"],"kimlik":"m-016886","toprak":true,"t":"1912-11-28","k":"siyaset","onem":4,"dunya":4,"kapsam":"ic","yer_id":"Avlonya","b":"Arnavutluk'un istiklâlinin ilânı — Avlonya'da İsmâil Kemali","gun":"28 Kasım 1912","yer":"Avlonya, Kanina, Arnavutluk","kisiler":"İsmâil Kemali (Vlora)","etiket":["siyasi","toprak-kaybi","konu-siyasi"],"d":"Balkan Savaşı orduları Arnavut vilâyetlerine girerken İsmâil Kemali Avlonya'da Arnavutluk'un istiklâlini ilân etti ve geçici bir hükûmet kurdu. Hükûmetin merkezi Avlonya'ydı. Kuzeyi Sırplar ve Karadağlılar işgal ediyor, İşkodra ile Yanya'yı ise Osmanlı ordusu savunuyordu. Arnavutluk’un geleceği 30 Mayıs 1913 Londra Antlaşması’yla büyük devletlere bırakıldı.","kaynak":"TDV `arnavutluk` — AYNEN: \"28 Kasım 1912'de İsmâil Kemali, Avlonya'da Arnavutluk'un istiklâlini ilân etti\" · M. E. Durham, The Struggle for Scutari (1914; archive.org struggleforscuta00durhuoft, okundu 30.12.2026), s. 234 · W. Miller, The Ottoman Empire and Its Successors (1923; archive.org ottomanempireitsmill, okundu 30.12.2026), s. 504 ve 508-509","ic_not":"Öteki 13 Arnavut yerinin hukukî devri Londra gününe alındı (m-016909); yer listesi buna göre kısaldı · Koşu 1228’e yetişmedi; 1228’den sonraki ilk tam koşuda görünür · GEZI-OSMANLI8-3112 | [01.01.2027: kaynak alanından taşınan çalışma notu] hassasiyet: GÜN"},

// ── 1912 · Ohri ve Debre ─────────────────────────────────────────────
{"taraflar":["osmanli"],"kimlik":"m-016887","toprak":true,"t":"1912-11-29","k":"kayip","onem":3,"dunya":2,"kapsam":"ic","yer_id":"Ohri","b":"Ohri ve Debre'de Osmanlı hâkimiyetinin sona ermesi","gun":"29 Kasım 1912","yer":"Ohri, Debre (Dibra)","kisiler":"Sırp ordusu","etiket":["askeri","toprak-kaybi","konu-askeri"],"d":"Manastır'ın düşüşünden on bir gün sonra Sırp ordusu batı Makedonya'nın göller bölgesine girdi; Ohri'de beş asırlık Osmanlı hâkimiyeti sona erdi ve kuzeydeki Debre de aynı harekât içinde elden çıktı.","kaynak":"TDV `ohri` — AYNEN: \"Ohri'deki Osmanlı hâkimiyeti 29 Kasım 1912'de tamamen sona erdi ve şehir Sırp ordusunun eline geçti.\" · NOT: Debre için TDV bu maddede ayrı gün vermez; aynı harekâtın parçası olarak anıldı","ic_not":"m-016885 (28 Kasım) Debre’yi, bu madde Ohri’yi anlatır; ikiz değildir · GEZI-OSMANLI8-3112 | [01.01.2027: kaynak alanından taşınan çalışma notu] hassasiyet: GÜN"},

// ── 1913 · İşkodra ───────────────────────────────────────────────────
{"taraflar":["osmanli"], "ic_not_d_da4": "DOGUASYA4-0101: okura görünen editör notu çıkarıldı: «; harita bu süreyi işgal taramasıyla gösterir»","kimlik":"m-016903","toprak":true,"t":"1913-04-23","k":"kayip","onem":3,"dunya":3,"kapsam":"ic","yer_id":"İşkodra","b":"İşkodra'nın Karadağlılar tarafından işgali","gun":"23 Nisan 1913","yer":"İşkodra (Shkodër), Drivasto","kisiler":"Hasan Rıza Paşa, Esad Paşa (Toptanî), Karadağ ordusu","etiket":["askeri","toprak-kaybi","konu-askeri"],"d":"Birinci Balkan Savaşı'nın en uzun kuşatmalarından biri İşkodra'da yaşandı; aylarca süren direnişin ardından şehir Karadağ kuvvetlerine bırakıldı. İşkodra, savaşın sonuna kadar dayanan son Osmanlı kalelerindendi. Yakındaki Drivasto da aynı günlerde işgal altındaydı. Karadağ şehri üç hafta sonra büyük devletlere bırakmak zorunda kaldı.","kaynak":"TDV `balkan-savasi` — AYNEN: \"Karadağlılar da 23 Nisan'da İşkodra'yı işgal ettiler\"","ic_not":"Karadağ dönemi `s:` yerine `isg:` yazıldı · GEZI-OSMANLI8-3112 | [01.01.2027: kaynak alanından taşınan çalışma notu] hassasiyet: GÜN"},
{"kimlik":"m-016905","toprak":true,"t":"1913-05-14","k":"kayip","onem":3,"dunya":3,"kapsam":"ic","yer_id":"İşkodra","b":"Karadağ İşkodra'yı boşalttı; büyük devletlerin uluslararası kolordusu şehre girdi","gun":"14 Mayıs 1913","yer":"İşkodra (Shkodër), Drivasto","kisiler":"Karadağ ordusu, uluslararası kolordu","etiket":["askeri","toprak-kaybi","konu-askeri"],"taraflar":["karadag","arnavutluk-bagimsiz","osmanli"],"d":"Kral Nikola, Adriyatik'teki uluslararası donanma ablukasına ve Avusturya'nın savaş tehdidine dayanamadı. Karadağ, 23 Nisan 1913'te aldığı İşkodra'yı 14 Mayıs 1913'te boşalttı; şehre Amiral Burney'in başkanlığında uluslararası bir kuvvet girdi. Yakındaki Drivasto da boşaltıldı. Osmanlı'nın hukukî hâkimiyeti 30 Mayıs'taki Londra Antlaşması'yla sona erdi. Şehir Arnavutluk sınırları içinde kaldı.","kaynak":"1914-1918-online, «Scutari Crisis» https://encyclopedia.1914-1918-online.net/article/scutari-crisis/ (gün arama özetinden; ikinci akademik teyit önerilir) · M. E. Durham, The Struggle for Scutari (1914; archive.org struggleforscuta00durhuoft, okundu 30.12.2026), s. 289-290 (görgü tanığı, 14 Mayıs) · W. Miller, The Ottoman Empire and Its Successors (1923; archive.org ottomanempireitsmill, okundu 30.12.2026), s. 508 · E. Roberts, Realm of the Black Mountain (2007) — 14 Mayıs 1913. TDV `iskodra`: '1913'te Avrupa devletlerinin baskısıyla yeni kurulan Arnavutluk Devleti'nin sınırlarına dahil edildi.'","ic_not":"Drivasto’nun kendi günü okunmadı, İşkodra ile birlikte yazıldı (BEYANLI) · GEZI-OSMANLI8-3112", "tur":"toprak-kayip", "ic_not_ikiz":"IKIZ-3112: kronoloji_cok_karadag.js 1913-05-14 «Karadağ işgal ettiği İşkodra'yı büyük devletlere teslim etti» kaydı bu maddeyle aynı olaydı, buraya birleştirildi."},

// ── 1913 · Bükreş ────────────────────────────────────────────────────
{ kimlik:"m-016926", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] hassasiyet: GÜN ¦ Yer teyidi (DUNYA-1102 D(b), 3 Kasım 2026): Bükreş Antlaşması 10 Ağustos 1913, md. 2 — Digithèque MJP https://mjp.univ-perp.fr/traites/1913bucarest.htm ; Tudorancea, Historical Yearbook 9 (2012)","toprak":true,  tur:"antlasma", bolge:4, t:"1913-08-10", k:"antlasma", onem:4, dunya:4, kapsam:"dis", yer_id:"Kavala",
  b:"Bükreş Antlaşması — Kavala, Drama ve Serez havzası Bulgaristan'dan Yunanistan'a geçti",
  gun:"10 Ağustos 1913", yer:"Kavala, Drama, Serez, Praviște (Eleftheroupoli), Makedonya",
  kisiler:"Bulgaristan, Sırbistan, Yunanistan ve Karadağ murahhasları",
  etiket:["antlasma","toprak-kaybi","konu-siyasi"],
  d:"İkinci Balkan Savaşı, Bulgaristan ile Sırbistan, Yunanistan ve Karadağ arasında imzalanan Bükreş Antlaşması'yla sona erdi. Birinci savaşta Bulgaristan'ın eline geçen Kavala, Drama ve Serez havzası bu antlaşmayla Yunanistan'a bırakıldı. Bu antlaşmayla Tutrakan (Turtukaya) Romanya'ya geçti.",
  kaynak:"TDV `balkan-savasi` — AYNEN: \"II. Balkan Savaşı 10 Ağustos 1913'te Bulgaristan'la Sırbistan, Yunanistan ve Karadağ arasında imzalanan Bükreş Antlaşması ile sona erdi.\" · Yer teyidi: Bükreş Antlaşması 10 Ağustos 1913, md. 2 — Digithèque MJP https://mjp.univ-perp.fr/traites/1913bucarest.htm; Tudorancea, Historical Yearbook 9 (2012)" },

// =====================================================================
// 2. PARTİ — ANADOLU · KAFKASYA · ARABİSTAN-KÖRFEZ (11 madde)
// Aynı B sınıfından (penceredeki hiçbir madde kırılmayı açıklamıyor).
// =====================================================================

// ── 1913 · Lahsa ─────────────────────────────────────────────────────
{"taraflar":["osmanli"],"kimlik":"m-016916","toprak":true,"t":"1913-05-05","k":"kayip","onem":3,"dunya":3,"kapsam":"ic","yer_id":"Lahsa","b":"İbn Suud Lahsa'yı aldı — Osmanlı'nın Körfez kıyısındaki hâkimiyetinin sonu","gun":"5 Mayıs 1913","yer":"Lahsa, Hüfûf, Katîf, Ukayr (Uceyr), Cübeyl","kisiler":"Abdülazîz b. Suûd (İbn Suud)","etiket":["askeri","toprak-kaybi","konu-askeri"],"d":"Necid emîri Abdülazîz b. Suûd, Osmanlı garnizonunu çıkararak Lahsa bölgesini ele geçirdi ve merkezi Hüfûf'a yerleşti. Katîf ve Ukayr iskeleleriyle birlikte Körfez'in batı kıyısı Suud idaresine geçti; Osmanlı Devleti'nin bölgedeki kırk iki yıllık idaresi sona erdi.","kaynak":"A Handbook of Arabia, c. I (Admiralty, I.D. 1128; archive.org taraması 1920 etiketli; okundu 30.12.2026), s. 302-303: İbn Suûd «on May 5th seized Hofuf without much fighting, and soon afterwards took Qatif»; Osmanlı garnizonu önce Katar’a, sonra Basra’ya çekildi · Z. Kurşun, Belleten 63/236 (1999), https://belleten.gov.tr/tam-metin/2498/tur (okundu 30.12.2026): İbn Suûd «1913 Mayıs’ında» Ahsa’nın kontrolünü ele geçirdi · TDV `lahsa` — AYNEN: \"merkezi Hüfûf'a yerleşti (8 Temmuz 1913)\"", "ic_not_osmanli3112":"d değişti; dayanak: kayit ici (madde sırası 2348); TDV lahsa: 'Türkî’nin oğlu Abdullah’ı buraya mutasarrıf tayin etti (1871).'","ic_not":"HAKEMLİ KARAR: TDV lahsa 8 Temmuz 1913 der; iki bağımsız kaynak Mayıs 1913’ü verir, gün Handbook’tandır (TDV suudi-arabistan da 4 Mayıs der). Eski gün 1913-07-08 (çelişki defterinde) · GEZI-OSMANLI8-3112 | [01.01.2027: kaynak alanından taşınan çalışma notu] hassasiyet: GÜN"},

// ── 1914 · Basra ─────────────────────────────────────────────────────
{ taraflar: ["osmanli"], "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] hassasiyet: GÜN", kimlik:"m-017022","toprak":true,  tur:"isgal", t:"1914-11-22", k:"isgal", onem:4, dunya:4, kapsam:"ic", yer_id:"Basra",
  b:"Şattülarap çıkarması — Basra'nın düşüşü ve Irak cephesinin açılması",
  gun:"22 Kasım 1914",
  yer:"Basra, Fâv, Kürne, Ammâre, Nâsıriye, Semâve, Kuveyt, Şattülarap",
  kisiler:"İngiliz Hint seferî kuvveti", etiket:["askeri","toprak-kaybi","konu-askeri"],
  d:"I. Dünya Savaşı'nın açılışında Hindistan'dan gelen İngiliz seferî kuvveti Şattülarap ağzındaki Fâv'a çıktı ve kısa sürede Basra'yı aldı. Şehrin düşüşü, Irak cephesinin açılması ve Körfez'in kuzey ucunun İngiliz denetimine geçmesi demekti.",
  kaynak:"TDV `basra` — AYNEN: \"Basra bu son vali zamanında 22 Kasım 1914'te İngilizler tarafından işgal edildi.\" · NOT: TDV bu cümlede Fâv ve Kürne'yi ANMAZ; onlar aynı harekâtın parçası olarak atlasın kırılma kümesinden alındı" },

// ── 1918 · Gürcistan ─────────────────────────────────────────────────
{ kimlik:"m-017316", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] hassasiyet: GÜN ¦ Yer teyidi (DUNYA-1102 D(b), 3 Kasım 2026): TDV İslâm Ansiklopedisi, 'Gürcistan' (islamansiklopedisi.org.tr/gurcistan)","toprak":true,  bolge:4, t:"1918-05-26", k:"siyaset", onem:3, dunya:3, kapsam:"dis", yer_id:"Kutaisi",
  b:"Gürcistan bağımsızlığını ilân etti — Transkafkasya Seymi dağıldı",
  gun:"26 Mayıs 1918", yer:"Kutaisi, Tiflis, Gürcistan",
  kisiler:"Gürcistan Millî Konseyi", etiket:["siyasi","toprak-kaybi","konu-siyasi"],
  d:"Brest-Litovsk sonrasında kurulan Transkafkasya Seymi'nden çıkan Gürcistan bağımsızlığını ilân etti ve Gürcistan Demokratik Cumhuriyeti kuruldu. Kutaisi ile birlikte batı Gürcistan bu yeni devletin idaresine geçti. Bu ilanla Sohum, Poti, Zugdidi, Gori, Telavi ve Duşeti Gürcistan Demokratik Cumhuriyeti'ne geçti.",
  kaynak:"TDV `gurcistan` — AYNEN: \"26 Mayıs 1918 tarihinde bağımsızlığını ilân etti\" · Yer teyidi: TDV İslâm Ansiklopedisi, 'Gürcistan' (islamansiklopedisi.org.tr/gurcistan)" },

// ── 1918 · Azerbaycan ────────────────────────────────────────────────
{ taraflar: ["azerbaycan-demokratik-cumhuriyeti"], "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] hassasiyet: GÜN ¦ Revan/Ermenistan kolu için TDV kaynağı BULUNAMADI: `ermenistan` slug'ı ÖLÜ (302) ve `gurcistan` maddesi Ermenistan ile Azerbaycan'ın ilân tarihlerini vermiyor. Aynı gün ilânı metinde yazıldı, TDV'ye DAYANDIRILMADI ¦ Yer teyidi (DUNYA-1102 D(b), 3 Kasım 2026): TDV İslâm Ansiklopedisi, 'Azerbaycan' (islamansiklopedisi.org.tr/azerbaycan) | KAYNAKNOT2: kaynak alanından çıkan: `ermenistan` maddesi ÖLÜ (302) ve", kimlik:"m-017319","toprak":true,  bolge:4, t:"1918-05-28", k:"siyaset", onem:3, dunya:3, kapsam:"dis", yer_id:"Gence",
  b:"Azerbaycan Demokratik Cumhuriyeti ilân edildi",
  gun:"28 Mayıs 1918", yer:"Gence, Bakü, Azerbaycan, Revan",
  kisiler:"Azerbaycan Millî Şûrası", etiket:["siyasi","toprak-kaybi","konu-siyasi"],
  d:"Gürcistan'ın ayrılmasından iki gün sonra Azerbaycan Demokratik Cumhuriyeti ilân edildi; ilk merkez Gence oldu. Aynı gün Revan'da Ermenistan Cumhuriyeti de kuruldu ve Transkafkasya üç ayrı devlete bölündü. Bu ilanla Şamahı, Kabala, Ereş, Şâbüran, Salyan, Kuba, Şeki ve Berde Azerbaycan Demokratik Cumhuriyeti'ne geçti.",
  kaynak:"TDV `azerbaycan` — AYNEN: \"28 Mayıs 1918'de Azerbaycan Demokratik Cumhuriyeti ilân edildi\" · Revan/Ermenistan kolu için TDV kaynağı BULUNAMADI: ayrı `ermenistan` maddesi yok, `gurcistan` maddesi Ermenistan ile Azerbaycan'ın ilân tarihlerini vermiyor. Aynı gün ilânı metinde yazıldı, TDV'ye DAYANDIRILMADI · Yer teyidi: TDV İslâm Ansiklopedisi, 'Azerbaycan' (islamansiklopedisi.org.tr/azerbaycan)" },

// ── 1918 · Halep ─────────────────────────────────────────────────────
{ taraflar: ["osmanli"], "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] hassasiyet: GÜN", kimlik:"m-017354","toprak":true,  tur:"isgal", t:"1918-10-26", k:"isgal", onem:4, dunya:4, kapsam:"ic", yer_id:"Halep",
  b:"Halep'in Arap ve İngiliz kuvvetlerince işgali",
  gun:"26 Ekim 1918", yer:"Halep", kisiler:"Arap kuvvetleri, İngiliz ordusu",
  etiket:["askeri","toprak-kaybi","konu-askeri"],
  d:"Filistin cephesinin çökmesinin ardından kuzeye ilerleyen kuvvetler Halep'e girdi; şehir önce Arap, ardından İngiliz birliklerinin eline geçti. Mondros Mütarekesi'nden dört gün önce gerçekleşen bu işgal, Osmanlı Devleti'nin Suriye'deki dört asırlık idaresini fiilen bitirdi.",
  kaynak:"TDV `halep` — AYNEN: \"şehir önce Arap kuvvetleri, ardından da İngilizler tarafından işgal edildi (27 Ekim 1918)\" · Allenby raporu 31.10.1918, London Gazette 31087 (30.12.1918), s. 15190: Arap müfrezesi 25-26 Ekim gecesi şehre girdi, 26 Ekim sabahı süvari şehri dolandı · gün rapordan, TDV 27 Ekim der (birleşik tur 6)",ic_not_t:"OSMANLI-0101 (01.01.2027): BAĞIMSIZLIK ZAYIF: H. S. Gullett, The AIF in Sinai and Palestine (1923), böl. XLV («on the morning of the 26th, he found the Arabs in possession», ARASTIRMA-MAC-0101’de okundu) 26 Ekim’i destekler; ama Allenby raporu, Antonius ve Gullett aynı ordunun kayıtlarına yakındır, çift teyit sayılmaz. TDV «Halep»in iki bölümü 23 ve 27 Ekim der. Gün 26 Ekim kaldı (Ç-HALEP-1918)"},

// ── 1920 · Bakü ──────────────────────────────────────────────────────
{ kimlik:"m-017551", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] hassasiyet: GÜN ¦ Yer teyidi (DUNYA-1102 D(b), 3 Kasım 2026): TDV İslâm Ansiklopedisi, 'Azerbaycan'","toprak":true,  tur:"isgal", bolge:4, ic_not_bolge:"KRON-DUNYA-BOLGE-1109: 3→4 — doğrudan komşunun yıkılışı (ölçüt 4); Ankara-Moskova kara bağlantısını açtı.", t:"1920-04-27", k:"isgal", onem:3, dunya:3, kapsam:"dis", yer_id:"Bakü",
  b:"Kızıl Ordu Azerbaycan'ı işgal etti — Demokratik Cumhuriyet'in sonu",
  gun:"27 Nisan 1920", yer:"Bakü, Gence, Azerbaycan",
  kisiler:"Kızıl Ordu", etiket:["askeri","toprak-kaybi","konu-askeri"],
  d:"Kızıl Ordu Azerbaycan'a girerek parlamento ve hükümeti feshetti; iki yıllık Azerbaycan Demokratik Cumhuriyeti sona erdi. Bakü'nün petrol havzası ile Gence böylece Sovyet idaresine geçti. Bu işgalle Şamahı, Kabala, Ereş, Şâbüran, Salyan, Kuba, Şeki ve Berde Sovyet Rusya denetimine geçti.",
  kaynak:"TDV `azerbaycan` — AYNEN: \"27 Nisan 1920'de Azerbaycan'ı işgal eden Kızıl Ordu parlamento ve hükümeti feshederek Azerbaycan Demokratik Cumhuriyeti'ne son verdi\" · Yer teyidi: TDV İslâm Ansiklopedisi, 'Azerbaycan'" },

// ── 1920 · Meyselûn ──────────────────────────────────────────────────
{"kimlik":"m-017573","toprak":true,"tur":"savas","bolge":3,"t":"1920-07-24","k":"savas","onem":4,"dunya":4,"kapsam":"dis","yer_id":"Şam","odak_yer":["Şam"],"b":"Han Meyselûn — Faysal dönemi bitti, Suriye Fransız mandasına geçti","gun":"24 Temmuz 1920","yer":"Şam, Halep, Beyrut, Humus, Hama, Antakya, İskenderun, Deyrizor, Rakka, Münbiç, Cerablus, Azez (A'zâz), Ayn el-Arab (Kobani), Malikiye (Derik), Tedmür (Palmyra), Trablusşam, Sayda, Sûr (Tyre), Ba'lebek (Baalbek), Deyrülkamer (Dayr al-Kamer)","kisiler":"Faysal b. Hüseyin, General Gouraud, Yûsuf el-Azme","etiket":["askeri","toprak-kaybi","konu-askeri"],"d":"Beyrut-Şam yolundaki Han Meyselûn'da Fransızlar Suriye kuvvetlerini ağır bir yenilgiye uğrattı ve Faysal'ın Şam'daki Arap Krallığı sona erdi. Fransa, San Remo'da kendisine verilen manda yetkisini fiilen kurdu; Halep'ten Şam'a, İskenderun'dan Deyrizor'a uzanan bölge Fransız manda yönetimine bağlandı.","kaynak":"TDV `suriye` — AYNEN: \"Temmuz 1920'de Beyrut-Şam arasında Han Meyselûn'da Fransızlar'ın Suriyeliler'i ağır bir yenilgiye uğratmasının ardından Suriye'de Faysal dönemi sona erdi\" · TDV `hasimiler--hasan` — AYNEN: \"İki taraf arasında 24 Temmuz’da cereyan eden Meyselûn Savaşı’nın ardından Fransızlar Şam’ı işgal edip Suriye’deki Hâşimî krallığına son verdiler.\"","ic_not_d":"KUTU-H1-1015: GÜN TDV hasimiler--hasan'dan (24 Temmuz); eski t 1920-07-01 TDV suriye'nin ay hassasiyetiydi. Atlas kırılması zaten 1920-07-24 — artık madde ile aynı gün. `yer` alanındaki kasaba adları atlasın kırılma kümesinden; TDV bunları tek tek saymaz.","ic_not":"KASA bulgusu 113: odak Şam'a daraltıldı · duzelt-leh-3112 | [01.01.2027: kaynak alanından taşınan çalışma notu] hassasiyet: GÜN"},

// ── 1921 · Şarkî Ürdün ───────────────────────────────────────────────
{ kimlik:"m-017620", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] hassasiyet: AY (Şubat 1921)","toprak":true,  tur:"kurulus", bolge:2, t:"1921-02-01", k:"kurulus", onem:3, dunya:3, kapsam:"dis", yer_id:"Amman",
  b:"Şarkî Ürdün Emirliği kuruldu — Abdullah b. Hüseyin emîrliğini ilân etti",
  gun:"Şubat 1921", yer:"Amman, Kerak, Şarkî Ürdün",
  kisiler:"Abdullah b. Hüseyin", etiket:["siyasi","toprak-kazanc","konu-siyasi"],
  d:"Şerîf Hüseyin'in oğlu Abdullah, Maan üzerinden kuzeye gelerek Şarkî Ürdün emîrliğini ilân etti; İngiltere kısa süre sonra bu yönetimi manda çerçevesinde tanıdı. Amman emirliğin merkezi oldu ve Kerak dahil Ürdün yaylası bu yeni idareye bağlandı.",
  kaynak:"TDV `urdun` — AYNEN: \"kardeşi Abdullah Ürdün'e gelerek Şubat 1921'de kendini Şarkī Ürdün emîri ilân etti.\" · kaynak yalnız ay verir",
  ic_not_d:"HASSASİYET AY: TDV gün vermez; tarih ayın 1'ine yazıldı ve atlas kırılması da 1921-02-01'de duruyor. TDV kuruluş cümlesinde Amman ile Kerak'ı ANMAZ — bu adlar atlasın kırılma kümesinden." },

{ taraflar: ["bavyera"], kimlik:"m-010439","toprak":true,  bolge:4, t:"1506-07-08", k:"siyaset", onem:3, dunya:3, kapsam:"dis", yer_id:"Münih",
  etiket:["siyaset","konu-siyasi","konu-hanedan"],
  b:"Albrecht IV. Wittelsbach Primogenitur Nizamnamesi'ni çıkardı — Bavyera dükalıkları birleşti, bölünmez tek dükalık oldu",
  gun:"8 Temmuz 1506", yer:"Münih, Bavyera", kisiler:"IV. Albrecht (Bavyera Dükü)",
  d:"Landshut Veraset Savaşı'nın (1503-1505) ardından Bavyera dükalıklarını yeniden tek elde toplayan Dük IV. Albrecht, 8 Temmuz 1506'da ülkenin bölünmezliğini ve tahtın en büyük erkek evlada geçmesini öngören Primogenitur Nizamnamesi'ni çıkardı. 1255'ten beri süren Bavyera bölünmeleri böylece sona erdi; Münih'in merkezi olduğu Bavyera, Alman devletleri içinde bölünmez tek bir dükalık olarak sürdü.",
  ic_not_d:"D2s-ACIK-1114 (Münih 1506-07-08, almanya→bavyera): gün yerleşim kaydı ve devletler.js bavyera künyesiyle aynı; ayrıca Historisches Lexikon Bayerns arşiv atfı: Bayerische Landschaft Urkunden 1506 VII 8 (BayHStA). Kaynaklar nizamnamenin ayrıntısında (yalnız ilk doğan mı) kısmen ayrışır; atlas yalnız birleşme/bölünmezlik ve gün iddiasını taşır. Metindeki 1255 bölünme başlangıcı ve 1503-1505 Landshut Savaşı bağlamı HLB'nin ilgili maddeleriyle (Territorialentwicklung in Altbayern) teyide muhtaç — okunmadı, kaynak listesine alınmadı.",
  kaynak:"HLB (Historisches Lexikon Bayerns), Immler, 'Wittelsbachische Primogeniturordnung (1506)', https://www.historisches-lexikon-bayerns.de/Lexikon/Wittelsbachische_Primogeniturordnung_(1506) · Bayerisches Hauptstaatsarchiv, Bayerische Landschaft Urkunden 1506 VII 8", duygu:["📜"], tur:"birlesme", ic_not_ikiz:"IKIZ-3112: devletler.js 1506-07-08 «Primogenitur düzenlemesiyle Bavyera dükalıkları birleşti, bölünmez tek dükalık oldu» kaydı bu maddeyle aynı olaydı, buraya birleştirildi. Birleşen kaydın kaynağı: HLB, Immler, 'Wittelsbachische Primogeniturordnung (1506)'" },
{ taraflar: ["tahiri"], kimlik:"m-010659","toprak":true,  bolge:4, t:"1517-04-15", k:"kayip", onem:3, dunya:2, kapsam:"dis", yer_id:"Taiz",
  etiket:["siyaset","konu-siyasi","konu-askeri","toprak-kayip"],
  b:"II. Âmir San'a yakınında öldürüldü — Tâhirî Devleti çöktü, Aden kolu sürdü",
  gun:"15 Nisan 1517 (23 Rebîülevvel 923)", yer:"San'a yakını, Taiz", kisiler:"el-Melikü'z-Zâfir II. Âmir",
  d:"Tâhirîler'in son hükümdarı II. Âmir, Memlük donanmasıyla bozulan ilişkiler yüzünden başlayan savaşta, Yemen kabilelerinin ve Zeydîler'in Memlükler'i desteklemesiyle önce Zebîd yakınında yenildi (Kasım 1516), ardından San'a yakınındaki savaşta öldü. 1454'ten beri Yemen'e hükmeden Tâhirî devleti böylece çöktü; Taiz dahil iç şehirler artık bir Tâhirî hükümdarına bağlı değildi. Hânedanın Aden kolu ise tutundu: 1521'de Aden'de yönetimi ele alan Âmir b. Dâvûd, 1538'de Hadım Süleyman Paşa tarafından idam ettirildi.",
  ic_not_d:"D2s-ACIK-1114 (Taiz 1517-04-15, tahiri→yemen-zeydi): TDV 'Tâhirîler' ölüm günü 23 Rebîülevvel 923 (15 Nisan 1517) verir ve kimin öldürdüğünü yazmaz; Taiz'in 1517 sonrası sahibini TDV tahiriler maddesi VERMEZ — atlas kaydı yemen-zeydi (devralma TDV taiz 'Taiz'in fethi' 1547 öncesi) BEYANLI YAKLAŞIKLIK, bu maddede Taiz'in yeni sahibi iddia edilmedi.",
  kaynak:"TDV 'Tâhirîler' (tahiriler--yemen): «II. Âmir ... 23 Rebîülevvel 923 (15 Nisan 1517)» · TDV 'Resûlîler' (Tâhirî ele geçirişi 858/1454)", duygu:["😔"], ic_not:"LAB2-3112: ÇELİŞKİ (iki kaynak): TDV 'Tâhirîler' Zebîd yakınındaki savaşı ve ardından Zebîd'in alınışını Şevval 922/Kasım 1516'ya koyar; İ. Bostan (TTK, Serjeant'a dayanarak) Zebîd'in alınışını 21 Temmuz 1516 (20 Cemâziyelâhir 922) verir ve Kasım 1516'da Zebîd yakınında ikinci bir savaş anmaz. Aynı olayın iki tarihi mi, iki ayrı çatışma mı olduğu okunan kaynaklardan çıkmıyor. Atlasın Zebîd maddeleri (m-010605/m-024977) 20 Haziran 1516'yı (19 Cemâziyelevvel 922, TDV zebid) kullanıyor — TDV zebid bu oturumda 403, doğrulanamadı." },

// ── DEGISMEZ2-1114-E · 14 Kasım 2026 · sekiz AÇIK 2s kırılmasından kaynakla çözülen altı madde ──
// Çözülemeyenler (kaynak güne uymadı ya da okunamadı) bu dosyaya YAZILMADI: Labuan 1942-02-15, Bucaş 1941-06-30.
// Çeviri borcu: aşağıdaki 6 madde yalnız Türkçe; en/ar/es/de/pt/ru/fr çevirisi yok.

// ── 1723 · Yekaterinburg ─────────────────────────────────────────────
{ taraflar: ["rusya"], "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] hassasiyet: GÜN", kimlik:"m-013358", "ic_not_birlesim":"RUS-3112 (30.12.2026), aynı olayın ikiz maddeleri birleştirildi; silinen: m-013344 1723-01-01 «Yekaterinburg fabrikası çalışmaya başladı — Ural madencilik merkezi» (kronoloji_cok_rusya.js); metni: «Vasili Tatişçev ve Georg Wilhelm de Gennin'in kurduğu İset demir fabrikasının ilk atölyesi çalışmaya başladı. Yekaterinburg, Ural maden idaresinin merkezi oldu.»; kaynağı: Bolşaya Rossiyskaya Entsiklopediya (BRE), \"Yekaterinburg\" old.bigenc.ru/geography/text/3834279 — sayfa açılamadı (401/403), arama özetinden okundu [özet]", tur:"kurulus", bolge:1, t:"1723-11-18", k:"kurulus", onem:3, dunya:2, kapsam:"dis", yer_id:"Yekaterinburg",
  b:"Yekaterinburg demir fabrikası-kalesi kuruldu — Ural'ın maden bölgesinin merkezi",
  gun:"7 Kasım 1723 (Jülyen) = 18 Kasım 1723 (Gregoryen)", yer:"Yekaterinburg",
  kisiler:"Vasili Tatişçev, Wilhelm de Gennin",
  etiket:["siyasi","toprak-kazanc","konu-siyasi"],
  d:"İset nehri üzerinde Tatişçev'in seçtiği yerde de Gennin'in tamamladığı demir fabrikasının çekiç tezgâhları çalıştırıldı; Yekaterinburg bu günle kuruluş tarihini sayar. Ural'ın maden ve demir bölgesinin merkezi olacak yerleşim Rusya'nın Sibirya yoluna açılan kapısı oldu.",
  kaynak:"UrFU (Ural Federal Üniversitesi, İnEÜ) 'Yekaterinburg' sayfası — AYNEN: \"Основан 7 ноября 1723 года, как столица горнозаводского края.\" · Desyatov V. G., 'Старейшее сооружение на реке Исети', Akademicheskiy vestnik UralNIIproekt RAASN, 2013 — AYNEN: \"Годом основания города считается ноябрь 1723 г.\" (yalnız ay/yıl teyidi) · Bolşaya Rossiyskaya Entsiklopediya (BRE), \"Yekaterinburg\" old.bigenc.ru/geography/text/3834279 — sayfa açılamadı (401/403), arama özetinden okundu [özet]",
  ic_not_d:"JÜLYEN→GREGORYEN: UrFU gün olarak 7 Kasım 1723 (eski stil) verir; 1700-1800 arası fark 11 gündür ⇒ 18 Kasım 1723. Atlas kırılması zaten 1723-11-18. TEK GÜN KAYNAĞI kurumsal üniversite sayfasıdır (hakemli gün teyidi YOK); ikinci kaynak (Desyatov) yalnız Kasım 1723'ü teyit eder. Büyük Rus Ansiklopedisi (bigenc.ru) '7 (18) Kasım 1723' demektedir (arama özeti) ama sunucu bağlantıyı reddetti — OKUNMADI, sayılmadı. Çift teyit YOK. 30.12.2026: UrFU (403) ve prlib.ru (502) açılmadı; Redin (Quaestio Rossica 2020/5, 2021/3), Safronova (Nauçniy dialog 2020/9) ve HSE Petro biyokroniği okundu, 7 (18) Kasım günü bu metinlerde yok. GÜN BEYANLI: tek kaynağa dayanır. Yerleşim Rusya künyesine bu günden bağlıdır." },

// ── 1941 · Ljubljana ────────────────────────────────────────────────
{ taraflar: ["italya", "yugoslavya"], "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] hassasiyet: GÜN", kimlik:"m-018173","toprak":true,  tur:"ilhak", bolge:2, t:"1941-05-03", k:"isgal", onem:3, dunya:2, kapsam:"dis", yer_id:"Ljubljana",
  b:"İtalya Ljubljana Eyaleti'ni Krallığa ilhak etti — Ljubljana Yugoslavya'dan koptu",
  gun:"3 Mayıs 1941", yer:"Ljubljana",
  kisiler:"III. Victor Emmanuel, Emilio Grazioli",
  etiket:["askeri","toprak-kaybi","konu-askeri"],
  d:"Nisan 1941'de Yugoslavya'nın çökmesiyle Ljubljana'yı ve Slovenya'nın batı yarısını işgal eden İtalya, 3 Mayıs 1941 tarihli kararnameyle bölgeyi Ljubljana Eyaleti adıyla Krallığa ilhak etti; yüksek komiser Grazioli oldu. Ljubljana Yugoslavya'dan çıkıp İtalyan idaresine girdi (Eylül 1943'e kadar).",
  kaynak:"SIstory / Okupacijske meje, 'Occupied Ljubljana: a city at the border' sergisi — AYNEN: \"on 3 May 1941 the Province of Ljubljana was annexed by Italy.\" (okupacijskemeje.si/en-exh05-ch02.html, okundu) · Gazzetta Ufficiale 3 Mayıs 1941 içindekiler: 'REGIO DECRETO-LEGGE 3 maggio 1941-XIX, n. 291 — Costituzione della provincia di Lubiana' (OKUNMADI: arama özeti; PDF taranmış görüntü, metin katmanı yok)",
  ic_not_d:"Atlas kırılması 1941-05-03; kaynak günle UYUŞUYOR. Tek OKUNAN kaynak SIstory'dir; Gazzetta/Normattiva doğrulaması okunamadı. Başka bir kaynağın (World Statesmen) 5 Mayıs vermesi akademik değildir, dikkate alınmadı." },

// ── 1941 · Habeşistan'ın dönüşü ─────────────────────────────────────
{ taraflar: ["habesistan", "italyan-dogu-afrikasi"], "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] TDV `etiyopya` (devletler.js künye-içi kronolojide 1941-05-05; okunmadı) ¦ hassasiyet: GÜN", kimlik:"m-018174","toprak":true,  tur:"kurtulus", bolge:1, t:"1941-05-05", k:"kurtulus", onem:4, dunya:3, kapsam:"dis", yer_id:"Sokota", odak_yer:["Sokota","Asella","Asosa","Ağere Maryam","Gimbî","Moyale","Negele Borana"],
  b:"Haile Selassie Addis Ababa'ya döndü — Habeşistan İtalyan Doğu Afrikası'ndan ayrıldı",
  gun:"5 Mayıs 1941",
  yer:"Sokota, Gimbî, Asella, Ağere Maryam, Moyale, Vukro, Negele Borana, Asosa",
  kisiler:"Haile Selassie, Alan Cunningham",
  etiket:["siyasi","toprak-kazanc","konu-siyasi"],
  ic_not_ham_d:"İngiliz-Habeş kuvvetlerinin Nisan başında Addis Ababa'yı almasından sonra İmparator Haile Selassie 5 Mayıs 1941'de başkente muzaffer döndü; İtalyan işgalinin (1936-41) resmî sonu bu gün sayılır. Atlas bu günü Habeşistan'ın İtalyan Doğu Afrikası'ndan dönüş sınırı olarak kullanır.", d:"İngiliz-Habeş kuvvetlerinin Nisan başında Addis Ababa'yı almasından sonra İmparator Haile Selassie 5 Mayıs 1941'de başkente muzaffer döndü; İtalyan işgalinin (1936-41) resmî sonu bu gün sayılır.",
  kaynak:"Carlson, Andrew, 'Emperor Haile Selassie I Returns Triumphant to Ethiopia', Origins: Current Events in Historical Perspective (Ohio State University), Mayıs 2016 — AYNEN: \"On May 5, 1941, Haile Selassie I returned triumphantly to his beloved capital city, Addis Ababa.\" (okundu) · FRUS 1941, cilt III, belge 317 (Roosevelt'ten Haile Selassie'ye telgraf, 20 Mayıs 1941): \"informing me of your return to Addis Ababa\" (okundu; gün vermez) · TDV `etiyopya` (okunmadı)",
  ic_not_d:"GÜN BAŞKENTİN DÖNÜŞ GÜNÜDÜR; `yer` alanındaki sekiz yerleşim atlasın kırılma kümesinden (Sokota, Gimbî, Asella, Ağere Maryam, Moyale, Vukro, Negele Borana, Asosa): kaynak bunları tek tek anmaz, bu yerlerin FİİLEN İtalyan elinden çıkışı farklı bir günde olmuş olabilir (Gondar son kale olarak 27 Kasım 1941'de teslim oldu). Bu bir BEYANLI YAKLAŞIKLIKTIR, yerleşim tanıklığı değil. Marcus, 'Haile Sellassie and Italians, 1941–1943', Northeast African Studies 10/3 hakemli dergidir ama sunucu 403 verdi — OKUNMADI, sayılmadı.", ic_not_ikiz:"AFRIKA-3112 birleştirme: habesistan künyesindeki 1941-05-05 «Haile Selassie tahtına geri döndü» kaydı aynı olaydı, buraya alındı. Birleşen kaydın kaynağı: TDV: etiyopya (özet): 1941'de 5 Mayıs'ta tekrar tahtına oturdu." },

// ── 1955 · Cocos (Keeling) ──────────────────────────────────────────
{ taraflar: ["ingiltere", "avustralya"], "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] hassasiyet: GÜN", kimlik:"m-018617","toprak":true,  tur:"ilhak", bolge:1, t:"1955-11-23", k:"antlasma", onem:2, dunya:1, kapsam:"dis", yer_id:"Home Island (Cocos Keeling)",
  b:"Cocos (Keeling) Adaları Singapur Kolonisi'nden çıkarılıp Avustralya'ya devredildi",
  gun:"23 Kasım 1955", yer:"Home Island (Cocos Keeling)",
  kisiler:"II. Elizabeth",
  etiket:["siyasi","toprak-kazanc","konu-siyasi"],
  d:"Britanya'nın 1955 tarihli Cocos Islands Act'i uyarınca çıkarılan Order in Council ve Avustralya'nın Cocos (Keeling) Islands Act 1955'inin ilan (Proclamation) günü olan 23 Kasım 1955'te adalar Singapur Kolonisi'nin parçası olmaktan çıktı ve Avustralya Topluluğu'nun yetkisi altına girdi. Home Island (Clunies-Ross ailesi mülkü ve Cocos-Malay yerleşimi) bu günden sonra Avustralya idaresindedir.",
  kaynak:"Avustralya Federal Mevzuat Sicili, 'Cocos (Keeling) Islands Act 1955' (C1955A00034), preambül ve md. 2 — AYNEN: \"The date so fixed shall be the date on which the Cocos or Keeling Islands cease to form part of the Colony of Singapore and are placed under the authority of the Commonwealth.\"; son not 3: yürürlük 23 Kasım 1955 (Gazette 1955, s. 3665) (legislation.gov.au, okundu) · National Archives of Australia, 'The Cocos (Keeling) Islands' bilgi notu (FS 103) — 23 Kasım 1955 (sunucu zaman aşımı verdi; OKUNMADI)",
  ic_not_d:"Atlas kırılması 1955-11-23; kaynak günle UYUŞUYOR. Kaynak okunan metin kanunun yürürlüğe giriş notudur: kanun md. 2 yürürlük gününü 'adaların Singapur'dan ayrıldığı gün' olarak tanımlar. Britanya Order in Council'in 28 Ekim 1955'te yapılıp günü 23 Kasım olarak belirlediği arama özetinde geçer, metni OKUNMADI." },

// ── 1958 · Christmas Adası ──────────────────────────────────────────
{ taraflar: ["ingiltere", "avustralya"], "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] hassasiyet: GÜN", kimlik:"m-018638","toprak":true,  tur:"ilhak", bolge:1, t:"1958-10-01", k:"antlasma", onem:2, dunya:1, kapsam:"dis", yer_id:"Flying Fish Cove (Christmas Adası)",
  b:"Christmas Adası Britanya'dan Avustralya'ya devredildi",
  gun:"1 Ekim 1958", yer:"Flying Fish Cove (Christmas Adası)",
  kisiler:"II. Elizabeth",
  etiket:["siyasi","toprak-kazanc","konu-siyasi"],
  d:"Britanya'nın The Christmas Island (Transfer to Australia) Order in Council 1958'i 1 Ekim 1958'de yürürlüğe girdi; adanın egemenliği Britanya Singapur Kolonisi'nden Avustralya Topluluğu'na geçti. Flying Fish Cove adanın yerleşim ve liman merkezidir.",
  kaynak:"The Christmas Island (Transfer to Australia) Order in Council 1958, S.I. 1958 No. 1515, md. 1(2) — AYNEN: \"this Order shall come into operation on the first day of October, 1958\" (legislation.gov.uk, okundu; PDF OCR'dan elle çözüldü, devir maddesi görünen metinde kesikti) · National Archives of Australia, 'Christmas Island' bilgi notu (FS 157) ve Singapur NLB Infopedia 'Handover of Christmas Island to Australia' — 1 Ekim 1958 (arama özeti; OKUNMADI)",
  ic_not_d:"Atlas kırılması 1958-10-01; kaynak günle UYUŞUYOR. TEK OKUNAN kaynak birincil belgedir (Order in Council yürürlük günü); akademik ikinci kaynak okunamadı, çift teyit YOK. Christmas Island Tourism Association sayfası aynı günü verir ama akademik değildir, sayılmadı." },

// ── 1991 · Vukovar ──────────────────────────────────────────────────
{ taraflar: ["yugoslavya-federal", "hirvatistan"], "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] hassasiyet: GÜN", kimlik:"m-018842","toprak":true,  tur:"savas", bolge:2, t:"1991-11-18", k:"savas", onem:4, dunya:3, kapsam:"dis", yer_id:"Vukovar",
  b:"Vukovar düştü — JNA ve Sırp birlikleri üç aylık kuşatmadan sonra şehri ele geçirdi",
  gun:"18 Kasım 1991", yer:"Vukovar",
  kisiler:"Mile Mrkšić, Veselin Šljivančanin, Mile Dedaković",
  etiket:["askeri","toprak-kaybi","konu-askeri"],
  d:"Kuşatma altındaki Vukovar'ın kalan Hırvat savunmacıları 18 Kasım 1991'de teslim oldu; şehir Yugoslav Halk Ordusu ve Sırp güçlerinin eline geçti. Şehir sonradan BM Doğu Slavonya Geçiş Yönetimi (UNTAES) döneminden geçti.",
  kaynak:"ICTY, Savcı v. Mrkšić, Radić, Šljivančanin (IT-95-13-R61), 20 Mart 1996 duruşma tutanağı, s. 13 — AYNEN: \"The remaining Croatian defenders then surrendered on 18 November 1991\" (icty.org/x/cases/mrksic/trans/en/960320IT.htm, okundu) · Hrvatska enciklopedija, 'Vukovar' — yalnız 'Studeni 1991' (gün YOK; okundu arama özetinden)",
  ic_not_d:"Atlas kırılması 1991-11-18; kaynak günle UYUŞUYOR. UYARI: okunan kaynak savcılık açılış konuşmasıdır (yargı kaydı, akademik monografi değil); Hrvatska enciklopedija 'Slavonija' maddesi işgali '19-20 Kasım' olarak anıyor (arama özeti). 18 Kasım = savunmacıların teslimi; 19-20 Kasım = Ovčara/hastane olayları. Çift teyit YOK. ICTY Dokmanović iddianamesi ve Mrkšić hükmü aynı günü verir (okunamadı, sayılmadı)." },
// ── 1902-03 · Zaria İngiliz idaresine girdi (Değişmez 2s, Zaria/Kano 1903 düzeltmesi) ──
{ taraflar: ["osmanli"], "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] hassasiyet: AY (gün yok)", kimlik:"m-016638","toprak":true,  tur:"fetih", bolge:1, t:"1902-03-01", k:"fetih", onem:2, dunya:2, yer_id:"Zaria (Zazzau)",
  b:"Zaria (Zazzau) İngiliz idarî denetimine girdi — Sokoto Halifeliği'nin Zaria emirliği Kuzey Nijerya Himayesi'ne bağlandı",
  gun:"Mart 1902", yer:"Zaria (Zazzau)",
  kisiler:"Frederick Lugard",
  etiket:["siyasi","toprak-kayip"],
  d:"Sokoto Halifeliği'ne bağlı Zaria emirliği, Mart 1902'de İngiltere'nin Kuzey Nijerya idaresi altına alındı; İngilizler Zaria'ya bir Resident ve garnizon yerleştirdi. Emir Kwasau Temmuz 1902'de teslim oldu, Eylül'de görevden alındı.",
  kaynak:"Encyclopædia Britannica 11. basım (1911), 'Zaria' — AYNEN: \"In March 1902 the province was taken under British administrative control.\" (Wikisource metninden okundu) · kaynak yalnız ay verir",
  ic_not_d:"HASSASİYET AY: gün kaynakta yok, ayın 1'ine yazıldı; atlas kırılması da 1902-03-01. Eski kayıt t 1903-01-01 idi (Kano-Sokoto seferi yılı) — Zaria Ocak 1903'te Morland seferinin ÜSSÜ olarak çıkıldı, o tarihte el değiştirmedi. Tek okunan kaynak EB 1911 (yaşlı genel ansiklopedi); Lugard 1902 Yıllık Raporu (dawodu.com, HTTP 500), Last/Adeleye okunmadı — çift teyit YOK. Kwasau'nun Temmuz-Eylül 1902 olayları araştırma sonucu özetten alındı, bu turda birincil okunmadı." },

// ── 1903-02 · Kano İngilizlerce alındı ───────────────────────────────
{ taraflar: ["osmanli"], "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] hassasiyet: AY", kimlik:"m-016645","toprak":true,  tur:"fetih", bolge:1, t:"1903-02-01", k:"fetih", onem:3, dunya:2, yer_id:"Kano",
  b:"İngilizler Kano'yu aldı — Sokoto Halifeliği'nin en büyük emirliği Kuzey Nijerya Himayesi'ne geçti",
  gun:"Şubat 1903", yer:"Kano",
  kisiler:"Thomas Morland, Frederick Lugard",
  etiket:["askeri","toprak-kayip"],
  d:"Kuzey Nijerya Yüksek Komiseri Lugard'ın emrindeki Albay Morland'ın kuvveti Zaria'dan hareket edip Şubat 1903'te Kano'yu ele geçirdi; Sokoto Halifeliği'ne bağlı Kano emirliği İngiliz idaresine girdi. Sokoto bir ay sonra, 15 Mart 1903'te alındı.",
  kaynak:"Encyclopædia Britannica 11. basım (1911), 'Kano' — AYNEN: \"In February 1903 the city was captured by a British force under Colonel T. L. N. Morland\" (Wikisource metninden okundu) · Encyclopaedia Britannica 'Nigeria' (The arrival of the British): Kano Şubat'ta alındı, Sokoto ertesi ay düştü (arama özetinden) · kaynak yalnız ay verir",
  ic_not_d:"HASSASİYET AY: 3 Şubat 1903 günü Vikipedi künyesinde ve History Today 'The Fall of Kano'da anılıyor; Vikipedi tek dayanak olamaz, History Today HTTP 403 ile okunmadı — gün KULLANILMADI. Hogben & Kirk-Greene, Last, Adeleye bu turda okunmadı. Eski kayıt t 1903-01-01 idi." },

// ── 1942-01 · Labuan'ın Japon işgali ─────────────────────────────────
{ taraflar: ["osmanli"], "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] hassasiyet: AY", kimlik:"m-018232","toprak":true,  tur:"isgal", bolge:2, t:"1942-01-01", k:"isgal", onem:2, dunya:2, yer_id:"Labuan (Victoria)",
  b:"Japon kuvvetleri savunmasız Labuan Adası'nı işgal etti — İngiliz Malaya (Straits Settlements) kuzey Borneo'daki adasını yitirdi",
  gun:"Ocak 1942", yer:"Labuan (Victoria)",
  kisiler:"",
  etiket:["askeri","toprak-kayip"],
  ic_not_ham_d:"Borneo harekâtı sırasında küçük bir Japon kuvveti, savunulmayan Labuan Adası'na çıkıp onu ele geçirdi; ada Ocak 1942'den Eylül 1945'e kadar Japon askerî işgalinde kaldı. Gün kaynaklarda 1 ya da 3 Ocak olarak değişir (bkz. ic_not).", d:"Borneo harekâtı sırasında küçük bir Japon kuvveti, savunulmayan Labuan Adası'na çıkıp onu ele geçirdi; ada Ocak 1942'den Eylül 1945'e kadar Japon askerî işgalinde kaldı. Gün kaynaklarda 1 ya da 3 Ocak olarak değişir.",
  kaynak:"Percival, Malaya Komutanlığı harekât raporu (London Gazette eki; 'Operations of Malaya Command', Borneo ve Christmas Adası bölümü, fepow.family aynasından okundu) — AYNEN: \"On the 3rd January, 1942, a small Japanese force took possession of the Island of Labuan, which was not defended.\" · Rosdianah Yacho & Arshad Islam, 'The Effects of Japanese Occupation in Sabah', Intellectual Discourse 28/2 (2020): 1 Ocak 1942 (BorneoHistory.net özetinden; makale okunmadı) · kaynak yalnız ay verir",
  ic_not_d:"ÇELİŞKİ 1 Ocak ↔ 3 Ocak 1942: Percival raporu (resmî) 3 Ocak der; Yacho & Islam 1 Ocak der ve bu tarih Vichy radyosunun Berlin'e dayandırdığı duyuruya bağlanıyor (propaganda olabilir). Bağımsız ikinci akademik kaynak bulunamadığından gün seçilmedi, ay hassasiyeti. Eski kayıt (Labuan, 1942-02-15) Singapur'un düştüğü güne bağlıydı — Labuan'a özgü değildi." },
// ── 224 · Hürmüzgân: Part → Sâsânî (Isfahan) ─────────────────────────
{ taraflar: ["sasani", "part"], "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] hassasiyet: GÜN", kimlik:"m-001198","toprak":true,  tur:"savas", bolge:1, t:"0224-04-28", k:"savas", onem:4, dunya:3, kapsam:"dis", yer_id:"Isfahan",
  b:"Hürmüzgân Savaşı: Erdeşîr Part hükümdarı V. Erdevân'ı yendi — Isfahan Sâsânî çekirdeğine girdi",
  gun:"28 Nisan 224", yer:"Isfahan",
  kisiler:"Erdeşîr-i Bâbekân; V. Erdevân (Artabanus)", etiket:["siyasi","savas","konu-askeri","konu-siyasi"],
  ic_not_ham_d:"Fars'ta mahallî hükümdar Erdeşîr, Hürmüzgân'da Part hükümdarı V. Erdevân'ı yendi; Part (Eşkânî) hânedanı çöktü ve Sâsânî hânedanı yükseldi. Atlas Isfahan'ı bu günden itibaren Sâsânî toprağı sayar.", d:"Fars'ta mahallî hükümdar Erdeşîr, Hürmüzgân'da Part hükümdarı V. Erdevân'ı yendi; Part (Eşkânî) hânedanı çöktü ve Sâsânî hânedanı yükseldi. Haritada Isfahan bu günden itibaren Sâsânî toprağı sayılır.",
  kaynak:"TDV `erdesir` (Tahsin Yazıcı) — arama parçası AYNEN: \"Erdeşîr, 28 Nisan 224’te Medler…\"; madde gövdesi: Hürmüzcân (Medya) zaferi 28 Nisan 224, hükümdarlığını aynı yıl ilân etti; bazı kaynaklarda resmen 226'da Medâin'de tahta çıktı · TDV `sasaniler`: \"Erdeşîr 224’te Hürmüzdegân’da Part Hükümdarı V. Erdevân’ı (Artabanus) yenilgiye uğrattı\"",
  ic_not_d:"D2s-ACIK-1114 (TDV okundu 14 Kasım 2026): GÜN TDV erdesir'den; atlas kırılması 0224-04-28 ile aynı gün. TDV `isfahan` Part→Sâsânî geçişini ve tarihini ANMAZ (yalnız \"Sâsânî döneminde önemli gelişme\", Yahudi cemaati); Isfahan'ın bu günde Sâsânî'ye geçtiği atlasın künye çıkarımıdır (BEYANLI YAKLAŞIKLIK) — savaş günü kaynaklı, Isfahan'a özgü teslim günü kaynaksız. TDV sasaniler taç giyme yılını 226 verir (resmî tahta çıkış); atlasın 224 künyesi savaş günüdür." },

];
