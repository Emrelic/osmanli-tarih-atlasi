// ============================================================================
// EK OKUMA — OSMANLI ÇEKİRDEĞİ C1 (1566-1699: Tebriz 1585/1603, Belgrad 1688) (14 Aralık 2026)
// AD ALANI: yalnız window.EKOKUMA_D1_OSM_C1. index.html / js/app.js / başka dosyaya DOKUNULMADI;
//   yükleyici satırı KASA'ya borçtur.
// KAPSAM: koordinatör 14 Aralık'ta kapsamı 1566-1699'a daralttı (1566 öncesi Mac'te TDV'den yazılıyor); 1566 öncesi için
//   toplanan malzemeden (Bayezid II/Cem 1481, Modon-Koron 1500, Szapolyai-Ferdinand 1526, Estergon 1543) KART YAZILMADI.
// KAYNAK DURUMU: TDV (islamansiklopedisi.org.tr) bu makineden okunmadı (bot kontrolü; UA/başlık taklidi yapılmadı) — TDV OKUNMADI
//   (Mac'te doğrulanacak). AÇILIP OKUNAN (PDF → pdftotext; PDF'ler Documents\atlas-kaynaklar\d1-osmanli-b-1212\c1\ altında, repoda YOK;
//   metin katmanı bazı Türkçe harfleri düşürüyor, sayı/tarihler okundu):
//   (1) E. Özçelik, 'Acem Serhaddinde Cafer Paşalar: Tebriz ve Şirvan Eyaletlerinin Muhafazası (1583-1591)', FSMİAD 18 (Güz 2021),
//       s. 139-194 (dergipark.org.tr/tr/download/article-file/2164129).
//   (2) D. Adlığ, 'Tebriz'in Stratejik Rolü Bağlamında Osmanlı-İran (Safevî) Rekabeti', Şarkiyat İlmî Araştırmalar Dergisi 18/1
//       (Haziran 2026), s. 94-103 (DOI 10.26791/sarkiat.1858061; dergipark.org.tr/tr/download/article-file/5578486).
//   (3) C. Aydoğmuşoğlu, 'İskender Bey Münşî'ye Göre Safevî Hükümdarı Şah I. Abbas'ın Revan (Erivan) Seferi (1603/1604)', OTAM 40
//       (Güz 2016), s. 63-70 (dergipark.org.tr/tr/download/article-file/2160293).
//   (4) S. Çolak, 'Zülfikâr Paşa'nın Mükâleme Takrîrine Göre Osmanlı Elçilik Heyetinin Komorn ve Pottendorf'ta Hapsedilmesi ve
//       İstanbul'a Dönme Çabaları', Belleten 70/258 (Ağustos 2006), s. 589-618 (belleten.gov.tr/tam-metin-pdf/3462/tur).
// MÜKERRER ÖNLEME: ekokuma*.js ve origin/ek-okuma-* dallarındaki olay alanları tarandı; Tebriz 1585, Tebriz 1603 ve Belgrad 1688 için
//   kart YOKTU (Tebriz için yalnız 1514 ve 1501 kartları var). Buradakiler yeni açılar.
// BORÇ (kart YAZILMADI): (a) TDV hiçbir maddede okunamadı. (b) 1607 Şirvan'ın kaybı (önem 4): aranmadı/açılmadı; Özçelik 1591'de biter,
//   Adlığ yalnız Tebriz'i anar. (c) Belgrad 1688'in kendisi (kuşatma günleri, kayıplar): hakemli tam metin BULUNAMADI (aramada yalnız
//   Vikipedi aynaları ve ceeol'daki gravür makalesi çıktı; açılmadı) — kart yalnız Çolak'ın elçilik hikâyesinden. (d) Adlığ'ın dayandığı
//   Sarıçiçek (SAVSAD 34/2, 2024), Zeyrek 2001, Kütükoğlu 1962/1993, Vefâyî yazması OKUNMADI. (e) Lepanto 1571, Girit, Karlofça zaten
//   kartlı; yeni açı için ayrıca tarama yapılmadı. (f) Cem/Bayezid 1481, Modon 1500, Zapolya 1526, Estergon 1543 için makaleler
//   (Uzunçarşılı Belleten 39/155; Çolak-Kesici TJH 88; Esin Erdem 1/3; Barta Történelmi Szemle 1977/1; İpçioğlu OA 10) okundu ama kapsam
//   dışı kaldığı için kart yazılmadı — PDF/metinler c1\ altındadır, Mac'te isteyen oturum kullanabilir.
// ÇELİŞKİ/ATLAS DÜZELTME ADAYLARI (ayrıntı kartların ic_not'unda): (1) 1585-09-25 Tebriz: Özçelik s. 169 'Ağustos 1585' der, Adlığ Safevî
//   ordusunun 21 Eylül 1585'te bozguna uğratıldığını yazar (atlas Eylül'e uyar). (2) 1603-10-21: Aydoğmuşoğlu Tebriz'in düşüşünü
//   29 Ekim 1603 verir (Kütükoğlu'na dayanarak); atlas günü 21 Ekim kaynaksız. (3) 1688-09-06 Belgrad: Çolak düşüş gününü vermez,
//   yalnız 8 Eylül'de şehrin teslim olmuş olduğunu yazar (atlasla çelişmez).
// ============================================================================
window.EKOKUMA_D1_OSM_C1 = [

// ── a) 1585 · TEBRİZ'İN FETHİ VE MUHAFAZASI ─────────────────────────────────

{ id:"tartisma-tebriz-1585-muhafiz-sayisi-3500-mu-12000-mi", tur:"tartisma",
  baslik:"Tebriz'i kimler tuttu? 3.500 asker mi, 12.000 mi?",
  olay:["1585-09-25|Tebriz'in fethi"],
  kisa:"Osman Paşa'nın ölümü ve ordunun çekilmesinden sonra Tebriz'de bırakılan asker sayısı iki makalede 3.500 ile 12.000 arasında değişir; ikincisi birincisine dayandığını söyler.",
  metin:"Özçelik, ordu Cığalazâde Sinan Paşa komutasında çekilirken Hadım Cafer Paşa'ya şehirde 3.500 asker, birkaç yüz darbzen ve kul ulufesi için akçe bırakıldığını yazar; kuşatma günlüğü tutan Vefâyî'nin kalede 3.500 tecrübeli asker saymasını öteki kaynaklardan daha doğru bulur. Adlığ ise Cafer Paşa'nın emrine 12.000 asker bırakıldığını söyler ve bu bilgiyi Özçelik'in aynı sayfalarına bağlar. Özçelik'in makalesinde 12.000 rakamı geçmez; iki yazar aynı olguda uyuşmuyor.",
  kesinlik:"tartismali",
  kaynak:"OKUNAN: Emirhan Özçelik, «Acem Serhaddinde Cafer Paşalar: Tebriz ve Şirvan Eyaletlerinin Muhafazası (1583-1591)», FSMİAD 18 (Güz 2021), s. 170-171 ve dn. 109 (dergipark.org.tr/tr/download/article-file/2164129) — tam metin. Davut Adlığ, «Tebriz'in Stratejik Rolü Bağlamında Osmanlı-İran (Safevî) Rekabeti», Şarkiyat İlmî Araştırmalar Dergisi 18/1 (Haziran 2026), s. 100 (DOI 10.26791/sarkiat.1858061; dergipark.org.tr/tr/download/article-file/5578486) — tam metin. Vefâyî (yazma, vr. 15b-16b, 27b), Kütükoğlu 1962/1993 ve Jorga yalnız dipnotlardan: OKUNMADI, dipnottan. TDV OKUNMADI (Mac'te doğrulanacak).",
  ic_not:"ÇELİŞKİ (iki kaynak): Özçelik s. 170 → 3.500 asker + birkaç yüz darbzen (dn. 109: Vefâyî 'hepsi tecrübeli 3.500 asker' der ve Özçelik bunu 'diğer kaynaklara kıyasla daha doğru' bulur; 'diğer kaynaklar'ın rakamı makalede verilmez). Adlığ s. 100 → 12.000 asker (atıf: Özçelik 2021, s. 170-190 ve Jorga 2005, III, s. 212-213). Özçelik s. 175'te Serdar Ferhad Paşa'nın Eylül 1586'da 6.000 muhafız ve 224 yük akçe tahsis ettiğini yazar; Adlığ'ın rakamının bir takviye ya da başka kaynakla karışmış olması mümkündür ama doğrulanmadı. Hakemli karar için üçüncü bağımsız kaynak gerekir (Kütükoğlu 1962, s. 160-165; Vefâyî yazması) — bu turda okunmadı; kart iki sayıyı da yazar. Her iki makale de Osmanlı kaynaklıdır; Safevî tarafı (İskender Bey Münşî, Minadoi) doğrudan okunmadı. Çelişki: Sarıçiçek (SAVSAD 34/2, 2024) Cafer Paşa'nın emrine 12.000 kişilik garnizon bırakıldığını Oruç Bey'e (Bayat 2014, s. 155) dayanarak yazar; Özçelik (FSMİAD 18) Vefâyî'ye dayanıp 3.500 asker yazar. Bu sayı çatışması ikinci bir bağımsız kaynakla (Kütükoğlu 1962 ya da Safevî tarafı) çözülmedi; iki değer kartta kalmalı.",
  yayin_adayi:false },

{ id:"savas-hikayesi-tebriz-1585-86-hadim-cafer-pasa-kusatma", tur:"savas-hikayesi",
  baslik:"Tebriz'de on-on bir ay: Özçelik'e göre kayda değer tecrübesi olmayan bir paşanın kuşatması",
  olay:["1585-09-25|Tebriz'in fethi"],
  kisa:"Ordu çekilince Tebriz'de kalan Hadım Cafer Paşa, Kasım 1585'ten Eylül 1586'ya kadar süren (kaynaklara göre yaklaşık 10-11 ay) Safevî kuşatmasına dayandı; vaat edilen yardım şehre hiç ulaşmadı.",
  metin:"Özçelik'e göre Cafer Paşa kayda değer askerî tecrübesi olmayan biriydi; ordunun çekildiği günün ertesinde kapıkulları şehir kapılarını kapatıp garnizonun kaçmasını önledi. Kasım 1585'te Safevî ordusu şehri sarınca Osmanlı birlikleri kaleye çekildi; paşa kararları sipahiler ağası ve yeniçeri ağasının tecrübesine güvenerek aldı, ani çıkışlarla düşman metrislerine zayiat verdi. Sinan Paşa 90 güne kadar takviye sözü vermişti, Ağustos 1586'da yardıma gitmesi emredilse de şehre destek gönderilmedi; Hamza Mirza ağustos ortasındaki genel saldırılardan sonuç alamayıp Eylül 1586'da çekildi. Serdar Ferhad Paşa kuşatma bittikten sonra Tebriz'e vardı.",
  kesinlik:"tartismali",
  kaynak:"OKUNAN: Emirhan Özçelik, «Acem Serhaddinde Cafer Paşalar: Tebriz ve Şirvan Eyaletlerinin Muhafazası (1583-1591)», FSMİAD 18 (Güz 2021), s. 170-175 (dergipark.org.tr/tr/download/article-file/2164129) — tam metin. Şeyh Vefâyî Mehmed (Tevârîh-i Gazavât-ı Sultan Murad-ı Sâlis, yazma), Âlî, Minadoi, Eskandar Beg, Selânikî, BOA MD 59/61 yalnız dipnotlardan: OKUNMADI, dipnottan. TDV OKUNMADI (Mac'te doğrulanacak).",
  ic_not:"Kaynak tek makaledir; ayrıntıların çoğu Özçelik'te Vefâyî'nin kuşatma günlüğüne (vr. 17a-24a, 82a-168b) dayanır — yazar o yazmayı tek tek kullanır, ben okumadım. İÇ TUTARSIZLIK: Özçelik s. 171'de 'on bir ay', aynı sayfada 'yaklaşık on ay' der; Kasım 1585-Eylül 1586 aralığı yaklaşık on aydır, kart 'on ay' yazar. Özçelik s. 172'deki 'Şubat 1596' tarihi baskı hatasıdır (bağlam 1586; s. 173'te 'Mart 1586'). Safevî tarafı doğrudan okunmadı; kart Osmanlı tarafının anlatısıdır. Atlas 1585-09-25 'Tebriz'in fethi' maddesinin sonrasını anlatır; çelişki yok. Kısmî çift teyit: Sarıçiçek (SAVSAD 34/2, 2024) Safevîlerin Kasım 1585'te şehri sarmasını (12 Zilkade 993 = 5 Kasım 1585), Hamza Mirza'nın genel saldırılarındaki başarısızlığını ve Ferhad Paşa'nın Safevîler çekildikten sonra Tebriz'e varmasını doğrular. Ayrılık: Sarıçiçek savunma süresini 11 ay, Cafer Paşa'yı gönüllü ve korkusuz diye verir; kartın 'savaş görmemiş paşa' başlığı yalnız Özçelik'e dayanır.",
  yayin_adayi:false },

{ id:"kimdir-uc-cafer-pasa-tebriz-muhafizi-hadim-cafer-1583-1591", tur:"kimdir",
  baslik:"Üç Cafer Paşa: Tebriz'i koruyan kimdi?",
  olay:["1585-09-25|Tebriz'in fethi"],
  kisa:"Acem seferlerinde aynı yıllarda üç ayrı Cafer Paşa görev yaptı; tarihçiler Anadolu Beylerbeyi Cafer Paşa ile Tebriz muhafızı Hadım Cafer Paşa'yı uzun süre aynı kişi sandı.",
  metin:"Özçelik'e göre Anadolu Beylerbeyi Cafer Paşa 1579'da Kars kalesinin iç kalesini onarıp Revan çevresini tahrip etmiş, 1582'de Rumeli'ye geçmiş, Bender'de Kazaklara karşı savaşmış, vezir rütbesiyle İstanbul'da kalıp 1587'de ölmüştür. Şirvan'ı ve Demirkapı'yı koruyan Emektar Cafer Paşa (1583-1588) ile Tebriz muhafızı Hadım Cafer Paşa (1585-1591) ise ayrı kişilerdir; ilki hadım da değildi, çünkü 1573 tarihli bir hükümde oğlu Hacı Mahmud Bey'e ulûfe bağlanmıştır. Özçelik, Kütükoğlu dahil bazı çalışmaların bu paşaları birbirine karıştırdığını yazar.",
  kesinlik:"tartismali",
  kaynak:"OKUNAN: Emirhan Özçelik, «Acem Serhaddinde Cafer Paşalar: Tebriz ve Şirvan Eyaletlerinin Muhafazası (1583-1591)», FSMİAD 18 (Güz 2021), s. 141-144 ve dn. 8-11 (dergipark.org.tr/tr/download/article-file/2164129) — tam metin. Kütükoğlu (s. 34, 49, 160-165), Selânikî, BOA MD 25/321 yalnız dipnotlardan: OKUNMADI, dipnottan. TDV OKUNMADI (Mac'te doğrulanacak).",
  ic_not:"Tek makale; yazarın düzeltmesi (karışıklık iddiası) Kütükoğlu'nun eserindeki sayfalara atıfla yapılır, o sayfalar okunmadı. Adlığ (2026, s. 100) Tebriz muhafızını 'Hadım Cafer Paşa' diye anar, Anadolu Beylerbeyi ile karıştırmaz — Özçelik'in ayrımıyla uyumlu (çift teyit DEĞİL: Adlığ bağımsız araştırma yapmamış, Özçelik'e dayanır). Emektar ve Hadım Cafer Paşa'nın Safevî seferinden önceki görevleri (Garp Ocakları ya da Trablusşam) makalede karışık verilmiştir (s. 143-144); kart bunlara girmez. Atlas 1585 maddesinde muhafızın adı yoktur; bu kart madde metnine eklenebilir.",
  yayin_adayi:false },

{ id:"sebep-sonuc-tebriz-1585-ilk-gunler-teslim-yagma-yasagi-hutbe", tur:"sebep-sonuc",
  baslik:"Tebriz'e girişin ilk günü: teslim heyeti, yağma yasağı, Sünnî hutbe",
  olay:["1585-09-25|Tebriz'in fethi"],
  kisa:"Adlığ'ın derlemesine göre Tebrizliler sokak savaşına hazırlanmıştı, ama müftü başkanlığındaki bir heyet teslim oldu; Osman Paşa yağmayı yasakladı (Sarıçiçek yasağın askerlerce çiğnendiğini ekler), Uzun Hasan Camii'nde Sünnî hutbe okuttu ve ertesi gün kale yapımını emretti.",
  metin:"Adlığ'a göre Tebriz halkı şehri terk etmeyip her sokakta direniş örgütlemişti; ancak Osmanlı ordusu şehir merkezine rahatça ilerleyince müftü Mevlana Muhammed Ali başkanlığında bir heyet Osman Paşa'ya teslim olduklarını bildirip can güvenliği istedi. Paşa teklifi kabul etti, yağmayı yasakladı ve isteyen Tebrizlinin şehirde kalmasına izin verdi. Uzun Hasan Camii'nde Cuma namazını kılıp ehl-i sünnet usulüne göre hutbe okuttu, ertesi gün şehre kale yapılmasını emretti; kale bir ay içinde bitti (Sarıçiçek: 40 günde). Aynı makale, Osmanlı ordusunun yolda Hamza Mirza'nın Safevî ordusunu 21 Eylül 1585'te bozguna uğrattığını yazar.",
  kesinlik:"tartismali",
  kaynak:"OKUNAN: Davut Adlığ, «Tebriz'in Stratejik Rolü Bağlamında Osmanlı-İran (Safevî) Rekabeti», Şarkiyat İlmî Araştırmalar Dergisi 18/1 (Haziran 2026), s. 98-100 (DOI 10.26791/sarkiat.1858061; dergipark.org.tr/tr/download/article-file/5578486) — tam metin. Kütükoğlu 1962, Togan 1979, Sarıçiçek 2024 (SAVSAD 34/2), Zeyrek 2001 yalnız Adlığ'ın atıflarından: OKUNMADI, dipnottan. Emirhan Özçelik, FSMİAD 18 (2021), s. 169: fetih tarihi yalnız 'Ağustos 1585' (dergipark.org.tr/tr/download/article-file/2164129) — tam metin. TDV OKUNMADI (Mac'te doğrulanacak).",
  ic_not:"Adlığ derleme niteliğinde bir makaledir; teslim heyeti, hutbe ve kale ayrıntıları ikinci elden (Sarıçiçek 2024, Zeyrek 2001) alınır — birincil/asıl kaynaklar okunmadı, bu yüzden kesinlik 'tartışmalı'. ÇELİŞKİ (iki kaynak): fetih ayı Özçelik s. 169'da 'Ağustos 1585', Adlığ'da Hamza Mirza ordusunun 21 Eylül 1585'te bozguna uğradığı yazılıdır, yani şehre giriş Eylül'dür; atlas günü (1585-09-25) Adlığ'a uyar, Özçelik'teki 'Ağustos' büyük olasılıkla hatadır (doğrulanmadı). Safevî tarafı okunmadı. Hutbe ve Sünnî-Şiî boyutu ayrıca hassastır; kart yalnız kaynağın dediğini aktarır. Kısmî çift teyit (bağımsız değil): Sarıçiçek (SAVSAD 34/2, 2024) kartın dayandığı Adlığ'ın kaynağıdır ve kadı Kamran Bey ile Mevlana Muhammed Ali'nin teslim heyetini ve Osman Paşa'nın yağma yasağını doğrular; ama yasağın askerlerce çiğnendiğini, yağmanın kimin emriyle olduğunun tartışmalı kaldığını ve kalenin 40 günde bitirildiğini ekler. Hutbe ve Uzun Hasan Camii ayrıntısı Sarıçiçek'te yoktur: doğrulanmadı.",
  yayin_adayi:false },

// ── b) 1603 · TEBRİZ'İN KAYBI ────────────────────────────────────────────────

{ id:"sebep-sonuc-tebriz-1603-odenmeyen-maaslar-gazi-bey-sah-abbas", tur:"sebep-sonuc",
  baslik:"Tebriz 1603: ödenmeyen maaşlar bir şehri nasıl kaybettirdi?",
  olay:["1603-10-21|Osmanlı-Safevî Savaşı (1603-1612) başladı — Şah Abbas'ın karşı taarruzu, Tebriz'in kaybı"],
  kisa:"Tebriz garnizonunun maaşsızlıkla çevreyi yağmalaması Selmas beyi Gazi Bey'i Şah Abbas'a sığındırdı; beylerbeyi Gazi Bey'in peşindeyken Şah boş kalan şehre yürüdü.",
  metin:"Aydoğmuşoğlu'nun aktardığına göre ayları düzenli ödenmeyen Tebriz askeri çevre sancaklara saldırıp Gazi Bey'in topraklarını da yağmaladı; Gazi Bey Şah Abbas'a sığındı. Tebriz Beylerbeyi Zencirkıran Ali Paşa onu Karniyarık Kalesi'nde kuşatmaya giderken Şah, Mazenderan seferi görünümüyle 14 Eylül 1603'te İsfahan'dan çıktı; Ali Paşa Tebriz'e dönemedi, şehir ve kale 29 Ekim 1603'te Safevîlere geçti. Adlığ, kuşatmanın 27 Eylül'de başladığını, tüccar kılığında 500 askerin kapıları açtığını ve Portekizlilerin yönettiği topların kaleyi dövdüğünü ekler; bu ayrıntı yalnız onda ve dipnottandır.",
  kesinlik:"tartismali",
  kaynak:"OKUNAN: Cihat Aydoğmuşoğlu, «İskender Bey Münşî'ye Göre Safevî Hükümdarı Şah I. Abbas'ın Revan (Erivan) Seferi (1603/1604)», OTAM 40 (Güz 2016), s. 65-66 ve dn. 3-7 (dergipark.org.tr/tr/download/article-file/2160293) — tam metin. Davut Adlığ, «Tebriz'in Stratejik Rolü Bağlamında Osmanlı-İran (Safevî) Rekabeti», Şarkiyat İlmî Araştırmalar Dergisi 18/1 (Haziran 2026), s. 100-101 (dergipark.org.tr/tr/download/article-file/5578486) — tam metin. Kütükoğlu 1993 (s. 262), Naîmâ, Tayyarzâde, Blow 2009 (s. 76), Togan 1979, Kılıç 2001 yalnız dipnottan: OKUNMADI, dipnottan. İskender Bey'in kendi kroniği ve Osmanlı kronikleri doğrudan okunmadı. TDV OKUNMADI (Mac'te doğrulanacak).",
  ic_not:"TARİH: atlas gün 'Ekim 1603' (t 1603-10-21); Aydoğmuşoğlu s. 66 düşüşü 29 Ekim 1603 verir (Kütükoğlu s. 262'ye dayanır, dipnottan); Adlığ s. 100 yalnız kuşatmanın 27 Eylül 1603'te başladığını yazar, düşüş günü vermez. Yol süresi tutarlıdır (14 Eylül'de çıkış + yaklaşık on gün). Atlasın 21 Ekim günü bu iki kaynakla doğrulanamadı — düzeltme adayı: 29 Ekim (tek kaynaklı, hakemli karar için ikinci bağımsız kaynak gerekir). ÇELİŞKİ (hafif): Ali Paşa'nın akıbeti Aydoğmuşoğlu'nda 'esir edildi', Adlığ'da Sûfiyân'da yenildi (ikisi bağdaşabilir). Anlatı Safevî kroniğine (İskender Bey) ve Gazi Bey'i suçlayan Osmanlı kaynaklarına (Naîmâ, Tayyarzâde) dayanır; ikinci elden okundu, iki taraf da doğrudan görülmedi. Tek kaynakta geçen 500 'tüccar' askeri ve 6.000 seçme asker ayrıntısı Blow 2009'a atıflıdır, OKUNMADI. Çelişki: Köpeli (Cihannüma I/1, 2015, s. 99) Tebriz'in Osmanlı güçlerinin çekilmesiyle alındığını, ardından Nahçıvan'ın alındığını yazıp parantezle 21 Ekim 1603 verir; Aydoğmuşoğlu (OTAM 40) düşüşü 29 Ekim 1603 verir. İkisi de Kütükoğlu'na ve İskender Münşî'ye dayanır, bu yüzden bağımsız ikinci kaynak sayılmaz ve atlasın 21 Ekim günü ancak Köpeli'ye uyar. 8 gün farkı hakemli kararla kapanmadı: Kütükoğlu (1993), Münşî ve TDV'ye bakılması gerekir.",
  yayin_adayi:false },

// ── c) 1688 · BELGRAD'IN İLK KAYBI ──────────────────────────────────────────

{ id:"savas-hikayesi-belgrad-1688-elci-yolda-zulfikar-pasa-zemun", tur:"savas-hikayesi",
  baslik:"Belgrad düşerken yoldaki elçi: Zülfikâr Paşa Zemun'da",
  olay:["1688-09-06|Belgrad'ın ilk kez kaybı — Kutsal İttifak kuşatması"],
  kisa:"II. Süleyman'ın cülûsunu bildirmek ve barış aramak için yola çıkan Zülfikâr Paşa heyeti, Belgrad'ın kuşatıldığını yolda öğrendi; şehre vardığında Avusturyalılar top şenliği yapıyordu.",
  metin:"Zülfikâr Paşa elçilik fermanını 11 Temmuz 1688'de (12 Ramazan 1099) aldı; resmî amaç yeni padişahın cülûsunu bildirmekti, asıl iş Avusturya ile barış görüşmesiydi. Aleksinac'ta Macaristan serdarı Yeğen Osman Paşa'nın bir ağasından Osman Paşa'nın kaçtığını ve Belgrad'ın kuşatıldığını öğrendi; heyet Niş'e geri çevrilip sekiz gün bekletildi. 12 Zilkade 1099'da (8 Eylül 1688) Belgrad'a doğru yola çıktıklarında şehir Avusturya askerine teslim olmuş, top şenlikleri yapılıyordu; heyet 10 Eylül'de Zemun yakınında kurulan çadırlarda Avusturyalı komutan Kont Caraffa ile görüştü.",
  kesinlik:"tartismali",
  kaynak:"OKUNAN: Songül Çolak, «Zülfikâr Paşa'nın Mükâleme Takrîrine Göre Osmanlı Elçilik Heyetinin Komorn ve Pottendorf'ta Hapsedilmesi ve İstanbul'a Dönme Çabaları», Belleten 70/258 (Ağustos 2006), s. 589-593 (belleten.gov.tr/tam-metin-pdf/3462/tur) — tam metin. Zülfikâr Paşa'nın Mükâleme Takrîri (Bayerische Staatsbibliothek, cod. turc. 117, vr. 34b-41b) ve Jobst 1980 (Viyana tezi) yalnız Çolak üzerinden: OKUNMADI, dipnottan. TDV OKUNMADI (Mac'te doğrulanacak).",
  ic_not:"CIFT TEYIT (LAB 16.12.2026, gun: 6 Eylul 1688 dusus; 8 Eylul heyet): Colak, Belleten 70/258 + Iorga, Gesch. d. Osm. Reiches IV s.329-330. CELISKI notu: elcilik gonderilis gunu Colak 11 Temmuz 1688 (12 Ramazan 1099), Iorga 21 Haziran; hakem yok. Elcinin 'Mukaleme Takriri' tek tarafli. Tek kaynak, kaynağın kaynağı da tek taraflıdır: anlatı Zülfikâr Paşa'nın dönüşte padişaha sunduğu takrire dayanır (Münih nüshası Zülfikâr'ın 1696'daki ölümünden sonra istinsah edilmiş; orijinal değil). Avusturya tarafı (Jobst tezi, Caraffa yazışmaları) okunmadı. TARİH: Çolak Belgrad'ın düşüş gününü vermez; yalnız heyetin 8 Eylül 1688'de Belgrad'a doğru yola çıktığında şehrin teslim olmuş olduğunu yazar. Atlas günü 1688-09-06 bununla çelişmez ama doğrulanmaz (Belgrad kuşatması için bağımsız hakemli kaynak BULUNAMADI). Çolak'ın Miladî karşılıkları (Hicrî-Miladî çevirisini kendisi yapmış) alındı; Hicrî çeviri ayrıca denetlenmedi. 'Yeğen Osman Paşa'nın kaçtığı' ifadesi Zülfikâr'ın duyduğu haberin aktarımıdır, olgu olarak doğrulanmadı.",
  yayin_adayi:false },

{ id:"tartisma-zulfikar-pasa-elciligi-pottendorf-komorn-elci-mi-tutsak-mi", tur:"tartisma",
  baslik:"Elçi mi, tutsak mı? Zülfikâr Paşa'nın Pottendorf ve Komorn günleri",
  olay:["1688-09-06|Belgrad'ın ilk kez kaybı — Kutsal İttifak kuşatması"],
  kisa:"Belgrad'ın düşüşünün ardından barış istemeye giden Osmanlı heyeti Avusturya'da kalelerde bekletildi; Zülfikâr Paşa buna adeta hapis hayatı der, Çolak bekletmeyi imparatorun müttefikleriyle ortak hareket etme isteğine bağlar.",
  metin:"Zülfikâr Paşa'nın anlatısına göre heyet Edenburg'da ve Pottendorf'ta 'adeta hapis hayatı' yaşadı; Caraffa nâme-i hümâyunu imparatora teslim etmeden konuşmayacaklarını duyunca geri göndermekle tehdit etti. Çolak, uzun beklemeyi imparatorun Venedik ve Lehistan'la birlikte hareket etmek istemesine bağlar. İmparatorla ilk görüşme 8 Şubat 1689'da oldu; on dört toplantıda Tököli'nin teslimi ve savaş tazminatı gibi kabul edilemez istekler gelince sonuç çıkmadı, heyet yeniden Pottendorf'a gönderildi ve Komorn'da tutuldu. II. Süleyman'ın ölümü ve II. Ahmed'in tahta çıkışıyla görevleri bittiği için serbest bırakıldılar; Zülfikâr Paşa 1692'de İstanbul'a döndü.",
  kesinlik:"tartismali",
  kaynak:"OKUNAN: Songül Çolak, «Zülfikâr Paşa'nın Mükâleme Takrîrine Göre Osmanlı Elçilik Heyetinin Komorn ve Pottendorf'ta Hapsedilmesi ve İstanbul'a Dönme Çabaları», Belleten 70/258 (Ağustos 2006), s. 589-595 ve dn. 5 (belleten.gov.tr/tam-metin-pdf/3462/tur) — tam metin (s. 596-618 bu turda yalnızca taranıp özetlenmedi). Zülfikâr Paşa'nın Mükâleme Takrîri (Bayerische Staatsbibliothek, cod. turc. 117) ve Jobst 1980 yalnız Çolak üzerinden: OKUNMADI, dipnottan. TDV OKUNMADI (Mac'te doğrulanacak).",
  ic_not:"CIFT TEYIT (LAB 16.12.2026, ay: Subat 1689): Colak, Belleten 70/258 + Iorga IV. Kapsam: Viyana gorusmesi, reddi ve elcilerin asagilayici muamelesi. 'Hapis' nitelemesi, Pottendorf ve Komorn gunleri bu turda yalniz Colak'ta (elcinin takriri). Tek taraflı kaynak: tüm anlatı elçinin kendi takririne (Mükâleme Takrîri) dayanır; 'hapis' nitelemesi onundur ve Avusturya tarafı bunu bir 'misafirlik/müzakere bekleyişi' olarak sunmuş olabilir — o taraf (Jobst tezi, imparatorluk arşivi) okunmadı, bu bir tahmindir. Komorn'daki tutulma Çolak'ın başlığı ve s. 592'deki özetinden alındı; bu turda s. 596 sonrası okunmadığı için Komorn günleri ayrıntılanmadı. Tarihler (Hicrî-Miladî) Çolak'tan alındı. Heyetin serbest kalma günü ve Zülfikâr'ın 1692 dönüş günü makalede (s. 592 ve dn. 5) yalnız yıl düzeyindedir; kart gün yazmaz. Atlasla bağ: elçilik fermanı (11 Temmuz 1688) Belgrad düşmeden önce verilmiş, görüşmeler Belgrad'ın kaybıyla ağırlaşmıştır — çıkarım Çolak'ın girişinden, ek doğrulama yok.",
  yayin_adayi:false },

];
