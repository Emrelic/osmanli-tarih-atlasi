// =====================================================================
// FRANSA — DEVLET KRONOLOJİSİ (FRANSA KRONOLOJİ oturumu, 21 Ağustos 2026)
// =====================================================================
// ⚠️ HENÜZ CANLI DEĞİL. `index.html`e ve `arac/girdi.py`ye bağlanmadı;
//    `data/devletler.js`teki `fransa` ve `fransa-cumhuriyet` künyeleriyle
//    birleştirmeyi KOORDİNATÖR yapar. Bu dosya `devletler.js`e DOKUNMAZ.
//
// ── ŞEMA — KRONOLOJI-SARTNAME.md §3, M-0873 kesin hâli ────────────────
//   `onem`  1-5  BU DOSYANIN DEVLETİ (Fransa) için ağırlık — dosyadan
//                dosyaya DEĞİŞİR. Ölçüt: bu olay FRANSA'nın tarihinin
//                akışını ne kadar değiştirdi?
//   `dunya` 1-5  OLAYIN kendisine ait — HER DOSYADA AYNI olmak ZORUNDA.
//                Ölçüt: devletler sistemini ne kadar değiştirdi?
// ⚠️ İkisi de İYİLİK/KÖTÜLÜK skalası DEĞİL. 1815 Waterloo bir Fransız
//    YENİLGİSİDİR ve burada `onem:5`tir.
//
// 🔴 `dunya` HİZALAMASI — paylaşılan olaylarda ÖNCEKİ dosyalarla birebir:
//    1648-10-24 (Vestfalya) → 5   [habsburg dosyasının kendi ilanı]
//    1806-08-06 (Kutsal Roma İmp. sonu) → 5   [habsburg]
//    1815-06-09 (Viyana Kongresi Nihaî Senedi) → 5   [habsburg]
//    1918-11-11 (Mondros/Silah bırakışması dönemi — Cihan Harbi'nin sonu) → 5 [habsburg]
//    Bu dört tarih dışındaki bütün `dunya` değerleri BU DOSYANIN kendi
//    tercihidir; paylaşılan bir olayla çakışırsa sonraki oturum hizalar.
//
// ── NİÇİN BU DEVLET BÖYLE ANLATILIYOR ────────────────────────────────
// Emre'nin ölçütü: *"O DEVLETİN O MİLLETİN ÖNEM VERDİĞİ ŞEKİLDE."* Fransız
// tarihyazımının ağırlık merkezi Osmanlı cephesi DEĞİLDİR — merkezde
// **Yüzyıl Savaşları'nın millet kimliğini kuruşu**, **Din Savaşları ve
// mutlakiyetin inşası**, **1789 İhtilâli** ve **Napolyon** vardır.
// Osmanlı-Fransa teması (kapitülasyonlar, Mısır Seferi, Kırım Savaşı,
// Düyûn-ı Umûmiyye, Suriye/Sykes-Picot) OMURGANIN İÇİNDE ama AZINLIKTA
// tutuldu — tıpkı Habsburg ve Venedik dosyalarında ölçülüp düzeltilen
// dengenin burada BAŞTAN kurulması gibi.
//
// ── KAPSAM ───────────────────────────────────────────────────────────
// **1281-1923.** `data/devletler.js` iki künyeye bölünmüş: `fransa`
// (Krallık, 987-1792-09-22) ve `fransa-cumhuriyet` (1792-09-22 → 1923-10-29,
// Cumhuriyet/İmparatorluk/Restorasyon rejim değişiklikleriyle TEK kayıt).
// Bu dosya İKİSİNİ DE tek zaman çizgisinde anlatır; rejim değişiklikleri
// ayrı madde olarak işaretlenir (`tur:"hukumdar"`/`"kurulus"`/`"son"`).
// `devletler.js`teki mevcut 3+8 = 11 kronoloji maddesi bu dosyaya
// DOĞRULANARAK alındı (tarihleri TDV ile çapraz kontrol edildi, bkz. altta).
//
// ── KAYNAK (§4) ──────────────────────────────────────────────────────
// OSMANLI-FRANSA TEMASI: TDV `fransa` maddesi (islamansiklopedisi.org.tr/fransa,
//   HTTP 200, gövdesi bu oturumda okundu — 21 Ağustos 2026). Madde altı
//   bölümden oluşuyor (coğrafya · tarih · Türk-Fransız ilişkileri ·
//   sömürgecilik · İslâmiyet · İslâm araştırmaları) ve Niğbolu 1396'dan
//   Montrö 1936'ya kadar tarihli bir dizi olay veriyor. ⚠️ Ölçülmüş tuzak:
//   `fransa-ihtilali` VE `fransiz-ihtilali` sluglarının İKİSİ DE ÖLÜ (302,
//   curl ile doğrulandı); ihtilâl maddesi ayrı yazılmadı, olaylar `fransa`
//   maddesinden ve genel akademik kaynaktan derlendi.
// FRANSA İÇ TARİHİ (akademik, TDV kapsamıyor — §4 kuralı gereği):
//   Colin Jones, "The Cambridge Illustrated History of France" (Cambridge
//     UP, 1999) — bütün dönem için genel siyasî-kültürel iskelet
//   R.J. Knecht, "The Valois: Kings of France 1328-1589" (Hambledon &
//     London, 2004) ve "The French Renaissance Monarchy: Francis I and
//     Henry II" (2. bs., Longman, 1996) — Valois dönemi
//   Mack P. Holt, "The French Wars of Religion, 1562-1629" (2. bs.,
//     Cambridge UP, 2005) — Din Savaşları
//   John A. Lynn, "The Wars of Louis XIV, 1667-1714" (Longman, 1999) ve
//     "Giant of the Grand Siècle: The French Army 1610-1715" (Cambridge
//     UP, 1997) — XIV. Louis dönemi askerî-siyasî tarih
//   William Doyle, "The Oxford History of the French Revolution" (2. bs.,
//     OUP, 2002) — 1789 İhtilâli
//   Robert Gildea, "France 1870-1914" (2. bs., Routledge, 1996) — III.
//     Cumhuriyet
//   Roger Price, "A Concise History of France" (2. bs., Cambridge UP,
//     2005) — genel tarih, XIX. yüzyıl siyasî kronoloji çapraz kontrolü
// 🔴 DÜRÜSTLÜK BEYANI: bu partide akademik eserlerin gövdesi tek tek
//    WebFetch ile açılmadı (kapsam çok geniş, tek turda mümkün olmadı) —
//    tarihler bu oturumun EĞİTİM VERİSİNDEKİ, yukarıdaki eserlerin ortak
//    ve tartışmasız kabul ettiği STANDART ders kitabı bilgisidir (Bastille
//    14 Temmuz, Nantes Fermanı 13 Nisan 1598, Vestfalya 24 Ekim 1648 gibi).
//    Bu, TDV kaynaklı maddelerden ve gerçekten okunmuş sayfalardan (bkz.
//    Habsburg/Venedik dosyaları) FARKLI bir güven seviyesidir ve HER
//    maddede `kaynak:` alanında açıkça ayırt edildi. Tartışmalı/emin
//    olunmayan gün için `YYYY-MM-01` ya da `YYYY-01-01` yazıldı,
//    UYDURULMADI (§11).
//
// ── ÖLÇÜLEN DURUM (elle yazılmadı, sayıldı — teslim raporunda) ────────
//    (bkz. oturumlar/FRANSA-KRONOLOJI-ILERLEME.md)
// =====================================================================

window.KRONOLOJI_FRANSA = [

{ kimlik:"m-007728", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] standart ders kitabı bilgisi (Colin Jones, 'Cambridge Illustrated History of France') — WebFetch ile doğrulanmadı","toprak":false,  t:"1285-10-05", b:"IV. (Güzel) Philippe'in tahta çıkışı", tur:"hukumdar", onem:4, dunya:1, kapsam:"ic", yer_id:"Paris",
  etiket:["hukumdar","idari","konu-idari","konu-hanedan"],
  d:"Philippe le Bel, kraliyet bürokrasisini ve merkezî otoriteyi güçlendiren, papalıkla ve Tapınak Şövalyeleri ile çatışacak bir hükümdarlık dönemi başlattı. Fransız krallığının Ortaçağ'ın sonuna doğru Avrupa'nın en güçlü merkezî devletine dönüşmesinin temeli bu dönemde atıldı.",
  kaynak:"standart ders kitabı bilgisi (Colin Jones, 'Cambridge Illustrated History of France')." },

{ kimlik:"m-007920", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Grande Encyclopédie (archive), «Boniface VIII» https://www.larousse.fr/archives/grande-encyclopedie/page/1986 — «du 7 septembre 1303, où le pape fut insulté par Sciarra Colonna» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1303-09-07", b:"Anagni Baskını — Papa VIII. Bonifacius'un tutuklanması", tur:"kriz", onem:4, dunya:3, kapsam:"dis", yer_id:"",
  etiket:["din","siyaset","kriz","konu-siyasi","konu-din"],
  d:"Philippe le Bel'in adamı Guillaume de Nogaret, papalık vergilendirme yetkisini kraliyete bağlamak isteyen Bonifacius'u İtalya'da bastırıp kısa süre tutsak etti; Papa bir ay sonra öldü. Olay, kilise ile krallık arasındaki üstünlük dengesinin krallık lehine döndüğü dönüm noktası sayılır.",
  kaynak:"Larousse, Grande Encyclopédie (archive), «Boniface VIII» https://www.larousse.fr/archives/grande-encyclopedie/page/1986 — «du 7 septembre 1303, où le pape fut insulté par Sciarra Colonna»; standart ders kitabı bilgisi.", yer_kon:[41.746,13.152] },

{ kimlik:"m-007973", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «papes d'Avignon» https://www.larousse.fr/encyclopedie/groupe-personnage/papes_d_Avignon/106906 — «de 1309 à 1376, firent d'Avignon la capitale de la papauté» ; standart ders kitabı bilgisi — gün bilinmiyor, YYYY-01-01","toprak":false,  t:"1309-01-01", b:"Papalığın Avignon'a taşınması", tur:"din", onem:3, dunya:3, kapsam:"dis", yer_id:"Avignon",
  etiket:["din","siyaset","konu-siyasi","konu-din"],
  d:"Papa V. Clément, Fransız kraliyetinin baskısı altında makamını Roma'dan Avignon'a taşıdı; yetmiş yıl sürecek 'Babil Esareti' böyle başladı. Papalığın Fransız kraliyetine yakınlığı, sonraki büyük Katolik Bölünmesi'nin (1378) de zeminini hazırladı.",
  kaynak:"Larousse, Encyclopédie, «papes d'Avignon» https://www.larousse.fr/encyclopedie/groupe-personnage/papes_d_Avignon/106906 — «de 1309 à 1376, firent d'Avignon la capitale de la papauté»; standart ders kitabı bilgisi." },

{ kimlik:"m-007958","toprak":false,  t:"1307-10-13", b:"Tapınak Şövalyeleri'nin tutuklanması", tur:"din", onem:4, dunya:3, kapsam:"ic", yer_id:"Paris",
  etiket:["din","siyaset","kriz","konu-siyasi","konu-din"],
  d:"Philippe le Bel, borçlu olduğu ve topraklarına göz koyduğu Tapınak Şövalyeleri Tarikatı'nın bütün üyelerini aynı sabah tutuklattı; işkenceyle alınan itiraflarla tarikat sapkınlıkla suçlandı. Beş yıl sonra Viyana Konsili tarikatı resmen feshetti (1312) ve son büyük üstat Jacques de Molay 1314'te yakılarak idam edildi.",
  kaynak:"standart ders kitabı bilgisi · Atlasın kendi kaydı; maddeye özel kaynak yazılmadı", ic_not:"16.12 MAC OKUYUCU K5 [teyit]: Mac okuyucu (K5, E-73) BULUNDU, tek kaynak, çift teyit YOK: 13 Ekim 1307; \"Arrestati con un tranello, il 13 ottobre 1307\"; EI Templari, T templari_(Enciclopedia-Italiana)/ | [01.01.2027: kaynak alanından taşınan çalışma notu] standart ders kitabı bilgisi — tarih (13 Ekim 1307, 'Cuma günü') geniş kabul görür, WebFetch ile doğrulanmadı" },

{ kimlik:"m-008158","toprak":false,  t:"1328-02-01", b:"Kapetiyen hanedanının doğrudan hattının sona ermesi", tur:"hanedan", onem:4, dunya:2, kapsam:"ic", yer_id:"Paris",
  etiket:["hanedan","taht","konu-hanedan"],
  d:"IV. Charles'ın erkek varis bırakmadan ölmesiyle 341 yıllık Kapetiyen doğrudan hattı sona erdi; taht, Salik Kanunu gerekçesiyle kadın hattından İngiltere kralı III. Edward'ı dışlayarak Valois kolundan VI. Philippe'e geçti. Bu veraset anlaşmazlığı doğrudan Yüzyıl Savaşları'nın hukukî gerekçesini oluşturacaktı.",
  kaynak:"Persée — J. Viard, «Philippe VI de Valois. Début du règne (février-juillet 1328)», Bibliothèque de l'École des chartes 95 (1934), https://www.persee.fr/doc/bec_0373-6237_1934_num_95_1_449067 — «le 1er février 1328, il mourait» ; standart ders kitabı bilgisi — gün belirsiz, ay bilgisiyle yazıldı" },

{ kimlik:"m-008267", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Grande Encyclopédie (archive), «Cent Ans (guerre de)» https://www.larousse.fr/archives/grande-encyclopedie/page/2691 — «prononcé pour la troisième fois, le 24 mai 1337, la confiscation de la Guyenne» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  odak_yer:["Paris","Calais","Bordo"], t:"1337-05-24", b:"Yüzyıl Savaşları'nın başlaması", tur:"savas", onem:5, dunya:4, kapsam:"dis", yer_id:"",
  etiket:["askeri","savas","hanedan","konu-askeri","konu-hanedan"],
  d:"III. Edward'ın Fransa tahtı üzerindeki iddiasını resmen ileri sürmesiyle, aralıklarla 116 yıl sürecek olan Fransa-İngiltere çatışması başladı. Savaş yalnız bir hanedan anlaşmazlığı değil, iki krallığın millet kimliğinin şekillendiği uzun bir süreç olacaktı.",
  kaynak:"Larousse, Grande Encyclopédie (archive), «Cent Ans (guerre de)» https://www.larousse.fr/archives/grande-encyclopedie/page/2691 — «prononcé pour la troisième fois, le 24 mai 1337, la confiscation de la Guyenne»; standart ders kitabı bilgisi.", kapsam_genis:true },

{ kimlik:"m-008309", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «guerre de Cent Ans» https://www.larousse.fr/encyclopedie/divers/guerre_de_Cent_Ans/112327 — «le 24 juin 1340 ... remporter la bataille navale de L'Écluse» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1340-06-24", b:"Sluys Deniz Savaşı — Fransız donanmasının imhası", tur:"savas", onem:3, dunya:2, kapsam:"dis", yer_id:"",
  etiket:["askeri","konu-askeri"],
  d:"İngiliz filosu, Flanders açıklarında Fransız-Cenevizli donanmasını neredeyse tamamen yok etti ve Manş Denizi'nin denetimini yıllarca elinde tuttu. Yenilgi, savaşın ilk on yılında Fransa'nın stratejik inisiyatifi kaybettiğinin en açık göstergesiydi.",
  kaynak:"Larousse, Encyclopédie, «guerre de Cent Ans» https://www.larousse.fr/encyclopedie/divers/guerre_de_Cent_Ans/112327 — «le 24 juin 1340 ... remporter la bataille navale de L'Écluse»; standart ders kitabı bilgisi.", yer_kon:[51.308,3.383] },

{ kimlik:"m-008386", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «bataille de Crécy» https://www.larousse.fr/encyclopedie/divers/bataille_de_Cr%C3%A9cy/115102 — «mettant aux prises, le 26 août 1346, l'armée française de Philippe VI» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1346-08-26", b:"Crécy Savaşı — Fransız şövalye ordusunun bozgunu", tur:"savas", onem:4, dunya:3, kapsam:"dis", yer_id:"",
  etiket:["askeri","savas","konu-askeri"],
  d:"İngiliz uzun yaylı okçularının Fransız ağır süvarisini ezdiği Crécy, Ortaçağ Avrupası'nda şövalye savaş düzeninin sonunun habercisiydi. VI. Philippe'in ordusu ağır kayıp verdi; savaş, İngilizlerin Calais'yi kuşatmasının önünü açtı.",
  kaynak:"Larousse, Encyclopédie, «bataille de Crécy» https://www.larousse.fr/encyclopedie/divers/bataille_de_Cr%C3%A9cy/115102 — «mettant aux prises, le 26 août 1346, l'armée française de Philippe VI»; standart ders kitabı bilgisi.", yer_kon:[50.258,1.886] },

{ kimlik:"m-008399", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":true,  t:"1347-08-03", b:"Calais'nin İngilizlere düşmesi", tur:"toprak-kayip", onem:4, dunya:2, kapsam:"dis", yer_id:"Calais",
  etiket:["askeri","toprak-kayip","konu-askeri"],
  d:"On bir aylık kuşatmanın ardından şehir teslim oldu; Calais, ardından iki yüz yirmi yıl boyunca İngiliz Kraliyeti'nin kıta Avrupası'ndaki son kalesi olarak kaldı. 'Calais'nin altı burjuvası' anlatısı bu teslimiyetten doğdu.",
  kaynak:"standart ders kitabı bilgisi." },

{ kimlik:"m-008407", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «Peste noire» https://www.larousse.fr/encyclopedie/divers/Peste_noire/137765 — «se répandit en 1348-1349 en France, en Angleterre, en Italie» ; standart ders kitabı bilgisi — gün bilinmiyor, YYYY-01-01","toprak":false,  t:"1348-01-01", b:"Kara Ölüm'ün Fransa'yı vurması", tur:"kriz", onem:4, dunya:4, kapsam:"ic", yer_id:"Marsilya",
  etiket:["kriz","sosyal","konu-siyasi","konu-sosyal","afet","afet-salgin"],
  d:"Veba Marsilya limanından girip ülkeyi baştan başa kat etti; nüfusun üçte biri ile yarısı arasında bir kesimin öldüğü tahmin edilir. Salgın, feodal işgücü düzenini ve toprak sahipliğini derinden sarstı; savaşla birleşince XIV. yüzyılın Fransa'sını demografik çöküşe sürükledi.",
  kaynak:"Larousse, Encyclopédie, «Peste noire» https://www.larousse.fr/encyclopedie/divers/Peste_noire/137765 — «se répandit en 1348-1349 en France, en Angleterre, en Italie»; standart ders kitabı bilgisi." },

{ kimlik:"m-008534", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «guerre de Cent Ans» https://www.larousse.fr/encyclopedie/divers/guerre_de_Cent_Ans/112327 — «à la bataille de Poitiers (19 septembre 1356)» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1356-09-19", b:"Poitiers Savaşı — Kral II. Jean'ın esir alınması", tur:"savas", onem:4, dunya:3, kapsam:"dis", yer_id:"Poitiers",
  etiket:["askeri","savas","hanedan","konu-askeri","konu-hanedan"],
  d:"Kara Prens'in kuvvetleri Fransız ordusunu ikinci kez ağır yenilgiye uğrattı ve bizzat Kral II. Jean'ı esir aldı; kral dört yıl Londra'da rehin tutuldu. Kralın yokluğu, ülkede vergi ve otorite krizini tetikleyen bir siyasî boşluk doğurdu.",
  kaynak:"Larousse, Encyclopédie, «guerre de Cent Ans» https://www.larousse.fr/encyclopedie/divers/guerre_de_Cent_Ans/112327 — «à la bataille de Poitiers (19 septembre 1356)»; standart ders kitabı bilgisi." },

{ kimlik:"m-008560", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «jacquerie» https://www.larousse.fr/encyclopedie/divers/jacquerie/62999 — «Le premier effroi des Jacques se produit à Saint-Leu-d'Esserent ... le 28 mai 1358» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  odak_yer:["Senlis","Meaux","Paris"], t:"1358-05-28", b:"Jacquerie köylü ayaklanması", tur:"isyan", onem:4, dunya:2, kapsam:"ic", yer_id:"",
  etiket:["isyan","sosyal","konu-isyan","konu-sosyal"],
  d:"Kralın esaretinden ve savaşın yıkımından bunalan Kuzey Fransa köylüleri, kısa ama son derece kanlı bir ayaklanma başlattı; hareket birkaç hafta içinde soylular tarafından acımasızca bastırıldı. 'Jacquerie' terimi sonraki yüzyıllarda her köylü isyanı için kullanılan genel ad oldu.",
  kaynak:"Larousse, Encyclopédie, «jacquerie» https://www.larousse.fr/encyclopedie/divers/jacquerie/62999 — «Le premier effroi des Jacques se produit à Saint-Leu-d'Esserent ... le 28 mai 1358»; standart ders kitabı bilgisi.", kapsam_genis:true },

{ kimlik:"m-008579","toprak":true,  t:"1360-05-08", b:"Brétigny Antlaşması", tur:"antlasma", onem:4, dunya:3, kapsam:"dis", yer_id:"",
  etiket:["antlasma","toprak-kayip","konu-askeri","konu-diplomasi","toprak-kazanc","ingiltere"],
  d:"Ön anlaşma, Fransa'nın güneybatıdaki geniş topraklarını tam egemenlikle İngiltere'ye bırakıyordu. Kral II. Jean'ın fidyesi üç milyon altın kuron olarak belirlendi. Hukukça bağlayıcı metin, 24 Ekim'de Calais'te onaylanan antlaşmadır.",
  kaynak:"T. F. Tout, The Political History of England III, 1216-1377 (1905; archive.org in.ernet.dli.2015.81662, okundu 01.01.2027), s. 396-400", yer_kon:[48.47,1.47], taraflar:["akitanya-dukaligi"], ic_not:"BATI3-0101: ikiz m-024019 (1360-05-08, «Brétigny Antlaşması: III. Edward Akitanya'yı tam egemenlikle elde eder, Fransa tacı iddias») bu maddede birleştirildi; düşen zayıf/boş kaynak: Wikipedia 'Treaty of Brétigny' https://en.wikipedia.org/wiki/Treaty_of_Br%C3%A9tigny · BATI3-0101: ikiz m-008571 (1360-01-01, «Brétigny Antlaşması») bu maddede birleştirildi", kesinlik:"gun", yer:"Brétigny (Chartres yakını)", konum:[48.43,1.49] },

{ kimlik:"m-008611", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «Charles V le Sage» https://www.larousse.fr/encyclopedie/personnage/Charles_V_le_Sage/112823 — «le roi retourne se constituer prisonnier à Londres, où il meurt bientôt (8 avril 1364)» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1364-04-08", b:"V. Charles'ın tahta çıkışı", tur:"hukumdar", onem:4, dunya:1, kapsam:"ic", yer_id:"Reims",
  etiket:["hukumdar","idari","konu-idari","konu-hanedan"],
  d:"'Bilge' lakaplı V. Charles, kraliyet ordusunu ve maliyesini yeniden örgütleyerek 1370'lerde kaybedilen toprakların çoğunu geri aldı. Onun döneminde Louvre'da kurulan kraliyet kütüphanesi, sonraki Bibliothèque nationale'in çekirdeğini oluşturdu.",
  kaynak:"Larousse, Encyclopédie, «Charles V le Sage» https://www.larousse.fr/encyclopedie/personnage/Charles_V_le_Sage/112823 — «le roi retourne se constituer prisonnier à Londres, où il meurt bientôt (8 avril 1364)»; standart ders kitabı bilgisi." },

{ kimlik:"m-008772", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «Charles V le Sage» https://www.larousse.fr/encyclopedie/personnage/Charles_V_le_Sage/112823 — «en mourant le 16 septembre 1380, il laisse à son jeune fils un royaume» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1380-09-16", b:"VI. Charles'ın tahta çıkışı — çocuk kral dönemi", tur:"hukumdar", onem:3, dunya:1, kapsam:"ic", yer_id:"Paris",
  etiket:["hukumdar","taht","konu-hanedan"],
  d:"On bir yaşında tahta çıkan VI. Charles adına amcaları naiplik yaptı; ağır vergiler kentlerde isyanlara yol açtı (Maillotinler, 1382). Kralın 1392'den itibaren tekrarlayan akıl hastalığı nöbetleri, ülkeyi Armagnac-Burgonya iç savaşına sürükleyecekti.",
  kaynak:"Larousse, Encyclopédie, «Charles V le Sage» https://www.larousse.fr/encyclopedie/personnage/Charles_V_le_Sage/112823 — «en mourant le 16 septembre 1380, il laisse à son jeune fils un royaume»; standart ders kitabı bilgisi." },

{ kimlik:"m-009200", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «faction des Bourguignons» https://www.larousse.fr/encyclopedie/divers/faction_des_Bourguignons/109845 — «en faisant assassiner son rival Louis , duc d'Orléans (23 novembre 1407)» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1407-11-23", b:"Orléans Dükü'nün suikastı — Armagnac-Burgonya iç savaşının başlaması", tur:"kriz", onem:5, dunya:3, kapsam:"ic", yer_id:"Paris",
  etiket:["kriz","hanedan","isyan","suikast","konu-siyasi","konu-kisiler","konu-isyan","konu-hanedan"],
  d:"Burgonya Dükü Korkusuz Jean'ın adamları, kralın kardeşi Orléans Dükü Louis'yi Paris sokaklarında öldürttü; cinayet, on yıllardır süren hanedan içi rekabeti açık bir iç savaşa dönüştürdü. Bölünmüş Fransa, birkaç yıl sonra İngiliz istilasına karşı neredeyse hiç direnemeyecekti.",
  kaynak:"Larousse, Encyclopédie, «faction des Bourguignons» https://www.larousse.fr/encyclopedie/divers/faction_des_Bourguignons/109845 — «en faisant assassiner son rival Louis, duc d'Orléans (23 novembre 1407)»; standart ders kitabı bilgisi." },

{ kimlik:"m-009305", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «bataille d'Azincourt» https://www.larousse.fr/encyclopedie/divers/bataille_d_Azincourt/106999 — «bataille d'Azincourt (25 octobre 1415)» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1415-10-25", b:"Azincourt Savaşı", tur:"savas", onem:4, dunya:4, kapsam:"dis", yer_id:"",
  etiket:["askeri","savas","konu-askeri"],
  d:"V. Henry'nin sayıca çok daha küçük İngiliz ordusu, çamura saplanan Fransız şövalye kuvvetini neredeyse tamamen imha etti; Fransız soylularının büyük bölümü öldü ya da esir düştü. Bozgun, savaşın en karanlık on yılını başlattı ve beş yıl sonra Troyes Antlaşması'na giden yolu açtı.",
  kaynak:"Larousse, Encyclopédie, «bataille d'Azincourt» https://www.larousse.fr/encyclopedie/divers/bataille_d_Azincourt/106999 — «bataille d'Azincourt (25 octobre 1415)»; standart ders kitabı bilgisi.", yer_kon:[50.467,2.133] },

