// =====================================================================
// olaylar_p0043kirim.js — KITA 18 · paket 0044 · IS① (Anapa) ve IS② (H-0001)
// window.OLAYLAR_P0043KIRIM · KITA 14 kronolojinin genel sahibi, KITA 18
// YALNIZ BU DOSYAYA yazar (oturumlar/KITA-18-KIRIM-ANAPA-0044.md).
// =====================================================================
//
// ── H-0001 CEVABI — Kızıkermen'in 1526'da doğrudan Osmanlı olması ────
// Emre: "Kırım'da bir parça toprak katılmış görünüyor, doğru mu yanlış
// mı, kronoloji maddesi yok, bunu çözelim." (görsel H-0001-1.png,
// 1526-01-01, Or Kapı'nın kuzeyinde Kızıkermen'e uzanan koyu kırmızı
// çıkıntı.)
// ⇒ ÖLÇÜLDÜ: KIRILMA DOĞRU. `data/yerlesimler_ok106.js:167-169`
// Kızıkermen (Gazi Kerman) kaydı `d:[{f:"1526-01-01",t:"1774-07-21"}]`
// taşıyor — kaynağı IEU "Beryslav" maddesi: "in 1526 assumed direct
// control of the right bank with Kazi-Kermen as its northern outpost."
// Yani "parça" gerçek: bu tarihte Kızıkermen, Kırım Hanlığı'nın (bozkır,
// `s:{d:"kirim"}`) rengi/statüsünden DOĞRUDAN OSMANLI'ya geçiyor — Or
// Kapı'nın hâlâ `v:` (tâbi Kırım) kalmasıyla renk farkı doğuyor.
// 🔴 AMA kaydın kendi yorumu şunu itiraf ediyor: bu gün Değişmez 2'yi
// yalnız TESADÜFEN geçiyor — en yakın madde (±0 gün) Pîrî Reis'in
// Kitâb-ı Bahriye'yi genişletip Kanûnî'ye sunması, Kızıkermen'le
// ALAKASIZ. Gerçek bir kronoloji maddesi hiç yazılmamıştı. Aşağıdaki
// madde o boşluğu KAYNAKLI olarak kapatıyor (kaynak, yerleşim kaydının
// kendi `kaynak:` alanından AYNEN taşındı, D104).
//
// ── ANAPA — 1791-92 ve 1828-29 boşlukları (denetim/ARASTIRMA-KIRIM-0912.md) ──
// data/yerlesimler.js:532 Anapa'nın `d:` dizisi 1781-1829 arası
// KESİNTİSİZ; TDV `anapa` iki ara kesinti veriyor (bkz.
// denetim/YAMA-ANAPA-0913.json — isg: önerisi, veri YAZILMADI, koşu
// 10 donuk). Aşağıdaki iki madde bu kesintilerin KENDİSİNİ, `isg:`
// yaması henüz inmeden, kaynaklı olarak kayda geçiriyor.
//
window.OLAYLAR_P0043KIRIM = [

{ taraflar: ["osmanli"], "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] [yalnız yıl teyitli; gün teyitsiz] TDV'de müstakil madde YOK (24.11.2026'da tekrar aranmadı; hakemli ikinci kaynak için DergiPark/Belleten araması 24.11.2026 olayı vermedi) — TEK kaynak IEU (kizikermen/gazikerman/gazi-kerman 302, kapsayıcı `ozu` maddesi Dinyeper kalelerini anmıyor). Dayanak: Internet Encyclopedia of Ukraine (CIUS, University of Alberta), madde \"Beryslav\": \"in 1526 assumed direct control of the right bank with Kazi-Kermen as its northern outpost.\" (alıntı yerleşim kaydından AYNEN taşındı, data/yerlesimler_ok106.js:167)", kimlik:"m-010805","toprak":true,  onem:3, dunya:1, bolge_onem:3, puan_s:"v2", kapsam:"ic", t:"1526-01-01", k:"kazanc", etiket:["toprak-kazanc","konu-askeri"],
  b:"Kızıkermen (Gazi Kerman) ve Dinyeper'in sağ kıyısının doğrudan Osmanlı denetimine girmesi",
  gun:"1526", ic_not_gun:"(IEU: yalnız yıl, gün yok)",
  yer:"Kızıkermen, Dinyeper ağzı", yer_id:"Kızıkermen (Gazi Kerman)",
  kisiler:"Kanûnî Sultan Süleyman",
  d:"Kırım Hanlığı'nın 15. yüzyıl ortasından beri elinde tuttuğu Kızıkermen kalesi ve Dinyeper'in sağ kıyısı, bu tarihte Osmanlı Devleti'nin doğrudan denetimine girdi; kale, bozkırın kuzey ucundaki bir Osmanlı ileri karakoluna dönüştü. Bahçesaray ve Or Kapı çevresindeki Kırım Hanlığı toprağından farklı olarak, Kızıkermen'in idaresi doğrudan Osmanlı'daydı.",
  kaynak:"[yalnız yıl teyitli; gün teyitsiz] TDV'de müstakil madde YOK (24.11.2026'da tekrar aranmadı; hakemli ikinci kaynak için DergiPark/Belleten araması 24.11.2026 olayı vermedi) — TEK kaynak IEU (kizikermen, gazikerman, gazi-kerman adıyla madde yok; kapsayıcı `ozu` maddesi Dinyeper kalelerini anmıyor). Dayanak: Internet Encyclopedia of Ukraine (CIUS, University of Alberta), madde \"Beryslav\": \"in 1526 assumed direct control of the right bank with Kazi-Kermen as its northern outpost.\"",
  duygu:["🎉"] },

{ taraflar: ["osmanli"], kimlik:"m-014158","toprak":true,  onem:3, dunya:1, bolge_onem:3, puan_s:"v2", kapsam:"ic", t:"1791-07-26", k:"kayip", etiket:["toprak-kayip","savas","konu-askeri"],
  b:"Anapa'nın Ruslar tarafından işgali (üçüncü kuşatma)",
  gun:"26 Temmuz 1791",
  yer:"Anapa, Kuban kıyısı", yer_id:"Anapa",
  kisiler:"",
  d:"Ferah Ali Paşa yönetiminde inşa edilen Anapa kalesi, savaş süresince Ruslar tarafından üç defa kuşatıldı; üçüncü kuşatma sonunda 26 Temmuz 1791'de işgal edildi. İşgal geçiciydi — Yaş Antlaşması'yla (1792) Kafkasya'da eski sınırlar kabul edildiğinden kale Osmanlı Devleti'ne geri verildi.",
  kaynak:"TDV `anapa` (200, gövdesi okundu): \"Savaş süresince Ruslar tarafından üç defa kuşatılan Anapa üçüncü kuşatma sonunda 26 Temmuz 1791'de işgal edildi\" · \"[Yaş Antlaşması ile] Kafkasya'da eski sınırlar kabul edildiğinden Osmanlı Devleti'ne geri verildi.\" (alıntı aynen alındı)",
  duygu:["😔"] },

{ taraflar: ["osmanli"], kimlik:"m-015037","toprak":true,  onem:3, dunya:1, bolge_onem:3, puan_s:"v2", kapsam:"ic", t:"1828-06-24", k:"kayip", etiket:["toprak-kayip","savas","konu-askeri"],
  b:"Anapa'nın Osman Paşa tarafından Ruslara teslimi",
  gun:"24 Haziran 1828",
  yer:"Anapa, Kuban kıyısı", yer_id:"Anapa",
  kisiler:"Osman Paşa",
  d:"1828-29 Osmanlı-Rus Savaşı'nın açılış safhasında Anapa kuşatıldı ve kaledeki Osmanlı kuvvetleri Osman Paşa kumandasında 24 Haziran 1828'de Ruslara teslim oldu. Bu kez teslim kalıcı oldu: ertesi yıl imzalanan Edirne Antlaşması'yla (14 Eylül 1829) Anapa ve Kafkasya resmen Osmanlı hâkimiyetinden çıktı.",
  kaynak:"TDV `anapa` (200, gövdesi okundu): \"Osman Paşa 24 Haziran 1828'de Ruslar'a teslim oldu\" · \"1829 Edirne Antlaşması ile de Anapa ve Kafkasya Osmanlı hâkimiyetinden çıktı.\" (alıntı aynen alındı)",
  duygu:["😔"] },
{ taraflar: ["osmanli"], kimlik:"m-013931","toprak":true,  onem:3, dunya:2, bolge_onem:3, puan_s:"v2", kapsam:"ic", t:"1776-12-03", ic_not_takvim:"Jülyen 22 Kasım 1776 (Dubrovin T.1 №91) = Gregoryen 3 Aralık 1776 · EMRE KARARI #10 (KARARLAR-EMRE-1015): atlas günleri Gregoryen", k:"kayip", etiket:["savas","toprak-kayip","konu-askeri"], b:"Prozorovski Or Kapı'yı işgal etti — Rus kuvvetleri ilhaka kadar Orkapı'da kaldı", gun:"3 Aralık 1776 (Jülyen 22 Kasım)", yer:"Or Kapı (Perekop)", yer_id:"Or Kapı (Ferahkirman)", kisiler:"Aleksandr Prozorovski, Devlet Giray IV, Şâhin Giray", d:"Şâhin Giray'ı Kırım tahtına çıkarmak için yürüyen General Prozorovski Perekop hattına vardığında Devlet Giray, kaymakam ve Tatarlar şehirden çekilmişti; Prozorovski Or kalesini ve Perekop hattını savaşsız işgal etti. Ruslar Or Kapı'ya yerleşti ve Kırım'ın 1783 ilhakına kadar orada kaldı.", kaynak:"Dubrovin N. F., Присоединение Крыма к России T.1 (SPb 1885) №91 (Prozorovski'nin 28 Kasım 1776 raporu) · sahin-giray (TDV: '1776 Kasımında General Prozorovski, Orkapı’yı alıp Kırım’a girdi') · kirim (TDV: 'Ruslar Orkapı’da da yerleştiler')", ic_not_d:"KAYNAK-1015/G1 · KARAR-UYG-1015: Or Kapı isg 1776-12-03→1783-04-19 kırılmasının çekirdek maddesi (kuyruk kronoloji_kirim.js'te aynı olay).", duygu:["😔"] },
];
