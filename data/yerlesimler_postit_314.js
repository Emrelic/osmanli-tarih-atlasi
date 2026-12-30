// -*- coding: utf-8 -*-
// YERLESIMLER_POSTIT_314 — post-it #314 (21 Aralık 2026): Pljevlja (Taşlıca) 1914'te Habsburg boyanıyordu
// AD ALANI: data/yerlesimler_postit_314.js → window.YERLESIMLER_POSTIT_314
// BAĞLAMA: arac/girdi_listesi.py GIRDI_DOSYALARI + index.html <script> satırı. Haritaya yansıma MAC koşusunu bekler.
// NEDEN: Pljevlja'nın (43.357K 19.358D; ~47x50 km'lik bölge) atlasta yerleşim noktası YOKTU (data/sehir_tarihce_osm.js 'pljevlja':
// "Atlasta nokta yok (en yakın Vişegrad 47,7 km)"). Boş petek en yakın sahipli noktaya (Vişegrad/Foça, Habsburg) emiliyor; 1914'te bölgenin
// 28/29 örnek noktası Habsburg çıkıyordu. Oysa 1913-05-30 Londra Antlaşması (kronoloji m-016909, taraflar: karadag) sonrası Pljevlja Karadağ'dır.
// ZİNCİR: sehir_tarihce_osm.js'teki TDV TAŞLICA (M. Kiel) zinciri (Osmanlı; 1878-1908 Avusturya garnizonu = olay, egemenlik Osmanlı'da)
// 1900-01-01'den (haritada görünme alt sınırı) alındı; Karadağ'a geçiş günü Yenipazar emsaliyle Londra 1913-05-30 (de jure);
// Karadağ sonrası zincir Cetinje/Bijelo Polje kalıbı. De facto giriş (Ekim 1912, 26 ya da 28 gün çelişkisi) HAKEMLİ KAYNAKLA TEYİT EDİLMEDİ → yazılmadı (BORC-DEFTERI).

window.YERLESIMLER_POSTIT_314 = [
{ ad:"Pljevlja (Taşlıca)", isg:[{f:"1915-12-01",t:"1918-11-04",d:"avusturya",kesinlik:{f:"ay",t:"ay"},kaynak:"f: Österreich-Ungarns letzter Krieg 1914-1918 (Avusturya resmî harp tarihi), c.III (archive.org/details/sterreichungar03austuoft): Aralık 1915 başında Avusturya-Macaristan 62. Tümeni Pljevlja'yı almıştı (7 Aralık'ta Karadağlılar güneyindeki sırtlardaydı). t: BEYANLI üst sınır: Treccani, Enciclopedia Italiana, «Guerra mondiale» Bar 4 Kasım 1918"}], tur:"sehir", lat:43.357, lon:19.358, g:0, k:3, m:null, kur:"1900-01-01", kesinlik:"yil",
  neden:"kur: KURULUŞ DEĞİL — HARİTADA GÖRÜNME ALT SINIRI (şırnak kalıbı): yer 1430'dan beri bilinir (TDV TAŞLICA); kayıt yalnız Karadağ'a ait bölgenin Habsburg'a emilmesini önlemek içindir (post-it #314).",
  s:[
    {f:"1913-05-30",t:"1918-11-26",d:"karadag",kaynak:"Londra Antlaşması 1913-05-30 (kronoloji m-016909; atlas Yenipazar/Midye-Enez için aynı günü kullanıyor); Pljevlja'nın Karadağ'a bırakıldığı gün-teyidi: Wikipedia 'Pljevlja' ve Acta Histriae 2018 (Leković) yalnız arama sonucunda görüldü, TDV 403 verdi → OKUNMADI; gün BEYANLI YAKLAŞIKLIK, çift teyit yok"},
    {f:"1918-11-26",t:"1918-12-01",d:"sirbistan-kralligi",kaynak:"GEZI-BALKAN-HAVVA-3012: Podgorica Meclisi Karadağ'ın SIRBİSTAN ile birleşmesini ilan etti (Treccani, Enciclopedia Italiana «Montenegro», okundu: «l'unione del Montenegro alla Serbia»; Treccani günü 12.11.1918 verir, atlas günü 26.11 = kronoloji m-017410, değiştirilmedi); SHS Krallığı 1.12.1918 (künye yugoslavya f). · ÖNCEKİ: zincir Cetinje'den devralındı (Podgorica kararı 1918-11-26; gün o kaydın kaynağı)"},{f:"1918-12-01",t:"1945-11-29",d:"yugoslavya",kaynak:"SHS Krallığı 1 Aralık 1918: künye yugoslavya f (atlas künyesi TDV «Yugoslavya» gösterir; bu turda TDV okunmadı). GEZI-BALKAN-HAVVA-3012."},
    {f:"1945-11-29",t:"1992-04-27",d:"yugoslavya-federal",kaynak:"zincir Cetinje'den devralındı (gün o kaydın kaynağı)"},
    {f:"1992-04-27",t:"2000-12-31",d:"yugoslavya-federal-cumhuriyeti",kaynak:"zincir Bijelo Polje'den devralındı (data/yerlesimler_halef_1946.js)"}
  ],
  d:[{f:"1900-01-01",t:"1913-05-30"}], v:[],
  kaynak:"TDV TAŞLICA (M. Kiel; islamansiklopedisi.org.tr — bu oturumda 403, daha önce sehir_tarihce_osm.js'e işlenmiş metin) | koordinat: sehir_tarihce_osm.js 'pljevlja' 43.357 K 19.358 D | Londra 1913-05-30 | POSTIT-314" }
];