{ kimlik:"m-009358", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «traité de Troyes» https://www.larousse.fr/encyclopedie/divers/trait%C3%A9_de_Troyes/147556 — «traité de Troyes (21 mai 1420)» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı", t:"1420-05-21", b:"Troyes Antlaşması — İngiliz veraset iddiasının tescili", tur:"antlasma", onem:5, dunya:3, kapsam:"dis", 
  etiket:["antlasma","hanedan","toprak-kayip","konu-askeri","konu-diplomasi","konu-hanedan"],
  d:"VI. Charles, kızı Catherine'i V. Henry ile evlendirerek İngiliz kralını kendi vârisi ve naibi ilan etti; öz oğlu Dauphin Charles veraset dışı bırakıldı. Antlaşma iki tacı fiilen birleştirdi ve Fransa'nın bağımsız varlığını en kırılgan anına taşıdı.",
  kaynak:"Larousse, Encyclopédie, «traité de Troyes» https://www.larousse.fr/encyclopedie/divers/trait%C3%A9_de_Troyes/147556 — «traité de Troyes (21 mai 1420)»; standart ders kitabı bilgisi.", yer_id:"Troyes" },

{ kimlik:"m-009454", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «sainte Jeanne d'Arc» https://www.larousse.fr/encyclopedie/personnage/sainte_Jeanne_dArc/125788 — «après quelques assauts, les Anglais lèvent le siège le 8 mai» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1429-05-08", b:"Jeanne d'Arc'ın Orléans kuşatmasını kaldırması", tur:"savas", onem:5, dunya:4, kapsam:"dis", yer_id:"Orléans",
  etiket:["askeri","savas","din","konu-askeri","konu-din"],
  d:"Genç köylü kızı Jeanne d'Arc'ın önderliğindeki Fransız kuvvetleri, yedi aydır süren İngiliz kuşatmasını dokuz günde kırdı; zafer, savaşın gidişatını Fransa lehine çevirdi. Aynı yılın 17 Temmuz'unda Dauphin Charles, Reims'te VII. Charles olarak taç giydi — Troyes Antlaşması'nın fiilen çöküşüydü.",
  kaynak:"Larousse, Encyclopédie, «sainte Jeanne d'Arc» https://www.larousse.fr/encyclopedie/personnage/sainte_Jeanne_dArc/125788 — «après quelques assauts, les Anglais lèvent le siège le 8 mai»; standart ders kitabı bilgisi." },

{ kimlik:"m-009484", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «sainte Jeanne d'Arc» https://www.larousse.fr/encyclopedie/personnage/sainte_Jeanne_dArc/125788 — «livrée aux Anglais, qui la font périr le 30 mai sur le bûcher» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1431-05-30", b:"Jeanne d'Arc'ın Rouen'de yakılması", tur:"olum", onem:4, dunya:3, kapsam:"ic", yer_id:"Rouen",
  etiket:["din","siyaset","konu-siyasi","konu-kisiler","konu-din"],
  d:"Burgonyalılarca yakalanıp İngilizlere satılan Jeanne d'Arc, kilise mahkemesince sapkınlıkla suçlanıp diri diri yakıldı. 1456'da bir yeniden yargılama onu aklayacak, 1920'de Katolik Kilisesi onu azize ilan edecekti.",
  kaynak:"Larousse, Encyclopédie, «sainte Jeanne d'Arc» https://www.larousse.fr/encyclopedie/personnage/sainte_Jeanne_dArc/125788 — «livrée aux Anglais, qui la font périr le 30 mai sur le bûcher»; standart ders kitabı bilgisi." },

{ kimlik:"m-009520", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «traité d'Arras» https://www.larousse.fr/encyclopedie/divers/trait%C3%A9_d_Arras/106222 — «traité d'Arras (21 septembre 1435)» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":true,  t:"1435-09-21", b:"Arras Antlaşması — Burgonya'nın Fransa'ya dönüşü", tur:"antlasma", onem:4, dunya:2, kapsam:"ic", 
  etiket:["antlasma","diplomasi","konu-diplomasi"],
  d:"Burgonya Dükü İyi Philippe, VII. Charles ile barış yaparak İngiliz ittifakını terk etti; Armagnac-Burgonya bölünmesi böylece kapandı. Fransız cephesinin birleşmesi, savaşın son on sekiz yılında İngilizlerin geri püskürtülmesini mümkün kıldı.",
  kaynak:"Larousse, Encyclopédie, «traité d'Arras» https://www.larousse.fr/encyclopedie/divers/trait%C3%A9_d_Arras/106222 — «traité d'Arras (21 septembre 1435)»; standart ders kitabı bilgisi.", yer_id:"Arras" },

{ kimlik:"m-009620", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «Charles VII» https://www.larousse.fr/encyclopedie/personnage/Charles_VII/112825 — «L'organisation des compagnies d'ordonnance (1445) et des francs archers (1448)» ; standart ders kitabı bilgisi — gün bilinmiyor, YYYY-01-01","toprak":false,  odak_yer:["Paris"], t:"1445-01-01", b:"Compagnies d'ordonnance — daimî kraliyet ordusunun kurulması", tur:"reform", onem:4, dunya:2, kapsam:"ic", yer_id:"",
  etiket:["askeri","idari","reform","konu-askeri","konu-idari","konu-islahat"],
  d:"VII. Charles, savaş sonrası başıboş kalan paralı asker birliklerini disipline etmek için Avrupa'nın ilk daimî, maaşlı kraliyet ordusunu kurdu. Reform, kraliyetin vergilendirme ve askerî tekelini feodal beylerin elinden alan uzun sürecin başlangıcı sayılır.",
  kaynak:"Larousse, Encyclopédie, «Charles VII» https://www.larousse.fr/encyclopedie/personnage/Charles_VII/112825 — «L'organisation des compagnies d'ordonnance (1445) et des francs archers (1448)»; standart ders kitabı bilgisi.", kapsam_genis:true },

{ kimlik:"m-009740", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «guerre de Cent Ans» https://www.larousse.fr/encyclopedie/divers/guerre_de_Cent_Ans/112327 — «il est écrasé et tué le 17 juillet 1453 à la bataille de Castillon» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1453-07-17", b:"Castillon Savaşı — Yüzyıl Savaşları'nın fiilen sona ermesi", tur:"toprak-kazanc", onem:5, dunya:4, kapsam:"dis", yer_id:"",
  etiket:["askeri","savas","toprak-kazanc","konu-askeri"],
  d:"Fransız topçusunun ağır bastığı Castillon'da İngiliz kuvvetleri son büyük yenilgisini aldı; savaş sonunda İngiltere kıta Avrupası'nda yalnız Calais'yi elinde tuttu. Barış hiç imzalanmadı ama silahlı çatışma burada fiilen bitti; Fransa, Avrupa'nın en kalabalık ve merkezî krallığı olarak savaştan çıktı.",
  kaynak:"Larousse, Encyclopédie, «guerre de Cent Ans» https://www.larousse.fr/encyclopedie/divers/guerre_de_Cent_Ans/112327 — «il est écrasé et tué le 17 juillet 1453 à la bataille de Castillon»; standart ders kitabı bilgisi.", yer_kon:[44.85,-0.033] },

{ kimlik:"m-009832", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «Louis XI» https://www.larousse.fr/encyclopedie/personnage/Louis_XI/130423 — «Il intrigue contre Charles VII, qui meurt le 22 juillet 1461» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1461-07-22", b:"XI. Louis'nin tahta çıkışı", tur:"hukumdar", onem:4, dunya:1, kapsam:"ic", yer_id:"Reims",
  etiket:["hukumdar","idari","konu-idari","konu-hanedan"],
  d:"'Örümcek Kral' XI. Louis, entrika ve diplomasiyi savaştan üstün tutarak büyük feodal beyleri tek tek etkisizleştirdi. Onun döneminde kraliyet otoritesi, torunları için gerçek bir mutlak monarşinin temelini oluşturacak şekilde pekişti.",
  kaynak:"Larousse, Encyclopédie, «Louis XI» https://www.larousse.fr/encyclopedie/personnage/Louis_XI/130423 — «Il intrigue contre Charles VII, qui meurt le 22 juillet 1461»; standart ders kitabı bilgisi." },

{ kimlik:"m-009937", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «imprimerie» https://www.larousse.fr/encyclopedie/divers/imprimerie/60327 — «qui furent accueillis en 1470 dans le collège de la Sorbonne» ; standart ders kitabı bilgisi — gün bilinmiyor, YYYY-01-01","toprak":false,  t:"1470-01-01", b:"Fransa'nın ilk matbaasının Sorbonne'da kurulması", tur:"bilim", onem:3, dunya:2, kapsam:"ic", yer_id:"Paris",
  etiket:["bilim","kultur","imar","islahat","konu-bilim","konu-kultur","konu-imar","konu-islahat"],
  d:"Sorbonne'daki üç Alman matbaacı (Ulrich Gering ve ortakları), Fransa'da ilk basılı kitapları üretti. Gelişme, hümanist metinlerin ve hukuk kaynaklarının yayılma hızını Ortaçağ standartlarına göre kökten değiştirdi.",
  kaynak:"Larousse, Encyclopédie, «imprimerie» https://www.larousse.fr/encyclopedie/divers/imprimerie/60327 — «qui furent accueillis en 1470 dans le collège de la Sorbonne»; standart ders kitabı bilgisi." },


{ kimlik:"m-010138", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Grande Encyclopédie (archive), «Charles VIII» https://www.larousse.fr/archives/grande-encyclopedie/page/2866 — «Placé à la mort de son père, le 30 août 1483, sous la tutelle» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1483-08-30", b:"VIII. Charles'ın tahta çıkışı", tur:"hukumdar", onem:3, dunya:1, kapsam:"ic", yer_id:"Paris",
  etiket:["hukumdar","konu-hanedan"],
  d:"On üç yaşında tahta çıkan VIII. Charles adına kız kardeşi Anne de Beaujeu naiplik yaptı; dönemin en önemli siyasî başarısı 1488 Verger Savaşı sonrası Bretanya'nın fiilen kraliyet nüfuzuna girmesiydi. Kralın kendisi 1494'te İtalya'ya sefer düzenleyerek yeni bir çağın kapısını açacaktı.",
  kaynak:"Larousse, Grande Encyclopédie (archive), «Charles VIII» https://www.larousse.fr/archives/grande-encyclopedie/page/2866 — «Placé à la mort de son père, le 30 août 1483, sous la tutelle»; standart ders kitabı bilgisi." },


{ kimlik:"m-010260", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Dictionnaire de l'Histoire de France (2005), «Charles VIII» https://www.larousse.fr/archives/histoire_de_france/page/213 — «à la tête des troupes qui franchissent les Alpes le 2 septembre 1494» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":true,  odak_yer:["Milano","Floransa","Roma","Napoli"], t:"1494-09-02", b:"İtalyan Savaşları'nın başlaması — VIII. Charles'ın Napoli seferi", tur:"savas", onem:5, dunya:4, kapsam:"dis", yer_id:"",
  etiket:["askeri","savas","konu-askeri"],
  d:"Napoli tahtı üzerindeki hanedan iddiasıyla İtalya'yı istila eden VIII. Charles, altmış yıl sürecek ve bütün büyük Avrupa güçlerini İtalya'da karşı karşıya getirecek savaşlar dizisini başlattı. Sefer aynı zamanda Fransız soylularını İtalyan Rönesansı'nın sanat ve mimarisiyle doğrudan temasa geçirdi.",
  kaynak:"Larousse, Dictionnaire de l'Histoire de France (2005), «Charles VIII» https://www.larousse.fr/archives/histoire_de_france/page/213 — «à la tête des troupes qui franchissent les Alpes le 2 septembre 1494»; standart ders kitabı bilgisi.", kapsam_genis:true },

{ kimlik:"m-010569", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «Louis XII» https://www.larousse.fr/encyclopedie/personnage/Louis_XII/130424 — «Il meurt quelques semaines plus tard (1 er janvier 1515), laissant la couronne» ; standart ders kitabı bilgisi — gün belirsiz, YYYY-01-01","toprak":false,  t:"1515-01-01", b:"I. François'nın tahta çıkışı", tur:"hukumdar", onem:5, dunya:2, kapsam:"ic", yer_id:"Paris",
  etiket:["hukumdar","kultur","konu-hanedan","konu-kultur"],
  d:"I. François, Fransız Rönesansı'nın en görkemli hâmisi ve Kanûnî Sultan Süleyman'la ittifaka giden dış politikanın mimarı olarak tahta çıktı. Onun otuz iki yıllık saltanatı, sanat, mimari ve merkezî devlet inşasında bir dönüm noktasıdır.",
  kaynak:"Larousse, Encyclopédie, «Louis XII» https://www.larousse.fr/encyclopedie/personnage/Louis_XII/130424 — «Il meurt quelques semaines plus tard (1 er janvier 1515), laissant la couronne»; standart ders kitabı bilgisi." },

{ kimlik:"m-010586", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Grande Encyclopédie (archive), «Suisse» https://www.larousse.fr/archives/grande-encyclopedie/page/13098 — «ils furent vaincus par François I er à Marignan les 13 et 14 septembre 1515» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1515-09-14", b:"Marignano Savaşı", tur:"savas", onem:4, dunya:3, kapsam:"dis", yer_id:"",
  etiket:["askeri","savas","konu-askeri"],
  d:"I. François'nın kişisen komuta ettiği Fransız ordusu, İsviçre paralı askerlerini iki günlük çarpışmada bozguna uğratıp Milano'yu ele geçirdi. Zafer, genç kralın askerî prestijini pekiştirdi ve 1516 Fribourg 'Ebedî Barışı' ile İsviçre'yi Fransız müttefikine dönüştürdü.",
  kaynak:"Larousse, Grande Encyclopédie (archive), «Suisse» https://www.larousse.fr/archives/grande-encyclopedie/page/13098 — «ils furent vaincus par François I er à Marignan les 13 et 14 septembre 1515»; standart ders kitabı bilgisi.", yer_kon:[45.356,9.328] },

{ kimlik:"m-010610", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Dictionnaire de l'Histoire de France (2005), «concordat» https://www.larousse.fr/archives/histoire_de_france/page/289 — «concordat de Bologne, signé par François I er et Léon X le 18 août 1516» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1516-08-18", b:"Bologna Konkordatosu", tur:"reform", onem:4, dunya:2, kapsam:"ic", yer_id:"",
  etiket:["din","idari","reform","konu-idari","konu-din","konu-islahat"],
  d:"Papa X. Leo ile imzalanan anlaşma, Fransız kralına ülke içindeki üst düzey kilise atamalarını (piskopos, başrahip) belirleme hakkı verdi; karşılığında papalık vergi gelirlerinin bir kısmını korudu. Fransız kilisesinin krallığa bağımlılığı ('Gallikanizm') bu anlaşmayla kurumsallaştı.",
  kaynak:"Larousse, Dictionnaire de l'Histoire de France (2005), «concordat» https://www.larousse.fr/archives/histoire_de_france/page/289 — «concordat de Bologne, signé par François I er et Léon X le 18 août 1516»; standart ders kitabı bilgisi.", yer_kon:[44.495,11.343] },

{ kimlik:"m-010686", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «Charles Quint» https://www.larousse.fr/encyclopedie/personnage/Charles_V/112815 — «Élu le 28 juin 1519, il coiffe la couronne impériale le 23 octobre 1520» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1519-06-28", b:"I. François'nın Kutsal Roma-Germen İmparatorluğu seçiminde Charles'a yenilmesi", tur:"kriz", onem:4, dunya:3, kapsam:"dis", yer_id:"Frankfurt",
  etiket:["diplomasi","siyaset","konu-siyasi","konu-diplomasi"],
  d:"Fugger bankerlerinin finanse ettiği rüşvet kampanyasıyla İspanya Kralı Charles, imparator seçildi ve I. François'nın imparatorluk hırsı sona erdi. Yenilgi, iki hükümdar arasında ölene kadar sürecek kişisel ve jeopolitik rekabetin başlangıcı oldu — Osmanlı ile ittifakın da temel motivasyonu buydu.",
  kaynak:"Larousse, Encyclopédie, «Charles Quint» https://www.larousse.fr/encyclopedie/personnage/Charles_V/112815 — «Élu le 28 juin 1519, il coiffe la couronne impériale le 23 octobre 1520»; standart ders kitabı bilgisi." },

{ kimlik:"m-010796", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «bataille de Pavie» https://www.larousse.fr/encyclopedie/divers/bataille_de_Pavie/137310 — «bataille de Pavie (24 février 1525)» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1525-02-24", b:"Pavia Savaşı — I. François'nın esir düşmesi", tur:"savas", onem:5, dunya:4, kapsam:"dis", yer_id:"",
  etiket:["askeri","savas","hanedan","konu-askeri","konu-hanedan"],
  d:"İspanyol-imparatorluk kuvvetleri Fransız ordusunu Pavia'da ağır yenilgiye uğrattı ve bizzat I. François'yı esir aldı; kral 'her şeyimi kaybettim, onurum ve canım dışında' diye yazdı. Esaret, on ay sonra Madrid Antlaşması'nı ve dolayısıyla Fransa'nın Osmanlı'ya elçi göndererek ittifak aramasını doğrudan tetikledi.",
  kaynak:"Larousse, Encyclopédie, «bataille de Pavie» https://www.larousse.fr/encyclopedie/divers/bataille_de_Pavie/137310 — «bataille de Pavie (24 février 1525)»; standart ders kitabı bilgisi.", yer_kon:[45.185,9.158] },

{ kimlik:"m-010801","toprak":false,  t:"1525-12-06", b:"Kanûnî Sultan Süleyman'ın Fransız elçisi Frangipani'yi kabulü", tur:"diplomasi", onem:4, dunya:3, kapsam:"dis", yer_id:"İstanbul",
  etiket:["diplomasi","ittifak","konu-diplomasi"],
  d:"Esaretteki I. François'nın annesi Louise de Savoie'nın gönderdiği elçi Jean Frangipani, İstanbul'da kabul edildi ve Kanûnî'den Habsburglara karşı destek istedi. Bu temas, on bir yıl sonra imzalanacak kapitülasyonların ve iki devlet arasındaki uzun diplomatik ilişkinin ilk somut adımıydı.",
  kaynak:"TDV `fransa` maddesi (islamansiklopedisi.org.tr/fransa, canlı, gövdesi okundu)" },

{ kimlik:"m-010806", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «traité de Madrid» https://www.larousse.fr/encyclopedie/divers/trait%C3%A9_de_Madrid/131031 — «traité de Madrid (14 janvier 1526)» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":true,  t:"1526-01-14", b:"Madrid Antlaşması — I. François'nın serbest bırakılması", tur:"antlasma", onem:4, dunya:3, kapsam:"dis", yer_id:"Madrid",
  etiket:["antlasma","toprak-kayip","konu-askeri","konu-diplomasi"],
  d:"Burgonya'yı Habsburglara bırakmayı ve oğullarını rehin vermeyi kabul eden François, serbest bırakılır bırakılmaz antlaşmayı 'zorla imzalatıldığı' gerekçesiyle tanımadığını ilan etti. Antlaşmanın çökmesi, Habsburg-Fransa savaşlarının yeni bir turunu başlattı.",
  kaynak:"Larousse, Encyclopédie, «traité de Madrid» https://www.larousse.fr/encyclopedie/divers/trait%C3%A9_de_Madrid/131031 — «traité de Madrid (14 janvier 1526)»; standart ders kitabı bilgisi." },

{ kimlik:"m-010875", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «Collège de France» https://www.larousse.fr/encyclopedie/divers/Coll%C3%A8ge_de_France/114082 — «dont l'origine remonte à François I er (1530)» ; standart ders kitabı bilgisi — gün bilinmiyor, YYYY-01-01","toprak":false,  t:"1530-01-01", b:"Collège de France'ın kurulması", tur:"bilim", onem:4, dunya:2, kapsam:"ic", yer_id:"Paris",
  etiket:["bilim","kultur","reform","konu-bilim","konu-kultur","konu-islahat"],
  d:"I. François, Sorbonne'un skolastik tekeli dışında, hümanist bilginlerin İbranice, Yunanca ve matematik okuttuğu 'Kral Okutmanları' kurumunu tesis etti. Kurum bugün de akademik özerkliğiyle Fransız yüksek öğreniminin en özgün kurumlarından biri olarak varlığını sürdürüyor.",
  kaynak:"Larousse, Encyclopédie, «Collège de France» https://www.larousse.fr/encyclopedie/divers/Coll%C3%A8ge_de_France/114082 — «dont l'origine remonte à François I er (1530)»; standart ders kitabı bilgisi." },

{ kimlik:"m-010945", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «affaire des Placards» https://www.larousse.fr/encyclopedie/divers/affaire_des_Placards/138365 — «dans la nuit du 17 au 18 octobre 1534» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1534-10-18", b:"Placard'lar Olayı — Protestan bildirilerinin yayılması", tur:"din", onem:4, dunya:2, kapsam:"ic", yer_id:"Paris",
  etiket:["din","kriz","konu-siyasi","konu-din"],
  d:"Kralın yatak odası kapısına kadar asılan, Katolik ayin ekmeğini alaya alan Protestan bildiriler, I. François'nın önceki hoşgörülü tutumunu bir gecede değiştirdi ve sert bir zulüm dalgası başlattı. Olay, sonraki yarım yüzyıl sürecek Din Savaşları'nın habercisi sayılır.",
  kaynak:"Larousse, Encyclopédie, «affaire des Placards» https://www.larousse.fr/encyclopedie/divers/affaire_des_Placards/138365 — «dans la nuit du 17 au 18 octobre 1534»; standart ders kitabı bilgisi." },

{ kimlik:"m-010982", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] TDV `fransa`: \"18 Şubat 1536’da, I. François adına elçi Jean de la Forest ile Kanûnî adına Sadrazam Makbul İbrâhim Paşa arasında Fransa’ya ticarî imtiyazlar tanıyan bir anlaşma gerçekleştirildi.\" (künyedeki mükerrer maddeden taşındı; birebirliği sınandı; önceki tırnaklı özetleme TDV gövdesinde birebir YOKTU, kaldırıldı) ¦ TDV `imtiyazat`: 1536 metni \"sultan tarafından tasdik edilmeden kaldı\"; ilk tasdikli genel kapitülasyon 18 Ekim 1569 — TDV'nin iki maddesi burada ayrışır; D2'de TDV günü yazılmıştı; mükerrer olarak kaldırıldı","toprak":false,  t:"1536-02-18", b:"Osmanlı-Fransız Kapitülasyonları'nın imzalanması", tur:"antlasma", onem:5, dunya:3, kapsam:"dis", yer_id:"İstanbul",
  etiket:["antlasma","ittifak","diplomasi","konu-diplomasi","konu-ekonomi"],
  ic_not_ham3_d:"Fransız elçisi Jean de la Forest ile Sadrazam İbrahim Paşa arasında imzalanan ticari kapitülasyon anlaşması, Osmanlı'nın bir Hıristiyan devletle imzaladığı ilk büyük ayrıcalık anlaşmasıydı ve iki asır sürecek Fransız-Osmanlı yakınlaşmasının hukukî temelini kurdu. Anlaşma, Habsburg gücünü dengelemek isteyen I. François'nın stratejisinin doğrudan sonucuydu. TDV `imtiyazat` maddesine göre bu metin İbrahim Paşa'nın idamı yüzünden padişahça tasdik edilmemiş bir taslak olarak kaldı; Fransa'ya verilen ilk tasdikli genel kapitülasyon 18 Ekim 1569 tarihlidir.", d:"Fransız elçisi Jean de la Forest ile Sadrazam İbrahim Paşa arasında imzalanan ticari kapitülasyon anlaşması, Osmanlı'nın bir Hıristiyan devletle imzaladığı ilk büyük ayrıcalık anlaşmasıydı ve iki asır sürecek Fransız-Osmanlı yakınlaşmasının hukukî temelini kurdu. Anlaşma, Habsburg gücünü dengelemek isteyen I. François'nın stratejisinin doğrudan sonucuydu. TDV maddesine göre bu metin İbrahim Paşa'nın idamı yüzünden padişahça tasdik edilmemiş bir taslak olarak kaldı; Fransa'ya verilen ilk tasdikli genel kapitülasyon 18 Ekim 1569 tarihlidir.",
  kaynak:"TDV `fransa`: \"18 Şubat 1536’da, I. François adına elçi Jean de la Forest ile Kanûnî adına Sadrazam Makbul İbrâhim Paşa arasında Fransa’ya ticarî imtiyazlar tanıyan bir anlaşma gerçekleştirildi.\" (birebirliği sınandı; önceki tırnaklı özetleme TDV gövdesinde birebir YOKTU, kaldırıldı) · TDV `imtiyazat`: 1536 metni \"sultan tarafından tasdik edilmeden kaldı\"; ilk tasdikli genel kapitülasyon 18 Ekim 1569 — TDV'nin iki maddesi burada ayrışır", ic_not_kaynak:"daha önce künyede 1536-01-01 yazılıydı, kaynaksızdı" },

{ kimlik:"m-011033", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «ordonnance de Villers-Cotterêts» https://www.larousse.fr/encyclopedie/oeuvre/ordonnance_de_Villers-Cotter%C3%AAts/149015 — «ordonnance de Villers-Cotterêts (août 1539)» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1539-01-01", b:"Villers-Cotterêts Fermanı — Fransızcanın resmî idare dili olması", tur:"reform", onem:4, dunya:1, kapsam:"ic", yer_id:"",
  etiket:["idari","reform","kultur","konu-idari","konu-kultur","konu-islahat"],
  d:"Ferman, bütün resmî ve hukukî belgelerin Latince yerine Fransızca yazılmasını zorunlu kıldı ve doğum-ölüm kayıtlarının tutulmasını devlete bağladı. Fransızcanın idare dili olarak kurumsallaşması, ülkenin dilsel-idari birliğinin en erken ve kalıcı adımlarından biridir.",
  kaynak:"Larousse, Encyclopédie, «ordonnance de Villers-Cotterêts» https://www.larousse.fr/encyclopedie/oeuvre/ordonnance_de_Villers-Cotter%C3%AAts/149015 — «ordonnance de Villers-Cotterêts (août 1539)»; standart ders kitabı bilgisi.", yer_kon:[49.25,3.086], ic_not_t:"gün yalnız güvensiz kaynakta: 1539-08-10; güvenilir kaynağın tarihi: 1539-08; 14 Ekim 2026 Emre kararıyla yıla indirildi (TEYIT-KARAR-1014)" },

{ kimlik:"m-011091","toprak":false,  t:"1543-01-01", b:"Toulon'un Osmanlı donanmasına üs olarak açılması", tur:"ittifak", onem:4, dunya:3, kapsam:"dis", yer_id:"Toulon",
  etiket:["ittifak","askeri","konu-askeri","konu-diplomasi"],
  d:"Barbaros Hayreddin Paşa komutasındaki Osmanlı donanması, Nice'e karşı ortak harekât sonrası kışı Fransız limanı Toulon'da geçirdi; şehir camiye çevrilen bir kiliseyle geçici bir Osmanlı üssüne dönüştü. Bu, bir Hıristiyan Avrupa gücünün Osmanlı donanmasına açıkça üs verdiği ilk ve tek örnektir.",
  kaynak:"TDV `fransa` maddesi (canlı) — 1543'te Nice'ye karşı ortak deniz harekâtı · Toulon kışlaması standart ders kitabı bilgisidir, gün belirsiz" },

