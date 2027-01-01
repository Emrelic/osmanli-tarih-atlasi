// ============================================================================
// EK OKUMA — OSMANLI ANTLAŞMALARI, kronolojik (sebep · süreç · hükümler ·
//            sonuçlar · önem)
// ============================================================================
// Yazan: EKO-ANTLASMA (OPUS HAZIR KITA 404) · DALGA-0055 bölüm B · 16 Eylül 2026
// Koordinatör: 1.MURAT · sevk: Emre'nin isteği — "bütün antlaşma maddeleri
// için ek okuma: sebep, görüşme süreci/hikâyesi, hükümler, sonuçlar, önem".
//
// 🔴 AD ALANI (CLAUDE.md §7): bu dosya YALNIZ window.EKOKUMA_ANTLASMA4 tanımlar.
//    YÜKLEYİCİ: js/app.js `_EKOKUMA_DOSYA_ADLARI` listesine "ekokuma_antlasma4"
//    satırı UI oturumunca eklenecek — bu oturum js/ dosyasına dokunmadı.
//
// ŞEMA: ekokuma_antlasma3.js'teki `tur:"sebep-sonuc"` kartı + iki yeni alan:
//   id · tur · kisa · sebep{b,t} · sonuc{b,t} · bag (= ÖNEMİ) ·
//   surec      (görüşme süreci / hikâyesi — düz metin)
//   hukumler   (hükümler — dizi, her öğe bir madde)
//   metin      (sonuçlar ve bağlam) · kesinlik · zincir:[] · olay · kaynak ·
//   ic_not     (çizilmez — tarih çelişkileri ve kaynak notları)
//
// MÜKERRER KURALI: bir antlaşmanın ekokuma_antlasma2.js'te ayrıca hükümlerini
// anlatan bir `tur:"antlasma"` kartı VARSA burada yeniden yazılmadı
// (Amasya 1555 · Ferhad Paşa 1590 · Zitvatorok 1606 · Kasr-ı Şirin 1639 ·
// Karlofça 1699 …). Yalnız tematik kartı olanlar (kapitülasyon, statü, savaş
// hikâyesi) burada kendi antlaşma kartını aldı.
// OSMANLI TARAF DEĞİLSE yazılmadı (D111): Tata 1426/27 (Sırp despotu–Macaristan).
//
// KAYNAK YÖNTEMİ: TDV İslâm Ansiklopedisi gövdeleri çekildi ve OKUNDU
//   (HTTP 200 + gövde; 302 = ölü slug). Antlaşmaların kendi maddeleri çoğunlukla
//   YOK (§4: TDV bir yer-kişi-kavram ansiklopedisidir) — anlatı yer ve kişi
//   maddelerinden toplandı. Metinler KOPYALANMADI, özetlendi. Hiçbir tarih
//   atlasın verisinden alınmadı (§4 "atlas referans değildir").
//   Ölü sluglar (302): orhan-gazi · cenevizliler · gelibolu-antlasmasi ·
//   edirne-segedin-antlasmasi · segedin-antlasmasi · varna-savasi · kaytbay ·
//   osmanli-memluk-savaslari · ibrahim-pasa-makbul-maktul · ferdinand-i ·
//   preveze-deniz-savasi · serav-antlasmasi · nasuh-pasa-antlasmasi ·
//   istanbul-antlasmasi · hotin-seferi · suleyman-celebi · kayserili-halil-pasa
//   Canlı ama gövdesi alınamayan: emir-suleyman (0 karakter, §4 tuzak ④).
// ============================================================================
window.EKOKUMA_ANTLASMA4 = [

// ═══ ÖNCELİKLİ · DALGA-0058 madde 3a ═════════════════════════════════════
// Pasarofça'nın hükümleri ekokuma.js `antlasma-pasarofca-1718`, savaşın hikâyesi
// ekokuma_antlasma2.js `sebep-sonuc-pasarofca-1718` kartında da var; bu kart
// istenen bütün başlıkları (diplomatlar dahil) TEK yerde toplar.

// ── 1718 PASAROFÇA ANTLAŞMASI ──────────────────────────────────────────────
{ id:"antlasma4-pasarofca-1718", tur:"sebep-sonuc",
  baslik:"Pasarofça Antlaşması (1718): sebep, görüşmeler, hükümler ve diplomatlar",
  kisa:"Karlofça'nın rövanşı için açılan savaş Mora'yı geri getirdi ama Belgrad'ı götürdü; yetmiş günlük görüşme, iki aracı devletin elçileri önünde iki ayrı antlaşmayla bitti.",
  sebep:{ b:"Osmanlı'nın Venedik'e savaş açması ve Avusturya'nın Venedik'in yanında savaşa girmesi (13 Nisan 1716 ittifakı)", t:"1716-04-13" },
  sonuc:{ b:"Pasarofça'da Avusturya ve Venedik ile barış antlaşmaları", t:"1718-07-21" },
  bag:"Önemi: TDV'ye göre antlaşma Venedik'ten çok Avusturya'nın lehine sonuçlandı; Osmanlı Devleti büyük toprak kayıplarıyla Orta Avrupa'dan çekilmekle kalmadı, Avrupa için artık güçlü bir devlet olmaktan çıkmaya başladı. Belgrad ancak 1739'da geri alınabildi.",
  surec:"Osmanlı devlet adamları Karlofça'yı bir mütareke gibi görüyordu. Prut'tan sonra Venedik'e savaş açıldı ve Mora geri alındı. Prens Eugène'in savaş yanlılığıyla 13 Nisan 1716'da Avusturya-Venedik ittifakı (1684 Kutsal İttifakı'nın yenilenmesi) imzalandı; İngiltere ve Hollanda'nın aracılık teklifleri reddedildi. Damad Ali Paşa Varadin'de şehit düştü, Banat ve Tımışvar, 1717'de de Belgrad Avusturya'ya geçti. Barış için Bosna'daki Elhâc Mustafa Paşa görevlendirildi; Morava nehrini sınır öneren mektubunu Eugène 11 Aralık 1717'de 'Belgrad ve çevresi Avusturya'da' diye yorumladı. VI. Karl ayrıca savaş tazminatı, Bosna, Tuna'nın sağındaki Sırbistan ve Eflak'ı istedi; III. Ahmed öfkelendi. Aracı elçilerin gayretiyle görüşmelerin mevcut durum üzerinden yapılması kabul edildi. 9 Mayıs 1718'de Nevşehirli İbrâhim Paşa sadrazam oldu. Görüşmeler Semendire'nin 24 km doğusunda, Morava yakınındaki Pasarofça'da 5 Haziran 1718'de başladı. Avusturya önce Rákóczi ve adamlarının teslimini şart koştu, ikinci oturumda (7 Haziran) Sırbistan'ın tamamını, Niş, Vidin, Yenipazar, Üsküp, Semendire ve Eflak-Boğdan'ı istedi. İbrâhim Paşa ile Eugène arasında yazışmalar yapıldı; iki ordu da savaşa hazırlanıyordu, ama Avusturya İspanya ile yeni bir çatışmanın eşiğindeydi. Üçüncü oturumda (15 Haziran) Osmanlı Drina-Una arasındaki Bosna toprağında ısrar etmedi; beşinci oturumda Avusturya Sırbistan ve Eflak-Boğdan isteklerinden vazgeçip mevcut duruma razı oldu. Osmanlı Rákóczi'yi teslim etmeyeceğini (18 Haziran) ve Lehistan'ın barışa sokulmasını kabul etmeyeceğini bildirdi; Avusturya ikisinden de vazgeçti. Osmanlı on beş yıllık barış istedi, Avusturya'nın yirmi dört yıl önerisi kabul edildi. Avusturya ile görüşmeler 10 Temmuz'daki sekizinci oturumla bitti. Venedik ile 16, 21, 28 Haziran ve 12 Temmuz'da dört oturum yapıldı; Ruzzini, Avusturya'ya güvenerek Mora dahil kaybedilen her yeri ve iki yıllık tazminat istedi.",
  diplomatlar:[
    "Osmanlı: birinci delege Silâhdar İbrâhim Efendi (şıkk-ı sâni defterdarlığı pâyesiyle) · ikinci delege Yirmisekiz Çelebi Mehmed Efendi (şıkk-ı sâlis defterdarlığı pâyesiyle) · tercüman Eflak Voyvodası Yenaki (Johann Mavrokordato) Bey. Sadrazam Nevşehirli Damad İbrâhim Paşa yazışmaları yürüttü.",
    "Avusturya: saray savaş müşaviri Wirmond · eski İstanbul elçisi, saray müşaviri Talmann. Barış yetkisi Başvekil Prens Eugène'deydi.",
    "Venedik: Carlo Ruzzini.",
    "Aracılar — İngiltere: fevkalâde elçi Robert Sutton ve İstanbul elçisi Stanyan · Hollanda: elçi Jacobus Colyer."
  ],
  hukumler:[
    "AVUSTURYA (20 madde) · ilk yedi madde sınırlar; kesin tespit komiserlere bırakıldı. Bütün Banat, Oltu ırmağına kadar Küçük Eflak, Belgrad dahil kuzey Sırbistan ve Kuzey Bosna Avusturya'ya bırakıldı.",
    "Karşılıklı saldırılarda emniyetin sağlanması, esirlerin serbest bırakılması veya mübadelesi.",
    "Osmanlı ülkesindeki Katolikler ve Kudüs'teki Fransiskenler rahatça ibadet edebilecek, kilise açmaları engellenmeyecekti.",
    "Osmanlı, Rákóczi'nin oğlunu ve öteki Macar mültecilerini sınırdan uzak bir yere yerleştirecek; Avusturya ailelerini yanlarına gönderecekti.",
    "13. madde: ticaretin güvenliği; Cezayir, Tunus, Trablusgarp ve Ülgün korsanlarına Osmanlı engel olacaktı.",
    "Onay bir ay içinde, teyit ertesi ilkbaharda büyükelçilerle; son madde Kırım'ın da hükümlere uymasını şart koştu. Barış süresi 24 yıl.",
    "TİCARET ANTLAŞMASI (27 Temmuz, 20 madde): Avusturya tüccarı serbestçe alışveriş yapacak, bir defaya mahsus %3 gümrük ödeyecekti; bütün paralar geçerli, para ve değerli madenden gümrük alınmayacak; Avusturya liman ve ticaret yerlerinde konsolosluk açabilecek, Osmanlı da Avusturya'da şehbenderlik kurabilecekti; İranlı tüccara %5 gümrükle Avusturya'ya geçiş serbestliği.",
    "VENEDİK (26 madde) · ilk beş madde sınırlar: Mora, Suda ve İşşimolanga hiç anılmadı, yani Osmanlı'da kaldı. Osmanlı, savaşta aldığı Çuka (Cerigo) adasını, Bosna ile Ragusa arasında serbest bir yol bırakılması ve bu yoldaki üç palankanın Osmanlı sınırına alınması şartıyla iade etti. Butrinto, Preveze, Vonitsa (Voniçe) ve İfrindos Venedik'te kaldı.",
    "Venedik'in tazminat talebine karşılık gümrük vergisi %5'ten %3'e indirildi — TDV'ye göre bu antlaşmadaki tek yeni madde."
  ],
  metin:"İmzalayanlar — Osmanlı: Silâhdar İbrâhim Efendi ve Yirmisekiz Çelebi Mehmed Efendi (tercüman Yenaki Mavrokordato); Avusturya: Wirmond ve Talmann; Venedik: Carlo Ruzzini; aracılar: İngiltere'den Robert Sutton ve Stanyan, Hollanda'dan Jacobus Colyer. Antlaşmalar 22 Şâban 1130 / 21 Temmuz 1718'de imzalandı. Onaylar zamanında değiş tokuş edildi; delegeler Ağustos sonunda Pasarofça'dan ayrıldı, ordular yerlerine çekildi ve sınır tespiti ertesi yıla kadar bitti. 1719'da Avusturya İstanbul'a Wirmond'u, Osmanlı Viyana'ya Rumeli beylerbeyiliği pâyesiyle İbrâhim Paşa'yı büyükelçi gönderdi; iki devlet değerli hediyeler yolladı. Ticaret antlaşması gereği Kazgancızâde Ömer Ağa Viyana'ya şehbender oldu. Avusturya, Venedik ve Lehistan arasındaki, birine yapılan Osmanlı saldırısını birlikte karşılama ittifakı ise yürürlükte kaldı. Sırbistan sınırı 1739 Belgrad Antlaşması'yla yeniden düzeltildi ve Belgrad geri alındı.",
  kesinlik:"kesin",
  zincir:[],
  olay:["1718-07-21|Pasarofça"],
  kaynak:"TDV: pasarofca-antlasmasi (savaşın sebepleri, 13 Nisan 1716, Mustafa Paşa'nın teklifi, 11 Aralık 1717 mektubu, VI. Karl'ın şartları, 9 Mayıs 1718, görüşme yeri, heyetler ve aracılar, oturumlar, 21 Temmuz 1718, Avusturya/ticaret/Venedik antlaşmalarının maddeleri, onay ve elçilikler, değerlendirme) · ayrıca bk. ilgili ek okuma kartları antlasma-pasarofca-1718 ve sebep-sonuc-pasarofca-1718 · Hüseyin Onur Ercan, \"Pasarofça Antlaşması'nı Tarafları İçin Zorunlu Kılan Nedenler Üzerine Bir Değerlendirme\", SDÜ Fen-Edebiyat Fakültesi Sosyal Bilimler Dergisi 57 (Aralık 2022), s. 204-210 (tam metin okundu: https://dergipark.org.tr/tr/pub/sufesosbil/article/1174732)",
  ic_not:"'diplomatlar' alanı bu karta özgü yeni bir alan (DALGA-0058 3a talebi); arayüz göstermiyorsa diye özeti `metin`in başında da var. | K6 kısmî teyit (çift teyit DEĞİL): TDV pasarofca-antlasmasi + Şahin Allahverdi, Reyhan, «Pasarofça Müzakereleri ve Sınır Tahdidinde Yaşanan Diplomatik Krizler», SDÜ Fen-Edebiyat Fak. Sosyal Bilimler Dergisi 55 (2022) s. 292-307 (tam metin): heyetler (Wirmond, Talman, Ruzzini, Sutton, Colyer, tercüman Yanaki), 7 Haziran toplantısı, 24 yıllık barış, 21 Temmuz 1718 antlaşma günü, Rákóczi meselesi uyuşur; FARK: müzakere başlangıcı makalede 4 Haziran (TDV 5 Haziran); oturum günleri (14/15 Haziran, sekizinci oturum 26 Haziran, bitiş 10/19 Temmuz) kaynaklar arasında farklı. | K6 kısmî teyit (çift teyit DEĞİL): TDV pasarofca-antlasmasi 10 Temmuz 1718 sekizinci oturum; FARK/teyitsiz: kartın kendi kaynağı olduğundan bağımsız ikinci tanık sayılmadı, bağımsız akademik tam metin okunmadı | K6 çift teyit: Rauscher, Habsburgischer Protektionismus (Donauhandel Sonderdruck, Univ. Wien) s.87 — ticaret antlaşması 27 Temmuz 1718, gümrük %3, iki yönlü; Romanin, Storia documentata di Venezia VIII s.56-57 — Mora kaybı, Cerigo, Butrinto, Preveze, Vonitsa Venedik’te, Ragusa yolu, gümrük %5’ten %3’e. Tam metin; 21 Temmuz günü önceki turda (Allahverdi 2022). FARK: oturum günleri (önceki not); Romanin OCR’ında değiş tokuş günü 24 Temmuz okunuyor, görüntüden bakılmadı; konsolosluk ve İranlı tüccar %5 maddesi okunmadı. || TEK CİDDİ KAYNAK (Emre kararı 22.12.2026): Ercan, SDÜ FEF Sosyal Bilimler Dergisi 57 (2022), s. 204-210 — 23.12 HAVVA teyit (tam metin açıldı: Venedik'e savaş 1714-1715, Avusturya-Venedik ittifakı 13 Nisan 1716, Petervaradin ve Ali Paşa'nın şehadeti, Belgrad 18 Ağustos 1717, görüşmeler 5 Haziran-12 Temmuz 1718 (9 Habsburg + 4 Venedik oturumu), antlaşma 21 Temmuz 1718, Belgrad'ın 1739'da geri alınması). Ek: Allahverdi, SDÜ FEF SBD, Pasarofça Müzakereleri ve Sınır Tahdidinde Yaşanan Diplomatik Krizler (dergipark.org.tr/tr/pub/sufesosbil/article/1079940), Osmanlı murahhasları olarak Silahdar İbrahim Ağa ile darphane nâzırı Yirmisekiz Mehmed Efendi'yi verir (kartla uyuşur).", yayin_adayi:true },

// ═══ PARTİ 1 · 1333 – 1621 ═══════════════════════════════════════════════

// ── 1333 İZMİT ÖNÜNDEKİ ANTLAŞMA ─────────────────────────────────────────────
{ id:"antlasma4-izmit-1333", tur:"sebep-sonuc",
  baslik:"İzmit Antlaşması (1333): Bizans'ın Orhan Bey'e yıllık ödemesi",
  kisa:"Bizans imparatoru kuşatılmış bir şehri kurtarmak için savaşmak yerine her yıl altın ödemeyi seçti; Osmanlı beyi gözünde bu, Bizans'ın haraçgüzâr olması demekti.",
  sebep:{ b:"Orhan Bey'in büyük bir ordu ve mancınıklarla Nikomedia'yı (İzmit) kuşatması", t:"1333" },
  sonuc:{ b:"İzmit önünde Orhan ile III. Andronikos arasında antlaşma", t:"1333-08" },
  bag:"Önemi: Osmanlı-Bizans ilişkisinde ilk yazılı barış ve Bizans'ın Osmanlı'ya düzenli ödeme yaptığı ilk dönem. TDV'ye göre Bizans bununla Osmanlı emîrinin gözünde haraçgüzâr bir ülke durumuna düştü; ama antlaşma İzmit'i kurtarmadı, şehir dört yıl sonra düştü.",
  surec:"1329 Pelekanon zaferinden sonra Kocaeli kıyıları Üsküdar'a kadar Orhan'ın eline geçmişti. 1333 yazında Chalkidike'den dönen III. Andronikos, İzmit'in kuşatıldığını öğrenince donanmayla yardıma koştu. Filo şehre varmadan Orhan bir elçi heyeti gönderdi: imparator barışa razıysa çekilecek, değilse savaşa hazırdı. İmparator barışı seçti; iki hükümdar hediyeler gönderdi — Orhan atlar, av köpekleri, halı ve panter kürkü, imparator gümüş kaplar, yünlü-ipekli kumaşlar, bir at ve eyer örtüsü.",
  hukumler:[
    "Orhan imparatorun dostu olacak, Bizans'a tâbi şehirlere düşmanca harekete girişmeyecekti.",
    "Orhan İzmit kuşatmasından vazgeçecekti.",
    "Buna karşılık imparator Orhan'a her yıl 12.000 altın (hyperper) ödeyecekti."
  ],
  metin:"Antlaşma Zilhicce 733 / Ağustos 1333 tarihlidir ve Bizans kaynağı Kantakuzenos'a dayanır. Bizans'ın bu ödemesi, daha önce Germiyan beylerine akınları durdurmak için ödediği haraçla aynı işlevi görüyordu; TDV'ye göre bu rolü artık Osmanlı Beyliği üstlenmişti. Barış kalıcı olmadı: 1337'de imparator Arnavutluk'ta âsilerle uğraşırken Orhan İzmit'i yeniden kuşattı; şehrin hanımı kaleyi ahidnâme ile teslim etmek zorunda kaldı ve Süleyman Paşa İzmit'e vali oldu. 1357'deki başka bir antlaşmada imparatorun 'eski borçlarından' söz edilmesi, 1333'te taahhüt edilen yıllık ödemeye işaret eder.",
  kesinlik:"kesin",
  zincir:[],
  olay:["1333-08-01"],
  kaynak:"TDV: orhan (İzmit kuşatması, antlaşma şartları, 12.000 hyperper, Zilhicce 733) · TDV: izmit",
  ic_not:"Madde t:1333-08-01 ay hassasiyetinde (TDV 'Ağustos 1333'); gün kaynakta yok. | K6 kısmî teyit (çift teyit DEĞİL): TDV orhan 1333, yılda 12.000 altın; FARK/teyitsiz: kartın kendi kaynağı olduğundan bağımsız ikinci tanık sayılmadı, bağımsız akademik tam metin okunmadı | K6 kısmî teyit (çift teyit DEĞİL): Kantakouzenos, Historiae II.24 (Bonn neşri, Schopen 1828, s. 447-448, Grekçe+Latince tam metin) — Orhan elçi gönderip barış istedi, imparator kabul etti; Orhan imparatorun dostu olacak, Bizans'a tâbi doğu şehirlerine zarar vermeyecek, karşılıklı hediyeler (atlar, av köpekleri, halı, panter derisi; gümüş kap, kumaş). FARK: yıllık 12.000 hyperper bu metinde YOK; 733 H/Ağustos 1333 tarihi de metinde yok. Kantakouzenos kartın dayandığı gelenektir, bağımsız ikinci kaynak sayılmadı. || 18.12 TEYİT2-3 [kismi]: İçerik kartla aynı: 733 (1333) yazında III. Andronikos Chalkidike'den dönerken Orhan'ın Nikomedia'yı büyük ordu ve mancınıklarla kuşattığını öğrenir, filo yoldayken Orhan elçi heyeti gönderir, imparator barışa razı olur, hediyeleşme (atlar, halı, panter derisi / gümüş kaplar, kumaşlar, at ve eyer örtüsü), imparator yılda 12.000 altın (hyperper) ödemeyi taahhüt eder, antlaşma 'Zilhicce 733 / Ağustos 1333', 1337'de Orhan İzmit'i yeniden kuşatır, Süleyman Paşa vali olur. ANCAK bu metin kartın kendi kaynağı olan TDV Orhan maddesiyle (İnalcık) aynı yazar ve aynı cümle yapısındadır ve ikisi de tek Bizans kaynağına (Kantakuzenos) dayanır; bağımsız ikinci akademik kaynak değildir, çift teyit sayılmaz. Gregoras (Bonn) ve Foss 2022 okunamadı; Ağustos 1333 günü yine gün değil ay teyidi. Mevcut günün (1333-08-01) 'ay hassasiyeti' beyanı korunmalı. [k2: Belleten 73/266 (Nisan 2009) 'Osmanlı Sultanı Orhan (1324-1362) Avrupa'da Yerleşme' (belleten.gov.tr/tam-metin/80/tur; HTML tam metin okundu; Kantakuzenos II s. 89-90'a dayanır)]" },

// ── 1352 CENEVİZ İTTİFAKI VE İLK KAPİTÜLASYON ───────────────────────────────
{ id:"antlasma4-ceneviz-1352", tur:"sebep-sonuc",
  baslik:"Osmanlı-Ceneviz ittifakı ve ilk kapitülasyon (1352)",
  kisa:"Boğaz'da Venedik'e karşı savaşan Cenevizliler için Orhan doğal bir müttefikti; karşılığında verilen ilk ticaret imtiyazı, Osmanlı kapitülasyonlarının başlangıcı oldu.",
  sebep:{ b:"1351-1355 Ceneviz-Venedik savaşı: Venedik donanmasının Pera'yı (Galata) kuşatması", t:"1351" },
  sonuc:{ b:"Orhan ile Cenevizliler arasında ittifak ve ilk Osmanlı kapitülasyonu", t:"1352" },
  bag:"Önemi: Osmanlı'nın bir Latin devletine verdiği ilk ticaret imtiyazıdır; metni kayıptır ama 1387 ahidnâmesi onu yeniler. Siyasî önemi daha büyüktür: Ceneviz desteği, Osmanlı kuvvetlerinin Rumeli yakasına geçip yerleşmesini kolaylaştırdı.",
  surec:"Boğaz'ın doğu kıyısı Üsküdar'dan Yoros'a kadar Orhan'ın elindeydi ve Pera'daki Ceneviz kolonisi ancak onunla iş birliği yaparak Venedik-Bizans-Aragon ittifakına dayanabilirdi. Ceneviz kaynakları Kasım 1351'de Orhan'ın elçilerinden söz eder; mektup ve elçi trafiği bir anlaşmanın varlığını gösterir. Orhan Pera'yı savunmak üzere 1000 okçu gönderdi, Ceneviz donanması erzakını Osmanlı limanlarından aldı ve Şubat 1352 Boğaz deniz savaşında Orhan Üsküdar'da kuvvet yığarak Cenevizlileri destekledi.",
  hukumler:[
    "Cenevizlilere Osmanlı topraklarında ticaret imtiyazı tanındı (ilk kapitülasyon — metni günümüze ulaşmadı).",
    "Ceneviz donanması Osmanlı limanlarından serbestçe erzak alabildi.",
    "Fiilî sonuç: Cenevizliler ücret karşılığı Osmanlı kuvvetlerini gemileriyle karşı sahile taşımayı kabul etti."
  ],
  metin:"Venedik-Katalan donanması İstanbul'dan çekilince yalnız kalan Bizans, 6 Mayıs 1352'de Orhan ve Cenevizlilerle barış imzalamak zorunda kaldı. TDV'ye göre Ceneviz-Venedik savaşının yarattığı şartlar olmasaydı Osmanlıların Rumeli yakasında yerleşmesi kolay olmazdı; Gelibolu yarımadasındaki ilk fetihler de bu tarihlere denk gelir. Papa, Cenevizlileri Haçlı ittifakına çekmek için 1355'te Orhan'a verdikleri taahhütlerin hükümsüz olduğunu bildirdi. İmtiyaz geleneği sonraki iki yüzyılda Venedik, Fransa, İngiltere ve Hollanda'ya genişleyecekti.",
  kesinlik:"kesin",
  zincir:[],
  olay:["1352-01-01|Ceneviz","1352-05-01|Orhan Gazi"],
  kaynak:"TDV: orhan (Boğaz savaşı, ittifak, 'ilk kapitülasyon 1352 başları', 6 Mayıs 1352 barışı) · TDV: imtiyazat (1352 kapitülasyonu, metnin kaybı)",
  ic_not:"TDV imtiyazın tarihini '1352 başları' diye veriyor; madde t:1352-01-01 yıl hassasiyetinde. | K6 kısmî teyit (çift teyit DEĞİL): TDV orhan, imtiyazat + Güngör, PhD tezi, SOAS 2022, ilgili bölüm (Fleet ve Zachariadou'ya dayanarak) okundu: Cenevizlilerin Osmanlılarla 1351 kışında antlaşma yaptığı bilinir; metin günümüze ulaşmadı; FARK: Güngör 1351 kışı der, kart TDV'ye uyup 1352 başı yazıyor (muhtemelen yıl hesabı); 6 Mayıs 1352 barışı, 1000 okçu, Boğaz savaşı bu kaynakta yok; İnalcık Belleten 2009 TDV ile aynı yazar olduğundan sayılmadı | K6 kısmî teyit (çift teyit DEĞİL): TDV ceneviz 1352 başlarında antlaşma, metin günümüze ulaşmadı; FARK/teyitsiz: kartın kendi kaynağı olduğundan bağımsız ikinci tanık sayılmadı, bağımsız akademik tam metin okunmadı | K6 çift teyit: TDV orhan/imtiyazat + Mercan, From the Genoese to the Perots, Tarih İncelemeleri Dergisi 36/2 (2021) s.598, tam metin: 1351-52 Orhan-Ceneviz antlaşması, metni elde yok, imtiyazlar 1387de yenilendi, Osmanlı askerî desteği ve Ceneviz geçiş yardımı. FARK: Mercan yılı 1351-52 (presumably) verir; 1000 okçu, Boğaz savaşı günü ve 6 Mayısta Orhanın barışı okunan yerde yok (6 Mayıs 1352 Ceneviz-Bizans barışı)." },

// ── 1387 OSMANLI-CENEVİZ AHİDNÂMESİ ──────────────────────────────────────────
{ id:"antlasma4-ceneviz-1387", tur:"sebep-sonuc",
  baslik:"Osmanlı-Ceneviz ahidnâmesi (1387)",
  kisa:"Metni bugüne ulaşan en eski Osmanlı ahidnâmesi: bir düğün şenliğinin ortasında, otuz beş yıllık Ceneviz dostluğu kâğıda geçirildi.",
  sebep:{ b:"Tenedos (Bozcaada) yüzünden alevlenen Venedik-Ceneviz rekabetinde I. Murad'ın Cenevizlileri desteklemesi", t:"1381" },
  sonuc:{ b:"Pera'dan gelen Ceneviz elçileriyle 1352 ticaret anlaşmasının yenilenmesi", t:"1387-06" },
  bag:"Önemi: TDV'ye göre elde metni bulunan ilk Osmanlı dostluk ve ticaret ahidnâmesidir. Bir beyliğin yabancı bir devletle ilişkisini vergi oranları ve esir muamelesi gibi somut hükümlere bağlaması, sonraki kapitülasyonların şablonunu verdi.",
  surec:"I. Murad Venedik-Ceneviz çekişmesinde donanmasından yararlandığı Ceneviz'i destekliyordu; Cenevizliler Osmanlı limanlarını serbestçe kullanıyordu. 1387 baharında Yenişehir Sarayı'na gelen padişah o yaz büyük bir düğün düzenledi: imparatorun kızlarını kendine ve oğulları Bayezid ile Yâkub'a eş olarak aldı, Bayezid'in üç oğlunu sünnet ettirdi. Pera'dan gelen Ceneviz elçileriyle 1352 anlaşması bu şenlik sırasında yenilendi (Haziran 1387).",
  hukumler:[
    "İki devlet arasında tespit edilen vergiler ödenerek serbest ticaret yapılacaktı.",
    "Esirlere yapılacak muamele belirlendi.",
    "Orhan Gazi ile yapılmış (1352) anlaşma yenilendi."
  ],
  metin:"Anlaşmadan birkaç ay sonra Cenevizliler, Sakız'daki Maona, Rodos şövalyeleri ve Midilli'deki Gattilusiler Osmanlılara karşı bir ittifak içine girdi; yani ahidnâme Ceneviz dünyasının bütününü bağlamadı. TDV, Türklerle Cenevizliler arasında 1385'te gizli bir anlaşma yapıldığı tezini metin bulunmadığı için kabul edilmesi güç sayar ve ilk dostluk-ticaret anlaşması olarak 1387 ahidnâmesini esas alır.",
  kesinlik:"kesin",
  zincir:[],
  olay:["1387-06-08|Ceneviz","1387-06-08|Murad"],
  kaynak:"TDV: ceneviz (8 Haziran 1387, hükümler, 1385 tezinin reddi) · TDV: imtiyazat (19 Cemâziyelevvel 789) · TDV: murad-i (Yenişehir düğünü sırasında yenilenmesi)",
  ic_not:"🔴 GÜN ÇELİŞKİSİ, hüküm verilmedi: TDV ceneviz '8 Haziran 1387', TDV imtiyazat '19 Cemâziyelevvel 789 (7 Haziran 1387)'. Madde t:1387-06-08. Bir günlük fark muhtemelen hicrî-milâdî çevrimidir; kaynak ayırmıyor. | K6 kısmî teyit (çift teyit DEĞİL): TDV ceneviz, imtiyazat, murad-i + Güngör, PhD tezi, SOAS 2022 (Fleet, BSOAS 56, 1993 s. 13-33'e dayanır), okundu: 1387 Murad I-Ceneviz antlaşması, madde 1 Orhan dönemi anlaşmalarını yeniler, serbest ticaret olağan vergiyle, Pera'daki Osmanlı tüccarına vergi indirimi; FARK: gün (8/7 Haziran) ve Yenişehir düğünü bu kaynakta yok, gün çelişkisi çözülmedi; Fleet birincil makalesi okunmadı | K6 kısmî teyit (çift teyit DEĞİL): TDV ceneviz 8 Haziran 1387; FARK/teyitsiz: kartın kendi kaynağı olduğundan bağımsız ikinci tanık sayılmadı, bağımsız akademik tam metin okunmadı | K6 çift teyit: TDV ceneviz + Mercan, Tarih İncelemeleri Dergisi 36/2 (2021) s.598 ve dn.45, tam metin: I. Murad-Ceneviz antlaşması 8 Haziran 1387 (Belgrano 1877-84, belge XXX; Fleet 1993), 1351-52 imtiyazlarını yeniler, serbest ticaret, Perada Osmanlı tüccarına vergi muafiyeti. FARK: Yenişehir düğünü ve esir hükmü bu metinde yok. 7/8 Haziran farkında belge neşrine dayanan 8 Haziran desteklenir." },

// ── 1403 GELİBOLU ANTLAŞMASI ────────────────────────────────────────────────
{ id:"antlasma4-gelibolu-1403", tur:"sebep-sonuc",
  baslik:"Gelibolu Antlaşması (1403): Süleyman Çelebi'nin Bizans'a tavizleri",
  kisa:"Ankara bozgunundan sonra Rumeli'de tutunmak isteyen bir şehzade, tahtın bedelini toprakla ödedi: Selanik ve Karadeniz kıyıları Bizans'a döndü, haraç kalktı.",
  sebep:{ b:"Ankara Savaşı (1402) ve Osmanlı şehzadeleri arasında taht mücadelesi (Fetret devri)", t:"1402-07-28" },
  sonuc:{ b:"Süleyman Çelebi ile Bizans İmparatoru Manuel arasında Gelibolu Antlaşması", t:"1403-02" },
  bag:"Önemi: Fetret devrinin belirleyici belgesi. TDV'ye göre bundan sonra Bizans Anadolu ile Rumeli arasındaki geçişleri kontrol etti ve rakip şehzadelerin hepsinin itimadını koruyarak merkezî bir rol oynadı; Selanik I. Mehmed dönemi boyunca Bizans'ta kaldı.",
  surec:"Ankara'dan kaçan Süleyman Çelebi arşivleri, ailesini, küçük kardeşi Kasım ile kız kardeşi Fatma Sultan'ı alıp Gemlik'ten Güzelcehisar'a (Anadoluhisarı) geçti. İmparator Manuel ile anlaşarak Gelibolu'ya geçti ve antlaşmayı orada imzaladı. Kardeşini ve kız kardeşini rehine olarak İstanbul'da bıraktı, Edirne'ye geçip hükümdarlığını ilân etti. Durumunu güçlendirmek için Haziran 1403'te Venedik ve Cenevizlilerle de ticarî imtiyaz içeren bir anlaşma yaptı.",
  hukumler:[
    "Anadolu yakasında Kartal, Pendik ve Gebze ile bazı adalar Bizans'a bırakıldı.",
    "Misivri'ye kadar Karadeniz kıyıları Bizans'a bırakıldı.",
    "Rumeli'de Selanik ve Tesalya Bizans'a terk edildi.",
    "Bizans'ın o zamana kadar Osmanlılara ödediği vergi kaldırıldı.",
    "(Aynı yıl ayrıca) Venedik, Bizans, Ceneviz ve Rodos şövalyelerinden oluşan ittifak üyelerine önemli ticaret imtiyazları verildi."
  ],
  metin:"Selanik Ankara bozgunundan hemen sonra fiilen Bizans'ın eline geçmişti; antlaşma bunu resmîleştirdi. Osmanlılar antlaşmayı Bizans'ın Boğazlar üzerinden şehzadelerin geçişini denetlemesi olarak yorumladı: Süleyman'ın bıraktığı rehineler ve Orhan Çelebi gibi şehzadeler, Bizans'ın elinde bir koz oldu. II. Murad tahta geçince Selanik'i abluka altına aldı; koruyamadığı şehri Bizans 1423'te Venedik'e sattı ve şehir 1430'da Osmanlılara geçti.",
  kesinlik:"kesin",
  zincir:[],
  olay:["1403-06-01|Selanik","1403-06-15|Gelibolu","1403-02-01|Gelibolu","1403-02-01|Süleyman Çelebi"],
  kaynak:"TDV: fetret-devri (Gelibolu Antlaşması Şubat 1403, hükümler, Haziran 1403 Venedik-Ceneviz anlaşması) · TDV: selanik (Selanik'in 1403'te resmen Bizans'a geçişi) · TDV: imtiyazat (806/1403 antlaşmasında ittifak üyelerine imtiyaz) · TDV: mehmed-i (antlaşmanın Osmanlılarca yorumu)",
  ic_not:"🔴 TARİH FARKI — madde dosyası UYGULA'nın değil, dokunulmadı: TDV fetret-devri Gelibolu Antlaşması'nı ŞUBAT 1403'e koyuyor; Haziran 1403 Venedik ve Cenevizlilerle yapılan ticaret anlaşmasıdır. Çekirdekte İKİ madde var ve ikisi de Haziran'da: olaylar_ek.js 1403-06-01 'Süleyman Çelebi – Bizans antlaşması: Selanik'in iadesi' ve olaylar_ek3.js 1403-06-15 'Gelibolu Antlaşması — Bizans'a tavizler'. Kart ikisine de bağlandı; iki maddenin tek olay olduğu ve gününün Şubat olması gerektiği ayrıca koordinatöre bildirildi. TDV emir-suleyman gövdesi alınamadı (0 karakter). | K6 kısmî teyit (çift teyit DEĞİL): Dennis, 1403 Tarihli Bizans-Türk Antlaşması (OCP 33, 1967; çev. Delilbaşı), DergiPark tam metin: Süleyman'ın antlaşması Ocak/Şubat 1403'te Gelibolu'da yapıldı (Venedik arşiv belgeleri), Selanik, Kalamarya, Halkidikya, Panidos-Misivri karadeniz kıyısı Bizans'a, haraç yok, Manuel onayı Haziran 1403; Delilbaşı Belleten 1976 girişi de Selanik iadesini teyit eder. FARK: Dennis'te Venedik/Ceneviz/Rodos aynı Ocak-Şubat antlaşmasının tarafıdır (kart bunu Haziran 1403 ayrı anlaşma sayar); Tesalya, Kartal-Pendik-Gebze ve rehine (Kasım, Fatma) metinde doğrulanmadı | K6 kısmî teyit (çift teyit DEĞİL): TDV fetret-devri Gelibolu Şubat 1403, Venedik-Ceneviz Haziran 1403; FARK/teyitsiz: kartın kendi kaynağı olduğundan bağımsız ikinci tanık sayılmadı, bağımsız akademik tam metin okunmadı | K6 kısmî teyit (çift teyit DEĞİL): Kılıç, Uludağ Fen-Edebiyat Sosyal Bilimler Dergisi 14/25 (2013) s.247-248, tam metin: Ocak/Şubat 1403 antlaşması, Manuel onayı 9 Haziran, Selanik, Halkidikya, Panidos-Misivri kıyısı Bizansa, haraç kalktı (Dennise dayanır, bağımsız sayılmadı). FARK: Venedik, Ceneviz, Rodos aynı antlaşmanın tarafı. Tesalya, Kartal-Pendik-Gebze ve rehineler doğrulanmadı. || 18.12 TEYİT2-3 [kismi]: Uyuşan: antlaşma Venedik arabuluculuğuyla 1403 yılının Ocak veya Şubat ayında yapıldı; II. Manuel 9 Haziran 1403'te İstanbul'a gelince onayladı; I. Mehmed 1413'te antlaşmayı onayladı. Kartın sonuc t:1403-02 bu nedenle doğru. ÇELİŞKİ: makale dipnot 1'de Venedik, Ceneviz, Nakşa Dükü ve Rodos Şövalyelerini 1403 Antlaşması'nın tarafları sayar; kartın bag/surec alanındaki 'Haziran 1403'te Venedik ve Cenevizlilerle ayrı ticari anlaşma' anlatımı bu kaynakla uyuşmaz, aynı antlaşmanın tarafları olarak yeniden yazılmalı. Düzeltilecek alan: olay listesindeki 1403-06-01|Selanik ve 1403-06-15|Gelibolu günleri; antlaşma Ocak/Şubat 1403 (gün yok, yıl-ay hassasiyeti), Haziran yalnız Manuel'in 9 Haziran 1403 onayıdır. Hükümlerdeki Kartal-Pendik-Gebze ve Misivri ayrıntısı ile Kastritsis bu turda okunmadı. [k2: F. K. Mollaoğlu, «Düzmece Olarak Anılan Mustafa Çelebi ve Bizans (1415-1416/17)», Ankara Üniv. DTCF Dergisi 49/2 (2009) s.173-185, DergiPark article-file/2153301 (tam metin okundu; Dennis 1971-78 çev. ve Barker 1969'a dayanır, bağımsızlığı sınırlı)]" },

// ── 1415 KARAMANOĞULLARI İLE ANTLAŞMA ───────────────────────────────────────
{ id:"antlasma4-karaman-1415", tur:"sebep-sonuc",
  baslik:"Karamanoğulları ile barış (1415)",
  kisa:"Rumeli'de kardeşiyle savaşırken Bursa'yı yakan komşusuna Çelebi Mehmed, birliği sağlar sağlamaz Konya surlarının önünde cevap verdi.",
  sebep:{ b:"Karaman Beyi Mehmed'in, Çelebi Mehmed Rumeli'de Mûsâ'ya karşı savaşırken Bursa'yı otuz bir gün kuşatıp yakması", t:"1413" },
  sonuc:{ b:"Konya kuşatması ve Karamanoğlu'nun barış istemesi", t:"1415-03" },
  bag:"Önemi: Fetret devrinden çıkan Osmanlı Devleti'nin Anadolu'daki en güçlü rakibine karşı ilk kazancı. TDV'ye göre bununla birlikte Osmanlı idaresi Anadolu ve Rumeli'de bir hükümdarın emri altında yeniden birleşti.",
  surec:"Çelebi Mehmed Karaman seferine çıkmadan önce, Karamanlıların hâmisi sayılan Memlük sultanına pahalı hediyelerle bir elçi gönderdi (İnegöl'den yazdığı mektup Şubat 1415 ortalarına tarihlidir). Candaroğlu İsfendiyar da bağlılık bildirip sefere yardımcı kuvvet göndermeyi vaad etmişti. Mehmed Karamanlıları yendi ve Konya'yı kuşattı (Muharrem 818 / Mart 1415); Karamanoğlu barış istedi.",
  hukumler:[
    "Hamîd-ili (Isparta yöresi) Osmanlı topraklarına katıldı.",
    "Said-ili toprakları Osmanlı ülkesine katıldı."
  ],
  metin:"Barış kalıcı olmadı: 1417'de Karaman'a yeniden sefer düzenlendi (hasta olan padişah yerine Bayezid Paşa kumanda etti) ve Karaman beyi yakalandı. TDV ilk Osmanlı derlemelerinde Karaman'a yapılan çeşitli seferlerin birbirine karıştırıldığını hatırlatır. Karaman meselesi II. Murad döneminde de sürdü; 1423'te tahta çıkmasına yardım edilen İbrâhim Bey Hamîd-ili'ni bırakıp Osmanlı tâbiliğini kabul edecekti.",
  kesinlik:"kesin",
  zincir:[],
  olay:["1415-03-01|Karaman"],
  kaynak:"TDV: mehmed-i (Bursa kuşatması, Memlük'e elçi, Konya kuşatması Mart 1415, barış ve toprak kazançları) · TDV: murad-ii (1423 İbrâhim Bey antlaşması)",
  ic_not:"TDV antlaşmanın gününü vermiyor; 'Muharrem 818 / Mart 1415' kuşatmanın tarihidir. Madde t:1415-03-01 ay hassasiyetinde. | K6 kısmî teyit (çift teyit DEĞİL): yalnız sebep tarafı; Belleten 78/283 (Aralık 2014), «Çağdaş Kaynaklarda Ankara Savaşı Sonrası Bursa Sarayı'nın Yağmalanması», Karamanoğlu Mehmed Bey'in Rumeli'de Mûsâ ile mücadele sırasında Bursa'yı 31 gün kuşatması, İvaz Paşa'nın savunması, Mûsâ'nın cenazesi gelince kuşatmayı kaldırması TDV ile uyuşuyor. Konya kuşatması (Mart 1415), barış ve Hamîd-ili/Said-ili iddiaları ikinci kaynakta okunmadı; FARK: yok (bu kısımlar için ikinci kaynak bulunamadı). | K6 kısmî teyit (çift teyit DEĞİL): TDV mehmed-i Konya kuşatması Muharrem 818 / Mart-Nisan 1415; FARK/teyitsiz: kartın kendi kaynağı olduğundan bağımsız ikinci tanık sayılmadı, bağımsız akademik tam metin okunmadı | K6 çift teyit: TDV mehmed-i + Elâm, Bizans-Osmanlı İlişkilerinde Sözde Barış Dönemi, History Studies 13/4 (2021) s.1214-1215, tam metin: Muharrem 818 (13 Mart-11 Nisan 1415) Konya kuşatması, Memlük sultanına elçi, Hamid-ili ve Said-ili ilhakı (Turan takvimleri, Âşıkpaşazade, Neşrî; İnalcığa da atıf). FARK: Elâm Karaman beyinin esir edildiğini de yazar; aktarımı iki sefer arasında karışık. || TEK CİDDİ KAYNAK (Emre kararı 22.12.2026): TDV mehmed-i + Elâm, History Studies 13/4 (2021) s.1214-1215 (tam metin) — 23.12 HAVVA sınıflama (okunmadı sözü yan not); gün teyitsiz (düzeltme adayı).", yayin_adayi:true },

// ── 1424 II. MURAD – BİZANS BARIŞI ─────────────────────────────────────────
{ id:"antlasma4-bizans-1424", tur:"sebep-sonuc",
  baslik:"II. Murad-Bizans barışı (1424)",
  kisa:"Selanik'i Venedik'e devreden Bizans, İstanbul'un da aynı yola gideceği korkusunu doğurdu; barış onu yeniden haraç ödemeye bağladı.",
  sebep:{ b:"Venedik'in anlaşmayla Selanik'in idaresini devralması ve Osmanlı'ya karşı ittifak arayışı", t:"1423" },
  sonuc:{ b:"II. Murad ile Bizans imparatoru arasında barış — Bizans yeniden haraç ödemeyi kabul etti", t:"1424-02-22" },
  bag:"Önemi: Fetret devrinde Bizans'a dönen kıyıların büyük kısmı geri alındı ve Bizans yeniden haraçgüzâr oldu. TDV, II. Murad döneminin sonunda Bizans'ı Bosna kralı ve Mora despotlarıyla birlikte haraç ödeyen tâbiler arasında sayar.",
  surec:"Bizans'ın Selanik'i Venedik'e bırakması (1423 yazı) yeni bir bunalım doğurdu. Venedik bir yandan Osmanlıların Selanik işgalini tanıması için yıllık haraç teklif ediyor, bir yandan Loredano komutasındaki donanmasını Gelibolu karşısına gönderiyor, İzmir Beyi Cüneyd, Eflak beyi ve Macar kralıyla genel bir taarruz ittifakı hazırlıyordu. Osmanlılar İstanbul'un da Venediklilere teslim edileceğinden endişe etti. Barış Cenevizlilerin aracılığıyla imzalandı.",
  hukumler:[
    "İmparator yılda 300.000 akçe haraç ödeyecekti.",
    "Misivri ve Terkos hisarları hariç, Marmara, Ege ve Karadeniz kıyılarında 1402'den sonra aldığı yerleri geri verecekti."
  ],
  metin:"Antlaşma 21 Rebîülevvel 827 / 22 Şubat 1424 tarihlidir. Barış Osmanlılara Anadolu'da İzmir Beyi Cüneyd'e karşı ellerini serbest bıraktı. Venedik'le çekişme ise 1430'da Selanik'in Osmanlılarca alınmasıyla bitti; 1430 antlaşmasıyla Selanik'teki Osmanlı hâkimiyeti tanındı.",
  kesinlik:"kesin",
  zincir:[],
  olay:["1424-02-22|Bizans","1424-02-22|tâbiyet"],
  kaynak:"TDV: murad-ii (Selanik bunalımı, Ceneviz aracılığı, 21 Rebîülevvel 827 / 22 Şubat 1424, 300.000 akçe, iade edilen yerler)",
  ic_not:"kısmî teyit (çift teyit DEĞİL): TDV murad-ii + Delilbaşı, Selânik'in Venedik İdaresine Geçmesi ve Osmanlı-Venedik Savaşı (1423-1430), Belleten (TTK), s. 577, tam metin okundu: Cenevizlilerin aracılığıyla 22 Şubat 1424 barışı, yıllık 300.000 akçe, 1402'den sonra alınan kıyıların iadesi uyuşuyor; FARK: Delilbaşı iade dışı bırakılan hisarları Misivri ve Terkos yazar (kart: Silivri ve Terkos); dayanağı Dukas ve İslâm Ansiklopedisi Murad II maddesi olduğundan tam bağımsız sayılmadı | K6 kısmî teyit (çift teyit DEĞİL): Doukas, Decline and Fall of Byzantium (Magoulias çev., 1975) s.167 tam metin okundu: yıllık 300.000 gümüş haraç uyuşuyor; FARK: iade dışı kalan kaleler Mesembria ve Derkoi (Misivri-Terkos), TDV murad-ii Silivri-Terkos der; 100.000 düka iddiası için tanık yok | K6 kısmî teyit (çift teyit DEĞİL): Kılıç, Byzantine-Ottoman Relations in Early 1420s, Uludağ Fen-Edebiyat Sosyal Bilimler Dergisi 14/25 (2013) s.262-263, tam metin: 22 Şubat 1424 antlaşması, yıllık 300.000 akçe, Karadeniz kıyısı kentlerinin iadesi (Sphrantzes, Doukas, Barker, Imber); tarih ve tutar TDV ile uyuşuyor. FARK: iade dışı kaleler Mesembria ve Derkoi (Misivri-Terkos); kartta Silivri-Terkos. | HAKEM (MAC 16.12, Ç-K6-T2A-1): hariç tutulanlar Misivri (Mesembria) ve Terkos (Derkoi), haraç 300.000 akçe — Delilbaşı, Belleten (tam-metin 1431) + Uludağ Üniv. tezi (Dukas'a dayanır); TDV'nin 'Silivri'si düzeltildi. || 18.12 TEYİT2-3 [cift]: TEYİT: Delilbaşı 'Cenevizlilerin aracılığı ile 22 Şubat 1424'de barış anlaşması imzalandı' yazar (kart sonuc.t 1424-02-22 ve Ceneviz aracılığı aynı); yıllık 300.000 akçe haraç aynı; 1402'den sonra Marmara, Ege ve Karadeniz kıyılarında alınan yerlerin geri verilmesi aynı; Selanik'in Venedik'e devri (Despot Andronikos teklif, Venedik temsilcileri Eylül 1423'te şehre ulaştı) ve Venedik'in ittifak arayışı (Cüneyd Bey teklifi, Macar Kralı Sigismund ile 11 Ekim 1426 beş yıllık anlaşma) kartla uyumlu. DÜZELTİLECEK ALAN: kartın hukumler maddesi 'Silivri ve Terkos hisarları hariç' diyor; Delilbaşı 'Misivri (Mesembria) ve Terkos hisarları hariç' yazar; Silivri (Selymbria) ile Misivri ayrı yerdir, doğru değer Misivri ve Terkos. Delilbaşı imparator adını vermiyor (kart genel 'Bizans imparatoru' diyor, bu nedenle sorun yok; arama özeti Manuel II diyor, açılmadı). [k2: Melek Delilbaşı, 'Selânik'in Venedik İdaresine Geçmesi ve Osmanlı-Venedik Savaşı (1423-1430)', Belleten 40/160 (Ekim 1976) s. 573-588 (belleten.gov.tr/tam-metin/1431/tur; ilgili bölüm okundu; arama özetinde ikinci Belleten makalesi de 300.000 akçeyi doğruladı, açılmadı)] || 19.12 DÜZELTME (çift teyit: TDV murad-ii + Delilbaşı, Belleten 40/160 (1976) s. 573-588): hükümlerdeki 'Silivri ve Terkos' ifadesi 'Misivri (Mesembria) ve Terkos' olarak düzeltildi; Delilbaşı metni Misivri der, Silivri geçmez." },

// ── 1444 EDİRNE-SEGEDİN ANTLAŞMASI ─────────────────────────────────────────
{ id:"antlasma4-edirne-segedin-1444", tur:"sebep-sonuc",
  baslik:"Edirne-Segedin Antlaşması (1444)",
  kisa:"Padişah antlaşmanın gereğini yerine getirdi, Sırp despotu topraklarını geri aldı; ama Macar kralının yemini bozduruldu ve barış dört ay içinde Varna'ya döndü.",
  sebep:{ b:"'Uzun Sefer': Hunyadi Yanko ve Macar kralının Niş ve Sofya'yı alıp Balkan geçitlerine dayanması", t:"1443-10" },
  sonuc:{ b:"Edirne'de Macar, Sırp ve Hunyadi elçileriyle anlaşma", t:"1444-06-12" },
  bag:"Önemi: Osmanlı'nın Sırbistan'ı bir kez daha despotluk olarak iade ettiği antlaşma. Bozulması Varna Haçlı seferine ve 10 Kasım 1444 zaferine yol açtı; Haçlıların Balkanlar'dan Osmanlıları atma umudu orada söndü.",
  surec:"Hunyadi (Yanko) Ekim 1443'te Tuna'yı aşıp Rumeli kuvvetlerini bozdu; II. Murad onu Zlatitsa (İzlâdi) geçidinde 24 Kasım 1443'te durdurdu. Aynı sırada Karamanoğlu Akşehir ve Beyşehir'i işgal etmişti. II. Murad Ocak 1444'te Macarlarla ateşkes için temasa geçti; eşi Mara Sultan (Sırp despotunun kızı) bunda önemli rol oynadı. Kral, Yanko ve despotun elçileri Edirne'de anlaşmayı imzaladı (24 Safer 848 / 12 Haziran 1444). TDV Segedin maddesine göre antlaşma 1444 Temmuz sonlarında Segedin'de (bazılarına göre Nagyvárad'da) kral tarafından tasdik edildi.",
  hukumler:[
    "Sırp Despotluğu, Stefan'ın öldüğü 1427'deki haliyle (Güvercinlik dahil) Vılkoğlu'na (Brankoviç) geri verilecekti.",
    "Taraflar Tuna'yı aşmayacaktı.",
    "Bulgaristan üzerinde padişahın hâkimiyeti tanınacaktı.",
    "Eflak beyi padişaha tâbi kalıp vergi verecek, ancak padişahın yanına gitme görevinden affolunacaktı."
  ],
  metin:"II. Murad despota topraklarını iade etti ve antlaşma maddelerini yerine getirdi. Ancak TDV'ye göre Bizans imparatoru, Venedik, papalık ve Yanko kesin darbeyi vurmanın zamanı geldiğini düşünerek Macar kralına Segedin'de verdiği yemini bozdurdu; kral 4 Ağustos 1444'te Haçlı seferine çıkacağını teyit etti. Bu haber Edirne'de telaşa yol açtı. Sefer 10 Kasım 1444'te Varna'da Osmanlı zaferiyle sona erdi. Semendire'nin Sırbistan'a fiilî iadesi 1444 yazına düşer.",
  kesinlik:"kesin",
  zincir:[],
  olay:["1444-06-12|Edirne-Segedin","1444-08-15|Semendire","1444-11-10|Varna Zaferi","1444-08-15|Segedin"],
  kaynak:"TDV: murad-ii (Uzun Sefer, ateşkes temasları, 24 Safer 848 / 12 Haziran 1444 Edirne anlaşması ve hükümleri, yeminin bozdurulması, 4 Ağustos 1444) · TDV: segedin (Temmuz 1444 sonlarında Segedin'de antlaşma/tasdik)",
  ic_not:"Edirne (12 Haziran) ile Segedin (Temmuz sonu) iki ayrı aşamadır: biri elçilerin imzası, öteki kralın tasdiki/yemini. 'Edirne-Segedin' adı ikisini birleştirir. | K6 kısmî teyit (çift teyit DEĞİL): Babinger, Von Amurath zu Amurath (çev. Ercan), Harp Tarihi Dergisi 7 (2023) s.179-221, tam metin: II. Murad 12 Haziran 1444'te on yıllık ateşkes mektubunu elçilere verdi, Branković ile anlaşma, Karaman baskısı ve Mara Sultan'ın rolü, kralın Segedin'de teyidi (Temmuz sonu), Semendire ve Güvercinlik iadesi, despotun 22 Ağustos'ta Semendire'ye girişi, 4 Ağustos yemin bozma; FARK/okunmayan: hüküm listesi maddeleri (Bulgaristan, Eflak vergisi, 1427 sınırı) doğrulanmadı | K6 kısmî teyit (çift teyit DEĞİL): TDV murad-ii: Tuna aşılmayacak, Bulgaristan padişahın, Eflak tâbi; 24 Safer 848 / 12 Haziran 1444; FARK/teyitsiz: kartın kendi kaynağı olduğundan bağımsız ikinci tanık sayılmadı, bağımsız akademik tam metin okunmadı | K6 çift teyit: TDV murad-ii + Ágoston, Az 1444. évi török követjárás, Történelmi Szemle 1986/2 ve Spremić, Balcanica Posnaniensia 8 (1997) s.39-50, tam metin: 12 Haziran 1444 Edirne, sultan yemini, Sırbistan (Semendire, Güvercinlik) ve oğullar Brankoviće iade, Bulgaristan sultanda; 10 yıl; Semendire teslimi 22 Ağustos. FARK: Eflak ve Tuna hükmü doğrulanmadı; tasdikin yeri/günü tartışmalı (Segedin / Várad 15 Ağustos). || TEK CİDDİ KAYNAK (Emre kararı 22.12.2026): TDV murad-ii + segedin; Babinger/Ercan, Harp Tarihi Dergisi 7 (2023) s.179-221 (tam metin) — 23.12 HAVVA sınıflama (okunmadı sözü yan not)", yayin_adayi:true },

// ── 1479 İSTANBUL ANTLAŞMASI (VENEDİK) ─────────────────────────────────────
{ id:"antlasma4-istanbul-venedik-1479", tur:"sebep-sonuc",
  baslik:"İstanbul Antlaşması (1479): Osmanlı-Venedik savaşının sonu",
  kisa:"On altı yıllık savaş İşkodra'nın kapısında bitti: Venedik kaleyi boş olarak teslim etti ve Osmanlı ticaretine yeniden girmek için her yıl altın ödemeyi kabul etti.",
  sebep:{ b:"Osmanlı-Venedik savaşı (1463-1479) ve Fâtih'in İşkodra kuşatması", t:"1478" },
  sonuc:{ b:"İstanbul'da Osmanlı-Venedik barış antlaşması", t:"1479-01-25" },
  bag:"Önemi: Osmanlı-Venedik savaşlarının ilki bu antlaşmayla kapandı. Arnavutluk'ta Osmanlı hâkimiyeti yerleşti; Venedik'in İstanbul'da tebaasına hüküm veren bir balyoz bulundurma hakkı, sonraki yüzyılların elçilik düzeninin temeli oldu.",
  surec:"Savaş boyunca Venedik, Karaman ve Akkoyunlu ile ittifak yaptı; Fâtih ise 1465, 1468, 1471 ve 1475'te barış görüşmeleri açıp kesti — haraç talebi görüşmeleri tıkıyordu. 1474'te İşkodra kuşatması başarısız oldu. 1478 baharında Fâtih bizzat Arnavutluk'a gelip İşkodra'yı kuşattı; alamayınca çevredeki Gölbaşı, Leş ve Dırıvas kalelerini aldırdı, Bojana ağzına iki kale yaptırarak İşkodra'yı abluka altında bıraktı. O yılın başında İstanbul'da başlayan görüşmeler seferden sonra yeniden ele alındı.",
  hukumler:[
    "Venedik İşkodra'yı boşaltıp teslim edecekti.",
    "Akçahisar (Kruya), Limni ve Eğriboz adaları ile Maina (Mayna) dağlık bölgesi Osmanlı'da kalacaktı.",
    "Padişah savaş süresince Mora, Arnavutluk ve Dalmaçya'da aldığı öteki yerleri iade edecekti.",
    "Ticaret serbestliği karşılığında Venedik her yıl 10.000 altın ödeyecekti.",
    "Venedik şap iltizamından kalan 100.000 duka borcunu iki yılda ödeyecekti.",
    "Venedik İstanbul'da tebaasının hukuk işlerine bakacak bir balyoz bulunduracaktı."
  ],
  metin:"Antlaşma 2 Zilkade 883 / 25 Ocak 1479 tarihlidir. Antlaşma şartları gereği İşkodra halkı şehri boşaltıp Venedik topraklarına göç etti; Osmanlılar şehri boş olarak teslim aldı ve bu, şehrin yüzyıla yakın bir süre nüfus ve iktisat bakımından yetersiz kalmasına yol açtı. Barış Fâtih'in ellerini serbest bıraktı: aynı yıl Gedik Ahmed Paşa Tocco hânedanının Ayamavra, Kefalonya ve Zanta adalarını aldı, ertesi yıl Rodos kuşatıldı ve Otranto seferi yapıldı. Venedik antlaşmayla Rumeli sahillerinde İnebahtı, Koron ve Modon gibi üslerini korudu; bunlar 1499-1502 savaşının konusu olacaktı.",
  kesinlik:"kesin",
  zincir:[],
  olay:["1479-01-25|İstanbul Antlaşması"],
  kaynak:"TDV: mehmed-ii (savaşın seyri, 1478 İşkodra kuşatması, 2 Zilkade 883 / 25 Ocak 1479 antlaşması ve hükümleri) · TDV: iskodra (şehrin antlaşmayla boş teslimi) · TDV: venedik (1463-1479 savaşı, antlaşma listesi)",
  ic_not:"çift teyit: TDV (mehmed-ii, iskodra, venedik; kart künyesi, bu oturumda okunmadı) + Wright-MacKay, When the Serenissima and the Gran Turco Made Love: The Peace Treaty of 1478, Studi Veneziani LIII (2007) 261-277 (ahidnâmenin çevirisi + not; s.261-264 ve madde 13-15 okundu; ASVE ve Sanudo dayanaklı): ahidnâme 25 Ocak 1478/1479 tarihli, yıllık 10.000 duka, şap borcu 100.000 duka iki yılda, İşkodra ve Limni teslimi, Mani'nin Osmanlı'ya dönüşü, Eğriboz iade edilmedi, balyoz hakları; FARK yok. 25 Haziran 1479 (İnalcık) iddiasını bu metin desteklemez. Akçahisar/Kruya hükmü ikinci kaynakta okunmadı." },

// ── 1491 OSMANLI-MEMLÜK BARIŞI ─────────────────────────────────────────────
{ id:"antlasma4-memluk-1491", tur:"sebep-sonuc",
  teyit:"DUZELTME 16.12 (kismi sonrasi): 'Karaman ve Dulkadirogullari uzerindeki politika' ifadesi TDV bayezid-ii maddesine uyacak sekilde 'Cukurova ve Dulkadirogullari' olarak duzeltildi.TDV kayitbay + bayezid-ii tam metin okundu (Chrome, 16.12): UYUSUR — on bes yil sureli baris 896/1491, Tunus Hafsi sultani araciligi, Adana-Tarsus Haremeyn evkafi gerekcesiyle Memluklere birakildi, Kayitbay ertesi yil Nasrilerin yardim talepleri. KISMI: Karaman uzerindeki politika cumlesi bayezid-ii maddesinde Karaman ile degil Cukurova ve Dulkadir ile gecer. Gun/ay (1491-05-01) iki maddede de yok.",
  baslik:"Osmanlı-Memlük barışı (1491)",
  kisa:"Altı yıl Çukurova'da el değiştiren kaleler kimseye kesin zafer vermedi; Tunus sultanının aracılığıyla yapılan barış, Adana ve Tarsus'u Mekke-Medine vakfı sayıp Memlüklere bıraktı.",
  sebep:{ b:"Çukurova ve Dulkadıroğulları üzerinde nüfuz yarışı ile Memlüklerin Cem Sultan'ı desteklemesi", t:"1485" },
  sonuc:{ b:"Tunus Hafsî sultanının aracılığıyla Osmanlı-Memlük barışı", t:"1491" },
  bag:"Önemi: İlk Osmanlı-Memlük savaşını bitirdi ve iki devlet arasında çeyrek asırlık bir dengenin başlangıcı oldu; bu denge 1516-17'de Yavuz Sultan Selim'in Mısır seferiyle Memlük Devleti'nin yıkılışıyla sona erdi.",
  surec:"Kayıtbay 1484'te barış teklif etti ama elçileri İstanbul'dan eli boş döndü ve Osmanlı kuvvetleri 1485'te Memlük topraklarına girdi. Savaşlar 1490'a kadar sürdü; Adana ve Tarsus birkaç kez el değiştirdi. Dulkadırlı Alâüddevle'nin Memlüklere katılması onların işini kolaylaştırdı ve Çukurova'daki çarpışmalarda genellikle Memlükler üstün geldi. Buna rağmen askerî ihtiyaçlarını karşılamakta zorlanan Kayıtbay, başta Tunus Hafsî sultanı olmak üzere hükümdarların aracılığına başvurdu.",
  hukumler:[
    "On beş yıl süreli barış.",
    "Adana ve Tarsus kaleleri, Haremeyn (Mekke-Medine) evkafına bağlı oldukları gerekçesiyle Memlüklere bırakıldı."
  ],
  metin:"Barış 896 (1491) yılında imzalandı. Dulkadırlı Alâüddevle bundan sonra iki tarafla da dostane ilişki kurmaya çalıştı. TDV'ye göre Mısır'la savaş, Osmanlıların Çukurova ve Dulkadıroğulları üzerindeki politikasının bir parçasıydı; Adana-Tarsus düzenlemesi Memlüklere Çukurova'da bir dayanak bıraktı. Kayıtbay ertesi yıl Endülüs'teki son İslâm devleti Nasrîlerin yardım talepleriyle uğraşıyordu.",
  kesinlik:"kesin",
  zincir:[],
  olay:["1491-05-01|Memlük","1491-01-01|On beş yıllık"],
  kaynak:"TDV: bayezid-ii (savaşın sebepleri, Tunus aracılığı, Adana-Tarsus'un Haremeyn vakfı gerekçesiyle bırakılışı) · TDV: kayitbay (1484 barış teklifi, 1485-1490 savaşları, on beş yıllık barış 896/1491)",
  ic_not:"TDV yalnız YIL veriyor (896/1491); madde t:1491-05-01 gün/ay kaynaksız. | K6 kısmî teyit (çift teyit DEĞİL): Tekindağ, «II. Bayezid Devrinde Çukur-Ova'da Nüfuz Mücadelesi: İlk Osmanlı-Memlûklu Savaşları (1485-1491)», Tarih Dergisi (DergiPark article-file 2755245), §6 Barış, s.371-373 — Tunus Emîri el-Mütevekkil Osman'ın elçisinin şefaatnâmeyle tavassutu, Memlük elçilerinin Tunus elçisi yardımıyla sulha varması, Adana ve Tarsus'un gelirlerinin Haremeyn'e tahsisi karşılığı anahtarların Kayıtbay'a sunulması TDV ile uyuşuyor. FARK: yok; 1491 tarihi ve on beş yıl süre okunan bölümde açık değil (Anonim 896/1491 yalnız dipnot). | K6 kısmî teyit (çift teyit DEĞİL): TDV bayezid-ii 1491 anlaşma, Tunus aracılığı; FARK/teyitsiz: kartın kendi kaynağı olduğundan bağımsız ikinci tanık sayılmadı, bağımsız akademik tam metin okunmadı | K6 kısmî teyit (çift teyit DEĞİL): Arapça aramada bu turda sayılır yeni tam metin bulunamadı; on beş yıl süre ve 1491 yılı için eski durum geçerli. || 18.12 TEYİT2-3 [cift]: Uyuşan: Osmanlı kuvvetleri 1485 Mayıs'ında sınırı geçti; 1485-1490 arası Adana, Tarsus el değiştirdi; 'Tunus elçisi Molla Arap'ın barış için aracılığı' ve elçi teatileriyle 1491'de sulh yapıldı; gelirleri Haremeyn'e tahsisli Adana ve Tarsus anahtarları Kayıtbay'a sunuldu; barış neredeyse çeyrek asır sürdü. Düzeltilecek: (1) kart 'Tunus Hafsî sultanı aracılığı' der; bu kaynakta aracı Tunus elçisi Molla Arap, sultanın kendisi değil, ifade 'Tunus hükümdarı/elçisi' diye yumuşatılmalı. (2) 'On beş yıl süreli barış' hükmü bu kaynakta yok; kaynak yalnız barışın fiilen çeyrek asır sürdüğünü yazar, süre maddesi tek kaynaklı (TDV kayitbay). (3) Kaynak yalnız yıl (1491) verir; olay t:1491-05-01 günü/ayı teyitsiz, yıl hassasiyeti 1491-01-01 olmalı. [k2: H. Demirbağ, «Çukurova'nın Fatihlerinden Varsak Türkmenleri», Van YYÜ Sosyal Bilimler Enstitüsü Dergisi 60 (2023) s.174-190, DergiPark article-file/2792255 (tam metin okundu; Uzunçarşılı, Tansel, Kurt'a dayanır, Tekindağ'dan ve TDV'den ayrı yazım)]" },

// ── 1502-1503 OSMANLI-VENEDİK BARIŞI ────────────────────────────────────────
{ id:"antlasma4-venedik-1503", tur:"sebep-sonuc",
  baslik:"Osmanlı-Venedik barışı (1502-1503)",
  kisa:"Modon ve Koron'u kaybeden Venedik, papanın Haçlı çağrısı da boşa çıkınca eski haracına dönmeyi kabul etti; karşılığında ticaret kapısı yeniden açıldı.",
  sebep:{ b:"Venedik'in Türklere karşı Fransa ile ittifakı ve 1499-1502 Osmanlı-Venedik savaşı", t:"1498" },
  sonuc:{ b:"İstanbul'da Grekçe düzenlenen barış antlaşması", t:"1502-12-14" },
  bag:"Önemi: Osmanlı donanmasının ilk büyük deniz savaşını kazançla bitirdiği antlaşma; Mora'nın güneyindeki Venedik üsleri (Modon, Koron) Osmanlı'da kaldı ve Osmanlı Doğu Akdeniz'de deniz gücü olarak kendini kabul ettirdi.",
  surec:"Venedik'in Fransa ile ittifakı üzerine İstanbul'daki Venedikli tüccarlar tutuklanıp mallarına el konuldu ve savaş ilân edildi (1498). Türk donanması 9 Ağustos'ta Modon'u, 15 Ağustos'ta Koron'u aldı; akıncılar Friuli'den Venedik önlerine kadar ilerledi. Venedik papa ve Macar kralıyla ittifak yaptı, 1501 yazında Midilli ve Çeşme'ye saldırdı ama sonuç alamadı. Papanın Haçlı çağrısının etkisiz kaldığını görünce II. Bayezid ile anlaşmaya yöneldi.",
  hukumler:[
    "Venedik eskisi gibi yılda 10.000 duka ödeyecekti.",
    "Venedik, Santa Maura'da (Ayamavra) el koyduğu 34.000 dukayı geri verecekti.",
    "Venedik yeniden ticaret serbestliğine kavuşacaktı.",
    "Venedik'in İstanbul'daki temsilcisi (balyoz) belirli aralıklarla değişecekti."
  ],
  metin:"Antlaşma 14 Aralık 1502'de İstanbul'da Grekçe olarak düzenlendi ve Doç Leonardo Loredano tarafından 20 Mayıs 1503'te onaylandı. Aynı yıl Macaristan ile de, Boğdan ve Eflak'ın ve Ragusa'nın iki tarafa da vergi ödemesini kabul eden ve karşılıklı ticaret serbestliğini tanıyan bir antlaşmaya varıldı (1503). 1503'te İstanbul'a gelen Venedik elçisi Andrea Gritti'nin raporları, II. Bayezid'in son yıllarındaki şehzadeler rekabetinin önemli kaynaklarındandır.",
  kesinlik:"kesin",
  zincir:[],
  olay:["1502-12-14|Venedik"],
  kaynak:"TDV: bayezid-ii (savaşın sebebi, Modon-Koron, antlaşmanın iki tarihi ve hükümleri, 1503 Macar antlaşması) · TDV: venedik (1499-1502 savaşı)",
  ic_not:"Balyozun görev süresine dair hüküm TDV cümlesinde yarım kesiliyor ('üç yılda bi…'); bu yüzden kartta süre verilmedi. | K6 kısmî teyit (çift teyit DEĞİL): Calia (çev. G. Doğan), Liber Graecus ve XV-XVI. yy. Osmanlı-Venedik İlişkileri, Hacettepe Türkiyat Araştırmaları Dergisi 22 (2015) s. 295-297 — barış maddeleri 14 Aralık 1502 (Grekçe; Osmanlıca 25 Aralık 1502), Venedik onayı 20 Mayıs 1503, Bayezid onayı 8 Ağustos 1503, Santa Maura talebi, baylosun görev süresi 1 yıldan 3 yıla (6 Ekim 1503). FARK/OKUNMADI: yıllık 10.000 duka ve 34.000 duka hükümleri makalede yok; bu hükümler TDV tek kaynaklı. || 18.12 TEYİT2-3 [okunmadi]: Setton sayfası bağlantı zaman aşımına uğradı; İtalyanca/Yunanca akademik tam metin bulunamadı. Yıllık 10.000 duka ve 34.000 duka hükümleri ikinci kaynakta teyitsiz (arama özetinde 10.000 duka geçti ama özet okundu sayılmadı). Önceki tur kısmî teyidi (Calia 2015: 14 Aralık 1502 Grekçe, Osmanlıca 25 Aralık 1502, onaylar 20 Mayıs ve 8 Ağustos 1503) geçerli; Sonuc t:1502-12-14 ile uyumlu. [k2: Setton, History of the Crusades VI (search.library.wisc.edu) sunucu zaman aşımı (ETIMEDOUT)]" },

// ── 1533 İSTANBUL ANTLAŞMASI (HABSBURG) ────────────────────────────────────
{ id:"antlasma4-istanbul-habsburg-1533", tur:"sebep-sonuc",
  baslik:"İstanbul Antlaşması (1533): Habsburglarla ilk barış",
  kisa:"Viyana ve Alman seferlerinden sonra Kanûnî batıda bir soluk istiyordu; Ferdinand'ın elçisini kabul edip ateşkese razı olunca gözünü doğuya, İran'a çevirdi.",
  sebep:{ b:"Kanûnî'nin Alman seferi (1532) ve Macar tahtı üzerindeki Habsburg-Szapolyai çekişmesi", t:"1532" },
  sonuc:{ b:"Ferdinand'ın elçisi Cornelius'un kabulü ve ateşkes — Habsburglarla ilk barış", t:"1533-01" },
  bag:"Önemi: Osmanlı-Habsburg mücadelesinde ilk barış. TDV'ye göre batı cephesinde bir süre sükûnet sağladı ve Kanûnî'nin 1533'te başlayan Irakeyn seferine yönelmesini mümkün kıldı; sessizlik 1540'ta Szapolyai'nin ölümüne kadar sürdü.",
  surec:"Fransızların da istediği doğrultuda imparatorluğun İspanyol kanadına denizden darbe vurulması planlanırken, ateşkes görüşmeleri için Ferdinand'ın elçisi Cornelius İstanbul'a geldi. Padişah onu Ocak 1533'te kabul etti ve ateşkese rıza gösterdiğini bildirdi.",
  hukumler:[
    "Osmanlı ile Ferdinand arasında ateşkes (TDV hükümlerin ayrıntısını vermiyor)."
  ],
  metin:"Barışın ardından İbrâhim Paşa 21 Ekim 1533'te doğu seferine gönderildi ve Barbaros Hayreddin Paşa donanmanın başına geçmek üzere İstanbul'a çağrıldı. Batıdaki sessizlik, Macar Kralı Szapolyai'nin 20 Temmuz 1540'ta ölümüyle bozuldu: Szapolyai iki yıl önce Ferdinand ile yaptığı gizli anlaşmada vâris bırakmazsa krallığın ona geçmesini kabul etmişti ve bu, Macar meselesini yeniden açtı.",
  kesinlik:"kesin",
  zincir:[],
  olay:["1533-01-01|Habsburg"],
  kaynak:"TDV: suleyman-i (Cornelius'un Ocak 1533'te kabulü, ateşkes, 1533-1540 sükûneti, İbrâhim Paşa'nın 21 Ekim 1533'te sefere gönderilişi)",
  ic_not:"TDV antlaşmanın hükümlerini ve imza gününü VERMİYOR (akademik literatürdeki 22 Haziran 1533 günü OKUMADIM, yazılmadı). Madde t:1533-01-01 yıl hassasiyetinde; TDV'deki 'Ocak 1533' elçi kabulünün tarihidir. Hüküm listesi bilerek kısa. | K6 kısmî teyit (çift teyit DEĞİL): TDV suleyman-i Ocak 1533 Cornelius kabulü, 21 Ekim 1533; FARK/teyitsiz: kartın kendi kaynağı olduğundan bağımsız ikinci tanık sayılmadı, bağımsız akademik tam metin okunmadı || 18.12 TEYİT2-3 [kismi]: Uyan: Mohaç sonrası anlaşmazlıkların müzakerelerle 22 Haziran 1533'te taraflar arasında ilk antlaşmayla çözüldüğü; Ferdinand'ın Macaristan iddialarından vazgeçip Zapolya'yı Osmanlı vasalı tanıdığı; antlaşmanın sözlü kaldığı, yazıya geçirilmediği, aslı ya da tercümesi günümüze ulaşmadığı; Zapolya'nın 1540 ölümüne kadar Macar meselesinin askıda kaldığı. GÜN: kart antlaşmanın gününü vermiyor (sonuc.t 1533-01, yalnız Cornelius'un Ocak 1533 kabulü); makale 22 Haziran 1533 yazar (TDV günü vermez). Kartın ic_not'unda 'okunmadı' denen 22 Haziran 1533 artık bir hakemli makalede okundu: ic_not'a 'Aktaş Kütükçü 2022: 22 Haziran 1533, sözlü' eklenebilir; ateşkesin/barışın günü Ocak 1533 değil 22 Haziran 1533 olduğundan sonuc.t düzeltme adayı (Ocak yalnız elçi kabulü). Ocak 1533 elçi kabulü ve 21 Ekim 1533 İbrahim Paşa'nın gönderilişi ikinci kaynakta yok. Makale 1533'ü arka plan olarak geçer, ikinci el: tam çift teyit sayılmaz. [k2: Büşra Aktaş Kütükçü, XVI. Yüzyıl Osmanlı-Avusturya İlişkileri Tarihine Katkı: 1574 Tarihli Avusturya Ahidnamesi, Dumlupınar Üniversitesi SBD 74 (2022) s.193-210, DOI 10.51290/dpusbe.1130657 (DergiPark 2486034, tam metin okundu; 1533 geçişi Petritsch 1991 s.14 ve Savaş 2002 atıflı)]" },

// ── 1540 OSMANLI-VENEDİK ANTLAŞMASI ────────────────────────────────────────
{ id:"antlasma4-venedik-1540", tur:"sebep-sonuc",
  baslik:"Osmanlı-Venedik Antlaşması (1540): Anabolu ve Ege adaları",
  kisa:"Preveze'den sonra Venedik, Ege adalarını ve Mora'daki son kalelerini bırakarak barış satın aldı; Anabolu uzun bir kuşatmadan sonra teslim edildi.",
  sebep:{ b:"1537-1540 Osmanlı-Venedik savaşı ve Barbaros'un Ege seferleri", t:"1537" },
  sonuc:{ b:"Osmanlı-Venedik antlaşması; Anabolu (Nauplion) Osmanlılara bırakıldı", t:"1540-10-03" },
  bag:"Önemi: Barbaros'un fethettiği Ege adalarının statüsünü belirledi ve Venedik'in Mora'daki varlığını sona erdirdi. Venedik bir otuz yıl daha barışta kaldı; TDV'ye göre bu barışa rağmen Kıbrıs'ta üslenen korsanlara kayıtsız kalması 1570 Kıbrıs seferinin sebeplerinden biri oldu.",
  surec:"Barbaros'un Preveze'de Andrea Doria'yı yendiği haber 1538 Ekim'inde orduya ulaştı. Kanûnî 27 Kasım'da İstanbul'a döndükten sonra Venedik ile çatışmalara son veren antlaşma imzalandı. Nauplion (Napoli di Romania) 1389'dan beri Venedik'in elinde, Venedik-İstanbul yolu üzerinde müstahkem bir ticaret limanıydı; antlaşmayla Osmanlılara bırakılmasına rağmen Mora sancak beyi Güzelce Kasım Paşa şehri ancak uzun bir muhasaradan sonra teslim alabildi.",
  hukumler:[
    "Barbaros tarafından ele geçirilen Ege adalarının statüsü (Osmanlı'da kalması) belirlendi.",
    "Anabolu (Nauplion) şehir ve kalesi Osmanlılara bırakıldı."
  ],
  metin:"TDV anabolu maddesi antlaşmanın gününü 3 Ekim 1540 verir. Anabolu'nun teslimiyle halkına dokunulmadı, hatta bazı vergilerden muafiyet tanındı; kaçanların malları satıldı, kalanların emlâkı korundu, kaledeki kilise camiye çevrildi (Fethiye / Sultan Süleyman Camii) ve bir tophane kuruldu. Şehir 1686'da Venedik'e geçti ve 1715'te yeniden Osmanlı idaresine alındı.",
  kesinlik:"kesin",
  zincir:[],
  olay:["1540-11-01|Anabolu","1540-10-02|Osmanlı-Venedik"],
  kaynak:"TDV: anabolu (3 Ekim 1540 antlaşması, Güzelce Kasım Paşa'nın muhasarası, teslim şartları) · TDV: suleyman-i (Preveze sonrası antlaşma, Ege adalarının statüsü) · TDV: kibris (1540 barışı ve Venedik'in korsanlara kayıtsızlığı)",
  ic_not:"OKUR METNİNDEN TAŞINDI: Batı kaynaklarına göre Menekşe/Monemvasia da bırakıldı ve Venedik savaş tazminatı ödedi — TDV'de okunmadı.. Madde t:1540-11-01 'Anabolu'nun antlaşmayla devralınması' — antlaşmanın kendisi 3 Ekim 1540 (TDV anabolu); teslim günü kaynakta yok. Monemvasia ve tazminat bilgisi TDV'de OKUNMADI, parantez içinde kaynaksız olduğu belirtildi — istenirse kaldırılsın. | K6 kısmî teyit (çift teyit DEĞİL): Oral, Tarih Dergisi 76 (2022/1) s. 149-151 ve dn. 25 (Romanin, Lütfi Paşa, Gökbilgin atıflı) — Venedik barış bedeli 300.000 altın ve Mora'da iki kale (Anabolu ve Menekşe/Monemvasia); Anabolu 21 Kasım 1540, Menekşe 23 Kasım 1540 teslim alındı. FARK: kart yalnız Anabolu der, Monemvasia ve 300.000 duka yok; kartın olay günü 1540-11-01, kaynaklı teslim günü 21 Kasım; antlaşma günü (3 Ekim) Oral'da yok. | K6 kısmî teyit (çift teyit DEĞİL): TDV anabolu 3 Ekim 1540 antlaşma; FARK/teyitsiz: kartın kendi kaynağı olduğundan bağımsız ikinci tanık sayılmadı, bağımsız akademik tam metin okunmadı || 18.12 TEYİT2-3 [kismi]: Antlaşma günü (3 Ekim 1540) Oral'da YOK, o yüzden gün ikinci kaynakla teyit EDİLEMEDİ (kart olayı 1540-10-02, sonuc.t 1540-10-03 birbirinden de farklı; TDV günü 3 Ekim ise sonuc.t doğru, olay günü 10-02 düzeltilmeli ya da gerekçelendirilmeli). Uyanlar: Anabolu (Nauplion) ve Manevasya/Benefşe barışın ön şartı, Lütfi Paşa Tevârîh'i 200 bin altın + iki Mora kalesi, 31 Mayıs 1540 Senato mektubu Anabolu ve Benefşe + 300.000 duka talebi; ahidnâme 300.000 filori. FARKLAR: (1) Oral dn. 25 Gökbilgin'e dayanarak Anabolu'nun 21 Receb 947 (21 Kasım 1540) günü Venediklilerden BOŞ biçimde (kuleleriyle) teslim alındığını, Benefşe'nin 23 Receb 947 (23 Kasım 1540) teslim alındığını yazar; kartın olay günü 1540-11-01|Anabolu bununla uyuşmuyor, olay 1540-11-21 olmalı; (2) kart 'uzun bir muhasaradan sonra teslim' diyor (TDV/Kure), Oral'daki ifade teslimin antlaşma şartıyla ve boş kale olarak yapıldığıdır, muhasara yok; (3) kart hükümlerinde Manevasya (Benefşe/Monemvasia) yok, eklenmeli; (4) kartta 300.000 filori bedel ve Venedik'in ödemesi yok. Sonuç: kısmî teyit, çift teyit değil. [k2: Özgür Oral, Tarih Dergisi (İstanbul Üniversitesi) 76 (2022/1) s. 150-152 ve dn. 25 (DergiPark article-file/2314817; tam metin okundu); Oral Gökbilgin 'Kanun Dönemi Belgeleri' s. 204-205 ve Setton IV s. 448-449'a dayanır]" },

// ── 1547 İSTANBUL ANTLAŞMASI (HABSBURG) ────────────────────────────────────
{ id:"antlasma4-istanbul-habsburg-1547", tur:"sebep-sonuc",
  baslik:"İstanbul Antlaşması (1547): Habsburglarla beş yıllık barış",
  kisa:"Habsburg imparatoru ve kardeşi, Macaristan'da ellerinde kalan topraklar için Osmanlı'ya her yıl ödeme yapmayı kabul etti; Osmanlı için bu, doğuya dönmeden önce batıyı güvenceye almaktı.",
  sebep:{ b:"Budin'in Osmanlı eyaleti olması (1541) ve V. Karl ile Ferdinand'ın barış arayışı", t:"1545" },
  sonuc:{ b:"Habsburglarla beş yıllık barış antlaşması", t:"1547-06" },
  bag:"Önemi: TDV'ye göre sonraki Osmanlı-Habsburg ilişkilerinin seyrinde belirleyici oldu: Habsburglar Osmanlı baskısından kurtuldu, Osmanlı ise İran seferi için batı sınırından emin oldu. Habsburgların ödediği ve Osmanlıların 'haraç', Habsburgların 'ululama hediyesi' dediği ödemenin çerçevesi bu antlaşmayla kuruldu.",
  surec:"V. Karl ve Ferdinand'ın elçileri Gerhard Veltwyck ile Nicolaus Sicco ile başlayan görüşmeler önce Kasım 1545'te bir mütarekeyle sonuçlandı. Elçiler 29 Rebîülâhir 954 / 18 Haziran 1547'de divana kabul edildi ve Haziran 1547'de beş yıllık antlaşma yapıldı. Aynı günlerde Safevî şehzadesi Elkas Mirza Osmanlılara sığınmıştı (Rüstem Paşa tarafından kabulü 26 Haziran 1547); bu, yeni bir doğu seferinin habercisiydi.",
  hukumler:[
    "Beş yıl süreli barış.",
    "Ferdinand elinde bulundurduğu Macar topraklarına karşılık Osmanlı'ya haraç ödeyecekti."
  ],
  metin:"Batıda sağlanan sükûnet sırasında Kanûnî doğuya yöneldi (1548 İran seferi). Barış Erdel'deki gelişmelerle sarsıldı: János Zsigmond'un vasisi Martinuzzi'nin (Frater György) entrikaları sonucu ilişkiler bozuldu; Osmanlı kuvvetleri Becs, Beçkerek, Çanad ve Lipva'yı alarak sınır boyunda yeni bir harekâta girişti. Avusturya maddesine göre Habsburglar bu ödemeyi uzun süre yapmak zorunda kaldı.",
  kesinlik:"kesin",
  zincir:[],
  olay:["1547-06-19|Habsburg","1547-01-01|İstanbul Mütarekesi"],
  kaynak:"TDV: suleyman-i (Veltwyck ve Sicco, Kasım 1545 mütarekesi, 18 Haziran 1547 divan kabulü, beş yıllık antlaşma, haraç hükmü, antlaşmanın önemi, Martinuzzi) · TDV: avusturya ('haraç' / 'munus honoriarium')",
  ic_not:"TDV haraç MİKTARINI vermiyor (literatürdeki yıllık 30.000 duka OKUNMADI, yazılmadı). Madde t:1547-06-19 ahidname/imza günüdür (Petritsch 1985/2015 s.263 + Aktaş Kütükçü 2022 s.194; hakemli karar 13 Kasım 2026); 18 Haziran elçilerin divana kabul günüdür (TDV); TDV imza gününü yalnız 'Haziran 1547' verir. | K6 çift teyit: TDV (suleyman-i, avusturya; kart künyesi, TDV bu oturumda okunmadı) + Petritsch, Haraç mı Onursal-Hediye mi? Türk Kültürü İncelemeleri Dergisi 33 (2015) 263-276 (Özsoy çev.; orijinal MÖStA 38, 1985) — giriş ve s.265-266 okundu: 19 Haziran 1547 Veltwyck ile beş yıllık yazılı barış, Ferdinand'ın ilk kez yıllık ödemesi (30.000), Osmanlı tabirinde haraç / Habsburg tabirinde ululama hediyesi (munus honorarium), 1545 Secco görüşmesi; FARK yok. Petritsch'te okunmayan: Kasım 1545 mütarekesi, 18 Haziran divan kabulü, Elkas Mirza, Martinuzzi." },

// ── 1553 OSMANLI-FRANSIZ İTTİFAKI ──────────────────────────────────────────
{ id:"antlasma4-fransa-1553", tur:"sebep-sonuc",
  baslik:"Osmanlı-Fransız ittifakı (1536-1553)",
  kisa:"Bir Katolik kral, Habsburglara karşı bir Müslüman padişahla ittifak yaptı; 1536 ahidnâmesiyle başlayan yakınlaşma 1553'te iki donanmanın ortak harekâtına dönüştü.",
  sebep:{ b:"Fransa'nın V. Karl'a karşı müttefik arayışı ve 1536 ahidnâmesi", t:"1536-02-18" },
  sonuc:{ b:"Fransa'nın Habsburglara karşı Osmanlı Devleti ile yeni ittifakı", t:"1553-02-01" },
  bag:"Önemi: TDV'ye göre I. François'nın V. Karl'a karşı bir İslâm devletiyle yaptığı ittifak, Fransa'nın İslâm ülkeleriyle ilişkilerinin esasını oluşturur. Ama bu yakınlaşmanın ekonomik yüzü — kapitülasyonlar — ileride Osmanlı'nın aleyhine işleyecekti.",
  surec:"Fransa 1535'te Osmanlı'ya ilk dâimî elçisini gönderdi. 18 Şubat 1536'da I. François adına elçi Jean de la Forest ile Kanûnî adına Sadrazam İbrâhim Paşa arasında Fransa'ya ticarî imtiyazlar tanıyan bir anlaşma hazırlandı (TDV'ye göre tasarı uzun süre imzalanmadan sadrazamın yanında kaldı). 1543'te Nice'e karşı ortak bir deniz harekâtı yapıldı; elçi Gabriel d'Aramon'un faaliyetleriyle iş birliği güçlendi. 1547'de tahta çıkan II. Henri önce tereddüt etse de babasının siyasetine döndü; 1551 Trablusgarp fethinden sonra ortak donanma harekâtı hazırlandı.",
  hukumler:[
    "Fransa ile Osmanlı Devleti Habsburglara karşı ittifak yaptı (1 Şubat 1553).",
    "Fransız ve Osmanlı donanmaları Akdeniz'de İspanyollara karşı ortak harekâtta bulunacaktı."
  ],
  metin:"İttifak Akdeniz'de ortak harekâtla uygulandı. İş birliğinin ekonomik temeli 1536 ahidnâmesiydi: Osmanlı sınırları içinde Fransız tüccar, misyoner ve diplomatlara dinî, ticarî ve hukukî alanlarda önemli imtiyazlar tanındı; daha önce İtalyan devletlerine verilenlerden çok daha fazlası. 1569'da II. Selim Kıbrıs seferine hazırlanırken Fransa'nın Venedik'e yardım etmesini önlemek için yeni imtiyazlar içeren bir ferman verdi; nitekim İnebahtı'daki Haçlı donanmasına Fransa katılmadı. Kapitülasyonlar 1604'te yenilendi ve 1740'ta sürekli hâle getirildi.",
  kesinlik:"kesin",
  zincir:[],
  olay:["1553-02-01|Fransız"],
  kaynak:"TDV: fransa (1535 ilk dâimî elçi, 18 Şubat 1536 anlaşması, 1543 Nice, 1 Şubat 1553 ittifakı, 1569 fermanı, İnebahtı'ya katılmama, ittifakın Fransız dış siyasetindeki yeri) · TDV: suleyman-i (II. Henri'nin tutumu, 1551 sonrası ortak harekât)",
  ic_not:"1536 ahidnâmesinin imzalanıp imzalanmadığı literatürde tartışmalıdır; TDV 'tasarı uzun süre imzalanmadan sadrazamın yanında kaldı' [TDV: fransa] diyor ve ayrıca '1536 ahidnâmesi' ifadesini kullanıyor — kart ikisini de aktardı, hüküm vermedi. | K6 kısmî teyit (çift teyit DEĞİL): yalnız 1536 kısmı: Arıkan, Tarih Araştırmaları Dergisi 24/37 (2005) s.11-28, tam metin: 1536 ahidnâmesinin verilip verilmediği Iorga ve Zeller'den beri tartışmalı, İnalcık 15 Mart 1536'da İbrahim Paşa'nın idamıyla yürürlüğe girmediğini savunur, d'Aramon evrakında kopyası görülmüş; kartın ic_not beyanıyla uyuşur. 1 Şubat 1553 ittifakı, 1543 Nice, 1551 Trablusgarp sonrası ortak donanma ve 1569 fermanı için açık erişim akademik tam metin bulunamadı | K6 kısmî teyit (çift teyit DEĞİL): TDV fransa 1 Şubat 1553 ittifak; FARK/teyitsiz: kartın kendi kaynağı olduğundan bağımsız ikinci tanık sayılmadı, bağımsız akademik tam metin okunmadı | K6 çift teyit: TDV fransa + Testa, Recueil des traités de la Porte ottomane, c.1 (belge neşri, archive.org), tam metin: 1 Şubat 1553 (16 safer 960) İstanbulda dAramon ile Rüstem Paşa arasında V. Karla karşı deniz ittifakı; donanmalar Ağustos 1553te Bastiayı aldı. 1543 Nice için Petris (Neuchâtel). Testa ayrıca 18 Ekim 1569 ahidnâmesini yayımlar. FARK: 1535 metnini geçerli antlaşma sayar (tartışmalı). || TEK CİDDİ KAYNAK (Emre kararı 22.12.2026): TDV fransa (1 Şubat 1553) + Testa, Recueil des traités de la Porte ottomane c.1 (belge neşri, tam metin) — 23.12 HAVVA sınıflama (okunmadı sözü yan not)", yayin_adayi:true },

// ── 1573 OSMANLI-VENEDİK ANTLAŞMASI (KIBRIS) ───────────────────────────────
{ id:"antlasma4-venedik-kibris-1573", tur:"sebep-sonuc",
  baslik:"Osmanlı-Venedik Antlaşması (1573): Kıbrıs'ın terki",
  kisa:"Venedik İnebahtı'da kazandı ama savaşı kaybetti: iki yıl sonra Kıbrıs'ı resmen bıraktı ve üstüne tazminat ödedi.",
  sebep:{ b:"Kıbrıs'ın fethi (1570-1571) ve İnebahtı deniz savaşı (1571)", t:"1570-09-09" },
  sonuc:{ b:"Osmanlı-Venedik antlaşması — Kıbrıs'ın hukuken Osmanlı'ya geçişi", t:"1573-03-07" },
  bag:"Önemi: TDV'ye göre adanın hukuken Osmanlı hâkimiyetine girmesi bu antlaşmayla mümkün oldu. İnebahtı'dan sonra Haçlı ittifakının dağıldığını ve Osmanlı donanmasının bir kış içinde yeniden kurulduğunu gösterdi; Venedik, zafer kazandığı bir savaşın sonunda toprak ve para verdi.",
  surec:"Lefkoşe 9 Eylül 1570'te fethedildi, Magosa 1 Ağustos 1571'de teslim oldu. İnebahtı'daki yenilgiye rağmen yeniden kurulan Osmanlı donanması ertesi yazın Haziran'ında Akdeniz'e açıldı; TDV'ye göre bundan sonra müttefikler bir daha toparlanamadı ve Venedik barışa yöneldi. Sadrazam Sokullu Mehmed Paşa, Osmanlıları batıda ve doğuda yeni çatışmalardan uzak tutan siyasetin temsilcisiydi.",
  hukumler:[
    "Venedik Kıbrıs'ı Osmanlılara terk etti.",
    "Venedik 300.000 duka tazminat ödeyecekti."
  ],
  metin:"Antlaşma 3 Zilkade 980 / 7 Mart 1573 tarihlidir. Fethin sebebi, TDV'ye göre, Doğu Akdeniz çevresindeki ülkeler birer birer ele geçirildikten sonra adanın kazandığı stratejik önem ve Venedik'in 1540 barışına rağmen adada üslenen Maltalı ve Venedikli korsanlara kayıtsız kalmasıydı. Barıştan sonra Kıbrıs beylerbeyilik hâline getirildi ve Anadolu'dan Alâiye, Tarsus, İçel, Zülkadriye ve Sîs sancakları ona bağlandı. Venedik'le barış korundu; 1574'te Koca Sinan Paşa ve Kılıç Ali Paşa Tunus'u aldı.",
  kesinlik:"kesin",
  zincir:[],
  olay:["1573-03-07|Kıbrıs"],
  kaynak:"TDV: kibris (fethin tarihleri, 3 Zilkade 980 / 7 Mart 1573 antlaşması, 300.000 duka, fethin sebepleri, beylerbeyiliğin kuruluşu) · TDV: sokullu-mehmed-pasa (İnebahtı sonrası donanma, Venedik'in barışa yönelmesi)" },

// ── 1580 İNGİLTERE'YE İLK AHİDNÂME ────────────────────────────────────────
{ id:"antlasma4-ingiltere-1580", tur:"sebep-sonuc",
  baslik:"İngiltere'ye ilk ahidnâme (1580)",
  kisa:"Fransız bayrağı altında ticaret yapmak zorunda kalan İngiliz tüccarı, İstanbul'a gönderdiği tek bir temsilciyle Venedik ve Fransa'nın imtiyazlarına ortak oldu.",
  sebep:{ b:"İngiliz tüccarları Osborne ve Staper'ın temsilcileri William Harborne'ı İstanbul'a göndermesi", t:"1578-10" },
  sonuc:{ b:"III. Murad'ın İngiliz tüccarlarına ahidnâme vermesi", t:"1580" },
  bag:"Önemi: Osmanlı-İngiliz resmî ilişkilerinin başlangıcı. Hemen ardından 1581'de Londra'da Levant Company kuruldu ve İngilizler 1825'e kadar bölgedeki ticaretlerini bu şirket üzerinden yürüttü. İspanya'ya karşı ortak düşman duygusu ilişkiye siyasî bir boyut da kattı.",
  surec:"1553'te Kanûnî Halep'teyken Antony Jenkinson'a vergisiz ticaret izni verilmişti ama Jenkinson bu imtiyazı kullanmadı. Fransa'daki din savaşlarının yarattığı fırsatla Edward Osborne ve Richard Staper, Osmanlı ülkesindeki ticari potansiyeli araştırmak üzere William Harborne'ı Ekim 1578'de İstanbul'a gönderdi. Harborne, İngiltere ile ticaretin yararına inanan Sokullu Mehmed Paşa ve Hoca Sâdeddin Efendi'nin desteğiyle padişahla görüşebildi. Kraliçe I. Elizabeth ile III. Murad arasında mektuplar teati edildi. Fransız ve Venediklilerin itirazlarına rağmen ahidnâme verildi.",
  hukumler:[
    "İngiliz tüccarları, Fransız ve Venediklilere daha önce verilen ticari imtiyazlardan (kapitülasyon) aynı derecede yararlanacaktı."
  ],
  metin:"Harborne 1583'te İngiltere'nin İstanbul'daki dâimî elçisi oldu. Halefi Edward Barton sarayın güvenini kazanıp ahidnâmeyi 1601'de yeniletti; bu ahidnâmeye Hollanda gemilerinin İngiliz bayrağı taşıması ve İngiliz konsolosluklarına bağlı olması da konuldu (1604'te korundu). TDV'ye göre XVII. yüzyılda ilişkiler büyük ölçüde ticaret eksenli gelişti; sürekli yenilenen kapitülasyonlar zamanla iki devlet arasında baskı unsuruna dönüştü. İngiliz elçilerinin arabuluculuk geleneği de buradan doğdu; Lord Paget 1699'da Karlofça'da resmî arabulucu oldu.",
  kesinlik:"kesin",
  zincir:[],
  olay:["1580-01-01|İngiltere"],
  kaynak:"TDV: ingiltere (Jenkinson 1553, Harborne'ın gönderilişi Ekim 1578, Sokullu ve Hoca Sâdeddin'in desteği, 1580 ahidnâmesi ve hükmü, Levant Company 1581, Harborne 1583, Barton 1601, Paget 1699) · TDV: hollanda (1601 ve 1604 ahidnâmelerinde Hollanda gemilerine dair madde)",
  ic_not:"TDV ahidnâmenin gününü vermiyor ('1580 tarihli'); madde t:1580-01-01 yıl hassasiyetinde. | K6 kısmî teyit (çift teyit DEĞİL): TDV ingiltere + Ahmet Tekin, Osmanlı Devletinin İngiltereye Verdiği Ahidnâmelere Dair Bazı Yeni Tespitler, DEÜ Edebiyat Fak. Dergisi 10/2 (2023) s.574-578 (1580 ilk ahidnâme, III. Murad, Harborne girişimi; hakemli, tam metin) ve Steven Roy MA tezi CSU Long Beach 2012 (Skilliter 1977ye dayanır; Osborne-Staper sermayesi, Sokollu görüşmesi, 1580 sonu Mayıs); FARK: Turkey Company 11 Eylül 1581de kuruldu, Levant Company 1592de (kartta 1581 Levant Company); Ekim 1578 yola çıkış, Jenkinson 1553, Hoca Sadeddin ve hüküm metni doğrulanmadı | K6 kısmî teyit (çift teyit DEĞİL): TDV ingiltere 1581 Levant Company + Cultural and Social History makalesi PMC9678017 (Turkey Company in 1581) okundu; FARK: ad Turkey Company, Levant Company 1592; Woodhead/Roy Eylül 1581 günü doğrulanmadı | K6 kısmî teyit (çift teyit DEĞİL): bu turda sayılır yeni metin yok. Öncü Çakır, Ankara Üniv. yüksek lisans tezi (2023) okundu, ölçüt gereği sayılmadı: Mayıs/Haziran 1580, şirket 11 Eylül 1581 adı Türkiye Şirketi. || 18.12 TEYİT2-3 [okunmadi]: Bu turda yeni tam metin okunmadı. Önceki turdan kalan düzeltme adayı geçerli: Turkey Company 11 Eylül 1581'de kuruldu, Levant Company 1592'de; kartın 'Levant Company 1581' ifadesi (TDV ingiltere atfı) düzeltilmeli ('Turkey Company 1581'). 1580 ahidnâme günü ikinci kaynakta Mayıs/Haziran 1580 olarak geçti (Öztürkçi/Çakır tezi sayılmadı). [k2: yok (bu turda yeni metin okunmadı)]" },

// ── 1612 HOLLANDA'YA İLK AHİDNÂME ──────────────────────────────────────────
{ id:"antlasma4-hollanda-1612", tur:"sebep-sonuc",
  baslik:"Hollanda'ya ilk ahidnâme (1612)",
  kisa:"İspanya'ya karşı bağımsızlık savaşı veren bir cumhuriyetin elçisi, Fransız ve İngiliz elçilerinin engellemelerine rağmen padişahın huzuruna çıktı — ve kendi bayrağıyla ticaret hakkını aldı.",
  sebep:{ b:"Hollandalı tüccarların Fransız, sonra İngiliz bayrağı altında ticaret yapmak zorunda kalması", t:"1601-12" },
  sonuc:{ b:"I. Ahmed'in Felemenk Birleşik Cumhuriyeti'ne ilk ahidnâmeyi vermesi", t:"1612-07-06" },
  bag:"Önemi: Osmanlı Devleti, İspanya'ya karşı bağımsızlık mücadelesi veren Felemenk Birleşik Cumhuriyeti'ni resmen tanımış oldu. 1680'de aynen yenilenen bu ahidnâme, kapitülasyonların kaldırıldığı 1923 Lozan Antlaşması'na kadar Akdeniz'deki Hollanda varlığını şekillendirdi.",
  surec:"1536 ahidnâmesiyle Hollandalı tüccarlar Fransız bayrağı altında ticaret yapıyordu; 1601 ve 1604 İngiliz ahidnâmeleri onları İngiliz bayrağına bağladı. Felemenk Genel Meclisi Cornelis Haga başkanlığında bir heyeti İstanbul'a göndermeye karar verdi; Haga 7 Eylül 1611'de yola çıktı ve 17 Mart 1612'de İstanbul'a geldi. Tâlimatında Hollandalı esirlerin serbest bırakılması ve kendi bayrakları altında ticaret hakkı vardı. Fransız ve İngiliz elçileri, İspanya'ya isyan etmiş bir ülkenin temsilcisini kabul etmenin padişahın itibarını sarsacağını söyleyerek kabulünü engelledi. Vezir (eski kaptanıderyâ) Halil Paşa'nın yardımıyla Haga 1 Mayıs 1612'de I. Ahmed tarafından kabul edildi; Venedik, Fransa ve İngiltere elçilerinin engellemelerine rağmen ahidnâmeyi aldı.",
  hukumler:[
    "Fransa ve İngiltere'ye verilenlerle aynı imtiyazlar tanındı.",
    "Felemenk Birleşik Cumhuriyeti'ne İstanbul'da elçilik açma hakkı verildi.",
    "Osmanlı iskelelerinde konsolosluk açma hakkı verildi.",
    "Bazı adlî ve ticarî imtiyazlar tanındı; Hollandalı esirlerin serbest bırakılması için hükümler konuldu."
  ],
  metin:"Osmanlı hükümeti yeni müttefikini tanımak için Vezir (eski kaptanıderyâ) Halil Paşa'nın adamı Ömer Ağa'yı Hollanda'ya gönderdi; Ömer Ağa önce ahidnâme suretleriyle Tunus ve Cezayir'e gidip Hollandalı esirleri kurtardı. Padişahın isteği üzerine Haga dâimî elçi olarak İstanbul'da kaldı (1612-1639); Leiden Üniversitesi'nde Arap ve Türk dilleri kürsüsünün kurulması da onun gayretleriyle gerçekleşti. TDV'ye göre Osmanlılar Hollanda'ya daha çok İspanya'ya karşı ittifak kurulabilecek bir deniz gücü olarak siyasî açıdan bakıyor, Hollandalılar ise işin ticarî yönüyle ilgileniyordu.",
  kesinlik:"kesin",
  zincir:[],
  olay:["1612-07-06|Hollanda"],
  kaynak:"TDV: hollanda (bayrak meselesi, Haga'nın yolculuğu ve kabulü, 6 Temmuz 1612 ahidnâmesi ve hükümleri, Ömer Ağa, 1680 yenilemesi, Lozan'a kadar süren etkisi)",
  ic_not:"çift teyit: TDV hollanda + Bülent Arı, Cornelis Haga ve 1612 Hollanda kapitülasyonları (Bilkent Ü. doktora tezi, 2003; tam metin okundu: Haga 7 Eylül 1611de yola çıktı, 17 Mart 1612de İstanbulda, 1 Mayıs 1612de padişah huzurunda, kapitülasyon 6 Temmuz 1612de teslim, tarihi 2-11 Temmuz; Halil Paşa desteği; Ömer Ağa Tunus ve Cezayire esir için; Haga 27 yıl elçi); FARK: Arıya göre Halil Paşa 1612de kaptanıderya değil vezirdi (azledilmiş, 1613te yeniden atandı); hükümlerin ayrıntısı ve 1680 yenilemesi bu okumada doğrulanmadı HAKEM (MAC 16.12, Ç-K6-T2A-9): Halil Paşa 1611'de kaptanıderyâlıktan azledilmiş, 1613'te yeniden atanmıştır; 1612'de vezirdir — Acıpınar, TİD XXVIII/1 (2013) 5-35 + Divan (divandergisi.com Makale 155). Unvan düzeltildi." },

// ── 1612 NASUH PAŞA ANTLAŞMASI ─────────────────────────────────────────────
{ id:"antlasma4-nasuh-pasa-1612", tur:"sebep-sonuc",
  baslik:"Nasuh Paşa Antlaşması (1612)",
  kisa:"Şah Abbas'ın kazandıklarını tanıyan bir barış: yeni sadrazam, her yıl 200 yük ipek karşılığında İran'la Kanûnî devrinin sınırlarına döndü.",
  sebep:{ b:"Kuyucu Murad Paşa'nın Tebriz yakınlarına kadar ilerlemesi ve Şah Abbas'ın barış teklifi", t:"1610" },
  sonuc:{ b:"İstanbul'da İran ile barış (Nasuh Paşa Antlaşması)", t:"1612-11-20" },
  bag:"Önemi: 1578'de başlayan Osmanlı-Safevî savaşlarının ilk turunda Ferhad Paşa Antlaşması'yla kazanılan geniş toprakların fiilen elden çıktığının kabulüdür; barış 1555 Amasya sulhunu esas aldı. Ama ipek taahhüdü yerine getirilmeyince savaş kısa sürede yeniden başladı.",
  surec:"1610'da Kuyucu Murad Paşa Tebriz yakınlarındaki Acıçay'a kadar gelince Şah Abbas barış teklif etti ve her yıl 200 yük ipek vermeyi taahhüt etti. Kuyucu'nun Ağustos 1611'de ölümünden sonra sadrazam olan Nasuh Paşa'nın ilk önemli icraatı bu teklifi kabul etmek oldu. Nasuh Paşa kışı serhadde geçirdi, Mayıs 1612'de Diyarbekir'den Halep'e geçip İran elçilerini bekledi. Şah Abbas kazaskerinin yanına İsfahan ve Kazvin kadılarını katarak elçilik heyeti gönderdi; sadrazam heyetle birlikte İstanbul'a geldi.",
  hukumler:[
    "Barış 962 (1555) Amasya sulhu esas alınarak yapıldı.",
    "İran her yıl 200 yük ipek verecekti."
  ],
  metin:"Barış 26 Ramazan 1021 / 20 Kasım 1612'de İstanbul'da yapıldı. TDV'ye göre üç yıl sonra taahhüdünü yerine getirmeyen Şah Abbas'a karşı gönderilen Öküz Mehmed Paşa'nın Revan seferi başarısız oldu; 100 yük ipek şartıyla yapılan bir antlaşma Sultan Ahmed tarafından kabul edilmedi ve savaş 1618 Serav antlaşmasına kadar sürdü. Nasuh Paşa aynı yıl Zitvatorok hükümlerinin Edirne'de yeniden görüşülmesini ve Avusturya barışının teyidini de yürüttü.",
  kesinlik:"kesin",
  zincir:[],
  olay:["1612-11-20|Nasuh"],
  kaynak:"TDV: nasuh-pasa (barış teklifinin kabulü, İran elçilik heyeti, 26 Ramazan 1021 / 20 Kasım 1612, 1555 sulhunun esas alınması, 200 yük ipek) · TDV: abbas-i (Acıçay, taahhüdün yerine getirilmemesi, Revan seferi)",
  ic_not:"kısmî teyit (çift teyit DEĞİL): Küpeli, Özer, «Transkafkasya'da Güç ve Rekabet», Cihannüma 1/1 (2015) s. 99-100: 1610 Kuyucu Murad Paşa Tebriz seferi, 1611 ölümü, halefi Nasuh Paşa, 1612 barışı, sınırın komisyona havalesi, Şah Abbas'ın sözü verilen ipeği; Heper-Öntuğ, Karadeniz Araştırmaları 73 (2022) s. 59-61: 1612 Nasuh Paşa barışı, 1615'te bozulma. 20 Kasım 1612 günü, 200 yük ipek ve Amasya 1555 esası iki makalede de yok; yalnız TDV'de kalır. | K6 kısmî teyit (çift teyit DEĞİL): TDV iran 1021 (1612) İstanbul-Nasuh Paşa antlaşması; FARK/teyitsiz: kartın kendi kaynağı olduğundan bağımsız ikinci tanık sayılmadı, bağımsız akademik tam metin okunmadı | K6 kısmî teyit (çift teyit DEĞİL): Farsça ve Arapça aramada 20 Kasım, 200 yük ve Amasya esasını veren sayılır tam metin okunamadı. Benha Üniv. doktora tezi özeti (al-Awfi 2014) yalnız 1612 İstanbul antlaşmasını ve 1618de yüz yük ipeği anar; tam metin değil, sayılmadı. || 18.12 TEYİT2-3 [okunmadi]: Bu turda yeni akademik tam metin okunamadı: DergiPark article-file/2228751 açıldı ama Nasuh Paşa barışına dair içerik yerine IV. Murad'ın cülûsu ve 27 Temmuz 1612 gibi ilgisiz bir makale çıktı; Arapça iasj.rdd.edu.iq makalesi önceki turda bağlantı zaman aşımına uğramıştı. Küpeli, Cihannüma 1/1 (2015) s. 99-100 (okundu, Tebriz 1603 kartı için) 1612 barışını ve halef Nasuh Paşa'yı anlatır ancak 20 Kasım 1612 günü ve 200 yük ipek rakamı orada yoktur; yani gün ve ipek miktarı yalnız TDV'de kalıyor. [k2: yok (bu turda tam metin okunamadı)]" },

// ── 1618 SERAV ANTLAŞMASI ──────────────────────────────────────────────────
{ id:"antlasma4-serav-1618", tur:"sebep-sonuc",
  baslik:"Serav Antlaşması (1618)",
  kisa:"Erdebil önünde yenilen Osmanlı ordusu, intikam yürüyüşüne çıkarken Safevîlerin barış teklifini aldı; ipek haracı yarıya indi, geri kalan her şey Nasuh Paşa'daki gibi kaldı.",
  sebep:{ b:"Nasuh Paşa Antlaşması'nın ipek taahhüdünün yerine getirilmemesi ve 1615-1618 savaşları", t:"1615" },
  sonuc:{ b:"Serav Antlaşması — İran'la barışın yenilenmesi", t:"1618-09" },
  bag:"Önemi: 1612 barışını, ipek miktarını düşürerek yeniden kurdu ve altı yıl (1624'e kadar) yürürlükte kaldı. Bağdat'ın 1624'te Safevîlere geçmesiyle başlayacak yeni savaşların öncesindeki son Osmanlı-Safevî barışıdır.",
  surec:"Sadrazam Kayserili Halil Paşa kışı Diyarbekir'de geçirip Mayıs 1618'de İran'a karşı harekete geçti. Osmanlı ordusu 10 Eylül 1618'de Erdebil yakınlarında yenildi. Halil Paşa yenilginin intikamını almak üzere Erdebil'e yürüme kararı alınca Safevîler barış istedi ve bir anlaşma zemini oluştu. Genç Padişah II. Osman antlaşmayı İstanbul'da tasdik etti ama memnuniyetsizliğini, Halil Paşa'yı 18 Ocak 1619'da sadâretten alarak gösterdi.",
  hukumler:[
    "Daha önceki antlaşmalar (Nasuh Paşa, 1612) esas alındı.",
    "Tek değişiklik: İran'ın yıllık ipek vergisi 100 yüke indirildi."
  ],
  metin:"TDV'ye göre Serav Muahedesi adı verilen antlaşma 29 Eylül 1618'de II. Osman tarafından tasdik edildi ve 1624'e kadar yürürlükte kaldı. II. Osman'ın batıya, Lehistan'a yönelmesi (1621 Hotin seferi) doğu cephesindeki bu barış sayesinde mümkün oldu.",
  kesinlik:"kesin",
  zincir:[],
  olay:["1618-09-26|Serav","1618-09-10|Serav"],
  kaynak:"TDV: halil-pasa-kayserili (Erdebil yenilgisi 10 Eylül 1618, antlaşmanın hükmü, 29 Eylül 1618 tasdiki, 1624'e kadar yürürlük, azli) · TDV: osman-ii (Safevîlerin sulh istemesi, İstanbul'da tasdik, 18 Ocak 1619 azil) · TDV: abbas-i",
  ic_not:"TDV imza gününü vermiyor; tasdik 29 Eylül 1618. Madde t:1618-09-26 (imza günü olabilir, kaynağı bu oturumda OKUNMADI). | K6 kısmî teyit (çift teyit DEĞİL): TDV halil-pasa-kayserili/osman-ii + Küpeli, Özer, Cihannüma 1/1 (2015) s. 100-101 (tam metin): 1618 Serav Sahrası barışı, 1555 Amasya esası, yıllık 100 yük ipek, Halil Paşa'nın Erdebil yürüyüşü ve barış teklifi uyuşur; FARK: Küpeli Pol-i Şikeste bozgununu 24-25 Ağustos 1618 verir (TDV 10 Eylül 1618) ve mühürlü suretin teslimini 1619 Eylül sonu yazar (TDV tasdik 29 Eylül 1618). | K6 kısmî teyit (çift teyit DEĞİL): yeni tanık sayılmadı. Farsça aramada Esedî vd., Safevî döneminde İran-Osmanlı ilişkileri (ensani.ir 356043, tam metin, hakemlik durumu doğrulanmadı) okundu: Yadigâr Ali Sultan elçiliğiyle nihai barışı Cemâziyelevvel 1029 (1620) verir ve ipek yükünü 120 gösterir; güvenilirliği zayıf görüldü. || 18.12 TEYİT2-3 [okunmadi]: Bu turda Serav için yeni akademik tam metin açılmadı. Önceki turun Küpeli, Cihannüma 1/1 (2015) s. 100-101 teyidi geçerli kalır: Pol-i Şikeste bozgunu 24-25 Ağustos 1618 (TDV 10 Eylül 1618) ve mühürlü suretin 1619 Eylül sonu teslimi ile TDV'nin 29 Eylül 1618 tasdiki arasında gün farkı çözülmedi; kart olayında 1618-09-26 ve 1618-09-10 var, imza gününün (26 Eylül) kaynağı hâlâ teyitsiz. [k2: yok (bu turda yeni kaynak okunmadı)]" },

// ── 1621 HOTİN ANTLAŞMASI ──────────────────────────────────────────────────
{ id:"antlasma4-hotin-1621", tur:"sebep-sonuc",
  baslik:"Hotin Antlaşması (1621)",
  kisa:"Genç padişahın tabyalar önünde tıkanan seferi, Osmanlı lehine bir barışla bitti ve zafer diye ilân edildi — ama ordunun padişaha güveni burada kırıldı.",
  sebep:{ b:"II. Osman'ın Kazak akınları ve Lehistan'la süren savaş hali üzerine Lehistan seferine çıkması", t:"1621" },
  sonuc:{ b:"Hotin önlerinde Osmanlı-Leh antlaşması", t:"1621-10-09" },
  bag:"Önemi: Dinyester'i Osmanlı-Leh sınırı olarak tespit etti. Seferin sonuçsuzluğu, II. Osman ile kapıkulu arasındaki güvensizliği derinleştirdi ve 1622'deki tahttan indirilişine giden yolu açtı.",
  surec:"Avrupa'da Otuzyıl Savaşları'nın karışıklığı ve Habsburglarla barış (27 Şubat 1618 anlaşması) Lehistan seferini kolaylaştırıyordu. II. Osman sefer kararından sonra kardeşi Şehzade Mehmed'i öldürttü (12 Ocak 1621). Chodkiewicz komutasındaki Leh-Litvanya ordusu, Sahajdačnyj idaresindeki Ukrayna Kazaklarının da yardımıyla, küçük ve kullanışsız kalenin yakınında hendek ve tabyalarla güçlü bir savunma hattı kurmuştu. Padişahın bizzat çabasına rağmen hücumlar sonuç vermedi; paşalar arasındaki rekabet ve idarî beceriksizlikler başarısızlığın başlıca âmilleriydi. II. Osman sadrazamı azledip Dilâver Paşa'yı getirdi (17 Eylül 1621). Bu sırada gelen barış teklifi Osmanlılar lehine olduğundan kabul edildi.",
  hukumler:[
    "Dinyester (Turla) nehri sınır sayıldı.",
    "Hotin Kalesi Osmanlı'ya tâbi Boğdan voyvodalarının idaresine bırakıldı."
  ],
  metin:"Antlaşma 9 Ekim 1621'de imzalandı; padişah 23 Zilkade'de (9 Ekim) İstanbul'a dönmek üzere Hotin önlerinden ayrıldı. Sonuç alınamamasına rağmen sefer büyük bir zafer olarak ilân edildi. TDV'ye göre Hotin'de yeterli muhafız ve silah bırakılmadı. II. Osman'ın sefer sırasında askeri tek tek saydırması ve fevrî davranışları kapıkulunu rahatsız etmişti; Karaçelebizâde, padişahın başarısızlık yüzünden askere kırgın olduğunu ve bu duygularla hacca niyet ettiğini yazar — bu niyet 1622'deki isyanın kıvılcımlarından biri oldu.",
  kesinlik:"kesin",
  zincir:[],
  olay:["1621-10-09|Hotin"],
  kaynak:"TDV: hotin (Leh-Kazak tahkimatı, 9 Ekim 1621 antlaşması, Dinyester sınırı, Hotin'in Boğdan voyvodalarına bırakılışı) · TDV: osman-ii (seferin sebepleri, 1618 Habsburg anlaşması, Şehzade Mehmed'in katli, başarısızlık sebepleri, Dilâver Paşa, barış teklifinin kabulü, zafer ilânı, sonraki güvensizlik)",
  ic_not:"çift teyit: TDV hotin + osman-ii ile Kołodziejczyk, Ottoman-Polish Diplomatic Relations (Brill 2000) s.131-132 ve belge 35 (9 Ekim 1621) tam metin — Dilaver Paşa ve Leh komisyonerleri, belgeler 9 Ekim 1621de imzalanıp değiş tokuş edildi, Dinyester sınır olarak yeniden teyit, Hotin Boğdan voyvodasına iade; FARK: Kazalak-Gündüz (Osmanlı 1999) Lehistanın vergiyi sürdüreceğini de yazar, kart anmıyor; padişahın Hotinden ayrılış günü ve Dilaverin 17 Eylül ataması bu okumada doğrulanmadı || TEK CİDDİ KAYNAK (Emre kararı 22.12.2026): TDV hotin + osman-ii; Kołodziejczyk, Ottoman-Polish Diplomatic Relations (Brill 2000) s.131-132 ve belge 35 — 23.12 HAVVA sınıflama (okunmadı sözü yan not)", yayin_adayi:true },

// ═══ PARTİ 2 · 1713 – 1830 ═══════════════════════════════════════════════
// Atlananlar (kendi antlaşma kartı zaten var — hükümler ekokuma/_antlasma2'de,
// sebep-sonuç eşinde): Vasvar 1664 · Bucaş 1672 · Karlofça 1699 · İstanbul 1700 ·
// Prut 1711 · Pasarofça 1718 · Belgrad 1739 (Niş/Rusya hükümleri de o kartta) ·
// Küçük Kaynarca 1774 · Yaş 1792 · Bükreş 1812 · Edirne 1829 · Bahçesaray 1681
// (ekokuma_rivayet sebep-sonuç kartı). Gence 1735: Rusya-İran antlaşması, Osmanlı
// taraf değil (D111; TDV iran). ABD 1830: TDV `amerika-birlesik-devletleri`
// antlaşmayı anmıyor, akademik kaynak bu turda OKUNMADI — yazılmadı.

// ── 1713 EDİRNE ANTLAŞMASI (RUSYA) ─────────────────────────────────────────
{ id:"antlasma4-edirne-rusya-1713", tur:"sebep-sonuc",
  baslik:"Edirne Antlaşması (1713): Rusya ile Prut'un teyidi",
  kisa:"Prut'ta kuşatılan çar kurtulmak için imza atmıştı; o imzanın gereğini yaptırmak iki yıl, iki savaş ilânı ve yeni bir antlaşma aldı.",
  sebep:{ b:"Rusya'nın Prut Antlaşması (1711) hükümlerini yerine getirmeyi sürüncemede bırakması", t:"1711-07-21" },
  sonuc:{ b:"Edirne'de Rusya ile yeni antlaşma — Azak'ın Osmanlı'da kalması", t:"1713-06-24" },
  bag:"Önemi: Prut zaferinin kâğıt üstündeki kazancını fiilî kazanca çevirdi; Azak ve çevresi Osmanlı'ya döndü ve kuzey cephesi yirmi yıl kadar sustu. TDV'ye göre bundan sonra Osmanlı gözünü Karlofça'da kaybedilen Mora'ya çevirdi.",
  surec:"Prut'taki temessük asıl barışın İstanbul'da yapılacağını söylüyordu ve TDV'ye göre hükümlerin yerine getirilmesi sürüncemede kaldı. Osmanlı Devleti Rusya'ya iki kez daha savaş ilân etti; İsveç Kralı XII. Karl'ın Osmanlı topraklarındaki faaliyetleri de gerginliği besliyordu. 27 Nisan 1713'te sadrazam olan Silâhdar (Şehid) Ali Paşa'nın ilk işi, Prut Antlaşması'nın Rusya ve Lehistan'la ilgili bazı maddelerini açıklığa kavuşturmak ve Rusya'yı şartlara uymaya zorlamak oldu. Çarın imzasının gereği, TDV'nin ifadesiyle ancak yine tehditle, Edirne'de yapılan antlaşmayla sağlandı.",
  hukumler:[
    "Prut Antlaşması'nın Rusya ve Lehistan'la ilgili bazı maddeleri açıklığa kavuşturuldu.",
    "Rusya Prut'ta verdiği taahhütleri yerine getirecekti; Azak ve çevresi Osmanlı'ya bırakıldı."
  ],
  metin:"Antlaşma 24 Haziran 1713 tarihlidir. Azak 1736'da yeniden Rus eline geçti ve 1739 Belgrad Antlaşması'yla istihkâmları yıkılmak şartıyla Rusya'ya bırakıldı. Silâhdar Ali Paşa, Rus meselesi kapandıktan sonra Venediklilerin Karlofça'ya aykırı davranışlarını gerekçe gösterip 1714'te Venedik'e savaş açtı; Mora kısa sürede geri alındı (1715) ve bu savaş 1718 Pasarofça'ya uzandı.",
  kesinlik:"kesin",
  zincir:[],
  olay:["1713-06-24|Edirne Antlaşması"],
  kaynak:"TDV: ahmed-iii (24 Haziran 1713 Edirne antlaşması, Azak'ın geri alınması, Mora hedefi) · TDV: prut-antlasmasi (hükümlerin sürüncemesi, iki savaş ilânı, 1713 Edirne) · TDV: sehid-ali-pasa (27 Nisan 1713 sadâret, Prut maddelerinin açıklığa kavuşturulması) · TDV: azak (1713'te Osmanlı'ya bırakılış, 1736, 1739)",
  ic_not:"OKUR METNİNDEN TAŞINDI: Sınır düzenlemesinin ayrıntıları TDV'de okunmadı.. TDV sehid-ali-pasa Ali Paşa'nın bu işini 'Temmuz 1713' diye tarihliyor; ahmed-iii ve prut-antlasmasi antlaşmayı 24 Haziran 1713 veriyor. Madde 24 Haziran'da; fark muhtemelen tasdik/uygulama aşamasıdır, hüküm verilmedi. Hüküm listesi bilerek kısa — antlaşmanın madde metni okunmadı. | K6 kısmî teyit (çift teyit DEĞİL): Efe-Kızıl, KAÜİİBFD 9/17 (2018) Rusya-Osmanlı bölümü: 24 Haziran 1713 Edirne, Polonya iki ayda boşaltılacak, XII. Karl serbestçe dönecek, Azak Osmanlı'ya iade + Çiçek, TDA 127/250 (2021) s.43-44 (Rusya ahidname defteri): Edirne, Azak'tan çekilme ve Lehistan'a karışmama taahhüdü; FARK: Çiçek günü 27 Haziran 1713 verir (kart 24 Haziran, TDV ile aynı); Çiçek ayrıca 17 Nisan 1712 yedi maddelik önceki anlaşmayı anlatır; Silâhdar Ali Paşa/sınır ayrıntısı hiçbirinde okunmadı | K6 kısmî teyit (çift teyit DEĞİL): TDV prut-antlasmasi 24 Haziran 1713; FARK/teyitsiz: kartın kendi kaynağı olduğundan bağımsız ikinci tanık sayılmadı, bağımsız akademik tam metin okunmadı | K6 K6 MAC teyit turu 16.12 (H-45): Т. А. Базарова, Vestnik VolGU, ser. 4, 28/2 (2023) 15-26, doi 10.15688/jvolsu4.2023.2.2, pdf s.1  | Sonuc: 13 Haziran OS = 24 Haziran NS; TDV ile çift teyit. Çiçek'in 27 Haziran'ı desteklenmedi (aynı makale: metin teatisi 22 Haziran OS = 3 Temmuz NS). | K6 çift teyit: TDV ahmed-iii/prut-antlasmasi + Базарова, Vestnik VolGU ser.4, 28/2 (2023) s.15-26, bu turda tam metin: barış 13 Haziran 1713 (eski usul; yeni 24), 1712 İstanbul metnine dayanır, Lehistandan çekilme. Azak bu makalede ayrıca anılmıyor; Azak için önceki turda okunan Efe-Kızıl (2018). FARK: metin teatisi 22 Haziran eski usul. || TEK CİDDİ KAYNAK (Emre kararı 22.12.2026): TDV ahmed-iii/prut-antlasmasi + Bazarova, Vestnik VolGU ser.4, 28/2 (2023) s.15-26 (tam metin) — 23.12 HAVVA sınıflama (okunmadı sözü yan not)", yayin_adayi:true },

// ── 1724 İSTANBUL (İRAN) MUKĀSEMENÂMESİ ────────────────────────────────────
{ id:"antlasma4-iran-mukasemenamesi-1724", tur:"sebep-sonuc",
  baslik:"İstanbul (İran) Mukāsemenâmesi (1724)",
  kisa:"Çöken Safevî ülkesinin üzerinde iki imparatorluk karşı karşıya geldi; savaşmak yerine Fransız elçisinin aracılığıyla haritayı paylaştılar.",
  sebep:{ b:"Afgan istilâsıyla Safevî Devleti'nin çökmesi ve Rusya'nın Derbend ile Bakü'yü alması", t:"1722" },
  sonuc:{ b:"İstanbul'da Rusya ile İran Mukāsemenâmesi", t:"1724-06-24" },
  bag:"Önemi: Osmanlı ile Rusya'nın bir üçüncü ülkenin toprağını aralarında paylaştığı antlaşma. İki devletin Kafkasya'nın doğusunda çatışmasını önledi ve Osmanlı ordusunun Batı İran'a yayılmasının hukukî zeminini kurdu; ama kalıcı olmadı, çünkü paylaşılan ülke yeniden ayağa kalktı.",
  surec:"İran'daki kargaşada Osmanlı ordusu doğu sınırını güvenceye almak için Batı İran şehirlerine girmek zorunda kaldı; Ruslar ise 1723'te Derbend ve Bakü'yü almıştı. İki devlet Kafkasya'nın doğusunda karşı karşıya geldi. TDV iran maddesine göre Rusya, şahlık iddiasındaki II. Tahmasb ile bir anlaşma yapıp Hazar kıyısındaki vilâyetleri ilhak etmiş, karşılığında ona askerî yardım vaat etmişti; bu Osmanlı sarayını endişelendirdi. Fransız elçisi Marquis de Bonnac'ın aracılığıyla İstanbul'da ahidnâme imzalandı.",
  hukumler:[
    "Osmanlı ve Rus işgalindeki İran ve Kafkasya toprakları iki devlet arasında paylaşıldı; paylaşım resmîleşti.",
    "İki devlet bu yolla aralarındaki gergin duruma son verdi."
  ],
  metin:"Antlaşmadan sonra Osmanlı ordusu Gence, Nahcıvan, Hoy, Revan, Merend, Selmâs, Sîne, Kirmanşah, Nihâvend ve Hemedan'ı aldı (Hemedan 31 Ağustos 1724'te, elli dokuz günlük kuşatmadan sonra). Yenilen II. Tahmasb mukāsemenâmenin şartlarını kabule mecbur oldu; ancak formaliteler tamamlanmadan Afganlı Mîr Üveysoğulları onu tahttan indirdi. Yeni hâkim Eşref Han antlaşmayı tanımadı ve batı şehirlerini istedi; Kasım 1726'da Nihâvend yakınında Osmanlı ordusu yenildi. İsfahan'ı alma teşebbüsü ise sonuçsuz kaldı.",
  kesinlik:"kesin",
  zincir:[],
  olay:["1724-06-24|Mukāsemenâmesi"],
  kaynak:"TDV: ahmed-iii (Derbend-Bakü meselesi, Bonnac aracılığı, 24 Haziran 1724, sonraki fetihler, Eşref Han) · TDV: iran (Rusya-Tahmasb anlaşması, 1136/1724 ahidnâmesi, paylaşımın resmîleşmesi) · TDV: hemedan (31 Ağustos 1724 fethi)", teyit: "TDV ahmed-iii + hemedan tam metin okundu (Chrome, 16.12): UYUSUR - 24 Haziran 1724 Bonnac araciligi, sehir listesi (Gence...Hemedan), Hemedan 31 Agustos 1724 elli dokuz gun kusatma, Tahmasb, Esref Han'in tanimamasi, Kasim 1726 Nihavend. Okunmadi: TDV iran maddesi 1136 ahidnamesi; Isfahan tesebbusu ve Mir Uveys ayrintisi.",
  ic_not:"TDV antlaşmanın paylaşım çizgisini ayrıntılı VERMİYOR (hangi vilâyetin kime düştüğü okunmadı); kart bilerek genel kaldı. || 16.12 PAY7 ÇİFT TEYİT: çift teyit: k1 (TDV ahmed-iii/iran/hemedan) + k2 (CHI 7): 24 Haziran 1724'te Fransız elçisinin arabuluculuğuyla Rusya ile Babıâli arasında KB İran'ı paylaşan antlaşma. Teyit edilmeyen: Hemedan 31 Ağustos 1724 (59 gün kuşatma), Kasım 1726 Nihâvend yenilgisi, şehir listesi (k2'de aranmadı/bulunamadı). Paylaşım çizgisi ayrıntısı TDV'de de k2'de de okunmadı (kart bilerek genel). [k2: The Cambridge History of Iran, c. 7 (ed. Avery-Hambly-Melville, Cambridge UP 1991), Safevî sonu / Rus-Osmanlı bölümü, archive.org tam metin OCR (sayfa numarası OCR'dan çıkarılamadı)] || TEK CİDDİ KAYNAK (Emre kararı 22.12.2026): TDV ahmed-iii/iran/hemedan + Cambridge History of Iran c.7 (1991) (okunmuş çift teyit) — 23.12 HAVVA sınıflama (okunmadı sözü yan not)", yayin_adayi:true },

// ── 1727 HEMEDAN ANTLAŞMASI ────────────────────────────────────────────────
{ id:"antlasma4-hemedan-1727", tur:"sebep-sonuc",
  baslik:"Hemedan Antlaşması (1727)",
  kisa:"Sahada yenilen taraf masada kazandı: Osmanlı'nın yeni bir sefere hazırlandığı haberi, Afgan şahını geniş tavizlere razı etti.",
  sebep:{ b:"Eşref Han'ın 1724 paylaşımını tanımaması ve Nihâvend'deki Osmanlı yenilgisi", t:"1726-11" },
  sonuc:{ b:"Eşref Han ile Hemedan Mukāsemenâmesi", t:"1727-10-04" },
  bag:"Önemi: Osmanlı'nın İran'da ulaştığı en geniş sınırı kâğıda geçirdi. TDV'ye göre bu mesele III. Ahmed'in saltanatı için bir dönüm noktası oldu: doğudaki kanlı savaşlar padişaha ve Sadrazam Nevşehirli İbrâhim Paşa'ya karşı düşmanlığı artırdı ve 1730 Patrona Halil isyanına giden zemini hazırladı.",
  surec:"Afgan Mîr Mahmud'u 1725'te tahttan indiren Eşref Han, İran'ın batı şehirlerinin kendisine bırakılmasını istiyordu. Kasım 1726'da Nihâvend yakınında Osmanlı ordusu İran-Afgan kuvvetlerine yenildi ve Eşref, Irak cephesi kumandanı Bağdat Valisi Ahmed Paşa'yı Hemedan'dan çıkardı. Buna rağmen durumu kötüleşen Eşref barışı tercih etti. TDV'ye göre İran'daki karışıklık ve Osmanlı ordusunun yeni sefer hazırlığı haberinin Hemedan'a ulaşması, antlaşmaya Osmanlı lehine hükümler konmasını sağladı.",
  hukumler:[
    "III. Ahmed bütün Müslümanların halifesi olarak tanındı.",
    "1724 Mukāsemenâmesi'nde adı geçen İran ve Kafkasya toprakları Osmanlı'da kaldı.",
    "Bunlara ek olarak Hûzistan, Zencan, Kazvin, Sultâniye ve Tahran eyaletleri Osmanlı idaresine geçti.",
    "Eşref Han İran Kürdistanı'nı, Azerbaycan'ı, Karabağ'ı ve Gürcistan'ı Osmanlı'ya bıraktı (TDV iran)."
  ],
  metin:"Kazanımlar kısa ömürlü oldu. Safevî hânedanını ihya etmek üzere II. Tahmasb'ın yanında yer alan Afşar aşiretinden Nâdir (Tahmasb Kulı) Afganları yendi; İranlılar Nihâvend'i aldı ve Hemedan 2 Temmuz 1730'da Safevîlere geçti. TDV'ye göre doğudaki kanlı savaşlar padişaha ve sadrazama karşı düşmanlığı artırdı.",
  kesinlik:"kesin",
  zincir:[],
  olay:["1727-10-04|Hemedan Antlaşması"],
  kaynak:"TDV: ahmed-iii (Eşref Han, Kasım 1726 Nihâvend, 4 Ekim 1727 Hemedan Mukāsemenâmesi, Osmanlı lehine hükümler, dönüm noktası) · TDV: iran (hilâfetin tanınması, ek eyaletler, bırakılan bölgeler) · TDV: ahmed-pasa (Eşref ile savaş ve antlaşma) · TDV: hemedan (1730'da Safevîlere geçiş)",
  ic_not:"🔴 TDV KENDİ İÇİNDE ÇELİŞİYOR, hüküm verilmedi: ahmed-iii '4 Ekim 1727', ahmed-pasa 'ertesi yıl (1727)'; ama hemedan maddesi Hemedan Barış Antlaşması'nı '17 Safer 1141 (22 Eylül 1728)' diye veriyor — neredeyse bir yıl fark. Madde t:1727-10-04 çoğunluğa uyuyor; ayrıca bildirildi. || 18.12 TEYİT2-3 [kismi]: GÜN TEYİTLİ: Demlikoğlu s. 285 'Bağdat Valisi Ahmed Paşa'nın arabuluculuğuyla 4 Ekim 1727 tarihinde Hemedan Antlaşması imzalandı' yazar, kart sonuc.t 1727-10-04 ile aynı. Nihâvend yenilgisi Kasım 1726 (s. 284, kartın sebep.t 1726-11 ile uyumlu); Eşref'in Nadir tehdidi yüzünden barışa mecbur kalması uyumlu. FARKLAR: (1) Demlikoğlu antlaşmanın DOKUZ maddeli olduğunu ve Osmanlı'ya katılan eyaletlerin Kirmanşah, Hemedan, Erdelan, Lüristan, Nihâvend, Tebriz, Azerbaycan, Gence, Karabağ ve Revan olduğunu yazar; kart hukumler'inde 'Hûzistan, Zencan, Kazvin, Sultâniye ve Tahran' (TDV'ye dayalı) var ve Demlikoğlu'nda yok, yani eyalet listesi iki kaynakta ayrışıyor, hukumler'e 'kaynaklar ayrışıyor' ic_not'u yazılmalı; (2) kart metin alanı Hemedan'ın 2 Temmuz 1730'da Safevîlere geçtiğini söyler, Demlikoğlu s. 285 Nâdir'in Nihâvend'i 1 Temmuz 1730'da, Hemedan'ı 7 Temmuz 1730'da aldığını yazar: 2 Temmuz yerine 7 Temmuz olabilir, hakem kaynak gerekir; (3) Hemedan 1724 kuşatması 1 Eylül 1724'te sona erdi (Aktepe dolayı). Antlaşma metni kendisi ve 'Halife olarak tanınma' maddesi okunmadı. [k2: Uğur Demlikoğlu, 'H. 1142 (M. 1729-1730) Tarihli Büyük Kale Defterine Göre Hemedan Kalesi Piyade ve Süvari Levendleri', Fırat Üniversitesi Sosyal Bilimler Dergisi 24/1 (2014) s. 284-285 (DergiPark article-file/157371; tam metin okundu; Yazıcı DİA 'Hemedân', Kulbilge doktora tezi 2010, Uzunçarşılı IV'e dayanır)]" },

// ── 1732 AHMED PAŞA ANTLAŞMASI ─────────────────────────────────────────────
{ id:"antlasma4-ahmed-pasa-1732", tur:"sebep-sonuc",
  baslik:"Ahmed Paşa Antlaşması (1732)",
  kisa:"Bağdat valisi zaferden sonra barış imzaladı ve Tebriz'i İran'a bıraktı; padişah antlaşmayı tanımadı, barışı yapanları görevden aldı ve savaş yeniden başladı.",
  sebep:{ b:"II. Tahmasb'ın Safevî gücünü toparlayıp Batı İran'daki Osmanlı kazanımlarına saldırması", t:"1730" },
  sonuc:{ b:"Ahmed Paşa ile Muhammed Rızâ Kulı arasında barış antlaşması", t:"1732-01-08" },
  bag:"Önemi: Osmanlı'nın 1724-1727 kazanımlarının bir kısmından vazgeçtiği ilk antlaşma. Tebriz'in bırakılması İstanbul'da kabul görmedi; antlaşma barış getirmek yerine yeni bir savaşın ve Nâdir'in yükselişinin başlangıcı oldu.",
  surec:"Safevîler 1730'da Hemedan'ı geri aldı. Şark seraskerliğine getirilen Bağdat Valisi Ahmed Paşa 15 Eylül 1731'de (TDV hemedan: 16 Eylül, Korican) İranlıları yendi ve Hemedan'a yeniden girdi; Hekimoğlu Ali Paşa da Urmiye ve Tebriz'i aldı. Ardından Ahmed Paşa ile İran tarafından Muhammed Rızâ Kulı arasında barış imzalandı. TDV ahmed-pasa'ya göre Ahmed Paşa bu seferde önce Kirmanşah ve Erdelân'ı almıştı.",
  hukumler:[
    "Tebriz, Erdelân, Kirmanşah, Hemedan, Huveyze ve Luristan İran'a bırakıldı.",
    "Gence, Tiflis, Revan, Şirvan, Şemâhî ve Dağıstan dolayları Osmanlı'da kaldı."
  ],
  metin:"I. Mahmud Tebriz'in İran'a bırakılmasına karşı çıktı; barış taraftarı Sadrazam Topal Osman Paşa ile Şeyhülislâm Paşmakçızâde Abdullah Efendi'yi görevden aldı, Beşir Ağa'nın telkiniyle Hekimoğlu Ali Paşa'yı sadrazam yaptı ve 6 Ekim 1733'te İran'a savaş ilân edildi. Kandehar'dan dönen Nâdir de anlaşmayı tanımadı, II. Tahmasb'ı azledip III. Abbas'ı tahta çıkardı (1732), Kerkük'e saldırıp Bağdat'ı sekiz ay kuşattı; kuşatma Erzurum Valisi Osman Paşa'nın yardımıyla kaldırıldı. Hemedan ise bu antlaşmayla kalıcı olarak İran'da kaldı.",
  kesinlik:"kesin",
  zincir:[],
  olay:["1732-01-08|Ahmed Paşa"],
  kaynak:"TDV: mahmud-i--osmanli (15 Eylül 1731 zaferi, 12 Receb 1144 / 10 Ocak 1732 antlaşması ve paylaşımı, I. Mahmud'un itirazı, aziller, 6 Ekim 1733 savaş ilânı, Nâdir'in reddi, Bağdat kuşatması) · TDV: hemedan (16 Eylül 1731 Korican, 10 Receb 1144 / 8 Ocak 1732, Hemedan'ın İran'a bırakılışı) · TDV: ahmed-pasa (1732 antlaşmasında kısmî muhafaza) · TDV: iran (III. Abbas'ın tahta çıkarılışı 1732)",
  ic_not:"🔴 GÜN FARKI, TDV içinde: mahmud-i--osmanli '12 Receb 1144 / 10 Ocak 1732', hemedan '10 Receb 1144 / 8 Ocak 1732' (zafer günü de 15/16 Eylül 1731 diye bir gün farklı). Madde t: 30 Eylül 2026'da 1732-01-10'dan 1732-01-08'e çekildi (UYGULA-OLAYLAR-0930, TDV hemedan); kartın t'si ve bağı ona taşındı (UYGULA-KART-0930). Kuşatmayı kaldıran TDV'de 'Erzurum Valisi Osman Paşa' [TDV: mahmud-i--osmanli]; Topal Osman Paşa ile aynı kişi olup olmadığı bu kartta iddia edilmedi. | K6 kısmî teyit (çift teyit DEĞİL): TDV hemedan 10 Receb 1144 = 8 Ocak 1732; FARK/teyitsiz: kartın kendi kaynağı olduğundan bağımsız ikinci tanık sayılmadı, bağımsız akademik tam metin okunmadı | K6 kısmî teyit (çift teyit DEĞİL): L. Lockhart, Nadir Shah (London 1938), archive.org tam metin, s.56-58 — Kürican zaferi, antlaşma 10 Ocak 1732; Tebriz ve Aras güneyi-doğusundaki yerler İran’da, Gence, Tiflis, Revan, Nahçıvan, Gürcü krallıkları, Şirvan-Dağıstan’ın bir kısmı Osmanlı’da; Tebriz’in bırakılması tepki gördü, sultan beğenmedi. FARK: gün 10 Ocak; kart ve madde 8 Ocak (TDV hemedan). || 18.12 TEYİT2-3 [uyusmaz]: GÜN ÇELİŞKİSİ: kart sonuc.t ve olay 1732-01-08; KMÜ EFAD 188 'savaşlar 10 Ocak 1732 yılında imzalanan Ahmed Paşa Antlaşması ile sona erdi' yazar (arama özetinde TDV mahmud-i maddesi de 10 Ocak 1732 diye geçti ama o madde bu turda AÇILMADI, sayılmaz). Kartın kendi kaynağında 8 Ocak günü ayrıca doğrulanmalı; hakem için üçüncü kaynak (Kurtaran 2011 History Studies 3/3 s. 184-186, Uzunçarşılı IV/1) gerekir, bu turda okunmadı. Uyan: antlaşmanın Ahmed Paşa eliyle yapıldığı, savaşla alınan bazı yerlerin İran'a terk edilmesinin halk tepkisi doğurduğu ve I. Mahmud'un Sadrazam Topal Osman Paşa'yı azledip yerine Hekimoğlu Ali Paşa'yı getirdiği, Nadir'in antlaşmayı tanımayıp III. Abbas'ı tahta çıkardığı. Makalede Tebriz, 6 Ekim 1733 savaş ilanı ve şeyhülislam azli ayrıntısı okunmadı. [k2: KMÜ Edebiyat Fakültesi Dergisi 6/2 (2023) s. 188, 'Nadir Şah-I. Mahmud Düellosu: Osmanlı Devleti ve İran Arasında Savaş ve Diplomasi (1736-1747)' (DergiPark article-file/3551357; tam metin okundu; Danişmend 1971 s. 22-23 ve Kurtaran 2011 s. 184-186'ya dayanır)]" },

// ── 1736 İSTANBUL ANTLAŞMASI (NÂDİR ŞAH) ────────────────────────────────────
{ id:"antlasma4-istanbul-iran-1736", tur:"sebep-sonuc",
  baslik:"İstanbul Antlaşması (1736): Nâdir Şah ile barış",
  kisa:"Nâdir Şah tahtını tanıtmak ve Caferîliği beşinci mezhep kabul ettirmek istedi; ikincisi reddedildi, ama Kafkasya'daki Osmanlı kazanımları elden çıktı.",
  sebep:{ b:"Nâdir'in Gence, Tiflis ve Revan'ı geri alması ve Osmanlı-Rus ilişkilerinin bozulması", t:"1735" },
  sonuc:{ b:"Nâdir Şah ile 1639 Kasr-ı Şirin esasına dayanan anlaşma", t:"1736" },
  bag:"Önemi: 1722'den beri süren Osmanlı yayılmasının İran'daki son kazanımlarını da geri verdi ve sınırı 1639 çizgisine döndürdü. Rusya ile savaşın eşiğindeki Osmanlı için doğu cephesini kapatmanın bedeliydi. Mezhep meselesi ise çözülmedi, 1746'ya taşındı.",
  surec:"Nâdir 1733'te Bağdat'ı alamadıysa da Gence, Tiflis ve Revan'ı topraklarına kattı; 1735'te Ruslarla yaptığı Gence Antlaşması'yla Derbend ve Bakü'yü geri aldı. Rusya ile arası açılan Osmanlı, İran'la anlaşma yolları aradı ve 1639 Kasr-ı Şirin şartları zemin oldu. 1736 baharında Mugan kurultayında şah seçilen Nâdir, Abdülbâki Han'ı teklifleriyle İstanbul'a gönderdi: Caferî mezhebinin tanınması, her yıl İran'dan Mekke'ye bir emîr-i hac gönderilmesi, esir mübadelesi ve karşılıklı daimî elçi. Görüşmeler İstanbul'da sonuç vermeyince Mustafa Ağa İran'a gönderildi.",
  hukumler:[
    "Barış 1639 Kasr-ı Şirin Antlaşması esasına göre yapıldı.",
    "Caferîliğin beşinci mezhep olarak kabulü teklifi reddedildi.",
    "Nâdir'in şahlığı tanındı; buna karşılık İran'da Sünnîliğin resmen ilânı şart koşuldu."
  ],
  metin:"TDV antlaşmayı 1149 (1736) yılına koyar. Aynı yıl Ruslar Azak'a saldırdı (Mart 1736) ve Osmanlı 2 Mayıs 1736'da Rusya'ya savaş kararı aldı; Avusturya da savaşa katıldı. Doğudaki barış kısa sürdü: Nâdir 1743'te Kerkük'ü aldı ve Bağdat'ı kuşattı, son Osmanlı-İran savaşı 1746 Kerden Antlaşması'yla bitti.",
  kesinlik:"kesin",
  zincir:[],
  olay:["1736-09-01|Güney Kafkasya"],
  kaynak:"TDV: mahmud-i--osmanli (anlaşma zemini, Abdülbâki Han'ın teklifleri, Mustafa Ağa, 1149/1736 anlaşması ve şartları, 1736 Rus savaşı) · TDV: iran (1733-1735 kazanımları, 1735 Gence Antlaşması, 1736 Mugan kurultayı) · TDV: avsarlilar",
  ic_not:"OKUR METNİNDEN TAŞINDI: Gence, Tiflis ve Revan 1733-1735'te zaten Nâdir'in eline geçmişti; antlaşmanın bu yerlere dair bir hükmü TDV'de okunmadı.. TDV yalnız YIL veriyor (1149/1736); madde t:1736-09-01 ay/gün kaynaksız (maddenin kendi gun alanı da '1736'). 1149 hicrî yılı 1736 Mayıs'ında başlar. | K6 çift teyit: TDV (mahmud-i--osmanli, iran; kart künyesi, bu oturumda okunmadı) + Kırca, Nâdir Şah ve Caferîlik yaklaşımı 1736-1746, Tokat GOP Üniv. SBAD, Kış 2020, s.392-408 (s.396-397 okundu): Abdülbâki Han elçiliği, Caferîliğin beşinci mezhep olarak kabulü ve rükn şartı reddedildi, İran'ın Sünnîliği kabulü, tezyilde sınırın IV. Murad anlaşmasına (1639) göre düzenlenmesi. FARK: ahidname tarihi Cemaziyelâhir 1149 (Ekim 1736); karttaki 1736-09-01 kaynaksızdır ve Ekim 1736 ile uyuşmaz." },

// ── 1740 FRANSA KAPİTÜLASYONLARI ───────────────────────────────────────────
{ id:"antlasma4-fransa-kapitulasyon-1740", tur:"sebep-sonuc",
  baslik:"Fransa kapitülasyonlarının sürekli hâle gelmesi (1740)",
  kisa:"Belgrad barışında aracılık eden Fransız elçisi ödülünü aldı: her padişahla yenilenmesi gereken imtiyazlar artık süresiz oldu.",
  sebep:{ b:"Fransız elçisi Villeneuve'ün 1739 Belgrad antlaşmalarındaki aracılığı", t:"1739-09-18" },
  sonuc:{ b:"Fransa kapitülasyonlarının genişletilip sürekli hâle getirilmesi", t:"1740" },
  bag:"Önemi: TDV fransa maddesi bunu yabancı ve azınlık hakları açısından bir dönüm noktası sayar. Bir ahidnâmenin saltanat değişikliğinde yeniden gözden geçirilmesi esası kalktı; dostluk nişanesi olarak verilen imtiyazlar kalıcı bir hukukî yükümlülüğe dönüştü ve XIX. yüzyılda Kutsal Yerler meselesinde koz olarak kullanıldı.",
  surec:"Osmanlılarda kapitülasyon gibi önemli ahidnâmeler saltanat değişikliklerinde yeniden gözden geçirilirdi. 1716-1740 arasında Fransa ile uzlaşma yeniden kuruldu. Marquis de Villeneuve, 1739'da Avusturya ve Rusya ile yapılan Belgrad antlaşmalarında aracı olmuş ve kralının garantisini getirmişti. Bu hizmetin ardından I. Mahmud kapitülasyonları genişletip yeniledi; aynı dönemde İsveç'le bir savunma antlaşması (4 Ocak 1740) ve Fransız elçisinin girişimiyle İspanya ile ticaret antlaşması da yapıldı.",
  hukumler:[
    "Daha önce her padişahın yenilediği kapitülasyonlara devamlılık kazandırıldı; Villeneuve bunları halefleri adına da onaylattı.",
    "Fransa'nın vergi muafiyeti ve hukukî ayrıcalıkları teyit edildi.",
    "Bazı Batılı devletlerin gemilerinin Osmanlı limanlarına Fransız bayrağıyla girmesi hakkı teyit edildi.",
    "Katoliklere tanınan haklar bu metne girdi (TDV fransa, 1848 sonrası anlatıda)."
  ],
  metin:"TDV'ye göre 1739 barışlarıyla Osmanlı Devleti ile Avrupa devletleri arasında bir denge kuruldu ve 1768'e kadar sürecek uzun barış devri başladı. Sonraki yıllarda Fransızlar Levant ticaretinde ve Osmanlı limanları arasındaki taşımacılıkta öne çıktı. 1848'de iktidara gelen III. Napolyon, 1740 kapitülasyonlarıyla Katoliklere verilen hakları resmen talep etti; Rusya'nın Küçük Kaynarca'ya dayanan karşı talebiyle birlikte bu çekişme Kırım Savaşı'na giden yolu açtı.",
  kesinlik:"kesin",
  zincir:[],
  olay:["1740-05-30|Kapitülasyon"],
  kaynak:"TDV: fransa (Villeneuve'ün gayretiyle 1740'ta devamlılık, teyit edilen imtiyazlar, dönüm noktası, III. Napolyon'un talebi) · TDV: imtiyazat (yenileme esası, 1716-1740 uzlaşması, halefler adına onay, Levant taşımacılığı) · TDV: mahmud-i--osmanli (Villeneuve, İsveç 4 Ocak 1740, İspanya ticaret antlaşması, 1768'e kadar barış)",
  ic_not:"TDV yalnız YIL veriyor (1740); madde t:1740-05-30 gün kaynaksız. Kartın `sonuc.t` alanı bilerek '1740'. | K6 çift teyit: TDV fransa/imtiyazat (kartın kaynağı) + Kurtaran, Marquis de Villeneuve'nin İstanbul Elçiliği (1728-1741), Tarih Araştırmaları Dergisi 41/71 (2022) s.276-323, tam metin s.308-309: Villeneuve'ün 1739 Belgrad aracılığının karşılığı olarak Fransız kapitülasyonları 1740'ta genişletilerek yenilendi, süre şartı kaldırıldı, Katolik papazlar Fransa himayesinde, cizye muafiyeti; FARK: makale günü 28 Mayıs 1740 verir (BOA C.HR 146/7292 etiketi 30 Mayıs 1740); İsveç 4 Ocak 1740 okunmadı || TEK CİDDİ KAYNAK (Emre kararı 22.12.2026): TDV fransa/imtiyazat + Kurtaran, Tarih Araştırmaları Dergisi 41/71 (2022) s.276-323, tam metin s.308-309 — 23.12 HAVVA sınıflama (okunmadı sözü yan not); gün teyitsiz (düzeltme adayı).", yayin_adayi:true },

// ── 1746 KERDEN ANTLAŞMASI ─────────────────────────────────────────────────
{ id:"antlasma4-kerden-1746", tur:"sebep-sonuc",
  baslik:"Kerden Antlaşması (1746)",
  kisa:"Yüz yıldan fazla aralıklarla süren Osmanlı-İran savaşlarının sonuncusu, iki tarafa da toprak kazandırmadan 1639 sınırında bitti.",
  sebep:{ b:"Nâdir Şah'ın Kerkük'ü alıp Bağdat ve Musul'a yönelmesi (1743)", t:"1743-07" },
  sonuc:{ b:"Kerden'de Osmanlı-İran barışı", t:"1746-09-04" },
  bag:"Önemi: Kasr-ı Şirin sınırını ikinci kez teyit etti ve Osmanlı ile İran arasında uzun bir barış dönemi açtı. Nâdir Şah'ın Caferîliği beşinci mezhep kabul ettirme projesi bu antlaşmayla fiilen düştü.",
  surec:"Nâdir Şah'ın Kafkasya girişimleri tepki topladı; Bağdat Valisi Ahmed Paşa'dan Bağdat'ı istemesi, ardından Bağdat ve Kerkük'ü kuşatması ve Temmuz 1743'te Kerkük'ü alması yeni bir savaş açtı. İran orduları 1745 yazında Kars ve Musul yakınlarında Osmanlı birliklerini ağır yenilgiye uğrattı; Çekilen İran ordusunu Revan'da yakalayan Osmanlı seraskerinin çarpışmada ölmesi askerin dağılmasına ve Kars'ın düşmesine yol açtı. Ama Diyarbekir Valisi Abdullah Paşa'nın Hemedan akınları ve ülkesinin ekonomik sıkıntısı Nâdir'i barışa itti. Şah Caferîlik isteğinden vazgeçtiğini bildirdi, ama Musul ve Basra'yı istedi. İstanbul'a gelen Feth Ali Han şahın samimi olduğunu söyleyince anlaşmaya karar verildi; Nazif Mustafa Efendi Osmanlı tekliflerini Kazvin'de şaha iletti.",
  hukumler:[
    "Kasr-ı Şirin Antlaşması'nın (1639) sınırlara dair şartları iki tarafça yeniden tanındı.",
    "İranlılar sahâbeye hürmetkâr olacaktı.",
    "Hacıların ve yolcuların güvenliği sağlanacaktı.",
    "Esirler iade edilecekti."
  ],
  metin:"Antlaşma 17 Şâban 1159 / 4 Eylül 1746'da, TDV iran maddesine göre Tahran yakınlarındaki bir ordugâhta imzalandı. Nâdir Şah'ın dostluk nişanesi olarak gönderdiği Taht-ı Tâvûs ve öteki hediyeler, şahın bir suikastla öldürülmesinin ardından çıkan karışıklıklar yüzünden uzun süre Bağdat'ta kaldı ve ancak III. Mustafa döneminde İstanbul'a getirilebildi. I. Mahmud, İran'daki karışıklık sırasında da barışçı tavrını sürdürdü.",
  kesinlik:"kesin",
  zincir:[],
  olay:["1746-09-04|Kerden"],
  kaynak:"TDV: mahmud-i--osmanli (Nâdir'in 1743 saldırıları, Revan, Abdullah Paşa'nın akınları, Feth Ali Han, Nazif Mustafa Efendi, 17 Şâban 1159 / 4 Eylül 1746, hükümler, Taht-ı Tâvûs) · TDV: iran (1745 yenilgileri, Tahran yakınlarındaki ordugâh, esas madde)",
  ic_not:"TDV mahmud-i Revan'da ölen seraskerin adını bu bölümde vermiyor; kartta da ad yazılmadı. TDV iran imza yerini 'Tahran yakınları', mahmud-i 'Bağdat Valisi Ahmed Paşa nezdinde' diyor; madde 'Kerden, Kazvin yakınları'. Yer hükmü verilmedi. | K6 kısmî teyit (çift teyit DEĞİL): Soofzadeh, SUTAD 2017 (42): 437-449 ve Efe-Kızıl, Erzincan Üniv. SBE Dergisi X-I (2017) s.77-90 tam metin: Kerden, 1742-46 savaşını bitirdi ve 1639 Kasr-ı Şirin sınırını yeniden kabul etti, uzun bir barış açtı (1775'e kadar). FARK: iki makale imza gününü 14 Eylül 1746 verir, TDV 17 Şâban 1159 / 4 Eylül 1746; Caferîlik ve Kars/Ahıska hükümleri ikinci kaynakta okunmadı. | K6 çift teyit: TDV mahmud-i--osmanli (17 Şâban 1159 = 4 Eylül 1746) + FSM İlmî Araştırmalar 16 (2020) PDF s.5 (Kurtaran tezine atıfla) ve Öztürkci, Akademik Tarih ve Düşünce Dergisi 8/1 s.4: Kerden Antlaşması 4 Eylül 1746 (okundu); FARK: Soofzadeh 2017 ve Efe-Kızıl 2017 14 Eylül der; Iranica ottoman-persian-relations-ii yalnız 1746 yılı" },

// ── 1779 AYNALIKAVAK TENKİHNÂMESİ ──────────────────────────────────────────
{ id:"antlasma4-aynalikavak-1779", tur:"sebep-sonuc",
  baslik:"Aynalıkavak Tenkihnâmesi (1779)",
  kisa:"Küçük Kaynarca'nın 'bağımsız Kırım'ı bir savaşa dönüşmek üzereydi; bir açıklama metni savaşı erteledi ama Kırım'ı Rusya'ya bir adım daha yaklaştırdı.",
  sebep:{ b:"Kırım hanlığına Rusya'nın Şâhin Giray'ı, Osmanlı'nın III. Selim Giray'ı çıkarmak istemesi", t:"1778" },
  sonuc:{ b:"Aynalıkavak Kasrı'nda Tenkihnâme", t:"1779-03-21" },
  bag:"Önemi: TDV'ye göre bu antlaşmayla Ruslar yalnız Kırım'da değil, Balkanlardaki bütün Hıristiyan ve özellikle Ortodoks tebaa üzerindeki hâmi rollerini de güçlendirdiler. Osmanlı'nın Rus adayını han tanıması, dört yıl sonraki ilhakın (1783) önünü açtı.",
  surec:"1774 Küçük Kaynarca Antlaşması Kırım'ı bağımsız ilân etmişti. Ruslar Şâhin Giray'ı hanlığa getirmek istedi; I. Abdülhamid ona hanlık menşuru göndermeyip III. Selim Giray'ı han yapmak istedi. Şâhin Giray, Kefe ve öteki limanları işgal eden Rusların desteğiyle 1777 kışında duruma hâkim oldu ve 1778'de III. Selim Giray'ın teşebbüslerini boşa çıkardı; pek çok Kırımlı Osmanlı topraklarına göç etti. İki devlet savaşın eşiğine gelmişken Fransızlar araya girdi. İki devletin temsilcileri, Küçük Kaynarca'nın bazı maddelerini açıklığa kavuşturmak için İstanbul'da Haliç kıyısındaki Aynalıkavak Kasrı'nda bir araya geldi.",
  hukumler:[
    "Kırım bağımsız kalacaktı.",
    "Ruslar Kırım'dan askerlerini çekecekti.",
    "Osmanlı Devleti Şâhin Giray'ın hanlığını tasdik edecekti.",
    "Eflak ve Boğdan'da Hıristiyanlık serbestçe yaşanacak, yeni kiliseler yapılabilecekti.",
    "İbrâil, Hotin ve Bender kaleleri civarında olup 1739 Belgrad Antlaşması'yla Osmanlı'ya geçen yerler geri verilecekti.",
    "Küçük Kaynarca'dan sonra Mora'da el konulan araziler eski Hıristiyan sahiplerine iade edilecekti."
  ],
  metin:"TDV şâhin-giray maddesine göre tenkihnâme Şâhin Giray için önemli bir başarıydı, çünkü Ruslar da kuvvetlerini çekmişti; ama han halkın desteğini kazanmak yerine reformlarını hızlandırdı. Rusların asıl amacı artık Kırım'da doğrudan hâkimiyetti ve Rusya 1783'te yarımadayı ilhak etti. Osmanlı ise Rus siyasetine karşı Kafkasya'nın güneyini nüfuzu altına almayı düşünerek Doğu Karadeniz'de Soğucak ve Anapa kalelerini tamir ve tahkim etti.",
  kesinlik:"kesin",
  zincir:[],
  olay:["1779-03-21|Aynalıkavak"],
  kaynak:"TDV: abdulhamid-i (menşur meselesi, Fransız aracılığı, Aynalıkavak Kasrı, hükümler, Rus hâmiliğinin güçlenmesi, Soğucak-Anapa) · TDV: sahin-giray (1777-1778 olayları, göç, 1779'da hanlığın tanınması, Rus askerinin çekilmesi) · TDV: aynalikavak-sarayi (Küçük Kaynarca maddelerinin açıklığa kavuşturulması için görüşmeler)",
  ic_not:"TDV yalnız YIL veriyor (1779); madde t:1779-03-21 (Jülyen 10 Mart 1779 = Gregoryen 21 Mart; bkz. olaylar_ek5 ic_not_gun). Mora iadesi hükmü TDV'de 'Küçük Kaynarca Antlaşması'yla Mora'da ele geçirilen arazi' diye geçiyor; kartta anlam korunarak özetlendi. | K6 K6 MAC teyit turu 16.12 (H-40): M. E. Aktürkoğlu, «Aydınlanma Siyasetinin Son Kırım Hanı Şahin Giray'a Tesiri», Türkiye Din Eğitimi Araştırmaları Dergisi (2024), pdf s.13  ; aynı gün S. Yüksel, Asya Araştırmaları Dergisi 3/2, pdf s.6  | Sonuc: 21 Mart 1779 (NS; 10 Mart OS) teyitli (TDV yalnız yıl). | K6 kısmî teyit (çift teyit DEĞİL): M. Çelik, Journal of Islamic Law (hakemli), Kırım makalesi, tam metin — Fransız elçisi Saint-Priest’in aracılığı, Aynalıkavak Tenkihnâmesi 21 Mart 1779 (3 Rebîülevvel 1193), Şâhin Giray kayd-ı hayat şartıyla han. FARK/okunmadı: asker çekme, Eflak-Boğdan, İbrail-Hotin-Bender ve Mora hükümleri ikinci akademik kaynakta okunmadı. Rusça: Stoilova 2020 yalnız 7. maddeyi (Eflak-Boğdan) anar. || 18.12 TEYİT2-3 [kismi]: Uyuşan: antlaşma 21 Mart 1779'da imzalandı (Gregoryen); Küçük Kaynarca'nın 'açıklayıcı ve tamamlayıcı eki' (md.9); Kırım'ın iç işlerine ve bağımsızlığına karışılmayacak; Osmanlı Şahin Giray'ın ömür boyu hanlığını tanıyacak; Rusya üç ayda Kırım ve Taman'dan, üç ay yirmi günde Kuban'dan çekilecek, çekiliş Haziran başında bitti. FARK/teyitsiz: (1) kaynak Fransız aracılığını anmıyor (okunmadı, kartın bu bilgisi yalnız TDV abdulhamid-i). (2) Kaynak Bug ile Dinyester arasındaki arazinin Osmanlı'ya geri verileceğini (Özü'ye yakın yarısı kullanılabilir) yazar; kartın hükümler listesindeki 'İbrâil, Hotin, Bender çevresi 1739'dan beri Osmanlı'ya geçen yerler iade' ve 'Eflak-Boğdan'da kilise serbestliği' ve 'Mora arazisi iadesi' maddeleri bu kaynakta yok, tek kaynaklı (TDV) kaldı; Bug-Dinyester hükmü karta eklenebilir ya da kaynağıyla çelişki beyan edilmeli. Başka akademik makaleler (Asya Araştırmaları, SUTAD 2023) yalnız arama özetiyle görüldü, sayılmadı. [k2: S. Yüksel, «Rusya'nın Kırım'ı İlhakı (1783)», Asya Araştırmaları Dergisi 3/2 s.217 ve devamı (s.222-223 okundu), DergiPark article-file/896503, DOI 10.34189/asyam.3.2.003 (hükümler bölümü bu turda okundu)]" },

// ── 1790 OSMANLI-PRUSYA İTTİFAKI ───────────────────────────────────────────
{ id:"antlasma4-prusya-1790", tur:"sebep-sonuc",
  baslik:"Osmanlı-Prusya ittifakı (1790)",
  kisa:"Osmanlı diplomatları savaşın ortasında Rusya'ya karşı savaşmayı vaat eden bir müttefik buldu; Berlin ise vaadi hiç yerine getirmedi, ama Avusturya'yı barışa zorladı.",
  sebep:{ b:"1787-1790 iki cepheli savaş ve Prusya'nın Avusturya'nın Osmanlı toprağıyla büyümesinden kaygılanması", t:"1788-02-09" },
  sonuc:{ b:"İstanbul'da Osmanlı-Prusya ittifak antlaşması", t:"1790-01-31" },
  bag:"Önemi: Savaşın ortasında bir Avrupa devletiyle yapılmış saldırı-savunma ittifakı. TDV'ye göre Rusya'ya karşı savaşı öngörmesi Osmanlı devlet adamları için gerçek bir başarıydı; ama asıl sonucu Reichenbach Konvansiyonu ve Ziştovi barışıyla Avusturya cephesinin toprak kaybı olmadan kapanması oldu.",
  surec:"Prusya Başbakanı Hertzberg'in planına göre Osmanlı Kırım'dan vazgeçecek, Besarabya ile Özi'yi Rusya'ya, Eflak ve Boğdan'ı Avusturya'ya bırakacak; Avusturya Galiçya'yı Polonya'ya, Polonya da Danzig, Thorn, Posen ve Kaliç'i Prusya'ya verecekti. Planın uygulamaya konması beklenmedik bir sonuç verdi ve Prusya, savaşın ortasında Osmanlı ile her iki düşmanına karşı bir ittifaka yöneldi. Prusya'nın İstanbul'daki elçisi Friedrich von Diez'di.",
  hukumler:[
    "Saldırı ve savunma amaçlı ittifak; her iki düşmana (Rusya ve Avusturya) karşı.",
    "İlk madde gereğince Prusya Rusya'ya karşı savaşa girmeyi üstlendi."
  ],
  metin:"Antlaşma Berlin'de kabul görmedi. Kral onu tasdik etse de ittifakın öngörülenden fazla sorumluluk getirdiği açıkça söylendi, yalnız Avusturya'yı barışa zorlamak için askerî tedbir alındı ve sorumluluk elçi Diez'e yüklendi; Hertzberg de Diez de görevlerini bırakmak zorunda kaldı. Prusya kralı ordusuyla Avusturya'yı tehdit ederek 27 Temmuz 1790 Reichenbach Konvansiyonu'nu imzalattı ve Avusturya savaş öncesi duruma dönerek barışa razı oldu. Ahmed Azmî Efendi'nin 11 Kasım 1790'da Berlin'e elçi gönderilmesi de Prusya'yı Rusya'ya karşı harekete geçiremedi; Rus savaşı 10 Ocak 1792 Yaş Antlaşması'na kadar sürdü. TDV ziştovi maddesine göre Ziştovi görüşmeleri sırasında 1790 ittifakının yerine bir savunma antlaşması düşünüldü, ama Avrupa'daki hızlı değişim onu da gereksiz kıldı ve 1790 ittifakı hükümsüz kaldı.",
  kesinlik:"kesin",
  zincir:[],
  olay:["1790-01-31|Prusya"],
  kaynak:"TDV: prusya (Hertzberg planı, 31 Ocak 1790 ittifakı, Berlin'in tepkisi, Diez, Reichenbach, Ahmed Azmî Efendi, Yaş) · TDV: zistovi-antlasmasi (ilk madde, savunma antlaşması tasarısı, ittifakın hükümsüz kalması)",
  ic_not:"Hükümlerin tam madde listesi TDV'de OKUNMADI; yalnız anılan iki husus yazıldı. Hertzberg planının unsurları TDV prusya maddesinde; ziştovi maddesi planı biraz farklı özetliyor (Pasarofça esası), kart prusya'yı esas aldı. || 16.12 PAY7 ÇİFT TEYİT: k2 ile kısmî teyit + gün çelişkileri. Teyit: Prusya'nın Osmanlı ile anlaşması (1790) ve Reichenbach Konvansiyonu'nun Avusturya'yı savaştan çekmesi, Yaş'ın Kaynarca'yı doğrulaması. ÇELİŞKİ (küçük): CMH VI Prusya-Osmanlı anlaşmasını 'January 30, 1790' verir, TDV/kart 31 Ocak 1790 (1 gün); Reichenbach'ı CMH VI metinde ve kronolojide 'June 1790' verir, kart/TDV 27 Temmuz 1790; Yaş için CMH VI 'January 9, 1792' (kart 10 Ocak 1792, TDV). Üçüncü bağımsız kaynak okunmadı (Reichenbach 27 Temmuz için ikinci kaynak bu turda bulunamadı); hakem çıkmadığı için TDV günleri kalır. CMH'nin 'June' ifadesi (OCR/kronoloji sapması olası) tek kaynak. Hertzberg planı/Diez/Ahmed Azmî Efendi ayrıntıları k2'de aranmadı. ÖNERİ: gün değişikliği önerilmiyor (TDV günleri kalır); 31 Ocak 1790 ↔ CMH VI 30 Ocak hakem bekliyor [k2: The Cambridge Modern History, c. VI 'The Eighteenth Century' (Cambridge UP 1909), archive.org cambridgemodernh0006vari tam metin OCR (Prusya/Fransız Devrimi bölümleri; sayfa OCR'dan çıkarılamadı)] || TEK CİDDİ KAYNAK (Emre kararı 22.12.2026): TDV prusya + zistovi-antlasmasi; CMH VI (1909) ile kısmî teyit — 23.12 HAVVA sınıflama (okunmadı sözü yan not); gün teyitsiz (düzeltme adayı).", yayin_adayi:true },

// ── 1791 ZİŞTOVİ ANTLAŞMASI ────────────────────────────────────────────────
{ id:"antlasma4-zistovi-1791", tur:"sebep-sonuc",
  baslik:"Ziştovi Antlaşması (1791)",
  kisa:"Yedi ay, on sekiz oturum ve 'status quo' kelimesi üzerine uzun bir kavga: Osmanlı ile Avusturya arasındaki son barış, iki devleti rakiplikten yakınlaşmaya taşıdı.",
  sebep:{ b:"Avusturya'nın Rusya'nın müttefiki olarak savaşa katılması (9 Şubat 1788) ve Reichenbach Konvansiyonu", t:"1790-07-27" },
  sonuc:{ b:"Ziştovi'de Osmanlı-Avusturya barışı", t:"1791-08-04" },
  bag:"Önemi: TDV'ye göre yüzyıllarca süren Osmanlı-Habsburg mücadelesine son verdi ve Balkanlara sarkan Rusya karşısında iki devletin birbirine daha yakın durduğu yeni bir dönemin başlangıcı oldu. Avusturya, 1533-1791 arasında Osmanlı ile yaptığı yirmi birinci barışla, üç buçuk yıllık savaştan küçük kazançlarla çıktı.",
  surec:"II. Joseph, Fransız İhtilâli ve ülkesindeki ayaklanma belirtileri yüzünden savaşı bitirmek istiyordu; ardılı II. Leopold de aynı fikirdeydi. Prusya kralı ordusuyla Silezya'ya yürüdü ve 27 Temmuz 1790'da Avusturya'ya Reichenbach Konvansiyonu'nu kabul ettirdi. 18 Eylül 1790'da Yergöğü'nde dokuz aylık, altı maddelik mütareke imzalandı. Görüşme yeri uzun tartışıldı: III. Selim düşman işgalindeki bir yerde görüşmeyi yenilgi sayıyordu ve Tuna kıyısındaki Ziştovi seçildi. Aracılar İngiltere, Hollanda ve Prusya'ydı (Lucchesini); Osmanlı'yı Reîsülküttâb Abdullah Birrî Efendi temsil etti. 30 Aralık 1790'da başlayan görüşmeler 'status quo' teriminin anlamı üzerine yedi oturum tıkandı; Avusturya delegesi Herbert 10 Haziran 1791'de Bükreş'e çekildi. Prusya kralının müdahalesi ve Fransa'daki gelişmelerin Avusturya'yı endişelendirmesiyle heyet 18 Temmuz'da döndü. Osmanlı, Eski Hırsova (Orsova) ve Unna boyundaki bazı taleplere razı oldu.",
  hukumler:[
    "Esas antlaşma (14 madde): Sırbistan, Karadağ, Bosna ve Memleketeyn halkının savaştaki tutumları için genel af.",
    "İki devlet arasındaki bütün eski antlaşmalar geçerli sayıldı.",
    "Avusturya ele geçirdiği bütün yerleri geri verecek; yalnız Hotin'i Rus barışına kadar emaneten tutacaktı.",
    "Bütün savaş esirleri serbest bırakılacaktı.",
    "Sınır bölgelerinde ticaret ve seyahat sürecek; Katolik mezhebi ve hac serbestliği korunacaktı.",
    "Son maddeler elçi değişimi ve tasdik süresini düzenledi.",
    "Ayrı senet (muâhede-i mahsûsa, 7 madde): Çerna suyu yöresi ve Eski Hırsova (Orsova) tahkim edilmemek şartıyla Avusturya'ya bırakıldı; Unna boyundaki sınır Avusturya'nın isteğine uygun düzenlendi."
  ],
  metin:"Antlaşma 4 Zilhicce 1205 / 4 Ağustos 1791'de imzalandı, 12 Ağustos'ta onaylandı ve 23 Ağustos'ta Ziştovi'de törenle değiş tokuş edildi. TDV'ye göre bütün savaş esirlerinin serbest bırakılması o güne kadar pek görülmemiş bir uygulamaydı. Barışın faturası ağırdı: görüşmelerin masrafı 600.000 kuruşa ulaştı ve aracı elçilere verilecek ikramiye nakit ödenemediğinden hazine tezkiresiyle karşılandı. Osmanlı-Rus savaşı ise Yaş Antlaşması'na (10 Ocak 1792) kadar sürdü. TDV, barışın Prusya'nın askerî baskısının eseri olduğunu, ama Avusturya'yı barışa yanaştıran en önemli etkenin Fransa'daki gelişmeler olduğunu da vurgular.",
  kesinlik:"kesin",
  zincir:[],
  olay:["1791-08-04|Ziştovi","1790-12-30|Ziştovi","1791-07-18|Ziştovi","1791-08-12|Ziştovi", "1791-08-31|Ziştovi"],
  kaynak:"TDV: zistovi-antlasmasi (Kemal Beydilli — savaşın seyri, Reichenbach, Yergöğü mütarekesi, yer seçimi, heyetler, status quo tartışması, Herbert'in çekilmesi, 4 Ağustos 1791, esas metin ve ayrı senet, onay ve teati, masraf, önem) · TDV: prusya (Reichenbach, Ziştovi)",
  ic_not:"TDV 'Eski Hırsova' yazıyor; bu Tuna'daki Orsova'dır (Hırsova Dobruca'daki ayrı yer). Kartta kaynak ifadesi korunup parantez içinde 'Orsova' eklendi — bu parantez bir yorumdur. | K6 çift teyit: TDV zistovi-antlasmasi (Beydilli) + Koçak, Ziştovi Antlaşması, Gazi Akademik Bakış 11/22 (2018) s. 261-275 (BOA ve Londra arşivi) — Reichenbach 27 Temmuz 1790, görüşmelerin 30 Aralık 1790 açılışı, status quo tıkanıklığı, heyetin 18 Temmuz 1791 dönüşü, 4 Ağustos 1791 imza (14 maddelik antlaşma + 7 maddelik Muahede-i Mahsusa: Eski Orsova/Çerna, tahkimsiz), Hotin emanet. FARK: Yergöğü mütarekesi Koçak 8 Eylül 1790 (kart 18 Eylül); teati Koçak 22 Ağustos 1791 (kart 23 Ağustos)." },

// ── 1802 PARİS ANTLAŞMASI (FRANSA) ─────────────────────────────────────────
{ id:"antlasma4-paris-1802", tur:"sebep-sonuc",
  baslik:"Paris Antlaşması (1802): Fransa ile barış",
  kisa:"Napolyon'un Mısır seferi, üç yüz yıllık 'kadim dost'u düşmana çevirmişti; Mısır boşaltılınca Paris'te dostluk yeniden kuruldu.",
  sebep:{ b:"Napolyon'un Mısır'ı işgali ve Osmanlı'nın İngiltere ve Rusya ile ittifakı", t:"1798-07-01" },
  sonuc:{ b:"Paris'te Osmanlı-Fransız barışı", t:"1802" },
  bag:"Önemi: Osmanlı'nın İngiltere ve Rusya ile birlikte Fransa'ya karşı savaştığı dönemi kapattı ve Fransa ile ilişkileri yeniden kurdu. Fransa'ya yakınlaşma, ileride İngiltere ve Rusya ile ittifaktan çıkış ve 1806-1807 savaşları anlamına gelecekti.",
  surec:"Napolyon Bonapart İtalya'yı aldı, Venedik Cumhuriyeti'nin yıkılıp paylaşılmasıyla (Ekim 1797) Fransa Adriyatik'te Osmanlı'ya komşu oldu ve 1 Temmuz 1798'de Mısır'ı işgal etti. Osmanlı Devleti Rusya'nın da içinde olduğu bir ittifaka katılarak Fransa ile savaştı (TDV selim-iii: Ocak 1799; TDV fransa: işgalden iki ay sonra). İngiliz ve Rus müttefiklerin yardımıyla Fransa Mısır'ı terk etmek zorunda kaldı. Barış, Paris büyükelçisi (Seyyid) Ali Efendi'nin gayretleriyle yapıldı.",
  hukumler:[
    "Osmanlı ile Fransa arasındaki savaş hali sona erdi ve ilişkiler yeniden kuruldu."
  ],
  metin:"III. Selim için barış bir iç kazanım da getirdi: Mısır'a sevk edilen az sayıdaki nizamlı askerin başarıları Nizâm-ı Cedîd'i haklı çıkarıyor görünüyordu. Aynı yıl Napolyon Avusturya'yı yendi ve İngiltere'yi de anlaşmaya zorladı. Fransa'nın güçlenmesi ve Napolyon'un imparatorluğunun Avrupa'da tanınması Osmanlı'yı da Fransa yanlısı bir siyasete itti; bu, 1806'da İngiltere ve Rusya ile savaş durumu doğurdu ve İngiliz filosu Şubat 1807'de İstanbul önlerine geldi.",
  kesinlik:"kesin",
  zincir:[],
  olay:["1802-06-25|Paris"],
  kaynak:"TDV: fransa (Mısır işgali, İngiltere-Rusya ittifakı, 1802'de Ali Efendi'nin gayretiyle barış) · TDV: selim-iii (Venedik'in yıkılışı, Ocak 1799 ittifakı, 1802 barışı ve nizamlı askerin başarısı, 1806 savaşı, Şubat 1807)",
  ic_not:"OKUR METNİNDEN TAŞINDI: Kapitülasyonların yenilenmesi ve öteki maddeler TDV'de okunmadı.. TDV yalnız YIL veriyor (1802); madde t:1802-06-25 gün kaynaksız. Kart `sonuc.t` '1802'. İttifakın tarihi TDV içinde iki biçimde (Eylül 1798 civarı / Ocak 1799); ikisi de yazıldı. || 16.12 PAY6 ÇİFT TEYİT: Kısmî çift teyit: Türk-Fransız Barış Antlaşması 25 Haziran 1802'de Galib Efendi ile Talleyrand arasında imzalandı, Mısır Seferi'nden beri süren savaş hâlini bitirdi, Fransız kapitülasyon hakları yeniden tanındı; 12 Haziran 1802 tarihli sekiz maddelik taslak (BOA HAT 11/354) ve gizli madde (arşivde görülemedi) dipnotlarda (DergiPark makale; İ. H. Danişmend kronolojisi atıflı) = atlas olayı 1802-06-25. DİKKAT: imzacı Ali Efendi değil Galib Efendi'dir (TDV 'Ali Efendi'nin gayretiyle barış' derken ön barış 9 Ekim 1801 Ali Efendi dönemine ait); kart metninin 1806 Rus-İngiliz savaşı ve Şubat 1807 filo cümlesi bağımsız okunmadı. ÖNERİ: Kart/atlas notu: 'barışı Ali Efendi imzaladı' ifadesi varsa -> 25 Haziran 1802 nihaî antlaşmayı Mehmed Said Galib Efendi imzaladı (ön barış 9 Ekim 1801, Seyyid Ali Efendi). [k2: H. Karagöz ve Ç. Bademci Öz (PDF künyesine göre), 'Osmanlı Devleti'nin Daimî Elçilik Sistemine Uyum Sürecinde Mehmed Said Galib Efendi'nin Fransa Elçiliği (1802-1803)' (başlık PDF'te kısmen okunaklı), GTTAD 6/11 (Ocak 2024) s.141-160, DOI 10.53718/gttad.1313678 (DergiPark article-file/3205939); N. Saeedi, 'Napoléon's Oath: A Declaration of Amity with Selim III', Keshif (Univ. Wien)] || TEK CİDDİ KAYNAK (Emre kararı 22.12.2026): TDV fransa/selim-iii + Karagöz-Bademci Öz, GTTAD 6/11 (2024) s.141-160 (DergiPark) — 23.12 HAVVA sınıflama (okunmadı sözü yan not)", yayin_adayi:true },

// ── 1808 SENED-İ İTTİFAK ───────────────────────────────────────────────────
{ id:"antlasma4-sened-i-ittifak-1808", tur:"sebep-sonuc",
  baslik:"Sened-i İttifak (1808)",
  kisa:"Bir sadrazam, taşranın güçlü âyanlarını İstanbul'a çağırıp padişahla bir sadakat sözleşmesi imzalattı; sözleşmeyi yapan sadrazam altı hafta sonra öldü, sözleşme de onunla gömüldü.",
  sebep:{ b:"Âyanın merkezî otorite aleyhine güçlenmesi ve Alemdar Mustafa Paşa'nın II. Mahmud'u tahta çıkarması", t:"1808-07-28" },
  sonuc:{ b:"Merkez bürokrasisi ile âyan arasında Sened-i İttifak", t:"1808-10-07" },
  bag:"Önemi: TDV'ye göre Osmanlı tarihinde benzeri görülmeyen bir metin. Bazı araştırmacılar onu Magna Carta'ya benzetir; TDV ise ortaya çıkış ve içerik bakımından bazı benzerlikler bulunsa da sonuçları bakımından iki belgenin benzediğini söylemenin güç olduğunu, Sened-i İttifak'ın ileri bir devlet düzeni öngören bir belge olmadığını vurgular.",
  surec:"Kabakçı Mustafa isyanıyla tahttan indirilen III. Selim'i geri getirmek için askerleriyle İstanbul'a gelen Rusçuk âyanı Alemdar Mustafa Paşa, III. Selim öldürülünce 28 Temmuz 1808'de II. Mahmud'u tahta çıkardı ve sadrazam oldu. Düzen için âyanla görüşmek gerektiğini düşünerek onları İstanbul'a davet etti; Tepedelenli Ali Paşa ve uzak yerlerdeki bazı âyan gelmedi. II. Mahmud 29 Eylül 1808'de Kâğıthane'deki Çağlayan Kasrı'nda âyanı kabul etti. Alemdar'ın başkanlığındaki toplantıda şeyhülislâm, devlet ricâli, yeniçeri ağası ve âyan bir araya geldi. Senedi bürokrasinin ileri gelenleriyle Çapanoğlu Süleyman Bey, Sirozlu İsmâil Bey, Karaosmanoğlu Ömer Ağa ve Çirmen mutasarrıfı Mustafa Bey imzaladı. II. Mahmud maddeleri ağır buldu; başçuhadarının 'onayla, sonra kaldır' tavsiyesine uyarak bir hatt-ı hümâyunla tasdik etti.",
  hukumler:[
    "1. Padişahın zatı ve saltanatı devletin esasıdır; imzacılar ve onların hânedanları buna kefildir, her türlü ihanet el birliğiyle önlenecektir.",
    "2. Toplanacak asker devlet askeri olarak yazılacak; Kapıkulu ocakları karşı gelirse el birliğiyle cezalandırılacaktır.",
    "3. Hazine gelirleri tahsil edilecek, hazinenin zararı önlenecek, padişahın emrine karşı gelenler cezalandırılacaktır.",
    "4. Sadrazamın emri padişahın emri sayılacak; herkes kendi yetkisi içinde kalacak; sadrazamın yolsuzluğu da önlenecektir.",
    "5. Âyan ve devlet ricâli birbirine kefil olacak; kurala uyan âyana saldırana el birliğiyle karşı konacak, halka eziyet eden âyanı sadrazam cezalandıracaktır.",
    "6. İstanbul'da isyan çıkarsa âyan izin almadan gelip onu bastırabilecektir.",
    "7. Vergiler halkın ödeyebileceği ölçüde olacak, ağır vergiler vükelâ ile âyanın görüşmesiyle hafifletilecektir.",
    "Sonuç: yeni atanan sadrazam ve şeyhülislâm senedi onaylayarak göreve başlayacaktır."
  ],
  metin:"Onaydan birkaç hafta sonra çıkan bir yeniçeri ayaklanmasında senedin mimarı Alemdar Mustafa Paşa öldü (16 Kasım 1808) ve senet sahipsiz kaldı; hiç uygulanmadı ve sonra kimse onu gündeme getirmedi. TDV'ye göre imzacılar metne sonradan sahip çıkmadı. Senet, padişah değişikliklerinde ne yapılacağını söylemiyordu; padişahın senetle bağlı olup olmadığı tartışılmıştır, ama TDV hatt-ı hümâyundaki ifadenin II. Mahmud'un uygulamayı bizzat üstlendiğini gösterdiğini belirtir.",
  kesinlik:"kesin",
  zincir:[],
  olay:["1808-10-07|Sened-i İttifak"],
  kaynak:"TDV: sened-i-ittifak (arka plan, davet, 29 Eylül 1808 kabul, 7 Ekim 1808 metni, imzacılar, tasdik, yedi madde ve sonuç, 16 Kasım 1808, değerlendirme) · Halil İnalcık, \"Sened-i İttifak ve Gülhane Hatt-ı Hümâyunu\", Belleten 28/112 (Ekim 1964), s. 603-622, özellikle s. 603-606 (tam metin okundu: https://dergipark.org.tr/tr/pub/ttkbelleten/article/1204674)",
  ic_not:"Bir devletlerarası antlaşma değil, iç sözleşme; envanterde 'antlaşma' etiketiyle geldiği için dahil edildi. Maddeler TDV'deki uzun anlatımın özetidir, metin kopyalanmadı. | K6 kısmî teyit (çift teyit DEĞİL): TDV sened-i-ittifak (Akyıldız) + Özkul, Yunus Emre, «Osmanlı Devleti'ndeki Güç İlişkileri Üzerinden Sened-i İttifak'a Dair Bir Değerlendirme», İzmir Sosyal Bilimler Dergisi (2021) (tam metin): yalnız dört âyanın imzası (Cebbarzade Süleyman, Karaosmanoğlu Hacı Ömer, Sirozlu İsmail, Çirmen mutasarrıfı Mustafa), Tepedelenli ve Kavalalı'nın gelmemesi, padişahın soğuk tavrı, Alemdar'ın birkaç hafta sonra ölümü uyuşur. Makale imzacıları Akyıldız'ın metin neşrine (1998) dayandırır, tam bağımsız değil; 28 Temmuz, 29 Eylül, 7 Ekim, 16 Kasım günleri makalede yok. | K6 kısmî teyit (çift teyit DEĞİL): TDV sened-i-ittifak 28 Temmuz, 29 Eylül, 7 Ekim, 16 Kasım 1808; FARK/teyitsiz: kartın kendi kaynağı olduğundan bağımsız ikinci tanık sayılmadı, bağımsız akademik tam metin okunmadı | K6 kısmî teyit (çift teyit DEĞİL): Rifat Ünsoy, Sened-i İttifak ve Türk demokrasi tarihindeki yeri, Hacettepe Üniv. Edebiyat Fak. Dergisi (tam metin; İnalcık Belleten 1964 s.606’ya dayanır) — senet 7 Ekim 1808’de imzalandı; kartla uyuşur. 28 Temmuz, 29 Eylül, 16 Kasım günleri bu metinde okunmadı. || 18.12 TEYİT2-3 [okunmadi]: Özkul 2021 Sened-i İttifak'ın imza GÜNÜNÜ (29 Eylül ya da 7 Ekim 1808) ve Alemdar'ın ölüm gününü (16 Kasım 1808) VERMİYOR; yalnızca Alemdar'ın senedi imzalattığı, padişahın imza sürecinde yeniçerileri memnun etmediği, Ekim ortalarında Bulgar âyanının kışkırtıldığı gibi genel anlatı var. Dolayısıyla günler için ikinci bağımsız kaynak bulunamadı (arama özetinde TDV Akyıldız 7 Ekim kaleme alınma, Vikipedi 29 Eylül imza diyor; Vikipedi sayılmaz, TDV açılmadı). Akyıldız 1998 'Sened-i İttifak'ın İlk Tam Metni' ve İnalcık Belleten 1964 metni bulunamadı/okunmadı. Kartın sebep.t 1808-07-28 ve sonuc.t 1808-10-07 günleri teyitsiz kalır; 29 Eylül (ilk imza?) ile 7 Ekim (kaleme alınma) ayrımı için hakem kaynak şart. [k2: Yunus Emre Özkul, 'Osmanlı Devleti'ndeki Güç İlişkileri Üzerinden Sened-i İttifak'a Dair Bir Değerlendirme', İzmir Sosyal Bilimler Dergisi 3/1 (Haziran 2021) s. 1-15 (DergiPark article-file/1154313 civarı; metin indirilip yalnız anahtar sözcüklerle taranabildi)] || TEK CİDDİ KAYNAK (Emre kararı 22.12.2026): İnalcık, Belleten 28/112 (1964), s. 603-606 — 23.12 HAVVA teyit (tam metin açıldı: Alemdar'ın âyanı İstanbul'a daveti, Tepedelenli Ali Paşa ve Bulgaristan âyanının gelmemesi, Cebbarzâde ve Karaosmanoğlu gibi hanedanların gelişi, Sened-i İttifak'ın Evâsıt-ı Şaban 1223 / 1808 Ekim başlarında doğuşu, Alemdar'ın ve merkezde âyan hâkimiyetinin ortadan kalkmasıyla (1808) hükümsüz kalıp unutulması). Gün ayrımı: 7 Ekim ile Evâsıt-ı Şaban/Ekim başı uyuşur; 29 Eylül ve 16 Kasım günleri İnalcık'ta yoktur (kartın TDV günleri korunur).", yayin_adayi:true },

// ── 1809 KAL'A-İ SULTÂNİYYE ANTLAŞMASI ──────────────────────────────────────
{ id:"antlasma4-kalai-sultaniyye-1809", tur:"sebep-sonuc",
  baslik:"Kal'a-i Sultâniyye (Çanakkale) Antlaşması (1809)",
  kisa:"İki yıl önce İstanbul önlerine kadar gelen İngiliz filosunun devleti, Çanakkale'de barış imzaladı ve savaş gemilerinin Boğazlardan geçişini yeniden düzenledi.",
  sebep:{ b:"1806'da İngiltere ve Rusya ile savaş hali ve İngiliz filosunun İstanbul önlerine gelmesi", t:"1807-02" },
  sonuc:{ b:"Çanakkale'de İngiltere ile barış antlaşması", t:"1809-01" },
  bag:"Önemi: İngiltere ile savaşı bitirdi ve Boğazlardan savaş gemisi geçişini düzenleyen bir antlaşma olarak sonraki Boğazlar düzenlemelerinden (1833 Hünkâr İskelesi, 1841 Londra) önce gelen bir halkadır.",
  surec:"Fransa'ya yakınlaşan Osmanlı, İngiltere ve Rusya ile ittifaktan çıktı ve 1806'da savaş durumu doğdu. Rusya Eflak ve Boğdan'ı işgal etti; İngiltere bu işgali destekleyip donanmanın ve Çanakkale istihkâmlarının teslimini istedi. Bâbıâli reddedince İngiliz filosu Şubat 1807'de İstanbul önlerine geldi, ama direniş kararı karşısında bir şey yapamadan çekildi. Mart 1807'de İskenderiye ve Ebûkīr'e yapılan İngiliz çıkarması da Mehmed Ali Paşa'nın kuşatmasıyla sonuçsuz kaldı. II. Mahmud döneminde İngiliz elçisi Robert Adair ile Osmanlı temsilcisi Vâhid Efendi Çanakkale'de antlaşmayı imzaladı.",
  hukumler:[
    "İngiltere ile savaş hali sona erdi.",
    "İstanbul ve Çanakkale boğazlarından savaş gemilerinin geçişi yeniden düzenlendi."
  ],
  metin:"Antlaşmaya imzalandığı şehrin eski adıyla Kal'a-i Sultâniyye ya da Çanakkale Antlaşması denir. İngiltere ile savaş bitmiş olsa da Rus savaşı 28 Mayıs 1812 Bükreş Antlaşması'na kadar sürdü; Bükreş'le Besarabya kaybedildi ve Sırplara özerklik yolu açıldı.",
  kesinlik:"kesin",
  zincir:[],
  olay:["1809-01-05|Sultâniyye"],
  kaynak:"TDV: canakkale (5 Ocak 1809, Adair ve Vâhid Efendi, savaş gemilerinin geçişi, antlaşmanın adı) · TDV: mahmud-ii--osmanli (9 Ocak 1809 Kal'a-i Sultâniyye Antlaşması'yla İngiltere savaşının sonu, Bükreş 1812) · TDV: ingiltere (1806-1807 olayları, Şubat 1807, İskenderiye çıkarması) · TDV: selim-iii (1806 savaş durumu)",
  ic_not:"OKUR METNİNDEN TAŞINDI: Ticarî imtiyazlara dair maddeler ve hükümlerin metni TDV'de okunmadı.. 🔴 GÜN FARKI, TDV içinde: canakkale '5 Ocak 1809', mahmud-ii--osmanli '9 Ocak 1809'. Madde t:1809-01-05; kartın `sonuc.t` bilerek ay hassasiyetinde. Maddenin kisiler alanı Osmanlı imzacısını 'Mustafa Reşid' diye veriyor; TDV canakkale 'Vâhid Efendi' diyor — madde dosyası bende değil, bildirildi. ÇİFT TEYİT (UMIT 16.12.2026, antlaşmanın 5 Ocak 1809'da İngiltere ile Kal'a-i Sultâniyye (Çanakkale) adıyla imzalanması ve boğazların barışta yabancı savaş gemilerine kapalılık maddesi): TDV canakkale + Şener 2014 (Tarih Okulu Dergisi 7/XVII, s.474). İmzacı adları (Adair, Vâhid Efendi) bu kaynakta okunmadı. || TEK CİDDİ KAYNAK (Emre kararı 22.12.2026): TDV canakkale + Şener, Tarih Okulu Dergisi 7/XVII (2014) s.474 — 23.12 HAVVA sınıflama (okunmadı sözü yan not)", yayin_adayi:true },

// ── 1826 AKKİRMAN ANTLAŞMASI ───────────────────────────────────────────────
{ id:"antlasma4-akkirman-1826", tur:"sebep-sonuc",
  baslik:"Akkirman Antlaşması (1826)",
  kisa:"Yeniçeri Ocağı'nı kaldırdıktan dört ay sonra ordusuz kalan devlet, Rus isteklerini kabul etti; ama Rusya bu kazançlara rağmen bir yıl sonra savaş açtı.",
  sebep:{ b:"1820'lerde şiddetlenen Osmanlı-Rus sürtüşmeleri ve Yeniçeri Ocağı'nın kaldırılması", t:"1826-06-15" },
  sonuc:{ b:"Akkirman'da Osmanlı-Rus antlaşması", t:"1826-10-07" },
  bag:"Önemi: Sırbistan'ın özerkliğine giden yolda bir basamak ve Balkanlarda Rus nüfuzunun Osmanlı tarafından kabulü. TDV'ye göre Rusya bu antlaşmayla iki devlet arasında sürüncemede kalan meseleleri kendi isteği doğrultusunda çözmüş ve önemli haklar elde etmişti.",
  surec:"1812 Bükreş Antlaşması'yla Akkirman Rusya'ya geçmişti. 1820'lerde Yunan isyanı ve Memleketeyn meseleleriyle Osmanlı-Rus sürtüşmeleri yeniden şiddetlendi. Bu sırada II. Mahmud, 15 Haziran 1826'da son yeniçeri isyanını bahane ederek Yeniçeri Ocağı'nı kaldırdı. Antlaşma Rus tarafında M. S. Vorontsov ve Ribeaupierre (TDV'de 'A. I. Ripob'), Osmanlı tarafında Hâdi Paşa ve Köse İbrâhim Paşa tarafından Akkirman'da imzalandı.",
  hukumler:[
    "Sırbistan'ın muhtariyeti kabul edildi; Osmanlı Devleti Sırplara tanınacak hakların genişletileceğini garanti etti.",
    "Balkanlardaki Rus nüfuzu kabul edildi."
  ],
  metin:"TDV'ye göre Rusya, Akkirman'da önemli haklar elde etmesine rağmen Rum meselesini bahane ederek savaş açtı; bu arada Navarin'de Osmanlı-Mısır donanması yakıldı (20 Ekim 1827). Rus orduları Edirne'ye kadar geldi ve 1829 Edirne Antlaşması'yla Sırplara bir fermanla yeni haklar tanındı; 17 Ekim 1830 imtiyaz fermanıyla Sırbistan muhtar bir prenslik oldu.",
  kesinlik:"kesin",
  zincir:[],
  olay:["1826-10-07|Akkirman"],
  kaynak:"TDV: akkirman (1812, 1820'ler sürtüşmesi, imzacılar, Sırp muhtariyeti ve Rus nüfuzu, 7 Ekim 1826) · TDV: mahmud-ii--osmanli (15 Haziran 1826, Akkirman'ın Rusya'ya kazandırdıkları, sonraki savaş) · TDV: sirbistan (hakların genişletilmesi garantisi, 1829, 17 Ekim 1830)",
  ic_not:"OKUR METNİNDEN TAŞINDI: Eflak-Boğdan ve öteki maddeler TDV'de okunmadı.. TDV akkirman Rus imzacıyı 'A. I. Ripob' diye yazıyor; madde 'Ribeaupierre'. Aynı kişi olduğu kabul edildi (yazım farkı), ayrıca doğrulanmadı. ÇİFT TEYİT (UMIT 16.12.2026, Akkerman Antlaşması'nın 7 Ekim 1826'da yapılması ve Eflak-Boğdan ile Sırbistan imtiyazlarının genişletilmesi): TDV akkirman + Turan (1829 Edirne Andlaşması, DergiPark 2152649, s.112). İmzacı adları ve 15 Haziran 1826 yeniçeri olayı bu kaynakta okunmadı. || TEK CİDDİ KAYNAK (Emre kararı 22.12.2026): TDV akkirman + Turan, DergiPark 2152649 s.112 — 23.12 HAVVA sınıflama (okunmadı sözü yan not)", yayin_adayi:true },

// ── 1827 LONDRA ANTLAŞMASI → 1830 LONDRA PROTOKOLÜ ─────────────────────────
{ id:"antlasma4-londra-yunan-1827-1830", tur:"sebep-sonuc",
  baslik:"Londra Antlaşması (1827) ve Londra Protokolü (1830): Yunan meselesi",
  kisa:"Osmanlı'nın imzalamadığı ama sonuçlarına katlandığı iki metin: üç büyük devlet önce Osmanlı'ya bağlı bir Yunan beyliği, sonra bağımsız bir Yunan devleti kararlaştırdı.",
  sebep:{ b:"1821 Yunan isyanı, Sakız olaylarının Avrupa'daki yankısı ve Filhelenizm", t:"1826-04-04" },
  sonuc:{ b:"Londra Protokolü — Yunanistan'ın bağımsızlığı", t:"1830-02-03" },
  bag:"Önemi: TDV mahmud-ii'ye göre Yunan örneği, isyanla başlayıp büyük devletlerin müdahalesiyle bağımsızlığa varan ve ileride izlenecek bir yol olarak ortaya çıktı. TDV'ye göre bu protokollerin Müslümanların Yunan beyliğinden çıkarılmasını öngören maddesi, Balkanlardaki ilk etnik temizlik kararının Batılı büyük güçler tarafından Müslümanlara karşı alındığını gösterir.",
  surec:"Yunan isyancıların Müslümanları katletmesine misilleme olarak Sakız'da Rumlara karşı yapılan katliam Avrupa'da büyük yankı uyandırdı. İngiltere ve Rusya önce Saint Petersburg Protokolü'nü (4 Nisan 1826) imzaladı; ardından İngiltere, Fransa ve Rusya 6 Temmuz 1827'de Londra'da Osmanlı'ya yıllık vergi veren bir Yunan beyliği kurulmasını kararlaştırdı. Osmanlı hükümeti bu kararı reddetti. Müttefik donanma 20 Ekim 1827'de Navarin'de Osmanlı-Mısır donanmasını yaktı (52 gemi, 6000 denizci). 1828'de İbrâhim Paşa Mora'dan çekildi; Rusya savaş açıp Edirne'ye kadar geldi. 1829'da Mora'yı ve Atina'yı içine alan, Attika'dan Tesalya'ya uzanan bir Yunan devleti kuruldu ve Osmanlı Devleti 1830'da onu tanımak zorunda kaldı.",
  hukumler:[
    "1827 Londra: Osmanlı Devleti'ne yıllık vergi veren bir Yunan beyliği kurulacaktı.",
    "1827 Londra (ve 1826 Petersburg): Müslümanlar bu beylikten ve adalardan çıkarılacak, mülklerini Rumlara satacaklardı.",
    "1830 Londra Protokolü: Yunanistan bağımsız bir devlet olarak tanındı."
  ],
  metin:"Karar 1829-1832 arasındaki görüşme ve protokollerle uygulamaya kondu. Yeni devletin merkezi 1833'e kadar Anabolu'ydu, sonra Atina'ya taşındı ve eski Yunanistan'a atıfla Hellas adını aldı. TDV'ye göre bağımsız Yunan devleti, Osmanlı idaresindeki yaklaşık 2 milyonluk Rum nüfusun yarısından azını içeriyordu. Mora'daki Müslümanlar isyanın başında büyük kayıplar vermiş (Tripoliçe), İbrâhim Paşa'nın çekilmesinden sonra geride kalanlar da yok edilmişti.",
  kesinlik:"kesin",
  zincir:[],
  olay:["1827-07-06|Londra Antlaşması","1830-02-03|Londra Protokolü", "1829-04-01|İnebahtı", "1833-04-12|Atina"],
  kaynak:"TDV: yunanistan (Sakız yankısı, 4 Nisan 1826 Petersburg, 6 Temmuz 1827 Londra, Müslümanların çıkarılması maddesi ve değerlendirmesi, Navarin, 1828-1830, Anabolu-Atina, nüfus, Tripoliçe) · TDV: navarin (20 Ekim 1827 baskını, kayıplar) · TDV: mahmud-ii--osmanli (Navarin, Rus savaşı)",
  ic_not:"OKUR METNİNDEN TAŞINDI: protokolün öteki maddeleri TDV'de okunmadı. Osmanlı iki metnin de TARAFI DEĞİL (D111 yazılı madde için geçerli; burada var olan iki çekirdek maddeye kart bağlandı, yeni madde yazılmadı). TDV yunanistan 1827 metnine de 'Londra Protokolü' diyor; çekirdek 1827 maddesi 'Londra Antlaşması', 1830 maddesi 'Londra Protokolü'. 1830 protokolünün gününü (3 Şubat) TDV vermiyor; yalnız 'Osmanlı 1830'da tanımak zorunda kaldı'. Kartın `sonuc.t`i maddenin gününü taşıyor — kaynağı madde dosyası. || TEK CİDDİ KAYNAK (Emre kararı 22.12.2026): TDV yunanistan/navarin/mahmud-ii--osmanli (içerik özeti kaynak alanında) — 23.12 HAVVA sınıflama (okunmadı sözü yan not); gün teyitsiz (düzeltme adayı).", yayin_adayi:true },

// ── 1828 İSKENDERİYE SÖZLEŞMESİ ────────────────────────────────────────────
{ id:"antlasma4-iskenderiye-1828", tur:"sebep-sonuc",
  baslik:"İskenderiye Sözleşmesi (1828): Mısır kuvvetlerinin Mora'dan çekilmesi",
  kisa:"Donanması Navarin'de yakılan Mısır valisi, İstanbul'a sormadan bir İngiliz amiraliyle anlaştı ve oğlunun ordusunu Mora'dan çekti.",
  sebep:{ b:"Navarin baskını ve Avrupa devletlerinin Mehmed Ali Paşa'ya Mora'dan asker çekme ihtarı", t:"1827-10-20" },
  sonuc:{ b:"Mehmed Ali Paşa ile Amiral Codrington arasında İskenderiye anlaşması", t:"1828-08-06" },
  bag:"Önemi: Bir Osmanlı valisinin Bâbıâli'nin izni olmadan bir Avrupa devletiyle askerî bir anlaşma yapması, TDV'nin Mısır'da müstakil bir devlet kurmayı düşlediğini yazdığı Mehmed Ali Paşa'nın merkezden bağımsız hareketinin erken bir örneğidir; birkaç yıl sonra 1832 isyanına ve Kütahya'ya giden yolun habercisi oldu. Mora'nın boşaltılması Yunan devletinin kurulmasını fiilen mümkün kıldı.",
  surec:"İbrâhim Paşa'nın donanması 1825'ten beri Mora'daydı. Bir Yunan devleti kurulmasına karar veren Avrupa devletleri Mehmed Ali Paşa'dan askerini çekmesini istedi; o da ancak Osmanlı donanması imha edilip çekilme yolları kesilirse çekileceğini söyledi. TDV bu cevabı, İbrâhim Paşa'nın donanmayı limandan çıkarması yönündeki uyarılara uymayıp Mora içlerine çekilmesiyle birlikte düşündürücü bulur. Navarin'den (20 Ekim 1827) sonra İbrâhim Paşa kuvvetlerini babasından gelecek emirleri beklemek üzere Modon ve Koron'da topladı. Yunan meselesinin başka bir yolla çözüleceğini gören Mehmed Ali Paşa, İskenderiye'ye gelen İngiliz Amirali Codrington ile görüştü.",
  hukumler:[
    "Mısır kuvvetleri Mora'dan geri çekilecekti.",
    "Çekilme Bâbıâli'nin izni aranmadan kararlaştırıldı."
  ],
  metin:"Mehmed Ali Paşa İbrâhim Paşa'ya Mora'nın boşaltılması emrini gönderdi ve Mısır kuvvetleri 1828'de Mora'dan çekildi (TDV yunanistan). İbrâhim Paşa bundan sonra babasının yardımcısı olarak Mısır'da idarî ve askerî düzenlemelerle uğraştı; 1832'de Suriye'yi işgal edip Kütahya'ya kadar ilerleyecekti.",
  kesinlik:"kesin",
  zincir:[],
  olay:["1828-08-06|İskenderiye","1828-10-05|Mora"],
  kaynak:"TDV: ibrahim-pasa-kavalali (Avrupa devletlerinin ihtarı, Mehmed Ali'nin cevabı, Modon-Koron, 6 Ağustos 1828 Codrington anlaşması, Bâbıâli'nin izni olmadan çekilme) · TDV: yunanistan (1828'de İbrâhim Paşa'nın Mora'dan çekilişi) · TDV: navarin", teyit: "TDV ibrahim-pasa-kavalali tam metin okundu (Chrome, 16.12): UYUSUR - Codrington ile 6 Agustos 1828 anlasma, Babiali'nin izni olmaksizin geri cekilme, Mora tahliye emri, 1832 Konya sonrasi Kutahya. Okunmadi: TDV yunanistan ve navarin maddeleri; 1828-10-05 tahliye gunu (ic_not'ta zaten belirtiliyor).",
  ic_not:"Osmanlı merkezi taraf değil; taraf bir Osmanlı valisi. Tahliyenin tamamlanma günü (madde 1828-10-05) TDV'de OKUNMADI; madde dosyasına dayanıyor. || 16.12 PAY6 ÇİFT TEYİT: HAKEMLİ KARAR: kart/TDV/atlas 6 Ağustos 1828'i, CMH X ve Phillips (1897) 9 Ağustos 1828'i verir. Birincil belge neşri (Codrington'un kendi mektupları ve 'Text of Treaty of Alexandria, August 6, 1828'; aynı 6 Ağustos akşamı De Rigny, Heiden ve Adam'a 'iş bitti' mektupları) 6 Ağustos'u açıkça gösterir; 9 Ağustos'ta (Consul Barker'a mektup) 'additional article / müzakere yenilendi' vardır. Seçilen gün: 6 Ağustos 1828 (TDV ile aynı), 9 Ağustos ek madde tarihidir. Mora'dan çekilişin 1828'de başlaması (CMH X: 'Ibrahim agrees to evacuate the Morea' Ağustos 1828) ve İbrâhim'in Bâbıâli'ye sormadan çekildiği kartın 'İstanbul'a sormadan' iddiasıyla uyumlu (Phillips: 'without authority from above' Codrington için). Tahliyenin 5 Ekim 1828'deki tam bitişi (atlas olayı 1828-10-05) bağımsız okunmadı. [k2: E. Codrington (Lady Bourchier ed.), Memoir of the Life of Admiral Sir Edward Codrington, c.2, Longmans 1873, Ek: 'Text of Treaty of Alexandria, August 6, 1828' ve Codrington'un 6 Ağustos 1828 'Minute of the Conference between Mehemet Ali Pacha and Vice-Admiral Sir E. Codrington' (archive.org memoiroflifeofad02codruoft, s.~400-411, 557); The Cambridge Modern History, vol. X (The Restoration), Cambridge UP 1907 (archive.org cambridgemodernh10actouoft) s.~512 ve W. A. Phillips, The War of Greek Independence 1821-1833, 1897, s.300 (9 Ağustos)] || TEK CİDDİ KAYNAK (Emre kararı 22.12.2026): TDV ibrahim-pasa-kavalali + Codrington, Memoir c.2 (1873) ek: Treaty of Alexandria 6 Ağustos 1828; CMH X; Phillips (1897) — 23.12 HAVVA sınıflama (okunmadı sözü yan not); gün teyitsiz (düzeltme adayı).", yayin_adayi:true },

// ═══ PARTİ 3 · 1840 – 1921 ═══════════════════════════════════════════════
// Atlananlar: Kütahya 1833 (içeriği ekokuma_antlasma2 hunkar sebep-sonuç
// kartında) · Hünkâr İskelesi 1833 · Paris 1856 · Ayastefanos/Berlin 1878 ·
// Mondros 1918 · Sevr · Mudanya · Lozan (kendi kartları var) · Balta Limanı 1838
// (ekokuma_ekonomi kartı hükümleri taşıyor) · Uşi 1912 (ekokuma_antlasma3) ·
// ilk dış borç 1854 (antlaşma değil, borç sözleşmesi) · Mersâ 1883 ve Kondominyum
// 1899 (Osmanlı taraf değil, D111).

// ── 1840 LONDRA ANTLAŞMASI → 1841 İRSÎ VALİLİK FERMANI ─────────────────────
{ id:"antlasma4-misir-meselesi-1840-1841", tur:"sebep-sonuc",
  baslik:"Londra Antlaşması (1840) ve Mısır'ın irsî valiliği (1841)",
  kisa:"Mısır valisini padişaha karşı koruyan Fransa masaya çağrılmadı; dört büyük devlet Mehmed Ali'yi Mısır'a hapsetti, karşılığında Mısır'ı onun soyuna bıraktı.",
  sebep:{ b:"Mehmed Ali Paşa ile Bâbıâli mücadelesinin, Osmanlı donanmasının Mısır'a teslimiyle bir Avrupa meselesine dönüşmesi", t:"1839-07-27" },
  sonuc:{ b:"Mısır'ın irsî idaresinin Mehmed Ali soyuna verilmesi", t:"1841-05-24" },
  bag:"Önemi: TDV abdülmecid maddesine göre 27 Temmuz 1839 ortak notasının kabulüyle Osmanlı tarihinde yeni bir dönem başladı ve devlet bir bakıma Avrupa devletlerinin vesayeti altına girdi. Mısır meselesi 1841 fermanıyla nihaî çözüme kavuştu, ama Mısır fiilen yarı bağımsız bir hanedan yönetimine geçti.",
  surec:"Osmanlı donanmasının Mısır'a teslimiyle Bâbıâli ile Mehmed Ali arasındaki mücadele yeniden bir Avrupa meselesi oldu; 27 Temmuz 1839'da beş büyük devletin temsilcileri ortak bir notayla Bâbıâli'den kendi girişimlerinin sonucunu beklemesini istedi. Tanzimat Fermanı'nın yarattığı hava çözümü kolaylaştırdı. İngiltere'nin teklifiyle Londra'da toplanan devletlerden Mısır valisini destekleyen Fransa dışarıda bırakıldı; 15 Temmuz 1840'ta Bâbıâli, İngiltere, Rusya, Avusturya ve Prusya Londra Antlaşması'nı imzaladı. Fransa'nın telkiniyle Mehmed Ali şartları reddetti; İngiliz, Avusturya ve Osmanlı gemilerinden oluşan donanma Sayda, Beyrut ve Hayfa'yı aldı, Akkâ 4 Kasım'da düştü. 15 Eylül'de valilikten azledilmiş olan Mehmed Ali, 27 Kasım 1840'ta İskenderiye'de Amiral Napier ile anlaştı.",
  hukumler:[
    "Londra (15 Temmuz 1840): Mısır'ın idaresi Mehmed Ali'ye irsî olarak, Akkâ'nınki kaydıhayat şartıyla verilecekti.",
    "Londra: Mehmed Ali şartları kabul etmezse imzacı devletler zorla uygulayacaktı (antlaşma gereği ortak donanma harekâtı yapıldı).",
    "İskenderiye (27 Kasım 1840): Mısır'ın irsî idaresi kabul edilirse Mehmed Ali Osmanlı donanmasını iade edip Suriye'yi boşaltacaktı.",
    "Ferman (24 Mayıs 1841): Mısır'ın idaresi Mehmed Ali Paşa soyunun en büyük erkek evlâdına geçecekti."
  ],
  metin:"Ferman Mehmed Ali tarafından kabul edildi ve TDV'ye göre Mısır meselesi böylece nihaî çözümüne kavuştu; paşanın son yılları sükûn içinde geçti. İşgal ettiği topraklar ve Osmanlı donanması geri alındı. Aynı devletler birkaç hafta sonra Londra'da Boğazlar Sözleşmesi'ni imzaladı (13 Temmuz 1841).",
  kesinlik:"kesin",
  zincir:[],
  olay:["1840-07-15|Londra Antlaşması","1840-11-27|İskenderiye Konvansiyonu","1841-05-24|irsî"],
  kaynak:"TDV: kavalali-mehmed-ali-pasa (27 Temmuz 1839 notası, 15 Temmuz 1840 Londra ve hükümleri, Fransa'nın tutumu, Sayda-Beyrut-Hayfa, 4 Kasım Akkâ, 15 Eylül azil, 27 Kasım Napier anlaşması, 24 Mayıs 1841 fermanı) · TDV: abdulmecid (vesayet değerlendirmesi, Tanzimat'ın etkisi, Fransa'nın dışarıda bırakılması, donanmanın geri alınması)", teyit: "TDV kavalali-mehmed-ali-pasa + abdulmecid tam metin okundu (Chrome, 16.12): UYUSUR - 15 Temmuz 1840 Londra, 27 Kasim Napier anlasmasi, 24 Mayis 1841 ferman (irsi idare), nihai cozum + sakin son yillar, donanmanin geri alinmasi, 13 Temmuz 1841 Bogazlar Sozlesmesi. Okunmadi: Fransa'nin disarida birakilmasi cumlesi.",
  ic_not:"Nizip savaşı TDV kavalali maddesinin okunan parçasında adıyla geçmediği için kartta anılmadı. Maddenin 1840-11-27 bağı 'İskenderiye Konvansiyonu' b metnine göre. | K6 çift teyit: TDV (kavalali-mehmed-ali-pasa, abdulmecid) + Kalem Aslan, Rümeysa, «Avrupa Uyumu Bağlamında Mehmet Ali Paşa ve Mısır Sorunu (1831-1841)», Hacettepe Ü. doktora tezi, Ankara 2024 (tam metin; bölüm 3.2 Londra Antlaşması, 27 Kasım 1840 Napier-Boghos mutabakatı, 24 Mayıs 1841 ferman); FARK: Akkâ'nın düşüşü tezde 3 Kasım 1840 (TDV 4 Kasım); tez nihai Londra metnini 17 Eylül 1840'ta Osmanlı adına Şekip Efendi'nin de imzaladığını yazar (ilk imza 15 Temmuz); ferman müzakeresi 22 Mayıs, ilanı 24 Mayıs 1841." },

// ── 1841 LONDRA BOĞAZLAR SÖZLEŞMESİ ────────────────────────────────────────
{ id:"antlasma4-bogazlar-1841", tur:"sebep-sonuc",
  baslik:"Londra Boğazlar Sözleşmesi (1841)",
  kisa:"Hünkâr İskelesi'nin gizli maddesi Avrupa'yı ayağa kaldırmıştı; sekiz yıllık süre dolarken Boğazlar tek bir devletin değil, Avrupa'nın ortak kuralına bağlandı.",
  sebep:{ b:"Hünkâr İskelesi Antlaşması'nın Çanakkale'yi Rusya lehine kapatan gizli maddesi", t:"1833-07-08" },
  sonuc:{ b:"Londra Boğazlar Sözleşmesi", t:"1841-07-13" },
  bag:"Önemi: Boğazlar meselesi ilk kez büyük devletlerin ortak bir sözleşmesine bağlandı; Osmanlı'nın Boğazlar üzerindeki hâkimiyeti tanındı ama bu hâkimiyetin kuralı artık Avrupa'nın onayına bağlıydı. Kural 1856 Paris'te Karadeniz'in tarafsızlaştırılmasıyla değiştirildi.",
  surec:"1833 Hünkâr İskelesi Antlaşması sekiz yıl için yapılmıştı. Gizli maddesiyle Rusya, askerî yardım yükünden Osmanlı'yı kurtarmak karşılığında Çanakkale Boğazı'nın kendi lehine kapatılmasını ve hiçbir yabancı savaş gemisinin geçirilmemesini kabul ettirmişti. Maddenin varlığı ve içeriği açığa çıkınca İngiltere ve Fransa Petersburg ve Bâbıâli nezdinde protestolara başladı ve donanmalarını Çanakkale önlerine gönderdi; gizli madde Mısır meselesinin sonuna kadar Avrupa'nın gündeminde kaldı. Mısır meselesi 1840 Londra Antlaşması ve 1841 fermanıyla çözülünce aynı devletler Londra'da yeniden bir araya geldi.",
  hukumler:[
    "Osmanlı Devleti'nin Boğazlar üzerindeki hâkimiyeti kabul edildi.",
    "Yabancı savaş gemilerinin Boğazlardan geçemeyeceği esası kabul edildi."
  ],
  metin:"Sözleşme 13 Temmuz 1841'de Londra'da imzalandı. Kırım Savaşı sırasında 1854'te Viyana'da belirlenen dört maddelik barış programının üçüncü maddesi, 1841 Londra Boğazlar Mukavelenâmesi'nin Avrupa güçler dengesine göre değiştirilmesini öngördü; 1856 Paris Antlaşması Karadeniz'i tarafsız ve silahsız hâle getirdi.",
  kesinlik:"kesin",
  zincir:[],
  olay:["1841-07-13|Boğazlar"],
  kaynak:"TDV: abdulmecid (13 Temmuz 1841, Boğazlar üzerindeki hâkimiyet ve savaş gemisi esası) · TDV: hunkar-iskelesi-antlasmasi (sekiz yıllık süre, gizli madde, İngiliz-Fransız protestoları) · TDV: paris-antlasmasi (1854 Viyana programının 3. maddesi)",
  ic_not:"OKUR METNİNDEN TAŞINDI: Barış zamanına dair istisnalar ve maddelerin tam metni TDV'de okunmadı.. TDV abdulmecid imzacıları 'yine aynı devletler' diye veriyor (İngiltere, Rusya, Avusturya, Prusya); Fransa'nın 1841 sözleşmesine katılıp katılmadığı bu turda OKUNMADI — kartta imzacı listesi bilerek yazılmadı. | K6 çift teyit: TDV abdulmecid (kartın kaynağı) + Holland (ed.), The European Concert in the Eastern Question, Oxford 1885, Bölüm IV (Egypt 1839-1885), 1841 sözleşme metni (Wikisource transkripsiyonu) okundu: Londra, 13 Temmuz 1841; madde 1 Sultan barış zamanı yabancı savaş gemisine Boğazları kapalı tutar, beş güç eski kurala uyar; madde 2 elçilik hafif gemilerine ferman; FARK: metin imzacılar arasında Fransa'yı (Bourqueney) da gösterir, kartta imzacı listesi yazılmamıştı; Hünkâr İskelesi gizli maddesi ve 1854 programı bu turda teyit edilmedi" },

// ── 1847 İKİNCİ ERZURUM ANTLAŞMASI ─────────────────────────────────────────
{ id:"antlasma4-erzurum-1847", tur:"sebep-sonuc",
  baslik:"İkinci Erzurum Antlaşması (1847)",
  kisa:"Savaşın eşiğine gelen iki Müslüman devletin sınırını, çıkarları olan iki Avrupa devleti çizdi; dört yıllık konferans Erzurum'da bir antlaşmayla, sınırın kendisi ise ancak yetmiş yıl sonra çizildi.",
  sebep:{ b:"Osmanlı-İran sınır anlaşmazlıkları ve iki devletin 1842'de savaşın eşiğine gelmesi", t:"1842" },
  sonuc:{ b:"İkinci Erzurum Antlaşması", t:"1847-06-01" },
  bag:"Önemi: Kasr-ı Şirin (1639) çizgisini esas alan Osmanlı-İran sınırını ilk kez somut yer adları ve bir sınır komisyonu hükmüyle belirlemeye çalıştı; Süleymaniye'nin Osmanlı'da kalması ile Muhammere ve Şattülarap kıyısındaki düzenleme, XX. yüzyılın Irak-İran sınır anlaşmazlıklarına kadar uzanan bir mirasın başlangıcıdır.",
  surec:"1823 I. Erzurum Antlaşması savaş öncesi sınırlara dönmüştü, ama anlaşmazlıklar bitmedi. 1838'de Herat'ı almaya çalışan İran'a karşı Bağdat Valisi Ali Rıza Paşa Huzistan'a girdi ve iki ülke 1842'de savaşın eşiğine geldi. İran'da çıkarı olan Rusya ve İngiltere, savaşı önlemek ve sınırı kesin olarak belirlemek için Osmanlı'ya baskı yaptı. 15 Mayıs 1843'te Erzurum'da İngiliz ve Rus temsilcilerinin arabuluculuğuyla bir konferans toplandı; makaleye göre İngilizler ve Ruslar bir taslak hazırlayıp iki tarafa dikte ettiler. TDV erzurum maddesine göre konferansa ev sahipliği yapan şehirde İran delegelerinin yol açtığı bir ayaklanma da çıktı. Müzakereler dört yıl sürdü.",
  hukumler:[
    "Dokuz madde; iki taraf birbirinden maddî talepte bulunmayacaktı.",
    "İran, Zohab (Zühâb) şehrinin batı tarafını Osmanlı'ya; Osmanlı, Zohab'ın doğu tarafını ve Kürend deresini İran'a bıraktı.",
    "İran Süleymaniye şehri üzerindeki iddiasından vazgeçti; Osmanlı Muhammere limanını, Hızır adasını (Abadan) ve Şattülarap'ı (makalenin ifadesiyle) İran'a bıraktı.",
    "Taraflar kendilerine ait olmayan yerlerden çekilecek, sınırın belirlenmesi için mühendis tayin edilecekti.",
    "Osmanlı hacıların ve ziyaretçilerin kutsal yerleri güvenle ziyaretini sağlayacaktı.",
    "İki devlet birbirinin ülkesinde konsolosluk açabilecekti.",
    "Dört devletten oluşan bir sınır belirleme komisyonu kuruldu."
  ],
  metin:"Komisyon başlamadan Derviş Paşa Kotur bölgesini Osmanlı'ya bağladı. Ocak 1850'de çalışmaya başlayan komisyon 1852'de Osmanlı'nın çekilmesiyle durdu; İngiltere ve Rusya'nın canlandırma çabaları Kırım Savaşı yüzünden sonuçsuz kaldı. 3 Ağustos 1869 antlaşmasıyla sorunlu bölgelerin komisyon incelemesi sırasındaki hâliyle kalması kararlaştırıldı; 1874-1875 komisyonları da sonuç vermeden dağıldı. Ekokuma kasrisirin kartındaki Sabri Ateş aktarımına göre bu sınır ancak 1843-1914 arasında aralıklarla çalışan karma komisyonlarla uluslararası tanınan kesin bir sınıra dönüşebildi.",
  kesinlik:"kesin",
  zincir:[],
  olay:["1847-05-31|Erzurum"],
  kaynak:"Haydar Efe – Murat Kızıl, 'Sınır Kavramı ve Tarihsel Süreç İçinde Türkiye-İran Sınırının Oluşumu ve Önemi', Erzincan Üniversitesi Sosyal Bilimler Enstitüsü Dergisi X-I (2017), s. 77-90 — hakemli dergi; kendisi Soofizadeh 2013 ve As 2010'a dayanıyor (1823 antlaşması, 1842 gerginliği, 15 Mayıs 1843 konferansı, 1 Haziran 1847 antlaşması ve maddeleri, komisyon, 1869) · TDV: erzurum (1843 konferansına ev sahipliği, İran delegelerinin yol açtığı ayaklanma, 28 Temmuz 1823) · ekokuma_kasrisirin (Ateş aktarımı)",
  ic_not:"🔴 TDV'de bu antlaşmanın maddelerini veren bir gövde BULUNAMADI (erzurum, iran, basra okundu; muhammere, hurremsehr, zuhab, suleymaniye, enveri-said-pasa 302). Metin denetim/_govde/turkiye-iran-sinir-makale.txt'den (başka bir oturumun çektiği hakemli makale) okundu. 🔴 GÜN FARKI: makale '1 Haziran 1847', madde t:1847-05-31 — bir gün; hüküm verilmedi, kartın `sonuc.t`si makaleye göre. ⚠️ Makale 'Şattülarab'ı İran'a bıraktı' diyor; nehrin kendisinin mi yoksa kıyı haklarının mı bırakıldığını ayırmıyor — kartta 'makalenin ifadesiyle' damgası bu yüzden var. | K6 çift teyit: Efe-Kızıl, ERZSOSDE X-I (2017) s.77-90 + Devebakan, EOGÜ İİBF Dergisi 21/1 (2026) s.154-178 (s.165-169: 1 Haziran 1847 imza; üçüncü madde ile sınır komisyonu; Zohab'ın düzlük batısı Osmanlı'ya dağlık doğusu İran'a; komisyon 28 Ocak 1850 Muhammere - 14 Eylül 1852 Ağrı Dağı; dört devlet; 1849 Derviş Paşa Kotur'u) + Uluerler, Bingöl SBED 8/16 (2018) s.148-150 (ikinci madde: Zohab, Süleymaniye, Muhammere, Şattülarap); FARK: imza günü 1 Haziran 1847 (kart 31 Mayıs); Devebakan konferansı 1844'e koyar, kart 15 Mayıs 1843; dokuz madde sayısı okunmadı" },

// ── 1849 BALTALİMANI SÖZLEŞMESİ ────────────────────────────────────────────
{ id:"antlasma4-baltalimani-1849", tur:"sebep-sonuc",
  baslik:"Baltalimanı Sözleşmesi (1849)",
  kisa:"1848 ihtilâlleri Tuna prensliklerine sıçrayınca iki 'metbû devlet' ortak bir işgalde buluştu; sözleşme prenslikleri yeniden atanmış beylerin eline verdi.",
  sebep:{ b:"1848 ihtilâllerinin Eflak ve Boğdan'a yayılması ve Rus işgali", t:"1848" },
  sonuc:{ b:"Osmanlı ile Rusya arasında Baltalimanı Sözleşmesi", t:"1849-05-01" },
  bag:"Önemi: TDV abdülmecid maddesine göre Memleketeyn meselesini yalnız geçici bir sonuca bağladı. Prensliklerdeki millî uyanış ve birleşme arzusu sürdü; Rusya ile ortak himaye düzeni birkaç yıl sonra 'mukaddes makamlar' krizi ve Rusya'nın Eflak-Boğdan'ı işgaliyle Kırım Savaşı'na dönüştü.",
  surec:"1848'de Eflak'ta Nicolae Bălcescu'nun önderliğinde aydınlar, Rusya'nın etkisini artırmak için kullandığı 'regulamentul organik'i kaldırıp yerine millî bir yasa koymak istediler; Rusya harekete karşı Eflak'a müdahale etti. Boğdan'da da 1848'de Yaş'ta çıkan ayaklanma Rus ordularının işgaliyle sonuçlandı. Aynı dönemde Osmanlı, Avusturya'ya karşı savaşan ve Türkiye'ye sığınan Macar mültecileri Avusturya ve Rusya'nın savaş tehditlerine rağmen iade etmedi. İki metbû devlet, Osmanlı ve Rusya, prenslikler meselesini İstanbul'da Baltalimanı'nda bir sözleşmeye bağladı.",
  hukumler:[
    "Memleketeyn meselesi Osmanlı ile Rusya arasında (geçici olarak) düzenlendi.",
    "Boğdan mebusan meclisi lağvedildi ve prensliğe Grigore Ghica getirildi (TDV boğdan)."
  ],
  metin:"TDV boğdan maddesine göre bu dönemde Memleketeyn'de millî uyanış gün geçtikçe güçleniyor ve iki prensliğin birleşmesini hedefliyordu; Boğdan'da birçok aydın bunun için çalışıyordu. Birkaç yıl sonra Kudüs'teki kutsal yerler meselesi Osmanlı ile Rusya'yı karşı karşıya getirdi; Rusya'nın isteklerini Osmanlı reddedince Rusya Eflak-Boğdan'ı işgal etti ve 4 Ekim 1853'te savaş ilân edildi.",
  kesinlik:"kesin",
  zincir:[],
  olay:["1849-05-01|Baltalimanı","1849-01-01|Baltalimanı"],
  kaynak:"TDV: abdulmecid (Macar mülteciler, 1 Mayıs 1849 Baltalimanı Antlaşması'yla geçici sonuç, sonraki kriz) · TDV: eflak (1848 hareketi, regulamentul organik, Rus müdahalesi) · TDV: bogdan (Yaş ayaklanması, iki metbû devlet, mebusan meclisinin lağvı, Grigore Ghica, birleşme arzusu)",
  ic_not:"OKUR METNİNDEN TAŞINDI: Sözleşmenin süre, işgal kuvvetleri ve beylerin tayin usulüne dair maddeleri TDV'de okunmadı.. Hüküm listesi bilerek kısa — sözleşme metni okunmadı. 'Bălcescu' TDV'de 'Balçesku'. | K6 çift teyit: TDV (abdulmecid, eflak, bogdan; kartın kaynağı) + Yenidünya, Sosyal Bilimler Araştırmaları Dergisi XV/1 (2020) s. 11-23, tam metin okundu: Balta Limanı Mukavelesi 1 Mayıs 1849, Osmanlı-Rus, 7 madde; voyvodalar ortak kararla atanır, 7 yıl; boyar meclisleri kaldırılır; Boğdan'da Ghica (Kiga), Eflak'ta Ştirbey; ortak işgal 1851 sonuna kadar (BOA Y.EE. 41/145 atfıyla); FARK: Macar mülteci ayrıntısı bu makalede yok" },

// ── 1854 İNGİLTERE VE FRANSA İLE İTTİFAK ────────────────────────────────────
{ id:"antlasma4-ittifak-1854", tur:"sebep-sonuc",
  baslik:"İngiltere ve Fransa ile ittifak (1854)",
  kisa:"Kudüs'teki bir kilise anahtarı kavgası, Osmanlı'yı Avrupa'nın iki büyük devletiyle aynı safta Rusya'ya karşı savaşa soktu.",
  sebep:{ b:"Mukaddes makamlar meselesi, Rusya'nın Ortodoks tebaanın himayesini istemesi ve Eflak-Boğdan'ı işgali", t:"1853-10-04" },
  sonuc:{ b:"İstanbul'da İngiltere ve Fransa ile ittifak antlaşması", t:"1854-03-12" },
  bag:"Önemi: Osmanlı Devleti Kırım Savaşı'nda İngiltere, Fransa ve Piyemonte ile aynı safta yer aldı. Savaş Paris Antlaşması (1856) ile bitti; müttefiklerin yardımının bedeli olarak Islahat Fermanı da (18 Şubat 1856) onların hazırlığıyla ilân edildi.",
  surec:"Kudüs'teki Katolikleri himaye için başvuran Fransa'ya karşı Rusya da Ortodoksların haklarını koruma iddiasıyla harekete geçti ve bir notayla Ortodoks Osmanlı tebaasına geniş haklar ve bunların himaye hakkının kendisine verilmesini istedi. Osmanlı reddedince Rusya Eflak-Boğdan'ı işgal etti ve Osmanlı 4 Ekim 1853'te Rusya'ya savaş ilân etti. TDV paris-antlasmasi maddesine göre çekişme bir fırsat olarak görüldü ve özellikle İngiltere'nin İstanbul'daki kıdemli elçisi Stratford de Redcliffe tarafından savaşa varacak ölçüde kullanıldı. İstanbul'da ittifak antlaşması imzalandı; İngiltere ve Fransa 27-28 Mart 1854'te Rusya'ya savaş ilân etti.",
  hukumler:[
    "İngiltere ve Fransa, Rusya'ya karşı savaşta Osmanlı Devleti'nin yanında yer alacaktı."
  ],
  metin:"Eylül 1854'te müttefik kuvvetler Kırım'a çıktı ve savaşın asıl cephesi orada kuruldu; ağır kayıplı çarpışmalar ve uzun kuşatmadan sonra Sivastopol 8 Eylül 1855'te düştü. Avusturya ve Prusya tarafsız kaldı. Savaş 30 Mart 1856 Paris Antlaşması'yla sona erdi.",
  kesinlik:"kesin",
  zincir:[],
  olay:["1854-03-12|ittifak"],
  kaynak:"TDV: abdulmecid (mukaddes makamlar, Rus notası, Eflak-Boğdan işgali, 4 Ekim 1853, müttefikler, Islahat Fermanı) · TDV: paris-antlasmasi (Stratford de Redcliffe, 27-28 Mart 1854 savaş ilânları, Eylül 1854 çıkarma, Sivastopol)",
  ic_not:"OKUR METNİNDEN TAŞINDI: Antlaşmanın maddeleri — kuvvetlerin çekilme şartı vb. — TDV'de okunmadı.. TDV'de 12 Mart 1854 ittifak antlaşmasının kendisini anlatan bir cümle BULUNAMADI; kart savaşın bağlamını veriyor, madde günü madde dosyasından. Hüküm listesi bilerek tek madde. | K6 kısmî teyit (çift teyit DEĞİL): TDV (abdulmecid, paris-antlasmasi; bu oturumda okunmadı) + Demiray, Kırım Savaşı ve Sonrası Osmanlı-Rusya İlişkileri, Türkiyat Araştırmaları Enstitüsü Dergisi 71 (2021) 617-634 (ikincil, Poole 1988 ve Türkgeldi 1987'ye dayanır; ilgili paragraf okundu): 12 Mart 1854 İstanbul Muahedesi, dört maddelik ittifak, İngiltere ve Fransa Osmanlı topraklarını korur, Rusya ile ayrı müzakere yok, savaş sonunda çekilirler. FARK: Demiray 4 Ekim 1853'ü Gorçakof'a 15 günlük ültimatom olarak verir; kart 4 Ekim 1853'ü savaş ilanı yazar. Antlaşma metni (birincil neşir) okunamadı. | K6 kısmî teyit (çift teyit DEĞİL): Çetin-Kök, Uluslararası Sosyal Araştırmalar Dergisi 8/39 (2015), dipnot 11 çevresi (Dokuz Eylül Ü. doktora tezi türevi) — Eflak-Boğdan tahliye ültimatomunun reddi üzerine İngiltere ve Fransa 12 Mart 1854te Osmanlı ile ittifak antlaşması imzaladı, 27-28 Mart 1854te Rusya'ya savaş ilân etti; ordularını uygun yerlere çıkarabilecekti. FARK/OKUNMADI: 4 Ekim 1853 savaş ilânı ve imza yeri (İstanbul) bu makalede yok. | K6 K6 MAC teyit turu 16.12 (H-52): C. Badem, The Ottoman Crimean War (1853-1856), Brill 2010, «Battles and Diplomacy» bölümü 3. bölüm (JSTOR açık erişim, bölüm metninde okundu)  | Sonuc: 4 Ekim savaş ilanının yayım günü TDV ile çift teyit; Demiray'ın ültimatom anlatımı ayrı adım. || 18.12 TEYİT2-3 [kismi]: Uyan: 'İngiltere ve Fransa, 12 Mart'ta İstanbul Muahedesi adı altında Osmanlı Devleti ile dört maddelik bir ittifak antlaşması imzalamıştır'; maddeler: Osmanlı topraklarının Rus saldırılarına karşı korunması, her türlü yardım, Osmanlı'nın İngiltere ve Fransa'nın onayı olmadan Rusya ile müzakereye girmemesi, savaş sonunda müttefik kuvvetlerin Osmanlı topraklarından hemen çekilmesi; Sinop felâketi 30 Kasım 1853; Avusturya ile 14 Haziran 1854 antlaşması. Makale yılı '1854' olarak ayrıca vermiyor (12 Mart'tan hemen önce Sinop ve sonrası 1854 bağlamı var). EKSİK: 4 Ekim 1853 Osmanlı savaş ilânı ve imza yerinin İstanbul olduğu Demiray'da açıkça bulunmuyor (yalnız 'İstanbul Muahedesi' adı); Demiray ikincil literatüre (Poole, Türkgeldi) dayanır, birincil/bağımsız akademik tam metin değil. Kartın hükümler listesindeki 'tek madde' (ic_not) genişletilebilir: dört maddenin içeriği yukarıdaki gibidir. Önceki turda aynı makale kısmî sayılmıştı; yeni ikinci kaynak bulunamadı. [k2: Sami Demiray, 'Kırım Savaşı ve Sonrası Osmanlı-Rusya İlişkileri', Türkiyat Araştırmaları Enstitüsü Dergisi 71 (2021) s. 617-634 (DergiPark article-file/1784449; tam metin okundu, sayfa kısmı s. 625-626 civarı; Poole 1988 s. 144 ve Türkgeldi 1987 s. 37'ye dayanır)]" },

// ── 1913 LONDRA ANTLAŞMASI ─────────────────────────────────────────────────
{ id:"antlasma4-londra-1913", tur:"sebep-sonuc",
  baslik:"Londra Antlaşması (1913): Balkan Savaşı'nın sonu",
  kisa:"Edirne'yi kurtarmak iddiasıyla iktidara gelenler, Edirne'yi de bırakan bir barışı imzalamak zorunda kaldı; Rumeli'nin neredeyse tamamı tek bir antlaşmayla gitti.",
  sebep:{ b:"I. Balkan Savaşı: Balkan ittifakının Osmanlı'ya savaş açması ve Rumeli'deki bozgunlar", t:"1912-10-08" },
  sonuc:{ b:"Londra'da Osmanlı ile Balkan devletleri arasında barış", t:"1913-05-30" },
  bag:"Önemi: TDV'ye göre Balkan savaşları Osmanlı tarihinde bir dönüm noktası oldu: asırlardır Rumeli'de yaşayan Müslüman nüfus büyük kayıplar verdi ve büyük kısmı Anadolu'ya sığındı. Antlaşma Midye-Enez hattının batısını Osmanlı'dan kopardı; ama Balkan müttefikleri ganimeti paylaşamayınca bir ay içinde birbirleriyle savaşa tutuştu.",
  surec:"Rusya'nın kışkırtmasıyla 1912'de Bulgaristan, Yunanistan, Sırbistan ve Karadağ arasında ittifaklar kuruldu; Bâbıâli uyarılara rağmen buna inanmadı ve Rumeli'deki 120 talimli taburu terhis etti. Karadağ 8 Ekim 1912'de savaş ilân etti, müttefikler katıldı. Osmanlı Şark Ordusu Çatalca'ya çekildi, Garp Ordusu Kumanova'da yenildi, Selânik teslim oldu. Kâmil Paşa kabinesi büyük devletlerden ateşkes için aracılık istedi; görüşmeler sürerken İttihat ve Terakkî Bâbıâli Baskını'yla iktidarı aldı. 3 Şubat 1913'te savaş yeniden başladı: Yanya (6 Mart), Edirne (26 Mart) ve İşkodra (23 Nisan) düştü. Edirne'yi kurtarmak iddiasıyla iktidara gelen yönetim Kâmil Paşa'nın kabul etmediği şartları kabul etmek zorunda kaldı. 31 Mart'ta büyükelçiler Hariciye Nâzırı Said Halim Paşa'ya dört maddelik bir notayla barış esaslarını bildirdi ve Londra Konferansı yeniden başladı.",
  hukumler:[
    "Midye-Enez hattı Osmanlı-Bulgar sınırı kabul edildi.",
    "Edirne, Trakya ve Dedeağaç Bulgaristan'a bırakıldı.",
    "Selânik, Güney Makedonya ve Girit Yunanistan'a bırakıldı.",
    "Kuzey ve Orta Makedonya Sırbistan'a bırakıldı.",
    "(Silistre de Romanya'ya bırakıldı — TDV aynı cümlede sayıyor.)",
    "5. madde: Ege adaları meselesi büyük devletlerin kararına havale edildi."
  ],
  metin:"Makedonya'nın büyük kısmının Bulgaristan'a kalmasına Sırbistan ve Yunanistan itiraz etti; Romanya da tatmin olmadı. Bulgaristan 23 Haziran 1913'te eski müttefiklerine saldırdı ve II. Balkan Savaşı başladı. Bulgaristan Londra'daki Midye-Enez hattının belirlenmesine yanaşmadı; Osmanlı, Meriç sınırının aşılmayacağını büyük devletlere bildirdi ve kuvvetsiz kalan Edirne'yi 21 Temmuz 1913'te direnişle karşılaşmadan geri aldı. Adalar meselesinde büyük devletler 16 Aralık 1913'te İmroz, Bozcaada ve Meis'i Türkiye'ye, öteki adaları Yunanistan'a verdi.",
  kesinlik:"kesin",
  zincir:[],
  olay:["1913-05-30|Londra Antlaşması — Rumeli'nin kaybı"],
  kaynak:"TDV: balkan-savasi (ittifaklar, Bâbıâli'nin gafleti, savaşın seyri, Bâbıâli Baskını, 31 Mart notası, 30 Mayıs 1913 Londra ve hükümleri, II. Balkan Savaşı, Edirne'nin geri alınışı, 16 Aralık 1913 adalar kararı, dönüm noktası) · TDV: edirne (26 Mart ve 21 Temmuz 1913) · TDV: yunanistan (30 Mayıs 1913 Londra)",
  ic_not:"TDV Silistre'yi Londra hükümleri cümlesinde sayıyor; tarihsel olarak Silistre'nin Romanya'ya bırakılması ayrı bir düzenlemedir (St. Petersburg protokolü) — bu turda OKUNMADI, kart TDV cümlesini parantezle aktardı. ÇİFT TEYİT (UMIT 16.12.2026, 30 Mayıs 1913 Londra Antlaşması, Midye-Enez sınırı, Girit'ten feragat ve Ege adalarının büyük devletlere bırakılması): TDV balkan-savasi + İnce, Atatürk Yolu 53 (2013) s. 108 + Bozkurt, Medeniyet Kültürel Araştırmalar Belleteni 5/9 (2025). Karttaki 16 Aralık 1913 adalar kararı ve 21 Temmuz 1913 Edirne günleri bu kaynaklarla uyuşmadı (not). || TEK CİDDİ KAYNAK (Emre kararı 22.12.2026): TDV balkan-savasi + İnce, Atatürk Yolu 53 (2013) s.108 + Bozkurt, Medeniyet Kültürel Araştırmalar Belleteni 5/9 (2025) — 23.12 HAVVA sınıflama (okunmadı sözü yan not); gün teyitsiz (düzeltme adayı).", yayin_adayi:true },

// ── 1913 LONDRA SÖZLEŞMESİ (KATAR) ─────────────────────────────────────────
{ id:"antlasma4-katar-1913", tur:"sebep-sonuc",
  baslik:"Londra Sözleşmesi (1913): Katar'dan feragat",
  kisa:"Yalnızlıktan kurtulmak için İngiltere ile anlaşma arayan Osmanlı, Katar'daki bütün taleplerinden vazgeçti — ama antlaşma hiç yürürlüğe girmedi.",
  sebep:{ b:"II. Meşrutiyet'te dış politikadaki yalnızlık ve 1910'da İngiltere ile başlayan görüşmeler", t:"1910" },
  sonuc:{ b:"Londra'da imzalanan İngiliz-Osmanlı sözleşmesi: Katar'dan feragat", t:"1913-07-29" },
  bag:"Önemi: Osmanlı'nın 1871'den beri Necid sancağına bağlı bir kaza olarak yönettiği Katar üzerindeki iddiasını kâğıt üzerinde bıraktığı metin. Yürürlüğe girmediği için hukuken sonuç doğurmadı; fiilî son I. Dünya Savaşı'yla geldi.",
  surec:"1871 sonbaharında Midhat Paşa'nın Lahsâ seferi sırasında Şeyh Câsim b. Sânî İngiliz tehdidinden kurtulmak için Osmanlı askerini davet etti; Katar Necid sancağına bağlı bir kaza, Câsim de fahrî kaymakam oldu. Sonraki yıllarda Câsim zaman zaman başına buyruk hareket etti; Osmanlı bölgede varlığını artırmak istedikçe İngilizlerle karşı karşıya geldi (1895'te Zübâre'ye İngiliz saldırısı). II. Meşrutiyet yıllarında dış politikadaki yalnızlıktan kurtulmak için 1910'da İngilizlerle başlatılan görüşmelerde Katar'ın statüsü yeniden gündeme geldi.",
  hukumler:[
    "Osmanlı Devleti Katar yarımadası üzerindeki bütün taleplerinden feragat etti.",
    "Katar'ın Şeyh Câsim b. Sânî ve halefleri tarafından yönetilmesinde mutabakata varıldı.",
    "Antlaşma imzalandı ama yürürlüğe girmedi."
  ],
  metin:"Şeyh Câsim ölünce yerine oğlu Abdullah'ın tayini yine Osmanlı Devleti'nin muvafakatiyle oldu; yani feragatten sonra da bağ tamamen kopmadı. I. Dünya Savaşı ile bölgedeki Osmanlı varlığı sona erdi ve İngilizler 3 Kasım 1916'da Katar Emîri Abdullah ile öteki körfez şeyhleriyle yaptıklarına benzer bir himaye antlaşması imzaladı. Katar 3 Eylül 1971'de bağımsızlığına kavuştu.",
  kesinlik:"kesin",
  zincir:[],
  olay:["1913-07-29|Katar"],
  kaynak:"TDV: katar (1871 Osmanlı kontrolü, Câsim b. Sânî, Zübâre 1895, 1910 görüşmeleri, 29 Temmuz 1913 Londra antlaşması ve yürürlüğe girmeyişi, Abdullah'ın tayini, 3 Kasım 1916, 1971)",
  ic_not:"Antlaşmanın Katar dışındaki maddeleri (Basra körfezi, Bağdat demiryolu vb.) TDV katar maddesinde yok, OKUNMADI. | K6 kısmî teyit (çift teyit DEĞİL): Murat, Fırat Üniv. SBD 23/1 (2013) s.307-316 — Hakkı Paşa ile Grey 29 Temmuz 1913 Londra antlaşması, Katar'dan Osmanlı çekilmesi, savaş yüzünden uygulanmama; Bingöl, Vakanüvis 4/1 (2019) s.96-98 — Londra antlaşması yürürlüğe girmedi, Katar'a ilişkin madde ile Osmanlı feragat etti, Câsim b. Sânî ve haleflerine bırakıldı. FARK: Bingöl imza gününü 23 Temmuz 1913 yazar (kart ve Murat 29 Temmuz). | K6 çift teyit: TDV katar + Murat, Fırat Üniv. SBD 23/1 (2013) s.307-316: Londra antlaşması 29 Temmuz 1913, yürürlüğe girmedi; QDL sözleşme baskısı (Signed at London July 29 1913) 403 nedeniyle okunamadı; FARK: Bingöl, Vakanüvis 4/1 (2019) 23 Temmuz der (tek ve atıflı); 3 Kasım 1916 iddiası teyitsiz || TEK CİDDİ KAYNAK (Emre kararı 22.12.2026): TDV katar + Murat, Fırat Üniv. SBD 23/1 (2013) s.307-316 — 23.12 HAVVA sınıflama (okunmadı sözü yan not); gün teyitsiz (düzeltme adayı).", yayin_adayi:true },

// ── 1913 İSTANBUL ANTLAŞMASI (BULGARİSTAN) ─────────────────────────────────
{ id:"antlasma4-istanbul-1913", tur:"sebep-sonuc",
  baslik:"İstanbul Antlaşması (1913): Bulgaristan ile barış",
  kisa:"Londra'da kaybedilen Edirne, eski müttefiklerle savaşan Bulgaristan'dan geri alındı; İstanbul'daki barış bunu tescil etti ve Bulgaristan'da kalan Müslümanlar için ayrıntılı bir müftülük düzeni kurdu.",
  sebep:{ b:"II. Balkan Savaşı ve Edirne'nin geri alınması", t:"1913-07-21" },
  sonuc:{ b:"İstanbul'da Osmanlı-Bulgar barışı", t:"1913-09-29" },
  bag:"Önemi: Balkan savaşlarında Osmanlı'nın geri aldığı tek önemli toprak olan Edirne ve çevresini güvenceye aldı; Meriç nehri iki devlet arasında sınır oldu. Ekindeki müftülük protokolü, Bulgaristan Müslümanlarının dinî-hukukî örgütlenmesini uluslararası bir metne bağladı.",
  surec:"Londra'daki Midye-Enez hattının belirlenmesine yanaşmayan Bulgaristan, 23 Haziran 1913'te eski müttefiklerine saldırdı ve Romanya da ona savaş açtı. Osmanlı 19 Temmuz'da büyük devletlere Meriç sınırının aşılmayacağını bildirdi ve 21 Temmuz'da Edirne'yi direnişle karşılaşmadan geri aldı. II. Balkan Savaşı 10 Ağustos 1913 Bükreş Antlaşması'yla bitti; Osmanlı ile Bulgaristan barışı ise 29 Eylül 1913'te İstanbul'da imzalandı.",
  hukumler:[
    "Yirmi madde. Edirne ile batısında çapı 30 km'lik yarım daire biçiminde bir toprak parçası Osmanlı'da kaldı.",
    "Batı Trakya Bulgaristan'a iade edildi.",
    "Meriç nehri iki devlet arasında sınır kabul edildi.",
    "Müftüler protokolü: Bulgaristan'daki Müslümanlar müftülerini seçecek, müftüler de aralarından bir başmüftü seçecek; başmüftü şeyhülislâmın tasdikiyle göreve başlayacaktı.",
    "Başmüftü nikâh, boşanma, vasiyet, veraset, vesayet, nafaka ve yetim malı işlerinde tavsiye ve tebligat yapabilecek, bu davalara bakabilecekti; müftüler vakıflardan ve Müslüman okullarının teftişinden sorumlu olacaktı.",
    "Müftülerin maaşını Bulgar hükümeti ödeyecek, Müslümanlar için Türkçe eğitim yapan ilk ve orta okullar açacaktı (Bulgarca öğrenmek zorunlu).",
    "Mezarlıklar İslâm cemaatinin vakfı sayılacak; vakıf malları bedeli ödenmeden istimlâk edilmeyecekti."
  ],
  metin:"TDV'ye göre savaş sonrası antlaşmalarla Rumeli'de kalan Müslümanların hakları tasdik edildiği hâlde Müslüman Türklere yapılan baskılar durmadı ve göç günümüze kadar sürdü. Aynı yıl 14 Kasım'da Yunanistan ile benzer hükümler içeren Atina Antlaşması imzalandı; Sırbistan ile de 14 Mart 1914'te genel nitelikte bir antlaşma yapıldı.",
  kesinlik:"kesin",
  zincir:[],
  olay:["1913-09-29|Bulgaristan"],
  "ic_not": "çift teyit (yalnız yıl düzeyinde): k1 (TDV balkan-savasi) + k2 (Öztaş-Koçan 2023): '1913 tarihinde imzalanan İstanbul Antlaşması ile Edirne ...' ifadesi; '29 Eylül' ibaresi OCR'da sayfa üstbilgisiyle kırılmış, günü kesin okunamadı. [yalnız yıl teyitli; gün teyitsiz]. Teyit edilmeyen: müftülük/Müslüman hakları maddeleri, Atina 14 Kasım 1913, Sırbistan 14 Mart 1914 (k2'de bulunamadı). Arama özeti (okunmadı): TUBA ch01 PDF '29 Eylül 1913 İstanbul Antlaşması' ve Vikipedi benzeri sayfalar — sayılmadı. [k2: Sezai Öztaş - Şenol Koçan, 'II. Balkan Savaşı'nda Doğu Trakya'nın Bulgar İşgalinden Kurtarılması', Humanitas 11 (INCSOS VIII Özel Sayısı), 2023, s. 273-297 (DergiPark article-file/3042960, pdftotext OCR)]",
  kaynak:"TDV: balkan-savasi (II. Balkan Savaşı, 19 ve 21 Temmuz 1913, Bükreş, 29 Eylül 1913 İstanbul Antlaşması'nın yirmi maddesi, müftüler protokolü ayrıntıları, sonraki baskılar, Sırbistan 1914) · TDV: edirne (21 Temmuz 1913)" },

// ── 1913 ATİNA ANTLAŞMASI ──────────────────────────────────────────────────
{ id:"antlasma4-atina-1913", tur:"sebep-sonuc",
  baslik:"Atina Antlaşması (1913): Yunanistan ile barış",
  kisa:"Selânik ve Girit Londra'da çoktan gitmişti; Atina'daki barış Yunanistan'da kalan Müslümanların haklarını, adaların kaderini ise büyük devletlerin kararını bekledi.",
  sebep:{ b:"I. Balkan Savaşı'nda Yunanistan'ın Selânik, Yanya ve Ege adalarını işgali", t:"1912-11" },
  sonuc:{ b:"Atina'da Osmanlı-Yunan barışı", t:"1913-11-14" },
  bag:"Önemi: Osmanlı-Yunan savaş hâlini resmen bitirdi ve Yunanistan'daki Müslümanlara Rumlarla eşit haklar tanıdı. Asıl kritik mesele olan Ege adaları bu antlaşmayla değil, büyük devletlerin 16 Aralık 1913 kararıyla çözüldü ve Boğaz ağzındaki İmroz ile Bozcaada Osmanlı'ya bırakıldı.",
  surec:"Balkan Savaşı'nda Tahsin Paşa 35.000 kişilik ordusuyla Selânik'te Yunanlılara teslim oldu (Ekim-Kasım 1912), Yanya 6 Mart 1913'te düştü; İmroz ve Bozcaada 1912'de Yunan eline geçti. Londra Antlaşması Selânik, Güney Makedonya ve Girit'i Yunanistan'a bırakmış, adalar meselesini 5. maddesiyle büyük devletlere havale etmişti. II. Balkan Savaşı'ndan sonra Osmanlı-Yunan barışı Atina'da imzalandı.",
  hukumler:[
    "Yunanistan'da kalan Müslümanlara Rumlarla eşit haklar tanındı.",
    "Onların İstanbul'daki şeyhülislâmlığa bağlı müftülerle ilişkilerinde güçlük çıkarılmayacaktı.",
    "Müslümanlar müftülerini kendileri seçecek; vakıflar ve eğitim kurumları İslâm cemaat meclislerince yönetilecekti."
  ],
  metin:"Adalar meselesinde büyük devletler 16 Aralık 1913'te tebliğ ettikleri kararla İmroz, Bozcaada ve Meis'i Türkiye'ye bıraktı, I. Balkan Savaşı'ndan beri işgal altında tuttuğu öteki adaları Yunanistan'a verdi. TDV imroz maddesi adanın 'ertesi yıl yapılan Londra Konferansı'nda' Osmanlılara bırakıldığını yazar. Bozcaada ise sonra Sevr'in 84. maddesiyle Yunanistan'a bırakıldı ve ancak 20 Eylül 1923'te kurtarıldı.",
  kesinlik:"kesin",
  zincir:[],
  olay:["1913-11-14|Atina","1913-11-01|Bozcaada"],
  kaynak:"TDV: balkan-savasi (Selânik, Yanya, Londra 5. madde, 14 Kasım 1913 Atina ve hükümleri, 16 Aralık 1913 adalar kararı) · TDV: imroz (1912 işgali, Londra Konferansı'nda Osmanlı'ya bırakılış) · TDV: bozcaada (1912, Sevr 84. madde, 20 Eylül 1923)",
  ic_not:"🔴 ÇELİŞKİ — madde dosyası bende değil: çekirdek madde 1913-11-01 'Bozcaada ve İmroz'un geri alınışı — Atina Antlaşması' diyor; TDV balkan-savasi adaların İmroz-Bozcaada-Meis'i büyük devletlerin 16 ARALIK 1913 kararıyla Türkiye'ye bıraktığını yazıyor (Atina değil), imroz maddesi 'Londra Konferansı' diyor. Bozcaada maddesi 1913 dönüşünü hiç anmıyor. Kart maddeye bağlandı ama metin TDV'yi izliyor; madde için sorun bildirildi. | K6 kısmî teyit (çift teyit DEĞİL): Dayıoğlu, Balkan Araştırma Enstitüsü Dergisi 8/1 (2019) 37-59, bölüm 2 (tam metin) — antlaşmanın 1/14 Kasım 1913'te imzalandığı, müftülerin Müslümanlarca seçileceği (md. 11/6) ve Ek Protokol 3 uyuşuyor; FARK/teyitsiz: Selânik 35.000, Yanya 6 Mart, 16 Aralık adalar kararı ve İmroz-Bozcaada iddiaları makalede yok. | K6 K6 oturumlu tur 16.12 (H-39): ikinci kaynak okundu: W. P. Kaldis, Background for Conflict: Greece, Turkey, and the Aegean Islands, 1912-1914, Journal of Modern History 51/2 (1979) Supplement D1132: Atina Antlasmasi 14 Kasim 1913, savas halini bitirdi, Makedonya ve Epir Muslumanlarinin haklarini guvenceye aldi, ada sorununa dokunmadi; kartin cercevesiyle uyumlu. Kart gunu TDV ile birlikte iki kaynakta; tam cift teyit karari MAC'te. | K6 kismi teyit (cift teyit DEGIL): Atina barisi 14 Kasim 1913 tarihi FRUS 1913 (Atina maslahatguzari telgrafi, history.state.gov d1658) ve Londra Antlasmasi 30 Mayis 1913 metni (mjp.univ-perp.fr: md.4 Girit devri, md.5 adalar buyuk devletlere) ile uyusuyor; muftu/cemaat meclisi hukumleri ve 16 Aralik 1913 karari OKUNMADI. | K6 kısmî teyit (çift teyit DEĞİL): Yunanca akademik hakemli tam metin bulunamadı; Atina Hukuk Fakültesi yüksek lisans tezi (2018, sayılmaz) 11. maddeyi ve müftülük yetkisini anar, Tsitselikis’in makalesine atıf yapar. Önceki Dayıoğlu, Kaldis ve FRUS kayıtlarına yeni doğrulama eklenmedi; 16 Aralık 1913 adalar kararı ve cemaat meclisleri ikinci kaynakta okunmadı. || 18.12 TEYİT2-3 [cift]: TEYİT: Yellice s. 97 'iki ülke ... 14 Kasım 1913'te Atina'da on altı maddeden oluşan bir anlaşma imzaladı' (BOA HR.SYS/1995/1; Alman elçisi Bassewitz'in 14 Kasım 1913 raporu) yazar, kart sonuc.t 1913-11-14 ve yeri aynı. Uyan: Yunanistan'da kalan Müslümanların hakları ve vatandaşlık tercihi (üç yıl), Girit'in Yunanistan'a ait kabulü, diplomatik ilişkilerin yeniden başlaması; Ege adaları meselesi çözülmedi (Almanya erteleme formülü) ve Atina Antlaşması 'nihai anlaşma değil geçici ateşkes' sayıldı; Büyük Devletler İtilaf bloğu Gökçeada, Bozcaada ve Meis dışındaki Kuzeydoğu Ege adalarının Yunanistan'a bırakılmasını savundu (kartın adalar anlatısıyla uyumlu). Makalede 16 Aralık 1913 büyük devletler kararı ve Bozcaada'nın Sevr 84. maddesi ayrıntısı bu bölümde okunmadı. [k2: Gürhan Yellice, 'Türk-Yunan İlişkilerinde Dönüm Noktası: Birinci Dünya Savaşı Arifesinde Osmanlı Devleti ile Yunanistan'ın Normalleşme Arayışı ve Almanya'nın İttifak Projesi', Stratejik ve Sosyal Araştırmalar Dergisi, DOI 10.30692/sisad.974442 (2021), s. 96-98 (DergiPark article-file/1891875; tam metin okundu; BOA HR.SYS/1995/1, Alman Dışişleri arşivi GPEK/36/1 ve Yunan AYE arşivine dayanır)]" },

// ── 1914 OSMANLI-ALMAN İTTİFAKI ────────────────────────────────────────────
{ id:"antlasma4-alman-ittifaki-1914", tur:"sebep-sonuc",
  baslik:"Osmanlı-Alman ittifakı (1914)",
  kisa:"İttifakı isteyen Almanya değil Osmanlı'ydı; imzalayan kayzerin kendi emriydi — ve antlaşma savaşa girmeyi zorunlu kılmadığı hâlde üç ay içinde savaşa girildi.",
  sebep:{ b:"Hiçbir büyük Avrupa devletinin ittifak sistemine alınmayan Osmanlı'nın müttefik arayışı", t:"1914-07-28" },
  sonuc:{ b:"İstanbul'da Osmanlı-Alman gizli ittifak antlaşması", t:"1914-08-02" },
  bag:"Önemi: Osmanlı Devleti'ni I. Dünya Savaşı'nda Almanya'nın yanına bağlayan metin. TDV enver-paşa maddesine göre yaygın kanının aksine ittifak talebi Almanlardan gelmedi; ittifaka uzun süre direnen taraf Alman İmparatorluğu oldu, ve Enver Paşa'nın Osmanlı'yı bir oldubittiyle ittifaka zorladığı tezi doğru değildir.",
  surec:"İttihat ve Terakkî liderlerinin tamamı, hiçbir büyük devletin ittifak sistemine dahil edilmeyen Osmanlı'nın Alman ittifakını sağlaması gerektiğine inanıyordu; Enver Paşa bunun için görevlendirildi. İlk teklifleri Almanya'nın İstanbul büyükelçisi Hans von Wangenheim tarafından reddedildi. Avusturya-Macaristan yetkililerinin baskısıyla, Wangenheim'ın ve Şansölye Bethmann-Hollweg'in itirazlarına rağmen Kayzer II. Wilhelm'in şahsî emriyle antlaşma, Almanya'nın Rusya'ya savaş açmasının ertesi günü, Sadrazam Said Halim Paşa'nın yalısında imzalandı. Aynı gün Osmanlı genel seferberlik ilân etti.",
  hukumler:[
    "Osmanlı Devleti ile Almanya arasında gizli ittifak.",
    "TDV'ye göre antlaşma Osmanlı'yı savaşa girmek zorunda bırakmıyordu."
  ],
  metin:"Osmanlı hükümeti aslında tarafsız kalmak niyetindeydi. 10 Ağustos 1914'te İngiliz donanmasından kaçan Goeben ve Breslau kruvazörleri Çanakkale'ye girip sığındı; tarafsızlık gereği Türk sularını terk etmeleri gerekiyordu ve sorun gemilerin satın alınmasıyla çözüldü. Enver Paşa'nın arkadaşlarından ayrıldığı nokta, ittifakın zorunlu kılmadığı savaşa girmeyi istemesiydi. Yavuz ve Midilli adını alan kruvazörlerle birlikte Osmanlı donanması Alman Amirali Souchon komutasında 27 Ekim'de Karadeniz'e açılıp Rus gemilerini batırdı ve Sivastopol ile Novorossiysk'i topa tuttu; Rusya 2 Kasım 1914'te savaş ilân etti. TDV said-halim-paşa maddesine göre bu saldırı sadrazamın onayı alınmadan yapıldı ve bundan sonra sadâreti göstermelik hâle geldi.",
  kesinlik:"kesin",
  zincir:[],
  olay:["1914-08-02|ittifak"],
  kaynak:"TDV: enver-pasa (ittifak talebinin kaynağı, Wangenheim'ın reddi, Bethmann-Hollweg, II. Wilhelm'in emri, oldubitti tezinin reddi, savaşa girme meselesi) · TDV: birinci-dunya-savasi (2 Ağustos 1914, seferberlik, tarafsızlık niyeti, Goeben-Breslau, 27 Ekim, 2 Kasım 1914) · TDV: said-halim-pasa (yalıda imza, onaysız saldırı)",
  ic_not:"OKUR METNİNDEN TAŞINDI: Madde metni TDV'de okunmadı.. TDV enver-pasa şansölyeyi 'Betmann-Hollweg' diye yazıyor; kartta yaygın yazım 'Bethmann-Hollweg' kullanıldı. ÇİFT TEYİT (UMIT 16.12.2026, 2 Ağustos 1914 ittifak antlaşmasının imza günü, Kayzer'in ısrarı, seferberlik ilanı): TDV enver-pasa/birinci-dunya-savasi + Özgüldür, AÜ SBF Dergisi 76/2 (2021) s. 481-484. İmza yeri teyit edilmedi (Özgüldür: Tarabya rezidansı, saat 16.00). || TEK CİDDİ KAYNAK (Emre kararı 22.12.2026): TDV enver-pasa/birinci-dunya-savasi + Özgüldür, AÜ SBF Dergisi 76/2 (2021) s.481-484 — 23.12 HAVVA sınıflama (okunmadı sözü yan not)", yayin_adayi:true },

// ── 1918 BREST-LİTOVSK ANTLAŞMASI ───────────────────────────────────────────
{ id:"antlasma4-brest-litovsk-1918", tur:"sebep-sonuc",
  baslik:"Brest-Litovsk Antlaşması (1918): Elviye-i Selâse'nin iadesi",
  kisa:"Kırk yıl önce savaş tazminatı yerine verilen üç sancak, Rusya'nın ihtilâlle savaştan çekilmesiyle geri döndü — ama ancak yedi ay için.",
  sebep:{ b:"1878'de Kars, Ardahan ve Batum'un savaş tazminatına karşılık Rusya'ya bırakılması ve Bolşevik İhtilâli", t:"1878-07-13" },
  sonuc:{ b:"Brest-Litovsk'ta Rusya'nın Elviye-i Selâse'yi Osmanlı'ya iade etmesi", t:"1918-03-03" },
  bag:"Önemi: Elviye-i Selâse meselesi kırk yıl sonra Osmanlı lehine çözüldü ve 1918 Haziranı'ndaki halk oylamasıyla katılım kesinleşti. Mondros'un 1914 sınırlarına çekilme hükmü bu kazanımı bozdu, ama Kars ve Ardahan'ın Türkiye'de kalması 1921 Moskova ve Kars antlaşmalarıyla yeniden sağlandı.",
  surec:"Ayastefanos'ta (md. 19) savaş tazminatına karşılık Rusya'ya bırakılan Kars, Ardahan ve Batum, Berlin'de (md. 58) de Rusya'ya terk edilmiş; üç yılda 120.000 kişi bölgeden göç etmişti. I. Dünya Savaşı'nda bölge Rus ordusunun ve Ermeni komitacılarının saldırılarına sahne oldu. Bolşevik İhtilâli'nden sonra Rusya savaştan çekildi ve Brest-Litovsk'ta imzaladığı antlaşmayla üç sancağı Osmanlı'ya iade etti. Ruslar çekilirken yerlerini Ermenilere bıraktığından Türk ordusu ileri harekâta geçti: Kars 25 Nisan 1918'de alındı (TDV kars: harekât 23 Nisan'da başladı), Gümrü 15 Mayıs'ta.",
  hukumler:[
    "Rusya Kars, Ardahan ve Batum sancaklarını (Elviye-i Selâse) Osmanlı Devleti'ne iade etti."
  ],
  metin:"İadeye en çok Ermeniler tepki gösterdi; Türk ordusunun duruma hâkim olmasıyla bölgede halkın serbest oyuna başvurulmasına karar verildi ve 1918 Haziranı'ndaki oylamayla katılım kesinleşti. Mondros Mütarekesi'yle (30 Ekim 1918) Osmanlı ordusu 1914 sınırlarına çekilmek ve sancakları 25 Ocak 1919'a kadar boşaltmak zorunda kaldı. Halk 5-6 Kasım 1918'de Kars İslâm Şûrası'nı kurdu, bu 1919'da Cenûb-i Garbî Kafkas Hükümeti adını aldı; İngilizler 12 Nisan 1919'da Kars'ı basıp hükümeti dağıttı ve bölgeyi Ermenilere bıraktı, Ardahan Gürcü işgaline uğradı.",
  kesinlik:"kesin",
  zincir:[],
  olay:["1918-03-03|Brest","1918-04-25|Elviye"],
  kaynak:"TDV: elviye-i-selase (1878 terki ve maddeleri, göç, 3 Mart 1918 iadesi, Ermeni tepkisi, Haziran 1918 plebisiti, Mondros, Kars İslâm Şûrası, 12 Nisan 1919) · TDV: kazim-karabekir (25 Nisan 1918 Kars, 15 Mayıs Gümrü) · TDV: kars (23 Nisan 1918 harekât, 5 Kasım 1918 şûra)",
  ic_not:"OKUR METNİNDEN TAŞINDI: Antlaşmanın Osmanlı'yı ilgilendiren öteki maddeleri ve halk oylaması hükmünün metni TDV'de okunmadı; TDV oylamanın sonradan 'kararlaştırıldığını' yazıyor.. TDV içinde gün farkları: Kars'ın alınışı kazim-karabekir'de 25 Nisan, kars maddesinde 'ileri harekâta geçerek 23 Nisan'; Kars İslâm Şûrası elviye'de 6 Kasım, kars'ta 5 Kasım 1918. Kartta ikisi de verildi. 1918-05-25 maddesinin günü TDV'de OKUNMADI. ÇİFT TEYİT (UMIT 16.12.2026, 3 Mart 1918 imza ve Ardahan-Kars-Batum'un Rus birliklerinden boşaltılması, birincil metin neşri): TDV elviye-i-selase + Brest-Litovsk antlaşma metni md. IV (Avalon Project, avalon.law.yale.edu/20th_century/brest.asp). Metindeki fiil boşaltmadır, Osmanlı'ya devir ve halk oylaması Türk-Rus ek metinlerinde olup okunmadı; 25 Nisan 1918 Kars'ın alınışı ve Haziran 1918 oylaması teyit edilmedi. Gün düzeyi: yalnız 3 Mart teyit edildi. || TEK CİDDİ KAYNAK (Emre kararı 22.12.2026): TDV elviye-i-selase + Brest-Litovsk antlaşma metni md. IV (Avalon Project) — 23.12 HAVVA sınıflama (okunmadı sözü yan not); gün teyitsiz (düzeltme adayı).", yayin_adayi:true },

// ── 1919 AMASYA PROTOKOLÜ ──────────────────────────────────────────────────
{ id:"antlasma4-amasya-1919", tur:"sebep-sonuc",
  baslik:"Amasya Protokolü (1919)",
  kisa:"İstanbul hükümeti Anadolu'daki direniş örgütünü muhatap aldı: bir bakanla Temsil Heyeti arasındaki görüşme, Sivas kararlarının merkezce tanınmasıyla bitti.",
  sebep:{ b:"Sivas Kongresi'nin ardından Damat Ferid hükümetinin düşmesi ve Ali Rızâ Paşa'nın sadrazam olması", t:"1919-10-02" },
  sonuc:{ b:"Amasya'da Bahriye Nâzırı Sâlih Paşa ile Temsil Heyeti görüşmesi", t:"1919-10-22" },
  bag:"Önemi: TDV'ye göre bu görüşmelerde Sivas Kongresi kararları merkezî hükümetçe de tanındı. Böylece Anadolu'daki hareket, İstanbul'un karşısında bir isyan değil, devletin muhatap aldığı bir temsil organı olarak kabul görmüş oldu.",
  surec:"Sivas Kongresi bütün direniş örgütlerini Anadolu ve Rumeli Müdâfaa-i Hukuk Cemiyeti çatısında birleştirdi ve ülkeyi yönetmeye yetkili bir organ olduğunu ortaya koydu. Padişah 2 Ekim 1919'da Ali Rızâ Paşa'yı sadrazam yaparak Anadolu ile İstanbul arasındaki anlaşmazlığın giderilmesini istedi. Bahriye Nâzırı Sâlih Paşa ile Temsil Heyeti 20-22 Ekim tarihlerinde Amasya'da görüştü.",
  hukumler:[
    "Sivas Kongresi kararları merkezî hükümetçe de tanındı."
  ],
  metin:"Aynı günlerde müttefikler Yunan işgal bölgesini 7 Ekim'de Milne hattıyla sınırladı ve 3 Kasım'da Kuvâ-yi Milliye'nin bu hattın 3 km gerisine çekilmesini istedi; Harbiye Nezareti, Kuvâ-yi Milliye'nin hükümetin emrini dinlemeyeceğini ileri sürerek teklifi reddetti.",
  kesinlik:"kesin",
  zincir:[],
  olay:["1919-10-22|Amasya"],
  kaynak:"TDV: milli-mucadele (Sivas Kongresi'nin niteliği, 2 Ekim 1919, 20-22 Ekim Amasya görüşmeleri, Sivas kararlarının tanınması, Milne hattı)",
  ic_not:"OKUR METNİNDEN TAŞINDI: Protokolün maddeleri — meclisin toplanma yeri, seçimler vb. — TDV milli-mucadele maddesinde okunmadı.. Bir devletlerarası antlaşma değil, iç protokol; madde envanterde antlaşma etiketiyle geldi. Hüküm listesi bilerek kısa. || 16.12 PAY7 ÇİFT TEYİT: çift teyit: k1 (TDV milli-mucadele) + k2 (Evsile, TÜBA): Amasya Görüşmeleri 20-22 Ekim 1919; Temsil Heyeti adına Mustafa Kemal, Rauf Bey, Bekir Sami Bey ↔ İstanbul Hükümeti adına Bahriye Nâzırı Salih Paşa; protokollerle Meclis-i Mebusan'ın açılmasının yolu açıldığı. 22 Ekim görüşmelerin son günü (olay günü ile uyumlu). Teyit edilmeyen: Milne hattı (7 Ekim, 3 Kasım) ve Harbiye'nin reddi k2'de bulunamadı; protokol madde ayrıntısı kısmen okundu, bu kart bilerek genel. [k2: Mehmet Evsile, 'Millî Mücadele Döneminde Amasya', TÜBA Millî Mücadele Yerel Tarihi c.5, bölüm 14, DOI 10.53478/TUBA.978-625-8352-67-2.ch14 (pdftotext)]" },

// ── 1920 GÜMRÜ ANTLAŞMASI ──────────────────────────────────────────────────
{ id:"antlasma4-gumru-1920", tur:"sebep-sonuc",
  baslik:"Gümrü Antlaşması (1920)",
  kisa:"Sevr doğu Anadolu'yu Ermenistan'a veriyordu; Doğu Cephesi harekâtından sonra Ermenistan, Ankara'nın imzaladığı ilk antlaşmayla bu haklardan vazgeçti.",
  sebep:{ b:"Sevr'in doğu vilâyetlerini Ermenistan'a vermesi ve Kâzım Karabekir'in doğu harekâtı", t:"1920-09-28" },
  sonuc:{ b:"Gümrü'de TBMM hükümeti ile Ermenistan arasında antlaşma", t:"1920-12-03" },
  bag:"Önemi: TDV milli-mücadele maddesine göre Ankara'nın imzaladığı ilk antlaşma. Doğu cephesini kapattı; buradaki birlikler ve Ermenilerden alınan silahlar batı cephesine nakledildi. Kâzım Karabekir'e 'doğu fâtihi' unvanını kazandırdı ve Millî Mücadele'ye katılanların umudunu artırdı.",
  surec:"Sevr Antlaşması Erzurum, Trabzon, Van, Bitlis ve Bingöl'ü Ermenilere veriyordu. Bölgede Ermeni mezâliminin artması üzerine TBMM hükümeti 20 Eylül 1920'de harekâta izin verdi. Şark Cephesi Kumandanı Kâzım Karabekir 28 Eylül'de taarruza geçti; Sarıkamış, Göle, Kağızman ve Kars'ı (30 Ekim) aldı, 7 Kasım'da Gümrü'ye, 12 Kasım'da Iğdır'a girdi. Mütarekeye razı olan Ermenilerle müzakereler yapıldı.",
  hukumler:[
    "Ermenistan, Sevr Antlaşması'nda kendisine tanınan bütün haklardan vazgeçti.",
    "Kars, Sarıkamış, Kağızman, Kulp ve Iğdır yeniden Türk topraklarına katıldı."
  ],
  metin:"Ardahan 23 Şubat 1921'de alındı; Çürüksu, Acara ve Batum kazaları dışında kalan Elviye-i Selâse toprakları kurtarıldı. Gümrü hükümleri 16 Mart 1921 Moskova Antlaşması'nda Sovyet Rusya tarafından da kabul edildi ve 13 Ekim 1921 Kars Antlaşması'yla bugünkü sınır kesinleşti.",
  kesinlik:"kesin",
  zincir:[],
  olay:["1920-12-03|Gümrü"],
  kaynak:"TDV: kazim-karabekir (Sevr'in doğu hükümleri, 20 Eylül izni, 28 Eylül taarruzu, 30 Ekim Kars, 7 ve 12 Kasım, 3 Aralık 1920 Gümrü, Sevr haklarından feragat, 23 Şubat 1921, 'doğu fâtihi') · TDV: milli-mucadele (ilk antlaşma, katılan yerler, batıya nakil) · TDV: kars (3 Aralık 1920) · TDV: elviye-i-selase",
  ic_not:"🔴 TDV İÇİNDE GÜN FARKI: elviye-i-selase 'Gümrü Antlaşması 20 Aralık 1920'; kazim-karabekir, kars ve milli-mucadele '3 Aralık 1920'. Madde 3 Aralık — üç kaynağa uyuyor, elviye maddesindeki gün muhtemelen dizgi hatası; hüküm verilmedi." },

// ── 1921 MOSKOVA ANTLAŞMASI ────────────────────────────────────────────────
{ id:"antlasma4-moskova-1921", tur:"sebep-sonuc",
  baslik:"Moskova Antlaşması (1921)",
  kisa:"Ankara'yı tanıyan ama ittifaktan çekinen Sovyet Rusya, dostluk antlaşmasıyla hem silah ve altın verdi hem de Batum'u Gürcistan'a bırakan doğu sınırını kabul etti.",
  sebep:{ b:"TBMM hükümetinin Batılı devletler karşısındaki yalnızlığı ve Sovyet Rusya ile yakınlaşma", t:"1920" },
  sonuc:{ b:"Moskova'da TBMM hükümeti ile Sovyet Rusya arasında dostluk antlaşması", t:"1921-03-16" },
  bag:"Önemi: Millî Mücadele'nin en büyük devletlerarası desteği ve doğu sınırının büyük devlet düzeyinde tanınması. Rusya, Batum hariç 1878'de Osmanlı'dan kopardığı üç sancaktan Kars ve Ardahan'ın Türkiye'ye katılmasını kabul etti.",
  surec:"Londra Konferansı'nda Hariciye Vekili Bekir Sâmi Bey'in müttefiklerle ayrı ayrı imzaladığı sözleşmeler TBMM tarafından reddedildi. TBMM hükümetini tanıdığı hâlde ittifaktan çekinen Rusya ile 16 Mart'ta Moskova'da bir dostluk antlaşması imzalandı. Birkaç gün sonra Yunanlılar, Londra Konferansı'nın tanıdığı süre dolmadan 23 Mart'ta yeniden taarruza geçti.",
  hukumler:[
    "Rusya, Türkiye'nin tanımadığı bir antlaşmayı (Sevr) kendisinin de tanımayacağını taahhüt etti.",
    "Kapitülasyonların kaldırılması kabul edildi.",
    "Rusya, Ankara hükümetine iki tümene yetecek silah ve cephane ile 10 milyon altın ruble yardım vermeyi üstlendi.",
    "Rusya Mîsâk-ı Millî'yi tanıdı ve Gümrü Antlaşması hükümlerini kabul etti.",
    "Batum Gürcistan'a bırakıldı; Kars ve Ardahan Türkiye'de kaldı, Aras'ın doğusundaki Sürmeli ve Batum'un güneyindeki Artvin Türkiye'ye bırakıldı (TDV elviye-i selâse, Moskova ve Kars birlikte)."
  ],
  metin:"Mîsâk-ı Millî sınırları içinde sayılan ve TBMM'de uzun tartışmalara konu olan Batum, Acara ve Çürüksu toprakları Gürcistan tarafında kaldı. Diğer sorunlar 13 Ekim 1921 Kars Antlaşması'yla giderildi.",
  kesinlik:"kesin",
  zincir:[],
  olay:["1921-03-16|Moskova Antlaşması"],
  kaynak:"TDV: milli-mucadele (Bekir Sâmi Bey'in sözleşmeleri, 16 Mart 1921 dostluk antlaşması ve hükümleri, Kars'a devredilen sorunlar, 23 Mart Yunan taarruzu) · TDV: elviye-i-selase (Moskova ve Kars'la tanınan sınır, Artvin, Sürmeli, Batum-Acara-Çürüksu) · TDV: kars",
  ic_not:"Sınır maddesi TDV elviye-i-selase'de Moskova ile Kars'a BİRLİKTE atfediliyor; hangi yerin hangi metinde düzenlendiği bu turda ayrılmadı. ÇİFT TEYİT (UMIT 16.12.2026, 16 Mart 1921 Moskova Antlaşması imzası; Batum Sovyet Gürcistanı’na bırakıldı; sorunların Ekim 1921 Kars Antlaşması’yla tasdiki): TDV milli-mucadele + elviye-i-selase + kars + Sarı, Elviye-i Selâse (TÜBA, DOI 10.53478/TUBA.978-625-8352-71-9.ch04). Kars Antlaşması’nın 13 Ekim 1921 günü ve Kars ile Ardahan’ın hukuki durumu bu kaynakta gün düzeyinde okunmadı; gün düzeyi teyit edilmedi. || TEK CİDDİ KAYNAK (Emre kararı 22.12.2026): TDV milli-mucadele/elviye-i-selase/kars + Sarı, Elviye-i Selâse (TÜBA) — 23.12 HAVVA sınıflama (okunmadı sözü yan not)", yayin_adayi:true },

// ── 1921 KARS ANTLAŞMASI ───────────────────────────────────────────────────
{ id:"antlasma4-kars-1921", tur:"sebep-sonuc",
  baslik:"Kars Antlaşması (1921)",
  kisa:"Moskova'da çizilen doğu sınırı, Kars'ta üç Kafkas cumhuriyetinin de imzasıyla bugünkü hâlini aldı.",
  sebep:{ b:"Moskova Antlaşması'nın açık bıraktığı sorunlar ve Kafkas cumhuriyetleriyle sınır", t:"1921-03-16" },
  sonuc:{ b:"Kars'ta TBMM hükümeti ile Ermenistan, Gürcistan ve Azerbaycan arasında antlaşma", t:"1921-10-13" },
  bag:"Önemi: Türkiye'nin doğu sınırını bugünkü hâliyle kesinleştirdi. TDV'ye göre Moskova ve Kars antlaşmalarıyla yapılan son sınır düzeltmeleri sayesinde Kars yeni Türk devletinin sınırları içinde kaldı; Elviye-i Selâse'ye Batum yerine Artvin dahil edilmiş oldu.",
  surec:"Gümrü (3 Aralık 1920) Ermenistan'la, Moskova (16 Mart 1921) Sovyet Rusya'yla doğu sınırının esaslarını koymuştu. Ardahan, Çıldır ve Posof 23 Şubat 1921'de Gürcü işgalinden kurtarılmıştı. Kalan sorunlar Kars'ta Ermenistan, Gürcistan ve Azerbaycan cumhuriyetleriyle imzalanan antlaşmayla giderildi; bu cumhuriyetler bugünkü sınırları tanıdı.",
  hukumler:[
    "Ermenistan, Gürcistan ve Azerbaycan cumhuriyetleri bugünkü sınırları tanıdı.",
    "Kars ve Ardahan sancakları, Aras'ın doğusundaki Sürmeli ve Batum'un güneyindeki Artvin Türkiye'ye bırakıldı (Moskova ile birlikte).",
    "Batum, Acara ve Çürüksu Gürcistan tarafında kaldı."
  ],
  metin:"Kars Cumhuriyet döneminde il merkezi oldu. Batum'un Mîsâk-ı Millî sınırları içinde sayılmasına rağmen Gürcistan'da kalması TBMM'de uzun tartışmalara yol açmıştı.",
  kesinlik:"kesin",
  zincir:[],
  olay:["1921-10-13|Kars Antlaşması"],
  kaynak:"TDV: elviye-i-selase (13 Ekim 1921 Kars Muahedesi, üç cumhuriyetin tanıması, sınır hükümleri, Artvin, Batum) · TDV: kars (Moskova ve Kars antlaşmalarıyla son sınır düzeltmeleri, il merkezi) · TDV: milli-mucadele (Kars'a devredilen sorunlar)",
  ic_not:"Sovyet Rusya'nın Kars Antlaşması'na katılımı TDV'nin okunan parçalarında geçmiyor; kartta taraf olarak yazılmadı. Nahçıvan'a dair hüküm bu turda OKUNMADI. || 16.12 PAY7 ÇİFT TEYİT: çift teyit: k1 (TDV elviye-i-selase/kars) + k2 (Karabulut): 13 Ekim 1921'de Kars'ta imzalanan antlaşma; Türkiye ile Azerbaycan, Ermenistan ve Gürcistan arasında; Nahçıvan'ın Azerbaycan'a bağlı özerk statüsünün/sınırlarının Moskova (16 Mart 1921) ile birlikte netleştiği. UYARI: k2 aynı metinde bir yerde 'Türkiye ile Rusya, Ermenistan, Gürcistan ve Azerbaycan' diye Rusya'yı da sayıyor (içsel tutarsızlık); kart Sovyet Rusya'yı taraf yazmadığı için dokunulmadı. Batum hükmü ve Artvin k2'de okunmadı. [k2: Kerem Karabulut, 'Kars Antlaşmasının Nahçıvan ve Karabağ Zaferi Açısından Önemi', DergiPark article-file/2645907 (7 sayfalık makale, pdftotext; dergi adı PDF'ten çıkarılamadı)] || TEK CİDDİ KAYNAK (Emre kararı 22.12.2026): TDV elviye-i-selase/kars + Karabulut, DergiPark article-file/2645907 (Kars Antlaşması ve Nahçıvan) — 23.12 HAVVA sınıflama (okunmadı sözü yan not)", yayin_adayi:true },

// ── 1921 ANKARA İTİLÂFNÂMESİ ───────────────────────────────────────────────
{ id:"antlasma4-ankara-1921", tur:"sebep-sonuc",
  baslik:"Ankara İtilâfnâmesi (1921)",
  kisa:"Sakarya zaferinden bir ay sonra müttefiklerden biri ilk kez Ankara'yı resmen tanıdı: Fransa güney cephesinden çekildi.",
  sebep:{ b:"Sakarya Meydan Muharebesi'nin Türk zaferiyle bitmesi", t:"1921-09-12" },
  sonuc:{ b:"Ankara'da Fransa ile antlaşma", t:"1921-10-20" },
  bag:"Önemi: TDV'ye göre Türkiye için büyük bir diplomatik zafer; müttefiklerden biri Türk millî isteklerini ilk kez kabul etmiş ve Ankara hükümetini resmen tanımış oluyordu. Güney cephesinin kapanmasıyla oradaki birlikler batı cephesine kaydırıldı.",
  surec:"Üç hafta süren Sakarya Meydan Muharebesi 12 Eylül 1921'de Yunan ordusunun ağır yenilgisiyle bitti; meclis 19 Eylül'de Mustafa Kemal Paşa'ya müşirlik rütbesi ve gazilik unvanı verdi. Sakarya'dan sonra Fransa ile Ankara'da antlaşma imzalandı.",
  hukumler:[
    "Fransa işgal ettiği Anadolu topraklarından çekilecekti.",
    "Bugünkü sınırlarla Suriye ve Lübnan Fransız yönetimine bırakıldı.",
    "İskenderun ve Antakya'da Türkçenin ve Türk kültürünün korunduğu özel bir Fransız idaresi kuruldu."
  ],
  metin:"Fransızlarla iş birliği yapan Ermeniler kitleler hâlinde bölgeyi terk etti. Birkaç gün sonra, 23 Ekim'de, İngilizlerle Ankara arasında esirlerin değiştirilmesi konusunda da uzlaşma sağlandı.",
  kesinlik:"kesin",
  zincir:[],
  olay:["1921-10-20|Ankara"],
  kaynak:"TDV: milli-mucadele (Sakarya, 19 Eylül, 20 Ekim 1921 Ankara Antlaşması ve hükümleri, diplomatik zafer değerlendirmesi, Ermenilerin göçü, birliklerin kaydırılması, 23 Ekim esir mübadelesi)",
  ic_not:"Hatay maddesi (TDV hatay) bir yönlendirme kütüğü döndü (0 karakter), okunmadı. Fransız imzacı Franklin-Bouillon adı TDV'nin okunan parçasında yok; kartta yazılmadı. ÇİFT TEYİT (UMIT 16.12.2026, Ankara Antlaşması'nın 20 Ekim 1921 günü, Sakarya sonrası imzası, Kilikya tahliyesi, Suriye sınırı, İskenderun özel rejimi): TDV milli-mucadele + Başarır, Selçuk Türkiyat 57 (2023) ss. 185-213. Fransız imzacı Franklin-Bouillon adı bu kaynakta teyit edildi; Ermeni göçü ve 23 Ekim esir mübadelesi teyit edilmedi. || TEK CİDDİ KAYNAK (Emre kararı 22.12.2026): TDV milli-mucadele + Başarır, Selçuk Türkiyat 57 (2023) s.185-213 — 23.12 HAVVA sınıflama (okunmadı sözü yan not)", yayin_adayi:true },

// ═══ DALGA-0066 · H-0015 ═════════════════════════════════════════════════

// ── 1775 BUKOVİNA'NIN AVUSTURYA'YA TERKİ ───────────────────────────────────
{ id:"antlasma4-bukovina-1775", tur:"sebep-sonuc",
  baslik:"Bukovina (1775): savaşmadan kaybedilen toprak — gerçekten karşılıksız mıydı?",
  kisa:"Avusturya 1768-1774 savaşına girmedi; ama savaş biterken Boğdan'ın kuzeyini işgal etti ve bir senetle kendine bıraktırdı. Osmanlı bunu hiçbir zaman adil saymadı ve on beş yıl sonra geri istedi.",
  sebep:{ b:"Rusya'nın Boğdan'ı işgali ve Avusturya'nın 1771 ittifakına rağmen savaşa girmemesi", t:"1771-07-06" },
  sonuc:{ b:"Bukovina'yı Avusturya'ya bırakan senet", t:"1775" },
  bag:"Önemi: Osmanlı burada savaşmadığı bir devlete, başka bir devletle yaptığı savaşın ardından toprak bıraktı. Boğdan'ın eski merkezi Suceava bu toprağın içindeydi. Terk Osmanlı açısından kapanmış bir hesap olmadı: 1790-1791 Ziştovi görüşmelerinde Osmanlı delegeleri Bukovina'nın iadesini istedi, Avusturya kabul etmedi.",
  surec:"1771 ittifakı. TDV III. Mustafa maddesine göre Rusların Eflak ve Boğdan'ı işgalinden tedirgin olan Avusturya ile, nakdî ödemeler dışında Küçük Eflak'ın bırakılmasını öngören bir ittifak antlaşması yapıldı (6 Temmuz 1771). TDV'nin hükmü serttir: bu ittifak Avusturya'ya külliyetli para kaptırmaktan ve Rusya, Avusturya ve Prusya'nın Lehistan'ı paylaşmasını (1772) kolaylaştırmaktan başka bir işe yaramadı.\n\nİŞGAL ve terk. 1911 Britannica'ya göre Boğdan beyliğinin bir parçası olan ve eski başkent Suceava'yı içine alan bölgeyi 1769'da Ruslar, 1774'te Avusturyalılar işgal etti. Küçük Kaynarca (21 Temmuz 1774) ile Rus savaşı biterken Avusturya bölgeyi elinde tutuyordu. Bab-ı Âli, metbûu olduğu Boğdan'ın bu kesimini bir senetle Avusturya'ya bıraktı.\n\nKARŞILIKSIZ mıydı? Kaynağın söylediği kadarıyla tam olarak değil. TDV Ziştovi maddesi, Bukovina'yı terk eden 1775 tarihli senedin 4. maddesinde Avusturya'nın Bukovina'ya karşılık Hırsova (Orsova) üzerindeki talebinden vazgeçmeyi kabul ettiğini yazar. Yani senette bir karşılık vardı; ama bu, Osmanlı'nın zaten elinde tuttuğu bir yere dair bir iddiadan vazgeçmekti, yeni bir kazanç değildi. Terkin arkasında 1771'de Avusturya'ya ödenen ama karşılığı alınamayan paralar ve Rus savaşından yeni çıkmış bir devletin ikinci bir cepheyi göze alamaması duruyordu — ikincisi kaynakta açıkça yazılmayan, olayların sırasından çıkan bir değerlendirmedir.",
  hukumler:[
    "Boğdan'ın kuzey kesimi (Bukovina) Avusturya'ya bırakıldı.",
    "Senedin 4. maddesi: Avusturya, Bukovina'ya karşılık Hırsova (Orsova) konusundaki talebinden vazgeçti.",
    "Sınır ayrıca bir senetle çizildi (kuyruk kronolojisinde 4 Temmuz 1776 'Bukovina sınır senedi')."
  ],
  metin:"1787-1791 savaşında Avusturya Rusya'nın yanında Osmanlı'ya savaş açtı. Ziştovi görüşmelerinde Osmanlı tarafı, savaşı ilan eden Avusturya'dan tazminat ve 1775'te terk edilen Bukovina'nın iadesini istedi; Avusturya bunları kabul etmeyeceğini gösterdi ve Rusya'ya karşı barışı bir an önce isteyen Osmanlı bu talepten vazgeçti. Bukovina 1786'da Galiçya ile tek eyalet yapıldı, 1849'da ayrı bir taç ülkesi oldu (1911 Britannica).",
  kesinlik:"kesin",
  zincir:[],
  olay:["1775-05-07|Bukovina","1776-07-04|Bukovina","1791-08-04|Ziştovi"],
  kaynak:"TDV: mustafa-iii (6 Temmuz 1771 Osmanlı-Avusturya ittifakı ve değerlendirmesi) · TDV: zistovi-antlasmasi (1775 tarihli senet ve 4. maddesi; Ziştovi'de Bukovina'nın iadesi talebi ve reddi) · 1911 Encyclopædia Britannica, 'Bukovina' (Boğdan'ın parçası, Suceava, 1769 Rus ve 1774 Avusturya işgali, 1786 ve 1849 idarî değişiklikler; Wikisource neşri, kamu malı)",
  ic_not:"DALGA-0066 H-0015. TDV'de müstakil madde YOK (bukovina, cernovic 302); boğdan, avusturya, kucuk-kaynarca, abdulhamid-i maddeleri Bukovina'yı anmıyor. 🔴 TARİH FARKI, bildirildi: çekirdek olaylar_ek5 1775-05-07 (gun alanı yalnız '1775'); TDV ziştovi '1775 tarihli senet'; 1911 Britannica 'In 1777 the Porte … ceded'; kuyruk kronoloji_sinir_avrupa_orta 1776-07-04 sınır senedi. Kart TDV'nin yılını izledi. 'İkinci cepheyi göze alamama' bir değerlendirmedir, okur metninde öyle işaretlendi. | K6 kısmî teyit (çift teyit DEĞİL): TDV (mustafa-iii, zistovi) + Lavric, The Emergence of the Problem of Bukovina, Codrul Cosminului XVIII/1 (2012) s. 51-66, tam metin okundu: 1775'te Osmanlı rızasıyla Avusturya'ya devir (sözleşme), 1786'da Galiçya'ya katılma, 1849'da ayrı statü uyuşuyor; Orsova/Hırsova maddesi, 1771 ittifakı, 1791 Ziştovi iade talebi bu kaynakta yok; sözleşmenin gün tarihi tam metinle okunmadı | K6 K6 MAC teyit turu 16.12 (H-42): C. Ungureanu, «Ocuparea și anexarea Bucovinei (1774–1776)», Analele Bucovinei 1/2025, doi 10.56308/AB.2025.1.03, pdf s.1  | Sonuc: 7 Mayıs 1775 çift teyit. || 18.12 TEYİT2-3 [cift]: Ungureanu: 7 Mayıs 1775'te İstanbul'da Bukovina'yı Avusturya'ya bırakan sözleşme imzalandı (4 madde: ilk ikisi kuzey Boğdan; Hotin hariç Çernovtsı, Siret, Suceava bölgesi); 12 Mayıs 1775'te üç maddelik açıklayıcı sözleşme; sınır tespiti 1775-1776. Avusturya'nın Osmanlı ile 6 Temmuz 1771 gizli anlaşması ve 1770-71 Rus başarılarının Habsburg'u alarma geçirmesi de metinde (kartın sebep alanı: 1771 ittifakı, t=1771-07-06 uyuşuyor). Kart olayı 1775-05-07 gün çift teyitli (TDV ziştovi yıl + Ungureanu gün); sonuc t:\"1775\" yılı yerine 1775-05-07 yazılabilir. Çelişki yok. Not: Ungureanu 'Boğdan'ı işgal' ifadesini değil Rus ilerlemesini vurgular. [k2: Constantin Ungureanu, Ocuparea și anexarea Bucovinei (1774-1776), Analele Bucovinei XXXII/1 (2025), s.49-71, doi 10.56308/AB.2025.1.03 (PDF metni okundu; yaklaşık s.55-60, 7 Mayıs bölümü)]" },

// ═══ DALGA-0065 · H-0009 ═════════════════════════════════════════════════

// ── 1768-1774 OSMANLI-RUS SAVAŞI NİÇİN ÇIKTI? ──────────────────────────────
{ id:"antlasma4-rus-savasi-1768-sebep", tur:"sebep-sonuc",
  baslik:"1768-1774 Osmanlı-Rus Savaşı niçin çıktı? Lehistan meselesi ve Balta olayı",
  kisa:"Savaş Karadeniz'de değil Lehistan'da başladı: Rusya'nın kendi adayını tahta çıkardığı bir ülkede muhalifler Osmanlı sınırına sığındı, onları kovalayan Rus kuvvetleri Kırım hanının Balta şehrini yaktı, İstanbul da Rus elçisini Yedikule'ye kapatıp savaş ilan etti.",
  sebep:{ b:"Rusya'nın Lehistan'a müdahalesi ve Rus kuvvetlerinin Kırım hanına ait Balta şehrini zapt ve tahrip etmesi", t:"1768" },
  sonuc:{ b:"Osmanlı Devleti'nin Rusya'ya savaş ilanı", t:"1768-10-06" },
  bag:"Önemi: TDV'ye göre savaş haklı sebeplere dayansa da hiçbir hazırlık yapılmadan ilan edildi; sonunda Osmanlı zafiyetini bütün açıklığıyla gösterdi ve Rusya'nın büyük güç olarak ortaya çıktığını belgeledi. Küçük Kaynarca Antlaşması (1774) bu savaşın ürünüdür; savaşın sürdüğü yıllarda Lehistan da ilk kez paylaşıldı (1772).",
  surec:"Lehistan'da Rus nüfuzu. Lehistan'da Rusya taraftarı büyük aileler (Czartoryski) ile karşıtları (Potocki, Branicki, Krasiński, Radziwiłł) arasındaki mücadele, Stanisław August Poniatowski'nin kral seçilmesiyle sonuçlandı (TDV'ye göre 7 Ekim 1764). Çariçe II. Katerina 5 Mart 1768 antlaşmasıyla Lehistan'daki Ortodoksları himayesine aldı ve ülkenin toprak bütünlüğü ile mevcut anayasal düzenini garanti etti; TDV bunu, Katerina'nın Lehistan'ı güçlendirecek reformlara yardım etmeye niyetli olmadığının göstergesi sayar.\n\nBAR Konfederasyonu. Yeni kralı tanımayan muhalifler ('Patriotlar'), Osmanlı sınırına yakınlığı yüzünden özellikle seçilen Bar kasabasında 29 Şubat 1768'de konfederasyon ilan etti; Rus kuvvetlerinin müdahale ettiği bir iç savaş başladı.\n\nBALTA olayı. Ruslar Patriotları Osmanlı topraklarına kadar kovaladı. TDV Kırım maddesine göre Rus kuvvetleri, Leh konfederelerinin sığındığı ve Kırım hanına ait olan Balta şehrini zaptedip tahrip etti; bu, yeni bir Osmanlı-Rus savaşının sebebi oldu. Kırım hanlığı zaten tehdit altındaydı: 1760'ta Rus Kazaklarının saldırısı, Kabartay'da yeni Rus kalelerinin yapılması.\n\nİSTANBUL'DA karar. Sadrazam Muhsinzâde Mehmed Paşa, Rumeli kalelerinin savunmasının iyi durumda olmadığını bildiği için savaşı tehlikeli buluyor, ihtiyat istiyordu; III. Mustafa ve bazı devlet adamları ise savaş taraftarıydı. Sadrazamın karşı çıkışı acizlik sayıldı ve 7 Ağustos 1768'de görevden alındı. Yerine gelen Silâhdar Hamza Paşa, padişahın başkanlığındaki mecliste Lehistan işlerinin görüşüldüğü toplantıya katıldı: Rusya'ya Lehistan'ın iç işlerine karışmaktan vazgeçip ülkeden çıkması çağrısı yapılmasına, kabul ederse İngiltere, Danimarka, İsveç ve Prusya'nın kefil gösterilmesine, aksi hâlde savaş ilanına karar verildi. Rus elçisi Obreşkov kararın yetkisini aştığını söyleyip iki ay süre istedi; vakit kazanmak istediği düşünülerek on kişilik maiyetiyle Yedikule'ye kapatıldı ve 6 Ekim 1768'de Rusya'ya resmen savaş ilan edildi.",
  hukumler:[
    "Osmanlı'nın talebi: Rusya Lehistan'ın iç işlerine karışmayacak ve ülkeden askerlerini çekecekti.",
    "Güvence önerisi: Rusya kabul ederse İngiltere, Danimarka, İsveç ve Prusya kefil olacaktı.",
    "Ret hâlinde savaş ilan edilecekti."
  ],
  metin:"TDV III. Mustafa maddesine göre padişah savaşın açılmasında büyük bir sorumluluk taşır: savaştan yanaydı, ama devlet adamları ve ulema karşı çıksaydı muhtemelen ısrar etmeyecekti; son sözü söyleyen hükümdar olarak belirleyici rolünü iyi oynayamadı. Savaşın başında Kırım Giray 1769 başında Rus topraklarına başarılı bir akın yaptı; ama Rus orduları 1769'da Dinyester'i geçip Boğdan'a girdi, 1770'te Bucak'ı, 1771'de Kırım yarımadasını istila etti. Savaş sürerken Rusya, Avusturya ve Prusya Lehistan'ı ilk kez paylaştı (1772); TDV'ye göre Osmanlı'nın savaşı kötü yönetmesi bu paylaşıma imkân verdi. Savaşın sonu ve barışın şartları için Küçük Kaynarca kartlarına bakınız.",
  kesinlik:"kesin",
  zincir:[],
  olay:["1768-10-08|Balta","1768-10-06|Rus","1768-02-29|Bar","1769-04-26|Dinyester","1774-07-21|Kaynarca"],
  kaynak:"TDV: polonya (Rus taraftarları ve karşıtları, Poniatowski'nin seçimi, 5 Mart 1768 antlaşması, 29 Şubat 1768 Bar konfederasyonu, Rus kuvvetlerinin Osmanlı topraklarına girmesi, 6 Ekim 1768 savaş ilanı, 1772 paylaşımı) · TDV: kirim (Balta olayı, 1760 Kazak saldırısı, Kabartay kaleleri, Kırım Giray'ın 1769 akını, 1770-1771 istilalar) · TDV: muhsinzade-mehmed-pasa (sadrazamın ihtiyatı, 7 Ağustos 1768 azli) · TDV: hamza-pasa-silahdar (meclis kararı, kefil devletler, Obreşkov'un Yedikule'ye kapatılması, 6 Ekim 1768) · TDV: mustafa-iii (padişahın sorumluluğu) · TDV: kucuk-kaynarca-antlasmasi (haklı ama hazırlıksız savaş, önemi) · ilgili kartlar: ekokuma_antlasma2 sebep-sonuc-kucuk-kaynarca-1774, ekokuma antlasma-kucuk-kaynarca-1774",
  ic_not:"DALGA-0065 H-0009. 🔴 TARİH FARKLARI, bildirildi (madde dosyaları bende değil): ① savaş ilanı — TDV polonya ve hamza-pasa-silahdar 6 Ekim 1768; çekirdek olaylar_ek5 maddesi 1768-10-08 (gun 'Ekim 1768'), kuyrukta 1768-10-06 maddeleri de var; kartın sonuc.t'si TDV'yi izliyor ve iki güne de bağlandı. TDV kucuk-kaynarca-antlasmasi ise 'Cemâziyelevvel 1182 / Eylül 1768' diyor. ② Poniatowski'nin seçimi — TDV polonya 7 Ekim 1764, kuyruk maddesi 1764-09-07; karta bağlanmadı, bildirildi. ③ Balta olayının günü TDV kirim'de YOK; sebep.t bilerek yıl hassasiyetinde. | K6 kısmî teyit (çift teyit DEĞİL): Birinci, Onur - Derin Paşaoğlu, Derya, «Balta Hadisesi (Pierre Ruffin'in Günlüğü Işığında)», Crimean Historical Review 12/3 (2025) s. 16-41 (tam metin): Poniatowski'nin 1764 seçimi, Şubat 1768 Bar Konfederasyonu, Obreşkov'un Babıâli'ye çağrılması, Balta'nın yakılması, Sadrazam Muhsinzâde Mehmed Paşa, Balta'nın savaş sebebi sayılması uyuşur; FARK: makale savaş beyannamesini 8 Ekim 1768 (BOA TSMA.e 516) verir, kart/TDV 6 Ekim. Yedikule, 7 Ağustos azli, kefil devletler makalede yok. | K6 kısmî teyit (çift teyit DEĞİL): TDV muhsinzade-mehmed-pasa azil 7 Ağustos 1768; FARK/teyitsiz: kartın kendi kaynağı olduğundan bağımsız ikinci tanık sayılmadı, bağımsız akademik tam metin okunmadı | K6 kısmî teyit (çift teyit DEĞİL): Chrościcki, O polu elekcyjnym z roku 1764, Roczniki Humanistyczne 35/4 (1987) — seçim sejmi Poniatowski’yi 7 Eylül 1764’te ilan etti (6 Eylül oy teslimi), kartta 7 Ekim. Solovyev, İstoriya Rossii t.27 s.314 — Obreşkov 25 Eylül (eski usul = 6 Ekim) tutuklanıp kule zindanına kondu; uyuşur. FARK: Solovyev OCR’ında vezir değişimi 25 Ağustos (rapor ya da eski usul olabilir), TDV 7 Ağustos. || 18.12 TEYİT2-3 [okunmadi]: Bu turda yeni tam metin okunamadı (DergiPark article-file/2240875 HTTP 429; Lehçe/Rusça kaynak bulunamadı). Arama özetindeki Harvard Imperiia sayfası Obreşkov'un hapsini 6 Ekim 1768 verir ama akademik tam metin değil ve okunmadı sayıldı. Önceki turdaki çelişki geçerli: Birinci-Derin Paşaoğlu (Crimean Historical Review 12/3, 2025) savaş beyannamesi 8 Ekim 1768 (BOA TSMA.e 516), TDV 6 Ekim; Solovyev 25 Eylül (eski usul) hapis, yani yeni usul 6 Ekim. Karttaki sonuc.t 1768-10-06 ile olay 1768-10-08 farkı çözülmedi. [k2: yok (DergiPark 2240875 429 verdi; Lehçe/Rusça tam metin açılamadı)] || TEK CİDDİ KAYNAK (Emre kararı 22.12.2026): TDV polonya / kirim / hamza-pasa-silahdar / mustafa-iii (içerik özeti kaynak alanında; savaş ilanı 6-8 Ekim farkı ic_not'ta) — 23.12 HAVVA sınıflama (okunmadı sözü yan not); gün teyitsiz (düzeltme adayı).", yayin_adayi:true },

// ═══ DALGA-0064 · H-0014 · H-0018 ════════════════════════════════════════

// ── KAPİTÜLASYONLAR: ORHAN GAZİ'DEN KANUNÎ'YE NİÇİN VERİLDİ? ──────────────
{ id:"antlasma4-kapitulasyon-strateji-1352-1580", tur:"sebep-sonuc",
  baslik:"Kapitülasyonlar niçin verildi? Orhan Gazi'den Kanunî'ye strateji ve Osmanlı'nın kazancı",
  kisa:"Bugün 'egemenlik kaybı' diye hatırlanan kapitülasyonlar, verildikleri dönemde güçlü bir devletin tek taraflı bağışıydı: dost kazanmak, düşmanı bölmek, gümrük geliri ve bulunmayan mal elde etmek için kullanılan bir diplomasi aracı.",
  sebep:{ b:"İslâm hukukundaki eman ve ahid geleneği ile Akdeniz ticaretinde Latin devletlerinin ağırlığı", t:"1352" },
  sonuc:{ b:"Ceneviz'den İngiltere'ye kadar ahidnâmelerle kurulan kapitülasyon düzeni", t:"1580" },
  bag:"Önemi: TDV imtiyâzât maddesinin Osmanlı bölümüne göre XVIII. yüzyıla kadar bütün kapitülasyonlar padişahın tek taraflı bağışıydı; onu veren padişahın şahsına bağlıydı, halefi yenilemezse düşerdi ve karşılıklı beklentiler gerçekleşmezse ilga edilebilirdi. Yani verildikleri çağda Osmanlı'nın elinde bir koz, sonraki yüzyıllarda ise Avrupa devletlerinin elinde bir kaldıraç oldular; dönüşüm, Osmanlı'nın 1683'ten sonra diplomatik desteğe muhtaç olmasıyla başladı.",
  surec:"Hukukî çerçeve. İslâm hukukunda gayrimüslim tüccara (harbî) tanınan can ve mal güvenliği, ibadet serbestliği ve kendi aralarındaki davalarda kendi konsolosunca yargılanma hakkı eman ve ahid kavramlarına dayanıyordu. Osmanlılar yeni bir kapitülasyon düşündüklerinde şeyhülislâmdan fetva alır, Hanefî esaslarına uyardı. Emanın en önemli şartı, başvuran devletin dostluk ve sadakat vaat etmesiydi; ahidnâmelerin ilk satırı hep bunu söylerdi. Belge bir berat biçiminde düzenlenir, şartları kadı ve beylerbeyilere fermanla bildirilirdi.\n\nPADİŞAH neyi gözetirdi? TDV'ye göre sultan bir ahidnâme verirken şunları hesaba katardı: fıkıh ilkeleri · talep eden devletten siyasî beklentiler · iktisadî ve malî çıkarlar · Hıristiyan dünyasında müttefik edinmek · bulunması güç ham madde ve mamul eşyanın sağlanması · gümrük gelirinin artması ve hazineye sağlam nakit girmesi.\n\nORHAN Gazi (1352). Osmanlılar Rumeli'ye ilk geçtiklerinde Venedik'le savaşan Cenevizlilerle dostane ilişki içindeydi ve onlara ilk Osmanlı kapitülasyonunu verdiler (metni kayıp; 1387 yenilemesi elde). Cenevizlilerin Boğaz'daki Venedik-Bizans ittifakına karşı Osmanlı'ya muhtaç olduğu bir anda verilen bu imtiyaz, karşılığında Osmanlı kuvvetlerinin Rumeli'ye geçişini kolaylaştıran bir ittifakın parçasıydı (ayrıntı: 1352 Ceneviz kartı).\n\nYILDIRIM Bayezid ve fetret. Bayezid, Anadolu beyliklerinden devraldığı Venedik imtiyazlarını onayladı ve bütün ülkesine yaydı; ama Venedik'e hububat ihracını yasaklamayı ya da serbest bırakmayı diplomatik bir koz olarak kullandı. Ankara'dan sonra taht mücadelesindeki şehzadeler Venedik'le uzlaşmayı zorunlu gördü; Süleyman Çelebi 1403'te Venedik, Bizans, Ceneviz ve Rodos ittifakına önemli imtiyazlar verdi.\n\nFÂTİH VE II. Bayezid. Fâtih, İtalyan kolonilerini haraçgüzâr statüsüne indirme siyaseti güttü; gümrük resmini kolayca %2'den %4'e, saltanatının sonunda %5'e çıkardı, çünkü ilk ahidnâmeler oran belirtmeyip 'âdet ve kanun üzre' diyordu. 1463-1479 savaşı Venedik ticaretine darbe vurdu ama kesmedi; barıştan sonra Venedik Kefe ve Trabzon'da da ticaret imtiyazı aldı.\n\nYAVUZ ve Kanunî. Suriye ve Mısır'ın fethiyle kapitülasyonların değeri çok arttı: Yavuz 1517'de Memlüklerin Venedik'e verdiği kapitülasyonları yeniledi; Kanunî Venedik ahidnâmesini 1521'de yeniledi, 1540'ta genişletip Arap topraklarını ve Bosna'yı dahil etti (Kefe ve Karadeniz'i çıkardı). TDV'ye göre 'Kanunî dönemine atfedilen' Fransız kapitülasyonu aslında Memlük kapitülasyonlarının yenilenmiş şeklidir; 1536'da Fransız elçisi Jean de la Forest ile İbrâhim Paşa arasında kaleme alınan metin İbrâhim Paşa'nın idamı yüzünden padişahça tasdik edilmemiş bir taslak olarak kaldı. Fransa'ya verilen ilk gerçek genel kapitülasyon II. Selim döneminde, 18 Ekim 1569 tarihlidir — Kıbrıs seferi öncesinde Fransa ile iyi ilişki gerektiği için.\n\nIII. Murad ve İngiltere (1580). İngilizlerin kapitülasyon başvurusu İspanya'ya karşı siyasî hesaplarla desteklendi; iktisadî gerekçe İngiliz kumaşlarının görece ucuzluğu ve silah yapımında kullanılan kalay ile çeliğin temin edilmesiydi. Bazı devlet adamları İspanya'ya karşı İngiliz dostluğunun önemini vurguladı ve Fransız kapitülasyonu esas alınarak 1580'de İngiltere'ye de benzer kapitülasyon verildi.",
  hukumler:[
    "Can ve mal güvenliği; inancına uygun ibadet, cenaze ve kıyafet serbestliği.",
    "Konsolos (balyoz) bulundurma; kendi aralarındaki davalarda konsolosunca yargılanma (Müslümanla davalar Osmanlı mahkemesinde, tercüman hazır olmak şartıyla; 4000 akçeyi aşan davalar Divân-ı Hümâyun'da).",
    "Denizde serbest seyir, Osmanlı limanlarında demirleme ve su alma, kazaya uğrayan gemi ve yükün korunması, korsan zararının tazmini.",
    "Serbest dolaşım ve alışveriş; ölen tüccarın malının vârislerine ya da konsolosa teslimi.",
    "Gümrük: XV-XVI. yüzyılda genel oran %5; zamanla yabancı tüccar %3 sabit resim ve öteki resimlerden muafiyet elde etti.",
    "Ahidnâme padişahın şahsına bağlıydı, her cülusta yenilenmesi gerekiyordu; karşılıklı yükümlülükler yerine gelmezse ilga edilebilirdi.",
    "OSMANLI LEHİNE YANI: Hıristiyan dünyasında müttefik (Ceneviz-Venedik'e karşı, Fransa-Habsburg'a karşı, İngiltere-İspanya'ya karşı) · gümrük geliri ve hazineye nakit · bulunması güç mal (İngiliz kalayı ve çeliği, kumaş) · hububat ihracını açıp kapayarak diplomatik baskı · imtiyazı geri alma yetkisinin padişahta kalması."
  ],
  metin:"Dönüşüm sonradan geldi. XVII. yüzyılda Batılı devletler kendi konsolosluk anlayışlarını ahidnâmelere sokmaya çalıştı; 'en imtiyazlı millet' maddesi Avrupa devletleri arasındaki rekabetten doğdu (İngiltere 1601). 1683'ten sonra Osmanlı Avrupa'da diplomatik desteğe muhtaç olunca yeni imtiyazlar siyasî yardımın karşılığı olarak verilmeye başlandı; 1740'ta Fransız kapitülasyonları süreklilik kazandı (bk. 1740 kartı). Uzun vadeli ekonomik sonuçlar ekokuma_ekonomi'deki kapitülasyon zinciri kartında anlatılır.",
  kesinlik:"kesin",
  zincir:[],
  olay:["1352-01-01|Ceneviz","1536-02-18|kapitülasyon","1580-01-01|İngiltere"],
  kaynak:"TDV: imtiyazat — Halil İnalcık'ın 'Osmanlı Dönemi' bölümü (kapitülasyonların karakteri, eman şartı, fetva, padişahın gözettiği hususlar, konsolos ve yargı, deniz hukuku, gümrük oranları, 1352 Ceneviz, Yıldırım Bayezid ve hububat, 1403, Fâtih'in haraçgüzâr siyaseti ve gümrük artışları, 1479 sonrası Kefe-Trabzon imtiyazı, 1517, 1521, 1540, 1536 taslağı, 18 Ekim 1569, 1580 İngiliz kapitülasyonunun siyasî ve iktisadî gerekçeleri, 1601, 1683 sonrası dönüşüm) · ilgili kartlar: antlasma4-ceneviz-1352, antlasma4-fransa-1553, antlasma4-ingiltere-1580, antlasma4-fransa-kapitulasyon-1740, ekokuma_ekonomi kapitülasyon zinciri",
  ic_not:"🔴 KAYNAK ÇELİŞKİLERİ, bildirildi: ① çekirdek 1536-02-18 maddesi 'Fransa'ya ilk kapsamlı kapitülasyonlar' diyor; İnalcık bu metni tasdik edilmemiş TASLAK sayıyor, ilk gerçek Fransız kapitülasyonu 18 Ekim 1569. TDV fransa maddesi ise '1536 ahidnâmesi' ifadesini kullanıyor (antlasma4-fransa-1553 kartında da not var). ② İnalcık 1479 Venedik antlaşmasını '4 Rebîülâhir 884 (25 Haziran 1479)' diye veriyor; TDV mehmed-ii '2 Zilkade 883 / 25 Ocak 1479' (çekirdek madde ve antlasma4-istanbul-venedik-1479 kartı Ocak'ı izliyor). ③ 1503: İnalcık '24 Mart 1503', TDV bayezid-ii 14 Aralık 1502 imza / 20 Mayıs 1503 onay. ④ 1540: İnalcık '2 Ekim', TDV anabolu '3 Ekim'. Hüküm verilmedi. Sonuç tarihi 1580 bir kapanış değil, sorunun kapsadığı dönemin sınırı. | K6 kısmî teyit (çift teyit DEĞİL): kart tek yazarlı (İnalcık, TDV imtiyazat). Bağımsız okunan: Belleten (TTK) Türk-Fransız konsolos arzları makalesi (belleten.gov.tr/tam-metin/2514, s.513): 1536 metni arşivde yok, Matuz geçerliliği şüpheli bulur, bazı kaynaklara göre Fransa'ya ilk kapitülasyon 1569 (II. Selim). Wright-MacKay, Studi Veneziani LIII (2007) 261-277: Venedik antlaşması 25 Ocak 1478/9 (İnalcık 25 Haziran desteklenmez). FARK: 18 Ekim 1569, gümrük oranları, 1352, 1403, 1517-1540, 1580 okunmadı. | K6 kısmî teyit (çift teyit DEĞİL): TDV imtiyazat (İnalcık) 17 Aralık 1521, 2 Ekim 1540, 18 Ekim 1569; FARK/teyitsiz: kartın kendi kaynağı olduğundan bağımsız ikinci tanık sayılmadı, bağımsız akademik tam metin okunmadı | K6 kısmî teyit (çift teyit DEĞİL): Turan, Venedikte Türk Ticaret Merkezi, Belleten (TTK): 8 Eylül 1517 Kahire fermanı, 17 Aralık 1521 ve 2 Ekim 1540 Venedik ahidnâmeleri; Testa c.1: Fransaya 18 Ekim 1569 ahidnâmesi; Mercan 2021: 1351-52 Ceneviz. FARK: Testa 1535i karşılıklı antlaşma sayar (kart: onaylanmamış taslak). Gümrük %2-%5 ve 1683 sonrası yorumu doğrulanmadı. || 18.12 TEYİT2-3 [kismi]: Uyuşan: Cenevizlilerin Orhan Gazi'den itibaren ticari imtiyaz aldığı, I. Murad'ın 1387'de aynen onayladığı; Süleyman Çelebi'nin 1403 antlaşmasıyla Bizans, Rodos Şövalyeleri, Venedik, Cenova ve Sırp Despotu'na geniş imtiyaz verdiği; gümrük oranının Fatih'e kadar %2 olup Fatih'in %4'e, saltanatının sonunda %5'e çıkardığı (dn.3); İslam hükümdarı ahidnamelerinin tek taraflı, şahsı adına ve yalnız saltanatı boyunca geçerli olup halef tarafından yenilendiği (dn.1). GERİLİM: aynı makale Selçuklu ve beylik dönemi ahidnamelerinin çoğunlukla mütekabiliyet ilkesine göre düzenlendiğini, I. Mehmed 1419 ahidnamesinde ve sonrasında da karşılıklı taahhüt bulunduğunu yazar (dn.29); kartın 'XVIII. yüzyıla kadar bütün kapitülasyonlar tek taraflı bağıştı' genellemesi yalnız TDV imtiyazat'a dayanıyor, kartta çelişki ic_not'ta iki kaynağıyla beyan edilmeli. 1352 tarihi ve 1352 metninin kayıp olduğu bilgisi Delilbaşı'nda yok (başka makalelerde 1352 görüldü ama okunmadı); Yavuz 1517 ve Kanuni 1521/1540 ahidnameleri bu kaynakta okunmadı. [k2: M. Delilbaşı, «Ortaçağ'da Türk Hükümdarları Tarafından Batılılara Ahidnamelerle Verilen İmtiyazlara Genel Bir Bakış», Belleten 47/185 (1983) s.95-104, belleten.gov.tr/eng/full-text/1777/tur (tam metin okundu)] || 23.12 HAVVA teyit: TEK CİDDİ KAYNAK ile teyit edilemedi — kartın gövdesi tek kaynağa (TDV imtiyâzât, İnalcık) dayanır, TDV kullanılmadı; bağımsız ikinci kaynak olarak daha önce okunan Delilbaşı, Belleten 47/185 (1983) s. 95-104 kartın 'XVIII. yüzyıla kadar bütün kapitülasyonlar tek taraflı bağıştı' genellemesiyle gerilim taşıyor (Selçuklu/beylik ve I. Mehmed 1419 ahidnamelerinde karşılıklılık). Bütün stratejik iddiaları (1352-1580) tek akademik metinde bulan açık tam metin bu turda bulunamadı. [eski kural: gizli] Kart yayın adayı değil. → yayin_adayi:true (23.12 yeniden değerlendirme). || 23.12 HAVVA yeniden değerlendirme: önceki gizleme 'TDV kullanma' talimatı hatasıydı; TEK CİDDİ KAYNAK (Emre kararı 22.12.2026): TDV imtiyâzât (Halil İnalcık, Osmanlı Dönemi bölümü; gövde okundu). 'XVIII. yüzyıla kadar tek taraflı bağış' genellemesi ile Delilbaşı, Belleten 47/185 (1983) arasındaki gerilim kartın yan ayrıntısıdır (merkez iddia: kapitülasyonların stratejik gerekçeleri ve 1352-1580 zinciri) ve ic_not'ta beyanlıdır; kaynakla açık çelişki yok.", yayin_adayi:true },

// ── KASR-I ŞİRİN NİÇİN BU KADAR KALICI OLDU? ───────────────────────────────
{ id:"antlasma4-kasrisirin-dayanak-sayimi", tur:"sebep-sonuc",
  baslik:"Kasr-ı Şirin niçin hep geri dönülen antlaşma oldu? Ona dayanan barışlar",
  kisa:"1639'dan sonra Osmanlı ile İran en az beş kez savaştı; aradaki kazançlar ya kısa sürede geri kaybedildi ya da barış masasında bırakıldı ve taraflar dört kez açıkça 1639 çizgisine döndü. Soru şu: madem sonunda aynı çizgiye dönülüyordu, niçin savaşıldı?",
  sebep:{ b:"1639 Kasr-ı Şirin (Zühâb) Antlaşması: Irâk-ı Arab Osmanlı'da, güneyde Şattülarap sınır", t:"1639-05-17" },
  sonuc:{ b:"Kerden Antlaşması: 1639 sınırının yeniden tanınması ('İkinci Kasr-ı Şirin')", t:"1746-09-04" },
  bag:"Önemi: 1639 çizgisi, Osmanlı-İran ilişkilerinin 'normal hâli' oldu: her iki taraf da bir zayıflık anında onu aşmayı denedi, ama aşılan toprak hiçbir zaman kalıcı olarak elde tutulamadı. Böylece antlaşma bir yenilginin değil, iki tarafın da taşıyabileceği bir dengenin kaydı hâline geldi. Hat, ancak XIX-XX. yüzyıl komisyonları ve 1932 Türkiye-İran Sınır Antlaşması'yla ölçülmüş bir sınıra dönüştü.",
  surec:"1639 ne kurdu? TDV iran maddesine göre Zühâb'da yapılan barış Irâk-ı Arab'ı Osmanlı'ya bıraktı ve güneyde sınırı Şattülarap yaptı; yetmiş beş yıldan fazla süren bir barış açtı ve karşılıklı ticaret yasaklarını kaldırarak eski yolları canlandırdı. XVI. yüzyıldan beri iki devletin savaşlarının esas sebeplerinden biri milletlerarası ticaret yollarının kontrolüydü; barış bu kavgayı ticarete çevirdi.\n\nNİÇİN yine savaşıldı? Okunan kaynaklarda her savaşın sebebi karşı tarafın bir zayıflık anıdır; hiçbiri 1639 çizgisinin kendisine itiraz değildir:\n· 1722 sonrası — Afgan istilasıyla Safevî Devleti çöktü, Rusya Hazar kıyılarına indi; Osmanlı Kafkasya ve Batı İran'a girdi (TDV iran). Kazançlar 1730-1735'te Nâdir'e geri kaybedildi.\n· 1733-1746 — Nâdir, Osmanlı'dan Caferîliğin beşinci mezhep olarak tanınmasını ve sonra Musul ile Basra'yı istedi; Bağdat'ı kuşattı, Kerkük'ü aldı ama tutamadı (TDV mahmud-i).\n· 1775 — Zend Kerim Han, 1774 Küçük Kaynarca yenilgisiyle zayıflayan Osmanlı'ya savaş açıp Basra'yı aldı; 1779'da ölümünden sonra İran'daki kargaşada Osmanlı Basra'yı geri aldı (Efe-Kızıl).\n· 1821-1823 — 1813 Gülistan Antlaşması'yla Kafkasya'da Rusya'ya toprak kaybeden İran, kaybını Osmanlı'dan toprak alarak telafi etmeye çalıştı; ordusundaki kolera salgını yüzünden barış istedi (Efe-Kızıl).\n⇒ Savaşlar sınırı değil, o anki güç boşluğunu hedefliyordu; boşluk kapanınca taraflar yine 1639'a döndü.",
  hukumler:[
    "1732 AHMED PAŞA ANTLAŞMASI — kuzeyde Aras sınır kabul edildi, güneyde Kasr-ı Şirin sınırı DEĞİŞTİRİLMEDİ (Efe-Kızıl).",
    "1736 İSTANBUL (NÂDİR ŞAH) — anlaşma zemini 1639 Kasr-ı Şirin şartlarıydı (TDV mahmud-i).",
    "1746 KERDEN — esas maddesi, 1639 antlaşmasının sınırlara dair şartlarının iki tarafça yeniden tanınması (TDV iran); makalede 'İkinci Kasr-ı Şirin Antlaşması' olarak da anılır ve 1775'e kadar sürecek bir barış açtı.",
    "1823 I. ERZURUM — İran işgal ettiği yerlerden çekildi; 1639 Kasr-ı Şirin ve 1746 Kerden sınırlarına dönüldü (Efe-Kızıl, Uluerler 2009'a dayanarak).",
    "1847 II. ERZURUM — sınır meselelerini yine 1639'u temel alarak çözmeye çalıştı (ekokuma_kasrisirin kalıcılık kartının Sabri Ateş'e dayanan aktarımı); Zohab'ın batısı Osmanlı'da, doğusu İran'da kaldı ve bir sınır komisyonu kuruldu (Efe-Kızıl).",
    "SAYIM: okunan kaynaklarda 1639'u AÇIKÇA esas alan ya da ona dönen dört barış (1732 güney kesimi · 1736 · 1746 · 1823) ve onu temel alan bir düzenleme (1847) var. 1913 İstanbul protokolü bu zincirin doğrudan 1639'a değil, '1848 statükosuna' dayandı (Efe-Kızıl)."
  ],
  metin:"Sınırın kâğıttan araziye inmesi çok daha uzun sürdü. 1847'de kurulan dört devletli komisyon Ocak 1850'de çalışmaya başladı, 1852'de Osmanlı'nın çekilmesiyle durdu. 3 Ağustos 1869 antlaşması sorunlu bölgeleri komisyonun incelediği hâlde bıraktı. 17 Kasım 1913'te Sadrazam Said Halim Paşa, İngiliz, İran ve Rus elçileriyle 1848 statükosunu esas alan bir protokol imzaladı; komisyon I. Dünya Savaşı yüzünden dağıldı. Cumhuriyet döneminde 23 Ocak 1932 Türkiye-İran Sınır Antlaşması hattı ayrıntılı biçimde çizdi (Ağrı Dağı'nın tamamı Türkiye'ye, Kotur İran'a) ve 27 Mayıs 1937 anlaşmasıyla son biçimini aldı. 1639'un hangi hattı ne kadar kesin çizdiği ise tartışmalıdır; bu tartışma ekokuma_kasrisirin'deki tarih yazımı kartında anlatılır.",
  kesinlik:"kesin",
  zincir:[],
  olay:["1746-09-04|Kerden","1639-05-17|Kasr-ı Şirin","1847-05-31|Erzurum"],
  kaynak:"TDV: iran (1639 Zühâb barışı, Şattülarap, 75 yıllık barış, ticaret yasaklarının kalkması, ticaret yollarının savaş sebebi olması, 1722 sonrası, Kerden'in esas maddesi) · TDV: mahmud-i--osmanli (1736 anlaşma zemini, Nâdir'in talepleri, 1743 Kerkük) · Haydar Efe – Murat Kızıl, 'Sınır Kavramı ve Tarihsel Süreç İçinde Türkiye-İran Sınırının Oluşumu ve Önemi', Erzincan Üniv. SBE Dergisi X-I (2017) — hakemli (1732 güney kesimi, 'İkinci Kasr-ı Şirin', 1775 Zend savaşı, 1821-1823 ve I. Erzurum, 1847, komisyonlar, 1869, 1913 protokolü, 1932 ve 1937) · ayrıca bk. ekokuma_kasrisirin kartları (kalıcılık, tarih yazımı) ve antlasma4 kartları (1732, 1736, 1746, 1847)",
  ic_not:"Mevcut ekokuma_kasrisirin 'sebep-sonuc-kasrisirin-kalicilik' kartı ile kısmen örtüşür; bu kart H-0018'in iki sorusunu (savaşların niçini ve dayanan barışların sayımı) ekler. 🔴 GÜN FARKLARI (makale–TDV): Kerden makalede '14 Eylül 1746', TDV '17 Şâban 1159 / 4 Eylül 1746' [TDV: mahmud-i--osmanli]; Ahmed Paşa makalede '16 Ocak 1732', TDV 10 veya 8 Ocak. Kart TDV'yi izledi. 'En az beş kez savaştı' sayımı: 1723-27 · 1730-36 · 1743-46 · 1775-79 · 1821-23 (okunan kaynaklardaki savaşlar). 1727 Hemedan barışı 1639'a dönmedi, büyük kazanç verdi; 1775-79 savaşının barışla mı Kerim Han'ın ölümüyle mi bittiği okunan kaynakta açık değil. | K6 kısmî teyit (çift teyit DEĞİL): Soofzadeh, SUTAD 2017 (42): 437-449 tam metin, kartın iki kaynağından (TDV, Efe-Kızıl) bağımsız: Kasr-ı Şirin 17 Mayıs 1639, Kerden'in 1639 şartlarını kabulü, I. Erzurum 1823 (sınırlar Kerden/Kasr-ı Şirin esaslı) ve II. Erzurum (1847) uyuşuyor. FARK: Soofzadeh Kerden için 14 Eylül 1746 yazar (kart TDV'den 4 Eylül); İstanbul Protokolü 4 Kasım 1913 (kart 17 Kasım). 1732, 1736, 1775, 1821-23 savaş ve sayım ikinci kaynakta okunmadı. | K6 kısmî teyit (çift teyit DEĞİL): yalnız Kerden günü: FSM İlmî Araştırmalar 16 (2020) ve Öztürkci, Akademik Tarih ve Düşünce Dergisi 8/1 tam metin okundu, ikisi 4 Eylül 1746 der (TDV ile uyumlu); FARK: Soofzadeh 2017 ve Efe-Kızıl 2017 14 Eylül der, 2-2 sürüyor; kartın sayım ve öteki iddiaları bu okumada yok | K6 kısmî teyit (çift teyit DEĞİL): Salehi, Tarikh-e Islam va Iran (Alzahra) 33/59 (1402) ve Abedini, Tarikh-e Iran 60/5 (1388), Farsça tam metin: Zühâb sonraki antlaşmaların temeli; Kerdan (1159 h.) ve 1238 h. I. Erzurum onun sınırlarına atıf yapar, II. Erzurum görüşmelerinde de esas alındı. FARK: 1732 ve 1736 halkaları, 17 Mayıs 1639 ve 4 Eylül 1746 günleri bu metinlerde doğrulanmadı. || 18.12 TEYİT2-3 [okunmadi]: Bu turda yeni metin okunmadı: DergiPark 3551357 (Kurtaran, Nadir Şah-I. Mahmud Düellosu) arama özetinde göründü ama açılmadı. Önceki turdan kalan durum geçerli ve not edilmeli: Kerden günü kaynaklarda 4 Eylül 1746 (TDV, FSM İlmî Araştırmalar 16/2020, Öztürkci) ile 14 Eylül 1746 (Soofzadeh SUTAD 2017, Efe-Kızıl 2017, CNN Türk özeti) olarak ikiye bölünüyor, 2-2 eşit; kart TDV'yi (4 Eylül) izliyor; 'en az beş savaş' sayımı ve 1732/1736 ikinci kaynakta teyitsiz. [k2: yok (bu turda yeni tam metin okunmadı)]" },

];
