// =====================================================================
// BİZANS (DOĞU ROMA) — KRONOLOJI · 1081-1204 ve 1261-1281 · dilim R4a (düzeltme turu)
// Dal roma-R4-1208-a. Kapsam dışı: 1204-1261 (başka makine) ve 1281 sonrası
// (data/kronoloji_bizans.js). Şema kronoloji_bizans.js ile aynı; `kimlik` yok
// (araç verir: node arac/kronoloji_kimlik.js ver --yaz).
//
// Dilimin çoğu atlasta ZATEN VAR (kronoloji_cok_once1281_anadolu.js,
// olaylar_ortacag_bizans_balkan.js vb.); bu dosya yalnız TDV gövdesinden okunmuş,
// atlasta olmayan maddeleri taşır. Kaynak: TDV «Bizans», «Haçlılar», «İstanbul»,
// «II. Kılıçarslan» gövdeleri OKUNDU (8 Aralık 2026). Akademik kaynaklar (Treadgold,
// Angold, Khoniates, Anna Komnene, Cambridge Medieval History) OKUNMADI; dayanak değil.
// Önceki sürümdeki Vikipedi/arama özetli günlü maddeler kaynak kuralı gereği silindi.
// =====================================================================
window.KRONOLOJI_BIZANS_R4A = [

{ t:"1096-08-01", kesinlik:"gun", b:"Pierre l'Ermite'in halk ordusu İstanbul'a ulaştı", tur:"siyaset",
  onem:3, dunya:3, kapsam:"dis", etiket:["savas","konu-siyasi"], yer_id:"İstanbul",
  d:"Haçlı seferinin ilk dalgası olan düzensiz halk kalabalığı İstanbul'a vardı. Aleksios bu kalabalığı kısa sürede Anadolu yakasına geçirdi; ordu Selçukluların elinde yok oldu.",
  kaynak:"TDV «Haçlılar» (okundu): «1 Ağustos 1096'da İstanbul'a ulaştı»" },

{ t:"1096-12-23", kesinlik:"gun", b:"Godefroi de Bouillon İstanbul'a geldi", tur:"siyaset",
  onem:4, dunya:4, kapsam:"dis", etiket:["savas","konu-siyasi","konu-diplomasi"], yer_id:"İstanbul",
  d:"Lorraine Haçlılarının başı Godefroi de Bouillon kış başında İstanbul'a ulaştı.",
  kaynak:"TDV «Haçlılar» (okundu): «23 Aralık'ta gelen Lorraineli Fransızlar'ın reisi Godefroi de Bouillon»" },

{ t:"1143-01-01", kesinlik:"yil", gun:"(yıl)", b:"Manuel Komnenos tahta çıktı", tur:"hukumdar",
  onem:4, dunya:2, kapsam:"dis", etiket:["siyaset","konu-kisiler","konu-hanedan"], yer_id:"İstanbul",
  d:"II. Ioannes'in ardından Manuel imparator oldu. Otuz yıl süren saltanatı Komnenos devrinin zirvesi ve Miryokefalon yenilgisinin dönemidir.",
  kaynak:"TDV «Bizans» (okundu): «Manuel Komnenos devrinde (1143-1180)»" },

{ t:"1195-01-01", kesinlik:"yil", gun:"(yıl)", b:"III. Aleksios kardeşi II. Isaakios'u devirdi", tur:"hukumdar",
  onem:4, dunya:3, kapsam:"ic", etiket:["siyaset","konu-kisiler","konu-hanedan"], yer_id:"İstanbul",
  d:"II. Isaakios, kardeşi III. Aleksios Angelos tarafından tahttan indirildi. Devrilen imparatorun oğlunun Batı'dan yardım araması IV. Haçlı Seferi'nin İstanbul'a yönelmesinin siyasi nedenidir.",
  kaynak:"TDV «Bizans» (okundu): «Kardeşi III. Aleksios Angelos (1195-1203) tarafından saltanatına son verilen»" },

{ t:"1203-06-24", kesinlik:"gun", b:"IV. Haçlı Seferi donanması İstanbul önüne geldi", tur:"savas",
  onem:4, dunya:3, kapsam:"dis", etiket:["savas","konu-askeri"], yer_id:"İstanbul",
  d:"Boniface de Montferrat kumandasındaki Haçlı donanması İstanbul'un önüne demirledi. Bu, Haçlıların 17 Temmuz'da şehre girip II. Isaakios'u tahta çıkarmasından önceki ilk aşamadır.",
  ic_not:"Çift TDV: «İstanbul» ve «Haçlılar» maddeleri aynı günü (24 Haziran 1203) verir.",
  kaynak:"TDV «İstanbul» (okundu): «Haçlı donanması İstanbul'a geldi (24 Haziran 1203)» · TDV «Haçlılar» (okundu): «24 Haziran 1203'te İstanbul önlerine geldi»" },

{ t:"1267-01-01", kesinlik:"yil", gun:"(yıl)", b:"Cenevizliler Galata'ya yerleştirildi", tur:"ekonomi",
  onem:4, dunya:2, kapsam:"dis", etiket:["siyaset","konu-ekonomi"], yer_id:"İstanbul",
  d:"VIII. Mihail Cenevizlilere Haliç'in karşı yakasındaki Galata'da koloni kurma izni verdi. Koloni sonraki yüzyılda başkentin ticaretini elinde tutan bir merkeze dönüştü.",
  kaynak:"TDV «Bizans» (okundu): «Galata'da bir koloni kurmalarına izin verdi (1267)»" },

];