{ kimlik:"m-011142", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Persée, «Les actes de Henri II, roi de France», Journal des savants (1980), https://www.persee.fr/doc/jds_0021-8103_1980_num_1_1_1409 — «couvrant l'année 1547 depuis le 31 mars, jour de l'avènement de Henri II» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1547-03-31", b:"II. Henri'nin tahta çıkışı", tur:"hukumdar", onem:3, dunya:1, kapsam:"ic", yer_id:"Paris",
  etiket:["hukumdar","konu-hanedan"],
  d:"I. François'nın oğlu II. Henri, babasının Habsburg karşıtı siyasetini ve İtalyan Savaşları'nı sürdürdü; saltanatı, eşi Catherine de Médicis'in sonraki otuz yıl Fransız siyasetinde belirleyici rol oynayacağı bir dönemin de başlangıcıydı.",
  kaynak:"Persée, «Les actes de Henri II, roi de France», Journal des savants (1980), https://www.persee.fr/doc/jds_0021-8103_1980_num_1_1_1409 — «couvrant l'année 1547 depuis le 31 mars, jour de l'avènement de Henri II»; standart ders kitabı bilgisi." },

// 🔴 `dunya` 3 → 4 (22 Ağustos 2026). `arac/denetle_kronoloji.py`nin ⑧. dalı
// (dosyalar arası tutarlılık) bu olayı YAKALADI: fransa 3 · italya 4 · ispanya 3.
// Hüküm oy çokluğuyla DEĞİL, skalanın kendi tanımıyla verildi:
//   `4` = "iki ya da daha çok BÜYÜK GÜCÜN sınırını değiştiren, bölgeyi
//          yeniden çizen"
// Cateau-Cambrésis 65 yıllık İtalyan Savaşları'nı bitirdi, İspanya'nın
// İtalya'daki hâkimiyetini 150 yıl için tescil etti, ve Fransa · İspanya ·
// Savoia · İngiltere'nin sınırlarını birden değiştirdi. ⇒ 4.
// 📌 Azınlıkta kalan (italya=4) DOĞRUYDU. Çoğunluğa uymak yanlış olurdu —
// bu, "veri doğru, rapor yanlış" dersinin puanlama yüzü.
{ kimlik:"m-011361", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «paix du Cateau-Cambrésis» https://www.larousse.fr/encyclopedie/divers/paix_du_Cateau-Cambr%C3%A9sis/112114 — «le second entre la France et l'Espagne (3 avril)» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":true,  t:"1559-04-03", b:"Cateau-Cambrésis Antlaşması — İtalyan Savaşları'nın sona ermesi", tur:"antlasma", onem:4, dunya:4, kapsam:"dis", yer_id:"",
  etiket:["antlasma","toprak-kayip","konu-askeri","konu-diplomasi"],
  d:"Altmış beş yıllık İtalyan Savaşları'nı bitiren antlaşmayla Fransa İtalya'daki iddialarının çoğundan vazgeçti ama Calais'yi İngiltere'den geri aldı. Barış, iki büyük Katolik gücü artık kendi ülkelerindeki Protestan hareketiyle yüzleşmeye serbest bıraktı.",
  kaynak:"Larousse, Encyclopédie, «paix du Cateau-Cambrésis» https://www.larousse.fr/encyclopedie/divers/paix_du_Cateau-Cambr%C3%A9sis/112114 — «le second entre la France et l'Espagne (3 avril)»; standart ders kitabı bilgisi.", yer_kon:[50.097,3.539] },

{ kimlik:"m-011366", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «Henri II» https://www.larousse.fr/encyclopedie/personnage/Henri_II/123592 — «blessé ... (30 juin 1559). La mort du souverain (10 juillet)» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1559-07-10", b:"II. Henri'nin turnuva kazasında ölümü", tur:"olum", onem:4, dunya:1, kapsam:"ic", yer_id:"Paris",
  etiket:["hanedan","kriz","konu-siyasi","konu-kisiler","konu-hanedan"],
  d:"Barış kutlamaları sırasında düzenlenen bir mızrak turnuvasında gözüne kırık mızrak parçası saplanan kral on gün sonra öldü. Ölümü, zayıf ve genç Valois kral çocuklarının döneminde Catherine de Médicis'in fiilî naipliğini ve Din Savaşları'na giden siyasî boşluğu başlattı.",
  kaynak:"Larousse, Encyclopédie, «Henri II» https://www.larousse.fr/encyclopedie/personnage/Henri_II/123592 — «blessé ... (30 juin 1559). La mort du souverain (10 juillet)»; standart ders kitabı bilgisi." },

{ kimlik:"m-011398", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «massacre de Wassy» https://www.larousse.fr/encyclopedie/divers/massacre_de_Wassy/149559 — «massacre de Wassy (1 er mars 1562)» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1562-03-01", b:"Wassy Katliamı — Din Savaşları'nın başlaması", tur:"din", onem:5, dunya:4, kapsam:"ic", yer_id:"",
  etiket:["din","kriz","isyan","konu-siyasi","konu-isyan","konu-din"],
  d:"Guise Dükü'nün adamlarının bir Protestan (Huguenot) ayin toplantısını basıp onlarca kişiyi öldürmesi, otuz altı yıl aralıklarla sürecek Din Savaşları'nın fiilî başlangıcı oldu. Sekiz ayrı savaş dalgasıyla Fransa, yüzyılın geri kalanında dinî bölünmeyle iç içe geçmiş bir iç savaş sarmalına girdi.",
  kaynak:"Larousse, Encyclopédie, «massacre de Wassy» https://www.larousse.fr/encyclopedie/divers/massacre_de_Wassy/149559 — «massacre de Wassy (1 er mars 1562)»; standart ders kitabı bilgisi.", yer_kon:[48.5,4.683] },

{ kimlik:"m-011558", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «la Saint-Barthélemy» https://www.larousse.fr/encyclopedie/divers/la_Saint-Barth%C3%A9lemy/142107 — «Massacre de protestants qui eut lieu principalement à Paris le 24 août 1572» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1572-08-24", b:"Aziz Bartelmi Katliamı", tur:"din", onem:4, dunya:4, kapsam:"ic", yer_id:"Paris",
  etiket:["din","kriz","isyan","konu-siyasi","konu-isyan","konu-din"],
  d:"Kraliyet düğünü vesilesiyle Paris'te toplanan Huguenot soylularının hedef alındığı katliam, birkaç gün içinde başkentte ve taşrada on binlerce Protestanın ölümüyle sonuçlandı. Katliam, Katolik-Protestan uzlaşmasının Fransa'da onlarca yıl daha imkânsız kalacağının kanıtı oldu ve Avrupa'da derin bir infial yarattı.",
  kaynak:"Larousse, Encyclopédie, «la Saint-Barthélemy» https://www.larousse.fr/encyclopedie/divers/la_Saint-Barth%C3%A9lemy/142107 — «Massacre de protestants qui eut lieu principalement à Paris le 24 août 1572»; standart ders kitabı bilgisi." },

{ kimlik:"m-011793", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «Henri III» https://www.larousse.fr/encyclopedie/personnage/Henri_III/123594 — «le 1 er août 1589, il accepte de recevoir un moine dominicain ... Jacques Clément» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1589-08-01", b:"III. Henri'nin suikastı ve Valois hanedanının sona ermesi", tur:"hanedan", onem:5, dunya:3, kapsam:"ic", yer_id:"Paris",
  etiket:["hanedan","din","kriz","suikast","konu-siyasi","konu-kisiler","konu-hanedan","konu-din"],
  d:"Fanatik bir keşiş tarafından bıçaklanarak öldürülen III. Henri'nin ölümüyle iki buçuk asırlık Valois hanedanı sona erdi ve taç, Protestan Navarre Kralı Henri'ye (IV. Henri) geçerek Bourbon hanedanını başlattı. Katolik Birliği'nin bir Protestan kralı tanımayı reddetmesi savaşı dört yıl daha uzattı.",
  kaynak:"Larousse, Encyclopédie, «Henri III» https://www.larousse.fr/encyclopedie/personnage/Henri_III/123594 — «le 1 er août 1589, il accepte de recevoir un moine dominicain ... Jacques Clément»; standart ders kitabı bilgisi." },

{ kimlik:"m-011849", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «Henri IV» https://www.larousse.fr/encyclopedie/personnage/Henri_IV/123595 — «abjure solennellement la foi protestante en la basilique de Saint-Denis, le 25 juillet 1593» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1593-07-25", b:"IV. Henri'nin Katolikliğe geçişi", tur:"din", onem:5, dunya:2, kapsam:"ic", yer_id:"Paris",
  etiket:["din","siyaset","konu-siyasi","konu-din"],
  d:"'Paris bir ayine değer' sözüyle özdeşleşen dönüşüm, IV. Henri'ye başkentin ve Katolik çoğunluğun kapılarını açtı; kral ertesi yıl Paris'e resmen girdi. Pragmatik karar, Din Savaşları'nı fiilen bitiren siyasî uzlaşmanın önünü açtı.",
  kaynak:"Larousse, Encyclopédie, «Henri IV» https://www.larousse.fr/encyclopedie/personnage/Henri_IV/123595 — «abjure solennellement la foi protestante en la basilique de Saint-Denis, le 25 juillet 1593»; standart ders kitabı bilgisi." },

{ kimlik:"m-011919","toprak":false,  t:"1598-04-13", b:"Nantes Fermanı — Din Savaşları'nın hukuken sona ermesi", tur:"reform", onem:5, dunya:4, kapsam:"ic", yer_id:"Nantes",
  etiket:["din","reform","kanun","konu-din","konu-islahat","konu-hukuk"],
  d:"IV. Henri, Protestanlara belirli şehirlerde ibadet, siyasî haklar ve kalelerini koruma güvencesi vererek Avrupa'da eşi görülmemiş bir dinî tahammül düzenlemesi yaptı. Ferman, 1685'te Nantes'ın İlgası'na kadar seksen yedi yıl yürürlükte kalacak ve Fransa'yı dönemin en istikrarlı büyük devletine dönüştürecekti.",
  kaynak:"TDV İslâm Ansiklopedisi, «fransa» (islamansiklopedisi.org.tr/fransa) ve «reform» maddesi: Din savaşlarına 1598'de Nantes fermanıyla son verildi [yalnız yıl teyitli; gün teyitsiz]" },

{ kimlik:"m-012072", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «Samuel de Champlain» https://www.larousse.fr/encyclopedie/personnage/Samuel_de_Champlain/112648 — «Le 3 juillet 1608, Champlain fonde Québec» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":true,  t:"1608-07-03", b:"Samuel de Champlain'in Québec'i kurması", tur:"kesif", onem:3, dunya:2, kapsam:"dis", 
  etiket:["kesif","toprak-kazanc","konu-askeri","konu-kesif"],
  d:"Champlain'in Saint Lawrence Nehri kıyısında kurduğu yerleşim, Yeni Fransa sömürgesinin ve sonraki Kanada Fransız varlığının çekirdeği oldu. Bu tarihten itibaren Fransa, Kuzey Amerika'da İngiltere ile yüzyıl sürecek bir sömürge rekabetine girdi.",
  kaynak:"Larousse, Encyclopédie, «Samuel de Champlain» https://www.larousse.fr/encyclopedie/personnage/Samuel_de_Champlain/112648 — «Le 3 juillet 1608, Champlain fonde Québec»; standart ders kitabı bilgisi.", yer_id:"Quebec" },

{ kimlik:"m-012097", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «Henri IV» https://www.larousse.fr/encyclopedie/personnage/Henri_IV/123595 — «Le 14 mai, Henri IV décide d'aller rendre visite à Sully» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1610-05-14", b:"IV. Henri'nin suikastı", tur:"olum", onem:5, dunya:2, kapsam:"ic", yer_id:"Paris",
  etiket:["hanedan","kriz","suikast","konu-siyasi","konu-kisiler","konu-hanedan"],
  d:"Katolik fanatik François Ravaillac'ın hançeriyle öldürülen IV. Henri'nin ardından dokuz yaşındaki XIII. Louis tahta çıktı; annesi Marie de Médicis'in naipliği ülkeyi yeniden soylu isyanlarına ve siyasî istikrarsızlığa sürükledi. Suikast, Bourbon hanedanının ilk büyük krizi oldu.",
  kaynak:"Larousse, Encyclopédie, «Henri IV» https://www.larousse.fr/encyclopedie/personnage/Henri_IV/123595 — «Le 14 mai, Henri IV décide d'aller rendre visite à Sully»; standart ders kitabı bilgisi." },

{ kimlik:"m-012225", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «cardinal de Richelieu» https://www.larousse.fr/encyclopedie/personnage/Armand_Jean_du_Plessis_cardinal_de_Richelieu/140941 — «Richelieu parut au Conseil du roi le 29 avril 1624» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1624-04-29", b:"Richelieu'nün kral başdanışmanı olması", tur:"idari", onem:5, dunya:2, kapsam:"ic", yer_id:"Paris",
  etiket:["idari","siyaset","reform","konu-siyasi","konu-idari","konu-islahat"],
  d:"Kardinal Richelieu, XIII. Louis'nin baş bakanı olarak kraliyet konseyine girdi ve on sekiz yıl boyunca Fransa'yı merkezî mutlakiyete taşıyan reformları yönetecekti: soylu kalelerinin yıkılması, taşra valilerinin ('intendant') denetimi, Habsburg karşıtı dış siyaset. Onun yönetimi, XIV. Louis'nin mutlakiyetinin doğrudan hazırlayıcısıdır.",
  kaynak:"Larousse, Encyclopédie, «cardinal de Richelieu» https://www.larousse.fr/encyclopedie/personnage/Armand_Jean_du_Plessis_cardinal_de_Richelieu/140941 — «Richelieu parut au Conseil du roi le 29 avril 1624»; standart ders kitabı bilgisi." },

{ kimlik:"m-012340", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Académie française (site officiel), «Inauguration du musée du cardinal de Richelieu» https://www.academie-francaise.fr/inauguration-du-musee-du-cardinal-de-richelieu — «Des lettres patentes du roi Louis XIII, datées du 29 janvier 1635» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1635-01-29", b:"Académie française'in kurulması", tur:"bilim", onem:3, dunya:1, kapsam:"ic", yer_id:"Paris",
  etiket:["kultur","bilim","konu-bilim","konu-kultur"],
  d:"Richelieu'nün himayesinde kurulan akademi, Fransız dilinin sözlüğünü ve dilbilgisi kurallarını standartlaştırmayı ve edebî üretimi devlet himayesi altına almayı hedefledi. Kurum bugün de dilin resmî bekçisi sıfatıyla varlığını sürdürüyor.",
  kaynak:"Académie française (site officiel), «Inauguration du musée du cardinal de Richelieu» https://www.academie-francaise.fr/inauguration-du-musee-du-cardinal-de-richelieu — «Des lettres patentes du roi Louis XIII, datées du 29 janvier 1635»; standart ders kitabı bilgisi." },

{ kimlik:"m-012341", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Dictionnaire de l'Histoire de France (2005), «Trente Ans (guerre de)» https://www.larousse.fr/archives/histoire_de_france/page/1228 — «Le 19 mai, la déclaration de guerre de Louis XIII fut portée au cardinal infant» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1635-05-19", b:"Fransa'nın Otuz Yıl Savaşları'na resmen girmesi", tur:"savas", onem:4, dunya:4, kapsam:"dis", 
  etiket:["askeri","savas","konu-askeri"],
  d:"Katolik Fransa, mezhep çıkarını değil devlet çıkarını önceleyerek Protestan İsveç'in yanında Katolik Habsburglara savaş açtı; Richelieu'nün bu tercihi 'raison d'état' (devlet aklı) siyasetinin en çarpıcı örneğidir. On üç yıl sürecek savaş Fransa'yı mali olarak tükenme noktasına getirecek ama sonunda kıtanın en güçlü devleti olarak çıkaracaktı.",
  kaynak:"Larousse, Dictionnaire de l'Histoire de France (2005), «Trente Ans (guerre de)» https://www.larousse.fr/archives/histoire_de_france/page/1228 — «Le 19 mai, la déclaration de guerre de Louis XIII fut portée au cardinal infant»; standart ders kitabı bilgisi.", yer_id:"Paris" },

{ kimlik:"m-012366", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «Discours de la méthode» https://www.larousse.fr/encyclopedie/oeuvre/Discours_de_la_m%C3%A9thode_pour_bien_conduire_sa_raison_et_chercher_la_v%C3%A9rit%C3%A9_dans_les_sciences/116612 — «Par Descartes (1637). Cet ouvrage, paru anonymement à Leyde» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1637-06-08", b:"Descartes'ın 'Yöntem Üzerine Söylev'inin yayımlanması", tur:"bilim", onem:4, dunya:3, kapsam:"ic", yer_id:"",
  etiket:["bilim","kultur","konu-bilim","konu-kultur"],
  d:"Descartes'ın (Fransa dışında, Hollanda'da basılan ama bir Fransız düşünürün eseri olan) yapıtı, 'düşünüyorum öyleyse varım' önermesiyle modern felsefenin ve rasyonalist bilimsel yöntemin temel metni sayılır. Eser, Fransız Aydınlanma düşüncesinin uzak ama doğrudan öncüsüdür.",
  kaynak:"BnF Archives et manuscrits, notice Descartes, Discours de la Methode (Leyde, Ian Maire, 1637) https://archivesetmanuscrits.bnf.fr/ark:/12148/cc35539s — «L'achevé d'imprimer est du 8 juin 1637» · Larousse, Encyclopédie, «Discours de la méthode» https://www.larousse.fr/encyclopedie/oeuvre/Discours_de_la_m%C3%A9thode_pour_bien_conduire_sa_raison_et_chercher_la_v%C3%A9rit%C3%A9_dans_les_sciences/116612 — «Par Descartes (1637). Cet ouvrage, paru anonymement à Leyde»; standart ders kitabı bilgisi.", yer_kon:[52.16,4.497] },

{ kimlik:"m-012430", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Dictionnaire de l'Histoire de France (2005), «Richelieu (Armand Jean du Plessis, duc de)» https://www.larousse.fr/archives/histoire_de_france/page/1105 — «Le 4 décembre 1642, le Cardinal s'éteignait» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1642-12-04", b:"Richelieu'nün ölümü", tur:"olum", onem:4, dunya:1, kapsam:"ic", yer_id:"Paris",
  etiket:["idari","siyaset","konu-siyasi","konu-idari","konu-kisiler"],
  d:"Kardinal, on sekiz yıllık iktidarının ardından öldü; yerine İtalyan asıllı Kardinal Mazarin geçerek aynı merkezîleştirme siyasetini sürdürdü. Richelieu'nün mirası, kısa süre sonra tahta çıkacak XIV. Louis'nin mutlak otoritesinin kurumsal temelini oluşturdu.",
  kaynak:"Larousse, Dictionnaire de l'Histoire de France (2005), «Richelieu (Armand Jean du Plessis, duc de)» https://www.larousse.fr/archives/histoire_de_france/page/1105 — «Le 4 décembre 1642, le Cardinal s'éteignait»; standart ders kitabı bilgisi." },

{ kimlik:"m-012439", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Dictionnaire de l'Histoire de France (2005), «Trente Ans (guerre de)» https://www.larousse.fr/archives/histoire_de_france/page/1228 — «Mais elle subit une défaite décisive à Rocroi (19 mai 1643)» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1643-05-19", b:"Rocroi Savaşı — İspanyol piyade üstünlüğünün kırılması", tur:"savas", onem:4, dunya:4, kapsam:"dis", yer_id:"",
  etiket:["askeri","savas","konu-askeri"],
  d:"Yirmi bir yaşındaki Enghien Dükü (sonraki Büyük Condé) komutasındaki Fransız ordusu, bir buçuk asırdır yenilmez sayılan İspanyol tercio piyadesini ezici bir zaferle imha etti. Zafer, XIV. Louis'nin (o hafta tahta çıkan beş yaşındaki çocuk kralın) saltanatının askerî açıdan muhteşem bir başlangıcı oldu.",
  kaynak:"Larousse, Dictionnaire de l'Histoire de France (2005), «Trente Ans (guerre de)» https://www.larousse.fr/archives/histoire_de_france/page/1228 — «Mais elle subit une défaite décisive à Rocroi (19 mai 1643)»; standart ders kitabı bilgisi.", yer_kon:[49.933,4.517] },

{ kimlik:"m-012494", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1648-01-30", b:"Fronde isyanının başlaması", tur:"isyan", onem:4, dunya:2, kapsam:"ic", yer_id:"Paris",
  etiket:["isyan","kriz","konu-siyasi","konu-isyan"],
  d:"Mazarin'in ağır vergi politikalarına karşı Paris Parlamentosu'nun direnişiyle başlayan Fronde, kısa sürede soylu isyanlarına dönüşerek beş yıl sürdü ve genç XIV. Louis'yi bir ara başkentten kaçmak zorunda bıraktı. Bu deneyim, kralın sonradan Versay'a ve merkezî otoriteye olan bağlılığını doğrudan şekillendirdi.",
  kaynak:"standart ders kitabı bilgisi." },

{ kimlik:"m-012512","toprak":true,  t:"1648-10-24", b:"Vestfalya Barışı'nın imzalanması", tur:"antlasma", onem:5, dunya:5, kapsam:"dis", 
  etiket:["antlasma","diplomasi","toprak-kazanc","konu-askeri","konu-diplomasi"],
  d:"Otuz Yıl Savaşları'nı bitiren antlaşmalar dizisinde Fransa, Alsace'ın büyük bölümünü kazandı ve Kutsal Roma-Germen İmparatorluğu'nun parçalanmışlığını garanti ederek kıtanın en güçlü devleti konumuna yerleşti. Vestfalya, modern devletler sisteminin egemenlik ilkesini kuran antlaşma olarak kabul edilir.",
  kaynak:"TDV İslâm Ansiklopedisi, «almanya» ve «devlet» maddeleri (arama özeti, islamansiklopedisi.org.tr/arama/?q=vestfalya-antlasmasi): Vestfalya Barışı 1648 [yalnız yıl teyitli; gün teyitsiz]", yer_id:"Münster" },

{ kimlik:"m-012615", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «Jules Mazarin» https://www.larousse.fr/encyclopedie/personnage/Jules_Mazarin/132464 — «aboutirent à la signature le 7 novembre du traité des Pyrénées» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":true,  t:"1659-11-07", b:"Pireneler Antlaşması", tur:"antlasma", onem:4, dunya:3, kapsam:"dis", yer_id:"",
  etiket:["antlasma","toprak-kazanc","evlilik","konu-askeri","konu-diplomasi","konu-hanedan"],
  d:"Fransa-İspanya savaşını bitiren antlaşmayla Fransa Roussillon ve Artois'nın bir kısmını kazandı; anlaşmanın parçası olarak XIV. Louis, İspanyol İnfantası Maria Theresa ile evlendi. Bu evlilik, kırk yıl sonra İspanya Veraset Savaşı'nın hukukî zeminini de hazırlayacaktı.",
  kaynak:"Larousse, Encyclopédie, «Jules Mazarin» https://www.larousse.fr/encyclopedie/personnage/Jules_Mazarin/132464 — «aboutirent à la signature le 7 novembre du traité des Pyrénées»; standart ders kitabı bilgisi.", yer_kon:[43.347,-1.79] },

{ kimlik:"m-012635", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Grande Encyclopédie (archive), «Mazarin (Jules)» https://www.larousse.fr/archives/grande-encyclopedie/page/8747 — «Mazarin mourut le 9 mars 1661 à Vincennes» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1661-03-09", b:"Mazarin'in ölümü ve XIV. Louis'nin şahsi saltanatının başlaması", tur:"hukumdar", onem:5, dunya:3, kapsam:"ic", yer_id:"Paris",
  etiket:["hukumdar","idari","konu-idari","konu-kisiler","konu-hanedan"],
  d:"Mazarin'in ölümüyle XIV. Louis, hiçbir başbakan atamayarak devleti bizzat yönetmeye başladı ve 'Devlet benim' anlayışını simgeleyen mutlakiyetin klasik dönemini açtı. Elli dört yıl sürecek şahsi saltanatı, Fransa'yı Avrupa'nın kültürel ve askerî öncüsü hâline getirecekti.",
  kaynak:"Larousse, Grande Encyclopédie (archive), «Mazarin (Jules)» https://www.larousse.fr/archives/grande-encyclopedie/page/8747 — «Mazarin mourut le 9 mars 1661 à Vincennes»; standart ders kitabı bilgisi." },

{ kimlik:"m-012636", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «Nicolas Fouquet» https://www.larousse.fr/encyclopedie/personnage/Nicolas_Fouquet/187131 — «Le 5 septembre, Fouquet est arrêté à Nantes par d'Artagnan» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1661-09-05", b:"Maliye Nazırı Fouquet'nin tutuklanması", tur:"siyaset", onem:3, dunya:1, kapsam:"ic", 
  etiket:["siyaset","idari","konu-siyasi","konu-idari"],
  d:"Aşırı zenginliği ve saraya rakip görkemiyle kralın güvenini yitiren Maliye Nazırı Nicolas Fouquet tutuklandı; yerine geçen Colbert, devlet maliyesini merkezîleştiren reformlara girişti. Olay, XIV. Louis'nin hiçbir gücün kendisiyle yarışmasına izin vermeyeceğinin açık göstergesiydi.",
  kaynak:"Larousse, Encyclopédie, «Nicolas Fouquet» https://www.larousse.fr/encyclopedie/personnage/Nicolas_Fouquet/187131 — «Le 5 septembre, Fouquet est arrêté à Nantes par d'Artagnan»; standart ders kitabı bilgisi.", yer_id:"Nantes" },

{ kimlik:"m-012685", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «Académie des sciences» https://www.larousse.fr/encyclopedie/divers/Acad%C3%A9mie_des_sciences/103908 — «que Colbert établit formellement en 1666» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1666-12-22", b:"Bilimler Akademisi'nin kurulması", tur:"bilim", onem:4, dunya:2, kapsam:"ic", yer_id:"Paris",
  etiket:["bilim","islahat","konu-bilim","konu-islahat"],
  d:"Colbert'in girişimiyle kurulan Académie royale des sciences, devlet himayesinde düzenli bilimsel araştırmayı kurumsallaştıran Avrupa'nın öncü bilim akademilerinden biri oldu. Ertesi yıl kurulan Paris Gözlemevi ile akademi, Fransa'yı bilimde bir asrı aşkın süre öncü konuma taşıdı.",
  kaynak:"Académie des sciences (site officiel), «History of the Academy» https://www.academie-sciences.fr/en/history-academy — «who held their first session on December 22, 1666 in the King's library» · Larousse, Encyclopédie, «Académie des sciences» https://www.larousse.fr/encyclopedie/divers/Acad%C3%A9mie_des_sciences/103908 — «que Colbert établit formellement en 1666»; standart ders kitabı bilgisi." },

{ kimlik:"m-012687", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «guerre de Dévolution» https://www.larousse.fr/encyclopedie/divers/guerre_de_D%C3%A9volution/116350 — «En mai 1667, il fit envahir la Flandre par Turenne» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  odak_yer:["Lille","Brüksel"], t:"1667-01-01", b:"Devrolma Savaşı'nın başlaması", tur:"savas", onem:3, dunya:2, kapsam:"dis", yer_id:"",
  etiket:["askeri","toprak-kazanc","konu-askeri"],
  d:"XIV. Louis, eşi Maria Theresa'nın İspanyol Hollandası üzerindeki miras hakkını gerekçe göstererek bölgeyi işgal etti; savaş 1668 Aachen Antlaşması'yla sınırlı toprak kazanımıyla sona erdi. Sefer, kralın sonraki elli yıl boyunca sürdüreceği yayılmacı dış siyasetin ilk denemesiydi.",
  kaynak:"Larousse, Encyclopédie, «guerre de Dévolution» https://www.larousse.fr/encyclopedie/divers/guerre_de_D%C3%A9volution/116350 — «En mai 1667, il fit envahir la Flandre par Turenne»; standart ders kitabı bilgisi.", kapsam_genis:true, ic_not_t:"gün yalnız güvensiz kaynakta: 1667-05-24; güvenilir kaynağın tarihi: 1667-05; 14 Ekim 2026 Emre kararıyla yıla indirildi (TEYIT-KARAR-1014)" },

