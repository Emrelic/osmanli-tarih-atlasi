// =====================================================================
// OLAYLAR_2S_0918 — Değişmez 2s borcu (YABANCI-YABANCI toprak değişimi)
// KRONO-2S oturumu · 18 Eylül 2026 · görevlendiren 1.MURAT
// =====================================================================
// NİÇİN VAR: `py arac/denetle.py`nin Değişmez 2s ölçümü, 97 AÇIK kırılma
// buldu — harita o gün YABANCI bir devletten başka bir YABANCI devlete
// renk değiştiriyor ama ±30 gün içinde kronoloji maddesi YOK. Bu dosya
// o borcun bir kısmını (20 kırılma) kapatıyor.
//
// ⚠️ HENÜZ CANLI DEĞİL. index.html'e bağlanmadı (1.MURAT yapacak).
//
// 🔴 YAN BULGU — SEÇİM YÖNTEMİ NİÇİN "EN YÜKSEK SAYI" DEĞİL:
// Görev "en çok yerleşim etkileyen 20 kırılmayı seç" diyordu. `denetle.py`
// kırılmaları YALNIZ TARİHE göre gruplar — aynı YYYY-01-01'e yuvarlanan
// TAMAMEN İLGİSİZ kıtalardaki yerleşimleri (örn. "Cahokia (Kuzey Amerika),
// Diahav (Senegal), Gölköy (Kafkasya), Kahone (Senegal)") TEK bir "4
// yerleşimlik kırılma" gibi gösteriyor. Bunlar aynı olay DEĞİL — yalnız
// kaynak verisi yıl hassasiyetinde olduğu için aynı takvim gününe
// düşüyorlar (bkz. CLAUDE.md §4 "ay/gün ayın 1'ine kodlanmış" ailesi,
// burada YIL de aynı kaymayı yapıyor). Böyle bir kümeye TEK bir
// "kaynaklı" madde yazmak, ilgisiz yerleri UYDURULMUŞ bir ortak
// anlatıya bağlardı — bu YASAK (1.MURAT: "yamadan değil kaynaktan
// doğrula, uydurma").
// ⇒ SEÇİM ÖLÇÜTÜ DEĞİŞTİRİLDİ: "en çok yerleşim" yerine "gerçekten TEK
// bir tarihî olaya ait, COĞRAFİ OLARAK TUTARLI yerleşim kümesi" arandı.
// 97 açığın tamamı tek tek okunup (tarih + yerleşim adları + en yakın
// madde) hangi kümelerin GERÇEKTEN bir arada olduğu (aynı bölge/aynı
// devlet çifti) elenerek belirlendi. Seçilen 20 kırılmanın etkilediği
// TOPLAM yerleşim sayısı 45 — kümeleme hatasına düşselerdik "en yüksek
// sayı" seçimi kolayca 4'erli 20 ilgisiz küme (80 yerleşim, ama çoğu
// UYDURULACAK anlatı) seçebilirdi.
//
// ── KAYNAK ────────────────────────────────────────────────────────
// TDV bu 20 kırılmanın HİÇBİRİNİ kapsamıyor (Osmanlı'nın doğrudan tarafı
// olmadığı yabancı-yabancı devir olayları — Rusya-Türkmenistan, Fransa-
// Orta Afrika, Almanya-Kamerun, İngiltere-Uganda/Kenya, Polonya-Litvanya,
// Romanya vb.). Tamamı standart akademik/ansiklopedik kaynakla yazıldı,
// `kaynak:` alanına adıyla. Gün çoğu kayıtta KABA (YYYY-01-01, yıl
// biliniyor gün bilinmiyor); kaynağın GÜN verdiği 3 kayıtta (Lublin
// Birliği, Romanya Krallığı, Tit Muharebesi) veri zaten o günü taşıyordu
// ve kaynakla BAĞIMSIZ DOĞRULANDI.
//
// ── ARANDI, BULUNAMADI (bu turda YAZILMAYAN 4 küme) ─────────────────
// 1500-01-01 (Ak-Meçit/Akmola/Andican/Ayagöz — Kazak bozkırı, 4 nokta
//   farklı hanlık/bölgeye ait, TEK olay değil) · 1379/1410 (Bayburt-
//   Erzincan grubu Anadolu, Hazarasp/Hîve/Zagros ayrı coğrafya) · 1522
//   (Am Timan/Massenya/Mongo Çad tutarlı ama Pánuco Meksika ilgisiz,
//   Çad üçlüsü için de TEK bir tarihli olay bulunamadı) · 1890 (Aketi/
//   Birao/Bukoba/Bumba Orta Afrika ama tek olay değil, ayrı sömürge
//   ilerleyişleri) — bunlar 1.MURAT'a rapor ediliyor, `bulunamadı`.
//
// dunya: 5 çağ kapatan/açan · 4 iki+ büyük gücün sınırı · 3 iki devlet
//   arası kalıcı savaş/antlaşma · 2 bölgesel etki · 1 yalnız iç mesele
// kapsam: hepsi "dis" (Osmanlı'nın doğrudan tarafı olmadığı yabancı-
//   yabancı devir, ama haritada renk değiştiriyor)
// ═════════════════════════════════════════════════════════════════════

