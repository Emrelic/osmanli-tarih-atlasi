// -*- coding: utf-8 -*-
// data/savaslar_roma_r2b.js — GEÇ ROMA VE BATI ROMA SAVAŞLARI (MS 284-476) — R2b (roma-R2b-1208, 8 Aralık 2026)
// Şema: data/savaslar.js SAVASLAR ile aynı alanlar {t, tur, ad, taraf_metin, lat, lon, taraf, galip?}
// + kaynak / ic_not (bu dosyada her kayıt kaynaklıdır). `sonuc:` (Osmanlı açısından zafer/yenilgi) YAZILMADI:
// Osmanlı ile ilgisiz çağ; galip yalnız `galip:` ile verilir (iç savaşta iki taraf aynı devlet id'si ise galip alanı yok).
// Bağ: data/kronoloji_sinir_antik_roma.js (KRONOLOJI_SINIR_ANTIK_ROMA) — 395 bölünme, 429/439 Vandal, 440 Sicilya,
// 476-09-04 Batı Roma sonu maddeleri bu savaşların sonuç ucudur; burada onlara madde eklenmedi, yalnız savaş kaydı.
// Gün kuralı: kaynakta gün okunan kayıt gün hassasiyetinde, yoksa YYYY-01-01 (yıl); ic_not'ta beyan edilir.
// Kaynak durumu (DÜRÜSTLÜK): bu turda TDV araması ve sayfa okuması YAPILMADI (araç yok); kaynaklar klasik/akademik
// eser + bölüm düzeyinde adlandırıldı (Ammianus, Zosimos, Jordanes, Lactantius, Prosper, Hydatius, Cambridge Ancient
// History XII-XIII). Cümle alıntısı yazılmadı; tam metin/sayfa teyidi YAPILMADI — "okunmadı" olarak sayılır.
// Tarihlendirme: MS 284-476 Jülyen; 1582 öncesi gün kaynaktaki gündür, çevrilmedi.
window.SAVASLAR_ROMA_R2B = [
{ t:"0285-01-01", tur:"meydan", ad:"Margus (Carinus - Diocletianus)", taraf_metin:"Diocletianus - Carinus", lat:44.70, lon:21.10, taraf:["roma-imp"],
  kaynak:"Aurelius Victor, Liber de Caesaribus 39 (Perseus/neşirler) · Cambridge Ancient History XII (2. bas., 2005), Diocletianus'un yükselişi bölümü — Carinus'un Moesia'da Margus yakınında Diocletianus'a yenildiği (285).",
  ic_not:"Yıl 285 (bahar-yaz); gün kaynakta okunmadı → YYYY-01-01. Konum Morava-Tuna ağzı çevresi (Margus), yaklaşık. Tam metin okunmadı." },
{ t:"0312-10-28", tur:"meydan", ad:"Milvius Köprüsü (Maxentius - I. Konstantin)", taraf_metin:"I. Konstantin - Maxentius", lat:41.9366, lon:12.4719, taraf:["roma-imp"], galip:"roma-imp",
  kaynak:"Lactantius, De mortibus persecutorum 44 · Zosimos, Historia Nova II.15-16 (Perseus/Loeb) · Panegyrici Latini XII(9) (Konstantin'in Roma'ya girişi 29 Ekim). Gün 28 Ekim 312 (Maxentius'un iktidar yıldönümü; Lactantius 44.4 gün anar).",
  ic_not:"İki taraf da roma-imp (iç savaş); galip Konstantin. Konum Tiber üzerinde Roma kuzeyi, köprü yaklaşık. Kaynak tam metni okunmadı; 28 Ekim yaygın kabul, bu turda ikinci bağımsız teyit alınmadı." },
{ t:"0316-10-08", tur:"meydan", ad:"Cibalae (I. Konstantin - Licinius)", taraf_metin:"I. Konstantin - Licinius", lat:45.29, lon:18.80, taraf:["roma-imp"],
  kaynak:"Anonymus Valesianus (Origo Constantini Imperatoris) 5.14-15 · Zosimos, Historia Nova II.18 — Konstantin'in Cibalae'de (Vinkovci) Licinius'u yenmesi, tarih 8 Ekim 316 (Consularia Constantinopolitana).",
  ic_not:"Gün kaynağa göre 8 Ekim 316; iki kaynak ailesi (Origo, Consularia) ama tam metin okunmadı → teyit sınırlı. İç savaş, galip alanı yok (iki taraf roma-imp). Konum Vinkovci, yaklaşık." },
{ t:"0324-07-03", tur:"meydan", ad:"Adrianopolis 324 (I. Konstantin - Licinius)", taraf_metin:"I. Konstantin - Licinius", lat:41.68, lon:26.55, taraf:["roma-imp"],
  kaynak:"Zosimos, Historia Nova II.22 · Anonymus Valesianus 5.16-17 (Origo Constantini) · Consularia Constantinopolitana (3 Temmuz 324).",
  ic_not:"Gün 3 Temmuz 324 (Consularia); tam metin okunmadı. 378 Adrianopolis'iyle karıştırılmasın (aşağıda). İç savaş." },
{ t:"0324-09-18", tur:"meydan", ad:"Chrysopolis (Üsküdar) (I. Konstantin - Licinius)", taraf_metin:"I. Konstantin - Licinius", lat:41.0255, lon:29.0150, taraf:["roma-imp"],
  kaynak:"Zosimos, Historia Nova II.26-28 · Consularia Constantinopolitana ve Chronicon Paschale (18 Eylül 324) · Eusebios, Vita Constantini II.16-18.",
  ic_not:"Gün 18 Eylül 324 (Consularia/Chronicon Paschale); Licinius'un yenilgisi Roma'nın tek imparatoru Konstantin'i getirir. Konum Üsküdar (Chrysopolis), Boğaz kıyısı. Tam metin okunmadı." },
{ t:"0351-09-28", tur:"meydan", ad:"Mursa (II. Constantius - Magnentius)", taraf_metin:"II. Constantius - Magnentius", lat:45.5600, lon:18.6800, taraf:["roma-imp"], galip:"roma-imp",
  kaynak:"Zosimos, Historia Nova II.45-50 · Zonaras XIII.8 · Consularia Constantinopolitana (28 Eylül 351) · Cambridge Ancient History XIII (1998), Constantius II bölümü.",
  ic_not:"Gün 28 Eylül 351; galip Constantius (bu kaydın iki tarafı da roma-imp). Konum Osijek (Mursa), yaklaşık. Tam metin okunmadı." },
{ t:"0357-01-01", tur:"meydan", ad:"Argentoratum (Strasbourg) (Iulianus - Alamanlar)", taraf_metin:"Caesar Iulianus - Alaman ittifakı (Chnodomarius)", lat:48.58, lon:7.75, taraf:["roma-imp","alamanlar"], galip:"roma-imp",
  kaynak:"Ammianus Marcellinus, Res Gestae XVI.12 (Perseus/Loeb) · Libanios, Orationes XVIII · Cambridge Ancient History XIII (1998).",
  ic_not:"Yıl 357 (yaz); Ammianus günü açıkça vermez, tarihçilerde Ağustos önerilir → gün UYDURULMADI, YYYY-01-01 (yıl). Konum Strasbourg çevresi yaklaşık. Tam metin okunmadı." },
{ t:"0363-06-26", tur:"meydan", ad:"Samarra (Iulianus'un Sâsânî seferi, Julian'ın ölümü)", taraf_metin:"Iulianus - Şapur II (Sâsânî)", lat:34.20, lon:43.87, taraf:["roma-imp","sasani"],
  kaynak:"Ammianus Marcellinus, Res Gestae XXV.3 (Perseus/Loeb) · Zosimos, Historia Nova III.28-29 · Cambridge Ancient History XIII (1998), Iulianus ve Pers seferi.",
  ic_not:"Gün 26 Haziran 363 (Iulianus bu çarpışmada yaralanıp o gece öldü; Ammianus 25.3). Muharebenin sonucu Roma için net zafer ya da yenilgi değil, Ammianus'ta 'belirsiz': galip yazılmadı. Konum Samarra çevresi, yaklaşık. Tam metin okunmadı." },
{ t:"0378-08-09", tur:"meydan", ad:"Adrianopolis (Valens - Gotlar)", taraf_metin:"Valens - Tervingi/Greuthungi Gotları (Fritigern)", lat:41.68, lon:26.55, taraf:["roma-imp","vizigot"], galip:"vizigot",
  kaynak:"Ammianus Marcellinus, Res Gestae XXXI.12-13 (Perseus/Loeb) · Zosimos, Historia Nova IV.23-24 · Cambridge Ancient History XIII (1998), Gotlar ve Valens bölümü.",
  ic_not:"Gün 9 Ağustos 378 (Ammianus 31.12'de Ağustos'un 9. günü; Consularia Constantinopolitana aynı). 'vizigot' künyesi yalnız Got tarafı için en yakın id'dir: 378'de Gotlar henüz Aquitania krallığı değildir (418); bu bir BEYANLI YAKLAŞIKLIK, Gotlar Tuna Gotları olarak okunmalı. Valens savaşta öldü; Doğu Roma ordusunun yenilgisi. Tam metin okunmadı." },
{ t:"0394-09-06", tur:"meydan", ad:"Frigidus (Theodosius - Eugenius / Arbogast)", taraf_metin:"I. Theodosius - Eugenius ve Arbogast", lat:45.85, lon:14.00, taraf:["roma-imp"], galip:"roma-imp",
  kaynak:"Rufinus, Historia Ecclesiastica XI.33 · Socrates Scholastikos, Historia Ecclesiastica V.25 · Claudianus, III. Honorius Konsüllüğü · Zosimos, Historia Nova IV.58 · Cambridge Ancient History XIII (1998).",
  ic_not:"Çarpışma iki gün sürdü (5-6 Eylül 394); atlasta ikinci/nihai gün 6 Eylül yazıldı, 5 Eylül kaynakta ilk gün olarak geçer: gün farkı beyanlı. Konum Vipava Vadisi (Frigidus nehri), yaklaşık. İç savaş, galip Theodosius (iki taraf roma-imp). Bölünmeyi (395-01-17) kronoloji maddesi m-001355 ayrı taşır. Tam metin okunmadı." },
{ t:"0402-04-06", tur:"meydan", ad:"Pollentia (Stilicho - Alarik)", taraf_metin:"Stilicho (Batı Roma) - Alarik'in Gotları", lat:44.5500, lon:7.9300, taraf:["bati-roma","vizigot"],
  kaynak:"Claudianus, De Bello Gothico (Perseus/Loeb) · Orosius, Historiae Adversus Paganos VII.37 (Pascha Pazarı) · Cambridge Ancient History XIII (1998), Stilicho ve Alarik.",
  ic_not:"6 Nisan 402, Orosius Paskalya Pazarı olarak verir (402 Paskalyası 6 Nisan); gün Orosius'a dayanır, ikinci bağımsız teyit okunmadı. Sonuç Cambridge AH'de 'Roma'nın taktik başarısı, Alarik çekilir': kesin galip yazılmadı. 'vizigot' = Alarik'in Gotları için yakın id; krallık henüz kurulmamıştı (418), beyanlı yaklaşıklık. Konum Pollenzo (Piemonte)." },
{ t:"0403-01-01", tur:"meydan", ad:"Verona (Stilicho - Alarik)", taraf_metin:"Stilicho (Batı Roma) - Alarik'in Gotları", lat:45.44, lon:10.99, taraf:["bati-roma","vizigot"],
  kaynak:"Claudianus, De Bello Gothico (Perseus/Loeb) · Orosius, Historiae VII.37 · Cambridge Ancient History XIII (1998).",
  ic_not:"Yıl 403 (yaz); gün kaynakta okunmadı → YYYY-01-01 (yıl); Pollentia'dan sonraki ikinci çarpışma. Alarik İtalya'dan çekildi; kesin galip yazılmadı. 'vizigot' beyanlı yaklaşıklık (Pollentia notu). Konum Verona." },
{ t:"0406-01-01", tur:"meydan", ad:"Faesulae (Radagaisus'un yenilgisi)", taraf_metin:"Stilicho (Batı Roma) - Radagaisus (Got/Vandal-Alan topluluğu)", lat:43.81, lon:11.30, taraf:["bati-roma"], galip:"bati-roma",
  kaynak:"Orosius, Historiae Adversus Paganos VII.37 · Zosimos, Historia Nova V.26 · Olympiodoros, fr. 9 (Blockley) · Cambridge Ancient History XIII (1998).",
  ic_not:"Yıl 406 (Ağustos civarı, gün kaynakta okunmadı) → YYYY-01-01. Radagaisus'un halkı için devletler.js'te id yok; yalnız bati-roma taraf. Konum Fiesole (Faesulae), yaklaşık." },
{ t:"0410-08-24", tur:"kusatma", ad:"Roma'nın Alarik tarafından alınışı (410)", taraf_metin:"Alarik'in Gotları - Roma şehri (Honorius)", lat:41.9028, lon:12.4964, taraf:["bati-roma","vizigot"], galip:"vizigot",
  kaynak:"Prokopios, Savaşlar III.2 (Vandal Savaşı) ve Hieronymus, Epistulae CXXVII ve CXXX (410) · Zosimos, Historia Nova V.38-41, VI.7 · Orosius, Historiae VII.39 · Cambridge Ancient History XIII (1998).",
  ic_not:"Giriş günü 24 Ağustos 410 (Salaria Kapısı) — yaygın kabul; gün ikinci bağımsız kaynakta teyit edilmedi, tam metin okunmadı. Prokopios bölüm numarası doğrulanmadı. 3 gün süren yağma. 'vizigot' = Alarik'in Gotları için yakın id; krallık 418'de kurulur: beyanlı yaklaşıklık." },
{ t:"0439-10-19", tur:"kusatma", ad:"Kartaca'nın Vandallar'ca alınışı (439)", taraf_metin:"Geiserik'in Vandalları - Batı Roma Afrika'sı", lat:36.8528, lon:10.3233, taraf:["bati-roma","vandal"], galip:"vandal",
  kaynak:"Prosper Tiro, Epitoma Chronicon (439: 19 Ekim) · Hydatius, Chronicon (439) · Prokopios, Savaşlar III.5 · Cambridge Ancient History XIV (2000), Vandal Afrika'sı.",
  ic_not:"Gün 19 Ekim 439 Prosper'in kaydı; ikinci kaynak yıl düzeyinde (Hydatius). Kronoloji tarafı: m-001477 (440 yıl, Tunus Vandal Krallığı) ve künye vandal f'si 429/435/439 çelişkisi — o dosyalara dokunulmadı; çelişki beyanlı. Tam metin okunmadı." },
{ t:"0451-01-01", tur:"meydan", ad:"Katalaunum Ovaları (Aetius - Attila)", taraf_metin:"Aetius, Theodoric I (Vizigot) ve Romalılar - Attila'nın Hunları", lat:48.90, lon:4.35, taraf:["bati-roma","vizigot","hun-avrupa"],
  kaynak:"Jordanes, Getica 36.191-41.217 (Mommsen neşri) · Hydatius, Chronicon 150-151 (451) · Prosper Tiro, Chronicon (451) · Cambridge Ancient History XIV (2000), Hunlar ve Aetius.",
  ic_not:"Yıl 451 (Haziran/Eylül tartışmalı — modern literatürde 20 Haziran önerilir; kaynakta gün okunmadı) → YYYY-01-01. Sonuç: taktik sonuçsuz, Attila Galya'dan çekildi; kesin galip yazılmadı. Vizigot Kralı Theodoric I'in ölümü savaşta (451). Konum Châlons-en-Champagne çevresi, kesin yer tartışmalı (Jordanes 'Mauriacus/Catalaunum'). Tam metin okunmadı." },
{ t:"0452-01-01", tur:"kusatma", ad:"Aquileia kuşatması (Attila)", taraf_metin:"Attila'nın Hunları - Aquileia", lat:45.77, lon:13.37, taraf:["bati-roma","hun-avrupa"], galip:"hun-avrupa",
  kaynak:"Jordanes, Getica 42.219-222 (Mommsen neşri) · Prosper Tiro, Chronicon (452) · Hydatius, Chronicon (452).",
  ic_not:"Yıl 452 (yaz); gün kaynakta okunmadı → YYYY-01-01. Hun orduları Aquileia'yı yıktı, İtalya'ya girdi; Roma'nın önünde Papa I. Leo heyeti ile çekilme yıl 452 (kaynak aynı). Konum Aquileia. Tam metin okunmadı." },
{ t:"0455-06-02", tur:"kusatma", ad:"Vandalların Roma'yı yağması (455)", taraf_metin:"Geiserik'in Vandalları - Roma şehri (Petronius Maximus sonrası)", lat:41.9028, lon:12.4964, taraf:["bati-roma","vandal"], galip:"vandal",
  kaynak:"Prosper Tiro, Epitoma Chronicon (455) · Prokopios, Savaşlar III.5.1-4 · Hydatius, Chronicon (455) · Cambridge Ancient History XIV (2000).",
  ic_not:"Gün 2 Haziran 455 Prosper'e dayanır (gün tam metinden okunmadı, yaygın aktarım) (Vandalların girişi); yağma 14 gün sürdü (2-16 Haziran, Prosper). Petronius Maximus 31 Mayıs'ta (kaçarken) öldürüldü. Tam metin okunmadı; bölüm numaraları bu turda doğrulanmadı." },
{ t:"0468-01-01", tur:"deniz", ad:"Cap Bon (Vandal-Doğu Roma donanma harekâtı)", taraf_metin:"Doğu ve Batı Roma ortak donanması (Basiliskos) - Vandallar", lat:37.08, lon:11.00, taraf:["bizans","bati-roma","vandal"], galip:"vandal",
  kaynak:"Prokopios, Savaşlar III.6 (Vandal Savaşı) · Priskos, fr. 53 (Blockley) · Cambridge Ancient History XIV (2000), Vandal Afrika'sı.",
  ic_not:"Yıl 468; gün kaynakta okunmadı → YYYY-01-01. Doğu Roma (Leon I) ile Batı Roma'nın ortak donanması Geiserik'in yangın gemileriyle bozuldu. Konum Cap Bon çevresi, yaklaşık (Prokopios 'Merkurion' burnu). Tam metin okunmadı." },
{ t:"0476-08-28", tur:"meydan", ad:"Piacenza (Orestes'in yenilgisi ve ölümü, Odoakar)", taraf_metin:"Odoakar'ın askerleri - Orestes (Batı Roma)", lat:45.05, lon:9.69, taraf:["bati-roma","odoakar"], galip:"odoakar",
  kaynak:"Enciclopedia Italiana (Treccani), 'Odoacre' md. — «Oreste fu ucciso a Piacenza (28 agosto)» (atlas künyesi bati-roma ic_not'unda aynı kaynak) · Anonymus Valesianus (Excerpta) 8.37 · Jordanes, Romana 344-345.",
  ic_not:"Gün 28 Ağustos 476 Treccani'de Orestes'in öldürüldüğü gündür; 476'daki üç ayrı olay (23 Ağustos kral ilanı, 28 Ağustos Piacenza, 4 Eylül Ravenna'da Romulus'un indirilişi) ayrı tutulur. Bu kayıt YALNIZ 28 Ağustos'tur; 4 Eylül kronolojide m-001536/m-001549 ile taşınır, savaş değil. Treccani sayfa açılışı bu turda yapılmadı, alıntı atlas künyesindeki beyana dayanır (okunmadı sayılır). Konum Piacenza, yaklaşık." }
];
