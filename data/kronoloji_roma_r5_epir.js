// data/kronoloji_roma_r5_epir.js -> window.KRONOLOJI_ROMA_R5_EPIR
// Epir Despotluğu, Selânik İmparatorluğu ve Latin Selânik Krallığı, 1204-1430. Parti R5 (8 Aralık 2026).
// Depoda zaten bulunan olaylar (1204 kuruluşlar, 1207 Bonifacio'nun ölümü, 1209 Ravennika, 1210, 1214 Korfu,
// 1215, 1225 Selânik, 1230 Klokotnitsa, 1242, 1246, 1252, 1259 Pelagonia, 1265, 1318 Yanya, 1342-1411,
// 1429, 1430) YİNELENMEDİ.
// `kimlik` YAZILMADI (arac/kronoloji_kimlik.js verir). `puan_s` YAZILMADI (puanlar rubrikten
// geçirilmedi, taslaktır). Maddeler `taraflar[]` ile künyeye bağlanır.
// Gün bilinmiyorsa t = YYYY-01-01; ay biliniyorsa yalnız `gun` metninde ve ic_not_d'de yazılır.
//
// KISA KAYNAK ADLARI (hepsi web sayfasından, özetleyen getirme aracıyla okundu):
//  Miller-L  = W. Miller, The Latins in the Levant (London: Murray 1908),
//              https://archive.org/stream/latinsinlevanthi00mill/latinsinlevanthi00mill_djvu.txt
//              (sayfa numaraları OCR sayfa başlıklarından, YAKLAŞIK)
//  Miller-E  = W. Miller, Essays on the Latin Orient, https://www.gutenberg.org/ebooks/69026
//              (düz metin; sayfa numarası yok, deneme adıyla anılır)
//  Osswald-D = B. Osswald, «Trois notes sur l'histoire de Durazzo (Durrës) au XIIIe siècle», MEFRM 133-1
//              (2021), s. 131-168, https://journals.openedition.org/mefrm/8566
//  Osswald-E = B. Osswald, «L'État épirote : une périphérie byzantine (XIIe-XVe siècle)», Périphéries
//              régionales, régions périphériques (CTHS 2024), https://books.openedition.org/cths/19006
//  Malamut-A = É. Malamut, «Échanges d'ambassades dans les Balkans (1204-1260)», Milieux naturels,
//              espaces sociaux (Éd. de la Sorbonne 1997), s. 621-634,
//              https://books.openedition.org/psorbonne/27770
//
// BAĞIMSIZ TEYİT TURU (8 Aralık 2026; özetleyen getirme aracıyla okundu, sayfalar OCR başlığından YAKLAŞIK):
//  Finlay-IV = G. Finlay, A History of Greece (ed. Tozer, Oxford 1877), c. IV,
//              https://archive.org/stream/historyofgreecef04finl/historyofgreecef04finl_djvu.txt
//  Gardner   = A. Gardner, The Lascarids of Nicaea (London 1912),
//              https://archive.org/stream/lascaridsofnicae0000alic/lascaridsofnicae0000alic_djvu.txt
//  DBI       = Dizionario Biografico degli Italiani, https://www.treccani.it/enciclopedia/<ad>_(Dizionario-Biografico)/
//              (bonifacio-i-marchese-di-monferrato · re-di-sicilia-manfredi · carlo-i-d-angio-re-di-sicilia ·
//              filippo-i-d-angio-imperatore-nominale-di-costantinopoli)
//  Ravegnani = G. Ravegnani, «La Romània veneziana», Storia di Venezia (1995),
//              https://www.treccani.it/enciclopedia/la-romania-veneziana_(Storia-di-Venezia)/
//  Korkuti   = M. Korkuti, «Epiro», Enciclopedia dell'Arte Medievale (1994),
//              https://www.treccani.it/enciclopedia/epiro_(Enciclopedia-dell'-Arte-Medievale)/
//  Enciclopedia Italiana «Epiro» (1932), https://www.treccani.it/enciclopedia/epiro_(Enciclopedia-Italiana)/
//  Treccani «Demetrio re di Tessalonica», https://www.treccani.it/enciclopedia/demetrio-re-di-tessalonica/
window.KRONOLOJI_ROMA_R5_EPIR = [

{ t:"1204-01-01", b:"Selânik Kralı Bonifacio'nun Yunanistan'ı almak için güneye yürümesi", tur:"toprak-kazanc",
  onem:4, bolge_onem:3, dunya:1, taraflar:["selanik-kralligi"], yer_id:"Selanik",
  etiket:["toprak-kazanc"], gun:"1204 sonbaharı", yer:"Selânik, Tesalya, Orta Yunanistan", kisiler:"Bonifacio di Monferrato",
  d:"Selânik kralı olarak yerleşen Monferratolu Bonifacio, 1204 sonbaharında kendisine düşen ama henüz alınmamış Yunan topraklarına yürüdü. Boudonitza ve Salona gibi yerleri baronlarına tımar olarak verdi; Atina ve Teb'i Othon de la Roche'a bıraktı.",
  kaynak:"Miller-E, «The Frankish Conquest of Greece» ve «The Marquisate of Boudonitza» · Teyit: DBI «Bonifacio I, marchese di Monferrato»",
  ic_not_d:"Gün yok; mevsim sonbahar. Eğriboz seferi depoda ayrı maddedir." },

{ t:"1204-01-01", b:"Bonifacio kuvvetlerinin Serez'i kuşatıp yağmalaması", tur:"kusatma",
  onem:2, bolge_onem:2, dunya:1, taraflar:["selanik-kralligi"], yer_id:"Serez", odak_yer:["Serez"],
  etiket:["savas"], gun:"1204", yer:"Serez", kisiler:"Bonifacio di Monferrato",
  d:"Monferratolu Bonifacio komutasındaki Latinler Serez'i kuşattı ve yağmaladı. Şehir iki yıl sonra Bulgarların eline geçti.",
  kaynak:"TDV İslâm Ansiklopedisi «Serez», https://islamansiklopedisi.org.tr/serez",
  ic_not_d:"Tek kaynak; ikinci teyit bulunamadı. DBI «Bonifacio I» 1204 yağmasını (okunan özette) anmaz; Serez'in Kaloyan'a geçişini 1205'e koyar (TDV: 1206)." },

{ t:"1205-01-01", b:"Venedik'in Draç'ı alıp bir dukalık kurması", tur:"toprak-kazanc",
  onem:2, bolge_onem:3, dunya:1, taraflar:["venedik"], yer_id:"Draç", odak_yer:["Draç"],
  etiket:["toprak-kazanc"], gun:"Haziran 1205", yer:"Draç", kisiler:"",
  d:"1204 paylaşımında kendisine ayrılan Draç'ı Venedik Haziran 1205'te ele geçirdi ve burada bir dukalık kurdu. Liman birkaç yıl sonra Epir hâkimi Mikail'in eline geçti.",
  kaynak:"Osswald-D, par. 2 · Miller-E, «Valona» (1204 paylaşım antlaşması) · Teyit: Ravegnani (1205, Mayıs ortasından sonra; duka atanması)",
  ic_not_d:"Ay biliniyor (Haziran), gün yok; t yıl yer tutucusu." },

{ t:"1212-01-01", b:"Epir hâkimi I. Mikail'in Tesalya'ya saldırıp Larissa'yı alması", tur:"toprak-kazanc",
  onem:4, bolge_onem:3, dunya:1, taraflar:["epir-despotlugu","latin-imparatorlugu"], yer_id:"Yenişehir (Larissa)", odak_yer:["Yenişehir (Larissa)"],
  etiket:["toprak-kazanc","savas"], gun:"1212 başı (Larissa en geç Haziran 1212)", yer:"Tesalya, Larissa", kisiler:"I. Mikail Komnenos Dukas",
  d:"Mikail Komnenos Dukas 1212 başında Tesalya'ya saldırıya geçti; Larissa aynı yılın haziran ayına kadar onun eline düşmüştü. Böylece Epir devleti Pindos'un doğusuna taştı.",
  kaynak:"Osswald-D, par. 8 ve 19",
  ic_not_d:"Tek kaynak; ikinci teyit bulunamadı." },

{ t:"1212-01-01", b:"I. Mikail'in Draç'ı Venediklilerden alması", tur:"toprak-kazanc",
  onem:3, bolge_onem:3, dunya:1, taraflar:["epir-despotlugu","venedik"], yer_id:"Draç", odak_yer:["Draç"],
  etiket:["toprak-kazanc"], gun:"1212 dolayları", yer:"Draç", kisiler:"I. Mikail Komnenos Dukas",
  d:"Epir hâkimi Mikail, 1212 dolaylarında Draç'ı Venedik'ten aldı. 1210'da Venedik'in üstünlüğünü tanıyan anlaşma yapılmış olmasına rağmen liman Epir devletine katıldı.",
  kaynak:"Osswald-D, özet ve par. 2, 6, 20 · Ravegnani (Draç 1213'te düştü)",
  ic_not_d:"Yıl YAKLAŞIK (Osswald «vers 1212»; en geç 1213). ÇELİŞKİ: Osswald-D 1212 dolayları, Ravegnani 1213. Tek karşı kaynak; yıl değiştirilmedi." },

{ t:"1214-01-01", b:"Epir devletinin kurucusu I. Mikail'in öldürülmesi", tur:"olum",
  onem:4, bolge_onem:3, dunya:1, taraflar:["epir-despotlugu"], yer_id:"Arta",
  etiket:["siyaset"], gun:"1214 (ya da 1215)", yer:"Epir", kisiler:"I. Mikail Komnenos Dukas, Theodoros Komnenos Dukas",
  d:"I. Mikail yatağında bir kölesi tarafından öldürüldü. Devletin başına genişleme siyasetini daha da ileri götürecek olan kardeşi Theodoros geçti.",
  kaynak:"Miller-L s. ~80 (1214) · Osswald-E, par. 3 (saltanat 1204-1214/15) · Teyit: Finlay-IV s. ~123 (1214, köle eliyle)",
  ic_not_d:"Yıl 1214/15. Depodaki 'Theodoros Epir'in başına geçti' maddesi 1215 tarihlidir. Gardner (s. okunmadı) 1216 verir; Enciclopedia Italiana «Giannina» 1214." },

{ t:"1217-01-01", b:"Theodoros'un Latin İmparatoru Pierre de Courtenay'yi esir alması", tur:"savas",
  onem:5, bolge_onem:4, dunya:2, taraflar:["epir-despotlugu","latin-imparatorlugu"], yer_id:"Draç",
  etiket:["savas"], gun:"1217", yer:"Draç - Elbasan arası", kisiler:"Theodoros Komnenos Dukas, Pierre de Courtenay",
  d:"Roma'da taç giyen Latin İmparatoru Pierre de Courtenay, Draç üzerinden İstanbul'a gitmek üzere karaya çıktı. Theodoros'un birlikleri Elbasan yakınındaki geçitlerde imparatorun üzerine yürüyüp onu ve yanındaki papalık elçisini esir aldı; Draç yeniden Epir'in oldu. Pierre esarette öldü.",
  kaynak:"Osswald-D, par. 21 ve 58 · Miller-L s. ~81-82 · Teyit: Finlay-IV s. ~124 (1217)" },

{ t:"1227-01-01", b:"Son Latin Selânik kralı Demetrios'un İtalya'da ölmesi", tur:"olum",
  onem:2, bolge_onem:2, dunya:1, taraflar:["selanik-kralligi"],
  etiket:["siyaset"], gun:"1227", yer:"İtalya", kisiler:"Demetrios (Bonifacio'nun oğlu)",
  d:"Bonifacio'nun Selânik'i kaybeden oğlu Demetrios İtalya'ya döndü ve 1227'de orada öldü. Krallık adı bundan sonra yalnız unvan olarak yaşadı.",
  kaynak:"Miller-L s. ~85 · Teyit: Finlay-IV s. ~119 (1227) · Treccani «Demetrio re di Tessalonica» (Pavia, 1227)" },

{ t:"1230-01-01", b:"Klokotnitsa sonrasında Manuel Dukas'ın Selânik'te yönetimi alması", tur:"hukumdar",
  onem:4, bolge_onem:3, dunya:1, taraflar:["selanik-imparatorlugu","bulgar-carligi"], yer_id:"Selanik", odak_yer:["Selanik"],
  etiket:["siyaset"], gun:"1230", yer:"Selânik", kisiler:"Manuel Dukas, Theodoros Komnenos Dukas, II. İvan Asen",
  d:"Theodoros Klokotnitsa'da Bulgarlara esir düşünce küçük kardeşi Manuel imparatorluktan geriye kalanı ele aldı. Esaretteki Theodoros'un gözlerine sonradan mil çekildi. İznik, Manuel'in imparatorluk unvanını tanımadığını elçiyle bildirdi.",
  kaynak:"Miller-L s. ~95 · Malamut-A, dipnot 43 · Teyit: Finlay-IV s. ~124-125 · Gardner s. ~141",
  ic_not_d:"Mil çekme tarihi okunan kaynakta yok." },

{ t:"1241-01-01", b:"Manuel'in ölümü ve II. Mikail'in Tesalya'yı devralması", tur:"toprak-kazanc",
  onem:3, bolge_onem:3, dunya:1, taraflar:["epir-despotlugu"], yer_id:"Yenişehir (Larissa)",
  etiket:["toprak-kazanc","siyaset"], gun:"1241", yer:"Tesalya", kisiler:"Manuel Dukas, II. Mikail Komnenos Dukas",
  d:"Amcası Manuel'in 1241'de ölmesi üzerine Epir hâkimi II. Mikail onun Tesalya'daki topraklarına sahip oldu.",
  kaynak:"Miller-L s. ~96 · Teyit: Gardner s. ~145 (1241)" },

{ t:"1243-01-01", b:"Selânik'te İoannis'in ölümü ve kardeşi Demetrios'un yerine geçmesi", tur:"hukumdar",
  onem:3, bolge_onem:2, dunya:1, taraflar:["selanik-imparatorlugu"], yer_id:"Selanik", odak_yer:["Selanik"],
  etiket:["siyaset"], gun:"1243", yer:"Selânik", kisiler:"İoannis Dukas, Demetrios Dukas",
  d:"İmparatorluk alametlerinden vazgeçmiş olan İoannis 1243'te öldü; Selânik'te yerine kardeşi Demetrios geçti. Demetrios'un yönetimi üç yıl sonra İznik tarafından sona erdirildi.",
  kaynak:"Malamut-A (1243) · Miller-L s. ~96 · Finlay-IV s. ~126 · Gardner s. ~183 (ikisi de 1244)",
  ic_not_d:"İoannis'in unvanı bırakması: Malamut-A ve Osswald-E par. 6 1241 der; atlas künyesi 1242 yazar (çelişki). ÇELİŞKİ: İoannis'in ölümü Malamut-A ve Miller-L'ye göre 1243, Finlay-IV ve Gardner'a göre 1244. İki taraf da iki kaynaklı; eski yıl bırakıldı." },

{ t:"1251-01-01", b:"II. Mikail'in İznik'e karşı yeniden savaşa girişmesi", tur:"isyan",
  onem:3, bolge_onem:2, dunya:1, taraflar:["epir-despotlugu","iznik-imparatorlugu"], yer_id:"Arta",
  etiket:["savas"], gun:"1251", yer:"Epir, Makedonya", kisiler:"II. Mikail Komnenos Dukas, Theodoros Komnenos Dukas",
  d:"Epir hâkimi II. Mikail, yaşlı ve kör amcası Theodoros'un da desteğiyle İznik'e karşı yeniden harekete geçti. Ertesi yıl barış istemek zorunda kaldı.",
  kaynak:"Malamut-A (1251 isyanı) · Miller-L s. ~108 · Teyit: Gardner s. ~188-189 (1251)" },

{ t:"1256-01-01", b:"II. Mikail'in Draç'ı İznik'e bırakmak zorunda kalması", tur:"toprak-kayip",
  onem:3, bolge_onem:3, dunya:1, taraflar:["epir-despotlugu","iznik-imparatorlugu"], yer_id:"Draç", odak_yer:["Draç"],
  etiket:["toprak-kayip","antlasma"], gun:"Eylül-Ekim 1256", yer:"Selânik, Draç", kisiler:"II. Mikail Komnenos Dukas, II. Theodoros Laskaris",
  d:"Selânik'te kurulan bir diplomatik tuzak sonucunda II. Mikail Draç'ı İznik'e bırakmayı kabul etti. Georgios Akropolites kış aylarında şehrin denetimini aldı.",
  kaynak:"Osswald-D, par. 38 · Gardner s. ~219 (Draç'ın teslimi istenir)",
  ic_not_d:"Kısmi teyit: Gardner olayı doğrular, ayı vermez; bağlamı 1257 baharı sonrası görünür (okunan özetin çıkarımı)." },

{ t:"1257-01-01", b:"Sicilya Kralı Manfred'in Draç, Berat ve Avlonya'yı alması", tur:"toprak-kazanc",
  onem:3, bolge_onem:3, dunya:2, taraflar:["sicilya-kralligi","epir-despotlugu","iznik-imparatorlugu"], yer_id:"Avlonya", odak_yer:["Draç","Berat","Avlonya"],
  etiket:["toprak-kazanc"], gun:"1257", yer:"Draç, Berat, Avlonya", kisiler:"Manfred, II. Mikail Komnenos Dukas",
  d:"İznik'e karşı II. Mikail ile aynı safta olan Manfred, Draç, Berat, Avlonya ve Spinarizza'yı İznik'ten aldı. Böylece Sicilya Krallığı Arnavutluk kıyısına yerleşti.",
  kaynak:"Osswald-D, par. 38 ve 58 · Miller-E, «Valona» · Gardner s. ~244 (dipnot: 1258 tarihli belge, Manfred'in Draç hâkimiyetinin ilk yılı) · DBI «Manfredi»",
  ic_not_d:"ÇELİŞKİ: Miller-E 1257'de bu yerleri II. Mikail'in işgal ettiğini, sonra çeyiz olarak Manfred'e verdiğini yazar; yeni inceleme (Osswald-D) Manfred'in İznik'ten aldığını savunur, o esas alındı. Osswald-D'ye göre 23 Şubat 1258'de Manfred'in denetimi belgelidir. Kısmi teyit: DBI «Manfredi» Draç, Avlonya, Korfu ve Butrinto'nun evlilikten önce işgal edildiğini yazar; yıl vermez, Berat'ı anmaz." },

{ t:"1259-06-02", b:"II. Mikail'in kızı Helena'nın Trani'de Manfred ile evlenmesi", tur:"evlilik",
  onem:3, bolge_onem:3, dunya:1, taraflar:["epir-despotlugu","sicilya-kralligi"],
  etiket:["diplomasi"], gun:"2 Haziran 1259", yer:"Trani", kisiler:"Helena, Manfred, II. Mikail Komnenos Dukas",
  d:"II. Mikail'in kızı Helena Trani'ye gelip Sicilya Kralı Manfred ile evlendi; Arnavutluk kıyısındaki yerler ve Korfu çevresi çeyizi sayıldı. Evlilik İznik'e karşı ittifakı pekiştirdi.",
  kaynak:"Osswald-D, par. 38 ve 51 · Miller-E, «Valona» · Gardner s. ~242-244 (evlilik; gün vermez) · DBI «Manfredi»",
  ic_not_d:"Depodaki '1259 Mikail Korfu'yu Manfred'e devretti' maddesiyle bağlantılıdır; bu madde evliliktir. ÇELİŞKİ: gün 2 Haziran 1259 (eski görüş) / DBI «Manfredi»ye göre büyük olasılıkla 1258 başı. Tek karşı kaynak okundu; tarih değiştirilmedi." },

{ t:"1260-01-01", b:"Nikeforos'un İznik komutanı Strategopoulos'u yenip esir alması", tur:"savas",
  onem:3, bolge_onem:2, dunya:1, taraflar:["epir-despotlugu","iznik-imparatorlugu"], yer_id:"Arta",
  etiket:["savas"], gun:"1260 (Pelagonia'dan bir yıl sonra)", yer:"Epir", kisiler:"Nikeforos Dukas, Aleksios Strategopoulos",
  d:"Pelagonia yenilgisinden sonra Arta yeniden II. Mikail'e bağlanmış, Yanya kuşatması kaldırılmıştı. Mikail'in büyük oğlu Nikeforos ertesi yıl İznik komutanı Strategopoulos'u yenip esir aldı.",
  kaynak:"Miller-L s. ~112 · Teyit: Gardner s. ~250 (Strategopoulos'un esir düşmesi; yıl okunmadı)",
  ic_not_d:"Yıl, kaynağın 'Pelagonia'dan bir yıl sonra' ifadesinden hesaplandı." },

{ t:"1267-01-01", b:"Anjou'lu Charles adamlarının Korfu'yu teslim alması", tur:"toprak-kazanc",
  onem:3, bolge_onem:3, dunya:1, taraflar:["sicilya-kralligi","epir-despotlugu"], yer_id:"Korfu", odak_yer:["Korfu"],
  etiket:["toprak-kazanc"], gun:"1267", yer:"Korfu", kisiler:"I. Charles (Anjou), Filippo Chinardo, II. Mikail",
  d:"Manfred'in ölümünden sonra adayı elinde tutan Filippo Chinardo 1266'da II. Mikail'in tertibiyle öldürüldü. Ancak Korfu Epir'e dönmedi; 1267'de Anjou'lu Charles'ın eline geçti.",
  kaynak:"Miller-L s. ~126 · Miller-E, «The Ionian Islands under Venetian Rule» · Teyit: TDV İslâm Ansiklopedisi «Korfu» (Napoli 1267), https://islamansiklopedisi.org.tr/korfu",
  ic_not_d:"Atlas Korfu zincirinde 1259'da sicilya-kralligi'ne geçiş yazar." },

{ t:"1271-01-01", b:"II. Mikail'in ölümü ve Epir topraklarının oğulları arasında bölünmesi", tur:"bolunme",
  onem:5, bolge_onem:3, dunya:1, taraflar:["epir-despotlugu"], yer_id:"Arta", odak_yer:["Arta"],
  etiket:["siyaset"], gun:"1271", yer:"Arta, Neopatras", kisiler:"II. Mikail, I. Nikeforos, İoannis (Neopatras)",
  d:"II. Mikail'in ölümüyle devlet ikiye ayrıldı: Eski Epir ve Lefkas I. Nikeforos'a, Neopatras merkezli güney Tesalya ise evlilik dışı oğlu İoannis'e kaldı. Yanya'da o sırada imparatorluk garnizonu vardı.",
  kaynak:"Miller-L s. ~131-132 · Finlay-IV s. ~126 (yaklaşık 1267) · Korkuti (1267/68)",
  ic_not_d:"Miller-L dipnotu Finlay'in ölümü 1267'ye koyduğunu bildirir. Atlas Yanya zinciri 1204-1318 epir-despotlugu yazar; garnizon bilgisiyle sınanmalı. ÇELİŞKİ: 1271 (Miller-L, Enciclopedia Italiana «Epiro») / yaklaşık 1267 (Finlay-IV), 1267/68 (Korkuti; aynı madde I. Nikeforos'u 1271-1296 gösterir). Şüpheli olduğu için eski yıl bırakıldı." },

{ t:"1279-04-10", b:"I. Nikeforos'un kıyı yerlerini Anjou'lu Charles'a bırakması", tur:"antlasma",
  onem:3, bolge_onem:3, dunya:1, taraflar:["epir-despotlugu","sicilya-kralligi"],
  etiket:["antlasma","toprak-kayip"], gun:"10 Nisan 1279", yer:"Epir kıyıları", kisiler:"I. Nikeforos, I. Charles (Anjou)",
  d:"Epir hâkimi Nikeforos, vaktiyle Manfred ile Chinardo'nun elinde bulunmuş yerleri Anjou'lu Charles'a bıraktı. Nikeforos daha 1274'te Charles'ın üstünlüğünü tanımış ve oğlunu rehin göndermişti.",
  kaynak:"Osswald-D, par. 54-55 · Miller-L s. ~172 · Teyit: DBI «Carlo I d'Angiò» (10 Nisan 1279 anlaşması)",
  ic_not_d:"Bırakılan yerlerin adları bu oturumda okunmadı; yerleşim zincirine işlenmeden önce okunmalı." },

{ t:"1292-01-01", b:"Epir'in Ahaya ile ittifak kurup Yanya'yı kuşatan imparatorluk ordusuna yürümesi", tur:"ittifak",
  onem:2, bolge_onem:2, dunya:1, taraflar:["epir-despotlugu","bizans","ahaya-prinkepsligi","kefalonya-palatin"], yer_id:"Yanya", odak_yer:["Arta","Yanya"],
  etiket:["diplomasi","savas"], gun:"1292", yer:"Arta, Yanya", kisiler:"I. Nikeforos, Anna, Thomas, Richard Orsini",
  d:"I. Nikeforos 1292'de Ahaya'ya elçi gönderip yardım istedi ve oğlu Thomas'ı rehin olarak Mora'ya yolladı. Müttefikler Arta'da buluşup despotluğun ikinci büyük şehri Yanya üzerine yürümeye karar verdi.",
  kaynak:"Miller-L s. ~179-181 · Finlay-IV s. ~127 (1290 dolaylarında Yanya'ya Bizans saldırısı)",
  ic_not_d:"Ahaya ittifakı ve 1292 için tek kaynak; ikinci teyit bulunamadı. Finlay-IV yalnız Bizans saldırısını doğrular." },

{ t:"1294-01-01", b:"Epir prensesi Thamar'ın Taranto'lu Filippo ile evlenmesi ve İnebahtı'nın çeyiz verilmesi", tur:"evlilik",
  onem:4, bolge_onem:3, dunya:1, taraflar:["epir-despotlugu","napoli"], yer_id:"İnebahtı", odak_yer:["İnebahtı"],
  etiket:["diplomasi","toprak-kayip"], gun:"1294", yer:"Napoli, İnebahtı", kisiler:"Thamar, Filippo (Taranto), I. Nikeforos",
  d:"Nikeforos'un kızı Thamar 1294'te Napoli'de Anjou prensi Taranto'lu Filippo ile evlendi. Çeyiz olarak İnebahtı, Vonitsa, Angelokastron ve Vrakhori kaleleri vaat edildi.",
  kaynak:"Miller-L s. ~182 · Teyit: DBI «Filippo I d'Angiò» · Finlay-IV s. ~127 · TDV «İnebahtı», https://islamansiklopedisi.org.tr/inebahti",
  ic_not_d:"Atlas İnebahtı zinciri 1204-1407 kesintisiz epir-despotlugu yazar; 1294 devri ayrıca ölçülmeli. Gün: DBI sözleşme Temmuz, düğün Aralık 1294; Finlay-IV düğün 12 Temmuz 1294. DBI çeyizde Lepanto, Vonitsa, Euloco, Angelokastron ve Yanya'yı sayar (Vrakhori yerine farklı liste)." },

{ t:"1296-01-01", b:"Epir despotu I. Nikeforos'un ölümü", tur:"olum",
  onem:3, bolge_onem:2, dunya:1, taraflar:["epir-despotlugu"], yer_id:"Arta",
  etiket:["siyaset"], gun:"1296", yer:"Epir", kisiler:"I. Nikeforos, Anna, Thomas",
  d:"I. Nikeforos 1296'da öldü; aynı yıl Neopatras dukası İoannis de hayatını kaybetti. Epir'de küçük yaştaki Thomas adına yönetim annesi Anna'ya kaldı.",
  kaynak:"Miller-L s. ~199, 202 · Korkuti (1271-1296) · DBI «Filippo I d'Angiò» (1296-1298 arasında)",
  ic_not_d:"ÇELİŞKİ: Finlay-IV s. ~127 ölümü 1293'e koyar; 1296 bırakıldı." },

{ t:"1318-01-01", b:"Despot Thomas'ın yeğeni Nicola Orsini tarafından öldürülmesi", tur:"hukumdar",
  onem:5, bolge_onem:3, dunya:1, taraflar:["epir-despotlugu","kefalonya-palatin"], yer_id:"Arta", odak_yer:["Arta"],
  etiket:["siyaset"], gun:"1318", yer:"Epir", kisiler:"Thomas, Nicola Orsini, Anna Palaiologina",
  d:"Mikail Angelos soyunun son despotu Thomas, yeğeni Kefalonya kontu Nicola Orsini tarafından öldürüldü. Nicola, Thomas'ın dul eşiyle evlendi; Arta'da 1340'a kadar sürecek Kefalonya hanedanı dönemi başladı.",
  kaynak:"Miller-L (1318) · Osswald-E, par. 17-18 · Teyit: Finlay-IV s. ~128 · Enciclopedia Italiana «Epiro» (1318)",
  ic_not_d:"Aynı yıl Yanya'nın imparatorluğa bağlanması depoda ayrı maddedir. DBI «Filippo I d'Angiò» katili Giovanni Orsini diye anar." },

{ t:"1323-01-01", b:"Nicola Orsini'nin kardeşi II. İoannis tarafından öldürülmesi", tur:"hukumdar",
  onem:3, bolge_onem:2, dunya:1, taraflar:["epir-despotlugu","kefalonya-palatin","bizans"], yer_id:"Arta",
  etiket:["siyaset"], gun:"1323", yer:"Arta", kisiler:"Nicola Orsini, II. İoannis Orsini",
  d:"Nicola Orsini, kardeşi İoannis tarafından öldürüldü. İoannis, imparatorun hizmetkârı olarak yönetmesi şartıyla İstanbul'dan despot unvanı aldı.",
  kaynak:"Miller-L (1323; sayfa okunamadı) · Enciclopedia Italiana «Epiro» (Nicola 1318-1321)",
  ic_not_d:"ÇELİŞKİ: Miller-L 1323; Enciclopedia Italiana Nicola'nın yönetimini 1321'de bitirir. Tek karşı kaynak; yıl değiştirilmedi." },

{ t:"1340-01-01", b:"Bizans'ın Epir'i ilhak etmesi", tur:"toprak-kayip",
  onem:5, bolge_onem:3, dunya:1, taraflar:["bizans","epir-despotlugu"], yer_id:"Arta", odak_yer:["Arta"],
  etiket:["toprak-kayip"], gun:"1340", yer:"Epir", kisiler:"III. Andronikos, II. Nikeforos",
  d:"III. Andronikos, II. İoannis Orsini'nin ölümünden sonra Epir'i imparatorluğa bağladı. Anjou desteğiyle direnen genç Nikeforos sonunda teslim oldu.",
  kaynak:"Osswald-E, par. 7 (1340) · Miller-L s. ~273-274 · Finlay-IV s. ~128 (1337)",
  ic_not_d:"Literatürde 1337/1338 de anılır; bu oturumda yalnız 1340 veren kaynakta yıl okundu. ÇELİŞKİ: 1340 (Osswald-E) / 1337 (Finlay-IV). Tek karşı kaynak okundu; 1340 bırakıldı." },

{ t:"1356-01-01", b:"II. Nikeforos'un Epir'i yeniden ele geçirmesi", tur:"toprak-kazanc",
  onem:4, bolge_onem:3, dunya:1, taraflar:["epir-despotlugu"], yer_id:"Arta", odak_yer:["Arta"],
  etiket:["toprak-kazanc"], gun:"1356", yer:"Tesalya, Akarnanya, Epir", kisiler:"II. Nikeforos, Symeon Uroş",
  d:"Stefan Duşan'ın ölümünden kısa süre sonra Epir yeniden bağımsız oldu. II. Nikeforos Trakya'dan dönüp Tesalya ve Akarnanya'ya yürüdü, Sırp prensi Symeon Uroş'u çıkardı.",
  kaynak:"Osswald-E, par. 7 · Miller-L s. ~293",
  ic_not_d:"1356 yılı için bu iki kaynağın dışında bağımsız teyit bulunamadı." },

{ t:"1358-01-01", b:"II. Nikeforos'un Akheloos yakınında Arnavutlara karşı savaşta ölmesi", tur:"savas",
  onem:4, bolge_onem:3, dunya:1, taraflar:["epir-despotlugu"], yer_id:"Arta",
  etiket:["savas"], gun:"1358", yer:"Akheloos", kisiler:"II. Nikeforos",
  d:"Eşini bırakıp Sırp hanedanıyla evlilik bağı kurmak isteyen Nikeforos'a karşı Arnavutlar ayaklandı. Türk ücretli askerleriyle üzerlerine yürüyen despot Akheloos yakınındaki savaşta öldü; toprakları Sırp ve Arnavut beylerine kaldı.",
  kaynak:"Miller-L s. ~293-294 · Teyit: Finlay-IV s. ~128 (Akheloos, 1358) · Enciclopedia Italiana «Epiro» (1335-1358)",
  ic_not_d:"Literatürde 1359 da verilir; Osswald-E par. 7 1359'u Epir'in Tırhala imparatorluğuna katıldığı yıl olarak yazar. Savaşın yılı için okunan tek kaynak Miller (1358)." },

{ t:"1416-01-01", b:"Parçalanmış Epir'in yeniden birleştirilmesi", tur:"birlesme",
  onem:3, bolge_onem:2, dunya:1, taraflar:["epir-despotlugu"], yer_id:"Arta", odak_yer:["Arta","Yanya"],
  etiket:["toprak-kazanc"], gun:"1416", yer:"Arta, Yanya", kisiler:"I. Carlo Tocco",
  d:"On dördüncü yüzyıl sonunda ayrı senyörlüklere bölünmüş olan Epir 1416'da yeniden tek yönetim altında birleşti. Yanya 1411'den beri Carlo Tocco'nun elindeydi.",
  kaynak:"Osswald-E, par. 7 (1416) · TDV İslâm Ansiklopedisi «Yanya» (M. Kiel), https://islamansiklopedisi.org.tr/yanya · Teyit: Korkuti (Carlo I Tocco Arta'yı alıp bölgeyi 1416'da birleştirdi)",
  ic_not_d:"Osswald-E par. 7 birleştireni adıyla anmaz (en azından okunan özette); Tocco bağı TDV'nin Yanya bilgisine dayanan yorumdur." }

];