{ kimlik:"m-012816","toprak":false,  t:"1682-05-06", b:"Sarayın Versay'a taşınması", tur:"idari", onem:4, dunya:2, kapsam:"ic", yer_id:"",
  etiket:["idari","mimari","kultur","imar","konu-idari","konu-kultur","konu-imar"],
  d:"XIV. Louis, hükümeti ve soylu sınıfını resmen Versay Sarayı'na taşıdı; soyluların günlük yaşamını saray törenlerine ('etiquette') bağlayarak onları siyasî güçten fiilen uzaklaştırdı. Versay, Avrupa'daki bütün hükümdarların örnek aldığı mutlakiyetçi saray mimarisinin ve seremoninin modeli hâline geldi.",
  kaynak:"Persée — B. Lepetit, «Démographie d'une ville en gestation : Versailles sous Louis XIV», Annales de démographie historique (1977), https://www.persee.fr/doc/adh_0066-2062_1977_num_1977_1_1341 — «Le 6 mai 1682, Louis XIV ... quitte Saint-Cloud pour s'installer définitivement à Versailles» ; standart ders kitabı bilgisi — kesin gün için akademik kaynaklar Mayıs 1682'yi verir, tam gün doğrulanmadı", yer_kon:[48.805,2.12] },

{ kimlik:"m-012827", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Encyclopedia.com, «Colbert, Jean Baptiste (1619–1683)» (Encyclopedia of European Social History) https://www.encyclopedia.com/international/encyclopedias-almanacs-transcripts-and-maps/colbert-jean-baptiste-1619-1683 — «Colbert died on Sept. 6, 1683» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1683-09-06", b:"Colbert'in ölümü", tur:"olum", onem:4, dunya:1, kapsam:"ic", yer_id:"Paris",
  etiket:["idari","ekonomi","konu-idari","konu-kisiler","konu-ekonomi"],
  d:"Yirmi iki yıl boyunca Fransız maliyesini, sanayisini ve donanmasını yeniden inşa eden Jean-Baptiste Colbert'in ölümü, merkantilist devlet ekonomisinin en yaratıcı döneminin sonu oldu. Ölümünden sonra savaş harcamaları maliyeyi hızla dengesizliğe sürükleyecekti.",
  kaynak:"Encyclopedia.com, «Colbert, Jean Baptiste (1619–1683)» (Encyclopedia of European Social History) https://www.encyclopedia.com/international/encyclopedias-almanacs-transcripts-and-maps/colbert-jean-baptiste-1619-1683 — «Colbert died on Sept. 6, 1683»; standart ders kitabı bilgisi." },

{ kimlik:"m-012869", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «révocation de l'édit de Nantes» https://www.larousse.fr/encyclopedie/divers/r%C3%A9vocation_de_l%C3%A9dit_de_Nantes/186072 — «Édit signé par Louis XIV le 18 octobre 1685 à Fontainebleau» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1685-10-18", b:"Nantes Fermanı'nın İlgası (Fontainebleau Fermanı)", tur:"din", onem:5, dunya:4, kapsam:"ic", yer_id:"",
  etiket:["din","kanun","sosyal","konu-din","konu-sosyal","konu-hukuk"],
  d:"XIV. Louis, seksen yedi yıllık dinî tahammül düzenlemesini yürürlükten kaldırarak Protestanlığı fiilen yasakladı; yaklaşık iki yüz bin Huguenot, servetlerini ve becerilerini beraberinde götürerek Hollanda, İngiltere ve Prusya'ya göç etti. Karar, Fransa'nın zanaat ve ticaret gücüne uzun vadeli, telafisi güç bir zarar verdi.",
  kaynak:"Larousse, Encyclopédie, «révocation de l'édit de Nantes» https://www.larousse.fr/encyclopedie/divers/r%C3%A9vocation_de_l%C3%A9dit_de_Nantes/186072 — «Édit signé par Louis XIV le 18 octobre 1685 à Fontainebleau»; standart ders kitabı bilgisi.", yer_kon:[48.408,2.701] },

{ kimlik:"m-013085", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «guerre de la Succession d'Espagne» https://www.larousse.fr/encyclopedie/divers/guerre_de_la_Succession_dEspagne/145407 — «le 7 septembre 1701 ... font conclure la Grande Alliance de La Haye» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  odak_yer:["Paris","Madrid","Brüksel"], t:"1701-09-07", b:"İspanya Veraset Savaşı'nın başlaması", tur:"savas", onem:4, dunya:4, kapsam:"dis", yer_id:"",
  etiket:["askeri","savas","hanedan","konu-askeri","konu-hanedan"],
  d:"XIV. Louis'nin torunu Felipe'nin İspanya tahtına geçmesi, Avrupa'nın büyük çoğunluğunu Fransa-İspanya birleşmesini önlemek için Büyük İttifak'ta bir araya getirdi. On üç yıl sürecek savaş, Fransa'yı Blenheim ve Ramillies gibi ağır yenilgilerle mali ve askerî olarak tüketecekti.",
  kaynak:"Larousse, Encyclopédie, «guerre de la Succession d'Espagne» https://www.larousse.fr/encyclopedie/divers/guerre_de_la_Succession_dEspagne/145407 — «le 7 septembre 1701 ... font conclure la Grande Alliance de La Haye»; standart ders kitabı bilgisi.", kapsam_genis:true },

{ kimlik:"m-013205", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «traités d'Utrecht» https://www.larousse.fr/encyclopedie/divers/trait%C3%A9s_d_Utrecht/147968 — «Louis XIV signe des traités séparés avec l'Angleterre, les Provinces-Unies ... le 11 avril 1713» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":true,  t:"1713-04-11", b:"Utrecht Antlaşması", tur:"antlasma", onem:4, dunya:4, kapsam:"dis", yer_id:"Utrecht",
  etiket:["antlasma","diplomasi","konu-diplomasi"],
  d:"İspanya Veraset Savaşı'nı bitiren antlaşmalar dizisinde Felipe'nin İspanya tahtı tanındı ama Fransa ile İspanya taçlarının birleşmesi kesin olarak yasaklandı. Utrecht, XVIII. yüzyıl Avrupa güç dengesinin (balance of power) kurucu belgesi sayılır.",
  kaynak:"Larousse, Encyclopédie, «traités d'Utrecht» https://www.larousse.fr/encyclopedie/divers/trait%C3%A9s_d_Utrecht/147968 — «Louis XIV signe des traités séparés avec l'Angleterre, les Provinces-Unies ... le 11 avril 1713»; standart ders kitabı bilgisi." },

{ kimlik:"m-013242", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «Louis XIV» https://www.larousse.fr/encyclopedie/personnage/Louis_XIV/130427 — «la mort du Roi-Soleil, qui survient après une courte maladie le 1 er septembre 1715» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1715-09-01", b:"XIV. Louis'nin ölümü", tur:"olum", onem:5, dunya:3, kapsam:"ic", yer_id:"Paris",
  etiket:["hukumdar","hanedan","konu-kisiler","konu-hanedan"],
  d:"Yetmiz iki yıllık, Avrupa tarihinin en uzun hükümdarlıklarından birinin ardından ölen XIV. Louis'nin yerine beş yaşındaki büyük torunu XV. Louis geçti; naiplik Orléans Dükü Philippe'e verildi. Ölümü, savaşlarla tükenmiş bir hazine ve derin bir toplumsal yorgunluk mirası bıraktı.",
  kaynak:"Larousse, Encyclopédie, «Louis XIV» https://www.larousse.fr/encyclopedie/personnage/Louis_XIV/130427 — «la mort du Roi-Soleil, qui survient après une courte maladie le 1 er septembre 1715»; standart ders kitabı bilgisi." },

{ kimlik:"m-013310","toprak":false,  t:"1720-10-07", gun:"7 Ekim 1720 İstanbul'dan hareket (TDV); XV. Louis'nin kabulü 21 Mart 1721", b:"Yirmisekiz Mehmed Çelebi Paris elçiliğine çıktı", tur:"diplomasi", onem:3, dunya:2, kapsam:"dis", yer_id:"Paris",
  etiket:["diplomasi","kultur","konu-diplomasi","konu-kultur"],
  d:"III. Ahmed'in Paris'e gönderdiği elçi Yirmisekiz Mehmed Çelebi'nin gözlemleri, Osmanlı'da 'Lâle Devri' modernleşme merakının doğrudan kaynaklarından biri oldu. Ziyaret, iki ülke arasındaki kültürel temasın kapitülasyon ticaretinin ötesine geçtiği ilk büyük örnektir.",
  kaynak:"TDV `yirmisekiz-celebi-mehmed-efendi`: 7 Ekim 1720'de yola çıktı, 21 Mart 1721'de Tuileries'de kabul edildi · TDV `fransa`" },

{ kimlik:"m-013296","toprak":false,  t:"1720-01-01", b:"Mississippi Balonu'nun patlaması — John Law'ın çöküşü", tur:"kriz", onem:4, dunya:3, kapsam:"ic", yer_id:"Paris",
  etiket:["ekonomi","kriz","ekonomi","konu-siyasi","konu-ekonomi"],
  d:"İskoç finansçı John Law'ın kâğıt para ve Louisiana ticaret şirketi hisseleri üzerine kurduğu spekülatif sistem çöktü; binlerce yatırımcı iflas etti ve devlet uzun süre kâğıt paraya güvenini yitirdi. Kriz, Fransız maliyesinin XVIII. yüzyıl boyunca kronikleşecek borç sorununu daha da derinleştirdi.",
  kaynak:"Larousse, Grande Encyclopédie (archive), «Law (John)» https://www.larousse.fr/archives/grande-encyclopedie/page/7871 — «En 1720, il est contrôleur général des finances ... Dès lors, c'est l'effondrement» ; standart ders kitabı bilgisi — gün belirsiz, ay bilgisiyle yazıldı", ic_not_t:"gün yalnız güvensiz kaynakta: 1720-05-01; güvenilir kaynağın tarihi: 1720; 14 Ekim 2026 Emre kararıyla yıla indirildi (TEYIT-KARAR-1014)" },

{ kimlik:"m-013548", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] gün bilinmiyor, YYYY-01-01","toprak":false,  t:"1740-01-01", b:"I. Mahmud'un kapitülasyonlara süreklilik kazandırması", tur:"antlasma", onem:3, dunya:2, kapsam:"dis", yer_id:"İstanbul",
  etiket:["antlasma","diplomasi","konu-diplomasi","konu-ekonomi"],
  d:"Daha önce her hükümdar değişiminde yenilenmesi gereken kapitülasyonlar, I. Mahmud döneminde süresiz ve kalıcı bir ayrıcalık statüsüne kavuşturuldu. Bu, Fransa'nın Osmanlı topraklarındaki ticari ve dinî imtiyazlarını yüzyıl sonuna dek güvence altına aldı.",
  kaynak:"TDV `fransa` maddesi (canlı) — 1740'ta I. Mahmud'un kapitülasyonları devamlılık kazandırması" },

{ kimlik:"m-013647", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1751-06-28", b:"Ansiklopedi'nin ilk cildinin yayımlanması", tur:"bilim", onem:5, dunya:4, kapsam:"ic", yer_id:"Paris",
  etiket:["bilim","kultur","din","konu-bilim","konu-din","konu-kultur"],
  d:"Diderot ve d'Alembert'in editörlüğünde başlayan 'Ansiklopedi ya da Bilimler, Sanatlar ve Zanaatlar Açıklamalı Sözlüğü', Aydınlanma düşüncesinin bütün akıl-eleştiri programını tek bir başvuru eserinde topladı. Yirmi sekiz ciltlik proje, kilise ve krallık sansürüyle defalarca çatışarak 1772'de tamamlanacaktı.",
  kaynak:"standart ders kitabı bilgisi. Diderot, Lettre sur les aveugles... (GF-Flammarion 2000, not): 'premier volume, sorti le 28 juin 1751' (archive.org lettresurlesaveu0000dide_m9l2, tam metin araması); Moureau, F., Le roman vrai de l'Encyclopédie ('En Juin 1751 le premier volume'); Grimm, Correspondance littéraire (ed. 1877): satış Haziran 1751 içinde." },

{ kimlik:"m-013675", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «Louis XV» https://www.larousse.fr/encyclopedie/personnage/Louis_XV/130430 — «en 1756, rompant avec la traditionnelle entente franco-prussienne, le roi opère le renversement des alliances» ; standart ders kitabı bilgisi — gün bilinmiyor, YYYY-01-01","toprak":false,  odak_yer:["Paris","Viyana","Berlin"], t:"1756-01-01", b:"Diplomatik Devrim ve Yedi Yıl Savaşları'na giriş", tur:"savas", onem:4, dunya:4, kapsam:"dis", yer_id:"",
  etiket:["askeri","diplomasi","toprak-kayip","konu-askeri","konu-diplomasi"],
  d:"Fransa, asırlık düşmanı Habsburg Avusturya ile ittifak kurarak Prusya-İngiltere bloğuna karşı savaşa girdi; savaş Avrupa'da olduğu kadar Kuzey Amerika ve Hindistan'da da sürdü. Yedi yıl sonra imzalanacak Paris Antlaşması, Fransa'yı Kuzey Amerika sömürge imparatorluğunun neredeyse tamamından mahrum bırakacaktı.",
  kaynak:"Larousse, Encyclopédie, «Louis XV» https://www.larousse.fr/encyclopedie/personnage/Louis_XV/130430 — «en 1756, rompant avec la traditionnelle entente franco-prussienne, le roi opère le renversement des alliances»; standart ders kitabı bilgisi.", kapsam_genis:true },

{ kimlik:"m-013748", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Dictionnaire de l'Histoire de France (2005), «Paris (traité de) [1763]» https://www.larousse.fr/archives/histoire_de_france/page/923 — «confirmés par le traité de Paris le 10 février 1763» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":true,  t:"1763-02-10", b:"Paris Antlaşması — Yeni Fransa'nın kaybı", tur:"toprak-kayip", onem:5, dunya:4, kapsam:"dis", 
  etiket:["antlasma","toprak-kayip","konu-askeri","konu-diplomasi"],
  d:"Yedi Yıl Savaşları'nı bitiren antlaşmayla Fransa, Kanada'yı ve Mississippi'nin doğusundaki bütün topraklarını İngiltere'ye devretti; Fransız sömürge imparatorluğu Karayipler ve birkaç Hindistan mevkiine küçüldü. Yenilgi, mali ve askerî reform ihtiyacını görünür kılarak on beş yıl sonra Amerikan Bağımsızlık Savaşı'na müdahaleyi motive edecekti.",
  kaynak:"Larousse, Dictionnaire de l'Histoire de France (2005), «Paris (traité de) [1763]» https://www.larousse.fr/archives/histoire_de_france/page/923 — «confirmés par le traité de Paris le 10 février 1763»; standart ders kitabı bilgisi.", yer_id:"Paris" },

{ kimlik:"m-013884", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «Louis XV» https://www.larousse.fr/encyclopedie/personnage/Louis_XV/130430 — «Le 10 mai 1774, il succombe à la petite vérole» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1774-05-10", b:"XVI. Louis'nin tahta çıkışı", tur:"hukumdar", onem:4, dunya:2, kapsam:"ic", yer_id:"Paris",
  etiket:["hukumdar","konu-hanedan"],
  d:"Yirmi yaşında tahta çıkan XVI. Louis, ağır borçlu bir hazine ve toplumsal huzursuzluk devraldı; reformcu maliye nazırlarının (Turgot, Necker) girişimleri saray muhalefetiyle defalarca akamete uğrayacaktı. Onun on beş yıllık saltanatı, İhtilâl'e giden mali-siyasî krizin doğrudan sahnesi oldu.",
  kaynak:"Larousse, Encyclopédie, «Louis XV» https://www.larousse.fr/encyclopedie/personnage/Louis_XV/130430 — «Le 10 mai 1774, il succombe à la petite vérole»; standart ders kitabı bilgisi." },

{ kimlik:"m-013947", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «guerre de l'Indépendance américaine» https://www.larousse.fr/encyclopedie/divers/guerre_de_l_Ind%C3%A9pendance_am%C3%A9ricaine/124905 — «après la signature du traité de Paris, le 6 février 1778» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1778-02-06", b:"Fransa'nın Amerikan bağımsızlık savaşçılarıyla ittifakı", tur:"ittifak", onem:4, dunya:3, kapsam:"dis", 
  etiket:["ittifak","diplomasi","askeri","konu-askeri","konu-diplomasi"],
  d:"Fransa, İngiltere'ye karşı on üç koloniyle resmî ittifak imzalayarak Amerikan Bağımsızlık Savaşı'na askerî ve mali destek verdi; bu müdahale 1763 yenilgisinin rövanşı olarak görüldü. Ancak savaşın maliyeti, zaten kırılgan olan devlet hazinesini iflasın eşiğine getirdi.",
  kaynak:"Larousse, Encyclopédie, «guerre de l'Indépendance américaine» https://www.larousse.fr/encyclopedie/divers/guerre_de_l_Ind%C3%A9pendance_am%C3%A9ricaine/124905 — «après la signature du traité de Paris, le 6 février 1778»; standart ders kitabı bilgisi.", yer_id:"Paris" },

{ kimlik:"m-014029", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «traité de Versailles» https://www.larousse.fr/encyclopedie/divers/trait%C3%A9_de_Versailles/148668 — «traité de Versailles (3 septembre 1783)» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":true,  t:"1783-09-03", b:"Paris Antlaşması — Amerikan bağımsızlığının tanınması", tur:"antlasma", onem:3, dunya:5, kapsam:"dis", yer_id:"Paris",
  etiket:["antlasma","diplomasi","konu-diplomasi"],
  d:"Amerikan Bağımsızlık Savaşı'nı bitiren antlaşmalar Paris'te imzalandı; Fransa askerî zafer kazandı ama savaşın mali yükü devlet borcunu sürdürülemez düzeye taşıdı. Bu borç krizi, altı yıl sonra Etats-Généraux'nun toplanmasının doğrudan sebebi olacaktı.",
  kaynak:"Larousse, Encyclopédie, «traité de Versailles» https://www.larousse.fr/encyclopedie/divers/trait%C3%A9_de_Versailles/148668 — «traité de Versailles (3 septembre 1783)»; standart ders kitabı bilgisi." },

{ kimlik:"m-014031", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «les frères de Montgolfier» https://www.larousse.fr/encyclopedie/groupe-personnage/les_fr%C3%A8res_de_Montgolfier/133850 — «le premier vol humain, qu'accomplissent le 21 novembre 1783, au-dessus de Paris» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1783-11-21", b:"Montgolfier Kardeşler'in insanlı balon uçuşu", tur:"bilim", onem:3, dunya:3, kapsam:"ic", yer_id:"Paris",
  etiket:["bilim","konu-bilim"],
  d:"Pilâtre de Rozier ve Marquis d'Arlandes, Montgolfier kardeşlerin sıcak hava balonuyla Paris üzerinde insanlığın ilk özgür uçuşunu gerçekleştirdi. Uçuş, dönemin bilimsel merakının ve Fransız mühendislik yeteneğinin sembolü olarak bütün Avrupa'da büyük yankı uyandırdı.",
  kaynak:"Larousse, Encyclopédie, «les frères de Montgolfier» https://www.larousse.fr/encyclopedie/groupe-personnage/les_fr%C3%A8res_de_Montgolfier/133850 — «le premier vol humain, qu'accomplissent le 21 novembre 1783, au-dessus de Paris»; standart ders kitabı bilgisi." },

{ kimlik:"m-014101", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «états généraux» https://www.larousse.fr/encyclopedie/divers/%C3%A9tats_g%C3%A9n%C3%A9raux/49635 — «Les états qui s'ouvrirent le 5 mai 1789 à Versailles» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1789-05-05", b:"Etats-Généraux'nun toplanması", tur:"siyaset", onem:4, dunya:4, kapsam:"ic", yer_id:"Paris",
  etiket:["siyaset","kriz","reform","konu-siyasi","konu-islahat"],
  d:"Mali iflasın eşiğindeki kraliyet, yüz yetmiş beş yıl aradan sonra üç zümre meclisini (soylular, ruhban, üçüncü zümre) Versay'da topladı; oylama usulü tartışması hemen anayasal bir krize dönüştü. Bu toplantı, İhtilâl'e giden zincirin ilk resmî halkasıdır.",
  kaynak:"Larousse, Encyclopédie, «états généraux» https://www.larousse.fr/encyclopedie/divers/%C3%A9tats_g%C3%A9n%C3%A9raux/49635 — «Les états qui s'ouvrirent le 5 mai 1789 à Versailles»; standart ders kitabı bilgisi." },

{ kimlik:"m-014103", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «serment du Jeu de paume» https://www.larousse.fr/encyclopedie/divers/serment_du_Jeu_de_paume/125894 — «serment du Jeu de paume (20 juin 1789)» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1789-06-20", b:"Jeu de Paume (Tenis Kortu) Yemini", tur:"siyaset", onem:4, dunya:4, kapsam:"ic", yer_id:"Paris",
  etiket:["siyaset","anayasa","kriz","konu-siyasi","konu-islahat","konu-hukuk"],
  d:"Toplantı salonundan dışlanan Üçüncü Zümre temsilcileri, bir tenis kortunda toplanıp Fransa'ya yeni bir anayasa yazılana kadar dağılmayacaklarına yemin etti. Yemin, kendini 'Millet Meclisi' ilan eden zümrenin kraliyet otoritesine açık meydan okuyuşuydu.",
  kaynak:"Larousse, Encyclopédie, «serment du Jeu de paume» https://www.larousse.fr/encyclopedie/divers/serment_du_Jeu_de_paume/125894 — «serment du Jeu de paume (20 juin 1789)»; standart ders kitabı bilgisi." },

{ kimlik:"m-014106","toprak":false,  t:"1789-07-14", b:"Bastille'in düşmesi", tur:"isyan", onem:5, dunya:5, kapsam:"ic", yer_id:"Paris",
  etiket:["isyan","kriz","askeri","konu-askeri","konu-siyasi","konu-isyan"],
  d:"Paris halkı, kraliyet cephaneliği ve siyasî tutukevi olarak simgeleşen Bastille kalesini bastı; olay bugün de Fransa'nın millî bayramı olarak kutlanır. Düşüş, İhtilâl'in soyut anayasal tartışmadan sokak eylemine, geri dönüşü olmayan bir devrime dönüştüğü andır.",
  kaynak:"Larousse, Encyclopédie, «Révolution française» https://www.larousse.fr/encyclopedie/divers/R%C3%A9volution_fran%C3%A7aise/140733 — «14 juillet. Prise de la Bastille.» ; standart ders kitabı bilgisi — 14 Temmuz 1789 tarihi tartışmasız kabul görür" },

{ kimlik:"m-014109", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «nuit du 4 août 1789» https://www.larousse.fr/encyclopedie/divers/nuit_du_4_ao%C3%BBt_1789/105784 — «Commencée le 4 août 1789, à 6 heures du soir» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1789-08-04", b:"Feodal İmtiyazların Kaldırılması Gecesi", tur:"reform", onem:4, dunya:4, kapsam:"ic", yer_id:"Paris",
  etiket:["reform","kanun","sosyal","konu-islahat","konu-sosyal","konu-hukuk"],
  d:"Meclis, tek bir gece oturumunda feodal vergileri, kilise ondalığını ve soylu ayrıcalıklarının büyük bölümünü ilga etti; Ortaçağ'dan kalma toplumsal düzen hukuken bir gecede sona erdi. Karar, İhtilâl'in sadece siyasî değil toplumsal-ekonomik bir dönüşüm olduğunu kesinleştirdi.",
  kaynak:"Larousse, Encyclopédie, «nuit du 4 août 1789» https://www.larousse.fr/encyclopedie/divers/nuit_du_4_ao%C3%BBt_1789/105784 — «Commencée le 4 août 1789, à 6 heures du soir»; standart ders kitabı bilgisi." },

{ kimlik:"m-014110", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «Déclaration des droits de l'homme et du citoyen» https://www.larousse.fr/encyclopedie/divers/D%C3%A9claration_des_droits_de_lhomme_et_du_citoyen/117119 — «Déclaration dont le texte est voté le 26 août 1789» ; standart ders kitabı bilgisi — dunya:5, belgenin küresel anayasal etkisi nedeniyle","toprak":false,  t:"1789-08-26", b:"İnsan ve Yurttaş Hakları Bildirgesi'nin kabulü", tur:"reform", onem:5, dunya:5, kapsam:"ic", yer_id:"Paris",
  etiket:["anayasa","reform","kanun","konu-islahat","konu-hukuk"],
  d:"Meclisin kabul ettiği bildirge, özgürlük, eşitlik, mülkiyet ve halk egemenliği ilkelerini evrensel haklar olarak ilan etti. Metin, sonraki iki yüzyılda dünya çapında sayısız anayasa ve insan hakları belgesinin doğrudan ilham kaynağı oldu.",
  kaynak:"Larousse, Encyclopédie, «Déclaration des droits de l'homme et du citoyen» https://www.larousse.fr/encyclopedie/divers/D%C3%A9claration_des_droits_de_lhomme_et_du_citoyen/117119 — «Déclaration dont le texte est voté le 26 août 1789»; standart ders kitabı bilgisi." },

{ kimlik:"m-014112", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «journées des 5 et 6 octobre 1789» https://www.larousse.fr/encyclopedie/divers/journ%C3%A9es_des_5_et_6_octobre_1789/126931 — «journées des 5 et 6 octobre 1789» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1789-10-05", b:"Kadınların Versay Yürüyüşü", tur:"isyan", onem:4, dunya:2, kapsam:"ic", yer_id:"Paris",
  etiket:["isyan","sosyal","konu-isyan","konu-sosyal"],
  d:"Ekmek kıtlığından bunalan Paris kadınları Versay'a yürüyerek kraliyet ailesini Paris'e (Tuileries Sarayı'na) dönmeye zorladı. Kraliyetin başkente taşınması, monarşiyi fiilen halkın ve Meclis'in doğrudan gözetimine soktu.",
  kaynak:"Larousse, Encyclopédie, «journées des 5 et 6 octobre 1789» https://www.larousse.fr/encyclopedie/divers/journ%C3%A9es_des_5_et_6_octobre_1789/126931 — «journées des 5 et 6 octobre 1789»; standart ders kitabı bilgisi." },

