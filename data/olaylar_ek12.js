// ============================================================================
// DERİNLEŞTİRME PARTİSİ 12 — CERBE 1560 (PETEK/NOKTA oturumu, 3 Ağustos 2026)
// ============================================================================
// ⚠️ HENÜZ YAYINA BAĞLI DEĞİL. Bağlamak için İKİ satır gerekiyor ve ikisi de
//    benim dosyam değil:
//      index.html   <script src="data/olaylar_ek12.js?v=rNN"></script>
//      js/app.js    .concat(window.OLAYLAR_EK12 || [])
//    ⇒ Oturum 0 / ARAYÜZ bağlar. Bağlanmadan madde SAYILMAZ; `olaylar_ek9`
//      vakası (dosya yazıldı, yayına bağlanmadı) bu yüzden yaşandı.
//
// ── NİÇİN VAR ───────────────────────────────────────────────────────────────
// Kendi ölçümümün kapanışı. `yerlesimler.js`teki Cerbe kaydı şöyle:
//     s:[{1281-01-01 → 1560-05-14, hafsi}]   d:[{1560-05-14 → 1705-07-17}]
// İki kusur ölçüldü:
//   ① İSPANYOL DÖNEMİ HİÇ YOK — ada 1560'ta Haçlı donanmasının elindeydi.
//   ② FETİH GÜNÜ YANLIŞ GÜNE BAĞLI — 1560-05-14, TDV'ye göre **deniz
//      zaferinin** günüdür; kale iki ay sonra, **30 Temmuz 1560**'ta düştü.
//
// ②'yi düzeltmek `1560-07-30` kırılması açar ve o güne madde YOKTU: en yakın
// madde 1560-05-14 "Cerbe Deniz Zaferi", **77 gün** uzakta — Değişmez 2 eşiği
// 30 gün. Yani tarihi düzeltmek AÇIK KIRILMA doğururdu.
// ⇒ Bu dosya o borcu ÖNCEDEN kapatıyor: madde önce, tarih sonra.
//    (Mankup'ta da aynı desen kuruldu: `yerlesimler_ek2.js`, 1475-12-01.)
//
// ── 🔴 OTURUM 0'A: CERBE KAYDI `yerlesimler_ek4.js`e YAZILAMAZ ─────────────
// Koordinatör "ya sen yerlesimler_ek4.js'e düzeltilmiş kaydı yazarsın" dedi.
// ÖLÇTÜM: **BU MÜMKÜN DEĞİL.** `arac/girdi.py` `yukle()` aynı adı iki dosyada
// görünce ValueError fırlatıyor:
//     if y["ad"] in nereden: raise ValueError("AD ÇAKIŞMASI: …")
// "Cerbe (Djerba)" zaten `yerlesimler.js`te (bağlı) olduğu için ikinci bir
// kayıt yükleyiciyi ÇÖKERTİR — üretim başlamadan düşer.
// ⇒ Düzeltme YALNIZCA `yerlesimler.js` içinde, yerinde yapılabilir.
//   Önerilen son hâl (madde bağlandıktan SONRA):
//     s:[{1281-01-01 → 1560-03-01, hafsi},
//        {1560-03-01 → 1560-07-30, ispanya},
//        {1881-05-12 → 1923-10-29, fransa}]
//     d:[{1560-07-30 → 1705-07-17, y:"kusatma"}]
//     v:[{1705-07-17 → 1881-05-12, k:"Tunus Ocaklığı (Hüseynîler)"}]
//   ⚠️ `1560-03-01` bir YER TUTUCUYDU — 🟢 13 Eylül 2026: TDV `piyale-pasa`
//     GÜNÜ veriyor (12 Mart 1560) ⇒ önerilen değer `1560-03-12` (KITA 14).
//     s:→s: geçişi olduğu için kırılma üretmez; Değişmez 2'yi etkilemez.
//     `d:` başlangıcı ise TDV'nin verdiği KESİN gündür.
//   ⚠️ `y:"savas"` → `y:"kusatma"` olmalı: TDV "iki ay kadar süren
//     kuşatmadan sonra" diyor, deniz muharebesi ayrı olaydır.
// ============================================================================

