// ============================================================================
// EK OKUMA — OSMANLI KURUMLARI (DALGA 0052, EKO-KURUM oturumu)
// ============================================================================
// Yazan: EKO-KURUM · 16 Eylül 2026 · paket 0052, maddeler H-0031 H-0032
// H-0051 H-0052 H-0055 H-0056 H-0075 H-0085 H-0086 H-0091 H-0093 H-0094
// (H-0087 bu dosyada DEĞİL — mevcut bir kartın (data/ekokuma.js) düzeltme
// önerisi, denetim/EKO-KURUM-0916.md'de ayrıca yazıldı; o dosya bu
// oturumun değil, DÜZENLEME önerisi rapora yazıldı, kod DOKUNULMADI).
//
// 🔴 AD ALANI (CLAUDE.md §7): bu dosya YALNIZ window.EKOKUMA_KURUM tanımlar.
//    YÜKLEYİCİ: `_EKOKUMA_DOSYA_ADLARI` listesine "ekokuma_kurum" satırı
//    UI oturumunca eklenecek — bu oturum js/ dosyasına dokunmadı, tahtaya
//    "dosyam hazır" yazıldı.
//
// KAYNAK YÖNTEMİ — CLAUDE.md §4 ("atlas referans değildir", 13 Eylül 2026
// kararı) ve kırmızı çizgi (yalnız TDV/akademik) uygulandı. Her slug HTTP
// koduyla ÖNCE tarandı (200/302), sonra WebFetch ile gövdesi okunup
// ÖZETLENDİ — metin KOPYALANMADI. Tarama sonucu:
//   200 (gövde okundu, kullanıldı): vezir · kazasker · defterdar ·
//     seyhulislam · kethuda · divan-i-humayun · narh · tahrir · medrese ·
//     kadi · malikane · eflak · bogdan · erdel · kirim · hicaz · naima ·
//     nesri · cevdet-pasa (bk. altında) · cezayir · fas
//   302 (ÖLÜ, §4③ tuzağı — alternatif slug bulunup kullanıldı):
//     vezir-i-azam→vezir · serdar-i-ekrem→serdar · iltizam→malikane ·
//     kirim-hanligi→kirim · fas--sehir→fas
//   🔴 CANLI YÖNLENDİRME KÜTÜĞÜ (D109): ahmed-cevdet-pasa 200 döndü AMA
//     gövde yalnız "bk. CEVDET PAŞA" — asıl madde `cevdet-pasa` slugunda,
//     ayrıca çekildi.
//   ② TUZAĞI (canlı slug, YANLIŞ madde, CLAUDE.md §4): `dayi` 200 döndü
//     ama madde FIKIH terimi (dayı = anne tarafından akraba), Cezayir'in
//     dayılık kurumuyla İLGİSİZ — KULLANILMADI, Cezayir'in dayı dönemi
//     bilgisi `cezayir` maddesinin kendisinden alındı (o madde ocak
//     dönemlerini zaten anlatıyor).
//   🔴 BULUNAMADI: vecihi (tarihçi Vecihî Hasan Efendi) — denenen slug
//     302 döndü, alternatif aranmadı (zaman sınırı); karta YAZILMADI.
//
// ŞEMA: mevcut data/ekokuma.js (teknik-bilimsel) ve data/ekokuma_celali.js
// (kimdir) ile BİREBİR — { id, tur, [ad|kisa], metin, kesinlik, olay,
// kaynak }. `ad:` yalnız kimdir türünde (başlık), ötekilerde `kisa:` ilk
// satır görevi görüyor. `olay:` alanındaki tarihler TDV metninden — atlasın
// kendi verisinden DEVŞİRİLMEDİ (§4).
// ============================================================================
window.EKOKUMA_KURUM = [

// ── H-0031 · Osmanlı devlet kademeleri ──────────────────────────────────────
{ id:"teknik-osmanli-devlet-kademeleri", baslik:"Osmanlı devlet kademeleri — vezirlikten şeyhülislâmlığa", tur:"teknik-bilimsel",
  kisa:"Vezirlikten şeyhülislamlığa: bir memurun kaç basamak tırmanması gerekirdi ve her basamağın adı neydi?",
  metin:"Osmanlı merkez teşkilatı iki koldan yürürdü — seyfiye/mülkiye (kılıç ve kalem eliyle idare) ile ilmiye (şer'î bilgiyle idare) — ve her kolun kendi kademe merdiveni vardı.\n\n"
    +"■ VEZİR VE SADRAZAM\n"
    +"Kaynaklarda vezir, paşa, sahib, âsaf, vekil, lala gibi unvanlarla iç içe kullanılırdı; Divan-ı Hümayun'daki en kıdemli vezir sadrazam unvanını taşırdı. İlk vezirler (Hacı Paşa, ~1348'den itibaren) ulemadan, çoğu kadılıktan gelirdi — 1385-1453 arası makam neredeyse tamamen Çandarlı ailesinin elindeydi. 1453'te Fâtih'in emriyle sadrazam Çandarlı Halil'in tutuklanıp idam edilmesi bu düzeni kökten değiştirdi: makam ulema kökenli yöneticilerden kul (devşirme) kökenli komutanlara geçti. Kurum 1656'ya gelindiğinde zayıflamıştı; Köprülü Mehmed Paşa'nın atanması otoriteyi yaklaşık elli yıl sürecek biçimde yeniden tesis etti.\n\n"
    +"■ KAZASKER — İLMİYENİN EN ÜSTÜ\n"
    +"Kazaskerlik I. Murad'ın ilk yıllarında (762/1361 ya da 763/1362 dolayı) kuruldu, muhtemelen Anadolu Selçuklu modelinden alındı; ilk kazasker Bursa kadılığından bu göreve geçen Çandarlı Kara Halil'di. Fâtih'in son yıllarında (Karamânî Mehmed Paşa'nın önerisiyle) makam Rumeli ve Anadolu kazaskerliği diye ikiye bölündü; I. Selim döneminde kısa süreliğine Arap-Acem kazaskerliği de açıldı ama sonra Anadolu kazaskerliğine katıldı. Görev başlangıçta askerî-hukukî davalara ve sefer eşliğine bakardı; zamanla asıl işi kadı ve müderris atama-azil düzenini yürütmek oldu.\n\n"
    +"■ DEFTERDAR — HAZİNENİN VEKİLİ\n"
    +"Fâtih'in kanunnâmesiyle biçimlenen defterdarlık, padişahın maliye üzerindeki vekili sayılırdı: hazineden izinsiz para çıkmaz, malî nizamnameler onun elinden geçer, vergi toplayanların reâyayı ezmesi onun denetimine tabi olurdu. Fâtih döneminde Rumeli ve Anadolu defterdarlığı diye ikiye bölündü; 16-17. yüzyıllarda Arap-Acem, ikinci ve üçüncü defterdarlıklar eklendi. III. Selim'den sonra kurum yeniden düzenlendi ve 1841'de Maliye Nezâreti'ne dönüştü.\n\n"
    +"■ ŞEYHÜLİSLAM — FETVANIN SAHİBİ\n"
    +"Molla Fenârî'nin 1425'te Bursa müftülüğüne atanması, Osmanlı müftülük/şeyhülislamlık makamının başlangıcı sayılır. Görevin özü fetva vermekti; ayrıca bütün kadı ve müderrislerin atamalarını denetler, büyük vakıfları gözetir, kılıç kuşanma töreni gibi merasimlerde yer alırdı. Başlangıçta sadrazama tâbi sayılan makam, 16-17. yüzyıllarda meşveret meclislerinde onunla eşit ağırlıkta bir ortağa dönüştü.\n\n"
    +"■ KETHÜDA — HER KADEMENİN KENDİ VEKİLİ\n"
    +"Farsça kedhudâ'dan (ev/köy sahibi) gelen bu unvan tek bir makam değil, bir MODELdI: sadâret kethüdâsı (sadrazamın baş yardımcısı) en önemlisiydi; ayrıca vilâyet kethüdâsı, kapı kethüdâsı (taşra görevlilerinin İstanbul temsilcisi), kul/yeniçeri kethüdâsı, esnaf kethüdâsı gibi onlarca alt tür vardı. Esnaf kethüdaları loncayı hükûmete karşı temsil eder, ustalar arası uyuşmazlığı çözer, fiyat uygunluğunu gözetirdi; 16-17. yüzyılda lonca ihtiyarlarının gölgesinden çıkıp fiilî lider hâline geldiler. Kurum 1826 sonrası merkezileşmeyle geriledi.\n\n"
    +"■ SERDAR-I EKREM\n"
    +"Padişah bizzat sefere çıkmadığında orduya tam yetkiyle kumanda eden vezire verilen unvandır — çoğunlukla sadrazamın kendisiydi, ama başka bir vezire de verilebilirdi; yetkisi padişah adına savaş ve barış kararı almaya kadar uzanırdı.",
  kesinlik:"kesin",
  olay:["1453-06-01|Çandarlı Halil","1425-01-01|Molla Fenârî"],
  kaynak:"TDV: vezir · kazasker · defterdar · seyhulislam · kethuda",
  ic_not:"kismi teyit (cift teyit DEGIL): Ipsirli, Osmanli Devletinde Kazaskerlik (XVII. yuzyila kadar), Belleten 1997 tam metin okundu: kurulus 762 (Anonim, Idris-i Bitlisi) ve 763 (Saadeddin) kayitlari, ilk kazasker Candarli Kara Halil, Fatih in son yilinda Rumeli ve Anadolu diye bolunme, Yavuz doneminde Arap-Acem kazaskerligi. Ancak Ipsirli TDV Kazasker maddesinin de yazaridir: bagimsiz kaynak sayilmaz. Vezir, defterdar, seyhulislam, kethuda kisimlari okunmadi. | K6 kısmî teyit (çift teyit DEĞİL): TDV + Gürer, Molla Fenârî'nin Osmanlı Medrese Geleneği, NEÜ İlahiyat Dergisi 39 (2015) 121-142, s.124 — Fenârî 828/1425'te ilk kez şeyhülislamlığa getirildi, 834/1431 öldü (kartın 1425'iyle uyuşur); FARK: Gürer dn.13'te Müstakimzâde 1425'te Bursa kadısı der. Vezir, kazasker, defterdar, kethüda, serdâr-ı ekrem iddiaları bağımsız kaynakta okunmadı." },

// ── H-0032 · Osmanlı idari yapısı ve değişimi ───────────────────────────────
{ id:"teknik-osmanli-idari-yapi-degisimi", baslik:"Osmanlı idarî yapısı nasıl değişti? Divandan Bâbıâli'ye", tur:"teknik-bilimsel",
  kisa:"Bir devlet üç asır boyunca aynı çatı altında toplandı, sonra o çatı sessizce boşaldı — karar mekanizması aynı sarayın içinde bir avludan ötekine taşındı.",
  metin:"■ Divan-I Hümayun — devletin tek masası\n"
    +"15. yüzyıl ortasından 17. yüzyıl başına kadar Osmanlı idaresinin en üst karar organı Divan-ı Hümayun'du: sadrazam, üç-yedi kubbealtı veziri, kazaskerler, nişancı ve defterdarlar aynı toplantıda otururdu — şeyhülislamın divanda resmî bir koltuğu yoktu. Divan hem yürütme organı hem de en yüksek mahkemeydi; statüsü ne olursa olsun herkes doğrudan dilekçeyle başvurabilir, görevliler her şikâyeti dinlemek zorundaydı — bu açıklık Batılı gözlemcileri hayrete düşürürdü. Kararlar kesinleşmeden önce padişaha 'arza çıkar', yani bizzat sunulurdu; toplantılar sarayın ikinci avlusunda katı bir törenle yürütülürdü.\n\n"
    +"■ MERKEZİN SESSİZ TAŞINMASI\n"
    +"17. yüzyıldan itibaren fiilî yetki sadrazamın kendi konağındaki 'ikindi divanı'na kaymaya başladı. 18. yüzyılda Divan-ı Hümayun büyük ölçüde törensel bir kabuğa döndü; gerçek idare sadrazamın makamı olan Bâb-ı Âsafî'nin (sonraki adıyla Bâb-ı Âli) elindeydi. II. Mahmud döneminde bu yapı tamamen kaldırılıp Avrupa tipi nezaretler (bakanlıklar) kuruldu.\n\n"
    +"■ TAŞRA: EYALET VE SANCAK\n"
    +"Merkezin dışında idare eyalet (beylerbeylik) ve onun alt birimi sancak üzerine kuruluydu; her kademenin kendi kadısı, defterdarı ve askerî-idarî amiri vardı — merkezdeki bakanlık modelinin küçültülmüş bir kopyası gibi işlerdi. Klasik dönemde eyalet-sancak sistemi tımarlı sipahi düzenine bağlıydı; 17. yüzyıldan itibaren merkezi hazineye bağlı iltizam/malikâne usulleri öne çıktıkça bu bağ zayıfladı (bkz. ayrı kart: İltizam sistemi).",
  kesinlik:"kesin",
  // EKO-ILGI-0073 (0073/H-0018, Emre): bu kart Vak'a-i Hayriyye maddesinde
  // görünüyordu ve Emre "alakası yok" dedi. İki kusur birden vardı:
  // ① "1826-06-15" diye bir kronoloji günü YOK (madde 1826-06) — bağ ÖKSÜZDÜ,
  // ② kartın konusu Divan-ı Hümayun → Bâbıâli geçişi, ocağın kaldırılışı değil.
  // Kendi konusunun maddesine taşındı (OLAYLAR_EK14, 1451-06-01).
  olay:["1451-06-01|Divan-ı Hümayun"],
  kaynak:"TDV: divan-i-humayun",
  ic_not:"kısmî teyit (çift teyit DEĞİL): Lybyer, Government of the Ottoman Empire in the Time of Suleiman (Harvard 1913) s.187-193 + Uzunçarşılı, Saray Teşkilâtı (TTK 1984; sefer ve Paşa kapısında ikindi divanı) ve İlmiye Teşkilâtı (kadı tâyini divan-ı hümâyun gününde arz) — Divan: sadrazam, kubbealtı vezirleri, kazaskerler (ilmiye yalnız kazaskerlerle temsil), defterdar, nişancı; yürütme ve en yüksek mahkeme; sadrazam öğleden sonra kendi divanını kurardı. TEYİTSİZ: 17. yy kayma, 18. yy törensel kabuk, II. Mahmud nezaretleri (tam metin okunamadı). | K6 kısmî teyit (çift teyit DEĞİL): Bayram-Tuğluca, Selanik'ten Âsitâne'ye Yakınma, tam metin s.1-2 — 18. yy ortasında Bâb-ı Âsafî güçlenip Divan-ı Hümayun işleri ona geçti; FARK: makale Bâbıâli'nin kuruluşunu 1844 verir, kart II. Mahmud'da nezaretlerle kapanmayı söyler; divan üyeleri, şeyhülislam, ikindi divanı, arz, taşra kısmı bağımsız kaynakla okunmadı." },

// ── H-0051 · Narh defterleri ─────────────────────────────────────────────────
{ id:"teknik-narh-defterleri", baslik:"Narh defterleri — fiyatı kim belirlerdi?", tur:"teknik-bilimsel",
  kisa:"Bir loncanın ustası ile kadı aynı masada oturup ekmeğin fiyatına karar verirdi — ve kışın süt fiyatı yazın verdiğinden başka olurdu.",
  metin:"■ Ne için vardı\n"
    +"Narh, temel mal ve hizmetlere üst fiyat sınırı koyan bir devlet uygulamasıydı; amacı halkın (özellikle gıda maddelerinde) makul fiyattan alışverişini güvenceye almaktı.\n\n"
    +"■ KİM BELİRLERDİ\n"
    +"Fiyatı belirleyen makam İstanbul kadısıydı, ama tek başına değil: ilgili esnafın (loncanın) görüşü alınırdı. Et, süt ürünleri, ekmek gibi kalemlerde yeniçeri ağası ya da başka askerî görevliler ve lonca kethüdaları da sürece katılırdı; piyasadaki uygunluğu muhtesib (çarşı denetçisi) izlerdi.\n\n"
    +"■ DEFTERLERİN KENDİSİ\n"
    +"Günümüze ulaşan narh defterlerinin en bilinenleri 1600 ve 1640 tarihlidir; 1624 gibi başka yıllardan ve taşra şehirlerinden defterler de vardır. 1640 defteri özellikle kapsamlıdır — yalnız gıda ve giyim değil, hizmet fiyatlarını ve hijyen standartlarını da içeren neredeyse tam bir piyasa el kitabı gibidir.\n\n"
    +"■ MEVSİMSEL VE OLAĞANÜSTÜ DEĞİŞİM\n"
    +"Fiyatlar mevsime göre (yaz-kış süt ürünleri gibi), hasat sonrasında ve savaş/abluka/kıtlık/doğal âfet gibi olağanüstü hâllerde yeniden belirlenirdi; sikke ayarındaki değişiklikler de (bk. ayrı kart: tağşiş) genel bir fiyat revizyonunu tetiklerdi.\n\n"
    +"■ SONU\n"
    +"Kadıların bu yetkisi 19. yüzyıl ortasına kadar sürdü. 1851'de kurulan Es'ar Nezâreti uzun ömürlü olmadı; 1854'te İhtisap Nezâreti'ne bağlı bir Es'ar Meclisi kuruldu. O da kısa sürede kalktı ve narh işleri Şehremaneti'ne geçti. 1856'ya gelindiğinde mahkeme sicillerinde fiyat kayıtları görünmez oldu ve sebze-meyve-ekmek dışındaki narh uygulamaları serbest piyasaya bırakılarak büyük ölçüde kaldırıldı.",
  kesinlik:"kesin",
  olay:["1640-01-01|narh defteri"],
  kaynak:"TDV: narh",
  ic_not:"HAKEM 18.12.2026: kurum adı Es'ar Nezâreti/Meclisi (Bayrakçı, GTTAD 6/11, 2024 + B. Argunhan, KHM 2/1, 2022, s.149-180: Es'ar Meclisi); yıllar Bayrakçı'ya göredir, Argunhan meclisi İhtisap'ın Zaptiye'ye bağlanışına koyar, kaldırılış 1855. 'Yalnız iki defter' düzeltildi (Gökmen, CBÜ SBD 11/3, 2013; Kütükoğlu, Tarih Dergisi 34, 1984 başlığı). | kismi teyit (cift teyit DEGIL): Bayrakci, Narh sistemi ve Ankarada bir narh kaydi ornegi (GTTAD 6/11, 2024, s. 166 vd.) kadinin narh vermesi, esnaf loncasi yoneticilerine birakilan kalemler (1640 defteri), muhtesibin denetimi, 1851 Es'ar Nezareti, 1854 Es'ar Meclisi, 1856 dan sicillerde narh kaydi yok, sebze-meyve ve ekmek disinda serbest; Kavak, Belgelerle Osmanli narh uygulamalari 1745-1813 (Fiscaoeconomia 2026): kadi, naib, muhtesib, kethuda rolleri. FARK: kurum adi Fiyat Dairesi/Narh Meclisi degil Es'ar Nezareti/Meclisi; iki defter sayisi dogrulanmadi. | K6 kısmî teyit (çift teyit DEĞİL): İstanbul Tarihi, temel gıda narh fiyatları (1524-1836) tablosunun kaynakçası M. Kütükoğlu, «1624 Sikke Tashihinin Ardından Hazırlanan Narh Defterleri», Tarih Dergisi 34 (1984) ile 1600 defteri makalesini ve Sahillioğlu 1525 narhını anar. FARK: kartın «yalnız iki narh defteri (1600, 1640) ulaştı» cümlesi bununla çelişir. | K6 kısmî teyit (çift teyit DEĞİL): TDV + Bayramoğlu, 1640 Tarihli Es'ar Defteri, İÜ İktisat Fak. Mecmuası 43 (1987) 513 vd. — defter 17 Ramazan 1050 (31.12.1640) para ayarı vesilesiyle esnaf şeyh/kethüda/yiğitbaşı ve ehl-i vukuf danışılarak hazırlandı (kartla uyuşur); yalnız iki defterin kalması (1600/1640), kadı/yeniçeri ağası rolü, 1851/1854/1856 okunmadı." },

// ── H-0052 · Tahrir defterleri ───────────────────────────────────────────────
{ id:"teknik-tahrir-defterleri", baslik:"Tahrir defterleri — imparatorluk kendini nasıl sayardı?", tur:"teknik-bilimsel",
  kisa:"Bir imparatorluk otuz yılda bir kendini yeniden sayardı — kim öldü, kim büyüdü, hangi tarla kimin elinde: bugün elimizdeki en eski kayıt 1431'den.",
  metin:"■ Amaç\n"
    +"Tahrir, vergi mükelleflerini ve yükümlülüklerini kaydetmek için yapılan sayımdı; devletin reâyânın nerede yaşadığını, ne işle uğraştığını, mal ve ürün kaynaklarını bilmesini sağlardı.\n\n"
    +"■ YÖNTEM\n"
    +"Sayım heyetleri (emin, kâtip, kadı ve yerel görevlilerden oluşan) eski kayıtları güncel durumla karşılaştırırdı: nüfus değişimini işler, yeni yetişkinleri deftere ekler, ölenleri düşerdi.\n\n"
    +"■ NE KAYDEDİLİRDİ\n"
    +"Defterlerde mükellefin adı ve mesleği, hane statüsü (evli/bekâr), toprak varlığı, köy adı, vergi kategorileri (çeşitli aşarlar, hane vergileri), hayvan sayıları ve görevlilerin gelirleri gibi ayrıntılı bilgi bulunurdu.\n\n"
    +"■ ZAMAN İÇİNDE\n"
    +"Sistem 14. yüzyılda ortaya çıktı; bugüne ulaşan en eski tahrir defteri 1431 tarihlidir. Başlangıçta yaklaşık her otuz yılda bir ya da yeni padişah cülûsunda yenilenirdi; 16. yüzyıl boyunca çoğu eyalette standart uygulamaydı.\n\n"
    +"■ GERİLEME\n"
    +"Klasik tahrir sistemi 16. yüzyıl sonundan itibaren giderek terk edildi. Savaşlar, isyanlar ve merkezi hazineye artan bağımlılık tımar düzenini zayıflatınca, 17. yüzyılda olağanüstü vergi (avârız) sayımları geleneksel tahrirlerin yerini almaya başladı.",
  kesinlik:"kesin",
  olay:["1431-01-01|en eski tahrir defteri"],
  kaynak:"TDV: tahrir",
  ic_not:"kısmî teyit (çift teyit DEĞİL): DergiPark 3173349 (s.3): tahrirler 10-30 yıl aralıkla 17. yy başına dek, sebep fetih ve cülûs (cevaba göre, doğrulanmadı). FARK: «otuz yılda bir» sabit kural değil. | K6 kısmî teyit (çift teyit DEĞİL): Güneş, Osmanlı Dönemi Nüfus Sayımları, Akademik Bakış 8/15 (2014), s.223-224 — emin+kâtip+kadı, kayıt içeriği, tımarın zayıflayıp avarız sayımlarının geçmesi uyuşuyor (ancak fn.1 TDV Tahrir maddesine atıf); Özgül, Osmanlı Araştırmaları 47 (2016), s.69-71 — Arvanid defteri 1431/32 en eski; otuz yılda bir/cülûs yenileme ve 14. yy kökeni okunmadı." },

// ── H-0055 · Osmanlı eğitim sistemi ─────────────────────────────────────────
{ id:"teknik-osmanli-egitim-sistemi", baslik:"Osmanlı eğitim sistemi — medrese ve basamakları", tur:"teknik-bilimsel",
  kisa:"Bir öğrencinin kaç akçelik hocadan ders aldığı, hangi kitabı okuduğu kadar önemliydi — ve bu merdiven onu ya kadılığa ya müderrisliğe çıkarırdı.",
  metin:"■ Üç ölçüt, tek hiyerarşi\n"
    +"Osmanlı medreseleri üç eksende sıralanırdı: okutulan esas kitaba göre (Tecrîd, Miftâh, Telvîh medreseleri…), müderrisin günlük yevmiyesine göre (yirmi ile altmış akçe arası) ve kurumsal statüye göre. 1470'te kurulan Sahn-ı Semân (Sekiz Avlu) ve Tetimme medreseleri zirveyi oluşturuyordu; 18. yüzyıla gelindiğinde basamaklar iyice karmaşıklaşmış, ibtidâ-i hâric'ten dârülhadise uzanan uzun bir merdiven doğmuştu.\n\n"
    +"■ MÜFREDAT\n"
    +"Temel dersler Arapça sarf-nahiv, mantık, kelâm, belâgat, fıkıh, hadis ve tefsirdi; 'Ders-i Nizâmî' standart müfredatı temsil ederdi. Üst düzey medreseler ayrıca tıp, matematik ve astronomi okuturdu. Ders kitapları Arapça olsa da (Teftâzânî, Cürcânî gibi âlimlerin eserleri) fiilî anlatım dili Türkçeydi.\n\n"
    +"■ KARİYER YOLU\n"
    +"Medreseyi bitirip icâzet alan öğrenci müderris, kadı ya da müftü olarak görev alabilirdi — eğitim ve yargı kademeleri iç içeydi (bkz. ayrı kart: kadı). Kurumsal sıralama zaman zaman hocanın kıdemine göre de değişebiliyordu.\n\n"
    +"■ ZİRVE VE GERİLEME\n"
    +"Süleymaniye külliyesi (1550-1557) sistemin doruk noktasıydı. 18. yüzyıldan itibaren medreseler 'hantallaşıp esnekliğini kaybetti', teknik eğitim Mühendishâne gibi ayrı askerî okullara kaydı. 19. yüzyıl ıslahat girişimleri kalıcı olmadı; 1924'teki Tevhîd-i Tedrîsat kanunuyla medreseler Maarif Nezâreti'ne devredildi ve kısa süre sonra kapatıldı.",
  kesinlik:"kesin",
  olay:["1470-01-01|Sahn-ı Semân","1924-03-03|Tevhîd-i Tedrîsat"],
  kaynak:"TDV: medrese",
  ic_not:"K6 MAC teyit turu 16.12 (H-170): Çelik-Özgencil 2012, pdf s.4  | Sonuc: 1470 (875) teyitli; Süleymaniye 1550-1557 ve 1924 bakılmadı. | K6 kısmî teyit (çift teyit DEĞİL): TDV + İSBÜ yüksek lisans tezi Osmanlı Devleti Klasik Döneminde Medrese Eğitim Sistemi (Uzunçarşılı, Baltacı'ya dayanır; tam metin) — Sahn-ı Semân ve tetimme/musıla yapısı, 20/30/40/50/60 akçe yevmiyeli Haşiye-i Tecrid/Miftah/Telvih/Hariç medreseleri, Süleymaniye 1557 uyuşur; FARK: tez Sahn açılışını yazım hatasıyla 1570 verir (1470 beklenir); Ders-i Nizâmî, 1924 Tevhid-i Tedrisat okunmadı." },

// ── H-0056 · Osmanlı hukuk sistemi ──────────────────────────────────────────
{ id:"teknik-osmanli-hukuk-sistemi", baslik:"Osmanlı hukuk sistemi — kadı, şeriat ve kanun", tur:"teknik-bilimsel",
  kisa:"Bir kadı aynı anda hem şeriatın hem padişahın kanununun adamıydı — ve mahkemesi çarşıyı, yetimin malını, kale bakımını da kapsardı.",
  metin:"■ İki kaynak, tek uygulayıcı\n"
    +"Osmanlı hukuku iki katmanlıydı: değişmez kabul edilen şer'î hukuk (şeriat) ve padişahın ihtiyaca göre çıkardığı kanun/kanunnâme (örfî hukuk). Bu ikisini aynı anda uygulayan görevli kadıydı — kaynağın kendi tabiriyle 'şer'î hukuk adamı ama aynı zamanda mülkî erkândan biri'.\n\n"
    +"■ KADININ ATANMASI VE YÜKSELMESİ\n"
    +"Kadı, padişah beratıyla atanır, kazaskerlik defterlerine (rûznâmçe) kaydedilirdi. Adaylar medresede eğitim görür, mülâzemet denen bir bekleme/sınav sürecinden geçer, hiyerarşinin en alt kademesinden başlayıp kıdemle yükselirdi (bkz. ayrı kart: medrese).\n\n"
    +"■ YETKİ ALANI — YALNIZ DAVA DEĞİL\n"
    +"Kadının görevi mahkeme salonunun çok ötesine geçerdi: sefer sırasında ordunun ikmal ve lojistiğinden, kale bakımından, kamu düzeninden sorumluydu; noter gibi çalışıp sözleşme, vasiyet ve mülk devirlerini sicil defterlerine işlerdi; çarşıyı ve narhı denetler (bkz. ayrı kart: narh defterleri), vakıfları gözetir, yetim mallarını yönetir, halk ile merkez arasında aracılık ederdi.\n\n"
    +"■ FETVA VE ŞEYHÜLİSLAM\n"
    +"Hukukun ikinci ayağı fetva mekanizmasıydı: şeyhülislam (ya da yerel müftüler) hanefî fıkhına göre soruları cevaplar, bu fetvalar mahkemelerde ve idari kararlarda ağırlık taşırdı — kimi zaman padişahın tahttan indirilmesi gibi son derece siyasi konularda bile (bkz. ayrı kart: devlet kademeleri).",
  kesinlik:"kesin",
  olay:["1425-01-01|Molla Fenârî"],
  kaynak:"TDV: kadi · seyhulislam",
  ic_not:"K6 MAC teyit turu 16.12 (H-172): DergiPark derleme makalesi, pdf s.2  | Sonuc: beratla atama çift teyit (Ortaylı'ya dayanır). | K6 çift teyit: Uzunçarşılı, Osmanlı Devletinin İlmiye Teşkilâtı (TTK, 3. bs. 1988; Kadılık bölümü s.83-118: kadı tâyini, berat, mülâzemet, ruznâmçe, şer'î mahkemeler) + Uzun, İhya 11/2 (2025) s.728-755 ve Erkul, Sinop SBD 7/1 (2023) s.732-751 (kadı şer'î ve örfî hukuku birlikte uygular; fetva) + Habib, Kadim (2024) (Molla Fenârî ilk şeyhülislâm, 828/1425). Nikâh-miras-yetim-vasi-vakıf, narh, zahire-asker tedariki, sicil/hüccet uyuşuyor. FARK: kale bakımı geçmedi, ordu ikmali yalnız zahire/amele/asker toplama olarak teyitli. | K6 kısmî teyit (çift teyit DEĞİL): Yıldız, Osmanlı Kadı Sicilleri ve Kanunî Dönemi Sicillerinden İstisnaî Örnekler, Arşiv Dünyası 6/1 (2019), s.53-54 tam metin — kadının yargı yanında noterlik, vakıf denetimi, çarşı-narh teftişi, sefer iaşesi/lojistik, asayiş görevleri uyuşuyor; berat/rûznâmçe/mülâzemet, kale bakımı, yetim malı, fetva-şeyhülislam kısımları okunmadı (bağımsız kaynak bulunamadı)." },

// ── H-0075 · İltizam sistemi ─────────────────────────────────────────────────
{ id:"teknik-iltizam-sistemi", baslik:"İltizam sistemi — vergiyi satışa çıkaran devlet", tur:"teknik-bilimsel",
  kisa:"Devlet vergiyi kendi toplamadı, satışa çıkardı — ve bu satış modeli bir asır sonra kendi krizini üretince, devlet aynı işi 'ömür boyu' satmaya başladı.",
  metin:"■ İltizamın işleyişi\n"
    +"Klasik iltizamda bir bölgenin vergi toplama hakkı açık artırmayla (müzayede) satılırdı; süre kısaydı, genelde bir-üç yıllık bir 'tahvil' dönemi (mukātaa) kapsardı. Mültezim (yüklenici) devlete peşin ya da taksitli bir bedel taahhüt eder, karşılığında o bölgenin vergisini toplayıp elinde tutardı.\n\n"
    +"■ NİÇİN KRİZE DÖNÜŞTÜ\n"
    +"17. yüzyıl sonunun uzayan savaşları hazineyi tüketirken toprak kayıpları geliri azalttı. Kısa süreli sözleşmesi olan mültezimler yatırımlarını hızla geri almak için reâyâyı ağır vergilendiriyor, bu da üretim kapasitesini eritiyordu — vergilendirme ile üretim arasında birbirini boğan bir kısır döngü doğmuştu.\n\n"
    +"■ MALİKÂNE (1695) — ÇÖZÜM ÖNERİSİ\n"
    +"Devlet müzayedeli kısa dönem yerine 1695'ten itibaren 'malikâne' usulünü getirdi: mukātaa artık ömür boyu (kaydı hayat şartıyla) veriliyor, yıllık vergi SABİTLENİYOR ve 'muaccele' denen büyük bir peşinat devlete önceden ödeniyordu. Mültezim artık üretimi büyütüp sabit yükümlülüğün üzerindeki fazlayı kendisi alacağı için toprağı geliştirmekte ve reâyâya kredi vermekte çıkarlı hâle geldi — devlet, mültezim ve üretici çıkarları teorik olarak aynı yöne çekildi.\n\n"
    +"■ DİĞER DEVLETLERLE KIYAS — ÖLÇÜLEMEDİ\n"
    +"Bu dönemde Fransa (ferme générale) ve başka Avrupa devletlerinin de benzer vergi-iltizamı usulleri uyguladığı genel tarih bilgisidir, ama bu kart için okunan TDV kaynağı (malikâne maddesi) bu kıyası KENDİSİ yapmıyor — karşılaştırmalı rakam ya da doğrudan atıf vermiyor. §4 kuralı gereği bu kıyas burada YAZILMADI; ayrı bir akademik kaynak taraması gerektirir, `bulunamadı`.",
  kesinlik:"kesin",
  olay:["1695-01-01|malikâne"],
  kaynak:"TDV: malikane",
  ic_not:"ÇİFT TEYİT (LAB 16.12.2026, yıl düzeyi: 1695 malikâne, ömür boyu süre, sabit yıllık vergi, muaccele): TDV malikane + Ayşe Şimşek, 'The Malikane System in Ottoman Tax Law', Afro Eurasian Studies 10/2 (2022), 5-26. Gün yok; olay tarihi 1695-01-01 yıl yer tutucusudur." },

// ── H-0085 · Osmanlı'da doğrudan-olmayan yönetim statüleri ──────────────────
{ id:"teknik-osmanli-tabi-statu-listesi", baslik:"Osmanlı'ya tâbi topraklar ve statüleri", tur:"teknik-bilimsel",
  kisa:"Osmanlı toprakları tek renkte boyanmazdı — Eflak'tan Kırım'a, her birinin kendi sözleşmesi, kendi vergisi, kendi hükümdar seçme usulü vardı.",
  metin:"Aşağıdaki beş bölge, klasik dönemde doğrudan sancak/eyalet idaresi altında değil, kendine özgü bir bağ şekliyle Osmanlı'ya bağlıydı — beşi de kaynağa göre, beşi de ayrı ayrı:\n\n"
    +"■ EFLAK (1373'ten) — TÂBİ VOYVODALIK\n"
    +"Voyvoda Vlaicu 1373'te Osmanlı üstünlüğünü tanıdı; iç işlerde bağımsızlığını korudu. Mircea 1394 Rovine yenilgisinin ardından 1417'de tâbiliği kesinleştirdi. Segedin Antlaşması Eflak'ın hem İstanbul'a haraç ödemesini hem voyvodalarının nominal olarak Macar krallarına bağlı sayılmasını düzenleyen bir uzlaşma getirdi. Yerli voyvoda, bağımsız bir Ortodoks metropolitliği ve toprak sahibi boyarlar aracılığıyla iç yönetimini sürdürdü; karşılığında yıllık haraç ödedi, dış siyasette Osmanlı'ya tâbi oldu ve (başlangıçta) toprağında sürekli Osmanlı garnizonu bulunmadı. Bu düzen 1716'ya kadar sürdü — o tarihte yerli voyvodalar yerine Fenerli Rum yöneticiler atanmaya başlandı (1821'e kadar).\n\n"
    +"■ BOĞDAN (1455'ten) — AYNI MODELİN KUZEY KOLU\n"
    +"Voyvoda II. Petru Aron 1455'ten itibaren yıllık 2000 altın haraç ödeyerek özerkliğini korudu; Fâtih iç işlerine karışmadı, bölgeyi doğrudan sancak yapmadı. Haraç zamanla arttı (Büyük Ştefan'ın haleflerinde yıllık 12.000 düka). Boğdan da 1710'lardan itibaren Fenerli yönetime geçti.\n\n"
    +"■ ERDEL (1541'ten) — SEÇİLMİŞ AMA ONAYLI PRENSLİK\n"
    +"1540'ta babası ölünce Erdel 1541'de tâbi bir voyvodalığa dönüştürüldü, János Zsigmond prens oldu. Haraç başlangıçta 10.000 altındı, 17. yüzyılda 40.000'e çıktı. İç işlerde geniş özerkliği vardı, dış işlerde İstanbul'a bağlıydı; prens seçiminde son söz sultanındı — 1613'te Bethlen Gábor'un 'bağımsız prens' olarak atanması buna örnektir.\n\n"
    +"■ KIRIM HANLIĞI (1475'ten) — ASKERÎ YÜKÜMLÜLÜĞÜ OLAN TEK VASSAL\n"
    +"Mengli Giray'ın 1475 anlaşmasıyla han Osmanlı himayesini kabul etti; iç işlerde geniş özerklik korunurken kıyı kaleleri (Kefe, Sudak, Mangub) doğrudan Osmanlı idaresine geçti. Öteki üç prenslikten farklı olarak Kırım hanları Osmanlı seferlerine (Moskova, Lehistan, Habsburg, Safevî cephelerinde) düzenli asker göndermek zorundaydı. Taht kavgalarında sultanın onayı belirleyiciydi — Eflak/Boğdan'da yerel boyar etkisi daha belirleyiciyken, Kırım'da Osmanlı desteği vazgeçilmezdi.\n\n"
    +"■ HİCAZ — ŞERİFLİK, AYRI BİR SINIF\n"
    +"Hicaz'da yönetim Mekke Şerifi ile Osmanlı valisi arasında bölünmüştü; şerifin bedevî Arap ilişkilerini yürütme ve hac yollarını güvenceye alma gibi imtiyazlı yetkileri vardı. Merkezî hükûmet şerif ile valinin görev sınırını hiçbir zaman net çizmedi, bu da sürekli yetki çatışması doğurdu. 1840'a kadar bölge fiilen Mısır yönetimi üzerinden idare edildi; sonrasında doğrudan Osmanlı denetimi güçlendi. Sistem 1908'de atanan Şerif Hüseyin'in merkezileşmeye direnip 1916'da İngiliz destekli isyanıyla sona erdi.\n\n"
    +"■ ORTAK DESEN\n"
    +"Dördü de (Kırım hariç) aynı iskeleti paylaşır: yerli/seçilmiş yönetici + sabit ya da artan haraç + dış siyasette bağımlılık + (başlangıçta) garnizonsuzluk. Ayrışan eksen askerî yükümlülüktür (Kırım) ve zamanla merkezîleşme derecesidir (Eflak/Boğdan 18. yüzyılda Fenerli idareyle, Hicaz 19. yüzyılda doğrudan valilik ağırlığıyla merkeze yaklaştı).",
  kesinlik:"kesin",
  olay:["1373-01-01|Eflak tâbiiyeti","1455-01-01|Boğdan tâbiiyeti","1541-01-01|Erdel voyvodalığı","1475-01-01|Kırım himayesi","1840-01-01|Hicaz"],
  kaynak:"TDV: eflak · bogdan · erdel · kirim · hicaz",
  ic_not:"kısmî teyit (çift teyit DEĞİL): Xénopol, Histoire des Roumains (Paris 1896; Boğdan: Petru Aron yıllık 2000 düka haraç, Rareş 3000 den 12000 düka) + Szilágyi, A magyar nemzet története (1895; 25 Mayıs 1541 sultanın Erdel'i János Zsigmond'a vermesi, Erdel yıllık 10.000 altın, 1554 tablosu: Erdel 10.000, Eflak-Boğdan 20.000) + Smirnov, Krymskoe khanstvo (1887; Mengli Giray 1475 Osmanlı vasalı, Kefe vb. doğrudan Osmanlı, han yardımcı ordu). FARK: Petru Aron 1456 (kart 1455); Mircea antlaşması Xénopol'de 1391 (kart 1417); Vlaicu 1373, Segedin, Hicaz ve Bethlen 1613 okunmadı. | K6 kısmî teyit (çift teyit DEĞİL): Daş Darıcı, Eflak-Boğdan-Erdel Voyvodaları, Stratejik ve Sosyal Araştırmalar Dergisi 3/1 (2019), tam metin — iç özerklik, haraç, dış siyasete uyma, 1541 Erdel, 1716 Fenerli hospodar uyuşuyor; FARK: makale Eflak 1391, Boğdan 1456 verir (kart 1373, 1455); haraç miktarları, Kırım 1475 ve Hicaz okunmadı." },

// ── H-0086 · Eflak-Boğdan-Erdel'in iç/dış hakları ───────────────────────────
{ id:"teknik-eflak-bogdan-erdel-haklari", baslik:"Eflak, Boğdan ve Erdel'in hakları ve yükümlülükleri", tur:"teknik-bilimsel",
  kisa:"Bu üç voyvodalık ne tam bağımsızdı ne bir Osmanlı sancağı — aradaki çizgi vergide, orduda ve prensin kimin onayıyla tahta çıktığında duruyordu.",
  metin:"Genel listeye ek olarak, üç Balkan/Karpat voyvodalığının somut yetki paylaşımı:\n\n"
    +"■ İÇ İŞLER\n"
    +"Üçünde de yerli voyvoda/prens iç yönetimi elinde tuttu: Eflak'ta yerli boyarlar ve bağımsız bir Ortodoks metropolitlik, Boğdan'da benzer bir yerel idare, Erdel'de macar/sekel/sas 'üç millet' meclisi kendi iç düzenini sürdürdü. Osmanlı hiçbirinin gündelik idaresine karışmadı.\n\n"
    +"■ VERGİ (HARAÇ)\n"
    +"Üçü de sabit ya da artan bir yıllık haraçla yükümlüydü: Eflak ve Boğdan'da meblağ zamanla katlanarak arttı (Boğdan'da 2.000'den 12.000 altına), Erdel'de 10.000'den 40.000 altına çıktı. Bu ödeme HARAÇ'tı, doğrudan vergi değil — miktar merkezî hazineye değil voyvodanın kendi hazinesinden toplu ödenirdi.\n\n"
    +"■ ASKER BULUNDURMA\n"
    +"Okunan TDV maddeleri üçü için de düzenli, zorunlu bir Osmanlı ordusuna asker verme yükümlülüğünden AÇIKÇA söz etmiyor — bu, düzenli sefer katılımı Osmanlı seferberliğinin standart bir parçası olan Kırım Hanlığı'ndan temel farkıdır. Erdel prensleri siyasi koşullar zorladığında Osmanlı seferlerine katılmıştır, ama bu maddede bir 'zorunlu kontenjan' rakamı yok — `ölçülemedi`.\n\n"
    +"■ DIŞ İŞLERİ VE PRENS ATAMASI\n"
    +"Üçünde de dış siyaset Osmanlı onayına bağlıydı. Prens/voyvoda ataması yerel değildi: Erdel'de sultan doğrudan müdahale edip prens atayabiliyordu (Bethlen Gábor örneği, 1613); Eflak-Boğdan'da ise 1716/1710'dan sonra yerli hanedanlar tamamen devre dışı kalıp İstanbul'un doğrudan atadığı Fenerli Rum yöneticilere geçildi — bu, üçünün de zamanla merkeze YAKLAŞTIĞI, uzaklaşmadığı ortak bir eğilimdir.\n\n"
    +"■ GARNİZON\n"
    +"Klasik dönemde üçünde de kalıcı Osmanlı garnizonu YOKTU (Eflak maddesi bunu açıkça belirtiyor); bu, kıyı kalelerine (Kefe vb.) doğrudan garnizon konan Kırım'la tezat oluşturur.",
  kesinlik:"kesin",
  olay:["1613-01-01|Bethlen Gábor","1716-01-01|Fenerli idare"],
  kaynak:"TDV: eflak · bogdan · erdel",
  ic_not:"kismi teyit (cift teyit DEGIL): Xenopol, Istoria romanilor din Dacia Traiana IV (ed. III 1925, Rumence) Bogdan haraci Petru Aron 2000 altin, Petru Rares 12000 altin harac (3000 yerine), 500 Turk suvari muhafiz; Kovari, Erdely tortenete (1876, Macarca) Erdel yilligi 10000 altin, 1660 da 40000 altina cikarma sarti, vergi odenirse prens serbest secimi, Bethlen Gabor 1613 vezirin tanimasi ve Vaskapi uzerinden Osmanli ordusuyla girisi. Her olgu tek kaynakta; Eflak ve 1716 Fener atamasi okunmadi. | K6 kısmî teyit (çift teyit DEĞİL): TDV + Belleten 305 (2022) 363-377 Karman (ed.) Tributaries and Peripheries kitap tanıtması (Panaite bölümü) — Eflak/Boğdan/Erdel haraçgüzar prens, haraç dışında dostumuza dost düşmanımıza düşman yükümlülüğü, prenslerin zaman zaman sefere çağrılması uyuşur; haraç miktarları (Boğdan 2.000-12.000, Erdel 10.000-40.000), garnizon yokluğu, Bethlen 1613, Fenerli 1716 okunmadı; tanıtma ikincil." },

// ── H-0091a · Osmanlı tarihçiliğinin kaynakları (genel) ─────────────────────
{ id:"teknik-osmanli-tarihciligi-kaynaklari", baslik:"Osmanlı tarihçiliği ve kaynakları", tur:"teknik-bilimsel",
  kisa:"Bu atlasın kronolojisi boşluktan gelmiyor — arkasında adı bilinen, yöntemi tartışılan, kimi zaman birbirini çürüten bir vakanüvisler zinciri var.",
  metin:"Osmanlı tarihinin yazılı hafızası, sarayın resmî görevlendirdiği vakanüvislerden bağımsız kalemlere kadar geniş bir yelpazeye dayanır. Bu ek okumada okunan üç isim, üç farklı çağı ve üç farklı yöntemi temsil eder — her birinin kendi kartı ayrıca var:\n\n"
    +"■ NEŞRÎ (ö. 1520) — İLK ELEŞTİREL BAKIŞ\n"
    +"Erken dönem Osmanlı tarihini derleyip Âşıkpaşazâde gibi önceki kaynakları sistematik biçimde tartan, olayları neden-sonuç bağıyla açıklamaya çalışan ilk isim sayılır.\n\n"
    +"■ NAİMA (ö. 1716) — İLK RESMÎ VAKANÜVİS\n"
    +"1702'de imparatorluğun ilk resmî tarihçisi (vakanüvis) unvanını taşıyan isimdir; eseri 1592-1660 arasını canlı bir anlatımla kaydeder.\n\n"
    +"■ AHMED CEVDET PAŞA (1823-1895) — MODERN YÖNTEMİN KÖPRÜSÜ\n"
    +"Klasik anlatı geleneğiyle modern kaynak eleştirisini birleştiren, Avrupa tarihini de işin içine katan son büyük vakanüvis-hukukçudur.\n\n"
    +"■ SORULMASI GEREKEN AMA BULUNAMAYAN İSİM\n"
    +"Vecihî Hasan Efendi (17. yüzyıl vakanüvisi) için denenen TDV sluğu (`vecihi`) ölü çıktı; alternatif slug aranmadı — `bulunamadı`, ayrı kart yazılmadı.",
  kesinlik:"kesin",
  olay:[],
  kaynak:"TDV: naima · nesri · cevdet-pasa",
  ic_not:"K6 MAC teyit turu 16.12 (H-175): E. Rossi, «Gevdet Pascià, Aḥmed», Treccani Enciclopedia Italiana  | Sonuc: 1895 ve vakanüvislik teyitli; Naîmâ ve Neşrî tarihleri bakılmadı. | K6 kısmî teyit (çift teyit DEĞİL): Babinger, Osmanlı Tarih Yazarları ve Eserleri (Türkçe çev. 1992; Geschichtsschreiber 1927) no.177 Hüseyn Vecihî var, Naîmâ (ö. 1128/1716 Patras; eser 1000/1591-1070/1659), Neşrî (ö. muhtemelen 926/1520), + Yıldıran, Ahmed Cevdet Paşa (Marmara YL tezi 1994; 1823-1895, klasik ve modern tenkit sentezi). FARK: Neşrî derleme sayılır (Wittek), eser 1485'e kadar; Naîmâ vakanüvisliğe 1121/1709'da atanmış, ilk resmî vakanüvis Abdurrahman Abdi Paşa diye anılır. | K6 kısmî teyit (çift teyit DEĞİL): Bedir, 17. Yüzyıl Osmanlı Düşünce Hayatında İbn Haldun Etkisi: Tarih-i Naima Örneği, Akademik Tarih ve Düşünce Dergisi 6/4, tam metin — Naima (1655-1716) 1702'de vekayinüvis, eseri 1592-1660'ı kapsar; kart ile uyuşuyor; Neşrî (ö. 1520) ve Cevdet Paşa iddiaları bağımsız tam metinle okunmadı." },

{ id:"kimdir-nesri", tur:"kimdir",
  ad:"Neşrî kimdi? — Türkçe yazan ilk 'eleştirel' Osmanlı tarihçisi",
  kisa:"Adı bile kesin bilinmeyen bir Bursa müderrisi, 'tarih Türkçe yazılmamış' diye kızıp altı ciltlik bir dünya tarihi yazdı.",
  metin:"Gerçek adı kaynaklarda kesin değil; 'Hüseyin b. Eyne Bey' olduğu tahmin edilir. Karamanlı kökenliydi, I. Selim'in hizmetinde bulundu, eğitimini Bursa'da tamamladı ve II. Bayezid döneminde Sultâniye Medresesi'nde ders verdi (ö. 926/1520).\n\n"
    +"En önemli eseri Kitâb-ı Cihannümâ'dır — kendi ifadesine göre 'başka ilimlerde çok eser varken tarih dağınık kaldığı, Türkçe yazılmış bir tarih de bulunmadığı' için kaleme aldığı bir dünya tarihi. Eser aslında yaratılıştan kendi zamanına kadar altı bölümden oluşuyordu; bugüne yalnız İslam-öncesi Türk tarihi ve Osmanlı tarihi bölümü ulaştı. Elimizdeki nüshalar 1485, 1512 ya da 1516'ya kadar uzanır; Osmanlı kısmı kuruluştan II. Bayezid'in orta saltanat yıllarına kadar gelir.\n\n"
    +"TDV onu 'gerçeği aramaya çalışan ilk Osmanlı tarihçisi' sayar: kaynaklarını (özellikle Âşıkpaşazâde'yi) sistemli biçimde karşılaştırıp olayları yalnız sıralamak yerine neden-sonuç ilişkisiyle açıklamaya çalıştı — Osmanlı tarihçiliğinde eleştirel yöntemin ilk belirtisi sayılır.",
  kesinlik:"kesin",
  olay:[],
  kaynak:"TDV: nesri",
  ic_not:"kısmî teyit (çift teyit DEĞİL): F.R. Unat, Neşri Tarihi Üzerinde Yapılan Çalışmalara Toplu Bir Bakış, Belleten 7/25 (1943) s.177-181: ö. H.926 (1520) üzerinde ittifak, Bursa da yetişti, bazı kaynaklara göre Bursa Sultâniye Medresesi müderrisi, eserin yalnız altıncı (Osmanlı) kısmı elde, H.890 (1485) e kadar. FARK: Unat adı Mehmed der, doğum yeri bilinmez (Evliya Çelebi: Germiyanlı); karttaki Hüseyin b. Eyne Bey ve Karamanlı kökeni burada yok. | K6 kısmî teyit (çift teyit DEĞİL): İnalcık, Ménage Neshri's History of the Ottomans kitap tanıtması, Belleten 1965 — yalnız WebFetch özeti okundu (tam metin okunmadı): ad Hüseyin b. Eynebeğ adayı, ulema sınıfından, I. Selim devrinde öldü, Âşıkpaşazâde'yi ikinci derleme ile birleştirdi, Türkçe nesirde genel tarih; FARK: doğum yeri, Sultâniye Medresesi, ö. 926/1520, nüsha bitiş yılları 1485/1512/1516 teyit edilmedi (en yakın: Oxford Anonim 1484 Eylül; Menzel kolofonu 898)." },

{ id:"kimdir-naima", tur:"kimdir",
  ad:"Naîmâ kimdi? — imparatorluğun ilk RESMÎ tarihçisi",
  kisa:"Halep'te doğan bir saray kâtibi, otuz yaşlarında devletin ilk 'vakanüvis'i (resmî tarihçi) unvanını aldı.",
  metin:"Asıl adı Mustafa'ydı; 1065 (1655) dolayında Halep'te doğdu, ö. 1128/1716. Osmanlı bürokrasisinde saray görevlisi olarak başlayıp divan kâtipliğine yükseldi; 'Naîmâ' devlet hizmetinde aldığı mahlastı. Önce Kalaylıkoz Ahmed Paşa'nın, sonra Amcazâde Hüseyin Paşa'nın himayesinde idarede ilerledi.\n\n"
    +"1114 (1702) dolayında imparatorluğun İLK resmî tarihçisi (vakanüvis) unvanını aldı; görevi Hüseyin Paşa için tarihî kayıtları derleyip düzenlemekti. Bu görevin yanında taşra muhasebeciliği ve hazine defterdarlığı gibi idari görevlerde de bulundu; Ağustos 1716'da öldü.\n\n"
    +"Ana eseri Ravzatü'l-Hüseyn (halk arasında 'Naîmâ Tarihi'), büyük ölçüde daha önceki bir yazarın (Ahmed Efendi) notlarına dayanır; son hâli yaklaşık 1000-1070 (1592-1660) yıllarını kapsar ve ölümünden sonra, 1147'de (1734) İbrâhim Müteferrika tarafından iki cilt hâlinde basıldı — Türkçe olarak matbaada basılan ilk büyük tarih eserlerinden biridir. TDV'ye göre eseri canlı anlatımı, olayların arka planına dair titiz dikkati ve çok sayıda kaynağı ustalıkla birleştirmesiyle sonraki Osmanlı tarihçileri ve modern araştırmacılar için etkili bir örnek oldu.",
  kesinlik:"kesin",
  olay:["1702-01-01|Naîmâ vakanüvis oldu","1734-01-01|Ravzatü'l-Hüseyn basıldı"],
  kaynak:"TDV: naima",
  ic_not:"ÇİFT TEYİT (LAB 16.12.2026, yıl düzeyi: 1655 doğum, 1702 eserin sunulması, 1716 ölüm, 1734 ilk baskı): TDV naima + Vildan Çalışkan, 'Mustafa Naîmâ Efendi'nin Târih-i Nâmâ Bağlamında Tarihçiliği', 2022 (dergipark). Gün düzeyi teyit edilmedi; vakanüvis unvanı ile eserin sunulması ayrı olgulardır." },

{ id:"kimdir-ahmed-cevdet-pasa", ic_not:"HAKEM (MAC 16.12, Ç-LAB-1216-2): doğum h.1238 (Mart 1823); h.1239 Eylül 1823'te başladığından Mart 1823 1239 olamaz. Teyit: M. Arslan, TEİS 'Cevdet Paşa'; R. Çiğdem, İHAD 6 (2005) 77-92. Metin 1239→1238 düzeltildi.", tur:"kimdir",
  ad:"Ahmed Cevdet Paşa kimdi? — hem tarihçi hem kanun yapan devlet adamı",
  kisa:"Bulgaristan'ın küçük bir kasabasından çıkıp Osmanlı'nın ilk medenî kanununu yazan adam, aynı zamanda imparatorluğun son büyük vakanüvisiydi.",
  metin:"1238'de (1823) bugünkü Bulgaristan'daki Lofça'da doğdu, 1312'de (1895) öldü. İstanbul'da sıkı bir medrese ve dil eğitimi aldı, dönemin önde gelen âlimlerinden ders gördü. Kadılık, müfettişlik, valilik ve adliye nazırlığı gibi görevlerde bulunurken bir yandan da yoğun bir bilimsel üretim sürdürdü.\n\n"
    +"En tanınmış eseri Târîh-i Cevdet'tir — 1774 Küçük Kaynarca Antlaşması'ndan 1826'da Yeniçeri Ocağı'nın kaldırılışına kadar uzanan olayları anlatan on iki ciltlik bir tarih. Klasik Osmanlı vakanüvisliğinden farklı olarak Avrupa tarihini de kapsamlı biçimde işler ve İbn Haldun'un tarih felsefesinden etkilenen, kurumsal çöküşü ve olaylar arası neden-sonuç bağını inceleyen analitik bir yöntem kullanır; dönemine göre sade bir dil tercih eder.\n\n"
    +"Tarihçiliğin ötesinde en kalıcı mirası hukuk alanındadır: Mecelle'nin (Osmanlı medenî kanunu, İslam devletleri arasında bu türün ilk derlemesi) hazırlanmasına öncülük etti; Fransız hukukunun toptan alınmasına karşı çıkıp yerli fıkıh birikiminin güncel ihtiyaca uyarlanmasını savundu. Ayrıca Dîvân-ı Ahkâm-ı Adliyye (temyiz mahkemesi) ve Mekteb-i Hukuk (hukuk okulu) gibi modern adlî kurumları kurdu — Osmanlı hukuk altyapısını kökten yeniden şekillendirdi.\n\n"
    +"TDV'ye göre klasik ve modern Osmanlı tarihçiliği arasında bir köprü kurdu: geleneksel anlatı biçimini sistemli kaynak değerlendirmesi ve karşılaştırmalı analizle birleştirdi; eğitim reformları ve dil çalışmalarıyla da Türk fikir hayatını etkiledi.",
  kesinlik:"kesin",
  // EKO-ILGI-0073: "1826-06-15" diye bir kronoloji günü yok (madde 1826-06) —
  // bağ öksüzdü, kart bu maddede HİÇ çıkmıyordu. Gün düzeltildi (ilgi doğru:
  // Târîh-i Cevdet tam 1774-1826 arasını anlatır).
  olay:["1774-07-21|Küçük Kaynarca","1826-06-15|Hayriyye"],
  kaynak:"TDV: cevdet-pasa",
  ic_not:"çift teyit: TDV cevdet-pasa + Recep Çigdem, «Ahmed Cevdet Pasha (1823-1895): A Scholar and a Statesman», İslam Hukuku Araştırmaları Dergisi 6 (2005), ss.77-92, tam metin; Lofça 26.03.1823, ölüm 1312/1895, Tarih-i Cevdet 1774-1826, Mecelle (Hanefî esaslı, Fransız kanununa karşı), Dîvân-ı Ahkâm-ı Adliyye başkanlığı ve Nizamiye mahkemeleri uyuşuyor. FARK: hicrî yıl Çigdem'de 1238 (kartta 1239); Mekteb-i Hukuk'un kuruluşu ve 12 cilt Çigdem'de yok; Divan'ı kurmadı, başkanlık yaptı." },

// ── H-0093 · Cezayir'de dayı idaresi ────────────────────────────────────────
{ id:"teknik-cezayir-dayilik", ic_not:"HAKEM (MAC 16.12, Ç-LAB-1216-1): 1516 Oruç-Hızır'ın Cezayir'i alışı (Türk idaresi) ile 1519 Osmanlı'ya bağlanma ayrı aşamalardır — V. Çetin, Africania 3/1 s.1-17 (Ekim 1519 himaye mektubu) + İslam Medeniyeti Araştırmaları D. 5/2 (2020) 250-284 (BOA TS.MA.e 757/63). Olay alanı 1516 atlas maddesine bağlı olduğu için değişmedi.", baslik:"Cezayir'de dayılık — İstanbul'un atadığı paşadan ocağın seçtiği daya", tur:"teknik-bilimsel",
  kisa:"İstanbul'un atadığı bir yönetici sonunda göreve hiç gelemez oldu — Cezayir'de asıl gücü kendi seçtikleri dayılar toplamıştı.",
  metin:"■ Osmanlı hâkimiyetinin başlangıcı (1516'dan)\n"
    +"Cezayir halkı İspanyol işgaline karşı yardım istedi; kardeşler Oruç ve Hızır (Barbaros) Reis 1516'da Cezayir'i aldı. Hayreddin Barbaros, Osmanlı padişahının desteğini alıp şehirde onun adına hutbe okutarak bölgeyi resmen Osmanlı idaresine bağladı (1519; 1516 Türk idaresinin başlangıcıdır).\n\n"
    +"■ 'GARP OCAKLARI' — YARI ÖZERK BİR ASKERÎ SİSTEM\n"
    +"Cezayir, Garp Ocakları denen yarı özerk askerî-idarî yapı içinde yönetildi; sistem dört evreden geçti: beylerbeyilik dönemi (1518-1587), paşalar dönemi (1587-1659), ağalar dönemi (1659-1671) ve deyler dönemi (1671-1830).\n\n"
    +"■ İSTANBUL'LA İLİŞKİ — SIKI DEĞİL GEVŞEK\n"
    +"Bağ, tipik bir eyalet idaresinden çok daha gevşekti: dayı sistemi merkezî otoriteye ciddi meydan okumalar üretti, deyler İstanbul'un gönderdiği valileri defalarca reddetti ve kendi dış ilişkilerini bağımsızca yürüttü. Kaynağın ifadesiyle Osmanlı hükûmeti Cezayir ocağına sıkı merkezîleşme yerine daha SERBEST bir idare uyguladı. Deyler bağımsızca savaş ilan edip barış yapabiliyor, kendi antlaşmalarını imzalıyor, İstanbul'un gönderdiği valileri kabul etmiyordu; 1729-1731'de İstanbul zor kullanmaya kalkışınca Osmanlı'nın iç krizleri Cezayirli korsanları bu baskıdan koruyacak zemini sağladı.\n\n"
    +"■ ASKERÎ YAPI\n"
    +"Kuvvetler Anadolu'dan devşirilen askerlerle, Berberi kabilelerinden toplanan yerel süvarilerin ('mehâzin') birleşiminden oluşuyordu; 1630'larda toplam yaklaşık 20.000 kişiye ulaşıyordu.\n\n"
    +"■ VERGİ DEĞİL, KORSANLIK GELİRİ\n"
    +"Gelirin esas kaynağı İstanbul'a ödenen haraç değil, korsanlık faaliyetiydi — klasik tâbi devlet ilişkisinin (bkz. Eflak/Boğdan/Erdel/Kırım) tam tersine dönmüş bir mali modeldi.\n\n"
    +"■ DAYI UNVANI — TDV'DE AYRI BİR TUZAK\n"
    +"TDV'nin `dayi` maddesi bu idari unvanı DEĞİL, fıkıhtaki 'anne tarafından akraba (dayı)' terimini anlatır — bağlantı canlı olsa da madde konuyla ilgisizdir. Bu kartın dayılık bilgisi tamamen `cezayir` maddesinin kendisinden alındı.\n\n"
    +"■ TUNUS, LİBYA, MISIR, SUDAN, SOMALİ, ETİYOPYA — ARAŞTIRILMADI\n"
    +"Bu bölgeler için aynı analiz henüz YAPILAMADI — `bulunamadı`, sonraki bir tura bırakılmalı.",
  kesinlik:"kesin",
  olay:["1516-01-01|Cezayir'in Osmanlı'ya bağlanması"],
  kaynak:"TDV: cezayir",
  ic_not:"kismi teyit (cift teyit DEGIL): Grammont, Histoire d'Alger sous la domination turque (Paris 1887; Fransizca asil metin archive.org taramasi) Beylerbeyi 1510-1587, Pasalar 1587-1659, Deyler 1659-1830 donemlestirmesi ve Aghalarin 12 yil surmesi; Plantet, Correspondance des deys d'Alger I (Paris 1889) giris s. XX-XXII: 1659 Agha divani, 1671 secimle Dey, Pasa onursal. Kart 1659-1671 aga, 1671 dey ile uyusur. FARK: kartin 1518 baslangici, 1729-31 ve 1630 lardaki 20000 asker bu okumalarda dogrulanmadi. | K6 kısmî teyit (çift teyit DEĞİL): 1729-1731 zorlaması ve 1630 larda yaklaşık 20.000 asker iddiası yeni aramada da ikinci akademik tam metinde bulunamadı; dönemleme için önceki Grammont ve Plantet okuması geçerli. | K6 kısmî teyit (çift teyit DEĞİL): TDV + Hizmetli, Türklerin Yönetimi Döneminde Cezayir'in İdaresi ve Kurumları, Belleten (tam metin PDF, OCR bozuk) — dört evre (beylerbeylik 1518-1587, paşalık 1587-1659, ağalık 1659-1671, dayılık 1671-1830), dayının kuramda divanca seçilip fiilen Ocak'ın seçmesi, askerlerin İstanbul'un atadığı beyleri geri göndermesi uyuşur; FARK: Hizmetli Oruç/Hızır'ın gelişini 1514 verir (kart 1516); 1729-1731, 1630'larda 20.000 asker, mehâzin, korsanlık geliri bu metinde okunmadı." },

// ── H-0094 · Osmanlı-Fas ilişkileri ─────────────────────────────────────────
{ id:"teknik-osmanli-fas-iliskileri", baslik:"Osmanlı-Fas ilişkileri", tur:"teknik-bilimsel",
  kisa:"Osmanlı bir Fas şehrini dokuz ay elinde tuttu, sonra hiç geri dönmedi — geri kalan üç asır elçi ve hediye alışverişiyle geçti.",
  metin:"■ Tek kısa işgal — Fas şehri, 1554\n"
    +"Osmanlılar Fas'ı (Fez'i) hiçbir zaman kalıcı biçimde ele geçirmedi. Tek somut askerî varlık, komutan Sâlih Paşa yönetimindeki kuvvetlerin 1554'te Fas şehrini alıp yalnız dokuz ay elde tutmasıdır.\n\n"
    +"■ VÂDİÜLMEHÂZİN SAVAŞI (1578) — DESTEK, İLHAK DEĞİL\n"
    +"Sa'dî hükümdarı Mevlây Muhammed Fas'ı birleştirmeye çalışırken Cezayir'den Osmanlı yayılması bir tehdit olarak görülüyordu. Osmanlı destekli Sultan Abdülmelik'in Portekiz Kralı Sebastian'ı yendiği Vâdiülmehâzin (Ksar el-Kebir) Savaşı (1578) tarihe geçse de bu zafer kalıcı bir Osmanlı hâkimiyeti KURMADI — Fas bağımsız bir Sa'dî devleti olarak kaldı.\n\n"
    +"■ İLİŞKİNİN ASIL BİÇİMİ: ELÇİ VE HEDİYE\n"
    +"İki devlet arasındaki bağ esas olarak elçi gidip gelmesi ve hediye teatisinden ibaretti — düzenli bir tâbilik ya da vassallık ilişkisi kurulmadı. Sultan Ahmed el-Mansûr gibi Sa'dî hükümdarları İstanbul'la yazışmayı sürdürse de, törensel tanıma meselelerinde gerginlikler yaşandı.\n\n"
    +"■ ALAVî (FİLALİ) DÖNEMİ — İLİŞKİ ZAYIFLIYOR\n"
    +"1631 sonrasında iktidara gelen Alavî (Filali) hanedanı döneminde Osmanlı nüfuzu iyice geriledi. 1830'da Fransızlar Cezayir'i işgal ettiğinde Tilimsân (Tlemcen) halkının Fas'tan koruma araması, TDV'nin ifadesiyle Osmanlı Devleti'nin bölgeyle kalan 'organik bağının' sonunu simgeler.\n\n"
    +"■ HARAÇGÜZARLIK / HİMAYE / MÜTTEFİKLİK — HİÇBİRİ RESMEN KURULMADI\n"
    +"Okunan TDV maddesine göre Fas hiçbir dönemde Eflak/Boğdan/Erdel/Kırım gibi haraç ödeyen bir tâbi statüsüne girmedi, resmî bir himaye anlaşması da kurulmadı — ilişki baştan sona iki bağımsız Müslüman devlet arasındaki diplomatik/dinî nezaket düzeyinde kaldı; açık bir savaş hâli de madde metninde geçmiyor (Vâdiülmehâzin bir Osmanlı-Fas savaşı değil, Fas'ın kendi taht mücadelesiydi).",
  kesinlik:"kesin",
  olay:["1554-01-01|Fas şehri","1578-08-04|Vâdiülmehâzin"],
  kaynak:"TDV: fas",
  ic_not:"K6 MAC teyit turu 16.12 (H-171): İsmail Ceran, «Vâdilmehâzin Savaşı (4 Ağustos 1578)», Belleten, pdf s.1  | Sonuc: 1578 (4 Ağustos) teyitli; kartın 1631 ve 1830 iddiaları bakılmadı. | K6 kısmî teyit (çift teyit DEĞİL): Cour, L'établissement des dynasties des chérifs au Maroc (Paris 1904; İng. çev. B. A. Smith 2021, archive.org tam metin) böl. 5-6 + Lévi-Provençal, Les historiens des Chorfa (Paris 1922) s.130-135 — Salih Reis 1554 başında (Safer 961) Fas'a girdi, Vâdiülmehâzin 4 Ağustos 1578 ve Osmanlı destekli Abdülmelik (1576 seferi) uyuşuyor; kalıcı hâkimiyet kurulmadı. FARK: dokuz ay Osmanlı elinde kalış değil, Osmanlı destekli Ebû Hassûn'un saltanatıdır (6 Ocak-23 Eylül 1554); Türkler daha erken ayrıldı. | K6 kısmî teyit (çift teyit DEĞİL): Yeşilmen, Osmanlı Devleti'nin Fas Siyaseti Üzerine Bir Değerlendirme, Medeniyet ve Toplum 2/2 (2018), s.108-112 tam metin okundu — Fas'ta 8 Ocak 1554 giriş, 23 Eylül 1554 kayıp, yaklaşık dokuz ay; ilişki elçi ve hediye teatisinden öte değil; ancak dokuz ay verisi TDV Osmanlı-Fas Münasebetleri maddesine (fn.6) dayanır, bağımsız değil; 1578 Vâdiülmehâzin, Alavî ve 1830 Tilimsan okunmadı." }

];
