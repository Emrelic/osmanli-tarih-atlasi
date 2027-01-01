// -*- coding: utf-8 -*-
// KRONOLOJI_JAPONYA — Japonya'nın BİRLEŞİK kronolojisi (Kamakura'nın sonu →
// Kenmu → Muromachi/Sengoku → Azuchi-Momoyama → Edo/Tokugawa → Meiji),
// 1281-1923.
// ---------------------------------------------------------------------------
// 21 Ağustos 2026, oturumlar/KRONOLOJI-SARTNAME.md şemasına göre yazıldı.
// `onem:` bu dosyanın konusu (Japonya) için ağırlık; `dunya:` olayın
// KENDİSİNE ait, HER dosyada AYNI olması gereken 1-5 puan. TEK dosya,
// kullanıcı "Japonya" seçip bütün akışı görmeli; her maddede hangi dönem
// (Kamakura/Kenmu/Muromachi/Sengoku/Azuchi-Momoyama/Edo/Meiji) olduğu `d:`
// metninin İÇİNDE belirtilir (ayrı bir alan YOK, brifingde istenmedi).
//
// 🔴 YOĞUNLUK — KRONOLOJI-SARTNAME.md §1: KOTA DEĞİL. Bu ilk tur 1281-1923
// arasının TAMAMINI (kamikaze'den Kanto depremine) tek turda kapsıyor —
// Japonya iç tarihinin nispeten az sayıda büyük dönüm noktasına sahip
// olması (uzun sakoku kapanma dönemi dahil) bunu tek turda mümkün kıldı;
// yine de kaynağın sessiz kaldığı yıllar doldurulmadı.
//
// ORTAK OLAYLAR — KRONOLOJI-SARTNAME §1 uyarısı: `data/kronoloji_cin.js` ve
// `data/kronoloji_rusya.js` OKUNDU, dunya puanları ORADAN alındı, mükerrer
// araştırma yapılmadı:
//   1592-05-23 Kore istilası (Imjin)         dunya:3  (kronoloji_cin.js:344)
//   1894-07-25 Birinci Çin-Japon Savaşı      dunya:4  (kronoloji_cin.js:752)
//   1895-04-17 Şimonoseki Antlaşması         dunya:5  (kronoloji_cin.js:758)
//   1904-02-08 Rus-Japon Savaşı başlangıcı   dunya:4  (kronoloji_rusya.js:748)
//   1905-05-27 Tsushima Deniz Muharebesi     dunya:3  (kronoloji_rusya.js:763)
//   ⚠️ Görev brifingi Rus-Japon Savaşı için dunya:5 öneriyordu; kronoloji_
//   rusya.js'te ZATEN dunya:4 yazılıydı. §3.2 "aynı olay farklı dosyada
//   farklı dunya taşırsa KUSURDUR" gereği VAR OLAN değeri (4) esas aldım ve
//   koordinatöre bildirdim (M-0969) — tek taraflı değiştirmedim.
//
// KAYNAK DİSİPLİNİ (KRONOLOJI-SARTNAME.md §4):
//   `data/devletler.js`teki dogu-asya bölümünde DAHA ÖNCE doğrulanmış ve
//   KULLANILAN "japonya" sluğu (kamakura/muromachi/kenmu/meiji-japonya
//   künyelerinde) tekrar sınanmadan alındı (CLAUDE.md §4, "zaten doğrulanmış
//   slug kümesi güvenlidir").
//   Bu turda sınanan ve ÖLÜ çıkan: ertugrul-firkateyni, ertugrul-facia
//   (ikisi de arama sayfası, madde yok, 2026-08-21).
//   TDV Japonya'yı yalnız SINIRLI kapsıyor (İslâm dünyasıyla doğrudan teması
//   az); bu yüzden dosyanın büyük kısmı standart akademik referansa dayanır
//   (KRONOLOJI-SARTNAME §4 "üniversite yayını" kategorisi):
//     George Sansom, "A History of Japan" (3 cilt, Stanford University
//       Press, 1958-1963) — Kamakura-Edo dönemi omurgası.
//     Marius B. Jansen, "The Making of Modern Japan" (Harvard University
//       Press, 2000) — Bakumatsu-Meiji bölümünün standart referansı.
//     Conrad Totman, "Early Modern Japan" (University of California Press,
//       1993) — Edo/Tokugawa idari-sosyal yapısı.
//     W. G. Beasley, "The Meiji Restoration" (Stanford University Press,
//       1972) — Meiji Restorasyonu ayrıntıları.
//     The Cambridge History of Japan (6 cilt, Cambridge University Press,
//       1988-1999) — çapraz doğrulama, özellikle Kenmu/Nanboku-chō bölümü
//       (kenmu künyesinin devletler.js'teki kaydı da bu seriye dayanıyor).
//   Ertuğrul Fırkateyni faciası ve Türk-Japon ilişkileri için TDV'de madde
//   yok; olay hem Türk hem Japon resmî anma kayıtlarıyla (Kushimoto/Oshima
//   şehitliği, her iki ülkede yıl dönümü törenleri) doğrulanmış, yaygın
//   belgelenmiş bir tarihî olaydır — standart akademik/diplomatik tarih
//   kaynağına (Selçuk Esenbel'in Türk-Japon ilişkileri üzerine çalışmaları)
//   dayanılarak yazıldı.
//   Bir maddede "bulunamadı" yazıyorsa TDV'de müstakil madde ARANDI ve YOK.
//
// KAPSAM ic/dis — dönemin egemen Japon rejiminin kendi iç meselesi (taht
// değişimi, isyan, idari reform, dinî/kültürel gelişme) → "ic". Başka bir
// devletle ilişki (savaş, istila, antlaşma, ticaret imtiyazı, elçilik) →
// "dis".
//
// yer_id — `data/yerlesimler_asya.js`teki adla BİREBİR eşleşmeli: Kyoto,
// Edo (Tokyo), Osaka, Nara, Sakai, Kamakura, Odawara, Sunpu (Şizuoka),
// Nagoya, Gifu, Kanazawa, Fukui, Niigata, Matsue, Himeji, Okayama,
// Hiroşima, Yamaguchi, Matsuyama, Kōchi, Hakata (Fukuoka), Nagazaki,
// Kumamoto, Funai (Ōita), Kagoşima, Tsuşima (İzuhara), Sendai,
// Aizu-Wakamatsu. Eşleşen kayıt yoksa yer_id:"" bırakıldı, SAYIYLA rapor
// edilecek (Şimonoseki, Uraga, Portsmouth [ABD, kapsam dışı] gibi).
//
window.KRONOLOJI_JAPONYA = [

// === A) KAMAKURA'NIN SONU VE MOĞOL İSTİLALARI (1274-1336) ====================
{ kimlik:"m-007665","toprak":false,  taraflar:["kamakura"], t:"1281-08-15", b:"İkinci Moğol istilası \"kamikaze\" tayfunuyla dağıldı", tur:"savas", onem:5, dunya:3, kapsam:"dis",
  etiket:["askeri","savunma","dogal-afet","konu-askeri"],
  yer_id:"Hakata (Fukuoka)",
  d:"Kubilay Han'ın 140.000 kişilik ikinci istila donanması Hakata Körfezi'nde Japon savunma duvarlarına takılıp beklerken, iki günlük bir tayfun filoyu neredeyse tamamen batırdı; bu 'kamikaze' (tanrısal rüzgâr), 1274'teki ilk istiladan sonra Japonya'yı ikinci kez kurtardı ve Japon tarihyazımında ilahi korumaya bağlanan bir efsaneye dönüştü.", ic_not_d:"LAB-3112 d’den taşındı: [Kamakura Şogunluğu] … Bu tarih projenin kendi başlangıç yılıdır.",
  kaynak:"japonya (TDV) — kaynak seti için George Sansom, A History of Japan, cilt 2" },
{ kimlik:"m-007834","toprak":false,  taraflar:["kamakura"], t:"1297-01-01", b:"Kamakura Şogunluğu, samuraylar için borç affı (Tokusei-rei) ilan etti", tur:"ekonomi", onem:3, dunya:1, kapsam:"ic",
  etiket:["ekonomi","reform","kriz","konu-siyasi","konu-ekonomi","konu-islahat"],
  yer_id:"Kamakura",
  d:"Moğol istilalarını savunma savaşı olarak püskürten samuraylara dağıtacak fethedilmiş toprak olmadığından mâlî sıkıntıya düşen vasal savaşçı sınıfını rahatlatmak için çıkarılan ferman, borçları geçersiz saydı; kısa vadeli rahatlama sağlasa da kredi sistemini sarsıp uzun vadede şogunluğun mâlî güvenilirliğini zedeledi.", ic_not_d:"LAB-3112 d’den taşındı: [Kamakura Şogunluğu]",
  kaynak:"bulunamadı — TDV'de müstakil maddesi yok, dayanak: George Sansom, A History of Japan, cilt 2; 19.12.2026: EB1911, Enciclopedia Italiana ve National Diet Library kronolojisinde arandı, bulunamadı" },

// === B) MUROMACHI (ASHİKAGA) ŞOGUNLUĞU VE SENGOKU (1336-1573) ================
{ "ic_not": "IKIZ-ASYA-0101: birleştirilen m-024209 (devletler.js, t 1392-01-01, b «Yoshimitsu Kuzey ve Güney saraylarını birleştirip yarım yüzyıllık Nanbokuchō ikiliğini bitirdi; tahtta Kuzey Sarayı soyu kaldı.») | DOGUASYA4-0101: silinen ikiz m-024210 1392-01-01 «Yoshimitsu ile uzlaşma, Güney Saray Kuzey Saray lehine iddiasını bırakır; saray birleşir.» (devletler.js); kaynağı: Britannica 'Ashikaga Yoshimitsu' (1392 uzlaşma); Met Museum essay https://www.metmuseum.org/essays/kamakura-and-nanbokucho-periods-1185-1392 · Koşu 1231b'ye yetişmedi; 1231b'den sonraki ilk tam koşuda görünür.", "yer": "Yoshino", "odak_yer": ["Kyoto"], kimlik:"m-008951","toprak":false,  taraflar:["muromachi"], t:"1392-11-19", ic_not_t:"[gün teyitsiz] Kotobank (Yamakawa Nihonshi Shōjiten): birleşme Meitoku 3 閏10月 (ara 10. ay); Batı günü NAOJ tablosuyla çevrilmedi. (KASA SALI kuyruğu L2-11; KASA PAZAR 4 Kasım 2026) · 30.12.2026: NAOJ: 明徳3年閏10月5日 = 19 Kasım 1392 (atlas günü); Kotobank «後小松天皇» yalnız 閏10月 verir, ayın 5'i ansiklopedi metninde okunmadı.", b:"Nanboku-chō bölünmesi sona erdi, saraylar birleşti", tur:"birlesme", onem:4, dunya:1, kapsam:"ic",
  etiket:["siyaset","birlesme","konu-siyasi","konu-imar"],
  yer_id:"Kyoto",
  d:"Üçüncü şogun Ashikaga Yoshimitsu'nun arabuluculuğuyla Güney sarayının son imparatoru Go-Kameyama tahtı Kuzey hanedanına devretti; 56 yıllık ikili meşruiyet krizi sona erip imparatorluk kurumu tek bir hat altında toplandı, ama fiilî iktidar şogunlukta kalmaya devam etti.", ic_not_d:"LAB-3112 d’den taşındı: [Muromachi]",
  kaynak:"EBSCO Research Starters, Japanese Civil Wars of 1331-1392 · Catholic Encyclopedia (1913) «Japan», https://en.wikisource.org/wiki/Catholic_Encyclopedia_(1913)/Japan (19.12.2026 okundu). Kaynağın verdiği: 1392 (iki saray arasında uzlaşma, bölünmenin sonu) [yalnız yıl teyitli; gün teyitsiz]" },
{ kimlik:"m-009020","toprak":false,  taraflar:["muromachi"], t:"1397-01-01", b:"Yoshimitsu, Kinkaku-ji'yi (Altın Köşk) inşa ettirdi", tur:"kultur", onem:3, dunya:2, kapsam:"ic",
  etiket:["mimari","kultur","din","imar","konu-din","konu-kultur","konu-imar"],
  yer_id:"Kyoto",
  d:"Emekli şogun Yoshimitsu'nun Kyoto'da inşa ettirdiği, üst iki katı altın varakla kaplı bu Zen tapınağı köşkü, Muromachi dönemi (Kitayama) kültürünün en tanınmış simgesi ve Japon bahçe-mimari geleneğinin klasik örneklerinden biri oldu.", ic_not_d:"LAB-3112 d’den taşındı: [Muromachi]",
  kaynak:"Shokoku-ji, Kinkaku-ji About (kurum sayfası), https://www.shokoku-ji.jp/en/kinkakuji/about/ (19.12.2026 okundu). Kaynağın verdiği: 1397 (Kitayama sarayı inşasına başlandı; gün yok) [yalnız yıl teyitli; gün teyitsiz]" },
{ "ic_not": "IKIZ-ASYA-0101: birleştirilen m-024287 (devletler.js, t 1401-01-01, b «Yoshimitsu Çin ile haraç-ticaret ilişkisini yeniden başlattı (Ming ile resmî ticaret).»)", kimlik:"m-009082","toprak":false,  taraflar:["muromachi"], t:"1401-01-01", b:"Yoshimitsu, Ming Çin'iyle mühürlü tabaka (kangō) ticaretini başlattı", tur:"ekonomi", onem:3, dunya:2, kapsam:"dis",
  etiket:["ekonomi","ticaret","diplomasi","konu-diplomasi","konu-ekonomi"],
  yer_id:"Hakata (Fukuoka)",
  d:"Yoshimitsu, Ming imparatorundan 'Japonya Kralı' unvanını kabul ederek resmî haraç-ticaret ilişkisi (kangō bōeki) kurdu; bu, korsanlığı (wakō) sınırlamayı ve bakır/kılıç ihracatı karşılığında ipek/porselen/sikke ithal etmeyi amaçlayan, hanedan içinde tartışmalı ama ekonomik olarak kârlı bir düzenlemeydi.", ic_not_d:"LAB-3112 d’den taşındı: [Muromachi]",
  kaynak:"Met Museum, Muromachi Period (1392-1573), https://www.metmuseum.org/essays/muromachi-period-1392-1573  · bulunamadı — TDV'de müstakil maddesi yok, dayanak: George Sansom, A History of Japan, cilt 2; 19.12.2026: EB1911, Enciclopedia Italiana ve National Diet Library kronolojisinde arandı, bulunamadı" },
{ "ic_not": "IKIZ-ASYA-0101: birleştirilen m-024670 (devletler.js, t 1467-01-01, b «Ōnin Savaşı ile merkezi otorite çöktü, Sengoku (Savaşan Beylikler) dönemi başladı»)", "odak_yer": ["Kyoto"], kimlik:"m-009899","toprak":false,  taraflar:["muromachi"], t:"1467-06-27", ic_not_takvim:"Ōnin 1/5/26 (ay-güneş) = Jülyen 1467-06-27; eski değer 1467-05-20 ay-güneş sayısının Jülyen sanılmış hâliydi (ja.wikipedia Ōnin no ran bilgi kutusu, okundu)", b:"Ōnin Savaşı başladı — Sengoku (Savaşan Beylikler) dönemi açıldı", tur:"isyan", onem:5, dunya:2, kapsam:"ic",
  etiket:["askeri","isyan","kriz","konu-askeri","konu-siyasi","konu-isyan"],
  yer_id:"Kyoto",
  d:"Şogunluk veraset krizinden doğan Ōnin Savaşı on bir yıl sürüp başkent Kyoto'yu neredeyse tamamen yaktı; merkezi otorite fiilen çöktü ve bölgesel savaş beyleri (daimyo) arasında bir buçuk asır sürecek Sengoku (Savaşan Beylikler) kaos dönemi başladı.", ic_not_d:"LAB-3112 d’den taşındı: [Muromachi]",
  kaynak:"japonya (TDV)" },
{ kimlik:"m-010185","toprak":false,  taraflar:["muromachi"], t:"1489-03-01", ic_not_t:"LAB-3112: t 1489-01-01 → 1489-03-01; dayanak: Mart 1489 (Gümüş Köşk inşası başladı)", kesinlik:"ay", b:"Yoshimasa, Ginkaku-ji'yi (Gümüş Köşk) inşa ettirdi", tur:"kultur", onem:3, dunya:1, kapsam:"ic",
  etiket:["mimari","kultur","cay-seremonisi","imar","konu-kultur","konu-imar"],
  yer_id:"Kyoto",
  d:"Ōnin Savaşı'nın ortasında sanata çekilen şogun Yoshimasa'nın emekli köşkü, kendisi asla gümüşle kaplanmasa da Higashiyama kültürünün (sadelik estetiği, çay seremonisinin ve kuru bahçe/kare bahçesinin klasikleşmesi) simgesi oldu; bu dönemde Murata Jukō'nun öncülük ettiği çay seremonisi (chanoyu) törensel biçimini almaya başladı.", ic_not_d:"LAB-3112 d’den taşındı: [Muromachi]",
  kaynak:"Shokoku-ji, Ginkaku-ji About (kurum sayfası), https://www.shokoku-ji.jp/en/ginkakuji/about/ (19.12.2026 okundu). Kaynağın verdiği: Mart 1489 (Gümüş Köşk inşası başladı) [yalnız yıl ve ay teyitli; gün teyitsiz]" },
{ kimlik:"m-011109", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] 30.12.2026: Kotobank «鉄砲伝来» (1543), «種子島時尭» (8. ayda varış) okundu; NAOJ 天文12年8月25日 = 23 Eylül 1543; ayın 25'i (『鉄炮記』) bu turda metinde okunmadı.","toprak":false,  taraflar:["muromachi"], t:"1543-09-23", ic_not_takvim:"Tenbun 12/8/25 (ay-güneş) = Jülyen 1543-09-23 (NAOJ 日本の暦日データベース); eski 08-25 ham ay-güneş sayısıydı; olay günü arama özeti [Ö]", b:"Portekizliler Tanegaşima'ya ulaşıp ateşli silahı Japonya'ya tanıttı", tur:"bilim", onem:5, dunya:3, kapsam:"dis",
  etiket:["bilim","teknoloji","ticaret","konu-bilim","konu-ekonomi"],
  yer_id:"",
  d:"Fırtınayla sürüklenen bir Çin gemisindeki Portekizli tüccarların getirdiği arkebüzler, Tanegaşima adasının beyi tarafından hemen kopyalanmaya başlandı; on yıl içinde yerli üretim tüfekler Sengoku savaş taktiklerini kökten değiştirecek ve nihayetinde Nobunaga'nın birleştirme seferlerinde belirleyici rol oynayacaktı.", ic_not_d:"Tanegaşima, proje yerleşim kümesinde kayıtlı değil. · LAB-3112 d’den taşındı: [Sengoku dönemi]",
  kaynak:"Encyclopaedia Britannica 11. baskı (1911) «Japan» §VIII Foreign Intercourse, https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Japan/08_Foreign_Intercourse (19.12.2026 okundu). Kaynağın verdiği: 1542 ya da 1543 (EB: kesin tarih belirsiz; gün yok) [yalnız yıl teyitli; gün teyitsiz] · 30.12.2026: Kotobank «鉄砲伝来» (1543), «種子島時尭» (8. ayda varış) okundu; NAOJ 天文12年8月25日 = 23 Eylül 1543; ayın 25'i (『鉄炮記』) metinde okunmadı.", yer_kon:[30.73,131] },
{ kimlik:"m-011169","toprak":false,  taraflar:["muromachi"], t:"1549-08-15", b:"Francis Xavier, Kagoşima'ya ulaşıp Hıristiyan misyonerliğini başlattı", tur:"din", onem:4, dunya:2, kapsam:"dis",
  etiket:["din","kultur","misyonerlik","konu-din","konu-kultur"],
  yer_id:"Kagoşima",
  d:"Cizvit misyoner Francisco Xavier'in gelişiyle başlayan Hıristiyanlaştırma faaliyeti, özellikle Kyushu'daki bazı daimyoların (Kirişitan-daimyo) din değiştirmesiyle hızla yayıldı; bir asır sonra Tokugawa şogunluğunun acımasız yasaklama politikasıyla sona erecek bu dönem, Japonya'nın Avrupa'yla ilk yoğun kültürel temasıydı.", ic_not_d:"LAB-3112 d’den taşındı: [Sengoku dönemi] … (bkz. D bölümü)",
  kaynak:"Encyclopaedia Britannica 11. baskı (1911) «Japan» §VIII Foreign Intercourse, https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Japan/08_Foreign_Intercourse · Catholic Encyclopedia (1913) «Japan», https://en.wikisource.org/wiki/Catholic_Encyclopedia_(1913)/Japan (19.12.2026 okundu). Kaynağın verdiği: 15 Ağustos 1549" },

