// =====================================================================
// NOKTA A · HİNDİSTAN İÇİ — Sonnet hazır kıta 22
// Görev: tahta M-0638 (Kol A · nokta · Hindistan içi)
// Şartname: BES-ALTYAPI.md ③ ve M-0624 (Kol A tarifi)
//
// ═══════════ KAPSAM VE İLK TUR SONUCU ═══════════
// Mevcut veri (girdi.py, 2589 nokta) taranıp Hindistan kutusunda
// (6-36°K, 66-93°D) 128 nokta bulundu — bunların ezici çoğunluğu KIYI/
// LİMAN şehirleri (Bombay, Kalküta, Madras, Surat, Goa...) ve büyük
// başkentler (Delhi, Agra, Haydarâbâd, Leknev...). İÇ Hindistan'daki
// ikincil hanedan/bölge merkezlerinin çoğu EKSİK (Gond krallıkları,
// Bundelkhand, ikincil Rajput devletleri, Kuzeydoğu Hindistan
// krallıkları, Himalaya krallıkları — 25 aday araştırıldı).
//
// 🔴 25 ADAYDAN YALNIZ 2'Sİ BU TURDA YAZILDI — sebebi kaynak disiplini,
// eksiklik değil. CLAUDE.md §4 kırmızı çizgisi gereği (TDV yoksa
// AKADEMİK/GÜVENİLİR/BİLİMSEL kaynak şart, Vikipedi TEK DAYANAK OLAMAZ):
// 23 adayın kaynağı ya yalnızca Wikipedia/turizm sitesi/sınav-hazırlık
// sitesiydi (Bundi, Panna, Alwar, Sirohi, Banswara, Garha-Mandla,
// Deogarh, Chanda/Chandrapur, Charaideo-Ahom, Manipur, Tripura-Udaipur,
// Cooch Behar, Srinagar-Garhwal, Almora, Rabdentse-Sikkim, Madikeri-
// Coorg, Ratanpur, Jagdalpur-Bastar) ya da Britannica maddesi VARDI ama
// bu turda HTTP 403 ile erişilemedi ve doğrudan alıntı ALINAMADI (Kota,
// Orchha, Dungarpur, Kherla, Gorkha) — bunlar "bulunamadı" DEĞİL,
// "araştırıldı, doğrudan alıntı bu turda alınamadı" diye işaretli.
// Uydurmadım, yazmadım. Devamı bir sonraki turda (Imperial Gazetteer of
// India taranmış hâli / archive.org tam metin / Britannica'ya farklı
// yoldan erişim denenecek).
//
// ═══════════ YAZILAN İKİ KAYIT — KAYNAK ═══════════
// TDV İslâm Ansiklopedisi, "FÂRÛKÎLER" md. — https://islamansiklopedisi.org.tr/farukiler
//   (canlı, içerik okundu, tam metin)
// TDV İslâm Ansiklopedisi, "BURHÂNPÛR" md. — https://islamansiklopedisi.org.tr/burhanpur
//   (canlı, içerik okundu, tam metin)
//
// Alıntılar:
//  "Melik Ahmed daha sonra merkezî idarenin zayıflaması üzerine
//   istiklâlini ilân ederek Fârûkīler hânedanını kurmuştur (772/1370)."
//  "Başşehirleri Asîrgarh ve Burhânpûr'dur."
//  "[Burhanpur] Nasîr Han el-Fârûkī tarafından 801 (1398-99) yılı
//   civarında devletin yeni merkezi olarak kurulmuş[tur]."
//  "Bâbürlü ordusu 1601'de Handeş'i istilâ edip Asîrgarh'ı kuşattı;
//   muhasara sonunda şehir Bâbürlüler'in eline geçti." · "Handeş
//   Bâbürlüler'e bağlı eyalet haline getirildi (1009/1601)."
//  "Burhânpûr Maratalar tarafından yağmalandı (1685)." · "Maratalar
//   tarafından işgal edilen şehir sonraları birkaç defa el değiştirdi."
//  "[Burhanpur] nihayet 1860'ta İngilizler'in eline geçti. Hindistan'ın
//   bağımsızlığını kazandığı 1947 yılına kadar İngiliz yönetiminde
//   kaldı."
//
// 🔴 YENİ KÜNYE BORCU — `farukiler` (Fârûkîler / Handeş Sultanlığı)
//   devletler.js'te YOK. id:"farukiler", bolge:"guney-asya",
//   f:"1370-01-01", t:"1601-01-01", baskent:"Asîrgarh / Burhânpûr",
//   kaynak: TDV "farukiler" md. Ben devletler.js'e yazmıyorum (dosya
//   benim değil), tahtaya bildiriyorum.
//   ⚠️ `uret_petek.py` BOYALAR sözlüğünde de "farukiler" için renk
//   YOK — künye eklenmeden bu iki kayıt boyanmaz (bilinen gecikme,
//   §11 "çıktı girdinin bir tur gerisinde" — kayıtlı).
//
// ⚠️ 1601-1860 ARASI BASİTLEŞTİRME, AÇIKÇA İŞARETLİ: TDV Burhanpur'un
//   1685'te Marathalarca yağmalandığını ve sonra "birkaç defa el
//   değiştirdi"ğini yazıyor ama ARA DÖNEMLERİN hiçbirine tarih
//   vermiyor. Ayrı bir Maratha kaydı açmak UYDURMA tarih gerektirirdi;
//   bunun yerine TDV'nin verdiği tek kesin sonraki tarihe (1860,
//   İngiliz kontrolü) kadar `babur-imparatorlugu` SÜRDÜRÜLDÜ — bu
//   Panama/Quito örneğindeki "viceroyalty geçişi ayrı künyeye
//   dönüştürülmedi" basitleştirmesiyle AYNI mantık (bilinen ama kabul
//   edilmiş sadeleştirme, TDV'nin kendi metninin boşluğu).
//
// ⚠️ ASÎRGARH'IN 1281-1370 ARASI SAHİBİ TDV'DE AÇIKÇA YAZMIYOR —
//   ÇIKARIM: "Melik Ahmed ... merkezî idarenin zayıflaması üzerine
//   istiklâlini ilân ederek" cümlesi, önceden bir MERKEZE (Delhi
//   Sultanlığı) bağlı olduğunu İMA EDİYOR; bu, Handeş'in 1370 öncesi
//   Delhi Sultanlığı'nın bir valiliği olduğu yönündeki genel akademik
//   konsensüsle DE uyumlu. Ama bu satır AYRI bir birincil kaynakla
//   doğrudan alıntılanarak DOĞRULANMADI — çıkarım olduğu açıkça
//   yazılıyor, gizlenmiyor.
//
// 3 KM KURALI: Asîrgarh → en yakın mevcut kayıt Elicpûr (Achalpur),
//   ~130 km · Burhânpûr → aynı, ~133 km. İhlal yok (py ile ölçüldü,
//   2589 noktanın tamamına karşı).

