// ============================================================================
// KİŞİ KAYITLARI — TİMURLU EK (T3, 9 Aralık 2026; 10 taslak kart)
// ============================================================================
// Şema: data/kisiler.js (KISILER) + `devlet:"timurlu"`. KISILER'e eklenmez, siteye
// bağlanmadı. Mevcut kayıtlara (timur, babur, seybani-han, ali-kuscu) dokunulmaz.
// KAYNAK DURUMU: her kart TDV İslâm Ansiklopedisi sayfasından WebFetch özetiyle
// okundu (URL arama sonucundan alındı); tırnak içi cümleler sayfa metninden alınmıştır
// — hepsi "AJAN OKUDU (WebFetch özeti; Mac teyidi bekliyor)". Vikipedi dayanak değildir.
// Gün yoksa yıl yazıldı; f/t yalnız yıl (KISILER kuralı), günler `not`ta.
// Hicrî günlerde TDV Milâdî karşılığı verdiği için ayrıca kesişim hesabı gerekmedi.
// Okunmadı: Mîrânşah ve Halil Sultan (TDV'de ayrı madde yok; yalnız Timur/Şâhruh
// maddelerinde geçiyor), Encyclopaedia Iranica ve Treccani bu turda açılmadı.
// ============================================================================
window.KISI_TIMURLU_EK = [
  {
    id: "timurlu-kisi-sahruh", devlet: "timurlu", tur: "yabanci-hukumdar", ad: "Şâhruh",
    f: "1377", t: "1447", donem: "1377–1447 (hükümdarlık 1405–1447)",
    not: "Timur'un küçük oğlu. 14 Rebîülâhir 779'da (20 Ağustos 1377) Semerkant'ta doğdu. 799'da (1397) ağabeyi Mîrân Şah'tan boşalan Herat merkezli Sîstan, Horasan ve Mâzenderan valiliğine getirildi; 807/1405'te valisi olduğu eyaletlerin hükümdarı olarak tanındı. Herat'ı devletin merkezi hâline getirdi. ÖLÜM GÜNÜ ÇELİŞKİSİ (çözülmedi): TDV 24 Zilhicce 850 = 12 Mart 1447 verir; atlasın kronoloji_timurlu.js başlık notu 13 Mart 1447 yazar (o kaydın dayanağı bu turda okunmadı) — hakemli karar bekliyor.",
    ilginc: "Oğlu Baysungur'un 1434'teki ölümü onu derinden üzmüştür (TDV). Hânedanın 'Timurlu Rönesansı' adıyla anılan sanat ve ilim çağı onun döneminde yoğunlaşır; halefi oğlu Uluğ Bey'dir.",
    kaynak: "KOORDİNATÖR MAC'TE KISMEN OKUDU (MACAIR 9.5, 9 Aralık 2026, TDV «Şâhruh»): doğum «14 Rebîülâhir 779 (20 Ağustos 1377) Semerkant'ta», Timur ölümü 807/1405 Otrar TEYİTLİ; Şâhruh ÖLÜM günü (12/13 Mart 1447) bu çekimde bulunamadı → okunmadı — AJAN OKUDU (WebFetch özeti; Mac teyidi bekliyor): TDV 'ŞÂHRUH' https://islamansiklopedisi.org.tr/sahruh — «14 Rebîülâhir 779’da (20 Ağustos 1377) Semerkant’ta doğdu.»; «24 Zilhicce 850 (12 Mart 1447) tarihinde vefat etti.»; «Şâhruh vali sıfatıyla idare ettiği eyaletlerin hükümdarı olarak tanındı (807/1405).». 13 Mart: yalnız atlas içi kayıt (kaynağı okunmadı)."
  },
  {
    id: "timurlu-kisi-ulug-bey", devlet: "timurlu", tur: "alim", ad: "Uluğ Bey",
    f: "1394", t: "1449", donem: "1394–1449 (hükümdarlık 1447–1449)",
    not: "Matematikçi, astronom ve Timurlu hükümdarı. 19 Cemâziyelevvel 796'da (22 Mart 1394) Sultâniye'de doğdu. Semerkant'ta Merâga'dan sonraki en büyük rasathâneyi kurdu; Zîc-i İlḫânî'deki ölçüm hatalarını gidermek için Zîc-i Uluġ Bey'i meydana getirdi. Şâhruh'un 850/1447'de ölümünden sonra taht kavgaları başladı. ÖLÜM GÜNÜ İÇ ÇELİŞKİ (TDV'nin kendi içinde, çözülmedi): Devletşah (Tezkire, s. 433) 8 Ramazan 853 (25 Ekim 1449) der, mezar taşında 10 Ramazan yazılıdır; atlas kronolojisindeki 1449-10-25 Devletşah günüdür.",
    ilginc: "TDV: 'Semerkant’a bir iki günlük mesafede onu öldürdüler.' Madde başlığında hükümdarlık aralığı (1447-1449) olarak verilir.",
    kaynak: "AJAN OKUDU (WebFetch özeti; Mac teyidi bekliyor): TDV 'ULUĞ BEY' https://islamansiklopedisi.org.tr/ulug-bey — «19 Cemâziyelevvel 796’da (22 Mart 1394) Azerbaycan’ın Sultâniye şehrinde doğdu.»; «Devletşah Uluğ Bey’in ölüm tarihini 8 Ramazan 853 (25 Ekim 1449) şeklinde gösteriyorsa da (Tezkire, s. 433) mezar taşında 10 Ramazan yazılıdır.»; «Bu sebeple Merâga’dan sonra en büyük rasathâneyi Semerkant’ta kurmuştur.»"
  },
  {
    id: "timurlu-kisi-huseyin-baykara", devlet: "timurlu", tur: "yabanci-hukumdar", ad: "Hüseyin Baykara",
    f: "1438", t: "1506", donem: "1438–1506 (hükümdarlık 1469/1470–1506)",
    not: "Herat'ın son büyük Timurlu hükümdarı. Muharrem 842'de (Haziran-Temmuz 1438) Herat'ta doğdu. Herat'ta adına hutbe okutma TDV'de 8 Ramazan 873 / 22 Mart 1469 olarak geçer; Yâdigâr Muhammed'in Herat'ı ele geçirişi 9 Muharrem 875 / 8 Temmuz 1470'tedir; madde başlığı hükümdarlığı (1470-1506) verir. 11 Zilhicce 911 / 5 Mayıs 1506'da Herat yolundaki Baba İlâhî'de öldü. ÇELİŞKİ (çözülmedi): atlasta tahta çıkış kronoloji_timurlu.js'te 1469-06-01, künye gömülü kaydında 1470-01-01; TDV iki ayrı olayı (1469 hutbe; 1470 Herat'ın kesin ele geçirilişi) ayırır — hangisinin 'tahta çıkış' sayılacağı hakem ister. Atlasın ölüm kaydı 1506-05-04, TDV 5 Mayıs 1506 (bir gün fark; çözülmedi).",
    ilginc: "'Nevâî-Baykara devri' diye anılan dönemin adını verir; çocukluk arkadaşı Ali Şîr Nevâî divan beyi nişancısı ve nedimiydi.",
    kaynak: "KOORDİNATÖR MAC'TE OKUDU (MACAIR 9.5, 9 Aralık 2026, TDV «Hüseyin Baykara», sayfa metninden birebir): «Ebû Said'in 25 Receb 873'te (8 Şubat 1469) vefatı üzerine… Herat'a hâkim oldu ve adına hutbe okuttu (8 Ramazan 873 / 22 Mart 1469)»; «Yâdigâr Muhammed… Herat'ı ele geçirdi (9 Muharrem 875 / 8 Temmuz 1470)… Altı hafta sonra Hüseyin Baykara… Yâdigâr Muhammed'i öldürttü» → hutbe 22 Mart 1469 + Herat 8 Temmuz 1470 TEYİTLİ; atlas 1469-06-01 / 1470-01-01 ile çelişki GERÇEK — AJAN OKUDU (WebFetch özeti; Mac teyidi bekliyor): TDV 'HÜSEYİN BAYKARA' https://islamansiklopedisi.org.tr/huseyin-baykara — «Muharrem 842’de (Haziran-Temmuz 1438) Herat’ta doğdu.»; «(8 Ramazan 873 / 22 Mart 1469)»; «(9 Muharrem 875 / 8 Temmuz 1470)»; «Herat yolundaki Baba İlâhî denilen yerde öldü (11 Zilhicce 911 / 5 Mayıs 1506).»"
  },
  {
    id: "timurlu-kisi-ali-sir-nevai", devlet: "timurlu", tur: "edebiyatci", ad: "Ali Şîr Nevâî",
    f: "1441", t: "1501", donem: "1441–1501",
    not: "Çağatay Türkçesinin büyük şairi ve Hüseyin Baykara'nın devlet adamı. 17 Ramazan 844'te (9 Şubat 1441) Herat'ta doğdu; 13 Cemâziyelâhir 906'da (3 Ocak 1501) öldü (Herat'a getirildikten üç gün sonra; Kudsiyye Camii yanında yaptırdığı türbeye gömüldü). Arkadaşı Baykara'nın tahta geçmesine kadar Semerkant'ta kaldı; sonra ölünceye kadar ona hizmet etti. Hamse'sinden sonra yazdığı bir eserle birlikte altı mesnevi meydana getirdi; Muhâkemetü'l-lugateyn milli dil şuurunu gösterir.",
    ilginc: "Atlas kronolojisinde ölümü (3 Ocak 1501) yoktu; envanter eksik olarak not etti.",
    kaynak: "AJAN OKUDU (WebFetch özeti; Mac teyidi bekliyor): TDV 'ALİ ŞÎR NEVÂÎ' https://islamansiklopedisi.org.tr/ali-sir-nevai — «Soyca bir Uygur kabilesinden gelen Ali Şîr Nevâî 17 Ramazan 844 (9 Şubat 1441) tarihinde Herat’ta doğdu.»; «Herat’a getirildikten üç gün sonra 13 Cemâziyelâhir 906’da (3 Ocak 1501) öldü.»; «Arkadaşı Hüseyin Baykara’nın tahta geçmesine kadar da Semerkant’ta kaldı.»"
  },
  {
    id: "timurlu-kisi-ebu-said-mirza", devlet: "timurlu", tur: "yabanci-hukumdar", ad: "Ebû Said Mirza",
    f: "1424", t: "1469", donem: "1424–1469 (hükümdarlık 1451–1469)",
    not: "Timurlu hükümdarı; Mîrân Şah soyundan (Muhammed b. Mîrân Şah'ın oğlu), Bâbür'ün dedesi. 1424'te doğdu. Haziran 1451'de Özbek Hanı Ebülhayr'ın desteğiyle Sultan Abdullah'ı Semerkant yakınında Şîraz köyünde yendi ve Semerkant'ta tahta çıkarıldı. Taşkent'ten davet ettiği Nakşibendî şeyhi Hâce Ubeydullah Ahrâr'ın etkisindeydi. Azerbaycan seferinde Uzun Hasan'a yenildi, esir alındı; Gevher Şad'ın intikamı için Yâdgâr Muhammed tarafından 22 Receb 873 / 5 Şubat 1469'da öldürüldü. ATLAS FARKI: atlas kronolojisi ölümü 1469-01-29 yazıyor; TDV 5 Şubat 1469 — çözülmedi, hakem gerek.",
    ilginc: "Gevher Şad'ı 80 yaşını aşmışken ihanet iddiasıyla öldürttü; katili Yâdgâr Muhammed bu öçle onu öldürdü (TDV).",
    kaynak: "KOORDİNATÖR MAC'TE OKUDU (MACAIR 9.5, 9 Aralık 2026, TDV «Ebû Said Mirza Han» birebir): «…Yâdgâr Muhammed tarafından öldürüldü (22 Receb 873 / 5 Şubat 1469)». DİKKAT TDV KENDİ İÇİNDE ÇELİŞİR: Baykara maddesi ölümü '25 Receb = 8 Şubat 1469', bu madde '22 Receb = 5 Şubat 1469'; atlas 29 Ocak 1469 → ÜÇ DEĞER (8 Şubat / 5 Şubat / 29 Ocak), hakem yok, çözülmedi — AJAN OKUDU (WebFetch özeti; Mac teyidi bekliyor): TDV 'EBÛ SAİD MİRZA HAN' https://islamansiklopedisi.org.tr/ebu-said-mirza-han — «1424’te doğdu.»; «22 Receb 873 / 5 Şubat 1469»; «Yâdgâr Muhammed tarafından öldürüldü.»; «Sonuçta Ebû Said’in kuvvetleri dağıldı, kendisi esir alındı.»"
  },
  {
    id: "timurlu-kisi-cami", devlet: "timurlu", tur: "edebiyatci", ad: "Abdurrahman-ı Câmî",
    f: "1414", t: "1492", donem: "1414–1492",
    not: "Fars şiirinin son büyük ustası, mutasavvıf. 23 Şâban 817'de (7 Kasım 1414) Horasan'ın Câm şehrinin Harcird kasabasında doğdu; 18 Muharrem 898'de (9 Kasım 1492, Cuma) Herat'ta öldü. Heft Evreng (Silsiletü'z-zeheb, Selâmân ü Ebsâl, Tuhfetü'l-ahrâr, Sübhatü'l-ebrâr, Yûsuf u Züleyhâ, Leylâ vü Mecnûn, Hırednâme-i İskenderî) onundur. Nevâî ve Süheylî müridleri arasındaydı.",
    ilginc: "Gülistân örneği ahlâkî-edebî eseri Baharistân'ı yazdı; Nefehâtü'l-üns (1478) Nevâî'nin isteğiyle kaleme alınmıştır (TDV arama özeti; sayfada ayrıca açılmadı).",
    kaynak: "AJAN OKUDU (WebFetch özeti; Mac teyidi bekliyor): TDV 'CÂMÎ, Abdurrahman' https://islamansiklopedisi.org.tr/cami-abdurrahman — «23 Şâban 817’de (7 Kasım 1414) Horasan’ın Câm şehrinin Harcird kasabasında doğdu.»; «18 Muharrem 898 (9 Kasım 1492) Cuma günü Herat’ta vefat etti.»; «Nevâî ve Süheylî onun müridleri arasında bulunuyordu.»"
  },
  {
    id: "timurlu-kisi-bihzad", devlet: "timurlu", tur: "sanatci", ad: "Bihzâd",
    f: "", t: "1535", donem: "doğum bilinmiyor (854/1450 sonrası sanılır) – ölüm 940–942/1533–1536 (tartışmalı)",
    not: "Herat nakkaşhanesinin en büyük minyatür ustası. Doğum tarihi bilinmiyor (TDV: 854/1450'den sonra sanılır — yıl yazılmadı). En faal dönemi Herat'ta Hüseyin Baykara zamanındadır. 27 Cemâziyelevvel 928'de (24 Nisan 1522) Şah İsmâil onu Tebriz'de saray kütüphanesinin başına getirdi. ÖLÜM: TDV kronogram ile 942 (1535-36) verir, başka bir kaynağa göre 940 (1533-34); madde başlığında soru işaretiyle işaretli — t alanı 942'ye dayanan yaklaşık değerdir (çözülmedi).",
    ilginc: "Devrinin en büyük nakkaşı sayılır; eserlerine imza atan az sayıdaki sanatçıdan biridir (TDV 'Minyatür' maddesi; özet, sayfa açılmadı).",
    kaynak: "AJAN OKUDU (WebFetch özeti; Mac teyidi bekliyor): TDV 'BİHZÂD' https://islamansiklopedisi.org.tr/bihzad — «Doğum tarihi bilinmemekte, 854’ten (1450) sonra dünyaya geldiği sanılmaktadır.»; «27 Cemâziyelevvel 928’de (24 Nisan 1522) saray kütüphanesinin başına getirmiş.»; «940’ta (1533-34) ölmüştür.»; «942 (1535-36) tarihini verir.»"
  },
  {
    id: "timurlu-kisi-baysungur", devlet: "timurlu", tur: "siyasi", ad: "Baysungur (Gıyâseddin)",
    f: "1397", t: "1434", donem: "1397–1434",
    not: "Şâhruh'un oğlu, şehzade, hattat ve kitap sanatları hâmisi. 21 Zilhicce 799'da (15 Eylül 1397) Herat'ta doğdu; 7 Cemâziyelâhir 837'de (19 Ocak 1434) Herat civarında Bâğ-ı Sefîd Sarayı'nda öldü. Yâkūt el-Müsta'sımî ekolünün en usta temsilcisiydi; Herat'taki kütüphanesini sanat merkezi yaptı, Tebrizli hattat Mirza Ca'fer'i müdür tayin etti. Baysungurî Şehnâme adıyla anılan Şehnâme nüshası onun adınadır; Zeki Velidi giriş kısmını Baysungur'a atfeder, Nöldeke ve Kazvînî kabul etmez.",
    ilginc: "Annesi Gevher Şad'dır. Ölümü babası Şâhruh'u çok üzmüştür (TDV 'Şâhruh').",
    kaynak: "AJAN OKUDU (WebFetch özeti; Mac teyidi bekliyor): TDV 'BAYSUNGUR, Gıyâseddin' https://islamansiklopedisi.org.tr/baysungur-giyaseddin — «21 Zilhicce 799'da (15 Eylül 1397) Herat'ta doğdu.»; «7 Cemâziyelâhir 837'de (19 Ocak 1434) Herat civarında Bâğ-ı Sefîd Sarayı'nda vefat etti.»; «Herat'taki kütüphanesini zamanının bir sanat merkezi haline getirmiş»"
  },
  {
    id: "timurlu-kisi-gevher-sad", devlet: "timurlu", tur: "siyasi", ad: "Gevher Şad Hatun",
    f: "", t: "1457", donem: "doğum okunmadı – 1457 (ölüm 861/1457)",
    not: "Şâhruh'un eşi, Uluğ Bey ve Baysungur'un annesi; Çağatay emiri Gıyâseddin Tarhan'ın kızı. 1388'de Şâhruh Mirza ile evlendi. Herat Camii'ni (Gevher Şad Camii) yaptırdı. 1446'da torunu Muhammed Şîraz'ı kuşatınca Şâhruh'u üzerine yürümeye ikna etti. Şâhruh'un 1447'deki ölümünden sonra Ebû Said Han, ihanet ettiğini ileri sürerek onu (yaklaşık 80 yaşını aşmışken) öldürttü; TDV başlığı (ö. 861/1457) verir. Gün okunmadı (TDV'de yok). Öldürülme yılı ile başlıktaki 861/1457 ölüm yılının aynı olay olduğu varsayımı Mac teyidi ister (Şâhruh ölümünden sonra, Ebû Said'in hükümdarlığı 1451–1469 içinde).",
    ilginc: "Halk arasında dindarlığı ve yaptırdığı türbe ve camilerle sevildi (TDV arama özeti).",
    kaynak: "AJAN OKUDU (WebFetch özeti; Mac teyidi bekliyor): TDV 'GEVHER ŞAD' https://islamansiklopedisi.org.tr/gevher-sad — «(ö. 861/1457)»; «1388’de Timur’un oğlu Şâhruh Mirza ile evlendi.»; «Ebû Said Han, kendisine ihanet ettiğini ileri sürerek tahminen seksen yaşını aşmış olan Gevher Şad’ı öldürttü.»; «Muhammed 1446’da Şîraz’ı kuşattı.»"
  },
  {
    id: "timurlu-kisi-toktamis", devlet: "timurlu", tur: "yabanci-hukumdar", ad: "Toktamış Han",
    f: "1340", t: "1405", donem: "yaklaşık 1340–1350 – 1405 (Altın Orda hanı 1379–1397)",
    not: "Altın Orda hanı; Timur'un başlangıçta desteklediği, sonra düşman olduğu hükümdar. Doğumu '1340 yılının sonları ile 1350 yıllarının başları arasında' (yaklaşık; f=1340 alt sınırdır). Altın Orda hanı (1379-1397); 1380'de Kalka yakınında Mamay'ı yendi; 23-26 Ağustos 1382'de Moskova'yı kuşattı. Timur'la Receb 793'te (Haziran 1391) Kondurca (Kunduzca) ırmağı boyunda ve 23 Cemâziyelâhir 797'de (15 Nisan 1395) Terek ırmağı boyunda çarpıştı, ikisinde de yenildi. Edigey ve adamlarınca takip edilirken atıyla Karaton ırmağındaki bir yarığa düşerek 807/1405'te öldü (gün yok).",
    ilginc: "Altın Orda'nın parçalanması 1391 ve 1395 yenilgilerinden sonra hızlandı (TDV 'Altın Orda Hanlığı' arama özeti). Atlasın kronoloji_timurlu.js'inde Kunduzca ve Terek maddeleri vardır; bu kart onlara bağlanabilir.",
    kaynak: "AJAN OKUDU (WebFetch özeti; Mac teyidi bekliyor): TDV 'TOKTAMIŞ HAN' https://islamansiklopedisi.org.tr/toktamis-han — «1340 yılının sonları ile 1350 yıllarının başları arasında dünyaya geldiği»; «23-26 Ağustos 1382 tarihinde Ryazan ve Suzdal knezlerinin desteğiyle Moskova’yı kuşattı»; «Receb 793 (Haziran 1391) tarihinde Kondurca (Kunduzca) ırmağı boyunda vuku buldu»; «23 Cemâziyelâhir 797’de (15 Nisan 1395) Terek ırmağı boyunda tekrar karşı karşıya geldi»; «(ö. 807/1405)»"
  }
];