// === C) AZUCHİ-MOMOYAMA — BİRLEŞME (1568-1615) ================================
{ kimlik:"m-011540","toprak":false,  taraflar:["azuchi-momoyama"], t:"1571-09-30", ic_not_takvim:"Genki 2/9/12 (ay-güneş) = Jülyen 1571-09-30 (NAOJ); olay günü arama özeti [Ö]", b:"Nobunaga, Enryaku-ji manastırını yakıp yıktı", tur:"din", onem:3, dunya:2, kapsam:"ic",
  etiket:["din","askeri","yikim","konu-askeri","konu-din"],
  yer_id:"",
  d:"Siyasi rakiplerine sığınak veren güçlü Tendai Budist manastırı Hiei Dağı'ndaki Enryaku-ji'yi kuşatan Nobunaga, binlerce keşiş ve sivili katledip manastır kompleksini tamamen yaktırdı; bu, Sengoku döneminde dinî kurumların askerî-siyasi gücünü kıran en sert müdahalelerden biriydi.", ic_not_d:"LAB-3112 d’den taşındı: [Azuchi-Momoyama]",
  kaynak:"Kotobank «延暦寺焼打» — 日本大百科全書 (https://kotobank.jp/word/%E5%BB%B6%E6%9A%A6%E5%AF%BA%E7%84%BC%E6%89%93): 元亀2年9月12日; Batı günü NAOJ 日本の暦日データベース (https://eco.mtk.nao.ac.jp/cgi-bin/koyomi/caldb.cgi): Jülyen 30 Eylül 1571 (30.12.2026 okundu)", yer_kon:[35.07,135.84] },
{ kimlik:"m-011602","toprak":false,  taraflar:["azuchi-momoyama"], t:"1575-06-29", ic_not_takvim:"Tenshō 3/5/21 (ay-güneş) = Gregoryen 1575-06-29 (NAOJ); eski 06-28 İngilizce kaynak günüydü", b:"Nagashino Savaşı: Nobunaga'nın tüfekli piyadesi Takeda süvarisini ezdi", tur:"savas", onem:4, dunya:2, kapsam:"ic",
  etiket:["askeri","teknoloji","konu-askeri","konu-bilim"],
  yer_id:"",
  d:"Nobunaga'nın palisatlar arkasına dizdiği binlerce arkebüzcünün sıra ateşi taktiği, dönemin en güçlü süvari gücü sayılan Takeda klanının hücumunu kırdı; bu zafer, ateşli silahın Japon savaş sanatını geri dönüşsüz biçimde dönüştürdüğünü gösteren dönüm noktası oldu.", ic_not_d:"LAB-3112 d’den taşındı: [Azuchi-Momoyama]",
  kaynak:"bulunamadı — TDV'de müstakil maddesi yok, dayanak: George Sansom, A History of Japan, cilt 2; 19.12.2026: EB1911, Enciclopedia Italiana ve National Diet Library kronolojisinde arandı, bulunamadı", yer_kon:[34.92,137.56] },
{ kimlik:"m-011721","toprak":false,  taraflar:["azuchi-momoyama"], t:"1582-02-20", b:"Tenshō Elçilik Heyeti dört genç Hıristiyan samurayı Avrupa'ya gönderdi", tur:"diplomasi", onem:3, dunya:2, kapsam:"dis",
  etiket:["diplomasi","din","kultur","konu-diplomasi","konu-din","konu-kultur"],
  yer_id:"Nagazaki",
  d:"Cizvit misyonerlerin düzenlediği bu heyet, Papa XIII. Gregorius ve İspanya Kralı II. Felipe ile görüşmek üzere Avrupa'ya giden ilk Japon delegasyonuydu; sekiz yıl süren yolculuk Avrupa saraylarında büyük merak uyandırdı ve heyetin 1590'da dönüşü, o sırada iyice sertleşen Hıristiyan karşıtı politikayla karşılaştı.", ic_not_d:"LAB-3112 d’den taşındı: [Azuchi-Momoyama]",
  kaynak:"Catholic Encyclopedia (1913) «Japan», https://en.wikisource.org/wiki/Catholic_Encyclopedia_(1913)/Japan (19.12.2026 okundu). Kaynağın verdiği: 20 Şubat 1582 (Avrupa'ya hareket)" },
{ "ic_not": "IKIZ-ASYA-0101: birleştirilen m-025392 (devletler.js, t 1582-06-21, b «Honnō-ji olayında Nobunaga öldürüldü, mirası Hideyoshi'ye geçti») | [01.01.2027: kaynak alanından taşınan çalışma notu] japonya (TDV — devletler.js azuchi-momoyama kaydıyla birebir)", taraflar: ["azuchi-momoyama"], kimlik:"m-011723","toprak":false,  t:"1582-06-21", b:"Honnō-ji Vakası: Nobunaga suikaste kurban gitti", tur:"olum", onem:4, dunya:2, kapsam:"ic",
  etiket:["siyaset","darbe","darbe-askeri","konu-siyasi","konu-kisiler","konu-darbe"],
  yer_id:"Kyoto",
  d:"Kendi generallerinden Akechi Mitsuhide'nin ani baskınında Nobunaga, kaldığı Honnō-ji tapınağını ateşe verip intihar etti; mirası ve birleşme sürecinin liderliği kısa sürede en yetenekli komutanı Toyotomi Hideyoshi'ye geçecekti.", ic_not_d:"LAB-3112 d’den taşındı: [Azuchi-Momoyama]",
  kaynak:"japonya (TDV)" },
{ kimlik:"m-011780","toprak":false,  odak_yer:["Osaka","Kyoto"], taraflar:["azuchi-momoyama"], t:"1588-08-29", b:"Hideyoshi \"Kılıç Avı\" fermanını çıkardı", tur:"reform", onem:4, dunya:1, kapsam:"ic",
  etiket:["reform","idari","sosyal","konu-idari","konu-islahat","konu-sosyal"],
  yer_id:"", odak_kimlik:["azuchi-momoyama"],
  d:"Katanagari adıyla bilinen bu ferman, köylülerden ve din adamlarından bütün silahları topladı; savaşçı (samuray) sınıfını üretici sınıflardan kalıcı olarak ayırıp toplumsal hiyerarşiyi katılaştıran bu düzenleme, iki asır sürecek Tokugawa dönemi toplumsal düzeninin temellerinden biri oldu.", ic_not_d:"LAB-3112 d’den taşındı: [Azuchi-Momoyama]",
  kaynak:"bulunamadı — TDV'de müstakil maddesi yok, dayanak: Conrad Totman, Early Modern Japan (1993); 19.12.2026: EB1911, Enciclopedia Italiana ve National Diet Library kronolojisinde arandı, bulunamadı" },
{ kimlik:"m-011834", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Encyclopaedia Britannica 11. baskı (1911) «Japan» §VIII Foreign Intercourse, https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Japan/08_Foreign_Intercourse (19.12.2026 okundu). Kaynağın verdiği: EB1911: 24 Mayıs 1592 (ilk ordu Kore'ye geçti); madde 23 Mayıs [tarih çelişkili; atlas günü değiştirilmedi, bkz. CELISKI-DEFTERI]","toprak":true,  taraflar:["azuchi-momoyama", "ming-hanedani"], t:"1592-05-23", b:"Hideyoshi Kore'yi işgal etti — Ming müdahale etti (Imjin Savaşı)", tur:"savas", onem:5, dunya:3, kapsam:"dis",
  etiket:["askeri","isgal","ittifak","konu-askeri","konu-diplomasi"],
  
  d:"Japonya'yı birleştiren Toyotomi Hideyoshi'nin ordusu 1592'de Pusan'a çıkarak Kore'yi istila etti. Ming Çin'i Joseon'un yanında savaşa girdi: Ming komutanı Li Rusong 1593 başında Kore'ye vardı ve ülkenin büyük bölümü Japonlardan geri alındı. Aynı yılın sonundaki ateşkeste Japonlar yarımadanın güney kıyısını ellerinde tutuyordu.", ic_not_d:"(bkz. `data/kronoloji_cin.js`) · LAB-3112 d’den taşındı: [Azuchi-Momoyama]",
  kaynak:"kotobank.jp/word/文禄慶長の役 (改訂新版 世界大百科事典): «1592年4月，日本軍は釜山に上陸し壬辰倭乱（文禄の役）が始まる» · A. W. Hummel (ed.), Eminent Chinese of the Ch'ing Period (1943, okundu), «Nurhaci»: «to rescue Korea from the Japanese invasion of Toyotomi Hideyoshi»; Li Ch'eng-liang maddesi (Li Ju-sung): «He reached there early in 1593 and helped gradually to liberate most of that country … made a truce with the Japanese who held the southern seacoast of Korea» · The Cambridge History of China, c. 8 (doğrudan görülmedi)", ic_not_kaynak:"(dunya puanı kronoloji_cin.js'ten alındı)", yer_id:"Pusan", odak_yer:["Pusan", "Seul (Hanyang)", "Pyongyang"], ic_not_ikiz:"HAVVABOSLUK-0101: kronoloji_cin.js 1592-05-23 «Japonya'nın Kore'yi işgali — Ming müdahale etti» kaydı bu maddeyle aynı olaydı, buraya birleştirildi. Birleşen metin: Toyotomi Hideyoshi'nin Kore'yi işgal edip Ming'e yürüme niyetini açıklaması üzerine Ming orduları müttefik Joseon'u desteklemek için sefere çıktı. Altı yıl süren savaş (Imjin Savaşı), Ming hazinesini büyük ölçüde tüketen kanlı bir cephe açtı. Birleşen kaydın kaynağı: The Cambridge History of China, cilt 8 (Cambridge UP) — TDV bu taneciği kapsamıyor || HAVVABOSLUK-0101: devletler.js 1592-05-23 «Japon Hideyoshi'nin istilası (Imjin Savaşı) başladı (1598'e dek)» kaydı bu maddeyle aynı olaydı, buraya birleştirildi. Birleşen metin: Japonya'yı birleştiren Toyotomi Hideyoshi, Ming'e giden yolu açmak için yüz elli bini aşkın askeri Kore'ye gönderdi. Ordu Pusan'a çıktı, iki hafta içinde güneyin başlıca şehirlerini, Haziran'da Seul'ü aldı. Savaş Hideyoshi'nin 1598'deki ölümüne kadar sürdü. Birleşen kaydın kaynağı: kotobank.jp/word/文禄慶長の役 (改訂新版 世界大百科事典) (01.01.2027 okundu): «1592年4月，日本軍は釜山に上陸し壬辰倭乱（文禄の役）が始まる»", ic_not_metin:"HAVVABOSLUK-0101: «yüz elli bin», «iki hafta», «Haziran'da Seul», «1598'e dek sürdü» ve hazine cümleleri okunan kaynakta olmadığı için çıkarıldı; kota B-HAVVABOSLUK-0101-30." },
{ kimlik:"m-011900","toprak":false,  taraflar:["azuchi-momoyama"], t:"1597-02-05", b:"Nagazaki'de 26 Hıristiyan çarmıha gerilerek idam edildi", tur:"din", onem:3, dunya:2, kapsam:"ic",
  etiket:["din","zulum","konu-kisiler","konu-din"],
  yer_id:"Nagazaki",
  d:"Hideyoshi'nin 1587'de başlattığı ama gevşek uygulanan misyoner yasağı, İspanyol bir geminin kaptanının sözlerinden şüphelenmesiyle sertleşti; altı Fransisken misyoner ve yirmi Japon Hıristiyanının infazı, on yıllar sonra Tokugawa döneminde toptan yasağa uzanacak baskı politikasının erken habercisiydi.", ic_not_d:"LAB-3112 d’den taşındı: [Azuchi-Momoyama] … (bkz. D bölümü)",
  kaynak:"Catholic Encyclopedia (1913) «Japan», https://en.wikisource.org/wiki/Catholic_Encyclopedia_(1913)/Japan (19.12.2026 okundu). Kaynağın verdiği: 5 Şubat 1597" },
{ kimlik:"m-011927","toprak":false,  taraflar:["azuchi-momoyama"], t:"1598-09-18", b:"Hideyoshi öldü, Kore'den çekilme başladı", tur:"olum", onem:4, dunya:2, kapsam:"ic",
  etiket:["hukumdar","olum","konu-kisiler","konu-hanedan"],
  
  d:"Ölümünden önce beş kıdemli daimyodan (go-tairō) oluşan bir vesayet konseyi kuran Hideyoshi'nin ardından Kore seferi derhâl tasfiye edildi; oğlu Hideyori henüz çocuktu ve konsey üyelerinden Tokugawa Ieyasu iki yıl içinde bu boşluğu dolduracaktı.", ic_not_d:"Fuşimi, proje yerleşim kümesinde kayıtlı değil. · LAB-3112 d’den taşındı: [Azuchi-Momoyama]",
  kaynak:"Kotobank «豊臣秀吉» — kotobank ansiklopedi/sözlük maddeleri (https://kotobank.jp/word/%E8%B1%8A%E8%87%A3%E7%A7%80%E5%90%89): 慶長3年8月18日死去; Batı günü NAOJ 日本の暦日データベース (https://eco.mtk.nao.ac.jp/cgi-bin/koyomi/caldb.cgi): 18 Eylül 1598 (30.12.2026 okundu)", yer_id:"Kyoto" },
{ "ic_not": "IKIZ-ASYA-0101: birleştirilen m-025458 (devletler.js, t 1600-10-21, b «Sekigahara Savaşı'nda Tokugawa Ieyasu üstünlüğü ele geçirdi»)", "taraflar": ["azuchi-momoyama", "edo-bakufu"], "kimlik": "m-011962", "toprak": false, "t": "1600-10-21", "b": "Sekigahara Savaşı: Tokugawa Ieyasu üstünlüğü kesin olarak ele geçirdi", "tur": "savas", "onem": 5, "dunya": 3, "kapsam": "ic", "etiket": ["askeri", "siyaset", "konu-askeri", "konu-siyasi"], "yer_id": "", "d": "Doğu ve batı koalisyonları arasında bir günde karara bağlanan bu dev muharebe, Ieyasu'yu Japonya'nın tartışmasız hâkimi yaptı; Toyotomi hanesi Osaka'da nominal olarak on beş yıl daha direnecek ama fiilî iktidar artık Tokugawa'daydı.", "ic_not_d": "LAB-3112 d’den taşındı: [Azuchi-Momoyama → Edo] … (bkz. D bölümü, 1615)", "kaynak": "japonya (TDV)", "yer_kon": [35.37, 136.46], "kunye_disi": true, "ic_not_ikiz": "İKİZ5-0101: aynı olayı anlatan maddeler birleştirildi. «Sekigahara Savaşı'nda Tokugawa Ieyasu rakiplerini kesin yendi» (m-025457, devletler.js, 1600-10-21) notu: ODAK-3112: Sekigahara savaş alanı · konum: atlasın m-011962 maddesi" },

// === D) EDO (TOKUGAWA) ŞOGUNLUĞU (1603-1868) ==================================
{ kimlik:"m-012135", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] National Diet Library, Japan-Netherlands exchange (Nichiran) Chronological Table, https://www.ndl.go.jp/nichiran/e/chronology.html (19.12.2026 okundu). Kaynağın verdiği: EB1911: 27 Ocak 1614 (Iyeyasu fermanı); madde 28 Ocak. NDL Nichiran çizelgesi: 1613 ülke çapında yasak [tarih çelişkili; atlas günü değiştirilmedi, bkz. CELISKI-DEFTERI]","toprak":false,  odak_yer:["Edo (Tokyo)","Kyoto","Nagazaki"], taraflar:["edo-bakufu"], t:"1614-01-28", ic_not_takvim:"Keichō 18/12/19 (ay-güneş) = Gregoryen 1614-01-28 (NAOJ); ek yasak 12/23 = 1614-02-01", b:"Tokugawa şogunluğu Hıristiyanlığı tamamen yasakladı", tur:"din", onem:4, dunya:2, kapsam:"ic",
  etiket:["din","reform","zulum","konu-din","konu-islahat"],
  yer_id:"", odak_kimlik:["edo-bakufu"],
  d:"Hıristiyan daimyoların yabancı güçlerle ittifak kurabileceği ve köylü isyanlarını örgütleyebileceği endişesiyle Ieyasu bütün Hıristiyan ibadetini yasakladı, misyonerleri sürgün etti; bu politika 1637-38 Shimabara İsyanı'yla en kanlı biçimine ulaşacaktı.", ic_not_d:"LAB-3112 d’den taşındı: [Edo Şogunluğu]",
  kaynak:"Encyclopaedia Britannica 11. baskı (1911) «Japan» §VIII Foreign Intercourse, https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Japan/08_Foreign_Intercourse · National Diet Library, Japan-Netherlands exchange (Nichiran) Chronological Table, https://www.ndl.go.jp/nichiran/e/chronology.html (19.12.2026 okundu). Kaynağın verdiği: EB1911: 27 Ocak 1614 (Iyeyasu fermanı); madde 28 Ocak. NDL Nichiran çizelgesi: 1613 ülke çapında yasak [tarih çelişkili]" },
{ kimlik:"m-012146","ic_not_ikiz":"DOGU-ASYA2-0101: silinen ikiz m-012139 1615-01-01 «Osaka Kalesi düştü — Toyotomi hanedanı sona erdi, Tokugawa'nın karşısında rakip kalmadı» (data/kronoloji_cok_ince_gd_asya.js) · DOGU-ASYA2-0101: silinen ikiz m-025519 1615-06-04 «Osaka Kalesi düştü, Toyotomi evi tükendi; dönem kapandı» (data/devletler.js)","kisiler":"Tokugawa Ieyasu, Toyotomi Hideyori","toprak":true,  taraflar:["edo-bakufu","azuchi-momoyama"], t:"1615-06-04", b:"Osaka Kalesi düştü, Toyotomi hanesi tükendi", tur:"son", onem:5, dunya:2, kapsam:"ic",
  etiket:["askeri","son","konu-askeri","konu-siyasi"],
  yer_id:"Osaka",
  d:"Tokugawa Ieyasu, Osaka Kalesi'nde oturan Toyotomi Hideyori'yi 1614 kışında ve 1615 yazında kuşattı. Kale 3 Haziran'da yandı, Hideyori ile annesi ertesi gün intihar etti. Toyotomi ailesi tükendi, şogunluğun karşısında örgütlü rakip kalmadı; iki buçuk yüzyıllık Tokugawa barışı başladı.", ic_not_d:"LAB-3112 d’den taşındı: [Edo Şogunluğu]",
  kaynak:"kotobank.jp/word/大坂の陣 (山川 日本史小辞典) (01.01.2027 okundu): «5月7日に大坂城二の丸が陥落，本丸が炎上した。翌8日，秀頼と淀殿が自刃し，豊臣氏は滅亡した» · NAOJ 日本の暦日データベース (eco.mtk.nao.ac.jp; 01.01.2027): 慶長20年5月8日 = 1615-06-04 · Marius B. Jansen, The Making of Modern Japan (Harvard UP, 2000) · John Whitney Hall (ed.), The Cambridge History of Japan, cilt 4 (Cambridge UP, 1991). Sayfa verilmedi · japonya (TDV)" },
{ "ic_not": "IKIZ-ASYA-0101: birleştirilen m-012337 (kronoloji_cok_ince_gd_asya.js, t 1635-01-01, b «Sankin-kotai (nöbetleşe Edo ikameti) zorunlu hale geldi — daimyo'lar Edo'ya bağlandı») | [01.01.2027: kaynak alanından taşınan çalışma notu] Enciclopedia Italiana «GIAPPONE», https://www.treccani.it/enciclopedia/giappone_(Enciclopedia-Italiana)/ (19.12.2026 okundu). Kaynağın verdiği: EI: 1634; madde 1635 [tarih çelişkili; atlas günü değiştirilmedi, bkz. CELISKI-DEFTERI]", "yer": "Edo", kimlik:"m-012344","toprak":false,  taraflar:["edo-bakufu"], t:"1635-08-03", ic_not_takvim:"Kan'ei 12/6/21 (ay-güneş) = Gregoryen 1635-08-03 (NAOJ); eski 06-21 ham ay-güneş sayısıydı", b:"Sankin-kōtai (dönüşümlü ikamet) sistemi resmileştirildi", tur:"idari", onem:4, dunya:1, kapsam:"ic",
  etiket:["idari","reform","konu-idari","konu-islahat","konu-siyasi"],
  yer_id:"Edo (Tokyo)",
  d:"Üçüncü şogun Iemitsu'nun 1635'te yenilenen buke shohatto ile getirdiği bu sistem, bütün daimyoları yılın belirli sürelerini Edo'da geçirmeye ve ailelerini orada rehin bırakmaya zorladı. Daimyoların hem iktisadi gücünü (sürekli yol ve konaklama masrafı) hem de isyan kapasitesini kırdı; Edo-eyalet yolları boyunca büyük bir iç ticaret ve konaklama ekonomisi doğurdu.", ic_not_d:"LAB-3112 d’den taşındı: [Edo Şogunluğu]",
  kaynak:"Enciclopedia Italiana «GIAPPONE», https://www.treccani.it/enciclopedia/giappone_(Enciclopedia-Italiana)/ (19.12.2026 okundu). Kaynağın verdiği: EI: 1634; madde 1635 [tarih çelişkili] · Marius B. Jansen, The Making of Modern Japan (Harvard UP, 2000) · John Whitney Hall (ed.), The Cambridge History of Japan, cilt 4 (Cambridge UP, 1991). Sayfa verilmedi." },
{ kimlik:"m-012370","toprak":false,  taraflar:["edo-bakufu"], t:"1637-12-11", ic_not_takvim:"Kan'ei 14/10/25 (ay-güneş) = Gregoryen 1637-12-11 (NAOJ); 12-17 hiçbir Japonca sözlükte yok (o gün ay-güneş 11/1); Nipponica gövdesi yalnız '11. ay' der; ÇELİŞKİ: İngilizce kaynaklar 17 Aralık verir", b:"Shimabara İsyanı patlak verdi", tur:"isyan", onem:4, dunya:2, kapsam:"ic",
  etiket:["isyan","din","zulum","konu-isyan","konu-din"],
  yer_id:"",
  d:"Ağır vergiler ve dinî zulümden bunalan, çoğu Hıristiyan Şimabara ve Amakusa köylüleri, genç lider Amakusa Shirō önderliğinde ayaklandı; şogunluk ordusunun kuşatması sonunda yaklaşık 37.000 isyancı katledildi ve bu, Tokugawa döneminin en kanlı iç ayaklanması olarak sakoku politikasının sertleşmesini doğrudan tetikledi.", ic_not_d:"LAB-3112 d’den taşındı: [Edo Şogunluğu]",
  kaynak:"Kotobank «島原の乱» — 改訂新版 世界大百科事典 (https://kotobank.jp/word/%E5%B3%B6%E5%8E%9F%E3%81%AE%E4%B9%B1): 寛永14年10月25日頃 ayaklanma; Batı günü NAOJ 日本の暦日データベース (https://eco.mtk.nao.ac.jp/cgi-bin/koyomi/caldb.cgi): 11 Aralık 1637 (kaynak «頃», yaklaşık, der) (30.12.2026 okundu)", yer_kon:[32.79,130.37] },
{ "ic_not": "IKIZ-ASYA-0101: birleştirilen m-025638 (devletler.js, t 1639-08-04, b «\"Sakoku\" politikasıyla ülke neredeyse tamamen dışa kapatıldı») notları: ic_not_takvim: Kan'ei 16/7/5 (ay-güneş) = Gregoryen 1639-08-04 (NAOJ); eski değer yıl-temsiliydi", kimlik:"m-012395","toprak":false,  odak_yer:["Nagazaki","Edo (Tokyo)"], taraflar:["edo-bakufu"], t:"1639-08-04", ic_not_takvim:"Kan'ei 16/7/5 (ay-güneş) = Gregoryen 1639-08-04 (NAOJ); eski 07-05 ham ay-güneş sayısıydı", b:"\"Sakoku\" fermanıyla ülke neredeyse tamamen dışa kapatıldı", tur:"reform", onem:5, dunya:3, kapsam:"dis",
  etiket:["reform","diplomasi","ekonomi","konu-diplomasi","konu-ekonomi","konu-islahat"],
  yer_id:"", odak_kimlik:["edo-bakufu"],
  d:"Portekizlilerin de kovulmasıyla tamamlanan bu dizi ferman, Japonları yurt dışına çıkmaktan ve yabancıların girmesinden men etti; yalnızca Hollandalı ve Çinli tüccarlara Nagazaki limanında sıkı denetim altında ticaret izni tanındı — 1854'e kadar sürecek yaklaşık 215 yıllık kapanma politikasının başlangıcı.", ic_not_d:"LAB-3112 düzeltme: «1853'e (bkz. E bölümü)» → «1854'e»; dayanak: bulgu: 31 Mart 1854 maddesi (kronoloji_cok_ince_gd_asya.js:39) sakoku'nun 1854 antlaşmasıyla resmen sona erdiğini yazıyor … [Edo Şogunluğu] · LAB-3112b: «iki buçuk asırlık» yanlıştı: 1639'dan 1853-54'e yaklaşık 215 yıl",
  kaynak:"japonya (TDV)" },
{ "ic_not": "IKIZ-ASYA-0101: birleştirilen m-038795 (kronoloji_hollanda_c.js, t 1641-01-01, b «Hollandalılar Hirado'dan çıkarılarak Nagazaki'deki Dejima adasına kapatıldı») notları: ic_not_b: LAB-3112 b’den taşındı: [yalnız yıl teyitli; gün teyitsiz] | ic_not: [yalnız yıl teyitli; gün teyitsiz]. İki kaynak yalnız yılı (1641) verir; taşınma günü kaynakta yok, YYYY-01-01 yazıldı (gün uydurulmadı). Adanın boyutu ÇELİŞKİLİ: Columbia ~40 acre (16 ha) der; EB1911 200x80 yarda (~1,6 ha); bu iki sayı aynı yapının ölçüsü olamaz (Columbia'nın 40 acre değeri modern büyüklük olabilir); metin ikisini birlikte verdi. Hirado'dan taşınma ayrıntısı bu turda okunmadı.", kimlik:"m-012413","toprak":false,  taraflar:["edo-bakufu","hollanda-dogu-hint"], t:"1641-06-25", b:"Hollanda ticaret istasyonu Nagazaki'deki Dejima adacığına taşındı", tur:"ekonomi", onem:4, dunya:4, kapsam:"dis",
  etiket:["ekonomi","ticaret","bilim","konu-bilim","konu-ekonomi","voc","japonya","sakoku"],
  yer_id:"Nagazaki",
  d:"Hirado'dan çıkarılıp yapay Dejima adacığına kapatılan Hollanda Doğu Hindistan Şirketi acentesi, 1858'e kadar burada kısıtlı kaldı ve sakoku boyunca Japonya'nın Batı'yla tek resmî temas noktası oldu; yıllık raporlar (fūsetsu-gaki) ve Hollandaca kitaplar aracılığıyla süzülen bilgi, 18. yüzyılda 'Rangaku' (Hollanda Bilimi) hareketinin kaynağını oluşturacaktı.", ic_not_d:"LAB-3112 d’den taşındı: [Edo Şogunluğu]",
  kaynak:"The Columbia Encyclopedia, 6th ed., 'De-shima' (encyclopedia.com/reference/encyclopedias-almanacs-transcripts-and-maps/de-shima): «Dutch traders were restricted (1641–1858) to this island after Japan closed (17th cent.) its borders to foreign trade» · National Diet Library, Japan-Netherlands exchange (Nichiran) Chronological Table, https://www.ndl.go.jp/nichiran/e/chronology.html (19.12.2026 okundu). Kaynağın verdiği: 1641 (Hollanda ticaret merkezi Deshima'ya taşındı; gün yok) [yalnız yıl teyitli; gün teyitsiz] · 30.12.2026: NDL Nichiran kronolojisi ve Kotobank «出島» 1641 yılını verir; NAOJ 寛永18年5月17日 = 25 Haziran 1641; 5/17 metinde okunmadı, gün bulunamadı." },
{ kimlik:"m-012588","toprak":false,  taraflar:["edo-bakufu"], t:"1657-03-02", b:"Meireki Büyük Yangını Edo'yu kül etti", tur:"sosyal", onem:3, dunya:1, kapsam:"ic",
  etiket:["sosyal","dogal-afet","sehircilik","konu-imar","konu-sosyal","afet","afet-yangin"],
  yer_id:"Edo (Tokyo)",
  d:"Üç gün süren yangında şehrin büyük bölümü (Edo Kalesi'nin ana kulesi dahil) yanıp yaklaşık 100.000 kişi öldü; felaket sonrası yeniden imar, geniş caddeler ve yangın aralıklarıyla Edo'yu 18. yüzyılda dünyanın en kalabalık şehirlerinden birine (bir milyonu aşan nüfus) dönüştürecek modern şehir planlamasının başlangıcı oldu.", ic_not_d:"LAB-3112 d’den taşındı: [Edo Şogunluğu]",
  kaynak:"bulunamadı — TDV'de müstakil maddesi yok, dayanak: Conrad Totman, Early Modern Japan (1993); 19.12.2026: EB1911, Enciclopedia Italiana ve National Diet Library kronolojisinde arandı, bulunamadı" },
{ kimlik:"m-012933","toprak":false,  taraflar:["edo-bakufu"], t:"1689-05-16", b:"Matsuo Bashō, \"Oku no Hosomichi\" yolculuğuna çıktı", tur:"kultur", onem:3, dunya:2, kapsam:"ic",
  etiket:["kultur","edebiyat","haiku","konu-sanat","konu-kultur"],
  yer_id:"Edo (Tokyo)",
  d:"Kuzey Japonya'ya beş ay süren yürüyüş yolculuğu sırasında yazdığı haiku ve düzyazıları birleştiren Bashō'nun bu seyahatnamesi, haikuyu sıradan bir eğlence türünden derin bir şiir sanatına yükseltip Japon edebiyatının klasiklerinden biri oldu; aynı Genroku döneminde (1688-1704) Chikamatsu Monzaemon'un kukla tiyatrosu (bunraku/jōruri) oyunları ve Ihara Saikaku'nun 'yüzen dünya' (ukiyo) romanları şehir kültürünün altın çağını simgeliyordu.", ic_not_d:"LAB-3112 d’den taşındı: [Edo Şogunluğu — Genroku dönemi]",
  kaynak:"Kotobank «奥の細道» — kotobank ansiklopedi maddesi (https://kotobank.jp/word/%E5%A5%A5%E3%81%AE%E7%B4%B0%E9%81%93): 元禄2年3月27日 yola çıkış; Batı günü NAOJ 日本の暦日データベース (https://eco.mtk.nao.ac.jp/cgi-bin/koyomi/caldb.cgi): 16 Mayıs 1689 (30.12.2026 okundu)" },
{ kimlik:"m-013101","toprak":false,  taraflar:["edo-bakufu"], t:"1703-03-20", b:"47 Ronin'in intikamı — Akō Vakası sona erdi", tur:"kultur", onem:3, dunya:1, kapsam:"ic",
  etiket:["kultur","sosyal","bushido","konu-kultur","konu-sosyal"],
  yer_id:"Edo (Tokyo)",
  d:"Efendileri Asano Naganori'yi ölüme sürükleyen saray görevlisi Kira Yoshinaka'yı bir yıllık gizli hazırlığın ardından öldüren kırk yedi eski samuray (rōnin), şogunluk hukukuna göre suçlu bulunup seppuku ile idam edildi; olay hemen tiyatro ve edebiyata (Chūshingura) uyarlanarak sadakat ve bushidō (samuray ahlâkı) idealinin en çok anlatılan Japon hikâyesi hâline geldi.", ic_not_d:"LAB-3112 d’den taşındı: [Edo Şogunluğu]",
  kaynak:"bulunamadı — TDV'de müstakil maddesi yok, dayanak: George Sansom, A History of Japan, cilt 3; 19.12.2026: EB1911, Enciclopedia Italiana ve National Diet Library kronolojisinde arandı, bulunamadı" },
{ kimlik:"m-013299","toprak":false,  taraflar:["edo-bakufu"], t:"1720-01-01", b:"Şogun Yoshimune, Hıristiyanlık dışı Batı kitaplarının ithal yasağını gevşetti", tur:"bilim", onem:3, dunya:2, kapsam:"ic",
  etiket:["bilim","reform","konu-bilim","konu-kultur","konu-islahat","konu-sosyal"],
  yer_id:"Edo (Tokyo)", kapsam_genis:true,
  d:"Tarım ve tıp bilgisine pratik ilgi duyan Yoshimune'nin bu kararı, misyoner içeriği taşımayan Hollandaca eserlerin incelenmesine kapı araladı; bu, sonraki elli yılda 'Rangaku' (Hollanda Bilimi) çevirmen-bilgin geleneğinin doğmasını sağlayan doğrudan idari adımdı.", ic_not_d:"LAB-3112 d’den taşındı: [Edo Şogunluğu — Kyōhō reformları]",
  kaynak:"bulunamadı — TDV'de müstakil maddesi yok, dayanak: Marius B. Jansen, The Making of Modern Japan (2000); 19.12.2026: EB1911, Enciclopedia Italiana ve National Diet Library kronolojisinde arandı, bulunamadı" },
{ kimlik:"m-013880","toprak":false,  taraflar:["edo-bakufu"], t:"1774-01-01", ic_not_ham_b:"Sugita Genpaku, \"Kaitai Şinşo\"yu (Yeni Anatomi Kitabı) yayımladı [yalnız yıl teyitli; gün teyitsiz]", b:"Sugita Genpaku, \"Kaitai Şinşo\"yu (Yeni Anatomi Kitabı) yayımladı", ic_not_b:"LAB-3112 b’den taşındı: (yalnız yılı doğrulanabildi; günü doğrulanamadı)", tur:"bilim", onem:4, dunya:2, kapsam:"ic",
  etiket:["bilim","tip","ceviri","konu-bilim","konu-kultur"],
  yer_id:"Edo (Tokyo)",
  d:"Hollandaca bir anatomi atlasını (Ontleedkundige Tafelen) sözlüksüz, kelime kelime çözerek Japoncaya çeviren Sugita Genpaku ve arkadaşları, Batı tıbbının Japon bilim çevrelerine sistemli girişini başlattı; eser Rangaku hareketinin kurucu metni sayılır ve Meiji döneminin Batı bilimine açılımına giden entelektüel zincirin ilk halkasıdır.", ic_not_d:"LAB-3112 d’den taşındı: [Edo Şogunluğu — Rangaku]",
  kaynak:"National Diet Library, Japan-Netherlands exchange (Nichiran) Chronological Table, https://www.ndl.go.jp/nichiran/e/chronology.html (19.12.2026 okundu). Kaynağın verdiği: 1774 (Kaitai Shinsho yayımlandı) [yalnız yıl teyitli; gün teyitsiz] · 30.12.2026: Kotobank «解体新書» 安永3年(1774) verir; gün bulunamadı." },
{ kimlik:"m-013999","toprak":false,  taraflar:["edo-bakufu"], t:"1782-01-01", b:"Tenmei Kıtlığı başladı", tur:"sosyal", onem:4, dunya:1, kapsam:"ic",
  etiket:["sosyal","kitlik","demografi","konu-sosyal","konu-demografi","afet","afet-kitlik","afet-volkan-firtina"],
  yer_id:"", odak_yer:["Sendai", "Morioka", "Hirosaki"],
  d:"Soğuk hava ve 1783'teki Asama Dağı yanardağ patlamasıyla ağırlaşan bu kıtlık, kuzey Japonya'da yüzbinlerce insanın ölümüne yol açtı; şehirlerde pirinç ayaklanmaları (uçi-kovaşi) patlak verdi ve felaket, Kansei reformlarının (1787-1793) mâlî-tarımsal önlemlerini tetikledi.", ic_not_d:"LAB-3112 d’den taşındı: [Edo Şogunluğu]",
  kaynak:"bulunamadı — TDV'de müstakil maddesi yok, dayanak: Conrad Totman, Early Modern Japan (1993); 19.12.2026: EB1911, Enciclopedia Italiana ve National Diet Library kronolojisinde arandı, bulunamadı" },
{ kimlik:"m-014329","toprak":false,  taraflar:["edo-bakufu"], t:"1798-01-01", b:"Motoori Norinaga, \"Kojiki-den\"i tamamladı", tur:"kultur", onem:3, dunya:2, kapsam:"ic",
  etiket:["kultur","felsefe","kokugaku","konu-din","konu-kultur"],
  yer_id:"",
  d:"Otuz yılı aşkın emekle Japonya'nın en eski tarih-mitoloji derlemesi Kojiki'yi şerh eden Norinaga'nın bu başyapıtı, Çin/Konfüçyüsçü etkiden arındırılmış özgün bir Japon kimliği arayan 'kokugaku' (millî öğrenim) akımının doruk noktasıydı; bu düşünce çizgisi bir asır sonra Meiji dönemi Şinto-milliyetçi ideolojisine zemin hazırlayacaktı.", ic_not_d:"LAB-3112 d’den taşındı: [Edo Şogunluğu — Kokugaku]",
  kaynak:"bulunamadı — TDV'de müstakil maddesi yok, dayanak: George Sansom, A History of Japan, cilt 3; 19.12.2026: EB1911, Enciclopedia Italiana ve National Diet Library kronolojisinde arandı, bulunamadı", yer_kon:[34.58,136.53] },
{ kimlik:"m-015110","toprak":false,  taraflar:["edo-bakufu"], t:"1831-01-01", b:"Katsushika Hokusai, \"Fuji Dağı'nın Otuz Altı Manzarası\" serisini yayımladı", tur:"kultur", onem:3, dunya:2, kapsam:"ic",
  etiket:["kultur","kultur","ukiyo-e","konu-sanat","konu-kultur"],
  yer_id:"Edo (Tokyo)",
  d:"Serinin en ünlü baskısı 'Kanagawa Açıklarında Büyük Dalga', ahşap baskı (ukiyo-e) sanatının dünya çapında tanınan simgesi oldu; Hokusai'nin ve çağdaşı Andō Hiroşige'nin manzara baskıları, birkaç on yıl sonra Japonya'nın dışa açılmasıyla Avrupa'da 'Japonizm' akımını (empresyonist ressamları doğrudan etkileyen bir hayranlık dalgası) tetikleyecekti.", ic_not_d:"LAB-3112 d’den taşındı: [Edo Şogunluğu]",
  kaynak:"Ritsumeikan Univ. Art Research Center ArtWiki, Fugaku sanjûrokkei (Hokusai), https://www.arc.ritsumei.ac.jp/artwiki/index.php/Fugaku_sanj%C3%BBrokkei (19.12.2026 okundu): Seri 1831-1833 arasında yayımlandı (ilan 1831 Yılbaşı) · Önceki: Encyclopaedia Britannica 11. baskı (1911) «Hokusai», https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Hokusai (19.12.2026 okundu). Kaynağın verdiği: EB1911 Hokusai: Fuji serisi 1823-1829 arasında yapıldı; madde 1831", ic_not: "Hakemli karar 19.12.2026 (HAVVA, #193): atlas tarihi kaldı. Dizi 1831'de yayımlanmaya başladı." },
{ kimlik:"m-015234","toprak":false,  taraflar:["edo-bakufu"], t:"1837-03-25", ic_not_takvim:"Tenpō 8/2/19 (ay-güneş) = Gregoryen 1837-03-25; eski değer yıl-temsili/yanlıştı (alt ajan doğrulaması: kaynak arama özeti, gün teyidi için kotobank Ōshio Heihachirō)", b:"Ōşio Heihaçirō, Osaka'da ayaklandı", tur:"isyan", onem:3, dunya:1, kapsam:"ic",
  etiket:["isyan","kriz","sosyal","konu-siyasi","konu-isyan","konu-sosyal"],
  yer_id:"Osaka",
  d:"Tenpō kıtlığı sırasında yoksullara yardımı reddeden yerel yönetime öfkelenen eski bir şogunluk memuru Ōşio, kendi kitaplığını satıp topladığı parayla kısa süreli bir ayaklanma başlattı; isyan bir günde bastırılsa da bir şogunluk memurunun bizzat rejime karşı silah kaldırması, merkezi otoritenin meşruiyet krizinin derinliğini gösterdi.", ic_not_d:"LAB-3112 d’den taşındı: [Edo Şogunluğu]",
  kaynak:"bulunamadı — TDV'de müstakil maddesi yok, dayanak: Marius B. Jansen, The Making of Modern Japan (2000); 19.12.2026: EB1911, Enciclopedia Italiana ve National Diet Library kronolojisinde arandı, bulunamadı" },

