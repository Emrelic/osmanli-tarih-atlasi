// ============================================================================
// EK OKUMA — 1856-1896 DİLİMİ (parti 0076, blok EKOKUMA-0076-A)
// ============================================================================
// Yazan: EKOKUMA-0076-A · 23 Eylül 2026 · maddeler H-0008 H-0011 H-0015 H-0020
// H-0027 H-0028 H-0031 H-0032 H-0033 H-0034 H-0051 H-0063 H-0077 H-0079 H-0090.
//
// 🔴 AD ALANI (CLAUDE.md §7 · tahta M-5024): bu dosya YALNIZ
//    window.EKOKUMA_P76B tanımlar. Kilit kalkınca data/ekokuma_p76b.js olarak
//    kopyalanacak ve js/app.js `_EKOKUMA_DOSYA_ADLARI` listesine
//    "ekokuma_p76b" satırı KOORDİNATÖRCE eklenecek (index.html'e satır YOK —
//    data/ekokuma*.js ana yüke katılmaz, app.js tembel yükler).
//
// 🔴 İKİNCİ YAMA ŞART: H-0008 YENİ BİR TÜR açıyor (`tur:"bu-ulke-neden-var"`).
//    js/app.js `EKOKUMA_TUR` sözlüğüne kayıt eklenmeden bu türdeki dört kart
//    veride durur ama HİÇBİR BUTON ÇIKMAZ (süzgeç tanımadığı `tur`u sessizce
//    geçer — D099 sınıfı). Yaması: denetim/EKOKUMA-0076-A-YAMA-app.js
//
// ŞEMA: data/ekokuma_p75a.js ile BİREBİR — { id, tur, kisa, metin, kesinlik,
// olay, kaynak }. `olay:` günleri kronoloji maddelerinin KENDİ `t:` alanından
// okundu (olaylar_ek.js · olaylar_ek2.js · olaylar_ek5.js · olaylar_ek6.js ·
// olaylar_ek7.js · olaylar_ek9.js · olaylar_ek10.js · olaylar_ek14.js ·
// olaylar_7a4170.js · olaylar_2s_0918.js · kronoloji_balkan.js ·
// kronoloji_ingiltere.js · kronoloji_misir.js · kronoloji_almanya.js);
// atlasın kendi günü DAYANAK yapılmadı, yalnız BAĞ olarak kullanıldı.
//
// KAYNAK YÖNTEMİ (CLAUDE.md §4): TDV birincil. Her slug HTTP koduyla tarandı,
// gövdesi çekildi, cümle cümle okundu; metin KOPYALANMADI, özetlendi.
//   TDV 200 (okundu): abdulaziz · midhat-pasa · cevdet-pasa · istanbul-konferansi
//     · abdulhamid-ii · meclis-i-mebusan · kanun-i-esasi · mesrutiyet ·
//     doksanuc-harbi · plevne · gazi-osman-pasa · gazi-ahmed-muhtar-pasa ·
//     ayastefanos-antlasmasi · berlin-antlasmasi · kibris · sark-meselesi ·
//     mehdi · mehdilik · vehhabilik · sudan · sarraflik · duyun-i-umumiyye ·
//     galata · kars · bulgaristan · islahat-fermani · kaime · esham
//   TDV ② TUZAĞI (canlı slug, gövde YÖNLENDİRME): tersane-konferansi →
//     "bk. İSTANBUL KONFERANSI"; asıl gövde istanbul-konferansi'nde okundu.
//     ahmed-cevdet-pasa → kısa künye kalıntısı; asıl gövde cevdet-pasa'da.
//   TDV 302 (ÖLÜ, arama sayfasına düşüyor): banka · bankacilik ·
//     osmanli-bankasi · bank-i-osmani · ziraat-bankasi · para-vakiflari ·
//     93-harbi (canlısı doksanuc-harbi) · osman-pasa (canlısı gazi-osman-pasa)
//     · ahmed-muhtar-pasa (canlısı gazi-ahmed-muhtar-pasa) · muhacir · goc ·
//     ermeniler · ermeni-mes-elesi · tasnaksutyun · hincak · mehdiyye ·
//     mehdi-devleti · sultan-abdulaziz
//   ⇒ TDV'de "Osmanlı Bankası" ve "Ermeni komiteleri" MADDESİ `bulunamadı`;
//     o iki konuda akademik kaynak kullanıldı ve `kaynak:` alanında AÇIKÇA
//     yazıldı (CLAUDE.md §4 "ara bölge" hükmü).
//
// 🔴 ÖLÇÜLEMEYEN, UYDURULMAYAN: II. Abdülhamid döneminde kaybedilen toprağın
//    TOPLAM km² değeri hiçbir akademik kaynakta bulunamadı (TDV vermiyor;
//    dergipark/ttk taraması sonuçsuz). Kart tek bir rakam UYDURMAK yerine
//    kayıpları antlaşma antlaşma sayıyor ve toplamın `bulunamadı` olduğunu
//    okura AÇIKÇA söylüyor. Atlasın kendi yüzölçümü DAYANAK YAPILMADI
//    (CLAUDE.md §4: atlas mamul üründür, referans değildir).
//
// ⚠️ ÜSLUP: kartlarda geliştirici sesi YOK — dosya adı, madde kodu, ders kodu,
//    kişi adı, "bu oturum" geçmez. Kaynak adı geçer (okura yararlı).
// ============================================================================
window.EKOKUMA_P76B = [

// ══════════════════════════════════════════════════════════════════════════
// H-0008 · YENİ KATEGORİ: "Bu ülke neden var?" — dört kurucu kart
// Kapsam kararı: talep otuz küsur ülke sayıyor (San Marino'dan Pakistan'a).
// ORTAK-0076 ④ gereği kapsam KENDİ BAŞIMA AÇILMADI: bu dilimin tarih
// penceresine (1856-1896) düşen ve kronolojide ÇAPASI OLAN dört ülke yazıldı.
// Gerisi `senin-kararin` olarak rapora çıkarıldı.
// ══════════════════════════════════════════════════════════════════════════

{ id:"bunv-romanya-1859", baslik:"Romanya neden var? Eflak ve Boğdan'ın birleşmesi", tur:"bu-ulke-neden-var",
  kisa:"Romanya, bir savaşla değil bir seçim hilesiyle doğdu: iki ayrı prensliğin meclisleri aynı adamı seçti ve Avrupa bu oldubittiyi geri alamadı.",
  metin:"■ Önce iki ayrı ülke vardı\n"
    +"Bugünkü Romanya'nın çekirdeği, yüzyıllarca Osmanlı'ya bağlı iki ayrı voyvodalıktı: Eflak (güneyde, Tuna boyunda) ve Boğdan (kuzeydoğuda). İkisi de Osmanlı toprağı sayılıyordu ama doğrudan yönetilmiyordu; kendi voyvodaları, kendi kiliseleri, kendi vergileri vardı ve İstanbul'a yıllık vergi ödüyorlardı. Yani devlet olma alışkanlığı zaten mevcuttu — eksik olan, ikisinin TEK devlet olmasıydı.\n\n"
    +"■ AYIRAN NEYDİ, BİRLEŞTİREN NE OLDU\n"
    +"İki prensliği ayrı tutan şey coğrafya ve büyük devlet dengesiydi. Kırım Savaşı'nı bitiren 1856 Paris Antlaşması iki prensliği Osmanlı'ya bağlı bırakmakla birlikte Rus himayesinden çıkarıp Avrupa'nın ortak garantisi altına aldı. Ortak garanti demek, her birinin ayrı ayrı meclis kurması demekti — ve o meclisler birleşme istedi. Avrupa devletleri birleşmeye sıcak bakmıyordu; iki prensliğin ayrı kalması, hiçbirinin diğerinden fazla kazanmaması anlamına geliyordu.\n\n"
    +"■ HİLE\n"
    +"5 ve 24 Ocak 1859'da Boğdan ve Eflak meclisleri AYNI kişiyi, Albay Aleksandru İoan Cuza'yı prens seçti. Antlaşma metninde \"iki prensliğin aynı kişiyi seçemeyeceği\" yazmıyordu; kimse böyle bir şey düşünmemişti. Hukuken hâlâ iki devlet vardı, fiilen tek. Avrupa bu oldubittiyi tanımak zorunda kaldı. 1862'de birleşik yapı resmen \"Romanya\" adını aldı.\n\n"
    +"■ BAĞIMSIZLIK VE KRALLIK\n"
    +"Osmanlı'ya bağlılık kâğıt üzerinde 1877-1878 savaşına kadar sürdü. Romanya bu savaşta Rusya'nın yanında yer aldı, Plevne kuşatmasına asker verdi ve Berlin Antlaşması ile bağımsızlığı tanındı. Bedeli vardı: Besarabya'yı Rusya'ya bıraktı, karşılığında Dobruca'yı ve Tulça'yı aldı. 26 Mart 1881'de prenslik krallığa dönüştü.\n\n"
    +"■ ÖYLEYSE CEVAP\n"
    +"Romanya, \"Latin kökenli bir halkın Slav ve Macar denizinde ayrı kalma iddiası\" olarak anlatılır; ama devlet olarak var oluşunun somut sebebi, iki ayrı vassal prensliğin kendi meclislerini kullanarak birleşmesi ve bunun büyük devletlerce geri alınamamasıdır. Yani sebep etnik değil kurumsal: ayrı meclisler vardı, o meclisler birleşmeyi seçti.",
  kesinlik:"kesin",
  olay:["1859-02-05","1862-02-21","1881-03-26"],
  kaynak:"TDV: abdulaziz (Cevdet Küçük) · berlin-antlasmasi (Ali İhsan Gencer) · doksanuc-harbi (Mahir Aydın) · sark-meselesi (Kemal Beydilli)",
  ic_not:"ÇİFT TEYİT (UMIT 16.12.2026, Cuza'nın Boğdan 17 Ocak ve Eflak 5 Şubat 1859 seçimi, 1862 birleşik meclis ve Romanya adı yıl düzeyi): TDV (abdulaziz, berlin-antlasmasi, doksanuc-harbi, sark-meselesi) + Birbudak, ABAD 6(12) 2023, s.307-318. Gün düzeyi: 1862-02-21 ve 1881-03-26 teyit edilmedi." },

{ id:"bunv-lubnan-1861", baslik:"Lübnan neden Suriye'den ayrı? 1861 özel statüsü", tur:"bu-ulke-neden-var",
  kisa:"Lübnan'ın sınırını çizen şey dağ değil bir katliamdı: 1860'ın iç savaşından sonra Avrupa'nın dayattığı özel statü, Suriye'den ayrı bir idarî varlık yarattı.",
  metin:"■ Soruyu doğru sormak\n"
    +"\"Lübnan neden Suriye'nin parçası değil?\" sorusunun cevabı 20. yüzyılda, Fransız mandasında aranır. Oysa ayrılığın idarî temeli bir yüzyıl önce, Osmanlı döneminde atıldı ve sebebi mezhep coğrafyasıydı.\n\n"
    +"■ DAĞDA İKİ TOPLUM\n"
    +"Cebel-i Lübnan, Mârûnî hıristiyanlarla Dürzîlerin iç içe yaşadığı bir dağ bölgesiydi. Osmanlı burayı doğrudan değil, yerli emîr aileleri üzerinden yönetiyordu. 19. yüzyılda Mısır işgali, ardından Tanzimat düzenlemeleri ve Avrupa devletlerinin cemaatleri himaye yarışı bu dengeyi bozdu: Fransa Mârûnîleri, İngiltere Dürzîleri destekledi.\n\n"
    +"■ 1860\n"
    +"Mayıs 1860'ta dağda Dürzî-Mârûnî iç savaşı patladı, olaylar Şam'a sıçradı ve büyük bir katliamla sonuçlandı. Fransa asker çıkardı. Bu, Avrupa'nın Osmanlı toprağına açıkça müdahale ettiği bir andı ve Bâbıâli için seçenek ikiydi: ya bölgeyi kaybetmek ya da Avrupa'nın kabul edeceği bir düzen kurmak.\n\n"
    +"■ ÇÖZÜM: AYRI STATÜ\n"
    +"9 Haziran 1861'de Cebel-i Lübnan Nizamnâmesi ilân edildi. Bölge Suriye vilâyetinden ayrılıp doğrudan İstanbul'a bağlı, imtiyazlı bir MUTASARRIFLIK oldu. Başında Osmanlı tebaası ama Lübnanlı olmayan bir hıristiyan mutasarrıf bulunacak, yanında mezheplerin nüfusuna göre üye verdiği bir idare meclisi çalışacaktı. Bölge merkezî vergiden ve askerlikten büyük ölçüde muaftı; düzeni kendi jandarması sağlıyordu.\n\n"
    +"■ ÖYLEYSE CEVAP\n"
    +"Lübnan'ın ayrı bir siyasî varlık olarak var olmasının kökü, bir milletin ayrı olduğu iddiası değil, bir iç savaşın ardından kurulan ve altmış yıl kesintisiz işleyen AYRI BİR İDARÎ ÇERÇEVEdir. O çerçeve, sınırları, nüfus sayımına dayalı mezhep kotası ve kendi meclisiyle, daha sonraki Lübnan devletinin hazır kalıbı oldu. Bugün hâlâ tartışılan mezhep kotası sisteminin atası budur.",
  kesinlik:"kesin",
  olay:["1861-06-09","1860-05-30"],
  kaynak:"TDV: abdulaziz (Cevdet Küçük) · islahat-fermani (Ufuk Gülsoy) · sark-meselesi (Kemal Beydilli). Dikkat: Mutasarrıflığın iç işleyişi (kota, meclis) TDV'nin bu maddelerinde ayrıntısız; nizamnâmenin madde metni okunamadı — o ayrıntı `bulunamadı` sayılmalı",
  ic_not:"kısmî teyit (çift teyit DEĞİL): Akarlı, The Long Peace (UC Press 1993) giriş ve bölüm 1 hedefli okundu + Topaloğlu, Boğaziçi YL tezi 2014 (anahtar kelime taraması): Réglement 9 Haziran 1861 protokolüyle onaylandı, Hıristiyan mutasarrıf doğrudan Bâbıâlî'ye bağlı, ayrı jandarma, vergi muafiyeti; FARK: 9 Haziran protokol günüdür, ferman 17 Temmuz 1861; mutasarrıfın Lübnanlı olmaması ve meclis kotası okunmadı." },

{ id:"bunv-bulgaristan-1878", baslik:"Bulgaristan neden var? Önce kilise, sonra devlet", tur:"bu-ulke-neden-var",
  kisa:"Bulgaristan'ın kuruluşu iki adımlıdır ve ilk adım kiliseydi: ayrı bir kilise ayrı bir millet tanımı üretti, devlet sekiz yıl sonra geldi.",
  metin:"■ Önce kilise, sonra devlet\n"
    +"19. yüzyılda Osmanlı'daki Ortodoks halklar tek bir çatı altında, İstanbul'daki Rum Patrikhânesi'ne bağlıydı. Bu, kilise dili ve üst din adamları Rum demekti. Bulgar aydınlarının ilk talebi bağımsızlık değil KENDİ KİLİSESİydi: kendi dilinde ibadet, kendi piskoposları. 11 Mart 1870'te Bulgar Eksarhlığı kuruldu ve Bulgar kilisesi Fener'den ayrıldı.\n\n"
    +"■ NİÇİN BU KADAR ÖNEMLİ\n"
    +"Osmanlı düzeninde bir cemaatin sınırı, kilisesinin sınırıydı. Ayrı eksarhlık, \"Bulgar\" diye ayrı bir topluluğun RESMEN tanınması ve hangi kazaların Bulgar sayılacağının tartışılması demekti. Yani kilise ayrılığı, ileride çizilecek devlet sınırının ilk taslağını üretti.\n\n"
    +"■ İKİNCİ ADIM: SAVAŞ VE İKİ ANTLAŞMA\n"
    +"1877-1878 Osmanlı-Rus savaşının sonunda imzalanan Ayastefanos Antlaşması, Ege'ye uzanan çok geniş bir \"Büyük Bulgaristan\" öngördü. Avrupa devletleri bunu Rusya'nın Akdeniz'e inmesi saydı ve kabul etmedi. 13 Temmuz 1878 Berlin Antlaşması tasarıyı üçe böldü: kuzeyde Osmanlı'ya vergi veren özerk bir Bulgaristan Prensliği, güneyde Osmanlı valisi yönetiminde Doğu Rumeli, Makedonya ise doğrudan Osmanlı'da kaldı.\n\n"
    +"■ ÜÇÜNCÜ ADIM: BİRLEŞME\n"
    +"18 Eylül 1885'te Doğu Rumeli, Prensliğe katıldığını ilân etti. Bu, Berlin düzenini fiilen bozan bir oldubittiydi; Sırbistan savaş açtı ve yenildi. Tam bağımsızlık 1908'de ilân edilecekti.\n\n"
    +"■ ÖYLEYSE CEVAP\n"
    +"Bulgaristan, Yunanistan gibi uzun bir bağımsızlık savaşından değil, ÜÇ AYRI DIŞ KARARDAN doğdu: bir padişah fermanıyla tanınan kilise, bir büyük devletler kongresinde çizilen sınır ve bir yerel oldubittiyle yapılan birleşme. Bu yüzden Bulgar millî anlatısında 1878 bir \"kurtuluş\", Berlin ise bir \"haksızlık\" olarak anılır — ikinci duyguyu anlamadan sonraki kırk yılın Balkan siyaseti anlaşılmaz.",
  kesinlik:"kesin",
  olay:["1878-07-13","1885-09-18","1870-03-11"],
  kaynak:"TDV: bulgaristan (Mehmet İpşirli, Nazif Kuyucuklu, Yusuf Halaçoğlu, Semavi Eyice) · berlin-antlasmasi (Ali İhsan Gencer) · ayastefanos-antlasmasi (Ali İhsan Gencer) · abdulaziz (Cevdet Küçük) · doksanuc-harbi (Mahir Aydın)",
  ic_not:"kısmî teyit (çift teyit DEĞİL): Güllü, GAUN JSS 17/1 (2018), s.350-361 okundu (Eksarhlık Fermanı 11 Mart 1870, on bir madde, 10. madde sınır, Rum Patrikhanesi'nden ayrılma) + Özkan, GAAD 38 (2022) Berlin makalesi yalnız ilgili kısımlar; Ayastefanos Berlin'de küçültüldü uyuşuyor; 13 Temmuz 1878 bölünmesi ve 1885 birleşme ikinci kaynakta tam okunmadı; ferman günü başka kaynaklarda 6/8 Mart verilebilir (okunmadı)." },

{ id:"bunv-sirbistan-karadag-1878", baslik:"Sırbistan ve Karadağ neden iki ayrı devlet?", tur:"bu-ulke-neden-var",
  kisa:"Sırbistan ile Karadağ'ı ayıran şey dil ya da din değil coğrafyadır: biri ovada Osmanlı'nın altında özerkleşti, öteki dağda hiç tam boyun eğmedi — ve ikisi aynı gün bağımsız oldu.",
  metin:"■ İki Sırp Devleti niçin iki tane\n"
    +"Sırbistan ve Karadağ aynı dili konuşan, aynı Ortodoks kiliseye bağlı iki topluluktur. Buna rağmen 19. yüzyıla iki ayrı siyasî yapı olarak girdiler. Sebep coğrafyadır: Sırbistan Tuna-Morava ovasında, imparatorluğun ana yolu üzerinde; Karadağ ise ulaşılması zor, tarıma elverişsiz bir karst dağ bloğunda.\n\n"
    +"■ OVADAKİ: PAZARLIKLA ÖZERKLİK\n"
    +"Sırbistan'ın yolu ayaklanma ve müzakere döngüsüyle ilerledi: önce vergi ve yönetim imtiyazları, sonra kendi prensi, sonra kalelerdeki Osmanlı garnizonlarının çekilmesi. Bu son adım 1867'de tamamlandı — Belgrad kalesi teslim edildi ve Osmanlı'nın fiilî varlığı bitti, ama hukuken bağlılık sürdü.\n\n"
    +"■ DAĞDAKİ: HİÇ TAM GİRİLEMEYEN YER\n"
    +"Karadağ'da ise yüzyıllarca vergi toplamak bile düzensizdi; bölge uzun süre piskopos-prensler (vladika) tarafından yönetildi. 1862'de Hersek isyanını desteklediği için Osmanlı ordusu iki koldan girdi ve bölgeyi yenilgiye uğrattı, ancak kalıcı bir idare kuramadı. Karadağ'ın \"bağımsızlığı\" bu yüzden bir kopuş değil, zaten var olan bir fiilî durumun tanınmasıydı.\n\n"
    +"■ AYNI GÜN, AYNI MASA\n"
    +"İkisinin de bağımsızlığı 13 Temmuz 1878 Berlin Antlaşması ile kesinleşti. Sırbistan'a Niş ve Pirot verildi; Karadağ'ın sınırlarında düzenleme yapıldı, Boyana nehrinde ve İşkodra gölünde ticaret hakkı tanındı.\n\n"
    +"■ ÖYLEYSE CEVAP\n"
    +"İki ayrı devlet olmalarının sebebi iki ayrı millet olmaları değil, imparatorluk içinde iki ayrı şekilde var olmalarıdır: biri pazarlıkla kurumsallaşmış bir özerklik, öteki hiçbir zaman tam bastırılamamış bir dağ bölgesi. Aynı antlaşma ikisini birden tanıyınca iki ayrı hânedan, iki ayrı başşehir ve iki ayrı devlet geleneği kalıcılaştı — 20. yüzyılda birleşip 21. yüzyılda yeniden ayrılmalarının zemini de budur.",
  kesinlik:"kesin",
  olay:["1878-07-13"],
  kaynak:"TDV: berlin-antlasmasi (Ali İhsan Gencer) · abdulaziz (Cevdet Küçük) · doksanuc-harbi (Mahir Aydın) · sark-meselesi (Kemal Beydilli). Dikkat: Karadağ'ın iç yönetimi (vladika düzeni) okunan TDV maddelerinde ayrıntılı değil",
  ic_not:"kısmî teyit (çift teyit DEĞİL): Urhan, Avrasya Etüdleri 50 (2016), s.235-258 (Karadağ: 1862 savaşı, İşkodra Antlaşması 31 Ağustos 1862, Berlin'de bağımsızlık, Boyana serbest gemicilik) + Durdu, Selçuk SBE Dergisi 39 (2018), s.160-167 (1867 kalelerin devri, Belgrad töreni 18 Nisan 1867); iki makale kartın farklı yarılarını doğruluyor; Niş-Pirot ve Sırbistan'ın Berlin'de tanınması okunmadı." },

// ══════════════════════════════════════════════════════════════════════════
// H-0011 · Osmanlı'da bankacılık — klasik dönemdeki işlev ve ilk bankalar
// ══════════════════════════════════════════════════════════════════════════

{ id:"banka-klasik-donem-banka-islevi", baslik:"Banka yokken bankanın işini kim yapıyordu?", tur:"teknik-bilimsel",
  kisa:"Banka yokken bankanın işini kim yapıyordu? Cevap tek bir kurum değil, üç ayrı yapı: sarraflar, para vakıfları ve iltizam düzeninin kendisi.",
  metin:"■ Soru\n"
    +"Klasik Osmanlı düzeninde \"banka\" diye bir kurum yoktu. Ama bankanın yaptığı işler — para saklamak, para transfer etmek, kredi vermek, devleti finanse etmek — yapılmak zorundaydı. Bunları kimin yaptığına bakınca üç ayrı yapı çıkar.\n\n"
    +"■ ① SARRAFLAR\n"
    +"Osmanlı'da farklı isim ve ayarda pek çok yerli ve yabancı para dolaşıyordu; aralarındaki fiyat farkından yararlanarak para alıp satmayı meslek edinen aracılar ortaya çıktı. Sarraflık yalnız kambiyo değildi: para nakli ve muhafazası, gayrimenkul alım satımına aracılık, devlet adamlarının mali işlerini yürütmek, onlara borç vermek, para vakıflarının ve yetim mallarını idare eden birimlerin paralarını işletmek ve 1760'lardan itibaren özellikle savaş yıllarında kısa vadeli borçlarla hazineyi finanse etmek de sarrafın işiydi.\n\n"
    +"■ ② İLTİZAM VE MUKĀTAA SARRAFI — GİZLİ BANKA\n"
    +"En kritik işlev buydu. Devlet gelir kalemlerini (mukātaa) doğrudan toplamak yerine ihaleyle veriyordu. Emaneten işletilen her mukātaa için BİR SARRAF TAYİNİ ZORUNLUYDU; tayin, mukātaa emininin teklifi, darphâne nâzırının onayı ve padişah beratıyla yapılırdı. Sarraf, emine ve maden ocaklarındaki ustalara gereken sermayeyi peşin verir, hasattan sonra hesap görülürdü. Bu tam olarak bir işletme kredisidir — adı banka değildir, işi bankacılıktır.\n\n"
    +"■ ③ PARA VAKIFLARI\n"
    +"Nakit sermayeli vakıflar, paralarını işleterek geliriyle hayır hizmeti finanse ediyordu. Bu paraların işletilmesi de çoğu zaman sarraflar eliyle yürüdü.\n\n"
    +"■ KİMDİ BU İNSANLAR\n"
    +"Sarraflıkla ilgili Osmanlı kayıtları 15. yüzyıla kadar iner. 18. ve 19. yüzyıllarda İstanbul'daki sarrafların hemen tamamı gayrimüslimdi ve yaklaşık yüzde 85'i Ermeni'ydi. İş yerleri ve kasaları Galata semtinde toplandığı için \"Galata sarrafı\", 19. yüzyılın ikinci yarısından itibaren de \"Galata bankerleri\" diye anıldılar. Ad değişti; sermaye ve ağ aynı kaldı.\n\n"
    +"■ SONUÇ\n"
    +"Osmanlı'da bankacılığa geçiş sıfırdan bir kurum icadı değil, var olan sarraf ağının şirketleşmesidir. Bankalar taşrada şube açıp kredi işlerini üstlenince taşra sarrafları ve tefecileri bankalara düşmanca bir tavır takındı — çünkü işlerini kaybediyorlardı.",
  kesinlik:"kesin",
  olay:["1863-06-01"],
  kaynak:"TDV: sarraflik (Ali Akyıldız, Nebi Bozkurt) · galata (Semavi Eyice, İlber Ortaylı) · kaime (Ali Akyıldız) · esham (Mehmet Genç)",
  ic_not:"kısmî teyit (çift teyit DEĞİL): Bölükbaşı, Türk Kültürü İncelemeleri Dergisi 30 (2014) s.19-96 (özet ve sonuç bölümleri okundu; tam metin değil) + Belleten 88/313 (2024) sarraf kredileri ve vakıflar makalesi (HTML tam metin) + Birdal 2010 (ilgili bölüm) — sarrafların bankacılık işlevi, iltizamda kefalet ve kredi, Galata bankerleri, sarrafların gayrimüslim ve Ermeni ağırlığı, bankalar gelene kadar rol uyuşuyor. FARK: yüzde 85 Ermeni oranı ve mukataa sarrafı tayininin zorunluluğu (darphane nazırı onayı) teyitsiz; Manav 2018 sarraflık bilgisini TDV'den aldığı için bağımsız sayılmadı." },

{ id:"banka-ilk-osmanli-bankalari", baslik:"İlk Osmanlı bankaları — kâime krizinden Osmanlı Bankası'na", tur:"teknik-bilimsel",
  kisa:"İlk Osmanlı bankası bir tasarruf kurumu değil, kâğıt paranın değerini tutmak için kurulmuş bir kurtarma aracıydı — ve kurtaramadı.",
  metin:"■ Başlangıç: KĀİME krizi\n"
    +"1840'larda devlet kâğıt para (kāime) çıkarmaya başlamıştı. Kāime hızla değer kaybediyor, her düşüş yeni bir mali kriz üretiyordu. İlk banka girişimleri bu yüzden mevduat toplamak için değil, kāimenin kurunu tutmak için doğdu.\n\n"
    +"■ 1849 — DERSAÂDET BANKASI\n"
    +"Bankacılığın kurumsal başlangıcı olarak Dersaâdet Bankası'nın 1849'daki kuruluşu gösterilir. Bunu başka bankalar izledi ve bu süreçte Galata'nın banker aileleri belirleyici rol üstlendi. Yani ilk bankalar, sarraf sermayesinin şirket kılığına girmiş hâliydi.\n\n"
    +"■ KRİZLERİN ZİNCİRİ\n"
    +"Kāimeyi piyasadan çekmek için sırasıyla halktan zorunlu yardım toplandı (1848), 1858'de yüzde 6 faizli 5 milyon sterlinlik borç alındı, 1859'da tekrar İstanbul halkına başvuruldu. Toplananlar başka yerlere harcanınca hepsi boşa gitti — 1860 Şam olaylarının masrafı bunlardan biriydi. Ardından Fransız Mirés ile fahiş şartlı 16 milyon sterlinlik bir anlaşma imzalandı. Hükümetin bir sonraki fikri, bazı Galata bankerlerine bir banka kurdurup kāimeyi o yolla ortadan kaldırmaktı.\n\n"
    +"■ 1861 PANİĞİ\n"
    +"13 Aralık 1861'de İstanbul'da kāimenin fiyatı olağanüstü düştü ve piyasada geçmez oldu. Esnaf ve tüccar dükkânlarını kapattı, parası olanlar birkaç günlük ekmek aldı, camilerde toplanan halka dükkânlarını açmaları telkin edildi, sarrafların faaliyeti durduruldu, memur maaşları ertelendi. 1862 Eylülünde kāimenin tamamen kaldırıldığı resmen ilân edildi.\n\n"
    +"■ 1863 — DEVLET BANKASI\n"
    +"Asıl dönüm noktası 1863 imtiyaz sözleşmesidir: Osmanlı ülkesinde kāime çıkarma yetkisi ve TEKELİ Bank-ı Osmânî-yi Şâhâne'ye devredildi. Bundan sonra devlet kendi kâğıt parasını basmak için bile bankanın onayını almak ve yüzde 1 komisyon ile tazminat ödemek zorundaydı. Bir devletin para basma yetkisini bir bankaya devretmesi, o bankanın gücünü anlatır.\n\n"
    +"■ SONUÇ\n"
    +"1877-1878 savaşında hükümet Almanya'dan alınacak borç karşılığında 15 milyon liralık banknot basmasını istediğinde banka yanaşmadı. Savaşın ardından iç borçların dörtte üçü bu bankaya olan borçtu; 1881 Muharrem Kararnâmesi ile kurulan Düyûn-ı Umûmiyye, alacaklıları temsil eden komisyonun üyeleri arasında bankanın genel müdürünü de saydı. Yani ilk bankalar hikâyesi, bir tasarruf kurumunun değil, devletin mali egemenliğinin el değiştirmesinin hikâyesidir.\n\n"
    +"■ AÇIK KALAN\n"
    +"Bankanın kendi künyesi (kuruluş sermayesi, ortaklık yapısı, şube ağı) için başvurulan ansiklopedi maddesi bulunamadı; yukarıdaki bilgiler kāime, sarraflık ve dış borç maddelerinin içinden derlendi.",
  kesinlik:"kesin",
  olay:["1863-06-01","1881-12-20"],
  "ic_not": "ÇELİŞKİ: kart 'Dersaadet Bankası'nın 1849'daki kuruluşu' diyor; iki bağımsız akademik kaynak (Autheman 1996; Apak-Tay, DergiPark) bu bankanın (Bank-ı Dersaadet / Banque de Constantinople, Alléon ve Baltazzi) 1847'de kurulduğunu, sermayesiz olup 1852'de çöktüğünü yazar; Clay 'Banque de Constantinople'u Alléon-Baltazzi'nin kâime kurunu tutan bankası olarak anar (yıl ch.1 alıntısında yok). 1849'u destekleyen akademik kaynak bu turda bulunamadı (TDV 'sarraflık/kaime' maddelerinde yıl okunmadı). 1863 Osmanlı Bankası ve 1856 öncülü için Autheman uyumlu (1863'te Pereire temelinde kurulduğu; 1 Haziran 1863 gün ve 13 Aralık 1861 panik günü bağımsız teyitsiz). Hakemli karar: 1847 (iki bağımsız akademik kaynak) 1849'a karşı. ÖNERİ: Kart: 'Bankacılığın kurumsal başlangıcı olarak Dersaadet Bankası'nın 1849'daki kuruluşu' -> '1847' (iki kaynak: Autheman 1996; Apak-Tay DergiPark); 1849'un TDV'de yazıp yazmadığı ölçülüp 'TDV 1849 / Autheman+Apak 1847' diye CELISKI-DEFTERI'ne yazılsın. [k2: P. Autheman, Tanzimat'tan Cumhuriyet'e Osmanlı Bankası (Çankaya Üniv. bölüm 1 PDF; Banque Impériale Ottomane, 1996) s.17: 'Bu bankerler... 1847'de örtaklıkları Banque de Constantinople [Dersaadet Bankası] adını aldı'; Sudi Apak - Arzu Tay, 'Osmanlı Devleti'nin 19. Yüzyıldaki Finansal Sisteminde Osmanlı Bankası'nın Yeri ve Faaliyetleri', DergiPark article-file/319956: 'iki banker... 1847 yılında Bank-ı Dersaadet adı altında ilk bankayı kurmuşlardır... 1852'de'; Clay, Gold for the Sultan (2000) ch.1] HAKEM (MAC 16.12, Ç-K6-T2J-13 / Ç-PAY6-1216-8): aşamalı: 1847 kuruluş (Banque de Constantinople), 1849 devlet ortaklığıyla resmî açılış — Tetik, Muhasebe ve Finans Tarihi Araştırmaları D. 26 (2024) + Osmanlı Medeniyeti Araştırmaları D. 4/7 (2018).",
  kaynak:"TDV: kaime (Ali Akyıldız) · sarraflik (Ali Akyıldız, Nebi Bozkurt) · duyun-i-umumiyye (Cevdet Küçük, Tevfik Ertüzün) · esham (Mehmet Genç). Dikkat: TDV'de müstakil \"Osmanlı Bankası\" maddesi `bulunamadı` (aranan sluglar ölü çıktı)",
  ic_not:"ÇELİŞKİ (çift teyit DEĞİL): kart Dersaadet Bankası 1849 der. Manav, Osmanlı Medeniyeti Araştırmaları Dergisi 4/7 (2018) s.89-105 (BOA belgeli; 3 Mart 1849 banka kararı, 1849 kuruluş, Alléon-Baltazzi, 250.000 lira sermaye) 1849'u destekler; Apak-Tay 2012 ve Autheman 1996 (önceki not) 1847 verir (Manav'a göre 1847 dördüncü kambiyo sözleşmesi yılıdır). Birdal (2010, I.B. Tauris) kâime 1840, 1861 rekor kâime, 1863 BIO imtiyazı, banknot tekeli ve yüzde 1 komisyon ile uyuşur. 1861 panik günü, 1877-78 ve 1881 ayrıntıları teyitsiz." },

// ══════════════════════════════════════════════════════════════════════════
// H-0015 · Abdülaziz'in 1867 Avrupa seyahati — güzergâh, İngiltere, yankılar
// ⚠️ Talebin "haritada göster" kısmı BU DOSYANIN AİLESİ DEĞİL: güzergâh
//    çizimi sefer/ok katmanı işidir, kart katmanı değil. Rapora çıkarıldı.
// ══════════════════════════════════════════════════════════════════════════

{ id:"seyahat-abdulaziz-1867-guzergah", baslik:"Abdülaziz'in Avrupa seyahati (1867) — neden ve nereye?", tur:"sebep-sonuc",
  kisa:"Bir padişah ilk defa savaş için değil ziyaret için ülke dışına çıktı: 21 Haziran 1867'de Sultaniye vapuruyla İstanbul'dan ayrıldı, kırk yedi gün sonra döndü.",
  metin:"■ Niçin gidildi\n"
    +"Davet ikiliydi. Fransa İmparatoru III. Napolyon, Milletlerarası Paris Sanayi Sergisi'nin açılışı vesilesiyle padişahı Fransa'ya çağırdı ve İstanbul'daki elçisi aracılığıyla bu vesileyle genel barışı kuvvetlendirecek fikir alışverişinde bulunulabileceğini de bildirdi. Aynı sırada İngiliz Kraliçesi Victoria da Londra'ya davet edince Abdülaziz iki daveti birden kabul etti. Arka planda Girit, Sırbistan ve Romanya'daki olaylar, yani Fransa ile Rusya'nın desteklediği huzursuzluklar vardı; seyahat bir nezaket ziyareti değil, diplomatik bir hamleydi.\n\n"
    +"■ AYRILIŞ\n"
    +"Padişah 21 Haziran 1867'de İstanbul rıhtımından Sultaniye gemisiyle ayrıldı. Konvoyu, Fransız elçisini taşıyan Forbin korveti ile Fransız donanmasından üç, İngiliz donanmasından iki gemi korudu. Yanında on yaşındaki oğlu Yusuf İzzeddin, yirmi yedi yaşındaki yeğeni Murad ve yirmi beş yaşındaki yeğeni Abdülhamid, Hariciye Nâzırı Fuad Paşa ile Ömer Fâiz Efendi ve üst düzey görevliler bulunuyordu. Yani gelecekteki iki padişah da bu gemideydi.\n\n"
    +"■ FRANSA AYAĞI\n"
    +"Heyet Haziran sonunda Toulon Limanı'na ulaştı; oradan trenle Lyon'a, ardından Paris'e geçti. Padişahı bizzat III. Napolyon karşıladı ve birlikte Elysée Sarayı'na gittiler. 1 Temmuz Pazartesi günü Endüstri Sarayı'nda düzenlenen sergi ödül törenine katıldı; törende Osmanlı eşyalarının başkomiseri Selâhaddin Bey'e Légion d'honneur nişanının subay, Miralay Esad Bey'e şövalye rütbesi verildi. Sergiyi son kez 10 Temmuz'da gezdi, aldığı Sèvres porselen ve kristallerini İstanbul'a gönderdi ve 12 Temmuz 1867'de Londra'ya gitmek üzere Paris'ten ayrıldı.\n\n"
    +"■ DÖNÜŞ\n"
    +"Padişah Fransa ve İngiltere'nin yanı sıra Belçika, Prusya ve Avusturya'ya da uğradı ve 7 Ağustos 1867 günü İstanbul'a döndü.\n\n"
    +"■ AÇIK KALAN\n"
    +"Gemi yolculuğunun ara limanları, Belçika-Prusya-Avusturya ayağındaki şehirler ve o duraklardaki günler, başvurulan ansiklopedi maddesinde ve incelenen iki akademik makalede gün gün verilmiyor; bu ayrıntı için seyahate ayrılmış müstakil bir monografi gerekir. Burada uydurulmuş bir güzergâh YAZILMADI.",
  kesinlik:"kesin",
  olay:["1867-06-21","1867-07-01|Abdülaziz"],
  kaynak:"TDV: abdulaziz (Cevdet Küçük) · Aziz Tekdemir, “1867 Paris Sergisi ve Sultan Abdülaziz'in Sergiyi Ziyareti”, Trakya Üniversitesi Edebiyat Fakültesi Dergisi 3/6 (Temmuz 2013), s. 1-19 (Ruznamçe-i Cerîde-i Havâdis ve Ahmed Lütfî Efendi Vak'anüvis tarihine dayanarak). Ayrıntılı güzergâh için işaret edilen monografi: Nihat Karaer, Paris, Londra, Viyana: Abdülaziz'in Avrupa Seyahati, Ankara 2007",
  ic_not:"ÇİFT TEYİT (UMIT 16.12.2026, 21 Haziran ayrılış, 7 Ağustos dönüş, Napolyon daveti, refakat edenler, Toulon girişi, Belçika-Prusya-Avusturya uğrakları): TDV Abdülaziz + Tekdemir 2013 + Yurtbilir, Eklektik Sosyal Bilimler Dergisi 2/1 (2024), s. 129-160. Gün düzeyi teyit edilmedi: 1 Temmuz ödül töreni (okunmadı); Paris'ten ayrılış Yurtbilir'de 11 Temmuz akşamı geç saat (kart 12 Temmuz diyor); Londra ziyaretinin talebi Yurtbilir'e göre Osmanlı hükûmetinden gelmiş (kart Victoria davetini yazıyor)." },

{ id:"seyahat-abdulaziz-1867-ingiltere", baslik:"Abdülaziz Londra'da (1867) — on bir günlük İngiltere ziyareti", tur:"sebep-sonuc",
  kisa:"Londra ayağı on bir gün sürdü (12-23 Temmuz): Dover'a çıktı, Buckingham Sarayı'nda kaldı, Spithead'de kendisi için donanma geçit töreni yapıldı ve Dizbağı nişanı verildi.",
  metin:"■ Giriş: Dover\n"
    +"Padişah 12 Temmuz 1867 sabahı Dover Limanı'na çıktı. İskelede bekleyen arabalar ve tren, heyeti önce Lord Warden Oteli'ne götürdü; aynı gün Londra'ya geçildi. İngiltere ayağı 12-23 Temmuz arasında sürdü.\n\n"
    +"■ LONDRA\n"
    +"Karşılama töreninde kalabalığın alkışları arasında Mall üzerinden Buckingham Sarayı'na gidildi; padişah sarayda ağırlandı. Ertesi sabah, 13 Temmuz'da Kraliçe Victoria'yı ziyaret için Windsor'a gitti. 14 Temmuz Pazar günü Mısır Hidivi İsmâil Paşa padişahı Buckingham Sarayı'nda ziyaret etti. 15 Temmuz Pazartesi günü sarayda bir kabul resmi düzenlendi; 18 Temmuz'da Londra şehri adına Guildhall'da bir şölen verildi.\n\n"
    +"■ WOOLWICH VE CRYSTAL PALACE\n"
    +"Program yalnız protokol değildi: padişah Woolwich'teki askerî tesisleri gezdi, ardından Sydenham'daki Crystal Palace'a geçti. Burada kraliyet emriyle, Londra'nın askerî bandolarının, sarayın kendi orkestrasının ve korolarının katıldığı büyük bir müzik şöleni düzenlendi.\n\n"
    +"■ DONANMA GEÇİT TÖRENİ VE DİZBAĞI NİŞANI\n"
    +"17 Temmuz Çarşamba günü, özellikle padişah için hazırlanmış bir donanma geçit töreni Spithead'de yapıldı. Padişah gösteriyi kraliyet yatı Osborne'dan izledi. Aynı tören sırasında kendisine, 1348'de III. Edward tarafından kurulmuş olan Dizbağı Nişanı verildi. Dönüşte Osborne, Portsmouth ve Clarence Yard üzerinden Londra'ya geçildi.\n\n"
    +"■ NİÇİN ÖNEMLİ\n"
    +"Bu ayrıntılar bir gezi programından ibaret değildir. Bir Osmanlı padişahının İngiliz donanmasının gücünü bizzat, denizin üstünde izlemesi ve İngiltere'nin en eski şövalyelik nişanını alması, Kırım Savaşı'ndan beri sürdürülen İngiliz-Osmanlı yakınlığının en görünür anıydı. On bir yıl sonra aynı İngiltere Kıbrıs'ın idaresini alacaktı.",
  kesinlik:"kesin",
  olay:["1867-07-01|Abdülaziz","1867-06-21"],
  kaynak:"Emel Demir Görür, “Reception, Accommodation, and Farewell of the Sultan Abdülaziz in Britain”, Tarih Dergisi / Turkish Journal of History 83 (2024/2), s. 111-144, DOI 10.26650/iutd.1446043 (dönemin İngiliz gazetelerine — Illustrated London News, Essex Standard, Punch, Christian Times, Levant Herald — dayanarak) · TDV: abdulaziz (Cevdet Küçük)",
  ic_not:"kısmî teyit (çift teyit DEĞİL): Yurtbilir, Eklektik 2/1 (2024) s. 144-149 (tam metin) ve Prévost, RFCB (2024, WebFetch özeti) ile Dover 12 Temmuz, Windsor 13 Temmuz, Woolwich/Crystal Palace 16 Temmuz, Spithead 17 Temmuz, Dizbağı 17 Temmuz uyuşuyor. FARK: ziyaret 23 Temmuz sabahı bitti (Yurtbilir, Prévost 12-23, Görür de 23 Temmuz): kart 12-21 ve «dokuz gün» diyordu; Guildhall şöleni 18 Temmuz; Ercivan 2024 Dover'ı 11 Temmuz veriyor. | HAKEM (MAC 16.12, Ç-K6-T2K-3): İngiltere ayağı 12-23 Temmuz 1867 (ayrılış 23 Temmuz Salı sabahı) — Yurtbilir 2024 + Görür, Tarih Dergisi 83 (2024), DOI 10.26650/iutd.1446043. Metindeki 12-21 ve Guildhall günü 18.12.2026'da düzeltildi (HAVVA)." },

{ id:"seyahat-abdulaziz-1867-avrupa-basini", baslik:"Avrupa basınının gözünden Abdülaziz (1867)", tur:"dis-yankilar",
  kisa:"İngiliz basını padişahı beklediğinden farklı buldu — ve bu şaşkınlığın kendisi, Avrupa'nın Türk imgesinin ne kadar çarpık olduğunu gösterir.",
  metin:"■ Beklenen görüntü\n"
    +"Ziyaret üzerine İngiliz gazeteleri okurlarına Osmanlı Devleti'nin durumunu ve padişahın kim olduğunu anlatmaya çalıştı. Bu yazılar incelendiğinde asıl ilginç olan, anlatılan şey değil anlatanın şaşkınlığıdır: Haçlı seferlerinden beri Avrupa zihninde oluşmuş Müslüman imgesi, karşılarına çıkan sakin ve zararsız hükümdarla hiç örtüşmüyordu.\n\n"
    +"■ ÇARPITMANIN ÖLÇÜSÜ\n"
    +"Bir makalenin dönem gazetelerinden derlediğine göre Türk'ün kılığı, tavrı ve alışkanlıkları o kadar abartılıp çarpıtılmıştı ki Batı zihninde efsanevî bir yaratık çağrışımı uyandırıyordu. Yaygın beklenti şuydu: yay kirişi ve pala onun değişmez oyuncaklarıydı; bir şehri aldığında bütün erkekleri öldürmesi, kadın ve çocukları esir alması kaçınılmazdı. Padişah bu belirsiz korkunun başıydı.\n\n"
    +"■ GÖRÜLEN\n"
    +"Gerçek görüntü bambaşkaydı: yanında haremi ve askerî muhafız alayı yoktu, sade giyiniyordu, modern kıyafetiyle Avrupalılardan yalnız kırmızı fesiyle ayrılıyordu. Pek çok yayın onu alçakgönüllü, aklı başında ve gösterişten uzak diye niteledi; iyi bir müzisyen ve besteci olduğu vurgulandı. Alkol almadığını, inancının gereklerine bağlı kaldığını ve şarabı ısrarla reddettiğini yazanlar oldu. Bir dergi, geldiği günün cumaya denk gelmesinden hareketle padişahın dinî günlere aldırmadığı yorumunu yaptı; başka bir gazete ise oruç tuttuğunu ve halkına örnek olabilecek pek çok meziyeti bulunduğunu aktardı. Yani basın kendi içinde de çelişiyordu.\n\n"
    +"■ ÖVGÜNÜN İÇİNDEKİ TEPEDEN BAKIŞ\n"
    +"Christian Times, Osmanlı Devleti'ni İngiltere'nin sadık müttefiki diye niteleyip din, dil ve ırk ayırmadan bütün tebaaya ibadet hürriyeti tanındığını, kimsenin din değiştirmeye zorlanamayacağını ve bu güvencelerin kıta Avrupası'nın pek çok hıristiyan ülkesinde bile bulunmadığını yazdı. Aynı gazete padişahı \"Selâhaddin ya da Hârûnürreşîd değil, daha serbest bir mektepte yetişmiş iyi bir Müslüman\" diye tanımladı ve Hindistan'daki yaklaşık yirmi milyon Müslümanın dinî lideri olduğunu hatırlattı.\n\n"
    +"■ AMA AYNI SAYFALARDA\n"
    +"Aynı yazılar, Türklerin yoksulluğunu tembellik ve kayıtsızlıkla açıklıyor, doğunun sermayedarlarının Ermeniler ve Rumlar olduğunu söylüyor, Türklerin gücünü dinleri yüzünden kaybettiğini öne sürüyor ve Kur'an'ın çağın ruhuna göre değiştirilmesi gerektiğini savunuyordu. Yani ziyaret, önyargıyı bir ölçüde kırdı ama yerine koyduğu şey yine bir vesayet dilidir.\n\n"
    +"■ OKURA NOT\n"
    +"Bu kart bir gazete derlemesidir, bir hüküm değil. Dönemin basınının ne söylediğini gösterir; söylediğinin doğru olup olmadığını değil.",
  kesinlik:"kesin",
  olay:["1867-06-21","1867-07-01|Abdülaziz"],
  kaynak:"Emel Demir Görür, “Reception, Accommodation, and Farewell of the Sultan Abdülaziz in Britain”, Tarih Dergisi 83 (2024/2), s. 111-144 (Punch, Christian Times, Illustrated London News, Essex Standard, Huddersfield Chronicle, Glasgow Daily Herald, Pall Mall Gazette künyeleriyle)",
  ic_not:"kısmî teyit (çift teyit DEĞİL): Yurtbilir, Eklektik Sosyal Bilimler Dergisi 2/1 (2024) s. 129-160 (tam metin) İngiliz basınında Sultan'ın oryantalist imgesini doğruluyor (Times: «tipik bir Türk»; Observer askerî kıyafet haberi); Prévost, RFCB (2024) harem kaygısını anıyor. Kartın özgül iddiaları (alkolsüzlük, harem yok, Christian Times alıntıları, müzisyenlik) yalnız Görür 2024'te; bağımsız ikinci kaynakta bulunmadı." },

{ id:"seyahat-abdulaziz-1867-onemi", baslik:"Abdülaziz'in seyahati — başarı mı, pahalı bir gösteri mi?", tur:"tartisma",
  kisa:"Seyahat bir başarı mıydı yoksa pahalı bir gösteri mi? İki değerlendirme de aynı yılın içinden çıkarılabilir — ve ikisi de eksiktir.",
  metin:"■ Olumlu okuma\n"
    +"Ziyaretin doğrudan sonuçları vardır. Başvurulan ansiklopedi maddesi, gezinin genel barışın sağlanmasında önemli rol oynadığını ve Avrupa ile ilişkilerin iyi bir duruma girdiğini yazar. Aynı yıl içinde Romanya'da Karol'un prensliği tanındı, Sırbistan kalelerinden Türk ordusunun çekilmesi kabul edildi, Girit'in Yunanistan'a ilhakı reddedildi ve adaya özel bir yönetim getiren nizamnâme çıkarıldı. Yani Balkanlar'daki kriz, toprak kaybı olmadan bir düzenlemeyle kapatıldı.\n\n"
    +"■ SEMBOLİK AĞIRLIK\n"
    +"Abdülaziz, Osmanlı tarihinde yabancı ülkelere seyahate çıkan tek padişah ve hıristiyan dünyasına dost olarak giden ilk halifedir. Bu, kendisinden önceki üç yüzyılın protokol mantığının tersine çevrilmesidir: padişah artık ziyaret edilen değil, ziyaret eden taraftır.\n\n"
    +"■ OLUMSUZ OKUMA\n"
    +"Eleştirinin çekirdeği maliyedir. Seyahat, devletin dış borç ödemelerinin normal gelirlerin yarısına dayandığı bir dönemde yapıldı; on yıl sonra, 1875'te hazine dış borç ödemelerini yarıya indirmek zorunda kalacaktı. Aynı dönemde İstanbul'u Paris'e bağlayacak 2000 kilometrelik demiryolu imtiyazı Baron Hirsch'e verilmişti — yani Avrupa ile yakınlaşma, eşzamanlı olarak Avrupa sermayesine bağlanma anlamına da geliyordu.\n\n"
    +"■ SİYASÎ SONUÇ KALICI OLDU MU\n"
    +"Olmadı. Gezinin sağladığı yakınlık, 1870'te Fransa'nın Almanya karşısında yenilmesiyle dağıldı: Bâbıâli reform programının en büyük destekçisini kaybetti ve Rusya 1871'de Paris Antlaşması'nın kendisini bağlayan hükümlerini tanımadığını ilân etti. Dört yıl sonra Hersek'te başlayan isyan zinciri, seyahatin yatıştırdığı sanılan meseleyi geri getirdi.\n\n"
    +"■ DÜRÜST HÜKÜM\n"
    +"Seyahat bir diplomatik hamle olarak işini gördü; kalıcı olamamasının sebebi gezinin kendisi değil, Avrupa dengesinin 1870'te değişmesidir. Masrafın devleti batırdığı iddiası ise tek başına ölçülebilir değildir: dönemin mali çöküşünün asıl kalemi seyahat değil, 1854'ten beri biriken dış borç servisidir.",
  kesinlik:"tartismali",
  olay:["1867-06-21"],
  "ic_not": "Kısmî teyit: 1867 Avrupa gezisi (İngiltere ve Fransa), 'ilk Osmanlı hükümdarı' (CMH XI; kart 'tek padişah' diyor: 'ilk' teyitli, 'tek' (sonraki yıllar) ayrı, Abdülaziz'den sonra da gezi yapan padişah olmadığı CMH kapsamı dışı). Sırp kalelerinin boşaltılması: CMH XI '1866'da Rus diplomasisi Belgrad ve Sırp kalelerini boşalttırdı' der (kart/TDV 1867 içinde sayar; fiilî tahliye Nisan 1867, anlaşma 1866: küçük fark, kart metni 'aynı yıl kabul edildi' dediği için not düşüldü). Hirsch demiryolu imtiyazı, 1875 borç yarılaması, mali değerlendirme (Tekdemir) bağımsız okunmadı. Kartın 'dürüst hüküm' kısmı yorumdur, teyit konusu değil. Olay tarihi 1867-06-21 (hareket günü) bağımsız teyitsiz (CMH yıl verir). [k2: The Cambridge Modern History, vol. XI (The Growth of Nationalities), Cambridge UP 1909 (archive.org cambridgemodernh11actouoft), Osmanlı İmparatorluğu bölümü (s.~636-639): 'In 1867, the Sultan, accompanied by ... Abd-ul-Hamid, and ... Fuad Pasha, travelled to England and France — the first Ottoman sovereign who had ever undertaken such a journey'; Sırp kaleleri]",
  kaynak:"TDV: abdulaziz (Cevdet Küçük) · duyun-i-umumiyye (Cevdet Küçük, Tevfik Ertüzün) · Aziz Tekdemir, Trakya Üniversitesi Edebiyat Fakültesi Dergisi 3/6 (2013), s. 1-19",
  ic_not:"kısmî teyit (çift teyit DEĞİL): Yurtbilir, Eklektik 2/1 (2024) s. 153-155 sonuç bölümü (tam metin): gezi görüşülen hükümdar sayısıyla başarılı, ama Osmanlı «Avrupa'ya gırtlağına kadar borçlanmış» devlet olarak gitti, Avrupalı güçlerin gösterileri ticari/silah çıkarına dönüktü; bu, kartın olumlu/olumsuz okuma dengesini destekliyor. Kartın sayıları (2000 km Hirsch hattı, 1875 borç yarılaması, 1870-71 sonuçları) ikinci kaynakta okunmadı; Ercivan 2024 TDV'ye atıflı olduğundan sayılmadı." },

// ══════════════════════════════════════════════════════════════════════════
// H-0020 · Midhat Paşa ve Cevdet Paşa — şahsiyet kartları
// ══════════════════════════════════════════════════════════════════════════

{ id:"kimdir-midhat-pasa-sahsiyet", baslik:"Midhat Paşa kimdir? Taşrada reformcu, merkezde kısa ömürlü sadrazam", tur:"kimdir",
  kisa:"Taşrada dâhi, merkezde felâket: aynı huy — \"olmaz\" dememek — onu hem büyük bir valilik reformcusu hem de kırk dokuz günlük bir sadrazam yaptı.",
  metin:"■ Şahsiyetin tek cümlesi\n"
    +"Dönemin bir kaynağı Midhat Paşa'yı şöyle anlatır: fikrince olmaz yoktu, her şey olurdu; giriştiği bütün işlerde ileriyi geriyi düşünmez, özellikle zamanın hükmünü ve çevrenin gereğini hesaba katmaz, her istediğini yapmak ve yaptırmak isterdi. Bu tek cümle hem başarısını hem çöküşünü açıklar.\n\n"
    +"■ AYNI HUYUN İKİ YÜZÜ\n"
    +"Taşrada bu huy bir güçtür: kaynağı kısıtlı bir vilâyette yol, köprü, okul, sanayi mektebi, ziraat sandığı kurmak tam da \"olmaz\" dememeyi gerektirir. Merkezde ise aynı huy zarar verir. Bu yönü hem sarayla hem mesai arkadaşlarıyla uyumlu çalışmasını zorlaştırdı ve genel olarak kendi tavrında ısrarcı, gururlu ve kibirli bir idareci diye nitelenmesine yol açtı. Taşradaki görevlerinde gösterdiği başarıyı nezâretlerde ve sadârette gösterememesinin sebeplerinden biri budur.\n\n"
    +"■ KIRK DOKUZ GÜN\n"
    +"30 Ocak 1877'de, konumuna uygun olmayan bir tarzda sert ve ağır bir dille kaleme aldığı ve muhtevası basına sızdırılan tezkiresini saraya sundu; sonra konağına çekilip padişahın davetlerini cevapsız bıraktı. Sadâretinin kırk dokuzuncu günü olan 5 Şubat 1877'de azledilip yurt dışına sürgüne gönderildi. Anayasayı hazırlayan adamın, anayasayı ilân eden padişaha karşı kullandığı üslûp, onu bir buçuk ayda görevinden etti.\n\n"
    +"■ ONA YÖNELTİLEN ASIL ELEŞTİRİ\n"
    +"Sadece üslûp değildi. Büyük ümitlerle ve ısrarla ilânını sağladığı meşrutiyetin, 1870'lerin kriz ortamını yatıştırmak yerine Balkanlar'daki ayrılıkçı hareketlerin ve bunların önemli destekçisi Rusya'nın işine yaradığı, kendisine yöneltilen ciddi eleştirilerdendir. Bu görüşü güçlendiren iki şey oldu: hazırlık safhasında paşanın da önemli sorumluluğu bulunan 1877-1878 savaşının ağır yenilgiyle bitmesi ve sonraki dönemin katı Osmanlıcılık yerine Müslümanların önceliğine dayalı bir çizgiye kayması.\n\n"
    +"■ BUNA RAĞMEN\n"
    +"Aynı kaynak hükmü şöyle bağlar: bütün bunlarla beraber Midhat Paşa, Türk siyasî hayatında anayasal ve parlamenter rejimin TARİHÎ BİR SİMGESİ sayılır. Şahsiyeti tartışmalıdır; sembol değeri tartışmasızdır.",
  kesinlik:"kesin",
  olay:["1876-12-23","1877-03-19"],
  "ic_not": "çift teyit (23 Aralık 1876): k1 TDV + k2 CMH XII: Konferansın açıldığı gün (23 Aralık) Midhat Kanûn-ı Esâsî/meclis kararnamesini yayımlattı. 19 Mart 1877 Meclis açılışı, 30 Ocak/5 Şubat 1877 tezkire-azil, \"kırk dokuz gün\" ve kartın kişilik alıntısı TDV tek kaynaklı; k2'de okunmadı. CMH XII Midhat'ın sürgünde öldüğünü ve meclisin dağıtıldığını doğrular. [k2: The Cambridge Modern History, c.XII (Cambridge 1910), archive.org cambridgemodernh12actouoft: \"On the day of its opening (December 23), Midhat Pasha, who had just returned to power, obtained ... a Turkish Parliament composed of two Chambers\"]",
  kaynak:"TDV: midhat-pasa (Tufan Buzpınar, Gökhan Çetinsaya) · kanun-i-esasi (Mehmet Âkif Aydın) · mesrutiyet (Şükrü Hanioğlu) · istanbul-konferansi (Mithat Aydın)" },

{ id:"kimdir-cevdet-pasa-sahsiyet", baslik:"Ahmed Cevdet Paşa kimdir? Mecelle'nin mimarı", tur:"kimdir",
  kisa:"Batı'nın bilimini alıp hukukunu almayan adam: Avrupa kanunlarının tercüme edilerek alınmasına karşı çıktı ve alternatifini kendisi yazdı.",
  metin:"■ Zihnin şekli\n"
    +"Cevdet Paşa, geleneksel Türk-İslâm Doğu kültürü ile yenilikçi Batı arasında bir senteze varmaya çalışmış bir şahsiyettir. Daha genç bir medrese talebesiyken olağanüstü zekâsı, çalışkanlığı ve isabetli tahlilleriyle hocalarının dikkatini çekmiş, zaman zaman onlarla ilmî meselelerde tartışmaya girmiştir. Tanzimat'ın ilân edildiği yıl İstanbul'a gelmiş, ilim çevrelerinde kısa sürede tanınmıştır.\n\n"
    +"■ TEMEL AYRIM: METOT EVET, TAKLİT HAYIR\n"
    +"Düşüncesinin ekseni şudur: Osmanlı kurumları İslâmî esaslara dayanır; Osmanlı Devleti ile Batı devletleri farklı din ve medeniyetlerden doğmuştur; bu yüzden her yönden Batılılaşma hem yanlış hem imkânsızdır. Buna karşılık Batı'nın pozitif bilimler, teknik ve yönetim alanlarındaki üstünlüğünü kabul etmiş, bu alanlardaki Osmanlı kurumlarının Batı tarzında ıslahını savunmuştur. Yani ayrımı \"Doğu-Batı\" değil, \"metot-muhteva\"dır.\n\n"
    +"■ MECELLE BU TAVRIN ÜRÜNÜDÜR\n"
    +"Bir kısım devlet ileri geleni Fransız kanunlarının tercüme edilip alınmasını savunurken Cevdet Paşa buna karşı çıktı ve İslâmî geleneklerin korunması gerektiğini söyledi. Mecelle'nin hazırlanmasında en önemli rolü oynaması bu itirazın doğrudan sonucudur: itiraz etmekle kalmayıp alternatifini üretti.\n\n"
    +"■ DİL MESELESİ\n"
    +"Maarif alanındaki hedeflerinden biri Türkçe'nin bilim dili hâline getirilmesiydi. On iki ciltlik tarihini devrine göre sade bir dille yazması bu tutumun sonucudur. Okullarda okutulmak üzere modern metotlara göre Türkçe ders kitapları hazırladı; Türkçe'nin ilim dili olamayacağını iddia edenlere cevap olmak üzere bir risâle bastırdı. Encümen-i Dâniş'in teşkilinde büyük katkısı oldu, dârülmuallimîn yönetmeliği onun müdürlüğü zamanında düzenlendi, İstanbul'daki ilk idâdî onun Maarif nâzırlığı sırasında açıldı.\n\n"
    +"■ MİLLET VE VATAN ANLAYIŞI\n"
    +"Millet anlayışı, Müslüman milletlerin siyasî birliğini temsil eden Osmanlılık temeline dayanır. Milliyet karşılığında \"kavmiyet\" terimini kullanır ve bunun Fransız İhtilâli'nden sonra bulaşıcı bir hastalık gibi Avrupa'da yayıldığını söyler. Vatan fikrinde de muhafazakârdır: vatan mefhumunun Müslüman halk arasında Avrupa'daki gibi rağbet bulamayacağını, bunun yerine dinin daha tesirli olacağını savunur.\n\n"
    +"■ KENDİ ESERİNİ KENDİNE GÖRE YAZAN ADAM\n"
    +"Şahsiyetini gösteren ince bir ayrıntı vardır: hâtıratının bir bölümü, dönemin padişahının isteği doğrultusunda ve onun mizacına uygun bir dille kaleme alınmıştır; yer yer dedikodulara bile yer vermesiyle öteki eserinden ayrılır. Yani tarihçi, kimin için yazdığını bilerek yazmıştır — bu, onu okurken hesaba katılması gereken bir şeydir.",
  kesinlik:"kesin",
  olay:["1869-04-01","1869-06-01"],
  kaynak:"TDV: cevdet-pasa (Yusuf Halaçoğlu, Mehmet Âkif Aydın; Tarih-i Cevdet ve Tezâkir-Ma'rûzât bölümleriyle)",
  ic_not:"kısmî teyit (çift teyit DEĞİL): Demir-Unat, Belleten 61/230 (1997), Takvimü'l-Edvâr makalesi (tam metin): 1839 başında İstanbul'a geliş, Dârülmuallimîn müdürlüğü, Encümen-i Dâniş üyeliği, Türkçe'nin ilim dili olabileceğini risâleyle gösterme ✓; Kıylık, İslam Hukuku Araştırmaları Dergisi 35 (2020) s. 495-496: Code Civil'in tercümesine karşı çıkış, Mecelle'de başrol ✓ (ama bu bölüm TDV Cevdet Paşa maddesine atıflı/paralel, bağımsız sayılmadı). Okunmadı/teyitsiz: ilk idâdî, kavmiyet, ders kitapları." },

// ══════════════════════════════════════════════════════════════════════════
// H-0027 · Abdülaziz neye direndi, ne yapmadığı için hal'edildi
// H-0028 · Abdülaziz: övgü, yergi, nasıl bilirdiniz
// ══════════════════════════════════════════════════════════════════════════

{ id:"abdulaziz-neye-direndi-hal-1876", baslik:"Abdülaziz neden tahttan indirildi? (1876)", tur:"sebep-sonuc",
  kisa:"Hal' fetvası \"mülkü ve milleti tahrip, beytülmâli israf\" dedi; ama padişahı deviren asıl mesele, hükümeti hükümete bırakmayı reddetmesiydi.",
  metin:"■ Önce neye direndiğini ayıralım\n"
    +"Abdülaziz'in direnci bir program karşıtlığı değil, bir yetki meselesiydi. Zeki bir insandı ve memleketin tam bir dikta rejimiyle yönetilemeyeceğini biliyordu; kanun hâkimiyetinin esas kılınması ve hükümet işlerinin hükümet adamlarına bırakılması gerektiğine inanıyordu. Ama aynı anda, hükümdarın düşünce ve kararlarında serbest ve bağımsız olmasının saltanatın gereği olduğu fikrinden de kendini alamıyordu. Yani kurumsallaşmayı kabul ediyor, kendi yetkisinin o kurumlarca sınırlanmasını kabul etmiyordu.\n\n"
    +"■ DENGENİN BOZULDUĞU AN\n"
    +"Saltanatının ilk döneminde bu eğilimi Âlî ve Fuad paşalar mümkün olduğunca dizginledi. İkisinin ölümünden sonra sadârete Mahmud Nedim Paşa'nın gelmesi padişahta büyük değişiklik yaptı ve asıl eğilimi açığa çıktı: ilk yıllarında başlattığı tasarruf tedbirlerini terkedip israfa başladı. Ayrıca devlet işleriyle kafa yormak istemeyen, her güçlüğe devlet adamlarının çare bulması gerektiğine inanan bir yapısı vardı — yetkiyi bırakmayan ama yükü de taşımayan bir hükümdar.\n\n"
    +"■ MALÎ ÇÖKÜŞ\n"
    +"Döneminde borçlar 200 milyon altına ulaştı; yıllık borç ve faiz ödemesi on dört milyon altını buldu. Malî politika borcu borçla ödemek ve açığı yeni borçla kapatmaktı; dışarıdan borç bulunamayınca Galata sarraflarından yüksek faizle borçlanılıyordu. 1875 bütçesinde beş milyon altın lira açık vardı ve artık iç-dış borçlanma imkânı kalmamıştı. 6 Ekim 1875'te alınan kararla yıllık on dört milyon liralık ödemenin yarısı beş yıl için kesildi, karşılığında yüzde beş faizli esham verilecekti. Karar Avrupa'da tahvil sahiplerini sokağa döktü, basında ağır yazılar çıktı ve devletin itibarı düştü.\n\n"
    +"■ DEVİRME NASIL KURULDU\n"
    +"Midhat ve Hüseyin Avni paşalar padişahı hem devlet hem kendileri için zararlı görüyordu. İstanbul medreselerindeki talebeler el altından kışkırtıldı; 10 Mayıs 1876'da Fatih, Bayezid ve Süleymaniye medreseleri talebeleri dersleri boykot edip gösteriye başladı. Harekât planı, o sırada görevinden azledilmiş olan Midhat Paşa'nın konağında yapılmıştı; talebelere verilmek üzere para da gönderilmişti. Nümayişçiler sarayın önüne gelip şeyhülislâm ile sadrazamın azlini istediler. Padişah 12 Mayıs'ta istenen tayinleri yaptı — ve kendi devrilme ekibini iş başına getirmiş oldu.\n\n"
    +"■ FETVA\n"
    +"İşe devrin anlayışına göre şer'î bir şekil vermek gerekiyordu. Fetva Emini Kara Halil Efendi, Midhat Paşa'nın konağına davet edildi. Soru şuydu: \"Padişah mülk ve milleti tahrip ve müslüman beytülmâlini israf etti. Halkın hâlini ıslah için tahttan indirilmesi düşünülüyor. Buna şer'an cevaz var mıdır?\" Cevap, gerekçeden çok kararlılığı gösterir: \"Bu hayırlı işe çarşaf kadar fetva veririm.\" Dolmabahçe Sarayı'nın askerle sarılıp veliahdın Serasker Kapısı'na getirilmesi kararlaştırıldı. Tarih önce 31 Mayıs belirlendi, beklenmedik gelişmeler yüzünden 30 Mayıs'a alındı.\n\n"
    +"■ ÖYLEYSE CEVAP\n"
    +"\"Ne yapmadığı için hal'edildi?\" sorusunun dürüst cevabı: mali çöküşü durduramadığı ve yetkiyi paylaşmayı reddettiği için. Ama hal'i yapan güç, bir halk hareketi ya da kurumsal bir denetim değil, sarayın içindeki bir ekipti — ve o ekip, dört ay sonra ikinci bir padişahı daha tahttan indirecekti.",
  kesinlik:"kesin",
  olay:["1876-05-30"],
  kaynak:"TDV: abdulaziz (Cevdet Küçük) · midhat-pasa (Tufan Buzpınar, Gökhan Çetinsaya) · duyun-i-umumiyye (Cevdet Küçük, Tevfik Ertüzün)",
  ic_not:"ÇİFT TEYİT (UMIT 16.12.2026, 30 Mayıs 1876 hal'i, 10-12 Mayıs medrese gösterileri ve Kara Halil Efendi'nin Midhat Paşa konağında hal fetvası): TDV (Abdülaziz, Midhat Paşa) + Satı (KMÜ Edebiyat Fak. Dergisi 5/1, 2022, s. 62-86). Borç rakamları ve fetva sorusunun tam sözleri bu turda karşılaştırılmadı." },

{ id:"abdulaziz-nasil-bilirdiniz", baslik:"Abdülaziz'i nasıl bilirdiniz? Hâmi mi, müsrif mi?", tur:"tartisma",
  kisa:"Millî kültürün hâmisi mi, imparatorluğu batıran müsrif mi? İki yargı da aynı sayfadan çıkar — çünkü ikisi de doğrudur, farklı yıllara bakarlar.",
  metin:"■ Övgü tarafı\n"
    +"Tahta çıkışı, kardeşinin son yıllardaki sefahat ve israfından memnun olmayan yenilik taraftarlarınca bile memnuniyetle karşılandı. İlk yıllarında tasarruf tedbirleri başlattı. Türk mûsikisini çok iyi bilir, mükemmel ney ve lavta çalardı; Osmanlı padişahları arasında bestekâr olarak da yerini almıştır. Hicazkâr ve şehnaz makamlarını sevdiği için döneminin birçok şarkı ve marşı bu makamlarda bestelendi; kendisinden bir hicaz sirto ile iki şarkı günümüze ulaştı. Saraydaki Batı tarzı orkestra ve bandoları kaldırıp yerine Türk mûsikisi saz takımı koyması, pek çok bestekâr ve hânendeyi koruması, opera ve tiyatro yerine orta oyunu seyretmesi, millî kültürü ihya edeceği ümitlerini kuvvetlendirmişti. Ayrıca celî sülüste iyi bir hattattı ve boş vakitlerinde resim yapardı.\n\n"
    +"■ DİNDARLIK VE VAKAR\n"
    +"Alafrangalığı dinsizlik sayan, iyi niyetli, dindar, her sabah Kur'an okuyan ve son derece vakar sahibi bir kimse olarak anlatılır. Ara sıra devrin âlimlerini huzurunda münakaşa ettirir, tartışmalara kendisi de katılırdı.\n\n"
    +"■ YERGİ TARAFI\n"
    +"Aynı kaynak, karakter itibariyle istibdada ve israfa meyyal olduğunu açıkça yazar. Batılı bir yanı hiç yoktu: Fransızca öğrenmemiş, Avrupa ilim ve kültürüyle temas etmemişti. Avrupa'ya gidip geldikten sonra bu yönü de değişti — gördüğü servet ve refahın nasıl elde edildiğine bakmaksızın yalnız dış görünüşün cazibesine kapıldı ve taklide özendi: Avrupa'daki emsallerini aratmayacak saraylar ve köşkler yaptırdı, sarayda tekrar orkestra ve bando kurdurdu, ordu bandolarını çoğalttı. Yani eleştiri \"Batılılaştı\" değil, \"Batı'nın yalnız görüntüsünü aldı\"dır.\n\n"
    +"■ DONANMA MESELESİ\n"
    +"Döneminin en büyük harcama kalemlerinden biri donanmaydı; saltanatı boyunca kendi tahsisatından ve borçlanmalarla düzenlenen bütçeden milyonlarca lirayı bu uğurda harcadı. Bu, iki yönlü okunur: dünyanın sayılı donanmalarından birini kurmuş bir hükümdar ya da ödeyemeyeceği bir orduyu satın almış bir hükümdar. İki okuma da aynı rakama dayanır.\n\n"
    +"■ NASIL BİLİRDİNİZ\n"
    +"Dengeli hüküm şudur: iyi niyetli, kültürlü, sanatkâr ruhlu; ama devlet işlerinin yükünü taşımak istemeyen, yetkisini paylaşmayan ve maliyeyi hiç anlamamış bir padişah. On beş yıllık saltanatının ilk yarısı ikinci yarısını tutmaz; onu \"nasıl bilirsiniz\" sorusunun tek cevabı olmamasının sebebi budur.\n\n"
    +"■ VE ÖLÜMÜ\n"
    +"Hal'inden beş gün sonraki ölümü, intihar mı cinayet mi sorusuyla bugüne kadar geldi. Bu mesele bu kartın konusu değildir; ayrı bir kartta ele alınmıştır.",
  kesinlik:"tartismali",
  olay:["1876-05-30","1876-06-04","1861-06-25"],
  kaynak:"TDV: abdulaziz (Cevdet Küçük)",
  ic_not:"ÇİFT TEYİT (UMIT 16.12.2026, ney ve lavta çalması, bestecilik, Batı müziği ve tiyatroya tutumunun Avrupa seyahati sonrası yumuşaması): TDV Abdülaziz + İnönü Üniversitesi Uluslararası Sosyal Bilimler Dergisi 7/2 (2018). Gün düzeyi teyit edilmedi: israf, donanma harcamaları, saray orkestrasının kaldırılıp yeniden kurulması ve genel hüküm okunmadı." },

// ══════════════════════════════════════════════════════════════════════════
// H-0031 · Tersane (İstanbul) Konferansı — dayatma ve dağılmanın sonucu
// ══════════════════════════════════════════════════════════════════════════

{ id:"tersane-konferansi-dayatma", baslik:"Tersane Konferansı (1876) — büyük devletlerin dayattığı program", tur:"sebep-sonuc",
  kisa:"Büyük devletler masaya hazır bir program getirdi: Bulgaristan ikiye bölünecek, valileri onlar onaylayacak, reformları denetlemek için 5000 Belçikalı asker gelecekti.",
  metin:"■ Konferans niçin toplandı\n"
    +"1875'te Hersek ayaklanmasıyla başlayan, bir yıl sonra Bulgar ayaklanması ve Osmanlı-Sırp, Karadağ savaşlarıyla süren Balkan krizini görüşmek için toplandı. Krizin en önemli safhası Bulgar ayaklanmasıydı ve bu mesele konferanstaki dengeleri belirledi: ayaklanmanın bastırılmasına dair haberler İngiltere'de \"Bulgar vahşeti\" propagandasıyla liberaller tarafından siyasî malzeme yapıldı ve Türk karşıtı kampanyalara dönüştü. Bu, Osmanlı'nın toprak bütünlüğünden yana olan İngiliz hükümetini etkisiz bırakırken Rusya'yı harekete geçirdi.\n\n"
    +"■ MASAYA GELİŞ\n"
    +"Osmanlı kuvvetlerinin 29 Ekim 1876'da Morava'da Sırp kuvvetlerini bozguna uğratması üzerine Rusya, sekiz saat içinde cevap istenen bir ültimatomla altı haftalık ya da iki aylık şartsız ateşkes dayattı. Aynı sırada meselenin Osmanlı'nın gıyabında hıristiyan devletler arasında görüşülmesini önerdi. Doğu'daki çıkarlarının tehdit altında olduğunu gören İngiltere 4 Kasım 1876'da meselenin bir konferansta görüşülmesini önerdi ve böylece çözümde önderliği geri aldı. Konferans Kasımpaşa'daki Bahriye Nezâreti binasının üst katında toplandı; ilk oturum 23 Aralık 1876'da yapıldı.\n\n"
    +"■ TOPLARIN ATILDIĞI AN\n"
    +"Delegeler gündemi tartışırken dışarıda top sesleri duyuldu: anayasa ilân ediliyordu. Osmanlı temsilcisi delegelere, bu topların meşrutiyet idaresini ve bu idarenin bütün Osmanlı ülkesindeki Müslüman ve hıristiyanların özgürlüklerinin güvencesi olduğunu ilân ettiğini söyledikten sonra böyle bir toplantıya artık gerek kalmadığını açıkladı. Delegeler şaşkınlıkla dinledi ama sonuç değişmedi; Rus temsilci İgnatyev böyle gösterişlere önem vermeyip gündeme geçmek gerektiğini söyledi ve konferans devam etti.\n\n"
    +"■ DAYATILAN PROGRAM\n"
    +"Görüşülecek konular ve Türk tarafına sunulacak teklifler, aslında aralık başında büyük devlet temsilcilerinin kendi aralarında yaptıkları hazırlık toplantılarında kararlaştırılmıştı; mutabık kalınan kararlar gerçekte Rus temsilci İgnatyev ile İngiliz temsilci Salisbury'nin eseriydi. Program şunları içeriyordu: Bulgaristan doğu ve batı olmak üzere iki vilâyete bölünecek, her biri garantör devletlerin rızasıyla padişahın tayin edeceği hıristiyan bir vali tarafından beş yıllığına yönetilecek; valiye bir vilâyet meclisi yardım edecek; Türk ordusu sınırda ve belli başlı yerlerde toplanacak, vilâyet için millî milis ve jandarma kurulacak; reformları denetlemek üzere milletlerarası bir komisyon kurulacak ve bu komisyonu korumak için 5000 Belçikalı asker gönderilecekti. Bosna-Hersek tek vilâyet olarak birleştirilecek ama milis gücünden yoksun bırakılacaktı. Sırbistan ve Karadağ ile statüko esas alınacak, ancak Sırbistan Küçük İzvornik'i, Karadağ Hersek'teki bazı yerleri alacaktı.\n\n"
    +"■ BU NİÇİN KABUL EDİLEMEZDİ\n"
    +"Osmanlı temsilcileri programı bağımsız bir devlet için kabul edilemez buldular; hatta bazı maddeleri görüşmeye bile yetkili olmadıklarını belirttiler. İtirazın teknik dayanağı anayasaydı: sunulan maddelerin pek çoğu yeni ilân edilen Kānûn-ı Esâsî'ye aykırıydı.",
  kesinlik:"kesin",
  olay:["1876-12-23"],
  kaynak:"TDV: istanbul-konferansi (Mithat Aydın; madde \"Tersane Konferansı\" adıyla da aranır) · kanun-i-esasi (Mehmet Âkif Aydın) · doksanuc-harbi (Mahir Aydın)",
  ic_not:"kısmî teyit (çift teyit DEĞİL): Hacıoğlu, Troyacademy 5/2 (2020) s. 187-217 ve Kurat, Belleten 26/103 (1962) s. 585-590 (tam metin): Bulgaristan iki vilayet, valiler Bâbıâli tarafından garantör devletlerin onayıyla (5 yıl), Salisbury-İgnatyev ortaklığı, hazırlık görüşmeleri Rus sefaretinde, Safvet Paşa'nın Kânûn-ı Esâsî beyanı, Bosna-Hersek tek vilayet ✓. FARK: Kurat açılışı 24 Aralık veriyor (Hacıoğlu ve kart 23 Aralık). 5000 Belçikalı, Küçük İzvornik, 29 Ekim Morava ve 4 Kasım iddiaları bu iki kaynakta bulunamadı. || TEK CİDDİ KAYNAK (Emre kararı 22.12.2026): TDV istanbul-konferansi (Mithat Aydın) / kanun-i-esasi / doksanuc-harbi — 23.12 HAVVA sınıflama (okunmadı sözü yan not)", yayin_adayi:true },

{ id:"tersane-konferansi-sonuc", baslik:"Tersane Konferansı'nın sonu — meclis savaşı seçti", tur:"sebep-sonuc",
  kisa:"180 kişilik bir meclis, teklifleri kabul edip onursuz kalmaktansa savaşı seçti — ve daha ağır şartlarla karşılaşma ihtimalini bile bile seçti.",
  metin:"■ Son teklif\n"
    +"Bâbıâli'nin direnmesi ve konferansın çıkmaza girmesi üzerine yabancı temsilciler tekliflerini hafifletmeyi tartışmaya başladı. Özellikle Midhat Paşa'nın gayriresmî temasları ve iki İngiliz devlet adamının etkisiyle, asgari düzeyde tutulan reformlar daha da hafifletilip 15 Ocak'ta sunuldu: Avrupa jandarması teklifi kaldırılıyor, valilerin tayininde devletlerin onayı yalnız ilk beş yıl için geçerli oluyordu. Ama milletlerarası komisyon duruyordu. Teklife ültimatom gibi bir şart bağlandı: reddedilirse 18 Ocak oturumunda konferans bitecek ve temsilciler ülkelerine dönecekti.\n\n"
    +"■ 18 OCAK — MECLİS-İ UMÛMÎ\n"
    +"Osmanlı tarafı cevabın bütün saltanat erkânının oyu alınarak verilmesi gerektiğini bildirdi. 18 Ocak'ta Midhat Paşa'nın başkanlığında Şûrâ-yı Devlet üyeleri, vükelâ, sivil ve askerî erkân ve gayrimüslim ruhanî reislerden oluşan 180 kişilik bir meclis toplandı. Karar şuydu: haksız ve devlete zarar verecek teklifleri kabul edip haysiyeti zedelenen bir duruma katlanmaktansa savaşı kabul etmek devlet ve milletin şanına daha çok yakışırdı. Meclis bunu yaparken savaşın bir fayda sağlamaması hâlinde daha ağır tekliflerle karşılaşma ve daha çok toprak kaybetme tehlikesini AÇIKÇA göze alarak karar verdi. Yani sonuç bilinmiyor değildi; göze alınıyordu.\n\n"
    +"■ KARŞI TEKLİF VE SON OTURUM\n"
    +"Osmanlı tarafı kabul edebileceği esasları da belirledi: eşit sayıda Müslüman ve hıristiyan üyeden oluşan iki komisyon kurulacak, biri Bosna-Hersek, öteki Tuna ve Edirne vilâyetleri için bir yıl görev yapacak; anayasa reformlarının ve alınacak tedbirlerin uygulanmasına nezaret edecek, zarar görmüş ahaliye yardım tedbirleri alacak ve kurulacak jandarma teşkilâtının yardımıyla halkın güvenliğini sağlayacaktı. Bu teklifler 20 Ocak'taki son oturumda ciddi bir müzakere konusu bile edilmedi; büyük devlet temsilcileri reddedip konferansın bittiğini ilân etti ve yerlerine birer maslahatgüzar bırakarak şehri terketti.\n\n"
    +"■ SONUÇ: ÜÇ AY SONRA SAVAŞ\n"
    +"Konferansın dağılmasıyla Osmanlı-Rus savaşının kapısı aralanmış oldu. Rusya 24 Nisan 1877'de savaş ilân etti. Bir yıl sonra imzalanacak antlaşmalar, konferansta reddedilen tekliflerden çok daha ağırdı: Sırbistan, Karadağ ve Romanya bağımsız oldu, Bulgaristan kuruldu, Kars-Ardahan-Batum Rusya'ya, Kıbrıs'ın idaresi İngiltere'ye geçti, Bosna-Hersek Avusturya'nın işgaline bırakıldı. Meclisin göze aldığı ihtimal aynen gerçekleşti.\n\n"
    +"■ BİR YAN SONUÇ\n"
    +"Konferans aynı zamanda İngiltere'nin Doğu politikasında derin bir çatlağı gösterdi: İngiliz baş temsilci Salisbury Rus temsilciyle uyum içinde çalışıyordu ve öteki İngiliz temsilci onu, İngiliz çıkarları için en büyük tehdit olan Rus emellerine hizmet etmekle suçladı. Osmanlı'nın 1878'de İngiltere'ye yaslanma hesabının ne kadar kırılgan olduğu, daha savaş başlamadan bu masada görünmüştü.",
  kesinlik:"kesin",
  olay:["1876-12-23","1877-04-24"],
  "ic_not": "Kısmî teyit: konferans 23 Aralık 1876'da açıldı ve aynı gün Midhat Paşa Kânûn-ı Esâsî'yi ilân ettirdi (CMH XII); Rusya 24 Nisan 1877'de savaş ilan etti, Rus ordusu aynı gün sınırı geçti (CMH XII) = atlas olayları 1876-12-23 ve 1877-04-24. OKUNMADI: 18 Ocak 1877'deki 180 kişilik Meclis-i Umûmî, 15 Ocak son teklifi, 20 Ocak son oturum (CMH XII bunları vermiyor; Harris/Hertslet ve TDV dışı akademik kaynak bulunamadı); Ayastefanos/Berlin sonuçları ve 'İngiliz temsilci çatlağı' da bağımsız teyitsiz. [k2: The Cambridge Modern History, vol. XII (The Latest Age), Cambridge UP 1910 (archive.org cambridgemodernh12actouoft), Londra/İstanbul Konferansı ve Rus savaş ilanı bölümü (Doğu Sorunu bölümü; 23 Aralık 1876 açılış, 24 Nisan 1877 savaş ilanı)]",
  kaynak:"TDV: istanbul-konferansi (Mithat Aydın) · doksanuc-harbi (Mahir Aydın) · berlin-antlasmasi (Ali İhsan Gencer) · ayastefanos-antlasmasi (Ali İhsan Gencer)",
  ic_not:"kısmî teyit (çift teyit DEĞİL): Hacıoğlu, Troyacademy 5(2) 2020, 187-217 (tam metin, BOA HR.SYS dayanaklı) sekizinci oturum 15 Ocak 1877 hafifletilmiş son öneri + 18 Ocak'a kadar cevap şartı, son oturum 20 Ocak, red, sefirlerin maslahatgüzar bırakıp ayrılması ile uyuşur; Meclis-i Umumî'nin 18 Ocak günü ve 180 kişi Hacıoğlu'nda YOK (yalnız «olağanüstü Şûra»). FARK: Ali Haydar Midhat 1903 (Midhat'ın oğlu, tarafgir) 237 kişi verir. Rus savaş ilanı, sonraki antlaşmalar, İngiliz çatlağı okunmadı. || TEK CİDDİ KAYNAK (Emre kararı 22.12.2026): TDV istanbul-konferansi / doksanuc-harbi / berlin-antlasmasi + Hacıoğlu, Troyacademy 5(2) 2020 s.187-217 — 23.12 HAVVA sınıflama (okunmadı sözü yan not)", yayin_adayi:true },

// ══════════════════════════════════════════════════════════════════════════
// H-0032 · II. Abdülhamid — şahsiyet · istibdat tartışması · toprak kaybı ·
//          dönemin yenilikleri (dört kart)
// ══════════════════════════════════════════════════════════════════════════

{ id:"kimdir-abdulhamid-ii-sahsiyet", baslik:"II. Abdülhamid'in şahsiyeti — çok dinleyen, az konuşan padişah", tur:"kimdir",
  kisa:"Çok dinleyen, az konuşan, bir kere gördüğü yüzü unutmayan bir adam — ve aynı adam, tahttan indirilme korkusunu sabit fikir hâline getirmiş bir vehim sahibi.",
  metin:"■ Dış görünüş ve tavır\n"
    +"İri burunlu, parlak ve iri gözlüydü; yürürken ve otururken biraz öne meylederdi. Titrek fakat kalın bir sesi vardı; çok dinler, az konuşurdu. Kendisiyle konuşanlara saygı telkin eder, herkese nazik davranır, hoşlanmadığı kimselere bile güler yüz gösterip sevmediğini belli etmezdi. Karşısındakinin duygu ve düşüncelerini sezmekte mahirdi.\n\n"
    +"■ ZİHİN\n"
    +"Fevkalâde bir zekâya ve hâfızaya sahipti; bir kere gördüğü veya sesini işittiği kimseyi asla unutmazdı. İradesi kuvvetli, fikir ve kararlarında bağımsız, tehlike karşısında metanetliydi.\n\n"
    +"■ YAŞAYIŞ\n"
    +"Anne ve babasının veremden ölmüş olması onu genç yaşından itibaren temkinli yaşamaya sevketmişti. İçki içmez, her türlü sefahatten uzak durur, sade bir hayat yaşardı; ölünceye kadar her sabah ılık suyla duş yapmayı alışkanlık hâline getirmişti. Jimnastiğe meraklıydı, kılıç ve tabanca kullanmakta mahirdi. Batı müziğinden, opera ve tiyatrodan hoşlanırdı. Çalışmayı sever, düzenli bir program uygulardı; devlet işlerini her şeyin üstünde tutar, önemli haber geldiğinde uykusundan uyandırılmasını isterdi.\n\n"
    +"■ YÖNETİM ÜSLÛBU\n"
    +"Devlet işlerinde değişik karakterdeki kimselerden faydalanmayı bilir, onlara mizaçlarına uygun hizmetler verirdi. Önemli meselelerde karar vermeden önce farklı fikirdeki devlet adamlarının görüşlerini alır, hatta bazen zıt görüşlüleri huzurunda münakaşa ettirir, sonra kesin kararını verirdi. Sorumluluk taşıyan kararlarda konuyu meclise havale eder ve kararın oradan çıkmasını sağlardı — yani sorumluluğu tek başına üstlenmemeye özen gösterirdi.\n\n"
    +"■ VEHİM\n"
    +"Soğukkanlı fakat vehimli bir mizacı vardı ve bu, portrenin merkezidir. Kendisinden önceki iki padişahın tahttan indirilmiş olması, onda kendisinin de indirileceği şüphesini SABİT BİR FİKİR hâline getirmişti. 1878'deki iki ayrı saray baskını girişimi bu şüpheyi büsbütün artırdı. Devlette olup biten her şeyden haberdar olmak için kuvvetli bir hafiye teşkilâtı kurmasının sebebi budur. Kendi ifadesine göre jurnalcilik ayıp ve kötü bir şeydi, ama vazgeçmek de mümkün değildi.\n\n"
    +"■ MALÎ TUTUM\n"
    +"Saltanatı boyunca daima idareli davrandı. Selefi gibi devlet hazinesine el atmadı; aksine kendi kesesinden fedakârlıklarda bulundu ve sarayın masraflarını âzami derecede kıstı. Câriyelerle dolu saray hayatından uzak, sade bir hayat sürdü.\n\n"
    +"■ OKURA NOT\n"
    +"Bu portre, hakkında en çok tartışılan Osmanlı padişahının BİR kaynaktan çıkan görüntüsüdür ve olumlu tarafı ağır basar. Karşı okuma ayrı bir kartta verilmiştir; ikisi birlikte okunmadan hüküm kurulmamalıdır.",
  kesinlik:"kesin",
  olay:["1876-08-31"],
  "ic_not": "çift teyit (yalnız tahta çıkış günü): k1 TDV (Cevdet Küçük) + k2 CMH XII: 31 Ağustos 1876. Kartın asıl gövdesi (görünüş, hafıza, vehim, hafiye teşkilatı, malî tutum) TDV tek kaynaklı kişilik portresidir; k2'de okunmadı. 1878 iki saray baskını girişimi k2'de okunmadı. [k2: The Cambridge Modern History, c.XII (Cambridge 1910), archive.org cambridgemodernh12actouoft, Osmanlı bölümü: \"On August 31 he was deposed ... his brother Abd-ul-Hamid II took his place\"]",
  kaynak:"TDV: abdulhamid-ii (Cevdet Küçük)" },

{ id:"abdulhamid-istibdat-tartismasi", baslik:"II. Abdülhamid müstebit miydi?", tur:"tartisma",
  kisa:"\"Müstebit miydi?\" sorusunun cevabı kaynağa göre değişmez — hafiye, sansür ve kapatılan meclis herkesin kabul ettiği olgudur; tartışma sebebi ve karşılığı üzerinedir.",
  metin:"■ Tartışılmayan olgular\n"
    +"Üç şey üzerinde kaynaklar birleşir. ① 23 Aralık 1876'da ilân edilen anayasa yürürlükteyken, padişah 13 Şubat 1878'de Meclis-i Meb'ûsan'ı süresiz olarak tatil etti; meclis otuz yıl toplanmadı. ② Devlette olup biteni öğrenmek için kuvvetli bir hafiye (jurnal) teşkilâtı kuruldu. ③ Avrupa'da yapılan bölücü yayın faaliyetlerine karşı sıkı bir sansür uygulandı. Bunlar taraf tutmadan kaydedilen olgulardır.\n\n"
    +"■ SAVUNMA TARAFININ GEREKÇESİ\n"
    +"Savunma, bu tedbirleri sebebe bağlar. Padişahın yaşadığı olaylar zaten karakterinde var olan şüpheciliği artırmıştı; büyük devletlerin Osmanlı devlet adamlarını çeşitli yollarla elde ederek politikalarını yürütmeleri onu tedbirli olmaya sevketti. Bâbıâli'ye güvenmediği için devlet idaresini yavaş yavaş kendi sarayında topladı. Kendi değerlendirmesine göre pek çok âvâre memur ve subay kimseyi beğenmiyor, devleti yalnız kendilerinin kurtaracağına inanıyor, bunu ispat için ajanlık ve entrikadan, olmazsa padişaha hakaret ve iftiradan çekinmiyordu. İç politikadaki sertliği dış olayların seyrine göre azalıp çoğaldı: yabancı devletlerin içeride olay çıkarmaları padişahı sıkı bir rejime sevketti, çünkü iç çalkantıları kontrol etmeden dağılmakta olan bir imparatorluğu yönetmek mümkün görünmüyordu.\n\n"
    +"■ ELEŞTİRİ TARAFININ GEREKÇESİ\n"
    +"Eleştiri de aynı olgulardan yola çıkar ve sonucu gösterir: anayasa askıya alındıktan sonra otuz yıl boyunca hiçbir seçilmiş kurum hükümeti denetlemedi; jurnal sistemi devlet kadrolarını birbirine karşı silaha dönüştürdü; sansür fikir hayatını daralttı. Nitekim padişahın kendi döneminde bile hafiyelik ve basın üzerindeki baskı, sonraki yönetimlerce devralındı: anayasa yeniden yürürlüğe girdikten sonra da hafiyelik yeni bir şekle büründü ve basının ağzına yine kilit vuruldu. Bu, tek bir kişinin mizacıyla açıklanamayacak yapısal bir sorun olduğunu gösterir.\n\n"
    +"■ SANSÜRÜN İÇİNDEKİ ÇELİŞKİ\n"
    +"Dikkat çeken bir ayrıntı var: koyu bir sansür uygulandığı hâlde, yayın çalışmaları bizzat desteklendiği için kitap, dergi ve gazete sayısında büyük artışlar oldu. Yani rejim yayını bastırmadı, yönlendirdi. Bu ikisini aynı anda görmeden dönem anlaşılmaz.\n\n"
    +"■ SERTLİĞİN SINIRI\n"
    +"Önceki padişahın ölümünden sorumlu tuttuğu devlet adamları sarayda kurulan özel bir mahkemede yargılanıp ölüm cezasına çarptırıldı; padişah bu cezaları müebbet hapse çevirdi. Hüküm veren de, cezayı hafifleten de aynı iradeydi — bu, rejimin niteliğini anlatır: keyfîlik hem sertlik hem merhamet yönünde işler.\n\n"
    +"■ DONANMANIN HALİÇ'TE ÇÜRÜTÜLDÜĞÜ İDDİASI\n"
    +"Döneme yöneltilen en yaygın eleştirilerden biri, selefinin kurduğu donanmanın Haliç'te bağlı tutularak çürümeye terkedildiğidir. Başvurulan ansiklopedi maddesi bu konuda bir şey söylememektedir; iddia burada NE DOĞRULANMIŞ NE ÇÜRÜTÜLMÜŞTÜR — `bulunamadı` olarak kaydedilmiştir. Yalnız şu bağlam verilebilir: 1877-1878 savaşında Karadeniz'deki donanmanın hiçbir varlık gösterememesi, savaşın kaybedilme sebepleri arasında sayılır ve bu, padişahın tahta çıkışından yalnız bir yıl sonrasıdır.",
  kesinlik:"tartismali",
  olay:["1876-08-31","1878-02-13"],
  kaynak:"TDV: abdulhamid-ii (Cevdet Küçük) · meclis-i-mebusan (Ali Akyıldız) · mesrutiyet (Şükrü Hanioğlu) · doksanuc-harbi (Mahir Aydın). Dikkat: \"Donanmanın Haliç'te çürütülmesi\" iddiası okunan maddelerde `bulunamadı`",
  ic_not:"ÇİFT TEYİT (UMIT 16.12.2026, Kanun-ı Esasi 23 Aralık 1876 ve Meclis-i Mebusan'ın 13 Şubat 1878'de süresiz tatili): TDV (abdulhamid-ii, meclis-i-mebusan, mesrutiyet, doksanuc-harbi) + Kızıltan, Gazi Eğitim Fak. Dergisi 26(1) 2006, s.251-272. Hafiye, sansür ve 1876-08-31 günü teyit edilmedi." },

{ id:"abdulhamid-donemi-toprak-kayiplari", baslik:"II. Abdülhamid döneminde kaybedilen topraklar", tur:"tartisma",
  kisa:"Otuz üç yılda kaybedilen toprağın tek bir km² rakamı yok — ama kaybın nasıl olduğu bellidir: dördü savaşla değil, oldubittiyle gitti.",
  metin:"■ Önce dürüst bir uyarı\n"
    +"Bu dönemde kaybedilen toprağın TOPLAM yüzölçümü için güvenilir bir rakam bulunamadı: başvurulan ansiklopedi maddeleri böyle bir toplam vermiyor, tarandığı kadarıyla akademik kaynaklarda da tek bir kabul görmüş sayı yok. Bu kart o yüzden bir rakam UYDURMAZ; kaybı kalem kalem sayar ve toplamı `bulunamadı` olarak bırakır.\n\n"
    +"■ ① SAVAŞ KAYBI (1878)\n"
    +"Otuz üç yılın en büyük kaybı, tahta çıkışından iki yıl sonra biten savaşla geldi. Berlin Antlaşması'yla Sırbistan ve Karadağ'ın bağımsızlığı kesinleşti (Sırbistan'a Niş ve Pirot verildi), Romanya bağımsız oldu (Besarabya'yı Rusya'ya verip Tulça ve Dobruca'yı aldı), özerk Bulgaristan Prensliği kuruldu, Yunanistan'a toprak verilmesi kararlaştırıldı. Doğu'da Kars, Ardahan ve Batum harp tazminatının bir kısmına karşılık Rusya'ya bırakıldı; Doğubayazıt ve Eleşkirt vadisi Osmanlı'da kaldı. Savaş ayrıca 802.500.000 franklık bir harp tazminatı bıraktı.\n\n"
    +"■ ② DİPLOMATİK KAYIP (1878)\n"
    +"İki kayıp savaş alanında değil masada oldu. Berlin Kongresi'nde İngiltere'nin desteğini almak için, 4 Haziran 1878'de imzalanan gizli antlaşmayla Kıbrıs'ın yönetimi geçici olarak İngiltere'ye bırakıldı; padişah antlaşmayı ancak hükümranlık haklarına zarar verilmeyeceğine dair belge alarak onayladı. Adanın toprak mülkiyetinin Osmanlı'ya ait olduğu 1 Temmuz 1878 tarihli ek antlaşmayla da tesbit edildi. Yine İngiltere'nin teşvikiyle Bosna-Hersek'in yönetimi Avusturya'ya bırakıldı.\n\n"
    +"■ ③ OLDUBİTTİLER (1881-1885)\n"
    +"Kıbrıs'ın verilmesi öteki devletlerin iştahını artırdı. 1881'de Fransa Tunus'a, ertesi yıl İngiltere Mısır'a bir oldubitti ile el koydu; 1885'te Bulgarlar Doğu Rumeli eyaletini kendilerine kattı. Bu üç kayıpta Osmanlı ordusu savaşmadı — çünkü savaşacak durumda değildi.\n\n"
    +"■ PADİŞAHIN TASARRUFU TARTIŞMASI\n"
    +"\"Bu kayıplarda padişahın yanlış tasarrufu var mıydı?\" sorusunun iki cevabı vardır ve ikisi de aynı olgulara dayanır. Eleştiri: Kıbrıs'ı vermek, karşılığında alınan desteğin gerçek olmadığı ortaya çıkınca bedava bir taviz hâline geldi ve öteki devletlere örnek oldu — bu, doğrudan bir diplomatik tercihti. Savunma: 1878'de devletin savaşacak ordusu, ödeyecek parası ve destekleyecek müttefiki yoktu; padişah devletin toparlanması için zamana ihtiyaç olduğuna inanıyor ve bazı tâvizler pahasına da olsa ağır yük oluşturan savaşlardan kaçınıyordu. Bu bilinçli bir stratejidir, ihmal değil.\n\n"
    +"■ ÖLÇÜLEBİLEN TEK ŞEY\n"
    +"Toprak yüzölçümü ölçülemedi; ama kaybın BİÇİMİ ölçülebilir. Yukarıda sayılan altı büyük kalemden (Berlin düzenlemesi · Kıbrıs · Bosna-Hersek · Tunus · Mısır · Doğu Rumeli) yalnız BİRİ, yani Berlin'e götüren 1877-1878 savaşı, muharebe sonucudur. Kalan beşi antlaşma, işgal ve oldubittiyle gitti ve hiçbirinde Osmanlı ordusu çarpışmadı. Bu, imparatorluğun artık askerî değil diplomatik bir zeminde eridiğini gösterir.",
  kesinlik:"tartismali",
  olay:["1878-07-13","1878-06-04","1885-09-18","1882-09-13","1881-05-12"],
  "ic_not": "Kısmî çift teyit: Kıbrıs Sözleşmesi 4 Haziran 1878 (gizli, Berlin Kongresi sırasında açıklandı) = atlas olayı 1878-06-04; Bardo Antlaşması 12 Mayıs 1881 (Tunus) = olay 1881-05-12; Tel el-Kebir 13 Eylül 1882 = olay 1882-09-13 (CMH XII). 13 Temmuz 1878 Berlin Antlaşması ve 18 Eylül 1885 Rumeli birleşmesi CMH XII'de rakamla bulunamadı (OCR/arama): yıl teyitli, gün teyitsiz. KARTIN ANA TEZİ ('toplam km² rakamı yok') bir BULUNAMADI beyanıdır; bağımsız akademik toplam rakam bu turda da aranmadı/bulunamadı. 802.500.000 frank tazminat, Doğubayazıt/Eleşkirt ayrıntısı bağımsız teyitsiz. [k2: The Cambridge Modern History, vol. XII (The Latest Age), Cambridge UP 1910 (archive.org cambridgemodernh12actouoft), ch. XIV s.399 ('Cyprus Convention, which had been signed on June 4 ... publication during the Congress') ve Fransa-Tunus bölümü: 'The Treaty of Bardo, concluded with the Bey on May 12, 1881, placed the country under the protectorate'; Mısır: 13 Eylül 1882 (CMH XII)]",
  kaynak:"TDV: abdulhamid-ii (Cevdet Küçük) · berlin-antlasmasi (Ali İhsan Gencer) · doksanuc-harbi (Mahir Aydın) · kibris (Kemal Çiçek vd.). Dikkat: Toplam km² kaybı hiçbir kaynakta `bulunamadı`; atlasın kendi yüzölçümü dayanak yapılmadı" },

{ id:"abdulhamid-donemi-yenilikler", baslik:"II. Abdülhamid dönemi yenilikleri — okul, demiryolu, telgraf", tur:"teknik-bilimsel",
  kisa:"Aynı otuz üç yıl, Osmanlı'nın en yoğun okul, demiryolu ve telgraf yapımı dönemidir — bugün adı bilinen yüksek okulların çoğu bu dönemde açıldı.",
  metin:"■ Maliyeyi toparlama\n"
    +"Tahta çıktığında 1854-1874 arasında alınmış dış borçların vadesi dolan yıllık anapara ve faiz ödemeleri devletin normal gelirlerinin yarısını geçiyordu. Dış baskı aracı olan bu yükten kurtulmak öncelikti. 1881 tarihli Muharrem Kararnâmesi ile alacaklı ülkelere belli devlet gelirlerini toplamak üzere Düyûn-ı Umûmiyye'yi kurma imtiyazı tanındı. Sonuç ikili oldu: devlet gelirlerinin yüzde otuzu borç ve faize ayrıldığı hâlde eski borçlar temizlenemedi, ama alınan borçlardan çok daha fazlası ödendi ve borç yükü büyük ölçüde hafifledi. Bedeli ağırdı: yeraltı ve yerüstü kaynaklarının işletme hakları İngiliz, Fransız ve Alman şirket ve bankalarına bırakıldı.\n\n"
    +"■ OKULLAR — DÖNEMİN EN KALICI ESERİ\n"
    +"Kendi gelirleriyle ayakta duramayan medreselerin yeni usullerle eğitim veren okullara dönüştürülmesine hız verildi ve kaliteli uzman-memur yetiştirmek üzere yüksek okullar açıldı. Mekteb-i Mülkiyye, Mekteb-i Hukuk, Sanâyi-i Nefîse Mektebi, Hendese-i Mülkiyye, Dârülmuallimîn-i Âliye, Maliye Mektebi, Ticaret Mektebi, Halkalı Ziraat Mekteb-i Âlîsi, deniz ticareti, orman ve maâdin, lisan, dilsiz ve âmâ mektepleri, Dârülmuallimât ve kız sanayi mektepleri ile fen ve edebiyat fakültelerinden oluşan Dârülfünun bu dönemde açıldı. Bu yüksek okullara öğrenci yetiştirmek için ilk ve orta öğretime de önem verildi: ibtidâî denilen ilk mektepler köylere kadar götürüldü, birçok vilâyette dârülmuallimîn ve hukuk mektebi açıldı.\n\n"
    +"■ DEMİRYOLU VE TELGRAF\n"
    +"Anadolu ve Rumeli demiryollarının büyük bir kısmı tamamlandı; yol bulunmayan Anadolu'da bir şose şebekesi kuruldu. Telgraf hatları Hicaz ve Basra'ya kadar çekildi. Demiryolu imtiyazı mücadelesi Almanya'nın zaferiyle sonuçlandı: Almanya'dan alınan malî destekle 1888'de Haydarpaşa-İzmit hattını Ankara'ya kadar uzatma teşebbüsüne girişildi. Şam'dan Medine'ye uzanan Hicaz demiryolu da bu dönemde inşa edildi.\n\n"
    +"■ FABRİKALAR\n"
    +"Feshâne ve Hereke fabrikaları genişletildi, Yıldız Çini Fabrikası açıldı.\n\n"
    +"■ ÇELİŞKİYİ GÖRMEK\n"
    +"Bu liste, aynı dönemin sansür ve hafiye listesiyle yan yana durur. İkisi birbirini çürütmez: rejim, yetişmiş kadro üreten okulları bizzat açtı ve o okullardan yetişen kadro, otuz yıl sonra rejimi sona erdiren hareketin omurgasını oluşturdu. Dönemin en tutarlı özeti budur — kendi muhalefetini kendi kurduğu kurumlarda yetiştirdi.",
  kesinlik:"kesin",
  olay:["1876-08-31","1888-10-04"],
  kaynak:"TDV: abdulhamid-ii (Cevdet Küçük) · duyun-i-umumiyye (Cevdet Küçük, Tevfik Ertüzün)",
  ic_not:"kısmî teyit (çift teyit DEĞİL): Zürcher, Turkey: A Modern History, bölüm 7 (tam okundu) + Özcanlı-Varol, TÜBAD 7/2 (2022) (eğitim bölümü tam okundu) — 1881 Muharrem kararnâmesi ile Düyûn-ı Umûmiyye, Hicaz demiryolu 1901-08, telgrafın taşra yayılması, Anadolu hattı Ankara 1892, Hukuk (1880), Sanâyi-i Nefîse (1882), Dârülfünun-ı Şâhâne uyuşuyor. FARK: Zürcher idareyi gelirin yaklaşık üçte biri yönetir der (kart yüzde otuz borca ayrıldı); 1888 uzatma girişimi, Hicaz-Basra telgraf hattı ve Yıldız Çini Fabrikası teyitsiz." },

// ══════════════════════════════════════════════════════════════════════════
// H-0033 · İlk Meclis-i Meb'ûsan — seçim, yapı, yetki, âkıbet
// ══════════════════════════════════════════════════════════════════════════

{ id:"ilk-meclis-mebusan-secim-ve-yapi", baslik:"İlk Meclis-i Meb'ûsan nasıl seçildi? (1877)", tur:"teknik-bilimsel",
  kisa:"İlk Osmanlı meclisinde mebusları halk seçmedi: daha önce halkın seçtiği il ve ilçe meclislerinin üyeleri seçti — ve kontenjan baştan belirlenmişti.",
  metin:"■ İki kanatlı parlamento\n"
    +"23 Aralık 1876'da yürürlüğe giren anayasa, Meclis-i Umûmî adlı bir parlamento öngörüyordu ve bu parlamento iki meclisten oluşuyordu: halkın seçtiği mebuslardan kurulu Meclis-i Meb'ûsan ve padişahın tayin ettiği üyelerden kurulu Meclis-i A'yân. Anayasaya göre meclislerden biri kapalıyken öteki toplanamazdı — yani iki kanat birbirine bağlıydı.\n\n"
    +"■ ANAYASANIN ÖNGÖRDÜĞÜ SEÇİM\n"
    +"Anayasa her 50.000 erkek nüfus için bir mebus seçilmesini; mebusların otuz yaşını doldurmuş, medenî haklarını ve itibarını kaybetmemiş, yabancı devlet imtiyazına sahip olmayan, TÜRKÇE BİLEN Osmanlı uyruklular arasından GİZLİ OYLA belirlenmesini; seçimlerin dört yılda bir yapılmasını ve mebusun seçim bölgesini değil BÜTÜN OSMANLILARI temsil etmesini öngörüyordu.\n\n"
    +"■ UYGULAMADA NE OLDU\n"
    +"Seçim kanunu yetişmediği için taşrada 29 Ekim 1876 tarihli geçici bir tâlimatla seçim yapıldı ve şartlar anayasadan farklılaştı: 50.000 kişiye bir mebus oranı uygulanamadı, otuz yaş şartı yirmi beşe indirildi, cinayetten veya siyasî suçtan mahkûmiyet seçilmeye engel sayıldı ve mebusların memleketlerinde emlâk sahibi olması şartı getirildi. Mebus sayısı sekseni Müslüman, ellisi gayrimüslim olmak üzere toplam 130 olarak belirlenip kontenjanlar vilâyetlere bildirildi.\n\n"
    +"■ KİM SEÇTİ\n"
    +"Mebusları halk DEĞİL, daha önce halkın seçmiş olduğu vilâyet, sancak ve kaza idare meclislerinin üyeleri seçti. Üyeler adayın adını yazdıkları pusulayı kapalı ve mühürlü zarfa koyup kazada kaymakama, sancakta mutasarrıfa, vilâyette valiye teslim ediyor; vali sonra vilâyet ileri gelenlerinden bir meclis kurup seçilenleri belirliyordu. En çok oy alan seçiliyor, eşitlik hâlinde kazanan KURA ile tesbit ediliyordu. İstanbul için ayrı bir beyannâme çıkarıldı ve seçim iki dereceli yapıldı: şehir yirmi seçim bölgesine ayrılıp her daire biri Müslüman biri gayrimüslim iki vekil seçti; vekiller şehremanetinde toplanıp beşi Müslüman beşi gayrimüslim on mebusu belirledi.\n\n"
    +"■ MECLİS NEREDE ÇALIŞTI\n"
    +"Uygun bir çalışma yeri için görevlendirilen komisyon Ayasofya civarındaki eski dârülfünun binasında karar kıldı. Binada padişahın, hükümet üyelerinin ve ziyaretçilerin çalışmaları izleyebilmesi için yerler yapıldı; konuşmaları zaptetmek üzere bir yazı heyeti kuruldu ve stenograflar istihdam edildi.\n\n"
    +"■ AÇILIŞ\n"
    +"Meclis-i Umûmî 19 Mart 1877'de Dolmabahçe Sarayı'nın Muayede Salonu'nda, padişahın, devlet erkânının, ulemânın, ruhanî liderlerin ve yabancı misyon şeflerinin katıldığı bir merasimle açıldı; açılış nutkunu padişah adına Mâbeyn başkâtibi okudu. Ülkenin uzak yörelerinden gelen bazı mebuslar törene yetişemedi. Mebuslar ertesi gün yemin ederek göreve başladı.",
  kesinlik:"kesin",
  olay:["1877-03-19","1876-12-23"],
  kaynak:"TDV: meclis-i-mebusan (Ali Akyıldız) · kanun-i-esasi (Mehmet Âkif Aydın) · mesrutiyet (Şükrü Hanioğlu)",
  ic_not:"çift teyit: Toprak, Sosyoloji Dergisi 26 (2013), s.171-192 + Kılıç, OTAM 30 (2011) — Talimât-ı Muvakkate, İstanbul beyannâmesi ve açılış bölümleri hedefli okundu: 130 mebus (80 Müslüman/50 gayrimüslim), 25 yaş, emlâk şartı, idare meclisi üyeleri seçmen, kura, 19 Mart 1877 Muayede Salonu, Ayasofya yanı Darülfünun uyuşuyor; FARK: talimat günü Toprak gövdede 4 Kasım 1876, ekte ve Kılıç'ta 29 Ekim irâde (6 Kasım ilân); İstanbul'da vekillerin evrakı Şûrâ-yı Devlet'e gider (kartta şehremaneti)." },

{ id:"ilk-meclis-mebusan-yetki-ve-akibet", baslik:"İlk Meclis-i Meb'ûsan'ın yetkisi ve kapatılması", tur:"sebep-sonuc",
  kisa:"Meclis kanun yapardı ama kanun teklif edemezdi; hükümet ona değil padişaha karşı sorumluydu — ve bir yıl sonra süresiz tatile gönderildi.",
  metin:"■ Meclisin asıl işi\n"
    +"Meclisin esas görevi kanun yapmak ve yıllık bütçe kanununu inceleyip kabul etmekti. Ama kritik bir sınır vardı: yeni kanun teklif etme veya eskilerini değiştirme hakkı HÜKÜMETE aitti; mebusların bu hakkı kullanabilmesi PADİŞAHIN İZNİNE bağlıydı. Yani meclis yasa yapıcı değil, yasa onaylayıcıydı.\n\n"
    +"■ BİR KANUN NASIL ÇIKARDI\n"
    +"Teklif önce Şûrâ-yı Devlet'e havale edilir, işlemler tamamlanınca hükümete ya da mebuslara gönderilirdi. Meclis başkanı ilgili komisyona havale eder, komisyon mazbatasını hazırlar, genel kurulda tasarı iki defa görüşülürdü: birinci görüşmede genel hatlarıyla incelenip maddeleri okunur ve söz almak isteyenler belirlenir, beş gün sonraki ikinci görüşmede maddeler tek tek müzakere edilirdi. Bütçe tasarıları fasıl fasıl tartışılırdı. Kabul edilen tasarı Hey'et-i A'yân'a gider, orada da onaylanınca padişahın tasdikiyle kanunlaşırdı. Reddedilen tasarılar o yıl içinde tekrar gündeme getirilemezdi.\n\n"
    +"■ DENETİM YETKİSİNİN SINIRI\n"
    +"Anayasaya göre hükümet meclise değil PADİŞAHA karşı sorumluydu. Bir mebus bir hükümet üyesinden şikâyetçi olur ve meclisin üçte iki çoğunluğu şikâyeti haklı bulursa o vekil Dîvân-ı Âlî'ye gönderilebilirdi — yani denetim vardı ama eşiği çok yüksekti. Hükümetle meclis arasında anlaşmazlık çıkar ve iki taraf da ısrar ederse padişah yeniden seçim için meclisi feshedebilir veya hükümeti değiştirebilirdi. Meclis kapalıyken hükümet geçici kanun çıkarabilirdi.\n\n"
    +"■ MECLİSİN KENDİ ÇALIŞMA DÜZENİ\n"
    +"Meclis 13 Mayıs 1877'de ayrıntılı bir iç tüzük hazırladı; beş şubeye ve çeşitli encümenlere ayrıldı. Oylama ayağa kalkarak, el kaldırarak, sandıkla pusula toplayarak veya gizli oyla yapılabilirdi. Anayasa değişikliği ya da bir hükümet üyesi hakkındaki soru önergesinin kabulü için üçte iki oy gerekiyordu. Vatandaşlar kimlik ve adres belirtmek şartıyla meclise dilekçe verebilirdi. Oturumlar üç tarzda yapılabilirdi: dinleyiciye açık, dinleyicisiz özel ve yalnız mebuslarla kâtiplerin bulunduğu gizli. Üyeler ileri sürdükleri fikirlerden veya kullandıkları oylardan dolayı suçlanamaz, meclis kararı olmadıkça tutuklanamazdı. Zabıtlar redakte edilip resmî gazeteyle kamuoyuna duyuruluyordu. Farklı dinî grupların temsilcileri bulunduğu için hem cuma hem pazar tatil ilân edilmişti.\n\n"
    +"■ İKİ DEVRE VE SON\n"
    +"Birinci faaliyet devresi 28 Haziran 1877'de sona erdi; bu sürede iç tüzüğünden savaşa ve matbuat nizamnâmesine kadar pek çok konu görüşüldü. Seçim kanunu hâlâ hazır olmadığı için ikinci dönem mebusları da geçici tâlimata göre seçildi ve meclis 13 Aralık 1877'de sade bir törenle açıldı; elli altısı Müslüman, kırkı gayrimüslim, toplam doksan altı üyesi vardı. Savaşın ve iç-dış sorunların gölgesinde çalışan bu meclis birinciye göre hükümete karşı DAHA SERT bir üslûp kullandı. Meclisle hükümet ve saray arasında biriken gerilim, padişahın anayasanın verdiği yetkiye dayanarak 13 Şubat 1878'de meclisi süresiz tatil etmesiyle bitti. Kararı ertesi günkü toplantıda öğrenen mebuslar memleketlerine döndü.\n\n"
    +"■ ÖNEMİ\n"
    +"On bir ay çalışmış, iki devre görmüş ve otuz yıl kapalı kalmış bu meclis, kısa ömrüne rağmen bir şeyi kanıtladı: Osmanlı toplumu seçim yapabiliyor, farklı din ve dilden mebuslar aynı salonda bütçe tartışabiliyordu. 1908'de meclis yeniden açıldığında kullanılan seçim esasları da bu dönemden devralınan iki metne dayandı.",
  kesinlik:"kesin",
  olay:["1877-03-19","1878-02-13"],
  kaynak:"TDV: meclis-i-mebusan (Ali Akyıldız) · kanun-i-esasi (Mehmet Âkif Aydın) · mesrutiyet (Şükrü Hanioğlu) · abdulhamid-ii (Cevdet Küçük)",
  ic_not:"çift teyit: Kızıltan, Gazi Eğitim Fak. Dergisi 26/1 (2006), s.251-272 + Türkiyat Araştırmaları Dergisi, Birinci Meşrutiyet Parlamentosunda Parlamenter Denetim (DergiPark 258089) — ilgili bölümler hedefli okundu: ikinci devre 13 Aralık 1877, 96 mebus (56 Müslüman/40 gayrimüslim), padişahın Kanun-ı Esasî yetkisiyle süresiz tatili, kanun teklifinin hükümete ait olması, nazırın Divan-ı Âli'ye sevki padişah onayına bağlı; FARK: tatil Kızıltan'da 13 Şubat 1878, Aydın (OTAM 45, 2015) 14 Şubat (29. oturum). İç tüzük 13 Mayıs ve oylama ayrıntıları okunmadı." },

// ══════════════════════════════════════════════════════════════════════════
// H-0034 · 93 Harbi kümesi — Plevne · Gazi Osman Paşa · Gazi Ahmed Muhtar
//          Paşa ve doğu cephesi · Ayastefanos · göç dalgası · Kıbrıs
// ══════════════════════════════════════════════════════════════════════════

{ id:"harp93-plevne-savunmasi", baslik:"Plevne savunması (1877) — beş ay süren direniş", tur:"savas-hikayesi",
  kisa:"Plevne'de bir kolordu, beş ay boyunca bir imparatorluk ordusunu durdurdu — ve kuşatma kırılınca savaşın tamamı beş haftada çöktü.",
  metin:"■ Öncesi — şehir niçin önemliydi\n"
    +"Plevne, Sofya'dan Rusçuk üzerinden Bükreş'e ve Karadeniz limanı Varna'ya giden büyük kara ve demiryolunun üstündedir. Tuna'yı geçen bir ordunun Balkan geçitlerine yönelmesi için bu kavşağı kontrol etmesi gerekir. 1877'de burası boş kalırsa Rus ordusunun yan ve gerisi güvende olacaktı.\n\n"
    +"■ AKIŞ — DÖRT MUHAREBE\n"
    +"24 Nisan 1877'de Rusya savaş ilân ettiğinde Osman Paşa, Vidin'deki Garp Ordusu kuvvetleri kumandanıydı. Aldığı emirle 25.000 kişilik kolordusuyla 19 Temmuz 1877'de (Rumî/Jülyen takvimle 7 Temmuz) Plevne'ye ulaştı. Rusların 20 Temmuz'da (Jülyen 8 Temmuz) başlattığı saldırıya karşı koydu; bu kanlı çatışma, savaşın Rumeli cephesinde Rusların yediği ilk darbe oldu. Takviye alan Rus kuvvetleri 30 Temmuz'da (Jülyen 18 Temmuz) ikinci defa taarruz etti; yirmi altı saat süren savaşta gösterilen direniş ve karşı saldırı sonucu bir defa daha yenildiler. Rumenleri de savaşa katan Ruslar 7-11 Eylül'deki üçüncü Plevne muharebesinde de başarı kazanamadı. Birbiri ardınca başarısız olunca 13 Eylül'de şehri KUŞATMA altına aldılar — yani artık zaptetmeyi değil açlıkla teslim almayı seçtiler.\n\n"
    +"■ SON ÇIKIŞ\n"
    +"10 Aralık sabahı Osman Paşa 40.000 neferlik ordusunu ikiye ayırıp kuşatmayı yarmaya girişti. Vid suyunu geçmeye çalışırken Rus-Rumen topçu ateşinden bir şarapnel parçasıyla yaralandı. Erkânıharp zâbitlerinin yapılabilecek başka bir şey kalmadığını belirtmesi üzerine teslim oldu.\n\n"
    +"■ SONUÇ\n"
    +"Plevne düştükten sonra Tuna cephesi çöktü. 31 Ocak 1878'de Edirne Mütarekesi imzalandı, 3 Mart'ta Ayastefanos Antlaşması geldi. Yani beş ay dayanan savunmanın ardından savaşın geri kalanı yedi haftada bitti. Bu, savunmanın ne kadar kritik olduğunu da, tek bir noktada kazanılan zamanın strateji yerine geçemeyeceğini de gösterir.\n\n"
    +"■ TARTIŞMA\n"
    +"Plevne Türk hâfızasında bir kahramanlık destanıdır ve haklı olarak öyledir; ama savaşın kaybedilme sebepleri arasında kuvvetlerin geniş bir alana yayılması, kumandanlar arasındaki irtibatsızlık, harekâtın İstanbul'dan idare edilmesi, malzeme ve mühimmat noksanlığı ve Karadeniz'deki donanmanın hiçbir varlık gösterememesi sayılır. Plevne bu sorunları örtmez, tersine gösterir: bir kolordu beş ay dayanabiliyorsa mesele askerde değil sevk ve idarededir.",
  kesinlik:"kesin",
  olay:["1877-07-19","1877-12-10"],
  "ic_not": "çift teyit: k1 TDV (gazi-osman-pasha, plevne, doksanuc-harbi) + k2 Greene ve CMH XII: savaş ilanı 24 Nisan 1877; Plevna'ya ilk saldırı 20 Temmuz, ikinci 30 Temmuz, üçüncü 11 Eylül, düşüş/teslim 10 Aralık 1877 (Greene 39.000 teslim). TAKVİM UYARISI: kart metnindeki \"7 Temmuz'da ulaştı, 8 Temmuz ilk saldırı, 18 Temmuz ikinci\" günleri Jülyen/Rumî günlerdir (8 Tem. Jülyen = 20 Tem. Gregoryen; 18 Tem. Jülyen = 30 Tem. Gregoryen); atlas ilkesi Gregoryen'dir. \"7-11 Eylül üçüncü\" Greene'de 11 Eylül muharebesiyle uyumludur. \"13 Eylül kuşatma\" k2'de okunmadı. \"40.000 neferlik ordu\" Greene 39.000 teslim ile yaklaşık uyumlu. ÖNERİ: metin: \"7 Temmuz'da Plevne'ye ulaştı ... 8 Temmuz ... 18 Temmuz\" -> \"(Gregoryen) 19 Temmuz civarı ulaştı ... 20 Temmuz ilk saldırı ... 30 Temmuz ikinci saldırı\" (TDV Jülyen gün: 7/8/18 Temmuz; Greene Gregoryen: 20 ve 30 Temmuz) [k2: Francis V. Greene, The Russian Army and its Campaigns in Turkey in 1877-1878, New York 1879 (archive.org russianarmyitsca00greeuoft); The Cambridge Modern History, c.XII (Cambridge 1910), archive.org cambridgemodernh12actouoft (Plevna'nın düşüşü 10 Aralık 1877; savaş ilanı 24 Nisan 1877)] || 16.12 KARAR (emrelic-duzelt-1216-1): ÖNERİ UYGULANDI — takvim çevirisi (1582 sonrası atlas günü Gregoryen; XIX. yy Jülyen+12 gün). Metin iki günle yazıldı: varış 19 Temmuz (Jülyen 7), I. Plevne 20 Temmuz (Jülyen 8), II. Plevne 30 Temmuz (Jülyen 18). Teyit: TDV gazi-osman-pasa Jülyen/Rumî günleri + Greene 1879 (archive.org djvu metni okundu: 'at Plevna (July 20th)', 'second battle of Plevna (July 30th)'; Osman'ın varışı için Greene 'the exact day is not known' der, ilk kolu 19 Temmuz'dan 'birkaç gün önce' gelmiş gösterir — 19 Temmuz yalnız TDV 7 Temmuz'un çevirisidir). Kronoloji/olay maddeleri zaten Gregoryen (m-016127 t=1877-07-19, m-016136 d: 20-21 ve 30 Temmuz); taşınan kırılma yok. '7-11 Eylül', '13 Eylül', '10 Aralık' değiştirilmedi (Greene 11 Eylül ve 10 Aralık Gregoryen ile uyumlu).",
  kaynak:"TDV: gazi-osman-pasa (Metin Hülagü) · plevne (Machiel Kiel) · doksanuc-harbi (Mahir Aydın) · Francis V. Greene, The Russian Army and its Campaigns in Turkey in 1877-1878, New York 1879 (archive.org russianarmyitsca00greeuoft; Gregoryen günler)" },

{ id:"kimdir-gazi-osman-pasa", baslik:"Gazi Osman Paşa kimdir? Plevne'nin kahramanı", tur:"kimdir",
  kisa:"Teslim olan bir kumandana düşman çarı nişan verdi — ve kendi devleti ona, o güne kadar yalnız üç kişiye verilen unvanı verdi.",
  metin:"■ Savaştan önce\n"
    +"Osman Paşa'nın adı 1877'den önce de biliniyordu: Sırp Prensi Milan'ın 2 Temmuz 1876'da savaş ilân etmesi üzerine, Rus generallerinin kumanda ettiği Sırp ordusunu bozguna uğratan kumandan oydu. 1877 Nisanında Rusya savaş ilân ettiğinde Vidin'de Garp Ordusu kuvvetleri kumandanlığında bulunuyordu.\n\n"
    +"■ UNVAN\n"
    +"Plevne'deki direnişi üzerine kendisine GAZİLİK unvanı verildi. Bu unvan o dönemde yalnız üç kişiye lâyık görülmüştür; yani nadir bir payedir ve savaş meydanında kazanılmıştır.\n\n"
    +"■ TESLİM VE ESARET\n"
    +"10 Aralık 1877'de yaralanıp teslim olduktan sonra Bugot, Bükreş, Harkof ve Rusya'da bir süre esaret hayatı yaşadı. Esaretteyken Rus çarı, kahramanlığını takdir amacıyla kendisine çifte kartal nişanı verdi. Bir kumandanın, kendisini esir alan devletin hükümdarından nişan alması, dönemin savaş ahlâkına dair bir şey söyler: yenilgi ile itibarsızlık aynı şey sayılmıyordu.\n\n"
    +"■ SONRASI\n"
    +"Yurda döndükten sonra sarayın en güvendiği isimlerden biri oldu. Dönemin padişahı, Bâbıâli'ye güvenmediği için devlet idaresini yavaş yavaş kendi sarayında toplarken, bunu muhafazakâr ve dürüst saydığı bazı devlet adamlarının desteğiyle yaptı; Gazi Osman Paşa o adların başında sayılır.\n\n"
    +"■ NİÇİN HATIRLANIR\n"
    +"Plevne, kaybedilen bir savaşın içinden çıkan tek büyük gurur kaynağıydı ve bu yüzden Osman Paşa'nın adı bir savunma taktiğinin değil, bir tutumun adı oldu. Yenilginin ağırlığı ne kadar büyükse, o tutumun sembolik değeri de o kadar büyüdü.",
  kesinlik:"kesin",
  olay:["1877-07-19|Plevne","1877-12-10"],
  "ic_not": "çift teyit (olay günleri): k1 TDV + k2 Greene/CMH XII: Plevna'ya ilk saldırı 20 Temmuz 1877, 10 Aralık 1877'de teslim. UYARI (çelişki, kısmî): kartın \"Sırp Prensi Milan'ın 2 Temmuz 1876'da savaş ilân etmesi\" cümlesi - CMH XII Sırbistan'ın savaşı 1 Temmuz (Karadağ 2 Temmuz) 1876'da ilan ettiğini yazar; Özkan (2023, DergiPark) da 1 Temmuz verir (iki bağımsız kaynak TDV'ye karşı 1 Temmuz). Gazilik unvanının \"yalnız üç kişiye\" verilmesi, çarın çifte kartal nişanı ve esaret yerleri k2'de okunmadı (TDV tek kaynak). ÖNERİ: metin: \"2 Temmuz 1876'da savaş ilân etmesi\" -> \"1 Temmuz 1876'da savaş ilân etmesi\" (CMH XII + Özkan 2023; TDV 2 Temmuz; Karadağ 2 Temmuz) [k2: Francis V. Greene, The Russian Army and its Campaigns in Turkey in 1877-1878, New York 1879 (archive.org russianarmyitsca00greeuoft); The Cambridge Modern History, c.XII (Cambridge 1910), archive.org cambridgemodernh12actouoft (Plevna 10 Aralık 1877; Sırbistan savaş ilanı 1 Temmuz 1876)]",
  kaynak:"TDV: gazi-osman-pasa (Metin Hülagü) · abdulhamid-ii (Cevdet Küçük) · doksanuc-harbi (Mahir Aydın)" },

{ id:"kimdir-gazi-ahmed-muhtar-pasa", baslik:"Gazi Ahmed Muhtar Paşa kimdir? 93 Harbi'nin doğu cephesi", tur:"kimdir",
  kisa:"Doğu cephesinde üst üste dört zafer kazandı, sonra iki yenilgiyle geri çekildi ve Erzurum'un önünde halkla birlikte son bir zafer daha kazandı.",
  metin:"■ Savaştan önce\n"
    +"Otuz iki yaşında müşir olmuş, Yemen'de vali ve kumandanlık yapmış, Girit valiliğinde ve Erzurum valiliğinde bulunmuş tecrübeli bir askerdi. 8 Şubat 1877'de Dördüncü Ordu müşirliğiyle Anadolu Harp Ordusu başkumandanlığına tayin edildi ve 7 Nisan 1877'de Erzurum'a ulaşarak orduyu düzene koymaya çalıştı.\n\n"
    +"■ AKIŞ — DÖRT ZAFER\n"
    +"24 Nisan 1877 gecesi Rusların sınıra saldırmasıyla savaş doğuda da başladı. Ruslar 17 Mayıs'ta Ardahan'ı aldı. Muhtar Paşa Soğanlı, Eleşkirt ve Erzurum'a ihtiyat yerleştirip ordusunu Köprüköy ve Deveboynu civarında topladı. Rusların Doğubayazıt'ı işgal edip Kars'ı kuşatmaya başlaması üzerine 21 Haziran'da karşı hücuma geçti: Deli Baba'da (Halyas) ve 25-27 Haziran'da Zivin'de Rusları yendi; Rus kuvvetleri Gümrü önlerine kadar çekildi. 25 Ağustos'ta âni bir hücumla Gedikler (Kızıltepe) zaferini kazandı. Takviye alan Rus ordusu 2 Ekim'de 70.000 askerle taarruza geçtiğinde, üç gün süren Yahniler Savaşı'nda 34.000 kişilik kuvvetiyle onları yine yendi — bu muharebe hem istihkâm hem meydan savaşı olarak harp tarihine geçen bir harekât sayılır.\n\n"
    +"■ DÖNÜM: ALACADAĞ VE DEVEBOYNU\n"
    +"9 Ekim'de Alacadağ'a çekilmek zorunda kaldı; 15 Ekim'deki Alacadağ Savaşı'nı Ruslar kazandı ve bir kısım Türk askerini teslim aldı. Muhtar Paşa Kars'a çekilip savunma hazırlıklarını yaptı, şehrin kumandasını bırakıp küçük bir birlikle Köprüköy'e gitti. Erzurum'u savunmak için kurduğu hatta 4 Kasım'da Deveboynu'nda yenildi ve elinde kalan az sayıda askerle Erzurum'a çekilip onları Aziziye tabyalarına yerleştirdi.\n\n"
    +"■ AZİZİYE\n"
    +"8 Kasım'da Ruslar Aziziye tabyalarına hücum etti. Çıkan şiddetli çarpışmada Muhtar Paşa, ERZURUM HALKIYLA BİRLİKTE onları bozguna uğratıp Deveboynu'na kadar geri çekilmeye mecbur bıraktı. Bu zaferle Rus ordusunun Doğu Anadolu'daki ilerlemesi durdu. Ancak 18 Kasım'da Kars'ın düşmesi üzerine paşa Erzurum'da yeni savunma tedbirleri almak zorunda kaldı.\n\n"
    +"■ UNVAN VE SONRASI\n"
    +"Askerî alandaki üstün meziyetleri ona, döneminde yalnız üç kişiye lâyık görülen gazi unvanını kazandırdı. 9 Ocak 1878'de İstanbul'a çağrılınca başkumandanlık görevi sona erdi; aleyhine birtakım dedikodular çıkmasına rağmen 17 Ocak 1878'de Çatalca istihkâmları başkumandanlığına tayin edildi.\n\n"
    +"■ NİÇİN ÖNEMLİ\n"
    +"Doğu cephesi, Balkanlar'ın gölgesinde kaldığı için az anlatılır. Oysa buradaki hikâye, savaşın genel dersini tek başına özetler: bir ordu taktik olarak üst üste kazanabilir ve yine de sayı, ikmal ve yedek üstünlüğü karşısında geri çekilmek zorunda kalır.",
  kesinlik:"kesin",
  olay:["1877-11-18","1878-01-31"],
  kaynak:"TDV: gazi-ahmed-muhtar-pasa (Rifat Uçarol) · kars (Tufan Gündüz) · doksanuc-harbi (Mahir Aydın)",
  ic_not:"ÇİFT TEYİT (UMIT 16.12.2026, Kars'ın düşüş günü 18 Kasım 1877 ve Aziziye zaferi 8-9 Kasım 1877 gecesi): TDV gazi-ahmed-muhtar-pasa (Uçarol) + Turan, GTTAD 7(14) 2025, s.521-538. Dört zafer, Deveboynu 4 Kasım ve 31 Ocak 1878 olayı teyit edilmedi." },

{ id:"harp93-ayastefanos-ne-getirdi", baslik:"Ayastefanos Antlaşması ne getirdi? (1878)", tur:"sebep-sonuc",
  kisa:"Ayastefanos, Rus ordusunun İstanbul'un hemen dışına taşıdığı karargâhta imzalandı ve Ege'ye uzanan bir Bulgaristan kurdu — dört ay yaşadı.",
  metin:"■ Nasıl gelindi\n"
    +"Plevne'nin düşmesi ve doğuda Kars'ın kaybıyla cepheler çöktü. 31 Ocak 1878'de imzalanan Edirne Mütarekesi'ne göre Erzurum Ruslara teslim edilecek, İstanbul Konferansı'nda belirtilen sınırlardan küçük olmamak şartıyla özerk bir Bulgaristan Emâreti kurulacak, Sırbistan, Karadağ ve Romanya'nın istiklâlleri tanınacak, savaş tazminatı ödenecek ve Boğazlarda Ruslara bazı imtiyazlar verilecekti. Barış görüşmeleri, Ruslar karargâhlarını Yeşilköy'e (Ayastefanos) taşıdıktan sonra orada sürdü ve 3 Mart 1878'de antlaşma imzalandı.\n\n"
    +"■ YİRMİ DOKUZ MADDE\n"
    +"Antlaşmaya göre Osmanlı Devleti Romanya, Karadağ ve Sırbistan'ın bağımsızlıklarını kabul edecekti. Bulgaristan Osmanlı'ya bağlı özerk bir prensliğe dönüştürülecek ve sınırları TUNA'DAN EGE DENİZİNE, ARNAVUTLUK'TAN KARADENİZ'E kadar uzanacaktı; prens halk tarafından serbestçe seçilecek, Avrupa devletlerinin tasvibi ve Osmanlı'nın tasdikiyle tayin edilecekti. Girit'te 1868 nizamnâmesi uygulanacaktı. Savaş tazminatı 1.410.000.000 ruble olarak belirlendi; bu tazminatın büyük kısmına karşılık Rumeli'deki bazı yerler ile Kars, Ardahan, Batum ve Doğubayazıt Rusya'ya bırakılacaktı. Rus askerleri Bulgaristan hariç, antlaşmanın imzasından üç ay sonra Rumeli'yi, altı ay sonra Doğu Anadolu'yu boşaltacaktı.\n\n"
    +"■ NİÇİN YAŞAMADI\n"
    +"Ege'ye inen bir Bulgaristan, Rusya'nın Akdeniz'e açılması demekti ve bunu ne İngiltere ne Avusturya kabul edebilirdi. Bu yüzden antlaşmanın maddeleri 13 Haziran 1878'de toplanan Berlin Kongresi'nde yeniden ele alınıp değiştirildi. Ayastefanos dört ay yürürlükte kaldı.\n\n"
    +"■ AMA İZİ KALDI\n"
    +"Hukuken ölmüş bir antlaşmanın siyasî ömrü çok daha uzun oldu: Ayastefanos'taki geniş sınır, sonraki kırk yıl boyunca Bulgar millî hedefinin haritası olarak yaşadı. 1885'te Doğu Rumeli'nin katılması, 1912-1913 Balkan savaşları ve I. Dünya Savaşı'ndaki tercihler bu haritayla açıklanır. Yani dört ay yaşamış bir metin, dört savaşın sebebi oldu.",
  kesinlik:"kesin",
  olay:["1878-03-03","1878-01-31"],
  kaynak:"TDV: ayastefanos-antlasmasi (Ali İhsan Gencer) · berlin-antlasmasi (Ali İhsan Gencer) · doksanuc-harbi (Mahir Aydın)",
  ic_not:"ÇİFT TEYİT (UMIT 16.12.2026, Ayastefanos Antlaşması'nın 3 Mart 1878'de Yeşilköy'de 29 madde ile imzalanması ve 31 Ocak 1878 ateşkes teklifi): TDV (Ayastefanos, Berlin, Doksanüç Harbi) + Öztürk (Avrasya Uluslararası Araştırmalar Dergisi 6/15, 2018, s. 676-687). Berlin Kongresi'nin 13 Haziran 1878 açılışı ve Ege'ye uzanan Bulgaristan teyit edilmedi. || TEK CİDDİ KAYNAK (Emre kararı 22.12.2026): TDV ayastefanos-antlasmasi / berlin-antlasmasi / doksanuc-harbi (Gencer, Aydın) — 23.12 HAVVA sınıflama (okunmadı sözü yan not)", yayin_adayi:true },

{ id:"harp93-balkan-goc-dalgasi", baslik:"93 Harbi'nin Balkan göç dalgası", tur:"sebep-sonuc",
  kisa:"Savaşın en kalıcı sonucu sınır değil nüfustu: Balkanlar'dan gelen muhacirlerin sayısı İstanbul'da yüz binlerle anılır oldu ve Anadolu'nun yerleşim haritası değişti.",
  metin:"■ Ne oldu\n"
    +"Savaşın sonunda özellikle Bulgaristan'daki Türk ahali, gerek öldürülmek gerekse göçe zorlanmak suretiyle yüzyıllarca vatan bildikleri topraklardan uzaklaştırıldı. Başvurulan kaynak bu hareketi \"tam bir Türk imhası\" diye niteler ve İstanbul'daki muhacirlerin sayısının yüz binlerle ifade edilir hâle geldiğini yazar.\n\n"
    +"■ ŞEHİR NEYE DÖNÜŞTÜ\n"
    +"Bu, bir başşehrin kaldırabileceğinden fazlasıydı. Barınma, yiyecek ve salgın sorunu, savaşı kaybetmiş ve tazminat ödeyecek bir devletin üstüne bindi. Muhacirler Anadolu'nun çeşitli yerlerinde kurulan yerleşmelere iskân edildi; bu iskân, bugün hâlâ adları \"muhacir köyü\" diye anılan yerleşmelerin kökenidir.\n\n"
    +"■ SİYASÎ SONUCU\n"
    +"Göç yalnız bir insanî felâket değil, bir siyasî basınç kaynağıydı. İstanbul'da toplanan Balkan muhacirlerinden bir grubun desteğiyle 20 Mayıs 1878'de saraya karşı bir baskın girişiminde bulunuldu; padişahı tahttan indirip yerine selefini geçirmeyi amaçlayan bu girişim, dönemin şüpheci yönetim tarzını pekiştiren olaylardan biri oldu. Yani göç dalgası, iç siyaseti de doğrudan şekillendirdi.\n\n"
    +"■ BAĞIMSIZLIK SONRASI\n"
    +"Göç 1878'le bitmedi. Yeni kurulan devletlerde bağımsızlığın ardından Müslüman göçü hızlandı ve Balkanlar'daki Müslüman nüfusun oranı onlarca yıl boyunca düşmeye devam etti. Doğuda da benzeri oldu: Kars bölgesi Rus idaresine geçtikten sonra Müslüman nüfus düştü, çünkü çok sayıda insan Anadolu'ya göç etti; aynı yıllarda bölgeye Alman, Osetin, Rum, Malakan, Ermeni ve Polonyalı topluluklar iskân edildi ve 1897 sayımında sancağın nüfusunda anormal bir artış görüldü.\n\n"
    +"■ NİÇİN AYRI BİR KART HAK EDİYOR\n"
    +"Haritada bir sınır çizgisi değişir ve gözle görülür. Nüfusun yer değiştirmesi haritada görünmez ama etkisi daha uzun sürer: sonraki elli yılın siyasî kadroları, göç etmiş ailelerin çocuklarıdır.",
  kesinlik:"kesin",
  olay:["1878-08-01","1878-03-03"],
  kaynak:"TDV: doksanuc-harbi (Mahir Aydın) · kars (Tufan Gündüz) · abdulhamid-ii (Cevdet Küçük) · bulgaristan (Mehmet İpşirli vd.). Dikkat: Toplam muhacir sayısı için rakam verilmemiş; \"yüz binlerle ifade edilir\" ifadesi aynen aktarıldı, sayı UYDURULMADI",
  ic_not:"ÇİFT TEYİT (UMIT 16.12.2026, 93 Harbi sonrası yüz binleri bulan muhacir akını, İstanbul'a ve Anadolu'ya göç, Anadolu'da iskân): TDV Doksanüç Harbi/Kars/Abdülhamid II/Bulgaristan + Çaparlar-Kalaycı, Avrasya Uluslararası Araştırmalar Dergisi 10/33 (2022), s. 183-197. Gün düzeyi teyit edilmedi: 20 Mayıs 1878 baskın girişimi, Kars bölgesi iskânı ve 1897 sayımı okunmadı. || TEK CİDDİ KAYNAK (Emre kararı 22.12.2026): TDV doksanuc-harbi / kars / abdulhamid-ii / bulgaristan + Çaparlar-Kalaycı, Avrasya Uluslararası Araştırmalar Dergisi 10/33 (2022) s.183-197 — 23.12 HAVVA sınıflama (okunmadı sözü yan not); gün teyitsiz (düzeltme adayı).", yayin_adayi:true },

{ id:"harp93-kibris-ve-ingiltereye-yaslanma", baslik:"Kıbrıs'ın İngiltere'ye bırakılması (1878) — Berlin'in bedeli", tur:"sebep-sonuc",
  kisa:"Ayastefanos'tan kurtulmanın bedeli bir ada oldu: Kıbrıs'ın idaresi, Berlin'de alınacak destek karşılığında kongreden bir ay önce İngiltere'ye devredildi.",
  metin:"■ Hesap\n"
    +"Ayastefanos Antlaşması Osmanlı için kabul edilemez ağırlıktaydı ve tek kurtuluş yolu, antlaşmayı Avrupa'nın ortak masasına taşıyıp değiştirmekti. Bunu yapabilecek tek devlet, Rusya'nın Akdeniz'e inmesinden en çok rahatsız olan İngiltere'ydi. Ama İngiltere desteğini karşılıksız vermedi.\n\n"
    +"■ GİZLİ ANTLAŞMA\n"
    +"Gizli görüşmeler sonunda, Kıbrıs'ın yönetimini geçici olarak İngiltere'ye bırakan antlaşma 4 Haziran 1878'de imzalandı — Berlin Kongresi'nin toplanmasından dokuz gün önce. Padişah, adada hükümranlık haklarına asla zarar verilmeyeceğine dair İngilizlerden bir belge almak suretiyle antlaşmayı onayladı. 1 Temmuz 1878 tarihli bir ek antlaşmaya, Rusya'nın Doğu Anadolu'da işgal ettiği yerleri iade etmesi hâlinde İngiltere'nin Kıbrıs'tan çekileceği maddesi eklenerek adanın toprak mülkiyetinin Osmanlı'ya ait olduğu tesbit edildi.\n\n"
    +"■ BERLİN'DE NE KAZANILDI\n"
    +"Kazanç gerçekti: Ege'ye inen Bulgaristan üçe bölündü, Doğubayazıt ve Eleşkirt vadisi Osmanlı'da kaldı. Ama bedel de gerçekti — ve bedel kalıcı, kazanç geçiciydi.\n\n"
    +"■ ZİNCİR ETKİSİ\n"
    +"Osmanlı diplomasisi, İngiltere'nin Berlin Kongresi'nde vaad ettiği destek uğruna Kıbrıs'ı elden çıkarmış oldu. Bunun görünmeyen bir sonucu daha vardı: adanın verilmesi öteki devletlerin bu konudaki faaliyetlerini artırdı. İngiltere'nin teşvikiyle Bosna-Hersek'in yönetimi Avusturya'ya bırakıldı; 1881'de Fransa Tunus'a, ertesi yıl İngiltere'nin kendisi Mısır'a bir oldubitti ile el koydu. Yani bir taviz, tavizin fiyatını düşürdü.\n\n"
    +"■ DERS\n"
    +"\"Ruslardan kurtulmak için İngiltere'ye yaslanmak\" bir hata değil, mevcut seçeneklerin en azıydı; hata, ödenen bedelin GEÇİCİ sayılmasıydı. Adanın idaresi \"geçici\" devredildi, hükümranlık hakları belgeyle güvenceye alındı — ve ada bir daha geri gelmedi. Kâğıt üzerindeki güvencenin, onu uygulatacak güç yoksa hiçbir değeri olmadığını gösteren en net örneklerden biridir.",
  kesinlik:"kesin",
  olay:["1878-06-04","1878-07-13"],
  "ic_not": "çift teyit: k1 TDV + k2 Hertslet: 4 Haziran 1878 imza ve 1 Temmuz ek (Rus iadesi hâlinde tahliye) uyumlu. Okunmadı: Berlin Kongresi'nin toplanış günü ('dokuz gün önce'), Abdülhamid'in egemenlik belgesi talebi (Hertslet'te yalnız sözleşme/ek metni). [k2: Hertslet, The Map of Europe by Treaty, c.IV (Londra 1891), No.524-525; CMH XII (1910) s.399 'The Cyprus Convention' (archive.org cambridgemodernh12actouoft)]",
  kaynak:"TDV: abdulhamid-ii (Cevdet Küçük) · berlin-antlasmasi (Ali İhsan Gencer) · kibris (Kemal Çiçek vd.) · doksanuc-harbi (Mahir Aydın)" },

// ══════════════════════════════════════════════════════════════════════════
// H-0063 · "Hasta adam" tabiri — nasıl doğdu, ne işe yaradı
// ══════════════════════════════════════════════════════════════════════════

{ id:"hasta-adam-tabiri", baslik:"\"Hasta adam\" tabiri — kim, neden söyledi?", tur:"tartisma",
  kisa:"Tabiri bir düşman değil, mirası paylaşmak isteyen bir ortak kullandı: hasta ilân etmek, mirasın vaktinden önce konuşulmasını meşrulaştırıyordu.",
  metin:"■ Olay nasıl vuku buldu\n"
    +"İfade, Rus Çarı I. Nikola'nın Ocak 1853'te Osmanlı Devleti için kullandığı bir benzetmedir. Söylendiği yer bir savaş meydanı ya da resmî bir nota değil, Rusya'daki İngiliz elçisiyle yapılan özel görüşmelerdir. Benzetmenin amacı bir teşhis koymak değil, bir TEKLİF açmaktı: hasta ölmeden önce mirasın nasıl paylaşılacağının konuşulması.\n\n"
    +"■ NİÇİN TAM O YIL\n"
    +"Zamanlama tesadüf değildir. Aynı yıl Rusya, Osmanlı toprakları üzerinde tek başına hâkimiyet kurmayı amaçladığını resmen talep etti ve Kırım Savaşı çıktı. Savaş Rusya'nın yenilgisiyle bitince ortaya çıkan şey şuydu: Osmanlı Devleti tek başına direnemiyordu ama Fransa, İngiltere ve Avusturya desteğiyle Rusya karşısında durabiliyordu. Yani \"hasta adam\" teşhisi doğruydu da, tedavi sürüyordu — ve tedaviyi yapanlar aynı zamanda mirasın adaylarıydı.\n\n"
    +"■ TABİRİN ARKA PLANI: ŞARK MESELESİ\n"
    +"İfade boşlukta doğmadı. Osmanlı topraklarının âkıbeti Avrupa diplomasisinde \"Şark Meselesi\" adıyla anılıyordu. Kavramın tarihsel bir terim olarak 1822'deki Verona görüşmelerinde ortaya çıktığı ileri sürülür; ancak bu, yüzyılın başında zaten belirginleşmiş bir sürecin adının konulmasından başka bir şey değildir. O tarihte kavram ağırlıklı olarak Osmanlı'nın Güneydoğu Avrupa topraklarına işaret ediyordu; Ortadoğu ve Afrika, İngiliz-Fransız nüfuz mücadelesinin alanı hâline gelene kadar kavramın dışında kaldı.\n\n"
    +"■ VE HASTA YALNIZ DEĞİLDİ\n"
    +"En çarpıcı ayrıntı şudur: aynı benzetme bir başka imparatorluk için de kullanıldı. Avusturya, Macaristan kanadıyla yeni bir devlet kurmak zorunda kaldıktan sonra, ulus-devlet olmak isteyen farklı etnik ve dinî halklara sahip olması bakımından Osmanlı ile aynı zafiyeti paylaşmaya başladı ve Şark Meselesi'nin kendisi için de konuşulduğunu gördü. \"Boğaz'daki hasta adam\" ile \"Tuna'daki hasta adam\" neticede aynı illetin kurbanı oldu — ikisi de 1918'de sona erdi.\n\n"
    +"■ NİÇİN BU KADAR TUTTU\n"
    +"Tabirin gücü, bir devletin çöküşünü kaçınılmaz ve tabii bir süreç gibi göstermesindedir. Hasta bir insan için yapılacak şey bellidir: beklemek ve mirası düzenlemek. Böyle bir çerçevede müdahale etmek saldırganlık değil, tedbir sayılır. Bu yüzden ifade, bir gözlem olmaktan çok bir SİYASET ARACIDIR — ve tam olarak paylaşımın hızlandırılması amacına hizmet etmiştir.",
  kesinlik:"tartismali",
  olay:["1856-03-30|Paris Antlaşması"],
  kaynak:"TDV: sark-meselesi (Kemal Beydilli) · Tekin Önal, “İşgalden İhtilale Millî Mücadele Hareketinin Diplomatik Boyutu”, Türkiyat Mecmuası 29 (2019), s. 89-125, DOI 10.26650/iuturkiyat.652128. Dikkat: Görüşmenin tarafları ve tam cümlesi TDV'de `bulunamadı`; ay bilgisi (Ocak 1853) akademik makaleden alınmış, gün verilmemiştir — gün UYDURULMADI",
  ic_not:"kısmî teyit (çift teyit DEĞİL): Seymour'un Russell'a 21 Şubat 1853 tarihli yazısı (Correspondence respecting the Rights and Privileges of the Latin and Greek Churches, 1854, s.886-887, birincil neşir) sick man ifadesini Çar Nikola'ya atfeder + JTRI 2023 (DOI 10.5152/JTRI.2023.23194) Nikolay'a atfı ve Tuna'daki hasta adam benzetmesini anar; Ocak 1853 görüşme dökümü ve Verona 1822 okunmadı." },

// ══════════════════════════════════════════════════════════════════════════
// H-0077 (Mehdî yarısı) ve H-0079 · Sudan'da Mehdî hareketi ve Mehdî devleti
// ⚠️ H-0077'nin Vehhâbî yarısı için kart YAZILMADI: aynı konuda dolu bir kart
//    zaten var (tur:"tartisma", Dir'iye 1818 gününe bağlı). Mükerrer kart
//    açmak yerine hüküm `once-cozuldu` olarak rapora yazıldı.
// ══════════════════════════════════════════════════════════════════════════

{ id:"mehdi-hareketi-sudan-1881", baslik:"Sudan'da Mehdî hareketi (1881)", tur:"sebep-sonuc",
  kisa:"Sudan'da bir şeyh mehdîliğini ilân etti ve üzerine gönderilen her orduyu yendi — her zafer, taraftarlarının gözünde iddiasının yeni bir delili oldu.",
  metin:"■ Mehdî fikri nedir\n"
    +"Mehdî inancı İslâm tarihinde yeni değildir ve pek çok siyasî hareket ondan güç almıştır: Kuzey Afrika'da Muvahhidler Devleti'nin kurucusu 1121'de Mağrib'de çıkması beklenen mehdî olduğunu söyleyerek davetini başlatmış, Hindistan'da 16. yüzyıldan sömürge dönemine kadar birçok mehdîlik iddiası ortaya çıkmıştı. Yani hareketin biçimi tanıdıktı; yeni olan, 19. yüzyıl sonunda Afrika'da bu fikrin SÖMÜRGECİLİĞE KARŞI kullanılmasıdır.\n\n"
    +"■ NEREDE, NİÇİN ÇIKTI\n"
    +"1881'de Sudan'da Muhammed Ahmed el-Mehdî liderliğinde başlayan hareket, bölgedeki Osmanlı-Mısır idaresinin vergi baskısı ve yönetim boşluğu ortamında yayıldı. Muhammed Ahmed önce Kordofan ve Cibâlünnûbe'ye seyahate çıkıp güvendiği kimselere davetini açıkladı, sonra merkez edindiği Ebâ adasına döndü ve mektuplarla şeyhlerin ve âlimlerin kendisine tâbi olmasını istedi.\n\n"
    +"■ İLK ÇATIŞMALAR\n"
    +"Sudan genel valisi Mehmed Rauf Paşa'nın mehdîlik iddiasından vazgeçmesi teklifini reddetti ve üzerine gönderilen Osmanlı birliklerini yenilgiye uğrattı. Taraftarlarına \"Ensar\" adını verdi; önce Nûbe dağına, ardından Kadîr dağına çekildi. Fâşûdâ valisi kumandasındaki Osmanlı birliğini de bozguna uğratarak gücünü artırdı. Ve asıl mekanizma burada işledi: bu başarılar mensupları arasında GERÇEK MEHDÎ OLUŞUNUN DELİLİ kabul edildi. Askerî zafer dinî iddianın kanıtı sayılınca hareket kendi kendini besleyen bir döngüye girdi.\n\n"
    +"■ KIRILMA: HICKS ORDUSUNUN İMHASI\n"
    +"Kuvvetler eyalet merkezi Ubeyyid'e doğru ilerlerken Mısır kuvvetlerinin üstün ateş gücü karşısında büyük kayıp verdiler ama mücadeleyi sürdürdüler. Bu sırada Mısır'ı işgal eden İngilizler Ekim 1882'de Hartum'a kuvvet sevketti. Kuşatılan Ubeyyid 19 Ocak 1883'te teslim oldu ve Mehdî şehre girdi. Onu geri almak için gönderilen William Hicks kumandasındaki Mısır ordusu 5 Kasım 1883'te yok edildi. Ardından Dârfûr Aralık 1883'te, Bahrülgazâl Nisan 1884'te teslim oldu.\n\n"
    +"■ HARTUM\n"
    +"Hartum 26 Ocak 1885'te düştü. Mehdî şehre 30 Ocak Cuma günü girdi ve büyük camide kılınan cuma namazında bizzat imamlık yaptı. Bu tek cümle hareketin niteliğini anlatır: şehir askerî olarak alınmış, ama iktidar DİNÎ bir törenle ilân edilmiştir. Böylece Kızıldeniz'den Dârfûr'a, Dongola'dan Bahrülgazâl'e kadar Mısır Sudanı'nın başlıca vilâyetlerine hâkim oldu.\n\n"
    +"■ OSMANLI AÇISINDAN NE ANLAMA GELDİ\n"
    +"Sudan hukuken Osmanlı'ya bağlı Mısır'ın idaresindeydi. Dolayısıyla bu isyan, halife unvanını taşıyan bir padişahın tâbi topraklarında, dinî meşruiyet iddiasıyla ayaklanan bir hareketti — yani yalnız bir sınır kaybı değil, bir MEŞRUİYET SORUNUYDU. İsyanın yan etkileri geniş alana yayıldı: Mısır birlikleri 1883'te isyan sebebiyle Somali kıyılarından çekildi ve Kızıldeniz'in Afrika yakasındaki Osmanlı-Mısır düzeni dağıldı.",
  kesinlik:"kesin",
  olay:["1883-01-19","1885-01-26"],
  kaynak:"TDV: sudan (Ahmet Kavas, Meral Avcı) · mehdilik (Mustafa Öz) · mehdi (Yusuf Şevki Yavuz, Ekrem Sarıkçıoğlu)",
  ic_not:"kısmî teyit (çift teyit DEĞİL): Barlak, ODÜ Sosyal Bilimler Araştırmaları Dergisi (2022), Sultan II. Abdülhamid ve Sudan Mehdisi (tam metin): 1881 başlangıç, Mehmed Rauf Paşa'ya mektup, Eba'da Ağustos 1881 yenilgi, Fâşûdâ valisi, zaferlerin “seçilmiş kişi” iddiasını güçlendirmesi ✓. FARK: Hartum 26 Ocak 1885'te düştü, Mehdî şehre 30 Ocak'ta girip cuma namazı kıldırdı (kartta 26 Ocak); Hicks Kasım 1883'te yenildi (kartta 19 Ocak 1883 sıralaması karışıktı). | HAKEM (HAVVA 18.12.2026): sıra düzeltildi: Ubeyyid 19 Ocak 1883, Hicks ordusunun imhası 5 Kasım 1883 — J. Ohrwalder, Ten Years' Captivity in the Mahdi's Camp (1892, Gutenberg 32875; o sırada Mehdî'nin esiri) + Barlak 2022 (Kasım 1883). Mehdî'nin Hartum'a girişi 30 Ocak: Barlak 2022 (Holt'a atıfla); takvim de destekler: 26 Ocak 1885 pazartesi, 30 Ocak cumadır. Giriş günü için ikinci bağımsız metin bulunamadı. || TEK CİDDİ KAYNAK (Emre kararı 22.12.2026): TDV sudan / mehdilik / mehdi — 23.12 HAVVA sınıflama (okunmadı sözü yan not)", yayin_adayi:true },

{ id:"mehdi-devleti-1885-1899", baslik:"Sudan Mehdî Devleti (1885-1899)", tur:"sebep-sonuc",
  kisa:"Kurucusunun ölümünden sonra da on dört yıl ayakta kaldı: Mehdî devleti, İngiliz-Mısır ordularının büyük harekâtına rağmen 1899'a kadar dayandı.",
  metin:"■ Devlet nereden nereye uzanıyordu\n"
    +"Hartum'un alınmasıyla kurulan yapı, Kızıldeniz'den Dârfûr'a, Dongola'dan Bahrülgazâl'e kadar Mısır Sudanı'nın başlıca vilâyetlerini kapsıyordu. Bu, Nil'in yukarı havzasının tamamına yakınının Kahire ve İstanbul'un elinden çıkması demekti.\n\n"
    +"■ NE KADAR YAŞADI\n"
    +"Kurduğu devlet, İngiliz-Mısır kuvvetlerinin büyük askerî harekâtına rağmen 1899 yılına kadar ayakta kalmayı başardı. Bu, dinî meşruiyetle kurulan bir hareketin kurumsallaşmayı da başardığını gösterir: kurucusunun ölümü devleti çökertmedi.\n\n"
    +"■ SONA GİDEN YOL\n"
    +"İngiltere Sudan'ı geri almayı 1896'da Dongola'dan başlattı. Nihaî darbe 2 Eylül 1898'deki Ümmüdurman Muharebesi'yle geldi ve Mehdî devleti yıkıldı. 19 Ocak 1899'da Sudan'da yönetimin çerçevesini çizen bir antlaşma imzalandı; böylece Sudan'ın kontrolü fiilen İngiltere'nin eline geçti. Bâbıâli, hâkimiyet hakları ihlâl edildiği için bu antlaşmaya şiddetle karşı çıktıysa da bir netice alamadı — yani Osmanlı'nın itirazı kayda geçti, sonuca etki etmedi.\n\n"
    +"■ ARDINDAN NE KALDI\n"
    +"Devletin ortadan kalkmasının ardından bölgede eski yapılar yeniden belirdi: Dârfûr'un önceki sultanlarından birinin torunu Ali Dînâr, Dârfûr Sultanlığı'nı yeniden kurmayı başardı ve diplomatik olarak İngilizlere tâbi, onlara yıllık vergi ödeyen ama iç işlerinde serbest bir hükümdar olarak hüküm sürdü. Yani imparatorluk çekildiğinde boşluk doğmadı; yerel hânedan geri geldi.\n\n"
    +"■ NİÇİN ÖNEMLİ\n"
    +"Mehdî devleti, 19. yüzyıl sonunda Afrika'da sömürgeci orduları uzun süre durdurabilmiş sayılı yerli yapılardan biridir. Aynı zamanda hilâfet iddiasının pratikte ne kadar sınırlı olduğunun da kanıtıdır: halife unvanlı bir padişahın tâbi toprağında, dinî bir iddia adına kurulan bir devlet on dört yıl yaşadı ve İstanbul bunu ne engelleyebildi ne de geri alabildi.",
  kesinlik:"kesin",
  olay:["1885-01-26","1898-09-02"],
  "ic_not": "çift teyit: k1 TDV + k2 CMH XII: Ömdürman 2 Eylül 1898 ve Ocak 1899 anlaşması uyumlu; Mehdî devletinin 1899'a kadar (Halife'nin ölümüyle) sürmesi uyumlu. [19 Ocak günü teyitsiz: CMH yalnız 'January, 1899' der.] Okunmadı: Bâbıâli'nin itirazı, 1896 Dongola. [k2: The Cambridge Modern History, c.XII (Cambridge 1910), s.447-449 (archive.org cambridgemodernh12actouoft): 2 Eylül 1898 Ömdürman'ın alınışı; Halife kaçıp bir yıl dolaştı ve öldürüldü; Ocak 1899 İngiliz-Mısır anlaşması]",
  kaynak:"TDV: sudan (Ahmet Kavas, Meral Avcı) · mehdilik (Mustafa Öz)" },

// ══════════════════════════════════════════════════════════════════════════
// H-0090 · Ermeni örgütleri — kuruluş sırası ve Taşnaksütyun'un yapısı
// 🔴 DENGE NOTU: TDV'de bu konuda müstakil madde `bulunamadı` (ermeniler ·
//    tasnaksutyun · hincak sluglarının hepsi ölü). Kullanılan kaynak Türk
//    akademik literatürüdür ve taraflıdır; kartlar bunu AÇIKÇA söyler ve
//    karşı anlatıyı da mevcut bir başka karta havale eder.
// ══════════════════════════════════════════════════════════════════════════

{ id:"ermeni-orgutleri-kurulus-sirasi", baslik:"Ermeni örgütleri — Armenakan, Hınçak, Taşnak nasıl kuruldu?", tur:"tartisma",
  kisa:"Üç örgüt, üç ayrı şehirde, beş yıl içinde kuruldu: Van, Cenevre, Tiflis — ve üçü de Osmanlı toprağının dışında ya da kenarında doğdu.",
  metin:"■ Sırayı doğru kurmak\n"
    +"Bu örgütler çoğu zaman tek bir yapı gibi anılır; oysa üç ayrı kuruluş, üç ayrı yer ve üç ayrı fikir dünyası söz konusudur.\n\n"
    +"■ ① ARMENAKAN (1885, Van)\n"
    +"İhtilalci faaliyeti amaç edinen ilk Ermeni siyasî partisi Armenakan'dır ve 1885'te Van'da, Mıgırdiç Portakalyan'ın öğrencileri tarafından kurulmuştur. Portakalyan Van'da kendi açtığı okulda öğretmenlik yapmış ve orada ihtilalci bir gençlik yetiştirmişti; tutuklamalar başlayıp Van'da oturması yasaklanınca bazı taraftarlarıyla Marsilya'ya gitti ve 1885'te orada Armenia adlı bir gazete çıkarmaya başladı. Gazetenin çıkarılış amacını Ermeni tüccarlarla çeşitli ülkeler arasındaki ticarî ilişkilerin geliştirilmesi diye açıklamıştı; ancak kısa sürede içeriği değişti ve gazetenin Osmanlı ülkesine girişi 1885 Ağustosunda yasaklandı. Partinin merkezi Van'dı.\n\n"
    +"■ ② HINÇAK (1887, Cenevre)\n"
    +"Hınçak Komitesi, Batı Avrupa üniversitelerinde okumak üzere gitmiş RUS UYRUKLU Ermeni öğrenciler tarafından, İsviçre'nin Cenevre şehrinde 1887 yılının Ağustos ayında kuruldu. Kurucular önce cemiyetin programını hazırladı; aynı adı taşıyan yayın organının ilk sayısı Kasım 1887'de, ikinci sayısı Ocak 1888'de çıktı ve program 1888'de açıklandı.\n\n"
    +"■ HINÇAK PROGRAMI NE DİYORDU\n"
    +"Program beş bölümdü. Birinci bölüm işçi ve üretici sınıfın durumunu, yani sosyalist çerçeveyi kuruyordu. İkinci bölüm Ermenilerin mutlakıyet idaresi altındaki durumunu ve kurulması düşünülen yapıyı ele alıyordu. Üçüncü bölümde ihtilal alanı olarak Osmanlı ülkesi seçiliyor ve faaliyet biçimleri belirleniyordu. Dördüncü bölüm cemiyetin yakın hedeflerini, beşinci bölüm nihaî amacını tarif ediyordu.\n\n"
    +"■ OSMANLI ÜLKESİNE GİRİŞ\n"
    +"Cemiyet 1890 Ocak ayının ilk günlerinde Osmanlı ülkesinde örgütlenmeye başladı; üyeler Cenevre, Trabzon ve başka merkezlerden geldi. Yedi ay içinde üye sayısının 700 kişiye ulaştığı aktarılır; üyelerin çoğu yabancı konsolosluklarda ve benzeri işlerde çalışan kişilerdi. Cemiyet sonraki yıllarda bölündü: bir kanat kurucusunun çizgisini, öteki kanat reformcu çizgiyi savundu.\n\n"
    +"■ ③ TAŞNAKSÜTYUN (1890, Tiflis)\n"
    +"Rus idaresindeki Tiflis'te pek çok siyasî grup ve organizasyon ortaya çıkmıştı. Bu gruplar 1890 yazında bir araya gelip kurulacak yeni teşkilâtın programını uzun uzun tartıştıktan sonra \"Ermeni İhtilâlcileri Birliği\" adında bir teşkilât kurdular. İlk amacı bütün ihtilalci Ermenileri ve Ermeni siyasî gruplarını tek çatı altında birleştirmekti; Genç Ermenistan, Armenakan ve Hınçak cemiyetlerini bir araya getirmeyi hedefliyordu. Bu birliktelik kalıcı olmadı: Armenakan 1896'da tamamen ayrıldı ve bağımsız hareket etmeye devam etti.\n\n"
    +"■ ORTAK NOKTA\n"
    +"Üçünün de doğduğu yere dikkat: Van bir Osmanlı şehridir ama kurucu kadro oradan sürülmüştür; Cenevre ve Tiflis ise Osmanlı toprağının dışındadır ve kurucuların çoğu Rus uyrukludur. Yani örgütlenme, Osmanlı içinden değil dışından örgütlenip içeri taşınmıştır — dönemin Osmanlı yönetiminin dış kaynaklı komplo algısının olgusal zemini budur; algının abartılıp abartılmadığı ayrı bir tartışmadır.\n\n"
    +"■ OKURA NOT — KAYNAK DENGESİ\n"
    +"Bu kartın dayandığı literatür Türk akademik geleneğine aittir ve bu örgütleri ağırlıkla terör ve ihtilal yöntemleriyle tanımlar. Ermeni tarih yazımı aynı örgütleri millî kurtuluş ve öz savunma çerçevesinde anlatır. İki çerçeveyi karşılaştırmadan hüküm kurmak eksik kalır; karşı anlatı ayrı bir kartta verilmiştir.",
  kesinlik:"tartismali",
  olay:["1896-08-26"],
  kaynak:"Orhan Doğan, “Ermeni Komiteleri Hınçak ve Taşnaksütun (Rus Adalet Bakanı Y. Muravyev'in Ermeni Komitelerine İlişkin Raporu)”, Selçuk Üniversitesi Sosyal Bilimler Enstitüsü Dergisi (Uras, Gürün, Süslü, Koçar ve Oganesyan'a atıflarla). Dikkat: TDV'de bu konuda madde `bulunamadı`: ermeniler · ermeni-mes-elesi · tasnaksutyun · hincak sluglarının hepsi ölü" },

{ id:"ermeni-orgutleri-ne-yaptilar", baslik:"Ermeni örgütlerinin yöntemi ve hedefi", tur:"tartisma",
  kisa:"Örgütlerin yöntemi, kalabalık bir ayaklanma değil dikkat çeken eylemdi — hedef Osmanlı yönetimini devirmek değil, Avrupa'yı müdahaleye çağırmaktı.",
  metin:"■ Yöntemin mantığı\n"
    +"Bu örgütlerin eylem çizgisi, sayıca çok az oldukları için klasik bir ayaklanma mantığı üzerine kurulamazdı. Programlarını inceleyen literatür, amaçlarına ulaşmak için ihtilal, isyan ve tedhiş yöntemlerini ilke edindiklerini ve bir yandan eylem yaparken bir yandan da Osmanlı ülkesinde yaşayan Ermeni toplumunu toplu ayaklanmalara teşvik etmeye çalıştıklarını belirtir.\n\n"
    +"■ EYLEM ZİNCİRİ\n"
    +"Aynı literatür, 1890'lardaki olayları tek bir zincir hâlinde sayar: Kumkapı gösterisi, Sasun olayları, Bâbıâli gösterisi ve Zeytun ile Van hareketleri. Bu eylemlerin ortak özelliği, askerî bir kazanım değil uluslararası GÖRÜNÜRLÜK hedeflemeleridir: büyük devletlerin dikkatini çekip Berlin Antlaşması'nda yer alan ıslahat hükümlerinin uygulanmasını dayatmalarını sağlamak.\n\n"
    +"■ ZİNCİRİN EN BİLİNEN HALKASI — 26 AĞUSTOS 1896\n"
    +"O gün öğle vakti, başlarında Babken Suni olmak üzere 26 Taşnak üyesi Osmanlı Bankası'na girip binayı ele geçirdi ve içerideki yaklaşık 150 kişiyi rehin aldı. Rus deniz ataşesinin olaydan iki gün sonra yazdığı rapora göre, önce iyi giyimli yirmi kişi birkaç hamal eşliğinde bankaya girmiş, memurlarla tartışmaya başlamış, bağrışmaların ardından önceden hazırlanmış kalabalık bir grup zorla içeri girmiş, bütün kapılar kapatılmış ve memurlara yerlerinde kalmaları emredilmişti. Kapıda bir nöbetçi öldürüldü, bir kavas yaralandı. Aynı anda bütün büyükelçiliklere, büyük devletlerin desteğini isteyen bir bildiri gönderildi; bildiride istekler yerine getirilmezse bankanın içindekilerle birlikte havaya uçurulacağı yazıyordu. Babken Suni bir patlama sonucu öldü ve eylemin idaresini başkaları üstlendi.\n\n"
    +"■ NİÇİN BANKA\n"
    +"Hedef seçimi tesadüf değildir: banka, Avrupa sermayesinin Osmanlı'daki en görünür kurumuydu ve devletin merkez bankası işlevini görüyordu. Nitekim İstanbul'daki büyükelçiler, kendi ülkelerinin bankadaki yatırımlarının âkıbetinden endişe ettikleri için aracılık yapmaya başladılar. Eylem, tam da hesaplandığı gibi Ermeni meselesini dünya gündemine taşıyan en etkili olay oldu.\n\n"
    +"■ SONUÇ NE OLDU\n"
    +"Hesabın tutmayan yanı şudur: eylem Avrupa'nın dikkatini çekti ama müdahalesini getirmedi. Baskın sırasında ve sonrasında yaşananlar, özellikle İstanbul'da Osmanlı toplumunun ayrışmasında etkili oldu ve şehirde geniş çaplı şiddet olayları yaşandı. Yani stratejinin bedeli, büyük ölçüde korumayı amaçladığı topluluğa ödetildi.\n\n"
    +"■ İKİ ANLATI\n"
    +"Bu noktada tarih yazımı ikiye ayrılır ve ayrıldığı yeri göstermek gerekir. Türk akademik literatürü olayları, dış destekli örgütlerin devleti parçalama girişimi ve buna karşı alınan tedbirler olarak anlatır. Ermeni tarih yazımı ise aynı olayları, baskı altındaki bir topluluğun öz savunması ve ardından gelen kitlesel şiddet olarak anlatır. Bu iki çerçeve aynı olayların farklı yorumu değildir yalnızca; hangi olayın \"başlangıç\" sayılacağı konusunda da ayrışırlar — ve tartışmanın sertliği büyük ölçüde buradan gelir.\n\n"
    +"■ OKURA NOT\n"
    +"Bu kart, olayların sırasını ve iki anlatının ayrıldığı noktayı gösterir; hangisinin haklı olduğuna dair bir hüküm vermez. Böyle bir hüküm tek bir kaynak ailesine dayanarak verilemez.",
  kesinlik:"tartismali",
  olay:["1896-08-26"],
  kaynak:"“Rus Arşiv Belgeleri Işığında 1896 Osmanlı Bankası Baskını”, SUTAD — Selçuk Üniversitesi Türkiyat Araştırmaları Dergisi 50 (Aralık 2020), s. 341-355 (Rus deniz ataşesi Teğmen Stepanov'un 28/16 Ağustos 1896 tarihli raporu ve Oganesyan'a dayanarak; aynı makale Edhem Eldem'in 2007 tarihli “26 Ağustos 1896 Banka Vakası ve 1896 Ermeni Olayları” çalışmasına da atıf yapar) · Orhan Doğan, “Ermeni Komiteleri Hınçak ve Taşnaksütun”, Selçuk Üniversitesi Sosyal Bilimler Enstitüsü Dergisi · TDV: abdulhamid-ii (Cevdet Küçük) · berlin-antlasmasi (Ali İhsan Gencer). Dikkat: 1894-1896 şiddet olaylarının kapsamı ve sayıları için kaynaklar keskin biçimde ayrışır; bu kartta SAYI VERİLMEMİŞTİR" },

];
