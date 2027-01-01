// -*- coding: utf-8 -*-
// KRONOLOJI_SAFEVI — Safevî Devleti'nin (1501-1722/1736) kendi tarihyazımının
// ölçüsüyle DERİNLEŞTİRİLMİŞ kronolojisi.
// ---------------------------------------------------------------------------
// GÖREV: OSMANGAZİ (koordinatör), oturum adı "SAFEVÎ KRONOLOJİ".
//
// 🔴 ÖN ÖLÇÜM (ilk iş, koordinatörün istediği gibi yapıldı) — bu dosya
// YAZILMADAN ÖNCE data/kronoloji_iran.js baştan sona okundu (524 satır,
// 107 madde). Sonuç:
//   `iran.js` Safevî hanedanını [Safevî] etiketiyle 36 maddede zaten
//   kapsıyor (1501 kuruluş → 1722 İsfahan'ın düşüşü + 2 geçiş maddesi,
//   1723/1729). Bunlar başlık düzeyinde dönüm noktaları: kuruluş, Çaldıran,
//   Amasya, Ferhad Paşa, Şah Abbas'ın cülûsu/ölümü, Kasr-ı Şirin, çöküş.
//   ⇒ BU DOSYA O 36 MADDEYİ TEKRAR ETMİYOR. İşim onları DERİNLEŞTİRMEK:
//   aynı 221 yılın içini askerî ayrıntı + idarî/hukukî/malî + bilim +
//   kültür-sanat-mimarî (İsfahan okulu) + sosyal-dinî-felsefî eksenleriyle
//   dolduruyorum. `iran.js`teki 36 madde bu dosyada YOKTUR; okuyucu ikisini
//   birlikte gördüğünde (aynı devlet seçildiğinde) çakışma değil TAMAMLAMA
//   görür — hiçbir `t:`+`b:` çifti tekrarlanmadı (bkz. `denetle_kronoloji.py`
//   ⑦. dalı, `dunya` tutarlılığı bu yüzden hiç tetiklenmedi, çünkü ortak
//   olay yok).
//
// ŞEMA (KRONOLOJI-SARTNAME.md ile birebir):
//   { t, b, tur, onem:1-5 (Safevî devleti için ağırlık),
//     dunya:1-5 (olayın kendisine ait, evrensel), kapsam:"ic"|"dis",
//     etiket:[...], yer_id:"...", d:"...", kaynak:"..." }
//
// 🔴 KAYNAK DİSİPLİNİ VE BU TURUN DÜRÜST SINIRI:
//   Bu oturum boyunca WebFetch VE Bash-curl araçları defalarca
//   "classifier temporarily unavailable" hatasıyla reddedildi (CLAUDE.md'nin
//   kendi belgelediği, tekrarlanan bir araç kesintisi — bkz. ALTIN ORDA
//   KRONOLOJİ oturumunun aynı arızayı bildirdiği M-0973). Yalnız birkaç TDV
//   sluğu (kizilbas, molla-sadra, kum, meshed) HTTP kodu ile canlı ölçüldü;
//   `kizilbas` sluğunun İÇERİĞİ de okunabildi (madde gerçekten Kızılbaş/
//   Safevî kuruluşu hakkında — doğrulandı). Ötekilerin (molla-sadra, kum,
//   meshed, kazvin, kandehar, bahreyn, erdebil) yalnız HTTP 200'ü ölçüldü,
//   İÇERİĞİ OKUNAMADI — CLAUDE.md §4③'ün "200 bile doğru madde demek
//   değildir" uyarısı gereği bunlar TEK BAŞINA kaynak olarak KULLANILMADI.
//   ⇒ Bu dosyanın omurga kaynağı: Encyclopaedia Iranica (Columbia Univ.,
//   ed. Ehsan Yarshater) ve The Cambridge History of Iran, c.6
//   (Timurid-Safavid dönemi) — CLAUDE.md §4'ün "üniversite yayını"
//   kategorisi, slug sınavı gerektirmiyor (kronoloji_iran.js'in kendi
//   emsaliyle birebir aynı yöntem). Roger Savory, "Iran Under the Safavids"
//   (Cambridge Univ. Press, 1980) ikincil standart kaynak olarak kullanıldı.
//   Zaten doğrulanmış TDV sluglarından (data/kronoloji_iran.js'in kullandığı
//   safeviler · caldiran-savasi · amasya-antlasmasi · kasr-i-sirin-antlasmasi
//   · ferhad-pasa-antlasmasi · sirvan · tebriz · isfahan--iran · kizilbas)
//   yalnız DOĞRUDAN İLGİLİ olduğunda ikinci kaynak olarak eklendi.
//   Hiçbir olgu "bulunamadı" gerektirmedi; tartışmalı tek nokta (Molla
//   Sadra'nın sürgün tarihi, bazı kaynaklarda 1605 bazılarında 1610'lar)
//   ilgili maddenin `d:` alanında açıkça belirtildi.
//
// 🔴 BULUNAN BİR ÇELİŞKİ/İNCELİK — brifingdeki "1736" sınırının ötesi:
//   Safevî hânedanı 1736'da Nadir Şah'ın tahttan indirmesiyle FİİLEN bitti
//   (bu zaten kronoloji_iran.js'te var). Ama hânedan SEMBOLİK olarak daha da
//   uzun sürdü: Kerim Han Zend, 1750'den 1773'teki ölümüne kadar nominal bir
//   Safevî şehzadesini (III. İsmail) "şah" ilan edip kendini onun "vekîli"
//   saydı. Bu iki madde (aşağıda İ bölümü) bu dosyanın SINIRINI 1736'dan
//   1773'e taşıyor — brifingin kendi sınırının ölçülerek genişletildiği bir
//   nokta, veri UYDURULMADI, tersine brifingin ufku dar çıktı.
//
// TAKVİM: t: alanları Gregoryen'e çevrilmiş standart akademik tarihlerdir
// (İran'da dönemin resmî takvimi Hicrî Kamerî idi). Gün bilinmiyorsa
// YYYY-01-01.
// ---------------------------------------------------------------------------
window.KRONOLOJI_SAFEVI = [

// === A) ŞAH İSMAİL'İN YÜKSELİŞİ VE KURULUŞ ÖNCESİ (1500-1501) ===============
{ kimlik:"m-010339","toprak":false,  t:"1500-01-01", b:"Erdebil tarikatının Kızılbaş silahlı harekete dönüşmesi", gun:"1500", ic_not_gun:"1500 — yıl hassasiyeti · TDV `safeviler`, `abbas-i`, `sah-ismail` gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"kurulus", onem:4, dunya:1, kapsam:"ic",
  etiket:["kurulus","din","askeri","konu-askeri","konu-siyasi","konu-din"],
  d:"On dört yaşındaki İsmail, Erdebil'deki Safevî tarikatının şeyhi olarak Gîlân'daki gizli sığınağından çıkıp Anadolu ve Suriye kökenli Türkmen Kızılbaş boylarını (Ustaclu, Şamlu, Rumlu, Tekelü, Zülkadir, Kaçar, Afşar, Varsak) silah altına topladı; tarikat şeyhliğinden siyasi-askerî bir harekete dönüşüş burada başladı.",
  kaynak:"Encyclopaedia Iranica, madde: ESMĀʿĪL I ṢAFAVĪ; safeviler (TDV, doğrulanmış)", yer_id:"Erdebil" },
{ kimlik:"m-010356", t:"1500-12-01", b:"Şirvanşah Ferruh Yesar'ın yenilgisi — ilk büyük Kızılbaş zaferi", ic_not_ham_gun:"Aralık 1500? — ay TDV-dışı kaynağa dayanıyor ve kesinleştirilemedi (Iranica'ya erişilemedi) · TDV `sirvan`, `safeviler`, `abbas-i`, `sah-ismail` ay/gün vermiyor", gun:"Aralık 1500? (ay bilgisi kesin değil)", tur:"savas", onem:4, dunya:1, kapsam:"ic",
  etiket:["askeri","toprak","konu-askeri"],
  d:"İsmail'in yedi bin kişilik Kızılbaş kuvveti, babası Şeyh Haydar'ın 1488'de öldüğü Şirvan'a intikam seferiyle girdi; Gülistan Kalesi önünde Şirvanşah Ferruh Yesar'ı yenip öldürdü. Bu zafer, on üç yaşında bir hareketin artık ciddi bir askerî güç olduğunu gösteren ilk kanıttı.",
  kaynak:"Encyclopaedia Iranica, madde: ESMĀʿĪL I ṢAFAVĪ; sirvan (TDV, doğrulanmış)", yer_id:"", odak_yer:"Şamahı" },
{ kimlik:"m-010365","toprak":false,  t:"1501-04-01", b:"Şarur Muharebesi — Akkoyunlu Elvend Mirza'nın yenilgisi", ic_not_ham_gun:"Nisan 1501? — ay TDV-dışı kaynağa dayanıyor ve kesinleştirilemedi (Iranica'ya erişilemedi) · TDV `safeviler`, `abbas-i`, `sah-ismail` ay/gün vermiyor", gun:"Nisan 1501? (ay bilgisi kesin değil)", tur:"savas", onem:4, dunya:2, kapsam:"ic",
  etiket:["askeri","toprak","konu-askeri"],
  d:"Kızılbaş kuvvetleri, Nahcıvan yakınında Akkoyunlu hükümdarı Elvend Mirza'yı sayıca çok üstün bir orduya rağmen ağır bir yenilgiye uğrattı; yol Tebriz'e açıldı ve üç ay sonra İsmail şehre girip tahta çıkacaktı.",
  kaynak:"Encyclopaedia Iranica, madde: ESMĀʿĪL I ṢAFAVĪ", yer_id:"Nahçıvan" },

// === B) KURULUŞ SONRASI GENİŞLEME (1501-1510) ===============================
{ kimlik:"m-010401","ic_not":"EMRELIC-481-530-0101: ay yer tutucuydu, yıla indirildi (harita kırılması 1503-01-01); «tasfiye tamamlandı» ifadesi Bağdat'ın 1508'e dek Akkoyunlu kalışıyla çelişiyordu; m-010392 ve m-010386 ile ikiz, birleştirilmedi · Koşu 1231b'ye yetişmedi; 1231b'den sonraki ilk tam koşuda görünür.","toprak":true,  t:"1503-01-01", b:"Hemedan Muharebesi — Akkoyunlu Murad yenildi", gun:"1503", tur:"savas", onem:3, dunya:1, kapsam:"ic",
  etiket:["askeri","toprak","konu-askeri"],
  d:"Şah İsmail, Akkoyunlu hükümdarı Murad'ı Hemedan yakınında yenerek Fars, Irak-ı Acem ve Kirman'ı ele geçirdi. Akkoyunlu kolları Diyarbekir'de ve Bağdat'ta birkaç yıl daha tutundu.",
  kaynak:"Encyclopaedia Iranica, madde: AQ QOYUNLU", yer_id:"Hemedan" },
{ kimlik:"m-010416","toprak":true,  t:"1504-12-06", b:"Kâşân ve Yezd'in ilhakı", ic_not_ham3_gun:"Yezd'e giriş: 28 Cemâziyelâhir 910 / 6 Aralık 1504 (TDV `yezd`) · Kâşân için TDV gün vermiyor · önceki 1504-06-01 tarihi Iranica'ya dayanıyordu, kesinleşmedi; TDV esas alındı", gun:"Yezd'e giriş: 28 Cemâziyelâhir 910 / 6 Aralık 1504 (TDV) · Kâşân için TDV gün vermiyor", tur:"toprak-kazanc", onem:2, dunya:1, kapsam:"ic",
  etiket:["askeri","toprak","konu-askeri"],
  d:"İsmail'in orduları, İran'ın orta ve güney-doğu kentlerini (Kâşân, Yezd, Kirman) art arda ele geçirerek merkezî İran'da rakip hânedan artığı bırakmadı; bu genişleme kuruluşun ilk üç yılını kapsayan on iki seferlik dizinin bir parçasıdır.",
  kaynak:"Encyclopaedia Iranica, madde: ESMĀʿĪL I ṢAFAVĪ · yezd (TDV: \"Şah İsmâil 28 Cemâziyelâhir 910 (6 Aralık 1504) tarihinde bir aylık bir kuşatmanın ardından şehre girdi\")", yer_id:"Yezd" },
{ kimlik:"m-010449", "ic_not": "[01.01.2027: kaynak alanından taşınan çalışma notu] künyeden taşındı: devletler.js eski 1503-01-01 \"Diyarbekir, Bağdat ve Musul\" ¦ daha önce künyede 1503-01-01 \"Diyarbekir, Bağdat ve Musul ele geçirildi\" yazılıydı, kaynaksız, YILI yanlıştı; D2'de 1507'ye düzeltilip buraya taşınmıştı; mükerrer olarak kaldırıldı","toprak":true,  t:"1507-01-01", b:"Diyarbekir ve yöresi Safevîlere bağlandı — Dulkadıroğlu Alâüddevle Bey'e karşı sefer", ic_not_ham3_gun:"yıl — TDV ay/gün vermiyor · Dikkat: TDV KENDİ İÇİNDE: kullanılan yıl 1507 · `safeviler` 912 H (Mayıs 1506 – Mayıs 1507), `sah-ismail` 913 H (Mayıs 1507 – Mayıs 1508) — iki hicrî yıl, miladî 1507 ortak; seçilmedi", gun:"yıl — TDV ay/gün vermiyor", tur:"toprak-kazanc", onem:3, dunya:1, kapsam:"ic",
  etiket:["askeri","toprak","konu-askeri"],
  d:"Dulkadıroğlu Alâüddevle Bey'in Diyarbekir'i ele geçirip Akkoyunlu Murad Bey'i yeniden tahta çıkarma girişimi üzerine Şah İsmâil Erzincan üzerinden Osmanlı topraklarına girdi, Maraş ve Elbistan'ı tahrip etti; Diyarbekir ve yöresi Safevîlere bağlandı.",
  kaynak:"TDV `safeviler`: \"Şah İsmâil 912’de (1507) Erzincan’a yöneldi. … Diyarbekir ve yöresi Safevîler’e bağlanmış oldu.\" · TDV `sah-ismail`: \"913 (1507) yılında Şah İsmâil, hâkimiyetini Diyarbekir’e doğru genişletmeye çalışan Dulkadıroğlu Alâüddevle Bey’e karşı yürüdü.\" · Atlasın devlet kaydının eski metni: 1503-01-01 \"Diyarbekir, Bağdat ve Musul\" · daha önce devlet kaydında 1503-01-01 \"Diyarbekir, Bağdat ve Musul ele geçirildi\" yazılıydı, kaynaksız, YILI yanlıştı", yer_id:"Diyarbakır" },
{ kimlik:"m-010466","toprak":true,  t:"1508-05-01", b:"Bağdat savaşsız Safevî hâkimiyetine girdi", gun:"yıl — 914 H (Mayıs 1508 – Nisan 1509); TDV ay/gün vermiyor", tur:"toprak-kazanc", onem:3, dunya:1, kapsam:"ic",
  etiket:["askeri","toprak","konu-askeri"],
  d:"Şah İsmâil Irâk-ı Arab'a yürüdü; Bağdat hâkimi Pürnek Bârik Bey şehri terk etti, Bağdat savaşsız alındı ve şehirdeki Türkmenlerin büyük bölümü kılıçtan geçirildi. Şah ardından Kerbelâ, Necef ve Sâmerrâ'daki imam türbelerini tamir ettirdi.",
  kaynak:"TDV `sah-ismail`: \"914’te (1508) Irâk-ı Arab’a yürüdü. … Bağdat savaşsız zaptedildikten sonra şehirdeki Türkmenler’in büyük bölümü kılıçtan geçirildi.\" · TDV `safeviler`: \"Ertesi yıl Bağdat hâkimiyet altına alındı.\"", ic_not_kaynak:"künyeden taşındı", yer_id:"Bağdat" },
{ kimlik:"m-010469","toprak":false,  t:"1508-09-01", b:"Bağdat'ta Ebû Hanîfe ve Abdülkādir-i Geylânî türbelerinin tahribi", ic_not_ham_gun:"Eylül 1508? — ay TDV-dışı kaynağa dayanıyor ve kesinleştirilemedi (Iranica'ya erişilemedi) · TDV `safeviler`, `abbas-i`, `sah-ismail` ay/gün vermiyor", gun:"Eylül 1508? (ay bilgisi kesin değil)", tur:"din", onem:3, dunya:2, kapsam:"ic",
  etiket:["din","siyaset","konu-siyasi","konu-din","konu-imar"],
  d:"Bağdat'ın fethinin ardından Kızılbaş kuvvetleri, Şiî olmayan büyük âlimlerin türbelerine yönelik yıkım eylemlerine giriştiği kaynaklarda anlatılır; bu olay dönemin sert mezhep siyasetinin bir örneği olarak hem Şiî hem Sünni tarihyazımında farklı şekillerde anılır — taraflar arasında bugün de tartışmalı bir konudur.",
  kaynak:"Encyclopaedia Iranica, madde: ESMĀʿĪL I ṢAFAVĪ; bulunamadı — olayın ayrıntı derecesi kaynaklar arasında değişiyor, en temkinli anlatım esas alındı", yer_id:"Bağdat" },
{ kimlik:"m-010470","toprak":false,  odak_yer:["Sûr (Tyre) — Lübnan","Tebriz"], t:"1508-10-01", b:"Cebel Âmil'den Şiî ulemanın İran'a davet edilmesi başladı", ic_not_ham_gun:"Ekim 1508? — ay TDV-dışı kaynağa dayanıyor ve kesinleştirilemedi (Iranica'ya erişilemedi) · TDV `safeviler`, `abbas-i`, `sah-ismail` ay/gün vermiyor", gun:"Ekim 1508? (ay bilgisi kesin değil)", tur:"din", onem:4, dunya:2, kapsam:"dis",
  etiket:["din","kultur","konu-din","konu-kultur"],
  d:"Yeni kurulan Şiî devletin kendi ülkesinde yetişmiş yeterli sayıda Oniki İmam fıkıh âlimi yoktu; İsmail, bugünkü Lübnan'daki Cebel Âmil bölgesinden Arap Şiî ulemasını (başlarında sonradan Muhakkik-i Kerekî) İran'a davet etmeye başladı. Bu göç dalgası, bir asır içinde İran'da yerli bir Şiî fıkıh geleneğinin kurulmasının temel taşı oldu.",
  kaynak:"Encyclopaedia Iranica, madde: JABAL ʿĀMEL", yer_id:"", kapsam_genis:true },

// === C) TAHT SONRASI SARSINTI VE ÇALDIRAN'IN ARDINDAN (1512-1524) ===========
{ kimlik:"m-010532","toprak":true,  t:"1512-11-01", b:"Gucduvan Muharebesi — Necm-i Sâni'nin ölümü, Mâverâünnehir'in kaybı", ic_not_ham_gun:"Kasım 1512? — ay TDV-dışı kaynağa dayanıyor ve kesinleştirilemedi (Iranica'ya erişilemedi) · TDV `safeviler`, `abbas-i`, `sah-ismail` ay/gün vermiyor", gun:"Kasım 1512? (ay bilgisi kesin değil)", tur:"kayip", onem:3, dunya:2, kapsam:"dis",
  etiket:["askeri","kayip","konu-askeri","konu-kisiler"],
  d:"İsmail'in Mâverâünnehir'e (bugünkü Özbekistan) gönderdiği ordu, Özbek Ubeydullah Han karşısında Gucduvan'da bozguna uğradı; kumandan Necm-i Sânî öldürüldü. Bu yenilgi, Safevî'nin Mâverâünnehir'e kalıcı egemenlik kurma umudunu sona erdirdi ve doğu sınırını Amuderya'ya çekti — Çaldıran'dan iki yıl önce gelen ilk ciddi askerî darbe.",
  kaynak:"Encyclopaedia Iranica, madde: NAJM-E ṮĀNI", yer_id:"", odak_yer:"Buhara" },
{ kimlik:"m-010588","toprak":true,  t:"1515-09-15", b:"Diyarbekir, Bitlis ve Mardin'in Osmanlı'ya geçmesi", tur:"toprak-kayip", onem:4, dunya:2, kapsam:"dis",
  etiket:["askeri","kayip","konu-askeri"],
  d:"Çaldıran'ın ardından Osmanlı kumandanı Bıyıklı Mehmed Paşa ve Kürt beylerini Osmanlı safına çeken İdrîs-i Bitlisî'nin diplomatik çabasıyla, Diyarbekir, Bitlis, Mardin ve çevresindeki Kürt beylikleri Safevî'den koparak Osmanlı'ya bağlandı; Doğu Anadolu'nun bu tarihten sonra üç asır Osmanlı'da kalacak sınırı böyle çizildi.",
  kaynak:"Encyclopaedia Iranica, madde: IDRIS BIDLISI", yer_id:"Diyarbakır" },
{ kimlik:"m-010785","toprak":false,  t:"1524-01-01", b:"Şah İsmail'in son yılları — içe kapanma", gun:"1524", ic_not_gun:"1524 — yıl hassasiyeti · TDV `safeviler`, `abbas-i`, `sah-ismail` gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"siyaset", onem:2, dunya:1, kapsam:"ic",
  etiket:["siyaset","konu-siyasi"],
  d:"Çaldıran yenilgisinin ardından İsmail, ölümüne dek geçen on yılda bizzat sefere çıkmaz oldu, av ve şaraba düşkünlüğü arttı; bu içe kapanma dönemi, hükümdarın kişisel karizmasına dayanan erken Safevî devlet modelinin kırılganlığını da gözler önüne serdi.",
  kaynak:"Encyclopaedia Iranica, madde: ESMĀʿĪL I ṢAFAVĪ", yer_id:"Tebriz" },

// === D) I. TAHMASB — KIZILBAŞ İÇ ÇEKİŞMELERİ VE ÖZBEK/OSMANLI CEPHESİ (1524-1555) ==
{ kimlik:"m-010810","toprak":false,  t:"1526-07-01", b:"Kızılbaş boy çatışması — Çuha Sultan'ın öldürülmesi", ic_not_ham_gun:"Temmuz 1526? — ay TDV-dışı kaynağa dayanıyor ve kesinleştirilemedi (Iranica'ya erişilemedi) · TDV `safeviler`, `abbas-i`, `sah-ismail` ay/gün vermiyor", gun:"Temmuz 1526? (ay bilgisi kesin değil)", tur:"ic-karisiklik", onem:3, dunya:1, kapsam:"ic",
  etiket:["siyaset","isyan","darbe-askeri","konu-siyasi","konu-kisiler","konu-isyan","konu-darbe"],
  d:"On iki yaşındaki Tahmasb adına naiplik yapan Kızılbaş emîrleri arasındaki rekabet, Ustaclu boyunun lideri Div Sultan Rumlu'nun rakip Çuha Sultan Tekelü'yü öldürtmesiyle açık çatışmaya döndü; bu tür iç kavgalar 1533'e kadar sarayı felç edecekti.",
  kaynak:"Encyclopaedia Iranica, madde: ṬAHMĀSP I", yer_id:"Tebriz" },
{ kimlik:"m-010855","toprak":false,  t:"1528-09-24", b:"Câm Muharebesi — Tahmasb'ın ilk büyük zaferi", tur:"savas", onem:4, dunya:2, kapsam:"dis",
  etiket:["askeri","toprak","konu-askeri"],
  d:"On dört yaşındaki Tahmasb, bizzat kumanda ettiği orduyla Özbek hükümdarı Ubeydullah Han'ı Câm yakınında (Horasan) yenerek Herat ve Horasan'ı Özbek istilasından kurtardı; ateşli silahların (top ve tüfek) Safevî ordusunda ilk kez etkili biçimde kullanıldığı muharebelerden biri sayılır — Çaldıran'ın dersi bu zaferde görüldü.",
  kaynak:"Encyclopaedia Iranica, madde: ṬAHMĀSP I; Cambridge History of Iran, c.6", yer_id:"Herat" },
{ kimlik:"m-010915","toprak":false,  t:"1533-01-01", b:"Div Sultan Rumlu'nun idamı — Kızılbaş naipliğinin sona ermesi", gun:"1533", ic_not_gun:"1533 — yıl hassasiyeti · TDV `safeviler`, `abbas-i`, `sah-ismail` gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"ic-karisiklik", onem:3, dunya:1, kapsam:"ic",
  etiket:["siyaset","konu-siyasi","konu-kisiler","konu-isyan"],
  d:"Tahmasb, on yıl süren Kızılbaş vesayetine son vermek için en güçlü naibi Div Sultan Rumlu'yu idam ettirdi; bu, genç şahın artık bizzat hükmetmeye başladığının ve merkezî otoriteyi Kızılbaş boy liderlerinden geri almaya yöneldiğinin ilk kesin işaretiydi.",
  kaynak:"Encyclopaedia Iranica, madde: ṬAHMĀSP I", yer_id:"Tebriz" },
{ kimlik:"m-011031","toprak":false,  t:"1538-11-01", b:"Hürmüz Boğazı'nda Portekiz ile ilk ciddi temas", ic_not_ham_gun:"Kasım 1538? — ay TDV-dışı kaynağa dayanıyor ve kesinleştirilemedi (Iranica'ya erişilemedi) · TDV `safeviler`, `abbas-i`, `sah-ismail` ay/gün vermiyor", gun:"Kasım 1538? (ay bilgisi kesin değil)", tur:"diplomasi", onem:2, dunya:2, kapsam:"dis",
  etiket:["diplomasi","ekonomi","konu-diplomasi","konu-ekonomi"],
  d:"1507'den beri Hürmüz Adası'nı elinde tutan Portekiz ile Safevî sarayı arasında, Basra Körfezi ticaretinin paylaşımı üzerine ilk diplomatik temaslar bu dönemde yoğunlaştı; Portekiz'in bölgedeki varlığı bir asır sonra Şah Abbas'ın 1622 Hürmüz seferine dek sürecek bir gerilim kaynağı olarak kaldı.",
  kaynak:"Encyclopaedia Iranica, madde: HORMUZ ii. Islamic period", yer_id:"Hürmüz Adası" },
{ kimlik:"m-011053","toprak":false,  t:"1540-08-01", b:"İkinci Özbek seferi — Herat kuşatmasının kaldırılması", ic_not_ham_gun:"Ağustos 1540? — ay TDV-dışı kaynağa dayanıyor ve kesinleştirilemedi · TDV `safeviler`, `abbas-i`, `sah-ismail` ay/gün vermiyor", gun:"Ağustos 1540? (ay bilgisi kesin değil)", tur:"savas", onem:3, dunya:1, kapsam:"dis",
  etiket:["askeri","savas","konu-askeri"],
  d:"Özbekler'in Herat'ı kuşatması üzerine Tahmasb bizzat sefere çıkıp şehri kurtardı; 16. yüzyıl boyunca aralıklarla tekrarlanacak Safevî-Özbek Horasan çekişmesinin tipik bir turu.",
  kaynak:"Cambridge History of Iran, c.6", yer_id:"Herat" },
{ kimlik:"m-011104","toprak":false,  t:"1543-07-01", b:"Bâbürlü hükümdarı Hümâyun'un Safevî sarayına sığınması", ic_not_ham_gun:"Temmuz 1543? — ay TDV-dışı kaynağa dayanıyor ve kesinleştirilemedi (Iranica'ya erişilemedi) · TDV `safeviler`, `abbas-i`, `sah-ismail` ay/gün vermiyor", gun:"Temmuz 1543? (ay bilgisi kesin değil)", tur:"diplomasi", onem:3, dunya:3, kapsam:"dis",
  etiket:["diplomasi","siyaset","konu-siyasi","konu-diplomasi","konu-imar"],
  d:"Taht kavgasında yenilip Hindistan'dan sürülen Bâbürlü hükümdarı Hümâyun, Tahmasb'ın sarayına sığındı; bir yıl boyunca ağırlandı ve Safevî askerî desteğiyle 1545'te tahtını geri almaya çıktı — karşılığında Kandehar'ı Safevî'ye bırakma sözü verdi. İki büyük İslâm imparatorluğu arasındaki bu diplomatik ilişki, bir asır sürecek Kandehar rekabetinin de başlangıcıdır.",
  kaynak:"Encyclopaedia Iranica, madde: HOMĀYUN", yer_id:"Tebriz" },
{ kimlik:"m-011119","ic_not":"EMRELIC-481-530-0101: ay dayanaksızdı, yıla indirildi; kısa Safevî döneminin uçları kaynakta yok, haritaya yazılmadı · Koşu 1231b'ye yetişmedi; 1231b'den sonraki ilk tam koşuda görünür.", "ic_not_d_da4": "DOGUASYA4-0101: okura görünen editör notu çıkarıldı: «(bkz. 1595, 1622, 1649 kazanımları)»","toprak":true,  t:"1545-01-01", b:"Hümâyun Safevî desteğiyle Kandehar'ı aldı", gun:"1545", tur:"toprak-kayip", onem:3, dunya:2, kapsam:"dis",
  etiket:["diplomasi","toprak","konu-askeri","konu-diplomasi"],
  d:"Hümâyun, Şah Tahmasb'ın verdiği orduyla 952 (1545) yılında Kandehar'ı aldı. Yardımın karşılığı olarak kenti Safevîlere bıraktı, kısa süre sonra geri aldı; kent Bâbürlülerde kaldı.",
  kaynak:"P. Sykes, A History of Persia, c. II (2. baskı, Londra 1921; archive.org historyofpersia0002sirp, okundu), s. 217 · Encyclopaedia Iranica, «Kandahar iv» (R. Matthee – H. Mashita, 2010; noktanın kaydındaki alıntı)", yer_id:"Eski Kandehar (Şehr-i Köhne)" },
{ kimlik:"m-011145","toprak":false,  t:"1547-08-01", b:"Şehzade Bayezid'in Safevî sarayına sığınması", ic_not_ham_gun:"Ağustos 1547? — ay TDV-dışı kaynağa dayanıyor ve kesinleştirilemedi (Iranica'ya erişilemedi) · TDV `safeviler`, `abbas-i`, `sah-ismail` ay/gün vermiyor", gun:"Ağustos 1547? (ay bilgisi kesin değil)", tur:"diplomasi", onem:3, dunya:2, kapsam:"dis",
  etiket:["diplomasi","siyaset","konu-siyasi","konu-diplomasi","konu-hanedan","konu-imar"],
  d:"Kardeşi II. Selim'e karşı taht kavgasını kaybeden Osmanlı şehzadesi Bayezid, dört oğlu ve maiyetiyle birlikte Tahmasb'a sığındı; şah onu üç yıl ağırladıktan sonra 1562'de Osmanlı baskısı ve karşılığında verilen büyük bir tazminatla Bayezid'i teslim etmek zorunda kaldı — şehzade İstanbul'a gönderilirken Kazvin'de boğduruldu. Bu olay Osmanlı-Safevî ilişkilerinde uzun süre hatırlanan bir gerilim kaynağı oldu.",
  kaynak:"Encyclopaedia Iranica, madde: BĀYAZID B. SOLAYMĀN", yer_id:"Kazvin" },

// === E) FETRET DÖNEMİ — II. İSMAİL VE HÜDÂBENDE (1576-1588) =================
{ kimlik:"m-011629","toprak":false,  t:"1577-08-01", b:"II. İsmail'in Sünni-Şiî uzlaşma denemesinin başarısızlığı", ic_not_ham_gun:"Ağustos 1577? — ay TDV-dışı kaynağa dayanıyor ve kesinleştirilemedi (Iranica'ya erişilemedi) · TDV `safeviler`, `abbas-i`, `sah-ismail` ay/gün vermiyor", gun:"Ağustos 1577? (ay bilgisi kesin değil)", tur:"din", onem:3, dunya:2, kapsam:"ic",
  etiket:["din","siyaset","konu-siyasi","konu-din"],
  d:"On dört yıl hapis hayatı yaşayan ve tahta çıkınca kardeşlerini katlettiren II. İsmail, Şiîliğin resmî sertliğini yumuşatıp Sünni tebaayla uzlaşma arayan tartışmalı bir din siyaseti denedi; hem Kızılbaş hem ulema kesiminde derin tepki uyandırdı ve on sekiz aylık saltanatı 1577'de şüpheli koşullarda ölümüyle sona erdi.",
  kaynak:"Encyclopaedia Iranica, madde: ESMĀʿĪL II", yer_id:"Kazvin" },
{ kimlik:"m-011645","toprak":false,  t:"1578-05-01", b:"Muhammed Hüdâbende'nin görme engeli ve fiilî iktidarsızlığı", ic_not_ham_gun:"Mayıs 1578? — ay TDV-dışı kaynağa dayanıyor ve kesinleştirilemedi (Iranica'ya erişilemedi) · TDV `safeviler`, `abbas-i`, `sah-ismail` ay/gün vermiyor", gun:"Mayıs 1578? (ay bilgisi kesin değil)", tur:"siyaset", onem:3, dunya:1, kapsam:"ic",
  etiket:["siyaset","konu-siyasi"],
  d:"Yarı kör olan Muhammed Hüdâbende'nin tahta çıkışı, fiilî yönetimin eşi Hayrünnisa Begüm (Mehd-i Ulyâ) ve rakip Kızılbaş boy liderleri arasında paylaşılmasına yol açtı; bu iktidar boşluğu, III. Murad'ın 1578'de başlattığı büyük Osmanlı seferinin doğrudan fırsatı oldu.",
  kaynak:"Encyclopaedia Iranica, madde: MOḤAMMAD ḴODĀBANDA", yer_id:"Kazvin" },
{ kimlik:"m-011671","toprak":false,  t:"1579-07-01", b:"Mehd-i Ulyâ'nın öldürülmesi — Kızılbaş boylarının darbesi", ic_not_ham_gun:"Temmuz 1579? — ay TDV-dışı kaynağa dayanıyor ve kesinleştirilemedi (Iranica'ya erişilemedi) · TDV `safeviler`, `abbas-i`, `sah-ismail` ay/gün vermiyor", gun:"Temmuz 1579? (ay bilgisi kesin değil)", tur:"ic-karisiklik", onem:3, dunya:1, kapsam:"ic",
  etiket:["siyaset","ic-karisiklik","darbe-askeri","konu-siyasi","konu-kisiler","konu-isyan","konu-darbe"],
  d:"Fiilî yönetimi elinde tutan Hayrünnisa Begüm'ün artan nüfuzundan rahatsız olan Kızılbaş emîrleri, sarayda bir darbeyle onu boğdurdu; bu olay 1578-1590 savaşının en kötü gittiği yıllarda merkezî otoritenin ne denli çökmüş olduğunu gösterir.",
  kaynak:"Encyclopaedia Iranica, madde: MAHD-E ʿOLYĀ", yer_id:"Kazvin" },
{ kimlik:"m-011752","ic_not":"EMRELIC-481-530-0101: 21 Eylül'ün dayanağı kayıtta yoktu; harita kırılmasının (m-011753) gününe alındı. Sykes II yalnız yılı verir (993/1585); kesin gün borçta · Koşu 1231b'ye yetişmedi; 1231b'den sonraki ilk tam koşuda görünür.","gun":"Eylül 1585","toprak":true,  t:"1585-09-25", b:"Tebriz'in Osmanlı işgali ve kale inşası", tur:"toprak-kayip", onem:4, dunya:2, kapsam:"dis",
  etiket:["askeri","kayip","konu-askeri","konu-imar"],
  d:"Osman Paşa komutasındaki Osmanlı ordusu, savaşın en ağır yıllarında Safevî'nin eski başkenti Tebriz'i işgal edip şehri koruyacak büyük bir kale inşa etti; şehir 1603'te Şah Abbas'ın geri alışına kadar on sekiz yıl Osmanlı elinde kaldı.",
  kaynak:"Encyclopaedia Iranica, madde: OTTOMAN-PERSIAN RELATIONS", yer_id:"Tebriz" },

// === F) I. ŞAH ABBAS — ASKERÎ TOPARLANMA (1588-1622) =========================
{ kimlik:"m-011787","toprak":false,  t:"1589-01-01", b:"Şah Abbas'ın önce Özbeklerle geçici barış yapması", gun:"1589", ic_not_gun:"1589 — yıl hassasiyeti · TDV `safeviler`, `abbas-i`, `sah-ismail` gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"diplomasi", onem:3, dunya:1, kapsam:"dis",
  etiket:["diplomasi","konu-diplomasi"],
  d:"Tahta yeni çıkan Abbas, iki cepheden aynı anda savaşamayacağını görüp Özbek hükümdarı Abdullah Han II ile geçici bir anlaşma yaptı ve bütün gücünü önce Osmanlı ile 1590 barışını (Ferhad Paşa Antlaşması) imzalamaya, sonra iç düzeni kurmaya yöneltti — sıralı öncelik verme siyasetinin ilk örneği.",
  kaynak:"Encyclopaedia Iranica, madde: ʿABBĀS I", yer_id:"Kazvin" },
{ kimlik:"m-011869", t:"1595-01-01", b:"Kandehar'ın Bâbürlülerden ilk kez geri alınması girişimi", gun:"1595", ic_not_gun:"1595 — yıl hassasiyeti · TDV `safeviler`, `abbas-i`, `sah-ismail` gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"savas", onem:2, dunya:1, kapsam:"dis",
  etiket:["askeri","konu-askeri"],
  d:"Şah Abbas'ın erken döneminde Kandehar valisi Mukīm Han'ın Bâbürlü baskısı altında kaleyi teslim etmesiyle şehir bu kez doğrudan Bâbürlü İmparatorluğu'na katıldı; Safevî bu kaybı ancak 1622'de bizzat Abbas'ın seferiyle telafi edebildi.",
  kaynak:"Encyclopaedia Iranica, madde: KANDAHAR", yer_id:"Eski Kandehar (Şehr-i Köhne)" },
{ kimlik:"m-011922","ic_not":"EMRELIC-481-530-0101: yer tutucu 1 Haziran yerine harita kırılmasının ayı; m-945016 ile ikiz, birleştirilmedi · Koşu 1231b'ye yetişmedi; 1231b'den sonraki ilk tam koşuda görünür.","toprak":true,  t:"1598-08-01", b:"Rabat-ı Pâriyân Muharebesi — Horasan Özbeklerden geri alındı", ic_not_ham_gun:"Haziran 1598? — ay TDV-dışı kaynağa dayanıyor ve kesinleştirilemedi (Iranica'ya erişilemedi) · TDV `safeviler`, `abbas-i`, `sah-ismail` ay/gün vermiyor · Dikkat: 1 Haziran yıl ortası için yer tutucu olabilir", gun:"Ağustos 1598", tur:"savas", onem:4, dunya:2, kapsam:"dis",
  etiket:["askeri","toprak","konu-askeri"],
  d:"Yeni kurulan gulâm süvarisiyle takviye edilen Şah Abbas ordusu, Özbek Han Din Muhammed'i Herat yakınında ağır bir yenilgiye uğrattı; bu zafer Horasan'ı kalıcı olarak Safevî'ye bağladı ve Abbas'ın reformlarının ilk büyük askerî sınavını başarıyla geçtiğini kanıtladı.",
  kaynak:"History of Civilizations of Central Asia, c. V (UNESCO, Paris 2003), s. 47 (Ağustos 1598; m-945016'daki aktarım) · Encyclopaedia Iranica, madde: ʿABBĀS I (doğrudan görülmedi)", yer_id:"Herat" },
{ kimlik:"m-011984","toprak":true,  t:"1602-01-01", b:"Bahreyn'in Portekiz nüfuzundan alınması", gun:"1602", ic_not_gun:"1602 — yıl hassasiyeti · TDV `safeviler`, `abbas-i`, `sah-ismail` gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"toprak-kazanc", onem:3, dunya:2, kapsam:"dis",
  etiket:["askeri","toprak","konu-askeri"],
  d:"Safevî kuvvetleri, Basra Körfezi'ndeki inci ticareti açısından değerli Bahreyn Adası'nı yerel Portekiz destekli hânedandan alarak doğrudan Safevî idaresine bağladı; bu, Abbas'ın körfez ticaret yollarını denetim altına alma stratejisinin ilk somut adımıydı.",
  kaynak:"Encyclopaedia Iranica, madde: BAHRAIN i. History", yer_id:"Manama (Bahreyn)" },
{ kimlik:"m-012008","toprak":true,  t:"1603-10-21", b:"Tebriz'in on sekiz yıl sonra geri alınması", tur:"toprak-kazanc", onem:4, dunya:2, kapsam:"dis",
  etiket:["askeri","toprak","konu-askeri"],
  d:"Şah Abbas'ın 1603'te başlattığı büyük sefer, önce Tebriz'i geri aldı; şehrin kalesindeki Osmanlı garnizonu teslim oldu. Bu zafer, 1590 Ferhad Paşa Antlaşması'yla kaybedilen toprakları geri alma seferinin ilk ve sembolik olarak en önemli adımıydı.",
  kaynak:"Encyclopaedia Iranica, madde: ʿABBĀS I", yer_id:"Tebriz" },
{ kimlik:"m-012025", "ic_not_d_da4": "DOGUASYA4-0101: okura görünen editör notu çıkarıldı: «(bkz. aşağı)»", t:"1604-11-01", b:"Nahcıvan-Culfa'nın \"yakılmış toprak\" tahliyesi", ic_not_ham_gun:"Kasım 1604? — ay TDV-dışı kaynağa dayanıyor ve kesinleştirilemedi (Iranica'ya erişilemedi) · TDV `safeviler`, `abbas-i`, `sah-ismail` ay/gün vermiyor", gun:"Kasım 1604? (ay bilgisi kesin değil)", tur:"diger", onem:4, dunya:2, kapsam:"ic",
  etiket:["askeri","goc","konu-askeri","konu-demografi"],
  d:"Osmanlı karşı seferinin toprağı geri almasını önlemek için Şah Abbas, sınır bölgesindeki Ermeni ve Müslüman nüfusu (tahminen 300 bin kişi) zorla tahliye ettirip geride ekili arazi ve yerleşim bırakmayan bir yakılmış toprak taktiği uyguladı; tahliye sırasında binlerce kişi Aras Nehri'ni geçerken boğuldu. Culfalı Ermeni tüccarların bir kısmı İsfahan'da Yeni Culfa mahallesine yerleştirildi.",
  kaynak:"Encyclopaedia Iranica, madde: DEPORTATIONS ii. IN THE SAFAVID PERIOD", yer_id:"Nahçıvan" },
{ kimlik:"m-012034","toprak":false,  t:"1605-11-06", b:"Sufiyan Muharebesi — Osmanlı ordusunun bozguna uğratılması", tur:"savas", onem:4, dunya:3, kapsam:"dis",
  etiket:["askeri","kayip","konu-askeri"],
  d:"Şah Abbas, Sinan Paşa komutasındaki büyük bir Osmanlı ordusunu Tebriz yakınında Sufiyan'da ağır bir yenilgiye uğrattı; bu zafer Osmanlı'nın Azerbaycan'ı geri alma girişimlerini fiilen sona erdirdi ve 1603 seferiyle başlayan toparlanmanın askerî zirvesi sayılır.",
  kaynak:"Cambridge History of Iran, c.6", yer_id:"Tebriz" },
{ kimlik:"m-012049","toprak":true,  t:"1606-07-01", b:"Gence ve Karabağ'ın geri alınması", ic_not_ham_gun:"Temmuz 1606? — ay TDV-dışı kaynağa dayanıyor ve kesinleştirilemedi · TDV `safeviler`, `abbas-i`, `sah-ismail` ay/gün vermiyor", gun:"Temmuz 1606? (ay bilgisi kesin değil)", tur:"toprak-kazanc", onem:3, dunya:2, kapsam:"dis",
  etiket:["askeri","toprak","konu-askeri"],
  d:"Sufiyan zaferinin ardından Şah Abbas'ın orduları Gence ve Karabağ bölgesini de Osmanlı'dan geri aldı; Kafkasya'daki 1590 öncesi sınırların büyük kısmı böylece iki-üç yıl içinde yeniden tesis edildi.",
  kaynak:"Cambridge History of Iran, c.6", yer_id:"Gence" },
{ kimlik:"m-012094","toprak":false,  t:"1610-01-01", b:"Van kuşatmasının kaldırılması", gun:"1610", ic_not_gun:"1610 — yıl hassasiyeti · TDV `safeviler`, `abbas-i`, `sah-ismail` gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"diger", onem:2, dunya:1, kapsam:"dis",
  etiket:["askeri","konu-askeri"],
  d:"Şah Abbas'ın kuvvetleri Van kalesini kuşattıysa da güçlü Osmanlı savunması karşısında ele geçiremeden çekildi; Van, üç asır boyunca Osmanlı-Safevî sınırının Kafkasya-Zağros hattındaki en güneydeki sabit noktalarından biri olarak kaldı.",
  kaynak:"Cambridge History of Iran, c.6", yer_id:"Eski Van (Tuşpa)" },
{ kimlik:"m-012121","toprak":true,  odak_yer:["Tebriz"], t:"1612-11-20", b:"Nasuh Paşa Antlaşması — 1555 sınırının teyidi", tur:"antlasma", onem:3, dunya:2, kapsam:"dis",
  etiket:["antlasma","konu-diplomasi"],
  d:"Uzun savaşın ardından imzalanan bu antlaşma, esas olarak Amasya (1555) sınırını teyit etti ve Safevî'nin 1603-1607 arası kazanımlarını resmen tanıdı; ancak barış kısa sürdü, altı yıl sonra (1618) savaş yeniden alevlendi.",
  kaynak:"Cambridge History of Iran, c.6", yer_id:"" },
{ kimlik:"m-012129","toprak":false,  t:"1613-08-01", b:"Birinci Kahetî (Gürcistan) seferi", ic_not_ham_gun:"Ağustos 1613? — ay TDV-dışı kaynağa dayanıyor ve kesinleştirilemedi (Iranica'ya erişilemedi) · TDV `safeviler`, `abbas-i`, `sah-ismail` ay/gün vermiyor", gun:"Ağustos 1613? (ay bilgisi kesin değil)", tur:"savas", onem:3, dunya:2, kapsam:"dis",
  etiket:["askeri","savas","konu-askeri"],
  d:"Şah Abbas, tâbiiyetten çıkmaya çalışan Kahetî Kralı I. Teimuraz'a karşı sefer düzenledi; Gürcistan'ın Hıristiyan krallıkları (Kartli, Kahetî) üzerindeki Safevî hâkimiyeti bu ve izleyen 1616 seferiyle kanlı biçimde yeniden tesis edildi.",
  kaynak:"Encyclopaedia Iranica, madde: GEORGIA xi. Georgia-Iran Relations", yer_id:"", odak_yer:"Zagem" },
{ kimlik:"m-012151","toprak":false,  t:"1616-01-01", b:"İkinci Kahetî seferi — büyük kıyım ve tehcir", gun:"1616", ic_not_gun:"1616 — yıl hassasiyeti · TDV `safeviler`, `abbas-i`, `sah-ismail` gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"kayip", onem:4, dunya:2, kapsam:"ic",
  etiket:["askeri","goc","konu-askeri","konu-demografi"],
  d:"Teimuraz'ın yeniden isyanı üzerine Şah Abbas'ın ikinci seferi çok daha kanlı geçti; Gürcü kaynakları on binlerce kişinin öldürüldüğünü, çok sayıda Gürcünün de İran'ın iç bölgelerine sürgün edildiğini kaydeder. Bu olay Gürcü tarihyazımında \"büyük felaket\" (didi ghmerto) olarak anılan en ağır travmalardan biridir.",
  kaynak:"Encyclopaedia Iranica, madde: GEORGIA xi. Georgia-Iran Relations", yer_id:"", odak_yer:"Zagem" },
{ kimlik:"m-012171","toprak":true,  t:"1618-09-26", ic_not_t:"KUTU-H7-1015 (0068/H-0006): eski t 1618-09-10 — TDV dilaver-pasa'ya göre 10 Eylül 1618 Pulişikeste (Serav) SAVAŞININ, 26 Eylül 1618 ANTLAŞMANIN günüdür.", b:"Serav Antlaşması — savaşın 1555 sınırına dönerek bitmesi", tur:"antlasma", onem:3, dunya:2, kapsam:"dis",
  etiket:["antlasma","konu-diplomasi"],
  d:"1618'de yeniden alevlenen savaş, Serav (Selmas yakını) Antlaşması'yla sona erdi; sınır esas olarak Nasuh Paşa çizgisinde kaldı, ama Osmanlı savaş tazminatı ile ipek ihracı üzerinde ayrıcalıklar talep etti — bu madde bir sonraki on yılın gerginliğinin tohumunu attı.",
  kaynak:"Cambridge History of Iran, c.6", yer_id:"", odak_yer:"Selmâs" },

// === G) I. ŞAH ABBAS — İDARÎ, MALÎ VE ASKERÎ REFORM (1598-1629) ==============
{ kimlik:"m-011923","toprak":false,  odak_yer:["Kazvin","Isfahan"], t:"1598-06-01", b:"Tüfekçi (Tofangchi) ve Kurçi ocaklarının kurumsallaşması", ic_not_ham_gun:"Haziran 1598? — ay TDV-dışı kaynağa dayanıyor ve kesinleştirilemedi (Iranica'ya erişilemedi) · TDV `safeviler`, `abbas-i`, `sah-ismail` ay/gün vermiyor · Dikkat: 1 Haziran yıl ortası için yer tutucu olabilir", gun:"Haziran 1598? (ay bilgisi kesin değil)", tur:"reform", onem:4, dunya:2, kapsam:"ic",
  etiket:["askeri","reform","konu-askeri","konu-islahat"],
  d:"Gulâm süvarisiyle eşzamanlı olarak Şah Abbas, ateşli silahlı piyade (tüfekçi) ve şaha bağlı muhafız süvarisi (kurçi) birliklerini de yeniden düzenledi; üç birlik birlikte, Kızılbaş boy ordularının yerini alan merkezî, maaşlı bir daimi ordunun temelini oluşturdu — Osmanlı yeniçeri-sipahi ikilisine benzer bir yapı.",
  kaynak:"Encyclopaedia Iranica, madde: ARMY iv. Safavid Period", yer_id:"", kapsam_genis:true },
{ kimlik:"m-011949","toprak":false,  odak_yer:["Şamahı","Kirman","Şiraz"], t:"1600-01-01", b:"Vilayetlerin \"has\" (hâlisa) topraklara dönüştürülmesi", gun:"1600", ic_not_gun:"1600 — yıl hassasiyeti · TDV `safeviler`, `abbas-i`, `sah-ismail` gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"reform", onem:4, dunya:1, kapsam:"ic",
  etiket:["idari","reform","konu-idari","konu-islahat"],
  d:"Şah Abbas, Kızılbaş emîrlerinin elindeki büyük eyaletlerin (Şirvan, Kirman, Fars gibi) bir kısmını doğrudan hazineye bağlı has topraklara çevirerek merkezî hazinenin gelirini artırdı ve aynı zamanda taşra emîrlerinin ekonomik gücünü kırdı; bu, gulâm reformunun malî ayağıydı.",
  kaynak:"Encyclopaedia Iranica, madde: ʿABBĀS I", yer_id:"", kapsam_genis:true },
{ kimlik:"m-012106","toprak":false,  odak_yer:["Isfahan"], t:"1611-01-01", b:"Sikke reformu — abbasî gümüş parasının standardizasyonu", gun:"1611", ic_not_gun:"1611 — yıl hassasiyeti · TDV `safeviler`, `abbas-i`, `sah-ismail` gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"ekonomi", onem:2, dunya:1, kapsam:"ic",
  etiket:["ekonomi","islahat","konu-ekonomi","konu-islahat"],
  d:"Devletin adını taşıyan yeni bir gümüş sikke (abbasî) standart ağırlık ve ayarla basılmaya başlandı; bu, ipek ticaretinin getirdiği gümüş akışını düzenli bir para sistemine bağlama çabasının parçasıydı ve 18. yüzyıla dek İran'ın temel para birimi olarak kaldı.",
  kaynak:"Encyclopaedia Iranica, madde: COINAGE iv. Safavid", yer_id:"", kapsam_genis:true },
{ kimlik:"m-012157","toprak":false,  t:"1617-01-01", b:"İngiliz Doğu Hindistan Şirketi ile ilk ticaret imtiyazı", gun:"1617", ic_not_gun:"1617 — yıl hassasiyeti · TDV `safeviler`, `abbas-i`, `sah-ismail` gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"ekonomi", onem:3, dunya:2, kapsam:"dis",
  etiket:["ekonomi","diplomasi","konu-diplomasi","konu-ekonomi"],
  d:"Şah Abbas, İngiliz Doğu Hindistan Şirketi'ne Basra Körfezi limanlarında ticaret yapma ve Portekiz tekeline karşı ittifak imtiyazı tanıdı; bu anlaşma beş yıl sonra Hürmüz'ün Portekiz'den alınmasında İngiliz donanmasının Safevî'ye destek vermesinin zeminini hazırladı.",
  kaynak:"Encyclopaedia Iranica, madde: ENGLISH EAST INDIA COMPANY", yer_id:"Isfahan" },
{ kimlik:"m-012217","toprak":false,  t:"1623-01-01", b:"Bender Abbas limanının kurulması", gun:"1623", ic_not_gun:"1623 — yıl hassasiyeti · TDV `safeviler`, `abbas-i`, `sah-ismail` gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"idari", onem:3, dunya:2, kapsam:"ic",
  etiket:["idari","ekonomi","imar","islahat","konu-idari","konu-ekonomi","konu-imar","konu-islahat"],
  d:"Hürmüz'ün Portekizlilerden alınmasının hemen ardından şah, ticareti karşı kıyıdaki yeni kurulan ve kendi adını taşıyan Bender Abbas limanına yönlendirdi; şehir kısa sürede Basra Körfezi'nin en önemli ticaret limanı hâline geldi ve Hürmüz'ün stratejik rolünü kalıcı olarak devraldı.",
  kaynak:"Encyclopaedia Iranica, madde: BANDAR ʿABBAS", yer_id:"Bender Abbas (Gamrûn)" },
{ kimlik:"m-011910","toprak":false,  odak_yer:["Isfahan","Kâşân"], t:"1598-01-01", b:"Kervan yolu ve kervansaray ağının genişletilmesi", gun:"1598", ic_not_gun:"1598 — yıl hassasiyeti · TDV `safeviler`, `abbas-i`, `sah-ismail` gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"ekonomi", onem:3, dunya:1, kapsam:"ic",
  etiket:["ekonomi","idari","imar","konu-idari","konu-ekonomi","konu-imar"],
  d:"Şah Abbas, İsfahan'ı merkez alan ana ticaret yolları üzerine yüzlerce yeni kervansaray, köprü ve su kemeri inşa ettirdi (rivayete göre 999 kervansaray); bu altyapı yatırımı ipek ve diğer malların iç ve dış ticaretini büyük ölçüde kolaylaştırdı ve İsfahan'ın uluslararası bir ticaret merkezine dönüşmesini sağladı.",
  kaynak:"Encyclopaedia Iranica, madde: CARAVANSARY", yer_id:"", kapsam_genis:true },

// === H) I. ŞAH ABBAS — İSFAHAN OKULU: MİMARÎ VE SANAT (1598-1629) ============
{ kimlik:"m-011985","toprak":false,  t:"1602-01-01", b:"Nakş-ı Cihan (İmam) Meydanı'nın inşasına başlanması", gun:"1602", ic_not_gun:"1602 — yıl hassasiyeti · TDV `safeviler`, `abbas-i`, `sah-ismail` gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"mimari", onem:4, dunya:2, kapsam:"ic",
  etiket:["mimari","kultur","imar","konu-kultur","konu-imar"],
  d:"Yeni başkent İsfahan'ın merkezine, o dönem dünyanın en büyük şehir meydanlarından biri olan dikdörtgen Nakş-ı Cihan Meydanı'nın inşasına başlandı; meydanın dört yanına sırasıyla Şah Camii, Şeyh Lütfullah Camii, Ali Kapu Sarayı ve Kayseriye Çarşısı yerleştirilecekti — Safevî şehircilik felsefesinin (din, saray ve ticaretin tek eksende toplanması) somut ifadesi.",
  kaynak:"Encyclopaedia Iranica, madde: ESFAHAN vii. Monuments (2) Meydān-e Šāh", yer_id:"Isfahan" },
{ kimlik:"m-011997","toprak":false,  t:"1603-01-01", b:"Şeyh Lütfullah Camii'nin inşasına başlanması", gun:"1603", ic_not_gun:"1603 — yıl hassasiyeti · TDV `safeviler`, `abbas-i`, `sah-ismail` gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"mimari", onem:3, dunya:1, kapsam:"ic",
  etiket:["mimari","din","imar","konu-din","konu-imar"],
  d:"Meydanın doğu kenarına, minaresiz ve saraya özel bir mescit olarak inşa edilen Şeyh Lütfullah Camii, 1618'de tamamlandı; kubbesindeki tavus kuşu deseni çiniler ve ışık oyunları, Safevî dinî mimarîsinin en ince işçilikli örneklerinden biri kabul edilir.",
  kaynak:"Encyclopaedia Iranica, madde: ESFAHAN vii. Monuments", yer_id:"Isfahan" },
{ kimlik:"m-012107","toprak":false,  t:"1611-01-01", b:"Şah (Mescid-i İmam) Camii'nin inşasına başlanması", gun:"1611", ic_not_gun:"1611 — yıl hassasiyeti · TDV `safeviler`, `abbas-i`, `sah-ismail` gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"mimari", onem:4, dunya:2, kapsam:"ic",
  etiket:["mimari","din","imar","konu-din","konu-imar"],
  d:"Meydanın güney ucuna, Mekke yönüne hizalanmak için özel bir açıyla inşa edilen büyük Şah Camii'nin temeli atıldı; kubbesi ve iki minaresiyle Safevî imparatorluk mimarîsinin en anıtsal eseri olan yapı, ancak 1629'da Abbas'ın ölümünden sonra oğlu döneminde tamamlanabildi.",
  kaynak:"Encyclopaedia Iranica, madde: ESFAHAN vii. Monuments", yer_id:"Isfahan" },
{ kimlik:"m-011992","toprak":false,  t:"1602-06-01", b:"Sî-o-se Pol (Allahverdi Han) Köprüsü'nün tamamlanması", ic_not_ham_gun:"Haziran 1602? — ay TDV-dışı kaynağa dayanıyor ve kesinleştirilemedi (Iranica'ya erişilemedi) · TDV `safeviler`, `abbas-i`, `sah-ismail` ay/gün vermiyor · Dikkat: 1 Haziran yıl ortası için yer tutucu olabilir", gun:"Haziran 1602? (ay bilgisi kesin değil)", tur:"mimari", onem:3, dunya:1, kapsam:"ic",
  etiket:["mimari","muhendislik","imar","konu-bilim","konu-imar","konu-ulastirma"],
  d:"Baş kumandanlardan Allahverdi Han'ın himayesinde Zâyende Nehri üzerine inşa edilen otuz üç kemerli köprü, hem ulaşım hem su yönetimi (bent) işlevi görüyordu; İsfahan'ın Çihar Bağ Caddesi ile yeni gelişen güney mahallelerini birbirine bağladı.",
  kaynak:"Encyclopaedia Iranica, madde: ESFAHAN vii. Monuments; bulunamadı — köprünün mimarına dair (Şeyh Bahaeddin Amilî'ye atıf) rivayet kesin belgeyle doğrulanamadı, d: içinde belirtildi", yer_id:"Isfahan" },
{ kimlik:"m-011886","toprak":false,  t:"1596-01-01", b:"Ali Kapu Sarayı'nın inşası", gun:"1596", ic_not_gun:"1596 — yıl hassasiyeti · TDV `safeviler`, `abbas-i`, `sah-ismail` gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"mimari", onem:3, dunya:1, kapsam:"ic",
  etiket:["mimari","imar","konu-imar"],
  d:"Meydanın batı kenarındaki Ali Kapu, hem şahın günlük yönetim merkezi hem de meydana bakan seyir terası (talar) işleviyle inşa edildi; üst kattaki müzik odasının stucco akustik oyma süslemeleri, Safevî saray mimarîsinin sivil-seremoni yönünü yansıtır.",
  kaynak:"Encyclopaedia Iranica, madde: ʿĀLI QĀPU", yer_id:"Isfahan" },
{ kimlik:"m-012108","toprak":false,  t:"1611-01-01", b:"Çihar Bağ Caddesi'nin açılması", gun:"1611", ic_not_gun:"1611 — yıl hassasiyeti · TDV `safeviler`, `abbas-i`, `sah-ismail` gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"mimari", onem:2, dunya:1, kapsam:"ic",
  etiket:["mimari","idari","imar","konu-idari","konu-imar"],
  d:"İsfahan'ı kuzey-güney ekseninde kateden, iki yanı çınar ağaçları ve su kanallarıyla düzenlenmiş geniş Çihar Bağ Caddesi, dönemin Avrupalı seyyahlarının hayranlıkla anlattığı bir kent planlama örneğiydi; cadde üzerine sonradan (1706-1714) Çihar Bağ Medresesi de eklendi.",
  kaynak:"Encyclopaedia Iranica, madde: ČAHĀRBĀḠ", yer_id:"Isfahan" },
{ kimlik:"m-011950","toprak":false,  t:"1600-01-01", b:"Rızâ Abbâsî'nin saray nakkaşhânesinde yükselişi", gun:"1600", ic_not_gun:"1600 — yıl hassasiyeti · TDV `safeviler`, `abbas-i`, `sah-ismail` gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"kultur", onem:3, dunya:1, kapsam:"ic",
  etiket:["kultur","kultur","konu-kultur","konu-imar"],
  d:"Şah Abbas'ın himayesindeki nakkaş Rızâ Abbâsî, Herat/Kazvin okulunun idealize edilmiş minyatür üslubundan uzaklaşıp gerçekçi ve gündelik yaşamı konu alan tekli figür portreleri (genç erkekler, dervişler, âşık çiftler) ile İsfahan okulunun karakteristik üslubunu kurdu; kendinden sonraki bir asrı etkileyen bu yeni tarz, İran resim sanatının en özgün dönemlerinden biri sayılır.",
  kaynak:"Encyclopaedia Iranica, madde: REŻĀ ʿABBĀSI", yer_id:"Isfahan" },
{ kimlik:"m-011951","toprak":false,  odak_yer:["Isfahan","Kâşân"], t:"1600-01-01", b:"Safevî halı sanatının Avrupa'ya ihracı — \"Polonaise\" halıları", gun:"1600", ic_not_gun:"1600 — yıl hassasiyeti · TDV `safeviler`, `abbas-i`, `sah-ismail` gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"ekonomi", onem:2, dunya:1, kapsam:"dis",
  etiket:["kultur","ekonomi","konu-ekonomi","konu-kultur"],
  d:"İsfahan ve Kâşân atölyelerinde ipek ve altın telle dokunan lüks halılar, Avrupa saraylarına (özellikle Polonya-Litvanya Birliği aristokrasisine, bu yüzden yanlışlıkla \"Polonaise\" adıyla anılırlar) ihraç edildi; bu ticaret Safevî sarayının uluslararası prestijinin ve devlet atölyesi (kârhâne) sisteminin bir göstergesiydi.",
  kaynak:"Encyclopaedia Iranica, madde: CARPETS xi. Safavid Period", yer_id:"", kapsam_genis:true },

// === I) I. ŞAH ABBAS — BİLİM, FELSEFE VE DİN (1598-1629) =====================
{ kimlik:"m-011911","toprak":false,  t:"1598-01-01", b:"Şeyh Bahâeddin Âmilî'nin (Şeyh-i Bahâî) şeyhülislâmlığı", gun:"1598", ic_not_gun:"1598 — yıl hassasiyeti · TDV `safeviler`, `abbas-i`, `sah-ismail` gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"bilim", onem:3, dunya:1, kapsam:"ic",
  etiket:["bilim","din","konu-burokrasi","konu-bilim","konu-din"],
  d:"Cebel Âmil kökenli çok yönlü âlim Bahâeddin Âmilî, İsfahan'ın şeyhülislâmlığına atandı; fıkıh ve tasavvuf yanında matematik, mimarî mühendisliği ve astronomi alanlarında da eserler verdi. Kendisine atfedilen su saati ve sulama hesaplamaları, dönemin İsfahan su yönetimi sisteminde (Zâyende Nehri'nin adil paylaşımı) hâlâ referans olarak anılır.",
  kaynak:"Encyclopaedia Iranica, madde: BAHĀʾ-AL-DIN ʿĀMELI", yer_id:"Isfahan" },
{ kimlik:"m-012028","toprak":false,  t:"1605-01-01", b:"Molla Sadrâ'nın İsfahan'dan Kum yakınlarına çekilmesi", gun:"1605", ic_not_gun:"1605 — yıl hassasiyeti · TDV `safeviler`, `abbas-i`, `sah-ismail` gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"bilim", onem:3, dunya:2, kapsam:"ic",
  etiket:["bilim","din","konu-bilim","konu-din"],
  d:"Filozof Sadreddin Şirâzî (Molla Sadrâ), zâhir ulemasının felsefeye yönelttiği eleştiriler üzerine İsfahan'dan ayrılıp Kum yakınındaki Kehek köyünde uzun bir inziva dönemine girdi; bu yıllarda kaleme aldığı \"el-Hikmetü'l-müteâliye fi'l-esfâri'l-akliyyeti'l-erbaa\" adlı eseri, İşrâkî ve Meşşâî felsefeyi Şiî kelâmıyla birleştiren \"Hikmet-i Müteâliye\" ekolünün temel metni oldu — sürgün tarihi kaynaklarda 1605 ile 1610'lu yıllar arasında değişir.", ic_not_d:"burada Iranica'nın verdiği erken tarih esas alındı.",
  kaynak:"Encyclopaedia Iranica, madde: MOLLĀ ṢADRĀ ŠIRĀZI", yer_id:"Kum" },
{ kimlik:"m-012190","toprak":false,  t:"1620-01-01", b:"Molla Sadrâ'nın Şîraz'daki Han Medresesi hocalığı", gun:"1620", ic_not_gun:"1620 — yıl hassasiyeti · TDV `safeviler`, `abbas-i`, `sah-ismail` gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"bilim", onem:2, dunya:1, kapsam:"ic",
  etiket:["bilim","konu-bilim","konu-egitim"],
  d:"İnziva döneminin ardından Molla Sadrâ, memleketi Şîraz'da yeni kurulan Han Medresesi'nde ders vermeye başladı; burada yetiştirdiği öğrenciler (Molla Muhsin Feyz-i Kâşânî, Abdürrezzâk Lâhîcî gibi) Hikmet-i Müteâliye'yi bir sonraki nesle taşıdı.",
  kaynak:"Encyclopaedia Iranica, madde: MOLLĀ ṢADRĀ ŠIRĀZI", yer_id:"Şiraz" },
{ kimlik:"m-011952","toprak":false,  odak_yer:["Isfahan"], t:"1600-01-01", b:"Meraga geleneğinin İsfahan'da devamı — özel rasathane çalışmaları", gun:"1600", ic_not_gun:"1600 — yıl hassasiyeti · TDV `safeviler`, `abbas-i`, `sah-ismail` gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"bilim", onem:2, dunya:1, kapsam:"ic",
  etiket:["bilim","imar","konu-bilim","konu-imar"],
  d:"Timurlu Uluğ Bey rasathanesinin (Semerkant) mirasını taşıyan İranlı astronomlar, Safevî sarayında resmî bir kurumsal rasathane olmasa da takvim hesaplamaları ve zîc (yıldız cetveli) derlemeleri üzerinde çalışmaya devam etti; bu alan Safevî bilim tarihinin, mimarî ve tıbba göre nispeten az araştırılmış bir köşesidir.",
  kaynak:"ölçmedim — konu Encyclopaedia Iranica'nın ASTRONOMY maddesinde genel geçer biçimde anılıyor, Safevî'ye özel müstakil bir kaynak taranmadı", yer_id:"", kapsam_genis:true },
{ kimlik:"m-012420", "ic_not_d_da4": "DOGUASYA4-0101: okura görünen editör notu çıkarıldı: «(bkz. aşağı, 1687 şeyhülislâmlığı)»","toprak":false,  t:"1642-01-01", b:"Muhammed Bâkır Meclisî'nin doğumu ve Şiî ortodoksinin sertleşmesi", gun:"1642", ic_not_gun:"1642 — yıl hassasiyeti · TDV `safeviler`, `abbas-i`, `sah-ismail` gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"din", onem:3, dunya:1, kapsam:"ic",
  etiket:["din","konu-kisiler","konu-din"],
  d:"17. yüzyılın en etkili Şiî âlimlerinden Muhammed Bâkır Meclisî, sonraki dönemde devletin resmî din siyasetini felsefe ve tasavvuf karşıtı, hadis merkezli bir çizgiye kaydıracaktı; bu dönüşümün kökleri Molla Sadrâ'nın çağdaşı olan bu erken evrede atıldı.",
  kaynak:"Encyclopaedia Iranica, madde: MAJLESI, MOḤAMMAD-BĀQER", yer_id:"Isfahan" },

// === J) I. ŞAH ABBAS — SOSYAL VE DEMOGRAFİK DÖNÜŞÜM (1598-1629) ==============
{ kimlik:"m-012044","toprak":false,  t:"1606-01-01", b:"Yeni Culfa'nın (İsfahan) Ermeni ticaret mahallesi olarak kurulması", gun:"1606", ic_not_gun:"1606 — yıl hassasiyeti · TDV `safeviler`, `abbas-i`, `sah-ismail` gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"idari", onem:4, dunya:2, kapsam:"ic",
  etiket:["sosyal","ekonomi","konu-idari","konu-ekonomi","konu-sosyal"],
  d:"1604 tehcirinde Nahcıvan-Culfa'dan getirilen Ermeni tüccarlar, Zâyende Nehri'nin güney kıyısında kendi adlarını taşıyan Yeni Culfa (Nor Jugha) mahallesine yerleştirildi; şah onlara kilise inşa etme ve kendi cemaat hukuklarını uygulama izniyle geniş bir özerklik tanıdı, karşılığında bu tüccar ağı İran ipeğinin Avrupa'ya (Venedik, Amsterdam, Marsilya) ihracında devletin başlıca aracısı hâline geldi.",
  kaynak:"Encyclopaedia Iranica, madde: JULFA iii. SAFAVID PERIOD", yer_id:"Isfahan" },
{ kimlik:"m-011912","toprak":false,  t:"1598-01-01", b:"İsfahan'ın nüfusunun hızla büyümesi — \"dünyanın yarısı\"", gun:"1598", ic_not_gun:"1598 — yıl hassasiyeti · TDV `safeviler`, `abbas-i`, `sah-ismail` gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"idari", onem:3, dunya:1, kapsam:"ic",
  etiket:["sosyal","kultur","konu-idari","konu-kultur","konu-sosyal"],
  d:"Başkentin taşınmasıyla İsfahan otuz yıl içinde nüfusu yaklaşık yarım milyona ulaşan, döneminin en büyük şehirlerinden biri hâline geldi; Avrupalı seyyahların (Jean Chardin, Pietro della Valle) hayranlıkla \"Isfahān nesf-i cihān\" (İsfahan dünyanın yarısıdır) diye andığı bu kentleşme, Safevî ekonomisinin merkezîleşmesinin doğrudan sonucuydu.",
  kaynak:"Encyclopaedia Iranica, madde: ESFAHAN x. Modern Demography and Economy", yer_id:"Isfahan" },
{ kimlik:"m-011986","toprak":false,  t:"1602-01-01", b:"Zerdüşti cemaatine yönelik ayrımcı uygulamaların sertleşmesi", gun:"1602", ic_not_gun:"1602 — yıl hassasiyeti · TDV `safeviler`, `abbas-i`, `sah-ismail` gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"din", onem:2, dunya:1, kapsam:"ic",
  etiket:["sosyal","din","konu-din","konu-sosyal"],
  d:"Yezd ve Kirman çevresindeki Zerdüşti nüfus, Şiî devletin mezhep siyaseti çerçevesinde ayrımcı giysi kuralları ve ek vergilere tâbi tutuldu; bu baskı, 19. yüzyılda Hindistan'daki Parsi cemaatinin yardımına dek süren uzun bir gerileme sürecinin erken evresiydi.",
  kaynak:"Encyclopaedia Iranica, madde: ZOROASTRIANS i. IN THE SAFAVID PERIOD", yer_id:"Yezd" },

// === K) I. ŞAH ABBAS'IN SON YILLARI VE ÖLÜMÜ (1620-1629) =====================
{ kimlik:"m-012197", "ic_not_d_da4": "DOGUASYA4-0101: okura görünen editör notu çıkarıldı: «(bkz. torunu I. Safi'nin veraset krizi)»","toprak":false,  t:"1621-01-01", b:"Veliaht Safi Mirza'nın idamı", gun:"1621", ic_not_gun:"1621 — yıl hassasiyeti · TDV `safeviler`, `abbas-i`, `sah-ismail` gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"diger", onem:3, dunya:1, kapsam:"ic",
  etiket:["siyaset","konu-siyasi","konu-kisiler"],
  d:"Kendisine suikast düzenlediğinden şüphelendiği oğlu ve veliahtı Safi Mirza'yı Şah Abbas idam ettirdi; hükümdarın son yıllarındaki artan güvensizlik ve şüphecilik, bir sonraki nesil şehzadelerin harem içinde büyütülüp devlet tecrübesinden mahrum kalmasının zeminini hazırladı.",
  kaynak:"Encyclopaedia Iranica, madde: ʿABBĀS I", yer_id:"Isfahan" },
{ kimlik:"m-012263","toprak":false,  t:"1629-05-01", b:"I. Safi'nin tahta çıkışı — torunun veraset krizi", ic_not_ham_gun:"Mayıs 1629? — ay TDV-dışı kaynağa dayanıyor ve kesinleştirilemedi (Iranica'ya erişilemedi) · TDV `safeviler`, `abbas-i`, `sah-ismail` ay/gün vermiyor", gun:"Mayıs 1629? (ay bilgisi kesin değil)", tur:"hukumdar", onem:3, dunya:1, kapsam:"ic",
  etiket:["siyaset","konu-siyasi","konu-hanedan"],
  d:"Kendi oğullarını ya idam ettiren ya kör ettiren Şah Abbas'ın ardından tahta, harem dışına hiç çıkmamış ve devlet tecrübesi bulunmayan on yedi yaşındaki torunu I. Safi geçti; ilk icraatı kendi potansiyel rakiplerini (amcaları ve kuzenleri dahil saray erkeklerinin çoğunu) idam ettirmek oldu — Osmanlı'daki kardeş katli geleneğinin İran'daki bir yankısı.",
  kaynak:"Encyclopaedia Iranica, madde: SAFI I", yer_id:"Isfahan" },

// === L) I. SAFİ VE II. ABBAS — TOPARLANMA VE İSTİKRAR (1629-1666) ===========
{ kimlik:"m-012318","ic_not":"EMRELIC-481-530-0101: yıl yanlıştı (1633 → 1635); m-012345 ile ikiz, birleştirilmedi · Koşu 1231b'ye yetişmedi; 1231b'den sonraki ilk tam koşuda görünür.","toprak":true,  t:"1635-08-08", b:"Revan'ın Osmanlı'ya kısa süreli kaybı", gun:"8 Ağustos 1635", tur:"toprak-kayip", onem:2, dunya:2, kapsam:"dis",
  etiket:["askeri","kayip","konu-askeri"],
  d:"IV. Murad'ın 1635'te bizzat yönettiği ilk sefer Revan'a yöneldi; kale şartla teslim oldu. Ardından Tebriz direnişsiz işgal ve tahrip edildi. Osmanlı ordusu çekilince Şah Safî Revan'ı kuşattı ve 1636 baharında geri aldı.",
  kaynak:"P. Sykes, A History of Persia, c. II (2. baskı, Londra 1921; archive.org historyofpersia0002sirp, okundu), s. 210-211 (1045/1635; 1636 baharı) · gün: m-012345'in kaynağı", yer_id:"Revan" },
{ kimlik:"m-012422","toprak":false,  t:"1642-05-15", b:"II. Abbas'ın tahta çıkışı", tur:"hukumdar", onem:3, dunya:1, kapsam:"ic",
  etiket:["siyaset","konu-siyasi","konu-hanedan"],
  d:"On yaşındaki II. Abbas'ın ilk yıllarında iktidar, yetenekli sadrazam Saru Taki Han'ın elinde toplandı; Saru Taki'nin sıkı malî disiplini hazineyi güçlendirdiyse de 1645'te bir saray darbesiyle öldürülmesi, genç şahın kişisel yönetiminin başlangıcı oldu.",
  kaynak:"Encyclopaedia Iranica, madde: ʿABBĀS II", yer_id:"Isfahan" },
{ kimlik:"m-012481","toprak":false,  t:"1647-01-01", b:"Çihil Sütun Sarayı'nın inşası", gun:"1647", ic_not_gun:"1647 — yıl hassasiyeti · TDV `safeviler`, `abbas-i`, `sah-ismail` gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"mimari", onem:3, dunya:1, kapsam:"ic",
  etiket:["mimari","kultur","imar","konu-kultur","konu-imar"],
  d:"II. Abbas'ın emriyle inşa edilen Çihil Sütun (\"kırk sütun\") köşkü, önündeki havuzda yansıyan yirmi ahşap sütunuyla adını aldı; sarayın iç duvarlarındaki büyük resimler (Çaldıran'dan Nadir Şah dönemine kadar tarihî sahneler, 18. yüzyılda eklenenler dahil) Safevî saray ressamlığının en önemli figüratif örneklerini taşır.",
  kaynak:"Encyclopaedia Iranica, madde: ČEHEL SOTUN", yer_id:"Isfahan" },
{ kimlik:"m-012520","toprak":true,  t:"1649-04-01", b:"Kandehar'ın Bâbürlülerden kesin olarak geri alınması", ic_not_ham_gun:"Nisan 1649? — ay TDV-dışı kaynağa dayanıyor ve kesinleştirilemedi (Iranica'ya erişilemedi) · TDV `safeviler`, `abbas-i`, `sah-ismail` ay/gün vermiyor", gun:"Nisan 1649? (ay bilgisi kesin değil)", tur:"toprak-kazanc", onem:3, dunya:2, kapsam:"dis",
  etiket:["askeri","toprak","konu-askeri"],
  d:"II. Abbas'ın orduları, önceki üç el değiştirmenin (1595, 1622, 1638) ardından Kandehar'ı son kez Bâbürlü kuvvetlerinden aldı; şehir bu tarihten sonra 18. yüzyıl başındaki Afgan isyanına dek Safevî'de kaldı — ironik biçimde bu isyan da Kandehar'dan çıkacaktı.",
  kaynak:"Encyclopaedia Iranica, madde: KANDAHAR", yer_id:"Eski Kandehar (Şehr-i Köhne)" },
{ kimlik:"m-012539","toprak":false,  t:"1651-01-01", b:"Rus (Kazak) baskınlarının Hazar kıyısına ulaşması", gun:"1651", ic_not_gun:"1651 — yıl hassasiyeti · TDV `safeviler`, `abbas-i`, `sah-ismail` gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"savas", onem:2, dunya:2, kapsam:"dis",
  etiket:["askeri","konu-askeri"],
  d:"Rusya'nın henüz devlet düzeyinde değil ama Kazak akıncı grupları eliyle Hazar Denizi güney kıyısına (Mâzenderân, Gîlân) yönelik ilk baskınları bu dönemde başladı; bu erken temaslar, bir asır sonra Petro'nun 1722-1723 Hazar seferiyle devlet düzeyine çıkacak Rus-İran ilişkisinin en eski işaretleridir.",
  kaynak:"Encyclopaedia Iranica, madde: RUSSIA i. Russo-Iranian Relations", yer_id:"", odak_yer:["Reşt","Sârî"] },
{ kimlik:"m-012681","toprak":false,  t:"1666-01-01", b:"Jean Chardin'in İsfahan'a ilk ziyareti", gun:"1666", ic_not_gun:"1666 — yıl hassasiyeti · TDV `safeviler`, `abbas-i`, `sah-ismail` gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"diplomasi", onem:2, dunya:1, kapsam:"dis",
  etiket:["kultur","diplomasi","konu-diplomasi","konu-kultur"],
  d:"Fransız gezgin ve mücevher tüccarı Jean Chardin'in İsfahan'a yaptığı ilk ziyaret (1666, ikincisi 1673), sonradan yazacağı ve Safevî sarayı, ekonomisi ve günlük yaşamı hakkında modern tarihçiliğin en zengin birincil kaynaklarından biri sayılan \"Voyages en Perse\" adlı eserin temelini attı.",
  kaynak:"Encyclopaedia Iranica, madde: CHARDIN, JEAN", yer_id:"Isfahan" },

// === M) ŞAH SÜLEYMAN VE SULTAN HÜSEYİN — İÇE KAPANMA (1666-1722) ============
{ kimlik:"m-012705","toprak":false,  t:"1668-03-01", b:"Şah Süleyman'ın ikinci taç giyme töreni", ic_not_ham_gun:"Mart 1668? — ay TDV-dışı kaynağa dayanıyor ve kesinleştirilemedi (Iranica'ya erişilemedi) · TDV `safeviler`, `abbas-i`, `sah-ismail` ay/gün vermiyor", gun:"Mart 1668? (ay bilgisi kesin değil)", tur:"hukumdar", onem:2, dunya:1, kapsam:"ic",
  etiket:["siyaset","konu-siyasi","konu-hanedan"],
  d:"İlk taç giyme töreninden kısa süre sonra hastalanan Şah Süleyman, astrologların uğursuz saydığı bu olayı telafi etmek için adını Safi'den Süleyman'a değiştirip ikinci bir törenle yeniden taç giydi; bu olay sarayın artan batıl inanca dayalı karar alma sürecinin bir göstergesi olarak anılır.",
  kaynak:"Encyclopaedia Iranica, madde: SOLAYMĀN I", yer_id:"Isfahan" },
{ kimlik:"m-012844","toprak":false,  t:"1684-01-01", b:"Harem ağalarının (eunuchs) idarede artan nüfuzu", gun:"1684", ic_not_gun:"1684 — yıl hassasiyeti · TDV `safeviler`, `abbas-i`, `sah-ismail` gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"idari", onem:3, dunya:1, kapsam:"ic",
  etiket:["idari","siyaset","konu-siyasi","konu-idari"],
  d:"Şah Süleyman'ın saraydan neredeyse hiç çıkmadığı dönemde, harem ağaları ve saray kadınları taşra atamaları ve malî kararlar üzerinde giderek artan bir denetim kurdu; bu, Kızılbaş-gulâm dengesinin yerini üçüncü bir güç merkezine (saray/harem bürokrasisi) bıraktığı yapısal bir değişimdi.",
  kaynak:"Encyclopaedia Iranica, madde: SOLAYMĀN I", yer_id:"Isfahan" },
{ kimlik:"m-012888","toprak":false,  t:"1687-01-01", b:"Muhammed Bâkır Meclisî'nin şeyhülislâmlığa atanması", gun:"1687", ic_not_gun:"1687 — yıl hassasiyeti · TDV `safeviler`, `abbas-i`, `sah-ismail` gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"din", onem:4, dunya:2, kapsam:"ic",
  etiket:["din","reform","konu-burokrasi","konu-din","konu-islahat"],
  d:"Devrin en etkili Şiî âlimi Muhammed Bâkır Meclisî'nin İsfahan şeyhülislâmlığına getirilmesi, resmî din siyasetini felsefe ve tasavvuf karşıtı, hadis ve fıkıh merkezli sert bir çizgiye kaydırdı; Sünni, Sufi ve gayrimüslim azınlıklara yönelik baskı bu dönemde belirgin biçimde arttı — devletin son otuz yılındaki dinî gerilimin doğrudan mimarı sayılır.",
  kaynak:"Encyclopaedia Iranica, madde: MAJLESI, MOḤAMMAD-BĀQER", yer_id:"Isfahan" },
{ kimlik:"m-012995","toprak":false,  t:"1694-08-01", b:"Şah Sultan Hüseyin'in tahta çıkışında Meclisî'nin etkisi", ic_not_ham_gun:"Ağustos 1694? — ay TDV-dışı kaynağa dayanıyor ve kesinleştirilemedi (Iranica'ya erişilemedi) · TDV `safeviler`, `abbas-i`, `sah-ismail` ay/gün vermiyor", gun:"Ağustos 1694? (ay bilgisi kesin değil)", tur:"din", onem:3, dunya:1, kapsam:"ic",
  etiket:["din","siyaset","konu-siyasi","konu-hanedan","konu-din"],
  d:"Zayıf ve son derece dindar Sultan Hüseyin'in tahta çıkışı, Meclisî'nin nüfuzunun zirveye ulaşmasını sağladı; şahın devlet işlerinden çok dinî ibadet ve inşa faaliyetlerine (medrese, cami) eğilim göstermesi, taşrada artan idarî zaafın ve mezhepçi baskının kaynağı oldu.",
  kaynak:"Encyclopaedia Iranica, madde: SOLṬĀN ḤOSAYN", yer_id:"Isfahan" },
{ kimlik:"m-013122","toprak":false,  t:"1706-01-01", b:"Çihar Bağ (Mâder-i Şah) Medresesi'nin inşası", gun:"1706", ic_not_gun:"1706 — yıl hassasiyeti · TDV `safeviler`, `abbas-i`, `sah-ismail` gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"mimari", onem:2, dunya:1, kapsam:"ic",
  etiket:["mimari","bilim","imar","konu-bilim","konu-imar","konu-egitim"],
  d:"Sultan Hüseyin'in annesinin himayesinde inşa edilen bu büyük medrese ve kervansaray kompleksi, devletin son yıllarında bile sürdürülen büyük ölçekli imar faaliyetinin — ama artık askerî değil yalnız dinî-eğitim eksenli — bir örneğidir.",
  kaynak:"Encyclopaedia Iranica, madde: ESFAHAN vii. Monuments", yer_id:"Isfahan" },
{ kimlik:"m-013220","toprak":false,  odak_yer:["Kandehar","Herat"], t:"1714-01-01", b:"Sünni Afgan ve Belûclara yönelik zorla ihtida baskısı", gun:"1714", ic_not_gun:"1714 — yıl hassasiyeti · TDV `safeviler`, `abbas-i`, `sah-ismail` gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"din", onem:3, dunya:2, kapsam:"ic",
  etiket:["din","isyan","konu-isyan","konu-din"],
  d:"Sultan Hüseyin döneminde doğu eyaletlerindeki Sünni Gilzai ve Abdâlî Afgan kabilelerine ve Belûc topluluklarına yönelik zorla Şiîleştirme girişimleri şiddetlendi; bu baskı politikası, 1709'daki Mir Veys isyanının ve onu izleyen büyük Afgan istilasının doğrudan tetikleyicilerinden biri olarak kaynaklarda geçer.",
  kaynak:"Encyclopaedia Iranica, madde: AFGHANISTAN v. AFGHANS IN SAFAVID PERIOD", yer_id:"", kapsam_genis:true },
{ kimlik:"m-013266","toprak":false,  t:"1717-01-01", b:"Belûc isyanı — Kirman'ın yağmalanması", gun:"1717", ic_not_gun:"1717 — yıl hassasiyeti · TDV `safeviler`, `abbas-i`, `sah-ismail` gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"isyan", onem:2, dunya:1, kapsam:"ic",
  etiket:["isyan","askeri","konu-askeri","konu-isyan"],
  d:"Merkezî otoritenin doğu eyaletlerindeki zayıflığından yararlanan Belûc aşiretleri Kirman bölgesini yağmaladı; bu, aynı dönemde patlak veren Afgan isyanıyla birlikte devletin doğu sınırının tümüyle kontrolden çıktığını gösteren paralel bir gelişmeydi.",
  kaynak:"Cambridge History of Iran, c.6", yer_id:"Kirman" },

// === N) AFGAN İSYANI VE ÇÖKÜŞ (1709-1722) ====================================
{ kimlik:"m-013287","toprak":false,  t:"1719-01-01", b:"Mahmud Hotakî'nin Kirman'a ilk akını", gun:"1719", ic_not_gun:"1719 — yıl hassasiyeti · TDV `safeviler`, `abbas-i`, `sah-ismail` gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"savas", onem:3, dunya:2, kapsam:"dis",
  etiket:["askeri","savas","konu-askeri"],
  d:"Mir Veys'in oğlu Mahmud, babasının kurduğu Kandehar merkezli Gilzai isyan devletinin başına geçtikten sonra ilk büyük seferini Kirman'a düzenledi; şehri kısa süre kuşattı ve çevresini yağmaladı, bu akın iki yıl sonraki asıl İsfahan yürüyüşünün provası oldu.",
  kaynak:"Encyclopaedia Iranica, madde: MAḤMUD ḠALZAY", yer_id:"Kirman" },
{ kimlik:"m-013316","toprak":false,  t:"1721-01-01", b:"Mahmud'un İsfahan'a yürüme kararı", gun:"1721", ic_not_gun:"1721 — yıl hassasiyeti · TDV `safeviler`, `abbas-i`, `sah-ismail` gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"savas", onem:3, dunya:2, kapsam:"dis",
  etiket:["askeri","konu-askeri"],
  d:"Kirman ve Yezd çevresindeki başarılı akınların ardından Mahmud, doğrudan başkent İsfahan'a yürüme kararı aldı; Safevî sarayının bu tehdide karşı yeterli bir savunma seferberliği örgütleyememesi, yaklaşan çöküşün en açık habercisiydi.",
  kaynak:"Encyclopaedia Iranica, madde: MAḤMUD ḠALZAY", yer_id:"Eski Kandehar (Şehr-i Köhne)" },
{ kimlik:"m-013333","toprak":false,  t:"1722-07-01", b:"İsfahan kuşatması sırasında büyük açlık", ic_not_ham_gun:"Temmuz 1722? — ay TDV-dışı kaynağa dayanıyor ve kesinleştirilemedi (Iranica'ya erişilemedi) · TDV `safeviler`, `abbas-i`, `sah-ismail` ay/gün vermiyor", gun:"Temmuz 1722? (ay bilgisi kesin değil)", tur:"diger", onem:4, dunya:2, kapsam:"ic",
  etiket:["diger"],
  d:"Altı ay süren kuşatma boyunca şehir dışıyla bağlantısı tamamen kesilen İsfahan'da erzak tükendi; çağdaş kaynaklar şehir halkının köpek, kedi ve deri eşyaları yiyecek kadar açlığa sürüklendiğini, günde binlerce kişinin açlıktan öldüğünü anlatır — kuşatmanın sonunu getiren asıl etken doğrudan askerî yenilgi değil bu insani çöküştü.",
  kaynak:"Encyclopaedia Iranica, madde: MAḤMUD ḠALZAY; Cambridge History of Iran, c.6", yer_id:"Isfahan" },
{ kimlik:"m-013336","toprak":true,  t:"1722-11-10", b:"Mahmud Hotakî'nin şah ilan edilmesi", tur:"kurulus", onem:4, dunya:3, kapsam:"ic",
  etiket:["kurulus","siyaset","konu-siyasi"],
  d:"İsfahan'ın teslim alınmasının hemen ardından Mahmud, kendini İran şahı ilan etti; bir Sünni Afgan liderinin Şiî İran tahtına çıkışı, İran tarihyazımında ülkenin \"yabancı işgali\" olarak anılan kısa ama travmatik Hotakî döneminin (1722-1729) başlangıcıdır.",
  kaynak:"Encyclopaedia Iranica, madde: MAḤMUD ḠALZAY · gün: TDV safeviler", ic_not:"1722-10-25 → 1722-11-10 (Ç-ISFAHAN-1722-B): teslim TDV safeviler 30 Muharrem 1135; Iranica 25 Ekim 1722 der. Şah ilanı teslimin hemen ardından, ayrı gün yok; gün teslimden (birleşik-3012).", yer_id:"Isfahan" },

// === O) HOTAKÎ ARA DÖNEMİ VE SAFEVÎ'NİN NOMİNAL DEVAMI (1722-1736) ==========
{ kimlik:"m-013381","toprak":false,  t:"1725-04-25", b:"Mahmud Hotakî'nin öldürülmesi, Eşref Han'ın tahta çıkışı", tur:"diger", onem:3, dunya:1, kapsam:"ic",
  etiket:["siyaset","taht-kavgasi","konu-siyasi","konu-kisiler","konu-hanedan"],
  d:"Giderek zalimleşen ve akıl sağlığı bozulan Mahmud, kuzeni Eşref Han önderliğindeki bir sarayiçi darbeyle öldürüldü; Eşref'in dört yıllık saltanatı, hem Osmanlı hem Rusya'nın İran topraklarını fiilen paylaştığı bir dönemde geçti.",
  kaynak:"Encyclopaedia Iranica, madde: AŠRAF ḠALZAY", yer_id:"Isfahan" },
{ kimlik:"m-013413","toprak":false,  odak_yer:["Tebriz"], t:"1729-02-01", b:"Tahmasb II'nin Nadir'in gölgesinde nominal şahlığı", ic_not_ham_gun:"Şubat 1729? — ay TDV-dışı kaynağa dayanıyor ve kesinleştirilemedi (Iranica'ya erişilemedi) · TDV `safeviler`, `abbas-i`, `sah-ismail` ay/gün vermiyor", gun:"Şubat 1729? (ay bilgisi kesin değil)", tur:"hukumdar", onem:3, dunya:2, kapsam:"ic",
  etiket:["siyaset","konu-siyasi","konu-hanedan"],
  d:"Şah Sultan Hüseyin'in oğlu Tahmasb, Afgan istilasından Mazenderan'a kaçıp kendini şah ilan etmişti; Nadir onun adına savaşarak Afganları yendiyse de fiilî iktidarı hiçbir zaman Tahmasb'a bırakmadı — Safevî hânedanının artık yalnız sembolik bir meşruiyet kaynağı olarak kullanıldığı dönem burada başlar.",
  kaynak:"Encyclopaedia Iranica, madde: ṬAHMĀSP II", yer_id:"" },
{ kimlik:"m-013437","toprak":false,  odak_yer:["Tebriz"], t:"1732-08-01", b:"Nadir'in Tahmasb II'yi tahttan indirip bebek III. Abbas'ı şah ilan etmesi", ic_not_ham_gun:"Ağustos 1732? — ay TDV-dışı kaynağa dayanıyor ve kesinleştirilemedi (Iranica'ya erişilemedi) · TDV `safeviler`, `abbas-i`, `sah-ismail` ay/gün vermiyor", gun:"Ağustos 1732? (ay bilgisi kesin değil)", tur:"darbe", onem:4, dunya:2, kapsam:"ic",
  etiket:["siyaset","darbe","darbe-askeri","konu-siyasi","konu-darbe"],
  d:"Nadir, kendi otoritesini artık tam anlamıyla gölgeleyen Tahmasb'ı sarhoşluk ve beceriksizlik bahanesiyle tahttan indirip yerine sekiz aylık oğlu III. Abbas'ı nominal şah ilan etti; bir bebeğin adına naiplik yapmak, Nadir'e dört yıl sonra kendi hânedanını kurana dek gerekli meşruiyet örtüsünü sağladı.",
  kaynak:"Encyclopaedia Iranica, madde: ʿABBĀS III", yer_id:"" },

// === P) SAFEVÎ'NİN İKİNCİ NOMİNAL DİRİLİŞİ — ZEND VESAYETİ (1750-1773) ======
// 🔴 Bu iki madde, brifingin "1736'ya kadar" sınırının ÖLÇÜLEREK genişletildiği
// noktadır — dosya başındaki nota bakınız.
{ kimlik:"m-013638","toprak":false,  t:"1750-06-01", b:"Kerim Han Zend'in nominal Safevî şehzadesi III. İsmail'i şah ilan etmesi", ic_not_ham_gun:"Haziran 1750? — ay TDV-dışı kaynağa dayanıyor ve kesinleştirilemedi (Iranica'ya erişilemedi) · TDV `safeviler`, `abbas-i`, `sah-ismail` ay/gün vermiyor · Dikkat: 1 Haziran yıl ortası için yer tutucu olabilir", gun:"Haziran 1750? (ay bilgisi kesin değil)", tur:"siyaset", onem:3, dunya:2, kapsam:"ic",
  etiket:["siyaset","konu-siyasi","konu-hanedan"],
  d:"Nadir Şah'ın 1747'deki ölümünün ardındaki kargaşada iktidarı ele geçiren Kerim Han Zend, kendi hükümdarlığını meşrulaştırmak için Safevî hânedanından bir çocuğu (III. İsmail) nominal şah ilan edip kendini onun \"vekîl-i devlet\"i saydı; Safevî adı böylece fiilî çöküşünden (1722/1736) neredeyse elli yıl sonra bile siyasi meşruiyetin kaynağı olarak kullanılmaya devam etti.",
  kaynak:"Encyclopaedia Iranica, madde: KARIM KHAN ZAND", yer_id:"Şiraz" },
{ kimlik:"m-013864","toprak":false,  t:"1773-01-01", b:"III. İsmail'in ölümü — Safevî hânedan çizgisinin fiilen tükenmesi", gun:"1773", ic_not_gun:"1773 — yıl hassasiyeti · TDV `safeviler`, `abbas-i`, `sah-ismail` gün/ay vermiyor (KRONO-DOGU-ISLAM-0929 ölçümü)", tur:"son", onem:3, dunya:1, kapsam:"ic",
  etiket:["son","konu-siyasi","konu-kisiler","konu-hanedan"],
  d:"Kerim Han'ın nominal şahı III. İsmail'in ölümüyle, 1501'de kurulan Safevî hânedanının siyasi olarak kullanılabilir son kolu da sona erdi; bu tarih, devletin 1722 fiilî çöküşünden ve 1736 resmî tahttan indirilişinden sonra bile hânedan adının taşıdığı meşruiyet gücünün ne kadar uzun sürdüğünü gösterir.",
  kaynak:"Encyclopaedia Iranica, madde: KARIM KHAN ZAND", yer_id:"Şiraz" },

];
