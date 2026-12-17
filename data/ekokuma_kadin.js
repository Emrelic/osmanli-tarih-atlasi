// ============================================================================
// EK OKUMA — "kimdir" (6 kişi) + "tartisma" (1 dönem/terim kartı)
// ============================================================================
// KITA 27 · 13 Eylül 2026 · paket 0046 H-0008 · şartname:
// oturumlar/KITA-27-KADIN-SULTANLAR-0046.md
// Taslak aşaması ve tam gerekçe: denetim/TASLAK-EKOKUMA-KADIN-KITA27-0913.js
//
// ── DURUM — KOORDİNATÖR KARARI (1.MURAT, M-3719) ────────────────────────────
// ① Mükerrer olasılığı soruldu (`data/merak.js:148-161` id:kadinlar-saltanati
//    ile aynı konu) — HÜKÜM: (a) İKİSİ AYRI KALSIN. merak kartı "gerçek bir
//    yönetim biçimi miydi" sorusunu tartışır; bu dosyadaki "tartisma" kartı
//    yalnız TERİMİN TARİHİNİ (Ahmed Refik 1916 → Peirce 1993 itirazı) anlatır
//    ve merak kartının üç görüşünü TEKRAR ETMEZ — `bag` alanında çapraz atıf var.
// ② Yükleyici indi ve commit'lendi: `js/app.js` `_EKOKUMA_DOSYA_ADLARI`
//    dizisinde "ekokuma_kadin" zaten vardı (KITA 12'nin genel havuz mimarisi,
//    M-3693 sonrası). KENDİM DOĞRULADIM (js/app.js:6572-6576 `_ekHavuz()` +
//    :6650,:6652 "tartisma"/"kimdir" `kaynak: function(){return _ekHavuz();}`)
//    — `window.EKOKUMA_KADIN` regex `^EKOKUMA(_[A-Z0-9]+)?$` ile OTOMATİK
//    toplanıyor, ayrıca bir soru sormaya gerek kalmadı.
//
// ── TÜR KARARI (şartname madde ①) ───────────────────────────────────────────
// 6 kişi kartı → "kimdir" (mevcut, buton kurulu, bu partiyle ilk içerik).
// "Kadınlar Saltanatı" terim/tarihyazımı kartı → "tartisma".
//
// ── ALAN SEÇİMİ — `ekKartHtml`in "SON ÇARE DALI"na göre KASITLI DAR ────────
// "kimdir"/"tartisma" özel bir render dalı taşımıyor (js/app.js ~6696-6714),
// yalnız şu alanları tanıyor: başlık (`ad`), gövde (`ozet,metin,kisa,not,
// bag,aciklama` sırayla, yalnız string), altbilgi (`kaynak`). Bu yüzden
// "yasadigi_donem"/"siyasi_rol" gibi ayrı yapısal alanlar İCAT EDİLMEDİ
// (D099) — bütün biyografi tek `metin` alanında akan bir anlatı.
//
// ── OLAY BAĞLANTISI — her `olay:` tarihi data/olaylar_ek*.js'de BİREBİR var
// olan bir `t:` değeri; node ile programatik doğrulandı (16/16), uydurulmadı.
//
// ── KAYNAK — TDV gövdeleri WebFetch ile okunarak (CLAUDE.md §4), KENDİ
// CÜMLELERİMLE özetlendi, TDV metni KOPYALANMADI (ORTAK-0045 §④ telif kırmızı
// çizgisi). Tartışma kartı için ayrıca: Leslie P. Peirce, "The Imperial
// Harem: Women and Sovereignty in the Ottoman Empire", Oxford University
// Press, 1993 (🟢 KABUL — üniversite yayını) ve Ahmed Refik Altınay'ın 1916
// tarihli "Kadınlar Saltanatı" adlı eserinin terimin KAYNAĞI olduğu
// bibliyografik atfı (yayın yılı/yazarı birden çok kitapçı kaydıyla çapraz
// doğrulandı; popüler tarih siteleri İÇERİK kaynağı olarak KULLANILMADI).
//
// ── BULUNAMADI / ÖLÇÜLEMEDİ — açıkça ────────────────────────────────────────
// 🔴 KENDİ HATAM, KENDİM DÜZELTTİM — D064 vakası. İlk taramamda ASCII
//    "Nurban" aradım, sıfır sonuç aldım ve "Nurbanu'nun maddesi yok" diye
//    YANLIŞ yazmıştım. Gerçek yazımı "Nurbânû" (â/û) — `olaylar_ek7.js:55`
//    `t:"1583-12-07"` (ölümü) VAR, kart düzeltildi.
// ⚪ Peirce'in kitabının TAM METNİ OKUNMADI (erişim yok) — çok kaynaklı
//    akademik özetlerin YAKINSADIĞI bir konsensüs aktarıldı (D107 "okumadım").
// ============================================================================

