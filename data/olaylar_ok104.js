// data/olaylar_ok104.js — OPUS HAZIR KITA 104 · parti-emrelic-0019
// ===========================================================================
// 1 Eylül 2026 · görevi veren: 1.MURAT HÜDAVENDİGAR (koordinatör), tahta M-1903
//
// AD ALANI DOSYA ADINDAN TÜRETİLDİ (`CLAUDE.md §7`):
//     data/olaylar_ok104.js  ->  window.OLAYLAR_OK104
//
// NİÇİN VAR: `data/yerlesimler_ok104.js` içindeki Leş (Alessio) kaydı
// 1393-05-01'de bir kırılma açıyor (Dukagjin -> Venedik). O gün külliyatta
// ÖLÇÜLDÜ ve YOKTU:
//     6115 madde · 1393-05-01 için ±30 gün penceresinde 0 madde  🔴
// ⇒ Nokta maddesiz inseydi `Değişmez 2s` (yabancı senkron) bir kırılma daha
//   açacaktı. `CLAUDE.md §10`: "kullanıcı 'eğer doğru ise ayrı madde ile
//   gösterilmeli, ismi ile zikredilmeli' derse bu Değişmez 2'nin ihlali
//   demektir — kırılmayı bul, maddesini yaz."
//
// ⚠️ ÖLÇÜM EVRENİ: elle dosya listesi DEĞİL — `index.html`in yüklediği 67
//    kronoloji dosyası okundu ve node ile ayrıştırıldı. (`CLAUDE.md §5`:
//    "ayrıştırıcıyı doğrulamak yetmiyor, hangi DOSYALARI okuduğunu da
//    doğrulamak gerekiyor.")
//
// ⚠️ BAĞLAMAYI BEN YAPMADIM — `index.html` koordinatörde ve koşu kilitli.
// ---------------------------------------------------------------------------

