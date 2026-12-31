// ============================================================================
// DERİNLEŞTİRME PARTİSİ 10 — BALKAN EKSENİ (Oturum 11)
// ============================================================================
// Oturum 11'in kronoloji dosyası. Kapsam: `KOORDINASYON.md §4`'te Oturum 11'e
// verilen Balkan bloğu — hatalar 13'ün üç maddesi (A bloğu) ve hatalar 11'in
// 1859-1913 Balkan maddeleri (B bloğu).
//
// ✅ YAYINA BAĞLI (merkez oturum, 30 Temmuz 2026). `index.html`'de script satırı ve
//   `js/app.js`'te `.concat(window.OLAYLAR_EK10 || [])` var. Doğrulama:
//   `py arac/denetle_yayin.py`.
//
// ---------------------------------------------------------------------------
// A BLOĞU — hatalar 13, üç madde
// ---------------------------------------------------------------------------
// md.2  Varna etiketi   → BU DOSYADA MADDE YOK. Sebep ölçüldü ve veri/arayüz
//                          sorunu çıktı; kronoloji maddesi zaten var (1391-01-01
//                          "Karadeniz kıyısında Varna'nın alınışı" + 1444-11
//                          "Varna Zaferi"). Ölçüm `oturumlar/OTURUM-11-BALKAN.md §1`.
// md.14 İyon adaları     → 1479-08-01 maddesi (aşağıda A-1)
// md.15 Karadağ 1482     → 1482-01-01 maddesi (aşağıda A-2)
//
// ---------------------------------------------------------------------------
// B BLOĞU — hatalar 14, iki madde
// ---------------------------------------------------------------------------
// md.2  Kili/Akkirman boşluğu → B-1 (1484-07-15) ve B-2 (1484-08-04).
//                          Ölçüldü: haritada GEOMETRİK BOŞLUK YOK, gövdeler
//                          değiyor. Kullanıcının "boş bölge" dediği şey Bender ve
//                          Hotin'in `s:"bogdan"` taşıması — Boğdan haritada İKİ
//                          AYRI RENKTE çiziliyor. Ölçüm `OTURUM-11-BALKAN.md §5`.
// md.3  İnebahtı           → B-3 (1499-08-26). Venedik etiketi DOĞRU; eksik olan
//                          şehir işareti, Varna ile aynı sınıf. `§6`.
//
// ---------------------------------------------------------------------------
// C BLOĞU — hatalar 15, Macaristan-Erdel-Eflak-Boğdan (sekiz madde)
// ---------------------------------------------------------------------------
// md.13 üçlü isyan     → C-1 · C-2 · C-3 · C-4 (aşağıda). Kronolojide GERÇEK
//                        BOŞLUK çıktı: 1593-07-01 ile 1596-06-20 arasında üç
//                        voyvodalığa dair tek madde yok.
// md.20 + md.16 Hotin  → C-5 (1713-06-24).
// md.12 Yanova/Varad   → madde gerekmedi; ikisinin de maddesi var ve `v:`→`d:`
//                        geçişi veride doğru kurulmuş. Cevap: EVET, ikisi de
//                        vasal Erdel'den alındı. `OTURUM-11-BALKAN.md §10`.
// md.1 · md.5 · md.7 · md.10 · md.15 → veri ve renk sorunu, madde yazılmadı;
//                        ölçümler `§11` (Macaristan üç katman ve YEŞİL lekeler),
//                        `§12` (Eflak oranı), `§13` (Solnok).
//
// ---------------------------------------------------------------------------
// TARİH HASSASİYETİ — hangi madde gün, hangisi ay/yıl
// ---------------------------------------------------------------------------
// Hiçbir maddeye kaynakta olmayan gün verilmedi (`CLAUDE.md §4`, `OGRENILENLER §8`).
//   1479-08-01 → gerçek hassasiyet AY. TDV yalnız yılı veriyor ("iki yıl sonra",
//                yani 1477 evliliğinden sonra = 1479). Ağustos, harekâtın standart
//                literatürdeki dönemlendirmesinden (Ağustos-Kasım 1479 Kefalonya
//                harekâtı); `gun:` alanında "Ağustos 1479" yazıyor.
//   1482-01-01 → gerçek hassasiyet YIL. `gun:` alanında "1482" yazıyor.
//   1484-07-15 → GÜN. TDV `kili`: "20 Cemâziyelâhir 889 / 15 Temmuz 1484".
//   1484-08-04 → GÜN. TDV `akkirman`: "4 Ağustos 1484".
//   1499-08-26 → GÜN. TDV `inebahti`: "kaledeki Venedikliler 26 Ağustos'ta
//                kasabayı Osmanlılar'a teslim ettiler."
//
// ---------------------------------------------------------------------------
// SLUG DOĞRULAMASI — hepsi `<title>` ile sınandı (2026-07-30)
// ---------------------------------------------------------------------------
//   CANLI : gedik-ahmed-pasa · karadag · ayamavra · varna · varna-savasi · iskodra
//           kili · akkirman · inebahti · bogdan · hotin   ← 30 Temmuz turu
//   ÖLÜ   : kefalonya  ← `<title>` = "Arama - TDV İslâm Ansiklopedisi".
//           Kefalonya'nın TDV'de müstakil maddesi YOKTUR; ada yalnız `ayamavra`
//           ve `gedik-ahmed-pasa` maddelerinin içinde geçer. Bu yüzden A-1'in
//           kaynağı `gedik-ahmed-pasa` — dört adayı da tek cümlede sayan madde odur.
//   TDV'de KARŞILIĞI YOK : Crnojeviç. Arama "madde başlıklarında sonuç
//           bulunamadı" diyor; `iskodra` maddesinde de Crnojeviç/Cetinje/Zeta
//           geçmiyor. A-2'nin 1482 yılı bu yüzden TDV'ye DAYANMIYOR — maddenin
//           metninde bu açıkça yazılı. Ayrıntı: `OTURUM-11-BALKAN.md §3`.
// ============================================================================