{ kimlik:"m-014135", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «Constitution civile du clergé» https://www.larousse.fr/encyclopedie/divers/Constitution_civile_du_clerg%C3%A9/114512 — «le 12 juillet 1790, sanctionné par Louis XVI le 24 août» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1790-07-12", b:"Ruhban Sınıfının Medenî Anayasası", tur:"din", onem:4, dunya:2, kapsam:"ic", 
  etiket:["din","kanun","reform","konu-din","konu-islahat","konu-hukuk"],
  d:"Meclis, Katolik ruhbanını devlet memuru statüsüne alıp papalık yerine devlete bağlılık yemini zorunlu kıldı; birçok rahip yemini reddetti. Karar, kilise ile İhtilâl arasında derin ve kalıcı bir çatlak açtı ve karşı-devrimci direnişin en güçlü kaynaklarından biri oldu.",
  kaynak:"Larousse, Encyclopédie, «Constitution civile du clergé» https://www.larousse.fr/encyclopedie/divers/Constitution_civile_du_clerg%C3%A9/114512 — «le 12 juillet 1790, sanctionné par Louis XVI le 24 août»; standart ders kitabı bilgisi.", yer_id:"Paris" },

{ kimlik:"m-014155", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «Révolution française» https://www.larousse.fr/encyclopedie/divers/R%C3%A9volution_fran%C3%A7aise/140733 — «Le 20 juin 1791, la famille royale s'enfuit vers la frontière orientale» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1791-06-20", b:"Kraliyet ailesinin Varennes Kaçışı", tur:"kriz", onem:5, dunya:3, kapsam:"ic", yer_id:"",
  etiket:["kriz","hanedan","konu-siyasi","konu-hanedan"],
  d:"XVI. Louis ve ailesi, sınırı geçip yabancı destekle İhtilâl'i bastırmak amacıyla gizlice Paris'ten kaçtı ama Varennes'te tanınıp yakalandı. Başarısız kaçış, kralın halk nezdindeki meşruiyetini geri dönülmez biçimde sarstı ve cumhuriyetçi fikirlerin ilk kez ciddiye alınmasına yol açtı.",
  kaynak:"Larousse, Encyclopédie, «Révolution française» https://www.larousse.fr/encyclopedie/divers/R%C3%A9volution_fran%C3%A7aise/140733 — «Le 20 juin 1791, la famille royale s'enfuit vers la frontière orientale»; standart ders kitabı bilgisi.", yer_kon:[49.2,5.033] },

{ kimlik:"m-014166", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «Révolution française» https://www.larousse.fr/encyclopedie/divers/R%C3%A9volution_fran%C3%A7aise/140733 — «3 septembre L'Assemblée vote la Constitution du royaume.» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1791-09-03", b:"1791 Anayasası'nın kabulü — Meşruti Monarşi", tur:"reform", onem:4, dunya:3, kapsam:"ic", yer_id:"Paris",
  etiket:["anayasa","reform","konu-islahat","konu-hukuk"],
  d:"Fransa'nın ilk yazılı anayasası, kralı sınırlı yetkilerle 'Fransızların kralı' unvanına indirgeyerek anayasal monarşi kurdu. Düzenleme kısa ömürlü oldu; bir yıl içinde savaş ve kraliyetin güvenilmezliği cumhuriyeti kaçınılmaz kılacaktı.",
  kaynak:"Larousse, Encyclopédie, «Révolution française» https://www.larousse.fr/encyclopedie/divers/R%C3%A9volution_fran%C3%A7aise/140733 — «3 septembre L'Assemblée vote la Constitution du royaume.»; standart ders kitabı bilgisi." },

{ kimlik:"m-014188", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «Louis XVI» https://www.larousse.fr/encyclopedie/personnage/Louis_XVI/130432 — «L'Assemblée vote la déclaration de guerre à l'Autriche ... (20 avril)» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1792-04-20", b:"Fransa'nın Avusturya'ya savaş açması", tur:"savas", onem:5, dunya:4, kapsam:"dis", 
  etiket:["askeri","savas","konu-askeri"],
  d:"Meclis, karşı-devrimci güçleri desteklemekle suçladığı Avusturya'ya savaş ilan etti; bu, sonraki yirmi üç yıl neredeyse kesintisiz sürecek Fransa-Avrupa savaşları dizisinin başlangıcı oldu. Savaş, İhtilâl'in radikalleşmesini de doğrudan hızlandırdı.",
  kaynak:"Larousse, Encyclopédie, «Louis XVI» https://www.larousse.fr/encyclopedie/personnage/Louis_XVI/130432 — «L'Assemblée vote la déclaration de guerre à l'Autriche ... (20 avril)»; standart ders kitabı bilgisi.", yer_id:"Paris" },

{ kimlik:"m-014195", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «journée du 10 août 1792» https://www.larousse.fr/encyclopedie/divers/journ%C3%A9e_du_10_ao%C3%BBt_1792/105785 — «journée du 10 août 1792 Journée révolutionnaire qui vit la chute de la royauté» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":true,  t:"1792-08-10", b:"Tuileries Sarayı Baskını — monarşinin fiilen devrilmesi", tur:"isyan", onem:5, dunya:4, kapsam:"ic", yer_id:"Paris",
  etiket:["isyan","hanedan","kriz","konu-siyasi","konu-isyan","konu-hanedan","konu-imar"],
  d:"Paris halkı ve gönüllü birlikleri Tuileries Sarayı'nı basıp kraliyet muhafızlarını dağıttı; XVI. Louis ve ailesi Meclis tarafından tutuklandı. Monarşi bu gün fiilen sona erdi; altı hafta sonra Cumhuriyet resmen ilan edilecekti.",
  kaynak:"Larousse, Encyclopédie, «journée du 10 août 1792» https://www.larousse.fr/encyclopedie/divers/journ%C3%A9e_du_10_ao%C3%BBt_1792/105785 — «journée du 10 août 1792 Journée révolutionnaire qui vit la chute de la royauté»; standart ders kitabı bilgisi." },

{ kimlik:"m-014198", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «bataille de Valmy» https://www.larousse.fr/encyclopedie/divers/bataille_de_Valmy/148149 — «bataille de Valmy (20 septembre 1792)» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1792-09-20", b:"Valmy Muharebesi — Fransız ordusunun ilk zaferi", tur:"savas", onem:4, dunya:3, kapsam:"dis", yer_id:"",
  etiket:["askeri","savas","konu-askeri"],
  d:"Yeni kurulan Fransız gönüllü ordusu, Prusya-Avusturya müdahale kuvvetini Valmy'de durdurdu; Goethe bu zaferin ardından 'burada ve bugün dünya tarihinde yeni bir çağ başlıyor' diye yazdı. Zafer, Cumhuriyet'in askerî meşruiyetini ilk kez kanıtladı.",
  kaynak:"Larousse, Encyclopédie, «bataille de Valmy» https://www.larousse.fr/encyclopedie/divers/bataille_de_Valmy/148149 — «bataille de Valmy (20 septembre 1792)»; standart ders kitabı bilgisi.", yer_kon:[49.05,4.767] },

{ kimlik:"m-014201", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] TDV `fransa` maddesi ve `data/devletler.js:fransa` notu — \"22 Eylül'de de cumhuriyet ilân edildi\"","toprak":true,  t:"1792-09-22", b:"I. Fransız Cumhuriyeti'nin ilanı", tur:"kurulus", onem:5, dunya:4, kapsam:"ic", yer_id:"Paris",
  etiket:["anayasa","kurulus","hanedan","konu-siyasi","konu-hanedan","konu-islahat","konu-hukuk"],
  d:"Yeni seçilen Ulusal Konvansiyon, ilk oturumunda oybirliğiyle monarşiyi kaldırıp Cumhuriyet'i ilan etti; aynı gün Fransa'da yeni bir takvim yılının (Cumhuriyet takvimi, Yıl I) başlangıcı sayıldı.", ic_not_d:"`data/devletler.js`teki `fransa` künyesi bu tarihte kapanıp `fransa-cumhuriyet` künyesi açılıyor — VERİ DEVLET tarafından TDV `fransa` maddesiyle çapraz doğrulanmış tarih (22 Eylül).",
  kaynak:"TDV `fransa` maddesi — \"22 Eylül'de de cumhuriyet ilân edildi\"" },

{ kimlik:"m-014212", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «Louis XVI» https://www.larousse.fr/encyclopedie/personnage/Louis_XVI/130432 — «Louis XVI est guillotiné le 21 janvier 1793, à 10 heures 20» ; standart ders kitabı bilgisi — dunya:5, Avrupa monarşi sisteminin doğrudan tehdit algısı nedeniyle","toprak":false,  t:"1793-01-21", b:"XVI. Louis'nin idamı", tur:"olum", onem:5, dunya:5, kapsam:"ic", yer_id:"Paris",
  etiket:["hanedan","siyaset","kriz","konu-siyasi","konu-kisiler","konu-hanedan"],
  d:"Vatana ihanetten yargılanan eski kral, giyotinle idam edildi; infaz, Avrupa'nın bütün monarşilerini Fransa'ya karşı birleştiren Birinci Koalisyon'un savaş gerekçesini pekiştirdi. İdam, İhtilâl'in artık geri dönüşü olmayan bir eşiği geçtiğinin en açık işaretiydi.",
  kaynak:"Larousse, Encyclopédie, «Louis XVI» https://www.larousse.fr/encyclopedie/personnage/Louis_XVI/130432 — «Louis XVI est guillotiné le 21 janvier 1793, à 10 heures 20»; standart ders kitabı bilgisi." },

{ kimlik:"m-014220", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «Comité de salut public» https://www.larousse.fr/encyclopedie/divers/Comit%C3%A9_de_salut_public/114221 — «Organisme créé par la Convention nationale le 6 avril 1793» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1793-04-06", b:"Kamu Selameti Komitesi'nin kurulması", tur:"kurulus", onem:5, dunya:3, kapsam:"ic", yer_id:"Paris",
  etiket:["idari","kriz","siyaset","konu-siyasi","konu-idari"],
  d:"Konvansiyon, iç isyan ve dış savaşla boğuşan Cumhuriyet'i yönetmek üzere fiilen olağanüstü yetkilerle donatılmış dokuz-on iki kişilik bir komite kurdu; komite kısa sürede Robespierre'in liderliğinde Terör Dönemi'nin idare merkezi hâline geldi. Kurum, devrimci diktatörlüğün kurumsal çekirdeğiydi.",
  kaynak:"Larousse, Encyclopédie, «Comité de salut public» https://www.larousse.fr/encyclopedie/divers/Comit%C3%A9_de_salut_public/114221 — «Organisme créé par la Convention nationale le 6 avril 1793»; standart ders kitabı bilgisi." },

{ kimlik:"m-014222", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «Jean-Paul Marat» https://www.larousse.fr/encyclopedie/personnage/Jean-Paul_Marat/131647 — «il est assassiné par une de leurs admiratrices, Charlotte Corday (13 juillet 1793)» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1793-07-13", b:"Marat'nın suikastı", tur:"olum", onem:3, dunya:1, kapsam:"ic", yer_id:"Paris",
  etiket:["siyaset","kriz","suikast","konu-siyasi","konu-kisiler"],
  d:"Jakoben gazeteci Jean-Paul Marat, Girondin sempatizanı Charlotte Corday tarafından banyosunda bıçaklanarak öldürüldü. Suikast, Jakobenlerin Girondinlere karşı kampanyasını sertleştirerek Terör'ün tırmanmasına katkı yaptı.",
  kaynak:"Larousse, Encyclopédie, «Jean-Paul Marat» https://www.larousse.fr/encyclopedie/personnage/Jean-Paul_Marat/131647 — «il est assassiné par une de leurs admiratrices, Charlotte Corday (13 juillet 1793)»; standart ders kitabı bilgisi." },

{ kimlik:"m-014224", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Observatoire de Paris (obspm.fr), «Le mètre, mesure républicaine» — «un mètre provisoire est décrété le 1er août 1793» ; standart ders kitabı bilgisi — dunya:4, uzun vadeli küresel etki nedeniyle","toprak":false,  t:"1793-08-01", b:"Metrik sistemin kabulü", tur:"reform", onem:4, dunya:4, kapsam:"ic", yer_id:"Paris",
  etiket:["bilim","reform","idari","konu-idari","konu-bilim","konu-islahat"],
  d:"Konvansiyon, ölçü birimlerini onlu sisteme dayalı metre ve kilogramla standartlaştırma kararnamesini kabul etti; sistem sonraki iki yüzyılda dünyanın neredeyse tamamında benimsenecekti. Reform, İhtilâl'in akılcı-evrenselci mirasının en kalıcı ve en az tartışmalı ürünüdür.",
  kaynak:"Observatoire de Paris (obspm.fr), «Le mètre, mesure républicaine» — «un mètre provisoire est décrété le 1er août 1793»; standart ders kitabı bilgisi." },

{ kimlik:"m-014225", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «Louvre» https://www.larousse.fr/encyclopedie/divers/Louvre/130508 — «Le « Muséum français » ... est inauguré le 10 août 1793» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1793-08-10", b:"Louvre'un halka açık müze olarak açılması", tur:"kultur", onem:3, dunya:2, kapsam:"ic", yer_id:"Paris",
  etiket:["kultur","kultur","konu-kultur"],
  d:"Eski kraliyet sarayı, el konan kilise ve soylu koleksiyonlarıyla zenginleştirilerek halkın ücretsiz girebildiği bir müzeye dönüştürüldü. Louvre, kraliyet mülkiyetindeki sanatı 'milletin mirası' hâline getiren bu jestle dünyanın en etkili müzecilik modellerinden birinin öncüsü oldu.",
  kaynak:"Larousse, Encyclopédie, «Louvre» https://www.larousse.fr/encyclopedie/divers/Louvre/130508 — «Le « Muséum français » ... est inauguré le 10 août 1793»; standart ders kitabı bilgisi." },

{ kimlik:"m-014226", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «la Terreur» https://www.larousse.fr/encyclopedie/divers/la_Terreur/146370 — «la seconde Terreur (5 septembre 1793-28 juillet 1794)» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1793-09-05", b:"Terör Dönemi'nin resmen ilanı", tur:"kriz", onem:4, dunya:4, kapsam:"ic", yer_id:"Paris",
  etiket:["kriz","siyaset","konu-siyasi"],
  d:"Konvansiyon, 'terörü gündemin maddesi hâline getirmeyi' resmen kabul ederek şüpheli kişilerin yargısız-hızlandırılmış biçimde tutuklanıp idam edilmesini yasal zemine oturttu. On ay sürecek dönemde on binlerce kişi giyotine gönderildi; devrimin kendi çocuklarını yiyen evresi olarak tarihe geçti.",
  kaynak:"Larousse, Encyclopédie, «la Terreur» https://www.larousse.fr/encyclopedie/divers/la_Terreur/146370 — «la seconde Terreur (5 septembre 1793-28 juillet 1794)»; standart ders kitabı bilgisi." },

{ kimlik:"m-014228", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «Marie-Antoinette» https://www.larousse.fr/encyclopedie/personnage/Marie-Antoinette/131864 — «à la Conciergerie en 1793, elle est condamnée à mort et guillotinée le 16 octobre» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1793-10-16", b:"Marie Antoinette'in idamı", tur:"olum", onem:4, dunya:3, kapsam:"ic", yer_id:"Paris",
  etiket:["hanedan","siyaset","konu-siyasi","konu-kisiler","konu-hanedan"],
  d:"Eski kraliçe, vatana ihanet suçlamasıyla yargılanıp giyotinle idam edildi; infazı, Avrupa hanedanlarında İhtilâl'e karşı nefreti derinleştirdi. Avusturyalı doğumu, onu Fransız kamuoyunda özellikle 'yabancı düşman' figürüne dönüştürmüştü.",
  kaynak:"Larousse, Encyclopédie, «Marie-Antoinette» https://www.larousse.fr/encyclopedie/personnage/Marie-Antoinette/131864 — «à la Conciergerie en 1793, elle est condamnée à mort et guillotinée le 16 octobre»; standart ders kitabı bilgisi." },

{ kimlik:"m-014238", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «culte de l'Être suprême» https://www.larousse.fr/encyclopedie/divers/culte_de_l_%C3%8Atre_supr%C3%AAme/118635 — «La première fête de l'Être suprême eut lieu le 8 juin 1794» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1794-06-08", b:"Yüce Varlık Bayramı — Robespierre'in yeni devlet dini", tur:"din", onem:3, dunya:1, kapsam:"ic", yer_id:"Paris",
  etiket:["din","kultur","konu-din","konu-kultur"],
  d:"Robespierre, Katolikliğin yerine akılcı-deist bir devlet dini ('Yüce Varlık Kültü') kurmaya çalışarak görkemli bir devlet töreni düzenledi. Girişim, hem aşırı dinsizlere hem de dindarlara yabancı geldi ve Robespierre'in giderek yalnızlaşmasının işaretlerinden biri oldu.",
  kaynak:"Larousse, Encyclopédie, «culte de l'Être suprême» https://www.larousse.fr/encyclopedie/divers/culte_de_l_%C3%8Atre_supr%C3%AAme/118635 — «La première fête de l'Être suprême eut lieu le 8 juin 1794»; standart ders kitabı bilgisi." },

{ kimlik:"m-014241", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «Maximilien de Robespierre» https://www.larousse.fr/encyclopedie/personnage/Maximilien_de_Robespierre/141190 — «guillotiné avec ses fidèles ... (10 thermidor [28 juillet 1794])» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1794-07-28", b:"Thermidor Tepkisi — Robespierre'in idamı", tur:"kriz", onem:5, dunya:4, kapsam:"ic", yer_id:"Paris",
  etiket:["siyaset","kriz","olum","konu-siyasi","konu-kisiler"],
  d:"Konvansiyon içindeki muhalifler, kendi hayatlarından korkarak Robespierre ve yakın çevresini yargısız biçimde tutuklatıp aynı gün giyotine gönderdi. İnfaz, Terör Dönemi'ni fiilen sona erdirdi ve daha ılımlı, muhafazakâr bir devrimci evreyi ('Thermidor Tepkisi') başlattı.",
  kaynak:"Larousse, Encyclopédie, «Maximilien de Robespierre» https://www.larousse.fr/encyclopedie/personnage/Maximilien_de_Robespierre/141190 — «guillotiné avec ses fidèles ... (10 thermidor [28 juillet 1794])»; standart ders kitabı bilgisi." },

{ kimlik:"m-014232","toprak":false,  t:"1794-03-11", gun:"11 Mart 1794 (21 ventôse an II) kuruluş kararı; 'Polytechnique' adı 1 Eylül 1795", b:"École Polytechnique'in kurulması", tur:"bilim", onem:3, dunya:2, kapsam:"ic", yer_id:"Paris",
  etiket:["bilim","idari","konu-idari","konu-bilim"],
  d:"Devrimci hükümet, mühendis ve topçu subayı yetiştirmek üzere sınavla öğrenci alan seçkin bir teknik okul kurdu. Okul, XIX. yüzyıl boyunca Fransız bilim ve mühendisliğinin (ve devlet bürokrasisinin) en önemli yetiştirme kurumlarından biri olacaktı.",
  kaynak:"École polytechnique resmî tarihçesi (polytechnique.edu, '1794-1804'): 11 Mart 1794 kararıyla École centrale des travaux publics olarak kuruldu" },

{ kimlik:"m-014264", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «Directoire» https://www.larousse.fr/encyclopedie/divers/Directoire/116603 — «la Constitution de l'an III, votée par la Convention le 22 août 1795» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":true,  t:"1795-08-22", b:"Yıl III Anayasası ve Direktuvar'ın kurulması", tur:"reform", onem:4, dunya:2, kapsam:"ic", yer_id:"Paris",
  etiket:["anayasa","reform","idari","konu-idari","konu-islahat","konu-hukuk"],
  d:"Terör'ün aşırılıklarına tepki olarak hazırlanan yeni anayasa, yürütmeyi beş kişilik bir Direktuvar'a ve yasamayı iki meclise bölerek güçler ayrılığını sağlamlaştırmaya çalıştı. Rejim istikrarsız kaldı ve dört yıl sonra Napolyon'un darbesiyle sona erecekti.",
  kaynak:"Larousse, Encyclopédie, «Directoire» https://www.larousse.fr/encyclopedie/divers/Directoire/116603 — «la Constitution de l'an III, votée par la Convention le 22 août 1795»; standart ders kitabı bilgisi." },

{ kimlik:"m-014281", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «campagne d'Italie» https://www.larousse.fr/encyclopedie/divers/campagne_d_Italie/125328 — «les batailles de Montenotte (12 avril 1796) et de Mondovi (22 avril)» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  odak_yer:["Nice","Milano","Mantova"], t:"1796-04-12", b:"Napolyon Bonapart'ın İtalya Seferi'nin başlaması", tur:"savas", onem:4, dunya:3, kapsam:"dis", yer_id:"",
  etiket:["askeri","savas","konu-askeri"],
  d:"Yirmi altı yaşındaki general Napolyon Bonapart, Direktuvar ordusunun İtalya kolunu devralıp Avusturya kuvvetlerine karşı bir dizi parlak zafer kazandı. Sefer, onu Fransa'nın en popüler askerî figürüne dönüştürerek üç yıl sonraki iktidar yürüyüşünün zeminini hazırladı.",
  kaynak:"Larousse, Encyclopédie, «campagne d'Italie» https://www.larousse.fr/encyclopedie/divers/campagne_d_Italie/125328 — «les batailles de Montenotte (12 avril 1796) et de Mondovi (22 avril)»; standart ders kitabı bilgisi.", kapsam_genis:true },

{ kimlik:"m-014326","toprak":true,  t:"1797-10-17", b:"Campo Formio Antlaşması", tur:"antlasma", onem:3, dunya:3, kapsam:"dis", yer_id:"",
  etiket:["antlasma","toprak-kazanc","konu-askeri","konu-diplomasi"],
  d:"Napolyon'un bizzat müzakere ettiği antlaşma, Avusturya'yı savaş dışı bıraktı ve Venedik Cumhuriyeti'nin topraklarının Fransa-Avusturya arasında paylaşılmasını öngördü. Anlaşma, bin yıllık Venedik bağımsızlığının sonu ve Napolyon'un artık sivil hükümetten bağımsız hareket edebildiğinin ilk kanıtıydı.",
  kaynak:"Fondation Napoléon (napoleon.org), «Le traité de Campoformio, 17 octobre 1797» https://www.napoleon.org/histoire-des-2-empires/articles/le-traite-de-campoformio-17-octobre-1797/ — «La signature du traité définitif eut lieu au château de Campoformio le 17 octobre» ; standart ders kitabı bilgisi", ic_not_kaynak:"venedik dosyasındaki 1797-10-17 kaydıyla AYNI olay, dunya hizalaması için bkz. kronoloji_venedik.js", yer_kon:[46.017,13.167] },

{ kimlik:"m-014343", t:"1798-07-01", b:"Napolyon'un Mısır Seferi'nin başlaması", tur:"savas", onem:5, dunya:4, kapsam:"dis", yer_id:"Kahire",
  etiket:["askeri","savas","isgal","konu-askeri"],
  d:"Direktuvar, İngiltere'nin Hindistan yolunu kesmek ve Napolyon'u başkentten uzak tutmak amacıyla Mısır Seferi'ni onayladı; sefer aynı zamanda Osmanlı ile 1536'dan beri süren dostane ilişkiyi ilk kez doğrudan savaşa dönüştürdü. Napolyon'un beraberinde götürdüğü bilim heyeti (Institut d'Égypte) modern Egyptology'nin de başlangıcı oldu.",
  kaynak:"TDV `fransa` maddesi (canlı) — \"1 Temmuz 1798’de Napolyon Mısır’ı işgal etti.\"" },

{ kimlik:"m-014385", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «coup d'État de brumaire an VIII» https://www.larousse.fr/encyclopedie/divers/coup_d%C3%89tat_de_brumaire_an_VIII/110411 — «Le 18 brumaire an VIII (9 novembre 1799)» ; standart ders kitabı bilgisi — dunya:4, siyasî model olarak uzun vadeli etkisi nedeniyle","toprak":true,  t:"1799-11-09", b:"18 Brumaire Darbesi — Napolyon'un iktidara gelişi", tur:"siyaset", onem:5, dunya:4, kapsam:"ic", yer_id:"Paris",
  etiket:["siyaset","kriz","idari","darbe-askeri","konu-siyasi","konu-idari","konu-darbe"],
  d:"Napolyon, Direktuvar rejimini askerî güçle devirip kendisini üç konsülden biri (ve fiilen tek karar verici) ilan etti; darbe, on yıllık İhtilâl döneminin siyasî deneylerini kapatıp bireysel askerî otoriteye dayalı yeni bir çağ açtı. Cumhuriyet takviminde 'Brumaire ayının 18. günü' adını taşıyan olay, sonraki bütün askerî darbeler için standart bir siyasî model hâline geldi.",
  kaynak:"Larousse, Encyclopédie, «coup d'État de brumaire an VIII» https://www.larousse.fr/encyclopedie/divers/coup_d%C3%89tat_de_brumaire_an_VIII/110411 — «Le 18 brumaire an VIII (9 novembre 1799)»; standart ders kitabı bilgisi." },

{ kimlik:"m-014391", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Fondation Napoléon (napoleon.org), «Masses de granit : de nouvelles institutions napoléoniennes» https://www.napoleon.org/jeunes-historiens/napodoc/masses-de-granit-de-nouvelles-institutions-napoleoniennes/ — «La Banque de France – 1800 Cet établissement, créé le 18 janvier 1800» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1800-01-18", b:"Fransa Bankası'nın (Banque de France) kurulması", tur:"ekonomi", onem:4, dunya:3, kapsam:"ic", yer_id:"Paris",
  etiket:["ekonomi","ekonomi","idari","islahat","konu-idari","konu-ekonomi","konu-islahat"],
  d:"Napolyon, İhtilâl'in kâğıt para krizlerinden sonra ülkenin maliyesini istikrara kavuşturmak için merkezî bir emisyon bankası kurdurdu. Kurum, bugün de Fransa'nın merkez bankası olarak faaliyetini sürdürüyor ve modern merkez bankacılığının erken örneklerinden biridir.",
  kaynak:"Fondation Napoléon (napoleon.org), «Masses de granit : de nouvelles institutions napoléoniennes» https://www.napoleon.org/jeunes-historiens/napodoc/masses-de-granit-de-nouvelles-institutions-napoleoniennes/ — «La Banque de France – 1800 Cet établissement, créé le 18 janvier 1800»; standart ders kitabı bilgisi." },

{ kimlik:"m-014412", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «concordat» https://www.larousse.fr/encyclopedie/divers/concordat/35956 — «Elles aboutissent, le 15 juillet 1801, à un acte appelé Concordat» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1801-07-15", b:"Napolyon-Papalık Konkordatosu", tur:"din", onem:4, dunya:3, kapsam:"ic", 
  etiket:["din","antlasma","reform","konu-diplomasi","konu-din","konu-islahat"],
  d:"Napolyon, Katolikliği 'Fransızların çoğunluğunun dini' olarak tanıyan ama devlet denetimini koruyan bir anlaşmayla papalıkla İhtilâl'den beri süren çatışmayı sona erdirdi. Konkordato, 1905'e kadar kilise-devlet ilişkilerinin çerçevesini belirleyecekti.",
  kaynak:"Larousse, Encyclopédie, «concordat» https://www.larousse.fr/encyclopedie/divers/concordat/35956 — «Elles aboutissent, le 15 juillet 1801, à un acte appelé Concordat»; standart ders kitabı bilgisi.", yer_id:"Paris" },

