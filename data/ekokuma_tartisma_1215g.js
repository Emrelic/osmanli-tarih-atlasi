// ============================================================================
// EK OKUMA — TARTIŞMA MESELELERİ, 4. PARTİ (Osmanlı 3 kart + Akdeniz hattı) · UMIT 15 Aralık 2026
// ============================================================================
// Koordinatör isteği (1215g): (1) Tanzimat / Kanûn-ı Esâsî / Arap İsyanı (3 kart, okunmuş notlardan);
// (2) Akdeniz hattı: Venedik, Ceneviz, Mısır, Papalık (devlet başına en çok 3 kart; aday TSV:
//     denetim/TARTISMA-AKDENIZ-ADAY-1215.tsv).
// 🔴 AD ALANI: yalnız window.EKOKUMA_TARTISMA_1215G. Tür "tartisma-meselesi" (KASA kaydı gerek; bu dal
//    js/app.js ve index.html'e dokunmadı). Hepsi yayin_adayi:false.
// ============================================================================
window.EKOKUMA_TARTISMA_1215G = [
{
  id: "tartisma-tanzimat-fermani-amaci", tur: "tartisma-meselesi", yayin_adayi: false,
  baslik: "Gülhane Hatt-ı Hümâyunu: Batı baskısı mı, Reşid Paşa'nın bürokrasi projesi mi?",
  olay: ["1839-11-03|Tanzimat Fermanı"],
  kisa: "Tanzimat Fermanı'nın amacı Belleten'in aynı sayısındaki iki makalede 'Batı etkisi' ile 'bürokratik merkezileşme' vurgularıyla ayrışır.",
  metin: "Karal (1964), fermanın hem Osmanlı hem Batı kamuoyuna seslendiğini, Reşid Paşa'nın Batı kamuoyuna dönük propaganda yaptığını, II. Mahmud'un ölümünden sonra ilan için Batı desteğine ihtiyaç duyulduğunu yazar; fermanın dışarıdan dayatma mı yalnız Reşid Paşa'nın eseri mi olduğuna karar vermez, iç baskı ile Batı etkisini birlikte anar. İnalcık (1964) ise fermanı merkeziyetçi bürokrasinin (Babıâli kalemiyesi, Batı'da elçilik yapmış bürokratlar) idarî yetkileri ele geçirmesi olarak okur; Reşid Paşa ayanı ve ulemayı engel görür, amaç padişah yetkilerini fiilen bürokrasiye devretmek ve devleti güçlendirmektir; can-mal-namus güvenliği ve kanun önünde eşitlik bu pratik hedeflere hizmet eder. Fermanın okunduğu gün iki makalede ve Çadırcı'da 3 Kasım 1839'dur.",
  kesinlik: "tartismali",
  kaynak: "Okundu (belleten.gov.tr sayfası WebFetch özetiyle; PDF'ten doğrulanmadı, OCR hatası olabilir): E. Z. Karal, Gülhane Hatt-ı Hümâyununda Batının Etkisi, Belleten 28/112, Ekim 1964, s.581-601 (belleten.gov.tr/tam-metin/3192/tur); H. İnalcık, Sened-i İttifak ve Gülhane Hatt-ı Hümâyunu, Belleten 28/112, 1964, s.603-622 (belleten.gov.tr/tam-metin/3193/tur). Tarih için ayrıca M. Çadırcı, Tanzimat Döneminde Türkiye'de Yönetim (1839-1856), Belleten 52/203, 1988, s.601-626 (belleten.gov.tr/tam-metin/2035/tur).",
  ic_not: "duygu: şaşkınlık, tartışmalı. Atlas m-015294 t 1839-11-03 Karal, İnalcık (Şaban 1255 / 3 Kasım 1839 Pazar'a eşler) ve Çadırcı ile UYUMLU. ZAYIF BAĞIMSIZLIK: iki makale aynı sayıda, aynı gün yayımlanmış; birbirine atıf yapıp yapmadıkları kontrol edilmedi. 1964 Belleten'inin Tanzimat = modernleşme/merkezileşme paradigmasında olduğu not edilir; yeni araştırma okunmadı. İnalcık'ta II. Mahmud'un ölümü 19 Rebiülevvel 1255 / 2 Haziran 1839 (atlasa bu kartta dokunulmadı). ÇİFT TEYİT (UMIT 16.12.2026, Gülhane Hatt-ı Hümayunu'nun 3 Kasım 1839'da Gülhane Parkı'nda Mustafa Reşid Paşa tarafından yerli-yabancı konuklar huzurunda okunması): Karal (Belleten 28/112, 1964) + İnalcık (Belleten 28/112, 1964) + Çadırcı (Belleten 52/203, 1988) + Malara ve Seyitdanlıoğlu, DTCF Dergisi 64/2 (2024) s.1590-1606. Fermanın amacına dair Karal-İnalcık ayrımı bu kaynakta sınanmadı."
},
{
  id: "tartisma-meclisin-tatili-1878", tur: "tartisma-meselesi",
  teyit: "TDV-disi tam metin okundu (curl+pdftotext, 16.12): Gazel: 13 Subat 1878, 96 mebus, 29 oturum, 31 Ocak, mazbata; Kiziltan: 13 Subat, tatil/askiya alma, 23 Aralik 1876, 13 Aralik 1877.",
  baslik: "1878'de Meclis tatil mi edildi, feshedildi mi, Kanûn-ı Esâsî askıya mı alındı?",
  olay: ["1878-02-13|II. Abdülhamid'in Meclis-i Meb'ûsan'ı süresiz tatil etmesi", "1876-12-23|Kanûn-ı Esâsî — I. Meşrutiyet"],
  kisa: "13 Şubat 1878'de Meclis-i Meb'ûsan'ın kapatılması hukuken 'tatil', siyaseten 'anayasanın askıya alınması' olarak adlandırılır.",
  metin: "Gazel (2022), fesih hakkının parlamenter özüne uygun işletilmediğini, 96 mebuslu ikinci Meclis'in 29 oturum sonra 13 Şubat 1878'de irade ile tatil edildiğini yazar; aynı gün Meclis-i Vükelâ mazbatası Kanûn-ı Esâsî gereği toplantı süresini uzatma ve kısaltmanın padişah yetkisinde olduğunu, olağanüstü durumun (Rus savaşı, İstanbul'a Rus tehdidi, 31 Ocak 1878 barışı) Âyân ve Meb'ûsan'ın tatilini gerektirdiğini belirtir. Kızıltan (2006) ise padişahın Kanûn-ı Esâsî'nin tanıdığı yetkiye dayanarak Meclis'i süresiz tatil edip 'anayasayı askıya aldığını' yazar. Fark kavramdadır: Gazel hukukî biçimi (tatil/fesih), Kızıltan siyasî sonucu vurgular. İki kaynakta da Kanûn-ı Esâsî 23 Aralık 1876, ikinci Meclis'in açılışı 13 Aralık 1877, tatil 13 Şubat 1878'dir.",
  kesinlik: "tartismali",
  kaynak: "Okundu: A. A. Gazel, Osmanlı Devleti'nde Parlamento Fesihleri (1877-1920), Çağdaş Türkiye Tarihi Araştırmaları Dergisi 18/35, Bahar 2022, s.67-101 (ctad.hacettepe.edu.tr/18_35/3.pdf; tam metin); Y. Kızıltan, I. Meşrutiyetin İlanı ve İlk Osmanlı Meclis-i Mebusanı, Gazi Eğitim Fakültesi Dergisi 26/1, 2006, s.251-272 (dergipark.org.tr/en/download/article-file/77224; tam metin). Okunamadı: Aksin 1986 (HÜEFD 4/1), TDV (403), '14 Şubat' diyen bir DergiPark makalesi (258089).",
  ic_not: "duygu: öfke, tartışmalı. Atlas m-016146 t 1878-02-13 ve m-016104 1876-12-23 iki kaynakla UYUMLU (çift teyit). Başka bir DergiPark makalesinde geçen '14 Şubat' okunmadı; Gazel'e göre mebuslar ertesi gün haberdar oldu. İki yazar Cumhuriyet dönemi akademik, Abdülhamid eleştirisi hafif. hizli yol 16.12: EMRELIC tam metin sinamasi uyusur (denetim/HIZLI-YOL-SONUC-EMRELIC-1216.tsv)."
},
{
  id: "tartisma-arap-isyani-hasimiler-1916", tur: "tartisma-meselesi", yayin_adayi: false,
  baslik: "Şerif Hüseyin isyanı: Arap milliyetçiliği mi, Haşimî iktidar mücadelesi mi?",
  olay: ["1916-06-10|Şerif Hüseyin isyanı"],
  kisa: "Okunan iki makale 1916 Hicaz isyanını Arap milliyetçiliğine değil Haşimîlerin iktidar mücadelesine bağlar; karşıt Arap tarihyazımı okunmadı.",
  metin: "Akçakaya ve Aydoğan (2022), Osmanlı arşiv ve hatıra kaynaklarına (Cemal Paşa, Fahreddin Paşa) dayanarak Hicaz isyanını ayrıcalıklarını ve özerkliklerini tehdit altında gören Haşimîler ile merkezî devlet kurmak isteyen Osmanlılar arasındaki güç çatışmasına bağlar; Hüseyin'i isyana iten temel saik Arap milliyetçiliği değil, Arap krallığı ve halifelik hedefi ile İngiliz desteğidir; isyan geniş Arap desteği bulmamış, milliyetçi nitelik sonradan Filistin cephesi yenilgisiyle kazanmıştır. Boztemur (2013) isyanın Arap milliyetçiliğinin sonucu olmadığını, savaş koşullarında gelişen ve İngiltere ile Fransa'nın desteklediği stratejik düşüncenin sonucu olduğunu yazar. İki makale aynı sonuca varır; Antonius ve Kayali gibi Arap tarihyazımı okunmadı, bu yüzden kart tek yönlüdür. Başlangıç Haziran 1916'dır (gün yok).",
  kesinlik: "tartismali",
  kaynak: "Okundu: U. Akçakaya - E. Aydoğan, Hatıralar Işığında Şerif Hüseyin İsyanı ve Hicaz Cephesi, Atatürk Araştırma Merkezi Dergisi 106, Güz 2022 (atamdergi.gov.tr/tam-metin-pdf/1082/tur; tam metin, 42 sayfa); R. Boztemur, Arap İsyanı, 1916-1918, Mülkiye Dergisi 35/272, s.61-80 (dergipark.org.tr/en/download/article-file/34; karakter kodlaması bozuk PDF, harfler çözüldü ama rakamlar okunamadı; künyede 2011, yayım 7 Ocak 2013). Okunamadı: Antonius, Kayali.",
  ic_not: "duygu: şaşkınlık, tartışmalı. Atlas m-017135 t 1916-06-10 ile Akçakaya-Aydoğan 'Haziran 1916' UYUMLU (yalnız ay); gün kaynakta yok, atlasın 06-10 günü bu kartta doğrulanmadı (m-017139 bildirisi 06-27). Mekke/Cidde düşüş günleri yazılmadı. ZAYIF/TEK YÖNLÜ: iki kaynak aynı sonuçta, karşıt görüş yok. Boztemur'un rakamları okunamadığı için sayı kullanılmadı. ÇİFT TEYİT (UMIT 16.12.2026, SINIRLI: isyanın Haziran 1916'da başlaması, İngiliz teşviki ve desteği, isyanın bütün Araplarca karşılık bulmaması): Akçakaya ve Aydoğan, Atatürk Araştırma Merkezi Dergisi 106 (2022) ile Boztemur, Mülkiye Dergisi 35/272 + Demir, Türk Dünyası Araştırmaları 136/269 (2024), s. 173-206. Demir Arap milliyetçiliğinin gelişimini isyanın zemini sayar, yani kartın tek yönlü tezi tam örtüşmez; Hüseyin'in hedefinin saik ölçüsü ve 10 Haziran günü teyit edilmedi. Gün düzeyi teyit edilmedi."
},
{
  id: "tartisma-misir-halifeligin-devri-1517", tur: "tartisma-meselesi", yayin_adayi: false,
  baslik: "Halifelik Osmanlı'ya 1517'de devredildi mi?",
  olay: [],
  kisa: "Mütevekkil'in hilafeti Selim'e devrettiği anlatısı çağdaş kaynaklarda yoktur; okunan üç çalışma rivayetin sonradan çıktığında birleşir.",
  metin: "Geleneksel ve Avrupa merkezli anlatı, Abbâsî halifesi Mütevekkil'in 1517'de hilafeti Yavuz Selim'e feragat ettiğini söyler (D'Ohsson, 1788; Tarih-i Enderun'daki Ayasofya merasimi). Sümer (1992), çağdaş hiçbir kaynakta devir bulunmadığını, rivayetin 18. yüzyılda ortaya çıktığını, Mütevekkil'in Yedikule'de hapsedilip sonra serbest bırakıldığını yazar; Barthold (1912) aynı kanıdadır. Buzpınar (2004) ve Demir (2019) literatür taraması yaparak Sümer'i temel alır; Demir ayrıca 'devir'den çok, Mütevekkil'in ölümünden sonra yaşanan bir 'intikal' sürecine ve Kureyş soyu şartının terk edilişine dikkat çeker. İki taramanın ana dayanağı Sümer olduğundan üç çalışma tam bağımsız sayılmaz. Mütevekkil'in ölüm yılı Buzpınar'da 1539, Demir'de 1543'tür; kart yıl yazmaz.",
  kesinlik: "tartismali",
  kaynak: "Okundu: F. Sümer, Yavuz Selim Halifeliği Devraldı mı?, Belleten 56/217, Aralık 1992, s.675-701 (belleten.gov.tr/tam-metin-pdf/1381/tur; tam metin); Ş. T. Buzpınar, Osmanlı Hilafeti Meselesi: Bir Literatür Değerlendirmesi, Türkiye Araştırmaları Literatür Dergisi 2/1, 2004, s.113-131 (dergipark.org.tr/en/download/article-file/651731; giriş ve Sümer bölümü); U. Demir, Hilafetin Osmanlıya Devri Meselesi ve Buna Dair Bir Literatür Değerlendirmesi, Türk Kültürü İncelemeleri Dergisi 40, 2019, s.87-142 (openaccess.marmara.edu.tr; giriş ve sonuç s.131-133). Okunamadı: D'Ohsson, Tarih-i Enderun, Barthold.",
  ic_not: "duygu: şaşkınlık, tartışmalı. Atlasta halifelik devri maddesi bu çalışmada bulunamadı (olay:[]); m-010619 (1516-08-29 Halep'te Mütevekkil ile görüşme) bağlama yakındır ama devri doğrulamaz. ÇELİŞKİ (ölüm yılı): 1539 (Buzpınar) ↔ 1543 (Demir): Ç-TARTISMA-14. Üç çalışma bağımsız sayılmaz (hepsi Sümer'e yaslanır)."
},
{
  id: "tartisma-misir-urabi-tarihyazimi", tur: "tartisma-meselesi", yayin_adayi: false,
  baslik: "Urabi hareketi: millî direniş mi, subay darbesi mi, anlatıların çatışması mı?",
  olay: [],
  kisa: "Mısır'da kahramanlık, İngiliz anlatısında anarşi, sonraki tarihçilerde subay hoşnutsuzluğu ya da kentli toplumsal hareket olarak okunan 1879-1882 olayı bir tarihyazımı meselesidir.",
  metin: "Aşık (2018), Urabi hareketi (1879-1882) hakkındaki literatürü derler: Mısır millî anlatısı Urabi'yi kahraman ve kurtuluş mücadelesinin öncüsü sayar; geleneksel İngiliz anlatısı isyan ve anarşiyi, askerî darbeye dönüşen bir hareketi görür; Vatikiotis güçlü kitlesel milliyetçilik olmadığını, subay hoşnutsuzluğunun belirleyici olduğunu savunur; Cole ise kentli kalabalığı ve toplumsal hareketi öne çıkarır ve İngiliz anlatısının olayı çarpıttığını yazar. Aşık'ın kendi tezi hareketi birbirine gevşek bağlı gelişmelerin birleşimi olarak okumaktır. Yıldızeli (2019), 1882 İngiliz işgalini Viktorya dönemi parti siyaseti açısından inceler ve Osmanlı onayının 'geç' geldiğini yazar. Aşık Haziran 1882 İskenderiye ayaklanmasını ve Eylül 1882 Tel el-Kebir'i anar; gün vermez. Bombardıman günü kaynaklarda teyitsizdir, kartta yazılmaz.",
  kesinlik: "tartismali",
  kaynak: "Okundu: O. Aşık, On Philip Abrams and a Multi-Faceted 'Historical Event': The Urabi Movement (1879-1882) in Egypt, Mavi Atlas 6/1, 2018, s.170-184 (dergipark.org.tr/en/download/article-file/463458; tarihyazımı bölümü tam); B. Yıldızeli, An Analysis of the British Invasion of Egypt (1882) Through the Lens of Victorian Party Politics, Tarih Dergisi 69, 2019/1, s.113-134 (dergipark.org.tr/tr/download/article-file/832611; öz, işgal ve İskenderiye kısımları). Okunamadı: Cole, Schölch, Vatikiotis (Aşık'ın aktarımıyla).",
  ic_not: "duygu: öfke, tartışmalı. Atlasta Urabi maddesi bu çalışmada bulunamadı (olay:[]): BORÇ. Aşık tarihyazımını ikincil derliyor; Yıldızeli Aşık'a atıf yapmıyor (bağımsız), ancak birincil sınır ve gün verisi zayıf. Yıldızeli'de geçen '24 Temmuz 1882' bağlamı gazete/Hansard tarihi olup bombardıman günü olarak doğrulanmadı."
},
{
  id: "tartisma-misir-mehmed-ali-miras", tur: "tartisma-meselesi", yayin_adayi: false,
  baslik: "Mehmed Ali'nin mirası: modernleşmenin kurucusu mu, otoriter yapının kökeni mi?",
  olay: ["1805-05-01|Kahire ulemâsının Mehmed Ali'yi vali ilan etmesi"],
  kisa: "Mehmed Ali'nin reformları bir makalede Mısır modernleşmesinin kuruluşu, ötekinde yönetenler ile yönetilenler arasındaki ayrımın ve sonraki otoriter yapının kökeni olarak okunur.",
  metin: "Bay (2023), Mehmed Ali'nin ekonomi, ordu, eğitim ve tıp alanındaki reformlarını Mısır modernleşmesinin 'kurucusu' olarak değerlendirir; makalede vali olarak atanma 1805, hıdivlik fermanı Abdülmecid tarafından 20 Mayıs 1841 olarak verilir. Özkoç ise reformların merkezî olduğunu, Osmanlı-Mısır elitiyle yönetilen Mısırlılar arasında katı bir ayrım doğurduğunu ve sonraki otoriter siyasal yapının tarihsel kökeni olduğunu savunur. İki makale de Fahmy'ye dayandığından bağımsız sayılmaz. 'Asi vali' çerçevesi (Kütahya 1833, Balta Limanı 1838, Londra 1840) bu kartta yoktur: bunu doğrudan tartışan hakemli bir kaynak okunamadı; Karabacak'ın makalesinin yalnız özeti okundu.",
  kesinlik: "tartismali",
  kaynak: "Okundu: D. Bay, Mısır'ın Modernleşme Sürecinde Kavalalı Mehmed Ali Paşa'nın Reformlarının Yeri, TOBİDER Uluslararası Sosyal Bilimler Dergisi 7/2, 2023, s.127-141 (dergipark.org.tr/en/download/article-file/3316832; öz, 1805-1841 kısmı, sonuç); Ö. Özkoç, Mısır Modernleşmesinin Tarihsel Kökenleri: Mehmet Ali Paşa Dönemi Üzerine Bir İnceleme (dergipark.org.tr/tr/download/article-file/2952853; dergi adı PDF'te okunamadı; öz ve giriş). Yalnız özet: Karabacak, Niğde Ömer Halisdemir Üniv. SBE Dergisi 4/1, 2022 (okunmadı, kullanılmadı).",
  ic_not: "duygu: tartışmalı. Atlas m-014481 t 1805-05-01 (kronoloji_misir) ve m-014491 1805-07-03 (valilik fermanı) Bay'ın 'vali olarak atanma 1805' ile yıl düzeyinde UYUMLU; 20 Mayıs 1841 hıdivlik fermanı atlasta aranmadı: BORÇ. İki kaynak ortak ana kaynağa (Fahmy) dayanır: bağımsızlık sınırlı. Özkoç'un dergi adı okunamadı."
},
{
  id: "tartisma-papalik-varna-ant-1444", tur: "tartisma-meselesi", yayin_adayi: false,
  baslik: "Varna 1444: ant bozmak kimin kararıydı?",
  olay: ["1444-11-10|Varna Zaferi"],
  kisa: "Edirne barışına bağlılık yeminini kimin, ne zaman bozduğu Papalık temsilcisi Cesarini'nin rolüyle birlikte tartışılır.",
  metin: "Eski kabule göre Vladislav Edirne barışını (12 Haziran 1444) Szeged'de yeminle onayladı ve Papalık temsilcisi Kardinal Cesarini'nin etkisiyle bozdu. Halecki (1938-43) kralın hiç yemin etmediğini, barışı Hunyadi ile Branković'in yaptığını savunur; Pall ve Dąbrowski yeminin gerçek olduğunu, Cesarini'nin savaş yanlısı çevrenin başı olduğunu yazar. Babinger (Oriens, 1950; Türkçesi 2023), kralın kendi iradesi mi yoksa Cesarini'nin oyuncağı mı olduğuna 'kesin karar verilemeyeceğini' belirtir ve Polonya tarihyazımının kralı aklama eğiliminde olduğunu not eder. Yemin günü Dąbrowski'de (Obara-Pawłowska'nın aktarımıyla) 1 Ağustos, iptal 4 Ağustos; Babinger yemin için 4 Ağustos 1444 verir. Savaş 10 Kasım 1444'te yapılmış, Vladislav ve Cesarini ölmüştür.",
  kesinlik: "tartismali",
  kaynak: "Okundu: F. Babinger (çev. H. O. Ercan), Murad'dan Murad'a: Varna Savaşı'nın (1444) Öncesi ve Sonrası, Harp Tarihi Dergisi 7, 2023, s.179-221, ilgili bölüm s.189-192 (dergipark.org.tr/en/download/article-file/3192535); A. Obara-Pawłowska, Narrative by Jan Długosz About Two Perjuries of King Władysław III, Res Historica 57, 2024, s.401-436, Halecki/Dąbrowski tartışması (dipnot 20) (journals.umcs.pl/rh/article/download/14831/11874). Okunamadı: Halecki, Pall, Dąbrowski (Obara'nın aktarımıyla), Długosz.",
  ic_not: "duygu: öfke, tartışmalı. ÇELİŞKİ: yemin günü 1 Ağustos (Dąbrowski, Obara-Pawłowska aktarımı) ↔ 4 Ağustos (Babinger): Ç-TARTISMA-15; iptal günü ayrı olabilir (Obara: 4 Ağustos iptal). Atlas m-009615 t 1444-11-10 Varna: Babinger ile UYUMLU; yemin/iptal günü atlasta maddesi aranmadı. İki yazar da Halecki/Pall tartışmasına atıf yapar; yazarlar bağımsız."
},
{
  id: "tartisma-papalik-pius-ii-mektubu", tur: "tartisma-meselesi", yayin_adayi: false,
  baslik: "II. Pius'un Fatih'e mektubu: dönüşüm çağrısı mı, haçlı aracı mı?",
  olay: [],
  kisa: "Papa II. Pius'un tarihsiz mektubunun niyeti ve yılı (1460-1461) tartışmalıdır.",
  metin: "D'Ascia (ILUR, 1998), mektubun haçlı ideolojisi, pragmatik ve ireniç görüşlerin izini taşıdığını, 'gerçek bir dönüşüm çağrısı' olmadığını, sultanı 'Truva-Roma imparatoru' olarak idealleştiren bilinçli bir araçsallaştırma olduğunu ve haçlı çizgisini değiştirmediğini yazar. González Castrillo, mektubun tarihsiz olduğunu hatırlatır: Frazee 1461, başka araştırmacılar 1461 sonbaharı, Bernetti ise Siena'da Temmuz 1460 verir. İlk baskı yaklaşık 1469'da Köln'dedir; Fatih'in cevabı olarak sunulan metin 3 Ocak 1464 tarihlidir. İki makale farklı ülkelerin (İtalyan ve İspanyol) akademisinden olup birbirine zayıf atıf yapar. D'Ascia'nın OCR'ı bozuk olduğundan sayfa aralığı okunamadı. Kart yalnız yıl hassasiyetindedir.",
  kesinlik: "tartismali",
  kaynak: "Okundu: L. D'Ascia, El pontífice romano y el emperador troyano. La carta de Pío II a Mehmed II, ILUR (UCM), sayfa üstbilgisinde 3 (1998) okundu, sayfa aralığı okunamadı (revistas.ucm.es/index.php/ILUR/article/download/ILUR9898130007A/26849/28010; özet, giriş ve s.100-110, OCR bozuk); R. González Castrillo, La Epístola de Pío II a Mehmed II en versión castellana (revistas.ucm.es/index.php/ANQE/article/download/ANQE0000110333A/3808; giriş; dergi adı/yıl/sayfa okunamadı). Okunamadı: Frazee, Bernetti.",
  ic_not: "duygu: komik/ilginç, tartışmalı. Atlasta ilgili madde yok (olay:[]); m-024643 (1463-10-25 II. Pius'un Fransa'yı tehdit eden bildirisi) farklı olaydır. Yıl: 1461 / 1461 sonbahar / 1460 Temmuz: ÇELİŞKİ değil belirsizlik, hakem kapanmadı (Ç-TARTISMA-16). Künye eksikleri BORÇ."
},
{
  id: "tartisma-papalik-cem-sultan-roma-varisi", tur: "tartisma-meselesi", yayin_adayi: false,
  baslik: "Cem Sultan Roma'ya ne zaman vardı, rehine miydi misafir miydi?",
  olay: ["1489-03-13|Cem Sultan'ın papalığa devri", "1495-02-25|Cem Sultan'ın ölümü — on dört yıllık rehinenin sonu"],
  kisa: "Cem'in Papalık himayesine girişinin günü ve statüsü (rehine mi, misafir mi) kaynaklarda farklı verilir.",
  metin: "Carretto (Türkçesi Erdem'de), Cem'in Roma'da saygıyla ağırlandığını ama fiilen 'misafir/mahpus' olduğunu, Rodos Üstad-ı Âzamı d'Aubusson'un denetiminin sürdüğünü yazar. Tansel ise Cem'i Avrupa devletleri arasında bir 'tehdit aracı' olarak görür; Mısır sultanının 400 bin düka teklifini de anar. Tarihler: Tansel Roma'ya varışı 13 Mart 1489, Fransa kralının Roma'ya girişinden sonra Cem'i alışını 11 Ocak 1495 ve ölümünü 25 Şubat 1495 olarak verir. Carretto'ya göre Vakıât'ın '4 Mart 1489' günü gerçekte Civitavecchia'ya varış günüdür, Roma varışı değildir; Carretto'da ayrıca 28 Ocak 1495 ibaresi geçer (cümle bağlamı tam okunmadı, Tansel'in 11 Ocak'ıyla çelişebilir). Carretto kurum dışı araştırmacıdır; iki yazar da Vakıât ve Ahmed Refik çizgisine dayanıyor olabilir.",
  kesinlik: "tartismali",
  kaynak: "Okundu: G. E. Carretto (çev. M. H. Şakiroğlu), Cem Sultan'ın Roma Şehrindeki Günleri, Erdem, s.451-482, cilt/sayı okunamadı (erdem.gov.tr/tam-metin-pdf/426/tur; kısmen); S. Tansel, Yeni Vesikalar Karşısında Sultan İkinci Bayezit Hakkında Bazı Mütalaalar, dergi adı PDF'te okunamadı (dergipark.org.tr/en/download/article-file/2806039; Cem bölümü). Okunamadı: Vakıât, Vatin 1997.",
  ic_not: "duygu: şaşkınlık, tartışmalı. ÇELİŞKİ: Roma/Papalığa varış 13 Mart 1489 (Tansel; atlas m-010190 1489-03-13 ile UYUMLU) ↔ 4 Mart 1489 (Vakıât'tan, Carretto'ya göre Civitavecchia): Ç-TARTISMA-17; 11 Ocak 1495 (Tansel) ↔ 28 Ocak 1495 (Carretto, bağlam okunmadı). Ölüm 25 Şubat 1495 atlas m-010268 ile UYUMLU. Parti 2'deki Cem kartıyla (umit-tartisma-1215b) örtüşür: bu kart yalnız varış günü ve statü çerçevesinde."
},
{
  id: "tartisma-venedik-girit-savasi-sebebi-1645", tur: "tartisma-meselesi", yayin_adayi: false,
  baslik: "Girit Savaşı neden çıktı: Malta korsanı mı, Venedik'in adası mı?",
  olay: ["1645-08-22|Girit seferinin başlaması ve Hanya'nın fethi"],
  kisa: "Girit seferinin yakın sebebi Malta korsanlarının Sümbül Ağa'nın gemisine saldırısı olarak anlatılır; derin sebep adanın stratejik ve korsan konumudur.",
  metin: "Okunan üç çalışma yakın sebepte birleşir: azledilip Mısır'a sürülen Darüssaade Ağası Sümbül (Sünbül) Ağa'nın bindiği gemiye Malta korsanları saldırmış, ele geçirilen eşya Hanya limanına götürülmüş, Osmanlı seferi de Girit'e yönelmiştir. Popüler anlatılardaki 'Sultan İbrahim'in gemisi' ifadesi okunan kaynaklarda yoktur: gemi Sümbül Ağa'nındır, olay İbrahim döneminde geçer. Derin sebep olarak Girit'in korsan yatağı ve Venedik üssü olması ile Doğu Akdeniz'deki üstünlük kavgası gösterilir; Pekdoğan olayı Avlonya hadisesi (Venedik donanmasıyla gerginlik) bağlamına oturtur, Tınas ise seferin korsanlara değil Girit'e yönelmesini adanın stratejik önemine bağlar (yorum). Okunan kaynaklar Osmanlı kaynaklı anlatıdır, Venedik tarafı okunmadı. Sümbül olayının günü okunan kaynaklarda yoktur.",
  kesinlik: "tartismali",
  kaynak: "Okundu: S. Pekdoğan, Girit Seferi'nin İlk Safhasına Işık Tutan Bir Kaynak: Pîrî Paşazâde Hüseyin ve Eseri, Akademik Tarih ve Araştırmalar Dergisi (ATAD) 12, 2025, s.58-87, giriş s.62-64 (dergipark.org.tr/tr/download/article-file/4619822); H. A. Cengiz, Tevârîh-i Cezîre-i Girid kitap incelemesi, Trakya Üniv. Sosyal Bilimler Dergisi 21/1, 2019, s.433-451, s.434 ve 442 (dergipark.org.tr/tr/download/article-file/746097); S. Tınas, Köprülü Mehmed Paşa'nın Sadrazamlığında Osmanlı-Venedik Mücadelesi, ABAD 7/14, 2024, s.427-450, s.430 (dergipark.org.tr/en/download/article-file/4123829). Okunamadı: Gülsoy 2004, Yükep 1977, Venedik kaynakları.",
  ic_not: "duygu: şaşkınlık, tartışmalı. Günler kaynakta: sefer 30 Nisan 1645 İstanbul'dan, Navarin 7 Haziran 1645 (Pekdoğan, Tınas), Hanya Kalesi 29 Cemâziyelâhir 1055 / 22 Ağustos 1645 (Cengiz). Atlas m-012466 1645-08-22 Cengiz ile UYUMLU; m-012460 1645-04-01 (divanda karar ve çıkış) ↔ Pekdoğan 30 Nisan 1645 çıkış: ÇELİŞKİ değil madde farkı olabilir, ölçülmedi (Ç-TARTISMA-18). Üç çalışma ortak ikincillere (Gülsoy, Yükep) dayanır: bağımsızlık sınırlı."
},
{
  id: "tartisma-venedik-kibris-fethi-gerekce", tur: "tartisma-meselesi", yayin_adayi: false,
  baslik: "Kıbrıs'ın fethi: stratejik zorunluluk mu, bahane mi?",
  olay: ["1571-08-01|Kıbrıs'ın fethi"],
  kisa: "Kıbrıs seferi bir makalede stratejik zorunluluk ve diplomasi tıkanması, ötekinde daha önce verilmiş bir karar ve bahane olarak okunur.",
  metin: "Tanrıvermiş (2024) sebepleri stratejik üs ihtiyacı, Mısır-Anadolu ticareti ve hac gemilerini tehdit eden korsanlar ve adadaki İslam yapılarına zarar olarak sıralar; Venedik'e elçi gönderilmiş, Sokollu-balyos görüşmeleri sonuçsuz kalmış, fetva ile sefer kararı verilmiştir (fetva Ebussuud). Beratlı (2019) Selim'in şarap tutkusu ve Nasi etkisi rivayetini ve 'Sokollu seferin karşısındaydı' iddiasını sorgular: bu iddia tek bir Venedik balyosu raporuna dayanır, karar daha önce verilmiştir, 6 Mart 1570 belgeleri Venedik'e duyurudur ve fetih 'bahane görünür'. Beratlı'ya göre Divan-ı Hümayun sefer emri ve fetva 6 Mart 1570 tarihlidir (12 Numaralı Mühimme); 27 Mart'ta Venedik Senatosu 199 ret / 21 kabul oyu verir (Braudel'e atıfla). Beratlı yer yer kanıt göstermeden spekülatiftir: kart onun yorumlarını yorum olarak sunar.",
  kesinlik: "tartismali",
  kaynak: "Okundu: A. Tanrıvermiş, Arşiv Belgeleri ve Kroniklere Göre Kıbrıs Seferi'nin (1570-1571) İlk Çıkarma Safhası, Harp Tarihi Dergisi 10, Aralık 2024, s.57-90, s.60 ve 63-64 (dergipark.org.tr/tr/download/article-file/3839743); N. Beratlı, Sokollu Kıbrıs'ın Fethine Gerçekten Karşı mıydı?, Kısbü İlahiyat Dergisi 2019/2, s.51-64 (dergipark.org.tr/tr/download/article-file/1016571; tamamı tarandı, s.53, 55-57, 63 okundu). Okunamadı: Braudel, Venedik balyosu raporu.",
  ic_not: "duygu: şaşkınlık, tartışmalı. Atlas m-011536 t 1571-08-01 'Kıbrıs'ın fethi' ve m-011517 1570-07-02 Limasol çıkarması bu kartta doğrulanmadı (Tanrıvermiş yalnız ilk çıkarma safhasını işler, gün vermez). 6 Mart 1570 kararı yalnız Beratlı'da: tek kaynak, atlasta maddesi aranmadı: BORÇ. İki yazar bağımsız (Bostan, Bilgin gibi ortak literatür var, birbirine atıf yok)."
},
{
  id: "tartisma-venedik-preveze-doria-1538", tur: "tartisma-meselesi", yayin_adayi: false,
  baslik: "Preveze 1538: Doria neden savaşmadı? 'Anlaşmalı savaş' mı, ittifak güvensizliği mi?",
  olay: ["1538-09-28|Preveze Deniz Zaferi"],
  kisa: "Haçlı donanmasının Preveze'de çözülmesi Doria'nın çekilmesi ve ittifak içi güvensizlikle açıklanır; 'anlaşmalı savaş' tezi de vardır.",
  metin: "Korpás (2022), Doria'nın Venedik'in yararına risk almak istemediğini, savaştan önce şafakta güneye çekildiğini, Kastelnuovo'yu Venedik'e vermediğini ve Barbaros'la gizli görüşmeler yaptığını (Guilmartin: kalay ticareti ihtimali) yazar; Dorialar'ı 'hain' ya da 'korkak' sunan çalışmaların tarihsel olarak inandırıcı olmadığını belirtir. Büyüktuğrul (Belleten), Taylor'ın Doria-Barbaros 'anlaşmalı savaş' tezine karşı çıkar; müttefikler arası tartışmayı anlatır (Capello ve Grimani savaşmak istedi, Doria'nın manevraları kararı doğrulamadı). Günler Büyüktuğrul'da: Doria Korfu'ya 8 Eylül 1538, savaş meclisi 22 Eylül (Doria) ve 25 Eylül (Barbaros), muharebe 28 Eylül 1538 sabahı. 'Venedik donanması dağıldı' iddiası okunan kaynaklarda yoktur ve yazılmadı. Büyüktuğrul polemik ve milliyetçi tonludur, Korpás'ı görmez.",
  kesinlik: "tartismali",
  kaynak: "Okundu: Z. Korpás, History is Written by Victorious Battles: Glorious Lepanto (1571) and Forgotten Preveza (1538), Tarih Dergisi 76, 2022/1, s.63-94, s.75 civarı (dergipark.org.tr/en/download/article-file/2314725); A. Büyüktuğrul, Preveze Deniz Muharebesine İlişkin Gerçekler, Belleten 37 (yıl/sayı sayfada okunamadı, OCR bozuk), 36 sayfa, son kısım (belleten.gov.tr/tam-metin-pdf/460/tur). Okunamadı: Taylor, Guilmartin (Korpás'ın aktarımıyla).",
  ic_not: "duygu: öfke, tartışmalı. Atlas m-011025 t 1538-09-28 Büyüktuğrul ile UYUMLU (tek gün kaynağı; Korpás gün vermez). Büyüktuğrul'un künyesi eksik: BORÇ. İki yazar bağımsız (Macar akademisyen ↔ Türk amiral-yazar)."
},
{
  id: "tartisma-ceneviz-galata-cift-tutum-1453", tur: "tartisma-meselesi", yayin_adayi: false,
  baslik: "Galata 1453'te iki tarafı da mı tuttu? 'İhanet' hükmü neden verilmez?",
  olay: ["1453-05-29|Galata"],
  kisa: "Galata Cenevizlilerinin 1453'teki tutumu 'çift taraflı davranış' olarak anlatılır; okunan iki çalışma 'ihanet' hükmü vermez.",
  metin: "Özden Mercan (2021), Peralıların fetihten bir ay önce Edirne'ye elçi gönderip dostluklarını yenilediğini (Doukas), Sultan'ın onlara yardım etmemelerini uyardığını, kuşatmada 'iki tarafı da tuttuklarını' yazar: Lomellino ve Giustiniani Longo savunmaya yardım etmiş, bazıları Osmanlı'ya yardım etmiş ya da casusluk yapmıştır (Barbaro'nun suçlaması). Pera kuşatılmamış, anahtarlar teslim edilmiş ve ahidname alınmıştır. Olgiati (Türkçesi Şakiroğlu), Ceneviz hükümetinin Sultan'ı ikna etmek için 'saygılı ve dengeli davranış' tavsiye ettiğini, Galata'nın Cenova temsilcisinin katılmadığı bir görüşmeyle antlaşma yaptığını aktarır. Barbaro Venedikli ve taraflıdır. Lomellino'nun mektubu 23 Haziran 1453, Franco Giustiniani'nin mektubu 27 Eylül 1453'tür; ahidname günü metinde okunamadı.",
  kesinlik: "tartismali",
  kaynak: "Okundu: F. Özden Mercan, From the Genoese to the Perots, Tarih İncelemeleri Dergisi 36/2, 2021, s.591-619, bölüm III (s.601 civarı) (dergipark.org.tr/en/download/article-file/2163955); G. Olgiati (çev. M. H. Şakiroğlu), Osmanlı Genişlemesi Karşısında (1453-1475) Cenova Kolonileri, Erdem, s.699-709, s.699-702 (erdem.gov.tr/tam-metin-pdf/721/tur; cilt/yıl PDF'te okunamadı). Okunamadı: Doukas, Barbaro, Pertusi, Melville-Jones.",
  ic_not: "duygu: öfke, tartışmalı. Atlas m-009727 (Galata, umit-tartisma-1215c'de 1453-06-01'e taşındı) ile örtüşen bir konu: bu kart Galata günü değil, Galata'nın tutumu çerçevesinde. Fetih 29 Mayıs 1453 (Özden Mercan): ahidname günü okunmadı (kaynakçada '1 June 1453' başlığı var, metin hükmü değil): BORÇ. İki yazar ortak birincil mektuplara dayanır, Olgiati'yi Özden Mercan kullanmaz."
},
{
  id: "tartisma-ceneviz-kefe-1475-teslim-gunu", tur: "tartisma-meselesi", yayin_adayi: false,
  baslik: "Kefe 1475: şehir hangi gün teslim oldu?",
  olay: ["1475-06-06|Kefe'nin Osmanlı'ya düşmesi"],
  kisa: "Kefe'nin 1475'te Gedik Ahmed Paşa'ya teslimi kaynaklarda Haziran başı ile 9 Haziran arasında farklı günlerle verilir.",
  metin: "Akbaş (2017), şehrin kuşatmanın beşinci gününde, 9 Haziran 1475'te teslim olduğunu yazar (kaynak göstermeden). Öztürk'ün 1999 tezinde donanma 'tahminen 1 Haziran 1475'te' gelir: Hammer 1 Haziran, İbn Kemal 880 Safer / Haziran 1475, Tansel'in Kabulî'den aktardığı kuşatma 6-7 Haziran'dır; Öztürk Tursun Bey ve Oruç Bey'in 878 / 1474-75 tarihini 'kabule şayan değil' bulur ve kuşatmayı 3-4 gün, teslimi beşinci günün sonu sayar. Olgiati yalnız 1475 yılını verir. Akbaş Öztürk'ün kitabına atıf yaptığı için tam bağımsız değildir ve tek açık '9 Haziran' ifadesi Akbaş'tadır. Sürgün sayıları kartta yoktur.",
  kesinlik: "tartismali",
  kaynak: "Okundu: N. Akbaş, Osmanlı Kaynaklarına Göre Gedik Ahmed Paşa'nın Kırım Seferi, Vakanüvis 2 (Kafkasya Özel Sayısı), 2017, s.14-26, s.22 (dergipark.org.tr/en/download/article-file/368070); Y. Öztürk, Osmanlı Hakimiyetinde Kefe (1475-1600), doktora tezi, Fırat Üniv., 1999, fetih bölümü (archive.org, OCR); G. Olgiati, Erdem, s.699-709, s.708 civarı (yalnız yıl). Okunamadı: İbn Kemal, Hammer, Tansel, Kabulî (Öztürk'ün aktarımıyla).",
  ic_not: "duygu: üzüntü, tartışmalı. ÇELİŞKİ: atlas m-010008 / m-010007 / m-010006 t 1475-06-06 ↔ Akbaş 9 Haziran 1475 (donanma varışı ~1 Haziran, kuşatma 6-7 Haziran Tansel aktarımıyla): Ç-TARTISMA-19; atlas 06-06 hiçbir okunan kaynakta teslim günü olarak yok, kaynağı bu kartta doğrulanamadı: BORÇ. İki kaynak bağımsız değil, hakem şartı karşılanmadı, gün DEĞİŞTİRİLMEDİ."
},
{
  id: "tartisma-ceneviz-amasra-1459-1461", tur: "tartisma-meselesi", yayin_adayi: false,
  baslik: "Amasra 1459'da mı, 1461'de mi düştü?",
  olay: ["1459-06-20|Batı Karadeniz kıyısının alınışı: Amasra"],
  kisa: "Cenevizlilerin Amasra'daki hâkimiyetinin sonu kaynaklarda 1459 ya da 1461 olarak verilir; hiçbirinde gün yoktur.",
  metin: "Eyice, fethin tarihinde Türk ve yabancı kaynaklar arasında fark bulunduğunu, ancak 1461'in 'artık kabul edildiğini' yazar ve Hammer, Danişmend ve Babinger'e atıfta bulunur. Öztürk (1999) 1461'de Amasra, Sinop ve Trabzon'un alındığını anlatır. Morkoç'un 2025 tarihli yüksek lisans tezi ise Amasra'nın 1459'da Cenevizlilerden alındığını yazar; dayanağı TDV'nin 'Karadeniz' maddesidir ve bu madde okunamadı (403). Eyice ve Öztürk 1461'de birleşir; Morkoç 1459'u ikincil kaynağa dayandırır. Babinger'in '1460 sonbaharı' ve İnalcık'ın '1459' demesi yalnız arama özetinde görüldü ve birincil metinden doğrulanmadı. Okunan hiçbir kaynakta gün yoktur.",
  kesinlik: "tartismali",
  kaynak: "Okundu: S. Eyice, Amasra'da Cenova Hakimiyeti Devrine Ait Armalı Bir Levha (dergi künyesi PDF'te okunamadı; 1953 ziyaretli ek not var), 16 s., s.1 ve 4 (dergipark.org.tr/en/download/article-file/3102478); Y. Öztürk, Osmanlı Hakimiyetinde Kefe (1475-1600), doktora tezi, Fırat Üniv. 1999, Kefe öncesi bölüm; B. Morkoç, Fatih Sultan Mehmet Döneminde Osmanlı İmparatorluğu'nun Karadeniz Siyaseti, İstanbul Sabahattin Zaim Üniv. YL tezi, 2025, s.20-21 (openaccess.izu.edu.tr). Okunamadı: TDV 'Karadeniz', Babinger, İnalcık (birincil).",
  ic_not: "duygu: şaşkınlık, tartışmalı. ÇELİŞKİ (yıl): 1459 (Morkoç; atlas m-009809 t 1459-06-20 ve m-009810 ile UYUMLU) ↔ 1461 (Eyice, Öztürk): Ç-TARTISMA-20. Atlasın 20 Haziran günü hiçbir okunan kaynakta yok: dayanağı doğrulanamadı: BORÇ. Hakem şartı: TDV (okunamadı, 403) ve İnalcık okunmadan karar verilmez; atlas DEĞİŞTİRİLMEDİ. Not: 1459/1461 yıl farkı varsa atlas t'si ve Ceneviz yerleşim d:/v: ucu etkilenir."
}
];