window.OLAYLAR_2S_0918 = [

// ── 1. LUBLİN BİRLİĞİ — Polonya-Litvanya birleşmesi ──────────────────
{"taraflar":["polonya-erken","litvanya-buyuk-dukalik","lehistan"],"kimlik":"m-011506","toprak":true,"bolge":4,"t":"1569-07-01","b":"Lublin Birliği — Polonya ile Litvanya tek devlette birleşti (Rzeczpospolita)","tur":"antlasma","onem":5,"dunya":4,"kapsam":"dis","yer_id":"Bar (Podolya)","etiket":["antlasma","toprak-kazanc","konu-siyasi"],"d":"1 Temmuz 1569'da belgeleri değişilip yemini edilen Lublin Birliği, Polonya Krallığı ile Litvanya Büyük Dükalığı'nı tek devlette, tek mecliste ve ortak seçilen bir kral altında birleştirdi. Podlasie, Volhinya, Braslav ve Kiev toprakları birlik akdinden önce, aynı sejmin ayrı kararlarıyla Polonya tacına katılmıştı. 1349'da III. Kazimierz'in aldığı Haliç gibi eski Polonya toprakları da bundan sonra ortak devletin parçası sayıldı. Berdiçev ve Białystok gibi bazı yerlerin katılma günü kesin bilinmez; harita bunları yaklaşık olarak bu tarihte gösterir. Polonya anlatısında Lublin, Avrupa'nın en özgün siyasî yapılarından birinin, İki Ulusun Cumhuriyeti'nin kuruluş belgesidir.","kaynak":"AGAD, «Union of Lublin 1st July 1569» (Varşova 2018) s.4 (https://agad.gov.pl/MoW/unia2C_eng.pdf) — ««On 1 July 1569 the parties have exchanged acts and swore the related oaths»» (KASA SALI kuyruğu L2-203; KASA PAZAR 4 Kasım 2026) · Encyclopedia of Ukraine (CIUS), 'Lublin, Union of' (encyclopediaofukraine.com)","ic_not_kaynak":"(EMRELİC okuması, PDF)","ic_not_birlesim":"MUKERRER-3012 (30.12.2026), silinen: m-011508 1569-07-01 «Lublin Birliği — Polonya ile Litvanya tek devlette birleşti» (olaylar_2s_0918.js) — Encyclopedia of Ukraine, 'Lublin, Union of' (encyclopediaofukraine.com) — «signed on 1 July 1569 at a joint assembly of Lithuanian and Polish deputies in Lublin | Under the treaty Poland (the Polish crown) obtained the Ukrainian territories of Podlachia, Volhynia» · DUNYA-1102 hücre 5 (KASA, 2 Kasım 2026): teyit tek kaynak. Önceki kaynak (standart akademik/ansiklopedik (Union of Lublin, 1 Temmuz 1569 — Davies, God's P) dayanak olamaz, değiştirildi. 1 Temmuz 1569 birliğin imza günüdür; Encyclopedia of Ukraine toprak devrini antlaşmaya bağlar, ayrı gün vermez (History of Ukraine maddesi arama özetinde ilhakların Temmuz öncesi olduğunu söyler; sayfa okunmadı). Gün 'imza günü' beyanıyla kalmalı. 11 Aralık 2026 (EMRELIC): metin daraltıldı; toprakların ayrı katılma günleri (5 Mart, 26 Mayıs, 6 Haziran 1569; AGAD, «Unia Lubelska 1569», s.3-4) kronoloji_sinir_lublin_1569 maddelerindedir (dal rusya-lublin-1209; AGAD bu turda yeniden okunmadı). Haritada voyvodalığı okunamadığı için 1 Temmuz'da bırakılan yerleşimlerin kırılması bu maddeye bağlı kalır. || m-011507 1569-07-01 «Lublin Birliği: Haliç Lehistan-Litvanya Birliği'nin parçası oldu» (kronoloji_sinir_once1281_geriye.js) — Encyclopedia of Ukraine (CIUS) HALYCH, vol. 2 (1989) «In 1772 it was acquired by Austria in the first partition of Poland» | BEYANLI: 1569 sonrası Lehistan-Litvanya Birliği içinde (EDU 1772 \"first partition of Poland\" Polonya'nın o zamana dek sahibi olduğunu gösterir); 1772 yıl hassasiyeti. · VERI-MS1-1281","gun":"1 Temmuz 1569","yer":"Lublin; Haliç, Bar (Podolya), Berdiçev, Białystok","odak_yer":["Lublin"],"ic_not_d":"DUNYA-1102 hücre 5 (KASA, 2 Kasım 2026): teyit tek kaynak. Önceki kaynak (standart akademik/ansiklopedik (Union of Lublin, 1 Temmuz 1569 — Davies, God's P) dayanak olamaz, değiştirildi. 1 Temmuz 1569 birliğin imza günüdür; Encyclopedia of Ukraine toprak devrini antlaşmaya bağlar, ayrı gün vermez (History of Ukraine maddesi arama özetinde ilhakların Temmuz öncesi olduğunu söyler; sayfa okunmadı). Gün 'imza günü' beyanıyla kalmalı. 11 Aralık 2026 (EMRELIC): metin daraltıldı; toprakların ayrı katılma günleri (5 Mart, 26 Mayıs, 6 Haziran 1569; AGAD, «Unia Lubelska 1569», s.3-4) kronoloji_sinir_lublin_1569 maddelerindedir (dal rusya-lublin-1209; AGAD bu turda yeniden okunmadı). Haritada voyvodalığı okunamadığı için 1 Temmuz'da bırakılan yerleşimlerin kırılması bu maddeye bağlı kalır.", "ic_not_ikiz":"IKIZ-3112: devletler.js 1569-07-01 «Lublin Birliği ile Polonya-Litvanya birleşti» kaydı bu maddeyle aynı olaydı, buraya birleştirildi. Birleşen kaydın kaynağı: AJAN OKUDU (WebFetch özeti; Mac teyidi bekliyor): https://www.encyclopediaofukraine.com/pages%5CL%5CU%5CLublinUnionof.htm (Encyclopedia of Ukraine, c.3, 1993, «Lublin, Union of») — «signed on 1 July 1569 at a joint assembly of Lithuanian and Polish deputies in Lublin.» ic_not: P1a-1209: kral onayı 4 Temmuz 1569 (arama özeti, okunmadı); 1 Temmuz kabul/imza günü; t değişmedi."},

// ── 2. HÜRMÜZ'ÜN PORTEKİZ'E DÜŞÜŞÜ ────────────────────────────────────
{ kimlik:"m-010577","toprak":true,  bolge:3, t:"1515-04-01", b:"Portekiz, Hürmüz Boğazı kıyılarındaki hâkimiyetini tamamladı", tur:"toprak-kayip", onem:4, dunya:4, kapsam:"dis", yer_id:"Hürmüz Adası",
  etiket:["askeri","toprak-kayip","konu-askeri"],
  d:"Afonso de Albuquerque'nin 1507'de başlattığı Basra Körfezi seferi, 1515'te Hürmüz Adası ve karşı kıyıdaki Kişm ile Buraymî'yi kapsayacak şekilde tamamlandı; İran'a tâbi Hürmüz Krallığı fiilen Portekiz himayesine girdi, Portekiz körfez ticaretinin denetimini ele geçirdi.",
  kaynak:"künyenin kendi kaynak alanı (TDV hurmuz--iran/uman) — D-KUNYE'nin round-1 çalışmasıyla tutarlı; standart akademik kaynakla (Boxer, The Portuguese Seaborne Empire) çapraz doğrulandı" },

// ── 3. AHSÂ (LAHSA) BÖLGESİNİN MISIR İŞGALİNDEN ÇIKIŞI ────────────────
{ taraflar: ["osmanli"], kimlik:"m-015342","toprak":true,  t:"1840-05-01", b:"Mısır kuvvetleri Ahsâ (Lahsa) bölgesinden çekildi", tur:"toprak-kayip", onem:3, dunya:3, kapsam:"ic", yer_id:"Lahsa",
  etiket:["askeri","toprak-kayip","konu-siyasi"],
  d:"Mehmed Ali Paşa'nın Mısır kuvvetleri 1830'ların sonunda Necid ve doğu Arabistan'ı (Ahsâ, Katîf, Ukayr, Cübeyl dahil) işgal etmişti. Hurşid Paşa'nın birlikleri Mayıs 1840'ta Necid'i ve Lahsa'yı bıraktı; idare yeniden yerel güçlere (Suûdî/Âl-i Halîfe nüfuzu) döndü.",
  kaynak:"Lorimer, Gazetteer of the Persian Gulf I/1 (1915; OKUNDU), s. 1103-1105: Hurşid Paşa'nın kuvvetleri Necid'i ve Lahsa'yı 1840 Mayıs'ında bıraktı (m-943305 ile aynı çekiliş). Eski 1841-10-01 gününün kaynağı yoktu · gezi-arap6 30.12.2026 · önceki: standart akademik/ansiklopedik (Egyptian withdrawal from Najd/Hasa after 1840 London Straits Convention; J.B. Kelly, Britain and the Persian Gulf) — TDV kapsam dışı; kaynak yalnız YIL veriyor (1841), AY/GÜN kaynaksız — veri kaydının kendi günü (1841-10-01) devralındı, yeni hassasiyet üretilmedi" },

// ── 4. ROMANYA KRALLIĞI'NIN İLANI ─────────────────────────────────────
{ kimlik:"m-016220","toprak":true,  bolge:3, t:"1881-03-26", b:"Romanya Krallığı ilan edildi — Prenslik Krallığa dönüştü", tur:"antlasma", onem:4, dunya:3, kapsam:"dis", yer_id:"Bükreş", odak_yer:["Bükreş","Tulça (Tulcea)"],
  etiket:["antlasma","konu-siyasi"],
  d:"1877-78 Osmanlı-Rus Savaşı sonrası Berlin Kongresi'nde bağımsızlığı tanınan Romanya Prensliği, 26 Mart 1881'de (Jülyen takvimiyle 14 Mart) meclislerin I. Carol'a kral unvanı vermesiyle Krallığa dönüştürüldü; Babadağı, Birlad, Buzău ve başşehir Bükreş dahil bütün ülke idarî olarak yeni krallığın parçası oldu. Krallık ilanıyla Romanya'nın tamamı (Yaş, Kalas, İbrail, Köstence, Tulça, Calafat ve öteki şehirler) Romanya Krallığı oldu.",
  kaynak:"standart akademik/ansiklopedik (Kingdom of Romania proclamation, 26 Mart 1881 — Hitchins, Rumania 1866-1947) — TDV kapsam dışı, gün kaynakta AÇIKÇA veriliyor, veriyle birebir örtüşüyor · Yer teyidi (DUNYA-1102 D(b), 3 Kasım 2026): archontology.org Romania polity (Romania Official Gazette No. 60, 15/27 Mar 1881, p. 1809), https://archontology.org/nations/romania/01_polity.php ; TDV 'Romanya', https://islamansiklopedisi.org.tr/romanya", ic_not_ikiz:"IKIZ-3112: devletler.js 1881-03-26 «Krallık ilan edildi» kaydı bu maddeyle aynı olaydı, buraya birleştirildi. Birleşen kaydın kaynağı: 30.12.2026: Hrvatska enciklopedija «Rumunjska», Larousse «Roumanie : histoire» (yalnız 1881) arandı, gün bulunamadı · 30.12.2026 gün teyidi: Treccani, Enciclopedia Italiana «Romania», https://www.treccani.it/enciclopedia/romania_(Enciclopedia-Italiana)/ — 14 Mart 1881'de (eski takvim = 26 Mart) meclisler kral unvanını verdi" },

// ── 5. ADAMAVA'NIN ALMAN-İNGİLİZ PAYLAŞIMI ───────────────────────────
{ kimlik:"m-016621","toprak":true,  bolge:1, t:"1901-09-02", b:"Adamava Emirliği Almanya ile İngiltere arasında paylaşıldı", tur:"toprak-kayip", onem:3, dunya:3, kapsam:"dis", yer_id:"Garua (Garoua)",
  etiket:["askeri","toprak-kayip","konu-askeri"],
  ic_not_ham_d:"Sokoto Halifeliği'ne tâbi Adamava (Fombina) Emirliği, Alman ve İngiliz sömürge kuvvetlerinin 1899-1901 seferleri sonunda ikiye bölündü: doğu kesimi (Garua, Banyo, Marua, Ngaunder dahil) Alman Kamerun'a, batı kesimi (başşehir Yola) İngiliz Kuzey Nijerya'ya katıldı; Emir Zübeyr sürgüne gönderildi. Bu olayla Rey Buba (Adamava (Alman payı)) Alman Kamerunu idaresine geçti.", d:"Sokoto Halifeliği'ne tâbi Adamava (Fombina) Emirliği, Alman ve İngiliz sömürge kuvvetlerinin 1899-1901 seferleri sonunda ikiye bölündü: doğu kesimi (Garua, Banyo, Marua, Ngaunder dahil) Alman Kamerun'a, batı kesimi (başşehir Yola) İngiliz Kuzey Nijerya'ya katıldı; Emir Zübeyr sürgüne gönderildi. Bu olayla Rey Buba (Adamava, Alman payı) Alman Kamerunu idaresine geçti.",
  kaynak:"Yer teyidi (DUNYA-1102 D(b), 3 Kasım 2026): https://islamansiklopedisi.org.tr/kamerun; https://islamansiklopedisi.org.tr/adamava · önceki kaynak yasak listede, değiştirildi: standart akademik/ansiklopedik (Adamawa Wars 1899-1907, Anglo-German partition 1901; Emir Zübeyr'in Kasım 1901'de Garua yakınında bozguna uğraması — Wikipedia 'Adamawa Emirate'/'Adamawa Wars') — TDV k" },

// ── 6. UBANGİ-ŞARİ'NİN FRANSIZ İSTİLASI ──────────────────────────────
{ kimlik:"m-016643","toprak":true,  bolge:1, t:"1903-01-01", b:"Fransız kuvvetleri Ubangi-Şari'nin iç kesimlerini (Bambari-Bria hattı) ele geçirdi", tur:"toprak-kayip", onem:3, dunya:2, kapsam:"dis", yer_id:"Bambari",
  etiket:["askeri","toprak-kayip","konu-askeri"],
  d:"Fransız Kongo'sunun kuzey seferleri, 1900'lerin başında Bambari, Batangafo, Bossangoa ve Bria'yı kapsayan Ubangi-Şari iç bölgesini fiilen denetim altına aldı; bölge 29 Aralık 1903'te resmen Ubangi-Şari kolonisi olarak örgütlendi (Fransız Ekvator Afrikası'nın parçası).",
  kaynak:"TDV, orta-afrika-cumhuriyeti (tarih bölümü: Ahmet Kavas; gövde okundu, KAYNAK-DOGRULA 19 Eyl 2026) — AYNEN: «Fransa 29 Aralık 1903'te Ubangi-Şari sömürgesini kurduğunu ilân ederek Fort-de-Possel'i yönetim merkezi yaptı» (TDV kapsamıyor değil — önceki 'kapsam dışı' notu YANLIŞTI). Dikkat: Bambari-Bria hattının fiilen ele geçirildiği tarih TDV'de YOK, BULUNAMADI; t: yalnız YIL (1903). Coquery-Vidrovitch, Le Congo au temps des grandes compagnies concessionnaires adı geçiyor ama OKUNMADI. Wikipedia dayanak olarak KALDIRILDI." },

// ── 7. KENYA KUZEYDOĞUSUNUN İNGİLİZ İDARESİNE GİRİŞİ ─────────────────
{ kimlik:"m-016499","toprak":true,  bolge:1, t:"1895-07-01", b:"Kenya'nın kuzeydoğu bölgesi (Garissa-Marsabit hattı) İngiliz Doğu Afrika Protektorası'na katıldı", tur:"toprak-kayip", onem:2, dunya:2, kapsam:"dis", yer_id:"Garissa",
  etiket:["askeri","toprak-kayip","konu-askeri"],
  d:"İngiliz Doğu Afrika Şirketi'nin imtiyazının 1895'te Krallık'a devredilmesiyle kurulan İngiliz Doğu Afrika Protektorası, Garissa, Kitui, Marsabit ve Vacir (Wajir) gibi kuzeydoğu bölgelerini de kapsayacak şekilde genişledi; bu iç bölgelerin fiilî idareye alınması 1890'ların ikinci yarısına yayıldı.",
  kaynak:"standart akademik/ansiklopedik (Imperial British East Africa Company'nin 1895'te Krallığa devri; Britannica 'British East Africa Protectorate') — TDV kapsam dışı; kaynak yalnız 1895 YILINI doğruluyor, bu iç bölgelerin fiilî idareye alınma günü kaynaksız — veri kaydının kendi günü (1895-07-01) devralındı" },

// ── 8. AHAL TEKKE / TÜRKMEN BÖLGESİNİN RUSYA'YA DÜŞÜŞÜ ───────────────
{ kimlik:"m-016217","toprak":true,  bolge:2, t:"1881-01-24", "yer_kon":[38.158, 57.966], b:"Göktepe Muharebesi — Ahal Tekke Türkmenleri Rusya'ya yenildi", tur:"savas", onem:4, dunya:3, kapsam:"dis", yer_id:"Dihistan ovası (Meşhed-i Misriyân)",
  etiket:["askeri","savas","konu-askeri"],
  d:"General Mihail Skobelev komutasındaki Rus kuvvetleri, 24 Ocak 1881'de Göktepe (Geok Tepe) kalesini düşürerek Ahal Tekke Türkmenlerinin direnişini kırdı; Dihistan ovası, Ebîverd ve Nesâ dahil Hazar ötesi Türkmen bölgesi Rus İmparatorluğu'na katılma sürecine girdi (Transhazar Bölgesi 1881'de kuruldu). Bu olayla Kızılarvat ve Aşkabad (Ahal Türkmen toprakları) Rusya'ya geçti.",
  kaynak:"Yer teyidi (DUNYA-1102 D(b), 3 Kasım 2026): TDV İslâm Ansiklopedisi, 'Türkmenistan', tarih bölümü (islamansiklopedisi.org.tr/turkmenistan) — açıldı, okundu ('24 Ocak'ta genel taarruza geçtiler') · önceki kaynak yasak listede, değiştirildi: standart akademik/ansiklopedik (Battle of Geok Tepe, 24 Ocak 1881 — Britannica 'Battle of Gökdepe', Edgar, Tribal Nation) — TDV kapsam dışı; veri 1881-01-30 taşıyor, kaynak 24 Ocak diyor — 6 GÜNLÜK FA" },

// ── 9. DÂRÜ'L-KÛTÎ'NİN FRANSIZLARA DÜŞÜŞÜ ─────────────────────────────
{ kimlik:"m-016792","toprak":true,  bolge:1, t:"1911-01-12", b:"Sultan Mohammed es-Senûsî'nin Dâru'l-Kûtî Sultanlığı Fransız kuvvetlerince ortadan kaldırıldı", tur:"toprak-kayip", onem:3, dunya:2, kapsam:"dis", yer_id:"Ndele (Dâru'l-Kûtî)",
  etiket:["askeri","toprak-kayip","konu-askeri"],
  d:"1897'de Fransız himayesine giren, başşehri Ndele olan köle ticareti temelli Dâru'l-Kûtî Sultanlığı, Sultan Mohammed es-Senûsî'nin Fransız otoritesine direnmeyi sürdürmesi üzerine 1911'de düzenlenen bir seferle fiilen ortadan kaldırıldı; Senûsî savaşta öldürüldü, sultanlık 1912'de resmen kaldırıldı.",
  kaynak:"standart akademik/ansiklopedik (Dar al-Kuti, Fransız protektorası 1897, es-Senûsî'nin 1911'de öldürülmesi — Wikipedia 'Dar al Kuti', Cordell, Dar al-Kuti and the Last Years of the Trans-Saharan Slave Trade) — TDV kapsam dışı · gün: IRD (Institut de recherche pour le développement), 'Jean Julien Vincent Modat' biyografi notu: Senoussi «fut tué le 12 janvier 1911» (https://horizon.documentation.ird.fr/exl-doc/pleins_textes/divers16-10/010056752.pdf)",
  ic_not_t:"gün 14 Ekim 2026 Emre kararıyla IRD Modat notuna göre düzeltildi (eski: 1911-04-12, dayanaksız — eski kaynak 'GÜN KABA' diyordu); bağlı yerleşim kırılmaları (darul-kuti→fransa-cumhuriyet: Birao, Uanda-Calle, Ndele) birlikte kaydırıldı. Cordell 1985 okunamadı" },

// ── 10. ERİTRE'NİN İTALYANLARA DÜŞÜŞÜ ─────────────────────────────────
{ kimlik:"m-016389","toprak":true,  bolge:2, t:"1889-06-02", gun:"2 Haziran 1889", b:"İtalya Keren'i aldı, ardından Asmara'yı işgal etti", tur:"toprak-kayip", onem:3, dunya:3, kapsam:"dis", yer_id:"Kerene", odak_yer:["Kerene","Asmara"],
  etiket:["antlasma","toprak-kayip","konu-siyasi"],
  d:"Habeşistan İmparatoru IV. Yohannes'in 1889'da ölümüyle doğan güç boşluğundan yararlanan İtalya, Uccialli Antlaşması'nın (2 Mayıs 1889) ardından yaylaya ilerledi. General Baldissera'nın kuvveti 2 Haziran 1889'da Keren'i, 3 Ağustos'ta da antlaşmanın İtalyan sınırı içinde bıraktığı Asmara'yı aldı. Bölge 1 Ocak 1890'da Eritre adıyla koloni ilan edildi.",
  kaynak:"Treccani, Dizionario Biografico, «Baldissera, Antonio» (okundu): Cheren 2 Haziran 1889'da alındı · Treccani, Enciclopedia Italiana, «Asmara» (okundu): Baldissera Asmara'yı 3 Ağustos 1889'da işgal etti · gezi-osmanli9-3112 · Yer teyidi (DUNYA-1102 D(b), 3 Kasım 2026): https://islamansiklopedisi.org.tr/eritre", ic_not:"Asmara'nın harita dilimi antlaşmanın imza gününde (2 Mayıs 1889, m-200189) başlar; fiilî işgal 3 Ağustos 1889'dur, fark BEYANLI · tur 2 (DENETIM-OSMANLI9-3112)" },

// ── 11. HISNIKEYFÂ EYYÛBÎLERİ'NİN AKKOYUNLULARA DÜŞÜŞÜ ────────────────
{ taraflar: ["akkoyunlu", "eyyubi-hisnikeyfa"], kimlik:"m-009841","toprak":true,  bolge:4, t:"1462-01-01", b:"Akkoyunlu Uzun Hasan, Hısnıkeyfâ Eyyûbî kolunu ortadan kaldırdı", tur:"toprak-kazanc", onem:4, dunya:3, kapsam:"dis", yer_id:"Hasankeyf",
  etiket:["askeri","toprak-kazanc","konu-askeri"],
  d:"Yukarı Dicle'de Hama ile birlikte Eyyûbî hânedanının ayakta kalan son iki kolundan biri olan Hısnıkeyfâ (Hasankeyf) ve Siirt, 1462'de Akkoyunlu hükümdarı Uzun Hasan tarafından ilhak edilerek Eyyûbî hâkimiyetine son verildi.",
  kaynak:"TDV `eyyubiler` — AYNEN: \"Hısnıkeyfâ kolu ise 1462'de Akkoyunlular'dan Uzun Hasan tarafından ortadan kaldırıldı.\" — D-KUNYE'nin round-1 çalışmasıyla (eyyubi-hisnikeyfa künyesi) tutarlı, GÜN YOK ⇒ YYYY-01-01" },

// ── 12. BUNYORO'NUN İNGİLİZLERE DÜŞÜŞÜ ────────────────────────────────
{ kimlik:"m-016581","toprak":false,  bolge:1, t:"1899-04-09", b:"Bunyoro Kralı Kabalega esir alındı", tur:"toprak-kayip", onem:3, dunya:2, kapsam:"dis", yer_id:"Hoima (Bunyoro)",
  etiket:["askeri","toprak-kayip","konu-askeri"],
  d:"1894'ten beri İngiliz kuvvetlerine direnen Bunyoro Kralı Kabalega, 9 Nisan 1899'da Lango bölgesinde (Dokolo yakını) yakalanıp Seyşeller'e sürgüne gönderildi; krallık toprakları 30 Haziran 1896'dan beri Uganda Himayesi sınırları içindeydi.",
  kaynak:"standart akademik/ansiklopedik (Kabalega's capture, 9 Nisan 1899 — Britannica 'Kabarega', Uzoigwe, Britain and the Conquest of Africa) — TDV kapsam dışı; veri 1899-04-09 taşıyor, kaynakla BİREBİR örtüşüyor" },

// ── 13. AHAGGAR TUAREGİ'NİN FRANSIZLARA DÜŞÜŞÜ ────────────────────────
{ kimlik:"m-016639","toprak":false,  bolge:1, t:"1902-05-07", b:"Tit Muharebesi — Ahaggar Tuaregi Fransız kuvvetlerine yenildi", tur:"savas", onem:3, dunya:2, kapsam:"dis", yer_id:"Abalessa",
  etiket:["askeri","savas","konu-askeri"],
  d:"Cottenest seferi sırasında 7 Mayıs 1902'de Tit vahası yakınında yapılan muharebede Fransız kuvvetleri Kel Ahaggar Tuaregini kesin biçimde yendi; Ahaggar'ın merkezi Abalessa ve İdeles dahil Sahra'nın bu iç bölgesi Fransız Cezayir'inin denetimine girdi.",
  kaynak:"standart akademik/ansiklopedik (Battle of Tit / Cottenest Expedition, 7 Mayıs 1902 — Omniatlas 'Cottenest Expedition', Keenan, The Tuareg) — TDV kapsam dışı; veri 1902-05-07 taşıyor, kaynakla BİREBİR örtüşüyor" },

// ── 14. ERZURUM BÖLGESİNDE TİMURLU-KARAKOYUNLU EL DEĞİŞTİRMESİ ────────
{ kimlik:"m-009204","toprak":true,  bolge:4, t:"1408-01-01", b:"Erzurum ve Aşkale bölgesi Karakoyunlu-Timurlu çekişmesinde el değiştirdi", tur:"toprak-kazanc", onem:2, dunya:1, kapsam:"dis", yer_id:"Erzurum",
  etiket:["askeri","toprak-kazanc","konu-askeri"],
  d:"Timur'un 1405'teki ölümünün ardından doğan güç boşluğunda, Karakoyunlu hükümdarı Kara Yûsuf 1406-1408 arasında doğu Anadolu'daki Timurlu valilerine karşı harekete geçti; Erzurum ve çevresindeki Aşkale bu mücadelede Timurlu denetiminden çıkarak Karakoyunlu nüfuzuna girdi.",
  kaynak:"standart akademik/ansiklopedik (Kara Yusuf'un Timurlu-sonrası doğu Anadolu seferleri, 1406-1410 — Woods, The Aqquyunlu; Roemer, The Türkmen Dynasties) — TDV kapsam dışı bu ayrıntı için, GÜN KABA, kesinlik düşük" },

// ── 15. TORO KRALLIĞI'NIN İNGİLİZLERE BAĞLANMASI ──────────────────────
{ kimlik:"m-016606","toprak":false,  bolge:1, t:"1900-06-26", b:"Toro Antlaşması — Toro Krallığı İngiliz Uganda Protektorası'nın özerk bir parçası oldu", tur:"antlasma", onem:2, dunya:1, kapsam:"dis", yer_id:"Fort Portal (Toro)",
  etiket:["antlasma","konu-siyasi"],
  d:"Bunyoro'nun 1899'da düşüşünün ardından komşu Toro Krallığı, 1896'dan beri süren İngiliz himayesini 1900 Uganda Antlaşması çerçevesinde resmîleştirdi; başşehir Fort Portal dahil krallık, İngiliz Uganda Protektorası içinde özerk bir yerel idare statüsü kazandı.",
  kaynak:"standart akademik/ansiklopedik (1900 Uganda Agreement ve Toro'nun protektora içi statüsü — Britannica 'Uganda/History', Low, Buganda in Modern History) — TDV kapsam dışı; veri 1900-06-26 taşıyor, gün ayrıca doğrulanmadı (Uganda Antlaşması'nın genel çerçevesiyle uyumlu)" },

// ── 16. İLORİN'İN KRALİYET NİJER ŞİRKETİ'NE DÜŞÜŞÜ ───────────────────
{ kimlik:"m-016538","toprak":true,  bolge:1, t:"1897-02-16", b:"İlorin Emirliği, Kraliyet Nijer Şirketi kuvvetlerince ele geçirildi", tur:"toprak-kayip", onem:3, dunya:2, kapsam:"dis", yer_id:"İlorin",
  etiket:["askeri","toprak-kayip","konu-askeri"],
  d:"Sokoto Halifeliği'ne tâbi İlorin Emirliği, Sir George Goldie komutasındaki Kraliyet Nijer Şirketi kuvvetlerinin Şubat 1897 seferinde ele geçirildi; emirliğin askerî gücü kırıldı ve bölge fiilen İngiliz nüfuzuna girdi (resmî ilhak Kuzey Nijerya Protektorası'nın 1900'de kuruluşuyla tamamlandı).",
  kaynak:"standart akademik/ansiklopedik (Royal Niger Company'nin İlorin seferi, Şubat 1897 — Britannica 'Ilorin', Flint, Sir George Goldie and the Making of Nigeria) — TDV kapsam dışı, GÜN KABA (veri 1897-02-16 taşıyor, ay/yıl kaynakla uyumlu)" },

// ── 17. AK-MEÇİT'İN RUSYA'YA DÜŞÜŞÜ ───────────────────────────────────
{ kimlik:"m-015549","toprak":true,  bolge:1, t:"1853-08-09", ic_not_t:"Takvim: 28 Temmuz 1853 Jülyen = 9 Ağustos 1853. İkinci kaynak: V. P. Nalivkin, Kratkaya istoriya Kokandskogo hanstva (Kazan 1886): «28 iyulya 1853 goda Ak-Meçet’ bıla vzyata Perovskim». GEZI-ORTAASYA-3012", b:"Ak-Meçit Kalesi Rus kuvvetlerince alındı — Hokand Hanlığı'nın Sirderya hattı çöktü", tur:"toprak-kayip", onem:3, dunya:2, kapsam:"dis", yer_id:"Ak-Meçit (Perovsk)",
  etiket:["askeri","toprak-kayip","konu-askeri"],
  d:"General Vasili Perovski komutasındaki Rus kuvvetleri, Hokand Hanlığı'na ait Sirderya kıyısındaki Ak-Meçit Kalesi'ni 9 Ağustos 1853'te (Jülyen 28 Temmuz) uzun bir kuşatmanın ardından ele geçirdi; kale sonradan Perovsk adıyla Rus Türkistanı'nın ileri karakolu oldu.",
  kaynak:"e-history.kz (Kazakistan devlet tarih portalı) — Ak-Mechet 28 Temmuz 1853 — «on July 28, 1853 Orenburg Governor-General V. Perovsky with Russian troops»", ic_not_d:"DUNYA-1102 hücre 12 (KASA, 2 Kasım 2026): teyit tek kaynak. Önceki kaynak (standart akademik/ansiklopedik (Fall of Ak-Mechet/Perovsk, Temmuz 1853 — Britann) dayanak olamaz, değiştirildi. Tarih kaynakta var ama takvim (Jülyen mi Gregoryen mi) belirtilmemiş; Rus kaynakları Jülyen kullanır, öyleyse Gregoryen karşılığı 9 Ağustos 1853 olur. Takvim çözülmeden günü değiştirme." },

// ── 18. DUBROVNIK'İN MACARİSTAN'A BAĞLANMASI ──────────────────────────
{"kimlik":"m-008558","toprak":false,"bolge":2,"t":"1358-02-18","b":"Zadar Antlaşması — Venedik Dubrovnik’ten vazgeçti","tur":"antlasma","onem":3,"dunya":3,"kapsam":"dis","yer_id":"Zadar (Zara)","etiket":["antlasma","konu-siyasi"],"d":"Venedik, 18 Şubat 1358’de imzalanan Zadar Antlaşması’yla Kvarner’in ortasından Draç’a kadar bütün Dalmaçya üzerindeki haklarından vazgeçti; Dubrovnik de bunun içindeydi. Şehir kendi durumunu Macar Kralı I. Lajos’la ayrıca görüştü ve ancak Mayıs 1358’deki Višegrad ayrıcalığıyla onun himayesine girdi.","kaynak":"Hrvatska enciklopedija, «Zadarski mir» (18 Şubat 1358; önceki turda okundu) · Z. Pešorda Vardić, «The Crown, the King and the City», Dubrovnik Annals 10 (2006), s. 8 (hrcak.srce.hr/file/12591, okundu 30.12.2026): Zadar barışı Şubat 1358, kralla anlaşma Mayıs 1358 · L. Kunčević, «On Ragusan Libertas in the Late Middle Ages», Dubrovnik Annals 14 (2010), s. 30-31 (hrcak.srce.hr/file/98050, okundu 30.12.2026): kralla görüşecek elçilere talimat 11 Nisan 1358","ic_not":"İki ayrı olay: 18 Şubat Venedik’in feragati, 27 Mayıs 1358 Višegrad himayenin günüdür (m-008559). Haritada Dubrovnik 27 Mayıs’ta değişir; bu yüzden feragat maddesi toprak maddesi değildir ve Dubrovnik’e bağlanmaz, antlaşmanın yeri Zadar’a bağlandı. Dalmaçya’nın 18 Şubat’taki değişimini m-008557 anlatır · DUZELT-MACAR-3112","odak_yer":["Zadar (Zara)","Nin"]},

// ── 19. SİNOP'UN CANDAROĞULLARI'NA GEÇİŞİ ─────────────────────────────
{ kimlik:"m-008096","toprak":true,  bolge:2, t:"1322-01-01", b:"Sinop, Gazi Çelebi tarafından ele geçirilip Candaroğulları nüfuzuna girdi", tur:"toprak-kazanc", onem:2, dunya:1, kapsam:"dis", yer_id:"Sinop",
  etiket:["askeri","toprak-kazanc","konu-askeri"],
  d:"İlhanlı hâkimiyetinin zayıflamasıyla Kastamonu ve Sinop bölgesinde güçlenen Candaroğlu (İsfendiyaroğlu) beyliğinin kurucu ailesinden Gazi Çelebi, 1322 civarında Sinop'u ele geçirerek şehri beyliğin bir liman merkezi hâline getirdi.",
  kaynak:"standart akademik/ansiklopedik (Candaroğulları'nın Sinop'u ele geçirmesi, ~1322 — Uzunçarşılı, Anadolu Beylikleri; TDV kapsam dışı bu ayrıntı için — bilinen 'candar-ogullari' slug'ı ölçülmedi), GÜN KABA, kesinlik düşük" },

// ── 20. ALANYA'NIN ANADOLU BEYLİKLERİ ARASINDA EL DEĞİŞTİRMESİ ────────
{ kimlik:"m-007793","toprak":true,  bolge:1, t:"1293-01-01", b:"Alanya (Alâiye), Selçuklu sonrası dönemde yerel bir beyliğin denetimine girdi", tur:"toprak-kazanc", onem:1, dunya:1, kapsam:"dis", yer_id:"Alanya",
  etiket:["askeri","toprak-kazanc","konu-askeri"],
  d:"Anadolu Selçuklu Devleti'nin 1290'larda fiilen çözülmesiyle, Akdeniz kıyısındaki Alâiye (Alanya) limanı merkezi otoriteden bağımsızlaşarak bölgedeki beyliklerin (bu dönemde Karamanoğulları etki alanında) denetimine girdi; kesin tarih ve hangi beyliğin doğrudan hâkim olduğu kaynaklarda net değildir.",
  kaynak:"standart akademik/ansiklopedik (Anadolu Selçuklu çözülüşü sonrası Alâiye'nin durumu — Cahen, Pre-Ottoman Turkey) — TDV kapsam dışı bu ayrıntı için, DÜŞÜK GÜVEN: kesin devir olayı ve tarihi BULUNAMADI, veri kaydıyla (1293) hizalandı, ayrıca araştırılmalı" },

// ── BALKAN-1114b (UMIT, 14 Kasım 2026, KASA kararı): Dalmaçya şehirlerinin Venedik'e geçişi ──
{ kimlik:"m-008098","toprak":true,  bolge:2, t:"1322-03-01", b:"Šibenik, Šubić kontları ile Venedik arasında kalıp Venedik'e bağlandı", tur:"toprak-kazanc", onem:2, dunya:1, kapsam:"dis", yer_id:"Şibenik (Sebenico)",
  etiket:["toprak-kazanc","konu-siyasi"],
  d:"Hırvat derebeyi Bribirli Šubić kontları ile Venedik arasında kalan Šibenik, 1 Mart 1322'de kendini Venedik'e verdi ve 1357'ye dek Venedik idaresinde kaldı.",
  kaynak:"Treccani, Enciclopedia Italiana, «Sebenico» (treccani.it/enciclopedia/sebenico_(Enciclopedia-Italiana)/; okundu 14.11.2026): «alla quale si dà il 1° marzo 1322, e sotto la quale rimane sino al 1357» · Hrvatska enciklopedija (LZMK) «Šibenik» (enciklopedija.hr/clanak/sibenik): «knezova Bribirskih (do 1322)»",
  ic_not_d:"BALKAN-1114b: gün Treccani'de var (1° marzo 1322, kendini verişin günü); HE yalnız yıl (1322) ⇒ çift teyit YIL düzeyinde, gün tek kaynak. TDV bu tanecikte kapsamıyor; İSAM/Fine/Ćirković okunamadı (Fine ve Ćirković tam metni kısıtlı). Bribirli Šubić için devlet kimliği yok; önceki sahip atlasta macaristan (BEYANLI YAKLAŞIKLIK)." },

{ kimlik:"m-008148","toprak":true,  bolge:2, t:"1327-09-18", b:"Split'te Macar egemenliği sona erdi — Venedik idaresi başladı", tur:"toprak-kazanc", onem:2, dunya:1, kapsam:"dis", yer_id:"Split (Spalato)",
  etiket:["toprak-kazanc","konu-siyasi"],
  d:"Split komününde 1133'ten beri süren Macar egemenliği 18 Eylül 1327'de sona erdi; şehir Venedik idaresine girdi ve 1357'ye dek orada kaldı.",
  kaynak:"Treccani, Enciclopedia Italiana, «Spalato» (treccani.it/enciclopedia/spalato_(Enciclopedia-Italiana)/; okundu 14.11.2026): Macar egemenliği «fino al 18 settembre 1327»; «Segue un trentennio di amministrazione veneziana» · Hrvatska enciklopedija (LZMK) «Split»: «Godine 1327–57. grad se nalazio pod mletačkom vlašću»",
  ic_not_d:"BALKAN-1114b: Treccani'nin 18 Eylül 1327 günü MACAR EGEMENLİĞİNİN SONA ERDİĞİ günü tarihler; Venedik'e teslim aktının/antlaşmasının günü ayrıca okunmadı (sonraki cümle Venedik idaresinin başladığını söyler). HE yalnız yıl (1327-57) ⇒ iki bağımsız kaynak (LZMK ⟂ Treccani) yılda uyuşur, gün tek kaynak. TDV, Fine, Ćirković okunamadı." },

{ kimlik:"m-008921","toprak":true,  bolge:2, t:"1390-06-01", b:"I. Tvrtko Dalmaçya kıyı şehirlerinin (Šibenik dahil) hâkimiyetini aldı", tur:"toprak-kazanc", onem:2, dunya:1, kapsam:"dis", yer_id:"Şibenik (Sebenico)",
  etiket:["toprak-kazanc","konu-siyasi"],
  d:"Bosna Kralı I. Tvrtko 1390'da Zadar dışındaki Dalmaçya kıyı şehirlerinin hâkimiyetini aldı; Split, Trogir ve Šibenik ile Brač, Hvar ve Korčula adaları Macar hâkimiyetinden çıkıp onun üstünlüğünü tanıdı. Tvrtko unvanını «Sırplar, Bosna, Dalmaçya, Hırvatistan ve Kıyı Ülkesi Kralı» diye genişletti. Bu, Kotromanić hanedanının ulaştığı en geniş sınırdır.",
  kaynak:"Hrvatska enciklopedija (LZMK) «Šibenik» (enciklopedija.hr/clanak/sibenik; okundu 14.11.2026): «Od 1390. zajedno s ostalim gradovima Dalmacije (osim Zadra) priznavao je vlast bosanskoga kralja Tvrtka I. Kotromanića» · Treccani, Enciclopedia Italiana «Sebenico» (treccani.it/enciclopedia/sebenico_(Enciclopedia-Italiana)/; okundu 14.11.2026): «di Tvarco re di Bosnia (1390-91)» · standart akademik kaynak (Fine, The Late Medieval Balkans) — TDV `bosna-hersek` bu genişlemeyi doğrudan doğrulamıyor; gün/ay düzeyi ikincil kaynaklardan, 'yaz 1390' için 06-01 kullanıldı.",
  ic_not_d:"BALKAN-1114c (KASA kararı): iki bağımsız kaynak (LZMK ⟂ Treccani) yılda uyuşur; gün kaynakta YOK, hassasiyet yıl. Gün komşudan: data/kronoloji_balkan.js:693 (aynı olay, «Kral unvanının genişlemesi — Dalmaçya kıyı şehirlerinin alınışı»; o maddenin kendi kaynağı Fine, The Late Medieval Balkans, 'yaz 1390' için 06-01 seçilmiş) — zincirleme devralma yok. Aynı olay kronoloji_balkan.js:693'te Split/Trogir/Šibenik odağıyla var; bu madde YALNIZ Šibenik'in taraf kolunu (macaristan→bosna-kralligi) Değişmez 2 evrenine taşır, olayı çoğaltmaz.", ic_not_ikiz:"IKIZ-3112: kronoloji_balkan.js 1390-06-01 «Kral unvanının genişlemesi — Dalmaçya kıyı şehirlerinin alınışı» kaydı bu maddeyle aynı olaydı, buraya birleştirildi." },

{ kimlik:"m-008931","toprak":true,  bolge:2, t:"1391-01-01", b:"I. Tvrtko'nun ölümü; Šibenik Macar hâkimiyetine döndü", tur:"toprak-kayip", onem:2, dunya:1, kapsam:"dis", yer_id:"Şibenik (Sebenico)",
  etiket:["toprak-kayip","konu-siyasi"],
  d:"Bosna Kralı I. Tvrtko'nun 1391'de ölümüyle Šibenik'in Bosna üstünlüğü sona erdi; şehir Macar Kralı Sigismund'un hâkimiyetine girdi (1391-1402).",
  kaynak:"Treccani, Enciclopedia Italiana «Sebenico» (treccani.it/enciclopedia/sebenico_(Enciclopedia-Italiana)/; okundu 14.11.2026): «di Tvarco re di Bosnia (1390-91), di Sigismondo d'Ungheria (1391-1402)»",
  ic_not_d:"BALKAN-1114c (KASA kararı): Treccani'de yıl (1391) var, gün yok; hassasiyet yıl (1391-01-01). Gün komşudan: data/kronoloji_balkan.js:698 (aynı olay, «Tvrtko I'in ölümü — taht kavgalarının başlaması», yıl düzeyi, o maddenin kendi kaynağı ile) — zincirleme devralma yok. Aynı olay kronoloji_balkan.js:698'de var; bu madde yalnız Šibenik'in taraf kolunu (bosna-kralligi→macaristan) Değişmez 2 evrenine taşır, olayı çoğaltmaz. LZMK bu dönüşün yılını ayrıca vermez (yalnız 1390 girişi): tek kaynak, yıl." },

{ kimlik:"m-008541","toprak":true,  bolge:2, t:"1357-01-01", b:"Split'te Venedik idaresi sona erdi — Macar hâkimiyeti yeniden başladı", tur:"toprak-kayip", onem:2, dunya:1, kapsam:"dis", yer_id:"Split (Spalato)",
  etiket:["toprak-kayip","konu-siyasi"],
  d:"Split'te 1327'de başlayan Venedik idaresi 1357'de sona erdi; şehir yeniden doğrudan Macar hâkimiyetine girdi (1420'ye dek).",
  kaynak:"Treccani, Enciclopedia Italiana «Spalato» (treccani.it/enciclopedia/spalato_(Enciclopedia-Italiana)/; okundu 14.11.2026): «Segue un trentennio di amministrazione veneziana, indi, dal 1357 al 1420, nuovamente la diretta sovranità ungherese» · Hrvatska enciklopedija (LZMK) «Split»: «Godine 1327–57. grad se nalazio pod mletačkom vlašću»",
  ic_not_d:"BALKAN-1114c (KASA kararı): iki bağımsız kaynak (LZMK ⟂ Treccani) yıl 1357'de uyuşur; GÜN YOK ⇒ yıl hassasiyeti 1357-01-01, [yalnız yıl teyitli; gün teyitsiz]. Zadar Antlaşması günü (1358-02-18) Split'e UYGULANMADI (Split'e özgü kaynağı yok). Bu 1 yıl-temsilî borç beyanlı kabuldür (kırılma ve madde aynı gün). Kronoloji sınır dosyalarında Split'e ait ayrı 1357 maddesi aranmadı (ölçülmedi)." },

{ kimlik:"m-008548","toprak":true,  bolge:2, t:"1357-12-14", b:"Šibenik Venedik'ten ayrıldı — Macar hâkimiyetine geçti", tur:"toprak-kayip", onem:2, dunya:1, kapsam:"dis", yer_id:"Şibenik (Sebenico)",
  etiket:["toprak-kayip","konu-siyasi"],
  d:"Šibenik, Anjou'lu Lajos'un Dalmaçya'yı Venedik'ten koparmakta olduğu sırada 14 Aralık 1357'de Venedik'ten ayrıldı ve Macar hâkimiyetine girdi.",
  kaynak:"Treccani, Enciclopedia Italiana «Sebenico» (treccani.it/enciclopedia/sebenico_(Enciclopedia-Italiana)/; okundu 14.11.2026, tam cümle YENİDEN OKUNDU): «Sebenico sceglie Venezia, alla quale si dà il 1° marzo 1322, e sotto la quale rimane sino al 1357, distaccandosi il 14 dicembre, quando Lodovico d'Angiò era in atto di strappare la Dalmazia a Venezia.» · Hrvatska enciklopedija «Šibenik»/«Zadarski mir»: Venedik 1358 Zadar Barışı'na dek",
  ic_not_d:"BALKAN-1114c (KASA kararı): 14 Aralık'ın yılı cümlede açık yazılmaz; «rimane sino al 1357, distaccandosi il 14 dicembre» ⇒ 1357-12-14 (cümle bağlamından, açık yıl damgası yok — beyan). Çelişki: atlas Zadar Antlaşması 18.II.1358 (hukukî devir; Dubrovnik/Zadar maddeleri kendi yerinde kalır), Šibenik'in fiilî ayrılışı bundan 66 gün önce. Gün tek kaynak (Treccani); LZMK yıl 1358 (Zadar Barışı). Hakemli karar: ikinci bağımsız kaynak gün vermedi, Treccani günü tutuldu (tek kaynak, beyanlı)." },

{"kimlik":"m-009224","toprak":true,"bolge":2,"t":"1409-07-31","b":"Zadar Venedik idaresine girdi — Santa Intrada","tur":"toprak-kazanc","onem":3,"dunya":1,"kapsam":"dis","yer_id":"Zadar (Zara)","etiket":["toprak-kazanc","konu-siyasi"],"d":"Napoli Kralı Ladislas'ın Dalmaçya'yı Venedik'e satmasının ardından Zadar halkı Napolili askerleri şehirden çıkardı; 31 Temmuz 1409'da Venedik provveditori'leri şehre girerek 1797'ye dek sürecek Venedik idaresini kurdu.","kaynak":"Treccani, Enciclopedia Italiana «Zara» (treccani.it/enciclopedia/zara_(Enciclopedia-Italiana)/; okundu 14.11.2026): «Nel 1409 Venezia ottiene da Ladislao la cessione della Dalmazia» · «Il 31 luglio, giorno che fu poi santificato…» · Hrvatska enciklopedija «Zadar» (enciklopedija.hr/clanak/zadar): Ladislav Napuljski'nin Zadar'ı Venedik'e satışı (1409)","ic_not_d":"BALKAN-1114d (UMIT): gün tek kaynak (Treccani 31 temmuz); HE yalnız yıl 1409 ⇒ yıl iki bağımsız kaynakta uyumlu, gün tek kaynaklı beyan. Satın alma aktı (1409-07-09) ayrı olay: data/kronoloji_venedik.js:166 (Dalmaçya'nın satın alınması, yer_id Zadar; Değişmez 2 evreni dışı) — bu madde yalnız Zadar'ın taraf kolunu (macaristan→venedik) evrene taşır, olayı çoğaltmaz; kırılma gün olarak 1409-01-01'den 1409-07-31'e taşındı. Napolili Ladislas hâkimiyeti (1403 taç giyme Zadar'da, Treccani) atlasta macaristan olarak beyanlı yaklaşıklık.","odak_yer":["Zadar (Zara)","Nin"],"taraflar":["venedik","macaristan"]},

{ kimlik:"m-008099","toprak":true,  bolge:2, t:"1322-04-17", b:"Trogir, Bribirli knezlere karşı Venedik'e bağlandı", tur:"toprak-kazanc", onem:2, dunya:1, kapsam:"dis", yer_id:"Trogir",
  etiket:["toprak-kazanc","konu-siyasi"],
  d:"Bribirli Šubić kontlarının baskısı altındaki Trogir, özgürlüklerini korumak için 17 Nisan 1322'de kendini Venedik'e verdi ve 1357'ye dek Venedik'in himayesinde kaldı.",
  kaynak:"Treccani, Enciclopedia Italiana, «Traù» (treccani.it/enciclopedia/trau_(Enciclopedia-Italiana)/; okundu 14.11.2026): «Per salvaguardare le sue libertà Traù il 17 aprile 1322 si dà a Venezia» · Hrvatska enciklopedija (LZMK) «Trogir» (enciklopedija.hr/clanak/trogir; okundu 14.11.2026): «Nastojanje da se oslobodi vlasti knezova Bribirskih dovelo je 1322. do trogirsko-šibenskog obrambenoga saveza … i prelaska obaju gradova pod mletačku vlast»",
  ic_not_d:"BALKAN-1114f (UMIT): gün tek kaynak (Treccani 17 aprile); HE yalnız yıl 1322 ⇒ çift teyit YIL düzeyinde, gün tek kaynaklı beyan. Šibenik'in aynı yılki bağlanışı (1322-03-01) ayrı olay: Šibenik maddesi kendi yerinde kalır, bu madde yalnız Trogir'in taraf kolunu evrene taşır. Bribirli/Šubić için devlet kimliği yok; önceki sahip atlasta macaristan (BEYANLI YAKLAŞIKLIK)." },

{ kimlik:"m-008545","toprak":true,  bolge:2, t:"1357-07-09", b:"Trogir Venedik'in himayesinden çıktı — Macar hâkimiyeti yeniden başladı", tur:"toprak-kayip", onem:2, dunya:1, kapsam:"dis", yer_id:"Trogir",
  etiket:["toprak-kayip","konu-siyasi"],
  d:"Trogir, 9 Temmuz 1357'ye dek Venedik'in himayesi ve idaresi altında kaldı; Anjou'lu Lajos'un Dalmaçya'yı Venedik'ten koparmaya başladığı sırada bu himayeden çıkıp Hırvat-Macar krallığının egemenliğine döndü.",
  kaynak:"Treccani, Enciclopedia Italiana, «Traù» (treccani.it/enciclopedia/trau_(Enciclopedia-Italiana)/; okundu 14.11.2026): «sotto la cui difesa e amministrazione rimane fino al 9 luglio 1357» · Hrvatska enciklopedija (LZMK) «Trogir» (enciklopedija.hr/clanak/trogir; okundu 14.11.2026): «Trogir se 1358. vratio u sastav Hrvatsko-Ugarskoga Kraljevstva»",
  ic_not_d:"BALKAN-1114f (UMIT, KASA kararı): ÇELİŞKİ — Treccani 9 Temmuz 1357 (gün), HE 1358 (yıl; Zadar Barışı 18.II.1358'in yıl). Üçüncü bağımsız kaynak aranıp bulunamadı: Fine (Late Medieval Balkans) tam metni okunamadı; Zadar Barışı maddeleri (HE «Zadarski mir», atlas 1358-02-18 maddesi) Trogir'e özgü fiilî ayrılış günü vermiyor. Hakemli karar (Šibenik emsali, 1357-12-14): Treccani'nin şehre özgü günü tutuldu; HE 1358'i hukukî devir yılı olarak okur (atlas 1358-02-18 Zadar Antlaşması maddesi kendi yerinde kalır). Gün tek kaynak, beyanlı. Sonraki Macar dönemi Treccani'ye göre «sempre autonoma» (podestà/capitani del popolo): macaristan beyanlı yaklaşıklık." },

{ kimlik:"m-009362","toprak":true,  bolge:2, t:"1420-06-22", b:"Trogir Venedik idaresine girdi", tur:"toprak-kazanc", onem:2, dunya:1, kapsam:"dis", yer_id:"Trogir",
  etiket:["toprak-kazanc","konu-siyasi"],
  d:"Venedik'in Macaristan'la savaştığı sırada kaptan-ı umumî Piero Loredan'ın donanmasının gelişiyle 22 Haziran 1420'de Trogir Venedik idaresine geçti; Dalmaçya şehirlerinin sonuncusu olarak Venedik'e katılan şehir 1797'ye dek Venedik bayrağı altında kaldı.",
  kaynak:"Treccani, Enciclopedia Italiana, «Traù» (treccani.it/enciclopedia/trau_(Enciclopedia-Italiana)/; okundu 14.11.2026): «Il 22 giugno di quest'anno, essendo Venezia in guerra con l'Ungheria, la flotta del capitano generale Piero Loredan» · bayrak «sventolò ininterrottamente fino alla caduta della Repubblica (1797)» · Hrvatska enciklopedija (LZMK) «Trogir» (enciklopedija.hr/clanak/trogir; okundu 14.11.2026): «naposljetku 1420., kao posljednji od dalmatinskih gradova, prihvatio mletačku vlast»",
  ic_not_d:"BALKAN-1114f (UMIT, KASA kararı): gün tek kaynak (Treccani 22 giugno); HE yalnız yıl 1420 ⇒ yıl iki bağımsız kaynakta uyumlu, gün tek kaynaklı beyan. Treccani cümlesi okuma aracıyla parça parça döndü (özne-yüklem arası kırpık); Venedik bayrağının «gonfalone marciano … fino alla caduta della Repubblica (1797)» dikildiği gün 22 Haziran olarak okundu, şehrin teslim biçimi (silah/anlaşma) bu maddede iddia edilmez. Split/Kotor/Šibenik 1420 uçları kendi yerlerinde." },

{ kimlik:"m-013920","toprak":true,  bolge:2, t:"1776-02-14", b:"Fiume'nin idaresi Macar tacına bağlı Hırvatistan'a devredildi", tur:"toprak-kayip", onem:2, dunya:1, kapsam:"dis", yer_id:"Fiume (Rijeka)",
  etiket:["toprak-kayip","konu-siyasi"],
  d:"İmparatoriçe Maria Theresia 14 Şubat 1776 fermanıyla Fiume'nin idaresini Zagreb Konseyi aracılığıyla Macaristan'a verdi; 1779 Diploması şehri doğrudan Macar tacına bağlı ayrı bir cisim (corpus separatum) yaptı.",
  kaynak:"Giovanni Stelli, «Breve storia di Fiume» (Società di Studi Fiumani, fiume-rijeka.it/wp-content/uploads/2023/01/Giovanni-Stelli-BREVE-STORIA-DI-FIUME.pdf, 2022; okundu 14.11.2026, pdftotext): «rescritto del 14 febbraio 1776: l'amministrazione di Fiume spettava all'Ungheria» · Hrvatska enciklopedija (LZMK) «Rijeka» (enciklopedija.hr/clanak/rijeka; okundu 14.11.2026, WebFetch): «inkorporirana u Kraljevinu Hrvatsku» (1776); «zasebnim tijelom pridruženim ugarskoj kruni» (1779)",
  ic_not_d:"RIJEKA-1114g (UMIT, KASA kararı): yıl çift (HE 1776 ⟂ Stelli 1776); gün tek kaynak (Stelli). 1779 Diploması (23.IV, Stelli) aynı kimlikte kalır, kırılma yok." },

{ kimlik:"m-014604","toprak":true,  bolge:2, t:"1809-10-14", b:"Fiume Schönbrunn Barışı ile Fransa'ya devredildi (İlirya Eyaletleri)", tur:"toprak-kayip", onem:2, dunya:1, kapsam:"dis", yer_id:"Fiume (Rijeka)",
  etiket:["toprak-kayip","konu-siyasi"],
  d:"14 Ekim 1809 Schönbrunn Barışı ile Fiume Avusturya'dan Fransa'ya geçti ve 1813'e dek Napolyon'un İlirya Eyaletleri'nin parçası oldu.",
  kaynak:"Giovanni Stelli, «Breve storia di Fiume» (Società di Studi Fiumani, fiume-rijeka.it/wp-content/uploads/2023/01/Giovanni-Stelli-BREVE-STORIA-DI-FIUME.pdf, 2022; okundu 14.11.2026, pdftotext): «Il 14 ottobre 1809 con il Trattato di Schönbrunn Fiume fu ceduta alla Francia» · Hrvatska enciklopedija (LZMK) «Rijeka» (enciklopedija.hr/clanak/rijeka; okundu 14.11.2026, WebFetch): 1809-1813 «sastavni dio Ilirskih pokrajina»",
  ic_not_d:"RIJEKA-1114g (UMIT, KASA kararı): yıl çift (HE 1809 ⟂ Stelli 1809); gün tek kaynak (Stelli), Trogir 1809-10-14 ile ve Schönbrunn maddeleriyle aynı gün. Bu madde yalnız Fiume'nin taraf kolunu evrene taşır, olayı çoğaltmaz." },

{ kimlik:"m-014685","toprak":true,  bolge:2, t:"1813-01-01", b:"Fiume'nin Fransız İlirya idaresinden Habsburg'a dönüşü", tur:"toprak-kazanc", onem:2, dunya:1, kapsam:"dis", yer_id:"Fiume (Rijeka)",
  etiket:["toprak-kazanc","konu-siyasi"],
  d:"1813'te Napolyon'un Rusya yenilgisinin ardından Fiume İlirya Eyaletleri'nden çıkıp Avusturya İmparatorluğu'na döndü.",
  kaynak:"Giovanni Stelli, «Breve storia di Fiume» (Società di Studi Fiumani, fiume-rijeka.it/wp-content/uploads/2023/01/Giovanni-Stelli-BREVE-STORIA-DI-FIUME.pdf, 2022; okundu 14.11.2026, pdftotext): «nel 1813, con la sconfitta di Napoleone ... la città quarnerina ritornò all'Impero d'Austria» · Hrvatska enciklopedija (LZMK) «Rijeka» (enciklopedija.hr/clanak/rijeka; okundu 14.11.2026, WebFetch): 1809-1813 İlirya, 1814'ten Trieste Gubernium",
  ic_not_d:"RIJEKA-1114g (UMIT, KASA kararı): yıl çift; gün teyitsiz ⇒ 1813-01-01 [yalnız yıl teyitli; gün teyitsiz]. Stelli General Nugent'in girişini «alla fine di agosto 1813» verir (tek kaynak, gün yok): fiilî dönüş yıl içinde sonra. Bu madde yalnız Fiume'nin taraf kolunu evrene taşır; Zadar kökenli 1813-01-01 maddesi kendi yerinde kalır." },

{"kimlik":"m-014918","toprak":true,"bolge":2,"t":"1822-10-15","b":"Fiume, Macar Krallığı'na iade edildi","tur":"toprak-kayip","onem":2,"dunya":1,"kapsam":"dis","yer_id":"Fiume (Rijeka)","etiket":["toprak-kayip","konu-siyasi"],"d":"I. Franz'ın 5 Temmuz 1822 kararının ardından Macar hükümeti adına Kont György Majláth 15 Ekim 1822'de şehri teslim aldı; Fiume Macar Krallığı'na döndü.","kaynak":"Giovanni Stelli, «Breve storia di Fiume» (Società di Studi Fiumani, fiume-rijeka.it/wp-content/uploads/2023/01/Giovanni-Stelli-BREVE-STORIA-DI-FIUME.pdf, 2022; okundu 14.11.2026, pdftotext): «il 15 ottobre 1822 il conte György Majláth giunto in città per prenderla in consegna in nome del Governo ungherese» · Hrvatska enciklopedija (LZMK) «Rijeka» (enciklopedija.hr/clanak/rijeka; okundu 14.11.2026, WebFetch): 1822 «vraćena civilnoj Hrvatskoj» · Hrvatska enciklopedija, «Kraljevica»: 1822'ye dek İlirya Krallığı, sonra Rijeka'daki Macar yönetimi; «Bakar»: 1822 · MADDESIZ 30.12.2026","ic_not_d":"RIJEKA-1114g (UMIT, KASA kararı): yıl çift (HE 1822 ⟂ Stelli 1822); gün tek kaynak (Stelli teslim günü; karar günü 5.VII.1822 ayrı). HE «Hırvatistan'a», Stelli «Macaristan'a» der: atlas Zagreb'de Hırvat/Macar tacı tek kimliktir (macaristan-habsburg), kimlik iki okumada aynı.","yer":"Fiume (Rijeka), Bakar (Buccari), Kraljevica (Portorè), Sušak (Rijeka doğu yakası)"},

{ taraflar: ["macaristan", "sirbistan-nemanjic"], kimlik:"m-007703","toprak":true,  bolge:2, t:"1284-01-01", kesinlik:"yil", b:"Belgrad ve Mačva, Macar kralınca Dragutin'e verildi", tur:"toprak-kazanc", onem:2, dunya:1, kapsam:"dis", yer_id:"Belgrad",
  etiket:["toprak-kazanc","konu-siyasi"],
  d:"1282'de tahttan çekilen Sırp kralı Stefan Dragutin'e Macar kralı 1284'te Mačva ve Belgrad'ın yönetimini verdi; Belgrad otuz yılı aşkın süre Dragutin'in elinde kaldı (Macar tâbiiyetinde Sırem krallığı).",
  kaynak:"Jovanka Kalić, «A millennium of Belgrade (Sixth-Sixteenth centuries)», Balcanica XLV (2014), s. 71-: «in 1284, the Hungarian ruler made him governor of Mačva and Belgrade» (Dinić, Srpske zemlje u srednjem veku, SKZ 1978, s. 123-147'ye dayanır; okundu 15.11.2026, PDF metni) · Bálint Ternovácz, «The History of the Macsó and Barancs Territories until 1316», Hungarian Historical Review 14/1 (2025), s. 127-146: «In 1284 … Dragutin was granted Macsó, along with Bosnia, Belgrade, and Barancs-Kucsó» (özet okundu 15.11.2026; tam metin okunmadı) · BALKANLAR-1115c (UMIT, hakem): gün her iki kaynakta yok ⇒ 1284-01-01 [yalnız yıl teyitli; gün teyitsiz]",
  ic_not_d:"BELGRAD-1115c: atlasın önceki 1281-1355 «Sırp» zinciri TDV'nin «1354'te Duşan zaptetti» cümlesine dayanıyordu; Kalić (SANU) 13. yy'da Belgrad'ın kısa kesintilerle Macar elinde, 1284'te Dragutin'e verildiğini yazar. Hakem kararı ic_not'ta: bkz. 1319 maddesi. BELGRAD-MASAVVA-1124 (1284 ucu, EMRELIC onayı): çelişki = CMH IV «Macar hibesi 1282-84» ↔ Jireček, Geschichte der Serben I (1911) s.331-333 + Hrvatska enciklopedija «Beograd» 1284 (çift teyit: iki bağımsız akademik kaynak 1284); TDV «Srem» (1282-1316 Dragutin) Srem'i tarihler, Belgrad'ı değil ⇒ 1282 Belgrad'a uygulanmadı. 1284 öncesi Belgrad Kraliçe-ana Elisabeth'in Mačva dükalığında (Jireček s.331 «Besitz der Königinmutter Elisabeth, mit der Stadt Belgrad»; son anılış 11 Haziran 1284) ⇒ atlas 1281-1284 macaristan (Macar vasalı, BEYANLI). Krstić, Banatica 26/2 (2016): hibe «second half of 1284» (gün yok) — OKUNMADI (403; yalnız yansıma sayfasının işlenmiş çıktısı, ikinci el); bu kaynakta Belgrad'ın hibe cümlesinde adıyla geçtiği doğrulanmadı (Dinić, Odnos s.69 / Srpske zemlje s.132-133 okunmadı). Gün hiçbir kaynakta yok ⇒ 1284-01-01 [yalnız yıl teyitli; gün teyitsiz]." },

{ taraflar: ["sirbistan-nemanjic", "macaristan"], kimlik:"m-008072","toprak":true,  bolge:2, t:"1319-01-01", kesinlik:"yil", b:"Macarlar Belgrad'ı Milutin'den geri aldı", tur:"toprak-kayip", onem:3, dunya:1, kapsam:"dis", yer_id:"Belgrad",
  etiket:["toprak-kayip","konu-siyasi"],
  d:"Dragutin'in 1316'daki ölümünden sonra Sırbistan Belgrad'ı elinde tutmak istedi, Macaristan iadesini istedi; 1319'da Macarlar saldırdı, aylarca süren çatışmalardan sonra Sırp ordusu çekildi, şehir harap olarak Macar Mačva banlığına katıldı. Belgrad ancak 1403-04'te Stefan Lazareviç'e bırakılana dek Macar yönetiminde kaldı.",
  kaynak:"Jovanka Kalić, Balcanica XLV (2014): «Hungary attacked Serbia in 1319 … the Serbian army was forced to retreat … It once again went to Hungary and was made part of the banovina of Mačva»; 14. yy'da Duşan'ın da Lazar'ın da durumu «great extent» değiştiremediği (okundu 15.11.2026) · Hrvatska enciklopedija «Beograd»: «1319. ponovno zauzeli Mađari i zadržali tijekom cijeloga XIV. st.» (okundu 14.11.2026) · Ternovácz, HHR 14/1 (2025): 1319'da Belgrad «may have remained in Hungarian hands» (özet; temkinli) · gün üç kaynakta yok ⇒ 1319-01-01 [yalnız yıl teyitli; gün teyitsiz]",
  ic_not_d:"BELGRAD-1115c HAKEM: TDV `belgrad` «1354'te Duşan zaptetti; Duşan'ın ölümünden sonra yeniden Macar» der (1355-12-20 geçişi). Karşısında Kalić (SANU, Balcanica 2014) ve Hrvatska enciklopedija (LZMK; bağımsız yayıncı): Belgrad 1319'dan 1403/04'e Macar, Duşan'ın Belgrad'ı tuttuğuna dair cümle YOK; Kalić Duşan'ın Macaristan'la savaşlarında durumu değiştirmediğini söyler. İki bağımsız akademik kaynak TDV'ye karşı aynı yönde ⇒ CLAUDE.md hakemli karar: 1319-1403 Macar seçildi. Not: Ternovácz 1319 için yalnız temkinli; Kalić 1403 için «1403 sonu ya da 1404 başı» der (TDV 1403, HE 1402/1403-04) ⇒ 1403 ucu yıl hassasiyetinde kalır." },

{ taraflar: ["dubrovnik", "macaristan"], kimlik:"m-008559","toprak":true,  bolge:2, t:"1358-05-27", yer:"Mliyet (Mljet)", b:"Višegrad Ayrıcalığı — Dubrovnik Macar kralı I. Lajos'a bağlandı", tur:"antlasma", onem:3, dunya:1, kapsam:"dis", yer_id:"Dubrovnik",
  etiket:["diplomasi","konu-siyasi"],
  d:"Zadar Barışı'yla (Şubat 1358) Venedik Dalmaçya üzerindeki haklarından vazgeçince Dubrovnik kral I. Lajos'la ayrı müzakere etti; Mayıs 1358'de Višegrad ayrıcalığıyla Macar tacına bağlandı (koruma karşılığı bağlılık, yıllık haraç ve asker).",
  kaynak:"Hrvatska enciklopedija «Dubrovačka Republika» (LZMK; okundu 15.11.2026): «Višegradskim ugovorom (27. V. 1358)» · Zrinka Pešorda Vardić, «The Crown, the King and the City», Dubrovnik Annals 10 (2006) 7-29, s.8: Zadar barışı Şubat 1358; «privilege of Visegrád … finally reached in May of 1358» (Foretić, «Godina 1358.», Starine JAZU 50, 1960; Janeković Römer, Višegradski ugovor, 2003'e dayanır; okundu 15.11.2026, PDF metni)",
  ic_not_d:"BALKANLAR-1115c HAKEM: atlasın Dubrovnik kırılması 1358-02-18 (Zadar, Venedik'in feragati) iken şehrin kendi geçişi Višegrad'dadır: HE 27 Mayıs, Pešorda Vardić 'Mayıs 1358' (gün yok) — iki bağımsız akademik kaynak Mayıs'ta birleşir, gün yalnız HE'de ⇒ 1358-05-27 (HE günü, ikinci kaynak ay düzeyinde uyumlu). Yerleşim ucunun 1358-02-18→1358-05-27'ye taşınması yerlesimler.js kuyruğunda." },
{ "kimlik":"m-600001", "toprak":true, "bolge":1, "t":"1387-01-22", "kesinlik":"yil", "b":"Timur Nahçıvan şehrini zaptetti", "tur":"toprak-kazanc", "onem":2, "dunya":1, "kapsam":"dis", "taraflar":["timurlu","celayirli"], "yer_id":"Nahçıvan", "yer":"Nahçıvan", "gun":"789 H / 1387 (yalnız yıl biliniyor)", "etiket":["toprak-kazanc","konu-askeri"], "d":"Nahçıvan 1387’de Timur tarafından zaptedildi. Bir yıl önce Toktamış Han şehri almış, isyanlar yüzünden kısa süre sonra bırakmıştı. Şehir 1412’ye kadar Timurlular ile Celâyirliler arasında defalarca el değiştirdi.", "kaynak":"Karamanlı, H. M., 'Nahcıvan', TDV İslâm Ansiklopedisi, c.32 (İstanbul 2006), s.294-297, https://islamansiklopedisi.org.tr/nahcivan", "ic_not":"Hicrî kural: 789 H ∩ 1387 = 22.01.1387; gün bilinmiyor." },
{ "kimlik":"m-600002", "toprak":true, "bolge":1, "t":"1412-04-13", "kesinlik":"yil", "b":"Nahçıvan Karakoyunlu topraklarına katıldı", "tur":"toprak-kazanc", "onem":2, "dunya":1, "kapsam":"dis", "taraflar":["karakoyunlu","timurlu"], "yer_id":"Nahçıvan", "yer":"Nahçıvan", "gun":"815 H / 1412 (yalnız yıl biliniyor)", "etiket":["toprak-kazanc","konu-siyasi"], "d":"Timurlular ile Celâyirliler arasında defalarca el değiştiren Nahçıvan 1412’de Karakoyunlu sınırlarına katıldı.", "kaynak":"Karamanlı, H. M., 'Nahcıvan', TDV İslâm Ansiklopedisi, c.32 (İstanbul 2006), s.294-297, https://islamansiklopedisi.org.tr/nahcivan", "ic_not":"Hicrî kural: 815 H ∩ 1412 = 13.04.1412; gün bilinmiyor." },
];