window.YERLESIMLER_HINDISTAN = [

{ ad:"Asîrgarh", tur:"kale", lat:21.43, lon:76.27, g:1, k:2, d:[],
  s:[{f:"1281-01-01", t:"1370-07-26", d:"delhi-sultanligi"},
     {f:"1370-07-26", t:"1601-01-01", d:"farukiler",kaynak:"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin kapanış kırılmasını anlatan kronoloji maddesi «Ekber Şah Asîrgarh'ı aldı, Handeş Bâbürlü eyaleti oldu ve Fârûkîler sona erdi» (1601-01-01, yer kolu) kaynağı — TDV: farukiler (Enver Konukçu, 1995) · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil",ic_not:"LAB2-3112: kırılma 1370-01-01 → 1370-07-26. Koşu 1231b'ye yetişmedi; 1231b'den sonraki ilk tam koşuda görünür.",kesinlik:{"f":"yil","t":"gun"}},
     {f:"1601-01-01", t:"1724-10-11", d:"babur-imparatorlugu", kaynak:"Imperial Gazetteer of India, 1908, c. XIX «Nimar District» (archive.org imperialgazettee19greauoft) ve c. VI «Asirgarh» (imperialgazettee06greauoft), okundu: 1600/01 Ekber; 1720den sonra Dekken Nizam idaresi (gün atlasın Nizam kırılması) | UÇ BEYANI: 1601-01-01 ve 1724-10-11 uçları bu yer için okunmuş metinde ayrıca gösterilmedi; künye ya da komşu nokta kırılmasından alındı"},{f:"1724-10-11", t:"1760-01-01", d:"haydarabad-nizam", kaynak:"Imperial Gazetteer of India, 1908, c. XIX «Nimar District» (archive.org imperialgazettee19greauoft) ve c. VI «Asirgarh» (imperialgazettee06greauoft), okundu: Nizam ile Peşva çekişmesi; 1740-1760 antlaşmalarıyla Peşvaya devir. BEYANLI: devir yılı aralığın sonu alındı | UÇ BEYANI: 1724-10-11 ucu bu yer için okunmuş metinde ayrıca gösterilmedi; künye ya da komşu nokta kırılmasından alındı"},{f:"1760-01-01", t:"1818-06-03", d:"maratha", kaynak:"Imperial Gazetteer of India, 1908, c. XIX «Nimar District» (archive.org imperialgazettee19greauoft) ve c. VI «Asirgarh» (imperialgazettee06greauoft), okundu: Peşva, sonra Sindiya ve Holkar; 1803te Asirgarh Marathalarda | UÇ BEYANI: 1818-06-03 kalenin düştüğü gün değildir (düşüş 9 Nisan 1819, Blacker); maratha künyesinin bittiği gündür, yer o tarihten sonra gvalyar (Sindiya) ile sürer · 1760 yalnız yıl düzeyi, 1740-1760 antlaşma aralığının sonu | KOMŞU KAYNAK ÖLÇÜMÜ: 1818-06-03 gününü taşıyan komşu, künye ya da maddenin kaynağı var, ama kaynak metninde bu gün aynen yazmaz (30.12.2026)"},{f:"1818-06-03", t:"1819-04-09", d:"gvalyar", kaynak:"V. Blacker, Memoir of the Operations of the British Army in India during the Mahratta War of 1817, 1818 and 1819 (London 1821; archive.org memoiroftheopera032347mbp, okundu), s. 420-424: kale 1819 başında Sindiya'nın kumandanı Jaswant Rao Lar'ın elindeydi, 9 Nisan 1819'da düştü · UÇ BEYANI: 1818-06-03 Asîrgarh'ın el değiştirme günü değildir; maratha künyesinin (Peşva konfederasyonu) bittiği gündür, kale iki yanda da Sindiya'dadır | Imperial Gazetteer of India, 1908, c. XIX «Nimar District» (archive.org imperialgazettee19greauoft) ve c. VI «Asirgarh» (imperialgazettee06greauoft), okundu: Sindiya"},{f:"1819-04-09", t:"1947-08-15", d:"ingiliz-hindistani", kaynak:"V. Blacker, Memoir of the Operations of the British Army in India during the Mahratta War of 1817, 1818 and 1819 (London 1821; archive.org memoiroftheopera032347mbp, okundu), s. 420-424: kale 9 Nisan 1819'da İngilizlere teslim oldu; Imperial Gazetteer VI: 1819 kuşatması | Imperial Gazetteer of India, 1908, c. XIX «Nimar District» (archive.org imperialgazettee19greauoft) ve c. VI «Asirgarh» (imperialgazettee06greauoft), okundu: Asirgarh 1819 kuşatmasıyla İngilizlere geçti (yalnız yıl) | UÇ BEYANI: 1947-08-15 ucu bu yer için okunmuş metinde ayrıca gösterilmedi; künye ya da komşu nokta kırılmasından alındı"},
     {f:"1947-08-15",t:"2000-12-31",d:"hindistan-cumhuriyeti",kaynak:"DEVRALMA (DUNYA-1102 D adımı, 2 Kasım 2026): künye hindistan-cumhuriyeti f ucunun kaynağı — Indian Independence Act 1947, s.1 (legislation.gov.uk/ukpga/Geo6/10-11/30/enacted) — «As from the fifteenth day of August, nineteen hundred and forty-seven, two independent Dominions shall be set up in India» · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil · önceki kaynak yasak listede, değiştirildi: Indian Independence Act 1947; Britannica India (Cumhuriyet 1950-01-26)"}] },
// kaynak: TDV "farukiler" md. — Fârûkîler hanedanının iki başşehrinden
//   biri ("Başşehirleri Asîrgarh ve Burhânpûr'dur"), 772/1370'te
//   kuruldu, 1601'de Bâbürlü kuşatmasıyla düştü.
// 1281-1370 sahibi: ÇIKARIM (yukarıya bak), doğrudan alıntı DEĞİL.
// 1601-1860 sahibi: TDV'nin kendi boşluğu nedeniyle basitleştirildi
//   (yukarıya bak).
// k gerekçesi: bağımsız bir sultanlığın (Handeş) BAŞŞEHRİ — Bicapur/
//   Golkonda/Ahmednagar gibi komşu Dekken sultanlıklarıyla AYNI tier,
//   k:2.

{ ad:"Burhânpûr", tur:"sehir", lat:21.30, lon:76.23, g:1, k:2, kur:"1398-01-01", d:[],
  s:[{f:"1398-01-01", t:"1601-01-01", d:"farukiler",kaynak:"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin kapanış kırılmasını anlatan kronoloji maddesi «Ekber Şah Asîrgarh'ı aldı, Handeş Bâbürlü eyaleti oldu ve Fârûkîler sona erdi» (1601-01-01, taraf kolu) kaynağı — TDV: farukiler (Enver Konukçu, 1995) · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil"},
     {f:"1601-01-01", t:"1724-10-11", d:"babur-imparatorlugu", kaynak:"Imperial Gazetteer of India, 1908, c. XIX «Nimar District» (archive.org imperialgazettee19greauoft) ve c. VI «Asirgarh» (imperialgazettee06greauoft), okundu: 1600/01 Ekber; 1720den sonra Dekken Nizam idaresi (gün atlasın Nizam kırılması) | UÇ BEYANI: 1601-01-01 ve 1724-10-11 uçları bu yer için okunmuş metinde ayrıca gösterilmedi; künye ya da komşu nokta kırılmasından alındı"},{f:"1724-10-11", t:"1760-01-01", d:"haydarabad-nizam", kaynak:"Imperial Gazetteer of India, 1908, c. XIX «Nimar District» (archive.org imperialgazettee19greauoft) ve c. VI «Asirgarh» (imperialgazettee06greauoft), okundu: Nizam ile Peşva çekişmesi; 1740-1760 antlaşmalarıyla Peşvaya devir. BEYANLI: devir yılı aralığın sonu alındı | UÇ BEYANI: 1724-10-11 ucu bu yer için okunmuş metinde ayrıca gösterilmedi; künye ya da komşu nokta kırılmasından alındı"},{f:"1760-01-01", t:"1818-06-03", d:"maratha", kaynak:"Imperial Gazetteer of India, 1908, c. XIX «Nimar District» (archive.org imperialgazettee19greauoft) ve c. VI «Asirgarh» (imperialgazettee06greauoft), okundu: Peşva, sonra Sindiya ve Holkar; 1803te Asirgarh Marathalarda | UÇ BEYANI: 1760-01-01 ve 1818-06-03 uçları bu yer için okunmuş metinde ayrıca gösterilmedi; künye ya da komşu nokta kırılmasından alındı | KOMŞU KAYNAK ÖLÇÜMÜ: 1818-06-03 gününü taşıyan komşu, künye ya da maddenin kaynağı var, ama kaynak metninde bu gün aynen yazmaz (30.12.2026)"},{f:"1818-06-03", t:"1860-01-01", d:"gvalyar", kaynak:"Imperial Gazetteer of India, 1908, c. XIX «Nimar District» (archive.org imperialgazettee19greauoft) ve c. VI «Asirgarh» (imperialgazettee06greauoft), okundu: Burhanpur 1860ta Sindiya tarafından tam egemenlikle devredildi | UÇ BEYANI: 1818-06-03 ucu bu yer için okunmuş metinde ayrıca gösterilmedi; künye ya da komşu nokta kırılmasından alındı"},{f:"1860-01-01", t:"1947-08-15", d:"ingiliz-hindistani", kaynak:"Imperial Gazetteer of India, 1908, c. XIX «Nimar District» (archive.org imperialgazettee19greauoft) ve c. VI «Asirgarh» (imperialgazettee06greauoft), okundu: 1860 devri (yalnız yıl) | UÇ BEYANI: 1947-08-15 ucu bu yer için okunmuş metinde ayrıca gösterilmedi; künye ya da komşu nokta kırılmasından alındı"},
     {f:"1947-08-15",t:"2000-12-31",d:"hindistan-cumhuriyeti",kaynak:"DEVRALMA (DUNYA-1102 D adımı, 2 Kasım 2026): künye hindistan-cumhuriyeti f ucunun kaynağı — Indian Independence Act 1947, s.1 (legislation.gov.uk/ukpga/Geo6/10-11/30/enacted) — «As from the fifteenth day of August, nineteen hundred and forty-seven, two independent Dominions shall be set up in India» · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil · önceki kaynak yasak listede, değiştirildi: Indian Independence Act 1947; Britannica India (Cumhuriyet 1950-01-26)"}] },
// kaynak: TDV "burhanpur" md. — Nâsır Han el-Fârûkî tarafından
//   801/1398-99'da hanedanın yeni merkezi olarak kuruldu, Fârûkîler'in
//   başşehri olarak kaldı, 1601'de Bâbürlüler'e geçti, 1685'te
//   Marathalarca yağmalandı, "birkaç defa el değiştir"dikten sonra
//   1860'ta kesin olarak İngilizler'in eline geçti (1947'ye kadar
//   İngiliz yönetiminde kaldı).
// k gerekçesi: Asîrgarh ile aynı — bağımsız sultanlığın ikinci/asıl
//   başşehri, sonra önemli bir Bâbürlü eyalet merkezi — k:2.

// ═══════════ HINT-1115b (UMIT, 15 Kasım 2026) — Avrupa enklavları ═══════════
// Mükerrer tarama (girdi.yukle, 5636 yerleşim): normalleştirilmiş ad + 6 km — Daman, Karaikal, Mahé,
// Yanam, Serampore için eşleşme YOK. Kaynak: The Imperial Gazetteer of India (Oxford 1908; archive.org
// tam metin okundu): XI «Daman» · XII «French Possessions» (iade günleri) · XV «Karikal» · XVII «Mahe» ·
// XXII «Serampore Town»; TDV «Diû» (19 Aralık 1961). Her kaydın ilk döneminde kur: = kaynağın verdiği ilk
// tarih; KURULUŞ DEĞİL, atlas penceresinin başlangıcı (beyan kaynak: alanında).

// Daman — Portekiz Hindistanı (Goa-Daman-Diu). IGI XI «Daman»: kasaba 1531'de Portekizlilerce yağmalandı,
// yerlilerce yeniden kuruldu, 1558'de geri alındı («retaken in 1558»); «Daman proper … conquered from
// Bofata [Gucerât Sultanlığı] on February 2, 1559, by the Portuguese under Dom Constantino de Bragança».
{ ad:"Daman", tur:"liman", lat:20.4150, lon:72.8330, g:1, k:3, d:[],
  kur:"1559-02-02",
  kaynak:"The Imperial Gazetteer of India, XI (Oxford 1908), «Daman» (archive.org TheImperialGazetteerOfIndiaVolXI): Portekiz fethi 2 Şubat 1559 · TDV «Diû» (19 Aralık 1961) · ayrıntı s: penceresinde · HINT-1115b",
  s:[{f:"1559-02-02", t:"1961-12-19", d:"portekiz-hindistani-goa", enklav:true, kesinlik:{f:"gun",t:"gun"},
      kaynak:"HINT-1115b (UMIT, 15 Kasım 2026): f — The Imperial Gazetteer of India, XI (Oxford 1908) «Daman»: «Daman proper … was conquered from Bofata on February 2, 1559, by the Portuguese under Dom Constantino de [Bragança]» (archive.org TheImperialGazetteerOfIndiaVolXI, tam metin okundu; Volume11 kopyasında OCR 'February a, 1559' — iki taramanın karşılaştırılmasıyla 2 Şubat). Aynı madde kasabanın 1558'de geri alındığını da yazar (yıl; gün yok) — 1559-02-02 'Daman proper' fethi günüdür, ÇELİŞKİ/varyant beyanı. kur: KURULUŞ DEĞİL, atlas penceresi başlangıcı (yer 1559 öncesi vardı: IGI 'sacked 1531'). t — TDV İslâm Ansiklopedisi «Diû»: Goa-Dâmân-Diû 19 Aralık 1961 Hint işgali (aynı eylem Goa ve Diu pencereleriyle); kronoloji_sinir_halef_1923_2000.js 1961-12-19 maddesi Daman'ı adlandırır. Portekiz idaresine 1559'da geçmeden önceki sahip (Gucerât Sultanlığı) YAZILMADI: kur: 1559-02-02 öncesi pencere yok."},
     {f:"1961-12-19", t:"2000-12-31", d:"hindistan-cumhuriyeti", kesinlik:{f:"gun"},
      kaynak:"HINT-1115b: TDV «Diû» 19 Aralık 1961 (Hint işgali; hukukî katılma 14 Mart 1962 ic_not). Goa/Diu pencereleriyle aynı uç; hindistan-cumhuriyeti künyesi f=1947-08-15."}] },

// Karaikal (Karikal) — Fransız Hindistanı. IGI XV «Karikal»: 1738'de söz verildi, 1739'da Chanda Sahib
// yardımıyla verildi; 1760-04-15 İngilizlere teslim; «finally restored to the French on January 14, 1817».
// IGI XII «French Possessions»: «Karikal on January 14, 1817; Mahe, on February 22, 1817; and Yanam, on
// April 12, 1817» (Pondicherry ve Chandernagore 4 Aralık 1816).
{ ad:"Karaikal (Karikal)", tur:"liman", lat:10.9200, lon:79.8380, g:1, k:3, d:[],
  kur:"1817-01-14",
  kaynak:"The Imperial Gazetteer of India, XV «Karikal» ve XII «French Possessions» (archive.org TheImperialGazetteerOfIndia-Volume15/-Volume12): Fransızlara iade 14 Ocak 1817 · ayrıntı s: penceresinde · HINT-1115b",
  s:[{f:"1817-01-14", t:"1954-11-01", d:"fransiz-hindistani", enklav:true, kesinlik:{f:"gun",t:"gun"},
      kaynak:"HINT-1115b (UMIT, 15 Kasım 2026): f — The Imperial Gazetteer of India, XV «Karikal» (archive.org TheImperialGazetteerOfIndia-Volume15, okundu): «finally restored to the French on January 14, 1817»; XII «French Possessions»: «Karikal on January 14, 1817». KAPSAM BEYANI: 1739 (Dumas) – 1817 arası Fransız/İngiliz değişimleri (1760-04-15 teslim; «three subsequent occasions») pencerelere YAZILMADI — IGI yalnız 1760 gününü verir, iade/işgal günleri okunmadı; kur: KURULUŞ DEĞİL, atlas penceresi başlangıcı. t — fransiz-hindistani künyesi t=1954-11-01 (fiilî devir; künye kaynakları: Historical Journal 'Imagining India, decolonizing l'Inde française' dipnotu + encyclopedia.com 'Puducherry'); kronoloji_sinir_halef_1923_2000.js 1954-11-01 maddesi Karaikal'i adlandırır. RENK BEYANI: pencere fransiz-hindistani künyesindedir (BOYALAR #3286b9); kardeş Pondişeri/Çandernagor pencereleri fransa-cumhuriyet (#09095a) kodludur (UMIT hint 1. dalga K1/G2) — renk birliği KASA kararı."},
     {f:"1954-11-01", t:"2000-12-31", d:"hindistan-cumhuriyeti", kesinlik:{f:"gun"},
      kaynak:"HINT-1115b: fransiz-hindistani künyesi t=1954-11-01; hindistan-cumhuriyeti künyesi f=1947-08-15; hukukî devir 1962 (künye ic_not, encyclopedia.com 'Aug., 1962')."}] },

// Mahé — Malabar kıyısı. IGI XVII «Mahe»: Malabar'da Fransız yerleşimi (11°43' K, 75°33' D); 1726'da tutunma
// («In 1726 they obtained a footing in Mahe»); «thrice taken and thrice restored»; iade 22 Şubat 1817 (IGI XII).
{ ad:"Mahé", tur:"liman", lat:11.7010, lon:75.5360, g:1, k:3, d:[],
  kur:"1817-02-22",
  kaynak:"The Imperial Gazetteer of India, XII «French Possessions» ve XVII «Mahe» (archive.org TheImperialGazetteerOfIndia-Volume12/-Volume17): Fransızlara iade 22 Şubat 1817 · ayrıntı s: penceresinde · HINT-1115b",
  s:[{f:"1817-02-22", t:"1954-11-01", d:"fransiz-hindistani", enklav:true, kesinlik:{f:"gun",t:"gun"},
      kaynak:"HINT-1115b (UMIT, 15 Kasım 2026): f — The Imperial Gazetteer of India, XII «French Possessions» (archive.org TheImperialGazetteerOfIndia-Volume12, okundu): «Mahe, on February 22, 1817»; XVII «Mahe»: 11°43' K 75°33' D, Malabar'da Fransız yerleşimi. KAPSAM BEYANI: 1726 tutunma (IGI XVII: 'In 1726 they obtained a footing in Mahe') ile 1817 arası (IGI: 'thrice taken and thrice restored'; 1761 İngiliz) pencerelere YAZILMADI (iade/işgal günleri okunmadı); kur: KURULUŞ DEĞİL. t — fransiz-hindistani künyesi t=1954-11-01; kronoloji_sinir_halef_1923_2000.js 1954-11-01 maddesi Mahé'yi adlandırır. RENK BEYANI: Karaikal kaydıyla aynı (fransiz-hindistani #3286b9 ↔ Pondişeri fransa-cumhuriyet)."},
     {f:"1954-11-01", t:"2000-12-31", d:"hindistan-cumhuriyeti", kesinlik:{f:"gun"},
      kaynak:"HINT-1115b: fransiz-hindistani künyesi t=1954-11-01; hindistan-cumhuriyeti künyesi f=1947-08-15."}] },

// Yanam (Yanaon) — Godavari deltası. IGI XII «Godavari District»: Fransızlar 1708 dolaylarında Yanam'ı ele
// geçirdi («about the same time the French possessed themselves of Yanam»); IGI XII French Possessions: 1750'de
// el konuldu, iki yıl sonra resmen devredildi; iade 12 Nisan 1817.
{ ad:"Yanam", tur:"liman", lat:16.7333, lon:82.2167, g:1, k:3, d:[],
  kur:"1817-04-12",
  kaynak:"The Imperial Gazetteer of India, XII «French Possessions» ve «Godavari District» (archive.org TheImperialGazetteerOfIndia-Volume12): Fransızlara iade 12 Nisan 1817 · ayrıntı s: penceresinde · HINT-1115b",
  s:[{f:"1817-04-12", t:"1954-11-01", d:"fransiz-hindistani", enklav:true, kesinlik:{f:"gun",t:"gun"},
      kaynak:"HINT-1115b (UMIT, 15 Kasım 2026): f — The Imperial Gazetteer of India, XII «French Possessions» (okundu): «Yanam, on April 12, 1817». KAPSAM BEYANI: IGI Yanam için iki ilk-edinim tarihi verir (Godavari maddesi: yaklaşık 1708; French Possessions: 'taken possession of in 1750, formally ceded two years later') — ÇELİŞKİ, ikisi de yıl hassasiyetinde, 1817 öncesi pencere YAZILMADI; kur: KURULUŞ DEĞİL. t — fransiz-hindistani künyesi t=1954-11-01; kronoloji_sinir_halef_1923_2000.js 1954-11-01 maddesi Yanam'ı adlandırır. RENK BEYANI: Karaikal kaydıyla aynı."},
     {f:"1954-11-01", t:"2000-12-31", d:"hindistan-cumhuriyeti", kesinlik:{f:"gun"},
      kaynak:"HINT-1115b: fransiz-hindistani künyesi t=1954-11-01; hindistan-cumhuriyeti künyesi f=1947-08-15."}] },

// Serampore (Frederiksnagore) — Danimarka Hindistanı. Danimarka Ulusal Müzesi (Nationalmuseet) «The history of
// Serampore»: «In 1755 … permission to establish a colony in Serampore», «In 1845, the Danes sold the town to the
// British»; IGI XXII «Serampore Town»: 1845 antlaşmasıyla Tranquebar ve Serampore Şirket'e satıldı.
{ ad:"Serampore", tur:"sehir", lat:22.7500, lon:88.3400, g:1, k:3, d:[],
  kur:"1755-01-01",
  kaynak:"Nationalmuseet (Danimarka Ulusal Müzesi), «The Danish trading post» / «The history of Serampore» (1755 koloni izni, 1845 satış) ve The Imperial Gazetteer of India, XXII «Serampore Town» (archive.org TheImperialGazetteerOfIndia-Volume22) · ayrıntı s: penceresinde · HINT-1115b",
  s:[{f:"1755-01-01", t:"1845-02-22", d:"danimarka-hindistani", enklav:true, kesinlik:{f:"yil",t:"gun"},
      kaynak:"HINT-1115b (UMIT, 15 Kasım 2026): f — Nationalmuseet (Danimarka Ulusal Müzesi), «The Danish trading post» (en.natmus.dk/historical-knowledge/…/the-history-of-serampore; okundu): «In 1755, the governor of the Indian Mughal Empire granted the Danish Asiatic Company permission to establish a colony in Serampore» [yalnız yıl teyitli; gün teyitsiz]; kur: KURULUŞ DEĞİL, ilk tanık/atlas penceresi başlangıcı. KAPSAM BEYANI: 1801-02 ve 1808-15 İngiliz işgalleri (kaynak okunmadı) YAZILMADI. t — 1845-02-22 Danimarka'nın Hint yerleşimlerinin İngilizlere devri antlaşması (Tranquebar penceresiyle aynı uç; gün yalnız ikincil kaynakta); IGI XXII «Serampore Town» (archive.org TheImperialGazetteerOfIndia-Volume22, okundu): «Serampore was originally a settlement of the Danes, who remained here until 1845, when by a treaty with the King of Denmark all the Danish possessions in India … were sold to the East India Company»; Serampore'un fiilî teslim günü Tranquebar'dan farklıdır (danimarka-hindistani künyesi ic_not: Jensen, Handels- og Søfartsmuseets årbog; gün akademik kaynakta BULUNAMADI) — BEYANLI. RENK BEYANI: pencere danimarka-hindistani (#03a6ff), Tranquebar penceresi danimarka (#b484e7) kodlu; renk birliği KASA kararı."},
     {f:"1845-02-22", t:"1947-08-15", d:"ingiliz-hindistani", kesinlik:{f:"gun",t:"gun"},
      kaynak:"HINT-1115b: IGI XXII «Serampore Town» (1845 satış, Şirket); Tranquebar penceresinin ingiliz-hindistani dönemiyle aynı uçlar; ingiliz-hindistani künyesi t=1947-08-15."},
     {f:"1947-08-15", t:"2000-12-31", d:"hindistan-cumhuriyeti", kesinlik:{f:"gun"},
      kaynak:"HINT-1115b: Indian Independence Act 1947 (hindistan-cumhuriyeti künyesi f=1947-08-15); Tranquebar penceresiyle aynı."}] },


// ===== HINDISTAN-KAPSAMA-1221 · post-it #353-#356 (1914 boyasız/üst üste binme/enklav yuvarlağı) =====
// Teşhis: 1914'te Madras Presidency'nin Bellary (Hampi çevresi), Kistna-Godavari deltası ve Kuzey Circars kıyısında
// canlı yerleşim noktası YOK (en yakın canlı nokta 55-175 km); petek yarıçap tavanı toprağı boyasız bırakıyor ya da
// komşu (Haydarabad / Yanam enklavı) peteğine emdiriyor. Kapsama noktaları: IGI'de bölge/ilçe merkezi olarak geçen kentler.
{ ad:"Bellary (Ballari)", tur:"sehir", lat:15.143, lon:76.9173, g:0, k:3, d:[],
  kur:"1800-10-12",
  kaynak:"HINDISTAN-KAPSAMA-1221 (post-it #353-356, HAVVA): Bellary Town: Bellary Bölgesi (Madras) merkezi, IGI VII s.175 'Bellary Town.-Head-quarters of the District' (okundu) · The Imperial Gazetteer of India (Oxford 1908-31; DSAL dijital neşri, dsal.uchicago.edu/reference/gazetteer) · KOORDİNAT BEYANI: nokta OSM Nominatim kent merkezidir (nominatim.openstreetmap.org, okundu); IGI'nin 1900 dolayı koordinatı farklı olabilir -> BEYANLI YAKLAŞIKLIK, yer 1914'te de aynı kent çekirdeğindedir. DÖNEM BEYANI: Bellary Bölgesi 'Ceded Districts'in parçasıdır (IGI XVI s.254 'Madras Presidency' tarihi, okundu: 'These tracts included the present Districts of Bellary, Anantapur, Cuddapah...'). Nizam'dan devrin YILI (1800) bu betikte IGI'den okunmadı; gün (12 Ekim 1800) komşu kayıt Vijayanagara (Hampi)'den alındı ('gün komşudan'), TEYİT BEKLİYOR (BORC-DEFTERI). ",
  s:[{f:"1800-10-12", t:"1947-08-15", d:"ingiliz-hindistani", kesinlik:{f:"gun",t:"gun"},
      kaynak:"Bellary: 1800 ceded-districts devri ile Şirket/Taç yönetimi; DÖNEM BEYANI: Bellary Bölgesi 'Ceded Districts'in parçasıdır (IGI XVI s.254 'Madras Presidency' tarihi, okundu: 'These tracts included the present Districts of Bellary, Anantapur, Cuddapah...'). Nizam'dan devrin YILI (1800) bu betikte IGI'den okunmadı; gün (12 Ekim 1800) komşu kayıt Vijayanagara (Hampi)'den alındı ('gün komşudan'), TEYİT BEKLİYOR (BORC-DEFTERI). "},
     {f:"1947-08-15", t:"2000-12-31", d:"hindistan-cumhuriyeti", kesinlik:{f:"gun"},
      kaynak:"SON: 1947-08-15 Indian Independence Act 1947 md.1(1); aynı künye uçları yerlesimler_hindistan.js'teki öteki nokta kayıtlarıyla (Yanam/Serampore) aynıdır."}] },
{ ad:"Hospet (Hosapete)", tur:"sehir", lat:15.2665, lon:76.3872, g:0, k:2, d:[],
  kur:"1800-10-12",
  kaynak:"HINDISTAN-KAPSAMA-1221 (post-it #353-356, HAVVA): Hospet: Bellary Bölgesi'nin batı tâluk merkezi, IGI XIII s.203 'Hospet Subdivision/Taluk ... Bellary District, Madras' (okundu) · The Imperial Gazetteer of India (Oxford 1908-31; DSAL dijital neşri, dsal.uchicago.edu/reference/gazetteer) · KOORDİNAT BEYANI: nokta OSM Nominatim kent merkezidir (nominatim.openstreetmap.org, okundu); IGI'nin 1900 dolayı koordinatı farklı olabilir -> BEYANLI YAKLAŞIKLIK, yer 1914'te de aynı kent çekirdeğindedir. DÖNEM BEYANI: Bellary Bölgesi 'Ceded Districts'in parçasıdır (IGI XVI s.254 'Madras Presidency' tarihi, okundu: 'These tracts included the present Districts of Bellary, Anantapur, Cuddapah...'). Nizam'dan devrin YILI (1800) bu betikte IGI'den okunmadı; gün (12 Ekim 1800) komşu kayıt Vijayanagara (Hampi)'den alındı ('gün komşudan'), TEYİT BEKLİYOR (BORC-DEFTERI). ",
  s:[{f:"1800-10-12", t:"1947-08-15", d:"ingiliz-hindistani", kesinlik:{f:"gun",t:"gun"},
      kaynak:"Hospet: Bellary Bölgesi'nde; DÖNEM BEYANI: Bellary Bölgesi 'Ceded Districts'in parçasıdır (IGI XVI s.254 'Madras Presidency' tarihi, okundu: 'These tracts included the present Districts of Bellary, Anantapur, Cuddapah...'). Nizam'dan devrin YILI (1800) bu betikte IGI'den okunmadı; gün (12 Ekim 1800) komşu kayıt Vijayanagara (Hampi)'den alındı ('gün komşudan'), TEYİT BEKLİYOR (BORC-DEFTERI). "},
     {f:"1947-08-15", t:"2000-12-31", d:"hindistan-cumhuriyeti", kesinlik:{f:"gun"},
      kaynak:"SON: 1947-08-15 Indian Independence Act 1947 md.1(1); aynı künye uçları yerlesimler_hindistan.js'teki öteki nokta kayıtlarıyla (Yanam/Serampore) aynıdır."}] },
{ ad:"Bezwada (Vijayawada)", tur:"sehir", lat:16.5192, lon:80.6238, g:0, k:3, d:[],
  kur:"1766-11-12",
  kaynak:"HINDISTAN-KAPSAMA-1221 (post-it #353-356, HAVVA): Bezwada: Kistna nehri anicut/kanal başı ve Madras-Nizam demiryolu kavşağı, IGI I s.45, III s.400 (okundu); Kondapalli circar'ı Kuzey Circars içinde (IGI X s.335) · The Imperial Gazetteer of India (Oxford 1908-31; DSAL dijital neşri, dsal.uchicago.edu/reference/gazetteer) · KOORDİNAT BEYANI: nokta OSM Nominatim kent merkezidir (nominatim.openstreetmap.org, okundu); IGI'nin 1900 dolayı koordinatı farklı olabilir -> BEYANLI YAKLAŞIKLIK, yer 1914'te de aynı kent çekirdeğindedir. DÖNEM BEYANI: IGI X s.335-336 ve XII s.146 (okundu): Kuzey Circars 1765-66'da İngilizlere geçti ('the English obtained the whole of the Northern Circars'); gün (12 Kasım 1766) komşu kayıt Râcahmundry'den alındı ('gün komşudan'). Ganjam bölgesinde barış ve idare daha geç oturdu (IGI XII s.146) ama cession aynı. ",
  s:[{f:"1766-11-12", t:"1947-08-15", d:"ingiliz-hindistani", kesinlik:{f:"gun",t:"gun"},
      kaynak:"Bezwada: Kondapalli circar'ı, Kuzey Circars; DÖNEM BEYANI: IGI X s.335-336 ve XII s.146 (okundu): Kuzey Circars 1765-66'da İngilizlere geçti ('the English obtained the whole of the Northern Circars'); gün (12 Kasım 1766) komşu kayıt Râcahmundry'den alındı ('gün komşudan'). Ganjam bölgesinde barış ve idare daha geç oturdu (IGI XII s.146) ama cession aynı. "},
     {f:"1947-08-15", t:"2000-12-31", d:"hindistan-cumhuriyeti", kesinlik:{f:"gun"},
      kaynak:"SON: 1947-08-15 Indian Independence Act 1947 md.1(1); aynı künye uçları yerlesimler_hindistan.js'teki öteki nokta kayıtlarıyla (Yanam/Serampore) aynıdır."}] },
{ ad:"Eluru (Ellore)", tur:"sehir", lat:16.7104, lon:81.1154, g:0, k:3, d:[],
  kur:"1766-11-12",
  kaynak:"HINDISTAN-KAPSAMA-1221 (post-it #353-356, HAVVA): Ellore: Ellore circar'ının adı, IGI X s.335 'five Circars: Guntur, Kondapalli, Ellore, Rajahmundry, Chicacole' (okundu) · The Imperial Gazetteer of India (Oxford 1908-31; DSAL dijital neşri, dsal.uchicago.edu/reference/gazetteer) · KOORDİNAT BEYANI: nokta OSM Nominatim kent merkezidir (nominatim.openstreetmap.org, okundu); IGI'nin 1900 dolayı koordinatı farklı olabilir -> BEYANLI YAKLAŞIKLIK, yer 1914'te de aynı kent çekirdeğindedir. DÖNEM BEYANI: IGI X s.335-336 ve XII s.146 (okundu): Kuzey Circars 1765-66'da İngilizlere geçti ('the English obtained the whole of the Northern Circars'); gün (12 Kasım 1766) komşu kayıt Râcahmundry'den alındı ('gün komşudan'). Ganjam bölgesinde barış ve idare daha geç oturdu (IGI XII s.146) ama cession aynı. ",
  s:[{f:"1766-11-12", t:"1947-08-15", d:"ingiliz-hindistani", kesinlik:{f:"gun",t:"gun"},
      kaynak:"Ellore: Kuzey Circars; DÖNEM BEYANI: IGI X s.335-336 ve XII s.146 (okundu): Kuzey Circars 1765-66'da İngilizlere geçti ('the English obtained the whole of the Northern Circars'); gün (12 Kasım 1766) komşu kayıt Râcahmundry'den alındı ('gün komşudan'). Ganjam bölgesinde barış ve idare daha geç oturdu (IGI XII s.146) ama cession aynı. "},
     {f:"1947-08-15", t:"2000-12-31", d:"hindistan-cumhuriyeti", kesinlik:{f:"gun"},
      kaynak:"SON: 1947-08-15 Indian Independence Act 1947 md.1(1); aynı künye uçları yerlesimler_hindistan.js'teki öteki nokta kayıtlarıyla (Yanam/Serampore) aynıdır."}] },
{ ad:"Kakinada (Cocanada)", tur:"liman", lat:16.9437, lon:82.2351, g:0, k:3, d:[],
  kur:"1766-11-12",
  kaynak:"HINDISTAN-KAPSAMA-1221 (post-it #353-356, HAVVA): Cocanada: Godavari Bölgesi kıyı tâluk merkezi ve limanı, IGI X s.338 (okundu); Râjahmundry circar'ı 'extended to Cocanada' (IGI X s.335) · The Imperial Gazetteer of India (Oxford 1908-31; DSAL dijital neşri, dsal.uchicago.edu/reference/gazetteer) · KOORDİNAT BEYANI: nokta OSM Nominatim kent merkezidir (nominatim.openstreetmap.org, okundu); IGI'nin 1900 dolayı koordinatı farklı olabilir -> BEYANLI YAKLAŞIKLIK, yer 1914'te de aynı kent çekirdeğindedir. DÖNEM BEYANI: IGI X s.335-336 ve XII s.146 (okundu): Kuzey Circars 1765-66'da İngilizlere geçti ('the English obtained the whole of the Northern Circars'); gün (12 Kasım 1766) komşu kayıt Râcahmundry'den alındı ('gün komşudan'). Ganjam bölgesinde barış ve idare daha geç oturdu (IGI XII s.146) ama cession aynı. ",
  s:[{f:"1766-11-12", t:"1947-08-15", d:"ingiliz-hindistani", kesinlik:{f:"gun",t:"gun"},
      kaynak:"Cocanada: Kuzey Circars; DÖNEM BEYANI: IGI X s.335-336 ve XII s.146 (okundu): Kuzey Circars 1765-66'da İngilizlere geçti ('the English obtained the whole of the Northern Circars'); gün (12 Kasım 1766) komşu kayıt Râcahmundry'den alındı ('gün komşudan'). Ganjam bölgesinde barış ve idare daha geç oturdu (IGI XII s.146) ama cession aynı. "},
     {f:"1947-08-15", t:"2000-12-31", d:"hindistan-cumhuriyeti", kesinlik:{f:"gun"},
      kaynak:"SON: 1947-08-15 Indian Independence Act 1947 md.1(1); aynı künye uçları yerlesimler_hindistan.js'teki öteki nokta kayıtlarıyla (Yanam/Serampore) aynıdır."}] },
{ ad:"Vizianagaram", tur:"sehir", lat:18.1141, lon:83.4114, g:0, k:3, d:[],
  kur:"1766-11-12",
  kaynak:"HINDISTAN-KAPSAMA-1221 (post-it #353-356, HAVVA): Vizianagram: Vizagapatam Bölgesi'nde Vizianagram Estate merkezi/alt-bölge, IGI XXIV s.339 (okundu); Chicacole circar'ı Ganjam ve Vizagapatam'ı kapsıyordu (IGI X s.335) · The Imperial Gazetteer of India (Oxford 1908-31; DSAL dijital neşri, dsal.uchicago.edu/reference/gazetteer) · KOORDİNAT BEYANI: nokta OSM Nominatim kent merkezidir (nominatim.openstreetmap.org, okundu); IGI'nin 1900 dolayı koordinatı farklı olabilir -> BEYANLI YAKLAŞIKLIK, yer 1914'te de aynı kent çekirdeğindedir. DÖNEM BEYANI: IGI X s.335-336 ve XII s.146 (okundu): Kuzey Circars 1765-66'da İngilizlere geçti ('the English obtained the whole of the Northern Circars'); gün (12 Kasım 1766) komşu kayıt Râcahmundry'den alındı ('gün komşudan'). Ganjam bölgesinde barış ve idare daha geç oturdu (IGI XII s.146) ama cession aynı. ",
  s:[{f:"1766-11-12", t:"1947-08-15", d:"ingiliz-hindistani", kesinlik:{f:"gun",t:"gun"},
      kaynak:"Vizianagram: Kuzey Circars (zamindari); DÖNEM BEYANI: IGI X s.335-336 ve XII s.146 (okundu): Kuzey Circars 1765-66'da İngilizlere geçti ('the English obtained the whole of the Northern Circars'); gün (12 Kasım 1766) komşu kayıt Râcahmundry'den alındı ('gün komşudan'). Ganjam bölgesinde barış ve idare daha geç oturdu (IGI XII s.146) ama cession aynı. "},
     {f:"1947-08-15", t:"2000-12-31", d:"hindistan-cumhuriyeti", kesinlik:{f:"gun"},
      kaynak:"SON: 1947-08-15 Indian Independence Act 1947 md.1(1); aynı künye uçları yerlesimler_hindistan.js'teki öteki nokta kayıtlarıyla (Yanam/Serampore) aynıdır."}] },
{ ad:"Srikakulam (Chicacole)", tur:"sehir", lat:18.2949, lon:83.8939, g:0, k:3, d:[],
  kur:"1766-11-12",
  kaynak:"HINDISTAN-KAPSAMA-1221 (post-it #353-356, HAVVA): Chicacole: Ganjam Bölgesi alt-bölge ve tâluk merkezi, IGI X s.217 (okundu); Chicacole circar'ının adı (IGI X s.335) · The Imperial Gazetteer of India (Oxford 1908-31; DSAL dijital neşri, dsal.uchicago.edu/reference/gazetteer) · KOORDİNAT BEYANI: nokta OSM Nominatim kent merkezidir (nominatim.openstreetmap.org, okundu); IGI'nin 1900 dolayı koordinatı farklı olabilir -> BEYANLI YAKLAŞIKLIK, yer 1914'te de aynı kent çekirdeğindedir. DÖNEM BEYANI: IGI X s.335-336 ve XII s.146 (okundu): Kuzey Circars 1765-66'da İngilizlere geçti ('the English obtained the whole of the Northern Circars'); gün (12 Kasım 1766) komşu kayıt Râcahmundry'den alındı ('gün komşudan'). Ganjam bölgesinde barış ve idare daha geç oturdu (IGI XII s.146) ama cession aynı. ",
  s:[{f:"1766-11-12", t:"1947-08-15", d:"ingiliz-hindistani", kesinlik:{f:"gun",t:"gun"},
      kaynak:"Chicacole: Kuzey Circars; DÖNEM BEYANI: IGI X s.335-336 ve XII s.146 (okundu): Kuzey Circars 1765-66'da İngilizlere geçti ('the English obtained the whole of the Northern Circars'); gün (12 Kasım 1766) komşu kayıt Râcahmundry'den alındı ('gün komşudan'). Ganjam bölgesinde barış ve idare daha geç oturdu (IGI XII s.146) ama cession aynı. "},
     {f:"1947-08-15", t:"2000-12-31", d:"hindistan-cumhuriyeti", kesinlik:{f:"gun"},
      kaynak:"SON: 1947-08-15 Indian Independence Act 1947 md.1(1); aynı künye uçları yerlesimler_hindistan.js'teki öteki nokta kayıtlarıyla (Yanam/Serampore) aynıdır."}] },

];