window.OLAYLAR_EK12 = [

// ---------------------------------------------------------------------------
// A-1 — Haçlı donanmasının Cerbe'yi işgali
// ---------------------------------------------------------------------------
// 🔴 GÜN BULUNDU (KITA 14, 13 Eylül 2026 — KITA 20 savaş pilotu bulgusu):
// TDV `cerbe` yalnız "1560 yılı başlarında" diyor; ama TDV `piyale-pasa`
// GÜNÜ veriyor: "İspanya yönetimindeki müttefik hıristiyan donanması
// 14 Cemâziyelâhir 967'de (12 Mart 1560) Cerbe adasını işgal etti."
// ⇒ `t:` yer tutucu 1560-01-01'den 1560-03-12'ye çekildi. Önceki "ay ve gün
//   kaynakta yok" hükmü tek maddeye (cerbe) bakmıştı.
// 📌 Bu madde Değişmez 2 için GEREKLİ DEĞİL (İspanyol dönemi s:→s: geçişi,
//   kırılma üretmez). 1560-01-01 ve 1560-03-12'nin ±30 gün penceresinde
//   kırılma YOK (ARAC-KITA14-PENCERE-0913.py ile ölçüldü) — taşıma hiçbir
//   kırılmayı açmıyor, yanlışlıkla da kapatmıyor.
{ taraflar: ["osmanli"], kimlik:"m-011372","toprak":true,  onem:3, dunya:1, bolge_onem:3, puan_s:"v2", tur:"savas", kapsam:"ic", t:"1560-03-12", k:"savas", etiket:["savas","konu-askeri"],
  b:"Haçlı donanması Cerbe'yi işgal etti — Turgut Paşa'nın üssü elden çıktı",
  gun:"12 Mart 1560 (14 Cemâziyelâhir 967)", yer:"Cerbe (Djerba), Trablusgarp", yer_id:"Cerbe (Djerba)",
  kisiler:"Turgut Paşa, Piyâle Paşa",
  d:"İspanya, Papalık, Malta, Ceneviz ve Floransa gemilerinden kurulu Haçlı donanması, Turgut Reis'in 1551'den beri akın üssü olarak kullandığı Cerbe'yi hedef aldı. Fırtınalar ve salgın yüzünden ada önlerine ancak 1560 yılı başlarında ulaşabildi; 12 Mart 1560'ta adayı işgal edip bir kale inşa etti. Haberi alan Piyâle Paşa 28 Mart'ta 120 kadırgalık donanmasıyla İstanbul'dan yola çıktı. İşgal uzun sürmedi: Osmanlı donanması mayısta Cerbe önünde müttefikleri yendi, kale de temmuz sonunda geri alındı. Bu sefer, Preveze'den sonra Akdeniz'de Osmanlı üstünlüğünü pekiştiren ikinci büyük deniz harekâtının başlangıcıdır.",
  kaynak:"cerbe + piyale-pasa — TDV piyale-pasa birebir: 'İspanya yönetimindeki müttefik hıristiyan donanması 14 Cemâziyelâhir 967’de (12 Mart 1560) Cerbe adasını işgal etti. Bunun üzerine Piyâle Paşa, 120 kadırgadan oluşan donanmasıyla 1 Receb 967’de (28 Mart 1560) İstanbul’dan yola çıktı.' · TDV cerbe: '1560 yılı başlarında' (gün vermiyor). · Düzeltme: t: 1560-01-01 → 1560-03-12; önceki metindeki 'beş ay içinde' ifadesi çıkarıldı (işgal 12 Mart, kale 30 Temmuz).", duygu:["⚔️","😔"] },

// ---------------------------------------------------------------------------
// A-2 — Cerbe kalesinin düşüşü  🔴 ASIL BORÇ KAPATAN MADDE
// ---------------------------------------------------------------------------
// TDV `cerbe`: deniz muharebesi **14 Mayıs 1560**, kale ise "iki ay kadar
// süren kuşatmadan" sonra **"30 Temmuz 1560 günü"** alındı. İki ayrı olay,
// iki ayrı gün — atlas ikisini tek güne (14 Mayıs) bindirmişti.
// ⇒ Bu madde bağlandıktan sonra Cerbe kaydının `d:` başlangıcı
//   1560-05-14'ten 1560-07-30'a çekilebilir; kırılma bu maddeye basar.
{ taraflar: ["osmanli"], kimlik:"m-011376","toprak":true,  onem:3, dunya:1, bolge_onem:3, puan_s:"v2", kapsam:"ic", t:"1560-07-30", k:"fetih", etiket:["toprak-kazanc","konu-askeri"],
  b:"Cerbe kalesinin düşüşü — adanın Osmanlı idaresine geçişi",
  gun:"30 Temmuz 1560", yer:"Cerbe (Djerba)", yer_id:"Cerbe (Djerba)",
  kisiler:"Piyâle Paşa, Turgut Paşa",
  d:"Piyâle Paşa'nın 14 Mayıs 1560'taki deniz zaferinden sonra Haçlı kuvvetleri adada inşa ettikleri kaleye kapandı; Trablusgarp beylerbeyi Turgut Paşa'nın kuvvetleri karadan kuşattı. İki ay süren muhasara 30 Temmuz 1560'ta kalenin düşmesiyle bitti ve ada Trablusgarp beylerbeyiliğine bağlandı. Deniz zaferi ile kalenin fethi arasında yetmiş yedi gün vardır; ada 14 Mayıs'ta değil 30 Temmuz'da fiilen el değiştirmiştir.", ic_not_d:"haritada toprak değişimi ikincisine (30 Temmuz) bağlanmalıdır",
  kaynak:"cerbe", duygu:["🎉","😔"] },

// ---------------------------------------------------------------------------
// GEMINI-DOGRULA — 19 Eylül 2026 (M-4598). denetim/YAMA-KIRILMASIZ-0919.json ve
// YAMA-SESSIZ-BORC-0919.json'daki veri düzeltmelerinin kırılmalarına basan
// kaynaklı maddeler. Her maddede kaynak cümlesi AYNEN; gün kaynaktan değilse
// açıkça yazıldı.
// ---------------------------------------------------------------------------
{ kimlik:"m-010843","toprak":true,  onem:3, dunya:1, bolge_onem:3, puan_s:"v2", kapsam:"dis", bolge:5, t:"1527-08-20", k:"kayip", etiket:["toprak-kaybi","konu-askeri"],
  b:"Ferdinand Budin'i ele geçirdi — Szapolyai başşehirden çıkarıldı",
  gun:"20 Ağustos 1527", ic_not_gun:"HAKEMLİ KARAR (OSMANLI-3112, 31.12.2026): TDV suleyman-i '23 Eylül 1527', TDV budin '1527 Ağustosu'. İki bağımsız kaynak 20 Ağustos'u veriyor: J. Bánlaky, A magyar nemzet hadtörténelme XIII ('augusztus 20.-án kaput tört … Buda is', mek.oszk.hu/09400/09477/html/0013/954.html, okundu) ve K. Magyar, Budapesti Történeti Múzeum / HTK ('Ferdinand marched into Buda on the 20th of August', budavar.abtk.hu, okundu). TDV budin'in ayı da bunu destekler; 23 Eylül bırakıldı.",
  yer:"Budin (Buda), Peşte, Subotica, Zenta", yer_id:"Aquincum-Óbuda-Pest", kisiler:"I. Ferdinand, János Szapolyai, Kanûnî Sultan Süleyman",
  d:"Mohaç'tan sonra Macar tahtında iki kral çıkmıştı: soyluların bir kısmı János Szapolyai'yi, bir kısmı Habsburg Ferdinand'ı seçmişti. Ferdinand 20 Ağustos 1527'de Budin'i ele geçirip Szapolyai'yi başşehirden çıkardı; Szapolyai Sultan Süleyman'dan yardım istedi. Bu, 1529 Viyana seferinin ilk hedefinin Budin olmasının sebebidir.",
  kaynak:"TDV suleyman-i AYNEN: '23 Eylül 1527'de Ferdinand, Szapolyai'yi Budin'den çıkarınca içerideki ağır krize rağmen Kanûnî Sultan Süleyman ve İbrâhim Paşa bütün dikkatlerini buraya yöneltti.' · TDV budin AYNEN: '1527 Ağustosunda Buda'yı ele geçiren Ferdinand'a karşı János Szapolyai Sultan Süleyman'dan yardım istedi.'", ic_not_osmanli3112:"t 1527-09-23 → 1527-08-20; gerekçe ic_not_gun'da. Koşu 1231b'ye yetişmedi; 1231b'den sonraki ilk tam koşuda görünür." },

{ taraflar: ["osmanli"], kimlik:"m-010988","toprak":true,  onem:3, dunya:1, bolge_onem:3, puan_s:"v2", tur:"vassal", kapsam:"ic", t:"1537-11-11", k:"vassal", etiket:["toprak-kazanc","siyaset","konu-askeri","konu-siyasi"],
  b:"Barbaros'un Ege adaları seferi — Nakşa Dükalığı Osmanlı kontrolüne girdi",
  gun:"11 Kasım 1537 (TDV: 944-945 / 1537-1538)", ic_not_gun:"SART-3112: TDV yalnız hicrî yıl aralığı verir. Gün Nakşa'nın teslim günüdür (Miller 1908, s. 627; Jülyen). Paros ve Nio birkaç gün önce alındı, kendi günleri kaynakta yok: Nakşa'nın günü kullanıldı, BEYANLI YAKLAŞIKLIK.",
  yer:"Nakşa (Naxos), Paros, Değirmenlik (Milos), Kimolos, Sire (Syros), Nio (İos), Santorini ve çevre adalar", yer_id:"Nakşa", kisiler:"Barbaros Hayreddin Paşa",
  d:"1207'den beri Venedik vesâyetinde Latin dükleri tarafından yönetilen Nakşa Dükalığı, Barbaros Hayreddin Paşa'nın adalar seferiyle Osmanlı kontrolü altına girdi; Duka IV. Giovanni Crispo 11 Kasım 1537'de teslim olup yılda 5000 duka haracı kabul etti. Adanın statüsüne dokunulmadı; dükalık Osmanlı'ya tâbi olarak sürdü ve 1540 Osmanlı-Venedik antlaşmasıyla hâkimiyet hakkı resmen Osmanlılar'a devredildi.",
  kaynak:"TDV naksa AYNEN: 'Nakşa ve civarındaki adalar, 944-945 (1537-1538) yıllarında Barbaros Hayreddin Paşa'nın adalar seferiyle Osmanlı kontrolü altına girdi.' · '1540'taki Osmanlı-Venedik antlaşmasıyla hâkimiyet hakkı resmen Osmanlılar'a devredildi.' · 'Ancak adanın statüsüne dokunulmadı ve düklük Yasef Nasi'ye verildi (974/1566).' · GÜN: W. Miller, The Latins in the Levant (1908), s. 624-627 (archive.org cu31924028238297, okundu 31.12.2026): «on 11th November, Giovanni IV. surrendered»; yıllık 5000 duka, ilk yıl peşin" },

{ taraflar: ["osmanli"], kimlik:"m-016928", odak_yer:["Gümülcine","İskeçe"],"toprak":true,  onem:3, dunya:1, bolge_onem:2, puan_s:"v2", t:"1913-08-31", k:"siyaset", kapsam:"ic", etiket:["siyaset","konu-siyasi"],
  b:"Gümülcine merkezli Garbî Trakya Hükûmet-i Muvakkatesi ilân edildi",
  gun:"31 Ağustos 1913", yer:"Gümülcine, Batı Trakya", yer_id:"Gümülcine", kisiler:"Müderris Sâlih Efendi",
  d:"Bükreş Antlaşması (10 Ağustos 1913) Batı Trakya'yı Bulgaristan'a bırakınca bölgenin Türk halkı Gümülcine merkezli geçici bir hükümet ilân etti ve ertesi gün İskeçe de ele geçirildi; hükümet 25 Eylül 1913'te bağımsızlığını 'Garbî Trakya Hükûmet-i Müstakillesi' adıyla duyurdu. Büyük devletlerin müdahalesiyle Osmanlı hükümeti onu desteklemedi; 29 Eylül 1913 İstanbul Antlaşması Batı Trakya'yı Bulgarlar'a bıraktı ve hükümet 25 Ekim 1913'e kadar ancak elli yedi gün yaşadı.", ic_not:"Ad değişikliğinin günü 25 Eylül 1913: S. C. Sediroğlu, «Lozan Görüşmelerine Giden Süreçte ve Lozan’da Batı Trakya», Troyacademy 7/1 (2022) 17-46 (dergipark article-file/2021345, okundu 30.12.2026; Bıyıklıoğlu’na dayanır). TDV ilanı Dedeağaç’ın alınmasından sonraya koyar, gün vermez; Dedeağaç 2 Ekim 1913’te geçti (m-965003), sıra çelişkisi çelişki defterindedir · GEZI-OSMANLI11-3112",
  kaynak:"TDV bati-trakya AYNEN: '31 Ağustos 1913'te merkezi Gümülcine olmak üzere Garbî Trakya Hükûmet-i Muvakkatesi ilân edildi.' · '25 Ekim 1913'e kadar Bulgaristan'a teslimi şart koşulan Batı Trakya'da Garbî Trakya Hükûmet-i Müstakillesi varlığını ancak elli yedi gün sürdürebildi.'" },

{ kimlik:"m-014722", toprak:true, onem:2, dunya:1, bolge_onem:2, puan_s:"v2", bolge:1, t:"1814-02-04", k:"siyaset", kapsam:"dis", etiket:["siyaset", "konu-siyasi"], b:"Danzig'de Rus-Prusya ikili iktidarı sona erdi — Napolyon'un serbest şehri Prusya'ya döndü", gun:"4 Şubat 1814", yer:"Danzig (Gdańsk)", yer_id:"Gdansk", kisiler:"I. Aleksandr", d:"Tilsit barışıyla (9 Temmuz 1807) Prusya'dan ayrılıp Fransız koruması altında serbest şehir yapılan Danzig'i Napolyon'un kuvvetleri 1813 kuşatmasından sonra terk etti. 2 Ocak – 4 Şubat 1814 arasında şehirde Rus-Prusya ikili iktidarı sürdü; Çar Aleksandr'ın Danzig ve Vistül ağzını alma planından vazgeçmesiyle şehir Prusya idaresine geçti.", kaynak:"Gedanopedia (Encyklopedia Gdańska), 'WOLNE MIASTO GDAŃSK, 1807–1815' AYNEN: 'Po opuszczeniu przez wojska napoleońskie miasta na krótko, między 2 stycznia a 4 lutego 1814, doszło w nim do dwuwładzy.' · 'Sytuację wyjaśniło wycofanie się z końcem stycznia 1814 cara Aleksandra I z planów zajęcia przez Rosję Gdańska i ujścia Wisły.' · kuruluş: '… traktatów … francusko-pruskiego z 9 VII 1807 zawartych w Tylży …' · Gedanopedia (Hajduk)", taraflar:["osmanli", "danzig-serbest-sehri-1807", "prusya", "rusya"], odak_yer:["Gdansk"], ic_not_ikiz:"İKİZ4-0101: aynı olayı anlatan maddeler birleştirildi. «İkili iktidar sona erdi, şehir Prusya idaresine geçti» (m-026981, devletler.js, 1814-02-04)" },


{ kimlik:"m-014771", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] gün: Hertslet No. 14 (künyeden)","toprak":true,  onem:3, dunya:2, bolge_onem:3, puan_s:"v2", bolge:1, t:"1815-05-03", k:"siyaset", kapsam:"dis", etiket:["siyaset","diplomasi","konu-diplomasi"],
  b:"Viyana'da Krakov serbest, bağımsız ve tarafsız şehir ilân edildi",
  gun:"3 Mayıs 1815", ic_not_gun:"Gün Encyclopædia Britannica 1911'de YOK; künye krakow-serbest-sehri'nin kaynağından (Hertslet, The Map of Europe by Treaty, No. 14, '21st April / 3rd May 1815') — bu turda yeniden okunmadı.",
  yer:"Krakov", yer_id:"Krakov",
  d:"Viyana Kongresi'nde Rusya, Avusturya ve Prusya, Krakov şehrini çevresiyle birlikte üç devletin koruması altında serbest bir devlet yaptı; Viyana Nihai Senedi bu düzeni tescil etti.",
  kaynak:"P. Cichoń, 'The Free City of Kraków in the Regional Security Policies of its Neighbouring States', Krakowskie Studia z Historii Państwa i Prawa 12/4 (2019), s. 523-535, doi:10.4467/20844131KS.19.025.11643: Avusturya, Prusya ve Rusya'nın 'additional treaty signed on 3 May 1815' ile Krakov serbest, bağımsız ve tarafsız şehir oldu; Encyclopædia Britannica 1911, 'Cracow' (Wikisource) AYNEN: 'by the Final Act of the congress signed at Vienna in 1815, \"the town of Cracow, with its territory, is declared to be for ever a free, independent and strictly neutral city, under the protection of Russia, Austria and Prussia.\"' · gün: Hertslet No. 14" },