window.OLAYLAR_OK104 = [

// ── 1393 Mayısı · Leş'in Venedik'e bırakılması ─────────────────────────────
// KAYNAK: TDV `les` (HTTP 200, gövdesi okundu):
//   "1387'de Paul ve Lek Dukagjin adlı Arnavut asilzadeleri, Balšić
//    hânedanının kontrolünden çıkarak burayı Arnavut Dukagjin (Dukakin)
//    Prensliği'nin merkezi haline getirdiler ve 1393 MAYISINA KADAR LEŞ'İ
//    İDARE ETTİLER. Ancak OSMANLI BASKISI KARŞISINDA KALEYİ VENEDİKLİLER'E
//    BIRAKTILAR ve şehrin doğusunda yer alan dağlık bölgeye çekildiler."
// ⚠️ GÜN KESİN DEĞİL: TDV ay veriyor ("1393 Mayısı"), gün vermiyor.
//    `§4`in kuralı "gün bilinmiyorsa YYYY-01-01" — ama burada AY biliniyor,
//    ve Ocak yazmak bilineni de silerdi. Ayın ilk günü seçildi ve seçim
//    burada AÇIKÇA yazıldı; yıl ve ay TDV'den, gün bizim.
{ taraflar: ["osmanli", "dukagin"], kimlik:"m-008957","toprak":true,  onem:3, dunya:1, bolge_onem:3, puan_s:"v2", kapsam:"ic", t:"1393-05-01", k:"siyaset", etiket:["toprak-kayip","diplomasi","konu-askeri","konu-siyasi","konu-diplomasi"],
  b:"Leş'in (Alessio) Dukagjinler tarafından Venedik'e bırakılması",
  gun:"1393", yer:"Leş (Alessio)", yer_id:"Leş (Alessio)",
  kisiler:"Paul Dukagjin, Lek Dukagjin",
  d:"1387'den beri Leş'i (Alessio) Arnavut Dukagjin Prensliği'nin merkezi olarak elinde tutan Paul ve Lek Dukagjin, Osmanlı baskısı karşısında Drin ağzındaki bu limanı savunamayacaklarını görüp kaleyi Venedik'e bıraktılar ve şehrin doğusundaki dağlık bölgeye çekildiler. Şehir bundan sonra 1478'de Fâtih'in İşkodra seferi sırasında Rumeli Beylerbeyi Dâvud Paşa tarafından alınıncaya kadar Venedik'in elinde kaldı — İskender Bey'in 1 Mart 1444'te Osmanlı karşıtı ittifakı (Lidhja e Lezhës) burada toplaması da, 17 Ocak 1468'de burada ölmesi de bir Venedik kalesinde gerçekleşti.",
  kaynak:"les", duygu:["😐"], "ic_not_ikiz":"IKIZ-BALKAN-HARITA-0101: devletler.js 1393-06-01 «Dukagjini kardeşler Osmanlı ilerleyişine karşı Lezhë'yi (Alessio) Venedik'e teslim etti; aile kale çevresindeki mülklerini korudu (hangi kardeşin imzaladığı tartışmalı).» (m-024224) kaydı bu maddeyle aynı olaydı, buraya birleştirildi. Birleşen kaydın kaynağı: https://en.wikipedia.org/wiki/Principality_of_Dukagjini ; https://dukagjini.org/history/the-dukagjini-in-the-14th-century.html (Haziran 1393; Wikipedia tek dayanak değil ama aile sitesi zayıf)" },

// ── POST-IT #4 · Kruja (Akçahisar) 1284 · 1344 · 1443 — KAYNAK: TDV `kruya`
// Tarihler yalnız YIL veriyor ("1284", "1344", "1443") → YYYY-01-01 (gün teyitsiz).
{ kimlik:"m-007706","toprak":true,  onem:2, dunya:1, bolge_onem:2, puan_s:"v2", kapsam:"dis", bolge:2, t:"1284-01-01", k:"siyaset", etiket:["toprak-kayip","savas","konu-askeri","konu-siyasi"],
  b:"Bizans, Anjou'dan Kruja'yı (Akçahisar), Draç'ı ve Avlonya'yı geri aldı",
  gun:"1284", yer:"Akçahisar (Kruja)", yer_id:"Akçahisar (Kruja)",
  kisiler:"II. Andronikos",
  d:"1271-1272'de Anjou'lu Charles'ın aldığı Draç ve Kruja, Bizans İmparatoru II. Andronikos tarafından yeniden alındı.",
  kaynak:"kruya — TDV Kruya: 'Avlonya, Draç ve Kruya'yı yeniden aldı'", ic_not_osmanli3112:"d değişti; dayanak: Kayıt içi kronoloji; madde sırası 8 kaynak: Kiesewetter 2015 (Draç, Avlonya, Kanina 1285 başında Bizans'a)", duygu:["😐"] },
{ kimlik:"m-008355","toprak":true,  onem:3, dunya:1, bolge_onem:3, puan_s:"v2", kapsam:"dis", bolge:2, t:"1344-01-01", k:"siyaset", etiket:["toprak-kazanc","savas","konu-askeri","konu-siyasi"],
  b:"Sırplar Kruja'yı (Akçahisar) ele geçirdi",
  gun:"1344", yer:"Akçahisar (Kruja)", yer_id:"Akçahisar (Kruja)",
  kisiler:"Stefan Duşan",
  d:"1344'te Sırplar Kruya, Berat ve Avlonya'yı ele geçirdi. Duşan 1343-1346 arasında Arnavutluk'u işgal etti; 1355'te imparatorluğunun çöküşüyle yerel beyler güçlendi. Olayın yalnız yılı biliniyor. Berat ve Avlonya için 1345 yılı da verilir.",
  kaynak:"kruya", duygu:["😐"] },
{"taraflar":["osmanli"],"kimlik":"m-009600","toprak":true,"onem":3,"dunya":2,"bolge_onem":3,"puan_s":"v2","kapsam":"ic","t":"1443-11-28","k":"siyaset","etiket":["toprak-kazanc","savas","konu-askeri","konu-siyasi"],"b":"İskender Bey Kruja'yı (Akçahisar) ele geçirdi — Arnavut direnişi başlıyor","gun":"Kasım-Aralık 1443 (847)","yer":"Akçahisar (Kruja)","yer_id":"Akçahisar (Kruja)","kisiler":"İskender Bey","ic_not_ham_d":"İzladi yenilgisinin ardından (TDV Kruya: 847/1443) İskender Bey Kruja'yı işgal etti. 1437'de babası Gjon Kastrioti'nin ölümünden sonra Osmanlılar şehri ona değil atadıkları Hasan Bey'e vermişti. Yalnız yıl bilinir; gün teyitsizdir.","d":"Haçlı ordusu karşısındaki Osmanlı yenilgilerinin ardından (TDV Kruya: 847/1443) İskender Bey Kruja'yı ele geçirdi. 1437'de babası Gjon Kastrioti'nin ölümünden sonra Osmanlılar şehri ona değil atadıkları Hasan Bey'e vermişti. Olayın günü kesin bilinmiyor; Haçlı zaferlerinin ardından, 1443 yılının sonlarında gerçekleştiği kabul edilir.","kaynak":"kruya","duygu":["😐"],"ic_not":"1443-01-01 → 11-28: TDV kruya (847/1443) işgali Haçlı seferindeki yenilginin ardına koyar; yenilgiler 3 Kasım ve 12 Aralık 1443'tedir (Babinger çev., Harp Tarihi Dergisi 7, s. 179-180, okundu). 28 Kasım künye maddesinin (m-024523) günüdür, akademik kaynakta okunmadı: AY düzeyi, BEYANLI YAKLAŞIKLIK · GEZI-OSMANLI3-3012"},

// ── POST-IT #4 · Draç 1392 — Venedik. Yıl: Sufflay (Medieval Albania) + Men of Empire (Venedik tarafı);
// TDV drac yılsız. Gün teyitsiz → 1392-01-01.

// ── DRAC-1018 · Draç 1304 — Anjou'ya dönüş. TDV drac/arnavutluk bu aralığı anlatmaz;
// yıl: Europange / Angevin Studies 'Albania presentation'. Gün teyitsiz → 1304-01-01.
{ kimlik:"m-007927","toprak":true,  onem:2, dunya:1, bolge_onem:2, puan_s:"v2", bolge:1, t:"1304-01-01", k:"siyaset", kapsam:"dis", etiket:["toprak-kazanc","konu-siyasi"],
  b:"Taranto'lu Philip Draç'ı (Durrës) yeniden Anjou yönetimine aldı",
  gun:"1304", yer:"Draç", yer_id:"Draç",
  kisiler:"Taranto'lu Philip (I. Philippe d'Anjou-Tarente)",
  d:"1284'te Bizans'a geçen Draç'ta Napoli Kralı II. Charles'ın oğlu Taranto Prensi Philip 1304'te Anjou yönetimini geri kurdu; Arnavutluk Krallığı (Regnum Albaniae) yeniden ilan edildi, ama Philip'in sağlığında bu şehirle sınırlı kaldı. 1332'de oğlu Robert Draç'ı Akhaya Prensliği karşılığında Gravina'lı John'a verdi; Durazzo dükalığı 1368'de Charles Thopia şehri alana kadar Anjou elinde kaldı.",
  kaynak:"Europange / Angevin Studies, 'Albania presentation' (angevine-europe.huma-num.fr/ea/en/albania-presentation) · A. Kiesewetter, Palaver 4 n.s. (2015) 255-298, n. 99 (Draç 1288'de kesin Bizans elinde)", duygu:["😐"] },

];
