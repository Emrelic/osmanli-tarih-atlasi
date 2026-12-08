// ============================================================================
// KİŞİ DİZİNİ — BİZANS İMPARATORLARI, dilim R4 (1081–1453)  [ROMA programı, dalga 2]
// Şema data/kisiler.js ile aynıdır (id, tur, ad, devlet, donem, not, kaynak; ek: ic_not).
// Kapsam: I. Aleksios'tan II. Manuel/VIII. Ioannes'e 13 imparator. XI. Konstantinos
//   data/kisiler.js'te ("konstantinos11") zaten var — yazılmadı. 1204-1261 İznik
//   imparatorları başka makinenin işidir — yazılmadı.
// TARİH İLKESİ: doğum/ölüm günü ve yılı için okunan kaynakta (TDV) imparator-bazlı
//   bilgi YOKTUR; bu yüzden f/t yazılmadı (uydurma yok). `donem` = saltanat, YIL
//   hassasiyetinde, TDV "Bizans" maddesindeki saltanat listesinden. Günlü olaylar
//   yalnız TDV'de gün olarak geçenlerdir.
// OKUNAN KAYNAK: TDV İslâm Ansiklopedisi — "Bizans" (islamansiklopedisi.org.tr/bizans),
//   "Cantacasin" (/cantacasin), "Miryokefalon Savaşı" (/miryokefalon-savasi),
//   "Bayezid I" (/bayezid-i). Okunmadı: ayrı imparator maddeleri (TDV'de müstakil
//   Aleksios/Manuel/Mikhail/Kantakuzenos maddesi yok; aramada çıkmadı).
// Doğum/ölüm tarihleri için ikinci basamak (Cambridge Medieval History IV, ODB,
//   TIB/Bizans akademik kaynakları) ayrıca okunmalıdır — BORÇ.
// ============================================================================
window.KISILER_BIZANS_R4 = [
{ id:"aleksios1-komnenos", tur:"yabanci-hukumdar", ad:"I. Aleksios Komnenos", devlet:"bizans", donem:"saltanat 1081–1118",
  not:"Komnenos hanedanının ilk imparatoru. Venedik'e 1082'de ticaret imtiyazı verdi; Peçeneklere karşı 29 Nisan 1091'de Levunion zaferini kazandı. 1095'te Anadolu Selçuklularına yönelmeyi planladı; İznik, 19 Haziran 1097'de Bizans'a teslim edildi.",
  ic_not:"Doğum/ölüm tarihi okunan kaynakta yok (borç).",
  kaynak:"TDV: bizans (okundu; saltanat ve olay tarihleri bu maddeden)" },
{ id:"ioannes2-komnenos", tur:"yabanci-hukumdar", ad:"II. Ioannes Komnenos", devlet:"bizans", donem:"saltanat 1118–1143",
  not:"Komnenos imparatoru. 1120'de Denizli'yi geri aldı; 1122'de Peçeneklere kesin yenilgi verdirdi; 1135'te Çankırı ve Kastamonu yönünde, 1137 ve 1142'de Kilikya ve Toros'ta sefer yaptı.",
  ic_not:"Doğum/ölüm tarihi okunan kaynakta yok (borç).",
  kaynak:"TDV: bizans (okundu)" },
{ id:"manuel1-komnenos", tur:"yabanci-hukumdar", ad:"I. Manuel Komnenos", devlet:"bizans", donem:"saltanat 1143–1180",
  not:"Komnenos imparatoru. 1147'de Norman saldırısı, 1154'te İtalya'ya çıkarma, 1158-1159'da Antakya seferi; 1161'de Konya Selçuklularıyla barış yaptı. 17 Eylül 1176'daki Myriokephalon yenilgisi Bizans'ın Anadolu'yu Türklerden geri alma umudunu tamamen yok etti.",
  ic_not:"Myriokephalon günü: TDV 'Bizans' maddesi 17 Eylül 1176 verir; TDV 'Miryokefalon Savaşı' maddesi yalnız 1176 yılını verir (çelişki değil, hassasiyet farkı). Doğum/ölüm okunmadı (borç).",
  kaynak:"TDV: bizans (okundu); TDV: miryokefalon-savasi (okundu)" },
{ id:"andronikos1-komnenos", tur:"yabanci-hukumdar", ad:"I. Andronikos Komnenos", devlet:"bizans", donem:"saltanat 1182–1185",
  not:"1182'de İstanbul'da Latinlerin katliamı yaşandı; 1185'te Normanların saldırısı sırasında saltanatı sona erdi.",
  ic_not:"Doğum/ölüm tarihi okunan kaynakta yok (borç).",
  kaynak:"TDV: bizans (okundu)" },
{ id:"isaakios2-angelos", tur:"yabanci-hukumdar", ad:"II. Isaakios Angelos", devlet:"bizans", donem:"saltanat 1185–1195",
  not:"Angelos hanedanından imparator. Saltanatı sırasında Hittin (4 Temmuz 1187) ve Kudüs'ün fethi (2 Ekim 1187) yaşandı; 1189-1190'da Barbarossa'nın ordusu Bizans topraklarından geçti.",
  ic_not:"Doğum/ölüm tarihi okunan kaynakta yok (borç). Saltanatın ikinci dönemi (1203-1204) TDV Bizans maddesinde ayrıca verilmemiştir.",
  kaynak:"TDV: bizans (okundu)" },
{ id:"aleksios3-angelos", tur:"yabanci-hukumdar", ad:"III. Aleksios Angelos", devlet:"bizans", donem:"saltanat 1195–1203",
  not:"Angelos hanedanından imparator; saltanatının sonunda, 1203'te Haçlılar İstanbul'a yöneldi.",
  ic_not:"Doğum/ölüm tarihi okunan kaynakta yok (borç).",
  kaynak:"TDV: bizans (okundu)" },
{ id:"mikhael8-palaiologos", tur:"yabanci-hukumdar", ad:"VIII. Mikhael Palaiologos", devlet:"bizans", donem:"saltanat 1259–1282",
  not:"Palaiologos hanedanının kurucusu. 1259'da Pelagonia zaferi; 25 Temmuz 1261'de İstanbul'u geri aldı ve 15 Ağustos 1261'de Ayasofya'da taç giydi. 1262, 1264 ve 1265'te Mora, Makedonya ve Yanya'da seferler yaptı; 1267'de Cenevizlilere koloni izni verdi; 1274 Lyon Konsili'ne katıldı; 1282'de Sicilya isyanı patladı.",
  ic_not:"Saltanat başlangıcı 1259 TDV listesine göre (İznik'te); İstanbul'daki taç giyme 15 Ağustos 1261. Doğum/ölüm okunmadı (borç).",
  kaynak:"TDV: bizans (okundu)" },
{ id:"andronikos2-palaiologos", tur:"yabanci-hukumdar", ad:"II. Andronikos Palaiologos", devlet:"bizans", donem:"saltanat 1282–1328",
  not:"1299'da Sırplarla, 1302'de Venedik'le barış yaptı; 27 Temmuz 1302'de Bapheus Savaşı'nda Osmanlılar karşısında yenildi; 1303-1305'te Katalan birliklerini kullandı.",
  ic_not:"Doğum/ölüm tarihi okunan kaynakta yok (borç).",
  kaynak:"TDV: bizans (okundu)" },
{ id:"andronikos3-palaiologos", tur:"yabanci-hukumdar", ad:"III. Andronikos Palaiologos", devlet:"bizans", donem:"saltanat 1328–1341",
  not:"1329'da Pelekanon'da yenildi; İznik 1 Mart 1331'de Osmanlılara geçti; 1336'da Karasi bölgesindeki gelişmeler yaşandı.",
  ic_not:"Doğum/ölüm tarihi okunan kaynakta yok (borç).",
  kaynak:"TDV: bizans (okundu)" },
{ id:"ioannes5-palaiologos", tur:"yabanci-hukumdar", ad:"V. Ioannes Palaiologos", devlet:"bizans", donem:"saltanat 1341–1391",
  not:"Uzun saltanatı boyunca Osmanlı ilerlemesiyle karşılaştı: 1346'da Orhan ile evlilik bağı kuruldu, 1347'de İstanbul'a girildi, 1352'de Dimetoka, 1354'te Gelibolu gündeme geldi; 1359'da Osmanlı ordusu İstanbul surlarına dayandı. 1369'da Roma'ya gitti, 1371 sonbaharında döndü; 26 Eylül 1371'de Sırplara karşı bir Osmanlı zaferi kazanıldı. Bayezid I, 1391'de V. Ioannes'i ve oğlu Manuel'i destekledi.",
  ic_not:"TDV 'Bizans' maddesi 1352 (Dimetoka) ve 1354 (Gelibolu) için yalnız yıl verir; olayların niteliği özet satırından kesin okunmadı. Doğum/ölüm okunmadı (borç).",
  kaynak:"TDV: bizans (okundu); TDV: bayezid-i (okundu)" },
{ id:"ioannes6-kantakuzenos", tur:"yabanci-hukumdar", ad:"VI. Ioannes Kantakuzenos", devlet:"bizans", donem:"saltanat 1347–1354 (TDV Bizans); 1347–1355 (TDV Cantacasin)",
  not:"1347'de İstanbul'a girip müşterek imparator oldu. Osmanlı kaynaklarında 'Cantacasin' adıyla anılır.",
  ic_not:"ÇELİŞKİ: TDV 'Bizans' maddesi saltanatı 1347-1354, TDV 'Cantacasin' maddesi 1347-1355 verir; üçüncü kaynakla çözülmedi (borç). Doğum/ölüm tarihi okunmadı (borç).",
  kaynak:"TDV: bizans (okundu); TDV: cantacasin (okundu)" },
{ id:"manuel2-palaiologos", tur:"yabanci-hukumdar", ad:"II. Manuel Palaiologos", devlet:"bizans", donem:"saltanat 1391–1425",
  not:"1389-1390'da Bayezid'in Batı Anadolu seferine katıldı; 1391'de tahta çıktığında İstanbul ilk kez kuşatıldı. 1393-1394'te Serez toplantısında Bayezid'e karşı Venedik'ten yardım istedi; 1396'da İstanbul'da bir Türk mahallesi, cami ve kadı kabul etmek zorunda kaldı. 10 Aralık 1399'da Avrupa'ya yardım aramaya gitti. 28 Temmuz 1402 Ankara Savaşı sonrası 1403'te Süleyman Çelebi ile anlaştı; 1421'de oğlu VIII. Ioannes'i müşterek imparator ilan etti; saltanatı 1425'te sona erdi.",
  ic_not:"1421'deki müşterek imparator ilanı TDV Bizans maddesinde VIII. Ioannes için geçer. Doğum/ölüm tarihi okunmadı (borç).",
  kaynak:"TDV: bizans (okundu); TDV: bayezid-i (okundu)" },
{ id:"ioannes8-palaiologos", tur:"yabanci-hukumdar", ad:"VIII. Ioannes Palaiologos", devlet:"bizans", donem:"saltanat 1425–1448",
  not:"1421'de müşterek imparator ilan edildi, 1425'te babası II. Manuel'in ölümüyle tek başına tahta geçti. 6 Temmuz 1439'da Floransa birliği imzalandı. 31 Ekim 1448'de öldü.",
  ic_not:"Ölüm günü (31 Ekim 1448) TDV Bizans maddesinden. Doğum tarihi okunmadı (borç).",
  kaynak:"TDV: bizans (okundu)" }
];
