// ============================================================================
// EK OKUMA — TOPLUM (EKO-TOPLUM, paket 0052, 16 Eylül 2026)
// ============================================================================
// Şartname: oturumlar/DALGA-0052.md — satır "EKO-TOPLUM"
// Maddeler: H-0029 · H-0033 · H-0034 · H-0053 · H-0054 · H-0115 · H-0116 ·
//           H-0117 · H-0118 · H-0119 · H-0120 · H-0121 · H-0127
// Rapor: denetim/EKO-TOPLUM-0916.md (sayıyla, ne kapsandı/ne kapsanmadı).
//
// ── TÜR — hepsi mevcut, yeni tür istenmedi ──────────────────────────────────
// "sebep-sonuc": kurumun DOĞUŞ/DÖNÜM ânı olan kartlar (ekokuma.js'in kendi
// deseni: kurumu somut, tarihli bir olaya oturt). "tartisma": tek bir
// sebep→sonuç çiftine sığmayan, tarihyazımı/karşılaştırma soruları.
//
// ── ALAN SEÇİMİ — "tartisma" kartları `ekKartHtml`in SON ÇARE DALI'na düşer
// (js/app.js, KITA 27'nin M-3719 sonrası ölçtüğü aynı mekanizma): yalnız
// ad/kisa/metin/not/bag/kaynak okunur, ayrı yapısal alan İCAT EDİLMEDİ (D099).
//
// ── OLAY BAĞLANTISI — her `olay:` tarihi data/olaylar_ek*.js'de BİREBİR var
// olan bir `t:` değeri; hepsi node ile canlı veriden PROGRAMATİK doğrulandı.
// Bazı kartlarda kronolojide KARŞILIK YOK — bu kartlarda `olay:[]` ve sebebi
// `not:` alanında "bulunamadı" diye AÇIKÇA yazılı (D107).
//
// ── KAYNAK — TDV gövdeleri WebFetch ile okunarak (CLAUDE.md §4), KENDİ
// CÜMLELERİMLE özetlendi, TDV metni KOPYALANMADI. Atlas hiçbir yerde kaynak
// olarak kullanılmadı (CLAUDE.md §4 "Atlas referans değildir", 13 Eylül).
//
// ── MÜKERRER TARAMASI — yazmadan önce data/merak.js ve data/ekokuma*.js
// tarandı. İKİ ÇAPRAZLIK bulundu ve KARTLAR ONA GÖRE DARALTILDI:
//   ① merak.js "siyasi-evlilikler" (id) zaten hanedan evlilik/çokeşlilik
//      konusunu işliyor → `hanedan-evlilik-cariyelik` kartı FARKLI açıdan
//      (nikah TÖRENİ protokolü ve cariyelik/hürriyet HUKUKU) yazıldı, `bag`
//      alanında çapraz atıf var, üç görüş tekrar edilmedi.
//   ② data/ekokuma.js "ahi-birlikleri-ankara" (id) Ahiliğin Ankara'daki
//      SİYASİ yönetimini anlatıyor → `lonca-esnaf-teskilati` kartı Ahi
//      Evran'ın ESNAF TEŞKİLATLANMASI (lonca/gedik) yönünü anlatır, `bag`
//      alanında çapraz atıf var.
//
// ── KAPSAM DIŞI BIRAKILAN ALT-BAŞLIKLAR — açıkça, "yeni iş icat etme"
// kuralına uyarak TOPLU üretim değil PİLOT yazıldı:
//   H-0029  spor (güreş/cirit/okçuluk/at yarışı) ve içki kültürü ARAŞTIRILMADI
//           bu turda — yalnız kahve + tütün yazıldı.
//   H-0054  yalnız matbaacılık yazıldı; topçuluk/gemicilik/dokumacılık
//           (Feshane kartı tekstile kısmen değiniyor) ARAŞTIRILMADI.
//   H-0034  yalnız mahalle teşkilatı yazıldı, sosyal yaşamın tamamı DEĞİL.
//   H-0033  yalnız tımar/Avrupa feodalizmi karşılaştırması yazıldı.
// Ayrıntı ve gerekçe: denetim/EKO-TOPLUM-0916.md.
// ============================================================================