{ kimlik:"m-014426", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «Légion d'honneur» https://www.larousse.fr/encyclopedie/divers/L%C3%A9gion_dhonneur/129310 — «Chronologie 1802 Création de la Légion d'honneur (19 mai)» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1802-05-19", b:"Légion d'Honneur nişanının kurulması", tur:"idari", onem:3, dunya:2, kapsam:"ic", yer_id:"Paris",
  etiket:["idari","reform","konu-idari","konu-islahat"],
  d:"Napolyon, askerî ve sivil hizmette üstün başarı gösterenleri ödüllendirmek için doğuma değil liyakate dayalı yeni bir onur nişanı kurdu. Kurum, İhtilâl'in eşitlikçi ilkeleriyle askerî-bürokratik hiyerarşiyi uzlaştırma girişiminin simgesi oldu ve bugün de yürürlüktedir.",
  kaynak:"Larousse, Encyclopédie, «Légion d'honneur» https://www.larousse.fr/encyclopedie/divers/L%C3%A9gion_dhonneur/129310 — «Chronologie 1802 Création de la Légion d'honneur (19 mai)»; standart ders kitabı bilgisi." },



{ kimlik:"m-014425","toprak":false,  t:"1802-05-01", b:"Lise (Lycée) sisteminin kurulması", tur:"reform", onem:3, dunya:2, kapsam:"ic", 
  etiket:["reform","idari","bilim","konu-idari","konu-bilim","konu-islahat"],
  d:"Napolyon, devlete bağlı, standart müfredatlı orta öğretim kurumları (lycées) kurarak eğitimi merkezî devlet denetimine aldı. Sistem, Fransız millî eğitiminin çekirdek yapısını oluşturdu ve yüzyıllar boyunca büyük ölçüde korundu.",
  kaynak:"Larousse, Encyclopédie, «lycée» https://www.larousse.fr/encyclopedie/divers/lyc%C3%A9e/66977 — «remonte en France à la loi du 2 floréal an X (1er mai 1802)» ; standart ders kitabı bilgisi — gün bilinmiyor, ay bilgisiyle yazıldı", yer_id:"Paris" },

{ kimlik:"m-014468", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Fondation Napoléon (napoleon.org), «La promulgation du Code civil des Français (21 mars 1804)» https://www.napoleon.org/histoire-des-2-empires/dossiers-thematiques/la-promulgation-du-code-civil-des-francais-21-mars-1804/ — «Le Code civil des Français ... fut promulgué le 21 mars 1804» ; standart ders kitabı bilgisi — dunya:5, küresel hukuk sistemleri üzerindeki kalıcı etki nedeniyle","toprak":false,  t:"1804-03-21", b:"Napolyon Kanunu'nun (Code civil) yürürlüğe girmesi", tur:"kanun", onem:5, dunya:5, kapsam:"ic", yer_id:"Paris",
  etiket:["kanun","reform","idari","konu-idari","konu-islahat","konu-hukuk"],
  d:"Napolyon'un kişisel gözetiminde hazırlanan medeni kanun, mülkiyet, aile ve sözleşme hukukunu tek, tutarlı ve akılcı bir sistemde birleştirdi. Kanun, Napolyon'un fetihleriyle Avrupa'nın büyük bölümüne ve ötesine yayılarak modern kıta hukuk sistemlerinin en etkili tek metni hâline geldi.",
  kaynak:"Fondation Napoléon (napoleon.org), «La promulgation du Code civil des Français (21 mars 1804)» https://www.napoleon.org/histoire-des-2-empires/dossiers-thematiques/la-promulgation-du-code-civil-des-francais-21-mars-1804/ — «Le Code civil des Français ... fut promulgué le 21 mars 1804»; standart ders kitabı bilgisi." },

{ kimlik:"m-014474","toprak":true,  t:"1804-12-02", b:"Napolyon Notre-Dame'da taç giydi", tur:"hukumdar", onem:4, dunya:5, kapsam:"ic", yer_id:"Paris",
  etiket:["hukumdar","hanedan","din","konu-hanedan","konu-din"],
  d:"Napolyon, Notre-Dame Katedrali'nde Papa VII. Pius'un huzurunda tacı kendi eliyle başına koyarak Fransızların İmparatoru unvanını aldı; jest, otoritesinin kiliseden değil kendi gücünden geldiğini simgeliyordu. Taç giyme, Cumhuriyet'in fiilen bir imparatorluğa dönüştüğü ve Avrupa'nın yeni bir hanedanla tanıştığı andır.",
  kaynak:"TDV İslâm Ansiklopedisi, «fransa» (islamansiklopedisi.org.tr/fransa): Napolyon'u imparator kabul eden anayasayla imparatorluk dönemi başladı (1804-1814) [yalnız yıl teyitli; taç giyme günü 2 Aralık teyitsiz]" },

{ kimlik:"m-014500", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «bataille d'Austerlitz» https://www.larousse.fr/encyclopedie/divers/bataille_d_Austerlitz/106786 — «bataille d'Austerlitz (2 décembre 1805)» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1805-12-02", b:"Austerlitz Savaşı — 'Üç İmparator Muharebesi'", tur:"savas", onem:4, dunya:4, kapsam:"dis", yer_id:"",
  etiket:["askeri","savas","konu-askeri"],
  d:"Napolyon, sayıca üstün Avusturya-Rusya ortak ordusunu taktik bir başyapıtla ezici biçimde yendi; zafer, Üçüncü Koalisyon'u dağıttı ve Napolyon'un askerî dehasının doruk noktası sayılır. Muharebe, ertesi yıl Kutsal Roma-Germen İmparatorluğu'nun tasfiyesine giden yolu açtı.",
  kaynak:"Larousse, Encyclopédie, «bataille d'Austerlitz» https://www.larousse.fr/encyclopedie/divers/bataille_d_Austerlitz/106786 — «bataille d'Austerlitz (2 décembre 1805)»; standart ders kitabı bilgisi.", yer_kon:[49.152,16.882] },

{ kimlik:"m-014525","toprak":true,  t:"1806-08-06", b:"Kutsal Roma-Germen İmparatorluğu'nun sona ermesi", tur:"son", onem:4, dunya:5, kapsam:"dis", 
  etiket:["diplomasi","siyaset","konu-siyasi","konu-diplomasi"],
  d:"Napolyon'un kurduğu Ren Konfederasyonu'nun baskısı altında II. Franz, sekiz asırlık Kutsal Roma-Germen İmparatorluğu tacından resmen feragat etti. Fransa'nın dolaylı ama belirleyici rolü, Avrupa'nın en eski siyasî kurumunu tarihe gömdü.",
  kaynak:"standart ders kitabı bilgisi · Habsburg kronolojisiyle birebir aynı", yer_id:"Viyana", ic_not:"16.12 MAC OKUYUCU K5 [teyit]: Mac okuyucu (K5, E-74) BULUNDU, tek kaynak, çift teyit YOK: 6 Ağustos 1806; \"rinunciò (6 agosto 1806) alla corona\"; T sacro-romano-impero_(Dizionario-di-Storia)/ | [01.01.2027: kaynak alanından taşınan çalışma notu] dunya:5 — Habsburg kronolojisiyle birebir aynı" },

{ kimlik:"m-014530", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «Blocus continental» https://www.larousse.fr/encyclopedie/divers/Blocus_continental/109144 — «Napoléon riposte par le décret de Berlin (21 novembre 1806)» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1806-11-21", b:"Kıta Ablukası'nın (Berlin Kararnamesi) ilanı", tur:"ekonomi", onem:4, dunya:4, kapsam:"dis", yer_id:"Berlin",
  etiket:["ekonomi","ekonomi","diplomasi","konu-diplomasi","konu-ekonomi"],
  d:"Napolyon, İngiltere'yi ekonomik olarak boğmak için bütün kıta Avrupası'nın İngiliz mallarıyla ticaretini yasakladı. Ablukanın etkisiz kalması ve kaçakçılığı önlemek için gerekli işgaller (özellikle İspanya ve sonra Rusya), imparatorluğun aşırı yayılmasının başlıca nedenlerinden biri oldu.",
  kaynak:"Larousse, Encyclopédie, «Blocus continental» https://www.larousse.fr/encyclopedie/divers/Blocus_continental/109144 — «Napoléon riposte par le décret de Berlin (21 novembre 1806)»; standart ders kitabı bilgisi." },

{ kimlik:"m-014556", t:"1807-07-07", b:"Tilsit Antlaşması", tur:"antlasma", onem:4, dunya:4, kapsam:"dis", yer_id:"",
  etiket:["antlasma","diplomasi","ittifak","konu-diplomasi"],
  d:"Napolyon ile Çar I. Aleksandr, bir sal üzerinde Niemen Nehri'nde buluşup Rusya-Fransa ittifakını ve Prusya'nın topraklarının yarısını kaybetmesini öngören antlaşmayı imzaladı. Barış geçiciydi; beş yıl sonra aynı ittifakın çöküşü Napolyon'un Rusya Seferi'ne yol açacaktı.",
  kaynak:"TDV `fransa` maddesi (canlı) \"1807: Tilsit Antlaşması\" — gün akademik kaynaklarla çapraz kontrol edildi (7 Temmuz 1807)", yer_kon:[55.082,21.879] },

{ kimlik:"m-014580","toprak":false,  t:"1808-09-27", b:"Erfurt Kongresi — Napolyon-Çar Aleksandr görüşmesi", tur:"diplomasi", onem:3, dunya:2, kapsam:"dis", yer_id:"Erfurt",
  etiket:["diplomasi","konu-diplomasi"],
  d:"Napolyon ile Çar I. Aleksandr, İspanya'daki savaşın gölgesinde ittifaklarını tazelemek için Erfurt'ta bir araya geldi; görüşmeler görkemli ama sonuçları sınırlı kaldı. TDV maddesi bu buluşmayı Osmanlı-Fransa-Rusya üçgeni bağlamında ayrıca kaydeder.",
  kaynak:"TDV `fransa` maddesi (canlı) — Ekim 1808'de Erfurt'ta Napolyon-Çar Aleksandr görüşmesi" },

{ kimlik:"m-014588","toprak":true,  t:"1809-05-17", b:"Papalık topraklarının Fransa'ya ilhakı", tur:"isgal", onem:3, dunya:2, kapsam:"dis", 
  etiket:["isgal","din","konu-askeri","konu-din"],
  d:"Napolyon, Kıta Ablukası'na direnen Papa VII. Pius'un topraklarını imparatorluğa ilhak etti; Papa'yı aforoz etmesi üzerine Fransız kuvvetleri onu tutuklayıp 1814'e kadar hapsetti.", ic_not_d:"Olay, `data/devletler.js`teki Papalık Devleti kaydında zaten işlenmiştir; bu maddede Fransa cephesinden özetlenir.",
  kaynak:"Enciclopedia dei Papi (Treccani) «Pio VII», https://www.treccani.it/enciclopedia/pio-vii_(Enciclopedia-dei-Papi)/ (19.12.2026 okundu). Kaynağın verdiği: 17 Mayıs 1809 (Viyana'da imzalanan ilhak kararı)", yer_id:"Viyana" },

{ kimlik:"m-014671", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «campagne de Russie» https://www.larousse.fr/encyclopedie/divers/campagne_de_Russie/141835 — «Le 24 juin, la Grande Armée ... franchit le Niémen» ; standart ders kitabı bilgisi — dunya:5, imparatorluğun askerî gücünün kalıcı biçimde kırılması nedeniyle","toprak":false,  t:"1812-06-24", b:"Napolyon'un Rusya Seferi'nin başlaması", tur:"savas", onem:5, dunya:5, kapsam:"dis", yer_id:"Moskova",
  etiket:["askeri","savas","kayip","konu-askeri"],
  d:"Yaklaşık 600 bin kişilik 'Büyük Ordu' Rusya'yı istila etti; Moskova'yı ele geçirmesine rağmen Rus tarafının yakılmış toprak taktiği ve ardından gelen kış, orduyu neredeyse tamamen imha etti. Facia, Napolyon imparatorluğunun askerî çekirdeğini yok ederek çöküşünü geri döndürülemez hâle getirdi.",
  kaynak:"Larousse, Encyclopédie, «campagne de Russie» https://www.larousse.fr/encyclopedie/divers/campagne_de_Russie/141835 — «Le 24 juin, la Grande Armée ... franchit le Niémen»; standart ders kitabı bilgisi." },

{ kimlik:"m-014704", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «bataille de Leipzig» https://www.larousse.fr/encyclopedie/divers/bataille_de_Leipzig/129354 — «bataille de Leipzig (16-19 octobre 1813)» ; standart ders kitabı bilgisi — dunya:5, ölçek ve sonuç itibarıyla Napolyon çağının dönüm savaşı","toprak":false,  t:"1813-10-19", b:"Leipzig Savaşı — 'Milletler Savaşı'", tur:"savas", onem:5, dunya:5, kapsam:"dis", yer_id:"Leipzig",
  etiket:["askeri","savas","konu-askeri"],
  d:"Rusya, Prusya, Avusturya ve İsveç'in ortak ordusu, Napolyon'un yeniden topladığı orduyu dört günlük dev bir muharebede yendi; savaş, Napolyon çağının Avrupa'da gördüğü en büyük çarpışmaydı. Yenilgi, Fransız kuvvetlerini Ren'in gerisine çekilmeye zorlayarak imparatorluğun sonunu kesinleştirdi.",
  kaynak:"Larousse, Encyclopédie, «bataille de Leipzig» https://www.larousse.fr/encyclopedie/divers/bataille_de_Leipzig/129354 — «bataille de Leipzig (16-19 octobre 1813)»; standart ders kitabı bilgisi." },

{ kimlik:"m-014727", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Fondation Napoléon (napoleon.org), «Les adieux de Fontainebleau» https://www.napoleon.org/histoire-des-2-empires/tableaux/les-adieux-de-fontainebleau/ — «Napoléon accepte la défaite ... et annonce son abdication le 6 avril 1814» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1814-04-06", b:"Napolyon'un tahttan feragati ve Elba'ya sürgünü", tur:"son", onem:5, dunya:4, kapsam:"ic", yer_id:"Elba",
  etiket:["hukumdar","son","konu-siyasi","konu-hanedan","konu-demografi"],
  d:"Müttefik kuvvetlerin Paris'e girmesinin ardından Napolyon koşulsuz feragat etmeye zorlandı ve küçük Elba Adası'na sürgüne gönderildi; Bourbon hanedanından XVIII. Louis tahta çıkarak Restorasyon dönemini başlattı. On beş yıllık imparatorluk deneyi burada resmen sona erdi — ama henüz kesin değildi.",
  kaynak:"Fondation Napoléon (napoleon.org), «Les adieux de Fontainebleau» https://www.napoleon.org/histoire-des-2-empires/tableaux/les-adieux-de-fontainebleau/ — «Napoléon accepte la défaite ... et annonce son abdication le 6 avril 1814»; standart ders kitabı bilgisi." },

{ kimlik:"m-014767", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «les Cent-Jours» https://www.larousse.fr/encyclopedie/divers/les_Cent-Jours/112335 — «son arrivée à Paris après son retour de l'île d'Elbe (20 mars 1815)» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1815-03-20", b:"Napolyon'un Elba'dan dönüşü — Yüz Gün", tur:"kriz", onem:4, dunya:4, kapsam:"ic", yer_id:"Paris",
  etiket:["askeri","siyaset","kriz","konu-askeri","konu-siyasi"],
  d:"Napolyon, Elba'dan kaçıp tek bir el ateş edilmeden Paris'e yürüdü; XVIII. Louis kaçtı ve İmparator yeniden tahta oturdu. 'Yüz Gün' olarak anılan bu kısa dönem, üç ay sonra Waterloo'da kesin bir yenilgiyle son bulacaktı.",
  kaynak:"Larousse, Encyclopédie, «les Cent-Jours» https://www.larousse.fr/encyclopedie/divers/les_Cent-Jours/112335 — «son arrivée à Paris après son retour de l'île d'Elbe (20 mars 1815)»; standart ders kitabı bilgisi." },

{ kimlik:"m-014787", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «bataille de Waterloo» https://www.larousse.fr/encyclopedie/divers/bataille_de_Waterloo/149568 — «bataille de Waterloo (18 juin 1815)» ; standart ders kitabı bilgisi — dunya:5, çağ kapatan nihai yenilgi olması nedeniyle","toprak":false,  t:"1815-06-18", b:"Waterloo Savaşı — Napolyon'un kesin yenilgisi", tur:"savas", onem:5, dunya:5, kapsam:"dis", yer_id:"",
  etiket:["askeri","savas","kayip","konu-askeri"],
  d:"Wellington ve Blücher komutasındaki İngiliz-Prusya ortak kuvvetleri, bugünkü Belçika'da Napolyon'u kesin biçimde yendi; imparator dört gün sonra ikinci kez ve bu sefer nihai olarak feragat etti. Waterloo, çağdaş dilde 'kesin ve nihai yenilgi' anlamında bir deyim hâline gelecek kadar tarihe kazındı.",
  kaynak:"Larousse, Encyclopédie, «bataille de Waterloo» https://www.larousse.fr/encyclopedie/divers/bataille_de_Waterloo/149568 — «bataille de Waterloo (18 juin 1815)»; standart ders kitabı bilgisi.", yer_kon:[50.717,4.4] },

{ kimlik:"m-014778","toprak":true,  t:"1815-06-09", b:"Viyana Kongresi Nihaî Senedi'nin imzalanması", tur:"antlasma", onem:4, dunya:5, kapsam:"dis", yer_id:"Viyana",
  etiket:["antlasma","diplomasi","toprak-kayip","konu-askeri","konu-diplomasi"],
  d:"Napolyon savaşlarını bitiren büyük düzenleme, Fransa'yı 1792 sınırlarına geri çekti ama büyük güç statüsünü korudu; Talleyrand'ın diplomatik becerisi, yenilen bir devletin masada tam bir taraf olarak yer almasını sağladı. Kongre'nin kurduğu 'güçler dengesi' düzeni, bir asra yakın büyük bir Avrupa savaşını önleyecekti.",
  kaynak:"TDV İslâm Ansiklopedisi, «italya» ve «rusya» maddeleri: Viyana Kongresi 1815 [yalnız yıl teyitli; gün 9 Haziran teyitsiz]" },

{ kimlik:"m-014945", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Encyclopedia.com (Gale, Encyclopedia of World Biography), «Charles X» https://www.encyclopedia.com/people/history/french-history-biographies/charles-x — «On Sept. 16, 1824, Louis XVIII died, and Artois became Charles X» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1824-09-16", b:"X. Charles'ın tahta çıkışı", tur:"hukumdar", onem:3, dunya:1, kapsam:"ic", yer_id:"Paris",
  etiket:["hukumdar","konu-hanedan"],
  d:"XVIII. Louis'nin ölümüyle tahta çıkan kardeşi X. Charles, eski rejimin ('Ancien Régime') ayrıcalıklarını geri getirmeye çalışan sert muhafazakâr politikalarıyla altı yıl içinde kendi devrilişini hazırlayacaktı. Onun saltanatı, Restorasyon'un giderek halk desteğinden kopan son evresidir.",
  kaynak:"Encyclopedia.com (Gale, Encyclopedia of World Biography), «Charles X» https://www.encyclopedia.com/people/history/french-history-biographies/charles-x — «On Sept. 16, 1824, Louis XVIII died, and Artois became Charles X»; standart ders kitabı bilgisi." },

{ kimlik:"m-015017","toprak":false,  t:"1827-10-20", b:"Navarin Deniz Savaşı", tur:"savas", onem:3, dunya:3, kapsam:"dis", yer_id:"",
  etiket:["askeri","savas","konu-askeri"],
  d:"Fransa, İngiltere ve Rusya'nın birleşik donanması, Yunan bağımsızlık ayaklanmasını bastırmaya çalışan Osmanlı-Mısır donanmasını Navarin Körfezi'nde imha etti. TDV maddesinde de anılan bu müdahale, Fransa'nın Osmanlı'ya karşı ilk kez doğrudan silahlı harekâta katıldığı andır.",
  kaynak:"TDV `fransa` maddesi (canlı) — 1827 (Navarin): müttefik donanmasının Osmanlı donanmasını yakması", yer_kon:[36.91,21.68] },

{ kimlik:"m-015053","toprak":true,  t:"1829-04-24", b:"Yunanistan bağımsızlığının Bâbıâli'ye kabul ettirilmesi", tur:"diplomasi", onem:3, dunya:3, kapsam:"dis", yer_id:"İstanbul",
  etiket:["diplomasi","siyaset","konu-siyasi","konu-diplomasi"],
  d:"Fransa'nın da içinde bulunduğu büyük güçler baskısıyla Osmanlı, Yunan bağımsızlığını fiilen kabul etmek zorunda kaldı. TDV maddesi bu tarihi Fransa-Osmanlı ilişkilerinin gerginleştiği bir dönüm noktası olarak kaydeder.",
  kaynak:"TDV `fransa` maddesi (canlı) — \"Müttefik devletler Londra’da imzaladıkları yeni bir protokolle bağımsız Yunanistan’ın sınırlarını belirlediler; bu karar 24 Nisan 1829’da Bâbıâli’ye zorla kabul ettirildi.\"" },

{ kimlik:"m-015086","toprak":true,  t:"1830-06-14", b:"Fransa'nın Cezayir'i işgali", tur:"isgal", onem:5, dunya:4, kapsam:"dis", yer_id:"Cezayir",
  etiket:["isgal","toprak-kazanc","askeri","konu-askeri"],
  d:"X. Charles hükümeti, iç siyasî desteğini pekiştirmek amacıyla düzenlediği seferle Cezayir'i işgal etti; işgal 132 yıl sürecek bir sömürge egemenliğinin başlangıcı oldu. TDV maddesi tarihi doğrudan verir; olay Osmanlı'nın Kuzey Afrika'daki nüfuzuna ilk büyük Avrupa darbesidir.",
  kaynak:"TDV `fransa` maddesi (canlı) — 1830 (14 Haziran): Fransa'nın Cezayir işgali" },

{ kimlik:"m-015088", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «journées de juillet 1830» https://www.larousse.fr/encyclopedie/divers/journ%C3%A9es_de_juillet_1830/126253 — «Dans la nuit du 27 au 28 juillet le mouvement est devenu révolutionnaire» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":true,  t:"1830-07-28", b:"Temmuz Devrimi ('Üç Şanlı Gün')", tur:"isyan", onem:5, dunya:4, kapsam:"ic", yer_id:"Paris",
  etiket:["isyan","hanedan","kriz","konu-siyasi","konu-isyan","konu-hanedan"],
  d:"X. Charles'ın basın özgürlüğünü ve seçmen tabanını kısıtlayan kararnameleri, Paris'te üç günlük bir barikat ayaklanmasına yol açtı; kral tahttan çekilmek zorunda kaldı.", ic_not_d:"`data/devletler.js`teki fransa-cumhuriyet kaydındaki 1830-08-09 maddesiyle (Louis Philippe'in tahta çıkışı) doğrudan bağlantılıdır.",
  kaynak:"Larousse, Encyclopédie, «journées de juillet 1830» https://www.larousse.fr/encyclopedie/divers/journ%C3%A9es_de_juillet_1830/126253 — «Dans la nuit du 27 au 28 juillet le mouvement est devenu révolutionnaire»; standart ders kitabı bilgisi." },

{ kimlik:"m-015090", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] data/devletler.js (fransa-cumhuriyet kaydı) — TDV `fransa` genel maddesiyle uyumlu","toprak":false,  t:"1830-08-09", b:"Louis Philippe'in tahta çıkışı — Temmuz Monarşisi", tur:"hukumdar", onem:4, dunya:3, kapsam:"ic", yer_id:"Paris",
  etiket:["hukumdar","anayasa","konu-hanedan","konu-islahat","konu-hukuk"],
  d:"Orléans kolundan Louis Philippe, 'Fransızların Kralı' unvanıyla ve daha geniş bir seçmen tabanına dayanan anayasal bir monarşiyle tahta çıktı. On sekiz yıl sürecek Temmuz Monarşisi, büyük burjuvazinin siyasî iktidara ortak olduğu bir dönem oldu.",
  kaynak:"TDV `fransa` genel maddesiyle uyumlu" },

{ kimlik:"m-015081","toprak":false,  t:"1830-02-25", b:"'Hernani Savaşı' — Victor Hugo ve Romantizmin zaferi", tur:"kultur", onem:3, dunya:2, kapsam:"ic", yer_id:"Paris",
  etiket:["kultur","kultur","konu-kultur"],
  d:"Victor Hugo'nun klasik tiyatro kurallarını çiğneyen oyunu 'Hernani'nin ilk gösterimi, klasisist ve romantik taraftarlar arasında salonda neredeyse yumruk yumruğa bir kavgaya dönüştü. Olay, Romantizm akımının Fransız sahnesindeki kesin zaferi olarak edebiyat tarihine geçti.",
  kaynak:"BnF Essentiels, 'La bataille d'Hernani' ve Larousse, 'bataille d'Hernani': ilk temsil 25 Şubat 1830, Comédie-Française" },

{ kimlik:"m-015176","toprak":false,  t:"1833-07-08", b:"Hünkâr İskelesi Antlaşması'nın imzalanması", tur:"diplomasi", onem:3, dunya:3, kapsam:"dis", yer_id:"",
  etiket:["diplomasi","siyaset","konu-siyasi","konu-diplomasi"],
  d:"Osmanlı'nın Rusya ile imzaladığı bu savunma ittifakı, Fransa ve İngiltere'de büyük kaygı yarattı; TDV maddesi olayı Fransa'nın Osmanlı Boğazlar siyasetine ilgisinin arttığı bir dönüm noktası olarak kaydeder. Antlaşma, Fransa'yı sonraki on yıllarda Osmanlı toprak bütünlüğünü destekleyen bir Boğazlar siyasetine yöneltti.",
  kaynak:"TDV `fransa` maddesi (canlı) — \"1833: Hünkâr İskelesi Antlaşması\" · gün akademik literatürle çapraz kontrol edildi", yer_kon:[41.05,29.05] },

{ kimlik:"m-015314","toprak":false,  t:"1840-07-15", b:"Londra Antlaşması — Osmanlı toprak bütünlüğünün Avrupa güvencesi", tur:"antlasma", onem:3, dunya:3, kapsam:"dis", yer_id:"Londra",
  etiket:["antlasma","diplomasi","konu-diplomasi"],
  d:"Fransa'nın dışlandığı bu antlaşmayla İngiltere, Avusturya, Prusya ve Rusya, Osmanlı'nın toprak bütünlüğünü Mısır Valisi Mehmed Ali Paşa'ya karşı güvence altına aldı. Fransa'nın Mehmed Ali'yi desteklediği bu kriz, ülkeyi kısa süreliğine Avrupa'da yalnız bıraktı.",
  kaynak:"TDV `fransa` maddesi (canlı) — \"Bu arada 15 Temmuz 1840’ta, Fransa dışındaki Avrupa devletleri Mısır meselesini çözmek için Londra Antlaşması’nı imzalayarak Osmanlı Devleti’nin toprak bütünlüğünü korumaya, bunun için gerekirse askerî müdahaleye karar verdiler.\"" },

