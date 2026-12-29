// =====================================================================
// PAKET 0057 — P09-ISGAL1919 (14 Eylül 2026, 1.MURAT sevki,
// denetim/PAKET-SINIF2-0914.md "### P09")
// Oturum: P09-ISGAL1919 · rapor denetim/P09-ISGAL1919-0914.md
//
// KALEMLER (Emre parti-emrelic-0039)
//   H-0003  Yunan ilerleyişi ve Türk kurtarışı gün be gün (1919-1922)
//   H-0004  doğu/güney cephesi: İtalyan gelişi-gidişi · İngiliz · Rus (Batum, Nahçıvan)
//   H-0005  işgal taraması — yerleşim `isg:` inişleri denetim/YAMA-ISGAL1919-0914.json'da
//           (yerlesimler.js KİLİTLİ; bu maddeler o yamanın kırılma günlerini karşılar)
//
// KAYNAK: hepsi TDV, gövdeleri okundu (denetim/ARAC-A6A-TDV-0913.py ile çekildi):
//   izmir · manisa · aydin · bursa · usak · kutahya · afyonkarahisar · eskisehir ·
//   bilecik · alasehir · izmit · adapazari · isparta · mugla · bodrum · kirklareli ·
//   tekirdag · edirne · batum · nahcivan · milli-mucadele · sevr-antlasmasi
//   Ölü (302) ölçülen: sakarya-meydan-muharebesi · buyuk-taarruz · kutahya-eskisehir-
//   muharebeleri · inonu-muharebeleri · ayvalik · bandirma · soke · kusadasi · marmaris ·
//   fethiye · odemis · nazilli · salihli · simav · edremit · yunan-isgali · trakya
//   Atlas dönemleri DAYANAK DEĞİLDİR (§4). Kaynağın gün vermediği yerde gün yazılmadı.
//
// ETİKET: işgal maddeleri `toprak-kazanc`/`toprak-kaybi` TAŞIMAZ — haritadaki değişim
//   taban sahipliği değil `isg:` örtüsüdür (taralı desen). Değişmez 2t'yi şişirmez.
//
// 🔴 D147 HER GÜN İÇİN ÖNCEDEN ÖLÇÜLDÜ (denetim/ARAC-A3-KIRILMA-0913.py ③):
//   25 günün 22'sinde sahte kapanış 0. 1921-06-28 · 1921-07-05 · 1921-07-20 ±30
//   gününde 1921-07-11 Moğolistan (cin-cumhuriyeti → mogolistan, 12 nokta) maddesiz
//   kırılması var; bu maddeler onu "maddeli" gösterir. O kırılma 2s KAPSAM DIŞI
//   kovasındadır (Osmanlı küresine >2014 km) — AÇIK borç gizlenmez; rapor ediliyor.
// AD ALANI (§7): data/olaylar_p0057.js → window.OLAYLAR_P0057
// 🔴 index.html satırı BAĞLI DEĞİL — koordinatör bağlar (D099). denetle.py
//   olaylar*.js glob'uyla okur, Değişmez 2 evrenine BUGÜN girer.
// =====================================================================

