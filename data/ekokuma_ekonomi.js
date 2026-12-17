// ============================================================================
// EK OKUMA KARTLARI — OSMANLI EKONOMİSİ (pilot, 5 kart)
// ============================================================================
// Yazan: KITA 28, 13 Eylül 2026. Şartname: `oturumlar/KITA-28-EKONOMI-0046.md`
// (paket 0046 H-0010). Emre'nin sözü: "Ekonomi maddelerinin içine Osmanlı
// ekonomisi hakkında ek okuma maddeleri yazalım."
//
// 🔴🔴 D099 — BU DOSYA `js/app.js`in STATİK NE DE DİNAMİK YÜKÜNDE.
//    `ekOkumaMerakYukle` (app.js:6505) YALNIZ ["data/ekokuma.js","EKOKUMA"]
//    ve ["data/merak.js","MERAK"] okuyor — sabit dizi, yeni dosya EKLENMEDEN
//    görünmez. `EKOKUMA_TUR`daki HER tür (app.js:6524) `window.EKOKUMA`
//    okuyor, `window.EKOKUMA_EKONOMI` DEĞİL. Beş yetim kardeş dosya zaten
//    aynı sebeple ekrana hiç çıkmıyor (ekokuma_antlasma2/edebiyat/magazin/
//    mimari/sh104 — KITA 26 da bunu bağımsız ölçtü, M-3690). Bu dosyayı
//    görünür kılmak için gereken app.js satırı KITA 12'ye (app.js sahibi)
//    ve koordinatöre (1.MURAT) tahtadan ayrıca bildirilecek — CLAUDE.md §7,
//    ORTAK-0045-ICERIK-PROGRAMI.md §②.
//
// ── ENVANTER — ayrıca bkz. `denetim/ADAY-EKONOMI-MADDELERI-0913.json` ──────
// `arac/denetle.py`nin `olaylari_yukle()`si ile ölçüldü: çekirdek 1354 madde,
// `etiket` içinde "ekonomi" geçen 108 madde. Emre'nin örnek listesindeki
// (tımar · tağşiş · iltizam/malikâne · esham · kapitülasyon · Balta Limanı ·
// ilk dış borç · 1875 moratoryum · Düyûn-ı Umûmiye) 20 kalemin **19'u
// kronolojide ZATEN VAR** — yalnız **kâime (ilk kâğıt para, 1840)** eksik ve
// KITA 14'e aday olarak yazıldı (kronolojiye BEN yazmadım, §7/görev kuralı).
//
// ── NİÇİN 5 KART BÖYLE SEÇİLDİ ──────────────────────────────────────────────
// Şartname adıyla beşini saydı: Balta Limanı · Düyûn-ı Umûmiye · malikâne
// sistemi · 1585 tağşişi · kapitülasyonların ekonomik etkisi. Aşağıdaki
// beşi bunlara birebir karşılık geliyor; ikisi (tağşiş↔Beylerbeyi, iltizam→
// malikâne→esham) doğal olarak İKİŞER-ÜÇER olaylık zincirlere büyüdü çünkü
// tek bir dated olay tek başına "sebep→sonuç" çiftini kuramıyordu.
//
// ── KAPİTÜLASYON KARTI — KITA 26 İLE ÇAKIŞMA ÖNLENDİ (tahta M-3694) ────────
// KITA 26 aynı gün `data/ekokuma_tartisma.js`e "kapitulasyon-zaaf-mi-arac-mi"
// kartını yazıyor (siyasi/egemenlik ekseni). Bu dosyadaki kart SAF EKONOMİK
// MEKANİZMA zincirini anlatır (1352→1536→1740→1838→1914, gümrük oranları ve
// mali bağımlılığın büyümesi); siyasi tartışmaya hiç girmez. İkisi ayrı
// `tur:` (sebep-sonuc / tartisma) ve ayrı dosyada, çakışma yok.
//
// ── KAYNAK — TDV, sayfa okunarak sınandı (CLAUDE.md §4) ────────────────────
//   baltalimani-muahedesi → HTTP 200, madde okundu: İngilizlerin Mehmed Ali
//     Paşa'ya karşı argümanı, Mustafa Reşid Paşa'nın rolü, tekel kaldırma ve
//     gümrük oranları (ihracat %3 / ithalat %5) doğrulandı.
//   duyun-i-umumiyye → HTTP 200, madde okundu: 1875 iflası, 1881 Muharrem
//     Kararnâmesi, yedi devlet temsilcili meclis, rüsûm-ı sitte, "devlet
//     içinde devlet" nitelemesi doğrulandı.
//   malikane → HTTP 200, madde okundu: iltizamın mali kısır döngüsü,
//     mukātaanın ömür boyu sabit vergiyle verilmesi, muaccele mekanizması
//     doğrulandı.
//   esham → HTTP 200, madde okundu: 1768-74 savaşı sonrası 7,5 milyon kuruş
//     Rusya tazminatının malikânenin sınırlarını aştırması, sehim mekanizması,
//     yıllık faizin 400.000'den 2 milyona çıkışı, 1792'de satışın durması —
//     RAKAMLAR TDV'DEN, tahmin değil (CLAUDE.md §4 "rakamlar yalnız kaynakla").
//   akce → HTTP 200, madde okundu — AMA 1585 tağşişinin "Amerikan gümüşü"
//     tetikleyicisini AÇIKÇA doğrulamadı (yalnız 1584-86 ayar tablolarını
//     verdi). Bu satır atlasın kendi `1585-01-01` kaydına (kaynak:"akce") ve
//     Osmanlı iktisat tarihi literatüründeki yaygın "fiyat devrimi" yorumuna
//     dayanır — `kesinlik:"tartismali"` bu yüzden.
//   fransa / kapitulasyon / ahidname → 1536 ve 1740 için atlasın KENDİ
//     kayıtlarının kaynağı + `ahidname` maddesi (İngiltere'nin %3 gümrük
//     avantajı ve rekabetçi baskı) okundu.
//   kapitulasyon (tam madde) → ÇEKİLEMEDİ, sayfa yalnız kısa tanım + çapraz
//     referans döndürdü (`bulunamadı` değil, madde kısa — D107'nin "okumadım"
//     değil "madde kısaymış" hâli). Zincirin dayanağı bu yüzden atlasın
//     kendi 1536/1740/1914 kayıtlarına ve `ahidname`ye kaydırıldı.
//
// ── ŞEMA (mevcut data/ekokuma.js ile BİREBİR) ──────────────────────────────
//   { id, tur:"sebep-sonuc", kisa, sebep:{b,t}, sonuc:{b,t}, bag, metin,
//     kesinlik, zincir:[...diğer kart id'leri...], olay:[...], kaynak }
// ============================================================================