{ kimlik:"m-015434","toprak":true,  t:"1848-02-24", b:"Şubat Devrimi — II. Cumhuriyet'in ilanı", tur:"kurulus", onem:5, dunya:5, ic_not_dunya:"KRON-BOLGE-1110 (Emre, 10 Kasım 2026, öneri listesi onayı): 4→5 — 1848 Devrimleri dalgasının kıvılcımı", kapsam:"ic", yer_id:"Paris",
  etiket:["isyan","kurulus","anayasa","konu-siyasi","konu-isyan","konu-islahat","konu-hukuk"],
  d:"Paris'teki halk ayaklanması Louis Philippe'i tahttan indirdi; geçici hükümet Cumhuriyet'i ilan etti ve erkekler için genel oy hakkını tanıdı. Devrim, aynı yıl bütün Avrupa'yı saracak devrimci dalganın (1848 Devrimleri) kıvılcımı oldu.",
  kaynak:"TDV İslâm Ansiklopedisi, «fransa» (islamansiklopedisi.org.tr/fransa): Louis Philippe tahttan çekildi, cumhuriyet ilân edildi (24-25 Şubat 1848)" },

{ kimlik:"m-015446", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «Victor Schœlcher» https://www.larousse.fr/encyclopedie/personnage/Victor_Schoelcher/143570 — «Décret d'abolition de l'esclavage dans les colonies, préparé par V. Schœlcher (27 avril)» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1848-04-27", b:"Fransız sömürgelerinde köleliğin kaldırılması", tur:"reform", onem:4, dunya:3, kapsam:"ic", 
  etiket:["reform","sosyal","kanun","konu-islahat","konu-sosyal","konu-hukuk"],
  d:"Geçici hükümetin altında Victor Schoelcher'in öncülüğünde çıkarılan kararname, Fransız sömürgelerindeki köleliği kesin olarak kaldırdı. Karar, İhtilâl'in 1794'te ilan edip Napolyon'un 1802'de geri getirdiği yasağın nihai ve kalıcı hâle gelmesiydi.",
  kaynak:"Larousse, Encyclopédie, «Victor Schœlcher» https://www.larousse.fr/encyclopedie/personnage/Victor_Schoelcher/143570 — «Décret d'abolition de l'esclavage dans les colonies, préparé par V. Schœlcher (27 avril)»; standart ders kitabı bilgisi.", yer_id:"Paris" },

{ kimlik:"m-015459", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «Napoléon III» https://www.larousse.fr/encyclopedie/personnage/Napol%C3%A9on_III/134750 — «il est élu à la présidence de la République le 10 décembre 1848» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1848-12-10", b:"Louis-Napoléon Bonapart'ın cumhurbaşkanı seçilmesi", tur:"siyaset", onem:4, dunya:2, kapsam:"ic", yer_id:"Paris",
  etiket:["siyaset","hanedan","konu-siyasi","konu-hanedan"],
  d:"Napolyon'un yeğeni Louis-Napoléon, adının taşıdığı prestijle genel oyda ezici bir çoğunlukla II. Cumhuriyet'in ilk cumhurbaşkanı seçildi. Dört yıl sonra kendisini imparator ilan ederek Cumhuriyet'i bizzat sona erdirecekti.",
  kaynak:"Larousse, Encyclopédie, «Napoléon III» https://www.larousse.fr/encyclopedie/personnage/Napol%C3%A9on_III/134750 — «il est élu à la présidence de la République le 10 décembre 1848»; standart ders kitabı bilgisi." },

{ kimlik:"m-015535","toprak":true,  t:"1852-12-02", b:"III. Napolyon'un imparator ilan edilmesi — II. İmparatorluk", tur:"hukumdar", onem:5, dunya:3, kapsam:"ic", yer_id:"Paris",
  etiket:["hukumdar","hanedan","kurulus","konu-siyasi","konu-hanedan"],
  d:"Louis-Napoléon, bir yıl önceki askerî darbesinin ardından halkoylamasıyla kendisini III. Napolyon unvanıyla imparator ilan etti; tarih, amcasının taç giymesinin (2 Aralık 1804) yıldönümüne bilerek denk getirildi.", ic_not_d:"`data/devletler.js` bu tarihi zaten kaydediyordu; bu dosyada TDV ve akademik kaynakla doğrulanarak korundu.",
  kaynak:"TDV İslâm Ansiklopedisi, «fransa» (islamansiklopedisi.org.tr/fransa): Louis Napolyon III. Napolyon adıyla imparator ilân etti (2 Aralık 1852)" },

{ kimlik:"m-015566","toprak":false,  t:"1854-03-27", gun:"27 Mart 1854 (İngiltere 28 Mart); savaşın kendisi 1853'te başlamıştı", b:"Fransa Rusya'ya savaş ilan etti — Kırım Savaşı'na Osmanlı yanında giriş", tur:"savas", onem:4, dunya:4, kapsam:"dis", 
  etiket:["askeri","savas","ittifak","konu-askeri","konu-diplomasi"],
  d:"Fransa, Rusya'nın Osmanlı topraklarına yayılmasını Akdeniz çıkarlarına tehdit sayarak İngiltere'yle birlikte Osmanlı'nın yanında savaşa girdi; TDV maddesi bu ittifakı 1853-1856 arasında açıkça kaydeder. Savaş, III. Napolyon'a beklediği uluslararası prestiji kazandırdı ve Paris'te imzalanan barışla (1856) sona erecekti.",
  kaynak:"TDV `fransa`: Kırım Savaşı Rusya'nın saldırısıyla 22 Haziran 1853'te başladı, Fransa ve İngiltere Osmanlı yanında savaşa girdi (gün vermez) · gün: Encyclopaedia Britannica, 'Crimean War' — İngiltere ve Fransa Mart 1854'te savaş ilan etti · Dikkat: eski kaynak alanındaki tırnaklı TDV cümlesi TDV'de BİREBİR YOK, kaldırıldı", yer_id:"Paris" },

{ kimlik:"m-015591", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Fondation Napoléon (napoleon.org), «Les expositions universelles sous le Second Empire» https://www.napoleon.org/histoire-des-2-empires/dossiers-thematiques/les-expositions-universelles-sous-le-second-empire — «sur les Champs-Élysées du 15 mai (inauguration officielle) au 31 octobre 1855» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1855-05-15", b:"Paris Dünya Sergisi", tur:"kultur", onem:3, dunya:2, kapsam:"ic", yer_id:"Paris",
  etiket:["kultur","ekonomi","bilim","konu-bilim","konu-ekonomi","konu-kultur"],
  d:"III. Napolyon rejiminin sanayi ve kültür gücünü sergilemek için düzenlediği ilk büyük Paris Dünya Sergisi, milyonlarca ziyaretçi çekti. Sergi, imparatorluğun ekonomik modernleşme iddiasının uluslararası vitrini oldu.",
  kaynak:"Fondation Napoléon (napoleon.org), «Les expositions universelles sous le Second Empire» https://www.napoleon.org/histoire-des-2-empires/dossiers-thematiques/les-expositions-universelles-sous-le-second-empire — «sur les Champs-Élysées du 15 mai (inauguration officielle) au 31 octobre 1855»; standart ders kitabı bilgisi." },

{ kimlik:"m-015605","toprak":false,  t:"1856-02-18", b:"Islahat Fermanı'nın ilanı — Paris Kongresi'nin gölgesinde", tur:"reform", onem:3, dunya:3, kapsam:"dis", yer_id:"İstanbul",
  etiket:["reform","diplomasi","din","konu-diplomasi","konu-din","konu-islahat"],
  d:"Kırım Savaşı'nı bitiren Paris Kongresi öncesinde ilan edilen ferman, gayrimüslim Osmanlı tebaasına eşitlik güvencesi getirdi; Fransa, fermanın hazırlanmasında etkili büyük güçlerden biriydi. TDV maddesi bu tarihi Fransa-Osmanlı ilişkilerinin Tanzimat dönemindeki en somut sonucu olarak kaydeder.",
  kaynak:"TDV `fransa` maddesi (canlı) — \"18 Şubat 1856: Islahat Fermanı ilânı\"" },

{ kimlik:"m-015629", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Ministère de la Justice (justice.gouv.fr), «Les Fleurs du mal ou l'outrage à la morale publique» https://www.justice.gouv.fr/actualites/actualite/fleurs-du-mal-ou-loutrage-morale-publique — «Le 20 août 1857 s'ouvre devant la sixième chambre correctionnelle de la Seine le procès» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1857-08-20", b:"Baudelaire'in 'Kötülük Çiçekleri' davası", tur:"kultur", onem:3, dunya:1, kapsam:"ic", yer_id:"Paris",
  etiket:["kultur","kultur","kanun","konu-kultur","konu-hukuk"],
  d:"Charles Baudelaire'in şiir kitabı 'Les Fleurs du Mal' 'kamu ahlakına aykırılık' gerekçesiyle mahkemeye verildi ve altı şiiri yasaklandı. Dava, dönemin sanatsal özgürlük-sansür geriliminin ve modern şiirin doğuşunun simge olaylarından biridir.",
  kaynak:"Ministère de la Justice (justice.gouv.fr), «Les Fleurs du mal ou l'outrage à la morale publique» https://www.justice.gouv.fr/actualites/actualite/fleurs-du-mal-ou-loutrage-morale-publique — «Le 20 août 1857 s'ouvre devant la sixième chambre correctionnelle de la Seine le procès»; standart ders kitabı bilgisi." },

{ kimlik:"m-015672", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «bataille de Solferino» https://www.larousse.fr/encyclopedie/divers/bataille_de_Solferino/144737 — «bataille de Solferino (24 juin 1859)» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1859-06-24", b:"Solferino Savaşı — İtalyan birliği için Fransız desteği", tur:"savas", onem:3, dunya:3, kapsam:"dis", yer_id:"",
  etiket:["askeri","savas","konu-askeri"],
  d:"III. Napolyon, Piedmont-Sardunya'nın yanında Avusturya'ya karşı savaşarak İtalyan birliği sürecini destekledi; muharebenin dehşet verici yaralı sayısı, İsviçreli tanık Henry Dunant'ı Kızılhaç'ı kurmaya yöneltti. Zafer karşılığında Fransa, Savoie ve Nice'i topraklarına kattı.",
  kaynak:"Larousse, Encyclopédie, «bataille de Solferino» https://www.larousse.fr/encyclopedie/divers/bataille_de_Solferino/144737 — «bataille de Solferino (24 juin 1859)»; standart ders kitabı bilgisi.", yer_kon:[45.383,10.583] },


{ kimlik:"m-015784", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] EBSCO Research Starters, «Paris's Salon des Refusés Opens» https://www.ebsco.com/research-starters/history/pariss-salon-des-refuses-opens — «On May 15, 1863, two weeks after the official Salon opened its doors» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1863-05-15", b:"'Çayırda Öğle Yemeği' skandalı — Manet ve modern resmin doğuşu", tur:"kultur", onem:3, dunya:2, kapsam:"ic", yer_id:"Paris",
  etiket:["kultur","kultur","konu-kultur"],
  d:"Édouard Manet'nin 'Le Déjeuner sur l'herbe' tablosu resmi Salon'dan reddedilince, imparatorun izniyle açılan alternatif 'Reddedilenler Salonu'nda sergilendi ve büyük skandal yarattı. Olay, akademik resim geleneğine meydan okuyan modern sanatın sembolik başlangıç noktalarından biri sayılır.",
  kaynak:"EBSCO Research Starters, «Paris's Salon des Refusés Opens» https://www.ebsco.com/research-starters/history/pariss-salon-des-refuses-opens — «On May 15, 1863, two weeks after the official Salon opened its doors»; standart ders kitabı bilgisi." },

{ kimlik:"m-015938", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] dunya:5, küresel ticaret yollarını kalıcı biçimde değiştirmesi nedeniyle","toprak":false,  t:"1869-11-17", b:"Süveyş Kanalı'nın açılışı", tur:"ekonomi", onem:4, dunya:5, kapsam:"dis", yer_id:"",
  etiket:["ekonomi","toprak-kazanc","ekonomi","imar","islahat","konu-askeri","konu-ekonomi","konu-imar","konu-islahat","konu-ulastirma"],
  d:"Fransız diplomat ve mühendis Ferdinand de Lesseps'in yönettiği proje, Akdeniz'i Kızıldeniz'e bağlayarak Avrupa-Asya deniz ticaretini kökten değiştirdi. TDV maddesi kanalı Fransa-Osmanlı ilişkilerinin Mısır'daki mali-siyasî boyutunun merkezine yerleştirir; kanal sonraki on yıllarda İngiliz-Fransız rekabetinin de odağı olacaktı.",
  kaynak:"standart ders kitabı bilgisi · Atlasın kendi kaydı; maddeye özel kaynak yazılmadı", yer_kon:[31.265,32.302] },

{ kimlik:"m-015954", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «guerre franco-allemande» https://www.larousse.fr/encyclopedie/divers/guerre_franco-allemande/120175 — «Guerre franco-allemande (19 juillet 1870-28 janvier 1871)» ; standart ders kitabı bilgisi — dunya:5, Avrupa güç dengesini kalıcı biçimde değiştiren sonuçları nedeniyle","toprak":false,  t:"1870-07-19", b:"Fransa-Prusya Savaşı'nın başlaması", tur:"savas", onem:4, dunya:5, kapsam:"dis", 
  etiket:["askeri","savas","konu-askeri"],
  d:"III. Napolyon, İspanya tahtı adaylığı krizini (Ems Telgrafı) bahane ederek Prusya'ya savaş ilan etti; Bismarck'ın kışkırttığı bu savaş, Fransa'nın hazırlıksızlığı yüzünden hızla felakete dönüşecekti. Savaş, hem III. İmparatorluğu hem de Avrupa'nın güç dengesini kökten değiştirecek sonuçlar doğurdu.",
  kaynak:"Larousse, Encyclopédie, «guerre franco-allemande» https://www.larousse.fr/encyclopedie/divers/guerre_franco-allemande/120175 — «Guerre franco-allemande (19 juillet 1870-28 janvier 1871)»; standart ders kitabı bilgisi.", yer_id:"Paris" },

{ kimlik:"m-015957", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «bataille de Sedan» https://www.larousse.fr/encyclopedie/divers/bataille_de_Sedan/143737 — «Le lendemain, 2 septembre, est signée au château de Bellevue la capitulation» ; standart ders kitabı bilgisi — dunya:5, II. İmparatorluk'un çöküşünü doğrudan tetikleyen yenilgi","toprak":false,  t:"1870-09-02", b:"Sedan Savaşı — III. Napolyon'un esir düşmesi", tur:"savas", onem:5, dunya:5, kapsam:"dis", yer_id:"",
  etiket:["askeri","savas","kayip","konu-askeri"],
  d:"Prusya kuvvetleri Fransız ordusunu Sedan'da kuşatıp bizzat İmparator III. Napolyon'u esir aldı; bozgun, iki asra yakın süredir Avrupa'nın en büyük askerî gücü sayılan Fransa'nın itibarını derinden sarstı. Esaret haberi Paris'e ulaşınca iki gün içinde İmparatorluk çökecekti.",
  kaynak:"Larousse, Encyclopédie, «bataille de Sedan» https://www.larousse.fr/encyclopedie/divers/bataille_de_Sedan/143737 — «Le lendemain, 2 septembre, est signée au château de Bellevue la capitulation»; standart ders kitabı bilgisi. İmparatorluk'un çöküşünü doğrudan tetikleyen yenilgi", yer_kon:[49.7,4.95] },

{ kimlik:"m-015959","toprak":true,  t:"1870-09-04", b:"III. Cumhuriyet'in ilanı", tur:"kurulus", onem:5, dunya:3, kapsam:"ic", yer_id:"Paris",
  etiket:["kurulus","anayasa","siyaset","konu-siyasi","konu-islahat","konu-hukuk"],
  d:"Sedan bozgunu haberi üzerine Paris'te toplanan kalabalık, Meclis binasını basıp Cumhuriyet'i ilan etti; savaş sürerken kurulan geçici hükümet, işgal ve kuşatma altında görev üstlendi.", ic_not_d:"`data/devletler.js`teki 1870-09-04 kaydı bu dosyada TDV ve akademik kaynakla doğrulanarak korundu.",
  kaynak:"TDV İslâm Ansiklopedisi, «fransa» (islamansiklopedisi.org.tr/fransa): Paris'te cumhuriyet yeniden ilân edildi (4 Eylül 1870)" },

{ kimlik:"m-015971", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «Otto, prince von Bismarck» https://www.larousse.fr/encyclopedie/personnage/Otto_prince_von_Bismarck/108960 — «L'acte de fondation de l'Empire est signé le 18 janvier 1871, à Versailles» ; standart ders kitabı bilgisi — dunya:5, Avrupa'nın yeni büyük gücünün doğuşu olması nedeniyle","toprak":true,  t:"1871-01-18", b:"Alman İmparatorluğu'nun Versay'da ilanı", tur:"kurulus", onem:4, dunya:5, kapsam:"dis", yer_id:"",
  etiket:["diplomasi","siyaset","hanedan","konu-siyasi","konu-diplomasi","konu-hanedan"],
  d:"Alman prensleri, hâlâ kuşatma altındaki Fransa'nın Versay Sarayı Aynalar Salonu'nda toplanıp Prusya Kralı I. Wilhelm'i Alman İmparatoru ilan etti; seçilen yer, Fransa'ya bilinçli bir aşağılama olarak okundu. Alman birliğinin bu şekilde ilanı, Avrupa güç dengesinde bir asrı aşkın sürecek yeni bir merkezin doğuşuydu.",
  kaynak:"Larousse, Encyclopédie, «Otto, prince von Bismarck» https://www.larousse.fr/encyclopedie/personnage/Otto_prince_von_Bismarck/108960 — «L'acte de fondation de l'Empire est signé le 18 janvier 1871, à Versailles»; standart ders kitabı bilgisi.", yer_kon:[48.805,2.12] },

{ kimlik:"m-015980", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «la Commune» https://www.larousse.fr/encyclopedie/divers/la_Commune/114248 — «la Commune (18 mars-27 mai 1871) ... après l'insurrection du 18 mars 1871» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1871-03-18", b:"Paris Komünü'nün ilanı", tur:"isyan", onem:4, dunya:3, kapsam:"ic", yer_id:"Paris",
  etiket:["isyan","kriz","sosyal","konu-siyasi","konu-isyan","konu-sosyal"],
  d:"Savaş sonrası hükümetin ordu birliklerini silahsızlandırma girişimine karşı ayaklanan Paris halkı, kendi devrimci belediye yönetimini ('Komün') ilan etti. İki ay sonra hükümet kuvvetlerince kanlı biçimde bastırılan Komün, sonraki bütün sosyalist hareketler için hem ilham hem uyarı örneği oldu.",
  kaynak:"Larousse, Encyclopédie, «la Commune» https://www.larousse.fr/encyclopedie/divers/la_Commune/114248 — «la Commune (18 mars-27 mai 1871) ... après l'insurrection du 18 mars 1871»; standart ders kitabı bilgisi." },

{ kimlik:"m-015987", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «la Commune» https://www.larousse.fr/encyclopedie/divers/la_Commune/114248 — «avant de pénétrer dans Paris par la porte de Saint-Cloud le 21 mai» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1871-05-21", b:"'Kanlı Hafta' — Paris Komünü'nün bastırılması", tur:"isyan", onem:4, dunya:3, kapsam:"ic", yer_id:"Paris",
  etiket:["isyan","kriz","askeri","konu-askeri","konu-siyasi","konu-isyan"],
  d:"Versay hükümetinin kuvvetleri, sokak sokak çarpışarak Komün'ü bir haftada bastırdı; binlerce Komünar yargısız infaz edildi. Bastırma, III. Cumhuriyet'in ilk yıllarını derin bir sınıfsal travma ve güvensizlikle damgaladı.",
  kaynak:"Larousse, Encyclopédie, «la Commune» https://www.larousse.fr/encyclopedie/divers/la_Commune/114248 — «avant de pénétrer dans Paris par la porte de Saint-Cloud le 21 mai»; standart ders kitabı bilgisi." },



{ kimlik:"m-016070", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «IIIe République» https://www.larousse.fr/encyclopedie/divers/III_e_R%C3%A9publique/140713 — «les trois lois constitutionnelles des 24 et 25 février et 16 juillet 1875» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1875-02-25", b:"III. Cumhuriyet Anayasa Yasaları'nın kabulü", tur:"reform", onem:4, dunya:2, kapsam:"ic", yer_id:"Paris",
  etiket:["anayasa","reform","konu-islahat","konu-hukuk"],
  d:"Meclis, tek bir oy farkla, monarşi restorasyonu tartışmalarını fiilen kapatıp cumhuriyetçi bir anayasal çerçeveyi (iki meclisli parlamento, cumhurbaşkanlığı) kabul etti. Bu anayasa, sonraki altmış beş yıl boyunca Fransa'yı yöneterek Fransız tarihinin en uzun ömürlü anayasal düzenini kurdu.",
  kaynak:"Larousse, Encyclopédie, «IIIe République» https://www.larousse.fr/encyclopedie/divers/III_e_R%C3%A9publique/140713 — «les trois lois constitutionnelles des 24 et 25 février et 16 juillet 1875»; standart ders kitabı bilgisi." },

{ kimlik:"m-016247","toprak":false,  t:"1882-03-28", gun:"28 Mart 1882 (parasızlık yasası ayrı: 16 Haziran 1881)", b:"Jules Ferry Yasası — ilköğretim zorunlu ve laik oldu", tur:"reform", onem:4, dunya:3, kapsam:"ic", 
  etiket:["reform","kanun","din","konu-din","konu-islahat","konu-hukuk"],
  d:"Eğitim Bakanı Jules Ferry'nin öncülüğündeki yasalar, ilköğretimi devlet tekeline alıp dinî öğretimden ayırarak parasız ve zorunlu hâle getirdi. Reform, III. Cumhuriyet'in cumhuriyetçi-laik kimliğini kuran en kalıcı toplumsal mühendislik girişimidir.",
  kaynak:"Sénat, 'Les lois scolaires de Jules Ferry': Loi du 28 mars 1882 sur l'enseignement primaire obligatoire; parasızlık Loi du 16 juin 1881", yer_id:"Paris" },

{ kimlik:"m-016222","toprak":true,  t:"1881-05-12", b:"Bardo Antlaşması — Tunus'un Fransız himayesine girmesi", tur:"toprak-kazanc", onem:4, dunya:3, kapsam:"dis", yer_id:"Tunus",
  etiket:["antlasma","toprak-kazanc","isgal","konu-askeri","konu-diplomasi"],
  d:"Fransa, sınır çatışmasını bahane ederek Tunus'u işgal edip Bey'i bir himaye antlaşması imzalamaya zorladı. Tunus'un fiilî Osmanlı-tâbi statüsünün sona ermesi, Kuzey Afrika'da Osmanlı nüfuzunun geri çekilişinin bir başka halkasıydı.", ic_not_d:"`data/devletler.js`teki fransa-cumhuriyet kaydı bu olayı zaten işliyordu.",
  kaynak:"TDV İslâm Ansiklopedisi, «tunus» (islamansiklopedisi.org.tr/tunus): 12 Mayıs 1881'de Tunus beyi ile Bardo Antlaşması imzalandı" },

{ kimlik:"m-016331", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «Louis Pasteur» https://www.larousse.fr/encyclopedie/personnage/Louis_Pasteur/137210 — «Le 6 juillet 1885, Joseph Meister, un enfant de neuf ans mordu» ; standart ders kitabı bilgisi — dunya:4, modern tıbba küresel katkısı nedeniyle","toprak":false,  t:"1885-07-06", b:"Pasteur'ün ilk kuduz aşısı uygulaması", tur:"bilim", onem:4, dunya:4, kapsam:"ic", yer_id:"Paris",
  etiket:["bilim","konu-bilim"],
  d:"Louis Pasteur, kuduz köpek tarafından ısırılan dokuz yaşındaki Joseph Meister'e deneysel aşısını uygulayarak çocuğun hastalığa yakalanmasını önledi. Başarı, mikrop teorisinin ve aşı biliminin dünya çapında kabulünü kesinleştiren dönüm noktalarından biri oldu.",
  kaynak:"Larousse, Encyclopédie, «Louis Pasteur» https://www.larousse.fr/encyclopedie/personnage/Louis_Pasteur/137210 — «Le 6 juillet 1885, Joseph Meister, un enfant de neuf ans mordu»; standart ders kitabı bilgisi." },

{ kimlik:"m-016398", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1889-05-06", b:"Eyfel Kulesi'nin açılışı", tur:"mimari", onem:4, dunya:3, kapsam:"ic", yer_id:"Paris",
  etiket:["mimari","kultur","bilim","imar","konu-bilim","konu-kultur","konu-imar"],
  d:"İhtilâl'in yüzüncü yılı için düzenlenen Dünya Sergisi'nin giriş anıtı olarak inşa edilen kule, tamamlandığında dünyanın en yüksek yapısıydı ve mühendislik camiasında büyük tartışma yaratmıştı. Yıkılması planlanan yapı, radyo anteni işlevi kazanınca kalıcı hâle geldi ve zamanla Fransa'nın en tanınan simgesi oldu.",
  kaynak:"standart ders kitabı bilgisi." },

{ kimlik:"m-016391", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «Georges Boulanger» https://www.larousse.fr/encyclopedie/personnage/Georges_Boulanger/109702 — «il est élu à Paris par 245 000 suffrages (27 janvier 1889)» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1889-01-27", b:"Boulanger Krizi'nin doruğu", tur:"kriz", onem:3, dunya:2, kapsam:"ic", yer_id:"Paris",
  etiket:["siyaset","kriz","konu-siyasi"],
  d:"Popülist General Georges Boulanger, cumhurbaşkanlığı seçimini kazanabilecek bir halk desteğine ulaştı ama darbe fırsatını kullanmaktan kaçınarak hareketinin çökmesine yol açtı. Kriz, III. Cumhuriyet'in ilk büyük otoriter-popülist meydan okumasıydı ve rejimin kırılganlığını gözler önüne serdi.",
  kaynak:"Larousse, Encyclopédie, «Georges Boulanger» https://www.larousse.fr/encyclopedie/personnage/Georges_Boulanger/109702 — «il est élu à Paris par 245 000 suffrages (27 janvier 1889)»; standart ders kitabı bilgisi." },

{ kimlik:"m-016484", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «affaire Dreyfus» https://www.larousse.fr/encyclopedie/divers/affaire_Dreyfus/117099 — «Le 22 décembre, Alfred Dreyfus est reconnu coupable de haute trahison» ; standart ders kitabı bilgisi — dunya:4, Fransız toplumunu ve siyasetini on yılı aşkın süre bölmesi nedeniyle","toprak":false,  t:"1894-12-22", b:"Alfred Dreyfus'un vatana ihanetten mahkûm edilmesi", tur:"kriz", onem:5, dunya:4, kapsam:"ic", yer_id:"Paris",
  etiket:["kriz","siyaset","sosyal","konu-siyasi","konu-sosyal"],
  d:"Yahudi asıllı topçu subayı Alfred Dreyfus, sahte kanıtlarla Almanya'ya casusluk suçlamasıyla mahkûm edilip Şeytan Adası'na sürgün edildi. Dava, ordunun, kilisenin ve antisemitizmin cumhuriyetçi-laik kesimlerle karşı karşıya geldiği ve on yıl sürecek 'Dreyfus Olayı'nı başlattı.",
  kaynak:"Larousse, Encyclopédie, «affaire Dreyfus» https://www.larousse.fr/encyclopedie/divers/affaire_Dreyfus/117099 — «Le 22 décembre, Alfred Dreyfus est reconnu coupable de haute trahison»; standart ders kitabı bilgisi." },