{ kimlik:"m-016451", toprak:true, onem:3, dunya:2, bolge_onem:3, puan_s:"v2", bolge:1, t:"1893-01-01", k:"fetih", kapsam:"dis", etiket:["askeri", "konu-askeri"], b:"Bornu, Râbih b. Zübeyr'in hâkimiyetine girdi", gun:"1893", ic_not_gun:"Kaynak yalnız YIL veriyor (§4).", yer:"Bornu (Kukava, Dikeo)", yer_id:"Dikva (Dikeo)", kisiler:"Râbih b. Zübeyr", d:"Bagirmi ve Vedây'ı sarsan Sudanlı savaş beyi Râbih b. Zübeyr, Ağustos 1893'te Lekarava'da Bornu ordusunu (Şehu Aşimi ve yeğeni Kyari) bozguna uğratıp Bornu'yu ele geçirdi; Kukawa yağmalanıp yıkıldı. Râbih 1896'ya kadar ülkenin tamamını alıp Dikeo'yu merkez edindi.", kaynak:"TDV bornu AYNEN: '… Bornu, Bagirmi Sultanı Râbih b. Zübeyir'in hâkimiyetine girdi (1893).' · '1896'ya kadar ülkenin tamamını ele geçiren ve Dikeo'yu merkez edinen Râbih 1900'de Fransız sömürge ordusu tarafından mağlûp edilerek öldürülünce yerine oğlu hâkimiyetini devam ettirmek istedi, fakat Fransızlar karşısında tutunamadı.' · J.E. Lavers, «The al-Kanimiyyin Shehus: A Working Chronology», Berichte des SFB 268, Bd. 2 (1993), s. 179-186, https://d-nb.info/1106135768/34 — «This engagement occurred well after the beginning of the rains, probably in August»", taraflar:["osmanli", "rabih", "kanem-bornu"], odak_yer:["Dikva"], ic_not_ikiz:"İKİZ4-0101: aynı olayı anlatan maddeler birleştirildi. önceki metin: «Bagirmi ve Vedây'ı sarsan Sudanlı savaş beyi Râbih b. Zübeyr Bornu'yu ele geçirdi; 1896'ya kadar ülkenin tamamını alıp Dikeo'yu merkez edindi.» ‖ «Râbih Bornu'yu ele geçirdi» (m-028395, devletler.js, 1893-01-01) ‖ «Râbih Ağustos 1893'te Lekarava'da Bornu ordusunu (Şehu Aşimi ve yeğeni Kyari) bozguna uğratır; Kukawa yağmalanıp yıkılır.» (m-028399, devletler.js, 1893-01-01) notu: BORC-0101 B-DUZELT-AFRIKA-METIN-0101-31: Ağustos 1893 'muhtemelen' diye teyitli; t yıl kalır. Britannica/Vikipedi kaynağı bununla değişmeli. / ODAK-3112: Kukawa yağmalandı" },

