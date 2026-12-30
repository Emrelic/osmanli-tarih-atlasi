// =====================================================================
// DOĞU AFRİKA — DEVLET KRONOLOJİLERİ (ilk tur, 22 Ağustos 2026)
// Oturum: DOĞU AFRİKA KRONOLOJİ (eski ad: OPUS HAZIR KITA 55) · M-1055
// =====================================================================
// ⚠️ HENÜZ CANLI DEĞİL. index.html'e BAĞLANMADI — bağlamayı koordinatör
//    yapar (KRONOLOJI-SARTNAME.md §5). Bu dosya data/devletler.js'e
//    DOKUNMAZ; oradaki gömülü olayları içine alır, doğrular, ayrı yazar.
//
// ── KAPSANAN KÜNYELER (11) ────────────────────────────────────────
// Koordinatörün verdiği ALTI (ölçüldü, altısı da birebir tuttu):
//   habesistan         1270-01-01 → 1923-10-29   dizin 9   ömür 653
//   adal               1415-01-01 → 1887-01-06   dizin 4   ömür 472
//   svahili-sehirleri  1000-01-01 → 1698-12-13   dizin 3   ömür 698
//   somali             1500-01-01 → 1923-10-29   dizin 4   ömür 423
//   kaffa-kralligi     1390-01-01 → 1897-09-10   dizin 2   ömür 507
//   buganda            1300-01-01 → 1923-10-29   dizin 2   ömür 623
// Ben BEŞ künye daha ekledim (bolge:"dogu-afrika", başka oturumda değil):
//   evfat              1285-01-01 → 1415-01-01   dizin 3
//   makdisu-sultanligi 1281-01-01 → 1500-01-01   dizin 3
//   cimma-sultanligi   1830-01-01 → 1923-10-29   dizin 2
//   sidamo-kralliklari 1281-01-01 → 1897-01-01   dizin 1
//   vollayta-kralligi  1281-01-01 → 1894-01-17   dizin 1
// 🔴 NİÇİN: evfat 1415'te BİTİYOR, adal 1415'te BAŞLIYOR — İfat, Adal'ın
//    doğrudan selefidir. makdisu 1500'de bitiyor, somali 1500'de başlıyor.
//    Koordinatörün listesi zincirin İKİNCİ yarısıydı; ilk yarısı yoktu.
//
// ── KAPSAM DIŞI BIRAKILANLAR (gerekçeli, M-1065'te bildirildi) ─────
//   umman-zengibar (1698-1923) → ARABISTAN KRONOLOJİ oturumunun `umman`
//     zincirinin Afrika ucu. İki oturum aynı olaya yazarsa ayrışan
//     `dunya` puanı doğar ve denetimin 8. dalı öter.
//   merina (Madagaskar)        → kıta dışı ada, anakara zinciriyle olay
//     paylaşmıyor.
//   1698 SONRASI Svahili kıyısı yalnız `somali` künyesini ilgilendirdiği
//     ölçüde yazıldı (Makdişu/Berâve/Merkâ); Zengibar'ın kendi iç tarihi
//     YAZILMADI — o `umman-zengibar`ın.
//
// ── onem / dunya ─────────────────────────────────────────────────
// onem  BU KÜNYENİN kendi tarihi için ağırlık (künyeden künyeye değişir,
//       iyi/kötü skalası DEĞİL — bir devletin YIKILIŞI da onem:5'tir)
// dunya OLAYIN kendisine ait, HER DOSYADA AYNI olmak zorunda.
// 🔴 DEVRALINAN `dunya` PUANLARI — 48 dosya (4471 madde) node ile eval
//    edilip tarandı, var olan puanlar KULLANILDI, yeniden uydurulmadı:
//      1505-07-24 Kilve yağması        dunya:2  (kronoloji_portekiz.js)
//      1505-08-14 Mombasa yağması      dunya:2  (kronoloji_portekiz.js)
//      1541-04-10 Cristóvão da Gama    dunya:2  (kronoloji_portekiz.js)
//      1543-02-21 Ahmed Gran'ın ölümü  dunya:3  (kronoloji_portekiz.js)
//      1896-03-01 Adva                 dunya:3  (kronoloji_italya.js)
//      1372/1438/1441 Habeş-Memlük     dunya:2  (kronoloji_memluk.js)
//
// ── yer_id — ÖLÇÜLDÜ (girdi.yukle(), 2603 nokta, regex DEĞİL) ──────
// VAR ve KULLANILDI: Masavva · Sevâkin · Zeyla · Harar · Mogadişu ·
//   Mombasa · Malindi · Berbera · Bulhar · Aksum · Gondar · Sofala ·
//   Pate · Lamu · Berâve · Merka · İbrim · Sennar · Aden · Cidde ·
//   Süveyş · Tokar · Halâib · Aseb · Kısmâyû · Obbiya · Tacûra ·
//   Cibûtî · Mekdelâ · Metemma · Kerene · Ankober · Addis · Dire Dava ·
//   Cîcîga · Ogaden · Hargeysa · Taleh · Debre Tabor · Debre Berhan ·
//   "Kilwa Kisiwani (Kilve)" · "Zanzibar (Zengibar)" · "Mengo (Buganda)" ·
//   "Bonga (Kaffa)" · "Sodo (Vollayta)" · "Yirgalem (Sidamo)" ·
//   "Cimma (Jiren)"
// YOK — yer_id:"" bırakıldı, koordinatöre SAYIYLA bildirildi:
//   Adva/Adwa (1896 SAVAŞ ALANI — en önemli eksik) · Debârvâ · Arkiko ·
//   Dehlek adası · Aussa · Şimbra Kure · Wayna Daga · Enderta ·
//   Addi Karro · Şeleneko · Vebi (Webi) nehri · Fatagar · Obock (Ubûk)
//
// ── kaynak ────────────────────────────────────────────────────────
// Birincil TDV, gövdeleri CURL ile çekilip OKUNDU (özet değil, ham metin):
//   etiyopya · habes-eyaleti · harar · evfat · zeyla · ahmed-el-mucahid ·
//   makdisu · somali · kilve · mombasa · zengibar · uganda · masavva ·
//   dehlek · berbera
// ÖLÜ ÇIKAN sluglar (302, ölçüldü): habes · adal · sevakin · ibrim ·
//   kaffa · buganda · malindi · sofala · gondar · aksum · oromo · galla ·
//   menelik · tevodros · dahlak · ozdemir-pasa · ifat
//   ⇒ `habesistan` ve `ahmed-gran` CANLI ama YÖNLENDİRME maddesi:
//      gerçek gövdeler `etiyopya` ve `ahmed-el-mucahid`te.
//   ⇒ `dehlek` CANLI (aranan `dahlak` ölüydü) · `osman-pasa-ozdemiroglu`
//      CANLI (aranan `ozdemir-pasa` ölüydü) — §4'ün "ARA, varsayma".
// Vikipedi KULLANILMADI.
//
// 🔴 İKİ TDV MADDESİ ÇELİŞTİ — ölçüldü, hüküm verildi, gizlenmedi:
//   ① Masavva'ın fethi: `masavva` maddesi "2 Cemâziyelâhir 964 (2 Nisan
//      1557)" diyor, `harar` maddesi "12 Nisan 1557" diyor. HİCRÎ
//      KARŞILIĞI VEREN ihtisas maddesi esas alındı ⇒ 1557-04-02.
//   ② Harar maslahatgüzarlığı: `harar` 1911, `etiyopya` 1912 diyor.
//      İhtisas maddesi (`harar`) esas alındı ⇒ 1911.
//
// ⚠️ ÖLÇMEDİKLERİM (açıkça yazıyorum, §11 "ölçmediğini ölçmedim diye yaz"):
//   · `savaslar.js` ile çapraz kontrol YAPILMADI.
//   · Güneybatı krallıkları (Kaffa · Sidamo · Vollayta · Cimma) için TDV
//     TANECİKLİK BOŞLUĞU var (§4): TDV Etiyopya'yı görüyor ama bu
//     krallıklar özelinde konuşmuyor. O maddeler AKADEMİK kaynakla ve
//     `kaynak:` alanında AÇIKÇA işaretlenerek yazıldı.
// =====================================================================

