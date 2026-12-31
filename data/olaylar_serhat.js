// =====================================================================
// SERHAT — MORAVA KORİDORU · üç kırılma maddesi
// Oturum: MACARİSTAN SERHAT ARAŞTIRMA · görev tahta M-1097
//
// 🔴 BU DOSYA BİR KUSURUN KARŞILIĞIDIR — kendi kusurumun.
//
// `data/yerlesimler_serhat.js`i teslim ederken *"SIFIR yeni kırılma günü —
// dokuz günün dokuzu da çekirdekte +0 gün maddeli"* diye rapor ettim
// (M-1096). **Koordinatör ölçtü ve ÇÜRÜTTÜ** (M-1097):
//     serhat BAĞLI      519 kırılma · 3 AÇIK
//     serhat ÇIKARILDI  515 kırılma · 0 açık
// Ben de bağımsız olarak yeniden ölçtüm ve **aynı üç günü** buldum.
//
// ─────────────────────────────────────────────────────────────────────
// 🔴 KUSURUN KÖKÜ — ve bu, `CLAUDE.md §11`de ZATEN YAZILI BİR DERSTİR
//
// Ölçümüm yanlış değildi; **EVRENİ** yanlıştı:
// ```
// ben ölçerken     data/kronoloji_*.js  +  data/olaylar*.js   = 48 dosya
// denetle.py:703   glob("data/olaylar*.js")                    = 18 dosya
// ```
// `1428-01-01` benim taramamda "+0 gün" görünüyordu — ama o madde
// `kronoloji_balkan.js`teydi, yani **KUYRUKTA**. Çekirdekte en yakın
// madde **214 gün** ötede.
//
// 📌 `CLAUDE.md §11`: *"BU GÜN ZATEN VAR YETMİYOR — HANGİ KOVADA OLDUĞU
// DA SORULMALI."* Ders yazılıydı, ben okumuştum, ve **yine de aynı
// kovaya düştüm.** Kural bilmek yetmiyor; ölçmeden önce **aracın hangi
// dosyaları okuduğunu** doğrulamak gerekiyor (`§5`in kendi dersi).
//
// ⚠️ Ve koordinatörün eklediği ikinci sebep de ölçülmüş: bugün 16
// kronoloji dosyası indi ve `girdi.py`ye iki yeni nokta dosyası bağlandı.
// Taban saat başı değişiyor. *Ölçüt bayatlamaz, ölçütün DAYANDIĞI ÖLÇÜM
// bayatlar.*
//
// ─────────────────────────────────────────────────────────────────────
// AÇIK ÜÇ GÜN — bağımsız ölçümüm (evren: yalnız `olaylar*.js`, ±30 gün)
// ```
// 🔴 1428-01-01  kazanç  Şehirköy + Alacahisar   en yakın çekirdek: 214 gün
// 🔴 1443-01-01  kayıp   Şehirköy                en yakın çekirdek: 304 gün
// 🔴 1454-01-01  kazanç  Alacahisar              en yakın çekirdek:  74 gün
// ✓  1444-08-01 · 1456-01-01 · 1689-09-24 · 1690-09-09 · 1878-07-13
//    beşi de çekirdekte +0 / +23 gün — bunlara madde GEREKMİYOR
// ```
// ⇒ Bu dosya tam olarak o üç günü kapatır, fazlasını değil. Dolgu madde
//   yazmadım (`KRONOLOJI-SARTNAME §1`: *bir maddeyi silsen kronolojiden
//   bir şey eksilir mi?*).
//
// ─────────────────────────────────────────────────────────────────────
// KAYNAK — üçü de TDV, gövdesi okunmuş maddelerden (`§4`)
//   sehirkoy   (200 · 15.009 karakter) — Pirot'un Osmanlı dönemindeki adı
//   alacahisar (200 ·  9.017 karakter) — Kruševac'ın Osmanlı dönemindeki adı
// Bu iki madde `yerlesimler_serhat.js`in de dayanağıdır; yeni kaynak
// eklenmedi, aynı gövdelerden okundu.
//
// ⚠️ ÜÇ TARİHİN ÜÇÜ DE `YYYY-01-01` — ve bu bir UYDURMA DEĞİL, bir
//    BEYANDIR: TDV üçü için de YIL veriyor, GÜN vermiyor. `CLAUDE.md §4`:
//    *"Gün bilinmiyorsa YYYY-01-01 yaz — bu, 'yıl biliniyor, gün
//    bilinmiyor' demenin kabul edilmiş yoludur."*
//    En açık örneği 1454: TDV'nin kendi ifadesi *"muhtemelen 1453 sonları
//    veya 1454 başları"*dır. Kaynağın kendi tereddüdü maddenin metnine
//    aynen yazıldı.
//
// 🔴 BAĞIMLILIK: bu üç maddenin `yer_id` değerleri
//    `data/yerlesimler_serhat.js`teki iki noktaya işaret eder. O dosya
//    `arac/girdi.py`ye BAĞLANMADAN `yer_id` denetimi bu üçünü
//    "eşleşmiyor" sayar. **İki dosya BİRLİKTE bağlanmalıdır.**
// =====================================================================

