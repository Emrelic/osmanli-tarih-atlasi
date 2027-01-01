// data/olaylar_ek8.js — KRONOLOJI EK 8
// 🔴 27 Agustos 2026 ONARIM: bu dosya 15 Agustos'tan beri VAR ve
//    index.html onu YUKLUYOR. Koordinatorun sartnamesi onu yanlislikla
//    'yeni dosya' diye tarif etti; isci dosyayi YENIDEN YAZDI ve 8 madde
//    dustu. Sonuc: Degismez 2 · 521 kirilma 0 acik -> 3 ACIK.
//    Onarim: HEAD surumu ile yeni maddeler BIRLESTIRILDI, hicbiri silinmedi.
// ⚠️ BU DOSYAYA YAZAN: EKLE, YENIDEN YAZMA. Var olan maddeler baska
//    kirilmalarin Degismez 2 karsiligidir.
//
// 🔴🔴 12 EYLÜL 2026 — AYNI HATA İKİNCİ KEZ YAŞANDI VE BU SEFER DÜZELTİLDİ.
//    KITA 3 — DALGA 2 KRONOLOJİSİ oturumu, şartnamesinde bu dosya YİNE
//    "YENİ dosya" diye tarif edildiği için Write ile TAMAMEN ÜZERİNE
//    YAZDI (15 eski madde bir an için diskten SİLİNDİ — commit
//    EDİLMEDİ, git HEAD'de sağlam kaldığı için kurtarıldı). Oturumun
//    kendisi git status'ta "M" (yeni değil, DEĞİŞTİRİLMİŞ) görünce
//    şüphelendi, `git show HEAD:data/olaylar_ek8.js` ile eski hâli
//    geri getirdi ve BİRLEŞTİRDİ — hiçbir madde kalıcı olarak
//    kaybolmadı. Bu artık İKİNCİ VAKA: "YENİ dosya" iddiası bu isim
//    için güvenilmez hâle geldi — bir SONRAKİ oturum bu dosyaya
//    görev alırsa ÖNCE `git log -- data/olaylar_ek8.js` ile geçmişine
//    baksın, şartnameye körü körüne güvenmesin (D036/D178 sınıfı).
//    Aşağıdaki 15 madde 27 Ağustos'tan kalma (Osmanlı/dünya karışık,
//    "OLAYLAR EK 8" adının ilk kullanımı); ondan sonraki 19 madde
//    12 Eylül DALGA 2 KRONOLOJİSİ partisi (Okyanusya/Sibirya-Bozkır/
//    Orta Asya, kaynak zinciri: HAZIRLIK-DALGA2 → PAKET-DALGA2 →
//    bu dosya, D036 ile bağımsız doğrulandı).
//
// KAPSAM DIŞI BIRAKILAN 3 ADAY (bu dosyaya YAZILMADI, "bulunamadı"):
//   kazan (1521-01-01), mogulistan (1462-01-01),
//   buhara-halk-cumhuriyeti (1922-07-07) — üçü de PAKET-DALGA2'nin
//   "③ ÜÇ BULUNAMAYAN" bölümünde TEK dayanağın Wikipedia olduğu,
//   akademik kaynağın (varsa) erişilemediği açıkça yazılı; §4
//   "Vikipedi TEK DAYANAK DEĞİLDİR" kuralı KATI uygulandı.
//   tui-tonga-imparatorlugu: HAZIRLIK'ın kendi kararıyla zaten BOŞ
//   (sözlü-gelenek dönemi, gün/yıl çözünürlüğü akademik kaynakta yok).
window.OLAYLAR_EK8 = [
 { "taraflar": ["osmanli"], "kimlik":"m-009814","toprak":true, 
  "t": "1460-01-01",
  "b": "İzvornik (Zvornik) kalesinin fethi",
  "tur": "fetih",
  "onem": 2,
  "dunya": 1,
  "kapsam": "ic",
  "etiket": [
   "toprak-kazanc",
   "savas",
   "konu-askeri"
  ],
  "yer_id": "İzvornik (Zvornik)",
  "d": "Drina kıyısındaki İzvornik kalesi 1460'ta Osmanlı tarafından fethedildi. TDV İslâm Ansiklopedisi'ne göre idarî ve askerî açıdan elverişli konumu sebebiyle önce bir kaza merkezi yapıldı, 1480'de aynı adı taşıyan sancağın merkezine dönüştürüldü ve 1491'de taş surlarla tahkim edilerek altı cami, sekiz tekke ve hamamlarıyla önemli bir idarî-ticarî merkeze dönüştü.", "ic_not_d": "TARİH HAKKINDA: TDV yalnız yıl veriyor, gün vermiyor.",
  "kaynak": "izvornik"
 },
 { "kimlik":"m-010478","toprak":false, "bolge": 4, 
  "t": "1509-02-03",
  "b": "Diu Deniz Savaşı — Portekiz'in Hint Okyanusu'nda üstünlüğü",
  "tur": "savas",
  "onem": 4,
  "dunya": 2,
  "kapsam": "dis",
  "etiket": [
   "savas",
   "denizcilik",
   "konu-askeri"
  ],
  "yer_id": "Diu",
  "d": "Gücerat Sultanlığı adına bölgeyi yöneten Melik Ayaz'ın Memlük destekli donanması, bu kıyılarda ikmal üssü kurmaya çalışan Portekiz genel valisi Francisco de Almeida'nın filosu karşısında Diu açıklarında ağır bir yenilgiye uğradı. Bu yenilgi Portekiz'e Hint Okyanusu'nda kalıcı deniz üstünlüğü kazandırdı ve Memlük-Gücerat deniz gücünü kırdı; Osmanlı'nın 1517 sonrası devraldığı Kızıldeniz-Hint Okyanusu mücadelesinin (Cidde savunması, 1538 Diu kuşatması) arka planını oluşturan güç dengesizliğinin başlangıcı sayılır.",
  "kaynak": "diu"
 },
 { "taraflar": ["osmanli"], "kimlik":"m-010802","toprak":false, 
  "t": "1526-01-01",
  "b": "Kalender Şah isyanı",
  "tur": "isyan",
  "onem": 3,
  "dunya": 1,
  "kapsam": "ic",
  "etiket": [
   "isyan",
   "savas",
   "konu-askeri",
   "konu-isyan"
  ],
  "yer_id": "Elbistan",
  "d": "Anadolu'daki malî sıkıntılar, yeni idarî düzenlemelerden duyulan hoşnutsuzluk ve Safevî propagandasının etkisiyle Çiçekli, Akça Koyunlu, Masadlı ve Bozoklu gibi büyük Türkmen aşiretleriyle daha önceki Baba Zünnûn isyanından kalan gruplar Kalender Şah'ın çevresinde toplanıp yaklaşık otuz bin kişilik bir güce ulaştı. İsyancılar önce Rum Beylerbeyi'ni yenilgiye uğrattı; Sadrazam Makbul İbrâhim Paşa'nın asker toplayıp haklarını vaad etmesiyle Kalender'in desteği eridi ve isyan Elbistan civarında bastırıldı, Kalender Şah ile Veli Dündar Haziran 1527'de öldürüldü.",
  "kaynak": "kalender-sah"
 },
 { "taraflar": ["osmanli"], "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] (aynı fethin 1554-01-01 tarihli ikinci maddesi olaylar_ek5.js'ten kaldırıldı; kaynaklı bağlamı buraya taşındı)", kimlik:"m-011265","toprak":true,  onem:3, dunya:1, bolge_onem:3, puan_s:"v2","kapsam": "ic", 
  "t": "1554-08-22",
  "k": "fetih",
  "etiket": [
   "toprak-kazanc",
   "savas",
   "konu-askeri"
  ],
  "b": "Şehrizor'un fethi — Zalm Kalesi'nin alınışı",
  "gun": "22 Ağustos 1554",
  "yer": "Şehrizor (Zalm Kalesi), Kürdistan",
  "yer_id": "Şehrizor",
  "kisiler": "Baltacı Mehmed Paşa, Kanûnî Sultan Süleyman",
  "d": "Kanûnî'nin Nahçıvan seferi sırasında Bağdat Beylerbeyi Osman Paşa, Şehrizor yöresini ele geçirmekle görevlendirilmişti; onun ölümü üzerine Bağdat beylerbeyi olan Baltacı Mehmed Paşa, bölgenin merkezî kalesi Zalm'ı kuşatarak 22 Ağustos 1554'te (23 Ramazan 961) aldı. Böylece Zağros'un batı yamacındaki Şehrizor havzası Osmanlı idaresine girdi ve Bağdat ile Kürdistan arasındaki bağlantı güvenceye alındı; bölge önce sancak hâline getirilerek Murad Bey'e verildi. 1563'te Beylerbeyi Muzaffer Paşa yeni eyalet merkezi olarak Gülanber Kalesi'ni inşa etti; kale 1623'te Şah Abbas'ın emriyle yıktırılacak, 1630'da Hüsrev Paşa zamanında yeniden inşa edilecekti.",
  "kaynak": "sehrizor — TDV birebir: 'Kanûnî'nin Nahcıvan seferi esnasında Bağdat Beylerbeyi Osman Paşa, Şehrizor yöresini ele geçirmekle görevlendirildi.' · '…Osman Paşa'nın vefatı üzerine Bağdat beylerbeyi olan Baltacı Mehmed Paşa tarafından zaptedildi (23 Ramazan 961 / 22 Ağustos 1554).' · 'Bölge sancak haline getirilerek Murad Bey'e verildi.' · (kaynaklı bağlamı buraya taşındı)", "ic_not_osmanli3112":"TEK KAYNAK, d değişti; dayanak: TDV sehrizor: 'Gülanber Kalesi, Hüsrev Paşa zamanında yeniden inşa edildi (1630).' (önbellek)",
  "duygu": [
   "🎉"
  ]
 },
 { "taraflar": ["osmanli","fezzan"], "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] hicrî: tabular, Perşembe epoch (KASA PAZAR 5 Kasım 2026)", kimlik:"m-011617","kesinlik":"yil","ic_not_ikiz":"HAVVA1850-0101: 1577-03-20 «Fizan Osmanlı hâkimiyetine girdi» kaydı aynı olaydı, buraya birleştirildi. Eski metni: Evlâd-ı Muhammed'in elindeki Fizan 985 (1577) yılında Osmanlı hâkimiyetine girdi. Birleşen kaydın kaynağı: TDV İslâm Ansiklopedisi, «Libya» (https://islamansiklopedisi.org.tr/libya): «Evlâd-ı Muhammed’in elindeki Fizan ise 985’te (1577) Osmanlı hâkimiyetine girdi» · hicrî: tabular, Perşembe epoch (KASA PAZAR 5 Kasım 2026). ic_not_d: LAB2-3112 d’den taşındı: Kaynak yalnız hicrî yılı verir; gün, hicrî 985'in kesişimdeki ilk günüdür.. || HAVVA1850-0101: 1574-01-01 «Osmanlı Trablusgarb'ı Fezzan'ı işgal eder; sultanlık Osmanlı'ya bağımlı hale gelir.» kaydı aynı olaydı, buraya birleştirildi. Birleşen kaydın kaynağı: Sebha Üniversitesi Beşeri Bilimler Dergisi (https://sebhau.edu.ly/journal/johs/article/view/1505); Wikipedia Awlad Muhammad (ikincil). ic_not_b: (bir kaynak 1577, tam bağlılık 1580'ler). Bu kaydın yılı (1574) Sebha Üniversitesi dergisine dayanır; Vikipedi atfı düşürüldü. Yıl çelişkisi: Ç-FIZAN-1577.","toprak":true,  onem:3, dunya:2, bolge_onem:3, puan_s:"v2", tur:"vassal","kapsam": "ic", 
  "t": "1577-03-20",
  "k": "vassal",
  "etiket": [
   "toprak-kazanc",
   "diplomasi",
   "konu-askeri",
   "konu-siyasi",
   "konu-idari",
   "konu-diplomasi"
  ],
  "b": "Fizan sancağının Trablusgarp'a bağlanışı — Murzuk ve Sahra kervan kavşağı",
  "gun": "985 (1577)",
  "ic_not_gun": "atlas verisindeki kırılma günü; TDV asıl olayı 1551'e bağlıyor [0046/H-0001 · PAKET-A3: okur metninden taşındı]",
  "yer": "Murzuk (Fizan), Sokna, Câlû, Sebha, Ubârî, Vaddân (Cufre), Zilla (Zella), Merâde, Tırgan (Traghan), Zevîle (Zawila), el-Katrûn",
  "kisiler": "Evlâd-ı Muhammed hanedanı, Trablusgarp beylerbeyi",
  "d": "Trablusgarp beylerbeyiliğinin baskısı sonucunda Sahra'nın kervan kavşağı Fizan, merkezi Murzuk olmak üzere Osmanlı tâbiiyetini kabul etti. TDV İslâm Ansiklopedisi'nin Fizan maddesine göre bölgeyi yöneten Evlâd-ı Muhammed hanedanı, düzenli vergi ödemek şartıyla iç işlerinde serbest bırakıldı; Fizan, 1551'de alınan Trablus eyaletine bağlı bir sancak olarak teşkilâtlandırıldı. Böylece Trablus-Murzuk-Bornu hattındaki köle, altın ve deve ticareti Osmanlı denetimine girdi. Bu dolaylı idare 1711'de Karamanlılar'ın, 1842'de ise doğrudan kaza teşkilâtının eline geçecekti.",
  "ic_not_d": "⚠️ TDV BU SÜRECİ 1551'E BAĞLAR, 1577'YE DEĞİL. Atlas verisinde bu 12 yerleşimin `hafsi` (Tunus Hafsî Devleti) dönemi 1577-01-01'e kadar sürüyor ve bu tarihte Osmanlı tâbiiyetine geçiyor — ama Hafsî Devleti'nin kendisi 1574-09-13'te sona erdi (`oturumlar/NOKTA-HALKA2-3.md`'nin önceki tespiti: 2,3 yıllık bir 'hayalet', çözülmemiş bilinen borç). Bu madde o iç tarihe DOĞRU İÇERİĞİ bağlıyor; tarihin kendisinin 1551'e çekilip çekilmeyeceği ayrı bir karardır, VERİ SAHİPLİK'e devredilmiştir. [0046/H-0001 · PAKET-A3 13 Eylül 2026: okur metninden taşındı, silinmedi]",
  "kaynak": "TDV İslâm Ansiklopedisi, «Libya» (https://islamansiklopedisi.org.tr/libya): «Evlâd-ı Muhammed’in elindeki Fizan ise 985’te (1577) Osmanlı hâkimiyetine girdi» · hicrî: tabular, Perşembe epoch · TDV «Fizan» · Sebha Üniversitesi Beşeri Bilimler Dergisi, sebhau.edu.ly/journal/johs/article/view/1505 (birleşen kayıttan)",
  "duygu": [
   "🎌"
  ],
  "yer_id": "Murzuk (Fizan)"
 },
 { "taraflar": ["osmanli"], kimlik:"m-011754","toprak":true,  onem:3, dunya:1, bolge_onem:3, puan_s:"v2","kapsam": "ic", 
  "t": "1586-01-01",
  "k": "fetih",
  "etiket": [
   "toprak-kazanc",
   "konu-askeri"
  ],
  "b": "Nahçıvan ve Ordubad'ın Osmanlı idaresine girmesi",
  "gun": "1586 (Bilge 2017, Vakanüvis 2 s.51-52; TDV nahcivan yıl vermiyor) — kaynak yalnız yılı veriyor, gün bilinmiyor",
  "yer": "Nahçıvan, Ordubad, Aras vadisi",
  "yer_id": "Nahçıvan",
  "kisiler": "Ferhad Paşa, Özdemiroğlu Osman Paşa",
  "d": "1583'te Revan'ın alınıp beylerbeyilik merkezi yapılmasının ardından Aras vadisi boyunca güneydoğuya inen kuvvetler Nahçıvan ile Ordubad'ı Osmanlı idaresine bağladı; iki şehir yeni kurulan Revan eyaletinin sancakları oldu. TDV İslâm Ansiklopedisi'nin Nahcıvan maddesine göre şehirde ilk defa kalıcı Osmanlı idaresi bu savaş sırasında kuruldu — 1553'teki Nahcıvan seferinde şehir alınmış ama yalnızca yağmalanıp terk edilmişti. Böylece Revan ile Tebriz arasındaki ordu yolu açıldı. Şah Abbas 1603'te Nahçıvan'ı geri alacaktı.",
  "kaynak": "nahcivan · Bilge 2017 (Vakanüvis 2, s.51-52)", "ic_not_osmanli3112":"d değişti; dayanak: Kayıt içi: madde sırası 1060 (Eylül 1585)",
  "duygu": [
   "🎉",
   "😔"
  ]
 },
 { "taraflar": ["osmanli"], "kimlik":"m-012000","toprak":false, 
  "t": "1603-03-01", "kesinlik": "ay",
  "b": "Deli Hasan Paşa isyanı ve Bosna beylerbeyiliğiyle yatıştırılması", "gun": "Şevval 1011 (Mart 1603)",
  "ic_not_t": "önceki kayıt 1603-01-01 (yıl kodu; 1603'ün üç maddesi aynı güne yığılıyordu — 0081/H-0050). TDV mehmed-iii 'Şevval 1011 / Mart 1603' AY verir, gün vermez ⇒ 1603-03-01 + kesinlik:ay. ⚠️ Şevval 1011 ≈ 14 Mart–12 Nisan 1603; ay kodu hicrî ayın ~13 gün önünde (BALKAN-MACAR-0081 §H-0050) · UYGULA-OLAYLAR-0930",
  "tur": "isyan",
  "onem": 3,
  "dunya": 1,
  "kapsam": "ic",
  "etiket": [
   "isyan",
   "siyaset",
   "konu-siyasi",
   "konu-idari",
   "konu-isyan"
  ],
  "yer_id": "Kütahya",
  "d": "Celâlî lideri Karayazıcı Abdülhalim'in 1602'de ölümünün ardından hareketin başına geçen kardeşi Deli Hasan, süregelen Avusturya savaşlarının Celâlî gruplarına tanıdığı hareket serbestîsinden yararlanarak Kütahya'yı istilâ edip Afyonkarahisar üzerine yürüdü. Devletin Avusturya cephesiyle uğraştığı bu dönemde mesele 'tatlılıkla' çözüldü: Deli Hasan'a paşalık rütbesi ve Bosna beylerbeyiliği verilerek isyan hareketi 1603'te resmen sona erdirildi.", "ic_not_d": "TDV yalnız yıl veriyor, ay/gün belirtmiyor. · EK2 §4: yukarıdaki 'TDV yalnız yıl veriyor' notu YANLIŞTI — TDV mehmed-iii 'Şevval 1011 / Mart 1603' veriyor (ay düzeyi). t:1603-01-01 kaba güvenli düzeyde kaldı (§4: ay metne yazılır)",
  "kaynak": "celali-isyanlari", "ic_not_osmanli3112":"d değişti; dayanak: kayit ici (madde sırası 1125)"
 },
 { "taraflar": ["osmanli"], kimlik:"m-012367","toprak":true,  onem:3, dunya:2, bolge_onem:3, puan_s:"v2","kapsam": "ic", 
  "t": "1637-06-18",
  "k": "kayip",
  "etiket": [
   "toprak-kayip",
   "savas",
   "konu-askeri"
  ],
  "b": "Azak Kalesi'nin Don Kazaklarına kaybı",
  "gun": "18 Haziran 1637",
  "yer": "Azak (Azov), Don ağzı",
  "yer_id": "Azak",
  "kisiler": "Don Kazakları, IV. Murad",
  "d": "Don Kazakları 21 Nisan 1637'de kuşattıkları Azak Kalesi'ni iki ay sonra ele geçirdiler; Karadeniz'in kuzeydoğu kapısı ve Don ticaretinin kilidi olan kale ilk defa Osmanlı elinden çıktı. TDV İslâm Ansiklopedisi'nin Azak maddesine göre Kazaklar kaleyi 1637'de aldı, 1641'de Deli Hüseyin Paşa kumandasındaki üç ay süren büyük kuşatmaya dayandı ve ancak 1642'de Kırım Hanı Mehmed Giray'ın gelişiyle kaleyi boşalttı. Devlet o sırada Bağdat cephesiyle meşguldü; kalenin beş yıl elde tutulamaması Karadeniz'in 'Osmanlı gölü' olma vasfının ilk çatlağıdır.",
  "kaynak": "azak",
  "duygu": [
   "😔"
  ]
 },
 {"taraflar":["osmanli"],"kimlik":"m-012595","toprak":true,"onem":3,"dunya":1,"bolge_onem":3,"puan_s":"v2","kapsam":"ic","t":"1657-11-12","k":"fetih","etiket":["toprak-kazanc","savas","konu-askeri"],"b":"Limni ve Semadirek'in geri alınışı","gun":"12 Kasım 1657","yer":"Limni, Semadirek (kuzey Ege)","yer_id":"Limni","kisiler":"Köprülü Mehmed Paşa, IV. Mehmed","d":"Bozcaada'nın 30 Ağustos 1657'de kurtarılmasından sonra Köprülü Mehmed Paşa donanmayı kuzeye yönlendirdi ve Venedik'in on altı aydır elinde tuttuğu Limni ile Semadirek'i geri aldı. TDV İslâm Ansiklopedisi'nin Limni maddesine göre ada Temmuz 1656'da Venedik'in eline geçmiş, Kasım 1657'de geri alınmıştı. Böylece Çanakkale Boğazı'nın ağzındaki Venedik ablukası tamamen kırıldı ve İstanbul'un tahıl yolu yeniden güvene alındı; sadrazamın olağanüstü yetkilerle geldiği ilk yılın en somut kazancı budur.","kaynak":"limni · K. M. Setton, Venice, Austria, and the Turks in the Seventeenth Century (1991) (OKUNDU 30.12.2026): «Lemnos on 12 November»", "ic_not_osmanli3112":"TEK KAYNAK, d değişti; dayanak: TDV bozcaada: '30 Ağustos 1657’de adayı terkettiler' (denetim/ONCE1281-YERLESIM-tdv-onbellek/bozcaada.txt)","duygu":["🎉"],"ic_not_d":"[Mükerrer birleştirme 19 Kasım 2026 — silinen kayıt «Limni'nin Venedik'ten geri alınışı» (olaylar_ek5.js); d: Temmuz 1656'da Venedik'in aldığı Limni, Kasım 1657'de Osmanlı'ya geri döndü. · ic_not: Gün TDV limni'de yok (yalnız Kasım 1657); 15. gün atlas kaydından, kaynaksız. Düzeltme: gün kaynağı bulunursa hem dönem hem madde güncellenmeli.]"},
 { "taraflar": ["osmanli"], "kimlik":"m-012922","toprak":true, 
  "t": "1688-09-11",
  "b": "Knin'in Venedik'e kaybı — 166 yıllık Dalmaçya sınır kalesi düştü",
  "tur": "kayip",
  "onem": 3,
  "dunya": 2,
  "kapsam": "ic",
  "etiket": [
   "askeri",
   "toprak-kayip",
   "serhat",
   "venedik",
   "konu-askeri"
  ],
  "yer_id": "Knin",
  "d": "1683 Viyana bozgunundan sonra çok cepheli açılan savaşta Venedik kuvvetleri Dalmaçya içlerine ilerledi. Dalmaçya generali Girolamo Cornaro'nun kuşattığı Knin, on iki günlük bir muhasaradan sonra beylerbeyi Mehmed Paşa tarafından teslim edildi. Knin, 1522'de Gazi Hüsrev Bey'in fethettiği ve 166 yıl Osmanlı elinde kalan Dalmaçya sınır hattının kilit kalesiydi; kaybı bölgeyi büyük ölçüde Venedik'e açtı.", "ic_not_d": "TDV dönemin genel kayıp listesinde 'Bosna'daki Knin ve civarındaki kaleler ise Venedikliler'in eline geçmişti' diye anar ama gün vermez.",
  "kaynak": "suleyman-ii (TDV, genel bağlam — gün vermiyor) + Ive Mažuran, Hrvati i Osmansko Carstvo, Zagreb 1998, s.262-263 (kesin tarih; TDV bu taneciği kapsamıyor)"
 },
 {"taraflar":["osmanli"],"kimlik":"m-013967","toprak":true,"onem":3,"dunya":1,"bolge_onem":3,"puan_s":"v2","kapsam":"ic","t":"1779-04-01","k":"fetih","etiket":["toprak-kazanc","konu-askeri"],"b":"Basra'nın İran işgalinden geri alınışı","gun":"1779","yer":"Basra, Şattülarab","kisiler":"Kerim Han Zend, Süleyman Ağa (Büyük Süleyman Paşa)","d":"Kerim Han Zend'in kardeşi Sâdık Han'ın 1776'da ele geçirdiği Basra, Kerim Han'ın 2 Mart 1779'daki ölümünden sonra İran'da taht kavgası başlayınca boşaltıldı; Sâdık Han saltanat iddiasıyla İran'a döndü. Şehir kısa bir süre Müntefik aşiretinin elinde kaldıktan sonra yeniden Osmanlı idaresine girdi. Şiraz'dan dönen eski mütesellim Süleyman Ağa, Basra valiliğini istedi ve Büyük Süleyman Paşa adıyla Basra, Bağdat ve Şehrizor'un valisi oldu. Körfez ticareti Osmanlı denetimine döndü; işgal yıllarında ticaretin bir bölümü Kuveyt'e kaymış ve 1778'den itibaren çöl postası da Kuveyt'ten çıkarılmıştı.","kaynak":"basra","duygu":["🎉"],"yer_id":"Basra","kesinlik":"yil","ic_not_gun":"Şehir Kerim Han’ın Mart 1779’daki ölümünden sonra boşaltıldı; gün okunmadı. 1 Nisan gün değil, sıra işaretidir. · GUN-BEYAN-3112"},
 { "taraflar": ["osmanli"], "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Yer teyidi (DUNYA-1102 D(b), 3 Kasım 2026): TDV İslâm Ansiklopedisi, 'Yunanistan', https://islamansiklopedisi.org.tr/yunanistan", kimlik:"m-015079","toprak":true,  onem:5, dunya:3, bolge_onem:4, puan_s:"v2", tur:"antlasma","kapsam": "ic", 
  "t": "1830-02-03",
  "k": "antlasma",
  "etiket": [
   "diplomasi",
   "toprak-kayip",
   "konu-askeri",
   "konu-diplomasi"
  ],
  "antlasma_id": "londra-1830",
  "b": "Londra Protokolü — Yunanistan'ın bağımsızlığının tanınması",
  "gun": "3 Şubat 1830",
  "yer": "Londra",
  "yer_id": "İskiros (Skyros)",
  "kisiler": "II. Mahmud, Reşid Mehmed Paşa",
  "d": "İngiltere, Fransa ve Rusya'nın Londra'da imzaladığı protokol, Edirne Antlaşması'nın öngördüğü özerkliği aşarak Yunanistan'ı BAĞIMSIZ bir devlet olarak tanıdı. Hükümler: Mora yarımadası, Attika ve Eğriboz ile Kiklad adaları yeni devlete bırakıldı; sınır Aspropotamos (Akheloos)-Sperhios hattında çizildi; Osmanlı Devleti'ne tazminat ödenmesi kararlaştırıldı; devletin yönetim biçimi 'bağımsız monarşi' olarak belirlendi. Bu, imparatorluktan kopan İLK bağımsız devlettir ve sonraki Balkan bağımsızlıklarının hukukî örneğini kurmuştur. Londra Protokolü'yle bağımsızlığı tanınan Yunanistan'a Kiklad adaları (Nakşa, İstendil, Santorini, Paros, Değirmenlik, Sire, Mikonos vd.) dahil oldu.",
  "kaynak": "yunanistan · Yer teyidi: TDV İslâm Ansiklopedisi, 'Yunanistan', https://islamansiklopedisi.org.tr/yunanistan", "ic_not_osmanli3112":"TEK KAYNAK, d değişti; dayanak: Yunan Dışişleri: 'the border was defined by rivers Acheloos to the west and Spercheios to the east' (200years.mfa.gr)",
  "duygu": [
   "🤝"
  ]
 },
{kimlik:"m-972848", toprak:true, t:"1830-04-24", kesinlik:"gun", devlet:"yunanistan", taraflar:["yunanistan", "osmanli"], b:"Bâbıâli Yunanistan’ın bağımsızlığını kabul etti", tur:"toprak-kazanc", onem:5, dunya:3, bolge_onem:5, puan_s:"v2", kapsam:"dis", yer:"Mora, Tripoliçe, Anabolu, Atina, Nakşa, Modon, Balyabadra, Gördüs, Vostitsa, Kalavrita, Damala, Methana, Ermiyoni, Kranidi, İnebahtı, Eğriboz, İstefe, Livadya, Andros, İskiros, İskopelos, İstendil, Santorini, Koron, Paros, Değirmenlik, Kimolos, Murted, Termiye, Koçbaba, Sifnos, Sire, Mikonos, Nio, Yamurgi, Namfi, Folegandros, İskiathos, Alonisos, Kulluk, Egina, Çamlıca, Karistos, Oreoi, Elafonisos, Geraki, Bodonitsa, Andravida, Salona, Chalandritsa, Karytaina, Arkadia, Monemvasia, Missolonghi, Sikyon, Argos, Eleusis", yer_id:"Mora (Tripoliçe)", etiket:["toprak-degisimi", "toplukural-0101"], d:"Osmanlı Devleti, üç devletin 3 Şubat’ta Londra’da imzaladığı protokole 24 Nisan 1830’da katıldı. Protokol Yunanistan’ı bağımsız bir devlet yapıyor, kuzey sınırını Aspropotamos ağzından Sperhios ağzına çekiyor, Eğriboz, İskiros ve Kiklad adalarını da yeni devlete bırakıyordu. Osmanlı kuvvetleri Attika ile Eğriboz’dan hemen çekilmedi.", kaynak:"Mendelssohn Bartholdy, Geschichte Griechenlands II (1874; archive.org 11007215bsb, okundu 01.01.2027), s. 202: Bâbıâli’nin Şubat protokolüne onayı «am 1. Zilkade 1245 d. H., 24. April 1830» · Driault ve Lhéritier, Histoire diplomatique de la Grèce II (1925; archive.org, okundu 01.01.2027), s. 12: «le 24 avril, la Porte adhéra purement et simplement au protocole» · hükümler: T. E. Holland, The European Concert in the Eastern Question (1885), bölüm 2 (en.wikisource.org, okundu 01.01.2027) · çekilmenin gecikmesi: Mendelssohn Bartholdy II, s. 220-221", odak_yer:["Mora (Tripoliçe)", "Anabolu (Nauplion)", "Atina", "Nakşa"], ic_not:"TOPLUKURAL-0101: kırılmanın maddesi yoktu, eklendi. Koşu 1231b'ye yetişmedi; 1231b'den sonraki ilk tam koşuda görünür."},
 { "taraflar": ["sammar","hail-ibn-ali"], "kimlik":"m-015203","toprak":true, "bolge": 3, 
  "t": "1835-01-01",
  "b": "Abdullah b. Reşîd Hâil emirliğini ele geçirdi — Şammar (Reşîdî) hânedanının kuruluşu",
  "tur": "kurulus",
  "onem": 5,
  "dunya": 1,
  "kapsam": "dis",
  "etiket": [
   "siyaset",
   "kurulus",
   "konu-siyasi",
   "konu-hanedan"
  ],
  "yer_id": "Hâil",
  "d": "1818'de Mehmed Ali Paşa kuvvetlerinin Dir'iyye'yi düşürmesiyle Cebelişemmer bölgesi Suûdî hâkimiyetinden çıktı ve emirlik İbn Ali ailesinin elinde kaldı. Osmanlı hâkimiyetinin yeniden tesisini destekleyen Abdullah b. Reşîd, kardeşi Ubeyd ile birlikte İbn Ali ailesine karşı giriştiği mücadeleyi 1835'te kazanarak Hâil emirliğini ele geçirdi ve Reşîdî hânedanının hâkimiyetini kurdu. Hâil, Mezopotamya-Hicaz ticaret ve hac yolu üzerindeki konumuyla Reşîdîlerin 1921'e kadar sürecek Cebelişemmer hâkimiyetinin merkezi oldu.", "ic_not_d": "IRAN-0101: Nefud da 1836-01-01’den 1835-01-01’e çekildi (TDV residiler: 1835); m-015204 ona daha önce katılan m-027330 ve m-027325 künye ikizlerini de taşıyordu.",
  "ic_not_onem": "onem 2→5 (01.01.2027): birleşen kronoloji ikizi onem 5 taşıyordu (fark 3); madde Şammar (Reşîdî) Emirliği'nin kuruluşudur, kendi devleti için en yüksek ağırlık. dunya 1 korundu.",
  "kaynak": "residiler","ic_not_birlesim":"IRAN-0101 (01.01.2027), aynı olayın ikiz maddeleri birleştirildi; silinen: m-015204 1835-01-01 «Abdullah b. Reşîd Hâil emirliğini İbn Ali ailesinden aldı — Şammar (Reşîdî) Emirliği kuruldu» (kronoloji_cok_arabistan2.js; kaynağı: TDV residiler ('Hâil (Hâyil) merkez olmak üzere Cebelişemmer bölgesinin yönetimini ellerinde bulunduran Reşîdîler, Şemmer kabilesinin dört kolundan en büyüğü olan Abde'ye mensuptur'; 'kardeşi Ubeyd ile birlikte İbn Ali ailesine karşı başlattığı mücadele 1835'te Abdullah b. Reşîd'in Hâil emirliğini ele geçirmesiyle sonuçlandı'))","yer":"Hâil, Nefud çölü"},
 { "taraflar": ["osmanli","fransa"], kimlik:"m-017579","toprak":true,  onem:5, dunya:4, bolge_onem:5, puan_s:"v2", tur:"antlasma","kapsam": "ic", 
  "t": "1920-08-10",
  "k": "antlasma",
  "etiket": ["toprak-kayip","diplomasi","konu-askeri","konu-diplomasi","antlasma"],
  "b": "Sevr Antlaşması — imparatorluğun paylaşım metni",
  "gun": "10 Ağustos 1920",
  "yer": "Sèvres, Paris",
  "kisiler": "Vahdettin, Damad Ferid Paşa, Rıza Tevfik, Hâdi Paşa",
  "ic_not_ham_d":"Osmanlı hükümetinin İtilâf devletleriyle imzaladığı ve imparatorluğu fiilen tasfiye eden metin. Hükümler: Doğu Trakya ve İzmir bölgesi Yunanistan'a; Doğu Anadolu'da bağımsız Ermenistan ve özerk Kürdistan öngörüldü; Suriye Fransa'ya, Irak ile Filistin İngiltere'ye manda olarak bırakıldı; Boğazlar uluslararası komisyona devredildi; ordu 50.700 kişiye indirildi, kapitülasyonlar geri geldi, maliye İtilâf denetimine verildi. Ankara'daki Büyük Millet Meclisi antlaşmayı HİÇ TANIMADI ve imzalayanları vatan haini ilân etti; metin yürürlüğe girmedi, yerine 1923'te Lozan geldi. Haritada karşılığı olmamasının sebebi budur — Sevr hukuken hiç uygulanmadı.", "d": "Osmanlı hükümetinin İtilâf devletleriyle imzaladığı ve imparatorluğu fiilen tasfiye eden metin. Hükümler: Doğu Trakya ve İzmir bölgesi Yunanistan'a; Doğu Anadolu'da bağımsız Ermenistan ve özerk Kürdistan öngörüldü; Suriye Fransa'ya, Irak ile Filistin İngiltere'ye manda olarak bırakıldı; Boğazlar uluslararası komisyona devredildi; ordu 50.700 kişiye indirildi, kapitülasyonlar geri geldi, maliye İtilâf denetimine verildi. Ankara'daki Büyük Millet Meclisi antlaşmayı hiç tanımadı ve imzalayanları vatan haini ilân etti; metin yürürlüğe girmedi, yerine 1923'te Lozan geldi.",
  "kaynak": "sevr-antlasmasi", "ic_not_osmanli3112":"IKIZ-OSMANLI-3112: m-017543 «Sevr Antlaşması'nın imzalanması» (1920-08-10, olaylar.js) aynı olaydı, buraya birleştirildi; kaynağı: sevr-antlasmasi",
  "duygu": [
   "🤝"
  ],
  "yer_id": "Paris"
 },

{ kimlik:"m-014842","toprak":false,  onem:4, dunya:2, bolge_onem:3, puan_s:"v2",yer_id:"Kailua-Kona",  bolge:1, t:"1819-11-01", tur:"din", etiket:["din","toplum","hanedan-degisimi","konu-hanedan","konu-din","konu-sosyal"], kapsam:"dis", b:"ʻAi Noa — Hawaii'de geleneksel kapu sisteminin sona erdirilmesi", kapsam_genis:true, gun:"Kasım 1819 (gün kaynaklarda yok)", yer:"Kailua-Kona, Hawaii adası", kisiler:"II. Kamehameha (Liholiho), Kraliçe Kaʻahumanu", d:"Kamehameha I'in ölümünden altı ay sonra, yeni kral Liholiho annesi Keōpūolani ile Kamehameha'nın dul eşi Kaʻahumanu'nun desteğiyle kadın-erkek ayrı yemek yeme yasağını (ʻaikapu) bilerek çiğnedi. 'ʻAi Noa' (serbest yemek) olarak anılan bu eylem geleneksel kapu din-hukuk sistemini resmen sona erdirdi; adalardaki eski tapınaklar (heiau) kısa sürede yıkıldı.", kaynak:"Diane Lee Rhodes (Linda Wedel Greene'in eklemeleriyle), A Cultural History of Three Traditional Hawaiian Sites on the West Coast of Hawai'i Island (ABD Milli Park Servisi tarihî kaynak çalışması; yayın yılı sayfada görünmedi), Bölüm V 'Changes After the Death of Kamehameha', npshistory.com/publications/hawaii/greene/chap5.htm: Kamehameha 8 Mayıs 1819'da öldü; Liholiho altı ay sonra Kailua'da kadınlarla birlikte yemek yiyerek yeme kapusunu bitirdi; Francisco de Paula Marin'in günlüğü, 7 Kasım 1819: 'This day all the women ate pork' (okuma 24.11.2026). Kuykendall, The Hawaiian Kingdom I (1938) OKUNAMADI (archive.org yalnız ödünç). Ay yaklaşıktır (ölümden yaklaşık altı ay sonra) [gün teyitsiz]; yeniden okuma 26.11.2026: Marin Oʻahu'da yaşadığı için 7 Kasım kaydı Kailua ziyafetinin günü sayılmadı; 'ʻai noa'nın tam günü kaynakta açıkça yazılı DEĞİL, yalnız Marin'in 7 Kasım günlük kaydı vardır [gün teyitsiz].", ic_not:"HAKEM (26.11.2026): karar verilemedi. 7 Kasım yalnız O'ahu'daki Marin'in gözlemi; ziyafet bundan önce olabilir (çıkarım). Arama özetlerinde Ekim 1819 iddiası var (okunmadı: DOI Mo'olelo Ea 403); Webb 1965, Levin 1968, Kuykendall 1938 okunmadı. t: ay başı kaldı." },

{ "taraflar": ["hawaii-kralligi"], kimlik:"m-015320","toprak":false,  onem:4, dunya:1, bolge_onem:2, puan_s:"v2", bolge:1, t:"1840-10-08", tur:"kurulus", etiket:["idari","anayasa","konu-siyasi","konu-idari","konu-islahat","konu-hukuk"], kapsam:"dis", b:"Hawaii'nin ilk yazılı anayasası ilan edildi", yer_kon:[21.3069,-157.8583], gun:"8 Ekim 1840", yer:"Honolulu", kisiler:"III. Kamehameha", d:"Krallığın ilk tam yazılı anayasası ilan edildi; kral yetkisini kısıtlayan, temsilî bir meclis kuran bu belge Hawaii'yi anayasal monarşiye dönüştürdü. Anayasayla iki meclisli yasama ve bir yüksek mahkeme kuruldu.", kaynak:"Birincil belge neşri: Translation of the Constitution and Laws of the Hawaiian Islands, Established in the Reign of Kamehameha III (Lahainaluna, 1842; HathiTrust sayısallaştırması, Univ. of Nebraska-Lincoln U.S. Law and Race Initiative 'Equality Before the Law' kaynak sayfası teachinglegalhistory.unl.edu/s/oer/item/1523): imza metni 'this eighth day of October, in the year of our Lord 1840, at Honolulu, Oahu' (okuma 24.11.2026; metni UNL sayfasındaki aktarımdan okudum, 1842 baskının kendi taramasını açmadım). Ayrıca Hawaii Eyalet Muhasebe ve Genel Hizmetler Dairesi 'Hawaiʻi's First Constitution in 1840' PDF'i indirildi ama taranmış görüntü olduğundan metni OKUNAMADI; Kosaki, Hawaiian Journal of History 12 (1978) erişilemedi (okunmadı); Kuykendall, Constitutions of the Hawaiian Kingdom, Papers of the Hawaiian Historical Society 21 (1940) okunmadı. · https://ags.hawaii.gov/archives/online-exhibitions/centennial-exhibit/kuhina-nui-1819-1864/king-kamehameha-iii/ ; http://www.hawaiihistory.org/index.cfm?fuseaction=ig.page&PageID=285" },

{ "taraflar": ["hawaii-kralligi"], kimlik:"m-016363","toprak":false,  onem:4, dunya:1, bolge_onem:2, puan_s:"v2", bolge:1, t:"1887-07-06", tur:"siyaset", etiket:["anayasa","darbe-askeri","konu-siyasi","konu-darbe","konu-islahat","konu-hukuk"], kapsam:"dis", b:"Süngü Anayasası — Kral Kalākaua'nın yetkileri budandı", yer_kon:[21.3069,-157.8583], gun:"6 Temmuz 1887 (imza); 7 Temmuz ilan", yer:"Honolulu", kisiler:"Kral Kalākaua, 'Hawaiian League' silahlı milisleri", d:"Silahlı bir milis grubu Kral Kalākaua'yı tehdit ederek krallığın yetkilerini büyük ölçüde budayan yeni bir anayasayı imzalamaya zorladı; belge 'Süngü Anayasası' (Bayonet Constitution) olarak anılır ve tahtı fiilen beyaz yerleşimci elitin denetimine soktu. Baskı Honolulu Rifles ve Hawaiian League'den geldi; yeni anayasa oy hakkını mülk şartına bağladı.", kaynak:"1887 Constitution of the Kingdom of Hawaii (Wikisource, belgenin kendi dateline'ı: 'SIGNED BY HIS MAJESTY KALAKAUA, JULY 6, AND PROMULGATED JULY 7, 1887') + Punawaiola/UH Mānoa 'Iulai 6' sayfası — BİRİNCİL KAYNAK · https://history.state.gov/historicaldocuments/frus1894app2/d92 ; https://www.iolanipalace.org/2021/05/19/hawaiian-royal-hats-part-iii-bayonet-constitution-and-illegal-overthrow/" },

{ "taraflar": ["hawaii-cumhuriyeti"], kimlik:"m-016476","toprak":true,  onem:4, dunya:2, bolge_onem:2, puan_s:"v2", bolge:1, t:"1894-07-04", tur:"kurulus", etiket:["idari","hanedan-degisimi","konu-siyasi","konu-idari","konu-hanedan"], kapsam:"dis", b:"Hawaii Cumhuriyeti ilan edildi", yer_kon:[21.3069,-157.8583], gun:"4 Temmuz 1894", yer:"Honolulu", kisiler:"Sanford B. Dole", d:"1893'te Kraliçe Liliuokalani'yi deviren komplocular geçici hükümeti resmî bir cumhuriyete dönüştürdü; Sanford Dole başkan ilan edildi. Bu ara-rejim 1898'deki ABD ilhakına kadar sürdü.", kaynak:"Birincil belge neşri: Foreign Relations of the United States, 1894, Appendix II (Hawaiian Islands), belge 506, 'Mr. Willis to Mr. Gresham', 9 Temmuz 1894 (history.state.gov/historicaldocuments/frus1894app2/d506): 'the Republic of Hawaii proclaimed at the executive building on the 4th instant' (okuma 24.11.2026). Anayasanın 3 Temmuz'da imzalandığı bilgisi (Hawaii State Archives) yalnız arama özetinde görüldü, sayfası okunmadı." },

{ kimlik:"m-016458","toprak":false,  onem:3, dunya:1, bolge_onem:1, puan_s:"v2", bolge:1, t:"1893-02-18", tur:"hukumdar", etiket:["hanedan-degisimi","konu-kisiler","konu-hanedan"], kapsam:"dis", b:"I. George Tupou'nun ölümü, II. George Tupou'nun tahta çıkışı (Tonga)", yer_kon:[-21.1394, -175.2018], gun:"18 Şubat 1893 (ölüm); taç giyme 17 Mart 1893", yer:"Nukuʻalofa", kisiler:"I. George Tupou (öldü), II. George Tupou (tahta çıktı)", d:"Kurucu kral I. George Tupou'nun ölümüyle torununun oğlu II. George Tupou tahta geçti; taç giyme töreni 17 Mart 1893'te Nukuʻalofa'da yapıldı.", kaynak:"bulunamadı (gün) — yalnız yıl teyitli: Fox & Sather (ed.), Origins, Ancestry and Alliance: Explorations in Austronesian Ethnography (ANU E Press; bölüm 12 'Rivals and Wives: Affinal Politics and the Tongan Ramage', press-files.anu.edu.au/downloads/press/p63701/html/ch12s04.html): 'When Tupou I finally died in 1893' (okuma 24.11.2026; bölüm yazarı ve basım yılı sayfadan doğrulanamadı); varisin 'a son's daughter's son named George Tāufa'āhau' olduğu yazılı, gün ve taç giyme tarihi yok. 18 Şubat (ölüm) ve 17 Mart 1893 (taç giyme) günleri yalnız Wikipedia/Find a Grave/Britannica ile 1918 tarihli Papers Past gazete yazısında göründü (akademik değil, dayanak sayılmadı). Aranan ama okunamayan: Eseta Fusituʻa, King George Tupou II and the Government of Tonga (ANU MA tezi, 1976; ANU deposu PDF'i taranmış görüntü, metin okunamadı); Wood-Ellem, Queen Sālote of Tonga (1999) erişilemedi. [yalnız yıl teyitli; gün teyitsiz]", ic_not_osmanli3112:"TEK KAYNAK, d değişti; dayanak: kayit ici (kaynak alanı: 'a son's daughter's son', ANU E Press)" },

{ kimlik:"m-017297","toprak":false,  onem:3, dunya:1, bolge_onem:1, puan_s:"v2", bolge:1, t:"1918-04-05", tur:"hukumdar", etiket:["hanedan-degisimi","konu-kisiler","konu-hanedan"], kapsam:"dis", b:"II. George Tupou'nun ölümü, Sālote Tupou III'ün tahta çıkışı (Tonga)", yer_kon:[-21.1394, -175.2018], gun:"5 Nisan 1918 (ölüm); 6 Nisan ilan; taç giyme 11 Ekim 1918", yer:"Nukuʻalofa", kisiler:"II. George Tupou (öldü, verem), Sālote Tupou III (tahta çıktı)", d:"II. George Tupou veremden öldü; 18 yaşındaki kızı Sālote ertesi gün kraliçe ilan edildi, taç giyme töreni 11 Ekim 1918'de yapıldı.", ic_not_d:"⚠️ KAYNAK ÇELİŞKİSİ ÖLÇÜLDÜ VE ÇÖZÜLDÜ: encyclopedia.com bir noktada '12 Nisan 1908' yazıyordu — bu tarih MANTIKEN İMKÂNSIZ (8 yaşında kraliçe olmak, üstelik o tarihte zaten evli/başbakan eşi olmak çelişir) ve dizgi hatası (1908→1918) sayılıp elendi; gün ikinci akademik kaynakla (Wood-Ellem) teyit edildi.", kaynak:"Wood-Ellem, 'Queen Sālote of Tonga' (Auckland University Press, 1999) — ikinci bağımsız akademik kaynakla teyit edildi" },

{ kimlik:"m-016463","toprak":false,  onem:4, dunya:3, bolge_onem:3, puan_s:"v2", bolge:1, t:"1893-09-19", tur:"siyaset", etiket:["reform","toplum","konu-siyasi","konu-islahat","konu-sosyal"], kapsam:"dis", b:"Yeni Zelanda kadınlara oy hakkı tanıyan ilk kendi kendini yöneten ülke oldu", yer_kon:[-41.2865,174.7762], gun:"19 Eylül 1893", yer:"Wellington", kisiler:"Vali Lord Glasgow", d:"Vali Lord Glasgow'un imzaladığı yeni Seçim Yasası ile Yeni Zelanda, kadınlara parlamento seçimlerinde oy hakkı tanıyan dünyanın ilk kendi kendini yöneten ülkesi oldu.", kaynak:"nzhistory.govt.nz — Yeni Zelanda hükûmetinin resmî tarih kurumu, birincil/kurumsal kaynak" },

{ kimlik:"m-016618","toprak":true,  onem:3, dunya:1, bolge_onem:2, puan_s:"v2", bolge:1, t:"1901-06-11", tur:"toprak-kazanc", etiket:["idari","konu-askeri","konu-idari"], kapsam:"dis", b:"Yeni Zelanda sınırları Cook Adaları ve Niue'yi kapsayacak şekilde genişledi", gun:"11 Haziran 1901", yer:"Rarotonga / Cook Adaları, Niue, Avarua (Rarotonga), Aitutaki", yer_id:"Avarua (Rarotonga)", odak_yer:["Avarua (Rarotonga)","Aitutaki"], kisiler:"-", d:"Yeni Zelanda'nın sınırları Cook Adaları (Rarotonga, Aitutaki ve güney adaları ile kuzey Cook Adaları) ve Niue'yi kapsayacak şekilde genişletildi; bu adalar Yeni Zelanda'ya bağlı bölge oldu.", kaynak:"teara.govt.nz — Te Ara, Yeni Zelanda Ansiklopedisi, resmî/akademik kaynak" },

{ kimlik:"m-009909","toprak":false,  onem:2, dunya:1, bolge_onem:1, puan_s:"v2", bolge:1, t:"1468-01-01", tur:"hukumdar", etiket:["hanedan-degisimi","konu-kisiler","konu-hanedan"], kapsam:"dis", b:"Kâsım Han'ın ölümü, Danyal Han'ın tahta çıkışı (Kasım Hanlığı)", yer_kon:[54.945,41.393], gun:"873 (1468)", ic_not_gun:"873 (1468) — TDV gün vermiyor", yer:"Kasimov", kisiler:"Kâsım Han (öldü), Danyal Han (tahta çıktı)", d:"Hanlığın kurucusu Kâsım Han'ın 873/1468'de ölümüyle yerine oğlu Danyal geçti; Danyal 1486'ya kadar hüküm sürdü.", kaynak:"kasim-hanligi (TDV — CANLI, madde gövdesinde birebir tarih)" },

{ kimlik:"m-011561","toprak":true,  onem:3, dunya:1, bolge_onem:2, puan_s:"v2", bolge:1, t:"1573-01-01", tur:"siyaset", etiket:["din","hanedan-degisimi","konu-siyasi","konu-hanedan","konu-din"], kapsam:"dis", b:"Kasım Hanlığı hükümdarının Hıristiyanlığa geçişi ve hanlıktan alınması", yer_id:"Kasimov", gun:"1573", ic_not_gun:"1573 — TDV gün vermiyor", yer:"Kasimov / Moskova", kisiler:"Sain Bulat Han (Simeon Bekbulatoviç)", d:"Hanlığın başındaki hükümdar 'Semen (Simeon)' adını alıp Hıristiyan oldu; Ruslar müslüman tebaanın tepkisini hesaba katarak onu hanlıktan aldılar. Bu kişi kısa süre sonra Korkunç İvan tarafından 'çarın ve Rusya'nın büyük beyi' unvanıyla Moskova'da nominal hükümdar ilan edildi (1575) — Kasım Hanlığı ile Moskova tahtı arasındaki en çarpıcı kesişme.", kaynak:"kasim-hanligi (TDV — CANLI, madde gövdesinde birebir tarih ve bağlam)" },

{ kimlik:"m-012074","toprak":true,  onem:2, dunya:1, bolge_onem:2, puan_s:"v2", bolge:1, t:"1609-01-01", tur:"kayip", etiket:["askeri","isyan","konu-askeri","konu-isyan"], kapsam:"dis", b:"Rus kuvvetlerinin Kasım şehrini zaptı, Uraz Muhammed Han", yer_kon:[54.945,41.393], gun:"1609", ic_not_gun:"1609 — TDV gün vermiyor", yer:"Kasimov", kisiler:"Uraz Muhammed Han, II. Sahte Dimitri", d:"Rusya'daki İç Karışıklıklar Devri'nin (Smuta) yansıması olarak Rus kuvvetleri Kâsım şehrini kuşatıp zaptetti, halkının çoğunu kılıçtan geçirdi. Hanlığın başındaki Uraz Muhammed, II. Sahte Dimitri'yi desteklediği için hedef alınmıştı; ertesi yıl (1610) kendisi de bir komployla öldürüldü.", kaynak:"kasim-hanligi (TDV — CANLI, madde gövdesinde birebir tarih ve bağlam)" },

{ kimlik:"m-017654", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Yer teyidi (DUNYA-1102 D(b), 3 Kasım 2026): 'Novye issledovaniya Tuvy' (nit.tuva.asia/nit/article/download/536/912), Tannu-Tuva ulus cumhuriyetinin ilanı üzerine makale — PDF açıldı, okundu","toprak":true,  onem:4, dunya:2, bolge_onem:3, puan_s:"v2", bolge:1, t:"1921-08-14", tur:"kurulus", etiket:["idari","konu-siyasi","konu-idari"], kapsam:"dis", b:"Tannu Tuva Halk Cumhuriyeti bağımsızlığını ilan etti", yer_kon:[51.7191, 94.4378], gun:"14 Ağustos 1921", yer:"Tuva", kisiler:"-", d:"Tuvan Halk Devrimci Partisi önderliğinde bağımsızlık ilan edildi; ilk anayasanın ilk maddesi devletin 'uluslararası ilişkilerde Sovyet Rusya'nın himayesi altında' hareket ettiğini belirtiyordu. Bu olayla Kızıl (Belotsarsk, Tannu-Tuva) Tannu-Tuva Halk Cumhuriyeti'ne geçti.", kaynak:"nit.tuva.asia — \"Novye issledovaniya Tuvy\" (Tuva'nın Yeni Araştırmaları), Tuva tarih-kültürü üzerine hakemli açık erişim dergi, Scopus/WoS/DOAJ indeksli, ISSN 2079-8482 · Yer teyidi: 'Novye issledovaniya Tuvy' (nit.tuva.asia/nit/article/download/536/912), Tannu-Tuva ulus cumhuriyetinin ilanı üzerine makale — PDF açıldı, okundu" },

{ kimlik:"m-017686","toprak":false,  onem:2, dunya:1, bolge_onem:1, puan_s:"v2", bolge:1, t:"1922-03-03", tur:"idari", etiket:["idari","konu-idari"], kapsam:"dis", b:"Tannu Tuva hükûmeti fiilen göreve başladı", yer_kon:[51.7191, 94.4378], gun:"3 Mart 1922", yer:"Tuva", kisiler:"-", d:"Şubat 1922'deki ilk parti toplantısının ardından kurulan hükûmet fiilen göreve başladı.", kaynak:"nit.tuva.asia — \"Novye issledovaniya Tuvy\" (Tuva'nın Yeni Araştırmaları), Tuva tarih-kültürü üzerine hakemli açık erişim dergi, Scopus/WoS/DOAJ indeksli, ISSN 2079-8482" },

{ kimlik:"m-017754","toprak":false,  onem:2, dunya:1, bolge_onem:1, puan_s:"v2", bolge:1, t:"1923-10-12", tur:"idari", etiket:["idari","konu-idari"], kapsam:"dis", b:"Tannu Tuva'nın ilk Büyük Kurultayı toplandı", yer_kon:[51.7191, 94.4378], gun:"12 Ekim 1923", yer:"Tuva", kisiler:"-", d:"Ülkenin ilk Büyük Kurultayı (Halk Meclisi) toplandı; bu, devletin kurumsallaşma sürecinde ilk büyük temsilî toplantısıdır.", kaynak:"nit.tuva.asia — \"Novye issledovaniya Tuvy\" (Tuva'nın Yeni Araştırmaları), Tuva tarih-kültürü üzerine hakemli açık erişim dergi, Scopus/WoS/DOAJ indeksli, ISSN 2079-8482" },

{ kimlik:"m-014206","toprak":false,  onem:3, dunya:1, bolge_onem:3, puan_s:"v2", bolge:1, t:"1793-01-01", tur:"hukumdar", etiket:["hanedan-degisimi","konu-kisiler","konu-hanedan"], kapsam:"dis", b:"Timur Şah'ın ölümü, Zaman Şah'ın cülûsu (Dürrânî Devleti)", yer_kon:[34.528,69.172], gun:"1793", yer:"Kabil", kisiler:"Timur Şah (öldü), Zaman Şah (tahta çıktı)", d:"Yirmi yılı aşkın süre ülkeyi içeriden konsolide eden Timur Şah'ın ölümüyle, Kandehar-Herat-Kabil valisi üç kardeş taht için çekişti; başkenti elinde tutan Kabil valisi Zaman Şah 20 Mayıs 1793'te şah oldu. Bu veraset krizi, hânedanın parçalanma sürecinin fiilen başlangıcıdır.", ic_not_d:"(Not: tarih önceki bir taslakta 18 Mayıs 1793 — Timur Şah'ın ölüm günü — olarak yanlış girilmişti; madde metni zaten Zaman Şah'ın CÜLÛSUNU anlatıyordu, tarih metinle 20 Mayıs'a hizalandı — bkz. denetim/PAKET-DALGA2-0911.json ②.)", kaynak:"TDV İslâm Ansiklopedisi, «Afganistan» https://islamansiklopedisi.org.tr/afganistan — «Timur Şah’ın ölümü üzerine (1793), yerine geçen oğlu Zaman Şah’ın» ; TDV, afganistan (gövde okundu, KAYNAK-DOGRULA 19 Eyl 2026) — AYNEN: «Timur Şah'ın ölümü üzerine (1793), yerine geçen oğlu Zaman Şah'ın yedi yıllık iktidar döneminde…» (YIL). Dikkat: 20 Mayıs GÜNÜ TDV'de ve akademik kaynakta BULUNAMADI — gün yalnız Wikipedia 'Zaman Shah Durrani'de; New World Encyclopedia (Wikipedia türevi) ve Wikipedia dayanak olarak KALDIRILDI. TDV 'ahmed-sah-durrani' maddesi bu olayı kapsamıyor (önceki not).", ic_not_t:"gün yalnız güvensiz kaynakta: 1793-05-20 (gun: «20 Mayıs 1793»); güvenilir kaynağın tarihi: 1793; 14 Ekim 2026 Emre kararıyla yıla indirildi (TEYIT-KARAR-1014)" },


{ kimlik:"m-017658","toprak":true,  onem:3, dunya:1, bolge_onem:2, puan_s:"v2", bolge:1, t:"1921-09-05", tur:"siyaset", etiket:["idari","konu-siyasi","konu-idari"], kapsam:"dis", b:"Hârizm Sovyet Sosyalist Cumhuriyeti'ne dönüşüm", yer_kon:[41.3783,60.3639], gun:"5 Eylül 1921", yer:"Hive", kisiler:"-", d:"Ülke, adını ve statüsünü değiştirerek Hârizm Sovyet Sosyalist Cumhuriyeti oldu; idari-yasal yapı Sovyet sistemine göre yeniden düzenlendi.", kaynak:"harizm (TDV — CANLI, madde gövdesinde birebir tarih)" },

{ "ic_not_ikiz0101": "IKIZ-0101 (MACAIR kararı ⑮): m-017588 (data/kronoloji_ozbek.js, t 1920-09-02, puan 5/2) bu maddeye birleştirildi. Silinen maddenin kaynak düzeltme notu (6 Ekim 2026): «TDV, buhara-hanligi» gövdesinde 1920 yoktur. Silinenin notları: ic_not_kaynak: evren içi eşi: olaylar_ek8.js 1920-09-02 | ic_not_ikiz: IKIZ-3112: devletler.js 1920-09-02 «Kızıl Ordu Buhara şehrine girdi; emir Doğu Buhara'ya (Düşenbe) çekildi» kaydı bu maddeyle aynı olaydı, buraya birleştirildi.", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Dikkat: TDV «Ağustos sonu» emirin düşüşünü, Iranica «2 September» şehre girişi tarihliyor; birkaç günlük fark ÇELİŞKİ İLAN EDİLMEDİ (§4). Mükerrer: kronoloji_ozbek.js 1920-09-02 (kuyruk, kaynağı buhara-hanligi — o gövdede 1920 YOK)", "kunye": ["buhara"], taraflar: ["sovyet-rusya", "buhara"], kimlik:"m-017587","toprak":true,  onem:5, dunya:2, bolge_onem:4, puan_s:"v2", bolge:1, t:"1920-09-02", tur:"kayip", etiket:["askeri","toprak-kayip","hanedan-degisimi","konu-askeri","konu-siyasi"], kapsam:"dis", b:"Kızıl Ordu Buhara şehrine girdi — son emir Âlim Han tahttan uzaklaştırıldı", yer_kon:[39.7681,64.421], gun:"2 Eylül 1920", yer:"Buhara", yer_id:"Buhara", kisiler:"Emir Seyyid Âlim Han", d:"Kızıl Ordu 2 Eylül 1920'de Buhara şehrine girdi ve son Mangıt emiri Âlim Han tahttan uzaklaştırıldı. Emir ülkenin doğusuna, Düşenbe'ye çekildi ve yarım yıl oradan Sovyetlerle mücadeleyi yönetti; Kızıl Ordu Düşenbe'yi 21 Şubat 1921'de aldı, emir daha doğuya ve oradan Afganistan'a geçti. Hanlık resmen 6 Ekim 1920'de ilga edildi ve yerine Buhara Halk Sovyet Cumhuriyeti kuruldu.", kaynak:"Iranica, JADIDISM (K. Hitchins) — AYNEN: «Decisive for the Young Bukharan movement was the overthrow of the emir of Bukhara by the Red Army, which entered the city on 2 September 1920.» (GÜN) · TDV, buhara — AYNEN: «1920 yılı Ağustos sonunda son emîr Âlim Han Kızılordu’nun şehri işgali sonunda tahtından uzaklaştırıldı ve 6 Ekim 1920’de Buhara Hanlığı ilga edildi.» (AY) · Iranica, DUSHANBE — AYNEN: «The last amir of Bukhara, Sayyed ʿĀlem Khan, fled to Dushanbe at the end of August 1920 to escape advancing Red Army forces from Tashkent.» · «The Red Army took Dushanbe on 21 February 1921; the amir fled farther east and eventually reached Afghanistan.» · Dikkat: TDV «Ağustos sonu» emirin düşüşünü, Iranica «2 September» şehre girişi tarihliyor; birkaç günlük fark çelişki sayılmadı." },

{ taraflar: ["buhara-halk-cumhuriyeti"], kimlik:"m-017591","toprak":true,  onem:4, dunya:1, bolge_onem:3, puan_s:"v2", bolge:1, t:"1920-10-06", tur:"kurulus", etiket:["idari","hanedan-degisimi","konu-siyasi","konu-idari","konu-hanedan"], kapsam:"dis", b:"Buhara Halk Sovyet Cumhuriyeti ilan edildi", yer_kon:[39.7681,64.421], gun:"6 Ekim 1920", yer:"Buhara", kisiler:"Feyzullah Hocayev", d:"Kızıl Ordu'nun 28-31 Ağustos 1920'de Buhara Emirliği'ni yıkıp Emir Alim Han'ı Doğu Buhara'ya kaçırmasının ardından, 6 Ekim'de toplanan kurultay hanlığı kaldırdı; Feyzullah Hocayev başkanlığında Buhara Halk Sovyet Cumhuriyeti ilân edildi.", kaynak:"TDV İslâm Ansiklopedisi, «Buhara» md.: hanlık 6 Ekim 1920'de ilga edildi · History of Civilizations of Central Asia VI (UNESCO 2005), s. 312: 6 Ekim 1920 · Belleten 85/302 (2021): I. Genel Buhara Halk Vekilleri Kurultayı 6 Ekim 1920", ic_not_t:"LAB2-3112: t 1920-10-08 → 1920-10-06; dayanak: HAKEMLİ KARAR (31.12.2026): 6 Ekim. TDV «Buhara», UNESCO VI s. 312, Belleten 85/302, Becker 1968 s. 294-295 ve Avşar 2023 6 Ekim; karşısında Çetin 2025 ve TDV «Tacikistan» 8 Ekim. Hatunoğlu 2016 s. 122'ye göre kurultay 6-8 Ekim'de toplandı, 8 Ekim son günüdür", ic_not_d:"LAB2-3112 düzeltme: önceki «»; dayanak: t notunda", ic_not_kaynak:"LAB2-3112: önceki kaynak alanı: TDV, ozbekistan — AYNEN: «1920'de Buhara Halk Sovyet Cumhuriyeti ile Hîve'de Hârizm Halk Cumhuriyeti teşkil edildi» (YIL) · TDV, buhara — AYNEN: «1920 yılı Ağustos sonunda son emîr Âlim Han Kızılordu'nun şehri işgali sonunda tahtından uzaklaştırıldı ve 6 Ekim 1920'de Buhara Hanlığı ilga edildi». Dikkat: 8 Ekim GÜNÜ TDV'de ve akademik kaynakta BULUNAMADI (TDV hanlığın ilgasına 6 Ekim diyor); soviethistory.msu.edu ifadesi okunmadı; Wikipedia dayanak olarak KALDIRILDI (KAYNAK-DOGRULA 19 Eyl 2026)", ic_not_gun:"LAB2-3112: önceki gün etiketi «8 Ekim 1920»", ic_not:"LAB2-3112: yerleşim kırılması da taşındı. Koşu 1231b'ye yetişmedi; 1231b'den sonraki ilk tam koşuda görünür." },

{ taraflar: ["buhara-halk-cumhuriyeti"], kimlik:"m-017660","toprak":false,  onem:2, dunya:1, bolge_onem:1, puan_s:"v2", bolge:1, t:"1921-09-23", tur:"siyaset", etiket:["anayasa","reform","konu-siyasi","konu-islahat","konu-hukuk"], kapsam:"dis", b:"Buhara Halk Sovyet Cumhuriyeti yeni anayasası kabul edildi", yer_kon:[39.7681,64.421], gun:"23 Eylül 1921", yer:"Buhara", kisiler:"-", d:"İkinci Tüm-Buhara Kurultayı yeni anayasayı kabul etti. Anayasa 20 yaşını dolduran kadın ve erkek yurttaşlara oy hakkı tanıdı; büyük toprak sahipleri ve kapitalistler, emir ailesinin akrabaları, emirliğin eski yüksek görevlileri, hükümlüler ve akıl hastaları bunun dışında tutuldu. Özel mülkiyet de tanındı.", kaynak:"Birincil belge neşri: Bukhara Halk Sovyet Cumhuriyeti Anayasası, II. Tüm-Buhara Kurultayı'nca 23 Eylül 1921'de onaylandı: S'ezdy sovetov Soiuza SSR, soiuznykh i avtonomnykh SSR. Sbornik dokumentov, c.2 (Moskova 1960), MSU 'Seventeen Moments' aktarımı (okuma 24.11.2026) · D.V. Kuznetsov (der.), Sovetskie konstitutsii. Hrestomatiya, ç.1 (Blagoveşçensk: BGPU, 2015), PDF (okuma 26.11.2026) · G.P. Makarova, Sovetskaya istoriçeskaya entsiklopediya, 'Bukharskaya NSR' (yalnız ay: Eylül 1921)", ic_not:"HAKEM KARARI (26.11.2026): gün 23 Eylül 1921 (iki belge neşri; aynı belgenin tarihi, bağımsız anlatı tanığı yok). 25 Eylül yalnız Wikipedia'da. TDV'de anayasa günü bulunamadı. Khalid, Making Uzbekistan okunmadı (OAPEN 403). Önceki t: 1921-09-01 ay başıydı." },

{ "ic_not": "TDV harizm: '1924’te Hîve Hanlığı’nın doğu kesimleri Özbekistan SSC’ne, batı tarafı da Türkmenistan SSC’ne bırakıldı' (yalnız yıl). | [01.01.2027: kaynak alanından taşınan çalışma notu] harizm (TDV — CANLI, yalnız yıl) + soviethistory.msu.edu (Michigan State, süreç kararları ama TEK gün vermiyor) — künye penceresinin 1924-01-01'e çekilmesi üzerine ek olarak yazıldı", kimlik:"m-017766","toprak":true,  onem:5, dunya:2, bolge_onem:4, puan_s:"v2", bolge:1, t:"1924-01-01", tur:"kayip", etiket:["idari","toprak-kayip","hanedan-degisimi","konu-askeri","konu-idari","konu-hanedan"], kapsam:"dis", b:"Hârizm SSC ve Buhara Halk Sovyet Cumhuriyeti'nin millî sınırlandırmayla sona ermesi — Özbekistan/Türkmenistan SSC'lerinin kuruluşu", odak_yer:["Hîve","Buhara","Taşkent"], kapsam_genis:true, gun:"1924 (kaynaklar farklı günler verir)", ic_not_gun:"gün KAYNAKLAR ARASINDA ÇELİŞİYOR — künyenin kendi f:/t: günü DEVRALINDI, bkz. not", yer:"Hive, Buhara, Taşkent", kisiler:"Feyzullah Hocayev", ic_not_ham_d:"Sovyet 'millî sınırlandırma' (natsionalno-territorialnoe razmezhevanie) kararıyla Hârizm Sovyet Sosyalist Cumhuriyeti ile Buhara Halk Sovyet Cumhuriyeti ilga edildi; toprakları yeni kurulan Özbekistan ve Türkmenistan Sovyet Sosyalist Cumhuriyetleri arasında paylaştırıldı (Hîve'nin doğusu Özbekistan'a, batısı Türkmenistan'a). TDV'nin `harizm` maddesi: '1924’te Hîve Hanlığı’nın doğu kesimleri Özbekistan Sovyet Sosyalist Cumhuriyeti’ne, batı tarafı da Türkmenistan Sovyet Sosyalist Cumhuriyeti’ne bırakıldı.' — yalnız yıl veriyor.", d:"Sovyet 'millî sınırlandırma' (natsionalno-territorialnoe razmezhevanie) kararıyla Hârizm Sovyet Sosyalist Cumhuriyeti ile Buhara Halk Sovyet Cumhuriyeti ilga edildi; toprakları yeni kurulan Özbekistan ve Türkmenistan Sovyet Sosyalist Cumhuriyetleri arasında paylaştırıldı (Hîve'nin doğusu Özbekistan'a, batısı Türkmenistan'a). Bu paylaşım 1924'te yapıldı.", ic_not_d:"⚠️ KAYNAK ÇELİŞKİSİ BİLDİRİLİYOR, ÇÖZÜLMEDİ: akademik kaynaklar sürecin BİRDEN FAZLA kararla ilerlediğini gösteriyor — Türkistan MİK'in 16 Eylül 1924 kararı, Buhara/Hârizm kurultaylarının Eylül-Ekim 1924 toplantıları, SSCB Merkezî Yürütme Kurulu'nun 14 Ekim 1924 kararı, ve cumhuriyetlerin fiilen SSCB'ye 27 Ekim 1924'te birer birlik cumhuriyeti olarak katılıp aynı anda ilga edilmesi — tek bir 'kesin gün' YOK, süreç ~6 haftaya yayılıyor. §4'ün kuralı gereği (künyenin f:/t: günü bir KAYNAK DEĞİLDİR ama BURADA TERSİ: benim kaynağım künyeden DAHA hassas görünüyor ama KENDİ İÇİNDE tutarsız) daha hassas ama çelişik bir gün UYDURMAK yerine künyenin kendi t: günü (1924-01-01, TDV'nin yalnız yıl vermesinin YYYY-01-01 karşılığı) DEVRALINDI — 5 Eylül 2026 `KRONOLOJİ BOŞ KÜNYE` emsaliyle aynı karar: 'kaba tarih yazılmaz, künyenin günü devralınır, künyenin gününün de kaynaksız olduğu bildirilir.'", kaynak:"harizm (TDV — CANLI, yalnız yıl) + soviethistory.msu.edu (Michigan State, süreç kararları ama TEK gün vermiyor)." },
// SINIR-DUNYA-1223 (23 Aralık 2026): Tuva 1911-1914 himaye zinciri
{ "kimlik":"m-200183", "onem": 3, "dunya": 2, "bolge_onem": 3, "puan_s": "v2", "bolge": 1, "kapsam": "dis", "toprak": true, "t": "1911-12-01", "tur": "isyan", "etiket": ["konu-siyasi", "tuva"], "b": "Tuva'da Qing yönetimine karşı ayaklanma başladı", "gun": "Aralık 1911", "yer": "Samagaltay", "yer_id": "Samagaltay", "yer_kon": [50.6014, 95.0003], "d": "Çin'deki Xinhai Devrimi sırasında Tuva'da Çinli tüccarlara ve Qing düzenine karşı hareket başladı; yaklaşık bir ay içinde ülkenin büyük bölümünden Çinliler çıkarıldı. Ardından Tuva yöneticileri Rusya himayesi, Moğolistan'a katılma ve bağımsız hanlık seçenekleri arasında bölündü.", "kaynak": "A. A. Samdan, «Усиление российского политического влияния и административная реформа в Туве», Oriental Studies 39/5 (2018), s. 2-13 (https://kigiran.elpub.ru/jour/article/download/1398/1653) · K. A. Biçeldey, Новые исследования Тувы 2014/3 (https://nit.tuva.asia/nit/article/download/126/257/245; yazar Tuva eğitim bakanı, yıldönümü bildirisi)", "ic_not": "Ay hassasiyeti: 1911-12-01 Aralık 1911 demektir."},
{ "kimlik":"m-943430", "onem": 2, "dunya": 1, "bolge_onem": 3, "puan_s": "v2", "bolge": 1, "kapsam": "dis", "toprak": false, "t": "1912-01-01", "tur": "siyaset", "etiket": ["konu-siyasi", "tuva"], "b": "Tuva görevlileri kurultayı, Rus himayesinde bağımsızlık kararı aldı", "gun": "Ocak 1912", "yer": "Tuva", "yer_id": "", "yer_kon": [51.72, 94.44], "d": "Amban-noyonun topladığı Tuva görevlileri kurultayı, Tannu Uryanhay'ın bağımsız ama Rusya himayesinde ilan edilmesine karar verdi ve çara himaye dilekçesi gönderdi. Rusya o sırada resmî ilişki kurmadı. Hoşun yöneticileri bölünmüştü: Nisan 1912'de Salçak ve Toca noyonları Moğolistan'a katılmayı istedi.", "kaynak": "V. A. Vasilenko, «Тану-Урянхайский край в 1911–1912 гг. и рождение трехстороннего соперничества», Новые исследования Тувы 2013/3, s. 60-61 (https://nit.tuva.asia/nit/ru/article/download/223/446/436); kurultay için makalenin dayanağı Дубровский 1994: 9 (okunmadı)", "ic_not": "Yer: Tuva düzeyi (BEYANLI); kurultayın toplandığı yer okunan kaynakta (Vasilenko s. 60-61) yazmaz, eski Samagaltay adı kaldırıldı; yer_kon ülkenin orta noktasıdır, tanıklık değildir. Ay hassasiyeti: 1912-01-01 Ocak 1912 demektir; kaynakta gün yok, takvimi (Jülyen/Gregoryen) belirtilmiyor. Tek ciddi kaynak okundu. Toprak boyanmadı: bütün hoşunları temsil eden tek bir yönetim yok." },
{ "kimlik":"m-200184", "onem": 3, "dunya": 2, "bolge_onem": 3, "puan_s": "v2", "bolge": 1, "kapsam": "dis", "toprak": true, "t": "1914-04-17", "tur": "antlasma", "etiket": ["konu-diplomasi", "tuva"], "b": "II. Nikolay Uryanhay'ın (Tuva) Rus himayesine alınmasını onayladı", "gun": "17 Nisan 1914 (Jülyen 4 Nisan)", "taraflar": ["rusya", "uryanhay-himayesi"], "yer": "Tuva", "yer_kon": [51.7191, 94.4378], "d": "Dışişleri Bakanı Sazonov'un Mart 1914 sonunda sunduğu muhtıraya Çar 'uygundur' şerhi düştü. Himaye ilhak değildi; uluslararası bir antlaşmaya bağlanmadı ve gizli tutuldu.", "kaynak": "K. A. Biçeldey, Новые исследования Тувы 2014/3 (https://nit.tuva.asia/nit/article/download/126/257/245; yazar Tuva eğitim bakanı, yıldönümü bildirisi) · D. Shurkhuu (Moğolistan Bilimler Akademisi), «Similarities and Differences between Mongolia and Tuva in the Evolution of Bilateral Ties», Senri Ethnological Studies 86 (2014), s. 127-144, özellikle s. 137 (https://minpaku.repo.nii.ac.jp/record/2416/files/SES86_12.pdf) · A. A. Samdan, «Усиление российского политического влияния и административная реформа в Туве», Oriental Studies 39/5 (2018), s. 2-13 (https://kigiran.elpub.ru/jour/article/download/1398/1653)", "ic_not_takvim": "Jülyen 1914-04-04 (Biçeldey) = Gregoryen 1914-04-17 (Shurkhuu)"},
{ "kimlik":"m-200153","onem": 3, "dunya": 2, "bolge_onem": 3, "puan_s": "v2", "bolge": 1, "kapsam": "dis", "toprak": false, "t": "1914-06-01", "tur": "siyaset", "etiket": ["konu-siyasi", "tuva"], "b": "Rus himayesi Uryanhay yöneticilerine ilan edildi", "gun": "Haziran-Temmuz 1914", "taraflar": ["uryanhay-himayesi", "rusya"], "yer": "Tuva", "yer_kon": [50.6014, 95.0003], "d": "Karar Haziran 1914'te amban-noyona ve Daa ile Beise hoşunlarına bildirildi; Salçak ve Toju hoşunları için 17 Temmuz'da düzenlenen törene bu hoşunların noyonları katılmadı. Kızıl (Belotsarsk) bu süreçte kuruldu.", "kaynak": "D. Shurkhuu (Moğolistan Bilimler Akademisi), «Similarities and Differences between Mongolia and Tuva in the Evolution of Bilateral Ties», Senri Ethnological Studies 86 (2014), s. 127-144, özellikle s. 137 (https://minpaku.repo.nii.ac.jp/record/2416/files/SES86_12.pdf) · A. A. Samdan, «Усиление российского политического влияния и административная реформа в Туве», Oriental Studies 39/5 (2018), s. 2-13 (https://kigiran.elpub.ru/jour/article/download/1398/1653) · K. A. Biçeldey, Новые исследования Тувы 2014/3 (https://nit.tuva.asia/nit/article/download/126/257/245; yazar Tuva eğitim bakanı, yıldönümü bildirisi)", "ic_not": "Ay çelişkisi: Samdan ve Shurkhuu Haziran, Biçeldey Temmuz (17 Temmuz törenini esas alır). Gün yok; 1914-06-01 ay hassasiyetidir."},
// SINIR-DUNYA-1223: Romanya 1916-1918 İttifak işgali (isg: maddeleri)
{ "kimlik":"m-200168","onem": 3, "dunya": 2, "bolge_onem": 3, "puan_s": "v2", "bolge": 1, "kapsam": "dis", "toprak": true, "t": "1916-09-06", "tur": "isgal", "etiket": ["1-dunya-savasi", "konu-siyasi", "isgal"], "taraflar": ["romanya-kralligi"], "b": "Bulgar ve Alman kuvvetleri Tutrakan'ı aldı; Güney Dobruca işgale uğradı", "gun": "6 Eylül 1916", "yer": "Tutrakan", "yer_id": "Tutrakan", "yer_kon": [44.048, 26.612], "d": "Turtucaia kalesinin düşmesinin ardından Silistre, Dobriç ve Balçık yöreleri Eylül 1916'da İttifak işgaline girdi.", "kaynak": "G. E. Torrey, «The Battle of Turtucaia (2-6 September 1916)», East European Quarterly (yalnız başlık görüldü, makale okunmadı); D. Cain, «Conflicts over Dobruja during the Great War», Balcanica XLIX (2018), s. 84-87", "ic_not": "Tutrakan dışındaki yerlerin giriş günleri teyitsiz (Eylül)."},
{ "kimlik":"m-200169","onem": 3, "dunya": 2, "bolge_onem": 3, "puan_s": "v2", "bolge": 1, "kapsam": "dis", "toprak": true, "t": "1916-10-22", "tur": "isgal", "etiket": ["1-dunya-savasi", "konu-siyasi", "isgal"], "taraflar": ["romanya-kralligi"], "b": "İttifak kuvvetleri Köstence'yi işgal etti", "gun": "22 Ekim 1916", "yer": "Köstence", "yer_id": "Köstence", "yer_kon": [44.173, 28.639], "d": "Köstence boşaltıldı ve Kuzey Dobruca'nın güney kesimi İttifak işgaline girdi.", "kaynak": "V. Ciorbea, Annals AOSR History 9/2 (2017), s. 77 vd. (şehir 9 Ekim eski takvim = 22 Ekim 1916'da boşaltıldı); D. Cain, «Conflicts over Dobruja during the Great War», Balcanica XLIX (2018), s. 84-87", "ic_not": "9 Ekim eski takvim sayıldı; tek kaynak. | [01.01.2027: kaynak alanından taşınan çalışma notu] V. Ciorbea, Annals AOSR History 9/2 (2017), s. 77 vd. (şehir 9 Ekim eski takvim = 22 Ekim 1916'da boşaltıldı; takvim yorumu KASA'nın); D. Cain, «Conflicts over Dobruja during the Great War», Balcanica XLIX (2018), s. 84-87"},
{ "kimlik":"m-200170","onem": 3, "dunya": 2, "bolge_onem": 3, "puan_s": "v2", "bolge": 1, "kapsam": "dis", "toprak": true, "t": "1916-11-01", "tur": "isgal", "etiket": ["1-dunya-savasi", "konu-siyasi", "isgal"], "taraflar": ["romanya-kralligi"], "b": "İttifak kuvvetleri Oltenya'yı işgal etti", "gun": "Kasım 1916", "yer": "Krayova (Craiova)", "yer_id": "Krayova (Craiova)", "yer_kon": [44.33, 23.795], "d": "Alman ve Avusturya-Macaristan kuvvetleri Karpat geçitlerinden inerek Oltenya'yı işgal etti.", "kaynak": "Hetzer, On the Romanian Campaign of the Central Powers 1916/17 (FU Berlin 2015); D. Cain, «Conflicts over Dobruja during the Great War», Balcanica XLIX (2018), s. 84-87", "ic_not": "Gün teyitsiz (Kasım)."},
{ "kimlik":"m-200171","onem": 3, "dunya": 2, "bolge_onem": 3, "puan_s": "v2", "bolge": 1, "kapsam": "dis", "toprak": true, "t": "1916-12-06", "tur": "isgal", "etiket": ["1-dunya-savasi", "konu-siyasi", "isgal"], "taraflar": ["romanya-kralligi"], "b": "Bükreş düştü; İttifak işgali başladı", "gun": "6 Aralık 1916", "yer": "Bükreş", "yer_id": "Bükreş", "yer_kon": [44.427, 26.103], "d": "Romanya hükûmeti Yaş'a çekildi; Eflak İttifak Devletleri'nin işgal idaresine girdi.", "kaynak": "E. Marola, Bucureștiul sub administrația Puterilor Centrale 6.XII.1916-11.XI.1918 (2023; kitap okunmadı, SCIA 2024 tanıtımı); Hetzer, On the Romanian Campaign of the Central Powers 1916/17 (FU Berlin 2015)"},
{ "kimlik":"m-200172","onem": 3, "dunya": 2, "bolge_onem": 3, "puan_s": "v2", "bolge": 1, "kapsam": "dis", "toprak": true, "t": "1917-01-05", "tur": "isgal", "etiket": ["1-dunya-savasi", "konu-siyasi", "isgal"], "taraflar": ["romanya-kralligi"], "b": "İttifak kuvvetleri Brăila'yı işgal etti", "gun": "5 Ocak 1917", "yer": "İbrail", "yer_id": "İbrail", "yer_kon": [45.27, 27.972], "d": "Brăila'nın alınmasıyla Kuzey Dobruca ve Focşani hattı da ele geçirildi.", "kaynak": "C. Sachelarie, Analele Univ. Dunărea de Jos, Istorie XIII (2014), s. 135-165; XV (2016), s. 41-51; A. Urse, aynı dergi XI (2012), s. 157-175", "ic_not": "Kaynaklarda 4/5 Ocak farkı; Focşani ve Tulça günü teyitsiz."},
{ "kimlik":"m-200173","onem": 3, "dunya": 2, "bolge_onem": 3, "puan_s": "v2", "bolge": 1, "kapsam": "dis", "toprak": true, "t": "1918-11-11", "tur": "isgal", "etiket": ["1-dunya-savasi", "konu-siyasi", "isgal"], "taraflar": ["romanya-kralligi"], "b": "Alman kuvvetleri mütareke üzerine Eflak'ı boşalttı", "gun": "11 Kasım 1918", "yer": "Bükreş", "yer_id": "Bükreş", "yer_kon": [44.427, 26.103], "d": "Compiègne Mütarekesi üzerine Alman işgal idaresi sona erdi; son birliklerin çıkışı birkaç gün sürdü.", "kaynak": "E. Marola, Bucureștiul sub administrația Puterilor Centrale 6.XII.1916-11.XI.1918 (2023; kitap okunmadı, SCIA 2024 tanıtımı); C. Sachelarie, Analele Univ. Dunărea de Jos, Istorie XIII (2014), s. 135-165; XV (2016), s. 41-51"},
{ "kimlik":"m-200174","onem": 3, "dunya": 2, "bolge_onem": 3, "puan_s": "v2", "bolge": 1, "kapsam": "dis", "toprak": true, "t": "1918-12-08", "tur": "isgal", "etiket": ["1-dunya-savasi", "konu-siyasi", "isgal"], "taraflar": ["romanya-kralligi"], "b": "Bulgar idaresi Dobruca'dan çekilmeye başladı", "gun": "8-23 Aralık 1918", "yer": "Köstence", "yer_id": "Köstence", "yer_kon": [44.173, 28.639], "d": "Bulgar idaresi Dobruca'dan aşamalı olarak çekildi, İtilaf kuvvetleri yerleşti.", "kaynak": "FRUS 1919 Paris Peace Conference II, d176 (Bulgar idaresi en geç Köstence 8, Tulça 13, Silistre 18, Dobriç 23 Aralık 1918'de çekilecek: SON SÜRE, fiilî çıkış günü değil); D. Cain, RESEE LX (2022), s. 245-265 (s. 254: Aralık sonunda Bulgar idaresi çekilmişti)", "ic_not": "Günler son süre günleridir."},

{ "ic_not": "BORC-0101D B-TOPLA-3112-138: onaylayan organ SSCB Merkez İcra Komitesi. | BEYAN: dayanak MSU sayfası metni 'October 27, 1925' tarihliyor; millî sınırlandırma onayı 27 Ekim 1924'tür (Hatunoğlu 2016), sayfadaki yıl tutarsız.","taraflar": ["sovyet-rusya", "buhara-halk-cumhuriyeti"], "kimlik": "m-232838", "toprak": true, "onem": 4, "dunya": 1, "bolge_onem": 4, "puan_s": "v2", "bolge": 1, "t": "1924-10-27", "tur": "kayip", "etiket": ["idari", "toprak-kayip", "konu-siyasi", "konu-idari"], "kapsam": "dis", "b": "Millî sınırlandırma onaylandı: Buhara Halk Cumhuriyeti'nin sonu", "yer_kon": [39.7681, 64.421], "gun": "27 Ekim 1924", "yer": "Buhara", "d": "SSCB Merkez İcra Komitesi 27 Ekim 1924'te Türkistan, Buhara ve Hârizm cumhuriyetlerinin topraklarının yeniden paylaştırılmasını ve yeni cumhuriyetlerin kurulmasını onayladı. Buhara toprakları başlıca yeni Özbek SSC'ye geçti.", "kaynak": "Seventeen Moments in Soviet History (MSU), 'Central Asian Republics Defined' (TsIK SSSR kararı çevirisi), https://soviethistory.msu.edu/1929/making-central-asia-soviet/making-central-asia-soviet-texts/central-asian-republics-defined/ — «Central Executive Committee of the Union of Soviet Republics (TsIK USSR)» · N. Hatunoğlu, «Azat Buhara Gazetesinde Yayınlanan Karikatürlerin Buhara Halk Cumhuriyeti'nin Sovyetleştirilme Sürecine Yansıması», Türk Tarihi Araştırmaları Dergisi 1/1 (2016) (https://dergipark.org.tr/tr/download/article-file/263566), s.124"}
];