window.KRONOLOJI_DOGU_AFRIKA = [

// ══════════════════════════════════════════════════════════════════
// I. EVFÂT (İFAT) EMİRLİĞİ — 1285-1415
//    Habeşistan'daki ilk büyük müslüman güç; Adal'ın doğrudan selefi
// ══════════════════════════════════════════════════════════════════

{ taraflar: ["ifat-sultanligi"], kimlik:"m-007723","toprak":true,  t:"1285-01-01", b:"Ali b. Ömer Veleşma', Şüve Emirliği'ni ilhak ederek Evfât Emirliği'ni kurdu", tur:"kurulus", onem:5, dunya:2, kapsam:"ic", yer_id:"",
  etiket:["hanedan","kurulus","konu-siyasi","konu-hanedan"],
  d:"Ömer Veleşma'nın oğlu Ali, Harar'ın kuzeybatısındaki Şüve (Shoa) Emirliği'ni topraklarına katarak Evfât Emirliği'ni kurdu. Şüve, Emevî baskısından kaçan Mahzûmîlerin 896'da kurduğu ve Afrika'daki ilk müslüman devlet sayılan yapıydı; onun ortadan kalkmasıyla bölgenin İslâm siyasî ağırlığı Veleşma hânedanına geçti.",
  kaynak:"TDV `evfat`: \"Yerine geçen oğlu Ali Şüve'yi de topraklarına katarak Evfât Emirliği'ni kurdu (684/1285)\" · TDV `etiyopya`: \"Afrika'daki ilk müslüman devlet olan Şüve Emirliği'ni kurdular (896); bu küçük devlet 1280-1285 yılları arasında Evfât Emirliği tarafından ortadan kaldırılmıştır\"", yer_id:"Ankober", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [celiski]: celiski: TDV kurucu olarak Ömer'in oğlu Ali'yi ve 1285'i verir; UNESCO GHA IV (Tamrat) Ifat'ın yükselişini Umar Walasma'nın kendi hükümdarlığına bağlar ve «1285» yılını vermez. İkinci bağımsız kaynak (Tamrat 1972 Church and State) okunamadı. 1285 = 684 H (hicrî 684 = 1285-86) ile uyumlu ama kurucu adı/yılı tek kaynaklı (TDV); gün yok, yalnız yıl. [k2: UNESCO General History of Africa IV (ed. D. T. Niane, UNESCO/Heinemann 1984); tam metin tarama: https://archive.org/download/j.f.adeajayigeneralhistoryofafricavolum/General%20History%20of%20Africa%20IV_djvu.txt (Taddesse Tamrat, Boynuz bölümü, s.434-435: Ifat, Umar Walasma döneminde (Yikunno-Amlak'ın çağdaşı, 1270-85) en önemli Müslüman prensliğe dönüşmüştü; Umar'ın torunu Hakedin)] ÖNERİ (uygulanmadı, karar KASA/Emre): alan: ic_not — «kurucu: TDV Ali b. Ömer (1285); Tamrat/GHA IV Umar Walasma dönemi (≤1285) — çelişki beyanı»; başlık için kurucu adı kaynakta belirsiz." },

{ kimlik:"m-007878","toprak":false,  taraflar:["evfat"], t:"1300-01-01", b:"Sabrüddin Muhammed'in Evfât tahtına çıkışı", tur:"hukumdar", onem:4, dunya:1, kapsam:"ic", yer_id:"",
  etiket:["hanedan","konu-hanedan"],
  d:"Veleşma hânedanından Sabrüddin Muhammed tahta çıktı ve emirliği uzun süre idare etti. Onun dönemi Evfât'ın Zeyla' limanı üzerinden yürüttüğü kara ve deniz ticaretinin zirvesidir.",
  kaynak:"TDV `evfat`: \"Son olarak Sabrüddin Muhammed tahta çıktı (700/1300-1301) ve emirliği uzun süre idare etti\"", yer_id:"Ankober" },

{ kimlik:"m-007884","toprak":false,  taraflar:["evfat"], t:"1300-01-02", b:"Evfât'ın kervan yolları üzerindeki tekeli ve altı tâbi sultanlık", tur:"ekonomi", onem:4, dunya:2, kapsam:"ic", yer_id:"Zeyla",
  etiket:["ticaret","idari","konu-idari","konu-ekonomi"],
  d:"Evfât, Habeşistan yaylasını Zeyla' limanına bağlayan kervan yollarını denetliyor, bölgenin kara ve deniz ticaretine hâkim oluyordu. Emirliğin nüfuzu altında Dâvaro, Erâbînî, Hedye, Şerhâ, Bâlî ve Dâre adlı altı müslüman sultanlık daha vardı.",
  kaynak:"TDV `evfat`: Zeyla‘ limanına giden ticaret yollarını elinde tutuyor ... Dâvaro, Erâbînî, Hedye, Şerhâ, Bâlî, Dâre" },

{ kimlik:"m-008156","toprak":false,  odak_yer:["Zeyla","Ankober"], taraflar:["evfat"], t:"1328-01-01", b:"Evfât sultanı Habeş kralına yenildi ve esir düştü", tur:"savas", onem:5, dunya:2, kapsam:"dis", yer_id:"",
  etiket:["askeri","toprak-kayip","konu-askeri"],
  d:"728 (1328) yılında yapılan şiddetli bir meydan savaşında Evfât sultanı mağlûp oldu ve Habeş kralının eline esir düştü. Bu yenilgi, emirliğin bağımsız bir güç olmaktan çıkıp Habeş krallığına tâbi hâle gelişinin başlangıcıdır.",
  kaynak:"TDV `evfat`: \"728 (1328) yılında yapılan şiddetli savaşta Evfât sultanı mağlûp oldu ve esir düştü\"", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [teyit]: çift teyit: TDV `evfat` + Orwin (Encyclopedia of African History): 1328, sultan esir. Tamrat (UNESCO GHA IV) aynı sultanın savaşta öldürüldüğünü ve tarihi «1332'den birkaç yıl önce» verir — çelişki. 1328 yılı iki kaynakta; gün/ay hiçbirinde yok (yalnız yıl). Tam metin okundu. Konvansiyon: mîlâdî yıl; Hicrî 728 ≈ 1327-28 ile uyumlu; Etiyopya takvimi çevirisi gerekmedi. [k2: Orwin, «Ethiopia: Muslim States, Awash Valley», Encyclopedia of African History (2005), s.491-492: «in 1328 tensions finally erupted into war … The Walasma ruler of Ifat, Haqq ad-Din, was taken prisoner» · KARŞIT: Tamrat, GHA IV ch.17: sultan Hakedin savaşta «killed», yıl «some years before 1332» · https://archive.org/download/j.f.adeajayigeneralhistoryofafricavolum/Encyclopedia%20of%20African%20History_djvu.txt] ÖNERİ (uygulanmadı, karar KASA/Emre): alan: ic_not — Tamrat (öldürüldü; tarih «1332 öncesi») çelişki beyanı." },

{ taraflar: ["habesistan", "ifat-sultanligi"], kimlik:"m-008200","toprak":true,  t:"1332-01-01", b:"Amda Sion Zeyla' limanını ve Evfât topraklarının büyük kısmını aldı", tur:"toprak", onem:5, dunya:3, kapsam:"dis", yer_id:"Zeyla",
  etiket:["askeri","toprak-kayip","konu-askeri"],
  d:"Negus Amda Sion (Gabra Maskal, 1312-1344) müslümanlara saldırarak Zeyla' ile Evfât topraklarının büyük bir kısmını ele geçirdi. Bölgenin İslâm emirliklerini denize bağlayan tek büyük liman böylece hıristiyan krallığın eline geçti; Amda Sion dönemi Etiyopya'da İslâmiyet'in en çok zayıfladığı devirdir.",
  kaynak:"TDV `harar`: \"negus Amda Sion'un (1312-1344) 1332 yılında müslümanlara saldırarak Zeyla‘ ve Evfât topraklarının büyük bir kısmını ele geçirdiği\" · TDV `etiyopya`: \"Zeyla‘ı (1332) ... kaybettiler\"", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [teyit]: 1332 seferleri iki kaynakta (TDV + EAH) teyitli; ancak «Zeyla' limanının alınması» ayrıntısı EAH'te yok, yalnız TDV'de — o kısım tek kaynaklı. Tamrat seferin kronolojisini kesin vermez (GHA IV: «exact chronology not known»). Yalnız yıl. Etiyopya takvimi çevirisi gerekmedi. Tam metin okundu. [k2: Orwin, «Ethiopia: Muslim States, Awash Valley», Encyclopedia of African History (2005), s.491-493: «Conflict again erupted in 1332 … The campaigns of 1332 represented a major victory for Amda Tsiyon» · Tamrat, GHA IV ch.17 (1984): Ifat seferi, «some years before 1332» + Amde-Siyon'un Körfez-Awash zincirine hâkimiyeti] ÖNERİ (uygulanmadı, karar KASA/Emre): alan: ic_not — Zeyla' ayrıntısı «yalnız TDV» notu." },

{ kimlik:"m-008201","toprak":false,  taraflar:["evfat"], t:"1332-01-02", b:"Evfât emirlerinin Memlük Sultanı Nâsır Muhammed'e yardım heyeti", tur:"diplomasi", onem:4, dunya:2, kapsam:"dis", yer_id:"Cidde",
  etiket:["ittifak","diplomasi","konu-diplomasi"],
  d:"Zeyla' kaybedilince Evfât emirleri 1332-1338 yılları arasında Mısır'daki Memlük Sultanı Muhammed b. Kalavun'a heyetler göndererek yardım istediler. Habeş krallığına karşı İslâm dünyasından destek arayışının ilk kaydedilmiş örneğidir; Kızıldeniz'in iki yakasını birbirine bağlayan bu siyaset yüzyıllarca sürecektir.",
  kaynak:"TDV `evfat`: \"Evfât emirleri, 1332-1338 yıllarında Mısır'daki Memlük Sultanı Muhammed b. Kalavun'dan yardım istediler\"" },

{ kimlik:"m-008458","toprak":false,  odak_yer:["Zeyla","Harar","Ankober"], taraflar:["evfat"], t:"1350-01-01", b:"Ömerî'nin kaydettiği yedi müslüman emirlik ve aralarındaki bölünme", tur:"idari", onem:3, dunya:1, kapsam:"ic", yer_id:"",
  etiket:["idari","din","konu-idari","konu-din"],
  d:"İbn Fazlullah el-Ömerî (ö. 1361), Etiyopya'nın doğu ve güneydoğusunda Evfât, Davâro, Bâlî, Hadbe, Şerhâ, Arâbabnî ve Dârâ adlı yedi müslüman emirlik bulunduğunu, meliklerinin Etiyopya kralı tarafından tayin edildiğini ve farklı mezheplere sahip bu emirliklerin birbiriyle çekiştiğini yazar. Bölünme, Habeş üstünlüğünün asıl sebebidir.",
  kaynak:"TDV `etiyopya`: \"melikleri Etiyopya kralı tarafından tayin edilen Evfât, Davâro, Bâlî, Hadbe, Şerhâ, Arâbabnî, Dârâ adında yedi emirlik vardı\"", kapsam_genis:true },

{ kimlik:"m-008694","toprak":false,  odak_yer:["Aksum","Lalibela"], taraflar:["evfat"], t:"1372-01-01", b:"Nevaya Krestos Memlük kervanlarına Habeş sınırını kapattı", tur:"ekonomi", onem:3, dunya:2, kapsam:"dis", yer_id:"",
  etiket:["ticaret","diplomasi","konu-diplomasi","konu-ekonomi"],
  d:"1372-1382 arasında hüküm süren Habeş kralı Nevaya Krestos, Mısır kafilelerinin Etiyopya sınırından içeri girmesini yasakladı. Kızıldeniz ticaretinin iç Afrika ayağını kesen bu karar, Memlük-Habeş ilişkilerinin uzun gerilim döneminin başlangıcıdır.",
  kaynak:"TDV `etiyopya`: \"1372-1382 yıllarında hüküm süren Nevaya Krestos Mısır kafilelerini Etiyopya sınırlarından içeri sokmamıştır\" · dunya puanı kronoloji_memluk.js 1372-01-01 kaydından devralındı", kapsam_genis:true },

{ kimlik:"m-008723","toprak":false,  taraflar:["evfat"], t:"1376-01-01", b:"Evfât'ta taht kavgası ve II. Hakkuddin'in bağımsızlık iddiası", tur:"isyan", onem:4, dunya:1, kapsam:"ic", yer_id:"",
  etiket:["hanedan","isyan","konu-isyan","konu-hanedan"],
  d:"Evfât tahtına sahip olmak isteyenler arasında çıkan iç savaş, kendisinin Habeşlilerden bağımsız olduğunu iddia eden II. Hakkuddin'in tahtı ele geçirmesiyle sonuçlandı. Tâbiiyetten çıkma denemesi emirliğin son büyük siyasî hamlesidir.",
  kaynak:"TDV `evfat`: \"1376 yılında Evfât tahtına sahip olmak isteyenler arasında meydana gelen iç savaş ... II. Hakkuddin\"", yer_id:"Ankober", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [teyit]: çift teyit: TDV `evfat` + Encyclopedia of African History (Orwin): 1376 yılı, II. Hakkuddin isyanı. Yalnız yıl; gün yok. Etiyopya takvimi çevirisi gerekmedi. Tam metin okundu. [k2: Orwin, «Ethiopia: Muslim States, Awash Valley», Encyclopedia of African History (2005), s.492: «In 1376 Ifat rebelled yet again, first under the leadership of Haqq ad-Din II and then under Sa'd ad-Din II» · https://archive.org/download/j.f.adeajayigeneralhistoryofafricavolum/Encyclopedia%20of%20African%20History_djvu.txt]" },

{ taraflar: ["ifat-sultanligi", "habesistan"], kimlik:"m-008856","toprak":false,  t:"1386-01-01", b:"II. Hakkuddin Habeş kralına yenilerek öldürüldü", tur:"savas", onem:4, dunya:1, kapsam:"dis", yer_id:"",
  etiket:["askeri","hanedan","konu-askeri","konu-kisiler","konu-hanedan"],
  d:"Bağımsızlık iddiasını sürdüren Hakkuddin, Habeş kralıyla giriştiği savaşta yenildi ve öldürüldü. Evfât'ın bağımsızlık denemesi böylece kapandı; hânedan bir nesil daha direnecek ama merkezini koruyamayacaktır.",
  kaynak:"TDV `evfat`: \"Ancak Hakkuddin 1386 yılında Habeş kralıyla giriştiği savaşta yenildi ve öldürüldü\"" },

{ kimlik:"m-009022","toprak":true,  taraflar:["evfat"], t:"1397-01-01", b:"Dehlek adasının Habeşistan'a bağlanması", tur:"toprak", onem:3, dunya:2, kapsam:"dis", yer_id:"",
  etiket:["toprak-kayip","ticaret","konu-askeri","konu-ekonomi"],
  d:"İbn Mismâr yönetimindeki Dehlek adası 1397'den sonra Habeşistan'a bağlandı. Kızıldeniz'in Afrika yakasındaki en eski müslüman yerleşimlerinden biri olan takımada böylece hıristiyan krallığın denetimine girdi.", ic_not_d:"Dehlek atlasta yerleşim noktası olarak KAYITLI DEĞİL — yer_id boş bırakıldı.",
  kaynak:"TDV `etiyopya`: \"1397'den sonra İbn Mismâr yönetimindeki Dehlek adası da Habeşistan'a bağlanmış\"", yer_id:"Dahlak" },

{ kimlik:"m-009131","toprak":false,  taraflar:["evfat"], t:"1403-01-01", b:"Sultan II. Sa'deddin Zeyla'a sığındı", tur:"savas", onem:4, dunya:1, kapsam:"dis", yer_id:"Zeyla",
  etiket:["askeri","goc","konu-askeri","konu-demografi"],
  d:"Habeş Kralı I. David'in baskısı karşısında Evfât sultanı II. Sa'deddin, hânedanın eski limanı Zeyla'a çekildi. Emirliğin yayla toprakları fiilen elden çıkmış, direniş bir sahil kalesine sıkışmıştı.",
  kaynak:"TDV `zeyla`: \"Sa'deddin 1403'te Habeş Kralı I. David'den kaçarak Zeyla'a sığındı\"" },

{ taraflar: ["ifat-sultanligi", "habesistan"], kimlik:"m-009295","toprak":true,  t:"1415-01-01", b:"II. Sa'deddin Zeyla' adasında öldürüldü — Evfât Emirliği sona erdi", tur:"yikilis", onem:5, dunya:2, kapsam:"dis", yer_id:"Zeyla",
  etiket:["hanedan","toprak-kayip","konu-askeri","konu-siyasi","konu-kisiler","konu-hanedan"],
  d:"Zeyla' adasına sığınan son Evfât sultanı Sa'deddin orada kıstırılıp öldürüldü ve emirlik dağıldı. Veleşma hânedanının hayatta kalan üyeleri doğuya çekilerek Adal Sultanlığı'nı kuracak; İfat'ın davası bir asır sonra Ahmed el-Mücâhid'in cihadıyla yeniden dirilecektir.",
  kaynak:"TDV `evfat`: \"Sâdeddin Zeyla‘ adasına sığındıysa da orada kıstırılıp öldürüldü (1415)\" · TDV `evfat`: Adal Emirliği Evfât'ın yerini aldı", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [teyit]: çift teyit: TDV `evfat` + Encyclopedia of African History: 1415, Zeyla'da öldürülme, İfat sonu/Adal'ın doğuşu. Yalnız yıl (t=1415-01-01 yer tutucu). Not: EAH Adal'ın «yeni başkenti Dakar (sic)» der; atlasın Adal başkentleri (Zeyla→Harar 1520) ayrı kaynaklıdır, bu maddeyi etkilemez. Tam metin okundu. [k2: Orwin, «Ethiopia: Muslim States, Awash Valley», Encyclopedia of African History (2005), s.492: «Sa'd ad-Din II, who was eventually forced to take refuge at Zeyla where he was killed in 1415. This event marked the end of Ifat and the emergence of Adal» · https://archive.org/download/j.f.adeajayigeneralhistoryofafricavolum/Encyclopedia%20of%20African%20History_djvu.txt]" },

// ══════════════════════════════════════════════════════════════════
// II. ADAL SULTANLIĞI ve HARAR EMİRLİĞİ — 1415-1887
//    Ahmed el-Mücâhid'in cihadı · Osmanlı ittifakı · Oromo çöküşü
// ══════════════════════════════════════════════════════════════════

{ kimlik:"m-009299","toprak":true,  taraflar:["adal"], t:"1415-01-02", b:"Adal Sultanlığı Evfât'ın yerini aldı", tur:"kurulus", onem:5, dunya:2, kapsam:"ic", yer_id:"",
  etiket:["hanedan","kurulus","konu-siyasi","konu-hanedan"],
  d:"Evfât'ın yıkılışının ardından Veleşma hânedanı doğuya, Adal bölgesine çekilerek yeni bir sultanlık kurdu. Merkez önce Zeyla' civarındaydı; devlet İfat'ın Habeş krallığıyla hesabını bir asır sonra kapatacaktır.",
  kaynak:"TDV `evfat`: Adal Emirliği Evfât'ın yerini aldı · TDV `harar`: \"burada kurulan ilk müslüman devlet Evfât Emirliği'dir (1285-1415)\"", yer_id:"Zeyla" },

{ kimlik:"m-010081", taraflar:["adal"], t:"1480-01-01", b:"Emîr Mahfûz'un Adal genişlemesini başlatması", tur:"savas", onem:5, dunya:2, kapsam:"dis", yer_id:"Zeyla",
  etiket:["askeri","toprak","konu-askeri"],
  d:"Zeyla' valisi Emîr Mahfûz 1480'den itibaren Adal hâkimiyetini ve yayılma hareketini sürdürdü; Habeş yaylasına yıllık akınlar düzenledi. Bu akınlar Ahmed el-Mücâhid'in cihadının doğrudan hazırlığıdır.",
  kaynak:"TDV `etiyopya`: \"Zeyla‘ Valisi Emîr Mahfûz'un 1480'den itibaren sürdürdüğü Adel hâkimiyeti ve yayılma hareketi\"" },

{ kimlik:"m-010461","toprak":false,  taraflar:["adal"], t:"1508-01-01", b:"Lebna Dengel'in tahta çıkışı ve Adal akınlarının durdurulması", tur:"hukumdar", onem:4, dunya:1, kapsam:"dis", yer_id:"",
  etiket:["hanedan","askeri","konu-askeri","konu-hanedan"],
  d:"Habeş kralı Lebna Dengel (II. David, 1508-1540) Emîr Mahfûz'un yayılmasını durdurdu. Onun uzun saltanatı Habeşistan'ın en geniş sınırlarından Ahmed el-Mücâhid önündeki çöküşe kadar uzanır.",
  kaynak:"TDV `etiyopya`: \"Etiyopya Kralı Lebna Dengel (II. David, 1508-1540) tarafından durduruldu\"", yer_id:"Aksum", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [teyit]: çift teyit: TDV + UNESCO GHA V (Haberland) + EAH: Lebna Dengel 1508-1540. Yalnız yıl (1508-01-01 yer tutucu). Uyarı: maddenin «Adal akınlarını durdurdu» yorumu Haberland ile örtüşmez — GHA V onu «zayıf imparator… başlangıçta Chercher'de başarılı savaşlar» diye anlatır; «durdurulması» ifadesi TDV'ye ait. Etiyopya takvimi çevirisi gerekmedi. Tam metin okundu. [k2: Haberland, «The Horn of Africa», UNESCO General History of Africa V (ed. B. A. Ogot, 1992), ch.24, s.703-749: «Emperor Lebna Dengel (1508-40)» · Orwin, «Ethiopia: Portuguese and, Sixteenth-Seventeenth Centuries», Encyclopedia of African History (2005), s.500: «Emperor Lebna Dengel of Ethiopia (1508-1540)» · https://archive.org/download/j.f.adeajayigeneralhistoryofafricavolum/Africa%20V_djvu.txt] ÖNERİ (uygulanmadı, karar KASA/Emre): alan: b/d — «Adal akınlarının durdurulması» TDV atıflı yorum; asıl olgu yalnız tahta çıkış 1508." },

{ kimlik:"m-010699","toprak":false,  taraflar:["adal"], t:"1520-01-01", b:"Adal başkentinin Zeyla'dan Harar'a taşınması", tur:"idari", onem:5, dunya:2, kapsam:"ic", yer_id:"Harar",
  etiket:["idari","sehircilik","konu-idari","konu-imar"],
  d:"Sultan Ebû Bekir b. Muhammed b. Ezhereddin, 926 (1520) yılında sultanlığın merkezini deniz kıyısındaki Zeyla'dan iç bölgedeki Harar'a taşıdı ve Denkalî ile Somali halklarının desteğini sağladı. Başkentin sahilden yaylanın eşiğine kayması, Adal'ı Portekiz donanmasının menzilinden çıkardığı gibi cihad için gereken insan gücünü de yanına aldı.",
  kaynak:"TDV `harar`: \"Ezhereddin tarafından 926'da (1520) Harar'a taşınması ve Denkalî, Somali halklarının desteğini sağlamasından sonradır\" · TDV `etiyopya`: \"1521'de Adel Sultanı Ebû Bekir\"" },

{ kimlik:"m-010432","toprak":false,  odak_yer:["Zeyla"], taraflar:["adal"], t:"1506-01-01", b:"Ahmed el-Mücâhid'in (Ahmed Gran) doğumu", tur:"hukumdar", onem:5, dunya:2, kapsam:"ic", yer_id:"",
  etiket:["hanedan","konu-kisiler","konu-hanedan"],
  d:"Habeş kaynaklarında Gran (solak) lakabıyla anılan Ahmed b. İbrâhim el-Gāzî'nin Abad Emirliği'nin Hubat bölgesinde 1506'da doğduğu rivayet edilir. Doğu Afrika tarihinin en geniş İslâm fetih hareketini o yönetecektir.",
  kaynak:"TDV `ahmed-el-mucahid`: \"Abad Emirliği'nin Hubat bölgesinde 1506'da doğduğu rivayet edilmektedir\"" },

{ kimlik:"m-010833","toprak":false,  taraflar:["adal"], t:"1527-01-01", b:"Ahmed el-Mücâhid Habeşistan Krallığı'na cihad açtı", tur:"savas", onem:5, dunya:3, kapsam:"dis", yer_id:"Harar",
  etiket:["askeri","din","konu-askeri","konu-din"],
  d:"Emîr olduktan sonra devlet idaresinde büyük değişiklikler yapan Ahmed el-Mücâhid, Habeş Meliki Lebna Dengel'e vergi vermeyi reddetti ve 1527'den itibaren Habeşistan Krallığı'na karşı cihad açtı. Aynı yıl Etiyopyalıların bir saldırısını başarıyla göğüsledi; on altı yıl sürecek fetih böyle başladı.",
  kaynak:"TDV `ahmed-el-mucahid`: \"emîr olduktan sonra devlet idaresinde büyük değişiklikler yaptı ve 1527'den itibaren de Habeşistan Krallığı'na karşı cihad açtı\" · TDV `etiyopya`: \"Ahmed el-Mücâhid (Ahmed Gran) Etiyopyalılar'ın bir saldırısını başarıyla göğüsledi (1527)\"", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [teyit]: çift teyit (yaklaşık): TDV + Tamrat «c.1527»; EAH ise Ahmed'in Adal'ın fiilî önderi olduğu yılı 1526, Habeşistan'ı istilâ yılını 1529 verir. Yani «1527» aralıkta kalıyor ama kaynaklar arasında 1526-1529 kayması var; madde yalnız yıl düzeyinde ve «c.» ile okunmalı. Gün/ay yok. Konu savaş olgusudur (dini yorum yazılmadı). Etiyopya takvimi çevirisi gerekmedi. [k2: Tamrat, GHA IV (1984), ch.17: «sixteenth-century djihad of Imam Ibn Ibrahim (c. 1527-43), also known as Gragn» · KARŞIT/EK: Reid, «Ethiopia: Shoan Plateau…», Encyclopedia of African History (2005), s.497: Ahmad «became effective leader of Adal in 1526 … Invading the kingdom in 1529» · https://archive.org/stream/j.f.adeajayigeneralhistoryofafricavolum/General%20History%20of%20Africa%20IV_djvu.txt] ÖNERİ (uygulanmadı, karar KASA/Emre): alan: ic_not — «c.1527 (TDV, Tamrat); EAH: liderlik 1526, istilâ 1529» beyanı." },

{ taraflar: ["habesistan", "adal"], kimlik:"m-010865","toprak":false,  t:"1529-03-09", b:"Şimbra Kure Muharebesi — Habeş ordusunun bozguna uğratılması", tur:"savas", onem:5, dunya:3, kapsam:"dis", yer_id:"",
  etiket:["askeri","toprak","konu-askeri"],
  d:"Ahmed el-Mücâhid, Lebna Dengel'in seferber ettiği kalabalık Habeş ordusunu Şimbra Kure'de yenilgiye uğrattı. Bu zafer yaylayı Adal kuvvetlerine açtı ve ertesi yıl başlayacak eyalet eyalet fethin kapısını araladı.", ic_not_d:"Savaş alanı atlasta yerleşim olarak KAYITLI DEĞİL.",
  kaynak:"R. S. Whiteway, The Portuguese Expedition to Abyssinia in 1541-1543 (Hakluyt Society 1902), Giriş, https://archive.org/stream/portugueseexped00bermgoog/portugueseexped00bermgoog_djvu.txt (19.12.2026 okundu). Kaynağın verdiği: 7 veya 9 Mart 1529 (Etiyopya kaynakları; Müslüman kaynaklar 'Mart başı')", yer_kon:[8.75,38.98], ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [teyit]: çift teyit YALNIZ YIL: UNESCO GHA V + Shillington Enc.; konvansiyon: yalnız mîlâdî yıl; [yalnız yıl teyitli; gün teyitsiz]. t=1529-03-09 gününü kaynaklar vermez; k1 notu da günün atlas künyesinden geldiğini söylüyor (atlas referans değildir). Gün: okunmadı. [k2: UNESCO General History of Africa V (ed. B. A. Ogot, UNESCO/Heinemann 1992); tam metin tarama: https://archive.org/download/j.f.adeajayigeneralhistoryofafricavolum/Africa%20V_djvu.txt (Ch.24 Etiyopya: «the battle of Sembera Kure (1529) ... the Ethiopian empire lost ... a whole army») · Shillington (ed.), Encyclopedia of African History, 3 cilt (Fitzroy Dearborn, 2005); tam metin tarama: https://archive.org/download/j.f.adeajayigeneralhistoryofafricavolum/Encyclopedia%20of%20African%20History_djvu.txt (Adal: Ibrahim, Ahmad ibn, Conflict with Ethiopia 1526-1543: «Far more extensive operations began in 1529 when ... Lebna Dengel ... suffered a major defeat in battle»)] ÖNERİ (uygulanmadı, karar KASA/Emre): alan: t — gün dayanaksız; ya 1529-01-01 + «[yalnız yıl teyitli; gün teyitsiz]» ya da gün için akademik kaynak (Alvares/Tamrat) bulunana dek sınıra bağlı değilse YYYY-01-01 (teyit kampanyası kuralı)." },

{ kimlik:"m-010881","toprak":true,  odak_yer:["Ankober","Harar"], taraflar:["adal"], t:"1530-01-01", b:"Fatagar ve Evfât bölgelerinin fethi", tur:"toprak", onem:5, dunya:2, kapsam:"dis", yer_id:"",
  etiket:["askeri","toprak","konu-askeri"],
  d:"Ahmed el-Mücâhid 1530'da Fatagar ve Evfât bölgelerini ele geçirdi. Bir asır önce yıkılan İfat Emirliği'nin toprakları böylece müslüman idaresine döndü; fetih artık akın değil kalıcı ilhak niteliği kazandı.",
  kaynak:"TDV `ahmed-el-mucahid`: \"1530'da Fatagar ve Evfât bölgelerini ... ele geçirdi\"", odak_kimlik:["adal"], kapsam_genis:true },

{ kimlik:"m-010889","toprak":true,  odak_yer:["Ankober","Addis"], taraflar:["adal"], t:"1531-01-01", b:"Davâro ve Şüve eyaletlerinin fethi", tur:"toprak", onem:5, dunya:2, kapsam:"dis", yer_id:"",
  etiket:["askeri","toprak","konu-askeri","konu-idari"],
  d:"Ahmed el-Mücâhid 1531'de Davâro ve Şüve (Shoa) eyaletlerini aldı. Bu iki eyalet Habeş krallığının güney kanadını oluşturuyordu; kaybı, kralın başkentini savunmasız bıraktı.",
  kaynak:"TDV `ahmed-el-mucahid`: \"1531'de Davâro ve Şüve (Shoa) eyaletlerini\"", odak_kimlik:["adal"], kapsam_genis:true },

{ kimlik:"m-010891","toprak":true,  taraflar:["adal"], t:"1531-01-02", b:"Başkent Aksum'un ele geçirilmesi", tur:"toprak", onem:5, dunya:3, kapsam:"dis", yer_id:"Aksum",
  etiket:["askeri","toprak","din","konu-askeri","konu-din"],
  d:"Habeşistan'ın kadîm başkenti ve krallığın dinî merkezi Aksum, Adal kuvvetlerince alındı; ardından Tigre, Madra, Gojam ve Nûbe toprakları ele geçirilerek Sevarî ile Semin'de hâkimiyet kuruldu. Süleymanî hânedanının meşruiyetini dayandırdığı şehrin düşüşü, savaşın sembolik dönüm noktasıdır.",
  kaynak:"TDV `etiyopya`: \"1531'de başşehir Aksum'un ele geçirilmesinden sonra da Tigre, Madra, Gojam ve Nûbe toprakları alındı; ardından Sevarî ve Semin'de hâkimiyet kuruldu\"", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [celiski]: ÇELİŞKİ: madde TDV `etiyopya`'ya dayanır (1531 Aksum); aynı TDV `ahmed-el-mucahid` maddesi Tigre'nin fethini 1535'e koyar (maddenin kendi m-010955 kaydı). UNESCO GHA V ve EAH'te Aksum'un 1531'de alındığı yazmıyor (okunan metinlerde Aksum olayı hiç geçmiyor). Yani TDV iç tutarsız, ikinci akademik kaynak teyit etmiyor → 1531 tarihi teyitsiz. Gün (1531-01-02) yer tutucu. Hakemli karar için başka kaynak (Tamrat, Church and State; Pankhurst) okunmalı. Konu savaş olgusu; dini yorum yazılmadı. Etiyopya takvimi çevirisi yok. [k2: TDV `ahmed-el-mucahid` (aynı ansiklopedinin öteki maddesi): «1535'te de Tigre topraklarını ele geçirdi» (Aksum Tigre'dedir); Orwin/Reid, Encyclopedia of African History (2005), s.497-498: istilâ 1529'da başlar, Lebna Dengel 1535'te Portekiz'den yardım ister — Aksum'un düşüşü anılmaz] ÖNERİ (uygulanmadı, karar KASA/Emre): alan: ic_not — «TDV etiyopya 1531 / TDV ahmed-el-mucahid Tigre 1535: iç çelişki; ikinci akademik kaynak yok»; t teyit çıkana dek değişmez, sınıra bağlıysa Değişmez 2 kontrolü." },

{ kimlik:"m-010897","toprak":true,  odak_yer:["Lalibela","Debre Tabor"], taraflar:["adal"], t:"1532-01-01", b:"Amhare ve Lasta'nın fethi", tur:"toprak", onem:4, dunya:2, kapsam:"dis", yer_id:"",
  etiket:["askeri","toprak","konu-askeri"],
  d:"Ahmed el-Mücâhid 1532'de Amhare ve Lasta bölgelerini aldı. Krallığın çekirdek Amhara toprakları da elden çıkınca Lebna Dengel dağlara sığınmak zorunda kaldı.",
  kaynak:"TDV `ahmed-el-mucahid`: \"bir yıl sonra Amhare ve Lasta'yı\"", odak_kimlik:["adal"], kapsam_genis:true },

{ kimlik:"m-010955","toprak":true,  odak_yer:["Aksum","Arkîko"], taraflar:["adal"], t:"1535-01-01", b:"Tigre topraklarının fethi ve Lebna Dengel'in Portekiz'den yardım istemesi", tur:"toprak", onem:5, dunya:3, kapsam:"dis", yer_id:"",
  etiket:["askeri","toprak","diplomasi","konu-askeri","konu-diplomasi"],
  d:"1535'te Tigre topraklarının da alınmasıyla İslâm, Etiyopya'da siyasî bakımdan en geniş yayılımına ulaştı. Topraklarının büyük kısmını ve başkentini kaybederek içerilere çekilen Lebna Dengel, Portekiz kralından yardım istedi; savaş böylece bölgesel olmaktan çıkıp Osmanlı-Portekiz çekişmesinin bir cephesi hâline geldi.",
  kaynak:"TDV `ahmed-el-mucahid`: \"1535'te de Tigre topraklarını ele geçirdi\" · TDV `etiyopya`: \"içerilere çekilen Lebna Dengel Portekiz kralından yardım istedi (1535)\"", odak_kimlik:["adal"], kapsam_genis:true },

{ kimlik:"m-010848","toprak":false,  taraflar:["adal"], t:"1528-01-01", b:"Portekiz donanması Zeyla' ve Berberâ'yı yağmaladı", tur:"savas", onem:4, dunya:2, kapsam:"dis", yer_id:"Zeyla",
  etiket:["askeri","ticaret","konu-askeri","konu-ekonomi"],
  d:"Habeşlerin çağrısı üzerine bölgeye gelen Portekizliler Adal'ın iki liman şehri Zeyla' ile Berberâ'yı yağmaladılar; Zeyla' iskelesi 1517'deki tahribatın ardından ikinci kez yıkıldı. Amaç cihadın deniz üzerinden beslenmesini kesmekti.",
  kaynak:"TDV `zeyla`: \"1517'de Kızıldeniz'e giren Portekiz donanması geri dönerken Zeyla‘ İskelesi'ni tahrip etti. 1528'de de aynı tahribat tekrarlandı\" · TDV `berbera`: \"Habeşler'in yardıma çağırması üzerine bölgeye gelen Portekizliler 1528'de Berberâ'yı yağmaladılar\"" },

{ kimlik:"m-011064","toprak":false,  taraflar:["adal"], t:"1541-01-01", b:"Portekiz'in 400-500 kişilik ateşli silâhlı yardımı Habeş ordusuna ulaştı", tur:"ittifak", onem:5, dunya:3, kapsam:"dis", yer_id:"Masavva",
  etiket:["askeri","ittifak","konu-askeri","konu-diplomasi"],
  d:"Habeş kralının çağrısı üzerine gelen 400-500 kişilik Portekiz kuvveti Masavva'a çıktı; Habeş ordusu böylece ateşli silâh desteği kazandı. Portekizliler geldiğinde Lebna Dengel ölmüş, yerine oğlu Galawdeos (Claudius) geçmişti.",
  kaynak:"TDV `ahmed-el-mucahid`: \"1541 yılında gelen 400-500 kişilik bir askerî yardımla Habeş ordusu ateşli silâh desteği de kazanmış oldu\" · TDV `etiyopya`: \"Portekizliler 1541'de kuvvetlerini Masavva‘a gönderdiklerinde Lebna Dengel ölmüş, yerine oğlu Galawdeos (Claudius) geçmişti\"", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [teyit]: çift teyit: TDV + EAH (Darkwah; Reid) : 1541, ~400 silâhlı Portekizli. Uyarı: EAH seferin «1540'ta gönderildiğini», 1541'de savaşların başladığını yazar; TDV'nin «400-500» aralığı ile EAH'in «yaklaşık 400» farkı küçük. Yer (Masavva) TDV'den; EAH'te okunmadı. Yalnız yıl. Etiyopya takvimi çevirisi gerekmedi. [k2: Darkwah, «Ethiopia: Portuguese and, Sixteenth-Seventeenth Centuries», Encyclopedia of African History (2005), s.500: «military expedition … approximately 400 armed troops … In two engagements in 1541» · Reid, aynı eser s.497: Portuguese contingent; Haberland, GHA V ch.24: «only in 1541, by which time Lebna Dengel had died … Galawdewos» · https://archive.org/download/j.f.adeajayigeneralhistoryofafricavolum/Encyclopedia%20of%20African%20History_djvu.txt]" },

{ kimlik:"m-011083","toprak":false,  taraflar:["adal"], t:"1542-01-01", b:"Osmanlı-Adal ittifakı: Yemen Beylerbeyi Mustafa Paşa'nın yardım kuvveti", tur:"ittifak", onem:5, dunya:3, kapsam:"dis", yer_id:"Berbera",
  etiket:["askeri","ittifak","konu-askeri","konu-diplomasi"],
  d:"Portekiz desteğiyle güçlenen Habeşliler karşısında İmam Ahmed Osmanlılardan asker ve teçhizat istedi ve isteğinin kabulüyle bir ittifak kuruldu. Yemen Beylerbeyi Mustafa Paşa kumandasında gönderilen kuvvet Portekizlilere ağır bir yenilgi tattırdı; Osmanlı Devleti bölgeyle böylece ilgilenmeye başladı.",
  kaynak:"TDV `berbera`: \"1542'de Yemen Beylerbeyi Mustafa Paşa kumandasında bir ordunun İmam Ahmed'in yardımına gönderilmesiyle Portekizliler ağır bir yenilgiye uğratıldılar ve böylece Osmanlı Devleti bu bölge ile ilgilenmeye başlamış oldu\"" },

{ kimlik:"m-011086","toprak":false,  odak_yer:["Zeyla"], taraflar:["adal"], t:"1542-08-28", b:"Ahmed el-Mücâhid, Habeş-Portekiz ordusunu bozguna uğrattı", tur:"savas", onem:5, dunya:3, kapsam:"dis", yer_id:"",
  etiket:["askeri","konu-askeri"],
  d:"Osmanlıdan aldığı top ve tüfekçi desteğiyle Ahmed el-Mücâhid, 28 Ağustos 1542'de Habeş krallık ordusunu ve yanındaki Portekiz kuvvetlerini büyük bir bozguna uğrattı. Cristóvão da Gama'nın kuvveti dağıtıldı; bu, cihadın son büyük zaferidir.",
  kaynak:"TDV `ahmed-el-mucahid`: \"28 Ağustos 1542'de Habeş krallık ordusu ile Portekiz kuvvetlerini büyük bir bozguna uğrattı\"", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [celiski]: TDV ahmed-el-mucahid 28 Ağustos 1542 der; Whiteway (1902, Giriş, Wofla bölümü) Müslüman taarruzu için \"28 veya 30 Ağustos (anlatımlar ayrışıyor)\" yazar. İkinci bağımsız kaynak 28'i dışlamıyor ama kesinlemiyor: çift teyit YOK. Üçüncü kaynak (Castanhoso/Correa/Couto/Paez karşılaştırması) yapılmadı; hakemli karar kuralı gereği TDV günü (28) kalır. [k2: Whiteway (ed.), The Portuguese Expedition to Abyssinia in 1541-1543 as narrated by Castanhoso, Hakluyt Society, Londra 1902, Giriş (https://archive.org/details/portugueseexpedi00whitrich) (Wofla muharebesi; \"August 28th or 30th (accounts differ)\")] ÖNERİ (uygulanmadı, karar KASA/Emre): Alan değişikliği yok; ic_not'a \"28/30 Ağu ihtilafı (Whiteway 1902)\" beyanı eklenmesi önerilir." },

{ taraflar: ["habesistan", "adal"], kimlik:"m-011099","toprak":false,  t:"1543-02-21", b:"Wayna Daga Muharebesi — Ahmed el-Mücâhid öldürüldü, istilâ çöktü", tur:"savas", onem:5, dunya:3, kapsam:"dis", yer_id:"",
  etiket:["askeri","toprak-kayip","hanedan","konu-askeri","konu-kisiler","konu-hanedan"],
  d:"Habeşistan'ın geri kalanını da almak isteyen Ahmed el-Mücâhid, ordusunu yeterince takviye etmeden giriştiği ikinci savaşta Tana gölü civarındaki Woina Daga'da yenildi ve hayatını kaybetti. Ölümü, on altı yıllık fethi bir yıl içinde geri aldırdı ve Habeşistan'da İslâmiyet'in siyasî yayılışını kalıcı olarak durdurdu.", ic_not_d:"Savaş alanı atlasta yerleşim olarak KAYITLI DEĞİL.",
  kaynak:"TDV `etiyopya`: \"Tana gölü civarında yaptığı Woina Daga savaşında yenildi ve hayatını kaybetti (21 Şubat 1543)\" · dunya puanı kronoloji_portekiz.js 1543-02-21 kaydından devralındı", yer_kon:[12.283,37.45], ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [teyit]: çift teyit YIL+AY: GHA V Şubat 1543 (Tana Gölü doğusu, imamın ölümü) + Shillington Enc. (1543); gün 21 yalnız TDV (+atlas içi Portekiz kaydı): ikinci akademik kaynakta gün okunmadı. Konvansiyon: Jülyen/Gregoryen farkı kaynaklarda belirtilmiyor; Habeş seferi 1582 öncesi, gün çevrilmez. [k2: UNESCO General History of Africa V (ed. B. A. Ogot, UNESCO/Heinemann 1992); tam metin tarama: https://archive.org/download/j.f.adeajayigeneralhistoryofafricavolum/Africa%20V_djvu.txt (Ch.24: «in February 1543, the Muslim army was destroyed on the plateau to the east of Lake Tana. The imam was killed by a Portuguese bullet») · Shillington (ed.), Encyclopedia of African History, 3 cilt (Fitzroy Dearborn, 2005); tam metin tarama: https://archive.org/download/j.f.adeajayigeneralhistoryofafricavolum/Encyclopedia%20of%20African%20History_djvu.txt (Adal: Ibrahim, Ahmad ibn ...1526-1543)]" },

{ kimlik:"m-011100","toprak":true,  taraflar:["adal"], t:"1543-02-22", b:"Adal Sultanlığı'nın dağılması, müslüman varlığının sahile çekilmesi", tur:"yikilis", onem:5, dunya:2, kapsam:"ic", yer_id:"Harar",
  etiket:["toprak-kayip","din","konu-askeri","konu-siyasi","konu-din"],
  d:"Ahmed el-Mücâhid'in öldürülmesiyle Adal Sultanlığı'nın yayla hâkimiyeti çöktü ve müslümanlar varlıklarını Somali kıyılarında, Makdişu ile Zeyla'da sürdürdüler. Devletin kalan gövdesi Harar merkezli bir emirliğe dönüştü.",
  kaynak:"TDV `somali`: \"1543 yılında Habeşliler'in Portekizliler'den destek alıp Ahmed el-Mücâhid'i öldürmeleri neticesinde Adel Sultanlığı'nın yıkılmasının ardından müslümanlar Somali kıyılarında Makdişu ve Zeyla'da varlıklarını sürdürdüler\"", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [duzeltme]: TDV somali yalnız 1543 yılını verir (gün yok). Whiteway (1902) Wayna Daga muharebesini ve İmam Ahmed'in ölümünü 21 Şubat 1543 verir; atlas 22 Şubat. Okunan tek gün kaynağı 21'i gösteriyor; ikinci bağımsız teyit okunmadı. \"Dağılma\" tek günde olmaz: gün olarak Ahmed'in ölüm günü kullanılabilir. [yalnız yıl teyitli; 21 Şub tek kaynak]. [k2: Whiteway (ed.), The Portuguese Expedition to Abyssinia in 1541-1543 as narrated by Castanhoso, Hakluyt Society, Londra 1902, Giriş (https://archive.org/details/portugueseexpedi00whitrich) (Wayna Daga muharebesi: \"On the 21st February, 1543 ... shot the Imam Ahmad\")] ÖNERİ (uygulanmadı, karar KASA/Emre): t: 1543-02-22 -> 1543-02-21 (Whiteway 1902: Wayna Daga/Ahmed'in ölümü); madde ve varsa d/v kırılması birlikte taşınır. Beyan: \"gün: Ahmed'in ölüm günü; Adal çöküşü süreçtir\"." },

{ kimlik:"m-011179","toprak":false,  taraflar:["adal"], t:"1550-01-01", b:"Harar Habeş melikinin baskınına uğradı, Emîr Nûr ilk savaşını kaybetti", tur:"savas", onem:4, dunya:1, kapsam:"dis", yer_id:"Harar",
  etiket:["askeri","konu-askeri"],
  d:"Ahmed el-Mücâhid'in halefi Emîr Nûr b. Mücâhid'in verdiği ilk savaş yenilgiyle sonuçlandı ve Harar da 1550'de Habeş melikinin baskınına uğradı. Emîr Nûr bunun üzerine şehri surla çevirme işine girişecektir.",
  kaynak:"TDV `harar`: \"Ancak verdiği ilk savaş yenilgiyle sona erdiği gibi Harar da 1550'de Habeş melikinin baskınına uğradı\"" },

{ kimlik:"m-011192","toprak":false,  taraflar:["adal"], t:"1551-01-01", b:"Emîr Nûr'un Harar surlarını yaptırması", tur:"mimari", onem:4, dunya:1, kapsam:"ic", yer_id:"Harar",
  etiket:["mimari","sehircilik","imar","konu-imar"],
  d:"Sâhibü'l-fethi's-sânî unvanını taşıyan Emîr Nûr b. Mücâhid, Habeş baskınlarına karşı şehri koruyacak Harar surlarını (Cegol) yeniden inşa ettirdi. Bugün de ayakta olan bu sur, Doğu Afrika'daki en tanınmış İslâm şehir tahkimatıdır.",
  kaynak:"TDV `harar`: Nûr b. el-Mücâhid (Sâhibü'l-fethi's-sânî) zamanında şehrin surları yeniden yapıldı — TDV surların yapım YILINI vermiyor, tarih Emîr Nûr'un 1550 baskınından sonraki ilk yıla konuldu, GÜN UYDURULMADI" },

{ kimlik:"m-011252","toprak":true,  taraflar:["adal"], t:"1554-01-01", b:"Emîr Nûr'un yeniden cihad ilânı ve kaybedilen yerlerin geri alınması", tur:"savas", onem:4, dunya:1, kapsam:"dis", yer_id:"Harar",
  etiket:["askeri","toprak","din","konu-askeri","konu-din"],
  d:"Emîr Nûr 1554'te yeniden cihad başlattı ve Adal'ın kaybettiği yerleri geri aldı. Harar Emirliği kısa bir toparlanma dönemi yaşadı.",
  kaynak:"TDV `harar`: \"1554'te yeniden başlattığı cihad neticesinde kaybettiği yerleri geri aldı\"" },

{ kimlik:"m-011356","toprak":false,  taraflar:["adal"], t:"1559-01-01", b:"Fatagar zaferi — Habeş Meliki Galawdeos öldürüldü", tur:"savas", onem:5, dunya:2, kapsam:"dis", yer_id:"",
  etiket:["askeri","konu-askeri","konu-kisiler"],
  d:"Emîr Nûr 1559'da Fatagar'a saldırarak Melik Galawdeos'un (Claudius) ölümüyle sonuçlanan büyük bir zafer elde etti. Ahmed el-Mücâhid'i yenen kralın ölümü, Harar Emirliği'nin son askerî başarısıdır.",
  kaynak:"TDV `harar`: \"1559'da Fatagar'a saldırarak Melik Galawdeos'un (Claudius) ölümüyle sonuçlanan büyük bir zafer elde etti\"", yer_kon:[8.75,39] },

{ kimlik:"m-011471","toprak":false,  taraflar:["adal"], t:"1567-01-01", b:"Oromo akınlarının yeniden başlaması ve Emîr Nûr'un tifüsten ölümü", tur:"hukumdar", onem:5, dunya:1, kapsam:"ic", yer_id:"Harar",
  etiket:["hanedan","goc","salgin","konu-kisiler","konu-hanedan","konu-demografi","afet","afet-salgin"],
  d:"1567'de Oromo (Galla) akınları yeniden başladı; Emîr Nûr bunları engellemek için sefer hazırlığındayken tifüsten öldü. Onun ölümüyle emirlik hem askerî hem hânedan istikrarını kaybetti ve göçebe baskısı karşısında savunmasız kaldı.",
  kaynak:"TDV `harar`: \"1567'de yeniden başlayan Oromo akınlarını engellemek için bir yıl sonra tekrar sefere çıktı\" · TDV `harar`: Emîr Nûr'un tifüsten ölümü 1567" },

{ kimlik:"m-011503","toprak":false,  taraflar:["adal"], t:"1569-01-01", b:"Harar'da hızlı emîr değişimleri — Osman, Talha ve Muhammed", tur:"hukumdar", onem:3, dunya:1, kapsam:"ic", yer_id:"Harar",
  etiket:["hanedan","konu-hanedan"],
  d:"Emîr Nûr'dan sonra Oromolarla anlaşan eski âzatlısı Osman, ardından Vezir Abbas'ın oğlu Talha (1569) ve Muhammed b. Nâsır emîr oldu. Kısa süren saltanatlar, emirliğin göçebe baskısı altında merkezî otoritesini yitirdiğini gösterir.",
  kaynak:"TDV `harar`: \"Emîr Nûr'dan sonra yerine Oromolar'la anlaşan eski âzatlısı Osman, Vezir Abbas'ın oğlu Talha (1569) ve Muhammed b. Nâsır\"" },

{ taraflar: ["adal", "habesistan"], kimlik:"m-011622","toprak":false,  t:"1577-01-01", b:"Vebi nehri bozgunu — Harar Emirliği'nin ileri gelenleri öldürüldü", tur:"savas", onem:5, dunya:1, kapsam:"dis", yer_id:"",
  etiket:["askeri","hanedan","konu-askeri","konu-kisiler","konu-hanedan"],
  d:"Habeş Meliki Sartsa Dengel'in kuzeyde Osmanlılarla, güneyde muhalifleriyle uğraşmasını fırsat bilen Emîr Muhammed cihad ilân etti; fakat 1577'de Vebi (Webi) nehri kıyılarında yaptığı savaşta yenildi ve kendisiyle birlikte Harar Emirliği'nin bütün ileri gelenleri öldürüldü.", ic_not_d:"Savaş alanı atlasta yerleşim olarak KAYITLI DEĞİL.",
  kaynak:"TDV `harar`: \"1577'de Webi nehri kıyılarında yaptığı savaşta yenildi ve kendisiyle birlikte Harar Emirliği'nin bütün ileri gelenleri öldürüldü\"" },

{ kimlik:"m-011623","toprak":true,  taraflar:["adal"], t:"1577-01-02", b:"Merkezin Aussa'ya nakli ve Harar Sultanlığı'nın Galla göçebelerince yıkılışı", tur:"yikilis", onem:5, dunya:2, kapsam:"ic", yer_id:"",
  etiket:["goc","idari","konu-siyasi","konu-idari","konu-demografi"],
  d:"Merkezi Denkalî çölündeki Aussa'ya nakledilen Harar Sultanlığı, Galla (Oromo) göçebeleri tarafından yıkıldı. Doğu Afrika'nın en güçlü İslâm devleti böylece bir çöl vahasına sığınmış bir imamlığa dönüştü.", ic_not_d:"Aussa atlasta yerleşim olarak KAYITLI DEĞİL.",
  kaynak:"TDV `etiyopya`: \"merkezi Denkalî çölündeki Aussa'ya nakledilen Harar Sultanlığı da Galla göçebeleri tarafından yıkıldı (1577)\"", yer_id:"Asâyita (Avsa)" },

{ kimlik:"m-012480","toprak":true,  taraflar:["adal"], t:"1647-01-01", b:"Harar'ın yeniden bağımsız emirlik oluşu", tur:"kurulus", onem:5, dunya:1, kapsam:"ic", yer_id:"Harar",
  etiket:["idari","hanedan","konu-siyasi","konu-idari","konu-hanedan"],
  d:"Dâvûd'un Aussa imamı olmasıyla, Oromoların idaresindeki toprakların ortasında kalan Harar tekrar bağımsız bir emirlik hâline geldi. Emirlik, 1887'de Habeşler tarafından işgal edilinceye kadar iki asır boyunca varlığını sürdürecektir.",
  kaynak:"TDV `harar`: \"Dâvûd Aussa imamı olunca Oromolar'ın idaresindeki toprakların ortasında yer alan Harar tekrar bağımsız bir emirlik haline geldi ve 1887 yılında Habeşler tarafından işgal edilinceye kadar varlığını sürdürdü\"" },

{ kimlik:"m-015602","toprak":true,  taraflar:["adal"], t:"1856-01-01", b:"Muhammed Abdüşşekûr'ün Harar'ı ele geçirmesi ve ticaretin canlanması", tur:"hukumdar", onem:4, dunya:1, kapsam:"ic", yer_id:"Harar",
  etiket:["hanedan","ticaret","konu-hanedan","konu-ekonomi"],
  d:"Emîr Muhammed Abdüşşekûr, Oromoların desteğiyle 1856'da Harar'ı Nûr hânedanının son temsilcisinden aldı ve şehrin ticarî hayatını canlandırdı. Harar kahvesi ve kervan ticareti bu dönemde yeniden bölgesel önem kazandı.",
  kaynak:"TDV `harar`: \"Emîr Muhammed Abdüşşekûr, Oromolar'ın desteğiyle 1856'da Harar'ı Nûr hânedanının son temsilcisi olan Ahmed b. ... aldı\"" },

{ kimlik:"m-016079","toprak":true,  taraflar:["adal"], t:"1875-10-11", b:"Harar'ın Mısır Hidivliği'ne teslimi ve emîrin öldürülmesi", tur:"toprak", onem:5, dunya:2, kapsam:"dis", yer_id:"Harar",
  etiket:["askeri","idari","konu-askeri","konu-idari","konu-kisiler"],
  d:"Mısır Hidivi İsmâil Paşa'nın ordusu Osmanlı güney siyasetinin yeni temsilcisi olarak Habeşistan'a ilerlerken Harar şehri halk tarafından Muhammed Raûf Paşa'ya teslim edildi. Servete düşkünlüğü yüzünden tebaasının bağlılığını kaybetmiş olan emîr, birkaç gün sonra Mısırlı bir asker tarafından namaz kılarken öldürüldü.",
  kaynak:"TDV `harar`: \"Harar şehri halk tarafından Muhammed Raûf Paşa'ya teslim edildi (11 Ekim); emîr, birkaç gün sonra Mısırlı bir asker tarafından namaz kılarken öldürüldü\"" },

{ kimlik:"m-016328","toprak":true,  taraflar:["adal"], t:"1885-05-20", b:"Mısır kuvvetlerinin Harar'dan çekilmesi ve Emîr Abdullah'ın tayini", tur:"idari", onem:4, dunya:1, kapsam:"dis", yer_id:"Harar",
  etiket:["idari","konu-idari"],
  d:"Harar'da on yıl kalan Mısırlılar, buranın gelirinin giderini karşılamaması ve denize uzaklığı gibi sebeplerle 20 Mayıs 1885'te çekildiler; Emîr Muhammed'in oğlu Abdullah Ali Abdüşşekûr'ü emîr tayin edip ellerindeki silâhları ve bazı görevlileri ona devrettiler. Emirlik iki yıl daha bağımsız kalacaktır.",
  kaynak:"TDV `harar`: \"20 Mayıs 1885 tarihinde Emîr Muhammed'in oğlu Abdullah Ali Abdüşşekûr'ü Harar emîri tayin edip ellerindeki silâhları ve bazı görevlileri ona devrederek geri çekildiler\"" },

{ kimlik:"m-016351","toprak":false,  taraflar:["adal"], t:"1886-11-01", b:"Habeş ordusunun 20.000 askerle Harar üzerine yürümesi", tur:"savas", onem:5, dunya:2, kapsam:"dis", yer_id:"Harar",
  etiket:["askeri","konu-askeri"],
  d:"Cildessa'daki İtalyan birliğine yapılan saldırıda bazı askerlerin öldürülmesi ve Şava'daki (Adisababa) İtalyan danışmanın meliki kışkırtması üzerine Habeş ordusu 20.000 askerle Harar üzerine yürüdü. Avrupa müdahalesinin Habeş genişlemesini nasıl yönlendirdiğinin açık bir örneğidir.",
  kaynak:"TDV `harar`: \"Habeş ordusu 20.000 askerle şehrin üzerine yürüdü (Kasım 1886)\"" },

{ taraflar: ["habesistan"], kimlik:"m-016357","toprak":true,  t:"1887-01-07", b:"Şeleneko Muharebesi — Harar Emirliği'nin sonu", tur:"savas", onem:5, dunya:2, kapsam:"dis", yer_id:"Harar",
  etiket:["askeri","toprak-kayip","konu-askeri"],
  d:"Cihad ilân eden Emîr Abdullah 5000 kişiyle 7 Ocak 1887 günü Habeşleri Şeleneko'da karşıladı; yenileceğini anlayınca güney Harar'daki Ogaden bölgesine kaçtı. II. Menelik şehri ilhak etti ve Adal-Harar zincirinin 472 yıllık siyasî varlığı sona erdi.", ic_not_d:"Şeleneko atlasta yerleşim olarak KAYITLI DEĞİL.",
  kaynak:"TDV `harar`: \"Cihad ilân eden Emîr Abdullah 5000 kişiyle 7 Ocak 1887 günü Habeşler'i Şeleneko'da karşıladı\"" },

{ taraflar: ["osmanli", "habesistan"], kimlik:"m-016788","toprak":false,  t:"1911-01-01", b:"Harar'da Osmanlı maslahatgüzarlığının açılması", tur:"diplomasi", onem:3, dunya:1, kapsam:"dis", yer_id:"Harar",
  etiket:["diplomasi","din","konu-diplomasi","konu-din"],
  d:"Osmanlı Devleti ile Habeşistan arasında dâimî siyasî ilişkiler kurulduktan sonra Harar'da bir Osmanlı maslahatgüzarlığı açıldı; amaç bölgedeki müslümanların hukukunu gözetmekti.", ic_not_d:"(⚠️ TDV `etiyopya` maddesi bu tarihi 1912 verir; ihtisas maddesi olan `harar` esas alındı.)",
  kaynak:"TDV `harar`: \"1911'de Osmanlı Devleti ile Habeşistan arasındaki dâimî siyasî ilişkiler kurulduktan sonra Harar'da Osmanlı maslahatgüzarlığı açıldı\"" },

{ taraflar: ["osmanli", "habesistan"], kimlik:"m-016890","toprak":false,  t:"1913-01-01", b:"Osmanlı temsilciliğinin Harar'dan Adisababa'ya nakli", tur:"diplomasi", onem:2, dunya:1, kapsam:"dis", yer_id:"Addis",
  etiket:["diplomasi","konu-diplomasi"],
  d:"Önemli konuların Harar'dan takibinin zorluğu göz önünde tutularak Necib Hâc Efendi'nin yerine tayin edilen Ahmed Mazhar Bey'le birlikte temsilcilik Adisababa'ya nakledildi. Osmanlı'nın Doğu Afrika'daki son diplomatik varlığı artık Habeş başkentindedir.",
  kaynak:"TDV `harar`: \"Necib Hâc Efendi'nin yerine tayin edilen Ahmed Mazhar Bey'le birlikte temsilcilik Adisababa'ya nakledildi (1913)\"" },

// ══════════════════════════════════════════════════════════════════
// III. HABEŞİSTAN İMPARATORLUĞU — 1270-1923
//    Süleymanî hânedanı · Osmanlı Habeş Eyaleti · Gondar · Zemene
//    Mesafint · Tewodros-Yohannes-Menelik · İtalyan meselesi
// ══════════════════════════════════════════════════════════════════

{ taraflar: ["habesistan"], kimlik:"m-007489","toprak":true,  t:"1270-01-01", b:"Yekuno Amlak Zagwe hânedanına son verip Süleymanî hânedanını yeniden kurdu", tur:"kurulus", onem:5, dunya:2, kapsam:"ic", yer_id:"Aksum",
  etiket:["hanedan","kurulus","din","konu-siyasi","konu-hanedan","konu-din"],
  d:"1137'den beri hüküm süren Zagwe hânedanına son veren Yekuno Amlak, kendisini Hz. Süleyman ile Sebe melikesinin soyundan sayan Süleymanî hânedanını yeniden kurdu. Bu meşruiyet iddiası, krallığın 1974'e kadar süren siyasî kimliğinin temelidir.",
  kaynak:"TDV `etiyopya`: \"Etiyopya Krallığı'nı 1137'den 1270'e kadar Zague ... yönetmiştir\" · TDV `etiyopya`: \"Aksum'da oturan kralların Hz. Süleyman ve Sebe melikesinin çocukları Menelik'in soyundan geldikleri ifade edilir\"", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [teyit]: çift teyit: TDV `etiyopya` + Tamrat (UNESCO GHA IV, ch.17) + Reid (Encyclopedia of African History, s.494-495); konvansiyon: yalnız mîlâdî yıl, gün yok (kaynaklar 1270 yılı verir; Yekuno Amlak ayaklanması c.1268'de başlamış, son Zagwe kralı 1270'te öldürülmüş); Etiyopya (Ge'ez) takvimi çevirisi gerekmedi. Uyarı: maddenin d: metnindeki «1137'den beri» TDV'nin geleneksel tarihidir; Encyclopedia of African History Zagwe başlangıcını «c.1150 (Etiyopya geleneğine göre 1137)» verir; 1137 'gün-kesin' değil geleneksel tarih olarak beyan edilmeli. Doğrulama tam metin üzerinden (arşiv.org OCR tarama), arama özetinden değil. [k2: Taddesse Tamrat, «The Horn of Africa: the Solomonids in Ethiopia and the states of the Horn of Africa», UNESCO General History of Africa IV (ed. D. T. Niane, UNESCO/Heinemann 1984), ch.17, s.423 vd.: «passed from the hands of the Zagwe to those of the Solomonid dynasty in 1270» · Reid, «Ethiopia: Zagwe Dynasty, 1150-1270», Encyclopedia of African History (ed. K. Shillington, Fitzroy Dearborn 2005), s.493-495 · tarama metin: https://archive.org/stream/j.f.adeajayigeneralhistoryofafricavolum/General%20History%20of%20Africa%20IV_djvu.txt ve https://archive.org/download/j.f.adeajayigeneralhistoryofafricavolum/Encyclopedia%20of%20African%20History_djvu.txt] ÖNERİ (uygulanmadı, karar KASA/Emre): alan: ic_not — yalnız yıl teyitli (1270); Zagwe başlangıcı 1137 geleneksel / c.1150 akademik beyanı eklensin." },

{ kimlik:"m-008006","toprak":false,  taraflar:["habesistan"], t:"1312-01-01", b:"Amda Sion dönemi başladı — Etiyopya'da İslâmiyet'in zayıfladığı devir", tur:"hukumdar", onem:5, dunya:2, kapsam:"ic", yer_id:"",
  etiket:["hanedan","din","konu-hanedan","konu-din"],
  d:"Amda Sion (Gabra Maskal, 1312-1344) tahta çıktı. Onun dönemi, Habeş krallığının çevresindeki müslüman emirlikleri tâbi kıldığı ve Etiyopya'da İslâmiyet'in siyasî bakımdan en çok zayıfladığı devirdir.",
  kaynak:"TDV `etiyopya`: \"Amda Sion (Gabra Maskal) dönemi (1312-1344) Etiyopya'da İslâmiyet'in zayıfladığı devirdir\"", yer_id:"Aksum", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [teyit]: 1312 başlangıcı iki bağımsız kaynakta (TDV + Encyclopedia of African History) var; Tamrat (UNESCO GHA IV, ch.17) aynı hükümdarı 1314-44 verir. Hakemli karar: TDV günü/yılı 1312 iki kaynakta kalır, ancak çelişki beyan edilmeli: Tamrat 1314. Bitiş yılı da kaynaklarda farklı (TDV 1344, EAH 1342, Tamrat 1344). Gün/ay hiçbir kaynakta yok → yalnız yıl. Etiyopya takvimi çevirisi yapılmadı (kaynaklar mîlâdî). Tam metin okundu. [k2: Orwin, «Ethiopia: Solomonid Dynasty, 1270-1550» ve «Ethiopia: Muslim States, Awash Valley», Encyclopedia of African History (Shillington ed., 2005), s.491-496: «Amda Tsiyon (1312-1342)» · KARŞIT: Tamrat, GHA IV (1984), ch.17: «Amde-Siyon (1314-44)» · https://archive.org/download/j.f.adeajayigeneralhistoryofafricavolum/Encyclopedia%20of%20African%20History_djvu.txt] ÖNERİ (uygulanmadı, karar KASA/Emre): alan: ic_not — «1312 (TDV+EAH); Tamrat 1314» çelişki beyanı; t değişmez." },

{ kimlik:"m-008795","toprak":false,  taraflar:["habesistan"], t:"1382-01-01", b:"Kral David'in tahta çıkışı ve Memlüklerle ilişkilerin düzelmesi", tur:"diplomasi", onem:3, dunya:2, kapsam:"dis", yer_id:"",
  etiket:["diplomasi","ticaret","konu-diplomasi","konu-hanedan","konu-ekonomi"],
  d:"Nevaya Krestos'un ardından tahta çıkan kardeşi David (1382-1411) döneminde, Memlük Hükümdarı el-Melikü'z-Zâhir Berkuk'un saltanatıyla (1390-1399) Mısır-Habeş ilişkileri düzeldi. Kapalı kervan yolları yeniden işlemeye başladı.",
  kaynak:"TDV `etiyopya`: \"tahta çıkan kardeşi David ile (1382-1411) Memlük Hükümdarı el-Melikü'z-Zâhir Berkuk'un zamanında (1390-1399) Mısır-Habeş ilişkilerinin iyi olduğu anlaşılmaktadır\"", yer_id:"Aksum", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [celiski]: TDV tahta çıkışı 1382 (saltanat 1382-1411) verir; Tamrat (UNESCO GHA IV) 1380-1412 verir. İkinci akademik kaynak bulunamadı (EAH vermiyor) → hakemli karar için üçüncü kaynak gerekir; eşitlikte TDV kalır. Berkuk'un saltanatının (1390-1399) David dönemine denk geldiği iddiası her iki kaynakla uyumludur. Yalnız yıl; gün yok. Tam metin okundu. Etiyopya takvimi çevirisi gerekmedi. [k2: Tamrat, GHA IV (1984), ch.17: «Seyfe-Ar'ad's son, Dawit (1380-1412)» ve Newaya Krestos'tan sonra gelen Dawit; Encyclopedia of African History bu hükümdarın tahta çıkış yılını vermez · https://archive.org/stream/j.f.adeajayigeneralhistoryofafricavolum/General%20History%20of%20Africa%20IV_djvu.txt] ÖNERİ (uygulanmadı, karar KASA/Emre): alan: ic_not — «TDV 1382; Tamrat (UNESCO GHA IV) 1380» çelişki beyanı; t değişmez (eşitlikte TDV)." },

{ kimlik:"m-009506","toprak":false,  odak_yer:["Debre Berhan","Aksum"], taraflar:["habesistan"], t:"1434-01-01", b:"Zar'a Ya'kūb dönemi — krallığın en geniş sınırları", tur:"toprak", onem:5, dunya:2, kapsam:"ic", yer_id:"",
  etiket:["toprak","hanedan","din","konu-askeri","konu-hanedan","konu-din"],
  d:"Etiyopya Krallığı en geniş topraklara Zar'a Ya'kūb (1434-1468) zamanında sahip oldu. Kilise düzenini merkezîleştiren, dinî edebiyatı besleyen ve komşu müslüman emirlikleri vergiye bağlayan bu saltanat, hıristiyan krallığın klasik çağıdır.",
  kaynak:"TDV `etiyopya`: \"Etiyopya Krallığı en geniş topraklara Zar'a Ya'kūb (1434-1468) zamanında sahip olmuştur\"", odak_kimlik:["habesistan"], kapsam_genis:true, ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [teyit]: çift teyit (üç kaynak): TDV + Tamrat (GHA IV) + EAH: saltanat başı 1434. Yalnız yıl; gün yok. Uyarı: «en geniş sınırlar» yargısı TDV'nin yorumudur; EAH güneye genişlemeyi ve merkezîleştirmeyi anlatır ama «en geniş» demez; Tamrat da böyle bir üstünlük iddiası yazmaz — maddede «TDV'ye göre» denmeli. Etiyopya takvimi çevirisi gerekmedi. [k2: Tamrat, GHA IV (1984), ch.17: «Emperor Zera-Yakob (1434-68)»; Reid, «Ethiopia: Shoan Plateau, Fifteenth and Sixteenth Centuries», Encyclopedia of African History (2005), s.496-497: «Zara Yaqob (1434-1468) sought to build on the conquests … kingdom expanded mainly southward»] ÖNERİ (uygulanmadı, karar KASA/Emre): alan: d — «en geniş toprak» ifadesi TDV atıflı." },

{ kimlik:"m-009546","toprak":false,  taraflar:["habesistan"], t:"1438-01-01", b:"Zar'a Ya'kūb'dan Memlük Sultanı Barsbay'a dostane mektup", tur:"diplomasi", onem:2, dunya:2, kapsam:"dis", yer_id:"",
  etiket:["diplomasi","konu-diplomasi"],
  d:"Habeş kralı Zar'a Ya'kūb, Memlük Sultanı Barsbay'a dostane bir mektup gönderdi. Kızıldeniz ticaretinin iki ucundaki bu iki güç arasındaki yazışmalar, Mısır'daki kıptî cemaatinin durumu ile Nil sularının kullanımı etrafında dönüyordu.",
  kaynak:"kronoloji_memluk.js 1438-01-01 kaydı (onem 2, dunya 2) — aynı olay, dunya puanı DEVRALINDI", yer_id:"Aksum", ic_not:"16.12 MAC OKUYUCU K5 [celiski]: Mac okuyucu (K5, E-71) FARKLI GÜN/YIL, tek kaynak, çift teyit YOK: (yıl); 1437 (H. 841); \"841/1437 embassy and letter sent ... to al-Ašraf Barsbāy\"; Mamlūk mahkemesine Habeş elçilikleri makalesi, https://hal-amu.archives-ouvertes.fr/hal-02116473v1 pdf s.8, 10 [yalnız yıl/kısmi teyitli; gün teyitsiz olabilir] ÖNERİ (uygulanmadı, karar KASA/Emre): atlas günü DEĞİŞTİRİLMEDİ (tek kaynak farkı → CELISKI-DEFTERI); ikinci bağımsız kaynak gelirse düzelt" },

{ kimlik:"m-009584","toprak":false,  taraflar:["habesistan"], t:"1441-01-01", b:"Zar'a Ya'kūb'dan Sultan Çakmak'a Nil tehdidi içeren protesto", tur:"diplomasi", onem:3, dunya:2, kapsam:"dis", yer_id:"",
  etiket:["diplomasi","ekonomi","konu-diplomasi","konu-ekonomi"],
  d:"Habeş kralı Memlük Sultanı Çakmak'a, Mısır'daki kıptîlere yapılan muameleyi protesto eden ve Nil'in akışını kesmekle tehdit eden bir mektup gönderdi. Nil kaynaklarının Habeş yaylasında olması, Etiyopya'ya Mısır karşısında yüzyıllar sürecek bir koz verdi.",
  kaynak:"kronoloji_memluk.js 1441-01-01 kaydı (onem 3, dunya 2) — aynı olay, dunya puanı DEVRALINDI", yer_id:"Aksum", ic_not:"16.12 MAC OKUYUCU K5 [celiski]: Mac okuyucu (K5, E-72) FARKLI GÜN/YIL, tek kaynak, çift teyit YOK: (yıl); Çakmak'a mektup/elçilik 1443 (H. 847) ve 1453; 1441 protestosu okunan kaynakta görülmedi; \"in 1443 and 1453 to al-Ẓāhir Jaqmaq\"; aynı makale, pdf s.10 [yalnız yıl/kısmi teyitli; gün teyitsiz olabilir] ÖNERİ (uygulanmadı, karar KASA/Emre): atlas günü DEĞİŞTİRİLMEDİ (tek kaynak farkı → CELISKI-DEFTERI); ikinci bağımsız kaynak gelirse düzelt" },

{ kimlik:"m-010702","toprak":false,  taraflar:["habesistan"], t:"1520-01-02", b:"Portekiz elçilik heyetinin Masavva'a çıkışı ve Lebna Dengel ile teması", tur:"diplomasi", onem:4, dunya:3, kapsam:"dis", yer_id:"Masavva",
  etiket:["diplomasi","ittifak","konu-diplomasi"],
  d:"1520 yılında Masavva'a gelen Portekizliler Etiyopya Kralı Lebna Dengel'le temas kurdular. Avrupa'nın efsanevî hıristiyan hükümdarı Prester John arayışı böylece somut bir ittifaka dönüşmeye başladı; Habeşistan artık Hint Okyanusu mücadelesinin bir tarafıdır.",
  kaynak:"TDV `masavva`: \"1520 yılında Masavva‘a gelen Portekizliler, Etiyopya Kralı Lebna Dengel'le ...\"", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [teyit]: çift teyit: TDV `masavva` + Encyclopedia of African History (iki ayrı madde, yazarlar farklı): 1520 Portekiz heyeti, 1520-1526 elçilik. Gün/ay yok; t=1520-01-02 yer tutucu, yalnız yıl teyitli. EAH, heyetin Masavva'ya çıkışını ayrıca söylemez (TDV söyler). Etiyopya takvimi çevirisi gerekmedi. Tam metin okundu. [k2: Darkwah, «Ethiopia: Portuguese and, Sixteenth-Seventeenth Centuries», Encyclopedia of African History (2005), s.500: «In 1520 a Portuguese diplomatic mission was sent to Ethiopia … After a stay of six years the embassy returned»; Reid/Orwin, aynı eser s.495-497: Portuguese embassy 1520] ÖNERİ (uygulanmadı, karar KASA/Emre): alan: ic_not — «yalnız yıl teyitli; gün teyitsiz»." },

{ kimlik:"m-011072","toprak":false,  taraflar:["habesistan"], t:"1541-04-10", b:"Cristóvão da Gama'nın Habeşistan'a yardım kuvveti çıkarması", tur:"ittifak", onem:5, dunya:2, kapsam:"dis", yer_id:"Masavva",
  etiket:["askeri","ittifak","konu-askeri","konu-diplomasi"],
  d:"Vasco da Gama'nın oğlu Cristóvão da Gama, Portekiz yardım kuvvetini Habeşistan'a çıkardı. Ateşli silâhlarla donanmış bu küçük birlik, Ahmed el-Mücâhid karşısında çökmüş olan krallığa direnme imkânı verdi; Osmanlı-Portekiz çekişmesinin Habeşistan cephesi böyle açıldı.",
  kaynak:"kronoloji_portekiz.js 1541-04-10 kaydı (onem 4, dunya 2) — aynı olay, dunya puanı DEVRALINDI · TDV `ahmed-el-mucahid`: \"1541 yılında gelen 400-500 kişilik bir askerî yardım\"", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [duzeltme]: TDV yalnız 1541 yılını söyler. Whiteway 1902: Estevão da Gama filosu Massowa'ya 22 Mayıs 1541'de vardı; Cristóvão'un 400 kişilik kuvveti 9 Temmuz 1541'de (Castro; Correa/Couto 6 Temmuz) içeriye hareket etti. 10 Nisan 1541 için okunan hiçbir kaynakta dayanak bulunamadı (kayıt kronoloji_portekiz.js'ten devralınmış; atlas içi, referans değil). Çıkarma günü olarak 22 Mayıs 1541 dayanaklıdır. [k2: Whiteway (ed.), The Portuguese Expedition to Abyssinia in 1541-1543 as narrated by Castanhoso, Hakluyt Society, Londra 1902, Giriş (https://archive.org/details/portugueseexpedi00whitrich) (Estevão da Gama 22 Mayıs 1541'de Massowa'ya vardı; Cristóvão 9 Temmuz 1541'de [Correa/Couto: 6 Temmuz] içeri yürüdü)] ÖNERİ (uygulanmadı, karar KASA/Emre): t: 1541-04-10 -> 1541-05-22 (Massowa'ya varış; Whiteway 1902) ya da 1541-07-09 (içeri yürüyüş); kronoloji_portekiz.js ile birlikte karar (dunya ortak)." },

{ kimlik:"m-011214","toprak":false,  taraflar:["habesistan"], t:"1552-01-01", b:"Pîrî Reis donanmasının Portekiz'e üstünlük kuramaması", tur:"savas", onem:3, dunya:2, kapsam:"dis", yer_id:"Aden",
  etiket:["askeri","ticaret","konu-askeri","konu-ekonomi"],
  d:"Ahmed el-Mücâhid hareketini destekleyen Osmanlılar, 1552'de Pîrî Reis kumandasındaki donanmayla Portekizlilere karşı üstünlük kuramadı. Deniz yoluyla sonuç alınamayınca Etiyopya'ya doğrudan kara müdahalesi kararı olgunlaştı.",
  kaynak:"TDV `etiyopya`: \"Osmanlılar, 1552'de Pîrî Reis ve 1554'te Seydi Ali Reis kumandasındaki donanmalarla Portekizliler'e karşı üstünlük kuramayınca Etiyopya'ya doğrudan müdahale etmeye karar verdiler\"" },

{ kimlik:"m-011260","toprak":false,  taraflar:["habesistan"], t:"1554-04-01", b:"Özdemir Paşa'nın İstanbul'a çağrılması — Habeş siyasetinin kurulması", tur:"idari", onem:5, dunya:2, kapsam:"dis", yer_id:"",
  etiket:["idari","askeri","konu-askeri","konu-idari"],
  d:"Osmanlı yönetimi, hem doğu ticaretinin Portekizlilerin eline geçmesini önlemek hem de Habeşistan'da tehlike altındaki müslümanlara yardım tedbirlerini görüşmek üzere bölgeyi çok iyi tanıyan Yemen Beylerbeyi Özdemir Paşa'yı Nisan 1554'te İstanbul'a çağırdı. Osmanlı'nın Doğu Afrika siyaseti bu görüşmelerde şekillendi.",
  kaynak:"TDV `habes-eyaleti`: \"bölgeyi çok iyi tanıyan Yemen Beylerbeyi Özdemir Paşa'yı İstanbul'a çağırdı (Nisan 1554)\"", yer_id:"İstanbul" },

{ kimlik:"m-011262","toprak":false,  taraflar:["habesistan"], t:"1554-04-10", b:"Sevâkin'e ilk sancak beyi olarak Abdülbâki Bey'in tayini", tur:"idari", onem:4, dunya:1, kapsam:"dis", yer_id:"Sevâkin",
  etiket:["idari","konu-idari"],
  d:"Habeş eyaleti kurulmadan önce Mısır'a bağlanan Sevâkin şehrine ilk sancak beyi olarak Abdülbâki Bey tayin edildi. Aynı adı taşıyan bir adanın üzerindeki bu liman, kurulacak eyaletin ilk merkezi olacaktır.",
  kaynak:"TDV `habes-eyaleti`: \"Habeş eyaleti kurulmadan önce Mısır'a bağlanan, ilk sancak beyi olarak Abdülbâki Bey'in tayin edildiği (10 Nisan 1554) Sevâkin şehri\"" },

{ kimlik:"m-011284","toprak":true,  taraflar:["habesistan"], t:"1555-07-05", b:"Habeş Beylerbeyiliği resmen kuruldu — Özdemir Paşa beylerbeyi tayin edildi", tur:"kurulus", onem:5, dunya:3, kapsam:"dis", yer_id:"Sevâkin",
  etiket:["idari","askeri","toprak","konu-askeri","konu-siyasi","konu-idari"],
  d:"15 Şâban 962 (5 Temmuz 1555) tarihinde Habeş beylerbeyiliği resmen kuruldu ve henüz bölge tam olarak fethedilmemişken Özdemir Paşa beylerbeyi tayin edildi. Osmanlı Devleti böylece Afrika kıtasında Kızıldeniz'in batı yakasına ilk defa idarî bir çerçeve kurmuş oldu; eyaletin merkezi Sevâkin, ikinci merkezi Masavva olacaktır.",
  kaynak:"TDV `habes-eyaleti`: \"15 Şâban 962 (5 Temmuz 1555) tarihinde resmen kurulan Habeş beylerbeyiliğine getirildi\"" },

{ kimlik:"m-011291","toprak":false,  taraflar:["habesistan"], t:"1555-11-17", b:"Habeş eyaletine ilk nâzır-ı emvâl tayini (Ahmed Bey)", tur:"idari", onem:2, dunya:1, kapsam:"ic", yer_id:"Sevâkin",
  etiket:["idari","ekonomi","konu-idari","konu-ekonomi"],
  d:"Eyaletin malî işlerini yürütmek üzere ilk defa 17 Kasım 1555'te Ahmed Bey nâzır-ı emvâl tayin edildi. Gelirin ana kaynağı Kızıldeniz limanlarının gümrük resmiydi.",
  kaynak:"TDV `habes-eyaleti`: \"İlk defa 17 Kasım 1555'te Ahmed Bey nâzır-ı emvâl tayin edildi (BA, KK, Ruûs)\"" },

{ kimlik:"m-011292","toprak":false,  taraflar:["habesistan"], t:"1555-11-30", b:"Habeş eyaletine ilk kadı tayini (Abdülvehhâb)", tur:"hukuk", onem:2, dunya:1, kapsam:"ic", yer_id:"Sevâkin",
  etiket:["hukuk","idari","din","konu-idari","konu-din","konu-hukuk"],
  d:"Habeş beylerbeyiliği kurulur kurulmaz buraya Abdülvehhâb adlı bir kadı tayin edildi. Osmanlı hukuk düzeninin Doğu Afrika sahiline taşınmasının ilk adımıdır.",
  kaynak:"TDV `habes-eyaleti`: \"Habeş beylerbeyiliği kurulur kurulmaz buraya Abdülvehhâb adlı bir kadı tayin edildi (30 Kasım 1555)\"" },

{ kimlik:"m-011322","toprak":true,  taraflar:["habesistan"], t:"1557-04-02", b:"Masavva'ın fethi — Habeşistan'ın denize açılan kapısı kapandı", tur:"toprak", onem:5, dunya:3, kapsam:"dis", yer_id:"Masavva",
  etiket:["askeri","toprak","ticaret","konu-askeri","konu-ekonomi"],
  d:"Özdemir Paşa 2 Cemâziyelâhir 964 (2 Nisan 1557) tarihinde Masavva'ı Osmanlı topraklarına kattı; ardından önemli bir liman olan Arkiko da ele geçirildi. Yaklaşık dört asır sürecek bu hâkimiyet, Habeş meliklerinin Avrupalılardan silâh ve insan yardımı almasını, Katolik ve Cizvit papazlarının ülkeye girmesini engelledi.", ic_not_d:"(⚠️ TDV `harar` maddesi bu tarihi 12 Nisan 1557 verir; hicrî karşılığını veren `masavva` maddesi esas alındı.)",
  kaynak:"TDV `masavva`: \"2 Cemâziyelâhir 964'te (2 Nisan 1557) Özdemir Paşa tarafından Osmanlı topraklarına katıldı\" · TDV `habes-eyaleti`: \"2 Nisan 1557'de Masavva‘ şehri alındıktan sonra yine önemli bir liman olan Arkiko (Harkiko) ele geçirildi\"" },

{ kimlik:"m-011339","toprak":true,  odak_yer:["Arkîko","Asmara","Aksum"], taraflar:["habesistan"], t:"1558-01-01", b:"Osmanlı ordusunun Tigre bölgesine hâkim olması", tur:"toprak", onem:4, dunya:2, kapsam:"dis", yer_id:"",
  etiket:["askeri","toprak","konu-askeri"],
  d:"Osmanlı ordusu 1558'de Tigre bölgesine hâkim oldu. Kıyı şeridinden yaylanın kuzey eşiğine çıkan bu ilerleme, eyaletin en derin kara nüfuzudur.",
  kaynak:"TDV `habes-eyaleti`: \"Osmanlı ordusu 1558'de bölgeye hâkim oldu\"", odak_kimlik:["habesistan"], kapsam_genis:true },

{ kimlik:"m-011357","toprak":true,  taraflar:["habesistan"], t:"1559-01-01", b:"Debârvâ'nın alınması ve müstahkem üsse dönüştürülmesi", tur:"toprak", onem:4, dunya:1, kapsam:"dis", yer_id:"",
  etiket:["askeri","mimari","konu-askeri","konu-imar"],
  d:"Debârvâ (Debaroa) ve çevresi 1559'da Osmanlı hâkimiyetine alındı; buraya cami ve garnizon konularak müstahkem bir üs kuruldu. Debârvâ, Sevâkin ve Masavva ile birlikte eyaletin üç büyük garnizon merkezinden biridir.", ic_not_d:"Debârvâ atlasta yerleşim olarak KAYITLI DEĞİL.",
  kaynak:"TDV `habes-eyaleti`: \"Debârvâ (Debaroa, Davâro) ve çevresi 1559'da Osmanlı hâkimiyetine alındı\"", yer_kon:[15.097,38.833], ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [celiski]: ÇELİŞKİ: TDV Debârvâ'nın 1559'da Osmanlı hâkimiyetine alındığını söyler; EAH (Masavva maddesi) Osmanlıların Debarwa'yı önce işgal ettiğini, 1559'da Habeşlilerin onları oradan sürdüğünü söyler — yön ters. Ayrıca EAH Debarwa'nın 1572'de yeniden alınıp 1574'te çıkarıldığını, 1588'de tekrar işgal edildiğini yazar. İkinci akademik kaynak bulunamadı; Özdemir Paşa'nın 1560'ta Debarwa'da ölümü (m-011368) TDV'ye göre Osmanlı elinde olduğunu gösterir. Hakemli karar için Orhanlu (1974)/Pankhurst gibi üçüncü kaynak gerekir. Etiyopya takvimi çevirisi yok. [k2: Encyclopedia of African History (2005), «Massawa, Ethiopia, and the Ottoman Empire», s.953-954: «Ottoman troops … occupied Debarwa … In 1559 Ethiopians expelled the Ottomans from Debarwa» · https://archive.org/download/j.f.adeajayigeneralhistoryofafricavolum/Encyclopedia%20of%20African%20History_djvu.txt] ÖNERİ (uygulanmadı, karar KASA/Emre): alan: ic_not — «TDV: 1559 alındı; EAH: 1559 Habeşliler sürdü» çelişki beyanı; Debârvâ'nın 1559-1562 sahipliği (Değişmez 1/2 etkisi) üçüncü kaynakla çözülmeli." },

{ kimlik:"m-011359","toprak":true,  taraflar:["habesistan"], t:"1559-01-02", b:"Zeyla' iskelesinin Habeş Eyaleti'ne bağlanması ve sancak merkezi yapılması", tur:"idari", onem:4, dunya:2, kapsam:"dis", yer_id:"Zeyla",
  etiket:["idari","ticaret","konu-idari","konu-ekonomi"],
  d:"Özdemir Paşa'nın 954'ten (1547) beri artırdığı faaliyetler sonucunda Zeyla' iskelesi 966'da (1559) Osmanlı Devleti'ne bağlandı ve Habeş beylerbeyiliğinin bir sancak merkezi hâline getirildi. Adal'ın eski limanı böylece Osmanlı idaresine girdi.",
  kaynak:"TDV `zeyla`: \"Özdemir Paşa 954'te (1547) bölgedeki faaliyetlerini arttırdı, iskelesini 966'da (1559) Osmanlı Devleti'ne bağlandı ve ... bir sancak merkezi haline getirildi\"", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [celiski]: ÇELİŞKİ (düşük güven): UNESCO GHA V Zeyla'nın da 1557'de alındığını söyler (genel özet cümlesi, kaynak gösterilmeden); TDV 1559 (966) verir. Tek karşıt akademik kaynak; ikincisi bulunamadı (EAH Zeyla'yı anmıyor). Hakemli kural gereği teyit çıkmadıkça TDV günü/yılı kalır; çelişki beyanı gerekir. Gün (1559-01-02) yer tutucu. Etiyopya takvimi çevirisi yok. [k2: Haberland, GHA V (1992), ch.24: «In 1557, Ozdemir Pasha took Massawa on the Red Sea coast as well as Zayla'» · https://archive.org/download/j.f.adeajayigeneralhistoryofafricavolum/Africa%20V_djvu.txt] ÖNERİ (uygulanmadı, karar KASA/Emre): alan: ic_not — «TDV 1559; GHA V 1557 (özet)» çelişki beyanı; t değişmez." },

{ kimlik:"m-011368","toprak":false,  taraflar:["habesistan"], t:"1560-01-01", b:"Özdemir Paşa'nın Debârvâ'da vefatı", tur:"hukumdar", onem:5, dunya:2, kapsam:"ic", yer_id:"",
  etiket:["askeri","idari","konu-askeri","konu-idari","konu-kisiler","konu-hanedan"],
  d:"Harekâttan vazgeçilerek Debârvâ'ya dönüldüyse de Özdemir Paşa yakalandığı hastalıktan kurtulamayarak burada vefat etti. Eyaletin kurucusunun ölümüyle iç bölgelere yayılma durdu ve Osmanlı kuvvetleri Masavva ile Arkiko'da tutunmaya çalıştı.",
  kaynak:"TDV `habes-eyaleti`: \"Özdemir Paşa yakalandığı hastalıktan kurtulamayarak burada vefat etti (1560)\" · TDV `etiyopya`: \"1560'ta fetih hareketini yürütürken öldü\"", yer_kon:[15.097,38.833] },

{ kimlik:"m-011387","toprak":false,  taraflar:["habesistan"], t:"1561-01-01", b:"Özdemiroğlu Osman Paşa'nın Habeş beylerbeyiliğine tayini", tur:"idari", onem:4, dunya:1, kapsam:"ic", yer_id:"Masavva",
  etiket:["idari","askeri","konu-askeri","konu-idari"],
  d:"Özdemir Paşa'nın oğlu Osman Paşa Habeş eyaleti beylerbeyiliğine tayin edildi. Daha sonra Osmanlı sadrazamlığına kadar yükselecek olan Özdemiroğlu'nun askerî kariyeri bu eyalette başladı.",
  kaynak:"TDV `habes-eyaleti`: \"Özdemir Paşa'nın oğlu Osman Paşa Habeş eyaleti beylerbeyiliğine tayin edildi (1561)\" · TDV slug `osman-pasa-ozdemiroglu` CANLI", ic_not_kaynak:"(aranan `ozdemir-pasa` ÖLÜ çıktı)" },

{ kimlik:"m-945101","toprak":true, taraflar:["adal","habesistan"], odak_yer:["Dese","Mekdelâ"], t:"1533-01-01", b:"Ahmed Gran'ın ordusu Amhara'yı ele geçirdi", tur:"toprak", onem:4, dunya:2, kapsam:"dis", yer_id:"",
  etiket:["toprak-kazanc","toprak-kayip","konu-askeri"],
  d:"Adal ordusu 1533'te Amhara eyaletini ele geçirdi. İstila, 1543'te Wayna Daga yenilgisine kadar sürdü.",
  kaynak:"Satarov, Habesh Eyalet (doktora tezi, St. Petersburg Devlet Üniv. 2024, disser.spbu.ru/files/2024/disser_en_satarov_andrei.pdf) s.46", ic_not:"Gün/ay yok; YYYY-01-01 beyanlı. Kaynak yerleşim adı vermez; odak Amhara eyaletini temsil eder." },

{ kimlik:"m-945100","toprak":true, taraflar:["habesistan"], odak_yer:["Debârve"], t:"1561-01-01", b:"Habeşler Debârvâ'yı geri aldı", tur:"toprak", onem:3, dunya:1, kapsam:"dis", yer_id:"Debârve",
  etiket:["toprak-kayip","konu-askeri"],
  d:"Özdemir Paşa'nın 1560'ta Debârvâ'da ölümünden sonra Osmanlı kuvvetleri zayıfladı ve Habeş ordusu kasabayı geri aldı; Osmanlı yapıları yıkıldı. Osmanlılar Ocak 1562'de Debârvâ'ya döndü.",
  kaynak:"Satarov, Habesh Eyalet (doktora tezi, St. Petersburg Devlet Üniv. 2024, disser.spbu.ru/files/2024/disser_en_satarov_andrei.pdf) s.59-60", ic_not:"Gün/ay yok: 1560 ölümünden sonra, Temmuz 1561 öncesi; YYYY-01-01 beyanlı." },

{ kimlik:"m-011396","toprak":true,  taraflar:["habesistan"], t:"1562-01-01", b:"Debârvâ ve çevresinin yeniden Osmanlı hâkimiyetine alınması", tur:"toprak", onem:3, dunya:1, kapsam:"dis", yer_id:"",
  etiket:["askeri","toprak","konu-askeri"],
  d:"Osman Paşa, Ocak 1562'de Debârvâ ve çevresini tekrar Osmanlı hâkimiyetine aldı. Az bir kuvvetle kısa zamanda eyalette hâkimiyeti yeniden kurdu.",
  kaynak:"TDV `habes-eyaleti`: \"Debârvâ ve çevresini Ocak 1562'de tekrar Osmanlı hâkimiyetine aldı\"", yer_kon:[15.097,38.833] },

{ kimlik:"m-011399","toprak":false,  taraflar:["habesistan"], t:"1562-04-20", b:"Enderta Muharebesi — Habeş Kralı Minas'ın bozguna uğratılması", tur:"savas", onem:5, dunya:2, kapsam:"dis", yer_id:"",
  etiket:["askeri","konu-askeri"],
  d:"Özdemiroğlu Osman Paşa, kendisine katılan yerli Habeş kuvvetlerinin de yardımıyla Tigre topraklarındaki Enderta mevkiinde Habeşistan Kralı Minas'ı büyük bir yenilgiye uğrattı. Osmanlı'nın Habeş yaylasındaki en büyük meydan zaferidir.", ic_not_d:"Enderta atlasta yerleşim olarak KAYITLI DEĞİL.",
  kaynak:"TDV `habes-eyaleti`: \"Tigre topraklarında bulunan Enderta mevkiinde Habeşistan Kralı Minas'ı büyük bir yenilgiye uğrattı (20 Nisan 1562)\"", yer_kon:[13.248,39.531], ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [celiski]: TDV habes-eyaleti Enderta için 20 Nisan 1562; Whiteway (1902) 22 Nisan 1562 yazar. İki gün ayrışıyor; üçüncü bağımsız kaynak (Paez/Conti Rossini/Pankhurst) okunamadı; hakemli karar kuralı: teyit çıkmazsa TDV günü kalır. Çift teyit YOK. [k2: Whiteway (ed.), The Portuguese Expedition to Abyssinia in 1541-1543 as narrated by Castanhoso, Hakluyt Society, Londra 1902, Giriş (https://archive.org/details/portugueseexpedi00whitrich) (Giriş: \"defeated Minas in a pitched battle on April 22nd, 1562\")] ÖNERİ (uygulanmadı, karar KASA/Emre): Alan değişikliği yok; ic_not'a \"TDV 20 Nis / Whiteway 1902 22 Nis 1562 çelişkisi, TDV kaldı\" beyanı." },

{ kimlik:"m-011406","toprak":false,  taraflar:["habesistan"], t:"1563-01-01", b:"Sevâkin'e beylerbeyinden ayrı bir sancak beyi tayini", tur:"idari", onem:3, dunya:1, kapsam:"ic", yer_id:"Sevâkin",
  etiket:["idari","konu-idari"],
  d:"Func Devleti'ne bağlı Arap aşiretlerinin baskıları artınca Sevâkin'de yeni bir idarî düzenlemeye gidildi ve beylerbeyinden ayrı bir sancak beyinin tayinine karar verildi. Eyaletin iç Sudan sınırındaki basınç, idarî yapıyı doğrudan biçimlendiriyordu.",
  kaynak:"TDV `habes-eyaleti`: \"Func Devleti'ne bağlı Arap aşiretlerinin baskıları artınca ... Sevâkin'e beylerbeyiden başka ayrı bir sancak beyinin tayinine karar verildi (1563)\"" },

{ kimlik:"m-011420","toprak":false,  taraflar:["habesistan"], t:"1564-01-01", b:"Masavva'a müstakil sancak beyi gönderilmesi", tur:"idari", onem:2, dunya:1, kapsam:"ic", yer_id:"Masavva",
  etiket:["idari","konu-idari"],
  d:"Beylerbeyi Masavva'da oturduğundan buraya müstakil bir sancak beyi gönderildi. Eyaletin iki merkezli (Sevâkin-Masavva) yapısı böylece kurumsallaştı.",
  kaynak:"TDV `habes-eyaleti`: \"Beylerbeyi Masavva‘da bulunduğundan buraya müstakil bir sancak beyi gönderildi (1564)\"" },

{ kimlik:"m-011430","toprak":false,  taraflar:["habesistan"], t:"1565-01-01", b:"Habeş eyaletine ilk defterdarın gönderilmesi", tur:"idari", onem:2, dunya:1, kapsam:"ic", yer_id:"Masavva",
  etiket:["idari","ekonomi","konu-idari","konu-burokrasi","konu-ekonomi"],
  d:"İlk defterdar, Özdemiroğlu Osman Paşa zamanında 1565'te gönderildi. Eyaletin malî teşkilâtı böylece tamamlandı.",
  kaynak:"TDV `habes-eyaleti`: \"İlk defterdar Özdemiroğlu Osman Paşa zamanında 1565'te gönderildi (BA, KK, Ruûs)\"" },

{ kimlik:"m-011574","toprak":true,  taraflar:["habesistan"], t:"1573-07-26", b:"İbrim sancağının Habeş eyaletine dâhil edilmesi", tur:"idari", onem:3, dunya:1, kapsam:"ic", yer_id:"İbrim",
  etiket:["idari","konu-idari"],
  d:"Nûbe topraklarının idarî bakımdan bağlı olduğu İbrim sancağı 26 Temmuz 1573'te Habeş eyaletine dâhil edildi. Eyaletin sınırı böylece Nil vadisine kadar uzandı.",
  kaynak:"TDV `habes-eyaleti`: \"Bu yerlerin idarî bakımdan bağlı olduğu İbrim sancağı 26 Temmuz 1573'te Habeş eyaletine dahil edildi (BA, KK, Ruûs)\"" },

{ kimlik:"m-011582","toprak":false,  taraflar:["habesistan"], t:"1574-01-01", b:"Habeş ordusunun Debârvâ ve Arkiko harekâtlarının püskürtülmesi", tur:"savas", onem:3, dunya:1, kapsam:"dis", yer_id:"",
  etiket:["askeri","konu-askeri"],
  d:"Rıdvan Paşa zamanında, Habeşistan ordusu tarafından Debârvâ'ya ve Arkiko limanına yönelik iki önemli askerî harekât geri püskürtüldü. Eyalet en geniş sınırlarını 1560-1578 arasında korudu.",
  kaynak:"TDV `habes-eyaleti`: \"Rıdvan Paşa zamanında, Habeşistan ordusu tarafından 1574'te Debârvâ'ya ve Arkiko Limanı'na yönelik iki önemli askerî harekât geri püskürtüldü\"", yer_kon:[15.097,38.833], ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [celiski]: ÇELİŞKİ (yön): TDV 1574'te Habeş ordusunun Debârvâ/Arkiko'ya yönelik harekâtının geri püskürtüldüğünü yazar (Osmanlı lehine); EAH aynı 1574'te Debarwa'nın Osmanlılardan Bahr Nagaş Yishaq tarafından geri alındığını yazar (Osmanlı aleyhine). Yıl (1574) uyumlu, sonuç ters. İkinci akademik kaynak yok. Etiyopya takvimi çevirisi yok. [k2: Encyclopedia of African History (2005), «Massawa, Ethiopia, and the Ottoman Empire», s.953-954: «In 1572 the Ottoman Turks attacked and captured Debarwa, but once again they were evicted in 1574 by their erstwhile ally, Bahr Nagash Yishaq» · https://archive.org/download/j.f.adeajayigeneralhistoryofafricavolum/Encyclopedia%20of%20African%20History_djvu.txt] ÖNERİ (uygulanmadı, karar KASA/Emre): alan: ic_not — 1574 yılı teyitli, sonuç yönü çelişkili beyan; Debârvâ sahipliği (Osmanlı/Habeş 1574 sonrası) üçüncü kaynakla çözülmeden sınır etkisi yazılmamalı." },

{ kimlik:"m-011639","toprak":false,  taraflar:["habesistan"], t:"1578-01-01", b:"Habeş Eyaleti âzami sınırlarına ulaştı — genişleme imkânının tükenmesi", tur:"idari", onem:4, dunya:2, kapsam:"ic", yer_id:"Masavva",
  etiket:["toprak","askeri","konu-askeri","konu-idari"],
  d:"Habeş eyaleti en geniş sınırlarına 1560-1578 arasında ulaştı; 1578'de yapılan savaşlar bu ülkede daha fazla yayılma imkânı bulunmadığını gösterdi. Aynı yıl Osmanlı-yerli kuvvetlerle çıkan çatışmalarda Habeşler galip geldiyse de Masavva Türklerin elinde kalmaya devam etti.",
  kaynak:"TDV `habes-eyaleti`: \"Habeş eyaleti en geniş sınırlarına 1560-1578 yılları arasında ulaştı ... 1578'de ulaşılan sınırın âzami sınırlar olduğunu gösterdi\" · TDV `masavva`: \"986 (1578) yılında ... Habeşler galip geldilerse de Masavva‘ Türkler'in elinde kalmaya devam etti\"" },

{ kimlik:"m-011661","toprak":true,  odak_yer:["Gondar"], taraflar:["habesistan"], t:"1579-01-01", b:"Addi Karro Muharebesi — Osmanlı yenilgisi ve toprak kaybı", tur:"savas", onem:5, dunya:2, kapsam:"dis", yer_id:"",
  etiket:["askeri","toprak-kayip","konu-askeri"],
  d:"Tigre toprakları üzerinde Addi Karro denilen yerde yapılan meydan savaşında Osmanlı kuvvetleri yenildi ve Beylerbeyi Ahmed Paşa öldürüldü; eyalet topraklarının bir kısmı Habeşistan Krallığı'nın eline geçti. Osmanlı'nın Habeş yaylasındaki ilerlemesi burada kalıcı olarak durdu.", ic_not_d:"Addi Karro atlasta yerleşim olarak KAYITLI DEĞİL.",
  kaynak:"TDV `habes-eyaleti`: \"meydan savaşı, Tigre toprakları üzerinde Addi Karro denilen yerde yapıldı (1579)\" · \"1579'da Osmanlılar'ın yenilgisiyle sonuçlanan Addi Karro Savaşı'nın ardından eyalet topraklarının bir kısmı Habeşistan Krallığı'nın eline geçti\"", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [celiski]: ÇELİŞKİ: TDV `habes-eyaleti` Addi Karro Savaşı'nı 1579'a koyar; aynı TDV'nin `masavva` maddesi (986/1578) ve EAH 17 Aralık 1578 verir. İki akademik/ansiklopedik kaynak (EAH + TDV `masavva`) 1578'i, TDV `habes-eyaleti` 1579'u gösterir. Hicrî 986 ≈ Mart 1578-Mart 1579 olduğundan 17 Aralık 1578 de 986 içindedir. Hakemli sonuç: büyük olasılıkla 1578-12-17; ancak ikinci bağımsız akademik kaynak (Pankhurst/Orhanlu) okunmadan değiştirilmemeli. Takvim: EAH günü Jülyen/Gregoryen belirtmez (1582 öncesi kaynak günü). Etiyopya takvimi çevirisi yok. [k2: Encyclopedia of African History (2005), «Massawa, Ethiopia, and the Ottoman Empire», s.954: «the Ethiopian emperor defeated the allied forces in two successive battles, leaving both allied leaders dead on the battlefield at Addi Quro on December 17, 1578» · KARŞIT: TDV `masavva`: «986 (1578)» · https://archive.org/download/j.f.adeajayigeneralhistoryofafricavolum/Encyclopedia%20of%20African%20History_djvu.txt] ÖNERİ (uygulanmadı, karar KASA/Emre): alan: t — 1579-01-01 → 1578-12-17 (EAH), neden: TDV'nin kendi iki maddesi çelişiyor ve EAH tam gün veriyor; üçüncü kaynakla onaylanıp değiştirilsin. Değişmez 2 (±30 gün) için m-011639 (1578) ile birlikte kontrol." },

{ kimlik:"m-011676","toprak":false,  taraflar:["habesistan"], t:"1579-12-13", b:"Hızır Paşa'nın Arkiko'yu kurtarması ve Habeş baskısını kırması", tur:"savas", onem:4, dunya:1, kapsam:"dis", yer_id:"Masavva",
  etiket:["askeri","konu-askeri"],
  d:"13 Aralık 1579'da Habeş beylerbeyi olan Hızır Paşa, kendi adamlarının yanında 300 tüfekçi, 100 atlı ve bir miktar cephane temin ettikten sonra Yemen'den Bayram Bey idaresinde gelen 200 kişiyle birlikte Masavva ve Arkiko'ya yönelik Habeş baskısını bertaraf etti ve Arkiko'yu kurtardı. Addi Karro bozgununun ardından eyaletin çekirdeği böylece korundu.",
  kaynak:"TDV `habes-eyaleti`: \"13 Aralık 1579'da Habeş beylerbeyi olan Hızır Paşa ... Arkiko'yu da kurtardı\"" },

{ kimlik:"m-011725","toprak":false,  taraflar:["habesistan"], t:"1582-12-21", b:"Mustafa Paşa'nın tayini ve Habeşistan Krallığı ile diplomatik ilişki kurulması", tur:"diplomasi", onem:4, dunya:2, kapsam:"dis", yer_id:"Masavva",
  etiket:["diplomasi","konu-diplomasi"],
  d:"21 Aralık 1582'de Habeş eyaletine tayin edilen Mustafa Paşa zamanında Habeşistan Krallığı ile diplomatik ilişki kuruldu. Yarım asırlık savaş, karşılıklı tanımaya dayanan bir denge dönemine bıraktı yerini.",
  kaynak:"TDV `habes-eyaleti`: \"Hızır Paşa'dan sonra Habeş eyaletine tayin edilen (21 Aralık 1582) Mustafa Paşa zamanında Habeşistan Krallığı ile diplomatik ilişki kuruldu\"" },

{ kimlik:"m-011738","toprak":false,  taraflar:["habesistan"], t:"1584-02-13", b:"İbrim'in ayrı eyalet olarak teşkilâtlandırılması", tur:"idari", onem:2, dunya:1, kapsam:"ic", yer_id:"İbrim",
  etiket:["idari","konu-idari"],
  d:"İbrim sancağı 13 Şubat 1584'te ayrı bir eyalet olarak teşkilâtlandırıldı. Düzenleme kısa ömürlü oldu; aynı yılın sonunda geri alınacaktır.",
  kaynak:"TDV `habes-eyaleti`: \"İbrim sancağı 13 Şubat 1584'te ayrı bir eyalet olarak teşkilâtlandırıldıysa da\"" },

{ kimlik:"m-011744","toprak":false,  taraflar:["habesistan"], t:"1584-12-26", b:"İbrim'in tekrar sancak yapılarak Habeş eyaletine bağlanması", tur:"idari", onem:2, dunya:1, kapsam:"ic", yer_id:"İbrim",
  etiket:["idari","konu-idari"],
  d:"İbrim 26 Aralık 1584'te tekrar sancak hâline getirilerek Habeş eyaletine bağlandı. On aylık müstakil eyalet denemesi böylece kapandı.",
  kaynak:"TDV `habes-eyaleti`: \"26 Aralık 1584'te tekrar sancak haline getirilerek Habeş eyaletine bağlandı\"" },

{ kimlik:"m-011784","toprak":false,  taraflar:["habesistan"], t:"1589-01-01", b:"Osmanlı-Habeşistan dostluğunun sona ermesi", tur:"diplomasi", onem:3, dunya:1, kapsam:"dis", yer_id:"",
  etiket:["diplomasi","konu-diplomasi"],
  d:"Mustafa Paşa zamanında kurulan diplomatik dostluk 1589'da sona erdi. Bundan sonra ilişkiler ne savaş ne barış hâlinde, sınır boyu çatışmalarıyla sürdü.",
  kaynak:"TDV `habes-eyaleti`: \"Nihayet bu dostluk 1589'da sona erdi\"", yer_id:"Masavva" },

{ kimlik:"m-012238","toprak":false,  taraflar:["habesistan"], t:"1626-01-01", b:"Kral Susenyos'un Katolikliğe geçmesi", tur:"din", onem:5, dunya:2, kapsam:"ic", yer_id:"",
  etiket:["din","isyan","konu-isyan","konu-din"],
  d:"Portekizlilerle gelen Cizvit misyonerleri krallığı Roma Katolik kilisesinin tesiri altına almaya çalıştılar ve 1607-1632 arasında hüküm süren Susenyos 1626'da Katolikliğe geçti. Yerli hıristiyan halk putperest sayılıp yeniden vaftiz edilmek istenince büyük bir isyan çıktı.",
  kaynak:"TDV `etiyopya`: \"1607-1632 yılları arasında hüküm süren Susenios 1626'da Katolikliğe geçti\"", yer_kon:[12.467,37.617] },

{ kimlik:"m-012305","toprak":false,  taraflar:["habesistan"], t:"1632-01-01", b:"Fasilidas'ın tahta çıkışı, Ortodoksluğun iadesi ve Cizvitlerin sürülmesi", tur:"din", onem:5, dunya:2, kapsam:"ic", yer_id:"",
  etiket:["din","hanedan","isyan","konu-isyan","konu-hanedan","konu-din"],
  d:"Kanlı biçimde bastırılan Katoliklik isyanı sonunda Susenyos oğlu Fasilidas (1632-1667) lehine tahttan çekilmek zorunda kaldı. Fasilidas kiliseyi düzenledi ve Cizvit papazlarını ülkeden çıkardı; Habeşistan bir daha Avrupa'nın dinî nüfuzuna açılmayacaktır.",
  kaynak:"TDV `etiyopya`: \"kral oğlu Fasilidas (1632-1667) lehine tahttan çekilmek zorunda kaldı ... kiliseyi düzenledi ve Cizvit papazlarını ülkesinden çıkardı\"", yer_kon:[12.467,37.617] },

{ kimlik:"m-012309","toprak":false,  taraflar:["habesistan"], t:"1632-01-02", b:"Fasilidas'ın Habeş beylerbeyi ile misyoner yasağı anlaşması", tur:"diplomasi", onem:4, dunya:2, kapsam:"dis", yer_id:"Masavva",
  etiket:["diplomasi","din","konu-diplomasi","konu-din","konu-sosyal"],
  ic_not_ham_d:"Fasilidas, Roma'dan gönderilecek yeni misyonerlerin Masavva limanından karaya çıkıp Etiyopya'ya girmelerinin engellenmesi için Habeş eyaleti beylerbeyi ile bir anlaşma yaptı. Hıristiyan bir kral ile Osmanlı valisi, Katolik nüfuzuna karşı ortak menfaatte buluştu — atlasın en beklenmedik ittifaklarından biridir.", d:"Fasilidas, Roma'dan gönderilecek yeni misyonerlerin Masavva limanından karaya çıkıp Etiyopya'ya girmelerinin engellenmesi için Habeş eyaleti beylerbeyi ile bir anlaşma yaptı. Hıristiyan bir kral ile Osmanlı valisi, Katolik nüfuzuna karşı ortak menfaatte buluştu — en beklenmedik ittifaklardan biridir.",
  kaynak:"TDV `masavva`: \"yeni kral Fasilidas (1632-1667) Katolik misyonerleri ülkesinden çıkardı ve Roma'dan gönderilecek yeni misyonerlerin Masavva‘ Limanı'ndan karaya çıkıp Etiyopya'ya girmelerinin engellenmesi için Habeş eyaleti beylerbeyi ile bir anlaşma yaptı\"" },

{ taraflar: ["habesistan"], kimlik:"m-012353","toprak":false,  t:"1636-01-01", b:"Gondar'ın başkent yapılması", tur:"idari", onem:5, dunya:2, kapsam:"ic", yer_id:"Gondar",
  etiket:["idari","sehircilik","mimari","imar","konu-idari","konu-imar"],
  d:"Fasilidas, Tana gölünün kuzeyindeki Gondar'ı başkent yaptı. İki asırdan uzun sürecek Gondar dönemi, Habeşistan'ın gezgin ordugâh başkentlerinden taş saraylı sabit bir payitahta geçişidir; şehrin kale-saray külliyesi Etiyopya mimarisinin klasik eseridir.",
  kaynak:"TDV `etiyopya`: \"Fasilidas Tana gölünün kuzeyindeki Gondar'ı başşehir yaptı (1636)\"", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [teyit]: çift teyit (üç kaynak): TDV + UNESCO GHA V (Haberland) + EAH (Darkwah): 1636. Yalnız yıl (t=1636-01-01 yer tutucu). Uyarı: GHA V «sabit ikametgâh» (fixed residence), EAH «kalıcı başkent» der; maddenin «taş saraylı külliye» ayrıntısı bu metinlerde yok (Fasil Ghebbi 1636 sonrası inşa). Etiyopya takvimi çevirisi gerekmedi. Tam metin okundu. [k2: Haberland, GHA V (1992), ch.24: «Fasiladas built a fixed residence in Gondar in 1636 … Gondar was to remain the centre of what was left of Christian Ethiopia until 1855» · Darkwah, «Ethiopia: c.1550-c.1700», Encyclopedia of African History (2005), s.499: «transfer of the imperial capital to Gondar by emperor Fasiladas in 1636. Gondar became the permanent capital for the next 200-odd years» · https://archive.org/download/j.f.adeajayigeneralhistoryofafricavolum/Africa%20V_djvu.txt] ÖNERİ (uygulanmadı, karar KASA/Emre): alan: ic_not — «yalnız yıl teyitli; gün teyitsiz»." },

{ kimlik:"m-012491","toprak":false,  taraflar:["habesistan"], t:"1648-01-01", b:"Yemen Zeydî İmamı Mütevekkil-Alellah'ın Fasilidas'a elçilik heyeti", tur:"diplomasi", onem:4, dunya:2, kapsam:"dis", yer_id:"Masavva",
  etiket:["diplomasi","din","konu-diplomasi","konu-din"],
  d:"Fasilidas Yemen imamlarıyla diplomatik ilişki kurarak önce Müeyyed-Billâh'a, ardından Mütevekkil-Alellah'a mektup gönderdi; Mütevekkil karşılık olarak Hasan b. Ahmed el-Haymî başkanlığında bir elçilik heyeti yolladı. Seyahat notları günümüze ulaşan bu heyet, Kızıldeniz'in iki yakası arasındaki en ayrıntılı 17. yüzyıl kaydıdır.",
  kaynak:"TDV `masavva`: \"1058 (1648) yılında Yemen Zeydî İmamı Mütevekkil-Alellah tarafından Etiyopya Kralı Fasilidas'a gönderilen elçilik heyetinin başkanı Hasan b. ...\" · TDV `etiyopya`: \"seyahat notları günümüze ulaşmış bulunan Haymî başkanlığındaki bir elçilik heyetini yolladı (1648)\"" },

{ kimlik:"m-012666","toprak":false,  taraflar:["habesistan"], t:"1665-01-01", b:"Fasilidas'ın Bâbürlü Hükümdarı Evrengzîb'den İslâmî kitap ve cami tamiri için yardım istemesi", tur:"diplomasi", onem:3, dunya:2, kapsam:"dis", yer_id:"Gondar",
  etiket:["diplomasi","din","kultur","konu-diplomasi","konu-din","konu-kultur"],
  d:"Fasilidas'ın 1665'te Bâbürlü Hükümdarı Evrengzîb'e gönderdiği heyette yer alan Murad Hoca adlı müslüman bir din adamı vasıtasıyla ondan İslâmiyet'e ait kitap istediği ve bir caminin tamiri için yardım talep ettiği bilinmektedir. Hıristiyan bir kralın kendi tebaası müslümanlar için Hindistan'dan destek araması, Gondar'ın çok dinli şehir düzeninin göstergesidir.",
  kaynak:"TDV `etiyopya`: \"Fasilidas'ın, 1665 yılında Bâbürlü Hükümdarı Evrengzîb'e gönderdiği heyette yer alan Murad Hoca adındaki bir müslüman din adamı vasıtasıyla ondan İslâmiyet'e ait kitap istediği ve bir caminin tamiri için yardım talep ettiği bilinmektedir\"" },

{ kimlik:"m-012692","toprak":false,  taraflar:["habesistan"], t:"1667-01-01", b:"I. Yohannes'in müslümanları ayrı mahallelere mecbur etmesi", tur:"sosyal", onem:4, dunya:1, kapsam:"ic", yer_id:"Gondar",
  etiket:["din","sehircilik","sosyal","konu-din","konu-imar","konu-sosyal"],
  d:"Yohannes zamanında (1667-1682) İslâmiyet'in güçlenmesi sebebiyle yeni bir dinî düzenleme yapıldı ve başkentte yaşayan müslümanlar dağınık kasabalarda ya da şehirlerin farklı semtlerinde oturmaya mecbur bırakıldılar. Gondar'ın müslüman mahallesi (Addis Alem) bu kararla doğdu.",
  kaynak:"TDV `etiyopya`: \"Yohannes zamanında (1667-1682) İslâmiyet'in güçlenmesi sebebiyle yeni bir dinî düzenleme yapılarak başşehirde yaşayan müslümanlar ... farklı semtlerinde oturmaya mecbur bırakıldılar\"" },

{ kimlik:"m-012736","toprak":false,  taraflar:["habesistan"], t:"1672-01-01", b:"Evliya Çelebi'nin Habeş Eyaleti'ni gezmesi", tur:"kultur", onem:3, dunya:1, kapsam:"ic", yer_id:"Masavva",
  etiket:["kultur","ticaret","idari","konu-idari","konu-ekonomi","konu-kultur"],
  d:"1083'te (1672) Habeş eyaletini gezen Evliya Çelebi, beylerbeyinin eyalet merkezi Masavva'da oturduğunu, Sevâkin'in ikinci önemli merkez olduğunu ve Mustafa Paşa'nın 2000 tüfekli asker beslediğini yazar. Limana Portekiz, İngiltere, Hindistan, Çin ve Yemen'den gemilerin uğradığını, şehirde 1600 civarında ev ile Özdemir Paşa ve Şeyh Cemâlî camilerinin bulunduğunu kaydeder.",
  kaynak:"TDV `masavva`: \"1083'te (1672) Habeş eyaletini gezen Evliya Çelebi ... limana Portekiz, İngiltere, Hindistan, Çin, Yemen ve civar bölgelerden gelen gemilerin uğradığını kaydetmektedir\" · \"Özdemir Paşa ve Şeyh Cemâlî camilerinden de bahseder\"" },

{ kimlik:"m-012753","toprak":false,  taraflar:["habesistan"], t:"1673-01-01", b:"Evliya Çelebi'nin Zeyla'da bir ay kalması", tur:"kultur", onem:2, dunya:1, kapsam:"ic", yer_id:"Zeyla",
  etiket:["kultur","sehircilik","konu-kultur","konu-imar"],
  d:"Evliya Çelebi 1673 yılında bizzat gittiği ve bir ay kaldığı Zeyla' hakkında ayrıntılı bilgi verir; kale-şehri, garnizonunu ve yaklaşık bin kadar evini tasvir eder. Osmanlı'nın Somali kıyısındaki varlığına dair en zengin çağdaş tanıklıktır.",
  kaynak:"TDV `zeyla`: \"Evliya Çelebi, 1673 yılında bizzat gittiği ve bir ay kaldığı Zeyla‘ hakkında ayrıntılı bilgi vermektedir\"" },

{ kimlik:"m-013042","toprak":true,  taraflar:["habesistan"], t:"1698-01-01", b:"Habeş Eyaleti'nin güney kısımlarının mahallî âmillere terki", tur:"idari", onem:4, dunya:1, kapsam:"ic", yer_id:"Masavva",
  etiket:["idari","ekonomi","konu-idari","konu-ekonomi"],
  d:"Eyaletin güney kısımları 1698'den itibaren mahallî âmillerin yönetimine terkedilmeye başlandı ve gümrük gelirleri daha da düştü. Merkezden idare fiilen yerini yerli Türk-Arap ailelerin özerk yönetimine bıraktı.",
  kaynak:"TDV `habes-eyaleti`: \"Eyaletin güney kısımları da 1698'den itibaren mahallî âmillerin yönetimine terkedilmeye başlandığından gümrük gelirleri daha da düştü\"" },

{ kimlik:"m-013048","toprak":false,  taraflar:["habesistan"], t:"1699-01-01", b:"Habeş Eyaleti'nin surre yükümlülüğünden muaf tutulması", tur:"ekonomi", onem:3, dunya:1, kapsam:"ic", yer_id:"Masavva",
  etiket:["ekonomi","idari","din","konu-idari","konu-ekonomi","konu-din"],
  d:"1699'dan itibaren Habeş eyaleti hac mevsiminde gönderdiği surreden muaf tutuldu. Muafiyet, eyaletin malî çöküşünün resmî kabulüdür.",
  kaynak:"TDV `etiyopya`: \"1699'dan itibaren Habeş eyaleti hac mevsiminde gönderdiği surreden muaf tutuldu\"" },

{ kimlik:"m-013086","toprak":false,  taraflar:["habesistan"], t:"1701-10-01", b:"Habeş beylerbeyiliğinin Cidde sancağı ve Mekke şeyhülharemliğiyle birleştirilmesi", tur:"idari", onem:3, dunya:1, kapsam:"ic", yer_id:"Cidde",
  etiket:["idari","konu-idari","konu-din"],
  d:"Ekim 1701'de Rumeli beylerbeyiliği pâyesiyle Cidde sancağı mutasarrıfı ve Mekke-i Mükerreme şeyhülharemi olan Süleyman Paşa'ya bu görevlerine ilâveten Habeş beylerbeyiliği tevcih edildi. Eyalet artık müstakil bir idare değil, Hicaz'a bağlı bir unvandır ve bu durum 19. yüzyıla kadar sürecektir.",
  kaynak:"TDV `habes-eyaleti`: \"Ekim 1701'de ... Süleyman Paşa'ya bu görevlerine ilâve olarak Habeş beylerbeyiliği tevcih edilmişti (BA, MD)\" · TDV `etiyopya`: \"1701'den itibaren eyalet Mekke şeyhülharemliği ve Cidde sancak beyliğiyle birlikte mütalaa edilmiştir\"" },

{ taraflar: ["habesistan"], kimlik:"m-013808", t:"1769-01-01", b:"Zemene Mesafint (Prensler Çağı) başladı — merkezî otoritenin çöküşü", tur:"idari", onem:5, dunya:2, kapsam:"ic", yer_id:"Gondar",
  etiket:["idari","isyan","sosyal","konu-idari","konu-isyan","konu-sosyal"],
  d:"Tekle Haimanot döneminde (1769-1777) merkezî otorite zayıfladı ve mahallî idareciler feodal beyler gibi hareket etmeye başladı. Habeş kaynaklarında 1769'dan 1855'e kadar süren bu döneme Zamana Mesafent (küçük beylikler dönemi) denir; imparator adı kalır, iktidar ras'lara geçer.",
  kaynak:"TDV `etiyopya`: \"1769'dan 1855'e kadar geçen zaman Habeş kaynaklarında 'Zamana Mesafent' (küçük beylikler dönemi) adıyla anılmaktadır\"", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [teyit]: çift teyit: TDV + EAH (Crummey): başlangıç 1769 (İyoas'ın öldürülmesi, «geleneksel olarak» dönemin başı), bitiş 1855 (GHA VI: Kassa'nın zaferleriyle Masafent çağı kapanır). Yalnız yıl. Uyarı: maddenin d: metnindeki «Tekle Haymanot dönemi (1769-1777)» ayrıntısı bu metinlerde okunmadı; EAH yalnız Tekle Giyorgis'in 1779-1800 arası altı kez tahta çıktığını yazar. Etiyopya takvimi çevirisi gerekmedi. Tam metin okundu. [k2: Crummey, «Ethiopia: Eighteenth Century», Encyclopedia of African History (2005), s.501-503: Iyo'as suikastı 1769, «conventionally taken as the start of the 'Era of the Princes'», dönem 1780-1855 civarı · Haberland, GHA V ch.24: Gondar merkezi «until 1855» · KAYNAK ÇAPRAZ: M. Abir, Ethiopia: The Era of the Princes… 1769-1855 (London: Longman 1968, EAH'te anılan eser) · https://archive.org/download/j.f.adeajayigeneralhistoryofafricavolum/Encyclopedia%20of%20African%20History_djvu.txt] ÖNERİ (uygulanmadı, karar KASA/Emre): alan: ic_not — başlangıç «geleneksel/konvansiyonel» beyanı." },

{ kimlik:"m-015399","toprak":true,  taraflar:["habesistan"], t:"1846-01-01", b:"Masavva ve Sevâkin'in Kavalalı Mehmed Ali Paşa'ya sâlyâne olarak verilmesi", tur:"idari", onem:5, dunya:3, kapsam:"dis", yer_id:"Masavva",
  etiket:["idari","ticaret","konu-idari","konu-ekonomi"],
  d:"Kavalalı Mehmed Ali Paşa'nın Kızıldeniz sahilleri ve Sudan topraklarında denetimi sağlaması üzerine ticarî önemi artan Masavva ve Sevâkin 1846'da Sultan Abdülmecid tarafından kendisine sâlyâne olarak verildi. Osmanlı'nın Doğu Afrika kıyısındaki doğrudan idaresi böylece Mısır'a devredilmeye başladı.",
  kaynak:"TDV `masavva`: \"1846 yılında Sultan Abdülmecid tarafından Mısır Hidivi Mehmed Ali Paşa'ya Sevâkin ile birlikte sâlyâne olarak verilen Masavva‘\"" },

{ kimlik:"m-015486","toprak":true,  taraflar:["habesistan"], t:"1849-08-02", b:"Mehmed Ali'nin ölümü üzerine Sevâkin ve Masavva'ın Hicaz valisine geçmesi", tur:"idari", onem:3, dunya:1, kapsam:"dis", yer_id:"Sevâkin",
  etiket:["idari","konu-idari","konu-kisiler"],
  d:"Mehmed Ali Paşa'nın ölümünün ardından Sevâkin ve Masavva limanları Hicaz valisinin kontrolüne verildi. Kızıldeniz'in batı yakası on altı yıl daha doğrudan Osmanlı idaresinde kalacaktır.",
  kaynak:"TDV `habes-eyaleti`: \"Mehmed Ali'nin ölümünden (1849) sonra Sevâkin ve Masavva‘ limanları Hicaz valisinin kontrolüne verildi\"", ic_not_kaynak:"gün kronoloji_misir.js 1849-08-02 kaydından alındı" },

{ kimlik:"m-015466","toprak":true,  taraflar:["habesistan"], t:"1849-01-01", b:"Kıbrıslı Tevfik Paşa seferi ve Zeyla'ın Hudeyde sancağına bağlanması", tur:"idari", onem:3, dunya:1, kapsam:"dis", yer_id:"Zeyla",
  etiket:["askeri","idari","konu-askeri","konu-idari"],
  d:"Bölgede kesintiye uğrayan Osmanlı hâkimiyetini yeniden kurmak üzere 1849'da Kıbrıslı Tevfik Paşa bir sefer yaptı; ardından Zeyla', Yemen'in Hudeyde sancağına bağlı bir nahiye merkezi oldu. Somali kıyısı böylece Yemen üzerinden idare edilmeye başlandı.",
  kaynak:"TDV `zeyla`: \"1849'da Kıbrıslı Tevfik Paşa'nın yaptığı seferin ardından Zeyla‘, Yemen'in Hudeyde sancağına bağlı bir nahiye merkezi oldu\"" },

{ kimlik:"m-015539","toprak":true,  taraflar:["habesistan"], t:"1853-01-01", b:"Kassa'nın feodal beyleri yenerek Begamder, Tigre ve Şüve'yi ele geçirmesi", tur:"savas", onem:5, dunya:1, kapsam:"ic", yer_id:"Debre Tabor",
  etiket:["askeri","isyan","konu-askeri","konu-isyan"],
  d:"Güçlenen Kassa adlı feodal yönetici diğer beyleri yenerek Begamder, Tigre ve Şüve'nin bir kısmını ele geçirdi. Seksen dört yıllık Prensler Çağı'nı kapatan birleştirme savaşları böyle başladı.",
  kaynak:"TDV `etiyopya`: \"1853 yılında güçlenen Kassa adında bir feodal yönetici diğer beyleri yenerek Begamder, Tigre ve Şüve'nin bir kısmını ele geçirdikten sonra\"", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [celiski]: KISMEN teyit, KISMEN ÇELİŞKİ: 1853 yılı UNESCO GHA VI ile uyumlu (Kassa, Ras Ali ile Webe'nin birleşik ordusunu 1853'te yendi, Debre Tabor'u yaktı) ancak TDV'nin «Tigre ve Şüve'yi 1853'te ele geçirmesi» iddiası akademik kaynakta yok: Gojam 1854, Tigre (Webe) 1855'te alındı; Şüve'nin fethi Tewodros'un taç giymesinden sonradır (GHA VI). EAH süreci 1852-1855 aralığına yayar. Yani «1853» yalnız Begamder (Ali) için doğru. Yıl düzeyinde kayma. Etiyopya takvimi çevirisi gerekmedi. Tam metin okundu. [k2: Pankhurst, «Ethiopia and Somalia», GHA VI (1989), ch.15, s.390: «Kassa routed their combined armies in 1853, and burnt Ali's capital, Dabra Tabor … Kassa attacked and captured [Bern of Gojam] in 1854 … In the following year he marched against Webe … and defeated him at Darasge» · Crummey, Encyclopedia of African History (2005): «between 1852 and 1855, defeated all the other great lords» · https://archive.org/download/j.f.adeajayigeneralhistoryofafricavolum/%5BJ._F._Ade_Ajayi%5D_General_History_of_Africa%2C_Volum_djvu.txt] ÖNERİ (uygulanmadı, karar KASA/Emre): alan: b/d — «1853'te Begemder (Ras Ali) yenildi; Gojam 1854; Tigre (Webe) 1855; Şüve 1855-56'da» olarak ayrıştırma; t=1853 yalnız Begemder zaferi için; Tigre/Şüve için ayrı yıl gerekir." },

{ taraflar: ["habesistan"], kimlik:"m-015588","toprak":true,  t:"1855-02-11", b:"II. Tewodros'un taç giymesi — Etiyopya'nın yeniden birleşmesi", tur:"hukumdar", onem:5, dunya:2, kapsam:"ic", yer_id:"Debre Tabor",
  etiket:["hanedan","idari","konu-idari","konu-hanedan"],
  d:"Kassa kendini II. Tewodros adıyla bütün Etiyopya'nın imparatoru ilân etti. Zemene Mesafint sona erdi; modern Etiyopya devletinin kuruluşu bu tarihe bağlanır.",
  kaynak:"TDV `etiyopya`: \"Tewodros adıyla bütün Etiyopya'nın imparatoru ilân etti (1855)\" · gün data/devletler.js `habesistan` künyesinden devralındı" },

{ kimlik:"m-015799","toprak":false,  taraflar:["habesistan"], t:"1864-01-01", b:"Tewodros'un İngiliz heyetini Mekdelâ Kalesi'ne hapsetmesi", tur:"diplomasi", onem:4, dunya:2, kapsam:"dis", yer_id:"Mekdelâ",
  etiket:["diplomasi","konu-diplomasi"],
  d:"1860'tan itibaren Batılılarla arası açılan Tewodros, misyonerlerin ülkesi aleyhindeki yazıları sebebiyle bazı konsolos ve Avrupalıları, 1864'te de gönderilen İngiliz heyetini Mekdelâ Kalesi'ne hapsetti. Bu tutuklama, üç yıl sonra İngiliz seferinin gerekçesi olacaktır.",
  kaynak:"TDV `etiyopya`: \"1864'te de gönderilen İngiliz heyetini Magdala Kalesi'ne hapsetti\"" },

{ kimlik:"m-015827","toprak":true,  taraflar:["habesistan"], t:"1865-01-01", b:"Masavva ve Sevâkin'in Mısır Hidivi İsmâil Paşa'ya verilmesi", tur:"idari", onem:5, dunya:2, kapsam:"dis", yer_id:"Masavva",
  etiket:["idari","ticaret","konu-idari","konu-ekonomi"],
  d:"Masavva ve Sevâkin'in yönetimi 1865'te Mısır Hidivi İsmâil Paşa'ya verildi; Dehlek adaları da bunlarla birlikte Mısır emlâkine dâhil edilerek kaymakamlık statüsünde teşkilâtlandırıldı. (27 Mayıs 1866 tarihli ferman düzenlemeyi teyit etti.) Kızıldeniz'in Afrika kıyısı böylece Osmanlı'nın doğrudan idaresinden çıktı.",
  kaynak:"TDV `habes-eyaleti`: \"Masavva‘ ve Sevâkin'in yönetimi 1865'te Mısır Hidivi İsmâil Paşa'ya verildi\" · TDV `zeyla`: \"27 Mayıs 1866'da çıkarılan bir fermanla ... Sevâkin ve Masavva‘ kaymakamlıkları Mısır valiliğinin denetimine verildi\" · dunya puanı kronoloji_misir.js 1865-01-01 kaydından devralındı" },

{ kimlik:"m-015898", taraflar:["habesistan"], t:"1868-04-13", b:"İngiliz Mekdelâ seferi ve Tewodros'un intiharı", tur:"savas", onem:5, dunya:3, kapsam:"dis", yer_id:"Mekdelâ",
  etiket:["askeri","hanedan","konu-askeri","konu-hanedan"],
  d:"1867-1868'de İngilizler Etiyopya'ya savaş açtı; Tewodros'un kurmaya çalıştığı birlik, İngilizlerin satın aldığı kabile reislerinin isyanıyla bozuldu ve Tigreliler İngiliz ordusunun kendi topraklarından geçmesine izin verdi. Hiçbir mukavemetle karşılaşmadan Mekdelâ önlerine gelen İngilizler karşısında Tewodros intihar etti.",
  kaynak:"TDV `etiyopya`: \"İngilizler'in hiçbir mukavemetle karşılaşmadan Magdala önlerine gelmesi üzerine Tewodros intihar etti (1868)\" · C. R. Markham, A History of the Abyssinian Expedition (1869), s.343-345, https://archive.org/details/india.history.resource.89995: saldırı günü «This was on Easter Monday.» · Enciclopedia Italiana (Treccani), «Teodoro imperatore di Abissinia», https://www.treccani.it/enciclopedia/teodoro-imperatore-di-abissinia_(Enciclopedia-Italiana)/: «batté l'esercito abissino a Magdala (13 aprile 1868)»", ic_not_kaynak:"(hakem ajanı okudu, celiski-hakem3-1210) | (ajan okudu, WebFetch özeti)",
  ic_not:"Gün 13 Nisan 1868 (celiski-hakem3-1210, aday 33; Ç31). TDV yalnız yıl verir, çelişen gün yok. Markham Paskalya Pazartesisi der; 13 Nisan karşılığı 1868 Paskalyasından (12 Nisan) hesaptır. Bu güncellemeyi yazan oturum kaynakları yeniden açmadı. || 16.12 YENİ-DÜNYALAR DENETİMİ [teyit]: çift teyit (üçüncü kaynak olarak): mevcut ic_not Markham (Easter Monday) + Treccani + TDV yıl; UNESCO GHA VI (Pankhurst) saldırı günü olarak doğrudan «13 April» yazar ve intiharı aynı sahnede anlatır — 13 Nisan 1868 günü bağımsız bir akademik kaynakta açıkça teyitli. EAH yıl (1868) ve Maqdala'yı verir. Takvim: 1868 Gregoryen, çevirme gerekmedi; Etiyopya takvimi çevirisi gerekmedi. Tam metin okundu. [k2: Pankhurst, «Ethiopia and Somalia», GHA VI (1989), ch.15, s.401: «the British launched an assault on Magdala on 13 April … Tewodros … placed his pistol to his mouth, and pulled the trigger» · Encyclopedia of African History (2005): Tewodros Maqdala'da intihar etti (Tewodros II, Era of 1855-1868) · https://archive.org/download/j.f.adeajayigeneralhistoryofafricavolum/%5BJ._F._Ade_Ajayi%5D_General_History_of_Africa%2C_Volum_djvu.txt] ÖNERİ (uygulanmadı, karar KASA/Emre): alan: ic_not — GHA VI (Pankhurst, s.401) eklensin: «13 Nisan günü üç bağımsız kaynakta». | 17.12 P6: mukerrer kronoloji_habesistan_a Tewodros olumu (t 1868-04-13, II. Tewodros, Magdala'nın düşmesi sırasında öldü) bu kayda birlestirildi; kaynagi: 1911 Encyclopaedia Britannica, 'Abyssinia' (en.wikisource.org), History §§21-22: \"On the death of Theodore (13th April 1868)\"; \"the English troops left the country in May 1868\"" },

{ kimlik:"m-016005","toprak":false,  taraflar:["habesistan"], t:"1872-01-01", b:"IV. Yohannes'in İngiliz desteğiyle imparator olması", tur:"hukumdar", onem:5, dunya:2, kapsam:"ic", yer_id:"",
  etiket:["hanedan","idari","konu-idari","konu-hanedan"],
  d:"Tewodros'un ölümünden sonra ortaya çıkan feodal beyler kendi bölgelerinde hâkimiyet kurarken, Tigre beyi askerî başarıları sayesinde 1872'de İngilizlerin de desteğiyle IV. Yohannes adıyla imparator oldu. Merkezî hıristiyan otorite yeniden kuruldu.",
  kaynak:"TDV `etiyopya`: \"Tigre beyi askerî başarılarından dolayı 1872'de İngilizler'in de desteğiyle IV. ...\"", yer_id:"Aksum", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [teyit]: çift teyit (üç kaynak): TDV + UNESCO GHA VI + EAH: taç giyme Ocak 1872, İngiliz (Napier) silâhı desteği. AY teyitli (Ocak 1872), GÜN iki akademik kaynakta da yok. t=1872-01-01 ayın ilk günü yer tutucu olarak kalabilir ama «gün teyitsiz» notu şart. Etiyopya takvimi çevirisi gerekmedi. Tam metin okundu. [k2: Pankhurst, GHA VI (1989), ch.15: «Kassa of Tigre … was crowned Emperor Yohannes IV at Axum in January 1872» (İngiliz silâh hediyesi anılır) · Encyclopedia of African History (2005), «Ethiopia: Johannes IV, Era of (1868-1889)»: «emerged victorious, thanks to the firearms he received from Lord Napier … crowned as Emperor Johannes IV in January 1872» · https://archive.org/download/j.f.adeajayigeneralhistoryofafricavolum/Encyclopedia%20of%20African%20History_djvu.txt] ÖNERİ (uygulanmadı, karar KASA/Emre): alan: ic_not — «Ocak 1872 (ay teyitli); gün teyitsiz»." },

{ kimlik:"m-016007","toprak":false,  odak_yer:["Gondar","Bahır Dar","Hartum"], taraflar:["habesistan"], t:"1872-01-02", b:"Hidiv İsmâil Paşa'nın Mavi Nil kaynaklarını ilhak teşebbüsünün başarısızlığı", tur:"savas", onem:4, dunya:2, kapsam:"dis", yer_id:"",
  etiket:["askeri","ekonomi","konu-askeri","konu-ekonomi"],
  d:"1872'de Hidiv İsmâil Paşa, İngilizlerin de teşvikiyle Mavi Nil'in kaynak yerlerini Mısır'a ilhak etmek istedi, fakat başarısızlığa uğradı. Nil sularının denetimi meselesi Mısır-Etiyopya ilişkilerinin değişmez ekseni olarak kaldı.",
  kaynak:"TDV `etiyopya`: \"1872'de Hidiv İsmâil Paşa İngilizler'in de teşvikiyle Mavi Nil'in kaynak yerlerini Mısır'a ilhak etmek istedi, fakat başarısızlığa uğradı\"", odak_kimlik:["habesistan"], kapsam_genis:true },

{ kimlik:"m-016022","toprak":true,  taraflar:["habesistan"], t:"1873-01-01", b:"Masavva'ın Doğu Sudan vilâyetine bağlanması", tur:"idari", onem:2, dunya:1, kapsam:"dis", yer_id:"Masavva",
  etiket:["idari","konu-idari"],
  d:"Hidiv İsmâil Paşa, Masavva'ı Werner Münzinger'i vali tayin ettiği Doğu Sudan vilâyetine bağladı. Mısır'ın Kızıldeniz kıyısındaki idaresi böylece tek elde toplandı.",
  kaynak:"TDV `masavva`: \"Werner Münzinger'i vali tayin ettiği Doğu Sudan vilâyetine bağladı (1873)\"" },

{ kimlik:"m-016047","toprak":false,  taraflar:["habesistan"], t:"1874-01-01", b:"Mısır'ın Masavva üzerinden Etiyopya'ya üç askerî seferi", tur:"savas", onem:4, dunya:2, kapsam:"dis", yer_id:"Masavva",
  etiket:["askeri","toprak","konu-askeri"],
  d:"1874'ten sonra İsmâil Paşa, Masavva üzerinde hak iddia eden Etiyopya'ya karşı üç askerî sefer düzenledi. Seferlerin hiçbiri kalıcı sonuç vermedi; Mısır'ın Habeşistan'a yayılma denemesi burada tıkandı.",
  kaynak:"TDV `masavva`: \"1874'ten sonra İsmâil Paşa, Masavva‘ üzerinde hak iddia eden Etiyopya'ya karşı üç askerî sefer düzenledi\"" },

{ kimlik:"m-016106", taraflar:["habesistan"], t:"1877-01-01", b:"İngiltere-Mısır antlaşması: Osmanlı'nın Bâbülmendep-Zeyla' sahilindeki hakkının tanınması", tur:"antlasma", onem:4, dunya:2, kapsam:"dis", yer_id:"Zeyla",
  etiket:["diplomasi","antlasma","konu-diplomasi"],
  d:"1877'de İngiltere ile Mısır arasında yapılan anlaşma sonrasında İngilizler, Osmanlıların Bâbülmendep ile Zeyla' arasındaki sahil üzerindeki hak iddialarını kabul ettiler. Antlaşmaya göre Mısır, Osmanlı hâkimiyetini tanımak şartıyla Re'sühâfûn sahiline kadar genişleyebilecekti; ancak Osmanlı Devleti İngiltere'nin niyetinden şüphe ettiği için antlaşmayı tasdik etmedi.",
  kaynak:"TDV `etiyopya`: \"1877'de İngiltere ile Mısır arasında yapılan anlaşma sonrasında İngilizler, Osmanlılar'ın Bâbülmendep ve Zeyla‘ arasındaki sahil üzerinde hak iddialarını kabul ettiler\" · TDV `habes-eyaleti`: \"Osmanlı Devleti ... 1877 antlaşmasını tasdik etmedi\"" },

{ kimlik:"m-016196","toprak":true,  taraflar:["habesistan"], t:"1879-09-30", b:"II. Abdülhamid'in Zeyla'-Re'sülhâfun sahiline Osmanlı bayrağı dikilmesi emri", tur:"idari", onem:4, dunya:2, kapsam:"dis", yer_id:"Zeyla",
  etiket:["idari","diplomasi","konu-idari","konu-diplomasi"],
  d:"30 Eylül 1879 tarihli telgrafla hidivliğe, Zeyla'dan Re'sülhâfun'a kadar uzanan sahillerin Osmanlı sınırları içine alınması, buraya dirayetli bir memurla bir vapur gönderilmesi, Osmanlı bayrağı dikilmesi, belli miktarda asker bulundurulması ve bir fener yaptırılması emredildi. Avrupa paylaşımı hızlanırken Osmanlı hukukî iddiasını görünür kılmaya çalışıyordu.",
  kaynak:"TDV `zeyla`: \"30 Eylül 1879'da gelen telgrafta Zeyla‘dan Re'sülhâfun'a kadar uzanan sahillerin Osmanlı Devleti sınırları içine alınması ... emredilmişti\"" },

{ kimlik:"m-016300","toprak":true,  taraflar:["habesistan"], t:"1884-06-03", b:"Hewett (Adve) Antlaşması — Bogos'un Habeşistan'a bırakılması", tur:"antlasma", onem:5, dunya:3, kapsam:"dis", yer_id:"Kerene",
  etiket:["antlasma","toprak","konu-askeri","konu-diplomasi"],
  d:"Sudan'daki Mehdî hareketi sebebiyle Mısır, Etiyopya ve İngiltere arasında Adve (Hewett) Antlaşması imzalandı; Bogos (Kerene) bölgesi Habeşistan'a bırakıldı ve Masavva limanından Etiyopya'ya silâh dâhil bütün malların transit geçişi serbest bırakıldı. Etiyopya'nın denize çıkışı ilk defa antlaşmayla güvence altına alındı — ve bir yıl sonra İtalya bu güvenceyi çiğneyecektir.",
  kaynak:"TDV `etiyopya`: \"Sudan'daki Mehdî hareketi sebebiyle 1884'te imzalanan Adve Antlaşması Mısır, Etiyopya ve İngiltere arasında akdedildi\" · TDV `masavva`: \"1884 Adve Antlaşması\"", ic_not_kaynak:"gün olaylar_ek9.js 1884-06-03 kaydından alındı", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [teyit]: çift teyit: TDV etiyopya/masavva (yalnız 1884) + Hertslet (birincil antlaşma neşri: \"Adowa, 3rd June, 1884\"); konvansiyon: Gregoryen. Atlas günü olaylar_ek9.js'ten gelmişti; birincil neşirle doğrulandı. Bogos'un bırakılması Madde metni ayrıca okunmadı. [k2: E. Hertslet, The Map of Africa by Treaty, Londra: Foreign Office, 1896 baskısı (https://archive.org/details/mapofafricabytre01hert), Cilt I, No.3: \"TREATY, Great Britain, Ethiopia, and Egypt. Signed at Adowa, 3rd June, 1884\" (Hewett, Mason; \"Adowa, 3rd June, 1884\")]" },

{ kimlik:"m-016287","toprak":true,  taraflar:["habesistan"], t:"1884-01-01", b:"Osmanlı'nın Zeyla'-Masavva arasındaki sahilde idareyi yeniden kurması", tur:"idari", onem:3, dunya:1, kapsam:"dis", yer_id:"Zeyla",
  etiket:["idari","diplomasi","konu-idari","konu-diplomasi"],
  d:"İngiltere Mısır'ı işgal edip Sudan, Somali ve Kızıldeniz sahillerine yerleşmeye başlayınca Osmanlı Devleti işgal edilen yerlerde diplomatik yollardan hak iddiasında bulundu ve Zeyla' ile Masavva arasındaki sahilde tekrar idaresini tesis etti. Bu idare Mısır'ın malî sıkıntısı yüzünden ertesi yıl Yemen vilâyetine devredilecektir.",
  kaynak:"TDV `habes-eyaleti`: \"Zeyla‘ ile Masavva‘ arasındaki sahilde tekrar idaresini tesis etti (1884)\"" },

{ kimlik:"m-016323","toprak":true,  taraflar:["habesistan"], t:"1885-02-05", b:"İtalya'nın Masavva'ı işgali — Osmanlı bayrağının Kızıldeniz batı kıyısından inişi", tur:"toprak", onem:5, dunya:3, kapsam:"dis", yer_id:"Masavva",
  etiket:["askeri","toprak-kayip","konu-askeri"],
  d:"1882'de güneydeki Assab'ı sömürgeleştiren İtalyanlar, İngiltere'nin daveti üzerine 5 Şubat 1885'te Osmanlı bayrağının dalgalandığı ve Mısır askerinin bulunduğu Masavva'a girdiler. 1884 Adve Antlaşması'na rağmen Etiyopya'ya silâh transitine izin vermediler; Eritre sömürgesinin ve Etiyopya ile otuz yıl sürecek çekişmenin temeli atıldı.",
  kaynak:"TDV `masavva`: \"5 Şubat 1885'te Masavva‘a girdiler\" · TDV `etiyopya`: \"Osmanlılar'a bağlı bir muhafızlık olan Masavva‘ı 5 Şubat 1885'te zaptettiler\"", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [celiski]: ÇELİŞKİ (2 gün): TDV (iki madde: `masavva`, `etiyopya`) 5 Şubat 1885; UNESCO GHA VII (Akpan/Pankhurst) 3 Şubat 1885 verir. EAH yalnız 1885. TDV'ye karşı tek akademik kaynak + ikinci teyit yok → hakemli kural gereği TDV günü kalır, çelişki ic_not'ta beyan edilir. Farkın nedeni (iniş vs. bayrak/zapt) araştırılmadı. Etiyopya takvimi çevirisi gerekmedi. Tam metin okundu. [k2: Akpan, «Liberia and Ethiopia, 1880-1914», GHA VII (1985), ch.11: «on 3 February 1885, the Italians seized Massawa» · Encyclopedia of African History (2005): «occupy Massawa in 1885 on the withdrawal of the Egyptians» (gün yok) · https://archive.org/stream/j.f.adeajayigeneralhistoryofafricavolum/General%20History%20of%20Africa,%20Volume%207_%20Africa%20under%20Colonial%20Domination,%201880-1935%20(%20PDFDrive.com%20)_djvu.txt] ÖNERİ (uygulanmadı, karar KASA/Emre): alan: ic_not — «TDV 5 Şubat; GHA VII 3 Şubat 1885» çelişki beyanı; t değişmez (Değişmez 2 ±30 gün etkilenmez)." },

{ kimlik:"m-016317","toprak":true,  taraflar:["habesistan"], t:"1885-01-01", b:"Habeş sahilinin Yemen vilâyeti tarafından idaresine karar verilmesi", tur:"idari", onem:2, dunya:1, kapsam:"ic", yer_id:"Zeyla",
  etiket:["idari","konu-idari"],
  d:"Mısır'ın malî sıkıntısı yüzünden Zeyla'-Masavva sahilinin Yemen vilâyeti tarafından idaresine karar verildi. Osmanlı'nın Afrika kıyısındaki son idarî düzenlemesidir.",
  kaynak:"TDV `habes-eyaleti`: \"Mısır'ın malî sıkıntı içinde bulunması yüzünden buranın Yemen vilâyeti tarafından idaresine karar verildi (1885)\"" },

{ kimlik:"m-016347","toprak":true,  taraflar:["habesistan"], t:"1886-01-01", b:"Dehlek adalarının İtalya tarafından işgali", tur:"toprak", onem:3, dunya:2, kapsam:"dis", yer_id:"",
  etiket:["toprak-kayip","konu-askeri"],
  d:"1865'te Mısır emlâkine dâhil edilinceye kadar Habeş eyaletine bağlı kalan Dehlek takımadası 1886'da İtalya tarafından işgal edildi. Masavva'ın karşısındaki bu stratejik adalar Eritre sömürgesinin deniz ayağını tamamladı.", ic_not_d:"Dehlek atlasta yerleşim olarak KAYITLI DEĞİL.",
  kaynak:"TDV `dehlek`: \"Habeş eyaletine bağlı kalan Dehlek 1886 yılında İtalya tarafından işgal edildi\"", yer_id:"Dahlak" },

{ kimlik:"m-016354","toprak":false,  taraflar:["habesistan"], t:"1887-01-01", b:"İtalya-Etiyopya çatışması ve İtalyan birliklerinin yenilgisi", tur:"savas", onem:4, dunya:2, kapsam:"dis", yer_id:"",
  etiket:["askeri","konu-askeri"],
  d:"1887'de Tigre'ye giden İtalyan heyetinin hapsedilmesi ve onu kurtarmak amacıyla yola çıkan birliğin yenilmesi üzerine İtalya ile Etiyopya arasında çatışma çıktı ve İtalyan birlikleri yenilgiye uğradı. İtalyanlar bunun üzerine 18.000 kişilik büyük bir ordu hazırladılar.",
  kaynak:"TDV `masavva`: \"1887 yılında İtalya ile Etiyopya arasında çatışma çıktı ve İtalyan birlikleri yenilgiye uğradı\" · TDV `etiyopya`: \"1887'de giden heyetin Tigre'de hapsedilmesi ... İtalyanlar 18.000 kişilik büyük bir ordu hazırladılar\"", yer_id:"Masavva" },

{ kimlik:"m-016372","toprak":false,  taraflar:["habesistan"], t:"1888-03-01", b:"Mehdî kuvvetlerinin Gondar'ı yakması ve Habeş ordusunun geri çekilmesi", tur:"savas", onem:5, dunya:2, kapsam:"dis", yer_id:"Gondar",
  etiket:["askeri","sehircilik","konu-askeri","konu-imar"],
  d:"1888 Martında Habeşler 100.000 kişilik bir orduyla İtalyanların karşısına çıktılarsa da Mehdî'nin Amhare'ye girip başkent Gondar'ı yakması sebebiyle geri çekildiler. İki cephede birden savaşmak zorunda kalan krallık, İtalya'ya karşı kesin hamlesini sekiz yıl erteledi.",
  kaynak:"TDV `etiyopya`: \"1888 Martında Habeşler 100.000 kişilik bir orduyla İtalyanlar'ın karşısına çıktılarsa da Mehdî'nin Amhare'ye girip başşehir Gondar'ı yakması sebebiyle geri çekildiler\"" },

{ kimlik:"m-016396","toprak":false,  taraflar:["habesistan"], t:"1889-03-10", b:"IV. Yohannes'in Metemme'de Mehdî kuvvetlerine karşı savaşırken ölmesi", tur:"savas", onem:5, dunya:2, kapsam:"dis", yer_id:"Metemma",
  etiket:["askeri","hanedan","konu-askeri","konu-hanedan"],
  d:"Yohannes, Gondar'ın intikamını almak için Mehdî kuvvetlerinin üzerine yürüdü; ancak Metemme'de yapılan savaşta öldü ve yerine oğlu Ras Mangasya geçti. Bir imparatorun savaş meydanında ölümü, Şüve kralı Menelik'in önünü açtı.",
  kaynak:"TDV `etiyopya`: \"Metemme'de yapılan savaşta öldü ve yerine oğlu Ras Mangasya geçti (1889)\"", ic_not_kaynak:"gün data/devletler.js `habesistan` künyesindeki 1889-05-02 kaydından FARKLI: künye Uccialli gününü taşıyor, bu ayrı olaydır", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [duzeltme]: iki bağımsız akademik kaynak (UNESCO GHA VII + EAH) Matamma'da 10 Mart 1889'u verir; atlas 9 Mart yazıyor ve ic_not'ta günün künyeden devralındığını söylüyor (atlas referans değildir); TDV yalnız 1889. EAH kendi içinde de «died a few days later» der — savaş günü ile ölüm günü ayrışabilir (ölümün 10 Mart olduğu iki kaynakta, savaşın 9 Mart olduğu bu oturumda okunamadı). Madde başlığı ölümü anlatıyor → 10 Mart. Takvim: Gregoryen, 1582 sonrası; Etiyopya takvimi çevirisi gerekmedi. Tam metin okundu. [k2: Akpan, «Liberia and Ethiopia, 1880-1914», GHA VII (1985), ch.11: «at the close of a victorious battle on 10 March 1889, was mortally wounded by a stray bullet» · Encyclopedia of African History (2005), «Ethiopia: Era of Menilik»: «the death of Emperor Yohannes IV on March 10, 1889, at the Battle of Matamma» (aynı eserin Johannes maddesi: «died in March 1889»/«a few days later») · https://archive.org/stream/j.f.adeajayigeneralhistoryofafricavolum/General%20History%20of%20Africa,%20Volume%207_%20Africa%20under%20Colonial%20Domination,%201880-1935%20(%20PDFDrive.com%20)_djvu.txt] ÖNERİ (uygulanmadı, karar KASA/Emre): alan: t — 1889-03-09 → 1889-03-10 (GHA VII + EAH çift teyit; neden: iki akademik kaynak ölüm/ölümcül yaralanma günü 10 Mart). Savaş günü ayrı madde olarak 9 Mart ise ikinci kaynakla doğrulanmalı. 16.12 TARİH DÜZELTİLDİ: 1889-03-09 → 1889-03-10; çift teyit: k1 Akpan, «Liberia and Ethiopia, 1880-1914», UNESCO General History of Africa VII (1985), bl. 11 («on 10 March 1889, was mortally wounded») + k2 Shillington (ed.), Encyclopedia of African History (2005), «Ethiopia: Era of Menilik» («the death of Emperor Yohannes IV on March 10, 1889, at the Battle of Matamma»). Madde ölümü anlatır → 10 Mart; savaşın kendisi 9 Mart olabilir (EB1911 Abyssinia, kronoloji_habesistan_a.js başlık notu) — ayrı savaş maddesi yazılırsa 9 Mart ikinci kaynakla teyit edilmeli. Değişmez 2: bu dosya Değişmez 2 evreninde değil (olaylar*/kronoloji_sinir* değil), 1889-03 civarında d:/v:/s: kırılması yok (16.12 hafif ölçüm)." },

{ taraflar: ["habesistan", "italya"], kimlik:"m-016397","toprak":true,  t:"1889-05-02", b:"Wichale (Uccialli) Antlaşması — Menelik'in İtalya ile anlaşması", tur:"antlasma", onem:5, dunya:4, kapsam:"dis", yer_id:"",
  etiket:["antlasma","toprak-kayip","konu-askeri","konu-diplomasi"],
  d:"İtalyanlar güçlenen Şüve Kralı Menelik'i negus ilân edip yanlarına çekmeye çalıştılar; Menelik ilk iş olarak 2 Mayıs 1889'da onlarla Wichale (Uccialli) Antlaşması'nı imzaladı ve Masavva'dan Keselâ'ya uzanan bir çizginin kuzeyindeki toprakları İtalya'ya verdi. Antlaşmanın Amharca ve İtalyanca metinleri arasındaki fark — İtalya'nın himaye iddiası — Adva Savaşı'na giden yolu açacaktır.",
  kaynak:"TDV `etiyopya`: \"Menelik de ilk iş olarak 2 Mayıs 1889'da onlarla Wichale (Uccialli) Antlaşması'nı imzaladı\" · TDV `masavva`: \"Menelik ile yaptıkları Wichale (Uccialli) Antlaşması ile Kızıldeniz kıyısındaki bazı toprakları ele geçirdiler (2 Mayıs 1889)\"", yer_kon:[11.5,39.6], ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [teyit]: çift teyit (üç kaynak): TDV (iki madde) + UNESCO GHA VII + EAH: 2 Mayıs 1889, Wichale. Gün ve yıl tam. Takvim: Gregoryen; Etiyopya takvimi çevirisi gerekmedi. Not: GHA VII bunun Yohannes'in ölümünden «iki aydan az» sonra olduğunu söyler (10 Mart ↔ 2 Mayıs: 53 gün) — m-016396 düzeltmesiyle tutarlı. Tam metin okundu. [k2: Akpan, «Liberia and Ethiopia, 1880-1914», GHA VII (1985), ch.11: «This friendship culminated on 2 May 1889 … in a Treaty of Peace and Amity signed between Menelik and Italy at the Ethiopian village of Wuchale» · Encyclopedia of African History (2005), Menilik maddesi: «Menelik signed the Treaty of Wuchale with the Italians on May 2, 1889» · https://archive.org/stream/j.f.adeajayigeneralhistoryofafricavolum/General%20History%20of%20Africa,%20Volume%207_%20Africa%20under%20Colonial%20Domination,%201880-1935%20(%20PDFDrive.com%20)_djvu.txt]" },

{ kimlik:"m-016399","toprak":false,  taraflar:["habesistan"], t:"1889-06-01", b:"Ras Mangasya'nın yenilgisi ve Menelik'in imparatorluğunun kabulü", tur:"savas", onem:4, dunya:1, kapsam:"ic", yer_id:"",
  etiket:["askeri","hanedan","konu-askeri","konu-hanedan"],
  d:"Wichale Antlaşması'na karşı çıkan Ras Mangasya, 1889 Haziranında Adve'ye kadar yürüyen İtalyanlara yenildi ve Menelik'in imparatorluğunu kabul etmek zorunda kaldı. Süleymanî tacı Tigre'den Şüve'ye geçti.",
  kaynak:"TDV `etiyopya`: \"Ras Mangasya karşı çıktıysa da 1889 Haziranında Adve'ye kadar yürüyen İtalyanlar'a yenildi ve Menelik'in imparatorluğunu kabul etmek zorunda kaldı\"", yer_kon:[14.163,38.899], ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [celiski]: ÇELİŞKİ: TDV İtalyanların Adve'ye 1889 Haziranında yürüdüğünü ve Mangasya'nın o zaman yenildiğini söyler; UNESCO GHA VII İtalyanların Mareb'i geçip Adwa'yı Ocak 1890'da işgal ettiğini söyler (1889 Haziranı değil). İkinci akademik kaynak bulunamadı (EAH ayrıntı vermiyor). Hakemli kural: teyit çıkmadıkça TDV kalır; çelişki ic_not'ta beyan edilmeli. Yıl kayması 7 ay (1889-06 ↔ 1890-01) → Değişmez 2 çevresinde dikkat. Etiyopya takvimi çevirisi yok. [k2: Akpan, «Liberia and Ethiopia, 1880-1914», GHA VII (1985), ch.11, s.269: «they crossed the Mareb river and occupied the town of Adowa in January 1890. They then informed Ras Mangasha…» · https://archive.org/stream/j.f.adeajayigeneralhistoryofafricavolum/General%20History%20of%20Africa,%20Volume%207_%20Africa%20under%20Colonial%20Domination,%201880-1935%20(%20PDFDrive.com%20)_djvu.txt] ÖNERİ (uygulanmadı, karar KASA/Emre): alan: ic_not — «TDV Haziran 1889; GHA VII Ocak 1890 Adwa işgali» çelişki beyanı; üçüncü kaynak (Marcus, Life and Times of Menelik II 1975; Rubenson 1976) okunmadan t değişmez." },

{ kimlik:"m-016387","toprak":false,  taraflar:["habesistan"], t:"1889-01-01", b:"Menelik'in Kudüs'teki kilise meselesiyle Osmanlı hükümetine heyet göndermesi", tur:"diplomasi", onem:2, dunya:1, kapsam:"dis", yer_id:"",
  etiket:["diplomasi","din","konu-diplomasi","konu-din"],
  d:"Menelik 1889 yılında Kudüs'teki bir kilise münasebetiyle Osmanlı hükümetine bir heyet gönderdi. Habeş kilisesinin Kudüs'teki hakları, iki devlet arasındaki en eski ve en sürekli temas konusudur.",
  kaynak:"TDV `etiyopya`: \"Menelik, 1889 yılında Kudüs'teki bir kilise münasebetiyle Osmanlı hükümetine bir heyet gönderdi\"", yer_id:"Kudüs" },

{ kimlik:"m-016410","toprak":false,  taraflar:["habesistan"], t:"1890-01-01", b:"Adisababa'nın başkent yapılması", tur:"idari", onem:5, dunya:2, kapsam:"ic", yer_id:"Addis",
  etiket:["idari","sehircilik","konu-idari","konu-imar"],
  d:"Wichale Antlaşması'yla kuzeyi İtalya'ya bırakan Menelik, kalan Etiyopya topraklarında birliği sağlamaya çalıştı ve Adisababa'yı başkent yaptı. Ülkenin siyasî ağırlık merkezi kuzeydeki Tigre-Gondar hattından güneydeki Şüve'ye kalıcı olarak kaydı.",
  kaynak:"TDV `etiyopya`: \"Menelik geri kalan Etiyopya topraklarında birliği temin etmeye çalıştı ve Adisababa'yı başşehir yaptı (1890)\"", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [celiski]: ÇELİŞKİ: iki bağımsız akademik kaynak (UNESCO GHA VII «1880'lerin ortası»; EAH «1886 kuruluş, 1887 kalıcı yerleşim, 1906 resmî ad») Adisababa'yı 1886-87 civarına yerleştirir; TDV 1890'da «başkent yaptı» der. Fark: «kuruluş/yerleşme» ile «başkent statüsü» kavramı ayrı olabilir; EAH Entoto'dan Addis Ababa'ya geçişi 1886-87'de kuruluşla birlikte anlatır, 1890 tarihli bir olayı yazmaz. TDV'nin 1890'ı akademik kaynakta doğrulanmadı. Hakemli kural: teyit (iki kaynak aynı yıl 1886) kısmen var; ancak GHA VII yalnız «mid 1880s» der → tam eşleşme yok, TDV kalır, çelişki beyan edilir. Etiyopya takvimi çevirisi yok. [k2: Encyclopedia of African History (2005), «Addis Ababa», s.13: «The establishment of the town by King Menelik II in 1886 ended a period of shifting Ethiopia's capital … Queen Taytu settled fully in 1887 … Officially the name … changed from Entoto to Addis Ababa in 1906» (P. P. Garretson, A History of Addis Ababa from Its Foundation in 1886 to 1910, Wiesbaden: Harrassowitz 2000'e dayanır) · Akpan, GHA VII (1985), ch.11: «the foundation in the mid 1880s of the capital, Addis Ababa» · https://archive.org/download/j.f.adeajayigeneralhistoryofafricavolum/Encyclopedia%20of%20African%20History_djvu.txt] ÖNERİ (uygulanmadı, karar KASA/Emre): alan: ic_not/t — «TDV 1890; EAH 1886 kuruluş + 1887 yerleşme; GHA VII mid-1880s» çelişki beyanı; üçüncü kaynak (Garretson 2000) okunup 1886/1887'ye çekilebilir (neden: iki akademik kaynak başkent kuruluşunu 1890 öncesine koyuyor)." },

{ taraflar: ["habesistan", "italya"], kimlik:"m-016514","toprak":true,  t:"1896-03-01", b:"Adva Muharebesi — İtalya'nın yenilgisi ve Etiyopya bağımsızlığının korunması", tur:"savas", onem:5, dunya:3, kapsam:"dis", yer_id:"",
  etiket:["askeri","toprak","konu-askeri"],
  d:"1895'te saldırıya geçen İtalyanlar, Rusların silâhlandırdığı Etiyopyalılar karşısında önce Adve'de, ardından Makalle'de ağır bir yenilgiye uğradılar. Adva, bir Afrika devletinin bir Avrupa ordusunu meydan savaşında yendiği tek büyük örnek olarak Afrika'nın paylaşılması çağının istisnasıdır.", ic_not_d:"Adva atlasta yerleşim olarak KAYITLI DEĞİL — en önemli yer_id eksiği.",
  kaynak:"TDV `etiyopya`: \"1895'te saldırıya geçen İtalyanlar ... önce Adve'de, daha sonra Makalle'de ağır bir yenilgiye uğradılar\" · dunya puanı kronoloji_italya.js 1896-03-01 kaydından devralındı (onem 4, dunya 3)", yer_kon:[14.163,38.899] },

{ kimlik:"m-016529","toprak":true,  taraflar:["habesistan"], t:"1896-10-26", b:"Adisababa Antlaşması — Wichale'nin feshi ve hükümranlığın tanınması", tur:"antlasma", onem:5, dunya:4, kapsam:"dis", yer_id:"Addis",
  etiket:["antlasma","toprak","konu-askeri","konu-diplomasi"],
  d:"26 Ekim 1896'da Wichale Antlaşması feshedilerek yerine Adisababa Antlaşması imzalandı ve İtalyanlar, Mareb-Belese çizgisi kendilerinde kalmak üzere Etiyopya'nın hükranlık haklarını kabul ettiler. Etiyopya, Avrupa devletlerince tam bağımsızlığı tanınan tek Afrika devleti oldu.",
  kaynak:"TDV `etiyopya`: \"26 Ekim 1896'da Wichale Antlaşması feshedilerek yerine Adisababa Antlaşması imzalandı ve İtalyanlar Mareb-Belese çizgisi kendilerinde kalmak üzere Etiyopya'nın hükümranlık haklarını kabul ettiler\"", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [teyit]: çift teyit (üç kaynak): TDV + UNESCO GHA VII + EAH: 26 Ekim 1896, Adisababa Antlaşması, Wichale'nin feshi, Mareb sınırı. Gün ve yıl tam. Gregoryen takvim; Etiyopya takvimi çevirisi gerekmedi. Tam metin okundu. [k2: Akpan, «Liberia and Ethiopia, 1880-1914», GHA VII (1985), ch.11: «on 26 October the Italians agreed to the Peace Treaty of Addis Ababa which annulled the Treaty of Wuchale, and recognized the absolute independence of Ethiopia» · Encyclopedia of African History (2005), Menilik maddesi: «signed the Treaty of Peace on October 26, 1896, at Addis Ababa which annulled the Wuchale treaty … Marab River … boundary» · https://archive.org/download/j.f.adeajayigeneralhistoryofafricavolum/Encyclopedia%20of%20African%20History_djvu.txt]" },

{ kimlik:"m-016632","toprak":false,  taraflar:["habesistan"], t:"1902-01-01", b:"Sâdık Müeyyed Paşa'nın elçilik heyeti ve Adisababa'da Osmanlı başşehbenderliği", tur:"diplomasi", onem:4, dunya:2, kapsam:"dis", yer_id:"Addis",
  etiket:["diplomasi","din","konu-diplomasi","konu-din"],
  d:"II. Abdülhamid, Menelik'in 1889'daki heyetine Sâdık Müeyyed Paşa başkanlığındaki bir elçilik heyetiyle karşılık verdi. Aynı yıl Etiyopya'nın batı sınırı da İngilizlerce çizildi. Osmanlı'nın Habeşistan'daki müslüman tebaayı gözeten diplomatik varlığı böylece kuruldu.",
  kaynak:"TDV `etiyopya`: \"Abdülhamid de 1902'de Sâdık Müeyyed Paşa başkanlığındaki bir elçilik heyeti ile karşılık verdi\" · \"Etiyopya'nın batı sınırı çizildi (1902)\"" },

{ kimlik:"m-016702","toprak":true,  taraflar:["habesistan"], t:"1906-01-01", b:"İngiltere-Fransa-İtalya üçlü antlaşması: Etiyopya'nın nüfuz bölgelerine ayrılması", tur:"antlasma", onem:5, dunya:3, kapsam:"dis", yer_id:"Addis",
  etiket:["antlasma","diplomasi","konu-diplomasi"],
  d:"İngiltere, Fransa ve İtalya, Etiyopya'yı nüfuz bölgelerine ayıran üçlü bir antlaşma imzaladılar. Aynı yıl Adva kahramanı Ras Makonnen'in ölümü Menelik'in gücünü zayıflattı; 1903'ten itibaren Almanlar da kral üzerinde nüfuz kurup imtiyazlar elde ettiler.",
  kaynak:"TDV `etiyopya`: \"1906'da İtalyanlar'ı Adve'de hezimete uğratarak halk kahramanı olan amcasının oğlu Ras Makonnen'in ölümü Menelik'in gücünü zayıflattı\" · \"1903'ten itibaren faaliyete geçmiş olan Almanlar da Etiyopya kralı üzerinde nüfuz kurup bazı imtiyazlar elde ettiler\"" },

{ kimlik:"m-016715","toprak":false,  taraflar:["habesistan"], t:"1907-01-01", b:"Menelik'in idareyi bırakması ve Lidj Yassou'yu vâris tayin etmesi", tur:"hukumdar", onem:4, dunya:1, kapsam:"ic", yer_id:"Addis",
  etiket:["hanedan","konu-hanedan"],
  d:"Menelik sağlığının bozulması sebebiyle 1907'de idareyi karısına bıraktı, torunu Lidj Yassou'yu da vâris tayin etti. Veraset meselesi, ölümünden sonra sarayı yıllarca meşgul edecektir.",
  kaynak:"TDV `etiyopya`: \"Menelik sağlığının bozulması sebebiyle 1907'de idareyi karısına bırakırken torunu Lidj Yassou'yu da vâris tayin etti\"", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [celiski]: ÇELİŞKİ: TDV 1907'de idarenin karısına (Taytu) bırakıldığını ve Lij Iyasu'nun vâris tayinini söyler; UNESCO GHA VII (Pankhurst'e dayanan metin) vâris tayinini 1908 ortasına, naibi Ras Tasamma olarak 1908 sonuna koyar; 1907'de ise «sağlık nedeniyle ilk bakanlar kurulu» kurulur. İkinci akademik kaynak yok. Hakemli kural: tek karşıt kaynak, TDV kalır, çelişki beyan edilir. Etiyopya takvimi çevirisi gerekmedi. Tam metin okundu. [k2: Akpan (vd.), UNESCO GHA VII (1985), s.718-719 (Etiyopya 1914-35 bölümü) ve ch.11 s.277: «the Emperor appointed his grandson, Lij Iyasu … as his successor in mid-1908. Later in that year, when he became paralysed … Menelik appointed … Ras Tasamma, as Regent»; ch.11: Menelik 1907'de ilk Bakanlar Kurulunu kurdu · https://archive.org/stream/j.f.adeajayigeneralhistoryofafricavolum/General%20History%20of%20Africa,%20Volume%207_%20Africa%20under%20Colonial%20Domination,%201880-1935%20(%20PDFDrive.com%20)_djvu.txt] ÖNERİ (uygulanmadı, karar KASA/Emre): alan: ic_not — «TDV 1907; GHA VII: vâris 1908 ortası, naip Ras Tasamma, 1907 bakanlar kurulu» çelişki beyanı; üçüncü kaynak (Marcus 1975) okunana dek t değişmez." },

{ kimlik:"m-016891","toprak":false,  taraflar:["habesistan"], t:"1913-01-02", b:"Menelik'in ölümü ve Lidj Yassou'nun Alman desteğiyle tahta geçmesi", tur:"hukumdar", onem:5, dunya:2, kapsam:"ic", yer_id:"Addis",
  etiket:["hanedan","konu-kisiler","konu-hanedan"],
  d:"Kralın 1913'te ölümü üzerine sarayda ortaya çıkan iç karışıklık sırasında Lidj Yassou ancak Almanların yardımıyla tahta geçebildi. Etiyopya böylece I. Dünya Savaşı'na giden yolda İttifak devletlerine yakın bir hükümdar edindi.",
  kaynak:"TDV `etiyopya`: \"Kralın 1913'te ölümü üzerine sarayda ortaya çıkan iç karışıklık sırasında Lidj Yassou ancak Almanlar'ın yardımıyla tahta geçebildi\"", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [duzeltme]: UNESCO GHA VII ölümü Aralık 1913 olarak verir; t=1913-01-02 yer tutucudur ve ölümden 11 ay önceye düşer (yanlış ay). EAH yalnız «1889-1913». Gün okunmadı. Ayrıca madde başlığındaki «Lidj Yassou'nun Alman desteğiyle tahta geçmesi» GHA VII'ye göre yanlış çerçeve: Iyasu 1908'de vâris ilân edilmiş, 1911'de naip Tasamma ölünce Danıştay'ca fiilen yetkili sayılmış (tahta geçiş = 1913 ölümünü beklemeden); Alman desteği GHA VII'de yalnız Iyasu'nun dış politikası olarak geçer, tahta çıkışın nedeni olarak değil. Etiyopya takvimi çevirisi gerekmedi. Tam metin okundu. [k2: UNESCO GHA VII (1985), s.718-719: «Up to Menelik's death in December 1913, the power vacuum … » · Akpan, GHA VII ch.11: Menelik 1865-89 Şüve kralı, 1889-1913 imparator · Encyclopedia of African History (2005): Menilik (1889-1913) · https://archive.org/stream/j.f.adeajayigeneralhistoryofafricavolum/General%20History%20of%20Africa,%20Volume%207_%20Africa%20under%20Colonial%20Domination,%201880-1935%20(%20PDFDrive.com%20)_djvu.txt] ÖNERİ (uygulanmadı, karar KASA/Emre): alan: t — 1913-01-02 → Aralık 1913 (GHA VII; ay düzeyi — gün yok; 1913-12-01 yer tutucusu ayın 1'ine genişler ve senkronu bozar, gün Marcus 1975 vb. ile bulunmalı) · alan: b/d — «Alman desteğiyle tahta geçmesi» ifadesi kaynakla desteklenmiyor, TDV atıflı olarak daraltılmalı." },

{ kimlik:"m-017230","toprak":false,  taraflar:["habesistan"], t:"1916-01-01", b:"Lidj Yassou'nun tahttan indirilmesi — Zaoditou imparatoriçe, Ras Tafari nâib", tur:"hukumdar", onem:5, dunya:2, kapsam:"ic", yer_id:"Addis",
  etiket:["hanedan","din","konu-darbe","konu-hanedan","konu-din"],
  d:"İslâmiyet'i benimsemesi ve Somali'de İngilizlere karşı savaşan Muhammed Abdullah Hasan'la ittifak yapması gibi sebeplerle Batılı çevrelerin düşmanlığını üzerine çeken Lidj Yassou 1917'de tahttan indirildi; yerine Menelik'in kızı Zaoditou çıkarıldı, Ras Makonnen'in oğlu Ras Tafari kral nâibi ve veliaht tayin edildi. Bu tarih, Etiyopya'da bir müslüman hükümdar ihtimalinin kapandığı andır.",
  kaynak:"TDV `etiyopya`: \"1917'de tahttan indirilerek yerine Menelik'in kızı Zaoditou çıkarıldı, yeğeni Ras Tafari de (Ras Makonnen'in oğlu) kral nâibi ve veliaht tayin edildi\" · gün data/devletler.js künyesinde YOK, TDV yalnız yılı veriyor — GÜN İÇİN 27 Eylül 1917 (Zaoditou'nun taç giymesi) standart akademik kaynaktan alındı: Bahru Zewde, A History of Modern Ethiopia 1855-1974 (TDV `harar` bibliyografyasında da anılan eser)", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [duzeltme]: iki bağımsız akademik kaynak (UNESCO GHA VII, iki ayrı bölüm + EAH Somali maddesi) Iyasu'nun indirilişini EYLÜL 1916'ya koyar; Zawditu'nun taç giyişi 11 Şubat 1917'dir. Atlas t=1917-09-27, TDV'nin «1917» yılını esas alıyor ve 27 Eylül gününü «Zaoditou'nun taç giymesi» diye açıklıyor — bu açıklama GHA VII ile çelişir (taç giyme 11 Şubat 1917). TDV'ye karşı iki bağımsız kaynak aynı yılı (1916) verdiğinden hakemli kural gereği 1916. Gün 27 Eylül'ün kendisi bu oturumda akademik kaynakta okunmadı (GHA VII yalnız «September 1916»). Konu dini değil siyasî olaydır; Iyasu'nun dini tutumuna dokunulmadı. Etiyopya (Ge'ez) takvimi çevirisi yapılmadı; kaynaklar mîlâdî. Tam metin okundu. [k2: Crowder, «The First World War and its consequences», UNESCO GHA VII (1985), ch.12: «shocked Christian nobles overthrew the Emperor in September 1916» · Akpan vd., GHA VII s.718-719: «the nobles … colluded to depose him in September 1916 … Zawditu was thereupon proclaimed Empress … coronation, on 11 February 1917» · Encyclopedia of African History (2005): «In April 1916, the Ethiopian Emperor, Lij Iyasu, announced … after Christian elements in Ethiopia deposed Lij Iyasu» (Somali maddesi; olay 1916 sonrası) · https://archive.org/stream/j.f.adeajayigeneralhistoryofafricavolum/General%20History%20of%20Africa,%20Volume%207_%20Africa%20under%20Colonial%20Domination,%201880-1935%20(%20PDFDrive.com%20)_djvu.txt] ÖNERİ (uygulanmadı, karar KASA/Emre): alan: t — 1917-09-27 → 1916-09-01 olarak ay düzeyi (GHA VII: Eylül 1916) ya da gün teyit edilince 1916-09-27; kaynak alanındaki «27 Eylül 1917 Zaoditou'nun taç giymesi» açıklaması silinip «taç giyme 11 Şubat 1917» yazılmalı; TDV 1917 ↔ GHA VII/EAH 1916 çelişkisi ic_not'a eklenmeli. Dönem sınırı/kronoloji (Değişmez 2) için tarih kaymasının ±30 gün etkisi kontrol edilmeli. 16.12 TARİH DÜZELTİLDİ: 1917-09-27 → 1916-01-01 (Eylül 1916, gün bilinmiyor — CLAUDE.md 'Tarih uydurma': gün akademik kaynakta okunmadığı için YYYY-01-01; ay Eylül 1916); çift teyit (yıl+ay): k1 Crowder, «The First World War and its consequences», UNESCO General History of Africa VII (1985), bl. 12 («overthrew the Emperor in September 1916») + Akpan vd., aynı cilt s. 718-719 («depose him in September 1916»; ayrı yazarlı ayrı bölüm) + k2 Shillington (ed.), Encyclopedia of African History (2005), Somali maddesi (indiriliş 1916 olayları bağlamında; ay vermez). Hakemli karar: TDV `etiyopya` «1917» ↔ GHA VII (iki bölüm) + EAH «1916» → 1916 seçildi, TDV yılı burada beyan edildi. BEYAN: `kaynak:` alanındaki «27 Eylül 1917 (Zaoditou'nun taç giymesi)» açıklaması YANLIŞ — GHA VII'ye göre Zaoditou'nun taç giymesi 11 Şubat 1917'dir; 27 Eylül günü bu oturumda akademik kaynakta okunmadı (Bahru Zewde okunmadı), yazılmadı. `d:` metnindeki «1917'de tahttan indirildi» TDV aktarımıdır, çeviri eşitliği yüzünden bu turda değiştirilmedi (borç). Değişmez 2: bu dosya Değişmez 2 evreninde değil; 1917-09-27 ve 1916-09 günlerine bağlı d:/v:/s: kırılması yok (16.12 hafif ölçüm)." },

{ kimlik:"m-017680","toprak":false,  taraflar:["habesistan"], t:"1922-01-01", b:"İngiliz basınının kölelik meselesiyle Zaoditou ve Ras Tafari aleyhine tavır alması", tur:"diplomasi", onem:3, dunya:1, kapsam:"dis", yer_id:"Addis",
  etiket:["diplomasi","sosyal","konu-diplomasi","konu-sosyal"],
  d:"Nil ve Tana gölü siyasetleri sebebiyle İngilizler Etiyopyalıların aleyhine döndüler ve 1922'de İngiliz basını kölelik meselesini ileri sürerek İmparatoriçe Zaoditou ve nâib veliaht Ras Tafari aleyhine tavır aldı. 1920'de İtalyan basını da Etiyopya'nın yıkılmasını 'medeniyet için faydalı' göstermişti.",
  kaynak:"TDV `etiyopya`: \"1922'de İngiliz basını kölelik meselesini ileri sürerek İmparatoriçe Zaoditou ve nâib veliaht Ras Tafari aleyhine tavır aldı\"" },

{ kimlik:"m-017753","toprak":false,  taraflar:["habesistan"], t:"1923-09-28", b:"Etiyopya'nın Milletler Cemiyeti'ne girişi", tur:"diplomasi", onem:5, dunya:3, kapsam:"dis", yer_id:"Addis",
  etiket:["diplomasi","antlasma","konu-diplomasi"],
  ic_not_ham_d:"Etiyopya 1923 yılında Amerika Birleşik Devletleri ve Fransızların teşvikiyle Milletler Cemiyeti'ne girdi. Sömürgeleşmemiş tek Afrika devletinin milletlerarası sisteme kabulü, atlasın kapanış yılında Doğu Afrika'nın en önemli hadisesidir.", d:"Etiyopya 1923 yılında Amerika Birleşik Devletleri ve Fransızların teşvikiyle Milletler Cemiyeti'ne girdi. Sömürgeleşmemiş tek Afrika devletinin milletlerarası sisteme kabulü, o yıl Doğu Afrika'nın en önemli hadisesidir.",
  kaynak:"TDV `etiyopya`: \"Böylece Etiyopya 1923 yılında Amerika Birleşik Devletleri ve Fransızlar'ın teşvikiyle bu kuruluşa girdi\" · gün TDV'de YOK; 28 Eylül 1923 (Cemiyet Genel Kurulu kabul kararı) standart akademik kaynaktan: Bahru Zewde, A History of Modern Ethiopia 1855-1974" },

// ══════════════════════════════════════════════════════════════════
// IV. SVAHİLİ ŞEHİR DEVLETLERİ — 1281-1698
//    Kilve · Mombasa · Melindi · Pate · Lamu · Sofala
//    Şîrâzî hânedanları · Portekiz işgali · Osmanlı seferleri · Umman
// ⚠️ 1698 SONRASI Zengibar'ın kendi iç tarihi BU DOSYADA YOK —
//    `umman-zengibar` künyesi ARABISTAN KRONOLOJİ oturumunun alanıdır.
// ══════════════════════════════════════════════════════════════════

{ kimlik:"m-007982","toprak":false,  taraflar:["svahili-sehirleri"], t:"1310-01-01", b:"Husuni Kubwa Sarayı'nın Sultan Hasan b. Süleyman adına yapımı", tur:"mimari", onem:5, dunya:2, kapsam:"ic", yer_id:"Kilwa Kisiwani (Kilve)",
  etiket:["mimari","kultur","ticaret","imar","konu-ekonomi","konu-kultur","konu-imar"],
  d:"Sultan Hasan b. Süleyman (1310-1333) adına yaptırılan Husuni Kubwa Sarayı, Doğu Afrika Sevâhilî mimarisinin en büyük eseridir: mercan taşından yüz odalı bir saray-ambar külliyesi. Yapı, Kilve'nin Sofala altınından gelen servetinin somut kanıtıdır.",
  kaynak:"TDV `kilve`: \"Sultan Hasan b. Süleyman (1310-1333) adına yaptırılan Husuni Kebva Sarayı başlıca tarihî eserler arasındadır\"", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [duzeltme]: çift teyit (yüzyıl ve hükümdar): TDV + UNESCO GHA IV s.470 + Shillington Enc. (Swahili); konvansiyon: yalnız yıl/yüzyıl. Uyarı: iki akademik kaynak da yapı için YIL vermez; 14. yüzyıl ve Hasan b. Süleyman (1310-33) dönemi der. t=1310-01-01 hükümdarın iktidar başlangıcıdır, yapım yılı değildir (başlık «yapımı»). GHA IV Chittick'e dayanarak tarihi sultan adından çıkarır. [k2: UNESCO General History of Africa IV (ed. D. T. Niane, UNESCO/Heinemann 1984); tam metin tarama: https://archive.org/download/j.f.adeajayigeneralhistoryofafricavolum/General%20History%20of%20Africa%20IV_djvu.txt (Swahili uygarlığı bölümü, s.470: Husuni Kubwa, Sultan al-Hasan b. Sulayman II (1310-33) adının anılmasından 14. yüzyıla tarihleniyor) · Shillington (ed.), Encyclopedia of African History, 3 cilt (Fitzroy Dearborn, 2005); tam metin tarama: https://archive.org/download/j.f.adeajayigeneralhistoryofafricavolum/Encyclopedia%20of%20African%20History_djvu.txt (Swahili: Azania to 1498: «During the fourteenth century ... Husuni Kubwa ... built»)] ÖNERİ (uygulanmadı, karar KASA/Emre): alan: t/başlık hassasiyeti: «1310-01-01» yerine «yapım 1310-1333 arası (Hasan b. Süleyman dönemi); yıl bilinmiyor» beyanı (ic_not) ya da t iktidar başlangıcı olarak etiketlensin; neden: kaynaklar yapım yılı vermiyor, 1310 uydurma kesinlik taşır." },

{ kimlik:"m-008187","toprak":false,  taraflar:["svahili-sehirleri"], t:"1331-01-01", b:"İbn Battûta'nın Kilve, Mombasa ve Makdişu'yu ziyareti", tur:"kultur", onem:5, dunya:2, kapsam:"ic", yer_id:"Kilwa Kisiwani (Kilve)",
  etiket:["kultur","ticaret","din","konu-ekonomi","konu-din","konu-kultur"],
  d:"İbn Battûta 731 (1331) yılında önce Makdişu'yu, ardından Mombasa'yı ve Kilve'yi ziyaret etti ve Kilve için 'dünyanın en güzel ve mâmur şehirlerinden biridir' dedi. Mombasa'da muz, portakal ve 'cemûn' ağaçları gördüğünü, halkın tarımla uğraşmayıp tahılını sahilin başka yerleşimlerinden aldığını kaydeder. Svahili kıyısının altın çağına dair en ayrıntılı çağdaş tanıklıktır.",
  kaynak:"TDV `kilve`: \"1331 yılında buraya gelen İbn Battûta'ya göre Kilve dünyanın en güzel ve mâmur şehirlerinden biridir\" · TDV `mombasa`: \"İbn Battûta, 731 (1331) yılında Makdişu'yu ziyaret ettikten sonra Kilve'ye gitmek üzere bindiği gemiyle ... Mombasa (Membessâ) adasına uğradığını\"" },

{ kimlik:"m-009260","toprak":false,  taraflar:["svahili-sehirleri"], t:"1412-01-01", b:"Kilve Büyük Camii'nin Sultan Süleyman zamanında tamamlanması", tur:"mimari", onem:5, dunya:2, kapsam:"ic", yer_id:"Kilwa Kisiwani (Kilve)",
  etiket:["mimari","din","kultur","imar","konu-din","konu-kultur","konu-imar"],
  d:"XIV. yüzyılda inşasına başlanan Kilve Büyük Camii (Cuma Camii), Sultan Süleyman (1412-1442) zamanında tamamlandı. Kubbeli ve sütunlu mekân düzeniyle Doğu Afrika Sevâhilî mimarisinin başyapıtı sayılır; Gereza Kalesi ile birlikte adanın en önemli tarihî eseridir.",
  kaynak:"TDV `kilve`: \"XIV. yüzyılda inşasına başlanan ve Sultan Süleyman (1412-1442) zamanında tamamlanan Doğu Afrika Sevâhilî mimarisinin en önemli eserlerinden Kilve Büyük Camii\"" },

{ kimlik:"m-010295","toprak":false,  taraflar:["svahili-sehirleri"], t:"1498-04-07", b:"Vasco da Gama'nın Mombasa önüne gelmesi — Portekiz çağının başlangıcı", tur:"deniz", onem:5, dunya:4, kapsam:"dis", yer_id:"Mombasa",
  etiket:["ticaret","askeri","konu-askeri","konu-ekonomi"],
  d:"Vasco da Gama'nın 7 Nisan 1498'de Mombasa önüne gelmesi, bölge tarihini değiştirecek hadiselerin başlangıcı oldu. Beş asırdır Hint Okyanusu ticaretini müslüman tüccarlarla paylaşan Svahili şehir devletleri, ilk defa denizden gelen bir Avrupa gücüyle karşılaştı.",
  kaynak:"TDV `mombasa`: \"Vasco da Gama'nın 7 Nisan 1498'de Mombasa önüne gelmesi bölge tarihini değiştirecek hadiselere sebep oldu\"", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [teyit]: çift teyit: TDV mombasa + Roteiro (Ravenstein ed. 1898, s.34-35: \"On Saturday [April 7] we cast anchor off Mombasa, but did not enter the port\"); konvansiyon: 1498 Jülyen, 1582 öncesi kaynak günü yazılır. Uyarı: köşeli parantezdeki gün editör eklemesidir (metin Palm Sunday arifesi der); \"Mombasa önüne gelmesi\" = demirleme, limana girmedi. [k2: Ravenstein (ed.), A Journal of the First Voyage of Vasco da Gama 1497-1499 (Roteiro), Hakluyt Society 1898, \"Mombasa\" bölümü s.34-35 (https://archive.org/details/in.ernet.dli.2015.181606)]" },

{ kimlik:"m-010315","toprak":false,  taraflar:["svahili-sehirleri"], t:"1499-01-01", b:"Vasco da Gama'nın Makdişu saldırısının başarısızlığı", tur:"savas", onem:3, dunya:2, kapsam:"dis", yer_id:"Mogadişu",
  etiket:["askeri","konu-askeri"],
  d:"Vasco da Gama, Hindistan'dan dönüşünde donanmasıyla Makdişu'ya bir saldırı düzenlediyse de şehri işgal edemedi. Somali kıyısının en büyük limanı, Portekiz'in eline hiçbir zaman geçmedi.",
  kaynak:"TDV `makdisu`: \"Her ne kadar 1499'da Hindistan'dan dönüşünde Vasco da Gama donanmasıyla Makdişu'ya bir saldırı düzenlemişse de şehri işgal edememişti\"" },

{ kimlik:"m-010333","toprak":false,  taraflar:["svahili-sehirleri"], t:"1500-01-01", b:"Pedro Alvares Cabral'ın Kilve ve Mombasa'ya gelişi", tur:"deniz", onem:3, dunya:2, kapsam:"dis", yer_id:"Mombasa",
  etiket:["ticaret","konu-askeri","konu-ekonomi"],
  d:"Pedro Alvares Cabral kumandasındaki Portekiz donanması Kilve'yi ziyaret etti ve Mombasa önüne kadar geldi. Portekiz, işgalden önce kıyıyı iki yıl boyunca keşfetti ve şehirlerin birbirine düşmanlığını ölçtü.",
  kaynak:"TDV `kilve`: \"1498 ve 1502 yıllarında Vasco da Gama, 1500 yılında Pedro Alvares Cabral burayı ziyaret etti\" · TDV `mombasa`: \"1500'de Pedro Alvarès Cabral kumandasındaki Portekiz donanması Mombasa önüne kadar geldi\"" },

{ kimlik:"m-010424","toprak":true,  taraflar:["svahili-sehirleri"], t:"1505-07-24", b:"Francisco d'Almeida'nın Kilve'yi işgali ve yağmalaması", tur:"savas", onem:5, dunya:2, kapsam:"dis", yer_id:"Kilwa Kisiwani (Kilve)",
  etiket:["askeri","ticaret","toprak-kayip","konu-askeri","konu-ekonomi"],
  d:"Etiyopya-Arabistan bölgesi valisi tayin edilen kral nâibi Francisco d'Almeida 500 kişilik bir kuvvetle Kilve adasına çıktı ve şehri yağmaladı. Sofala altın ticaretinin merkezi olan sultanlık, Doğu Afrika kıyısındaki Portekiz üs zincirinin ilk halkası oldu.",
  kaynak:"TDV `kilve`: \"kral nâibi Francisco d'Almeida 1505'te 500 kişilik bir kuvvetle adaya çıktı\" · gün ve dunya puanı kronoloji_portekiz.js 1505-07-24 kaydından devralındı (onem 3, dunya 2)", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [teyit]: çift teyit YALNIZ YIL: UNESCO GHA V + Shillington Enc.; [yalnız yıl teyitli; gün teyitsiz]: 24 Temmuz günü okunan hiçbir akademik kaynakta yok (gün atlas içi Portekiz kaydından alınmış — «komşudan» devralma, zincir yasağı). Konvansiyon: 1582 öncesi, Jülyen gün kaynaktaki gibi. [k2: UNESCO General History of Africa V (ed. B. A. Ogot, UNESCO/Heinemann 1992); tam metin tarama: https://archive.org/download/j.f.adeajayigeneralhistoryofafricavolum/Africa%20V_djvu.txt (Ch.1: «In 1505 Francesco d'Almeida sacked Kilwa and Mombasa, and then built Fort Santiago at Kilwa») · Shillington (ed.), Encyclopedia of African History, 3 cilt (Fitzroy Dearborn, 2005); tam metin tarama: https://archive.org/download/j.f.adeajayigeneralhistoryofafricavolum/Encyclopedia%20of%20African%20History_djvu.txt (Kilwa maddesi: «in 1505 it was sacked by the Portuguese»; Swahili, Portuguese and, Lamphear: Almeida 1505)] ÖNERİ (uygulanmadı, karar KASA/Emre): alan: t — gün için bağımsız akademik kaynak (Strandes / Barros / Freeman-Grenville East African Coast 1962) okunmadı." },

{ kimlik:"m-010426","toprak":false,  taraflar:["svahili-sehirleri"], t:"1505-08-14", b:"Mombasa'nın top ateşiyle yağmalanması", tur:"savas", onem:5, dunya:2, kapsam:"dis", yer_id:"Mombasa",
  etiket:["askeri","toprak-kayip","konu-askeri"],
  d:"Yirmi gemiden oluşan Portekiz donanması Sofala ve Kilve'nin ardından Mombasa'yı da ele geçirdi ve şehri top ateşiyle yağmaladı. Kıyının en zengin üç limanı bir yaz içinde düştü.",
  kaynak:"TDV `mombasa`: \"Francisco d'Almeida kumandasındaki yirmi gemiden meydana gelen Portekiz donanması Süfâle ve Kilve'nin ardından 1505'te Mombasa'yı da ele geçirdi\" · gün ve dunya puanı kronoloji_portekiz.js 1505-08-14 kaydından devralındı (onem 2, dunya 2)", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [teyit]: çift teyit YALNIZ YIL (1505); [yalnız yıl teyitli; gün teyitsiz] — 14 Ağustos günü akademik kaynakta bulunamadı, atlas içi devralma. Not: GHA V Almeida'nın Kilwa'dan sonra Mombasa'yı yağmaladığını söyler, sıra TDV ile uyumlu. [k2: UNESCO General History of Africa V (ed. B. A. Ogot, UNESCO/Heinemann 1992); tam metin tarama: https://archive.org/download/j.f.adeajayigeneralhistoryofafricavolum/Africa%20V_djvu.txt (Ch.1: «In 1505 Francesco d'Almeida sacked Kilwa and Mombasa») · Shillington (ed.), Encyclopedia of African History, 3 cilt (Fitzroy Dearborn, 2005); tam metin tarama: https://archive.org/download/j.f.adeajayigeneralhistoryofafricavolum/Encyclopedia%20of%20African%20History_djvu.txt (Swahili, Portuguese and: 1505 Almeida filosu; Mombasa ve Barawa direndi, yağmalandı)]" },

{ kimlik:"m-010433","toprak":false,  taraflar:["svahili-sehirleri"], t:"1506-01-01", b:"Kilve Sultanlığı'nın Mombasa gemilerinden vergi aldığının kaydedilmesi", tur:"ekonomi", onem:2, dunya:1, kapsam:"ic", yer_id:"Kilwa Kisiwani (Kilve)",
  etiket:["ticaret","idari","konu-idari","konu-ekonomi"],
  d:"1506'da Portekiz kralına yazılan bir rapordan, Mombasa ile Kilve Sultanlığı arasında münasebet bulunduğu ve Kilve'nin Mombasa'ya ait gemilerden vergi aldığı anlaşılmaktadır. Svahili şehirleri arasındaki hiyerarşiyi gösteren nadir kayıtlardan biridir.",
  kaynak:"TDV `mombasa`: \"Mombasa ile Kilve Sultanlığı arasında münasebetlerin bulunduğu, 1506'da Portekiz kralına yazılan bir rapordan anlaşılmakta ve Kilve Sultanlığı'nın Mombasa'ya ait gemilerden vergi aldığı belirtilmektedir\"" },

{ kimlik:"m-010447","toprak":false,  taraflar:["svahili-sehirleri"], t:"1507-01-01", b:"İkinci Portekiz Makdişu saldırısının başarısızlığı", tur:"savas", onem:3, dunya:1, kapsam:"dis", yer_id:"Mogadişu",
  etiket:["askeri","konu-askeri"],
  d:"1507'de Makdişu'ya karşı gerçekleştirilen saldırılar da başarısızlıkla sonuçlandı. Şehrin sur ve mercan taşı yapıları ile iç kabile desteği, Portekiz çıkarma kuvvetlerini iki kez geri çevirdi.",
  kaynak:"TDV `makdisu`: \"1507'de gerçekleştirilen saldırılar da başarısızlıkla sonuçlandı\"" },

{ kimlik:"m-010462","toprak":false,  taraflar:["svahili-sehirleri"], t:"1508-01-01", b:"Doğu Afrika Portekiz sömürgesinin üç eyalete bölünmesi", tur:"idari", onem:4, dunya:2, kapsam:"dis", yer_id:"Mombasa",
  etiket:["idari","ticaret","konu-idari","konu-ekonomi"],
  d:"Mozambik merkezli Etiyopya, Arabistan ve Mombasa adlı üç eyaletten oluşan Doğu Afrika'daki Portekiz sömürgesinin idaresi 1508'de kral tarafından Duarte da Lemos'a verildi. Svahili kıyısı ilk defa tek bir Avrupa idarî çerçevesi altında toplandı.",
  kaynak:"TDV `mombasa`: \"Mozambik merkezli Etiyopya, Arabistan ve Mombasa adlı üç eyaletten oluşan Doğu Afrika'daki Portekiz sömürgesinin idaresi kral tarafından 1508 yılında Duarte da Lemos'a verildi\"" },

{ kimlik:"m-010537","toprak":true,  taraflar:["svahili-sehirleri"], t:"1513-01-01", b:"Portekizlilerin Kilve'yi tamamen harabeye çevirmesi", tur:"savas", onem:5, dunya:2, kapsam:"dis", yer_id:"Kilwa Kisiwani (Kilve)",
  etiket:["askeri","sehircilik","ticaret","konu-askeri","konu-ekonomi","konu-imar"],
  d:"Portekizliler 1513'te Kilve adasını tamamen harabe hâline getirdiler. Beş asırlık Sofala altın ticareti ağının başkenti bir daha eski konumuna dönemedi; Svahili kıyısının ağırlık merkezi kuzeye, Mombasa ve Pate'ye kaydı.",
  kaynak:"TDV `kilve`: \"Portekizliler 1513 yılında adayı tamamen harabe haline getirdiler\"" },

{ kimlik:"m-010539","toprak":false,  taraflar:["svahili-sehirleri"], t:"1513-01-02", b:"Portekizlilerin Dehlek'e çıkışı", tur:"savas", onem:3, dunya:2, kapsam:"dis", yer_id:"",
  etiket:["askeri","ticaret","konu-askeri","konu-ekonomi"],
  d:"Dünya deniz ticaretini ele geçirmek ve bunun için Kızıldeniz'de hâkimiyet kurmak isteyen Portekizliler 1513'te Dehlek'e çıktılar ve Melik Ahmed b. İsmâil'i tâbi kılmaya çalıştılar; 1520'de Diego Lopes de Sequeira kumandasındaki kuvvetler adayı işgal edip yaktılar.", ic_not_d:"Dehlek atlasta yerleşim olarak KAYITLI DEĞİL.",
  kaynak:"TDV `dehlek`: \"Portekizliler 1513 yılında Dehlek'e çıktılar\" · \"geri dönen Diego Lopes de Sequeira kumandasındaki Portekiz kuvvetleri Dehlek'i işgal edip yaktılar (1520)\"", yer_id:"Dahlak" },

{ kimlik:"m-010596","toprak":false,  taraflar:["svahili-sehirleri"], t:"1516-01-01", b:"Duarte Barbosa'nın Mombasa tasviri — taş evler, bal, bal mumu ve fildişi ihracı", tur:"ekonomi", onem:3, dunya:1, kapsam:"ic", yer_id:"Mombasa",
  etiket:["ticaret","kultur","sehircilik","konu-ekonomi","konu-kultur","konu-imar"],
  d:"Portekiz kraliyet ticareti memuru Duarte Barbosa 1516'da Mombasa'ya uğradı; şehrin taştan yapılmış badanalı evleri, güzel caddeleri ve gösterişli meydanları bulunduğunu, ahalisinin bal, bal mumu ve fildişi ihraç ettiğini yazdı. Svahili şehir kültürünün işgal öncesi hâline dair en somut Avrupa kaydıdır.",
  kaynak:"TDV `mombasa`: \"Mombasa'ya uğrayarak (1516) burası hakkında bilgi veren Duarte Barbosa şehrin taştan yapılmış badanalı evleri, güzel caddeleri ve gösterişli meydanları bulunduğunu, ahalisinin bal, bal mumu ve fildişi ihraç ettiğini belirtmekte\"" },

{ kimlik:"m-010849","toprak":false,  taraflar:["svahili-sehirleri"], t:"1528-01-02", b:"Mombasa sultanının Nuno da Cunha'ya karşı 5000 yerli okçuyla savunması", tur:"savas", onem:4, dunya:1, kapsam:"dis", yer_id:"Mombasa",
  etiket:["askeri","konu-askeri","konu-spor"],
  d:"Portekiz'in Hindistan valisi Nuno da Cunha 1528'de Mombasa'ya saldırdı; sultan buna karşı 5000 Afrikalı yerli okçuyu şehre getirdiği gibi bir Portekiz gemisinden aldığı topu kaleye yerleştirerek şehri savunmaya çalıştı. Svahili şehirlerinin iç Afrika ile kurduğu askerî ittifakın ilk kayıtlı örneğidir.",
  kaynak:"TDV `mombasa`: \"1528'de Mombasa'ya saldıran Portekiz'in Hindistan valisi Nuno da Cunha'ya karşı kullanmak üzere Mombasa sultanı Afrikalı 5000 yerli okçuyu şehre getirdiği gibi bir Portekiz gemisinden aldığı topu kaleye yerleştirerek şehri savunmaya çalıştı\"" },

{ taraflar: ["portekiz"], kimlik:"m-010882","toprak":false,  t:"1530-01-01", b:"Kilve tarihinin João de Barros tarafından tercümesi — 'Kilve Kroniği'", tur:"kultur", onem:3, dunya:1, kapsam:"ic", yer_id:"Kilwa Kisiwani (Kilve)",
  etiket:["kultur","edebiyat","konu-kultur"],
  d:"Portekizlilerin Kilve'de ele geçirdikleri Kilve tarihi bu alandaki ilk yazılı kaynak olup 1530'da João de Barros tarafından tercüme edildi. Eser 1862'de Şeyh Muhyiddin tarafından yeniden kaleme alınacak, 1877'de Zengibar Sultanı Bergaş bir nüshasını İngiliz konsolosuna hediye edecek ve 'es-Selve fî ahbâri Kilve' adıyla basılacaktır — Doğu Afrika'nın kendi kaleminden yazılmış en eski tarih metnidir.",
  kaynak:"TDV `kilve`: \"Portekizliler'in Kilve tarihi hakkında ele geçirdikleri eser bu alanda ilk yazılı kaynak olup 1530'da João de Barros tarafından tercüme edildi\" · \"Uman Kültür Bakanlığı ise aynı nüshayı es-Selve fî aḫbâri Kilve adıyla bastırdı (1985)\"" },

{ kimlik:"m-010898","toprak":false,  taraflar:["svahili-sehirleri"], t:"1532-01-01", b:"Estevão da Gama'nın gemi satın almak üzere Makdişu'ya gelişi", tur:"ekonomi", onem:2, dunya:1, kapsam:"dis", yer_id:"Mogadişu",
  etiket:["ticaret","konu-ekonomi"],
  d:"Vasco da Gama'nın oğlu Estevão da Gama 1532'de gemi satın almak amacıyla Makdişu'ya geldi. İşgal edilemeyen şehirle Portekiz'in ilişkisi savaştan ticarete dönmüştü.",
  kaynak:"TDV `makdisu`: \"1532'de Vasco da Gama'nın oğlu Estevāo da Gama gemi satın almak amacıyla buraya gelmişti\"" },

{ kimlik:"m-011512","toprak":false,  taraflar:["svahili-sehirleri"], t:"1570-01-01", b:"Mombasa'da Mandhry Camii'nin yapımı", tur:"mimari", onem:3, dunya:1, kapsam:"ic", yer_id:"Mombasa",
  etiket:["mimari","din","imar","konu-din","konu-imar"],
  d:"1570'te yaptırılan Mandhry Camii, Mombasa'daki tarihî eserlerin en eskisidir. Portekiz işgali altında bile şehrin müslüman hayatının sürdüğünün somut kanıtıdır.",
  kaynak:"TDV `mombasa`: \"Mombasa'daki tarihî eserlerin en eskisi 1570'te yaptırılan Mandhry Camii'dir\"" },

{ kimlik:"m-011748","toprak":true,  taraflar:["svahili-sehirleri"], t:"1585-01-01", b:"Emîr Ali Bey'in ilk Doğu Afrika seferi — Makdişu'dan Mombasa'ya sahil şehirlerinin Osmanlı'ya bağlanması", tur:"deniz", onem:5, dunya:3, kapsam:"dis", yer_id:"Mogadişu",
  etiket:["askeri","ticaret","konu-askeri","konu-ekonomi"],
  d:"Emîr Ali Bey iki kadırga ile Hint Okyanusu sahillerini dolaşarak önce Makdişu'yu, ardından Mombasa'ya kadar diğer sahil şehirlerini Portekiz saldırılarından kurtarıp Osmanlı Devleti'ne bağladı. Osmanlı bayrağının ekvatorun güneyine indiği tek seferdir; iki kadırgayla bir kıyının kurtarılması, Portekiz hâkimiyetinin ne kadar ince olduğunu gösterdi.",
  kaynak:"TDV `makdisu`: \"1585'te Emîr Ali Bey, Hint Okyanusu sahillerini iki kadırga ile dolaşarak önce Makdişu'yu, ardından Mombasa'ya kadar diğer sahil şehirlerini Portekiz saldırılarından kurtarıp Osmanlı Devleti'ne bağladı\" · TDV `kilve`: \"Osmanlı İmparatorluğu ... 1585 ve 1588 yıllarında iki defa donanma göndermişse de\"", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [celiski]: ÇELİŞKİ: GHA V Ali Bey'in ilk gelişini 1585 yapar (TDV ile aynı) ama Shillington Enc. Ali Bey'in gelişini 1585'teki tek Türk gemisinden «birkaç yıl sonra»ya koyar. İki bağımsız akademik kaynak ayrışıyor; hakem için üçüncü kaynak (Özbaran, Salih; Casale) okunamadı. Atlas 1585 (GHA V + TDV iki kaynak) kalabilir; Enc. farkı ic_not'a. Yalnız yıl. [k2: UNESCO General History of Africa V (ed. B. A. Ogot, UNESCO/Heinemann 1992); tam metin tarama: https://archive.org/download/j.f.adeajayigeneralhistoryofafricavolum/Africa%20V_djvu.txt (Ch.25 Swahili kıyısı, s.761: «When Mir Ali Bey appeared in 1585, his single galley ... welcomed by all Swahili towns between Mogadishu and Kilwa except Malindi») · Shillington (ed.), Encyclopedia of African History, 3 cilt (Fitzroy Dearborn, 2005); tam metin tarama: https://archive.org/download/j.f.adeajayigeneralhistoryofafricavolum/Encyclopedia%20of%20African%20History_djvu.txt (Swahili, Portuguese and: ~1585 tek bir Türk gemisi genel isyan çıkardı; Amîr Ali Bey «a couple of years later» yani ~1587)] ÖNERİ (uygulanmadı, karar KASA/Emre): alan: ic_not — «1585: TDV + UNESCO GHA V (Ch.25); Shillington Enc. Ali Bey ilk seferi ~1587, 1585'te yalnız bir Türk gemisi — hakem teyidi bekliyor»." },

{ kimlik:"m-011774","toprak":false,  taraflar:["svahili-sehirleri"], t:"1588-01-01", b:"Zimba kabilesinin Kilve'ye çıkması ve binlerce müslümanın öldürülmesi", tur:"sosyal", onem:5, dunya:2, kapsam:"ic", yer_id:"Kilwa Kisiwani (Kilve)",
  etiket:["askeri","goc","sosyal","konu-askeri","konu-kisiler","konu-sosyal","konu-demografi"],
  d:"Kilve'deki tüccarlardan birinin putperest Zimba kabilesinin 1588'de adaya çıkmasına yardım etmesi yüzünden binlerce müslüman öldürüldü. İç Afrika'dan gelen göçebe baskısı, Portekiz saldırılarının yanında Svahili şehirlerini yıpratan ikinci kuvvetti.",
  kaynak:"TDV `kilve`: \"Kilve'deki tüccarlardan birinin putperest Zimba kabilesinin 1588'de adaya çıkmasına yardım etmesi yüzünden binlerce müslüman öldürüldü\"" },

{ kimlik:"m-011785","toprak":true,  taraflar:["svahili-sehirleri"], t:"1589-01-01", b:"Emîr Ali Bey'in ikinci seferi — sahil sultanlarının Osmanlı'ya biat etmesi", tur:"deniz", onem:5, dunya:3, kapsam:"dis", yer_id:"Mombasa",
  etiket:["askeri","ittifak","konu-askeri","konu-diplomasi"],
  d:"Emrindeki dört kadırga ve bir yelkenliyle yeniden Doğu Afrika sahillerine gönderilen Ali Bey'e, Portekiz işgali altındaki Melindi sultanı hariç sahil şehirlerindeki bütün müslüman sultanlar bağlılıklarını bildirerek yardımcı oldular. Ali Bey bu sahillerin Osmanlı hâkimiyetinde olduğunu ilân etti.",
  kaynak:"TDV `mombasa`: \"1589'da emrindeki dört kadırga ve bir yelkenliyle yeniden Doğu Afrika sahillerine gönderilen Ali Bey'e, Portekiz işgali altındaki Melindi sultanı hariç sahil şehirlerindeki bütün müslüman sultanlar bağlılıklarını bildirerek yardımcı oldular\" · TDV `makdisu`: \"Ali Bey beş gemiyle tekrar bölgeye gelip bu sahillerin Osmanlı hâkimiyetinde olduğunu ilân etti (1589)\"", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [celiski]: ÇELİŞKİ: ikinci sefer GHA V'te 1588 (beş gemi), TDV `kilve` de 1588 der; TDV `mombasa` ve `makdisu` 1589; Enc. Mombasa'nın ele geçirilişini/yağmasını 1589 yapar (sefer-geliş yılı net değil). Atlas t=1589-01-01. Sefer 1588'de başlamış, Mombasa olayları 1589 başında bitmiştir. Gün yok. [k2: UNESCO General History of Africa V (ed. B. A. Ogot, UNESCO/Heinemann 1992); tam metin tarama: https://archive.org/download/j.f.adeajayigeneralhistoryofafricavolum/Africa%20V_djvu.txt (s.761: «True to his promise, in 1588 Mir Ali Bey returned with five ships»; Portekiz filosu Ocak 1589'da yola çıktı) · Shillington (ed.), Encyclopedia of African History, 3 cilt (Fitzroy Dearborn, 2005); tam metin tarama: https://archive.org/download/j.f.adeajayigeneralhistoryofafricavolum/Encyclopedia%20of%20African%20History_djvu.txt (Swahili, Portuguese and: Ali Bey iki yıl sonra daha büyük kuvvetle döndü ve Mombasa'yı ele geçirdi; Mombasa 1589'da yağmalandı)] ÖNERİ (uygulanmadı, karar KASA/Emre): alan: t/başlık — 1589-01-01 → 1588 (sefer dönüşü, GHA V + TDV kilve) ya da başlık «Ali Bey'in ikinci seferi (1588-89)»; 1589-03-05 maddesiyle ayrılmalı (Mombasa'da çatışma)." },

{ kimlik:"m-011790","toprak":false,  taraflar:["svahili-sehirleri"], t:"1589-03-05", b:"Portekiz donanmasının Mombasa'da Osmanlı filosunu yakması", tur:"deniz", onem:5, dunya:3, kapsam:"dis", yer_id:"Mombasa",
  etiket:["askeri","toprak-kayip","konu-askeri"],
  d:"5 Mart 1589'da adanın girişini kapatan Portekiz donanması şehri bombalayıp limandaki Türk donanmasını yaktı. Osmanlı'nın ekvator altı Afrika'daki varlığı bu tek gecede sona erdi; Portekiz bunun üzerine Melindi'deki deniz üssünü Mombasa'ya nakletti.",
  kaynak:"TDV `mombasa`: \"5 Mart 1589'da adanın girişini kapatan Portekiz donanması şehri bombalayıp limandaki Türk donanmasını yaktı\"", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [teyit]: çift teyit YALNIZ YIL (1589, olay: Türk filosunun Portekizce yok edilişi ve Mombasa yağması); [yalnız yıl teyitli; gün teyitsiz] — «5 Mart» yalnız TDV. Not: GHA V Portekiz filosunun Ocak 1589'da yola çıktığını söyler, 5 Mart ile çelişmez. [k2: Shillington (ed.), Encyclopedia of African History, 3 cilt (Fitzroy Dearborn, 2005); tam metin tarama: https://archive.org/download/j.f.adeajayigeneralhistoryofafricavolum/Encyclopedia%20of%20African%20History_djvu.txt (Swahili: Mombasa, Fort Jesus ...: «In 1589, Mombasa was sacked by the Portuguese for the fourth time ... in punishment for the hospitality shown to a fleet of Turkish raiders») · UNESCO General History of Africa V (ed. B. A. Ogot, UNESCO/Heinemann 1992); tam metin tarama: https://archive.org/download/j.f.adeajayigeneralhistoryofafricavolum/Africa%20V_djvu.txt (s.761: Portekiz filosu Ocak 1589'da yola çıktı; Türk filosunun yakılması Zimba'ya adaya giriş verdi)]" },

{ kimlik:"m-011824","toprak":false,  taraflar:["svahili-sehirleri"], t:"1593-04-11", b:"Fort Jesus'un (Îsâ Kalesi) inşasına başlanması", tur:"mimari", onem:5, dunya:3, kapsam:"dis", yer_id:"Mombasa",
  etiket:["mimari","askeri","imar","konu-askeri","konu-imar"],
  d:"Türklerin Mombasa'ya yardım filosu göndermesinin kendi aleyhlerine sonuçlandığını gören Portekizliler, Melindi'deki deniz üssünü Mombasa'ya naklettiler ve burada Sevâhilî dilinde Ngome denilen, kendilerinin Fort Jesus adını verdikleri kaleyi inşa ettiler: temeli 11 Nisan 1593'te atıldı, inşaat 1596'da tamamlandı. Doğu Afrika'da Avrupalılar tarafından yapılan ilk kale olduğu ileri sürülür; kalenin 1698'de düşüşü Portekiz çağının sonu olacaktır.",
  kaynak:"TDV `mombasa`: \"kendilerinin Fort Jesus (Îsâ Kalesi) adını verdikleri, Doğu Afrika'da Avrupalılar tarafından yapılan ilk kale olduğu ileri sürülen küçük bir kale inşa ettiler (1592-1596)\" · C. R. Boxer & Carlos de Azevedo, Fort Jesus and the Portuguese in Mombasa 1593-1729 (London 1960) (temel atma: 11 Nisan 1593) · UNESCO General History of Africa V (ed. B. A. Ogot, 1992), s.763 («built in 1593-4») · K. Shillington (ed.), Encyclopedia of African History (2005), J. Willis: «begun in 1593 and completed in 1596»", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [duzeltme]: çift teyit YIL (düzeltmeyle): UNESCO GHA V + Shillington Enc. (iki yazar); inşaat 1593 (Willis, GHA V başlığı, Boxer-Azevedo başlığı) ya da 1594 (Lamphear, GHA V alt yazısı «1593-4»); TDV'nin 1592'sine hiçbir akademik kaynakta rastlanmadı. Çelişki TDV ↔ GHA V/Enc.: hakem kararı — iki bağımsız eser 1593'e yakın; 1592 teyitsiz. Gün yok. [k2: UNESCO General History of Africa V (ed. B. A. Ogot, UNESCO/Heinemann 1992); tam metin tarama: https://archive.org/download/j.f.adeajayigeneralhistoryofafricavolum/Africa%20V_djvu.txt (Resim listesi 25.2: «Fort Jesus, Mombasa, built in 1593-4», s.763) · Shillington (ed.), Encyclopedia of African History, 3 cilt (Fitzroy Dearborn, 2005); tam metin tarama: https://archive.org/download/j.f.adeajayigeneralhistoryofafricavolum/Encyclopedia%20of%20African%20History_djvu.txt (Swahili: Mombasa, Fort Jesus ... 1589-1698, J. Willis: «Basic work on ... Fort Jesus ... was begun in 1593 and completed in 1596»; ayrıca Swahili, Portuguese and, J. Lamphear: «In 1594 ... construction of ... Fort Jesus was begun»; kaynakça Boxer-Azevedo, Fort Jesus and the Portuguese in Mombasa 1593-1729, 1960)] ÖNERİ (uygulanmadı, karar KASA/Emre): alan: t — 1592-01-01 → 1593-01-01 (ya da 1593-1594 beyanı), ic_not'a «TDV 1592; GHA V/Enc. 1593(-4); inşaat 1596'da tamam»; neden: 1592 başka kaynakta yok. || 16.12 HAKEMLİ KARAR UYGULANDI (yeni-dunya-duzelt-1216-3): t 1592-01-01 → 1593-04-11. TDV mombasa «1592-1596» ↔ iki bağımsız akademik kaynak 1593: UNESCO GHA V (1992) + Shillington Enc. (2005, J. Willis); gün Boxer-Azevedo 1960 (temel atma 11 Nisan 1593; Portekiz kaynağı, 1582 sonrası Gregoryen). Gün teyidi tek eser (Boxer-Azevedo); yıl çift teyitli. d'deki «(1592-1596)» kaynaklı biçimde düzeltildi; TDV alıntısı kaynak:ta aynen korundu. etiket_yama.js t|b anahtarı birlikte taşındı." },

{ kimlik:"m-011856","toprak":true,  taraflar:["svahili-sehirleri"], t:"1594-01-01", b:"Mombasa adasının Portekiz ile sultan arasında ikiye bölünmesi", tur:"antlasma", onem:4, dunya:1, kapsam:"dis", yer_id:"Mombasa",
  etiket:["antlasma","idari","konu-idari","konu-diplomasi"],
  d:"1594'te Portekizlilerle yeni sultan arasında yapılan antlaşma ile ada iki eşit parçaya ayrıldı; 1596'da sultana adanın batısında Kilindini Limanı yakınındaki arazinin bir kısmıyla gümrük gelirlerinin üçte birinden yararlanma imkânı tanındı. Doğrudan yönetim yerine paylaşımlı bir düzen kurulmuştu.",
  kaynak:"TDV `mombasa`: \"1594'te Portekizliler'le yeni sultan arasında yapılan antlaşma ile ada iki eşit parçaya ayrıldı\" · \"1596'da sultana ... gümrük gelirlerinin üçte birinden yararlanma imkânı tanındı\"" },

{ kimlik:"m-011898","toprak":false,  taraflar:["svahili-sehirleri"], t:"1597-01-01", b:"Mombasa'da Augustin manastırının kurulması", tur:"din", onem:3, dunya:1, kapsam:"dis", yer_id:"Mombasa",
  etiket:["din","mimari","imar","konu-din","konu-imar"],
  d:"Augustin hıristiyan cemaati 1597'de Mombasa'da bir manastır inşa etti. Portekiz idaresi askerî üssün yanına misyoner kurumunu da yerleştirdi; bu manastır 1631'de adadaki bütün Portekizlilerin hapsedileceği yer olacaktır.",
  kaynak:"TDV `mombasa`: \"Bu arada Augustin hıristiyan cemaati 1597'de Mombasa'da bir manastır inşa etti\"" },

{ kimlik:"m-012080","toprak":false,  taraflar:["svahili-sehirleri"], t:"1609-01-01", b:"Mombasa sultanının ölümü ve Pemba anlaşmazlığı", tur:"hukumdar", onem:3, dunya:1, kapsam:"ic", yer_id:"Mombasa",
  etiket:["hanedan","konu-kisiler","konu-hanedan"],
  d:"1609'da Mombasa sultanının ölümüyle yerine geçen oğlu Hasan, Pemba adası konusunda Portekizlilerle anlaşmazlığa düşüp bir süre Mombasa'yı terketti; daha sonra öldürülerek yerine kardeşi Ahmed sultan ilân edildi. Paylaşımlı düzen ilk on beş yılında çöktü.",
  kaynak:"TDV `mombasa`: \"1609'da Mombasa sultanının ölümüyle yerine geçen oğlu Hasan, Pemba adası konusunda Portekizliler'le anlaşmazlığa düşüp bir süre Mombasa'yı terkettiyse de daha sonra öldürülerek yerine kardeşi Ahmed sultan ilân edildi\"" },

{ kimlik:"m-012292","toprak":false,  taraflar:["svahili-sehirleri"], t:"1631-01-01", b:"Muhammed Yûsuf'un isyanı — Portekiz kaptanının öldürülmesi ve İslâm'a dönüşü", tur:"isyan", onem:5, dunya:2, kapsam:"dis", yer_id:"Mombasa",
  etiket:["isyan","din","askeri","konu-askeri","konu-kisiler","konu-isyan","konu-din"],
  d:"Hıristiyanlaştırılarak Goa'ya gönderilen Sultan Ahmed'in oğlu Muhammed Yûsuf 1630'da Mombasa'ya dönüp bir süre Portekiz donanmasında çalıştı; 1631'de putperest Mozungulos kabilesinden 300 kişinin desteğini alarak Portekiz kaptanı Leitao da Gamboa'yı ailesiyle birlikte öldürdü, müslüman olduğunu ilân etti ve adadaki bütün Portekizlileri Augustinlerin manastırına kapattı. Svahili kıyısındaki en büyük yerli ayaklanmadır.",
  kaynak:"TDV `mombasa`: \"Muhammed Yûsuf, 1631'de putperest Mozungulos kabilesinden 300 kişinin desteğini alıp Mombasa'da bulunan Portekiz kaptanı Leitao da Gamboa'yı ailesiyle birlikte öldürdü ve müslüman olduğunu ilân ederek adadaki bütün Portekizliler'i Augustinler'in manastırına kapattı\"", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [teyit]: çift teyit YIL+AY: GHA V Ağustos 1631 (kaptan Pedro Leitão de Gamboa; olayın ayı) + Shillington Enc. (1631); konvansiyon: yalnız ay. Gün yok. Uyarı: Enc. «garnizon ve nüfusun katli» der; TDV «ailesiyle birlikte kaptan» — kapsam farkı, tarih değil. [k2: UNESCO General History of Africa V (ed. B. A. Ogot, UNESCO/Heinemann 1992); tam metin tarama: https://archive.org/download/j.f.adeajayigeneralhistoryofafricavolum/Africa%20V_djvu.txt (s.765: Yusuf/Dom Jeronimo Chingulia 1630'da Mombasa'ya döndü; «In August 1631, the Portuguese Captain, Pedro Leitao de Gamboa ...») · Shillington (ed.), Encyclopedia of African History, 3 cilt (Fitzroy Dearborn, 2005); tam metin tarama: https://archive.org/download/j.f.adeajayigeneralhistoryofafricavolum/Encyclopedia%20of%20African%20History_djvu.txt (Swahili: Mombasa ...: «In 1631 ... the king, Dom Jeronimo, massacred the Portuguese garrison and population»)] ÖNERİ (uygulanmadı, karar KASA/Emre): alan: ic_not — «ay: Ağustos 1631 (GHA V)»; t 1631-01-01 kalırsa yalnız yıl; 1631-08 YAZILMAMALI (ayın 1'ine genişler)." },

{ kimlik:"m-012310","toprak":false,  taraflar:["svahili-sehirleri"], t:"1632-01-03", b:"Mombasa'nın Goa'daki Portekiz idarî merkezine bağlanması", tur:"idari", onem:3, dunya:1, kapsam:"dis", yer_id:"Mombasa",
  etiket:["idari","konu-idari"],
  d:"İsyanın bastırılmasının ardından Portekizliler 1632'de Mombasa'yı Hindistan'ın Goa şehrindeki idarî merkezlerine bağladılar. Doğu Afrika artık müstakil bir eyalet değil, Estado da Índia'nın bir uç karakoludur.",
  kaynak:"TDV `mombasa`: \"Portekizliler 1632'de Mombasa'yı Hindistan'ın Goa şehrindeki idarî merkezlerine bağladılar\"" },

{ kimlik:"m-012527","toprak":true,  taraflar:["svahili-sehirleri"], t:"1650-01-01", b:"Ya'rubî hânedanının Maskat'ı Portekizlilerden alması ve Svahili kıyısının umut kapısı", tur:"savas", onem:5, dunya:3, kapsam:"dis", yer_id:"Mombasa",
  etiket:["askeri","ittifak","konu-askeri","konu-diplomasi","konu-hanedan"],
  d:"1650'de Maskat'ı Portekizlilerin elinden alan Ummanlı Ya'rubî hânedanı Mombasalılar için bir ümit kaynağı oldu; Mombasalılar yardım istemek üzere Umman'a bir heyet yolladılar. Umman, 1652-1688 ve 1696-1698 yıllarında Doğu Afrika sahilini kurtarmak için savaşlar yapacaktır.",
  kaynak:"TDV `mombasa`: \"1650'de Maskat'ı Portekizliler'in elinden alan Umanlı Ya'rubî hânedanı Mombasalılar için bir ümit kaynağı oldu\" · TDV `kilve`: \"Ya'rubî hânedanı 1652-1688 ve 1696-1698 yılları arasında Doğu Afrika sahilini Portekizliler'den kurtarmak için savaşlar yaptı\"" },

{ taraflar: ["portekiz", "umman"], kimlik:"m-013045","toprak":true,  t:"1698-12-13", b:"Fort Jesus'un düşüşü — Portekiz çağının sonu, Svahili kıyısının Umman nüfuzuna girmesi", tur:"savas", onem:5, dunya:3, kapsam:"dis", yer_id:"Mombasa",
  etiket:["askeri","toprak","konu-askeri"],
  d:"Umman Sultanı Seyf b. Sultân'ın saldırısıyla Mombasa'daki Fort Jesus düştü ve şehir devletlerinden Mozambik hariç tamamı ele geçirildi; Makdişu da Ummanlılara geçti. İki asırlık Portekiz hâkimiyeti sona erdi ve kıyı Umman nüfuzuna girdi — Svahili şehir devletlerinin müstakil siyasî varlığı da bu tarihte kapanır.",
  kaynak:"TDV `kilve`: \"Sultan, 1698'de yaptığı saldırı ile şehir devletlerinden Mozambik hariç tamamını ele geçirdi\" · TDV `makdisu`: \"1698 yılında Uman Sultanı Seyf b. Sultân, Mombasa’yı Portekizliler’den alınca Makdişu ve diğer Somali sahil şehirleri de Umanlılar’ın eline geçti.\" · gün data/devletler.js `svahili-sehirleri` künyesinden devralındı" },

// ══════════════════════════════════════════════════════════════════
// V. MAKDİŞU SULTANLIĞI (1281-1500) ve SOMALİ SULTANLIKLARI (1500-1923)
//    Ebû Bekir b. Fahreddin hânedanı · Ecuran · Geledi · Hobyo ·
//    Mecertin · Osmanlı-Mısır idaresi · Avrupa paylaşımı · Derviş Devleti
// ══════════════════════════════════════════════════════════════════

{ taraflar: ["makdisu-sultanligi"], kimlik:"m-007653","toprak":true,  t:"1281-01-01", b:"Makdişu'nun Ebû Bekir b. Fahreddin hânedanı altında ticaret merkezi olması", tur:"ekonomi", onem:5, dunya:2, kapsam:"ic", yer_id:"Mogadişu",
  etiket:["ticaret","hanedan","din","konu-hanedan","konu-ekonomi","konu-din"],
  d:"VII/XIII. yüzyılda Ebû Bekir b. Fahreddin, Makdişu'da bir sultanlık kurdu ve şehir refah seviyesi yüksek bir ticaret merkezi hâline geldi. Mescid-i Cum'a'nın 636 (1238), Erbaa Rükûn Camii'nin 667 (1268) ve Fahreddin Camii'nin 27 Şâban 667 (1 Mayıs 1269) tarihli kitâbeleri şehrin bu dönemdeki imar faaliyetini belgeler.",
  kaynak:"TDV `somali`: VII/XIII. yüzyıl: Ebû Bekir b. Fahreddin Makdişu'da sultanlık kurdu · TDV `makdisu`: \"Mescid-i Cum'a ve diğer iki büyük caminin 636 (1238), 667 (1268) ve Şâban 667 (Nisan 1269) tarihli kitâbeleri\"" },

{ kimlik:"m-008172","toprak":false,  taraflar:["makdisu-sultanligi"], t:"1329-01-01", b:"İbn Battûta'nın Somali kıyısı tasviri — Berber halkı, deve ve balıkçılık", tur:"kultur", onem:3, dunya:1, kapsam:"ic", yer_id:"Zeyla",
  etiket:["kultur","ticaret","sosyal","konu-ekonomi","konu-kultur","konu-sosyal"],
  d:"1329-1331 yılları arasında bölgeyi ziyaret eden İbn Battûta, buranın Berber denilen Somali soylu siyahî bir halkı olduğunu, ticarî faaliyetinin deve ve koyun yetiştiriciliği ile balıkçılıktan ibaret bulunduğunu yazar. Berberâlıların Şâfiî mezhebine bağlı olduklarını da kaydeder.",
  kaynak:"TDV `zeyla`: \"1329-1331 yılları arasında bölgeyi ziyaret eden İbn Battûta, bölgenin Berber denilen Somali soylu siyahî bir halkı olduğunu ... yazar\" · TDV `berbera`: \"İbn Battûta ... Berberâlar'ın Şâfiî mezhebine bağlı olduklarını haber verir\"" },

{ kimlik:"m-008191","toprak":false,  taraflar:["makdisu-sultanligi"], t:"1331-01-02", b:"İbn Battûta'nın Sultan Ebû Bekir b. Ömer dönemindeki Makdişu'yu ziyareti", tur:"kultur", onem:4, dunya:1, kapsam:"ic", yer_id:"Mogadişu",
  etiket:["kultur","ticaret","konu-ekonomi","konu-kultur"],
  d:"İbn Battûta 1331 yılında Sultan Ebû Bekir b. Ömer dönemini ziyaret ederek şehrin büyük gelişme gösterdiğini kaydetti. XIV-XV. yüzyıl Makdişu tarihinin en müreffeh dönemidir.",
  kaynak:"TDV `makdisu`: \"1331 yılında Sultan Ebû Bekir b. Ömer ... şehrin büyük gelişme gösterdiğini kaydetmiştir\" · \"XIV-XV. yüzyıl: Makdişu tarihinin en refah bulduğu zaman dilimi\"" },

{ taraflar: ["somali"], kimlik:"m-010334","toprak":true,  t:"1500-01-01", b:"Ecuran (Ajuran) Sultanlığı'nın güney Somali'de hâkimiyet kurması", tur:"kurulus", onem:5, dunya:2, kapsam:"ic", yer_id:"Berâve",
  etiket:["kurulus","idari","ekonomi","konu-siyasi","konu-idari","konu-ekonomi"],
  d:"Ecuran (Ajuran) Sultanlığı, güney Somali kıyısında ve Şebelle vadisinde hâkimiyet kurdu. Kuyu ve sulama düzeniyle iç bölgeleri örgütleyen bu yapı, Makdişu şehir sultanlığının yerini alan ilk büyük kara devletidir.",
  kaynak:"data/devletler.js `somali` künyesi: \"Ecuran (Ajuran) Sultanlığı, güney Somali kıyısında ve Şebelle vadisinde hâkimiyet kurdu\" — TDV `somali` maddesi Ecuran'ı ADIYLA anıyor ama KURULUŞ GÜNÜ vermiyor, künyenin yuvarlak yılı korundu" },

{ kimlik:"m-011750","toprak":true,  taraflar:["somali"], t:"1585-01-02", b:"Makdişu'nun Emîr Ali Bey eliyle Osmanlı Devleti'ne bağlanması", tur:"toprak", onem:5, dunya:3, kapsam:"dis", yer_id:"Mogadişu",
  etiket:["askeri","idari","konu-askeri","konu-idari"],
  d:"Emîr Ali Bey iki kadırga ile gelerek Makdişu'yu Portekiz saldırılarından kurtardı ve Osmanlı Devleti'ne bağladı. Somali kıyısının en büyük limanı böylece kısa bir süre için Osmanlı hâkimiyetine girdi; XVI. yüzyılda şehrin yönetimi Muzaffer sülâlesinin elindeydi.",
  kaynak:"TDV `makdisu`: \"1585'te Emîr Ali Bey ... önce Makdişu'yu ... Osmanlı Devleti'ne bağladı\" · \"XVI. yüzyıl: Muzaffer Sülâlesi — yönetim bu hanedan eline geçmiştir\"" },

{ taraflar: ["somali"], kimlik:"m-013068","toprak":true,  t:"1700-01-01", b:"Ecuran Sultanlığı'nın dağılması ve Geledi ile yerel sultanlıkların doğuşu", tur:"yikilis", onem:5, dunya:1, kapsam:"ic", yer_id:"Berâve",
  etiket:["hanedan","idari","konu-siyasi","konu-idari","konu-hanedan"],
  d:"Ecuran Sultanlığı dağıldı; yerine Geledi ve diğer yerel sultanlıklar kuruldu. Somali siyasî coğrafyası tek merkezli bir yapıdan kabile temelli çok sayıda sultanlığa bölündü ve bu durum sömürge çağına kadar sürdü.",
  kaynak:"data/devletler.js `somali` künyesi: \"Ecuran Sultanlığı dağıldı, yerine Geledi ve diğer yerel sultanlıklar kuruldu\" · TDV `somali` Geledi'yi ADIYLA anıyor: \"Geledi, Hobyo (Obbia), Mecertin sultanlıkları\"" },

{ kimlik:"m-013072","toprak":false,  taraflar:["somali"], t:"1700-01-02", b:"İngiliz deniz filosunun Makdişu önünde asker çıkaramadan geri dönmesi", tur:"deniz", onem:2, dunya:1, kapsam:"dis", yer_id:"Mogadişu",
  etiket:["askeri","konu-askeri"],
  d:"1700'de bir İngiliz deniz filosu günlerce Makdişu önünde bekledi, karaya asker çıkaramadan geri dönmek zorunda kaldı. Şehir, Portekiz'den sonra İngiltere'yi de geri çevirmiş oldu.",
  kaynak:"TDV `makdisu`: \"1700'de bir İngiliz deniz filosu günlerce Makdişu önünde karaya asker çıkaramadan bekledi ve sonunda geri dönmek zorunda kaldı\"" },

{ kimlik:"m-013651","toprak":true,  taraflar:["somali"], t:"1752-01-01", b:"Makdişu-Cap Delgado arasının Umman adına 'Arap bölgesi' ilân edilmesi", tur:"toprak", onem:4, dunya:2, kapsam:"dis", yer_id:"Mogadişu",
  etiket:["idari","ticaret","konu-askeri","konu-idari","konu-ekonomi"],
  d:"1752'de Umman Sultanlığı adına Makdişu'dan Afrika'nın güneyindeki Cap Delgado'ya kadar olan sahiller Arap bölgesi ilân edildi ve Portekiz hâkimiyetine son verildi. Doğu Afrika kıyısının siyasî çerçevesi iki asır boyunca bu ilân üzerine kurulacaktır.",
  kaynak:"TDV `makdisu`: \"1752'de Uman Sultanlığı adına Makdişu'dan Afrika'nın güneyindeki Cap Delgado'ya kadar olan sahiller Arap bölgesi ilân edildi ve Portekiz hâkimiyetine son verildi\"" },

{ kimlik:"m-014925","toprak":true,  taraflar:["somali"], t:"1823-01-01", b:"Makdişu'nun ismen Seyyid Saîd b. Sultân'a bağlanması", tur:"idari", onem:3, dunya:1, kapsam:"dis", yer_id:"Mogadişu",
  etiket:["idari","konu-idari"],
  d:"1823 yılında Makdişu ismen Umman Sultanı Seyyid Saîd b. Sultân'a bağlandı, fakat yerli reisler yönetimi fiilen sürdürdüler. Bu ikili yapı — nominal Umman hâkimiyeti, fiilî yerel idare — yüzyıl boyunca Somali kıyısının kuralı oldu.",
  kaynak:"TDV `makdisu`: \"1823 yılında Makdişu ismen Uman Sultanı Seyyid Saîd b. Sultân’a bağlandıysa da buranın idaresi yine Somali yerli reislerinin elinde kaldı.\"" },

{ kimlik:"m-015025","toprak":true,  taraflar:["somali"], t:"1828-01-01", b:"Umman Sultanlığı'nın ikiye bölünmesi ve güney Somali limanlarının Zengibar'a tâbi olması", tur:"idari", onem:4, dunya:2, kapsam:"dis", yer_id:"Merka",
  etiket:["idari","ticaret","konu-idari","konu-ekonomi"],
  d:"Umman Sultanlığı'nın ikiye bölünmesinin ardından Berâve, Merkâ ve Makdişu, Zengibar adasında hüküm süren Bû Saîd hânedanına tâbi oldu. Somali kıyısının iktisadî ekseni Maskat'tan Zengibar'a kaydı.",
  kaynak:"TDV `somali`: \"Berâve, Merkâ ve Makdişu 1828 yılında Uman Sultanlığı'nın ikiye bölünmesinin ardından Zengibar adasında hüküm süren Bû Saîd hânedanına tâbi oldu\"" },

{ kimlik:"m-015304","toprak":false,  taraflar:["somali"], t:"1840-01-01", b:"İngiltere ile Zeyla' idarecisi arasında Berberâ demirleme antlaşması", tur:"antlasma", onem:3, dunya:2, kapsam:"dis", yer_id:"Berbera",
  etiket:["antlasma","ticaret","konu-diplomasi","konu-ekonomi"],
  d:"1840'ta İngiltere, Zeyla' idarecisiyle Doğu Hindistan Şirketi'ne ait gemilerin Berberâ sahillerinde demirleme haklarını garanti altına alan bir antlaşma imzaladı. 1827'deki ilk İngiliz-Somali antlaşmasının ardından gelen bu adım, Britanya'nın kıyıya kalıcı yerleşmesinin ilk hukukî basamağıdır.",
  kaynak:"TDV `berbera`: \"1840'ta İngiltere Zeyla‘ idarecisi ile, Doğu Hindistan Şirketi'ne ait gemilerin Berberâ sahillerinde demirleme haklarını garanti altına alan bir antlaşma imzaladı\"" },

{ kimlik:"m-015360","toprak":false,  taraflar:["somali"], t:"1843-01-01", b:"Makdişu'ya ilk Somali asıllı valinin tayin edilmesi", tur:"idari", onem:3, dunya:1, kapsam:"ic", yer_id:"Mogadişu",
  etiket:["idari","konu-idari"],
  d:"1843'te Makdişu'ya ilk defa Ummanlılar tarafından Somali asıllı bir vali tayin edildi. Arap hânedanı ile yerli halk arasındaki idarî uzlaşmanın ifadesidir.",
  kaynak:"TDV `makdisu`: \"1843'te Makdişu'ya ilk defa Umanlılar tarafından Somali asıllı bir vali tayin edildi\"" },

{ kimlik:"m-015430","toprak":true,  taraflar:["somali"], t:"1848-01-01", b:"Zeyla'ın Yemen'in Muhâ İskelesi'ne bağlanması", tur:"idari", onem:2, dunya:1, kapsam:"ic", yer_id:"Zeyla",
  etiket:["idari","ticaret","konu-idari","konu-ekonomi"],
  d:"1848'de Zeyla' Yemen'in Muhâ İskelesi'ne bağlandığında müdürü el-Hac Ali Şârmârkī idi. Somali'nin en eski limanı, Osmanlı idarî düzeninde Yemen üzerinden yönetilmeye başlandı.",
  kaynak:"TDV `zeyla`: \"1848'de Yemen'in Muhâ İskelesi'ne bağlandığında Zeyla‘ın müdürü el-Hac Ali Şârmârkī idi\"" },

{ kimlik:"m-015577","toprak":false,  taraflar:["somali"], t:"1854-10-01", b:"Richard Burton'un Zeyla'a gelişi", tur:"kultur", onem:2, dunya:1, kapsam:"dis", yer_id:"Zeyla",
  etiket:["kultur","konu-kultur"],
  d:"İngiliz seyyahı Sir Richard Francis Burton 1854 Ekiminde geldiği Zeyla'da nahiye müdürü el-Hac Ali Şârmârkī tarafından karşılandı. Burton'un Harar yolculuğu, Avrupa'nın iç Somali'yi keşfinin başlangıcıdır.",
  kaynak:"TDV `zeyla`: \"İngiliz seyyahı Sir Richard Francis Burton 1854 Ekiminde geldiği Zeyla‘da nahiye müdürü el-Hac Ali Şârmârkī tarafından karşılandı\"" },

{ kimlik:"m-015655","toprak":true,  taraflar:["somali"], t:"1859-01-01", b:"Fransa'nın Ubûk'u (Obock) sömürge ilân etmesi", tur:"toprak", onem:4, dunya:2, kapsam:"dis", yer_id:"Tacûra",
  etiket:["toprak-kayip","konu-askeri"],
  d:"Fransa 1859'da mahallî idarecisinden kiraladığı Somali'nin kuzey ucundaki Ubûk'u (Obock) sömürgesi ilân etti ve Osmanlıların bütün engelleme çabalarına rağmen burada Fransız Somalisi adıyla bir sömürge yönetimi kurdu. Bugünkü Cibuti'nin temeli budur.", ic_not_d:"Obock atlasta yerleşim olarak KAYITLI DEĞİL; en yakın kayıtlı nokta Tacûra kullanıldı.",
  kaynak:"TDV `somali`: \"Fransa 1859'da mahallî idarecisinden kiraladığı Somali'nin kuzey ucundaki Ubûk'u (Obock) sömürgesi ilân edip Osmanlılar'ın bütün engelleme çabalarına rağmen burada Fransız Somalisi adıyla bir sömürge yönetimi kurdu\"" },

{ kimlik:"m-015800","toprak":true,  taraflar:["somali"], t:"1864-01-01", b:"Zeyla'da Osmanlı idaresinin yeniden kurulması ve Ebû Bekir Şüheymî'nin tayini", tur:"idari", onem:3, dunya:1, kapsam:"ic", yer_id:"Zeyla",
  etiket:["idari","konu-idari"],
  d:"Fransa'nın Aden konsolosunun 1860'ta Tâcûre ile Zeyla' arasında öldürüldüğü şâyiasından nahiye müdürü sorumlu tutulmuş, idare kesintiye uğramıştı; 1864'te idare yeniden kuruldu ve vekâleten müdür yapılan Ebû Bekir Şüheymî aynı yıl asaleten tayin edildi. 1868'de Yemen eyaletinden yardım istediğinde kendisine 100 başıbozuk asker yollandı.",
  kaynak:"TDV `zeyla`: \"1864'te idare yeniden kuruldu, vekâleten müdür yapılan Ebû Bekir Şüheymî aynı yıl asaleten tayin edildi\" · \"Şüheymî 1868'de Yemen eyaletinden yardım isteyince kendisine başıbozuk 100 asker yollandı\"" },

{ kimlik:"m-015829","toprak":true,  taraflar:["somali"], t:"1865-01-02", b:"Somali kıyılarının Mısır vilâyetine bağlandığına dair Osmanlı fermanı", tur:"idari", onem:4, dunya:2, kapsam:"dis", yer_id:"Berbera",
  etiket:["idari","konu-idari"],
  d:"Osmanlı Devleti 1865'te Somali kıyılarının Mısır vilâyetine bağlandığına dair bir ferman yayımladı; Sevâkin, Masavva ve Zeyla' ile birlikte Berberâ'nın idaresi de Mısır'a bırakıldı. Osmanlı'nın Afrika Boynuzu'ndaki hukukî iddiası korunurken fiilî idare Kahire'ye geçti.",
  kaynak:"TDV `somali`: \"Osmanlı Devleti 1865'te Somali kıyılarının Mısır vilâyetine bağlandığına dair bir ferman yayımladı\" · TDV `berbera`: \"Sevâkin (Suakin), Masavva‘ ve Zeyla‘ ile birlikte Berberâ'nın idaresi Osmanlı Devleti tarafından bir fermanla Mısır'a bırakılmıştı (1865)\"" },

{ kimlik:"m-016074","toprak":true,  taraflar:["somali"], t:"1875-06-01", b:"Zeyla' ve civarının fermanla Mısır Hidivliği'ne devri", tur:"idari", onem:3, dunya:1, kapsam:"dis", yer_id:"Zeyla",
  etiket:["idari","konu-idari"],
  d:"1 Haziran 1875 tarihli bir fermanla Zeyla' ve civarı da Sevâkin ile Masavva'ın ardından Mısır valiliğinin denetimine verildi. Somali kıyısının tamamı böylece Kahire'nin Kızıldeniz tahkimat sistemine dâhil oldu.",
  kaynak:"TDV `zeyla`: \"Bunu 1 Haziran 1875 tarihli bir başka fermanla Zeyla‘ ve civarı takip etti\"" },

{ kimlik:"m-016067","toprak":true,  taraflar:["somali"], t:"1875-01-01", b:"Mısır'ın İngiliz teşvikiyle Berberâ'yı işgali", tur:"toprak", onem:4, dunya:2, kapsam:"dis", yer_id:"Berbera",
  etiket:["askeri","ticaret","konu-askeri","konu-ekonomi"],
  d:"Süveyş Kanalı'nın açılmasıyla önemi artan Kızıldeniz ve Aden körfezinin rakip bir devletin eline geçmesini istemeyen İngiltere, Mısır'ı teşvik ederek Berberâ'yı işgal ettirdi. 1874-1875'te Hidiv İsmâil Paşa, Osmanlı Devleti adına Somali'nin bütün kıyı bölgelerini ele geçirdi.",
  kaynak:"TDV `berbera`: \"İngiltere Mısır'ı teşvik ederek Berberâ'yı işgal ettirdi (1875)\" · TDV `somali`: \"1874-1875'te Mısır Hidivi İsmâil Paşa, Osmanlı Devleti adına Somali'nin kıyı bölgelerini ele geçirdi\"" },

{ kimlik:"m-016107","toprak":false,  taraflar:["somali"], t:"1877-01-02", b:"Berberâ'nın serbest liman ilân edilmesi ve Osmanlı hâkimiyet iddiasının tanınması", tur:"antlasma", onem:4, dunya:2, kapsam:"dis", yer_id:"Berbera",
  etiket:["antlasma","ticaret","konu-diplomasi","konu-ekonomi"],
  d:"1877'de İngiltere ile Mısır arasında yapılan bir antlaşmaya göre Berberâ serbest liman hâline getirildi ve böylece İngiltere burada Osmanlıların hâkimiyet iddiasını kabul etmiş oldu. Bu tanıma yedi yıl sonra Mehdî isyanı bahane edilerek çiğnenecektir.",
  kaynak:"TDV `berbera`: \"1877'de İngiltere ile Mısır arasında yapılan bir antlaşmaya göre Berberâ serbest liman haline getirildi ve böylece İngiltere burada Osmanlılar'ın hâkimiyet iddiasını kabul etmiş oldu\"" },

{ kimlik:"m-016264","toprak":true,  taraflar:["somali"], t:"1883-01-01", b:"Mısır birliklerinin Mehdî isyanı sebebiyle Somali'den çekilmesi", tur:"idari", onem:4, dunya:2, kapsam:"dis", yer_id:"Berbera",
  etiket:["askeri","idari","konu-askeri","konu-idari","konu-isyan"],
  d:"Mısır birlikleri, Sudan'daki Muhammed Ahmed el-Mehdî isyanları sebebiyle 1883'te Somali'den çekildi. Kıyı bir yıl idaresiz kaldı ve doğan boşluğu İngiltere ile İtalya dolduracaktır.",
  kaynak:"TDV `somali`: \"Mısır birlikleri Sudan'daki Muhammed Ahmed el-Mehdî isyanları sebebiyle 1883'te Somali'den çekildi\"" },

{ kimlik:"m-016304","toprak":true,  taraflar:["somali"], t:"1884-07-18", b:"İngiltere'nin Zeyla' ve Berberâ'yı işgali — İngiliz Somalisi'nin başlangıcı", tur:"toprak", onem:5, dunya:3, kapsam:"dis", yer_id:"Berbera",
  etiket:["toprak-kayip","antlasma","konu-askeri","konu-diplomasi"],
  d:"Mehdî hadisesini fırsat bilen İngiltere Zeyla' ile beraber Berberâ'yı da işgal etti ve buradaki kabilelerle anlaşmalar yaparak şehre yerleşti. Osmanlı'nın 1877'de tanınmış hakları fiilen ortadan kalktı; üç yıl sonra Berberâ merkez olmak üzere İngiliz Somalisi himaye idaresi kurulacaktır.",
  kaynak:"TDV `berbera`: \"Fakat mehdî hadisesini fırsat bilen İngiltere Zeyla‘ ile beraber Berberâ'yı da işgal etti ve buradaki kabilelerle anlaşmalar yaparak şehre yerleşti (1884)\"", ic_not_kaynak:"gün olaylar_ek16.js 1884-07-18 kaydından alındı" },

{ kimlik:"m-016355","toprak":true,  taraflar:["somali"], t:"1887-01-02", b:"Berberâ merkezli İngiliz Somalisi himaye idaresinin kurulması", tur:"idari", onem:5, dunya:3, kapsam:"dis", yer_id:"Berbera",
  etiket:["idari","toprak-kayip","konu-askeri","konu-idari"],
  d:"İngiltere, Berberâ merkez olmak üzere İngiliz Somalisi adıyla bir himaye idaresi kurdu. Bu idare 1941'e kadar sürecek ve Somali'nin kuzeyi ile güneyi arasındaki bugüne uzanan siyasî ayrımın temelini atacaktır.",
  kaynak:"TDV `berbera`: \"bölgede Berberâ merkez olmak üzere İngiliz Somalisi adıyla bir himaye idaresi kurdu (1887)\"" },

{ kimlik:"m-016368","toprak":true,  taraflar:["somali"], t:"1888-01-01", b:"Fransa'nın Zeyla' yöresini işgali ve Osmanlı idaresinin sona ermesi", tur:"toprak", onem:4, dunya:2, kapsam:"dis", yer_id:"Zeyla",
  etiket:["toprak-kayip","konu-askeri"],
  d:"Osmanlı'nın 1884'te yeniden kurduğu ve Mısır Hidivliği'nin üstleneceği Zeyla'-Masavva sahil idaresi, Fransa'nın Zeyla' yöresini işgaliyle son buldu. Aynı yıl İngiltere Sudan'da, İtalya da Kızıldeniz'in Habeşistan sahillerinde himaye idareleri kurdular.",
  kaynak:"TDV `zeyla`: \"Bu idareyi Mısır Hidivliği üstlenecekti, ancak Fransa'nın Zeyla‘ yöresini işgali bu yönetime de son verdi (1888)\" · TDV `habes-eyaleti`: \"İngiltere Sudan'da, İtalya da Kızıldeniz'in Habeşistan sahillerinde himaye idaresi kurdular (1888)\"" },

{ kimlik:"m-016390","toprak":false,  taraflar:["somali"], t:"1889-01-02", b:"Muhammed b. Abdullah Hasan hareketinin başlaması — Derviş direnişi", tur:"isyan", onem:5, dunya:3, kapsam:"ic", yer_id:"Taleh",
  etiket:["isyan","din","askeri","konu-askeri","konu-isyan","konu-din"],
  d:"1889'da Somali'de İmam Muhammed b. Abdullah Hasan'ın önderliğinde büyük bir sömürgecilik karşıtı direniş hareketi başladı. Salihiyye tarikatına dayanan Derviş hareketi, 1910'da İngilizleri sahil bölgelerine çekilmek zorunda bıraktı ve 1920'de imamın ölümüne kadar sürdü — Afrika'daki en uzun ömürlü silâhlı sömürge karşıtı direniştir.",
  kaynak:"TDV `somali`: \"1889'da Somali'de İmam Muhammed b. Abdullah Hasan ...\" · \"İngilizler 1910'da sahil bölgelerinden çekilmek zorunda kaldılar\" · \"Onun 1920 yılında ölümünün ardından İtalya bölgede güç kazandı\"" },

{ kimlik:"m-016432","toprak":true,  taraflar:["somali"], t:"1891-03-02", b:"İngiliz-İtalyan antlaşması — Berâve ve Merkâ'nın İtalya'da kalması", tur:"antlasma", onem:5, dunya:3, kapsam:"dis", yer_id:"Berâve",
  etiket:["antlasma","toprak-kayip","konu-askeri","konu-diplomasi"],
  d:"2 Mart 1891'de İngilizlerin İtalyanlarla anlaşmasının ardından Somali'nin güney sahilindeki Berâve ve Merkâ gibi şehirler İtalyanların elinde kaldı. Somali toprakları böylece İngiliz, İtalyan ve Fransız payları arasında bölündü.",
  kaynak:"TDV `somali`: \"2 Mart 1891'de İngilizler'in İtalyanlar'la anlaşmasının ardından Somali'nin güney sahilindeki Berâve ve Merkâ gibi şehirler İtalyanlar'ın elinde kaldı\"", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [celiski]: TDV somali \"2 Mart 1891\" der; Hertslet (1896) Anglo-İtalyan Anlaşması'nı 24 Mart 1891 (No.135) tarihler. No.135 metni ve Berâve/Merkâ'yı kapsayıp kapsamadığı okunmadı; Benadir sınırı ayrıca 1889 (3 Ağu) ve 1894 (5 Mayıs) belgelerinde. TDV günü başka bir olaya ait olabilir. Çift teyit YOK; çelişki. [k2: E. Hertslet, The Map of Africa by Treaty, Londra: Foreign Office, 1896 baskısı (https://archive.org/details/mapofafricabytre01hert), Cilt I: \"the Anglo-Italian Agreement of the 24th March, 1891 (No. 135)\"; 3 Ağustos 1889 Anglo-İtalyan anlaşması (Brava/Merka/Mogadişu)] ÖNERİ (uygulanmadı, karar KASA/Emre): Alan değişikliği önerilmez; \"TDV 2 Mart / Hertslet 24 Mart 1891\" çelişki kaydı; No.135 tam metni okunmalı." },

{ kimlik:"m-016447","toprak":true,  taraflar:["somali"], t:"1892-01-01", b:"Makdişu'nun 160.000 rupi karşılığında İtalya'ya kiralanması", tur:"ekonomi", onem:5, dunya:2, kapsam:"dis", yer_id:"Mogadişu",
  etiket:["toprak-kayip","ticaret","konu-askeri","konu-ekonomi"],
  d:"Zengibar Sultanı Halîfe b. Saîd'in 1889'da limanı İtalya'ya kiraya vermesinin ardından Makdişu, Berâve, Merkâ ve Varşeyh şehirleriyle beraber 1892'de 160.000 rupi karşılığında İtalya tarafından kiralandı ve buralar İtalyan himayesindeki kıyılar ilân edildi. Bir sultanlığın kendi limanlarını kiraya vermesi, dolaylı sömürgeleşmenin tipik yoludur.",
  kaynak:"TDV `makdisu`: \"Makdişu 1892 yılında 160.000 rupi karşılığında aynı ülke tarafından kiralandı ve buraları İtalyan himayesindeki kıyılar olarak ilân edildi\"" },

{ kimlik:"m-016533","toprak":false,  taraflar:["somali"], t:"1897-01-01", b:"Somali-Habeşistan sınırını çizme teşebbüsü", tur:"antlasma", onem:4, dunya:2, kapsam:"dis", yer_id:"Ogaden",
  etiket:["antlasma","toprak","konu-askeri","konu-diplomasi"],
  d:"Yayılmacı bir politika izleyen İtalyanlar, gözlerini Habeşistan'a diktiklerinden 1897'de Somali-Habeşistan sınırını çizmek için bir antlaşma yapmaya teşebbüs ettiler. Bu sınır meselesi, nüfusunun tamamına yakınını Somalili müslümanların oluşturduğu Ogaden yüzünden bir asır boyunca çözülemeyecektir.",
  kaynak:"TDV `makdisu`: \"1897'de Somali-Habeşistan sınırını çizmek için bir antlaşma yapmaya teşebbüs ettiler\"" },

{ kimlik:"m-016633","toprak":true,  taraflar:["somali"], t:"1902-01-02", b:"Zengibar Sultanlığı'nın İtalya'nın Benâdir hâkimiyetini kabulü", tur:"antlasma", onem:4, dunya:2, kapsam:"dis", yer_id:"Mogadişu",
  etiket:["antlasma","toprak-kayip","konu-askeri","konu-diplomasi"],
  d:"Zengibar Sultanlığı, İtalya'nın Benâdir bölgesindeki hâkimiyetini 1902'de kabul etti. Kira ilişkisi böylece egemenlik devrine dönüştü.",
  kaynak:"TDV `makdisu`: \"Zengibar Sultanlığı, İtalya'nın Benâdir bölgesindeki hâkimiyetini 1902'de kabul etti\"" },

{ kimlik:"m-016670","toprak":true,  taraflar:["somali"], t:"1905-01-01", b:"Makdişu'nun İtalya'ya satılması ve İngiliz Somalisi'nin Aden'e bağlanması", tur:"toprak", onem:5, dunya:2, kapsam:"dis", yer_id:"Mogadişu",
  etiket:["toprak-kayip","idari","konu-askeri","konu-idari"],
  d:"Zengibar Sultanı Seyyid Ali b. Hamûd 1905'te Makdişu'yu, 1906'da Somali sahilinde Zengibar'a ait bütün toprakları İtalya'ya sattı. Aynı yıl İngiltere de Somaliland'ı Aden'deki sömürgesiyle birleştirdi; Somali kıyısında Afrika-Arap siyasî bağı tamamen koptu.",
  kaynak:"TDV `makdisu`: \"Hamûd 1905'te Makdişu'yu, 1906'da Somali sahilinde Zengibar'a ait bulunan bütün toprakları İtalya'ya sattı\" · TDV `somali`: \"İngiltere 1905 yılında Somaliland'ı Aden'deki sömürgesiyle birleştirdi\"" },

{ kimlik:"m-016791","toprak":true,  taraflar:["somali"], t:"1911-01-02", b:"İtalya'nın Somali'yi sömürge ilân etmesi ve Makdişu'yu başşehir yapması", tur:"idari", onem:5, dunya:3, kapsam:"dis", yer_id:"Mogadişu",
  etiket:["idari","toprak-kayip","konu-askeri","konu-idari"],
  d:"1911 yılında İtalya Somali'yi sömürge ilân ederek Makdişu'yu başşehir yaptı. Aynı yıl Trablusgarp'a da saldıran İtalya, Osmanlı'nın Afrika'daki son iki dayanağını aynı anda hedef almış oldu.",
  kaynak:"TDV `makdisu`: \"1911 yılında İtalya Somali'yi sömürge ilân ederek Makdişu'yu başşehir yaptı\"" },

{ kimlik:"m-017099","toprak":true,  taraflar:["somali"], t:"1916-01-01", b:"Osmanlı'nın Zeyla'daki hâkimiyetinin fiilen sona ermesi", tur:"idari", onem:5, dunya:2, kapsam:"dis", yer_id:"Zeyla",
  etiket:["toprak-kayip","idari","konu-askeri","konu-idari"],
  d:"I. Dünya Savaşı sırasında Osmanlı Devleti'nin Zeyla'daki hâkimiyeti fiilen sona erdi. 1559'da Özdemir Paşa'nın bağladığı liman üzerindeki 357 yıllık Osmanlı iddiası böylece kapandı; bu, Osmanlı'nın Doğu Afrika'daki son toprak bağıdır.",
  kaynak:"TDV `zeyla`: \"Böylece Osmanlı Devleti'nin Zeyla‘daki hâkimiyeti fiili olarak 1916 yılında sona erdi\"" },

{ kimlik:"m-017519","toprak":true,  taraflar:["somali"], t:"1920-01-01", b:"Muhammed Abdullah Hasan'ın ölümü — Derviş Devleti'nin sonu", tur:"isyan", onem:5, dunya:2, kapsam:"ic", yer_id:"Taleh",
  etiket:["isyan","din","konu-kisiler","konu-isyan","konu-din"],
  d:"Otuz yıldır İngiliz, İtalyan ve Habeş kuvvetlerine karşı direnen İmam Muhammed Abdullah Hasan'ın 1920'de ölümünün ardından hareket dağıldı ve İtalya bölgede güç kazandı. Taleh'teki taş kalelerden yönetilen Derviş Devleti, sömürge çağında Somali'nin kurduğu tek merkezî siyasî yapıydı.",
  kaynak:"TDV `somali`: \"Onun 1920 yılında ölümünün ardından İtalya bölgede güç kazandı\"" },

// ══════════════════════════════════════════════════════════════════
// VI. GÜNEYBATI KRALLIKLARI — KAFFA · SİDAMO · VOLLAYTA · CİMMA
// 🔴 TDV TANECİKLİK BOŞLUĞU (`CLAUDE.md §4`): TDV Etiyopya'yı GÖRÜYOR
//    ama bu krallıklar özelinde KONUŞMUYOR — `kaffa` ve `buganda`
//    slugları 302 döndü, `etiyopya` gövdesi bu adları HİÇ anmıyor
//    (ölçüldü: grep, sıfır sonuç). Bu bölümün maddeleri bu yüzden
//    AKADEMİK kaynağa dayanır ve her biri AÇIKÇA işaretlenmiştir.
//    Bölüm KASTEN KISA: kaynağın verdiği kadar madde yazıldı, sayıya
//    ulaşmak için dolgu üretilmedi (KRONOLOJI-SARTNAME §1).
// ══════════════════════════════════════════════════════════════════

{ taraflar: ["kaffa-kralligi"], kimlik:"m-008913","toprak":true,  t:"1390-01-01", b:"Minjo hânedanının Kaffa Krallığı'nı kurması", tur:"kurulus", onem:5, dunya:1, kapsam:"ic", yer_id:"Bonga (Kaffa)",
  etiket:["kurulus","hanedan","konu-siyasi","konu-hanedan"],
  d:"Kaffa Krallığı, geleneğe göre Minjo hânedanı tarafından kuruldu. Gibe nehri havzasının güneyindeki bu krallık, kendi kralını (tato) ve yedi kişilik danışma meclisini (mikrecho) taşıyan, Habeş yaylasından bağımsız gelişmiş bir siyasî yapıydı; adını dünyaya veren kahve bitkisinin anavatanıdır.",
  kaynak:"data/devletler.js `kaffa-kralligi` künyesi: \"Minjo hanedanı tarafından kuruldu (gelenek)\" · TDV'de MÜSTAKİL MADDE YOK (`kaffa` slug'ı 302 döndü, `etiyopya` gövdesi Kaffa'yı anmıyor — ölçüldü) · dayanak: Richard Pankhurst, The Ethiopian Borderlands (Red Sea Press, 1997), Kaffa bölümü" },

{ taraflar: ["cimma-sultanligi"], kimlik:"m-015077","toprak":true,  t:"1830-01-01", b:"Cimma (Jimma) Sultanlığı'nın kurulması", tur:"kurulus", onem:5, dunya:1, kapsam:"ic", yer_id:"Cimma (Jiren)",
  etiket:["kurulus","din","ticaret","konu-siyasi","konu-ekonomi","konu-din"],
  d:"Gibe havzasındaki Oromo krallıklarından Cimma (Jimma) Abba Jifar önderliğinde kuruldu ve kısa sürede İslâmlaşarak bölgenin en zengin ticaret devleti hâline geldi. Kahve ve köle ticaretinin kavşağında bulunan Cimma, güneybatı Etiyopya'da İslâm'ın yayılmasının merkeziydi.",
  kaynak:"TDV'de MÜSTAKİL MADDE YOK · dayanak: Richard Pankhurst, The Ethiopian Borderlands (Red Sea Press, 1997), Gibe krallıkları bölümü", ic_not_kaynak:"data/devletler.js `cimma-sultanligi` künyesi (1830-01-01 → 1923-10-29)" },

{ taraflar: ["vollayta-kralligi", "habesistan"], kimlik:"m-016472","toprak":true,  t:"1894-01-17", b:"Vollayta (Wolaita) Krallığı'nın Menelik tarafından ilhakı", tur:"toprak", onem:5, dunya:2, kapsam:"dis", yer_id:"Sodo (Vollayta)",
  etiket:["askeri","toprak-kayip","konu-askeri"],
  d:"Menelik'in güney seferlerinde Vollayta Krallığı ağır bir savaşın ardından ilhak edildi ve kralı Tona Gaga esir alındı. Adva zaferinden iki yıl önce yapılan bu güney genişlemesi, Etiyopya'nın bugünkü sınırlarının büyük kısmını çizen hareketin parçasıdır.",
  kaynak:"TDV'de MÜSTAKİL MADDE YOK · dayanak: Bahru Zewde, A History of Modern Ethiopia 1855-1974 (Menelik'in güney fetihleri bölümü; eser TDV `harar` maddesinin bibliyografyasında da anılıyor)", ic_not_kaynak:"data/devletler.js `vollayta-kralligi` künyesi (t: 1894-01-17)" },

{ taraflar: ["sidamo-kralliklari", "habesistan"], kimlik:"m-016534","toprak":true,  t:"1897-01-01", b:"Sidamo krallıklarının Etiyopya'ya katılması", tur:"toprak", onem:5, dunya:2, kapsam:"dis", yer_id:"Yirgalem (Sidamo)",
  etiket:["askeri","toprak-kayip","konu-askeri"],
  d:"Menelik'in güney seferleri sırasında Sidamo bölgesindeki krallıklar Etiyopya'ya katıldı. Bu genişleme, imparatorluğun nüfusunu ve tarım kaynaklarını iki katına çıkardı ve Adva'da Avrupa'ya direnecek malî gücü sağladı.",
  kaynak:"TDV'de MÜSTAKİL MADDE YOK · dayanak: Bahru Zewde, A History of Modern Ethiopia 1855-1974", ic_not_kaynak:"data/devletler.js `sidamo-kralliklari` künyesi (t: 1897-01-01)" },

{ kimlik:"m-945104","toprak":true, taraflar:["habesistan","italya"], t:"1935-10-15", b:"İtalyan kuvvetleri Aksum'a girdi", tur:"isgal", onem:3, dunya:2, kapsam:"dis", yer_id:"Aksum",
  etiket:["askeri","konu-askeri"],
  d:"Adua'dan sonra İtalyan birlikleri 15 Ekim 1935'te kutsal şehir Aksum'a girdi.",
  kaynak:"Treccani, Enciclopedia Italiana, «Italo-etiopica, guerra» (treccani.it/enciclopedia/guerra-italo-etiopica_(Enciclopedia-Italiana)/)" },
{ kimlik:"m-945105","toprak":true, taraflar:["habesistan","italya"], t:"1935-11-08", b:"İtalyan kuvvetleri Mekele'ye ulaştı", tur:"isgal", onem:3, dunya:2, kapsam:"dis", yer_id:"Mekelle",
  etiket:["askeri","konu-askeri"],
  d:"3 Kasım'da başlayan ileri harekâtla İtalyanlar 8 Kasım 1935'te Mekele hedefine ulaştı.",
  kaynak:"Treccani, Enciclopedia Italiana, «Italo-etiopica, guerra» (treccani.it/enciclopedia/guerra-italo-etiopica_(Enciclopedia-Italiana)/)" },
{ kimlik:"m-945106","toprak":true, taraflar:["habesistan","italya"], t:"1936-01-20", b:"İtalyanlar Negele'yi aldı", tur:"isgal", onem:3, dunya:2, kapsam:"dis", yer_id:"Negele Borana",
  etiket:["askeri","konu-askeri"],
  d:"Güney cephesinde Graziani'nin kuvvetleri 20 Ocak 1936'da Borana merkezi Negele'ye ulaştı.",
  kaynak:"Treccani, Enciclopedia Italiana, «Italo-etiopica, guerra» (treccani.it/enciclopedia/guerra-italo-etiopica_(Enciclopedia-Italiana)/)" },
{ kimlik:"m-945107","toprak":true, taraflar:["habesistan","italya"], t:"1936-04-01", b:"İtalyan kuvvetleri Gondar'a girdi", tur:"isgal", onem:3, dunya:2, kapsam:"dis", yer_id:"Gondar",
  etiket:["askeri","konu-askeri"],
  d:"Kuzeybatıya yönelen İtalyan kolu 1 Nisan 1936'da Gondar'a ulaştı.",
  kaynak:"Treccani, Enciclopedia Italiana, «Italo-etiopica, guerra» (treccani.it/enciclopedia/guerra-italo-etiopica_(Enciclopedia-Italiana)/)" },
{ kimlik:"m-945108","toprak":true, taraflar:["habesistan","italya"], t:"1936-04-15", b:"İtalyan kuvvetleri Dese'yi işgal etti", tur:"isgal", onem:3, dunya:2, kapsam:"dis", yer_id:"Dese",
  etiket:["askeri","konu-askeri"],
  d:"Eritre kolordusu 15 Nisan 1936'da Dese'yi aldı; Addis Ababa üzerine son yürüyüş buradan başladı.",
  kaynak:"Treccani, Enciclopedia Italiana, «Italo-etiopica, guerra» (treccani.it/enciclopedia/guerra-italo-etiopica_(Enciclopedia-Italiana)/)" },
{ kimlik:"m-945109","toprak":true, taraflar:["habesistan","italya"], t:"1936-05-05", b:"İtalyan kuvvetleri Addis Ababa'ya girdi", tur:"isgal", onem:3, dunya:2, kapsam:"dis", yer_id:"Addis",
  etiket:["askeri","konu-askeri"],
  d:"Badoglio'nun kuvvetleri 5 Mayıs 1936'da Addis Ababa'ya girdi; aynı akşam güneyde Cîcîga alındı.",
  kaynak:"Treccani, Enciclopedia Italiana, «Italo-etiopica, guerra» (treccani.it/enciclopedia/guerra-italo-etiopica_(Enciclopedia-Italiana)/)" },
{ kimlik:"m-945110","toprak":true, taraflar:["habesistan","italya"], t:"1936-05-08", b:"İtalyan kuvvetleri Harar'a girdi", tur:"isgal", onem:3, dunya:2, kapsam:"dis", yer_id:"Harar",
  etiket:["askeri","konu-askeri"],
  d:"Graziani 8 Mayıs 1936'da Harar'a girdi; ertesi gün Dire Dava alındı.",
  kaynak:"Treccani, Enciclopedia Italiana, «Italo-etiopica, guerra» (treccani.it/enciclopedia/guerra-italo-etiopica_(Enciclopedia-Italiana)/)" },
{ kimlik:"m-945111","toprak":true, taraflar:["habesistan","italya"], t:"1941-03-17", b:"İngiliz Milletler Topluluğu kuvvetleri Cîcîga'ya girdi", tur:"isgal", onem:3, dunya:2, kapsam:"dis", yer_id:"Cîcîga",
  etiket:["askeri","konu-askeri"],
  d:"Nijerya Tugayı öncüleri 17 Mart 1941'de Cîcîga'ya girdi.",
  kaynak:"Playfair, The Mediterranean and Middle East, c.I b.22 (ibiblio.org/hyperwar/UN/UK/UK-Med-I/UK-Med-I-22.html)" },
{ kimlik:"m-945112","toprak":true, taraflar:["habesistan","italya"], t:"1941-03-26", b:"İngiliz Milletler Topluluğu kuvvetleri Harar'ı aldı", tur:"isgal", onem:3, dunya:2, kapsam:"dis", yer_id:"Harar",
  etiket:["askeri","konu-askeri"],
  d:"Açık şehir ilan edilen Harar 26 Mart 1941'de alındı.",
  kaynak:"Playfair, The Mediterranean and Middle East, c.I b.22 (ibiblio.org/hyperwar/UN/UK/UK-Med-I/UK-Med-I-22.html)" },
{ kimlik:"m-945102","toprak":false, taraflar:["habesistan"], odak_yer:["Addis"], t:"1941-04-06", b:"İngiliz Milletler Topluluğu kuvvetleri Addis Ababa'ya girdi", tur:"savas", onem:4, dunya:3, kapsam:"dis", yer_id:"Addis",
  etiket:["askeri","konu-askeri"],
  d:"6 Nisan 1941'de İngiliz Milletler Topluluğu kuvvetleri Addis Ababa'ya girdi; şehirdeki İtalyan işgali sona erdi.",
  kaynak:"I.S.O. Playfair, The Mediterranean and Middle East, c.1 (HMSO 1954), b.22 (ibiblio.org/hyperwar/UN/UK/UK-Med-I/UK-Med-I-22.html)" },

{ taraflar: ["kaffa-kralligi", "habesistan"], kimlik:"m-016544","toprak":true,  t:"1897-10-01", b:"Kaffa Krallığı'nın düşüşü — son kral Gaki Şeroço'nun esir alınması", tur:"yikilis", onem:5, dunya:2, kapsam:"dis", yer_id:"Bonga (Kaffa)",
  etiket:["askeri","toprak-kayip","hanedan","konu-askeri","konu-siyasi","konu-hanedan"],
  d:"Ras Wolde Giyorgis komutasındaki Habeş ordusu, beş asırlık Kaffa Krallığı'nın son kralı Gaki Şeroço'yu esir aldı ve ülke Etiyopya'ya katıldı. Güneybatı krallıklarının bağımsız varlığı böylece sona erdi; Menelik'in güney fetihleri tamamlandı.",
  kaynak:"DACB, 'Sherocho, Gaki' (dacb.org/stories/ethiopia/gaki-sherocho/, okundu 30.12.2026): \"Gaki Sherocho was captured and submitted, in October 1897\" · AY hassasiyeti; eski 09-10 dayanaksızdı · data/devletler.js `kaffa-kralligi` künyesi: \"Ras Wolde Giyorgis komutasındaki Habeş ordusu son kral Gaki Şeroço'yu esir aldı\" · TDV'de MÜSTAKİL MADDE YOK · dayanak: Richard Pankhurst, The Ethiopian Borderlands (Red Sea Press, 1997)" },

// ══════════════════════════════════════════════════════════════════
// VII. BUGANDA KRALLIĞI — 1300-1923
//    Büyük Göller · Zengibar ticareti · üç din yarışı · İngiliz himayesi
//    (komşu Bunyoro ve Toro krallıkları da bu bölümde anılır)
// ══════════════════════════════════════════════════════════════════

{ taraflar: ["buganda"], kimlik:"m-007879","toprak":true,  t:"1300-01-01", b:"Kintu hânedanının Buganda Krallığı'nı kurması", tur:"kurulus", onem:5, dunya:1, kapsam:"ic", yer_id:"Mengo (Buganda)",
  etiket:["kurulus","hanedan","konu-siyasi","konu-hanedan"],
  d:"Geleneğe göre Kintu hânedanı Buganda Krallığı'nı kurdu. Viktorya gölünün kuzeybatı kıyısındaki bu krallık, kabaka adlı hükümdarı ve klan temelli idarî düzeniyle Büyük Göller bölgesinin en örgütlü siyasî yapısı hâline gelecektir.",
  kaynak:"data/devletler.js `buganda` künyesi: \"Kintu hanedanı Buganda Krallığı'nı kurdu\" · TDV `uganda` maddesi krallığın kuruluş efsanesini anıyor, GÜN VERMİYOR", ic_not_kaynak:"künyenin yuvarlak yılı korundu, gün UYDURULMADI" },

{ kimlik:"m-014905","toprak":true,  taraflar:["buganda"], t:"1822-01-01", b:"Toro Krallığı'nın Bunyoro'dan ayrılması", tur:"kurulus", onem:3, dunya:1, kapsam:"ic", yer_id:"",
  etiket:["hanedan","idari","konu-siyasi","konu-idari","konu-hanedan"],
  d:"Omukama Kyebambe'nin oğlu Prens Kaboyo, 1822 yılında kendi sorumluluğundaki bölgede Toro Krallığı'nı kurarak Bunyoro'dan ayrıldı. Büyük Göller bölgesinin en büyük krallığı olan Bunyoro'nun parçalanması, Buganda'nın yükselişinin önünü açtı.", ic_not_d:"Toro atlasta yerleşim olarak KAYITLI DEĞİL.",
  kaynak:"TDV `uganda`: \"Omukama Kyebambe'nın oğlu Prens Kaboyo'nun 1822 yılında kendi sorumluluğundaki bölgede tesis ettiği Toro Krallığı\"", yer_kon:[0.662,30.275] },

{ kimlik:"m-015220","toprak":false,  taraflar:["buganda"], t:"1836-01-01", b:"Suna Kalema Kansinge dönemi — Zengibarlı Arap tüccarların Buganda'ya gelişi", tur:"ekonomi", onem:5, dunya:2, kapsam:"dis", yer_id:"Mengo (Buganda)",
  etiket:["ticaret","din","konu-ekonomi","konu-din"],
  d:"Suna Kalema Kansinge (1836-1854) Doğu Afrika sahilleriyle ilişkileri geliştirince Zengibar Sultanlığı'ndan Arap asıllı tüccarlar fildişi ve köle ticareti için Buganda topraklarına gelmeye başladılar. 1840'lardan itibaren başlayan bu ticaret ülkede refahı artırdı ve İslâmiyet'i Büyük Göller bölgesine taşıdı.",
  kaynak:"TDV `uganda`: \"Suna Kalema Kansinge (1836-1854) Doğu Afrika sahilleriyle ilişkileri geliştirince Zengibar Sultanlığı'ndan Arap asıllı tüccarlar fildişi ve köle ticareti için Buganda Krallığı topraklarına gelmeye başladılar\"" },

{ kimlik:"m-015561","toprak":false,  taraflar:["buganda"], t:"1854-01-01", b:"I. Mutasa'nın (Mutesa) tahta çıkışı ve Kur'an'dan sûreler ezberlemesi", tur:"hukumdar", onem:5, dunya:2, kapsam:"ic", yer_id:"Mengo (Buganda)",
  etiket:["hanedan","din","konu-hanedan","konu-din"],
  d:"Suna'nın ardından tahta geçen I. Mutasa (1854-1884), Zengibarlı tüccarların etkisiyle İslâmiyet'e ilgi duydu ve bazı sûreleri ezberlediği bildirilmektedir. 1854-1856 yıllarında Buganda topraklarına üç defa sefer yapan Ahmed b. İbrâhim, kabakaya İslâm'ı anlatan ilk müslüman tüccardır.",
  kaynak:"TDV `uganda`: \"Mutasa'ya (1854-1884) bıraktığı ve bazı sûreleri ezberlediği bildirilmektedir\" · \"1854-1856 yıllarında Buganda topraklarına üç defa sefer yapan Ahmed b. ...\"" },

{ kimlik:"m-015865","toprak":false,  taraflar:["buganda"], t:"1867-01-01", b:"I. Mutasa'nın müslümanlara karşı iyi davranmaya başlaması", tur:"din", onem:4, dunya:1, kapsam:"ic", yer_id:"Mengo (Buganda)",
  etiket:["din","konu-din"],
  d:"1867'de I. Mutasa müslümanlara karşı iyi davranmaya başladı; sarayda oruç tutulması ve namaz kılınması serbestleşti. Buganda, hıristiyan misyonerler gelmeden önce İslâm'a en yakın olduğu dönemi yaşadı.",
  kaynak:"TDV `uganda`: \"1867'de müslümanlara karşı iyi davranmaya başlayan I. ...\"" },

{ kimlik:"m-015926","toprak":false,  taraflar:["buganda"], t:"1869-01-01", b:"Kabarega'nın Bunyoro tahtına çıkışı ve krallığı toparlaması", tur:"hukumdar", onem:4, dunya:1, kapsam:"ic", yer_id:"",
  etiket:["hanedan","askeri","idari","konu-askeri","konu-idari","konu-hanedan"],
  d:"1869'da Kral Mukama Kamurasi'nin ölümünden sonra yerine geçen oğlu Kabarega, ekonomik bakımdan çökmüş olan Bunyoro Krallığı'nı idarî ve askerî düzenlemelerle kısa zamanda toparladı ve kaybedilen yerleri geri aldı; 1876'da 1822'de ayrılan Toro Krallığı'nı da tekrar kendi idaresine soktu. Bunyoro, İngiliz yayılmasına en uzun direnen Büyük Göller devleti olacaktır.",
  kaynak:"TDV `uganda`: \"1869'da Kral Mukama Kamurasi'nin ölümünden sonra yerine geçen oğlu Kabarega ... kaybedilen yerleri geri aldı\" · \"Kabarega 1822'de Bunyoro'dan ayrılan Toro Krallığı'nı 1876'da tekrar kendi idaresine soktu\"", yer_kon:[1.433,31.352] },

{ kimlik:"m-016008","toprak":false,  taraflar:["buganda"], t:"1872-01-03", b:"Hidiv İsmâil Paşa'nın Samuel Baker eliyle Buganda'ya asker göndermesi", tur:"savas", onem:5, dunya:2, kapsam:"dis", yer_id:"Mengo (Buganda)",
  etiket:["askeri","toprak","konu-askeri"],
  d:"Doğu Afrika'nın Büyük Göller bölgesini hâkimiyeti altına almayı planlayan Hidiv İsmâil Paşa'nın 1872'de İngiliz asıllı Sir Samuel Baker kumandasında gönderdiği askerler, Ankoli ve Lango'yu ele geçirdikten sonra Buganda topraklarına girdiler. Osmanlı-Mısır nüfuzu böylece Nil'in kaynaklarına kadar uzandı.",
  kaynak:"TDV `uganda`: \"Hidiv İsmâil Paşa'nın 1872'de İngiliz asıllı Sir Samuel Baker kumandasında gönderdiği askerler Ankoli ve Lango'yu ele geçirdikten sonra Buganda topraklarına girdiler\"" },

{ kimlik:"m-016052","toprak":false,  taraflar:["buganda"], t:"1874-06-20", b:"Gordon Paşa'nın elçisi Chaille-Long'un I. Mutasa'ya ulaşması", tur:"diplomasi", onem:3, dunya:1, kapsam:"dis", yer_id:"Mengo (Buganda)",
  etiket:["diplomasi","konu-diplomasi"],
  d:"1874'te Samuel Baker'in istifa edip İngiltere'ye dönmesi üzerine İsmâil Paşa'nın Hartum'a vali tayin ettiği Charles Gordon, kaymakam Chaille-Long'u hediyelerle I. Mutasa'ya gönderdi ve 20 Haziran 1874'te kabakayla görüştü. Mısır Hidivliği ile Buganda arasında diplomatik ilişki böyle kuruldu.",
  kaynak:"TDV `uganda`: \"1874'te Samuel Baker'in istifa edip İngiltere'ye dönmesi üzerine İsmâil Paşa'nın Hartum'a vali tayin ettiği Charles Gordon kaymakam Chaille-Long'u hediyelerle I. ...\" · \"20 Haziran 1874 tarihinde I. ...\"" },

{ kimlik:"m-016072","toprak":false,  taraflar:["buganda"], t:"1875-04-12", b:"Ernest de Bellefonds'un Hidiv adına Buganda'ya elçiliği", tur:"diplomasi", onem:3, dunya:1, kapsam:"dis", yer_id:"Mengo (Buganda)",
  etiket:["diplomasi","konu-diplomasi"],
  d:"Olumlu gelişmeler üzerine Hidiv İsmâil Paşa'nın ertesi yıl Buganda'ya yolladığı Ernest de Bellefonds 12 Nisan 1875'te I. Mutasa'ya ulaştı. Mısır'ın Büyük Göller siyaseti zirvesindeydi; aynı yıl gelen Stanley bu dengeyi bozacaktır.",
  kaynak:"TDV `uganda`: \"Hidiv İsmâil Paşa'nın ertesi yıl Buganda'ya yolladığı Ernest de Bellefonds 12 Nisan 1875'te I. ...\"" },

{ kimlik:"m-016077","toprak":false,  taraflar:["buganda"], t:"1875-10-01", b:"Stanley'in İslâm aleyhtarı propagandası ve yetmiş müslümanın diri diri yakılması", tur:"din", onem:5, dunya:2, kapsam:"ic", yer_id:"Mengo (Buganda)",
  etiket:["din","sosyal","konu-din","konu-sosyal"],
  d:"İngiliz seyyahı Henry Morton Stanley'in 1875'te saraya gelip İslâmiyet aleyhine propaganda yapmasından etkilenen I. Mutasa bir defa daha tavır değiştirdi ve 1875 Ekiminden 1876 Martına kadar yetmiş kadar müslümanı diri diri yaktırdı. Buganda'nın din siyasetindeki bu dönüş, ülkeyi İslâm'dan hıristiyanlığa çeviren kırılma noktasıdır.",
  kaynak:"TDV `uganda`: \"Henry Morton Stanley'in 1875'te sarayına gelip İslâmiyet aleyhine propaganda yapmasından etkilenerek bir defa daha tavır değiştirdi. 1875 yılı Ekiminden 1876 Martına kadar yetmiş kadar müslümanı diri diri yaktırdı\"" },

{ kimlik:"m-016108","toprak":false,  taraflar:["buganda"], t:"1877-01-02", b:"İngiliz Protestan misyonerlerinin Büyük Göller bölgesine gelişi", tur:"din", onem:5, dunya:2, kapsam:"dis", yer_id:"Mengo (Buganda)",
  etiket:["din","konu-din"],
  d:"1877'de İngiliz Protestanları Büyük Göller bölgesine gelip faaliyete başladılar; iki yıl sonra Fransız Katolikleri adına Beyaz Babalar (Pères Blancs) grubu onları izledi. Buganda sarayı böylece üç dinin — İslâm, Protestanlık, Katoliklik — yarıştığı bir alana dönüştü ve bu yarış on beş yıl sonra iç savaşa varacaktır.",
  kaynak:"TDV `uganda`: \"1877'de İngiliz Protestanları ve 1879'da Fransız Katolikleri adına Beyaz Babalar adlı misyoner grupları Büyük Göller bölgesine gelip faaliyete başladılar\"" },

{ kimlik:"m-016109","toprak":false,  taraflar:["buganda"], t:"1877-01-03", b:"Emin Paşa'nın Gordon Paşa adına Buganda ziyaretleri", tur:"diplomasi", onem:3, dunya:1, kapsam:"dis", yer_id:"Mengo (Buganda)",
  etiket:["diplomasi","askeri","konu-askeri","konu-diplomasi"],
  d:"Emin Paşa, Gordon Paşa'nın siyasî memuru sıfatıyla 1877 ve 1878'de Nur Efendi Muhammed kumandasındaki askerlerle birlikte I. Mutasa'yı ziyaret etti. Mısır Hidivliği 1880'de Bunyoro Krallığı'nı da kendi hâkimiyeti altında kabul etmekteydi; ancak 1880'lerin başında Hartum'da Mehdî hareketinin ortaya çıkmasıyla hidivlikle Uganda arasındaki ticaret kesildi.",
  kaynak:"TDV `uganda`: \"Emin Paşa, Gordon Paşa'nın siyasî memuru sıfatıyla 1877 ve 1878'de Nur Efendi Muhammed kumandasındaki askerlerle birlikte I. ...\" · \"1880'li yılların başında Hartum'da Mehdî hareketi ortaya çıkınca hidivlikle Uganda arasındaki ticaret kesildi\"" },

{ kimlik:"m-016289","toprak":true,  taraflar:["buganda"], t:"1884-01-02", b:"I. Mutasa'nın ölümü, Muvanga'nın kral ilân edilmesi ve himaye antlaşması", tur:"hukumdar", onem:5, dunya:2, kapsam:"dis", yer_id:"Mengo (Buganda)",
  etiket:["hanedan","antlasma","konu-diplomasi","konu-kisiler","konu-hanedan"],
  d:"Mutasa 1884'te ölünce misyonerler on sekiz yaşındaki oğlu Muvanga'yı (Mwanga) kral ilân ettiler ve bölgeyi sömürgeleştirmek için kendisine bir himaye antlaşması imzalattılar. Krallık artık kendi hükümdarını kendi seçmemektedir.",
  kaynak:"TDV `uganda`: \"Mutasa 1884'te ölünce misyonerler on sekiz yaşındaki oğlu Muvanga'yı (Mwanga) kral ilân ettiler ve bölgeyi sömürgeleştirmek için kendisine bir himaye antlaşması imzalattılar\"" },

{ kimlik:"m-016370","toprak":false,  taraflar:["buganda"], t:"1888-01-02", b:"Muvanga'nın tahttan indirilip sürgüne gönderilmesi", tur:"isyan", onem:4, dunya:1, kapsam:"ic", yer_id:"Mengo (Buganda)",
  etiket:["isyan","hanedan","din","konu-isyan","konu-darbe","konu-hanedan","konu-din","konu-demografi"],
  d:"1888'de tahttan indirilip sürgüne gönderilen Muvanga, iki yıl sonra hıristiyanların desteğiyle tekrar tahta oturdu. Bu darbe ve karşı darbe dizisi, sarayda müslüman, Protestan ve Katolik hizipleri arasındaki iktidar mücadelesinin doğrudan sonucudur.",
  kaynak:"TDV `uganda`: \"1888'de tahttan indirilip sürgüne gönderilen Muvanga iki yıl sonra hıristiyanların desteğiyle tekrar tahta oturdu\"" },

{ kimlik:"m-016413","toprak":true,  taraflar:["buganda"], t:"1890-07-01", b:"Almanya-İngiltere antlaşması ile Doğu Afrika'nın paylaşılması", tur:"antlasma", onem:5, dunya:4, kapsam:"dis", yer_id:"Zanzibar (Zengibar)",
  etiket:["antlasma","toprak-kayip","konu-askeri","konu-diplomasi"],
  d:"Almanya ile İngiltere, Afrika'nın doğu sahillerini aralarında paylaşma konusunu ilk defa 1890 yılında bir anlaşma ile gündeme getirdiler. Helgoland-Zengibar Antlaşması olarak bilinen bu düzenleme, Uganda'yı İngiliz, Tanganyika'yı Alman nüfuz bölgesine bıraktı ve Zengibar'ı İngiliz himayesine soktu.",
  kaynak:"İngiliz-Alman Antlaşması metni, «Berlin, July 1, 1890» — GHI, German History in Documents and Images (germanhistorydocs.org (30 Aralık 2026'da okundu)) · TDV `uganda`: \"Almanya ile İngiltere, Afrika'nın doğu sahillerini aralarında paylaşma konusunu ilk defa 1890 yılında bir anlaşma ile gündeme getirdiler\" · TDV `zengibar`: 1890: Helgoland-Zanzibar Antlaşması İngiliz himayesini kurar" },

{ kimlik:"m-016448","toprak":true,  taraflar:["buganda"], t:"1892-01-01", b:"Buganda'da Katolik-Protestan iç savaşı ve İngiliz sömürgeciliğinin başlaması", tur:"savas", onem:5, dunya:2, kapsam:"dis", yer_id:"Mengo (Buganda)",
  etiket:["din","askeri","isyan","konu-askeri","konu-isyan","konu-din"],
  d:"Muvanga Katolikleri, İngiliz sömürge şirketi adına burada bulunan Lugard ise Protestanları destekleyince 1892 Ocak ayında aralarında başlayan mücadeleyi silâh bakımından üstün olan Protestanlar kazandı. Uganda topraklarında 1892'de başlayan İngiliz sömürgeciliği 1962 yılına kadar sürecektir.",
  kaynak:"TDV `uganda`: \"1892 yılı Ocak ayında aralarında başlayan mücadeleyi silâh bakımından üstün olan Protestanlar kazandı\" · \"Uganda topraklarında 1892'de başlayan İngiliz sömürgeciliği 1962 yılına kadar devam etti\"" },

{ taraflar: ["buganda", "ingiltere"], kimlik:"m-016475","toprak":true,  t:"1894-06-18", b:"İngiltere ile himaye antlaşmasının imzalanması", tur:"antlasma", onem:5, dunya:3, kapsam:"dis", yer_id:"Mengo (Buganda)",
  etiket:["antlasma","toprak-kayip","konu-askeri","konu-diplomasi"],
  d:"Buganda Krallığı, İngiltere ile bir himaye antlaşması imzaladı ve Uganda Protektorası resmen kuruldu. Altı asırlık krallık, iç yapısını koruyarak fakat dış egemenliğini kaybederek İngiliz idaresine girdi.",
  kaynak:"data/devletler.js `buganda` künyesi: \"İngiltere ile himaye antlaşması imzalandı\" (t: 1894-06-18) · TDV `uganda` maddesi himaye idaresini anlatıyor, GÜN VERMİYOR — gün künyeden devralındı", ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [teyit]: çift teyit: devletler.js buganda künyesi (atlas içi, referans değil) + Hertslet 1896 (birincil neşir: \"18th June, 1894\"); TDV uganda gün vermez. Tek bağımsız kaynak Hertslet; ama resmî belge neşri olduğu için gün sağlam. Uyarı: ilan edilen \"Uganda Protectorate\" (Mwanga-Portal 29 Mayıs 1893 geçici anlaşmasının onayı); Buganda ile ikili anlaşma 1900'dedir. [gün tek kaynak]. [k2: E. Hertslet, The Map of Africa by Treaty, Londra: Foreign Office, 1896 baskısı (https://archive.org/details/mapofafricabytre01hert), Cilt I, Uganda bölümü: \"a British Protectorate proclaimed over Uganda, 18th June, 1894\"]" },

{ kimlik:"m-016595","toprak":true,  taraflar:["buganda"], t:"1900-01-01", b:"Buganda Antlaşması — toprakların resmen sömürgeleştirilmesi", tur:"antlasma", onem:5, dunya:2, kapsam:"dis", yer_id:"Mengo (Buganda)",
  etiket:["antlasma","idari","toprak-kayip","konu-askeri","konu-idari","konu-diplomasi"],
  d:"1900 yılında İngilizlerle yapılan antlaşmayla Buganda toprakları resmen sömürgeleştirildi. Antlaşma toprağı şeflere özel mülk olarak dağıttı (mailo) ve krallığın geleneksel toprak düzenini kalıcı olarak değiştirdi.",
  kaynak:"TDV `uganda`: \"1900 yılında İngilizler'le yapılan antlaşmayla Buganda toprakları resmen sömürgeleştirildi\"" },

{ kimlik:"m-016642","toprak":false,  taraflar:["buganda"], t:"1903-01-01", b:"Muvanga'nın Seyşeller'de sürgünde ölmesi ve II. Daudi Chwa'nın tahta çıkışı", tur:"hukumdar", onem:4, dunya:1, kapsam:"dis", yer_id:"Mengo (Buganda)",
  etiket:["hanedan","konu-hanedan","konu-demografi"],
  d:"Muvanga'nın 1903'te Seyşeller (Seychelles) adasında sürgündeyken ölmesi üzerine oğullarının en büyüğü II. Daudi Chwa tahta çıktı. Onun krallığı 1939'daki ölümüne kadar tamamen İngiliz sömürge idaresi altında geçti.",
  kaynak:"TDV `uganda`: \"Muvanga'nın 1903'te Seyşeller (Seychelles) adasında sürgünde iken ölmesi üzerine oğullarının en büyüğü II. ...\" · \"Daudi Chwa'nın krallığı 1939'da ölümüne kadar İngiliz sömürge idaresi altında geçti\"" },

{ kimlik:"m-016644","toprak":false,  taraflar:["buganda"], t:"1903-01-02", b:"Uganda'da pamuk tarımının başlaması", tur:"ekonomi", onem:4, dunya:2, kapsam:"ic", yer_id:"Mengo (Buganda)",
  etiket:["ticaret","ekonomi","konu-ekonomi","konu-sanayi"],
  d:"Kahve ve çaydan sonra ülkenin üçüncü ihraç ürünü olan pamuk, Uganda'da ilk defa 1903 yılında yetiştirilmeye başlandı ve demiryollarının gelişmesiyle Kenya üzerinden pazarlandı. Sömürge iktisadının Büyük Göller bölgesini dünya pazarına bağlaması bu ürünle oldu.",
  kaynak:"TDV `uganda`: \"Kahve ve çaydan sonra üçüncü ihraç ürünü pamuk ülkede ilk defa 1903 yılında yetiştirilmeye başlanmış ve demiryollarının gelişmesiyle Kenya üzerinden pazarlanmıştır\"" },

{ kimlik:"m-016892","toprak":false,  taraflar:["buganda"], t:"1913-01-03", b:"Nuhu Mbogo'nun 600 cami ve okul için arazi tahsisi talebi", tur:"din", onem:4, dunya:1, kapsam:"ic", yer_id:"Mengo (Buganda)",
  etiket:["din","kultur","sosyal","konu-din","konu-kultur","konu-egitim","konu-sosyal"],
  d:"Farklı etnik yapılara ve inançlara sahip müslümanların güvenini kazanan Nuhu Mbogo, 1913 yılında İngilizlere başvurarak başta Buganda'da, ayrıca Bulemezi, Kyadondo, Buddu, Kyagve ve Toro'da toplam 600 cami ve okul yapılması için arazi tahsis edilmesini istedi. 1875-76 katliamından sonra dağılan Uganda müslümanlarının kurumsal olarak yeniden örgütlenmesidir.",
  kaynak:"TDV `uganda`: \"Nuhu Mbogo 1913 yılında İngilizler'e başvurarak başta Buganda'da, ayrıca Bulemezi, Kyadondo, Buddu, Kyagve ve Toro'da toplam 600 cami ve okul yapılması için arazi tahsis edilmesini istedi\"" },

];