window.OLAYLAR_SERHAT = [

{ taraflar: ["osmanli"], kimlik:"m-009445","toprak":true,  t:"1428-01-01", b:"II. Murad Alacahisar'ı aldı, Niş ve Şehirköy Osmanlı'ya geri döndü", tur:"fetih",
  onem:4, dunya:2, kapsam:"ic", etiket:["askeri","toprak","serhat","konu-askeri"],
  yer_id:"Alacahisar (Kruševac)",
  ic_not_ham_d:"Sırp Despotu Stefan Lazareviç'in vârissiz ölümünün (1427) ardından II. Murad, Yıldırım Bayezid'in Sırp prensesiyle evliliğine dayanarak Sırbistan'ın meşrû vârisi olduğunu ileri sürüp harekete geçti ve Alacahisar'ı aldı (1428). Aynı yıl, Lazareviç'in ölümünden sonra Osmanlılar Şehirköy kalesini de geri aldılar — şehir 1412'de Stefan tarafından alınmış ve Mûsâ Çelebi'ye karşı savunulmuştu. TDV nis maddesine göre Osmanlılar Niş'i de aynı yıl (831/1428) geri aldı. Böylece Büyük Morava ile Nişava vadilerini birbirine bağlayan hat Osmanlı denetimine girdi.", d:"Sırp Despotu Stefan Lazareviç'in vârissiz ölümünün (1427) ardından II. Murad, Yıldırım Bayezid'in Sırp prensesiyle evliliğine dayanarak Sırbistan'ın meşrû vârisi olduğunu ileri sürüp harekete geçti ve Alacahisar'ı aldı (1428). Aynı yıl, Lazareviç'in ölümünden sonra Osmanlılar Şehirköy kalesini de geri aldılar — şehir 1412'de Stefan tarafından alınmış ve Mûsâ Çelebi'ye karşı savunulmuştu. TDV'nin Niş maddesine göre Osmanlılar Niş'i de aynı yıl (831/1428) geri aldı. Böylece Büyük Morava ile Nişava vadilerini birbirine bağlayan hat Osmanlı denetimine girdi.", ic_not_d:"⚠️ TARİH HAKKINDA: TDV her iki yer için de YIL veriyor, gün vermiyor.",
  kaynak:"alacahisar + sehirkoy + nis" },

{"taraflar":["osmanli"],"kimlik":"m-009599","toprak":true,"t":"1443-11-04","b":"Haçlı ordusu Şehirköy'ü zaptetti — 'Uzun Sefer'in Nişava kolu","tur":"kayip","onem":3,"dunya":2,"kapsam":"ic","etiket":["askeri","toprak-kayip","hacli","konu-askeri"],"yer_id":"Şehirköy (Pirot)","d":"Kral Vladislav ve Sırp Despotu Curac Brankoviç liderliğindeki Haçlı ordusu, 3 Kasım 1443'te Niş önünde Rumeli Beylerbeyi Kasım Paşa'yı yendikten sonra ciddi bir direnişle karşılaşmadan Şehirköy'ü zaptetti ve Sofya'ya yürüdü. Aynı seferin devamında ordu aralık ayında İzladi geçidinde durdurulacaktır. Şehirköy, Segedin Antlaşması'nın (1444) ardından II. Murad tarafından tekrar Sırplar'a verilmiş, ancak 1456'da Curac Brankoviç'in ölümünden sonra Osmanlılar'a geçmiştir.","ic_not_d":"F. Babinger, «Murad'dan Murad'a: Varna Savaşı'nın (1444) Öncesi ve Sonrası», çev. H. O. Ercan, Harp Tarihi Dergisi 7 (2023), s. 179-180 (dergipark article-file/3192535, 30.12.2026 okundu): 3 Kasım 1443 Niş, ardından Pirot ve Sofya. TDV sehirkoy yalnız yıl verir · GEZI-OSMANLI3-3012","kaynak":"sehirkoy","gun":"Kasım 1443 (3 Kasım Niş zaferinden sonra)"},

{ taraflar: ["osmanli"], kimlik:"m-009792","toprak":true,  t:"1458-01-01", b:"Alacahisar yöresinde kesin Osmanlı hâkimiyeti sağlandı", tur:"fetih",
  onem:4, dunya:1, kapsam:"ic", etiket:["askeri","toprak","idari","serhat","konu-askeri","konu-idari"],
  yer_id:"Alacahisar (Kruševac)",
  d:"1444'te Macar delegeleriyle yapılan antlaşma sonunda Brankoviç'e bırakılan Alacahisar, Varna zaferini izleyen yıllarda yeniden Türk hâkimiyetine girdi. Şehrin bu ikinci fethi bir savaş kaydıyla değil, bir maliye kaydıyla belgelenir: Alacahisar'a bağlı bazı köylere ait tımar kayıtları 1453 sonu/1454 başına tarihlenir; ancak bu yalnız köy tanıklığıdır — 1454'te Osmanlı kuvvetleri Alacahisar civarında bozulmuş, 1455'te Alacahisar sınır olarak Brankoviç'e bırakılmıştır. TDV'ye göre yörede kesin Osmanlı hâkimiyeti 1458'de sağlandı.", ic_not_d:"⚠️ TARİH HAKKINDA: TDV yıl veriyor (1458), gün vermiyor; gün beyandır. Madde önce 1454'e konmuştu (tımar kayıtları); Emre kararıyla (14 Ekim 2026, KARARLAR-1014 m.5) haritayla birlikte 1458'e çekildi. 📌 Bu tarihten sonra Alacahisar, TDV'nin ifadesiyle 'kesintisiz 300 sene devam eden Türk hâkimiyeti'ne girer ve ilk Avusturya işgalini ancak 1737'de görür — 1689 Habsburg ilerleyişinin Batı Morava'ya ulaşmadığının dayanağı budur.",
  kaynak:"alacahisar" },

];