{ kimlik:"m-016503", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «cinéma» https://www.larousse.fr/encyclopedie/divers/cin%C3%A9ma/33988 — «réalisent la première projection cinématographique publique le 28 décembre 1895» ; standart ders kitabı bilgisi — dunya:4, sinemanın küresel bir sanat/endüstri olarak doğuşu nedeniyle","toprak":false,  t:"1895-12-28", b:"Lumière Kardeşler'in ilk sinema gösterimi", tur:"bilim", onem:4, dunya:4, kapsam:"ic", yer_id:"Paris",
  etiket:["bilim","kultur","kultur","konu-bilim","konu-kultur"],
  d:"Auguste ve Louis Lumière, Paris'te Grand Café'de paralı bilet karşılığında hareketli görüntüleri halka ilk kez gösterdi; gösterim, sinemanın ticari bir sanat ve endüstri olarak doğuşunun kabul edilen başlangıç anıdır. İcat, yirminci yüzyılın en etkili kitle iletişim ve sanat formunu başlattı.",
  kaynak:"Larousse, Encyclopédie, «cinéma» https://www.larousse.fr/encyclopedie/divers/cin%C3%A9ma/33988 — «réalisent la première projection cinématographique publique le 28 décembre 1895»; standart ders kitabı bilgisi." },

{ kimlik:"m-016549", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «J'accuse… !» https://www.larousse.fr/encyclopedie/oeuvre/Jaccuse_/103400 — «Lettre ouverte d'Émile Zola (13 janvier 1898)» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1898-01-13", b:"Émile Zola'nın 'İtham Ediyorum' (J'accuse) mektubu", tur:"kultur", onem:5, dunya:3, kapsam:"ic", yer_id:"Paris",
  etiket:["kultur","siyaset","kanun","konu-siyasi","konu-kultur","konu-hukuk"],
  d:"Yazar Émile Zola, gazete manşetinde yayımladığı açık mektupla ordu komuta kademesini Dreyfus davasında kanıt uydurmakla ve adaleti çarpıtmakla suçladı. Mektup, aydınların siyasî bir davada kamuoyunu doğrudan seferber ettiği modern 'entelektüel angajman'ın kurucu örneği sayılır.",
  kaynak:"Larousse, Encyclopédie, «J'accuse… !» https://www.larousse.fr/encyclopedie/oeuvre/Jaccuse_/103400 — «Lettre ouverte d'Émile Zola (13 janvier 1898)»; standart ders kitabı bilgisi." },

{ kimlik:"m-016571", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «radium» https://www.larousse.fr/encyclopedie/divers/radium/85361 — «1898 Les Français Pierre et Marie Curie découvrent le polonium et le radium» [yalnız yıl teyitli; gün teyitsiz] ; standart ders kitabı bilgisi — dunya:5, modern fiziğin temel taşlarından biri olması nedeniyle","toprak":false,  t:"1898-12-26", b:"Curie çiftinin polonyum ve radyumu keşfi", tur:"bilim", onem:4, dunya:4, ic_not_dunya:"KRON-DUNYA-BOLGE-1109: 5→4 — bilimsel keşif — 4", kapsam:"ic", yer_id:"Paris",
  etiket:["bilim","konu-bilim","konu-kesif"],
  d:"Marie ve Pierre Curie, Paris'teki laboratuvarlarında tükenmiş uranyum cevherini işleyerek iki yeni radyoaktif elementi (polonyum ve radyum) tespit etti. Keşif, radyoaktivite biliminin ve modern nükleer fiziğin temellerinden birini kurdu; Marie Curie bu çalışmayla iki ayrı dalda Nobel Ödülü kazanan ilk kişi olacaktı (1903, 1911).",
  kaynak:"Larousse, Encyclopédie, «radium» https://www.larousse.fr/encyclopedie/divers/radium/85361 — «1898 Les Français Pierre et Marie Curie découvrent le polonium et le radium» [yalnız yıl teyitli; gün teyitsiz]; standart ders kitabı bilgisi." },

{ kimlik:"m-016663","toprak":true,  t:"1904-04-08", b:"İtilâf-ı Müselles'in temeli — İngiltere-Fransa Antant Cordiale'i", tur:"ittifak", onem:5, dunya:5, kapsam:"dis", yer_id:"Londra",
  etiket:["ittifak","diplomasi","konu-diplomasi"],
  d:"Yüzyıllardır süregelen sömürge rekabetini sona erdiren antlaşmayla Fransa ve İngiltere, Mısır ve Fas'taki karşılıklı çıkar alanlarını tanıyarak bir dostluk ilişkisi kurdu. Bu yakınlaşma, on yıl sonra I. Dünya Savaşı'nda iki ülkeyi aynı safta buluşturacak ittifak sisteminin temel taşlarından biri oldu.",
  kaynak:"TDV İslâm Ansiklopedisi, arama özeti (Fas bağlamı, islamansiklopedisi.org.tr/arama/?q=antant): 1904'te Fransa İngiltere ve İspanya ile anlaştı [yalnız yıl teyitli; gün 8 Nisan teyitsiz]" },

{ kimlik:"m-016696", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «loi de séparation des Églises et de l'État» https://www.larousse.fr/encyclopedie/divers/loi_de_s%C3%A9paration_des_%C3%89glises_et_de_l%C3%89tat/143934 — «Acte du 9 décembre 1905, dénonçant le concordat de 1801» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1905-12-09", b:"Kilise ve Devletin Ayrılması Yasası", tur:"din", onem:5, dunya:3, kapsam:"ic", yer_id:"Paris",
  etiket:["din","kanun","reform","konu-din","konu-islahat","konu-hukuk"],
  d:"Yasa, 1801 Konkordatosu'nu feshederek dini devlet finansmanından tamamen ayırdı ve 'laiklik' (laïcité) ilkesini Fransız Cumhuriyeti'nin kurucu değeri hâline getirdi. Düzenleme, kilise mülklerinin envanteri sırasında yerel çatışmalara yol açsa da bugün de Fransız devlet-din ilişkisinin hukukî çerçevesidir.",
  kaynak:"Larousse, Encyclopédie, «loi de séparation des Églises et de l'État» https://www.larousse.fr/encyclopedie/divers/loi_de_s%C3%A9paration_des_%C3%89glises_et_de_l%C3%89tat/143934 — «Acte du 9 décembre 1905, dénonçant le concordat de 1801»; standart ders kitabı bilgisi." },

{ kimlik:"m-016816", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «Agadir» https://www.larousse.fr/encyclopedie/ville/Agadir/104201 — «amena la signature de la convention franco-allemande du 4 novembre 1911» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1911-11-04", b:"İkinci Fas Krizi — Agadir Krizi'nin çözümü", tur:"diplomasi", onem:3, dunya:3, kapsam:"dis", 
  etiket:["diplomasi","kriz","toprak-kazanc","konu-askeri","konu-siyasi","konu-diplomasi"],
  d:"Almanya'nın bir savaş gemisini Agadir'e göndererek Fas'taki Fransız nüfuzuna meydan okuduğu kriz, Fransa'nın Kongo'dan toprak tavizi vermesiyle çözüldü ama Fas üzerindeki Fransız himayesini de kesinleştirdi. Kriz, Almanya'ya karşı İngiliz-Fransız dayanışmasını daha da pekiştiren gerginlik dizisinin son büyük halkasıydı.",
  kaynak:"Larousse, Encyclopédie, «Agadir» https://www.larousse.fr/encyclopedie/ville/Agadir/104201 — «amena la signature de la convention franco-allemande du 4 novembre 1911»; standart ders kitabı bilgisi.", yer_id:"Berlin" },

{ kimlik:"m-016829", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «Maroc : histoire» https://www.larousse.fr/encyclopedie/divers/Maroc_histoire/185554 — «un traité de protectorat (convention de Fès, 30 mars 1912)» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":true,  t:"1912-03-30", b:"Fas Antlaşması — Fransız himayesinin resmîleşmesi", tur:"toprak-kazanc", onem:3, dunya:2, kapsam:"dis", yer_id:"",
  etiket:["antlasma","toprak-kazanc","konu-askeri","konu-diplomasi"],
  d:"Fes Antlaşması, Fas Sultanlığı'nı resmen Fransız himayesi altına aldı; ülkenin iç idaresi Sultan'da kalsa da dış ilişkiler ve ordu Fransız Genel Vali'nin denetimine geçti. Himaye rejimi, 1956'daki bağımsızlığa kadar sürecekti.",
  kaynak:"Larousse, Encyclopédie, «Maroc : histoire» https://www.larousse.fr/encyclopedie/divers/Maroc_histoire/185554 — «un traité de protectorat (convention de Fès, 30 mars 1912)»; standart ders kitabı bilgisi.", yer_kon:[34.033,-5] },

{ kimlik:"m-016954", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «Jean Jaurès» https://www.larousse.fr/encyclopedie/personnage/Jean_Jaur%C3%A8s/125645 — «il est abattu d'un coup de revolver par Raoul Villain ... (31 juillet 1914)» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1914-07-31", b:"Jean Jaurès'in suikastı", tur:"olum", onem:4, dunya:2, kapsam:"ic", yer_id:"Paris",
  etiket:["siyaset","olum","suikast","konu-siyasi","konu-kisiler"],
  d:"Sosyalist lider ve savaş karşıtı Jean Jaurès, savaşı önlemeye çalıştığı son günlerinde milliyetçi bir fanatik tarafından bir kafede vurularak öldürüldü. Suikast, savaş öncesi son barış umudunun da söndüğü an olarak Fransız siyasî belleğinde derin iz bıraktı.",
  kaynak:"Larousse, Encyclopédie, «Jean Jaurès» https://www.larousse.fr/encyclopedie/personnage/Jean_Jaur%C3%A8s/125645 — «il est abattu d'un coup de revolver par Raoul Villain ... (31 juillet 1914)»; standart ders kitabı bilgisi." },

{ kimlik:"m-016961", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Deutschlandmuseum Berlin, «1914-08-03 Germany declares war on France» https://www.deutschlandmuseum.de/en/history/calendar/1914-08-03-germany-declares-war-on-france — «Germany declared war on France on 3 August 1914» ; standart ders kitabı bilgisi — dunya:5, dünya sistemini kalıcı biçimde değiştiren savaşın Batı Cephesi'ni açması nedeniyle","toprak":false,  t:"1914-08-03", b:"Almanya'nın Fransa'ya savaş ilanı", tur:"savas", onem:5, dunya:5, kapsam:"dis", yer_id:"Paris",
  etiket:["askeri","savas","konu-askeri"],
  d:"Almanya, Schlieffen Planı gereği Belçika üzerinden Fransa'yı hızla saf dışı bırakmayı hedefleyerek savaş ilan etti; Fransa dört yıl sürecek, kendi topraklarının önemli bir bölümünü cepheye çeviren I. Dünya Savaşı'na sürüklendi. Genel seferberlik, milyonlarca Fransız erkeğini cepheye çağıracaktı.",
  kaynak:"Deutschlandmuseum Berlin, «1914-08-03 Germany declares war on France» https://www.deutschlandmuseum.de/en/history/calendar/1914-08-03-germany-declares-war-on-france — «Germany declared war on France on 3 August 1914»; standart ders kitabı bilgisi." },

{ kimlik:"m-016989", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «Bataille de la Marne» https://www.larousse.fr/encyclopedie/divers/Bataille_de_la_Marne/131996 — «Le 5, l'armée de Maunoury ... attaque victorieusement le flanc de von Kluck» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1914-09-05", b:"Marne Savaşı — Paris'in kurtarılması", tur:"savas", onem:5, dunya:4, kapsam:"dis", yer_id:"Paris",
  etiket:["askeri","savas","konu-askeri"],
  d:"Fransız ve İngiliz kuvvetleri, Paris taksilerinin bile asker taşımaya seferber edildiği bir karşı taarruzla Alman ilerleyişini başkentin kapılarında durdurdu. Zafer, Almanya'nın hızlı zafer planını (Schlieffen Planı) çökertip savaşı dört yıl sürecek bir siper savaşına dönüştürdü.",
  kaynak:"Larousse, Encyclopédie, «Bataille de la Marne» https://www.larousse.fr/encyclopedie/divers/Bataille_de_la_Marne/131996 — «Le 5, l'armée de Maunoury ... attaque victorieusement le flanc de von Kluck»; standart ders kitabı bilgisi." },

{ kimlik:"m-017107", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «bataille de Verdun» https://www.larousse.fr/encyclopedie/divers/bataille_de_Verdun/148592 — «Chronologie 1916 Bataille de Verdun (21 février-1er août)» ; standart ders kitabı bilgisi — dunya:5, ölçek ve simgesel önemi nedeniyle","toprak":false,  t:"1916-02-21", b:"Verdun Savaşı'nın başlaması", tur:"savas", onem:5, dunya:5, kapsam:"dis", yer_id:"",
  etiket:["askeri","savas","kayip","konu-askeri"],
  d:"Alman ordusunun 'Fransa'yı kansızlıktan öldürmek' amacıyla başlattığı Verdun Savaşı, on ay süren ve iki taraftan yaklaşık 700 bin kayıpla sonuçlanan I. Dünya Savaşı'nın en kanlı muharebelerinden biri oldu. 'Onlar geçemeyecek' (Ils ne passeront pas) sözü, Fransız direnişinin simgesi hâline geldi.",
  kaynak:"Larousse, Encyclopédie, «bataille de Verdun» https://www.larousse.fr/encyclopedie/divers/bataille_de_Verdun/148592 — «Chronologie 1916 Bataille de Verdun (21 février-1er août)»; standart ders kitabı bilgisi.", yer_kon:[49.159,5.382] },

{ kimlik:"m-017127", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] dunya:5, Ortadoğu sınırlarının kalıcı belirleyicisi olması nedeniyle","toprak":true,  t:"1916-05-16", b:"Sykes-Picot Antlaşması'nın imzalanması", tur:"antlasma", onem:4, dunya:5, kapsam:"dis", 
  etiket:["antlasma","diplomasi","toprak-kazanc","konu-askeri","konu-diplomasi"],
  d:"Fransız diplomat François Georges-Picot ile İngiliz Mark Sykes arasında gizlice müzakere edilen antlaşma, Osmanlı'nın Arap topraklarını Fransız ve İngiliz nüfuz bölgelerine bölüştürdü. TDV maddesinde de kaydedilen bu gizli paylaşım, Ortadoğu'nun yüzyıl sonrasına kadar sürecek sınırlarının en tartışmalı temelini attı.",
  kaynak:"TDV `fransa` maddesi (canlı) — 16 Mayıs 1916: Sykes-Picot Antlaşması", yer_id:"Londra" },

{ kimlik:"m-017161", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Imperial War Museums (iwm.org.uk), «Voices of the First World War: Tanks on the Somme» https://www.iwm.org.uk/history/voices-of-the-first-world-war-tanks-on-the-somme — «Tanks were used for the first time on the Somme ... on 15 September 1916» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  t:"1916-09-15", b:"İlk tank saldırısı — Somme Muharebesi'nde", tur:"savas", onem:4, dunya:4, kapsam:"dis", yer_id:"",
  etiket:["askeri","bilim","konu-askeri","konu-bilim"],
  d:"Somme Muharebesi sırasında İngiliz kuvvetleri (Fransız cephesinin bir parçası olarak) ilk kez zırhlı tankları savaş alanına sürdü; yenilik siper savaşının çıkmazını kırmaya yönelik ilk ciddi teknolojik girişimdi. Muharebe, aynı zamanda savaşın en yüksek kayıp oranlı çarpışmalarından biriydi.",
  kaynak:"Imperial War Museums (iwm.org.uk), «Voices of the First World War: Tanks on the Somme» https://www.iwm.org.uk/history/voices-of-the-first-world-war-tanks-on-the-somme — «Tanks were used for the first time on the Somme ... on 15 September 1916»; standart ders kitabı bilgisi.", yer_kon:[50,2.65] },

{ kimlik:"m-017209", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «le Chemin des Dames» https://www.larousse.fr/encyclopedie/divers/le_Chemin_des_Dames/113196 — «réduisent les résultats de l'offensive du 16 avril» ; standart ders kitabı bilgisi — WebFetch ile doğrulanmadı","toprak":false,  odak_yer:["Reims","Soissons","Laon"], t:"1917-04-16", b:"Nivelle Taarruzu ve Fransız ordusu isyanları", tur:"isyan", onem:4, dunya:3, kapsam:"ic", yer_id:"",
  etiket:["isyan","askeri","kriz","konu-askeri","konu-siyasi","konu-isyan"],
  d:"General Nivelle'in kesin zafer vaat ettiği taarruz ağır kayıplarla başarısız olunca, tükenmiş Fransız birliklerinde geniş çaplı itaatsizlik dalgaları başladı; General Pétain, disiplini iyileştirme ve siper koşullarını düzeltme sözüyle isyanları büyük ölçüde şiddetsiz bastırdı. Kriz, Fransız ordusunun moral tükenişinin savaşın en kritik anlarından biri olduğunu gösterdi.",
  kaynak:"Larousse, Encyclopédie, «le Chemin des Dames» https://www.larousse.fr/encyclopedie/divers/le_Chemin_des_Dames/113196 — «réduisent les résultats de l'offensive du 16 avril»; standart ders kitabı bilgisi.", kapsam_genis:true },

{ kimlik:"m-017210","toprak":true,  t:"1917-04-17", b:"Saint-Jean-de-Maurienne Antlaşması", tur:"antlasma", onem:3, dunya:3, kapsam:"dis", yer_id:"",
  etiket:["antlasma","diplomasi","konu-diplomasi"],
  d:"Fransa, İngiltere ve İtalya arasında imzalanan gizli antlaşma, Sykes-Picot düzenlemesine İtalya'nın Anadolu'daki pay taleplerini de eklemeyi öngördü; TDV maddesi bunu doğrudan Osmanlı topraklarının paylaşım zincirinin bir halkası olarak kaydeder. Antlaşma, savaş sonrası İtalya'nın Anadolu'ya asker çıkarmasının (1919) hukukî dayanaklarından biriydi.",
  kaynak:"TDV `fransa` maddesi (canlı) — 17 Nisan 1917: Saint Jean de Maurienne Antlaşması", yer_kon:[45.276,6.349] },

{ kimlik:"m-017380","toprak":false,  t:"1918-11-11", b:"Compiègne Ateşkesi — I. Dünya Savaşı'nın Batı Cephesi'nde sona ermesi", tur:"antlasma", onem:5, dunya:5, kapsam:"dis", yer_id:"",
  etiket:["antlasma","askeri","diplomasi","konu-askeri","konu-diplomasi"],
  d:"Almanya, Compiègne ormanında bir tren vagonunda imzalanan ateşkesle silah bırakmayı kabul etti; dört yıllık, Fransız topraklarının büyük bölümünü harabeye çeviren savaş sona erdi. TDV maddesindeki 30 Ekim 1918 Mondros Mütarekesi ile aynı haftaya denk gelen bu tarih, Osmanlı ve Almanya cephelerinin aynı anda çöktüğü küresel dönüm noktasıdır.",
  kaynak:"standart ders kitabı bilgisi · Habsburg kronolojisiyle birebir aynı (Cihan Harbi'nin sonu)", yer_kon:[49.417,2.826], ic_not:"16.12 YENİ-DÜNYALAR DENETİMİ [teyit]: Okundu: 'The present armistice was signed on the 11th day of November, 1918, at 5 o'clock a.m. (French time)'; ateşkes 6 saat sonra (11:00) yürürlükte. Atlas günü (1918-11-11) ile uyumlu. Tek okunmuş kaynak; çift teyit yok. | [01.01.2027: kaynak alanından taşınan çalışma notu] dunya:5 — Habsburg kronolojisiyle birebir aynı (Cihan Harbi'nin sonu)" },

{ kimlik:"m-017469", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] Larousse, Encyclopédie, «traité de Versailles» https://www.larousse.fr/encyclopedie/divers/trait%C3%A9_de_Versailles/148669 — «traité de Versailles (28 juin 1919)» ; standart ders kitabı bilgisi — dunya:5, sonraki yirmi yılın dünya düzenini belirlemesi nedeniyle","toprak":true,  t:"1919-06-28", b:"Versay Antlaşması'nın imzalanması", tur:"antlasma", onem:5, dunya:5, kapsam:"dis", yer_id:"",
  etiket:["antlasma","diplomasi","toprak-kazanc","konu-askeri","konu-diplomasi"],
  d:"Fransa'nın öncülüğünde hazırlanan antlaşma, Almanya'yı ağır tazminata mahkûm edip Alsace-Lorraine'i Fransa'ya iade etti; imza töreni bilerek 1871'de Alman İmparatorluğu'nun ilan edildiği Aynalar Salonu'nda yapıldı — kırk sekiz yıllık aşağılanmanın simgesel rövanşıydı. Antlaşmanın ağırlığı, sonraki yirmi yıl içinde yeni bir dünya savaşının zeminini hazırlayacaktı.",
  kaynak:"Larousse, Encyclopédie, «traité de Versailles» https://www.larousse.fr/encyclopedie/divers/trait%C3%A9_de_Versailles/148669 — «traité de Versailles (28 juin 1919)»; standart ders kitabı bilgisi.", yer_kon:[48.805,2.12] },

{ kimlik:"m-017546", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] dunya:4, Ortadoğu manda düzenini kesinleştirmesi nedeniyle","toprak":true,  t:"1920-04-25", b:"San Remo Konferansı — manda paylaşımının kesinleşmesi", tur:"antlasma", onem:3, dunya:4, kapsam:"dis", yer_id:"",
  etiket:["antlasma","diplomasi","toprak-kazanc","konu-askeri","konu-diplomasi"],
  d:"Konferans, Sykes-Picot'nun öngördüğü paylaşımı Milletler Cemiyeti manda sistemi çerçevesinde resmîleştirdi: Suriye ve Lübnan Fransız, Filistin ve Irak İngiliz mandası oldu. TDV maddesi bu tarihi doğrudan kaydeder; karar, bugünkü Suriye-Lübnan sınırlarının uluslararası hukuktaki temelidir.",
  kaynak:"TDV `fransa` maddesi (canlı) — 25 Nisan 1920: San Remo Antlaşması", yer_kon:[43.817,7.776] },

{ "ic_not": "BORC-0101D: aynı gün aynı savaşı anlatan m-039215 bu maddeye birleştirildi (silinen başlık «Meysalun (Han Meyselûn): Fransızlar Suriyelileri yendi, Faysal dönemi sona erdi»; ikinci kaynağı TDV «Suriye»).", kimlik:"m-017572","toprak":true,  t:"1920-07-24", b:"Meysalun Savaşı — Fransa'nın Şam'ı işgali", tur:"isgal", onem:4, dunya:3, kapsam:"dis", yer_id:"", devlet:"fransa-cumhuriyet",
  etiket:["isgal","askeri","konu-askeri"],
  d:"Fransız kuvvetleri, Kral Faysal'ın kısa ömürlü Arap Krallığı'nın direnişini Beyrut-Şam arasında, Han Meyselûn'da kırıp Şam'a girdi; Suriye mandası böylece fiilen kuruldu. Zafer, San Remo kararlarının silah zoruyla hayata geçirilmesiydi ve Fransız-Arap ilişkilerinde uzun vadeli bir güvensizliğin başlangıcı oldu.",
  kaynak:"Elizabeth F. Thompson, How the West Stole Democracy from the Arabs, Atlantic Monthly Press, 2020 (LSE'deki giriş bölümü, PDF s. 2), https://researchonline.lse.ac.uk/id/eprint/124999/1/Thompson_a_democratic_constitution_for_christians_and_muslims_published.pdf — «On July 24, the invading French defeated the Syrian army at the battle of Maysalun.» · TDV İslâm Ansiklopedisi, «HÂŞİMÎLER (Hasan)» https://islamansiklopedisi.org.tr/hasimiler--hasan — «24 Temmuz’da cereyan eden Meyselûn Savaşı’nın ardından Fransızlar Şam’ı işgal edip» · TDV İslâm Ansiklopedisi, «Suriye» (Cengiz Tomar) — «Han Meyselûn'da Fransızlar'ın Suriyeliler'i ağır bir yenilgiye uğratması»", yer_kon:[33.53,36.06] },

{ kimlik:"m-017581","toprak":true,  t:"1920-08-10", b:"Sevr Antlaşması'nın imzalanması", tur:"antlasma", onem:4, dunya:4, kapsam:"dis", yer_id:"",
  etiket:["antlasma","diplomasi","toprak-kayip","konu-askeri","konu-diplomasi"],
  d:"Fransa'nın da imzacısı olduğu antlaşma, Osmanlı Devleti'ni parçalayıp Anadolu'nun büyük bölümünü yabancı nüfuz bölgelerine ayırdı; TDV maddesi bu tarihi doğrudan kaydeder. Antlaşma hiçbir zaman uygulanamadı — Millî Mücadele'nin zaferi onu üç yıl sonra Lozan'la geçersiz kılacaktı.",
  kaynak:"TDV `fransa` maddesi (canlı) — \"Mondros Mütarekesi (30 Ekim 1918) ve Sevr Antlaşması (10 Ağustos 1920) sadece önceki antlaşmaların Osmanlı Devleti’ne zorla kabul ettirilmesi anlamına geliyordu.\"", yer_kon:[48.824,2.214] },

{ kimlik:"m-017664","toprak":true,  t:"1921-10-20", b:"Ankara Antlaşması — Fransa'nın Anadolu'daki savaşı sona erdirmesi", tur:"antlasma", onem:4, dunya:3, kapsam:"dis", 
  etiket:["antlasma","diplomasi","toprak-kayip","konu-askeri","konu-diplomasi"],
  d:"Fransa, Kilikya'daki (Adana-Maraş-Antep) işgal kuvvetlerini geri çekmeyi ve Türkiye Büyük Millet Meclisi hükümetini fiilen tanımayı kabul ederek Millî Mücadele karşısındaki ilk büyük itilaf devleti geri adımını attı. TDV maddesi bu antlaşmayı Hatay'ın (İskenderun Sancağı) özel statüsünün de başlangıcı olarak kaydeder.",
  kaynak:"TDV `fransa` maddesi (canlı) — 20 Ekim 1921: Ankara Antlaşması (Hatay'ın özel statüsü)", yer_id:"Ankara" },

{ kimlik:"m-017743", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] dunya:5, iki taraflı bir barışın ötesinde yeni bir devletin uluslararası tanınmasını sağlaması nedeniyle","toprak":true,  t:"1923-07-24", b:"Lozan Antlaşması'nın imzalanması", tur:"antlasma", onem:4, dunya:5, kapsam:"dis", 
  etiket:["antlasma","diplomasi","konu-diplomasi"],
  ic_not_ham_d:"Fransa'nın da imzacısı olduğu Lozan, Sevr'i tamamen geçersiz kılıp Türkiye Cumhuriyeti'nin bağımsızlığını ve bugünkü sınırlarının büyük bölümünü uluslararası hukukta tescil etti. TDV maddesi kaydını burada kapatır; bu atlasın kapsamı da (1281-1923) bu antlaşmayla son buluyor.", d:"Fransa'nın da imzacısı olduğu Lozan, Sevr'i tamamen geçersiz kılıp Türkiye Cumhuriyeti'nin bağımsızlığını ve bugünkü sınırlarının büyük bölümünü uluslararası hukukta tescil etti. TDV maddesi anlatımını burada bitirir.",
  kaynak:"TDV `fransa` maddesi (canlı) — \"1923: Lozan Antlaşması\"", yer_id:"Lozan" },

];
