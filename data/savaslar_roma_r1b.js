// data/savaslar_roma_r1b.js — R1b · Roma Cumhuriyeti ve Principatus (MÖ 509 – MS 284) savaş kayıtları
// window.SAVASLAR_ROMA_R1B  (ad alanı dosya adından türetildi; savaslar.js'e ve index.html'e dokunulmadı)
//
// ŞEMA: data/savaslar.js ile aynı — {t, tur, ad, taraf_metin, sonuc, seri?, lat, lon, taraf, galip?, bitis?, kaynak}
//   sonuc: Roma açısından (zafer | yenilgi | belirsiz). galip: devlet id (yalnız açık galibi olan meydan/deniz).
//   taraf: devletler.js id'leri (hepsi sınandı). Germen/Cherusk/Keltiber/Iceni gibi devlet kaydı olmayan
//   taraflar taraf_metin'de kalır, taraf dizisine yazılmadı.
//   t: MÖ yıllar ASTRONOMİKtir (MÖ 216 = -0215). Gün yalnız kaynakta tarihli ise yazıldı, yoksa YYYY-01-01 (yalnız yıl).
//   lat/lon: muharebe yeri; saha tartışmalıysa kaydın yanında "yaklaşık" yazılı.
//
// KAYNAK DÜRÜSTLÜĞÜ: TDV İslâm Ansiklopedisi Roma/Pön muharebelerini madde olarak kapsamaz (yer-kişi
// ansiklopedisidir); bu oturumda çevrim içi sayfalar ÇEKİLMEDİ. Kayıtlardaki dayanaklar klasik birincil
// metinler (Polybios, Livius, Appianos, Plutarkhos, Cassius Dio, Josephus, Tacitus) ve Cambridge Ancient
// History ciltleridir; "okunmadı" denmeyen her atıf metnin bölüm numarasına dayanır ama bu oturumda ikinci
// bir bağımsız kaynakla ÇİFT TEYİT yapılmadı. Vikipedi dayanak alınmadı. Gün belirsiz her kayıt yalnız yıldır.
// Kronoloji bağı: kronoloji_sinir_antik_roma.js bu savaşların hiçbirini madde olarak taşımıyor (yalnız eyalet
// katılımları: Mısır MÖ 30, Moesia MÖ 29, Pontus Polemoniacus MS 63); Actium bunlara komşudur (Mısır).
window.SAVASLAR_ROMA_R1B = [

{ t:"-0279-01-01", tur:"meydan", ad:"Herakleia muharebesi (Pyrrhos)", taraf_metin:"Epir (Pyrrhos)", sonuc:"yenilgi", seri:"roma", lat:40.2, lon:16.7, taraf:["roma-cumhuriyeti","epir"], galip:"epir",
  kaynak:"Plutarkhos, Pyrrhos 16-17 (Perseus); Cambridge Ancient History VII.2 (2. bs., 1989), Pyrrhos-Roma bölümü. Yalnız yıl (MÖ 280); saha Siris/Herakleia çevresi, koordinat yaklaşık." },
{ t:"-0278-01-01", tur:"meydan", ad:"Asculum muharebesi (Pyrrhos)", taraf_metin:"Epir (Pyrrhos)", sonuc:"yenilgi", seri:"roma", lat:41.21, lon:15.55, taraf:["roma-cumhuriyeti","epir"], galip:"epir",
  kaynak:"Plutarkhos, Pyrrhos 21 (Perseus); Cambridge Ancient History VII.2. Yalnız yıl (MÖ 279); Ascoli Satriano (Apulia), koordinat yaklaşık." },
{ t:"-0274-01-01", tur:"meydan", ad:"Beneventum muharebesi (Pyrrhos'un İtalya'dan ayrılışı)", taraf_metin:"Epir (Pyrrhos)", sonuc:"zafer", seri:"roma", lat:41.13, lon:14.78, taraf:["roma-cumhuriyeti","epir"], galip:"roma-cumhuriyeti",
  kaynak:"Plutarkhos, Pyrrhos 25 (Perseus); Cambridge Ancient History VII.2. Yalnız yıl (MÖ 275)." },
{ t:"-0259-01-01", tur:"deniz", ad:"Mylae deniz savaşı (Duilius, Birinci Pön Savaşı)", taraf_metin:"Kartaca", sonuc:"zafer", seri:"pon", lat:38.25, lon:15.25, taraf:["roma-cumhuriyeti","kartaca"], galip:"roma-cumhuriyeti",
  kaynak:"Polybios, Historiai I.22-23; Cambridge Ancient History VII.2 (Birinci Pön Savaşı). Yalnız yıl (MÖ 260); Milazzo açıkları." },
{ t:"-0240-03-10", tur:"deniz", ad:"Aegates (Egadi) Adaları deniz savaşı", taraf_metin:"Kartaca", sonuc:"zafer", seri:"pon", lat:37.95, lon:12.25, taraf:["roma-cumhuriyeti","kartaca"], galip:"roma-cumhuriyeti",
  kaynak:"Polybios, Historiai I.59-61; Cambridge Ancient History VII.2. Gün (10 Mart MÖ 241) geleneksel, Roma takvimiyle; çift teyit yapılmadı. Birinci Pön Savaşı'nı bitirdi; Lutatius Antlaşması'na götürdü." },
{ t:"-0217-01-01", tur:"meydan", ad:"Trebia muharebesi (Hannibal)", taraf_metin:"Kartaca (Hannibal)", sonuc:"yenilgi", seri:"pon", lat:45.0, lon:9.6, taraf:["roma-cumhuriyeti","kartaca"], galip:"kartaca",
  kaynak:"Polybios, Historiai III.70-74; Livius, Ab urbe condita XXI.52-56. Yalnız yıl (MÖ 218, Aralık); Piacenza yakını, koordinat yaklaşık." },
{ t:"-0216-01-01", tur:"meydan", ad:"Trasimenus Gölü muharebesi (Hannibal)", taraf_metin:"Kartaca (Hannibal)", sonuc:"yenilgi", seri:"pon", lat:43.2, lon:12.1, taraf:["roma-cumhuriyeti","kartaca"], galip:"kartaca",
  kaynak:"Polybios, Historiai III.82-84; Livius XXII.4-7. Yalnız yıl (MÖ 217); gün kaynaklarda tartışmalı olduğundan yazılmadı. Trasimeno Gölü kuzey kıyısı." },
{ t:"-0215-08-02", tur:"meydan", ad:"Cannae muharebesi (Hannibal)", taraf_metin:"Kartaca (Hannibal)", sonuc:"yenilgi", seri:"pon", lat:41.304, lon:16.131, taraf:["roma-cumhuriyeti","kartaca"], galip:"kartaca",
  kaynak:"Polybios, Historiai III.107-117; Livius XXII.44-50. Gün (2 Ağustos MÖ 216) Livius/Macrobius geleneği; Roma takvimi proleptik Gregoryenle ayrışık, çevrilmedi. Apulia, Aufidus (Ofanto) kıyısı." },
{ t:"-0201-01-01", tur:"meydan", ad:"Zama muharebesi (Scipio-Hannibal)", taraf_metin:"Kartaca", sonuc:"zafer", seri:"pon", lat:36.0, lon:9.4, taraf:["roma-cumhuriyeti","kartaca","numidia"], galip:"roma-cumhuriyeti",
  kaynak:"Polybios, Historiai XV.5-16; Livius XXX.29-35. Yalnız yıl (MÖ 202); saha (Zama Regia/Naraggara) tartışmalı, koordinat yaklaşık. Numidya (Masinissa) Roma safında." },
{ t:"-0196-01-01", tur:"meydan", ad:"Kynoskephalai muharebesi (İkinci Makedonya Savaşı)", taraf_metin:"Makedonya (V. Philippos)", sonuc:"zafer", seri:"roma", lat:39.4, lon:22.7, taraf:["roma-cumhuriyeti","antigonid-makedonya"], galip:"roma-cumhuriyeti",
  kaynak:"Polybios, Historiai XVIII.18-27; Livius XXXIII.7-10. Yalnız yıl (MÖ 197); Thessalia, koordinat yaklaşık." },
{ t:"-0189-01-01", tur:"meydan", ad:"Magnesia muharebesi (III. Antiokhos)", taraf_metin:"Selevkos (III. Antiokhos)", sonuc:"zafer", seri:"roma", lat:38.62, lon:27.43, taraf:["roma-cumhuriyeti","selevkos"], galip:"roma-cumhuriyeti",
  kaynak:"Livius XXXVII.37-44; Appianos, Syriake 30-36 (Perseus); Cambridge Ancient History VIII. Yalnız yıl (MÖ 190); Manisa (Magnesia ad Sipylum) yakını. Anadolu'da Roma'nın ilk büyük zaferi; Apameia Antlaşması'na götürdü." },
{ t:"-0167-06-22", tur:"meydan", ad:"Pydna muharebesi (Üçüncü Makedonya Savaşı)", taraf_metin:"Makedonya (Perseus)", sonuc:"zafer", seri:"roma", lat:40.4, lon:22.55, taraf:["roma-cumhuriyeti","antigonid-makedonya"], galip:"roma-cumhuriyeti",
  kaynak:"Livius XLIV.37-42; Plutarkhos, Aemilius Paulus 17. Gün (22 Haziran MÖ 168): kaynaklar ay tutulmasının gecesini (21/22 Haziran) anar; Roma takvimi ayrışık olduğundan beyan edildi. Antigonid Makedonya'nın sonu." },
{ t:"-0145-01-01", tur:"kusatma", ad:"Kartaca'nın yıkılışı (Üçüncü Pön Savaşı)", taraf_metin:"Kartaca", sonuc:"zafer", seri:"pon", lat:36.853, lon:10.323, taraf:["roma-cumhuriyeti","kartaca"], galip:"roma-cumhuriyeti",
  kaynak:"Appianos, Libyke 117-135 (Perseus); Cambridge Ancient History VIII. Yalnız yıl (MÖ 146, ilkbahar); kuşatma MÖ 149'dan beri sürmüştü, kesin başlangıç günü yazılmadı." },
{ t:"-0132-01-01", tur:"kusatma", ad:"Numantia kuşatması ve düşüşü", taraf_metin:"Keltiberler (Numantia)", sonuc:"zafer", seri:"roma", lat:41.8, lon:-2.44, taraf:["roma-cumhuriyeti"],
  kaynak:"Appianos, Iberike 90-98 (Perseus); Cambridge Ancient History VIII. Yalnız yıl (MÖ 133, Scipio Aemilianus); Garray (Soria). Keltiber taraf için devletler.js kaydı yok." },
{ t:"-0101-01-01", tur:"meydan", ad:"Aquae Sextiae muharebesi (Marius - Teutonlar)", taraf_metin:"Teutonlar ve Ambronlar", sonuc:"zafer", seri:"roma", lat:43.53, lon:5.45, taraf:["roma-cumhuriyeti"], galip:"roma-cumhuriyeti",
  kaynak:"Plutarkhos, Marius 18-21; Cambridge Ancient History IX. Yalnız yıl (MÖ 102); Aix-en-Provence, koordinat yaklaşık. devletler.js'teki 'teuton-devleti' Almanya Haçlı devletidir, burada kullanılmadı." },
{ t:"-0100-01-01", tur:"meydan", ad:"Vercellae muharebesi (Marius - Kimbrler)", taraf_metin:"Kimbrler", sonuc:"zafer", seri:"roma", lat:45.32, lon:8.42, taraf:["roma-cumhuriyeti"], galip:"roma-cumhuriyeti",
  kaynak:"Plutarkhos, Marius 25-27; Cambridge Ancient History IX. Yalnız yıl (MÖ 101); saha Raudine Ovası, koordinat yaklaşık." },
{ t:"-0085-01-01", tur:"meydan", ad:"Khaironeia muharebesi (Sulla - Mithridates VI)", taraf_metin:"Pontus (Mithridates VI)", sonuc:"zafer", seri:"mithridates", lat:38.49, lon:22.84, taraf:["roma-cumhuriyeti","pontus"], galip:"roma-cumhuriyeti",
  kaynak:"Plutarkhos, Sulla 16-19; Appianos, Mithridateios 41-45 (Perseus); Cambridge Ancient History IX. Yalnız yıl (MÖ 86)." },
{ t:"-0052-01-01", tur:"meydan", ad:"Carrhae (Harran) muharebesi - Crassus", taraf_metin:"Part (Surena)", sonuc:"yenilgi", seri:"part", lat:36.865, lon:39.03, taraf:["roma-cumhuriyeti","part"], galip:"part",
  kaynak:"Plutarkhos, Crassus 20-31; Cassius Dio XL.21-27; Cambridge Ancient History IX. Yalnız yıl (MÖ 53); gün kaynaklarda net değil, yazılmadı. Harran (Şanlıurfa) yakını; TDV 'Harran' yer maddesi kronolojik savaşı anmaz." },
{ t:"-0051-01-01", tur:"kusatma", ad:"Alesia kuşatması (Caesar - Vercingetorix)", taraf_metin:"Galya kabileleri (Vercingetorix)", sonuc:"zafer", seri:"roma", lat:47.537, lon:4.5, taraf:["roma-cumhuriyeti"], galip:"roma-cumhuriyeti",
  kaynak:"Caesar, De bello Gallico VII.68-89; Cambridge Ancient History IX. Yalnız yıl (MÖ 52, Eylül); gün yazılmadı. Alise-Sainte-Reine (Côte-d'Or) konumu sonraki kazılarla saptanmıştır, koordinat yaklaşık." },
{ t:"-0047-01-01", tur:"meydan", ad:"Dyrrhachion muharebesi (Caesar - Pompeius)", taraf_metin:"Pompeius", sonuc:"yenilgi", seri:"roma-iç", lat:41.32, lon:19.45, taraf:["roma-cumhuriyeti"],
  kaynak:"Caesar, De bello civili III.41-72; Appianos, Emphylia II.59-62 (Perseus). Yalnız yıl (MÖ 48); iki taraf da roma-cumhuriyeti olduğundan taraf dizisi tek id, galip yazılmadı." },
{ t:"-0047-08-09", tur:"meydan", ad:"Pharsalos muharebesi (Caesar - Pompeius)", taraf_metin:"Pompeius", sonuc:"zafer", seri:"roma-iç", lat:39.28, lon:22.38, taraf:["roma-cumhuriyeti"],
  kaynak:"Caesar, De bello civili III.88-99; Plutarkhos, Caesar 42-46; Appianos, Emphylia II.76-82. Gün (9 Ağustos MÖ 48) geleneksel, düzeltilmemiş Roma takvimiyle (proleptik Julian karşılığı Haziran başı); beyan edildi, çevrilmedi. Saha Farsala'nın kuzeyi, yaklaşık." },
{ t:"-0045-04-06", tur:"meydan", ad:"Thapsus muharebesi (Caesar - Scipio ve Iuba)", taraf_metin:"Pompeiusçular ve Numidya (Iuba I)", sonuc:"zafer", seri:"roma-iç", lat:35.62, lon:11.03, taraf:["roma-cumhuriyeti","numidia"],
  kaynak:"Pseudo-Caesar, De bello Africo 79-86; Appianos, Emphylia II.95-97. Gün (6 Nisan MÖ 46) geleneksel, düzeltilmemiş Roma takvimiyle; Ras Dimas (Tunus), koordinat yaklaşık." },
{ t:"-0041-01-01", tur:"meydan", ad:"Philippi muharebeleri (Octavianus ve Antonius - Brutus ve Cassius)", taraf_metin:"Caesar suikastçileri", sonuc:"zafer", seri:"roma-iç", lat:41.01, lon:24.29, taraf:["roma-cumhuriyeti"],
  kaynak:"Appianos, Emphylia IV.105-131 (Perseus); Plutarkhos, Brutus 38-52. Yalnız yıl (MÖ 42, Ekim); iki muharebe aralığı yazılmadı. Filipi (Kavala)." },
{ t:"-0030-09-02", tur:"deniz", ad:"Actium deniz savaşı (Octavianus - Antonius ve Kleopatra)", taraf_metin:"Ptolemai (Kleopatra) ve Antonius", sonuc:"zafer", seri:"roma-iç", lat:38.93, lon:20.74, taraf:["roma-cumhuriyeti","ptolemai"], galip:"roma-cumhuriyeti",
  kaynak:"Cassius Dio L.31-35; Plutarkhos, Antonius 62-68; Cambridge Ancient History X (2. bs.). Gün (2 Eylül MÖ 31) iki gelenekte aynıdır. Mısır'ın Roma'ya katılışına (kronolojide MÖ 30, m-000999) götürdü." },
{ t:"0009-01-01", tur:"meydan", ad:"Teutoburg Ormanı (Varus felaketi)", taraf_metin:"Cherusk ve Germen kabileleri (Arminius)", sonuc:"yenilgi", seri:"roma", lat:52.4, lon:8.1, taraf:["roma-imp"],
  kaynak:"Cassius Dio LVI.18-24; Tacitus, Annales I.60-62. Yalnız yıl (MS 9, Eylül); gün yok. Kalkriese (Osnabrück) saha önerisi, koordinat yaklaşık. Germen taraf için devletler.js kaydı yok." },
{ t:"0070-01-01", tur:"kusatma", ad:"Kudüs kuşatması (Titus) - Birinci Yahudi İsyanı", taraf_metin:"Yahudi isyancılar", sonuc:"zafer", seri:"yahudi", lat:31.778, lon:35.235, taraf:["roma-imp","yahuda"], galip:"roma-imp", bitis:"0070-09-08",
  kaynak:"Josephus, Bellum Judaicum V-VI; Cambridge Ancient History X-XI. Başlangıç yalnız yıl (MS 70, kuşatma Nisan); sonuç tarihi 'bitis' Josephus'un Eylül başı verdiği düşüşe dayanır, gün çift teyit edilmedi." },
{ t:"0073-01-01", tur:"kusatma", ad:"Masada kuşatması", taraf_metin:"Yahudi isyancılar (Zelotlar)", sonuc:"zafer", seri:"yahudi", lat:31.316, lon:35.354, taraf:["roma-imp","yahuda"], galip:"roma-imp",
  kaynak:"Josephus, Bellum Judaicum VII.252-406; Cambridge Ancient History XI. Yıl (MS 73 ya da 74) kaynakta tartışmalı; 73 alındı, gün yok." },
{ t:"0083-01-01", tur:"meydan", ad:"Mons Graupius muharebesi (Agricola)", taraf_metin:"Kaledonya kabileleri", sonuc:"zafer", seri:"roma", lat:57.3, lon:-2.9, taraf:["roma-imp"], galip:"roma-imp",
  kaynak:"Tacitus, Agricola 29-38. Yalnız yıl (MS 83 ya da 84); saha bilinmiyor, koordinat Grampian bölgesi için kaba bir yaklaşıktır." },
{ t:"0101-01-01", tur:"sefer", ad:"Birinci Dakya Savaşı (Trajanus - Decebalus)", taraf_metin:"Dakya (Decebalus)", sonuc:"zafer", seri:"dakya", lat:45.62, lon:22.9, taraf:["roma-imp","dakya"], bitis:"0102-01-01",
  kaynak:"Cassius Dio LXVIII.6-9; Cambridge Ancient History XI. Yalnız yıl (MS 101-102); Tapae (Banat) çevresi, koordinat yaklaşık." },
{ t:"0105-01-01", tur:"kusatma", ad:"İkinci Dakya Savaşı ve Sarmizegetusa'nın düşüşü", taraf_metin:"Dakya (Decebalus)", sonuc:"zafer", seri:"dakya", lat:45.62, lon:23.31, taraf:["roma-imp","dakya"], galip:"roma-imp", bitis:"0106-01-01",
  kaynak:"Cassius Dio LXVIII.10-14; Cambridge Ancient History XI. Yalnız yıl (MS 105-106); Sarmizegetusa Regia (Hunedoara) yakını. Dakya'nın eyalete dönüşmesiyle sonuçlandı." },
{ t:"0132-01-01", tur:"isyan", ad:"Bar Kohba isyanı (Hadrianus)", taraf_metin:"Yahudi isyancılar (Bar Kohba)", sonuc:"zafer", seri:"yahudi", lat:31.7, lon:35.1, taraf:["roma-imp","yahuda"], bitis:"0135-01-01",
  kaynak:"Cassius Dio LXIX.12-14; Cambridge Ancient History XI. Yalnız yıl (MS 132-135); son kale Betar'ın (Battir) düşüşü gün olarak yazılmadı." },
{ t:"0260-01-01", tur:"meydan", ad:"Edessa muharebesi (Valerianus'un Şapur I'e esiri)", taraf_metin:"Sâsânî (I. Şapur)", sonuc:"yenilgi", seri:"sasani", lat:37.15, lon:38.79, taraf:["roma-imp","sasani"], galip:"sasani",
  kaynak:"Şapur I'in Ka'be-yi Zerdüşt (ŠKZ) yazıtı; Zosimos I.36; Cambridge Ancient History XII. Yalnız yıl (MS 260; kimi kaynaklarda 259); Edessa (Urfa), koordinat yaklaşık." },
{ t:"0272-01-01", tur:"kusatma", ad:"Palmira'nın düşüşü (Aurelianus - Zenobia)", taraf_metin:"Palmira (Zenobia)", sonuc:"zafer", seri:"roma", lat:34.55, lon:38.27, taraf:["roma-imp","palmira"], galip:"roma-imp",
  kaynak:"Zosimos I.50-61; Historia Augusta (Aurelianus - zayıf kaynak, yalnız destek); Cambridge Ancient History XII. Yalnız yıl (MS 272; kimi anlatılarda 273); Palmira (Tadmur)." },
{ t:"0274-01-01", tur:"meydan", ad:"Châlons muharebesi (Aurelianus - Tetricus, Galya İmparatorluğu)", taraf_metin:"Galya İmparatorluğu (Tetricus I)", sonuc:"zafer", seri:"roma", lat:48.96, lon:4.37, taraf:["roma-imp","galya-imp"], galip:"roma-imp",
  kaynak:"Eutropius, Breviarium IX.13; Cambridge Ancient History XII. Yalnız yıl (MS 274); Châlons-en-Champagne, koordinat yaklaşık. Ayrılıkçı Galya İmparatorluğu'nu sona erdirdi." },

];
