// =====================================================================
// İNCE KÜNYE — KUZEY AMERİKA (INCE-KUZEY-AMERIKA, 30 Eylül 2026)
// Şartname: oturumlar/INCE-KUNYE-ORTAK.md · koordinatör: YILDIRIM BAYEZIT
// =====================================================================
// ⚠️ index.html'e BAĞLANMADI — bağlamak koordinatörün işi.
// Bağlayıcı: app.js cokTarafliKronolojiEkle — her madde `taraflar[]`daki
// HER künyeye EKLENİR (ezmez).
//
// KAYNAK: TDV bu halklar için birincil OLAMAZ (inuit/dene/kri/sosoni slug'ları
// 302 — koordinatör ölçümü). Her madde kurumsal/akademik kaynağı ADIYLA taşır;
// alıntılar yalnız bu oturumda AÇILAN sayfalardan alındı:
//   Dictionary of Canadian Biography (Univ. of Toronto / Univ. Laval) — biographi.ca
//   The Canadian Encyclopedia (Historica Canada)
//   Journals of the Lewis and Clark Expedition (Univ. of Nebraska–Lincoln, ed. G. Moulton)
//   U.S. National Park Service (Civil War battle unit kayıtları, Bear Hunter)
//   New Georgia Encyclopedia (Georgia Humanities / Univ. of Georgia Press)
//   Tennessee Encyclopedia (Tennessee Historical Society)
// Wikipedia KULLANILMADI.
//
// TARİH: halk sahası ≠ devlet — kuruluş/yıkılış günü YAZILMADI. Künyelerin
// f:"1281-01-01"i "araştırılmamış" işaretidir, maddeye taşınmadı.
// Gün yalnız kaynak GÜN yazdıysa yazıldı; yoksa t:"YYYY-01-01" + gun + ic_not_t.
// Künye içindeki kronoloji maddeleri TEKRARLANMADI (devletler.js'ten okundu).
// =====================================================================

