// =====================================================================
// PAKET P04 · BALKAN — kronoloji maddeleri (14 Eylül 2026, 1.MURAT sevki)
// Oturum: P04-BALKAN · plan denetim/PAKET-SINIF2-0914.md §P04
// Rapor: denetim/P04-BALKAN-0914.md · Trakya önerisi: denetim/YAMA-TRAKYA-0914.json
//
// AD ALANI (§7): data/olaylar_p0055.js → window.OLAYLAR_P0055
// 🔴 index.html satırı BAĞLI DEĞİL (koordinatör ekler) — bağlanmadan CANLI
//    DEĞİLDİR (D099). denetle.py olaylar*.js glob'uyla okur.
//
// Bu dosya YALNIZ bu partide veriye İNEN geçişlerin maddelerini taşır:
//   ① 0042/H-0021           Dejanoviç vasallığı 1371 — `v:` zaten veride
//                           (Köprülü · İştip · Ustrumca · Doyran), maddesi
//                           yoktu (D147: kırılma "Çirmen Savaşı" maddesine
//                           düşüyor ama o madde prensliği adıyla anmıyor)
//   ② 0042/H-0034 · H-0042  Şehirköy 1412 — yerlesimler_serhat.js
//   ③ 0035/H-0063           Herseknovi 1538 işgali + 10 Ağustos 1539 geri
//                           alınışı — yerlesimler_ek.js isg[0].t
//
// Trakya fetih sırası (0025/H-0009 · 0030/H-0009 · 0042/H-0018/19) maddeleri
// BURADA DEĞİL: yerleşim kayıtları kilitli dosyalarda (yerlesimler.js ·
// ek24 · ek29) ⇒ maddeler YAMA-TRAKYA-0914.json'da, yamayla AYNI partide
// inecek. Erken inen bir fetih maddesi haritayla çelişirdi (D059).
//
// TARİH KAYNAKTAN (§4 "ATLAS REFERANS DEĞİLDİR"). Gün yoksa YYYY-01-01 +
// kesinlik:"yil"; pencere şartı gereken yerde kırılma günü devralındı ve
// ic_not_gun'da bildirildi.
// =====================================================================

