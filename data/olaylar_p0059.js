// ============================================================================
// KRONOLOJİ — 1594 ÜÇ VOYVODALIK İSYANI (H-0003, paket 0052)
// ============================================================================
// Yazan: EKO-RIVAYET · 16 Eylül 2026 · koordinatör 1.MURAT
// Şartname: oturumlar/DALGA-0052.md §3 ("H-0003: üç voyvodalığın 1594 isyanı
// maddesi olaylar_p0059.js'e, yeni dosya, window.OLAYLAR_P0059")
//
// 🔴 AD ALANI (CLAUDE.md §7): bu dosya YALNIZ window.OLAYLAR_P0059 tanımlar.
//    index.html'e <script> satırının eklenmesi bu oturumun işi DEĞİL —
//    Oturum 0/koordinatöre tahtadan bildirildi (denetim/EKO-RIVAYET-0916.md).
//
// NEDEN BOŞLUK VARDI: Emre "üç voyvodalığın birden isyan başlatması maddesini
// göremedim" dedi (H-0003, görsel H-0003-1.png). olaylar_ek10.js'in kendi
// yorumu bunu doğruluyor: "BOŞLUK çıktı: 1593-07-01 ile 1596-06-20 arasında
// Erdel/Eflak/Boğdan'a dair tek madde yok" (satır 37, 189, 245). Yani boşluk
// önceden ÖLÇÜLMÜŞ ama madde hiç yazılmamış.
//
// KAYNAK: TDV eflak · TDV bogdan (ikisi de HTTP 200, gövde okundu, 16 Eylül
// 2026). Metin KOPYALANMADI, özetlendi.
//   TDV eflak: "13 Kasım 1594'te Eflak ve Boğdan'da Osmanlı yönetimine karşı
//   eş zamanlı ayaklanmalar başladı; Erdel'in de desteğiyle hareket Tuna'nın
//   ötesine taştı." · "1594 ortasında Tuna'nın kuzeyindeki üç voyvodalık
//   ortak hareket etmeyi kararlaştırdı."
//   TDV bogdan: Boğdan voyvodası Aron Tiran, Avusturya İmparatoru ve Papa
//   VIII. Clemens'in kurduğu Kutsal İttifak'a 1594'te katılıp Erdel
//   Prensliği'ne tâbi oldu.
// Mihai Viteazul'un (Eflak voyvodası, "Cesur Mihai") vergi yükünden doğan
// isyanı TDV'de ayrıca anılıyor; onun 1599-1600'de Erdel'i ve Boğdan'ı fiilen
// ele geçirmesi BAŞKA bir olay ve bu maddenin kapsamı DIŞINDA bırakıldı
// (ölçülemedi: TDV'nin bu ikinci safhaya verdiği tam gün — ayrı bir madde
// gerektirir, kaynak taraması burada YAPILMADI).
//
// YER: tek bir yerleşime bağlanamayan bölgesel bir ayaklanma. `yer_id` Eflak
// voyvodalığının merkezi Bükreş'e bağlandı (data/yerlesimler.js'te `ad:"Bükreş"`
// kaydı VAR — D061/D194'ün "yer_id eşleşmedi" tuzağına düşmemek için önceden
// doğrulandı). Bu bir yaklaşıklamadır: ayaklanma Eflak, Boğdan ve destek veren
// Erdel'i birlikte kapsıyordu, Bükreş yalnız en büyük ve simgesel merkez.
// ============================================================================
window.OLAYLAR_P0059 = [

{ taraflar: ["osmanli"], kimlik:"m-011865","toprak":false,  onem:4, dunya:2, bolge_onem:4, puan_s:"v2", tur:"isyan", kapsam:"ic", t:"1594-11-01", kesinlik:"ay", k:"isyan", etiket:["isyan","savas","siyaset","konu-isyan","konu-siyasi","konu-askeri"],
  b:"Eflak, Boğdan ve Erdel Osmanlı'ya karşı birlikte ayaklandı",
  gun:"Kasım 1594",
  yer:"Eflak ve Boğdan (Erdel'in desteğiyle)", yer_id:"Bükreş", odak_yer:["Bükreş","Hırsova (Hârșova)"],
  ic_not_gun:"PAKET-KRON3 13 Eylül 2026 (1.MURAT M-3870 hükmü): eski t 1594-11-13 ve gun '13 Kasım 1594' akademik kaynakta BULUNAMADI. History of Transylvania I (HoT) s.118 yalnız 'November' (PAKET-ISYAN okudu); TDV bogdan '1594 yılı sonlarında Yaş ve Bükreş'te … bütün Türk ve Rumlar öldürüldü'; Crăciun, Crisia LIII (2023) Eflak'ın Liga'ya sonbaharda katıldığını yazar, gün vermez. 13 Kasım yalnız Vikipedi ve popüler tarih sitelerinde (historia.ro vb.) geçiyor — KAYNAKSIZ, SİLİNDİ (§4). ⇒ t:1594-11-01 + kesinlik:'ay' (p0037 emsali). §4 pencere şartı: YYYY-01-01 maddeyi isyan taramasının Eflak/Boğdan penceresinden (isy-eflak-1594 · isy-bogdan-1594 f:1594-11-01, kesinlik ay) önceye atardı. data/savaslar.js'in iki ayaklanma kaydı da aynı güne çekildi.",
  kisiler:"Mihai Viteazul, Aron Tiran",
  d:"1594 ortasında Tuna'nın kuzeyindeki üç voyvodalık — Eflak, Boğdan ve Erdel — Osmanlı'ya karşı ortak hareket etmeyi kararlaştırdı. Boğdan voyvodası Aron Tiran, Avusturya İmparatoru ile Papa VIII. Clemens'in kurduğu Kutsal İttifak'a katılıp kendini Erdel Prensliği'ne tâbi kıldı; Eflak voyvodası Mihai Viteazul ağır vergi yükünden duyduğu hoşnutsuzlukla harekete katıldı. Kasım 1594'te Eflak ve Boğdan'da Osmanlı yönetimine karşı eş zamanlı ayaklanmalar başladı ve Erdel'in desteğiyle hareket Tuna'nın güneyine, Osmanlı topraklarına doğru taştı. Cesur Mihail Bükreş'te Osmanlı muhafız birliğini ve şehirdeki Levanten alacaklıları kılıçtan geçirdi; o kış Eflak kuvvetleri Yergöğü, İbrail, Hırsova ve Silistre'ye, Boğdan tarafında Aron Vodâ Bender'deki Osmanlı muhafızlarına saldırdı. TDV İslâm Ansiklopedisi'ne göre bu üçlü ittifak, aynı yıllarda süren Osmanlı-Habsburg Uzun Harbi'nin (1593-1606) kuzey cephesini açtı.",
  kaynak:"eflak · bogdan + History of Transylvania I (ed. B. Köpeczi, MTA Tarih Enstitüsü) s.118-119 (Kasım)", duygu:["⚔","🏛"] }

];