window.KRONOLOJI_COK_INCE_KUZEY_AMERIKA = [

// ── İNUİT (23.586 yerleşim-yıl · künye içi 4: 1281 · 1721 · 1867 · 1880) ──
{ kimlik:"m-011603","toprak":false,  onem:3, dunya:2, bolge_onem:2, puan_s:"v2", t:"1576-08-01", k:"temas", tur:"diplomasi", b:"Frobisher'in seferi Baffin kıyısında İnuit ile karşılaştı — ilk kayıtlı İngiliz-İnuit teması",
  gun:"Ağustos 1576 sonu (kaynak gün vermez)",
  ic_not_t:"DCB: kıyı 28 Temmuz 1576'da görüldü; İnuit ile ticaret 'late August'. Kaynak gün vermiyor, ay veriyor: t 1576-08-01.",
  yer:"Frobisher Körfezi (Baffin Adası)", yer_kon:[63.75,-68.5], kisiler:"Martin Frobisher",
  d:"Kuzeybatı Geçidi'ni arayan Martin Frobisher, Baffin Adası'nın güneydoğusundaki körfeze girdi ve kayıklarla gelen İnuit ile et ve kürk karşılığında ticaret yaptı. Karaya çıkan beş tayfadan bir daha haber alınamadı. Frobisher de dönüşte kayığıyla gemiye yanaşan bir İnuk'u yakalayıp İngiltere'ye götürdü; adam Londra'da kısa sürede öldü. Bu olay, İnuit ile Avrupalıların doğrudan ve kayıtlı ilk karşılaşmalarından biridir.",
  kaynak:"Dictionary of Canadian Biography, 'FROBISHER, Sir MARTIN' (vol. 1): \"In late August, natives came to the ship to trade meat and furs\"; beş adamın kaybı; yakalanan İnuk'un Londra'da ölümü",
  taraflar:["inuit","ingiltere"], etiket:["konu-kesif","konu-diplomasi"], ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [celiski]: Yıl 1576 tutarlı. Gün: DCB 'late August' der; ikincil özetler ilk temas için 19 Ağustos verir. Birincil (Hall günlüğü) okunmadığı için gün seçilmedi; kayıt 'yıl' hassasiyetinde kalmalı. Uyarı: 'ilk kayıtlı İngiliz-İnuit teması' iddiası doğru ama 'Avrupalı-İnuit ilk temas' değil (Norse temasları önce). [k2: EBSCO Research Starters, 'Martin Frobisher's Voyages' https://www.ebsco.com/research-starters/history/martin-frobishers-voyages (arama özeti): ilk İnuit teması ~19 Ağustos 1576, beş denizcinin kaybı 21 Ağustos; Hall'un günlüğü Stefansson (ed.), Three Voyages of Martin Frobisher — OKUNMADI] ÖNERİ (uygulanmadı, karar KASA/Emre): t değişmez (1576-01-01). gun alanı: 'Ağustos sonu' → '19-21 Ağustos 1576 (ikincil; birincil okunmadı)'. SONUÇ (31.12.2026): t 1576-01-01 → 1576-08-01. Dayanak: Dictionary of Canadian Biography, c. 1, «FROBISHER, Sir MARTIN» (akademik, yazarlı): «In late August». Gün hâlâ seçilmedi.", kesinlik:"ay" },

{ kimlik:"m-013840","toprak":false,  onem:2, dunya:1, bolge_onem:1, puan_s:"v2", t:"1771-01-01", k:"din",tur:"din", b:"Moravya misyonerleri Labrador'da Nain'i kurdu",
  gun:"1771 (kaynak yıl verir)",
  ic_not_t:"The Canadian Encyclopedia 'Nain' yalnız yılı verir.",
  yer:"Nain (Labrador)", yer_id:"Nain (Labrador)", yer_kon:[56.54,-61.69],
  d:"Moravya Kilisesi misyonerleri Labrador kıyısında ilk kalıcı misyon istasyonları olarak Nain'i kurdu. Misyon, mevsimlik göç yollarını izleyen avcı ve balıkçıların uğradığı kalıcı bir ticaret merkezine dönüştü. Labrador İnuit'inin Hristiyanlaşmasının ve Avrupa ticaretine bağlanmasının başlangıç noktalarından biridir.",
  kaynak:"The Canadian Encyclopedia (Historica Canada), 'Nain': \"chosen by the MORAVIANS in 1771 as their first mission\"",
  taraflar:["inuit"], etiket:["konu-din","konu-ekonomi"], ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [teyit]: Çift teyit (yıl): Canadian Encyclopedia + DCB Haven / Hiller; Nain 1771, Okak 1776, Hopedale 1782. Gün yok → 1771-01-01 doğru hassasiyet. DCB ve Hiller metinleri arama özeti düzeyinde okundu. [k2: Dictionary of Canadian Biography, 'HAVEN, JENS' vol. 4, https://www.biographi.ca/en/bio/haven_jens_4E.html (arama özeti); Hiller (MUN), https://research.library.mun.ca/6833/1/J_K_Hiller.pdf (arama özeti); Canadian Encyclopedia 'Moravian Missions in Labrador']" },

{ kimlik:"m-013848","toprak":false,  onem:2, dunya:1, bolge_onem:1, puan_s:"v2", t:"1771-07-17", k:"catisma", tur:"askeri", b:"Bloody Falls katliamı — Hearne'ün Dene kılavuzları Coppermine ağzında İnuit'e saldırdı",
  gun:"17 Temmuz 1771 (DCB)",
  yer:"Bloody Falls (Coppermine Irmağı)", yer_kon:[67.745,-115.37], kisiler:"Samuel Hearne, Matonabbee",
  d:"Hudson's Bay Company adına Coppermine Irmağı'na ulaşan Samuel Hearne'e Matonabbee önderliğinde Chipewyan (Dene) kılavuzlar eşlik ediyordu. Irmağın denize yakın bir çağlayanında kamp kurmuş bir İnuit topluluğu, Dene savaşçılarının baskınında katledildi. Hearne olaya seyirci kaldığını yazar. Olay, Dene ile İnuit arasındaki eski düşmanlığın belgelenmiş en ağır örneğidir.",
  kaynak:"Dictionary of Canadian Biography, 'HEARNE, SAMUEL' (vol. 4): Coppermine'e varış \"14 July 1771\", katliam \"17 July 1771\"; Hearne'ün \"stood neuter in the rear\" sözü",
  taraflar:["inuit","dene"], etiket:["konu-askeri","konu-kesif"] },

// ── DENE (8.040) · KRİ (2.383) ──
{ kimlik:"m-015952","ic_not_ikiz":"HAVVA1850-0101: 1870-07-15 «Devir yürürlüğe girdi; Rupert Toprakları Kanada'ya geçti (300.000 sterlin).» kaydı aynı olaydı, buraya birleştirildi. Birleşen kaydın kaynağı: Canadian Encyclopedia, Rupert's Land. || HAVVA1850-0101: 1870-07-15 «Rupert's Land ve Kuzeybatı Toprakları Kanada'ya devredildi» kaydı aynı olaydı, buraya birleştirildi.","toprak":true,  onem:4, dunya:2, bolge_onem:3, puan_s:"v2", odak_yer:["York Factory","Fort Garry (Kızıl Irmak Kolonisi)","Norway House","Fort Edmonton","Iqaluktuuttiaq (Cambridge Bay)"], t:"1870-07-15", k:"idari",tur:"idari", b:"Rupert's Land ve Kuzeybatı Toprakları Kanada'ya devredildi",
  gun:"15 Temmuz 1870 (The Canadian Encyclopedia)",
  yer:"Rupert's Land", odak_kimlik:["kri","dene"],
  d:"Hudson's Bay Company, 19 Kasım 1869'da imzaladığı devir senediyle bölgedeki haklarını İngiliz tacına bıraktı; taç da toprakları Kanada'ya verdi; şirkete 300.000 sterlin ödendi. Kızıl Irmak direnişi yüzünden gecikmeli olarak 15 Temmuz 1870'te yürürlüğe giren devirle Kri ve Dene yurtlarının büyük kısmı, halklara danışılmadan Kanada'nın idaresine geçti. Sonraki Numaralı Antlaşmalar (1871-1921) bu devrin sonucudur.",
  kaynak:"The Canadian Encyclopedia (Historica Canada), 'Rupert's Land': \"deed of transfer … on 19 November 1869\"; devir \"15 July 1870\"; bedel \"£300,000\"",
  taraflar:["kri","dene","kanada","ruperts-land"], etiket:["konu-idari","konu-toprak"] },

{ kimlik:"m-016054","toprak":true,  onem:3, dunya:1, bolge_onem:2, puan_s:"v2", t:"1874-09-15", k:"antlasma",tur:"antlasma", b:"4 Numaralı Antlaşma (Qu'Appelle) — Ova Krileri ve Saulteaux toprak devretti",
  gun:"15 Eylül 1874 (The Canadian Encyclopedia; görüşmeler 8 Eylül'de başladı — Encyclopedia of Saskatchewan)",
  yer:"Fort Qu'Appelle", yer_id:"Fort Qu'Appelle", yer_kon:[50.77,-103.79], kisiler:"Alexander Morris",
  d:"Kanada hükümeti adına Vali Alexander Morris başkanlığındaki komisyon, Fort Qu'Appelle'de Kri, Saulteaux ve Assiniboine önderleriyle görüştü. Kri önderleri, görüşmelere geçmeden önce Hudson's Bay Company'nin bu toprakları nasıl satabildiğini sordu. Günlerce süren gerginlikten sonra on üç şef antlaşmaya imza koydu ve bugünkü güney Saskatchewan'ın büyük kısmı ile komşu toprakları kapsayan yaklaşık 195.000 km² Kanada'ya bırakıldı. Karşılığında rezerv toprağı, yıllık ödeme, okul ve tarım aletleri vaat edildi.",
  kaynak:"The Canadian Encyclopedia, 'Treaty 4' (arama özeti: \"signed on 15 September 1874 at Fort Qu'Appelle\"; 195.000 km²) · Encyclopedia of Saskatchewan (Univ. of Regina), 'Treaty 4': görüşmelerin \"September 8, 1874\"te başlaması, \"thirteen chiefs placed their 'x' on the treaty\" · The Canadian Encyclopedia, «Treaty 4»",
  ic_not_d:"İmza günü TCE'nin arama özetinden; eSask sayfası günü açık yazmıyor ('That afternoon').",
  taraflar:["kri"], etiket:["konu-diplomasi","konu-toprak"], ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [teyit]: Çift teyit: Canadian Encyclopedia + CIRNAC antlaşma metni/UVic Morris neşri = 15 Eylül 1874; görüşmeler gecikmeyle 11 Eylül'e uzandı (başlangıç 8 Eylül kaynağa göre değişir), Fort Ellice katılımı 21 Eylül. Uyarı: kayıttaki 8 Eylül başlangıcı ile CIRNAC/UVic özetindeki 11 Eylül farklı; imza günü etkilenmiyor. [k2: Crown-Indigenous Relations and Northern Affairs Canada, 'Treaty Texts: Treaty No. 4', https://www.rcaanc-cirnac.gc.ca/eng/1100100028689 (15 Eylül 1874); Morris, The Treaties of Canada with the Indians (1880), UVic Confederation projesi https://hcmc.uvic.ca/confederation/en/treaty_04.html]", ic_not_birlesim:"MUKERRER-3112, silinen mükerrer: m-028044 «4 Numaralı (Qu'Appelle) Antlaşma Fort Qu'Appelle'de Kri ve Saulteaux ile imzalandı; Kri liderleri görüşmelere başlamadan önce toprakları HBC'nin nasıl satabildiğini sordu.» (1874-09-15); kaynağı: https://thecanadianencyclopedia.ca/en/article/treaty-4 ; https://en.wikipedia.org/wiki/Treaty_4" },

// ── ŞOŞONİ (2.350 · künye içi 3: 1281 · 1863-07-02 · 1868) ──
{ kimlik:"m-014492","toprak":false,  onem:3, dunya:2, bolge_onem:2, puan_s:"v2", t:"1805-08-13", k:"temas", tur:"diplomasi", b:"Lewis ve Clark seferi Şoşoni ile karşılaştı — Sacagawea kardeşi Cameahwait'i buldu",
  gun:"13 Ağustos 1805 ilk temas · 17 Ağustos Camp Fortunate'te buluşma (seferin günlükleri)",
  yer:"Lemhi Geçidi / Beaverhead", yer_kon:[45.0,-113.3], kisiler:"Meriwether Lewis, Cameahwait, Sacagawea",
  d:"Kıta Bölünme Hattı'nı geçmek için ata ihtiyaç duyan sefer, Lewis'in 13 Ağustos'ta Lemhi Geçidi'ni aşarak Lemhi Şoşonileriyle kurduğu temasla bunu sağladı. 17 Ağustos'ta Camp Fortunate'te seferin tercümanı Sacagawea, Şoşoni şefi Cameahwait'in kız kardeşi olduğunu anladı. Şoşoniler seferi atlar ve Bitterroot dağlarını aşacak bir kılavuzla donattı.",
  kaynak:"Journals of the Lewis and Clark Expedition (Univ. of Nebraska–Lincoln, ed. Gary E. Moulton), günlük kayıtları 14 ve 17 Ağustos 1805 (arama özetinden okundu) · U.S. National Park Service, 'Meeting with Cameahwait'",
  ic_not_d:"Günlük sayfaları arama özeti üzerinden okundu, tam metin açılmadı.",
  taraflar:["sosoni"], etiket:["konu-kesif","konu-diplomasi"], ic_not_birlesim:"MUKERRER-3112, silinen mükerrer: m-026808 «Lewis, Lemhi Geçidi'ni aşarak Lemhi Şoşonilerinin reisi Cameahwait ile buluştu; Sacagawea'nın tercümesiyle kurulan güven üzerine Şoşoniler seferin Bitterroot Dağları'nı aşması için at ve bilgi sağladı.» (1805-08-13); kaynağı: https://lewisandclarkresearch.org/key-figure/cameahwait ; https://lewis-clark.org/ (Lewis & Clark Trust, Cameahwait maddesi; günlük girişleri 13-26 Ağustos 1805)" },

{ kimlik:"m-015780","toprak":false,  onem:3, dunya:1, bolge_onem:2, puan_s:"v2", t:"1863-01-29", k:"catisma", tur:"askeri", b:"Bear River katliamı — Connor'un birlikleri Şoşoni kampını yok etti",
  gun:"29 Ocak 1863 (NPS)",
  yer:"Bear River (Preston yakını, Idaho)", yer_kon:[42.10,-111.91], kisiler:"Albay Patrick E. Connor, Bear Hunter",
  d:"1862-63 kışında göçmen yollarına yapılan baskınlara karşılık olarak Albay Patrick Connor komutasındaki Kaliforniya gönüllüleri, Fort Douglas'tan karda yola çıktı ve Şef Bear Hunter'ın Bear River kıyısındaki kışlık kampına şafakta saldırdı. Kuzeybatı Şoşonilerinden kadın ve çocuklar dahil yaklaşık 250 kişi öldürüldü. Batıdaki yerli halklara karşı en kanlı tek günlük saldırılardan biridir; ardından gelen Fort Bridger Antlaşması'nın (Temmuz 1863) zeminini hazırladı.",
  kaynak:"U.S. National Park Service, The Civil War battle unit / Bear Hunter kayıtları: \"Shortly after dawn on January 29\"; kayıplar ~250 Şoşoni",
  taraflar:["sosoni"], etiket:["konu-askeri"], ic_not_birlesim:"MUKERRER-3112, silinen mükerrer: m-027782 «Albay Patrick Connor komutasındaki Kaliforniya Gönüllüleri, Bear River kıyısındaki Kuzeybatı Şoşoni kışlak köyüne saldırdı; yüzlerce Şoşoni öldü.» (1863-01-29); kaynağı: National Park Service, Bear River Massacre Site (NHL belgeleri) ; BYU Religious Studies Center https://rsc.byu.edu/civil-war-saints/bear-river-massacre-new-historical-evidence" },

// ── CREEK (1.286 · künye içi 4: 1813 · 1814 · 1814 · 1832) ──
{ kimlik:"m-014122","toprak":false,  onem:3, dunya:1, bolge_onem:2, puan_s:"v2", odak_yer:["New Amsterdam (New York)"], t:"1790-08-07", k:"antlasma",tur:"antlasma", b:"New York Antlaşması — McGillivray Creek'in ulusal önderi olarak ABD ile antlaştı",
  gun:"7 Ağustos 1790 (Avalon; NARA)",
  ic_not_t:"New Georgia Encyclopedia gün vermez.",
  yer:"New York", kisiler:"Alexander McGillivray", odak_kimlik:"creek-konfederasyonu",
  d:"Creek (Muscogee) önderi Alexander McGillivray, ABD federal hükümetiyle imzalanan ilk büyük Creek antlaşmasıyla Georgia'nın toprak taleplerinin bir kısmını kabul etti; karşılığında federal güvence aldı. Antlaşma, McGillivray'in Creek Konfederasyonu'nun ulusal önderi konumunu pekiştirdi.",
  kaynak:"New Georgia Encyclopedia (Georgia Humanities / Univ. of Georgia Press), 'Creek Indians': \"The first treaty, the Treaty of New York, solidified Alexander McGillivray's position as a national leader of the Muscogee\"",
  taraflar:["creek-konfederasyonu"], etiket:["konu-diplomasi","konu-toprak"], ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [duzeltme]: Çift teyit (birincil neşir): Avalon antlaşma metni + NARA kataloğu = 7 Ağustos 1790. Onay belgesi 13 Ağustos 1790. Konvansiyon: antlaşma imza günü. [k2: Avalon Project (Yale Law School), 'Treaty with the Creeks 1790', https://avalon.law.yale.edu/18th_century/cre1790.asp: 'in the city of New York… seventh day of August'; U.S. National Archives, Ratified Indian Treaty 17: Creeks - New York, August 7, 1790 (arama özeti)] ÖNERİ (uygulanmadı, karar KASA/Emre): t: 1790-01-01 → 1790-08-07, gun: '1790 (kaynak yıl verir)' → '7 Ağustos 1790 (Avalon; NARA)', neden: birincil metin gün veriyor. 16.12 TARİH DÜZELTİLDİ: 1790-01-01 → 1790-08-07; çift teyit: k1 Avalon Project (Yale Law School), 'Treaty with the Creeks 1790' antlaşma metni neşri ('in the city of New York… seventh day of August') + k2 U.S. National Archives, Ratified Indian Treaty 17: Creeks - New York, August 7, 1790 (birincil belge kataloğu). Konvansiyon: imza günü (onay 13 Ağustos 1790). Değişmez 2: bu dosya Değişmez 2 evreninde değil; 1790-08 civarında d:/v: kırılması yok (16.12 hafif ölçüm)." },

{ kimlik:"m-014950","toprak":true,  onem:3, dunya:1, bolge_onem:2, puan_s:"v2", odak_yer:["Ocmulgee","Coweta (Creek/Mvskoke Konfederasyonu — Aşağı Kasabalar merkezi)"], t:"1825-02-12", k:"antlasma",tur:"antlasma", b:"Indian Springs Antlaşması — McIntosh Georgia'daki bütün Creek topraklarını devretti, meclis onu idama mahkûm etti",
  gun:"12 Şubat 1825",
  ic_not_t:"New Georgia Encyclopedia gün vermez; McIntosh'un ölüm günü de yazmaz.",
  yer:"Indian Springs (Georgia)", kisiler:"William McIntosh", odak_kimlik:"creek-konfederasyonu",
  d:"Georgia temsilcilerinin rüşvetle kazandığı Creek önderi William McIntosh, eyaletteki bütün Muscogee topraklarını devreden antlaşmayı imzaladı. Creek meclisi bu ihaneti idamla cezalandırmaya karar verdi. 24 Ocak 1826'da Washington'da imzalanan yeni antlaşma Indian Springs Antlaşması'nı geçersiz saydı ve Creek ulusu Georgia'daki topraklarının çoğunu bu antlaşmayla bıraktı.",
  kaynak:"New Georgia Encyclopedia, 'Creek Indians': \"In the Treaty of Indian Springs (1825), Georgia agents bribed Muscogee leader William McIntosh to sign away all Muscogee territory in the state\"; meclisin McIntosh'u ölüme mahkûm etmesi · C. J. Kappler, Indian Affairs: Laws and Treaties, c. II, «Treaty with the Creeks, 1826» (archive.org/stream/bp_996062-2, okundu 01.01.2027): «is hereby declared to be null and void, to every intent and purpose whatsoever»",
  taraflar:["creek-konfederasyonu"], etiket:["konu-toprak","konu-siyasi"], ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [duzeltme]: Çift teyit: Georgia Encyclopedia (McIntosh maddesi) + Encyclopedia of Alabama, Kappler 7 Stat. 237 ile; imza günü 12 Şubat 1825 (ek madde 14 Şubat). Birinci kaynak aynı ansiklopedinin başka maddesinde günü vermiş. Konvansiyon: antlaşma imza günü. [k2: New Georgia Encyclopedia, 'William McIntosh' (tarihî işaret: 'here on February 12, 1825'), https://www.georgiaencyclopedia.org/articles/history-archaeology/william-mcintosh-ca-1778-1825/; Encyclopedia of Alabama, 'Treaty of Indian Springs (1825)': 12 Şubat 1825, Senato onayı 7 Mart 1825; Kappler/7 Stat. 237 (govinfo)] ÖNERİ (uygulanmadı, karar KASA/Emre): t: 1825-01-01 → 1825-02-12, gun: '1825 (kaynak yıl verir)' → '12 Şubat 1825', neden: iki kaynak gün veriyor. 16.12 TARİH DÜZELTİLDİ: 1825-01-01 → 1825-02-12; çift teyit: k1 New Georgia Encyclopedia, 'William McIntosh' ('February 12, 1825') + k2 Encyclopedia of Alabama, 'Treaty of Indian Springs (1825)' (12 Şubat 1825; Senato onayı 7 Mart 1825), Kappler, Indian Affairs: Laws and Treaties, 7 Stat. 237 ile. Konvansiyon: imza günü (ek madde 14 Şubat). Değişmez 2: bu dosya Değişmez 2 evreninde değil; d:/v: kırılması 1825-02-24 Modon ±30 içinde kalıyor ama bu madde onu kapatmıyordu ve kapatmıyor (16.12 hafif ölçüm, açık 0 → 0)." },

// ── HAYDA (1.155 · künye içi 3: 1281 · 1858 · 1862) ──
{ kimlik:"m-013879","toprak":false,  onem:3, dunya:2, bolge_onem:2, puan_s:"v2", t:"1774-07-01", k:"temas", tur:"diplomasi", b:"Juan Pérez'in seferi Haida Gwaii açıklarında Hayda ile karşılaştı — ilk Avrupa teması",
  gun:"Temmuz 1774 (DCB: kara 15 Temmuz'da görüldü, Hayda ile karşılaşma ertesi gün)",
  ic_not_t:"Karşılaşmanın günü DCB'de göreli ('the next day': 16 Temmuz), UVic Colonial Despatches ise varışı 18 Temmuz, karşılaşmayı birkaç gün sonra verir. Ay ortak: t 1774-07-01, ay hassasiyeti.",
  yer:"Haida Gwaii (Queen Charlotte Adaları) kuzeyi", yer_kon:[54.2,-133.0], kisiler:"Juan Josef Pérez Hernández",
  d:"Juan Pérez'in Santiago gemisiyle Kuzeybatı kıyısını keşfe gönderilen İspanyol seferi, bugünkü Haida Gwaii'nin en kuzey adası açıklarında Hayda kanolarıyla karşılaştı. Hayda, kürklerini kumaş, boncuk ve bakır parçalarıyla takas etmeye istekliydi. Bu, Hayda ile Avrupalılar arasındaki ilk belgelenmiş temastır.",
  kaynak:"Dictionary of Canadian Biography, 'PÉREZ HERNÁNDEZ, JUAN JOSEF' (vol. 4): \"offshore of the northernmost of what are now called the Queen Charlotte Islands (B.C.), the expedition encountered the Haidas\" · University of Victoria, Colonial Despatches, «Santiago» (bcgenesis.uvic.ca/santiago.html, okundu 31.12.2026): gemi Graham Adası'na 18 Temmuz'da ulaştı, Hayda ile karşılaşma birkaç gün sonra",
  taraflar:["hayda"], etiket:["konu-kesif","konu-ekonomi"], ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [celiski]: Yıl 1774 ve Haida Gwaii kuzeyi teyitli. Gün ÇELİŞKİSİ: kayıttaki gun alanı 15-16 Temmuz der; ikincil özetler 18/19 Temmuz verir. Birincil (Pérez/Crespí günlükleri, Beals) okunmadı, gün seçilmedi. Ayrıca 'ilk Avrupa teması' iddiası: Hayda ile belgelenmiş ilk temas olarak doğru, ancak 'Avrupa-yerli ilk temas' değildir (Kuzeybatı kıyısında sınırlı). [k2: Beals (çev.), Juan Pérez on the Northwest Coast: Six Documents of His Expedition in 1774, Oregon Historical Society 1989 (var olduğu doğrulandı, metin okunmadı); bcgenesis.uvic.ca ve basın özetleri: 18 Temmuz'da ulaştı / 19 Temmuz öğleden sonra Hayda kanoları] ÖNERİ (uygulanmadı, karar KASA/Emre): gun alanı: 'Temmuz 1774 (DCB 15-16; ikincil 18-19)' olarak çelişki beyanı; t 1774-01-01 → 1774-07-01'e ÇEKİLMEMELİ (ay tek kaynakta). Beals 1989 okunana kadar yıl hassasiyeti kalsın. SONUÇ (31.12.2026): iki bağımsız akademik kaynak (DCB; University of Victoria, Colonial Despatches «Santiago») ayı Temmuz 1774 verir; t 1774-07-01 ay hassasiyetiyle yazıldı.", kesinlik:"ay", ic_not_birlesim:"MUKERRER-3112, silinen mükerrer: m-026395 «Juan Pérez'in Santiago gemisi Haida Gwaii açıklarına ulaştı; Haida kanoları gemiye gelip ticaret yaptı, ilk kayıtlı Haida-Avrupalı teması (bazı araştırmacılar Rus temasını 1741'e çıkarır; gemi karaya çıkamadan ayrıldı).» (1774-07-18); kaynağı: The Canadian Encyclopedia, Haida, https://thecanadianencyclopedia.ca/en/article/haida-native-group ; https://bcgenesis.uvic.ca/santiago.html" },

// ── LAKOTA (610 · künye içi 4: 1281 · 1868 · 1876 · 1890) ──

// ── CHEROKEE (1.021 · künye içi 4: 1776 · 1777 · 1785 · 1791) ──
{ kimlik:"m-013899", onem:3, dunya:1, bolge_onem:2, puan_s:"v2", t:"1775-01-01", k:"antlasma",tur:"antlasma", b:"Sycamore Shoals'da Transilvanya Alımı — Dragging Canoe satışa karşı çıktı",
  gun:"1775 (kaynak yıl verir)",
  ic_not_t:"Tennessee Encyclopedia ayı/günü vermez.",
  yer:"Sycamore Shoals (Watauga Irmağı)", yer_kon:[36.35,-82.24], kisiler:"Richard Henderson, Dragging Canoe",
  d:"Toprak spekülatörü Richard Henderson, Sycamore Shoals'da yaklaşık 1.200 Cherokee'nin katıldığı görüşmelerde 20 milyon akrelik bir toprak parçasını satın aldı. Genç önder Dragging Canoe anlaşmayı haksız ve akılsızca bularak şiddetle kınadı. Bu ayrılık, ertesi yıl başlayan Cherokee-Amerikan savaşlarının kökündeki kopuşlardan biridir.",
  kaynak:"Tennessee Encyclopedia (Tennessee Historical Society), 'Sycamore Shoals': \"Richard Henderson negotiated with the Cherokee Indians for the purchase of a huge land tract of 20 million acres–known as the Transylvania Purchase\"; \"Dragging Canoe strongly denounced the deal\"",
  taraflar:["cherokee"], etiket:["konu-toprak","konu-diplomasi"], ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [duzeltme]: Gün BULUNDU: 1775-03-17 iki kaynakta (DNCR + antlaşma neşri); Tennessee Encyclopedia görüşme başlangıcını 14 Mart verir. Birinci kaynak ('yıl') gün vermediği için t YYYY-01-01 kalmıştı. tngenweb akademik değil (neşir kopyası), ikinci akademik kaynak (örn. Dowd) okunmadı → çift teyit eksik. [k2: Treaty with the Cherokee, 17 Mart 1775 (metin neşri, tngenweb.org/cessions/17750317.html) ve NC Dept. of Natural and Cultural Resources, 'Richard Henderson and the Transylvania Company' (dncr.nc.gov): 17 Mart 1775; Tennessee Encyclopedia 'Transylvania Purchase': görüşmeler 14 Mart'ta başladı, dört gün sonra anlaşma] ÖNERİ (uygulanmadı, karar KASA/Emre): t: 1775-01-01 → 1775-03-17, gun: '1775 (kaynak yıl verir)' → '17 Mart 1775 (14 Mart'ta görüşmeler başladı)', neden: iki kaynak imza gününü verir. Senkron/Değişmez 2 etkisi yoksa uygulanabilir." },

];