// 13 Eylül 2026 · EKOKUMA-DAGITIM-0913: bağ alanları (olay/baglanti/t) içerik okunarak yeniden dağıtıldı —
// gerekçe ve çakışma listesi denetim/EKOKUMA-DAGITIM-0913.md. Kart METİNLERİNE dokunulmadı.
window.EKOKUMA_EKONOMI = [

{ id:"1585-tagsis-fiyat-devrimi", tur:"sebep-sonuc",
  kisa:"Akçenin gümüşü bir gecede yarılandı — üç yıl sonra saray kuşatıldı.",
  sebep:{ b:"Çıldır Zaferi'yle başlayan on iki yıllık doğu (Osmanlı-Safevî) savaşının hazineyi tüketmesi ve aynı on yıllarda Yeni Dünya gümüşünün Akdeniz'e taşarak Avrupa çapında fiyatları yukarı çekmesi", t:"1578-08-09" },
  sonuc:{ b:"Akçenin gümüş içeriğinin âni biçimde düşürüldüğü Büyük Tağşiş — üç yıl içinde ulûfesi eriyen sipahi ve yeniçerilerin sarayı kuşattığı Beylerbeyi Vak'ası'na uzanan zincir", t:"1585-01-01" },
  bag:"TDV'nin Akçe maddesi 1584-86 arası ayar değişikliklerini (yüz dirhemden 800 akçe basılmaya başlanması) doğruluyor, ama tağşişin 'Amerikan gümüşü' tetikleyicisini kendisi açıkça yazmıyor — bu bağlantı Osmanlı iktisat tarihindeki yaygın 'fiyat devrimi' yorumuna dayanır. 1589'daki Beylerbeyi Vak'ası ise TDV'nin Abdülkadir Şeyhî Efendi maddesiyle doğrudan bağlanıyor: tağşiş edilmiş akçeyle ödeme yapılması üzerine sipahi ve yeniçeriler sarayı kuşattı, şeyhülislam bu yüzden azledildi.", ic_not_bag:"eski: bu satır atlasın 1585-01-01 kaydının kendi metnine (…) ve … 'fiyat devrimi' yorumuna dayanıyor, ikinci bağımsız bir TDV sayfasıyla ayrıca doğrulanmadı.",
  metin:"Tağşiş, sikkenin değerli maden (gümüş) oranını düşürüp aynı ağırlıkta daha fazla para basmaktır — devlete kısa vadede ek gelir sağlar ama halkın elindeki paranın alım gücünü eritir. 1585'te akçenin gümüş oranı keskin biçimde düşürüldü; ulûfesini (maaşını) akçeyle alan kapıkulu askeri bunu neredeyse anında hissetti, çünkü esnaf yeni akçeyle eski fiyattan mal satmayı reddediyordu. Sonuç zincirlemeydi: fiyatlar yükseldi (16. yüzyılın 'fiyat devrimi'), taşrada tımarlı sipahi düzeni geçim sıkıntısına girdi ve bu ortam Anadolu'daki asker kaçkını/eşkıya hareketlerini (Celâlî kargaşası) besleyen zeminlerden biri oldu — ama Celâlî isyanlarının ilk dalgası (1519, Şeyh Celâl ayaklanması) tağşişten önceye gittiği için, tağşişin etkisi 1590'lardan sonraki ikinci ve daha büyük Celâlî dalgasıyla ilişkilendirilir, ilk dalgayla değil. 1589'da patlayan Beylerbeyi Vak'ası bu krizin İstanbul'a taşan yüzüydü: ulûfesi değersizleşen kapıkulu sarayı kuşattı, hesap sorulan isim şeyhülislam oldu.",
  kesinlik:"tartismali",
  zincir:["iltizam-malikane-esham-zinciri"],
  olay:["1578-08-09|Çıldır","1585-01-01|tağşiş","1589-06-01","1599-01-01|Karayazıcı"],
  kaynak:"TDV: akce · abdulkadir-seyhi-efendi", ic_not_kaynak:"eski kaynak: TDV: akce · abdulkadir-seyhi-efendi · atlasın 1585-01-01 kaydının kendi metni (kaynak: akce) — Amerikan gümüşü bağlantısı ikinci bir TDV sayfasıyla ayrıca doğrulanmadı" , "ic_not": "16.12 TEYİT2 [okunmadi]: Akademik teyit yok. [k1: Okunan tek sayfa Typelish (akademik değil); akademik makaleler okunamadı]"},

{ id:"iltizam-malikane-esham-zinciri", tur:"sebep-sonuc",
  kisa:"Devlet vergi toplama hakkını üç kez yeniden tasarladı — her seferinde bir önceki kriz doğurduğu için.",
  sebep:{ b:"İltizam sisteminde vergi tahsil hakkının kısa süreli (bir-üç yıllık) müzayedeyle satılmasının, mültezimi hızlı kâr için reâyayı aşırı vergilendirmeye ve mukātaanın üretim kapasitesini tüketmeye yöneltmesi — mültezim her değiştiğinde tekrarlayan bir mali kısır döngü", t:"1650-01-01" },
  sonuc:{ b:"Mâlikâne sisteminin yürürlüğe girmesiyle mukātaaların ömür boyu sabit vergiyle mültezime (mâlikâneciye) verilmesi — vergi sabitken kâr serbest kalınca mültezimi artık reâyaya yatırım yapmaya teşvik etme denemesi", t:"1695-01-01" },
  bag:"TDV'nin Mâlikâne maddesine göre XVII. yüzyılın son çeyreğinde artan savaş giderleri ile azalan vergi gelirleri bir kısır döngü oluşturmuştu; mâlikâne 'bu paradoksu aşmayı sağlayacak bir kurum olarak düşünüldü'. Farkı: normal iltizamda müzayede yıllık vergi (mal) miktarı üzerinden yapılırdı, mâlikânede yıllık vergi miktarı hazine tarafından önceden sabitlenmişti ve mâlikâneci peşin bir meblağ (muaccele) ödeyerek hakkını kazanırdı. TDV'nin Esham maddesine göre mâlikâne talebi dar bir askerî zümreyle sınırlıydı (kadın ve gayrimüslimler dışarıda); 1768-74 Osmanlı-Rus Savaşı'ndan sonra Rusya'ya 7,5 milyon kuruş tazminat ödeme zorunluluğu çıkınca devlet bu sınırı aşmak zorunda kaldı ve esham sistemini tasarladı: mukātaa geliri sehim (hisse) hâlinde dilimlenip muaccele karşılığında satıldı, alıcı yönetime karışmıyor yalnız yatırdığı miktarla orantılı yıllık nakdî gelir alıyordu.",
  metin:"Üç sistem de aynı sorunu — devletin sürekli büyüyen mali ihtiyacını, doğrudan vergi toplama kapasitesi olmadan karşılamak — farklı biçimde çözmeye çalıştı. İltizamda kısalık (bir-üç yıl) mültezimi sömürüye itiyordu; mâlikâne ömür boyu sabit vergiyle bunu yumuşattı ama yalnız askerî zümreye açıktı, bu da talebi sınırlıyordu; esham mâlikâne hakkını hisselere bölüp -teoride- herkese satılabilir hâle getirerek talebi genişletti. Ama esham da kendi krizini doğurdu: TDV'nin Esham maddesine göre sistem hızla büyüdü (yıllık faiz ödemesi on yılda 400.000 kuruştan 2 milyon kuruşa çıktı) ve 1780'lerde maliyeciler hesap yaptığında, ölen sehim sahiplerinin yeniden satılan paylarından gelen gelirin ödenen yıllık faizin ancak küçük bir bölümünü karşıladığı görüldü; hazine artan faiz yükü altına girdi ve 1792'den itibaren yeni satışlar durduruldu. Mâlikâne satışlarının kendisi de 1840'larda tamamen sona erdi. Üçü birden Osmanlı mâliyesinin 17-18. yüzyılda 'gelirini artırmak için giderek daha karmaşık finansal araçlar icat etme, her aracın kendi krizini doğurması' döngüsünü gösterir.",
  kesinlik:"kesin",
  zincir:["1585-tagsis-fiyat-devrimi"],
  // UYGULA-KART-0930 (0066/H-0010): çıplak "1774-07-21" bağı ÇIKARILDI — o günün
  // tek çekirdek maddesi Küçük Kaynarca Antlaşması (olaylar.js:138) ve kart orada
  // şikâyet konusuydu (antlaşma maddesinde vergi zinciri kartı). Kaynarca'nın
  // tazminat yüküyle bağ esham maddesinde (1775-06-01) kurulu; ayırt edici
  // eklemek aynı maddeye tutacağı için çare değildi.
  olay:["1650-01-01|İltizam","1695-01-01|Malikâne","1775-06-01|Esham"],  // PAKET-A2 13 Eyl: 1650-01-01'de 6, 1775-06-01'de 2 madde vardı (Maskat, Kathakali, Ebu'z-Zeheb…)
  kaynak:"TDV: malikane · esham" , "ic_not": "16.12 TEYİT2 [okunmadi]: Kart TDV Mâlikâne/Esham maddelerine dayanıyor; bağımsız ikinci akademik sayfa açılıp okunamadı (WebSearch özeti okuma sayılmaz)."},

{ id:"balta-limani-mehmed-ali-ticaret-acilimi", tur:"sebep-sonuc",
  kisa:"II. Mahmud'un Mehmed Ali'ye karşı İngiliz desteği araması, Osmanlı pazarını serbest ticarete açtı.",
  sebep:{ b:"Mehmed Ali Paşa'nın ordusunun Anadolu içlerine, Konya'ya kadar ilerlemesi — Mısır'ın imparatorluktan fiilen bağımsızlaşan bir askerî güce dönüştüğünün görünür hâle gelmesi", t:"1832-11-21" },
  sonuc:{ b:"Balta Limanı Ticaret Antlaşması'yla İngiltere'ye iç ticarette dahi en ayrıcalıklı statünün tanınması, yed-i vâhid (tekel) usulünün kaldırılması ve sabit düşük gümrük oranlarının (ihracat %3, ithalat %5) kabulü", t:"1838-08-16" },
  bag:"TDV'nin Baltalimanı Muahedesi maddesine göre İngilizler Osmanlı direncini kırmak için şu argümanı kullandı: yed-i vâhidin kaldırılması kabul edilirse, Mısır bir Osmanlı vilâyeti sayıldığından bu uygulama orada da geçerli olacak ve Mehmed Ali Paşa böylece merkeze 'baş kaldıramayacak' hâle gelecekti — yani antlaşmanın kendisi Mehmed Ali krizini dizginlemenin bir aracı olarak sunuldu. Muahedenin hazırlanmasında Hariciye Nâzırı Mustafa Reşid Paşa başrol oynadı.",
  metin:"Antlaşma İngiltere'ye yalnız dış ticarette değil, Osmanlı ülkesi içindeki ticarette de yerli tüccarla eşit (hatta bazı noktalarda daha avantajlı) statü tanıdı: mallar bir şehirden ötekine nakledilirken tezkire (izin belgesi) alma zorunluluğu olan yed-i vâhid usulü tamamen kaldırıldı. Gümrük oranları ihracatta %3'te sabitlenirken ithalatta %5 (artı iç nakil için %2) olarak belirlendi — bu oranlar 1740'tan beri süregelen kapitülasyon rejiminin (bkz. kapitülasyon zinciri kartı) doğal bir uzantısıydı, ama artık yalnız diplomatik bir ayrıcalık değil, pazarın tamamen açılmasının belgesiydi. Uygulamada perakende ticaret konusunda anlaşmazlık çıktı: Osmanlı hükümetinin bunu sınırlama çabaları başarısız oldu ve sonunda yabancı tüccarların yerli esnaf statüsünde iç ticarette de faaliyet göstermesi kabul edildi. Sonuç, gümrük korumasından yoksun yerli el sanatları ve manüfaktürün, aynı dönemde sanayileşmiş Avrupa üretimiyle korumasız rekabete girmesiydi.",
  kesinlik:"kesin",
  zincir:["kapitulasyon-diplomatik-araçtan-mali-bagimliliga"],
  olay:["1832-11-21","1838-08-16"],
  kaynak:"TDV: baltalimani-muahedesi" , "ic_not": "16.12 TEYİT2 [okunmadi]: Akademik teyit yok. [k1: TTK PDF okunamadı]"},

{ id:"1875-iflasi-duyun-i-umumiye", tur:"sebep-sonuc",
  kisa:"Devlet borcunu ödeyemedi — ve alacaklılar kendi gelir idarelerini kurdu.",
  sebep:{ b:"Osmanlı hükümetinin dış borç taksitlerini tam ödeyemez hâle gelip anapara ve faizin bir kısmını erteleme/indirme kararını tek taraflı ilan etmesi — fiilî mali iflas", t:"1875-10-06" },
  sonuc:{ b:"Muharrem Kararnâmesi ile borç anaparasının yarıdan fazla indirilmesi karşılığında, alacaklı yedi devletin temsilcilerinden oluşan Düyûn-ı Umûmiyye İdaresi'nin kurulup tuz, tütün, ipek, damga ve balık resmi gibi en verimli gelir kalemlerinin doğrudan bu idareye devredilmesi", t:"1881-12-20" },
  bag:"TDV'nin Düyûn-ı Umûmiyye maddesine göre Avrupalı alacaklıların baskısı ve devletler-arası bir denetim komisyonu kurulması tehdidine karşı Osmanlı hükümeti 'borçların devletler arası değil, şahıslardan alınan borçlar' olduğu argümanını öne sürerek 20 Aralık 1881 (28 Muharrem 1299) tarihli kararnâmeyi çıkardı. İngiliz, Fransız, Alman, Avusturya, İtalyan, Hollandalı ve Osmanlı alacaklıları temsil eden birer üyeden oluşan bir meclis kuruldu; başkanlık Fransız ve İngiliz temsilciler arasında dönüşümlü yürütüldü. İdare rüsûm-ı sitte (altı vergi) başta olmak üzere Bulgaristan vergisi, gümrük gelirleri ve tütün-tuz tekellerini doğrudan denetledi.",
  metin:"Düyûn-ı Umûmiyye, borç veren devletlerin Osmanlı maliyesine karşı ortak alacaklı sıfatıyla kurduğu, kendi memurlarını istihdam eden ve devletin en güvenilir gelir kalemlerini doğrudan tahsil eden bir kurumdu — teknik olarak Osmanlı hükümetinin bir dairesi sayılsa da fiilen devletin denetimi dışındaydı. TDV'nin değerlendirmesiyle idare 'devlet kaynaklarının verimli işletilmesinde ve borçların düzen içinde ödenmesinde faydalı' oldu, ama aynı zamanda 'devlet içinde devlet' hüviyeti kazanarak Osmanlı mâlî egemenliği üzerinde kalıcı bir dış kontrol mekanizmasına dönüştü. Kurumun ömrü uzundu: gelir kalemlerinin bir kısmı Cumhuriyet döneminde de bir süre bu çerçevede yönetilmeye devam etti.",
  kesinlik:"kesin",
  zincir:[],
  olay:["1875-10-06","1881-12-20"],
  kaynak:"TDV: duyun-i-umumiyye" , "ic_not": "16.12 TEYİT2 [okunmadi]: Akademik teyit yok. [k1: DergiPark PDF taranmış görüntü, metin okunamadı] || 17.12 P6 [tek]: Çift teyit SAYILMADI (iki madde aynı derleme ansiklopedisinden; özetten/eksik okuma). 1875 mali iflas ve 1881'de Duyun-i Umumiye'nin kurulup gelirlerin alacakli denetimine gecmesi iki metinde var; 6 Ekim 1875 yalniz k1'de, 20 Aralik 1881 ve anapara indirim orani teyitsiz. DIKKAT: iki madde ayni derleme ansiklopedisinin ayri maddeleri (farkli imza gorulmedi); brifteki 'ayni yayin sayilmaz' kurali siki uygulanirsa 'tek'e indirilmeli. [k1: Encyclopedia of Western Colonialism since 1450, 'Financing, Debt, and Financial Crises', https://www.encyclopedia.com/history/encyclopedias-almanacs-transcripts-and-maps/financing-debt-and-financial-crises] [k2: Encyclopedia of Western Colonialism since 1450, 'Empire, Ottoman', https://www.encyclopedia.com/history/encyclopedias-almanacs-transcripts-and-maps/empire-ottoman]"},

{ id:"kapitulasyon-diplomatik-araçtan-mali-bagimliliga", tur:"sebep-sonuc",
  kisa:"562 yıl önce bir ittifak hediyesi olarak başladı, gümrük egemenliğini elinden alarak bitti.",
  sebep:{ b:"Orhan Gazi'nin Cenevizlilerle imzaladığı ilk ticari imtiyaz — dönemin diplomatik/askerî ittifak aracı olarak tasarlanmış, tek taraflı ve geri alınabilir bir bağış", t:"1352-01-01" },
  sonuc:{ b:"Kapitülasyonların I. Dünya Savaşı arifesinde Osmanlı hükümetince tek taraflı olarak kaldırılması — dört asır süren imtiyaz rejiminin, gümrük ve adlî egemenliği yapısal biçimde sınırlayan bir mali bağımlılık ağına dönüşmüş hâliyle sona ermesi", t:"1914-09-09" },
  bag:"Kronolojinin 18 Şubat 1536 kaydı bu dönüşümü tek cümlede özetler: 'o gün diplomatik araç olan kapitülasyonlar, yüzyıllar içinde mali bağımlılığın kapısına dönüşecekti.' TDV'nin Ahidnâme maddesi ara halkayı doğruluyor: Fransa'dan (1536) sonra İngiltere (1580) ve Hollanda (1612) benzer imtiyazlar aldı; 18. yüzyılda birden çok Avrupa devleti 'en çok kayrılan millet' statüsüne ulaştı, ve gümrük resmini ilk %3'e indirmeyi başaran İngilizlerin ardından %5 ödeyen ötekiler de İngiliz bayrağı altında ticaret yapmaya başladı — yani kapitülasyonlar arasında rekabetçi bir aşağı çekme dinamiği vardı. 30 Mayıs 1740 kaydı ise dönüm noktasını taşır: imtiyazlar artık tek bir padişahla sınırlı olmaktan çıkıp kalıcı antlaşmaya bağlandı, 'tek taraflı feshedilemez hâle gelen kapitülasyon rejimi ancak Lozan'da kaldırılabildi' — 1914'teki kaldırma bile savaş koşullarında, tek taraflı bir ilandı ve hukuken ancak 1923 Lozan'da kalıcı hâle geldi.", ic_not_bag:"eski ifadeler: «Atlasın kendi 1536-02-18 kaydı (kaynak: fransa) …» · «Atlasın 1740-05-30 kaydı ise …» · «TDV'nin kapitülasyon maddesinin kendisi kısa bir tanım sayfası ve bu geniş tarihsel çerçeveyi ayrıca doğrulamadı; zincirin dayanağı bu yüzden atlasın kendi 1536/1740/1914 kayıtlarına ve `ahidname` maddesine dayanıyor.»",
  metin:"Kapitülasyon başta 'imtiyaz' demekti: bir Müslüman devletin, güvenli ticaret yapabilmeleri için Hıristiyan devletlere tek taraflı olarak tanıdığı bir bağıştı — padişah isterse geri alabilirdi, ve yabancı tüccar Osmanlı kadı mahkemesine değil kendi konsolosuna tâbi olurdu (adlî kapitülasyon). Zaman içinde üç eksende değişti: ① Süreklilik — 1352'de padişahın ölümüyle geçersiz kabul edilebilecek bir bağışken, 1740'tan sonra kalıcı antlaşmaya dönüştü; ② Kapsam — önce yalnız gümrük ve yargı ayrıcalığıyken, 1838 Balta Limanı ile Osmanlı pazarının bütününün (iç ticaret dahil) serbest rekabete açılmasının hukuki zeminine genişledi; ③ Sayı — 16. yüzyılda bir-iki devletle sınırlıyken 19. yüzyılda hemen bütün büyük Avrupa devletine 'en çok kayrılan millet' hükmüyle otomatik yayıldı. Bu üç eksen birleşince kapitülasyon, başlangıçtaki 'diplomatik jest'ten, Osmanlı hükümetinin kendi gümrük tarifesini ve kendi topraklarındaki yabancıları yargılama yetkisini belirleyemediği yapısal bir kısıtlamaya dönüştü. Kaldırılması bile bunu gösterir: hükümet bunu ancak Avrupa'nın Birinci Dünya Savaşı'yla meşgul olduğu bir anda, tek taraflı bir ilanla yapabildi.",
  kesinlik:"tartismali",
  zincir:["balta-limani-mehmed-ali-ticaret-acilimi"],
  olay:["1352-01-01|kapitülasyon","1536-02-18","1580-01-01|İngiltere","1612-07-06","1740-05-30","1838-08-16","1914-09-09","1923-07-24"],  // PAKET-A2 13 Eyl: 1352-01-01'de Çimpe ve Kirman maddeleri de vardı
  kaynak:"TDV: fransa · kapitulasyon · ahidname · baltalimani-muahedesi", ic_not_kaynak:"eski kaynak: TDV: fransa · kapitulasyon (kısa tanım sayfası, tam madde çekilemedi) · ahidname · baltalimani-muahedesi · atlasın 1536-02-18 ve 1740-05-30 kayıtlarının kendi metni" , "ic_not": "16.12 TEYİT2 [tek]: 1536 Fransa'ya ilk kapitülasyon (Süleyman), 14. yy ortasına izleyen az sayıda araştırmacı, 1914'te Babıâli'nin tek taraflı kaldırışı, Lozan'ın resmen kaldırması uyumlu. Sayfada Cenova/1352 yok; 1914 kaldırışı 'yürürlük 1 Ekim 1914' diye geçer, kartın 1914-09-09'u (ilan günü) teyitsiz; DergiPark makalesi 429 verdi. [k1: Encyclopedia.com, 'Capitulations, Middle East' (https://www.encyclopedia.com/history/encyclopedias-almanacs-transcripts-and-maps/capitulations-middle-east)] || 17.12 P6 [tek]: Çift teyit SAYILMADI (k2 tam metin izi yok; özetten/eksik okuma). Fransa ile Suleyman donemi antlasmasi, 1914'te tek tarafli kaldirma ve Lozan'da kesinlesme dogrulandi; 9 Eylul 1914 k1'de acikca var. Fransa antlasmasini k1 Subat 1535 der (kart/k2 1536); 1352 Ceneviz imtiyazi iki metinde de yok. [k1: Andrea Rapisardi Mirabelli, 'Capitolazione', Enciclopedia Italiana, 1930, https://www.treccani.it/enciclopedia/capitolazione_(Enciclopedia-Italiana)/] [k2: Encyclopedia.com, 'Capitulations, Middle East' (onceki turda okundu, bu turda yeniden acilmadi), https://www.encyclopedia.com/history/encyclopedias-almanacs-transcripts-and-maps/capitulations-middle-east]"},

// ── UYGULA-KART-0930 · 0082/H-0099 — Tashîh-i sikke, mecidiye ve çift metal düzeni ──
// Emre: "çift metal sistemi nedir, mecidiye sistemi nedir, önemi nedir? Ek okuma yapalım."
// Omurga OSMANLI-IC-0082'nin taslağından (denetim/OSMANLI-IC-0082-CEVAP.md §H-0099); TDV
// kurus (Şevket Pamuk) ve mecidiye (DİA) gövdeleri bu oturumda YENİDEN okundu, alıntılar
// tutuyor. Metin kopyalanmadı, yeniden yazıldı. Mükerrer taraması: havuzda "Tashih" 0,
// "mecidiye" geçen 7 kartın hiçbiri para konusu değil (OSMANLI-IC-0082 ölçümü).
{ id:"teknik-tashih-i-sikke-mecidiye-cift-metal", tur:"teknik-bilimsel",
  baslik:"Mecidiye ve çift metal düzeni — 1844'te para neden yeniden kuruldu, niçin yetmiş yıl dayandı?",
  kisa:"Bir kuruşun içindeki gümüş 1720'de 14,5 gramdı, 1844'te 1 grama inmişti. Tashîh-i sikke bu kaymayı durdurdu: gümüş kuruşu ve altın lirayı sabit bir orana bağladı — ve bu standart 1914'e kadar değişmedi.",
  metin:"■ Sorun: ayarı bozulmuş para\n"
    +"Osmanlı kuruşu bir asırdan uzun süre boyunca sürekli değer kaybetmişti. Şevket Pamuk'un TDV'deki hesabına göre bir kuruştaki saf gümüş 1720'de 14,5 gram iken 1824'te 2,4 grama, 1844'te 1 grama düştü. Aynı dönemde, 1760'ların ortasından 1844'e kadar, İstanbul'da gıda fiyatları on-on beş kat arttı; en hızlı artış 1808-1840 arasındaydı. Piyasada farklı türde ve bir kısmı ayarı bozuk (mağşûş) çok sayıda sikke dolaşıyordu.\n\n"
    +"■ KARAR VE UYGULAMA: DÖRT YIL SÜREN BİR DEĞİŞİM\n"
    +"Yeni para düzeni 26 Safer 1256 (29 Nisan 1840) tarihli fermanla başlatıldı; darphâne için gerekli aletler Londra'dan sipariş edildi. Eski paralar 25 Cemâziyelâhir 1259'da (23 Temmuz 1843) kesin olarak tedavülden kaldırıldı. İlk mecidiye 22 Nisan 1844'te, yarım mecidiye 18 Mayıs, çeyrek mecidiye 19 Mayıs 1844'te basıldı. Pamuk işlemi '1844 tarihli tashîh-i sikke' diye adlandırır.\n\n"
    +"■ ÇİFT METAL (BİMETALİZM) NEDİR?\n"
    +"Hem altının hem gümüşün tam değerli para olarak dolaşması ve ikisi arasındaki oranın devletçe SABİTLENMESİ. 1844 standardında 1 kuruş 1 gram saf gümüş, 1 altın lira 6,6 gram saf altın içeriyordu ve 100 gümüş kuruş 1 altın liraya eşitti. Buradan çıkan oran: 100 / 6,6 = 15,1 — yani 1 gram altın 15,1 gram gümüş ediyordu. Pamuk'un ifadesiyle Osmanlı Devleti böylece 'sabit kurla belirlenmiş çift metalli para düzenine' geçmiş oldu.\n\n"
    +"■ MECİDİYE NEDİR?\n"
    +"Abdülmecid adına basılan yeni sikkelerin adı. TDV'ye göre bu ad özellikle 20 kuruşluk GÜMÜŞ sikke için genelleşti; altın mecidiyeler de basıldı. Abdülmecid'in ölümüne kadar 15.312.329 altın ve 54.987.960 gümüş mecidiye darbedildi.\n\n"
    +"■ ÖNEMİ: KALICILIK\n"
    +"Pamuk'a göre reformun asıl önemi, benimsenen sikke standartlarının öncekilerin aksine kalıcı olması ve 1914'e kadar korunabilmesidir: altı Osmanlı padişahı aynı standartla para bastırdı. Bir asırlık tağşîş (ayar düşürme) döneminden sonra bu, paranın değerini yeniden sabitleyen ilk kalıcı düzenlemeydi.\n\n"
    +"■ SONU: GÜMÜŞÜN DÜŞÜŞÜ\n"
    +"Çift metal düzeni sabit orana dayanıyordu; 1870'lerde dünyada gümüş bollaşıp değeri düşünce bu oran tutmaz oldu. Osmanlı Devleti de 1879'da çift maden düzenini kaldırmaya yöneldi.",
  kesinlik:"kesin",
  olay:["1844-01-01|Tashîh-i sikke"],
  kaynak:"TDV: kurus (Şevket Pamuk — gümüş içeriği 1720/1824/1844, fiyatlar, 1844 standardı, 15,1 paritesi, 1914'e kadar kalıcılık, 1879) · mecidiye (DİA — mağşûş sikkeler, 29 Nisan 1840 fermanı, Londra aletleri, 23 Temmuz 1843, 22 Nisan / 18-19 Mayıs 1844, basım adetleri) — ikisi 30 Eylül 2026'da okundu",
  ic_not:"Kronoloji maddesi (olaylar_ek2.js:21) d: 'altın lira (Mecidiye) esaslı' der; TDV mecidiye'ye göre ad asıl 20 kuruşluk GÜMÜŞ sikkede genelleşti — madde metni UYGULA-OLAYLAR/koordinatöre bildirildi, bu kart ona dokunmadı. Madde günü 1844-01-01 (yıl) Pamuk'un '1844 tarihli'siyle uyumlu; ilk mecidiyenin darbı 22 Nisan 1844 (DİA). || 16.12 TEYİT2 [okunmadi]: DergiPark kaynakları (Pamuk'un TDV sayısı; makale dosyaları) 429 Too Many Requests verdi; arama özeti dışında sayfa okunamadı. 1 gr gümüş/6,6 gr altın/100 kuruş oranı yalnız arama özetinde (okuma sayılmaz)." }

];
