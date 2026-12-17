// ============================================================================
// EK OKUMA — OSMANLI KURUMLARI 2 (DALGA-0066, EKO-KURUM2 oturumu)
// ============================================================================
// Yazan: EKO-KURUM2 (Sonnet) · 17 Eylül 2026 · paket 0066, maddeler H-0014 H-0016
//
// 🔴 AD ALANI (CLAUDE.md §7): bu dosya YALNIZ window.EKOKUMA_KURUM2 tanımlar.
//    Yükleyici satırı (`_EKOKUMA_DOSYA_ADLARI`) 1.MURAT ekleyecek — bu oturum
//    js/ dosyasına dokunmadı.
//
// ŞEMA: data/ekokuma_kurum.js ile BİREBİR — { id, tur, kisa, metin, kesinlik,
// olay, kaynak }. `olay:` alanındaki tarihler TDV metninden — atlasın kendi
// verisinden DEVŞİRİLMEDİ (§4).
//
// KAYNAK YÖNTEMİ — CLAUDE.md §4 ("atlas referans değildir") ve kırmızı çizgi.
// Her slug önce WebSearch ile doğrulandı (TDV canlı sonuç döndü mü), sonra
// WebFetch ile gövdesi okunup ÖZETLENDİ — metin KOPYALANMADI (alıntılar en
// çok 15 kelime, tırnak içinde).
//   Kullanılan sluglar: muhendishane-i-bahri-i-humayun · vergi · cizye
//
// 🔴 H-0014'te KAYNAĞIN KENDİSİ İKİ TARİH VERİYOR (CLAUDE.md §4⑥ "kaynak
// bazen uyarı vermez, kendiyle çelişir" — bildirilmesi taraf seçmekten
// değerli): Fransız arşiv belgelerine göre 29 Nisan 1775, Osmanlı hicrî
// kaydına göre Cemâziyelevvel 1189 (yaklaşık Temmuz 1775) — iki ay farklı.
// İkisi de metinde AÇIKÇA yazıldı, tercih yapılmadı.
//
// H-0016 için `olay:` alanı 1775-06-01 tarihiyle data/olaylar_ek14.js'teki
// "Esham sisteminin ihdası" maddesine bağlanıyor (şartnamenin istediği gibi);
// cizyenin 1856'da kaldırılışı TDV metninde GÜN vermiyor, §4 gereği
// YYYY-01-01 yazıldı.
// ============================================================================
window.EKOKUMA_KURUM2 = [

// ── H-0014 · Mühendishâne-i Bahrî-i Hümâyun (1775) ──────────────────────────
{ id:"teknik-muhendishane-i-bahri-i-humayun", tur:"teknik-bilimsel",
  // UYGULA-KART-0930: soru/baslik/ad yoktu ve EKOBASLIK_ONERI'de satırı yoktu ⇒ satır başlığı BOŞ basılıyordu.
  baslik:"Mühendishâne-i Bahrî-i Hümâyun (1775): Çeşme'den doğan ilk modern okul",
  kisa:"Çeşme'de yanan bir donanmanın külünden bir okul doğdu — ilk müdürü Osmanlı değil, Macar asıllı bir Fransız baronuydu.",
  metin:"■ Niçin kuruldu\n"
    +"1768-1774 Osmanlı-Rus savaşındaki teknik yetersizlikler ve özellikle 1770 Çeşme baskınının donanmayı neredeyse yok etmesi, eğitimli denizci subay ihtiyacını açıkça ortaya koydu. Mühendishâne-i Bahrî-i Hümâyun bu ihtiyaca cevap olarak I. Abdülhamid döneminde, Sadrazam Derviş Mehmed Paşa'nın üçüncü sadâreti sırasında kuruldu.\n\n"
    +"■ İKİ AYRI TARİH — KAYNAK KENDİ İÇİNDE ÇELİŞİYOR\n"
    +"TDV maddesi kuruluşu iki farklı tarihle veriyor ve ikisini de uzlaştırmıyor: Fransız arşiv belgelerine göre açılış 29 Nisan 1775; Osmanlı kaydına göre ise Cemâziyelevvel 1189 (aşağı yukarı Temmuz 1775) — yaklaşık iki aylık bir fark var. Bu kart ikisini de aktarıyor, taraf tutmuyor.\n\n"
    +"■ İLK KADRO — VE BİR BARON\n"
    +"İlk müdür, daha önce Osmanlı hizmetinde topçu ıslahatıyla tanınan Macar asıllı Fransız Baron de Tott'tu. İlk öğrenciler eski kaptanlardan ve yüksek rütbeli memurların çocuklarından seçildi; ilk matematik hocası Gilles Jean-Marie Brazzer de Kermovan, ilk başhoca ise Cezayirli Seyyid Hasan Bey'di (Rus savaşı yüzünden bir yıl içinde kaptan olarak ayrıldı, 1787'de idam edildi).\n\n"
    +"■ MÜFREDAT: MATEMATİKTEN DENİZ MÜHENDİSLİĞİNE\n"
    +"Eğitim başlangıçta ağırlıklı olarak matematikti; Cezayirli Gazi Hasan Paşa'nın isteğiyle deniz mühendisliği, geometri ve coğrafyaya kaydırıldı. 1190'da (1776) bir nizamnâme hazırlanıp on talebe kaydedildi.\n\n"
    +"■ FRANSIZ MÜHENDİSLER\n"
    +"1198'de (1784) Halil Hamîd Paşa'nın sadâretinde okul yeniden düzenlendi, kadroya Lafitte-Clavé ve Monnier gibi Fransız mühendisler katıldı. Jacques Balthazar Brun 1793-1798 arası gemi inşası bölümünü kurup yönetti; Benoît gemi inşası derslerini, Parale uygulamalı dersleri üstlendi. Osmanlı hocaları arasında Seyyid Osman, Gelenbevî İsmâil, Palabıyık Mehmed, Ali Bahar, Mehmed Sâlih, Kasabbaşızâde İbrâhim ve Mehmed Rûhuddin Efendi sayılıyor.\n\n"
    +"■ 1195 → ADI DEĞİŞTİ, 1210 → İKİYE BÖLÜNDÜ\n"
    +"1195'te (1781) okul Mühendishâne-i Tersâne-i Âmire adını aldı. 1210'da (1795) kara mühendisliği eğitimi ayrılıp Mühendishâne-i Berrî-i Hümâyun adıyla ayrı bir kurum kuruldu — deniz ve kara mühendisliği o tarihten sonra iki ayrı okuldu. 1212'de (1797) dersler dört gruba organize edildi: harita-coğrafya, seyr-i sefâin, gemi inşası, istihkâm.\n\n"
    +"■ GERİLEME VE TAŞINMA\n"
    +"1807'de Nizâm-ı Cedîd'in sona ermesiyle eğitim bir süre ihmal edildi. Okul 1830'da Heybeliada'ya taşındı, 1846'da bu taşınma kalıcı hâle geldi.\n\n"
    +"■ TARİHSEL ÖNEMİ\n"
    +"TDV, kurumu Türk eğitim tarihinde 'modern anlamda ilk defa kurulan mektep' olarak nitelendiriyor; bugünkü Deniz Harp Okulu'nun temelini oluşturur.",
  kesinlik:"kesin",
  // UYGULA-KART-0930 (0068/H-0020): "1795-01-01|…ayrıldı" ÖLÜ BAĞDI — o gün
  // mühendishane maddesi yok (1795-01-01'deki 4 madde Arabistan/Balkan/Gürcistan/
  // İran). Berrî'nin açılış maddesi olaylar_ek5.js:304 t:"1795-09-01"; kart
  // metni de ayrılışı 1210/1795 diye anlatıyor ⇒ bağ o maddeye taşındı.
  olay:["1775-04-29|Mühendishâne","1795-09-01|Mühendishâne-i Berrî-i Hümâyun"],
  kaynak:"TDV: muhendishane-i-bahri-i-humayun",
  ic_not:"kısmî teyit (çift teyit DEĞİL): Beydilli (İstanbul Tarihi PDF): Mühendishane adı 1781 sonrası, açılış 29 Nisan 1775 Tott nezareti Kermovan idaresi (cevaba göre). FARK: Beydilli kartın kaynağıyla aynı yazar olabilir, bağımsız sayılmaz; 1210 bölünmesi okunmadı. | K6 kısmî teyit (çift teyit DEĞİL): TDV (Beydilli) + Kaçar, Tersâne Hendesehânesi'nden Bahriye Mektebi'ne, Osmanlı Bilimi Araştırmaları IX/1-2 (2007-08) tam metin — açılış 29 Nisan 1775, Derviş Mehmed Paşa 3. sadâreti, Kermovan, Seyyid Hasan, 1784 Halil Hamid/Lafitte-Clavé/Monnier, Le Brun 1793, Heybeliada 1830 uyuşur. FARK: Kaçar'da okul Tott nezaretinde Kermovan idaresinde açıldı (Tott «ilk müdür» değil); Heybeliada 1830 sonra 1838 Kasımpaşa, kalıcı 1845." },

// ── H-0016 · Osmanlı vergi sistemi ──────────────────────────────────────────
{ id:"teknik-osmanli-vergi-sistemi", baslik:"Osmanlı vergi sistemi — şer'î ve örfî vergiler", tur:"teknik-bilimsel",
  kisa:"Bir reayanın ne kadar vergi ödeyeceği önce dinine, sonra oturduğu yere bakardı — imparatorluk boyunca tek bir vergi cetveli hiç olmadı.",
  metin:"■ İki kategori: şer'î ve örfî\n"
    +"Osmanlı vergileri (tekâlîf) iki ana kümede toplanırdı: tekâlîf-i şer'iyye (İslâmî temelli — zekât, öşür, haraç, cizye) ve tekâlîf-i örfiyye (padişahın kanununa dayalı — avârız, ağnam resimleri, çeşitli rüsûm/resimler). TDV'nin tabiriyle tekâlîf, 'nakdî, aynî ve bedenî yükümlülükleri' kapsardı — yani vergi her zaman para olarak alınmazdı.\n\n"
    +"■ KİM TOPLARDI\n"
    +"Vergi tahsilinde muhassıl, mütesellim, cizyedar, bâcbân gibi görevliler çalışırdı. Tanzimat öncesinde toplama işi çoğunlukla iltizam (vergi çiftçiliği) usulüyle özel kişilere ihale edilirdi — devlet doğrudan toplamak yerine tahsil hakkını satardı (bk. ayrı kart: iltizam sistemi). TDV, bu usulün dönemler boyunca 'zulüm ve suistimal' endişesi yarattığını kaydediyor.\n\n"
    +"■ ÜLKE GENELİNE EŞİT MİYDİ — HAYIR, İKİ EKSENDE FARKLIYDI\n"
    +"Vergi yükü tek bir cetvele bağlı değildi; hem BÖLGEDEN BÖLGEYE hem DİNE göre değişirdi. Gayrimüslimler cizye (kişi başına baş vergisi) öderken Müslümanlar öşür ve haraç öderdi. Tanzimat'ın ilk aşamalarında Hicaz ve İstanbul gibi bazı bölgeler vergi ayrıcalığı taşıyordu — yani coğrafya da belirleyiciydi, yalnız din değil.\n\n"
    +"■ CİZYE — GELİRE GÖRE ÜÇ KADEME\n"
    +"Zimmî (gayrimüslim tebaa) erkeklerden alınırdı; çocuk, kadın, kör, malûl, işsiz ve fakir muaftı. Din adamları başlangıçta muaftı, 1691'den sonra malûller dışında hepsi mükellef sayıldı. Üç gelir kademesi vardı — a'lâ (zengin), evsat (orta hâlli), ednâ (fakir) — ve miktar şer'î dirhem/altınla sabitti: sırasıyla 48/24/12 dirhem ya da 4/2/1 dinar. Esedî kuruşa çevrilince zamanla arttı: 1691'de 9/4,5/2,25 kuruş, 1834'te 60/30/15 kuruşa çıktı. Tahsilatı haraççı/cizyedar yapar, 'defter-i cizye-i gebrân' denen kayıt defterleri her üç yılda bir ('nev-yâfte yılı') teftiş edilirdi.\n\n"
    +"■ CİZYENİN SONU\n"
    +"Cizye 1856 Islahat Fermanı ile kaldırıldı — eşitlik ilkesi gayrimüslimlerin de askerliğe tâbi olmasını gerektirince eski ayrım anlamını yitirdi. Yerine, askerlikten muafiyet karşılığı 'bedel-i askerî' adlı bir ödeme getirildi; bu uygulama 1907'ye kadar sürdü.\n\n"
    +"■ TAHSİL TAKVİMİ\n"
    +"Tanzimat öncesinde tahsilat 'rûz-i hızır' ve 'rûz-i kāsım' diye iki taksite bölünürdü (yaklaşık bahar ve güz). Tanzimat sonrasında ise vergi borcu on iki taksite yayılırken, rüsûmat 'aynen veya bedelen hemen' tahsil ediliyordu — yani nakit vergiyle mal/hizmet vergisi farklı takvimlerde işliyordu.\n\n"
    +"■ ESHAM İLE BAĞI (1775)\n"
    +"Esham, bir vergi TÜRÜ değildi — mukātaa (vergi kaynağı) gelirinin hisselere bölünüp satıldığı bir BORÇLANMA yöntemiydi; Küçük Kaynarca'nın 7,5 milyon kuruşluk tazminat yükü karşısında 1775'te ihdas edildi (1775-06-01). Yani devlet doğrudan vergiyi artırmak yerine, gelecekteki vergi/mukātaa gelirini bugünden nakde çevirdi — bu, klasik tekâlîf sisteminin dışında, ona EK bir mali araçtı.",
  kesinlik:"kesin",
  olay:["1775-06-01|Esham sisteminin ihdası","1856-02-18|Islahat Fermanı"],
  ic_not:"çift teyit: TDV (tekâlîf/cizye) + Koçak 2018 (BOA ve Kâmil Kepeci defterleri). Yalnız CİZYE kısmı teyit edildi: 21 Mart 1691 nişanıyla reform (ruus hesabı), a'lâ/evsat/ednâ 48/24/12 dirhem ya da 4/2/1 dinar; 1691 reformunda din adamlarının (rahip, keşiş, patrik) cizye muafiyetinin kaldırılması; üç yılda bir 'nev-yâfte yılı' genel teftiş; cizyenin 1856 Islahat Fermanı ile kaldırılıp 1907'ye dek bedel-i askerî adıyla sürmesi. Teyit EDİLEMEYEN: 1834'te 60/30/15 kuruş (Koçak'ın tablosu 1829'a kadar okunabildi, 1834 satırı net okunamadı); şer'î/örfî tekâlif sınıflaması, avârız, ağnam, Hicaz/İstanbul ayrıcalığı ve tahsil takvimi. Koçak Tablo 1'de 9/4,5/2,25 kuruşu 1696 satırında gösterir. [k2: Zülfiye Koçak, 'H. 1102 (M. 1690-1691) Tarihli Diyarbekir Eyâleti Cizye Defterinin Tanıtımı ve Tahlili', Türk Tarihi Araştırmaları/TAD 37/63 (2018), s. 219-265 (cizye bölümü yaklaşık s. 225-227). https://dergipark.org.tr/tr/download/article-file/780860]",
  kaynak:"TDV: vergi · cizye" },

// ============================================================================
// EK — DALGA-0068 turu (17-18 Eylül 2026), maddeler H-0020 · H-0014
// Sluglar: muhendishane-i-berri-i-humayun · nizam-i-cedid (ikisi de WebFetch
// ile okundu, kopyalanmadı). H-0014 numarası DALGA-0066'daki H-0014'ten
// FARKLI bir maddedir — her dalga kendi H-numarasını sıfırdan verir.
// ============================================================================

// ── H-0020 · Mühendishânelerin sonraki hayatı ───────────────────────────────
{ id:"teknik-muhendishane-ardil-okullar", tur:"teknik-bilimsel",
  // UYGULA-KART-0930: soru/baslik/ad yoktu ve EKOBASLIK_ONERI'de satırı yoktu ⇒ satır başlığı BOŞ basılıyordu.
  baslik:"İki mühendishanenin sonraki hayatı: İTÜ, Harbiye ve Deniz Harp Okulu",
  kisa:"İki mühendishaneden biri bugünkü bir üniversitenin, öteki bugünkü bir harp okulunun ilk çekirdeği oldu — ve ikisi de aynı Nizâm-ı Cedîd rüzgârından doğdu.",
  metin:"■ Mühendishâne-İ Berrî-İ Hümâyun (1795) — İTÜ'nün ve Harbiye'nin ortak kökü\n"
    +"Deniz mühendishanesinden yirmi yıl sonra, 1210'da (1795) Hasköy'de kara mühendisleri yetiştirmek için kuruldu; TDV'nin kendi ifadesiyle 'Nizâm-ı Cedîd'in en önemli kurumlarından biri'ydi. İlk hocalar tamamen Türk'tü — başlarında Abdurrahman Efendi vardı, yabancı öğretmen YOKTU; 1801'de ihtida etmiş bir İngiliz mühendis (Selim/Bailey adıyla anılan) kadroya katıldı. Müfredat istihkâm, harita/arazi ölçümü (kadastro), topçuluk ve diferansiyel-integral hesaba kadar uzanan ileri matematik, ayrıca Fransızca ve Arapça dersleriydi.\n\n"
    +"■ BERRÎ'NİN ZİKZAKLI YOLU\n"
    +"1806'da Eyüp'e taşındı ve bağlı olduğu askerî birlikten ayrıldı; 1808'de eski Hasköy binasına döndü. 1826-1839 arası ihmal edilen bir dönem yaşadı, II. Mahmud'un ıslahatlarıyla yeniden canlandırıldı. 1883'te ona bağlı olarak Hendese-i Mülkiyye Mektebi (sivil mühendislik okulu) açıldı, 1908'de ayrı bir sivil mühendislik mektebi kuruldu. 1928-1944 arası çeşitli eğitim reformlarından geçti.\n\n"
    +"■ İKİ AYRI SONUÇ, TEK KÖK\n"
    +"TDV bu kurumu 'İstanbul Teknik Üniversitesi'nin ilk çekirdeği' olarak tanımlıyor — İTÜ resmen 1944'te bu miras üzerine kuruldu. Aynı madde ayrıca Mühendishâne-i Berrî'nin 'Harp Okulu'nun da ilk çekirdeğini oluşturduğunu' belirtiyor — yani TEK bir 1795 kurumu, biri sivil (İTÜ) biri askerî (Harbiye/Kara Harp Okulu) iki ayrı köke dallandı.\n\n"
    +"■ MÜHENDİSHÂNE-İ BAHRÎ-İ HÜMÂYUN (1775) — DENİZ HARP OKULU'NUN KÖKÜ\n"
    +"1775'te kurulan deniz mühendishanesi (bk. ayrı kart) 1195'te (1781) Mühendishâne-i Tersâne-i Âmire adını aldı, 1210'da (1795) Berrî'den ayrılıp yalnız deniz eğitimine odaklandı, 1830'da Heybeliada'ya taşındı ve 1846'da bu taşınma kalıcı oldu. TDV bu kurumu bugünkü Deniz Harp Okulu'nun temeli sayıyor.\n\n"
    +"■ ORTAK DESEN\n"
    +"İki mühendishane de aynı krizden (1768-1774 Rus savaşı, 1770 Çeşme) doğdu, aynı reform paketinin (Nizâm-ı Cedîd, bk. ayrı kart) parçasıydı ve ikisi de defalarca ad/bina değiştirerek 19. yüzyılı aştı — kesintisiz değil, ama KOPMADAN 20. yüzyıla ulaştı.",
  kesinlik:"kesin",
  // EKO-ILGI-0073 (M-4837/c1): "1944-01-01|İstanbul Teknik Üniversitesi" bağı
  // KALDIRILDI — atlasın kapsamı 1281-1923, o tarihe hiçbir zaman madde gelmeyecek
  // ve kapsam dışı bir güne bağ kurmak öksüzlüğü KALICILAŞTIRIR. Okulun bugünkü
  // ardılı bilgisi kartın METNİNDE duruyor, bağ olarak durmasına gerek yok.
  // 🔴 29 Eylül 2026 — BU KART HİÇBİR MADDEYE BAĞLANMIYORDU (GLM-C bulgusu,
  // sınıf `gun_var_ayirt_etmedi`). Eski değer:
  //   ["1795-01-01|Mühendishâne-i Berrî-i Hümâyun kuruldu",
  //    "1883-01-01|Hendese-i Mülkiyye Mektebi açıldı"]
  // `_ekBagEslesir` (app.js:10686) GÜNÜ BİREBİR, ayırt ediciyi ALT DİZGİ
  // olarak arar. Ölçüldü: 1795-01-01'de 4 madde var (Arabistan · Balkan ·
  // Gürcistan · İran) ve HİÇBİRİ mühendishane değil; 1883-01-01'de 1 madde
  // var (Doğu Afrika) ve o da değil. Yani günler yanlıştı — ayırt edici değil.
  // GERÇEK maddeler kronolojide VARDI, başka günde:
  //   olaylar_ek14.js 1793-07-14 b:"Mühendishâne-i Berrî-i Hümâyun'un
  //     inşaatına başlanması" — kendi metni: "Bina Eylül 1795'te tamamlanarak
  //     eğitime açıldı", yani kartın anlattığı 1795 açılışı BU maddenin içinde
  //   olaylar_kronoeksik_0921.js 1883-11-03 b:"Hendese-i Mülkiyye Mektebi'nin
  //     kuruluşu" — kartın ikinci olayının TAM karşılığı
  // ⇒ Tarih UYDURULMADI; iki gün de kronolojiden OKUNDU. Ayırt ediciler
  //   başlıkların kesme işareti taşımayan parçası seçildi (normalleştirme
  //   kenar durumuna girmemek için).
  // UYGULA-KART-0930 (0068/H-0020): şikâyet edilen açılış maddesi
  // (olaylar_ek5.js:304, 1795-09-01) hiçbir karta bağlı değildi — eklendi.
  olay:["1793-07-14|Mühendishâne-i Berrî-i Hümâyun","1795-09-01|Mühendishâne-i Berrî-i Hümâyun","1883-11-03|Hendese-i Mülkiyye Mektebi"],
  "ic_not": "k1 TDV muhendishane-i-berri/bahri + k2 (İTÜ 2020-lerin makalesi + Sisad 2025). Teyit edilen: Berrî'nin 1795'te (Selim III, Nizâm-ı Cedîd) Hasköy'de kurulması, 1808 kanunnâmesi, 1883 Hendese-i Mülkiyye (arama özeti: Osmanlı Bilimi Araştırmaları makalesi) ve İTÜ/Harp Okulu soyu. ÇELİŞKİ (yıl): kart Bahrî'yi 1775'te (TDV) kurulmuş sayar ve Berrî'yi 'yirmi yıl sonra' diye ona bağlar; İTÜ makalesi Bahrî'yi 1773 (Kasımpaşa; arama özeti 18 Kasım 1773) verir, bir Fransız-arşivli çalışma (arama özeti, okunmadı) 29 Nisan 1775'te Tersâne'de 'Hendese Odası'nı, 1781'de Mühendishâne adını verir. Yani 1773 (Bahrî'nin ilk kuruluşu) ile 1775 (Hendese Odası/TDV) iki ayrı aşama olabilir; kesin hüküm için üçüncü bağımsız kaynak (Belleten 'Heybeliada Bahriye Mektebi' makalesi) okunmadı. Teyit edilmeyen: 1806 Eyüp taşınması, Abdurrahman Efendi, 1801 İngiliz mühtedi, İTÜ'nün 1944 resmî kuruluşu. ÖNERİ: '1775' -> '1773/1775 (kaynaklara göre aşamalar)'; 'yirmi yıl sonra' ifadesi 1795'e göre 20-22 yıl olarak kalır [k2: '1773'den Günümüze İTÜ'de Gemi İnşaatı ve Deniz Teknolojisi Mühendisliği Eğitimi' (İTÜ, DergiPark article-file/1044909): 'III. Mustafa döneminde, 1773 yılında ... Mühendishâne-i Bahrî-i Hümâyûn kurulmuştur' (Çeşme yenilgisi tetikledi); Sisad dergisi 9(2) Temmuz 2025 (DergiPark article-file/4825369): 'Mühendishâne-i Berrî-i Hümâyun 1795 yılında kurulan ... Hasköy', 12 Ocak 1808 Kanunnâme - okundu]",
  kaynak:"TDV: muhendishane-i-berri-i-humayun · muhendishane-i-bahri-i-humayun",
  ic_not:"kısmî teyit (çift teyit DEĞİL): Beydilli (İstanbul Tarihi PDF s.5, s.19): 1808 başlarında eski binaya dönüş; Kara Mühendishanesi başhocası Abdurrahman Efendi (cevaba göre). FARK: Beydilli kartın TDV kaynağıyla aynı yazar, bağımsızlık zayıf; Acar-Bir-Kaçar (Tamânî) farkı sürer. | K6 K6 MAC teyit turu 16.12 (H-178): Özkul, «Başhoca Tâmânîzâde Hüseyin Rıfkı Efendi'nin ... Katkıları», UÜSBD 15/1 (2022), pdf s.2  | Sonuc: 1795-1800 başhoca Abdurrahman Efendi, kart/Beydilli ile uyumlu. | K6 kısmî teyit (çift teyit DEĞİL): TDV (Beydilli) + Acar-Bir-Kaçar, Hendese-i Mülkiye Mektebi, Osmanlı Bilimi Araştırmaları XVII/2 (2016) tam metin — Berrî 1795 Hasköy açılışı, Nizâm-ı Cedîd, Hendese-i Mülkiye 1883 (Berrî'ye bağlı), 1944 İTÜ, 1834 Harbiye uyuşur. FARK: bu makalede Berrî'nin ilk başhocası Hüseyin Rıfkı Tamânî; kart/Beydilli Abdurrahman Efendi der. 1806-08 Eyüp taşınması ve 1908 bu kaynakta doğrulanmadı.k1 TDV muhendishane-i-berri/bahri + k2 (İTÜ 2020-lerin makalesi + Sisad 2025). Teyit edilen: Berrî'nin 1795'te (Selim III, Nizâm-ı Cedîd) Hasköy'de kurulması, 1808 kanunnâmesi, 1883 Hendese-i Mülkiyye (arama özeti: Osmanlı Bilimi Araştırmaları makalesi) ve İTÜ/Harp Okulu soyu. ÇELİŞKİ (yıl): kart Bahrî'yi 1775'te (TDV) kurulmuş sayar ve Berrî'yi 'yirmi yıl sonra' diye ona bağlar; İTÜ makalesi Bahrî'yi 1773 (Kasımpaşa; arama özeti 18 Kasım 1773) verir, bir Fransız-arşivli çalışma (arama özeti, okunmadı) 29 Nisan 1775'te Tersâne'de 'Hendese Odası'nı, 1781'de Mühendishâne adını verir. Yani 1773 (Bahrî'nin ilk kuruluşu) ile 1775 (Hendese Odası/TDV) iki ayrı aşama olabilir; kesin hüküm için üçüncü bağımsız kaynak (Belleten 'Heybeliada Bahriye Mektebi' makalesi) okunmadı. Teyit edilmeyen: 1806 Eyüp taşınması, Abdurrahman Efendi, 1801 İngiliz mühtedi, İTÜ'nün 1944 resmî kuruluşu. ÖNERİ: '1775' -> '1773/1775 (kaynaklara göre aşamalar)'; 'yirmi yıl sonra' ifadesi 1795'e göre 20-22 yıl olarak kalır [k2: '1773'den Günümüze İTÜ'de Gemi İnşaatı ve Deniz Teknolojisi Mühendisliği Eğitimi' (İTÜ, DergiPark article-file/1044909): 'III. Mustafa döneminde, 1773 yılında ... Mühendishâne-i Bahrî-i Hümâyûn kurulmuştur' (Çeşme yenilgisi tetikledi); Sisad dergisi 9(2) Temmuz 2025 (DergiPark article-file/4825369): 'Mühendishâne-i Berrî-i Hümâyun 1795 yılında kurulan ... Hasköy', 12 Ocak 1808 Kanunnâme - okundu]" },

// ── H-0014 (DALGA-0068) · Nizâm-ı Cedîd ─────────────────────────────────────
{ id:"teknik-nizam-i-cedid", tur:"teknik-bilimsel",
  // UYGULA-KART-0930: soru/baslik/ad yoktu ve EKOBASLIK_ONERI'de satırı yoktu ⇒ satır başlığı BOŞ basılıyordu.
  baslik:"Nizâm-ı Cedîd (1792-1807): sebebi, içeriği, direnişi ve sonu",
  kisa:"Bir ordu savaş meydanında değil, oy birliğiyle ateşkes isteyerek yenildiğini kabul etti — ve o toplantıdan bütün bir reform çağı doğdu.",
  metin:"■ Sebep — Şumnu'daki oy birliği\n"
    +"1787-1792 Osmanlı-Rus/Avusturya savaşındaki ağır yenilgiler ve Ziştovi (Avusturya ile) Antlaşması, ordunun ve devlet erkânının kurumsal zaafını açıkça ortaya koydu. Ordu ve idare üst kademesi 11 Ağustos 1791'de Şumnu'da toplanıp savaşa devam edilemeyeceğine OY BİRLİĞİYLE karar verdi — III. Selim'i kapsamlı bir ıslahat programına iten doğrudan dönüm noktası budur.\n\n"
    +"■ İÇERİK — SİVİL VE ASKERÎ HER ŞEYİN YENİDEN DÜZENLENMESİ\n"
    +"Nizâm-ı Cedîd (1792-1807) Avrupa disiplininde eğitilmiş yeni bir ordunun kurulmasını, bu ordunun masrafını karşılamak için ayrı bir hazine olan İrâd-ı Cedîd'in açılmasını, Mühendishâne-i Berrî-i Hümâyun'un (1795) kurulup Mühendishâne-i Bahrî-i Hümâyun'un (1775) ıslah edilmesini, mühendishaneye bağlı bir matbaanın (1797) açılmasını, İstanbul ve Anadolu'da yeni kışlalar inşasını ve zahire nezaretinin (tahıl idaresi) suistimali önleyecek biçimde yeniden düzenlenmesini kapsadı. Reform kadrosunun başında Sadrazam Koca Yûsuf Paşa ve Mustafa Reşid gibi bürokratlar vardı; ulema tarafında Tatarcık Abdullah Efendi gibi isimler sürece destek verdi.\n\n"
    +"■ DİRENİŞ — 'BİD'AT' VE VERGİ YÜKÜ\n"
    +"Yeniçeriler, geleneksel askerî zümreler ve muhafazakâr çevreler reformu bid'at (dine aykırı yenilik) ve 'Avrupalılaşma' olarak gördü; taşrada ise yeni orduyu finanse eden ağır vergiler halk tepkisine yol açtı.\n\n"
    +"■ SONUÇ — KABAKÇI İSYANI\n"
    +"25-29 Mayıs 1807'de Kabakçı Mustafa önderliğinde, Şeyhülislâm Topal Atâullah'ın desteğiyle patlak veren isyan Nizâm-ı Cedîd'i lağvetti, III. Selim'i tahttan indirdi ve reform liderlerinin idamıyla sonuçlandı.\n\n"
    +"■ ÖNEM VE ETKİ — YENİLGİ, AMA KALICI ETKİ\n"
    +"Kurumsal olarak çökmesine rağmen Nizâm-ı Cedîd sonraki Tanzimat reformlarına ve II. Mahmud'un kendi yeniden yapılanmasına, özellikle 1826 Vaka-i Hayriye'de (Yeniçeri Ocağı'nın kaldırılışı) zemin hazırladı — II. Mahmud, aynı direnişi bu kez askerî güçle ezerek III. Selim'in yarım kalan programını tamamladı.\n\n"
    +"■ İLGİNÇ AYRINTI — VERGİDEN DEĞİL YENİ BİR HAZİNEDEN\n"
    +"Reformun finansmanı mevcut tekâlif sistemine (bk. ayrı kart: Osmanlı vergi sistemi) ek yük bindirmek yerine AYRI bir hazine (İrâd-ı Cedîd) kurularak sağlandı — yani III. Selim, yeni orduyu eski vergi düzenine dokunmadan, kendi kendine yetecek bir mali yapı içinde finanse etmeye çalıştı.",
  kesinlik:"kesin",
  // UYGULA-KART-0930 (0068/H-0014): şikâyet edilen madde olaylar_ek7.js:129
  // t:"1792-06-01" "Nizâm-ı Cedîd ıslahat programı…" bağlı değildi — eklendi.
  olay:["1791-08-11|Kalas","1792-06-01|Nizâm-ı Cedîd ıslahat","1807-05-25|Kabakçı"],
  ic_not:"çift teyit: TDV (Nizâm-ı Cedîd/III. Selim) + Yıldız 2016 (BOA, Vâsıf, Edîb Efendi mazbatası). Yalnız SEBEP kısmı teyit edildi: 9 Temmuz 1791 Maçin bozgunundan sonra ordudaki ocak ağaları, vezirler ve sivil ricalin savaşa devam edilemeyeceğine oy birliğiyle karar verip III. Selim'in iradesine karşı barış istemesi (padişah önce çok kızdı, sonra mütareke kabul etti); sadrazam Koca Yusuf Paşa'nın emriyle 11 Zilhicce 1205 / 11 Ağustos 1791'de orduda büyük meveret yapılması (kartın '11 Ağustos 1791' günü doğrulandı). Şumnu'nun meveretin yeri olduğu bu kaynakta doğrudan okunmadı (makalede ordunun Şumnu'ya dönüşü anlatılır, ancak 11 Ağustos toplantısının yeri açıkça yazılmamıştır). Teyit EDİLEMEYEN: Nizâm-ı Cedîd'in içeriği (İrâd-ı Cedîd, Mühendishâne 1795, matbaa 1797, kışlalar), direniş, Kabakçı isyanının 25-29 Mayıs 1807 günleri ve Atâullah Efendi'nin rolü. [k2: Aysel Yıldız, 'Osmanlı Tarihinde Bir Ordu Boykotu: Maçin Bozgunu (1791) Akabinde Yaşanan Tartışmalar', Cihannüma Tarih ve Coğrafya Araştırmaları Dergisi 2/2 (Aralık 2016), s. 123-162 (özet ve 'meveret' bölümü). https://dergipark.org.tr/tr/download/article-file/269195]",
  kaynak:"TDV: nizam-i-cedid" }

];