{ kimlik:"m-016601", toprak:true, onem:4, dunya:2, bolge_onem:3, puan_s:"v2", tur:"savas", bolge:1, t:"1900-04-22", k:"savas", kapsam:"dis", etiket:["savas", "konu-askeri"], b:"Râbih b. Zübeyr Fransızlara yenilip öldürüldü — Bornu'daki hâkimiyeti çözüldü", gun:"22 Nisan 1900 (Kusseri muharebesi)", ic_not_gun:"TDV yalnız YIL veriyor (bornu, cad). GÜN akademik: Marc Michel, Revue historique des Armées 218 (2000) 'la bataille de Kousséri, le 22 avril 1900' · A. Bangui, Journal des africanistes 74 (2004) 'à Kousseri, le 22 avril 1900'. 🔴 YER ÇELİŞKİSİ: TDV cad 'Dikoa’daki (Dikwa) savaşta esir düştü' der; akademik kaynaklar Kusseri — taraf seçilmedi, başlık yeri anmaz. Eski t 1900-01-01 yıl koduydu. KUTU-H1-1015", yer:"Bornu", yer_id:"Dikva (Dikeo)", kisiler:"Râbih b. Zübeyr", d:"Fransız sömürge ordusuna yenilen Râbih öldürüldü; oğlu hâkimiyeti sürdürmek istediyse de tutunamadı ve Bornu 1902'de Fransa, İngiltere ve Almanya arasında paylaşıldı.", kaynak:"TDV bornu AYNEN: '… Râbih 1900'de Fransız sömürge ordusu tarafından mağlûp edilerek öldürülünce yerine oğlu hâkimiyetini devam ettirmek istedi, fakat Fransızlar karşısında tutunamadı.' · TDV cad AYNEN: '… Dikoa'daki (Dikwa) savaşta esir düştü ve öldürüldü (1900).'", taraflar:["osmanli", "rabih", "fransa-cumhuriyet"], odak_yer:["Dikva"], ic_not_ikiz:"İKİZ7-0101: aynı olayı anlatan maddeler birleştirildi. «Kusseri'de Fransızlara yenilip öldürüldü» (m-028620, devletler.js, 1900-04-22)" },

];
