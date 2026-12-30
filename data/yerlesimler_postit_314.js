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
{ ad:"Pljevlja (Taşlıca)", tur:"sehir", lat:43.357, lon:19.358, g:0, k:3, m:null, kur:"1900-01-01", kesinlik:"yil",
  neden:"kur: KURULUŞ DEĞİL — HARİTADA GÖRÜNME ALT SINIRI (şırnak kalıbı): yer 1430'dan beri bilinir (TDV TAŞLICA); kayıt yalnız Karadağ'a ait bölgenin Habsburg'a emilmesini önlemek içindir (post-it #314).",
  s:[
    {f:"1913-05-30",t:"1918-11-26",d:"karadag",kaynak:"Londra Antlaşması 1913-05-30 (kronoloji m-016909; atlas Yenipazar/Midye-Enez için aynı günü kullanıyor); Pljevlja'nın Karadağ'a bırakıldığı gün-teyidi: Wikipedia 'Pljevlja' ve Acta Histriae 2018 (Leković) yalnız arama sonucunda görüldü, TDV 403 verdi → OKUNMADI; gün BEYANLI YAKLAŞIKLIK, çift teyit yok"},
    {f:"1918-11-26",t:"1945-11-29",d:"yugoslavya",kaynak:"zincir Cetinje'den devralındı (Podgorica kararı 1918-11-26; gün o kaydın kaynağı) · BAĞ KISMEN: C. Jireček, Die Handelsstrassen und Bergwerke von Serbien und Bosnien (1879; archive.org, okundu) s. 73 dolayı: Plevlje (Taşlıca), Kotor'dan içeri giden yolun varış pazarıdır, ortaçağ adı Breznica'dır; Çetine'ye idarî bağ metni yok, değişim ülke düzeyindedir (ABI3-OSMANLI3-3012)"},
    {f:"1945-11-29",t:"1992-04-27",d:"yugoslavya-federal",kaynak:"zincir Cetinje'den devralındı (gün o kaydın kaynağı) · BAĞ KISMEN: C. Jireček, Die Handelsstrassen und Bergwerke von Serbien und Bosnien (1879; archive.org, okundu) s. 73 dolayı: Plevlje (Taşlıca), Kotor'dan içeri giden yolun varış pazarıdır, ortaçağ adı Breznica'dır; Çetine'ye idarî bağ metni yok, değişim ülke düzeyindedir · GÜN KISMEN: Office of the Historian, history.state.gov/countries/kingdom-of-yugoslavia (okundu) federasyonu 1946 yılına koyar; 29.11.1945 metinde yok (ABI3-OSMANLI3-3012)"},
    {f:"1992-04-27",t:"2000-12-31",d:"yugoslavya-federal-cumhuriyeti",kaynak:"zincir Bijelo Polje'den devralındı (data/yerlesimler_halef_1946.js) · BAĞ KISMEN: C. Jireček, Die Handelsstrassen und Bergwerke von Serbien und Bosnien (1879; archive.org, okundu) s. 73 dolayı: Plevlje (Taşlıca), Kotor'dan içeri giden yolun varış pazarıdır, ortaçağ adı Breznica'dır; Çetine'ye idarî bağ metni yok, değişim ülke düzeyindedir · GÜN KISMEN: Office of the Historian, history.state.gov/countries/serbia (okundu): FRY ilanı Nisan 1992 (ay) (ABI3-OSMANLI3-3012)"}
  ],
  d:[{f:"1900-01-01",t:"1913-05-30"}], v:[],
  kaynak:"TDV TAŞLICA (M. Kiel; islamansiklopedisi.org.tr — bu oturumda 403, daha önce sehir_tarihce_osm.js'e işlenmiş metin) | koordinat: sehir_tarihce_osm.js 'pljevlja' 43.357 K 19.358 D | Londra 1913-05-30 | POSTIT-314" }
];