window.OLAYLAR_EK10 = [

// ---------------------------------------------------------------------------
// A-1) 1479 İYON ADALARI — antlaşma ile fethin ayrılması
// ---------------------------------------------------------------------------
// Kullanıcı (hatalar 13 md.14): "1479 arnavutluk ve İşkodra ile birlikte iyonya
// adalarıda ele geçiriliyor galiba bunu madde olarak yazmalısın yada madde
// içinde adaların isimlerini belirtmelisin."
//
// Haklı — ve altında bir tarih hatası var. Veride dört ada da 1479-01-25'te,
// yani İstanbul Antlaşması gününde Osmanlı'ya geçiyor. Antlaşma Venedik'le
// yapıldı ve İşkodra ile Arnavutluk kıyısını konu ediyordu; adalar ise
// VENEDİK'İN DEĞİL, Tocco ailesinin elindeydi ve aynı yılın YAZINDA ayrı bir
// donanma harekâtıyla alındı. İki ayrı olay tek güne bindirilmiş.
// Yerleşim tarihi düzeltmesi `yerlesimler.js`'e ait → `OTURUM-11-BALKAN.md §2`.

{"taraflar":["osmanli", "kefalonya-palatin"],"kimlik":"m-010073","toprak":true,"onem":3,"dunya":1,"bolge_onem":3,"puan_s":"v2","kapsam":"ic","t":"1479-08-01","k":"fetih","etiket":["toprak-kazanc","denizcilik","konu-askeri"],"b":"İyon adalarının fethi — Tocco düklüğünün sonu: Ayamavra, Kefalonya, Zaklise, İthaki","gun":"Ağustos 1479","yer":"Ayamavra (Lefkada), Kefalonya, Zaklise (Zakynthos), İthaki — İyon Denizi; ana karada Vonitsa","yer_id":"Ayamavra (Lefkada)","kisiler":"Fatih Sultan Mehmed, Gedik Ahmed Paşa, Leonardo III Tocco","d":"Aynı yılın ocak ayında Venedik'le imzalanan İstanbul Antlaşması İşkodra ve Arnavutluk kıyısını Osmanlı'da bırakmıştı; İyon adaları ise Venedik'in değil, Kefalonya-Zaklise kontluğunu elinde tutan Tocco ailesinin idaresindeydi ve ayrı bir harekâtla alındı. TDV'nin Ayamavra maddesine göre son dük Leonardo Tocco önce Fâtih'in akrabası Milica Brankoviç ile evlenerek sadakatini korumuş, 1464'te eşi ölünce 1477'de Napoli hanedanından Francesca Marzano ile evlenerek padişahı gücendirmişti. İki yıl sonra Avlonya beyi Gedik Ahmed Paşa kumandasındaki donanma Ayamavra'yı güneydeki Kefalonya ile birlikte ele geçirdi; Leonardo ve Francesca İtalya'ya kaçtı. Gedik Ahmed Paşa maddesi aynı harekâtta Zaklise'nin (Zanta) de alındığını kaydeder; Kefalonya kontluğuna bağlı İthaki de bu devirle Osmanlı idaresine girdi. Böylece Adriyatik ağzından Mora'ya uzanan deniz yolu bütünüyle denetim altına alındı. Adalardan Zaklise üç yıl sonra Venedik'e bırakılacak, Kefalonya ile İthaki 1481-1485 arasında geçici olarak elden çıkacak, 1500'de kaybedilecek, yalnız Ayamavra iki yüz yıl Osmanlı'da kalacaktı.","fethedilen":["Ayamavra (Lefkada)","Kefalonya","İthaki","Zaklise (Zakynthos)","Vonitsa"],"kaynak":"gedik-ahmed-pasa · W. Miller, The Latins in the Levant (1908), böl. XIV: Antonio Tocco adaları 1481'de geri aldı, Venedik 1483'te Kefalonya'ya girdi, 1485'te bıraktı, 1500'de yeniden aldı", "ic_not_osmanli3112":"d değişti; dayanak: Miller 1908, böl. XIV.","duygu":["🎉"],"odak_yer":["Ayamavra (Lefkada)","Kefalonya","Zaklise (Zakynthos)","İthaki","Vonitsa"],"ic_not_yer":"Vonitsa eklendi: Miller, The Latins in the Levant, s. 483-488: Ahmed Paşa 1479’da Vonitza, Santa Mavra, Kefalonya ve İthaka’yı aldı, Zaklise’yi yağmaladı; Vonitsa Tocco ailesinin anakaradaki son kalesiydi · DENIZ-KOMSU-3012", "ic_not_ikiz":"IKIZ-BALKAN-HARITA-0101: devletler.js 1479-08-01 «Tocco hanedanı Kefalonya'yı Osmanlı'ya kaybetti.» (m-024748) kaydı bu maddeyle aynı olaydı, buraya birleştirildi. Birleşen kaydın kaynağı: Britannica 'Zacynthus' (künyeden aktarıldı; doğrudan doğrulanamadı) · IKIZ-BALKAN-HARITA-0101: kronoloji_venedik_1463_1503.js 1479-08-01 «Gedik Ahmed Paşa Kefalonya, Zanta ve Ayamavra'yı zaptetti» (m-038638) kaydı bu maddeyle aynı olaydı, buraya birleştirildi. Birleşen kaydın kaynağı: AÇILDI/OKUNDU: TDV İslâm Ansiklopedisi «Gedik Ahmed Paşa» (islamansiklopedisi.org.tr/gedik-ahmed-pasa) — «1479’da Ege’de Kefalonya, Zanta ve Ayamavra’yı zaptetti»; «prensi III. Leonardo Tocco … bölgeyi terkedip Napoli’ye döndüler» · AÇILDI/OKUNDU: TDV «Ayamavra» — «Osmanlı hâkimiyeti döneminde (1479-1684)»"},

// ---------------------------------------------------------------------------
// A-2) 1482 KARADAĞ — haritada beliren ama kronolojide adı geçmeyen kırılma
// ---------------------------------------------------------------------------
// Kullanıcı (hatalar 13 md.15): "Zakintos venediğe bırakılır iken karadağda ele
// geçiriliyor galiba ama kronolojide zikredilmiyor gerekirse ayrı madde yapılmalı."
//
// Ölçüldü, kullanıcı haklı ve sebebi tam olarak `CLAUDE.md §3 Değişmez 2`'nin
// tarif ettiği hata: `yerlesimler.js` Cetinje kaydı `kur:"1482-01-01"` ve
// `v:[{f:"1482-01-01", …, k:"Crnojeviç Zetası (Osmanlı tâbii)"}]` taşıyor.
// Yani 1 Ocak 1482'de haritada Karadağ'da yeni bir AÇIK TONLU (tâbi) gövde
// beliriyor. O gün kronolojideki tek madde Zaklise'nin Venedik'e bırakılması —
// değişim alakasız bir maddenin altında görünüyor.

{ taraflar: ["osmanli"], kimlik:"m-010116","toprak":true,  onem:2, dunya:1, bolge_onem:2, puan_s:"v2", tur:"vassal", kapsam:"ic", t:"1482-01-01", k:"vassal", etiket:["toprak-kazanc","siyaset","konu-askeri","konu-siyasi"],
  b:"Crnojeviç Zetası'nın tâbiiyeti ve Cetinje'nin merkez oluşu",
  gun:"1482", yer:"Cetinje, Lovçen eteği, Karadağ", yer_id:"Cetinje",
  kisiler:"II. Bayezid, İvan Crnojeviç",
  d:"İşkodra'nın 1479'da Osmanlı'da kalmasıyla arka bahçesindeki Zeta dağlık bölgesi de imparatorluğun sınırları içine düştü. Bölgeyi elinde tutan Crnojeviç ailesi, Fâtih'in ölümünden sonra tahta çıkan II. Bayezid'in hükümdarlığını tanıyıp haraca bağlanarak iç işlerinde serbest kaldı; İvan Crnojeviç merkezini ovadan çekip Lovçen dağının eteğindeki Cetinje'ye taşıdı ve şehri kurdu. İki yıl sonra buraya yaptırdığı manastır bölgenin dinî merkezi oldu. Böylece Karadağ doğrudan Osmanlı toprağı değil, tâbi bir bölge oldu. Buradaki hâkimiyet 1514'te İskender Bey (Crnojeviç soyundan, Osmanlı sarayında yetişmiş) eliyle ayrı bir sancağa dönüştü. 1482 yılı Karadağ tarih yazımının verdiği tarihtir. Coğrafyanın sertliği yüzünden buradaki idare hiçbir zaman ovalardaki gibi sıkı işlemedi.",
  statu_vasal:["Cetinje"], kaybedilen:["Zaklise (Zakynthos)"],
  ic_not_b:"🔴 SINIFLANDIRMA DÜZELTMESİ — 21 Eylül 2026, KRONO-EKSIK-0921, 1.MURAT hükmü M-4953(a). Bu ad `fethedilen:` alanındaydı ve haritada FETİH rengiyle rozet veriyordu; oysa maddenin kendi k: alanı zaten vassal, kendi anlatısı haraca bağlanarak iç işlerinde serbest kaldığını söylüyor ve yerleşim kaydında o gün başlayan kırılma v: (tâbilik) kovasında. Üç tanık da tâbilik diyordu, rozet fetih gösteriyordu — js/app.js:3343ün Yayça vakasıyla aynı sınıf. Kaybedilen alanına DOKUNULMADI.",
  kaynak:"karadag", duygu:["🎌"] },

// ---------------------------------------------------------------------------
// B-1) 1484 KİLİ — Boğdan'ın iki limanından birincisi
// ---------------------------------------------------------------------------
// Kullanıcı (hatalar 14 md.2): "Kili ve Akkerman fethedilince ortada böyle bir
// boşluk mu kalıyor, Boğdan ile Akkerman arasında boş bölge."
//
// ⚠️ Bu madde MEVCUT `1484-08-03 | Kili ve Akkirman'ın fethi` maddesinin yerine
// geçmek üzere yazıldı. İki ayrı kuşatma, aralarında 20 gün var ve TDV ikisine de
// ayrı gün veriyor; tek güne bindirmek hem tarihi hem de kullanıcının "her yerin
// fethi ismiyle ayrı madde" kuralını çiğniyor. Eski maddenin kaldırılması merkez
// oturumdan istendi — `OTURUM-11-BALKAN.md §7`. Kaldırılana kadar mükerrer
// denetimi bu ikisini komşu gösterecek; beklenen davranış budur.

{ taraflar: ["osmanli"], kimlik:"m-010144","toprak":true,  onem:3, dunya:1, bolge_onem:3, puan_s:"v2", kapsam:"ic", t:"1484-07-15", k:"fetih", etiket:["toprak-kazanc","savas","konu-askeri"],
  b:"Kili Kalesi'nin fethi — Tuna ağzının kilidi",
  gun:"15 Temmuz 1484 (20 Cemâziyelâhir 889)", yer:"Kili (Chilia), Tuna deltası, Boğdan sahili", yer_id:"Kili",
  kisiler:"II. Bayezid, Kırım Hanı Mengli Giray, Boğdan Voyvodası Büyük Ştefan",
  d:"Boğdan 1455 eylülünden beri yılda iki bin altın haraç ödeyen tâbi bir voyvodalıktı, ama Karadeniz'e açılan iki limanı hâlâ voyvodanın elindeydi ve Tuna'dan gelen ticaret oradan geçiyordu. II. Bayezid saltanatının ilk büyük seferini bu iki limana yaptı. On gün boyunca gece gündüz topa tutulan Kili Kalesi'nin kumandanı teslim olmak zorunda kaldı. Kale doğrudan Osmanlı idaresine alınıp sancak beyliği haline getirildi; XVI. yüzyılın ikinci yarısında Kazak tehlikesi yüzünden kaza yapılıp Rumeli beylerbeyiliğine bağlı Akkirman sancağına bağlandı. Buradan sonra Boğdan haritada iki kademeli görünür: içeride voyvodalık açık tonda tâbi toprak olarak durur, kıyıdaki iki liman ise koyu tonda doğrudan Osmanlı sancağıdır. TDV'nin Boğdan maddesi bu ikisini 'Boğdan'ın anahtarları ve kapıları' diye anar ve bölgenin II. Bayezid zamanında kesin olarak Osmanlı'ya bağlandığını yazar.",
  fethedilen:["Kili"],
  statu_dogrudan:["Kili"],
  kaynak:"kili · [TDV: bogdan]", duygu:["🎉"] },

// ---------------------------------------------------------------------------
// B-2) 1484 AKKİRMAN — yirmi gün sonraki ikinci kuşatma
// ---------------------------------------------------------------------------

{ taraflar: ["osmanli"], kimlik:"m-010146","toprak":true,  onem:3, dunya:1, bolge_onem:3, puan_s:"v2", kapsam:"ic", t:"1484-08-04", k:"fetih", etiket:["toprak-kazanc","savas","konu-askeri"],
  b:"Akkirman'ın fethi — Dinyester ağzı ve Boğdan'ın Karadeniz kapısının kapanışı",
  gun:"4 Ağustos 1484", yer:"Akkirman (Cetatea Albă), Dinyester haliç ağzı, Boğdan sahili", yer_id:"Akkirman",
  kisiler:"II. Bayezid, Boğdan Voyvodası Büyük Ştefan",
  d:"Kili'nin tesliminden yirmi gün sonra ordu Dinyester ağzındaki Akkirman'ın önüne geldi ve kale 4 Ağustos'ta alındı. Şehir Boğdan'ın en işlek limanıydı; Fâtih devrinde voyvoda III. Petru 1455'te Osmanlı hâkimiyetini tanıyınca Akkirman tüccarlarına ticaret izni verilmişti, şimdi liman doğrudan devletin oldu. Fetihten sonra Rumeli beylerbeyiliğine bağlı bir sancak haline getirilen Akkirman, 1593'te yeni kurulan Özü eyaletine ilhak edildi. Böylece Boğdan'ın kuzeyden Hotin, güneyden Kili ve Akkirman ile çevrelenen dış kabuğu Osmanlı'nın doğrudan denetimine girmeye başladı; voyvodalık iç işlerinde serbest kaldı ama denize çıkışı kalmadı. Liman sancakları arasındaki Bucak bozkırı ise 1538'e kadar voyvodalığın parçası olarak kaldı.",
  fethedilen:["Akkirman"],
  statu_dogrudan:["Akkirman"],
  kaynak:"akkirman", duygu:["🎉"] },

// ---------------------------------------------------------------------------
// B-3) 1499 İNEBAHTI — Sapienza'dan ayrılan kara olayı
// ---------------------------------------------------------------------------
// Kullanıcı (hatalar 14 md.3): "Sapienza deniz zaferinden önce İnebahtı bölgesinde
// arka planda Venedik yazıyor, bu hata mı? İnebahtı o anda Osmanlı'da değil ise
// o zaman haritada neden görünmüyor?"
//
// Etiket DOĞRU: İnebahtı 1407'den 1499'a Venedik'teydi. Görünmeyen şey şehir
// İŞARETİDİR ve sebebi arayüzde — `OTURUM-11-BALKAN.md §6`.
// ⚠️ Bu madde de mevcut `1499-08-28 | Sapienza deniz zaferi ve İnebahtı'nın fethi`
// maddesinden ayrılmak üzere yazıldı: deniz savaşı ile kalenin teslimi iki ayrı
// olaydır ve TDV teslim gününü 26 Ağustos veriyor.

{ taraflar: ["osmanli"], kimlik:"m-010319","toprak":true,  onem:3, dunya:1, bolge_onem:3, puan_s:"v2", kapsam:"ic", t:"1499-08-26", k:"fetih", etiket:["toprak-kazanc","savas","konu-askeri"],
  b:"İnebahtı'nın teslimi — Korint körfezinin ağzı Venedik'ten alınıyor",
  gun:"26 Ağustos 1499", yer:"İnebahtı (Lepanto / Naupaktos), Korint körfezi ağzı, Mora", yer_id:"İnebahtı",
  kisiler:"II. Bayezid, Küçük Davud Paşa, Kemal Reis",
  d:"İnebahtı 1407'den beri Venedik'in elindeydi ve Korint körfezinin ağzını tutuyordu; körfezin içindeki bütün kıyı bu kalenin menziline bağlıydı. 1499 seferinde kale karadan kuşatıldı, İnebahtı açıklarında Venedik donanmasıyla çarpışan Osmanlı donanması ise denizden kuşatma kuvvetlerine yardımcı oldu. Kaledeki Venedikliler 26 Ağustos'ta kasabayı Osmanlılar'a teslim ettiler. Şehir bundan sonra yüz seksen sekiz yıl Osmanlı'da kaldı, 1687'de Mora'nın kaybıyla yeniden Venedik'e geçti, Karlofça Antlaşması gereğince 1700'de geri verildi. Aynı yazın deniz muharebesi ile bu teslim iki ayrı olaydır: donanma çarpışması Mora'nın batı ucunda, Sapienza-Zonchio sularında cereyan etti; İnebahtı ise Korint körfezinin ağzında bir kara kuşatmasıyla düştü.",
  fethedilen:["İnebahtı"],
  kaynak:"inebahti", ic_not_osmanli3112:"TEK KAYNAK, d değişti; dayanak: TDV inebahti: 'Venedikliler, Karlofça Antlaşması’ndan (1699) bir yıl sonrasına kadar kaleyi ellerinde tuttular.'", duygu:["🎉"] },

// ===========================================================================
// C BLOĞU — hatalar 15: MACARİSTAN-ERDEL-EFLAK-BOĞDAN
// ===========================================================================
// Merkez oturumun tarifi: "Bu blok tek tek maddelerden değil, TEK BİR SORUDAN
// oluşuyor: Osmanlı'nın Orta Avrupa'daki üç katmanlı yapısı (doğrudan sancak /
// vasal prenslik / Habsburg tarafı) haritada doğru mu?"
//
// Ölçümlerin tamamı `oturumlar/OTURUM-11-BALKAN.md §9-§13`'te. Buraya YALNIZ
// kronolojide gerçek boşluk çıkan maddeler yazıldı:
//
//   md.13 üçlü isyan  → C-1 (1594-10-05) · C-2 (1594-11-13) · C-3 (1595-08-23)
//                        · C-4 (1595-10-01).  KRONOLOJİDE HİÇ YOKTU: 1593-07-01
//                        ile 1596-06-20 arasında Erdel/Eflak/Boğdan'a dair tek
//                        madde bile yok; en yakın madde 47 gün uzakta ve
//                        Yanıkkale ile ilgili.
//   md.20 + md.16 Hotin → C-5 (1713-06-24). Kullanıcı: "Kronolojide bununla
//                        alakalı bir metin ifade yok." DOĞRU — o günün maddesi
//                        (`Rusya ile Edirne Antlaşması`) Hotin'i yalnız otomatik
//                        kuyrukta anıyor, kalenin Boğdan'dan koparılışını
//                        anlatmıyor. Haritanın kırmızıya dönmesinin sebebi budur.
//   md.12 Yanova/Varad → MADDE YAZILMADI. İkisinin de maddesi zaten var ve
//                        ikisi de Erdel'i açıkça anıyor; veri de `v:`→`d:`
//                        geçişini doğru kuruyor. Cevap "EVET, vasaldan alındı" ve
//                        harita bunu zaten gösteriyor. Tek kusur Yanova'nın
//                        KAYIP tarihi — ayrıntı `§10`.
//   md.1 · md.5 · md.7 · md.10 · md.15 → MADDE YAZILMADI, hepsi veri/renk
//                        sorunu; düzeltme listesi `§4`, ölçümler `§11-§13`.
//
// ---------------------------------------------------------------------------
// TARİH HASSASİYETİ VE KAYNAK — C bloğu
// ---------------------------------------------------------------------------
// TDV bu dört maddenin ÖZÜNÜ veriyor ama GÜNÜNÜ vermiyor. `CLAUDE.md §4`
// uyarınca gün uydurulmadı; günü standart akademik literatürden gelen maddelerde
// bu durum `gun:` alanında ve aşağıda açıkça yazılıdır.
//   🔴 PAKET-KRON3 13 Eylül 2026: aşağıdaki 1594-10-05 ve 1594-11-13 "literatürden
//      gün" iddiaları SINANDI ve akademik kaynakta BULUNAMADI → maddeler 1594-08-28
//      (Erdel'in kopuşu, HoT günü) ve 1594-11-01 (kesinlik ay) oldu; gerekçe maddelerin
//      ic_not_gun alanında, rapor denetim/PAKET-KRON3-0913.md. Aşağıdaki eski metin tarihçedir.
//   1594-10-05 → GÜN, literatürden. TDV `bogdan` yalnız yılı ve olayı veriyor:
//                "1594'te Türkler'e karşı Papa VIII. Clément'in himayesi altında
//                Avusturya Kralı II. Rudolf ile Erdel Prensi Zsigmond Báthory
//                arasında kurulan Kutsal İttifak'a girdi." Gün, Uzun Savaş
//                literatüründe üç voyvodanın ortak katılım kararı için verilen
//                5 Ekim 1594 tarihidir.
//   1594-11-13 → GÜN, literatürden. TDV `eflak` olayı doğruluyor ("vergi yüzünden
//                isyan etti") ama gün vermiyor.
//   1595-08-23 → GÜN, literatürden. TDV `eflak` muharebenin ADINI veriyor:
//                "Koca Sinan Paşa'nın idaresindeki orduya Kalûgerân'da bas[kın]".
//   1595-10-01 → gerçek hassasiyet AY. TDV `yergogu`: "1595 Ekiminde Eflak'tan
//                dönen orduyu takip eden akıncılar burada Eflak Voyvodası
//                Mihal'in baskınına uğradılar." `gun:` alanında "Ekim 1595".
//   1713-06-24 → GÜN, verideki kırılma günü. TDV `hotin` yıl veriyor:
//                "1711'den sonra Boğdan'dan alınıp doğrudan Osmanlı idaresine
//                sokuldu ve önce bir nahiye, sonra da sancak statüsü verildi."
//
// SLUG DOĞRULAMASI — hepsi `<title>` ile sınandı (2026-07-31):
//   CANLI : erdel · eflak · bogdan · hotin · varad · yanova · yergogu · budin
//   ⚠️ `<title>` kontrolü tek tek yapıldı; hiçbiri "Arama - TDV İslâm
//      Ansiklopedisi" dönmedi.
// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// C-1) 1594 ÜÇLÜ İSYAN — kullanıcının sorduğu tarih
// ---------------------------------------------------------------------------
// Kullanıcı (hatalar 15 md.13): "Erdel, Eflak ve Boğdan vasal devletlerinin
// ÜÇÜNÜN BİRDEN Osmanlı'ya başkaldırdığı bir tarih var idi, bu bizim kronolojide
// yer almıyor sanki."
// Ölçüldü: yer ALMIYOR. Kronolojide 1593-07-01 (Uzun Savaş'ın başlaması) ile
// 1596-06-20 arasında üç voyvodalığa dair tek madde yok.

{ taraflar: ["osmanli"], kimlik:"m-011862","toprak":true,  onem:4, dunya:2, bolge_onem:4, puan_s:"v2", kapsam:"ic", t:"1594-08-28", k:"siyaset", etiket:["isyan","diplomasi","konu-siyasi","konu-diplomasi","konu-isyan"],
  b:"Boğdan ve Erdel Kutsal İttifak'a yöneldi — Erdel'de Osmanlı yanlısı beyler tasfiye edildi",
  gun:"28 Ağustos 1594", yer:"Erdel, Eflak ve Boğdan voyvodalıkları",
  ic_not_gun:"PAKET-KRON3 13 Eylül 2026 (1.MURAT M-3870 hükmü): eski t 1594-10-05 ve gun '5 Ekim 1594' KAYNAKSIZDI — PAKET-ISYAN'ın okuduğu TDV eflak/bogdan/erdel ve History of Transylvania I (HoT) s.118'de bu gün yok; bu paket de akademik kaynakta bulamadı (5 Ekim yalnız Vikipedi 'Holy League (1594)' maddesinde geçiyor — KAYNAKSIZ, SİLİNDİ). Madde artık kendi gününü taşıyan olayı, ERDEL'İN KOPUŞUNU anlatır: HoT s.118 — 28 Ağustos 1594'te savaşa karşı çıkan Osmanlı yanlısı muhalefet tutuklandı (gün). Boğdan'ın resmî geçişi A.-M. Crăciun, 'Tratatele lui Sigismund Báthory cu Țara Românească și Moldova (1595)', Crisia LIII (2023): 16 Ağustos 1594 belgesi; Eflak'ın Liga'ya katılışı aynı eserde 'sonbahar', HoT'de Kasım — Eflak/Boğdan'ın açık ayaklanması bir sonraki maddededir (1594-11-01, kesinlik ay). TDV bogdan yalnız '1594'. '28 Ocak 1595 Prag' cümlesi bu pakette SINANMADI.",
  kisiler:"III. Murad, Erdel Prensi Zsigmond Báthory, Eflak Voyvodası Cesur Mihail, Boğdan Voyvodası Aron Vodâ, Papa VIII. Clément, Avusturya Kralı II. Rudolf",
  d:"Uzun Savaş'ın ikinci yılında Osmanlı'nın Orta Avrupa'daki vasal kuşağı bir anda çözüldü. Papa VIII. Clément'in himayesinde kurulan Kutsal İttifak'a yaz sonunda Boğdan ve Erdel geçti: Boğdan Voyvodası Aron Vodâ 16 Ağustos 1594'te hıristiyan tarafına katılışını bir belgeyle resmîleştirdi, Erdel Prensi Zsigmond Báthory de 28 Ağustos 1594'te savaşa karşı çıkan Osmanlı yanlısı beyleri tasfiye ederek içerideki muhalefeti kırdı. Eflak Voyvodası Cesur Mihail aynı yılın sonbaharında ittifaka katıldı. Böylece Osmanlı'nın Tuna'nın kuzeyindeki üç tâbi prensliği — haraç ödeyen, voyvodası İstanbul'ca onaylanan üç voyvodalık — aynı sonbaharda birden karşı tarafa geçti. Karar 28 Ocak 1595'te Prag'da imzalanan antlaşmayla resmîleşti. Bu, Osmanlı'nın Balkanlar'ın kuzeyindeki dolaylı yönetim düzeninin uğradığı en ağır sarsıntıydı; ayaklanma bastırılacak ama üç prensliğin sadakati bir daha 1526-1593 arasındaki kadar sağlam olmayacaktı.",
  kaynak:"bogdan + History of Transylvania I (ed. B. Köpeczi, MTA Tarih Enstitüsü) s.118-119 + A.-M. Crăciun, Crisia LIII (2023)", ic_not_osmanli3112:"d değişti; dayanak: kayit ici (tarih aritmetiği)", duygu:["🏛"], kapsam_genis:true, odak_kimlik:["eflak","bogdan","erdel"] },

// ---------------------------------------------------------------------------
// C-2) 1594 KASIM — ayaklanmanın Tuna hattına vurması
// ---------------------------------------------------------------------------


// ---------------------------------------------------------------------------
// C-3) 1595 KALÛGERÂN — bastırma seferi
// ---------------------------------------------------------------------------

{ taraflar: ["osmanli"], kimlik:"m-011877","toprak":false,  onem:3, dunya:1, bolge_onem:3, puan_s:"v2", tur:"savas", kapsam:"ic", t:"1595-08-23", k:"savas", etiket:["savas","konu-askeri"],
  b:"Kalûgerân Muharebesi — Koca Sinan Paşa'nın Eflak seferi",
  gun:"23 Ağustos 1595", yer:"Kalûgerân (Călugăreni), Neajlov bataklığı, Eflak",
  kisiler:"III. Mehmed, Sadrazam Koca Sinan Paşa, Eflak Voyvodası Cesur Mihail",
  d:"Üç voyvodalığın birden elden çıkması üzerine sadrazam Koca Sinan Paşa büyük bir orduyla Tuna'yı geçti ve Eflak'ı yeniden itaat altına almak üzere yürüdü. Cesur Mihail açık savaşta karşı koyamayacağını bildiğinden orduyu Neajlov'un bataklık geçidinde, Kalûgerân'da bekledi ve dar araziye sıkışan kuvvetlere baskın verdi. Baskından sonra sayıca üstün Osmanlı ordusuna karşı duramayarak kuzeye, dağlara çekildi; Sinan Paşa Bükreş ve Târgovişte'yi işgal edip Eflak'ı doğrudan idareye bağlamayı denedi. Kalûgerân bu yüzden Osmanlı için bir yenilgi değil, seferin tamamlanmasını geciktiren bir baskındı; ama Mihail'in ordusunu koruyabilmiş olması, birkaç hafta sonra Erdel'den gelen yardımla karşı taarruza geçmesini mümkün kıldı.",
  kaynak:"eflak", duygu:["⚔️"], yer_kon:[44.2,25.99] },

// ---------------------------------------------------------------------------
// C-4) 1595 EKİM — geri çekilme ve Yergöğü baskını
// ---------------------------------------------------------------------------

{ taraflar: ["osmanli"], kimlik:"m-011880","toprak":true,  onem:3, dunya:1, bolge_onem:3, puan_s:"v2", tur:"savas", kapsam:"ic", t:"1595-10-01", k:"savas", etiket:["savas","konu-askeri"],
  b:"Eflak'tan çekiliş ve Yergöğü baskını — bastırma seferinin sonuçsuz kalışı",
  gun:"Ekim 1595", kesinlik:"ay", yer:"Yergöğü (Giurgiu), Tuna'nın Eflak yakası", yer_id:"Yergöğü (Giurgiu)",
  kisiler:"Sadrazam Koca Sinan Paşa, Eflak Voyvodası Cesur Mihail, Erdel Prensi Zsigmond Báthory",
  d:"Erdel prensinin kuvvetleriyle birleşen Cesur Mihail'in karşı taarruzu üzerine Sinan Paşa Târgovişte ve Bükreş'i boşaltıp Tuna'ya çekildi. Çekilişin en pahalı anı geçit başında yaşandı: 1595 ekiminde Eflak'tan dönen orduyu takip eden akıncılar Yergöğü'nde Mihail'in baskınına uğradılar. Sefer böylece Eflak'ı doğrudan idareye bağlama hedefine ulaşamadan bitti ve voyvodalık fiilen elden çıkmış olarak kaldı. Osmanlı otoritesi bu üçgende ancak yıllar içinde ve parça parça onarılabildi; Erdel'in itaate dönüşü 1604'te Bocskai ayaklanmasını, cephenin bütünüyle kapanması ise 1606 Zitvatorok Antlaşması'nı bekleyecekti.", ic_not_d:"(PAKET-KRON3 13 Eylül 2026 güncellemesi — eski not 'harita hâlâ tâbi renkte, veriye işlenmedi' BAYATTI.) Üç voyvodalık haritada bilerek tâbi renginde kalır (Emre C2 kararı); üstüne kaynaklı İSYAN TARAMASI biner: data/isyan_tarama.js (PAKET-ISYAN, ef94ad8) — Eflak 1594-11 → 1600-11-15 · Boğdan 1594-11 → 1595-11 ve 1600-05 → 1601-01-12 · Erdel 1594-08-28 → 1601-08-03, ardından Habsburg idaresi 1605-09-14'e dek. Bu madde o taramaya bağlıdır; açıldığı gün üç voyvodalık da taralı görünür.",
  kaynak:"yergogu", duygu:["⚔️"] },

// ---------------------------------------------------------------------------
// C-5) 1713 HOTİN — "kronolojide bununla alakalı bir metin ifade yok"
// ---------------------------------------------------------------------------
// Kullanıcı (hatalar 15 md.20): "Ruslarla Edirne Antlaşması sonrasında Hotin
// bölgesi KIRMIZIYA boyandı, bu bir hata mıdır? Kronolojide bununla alakalı bir
// metin ifade yok."  ·  (md.16): "Bu Hotin hep böyle TEK BAŞINA görünüyor."
//
// Renk DOĞRU, şikâyet de haklı: kırmızı gerçekten Hotin'in doğrudan Osmanlı
// idaresine geçtiğini gösteriyor, ama o günün mevcut maddesi (`Rusya ile Edirne
// Antlaşması`) İsveç, Kazak ve Lehistan şartlarını anlatıp Hotin'i yalnız
// otomatik "haritaya katılan yerleşimler" kuyruğunda anıyor. Aşağıdaki madde tam
// olarak o boşluğu doldurur. "Tek başına" görünmesi de doğrudur: Hotin 1713-1812
// arasında tâbi Boğdan'ın ortasında ayrı bir doğrudan Osmanlı sancağıdır.

{ taraflar: ["osmanli"], kimlik:"m-013212","toprak":true,  onem:2, dunya:1, bolge_onem:2, puan_s:"v2", kapsam:"ic", t:"1713-06-24", k:"idari", etiket:["toprak-kazanc","idari","konu-askeri","konu-idari"],
  b:"Hotin'in Boğdan'dan koparılması — voyvodalığın ortasında doğrudan Osmanlı sancağı",
  gun:"24 Haziran 1713", yer:"Hotin Kalesi, Dinyester'in sağ yakası, kuzey Boğdan",
  kisiler:"III. Ahmed, Boğdan Voyvodası Dimitrie Cantemir (1711'de Rusya'ya geçen voyvoda), Demirbaş Şarl",
  d:"Prut seferinde Boğdan voyvodası Dimitrie Cantemir'in Rusya tarafına geçmesi, voyvodalığın kuzey sınırının artık voyvodaya bırakılamayacağını gösterdi. Bunun üzerine Hotin 1711'den sonra Boğdan'dan alınıp doğrudan Osmanlı idaresine sokuldu; önce bir nahiye, sonra sancak statüsü verildi. 1713'teki geçici Rus işgalinin ardından kale İstanbul'dan gönderilen Osmanlı ve Fransız teknik heyetinin nezaretinde yeniden tamir edilerek genişletildi ve Tuna'nın kuzeyindeki en güçlü Osmanlı istihkâmı hâline geldi. Hotin'in tâbi Boğdan'ın ortasında doğrudan Osmanlı toprağı olarak yalnız bir ada gibi kalması bu idarî ayrılmanın sonucudur. Aynı yapı Bucak'ta 1538'den, Kili ve Akkirman'da 1484'ten beri zaten vardı: voyvodalık iç işlerinde serbest, sınır kaleleri devletin.",
  statu_dogrudan:["Hotin"],
  kaynak:"hotin", duygu:["📋"], yer_id:"Hotin" },

// ===========================================================================
// D BLOĞU — hatalar 11, Balkan ekseni 1877-1913 (md.38·39 · md.46-49 · md.54 ·
//           md.57·58)
// ===========================================================================
// ⚠️ ÖLÇÜM HATASI VE DÜZELTİLMESİ — bu blok 14 maddeyle yazıldı, 6'ya indi.
//    İlk tarama `grep 't:"187[5-9]-..." ... b:"..."` ile yapılmıştı; bu kalıp
//    `t:` ile `b:`nin AYNI SATIRDA olmasını şart koşuyor, oysa bu projedeki
//    kronoloji kayıtlarının çoğu çok satırlı. Tarama 1876-1913 aralığını neredeyse
//    boş gösterdi ve "93 Harbi kronolojide yok" gibi YANLIŞ bir sonuca götürdü.
//    Gerçekte Ayastefanos, Berlin, Edirne Mütarekesi, Doğu Rumeli 1885, Bosna
//    ilhakı, Londra, Edirne'nin geri alınışı ve İstanbul Antlaşması maddelerinin
//    HEPSİ zaten vardı (`olaylar.js`, `olaylar_ek.js`, `olaylar_ek5.js`).
//    Sekiz mükerrer madde `denetle.py`'nin 5. kontrolüyle yakalandı ve silindi.
//    📌 DERS: kronoloji dosyaları `grep` ile SAYILMAZ; `node -e` ile eval edilip
//    nesne olarak sayılır. Tek satırlık kayıt varsayımı bu projede geçersizdir.
//
// Geriye kalan altı madde gerçekten eksik olanlardır — hepsi 93 Harbi'nin askerî
// safhaları (`olaylar.js`'te yalnız ay hassasiyetli `1877-04` "93 Harbi" umbrella
// maddesi vardı) ve Balkan savaşlarının ilk iki haftası.
//
// 🟡 MERKEZE: iki umbrella madde emekli edilmeli (benim dosyam değil):
//    `olaylar.js`  1877-04  "93 Harbi (1877–78 Osmanlı-Rus Savaşı)"  → D-1 karşılıyor
//    `olaylar.js`  1912-10  "Balkan Savaşları başladı"                → D-5 karşılıyor
//                  ✓ 13 Eylül 2026 (KART-MADDE-CELISKI-0913): emekli edildi, 1912-10-08 ile birleştirildi
//    İkisi de ay hassasiyetli; CLAUDE.md §8 gün yazılmasını şart koşuyor ve ayın
//    1'ine genişleyip gün hassasiyetli yerleşim değişimlerinden ÖNCE sıralanıyorlar.
//
// Kaynak: TDV `doksanuc-harbi` ve `balkan-savasi` — ikisi de `<title>` ile canlı
// doğrulandı (31 Temmuz 2026).

// --- md.38·39 — 93 Harbi'ne giden yol ve safhaları ------------------------


{"taraflar":["osmanli"],"kimlik":"m-016132","toprak":true,"onem":2,"dunya":1,"bolge_onem":2,"puan_s":"v2","kapsam":"ic","t":"1877-09-03","k":"kayip","etiket":["toprak-kayip","savas","konu-askeri"],"b":"Lofça Rus ordusunca işgal edildi","gun":"3 Eylül 1877 (22 Ağustos Jülyen)","yer":"Lofça (Loveč)","yer_id":"Lofça (Loveč)","kisiler":"Rifat Paşa","d":"93 Harbi’nde Ruslar Lofça’ya ilk kez 17 Temmuz 1877’de girmiş, Osmanlı kuvvetleri şehri 26 Temmuz’da geri almıştı. Rus ordusu 3 Eylül’de Lofça’yı yeniden ve kesin olarak ele geçirdi. Harita Lofça’yı bu günden Rusların çekildiği 1879 yazına kadar işgal altında (taralı) gösterir; Berlin Antlaşması’na kadar hukuken Osmanlı toprağıydı.","ic_not_gun":"TDV lofca «23 Ağustos» der; Jülyen gündür (22 Ağustos J. = 3 Eylül Gregoryen). Gün taşındı, 31.12.2026 (sayfaları denetçi okudu). Önceki t: 1877-08-23","kaynak":"F. V. Greene, Report on the Russian Army and its Campaigns in Turkey (1879), s. 231 dolayı · F. Maurice, The Russo-Turkish War 1877 (1905), VII. bölüm · TDV lofca","duygu":["😔"],"kesinlik":"gun"},
{ taraflar: ["osmanli"], kimlik:"m-009491","toprak":true,  onem:2, dunya:1, bolge_onem:2, puan_s:"v2", kapsam:"ic", t:"1433-01-01", kesinlik:"yil", k:"fetih", etiket:["toprak-kazanc","konu-askeri","konu-siyasi"], b:"Toplice bölgesi (Kurşunlu, Ürküp) Osmanlı hâkimiyetine girdi", gun:"1433 (YIL; TDV «muhtemel»)", yer:"Kurşunlu (Kuršumlija), Ürküp (Prokuplje), Toplice", yer_id:"Kurşunlu (Kuršumlija)", kisiler:"II. Murad, Mara Brankoviç", d:"II. Murad'ın Mara Brankoviç ile nişanlanması sırasında, Dubočica ve Toplice bölgesinin (Leskofça, Kurşunlu ve Ürküp çevresi) Osmanlı hâkimiyetine geçtiği muhtemel görülmektedir; 1445-1447 tahrir kaydı bölgenin Osmanlı sipahilerine timar olarak verildiğini gösterir.", ic_not_gun:"TDV leskofca: «nişanlandığı yıl (1433) içerisinde Osmanlı hâkimiyetine girdi» — yıl, «muhtemel»; gün/ay YOK. Aynı madde Dubočica için 1428 de verir (Leskofça kaydı 1428'i izler, Kurşunlu/Ürküp 1433'ü). Kurşunlu/Ürküp için bağımsız bir yer-düzeyi tanıklık bulunamadı (AVRUPA-YER 13 Ekim 2026).", kaynak:"leskofca", duygu:["⚔️"] },
{ taraflar: ["osmanli"], kimlik:"m-016122","toprak":true,  onem:4, dunya:2, bolge_onem:4, puan_s:"v2", kapsam:"ic", t:"1877-05-21", ic_not_t:"eski gün 1877-05-09 = Jülyen (9 Mayıs O.S.; TDV romanya Rumen takvimiyle verir) → Gregoryen 21 Mayıs; devletler.js romanya maddesi ve yerleşim zincirleri 1877-05-21 (kron-balkan, 28 Eki 2026)", k:"kayip", etiket:["toprak-kayip","siyaset","konu-siyasi","konu-askeri"],
  b:"Romanya'nın bağımsızlığını ilân etmesi — Eflak-Boğdan tâbiliğinin sonu",
  gun:"21 Mayıs 1877 (9 Mayıs O.S.)", yer:"Bükreş", yer_id:"Bükreş", kisiler:"Prens I. Carol",
  d:"93 Harbi'nin ilânından yaklaşık dört hafta sonra Romanya Prensliği bağımsızlığını ilân etti ve savaşa Rusya'nın yanında girdi; Plevne kuşatmasındaki payı Osmanlı yenilgisinde belirleyici oldu. Dört yüz yılı aşkın Eflak ve Boğdan tâbiliği böylece fiilen sona erdi; bağımsızlık Berlin Kongresi'nde (1878) uluslararası tanıma kazandı. Bağımsızlık ilanıyla Eflak ve Boğdan'ın tamamı (Yaş, Kalas, İbrail, Yergöğü, Calafat, Botoşani vd.) bağımsız Romanya oldu.",
  kaynak:"romanya · Yer teyidi (DUNYA-1102 D(b), 3 Kasım 2026): TDV İslâm Ansiklopedisi, 'Romanya', https://islamansiklopedisi.org.tr/romanya", ic_not_osmanli3112:"d değişti; dayanak: Kayıt içi aritmetik; madde sırası 2378", duygu:["😔"] },
  // PAKET-0076-BITIR-1004 · 0076/H-0037 — TDV romanya: "9 Mayıs 1877 tarihinde bağımsızlığını ilân etti" (taslak: denetim/SINIR-CIZGI-0076-YAMA-olaylar.js ①)

{ taraflar: ["osmanli"], kimlik:"m-015130","toprak":true,  onem:2, dunya:1, bolge_onem:2, puan_s:"v2", kapsam:"ic", t:"1832-01-01", k:"kayip", etiket:["toprak-kayip","diplomasi","konu-diplomasi"],
  b:"İzdin (Lamia) Yunanistan sınırları içinde kaldı — Arta-Volos hattı",
  gun:"1832", yer:"İzdin (Lamia)", yer_id:"İzdin (Lamia)",
  d:"Bağımsız Yunan devletinin kuzey sınırı 1832'de Arta körfezinden Volos körfezine uzanan hatta çizildi. 1424-1832 arasında Osmanlı elinde kalan ve sonradan Eğriboz sancağına bağlı bir kaza merkezi olan İzdin, bu hattın güneyinde kaldığı için Yunanistan'a geçti; Tesalya'nın geri kalanı (Yenişehir, Tırhala) 1881'e kadar Osmanlı'da kaldı.",
  kaynak:"izdin", ic_not_osmanli3112:"d değişti; dayanak: kayit ici (madde sırası 2113, 1470)", duygu:["😔"] },
  // PAKET-0076-BITIR-1004 · 0076/H-0045 — TDV izdin (M. Kiel): "Osmanlılar zamanında (1424-1832)" · "1832'de Yunanlılar bağımsız bir devlet olarak ortaya çıktıktan sonra İzdin bu devletin sınırları içinde kaldı". Gün kaynakta YOK ⇒ YYYY-01-01 (D210).

{ taraflar: ["osmanli"], kimlik:"m-016125","toprak":true,  onem:3, dunya:1, bolge_onem:3, puan_s:"v2", kapsam:"ic", t:"1877-06-27", k:"kayip", etiket:["savas","toprak-kayip","konu-askeri"],
  b:"Rus ordusunun Tuna'yı geçmesi — Ziştovi'nin düşüşü",
  gun:"27 Haziran 1877", yer:"Ziştovi (Sviştov), Tuna'nın sağ yakası",
  kisiler:"Grandük Nikola, Abdülkerim Nâdir Paşa",
  d:"Savaşın başlamasıyla Romanya topraklarına giren ve bu prensliği kendi tarafına çeken Ruslar, biri Dobruca diğeri Bükreş istikametinde olmak üzere iki koldan ilerledi. Tuna, Rusçuk ile Niğbolu arasından geçildi ve 27 Haziran'da Ziştovi ele geçirildi. Tahliyesi emredildiği halde bu hususa itina gösterilmediği için Niğbolu da bir müddet direndikten sonra teslim oldu. Birinci savunma hattının bir hafta içinde yarılması İstanbul'da büyük paniğe yol açtı; saltanat merkezinin Bursa'ya nakledileceğine dair haberler bile yayıldı ve savaşın idaresi başşehirde kurulan bir askerî meclise devredildi.",
  kaynak:"doksanuc-harbi", duygu:["😔"], yer_kon:[43.62,25.35] },

{ taraflar:["mecklenburg-dukaligi", "almanya"], kimlik:"m-950106", "ic_not_birlesim":"MUKERRER-3012-T2 (30.12.2026), silinen: m-613023 1348-01-01 «Mecklenburg dükalık oldu» (kronoloji_sinir_almanya_1866.js); kaynağı: Deutsche Biographie, «Mecklenburg» (https://www.deutsche-biographie.de/sfz59704.html) · Treccani, Enciclopedia Italiana, «Rostock» (https://www.treccani.it/enciclopedia/rostock_(Enciclopedia-Italiana)/) · ic_not: GEZI-AVRUPA-1 (29.12.2026). || MUKERRER-3012-T2 (30.12.2026), silinen: m-200121 1348-07-08 «IV. Karl Mecklenburg'u dükalığa yükseltti» (kronoloji_bosluk1219_b.js); kaynağı: NDB 16 (1990), H. Bei der Wieden, 'Mecklenburg', deutsche-biographie.de/sfz59704.html (AÇILDI) — «1348 erhob Karl IV. ihn und seinen Bruder Johann I.»; Encyclopaedia Britannica 11th ed. (1911), 'Mecklenburg' (AÇILDI) — «In 1348 the emperor Charles IV. had raised Mecklenburg to the rank of a duchy» · ic_not: Yıl çift teyit; gün yok [gün teyitli] TARİH (30.12.2026 HAVVA): ADB 1 'Albrecht II.' (deutsche-biographie.de/sfz56550.html): 8 Temmuz 1348 Prag","toprak":true, onem:2, dunya:2, bolge_onem:3, puan_s:"v2", kapsam:"dis", t:"1348-07-08", k:"kazanc", etiket:["toprak-kazanc","konu-siyasi"],
  b:"Mecklenburg imparatorluk dükalığı oldu — Stargard toprağı dahil",
  yer:"Neubrandenburg", yer_id:"Neubrandenburg",
  d:"IV. Karl, Prag’da II. Albrecht ile I. Johann’ı dük ve imparatorluk prensi yaptı; Neubrandenburg’un bulunduğu Stargard toprağı 1352 bölüşümünde Johann’ın payı oldu.",
  kaynak:"ADB «Albrecht II.» (deutsche-biographie.de/sfz56550.html): «am 8. Juli 1348 zu Herzogen erhob»; Stargard 25 Kasım 1352 bölüşümüyle Johann’a · ADB, 'Albrecht II.' (https://www.deutsche-biographie.de/sfz56550.html): 'am 8. Juli 1348'", yer_kon:[53.557,13.261], ic_not_ikiz:"ORTAAVRUPA-3112, silinen ikiz: m-023939 1348-07-08 «IV. Karl, Prag'da Albrecht II ve Johann I'i dük ve imparatorluk prensi yaptı; Mecklenburg doğrudan imparatorluk dükalığı oldu.» (data/devletler.js)" },

{ taraflar:["wurttemberg", "baden"], kimlik:"m-950107","toprak":true, onem:2, dunya:2, bolge_onem:3, puan_s:"v2", kapsam:"dis", t:"1806-07-12", k:"kazanc", etiket:["toprak-kazanc","konu-siyasi"],
  b:"Biberach Baden’den Württemberg’e geçti (Rheinbund Senedi)",
  yer:"Biberach an der Riss", yer_id:"Biberach an der Riss",
  d:"Ren Konfederasyonu Senedi Biberach şehrini ve toprağını Württemberg egemenliğine verdi; Württemberg şehri 24 Ekim 1806’da teslim aldı.",
  kaynak:"Beschreibung des Oberamts Biberach (1837), Kapitel A 7 (de.wikisource.org/wiki/Beschreibung_des_Oberamts_Biberach/Kapitel_A_7)", yer_kon:[48.098,9.788] },

{ taraflar:["wurttemberg", "bavyera"], kimlik:"m-950108","toprak":true, onem:2, dunya:2, bolge_onem:3, puan_s:"v2", kapsam:"dis", t:"1810-05-18", k:"kazanc", etiket:["toprak-kazanc","konu-siyasi"],
  b:"Bavyera-Württemberg sınır antlaşması — Ulm ve Ravensburg Württemberg’e",
  yer:"Ulm", yer_id:"Ulm",
  d:"İki krallık sınırlarını yeniden çizdi: Ulm (Tuna’nın güney yakası Bavyera’da kaldı) ve Ravensburg Württemberg’e geçti.",
  ic_not:"Antlaşma günü; fiilî devir Kasım 1810, günü okunmadı.",
  kaynak:"Bayern-Württemberg sınır antlaşması, 18 Mayıs 1810 (Kletke, Die Staats-Verträge des Königreichs Bayern 1806-1858; de.wikisource.org/wiki/Grenzvertrag_zwischen_Bayern_und_Württemberg_von_1810); Beschreibung des Oberamts Ulm, Kapitel A 7 (1810’da Württemberg’e)", yer_kon:[48.401,9.987] },

{ taraflar:["mecklenburg-schwerin", "mecklenburg-strelitz"], kimlik:"m-950109", "ic_not_birlesim":"MUKERRER-3012-T2 (30.12.2026), silinen: m-039614 1815-06-17 «Mecklenburg-Schwerin ve Mecklenburg-Strelitz büyük dükalık oldu» (kronoloji_bosluk1219_b.js); kaynağı: NDB 16, 'Mecklenburg' (AÇILDI) — «1815 nahm er die großherzogl. Würde an»; Encyclopaedia Britannica 11th ed. (1911), 'Mecklenburg' (AÇILDI) — 1815 · ic_not: Yıl çift teyit [gün teyitli] TARİH (30.12.2026 HAVVA): ADB 7 'Friedrich Franz I.' (deutsche-biographie.de/sfz56970.html): 17 Haziran 1815","toprak":true, onem:2, dunya:2, bolge_onem:3, puan_s:"v2", kapsam:"dis", t:"1815-06-17", k:"kazanc", etiket:["toprak-kazanc","konu-siyasi"],
  b:"Mecklenburg dükleri büyük dük unvanını aldı",
  yer:"Schwerin", yer_id:"Schwerin",
  d:"Viyana Kongresi düzeni içinde Mecklenburg-Schwerin ve Mecklenburg-Strelitz hükümdarları büyük dük oldu.",
  kaynak:"Deutsche Biographie «Friedrich Franz I.» (deutsche-biographie.de/sfz56970.html): «Am 17. Juni erhielten beide mecklenburgische Fürsten die großherzogliche Würde» (1815) · Deutsche Biographie «Mecklenburg» (deutsche-biographie.de/sfz59704.html): «1815 nahm er die großherzogl. Würde an» · yıl hassasiyetli kopya m-014760 (1815-01-01) birleşik-3012'de kaldırıldı", yer_kon:[53.629,11.415] },

{ taraflar:["prusya", "isvec"], kimlik:"m-950110","toprak":true, onem:2, dunya:2, bolge_onem:3, puan_s:"v2", kapsam:"dis", t:"1815-10-23", k:"kazanc", etiket:["toprak-kazanc","konu-siyasi"],
  b:"İsveç Pomeranyası Prusya’ya teslim edildi — Stralsund’da bayrak değişti",
  yer:"Stralsund", yer_id:"Stralsund",
  d:"Stralsund komutanlık binasında İsveç bayrağı indirilip Prusya bayrağı çekildi; Stralsund, Greifswald ve Wolgast Prusya’ya geçti, İsveç’in Pomeranya’daki yaklaşık iki yüzyıllık egemenliği sona erdi.",
  ic_not:"Devrin antlaşma temeli: Prusya-İsveç, 7 Haziran 1815.",
  kaynak:"M. Ressel, «Swedish Pomeranian Shipping in the Revolutionary Age (1776–1815)», Forum Navale 68 (2012), s. 65-103 (sjohistoriskasamfundet.se/wp-content/uploads/2017/08/fn68_a02.pdf): «On 23 October 1815, Sweden lost its last remaining conquest of the Thirty Years War»", yer_kon:[54.309,13.082] },

{ taraflar:["osmanli","avusturya"], kimlik:"m-950111","toprak":true, onem:2, dunya:2, bolge_onem:3, puan_s:"v2", tur:"isgal", kapsam:"ic", t:"1878-08-05", k:"isgal", etiket:["savas","toprak-kayip","konu-askeri"],
  b:"Avusturya-Macaristan Mostar’a girdi",
  yer:"Mostar", yer_id:"Mostar",
  d:"Jovanović komutasındaki 18. Tümen Dalmaçya’dan ilerleyerek Hersek’in merkezi Mostar’ı aldı. Berlin Antlaşması’na göre egemenlik Osmanlı’da kalıyor, yönetim Avusturya-Macaristan’a geçiyordu.",
  kaynak:"K.K. Kriegs-Archiv, Die Occupation Bosniens und der Hercegovina durch k. k. Truppen im Jahre 1878 (Wien 1879; archive.org/details/dieoccupationbo00austgoog)", duygu:["😔"], yer_kon:[43.34,17.81] },

{ taraflar:["osmanli","avusturya"], kimlik:"m-950112","toprak":true, onem:2, dunya:2, bolge_onem:3, puan_s:"v2", tur:"isgal", kapsam:"ic", t:"1878-08-19", k:"isgal", etiket:["savas","toprak-kayip","konu-askeri"],
  b:"Saraybosna sokak çatışmalarıyla işgal edildi",
  yer:"Saraybosna", yer_id:"Saraybosna",
  d:"Halk direnişine rağmen Filipović’in ordusu 19 Ağustos’ta Saraybosna’yı sokak sokak çarpışarak aldı. Bosna’daki direniş ekim ayına kadar sürdü.",
  kaynak:"K.K. Kriegs-Archiv, Die Occupation Bosniens und der Hercegovina durch k. k. Truppen im Jahre 1878 (Wien 1879; archive.org/details/dieoccupationbo00austgoog)", duygu:["😔"], yer_kon:[43.86,18.41] },

{ taraflar:["osmanli","avusturya"], kimlik:"m-950113","toprak":true, onem:2, dunya:2, bolge_onem:3, puan_s:"v2", tur:"isgal", kapsam:"ic", t:"1878-09-07", k:"isgal", etiket:["savas","toprak-kayip","konu-askeri"],
  b:"Trebinye Avusturya-Macaristan işgaline girdi",
  yer:"Trebinye", yer_id:"Trebinye",
  d:"Avusturya-Macaristan birlikleri Doğu Hersek’teki Trebinye’yi aldı; çevredeki Klobuk kalesi 28 Eylül’e kadar direndi.",
  kaynak:"K.K. Kriegs-Archiv, Die Occupation Bosniens und der Hercegovina durch k. k. Truppen im Jahre 1878 (Wien 1879; archive.org/details/dieoccupationbo00austgoog)", duygu:["😔"], yer_kon:[42.71,18.34] },

{ taraflar:["fransa-cumhuriyet"], kimlik:"m-950114","toprak":false, onem:2, dunya:2, bolge_onem:3, puan_s:"v2", kapsam:"dis", t:"1853-04-29", k:"kazanc", etiket:["toprak-kazanc","konu-siyasi"],
  b:"M’zab konfederasyonu Fransız himayesine girdi",
  yer:"Gardâye", yer_id:"Gardâye",
  d:"General Randon ile M’zab’ın yedi şehrinin cemaatleri arasında yapılan antlaşmayla konfederasyon yıllık vergi karşılığında iç işlerinde serbest bir Fransız himayesine girdi. Doğrudan ilhak 1882’de oldu.",
  kaynak:"Fransa–M’zab himaye antlaşması, 29 Nisan 1853 (Rouard de Card, Traités de la France avec les pays de l’Afrique du Nord, 1906, s. 94; mjp.univ-perp.fr/constit/dz1830.htm)", yer_kon:[32.49,3.673] },

{ taraflar:["bavyera", "fransa-cumhuriyet"], kimlik:"m-950117","toprak":true, onem:2, dunya:2, bolge_onem:3, puan_s:"v2", kapsam:"dis", t:"1810-09-19", k:"kazanc", etiket:["toprak-kazanc","konu-siyasi"],
  b:"Salzburg Bavyera’ya geçti",
  yer:"Salzburg", yer_id:"Salzburg",
  d:"Frankfurt’ta imzalanan teslim protokolünün ardından Bavyera Salzburg ve Berchtesgaden’ı resmen devraldı.",
  kaynak:"HLB, «Salzachkreis (1810-1816)»: 12 Eylül 1810 Frankfurt teslim protokolü, 19 Eylül 1810 mülk edinme beratı (historisches-lexikon-bayerns.de/Lexikon/Salzachkreis_(1810-1816))", yer_kon:[47.8,13.04] },

{"taraflar":["osmanli"],"kimlik":"m-950101","toprak":true,"onem":3,"dunya":1,"bolge_onem":3,"puan_s":"v2","tur":"isgal","kapsam":"ic","t":"1877-07-07","k":"isgal","etiket":["savas","toprak-kayip","konu-askeri"],"b":"Tırnova'nın Rus kuvvetlerince işgali","gun":"7 Temmuz 1877","yer":"Tırnova","yer_id":"Tırnova","kisiler":"General Gurko","d":"Tuna'yı geçen Rus ordusunun General Gurko komutasındaki öncü kolu, Balkan geçitlerine giden yol üzerindeki eski Bulgar başşehri Tırnova'yı kısa bir çarpışmanın ardından ele geçirdi. Ruslar 1879 yazına kadar burada kaldı; şehir Berlin Antlaşması'yla Bulgaristan Prensliği'ne bağlandı. Harita Rus askerinin bulunduğu dönemi işgal taramasıyla gösterir.","ic_not":"Gün: F. V. Greene, Report on the Russian Army and its Campaigns in Turkey (1879) 7 Temmuz 1877; A. Taşdemir, Harp Tarihi Dergisi 1 (2020, ATASE) 8 Temmuz. Bkz. CELISKI-DEFTERI Ç-GEZID-TIRNOVA.","kaynak":"F. V. Greene, Report on the Russian Army and its Campaigns in Turkey in 1877-1878 (1879): 7 Temmuz 1877; A. Taşdemir, Harp Tarihi Dergisi 1 (ATASE, 2020): 8 Temmuz","duygu":["😔"],"yer_kon":[43.08,25.63],"odak_yer":["Tırnova","Gabrovo"]},

{ taraflar: ["osmanli"], kimlik:"m-950104","toprak":true,  onem:2, dunya:1, bolge_onem:3, puan_s:"v2", kapsam:"ic", t:"1871-06-07", k:"fetih", etiket:["toprak-kazanc","savas","konu-askeri"],
  b:"Katîf'in Osmanlı kuvvetlerince alınması",
  gun:"7 Haziran 1871 (en geç)", yer:"Katîf", yer_id:"Katîf",
  kisiler:"Nâfiz Paşa, Midhat Paşa",
  d:"Basra'dan yola çıkan sefer kuvveti körfez kıyısında karaya çıkarak Katîf, Demmam ve çevredeki kaleleri aldı. Nâfiz Paşa 7 Haziran'da Katîf kalesinin ele geçirildiğini Bağdat'a bildirdi.",
  ic_not:"Z. Kurşun, Belleten 63/236 (1999). Gün, telgrafın günüdür; kalenin alınış günü daha erken olabilir.",
  kaynak:"Z. Kurşun, «Basra Körfezi’nde Bir Arap Aşireti: Acman Urbanı (1820-1913)», Belleten 63/236 (1999), s. 135-137 (belleten.gov.tr/tam-metin-pdf/2498/tur)", duygu:["🎉"], yer_kon:[26.56,50.0] },

{ taraflar: ["osmanli"], kimlik:"m-950105","toprak":true,  onem:3, dunya:1, bolge_onem:3, puan_s:"v2", kapsam:"ic", t:"1871-07-15", k:"fetih", etiket:["toprak-kazanc","savas","konu-askeri"],
  b:"Lahsâ'da Osmanlı hâkimiyetinin yeniden kurulması: Hüfûf",
  gun:"15 Temmuz 1871 (en geç)", yer:"Hüfûf, Lahsâ", yer_id:"Lahsa",
  kisiler:"Nâfiz Paşa, Midhat Paşa",
  d:"Katîf'ten Haziran sonunda iç kesime yürüyen Osmanlı kuvvetleri, ciddi bir direnişle karşılaşmadan Lahsâ'nın merkezi Hüfûf'a ve bütün bölgeye hâkim oldu; Hüfûf camisinde cuma hutbesi padişah adına okundu.",
  ic_not:"Z. Kurşun, Belleten 63/236 (1999). Gün, Nâfiz Paşa'nın telgrafının günüdür.",
  kaynak:"Z. Kurşun, «Basra Körfezi’nde Bir Arap Aşireti: Acman Urbanı (1820-1913)», Belleten 63/236 (1999), s. 135-137 (belleten.gov.tr/tam-metin-pdf/2498/tur)", duygu:["🎉"], yer_kon:[25.38,49.59] },

{ taraflar: ["osmanli"], kimlik:"m-950103","toprak":true,  onem:3, dunya:1, bolge_onem:3, puan_s:"v2", kapsam:"ic", t:"1898-06-06", k:"kayip", etiket:["toprak-kayip","konu-askeri","konu-diplomasi"],
  b:"Teselya'nın tahliyesinin tamamlanması",
  gun:"6 Haziran 1898", yer:"Yenişehir (Larissa), Teselya", yer_id:"Yenişehir (Larissa)",
  kisiler:"II. Abdülhamid, Edhem Paşa",
  d:"1897 savaşında ele geçirilen Teselya, barış antlaşmasıyla büyük devletlerin baskısı altında Yunanistan'a bırakıldı. Osmanlı ordusu tazminat taksitlerine bağlanan tahliyeye 7 Mayıs 1898'de başladı; Bâbıâli 6 Haziran'da büyükelçilere boşaltmanın tamamlandığını bildirdi.",
  ic_not:"Z. Bay, «Hristiyan Toprağı Müslümanlara Terk Edilemez: 1897-1898 Teselya Meselesi», Kafkas Üniversitesi İlahiyat Fakültesi Dergisi (2025). Şehir şehir boşaltma günleri okunmadı; bütün Teselya kayıtları bu günü kullanır.",
  duygu:["😔"], kaynak:"Z. Bay, «Hristiyan Toprağı Müslümanlara Terk Edilemez: 1897-1898 Teselya Meselesi», Kafkas Üniversitesi İlahiyat Fakültesi Dergisi (2025)", yer_kon:[39.64,22.42] },

{ taraflar: ["osmanli"], kimlik:"m-950102","toprak":true,  onem:3, dunya:1, bolge_onem:3, puan_s:"v2", kapsam:"ic", t:"1879-03-08", k:"kazanc", etiket:["toprak-kazanc","konu-askeri","konu-diplomasi"],
  b:"Rus ordusunun Edirne'yi boşaltması",
  gun:"8 Mart 1879", yer:"Edirne", yer_id:"Edirne",
  kisiler:"Rauf Paşa, General Skobelev",
  d:"Berlin Antlaşması Rus askerinin Şarkî Rumeli ve Bulgaristan dışındaki Osmanlı topraklarından çekilmesini gerektiriyordu. Ocak 1878'den beri işgal altında bulunan Edirne, yeni vali Rauf Paşa'nın gelişinin ardından boşaltıldı ve şehrin idaresi yeniden Osmanlı makamlarına geçti.",
  ic_not:"Gün: H. Mevsim, «Bir Bulgar'ın Tanıklığıyla Rus İşgalindeki Edirne (1878-1879)», Tarih Araştırmaları Dergisi 39/67 (2020) s. 373-384 (P. Karapetrov'un hatıratı; Rumî/Jülyen ayrımı makalede belirtilmiyor).",
  kaynak:"H. Mevsim, «Bir Bulgar’ın Tanıklığıyla Rus İşgalindeki Edirne (1878-1879)», Tarih Araştırmaları Dergisi 39/67 (2020), s. 373-384", duygu:["🙂"], yer_kon:[41.68,26.56] },

{"taraflar":["osmanli"],"kimlik":"m-016128","toprak":true,"onem":3,"dunya":1,"bolge_onem":3,"puan_s":"v2","kapsam":"ic","t":"1877-07-19","k":"kayip","etiket":["savas","toprak-kayip","konu-askeri"],"b":"Şıpka Geçidi'nin tahliyesi — Balkan hattının yarılması","gun":"19 Temmuz 1877","yer":"Şıpka Geçidi, Balkan (Stara Planina) dağları","kisiler":"General Gurko, Süleyman Paşa","d":"Balkan dağlarını aşan geçitlerin en stratejiği olan Şıpka'daki Osmanlı kuvvetleri Rus saldırılarına şiddetle karşı koydular; ancak yenileceklerine kanaat getirince 19 Temmuz'da geçidi gizlice tahliye ettiler. Böylece ikinci savunma hattı da açıldı ve General Gurko 22 Temmuz'da Eski Zağra'yı ele geçirdi. Karadağ tarafından yetişen Süleyman Paşa Gurko'yu yenilgiye uğratıp Balkanların güneyindeki işgal altındaki yerleri geri aldıysa da 21 Ağustos'tan itibaren aylarca süren taarruzlara rağmen Şıpka'yı geri alamadı. Haritada bu, Balkan sıradağlarının kuzeyi ile güneyi arasındaki savunma bütünlüğünün bir daha kurulamamasıdır: Tuna cephesindeki mücadele bundan sonra Plevne'de düğümlenecektir.","kaynak":"doksanuc-harbi","duygu":["😔"],"yer_kon":[42.75,25.33],"odak_yer":["Eski Zağra (Stara Zagora)"]},

{ taraflar: ["osmanli"], kimlik:"m-016134","toprak":true,  onem:3, dunya:1, bolge_onem:3, puan_s:"v2", kapsam:"ic", t:"1877-11-18", k:"kayip", etiket:["savas","toprak-kayip","konu-askeri"],
  b:"Kars'ın düşüşü — Doğu cephesinin çözülmesi ve Aziziye tabyaları",
  gun:"18 Kasım 1877", yer:"Kars Kalesi ve Erzurum-Aziziye tabyaları",
  kisiler:"Ahmed Muhtar Paşa, General Melikof, General Lazarof, Nene Hatun",
  d:"Doğu Anadolu'da Kars, Doğubayazıt ve Ardahan'a doğru üç koldan ilerleyen Ruslar 30 Nisan'da Doğubayazıt'ı almış, Ardahan'a girmiş, fakat Erzurum üzerine yürürken 15 Temmuz'da mağlûp edilerek sınır dışına atılmışlardı. Ahmed Muhtar Paşa'ya \"Gazi\" unvanını kazandıran bu başarı ağustosta General Lazarof'un yeniden taarruza geçmesiyle tersine döndü ve 18 Kasım'da Kars düştü. Daha uygun bir savunma için Erzurum'a çekilen Osmanlı kuvvetleri Aziziye tabyalarında, Nene Hatun'un ahaliyi teşvikiyle büyük bir mukavemet gösterdi. Kars, Ardahan ve Batum sekiz ay sonra Berlin'de harp tazminatının bir kısmına karşılık Rusya'ya bırakılacaktır.",
  kaynak:"doksanuc-harbi", duygu:["😔"], yer_id:"Kars" },

// --- md.46-49 — Ayastefanos'tan Berlin'e ----------------------------------

// --- md.57·58 — Balkan savaşları -----------------------------------------

{ taraflar: ["osmanli"], kimlik:"m-016843","toprak":false,  onem:4, dunya:3, bolge_onem:5, puan_s:"v2", tur:"savas", kapsam:"ic", t:"1912-10-08", k:"savas", etiket:["savas","ittifak","toprak-kayip","konu-askeri","konu-diplomasi"],
  b:"I. Balkan Savaşı'nın başlaması — Karadağ'ın savaş ilânı",
  gun:"8 Ekim 1912", yer:"Arnavutluk ve Yenipazar sancağı",
  kisiler:"Karadağ Kralı Nikola, Sadrazam Gazi Ahmed Muhtar Paşa, Hariciye Nâzırı Noradungiyan Efendi",
  ic_not_ham_d:"Balkan devletleri, İttihat ve Terakkî'nin 3 Temmuz 1911 tarihli kanunla kiliseler meselesini çözmesinin ardından aralarındaki en büyük engeli kaldırmış, Rusya'nın kışkırtmasıyla 1912 boyunca birbirleriyle ittifak antlaşmaları imzalamışlardı (13 Mart'ta Sırbistan-Bulgaristan, 29 Mayıs'ta Bulgaristan-Yunanistan, ağustosta Karadağ-Bulgaristan, 6 Ekim'de Karadağ-Sırbistan). Bâbıâli bunu farketmedi; hatta Rusya'nın teminatına güvenerek Rumeli'deki 120 tâlimli taburu terhis etti. Dört devlet 3 Ekim'de ortak nota vererek Makedonya, Arnavutluk ve Girit'e muhtariyet istedi; cevap alamayınca 8 Ekim 1912'de Karadağ'ın savaş ilânıyla harekât başladı. 13 Ekim'de Sırbistan ve Bulgaristan elçilerinin pasaportları ellerine verildi, ertesi gün bu iki devlet, ardından Yunanistan savaş ilân etti. Savaş sırasında ordu içindeki siyasî görüş ayrılıkları yenilgide büyük rol oynadı.", d:"Balkan devletleri, İttihat ve Terakkî'nin 3 Temmuz 1910 tarihli kanunla kiliseler meselesini çözmesinin ardından aralarındaki en büyük engeli kaldırmış, Rusya'nın kışkırtmasıyla 1912 boyunca birbirleriyle ittifak antlaşmaları imzalamışlardı (13 Mart'ta Sırbistan-Bulgaristan, 29 Mayıs'ta Bulgaristan-Yunanistan, ağustosta Karadağ-Bulgaristan, 6 Ekim'de Karadağ-Sırbistan). Bâbıâli bunu fark etmedi; hatta Rusya'nın teminatına güvenerek Rumeli'deki 120 tâlimli taburu terhis etti. Dört devlet 3 Ekim'de ortak nota vererek Makedonya, Arnavutluk ve Girit'e muhtariyet istedi; cevap alamayınca 8 Ekim 1912'de Karadağ'ın savaş ilânıyla harekât başladı. 13 Ekim'de Sırbistan ve Bulgaristan elçilerinin pasaportları ellerine verildi, ertesi gün bu iki devlet, ardından Yunanistan savaş ilân etti. Savaş sırasında ordu içindeki siyasî görüş ayrılıkları yenilgide büyük rol oynadı.", ic_not_d:"13 Eylül 2026 · KART-MADDE-CELISKI-0913 — BİRLEŞTİRME: olaylar.js'teki ay hassasiyetli `1912-10` 'Balkan Savaşları başladı' maddesi AYNI olayın mükerreriydi (kendi gun'u '8 Ekim 1912 (Karadağ'ın savaş ilanı)' diyordu; denetle.py önek ölçütü de bu çifti gerçek mükerrer diye listelemişti). O madde SİLİNDİ, bu madde tek kayıt. TAŞINAN: etiket `toprak-kayip`; son cümle — TDV `balkan-savasi`: 'Savaş sırasında ordu içindeki siyasî görüş ayrılıkları yenilgide büyük rol oynadı.' Çatalca çekilişi 1912-10-23 maddesinde, Edirne'nin geri alınışı olaylar_ek.js 1913-07-21 maddesinde zaten var. TAŞINMAYAN — bulunamadı: eski maddenin kaynağı `balkan` ÖLÜ slug (302); 'seferberliğini tamamlayamayan ordu', 'yüz binlerce muhacir İstanbul'a aktı', kisiler 'Nâzım Paşa' `balkan-savasi` gövdesinde geçmiyor. Kaybolmasın diye eski metin aynen: «Karadağ'ın savaş ilanını Bulgaristan, Sırbistan ve Yunanistan izledi; seferberliğini tamamlayamayan ve siyasî çekişmelerle bölünmüş Osmanlı ordusu birkaç hafta içinde Rumeli'yi kaybetti, ordu Çatalca hattına çekildi ve yüz binlerce muhacir İstanbul'a aktı. Müttefiklerin ganimet kavgasına dönüşen II. Balkan Savaşı'nda (Temmuz 1913) Edirne ve Doğu Trakya geri alındı; ama beş asırlık Rumeli, birkaç ayda elden çıkmıştı.» Eski maddede `kapsam_genis:true` vardı; bu madde yer_yama ile Yenipazar'a bağlı, bayrak taşınmadı. İZ: yer_yama.js'teki {dosya:olaylar.js, t:1912-10} kaydı artık karşılıksız.",
  kaynak:"balkan-savasi", ic_not_osmanli3112:"d değişti; dayanak: dergipark 20529: '3 Temmuz 1910 tarihinde'; dergipark 233319: '1910 yilinda kabul edilen Kiliseler Kanunu'", duygu:["⚔️"], yer_id:"Yenipazar (Novi Pazar)" },

{ taraflar: ["osmanli"], kimlik:"m-016858","toprak":true,  onem:4, dunya:2, bolge_onem:4, puan_s:"v2", tur:"savas", kapsam:"ic", t:"1912-10-23", k:"kayip", etiket:["savas","toprak-kayip","konu-askeri"],
  b:"Şark Ordusu'nun bozgunu ve Çatalca hattına çekiliş — Kumanova yenilgisi", odak_yer:["Çatalca"],
  gun:"23 Ekim 1912", yer:"Doğu Trakya (Çatalca hattı), Kumanova",
  kisiler:"Tahsin Paşa, Gazi Ahmed Muhtar Paşa, Kâmil Paşa",
  d:"Osmanlı Şark Ordusu 23 Ekim 1912'de kendisinden üç kat kalabalık Bulgar ordusuna yenildi; Lüleburgaz'ın da kaybedilmesiyle İstanbul'un otuz kilometre batısındaki Çatalca hattına kadar çekildi; başşehir savaşın ilk ayında doğrudan tehdit altına girdi. Aynı günlerde Garp Ordusu 23-24 Ekim'de Kumanova'da Sırplar'a yenildi. Tahsin Paşa da 8 Kasım'da 35.000 kişilik ordusuyla Selânik'te Yunanlılar'a teslim oldu. Bu bozgunlar üzerine 29 Ekim'de Gazi Ahmed Muhtar Paşa kabinesi istifa etti; Selânik'te sürgün hayatı süren II. Abdülhamid 1 Kasım'da İstanbul'a nakledildi. Çatalca hattı savaşın sonuna kadar tutuldu — Rumeli'nin beş yüz yıllık Osmanlı coğrafyası birkaç hafta içinde bu dar şeride indi.",
  kaynak:"balkan-savasi · Lüleburgaz: E. Ashmead-Bartlett, With the Turks in Thrace (1913), s. 143-144; Öztaş - Koçan, Humanitas 11 (2023), s. 275", ic_not_osmanli3112:"d değişti; dayanak: Lüleburgaz'ın kaybı (29 Ekim 1912) Ashmead-Bartlett ile Öztaş - Koçan'da; 'Kasım başında' kaynakta görülmedi, çıkarıldı.", duygu:["😔"], kapsam_genis:true },
// --- KUTU-H6-1015 · 0076/H-0151 — I. Balkan Savaşı: şehirlerin tek tek çıkışı (ilk 12 hafta) ---
// Emre kararı (KARARLAR-1014 m.26): ilk 12 hafta, kaynaklı gün tablosu. Her madde yalnız KAYNAKLI
// günü olan şehre yazıldı; günü bulunamayanlar (Lüleburgaz, Serez, Drama, Kavala, Dedeağaç,
// Dimetoka, Kesriye, Görice, Taşlıca) yazılmadı. Tablo: K1R2 (KUTU-K1-1014) + bu oturumun doğrulaması.

{ taraflar: ["osmanli"], kimlik:"m-016854","toprak":true,  kapsam:"ic", t:"1912-10-20", k:"kayip", onem:3, dunya:2, yer_id:"Kırcaali",
  b:"Rodoplar'da Kırcaali Müfrezesi bozuldu, Kırcaali düştü",
  gun:"20 Ekim 1912", yer:"Kırcaali, Rodoplar", kisiler:"Mehmed Yaver Paşa",
  etiket:["savas","toprak-kayip","konu-askeri"],
  d:"Bulgar savaş ilânının ardından Rodoplar'dan inen Bulgar kuvvetleri, Mehmed Yaver Paşa'nın Kırcaali Müfrezesi'ni yenerek Kırcaali'ye girdi. Bozguna uğrayan müfreze Gümülcine yönüne çekildi; Rodoplar'ın doğu kesimi savaşın ilk haftasında elden çıktı.",
  kaynak:"Sinan Koçak, 'Bulgar Yazar İvan Lesiçkof'un Gözünden Balkan Harbinde Kırcaali Müfrezesi', JUHIS 2(1), 2019, s.9 (dergipark 741217): '20 Ekim’de Bulgar askerinin Osmanlı ordusunu mağlup ederek Kırcaali’ye girdiği bilinmektedir'",
  ic_not_d:"ÇELİŞKİ: aynı makale s.10'da Lesiçkof'tan '22 Kasım 1912’de Bulgar askeri Kırcaali’yi ele geçirdi' aktarır. Anlatı sırası (Kırcaali → Gümülcine, Gümülcine 21 Kasım teslim) 20 Ekim'i destekler. KUTU-H6-1015." },

{ taraflar: ["osmanli"], kimlik:"m-016859","toprak":true,  kapsam:"ic", t:"1912-10-23", k:"kayip", onem:3, dunya:2, yer_id:"Yenipazar (Novi Pazar)",
  b:"Yenipazar sancağının merkezine Prens Aleksandar girdi",
  gun:"23 Ekim 1912", yer:"Yenipazar (Novi Pazar), Yenipazar sancağı", kisiler:"Prens Aleksandar",
  etiket:["savas","toprak-kayip","konu-askeri"],
  d:"Sırp kuvvetleri savaşın ilk haftasında Yenipazar'ı aldı ve batıdan gelen Karadağ kuvvetleriyle birleşti. Sırbistan ile Karadağ'ı yüz yıldır ayıran Yenipazar sancağı böylece iki müttefik arasında köprüye dönüştü.",
  kaynak:"Sinan Koçak, JUHIS 2(1), 2019, s.5 (dergipark 741217), Çalık 2015'e atıfla: '23 Ekimde Prens Aleksandr Yenipazarı ele geçirdikten sonra batıdan gelen Karadağ ve doğudan gelen Bulgar kuvvetleriyle birleşti'" },

{ taraflar: ["osmanli"], kimlik:"m-016861","toprak":true,  sonra:["m-016862"], sira_dayanak:"mantıksal (kaynaksız) — maddenin kendi metni: «Kırkkilise muharebesinin ardından Kırklareli elden çıktı»", tur:"savas", kapsam:"ic", t:"1912-10-24", k:"kayip", onem:3, dunya:2, yer_id:"Kırklareli",
  b:"Kırkkilise muharebesinin ardından Kırklareli elden çıktı",
  gun:"24 Ekim 1912", yer:"Kırklareli (Kırkkilise)", kisiler:"Kölemen Abdullah Paşa",
  etiket:["savas","toprak-kayip","konu-askeri"],
  d:"Doğu Trakya'da Şark Ordusu'nun Kırkkilise muharebesinde yenilmesi üzerine Kölemen Abdullah Paşa'nın savunduğu şehir Bulgar kuvvetlerine bırakıldı. Şehir dokuz ay süren işgalden ancak II. Balkan Savaşı'nda, 21 Temmuz 1913'te kurtarıldı.",
  kaynak:"kirklareli — gövde okundu: 'Kırkkilise, Balkan Savaşı’nın başlarında 24 Ekim 1912 tarihinde Bulgar kuvvetlerince işgal edildi. Şehir dokuz ay kadar süren bu işgalden 21 Temmuz 1913’te kurtarıldı.'" },

{ taraflar: ["osmanli"], kimlik:"m-016864","toprak":true,  kapsam:"ic", t:"1912-10-26", k:"kayip", onem:4, dunya:3, yer_id:"Üsküp",
  b:"Kosova vilâyetinin merkezi Üsküp direnişsiz bırakıldı",
  gun:"26 Ekim 1912", yer:"Üsküp (Skopje)", kisiler:"Prens Aleksandar",
  etiket:["savas","toprak-kayip","konu-askeri"],
  d:"Kumanova bozgunundan (23-24 Ekim) sonra Kosova vilâyetinin merkezi Üsküp savunmasız kaldı. Halkın şehir çevresinde çarpışma istememesi üzerine konsoloslar aracılığıyla davet edilen Prens Aleksandar komutasındaki Sırp kuvvetleri 26 Ekim akşamı şehre direnişsiz girdi.",
  kaynak:"Yakup Ahbab, 'Kuzey Makedonya 1912', İÜ Tarih Dergisi (dergipark 353908) s.11: '26 Ekim akşamı … Kumanova’dan gelen Prens Aleksandr komutasındaki Sırp kuvvetleri hiçbir direnişle karşılaşmadan … ' · Ayşe Özkan, Tarihin Peşinde 15, s.12: '26 Ekim akşamı Üsküp Sırplara teslim olurken'",
  ic_not_d:"TDV uskup '23-24 Ekim' verir — bu Kumanova muharebesinin günüdür, şehrin teslimi değil. KUTU-H6-1015." },

{ taraflar: ["osmanli"], kimlik:"m-016865","toprak":true,  kapsam:"ic", t:"1912-10-28", k:"kayip", onem:3, dunya:2, yer_id:"Köprülü (Veles)",
  b:"Vardar boyunda Köprülü (Veles) kaybedildi",
  gun:"28 Ekim 1912", yer:"Köprülü (Veles), Vardar vadisi", kisiler:"Sırp ordusu",
  etiket:["savas","toprak-kayip","konu-askeri"],
  d:"Üsküp'ün düşüşünden iki gün sonra Vardar boyunca güneye inen Sırp ordusu Köprülü'yü aldı. Vardar vadisinin Selanik'e açılan kapısı böylece Sırpların eline geçti.",
  kaynak:"Ayşe Özkan, 'Balkan Savaşları'nda Sırpların Müslümanlara Yönelik Gayri İnsanî Uygulamaları', Tarihin Peşinde 15, s.12: '28 Ekim’de Köprülü, 29 Ekim’de İştip … arka arkaya Sırp işgaline uğramıştır' · TDV koprulu: '1912 yılının sonbaharında Sırp ordusu Köprülü’yü ele geçirdi'" },

{ taraflar: ["osmanli"], kimlik:"m-016866","toprak":true,  kapsam:"ic", t:"1912-10-29", k:"kayip", onem:3, dunya:2, yer_id:"İştip (Štip)",
  b:"Bregalnitsa havzası: General Stefanoviç İştip'e girdi",
  gun:"29 Ekim 1912", yer:"İştip (Štip)", kisiler:"General Stefanoviç",
  etiket:["savas","toprak-kayip","konu-askeri"],
  d:"General Stefanoviç komutasındaki Sırp birlikleri İştip'i direnişle karşılaşmadan aldı; şehre önce düzensiz çeteler girdi. Kumanova'nın ardından doğu Makedonya'nın Bregalnitsa havzası Sırp denetimine geçti.",
  kaynak:"Özkan, Tarihin Peşinde 15, s.12 ve s.16: '29 Ekim’de İştip’i ele geçiren General Stefanoviç komutasındaki Sırp birlikleri hiçbir direnişle karşılaşmamışlardır' · TDV istip: '1912 Ekimi sonunda … Sırp ordusu şehri işgal etti'" },

{ taraflar: ["osmanli"], kimlik:"m-016867","toprak":true,  kapsam:"ic", t:"1912-10-29", k:"kayip", onem:3, dunya:2, yer_id:"Karaferye (Veria)", gs:20,
  b:"Sarantaporo geçidinden sonra Karaferye Yunan hâkimiyetine geçti",
  gun:"29 Ekim 1912 (TDV: 16 Ekim — eski takvim)", yer:"Karaferye (Veria)", kisiler:"Yunan ordusu",
  etiket:["savas","toprak-kayip","konu-askeri"],
  d:"Tesalya'dan kuzeye ilerleyen Yunan ordusu Sarantaporo (Kırkgeçit) geçidini aştıktan sonra Karaferye'ye hâkim oldu. Şehrin müslüman nüfusunun bir kısmı bu sırada bölgeyi terk etti.",
  kaynak:"karaferye — gövde okundu: 'Balkan savaşları sırasında Yunan ordusu şehre hâkim oldu (16 Ekim 1912)'",
  ic_not_gun:"TAKVİM ÇEVRİLDİ (VERI-YAPISI TAKVİM: çevirme yapıldıysa yazılır): TDV'nin 16 Ekim'i Gregoryen olamaz — Yunan savaş ilânı 18 Ekim (G), ve TDV alasonya Alasonya'yı Yunanlıların aldığı İLK şehir sayar. TDV selanik de Jülyen yazar (26 Ekim = 8 Kasım G). Atlasın 1912 Balkan günleri Gregoryen ⇒ 16 Ekim J = 29 Ekim G. KUTU-H6-1015." },

{"taraflar":["osmanli"],"kimlik":"m-016870","toprak":true,"kapsam":"ic","t":"1912-10-31","k":"kayip","onem":3,"dunya":2,"yer_id":"Vodina (Edessa)","b":"Selanik-Manastır demiryolu üzerindeki Vodina kaybedildi","gun":"31 Ekim 1912 (TDV: 18 Ekim — eski takvim)","yer":"Vodina (Edessa)","kisiler":"Yunan ordusu","etiket":["savas","toprak-kayip","konu-askeri"],"d":"Selanik-Manastır demiryolu üzerindeki Vodina Yunan ordusunun eline geçti. Slav ve Türk nüfusun zorla ayrılmasıyla şehrin nüfusu kısa sürede ciddi biçimde geriledi.","kaynak":"vodina — gövde okundu: '18 Ekim 1912’de Vodina, Yunan ordusu tarafından ele geçirildi'","ic_not_gun":"TAKVİM ÇEVRİLDİ: TDV 18 Ekim'i Jülyen'dir (bkz. Karaferye maddesi; Yunan savaş ilânı 18 Ekim G'dir, aynı gün Vodina'ya varılamaz) ⇒ 31 Ekim G. KUTU-H6-1015.","odak_yer":["Vodina (Edessa)"],"ic_not":"Kamera yalnız Vodina’ya bağlandı · GEZI-OSMANLI8-3112"},

{ taraflar: ["osmanli"], kimlik:"m-016874","toprak":true,  tur:"savas", kapsam:"ic", t:"1912-11-02", k:"kayip", onem:3, dunya:2, yer_id:"Yenice-i Vardar",
  b:"Yenice Muharebesi — Yenice-i Vardar'ın Yunanlılara geçmesi",
  gun:"1-2 Kasım 1912", yer:"Yenice-i Vardar (Giannitsa)", kisiler:"Hasan Tahsin Paşa",
  etiket:["savas","toprak-kayip","konu-askeri"],
  d:"Hasan Tahsin Paşa'nın 8. Mürettep Kolordusu Selanik'in batısındaki Yenice'de Yunan ordusuna yenildi ve Selanik bölgesine çekildi. Muharebe sırasında kasabanın büyük bölümü yandı; Selanik'in yolu Yunan ordusuna açıldı.",
  kaynak:"Salim Aydın, Türk Kültürü İncelemeleri Dergisi 38 (2018) (dergipark 3173273) s.27: 'Yenice Muharebesi … (1-2 Kasım 1912). Bu muharebeden sonra Selânik bölgesine çekilmiştir' · TDV yenice-i-vardar: 'Yannitsa savaşı esnasında … Yenice-i Vardar’ın büyük bölümü yakılmış'",
  ic_not_d:"Kasabanın kendi giriş günü bulunamadı; harita kırılması muharebenin son gününe (2 Kasım) yazıldı. TDV'nin '11 Kasım 1912' günü ne Gregoryen ne Jülyen olarak muharebeyle tutuyor (Selanik 8 Kasım'da düştü) — kullanılmadı. KUTU-H6-1015." },

{ taraflar: ["osmanli"], kimlik:"m-016875","toprak":true,  kapsam:"ic", t:"1912-11-03", k:"kayip", onem:3, dunya:2, yer_id:"Prizren",
  b:"Prizren Kosova'nın güneybatısında teslim oldu",
  gun:"3 Kasım 1912", yer:"Prizren", kisiler:"Sırp ordusu",
  etiket:["savas","toprak-kayip","konu-askeri"],
  d:"Kosova'nın güneybatısındaki Prizren Sırp kuvvetlerine teslim oldu. Şehre giren birliklerin müslüman ahaliye karşı tutumu, savaşın Kosova'daki en ağır sayfalarından biri olarak kaydedildi.",
  kaynak:"Özkan, Tarihin Peşinde 15, s.12: '3 Kasım’da Prizren Sırplara teslim olmuştur' (s.16 aynı gün)",
  ic_not_d:"ÇELİŞKİ: Ahbab (dergipark 353908) s.22 ve dergipark 1519426 31 Ekim der (3 gün; bu oturumda yeniden okunmadı). KUTU-H6-1015." },

{ taraflar: ["osmanli"], kimlik:"m-016876","toprak":true,  kapsam:"ic", t:"1912-11-05", k:"kayip", onem:3, dunya:2, yer_id:"Ustrumca (Strumica)",
  b:"Albay Mitov Ustrumca'da sıkıyönetim ilân etti",
  gun:"5 Kasım 1912", yer:"Ustrumca (Strumica)", kisiler:"Albay Mitov",
  etiket:["savas","toprak-kayip","konu-askeri"],
  d:"Bulgar Albay Mitov Ustrumca'ya girerek sıkıyönetim ilân etti; ertesi gün ayrılırken kasabayı bir Bulgar kaymakama ve bir Sırp komutana bıraktı. Ustrumca savaş boyunca müttefikler arasında el değiştirdi ve 1913'te Bulgaristan'a bağlandı.",
  kaynak:"Özkan, Tarihin Peşinde 15, s.20: '5 Kasım’da Bulgar Albay Mitov Ustrumca’ya girince sıkıyönetim ilan etmiş' · TDV ustrumca: 'önce Bulgarlar, daha sonra Sırplar … tarafından işgal edildi'; '1913’ten 1919 yılına kadar … Bulgaristan Devleti’ne katıldı'" },

{ taraflar: ["osmanli"], kimlik:"m-016877","toprak":true,  kapsam:"ic", t:"1912-11-08", k:"kayip", onem:4, dunya:3, yer_id:"Selanik",
  b:"Hasan Tahsin Paşa Selanik'i Yunanlılara bıraktı",
  gun:"8 Kasım 1912 (TDV: 26 Ekim — eski takvim)", yer:"Selanik", kisiler:"Hasan Tahsin Paşa",
  etiket:["savas","toprak-kayip","konu-askeri"],
  d:"Yenice yenilgisinden sonra Selanik'e çekilen Hasan Tahsin Paşa, Bulgar ordusu kuzeyden yaklaşırken şehri Yunanlılara bıraktı; Yunan ordusu 8 Kasım öğle saatlerinde şehre girdi. Osmanlı Rumeli'sinin en büyük liman şehri ve İttihat ve Terakkî'nin doğduğu Selanik böylece elden çıktı.",
  kaynak:"Mahmut Akkor, ABAD 8(15), 2025 (dergipark 4696099) s.6: 'Yunan ordusu, Bulgaristan’dan hızlı davranarak 8 Kasım 1912 günü öğle saatlerinde Selanik’e girdi' · TDV selanik: 'Vali Hasan Tahsin Paşa şehri 26 Ekim 1912’de Yunanlılar’a bıraktı' (Jülyen = 8 Kasım)" },

{ taraflar: ["osmanli"], kimlik:"m-016882","toprak":true,  kapsam:"ic", t:"1912-11-21", k:"kayip", onem:3, dunya:2, yer_id:"Gümülcine",
  b:"Batı Trakya'nın merkezi Gümülcine Bulgarlara açıldı",
  gun:"21 Kasım 1912", yer:"Gümülcine, Batı Trakya", kisiler:"Mehmed Yaver Paşa",
  etiket:["savas","toprak-kayip","konu-askeri"],
  d:"Kırcaali'den çekilen Yaver Paşa müfrezesinin Fere'ye doğru geri çekilmesi üzerine Gümülcine Bulgar kuvvetlerine teslim oldu. Batı Trakya'nın merkezi, savaşın sonunda Bulgaristan'a bırakılacak toprakların başında geliyordu.",
  kaynak:"Sinan Koçak, JUHIS 2(1), 2019 (dergipark 741217) s.11: 'Gümülcine, 21 Kasım günü teslim oldu'",
  ic_not_d:"Suzan Ertürk (dergipark 406839) '9 Kasım 1912' der — Bulgar kaynaklı, Jülyen ise 22 Kasım G (1 gün fark; bu oturumda yeniden okunmadı). KUTU-H6-1015." },

{ taraflar: ["osmanli"], kimlik:"m-016885","toprak":true,  kapsam:"ic", t:"1912-11-28", k:"kayip", onem:3, dunya:2, yer_id:"Debre (Dibra)",
  b:"İlbasan'a varan Sırplar aynı gün Debre'ye girdi",
  gun:"28 Kasım 1912", yer:"Debre (Dibra)", kisiler:"Sırp ordusu",
  etiket:["savas","toprak-kayip","konu-askeri"],
  d:"Manastır'dan batıya ilerleyen Sırp kuvvetleri İlbasan'a vardıkları gün Debre'ye de girdi ve Adriyatik'e doğru indi. Aynı gün Avlonya'da Arnavutluk'un istiklâli ilân ediliyordu.",
  kaynak:"Özkan, Tarihin Peşinde 15, s.13 ve s.19: '28 Kasım’da Elbasan’a varan Sırplar aynı gün Debre’ye girmişler ve Adriyatik’e inmişlerdir'",
  ic_not_d:"ÇELİŞKİ: Kaytan (dergipark 633582) '18 Kasım’da Leş ve Debre'yi' der (10 gün; bu oturumda yeniden okunmadı). Eski harita günü 29 Kasım Ohri'den devralınmıştı. KUTU-H6-1015. || İlbasan’ın günü yalnız Özkan’dadır (yeniden okunmadı); İlbasan yer kaydında ay düzeyine indi · KARAR (genel koordinatör, 30.12.2026; B-GEZI-OSMANLI8-3112-17)" },

// ===========================================================================
// E BLOĞU — BEKLEMEDE, BU DOSYADA DEĞİL
// ===========================================================================
// Böğürdelen (Šabac) zincirinin dört kırılması için TDV `bogurdelen`den
// dört madde yazıldı ve sonra BU DOSYADAN ÇIKARILDI. Sebep ölçüldü:
// yerleşim henüz `yerlesimler.js`te yok, dolayısıyla maddeler hiçbir
// kırılmaya denk gelmiyor ve `denetle.py` **Değişmez 2t** ile yakaladı —
// "kırılmasız madde" 67 tavanından 70e çıktı, SONUÇ: İHLAL VAR.
//
// ✅ Böğürdelen kaydı yerlesimler.js'e eklendi, dört madde aşağıda AYNI
//    ADIMDA yapıştırıldı (kaynak: oturumlar/OTURUM-11-BALKAN.md §19.5).
// ===========================================================================

{ taraflar: ["osmanli"], kimlik:"m-010019","toprak":true,  onem:2, dunya:1, bolge_onem:2, puan_s:"v2", kapsam:"ic", t:"1476-02-01", k:"kayip", etiket:["toprak-kayip","savas","konu-askeri"],
  b:"Böğürdelen'in Macarlara kaybı — Sava hattındaki ilk gedik",
  gun:"Şubat 1476", yer:"Böğürdelen (Šabac), Sava nehri kıyısı", yer_id:"Böğürdelen (Šabac)",
  kisiler:"Fatih Sultan Mehmed, Macar Kralı Mátyás Corvin",
  d:"Fâtih Sultan Mehmed zamanında Osmanlı eline geçen ve daha önce Zaslon adıyla anılan mevkide 1471'de ahşap ve topraktan bir hisar yapılmıştı. Belgrad'ı tehdit eden bir noktada bulunduğu ve buradan Macaristan ile Avusturya'nın güney bölgelerine kolayca akın yapılabildiği için kale, adını da bu işlevden alıyordu — Böğürdelen, \"yandan vuran tabya\" demektir. Macar Kralı Mátyás Corvin 1475 sonlarına doğru kaleyi kuşattı ve 1476 şubatında ele geçirdi. Kuşatmayı anlatan Szabács viadala adlı Macar destanı, XV. yüzyıl Macar tarih şiirlerinin metni günümüze ulaşan en uzun örneklerindendir. Macarlar bölgede bir banlık kurdu ve kaleyi taştan yeniden tahkim ederek serhad hisar zincirinin halkası yaptılar. Osmanlılar 1492'de geri almayı denediler ve başaramadılar; kale kırk beş yıl Macar elinde kaldı.",
  kaybedilen:["Böğürdelen (Šabac)"],
  kaynak:"bogurdelen", duygu:["😔"] },

{ taraflar: ["osmanli"], kimlik:"m-010735","toprak":true,  onem:3, dunya:1, bolge_onem:3, puan_s:"v2", kapsam:"ic", t:"1521-07-07", k:"fetih", etiket:["toprak-kazanc","savas","konu-askeri"],
  b:"Böğürdelen'in fethi — Kanûnî'nin aldığı ilk kale ve Belgrad kararının verildiği yer",
  gun:"7 Temmuz 1521", yer:"Böğürdelen (Šabac), Sava nehri kıyısı", yer_id:"Böğürdelen (Šabac)",
  kisiler:"Kanûnî Sultan Süleyman, Rumeli Beylerbeyi Ahmed Paşa",
  d:"Kanûnî Sultan Süleyman'ın birinci Macaristan seferinde bölgeye gönderilen Rumeli Beylerbeyi Ahmed Paşa'nın kuvvetleri, şiddetli bir kuşatmanın ardından kaleyi 7 Temmuz 1521'de aldı. Böğürdelen, Kanûnî'nin saltanatında fethedilen ilk kaledir. Padişah fetihten sonra bizzat kaleye girdi ve şehrin imarını emretti; Belgrad'ın fethine dair kararlar da burada alındı — yani 29 Ağustos 1521'de düşecek olan Belgrad'ın planı Böğürdelen'de yapıldı. Kale bundan sonra iki yüz yıla yakın Osmanlı elinde kaldı; önce Rumeli, 1580'den itibaren Bosna eyaletine, ardından kısa süre Semendire ve nihayet İzvornik sancağına bağlandı. Haritada bu tarih Sava hattının Osmanlı lehine kapandığı gündür.",
  fethedilen:["Böğürdelen (Šabac)"],
  kaynak:"bogurdelen", duygu:["🎉"] },

{ taraflar: ["osmanli"], kimlik:"m-014077","toprak":true,  onem:2, dunya:1, bolge_onem:2, puan_s:"v2", kapsam:"ic", t:"1788-04-24", k:"kayip", etiket:["toprak-kayip","savas","konu-askeri"],
  b:"Böğürdelen'in ikinci Avusturya işgali — Sava cephesinin açılması",
  gun:"24 Nisan 1788", yer:"Böğürdelen (Šabac), Sava nehri kıyısı",
  kisiler:"I. Abdülhamid, Avusturya İmparatoru II. Joseph",
  d:"Avusturya'nın 9 Şubat 1788'de Rusya'nın yanında savaşa girmesinin ardından Sava hattı yeniden cephe oldu ve Böğürdelen 24 Nisan 1788'de Avusturya hâkimiyetine geçti. Kale daha önce 17 Ağustos 1717'de savaşsız olarak Avusturya'ya terkedilmiş ve Belgrad Antlaşması'na (1739) kadar elde tutulmuştu; o dönemde nüfusu öylesine azalmıştı ki şehirde otuz dört hıristiyan evi kalmış, hiç müslüman kalmamıştı. 1739-1788 arasındaki Osmanlı devrinde nüfus yeniden 1500-2000'e çıkmıştı. İkinci işgal Ziştovi Antlaşması'yla (4 Ağustos 1791) sona erecek ve kale Osmanlılar'a iade edilecekti.",
  kaybedilen:["Böğürdelen (Šabac)"],
  kaynak:"bogurdelen", duygu:["😔"], yer_id:"Böğürdelen (Šabac)" },

{ taraflar: ["osmanli"], kimlik:"m-014515","toprak":true,  onem:3, dunya:1, bolge_onem:3, puan_s:"v2", kapsam:"ic", t:"1806-01-26", k:"kayip", etiket:["toprak-kayip","isyan","konu-askeri","konu-isyan"],
  b:"Böğürdelen'in Kara Yorgi'ye teslimi — Birinci Sırp İsyanı'nda ilk kale",
  gun:"26 Ocak 1806", yer:"Böğürdelen (Šabac), Sava nehri kıyısı",
  kisiler:"III. Selim, Karadjordje (Kara Yorgi) Petroviç",
  d:"1804'te Belgrad'daki dayı ve yamakların baskısına tepki olarak başlayan, sonra milliyetçi bir karakter kazanan ilk Sırp ihtilâli sırasında Böğürdelen Kalesi 26 Ocak 1806'da Kara Yorgi'ye teslim edildi. Sava üzerindeki bu kale, isyancıların ele geçirdiği ilk büyük Osmanlı istihkâmıdır ve Belgrad'ın düşüşünü haber verir. İsyan 1813'te bastırılıp Belgrad geri alınınca kale de Osmanlı idaresine döndü; ancak 1830 fermanının garnizon şartıyla Böğürdelen, Belgrad, Semendire ve Fethülislâm ile birlikte özerk Sırbistan'ın içinde Osmanlı askerinin kaldığı dört kaleden biri olarak tanımlandı ve 1867'de garnizonu çekilene kadar bu statüde kaldı.",
  kaybedilen:["Böğürdelen (Šabac)"],
  kaynak:"bogurdelen", duygu:["😔"], yer_id:"Böğürdelen (Šabac)" },

{ taraflar: ["osmanli"], kimlik:"m-009778","toprak":true,  onem:2, dunya:1, bolge_onem:2, puan_s:"v2", kapsam:"ic", t:"1457-01-01", k:"fetih", etiket:["toprak-kazanc","idari","konu-askeri","konu-idari"],
  b:"Podgorica'nın Osmanlı topraklarına katılması — Zeta ovasının denetim altına alınması",
  gun:"1457", yer:"Podgorica (Ribnica), Morača ile Ribnica'nın kavuştuğu yer, Zeta ovası", yer_id:"Podgorica",
  kisiler:"Fatih Sultan Mehmed",
  d:"İşkodra gölünün yirmi kilometre kuzeyinde, Morača ile Ribnica sularının birleştiği ovada kurulu kasaba kaynaklarda ilk defa 1216'da Ribnica, 1326'da Podgorica adıyla anılır. 1457'de Osmanlı topraklarına katıldı ve Zeta ovasının denetimi böylece Balšić-Crnojević hânedanlarının elinden çıktı. Fâtih Sultan Mehmed 1474-1478 yılları arasında iki nehrin kavşağındaki sarp kayalıklara bir kale ile cami inşa ettirdi; 1479'da İşkodra'nın fethinden sonra bölge yeni kurulan İşkodra sancağına bağlandı. 1485 tahririnde kırk hânelik hıristiyan bir kasaba olan Podgorica, 1529-30'da 800 kişiye ve kale içinde bir dizdarın emrindeki otuz iki kişilik garnizona, 1582'de 322 hâneye ulaştı. Evliya Çelebi 1662'de Fâtih Kalesi'nde üç yüz ev, ambarlar, cebehâneler ve yedi yüz muhafız saydı. Bu kayıtlar Zeta'nın ovası ile dağı arasındaki farkı da gösterir: ova sayılan, vergilendirilen ve garnizonlu bir Osmanlı kazasıdır — oysa XVIII. yüzyılda şehir, Karadağ dağlarındaki aşiretlerin baskınlarını önlemek için altı tabya ve üç kapılı surlarla tahkim edilmek zorunda kalacaktır. Podgorica 1876-1878 savaşının sonlarında Karadağ'ın eline geçti ve Berlin Antlaşması'yla orada kaldı.",
  fethedilen:["Podgorica"],
  kaynak:"podgorica", duygu:["🎉"] },

{ taraflar: ["osmanli"], kimlik:"m-009646","toprak":true,  onem:3, dunya:1, bolge_onem:2, puan_s:"v2", kapsam:"ic", t:"1448-01-01", k:"fetih", etiket:["toprak-kazanc","idari","konu-askeri","konu-idari","konu-imar"],
  b:"Saray ovasının ilhakı — Bosna içindeki Osmanlı ucunun kurulması",
  gun:"1448", yer:"Hodidjed, Saray ovası (Vrhbosna), orta Bosna",
  kisiler:"II. Murad, Üsküp beyi İshak Bey, oğlu Îsâ Bey",
  d:"Bosna kralları 1428-1429'da haraca bağlandıktan sonra Osmanlılar krallığın içine doğru kalıcı biçimde yerleşmeye başladı. 1428-1435 arasında Hodidjed kasabası alındı; 852'de (1448) Hodidjed vilâyeti Saray ovasıyla birlikte tamamen Osmanlı idaresine girdi. Bu, Bosna'nın fethinden on beş yıl önce krallığın ortasında kurulmuş bir uç sahasıdır ve voyvoda unvanı taşıyan Üsküp beyi Îsâ Bey tarafından idare edilmiştir — çevresinde hâlâ Osmanlı'ya tâbi Bosna beyleri bulunduğu için bölge çift taraflı denetim altındaydı. Şehrin kendisi de bu dönemde doğdu: 1462'den önce İshak Bey ya da oğlu Îsâ Bey ilk müslüman mahallesini kurdu, 862'de (1458) Fâtih adına Hünkâr Camii yapıldı ve Brodec köyünün ekinliği imar edilerek Saray kasabası ortaya çıktı. 1463'teki fetih Bosna Krallığı'nı ortadan kaldırdı; Saray ovası ise o tarihte zaten on beş yıldır Osmanlı toprağıydı.",
  fethedilen:["Saraybosna"],
  kaynak:"saraybosna", duygu:["🎉"], yer_id:"Saraybosna" },

{ taraflar: ["osmanli"], kimlik:"m-009866","toprak":true,  onem:2, dunya:1, bolge_onem:2, puan_s:"v2", kapsam:"ic", t:"1465-01-01", k:"fetih", etiket:["toprak-kazanc","idari","konu-askeri","konu-idari"],
  b:"Foça'nın alınışı — Hersek Düklüğü'ne ilk girişin açılması",
  gun:"1465", yer:"Foça (Foča), Drina vadisi, Hersek", yer_id:"Foça (Foča)",
  kisiler:"Fatih Sultan Mehmed, Hersek Dükü Stjepan Vukçiç-Kosaça",
  d:"Bosna Krallığı 1463'te ortadan kaldırıldıktan sonra sıra, krallıktan ayrılıp kendi düklüğünü kuran Stjepan Vukçiç-Kosaça'nın topraklarına geldi. Drina vadisinde, İstanbul'u Dubrovnik'e bağlayan ticaret yolunun kavşağında bulunan Foça 1465'te Osmanlı idaresine girdi. Şehrin önemi hemen anlaşıldı: 1470'te yeni teşkil edilen Hersek sancağının merkezi yapıldı — yani Hersek'in idarî çekirdeği, düklüğün kendisi daha yıkılmadan Foça'da kuruldu. Düklüğün tamamının ilhakı 1483'e kadar sürecekti. Foça bundan sonra elverişli iklimi ve yol kavşağındaki konumu sayesinde bir ticaret ve idare merkezi olarak gelişti. Haritada bu tarih, Bosna'nın fethinden sonra güneye doğru ikinci dalganın başladığı gündür.",
  fethedilen:["Foça (Foča)"],
  kaynak:"foca", duygu:["🎉"] },

{ taraflar: ["osmanli"], kimlik:"m-009924","toprak":true,  onem:2, dunya:1, bolge_onem:2, puan_s:"v2", kapsam:"ic", t:"1469-01-01", k:"fetih", etiket:["toprak-kazanc","konu-askeri"],
  b:"Livno ve batı Bosna'nın kesin ilhakı — Venedik sınırının kurulması",
  gun:"1468-1469", ic_not_gun:"(TDV kesin gün vermiyor)", yer:"Livno (İhlevne), Livno ovası, batı Bosna", yer_id:"Livno (İhlevne)",
  kisiler:"Fatih Sultan Mehmed, Ivaniš Vlatković",
  d:"Livno ovasına hâkim plato üzerindeki kale, 1448-1454 arasında Hersek Düklüğü'nün kurucusu Stjepan Vukçiç-Kosaça'nın elindeydi. 1463 Bosna seferinde kısa bir süre Osmanlı kuvvetlerince işgal edilmiş, ancak aynı yıl geri alınmıştı; 1466'da şehrin hâkimi Ivaniš Vlatković'tir. TDV'nin ifadesiyle kesin Osmanlı hâkimiyeti büyük bir ihtimalle 1468-1469'da gerçekleşti ve 1485 tahriri Livno'yu artık Osmanlı toprağı olarak kaydeder. Bu, Bosna fethinin batı ucunun kapanmasıdır: Livno, düz ova boyunca yalnız otuz altı kilometre ötedeki Venedik topraklarına komşu, tehlikeli bir sınır kasabası hâline geldi ve bu konumunu 1521-1522'de Bosna Valisi Gazi Hüsrev Bey'in Venedik kalelerini almasına kadar korudu.",
  fethedilen:["Livno (İhlevne)"],
  kaynak:"livno", duygu:["🎉"] },

{ taraflar: ["osmanli"], kimlik:"m-010517","toprak":true,  onem:2, dunya:1, bolge_onem:2, puan_s:"v2", kapsam:"ic", t:"1512-01-01", k:"fetih", etiket:["toprak-kazanc","konu-askeri"],
  b:"Srebrenik banatlığının ilhakı — kuzey Bosna'da Macar hattının ilk kırılması",
  gun:"1512", yer:"Srebrenik, kuzeydoğu Bosna", yer_id:"Srebrenik",
  kisiler:"II. Bayezid",
  d:"Bosna Krallığı 1463'te yıkıldıktan sonra Mátyás Corvin karşı taarruza geçmiş ve krallığın kuzeyinde Osmanlı ilerleyişini durduran iki banatlık kurmuştu: batıda Yayça, kuzeydoğuda Srebrenik. Bunlar Macaristan'ın Bosna'daki ileri savunma hattıydı ve Sava ile Bosna arasındaki koridoru kapatıyorlardı. Srebrenik banatlığı 1512'de ele geçirildi; böylece hattın doğu kanadı çöktü ve İzvornik sancağı kuzeye doğru genişleyebildi. Batı kanadındaki Yayça ise on altı yıl daha dayanacak, ancak Mohaç'tan sonra 1528'de alınabilecekti.", ic_not_d:"⚠️ Srebrenik, Drina üzerindeki Srebrenica ile karıştırılmamalıdır; ikisi ayrı yerlerdir.",
  fethedilen:["Srebrenik"],
  kaynak:"bosna-hersek", duygu:["🎉"] },

{ taraflar: ["osmanli"], kimlik:"m-009097","toprak":true,  sonra:["m-009096"], sira_dayanak:"mantıksal (kaynaksız) — maddenin kendi metni: «Ankara bozgununun ardından Eflak Voyvodası Mircea Dobruca'yı yeniden aldı»", onem:2, dunya:1, bolge_onem:2, puan_s:"v2", kapsam:"ic", t:"1402-07-28", k:"kayip", etiket:["toprak-kayip","konu-askeri"],
  b:"Ankara bozgununun ardından Eflak Voyvodası Mircea Dobruca'yı yeniden aldı — Silistre, Köstence, Babadağı, İshakçı",
  gun:"1402 (Ankara Savaşı'nın ardından; gün kaynakta yok)", yer:"Dobruca (Silistre, Köstence, Babadağı, İshakçı)", yer_id:"Silistre",
  kisiler:"Eflak Voyvodası I. Mircea",
  d:"Yıldırım Bayezid'in Ankara'da Timur'a yenilmesi Tuna boyundaki Osmanlı hâkimiyetini sarstı. Eflak Voyvodası Mircea bu boşluktan yararlanarak Dobruca'ya yeniden girdi; Silistre, Köstence, Babadağı çevresi ve Tuna kıyısındaki İshakçı Fetret yılları boyunca onun elinde kaldı. Mircea, Çelebi Mehmed'e karşı Mûsâ Çelebi'yi destekledi. Silistre'yi 1418'deki ölümüne kadar tuttu.",
  kaynak:"silistre", duygu:["😔"] },
  // PAKET-0076-DOBRUCA-1004 (A) — TDV silistre: "Ankara Savaşı'nda (1402) … Mircea Silistre'yi tekrar aldı ve 1418'de ölümüne kadar elinde tuttu" · TDV kostence: "1402'de Mircea buraya hâkim olmuşsa da" · TDV dobruca: "Mircea Ankara Savaşı'ndan sonraki karışıklıklar sırasında tekrar Dobruca'ya girmiş". Gün = Ankara günü (TDV olayı Ankara'ya bağlıyor; Mircea'nın giriş günü BULUNAMADI).

{ taraflar: ["osmanli"], kimlik:"m-009307","toprak":true,  onem:2, dunya:1, bolge_onem:2, puan_s:"v2", kapsam:"ic", t:"1416-01-01", k:"fetih", etiket:["toprak-kazanc","konu-askeri"],
  b:"Babadağı ve çevresinin Osmanlı'ya geçişi — Mircea ile oğlu Mihail yenildi",
  gun:"819 (1416)", yer:"Babadağı (Babadag)", yer_id:"Babadağı (Babadag)",
  kisiler:"Çelebi Sultan Mehmed, Eflak Voyvodası I. Mircea, Mihail",
  d:"Çelebi Mehmed, Eflak Voyvodası Mircea ile oğlu Mihail'i yendikten sonra Kuzey Dobruca'daki Babadağı ve çevresini Osmanlı hâkimiyetine aldı. Babadağı, Saltuk Baba'nın adını taşıyan ve XIII. yüzyıl Türkmen yerleşimiyle kurulan bir kasabaydı. Çevredeki Silistre, Köstence ve öteki Dobruca kaleleri ise 1419'a kadar Eflak'ta kaldı; yani Babadağı üç yıl Osmanlı toprağından kopuk bir ada (eksklav) olarak kaldı.",
  ic_not_d:"EKSKLAV BEYANI (post-it #63, Emre kararı 19 Ekim 2026, seçenek a): Babadağı 1416 (TDV babadagi) · çevre kaleler 1419 (TDV dobruca, silistre, kostence). Arada alınan yer/yol kaynakta YOK; eksklav iki kaynağın birleşiminden çıkar, TDV anlatmıyor. Alternatif okuma: Ghiaţă (Stănică 2016) 1419-20'ye kadar kesintisiz Eflak; Iorga 1416, Giurescu 1417.",
  kaynak:"babadagi", duygu:["🎉"] },
  // PAKET-0076-DOBRUCA-1004 (A) — TDV babadagi: "Babadağı ve çevresi, Çelebi Sultan Mehmed'in Eflak Voyvodası Mircea ile oğlu Mihail'i mağlûp etmesinden sonra Osmanlı hâkimiyetine girdi (819/1416)". Gün kaynakta YOK ⇒ YYYY-01-01 (D210).

{ taraflar: ["osmanli"], kimlik:"m-009332","toprak":true,  onem:2, dunya:1, bolge_onem:2, puan_s:"v2", kapsam:"ic", t:"1419-01-01", k:"fetih", etiket:["toprak-kazanc","konu-askeri"],
  b:"Silistre ve Dobruca'nın geri alınışı — Mircea'nın ölümünden sonra",
  gun:"822 (1419) ilkbaharı", yer:"Silistre, Köstence, İshakçı, Dobruca", yer_id:"Silistre",
  kisiler:"Çelebi Sultan Mehmed",
  d:"Eflak Voyvodası Mircea'nın 1418'de ölmesinin ardından Eflak'ta çıkan karışıklık, Çelebi Sultan Mehmed'e Silistre'yi ve Dobruca'yı geri alma fırsatı verdi. 1419 ilkbaharında Silistre, Köstence ve Dobruca'nın büyük kısmı yeniden Osmanlı idaresine girdi; Enisala (Yenisale) ile İshakçı kaleleri onarılıp sınır kalesi (serhat) yapıldı; Dobruca bundan sonra 1878'e kadar Osmanlı'da kaldı.",
  kaynak:"silistre", duygu:["🎉"] },
  // PAKET-0076-DOBRUCA-1004 (A) — TDV silistre: "822 (1419) ilkbaharında Çelebi Sultan Mehmed'in Silistre'yi ve bütün Dobruca'yı tekrar almasına fırsat tanıdı" · TDV kostence: "Osmanlılar 1419'da Constanta ile beraber" · TDV tulca: "1419'da Dobruca Osmanlı toprakları içine alındı". Mevsim ⇒ YIL (D210). · İsakçı (PAKET-0076-ISHAKCI-1004): Stănică 2016 s. 4 — Enisala ve Isaccea 'become serhat … repaired and fortified by order of Sultan Mehmed I' (1419 ya da 1420 ilkbaharı okuması).

{"taraflar":["osmanli"],"kimlik":"m-009344","toprak":true,"onem":3,"dunya":1,"bolge_onem":3,"puan_s":"v2","kapsam":"ic","t":"1420-01-01","k":"fetih","etiket":["toprak-kazanc","idari","konu-askeri","konu-idari"],"b":"Aşağı Tuna'nın kapanması — Yergöğü ve Turnu'nun ilhakı","gun":"1420","yer":"Yergöğü (Giurgiu), Turnu (Kule)","yer_id":"Yergöğü (Giurgiu)","kisiler":"Çelebi Sultan Mehmed, Eflak Voyvodası I. Mircea (ö. 1418)","ic_not_ham_d":"Fetret devri kapandıktan sonra Çelebi Mehmed'in Tuna hattını düzene sokma hamlesi 1420'de meyvesini verdi. Eflak Voyvodası Koca Mircea'nın kendi toprağı üzerinde, masrafını tuz satışıyla karşılayarak yaptırdığı Yergöğü Kalesi bu yıl Osmanlı eline geçti (Dobruca bir yıl önce, 1419 ilkbaharında geri alınmıştı — TDV silistre) ve Tuna'nın sağ kıyısındaki Turnu (Kule/Holovnik) ile Orşova — sonraki adıyla Fethülislâm — ilhak edildi. Böylece nehrin iki yakası birden denetim altına alınmış oldu. Yergöğü'nün önemi coğrafyasındandır: Tuna'nın sol, yani Eflak yakasında kurulmuş bir Osmanlı kalesidir ve karşı kıyıdaki Rusçuk ile aynı geçidin iki ucunu tutar. Osmanlı belgeleri bu ikiliği açıkça yazar — Rusçuk için 'Yergöğü beri yaka', Giurgiu için 'Yergöğü öte yaka' denir. Kale 1427'de Eflaklılar tarafından geri alınacak, 1449'da tekrar Osmanlı denetimine girecek ve Yergöğü kazası Niğbolu sancağına bağlanarak voyvodalık içinde doğrudan idare edilen bir ada hâline gelecekti. Haritada Eflak'ın Tuna boyunun neden koyu renk olduğunun cevabı burada başlar.","d":"Fetret devri kapandıktan sonra Çelebi Mehmed'in Tuna hattını düzene sokma hamlesi 1420'de meyvesini verdi. Eflak Voyvodası Koca Mircea'nın kendi toprağı üzerinde, masrafını tuz satışıyla karşılayarak yaptırdığı Yergöğü Kalesi bu yıl Osmanlı eline geçti (Dobruca bir yıl önce, 1419 ilkbaharında geri alınmıştı — TDV Silistre) ve Tuna'nın sol (Eflak) kıyısındaki Turnu (Kule/Holovnik) ilhak edildi. Böylece nehrin iki yakası birden denetim altına alınmış oldu. Yergöğü'nün önemi coğrafyasındandır: Tuna'nın sol, yani Eflak yakasında kurulmuş bir Osmanlı kalesidir ve karşı kıyıdaki Rusçuk ile aynı geçidin iki ucunu tutar. Osmanlı belgeleri bu ikiliği açıkça yazar — Rusçuk için 'Yergöğü beri yaka', Giurgiu için 'Yergöğü öte yaka' denir. Kale 1427'de Eflaklılar tarafından geri alınacak, 1449'da tekrar Osmanlı denetimine girecek ve Yergöğü kazası Niğbolu sancağına bağlanarak voyvodalık içinde doğrudan idare edilen bir ada hâline gelecekti. Kaynaklarda aynı yıl alındığı söylenen Orşova ise Macar kalesi olarak kaldı ve 1524'te düştü.","fethedilen":["Yergöğü (Giurgiu)"],"kaynak":"yergogu", "ic_not_osmanli3112":"TEK KAYNAK, d değişti; dayanak: TDV nigbolu: 'Tuna’nın hemen karşı sahilinde yaptırılan Halovnik (bugün Turnu Mugurele) Kalesi’ni' (önbellek)","duygu":["🎉"],"odak_yer":["Yergöğü (Giurgiu)","Kule (Turnu Măgurele)"],"ic_not":"Orşova çıkarıldı (Ç-ORSOVA-1420): F. Pesty, A szörényi bánság és Szörény vármegye története II-III (1878; archive.org szrnyibns02pestuoft, szrnyibns03pestuoft, okundu): Pesty II (Orsova maddesi s. 395): Losonczy Zsigmond 1417'de Orsova'nın, 1419'da Orsova, Miháld, Sebes ve Zsidovár'ın kumandanıdır; 1420 seferinin anlatımında ondan Szörény, Miháld, Sebes ve Zsidovár kumandanı diye söz eder, Orsova'yı saymaz. Aynı yazarın III. cildindeki 25 Temmuz 1420 tarihli belgenin (no. 30) başlığı ise Orsova'yı da sayar. 1420 sonunda Eflak'ta yenilip öldü: 1420 sonunda kısa bir işgal dışlanmaz; Zsigmond 16 Ağustos 1427'de Orsova yakınındaki ordugâhtan yazar; Albert 1439'da kaleyi kendi kaleleri arasında Hunyadilere emanet eder. Eski metin Orşova'yı Fethülislâm ile bir sayıyordu; ikisi Tuna'nın iki yakasında ayrı kalelerdir · duzelt-mora-3112 · TDV'nin saydığı «Orşova (daha sonra Fethülislâm)» sağ kıyıdadır (Kladovo), atlastaki Orsova sol kıyıdadır · ic_not_ham_d eski metnin yedeğidir, geçerli değildir"},
{"taraflar":["osmanli"],"kimlik":"m-958001","toprak":true,"onem":3,"dunya":1,"bolge_onem":3,"puan_s":"v2","tur":"isgal","kapsam":"ic","t":"1878-01-11","k":"isgal","etiket":["savas","toprak-kayip","konu-askeri"],"b":"Niş’in Sırp ordusuna teslimi","gun":"11 Ocak 1878","yer":"Niş","yer_id":"Niş","odak_yer":["Niş","Kurşunlu (Kuršumlija)","İvranye (Vranje)"],"kisiler":"Prens Milan, Albay Lešjanin, Halil Paşa","d":"Plevne’nin düşüşünden sonra yeniden savaşa giren Sırbistan, Aralık 1877’de Niş’i kuşattı. Çevredeki tabyaları yitiren Halil Paşa kapitülasyonu imzaladı; Sırplar 11 Ocak 1878’de kaleye girdi, garnizon silahlarını bırakıp ayrıldı. Sırp birlikleri 19 Ocak’ta Kurşunlu’ya, 31 Ocak’ta İvranye’ye yerleşti. Şehirler hukuken Berlin Antlaşması’yla Sırbistan’a geçti; harita aradaki dönemi işgal taramasıyla gösterir.","kaynak":"F. Kanitz, Das Königreich Serbien und das Serbenvolk II (archive.org dasknigreichse02kaniuoft, okundu 30.12.2026), s. 148-150, 254, 308","ic_not":"m-016143 (10 Ocak) aynı olayın Sırp tarafındaki kaydıdır: kapitülasyon 10 Ocak’ta getirildi, kale 11 Ocak’ta devredildi · Eskiden Niş 11 Ocak’tan sonra Sırbistan toprağı çiziliyordu · Mükerrer tarandı (±60 gün, yer) · Koşu 1228’e yetişmedi; 1228’den sonraki ilk tam koşuda görünür · GEZI-OSMANLI6-3012","duygu":["😔"]},
{"taraflar":["osmanli"],"kimlik":"m-958002","toprak":true,"onem":3,"dunya":1,"bolge_onem":3,"puan_s":"v2","tur":"isgal","kapsam":"ic","t":"1877-12-28","k":"isgal","etiket":["savas","toprak-kayip","konu-askeri"],"b":"Şehirköy (Pirot), Leskofça ve Ürküp Sırpların eline geçti","gun":"28 Aralık 1877","yer":"Şehirköy (Pirot)","yer_id":"Şehirköy (Pirot)","odak_yer":["Şehirköy (Pirot)","Leskofça (Leskovac)","Ürküp (Prokuplje)","Kurşunlu (Kuršumlija)"],"kisiler":"Prens Milan","d":"Sırp ordusu Niş’i kuşatırken çevresindeki kasabaları da aldı: 18 Aralık’ta Ürküp’e, 23 Aralık’ta Leskofça’ya, 24 Aralık’ta Kurşunlu’ya, 28 Aralık 1877’de Şehirköy’e girdi. Kurşunlu 11 Ocak’ta geri alındı, sekiz gün sonra yeniden kaybedildi. Bu ilerleyiş Niş’in Sofya ve Kosova ile bağını kesti.","kaynak":"F. Kanitz, Das Königreich Serbien und das Serbenvolk II (archive.org dasknigreichse02kaniuoft, okundu 30.12.2026), s. 211, 234, 289, 307-308","ic_not":"Mükerrer tarandı (±60 gün, yer) · Koşu 1228’e yetişmedi; 1228’den sonraki ilk tam koşuda görünür · GEZI-OSMANLI6-3012","duygu":["😔"]},
{"taraflar":["osmanli"],"kimlik":"m-958003","toprak":true,"onem":3,"dunya":1,"bolge_onem":3,"puan_s":"v2","tur":"isgal","kapsam":"ic","t":"1877-07-18","k":"isgal","etiket":["savas","toprak-kayip","konu-askeri"],"b":"Kuzey Dobruca’nın Rus işgali","gun":"18 Temmuz 1877","yer":"Dobruca","yer_id":"Köstence","odak_yer":["Köstence","Tulça (Tulcea)","Maçin","İshakçı (Isaccea)","Babadağı (Babadag)","Hırsova (Hârșova)"],"kisiler":"General Zimmermann","d":"General Zimmermann’ın kolordusu 22 Haziran 1877’de Galatz’dan Tuna’yı geçti. Osmanlı kuvvetleri aşağı Tuna’yı bırakıp Köstence ile Çernavoda arasındaki eski Traianus Suru’nun gerisine çekildi; Ruslar 18 Temmuz’da bu hattı direnişle karşılaşmadan tuttu ve kışa kadar burada kaldı.","kaynak":"F. V. Greene, Report on the Russian Army and its Campaigns in Turkey in 1877-1878 (1879; archive.org russianarmyitsca00greeuoft, okundu 30.12.2026), s. 156, 289","ic_not":"18 Temmuz hattın tutulduğu gündür; kasabaların kendi günleri kaynakta yok · Mükerrer tarandı (±60 gün, yer) · Koşu 1228’e yetişmedi; 1228’den sonraki ilk tam koşuda görünür · GEZI-OSMANLI6-3012","duygu":["😔"]},
{"taraflar":["osmanli"],"kimlik":"m-958004","toprak":true,"onem":3,"dunya":1,"bolge_onem":3,"puan_s":"v2","tur":"isgal","kapsam":"ic","t":"1878-02-20","k":"isgal","etiket":["savas","toprak-kayip","konu-askeri"],"b":"Rusçuk’un Ruslara bırakılması","gun":"20 Şubat 1878","yer":"Rusçuk","yer_id":"Rusçuk","odak_yer":["Rusçuk","Silistre","Hacıoğlupazarcığı (Dobrich)","Küçük Kaynarca","Tutrakan"],"kisiler":"General Todleben","d":"31 Ocak 1878 mütarekesi Tuna kalelerinin boşaltılmasını öngörüyordu. General Todleben 20 Şubat’ta birliklerinin başında Rusçuk’a girdi; Zimmermann’ın kolordusu da Silistre ve Hacıoğlupazarcığı’nı işgal etti. Kuşatmaya gerek kalmadan Tuna hattı Rusların eline geçmiş oldu.","kaynak":"F. V. Greene, Report on the Russian Army and its Campaigns in Turkey in 1877-1878 (1879; archive.org russianarmyitsca00greeuoft, okundu 30.12.2026), s. 362-364","ic_not":"Silistre ve Pazarcık’ın günü kaynakta yok · Mükerrer tarandı (±60 gün, yer) · Koşu 1228’e yetişmedi; 1228’den sonraki ilk tam koşuda görünür · GEZI-OSMANLI6-3012","duygu":["😔"]},
{"taraflar":["osmanli","misir-kavalali","ingiltere"],"kimlik":"m-958005","toprak":true,"onem":3,"dunya":1,"bolge_onem":3,"puan_s":"v2","tur":"isgal","kapsam":"ic","t":"1911-11-01","kesinlik":"ay","k":"isgal","etiket":["savas","toprak-kayip","konu-askeri"],"b":"Mısır hükûmeti Sellûm’u işgal etti","gun":"Kasım 1911","yer":"Sellûm","yer_id":"Sellûm","odak_yer":["Sellûm"],"kisiler":"","d":"Trablusgarp Savaşı sürerken Mısır hükûmeti Kasım 1911’de Sellûm’a kuvvet yerleştirdi. İngiltere 21 Aralık’ta, Mısır sınırının Sellûm’un batısında olduğunun 1904’te Osmanlı ve İtalyan hükûmetlerine bildirildiğini açıkladı. Osmanlılar ise sınırı çok daha doğuda sayıyordu.","kaynak":"Peace Handbooks XX, no. 127, «Italian Libya» (HMSO, 1920; archive.org peace-handb-v20-spanish-italian, okundu 30.12.2026), s. 1-2","ic_not":"İşgal eden Mısır hükûmetidir; haritadaki tarama Mısır’daki İngiliz işgalini gösterir · Kaynak yalnız ayı verir · Mükerrer tarandı (±60 gün, yer) · Koşu 1228’e yetişmedi; 1228’den sonraki ilk tam koşuda görünür · GEZI-OSMANLI6-3012","duygu":["😔"]},
{"taraflar":["osmanli","yunanistan"],"kimlik":"m-958006","toprak":true,"onem":3,"dunya":1,"bolge_onem":3,"puan_s":"v2","tur":"isgal","kapsam":"ic","t":"1912-11-17","k":"kayip","etiket":["savas","toprak-degisimi","konu-askeri"],"b":"Yunanistan Nikarya’yı aldı","gun":"17 Kasım 1912","yer":"Nikarya (İkarya), Fornoz","yer_id":"Nikarya (İkarya)","odak_yer":["Nikarya (İkarya)","Fornoz (Fourni)"],"kisiler":"","d":"Balkan Savaşı başlayınca Yunan donanması Ege adalarını birer birer ele geçirdi. Temmuzdan beri kendi «serbest devleti»ni yaşatan Nikarya Yunanistan’a katıldığını duyurmuştu; ada 17 Kasım 1912’de Yunan idaresine girdi. Osmanlı Devleti adadan hukuken Lozan Antlaşması’yla vazgeçti.","kaynak":"Ş. Turan, «Rodos ve 12 Ada’nın Türk Hâkimiyetinden Çıkışı», Belleten 29/113 (1965), https://belleten.gov.tr/tam-metin/3215/tur (okundu 30.12.2026): Yunanistan «Nikarya (17 Kasım 1912)… adalarını ele geçirdi» · H. Özlü, «Arşiv Belgeleri Işığında Balkan Savaşları’nda Ege Adaları’nın İşgali Süreci», ÇTTAD XII/25 (2012), s. 21, Balkan Harbi Kronolojisi s. 68’den: 17 Kasım 1912 · W. Miller (1923), s. 503","ic_not":"17 Kasım Gregoryen = 4 Kasım Jülyen · Fornoz’un kendi günü okunmadı · Mükerrer tarandı (±60 gün, yer) · Koşu 1228’e yetişmedi; 1228’den sonraki ilk tam koşuda görünür · GEZI-OSMANLI6-3012","duygu":["😔"]},
{"taraflar":["osmanli","romanya"],"kimlik":"m-971002","toprak":true,"onem":2,"dunya":1,"bolge_onem":3,"puan_s":"v2","tur":"isgal","kapsam":"ic","t":"1877-11-21","kesinlik":"gun","k":"isgal","etiket":["savas","toprak-kayip","konu-askeri"],"b":"Rahova'nın Romen ordusunca alınması","gun":"21 Kasım 1877","yer":"Rahova (Oryahovo)","yer_id":"Rahova (Oryahovo)","odak_yer":["Rahova (Oryahovo)"],"kisiler":"Albay Slăniceanu, General Meyendorf","d":"Plevne kuşatması sürerken Albay Slăniceanu'nun Romen birlikleri, yanlarında Rus süvarisiyle, 19 Kasım'da Tuna kıyısındaki Rahova'ya saldırdı. Arkasının kesileceğini gören Osmanlı garnizonu 20 Kasım'ı 21 Kasım'a bağlayan gece kaleyi boşaltıp Lom yönüne çekildi ve şehir bir Romen albayının komutasına verildi. Böylece Vidin ile Plevne arasındaki Tuna yolu kapandı.","kaynak":"T. C. Văcărescu, Luptele românilor în resbelul din 1877-1878 (Bükreş, 1887; BCU Bükreş, okundu 30.12.2026), IX. kitap ve s. 479 · F. Maurice, The Russo-Turkish War 1877 (1905) · Revista de Istorie Militară 1-2/2023","ic_not":"Jülyen 9 Kasım = Gregoryen 21 Kasım. Greene (1879, s. 298) 19 Kasım der; o gün hücumun ilk günüdür (Ç-RAHOVA-1877). Mükerrer tarandı (Rahova adı, hiçbir maddede yok) · Koşu 1228'e yetişmedi; 1228'den sonraki ilk tam koşuda görünür. · duzelt-osmanli14-3112","duygu":["😔"]},
{"taraflar":["osmanli","romanya"],"kimlik":"m-958007","toprak":true,"onem":3,"dunya":1,"bolge_onem":3,"puan_s":"v2","tur":"isgal","kapsam":"ic","t":"1878-02-24","k":"isgal","etiket":["savas","toprak-degisimi","konu-askeri"],"b":"Vidin’in Romen ordusuna teslimi","gun":"24 Şubat 1878","yer":"Vidin","yer_id":"Vidin","odak_yer":["Vidin"],"kisiler":"İzzet Paşa, General Manu, Albay Fălcoianu","d":"Plevne düştükten sonra Romen kolordusu Vidin’i kuşattı ve kalabalık bir topçuyla dövdü. 31 Ocak 1878 mütarekesi Tuna kalelerinin boşaltılmasını öngörüyordu; İzzet Paşa 23 Şubat’ta teslim sözleşmesini imzaladı, ertesi gün Osmanlı garnizonu karşılıklı selam töreniyle çıktı ve Romenler kaleye girdi. Nisan başında onların yerini Ruslar aldı.","kaynak":"T. C. Văcărescu, Luptele românilor în resbelul din 1877-1878 (Bükreş, 1887; BCU Bükreş, okundu 30.12.2026), s. 554-557: Vidin sözleşmesi (11/23 Şubat 1878), md. III: Romen birlikleri «mâine, 12/24» şehre girecek · A. Madgearu, «The Liberation of Vidin by the Romanian Army» (2023), CEEOL 1158445 (yalnız özeti okundu)","ic_not":"Mükerrer tarandı (±60 gün, yer) · Koşu 1228’e yetişmedi; 1228’den sonraki ilk tam koşuda görünür · GEZI-OSMANLI6-3012","duygu":["😔"]},
{"taraflar":["romanya","rusya","osmanli"],"kimlik":"m-958008","toprak":true,"onem":3,"dunya":1,"bolge_onem":3,"puan_s":"v2","tur":"isgal","kapsam":"ic","t":"1878-04-01","kesinlik":"ay","k":"isgal","etiket":["savas","toprak-degisimi","konu-askeri"],"b":"Vidin’de Romenlerin yerini Ruslar aldı","gun":"Nisan 1878 başı","yer":"Vidin","yer_id":"Vidin","odak_yer":["Vidin"],"kisiler":"","d":"Romen birlikleri Vidin ve Belgradcık’tan bölüm bölüm çekildi; Nisan 1878’in ilk günlerinde çekilme bitti ve kaleyi Rus birlikleri devraldı. Şehir Berlin Antlaşması’yla Bulgaristan Prensliği’ne bağlandı.","kaynak":"A. Madgearu, «The Liberation of Vidin by the Romanian Army» (2023), CEEOL 1158445 (yalnız özeti okundu)","ic_not":"Ay düzeyi · Mükerrer tarandı (±60 gün, yer) · Koşu 1228’e yetişmedi; 1228’den sonraki ilk tam koşuda görünür · GEZI-OSMANLI6-3012","duygu":["😔"]},
{"taraflar":["osmanli","rusya"],"kimlik":"m-958009","toprak":true,"onem":3,"dunya":1,"bolge_onem":3,"puan_s":"v2","tur":"isgal","kapsam":"ic","t":"1878-01-16","k":"isgal","etiket":["savas","toprak-degisimi","konu-askeri"],"b":"İslimye ve Yanbolu’nun Rus işgali","gun":"16 Ocak 1878","yer":"İslimye, Yanbolu","yer_id":"İslimye (Sliven)","odak_yer":["İslimye (Sliven)","Yanbolu (Yambol)"],"kisiler":"General Dellingshausen, General Radetzki","d":"Şıpka’daki Osmanlı ordusunun teslim olmasından sonra Rus sol kolu Balkanların güneyine yayıldı. Bir dragon bölüğü 16 Ocak 1878’de İslimye’ye girdi ve orada büyük miktarda malzeme buldu; Kazaklar 17 Ocak’ta Yanbolu’ya ulaştı. Edirne yolu böylece doğudan da açıldı.","kaynak":"G. Cardinal von Widdern, Die russischen Kavallerie-Divisionen… 1877-78, III (Berlin, 1878; archive.org 11374466bsb, okundu 30.12.2026), s. 409","ic_not":"Mükerrer tarandı (±60 gün, yer) · Koşu 1228’e yetişmedi; 1228’den sonraki ilk tam koşuda görünür · GEZI-OSMANLI6-3012","duygu":["😔"]},
{"taraflar":["osmanli","rusya"],"kimlik":"m-958010","toprak":true,"onem":3,"dunya":1,"bolge_onem":3,"puan_s":"v2","tur":"isgal","kapsam":"ic","t":"1878-02-01","k":"isgal","etiket":["savas","toprak-degisimi","konu-askeri"],"b":"Burgaz’ın Rus işgali","gun":"Şubat 1878","yer":"Burgaz, Aydos","yer_id":"Burgaz (Burgas)","odak_yer":["Burgaz (Burgas)","Aydos (Aytos)"],"kisiler":"General Dellingshausen","d":"31 Ocak 1878 mütarekesi Karadeniz kıyısındaki Burgaz’ın Ruslarca işgaline izin veriyordu. Ardından General Dellingshausen’in kolordusu Karinabad, Aydos ve Burgaz’ı tuttu. Liman, 1879 yazında Rus ordusunun Balkanlardan çekilirken kullandığı başlıca çıkış kapısı oldu.","kaynak":"F. V. Greene, Report on the Russian Army… (1879), s. 363-364: 31 Ocak 1878 mütarekesi Burgaz’ın Ruslarca işgaline izin verdi · G. Cardinal von Widdern, Die russischen Kavallerie-Divisionen… 1877-78, III (Berlin, 1878; archive.org 11374466bsb, okundu 30.12.2026), s. 426: XI. Kolordu Karinabad, Aydos ve Burgaz’ı işgal altında tuttu (gün yok) · O. R. Ayrapetov, «Evakuacija ruskih trupa sa Balkana 1878-1879», Vojnoistorijski glasnik 1/2025, s. 32-34 (yalnız 1879 çekilmesi için)","ic_not":"Başlangıç ay düzeyi (BEYANLI YAKLAŞIKLIK): kaynaklar mütareke sonrası işgali yazar, günü vermez. Albay Lermontov’un raporunun neşri okunmadı (borçta) · Mükerrer tarandı (±60 gün, yer) · Koşu 1228’e yetişmedi; 1228’den sonraki ilk tam koşuda görünür · GEZI-OSMANLI6-3012","duygu":["😔"],"kesinlik":"ay"},
{"taraflar":["osmanli","rusya"],"kimlik":"m-958011","toprak":true,"onem":3,"dunya":1,"bolge_onem":3,"puan_s":"v2","tur":"siyaset","kapsam":"ic","t":"1879-07-28","k":"siyaset","etiket":["savas","toprak-degisimi","konu-askeri"],"b":"Rus ordusu Şarkî Rumeli’den çekildi","gun":"28 Temmuz 1879","yer":"Şarkî Rumeli","yer_id":"Filibe","odak_yer":["Filibe","Tatarpazarcığı","İslimye (Sliven)","Yanbolu (Yambol)","Burgaz (Burgas)","Aydos (Aytos)","Eski Zağra (Stara Zagora)","Elhova (Elhovo)","Hasköy (Haskovo)","Klokotnitsa"],"kisiler":"General Stolipin","d":"Berlin Antlaşması Rus askerinin Bulgaristan ve Şarkî Rumeli’de en çok dokuz ay kalmasına izin veriyordu. Çekilme 13 Haziran 1879’da başladı; birlikler trenle Yanbolu’ya, oradan yürüyerek Burgaz’a indi ve gemilere bindi. Temmuzun son günlerinde vilâyette Rus askeri kalmadı ve idare yeni vilâyet yönetimine geçti.","kaynak":"Salisbury’nin Lordlar Kamarası’ndaki cevabı, 8 Ağustos 1879 (Hansard, HL, c. 249, sütun 494-496; okundu 30.12.2026) · O. R. Ayrapetov, «Evakuacija ruskih trupa sa Balkana 1878-1879», Vojnoistorijski glasnik 1/2025, s. 32-34 (okundu)","ic_not":"Hansard «27th or 28th of July» der; sonuncusu alındı · Mükerrer tarandı (±60 gün, yer) · Koşu 1228’e yetişmedi; 1228’den sonraki ilk tam koşuda görünür · GEZI-OSMANLI6-3012","duygu":["🎉"]},
{"taraflar":["osmanli","rusya","bulgaristan-prensligi"],"kimlik":"m-958012","toprak":true,"onem":3,"dunya":1,"bolge_onem":3,"puan_s":"v2","tur":"siyaset","kapsam":"ic","t":"1879-08-04","k":"siyaset","etiket":["savas","toprak-degisimi","konu-askeri"],"b":"Son Rus birliği Bulgaristan’dan ayrıldı","gun":"4 Ağustos 1879","yer":"Rusçuk","yer_id":"Rusçuk","odak_yer":["Rusçuk","Vidin","Sofya","Tırnova","Silistre","Niğbolu","Plevne","Hacıoğlupazarcığı (Dobrich)","Lofça (Loveč)","Ziştovi (Svishtov)","Gabrovo","İhtiman","Köstendil","Tutrakan","Küçük Kaynarca","Preslav"],"kisiler":"Knez Dondukov-Korsakov","d":"Rus birlikleri 1879 yazında Bulgaristan Prensliği’nden Tuna yoluyla çekildi. Son birlik Ağustos başında Rusçuk’tan ayrıldı; 1877’de başlayan Rus askerî işgali böylece bitti. Prenslik Osmanlı Devleti’ne bağlı kaldı ama Rus subayları yeni Bulgar ordusunu yönetmeyi sürdürdü.","kaynak":"Salisbury’nin Lordlar Kamarası’ndaki cevabı, 8 Ağustos 1879 (Hansard, HL, c. 249, sütun 494-496; okundu 30.12.2026) · TEK KAYNAK: Hansard, tashihli okuma («14th» → 4 Ağustos) · C. Jireček, Das Fürstenthum Bulgarien (1891): ordu 1879-1885 Rus subaylarının yönetimindeydi","ic_not":"Gün tek kaynaklıdır · Hansard «14th of August» basmıştır; oturum 8 Ağustos’ta olduğu için 4 Ağustos okundu · Mükerrer tarandı (±60 gün, yer) · Koşu 1228’e yetişmedi; 1228’den sonraki ilk tam koşuda görünür · GEZI-OSMANLI6-3012","duygu":["😔"]},
{"taraflar":["osmanli"],"kimlik":"m-944015","toprak":true,"onem":2,"dunya":1,"bolge_onem":2,"puan_s":"v2","kapsam":"ic","t":"1877-07-17","k":"kayip","etiket":["toprak-kayip","savas","konu-askeri"],"b":"Ruslar Lofça’ya ilk kez girdi","gun":"17 Temmuz 1877","yer":"Lofça (Loveč)","yer_id":"Lofça (Loveč)","kisiler":"Rifat Paşa","d":"Tuna’yı geçen Rus ordusunun öncüleri 17 Temmuz 1877’de Lofça’ya girdi. Osmanlı kuvvetleri 26 Temmuz’da şehri geri aldı; Ruslar Lofça’yı ancak eylül başında kesin olarak ele geçirebildi. Harita bu dokuz günü işgal taramasıyla gösterir.","ic_not_gun":"Geri alış Maurice’te 26 Temmuz, Greene’de «yaklaşık 25» · 31.12.2026 (sayfaları denetçi okudu)","kaynak":"F. V. Greene, Report on the Russian Army and its Campaigns in Turkey (1879), s. 228 (V. bölüm) · F. Maurice, The Russo-Turkish War 1877 (1905), s. 118-119","duygu":["😔"],"kesinlik":"gun"},
{"taraflar":["bulgaristan-kralligi","osmanli"],"kimlik":"m-961001","toprak":true,"onem":3,"dunya":1,"bolge_onem":3,"puan_s":"v2","tur":"isgal","kapsam":"ic","t":"1912-10-18","kesinlik":"ay","k":"isgal","etiket":["savas","toprak-degisimi","konu-askeri"],"b":"Bulgar ordusu sınırı aştı: Mustafapaşa’nın işgali","gun":"18 Ekim 1912","yer":"Mustafapaşa, Çirmen, Malak Dervent (Lalkovo), Umur Fakih (Fakia)","yer_id":"Mustafapaşa (Svilengrad)","odak_yer":["Mustafapaşa (Svilengrad)","Edirne"],"kisiler":"","d":"Balkan Savaşı başlayınca Bulgar ordusu Meriç vadisinden Osmanlı topraklarına girdi ve sınır kasabası Mustafapaşa’yı hemen işgal etti. Kasaba, Edirne’ye giden yolun ve demiryolunun ilk durağıydı.","kaynak":"W. Miller, The Ottoman Empire and Its Successors (1923), s. 502-503 · N. Koltuk, «Tekirdağ’ın Bulgar İşgalinden Kurtuluşu ve Osmanlı İdaresinin Yeniden Tesisi», Humanitas 12/24 (2024), https://dergipark.org.tr/en/download/article-file/3884916 (okundu 30.12.2026), s. 264","ic_not":"18 Ekim sınırın geçildiği gündür; kasabanın kendi günü okunmadı · Mükerrer tarandı (±60 gün, yer) · Koşu 1228’e yetişmedi; 1228’den sonraki ilk tam koşuda görünür · GEZI-OSMANLI8-3112","duygu":["😔"]},
{"taraflar":["bulgaristan-kralligi","osmanli"],"kimlik":"m-961002","toprak":true,"onem":3,"dunya":1,"bolge_onem":3,"puan_s":"v2","tur":"savas","kapsam":"ic","t":"1912-10-29","k":"isgal","etiket":["savas","toprak-degisimi","konu-askeri"],"b":"Lüleburgaz Bulgarların eline geçti","gun":"29 Ekim 1912","yer":"Lüleburgaz, Babaeski, Dereköy (Kırklareli), Kofçaz, Malko Tırnova","yer_id":"Lüleburgaz","odak_yer":["Lüleburgaz","Babaeski"],"kisiler":"Abuk Paşa","d":"Babaeski’yi 25 Ekim’de alan Bulgarlar, 29 Ekim’de Lüleburgaz’a saldırdı. Kasabayı savunan artçı saatlerce direndikten sonra çekildi ve Bulgarlar kasabaya girdi. Muharebe 2 Kasım’a kadar sürdü; yenilen Osmanlı ordusu Çatalca’ya çekildi.","kaynak":"E. Ashmead-Bartlett, With the Turks in Thrace (1913; archive.org withturksinthrac00ashmuoft, okundu 30.12.2026), s. 143-144 · S. Öztaş - Ş. Koçan, «II. Balkan Savaşı’nda Doğu Trakya’nın Bulgar İşgalinden Kurtarılması», Humanitas 11 (INCSOS VIII, 2023), https://dergipark.org.tr/en/download/article-file/3042960 (okundu 30.12.2026), s. 275","ic_not":"Mükerrer tarandı (±60 gün, yer) · Koşu 1228’e yetişmedi; 1228’den sonraki ilk tam koşuda görünür · GEZI-OSMANLI8-3112","duygu":["😔"]},
{"taraflar":["bulgaristan-kralligi","osmanli"],"kimlik":"m-961003","toprak":true,"onem":3,"dunya":1,"bolge_onem":3,"puan_s":"v2","tur":"isgal","kapsam":"ic","t":"1912-11-07","k":"isgal","etiket":["savas","toprak-degisimi","konu-askeri"],"b":"Çorlu’nun Bulgar işgali","gun":"7 Kasım 1912","yer":"Çorlu, Silivri, Vize, Demirköy, İğneada, Rezve (Rezovo), Ahtapolu (Ahtopol)","yer_id":"Çorlu","odak_yer":["Çorlu","Silivri","Çatalca"],"kisiler":"","d":"Osmanlı artçısı Bulgar süvarisi yaklaşınca Çorlu’dan çekildi ve kasaba 7 Kasım’da işgal edildi. Bulgarlar 11 Kasım’da Silivri’ye de girdi. Osmanlı ordusu İstanbul’un önündeki son savunma hattı olan Çatalca’da durdu.","kaynak":"S. Öztaş - Ş. Koçan, «II. Balkan Savaşı’nda Doğu Trakya’nın Bulgar İşgalinden Kurtarılması», Humanitas 11 (INCSOS VIII, 2023), https://dergipark.org.tr/en/download/article-file/3042960 (okundu 30.12.2026), s. 275 · E. Ashmead-Bartlett, With the Turks in Thrace (1913; archive.org withturksinthrac00ashmuoft, okundu 30.12.2026), s. 233","ic_not":"Mükerrer tarandı (±60 gün, yer) · Koşu 1228’e yetişmedi; 1228’den sonraki ilk tam koşuda görünür · GEZI-OSMANLI8-3112","duygu":["😔"]},
{"taraflar":["bulgaristan-kralligi","osmanli"],"kimlik":"m-961004","toprak":true,"onem":3,"dunya":1,"bolge_onem":3,"puan_s":"v2","tur":"isgal","kapsam":"ic","t":"1912-11-13","k":"isgal","etiket":["savas","toprak-degisimi","konu-askeri"],"b":"Tekirdağ’ın Bulgar işgali","gun":"13 Kasım 1912","yer":"Tekirdağ, Malkara, Keşan, Şarköy, Saroz kuzey kıyısı, Uzunköprü, İpsala, Enez, Meriç (İpsala kuzeyi), Karpuzlu (Yenikarpuzlu), Havsa, Lalapaşa, Uluköy (Akçadam), Küfkaynapınarı (Azatlı), Stérna, Orestiada (Kumçiftliği)","yer_id":"Tekirdağ","odak_yer":["Tekirdağ","Malkara","Keşan"],"kisiler":"","d":"Bulgar birlikleri Marmara kıyısındaki Tekirdağ’a girdi. Aynı günlerde Malkara, Keşan ve Şarköy de işgal altındaydı. Doğu Trakya’da Osmanlı elinde yalnız kuşatılmış Edirne, Çatalca hattı ve Gelibolu yarımadası kaldı. Edirne 9 Kasım’da tam kuşatılmıştı; çevresindeki Havsa, Lalapaşa, Uluköy, Küfkaynapınarı, Stérna ve Kumçiftliği de Bulgarların elindeydi.","kaynak":"E. Ashmead-Bartlett, With the Turks in Thrace (1913; archive.org withturksinthrac00ashmuoft, okundu 30.12.2026), s. 240 · N. Koltuk, «Tekirdağ’ın Bulgar İşgalinden Kurtuluşu ve Osmanlı İdaresinin Yeniden Tesisi», Humanitas 12/24 (2024), https://dergipark.org.tr/en/download/article-file/3884916 (okundu 30.12.2026), s. 265-266","ic_not":"Tekirdağ’ın günü tek kaynaktır; Koltuk 10 Kasım’a kadar der. Öteki yerler ay düzeyidir · Mükerrer tarandı (±60 gün, yer) · Koşu 1228’e yetişmedi; 1228’den sonraki ilk tam koşuda görünür · GEZI-OSMANLI8-3112","duygu":["😔"]},
{"taraflar":["bulgaristan-kralligi","osmanli"],"kimlik":"m-961005","toprak":true,"onem":3,"dunya":1,"bolge_onem":3,"puan_s":"v2","tur":"isgal","kapsam":"ic","t":"1912-10-28","kesinlik":"ay","k":"isgal","etiket":["savas","toprak-degisimi","konu-askeri"],"b":"Nevrokop’un Bulgar işgali","gun":"Ekim 1912 sonu","yer":"Nevrokop","yer_id":"Nevrokop (Gotse Delçev)","odak_yer":["Nevrokop (Gotse Delçev)","Drama"],"kisiler":"","d":"Rodoplardan inen Bulgar 9. Filibe Alayı, Drama’dan gönderilen Osmanlı birliğini Nevrokop yolundaki Kostadin tepesinde yendi. Nevrokop Ekim sonunda Bulgarların eline geçti; Drama ovasına giden yol açıldı.","kaynak":"Plovdiv Üniversitesi, «Настъплението на девети пловдивски полк…» (2021; okundu 30.12.2026)","ic_not":"Gün çarpışmanındır (15 Ekim Jülyen, 28 Ekim Gregoryen); kasabanın kendi günü okunmadı · Mükerrer tarandı (±60 gün, yer) · Koşu 1228’e yetişmedi; 1228’den sonraki ilk tam koşuda görünür · GEZI-OSMANLI8-3112","duygu":["😔"]},
{"taraflar":["bulgaristan-kralligi","osmanli"],"kimlik":"m-961006","toprak":true,"onem":3,"dunya":1,"bolge_onem":3,"puan_s":"v2","tur":"isgal","kapsam":"ic","t":"1912-11-06","k":"isgal","etiket":["savas","toprak-degisimi","konu-askeri"],"b":"Serez ve Drama’nın Bulgar işgali","gun":"5-6 Kasım 1912","yer":"Serez, Drama, Kavala, Praviște (Eleftheroupoli)","yer_id":"Serez","odak_yer":["Serez","Drama","Kavala"],"kisiler":"Zankov","d":"Bulgarlar 5 Kasım’da Drama’yı aldı. Ertesi gün Serez halkı bir heyet gönderip şehri teslim etti; birkaç gün sonra giren askerler evleri yağmaladı. Kavala ve Pravişte de aynı ay işgal edildi. Yunan ordusu bu sırada Selanik’e yürüyordu.","kaynak":"Report of the International Commission… Balkan Wars (Carnegie, 1914; archive.org reportofinternat00inteuoft, okundu 30.12.2026), Ek s. 279-280 ve 288","ic_not":"Kavala ve Pravişte ay düzeyidir · Mükerrer tarandı (±60 gün, yer) · Koşu 1228’e yetişmedi; 1228’den sonraki ilk tam koşuda görünür · GEZI-OSMANLI8-3112","duygu":["😔"]},
{"taraflar":["bulgaristan-kralligi","osmanli"],"kimlik":"m-961007","toprak":true,"onem":3,"dunya":1,"bolge_onem":3,"puan_s":"v2","tur":"isgal","kapsam":"ic","t":"1912-11-05","kesinlik":"ay","k":"isgal","etiket":["savas","toprak-degisimi","konu-askeri"],"b":"Petriç ve Doyran’da Bulgar idaresi","gun":"Kasım 1912 başı","yer":"Petriç, Doyran, Gevgili (Gevgelija)","yer_id":"Doyran","odak_yer":["Doyran","Petriç","Ustrumca (Strumica)"],"kisiler":"General Georgi Todorov","d":"Selanik’e yürüyen Bulgar 7. Rila Tümeni’nin tugayları Petriç’ten, Ustrumca’dan ve Doyran’dan geçti. Bulgar komutanlığı bu kazalara kendi müdürlerini atadı; Vardar boyundaki Gevgili ise Sırpların elinde kaldı.","kaynak":"V. Gjorgjiev, Strumica ve çevresinde geçici Bulgar idaresi üzerine bildiri, «Струмица и Струмичко во времето на Балканските војни» (2013), https://repository.ukim.mk/bitstream/20.500.12188/1512/1/vgjorgjiev2013.pdf (okundu 30.12.2026), s. 67-68 ve 76","ic_not":"Ay düzeyi · Mükerrer tarandı (±60 gün, yer) · Koşu 1228’e yetişmedi; 1228’den sonraki ilk tam koşuda görünür · GEZI-OSMANLI8-3112","duygu":["😔"]},
{"taraflar":["bulgaristan-kralligi","osmanli"],"kimlik":"m-961008","toprak":true,"onem":3,"dunya":1,"bolge_onem":3,"puan_s":"v2","tur":"isgal","kapsam":"ic","t":"1912-11-19","k":"isgal","etiket":["savas","toprak-degisimi","konu-askeri"],"b":"Dedeağaç’ın Bulgar işgali","gun":"19 Kasım 1912","yer":"Dedeağaç, Ferecik, Sofulu, Dimetoka, İskeçe, Ferecik (Feres), Sofulu (Soufli), Távri","yer_id":"Dedeağaç (Alexandroupoli)","odak_yer":["Dedeağaç (Alexandroupoli)","Dimetoka","İskeçe"],"kisiler":"Yaver Paşa","d":"Makedonya gönüllü lejyonu, geri çekilen Yaver Paşa birliklerini izleyerek akşam karanlığında Dedeağaç’a girdi. Subaylar ayrılınca şehirde yağma ve ölümler oldu; Bulgar ordusu altı gün sonra döndü. Yaver Paşa’nın kolordusu 28 Kasım’da teslim oldu.","kaynak":"Report of the International Commission… Balkan Wars (Carnegie, 1914; archive.org reportofinternat00inteuoft, okundu 30.12.2026), Ek s. 280-281: gönüllü lejyonundan Teğmen Fisher ve Dedeağaç’ın Bulgar belediye başkanı Monçev · S. Öztaş - Ş. Koçan, «II. Balkan Savaşı’nda Doğu Trakya’nın Bulgar İşgalinden Kurtarılması», Humanitas 11 (INCSOS VIII, 2023), https://dergipark.org.tr/en/download/article-file/3042960 (okundu 30.12.2026), s. 275","ic_not":"İskeçe, Ferecik, Sofulu ve Dimetoka’nın kendi günleri okunmadı (en geç günlerle yazıldı) · Mükerrer tarandı (±60 gün, yer) · Koşu 1228’e yetişmedi; 1228’den sonraki ilk tam koşuda görünür · GEZI-OSMANLI8-3112","duygu":["😔"]},
{"taraflar":["karadag","osmanli"],"kimlik":"m-961009","toprak":true,"onem":3,"dunya":1,"bolge_onem":3,"puan_s":"v2","tur":"isgal","kapsam":"ic","t":"1912-10-30","kesinlik":"ay","k":"isgal","etiket":["savas","toprak-degisimi","konu-askeri"],"b":"Karadağ ordusu İpek ve Taşlıca’da","gun":"Ekim-Kasım 1912","yer":"Peç (İpek), Pljevlja (Taşlıca)","yer_id":"Peç (Pejë)","odak_yer":["Peç (Pejë)","Pljevlja (Taşlıca)"],"kisiler":"General Yanko Vukotiç","d":"Karadağ’ın doğu kolu Yenipazar sancağının batısını ve Kosova’nın kuzeybatısını işgal etti. Taşlıca ile İpek Karadağ’ın eline geçti; iki şehir 1913’te Karadağ’a bağlandı.","kaynak":"TDV ipek--kosova (atlasta kayıtlı) · Ž. Leković, Acta Histriae 26/2 (2018), yalnız özeti okundu · M. E. Durham, The Struggle for Scutari (1914; archive.org struggleforscuta00durhuoft, okundu 30.12.2026), s. 220 · W. Miller, The Ottoman Empire and Its Successors (1923; archive.org ottomanempireitsmill, okundu 30.12.2026), s. 503","ic_not":"30 Ekim, İpek için söylenti günüdür (Durham: «was said to have taken Ipek»); alınış günü okunmadı, Taşlıca da ay düzeyidir (BEYANLI) · Mükerrer tarandı (±60 gün, yer) · Koşu 1228’e yetişmedi; 1228’den sonraki ilk tam koşuda görünür · GEZI-OSMANLI8-3112","duygu":["😔"]},
{"taraflar":["sirbistan-kralligi","arnavutluk-bagimsiz","osmanli"],"kimlik":"m-961010","toprak":true,"onem":3,"dunya":1,"bolge_onem":3,"puan_s":"v2","tur":"isgal","kapsam":"ic","t":"1912-11-28","kesinlik":"gun","k":"isgal","etiket":["savas","toprak-degisimi","konu-askeri"],"b":"Sırplar Adriyatik’te: Draç ve Leş’in işgali","gun":"28 Kasım 1912","yer":"Draç, Leş (Alessio), İlbasan","yer_id":"Draç","odak_yer":["Draç","Leş (Alessio)","İlbasan (Elbasan)"],"kisiler":"","d":"Denize çıkış arayan Sırbistan’ın birlikleri Arnavutluk dağlarını aşıp Kasım ortasında Leş’e, ay sonunda İlbasan’a ulaştı; 28 Kasım’da Draç’a girdi. Avlonya’da ilân edilen Arnavutluk, kuzeydeki limanlarını işgal altında buldu. Avusturya-Macaristan bu ilerleyişe karşı çıktı.","kaynak":"L. Dushku, Istorija 20. veka 42/1 (2024), s. 6 ve 13 (okundu 30.12.2026): Sırplar Draç’a 28 Kasım 1912’de girdi · W. Miller, The Ottoman Empire and Its Successors (1923), s. 504 · M. E. Durham (1914), s. 231-232 · Özkan, Tarihin Peşinde 15, s. 13 (atlasta kayıtlı)","ic_not":"Gün Draç’ındır; Leş ve İlbasan ay düzeyidir, İlbasan’ın gününü veren okunmuş akademik kaynak yok · KARAR (genel koordinatör, 30.12.2026; B-GEZI-OSMANLI8-3112-17) · Mükerrer tarandı (±60 gün, yer) · Koşu 1228’e yetişmedi; 1228’den sonraki ilk tam koşuda görünür · GEZI-OSMANLI8-3112","duygu":["😔"]},
{"taraflar":["yunanistan","osmanli","arnavutluk-bagimsiz"],"kimlik":"m-961011","toprak":true,"onem":3,"dunya":1,"bolge_onem":3,"puan_s":"v2","tur":"isgal","kapsam":"ic","t":"1913-03-14","kesinlik":"ay","k":"isgal","etiket":["savas","toprak-degisimi","konu-askeri"],"b":"Yunan ordusu Güney Arnavutluk’ta: Ergiri ve Tepedelen","gun":"Mart 1913 ortası","yer":"Ergiri (Ergirikasrı), Delvine, Tepedelen, Ayasaranda (Sarandë), Butrint (Butrinto)","yer_id":"Ergiri (Ergirikasrı)","odak_yer":["Ergiri (Ergirikasrı)","Delvine","Tepedelen","Yanya"],"kisiler":"Veliaht Konstantin","d":"Yanya’nın düşmesinden sonra Yunan ordusu kuzeye, o güne kadar Osmanlı ordusunun tuttuğu bölgeye yürüdü. Bir haftadan biraz uzun sürede Delvine, Ayasaranda, Premedi ve Tepedelen’i işgal etti, 16 Mart’ta Ergiri’ye girdi. Yunanistan’ın istediği bu bölge sonradan Arnavutluk’a verildi.","kaynak":"D. J. Cassavetti, Hellas and the Balkan Wars (1914; archive.org cu31924028258824, okundu 30.12.2026), s. 155: Yanya’nın düşüşünden (6 Mart 1913) bir haftadan biraz uzun süre içinde Delvine, Ayasaranda, Ergiri, Premedi ve Tepedelen art arda işgal edildi · W. Miller, The Ottoman Empire and Its Successors (1923; archive.org ottomanempireitsmill, okundu 30.12.2026), s. 505 (Ergiri, 16 Mart)","ic_not":"14 Mart hesaplanmış gündür (6 Mart + bir haftadan biraz fazla); Ergiri’nin günü 16 Mart’tır. Hımara 1912 sonbaharında alınmıştı (m-961018) · Mükerrer tarandı (±60 gün, yer) · Koşu 1228’e yetişmedi; 1228’den sonraki ilk tam koşuda görünür · GEZI-OSMANLI8-3112","duygu":["😔"]},
{"taraflar":["sirbistan-kralligi","arnavutluk-bagimsiz"],"kimlik":"m-961012","toprak":true,"onem":3,"dunya":1,"bolge_onem":3,"puan_s":"v2","tur":"siyaset","kapsam":"ic","t":"1913-04-30","kesinlik":"ay","k":"siyaset","etiket":["savas","toprak-degisimi","konu-askeri"],"b":"Sırp ordusu Arnavutluk kıyısından çekildi","gun":"Nisan 1913","yer":"Draç, Leş (Alessio), İlbasan","yer_id":"Draç","odak_yer":["Draç","İlbasan (Elbasan)"],"kisiler":"","d":"Büyük devletler Adriyatik kıyısının Arnavutluk’ta kalmasına karar verince Sırbistan 1912 sonbaharından beri tuttuğu Draç, Leş ve İlbasan’dan çekildi. Denize çıkış umudu sona eren Sırbistan gözünü Makedonya’ya çevirdi.","kaynak":"«A Port and a Railway… 1912-1913», Istorija 20. veka 2017/2, s. 29-38 (CEEOL 562712; yalnız özeti okundu)","ic_not":"Ay düzeyi · Mükerrer tarandı (±60 gün, yer) · Koşu 1228’e yetişmedi; 1228’den sonraki ilk tam koşuda görünür · GEZI-OSMANLI8-3112","duygu":["🤝"]},
{"taraflar":["osmanli","bulgaristan-kralligi"],"kimlik":"m-961013","toprak":true,"onem":3,"dunya":1,"bolge_onem":3,"puan_s":"v2","tur":"toprak-kazanc","kapsam":"ic","t":"1913-07-14","k":"fetih","etiket":["savas","toprak-degisimi","konu-askeri"],"b":"Tekirdağ ve Çorlu geri alındı","gun":"14 Temmuz 1913","yer":"Tekirdağ, Çorlu, Şarköy, Saroz kuzey kıyısı, Malkara, Keşan, Enez, İpsala, Silivri, Karpuzlu (Yenikarpuzlu)","yer_id":"Tekirdağ","odak_yer":["Tekirdağ","Çorlu","Keşan"],"kisiler":"Kuşçubaşı Eşref Bey, Enver Bey","d":"Bulgaristan eski müttefikleriyle savaşırken Osmanlı ordusu 13 Temmuz’da Çatalca ve Bolayır’dan ileri yürüdü. Gönüllü akıncılar Tekirdağ’a denizden çıktı; aynı gün Çorlu ve Şarköy, 15-16 Temmuz’da Malkara, Keşan, Enez ve İpsala geri alındı.","kaynak":"N. Koltuk, «Tekirdağ’ın Bulgar İşgalinden Kurtuluşu ve Osmanlı İdaresinin Yeniden Tesisi», Humanitas 12/24 (2024), https://dergipark.org.tr/en/download/article-file/3884916 (okundu 30.12.2026), s. 267-268 · S. Öztaş - Ş. Koçan, «II. Balkan Savaşı’nda Doğu Trakya’nın Bulgar İşgalinden Kurtarılması», Humanitas 11 (INCSOS VIII, 2023), https://dergipark.org.tr/en/download/article-file/3042960 (okundu 30.12.2026), s. 280-288","ic_not":"Mükerrer tarandı (±60 gün, yer) · Koşu 1228’e yetişmedi; 1228’den sonraki ilk tam koşuda görünür · GEZI-OSMANLI8-3112","duygu":["🎉"]},
{"taraflar":["osmanli","bulgaristan-kralligi"],"kimlik":"m-961014","toprak":true,"onem":3,"dunya":1,"bolge_onem":3,"puan_s":"v2","tur":"toprak-kazanc","kapsam":"ic","t":"1913-07-21","k":"fetih","etiket":["savas","toprak-degisimi","konu-askeri"],"b":"Kırklareli, Lüleburgaz ve Vize geri alındı","gun":"21 Temmuz 1913","yer":"Kırklareli, Lüleburgaz, Babaeski, Havsa, Vize, Uzunköprü, Meriç (İpsala kuzeyi), Kofçaz, Demirköy, İğneada","yer_id":"Kırklareli","odak_yer":["Kırklareli","Lüleburgaz","Vize"],"kisiler":"Fahrettin (Altay) Bey, Enver Bey","d":"Hükûmet Midye-Enez hattının geçilmesine izin verince ordu 21 Temmuz’da yürüdü. Fahrettin Bey’in süvarileri Vize’den sonra Kırklareli’ye girdi; aynı gün Lüleburgaz, Babaeski ve Havsa geri alındı. Kofçaz, Demirköy ve İğneada da bu ilerleyişle Osmanlı’ya döndü. Uzunköprü bir gün önce kurtarılmıştı. Sıra Edirne’deydi.","kaynak":"S. Öztaş - Ş. Koçan, «II. Balkan Savaşı’nda Doğu Trakya’nın Bulgar İşgalinden Kurtarılması», Humanitas 11 (INCSOS VIII, 2023), https://dergipark.org.tr/en/download/article-file/3042960 (okundu 30.12.2026), s. 288-291","ic_not":"Kofçaz, Demirköy ve İğneada’nın kendi günü okunmadı, Kırklareli ile birlikte yazıldı (BEYANLI) · Mükerrer tarandı (±60 gün, yer) · Koşu 1228’e yetişmedi; 1228’den sonraki ilk tam koşuda görünür · GEZI-OSMANLI8-3112","duygu":["🎉"]},
{"taraflar":["yunanistan","arnavutluk-bagimsiz"],"kimlik":"m-961015","toprak":true,"onem":3,"dunya":1,"bolge_onem":3,"puan_s":"v2","tur":"siyaset","kapsam":"ic","t":"1914-03-31","kesinlik":"ay","k":"siyaset","etiket":["siyaset","toprak-degisimi"],"b":"Yunan ordusu Güney Arnavutluk’tan çekiliyor; Rumlar özerklik ilân etti","gun":"Mart 1914","yer":"Ergiri (Ergirikasrı), Delvine, Tepedelen, Ayasaranda (Sarandë), Butrint (Butrinto), Hımara (Himarë)","yer_id":"Ergiri (Ergirikasrı)","odak_yer":["Ergiri (Ergirikasrı)","Görice (Korçë)","Tepedelen"],"kisiler":"Yorgo Zografos, Albay Spiromilios","d":"Büyük devletler bölgeyi Arnavutluk’a verince Yunanistan ordusunu çekmeyi üstlendi. Yerli Rumlar buna karşı çıktı: Kuzey Epir’in özerk olduğunu ilân edip Zografos’u başkan seçtiler ve Mart başında kendi bayraklarını çektiler. Yönetim merkezini önce Ergiri’de kurdular.","kaynak":"W. Miller, The Ottoman Empire and Its Successors (1923), s. 519 · çekilme takvimi: Görice kaydındaki kaynak (Ago - Venxha 2025; bu oturumda yeniden okunmadı)","ic_not":"Çekilme ay düzeyidir; Miller tahliyenin 28 Nisan 1914’te bittiğini söyler (Görice kaydındaki aktarım). Özerk yönetimin künyesi ve rengi yok, harita Arnavutluk gösterir (borçta) · Mükerrer tarandı (±60 gün, yer) · Koşu 1228’e yetişmedi; 1228’den sonraki ilk tam koşuda görünür · GEZI-OSMANLI8-3112","duygu":["✊"]},
{"taraflar":["osmanli","bulgaristan-kralligi"],"kimlik":"m-961016","toprak":true,"onem":3,"dunya":1,"bolge_onem":3,"puan_s":"v2","tur":"isgal","kapsam":"ic","t":"1913-07-22","kesinlik":"ay","k":"isgal","etiket":["savas","toprak-degisimi","konu-askeri"],"b":"Osmanlı birlikleri Mustafapaşa’ya girdi","gun":"Temmuz 1913","yer":"Mustafapaşa (Svilengrad)","yer_id":"Mustafapaşa (Svilengrad)","odak_yer":["Mustafapaşa (Svilengrad)","Edirne"],"kisiler":"Kuşçubaşı Eşref Bey","d":"Edirne geri alındıktan sonra Eşref Bey’in gönüllü akıncıları ileri yürüdü. Londra Antlaşması’yla Bulgaristan’a bırakılan Mustafapaşa’ya girdi ve buraya idareciler atadı. Carnegie komisyonuna ulaşan bir rapor, Osmanlı dönüşü sırasında on sekiz Bulgar erkeğin öldürüldüğünü yazar. Kasaba Eylül’deki İstanbul Antlaşması’yla Bulgaristan’a geri verildi.","kaynak":"Report of the International Commission… Balkan Wars (Carnegie, 1914; archive.org reportofinternat00inteuoft, okundu 30.12.2026), s. 134 · S. Öztaş - Ş. Koçan, Humanitas 11 (2023), https://dergipark.org.tr/en/download/article-file/3042960 (okundu 30.12.2026), s. 294","ic_not":"Ay düzeyi: giriş günü okunmadı. Edirne’nin geri alınışı (21-22 Temmuz 1913) ile ayın sonu arasındadır; 22 Temmuz yazıldı (BEYANLI YAKLAŞIKLIK). Carnegie’deki 13/26 Temmuz olayı köy ölçeğindedir, girişi tarihlemez · Mükerrer tarandı (±60 gün, yer) · Koşu 1228’e yetişmedi; 1228’den sonraki ilk tam koşuda görünür · GEZI-OSMANLI8-3112","duygu":["😔"]},
{"taraflar":["yunanistan","osmanli"],"kimlik":"m-961017","toprak":true,"onem":3,"dunya":1,"bolge_onem":3,"puan_s":"v2","tur":"isgal","kapsam":"ic","t":"1912-10-31","k":"isgal","etiket":["savas","toprak-degisimi","konu-askeri"],"b":"Yunan donanması İmroz’u işgal etti","gun":"31 Ekim 1912","yer":"İmroz, Bozcaada","yer_id":"İmroz","odak_yer":["İmroz","Bozcaada","Limni"],"kisiler":"","d":"Yunan donanması Çanakkale Boğazı’nın önündeki adaları birer birer aldı. Averof’un da bulunduğu üç gemi 31 Ekim’de İmroz’a asker çıkardı. Bozcaada da aynı günlerde Yunanların eline geçti ve muhrip üssü oldu. İki ada Lozan’dan sonra, 1923’te geri alındı.","kaynak":"D. J. Cassavetti, Hellas and the Balkan Wars (1914; archive.org cu31924028258824, okundu 30.12.2026), s. 40 · H. Özlü, ÇTTAD XII/25 (2012), https://dergipark.org.tr/tr/download/article-file/235830 (okundu 30.12.2026), s. 13 ve 21","ic_not":"İmroz’un günü iki bağımsız kaynaktadır; Bozcaada’nın günü okunmadı, ay düzeyidir (BEYANLI) · Mükerrer tarandı (±60 gün, yer) · Koşu 1228’e yetişmedi; 1228’den sonraki ilk tam koşuda görünür · GEZI-OSMANLI8-3112","duygu":["😔"]},
{"taraflar":["yunanistan","osmanli"],"kimlik":"m-961018","toprak":true,"onem":3,"dunya":1,"bolge_onem":3,"puan_s":"v2","tur":"isgal","kapsam":"ic","t":"1912-11-01","kesinlik":"ay","k":"isgal","etiket":["savas","toprak-degisimi","konu-askeri"],"b":"Hımara Yunanistan’a katıldığını ilân etti","gun":"1912 sonbaharı","yer":"Hımara (Himarë)","yer_id":"Hımara (Himarë)","odak_yer":["Hımara (Himarë)","Avlonya"],"kisiler":"Binbaşı Spiromilios","d":"Savaş başladıktan az sonra Hımara’nın Rum köyleri, buralı jandarma subayı Spiromilios’un önderliğinde Osmanlı’dan ayrıldıklarını ve Yunanistan’a katıldıklarını ilân etti. Aralık’ta Avlonya beyleri teslim olmalarını istedi, köyler reddetti. Yöre 1914’te Arnavutluk’a bırakıldı.","kaynak":"D. J. Cassavetti, Hellas and the Balkan Wars (1914; archive.org cu31924028258824, okundu 30.12.2026), s. 237-238 · W. Miller, The Ottoman Empire and Its Successors (1923; archive.org ottomanempireitsmill, okundu 30.12.2026), s. 503 ve 518","ic_not":"Ay düzeyi; gün okunmadı, Kasım 1912’nin ilk günü yazıldı (BEYANLI) · Mükerrer tarandı (±60 gün, yer) · Koşu 1228’e yetişmedi; 1228’den sonraki ilk tam koşuda görünür · GEZI-OSMANLI8-3112","duygu":["⚔️"]},
{"taraflar":["cerkez","rusya"],"kimlik":"m-964001","toprak":true,"onem":3,"dunya":1,"bolge_onem":3,"puan_s":"v2","tur":"savas","kapsam":"ic","t":"1854-03-13","kesinlik":"ay","k":"kazanc","etiket":["savas","toprak-degisimi","konu-askeri"],"b":"Ruslar Kırım Savaşı’nda Soçi’deki Navaginsk kalesini boşalttı","gun":"Mart 1854 (Jülyen)","yer":"Soçi (Çerkez kıyısı)","yer_id":"Soçi (Sâşe)","kisiler":"","d":"İngiliz ve Fransız donanmaları Boğaz’a gelince Karadeniz kıyısındaki Rus kaleleri savunmasız kaldı. Soçi’deki Navaginsk kalesi kullanılamaz hâle getirildi, garnizonu cepheye gönderildi. Kıyı on yıl boyunca yeniden Çerkezlerin denetiminde kaldı.","kaynak":"Очерки истории Большого Сочи, c. 1 (ed. V. E. Şçetnev, Soçi Devlet Turizm Üniversitesi, 2006; sochirvio.ru PDF, okundu 30.12.2026), PDF s. 114-115 · Сб. «История русской армии» (militera.lib.ru/h/sb_istoria_russkoy_armii/85.html, okundu 30.12.2026)","ic_not":"Ay düzeyi: Mart 1854 (Jülyen) = 13 Mart-12 Nisan Gregoryen, ilk gün yazıldı (BEYANLI). İkinci kaynak kıyı hattının boşaltılışını Nisan sonuna koyar · Koşu 1228’e yetişmedi; 1228’den sonraki ilk tam koşuda görünür · GEZI-OSMANLI10-3112","duygu":["😮"]},
{"taraflar":["cerkez","rusya"],"kimlik":"m-964002","toprak":true,"onem":3,"dunya":1,"bolge_onem":3,"puan_s":"v2","tur":"toprak-kayip","kapsam":"ic","t":"1864-04-06","kesinlik":"gun","k":"kayip","etiket":["savas","toprak-degisimi","konu-askeri"],"b":"Rus birlikleri Soçi’ye döndü ve Dahovski karakolunu kurdu","gun":"6 Nisan 1864","yer":"Soçi (Çerkez kıyısı)","yer_id":"Soçi (Sâşe)","kisiler":"General Vasili Geyman","d":"Ubıhlar Godlik ırmağındaki çarpışmada yenildikten sonra General Geyman’ın birliği Soçi’ye ulaştı. On yıl önce boşaltılan Navaginsk kalesinin yerinde Dahovski karakolu kuruldu. Kafkas Savaşı birkaç hafta sonra sona erdi.","kaynak":"Очерки истории Большого Сочи, c. 1 (ed. V. E. Şçetnev, Soçi Devlet Turizm Üniversitesi, 2006; sochirvio.ru PDF, okundu 30.12.2026), PDF s. 115 ve 462","ic_not":"25 Mart 1864 (Jülyen) = 6 Nisan 1864 (Gregoryen); tek kaynak · Koşu 1228’e yetişmedi; 1228’den sonraki ilk tam koşuda görünür · GEZI-OSMANLI10-3112","duygu":["😔"]},
{"taraflar":["italya"],"kimlik":"m-964003","toprak":true,"onem":2,"dunya":1,"bolge_onem":3,"puan_s":"v2","tur":"antlasma","kapsam":"dis","t":"1888-12-09","kesinlik":"gun","k":"siyaset","etiket":["antlasma","toprak-degisimi","konu-siyasi"],"b":"Avsa sultanı Danakil kıyısını İtalyan toprağı olarak tanıdı","gun":"9 Aralık 1888","yer":"Edd, Danakil kıyısı","yer_id":"Edd","odak_yer":["Edd","Aseb"],"kisiler":"Sultan Muhammed Hanfari, Pietro Antonelli","d":"İtalya ile Avsa sultanı ve Danakillerin başı Muhammed Hanfari bir antlaşma yaptı. Sultan, Amfila’dan Dumeyra Burnu’na kadar bütün Danakil kıyısını İtalyan toprağı olarak tanıdı. İtalya’nın 1882’de Assab körfezinde başlayan yönetimi böylece kıyı boyunca kuzeye uzandı.","kaynak":"E. Hertslet, The Map of Africa by Treaty, 3. bs., c. II (1909; archive.org mapofafricabytre02hert, okundu 30.12.2026), Avsa-İtalya antlaşması, 9 Aralık 1888, md. 3: «the whole of the Danakil coast from Amfila to Ras Dumeira as an Italian possession»","ic_not":"Antlaşma günüdür; Edd’in fiilen işgal günü okunmadı (BEYANLI) · Koşu 1228’e yetişmedi; 1228’den sonraki ilk tam koşuda görünür · GEZI-OSMANLI10-3112","duygu":["📜"]},
{"taraflar":["osmanli"],"kimlik":"m-964005","toprak":true,"onem":4,"dunya":2,"bolge_onem":4,"puan_s":"v2","tur":"isgal","kapsam":"ic","t":"1878-07-12","k":"isgal","etiket":["toprak-kayip","konu-askeri","konu-diplomasi"],"b":"Kıbrıs’ın idaresi İngilizlere teslim edildi","gun":"12 Temmuz 1878","yer":"Lefkoşa","yer_id":"Lefkoşa","odak_yer":["Lefkoşa","Tuzla (Larnaka)"],"kisiler":"John Hay, II. Abdülhamid","d":"Haziran’da imzalanan sözleşme uyarınca Osmanlı valisi adanın idaresini Lefkoşa’da İngiliz amirali John Hay’e devretti. Osmanlı bayrağı indirildi, İngiliz bayrağı çekildi. Ada hukuken Osmanlı toprağı olarak kaldı. İngiliz idaresine geçen yerler: Lefkoşa, Magosa, Girne, Baf, Limasol, Larnaka (Tuzla), Güzelyurt (Morphou), Akrotiri, Episkopi ve Dikelya (Dhekelia).","kaynak":"C. W. J. Orr, Cyprus under British Rule (1918; archive.org cyprusunderbriti00orrc, okundu 30.12.2026); A Handbook of Cyprus (1907; archive.org handbookofcyprus00hutc, okundu 30.12.2026)","ic_not":"Çift teyit: iki kitap da 12 Temmuz 1878 der. 15 Temmuz padişah onayı, 22 Temmuz Wolseley’in göreve başlamasıdır; devir günü değildir · Koşu 1228’e yetişmedi; 1228’den sonraki ilk tam koşuda görünür · GEZI-OSMANLI10-3112","duygu":["😔"]},
{"taraflar":["osmanli"],"kimlik":"m-964006","toprak":true,"onem":4,"dunya":2,"bolge_onem":4,"puan_s":"v2","tur":"toprak-kayip","kapsam":"ic","t":"1914-11-05","k":"kayip","etiket":["toprak-kayip","savas","konu-siyasi","konu-diplomasi"],"b":"İngiltere Kıbrıs’ı ilhak etti","gun":"5 Kasım 1914","yer":"Kıbrıs","yer_id":"Lefkoşa","odak_yer":["Lefkoşa","Tuzla (Larnaka)"],"kisiler":"V. George","d":"Osmanlı Devleti ile savaşın başladığı gün İngiltere bir kral emriyle Kıbrıs’ı topraklarına kattı ve 1878 sözleşmesini hükümsüz saydı. Adadaki Osmanlı hukukî sahipliği böylece fiilen son buldu. İlhak edilen yerler: Lefkoşa, Magosa, Girne, Baf, Limasol, Larnaka (Tuzla), Güzelyurt (Morphou), Akrotiri, Episkopi ve Dikelya (Dhekelia).","kaynak":"C. W. J. Orr, Cyprus under British Rule (1918; archive.org cyprusunderbriti00orrc, okundu 30.12.2026), böl. XIV (ilhak emrinin metni, 5 Kasım 1914)","ic_not":"İngiliz tarafının maddesi m-017013. Osmanlı/Türkiye ilhakı Lozan’da tanıdı (1923) · Koşu 1228’e yetişmedi; 1228’den sonraki ilk tam koşuda görünür · GEZI-OSMANLI10-3112","duygu":["😔"]},
{"taraflar":["osmanli","avusturya"],"kimlik":"m-965001","toprak":false,"onem":3,"dunya":2,"bolge_onem":3,"puan_s":"v2","tur":"antlasma","kapsam":"ic","t":"1879-04-21","k":"antlasma","etiket":["antlasma","konu-askeri","konu-diplomasi"],"b":"Avusturya-Macaristan Yenipazar sancağında asker bulundurma hakkını aldı","gun":"21 Nisan 1879","yer":"İstanbul; Yenipazar sancağı","yer_id":"Yenipazar (Novi Pazar)","odak_yer":["Yenipazar (Novi Pazar)","Saraybosna"],"kisiler":"II. Abdülhamid","d":"İstanbul’da imzalanan sözleşme, Berlin Antlaşması’nın 25. maddesinin uygulanışını belirledi. Avusturya-Macaristan sancağa asker gönderebilecek, Osmanlı memurları, mahkemeleri ve askeri yerinde kalacaktı. Garnizonlar Eylül 1879’da Taşlıca, Prijepolje ve Priboj’a yerleşti, 1908 sonbaharında çekildi. Bosna-Hersek’ten farklı olarak burada idare Osmanlı’da kaldı.","kaynak":"T. E. Holland, The European Concert in the Eastern Question (1885; archive.org europeanconcerti00holluoft, okundu 30.12.2026), s. 292-293 (Berlin md. 25 ve dipnot) ve s. 357-358 (sözleşme md. 7-10); T. Scheer, «Minimale Kosten, absolut kein Blut!» Österreich-Ungarns Präsenz im Sandžak von Novipazar (1879-1908), Neue Forschungen zur ostmittel- und südosteuropäischen Geschichte 5 (Frankfurt: Peter Lang, 2013; ISBN 978-3-631-64214-6), Einleitung, s. 17, 19 (yalnız örnek PDF’teki giriş okundu, 30.12.2026) (garnizon yerleri, 1908 çekilişi)","ic_not":"Harita değişmez: idare Osmanlı’dadır. Eylül 1879 günü ve 1908 çekiliş günü okunmadı, ay ve mevsim düzeyinde (BEYANLI). Taşlıca noktası 1900’de başlar; Prijepolje ve Priboj atlasta nokta değildir · GEZI-OSMANLI11-3112","duygu":["📜"]},
{"taraflar":["osmanli","rusya"],"kimlik":"m-965002","toprak":true,"onem":3,"dunya":1,"bolge_onem":3,"puan_s":"v2","tur":"isgal","kapsam":"ic","t":"1878-01-19","k":"isgal","etiket":["savas","toprak-degisimi","konu-askeri"],"b":"Hasköy’ün Rus işgali","gun":"19 Ocak 1878","yer":"Hasköy, İhtiman, Eski Zağra, Elhova, Preslav","yer_id":"Hasköy (Haskovo)","odak_yer":["Hasköy (Haskovo)","Klokotnitsa","İhtiman","Eski Zağra (Stara Zagora)","Elhova (Elhovo)","Preslav"],"kisiler":"","d":"Balkanları aşan Rus ordusu Ocak 1878’de Meriç vadisine yayıldı. Sofya’dan yürüyen kol İhtiman üzerinden Tatarpazarcığı’na indi; muhafız süvarisi 19 Ocak’ta Hasköy’ü tuttu. Kuzeyde öncüler Preslav’a kadar ilerledi. Ay sonundaki mütareke yapıldığında Eski Zağra ile Elhova da Rus hattının gerisinde kalmıştı.","kaynak":"G. Cardinal von Widdern, Die russischen Kavallerie-Divisionen… 1877-78, III (Berlin, 1878; archive.org 11374466bsb, okundu 30.12.2026), s. 396-397 (Hasköy), s. 428 (Eski İstanbul = Preslav); F. V. Greene, Report on the Russian Army and its Campaigns in Turkey in 1877-1878 (1879; archive.org russianarmyitsca00greeuoft, okundu 30.12.2026), s. 339-341 (İhtiman), s. 362-363 (mütareke)","ic_not":"Gün Hasköy’ündür. İhtiman en geç 14 Ocak; Preslav, Eski Zağra ve Elhova en geç 31 Ocak (mütareke) olarak yazıldı, kendi günleri okunmadı (BEYANLI YAKLAŞIKLIK) · Mükerrer tarandı (±60 gün, yer) · Koşu 1228’e yetişmedi; 1228’den sonraki ilk tam koşuda görünür · GEZI-OSMANLI11-3112","duygu":["😔"]},
{"taraflar":["osmanli"],"kimlik":"m-965003","toprak":true,"onem":3,"dunya":1,"bolge_onem":3,"puan_s":"v2","tur":"siyaset","kapsam":"ic","t":"1913-10-02","k":"siyaset","etiket":["siyaset","toprak-degisimi","konu-siyasi"],"b":"Dedeağaç Garbî Trakya hükûmetine geçti","gun":"2 Ekim 1913","yer":"Dedeağaç","yer_id":"Dedeağaç (Alexandroupoli)","odak_yer":["Dedeağaç (Alexandroupoli)","Gümülcine","İskeçe"],"kisiler":"","d":"Yunan ordusu Temmuz 1913’te girdiği Dedeağaç’tan çekilirken şehri Bulgarlara değil, Gümülcine’deki Garbî Trakya hükûmetine bıraktı. Hükûmet böylece İskeçe ve Gümülcine’den sonra bir liman kazandı. Ancak 29 Eylül tarihli İstanbul Antlaşması bölgeyi Bulgaristan’a bırakmıştı; şehir ay bitmeden Bulgar idaresine döndü.","kaynak":"S. C. Sediroğlu, «Lozan Görüşmelerine Giden Süreçte ve Lozan’da Batı Trakya», Troyacademy 7/1 (2022) 17-46 (dergipark article-file/2021345, okundu 30.12.2026; Bıyıklıoğlu’na dayanır), s. 25; Z. Keleş, Atatürk Araştırma Merkezi Dergisi (atamdergi.gov.tr/tam-metin-pdf/1019/tur, okundu 30.12.2026); Report of the International Commission… Balkan Wars (Carnegie, 1914; archive.org reportofinternat00inteuoft, okundu 30.12.2026), s. 135","ic_not":"2 Ekim Gregoryen = 19 Eylül Jülyen (Carnegie) · çift teyit · Bitiş 25 Ekim 1913 teslim süresinin son günüdür, şehrin kendi günü okunmadı · Mükerrer tarandı (±60 gün, yer) · Koşu 1228’e yetişmedi; 1228’den sonraki ilk tam koşuda görünür · GEZI-OSMANLI11-3112","duygu":["📜"]},
{"taraflar":["macaristan","venedik"],"kimlik":"m-969001","toprak":true,"t":"1345-08-12","tur":"savas","onem":3,"dunya":2,"bolge_onem":3,"kapsam":"dis","etiket":["dalmacya","venedik","anjou","konu-askeri"],"yer":"Zadar","yer_id":"Zadar (Zara)","odak_yer":["Zadar (Zara)"],"gun":"12 Ağustos 1345","b":"Zadar Venedik’e başkaldırdı, kuşatma başladı","d":"Zadar’ın Macar Kralı I. Lajos’a teslim olmak üzere gizlice elçi gönderdiğini öğrenen Venedik, donanmasını 12 Ağustos 1345’te şehrin önüne yolladı. Donanma komutanı Petar da Canale limanı kapattı ve şehrin Venedikli kontunu gemisine aldı. On altı ay sürecek kuşatma böyle başladı.","kaynak":"S. Begonja, «Srednjovjekovno djelo Obsidio Iadrensis…», Povijesni prilozi 47 (2014) 81-141 (hrcak.srce.hr/file/193838, okundu 30.12.2026), s. 81, 89, 96","ic_not":"Harita bu günden 21 Aralık 1346’ya dek Macaristan gösterir (BEYANLI YAKLAŞIKLIK: ayaklanan komün krala bağlanmak istiyordu) · Mükerrer tarandı · Koşu 1228’e yetişmedi; 1228’den sonraki ilk tam koşuda görünür · DUZELT-MACAR-3112"},
{"taraflar":["macaristan","venedik"],"kimlik":"m-969002","toprak":true,"t":"1346-12-21","tur":"toprak-kayip","onem":3,"dunya":2,"bolge_onem":3,"kapsam":"dis","etiket":["dalmacya","venedik","anjou","konu-askeri"],"yer":"Zadar","yer_id":"Zadar (Zara)","odak_yer":["Zadar (Zara)"],"gun":"21 Aralık 1346","b":"Zadar teslim oldu, Venedik ordusu şehre girdi","d":"Kral I. Lajos’un yardımı sonuçsuz kalınca Zadar, denizden ve karadan süren kuşatmaya aralık ayında boyun eğdi. Marko Giustinian ile Andrija Morosini komutasındaki Venedik kuvvetleri 21 Aralık 1346’da şehre girdi. Venedik idaresi 1358 Zadar Antlaşması’na kadar sürdü.","kaynak":"S. Begonja, «Srednjovjekovno djelo Obsidio Iadrensis…», Povijesni prilozi 47 (2014) 81-141 (hrcak.srce.hr/file/193838, okundu 30.12.2026), s. 81, 93","ic_not":"Mükerrer tarandı · Koşu 1228’e yetişmedi; 1228’den sonraki ilk tam koşuda görünür · DUZELT-MACAR-3112"},
{ kimlik:"m-009863","toprak":true,  taraflar:["cenova","kibris-krallik"], odak_yer:["Magosa"], t:"1464-01-20",
  b:"Magosa'nın Kıbrıs Krallığı'na iadesi",
  tur:"toprak-kayip", onem:4, dunya:2, kapsam:"dis",
  etiket:["koloni","siyaset","toprak-kayip","konu-askeri","konu-siyasi"],
  yer_id:"Magosa",
  d:"Kıbrıs Kralı II. Jacques’ın kuşattığı Magosa, 6 Ocak 1464’te yardım gelmezse 20 Ocak’ta teslim olmayı kabul etti. Erzak getiren Ceneviz gemisini kral ele geçirince şehir sürenin sonunda teslim oldu. Aynı yıl Cenova kendini Milano dükü Francesco Sforza’ya bıraktı; Doğu Akdeniz’deki son büyük ticaret üssü ile bağımsızlık aynı yıl kaybedildi.",
  kaynak:"F. Bustron, Chronique de l’île de Chypre (ed. R. de Mas Latrie, Paris 1886; archive.org chroniquedelle00bustuoft, okundu 30.12.2026), s. 411-416 · Epstein, Genoa and the Genoese; Balard, La Romanie génoise (Milano kısmı; bu turda okunmadı)" },

{ taraflar:["hessen-landgrafligi"], kimlik:"m-301211","toprak":true, onem:2, dunya:2, bolge_onem:3, puan_s:"v2", kapsam:"dis", t:"1479-01-01", kesinlik:"yil", gun:"1479", k:"kazanc", etiket:["toprak-kazanc","konu-siyasi"],
  b:"Katzenelnbogen kontluğu ve Darmstadt Hessen'e geçti",
  yer:"Darmstadt", yer_id:"Darmstadt",
  d:"Katzenelnbogen kontları 1479'da erkek mirasçı bırakmadan tükendi; Darmstadt'ın merkez olduğu yukarı kontluk Hessen Landgraflığı'na kaldı.",
  kaynak:"P. Engels, Zeitschrift des Vereins für hessische Geschichte 123 (2018), s. 73-88 (yalnız yıl)", yer_kon:[49.873,8.651] },

{ taraflar:["hessen-darmstadt"], kimlik:"m-301212","toprak":true, onem:2, dunya:2, bolge_onem:3, puan_s:"v2", kapsam:"dis", t:"1816-07-12", k:"kazanc", etiket:["toprak-kazanc","konu-siyasi"],
  b:"Mainz Hessen Büyük Dükalığı'na devredildi",
  yer:"Mainz, Worms", yer_id:"Mainz", odak_yer:["Mainz","Worms"],
  d:"Avusturya, Prusya ve Hessen arasında 30 Haziran 1816 tarihiyle yapılan antlaşma uyarınca, 1814'ten beri Avusturya ile Prusya'nın birlikte yönettiği Mainz 12 Temmuz'da Hessen-Darmstadt'a teslim edildi. Worms da aynı yıl büyük dükalığa verildi.",
  kaynak:"C. Martin, «Mainzer Frage 1814-1816» (https://www.regionalgeschichte.net/bibliothek/aufsaetze/martin-mainzer-frage.html); Mainz şehri, 1816 devir broşürü ve sergi panosu (regionalgeschichte.net); Treccani, Enciclopedia Italiana «Worms» (yalnız yıl)", yer_kon:[49.999,8.273] },

{ taraflar:["fransa-cumhuriyet"], kimlik:"m-301213","toprak":true, onem:2, dunya:2, bolge_onem:3, puan_s:"v2", kapsam:"dis", t:"1882-11-30", k:"kazanc", etiket:["toprak-kazanc","konu-siyasi"],
  b:"Fransa Mîzâb'ı ilhak etti",
  yer:"Gardâye", yer_id:"Gardâye",
  d:"1853'ten beri iç işlerinde serbest bir Fransız himayesi olan Mîzâb konfederasyonu 30 Kasım 1882 bildirisiyle ilhak edildi. Bildiri gerekçe olarak şehirlerin düzeni koruma sözünü tutmamasını gösterdi.",
  kaynak:"29 Nisan 1853 himaye antlaşması ve 30 Kasım 1882 bildirisi (Rouard de Card 1906, s. 94; Amat 1888, s. 26; https://mjp.univ-perp.fr/constit/dz1830.htm); L. Rinn, Le royaume d’Alger sous le dernier dey, madde 129 «Confédération du Mzab (1853, protectorat; 1882, annexion)» (https://archive.org/details/leroyaumedalgers00rinn)", yer_kon:[32.49,3.673] },
{ kimlik:"m-946250","toprak":true,  onem:2, dunya:1, bolge_onem:2, puan_s:"v2", kapsam:"dis", t:"1360-01-01", kesinlik:"yil", k:"kurulus", etiket:["konu-siyasi"], b:"Amasya Eretna'dan ayrıldı", gun:"1360", yer:"Amasya", yer_id:"Amasya", d:"Hacı Şadgeldi Paşa, Eretna Beyliği'ndeki karışıklıklardan yararlanıp Amasya'da kendi emirliğini kurdu.", kaynak:"S. Özcan, Amasya Ü. İlahiyat Fak. Dergisi 5, s. 71 (https://dergipark.org.tr/en/download/article-file/19685) · M. Furkani, Uluslararası Amasya Âlimleri Sempozyumu Bildiriler Kitabı I (2017) (https://isamveri.org/pdfdrg/G00226/2017/2017_FURKANIM.pdf)", ic_not:"Özcan 1360, Furkani 760/1359 verir; TDV Şadgeldi'nin Ali Bey'i yendiğini yıl vermeden yazar." },
{ kimlik:"m-945005","toprak":true,  onem:2, dunya:1, bolge_onem:2, puan_s:"v2", kapsam:"dis", t:"1214-01-01", kesinlik:"yil", k:"antlasma", etiket:["konu-siyasi"], b:"Edremit Nymphaion antlaşmasıyla Latinlerde kaldı", gun:"1214", yer:"Edremit", yer_id:"Edremit", d:"Latin İmparatorluğu ile İznik arasındaki antlaşma sınırı İzmit'ten Edremit'e çekti; iki şehir de Latin tarafında kaldı.", kaynak:"G. L. Borghese, «Impero bizantino», Federiciana (Treccani, 2005), https://www.treccani.it/enciclopedia/impero-bizantino_(Federiciana)/" },
{ kimlik:"m-946251","toprak":true,  onem:2, dunya:1, bolge_onem:2, puan_s:"v2", kapsam:"dis", t:"1225-01-01", kesinlik:"yil", k:"antlasma", etiket:["konu-siyasi"], b:"Edremit İznik İmparatorluğu'na geçti", gun:"1225", yer:"Edremit", yer_id:"Edremit", d:"Poimanenon yenilgisinden sonra yapılan barışla Latinler Misya ve Bitinya'daki topraklarını III. İoannis Vatatzis'e bıraktı; Anadolu'da ellerinde yalnız İzmit çevresi ve Boğaz kıyısı kaldı.", kaynak:"G. L. Borghese, «Impero bizantino», Federiciana (Treccani, 2005), https://www.treccani.it/enciclopedia/impero-bizantino_(Federiciana)/", ic_not:"ÇELİŞKİ: Borghese savaşı ve barışı 1225'e, EHW (Banev) savaşı 1224'e koyar; barış yılı için 1225 seçildi." },
{ kimlik:"m-946252","toprak":true,  onem:2, dunya:1, bolge_onem:2, puan_s:"v2", kapsam:"dis", t:"1330-07-23", kesinlik:"gun", k:"kurulus", etiket:["konu-siyasi"], b:"Darmstadt şehir oldu", gun:"23 Temmuz 1330", yer:"Darmstadt", yer_id:"Darmstadt", d:"İmparator IV. Ludwig, Kont I. Wilhelm von Katzenelnbogen'e Darmstadt için şehir hakkı verdi; sur yapma ve pazar kurma izni de tanıdı.", kaynak:"«Darmstadt», Höfe und Residenzen im spätmittelalterlichen Reich, Residenzenforschung 15.I (Ostfildern 2003) (https://adw-goe.de/fileadmin/forschungsprojekte/resikom/dokumente/pdfs/HBI/C_7_Darmstadt.pdf) (yıl) · gün: Hessen Devlet Arşivi Darmstadt, B 3 Nr. 46 belgesi; tıpkıbasım altyazısı, ISBN 978-3-7917-6164-0 okuma parçası (https://www.onleihe.de/static/content/bookwire_nat/20191106/9783791761640/v9783791761640.pdf)" },
{ kimlik:"m-946253","toprak":true,  onem:2, dunya:1, bolge_onem:2, puan_s:"v2", kapsam:"dis", t:"1187-02-01", kesinlik:"ay", k:"kurulus", etiket:["konu-siyasi"], b:"Merkab kalesi Hospitalier Şövalyeleri'ne geçti", gun:"Şubat 1187", yer:"Merkab (Margat)", yer_id:"Margat (Marqab)", d:"Savaş ve deprem yüzünden kalenin bakım masrafını karşılayamayan Mazoir ailesi, Merkab'ı ve bütün topraklarını Hospitalier tarikatına devretti. Kale tarikatın Suriye'deki ana merkezi oldu.", kaynak:"M. Kázmér, B. Major, GSA Special Paper 471 (2010) (https://real.mtak.hu/5181/1/Kazmer_Major_2010_archaeoseis_al-Marqab.pdf), s. 186-187", ic_not:"Kaynak «early February 1187» der; ay hassasiyeti." },
{ kimlik:"m-946254","toprak":true,  onem:2, dunya:1, bolge_onem:2, puan_s:"v2", kapsam:"dis", t:"1858-06-26", kesinlik:"gun", k:"kurulus", etiket:["konu-siyasi"], b:"Itapura askerî kolonisi kuruldu", gun:"26 Haziran 1858", yer:"Itapura, São Paulo", yer_id:"Itapura", d:"Brezilya hükümeti, Tietê ile Paraná ırmaklarının birleştiği yerde Itapura askerî kolonisini kurdu. Donanma bakanlığına bağlı koloni, batı sınırına giden su yolunu tutacaktı.", kaynak:"N. Ghirardello, D. C. Ferrari, «A estratégia territorial da Colônia Militar do Itapura», Anais do Museu Paulista 28 (2020), e20 (https://doi.org/10.1590/1982-02672020v28e20)" },
{"kimlik": "m-946210", "toprak": true, "onem": 2, "dunya": 1, "bolge_onem": 2, "puan_s": "v2", "kapsam": "dis", "t": "1214-01-01", "kesinlik": "yil", "k": "fetih", "etiket": ["konu-siyasi"], "b": "Karadeniz Ereğli İznik İmparatorluğu'na geçti", "gun": "1214", "yer": "Karadeniz Ereğli", "yer_id": "Karadeniz Ereğli", "d": "I. Theodoros Laskaris, David Komnenos'un Karadeniz kıyısındaki ülkesini merkezi Ereğli ile birlikte İznik İmparatorluğu'na kattı.", "kaynak": "P. Vougiouklaki, EHW 8481; «David Komnenos», EHW (https://www.ehw.gr/l.aspx?id=7645)", "ic_not": "Kaynak «1214'e kadar» der; 1214 üst sınırdır."},
{"kimlik": "m-946211", "toprak": true, "onem": 2, "dunya": 1, "bolge_onem": 2, "puan_s": "v2", "kapsam": "dis", "t": "1282-04-28", "kesinlik": "gun", "k": "isyan", "etiket": ["konu-siyasi"], "b": "Messina Sicilya ayaklanmasına katıldı", "gun": "28 Nisan 1282", "yer": "Messina", "yer_id": "Messina", "d": "Palermo'da başlayan ayaklanma Messina'ya yayıldı; şehir Anjou yönetimini atıp Sicilya komünlerinin birliğine katıldı.", "kaynak": "«Carlo I d'Angiò», Dizionario Biografico degli Italiani (https://www.treccani.it/enciclopedia/carlo-i-d-angio-re-di-sicilia_(Dizionario-Biografico)/)"},
{"kimlik": "m-946212", "toprak": true, "onem": 2, "dunya": 1, "bolge_onem": 2, "puan_s": "v2", "kapsam": "dis", "t": "1294-12-25", "kesinlik": "gun", "k": "siyaset", "etiket": ["konu-siyasi"], "b": "II. Mestwin öldü: Pomerelya Polonya'ya geçti", "gun": "25 Aralık 1294", "yer": "Gdansk, Chojnice", "yer_id": "Gdansk", "d": "Pomerelya dükü II. Mestwin öldü. Dükalık, II. Przemysł'in yönettiği Polonya'ya geçti.", "kaynak": "«Mestwin II.», Allgemeine Deutsche Biographie 21 (1885) (https://www.deutsche-biographie.de/sfz62254.html); M. Smoliński, Studia Maritima XXXIII (2020), s. 53-84", "ic_not": "Chojnice'nin 1294 sonrası sahibi okunmadı, haritada beyanlı boşluk."},
{"kimlik": "m-946213", "toprak": true, "onem": 2, "dunya": 1, "bolge_onem": 2, "puan_s": "v2", "kapsam": "dis", "t": "1814-03-17", "kesinlik": "gun", "k": "siyaset", "etiket": ["konu-siyasi"], "b": "Elisa Bonaparte Lucca'dan ayrıldı", "gun": "17 Mart 1814", "yer": "Lucca", "yer_id": "Lucca", "d": "Elisa Bonaparte'ın ayrılmasıyla Lucca'daki Napolyon dönemi sona erdi; Napoli kralı Murat adına geçici bir hükümet kuruldu.", "kaynak": "«Lucca», Enciclopedia Italiana, 1934 (https://www.treccani.it/enciclopedia/lucca_(Enciclopedia-Italiana)/)"},
{"kimlik": "m-946214", "toprak": true, "onem": 2, "dunya": 1, "bolge_onem": 2, "puan_s": "v2", "kapsam": "dis", "t": "1854-12-16", "kesinlik": "gun", "k": "isgal", "etiket": ["konu-siyasi"], "b": "Fransız birlikleri el-Vâdî'ye girdi", "gun": "16 Aralık 1854", "yer": "el-Vâdî (Sûf)", "yer_id": "el-Vâdî (Sûf)", "d": "Tuggurt'un düşüşünden iki hafta sonra Fransız birlikleri Sûf vahalarının merkezi el-Vâdî'ye ulaştı ve bölge Fransız idaresine girdi.", "kaynak": "Vâdî Sûf'un Megârîn savaşındaki rolü üzerine makale (https://asjp.cerist.dz/en/downArticle/503/1/1/99027)"},

];