window.EKOKUMA_TOPLUM = [

// ═══ H-0029 — kahve ve tütün ═══════════════════════════════════════════════

{ id:"kahve-kahvehane-yasagi", tur:"sebep-sonuc",
  kisa:"İstanbul'a gelişinden seksen yıl sonra kahve, bir yangının suçlusu ilan edilip yasaklandı.",
  sebep:{ b:"Kahvenin XVI. yüzyılda Yemen üzerinden Osmanlı topraklarına girmesi ve İstanbul'da hızla yayılan kahvehanelerin bilgin meclisleri kadar 'sapmışların toplanağı' olarak da görülmeye başlanması", t:"1554-06-01" },
  sonuc:{ b:"Cibali'deki bir yangının kahvehanede tütün içenlerden çıktığı iddiasıyla IV. Murad'ın kahve ve tütünü 'bid'at' ilan edip şeyhülislam fetvasıyla bütün kahvehaneleri kapattırması — yalnız Eyüp'te 120 kahve dükkânının yıktırılması", t:"1633-01-01" },
  bag:"TDV'ye göre kahvenin kesin geliş tarihi tartışmalıdır: Kâtib Çelebi 1543'ü, başka kayıtlar kahvehanelerin ilk açılışını 1554-1555'i verir; ama XVI. yüzyılın ilk yarısından kalma kapatma emirleri daha erken bir kullanımı işaret eder. 1633'teki yasak IV. Murad'ın en sert önlemiydi, ama kalıcı olmadı: XVII. yüzyılda devlet resmî toplantılarında kahve sunulmaya başlanınca tüketim yeniden arttı.",
  metin:"Kahvehaneler zamanla iki ayrı türe ayrıldı: mahalle kahvehaneleri ve esnaf kahvehaneleri — bu ikilik Osmanlı toplumsal hayatındaki değişimi de yansıtıyordu. Kahvehane, okuma-yazma bilmeyen halk için haberin, siyasi söylentinin ve edebiyatın (meddah, karagöz) yayıldığı bir kamusal alan işlevi gördü; aynı zamanda devletin gözünde toplanma ve muhalefetin de yeri olarak şüpheyle izlendi.",
  kesinlik:"tartismali",
  zincir:[],
  olay:["1554-06-01"],
  kaynak:"TDV: kahve",
  ic_not:"ÇİFT TEYİT (UMIT 16.12.2026, yıl düzeyi): TDV kahve + Fatma Gül Karagöz, Hacettepe Üniv. İlahiyat Fak. Dergisi 10/2 (2020), s.494-554: Peçevî'ye göre kahve ve kahvehaneler 1554-55 (H.962) tarihinde İstanbul'da görülür; Naîmâ'ya göre Ağustos 1633 yangınından sonra IV. Murad'ın fetva ve 2 Eylül 1633 tarihli ferman ile kahvehaneleri kapattığı anlatılır." },

{ id:"tutun-yasagi-kaldirilmasi", tur:"sebep-sonuc",
  kisa:"Amerika'dan gelen bir bitki, Osmanlı'da otuz yıl boyunca dört ayrı fermanla yasaklandı — ve bir vergiyle resmen kabul edildi.",
  sebep:{ b:"Tütünün Amerika'nın keşfinden sonra Avrupa'ya, oradan Akdeniz üzerinden Osmanlı topraklarına girmesi (yoğun girişi 1598-1606 arası) ve halk arasında hastalık/ölüm artışıyla ilişkilendirilmesi üzerine 1609'da ilk yasak fermanının çıkması", t:"1609-01-01" },
  sonuc:{ b:"1633'te IV. Murad'ın (Cibali yangını bahanesiyle) yasağı en sert biçimde uygulaması; ölümünün ardından (1640) yasağın gevşemesi, 1649'da şeyhülislâm Bahâî Mehmed Efendi'nin mubahlık fetvası vermesi ve nihayet 1688'de devletin tütünü vergiye tâbi tutarak fiilen kabullenmesi", t:"1688-01-01" },
  bag:"1610, 1614 ve 1618'de yenilenen fermanlar yasağın hiçbir zaman tam tutmadığını gösteriyor. Kahve yasağıyla (bkz. 'kahve-kahvehane-yasagi' kartı) aynı 1633 dalgasının parçasıdır, ama tütünün kökeni (Amerika, yeni dünya bitkisi) kahveninkinden (Yemen, eski dünya) tamamen ayrıdır — iki yasağı aynı olay sanmamak gerekir.",
  metin:"Tütün karşıtlığı yalnız dinî/ahlâkî değildi: dönemin hekimleri de dumanın sağlığa zararlı olduğunu savunuyordu. Buna karşılık tütün içimi hızla toplumsal bir alışkanlığa dönüştü ve devlet, yasaklamanın bir işe yaramadığını görünce onu vergilendirmeyi (tömbeki/duhan resmi) tercih etti — bu, Osmanlı'nın bir çok toplumsal alışkanlıkla (kahve dâhil) kurduğu tipik ilişkinin örneğidir: önce yasak, sonra vergi.",
  kesinlik:"tartismali",
  zincir:[],
  olay:["1633-10-01|tütün"],
  kaynak:"TDV: tutun",
  ic_not:"ÇİFT TEYİT (UMIT 16.12.2026, yıl düzeyi): TDV Tütün maddesi + Şenol Saylan, Tütün Kullanımına Mutedil Bir Yaklaşım, Tasavvur Tekirdağ İlahiyat Dergisi 6/2 (2020), 1399-1439 ve Fatma Gül Karagöz, Hacettepe Hukuk Fakültesi Dergisi 10/2 (2020), 494-554 (1609 ilk yasak, 1633 İstanbul yangını sonrası sıkı uygulama, 1649 Bahâî Efendi şeyhülislâmlığı ve mubah fetvası, 1688 vergilendirme). GÜN TEYİTSİZ (UMIT 17.12.2026): 1633-10-01 olayının ay ve günü doğrulanmadı; Karagöz (Hacettepe Hukuk Fakültesi Dergisi 10/2, 2020) yangını Ağustos, fermanı 2 Eylül 1633 verir. || TEK CİDDİ KAYNAK (Emre kararı 22.12.2026): TDV tutun — 23.12 HAVVA sınıflama (okunmadı sözü yan not); gün teyitsiz (düzeltme adayı).", yayin_adayi:true },

// ═══ H-0033 — ekonomi (Avrupa karşılaştırmalı) ═════════════════════════════

{ id:"timar-avrupa-feodalizm-farki", tur:"tartisma",
  ad:"Tımar, Avrupa feodalizmi değildi — peki neydi?",
  kisa:"İkisi de toprak karşılığı asker tutuyordu; ama biri miras geçiyordu, öteki geçmiyordu.",
  metin:"Osmanlı'nın klasik dönem ekonomik-idari temeli tımar sistemiydi: devlet, fethedilen toprağın gelirini doğrudan hazineye almak yerine bir süvariye (sipahi) tahsis eder, karşılığında o sipahi savaş zamanı kendi masrafıyla atlı asker (cebelü) getirirdi. Belgeli ilk izleri Orhan Bey dönemine (XIV. yüzyıl) uzanır; II. Murad dönemi defterleri sistemin ilkelerinin o tarihte tamamen oturduğunu gösteriyor. Yüzeysel benzerliğe rağmen Avrupa feodalizminden temel bir farkı vardı: tımar miras yoluyla geçmezdi — sipahinin ölümünden sonra dirlik devlete döner, yeniden dağıtılırdı, bir Avrupa senyörlüğü gibi hanedan malı hâline gelmezdi. Devlet ayrıca sipahinin köylüyü (reâyâ) zorla çalıştırmasını sınırlamaya, reâyâ haklarını kanunnâmelerle yazılı hâle getirmeye çalıştı. Sistem XVII. yüzyıl sonlarında askerî işlevini yitirmeye başladı (uzun süreli Avrupa savaşlarında piyade/tüfekli ordunun önem kazanması, sipahi süvarisinin göreceli değer kaybetmesi) ve 1827'de resmen tasfiye edildi.",
  bag:"Bu karşılaştırma, Osmanlı ekonomik yapısının Avrupa feodalizmi, sanayi devrimi, aydınlanma, kilise-kral-soylular düzeniyle farkı sorusunu yalnız tek bir eksende — toprak/asker ilişkisinde — cevaplıyor. Kilise-devlet ayrımı, burjuvazi ve sanayi devrimi eksenleri burada işlenmedi.",
  kesinlik:"tartismali",
  olay:["1827-02-01"],
  kaynak:"TDV: timar" },

// ═══ H-0034 — sosyal yaşam (mahalle) ═══════════════════════════════════════

{ id:"mahalle-teskilati-sorumluluk", tur:"tartisma",
  ad:"Osmanlı mahallesinde polis değil, KOMŞU sorumluydu",
  kisa:"Bir olayın zararını bütün mahalle öderdi — devlet gözetimi değil, komşuluk dayanışması işi yürütüyordu.",
  metin:"Osmanlı şehir idaresi merkezî bir polis/belediye teşkilatına dayanmıyordu; günlük düzen mahalle ölçeğinde, sultan fermanıyla atanan imamın sorumluluğundaydı — imam doğum/ölüm/evlilik kaydı tutar, vergiyi dağıtıp toplar, ikamet izni verirdi. Sistemin en çarpıcı yanı kollektif kefaletti: TDV'nin ifadesiyle mahalle halkı birbirine 'müteselsilen kefil'di, bir olayın zararı bütün mahalleye paylaştırılırdı — bu, devlet gözetimi yerine mahalle içi dayanışmayı güçlendiren bir mekanizmaydı. Bu yapı 1820'lere kadar sürdü; nüfus sayımı ve askere alma kontrolünün sıkılaştığı 1827 sonrasında ikili muhtarlık (biri Müslüman, biri gayrimüslim mahalleler için) uygulaması başladı, muhtarlar zamanla güvenlik/belediye konularında imamın önüne geçti ve 1864 Vilâyet Nizamnâmesi mahalleleri en az elli haneli resmî birimler olarak tanımladı.",
  not:"Bu kurumun kesin kuruluş tarihi TDV'de verilmiyor — İslam/Osmanlı şehirlerinde uzun süredir yerleşik bir gelenek olarak anlatılıyor, tek bir kuruluş ânı yok. `olay:` bu yüzden yalnız dönüşüm maddesine bağlandı: 1864 Vilâyet Nizamnâmesi ile muhtarlık ve ihtiyar meclisi düzeni (kronolojide 1864 maddesi). Önceki bağ (1827-02-01) o gündeki 'Tımar sisteminin tasfiyesi' maddesine düşüyordu; mahalleyle ilgisi yoktu.",
  kesinlik:"kesin",
  olay:["1864-06-01|muhtarlık"],
  kaynak:"TDV: mahalle",
  ic_not:"ÇİFT TEYİT (UMIT 16.12.2026, yıl düzeyi): TDV mahalle + Onur Aydoğdu ve Aziz Tuncer, Tanzimat Sürecinin Dönüştürücü Etkisi ve Mahalle Muhtarlıklarının Kurulması (DergiPark article-file/473750): imam mahalleye yerleşenlerin müteselsil sorumluluğunda mahalleye kefil olurdu; muhtarlık 1829'da İstanbul'da kuruldu, gayrimüslim mahallelerde 1864 Vilayet Nizamnamesi'ne kadar eski yöneticiler görevde kaldı." },

// ═══ H-0053 — mehter ════════════════════════════════════════════════════════

{ id:"mehter-yeniceriyle-birlikte-lagvi", tur:"sebep-sonuc",
  kisa:"Ocak topa tutulunca, ordunun üç yüz yıllık davulu da sustu.",
  sebep:{ b:"Padişaha bağlı 'tabl ü alem' mehterlerinin (XVI. yüzyıldan belgeli, sayıları barışta 187-237 arasında, savaşta iki katına çıkan resmî-askerî müzik takımı) mehterbaşı ağa yönetiminde savaşta askeri coşturmak, düşmanı yıldırmak ve barışta 'nevbet vurma' törenini icra etmek üzere teşkilatlanması", t:"1826-06" },
  sonuc:{ b:"II. Mahmud'un Vak'a-i Hayriyye ile Yeniçeri Ocağı'nı kaldırmasıyla tabl ü alem mehterlerinin de lağvedilmesi ve yerine Avrupa bandosu örnek alınarak kurulan Muzıka-yi Hümâyun'un getirilmesi", t:"1826-07-31" },
  bag:"TDV maddesi mehterin ocakla birlikte kaldırılış tarihini veriyor ama II. Mahmud'un kişisel gerekçesini ayrıca işlemiyor — bağlantı Yeniçeri Ocağı'nın kaldırılışı maddesinden (kronolojide iki ayrı gün damgasıyla: 1826-06 ay hassasiyetli, 1826-07-31 gün hassasiyetli) kuruldu.",
  metin:"Mehter, Batı müziğini XIX. yüzyıl Avrupa'sında da etkilemiş bir ihraç ürünüydü ('Türk marşı' modası, Mozart ve Beethoven'ın mehter esinli eserleri) — ama kendi vatanında modernleşme dalgasının ilk kurbanlarından biri oldu; yerini alan Muzıka-yi Hümâyun'un ilk şefi bizzat Giuseppe Donizetti'ydi (besteci Gaetano Donizetti'nin ağabeyi).",
  kesinlik:"kesin",
  zincir:[],
  olay:["1826-06-15|Hayriyye","1826-06-15|Rusya"],
  kaynak:"TDV: mehter" },

// ═══ H-0054 — el sanatları/atölyecilik (yalnız matbaacılık) ════════════════

{ id:"muteferrika-matbaasi-kurulusu", tur:"sebep-sonuc",
  kisa:"Kitap altı ay yerine haftalar içinde çoğaltılabilir hâle geldi — ama yalnız dinî olmayan kitaplar için.",
  sebep:{ b:"İbrahim Müteferrika'nın Osmanlı'da elyazması çoğaltma yönteminin (hattatlık) yavaşlığına karşı, Hollanda'dan getirtilen madenî harflerle ve Viyana'dan tedarik edilen basmacı ustalarıyla ilk Türk matbaasını kurması", t:"1727-07-05" },
  sonuc:{ b:"Matbaanın sağlığında on yedi, ölümünden sonra yedi olmak üzere toplam yirmi dört kitap basması, ama faaliyetin başlangıçta yalnız dinî konular dışındaki eserlerle sınırlandırılması", t:"1727-07-05" },
  bag:"İlk basılan eser 31 Ocak 1729'da tamamlanan 'Vankulu Lugati' adlı sözlüktü — kronolojide matbaanın kendi kuruluş günü kayıtlı, ilk kitabın basım günü ayrıca kayıtlı değil (bulunamadı, uydurulmadı).",
  metin:"Matbaanın etkisi başlangıçta sınırlı kaldı: XIX. yüzyıla, özellikle 1826 sonrasına (Yeniçeri Ocağı'nın kaldırılıp modernleşme adımlarının hızlandığı döneme) kadar yaygınlaşmadı; yüzyılın sonunda İstanbul'da elli dört büyük matbaa faaliyet gösteriyordu. Topçuluk, gemicilik, dokumacılık ve öteki el zanaatları burada işlenmedi.",
  kesinlik:"kesin",
  zincir:[],
  olay:["1727-07-05"],
  kaynak:"TDV: matbaa",
  ic_not:"HAKEM KARARI (UMIT 16.12.2026, Opus hakem, CLAUDE.md Hakemli karar): KALIR - seçilen değer: 1727-07-05 (evâsıt-ı Zilkade 1139, Temmuz başları). Teyit edenler: TDV Müteferrika Matbaası: imtiyaz beratı Evâsıt-ı Zilkade 1139 (1727 Temmuz başları) | TDV Dârüttıbâa: 1139 Zilkade ortaları (1727 Temmuz başları). Karşı/okunmayan: Z. S. Zengin, Belleten 87/309 (2023) dn.6 (BOA HH 1665/56): 29 Zilhicce 1139 (17 Ağustos 1727) / O. Sabev, The Müteferrika Press (De Gruyter açık erişim) indirilemedi; TDV sayfaları 403 (arama özetinden okundu). Gerekçe: Ferman/berat için TDV nin iki ayrı maddesi Zilkade 1139 ortasını verir (tabloda 15 Zilkade 1139 = 3 Temmuz 1727 Gregoryen); Zengin in tek belgesi (HH) başka bir evrak olabilir ve ikinci bağımsız teyidi yok; kart günü kalır, Zengin belgesi ic_notta ayrı belge olarak anılmalı." },

// ═══ H-0115 — şenlikler (sünnet düğünü) ════════════════════════════════════

{ id:"sehzade-mehmed-sunnet-dugunu-1582", tur:"sebep-sonuc",
  kisa:"Elli altı gün süren bir şenlik: bir şehzadenin sünneti, koca bir imparatorluğun gövde gösterisine dönüştü.",
  sebep:{ b:"III. Murad'ın, tek erkek çocuğu olmayan ama devletin en güçlü döneminde tahta geçmiş bir padişah olarak, oğlu Şehzade Mehmed'in (sonradan III. Mehmed) sünnetini imparatorluğun gücünü ve zenginliğini bütün elçilere ve halka gösterecek bir devlet töreni hâline getirmek istemesi", t:"1582-05-29" },
  sonuc:{ b:"Atmeydanı'nda başlayan ve elli altı-elli yedi gün süren, esnaf alaylarının, ateş oyunlarının ve ziyafetlerin yer aldığı, döneminin en görkemli saray kutlaması olarak anılan şenliğin düzenlenmesi", t:"1582-05-29" },
  bag:"Bu tür şenlikleri konu alan ayrı bir edebî tür bile doğmuştu: TDV'nin 'Sürnâme' maddesine göre bu, 'padişah çocuklarının doğum, sünnet ve düğün törenlerini anlatan' divan edebiyatı eserlerinin genel adıdır — yani 1582 şenliği tek başına değil, bu türden bir geleneğin parçasıdır.",
  metin:"Şenlik sırasında esnaf teşkilatları (bkz. 'lonca-esnaf-teskilati' kartı) alaylar düzenleyip kendi meslek gösterilerini sergiledi — bu, hem bir eğlence hem de esnafın devlete sadakatini gösterme fırsatıydı. Doğum ve ölüm törenleri ayrıca işlenmedi; yalnız bu tek, iyi belgelenmiş vaka anlatılıyor.",
  kesinlik:"kesin",
  zincir:[],
  olay:["1582-05-29"],
  kaynak:"TDV: mehmed-iii · surname",
  ic_not:"HAKEM KARARI (UMIT 16.12.2026, Opus hakem, CLAUDE.md Hakemli karar): TEYİTSİZ (mevcut değer kalır) - seçilen değer: 1582-05-29 (kalır, tartışmalı). Teyit edenler: TDV Mehmed III / Surnâme (kart). Karşı/okunmayan: Özkan, U.Ü. FEF Sos. Bil. Der. 4/4 (2003): 1 Haziran toplanma, 52 gün; Leiden el yazması tanımı: 6 Haziran-16 Temmuz 1582; G. E. Korkmaz, Sûrnâmelerde 1582 Şenliği, Bilkent YL tezi 2004: Haziran 1582, kaynaklara göre 43-55 gün / Yıllık 1 (2019) makalesi (10 MB sınırı, okunmadı); Atasoy 1997 açılmadı. Gerekçe: Korkmaz başlangıç ve bitişin kaynaklar arasında (aynı metin içinde bile) ayrıştığını yazar; 29 Mayıs'a karşı tek bir alternatif gün iki bağımsız kaynakta çıkmadı (1 Haziran ve 6 Haziran ayrı); TDV günü kalır, süre 52 gün (Sûrnâme-i Hümâyûn) metinde düzeltilebilir || TEK CİDDİ KAYNAK (Emre kararı 22.12.2026): TDV mehmed-iii / surname (gün kaynaklar arasında çelişkili, ic_not'ta) — 23.12 HAVVA sınıflama (okunmadı sözü yan not); gün teyitsiz (düzeltme adayı).", yayin_adayi:true },

// ═══ H-0116 — hanedanda evlilik/nikah/cariyelik ════════════════════════════

{ id:"hanedan-evlilik-cariyelik-nikahi", tur:"tartisma",
  ad:"Hürrem bir istisnaydı — Osmanlı hanedanı niçin CARİYEYLE NİKAH KIYMAZDI?",
  kisa:"1534'e kadar hiçbir padişah cariyesiyle resmen evlenmedi; bu bir tesadüf değil, bir siyasetti.",
  metin:"Osmanlı hanedanının XV. yüzyıldan itibaren yerleşen teamülü, şehzadelerin anne olacak cariyelerle nikah kıymamasıydı — ilişki bir mülkiyet ilişkisiydi (efendi-cariye), evlilik değil. Bunun sebebi olarak üç açıklama öne sürülür: yabancı bir hanedanın sarayda nüfuz kurmasını önlemek, tahta ortak çıkarabilecek dış akrabalık ağları oluşturmamak ve devşirme kökenli sadakati kan bağından daha güvenilir saymak. Bir cariye, doğurduğu ilk şehzadeden sonra 'hasekilik' denen bir statü kazanabilir, ama bu bir nikah değildi. Kanûnî'nin 1534'te Hürrem'le resmen nikâhlanması, tam da bu yüzden bir teamülü açıkça bozan bir istisna olarak kaydedildi — ve İslâm hukukunda cariyenin efendisinden çocuk doğurmasıyla kazandığı 'ümmü'l-veled' statüsü (satılamama, efendinin ölümüyle hürriyete kavuşma) zaten bir güvence sağladığı için, resmî nikâh hukuken de gerekli değildi — Hürrem'in nikâhı siyasi bir tercihti, hukukî bir zorunluluk değil.",
  bag:"Bu kart ilgili ek okuma kartı id:siyasi-evlilikler'in tamamlayıcısıdır — o kart hanedanın dışarıdan kız almayı niçin bıraktığını tartışır (üç görüş, aynı 1534 tarihine bağlı); bu kart içeride (cariyeyle) nikah kıyıp kıymama meselesini ve ümmü'l-Veled hukukunu anlatır — farklı bir soru, aynı olaydan (Hürrem 1534) hareketle. Üç görüş tekrar edilmedi.",
  not:"'Çokeşlilik' — İslâm hukuku padişaha en çok dört nikâhlı eş hakkı tanır, ama pratikte hanedan üyeleri genellikle nikahsız cariye ilişkisini tercih etti; bu iki ayrı kurumun (nikâh ve cariyelik) neden karıştırılmaması gerektiği bu kartın asıl konusu.",
  kesinlik:"tartismali",
  olay:["1534-01-01|Hürrem"],
  kaynak:"TDV: hurrem-sultan · haseki",
  ic_not:"ÇİFT TEYİT (UMIT 16.12.2026, yıl düzeyi): TDV hurrem-sultan + haseki ile Doğan Gün, Bir Saraylı Hanım Sultan: Hürrem (Ankara Üniv. DSpace): Kanuni eski gelenekleri çiğneyerek Hürrem'le evlenmiş, onu azat edilip yasal eş yapılan ilk cariye kılmış; evliliğin tarihi belli değildir, Haziran 1534'te veya daha önce gerçekleşmiş olmalıdır; Nejat R. Üçtüm, Belleten 44/176 (1980) Hürrem'in nikâhlı olduğunu verir." },

// ═══ H-0117 — harem teşkilatı ═══════════════════════════════════════════════

{ id:"darussaade-agasi-harem-hiyerarsisi", tur:"sebep-sonuc",
  kisa:"Harem otuz sekiz yıl bir sarayın yan odasıydı, sonra kendi başına bir teşkilat oldu.",
  sebep:{ b:"Dârüssaâde (Topkapı Sarayı'nın harem kısmı, yaklaşık 380 yıl padişahların ikametgâhı) idaresinin, bir hadım ağa hiyerarşisiyle (acemi ağa → nöbet kalfası → ortanca → hâsıllı → yayla başkapı gulâmı → Eski Saray ağası → darüssaade ağası) yürütülmesi ve bu hiyerarşinin haremeyn vakıflarının denetimi, saray hazinesi, nikâh törenleri ve padişahın ölüm haberini duyurma gibi devlet işlerine kadar uzanması", t:"1574-01-01" },
  sonuc:{ b:"1574'te Habeşî Mehmed Ağa'nın darüssaade ağalığını Bâbüssaâde (Enderun) ağalığından ayırıp müstakil bir makam hâline getirmesi ve 1623'ten itibaren karaağaların (siyahi hadımlar) bu makamda akağalara (beyaz hadımlar) üstün gelip 1922'ye kadar bu konumu korumaları", t:"1623-01-01" },
  bag:"Darüssaade ağası, koridorun tam ortasında duran bir figürdü: harem kadınlarının değil, harem ağalarının ve hareme bağlı devlet işlerinin başıydı — yani harem, dışarıdan sanıldığı gibi yalnız kadınların değil, kendi bürokrasisi ve hiyerarşisi olan bir saray dairesiydi.",
  metin:"Bu kartın `olay:` tarihi (1574-01-01) kronolojide bulunamadı — yalnız TDV'nin verdiği yıl kullanıldı, gün uydurulmadı. Bu, kronolojiye yeni bir madde açılabilecek somut bir aday: 'Habeşî Mehmed Ağa'nın darüssaade ağalığının müstakilleşmesi, 1574.'",
  kesinlik:"kesin",
  zincir:[],
  olay:[],
  kaynak:"TDV: darussaade",
  ic_not:"ÇİFT TEYİT (LAB 16.12.2026, yıl düzeyi: 1574-75 dârüssaâde ağalığının ayrılması, 1623 terfi): TDV darussaade + Merve Şakir Kolikoğlu, Milli Saraylar 28 (2025), 51-69. Hiyerarşi basamakları ve 1922 iddiası ikinci kaynakta okunmadı. || TEK CİDDİ KAYNAK (Emre kararı 22.12.2026): TDV darussaade + Kolikoğlu, Milli Saraylar 28 (2025) s.51-69 — 23.12 HAVVA sınıflama (okunmadı sözü yan not)", yayin_adayi:true },

// ═══ H-0118 — kölelik ═══════════════════════════════════════════════════════

{ id:"kolelik-pencik-kanunundan-kalkisa", tur:"sebep-sonuc",
  kisa:"Kölelik bir günde kalkmadı — dört ayrı fermanla, altmış iki yılda söndürüldü.",
  sebep:{ b:"I. Murad döneminde (1362-1389) Rumeli fetihleriyle savaş esirlerinin beşte birinin (pencik) askerliğe ayrılmasını öngören pencik kanununun yürürlüğe girmesiyle köleliğin (savaş esirleri, Afrika/Kafkasya/kuzey step köle ticareti ve devşirme yoluyla beslenen) sistemli bir kuruma dönüşmesi", t:"1362-03" },
  sonuc:{ b:"1847'de İstanbul köle pazarının kapatılması, 1857'de Hicaz dışında zenci köle ticaretinin yasaklanması, 1890'da Brüksel Sözleşmesi'nin imzalanması ve 1909'da Kafkasya kökenli 'beyaz köle' ticaretinin de yasaklanmasıyla kölelik kurumunun hukuken kademeli olarak tasfiye edilmesi", t:"1909-01-01" },
  bag:"'Esir' ve 'köle' terimleri Osmanlı hukukunda ayırt edilmemiştir — ikisi de hür olmayan kimseyi anlatır. Bu kartın `olay:` alanı yalnız pencik kanununun kurumsallaştığı 1362 dönemine (Yeniçeri ocağının kuruluşuyla aynı köke bağlı, bkz. ilgili ek okuma kartı id:yeniceri-ocagi-kurulusu) bağlanabildi; 1847/1857/1890/1909 tarihlerinin hiçbiri kronolojide Osmanlı'ya özgü bir madde olarak bulunamadı (aranan kayıtlar başka ülkelere aitti — Portekiz 1761, Britanya 1807 vb.) — kronolojiye somut bir madde önerisi.",
  metin:"Bu yasaklara rağmen köle ticareti imparatorluğun sonuna kadar (fiilen) devam etti — hukuki yasak ile fiilî uygulamanın arasındaki bu boşluk, TDV'nin kendi ifadesiyle vurgulanan bir noktadır.",
  kesinlik:"kesin",
  zincir:[],
  olay:["1362-03"],
  kaynak:"TDV: kole",
  ic_not:"ÇİFT TEYİT (UMIT 16.12.2026, yıl düzeyi): TDV kole + Parlatır, Türk Sosyal Hayatında Kölelik, Belleten 47/187 (1983) s.805-830: pençik kanunu 1362'de benimsendi; 1847'de zenci ticareti yasaklandı ve esir pazarları kapandı; 1857'de zenci ticareti yasağı yinelendi; 1890 Brüksel Konferansı. Kartın 1909 ve Hicaz ayrıntısı ile Murad I adı bu kaynakta teyitsiz; ay (1362-03) teyitsiz. || TEK CİDDİ KAYNAK (Emre kararı 22.12.2026): TDV kole + Parlatır, Belleten 47/187 (1983) s.805-830 — 23.12 HAVVA sınıflama (okunmadı sözü yan not); gün teyitsiz (düzeltme adayı).", yayin_adayi:true },

// ═══ H-0119 — ticaret ═══════════════════════════════════════════════════════

{ id:"osmanli-ingiliz-ticaret-mekanizmasi-1580", tur:"sebep-sonuc",
  kisa:"Bir ahidname, İngiliz tüccara Fransız ve Venedikli'yle aynı hakkı verdi — savaş değil, imza yoluyla açılan bir pazar.",
  sebep:{ b:"1578'de İstanbul'a gönderilen İngiliz temsilci William Harborne'un, İngiliz tüccarların Osmanlı pazarına Fransız ve Venediklilerle eşit şartlarda girebilmesi için sadrazam Sokullu Mehmed Paşa nezdinde giriştiği diplomatik girişim", t:"1580-01-01" },
  sonuc:{ b:"1580 tarihli bir ahidnamenin imzalanmasıyla İngiliz tüccarların daha önce yalnız Fransız ve Venedikliler'e tanınmış ticarî kapitülasyonlardan aynı derecede yararlanma hakkını kazanması", t:"1580-01-01" },
  bag:"Kapitülasyonların (imtiyaz) genel tarihçesi ve 'zaaf mı araç mı' tartışması ilgili ek okuma kartı id:kapitulasyon-zaaf-mi-arac-mi'de zaten işleniyor; bu kart o tartışmayı tekrarlamaz, yalnız tek bir ahidnamenin somut mekanizmasını (kimin girişimiyle, hangi eşitliğin sağlandığını) anlatır.",
  metin:"Bir ahidname, savaşla değil müzakereyle açılan bir pazardı: taraf devlet tebaasına can/mal güvencesi ve gümrük şartları tanınır, karşılığında ticaretin genişlemesinden her iki taraf da kazanırdı. İngiltere'nin bu ahidnameyle kazandığı konum, on yıllar içinde Levant Company gibi büyük ticaret şirketlerinin doğuşuna zemin hazırladı.",
  kesinlik:"kesin",
  zincir:[],
  olay:["1580-01-01|İngiliz"],
  kaynak:"TDV: ingiltere",
  ic_not:"ÇİFT TEYİT (LAB 16.12.2026, yıl düzeyi: 1580 ilk İngiliz ahidnâmesi, III. Murad): TDV ingiltere + Ali Tekin, DEÜ Edebiyat Fakültesi Dergisi 10/2 (2023). Harborne 1578 ve Sokullu aracılığı ikinci kaynakta açıkça okunmadı; gün yok. || TEK CİDDİ KAYNAK (Emre kararı 22.12.2026): TDV ingiltere + Tekin, DEÜ Edebiyat Fak. Dergisi 10/2 (2023) — 23.12 HAVVA sınıflama (okunmadı sözü yan not)", yayin_adayi:true },

// ═══ H-0120 — sanayi ════════════════════════════════════════════════════════

{ id:"feshane-osmanli-sanayilesme-girisimi", tur:"sebep-sonuc",
  kisa:"Bir ordunun şapkasını üretmek için kurulan fabrika, yüz yıl sonra bin insanı çalıştıran bir sanayi devi oldu.",
  sebep:{ b:"II. Mahmud'un Yeniçeri Ocağı'nı kaldırıp orduyu Avrupa tarzında yeniden yapılandırmasının ardından, askerin ve halkın artan fes talebini karşılamak için Kadırga'da 1,5 milyon kuruşluk yatırımla bir fes ve yün dokuma fabrikasının (Feshâne-i Âmire) kurulması", t:"1826-06" },
  sonuc:{ b:"Fabrikanın 1839'da Eyüp Defterdar'a taşınıp boyahane eklemesi, 1843'ten sonra İngiltere ve Belçika'dan buharlı makinelerle modernleşmesi ve 1870'lerde yılda ~348.000 fes üretip fes başına maliyeti 34 kuruştan (1840'lar) 9 kuruşun altına (1865) indirmesi", t:"1833-06-01" },
  bag:"Feshane, Osmanlı'nın modern anlamda ilk büyük fabrikalarından biriydi (250'den başlayıp 450'yi aşan işçi istihdamı) ve kârını yeniden yatırıma dönüştürmesiyle döneminin en başarılı devlet teşebbüslerinden sayılır — ama 1877'de askerî idareye devredilmesi, sanayileşmenin hâlâ ordunun ihtiyacına bağımlı kaldığını gösterir; bağımsız bir sivil sanayi burjuvazisi doğurmadı.",
  metin:"Fabrika 1925'te şapka kanunuyla fes üretiminin yasaklanmasına kadar faaliyetini sürdürdü. Osmanlı'nın bu tekil başarı öyküsü, tımar ve Avrupa feodalizmi arasındaki yapısal farkla birlikte okunmalı: neden bu tür girişimler tek tek devlet fabrikaları olarak kaldı, İngiltere'deki gibi özel sermayeli bir sanayi devrimine dönüşmedi — bu soru burada ayrıca işlenmedi.",
  kesinlik:"kesin",
  zincir:["timar-avrupa-feodalizm-farki"],
  // EKO-ILGI-0073 (0073/H-0018, Emre: "feshane maddesinin de alakası pek yok"):
  // Vak'a-i Hayriyye bağı kaldırıldı. Kart Feshâne'nin KURULUŞUNU anlatıyor —
  // kendi maddesi 1833-06-01; 1826 yalnız fesin arka planıydı, kartın konusu değil.
  olay:["1833-06-01"],
  kaynak:"TDV: feshane" },

// ═══ H-0121 — esnaf ve zanaatkarlar ═════════════════════════════════════════

{ id:"lonca-esnaf-teskilati", tur:"sebep-sonuc",
  kisa:"Ahi Evran'ın kurduğu esnaf dayanışması, üç yüz yıl sonra devletin tekel garantili gedik sistemine dönüştü.",
  sebep:{ b:"Ahi Evran'ın (fütüvvet/Ahilik geleneğinden gelen) Anadolu'da esnaf ve zanaatkârları örgütleyip meslek disiplinini, mal/fiyat denetimini ve çıraklık-kalfalık-ustalık silsilesini bir teşkilat hâline getirmesi", t:"1230-06-01" },
  sonuc:{ b:"Bu geleneğin Osmanlı şehirlerinde 'lonca' (kethüdâ, yiğitbaşı, nizam ustaları kademeleriyle yönetilen esnaf birlikleri) adıyla kurumsallaşması ve 1727'de 'gedik' sisteminin — bir zanaatı icra etme hakkının devlet güvencesiyle sınırlı sayıda kişiye tekel olarak tanınması — resmen yerleşmesi", t:"1727-06-01" },
  bag:"Bu kart ilgili ek okuma kartı id:ahi-birlikleri-ankara'nın tamamlayıcısıdır — o kart Ahiliğin Ankara'da bir asır süren siyasi yönetimini (şehrin fiilen ahiler tarafından idare edilişini) anlatır; bu kart aynı hareketin esnaf teşkilatlanması (lonca/gedik) yönünü, farklı bir sonuca (1727 gedik sistemi) bağlayarak anlatır — aynı kişi/hareket, iki ayrı miras.",
  metin:"'Lonca' kelimesinin kendisi İtalyanca 'loggia'dan gelir — Osmanlı ile İtalyan şehir devletleri arasındaki ticarî temasın bir izidir. Gedik sistemi, esnafı hem korudu (tekel garantisi) hem de dondurdu: yeni girişimciliği ve rekabeti sınırlayarak, TDV'nin doğrudan belirtmediği ama sanayileşme sorusuyla dolaylı bağlantılı bir yapısal katılığa yol açtı.",
  kesinlik:"kesin",
  zincir:["timar-avrupa-feodalizm-farki","feshane-osmanli-sanayilesme-girisimi"],
  olay:["1230-06-01","1727-06-01"],
  kaynak:"TDV: lonca" },

// ═══ H-0127 — hat, ebru, çini sanatları ═════════════════════════════════════

{ id:"hat-sanati-sheyh-hamdullah-hafiz-osman", tur:"sebep-sonuc",
  kisa:"İki hattat, iki yüzyıl arayla, Osmanlı yazısının nasıl görüneceğine karar verdi.",
  sebep:{ b:"XIII. yüzyılda Yâkūt el-Müsta'sımî'nin altı ana hattı (sülüs, nesih, muhakkak, reyhânî, tevkī', rikā' — 'aklâm-ı sitte') kurallara bağlamasının ardından, Şeyh Hamdullah'ın bu Yâkūt üslûbunu geliştirip kendi adıyla anılan bir Osmanlı-Türk hat üslûbu yaratması ve bu üslûbun bir devri kapatması", t:"1520-01-01" },
  sonuc:{ b:"XVII. yüzyılın ikinci yarısında Hâfız Osman'ın kendine özgü bir üslûp geliştirip Şeyh Hamdullah üslûbunun yerini alması ve II. Mustafa'ya hat hocası tayin edilerek bu üslûbu sarayda resmîleştirmesi", t:"1695-01-01" },
  bag:"Hattatlık usta-çırak esasıyla aktarıldı; harfler kamış kalemle yazılıp 'nokta' birimiyle ölçülendirildi. Bu geleneğin bir sonraki büyük dönüm noktası (Mustafa Râkım, ö. 1826) — celî sülüsü 'Râkım öncesi/sonrası' diye ikiye ayıran reform — ayrı bir kartta işlenmedi.",
  metin:"Hat sanatının Osmanlı'daki gelişimi, tek bir 'en iyi' üslûbun değil, birbirini aşan ustaların zincirinin tarihidir — her büyük hattat bir öncekinin üslûbunu öğrenip aşarak kendi ekolünü kurdu.",
  kesinlik:"kesin",
  zincir:[],
  olay:["1520-01-01|Hamdullah","1695-01-01|Hâfız Osman"],
  kaynak:"TDV: hat",
  ic_not:"ÇİFT TEYİT (UMIT 16.12.2026, yıl düzeyi): TDV hat + Hasan ADSAN (yazım pdftotext çıktısında bozuk), Hattat Yahyâ Hilmî Efendi ve Eserleri (DergiPark article-file/1713066, 2021): Şeyh Hamdullah ölümü 926/1520, Hâfız Osman ölümü 1110/1698; kartın 1695 olayı bu kaynakta yoktur." },

{ id:"ebru-sanati-ipek-yolundan-istanbula", tur:"sebep-sonuc",
  kisa:"Bir kâğıt boyama tekniği, Türkistan'dan İpek Yolu'yla İstanbul'a geldi — sonra Avrupa'ya 'Türk mermer kâğıdı' diye geri gitti.",
  sebep:{ b:"Kökeni kesin bilinmeyen ama Türkistan'da 'ebre' adıyla ortaya çıkan, İpek Yolu üzerinden batıya yayılıp XVI. yüzyılda İran'a ulaşan ('ebrî', bulut desenlerine atfen) bir kâğıt süsleme tekniğinin Osmanlı'ya da geçmesi", t:"1520-01-01" },
  sonuc:{ b:"XVI. yüzyıl sonunda Avrupalı gezginlerin İstanbul'dan Avrupa'ya ebru kâğıdı taşımasıyla tekniğin kıtada 'Türk mermer kâğıdı' (Turkish marble paper) adıyla tanınıp yayılması", t:"1590-01-01" },
  ic_not_bag:"🔴 BU KARTIN İKİ TARİHİ DE UYDURMADIR-GİBİ GÖRÜNÜR AMA DEĞİLDİR: `olay:` alanı BİLEREK BOŞ bırakıldı çünkü TDV kendisi 'ebrunun kesin kökeni ve tarihi belirsizdir' diyor — buradaki `t` alanları yalnız BİR ÖNCEKİ kartla (hat sanatı) aynı yüzyılı işaret eden YAKLAŞIK bir çapa, sebep/sonuç metninde YIL İDDİA EDİLMİYOR. Bu yüzden `olay:[]` bırakıldı, hiçbir kronoloji maddesine YANLIŞLIKLA bağlanmadı.",
  metin:"Osmanlı'nın kendi katkısı da oldu: Ayasofya vaizi Mehmed Efendi (ö. 1773) katmanlı renk damlaları ve ince iğnelerle 'hatip ebrusu' adlı bir teknik icat etti. Sonraki büyük isimler Sâdık Efendi (ö. 1846), Hezarfen İbrâhim Edhem Efendi (ö. 1904), Necmeddin Okyay (ö. 1976, natüralist çiçek desenlerinin öncüsü) ve Mustafa Düzgünman'dır (ö. 1990).",
  kesinlik:"tartismali",
  zincir:[],
  olay:[],
  kaynak:"TDV: ebru",
  ic_not:"ÇİFT TEYİT (UMIT 16.12.2026, yıl düzeyi): TDV ebru + Hicabi Gülgen, Türk Ebru Tarihi'nde Ustalar ve Üslup Değişimi, Uludağ Üniv. İlahiyat Fak. Dergisi 25 (2016/1): Ebru Türkistan menşeli kabul edilir, yeri ve ustaları netlik kazanmamıştır, tarihi XV-XVI. yüzyıllara dayanır, Herat'tan Orta Asya, Hindistan ve Türkiye'ye ulaştığı anlaşılır; Babaoğlu (2025): ebru Avrupa'ya gitmeden İstanbul'da yapılıyordu (Sandys 1621; Derman 1994)." },

{ id:"iznik-cinicilik-cokusu", tur:"sebep-sonuc",
  kisa:"Bir gezgin 1648'de dokuz imalathane saydı — bir asır önce onlarca vardı.",
  sebep:{ b:"İznik'te Bizans döneminden (Osmanlı fethine, 1331'e kadar) süregelen ipekli kumaş ve çini üretim geleneğinin, Osmanlı döneminde imparatorluğun en önemli seramik merkezine dönüşmesi", t:"1520-01-01" },
  sonuc:{ b:"Evliya Çelebi'nin 1648'deki gözleminde İznik'teki çini imalathanesi sayısının dokuza düştüğünü kaydetmesi ve üretimin XVII. yüzyıl sonuna kadar giderek zayıflayarak sürmesi", t:"1648-01-01" },
  ic_not_bag:"🔴 Bu kartın `t` alanları da (hat/ebru kartlarındaki gibi) YAKLAŞIK bir yüzyıl çapasıdır — TDV maddesi çöküşün KESİN tarihini vermiyor, yalnız Evliya Çelebi'nin 1648 gözlemini aktarıyor ve bu gözlem gününe kadar bir tarih indirgemesi UYDURMA olurdu. `olay:[]` bu yüzden boş; kronolojiye '1648, Evliya Çelebi'nin İznik çini gözlemi' adıyla yeni bir madde önerilebilir.",
  metin:"Modern araştırmalar (1964-1969 ve 1981 sonrası kazılar) bu çöküşün sebeplerini arkeolojik bulgularla desteklemeye çalışıyor; TDV maddesi kesin bir tek sebep (rekabet, hammadde, saray siparişlerinin azalması vb.) öne sürmüyor — bu, `ölçülemedi` diye açıkça bırakılan bir sorudur.",
  kesinlik:"tartismali",
  zincir:[],
  olay:[],
  kaynak:"TDV: iznik",
  ic_not:"ÇİFT TEYİT (UMIT 16.12.2026, yıl düzeyi): TDV iznik + E. Emine Naza[n] Dönmez, Topkapı Sarayı Bağdat Köşkü Çinileri, Art-Sanat 15 (2021), s.203-227: Evliya Çelebi I. Ahmed (1603-1617) zamanında üç yüzden fazla atölyeden söz eder, 1648'de İznik'te yalnız dokuz atölyenin açık olduğunu söyler; Sultan Ahmed Camii inşasından sonra atölyelerin çoğu işsiz kalmış, Kütahya ikinci merkez olmuştur." }

];