// 13 Eylül 2026 · EKOKUMA-DAGITIM-0913: bağ alanları (olay/baglanti/t) içerik okunarak yeniden dağıtıldı —
// gerekçe ve çakışma listesi denetim/EKOKUMA-DAGITIM-0913.md. Kart METİNLERİNE dokunulmadı.
window.EKOKUMA_KADIN = [

{ id:"kimdir-hurrem-sultan", tur:"kimdir",
  ad:"Hürrem Sultan",
  kisa:"Bir cariyeden nikâhlı Haseki Sultan'a: Kanûnî'nin resmen nikâhlandığı ilk ve tek eşi, oğlunun tahtı için sarayın en güçlü kadını oldu.",
  metin:"Kanûnî Sultan Süleyman'ın cariyesiyken 1533-34 dolayında onunla resmen nikâhlanarak önceki hiçbir padişahta görülmemiş bir kırılma yarattı ve fiilen \"Haseki Sultan\" kurumunu başlattı. Oğlu Şehzade Selim'in (sonradan II. Selim) tahta geçmesi için sarayda uzun soluklu bir siyaset yürüttü: Sadrazam İbrahim Paşa'nın 1536'daki düşüşünde ve rakip veliaht Şehzade Mustafa'nın 1553'teki idamında etkili olduğu TDV'de aktarılır — bu son iddianın tam boyutu tarihçiler arasında tartışmalıdır. Kızı Mihrimah'ı damat Rüstem Paşa ile evlendirerek (1539) sarayda geniş bir ittifak kurdu; Rüstem'in 1555'te ikinci kez sadrazamlığa dönüşünde de bu ittifakın payı vardı. İstanbul'daki Haseki Külliyesi'nin yanı sıra Mekke, Medine ve Kudüs'te vakıflar kurarak hayır faaliyetleriyle de tanınır. 15 Nisan 1558'de öldü, Süleymaniye Külliyesi'nde gömülüdür.",
  not:"Şehzade Mustafa'nın idamındaki payının büyüklüğü tartışmalı; evlilik/vakıf/ölüm tarihleri kesindir.",
  kesinlik:"tartismali",
  olay:["1534-01-01|Hürrem","1536-03-15","1553-10-05|Mustafa","1555-09-29","1558-04-15"],
  kaynak:"TDV: hurrem-sultan",
  ic_not:"ÇİFT TEYİT (LAB 16.12.2026, yalnız ölüm günü: 15 Nisan 1558): TDV hurrem-sultan + Edebiyat Kuramları ve Eleştiri, Özel Sayı, Ekim 2024, 296-316. Nikâh (1533-34) yalnız yıl düzeyinde; 1536/1553/1555 olay günleri okunmadı. TDV ayağı kartın kendi gövde-okundu kaydıdır (16.12 TDV WebFetch 403 verdi, yeniden açılamadı)." },

{ id:"kimdir-nurbanu-sultan", ic_not:"ÇİFT TEYİT (LAB 16.12.2026, günler: III. Murad cülusu 22 Aralık 1574, ölüm 7 Aralık 1583): TDV nurbanu-sultan + B. Arbel, \"Nur Banu: Venedikli Bir Sultan? (1530-1583)\", Belleten 73/266 (2009), 201-220. Kimlik/doğum iddiası ayrıca teyit edilmedi.", tur:"kimdir",
  ad:"Nurbânû Sultan",
  kisa:"1574'te ilk resmî \"Vâlide Sultan\": kurumu fiilen başlatan kadın.",
  metin:"II. Selim'in hasekisi ve III. Murad'ın annesiydi. Oğlunun 1574'te tahta çıkmasıyla \"Vâlide Sultan\" unvanını resmen taşıyan ilk kişi oldu ve devlet işlerinde, atamalarda etkili oldu. TDV'ye göre Venedik ile sürdürdüğü yakın diplomatik temas, dönemin Osmanlı-Venedik gerginliklerinin yumuşamasına katkı sağladı; Fransa Kraliçesi Catherine de Medici ile de mektuplaştığı, ticaret ilişkilerinin gelişmesinde rol oynadığı aktarılır. Üsküdar'daki Atik Vâlide Külliyesi'ni (cami, medrese, imaret, kütüphane) yaptırdı — külliyedeki kütüphane, bir kadın banisi tarafından kurulan ilk kütüphane olarak anılır. 7 Aralık 1583'te öldü, cenazesine oğlu III. Murad bizzat katıldı.",
  kesinlik:"kesin",
  olay:["1574-12-22","1583-12-07"],
  kaynak:"TDV: nurbanu-sultan · valide-sultan" },

{ id:"kimdir-safiye-sultan", tur:"kimdir",
  ad:"Safiye Sultan",
  kisa:"İngiltere Kraliçesi I. Elizabeth'le doğrudan mektuplaşan tek Osmanlı vâlide sultanı.",
  metin:"III. Murad'ın hasekisi, III. Mehmed'in annesiydi. 1595'te oğlunun cülûsuyla vâlide sultan oldu; TDV'nin ifadesiyle sadrazamdan şeyhülislâma kadar birçok atamada söz sahibi oldu. Kraliçe I. Elizabeth ile doğrudan mektuplaşan ve hediye teâtisinde bulunan (1593'te mücevherli bir portre karşılığında işlemeli kumaşlar gönderdiği) tek Osmanlı vâlide sultanıdır — bu yazışma dönemin İngiliz-Osmanlı ticaret diplomasisinin bir parçasıydı. 1598'de Eminönü'nde Yeni Cami'nin inşasını başlattı, ama 1603'te oğlunun ölümüyle saraydan uzaklaştırılınca inşaat yarım kaldı; yapı ancak altmış yılı aşkın süre sonra, 1665'te başka bir vâlide sultan olan Turhan Hatice tarafından tamamlanacaktı. Ocak 1619'da öldü.",
  kesinlik:"kesin",
  olay:["1595-01-17","1595-02-01","1598-04-09","1603-12-20|Yeni Cami","1603-12-20","1665-10-30"],
  kaynak:"TDV: safiye-sultan" , "ic_not": "16.12 TEYİT2 [celiski]: Safiye'nin Elizabeth I ile bizzat yazıştığı uyumlu. Sayfa Yeni Cami'nin Nurbanu tarafından 1577'de başlatıldığını yazar; kart (TDV) Safiye'nin 1598'de başlattığını söylüyor. Turhan'ın tamamlaması uyumlu ama 1665 günü yok (1662 emri anılır). Cami başlatıcısı için hakem gerekir. [k1: Encyclopedia.com, 'Reign of Women (1520-1683)' (Women in World History), https://www.encyclopedia.com/women/encyclopedias-almanacs-transcripts-and-maps/reign-women-1520-1683]"},

{ id:"kimdir-kosem-sultan", tur:"kimdir",
  ad:"Kösem Sultan",
  kisa:"İki oğlu ve bir torununun saltanatında devleti fiilen yöneten, sonunda haremde boğdurularak öldürülen tek vâlide sultan.",
  metin:"I. Ahmed'in hasekisi; IV. Murad ve Sultan İbrahim'in annesi, IV. Mehmed'in büyükannesiydi. IV. Murad on bir-on iki yaşında tahta çıktığında (1623) devlet işlerini fiilen yürüttü. İbrahim'in akıl sağlığı sorunları nedeniyle onun döneminde de (1640-48) etkisini sürdürdü. IV. Mehmed'in 1648'de yedi yaşında cülûsundan sonra \"Büyük Vâlide\" sıfatıyla nâiplik yaptı, ama bu kez genç padişahın öz annesi Turhan Hatice Sultan ile bir güç mücadelesine girdi. Bu çekişme 2 Eylül 1651'de, Turhan tarafını tutan bir grup ağanın Kösem'i harem içinde öldürmesiyle sonuçlandı — Osmanlı tarihinde bir vâlide sultanın bu şekilde öldürülmesinin tek örneğidir.",
  kesinlik:"kesin",
  olay:["1623-09-10","1640-02-09","1648-08-08","1651-09-02"],
  kaynak:"TDV: kosem-sultan",
  ic_not:"ÇİFT TEYİT (LAB 16.12.2026, yalnız ölüm günü: 2 Eylül 1651): TDV kosem-sultan + Cihannüma Tarih ve Coğrafya Araştırmaları Dergisi I/2 (2015), 131-143. Murad IV cülusu (1623) ve 1640/1648 olayları okunmadı. TDV ayağı kartın kendi gövde-okundu kaydıdır (16.12 TDV WebFetch 403 verdi, yeniden açılamadı)." },

{ id:"kimdir-turhan-hatice-sultan", tur:"kimdir",
  ad:"Turhan Hatice Sultan",
  kisa:"Rakibi Kösem'i saf dışı bırakıp devleti Köprülü Mehmed Paşa'ya emanet ederek yaklaşık yarım asır sürecek bir dönemi açan vâlide sultan.",
  metin:"IV. Mehmed'in annesiydi. Oğlunun 1648'de yedi yaşında tahta çıkmasıyla vâlide sultan oldu, ama ilk üç yıl kayınvalidesi Kösem Sultan'ın gölgesinde kaldı. 1651'de kendisine bağlı bir grup ağanın Kösem'i öldürmesiyle tek başına iktidara geldi. 1656'da, danışmanı Kasım Ağa'nın önerisi üzerine, dört şart öne süren yaşlı bir taşra paşası olan Köprülü Mehmed Paşa'yı sadrazamlığa getirerek devletin idaresini ona bıraktı; bu atama yaklaşık yarım asır sürecek Köprülüler dönemini başlattı. Annesi Safiye Sultan'ın yarım bıraktığı Yeni Cami'yi 1665'te tamamlattı. 5 Temmuz 1683'te Edirne'de öldü, İstanbul'daki Yeni Cami Külliyesi'nde gömülüdür.",
  kesinlik:"kesin",
  olay:["1648-08-08","1648-08-18","1651-09-02","1656-09-14","1665-10-30"],
  kaynak:"TDV: turhan-sultan" , "ic_not": "16.12 TEYİT2 [tek]: Kösem'in 1651'de Turhan'ın emriyle boğulması ve Turhan'ın Yeni Cami'yi tamamlatma kararı uyumlu. Köprülü Mehmed Paşa'nın 1656'da sadrazam yapılması, 1648 cülûs ve 1683 ölüm sayfada yok; teyitsiz. [k1: Encyclopedia.com, 'Reign of Women (1520-1683)', https://www.encyclopedia.com/women/encyclopedias-almanacs-transcripts-and-maps/reign-women-1520-1683]"},

{ id:"kimdir-mihrimah-sultan", tur:"kimdir",
  ad:"Mihrimah Sultan",
  kisa:"Kanûnî'nin hayatta kalan tek kızı; babasının yaşlılık döneminde devlet işlerinde danıştığı kadın.",
  metin:"Kanûnî Sultan Süleyman ile Hürrem Sultan'ın kızıydı ve padişahın hayatta kalan tek kızıydı. 1539'da Rüstem Paşa ile evlendirildi; kocasının 1544'te ve 1555'te iki kez sadrazamlığa getirilmesinde annesiyle birlikte etkili olduğu aktarılır — önce kardeşi Şehzade Bâyezid'i, veliahtlık mücadelesi kızıştıktan sonra ise Şehzade Selim'i destekledi. Babasının yaşlılık döneminde önemli konularda kendisine danıştığı, saraydaki nüfuzunu ölümüne kadar koruyan bir figürdü. Üsküdar'da ve Mimar Sinan yapımı Edirnekapı'da birer külliye yaptırdı, Mekke'de su yollarının onarımı için büyük bağışta bulundu (\"Mihrimah Suyu\"). 25 Ocak 1578'de öldü.",
  kesinlik:"kesin",
  olay:["1544-12-02","1547-01-01|Mihrimah","1555-09-29","1566-01-01|Mihrimah"],
  kaynak:"TDV: mihrimah-sultan" , "ic_not": "16.12 TEYİT2 [celiski]: Sayfa Kanûnî'nin tek kızı olduğunu doğrular; ölümü 1575 verir, kart (TDV) 25 Ocak 1578 diyor. Evlilik yılı (1539), Rüstem'in sadrazamlıkları ve Bâyezid/Selim desteği sayfada yok. [k1: Encyclopedia.com, 'Mihrimah (1522-1575)' (Women in World History), https://www.encyclopedia.com/women/dictionaries-thesauruses-pictures-and-press-releases/mihrimah-1522-1575]"},

{ id:"tartisma-kadinlar-saltanati", tur:"tartisma",
  ad:"\"Kadınlar Saltanatı\" — bir dönem mi, bir suçlama mı?",
  kisa:"Terim 1916'da icat edildi ve baştan itibaren bir eleştiriydi; günümüz akademisi aynı olguyu tersinden okuyor.",
  metin:"16. yüzyıl sonu ile 17. yüzyıl ortası arasındaki, vâlide sultanların ve haseki sultanların devlet işlerinde belirgin biçimde etkili olduğu döneme bu adı, tarihçi Ahmed Refik Altınay'ın 1916'da yayımladığı \"Kadınlar Saltanatı\" adlı kitabı verdi. Terim, yayımlandığı dönemin imparatorluğu bir \"duraklama ve gerileme\" çizgisinde okuyan tarihyazımı içinde doğdu ve dönemi kadınların ve haremin devlet yönetimine karışması olarak, yani olumsuz bir çerçevede adlandırdı. TDV'nin 'Vâlide Sultan' maddesi de vâlide sultanların devlet işlerine doğrudan karıştığı XVI. yüzyılın son çeyreği ile XVII. yüzyıl ortası arasını bu adla anar ve dönemin 1656'da Turhan Sultan'ın gücü Köprülü Mehmed Paşa'ya devretmesiyle kapandığını yazar. Sonraki akademik çalışmalar bu adlandırmanın kendisini sorgulamaya başladı; bu alanda en sık anılan çalışmalardan biri Leslie Peirce'in \"The Imperial Harem: Women and Sovereignty in the Ottoman Empire\" (Oxford University Press, 1993) adlı kitabıdır. Bugün bu literatürde tartışılan soru yalnız \"kadınlar gerçekten yönetti mi\" değil, \"bu dönem niçin ve kimin gözünden bu adı aldı\" sorusudur. Olgunun kendisinin, yani kadınların ne ölçüde yönettiğinin tartışması bu kartın değil, 'Merak' bölümündeki \"Kadınlar Saltanatı\" kartının konusudur. Bu ayrım bugün de önemli: terim popüler kullanımda tarafsız bir dönem adı gibi geçse de, kökeninde 20. yüzyıl başının eleştirel bir bakış açısı vardır.",
  bag:"Bu kart yalnız terimin tarihini anlatır. Dönemin gerçekten bir yönetim biçimi olup olmadığına dair üç görüş için 'Merak' bölümündeki \"Kadınlar Saltanatı\" kartına bakın.",
  ic_not:"(PAKET-EK1, 13 Eyl 2026, parti 0048 H-0003) Okuyucuya görünen `not` alanı KALDIRILDI; üretim notu buraya taşındı. ESKİ `not`: \"Peirce'in kitabının tam metni okunmadı (erişim yok); burada aktarılan, birden çok bağımsız akademik özetin/tanıtımın YAKINSADIĞI bir konsensüstür — D107 gereği 'okumadım' diye ayrıca damgalanır.\" DURUM: kitap hâlâ OKUNMADI. Bu yüzden metin, Peirce'in kitabının İÇERİĞİNE dair iddialardan arındırıldı ('terimi sorguladı ve … sormayı öğretti' cümlesi çıkarıldı); kitap yalnız 'alanda sık anılan çalışmalardan biri' diye bibliyografik olarak anılıyor. 'TDV Vâlide Sultan maddesi bu adlandırmayı aktarır' cümlesi bu turda TDV valide-sultan gövdesinde ÖLÇÜLDÜ ve DOĞRU çıktı (gövde: '“kadınlar saltanatı” denilen dönemdir' · 1656'da 'kadınlar saltanatı sona ermiş oldu'); cümle kaynağın söylediği biçimde yeniden yazıldı. ESKİ `bag` bir dosya adı ve kimlik taşıyordu (merak.js kadinlar-saltanati); okuyucu diliyle yeniden yazıldı. || 16.12 TEYİT2 [tek]: Madde terimin önemini tarihçilerin tartıştığını doğrular; dönemi yaklaşık 1520-1683 olarak geniş çizer (kart: XVI. yy sonu - 1656). Ahmed Refik 1916 ve Peirce atfı sayfada geçmez; teyitsiz. [k1: Encyclopedia.com, 'Reign of Women (1520-1683)', https://www.encyclopedia.com/women/encyclopedias-almanacs-transcripts-and-maps/reign-women-1520-1683]",
  kesinlik:"tartismali",
  olay:["1595-02-01","1651-09-02"],
  kaynak:"TDV: valide-sultan · nurbanu-sultan · safiye-sultan · kosem-sultan · turhan-sultan · hurrem-sultan · mihrimah-sultan · Leslie P. Peirce, \"The Imperial Harem: Women and Sovereignty in the Ottoman Empire\", Oxford University Press, 1993 · Ahmed Refik Altınay, \"Kadınlar Saltanatı\" (1916) — terimin kaynağı, bibliyografik atıf" }

];