window.OLAYLAR_P0055 = [

// ── ① 1371 · Dejanoviç Prensliği Osmanlı vasalı ─────────────────────────
{ taraflar: ["osmanli"], kimlik:"m-008689","toprak":true,  onem:3, dunya:1, bolge_onem:3, puan_s:"v2", tur:"vassal", t:"1371-09-26", kesinlik:"yil", k:"vassal", kapsam:"ic", etiket:["siyaset","konu-siyasi"],
  b:"Dejanoviç Prensliği (Kostadin-ili) Osmanlı vasalı oldu",
  gun:"1371 — Meriç (Çirmen) Savaşı'nın ardından; kaynak gün vermiyor",
  yer:"Köstendil (Velbujd), Ustrumca, İştip, Doyran, Köprülü (Veles)", yer_id:"Ustrumca (Strumica)",
  kisiler:"Konstantin Dejanoviç, Jovan Dejanoviç, I. Murad",
  d:"Meriç (Çirmen) yenilgisiyle Sırp devleti parçalanınca Jovan ve Konstantin Dejanoviç kardeşler, merkezi Velbujd (sonraki adıyla Köstendil) olan ve İştip, Ustrumca, Doyran ile Köprülü yöresini içine alan kendi prensliklerini kurdu. Jovan'ın kısa süre sonra ölmesiyle Konstantin I. Murad'ın hükümdarlığını tanıyarak Osmanlı vasalı oldu; prenslik bu bağla yarı bağımsız yaşadı. Konstantin Rovine Savaşı'nda Yıldırım Bayezid'in saflarında ölünce ülkesi savaşsız Osmanlı idaresine geçti ve Kostadin-ili adıyla sancak oldu.",
  ic_not_gun:"TDV kostendil (M. Kiel): «Konstantin Dejanović 1371'de I. Murad'ın hükümdarlığını tanıyarak» — YIL. 1371-01-01 yazılsaydı madde savaştan önce düşerdi, veride v: 1371-09-26'da başlıyor ⇒ §4 pencere şartı: Çirmen Savaşı günü devralındı (TDV murad-i: 15 Rebîülevvel 773 / 26 Eylül 1371). Bu gün SAVAŞIN günüdür, vasallığın kendi günü DEĞİL.",
  ic_not_d:"TDV ustrumca: «Jovan'ın kısa bir süre sonra ölümüyle Konstantin bir Osmanlı vasalı haline geldi» · TDV doyran: «Bu prenslik Osmanlılar'a bağlı bir beylik haline geldi» · TDV koprulu: «1371'den beri Osmanlı vasalı olan». 🟡 İnce fark (çelişki değil): ustrumca vasallığı Jovan'ın ölümüne bağlıyor ve yıl vermiyor; kostendil 1371 diyor. 🔴 AYRI BULGU: Köstendil kaydı (yerlesimler.js, kilitli) 1371-1374 bulgaristan · 1374-1383 d:vassal gösteriyor; TDV kostendil onu prensliğin merkezi sayıyor ⇒ öneri YAMA-TRAKYA-0914.json.",
  kaynak:"kostendil · ustrumca · doyran · koprulu", ic_not_osmanli3112:"d değişti; dayanak: Kayıt içi: madde sırası 290 gun alanı (Madgearu 2023; TDV eflak 1394)", duygu:["📋"] },

// ── ② 1412 · Şehirköy Sırp Despotluğu'na geçti ──────────────────────────
{ taraflar: ["osmanli"], kimlik:"m-009261","toprak":true,  onem:2, dunya:1, bolge_onem:2, puan_s:"v2", t:"1412-01-01", kesinlik:"yil", k:"kayip", kapsam:"ic", etiket:["toprak-kayip","konu-askeri"],
  b:"Sırp Despotu Stefan Lazareviç Şehirköy'ü (Pirot) aldı",
  gun:"1412 — kaynak gün vermiyor",
  yer:"Şehirköy (Pirot)", yer_id:"Şehirköy (Pirot)",
  kisiler:"Stefan Lazareviç, Mûsâ Çelebi, Çelebi Mehmed",
  d:"Fetret Devri'nde Rumeli'ye hâkim olan Mûsâ Çelebi ile kardeşi Çelebi Mehmed arasındaki mücadele sürerken Sırp Despotu Stefan Lazareviç, Niş ile Sofya arasındaki yol üzerinde bulunan Şehirköy kalesini ele geçirdi ve Mûsâ Çelebi'nin saldırısına karşı elinde tuttu. Ertesi yıl Mûsâ'nın ölümüyle Çelebi Mehmed kaleyi resmen vasalı Stefan'a bıraktı; Osmanlılar Şehirköy'ü ancak 1428'de Lazareviç'in ölümünden sonra geri aldı.",
  ic_not_gun:"TDV sehirkoy: «1412'de Sırp Despotu Stefan Lazareviç tarafından alındı» — YIL. Gün yok ⇒ 1412-01-01 + kesinlik:'yil' (§4). Önceki veri devri 1413-07-05'e koymuştu çünkü 1412-01-01'de madde yoktu; bu madde o boşluğu kapatıyor ve veri kaynağın yılına çekildi.",
  ic_not_d:"1402-1412 arası Şehirköy'ün Fetret dönemleri (Emîr Süleyman / Mûsâ Çelebi) §4 ŞARTLI KOMŞU GÜNÜ ile yazıldı: ① günler TDV musa-celebi'nin kendi günleri (13 Şubat 1410 Yanbolu · 15 Haziran 1410 Kosmidion · 17 Şubat 1411 Emîr Süleyman'ın ölümü) ② Şehirköy için kaynakta Fetret günü YOK ③ aynı süreç (Rumeli'de şehzade mücadelesi), aynı günleri taşıyan en yakın kayıt Niş 59 km ④ burada ve yerleşim notunda yazılı. TDV sehirkoy 1389'da Sırpların kaleyi yakıp boşalttığını, kalenin sonra yeniden yapıldığını ve 1412'de Stefan'ın aldığını anlatıyor ⇒ 1402-1412 Osmanlı Rumelisi içinde. 🔴 H-0042 ENKLAVI BU DOSYAYLA TAM KAPANMAZ: TDV nis «816'da (1413) Çelebi Sultan Mehmed, Niş'i vasalı Stefan Lazareviç'e verdi»; Niş kaydı (yerlesimler.js, kilitli) 1413-1428 Osmanlı ⇒ öneri YAMA-TRAKYA-0914.json. 🟡 1412-1413 arası Şehirköy tek başına Sırp görünür (Niş Mûsâ Çelebi'de) — kaynak bu arada Niş için bir şey söylemiyor.",
  kaynak:"sehirkoy · musa-celebi · nis", duygu:["⚔️"] },

// ── ③a 1538 · Herseknovi (Castelnuovo) zaptedildi ───────────────────────
{ taraflar: ["osmanli"], kimlik:"m-011013","toprak":true,  onem:3, dunya:1, bolge_onem:3, puan_s:"v2", t:"1538-10-27", kesinlik:"gun", "ic_not_578":"#578 (27.12.2026): gün Treccani EI «Castelnuovo di Cattaro»dan (27 ottobre 1538); aşağıdaki ic_not_gun ve ic_not_d'deki «gün bulunamadı / sıra verilmiyor» kaydı bununla kapandı. TDV dalmacya kaleyi Andrea Doria'nın aldığını yazar; Treccani hücumu Vincenzo Cappello'ya verir, asker çıkaran Doria'dır.", k:"kayip", kapsam:"ic", etiket:["toprak-kayip","savas","konu-askeri"],
  b:"Herseknovi (Castelnuovo) müttefiklerce zaptedildi",
  gun:"27 Ekim 1538",
  yer:"Herseknovi (Nova / Castelnuovo, bugünkü Herceg Novi)", yer_id:"Herseknovi (Herceg Novi)",
  kisiler:"Andrea Doria",
  d:"Preveze'den bir ay sonra müttefikler Herseknovi (Castelnuovo) kalesine yöneldi. Andrea Doria asker ve top çıkardı; Venedik kumandanı Vincenzo Cappello 27 Ekim'de kaleyi hücumla aldı ve kale İspanyollara bırakıldı. Aynı yıl Dalmaçya'da Venedikliler de Osmanlı elindeki bazı kasabaları almış, Osmanlı kuvvetleri başka kalelerle karşılık vermişti. Kale bir yıl sonra geri alındı; Osmanlı hükümranlığı hukuken sürdüğü için bu ara dönem bir işgal sayılır.",
  ic_not_gun:"TDV dalmacya: «Castelnuovo Kalesi ise aynı yıl Andrea Doria tarafından zaptedilmiş» — «aynı yıl» cümleden önce anlatılan 1538 Venedik taarruzunun yılı. Ay/gün BULUNAMADI (aranacak: C. H. Imber, Archivum Ottomanicum IV, 1972, s. 203-216 — okunmadı). Veride isg f:1538-01-01 zaten vardı.",
  ic_not_d:"YAMA-A6C M-0063-2 taslağındaki «Preveze Savaşı'ndan sonra düştü» yan cümlesi YAZILMADI: TDV barbaros-hayreddin-pasa yalnız «daha önce ele geçirilen» diyor, Preveze'ye göre sırayı vermiyor. Taslaktaki «İspanyol garnizonu» ifadesi de bu oturumun okuduğu TDV gövdelerinde yok — yazılmadı (isg d:'ispanya' önceki oturumun kaydı, dokunulmadı).",
  kaynak:"dalmacya · barbaros-hayreddin-pasa · Treccani, Enciclopedia Italiana, «Castelnuovo di Cattaro» (treccani.it/enciclopedia/castelnuovo-di-cattaro_(Enciclopedia-Italiana); okundu 27.12.2026): «il 27 ottobre assaltò ed espugnò la fortezza»", duygu:["⚔️"] },

// ── ③b 10 Ağustos 1539 · Herseknovi geri alındı ─────────────────────────
{ taraflar: ["osmanli"], kimlik:"m-011044","toprak":true,  onem:3, dunya:1, bolge_onem:3, puan_s:"v2", t:"1539-08-10", kesinlik:"gun", k:"fetih", kapsam:"ic", etiket:["toprak-kazanc","savas","konu-askeri"],
  b:"Herseknovi'nin (Castelnuovo) Barbaros Hayreddin Paşa tarafından geri alınması",
  gun:"10 Ağustos 1539",
  yer:"Herseknovi (Nova / Castelnuovo)", yer_id:"Herseknovi (Herceg Novi)",
  kisiler:"Barbaros Hayreddin Paşa, Gazi Hüsrev Bey",
  d:"Preveze zaferinin ardından Orta Akdeniz'de de üstünlüğü ele geçiren Osmanlılar, bir yıl önce Andrea Doria'nın aldığı Adriyatik kıyısındaki Nova (Castelnuovo) kalesine yöneldi. Barbaros Hayreddin Paşa ile Bosna Beyi Gazi Hüsrev Bey'in birlikte yürüttüğü harekât sonunda kale geri alındı ve işgal sona erdi.",
  ic_not_gun:"TDV barbaros-hayreddin-pasa: «Nova da (Castelnuova) kolaylıkla geri alındı (10 Ağustos 1539)». TDV dalmacya: «bir yıl sonra Barbaros Hayreddin Paşa ve Bosna Beyi Gazi Hüsrev Bey'in gayretiyle». 🟡 FARK: YAMA-A6C Museo del Ejército'nun son saldırıyı 7 Ağustos 1539'a koyduğunu bildiriyor — §4 TDV esas; bu oturum o sayfayı yeniden OKUMADI.",
  kaynak:"barbaros-hayreddin-pasa · dalmacya", duygu:["🎉"] },

// ── ④ YAMA-TRAKYA-0914 MT-6 · 1369 · Timurtaş Tunca vadisi (UYGULA 16 Eylül 2026) ──
{ taraflar: ["osmanli"], kimlik:"m-008654","toprak":true,  onem:3, dunya:1, bolge_onem:3, puan_s:"v2", t:"1369-01-01", kesinlik:"yil", k:"fetih", kapsam:"ic", etiket:["toprak-kazanc","konu-askeri"],
  b:"Timurtaş Bey Tunca vadisinde Kızılcaağaç Yenicesi (Elhova) ve Yanbolu'yu aldı",
  gun:"1369 — kaynak «herhalde 1369 bahar ve yazı» diyor",
  yer:"Elhova (Kızılcaağaç Yenicesi), Yanbolu", yer_id:"Elhova (Elhovo)",
  kisiler:"Kara Timurtaş Bey, I. Murad",
  d:"I. Murad'ın Bulgaristan ve Bizans'a karşı yürüttüğü harekât sırasında Kara Timurtaş Bey Tunca vadisine gönderildi; Kızılcaağaç Yenicesi ile Yanbolu'yu ele geçirip çok miktarda ganimetle Edirne'ye döndü. Yanbolu'nun alınış yılı tartışmalıdır; 1373 yılı da verilir.",
  ic_not_gun:"TDV murad-i «herhalde 1369 bahar ve yazı»; TDV timurtas-pasa «1367-1369 arası»; TDV yanbolu eski görüş 1365, yeni görüş 1373 (çelişki bildirildi, veride Yanbolu noktası YOK).",
  kaynak:"murad-i · timurtas-pasa", ic_not_osmanli3112:"TEK KAYNAK, d değişti; dayanak: kayit ici (Yanbolu yerleşim kaynağındaki TDV yanbolu alıntısı: 'İkinci tarihin daha doğru olma ihtimali yüksektir')", duygu:["🎉"] },

// ═════════════════════════════════════════════════════════════════════
// ⑤ DALGA-0052 · UYGULA (16 Eylül 2026) — BALKAN DIŞI maddeler
//    Koordinatör M-4025 K1: yerleşim yamasıyla TEK partide inmesi gereken
//    maddeler bu dosyaya yazıldı (başka madde dosyası yetkisi yok).
//    Kaynak yama: denetim/YAMA-ARAP-0914.json ARAP-N1 (M4 · M4b).
// ═════════════════════════════════════════════════════════════════════
{ taraflar: ["osmanli"], kimlik:"m-014358","toprak":false,  onem:3, dunya:2, bolge_onem:3, puan_s:"v2", tur:"savas", t:"1798-12-25", kesinlik:"gun", k:"kayip", kapsam:"ic", etiket:["savas","isgal","konu-askeri"],
  b:"Desaix'nin Yukarı Mısır seferi — Fransız tümeni Minye, Asyut ve Girga'ya ulaştı",
  gun:"21 Aralık (Minye) · 25 Aralık (Asyut) · 29 Aralık 1798 (Girga)",
  yer:"Minye, Asyut, Girga", yer_id:"Asyut",
  kisiler:"Desaix, Napolyon Bonapart",
  d:"Napolyon Kahire'de otururken General Desaix'nin tümeni Memlük kuvvetlerini kovalayarak Nil vadisinde güneye ilerledi: 21 Aralık 1798'de Minye'ye, Noel günü Asyut'a, 29 Aralık'ta Girga'ya vardı. Şubat 1799'da Asvan'a ulaşan bu yürüyüşle Kahire ile Asvan arasındaki vadi Fransız denetimine girdi.",
  ic_not_d:"SIRADA-C / AKDENIZ-ARAP-0082 H-0058: Asyut'un işgali haritada 1798-07-01 görünüyordu (kaynaksız); kaynaklı gün Noel 1798. Bu madde Minye (12-21) · Asyut (12-25) · Girga (12-29) isg: kırılmalarının Değişmez 2i bağıdır.",
  kaynak:"Jacques Juillet, Revue du Souvenir Napoléonien 363, s. 2-13 (napoleon.org, Desaix): «Le jour de Noël 1798, la division arrive à Siout» · «Desaix parvient le 29 décembre à Girgeh» · Hourtoulle, napoleon.org «La campagne d'Égypte»: «Le 21 décembre, il atteint Minieh»", duygu:["😔"] },

{ taraflar: ["osmanli"], kimlik:"m-014371","toprak":true,  onem:3, dunya:2, bolge_onem:3, puan_s:"v2", t:"1799-02-18", kesinlik:"gun", k:"kayip", kapsam:"ic", etiket:["savas","isgal","konu-askeri"],
  b:"Napolyon Arîş'i işgal etti — Suriye seferinin başlangıcı",
  gun:"18 Şubat 1799",
  yer:"El-Arîş, Sina", yer_id:"El-Arîş",
  kisiler:"Napolyon Bonapart",
  d:"Mısır'ı işgal eden Fransız ordusu Suriye'ye yürürken Sina kıyısındaki Arîş'i ele geçirdi.",
  kaynak:"aris", duygu:["😔"] },

{ taraflar: ["osmanli"], "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] ÇELİŞKİ: aris (TDV) 17 Kasım 1799 diyor (TDV kendi içinde çelişiyor; Aralık sonunu iki kaynak veriyor, 17 Kasım bu maddeden çıkarıldı) ¦ denetim/YAMA-SEFER-NAPOLYON-0918.json", kimlik:"m-014386","toprak":true,  onem:2, dunya:1, bolge_onem:2, puan_s:"v2", tur:"savas", t:"1799-12-28", kesinlik:"gun", k:"kazanc", kapsam:"ic", etiket:["savas","kurtulus","konu-askeri"],
  b:"Arîş'in Fransızlardan geri alınması",
  gun:"28 Aralık 1799",
  yer:"El-Arîş, Sina", yer_id:"El-Arîş",
  d:"Napolyon'un Şubat 1799'da işgal ettiği Arîş, aynı yılın Aralık sonunda Sadrazam Yûsuf Ziyâ Paşa'nın ordusunca geri alındı.",
  kaynak:"yusuf-ziya-pasa (TDV): sadrazam 28 Aralık 1799'da Arîş'in muhasarasını zaferle sonuçlandırdı · Fondation Napoléon, Chronologie de la Correspondance générale de Napoléon Bonaparte t.2 (napoleon.org): 29-30 DÉCEMBRE « Les Turcs prennent le fort d'El-Arich » · Kaynaklar ayrışıyor: aris (TDV) 17 Kasım 1799 diyor (TDV kendi içinde çelişiyor; Aralık sonunu iki kaynak veriyor, 17 Kasım bu maddeden çıkarıldı)", duygu:["🎉"] },

];