// === E) BAKUMATSU VE MEİJİ RESTORASYONU (1853-1923) ===========================
{ "ic_not": "IKIZ-ASYA-0101: birleştirilen m-027615 (devletler.js, t 1853-07-08, b «Komodor Perry'nin ABD filosu Japonya'yı dışa açılmaya zorladı»)", taraflar: ["edo-bakufu", "abd"], kimlik:"m-015548","toprak":false,  t:"1853-07-08", b:"Komodor Perry'nin \"Kara Gemileri\" Uraga'ya demirledi", tur:"antlasma", onem:5, dunya:4, kapsam:"dis",
  etiket:["diplomasi","askeri","donanma","konu-askeri","konu-diplomasi"],
  yer_id:"",
  d:"ABD Başkanı adına gelen Commodore Matthew Perry'nin dört buharlı savaş gemisi, iki buçuk asırlık sakoku'yu zorla sona erdirmek üzere Edo Körfezi'ne girdi; şogunluk, gemilerin ateş gücü karşısında müzakereyi kabul etmek zorunda kaldı ve ertesi yıl imzalanan Kanagawa Sözleşmesi Japonya'nın Batı'ya açılışının ilk adımı oldu.", ic_not_d:"Uraga, proje yerleşim kümesinde kayıtlı değil. · LAB-3112 d’den taşındı: [Edo Şogunluğu]",
  kaynak:"National Diet Library, Modern Japan in archives, Chronological Table, https://www.ndl.go.jp/modern/e/utility/chronology.html", yer_kon:[35.25,139.72] },
{ kimlik:"m-015690","toprak":false,  taraflar:["edo-bakufu"], t:"1860-03-24", b:"Şogunluk baş danışmanı Ii Naosuke suikaste kurban gitti", tur:"olum", onem:3, dunya:1, kapsam:"ic",
  etiket:["siyaset","darbe","suikast","konu-siyasi","konu-kisiler","konu-darbe"],
  yer_id:"Edo (Tokyo)",
  d:"Yabancı antlaşmalarını imzalayıp muhalifleri sindiren (Ansei Temizliği) Ii Naosuke, Edo Kalesi'nin Sakuradamon Kapısı önünde Mito hanından samuraylarca öldürüldü; bu suikast, şogunluk otoritesinin artık sokakta bile korunamadığını gösteren bir dönüm noktasıydı.", ic_not_d:"LAB-3112 d’den taşındı: [Edo Şogunluğu]",
  kaynak:"National Diet Library, Modern Japan in archives, Chronological Table, https://www.ndl.go.jp/modern/e/utility/chronology.html (19.12.2026 okundu). Kaynağın verdiği: 24 Mart 1860" },
{ kimlik:"m-015845","toprak":false,  taraflar:["edo-bakufu"], t:"1866-03-07", b:"Satsuma-Chōshū İttifakı gizlice kuruldu", tur:"ittifak", onem:4, dunya:2, kapsam:"ic",
  etiket:["ittifak","siyaset","konu-siyasi","konu-diplomasi"],
  yer_id:"Kyoto",
  d:"Uzun süre birbirine düşman olan iki güçlü güney hanının, Sakamoto Ryōma'nın arabuluculuğuyla şogunluğa karşı gizlice birleşmesi, Meiji Restorasyonu'nu getirecek askerî-siyasi ittifakın çekirdeğini oluşturdu.", ic_not_d:"LAB-3112 d’den taşındı: [Edo Şogunluğu]",
  kaynak:"National Diet Library, Modern Japan in archives, Chronological Table, https://www.ndl.go.jp/modern/e/utility/chronology.html (19.12.2026 okundu). Kaynağın verdiği: 7 Mart 1866 (Japon: Keio 2/1/21)" },
{ kimlik:"m-015906","toprak":false,  taraflar:["meiji-japonya"], t:"1868-04-06", b:"Beş Maddelik Yemin (Charter Oath) ilan edildi", tur:"reform", onem:4, dunya:2, kapsam:"ic",
  etiket:["reform","idari","felsefe","konu-idari","konu-din","konu-islahat"],
  yer_id:"Kyoto",
  d:"Genç imparator adına ilan edilen bu kısa bildirge, kararların 'geniş meclisler'de görüşülmesini, eski kötü geleneklerin terk edilmesini ve 'bilginin dünyanın her yanından aranmasını' vaat etti; somut bir anayasa olmasa da Meiji reform programının ilkesel çerçevesini çizen ve 1889 Anayasası'na giden yolu açan sembolik kurucu belge sayılır.", ic_not_d:"LAB-3112 d’den taşındı: [Meiji dönemi]",
  kaynak:"Kotobank «五箇条の御誓文» — デジタル大辞泉 (https://kotobank.jp/word/%E4%BA%94%E7%AE%87%E6%9D%A1%E3%81%AE%E5%BE%A1%E8%AA%93%E6%96%87): 慶応4年3月14日; Batı günü NAOJ 日本の暦日データベース (https://eco.mtk.nao.ac.jp/cgi-bin/koyomi/caldb.cgi): 6 Nisan 1868 (30.12.2026 okundu)" },
{ kimlik:"m-016015","toprak":false,  odak_yer:["Edo (Tokyo)","Kyoto","Osaka"], taraflar:["meiji-japonya"], t:"1872-09-05", ic_not_takvim:"Gakusei fermanı Meiji 5/8/2 (ay-güneş) = Gregoryen 1872-09-05; eski 08-03 ham ay-güneş sayısıydı", b:"Gakusei (Eğitim Sistemi) fermanıyla zorunlu ilköğretim getirildi", tur:"reform", onem:4, dunya:2, kapsam:"ic",
  etiket:["reform","egitim","bilim","konu-bilim","konu-egitim","konu-islahat"],
  yer_id:"", odak_kimlik:["meiji-japonya"],
  d:"Fransız ve ABD modellerinden esinlenen bu ferman, cinsiyet ve sınıf ayrımı gözetmeksizin bütün çocuklar için ilköğretimi zorunlu kıldı; okuryazarlık oranını bir nesilde dramatik biçimde yükseltip Meiji sanayileşmesinin insan sermayesi temelini attı, ama köylü ailelerin okul harcı yükü zaman zaman yerel isyanlara da yol açtı.", ic_not_d:"LAB-3112 d’den taşındı: [Meiji dönemi]",
  kaynak:"MEXT, Gakusei hyakunenshi: Gakusei no seitei, https://www.mext.go.jp/b_menu/hakusho/html/others/detail/mext_03459.html (19.12.2026 okundu): Mombusho bildirisi 3 Ağustos Meiji 5 = Gregoryen 5 Eylül 1872; Dajokan 2 Ağustos = 4 Eylül · Önceki: MEXT (Japonya Eğitim Bakanlığı), Proclamation of the Education System Order, https://www.mext.go.jp/b_menu/hakusho/html/others/detail/1317244.htm (19.12.2026 okundu). Kaynağın verdiği: MEXT: Grand Council 4 Eylül 1872'de ilan etti; 5 Eylül'de illere gönderildi (madde 5 Eylül)", ic_not: "Hakemli karar 19.12.2026 (HAVVA, #193): atlas tarihi kaldı. 4 Eylül hükûmet ilanı, 5 Eylül 1872 bakanlığın dağıtım bildirisidir." },
{ kimlik:"m-016017","toprak":false,  taraflar:["meiji-japonya"], t:"1872-11-04", ic_not_takvim:"Tomioka ipek fabrikası açılışı Meiji 5/10/4 (ay-güneş) = Gregoryen 1872-11-04; eski 10-04 ham ay-güneş sayısıydı", b:"Tomioka İpek Fabrikası açıldı", tur:"ekonomi", onem:3, dunya:2, kapsam:"ic",
  etiket:["ekonomi","teknoloji","sanayi","konu-bilim","konu-ekonomi","konu-sanayi"],
  yer_id:"",
  d:"Fransız mühendislerin danışmanlığıyla kurulan bu devlet fabrikası, Japonya'nın ilk büyük ölçekli modern sanayi tesisiydi ve ipek ihracatını (dönemin başlıca döviz kaynağı) mekanize üretimle katladı; genç kadın işçilerin eğitildiği model tesis, Meiji sanayileşme stratejisinin (devlet öncülüğünde örnek fabrika kurup sonra özel sektöre devretme) somut simgesi oldu.", ic_not_d:"Tomioka, proje yerleşim kümesinde kayıtlı değil. · LAB-3112 d’den taşındı: [Meiji dönemi]",
  kaynak:"Kotobank «富岡製糸場» — 日本大百科全書 (https://kotobank.jp/word/%E5%AF%8C%E5%B2%A1%E8%A3%BD%E7%B3%B8%E5%A0%B4): 明治5年10月4日 açılış; Batı günü NAOJ 日本の暦日データベース (https://eco.mtk.nao.ac.jp/cgi-bin/koyomi/caldb.cgi): 4 Kasım 1872 (30.12.2026 okundu)", yer_kon:[36.25,138.89] },
{ kimlik:"m-016326","toprak":false,  taraflar:["meiji-japonya"], t:"1885-03-16", b:"Fukuzawa Yukichi, \"Datsu-A Ron\" (Asya'dan Çıkış) makalesini yayımladı", tur:"kultur", onem:4, dunya:2, kapsam:"ic",
  etiket:["felsefe","kultur","siyaset","konu-siyasi","konu-din","konu-kultur"],
  yer_id:"Edo (Tokyo)",
  d:"Keiō Üniversitesi'nin kurucusu ve dönemin en etkili aydını Fukuzawa'nın imzasız yayımladığı bu makale, Japonya'nın 'geri kalmış' komşularından (Çin, Kore) uzaklaşıp Batı medeniyetiyle saf tutması gerektiğini savundu; fikir hem Meiji modernleşmeciliğinin hem de sonraki on yıllarda Japonya'nın Asya kıtasındaki emperyal tavrının entelektüel gerekçelerinden biri olarak etkili oldu.", ic_not_d:"LAB-3112 d’den taşındı: [Meiji dönemi]",
  kaynak:"bulunamadı — TDV'de müstakil maddesi yok, dayanak: Marius B. Jansen, The Making of Modern Japan (2000); 19.12.2026: EB1911, Enciclopedia Italiana ve National Diet Library kronolojisinde arandı, bulunamadı" },
{ kimlik:"m-016393","toprak":false,  taraflar:["meiji-japonya"], t:"1889-02-05", b:"Tokyo Sanat Okulu (bugünkü Tokyo Sanat Üniversitesi) kuruldu", tur:"kultur", onem:2, dunya:1, kapsam:"ic",
  etiket:["kultur","kultur","egitim","konu-kultur","konu-egitim"],
  yer_id:"Edo (Tokyo)",
  d:"Okakura Tenşin ve Amerikalı sanat tarihçisi Ernest Fenollosa'nın öncülüğünde kurulan bu okul, hızla Batılılaşan Meiji toplumunda değersizleşme tehlikesiyle karşı karşıya kalan geleneksel Japon resim ve zanaat tekniklerini (nihonga) kurumsal olarak koruyup yeni nesillere aktardı.", ic_not_d:"LAB-3112 d’den taşındı: [Meiji dönemi]",
  kaynak:"bulunamadı — TDV'de müstakil maddesi yok, dayanak: Marius B. Jansen, The Making of Modern Japan (2000); 19.12.2026: EB1911, Enciclopedia Italiana ve National Diet Library kronolojisinde arandı, bulunamadı" },
{ kimlik:"m-016445","toprak":false,  taraflar:["meiji-japonya"], t:"1892-01-01", ic_not_ham_b:"Kitasato Şibasaburō, Tokyo'da kendi Bulaşıcı Hastalıklar Enstitüsü'nü kurdu [yalnız yıl teyitli; gün teyitsiz]", b:"Kitasato Şibasaburō, Tokyo'da kendi Bulaşıcı Hastalıklar Enstitüsü'nü kurdu", ic_not_b:"LAB-3112 b’den taşındı: (yalnız yılı doğrulanabildi; günü doğrulanamadı)", tur:"bilim", onem:4, dunya:3, kapsam:"ic",
  etiket:["bilim","tip","bakteriyoloji","konu-bilim","afet","afet-salgin"],
  yer_id:"Edo (Tokyo)",
  d:"Almanya'da Robert Koch'un yanında tetanoz toksin-antitoksin bağışıklığını keşfeden Kitasato, yurda dönüşünde kurduğu enstitüyle Japonya'yı dünya bakteriyolojisinin öncü merkezlerinden birine dönüştürdü; iki yıl sonra (1894) Hong Kong'da veba basilini bağımsız olarak tespit edecek, Japon tıp biliminin Meiji döneminde Batı'yla eşdeğer düzeye ulaştığının en somut kanıtını verecekti.", ic_not_d:"LAB-3112 d’den taşındı: [Meiji dönemi]",
  kaynak:"Keio Üniversitesi Tıp Fakültesi tarihçesi, 1892 (med.keio.ac.jp/en/about/history/1835.html); kaynaklar 1892/1893 arasında ayrışır; gün bulunamadı (eski değer 1890-12-01 — Kitasato 1892'de Almanya'dan döndü, düzeltildi: KORE-JAPONYA denetimi 27 Ekim 2026) · 30.12.2026: Kotobank «伝染病研究所» 1892 (明治25) verir; gün bulunamadı." },
{ kimlik:"m-015992", taraflar:["meiji-japonya"], t:"1871-08-29", b:"Han sistemi kaldırılıp vilayetler (ken) kuruldu", tur:"reform", onem:5, dunya:2, kapsam:"ic",
  etiket:["idari","reform","konu-idari","konu-islahat"],
  yer_id:"Edo (Tokyo)",
  d:"Haihan-chiken fermanıyla feodal hanlar (han) tazminat karşılığında merkezi hükümete devredilip yerlerine doğrudan atanan valilerin yönettiği vilayetler kuruldu; bu, Sengoku'dan beri süregelen bölgesel özerkliğe son veren ve modern merkezi devletin idari temelini atan en köklü Meiji reformlarından biriydi.", ic_not_d:"LAB-3112 d’den taşındı: [Meiji dönemi]",
  kaynak:"Kotobank «廃藩置県» — 改訂新版 世界大百科事典 (https://kotobank.jp/word/%E5%BB%83%E8%97%A9%E7%BD%AE%E7%9C%8C): 明治4年7月14日; Batı günü NAOJ 日本の暦日データベース (https://eco.mtk.nao.ac.jp/cgi-bin/koyomi/caldb.cgi): 29 Ağustos 1871 (30.12.2026 okundu)" },
{ kimlik:"m-015997","toprak":false,  taraflar:["meiji-japonya"], t:"1871-12-23", b:"Iwakura Heyeti, Batı'yı incelemek üzere yola çıktı", tur:"diplomasi", onem:4, dunya:2, kapsam:"dis",
  etiket:["diplomasi","bilim","reform","konu-diplomasi","konu-bilim","konu-islahat"],
  yer_id:"",
  d:"Devlet adamı Iwakura Tomomi başkanlığında ABD ve on iki Avrupa ülkesini gezen bu yaklaşık yüz kişilik heyet (aralarında geleceğin başbakanı İtō Hirobumi de vardı), eşitsiz antlaşmaları gözden geçirtme girişiminde başarısız oldu ama Batı'nın sanayi, eğitim ve askerî kurumlarını doğrudan gözlemleyip Meiji reform programının plan taslağını bu iki yıllık seyahatten çıkardı.", ic_not_d:"Yokohama, proje yerleşim kümesinde kayıtlı değil. · LAB-3112 d’den taşındı: [Meiji dönemi]",
  kaynak:"National Diet Library, Modern Japan in archives, Chronological Table, https://www.ndl.go.jp/modern/e/utility/chronology.html (19.12.2026 okundu). Kaynağın verdiği: 23 Aralık 1871 (Japon: Meiji 4/11/12)", yer_kon:[35.44,139.64] },
{ kimlik:"m-016016","toprak":false,  taraflar:["meiji-japonya"], t:"1872-10-14", b:"Japonya'nın ilk demiryolu (Tokyo-Yokohama) açıldı", tur:"bilim", onem:3, dunya:2, kapsam:"ic",
  etiket:["bilim","teknoloji","altyapi","imar","islahat","konu-bilim","konu-imar","konu-islahat","konu-ulastirma"],
  yer_id:"Edo (Tokyo)",
  d:"İngiliz mühendislerin danışmanlığıyla inşa edilen 29 kilometrelik bu ilk hat, Meiji hükümetinin 'zengin ülke, güçlü ordu' (fukoku kyōhei) sloganıyla yürüttüğü hızlandırılmış sanayileşme ve altyapı seferberliğinin somut ilk sembollerinden biriydi.", ic_not_d:"LAB-3112 d’den taşındı: [Meiji dönemi]",
  kaynak:"Ulusal Diyet Kütüphanesi (NDL), Kaleido 32: Kaigyo zenya, https://www.ndl.go.jp/kaleido/entry/32/1.html (19.12.2026 okundu): 14 Ekim 1872 (Meiji 5.9.12 eski takvim) · Önceki: Encyclopaedia Britannica 11. baskı (1911) «Japan» §V Economic Conditions, https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Japan/05_Economic_Conditions (19.12.2026 okundu). Kaynağın verdiği: EB1911: Eylül 1872; madde 14 Ekim 1872. Fark takvimden olabilir (Japon takviminin 9. ayı Batı'da ekim ayına düşer), kaynak takvimi belirtmiyor", ic_not: "Hakemli karar 19.12.2026 (HAVVA, #193): atlas tarihi kaldı. 14 Ekim 1872; «Eylül» eski Japon takviminin 9. ayıdır." },
{ kimlik:"m-016023","toprak":false,  taraflar:["meiji-japonya"], t:"1873-01-10", b:"Askerlik yasası ile evrensel zorunlu askerlik getirildi", tur:"reform", onem:4, dunya:2, kapsam:"ic",
  etiket:["reform","askeri","idari","konu-askeri","konu-idari","konu-islahat"],
  yer_id:"Edo (Tokyo)", kapsam_genis:true,
  d:"Samuray sınıfının silah tekelini fiilen sona erdiren bu yasa, sınıf ayrımı gözetmeksizin bütün erkekleri askerlik hizmetine tâbi tutarak modern, standart Batı tarzı bir orduyu mümkün kıldı; aynı yıl Gregoryen takvimine de geçildi. Samurayların ayrıcalıklı statüsünün bu köklü aşınması üç yıl sonra kılıç taşıma yasağıyla (1876) ve dört yıl sonra Satsuma İsyanı'yla (1877) patlak verecek gerilimi biriktirdi.", ic_not_d:"LAB-3112 d’den taşındı: [Meiji dönemi]",
  kaynak:"Kotobank «徴兵令» — 山川 日本史小辞典 改訂新版 (https://kotobank.jp/word/%E5%BE%B4%E5%85%B5%E4%BB%A4): «1873年(明治6)1月10日公布» (30.12.2026 okundu)" },
{ kimlik:"m-016111","toprak":false,  taraflar:["meiji-japonya"], t:"1877-02-15", b:"Satsuma İsyanı: Saigō Takamori son samuray direnişini başlattı", tur:"isyan", onem:5, dunya:2, kapsam:"ic",
  etiket:["isyan","askeri","son","konu-askeri","konu-siyasi","konu-isyan"],
  yer_id:"Kagoşima",
  d:"Restorasyon'un mimarlarından ama yeni düzenin samuray ayrıcalıklarını tasfiye eden reformlarına (kılıç yasağı, zorunlu askerlik) öfkelenen Saigō Takamori, doğduğu Kagoşima'da ayaklandı; yedi ay süren isyan, sayıca üstün ama geleneksel silahlarla donanmış samuray ordusunun modern seferber edilmiş halk ordusuna yenilmesiyle bastırıldı ve Saigō seppuku yaptı — bu, samuray sınıfının bağımsız bir askerî güç olarak son direnişiydi.", ic_not_d:"LAB-3112 d’den taşındı: [Meiji dönemi]",
  kaynak:"National Diet Library, Modern Japan in archives, Chronological Table, https://www.ndl.go.jp/modern/e/utility/chronology.html · Encyclopaedia Britannica 11. baskı (1911) «Japan» §IX Domestic History, https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Japan/09_Domestic_History (19.12.2026 okundu). Kaynağın verdiği: 15 Şubat 1877 (NDL); EB1911 isyanın başlangıcını 29 Ocak 1877 verir (arsenal baskını; farklı ölçüt)" },
{ kimlik:"m-016115","toprak":false,  taraflar:["meiji-japonya"], t:"1877-04-12", b:"Tokyo İmparatorluk Üniversitesi kuruldu", tur:"bilim", onem:3, dunya:2, kapsam:"ic",
  etiket:["bilim","egitim","reform","konu-bilim","konu-egitim","konu-islahat"],
  yer_id:"Edo (Tokyo)",
  d:"Batı tarzı yüksek öğretimi Japon topraklarında kurumsallaştıran bu ilk imparatorluk üniversitesi, hukuk, tıp, mühendislik ve fen fakülteleriyle Meiji sanayileşme ve bürokratikleşme programının bilimsel-teknik kadro ihtiyacını karşıladı; bakteriyolog Kitasato Şibasaburō gibi dünya çapında tanınacak bilim insanları bu kurumsal alt yapıdan yetişecekti.", ic_not_d:"LAB-3112 d’den taşındı: [Meiji dönemi]",
  kaynak:"bulunamadı — TDV'de müstakil maddesi yok, dayanak: Marius B. Jansen, The Making of Modern Japan (2000); 19.12.2026: EB1911, Enciclopedia Italiana ve National Diet Library kronolojisinde arandı, bulunamadı" },
{ kimlik:"m-016394", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] japonya (TDV — devletler.js meiji-japonya kaydıyla birebir)","toprak":false,  taraflar:["meiji-japonya"], t:"1889-02-11", b:"Meiji Anayasası kabul edildi", tur:"reform", onem:5, dunya:3, kapsam:"ic",
  etiket:["reform","idari","hukuk","konu-idari","konu-islahat","konu-hukuk"],
  yer_id:"Edo (Tokyo)",
  d:"[Meiji dönemi] İtō Hirobumi'nin başlıca Prusya anayasasından esinlenerek hazırladığı bu belge, Asya'nın ilk yazılı anayasası olarak imparatoru dokunulmaz-kutsal ilan ederken sınırlı yetkili bir seçilmiş meclis (Diet/Kokkai) de kurdu; anayasa monarşi ile modern anayasal kurumları birleştiren, döneminin Batılı olmayan dünyasında benzersiz bir sentezdi.",
  kaynak:"japonya (TDV)" },
{ kimlik:"m-016419","toprak":false,  taraflar:["meiji-japonya"], t:"1890-09-16", b:"Ertuğrul Fırkateyni Kuşimoto açıklarında battı", tur:"kayip", onem:4, dunya:2, kapsam:"dis",
  etiket:["deniz","osmanli","facia","konu-askeri"],
  yer_id:"",
  d:"II. Abdülhamid'in Japonya'ya gönderdiği ve dostluk ziyaretini tamamlayıp dönüş yolunda bir tayfuna yakalanan Osmanlı fırkateyni Ertuğrul, Kuşimoto (Oşima adası) açıklarında kayalıklara çarpıp battı; 587'den fazla Osmanlı denizcisi öldü, yerel Japon balıkçı köylülerinin canla başla yürüttüğü kurtarma çabası ve sağ kalanların İstanbul'a Japon savaş gemileriyle uğurlanması, Türk-Japon ilişkilerinin kurucu ve her iki ülkede de yıl dönümleriyle anılan olayı hâline geldi.", ic_not_d:"Kuşimoto/Oşima, proje yerleşim kümesinde kayıtlı değil. · LAB-3112 d’den taşındı: [Meiji dönemi — Osmanlı ilişkisi]",
  kaynak:"DergiPark, II. Abdülhamit Devrinde Osmanlı-Japonya İlişkileri Bağlamında Ertuğrul Fırkateyni (hakemli makale), https://dergipark.org.tr/en/download/article-file/4098525 · DergiPark hakemli makale (Ertuğrul Fırkateyni, Komatsu 2004 atfıyla), https://dergipark.org.tr/tr/download/article-file/629879 (19.12.2026 okundu). Kaynağın verdiği: 16 Eylül 1890", yer_kon:[33.47,135.86] },
{ kimlik:"m-016446","toprak":false,  taraflar:["meiji-japonya"], t:"1892-01-01", b:"Yamada Torajirō, Ertuğrul yardım bağışlarını İstanbul'a götürdü", tur:"diplomasi", onem:2, dunya:1, kapsam:"dis",
  etiket:["diplomasi","osmanli","konu-diplomasi"],
  
  d:"Ertuğrul faciasının haberi Japonya'da geniş bir halk bağışı kampanyası başlattı; genç tüccar Yamada Torajirō bu yardımları bizzat İstanbul'a taşıdı ve sonraki yıllarda payitahtta yerleşip iki ülke arasında gayri resmî bir irtibat noktası olarak hizmet etti — Osmanlı sarayında tanınan ilk Japon sivil kişilerden biri oldu.", ic_not_d:"LAB-3112 d’den taşındı: [Meiji dönemi — Osmanlı ilişkisi]",
  kaynak:"bulunamadı — TDV'de müstakil maddesi yok, dayanak: standart akademik kaynak (Selçuk Esenbel'in Türk-Japon ilişkileri çalışmaları); 19.12.2026: EB1911, Enciclopedia Italiana ve National Diet Library kronolojisinde arandı, bulunamadı", yer_id:"İstanbul" },
{ kimlik:"m-016479", toprak:false, taraflar:["meiji-japonya", "qing-hanedani"], t:"1894-07-25", b:"Birinci Çin-Japon Savaşı başladı", tur:"savas", onem:5, dunya:4, kapsam:"dis", etiket:["askeri", "toprak-kazanc", "konu-askeri"], yer_id:"", d:"Kore üzerindeki nüfuz mücadelesi, Japon donanmasının Çin nakliyesini vurmasıyla açık savaşa dönüştü. Modernleşmiş Meiji ordusu ve donanması, sayıca üstün ama teçhizat ve eğitim bakımından geri kalmış Qing kara ve deniz kuvvetlerini art arda ağır yenilgilere uğrattı. Savaş, Japonya'nın Doğu Asya'daki ilk büyük dış zaferiydi.", ic_not_d:"(bkz. `data/kronoloji_cin.js`) · LAB-3112 d’den taşındı: [Meiji dönemi]", kaynak:"japonya (TDV) · The Cambridge History of China, cilt 11 (Cambridge UP) — TDV bu taneciği kapsamıyor", ic_not_kaynak:"dunya puanı kronoloji_cin.js'ten alındı", yer_kon:[37.05, 126.42], ic_not_ikiz:"İKİZ2-0101: aynı olayı anlatan maddeler birleştirildi. önceki metin: «Kore üzerindeki nüfuz mücadelesi açık savaşa dönüştü; modernleşmiş Meiji ordusu ve donanması, sayıca üstün ama teçhizat ve eğitim bakımından geri kalmış Qing kuvvetlerine art arda ağır yenilgiler verdi— Japonya'nın Doğu Asya'da ilk büyük dış zaferiydi.» ‖ «Birinci Çin-Japon Savaşı başladı» (m-016478, kronoloji_cin.js, 1894-07-25) metni: «Kore üzerindeki nüfuz mücadelesi, Japon donanmasının Çin nakliyesini vurmasıyla açık savaşa dönüştü. Modernleşmiş Japon ordusu karşısında Qing kara ve deniz kuvvetleri art arda ağır yenilgiler aldı.»" },
{ kimlik:"m-016636","toprak":false,  taraflar:["meiji-japonya"], t:"1902-01-30", b:"İngiliz-Japon İttifakı imzalandı", tur:"ittifak", onem:4, dunya:3, kapsam:"dis",
  etiket:["diplomasi","ittifak","konu-diplomasi"],
  
  d:"Büyük Britanya'nın 'görkemli yalnızlık' politikasından ilk kez vazgeçip Avrupalı olmayan bir devletle eşit şartlarda imzaladığı bu ittifak, Japonya'yı uluslararası sistemde tanınmış bir büyük güç konumuna taşıdı ve iki yıl sonra Rus-Japon Savaşı'nda Rusya'nın müttefik bulmasını (Fransa'nın Britanya'yla çatışma korkusuyla geri çekilmesi) zorlaştırdı.", ic_not_d:"LAB-3112 d’den taşındı: [Meiji dönemi]",
  kaynak:"National Diet Library, Modern Japan in archives, Chronological Table, https://www.ndl.go.jp/modern/e/utility/chronology.html · Encyclopaedia Britannica 11. baskı (1911) «Japan» §VIII Foreign Intercourse, https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Japan/08_Foreign_Intercourse (19.12.2026 okundu). Kaynağın verdiği: 30 Ocak 1902", yer_id:"Londra" },
{ kimlik:"m-016660", toprak:false, taraflar:["meiji-japonya", "rusya"], t:"1904-02-08", b:"Rus-Japon Savaşı başladı", tur:"savas", onem:5, dunya:4, kapsam:"dis", etiket:["askeri", "donanma", "konu-askeri", "savas"], d:"Mançurya ve Kore üzerindeki nüfuz çekişmesi, Japon donanmasının Port Arthur'daki Rus filosuna savaş ilanı olmadan baskın saldırısıyla açık savaşa dönüştü; kara savaşındaki Mukden zaferi ve deniz savaşındaki Tsushima zaferiyle Japonya, tarihte bir Asya devletinin bir Avrupa büyük gücünü yendiği ilk modern savaşı kazandı. Yenilgi Rusya'da mutlakiyetçi rejimin çürümüşlüğünün kanıtı sayıldı ve 1905 Devrimi'ni doğrudan tetikleyen bir millî travma oldu.", ic_not_d:"(bkz. `data/kronoloji_rusya.js`) · LAB-3112 d’den taşındı: [Meiji dönemi] … (bkz. altta)", kaynak:"japonya (TDV) — dunya puanı Rusya kronolojisinden alındı · Riasanovsky & Steinberg, A History of Russia", yer_id:"Lüşun (Port Arthur)", ic_not_ikiz:"İKİZ5-0101: aynı olayı anlatan maddeler birleştirildi. «Rus-Japon Savaşı başladı (1905'e dek)» (m-016659, kronoloji_rusya.js, 1904-02-08) metni: «Japonya'nın Port Arthur'daki Rus filosuna baskın saldırısıyla başlayan savaş, Rusya'nın Mukden'de kara savaşını ve Tsushima'da (1905) donanmasını kaybetmesiyle sonuçlandı. Rus tarihyazımında bu, Avrupalı olmayan bir gücün elinden alınan tarihte eşi görülmemiş bir askerî yenilgi ve mutlakiyetçi rejimin çürümüşlüğünün kanıtı olarak 1905 Devrimi'ni doğrudan tetikleyen bir millî travma sayılır.»" },
{ kimlik:"m-016680", toprak:false, taraflar:["meiji-japonya", "rusya"], t:"1905-05-27", b:"Tsushima Deniz Muharebesi: Rus Baltık Filosu yok edildi", tur:"savas", onem:5, dunya:5, ic_not_dunya:"KRON-BOLGE-1110 (Emre, 10 Kasım 2026, öneri listesi onayı): 3→5 — Tsuşima: bir Asya devletinin bir Avrupa büyük gücünü ilk kez yenmesi; Osmanlı aydınlarında da yankılandı", kapsam:"dis", etiket:["askeri", "donanma", "konu-askeri", "kayip"], yer_id:"Tsuşima (İzuhara)", d:"Yarım dünyayı dolaşarak Uzak Doğu'ya ulaşan Rus Baltık Filosu, Amiral Tōgō Heihaçirō'nun kuvvetlerince Tsushima Boğazı'nda neredeyse tamamen imha edildi; bu zafer savaşı fiilen bitirdi ve Tōgō, dönemin Osmanlı aydınları arasında bile hayranlıkla anılan bir 'modern Doğu' kahramanına dönüştü. Bu, modern tarihte bir Avrupa donanmasının Asyalı bir güce karşı aldığı en ağır yenilgi oldu.", ic_not_d:"(bkz. `data/kronoloji_rusya.js`) · LAB-3112 d’den taşındı: [Meiji dönemi]", kaynak:"japonya (TDV) · Riasanovsky & Steinberg, A History of Russia", ic_not_kaynak:"dunya puanı kronoloji_rusya.js'ten alındı", yer_kon:[34.3, 129.3], ic_not_ikiz:"İKİZ5-0101: aynı olayı anlatan maddeler birleştirildi. «Tsushima Deniz Muharebesi — Rus donanması yok edildi» (m-016679, kronoloji_rusya.js, 1905-05-27) metni: «Yarım dünyayı dolaşarak Uzak Doğu'ya ulaşan Rus Baltık Filosu, Japon Amiral Togo'nun kuvvetlerince Tsushima Boğazı'nda neredeyse tamamen imha edildi. Bu, modern tarihte bir Avrupa donanmasının Asyalı bir güce karşı aldığı en ağır yenilgi olarak Rus-Japon Savaşı'nı fiilen bitiren darbe oldu.» notu: KRON-BOLGE-1110 (Emre, 10 Kasım 2026, öneri listesi onayı): 3→5 — Tsuşima: bir Asya devletinin bir Avrupa büyük gücünü ilk kez yenmesi; Osmanlı aydınlarında da yankılandı" },
{ kimlik:"m-016793","toprak":false,  taraflar:["meiji-japonya"], t:"1911-02-21", b:"ABD ile yeni antlaşmayla gümrük özerkliği geri kazanıldı", tur:"diplomasi", onem:3, dunya:2, kapsam:"dis",
  etiket:["diplomasi","ekonomi","konu-diplomasi","konu-ekonomi"],
  yer_id:"",
  d:"1858'den beri süren eşitsiz antlaşmalar zincirinin son büyük kısıtlaması olan gümrük özerkliğinin ABD ile yeni bir antlaşmayla iade edilmesi, Japonya'nın tam egemen bir uluslararası aktör olarak Batı devletler sistemine kabulünü tamamladı — Perry'nin gelişinden tam 58 yıl sonra.", ic_not_d:"LAB-3112 d’den taşındı: [Meiji dönemi]",
  kaynak:"National Diet Library, Modern Japan in archives, Chronological Table, https://www.ndl.go.jp/modern/e/utility/chronology.html (19.12.2026 okundu). Kaynağın verdiği: 21 Şubat 1911", yer_kon:[38.9,-77.04] },
{ kimlik:"m-016837","toprak":false,  taraflar:["meiji-japonya"], t:"1912-07-30", b:"Meiji İmparatoru öldü, Taishō dönemi başladı", tur:"hukumdar", onem:3, dunya:1, kapsam:"ic",
  etiket:["hukumdar","konu-kisiler","konu-hanedan"],
  yer_id:"Edo (Tokyo)",
  d:"45 yıllık saltanatı Japonya'yı feodal bir ada ülkesinden sanayileşmiş bir dünya gücüne dönüştüren Meiji İmparatoru'nun ölümü, aynı gün oğlu Yoşihito'nun tahta çıkışıyla Taishō dönemine geçişi simgeledi; General Nogi Maresuke'nin imparatora sadakatle intihar etmesi (junshi) eski bushidō geleneğinin son büyük yankısı olarak kamuoyunda büyük yankı uyandırdı.", ic_not_d:"LAB-3112 d’den taşındı: [Meiji → Taishō]",
  kaynak:"Office of the Historian, FRUS 1912, doc. 788, https://history.state.gov/historicaldocuments/frus1912/d788 · Encyclopaedia Britannica 1922 «Japan», https://en.wikisource.org/wiki/1922_Encyclop%C3%A6dia_Britannica/Japan (19.12.2026 okundu). Kaynağın verdiği: 30 Temmuz 1912 (saat 00:43)" },
{ kimlik:"m-016981","toprak":false,  taraflar:["meiji-japonya"], t:"1914-08-23", b:"Japonya, İtilaf Devletleri yanında I. Dünya Savaşı'na girdi", tur:"savas", onem:3, dunya:3, kapsam:"dis",
  etiket:["askeri","diplomasi","konu-askeri","konu-diplomasi"],
  
  d:"İngiliz-Japon İttifakı gerekçesiyle Almanya'ya savaş ilan eden Japonya, Çin'deki Alman imtiyaz bölgesi Qingdao'yu ve Pasifik'teki Alman adalarını (Mariana, Karolin, Marşal) ele geçirdi; savaş, Japonya'ya asgari insan kaybıyla önemli toprak ve nüfuz kazandırdı ve 1919 Paris Barış Konferansı'nda beş büyük güçten biri olarak masaya oturmasını sağladı.", ic_not_d:"LAB-3112 d’den taşındı: [Taishō dönemi]",
  kaynak:"National Diet Library, Modern Japan in archives, Chronological Table, https://www.ndl.go.jp/modern/e/utility/chronology.html (19.12.2026 okundu). Kaynağın verdiği: 23 Ağustos 1914", yer_id:"Edo (Tokyo)" },
{ kimlik:"m-017330","toprak":false,  taraflar:["meiji-japonya"], t:"1918-08-03", b:"Pirinç Ayaklanmaları ülke çapına yayıldı", tur:"isyan", onem:3, dunya:1, kapsam:"ic",
  etiket:["isyan","sosyal","ekonomi","konu-isyan","konu-ekonomi","konu-sosyal"],
  yer_id:"", odak_yer:["Edo (Tokyo)", "Osaka", "Kumamoto", "Sendai"],
  d:"Savaş dönemi enflasyonu ve Sibirya Müdahalesi spekülasyonuyla fırlayan pirinç fiyatlarına karşı balıkçı kadınların başlattığı protesto, haftalar içinde yüzlerce şehre yayılan kitlesel ayaklanmaya dönüştü; hükümetin istifasına yol açan bu olay, Taishō döneminin artan siyasi katılım ('Taishō Demokrasisi') talebinin en somut patlaması oldu.", ic_not_d:"LAB-3112 d’den taşındı: [Taishō dönemi]",
  kaynak:"National Diet Library, Modern Japan in archives, Chronological Table, https://www.ndl.go.jp/modern/e/utility/chronology.html (19.12.2026 okundu). Kaynağın verdiği: 3 Ağustos 1918 (Toyama'da başladı, sonra yayıldı)" },
{ kimlik:"m-017445","toprak":false,  taraflar:["meiji-japonya"], t:"1919-04-11", ic_not_kuyruk:"Cambridge, East Asia and the Modern International Order böl.6 'Race and ...': 'League Commission met yet again on April 11' — oylama/ret günü; 13 Şubat ilk sunuş kaynakta yok (yalnız 4-5 Şubat Makino-House görüşmeleri). (KASA SALI kuyruğu L2-138; KASA PAZAR 4 Kasım 2026)", ic_not_takvim:"Irksal eşitlik önergesi 13 Şubat 1919 Milletler Cemiyeti Komisyonu'na sunuldu (1919-01-18 konferansın açılış günüydü); ret 1919-04-11", b:"Japonya, Paris Barış Konferansı'nda ırksal eşitlik önergesini sundu — reddedildi", tur:"diplomasi", onem:3, dunya:3, kapsam:"dis",
  etiket:["diplomasi","milletler-cemiyeti","konu-diplomasi"],
  
  d:"Milletler Cemiyeti sözleşmesine ırk ayrımı yapmama ilkesinin eklenmesini öneren Japon delegasyonu, oy çokluğuna rağmen Başkan Wilson'ın oturum başkanı sıfatıyla önergeyi 'oybirliği gerekir' diyerek reddetmesiyle geri çevrildi; bu ret, büyük güçler arasında bile Japonya'ya karşı ırkçı çifte standardı gözler önüne sererek Japon kamuoyunda derin bir hayal kırıklığına ve giderek Batı karşıtı milliyetçiliğin güçlenmesine katkıda bulundu.", ic_not_d:"LAB-3112 d’den taşındı: [Taishō dönemi]",
  kaynak:"H. Nakanishi, Japan Review (JIIA) 3/3-4, 2020 (https://www.jiia.or.jp/eng/upload/eng/JapanReview_Vol3No3-4.pdf): Milletler Cemiyeti Komisyonu 11 Nisan 1919 oturumunda öneri 11 lehte oy almasına rağmen Wilson oybirliği şartıyla reddetti (30.12.2026 okundu)", yer_id:"Paris" },
{ kimlik:"m-017749","toprak":false,  taraflar:["meiji-japonya"], t:"1923-09-01", b:"Büyük Kantō Depremi Tokyo ve Yokohama'yı yerle bir etti", tur:"sosyal", onem:5, dunya:2, kapsam:"ic",
  etiket:["sosyal","dogal-afet","demografi","konu-sosyal","konu-demografi","afet","afet-deprem","afet-yangin"],
  yer_id:"Edo (Tokyo)",
  d:"7,9 büyüklüğündeki deprem ve ardından çıkan yangın fırtınaları, başkent bölgesinde 100.000'i aşkın kişinin ölümüne ve neredeyse bütün Tokyo-Yokohama kentsel dokusunun yıkımına yol açtı; felaket sonrası panik ortamında Korelilere ve sosyalistlere yönelik linç dalgaları da yaşandı; bu deprem modern Japonya tarihinin en yıkıcı doğal afetiydi.", ic_not_d:"LAB-3112 d’den taşındı: önceki metin: «[Taishō dönemi] 7,9 büyüklüğündeki deprem ve ardından çıkan yangın fırtınaları, başkent bölgesinde 100.000'i aşkın kişinin ölümüne ve neredeyse bütün Tokyo-Yokohama kentsel dokusunun yıkımına yol açtı; felaket sonrası panik ortamında Korelilere ve sosyalistlere yönelik linç dalgaları da yaşandı — proje kapsamının (1923-10-29) son ayına denk gelen bu deprem,»",
  kaynak:"National Diet Library, Modern Japan in archives, Chronological Table, https://www.ndl.go.jp/modern/e/utility/chronology.html (19.12.2026 okundu). Kaynağın verdiği: 1 Eylül 1923" },

];