window.OLAYLAR_P0057 = [

// ── 1919 ───────────────────────────────────────────────────────────
{ taraflar: ["osmanli"], kimlik:"m-017438","toprak":true,  onem:3, dunya:1, bolge_onem:2, puan_s:"v2", kapsam:"ic", t:"1919-01-23", k:"kayip", etiket:["isgal","konu-askeri"],
  b:"Eskişehir'in İngilizlerce işgali",
  gun:"23 Ocak 1919",
  yer:"Eskişehir", yer_id:"Eskişehir", kisiler:"",
  d:"Mondros Mütarekesi'nin ardından İtilaf devletleri Anadolu'nun demiryolu kavşaklarını denetim altına almaya başladı. TDV'nin Eskişehir maddesine göre şehir 23 Ocak 1919'da İngilizler tarafından işgal edildi. İngiliz birlikleri Eskişehir'i 20 Mart 1920'de boşalttı.",
  kaynak:"eskisehir" },

{ taraflar: ["osmanli"], kimlik:"m-017461","toprak":true,  onem:3, dunya:2, bolge_onem:3, puan_s:"v2", kapsam:"ic", t:"1919-05-11", k:"kayip", etiket:["isgal","konu-askeri","konu-diplomasi"],
  b:"İtalyanların Güneybatı Anadolu kıyılarına çıkışı — Marmaris, Bodrum, Kuşadası",
  gun:"5-13 Mayıs 1919",
  ic_not_gun:"Madde günü Bodrum'un işgal günüdür (TDV bodrum: 11 Mayıs 1919). Marmaris 5 Mayıs ve Kuşadası 13 Mayıs günleri TDV sevr-antlasmasi. Üç yerin İtalyan tahliye günü bu kaynaklarda YOK — yerleşim isg dönemleri yazılmadı (YAMA-ISGAL1919 KARAR kovası).",
  yer:"Bodrum, Marmaris, Kuşadası, Fethiye", yer_id:"Bodrum", kisiler:"",
  d:"Paris Barış Konferansı'nda müttefiklerinin Yunan yanlısı tutumunu protesto ederek konferanstan çekilen İtalya, Antalya'dan sonra güneybatı kıyılarına asker çıkardı. TDV'ye göre 5 Mayıs'ta Marmaris, 11 Mayıs'ta Bodrum, 13 Mayıs'ta Kuşadası İtalyan işgaline uğradı. Aynı günlerde Yunanlılar da Fethiye'ye çıktı; iki devletin Batı Anadolu üzerindeki rekabeti İzmir'in işgaline giden yolu hazırladı.",
  kaynak:"bodrum · sevr-antlasmasi" },

{ taraflar: ["osmanli"], kimlik:"m-017465","toprak":true,  onem:3, dunya:1, bolge_onem:3, puan_s:"v2", kapsam:"ic", t:"1919-05-26", k:"kayip", etiket:["isgal","konu-askeri"],
  b:"Yunan kuvvetlerinin Manisa ve Aydın'a girişi",
  gun:"26-27 Mayıs 1919",
  ic_not_gun:"Manisa 26 Mayıs (TDV manisa), Aydın 27 Mayıs (TDV aydin). Atlas Aydın'ı İzmir'le aynı gün (1919-05-15) Yunan gösteriyordu — yerleşim düzeltmesi YAMA-ISGAL1919'da.",
  yer:"Manisa, Aydın", yer_id:"Manisa", kisiler:"",
  d:"İzmir'e 15 Mayıs'ta çıkan Yunan ordusu kısa sürede iç kesimlere yayıldı. TDV'nin Manisa maddesine göre Yunan kuvvetleri 26 Mayıs 1919'da şehre girdi; Aydın maddesine göre Aydın ertesi gün, 27 Mayıs'ta işgal edildi. Manisa işgali 1922 Eylülüne kadar sürecekti.",
  kaynak:"manisa · aydin" },

{ taraflar: ["osmanli"], kimlik:"m-017473","toprak":true,  onem:2, dunya:1, bolge_onem:1, puan_s:"v2", kapsam:"ic", t:"1919-06-28", k:"kayip", etiket:["isgal","konu-askeri"],
  b:"Burdur'un İtalyan işgali — Isparta'ya yönelen bölüğün geri çekilişi",
  gun:"28 Haziran 1919",
  ic_not_gun:"Gün TDV isparta (paragraf 1919 olaylarını anlatıyor: 20 Haziran 1919 mitingi → 28 Haziran Burdur). TDV burdur işgali yalnız '1919-1921' diye yıl aralığıyla veriyor; tahliye günü yok.",
  yer:"Burdur, Isparta", yer_id:"Burdur", kisiler:"",
  d:"Antalya'yı işgal eden İtalyanlar iç bölgelere doğru ilerledi. TDV'nin Isparta maddesine göre İtalyan birlikleri 28 Haziran'da Burdur'u işgal etti ve 15 Ağustos'ta bir bölük askerle Isparta'ya yöneldi. Isparta halkının silahları teslim teklifini reddedip direneceğini bildirmesi üzerine İtalyanlar ertesi gün geri çekildi.",
  kaynak:"isparta · burdur" },

{ taraflar: ["osmanli"], kimlik:"m-017475","toprak":true,  onem:2, dunya:1, bolge_onem:1, puan_s:"v2", tur:"savas", kapsam:"ic", t:"1919-06-30", k:"savas", etiket:["savas","kurtulus","isgal","konu-askeri"],
  b:"Aydın'ın kısa süreli kurtarılışı ve 4 Temmuz'da yeniden işgali",
  gun:"30 Haziran – 4 Temmuz 1919",
  yer:"Aydın", yer_id:"Aydın", kisiler:"",
  d:"Yunan işgaline karşı Ödemiş, Nazilli ve Aydın çevresinde millî kuvvetler teşkilatlandı. TDV'nin Aydın maddesine göre 27 Mayıs 1919'da işgal edilen şehir 30 Haziran'da kısa bir süre için kurtarıldı, ancak 4 Temmuz'da yeniden Yunan işgaline uğradı. Şehir bundan sonra 7 Eylül 1922'ye kadar işgal altında kaldı.",
  kaynak:"aydin · milli-mucadele" },

{ taraflar: ["osmanli"], kimlik:"m-017483","toprak":true,  onem:2, dunya:1, bolge_onem:1, puan_s:"v2", kapsam:"ic", t:"1919-07-23", k:"kayip", etiket:["isgal","konu-askeri"],
  b:"Muğla'nın İtalyan işgali",
  gun:"23 Temmuz 1919",
  yer:"Muğla", yer_id:"Muğla", kisiler:"",
  d:"İtalya, güneybatı kıyılarındaki işgalini iç kesimlere doğru genişletti. TDV'nin Muğla maddesine göre şehir 23 Temmuz 1919'da İtalyan işgaline uğradı. Muğla'nın işgali 5 Temmuz 1921'e kadar sürdü.",
  kaynak:"mugla" },

// ── 1920 ───────────────────────────────────────────────────────────
{ taraflar: ["osmanli"], kimlik:"m-017536","toprak":true,  onem:2, dunya:1, bolge_onem:1, puan_s:"v2", kapsam:"ic", t:"1920-03-20", k:"siyaset", etiket:["isgal","konu-askeri"],
  b:"İngilizlerin Eskişehir'i boşaltması",
  gun:"20 Mart 1920",
  yer:"Eskişehir", yer_id:"Eskişehir", kisiler:"",
  d:"Ocak 1919'dan beri İngiliz işgalinde bulunan Eskişehir, TDV'nin Eskişehir maddesine göre 20 Mart 1920'de İngilizler tarafından boşaltıldı. Şehir birkaç ay sonra, Haziran 1920'de, TBMM'nin kurduğu Garp Cephesi'nin merkezi oldu.",
  kaynak:"eskisehir" },

{ taraflar: ["osmanli"], kimlik:"m-017560","toprak":true,  onem:4, dunya:2, bolge_onem:3, puan_s:"v2", tur:"savas", kapsam:"ic", t:"1920-06-22", k:"savas", etiket:["savas","isgal","konu-askeri"],
  b:"Yunan yaz taarruzu — Akhisar, Soma, Balıkesir ve Alaşehir'in işgali",
  gun:"22 Haziran – 3 Temmuz 1920",
  ic_not_gun:"Taarruzun başlangıç günü ve Alaşehir (26 Haziran) · Nazilli (3 Temmuz) günleri TDV milli-mucadele; Alaşehir'in 26 Haziran 1920 günü TDV alasehir ile de örtüşüyor. Akhisar, Kırkağaç, Soma ve Balıkesir'in tek tek işgal günleri TDV'de YOK (yalnız sıra veriliyor).",
  yer:"Akhisar, Kırkağaç, Soma, Balıkesir, Alaşehir, Nazilli", yer_id:"Balıkesir", kisiler:"",
  d:"Müttefiklerin Yunan ordusuna Milne hattını aşarak ilerleme izni vermesiyle Batı Anadolu'da büyük bir Yunan taarruzu başladı. TDV'nin Millî Mücadele maddesine göre 22 Haziran'da üç koldan harekete geçen Yunan birlikleri Akhisar, Kırkağaç, Soma ve Balıkesir'i ele geçirdi. Güneyde 26 Haziran'da Alaşehir, 3 Temmuz'da Nazilli işgal edildi.",
  kaynak:"milli-mucadele · alasehir" },

{ taraflar: ["osmanli"], kimlik:"m-017567","toprak":true,  onem:3, dunya:1, bolge_onem:2, puan_s:"v2", kapsam:"ic", t:"1920-07-08", k:"kayip", etiket:["isgal","konu-askeri"],
  b:"Bursa'nın Yunan işgali",
  gun:"8 Temmuz 1920",
  yer:"Bursa", yer_id:"Bursa", kisiler:"",
  d:"Yaz taarruzunun kuzey kolu Balıkesir'den sonra Marmara'ya yöneldi. TDV'nin Bursa ve Millî Mücadele maddelerine göre Bursa 8 Temmuz 1920'de Yunan işgaline uğradı. İlk Osmanlı hükümdarlarının türbelerine yapılan saygısızlıklar ülke çapında büyük tepki doğurdu.",
  kaynak:"bursa · milli-mucadele" },

{ taraflar: ["osmanli"], kimlik:"m-017571","toprak":true,  onem:4, dunya:2, bolge_onem:3, puan_s:"v2", kapsam:"ic", t:"1920-07-20", k:"kayip", etiket:["isgal","konu-askeri"],
  b:"Yunan ordusunun Doğu Trakya'yı işgali — Edirne ve Kırklareli",
  gun:"20-26 Temmuz 1920",
  ic_not_gun:"20 Temmuz TDV milli-mucadele ('bütün Trakya'). Kırklareli 26 Temmuz 1920 TDV kirklareli; Edirne yalnız 'Temmuz 1920' TDV edirne. 🔴 ÇELİŞKİ: TDV tekirdag Yunanlıların Tekirdağ'a girişini 20 HAZİRAN 1920 diye veriyor — Tekirdağ isg dönemi yazılmadı, koordinatöre soruldu.",
  yer:"Edirne, Kırklareli, Tekirdağ", yer_id:"Edirne", odak_yer:["Edirne","Tekirdağ"], kisiler:"",
  d:"Yunanistan, Sevr Antlaşması imzalanmadan önce Doğu Trakya'yı da fiilen ele geçirmeye girişti. TDV'nin Millî Mücadele maddesine göre Yunan ordusu 20 Temmuz'da bütün Trakya'yı ele geçirdi; bu gelişme İstanbul'da padişahı iki gün sonra Saltanat Şûrası'nı toplamaya yöneltti. Kırklareli 26 Temmuz'da işgale uğradı, Edirne de aynı ay Yunan idaresine girdi.",
  kaynak:"milli-mucadele · kirklareli · edirne" },

{ kimlik:"m-017576","toprak":true,  onem:3, dunya:2, bolge_onem:3, puan_s:"v2", kapsam:"dis", bolge:3, t:"1920-07-28", k:"siyaset", etiket:["isgal","konu-askeri","konu-siyasi"],
  b:"Kızılordu'nun Nahçıvan'a girişi",
  gun:"28 Temmuz 1920",
  yer:"Nahçıvan", yer_id:"Nahçıvan", kisiler:"",
  d:"1919 başlarında bölgeye giren İngilizler Aras Cumhuriyeti'ni feshetmiş, aynı yılın yazında Nahçıvan'dan ayrılmıştı. TDV'nin Nahçıvan maddesine göre Kızılordu 28 Temmuz 1920'de Nahçıvan'a girerek yönetimi komünistlere verdi ve Nahçıvan Sovyet Sosyalist Cumhuriyeti kuruldu. Bölgenin statüsü 1921'de Kars'ta imzalanan antlaşmayla Azerbaycan'a bağlı özerk bir birim olarak belirlendi.",
  kaynak:"nahcivan" },

{ taraflar: ["osmanli"], kimlik:"m-017584","toprak":true,  onem:3, dunya:1, bolge_onem:1, puan_s:"v2", kapsam:"ic", t:"1920-08-29", k:"kayip", etiket:["isgal","konu-askeri"],
  b:"Uşak'ın Yunan işgali",
  gun:"29 Ağustos 1920",
  yer:"Uşak, Gediz", yer_id:"Uşak", kisiler:"",
  d:"Yunan ordusu, Ankara'nın tanımadığı Sevr Antlaşması'nı kabul ettirmek amacıyla ilerleyişini sürdürdü. TDV'nin Uşak ve Millî Mücadele maddelerine göre Gediz'den sonra 29 Ağustos 1920'de Uşak da işgal edildi. Mustafa Kemal Paşa şehirdeki Kuvâ-yi Milliye birliklerini bu işgalden yaklaşık bir ay önce denetlemişti.",
  kaynak:"usak · milli-mucadele" },

{ taraflar: ["osmanli"], kimlik:"m-017597","toprak":true,  onem:2, dunya:1, bolge_onem:1, puan_s:"v2", kapsam:"ic", t:"1920-10-25", k:"kayip", etiket:["isgal","konu-askeri"],
  b:"İnegöl ve Yenişehir'in Yunan işgali",
  gun:"25 Ekim 1920",
  yer:"İnegöl, Yenişehir", yer_id:"İnegöl", kisiler:"",
  d:"Bursa'daki Yunan birlikleri doğuya, Eskişehir yönüne doğru ilerlemeye başladı. TDV'nin Millî Mücadele maddesine göre 25 Ekim 1920'de İnegöl ve Yenişehir ele geçirildi. Yunan ilerleyişinin milis güçleriyle durdurulamayacağı anlaşılınca batı cephesi düzenli ordu esasına göre yeniden örgütlendi.",
  kaynak:"milli-mucadele" },

// ── 1921 ───────────────────────────────────────────────────────────
{ taraflar: ["osmanli"], kimlik:"m-017634","toprak":true,  onem:3, dunya:1, bolge_onem:3, puan_s:"v2", tur:"savas", kapsam:"ic", t:"1921-03-23", k:"savas", etiket:["savas","isgal","konu-askeri"],
  b:"Yunan ordusunun ikinci taarruzu — Bilecik, Afyon ve Adapazarı'nın işgali",
  gun:"23-25 Mart 1921",
  ic_not_gun:"23 Mart TDV milli-mucadele (Bilecik ve Afyon); Adapazarı 25 Mart 1921 TDV adapazari. 🔴 TDV bilecik bu Mart işgalini SAYMIYOR (8 Ocak · 13 Temmuz · 22 Temmuz 1921) — iki madde ayrışıyor, Bilecik'in 1921 ilk yarısı yerleşime yazılmadı.",
  yer:"Bilecik, Afyon, Adapazarı", yer_id:"Karahisâr-ı Sâhib (Afyon)", kisiler:"",
  d:"Birinci İnönü yenilgisinden sonra İzmir'e yeni kuvvetler çıkaran Yunan ordusu, Londra Konferansı'nın tanıdığı süre dolmadan yeniden taarruza geçti. TDV'nin Millî Mücadele maddesine göre Yunanlılar 23 Mart'ta Bilecik ve Afyon'u işgal etti. Kuzeyde Adapazarı da 25 Mart'ta Yunan işgaline uğradı.",
  kaynak:"milli-mucadele · adapazari" },

{ taraflar: ["osmanli"], kimlik:"m-017635","toprak":true,  onem:3, dunya:1, bolge_onem:3, puan_s:"v2", kapsam:"ic", t:"1921-03-28", k:"siyaset", etiket:["diplomasi","konu-askeri","konu-diplomasi"],
  b:"Türk kuvvetlerinin Batum'u boşaltması",
  gun:"28 Mart 1921",
  yer:"Batum", yer_id:"Batum", kisiler:"",
  d:"İngilizler Temmuz 1920'de Kafkasya'dan çekilirken Batum'u boşaltmış, şehre Gürcistan hükümeti el koymuştu. TDV'nin Batum maddesine göre 16 Mart 1921'de Sovyet Rusya ile imzalanan Moskova Antlaşması Batum'u Gürcistan'a bıraktı. Türk kuvvetleri şehri 28 Mart 1921'de boşalttı ve Batum, Gürcistan içinde kurulan Özerk Acara Cumhuriyeti'nin merkezi oldu.",
  kaynak:"batum" },

{ taraflar: ["osmanli"], kimlik:"m-017638","toprak":true,  onem:3, dunya:1, bolge_onem:2, puan_s:"v2", tur:"savas", kapsam:"ic", t:"1921-04-07", k:"savas", etiket:["savas","kurtulus","konu-askeri"],
  b:"Afyon'un geri alınışı — Aslıhanlar muharebeleri",
  gun:"7 Nisan 1921",
  yer:"Afyon, Aslıhanlar", yer_id:"Karahisâr-ı Sâhib (Afyon)", kisiler:"",
  ic_not_ham_d:"İkinci İnönü'de 1 Nisan'da durdurulan Yunan taarruzunun ardından güney cephesinde Afyon 7 Nisan'da geri alındı. TDV'nin Millî Mücadele maddesi bunu 'Aslıhanlar’da ağır yenilgiye uğratılarak 7 Nisan’da Afyon geri alındı' diye özetler; ancak askerî tarih çalışmaları Aslıhanlar-Dumlupınar çarpışmalarını Afyon'un boşaltılmasından sonra, 8-15 Nisan arasına koyar ve taktik üstünlüğün Yunan tarafında kaldığını yazar — iki anlatım birbirini tutmaz, ikisi de verildi. İnönü zaferi başta İstanbul olmak üzere bütün ülkede mitinglerle kutlandı.", d:"İkinci İnönü'de 1 Nisan'da durdurulan Yunan taarruzunun ardından güney cephesinde Afyon 7 Nisan'da geri alındı. TDV'nin Millî Mücadele maddesi bunu 'Aslıhanlar’da ağır yenilgiye uğratılarak 7 Nisan’da Afyon geri alındı' diye özetler; ancak askerî tarih çalışmaları Aslıhanlar-Dumlupınar çarpışmalarını Afyon'un boşaltılmasından sonra, 8-15 Nisan arasına koyar ve taktik üstünlüğün Yunan tarafında kaldığını yazar — iki anlatım birbirini tutmuyor. İnönü zaferi başta İstanbul olmak üzere bütün ülkede mitinglerle kutlandı.",
  kaynak:"milli-mucadele (TDV) · Uca (DergiPark article-file/1677265; Türk İstiklal Harbi 1966 s. 534, 574'e dayanarak Aslıhanlar 8-12, Dumlupınar 13-15 Nisan) · Kaya (DergiPark article-file/403536; Afyon tahliyesi, ATASE 1999)", ic_not_d:"KUTU-H1-1015: eski başlık 'Aslıhanlar'da Yunan yenilgisi' TDV'nin nedensellik cümlesini izliyordu; akademik kaynaklarla çelişki (KUTU-G2 tespiti) başlık ve metinde beyan edildi. Gün (7 Nisan, Afyon) TDV ile aynı, değişmedi." },

{ taraflar: ["osmanli"], kimlik:"m-017645","toprak":true,  onem:3, dunya:1, bolge_onem:2, puan_s:"v2", kapsam:"ic", t:"1921-06-28", k:"kazanc", etiket:["savas","kurtulus","konu-askeri"],
  b:"İzmit'in kurtuluşu — Adapazarı'nın ardından",
  gun:"28 Haziran 1921",
  ic_not_gun:"İzmit TDV izmit (6 Temmuz 1920'de önce İngiliz, sonra Yunan işgali; İngiliz→Yunan devir günü TDV'de YOK). Adapazarı'nın geri alınışı 21 Haziran 1921 TDV adapazari. D147: ±30 günde 1921-07-11 Moğolistan kırılması (2s KAPSAM DIŞI) bu maddeyle eşleşir.",
  yer:"İzmit, Adapazarı", yer_id:"İzmit", kisiler:"",
  d:"Mart 1921'de Yunan işgaline uğrayan Adapazarı, TDV'nin Adapazarı maddesine göre 21 Haziran'da geri alındı. TDV'nin İzmit maddesine göre 6 Temmuz 1920'de önce İngilizler, ardından Yunanlılar tarafından işgal edilen İzmit de 28 Haziran 1921'de kurtarıldı. Yunanlılar şehri terk ederken çarşı kesimini yaktı.",
  kaynak:"izmit · adapazari" },

{ taraflar: ["osmanli"], kimlik:"m-017646","toprak":true,  onem:2, dunya:1, bolge_onem:1, puan_s:"v2", kapsam:"ic", t:"1921-07-05", k:"kazanc", etiket:["kurtulus","isgal","konu-askeri"],
  b:"Muğla'nın İtalyan işgalinden kurtuluşu",
  gun:"5 Temmuz 1921",
  ic_not_gun:"D147: ±30 günde 1921-07-11 Moğolistan kırılması (2s KAPSAM DIŞI) bu maddeyle eşleşir.",
  yer:"Muğla", yer_id:"Muğla", kisiler:"",
  d:"İtalya, Anadolu'daki işgal bölgesinden 1921 yazında çekilmeye başladı; Antalya'nın boşaltılması 1 Haziran'da başlamıştı. TDV'nin Muğla maddesine göre 23 Temmuz 1919'dan beri İtalyan işgalinde bulunan Muğla 5 Temmuz 1921'de kurtarıldı.",
  kaynak:"mugla" },

{ taraflar: ["osmanli"], kimlik:"m-017647","toprak":true,  onem:4, dunya:1, bolge_onem:3, puan_s:"v2", kapsam:"ic", t:"1921-07-20", k:"kayip", etiket:["savas","isgal","konu-askeri"],
  b:"Eskişehir'in boşaltılması — Yunan ordusu Eskişehir, Kütahya ve Bilecik'e girdi",
  gun:"20-22 Temmuz 1921",
  ic_not_gun:"Eskişehir 20 Temmuz TDV eskisehir; Kütahya 21 Temmuz TDV kutahya; Bilecik 22 Temmuz TDV bilecik (üçüncü işgal). Afyon'un bu yazdaki işgal günü okunan TDV maddelerinde YOK. D147: ±30 günde 1921-07-11 Moğolistan kırılması (2s KAPSAM DIŞI) bu maddeyle eşleşir.",
  yer:"Eskişehir, Kütahya, Bilecik", yer_id:"Eskişehir", kisiler:"Mustafa Kemal Paşa",
  d:"Kütahya-Eskişehir savaşlarında hazırlıksız yakalanan Türk ordusu, Mustafa Kemal Paşa'nın emriyle Sakarya'nın doğusuna çekildi. TDV maddelerine göre Yunanlılar 20 Temmuz 1921'de Eskişehir'e, 21 Temmuz'da Kütahya'ya, 22 Temmuz'da Bilecik'e girdi. Yunan Kralı Konstantinos 28 Temmuz'da Kütahya'da savaş konseyine başkanlık etti ve ordu Ankara yönünde taarruza hazırlandı.",
  kaynak:"eskisehir · kutahya · bilecik · milli-mucadele" },

// ── 1922 — BÜYÜK TAARRUZ GÜN GÜN ───────────────────────────────────
{ taraflar: ["osmanli"], kimlik:"m-017703","toprak":false,  onem:5, dunya:2, bolge_onem:4, puan_s:"v2", tur:"savas", kapsam:"ic", t:"1922-08-26", k:"savas", etiket:["savas","konu-askeri"],
  b:"Büyük Taarruz başladı",
  gun:"26 Ağustos 1922",
  yer:"Afyon, Kocatepe", yer_id:"Karahisâr-ı Sâhib (Afyon)", kisiler:"Mustafa Kemal Paşa",
  d:"Sakarya'dan sonra bir yıl süren hazırlığın ardından Türk ordusu Afyon cephesinde genel taarruza geçti. TDV'nin Millî Mücadele ve Kütahya maddelerine göre Büyük Taarruz 26 Ağustos 1922 sabahı Afyon'dan başladı ve Yunan ordusunun direnişi kısa sürede kırıldı.",
  kaynak:"milli-mucadele · kutahya · usak" },

{ taraflar: ["osmanli"], kimlik:"m-017704","toprak":true,  onem:3, dunya:1, bolge_onem:2, puan_s:"v2", kapsam:"ic", t:"1922-08-27", k:"kazanc", etiket:["savas","kurtulus","konu-askeri"],
  b:"Afyon'un kurtuluşu",
  gun:"27 Ağustos 1922",
  yer:"Afyon", yer_id:"Karahisâr-ı Sâhib (Afyon)", kisiler:"Mustafa Kemal Paşa",
  d:"Taarruzun ikinci gününde Yunan cephesi Afyon önlerinde yarıldı. TDV'nin Afyonkarahisar maddesine göre bizzat Atatürk'ün kumanda ettiği Büyük Taarruz sonunda Yunan kuvvetleri bozguna uğratıldı ve şehir 27 Ağustos 1922'de kurtarıldı. Bu gün Afyon'un kurtuluş günü olarak kutlanır.",
  kaynak:"afyonkarahisar" },

{ taraflar: ["osmanli"], kimlik:"m-017705","toprak":true,  onem:5, dunya:2, bolge_onem:4, puan_s:"v2", tur:"savas", kapsam:"ic", t:"1922-08-30", k:"savas", etiket:["savas","kurtulus","konu-askeri"],
  b:"Başkumandanlık Meydan Muharebesi — Kütahya'nın kurtuluşu",
  gun:"30 Ağustos 1922",
  yer:"Dumlupınar, Kütahya", yer_id:"Kütahya", kisiler:"Mustafa Kemal Paşa",
  d:"Yunan ordusunun ana kuvvetleri Afyon ile Dumlupınar arasında kuşatıldı. TDV'nin Millî Mücadele maddesine göre kuşatma harekâtı 30 Ağustos'ta Başkumandan Mustafa Kemal Paşa'nın bizzat yönettiği Başkumandanlık Muharebesi ile tamamlandı. TDV'nin Kütahya maddesine göre aynı gün bir süvari tümeni, çekilen Yunan kuvvetlerinin yakıp yıktığı Kütahya'yı kurtardı.",
  kaynak:"milli-mucadele · kutahya" },

{ taraflar: ["osmanli"], kimlik:"m-017706","toprak":true,  onem:3, dunya:1, bolge_onem:2, puan_s:"v2", kapsam:"ic", t:"1922-09-01", k:"kazanc", etiket:["savas","kurtulus","konu-askeri"],
  b:"Uşak'ın kurtuluşu",
  gun:"1 Eylül 1922",
  yer:"Uşak", yer_id:"Uşak", kisiler:"",
  d:"Başkumandanlık Muharebesi'nden sonra Yunan ordusunun artıkları batıya, İzmir yönüne çekildi. TDV'nin Uşak maddesine göre 29 Ağustos 1920'den beri işgalde bulunan Uşak, millî kuvvetlerin şehre girişiyle 1 Eylül 1922'de kurtuldu. Çekilen işgal kuvvetlerinin çıkardığı yangında şehrin yaklaşık dörtte üçü yandı.",
  kaynak:"usak" },

{ taraflar: ["osmanli"], kimlik:"m-017707","toprak":true,  onem:3, dunya:1, bolge_onem:2, puan_s:"v2", kapsam:"ic", t:"1922-09-02", k:"kazanc", etiket:["savas","kurtulus","konu-askeri"],
  b:"Eskişehir'in kurtuluşu",
  gun:"2 Eylül 1922",
  yer:"Eskişehir", yer_id:"Eskişehir", kisiler:"",
  d:"Büyük Taarruz'un kuzey kanadında Yunan kuvvetleri Eskişehir'i de bırakmak zorunda kaldı. TDV'nin Eskişehir maddesine göre 20 Temmuz 1921'den beri işgal altındaki şehir 30 Ağustos zaferinin ardından 2 Eylül 1922'de kurtarıldı. On üç aylık işgal sonunda çarşı kesimi yakılmış, şehir yarı yarıya harap olmuştu.",
  kaynak:"eskisehir" },

{ taraflar: ["osmanli"], kimlik:"m-017708","toprak":true,  onem:2, dunya:1, bolge_onem:1, puan_s:"v2", kapsam:"ic", t:"1922-09-06", k:"kazanc", etiket:["savas","kurtulus","konu-askeri"],
  b:"Bilecik'in kurtuluşu",
  gun:"6 Eylül 1922",
  yer:"Bilecik", yer_id:"Bilecik", kisiler:"",
  d:"TDV'nin Bilecik maddesine göre şehir Millî Mücadele sırasında üç kez Yunan işgaline uğradı; 22 Temmuz 1921'de başlayan üçüncü işgal 6 Eylül 1922'de sona erdi. Yunan kuvvetleri şehri boşaltırken çıkardıkları yangında evlerin, dükkânların ve hükümet konağının büyük kısmı yandı.",
  kaynak:"bilecik" },

{ taraflar: ["osmanli"], kimlik:"m-017709","toprak":true,  onem:3, dunya:1, bolge_onem:1, puan_s:"v2", kapsam:"ic", t:"1922-09-07", k:"kazanc", etiket:["savas","kurtulus","konu-askeri"],
  b:"Aydın'ın kurtuluşu",
  gun:"7 Eylül 1922",
  yer:"Aydın", yer_id:"Aydın", kisiler:"",
  d:"Türk ordusunun İzmir'e yaklaşmasıyla Menderes vadisindeki Yunan kuvvetleri de çekildi. TDV'nin Aydın maddesine göre şehir 7 Eylül 1922'de kısmen yıkılmış ve nüfusu çok azalmış hâlde Türk kuvvetleri tarafından kurtarıldı. Geri çekilen Yunanlılar şehrin büyük kısmını yakmıştı.",
  kaynak:"aydin" },

{ taraflar: ["osmanli"], kimlik:"m-017712","toprak":true,  onem:3, dunya:1, bolge_onem:2, puan_s:"v2", kapsam:"ic", t:"1922-09-11", k:"kazanc", etiket:["savas","kurtulus","konu-askeri"],
  b:"Bursa'nın geri alınışı",
  gun:"10-11 Eylül 1922",
  ic_not_gun:"TDV bursa günü '10-11 Eylül 1922' diye iki günlük aralıkla veriyor; madde aralığın son gününe yazıldı.",
  yer:"Bursa", yer_id:"Bursa", kisiler:"",
  d:"İzmir'in kurtuluşundan sonra Türk ordusu kuzeyde Marmara kıyılarına doğru ilerledi. TDV'nin Bursa maddesine göre 8 Temmuz 1920'den beri Yunan işgalinde bulunan şehir 10-11 Eylül 1922'de geri alındı. Ordunun buradan Çanakkale'ye yürümesi İngilizleri telaşlandırdı ve Mudanya görüşmelerinin yolunu açtı.",
  kaynak:"bursa · milli-mucadele" },

{ taraflar: ["osmanli"], kimlik:"m-017719","toprak":true,  onem:4, dunya:2, bolge_onem:3, puan_s:"v2", kapsam:"ic", t:"1922-11-10", k:"kazanc", etiket:["kurtulus","antlasma","konu-askeri"],
  b:"Doğu Trakya'nın teslim alınması — Kırklareli ve Tekirdağ",
  gun:"10-13 Kasım 1922",
  ic_not_gun:"Kırklareli 10 Kasım 1922 TDV kirklareli; Tekirdağ 13 Kasım 1922 TDV tekirdag. Edirne'nin teslim günü TDV edirne'de yok (yalnız '1922').",
  yer:"Kırklareli, Tekirdağ, Edirne", yer_id:"Kırklareli", odak_yer:["Kırklareli","Tekirdağ"], kisiler:"Refet Paşa",
  d:"Mudanya Mütarekesi Doğu Trakya'nın Yunan ordusunca boşaltılıp Türkiye'ye teslimini öngörüyordu; Trakya'yı teslim almakla görevli Refet Paşa 19 Ekim'de İstanbul'a geldi. TDV'ye göre 26 Temmuz 1920'den beri işgal altındaki Kırklareli 10 Kasım 1922'de geri alındı, Tekirdağ da mütareke uyarınca 13 Kasım'da Türklere iade edildi. Böylece Doğu Trakya savaşılmadan Türk topraklarına katıldı.",
  kaynak:"kirklareli · tekirdag · milli-mucadele" },

{ taraflar: ["osmanli"], kimlik:"m-017500","toprak":true,  onem:3, dunya:1, bolge_onem:3, puan_s:"v2", tur:"isgal", kapsam:"ic", t:"1919-10-15", k:"isgal", etiket:["isgal","konu-askeri"],
  b:"Garbî Trakya'da Fransız askerî idaresinin başlaması",
  gun:"15 Ekim 1919",
  ic_not_gun:"Gün TDV bati-trakya ('Fransız kuvvetlerinin Batı Trakya'yı işgali (15 Ekim 1919)'). Yunan devri TDV'de 22 Mayıs 1920; atlasta Dedeağaç/Sofulu 14 Mayıs, Gümülcine/İskeçe/Ferecik 27 Mayıs — yerleşim uçları değiştirilmedi, kaynakları ayrı ölçülecek. KUTU-C-1014.",
  yer:"Gümülcine, İskeçe, Dedeağaç (Alexandroupoli), Sofulu (Soufli), Ferecik (Feres), Távri", yer_id:"Gümülcine", kisiler:"",
  d:"Birinci Dünya Savaşı'nı kaybeden Bulgaristan'ın elindeki Batı Trakya, barış görüşmeleri sürerken İtilaf devletlerinin denetimine alındı. TDV'nin Batı Trakya maddesine göre bölge 15 Ekim 1919'da Fransız kuvvetlerince işgal edildi; Batı Trakya Müdâfaa-i Hukuk Cemiyeti bu dönemde merkezini Gümülcine'ye taşıdı. Fransız idaresi, San Remo kararıyla bölgenin Mayıs 1920'de Yunanistan'a bırakılmasına kadar sürdü.",
  kaynak:"bati-trakya" },

{ taraflar: ["osmanli"], kimlik:"m-017618","toprak":true,  onem:1, dunya:1, bolge_onem:1, puan_s:"v2", kapsam:"ic", t:"1921-01-01", kesinlik:"yil", k:"kazanc", etiket:["kurtulus","isgal","konu-askeri"],
  ic_not_ham_b:"Burdur'un İtalyan işgalinin sona ermesi (yıl)", b:"Burdur'un İtalyan işgalinin sona ermesi",
  gun:"1921 (gün bilinmiyor)",
  ic_not_gun:"TDV burdur işgali yalnız '1919-1921' diye yıl aralığıyla veriyor; tahliye günü kaynakta yok ⇒ 1921-01-01 YIL temsilidir (CLAUDE.md: kaynak yıl der ⇒ yıl yazılır). İtalyan çekilmesinin genel akışı 1921 yazıdır (Antalya 1 Haziran, Muğla 5 Temmuz). KUTU-C-1014.",
  yer:"Burdur", yer_id:"Burdur", kisiler:"",
  d:"28 Haziran 1919'da İtalyanlarca işgal edilen Burdur, TDV'nin Burdur maddesine göre 1919-1921 yılları arasında kısa süreli bir İtalyan işgali yaşadı. Kaynak tahliyenin gününü vermiyor; haritada işgal 1921 yılının başında biter. İtalya Anadolu'daki işgal bölgesinden 1921 yazında tümüyle çekildi.",
  kaynak:"burdur · isparta" },

{ taraflar: ["osmanli"], kimlik:"m-011323","toprak":true,  onem:3, dunya:2, bolge_onem:3, puan_s:"v2", kapsam:"ic", t:"1557-04-02", k:"fetih", etiket:["toprak-kazanc","konu-askeri"],
  b:"Özdemir Paşa'nın Masavva' limanını alması",
  gun:"2 Cemâziyelâhir 964 (2 Nisan 1557)",
  ic_not_gun:"Gün TDV masavva (hicrî karşılığıyla) ve TDV habes-eyaleti ('2 Nisan 1557'de Masavva' şehri alındıktan sonra'). TDV harar '12 Nisan' der; hicrî karşılığı veren ihtisas maddesi esas (kronoloji_dogu_afrika.js:82). Dehlek'in alınış günü TDV dehlek'te YOK — KARAR-UYG-1015: Dahlak ve Arkîko uçları Masavva'nın 2 Nisan'ına hizalandı (komşu günü, beyanlı; Dahlak için üst, Arkîko için alt sınır). KUTU-C-1014.",
  yer:"Masavva, Arkîko, Dahlak (Dehlek)", yer_id:"Masavva", kisiler:"Özdemir Paşa",
  d:"Habeş Eyaleti'nin beylerbeyi Özdemir Paşa, Dehlek adalarını ele geçirdikten sonra karşı kıyıdaki Masavva' şehrini 2 Nisan 1557'de aldı; ardından Arkîko da Osmanlı idaresine girdi. Böylece Habeşistan'ın Kızıldeniz'e açılan başlıca limanı Osmanlı'nın eline geçti.",
  kaynak:"masavva · habes-eyaleti" },

{ kimlik:"m-014217","toprak":true,  onem:3, dunya:2, bolge_onem:3, puan_s:"v2", kapsam:"dis", bolge:1, t:"1793-01-31", k:"siyaset", etiket:["siyaset","konu-siyasi","konu-diplomasi"],
  b:"Nice Kontluğu'nun Fransa'ya katılması",
  gun:"31 Ocak 1793",
  ic_not_gun:"Gün Digithèque MJP d1793nice (Archives parlementaires): Konvansiyon katılmayı 31 Ocak 1793'te onayladı; Alpes-Maritimes departmanı 4 Şubat 1793 kararnamesiyle kuruldu. Dönüş: I. Paris Antlaşması 30 Mayıs 1814 (MJP traites/1814paris). TDV bu coğrafyayı kapsamıyor. KUTU-C-1014.",
  yer:"Nice", yer_id:"Nice", kisiler:"",
  d:"Savoy'un Kasım 1792'de katılmasından sonra Fransız Ulusal Konvansiyonu, Sardinya Krallığı'na ait Nice Kontluğu'nun Fransa'ya katılmasını 31 Ocak 1793'te onayladı; bölge Alpes-Maritimes departmanı oldu. Nice, Napolyon'un yenilgisinden sonra 30 Mayıs 1814 tarihli I. Paris Antlaşması'yla Sardinya'ya geri döndü.",
  kaynak:"Digithèque MJP (d1793nice, traites/1814paris)" },

{ taraflar: ["osmanli"], kimlik:"m-017693","toprak":true,  onem:3, dunya:1, bolge_onem:2, puan_s:"v2", kapsam:"ic", t:"1922-04-29", k:"kazanc", etiket:["kurtulus","isgal","konu-askeri"],
  b:"İtalyan birliklerinin Marmaris ve Kuşadası'ndan çekilişi",
  gun:"24-29 Nisan 1922",
  ic_not_gun:"ATAM Dergisi (atamdergi.gov.tr tam-metin/41): Kuşadası'ndaki İtalyan askerleri 24 Nisan'da, Marmaris'tekiler 27 Nisan'da çekilmeye başladı; çekilme 29 Nisan 1922'de tamamlandı. Başlangıçlar Mevlüt Çelebi, Belleten 233 (1998). Kuşadası'na ardından giren Yunan kuvvetlerinin bitiş günü bulunamadı — yazılmadı. KUTU-C-1014.",
  yer:"Marmaris, Kuşadası", yer_id:"Marmaris", kisiler:"",
  d:"Mayıs 1919'dan beri güneybatı Anadolu kıyılarında bulunan İtalyanlar, Ankara Hükümeti ile yakınlaşmanın ardından işgal bölgesini adım adım boşalttı. Antalya ve Bodrum 1921 yazında boşaltılmıştı; son İtalyan birlikleri Nisan 1922'nin sonunda Kuşadası ve Marmaris'ten de ayrıldı.",
  kaynak:"Çelebi, Belleten 233 (1998) · ATAM Dergisi" },

{ kimlik:"m-009592","toprak":true,  onem:3, dunya:1, bolge_onem:2, puan_s:"v2", kapsam:"dis", bolge:2, t:"1442-01-16", k:"siyaset", etiket:["siyaset","konu-siyasi"],
  b:"Müşa'şa'îler Havîza'ya yerleşti — Huzistan'da Müşa'şa' idaresi başladı",
  gun:"4 Ramazan 845 / 16 Ocak 1442",
  ic_not_gun:"TDV musasalar kendi mîlâdî karşılığını veriyor (çevirme yapılmadı). Yerleşim: Havîza s:musasa. KUTU-F2-1014 (0088/H-0013).",
  yer:"Havîza", yer_id:"Havîza", kisiler:"Muhammed b. Felâh",
  d:"Mehdîlik iddiasıyla ortaya çıkan Muhammed b. Felâh, Meâdî aşiretleri arasında tutunduktan sonra ertesi yıl Timurlular'ın denetimindeki Havîza'ya yerleşmeyi başardı. Şehir, Huzistan'da hüküm sürecek Müşa'şa'î hânedanının merkezi oldu.",
  kaynak:"musasalar" },

{ kimlik:"m-010468","toprak":true,  onem:2, dunya:1, bolge_onem:2, puan_s:"v2", kapsam:"dis", bolge:3, t:"1508-05-02", k:"siyaset", etiket:["siyaset","konu-siyasi"],
  b:"Şah İsmâil Havîza'yı bağladı — Müşa'şa'îler Safevî'ye tâbi valiler oldu",
  gun:"914 (1508-1509)",
  ic_not_gun:"TDV musasalar: 'bölgeyi kendi idaresine bağladı (914/1508-1509)'. Hicrî 914 = 1508-05-02 → 1509-04-20 (tablolu takvim, Jülyen) ∩ mîlâdî 1508-1509 ⇒ kesişimin ilk günü 1508-05-02; ay kaynakta yok. Yerleşim: Havîza s:musasa → safevi. KUTU-F2-1014 (0088/H-0013).",
  yer:"Havîza", yer_id:"Havîza", kisiler:"Şah İsmâil",
  d:"Şah İsmâil, zındıklıkla itham ettiği Müşa'şa' hânedanı üyelerinden bazılarını öldürttü ve Havîza bölgesini kendi idaresine bağladı. Müşa'şa' reisleri bundan sonra varlıklarını Safevîler'e tâbi valiler olarak sürdürdüler.",
  kaynak:"musasalar" },

{ taraflar: ["osmanli"], kimlik:"m-010932","toprak":true,  onem:2, dunya:1, bolge_onem:2, puan_s:"v2", kapsam:"ic", t:"1534-01-01", k:"fetih", etiket:["toprak-kazanc","konu-askeri"],
  b:"Pasin, Şüregel ve Oltu kaleleri Safevîlerden alındı — Erzurum-Kars arası",
  gun:"940 (1533-34)",
  ic_not_gun:"TDV kars: 'Kanûnî Sultan Süleyman'ın Irakeyn Seferi sırasında (940/1534) Pasin, Şüregel, Oltu gibi kalelerin Osmanlılar tarafından ele geçirildiği' — hicrî 940 ∩ mîlâdî 1534 ⇒ kesişimin ilk günü 1534-01-01 (CLAUDE.md hicrî kuralı). Yerleşim: Pasinler (Hasankale) d. KUTU-F2-1014 (0088/H-0001).",
  yer:"Pasinler (Hasankale), Şüregel, Oltu", yer_id:"Pasinler (Hasankale)", kisiler:"Kanûnî Sultan Süleyman",
  d:"Kanûnî Sultan Süleyman'ın Irakeyn Seferi sırasında Erzurum ile Kars arasındaki Pasin, Şüregel ve Oltu kaleleri Safevîlerden alındı.",
  kaynak:"kars" },

{ taraflar: ["osmanli"], kimlik:"m-017287","toprak":true,  onem:3, dunya:1, bolge_onem:3, puan_s:"v2", kapsam:"ic", t:"1918-03-12", k:"kazanc", etiket:["toprak-kazanc","savas","konu-askeri"],
  b:"Kâzım Karabekir'in kış harekâtı: Erzurum ile birlikte Hasankale (Pasinler) geri alındı",
  gun:"12 Mart 1918 (Erzurum'un günü)",
  ic_not_gun:"TDV kazim-karabekir: 'Ağır kış şartlarına rağmen Erzincan'ı, Erzurum'u ve Hasankale'yi geri alarak' — Hasankale'nin kendi günü yok; gün komşudan: Erzurum (TDV erzurum 12 Mart 1918); Hasankale Erzurum'un doğusunda olduğundan gerçek gün bundan sonra olabilir (EN ERKEN sınır). Yerleşim: Pasinler (Hasankale) d. KUTU-F2-1014 (0088/H-0001).",
  yer:"Pasinler (Hasankale), Erzurum", yer_id:"Pasinler (Hasankale)", kisiler:"Kâzım Karabekir",
  d:"Rus ordusunun çözülmesinden sonra doğuda harekâta geçen Kâzım Karabekir Paşa kumandasındaki Osmanlı kuvvetleri ağır kış şartlarına rağmen Erzincan'ı, Erzurum'u ve Erzurum'un doğusundaki Hasankale'yi geri aldı; ilerleyiş 25 Nisan 1918'de Kars'a uzandı.",
  kaynak:"kazim-karabekir · erzurum" },

{ taraflar: ["osmanli"], kimlik:"m-017183","toprak":true,  onem:3, dunya:2, bolge_onem:3, puan_s:"v2", kapsam:"ic", t:"1917-01-09", k:"kayip", etiket:["toprak-kayip","savas","konu-askeri"],
  b:"Refah çarpışması — İngiliz-Anzak süvarisi Mağrunteyn mevzilerini ve Refah'ı aldı",
  gun:"9 Ocak 1917",
  ic_not_gun:"Australian War Memorial, Nigel Steel, 'Gateway to Palestine' (9 Ocak 2007): 'On the morning of 9 January 1917 …' · 'the position, together with nearby Rafa, was secured'. TDV'de Refah maddesi yok (arama 'refah': başlık eşleşmesi yok). Yerleşim: Refah d sonu / s:ingiltere. KUTU-F2-1014 (0076/H-0103).",
  yer:"Refah", yer_id:"Refah", kisiler:"",
  d:"Sînâ'yı geçen Mısır Seferî Kuvveti'nin Anzak Atlı Tümeni, İmparatorluk Deve Kolordusu Tugayı ve bir İngiliz yeomanry tugayı, Refah'ın bir kilometre kadar güneyindeki Mağrunteyn'de tabyalarla tutulan Osmanlı mevziine saldırdı. Güç bir çarpışmadan sonra Yeni Zelandalılar ile deve birliklerinin yarması Osmanlı savunmasını çökertti; mevzi ve yakınındaki Refah ele geçirildi ve İngiliz kuvvetleri Filistin sınırına ulaştı.",
  kaynak:"Australian War Memorial (awm.gov.au/articles/blog/gateway-to-palestine)" },

{"taraflar": ["osmanli"], "kimlik": "m-232839", "toprak": true, "onem": 2, "dunya": 1, "bolge_onem": 3, "puan_s": "v2", "bolge": 1, "t": "1918-07-20", "tur": "isgal", "etiket": ["askeri", "konu-askeri", "konu-siyasi"], "kapsam": "dis", "b": "Osmanlı kuvvetleri Nahçıvan'a girdi", "yer_kon": [39.2089, 45.4122], "gun": "20 Temmuz 1918", "yer": "Nahçıvan", "d": "Osmanlı 11. Kafkas Tümeni ve Culfa'daki takviyeli alay 20 Temmuz 1918'de Nahçıvan'a girdi; Antranik'in kuvvetleri doğuya çekildi.", "kaynak": "A. Arslan, «Bugünkü Nahçıvan'ın Statüsünün Oluşumu», Atatürk Araştırma Merkezi Dergisi (https://atamdergi.gov.tr/tam-metin-pdf/872/tur)"},
{"taraflar": ["sovyet-rusya"], "kimlik": "m-232840", "toprak": true, "onem": 2, "dunya": 1, "bolge_onem": 3, "puan_s": "v2", "bolge": 1, "t": "1918-08-04", "tur": "siyaset", "etiket": ["askeri", "konu-askeri", "konu-siyasi"], "kapsam": "dis", "b": "Lenkeran'da Muğan «geçici diktatörlüğü» kuruldu", "yer_kon": [38.7539, 48.8508], "gun": "4-5 Ağustos 1918", "yer": "Lenkeran", "d": "Prişib köyünde toplanan askerî kongre Lenkeran ve Cevad bölgelerini yönetmek üzere beş üyeli bir geçici diktatörlük kurdu.", "kaynak": "B. Kerimov, «Azerbaycan Halk Cumhuriyeti'nin Toprak Bütünlüğü Uğrunda Mücadelesi», Vakanüvis 9/1 (2024) 438-469 (https://dergipark.org.tr/tr/download/article-file/3445090)"},
{"taraflar": ["osmanli", "azerbaycan-demokratik-cumhuriyeti"], "kimlik": "m-232841", "toprak": true, "onem": 2, "dunya": 1, "bolge_onem": 3, "puan_s": "v2", "bolge": 1, "t": "1918-10-01", "tur": "fetih", "etiket": ["askeri", "konu-askeri", "konu-siyasi"], "kapsam": "dis", "b": "Osmanlı-Azerbaycan birlikleri Şuşa'ya girdi", "yer_kon": [39.7558, 46.7492], "gun": "1 Ekim 1918", "yer": "Şuşa", "d": "Eylül sonunda taarruza geçen Osmanlı-Azerbaycan birlikleri 1 Ekim 1918'de Şuşa'yı çarpışmasız aldı; Taşnak müfrezeleri dağlık kesime çekildi.", "kaynak": "J. Hasanlı, «Formation of Armenia on the Political Map of the Caucasus and Karabakh Issue (1918-1921)», Review of Armenian Studies 38 (2018) 37-64 (https://dergipark.org.tr/tr/download/article-file/838731), s.40"},
{"taraflar": ["osmanli"], "kimlik": "m-232842", "toprak": true, "onem": 2, "dunya": 1, "bolge_onem": 3, "puan_s": "v2", "bolge": 1, "t": "1918-11-03", "tur": "kurulus", "etiket": ["askeri", "konu-askeri", "konu-siyasi"], "kapsam": "dis", "b": "Araz Türk Hükûmeti kuruldu", "yer_kon": [39.2089, 45.4122], "gun": "3 Kasım 1918", "yer": "Nahçıvan", "d": "Nahçıvan, Şerur, Sürmeli ve çevresindeki Müslüman temsilciler Kamerli'de toplanıp merkezi Iğdır olan Araz Türk Hükûmeti'ni kurdu.", "kaynak": "A. Arslan, «Bugünkü Nahçıvan'ın Statüsünün Oluşumu», Atatürk Araştırma Merkezi Dergisi (https://atamdergi.gov.tr/tam-metin-pdf/872/tur)"},
{"taraflar": ["ermenistan-demokratik-cumhuriyeti"], "kimlik": "m-232843", "toprak": true, "onem": 2, "dunya": 1, "bolge_onem": 3, "puan_s": "v2", "bolge": 1, "t": "1919-05-24", "tur": "isgal", "etiket": ["askeri", "konu-askeri", "konu-siyasi"], "kapsam": "dis", "b": "Ermeni kuvvetleri Nahçıvan'ı işgal etti", "yer_kon": [39.2089, 45.4122], "gun": "24 Mayıs 1919", "yer": "Nahçıvan", "d": "İngiliz desteğiyle ilerleyen Ermeni kuvvetleri 24 Mayıs 1919'da Nahçıvan'ı işgal etti; Azerbaycan'ın protestosu sonucu değiştirmedi.", "kaynak": "A. Arslan, «Bugünkü Nahçıvan'ın Statüsünün Oluşumu», Atatürk Araştırma Merkezi Dergisi (https://atamdergi.gov.tr/tam-metin-pdf/872/tur) · T. Akbaba, ETÜT 5 (2022) 24-53 (https://dergipark.org.tr/tr/download/article-file/2704893)"},
{"taraflar": ["ermenistan-demokratik-cumhuriyeti"], "kimlik": "m-232844", "toprak": true, "onem": 2, "dunya": 1, "bolge_onem": 3, "puan_s": "v2", "bolge": 1, "t": "1919-07-20", "tur": "isgal", "etiket": ["askeri", "konu-askeri", "konu-siyasi"], "kapsam": "dis", "b": "Ermeni garnizonu Nahçıvan'dan çıkarıldı", "yer_kon": [39.2089, 45.4122], "gun": "19/20 Temmuz 1919", "yer": "Nahçıvan", "d": "Yerel milis kuvvetlerinin baskını üzerine Ermeni kuvvetleri Nahçıvan'dan ayrıldı; yerel millî idare yeniden kuruldu.", "kaynak": "A. Arslan, «Bugünkü Nahçıvan'ın Statüsünün Oluşumu», Atatürk Araştırma Merkezi Dergisi (https://atamdergi.gov.tr/tam-metin-pdf/872/tur) · U. Rahımlı, DEÜ Edebiyat Fakültesi Dergisi 10/2 (2023) 273-295 (https://dergipark.org.tr/tr/download/article-file/3149330) (18-25 Temmuz)"},
{"taraflar": ["azerbaycan-demokratik-cumhuriyeti"], "kimlik": "m-232845", "toprak": true, "onem": 2, "dunya": 1, "bolge_onem": 3, "puan_s": "v2", "bolge": 1, "t": "1919-08-12", "tur": "fetih", "etiket": ["askeri", "konu-askeri", "konu-siyasi"], "kapsam": "dis", "b": "Azerbaycan ordusu Lenkeran'a girdi", "yer_kon": [38.7539, 48.8508], "gun": "12 Ağustos 1919", "yer": "Lenkeran", "d": "Azerbaycan Millî Ordusu 12 Ağustos 1919'da Lenkeran'a girdi; Muğan yönetimi sona erdi ve kaza Cumhuriyet'e bağlandı.", "kaynak": "B. Kerimov, «Azerbaycan Halk Cumhuriyeti'nin Toprak Bütünlüğü Uğrunda Mücadelesi», Vakanüvis 9/1 (2024) 438-469 (https://dergipark.org.tr/tr/download/article-file/3445090), s.451"},
{"taraflar": ["sovyet-rusya", "azerbaycan-demokratik-cumhuriyeti"], "kimlik": "m-232846", "toprak": true, "onem": 2, "dunya": 1, "bolge_onem": 3, "puan_s": "v2", "bolge": 1, "t": "1920-05-01", "tur": "isgal", "etiket": ["askeri", "konu-askeri", "konu-siyasi"], "kapsam": "dis", "b": "Kızıl Ordu Karabağ'a girdi", "yer_kon": [39.7558, 46.7492], "gun": "Mayıs 1920 (gün bilinmiyor)", "yer": "Şuşa", "d": "Rus birlikleri, Bakü'nün işgalinden yaklaşık bir ay sonra Karabağ'a girdi. Kaynak gün vermez.", "kaynak": "J. Hasanlı, «Formation of Armenia on the Political Map of the Caucasus and Karabakh Issue (1918-1921)», Review of Armenian Studies 38 (2018) 37-64 (https://dergipark.org.tr/tr/download/article-file/838731), s.41", "kesinlik": "ay"},

{"taraflar": ["sovyet-rusya"], "kimlik": "m-232847", "toprak": true, "onem": 2, "dunya": 1, "bolge_onem": 3, "puan_s": "v2", "bolge": 1, "t": "1918-05-31", "tur": "isgal", "etiket": ["askeri", "konu-askeri", "konu-siyasi"], "kapsam": "dis", "b": "Tomsk'ta Sovyet yönetimi sona erdi", "yer_kon": [56.4884, 84.948], "gun": "31 Mayıs 1918", "yer": "Tomsk", "d": "Tomsk Sovyeti 30 Mayıs akşamı şehri boşaltmaya karar verdi; 31 Mayıs'ta küçük bir Çekoslovak müfrezesi Tomsk'a geldi.", "kaynak": "V.A. Drobçenko, Общественно-политическая жизнь Томской губернии (март 1917 — ноябрь 1918) (Tomsk Üniv. Yay. 2010)"},
{"taraflar": ["sovyet-rusya"], "kimlik": "m-232848", "toprak": true, "onem": 2, "dunya": 1, "bolge_onem": 3, "puan_s": "v2", "bolge": 1, "t": "1918-06-07", "tur": "isgal", "etiket": ["askeri", "konu-askeri", "konu-siyasi"], "kapsam": "dis", "b": "Bolşevikler Omsk'u terk etti", "yer_kon": [54.9885, 73.3242], "gun": "7 Haziran 1918", "yer": "Omsk", "d": "Omsk'taki Bolşevik yöneticiler 7 Haziran 1918'de vapurlarla Tobolsk yönüne ayrıldı; şehir Sovyet karşıtlarına geçti.", "kaynak": "FRUS 1918, Russia, c. II, belge 311 (Omsk Konsolosu Thomson, https://history.state.gov/historicaldocuments/frus1918Russiav02/d311)"},
{"taraflar": ["sovyet-rusya"], "kimlik": "m-232849", "toprak": true, "onem": 2, "dunya": 1, "bolge_onem": 3, "puan_s": "v2", "bolge": 1, "t": "1918-07-11", "tur": "isgal", "etiket": ["askeri", "konu-askeri", "konu-siyasi"], "kapsam": "dis", "b": "Çek ve Kazak birlikleri İrkutsk'u aldı", "yer_kon": [52.287, 104.28], "gun": "11 Temmuz 1918", "yer": "İrkutsk", "d": "Kızıl muhafızlar bir gün önce çekilmişti; Çek ve Kazak birlikleri 11 Temmuz 1918'de İrkutsk'a neredeyse dirençsiz girdi.", "kaynak": "FRUS 1918, Russia, c. II, belge 370 (İrkutsk Başkonsolosu Harris, 29.7.1918, https://history.state.gov/historicaldocuments/frus1918Russiav02/d370)"},
{"taraflar": ["kolcak-omsk-hukumeti"], "kimlik": "m-232850", "toprak": true, "onem": 2, "dunya": 1, "bolge_onem": 3, "puan_s": "v2", "bolge": 1, "t": "1918-11-18", "tur": "kurulus", "etiket": ["askeri", "konu-askeri", "konu-siyasi"], "kapsam": "dis", "b": "Omsk darbesi: Kolçak iktidarda", "yer_kon": [54.9885, 73.3242], "gun": "18 Kasım 1918", "yer": "Omsk", "d": "Omsk'ta bir grup subayın darbesiyle Ufa Direktuvarı dağıtıldı; Amiral Kolçak «Yüce Yönetici» ilan edildi.", "kaynak": "Гражданская война на востоке России (ОГОНБ им. Пушкина, Омск, 2022; https://omsklib.ru/files/news/our_izdania/2022/Civil%20War%20in%20the%20East%20of%20Russia.pdf)"},
{"taraflar":["sovyet-rusya","kolcak-omsk-hukumeti"],"kimlik":"m-353501","toprak":true,"onem":2,"dunya":1,"bolge_onem":3,"puan_s":"v2","bolge":1,"t":"1919-07-24","tur":"fetih","etiket":["askeri","konu-askeri","konu-siyasi"],"kapsam":"dis","b":"Kızıl Ordu Çelyabinsk'i aldı","yer_kon":[55.16,61.4],"gun":"24 Temmuz 1919","yer":"Çelyabinsk","d":"5. Kızıl Ordu şiddetli çatışmaların ardından 24 Temmuz 1919'da Çelyabinsk'i Kolçak kuvvetlerinden aldı.","kaynak":"И. В. Шведов, ЮУрГУ tezi, s. 168: 5. Kızıl Ordu 24 Temmuz 1919'da Çelyabinsk'i aldı, 4 Ağustos'ta Troitsk'e girdi (https://www.susu.ru/sites/default/files/dissertation/dissertaciya_shvedov_igor_valerevich.pdf)"},
{"taraflar":["sovyet-rusya","kolcak-omsk-hukumeti"],"kimlik":"m-353502","toprak":true,"onem":2,"dunya":1,"bolge_onem":3,"puan_s":"v2","bolge":1,"t":"1919-08-04","tur":"fetih","etiket":["askeri","konu-askeri","konu-siyasi"],"kapsam":"dis","b":"Kızıl Ordu Troitsk'e girdi","yer_kon":[54.09,61.56],"gun":"4 Ağustos 1919","yer":"Troitsk","d":"5. Kızıl Ordu 4 Ağustos 1919'da Troitsk'e girdi; Kolçak'ın orduları ikiye bölündü.","kaynak":"И. В. Шведов, ЮУрГУ tezi, s. 168: 5. Kızıl Ordu 24 Temmuz 1919'da Çelyabinsk'i aldı, 4 Ağustos'ta Troitsk'e girdi (https://www.susu.ru/sites/default/files/dissertation/dissertaciya_shvedov_igor_valerevich.pdf)"},
{"taraflar": ["sovyet-rusya", "kolcak-omsk-hukumeti"], "kimlik": "m-232851", "toprak": true, "onem": 2, "dunya": 1, "bolge_onem": 3, "puan_s": "v2", "bolge": 1, "t": "1919-11-14", "tur": "fetih", "etiket": ["askeri", "konu-askeri", "konu-siyasi"], "kapsam": "dis", "b": "Kızıl Ordu Omsk'u aldı", "yer_kon": [54.9885, 73.3242], "gun": "14 Kasım 1919", "yer": "Omsk", "d": "Kızıl Ordu 14 Kasım 1919'da Omsk'a girdi; 15 Kasım'da şehir tamamen denetim altındaydı.", "kaynak": "Гражданская война на востоке России (ОГОНБ им. Пушкина, Омск, 2022; https://omsklib.ru/files/news/our_izdania/2022/Civil%20War%20in%20the%20East%20of%20Russia.pdf) · FRUS 1919, Russia, belge 236 (Harris telgrafı, https://history.state.gov/historicaldocuments/frus1919Russia/d236)"},
{"taraflar": ["kolcak-omsk-hukumeti"], "kimlik": "m-232852", "toprak": true, "onem": 2, "dunya": 1, "bolge_onem": 3, "puan_s": "v2", "bolge": 1, "t": "1919-12-17", "tur": "siyaset", "etiket": ["askeri", "konu-askeri", "konu-siyasi"], "kapsam": "dis", "b": "Tomsk'ta Kolçak yönetimi devrildi", "yer_kon": [56.4884, 84.948], "gun": "17 Aralık 1919", "yer": "Tomsk", "d": "17 Aralık 1919'da Tomsk'ta ayaklanma sonrası bir koalisyon komitesi yönetimi üstlendi.", "kaynak": "N.S. Lar'kov, «Декабрьские события 1919 г. в Томске», Вестник ТГУ. История 2011/3(15), 46-56 (https://journals.tsu.ru/uploads/import/421/files/15-046.pdf)"},
{"taraflar": ["sovyet-rusya"], "kimlik": "m-232853", "toprak": true, "onem": 2, "dunya": 1, "bolge_onem": 3, "puan_s": "v2", "bolge": 1, "t": "1919-12-20", "tur": "fetih", "etiket": ["askeri", "konu-askeri", "konu-siyasi"], "kapsam": "dis", "b": "Kızıl Ordu Tomsk'a girdi", "yer_kon": [56.4884, 84.948], "gun": "20 Aralık 1919", "yer": "Tomsk", "d": "5. Kızıl Ordu'nun 30. Tümeni 20 Aralık 1919'da Tomsk'a girdi.", "kaynak": "N.S. Lar'kov, «Декабрьские события 1919 г. в Томске», Вестник ТГУ. История 2011/3(15), 46-56 (https://journals.tsu.ru/uploads/import/421/files/15-046.pdf)"},
{"taraflar": ["kolcak-omsk-hukumeti"], "kimlik": "m-232854", "toprak": true, "onem": 2, "dunya": 1, "bolge_onem": 3, "puan_s": "v2", "bolge": 1, "t": "1920-01-05", "tur": "siyaset", "etiket": ["askeri", "konu-askeri", "konu-siyasi"], "kapsam": "dis", "b": "İrkutsk'ta Siyasi Merkez ayaklanması", "yer_kon": [52.287, 104.28], "gun": "4/5 Ocak 1920", "yer": "İrkutsk", "d": "4'ü 5'ine bağlayan gece Siyasi Merkez yanlıları İrkutsk'ta resmî daireleri ele geçirdi.", "kaynak": "V.P. Şaherov, «Основные этапы национализации банковской системы в Иркутской губернии в 1917–1920 гг.», Известия ИГУ, сер. История, 2017, т. 22 (https://izvestiahist.isu.ru/ru/article/file?id=324)"},
{"taraflar": ["sovyet-rusya"], "kimlik": "m-232855", "toprak": true, "onem": 2, "dunya": 1, "bolge_onem": 3, "puan_s": "v2", "bolge": 1, "t": "1920-01-21", "tur": "siyaset", "etiket": ["askeri", "konu-askeri", "konu-siyasi"], "kapsam": "dis", "b": "İrkutsk'ta iktidar Bolşeviklere geçti", "yer_kon": [52.287, 104.28], "gun": "21 Ocak 1920", "yer": "İrkutsk", "d": "Siyasi Merkez yönetimi iktidarı 21 Ocak 1920'de Bolşeviklere bıraktı.", "kaynak": "V.P. Şaherov, «Основные этапы национализации банковской системы в Иркутской губернии в 1917–1920 гг.», Известия ИГУ, сер. История, 2017, т. 22 (https://izvestiahist.isu.ru/ru/article/file?id=324)"},

{"taraflar": ["meiji-japonya"], "kimlik": "m-232856", "toprak": true, "onem": 2, "dunya": 1, "bolge_onem": 3, "puan_s": "v2", "bolge": 1, "t": "1937-08-08", "tur": "isgal", "etiket": ["askeri", "konu-askeri", "konu-siyasi"], "kapsam": "dis", "b": "Japon birlikleri Pekin'e girdi", "yer_kon": [39.904, 116.4074], "gun": "8 Ağustos 1937", "yer": "Pekin", "d": "Japon birlikleri 8 Ağustos 1937'de Pekin'e girdi; girişte olay çıkmadı.", "kaynak": "FRUS 1937, c. III, belge 391 (Pekin, 9.8.1937; https://history.state.gov/historicaldocuments/frus1937v03/d391)"},
{"taraflar": ["meiji-japonya"], "kimlik": "m-232857", "toprak": true, "onem": 2, "dunya": 1, "bolge_onem": 3, "puan_s": "v2", "bolge": 1, "t": "1941-12-22", "tur": "isgal", "etiket": ["askeri", "konu-askeri", "konu-siyasi"], "kapsam": "dis", "b": "Brunei Town Japonlara düştü", "yer_kon": [4.903, 114.9398], "gun": "22 Aralık 1941", "yer": "Brunei", "d": "Japon kuvvetleri 22 Aralık 1941'de Brunei Town'ı ele geçirdi.", "kaynak": "F. Dhont, J.E. Marles, M. Jukim, Memories of World War II, UBD IAS Working Paper 25 (2016; https://www.locjkt.or.id/application/docliblcjkt/upload/WORKING.PAPER.SERIES.25.pdf)"},
{"taraflar": ["meiji-japonya"], "kimlik": "m-232858", "toprak": true, "onem": 2, "dunya": 1, "bolge_onem": 3, "puan_s": "v2", "bolge": 1, "t": "1941-12-24", "tur": "isgal", "etiket": ["askeri", "konu-askeri", "konu-siyasi"], "kapsam": "dis", "b": "Japonlar Kuching'i aldı", "yer_kon": [1.553, 110.359], "gun": "24 Aralık 1941", "yer": "Kuching", "d": "24 Aralık sabahı Santubong ağzında görülen Japon konvoyu asker çıkardı; öğleden sonra Kuching Japonların elindeydi.", "kaynak": "S.W. Kirby, The War Against Japan, c. I (HMSO 1957; https://archive.org/details/war-against-japan-vol-1)"},
{"taraflar": ["meiji-japonya"], "kimlik": "m-232859", "toprak": true, "onem": 2, "dunya": 1, "bolge_onem": 3, "puan_s": "v2", "bolge": 1, "t": "1942-01-11", "tur": "isgal", "etiket": ["askeri", "konu-askeri", "konu-siyasi"], "kapsam": "dis", "b": "Japonlar Kuala Lumpur'a girdi", "yer_kon": [3.139, 101.6869], "gun": "11 Ocak 1942", "yer": "Kuala Lumpur", "d": "Japon birlikleri 11 Ocak 1942 akşamı saat sekizde Kuala Lumpur'a girdi.", "kaynak": "S.W. Kirby, The War Against Japan, c. I (HMSO 1957; https://archive.org/details/war-against-japan-vol-1)"},
{"taraflar": ["meiji-japonya"], "kimlik": "m-232860", "toprak": true, "onem": 2, "dunya": 1, "bolge_onem": 3, "puan_s": "v2", "bolge": 1, "t": "1942-03-23", "tur": "isgal", "etiket": ["askeri", "konu-askeri", "konu-siyasi"], "kapsam": "dis", "b": "Japonlar Port Blair'i işgal etti", "yer_kon": [11.6234, 92.7265], "gun": "23 Mart 1942", "yer": "Port Blair", "d": "Penang'dan 20 Mart'ta yola çıkan Japon birliği üç gün sonra Port Blair'i işgal etti.", "kaynak": "S.W. Kirby, The War Against Japan, c. II (HMSO 1958; https://archive.org/details/war-against-japan-vol-2)"},
{"taraflar": ["meiji-japonya"], "kimlik": "m-232861", "toprak": true, "onem": 2, "dunya": 1, "bolge_onem": 3, "puan_s": "v2", "bolge": 1, "t": "1945-06-13", "tur": "fetih", "etiket": ["askeri", "konu-askeri", "konu-siyasi"], "kapsam": "dis", "b": "Avustralya birlikleri Brunei Town'ı geri aldı", "yer_kon": [4.903, 114.9398], "gun": "13 Haziran 1945", "yer": "Brunei", "d": "20. Avustralya Tugayı 13 Haziran 1945'te Brunei Town'ı aldı.", "kaynak": "G. Long, The Final Campaigns (AWM 1963), böl. 20 (https://www.awm.gov.au/collection/C1417406)"},
{"taraflar": ["meiji-japonya"], "kimlik": "m-232862", "toprak": true, "onem": 2, "dunya": 1, "bolge_onem": 3, "puan_s": "v2", "bolge": 1, "t": "1945-09-11", "tur": "siyaset", "etiket": ["askeri", "konu-askeri", "konu-siyasi"], "kapsam": "dis", "b": "Kuching'deki Japon kuvvetleri teslim oldu", "yer_kon": [1.553, 110.359], "gun": "11 Eylül 1945", "yer": "Kuching", "d": "Tuğgeneral Eastick 11 Eylül 1945'te Tümgeneral Yamamura'nın teslimini kabul etti; aynı gün işgal kuvveti karaya çıktı.", "kaynak": "G. Long, The Final Campaigns (AWM 1963), böl. 23 (https://www.awm.gov.au/collection/C1417409)"},
{"taraflar": ["meiji-japonya"], "kimlik": "m-232863", "toprak": true, "onem": 2, "dunya": 1, "bolge_onem": 3, "puan_s": "v2", "bolge": 1, "t": "1945-09-12", "tur": "siyaset", "etiket": ["askeri", "konu-askeri", "konu-siyasi"], "kapsam": "dis", "b": "İngiliz devriyeleri Kuala Lumpur'a girdi", "yer_kon": [3.139, 101.6869], "gun": "12 Eylül 1945", "yer": "Kuala Lumpur", "d": "Yağma başlaması üzerine 25. Tümen düzeni sağlamak için 12 Eylül'de Kuala Lumpur'a devriye gönderdi.", "kaynak": "S.W. Kirby, The War Against Japan, c. V (HMSO 1969; https://archive.org/details/war-against-japan-vol-5)"},
{"taraflar": ["meiji-japonya"], "kimlik": "m-232864", "toprak": true, "onem": 2, "dunya": 1, "bolge_onem": 3, "puan_s": "v2", "bolge": 1, "t": "1945-10-09", "tur": "siyaset", "etiket": ["askeri", "konu-askeri", "konu-siyasi"], "kapsam": "dis", "b": "Andaman'daki Japon kuvvetleri teslim oldu", "yer_kon": [11.6234, 92.7265], "gun": "9 Ekim 1945", "yer": "Port Blair", "d": "116. Tugay 7 Ekim'de Port Blair'e çıktı ve 9 Ekim'de Japon teslimini aldı.", "kaynak": "S.W. Kirby, The War Against Japan, c. V (HMSO 1969; https://archive.org/details/war-against-japan-vol-5)"},
{"taraflar": ["meiji-japonya"], "kimlik": "m-232865", "toprak": true, "onem": 2, "dunya": 1, "bolge_onem": 3, "puan_s": "v2", "bolge": 1, "t": "1945-10-10", "tur": "siyaset", "etiket": ["askeri", "konu-askeri", "konu-siyasi"], "kapsam": "dis", "b": "Pekin'de Japon teslim töreni", "yer_kon": [39.904, 116.4074], "gun": "10 Ekim 1945", "yer": "Pekin", "d": "Kuzey Çin'deki Japon ordularının teslimi 10 Ekim 1945'te Yasak Şehir'de resmen kabul edildi.", "kaynak": "University of Bristol, Historical Photographs of China, JS03-44 katalog kaydı (https://hpcbristol.net/visual/JS03-44)"},
{"taraflar": ["osmanli"], "kimlik": "m-232866", "toprak": true, "onem": 2, "dunya": 1, "bolge_onem": 2, "puan_s": "v2", "bolge": 1, "t": "1527-01-01", "kesinlik": "yil", "tur": "fetih", "etiket": ["toprak-kazanc", "konu-askeri", "konu-siyasi"], "kapsam": "ic", "b": "Sevâkin Osmanlı yönetimine girdi", "yer_kon": [19.106, 37.332], "gun": "1527 dolayı (yalnız yıl)", "yer": "Sevâkin", "d": "Kızıldeniz limanı Sevâkin'in gelirleri 1527-28 Mısır mali yılının Osmanlı hesaplarında görünür; şehrin nasıl ve hangi gün alındığı kaynaklarda anlatılmaz. 1525 raporunda henüz Osmanlı denetiminde değildi.", "kaynak": "A.C.S. Peacock, «Suakin: A Northeast African Port in the Ottoman Empire», çev. F. Çalık Orhun, Tarih ve Gelecek 5/1 (2019) (https://dergipark.org.tr/tr/download/article-file/704586) · A.A. Satarov, Habesh Eyalet (St. Petersburg Üniv. tezi, 2024, https://disser.spbu.ru/files/2024/disser_en_satarov_andrei.pdf), s.44"},
{"taraflar": ["vietnam-imparatorlugu-1945", "fransiz-cinhindi"], "kimlik": "m-232867", "toprak": true, "onem": 2, "dunya": 1, "bolge_onem": 3, "puan_s": "v2", "bolge": 1, "t": "1945-03-11", "tur": "siyaset", "etiket": ["konu-siyasi"], "kapsam": "dis", "b": "Huế'de Vietnam İmparatorluğu'nun bağımsızlığı ilan edildi", "yer_kon": [16.463, 107.585], "gun": "11 Mart 1945", "yer": "Huế", "d": "9 Mart Japon darbesinden iki gün sonra Bảo Đại Fransız himaye antlaşmalarını feshettiğini açıkladı; Huế yönetimi Japon askerî denetimi altında kaldı.", "kaynak": "Phan Văn Cả, «Giải pháp chính trị của Nhật Bản tại Việt Nam từ 3/1945 đến 8/1945», Science & Technology Development 19/X4-2016, ĐHQG-HCM (http://stdj.scienceandtechnology.com.vn/index.php/stdj/article/download/719/1102)"},
{"taraflar": ["vietnam-imparatorlugu-1945", "fransiz-cinhindi"], "kimlik": "m-232868", "toprak": true, "onem": 2, "dunya": 1, "bolge_onem": 3, "puan_s": "v2", "bolge": 1, "t": "1945-08-30", "tur": "siyaset", "etiket": ["konu-siyasi"], "kapsam": "dis", "b": "Bảo Đại Huế'de törenle tahttan feragat etti", "yer_kon": [16.463, 107.585], "gun": "30 Ağustos 1945", "yer": "Huế", "d": "Bảo Đại 30 Ağustos 1945 öğleden sonra Ngọ Môn'da feragat törenini yaptı; hanedan yönetimi sona erdi. Haritada bu günden sonra önceki hukukî sahiplik görünür.", "kaynak": "Phan Văn Cả, «Giải pháp chính trị của Nhật Bản tại Việt Nam từ 3/1945 đến 8/1945», Science & Technology Development 19/X4-2016, ĐHQG-HCM (http://stdj.scienceandtechnology.com.vn/index.php/stdj/article/download/719/1102)"},
{"taraflar": ["ispanya"], "kimlik": "m-232869", "toprak": true, "onem": 2, "dunya": 1, "bolge_onem": 2, "puan_s": "v2", "bolge": 1, "t": "1958-01-10", "tur": "siyaset", "etiket": ["konu-siyasi", "ispanya"], "kapsam": "dis", "b": "İspanyol Batı Afrikası Ifni ve Sahra eyaletlerine ayrıldı", "yer_kon": [27.1418, -13.188], "gun": "10 Ocak 1958", "yer": "El Aaiun (Laayoune)", "d": "İspanya hükûmeti 10 Ocak 1958 kararnamesiyle Ifni ve İspanyol Sahrası'nı ayrı iki eyalet yaptı; Sahra genel valisinin merkezi El Aaiun oldu.", "kaynak": "Decreto de 10 de enero de 1958, BOE 12 (14.1.1958) s.87 (https://www.boe.es/datos/pdfs/BOE//1958/012/A00087-00087.pdf)"},
{"taraflar": ["italya", "fransa-cumhuriyet"], "kimlik": "m-232870", "toprak": true, "onem": 3, "dunya": 2, "bolge_onem": 3, "puan_s": "v2", "bolge": 1, "t": "1941-03-01", "tur": "savas", "etiket": ["savas", "konu-askeri"], "kapsam": "dis", "b": "Özgür Fransız birlikleri Kufra'yı İtalyanlardan aldı", "yer_kon": [24.209, 23.3], "gun": "1 Mart 1941", "yer": "Kufra", "yer_id": "Kufra (el-Cûf)", "odak_yer": ["Kufra (el-Cûf)"], "d": "Leclerc komutasındaki Fransız kuvveti 1 Mart 1941'de Kufra'yı aldı; İngiliz Uzun Menzilli Çöl Grubu karargâhı Nisan ayında vahaya taşındı. Sonraki idarenin günleri okunan kaynakta bulunmadığından harita 1951'e dek bu noktada sahip göstermez.", "kaynak": "I.S.O. Playfair, The Mediterranean and Middle East, c.I (İngiliz resmî harp tarihi) böl. XV, s.297: «capture of Kufra on March 1st, by a French force» (https://www.ibiblio.org/hyperwar/UN/UK/UK-Med-I/UK-Med-I-15.html)"},
{"taraflar": ["sovyet-rusya", "guney-osetya"], "kimlik": "m-232871", "toprak": false, "onem": 2, "dunya": 1, "bolge_onem": 3, "puan_s": "v2", "bolge": 1, "t": "1922-04-20", "tur": "siyaset", "etiket": ["konu-siyasi"], "kapsam": "ic", "b": "Sovyet Gürcistanı içinde Güney Osetya Özerk Oblastı kuruldu", "yer_kon": [42.226, 43.97], "gun": "20 Nisan 1922", "yer": "Tskhinvali", "yer_id": "Tskhinvali (Çinvali)", "odak_yer": ["Tskhinvali (Çinvali)"], "d": "20 Nisan 1922 kararnamesiyle merkezi Tskhinvali olan Güney Osetya Özerk Oblastı kuruldu; oblast Gürcistan Sovyet Sosyalist Cumhuriyeti'ne bağlıydı. Bir başka kaynak kararnameyi 24 Nisan'a tarihler.", "kaynak": "U.Ş. Tedeeva, Gramota 3(77)/1 (2017) s.156-159, https://www.gramota.net/article/hss20170245/pdf s.158 ; A.D. Dzidzoev, V.D. Dzidzoev, İzvestiya KBNTs RAN 27/4 (2025) s.173-181, https://journals.rcsi.science/1991-6639/article/download/333177/324740 (24 Nisan)"},
{ "kimlik":"m-232988","taraflar": ["meiji-japonya"], "toprak": true, "onem": 2, "dunya": 1, "bolge_onem": 3, "puan_s": "v2", "bolge": 1, "t": "1942-01-08", "tur": "isgal", "etiket": ["askeri", "konu-askeri", "konu-siyasi"], "kapsam": "dis", "b": "Japonlar Jesselton'ı işgal etti", "yer_kon": [5.9677, 116.0899], "gun": "8 Ocak 1942", "yer": "Jesselton", "d": "Borneo'da bırakılan Japon taburu 8 Ocak 1942'de Jesselton'ı işgal etti.", "kaynak": "S.W. Kirby, The War Against Japan, c. I (HMSO 1957; https://archive.org/details/war-against-japan-vol-1)"},
{ "kimlik":"m-232989","taraflar": ["meiji-japonya"], "toprak": true, "onem": 2, "dunya": 1, "bolge_onem": 3, "puan_s": "v2", "bolge": 1, "t": "1945-09-28", "tur": "fetih", "etiket": ["askeri", "konu-askeri", "konu-siyasi"], "kapsam": "dis", "b": "Avustralya birliği Jesselton'a çıktı", "yer_kon": [5.9677, 116.0899], "gun": "28 Eylül 1945", "yer": "Jesselton", "d": "2/32. Avustralya Taburu'nun D Bölüğü 28 Eylül 1945'te Jesselton iskelesine çıktı.", "kaynak": "Australian War Memorial, foto 120777 kaydı (https://www.awm.gov.au/collection/120777)"},
{"taraflar": ["sovyet-rusya"], "kimlik": "m-232872", "toprak": true, "onem": 2, "dunya": 1, "bolge_onem": 3, "puan_s": "v2", "bolge": 1, "t": "1918-06-10", "tur": "isgal", "etiket": ["askeri", "konu-askeri", "konu-siyasi"], "kapsam": "dis", "b": "Bolşevikler Semipalatinsk'i boşalttı", "yer_kon": [50.411, 80.227], "gun": "10 Haziran 1918", "yer": "Semipalatinsk", "d": "Silahlı ayaklanmanın ardından Semipalatinsk Bolşevikleri 10 Haziran 1918'de şehri savaşmadan bıraktı.", "kaynak": "Шишкин, «Антибольшевистское подполье в Семипалатинске», Вопросы истории Сибири в новейшее время 3 (2013) 3-20, http://zaimka.ru/shishkin-underground/"},
{"taraflar": ["sovyet-rusya"], "kimlik": "m-232873", "toprak": true, "onem": 2, "dunya": 1, "bolge_onem": 3, "puan_s": "v2", "bolge": 1, "t": "1918-06-18", "tur": "isgal", "etiket": ["askeri", "konu-askeri", "konu-siyasi"], "kapsam": "dis", "b": "Krasnoyarsk'ta Sovyet yönetimi sona erdi", "yer_kon": [56.0106, 92.8526], "gun": "18 Haziran 1918", "yer": "Krasnoyarsk", "d": "Sovyet yöneticileri 18 Haziran 1918'de şehirden ayrıldı.", "kaynak": "А.П. Дементьев, aday tezi, Красноярск 2014, s.149, https://files.isu.ru/ru/science/boards/hist5/dissert/docs/d_dementev.pdf"},
{"taraflar": ["kolcak-omsk-hukumeti"], "kimlik": "m-594005", "toprak": true, "onem": 2, "dunya": 1, "bolge_onem": 3, "puan_s": "v2", "bolge": 1, "t": "1919-12-24", "tur": "siyaset", "etiket": ["askeri", "konu-askeri", "konu-siyasi"], "kapsam": "dis", "b": "Krasnoyarsk'ta Kolçak iktidarı sona erdi", "yer_kon": [56.0106, 92.8526], "gun": "24 Aralık 1919", "yer": "Krasnoyarsk", "d": "Garnizonun ayaklanmasıyla 24 Aralık 1919'dan itibaren şehirde Kolçak iktidarı kalmadı.", "kaynak": "Е.А. Воног, Международная интервенция и гражданская война в России и на Русском Севере, М. 2020, s.36, https://history.ru/uploads/media/default/0001/82/2fed9c388bc14873af3dd32b8e551d41ac022b5d.pdf"},
{"taraflar": ["ming-hanedani", "yuan-hanedani"], "kimlik": "m-600003", "toprak": true, "onem": 2, "dunya": 1, "bolge_onem": 3, "puan_s": "v2", "bolge": 1, "t": "1356-04-10", "tur": "fetih", "etiket": ["askeri", "konu-askeri", "konu-siyasi"], "kapsam": "dis", "b": "Zhu Yuanzhang Nanking'i aldı", "yer_kon": [32.06, 118.78], "gun": "10 Nisan 1356", "yer": "Nanking", "d": "Zhu Yuanzhang 10 Nisan 1356'da Yuan'ın Jiqing şehrini (Nanking) aldı.", "kaynak": "Hok-Lam Chan, \"The 'Song' Dynasty Legacy\", Harvard Journal of Asiatic Studies 68/1 (2008), s.110; 明史 卷1 (https://zh.wikisource.org/wiki/明史_(維基文庫點校本)/卷1); https://www.jstor.org/stable/40213653"},
{"taraflar": ["yuan-hanedani"], "kimlik": "m-600004", "toprak": true, "onem": 2, "dunya": 1, "bolge_onem": 3, "puan_s": "v2", "bolge": 1, "t": "1356-03-01", "tur": "fetih", "etiket": ["askeri", "konu-askeri", "konu-siyasi"], "kapsam": "dis", "b": "Zhang Shicheng Suzhou'yu aldı", "yer_kon": [31.3, 120.59], "gun": "Mart 1356", "yer": "Suzhou", "d": "Zhang Shicheng Mart 1356'da Yuan'ın Pingjiang şehrini (Suzhou) aldı.", "kaynak": "元史 卷44, 至正十六年二月 (https://zh.wikisource.org/wiki/元史_(維基文庫點校本)/卷044); Hok-Lam Chan, \"The 'Song' Dynasty Legacy\", Harvard Journal of Asiatic Studies 68/1 (2008), s.111, https://www.jstor.org/stable/40213653"},
{"taraflar": ["ming-hanedani"], "kimlik": "m-600005", "toprak": true, "onem": 2, "dunya": 1, "bolge_onem": 3, "puan_s": "v2", "bolge": 1, "t": "1367-10-01", "tur": "fetih", "etiket": ["askeri", "konu-askeri", "konu-siyasi"], "kapsam": "dis", "b": "Suzhou Zhu Yuanzhang'a düştü", "yer_kon": [31.3, 120.59], "gun": "1 Ekim 1367", "yer": "Suzhou", "d": "Zhang Shicheng'in başkenti Pingjiang (Suzhou) 1 Ekim 1367'de Zhu Yuanzhang'ın kuvvetlerine düştü.", "kaynak": "明史 卷1 (https://zh.wikisource.org/wiki/明史_(維基文庫點校本)/卷1); 元史 卷47 (https://zh.wikisource.org/wiki/元史_(維基文庫點校本)/卷047); Hok-Lam Chan, \"The 'Song' Dynasty Legacy\", Harvard Journal of Asiatic Studies 68/1 (2008), s.115, https://www.jstor.org/stable/40213653"},
{"taraflar": ["mogulistan", "ming-hanedani"], "kimlik": "m-600006", "toprak": true, "onem": 2, "dunya": 1, "bolge_onem": 3, "puan_s": "v2", "bolge": 1, "t": "1473-01-01", "tur": "fetih", "etiket": ["askeri", "konu-askeri", "konu-siyasi"], "kapsam": "dis", "b": "Turfan hükümdarı Ali Hami'yi işgal etti", "yer_kon": [42.828, 93.515], "gun": "1473", "yer": "Hami", "d": "Turfan hükümdarı Ali 1473'te Hami'yi ele geçirdi ve Ming'in verdiği mührü aldı.", "kaynak": "M. Rossabi, \"Ming China and Turfan, 1406-1517\", Central Asiatic Journal 16/3 (1972), s.216, https://www.jstor.org/stable/41926952"},
{"taraflar": ["mogulistan", "ming-hanedani"], "kimlik": "m-600007", "toprak": true, "onem": 2, "dunya": 1, "bolge_onem": 3, "puan_s": "v2", "bolge": 1, "t": "1482-06-15", "tur": "fetih", "etiket": ["askeri", "konu-askeri", "konu-siyasi"], "kapsam": "dis", "b": "Han Shen Hami'yi geri aldı", "yer_kon": [42.828, 93.515], "gun": "15 Haziran 1482'ye kadar", "yer": "Hami", "d": "Hami beyi Han Shen 2 Mayıs 1482'de yola çıktı ve haziran ortasına kadar şehri Turfanlılardan geri aldı.", "kaynak": "M. Rossabi, \"Ming China and Turfan, 1406-1517\", Central Asiatic Journal 16/3 (1972), s.218, https://www.jstor.org/stable/41926952", "ic_not": "gün en geç tarih (15.6.1482'ye kadar geri alınmıştı); sefer 2 Mayıs 1482'de başladı"},
{"taraflar": ["azuchi-momoyama"], "kimlik": "m-608001", "toprak": false, "onem": 3, "dunya": 1, "bolge_onem": 3, "puan_s": "v2", "bolge": 1, "t": "1580-06-09", "tur": "siyaset", "etiket": ["konu-siyasi", "konu-din"], "kapsam": "ic", "b": "Ōmura Sumitada Nagasaki'yi Cizvitlere bağışladı", "yer_kon": [32.75, 129.878], "gun": "9 Haziran 1580", "yer": "Nagasaki", "d": "Ōmura Sumitada ve oğlu, Nagasaki ile Mogi'yi Cizvit Pederlerine bağışladı; liman resimlerini ve hâkimiyeti kendilerinde tuttular.", "kaynak": "D. Pacheco, The Founding of the Port of Nagasaki and its Cession to the Society of Jesus, Monumenta Nipponica 25/3-4 (1970), s.313-314, 322, https://www.jstor.org/stable/2383539"},
{"taraflar": ["babur-imparatorlugu", "sur-hanedani"], "kimlik": "m-630001", "toprak": true, "onem": 3, "dunya": 1, "bolge_onem": 3, "puan_s": "v2", "bolge": 1, "t": "1559-01-01", "tur": "fetih", "etiket": ["askeri", "konu-askeri"], "kapsam": "dis", "b": "Bâbürlüler Gwalior ve Jaunpur'u Sûrîlerden aldı", "yer_kon": [26.23, 78.17], "gun": "1559", "yer": "Gwalior, Jaunpur", "d": "Ekber'in ordusu Gwalior kalesini kuşatma sonunda teslim aldı; Ali Kulı Han da Jaunpur'u İbrahim Sûr'dan savaşsız aldı.", "kaynak": "Abu'l-Fazl, Akbarnama II, çev. H. Beveridge, https://archive.org/details/in.ernet.dli.2015.55649 · The Cambridge History of India c.IV, The Mughul Period"},
{"taraflar": ["behmeni", "nayak-devletleri"], "kimlik": "m-632101", "t": "1365-01-01", "b": "Varangal hâkimi Golconda'yı Behmenîlere bıraktı", "yer_kon": [17.38, 78.4], "gun": "1365", "yer": "Golkonda", "d": "Behmenî Sultanı I. Muhammed'in uzun Telangana seferinin sonunda Kanhayya Nayak, tazminat ve fillerle birlikte Golconda'yı bırakarak barış yaptı.", "toprak": true, "onem": 3, "dunya": 1, "bolge_onem": 3, "puan_s": "v2", "bolge": 1, "tur": "fetih", "etiket": ["askeri", "konu-askeri"], "kapsam": "dis", "kaynak": "The Cambridge History of India c.III, Turks and Afghans (W. Haig, 1928), https://archive.org/details/cambridgehistory03wols"},
{"taraflar": ["behmeni", "nayak-devletleri"], "kimlik": "m-632102", "t": "1424-01-01", "b": "Behmenîler Varangal'ı aldı", "yer_kon": [17.97, 79.6], "gun": "1424", "yer": "Varangal", "d": "Ahmed Şah Behmenî Telangana'ya girip Varangal'ı ele geçirdi; Varangal racası öldürüldü.", "toprak": true, "onem": 3, "dunya": 1, "bolge_onem": 3, "puan_s": "v2", "bolge": 1, "tur": "fetih", "etiket": ["askeri", "konu-askeri"], "kapsam": "dis", "kaynak": "The Cambridge History of India c.III, Turks and Afghans (W. Haig, 1928), https://archive.org/details/cambridgehistory03wols"},
{"taraflar": ["babur-imparatorlugu", "sur-hanedani"], "kimlik": "m-632001", "toprak": true, "onem": 3, "dunya": 1, "bolge_onem": 3, "puan_s": "v2", "bolge": 1, "t": "1561-01-01", "tur": "fetih", "etiket": ["askeri", "konu-askeri"], "kapsam": "dis", "b": "Çunâr kalesi Bâbürlülere teslim edildi", "yer_kon": [25.127, 82.878], "gun": "1561", "yer": "Çunâr", "d": "Ekber'in gönderdiği Âsaf Han, Ganj üzerindeki Afgan kalesi Çunâr'ı teslim aldı; kale imparatorluğun doğudaki ileri karakolu oldu.", "kaynak": "The Cambridge History of India c.IV, The Mughul Period, s.81 (https://archive.org/details/CambridgeHistoryOfIndiaVol.4TheMughulPeriod); Abu'l-Fazl, Akbarnama II, çev. H. Beveridge (https://archive.org/details/in.ernet.dli.2015.55649): kale Âdilî'nin oğlundan sonra Afgan Fattu'nun elindeydi, o da Âsaf Han'a teslim oldu"},
{"taraflar": ["azuchi-momoyama", "joseon"], "kimlik": "m-616002", "toprak": true, "onem": 3, "dunya": 1, "bolge_onem": 4, "puan_s": "v2", "bolge": 1, "t": "1592-06-12", "tur": "savas", "etiket": ["askeri", "konu-askeri"], "kapsam": "dis", "b": "Japon ordusu Seul'e girdi", "yer_kon": [37.566, 126.978], "gun": "12 Haziran 1592 (kamerî 5/3)", "yer": "Seul", "d": "Japon kuvvetleri, kralın kuzeye çekildiği Joseon başkenti Seul'e girdi; şehir 1593 baharına kadar Japon işgalinde kaldı.", "kaynak": "Sinpyeon Han'guksa (Kore Ulusal Tarih Kurumu) c.29, Imjin savaşının gelişimi, https://contents.history.go.kr/front/nh/view.do?levelId=nh_029_0020_0020_0010"},
{"taraflar": ["azuchi-momoyama", "joseon"], "kimlik": "m-616001", "toprak": true, "onem": 3, "dunya": 1, "bolge_onem": 4, "puan_s": "v2", "bolge": 1, "t": "1593-05-19", "tur": "savas", "etiket": ["askeri", "konu-askeri"], "kapsam": "dis", "b": "Japon ordusu Seul'den çekildi", "yer_kon": [37.566, 126.978], "gun": "19 Mayıs 1593 (Jülyen 9 Mayıs; kamerî 4/19)", "yer": "Seul", "d": "Japon kuvvetleri Seul'den çekilip Kore'nin güneydoğu kıyısındaki müstahkem ordugâhlara yerleşti.", "kaynak": "Sinpyeon Han'guksa (Kore Ulusal Tarih Kurumu) c.29, Pyongyang'ın geri alınışından sonra Ming-Japon görüşmeleri, https://contents.history.go.kr/front/nh/view.do?levelId=nh_029_0020_0030_0010_0020_0010 · K. M. Swope, Crouching Tigers, Secret Weapons, The Journal of Military History 69/1 (2005), s.38, https://www.jstor.org/stable/3397041"},
{"taraflar": ["portekiz", "ternate-sultanligi"], "kimlik": "m-625001", "toprak": true, "onem": 3, "dunya": 1, "bolge_onem": 3, "puan_s": "v2", "bolge": 1, "t": "1576-01-01", "tur": "kurulus", "etiket": ["askeri", "konu-askeri", "konu-siyasi"], "kapsam": "dis", "b": "Portekiz Ambon'da ana kalesini kurdu", "yer_kon": [-3.695, 128.181], "gun": "1576", "yer": "Ambon", "d": "Hitu'dan ayrılan Portekizliler 1576'da Ambon körfezinde ana kalelerini yaptı; kent kalenin çevresinde gelişti.", "kaynak": "T. Mostert, Spice War (doktora tezi, Leiden 2023), https://hdl.handle.net/1887/3589588, s.49-50"},
{"taraflar": ["sur-hanedani", "babur-imparatorlugu"], "kimlik": "m-625002", "toprak": true, "onem": 3, "dunya": 1, "bolge_onem": 3, "puan_s": "v2", "bolge": 1, "t": "1540-11-01", "tur": "fetih", "etiket": ["askeri", "konu-askeri", "konu-siyasi"], "kapsam": "dis", "b": "Hümayun Lahor'dan ayrıldı; kent Şîr Şah'a kaldı", "yer_kon": [31.549, 74.343], "gun": "Ekim 1540 sonu", "yer": "Lahor", "d": "Kannevc yenilgisinden sonra Lahor'a çekilen Hümayun 1540 Ekim sonunda kuzeybatıya yürüdü; kent Sur yönetimine geçti.", "kaynak": "K. R. Qanungo, Sher Shah (Kar, Majumder & Co., 1921), s.229, https://archive.org/details/in.ernet.dli.2015.52228"},
{"taraflar": ["babur-imparatorlugu", "sur-hanedani"], "kimlik": "m-625003", "toprak": true, "onem": 3, "dunya": 1, "bolge_onem": 3, "puan_s": "v2", "bolge": 1, "t": "1555-02-24", "tur": "fetih", "etiket": ["askeri", "konu-askeri"], "kapsam": "dis", "b": "Hümayun Lahor'a yeniden girdi", "yer_kon": [31.549, 74.343], "gun": "24 Şubat 1555", "yer": "Lahor", "d": "Hindistan seferine çıkan Hümayun 24 Şubat 1555'te Lahor'a girdi; Sur yönetiminin kentteki on beş yıllık dönemi sona erdi.", "kaynak": "Abu'l-Fazl, Akbarnama I, çev. H. Beveridge (1907), s.624, https://archive.org/details/in.ernet.dli.2015.55648; Ishwari Prasad, The Life and Times of Humayun (1955), s.337, https://archive.org/details/dli.ernet.507583"},
{"taraflar": ["maratha", "babur-imparatorlugu"], "kimlik": "m-625004", "toprak": true, "onem": 3, "dunya": 1, "bolge_onem": 3, "puan_s": "v2", "bolge": 1, "t": "1759-11-09", "tur": "fetih", "etiket": ["askeri", "konu-askeri"], "kapsam": "dis", "b": "Ahmednagar kalesi Marathalara geçti", "yer_kon": [19.095, 74.749], "gun": "9 Kasım 1759", "yer": "Ahmednagar", "d": "Marathalar Ahmednagar kalesini anlaşmayla teslim aldı.", "kaynak": "The Cambridge History of India, c.IV (1937), https://archive.org/details/CambridgeHistoryOfIndiaVol.4TheMughulPeriod"},
{"taraflar": ["mogulistan", "ming-hanedani"], "kimlik": "m-600008", "toprak": true, "onem": 2, "dunya": 1, "bolge_onem": 3, "puan_s": "v2", "bolge": 1, "t": "1493-01-01", "tur": "fetih", "etiket": ["askeri", "konu-askeri", "konu-siyasi"], "kapsam": "dis", "b": "Turfan Hami'yi yeniden ele geçirdi", "yer_kon": [42.828, 93.515], "gun": "1493", "yer": "Hami", "d": "Turfan hükümdarı Ahmed 1493'te Hami'ye saldırdı ve beyi Shan-pa'yı esir aldı.", "kaynak": "M. Rossabi, \"Ming China and Turfan, 1406-1517\", Central Asiatic Journal 16/3 (1972), s.220, https://www.jstor.org/stable/41926952"},
{"taraflar": ["mogulistan", "ming-hanedani"], "kimlik": "m-600009", "toprak": true, "onem": 2, "dunya": 1, "bolge_onem": 3, "puan_s": "v2", "bolge": 1, "t": "1495-01-01", "tur": "fetih", "etiket": ["askeri", "konu-askeri", "konu-siyasi"], "kapsam": "dis", "b": "Ming kuvvetleri Hami'yi geri aldı", "yer_kon": [42.828, 93.515], "gun": "1495", "yer": "Hami", "d": "Ahmed şehri boşalttı; Kansu valisi Hsü Chin 1495'te Hami'yi geri aldı.", "kaynak": "M. Rossabi, \"Ming China and Turfan, 1406-1517\", Central Asiatic Journal 16/3 (1972), s.220, https://www.jstor.org/stable/41926952"},
{"taraflar": ["sovyet-rusya", "kolcak-omsk-hukumeti"], "kimlik": "m-232874", "toprak": true, "onem": 2, "dunya": 1, "bolge_onem": 3, "puan_s": "v2", "bolge": 1, "t": "1919-12-02", "tur": "fetih", "etiket": ["askeri", "konu-askeri", "konu-siyasi"], "kapsam": "dis", "b": "Partizanlar Semipalatinsk'e girdi", "yer_kon": [50.411, 80.227], "gun": "2 Aralık 1919", "yer": "Semipalatinsk", "d": "Kızıl partizan alayları 2 Aralık 1919'da Semipalatinsk'e girdi.", "kaynak": "Ларьков-Шишкин, «Партизанское движение в Сибири», Власть и общество в Сибири в XX веке 4 (2013) 76-114, https://zaimka.ru/larkov-shishkin-partisans/"},
{"taraflar": ["sovyet-rusya", "kolcak-omsk-hukumeti"], "kimlik": "m-232875", "toprak": true, "onem": 2, "dunya": 1, "bolge_onem": 3, "puan_s": "v2", "bolge": 1, "t": "1919-12-10", "tur": "fetih", "etiket": ["askeri", "konu-askeri", "konu-siyasi"], "kapsam": "dis", "b": "Partizanlar Barnaul'a girdi", "yer_kon": [53.348, 83.778], "gun": "10 Aralık 1919", "yer": "Barnaul", "d": "Kızıl partizan alayları 10 Aralık 1919'da Barnaul'a girdi.", "kaynak": "Ларьков-Шишкин, «Партизанское движение в Сибири», Власть и общество в Сибири в XX веке 4 (2013) 76-114, https://zaimka.ru/larkov-shishkin-partisans/"},
{"taraflar": ["sovyet-rusya", "kolcak-omsk-hukumeti"], "kimlik": "m-232876", "toprak": true, "onem": 2, "dunya": 1, "bolge_onem": 3, "puan_s": "v2", "bolge": 1, "t": "1920-01-06", "tur": "fetih", "etiket": ["askeri", "konu-askeri", "konu-siyasi"], "kapsam": "dis", "b": "Kızıl Ordu Krasnoyarsk'a girdi", "yer_kon": [56.0106, 92.8526], "gun": "6 Ocak 1920", "yer": "Krasnoyarsk", "d": "5. Kızıl Ordu'nun öncü birlikleri 6 Ocak 1920 akşamı şehre girdi.", "kaynak": "Е.А. Воног, Международная интервенция и гражданская война в России и на Русском Севере, М. 2020, s.37-38, https://history.ru/uploads/media/default/0001/82/2fed9c388bc14873af3dd32b8e551d41ac022b5d.pdf"},
{"taraflar": ["meiji-japonya", "fransiz-cinhindi"], "kimlik": "m-232877", "toprak": true, "onem": 2, "dunya": 1, "bolge_onem": 3, "puan_s": "v2", "bolge": 1, "t": "1945-03-09", "tur": "isgal", "etiket": ["askeri", "konu-askeri", "konu-siyasi"], "kapsam": "dis", "b": "Japon darbesi Hanoi'de Fransız yönetimine son verdi", "yer_kon": [21.028, 105.834], "gun": "9 Mart 1945", "yer": "Hanoi", "d": "Japonya 9 Mart 1945 darbesiyle Çinhindi'ndeki Fransız yönetimini devirdi.", "kaynak": "Phan Văn Cả, Science & Technology Development (VNU-HCM) 19/X4 (2016) s.82, 90, https://stdj.scienceandtechnology.com.vn/index.php/stdj/article/download/719/1102"},
{"taraflar": ["meiji-japonya"], "kimlik": "m-232878", "toprak": true, "onem": 2, "dunya": 1, "bolge_onem": 3, "puan_s": "v2", "bolge": 1, "t": "1945-08-19", "tur": "isgal", "etiket": ["askeri", "konu-askeri", "konu-siyasi"], "kapsam": "dis", "b": "Việt Minh Hanoi'de yönetimi ele aldı", "yer_kon": [21.028, 105.834], "gun": "19 Ağustos 1945", "yer": "Hanoi", "d": "19 Ağustos 1945'te halk hareketi Hanoi'de iktidarı aldı.", "kaynak": "Phạm Hồng Tung, Tạp chí Lịch sử Đảng 4-2025 s.41, https://vjol.info.vn/tclichsuDang/article/download/141418/115582"},
{"taraflar": ["meiji-japonya", "cin-cumhuriyeti"], "kimlik": "m-232879", "toprak": true, "onem": 2, "dunya": 1, "bolge_onem": 3, "puan_s": "v2", "bolge": 1, "t": "1937-08-26", "tur": "isgal", "etiket": ["askeri", "konu-askeri", "konu-siyasi"], "kapsam": "dis", "b": "Japon kuvvetleri Kalgan'ı aldı", "yer_kon": [40.812, 114.879], "gun": "26 Ağustos 1937", "yer": "Kalgan", "d": "Kalgan 1937 Ağustosunda Japon kuvvetlerinin eline geçti; Tokyo Mahkemesi kararı 26 Ağustos gününü verir.", "kaynak": "IMTFE Judgment (1948) s.349, https://crimeofaggression.info/documents/6/1948_Tokyo_Judgment.pdf"},
{"taraflar": ["meiji-japonya", "cin-cumhuriyeti"], "kimlik": "m-232880", "toprak": true, "onem": 2, "dunya": 1, "bolge_onem": 3, "puan_s": "v2", "bolge": 1, "t": "1945-08-21", "tur": "isgal", "etiket": ["askeri", "konu-askeri", "konu-siyasi"], "kapsam": "dis", "b": "Kalgan önünde Japon ve İç Moğol direnişi bitti", "yer_kon": [40.812, 114.879], "gun": "21 Ağustos 1945", "yer": "Kalgan", "d": "Kalgan'ın kuzeybatısındaki müstahkem mevkide savunucular 21 Ağustos 1945'e kadar direndi; ardından Sovyet-Moğol grubu Çin Seddi'ni aştı.", "kaynak": "D.M. Glantz, August Storm, Leavenworth Papers No. 7 (1983) s.103, https://archive.org/details/leavenworth-papers-no.-7-august-storm-the-soviet-1945-strategic-offensive-in-man"}
];
