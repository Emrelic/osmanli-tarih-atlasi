// ============================================================================
// EK OKUMA — TARTIŞMA MESELELERİ (PİLOT, 5 kart, Osmanlı) · UMIT 15 Aralık 2026
// ============================================================================
// Genel koordinatörün isteği: ülkelerin en çok tartışılan konuları. Aday listesi:
//   denetim/TARTISMA-OSMANLI-ADAY-1215.tsv (50 aday; 5'i kart). Yeni tür kimliği: "tartisma-meselesi".
//
// 🔴 AD ALANI: bu dosya YALNIZ window.EKOKUMA_TARTISMA_1215 tanımlar.
// 🔴 YÜKLEME BORCU: js/app.js `EKOKUMA_TUR`da "tartisma-meselesi" ve `_EKOKUMA_DOSYA_ADLARI`nda
//    "ekokuma_tartisma_1215" YOKTUR (js/app.js ve index.html KASA'da; bu dal dokunmadı). Tanımsız tür
//    sessizce kaybolur; o güne dek kartların hepsi yayin_adayi:false.
// 🔴 yayin_adayi:false — açılışı LAB okur; okunmadan yayına girmez.
//
// YÖNTEM: forum/haber/popüler tarih yalnız "ne tartışılıyor"u görmek içindi ve karta GİRMEDİ. Kart bilgisi
//   yalnız okunmuş akademik kaynaktan (DergiPark hakemli dergiler, Belleten, tez, akademik yayınevi). Her kartta
//   görüşler sahibiyle (yazar, yıl) anılır; kart hüküm vermez, "tartışılıyor" der. TDV maddeleri 403 verdi
//   (OKUNAMADI); kitaplar (Wittek, Kafadar, Lindner, Peirce, Yılmaz 2018, Tezcan 2010 gövdesi) okunmadı,
//   yalnız okunan makalelerin aktarımıyla anılır ve her kartın ic_not'unda böyle işaretlidir.
// HASSAS konular (tehcir terminolojisi, Kızılbaş sürgün sayıları, göç ölümü sayıları, Kösem'in ölümü) karta
//   ALINMADI; aday listesinde HASSAS bayrağı taşır.
// ============================================================================
window.EKOKUMA_TARTISMA_1215 = [
{
  id: "tartisma-kurulus-gaza-tezi-1299", tur: "tartisma-meselesi", yayin_adayi: true,
  baslik: "Osmanlı'nın kuruluşu nasıl açıklanır? Gaza tezi ve karşı görüşler",
  olay: ["1299-01-01|Osmanlı Beyliği'nin kuruluşu"],
  kisa: "Osmanlı beyliğinin doğuşunu gaza ideolojisiyle mi, sınır toplumu ve göçebe hareketliliğiyle mi açıklamak gerektiği yüz yıldır tartışılır.",
  metin: "Erken Osmanlı kaynakları olaylardan 150-200 yıl sonra yazıldığı için kuruluşun nedeni tartışmalıdır. Wittek (1938) gaza ideolojisini genişlemenin motoru sayar; Köprülü süreklilik (Selçuklu mirası, Türkmen göçleri) vurgular; Lindner göçebe aşiretlerin esnek örgütlenmesini, Kafadar çok kültürlü sınır toplumunu öne çıkarır. İnalcık tek bir kuramla açıklanamayacağını söyler. Güncel bir derleme (Gedik-Uzun 2026) bu kuramları birbirini dışlayan değil tamamlayıcı modeller olarak okur. Bapheus (Koyunhisar) savaşı için okunan makalelerde çoğunluk 1302'yi verir. Atlas'ta 1299 'gelenekselleşmiş kuruluş yılı'dır; kaynaklar o yılı bir gün ya da olayla bağlamaz.",
  kesinlik: "tartismali",
  kaynak: "Okundu: İ. Gedik - B. Uzun, Osman Bey Döneminde Devletleşme Süreci ve Stratejik Genişleme, Akademik Tarih ve Düşünce Dergisi, 2026, s.3,7 (dergipark.org.tr/tr/download/article-file/5846497); E. Önen, Bellek 3/2, 2021, s.120-141 (Bapheus 27 Temmuz 1302; Pachymeres + İnalcık'a dayanır); R. Arıkan - M. C. Çetin, Sinop Üniv. SBD 9/1, 2025; Y. Gedikli, Türk Dünyası Araştırmaları 129/255, 2021, s.449-480. Okunmadı: Wittek 1938, Köprülü, Lindner 1983, Kafadar 1995, Lowry 2003, Imber (yalnız makalelerin aktarımı).",
  ic_not: "TDV 'Osman I' okunamadı (403). Osman'ın ölüm yılı: okunan tek akademik kaynak Gedikli 2021 (1326, geçerken); TDV 724/1324 verir ama OKUNMADI, iki bağımsız okunmuş kaynak yok: BORÇ (hakem). 1301 yalnız bir öğrenci makalesinde (Çakıray), kart dayanağı yapılmadı. İdeolojik uyarı: Gibbons-Köprülü tartışması Türk-Müslüman ↔ Bizans-Hristiyan kutuplu bir çerçevede yürümüştür; kuramlar bu mirasla okunmalıdır. Atlas maddesi m-007851 'gun:1299 (gelenekselleşmiş tarih)'; t:1299-01 ay hassasiyetidir, gün değildir. TEK CİDDİ KAYNAK (Emre kararı 22.12.2026): İ. Gedik - B. Uzun, Akademik Tarih ve Düşünce Dergisi (2026)"
},
{
  id: "tartisma-halifelik-devri-1517", tur: "tartisma-meselesi", yayin_adayi: true,
  baslik: "Halifelik Yavuz'a 'devredildi' mi? Bir rivayetin tarihi",
  olay: ["1517-09-11|Kahire Abbâsî hilâfetinin sona ermesi — 'devir töreni' rivayeti"],
  kisa: "Son Abbâsî halifesinin 1517'de hilafeti Selim'e devrettiği anlatısı, akademik literatürde geç ortaya çıkmış bir rivayet olarak tartışılır.",
  metin: "Anlatıya göre Kahire'deki Abbâsî halifesi III. Mütevekkil hilafeti Yavuz Selim'e bir törenle devretti. Sümer (Belleten 1992) hiçbir çağdaş kaynakta böyle bir devir bulunmadığını gösterir ve anlatıyı d'Ohsson'un 1788 tarihli eserine bağlar; Barthold, Becker, Arnold ve Halil Edhem de devri reddetmişti. Emecen (2013) ve Demir (2019) ise rivayetin d'Ohsson'dan önce, 18. yüzyıl başında dolaşımda olduğunu, 16.-17. yüzyıl kaynaklarında da devre dair 'güçlü imalar' bulunduğunu savunur; Demir 'devir' yerine 'intikal' kavramını önerir. 19. yüzyıl sonunda II. Abdülhamid devri risalelerinde rivayet yaygın biçimde kullanılmıştır. Atlas maddesi bu yüzden 'devir töreni rivayeti' diye adlandırılmıştır.",
  kesinlik: "tartismali",
  kaynak: "Okundu: F. Sümer, Yavuz Selim Halifeliği Devraldı mı?, Belleten LVI/217, 1992, s.675-701 (belleten.gov.tr/tam-metin-pdf/1381/tur); U. Demir, Hilafetin Osmanlıya Devri Meselesi ve Buna Dair Bir Literatür Değerlendirmesi, Türk Kültürü İncelemeleri Dergisi 40, 2019, s.87-142 (openaccess.marmara.edu.tr). Okunmadı: H. Yılmaz, Caliphate Redefined, Princeton 2018; Emecen 2013 (Demir'in aktarımı); d'Ohsson 1788.",
  ic_not: "ATLAS GÜNÜ: m-010669 t 1517-09-11, 'gun:923 / 1517'. Okunan makalelerde 11 Eylül günü için DAYANAK YOK (Sümer: tören yok; d'Ohsson yalnız yıl 923/1517). Önerilen: gün kaynağı bulunmazsa 'yalnız yıl teyitli' notu (BORÇ). 'Propaganda' nitelemesi Sümer/Demir'de açıkça yok; kart yalnız siyasî kullanımı (II. Abdülhamid dönemi risaleleri) anar. Kaynaklarda dinî-siyasî meşruiyet gerilimi vardır; kart hüküm vermez. TEK CİDDİ KAYNAK (Emre kararı 22.12.2026): F. Sümer, Belleten 56/217 (1992), s. 675-701"
},
{
  id: "tartisma-sehzade-mustafa-1553", tur: "tartisma-meselesi", yayin_adayi: false,
  baslik: "Şehzade Mustafa neden öldürüldü? Üç okuma",
  olay: ["1553-10-05|Şehzade Mustafa'nın Konya Ereğlisi'nde idamı"],
  kisa: "Kanuni'nin oğlu Şehzade Mustafa'yı 1553'te idam ettirmesinin nedeni, Hürrem-Rüstem entrikası ile devlet güvenliği arasında tartışılır.",
  metin: "Hâkim anlatı, Hürrem Sultan ile damadı Rüstem Paşa'nın kendi oğullarını korumak için Mustafa'yı babasına karşı gözden düşürdüğüdür; sahte mühürlü Safevî mektubu hikâyesi bu anlatıya bağlanır ve Uzunçarşılı (1967) aktarımında 'imiş' kipiyle kalır. Atçıl (2016) ise sultanın orduda otoritesini kaybettiğini, Mustafa'nın ordu ve yeniçeri desteğiyle potansiyel bir tehdit olduğunu ve idamın otoriteyi yeniden kurmak için verilmiş bir karar olduğunu savunur; Rüstem ve Hürrem'in rolünü ikincil görür. Başka okumalar açık veraset politikasına ve Anadolu'daki hoşnutsuz gruplara dikkat çeker (Peirce, Turan; Atçıl'ın aktarımıyla). Hürrem-Rüstem anlatısı popüler kültürde yaygınlaşmıştır.",
  kesinlik: "tartismali",
  kaynak: "Okundu: Z. Atçıl, Kanuni Sultan Süleyman Oğlu Şehzade Mustafa'yı 1553'te Neden Boğdurttu?, Osmanlı Araştırmaları XLVIII, 2016, s.67-103 (dergipark.org.tr/tr/download/article-file/752469); İ. H. Uzunçarşılı, Belleten 31/122, 1967, s.191-200 (belleten.gov.tr/tam-metin-pdf/3129/tur); S. Gülten, SOBİAD 3/6, 2012. Okunmadı: TDV 'Mustafa, Şehzade' ve 'Rüstem Paşa' (403); Peirce 1993; Turan 1961; Kunt.",
  ic_not: "GÜN: Atçıl (2016) ordunun Ereğli'ye varışını 5 Ekim 1553 (26 Şevval 960), boğdurmayı 6 Ekim 1553 (27 Şevval 960) verir. Atlas maddesi m-011243'te t:1553-10-05 ama gun:'27 Şevval 960 (6 Ekim 1553)': t ile gun birbirini tutmuyor (t, Atçıl'a göre ordunun varış günüdür, idam günü değil). TDV maddesi okunmadığı için hakem kararı verilmedi: BORÇ/ÇELİŞKİ adayı. Uzunçarşılı ve Gülten gün vermez. Yer: 'Aktepe' adı yalnız arama özetinde, OKUNMADI. || #247: okur metninden taşınan araştırma notları (önceki hâli): [metin] Başka okumalar açık veraset politikasına ve Anadolu'daki hoşnutsuz gruplara dikkat çeker (Peirce, Turan; kitapları okunmadı, Atçıl'ın aktarımıyla anılır)."
},
{
  id: "tartisma-abdulaziz-olumu-1876", tur: "tartisma-meselesi", yayin_adayi: false,
  baslik: "Sultan Abdülaziz'in ölümü: intihar mı, cinayet mi?",
  olay: ["1876-05-30|Abdülaziz'in hal'i"],
  kisa: "Hal'edilen Abdülaziz'in birkaç gün sonraki ölümü için resmî rapor intihar der; cinayet tezi 1876'dan beri savunulur.",
  metin: "Abdülaziz 30 Mayıs 1876'da tahttan indirildi ve birkaç gün sonra Feriye Sarayı'nda ölü bulundu. Hekim heyetinin raporu intihar sonucuna varır. Cinayet tezini 1876 Avrupa basını ve bazı çağdaş araştırmacılar (Uysal 2018, Soylu 2025) savunur; II. Abdülhamid döneminde toplanan 1881 Yıldız Mahkemesi de cinayet iddiasını hukuken kurmaya çalışmıştır, ancak Göl (2021) bunu 'hukukileştirme çabası' sayar ve mahkemenin adaletini tartışmalı bulur. Kantemur'un dipnotuna göre Findley ve Ortaylı intihara yatkındır, Danişmend kesin sonuca varmaz. Ölüm günü kaynaklarda bile ikiye ayrılır: 4 Haziran 1876 ya da 5 Haziran 1876.",
  kesinlik: "tartismali",
  kaynak: "Okundu: H. Göl, Mehmet Nuri Paşa ve Yıldız Mahkemesi Savunması, AÜEDFD 67, 2021, s.390-418 (s.393: 4 Haziran); İ. Kantemur, Tarih ve Gelecek 8/3, 2022, s.614-650 (s.626-627; cenaze 04.06.1876); M. A. Uysal, Kesit Akademi 4/15, 2018, s.46-59 (s.48: 5 Haziran, BOA Y.PRK.SGE 1/2'ye atıf); E. Soylu, Telakki 4/6, 2025, s.12 (5 Haziran); M. Yılmaz, OTAM 17, 2023 (4 Haziran). Okunmadı: TDV 'Abdülaziz' (403); Davison, Shaw, Mardin, Kuran, Findley, Ortaylı (yalnız Kantemur'un dipnotundan).",
  ic_not: "ÇELİŞKİ ADAYI (CELISKI-DEFTERI'ne yazılmadı, kart dışı): ölüm günü 4 Haziran (Göl, Kantemur, Yılmaz) ↔ 5 Haziran (Uysal, Soylu). Uysal '5 Haziran Pazar' yazar; ajanın takvim ölçümüne göre 4 Haziran 1876 Pazar'dır (kaynak değil, hesap). Atlas m-016091 'gun:30 Mayıs 1876 (ölümü 4 Haziran)' hal'i anlatır. İdeolojik uyarı: cinayet ya da intihar savı II. Abdülhamid siyasetinin ve Jön Türk muhalefetinin aracı olmuştur; Uysal ve Soylu polemik dil taşır. Kart yöntem/araç ayrıntısı vermez. Hakem: BOA kataloğu ve TDV okunmalı (BORÇ). çift teyit: M. Yılmaz, Osmanlı Medeniyeti Araştırmaları Dergisi 17 (2023) + E. Topuz, Fikriyat Sosyal Bilimler Araştırmaları Dergisi 4/2 (2024) (kapsam: yalnız Abdülaziz'in 30 Mayıs 1876'da tahttan indirilmesi; ölüm günü ve intihar/cinayet sorusu kapsam dışı) [16.12.2026]."
},
{
  id: "tartisma-genc-osman-katli-1622", tur: "tartisma-meselesi", yayin_adayi: false,
  baslik: "Genç Osman'ın tahttan indirilmesi ve katli: askerî isyan mı, siyasî dönüşüm mü?",
  olay: [],
  kisa: "II. Osman'ın 1622'de tahttan indirilip öldürülmesi klasik anlatıda yeniçeri isyanıdır; Tezcan ulema ve ordu muhalefetiyle meşrulaştırılmış bir siyasî dönüşüm der.",
  metin: "Mayıs 1622'de II. Osman'ın çadırlarının Üsküdar'a taşınacağı ve hazinenin galerilere yüklendiği haberi üzerine ulema ve ordunun büyük kısmı karşı çıktı; ertesi gün muhalifler I. Mustafa'yı yeniden tahta çıkardı ve Osman Yedikule'de öldürüldü. Klasik görüş bunu yeniçerilerin reformu engelleyen isyanı olarak okur (Gedik ve Gedik 2025 'reformu bozdu' der). Tezcan (2010) bunu ulema ve ordu muhalefetinin meşrulaştırdığı bir hal' ve sınırlı monarşiye doğru dönüşümün parçası sayar; Ajdinović (2014) yeniçeri ve sipahinin kaldırılacağı söylentisini ve Kösem'in rolünü öne çıkarır. Bu yorumların her biri kendi kuramsal yükünü taşır.",
  kesinlik: "tartismali",
  kaynak: "Okundu (yalnız giriş/özet): B. Tezcan, The Second Ottoman Empire, Cambridge UP 2010, Giriş s.1-5 (assets.cambridge.org excerpt); I. Ajdinović, Five Osmans, UvA doktora tezi 2014, s.2-3 (pure.uva.nl); İ. Gedik - Z. Gedik, Akademik Tarih ve Düşünce Dergisi 12/1, 2025, s.365-377 (yalnız özet/sayfa). Okunmadı: TDV 'Osman II' (403), Börekçi, Piterberg, Tezcan BSOAS 72/1 2009 (yalnız özet).",
  ic_not: "ATLAS'TA 1622 KATLİ MADDESİ YOK (yalnız m-012165 1618 cülûsu): bu yüzden olay:[] ve kart takvimde bağlanamaz: BORÇ, madde önerisi 19 Mayıs 1622 hal' ve 20 Mayıs 1622 katl. Gün: Tezcan 2010 s.1 'Çarşamba 18 Mayıs 1622' tetik, 'Cuma akşamı' katl; Ajdinović s.3 de 18 Mayıs'ı verir, katl gününü yazmaz; 20 Mayıs ajanın takvim hesabıdır, kaynak yazmıyor. İkinci bağımsız akademik kaynak (TDV, Börekçi, Piterberg) okunmadan madde yazılmaz. Şiddet ayrıntısı kartta yok. İdeolojik uyarı: Tûghî'nin yeniçeri kaynaklı kroniği yorumları etkilemiştir (Tezcan 2009)."
}
];
