// -*- coding: utf-8 -*-
// YER_YAMA_ONCE1281_Z6 — yerleşimlerin 1000-1281 sahipliği (ZAMAN-Z6-YER-ONCE1281-1008, UMIT)
// window.YER_YAMA_ONCE1281_Z6 · ÖNERİ — koordinatör uygular. Rapor: denetim/ZAMAN-Z6-1008.md
// 🔴 v2 (ZAMAN-Z6-1009-KOORD-v2, UMIT, 9 Ekim 2026) — TABAN origin/main 0c4b383c1e91eddeaca7bbc967eeb0fab59da630.
//   1281-01-01 ve sonrası her dönem BU TABANDAKİ girdi.yukle() değeridir (AYNEN). v1
//   origin/makine/umit e28edfdc verisinden üretilmişti ve 6 kayıtta (Ankara · Kars · Kahire ·
//   Gence · Taşkent · Hucend) main'in sonraki 1281-1923 düzeltmelerini geri yazıyordu.
//   'Dokunulmadı' iddiası bu TABANA görelidir. Sınav: denetim/ARAC-ZAMAN-Z6-V2-SINAV-1009.py
// 🔴 GÜN ARALIĞI: yalnız 1281-01-01 ÖNCESİ (en erken 0330-05-11). 1281-01-01 ve sonrası
//   dönemlerin hiçbir alanı değişmedi; 'birlesti' kayıtlarında yalnız EPOK'lu ilk dönemin
//   `f:`si geriye çekildi (t ve öteki alanlar aynı). Üç haneli yıl 0YYY dolgulu.
// Her kayıt `s:` dizisinin TAMAMINI taşır: EPOK (1281-01-01) ilk dönemi gerçek ilk tarihle
// değiştirir ve/veya öncesine dönem ekler. 1281 SONRASI dönemlere DOKUNULMADI.
// `once1281.gecis`: 'birlesti' = son ön-dönem mevcut ilk dönemle aynı sahip, f geriye çekildi ·
//   'sinir-1281:a→b' = sahip 1281'de değişiyor, geçiş günü kaynakta YOK — t:1281-01-01 SINIR
//   İŞARETİDİR (mevcut verinin kendi epok kırılması; yalnız Selçuklu→ardıl/alt yapı kabul edildi).
// `once1281.dayanak[].tur`: 'edinim' = kaynak el değiştirmeyi tarihliyor · 'tanik' = kaynak o
//   tarihte sahibi gösteriyor, ediniş günü DEĞİL (öncesi bilinmiyor, YAZILMADI).
// ⚠️ Motor UFUK 1281-01-01 iken bu dönemler kırpılır — görünürlük Z1 (ufuk) + Z3 (boya) ile.
window.YER_YAMA_ONCE1281_Z6 = [
 {
  "ad": "İznik",
  "s": [
   {
    "f": "1078-01-01",
    "d": "selcuklu",
    "kaynak": "TDV iznik: 'Nikephoros adıyla tahta çıkarken Süleyman Şah da onun İstanbul’a hareketinin ardından İznik ve civarını fethedip İznik başşehir olmak üzere Anadolu’nun ilk Türk devletini, Anadolu Selçukluları’nı kurdu (1078).' · TDV içinde çelişki: aynı madde Azîmî'den 467 (1075) fethini de aktarır; ana metnin (1078) yılı alındı · ZAMAN-Z6-1008",
    "t": "1097-06-19",
    "kesinlik": {
     "f": "yil",
     "t": "gun"
    }
   },
   {
    "f": "1097-06-19",
    "d": "bizans",
    "kaynak": "TDV konya: 'Selçuklular’ın İznik’i 19 Haziran 1097’de Bizans’a teslim etmesi üzerine Selçuklu hükümdar ailesi tarafından Konya başşehir olarak seçildi.' · ZAMAN-Z6-1008",
    "t": "1204-04-13",
    "kesinlik": "gun"
   },
   {
    "f": "1204-04-13",
    "d": "iznik-imparatorlugu",
    "kaynak": "TDV iznik: 'Haçlı Seferi sırasında İstanbul’un Latinler’in eline geçmesi ve Bizans hâkimiyetinin ortadan kalkması üzerine 1204’te I. Theodoros Laskaris tarafından İznik Bizans Devleti kuruldu ve dört yıl sonra İstanbul Ortodoks Patrikliği de buraya nakledilerek Theodoros Laskaris’in Patrik IV.' · kaynak YIL verir; künye f'si 1204-04-13 olduğundan künye günü devralındı (CLAUDE.md §4 hassasiyet kuralı) — kaynaksız gün · ZAMAN-Z6-1008",
    "t": "1261-07-25",
    "kesinlik": "gun"
   },
   {
    "f": "1261-07-25",
    "t": "1331-03-02",
    "d": "bizans",
    "kaynak": "f 1281-01-01'den geri çekildi — TDV istanbul: 'Elli yedi yıl süren mücadeleden sonra 25 Temmuz 1261’de Haliç kıyısındaki Latin mahallesini yakan İznik birlikleri şehirdeki Batı hâkimiyetine son vermeyi başardı.' · ZAMAN-Z6-1008"
   },
   {
    "f": "1402-07-28",
    "t": "1403-09-01",
    "d": "isa-celebi"
   },
   {
    "f": "1403-09-01",
    "t": "1404-03-01",
    "d": "mehmed-celebi"
   },
   {
    "f": "1404-03-01",
    "t": "1411-02-17",
    "d": "suleyman-celebi"
   },
   {
    "f": "1411-02-17",
    "t": "1413-07-05",
    "d": "mehmed-celebi"
   },
   {
    "f": "1920-04-23",
    "t": "1923-10-29",
    "d": "tbmm-turkiye"
   }
  ],
  "once1281": {
   "gecis": "birlesti",
   "dayanak": [
    {
     "f": "1078-01-01",
     "d": "selcuklu",
     "tur": "edinim",
     "tdv": "iznik",
     "alinti": "Nikephoros adıyla tahta çıkarken Süleyman Şah da onun İstanbul’a hareketinin ardından İznik ve civarını fethedip İznik başşehir olmak üzere Anadolu’nun ilk Türk devletini, Anadolu Selçukluları’nı kurdu (1078).",
     "not": "TDV içinde çelişki: aynı madde Azîmî'den 467 (1075) fethini de aktarır; ana metnin (1078) yılı alındı"
    },
    {
     "f": "1097-06-19",
     "d": "bizans",
     "tur": "edinim",
     "tdv": "konya",
     "alinti": "Selçuklular’ın İznik’i 19 Haziran 1097’de Bizans’a teslim etmesi üzerine Selçuklu hükümdar ailesi tarafından Konya başşehir olarak seçildi."
    },
    {
     "f": "1204-04-13",
     "d": "iznik-imparatorlugu",
     "tur": "edinim",
     "tdv": "iznik",
     "alinti": "Haçlı Seferi sırasında İstanbul’un Latinler’in eline geçmesi ve Bizans hâkimiyetinin ortadan kalkması üzerine 1204’te I. Theodoros Laskaris tarafından İznik Bizans Devleti kuruldu ve dört yıl sonra İstanbul Ortodoks Patrikliği de buraya nakledilerek Theodoros Laskaris’in Patrik IV.",
     "not": "kaynak YIL verir; künye f'si 1204-04-13 olduğundan künye günü devralındı (CLAUDE.md §4 hassasiyet kuralı) — kaynaksız gün"
    },
    {
     "f": "1261-07-25",
     "d": "bizans",
     "tur": "edinim",
     "tdv": "istanbul",
     "alinti": "Elli yedi yıl süren mücadeleden sonra 25 Temmuz 1261’de Haliç kıyısındaki Latin mahallesini yakan İznik birlikleri şehirdeki Batı hâkimiyetine son vermeyi başardı."
    }
   ]
  }
 },
 {
  "ad": "İzmit",
  "s": [
   {
    "f": "1228-01-01",
    "d": "iznik-imparatorlugu",
    "kaynak": "TDV izmit: 'Uzun süre Bizans ve Latinler arasında el değiştiren şehir 1228’de yeniden Bizans hâkimiyetine geçti.' · TDV 'Bizans' der; 1228'deki Bizans = İznik İmparatorluğu (kimlik eşlemesi, tarih değil). Öncesi (1081 Selçuklu · 1085 Bizans · Latin dönemleri) kopuk, YAZILMADI · ZAMAN-Z6-1008",
    "t": "1261-07-25",
    "kesinlik": {
     "f": "yil",
     "t": "gun"
    }
   },
   {
    "f": "1261-07-25",
    "t": "1337-01-01",
    "d": "bizans",
    "kaynak": "f 1281-01-01'den geri çekildi — TDV istanbul: 'Elli yedi yıl süren mücadeleden sonra 25 Temmuz 1261’de Haliç kıyısındaki Latin mahallesini yakan İznik birlikleri şehirdeki Batı hâkimiyetine son vermeyi başardı.' · ZAMAN-Z6-1008"
   },
   {
    "f": "1402-07-28",
    "t": "1403-09-01",
    "d": "isa-celebi"
   },
   {
    "f": "1403-09-01",
    "t": "1404-03-01",
    "d": "mehmed-celebi"
   },
   {
    "f": "1404-03-01",
    "t": "1411-02-17",
    "d": "suleyman-celebi"
   },
   {
    "f": "1411-02-17",
    "t": "1413-07-05",
    "d": "mehmed-celebi"
   },
   {
    "f": "1920-04-23",
    "t": "1923-10-29",
    "d": "tbmm-turkiye"
   }
  ],
  "once1281": {
   "gecis": "birlesti",
   "dayanak": [
    {
     "f": "1228-01-01",
     "d": "iznik-imparatorlugu",
     "tur": "edinim",
     "tdv": "izmit",
     "alinti": "Uzun süre Bizans ve Latinler arasında el değiştiren şehir 1228’de yeniden Bizans hâkimiyetine geçti.",
     "not": "TDV 'Bizans' der; 1228'deki Bizans = İznik İmparatorluğu (kimlik eşlemesi, tarih değil). Öncesi (1081 Selçuklu · 1085 Bizans · Latin dönemleri) kopuk, YAZILMADI"
    },
    {
     "f": "1261-07-25",
     "d": "bizans",
     "tur": "edinim",
     "tdv": "istanbul",
     "alinti": "Elli yedi yıl süren mücadeleden sonra 25 Temmuz 1261’de Haliç kıyısındaki Latin mahallesini yakan İznik birlikleri şehirdeki Batı hâkimiyetine son vermeyi başardı."
    }
   ]
  }
 },
 {
  "ad": "Ankara",
  "s": [
   {
    "f": "1134-01-01",
    "d": "danismendli",
    "kaynak": "TDV ankara: 'Emîr Gazi’nin 1134’te ölümünden sonra yerine geçen oğlu Melik Muhammed devrinde de Ankara Dânişmendli hâkimiyetinde kaldı.' · TANIK (ediniş günü değil) · ZAMAN-Z6-1008",
    "t": "1142-01-01",
    "kesinlik": "yil"
   },
   {
    "f": "1142-01-01",
    "d": "selcuklu",
    "kaynak": "TDV ankara: 'Ancak onun ölümü üzerine hânedan mensupları arasında başlayan taht kavgalarından istifade eden Sultan Mesud Ankara, Çankırı, Kastamonu, Kayseri ve Malatya yörelerini Dânişmendliler’den aldı ve ilk üç şehrin idaresini küçük oğlu Şâhinşah’a bıraktı (1142).' · 1164 (Kılıcarslan kardeşinden aldı) ve 1204/1212 el değiştirmeleri Selçuklu hânedanı İÇİ — sahip değişmez · ZAMAN-Z6-1008",
    "t": "1281-01-01",
    "kesinlik": "yil"
   },
   {
    "f": "1281-01-01",
    "t": "1354-08-01",
    "d": "ahiler"
   },
   {
    "f": "1402-07-28",
    "t": "1404-03-01",
    "d": "timurlu",
    "kaynak": "f: TDV timur/ankara-savasi 28 Temmuz 1402 · t: Süleyman Çelebi’nin geçişi (aşağıda) · ⚠️ Timur’un Anadolu’dan çekilişi (TDV timur: Bayezid’in ölüm haberi Mart 1403) ile Mart 1404 arasında Ankara’nın FİİLÎ sahibi BULUNAMADI — timurlu dönemi bu arada kaynaksız · UYGULA-YERLESIM-0930 (0042/H-0037)"
   },
   {
    "f": "1404-03-01",
    "t": "1406-01-01",
    "d": "mehmed-celebi",
    "kesinlik": {
     "t": "yil"
    },
    "kaynak": "ANKARA-1406 (koordinatör hükmü, UMIT İRTİBAT 9 Ekim 2026 — BEYANLI): TDV ankara: \"Timur’un Anadolu’dan çekilmesiyle Amasya’da hüküm süren Çelebi Mehmed’in hâkimiyetine girdi. Fetret devri mücadeleleri sırasında Îsâ Çelebi tarafından kuşatıldıysa da alınamadı.\" · f 1404-03-01 eski timurlu ucudur (kaynaksız; Timur’un çekilişi daha erken olabilir) · t: aşağıdaki 1406 YILI · ⚠️ alıntı tek okuma, GET teyidi KASA kalemi"
   },
   {
    "f": "1406-01-01",
    "t": "1411-02-17",
    "d": "suleyman-celebi",
    "kesinlik": {
     "f": "yil"
    },
    "kaynak": "ANKARA-1406 (koordinatör hükmü, BEYANLI): f — TDV ankara: \"1406’da Süleyman Çelebi Ankara önlerine gelerek kaleyi muhasara altına aldı. Kale muhafızı Yâkub Bey bir müddet dayandı, ancak Vezîriâzam Çandarlı Ali Paşa’nın bir hilesi sonucu kaleyi Süleyman Çelebi’ye teslim etti.\" — YIL (gün/ay yok) · ÇELİŞKİ BEYANI: TDV suleyman-celebi-emir Mart 1404 bağlamında \"Hatta Ankara’nın onun kontrolü altında bulunduğu … anlaşılır\" der — 1404’ü ÇIKARIMLA ima eder, Ankara için tarih vermez; TDV ankara açık tarih verdiği için esas alındı · t: TDV suleyman-celebi-emir \"22 Şevval 813’te (17 Şubat 1411) Edirne’ye âni bir baskın yapan Mûsâ Çelebi şehri aldı\" (eski kayıttan) · ⚠️ alıntılar tek okuma, GET teyidi KASA kalemi"
   },
   {
    "f": "1411-02-17",
    "t": "1413-07-05",
    "d": "mehmed-celebi"
   },
   {
    "f": "1920-04-23",
    "t": "1923-10-29",
    "d": "tbmm-turkiye"
   }
  ],
  "once1281": {
   "gecis": "sinir-1281:selcuklu→ahiler",
   "dayanak": [
    {
     "f": "1134-01-01",
     "d": "danismendli",
     "tur": "tanik",
     "tdv": "ankara",
     "alinti": "Emîr Gazi’nin 1134’te ölümünden sonra yerine geçen oğlu Melik Muhammed devrinde de Ankara Dânişmendli hâkimiyetinde kaldı."
    },
    {
     "f": "1142-01-01",
     "d": "selcuklu",
     "tur": "edinim",
     "tdv": "ankara",
     "alinti": "Ancak onun ölümü üzerine hânedan mensupları arasında başlayan taht kavgalarından istifade eden Sultan Mesud Ankara, Çankırı, Kastamonu, Kayseri ve Malatya yörelerini Dânişmendliler’den aldı ve ilk üç şehrin idaresini küçük oğlu Şâhinşah’a bıraktı (1142).",
     "not": "1164 (Kılıcarslan kardeşinden aldı) ve 1204/1212 el değiştirmeleri Selçuklu hânedanı İÇİ — sahip değişmez"
    }
   ]
  }
 },
 {
  "ad": "Kütahya",
  "s": [
   {
    "f": "1233-01-01",
    "t": "1300-01-01",
    "d": "selcuklu",
    "kaynak": "f 1281-01-01'den geri çekildi — TDV kutahya: 'Alâeddin Keykubad zamanında İznik İmparatorluğu’ndan geri alındı (1233).' · 1080/1097/1180 tanıklıkları kopuk (İznik'e geçiş günü yok), YAZILMADI · ZAMAN-Z6-1008"
   },
   {
    "f": "1300-01-01",
    "t": "1381-01-01",
    "d": "germiyan"
   },
   {
    "f": "1402-07-28",
    "t": "1402-09-15",
    "d": "timurlu"
   },
   {
    "f": "1402-09-15",
    "t": "1429-01-01",
    "d": "germiyan"
   },
   {
    "f": "1920-04-23",
    "t": "1923-10-29",
    "d": "tbmm-turkiye"
   }
  ],
  "once1281": {
   "gecis": "birlesti",
   "dayanak": [
    {
     "f": "1233-01-01",
     "d": "selcuklu",
     "tur": "edinim",
     "tdv": "kutahya",
     "alinti": "Alâeddin Keykubad zamanında İznik İmparatorluğu’ndan geri alındı (1233).",
     "not": "1080/1097/1180 tanıklıkları kopuk (İznik'e geçiş günü yok), YAZILMADI"
    }
   ]
  }
 },
 {
  "ad": "Isparta",
  "s": [
   {
    "f": "1204-01-01",
    "t": "1297-01-01",
    "d": "selcuklu",
    "kaynak": "f 1281-01-01'den geri çekildi — TDV isparta: 'Kılıcarslan zamanında 1204’te zaptedilmiştir ( el-Evâmirü’l-ʿAlâʾiyye , s.' · aynı madde 1196'da daha önce zaptedilmiş olabileceğini çıkarır (ihtimal cümlesi) — 1204 alındı · ZAMAN-Z6-1008"
   },
   {
    "f": "1297-01-01",
    "t": "1391-01-01",
    "d": "hamid"
   },
   {
    "f": "1402-07-28",
    "t": "1402-09-15",
    "d": "timurlu"
   },
   {
    "f": "1402-09-15",
    "t": "1415-03-01",
    "d": "karaman"
   },
   {
    "f": "1920-04-23",
    "t": "1923-10-29",
    "d": "tbmm-turkiye"
   }
  ],
  "once1281": {
   "gecis": "birlesti",
   "dayanak": [
    {
     "f": "1204-01-01",
     "d": "selcuklu",
     "tur": "edinim",
     "tdv": "isparta",
     "alinti": "Kılıcarslan zamanında 1204’te zaptedilmiştir ( el-Evâmirü’l-ʿAlâʾiyye , s.",
     "not": "aynı madde 1196'da daha önce zaptedilmiş olabileceğini çıkarır (ihtimal cümlesi) — 1204 alındı"
    }
   ]
  }
 },
 {
  "ad": "Manisa",
  "s": [
   {
    "f": "1204-04-13",
    "d": "iznik-imparatorlugu",
    "kaynak": "TDV manisa: 'Latinler’in 1204’te İstanbul’u almalarından sonra İznik İmparatorluğu’nun sınırlarına dahil edildi.' · kaynak YIL verir; künye günü devralındı — kaynaksız gün · ZAMAN-Z6-1008",
    "t": "1261-07-25",
    "kesinlik": "gun"
   },
   {
    "f": "1261-07-25",
    "t": "1313-01-01",
    "d": "bizans",
    "kaynak": "f 1281-01-01'den geri çekildi — TDV istanbul: 'Elli yedi yıl süren mücadeleden sonra 25 Temmuz 1261’de Haliç kıyısındaki Latin mahallesini yakan İznik birlikleri şehirdeki Batı hâkimiyetine son vermeyi başardı.' · ZAMAN-Z6-1008"
   },
   {
    "f": "1313-01-01",
    "t": "1390-01-01",
    "d": "saruhan"
   },
   {
    "f": "1402-07-28",
    "t": "1402-08-17",
    "d": "timurlu"
   },
   {
    "f": "1402-08-17",
    "t": "1415-01-01",
    "d": "saruhan"
   },
   {
    "f": "1920-04-23",
    "t": "1923-10-29",
    "d": "tbmm-turkiye"
   }
  ],
  "once1281": {
   "gecis": "birlesti",
   "dayanak": [
    {
     "f": "1204-04-13",
     "d": "iznik-imparatorlugu",
     "tur": "edinim",
     "tdv": "manisa",
     "alinti": "Latinler’in 1204’te İstanbul’u almalarından sonra İznik İmparatorluğu’nun sınırlarına dahil edildi.",
     "not": "kaynak YIL verir; künye günü devralındı — kaynaksız gün"
    },
    {
     "f": "1261-07-25",
     "d": "bizans",
     "tur": "edinim",
     "tdv": "istanbul",
     "alinti": "Elli yedi yıl süren mücadeleden sonra 25 Temmuz 1261’de Haliç kıyısındaki Latin mahallesini yakan İznik birlikleri şehirdeki Batı hâkimiyetine son vermeyi başardı."
    }
   ]
  }
 },
 {
  "ad": "Antalya",
  "s": [
   {
    "f": "1207-03-05",
    "d": "selcuklu",
    "kaynak": "TDV antalya: 'Nihayet 5 Mart 1207’de Latin idaresinden memnun olmayan Rumlar’ın da desteği ile fethi gerçekleştirdi.' · önceki sahip 'Latin idaresi' (Aldobrandini) — künyesi yok, YAZILMADI · ZAMAN-Z6-1008",
    "t": "1212-01-01",
    "kesinlik": {
     "f": "gun",
     "t": "yil"
    }
   },
   {
    "f": "1212-01-01",
    "d": "kibris-krallik",
    "kaynak": "TDV antalya: 'Ancak bir süre sonra Kıbrıs kralının da desteği ile şehirdeki yerli hıristiyan ahalinin çıkardığı isyan sonucu Antalya 1212’de Kıbrıslılar’ın eline geçti; fakat 22 Ocak 1216’da İzzeddin Keykâvus tarafından yeniden fethedilerek valiliği tekrar Mübârizüddin Ertokuş’a verildi.' · ZAMAN-Z6-1008",
    "t": "1216-01-22",
    "kesinlik": {
     "f": "yil",
     "t": "gun"
    }
   },
   {
    "f": "1216-01-22",
    "t": "1300-01-01",
    "d": "selcuklu",
    "kaynak": "f 1281-01-01'den geri çekildi — TDV antalya: 'Ancak bir süre sonra Kıbrıs kralının da desteği ile şehirdeki yerli hıristiyan ahalinin çıkardığı isyan sonucu Antalya 1212’de Kıbrıslılar’ın eline geçti; fakat 22 Ocak 1216’da İzzeddin Keykâvus tarafından yeniden fethedilerek valiliği tekrar Mübârizüddin Ertokuş’a verildi.' · ZAMAN-Z6-1008"
   },
   {
    "f": "1300-01-01",
    "t": "1321-01-01",
    "d": "hamid"
   },
   {
    "f": "1321-01-01",
    "t": "1392-01-01",
    "d": "teke"
   },
   {
    "f": "1402-07-28",
    "t": "1423-01-01",
    "d": "teke"
   },
   {
    "f": "1920-04-23",
    "t": "1923-10-29",
    "d": "tbmm-turkiye"
   }
  ],
  "once1281": {
   "gecis": "birlesti",
   "dayanak": [
    {
     "f": "1207-03-05",
     "d": "selcuklu",
     "tur": "edinim",
     "tdv": "antalya",
     "alinti": "Nihayet 5 Mart 1207’de Latin idaresinden memnun olmayan Rumlar’ın da desteği ile fethi gerçekleştirdi.",
     "not": "önceki sahip 'Latin idaresi' (Aldobrandini) — künyesi yok, YAZILMADI"
    },
    {
     "f": "1212-01-01",
     "d": "kibris-krallik",
     "tur": "edinim",
     "tdv": "antalya",
     "alinti": "Ancak bir süre sonra Kıbrıs kralının da desteği ile şehirdeki yerli hıristiyan ahalinin çıkardığı isyan sonucu Antalya 1212’de Kıbrıslılar’ın eline geçti; fakat 22 Ocak 1216’da İzzeddin Keykâvus tarafından yeniden fethedilerek valiliği tekrar Mübârizüddin Ertokuş’a verildi."
    },
    {
     "f": "1216-01-22",
     "d": "selcuklu",
     "tur": "edinim",
     "tdv": "antalya",
     "alinti": "Ancak bir süre sonra Kıbrıs kralının da desteği ile şehirdeki yerli hıristiyan ahalinin çıkardığı isyan sonucu Antalya 1212’de Kıbrıslılar’ın eline geçti; fakat 22 Ocak 1216’da İzzeddin Keykâvus tarafından yeniden fethedilerek valiliği tekrar Mübârizüddin Ertokuş’a verildi."
    }
   ]
  }
 },
 {
  "ad": "Karaman",
  "s": [
   {
    "f": "1256-01-01",
    "t": "1397-07-01",
    "d": "karaman",
    "kaynak": "f 1281-01-01'den geri çekildi — TDV karaman: 'Selçuklular’ın çöküş dönemi sırasında kurulan Karamanoğulları Beyliği’nin eline geçti (654/1256) ve daha sonra beyliğin merkezi oldu.' · 1165 Selçuklu ilhakı ile 1256 arası KOPUK: TDV silifke 1210'da Levon'un Lârende'yi Saint Jean şövalyelerine bıraktığını yazar — iki madde çelişiyor, 1256 öncesi YAZILMADI · ZAMAN-Z6-1008"
   },
   {
    "f": "1402-07-28",
    "t": "1402-09-15",
    "d": "timurlu"
   },
   {
    "f": "1402-09-15",
    "t": "1468-01-01",
    "d": "karaman"
   },
   {
    "f": "1920-04-23",
    "t": "1923-10-29",
    "d": "tbmm-turkiye"
   }
  ],
  "once1281": {
   "gecis": "birlesti",
   "dayanak": [
    {
     "f": "1256-01-01",
     "d": "karaman",
     "tur": "edinim",
     "tdv": "karaman",
     "alinti": "Selçuklular’ın çöküş dönemi sırasında kurulan Karamanoğulları Beyliği’nin eline geçti (654/1256) ve daha sonra beyliğin merkezi oldu.",
     "not": "1165 Selçuklu ilhakı ile 1256 arası KOPUK: TDV silifke 1210'da Levon'un Lârende'yi Saint Jean şövalyelerine bıraktığını yazar — iki madde çelişiyor, 1256 öncesi YAZILMADI"
    }
   ]
  }
 },
 {
  "ad": "Niğde",
  "s": [
   {
    "f": "1214-01-01",
    "t": "1308-01-01",
    "d": "selcuklu",
    "kaynak": "f 1281-01-01'den geri çekildi — TDV nigde: 'Zeynüddin Beşâre’nin ismi, Sinop’un 611 (1214) yılında fethi sonrasında girişilen inşa ve imar faaliyetleri sırasında da Niğde beyi olarak geçer.' · TANIK (ediniş günü değil) · ZAMAN-Z6-1008"
   },
   {
    "f": "1308-01-01",
    "t": "1335-01-01",
    "d": "ilhanli"
   },
   {
    "f": "1335-01-01",
    "t": "1366-01-01",
    "d": "eretna",
    "kaynak": "TDV nigde: 'XIV. yüzyılın ilk yarısında Niğde ve çevresi Eretnaoğulları’nın idaresi altına girdi' · 'Karamanoğlu Alâeddin Bey 768’de (1366-67) Niğde ve Aksaray’ı kendi topraklarına kattı' · TDV eretnaogullari: 'İbn Battûta bu yıllarda Eretna’nın Aksaray, Niğde, Kayseri ve Sivas’ı Şeyh Hasan adına idare ettiğini … bildirir' · 'Öldüğünde … Niğde, Aksaray, Erzincan … onun hâkimiyeti altındaydı' — başlangıç: künye günü devralındı · ⚠️ ESKİ ilhanli dönemi 1366’ya uzanıyordu, ilhanli künyesi 1353-01-01’de bitiyor (HAYALET) · KUNYE-ANADOLU-0081 H-0005"
   },
   {
    "f": "1366-01-01",
    "t": "1468-01-01",
    "d": "karaman"
   },
   {
    "f": "1920-04-23",
    "t": "1923-10-29",
    "d": "tbmm-turkiye"
   }
  ],
  "once1281": {
   "gecis": "birlesti",
   "dayanak": [
    {
     "f": "1214-01-01",
     "d": "selcuklu",
     "tur": "tanik",
     "tdv": "nigde",
     "alinti": "Zeynüddin Beşâre’nin ismi, Sinop’un 611 (1214) yılında fethi sonrasında girişilen inşa ve imar faaliyetleri sırasında da Niğde beyi olarak geçer."
    }
   ]
  }
 },
 {
  "ad": "Kayseri",
  "s": [
   {
    "f": "1143-01-01",
    "d": "danismendli",
    "kaynak": "TDV kayseri: 'Dânişmendli Beyi Emîr Gazi’nin (Melik Gazi) Kayseri’yi ele geçirmesi üzerine büyük oğlu Melik Muhammed şehri tamir ettirerek burayı merkez yaptı, daha önceki akınlarda harap olan şehrin imarına çalıştı; 537’de (1143) Kayseri’de vefat ederek Ulucami’nin kıble tarafındaki türbesine gömüldü.' · Dânişmendli fethi tarihsiz; 1067 'muhtemelen' Türk ele geçirmesi YAZILMADI · TANIK (ediniş günü değil) · ZAMAN-Z6-1008",
    "t": "1169-01-01",
    "kesinlik": "yil"
   },
   {
    "f": "1169-01-01",
    "d": "selcuklu",
    "kaynak": "TDV kayseri: 'Kılıcarslan Kayseri ve civarını 564’te (1169) Selçuklu topraklarına kattı.' · 1243 Kösedağ sonrası Moğol eline geçiş (10 günlük direniş) Selçuklu'yu kaldırmadı — vesâyet `v:` önerilmedi; 1281'de mevcut veri ilhanli · ZAMAN-Z6-1008",
    "t": "1281-01-01",
    "kesinlik": "yil"
   },
   {
    "f": "1281-01-01",
    "t": "1335-01-01",
    "d": "ilhanli"
   },
   {
    "f": "1335-01-01",
    "t": "1381-01-01",
    "d": "eretna"
   },
   {
    "f": "1381-01-01",
    "t": "1398-07-15",
    "d": "burhaneddin"
   },
   {
    "f": "1402-07-28",
    "t": "1402-09-15",
    "d": "timurlu"
   },
   {
    "f": "1402-09-15",
    "t": "1419-01-01",
    "d": "karaman"
   },
   {
    "f": "1920-04-23",
    "t": "1923-10-29",
    "d": "tbmm-turkiye"
   }
  ],
  "once1281": {
   "gecis": "sinir-1281:selcuklu→ilhanli",
   "dayanak": [
    {
     "f": "1143-01-01",
     "d": "danismendli",
     "tur": "tanik",
     "tdv": "kayseri",
     "alinti": "Dânişmendli Beyi Emîr Gazi’nin (Melik Gazi) Kayseri’yi ele geçirmesi üzerine büyük oğlu Melik Muhammed şehri tamir ettirerek burayı merkez yaptı, daha önceki akınlarda harap olan şehrin imarına çalıştı; 537’de (1143) Kayseri’de vefat ederek Ulucami’nin kıble tarafındaki türbesine gömüldü.",
     "not": "Dânişmendli fethi tarihsiz; 1067 'muhtemelen' Türk ele geçirmesi YAZILMADI"
    },
    {
     "f": "1169-01-01",
     "d": "selcuklu",
     "tur": "edinim",
     "tdv": "kayseri",
     "alinti": "Kılıcarslan Kayseri ve civarını 564’te (1169) Selçuklu topraklarına kattı.",
     "not": "1243 Kösedağ sonrası Moğol eline geçiş (10 günlük direniş) Selçuklu'yu kaldırmadı — vesâyet `v:` önerilmedi; 1281'de mevcut veri ilhanli"
    }
   ]
  }
 },
 {
  "ad": "Sinop",
  "s": [
   {
    "f": "1214-01-01",
    "d": "selcuklu",
    "kaynak": "TDV nigde: 'Zeynüddin Beşâre’nin ismi, Sinop’un 611 (1214) yılında fethi sonrasında girişilen inşa ve imar faaliyetleri sırasında da Niğde beyi olarak geçer.' · başka maddeden (niğde), cümle Sinop'un fethini tarihliyor · ZAMAN-Z6-1008",
    "t": "1259-01-01",
    "kesinlik": "yil"
   },
   {
    "f": "1259-01-01",
    "d": "trabzon-rum",
    "kaynak": "TDV sinop: 'İzzeddin Keykâvus arasındaki rekabet sırasında Trabzon Rumları kısa bir süre Sinop’ta tekrar egemenlik kurdu (657/1259).' · ZAMAN-Z6-1008",
    "t": "1266-01-01",
    "kesinlik": "yil"
   },
   {
    "f": "1266-01-01",
    "d": "selcuklu",
    "kaynak": "TDV sinop: 'Ancak şehir, Abaka Han’dan kaybedilen toprakları ele geçirmek için izin alan Muînüddin Süleyman Pervâne tarafından geri alındı (664/1266).' · Pervâne Selçuklu adına aldı; pervane künyesi 1277'de başlar · ZAMAN-Z6-1008",
    "t": "1281-01-01",
    "kesinlik": "yil"
   },
   {
    "f": "1281-01-01",
    "t": "1322-01-01",
    "d": "pervane"
   },
   {
    "f": "1322-01-01",
    "t": "1461-06-01",
    "d": "candar"
   },
   {
    "f": "1920-04-23",
    "t": "1923-10-29",
    "d": "tbmm-turkiye"
   }
  ],
  "once1281": {
   "gecis": "sinir-1281:selcuklu→pervane",
   "dayanak": [
    {
     "f": "1214-01-01",
     "d": "selcuklu",
     "tur": "edinim",
     "tdv": "nigde",
     "alinti": "Zeynüddin Beşâre’nin ismi, Sinop’un 611 (1214) yılında fethi sonrasında girişilen inşa ve imar faaliyetleri sırasında da Niğde beyi olarak geçer.",
     "not": "başka maddeden (niğde), cümle Sinop'un fethini tarihliyor"
    },
    {
     "f": "1259-01-01",
     "d": "trabzon-rum",
     "tur": "edinim",
     "tdv": "sinop",
     "alinti": "İzzeddin Keykâvus arasındaki rekabet sırasında Trabzon Rumları kısa bir süre Sinop’ta tekrar egemenlik kurdu (657/1259)."
    },
    {
     "f": "1266-01-01",
     "d": "selcuklu",
     "tur": "edinim",
     "tdv": "sinop",
     "alinti": "Ancak şehir, Abaka Han’dan kaybedilen toprakları ele geçirmek için izin alan Muînüddin Süleyman Pervâne tarafından geri alındı (664/1266).",
     "not": "Pervâne Selçuklu adına aldı; pervane künyesi 1277'de başlar"
    }
   ]
  }
 },
 {
  "ad": "Tokat",
  "s": [
   {
    "f": "1074-01-01",
    "d": "danismendli",
    "kaynak": "TDV tokat: '1071 Malazgirt zaferinin ardından Emîr Dânişmend 1074’te Tokat’ı fethetti.' · ZAMAN-Z6-1008",
    "t": "1175-01-01",
    "kesinlik": "yil"
   },
   {
    "f": "1175-01-01",
    "d": "selcuklu",
    "kaynak": "TDV tokat: 'Kılıcarslan 1175’te Dânişmendliler’i ortadan kaldırınca Tokat Selçuklu hâkimiyetine geçti.' · ZAMAN-Z6-1008",
    "t": "1281-01-01",
    "kesinlik": "yil"
   },
   {
    "f": "1281-01-01",
    "t": "1335-01-01",
    "d": "ilhanli"
   },
   {
    "f": "1335-01-01",
    "t": "1381-01-01",
    "d": "eretna"
   },
   {
    "f": "1381-01-01",
    "t": "1393-06-01",
    "d": "burhaneddin"
   },
   {
    "f": "1402-07-28",
    "t": "1413-07-05",
    "d": "mehmed-celebi"
   },
   {
    "f": "1920-04-23",
    "t": "1923-10-29",
    "d": "tbmm-turkiye"
   }
  ],
  "once1281": {
   "gecis": "sinir-1281:selcuklu→ilhanli",
   "dayanak": [
    {
     "f": "1074-01-01",
     "d": "danismendli",
     "tur": "edinim",
     "tdv": "tokat",
     "alinti": "1071 Malazgirt zaferinin ardından Emîr Dânişmend 1074’te Tokat’ı fethetti."
    },
    {
     "f": "1175-01-01",
     "d": "selcuklu",
     "tur": "edinim",
     "tdv": "tokat",
     "alinti": "Kılıcarslan 1175’te Dânişmendliler’i ortadan kaldırınca Tokat Selçuklu hâkimiyetine geçti."
    }
   ]
  }
 },
 {
  "ad": "Sivas",
  "s": [
   {
    "f": "1184-01-01",
    "d": "selcuklu",
    "kaynak": "TDV sivas: 'Kılıcarslan’ın topraklarını on bir oğlu arasında paylaştırmasının ardından (580/1184) Sivas sırasıyla Kutbüddin Melikşah, II.' · 1076-77/1080 fethi 'bazı araştırmalarda' — YAZILMADI; Dânişmendli dönemi tarihsiz. 1243 Baycu Noyan ele geçirişi Selçuklu'yu kaldırmadı · TANIK (ediniş günü değil) · ZAMAN-Z6-1008",
    "t": "1281-01-01",
    "kesinlik": "yil"
   },
   {
    "f": "1281-01-01",
    "t": "1335-01-01",
    "d": "ilhanli"
   },
   {
    "f": "1335-01-01",
    "t": "1381-01-01",
    "d": "eretna"
   },
   {
    "f": "1381-01-01",
    "t": "1398-07-15",
    "d": "burhaneddin"
   },
   {
    "f": "1402-07-28",
    "t": "1408-06-01",
    "d": "timurlu"
   },
   {
    "f": "1408-06-01",
    "t": "1413-07-05",
    "d": "mehmed-celebi"
   },
   {
    "f": "1920-04-23",
    "t": "1923-10-29",
    "d": "tbmm-turkiye"
   }
  ],
  "once1281": {
   "gecis": "sinir-1281:selcuklu→ilhanli",
   "dayanak": [
    {
     "f": "1184-01-01",
     "d": "selcuklu",
     "tur": "tanik",
     "tdv": "sivas",
     "alinti": "Kılıcarslan’ın topraklarını on bir oğlu arasında paylaştırmasının ardından (580/1184) Sivas sırasıyla Kutbüddin Melikşah, II.",
     "not": "1076-77/1080 fethi 'bazı araştırmalarda' — YAZILMADI; Dânişmendli dönemi tarihsiz. 1243 Baycu Noyan ele geçirişi Selçuklu'yu kaldırmadı"
    }
   ]
  }
 },
 {
  "ad": "Trabzon",
  "s": [
   {
    "f": "1204-01-01",
    "t": "1461-08-15",
    "d": "trabzon-rum",
    "kaynak": "f 1281-01-01'den geri çekildi — TDV trabzon: '1204’te İstanbul’da Latin idaresinin kurulması üzerine Trabzon’a kaçan Aleksios Komnenos kendini imparator ilân edince şehir bu yeni devletin merkezi haline geldi.' · 1081 Türk idaresi kopuk, YAZILMADI · ZAMAN-Z6-1008"
   },
   {
    "f": "1916-04-18",
    "t": "1917-03-15",
    "d": "rusya"
   },
   {
    "f": "1917-03-15",
    "t": "1917-11-07",
    "d": "rusya-gecici-hukumet"
   },
   {
    "f": "1917-11-07",
    "t": "1918-02-24",
    "d": "transkafkasya"
   },
   {
    "f": "1920-04-23",
    "t": "1923-10-29",
    "d": "tbmm-turkiye"
   }
  ],
  "once1281": {
   "gecis": "birlesti",
   "dayanak": [
    {
     "f": "1204-01-01",
     "d": "trabzon-rum",
     "tur": "edinim",
     "tdv": "trabzon",
     "alinti": "1204’te İstanbul’da Latin idaresinin kurulması üzerine Trabzon’a kaçan Aleksios Komnenos kendini imparator ilân edince şehir bu yeni devletin merkezi haline geldi.",
     "not": "1081 Türk idaresi kopuk, YAZILMADI"
    }
   ]
  }
 },
 {
  "ad": "Giresun",
  "s": [
   {
    "f": "1204-01-01",
    "t": "1461-08-15",
    "d": "trabzon-rum",
    "kaynak": "f 1281-01-01'den geri çekildi — TDV giresun: 'Haçlılar’ın İstanbul’u işgallerinin (1204) ardından Trabzon’da kurulan Rum İmparatorluğu’nun sınırları içinde kalan kaleye yönelik Türk akınları ve tehdidi bundan sonra da sürdü.' · ZAMAN-Z6-1008"
   },
   {
    "f": "1920-04-23",
    "t": "1923-10-29",
    "d": "tbmm-turkiye"
   }
  ],
  "once1281": {
   "gecis": "birlesti",
   "dayanak": [
    {
     "f": "1204-01-01",
     "d": "trabzon-rum",
     "tur": "edinim",
     "tdv": "giresun",
     "alinti": "Haçlılar’ın İstanbul’u işgallerinin (1204) ardından Trabzon’da kurulan Rum İmparatorluğu’nun sınırları içinde kalan kaleye yönelik Türk akınları ve tehdidi bundan sonra da sürdü."
    }
   ]
  }
 },
 {
  "ad": "Rize",
  "s": [
   {
    "f": "1204-01-01",
    "t": "1461-08-15",
    "d": "trabzon-rum",
    "kaynak": "f 1281-01-01'den geri çekildi — TDV rize: 'Haçlı Seferi’nden sonra Komnenoslar’ın Gürcü Krallığı’nın desteğiyle Trabzon merkez olmak üzere kurdukları Trabzon Rum Devleti’nin sınırları içinde kaldı (1204).' · ZAMAN-Z6-1008"
   },
   {
    "f": "1916-03-08",
    "t": "1917-03-15",
    "d": "rusya",
    "kaynak": "TDV rize (gövde okundu): Rus işgali 8 Mart 1916, öncesinde bombardıman · Çaykıran 2021 (Askerî Tarih Araştırmaları Dergisi, doi 10.46953/askeritarih.814421) aynı gün; Sarı-Bay '6 Mart' der — TDV esas · NOKTA-KAFKAS-0077 §6 · UYGULA-YERLESIM-0930"
   },
   {
    "f": "1917-03-15",
    "t": "1917-11-07",
    "d": "rusya-gecici-hukumet"
   },
   {
    "f": "1917-11-07",
    "t": "1918-03-02",
    "d": "transkafkasya",
    "kaynak": "Rize'nin geri alınışı 2 Mart 1918 — KURUMSAL kaynak (Rize TSO · Rize İl Sağlık Müdürlüğü tarihçe sayfaları), akademik teyit YOK · NOKTA-KAFKAS-0077 §6 · UYGULA-YERLESIM-0930"
   },
   {
    "f": "1920-04-23",
    "t": "1923-10-29",
    "d": "tbmm-turkiye"
   }
  ],
  "once1281": {
   "gecis": "birlesti",
   "dayanak": [
    {
     "f": "1204-01-01",
     "d": "trabzon-rum",
     "tur": "edinim",
     "tdv": "rize",
     "alinti": "Haçlı Seferi’nden sonra Komnenoslar’ın Gürcü Krallığı’nın desteğiyle Trabzon merkez olmak üzere kurdukları Trabzon Rum Devleti’nin sınırları içinde kaldı (1204)."
    }
   ]
  }
 },
 {
  "ad": "Erzincan",
  "s": [
   {
    "f": "1142-01-01",
    "d": "mengucuklu",
    "kaynak": "TDV erzincan: 'Melik İshak’ın 1142’de vefatı üzerine beylik ikiye bölündü ve Erzincan Dâvud Şah’ın idaresine girdi.' · Mengücüklü hânedanı İÇİ bölünme — sahip değişmez · TANIK (ediniş günü değil) · ZAMAN-Z6-1008",
    "t": "1228-01-01",
    "kesinlik": "yil"
   },
   {
    "f": "1228-01-01",
    "d": "selcuklu",
    "kaynak": "TDV erzincan: 'Alâeddin Keykubad tarafından Anadolu Selçuklu topraklarına katıldı (1228).' · ZAMAN-Z6-1008",
    "t": "1281-01-01",
    "kesinlik": "yil"
   },
   {
    "f": "1281-01-01",
    "t": "1335-01-01",
    "d": "ilhanli"
   },
   {
    "f": "1335-01-01",
    "t": "1378-01-01",
    "d": "eretna",
    "kaynak": "TDV erzincan: 'Erzincan önce Timurtaş’ın, ardından onun Anadolu’dan ayrılması ile Eretna Bey’in hükmüne girdi' — YIL VERMİYOR ⇒ eretna künyesinin günü (1335-01-01) devralındı, gün kaynaksız · bitiş: 'Pîr Hüseyin Bey’in vefatıyla (1378) … Mutahharten’in Erzincan emîri olması' · ⚠️ ESKİ 1348 başlangıcı 'Bu sırada şehir Ahî İne (Ayna) Bey’in idaresindeydi (1348)' cümlesinden okunmuştu: o yıl Eretna’ya geçişi DEĞİL Ahî İne idaresini tarihler (TDV tuzağı ⑧) · KUNYE-ANADOLU-0081 H-0005"
   },
   {
    "f": "1378-01-01",
    "t": "1401-02-01",
    "d": "mutahharten",
    "kaynak": "TDV erzincan: 'Pîr Hüseyin Bey’in vefatıyla (1378) Eretna emîrlerinden Mutahharten’in Erzincan emîri olması' · TDV akkoyunlular: '(1378), Erzincan ve Bayburt … Mutahharten’in eline geçti' — YIL (eski 1379 = Eretna kuşatması) · KRONO-2S-3 19 Eyl 2026"
   },
   {
    "f": "1402-07-28",
    "t": "1410-01-01",
    "d": "mutahharten"
   },
   {
    "f": "1410-01-01",
    "t": "1422-01-01",
    "d": "karakoyunlu",
    "kaynak": "TDV erzincan: 'Erzincan 1410 yılında Karakoyunlu hâkimiyetine girdi' · 'Karayülük Osman … Akkoyunlu topraklarına katıldı (1422)' · 'Uzun Hasan … yeniden Akkoyunlu hâkimiyetine aldı (1457)' · TDV uzun-hasan: 'Cihan Şah'ın 854'te (1450) Erzincan'a ordu gönderip burayı alması' — YIL"
   },
   {
    "f": "1422-01-01",
    "t": "1450-01-01",
    "d": "akkoyunlu",
    "kaynak": "TDV erzincan: 'Erzincan 1410 yılında Karakoyunlu hâkimiyetine girdi' · 'Karayülük Osman … Akkoyunlu topraklarına katıldı (1422)' · 'Uzun Hasan … yeniden Akkoyunlu hâkimiyetine aldı (1457)' · TDV uzun-hasan: 'Cihan Şah'ın 854'te (1450) Erzincan'a ordu gönderip burayı alması' — YIL"
   },
   {
    "f": "1450-01-01",
    "t": "1457-01-01",
    "d": "karakoyunlu",
    "kaynak": "TDV erzincan: 'Erzincan 1410 yılında Karakoyunlu hâkimiyetine girdi' · 'Karayülük Osman … Akkoyunlu topraklarına katıldı (1422)' · 'Uzun Hasan … yeniden Akkoyunlu hâkimiyetine aldı (1457)' · TDV uzun-hasan: 'Cihan Şah'ın 854'te (1450) Erzincan'a ordu gönderip burayı alması' — YIL"
   },
   {
    "f": "1457-01-01",
    "t": "1502-01-01",
    "d": "akkoyunlu",
    "kaynak": "TDV erzincan: 'Erzincan 1410 yılında Karakoyunlu hâkimiyetine girdi' · 'Karayülük Osman … Akkoyunlu topraklarına katıldı (1422)' · 'Uzun Hasan … yeniden Akkoyunlu hâkimiyetine aldı (1457)' · TDV uzun-hasan: 'Cihan Şah'ın 854'te (1450) Erzincan'a ordu gönderip burayı alması' — YIL"
   },
   {
    "f": "1502-01-01",
    "t": "1514-09-06",
    "d": "safevi"
   },
   {
    "f": "1916-07-24",
    "t": "1917-03-15",
    "d": "rusya"
   },
   {
    "f": "1917-03-15",
    "t": "1917-11-07",
    "d": "rusya-gecici-hukumet"
   },
   {
    "f": "1917-11-07",
    "t": "1918-02-26",
    "d": "transkafkasya"
   },
   {
    "f": "1920-04-23",
    "t": "1923-10-29",
    "d": "tbmm-turkiye"
   }
  ],
  "once1281": {
   "gecis": "sinir-1281:selcuklu→ilhanli",
   "dayanak": [
    {
     "f": "1142-01-01",
     "d": "mengucuklu",
     "tur": "tanik",
     "tdv": "erzincan",
     "alinti": "Melik İshak’ın 1142’de vefatı üzerine beylik ikiye bölündü ve Erzincan Dâvud Şah’ın idaresine girdi.",
     "not": "Mengücüklü hânedanı İÇİ bölünme — sahip değişmez"
    },
    {
     "f": "1228-01-01",
     "d": "selcuklu",
     "tur": "edinim",
     "tdv": "erzincan",
     "alinti": "Alâeddin Keykubad tarafından Anadolu Selçuklu topraklarına katıldı (1228)."
    }
   ]
  }
 },
 {
  "ad": "Erzurum",
  "s": [
   {
    "f": "1071-01-01",
    "d": "saltuklu",
    "kaynak": "TDV erzurum: 'Ancak Sultan Alparslan zaferden sonra Erzurum’un çevresini Emîr Saltuk’a iktâ olarak vermiş ve onun aynı yıl (1071) Erzurum’u fethetmesiyle şehirde Türk hâkimiyeti kesin olarak başlamış, Büyük Selçuklu Devleti’ne bağlı Saltuklular Beyliği’nin temelleri atılmıştır (Turan, s.' · TDV içinde çelişki: Yinanç fethi 1080'e koyar (İA'dan aktarım) — ana metnin 1071'i alındı · ZAMAN-Z6-1008",
    "t": "1202-01-01",
    "kesinlik": "yil"
   },
   {
    "f": "1202-01-01",
    "d": "selcuklu",
    "kaynak": "TDV erzurum: 'Süleyman Şah Saltukoğulları Beyliği’ni ortadan kaldırarak Erzurum’u kardeşi Mugīsüddin Tuğrul Şah’a iktâ etti (1202).' · Erzurum Selçukluları (Tuğrul Şah · Cihan Şah) künye kararıyla Selçuklu İÇİNDE (ONCE1281-ANADOLU-BIZANS) · ZAMAN-Z6-1008",
    "t": "1281-01-01",
    "kesinlik": "yil"
   },
   {
    "f": "1281-01-01",
    "t": "1360-01-01",
    "d": "ilhanli"
   },
   {
    "f": "1360-01-01",
    "t": "1385-01-01",
    "d": "eretna"
   },
   {
    "f": "1385-01-01",
    "t": "1387-01-01",
    "d": "karakoyunlu"
   },
   {
    "f": "1387-01-01",
    "t": "1403-01-01",
    "d": "timurlu"
   },
   {
    "f": "1403-01-01",
    "t": "1408-01-01",
    "d": "mutahharten"
   },
   {
    "f": "1408-01-01",
    "t": "1467-01-01",
    "d": "karakoyunlu"
   },
   {
    "f": "1467-01-01",
    "t": "1502-01-01",
    "d": "akkoyunlu"
   },
   {
    "f": "1502-01-01",
    "t": "1518-01-01",
    "d": "safevi"
   },
   {
    "f": "1916-02-16",
    "t": "1917-03-15",
    "d": "rusya"
   },
   {
    "f": "1917-03-15",
    "t": "1917-11-07",
    "d": "rusya-gecici-hukumet"
   },
   {
    "f": "1917-11-07",
    "t": "1918-03-12",
    "d": "transkafkasya"
   },
   {
    "f": "1920-04-23",
    "t": "1923-10-29",
    "d": "tbmm-turkiye"
   }
  ],
  "once1281": {
   "gecis": "sinir-1281:selcuklu→ilhanli",
   "dayanak": [
    {
     "f": "1071-01-01",
     "d": "saltuklu",
     "tur": "edinim",
     "tdv": "erzurum",
     "alinti": "Ancak Sultan Alparslan zaferden sonra Erzurum’un çevresini Emîr Saltuk’a iktâ olarak vermiş ve onun aynı yıl (1071) Erzurum’u fethetmesiyle şehirde Türk hâkimiyeti kesin olarak başlamış, Büyük Selçuklu Devleti’ne bağlı Saltuklular Beyliği’nin temelleri atılmıştır (Turan, s.",
     "not": "TDV içinde çelişki: Yinanç fethi 1080'e koyar (İA'dan aktarım) — ana metnin 1071'i alındı"
    },
    {
     "f": "1202-01-01",
     "d": "selcuklu",
     "tur": "edinim",
     "tdv": "erzurum",
     "alinti": "Süleyman Şah Saltukoğulları Beyliği’ni ortadan kaldırarak Erzurum’u kardeşi Mugīsüddin Tuğrul Şah’a iktâ etti (1202).",
     "not": "Erzurum Selçukluları (Tuğrul Şah · Cihan Şah) künye kararıyla Selçuklu İÇİNDE (ONCE1281-ANADOLU-BIZANS)"
    }
   ]
  }
 },
 {
  "ad": "Kars",
  "s": [
   {
    "f": "1239-01-01",
    "d": "mogol-imparatorlugu",
    "kaynak": "TDV kars: '636’da (1239) Curmagan Noyan kumandasındaki Moğol ordusu Gürcistan seferi sırasında Kars’ı alarak tahrip etti.' · 1080 Selçuklu · 1153 Saltuklu · 1226 Celâleddin tanıklıkları kopuk (aralarda tarihsiz Gürcü dönemleri) · ZAMAN-Z6-1008",
    "t": "1256-01-01",
    "kesinlik": "yil"
   },
   {
    "f": "1256-01-01",
    "t": "1340-01-01",
    "d": "ilhanli",
    "kaynak": "f 1281-01-01'den geri çekildi — TDV kars: 'Şehir 1336 yılına kadar İlhanlılar’ın, ardından da mahallî hânedanların idaresinde kaldı.' · kaynak 1239'dan 1336'ya İlhanlı der; ilhanli künyesi 1256'da başladığından künye günü DEVRALINDI (ardıl yapı) — kaynaksız gün · ZAMAN-Z6-1008"
   },
   {
    "f": "1340-01-01",
    "t": "1386-01-01",
    "d": "celayirli"
   },
   {
    "f": "1386-01-01",
    "t": "1408-04-13",
    "d": "timurlu"
   },
   {
    "f": "1408-04-13",
    "t": "1467-01-01",
    "d": "karakoyunlu",
    "kaynak": "BÖLGE CÜMLESİ, ŞEHİR TANIKLIĞI DEĞİL (D208): TDV `karakoyunlular` Serdrûd 13 Nisan 1408 — \"Serdrûd zaferi Kara Yûsuf’a Azerbaycan’ı kazandırdı.\" Bu noktayı adıyla tarihleyen kaynak bulunamadı; adım Tebriz zinciriyle tutarlılık için · eski 1406-10-21 kaynaksızdı (TEBRIZ-1388-KARAKOYUNLU-1006)"
   },
   {
    "f": "1467-01-01",
    "t": "1501-07-01",
    "d": "akkoyunlu"
   },
   {
    "f": "1501-07-01",
    "t": "1534-06-01",
    "d": "safevi",
    "kaynak": "TDV kars, BİREBİR: \"907’de (1501) Akkoyunlu Devleti’nin Safevîler tarafından yıkılmasıyla Kars bir müddet Avşar Türkmenleri’nden Sevündük Han Kurçibaşı’nın elinde kaldı.\" · gün: Safevî künyesinin açılışı 1501-07-01 (Bayburt/Revan/Erzurum yakası ile aynı; TDV gün vermiyor) · 1514-09-06 ucu künye ölümünü (akkoyunlu 1514-01-01) aşıyordu (DOGU-SAFEVI-0086 H-0009)"
   },
   {
    "f": "1877-11-18",
    "t": "1917-03-15",
    "d": "rusya"
   },
   {
    "f": "1917-03-15",
    "t": "1917-11-07",
    "d": "rusya-gecici-hukumet"
   },
   {
    "f": "1917-11-07",
    "t": "1918-05-25",
    "d": "transkafkasya"
   },
   {
    "f": "1920-04-23",
    "t": "1923-10-29",
    "d": "tbmm-turkiye"
   }
  ],
  "once1281": {
   "gecis": "birlesti",
   "dayanak": [
    {
     "f": "1239-01-01",
     "d": "mogol-imparatorlugu",
     "tur": "edinim",
     "tdv": "kars",
     "alinti": "636’da (1239) Curmagan Noyan kumandasındaki Moğol ordusu Gürcistan seferi sırasında Kars’ı alarak tahrip etti.",
     "not": "1080 Selçuklu · 1153 Saltuklu · 1226 Celâleddin tanıklıkları kopuk (aralarda tarihsiz Gürcü dönemleri)"
    },
    {
     "f": "1256-01-01",
     "d": "ilhanli",
     "tur": "edinim",
     "tdv": "kars",
     "alinti": "Şehir 1336 yılına kadar İlhanlılar’ın, ardından da mahallî hânedanların idaresinde kaldı.",
     "not": "kaynak 1239'dan 1336'ya İlhanlı der; ilhanli künyesi 1256'da başladığından künye günü DEVRALINDI (ardıl yapı) — kaynaksız gün"
    }
   ]
  }
 },
 {
  "ad": "Van",
  "s": [
   {
    "f": "1232-01-01",
    "d": "selcuklu",
    "kaynak": "TDV van: 'Alâeddin Keykubad’ın doğuya doğru genişleme siyaseti neticesinde Van 1232’de Selçuklu hâkimiyetine girdi.' · 1064 Melikşah fethi ve 1230 Celâleddin zaptı kopuk (harizmsah künyesi 1231'de biter, 1231-1232 sahibi yok) · ZAMAN-Z6-1008",
    "t": "1281-01-01",
    "kesinlik": "yil"
   },
   {
    "f": "1281-01-01",
    "t": "1351-01-01",
    "d": "ilhanli"
   },
   {
    "f": "1351-01-01",
    "t": "1467-01-01",
    "d": "karakoyunlu"
   },
   {
    "f": "1467-01-01",
    "t": "1502-01-01",
    "d": "akkoyunlu"
   },
   {
    "f": "1502-01-01",
    "t": "1548-08-24",
    "d": "safevi"
   },
   {
    "f": "1920-04-23",
    "t": "1923-10-29",
    "d": "tbmm-turkiye"
   }
  ],
  "once1281": {
   "gecis": "sinir-1281:selcuklu→ilhanli",
   "dayanak": [
    {
     "f": "1232-01-01",
     "d": "selcuklu",
     "tur": "edinim",
     "tdv": "van",
     "alinti": "Alâeddin Keykubad’ın doğuya doğru genişleme siyaseti neticesinde Van 1232’de Selçuklu hâkimiyetine girdi.",
     "not": "1064 Melikşah fethi ve 1230 Celâleddin zaptı kopuk (harizmsah künyesi 1231'de biter, 1231-1232 sahibi yok)"
    }
   ]
  }
 },
 {
  "ad": "Bitlis",
  "s": [
   {
    "f": "1209-01-01",
    "d": "eyyubi",
    "kaynak": "TDV bitlis: 'yüzyıl başlarında Bitlis’e Eyyûbîler hâkim oldu (1209).' · 1192 Ahlatşah zaptı YAZILMADI: ahlatsahlar künyesi 1208-01-01'de biter, 1208-1209 aşımı Z3'e bildirildi · ZAMAN-Z6-1008",
    "t": "1231-01-01",
    "kesinlik": "yil"
   },
   {
    "f": "1231-01-01",
    "d": "mogol-imparatorlugu",
    "kaynak": "TDV bitlis: 'Daha sonra da Celâleddin Hârizmşah’ı takip eden Moğollar 1231’de Bitlis’i de ele geçirerek tahrip ettiler.' · ZAMAN-Z6-1008",
    "t": "1232-01-01",
    "kesinlik": "yil"
   },
   {
    "f": "1232-01-01",
    "d": "selcuklu",
    "kaynak": "TDV bitlis: 'Kemâleddin Kâmyar kısa bir süre içinde çevredeki başka yerlerle (Van, Ahlat, Adilcevaz) birlikte Bitlis’i de Anadolu Selçuklu Devleti sınırları içine kattı (1232) ve Moğollar’ın harap etmiş olduğu kaleyi de onardı.' · ZAMAN-Z6-1008",
    "t": "1281-01-01",
    "kesinlik": "yil"
   },
   {
    "f": "1281-01-01",
    "t": "1351-01-01",
    "d": "ilhanli"
   },
   {
    "f": "1351-01-01",
    "t": "1467-01-01",
    "d": "karakoyunlu"
   },
   {
    "f": "1467-01-01",
    "t": "1502-01-01",
    "d": "akkoyunlu"
   },
   {
    "f": "1502-01-01",
    "t": "1515-09-15",
    "d": "safevi"
   },
   {
    "f": "1532-01-01",
    "t": "1534-01-01",
    "d": "safevi"
   },
   {
    "f": "1916-03-01",
    "t": "1916-08-08",
    "d": "rusya"
   },
   {
    "f": "1920-04-23",
    "t": "1923-10-29",
    "d": "tbmm-turkiye"
   }
  ],
  "once1281": {
   "gecis": "sinir-1281:selcuklu→ilhanli",
   "dayanak": [
    {
     "f": "1209-01-01",
     "d": "eyyubi",
     "tur": "edinim",
     "tdv": "bitlis",
     "alinti": "yüzyıl başlarında Bitlis’e Eyyûbîler hâkim oldu (1209).",
     "not": "1192 Ahlatşah zaptı YAZILMADI: ahlatsahlar künyesi 1208-01-01'de biter, 1208-1209 aşımı Z3'e bildirildi"
    },
    {
     "f": "1231-01-01",
     "d": "mogol-imparatorlugu",
     "tur": "edinim",
     "tdv": "bitlis",
     "alinti": "Daha sonra da Celâleddin Hârizmşah’ı takip eden Moğollar 1231’de Bitlis’i de ele geçirerek tahrip ettiler."
    },
    {
     "f": "1232-01-01",
     "d": "selcuklu",
     "tur": "edinim",
     "tdv": "bitlis",
     "alinti": "Kemâleddin Kâmyar kısa bir süre içinde çevredeki başka yerlerle (Van, Ahlat, Adilcevaz) birlikte Bitlis’i de Anadolu Selçuklu Devleti sınırları içine kattı (1232) ve Moğollar’ın harap etmiş olduğu kaleyi de onardı."
    }
   ]
  }
 },
 {
  "ad": "Mardin",
  "s": [
   {
    "f": "1085-01-01",
    "d": "buyuk-selcuklu",
    "kaynak": "TDV mardin: 'Büyük Selçuklu Sultanı Melikşah 478’de (1085) şehirdeki Mervânî hâkimiyetine son verdi.' · öncesi Mervânî (başlangıç günü yok, YAZILMADI); 1092 Berkyaruk ele geçirişi Büyük Selçuklu İÇİ · ZAMAN-Z6-1008",
    "t": "1103-01-01",
    "kesinlik": "yil"
   },
   {
    "f": "1103-01-01",
    "t": "1409-01-01",
    "d": "artuklu",
    "kaynak": "f 1281-01-01'den geri çekildi — TDV mardin: 'Mardin, 496’dan (1103) itibaren el-Cezîre’de yoğunlaşan Türkmen ailelerinin en büyüklerinden olan Artuklular’ın eline geçti ve Hısnıkeyfâ Artukluları’nın yönetiminde kaldı.' · 1185 Eyyûbî, 1220 Selçuklu, 1260 İlhanlı tâbiiyetleri `v:` olarak önerilmedi (sahip Artuklu kalır) · ZAMAN-Z6-1008"
   },
   {
    "f": "1409-01-01",
    "t": "1467-11-10",
    "d": "karakoyunlu"
   },
   {
    "f": "1467-11-10",
    "t": "1507-01-01",
    "d": "akkoyunlu"
   },
   {
    "f": "1507-01-01",
    "t": "1517-05-01",
    "d": "safevi"
   },
   {
    "f": "1920-04-23",
    "t": "1923-10-29",
    "d": "tbmm-turkiye"
   }
  ],
  "once1281": {
   "gecis": "birlesti",
   "dayanak": [
    {
     "f": "1085-01-01",
     "d": "buyuk-selcuklu",
     "tur": "edinim",
     "tdv": "mardin",
     "alinti": "Büyük Selçuklu Sultanı Melikşah 478’de (1085) şehirdeki Mervânî hâkimiyetine son verdi.",
     "not": "öncesi Mervânî (başlangıç günü yok, YAZILMADI); 1092 Berkyaruk ele geçirişi Büyük Selçuklu İÇİ"
    },
    {
     "f": "1103-01-01",
     "d": "artuklu",
     "tur": "edinim",
     "tdv": "mardin",
     "alinti": "Mardin, 496’dan (1103) itibaren el-Cezîre’de yoğunlaşan Türkmen ailelerinin en büyüklerinden olan Artuklular’ın eline geçti ve Hısnıkeyfâ Artukluları’nın yönetiminde kaldı.",
     "not": "1185 Eyyûbî, 1220 Selçuklu, 1260 İlhanlı tâbiiyetleri `v:` olarak önerilmedi (sahip Artuklu kalır)"
    }
   ]
  }
 },
 {
  "ad": "Gelibolu",
  "s": [
   {
    "f": "1204-04-13",
    "d": "latin-imparatorlugu",
    "kaynak": "TDV gelibolu: 'Haçlı ordularının buradan geçerek Anadolu’ya ulaştıkları Gelibolu 1204’te Latinler’in idaresi altına girdi.' · kaynak YIL verir; künye günü devralındı — kaynaksız gün · ZAMAN-Z6-1008",
    "t": "1235-01-01",
    "kesinlik": {
     "f": "gun",
     "t": "yil"
    }
   },
   {
    "f": "1235-01-01",
    "d": "iznik-imparatorlugu",
    "kaynak": "TDV gelibolu: 'Ioannes tarafından geri alındı (1235).' · ZAMAN-Z6-1008",
    "t": "1261-07-25",
    "kesinlik": {
     "f": "yil",
     "t": "gun"
    }
   },
   {
    "f": "1261-07-25",
    "t": "1354-03-02",
    "d": "bizans",
    "kaynak": "f 1281-01-01'den geri çekildi — TDV istanbul: 'Elli yedi yıl süren mücadeleden sonra 25 Temmuz 1261’de Haliç kıyısındaki Latin mahallesini yakan İznik birlikleri şehirdeki Batı hâkimiyetine son vermeyi başardı.' · ZAMAN-Z6-1008"
   },
   {
    "f": "1366-08-01",
    "t": "1376-09-01",
    "d": "bizans"
   },
   {
    "f": "1402-07-28",
    "t": "1410-02-13",
    "d": "suleyman-celebi"
   },
   {
    "f": "1410-02-13",
    "t": "1410-06-15",
    "d": "musa-celebi"
   },
   {
    "f": "1410-06-15",
    "t": "1411-02-17",
    "d": "suleyman-celebi"
   },
   {
    "f": "1411-02-17",
    "t": "1413-07-05",
    "d": "musa-celebi"
   },
   {
    "f": "1920-04-23",
    "t": "1923-10-29",
    "d": "tbmm-turkiye"
   }
  ],
  "once1281": {
   "gecis": "birlesti",
   "dayanak": [
    {
     "f": "1204-04-13",
     "d": "latin-imparatorlugu",
     "tur": "edinim",
     "tdv": "gelibolu",
     "alinti": "Haçlı ordularının buradan geçerek Anadolu’ya ulaştıkları Gelibolu 1204’te Latinler’in idaresi altına girdi.",
     "not": "kaynak YIL verir; künye günü devralındı — kaynaksız gün"
    },
    {
     "f": "1235-01-01",
     "d": "iznik-imparatorlugu",
     "tur": "edinim",
     "tdv": "gelibolu",
     "alinti": "Ioannes tarafından geri alındı (1235)."
    },
    {
     "f": "1261-07-25",
     "d": "bizans",
     "tur": "edinim",
     "tdv": "istanbul",
     "alinti": "Elli yedi yıl süren mücadeleden sonra 25 Temmuz 1261’de Haliç kıyısındaki Latin mahallesini yakan İznik birlikleri şehirdeki Batı hâkimiyetine son vermeyi başardı."
    }
   ]
  }
 },
 {
  "ad": "Dimetoka",
  "s": [
   {
    "f": "1230-01-01",
    "d": "bulgar-carligi",
    "kaynak": "TDV dimetoka: '1230-1246 yılları arasında Bulgarlar’ın hâkimiyetinde kaldıysa da bu son tarihten itibaren Bizans’ın yönetimi altına girdi.' · ZAMAN-Z6-1008",
    "t": "1246-01-01",
    "kesinlik": "yil"
   },
   {
    "f": "1246-01-01",
    "d": "iznik-imparatorlugu",
    "kaynak": "TDV dimetoka: '1230-1246 yılları arasında Bulgarlar’ın hâkimiyetinde kaldıysa da bu son tarihten itibaren Bizans’ın yönetimi altına girdi.' · 1246'daki 'Bizans' = İznik İmparatorluğu (kimlik eşlemesi) · ZAMAN-Z6-1008",
    "t": "1261-07-25",
    "kesinlik": {
     "f": "yil",
     "t": "gun"
    }
   },
   {
    "f": "1261-07-25",
    "t": "1361-01-01",
    "d": "bizans",
    "kaynak": "f 1281-01-01'den geri çekildi — TDV istanbul: 'Elli yedi yıl süren mücadeleden sonra 25 Temmuz 1261’de Haliç kıyısındaki Latin mahallesini yakan İznik birlikleri şehirdeki Batı hâkimiyetine son vermeyi başardı.' · ZAMAN-Z6-1008"
   },
   {
    "f": "1402-07-28",
    "t": "1410-02-13",
    "d": "suleyman-celebi"
   },
   {
    "f": "1410-02-13",
    "t": "1410-06-15",
    "d": "musa-celebi"
   },
   {
    "f": "1410-06-15",
    "t": "1411-02-17",
    "d": "suleyman-celebi"
   },
   {
    "f": "1411-02-17",
    "t": "1413-07-05",
    "d": "musa-celebi"
   },
   {
    "f": "1913-05-30",
    "t": "1920-05-27",
    "d": "bulgaristan-kralligi"
   },
   {
    "f": "1920-05-27",
    "t": "1923-10-29",
    "d": "yunanistan"
   }
  ],
  "once1281": {
   "gecis": "birlesti",
   "dayanak": [
    {
     "f": "1230-01-01",
     "d": "bulgar-carligi",
     "tur": "edinim",
     "tdv": "dimetoka",
     "alinti": "1230-1246 yılları arasında Bulgarlar’ın hâkimiyetinde kaldıysa da bu son tarihten itibaren Bizans’ın yönetimi altına girdi."
    },
    {
     "f": "1246-01-01",
     "d": "iznik-imparatorlugu",
     "tur": "edinim",
     "tdv": "dimetoka",
     "alinti": "1230-1246 yılları arasında Bulgarlar’ın hâkimiyetinde kaldıysa da bu son tarihten itibaren Bizans’ın yönetimi altına girdi.",
     "not": "1246'daki 'Bizans' = İznik İmparatorluğu (kimlik eşlemesi)"
    },
    {
     "f": "1261-07-25",
     "d": "bizans",
     "tur": "edinim",
     "tdv": "istanbul",
     "alinti": "Elli yedi yıl süren mücadeleden sonra 25 Temmuz 1261’de Haliç kıyısındaki Latin mahallesini yakan İznik birlikleri şehirdeki Batı hâkimiyetine son vermeyi başardı."
    }
   ]
  }
 },
 {
  "ad": "Tekirdağ",
  "s": [
   {
    "f": "1275-01-01",
    "t": "1357-01-01",
    "d": "bizans",
    "kaynak": "f 1281-01-01'den geri çekildi — TDV tekirdag: 'Mikhail zamanında 1275’te şehir tekrar Bizans idaresine girdi.' · 1204 Latin işgali kopuk (1261-1275 arası sahip yok), YAZILMADI · ZAMAN-Z6-1008"
   },
   {
    "f": "1402-07-28",
    "t": "1410-02-13",
    "d": "suleyman-celebi"
   },
   {
    "f": "1410-02-13",
    "t": "1410-06-15",
    "d": "musa-celebi"
   },
   {
    "f": "1410-06-15",
    "t": "1411-02-17",
    "d": "suleyman-celebi"
   },
   {
    "f": "1411-02-17",
    "t": "1413-07-05",
    "d": "musa-celebi"
   },
   {
    "f": "1912-11-01",
    "t": "1913-07-21",
    "d": "bulgaristan-kralligi"
   },
   {
    "f": "1920-04-23",
    "t": "1923-10-29",
    "d": "tbmm-turkiye"
   }
  ],
  "once1281": {
   "gecis": "birlesti",
   "dayanak": [
    {
     "f": "1275-01-01",
     "d": "bizans",
     "tur": "edinim",
     "tdv": "tekirdag",
     "alinti": "Mikhail zamanında 1275’te şehir tekrar Bizans idaresine girdi.",
     "not": "1204 Latin işgali kopuk (1261-1275 arası sahip yok), YAZILMADI"
    }
   ]
  }
 },
 {
  "ad": "İstanköy",
  "s": [
   {
    "f": "1258-01-01",
    "d": "iznik-imparatorlugu",
    "kaynak": "TDV istankoy: 'yüzyılda Arap akınlarına hedef olmasının ardından Latin hâkimiyetine girmiş, 1258’de yeniden Bizans’ın eline geçmiştir.' · 1258'deki 'Bizans' = İznik İmparatorluğu (kimlik eşlemesi) · ZAMAN-Z6-1008",
    "t": "1261-07-25",
    "kesinlik": {
     "f": "yil",
     "t": "gun"
    }
   },
   {
    "f": "1261-07-25",
    "t": "1310-08-15",
    "d": "bizans",
    "kaynak": "f 1281-01-01'den geri çekildi — TDV istanbul: 'Elli yedi yıl süren mücadeleden sonra 25 Temmuz 1261’de Haliç kıyısındaki Latin mahallesini yakan İznik birlikleri şehirdeki Batı hâkimiyetine son vermeyi başardı.' · ZAMAN-Z6-1008"
   },
   {
    "f": "1310-08-15",
    "t": "1523-01-05",
    "d": "sovalye"
   },
   {
    "f": "1923-07-24",
    "t": "1923-10-29",
    "d": "italya"
   }
  ],
  "once1281": {
   "gecis": "birlesti",
   "dayanak": [
    {
     "f": "1258-01-01",
     "d": "iznik-imparatorlugu",
     "tur": "edinim",
     "tdv": "istankoy",
     "alinti": "yüzyılda Arap akınlarına hedef olmasının ardından Latin hâkimiyetine girmiş, 1258’de yeniden Bizans’ın eline geçmiştir.",
     "not": "1258'deki 'Bizans' = İznik İmparatorluğu (kimlik eşlemesi)"
    },
    {
     "f": "1261-07-25",
     "d": "bizans",
     "tur": "edinim",
     "tdv": "istanbul",
     "alinti": "Elli yedi yıl süren mücadeleden sonra 25 Temmuz 1261’de Haliç kıyısındaki Latin mahallesini yakan İznik birlikleri şehirdeki Batı hâkimiyetine son vermeyi başardı."
    }
   ]
  }
 },
 {
  "ad": "İstanbul",
  "s": [
   {
    "f": "0330-05-11",
    "d": "bizans",
    "kaynak": "TDV istanbul: 'Meydanlar imparatorluğun çeşitli yerlerinden getirilen sanat eserleriyle süslendi ve nihayet 11 Mayıs 330’da günlerce süren eğlenceler içinde şehrin resmî açılış töreni yapıldı.' · başşehrin açılışı; künye f'si de 330-05-11 (künye DAYANAK değil, kaynak aynı günü verir). Motor/ufuk bu dönemi 1000'de kırpar · ZAMAN-Z6-1008",
    "t": "1204-04-13",
    "kesinlik": "gun"
   },
   {
    "f": "1204-04-13",
    "d": "latin-imparatorlugu",
    "kaynak": "TDV istanbul: 'Bunun üzerine Haçlılar şehri zaptettiler (13 Nisan 1204).' · ZAMAN-Z6-1008",
    "t": "1261-07-25",
    "kesinlik": "gun"
   },
   {
    "f": "1261-07-25",
    "t": "1453-05-29",
    "d": "bizans",
    "kaynak": "f 1281-01-01'den geri çekildi — TDV istanbul: 'Elli yedi yıl süren mücadeleden sonra 25 Temmuz 1261’de Haliç kıyısındaki Latin mahallesini yakan İznik birlikleri şehirdeki Batı hâkimiyetine son vermeyi başardı.' · ZAMAN-Z6-1008"
   },
   {
    "f": "1920-04-23",
    "t": "1923-10-29",
    "d": "tbmm-turkiye"
   }
  ],
  "once1281": {
   "gecis": "birlesti",
   "dayanak": [
    {
     "f": "0330-05-11",
     "d": "bizans",
     "tur": "edinim",
     "tdv": "istanbul",
     "alinti": "Meydanlar imparatorluğun çeşitli yerlerinden getirilen sanat eserleriyle süslendi ve nihayet 11 Mayıs 330’da günlerce süren eğlenceler içinde şehrin resmî açılış töreni yapıldı.",
     "not": "başşehrin açılışı; künye f'si de 330-05-11 (künye DAYANAK değil, kaynak aynı günü verir). Motor/ufuk bu dönemi 1000'de kırpar"
    },
    {
     "f": "1204-04-13",
     "d": "latin-imparatorlugu",
     "tur": "edinim",
     "tdv": "istanbul",
     "alinti": "Bunun üzerine Haçlılar şehri zaptettiler (13 Nisan 1204)."
    },
    {
     "f": "1261-07-25",
     "d": "bizans",
     "tur": "edinim",
     "tdv": "istanbul",
     "alinti": "Elli yedi yıl süren mücadeleden sonra 25 Temmuz 1261’de Haliç kıyısındaki Latin mahallesini yakan İznik birlikleri şehirdeki Batı hâkimiyetine son vermeyi başardı."
    }
   ]
  }
 },
 {
  "ad": "Kırşehir",
  "s": [
   {
    "f": "1173-01-01",
    "d": "selcuklu",
    "kaynak": "TDV kirsehir: 'Kılıcarslan döneminde Dânişmendli topraklarının Selçuklular’a ilhak edilmesiyle (1173) tekrar Selçuklular’ın idaresine geçti.' · ZAMAN-Z6-1008",
    "t": "1281-01-01",
    "kesinlik": "yil"
   },
   {
    "f": "1281-01-01",
    "t": "1335-01-01",
    "d": "ilhanli"
   },
   {
    "f": "1335-01-01",
    "t": "1381-01-01",
    "d": "eretna"
   },
   {
    "f": "1381-01-01",
    "t": "1398-07-15",
    "d": "burhaneddin"
   },
   {
    "f": "1402-07-28",
    "t": "1402-09-15",
    "d": "timurlu"
   },
   {
    "f": "1402-09-15",
    "t": "1419-01-01",
    "d": "karaman"
   },
   {
    "f": "1920-04-23",
    "t": "1923-10-29",
    "d": "tbmm-turkiye"
   }
  ],
  "once1281": {
   "gecis": "sinir-1281:selcuklu→ilhanli",
   "dayanak": [
    {
     "f": "1173-01-01",
     "d": "selcuklu",
     "tur": "edinim",
     "tdv": "kirsehir",
     "alinti": "Kılıcarslan döneminde Dânişmendli topraklarının Selçuklular’a ilhak edilmesiyle (1173) tekrar Selçuklular’ın idaresine geçti."
    }
   ]
  }
 },
 {
  "ad": "Çankırı",
  "s": [
   {
    "f": "1142-01-01",
    "d": "selcuklu",
    "kaynak": "TDV ankara: 'Ancak onun ölümü üzerine hânedan mensupları arasında başlayan taht kavgalarından istifade eden Sultan Mesud Ankara, Çankırı, Kastamonu, Kayseri ve Malatya yörelerini Dânişmendliler’den aldı ve ilk üç şehrin idaresini küçük oğlu Şâhinşah’a bıraktı (1142).' · başka maddeden (ankara); 'ilk üç şehrin idaresini' cümlesi Çankırı'yı ŞEHİR olarak anar. 1135 Bizans zaptı (çankırı maddesi) ile 1142 arası Dânişmendli dönüşü tarihsiz · ZAMAN-Z6-1008",
    "t": "1281-01-01",
    "kesinlik": "yil"
   },
   {
    "f": "1281-01-01",
    "t": "1309-01-01",
    "d": "cobanogullari"
   },
   {
    "f": "1309-01-01",
    "t": "1354-08-01",
    "d": "candar"
   },
   {
    "f": "1402-07-28",
    "t": "1402-09-15",
    "d": "timurlu"
   },
   {
    "f": "1402-09-15",
    "t": "1413-07-05",
    "d": "candar"
   },
   {
    "f": "1920-04-23",
    "t": "1923-10-29",
    "d": "tbmm-turkiye"
   }
  ],
  "once1281": {
   "gecis": "sinir-1281:selcuklu→cobanogullari",
   "dayanak": [
    {
     "f": "1142-01-01",
     "d": "selcuklu",
     "tur": "edinim",
     "tdv": "ankara",
     "alinti": "Ancak onun ölümü üzerine hânedan mensupları arasında başlayan taht kavgalarından istifade eden Sultan Mesud Ankara, Çankırı, Kastamonu, Kayseri ve Malatya yörelerini Dânişmendliler’den aldı ve ilk üç şehrin idaresini küçük oğlu Şâhinşah’a bıraktı (1142).",
     "not": "başka maddeden (ankara); 'ilk üç şehrin idaresini' cümlesi Çankırı'yı ŞEHİR olarak anar. 1135 Bizans zaptı (çankırı maddesi) ile 1142 arası Dânişmendli dönüşü tarihsiz"
    }
   ]
  }
 },
 {
  "ad": "Bayburt",
  "s": [
   {
    "f": "1202-01-01",
    "d": "selcuklu",
    "kaynak": "TDV bayburt: 'Selçuklular 1202’de Saltuklu Devleti’ne son verince Bayburt’u da ele geçirdiler.' · 1072-1202 'bazan Saltuklu bazan Dânişmendli' — tarihsiz, YAZILMADI · ZAMAN-Z6-1008",
    "t": "1281-01-01",
    "kesinlik": "yil"
   },
   {
    "f": "1281-01-01",
    "t": "1335-01-01",
    "d": "ilhanli"
   },
   {
    "f": "1335-01-01",
    "t": "1378-01-01",
    "d": "eretna"
   },
   {
    "f": "1378-01-01",
    "t": "1410-01-01",
    "d": "mutahharten",
    "kaynak": "TDV akkoyunlular: 'Onun da ölümü üzerine (1378), Erzincan ve Bayburt Eretna emîrlerinden Mutahharten’in eline geçti' — YIL · KRONO-2S-3 19 Eyl 2026"
   },
   {
    "f": "1410-01-01",
    "t": "1422-01-01",
    "d": "karakoyunlu"
   },
   {
    "f": "1422-01-01",
    "t": "1501-07-01",
    "d": "akkoyunlu"
   },
   {
    "f": "1501-07-01",
    "t": "1514-10-23",
    "d": "safevi"
   },
   {
    "f": "1916-07-16",
    "t": "1917-03-15",
    "d": "rusya",
    "kaynak": "Çaykıran 2021 · Sarı (TÜBA, Millî Mücadele'nin Yerel Tarihi 1918-1923 c.9 böl.7 Bayburt): Rus işgali 16 Temmuz 1916; Selvi (aynı cilt böl.6) '17 Temmuz' — azınlık · NOKTA-KAFKAS-0077 §6 · UYGULA-YERLESIM-0930"
   },
   {
    "f": "1917-03-15",
    "t": "1917-11-07",
    "d": "rusya-gecici-hukumet"
   },
   {
    "f": "1917-11-07",
    "t": "1918-02-19",
    "d": "transkafkasya",
    "kaynak": "Sarı (TÜBA c.9 böl.7 Bayburt): Bayburt'un geri alınışı 19 Şubat 1918 · NOKTA-KAFKAS-0077 §6 · UYGULA-YERLESIM-0930"
   },
   {
    "f": "1920-04-23",
    "t": "1923-10-29",
    "d": "tbmm-turkiye"
   }
  ],
  "once1281": {
   "gecis": "sinir-1281:selcuklu→ilhanli",
   "dayanak": [
    {
     "f": "1202-01-01",
     "d": "selcuklu",
     "tur": "edinim",
     "tdv": "bayburt",
     "alinti": "Selçuklular 1202’de Saltuklu Devleti’ne son verince Bayburt’u da ele geçirdiler.",
     "not": "1072-1202 'bazan Saltuklu bazan Dânişmendli' — tarihsiz, YAZILMADI"
    }
   ]
  }
 },
 {
  "ad": "Cizre",
  "s": [
   {
    "f": "1261-01-01",
    "t": "1353-01-01",
    "d": "ilhanli",
    "kaynak": "f 1281-01-01'den geri çekildi — TDV cizre: 'Böylece Eyyûbîler ile Bedreddin Lü’lü’ün nüfuzu altına giren şehir 660’ta (1261-62) Moğol istilâsına uğradı.' · 'istilâya uğradı' — İlhanlı sahipliğinin başlangıcı olarak okundu (mevcut 1281 verisi ilhanli). Öncesi (1085 Selçuklu · 1108 · 1158 Musul atabegi · 1251 Eyyûbî+Lü'lü') künye kimliği/bitişikliği tutmadığı için YAZILMADI · ZAMAN-Z6-1008"
   },
   {
    "f": "1353-01-01",
    "t": "1431-01-01",
    "d": "celayirli"
   },
   {
    "f": "1431-01-01",
    "t": "1469-01-01",
    "d": "karakoyunlu"
   },
   {
    "f": "1469-01-01",
    "t": "1508-01-01",
    "d": "akkoyunlu"
   },
   {
    "f": "1920-04-23",
    "t": "1923-10-29",
    "d": "tbmm-turkiye"
   }
  ],
  "once1281": {
   "gecis": "birlesti",
   "dayanak": [
    {
     "f": "1261-01-01",
     "d": "ilhanli",
     "tur": "edinim",
     "tdv": "cizre",
     "alinti": "Böylece Eyyûbîler ile Bedreddin Lü’lü’ün nüfuzu altına giren şehir 660’ta (1261-62) Moğol istilâsına uğradı.",
     "not": "'istilâya uğradı' — İlhanlı sahipliğinin başlangıcı olarak okundu (mevcut 1281 verisi ilhanli). Öncesi (1085 Selçuklu · 1108 · 1158 Musul atabegi · 1251 Eyyûbî+Lü'lü') künye kimliği/bitişikliği tutmadığı için YAZILMADI"
    }
   ]
  }
 },
 {
  "ad": "Hasankeyf",
  "s": [
   {
    "f": "1085-01-01",
    "d": "buyuk-selcuklu",
    "kaynak": "TDV hasankeyf: 'Nihayet Sultan Melikşah zamanında Selçuklular Mervânî hâkimiyetine son verip bölgedeki diğer şehirlerle birlikte burayı da aldılar (1085).' · ZAMAN-Z6-1008",
    "t": "1102-01-01",
    "kesinlik": "yil"
   },
   {
    "f": "1102-01-01",
    "d": "artuklu",
    "kaynak": "TDV hasankeyf: 'Sökmen’in desteğiyle Çökürmüş’ü bozguna uğratan Mûsâ kısa bir süre sonra öldürülünce Sökmen Hasankeyf’e gidip şehri teslim aldı; böylece burada Artuklular’ın Hısnıkeyfâ kolu kurulmuş oldu (495/1102).' · ZAMAN-Z6-1008",
    "t": "1232-01-01",
    "kesinlik": "yil"
   },
   {
    "f": "1232-01-01",
    "t": "1462-01-01",
    "d": "eyyubi-hisnikeyfa",
    "kaynak": "f 1281-01-01'den geri çekildi — TDV hasankeyf: 'Hasankeyf Artukluları’nın son emîri Mesud zamanında, Eyyûbî Hükümdarı el-Melikü’l-Kâmil Nâsırüddin Muhammed önce Âmid’i, daha sonra Hasankeyf’i zaptederek Artuklular’ın buradaki hâkimiyetine son verdi ve şehri oğlu el-Melikü’s Sâlih’in idaresine bıraktı (629/1232).' · ZAMAN-Z6-1008"
   },
   {
    "f": "1462-01-01",
    "t": "1507-01-01",
    "d": "akkoyunlu"
   },
   {
    "f": "1507-01-01",
    "t": "1517-05-01",
    "d": "safevi"
   },
   {
    "f": "1920-04-23",
    "t": "1923-10-29",
    "d": "tbmm-turkiye"
   }
  ],
  "once1281": {
   "gecis": "birlesti",
   "dayanak": [
    {
     "f": "1085-01-01",
     "d": "buyuk-selcuklu",
     "tur": "edinim",
     "tdv": "hasankeyf",
     "alinti": "Nihayet Sultan Melikşah zamanında Selçuklular Mervânî hâkimiyetine son verip bölgedeki diğer şehirlerle birlikte burayı da aldılar (1085)."
    },
    {
     "f": "1102-01-01",
     "d": "artuklu",
     "tur": "edinim",
     "tdv": "hasankeyf",
     "alinti": "Sökmen’in desteğiyle Çökürmüş’ü bozguna uğratan Mûsâ kısa bir süre sonra öldürülünce Sökmen Hasankeyf’e gidip şehri teslim aldı; böylece burada Artuklular’ın Hısnıkeyfâ kolu kurulmuş oldu (495/1102)."
    },
    {
     "f": "1232-01-01",
     "d": "eyyubi-hisnikeyfa",
     "tur": "edinim",
     "tdv": "hasankeyf",
     "alinti": "Hasankeyf Artukluları’nın son emîri Mesud zamanında, Eyyûbî Hükümdarı el-Melikü’l-Kâmil Nâsırüddin Muhammed önce Âmid’i, daha sonra Hasankeyf’i zaptederek Artuklular’ın buradaki hâkimiyetine son verdi ve şehri oğlu el-Melikü’s Sâlih’in idaresine bıraktı (629/1232)."
    }
   ]
  }
 },
 {
  "ad": "Elbistan",
  "s": [
   {
    "f": "1202-01-01",
    "d": "selcuklu",
    "kaynak": "TDV elbistan: 'Süleyman Şah Gürcistan seferi sırasında Erzurum’u Saltuklular’dan alıp maiyetinde bulunan Tuğrul Şah’a verdi ve buna karşılık Elbistan’ı doğrudan merkeze bağlı bir vilâyet haline getirdi (1202).' · 1085-1156 arası zengin ama KOPUK zincir (1085 Selçuklu · 1097/1103 Haçlı · 1105 Selçuklu · Tancred · 1111 · 1124 Dânişmendli · 1144 Selçuklu · 1156 Dânişmendli) — 1156-1202 arası tarihsiz, YAZILMADI · TANIK (ediniş günü değil) · ZAMAN-Z6-1008",
    "t": "1281-01-01",
    "kesinlik": "yil"
   },
   {
    "f": "1281-01-01",
    "t": "1337-01-01",
    "d": "ilhanli",
    "kaynak": "TDV elbistan: 1337'ye kadar Moğol/İlhanlı · 1381 Memlük · 1384 Dulkadıroğlu Halil Bey geri aldı (yıl hassasiyeti) — YAMA-0052B-NOKTA #5"
   },
   {
    "f": "1337-01-01",
    "t": "1381-01-01",
    "d": "dulkadir",
    "kaynak": "TDV elbistan: 1337'ye kadar Moğol/İlhanlı · 1381 Memlük · 1384 Dulkadıroğlu Halil Bey geri aldı (yıl hassasiyeti) — YAMA-0052B-NOKTA #5"
   },
   {
    "f": "1381-01-01",
    "t": "1384-01-01",
    "d": "memluk",
    "kaynak": "TDV elbistan: 1337'ye kadar Moğol/İlhanlı · 1381 Memlük · 1384 Dulkadıroğlu Halil Bey geri aldı (yıl hassasiyeti) — YAMA-0052B-NOKTA #5"
   },
   {
    "f": "1384-01-01",
    "t": "1522-01-01",
    "d": "dulkadir",
    "kaynak": "TDV elbistan: 1337'ye kadar Moğol/İlhanlı · 1381 Memlük · 1384 Dulkadıroğlu Halil Bey geri aldı (yıl hassasiyeti) — YAMA-0052B-NOKTA #5"
   },
   {
    "f": "1920-04-23",
    "t": "1923-10-29",
    "d": "tbmm-turkiye"
   }
  ],
  "once1281": {
   "gecis": "sinir-1281:selcuklu→ilhanli",
   "dayanak": [
    {
     "f": "1202-01-01",
     "d": "selcuklu",
     "tur": "tanik",
     "tdv": "elbistan",
     "alinti": "Süleyman Şah Gürcistan seferi sırasında Erzurum’u Saltuklular’dan alıp maiyetinde bulunan Tuğrul Şah’a verdi ve buna karşılık Elbistan’ı doğrudan merkeze bağlı bir vilâyet haline getirdi (1202).",
     "not": "1085-1156 arası zengin ama KOPUK zincir (1085 Selçuklu · 1097/1103 Haçlı · 1105 Selçuklu · Tancred · 1111 · 1124 Dânişmendli · 1144 Selçuklu · 1156 Dânişmendli) — 1156-1202 arası tarihsiz, YAZILMADI"
    }
   ]
  }
 },
 {
  "ad": "Kemah",
  "s": [
   {
    "f": "1228-01-01",
    "d": "selcuklu",
    "kaynak": "TDV kemah: 'Alâeddin Keykubad tarafından 625 (1228) yılında Anadolu Selçuklu Devleti topraklarına katıldı (İbnü’l-Esîr, XII, 479).' · ZAMAN-Z6-1008",
    "t": "1281-01-01",
    "kesinlik": "yil"
   },
   {
    "f": "1281-01-01",
    "t": "1335-01-01",
    "d": "ilhanli"
   },
   {
    "f": "1335-01-01",
    "t": "1378-01-01",
    "d": "eretna",
    "kaynak": "TDV kemah: 'İlhanlı hâkimiyetinin zayıflamasıyla Eretnaoğulları’nın idaresine girdi' — YIL VERMİYOR ⇒ eretna künyesinin günü devralındı · ⚠️ ESKİ 'akkoyunlu 1340-1401' TDV ile ÇELİŞİYOR: TDV sırası İlhanlı → Eretna → Mutahharten → (1401 Osmanlı) → Karakoyunlu → Akkoyunlu · KUNYE-ANADOLU-0081 H-0005"
   },
   {
    "f": "1378-01-01",
    "t": "1401-02-01",
    "d": "mutahharten",
    "kaynak": "TDV kemah: 'Bir ara Erzincan emîri olan Mutahharten’in eline geçti' · 'Erzincan’la birlikte Kemah’ı da Osmanlı ülkesine kattı (803/1401)' · başlangıç günü komşudan: Erzincan · TDV erzincan 'Pîr Hüseyin Bey’in vefatıyla (1378) … Mutahharten’in Erzincan emîri olması' · KUNYE-ANADOLU-0081 H-0005"
   },
   {
    "f": "1402-07-28",
    "t": "1410-01-01",
    "d": "mutahharten",
    "kaynak": "TDV kemah: 'Timur … Kemah’ı alıp tekrar Mutahharten’e verdi. Ardından Karakoyunlular’ın eline geçen Kemah, Karakoyunlular’la Akkoyunlular arasındaki mücadelelere sahne oldu ve zaman zaman el değiştirdi' — SIRA var, YIL YOK ⇒ gün komşudan: Erzincan (40 km, aynı beylik/aynı süreç; TDV mutahharten künyesi 'Erzincan-Kemah Beyliği') · Erzincan’ın kaynağı: TDV erzincan '1410 yılında Karakoyunlu hâkimiyetine girdi' · 'Karayülük Osman … Akkoyunlu topraklarına katıldı (1422)' · 'Uzun Hasan … yeniden Akkoyunlu hâkimiyetine aldı (1457)' · TDV uzun-hasan 'Cihan Şah’ın 854’te (1450) Erzincan’a ordu gönderip burayı alması' — YIL · eski tek 'akkoyunlu 1402-07-28→1502' bloğu kaynaksızdı ve TDV sırasıyla çelişiyordu · UYGULA-YERLESIM-0930 (0042/H-0011 ②)"
   },
   {
    "f": "1410-01-01",
    "t": "1422-01-01",
    "d": "karakoyunlu",
    "kaynak": "TDV kemah: 'Timur … Kemah’ı alıp tekrar Mutahharten’e verdi. Ardından Karakoyunlular’ın eline geçen Kemah, Karakoyunlular’la Akkoyunlular arasındaki mücadelelere sahne oldu ve zaman zaman el değiştirdi' — SIRA var, YIL YOK ⇒ gün komşudan: Erzincan (40 km, aynı beylik/aynı süreç; TDV mutahharten künyesi 'Erzincan-Kemah Beyliği') · Erzincan’ın kaynağı: TDV erzincan '1410 yılında Karakoyunlu hâkimiyetine girdi' · 'Karayülük Osman … Akkoyunlu topraklarına katıldı (1422)' · 'Uzun Hasan … yeniden Akkoyunlu hâkimiyetine aldı (1457)' · TDV uzun-hasan 'Cihan Şah’ın 854’te (1450) Erzincan’a ordu gönderip burayı alması' — YIL · eski tek 'akkoyunlu 1402-07-28→1502' bloğu kaynaksızdı ve TDV sırasıyla çelişiyordu · UYGULA-YERLESIM-0930 (0042/H-0011 ②)"
   },
   {
    "f": "1422-01-01",
    "t": "1450-01-01",
    "d": "akkoyunlu",
    "kaynak": "TDV kemah: 'Timur … Kemah’ı alıp tekrar Mutahharten’e verdi. Ardından Karakoyunlular’ın eline geçen Kemah, Karakoyunlular’la Akkoyunlular arasındaki mücadelelere sahne oldu ve zaman zaman el değiştirdi' — SIRA var, YIL YOK ⇒ gün komşudan: Erzincan (40 km, aynı beylik/aynı süreç; TDV mutahharten künyesi 'Erzincan-Kemah Beyliği') · Erzincan’ın kaynağı: TDV erzincan '1410 yılında Karakoyunlu hâkimiyetine girdi' · 'Karayülük Osman … Akkoyunlu topraklarına katıldı (1422)' · 'Uzun Hasan … yeniden Akkoyunlu hâkimiyetine aldı (1457)' · TDV uzun-hasan 'Cihan Şah’ın 854’te (1450) Erzincan’a ordu gönderip burayı alması' — YIL · eski tek 'akkoyunlu 1402-07-28→1502' bloğu kaynaksızdı ve TDV sırasıyla çelişiyordu · UYGULA-YERLESIM-0930 (0042/H-0011 ②)"
   },
   {
    "f": "1450-01-01",
    "t": "1457-01-01",
    "d": "karakoyunlu",
    "kaynak": "TDV kemah: 'Timur … Kemah’ı alıp tekrar Mutahharten’e verdi. Ardından Karakoyunlular’ın eline geçen Kemah, Karakoyunlular’la Akkoyunlular arasındaki mücadelelere sahne oldu ve zaman zaman el değiştirdi' — SIRA var, YIL YOK ⇒ gün komşudan: Erzincan (40 km, aynı beylik/aynı süreç; TDV mutahharten künyesi 'Erzincan-Kemah Beyliği') · Erzincan’ın kaynağı: TDV erzincan '1410 yılında Karakoyunlu hâkimiyetine girdi' · 'Karayülük Osman … Akkoyunlu topraklarına katıldı (1422)' · 'Uzun Hasan … yeniden Akkoyunlu hâkimiyetine aldı (1457)' · TDV uzun-hasan 'Cihan Şah’ın 854’te (1450) Erzincan’a ordu gönderip burayı alması' — YIL · eski tek 'akkoyunlu 1402-07-28→1502' bloğu kaynaksızdı ve TDV sırasıyla çelişiyordu · UYGULA-YERLESIM-0930 (0042/H-0011 ②)"
   },
   {
    "f": "1457-01-01",
    "t": "1502-01-01",
    "d": "akkoyunlu",
    "kaynak": "TDV kemah: 'Timur … Kemah’ı alıp tekrar Mutahharten’e verdi. Ardından Karakoyunlular’ın eline geçen Kemah, Karakoyunlular’la Akkoyunlular arasındaki mücadelelere sahne oldu ve zaman zaman el değiştirdi' — SIRA var, YIL YOK ⇒ gün komşudan: Erzincan (40 km, aynı beylik/aynı süreç; TDV mutahharten künyesi 'Erzincan-Kemah Beyliği') · Erzincan’ın kaynağı: TDV erzincan '1410 yılında Karakoyunlu hâkimiyetine girdi' · 'Karayülük Osman … Akkoyunlu topraklarına katıldı (1422)' · 'Uzun Hasan … yeniden Akkoyunlu hâkimiyetine aldı (1457)' · TDV uzun-hasan 'Cihan Şah’ın 854’te (1450) Erzincan’a ordu gönderip burayı alması' — YIL · eski tek 'akkoyunlu 1402-07-28→1502' bloğu kaynaksızdı ve TDV sırasıyla çelişiyordu · UYGULA-YERLESIM-0930 (0042/H-0011 ②)"
   },
   {
    "f": "1502-01-01",
    "t": "1515-05-19",
    "d": "safevi"
   },
   {
    "f": "1920-04-23",
    "t": "1923-10-29",
    "d": "tbmm-turkiye"
   }
  ],
  "once1281": {
   "gecis": "sinir-1281:selcuklu→ilhanli",
   "dayanak": [
    {
     "f": "1228-01-01",
     "d": "selcuklu",
     "tur": "edinim",
     "tdv": "kemah",
     "alinti": "Alâeddin Keykubad tarafından 625 (1228) yılında Anadolu Selçuklu Devleti topraklarına katıldı (İbnü’l-Esîr, XII, 479)."
    }
   ]
  }
 },
 {
  "ad": "Konya",
  "s": [
   {
    "f": "1097-01-01",
    "t": "1308-01-01",
    "d": "selcuklu",
    "kaynak": "f 1281-01-01'den geri çekildi — TDV konya: 'Selçuklular’ın İznik’i 19 Haziran 1097’de Bizans’a teslim etmesi üzerine Selçuklu hükümdar ailesi tarafından Konya başşehir olarak seçildi.' · 1073 Türk fethi 'muhtemelen' — YAZILMADI. 1277 Karamanlı işgali 'bir süre için', bitiş günü yok — YAZILMADI (bilinen boşluk) · TANIK (ediniş günü değil) · ZAMAN-Z6-1008"
   },
   {
    "f": "1308-01-01",
    "t": "1366-01-01",
    "d": "ilhanli"
   },
   {
    "f": "1366-01-01",
    "t": "1397-07-01",
    "d": "karaman"
   },
   {
    "f": "1402-07-28",
    "t": "1402-09-15",
    "d": "timurlu"
   },
   {
    "f": "1402-09-15",
    "t": "1468-01-01",
    "d": "karaman"
   },
   {
    "f": "1920-04-23",
    "t": "1923-10-29",
    "d": "tbmm-turkiye"
   }
  ],
  "once1281": {
   "gecis": "birlesti",
   "dayanak": [
    {
     "f": "1097-01-01",
     "d": "selcuklu",
     "tur": "tanik",
     "tdv": "konya",
     "alinti": "Selçuklular’ın İznik’i 19 Haziran 1097’de Bizans’a teslim etmesi üzerine Selçuklu hükümdar ailesi tarafından Konya başşehir olarak seçildi.",
     "not": "1073 Türk fethi 'muhtemelen' — YAZILMADI. 1277 Karamanlı işgali 'bir süre için', bitiş günü yok — YAZILMADI (bilinen boşluk)"
    }
   ]
  }
 },
 {
  "ad": "Kavala",
  "s": [
   {
    "f": "1242-01-01",
    "d": "iznik-imparatorlugu",
    "kaynak": "TDV kavala: 'Uzun süre Franklar’ın hâkimiyetinde kaldıktan sonra 1242-1243’te Bizanslılar tarafından geri alındı.' · kaynak '1242-1243' ARALIĞI verir; aralığın başı yazıldı (yıl kesinliği bir yıl fazla iddialı — beyan). 1242'deki 'Bizans' = İznik İmparatorluğu. Önceki Frank dönemi tarihsiz, YAZILMADI · ZAMAN-Z6-1008",
    "t": "1261-07-25",
    "kesinlik": {
     "f": "yil",
     "t": "gun"
    }
   },
   {
    "f": "1261-07-25",
    "t": "1387-04-09",
    "d": "bizans",
    "kaynak": "f 1281-01-01'den geri çekildi — TDV istanbul: 'Elli yedi yıl süren mücadeleden sonra 25 Temmuz 1261’de Haliç kıyısındaki Latin mahallesini yakan İznik birlikleri şehirdeki Batı hâkimiyetine son vermeyi başardı.' · ZAMAN-Z6-1008"
   },
   {
    "f": "1913-05-30",
    "t": "1913-08-10",
    "d": "bulgaristan-kralligi"
   },
   {
    "f": "1913-08-10",
    "t": "1923-10-29",
    "d": "yunanistan"
   },
   {
    "f": "1402-07-28",
    "t": "1410-02-13",
    "d": "suleyman-celebi"
   },
   {
    "f": "1410-02-13",
    "t": "1410-06-15",
    "d": "musa-celebi"
   },
   {
    "f": "1410-06-15",
    "t": "1411-02-17",
    "d": "suleyman-celebi"
   },
   {
    "f": "1411-02-17",
    "t": "1413-07-05",
    "d": "musa-celebi"
   }
  ],
  "once1281": {
   "gecis": "birlesti",
   "dayanak": [
    {
     "f": "1242-01-01",
     "d": "iznik-imparatorlugu",
     "tur": "edinim",
     "tdv": "kavala",
     "alinti": "Uzun süre Franklar’ın hâkimiyetinde kaldıktan sonra 1242-1243’te Bizanslılar tarafından geri alındı.",
     "not": "kaynak '1242-1243' ARALIĞI verir; aralığın başı yazıldı (yıl kesinliği bir yıl fazla iddialı — beyan). 1242'deki 'Bizans' = İznik İmparatorluğu. Önceki Frank dönemi tarihsiz, YAZILMADI"
    },
    {
     "f": "1261-07-25",
     "d": "bizans",
     "tur": "edinim",
     "tdv": "istanbul",
     "alinti": "Elli yedi yıl süren mücadeleden sonra 25 Temmuz 1261’de Haliç kıyısındaki Latin mahallesini yakan İznik birlikleri şehirdeki Batı hâkimiyetine son vermeyi başardı."
    }
   ]
  }
 },
 {
  "ad": "Modon",
  "s": [
   {
    "f": "1209-01-01",
    "t": "1500-08-10",
    "d": "venedik",
    "kaynak": "f 1281-01-01'den geri çekildi — TDV modon: 'Venedikliler 1209’da Modon’u tekrar alınca burayı yeniden iskân etmiş ve savunmasını güçlendirmişti.' · 1205 Frank zaptı (harabe kasaba) ile 1209 arası sahip YAZILMADI · ZAMAN-Z6-1008"
   },
   {
    "f": "1686-06-01",
    "t": "1715-08-01",
    "d": "venedik"
   },
   {
    "f": "1821-03-25",
    "t": "1923-10-29",
    "d": "yunanistan"
   }
  ],
  "once1281": {
   "gecis": "birlesti",
   "dayanak": [
    {
     "f": "1209-01-01",
     "d": "venedik",
     "tur": "edinim",
     "tdv": "modon",
     "alinti": "Venedikliler 1209’da Modon’u tekrar alınca burayı yeniden iskân etmiş ve savunmasını güçlendirmişti.",
     "not": "1205 Frank zaptı (harabe kasaba) ile 1209 arası sahip YAZILMADI"
    }
   ]
  }
 },
 {
  "ad": "Atina",
  "s": [
   {
    "f": "1205-01-01",
    "t": "1456-06-04",
    "d": "atina-dukaligi",
    "kaynak": "f 1281-01-01'den geri çekildi — TDV atina: '1204’te Haçlılar tarafından ele geçirilen şehir, yeni kurulmuş olan Burgundiya (İng.' · kaynak 1204 der; atina-dukaligi künyesi 1205-01-01'de başladığından künye günü DEVRALINDI (1204-1205 arası Haçlı ordusu, künyesiz) — kaynaksız gün · ZAMAN-Z6-1008"
   },
   {
    "f": "1687-09-26",
    "t": "1688-04-01",
    "d": "venedik"
   },
   {
    "f": "1821-03-25",
    "t": "1923-10-29",
    "d": "yunanistan"
   }
  ],
  "once1281": {
   "gecis": "birlesti",
   "dayanak": [
    {
     "f": "1205-01-01",
     "d": "atina-dukaligi",
     "tur": "edinim",
     "tdv": "atina",
     "alinti": "1204’te Haçlılar tarafından ele geçirilen şehir, yeni kurulmuş olan Burgundiya (İng.",
     "not": "kaynak 1204 der; atina-dukaligi künyesi 1205-01-01'de başladığından künye günü DEVRALINDI (1204-1205 arası Haçlı ordusu, künyesiz) — kaynaksız gün"
    }
   ]
  }
 },
 {
  "ad": "İstefe (Tebai)",
  "s": [
   {
    "f": "1205-01-01",
    "t": "1456-06-04",
    "d": "atina-dukaligi",
    "kaynak": "f 1281-01-01'den geri çekildi — TDV istefe: '1204’te Kostantinopol’ün Haçlılar tarafından fethi ve Bizans İmparatorluğu’nun parçalanmasıyla Haçlı Prensi Othon de la Roche, Thebai ve ona bağlı yerleri ele geçirdi.' · kaynak 1204 der; künye günü devralındı — kaynaksız gün · ZAMAN-Z6-1008"
   },
   {
    "f": "1821-03-25",
    "t": "1923-10-29",
    "d": "yunanistan"
   }
  ],
  "once1281": {
   "gecis": "birlesti",
   "dayanak": [
    {
     "f": "1205-01-01",
     "d": "atina-dukaligi",
     "tur": "edinim",
     "tdv": "istefe",
     "alinti": "1204’te Kostantinopol’ün Haçlılar tarafından fethi ve Bizans İmparatorluğu’nun parçalanmasıyla Haçlı Prensi Othon de la Roche, Thebai ve ona bağlı yerleri ele geçirdi.",
     "not": "kaynak 1204 der; künye günü devralındı — kaynaksız gün"
    }
   ]
  }
 },
 {
  "ad": "Livadya",
  "s": [
   {
    "f": "1205-01-01",
    "t": "1456-06-04",
    "d": "atina-dukaligi",
    "kaynak": "f 1281-01-01'den geri çekildi — TDV livadya: '1204’te Haçlılar tarafından İstanbul’un zaptının ardından Haçlı Prens Othon de la Roche şehri ve çevresini ele geçirdi ve şehri Latin (Katolik) prensliğine dahil etti.' · kaynak 1204 der; künye günü devralındı. 1225 Nicolas de Saint Omer'e geçiş dukalık İÇİ (fief), sahip değişmez · ZAMAN-Z6-1008"
   },
   {
    "f": "1821-03-25",
    "t": "1923-10-29",
    "d": "yunanistan"
   }
  ],
  "once1281": {
   "gecis": "birlesti",
   "dayanak": [
    {
     "f": "1205-01-01",
     "d": "atina-dukaligi",
     "tur": "edinim",
     "tdv": "livadya",
     "alinti": "1204’te Haçlılar tarafından İstanbul’un zaptının ardından Haçlı Prens Othon de la Roche şehri ve çevresini ele geçirdi ve şehri Latin (Katolik) prensliğine dahil etti.",
     "not": "kaynak 1204 der; künye günü devralındı. 1225 Nicolas de Saint Omer'e geçiş dukalık İÇİ (fief), sahip değişmez"
    }
   ]
  }
 },
 {
  "ad": "Nakşa",
  "s": [
   {
    "f": "1207-01-01",
    "t": "1537-01-01",
    "d": "naksa-dukaligi",
    "kaynak": "f 1281-01-01'den geri çekildi — TDV naksa: 'Haçlı Seferi sırasında İstanbul’da Latin İmparatorluğu kurulunca Venedikli Marco Sanudo 1205’te sekiz gemiyle adayı ve yakın çevresini ele geçirdi, 1207’de İstanbul’daki Latin imparatorundan Nakşa dükü unvanını aldı.' · Marco Sanudo adayı 1205'te aldı; dukalık künyesi 1207'de başlar ⇒ 1205-1207 (Sanudo'nun şahsî zaptı) YAZILMADI · TANIK (ediniş günü değil) · ZAMAN-Z6-1008 ‖ önceki: TDV naksa: Marco Sanudo '1207'de İstanbul'daki Latin imparatorundan Nakşa dükü unvanını aldı' · 'Venedik'in Nakşa üzerindeki vesâyeti' — dükalık Venedik'in kendisi değil (GEMINI-DOGRULA 0919)"
   },
   {
    "f": "1830-02-03",
    "t": "1923-10-29",
    "d": "yunanistan"
   }
  ],
  "once1281": {
   "gecis": "birlesti",
   "dayanak": [
    {
     "f": "1207-01-01",
     "d": "naksa-dukaligi",
     "tur": "tanik",
     "tdv": "naksa",
     "alinti": "Haçlı Seferi sırasında İstanbul’da Latin İmparatorluğu kurulunca Venedikli Marco Sanudo 1205’te sekiz gemiyle adayı ve yakın çevresini ele geçirdi, 1207’de İstanbul’daki Latin imparatorundan Nakşa dükü unvanını aldı.",
     "not": "Marco Sanudo adayı 1205'te aldı; dukalık künyesi 1207'de başlar ⇒ 1205-1207 (Sanudo'nun şahsî zaptı) YAZILMADI"
    }
   ]
  }
 },
 {
  "ad": "Vodina (Edessa)",
  "s": [
   {
    "f": "1246-01-01",
    "d": "epir-despotlugu",
    "kaynak": "TDV vodina: 'İvan Asen’in Epiros despotunu yenmesi üzerine Vodina tekrar canlanan Bulgar İmparatorluğu’na katıldı ve Epiros Despotu Michael Komnenos’un 1246’da şehri geri almasına kadar onların hâkimiyetinde kaldı.' · ZAMAN-Z6-1008",
    "t": "1251-01-01",
    "kesinlik": "yil"
   },
   {
    "f": "1251-01-01",
    "d": "iznik-imparatorlugu",
    "kaynak": "TDV vodina: 'İznik İmparatoru İoannis Vatatzis 1251-1252’de Vodina’yı zaptetti.' · kaynak '1251-1252' ARALIĞI verir; aralığın başı yazıldı (beyan) · ZAMAN-Z6-1008",
    "t": "1261-07-25",
    "kesinlik": {
     "f": "yil",
     "t": "gun"
    }
   },
   {
    "f": "1261-07-25",
    "t": "1345-01-01",
    "d": "bizans",
    "kaynak": "f 1281-01-01'den geri çekildi — TDV istanbul: 'Elli yedi yıl süren mücadeleden sonra 25 Temmuz 1261’de Haliç kıyısındaki Latin mahallesini yakan İznik birlikleri şehirdeki Batı hâkimiyetine son vermeyi başardı.' · ZAMAN-Z6-1008"
   },
   {
    "f": "1345-01-01",
    "t": "1387-01-01",
    "d": "sirbistan"
   },
   {
    "f": "1402-07-28",
    "t": "1410-02-13",
    "d": "suleyman-celebi"
   },
   {
    "f": "1410-02-13",
    "t": "1410-06-15",
    "d": "musa-celebi"
   },
   {
    "f": "1410-06-15",
    "t": "1411-02-17",
    "d": "suleyman-celebi"
   },
   {
    "f": "1411-02-17",
    "t": "1413-07-05",
    "d": "musa-celebi"
   },
   {
    "f": "1913-11-14",
    "t": "1923-10-29",
    "d": "yunanistan"
   }
  ],
  "once1281": {
   "gecis": "birlesti",
   "dayanak": [
    {
     "f": "1246-01-01",
     "d": "epir-despotlugu",
     "tur": "edinim",
     "tdv": "vodina",
     "alinti": "İvan Asen’in Epiros despotunu yenmesi üzerine Vodina tekrar canlanan Bulgar İmparatorluğu’na katıldı ve Epiros Despotu Michael Komnenos’un 1246’da şehri geri almasına kadar onların hâkimiyetinde kaldı."
    },
    {
     "f": "1251-01-01",
     "d": "iznik-imparatorlugu",
     "tur": "edinim",
     "tdv": "vodina",
     "alinti": "İznik İmparatoru İoannis Vatatzis 1251-1252’de Vodina’yı zaptetti.",
     "not": "kaynak '1251-1252' ARALIĞI verir; aralığın başı yazıldı (beyan)"
    },
    {
     "f": "1261-07-25",
     "d": "bizans",
     "tur": "edinim",
     "tdv": "istanbul",
     "alinti": "Elli yedi yıl süren mücadeleden sonra 25 Temmuz 1261’de Haliç kıyısındaki Latin mahallesini yakan İznik birlikleri şehirdeki Batı hâkimiyetine son vermeyi başardı."
    }
   ]
  }
 },
 {
  "ad": "Antakya",
  "s": [
   {
    "f": "1084-12-12",
    "d": "selcuklu",
    "kaynak": "TDV antakya: 'Ancak kısa bir süre sonra 12 Aralık 1084’te Kutalmışoğlu Süleyman Şah şehri ele geçirdi, bir müddet direnen kale ise 12 Ocak 1085’te düştü.' · kale 12 Ocak 1085'te düştü; şehir günü alındı. Öncesi: 'Şehir 1084 yılına kadar bir asırdan fazla Bizans hâkimiyetinde kaldı' — başlangıç günü yok, YAZILMADI · ZAMAN-Z6-1008",
    "t": "1098-06-03",
    "kesinlik": "gun"
   },
   {
    "f": "1098-06-03",
    "d": "antakya-prinkipsligi",
    "kaynak": "TDV antakya: 'Şehir Haçlılar’a 3 Haziran 1098’e kadar direndiyse de Yağısıyan’ın kumandanlarından Fîruz’un ihaneti sonucu zaptedildi, şehir halkı kılıçtan geçirildi.' · ZAMAN-Z6-1008",
    "t": "1268-05-18",
    "kesinlik": "gun"
   },
   {
    "f": "1268-05-18",
    "t": "1516-08-28",
    "d": "memluk",
    "kaynak": "f 1281-01-01'den geri çekildi — TDV antakya: '18 Mayıs 1268’de yapılan bir genel hücum sonunda surlardan içeri girildi, şehir mücadele ile alındığı için yağmaya izin verildi, ayrıca vaktiyle Haçlılar’ın yaptığı gibi halkın çoğu kılıçtan geçirildi, bir kısmı esir alındı.' · ZAMAN-Z6-1008"
   },
   {
    "f": "1918-10-26",
    "t": "1920-07-24",
    "d": "fransa-cumhuriyet"
   },
   {
    "f": "1920-07-24",
    "t": "1923-10-29",
    "d": "suriye-lubnan-mandasi"
   }
  ],
  "once1281": {
   "gecis": "birlesti",
   "dayanak": [
    {
     "f": "1084-12-12",
     "d": "selcuklu",
     "tur": "edinim",
     "tdv": "antakya",
     "alinti": "Ancak kısa bir süre sonra 12 Aralık 1084’te Kutalmışoğlu Süleyman Şah şehri ele geçirdi, bir müddet direnen kale ise 12 Ocak 1085’te düştü.",
     "not": "kale 12 Ocak 1085'te düştü; şehir günü alındı. Öncesi: 'Şehir 1084 yılına kadar bir asırdan fazla Bizans hâkimiyetinde kaldı' — başlangıç günü yok, YAZILMADI"
    },
    {
     "f": "1098-06-03",
     "d": "antakya-prinkipsligi",
     "tur": "edinim",
     "tdv": "antakya",
     "alinti": "Şehir Haçlılar’a 3 Haziran 1098’e kadar direndiyse de Yağısıyan’ın kumandanlarından Fîruz’un ihaneti sonucu zaptedildi, şehir halkı kılıçtan geçirildi."
    },
    {
     "f": "1268-05-18",
     "d": "memluk",
     "tur": "edinim",
     "tdv": "antakya",
     "alinti": "18 Mayıs 1268’de yapılan bir genel hücum sonunda surlardan içeri girildi, şehir mücadele ile alındığı için yağmaya izin verildi, ayrıca vaktiyle Haçlılar’ın yaptığı gibi halkın çoğu kılıçtan geçirildi, bir kısmı esir alındı."
    }
   ]
  }
 },
 {
  "ad": "İskenderun",
  "s": [
   {
    "f": "1098-06-03",
    "d": "antakya-prinkipsligi",
    "kaynak": "TDV iskenderun: 'Bu dönemde kurulan Antakya Prinkepsliği’nin sınırları içinde kalan İskenderun, 1268’de Memlükler’in Antakya Prinkepsliği’ne son vermesi üzerine yeniden İslâm topraklarına katılmıştır.' · Tankred zaptı 1097; prinkepslik künyesi 1098-06-03'te başladığından künye günü DEVRALINDI (1097-1098 Haçlı ordusu, künyesiz) — kaynaksız gün · ZAMAN-Z6-1008",
    "t": "1268-01-01",
    "kesinlik": {
     "f": "gun",
     "t": "yil"
    }
   },
   {
    "f": "1268-01-01",
    "t": "1516-08-24",
    "d": "memluk",
    "kaynak": "f 1281-01-01'den geri çekildi — TDV iskenderun: 'Bu dönemde kurulan Antakya Prinkepsliği’nin sınırları içinde kalan İskenderun, 1268’de Memlükler’in Antakya Prinkepsliği’ne son vermesi üzerine yeniden İslâm topraklarına katılmıştır.' · kaynak YIL verir (Antakya'nın düşüşü 18 Mayıs 1268 — TDV antakya; gün komşudan devralınMADI, yıl bırakıldı) · ZAMAN-Z6-1008"
   },
   {
    "f": "1918-10-30",
    "t": "1920-07-24",
    "d": "fransa-cumhuriyet"
   },
   {
    "f": "1920-07-24",
    "t": "1923-10-29",
    "d": "suriye-lubnan-mandasi"
   }
  ],
  "once1281": {
   "gecis": "birlesti",
   "dayanak": [
    {
     "f": "1098-06-03",
     "d": "antakya-prinkipsligi",
     "tur": "edinim",
     "tdv": "iskenderun",
     "alinti": "Bu dönemde kurulan Antakya Prinkepsliği’nin sınırları içinde kalan İskenderun, 1268’de Memlükler’in Antakya Prinkepsliği’ne son vermesi üzerine yeniden İslâm topraklarına katılmıştır.",
     "not": "Tankred zaptı 1097; prinkepslik künyesi 1098-06-03'te başladığından künye günü DEVRALINDI (1097-1098 Haçlı ordusu, künyesiz) — kaynaksız gün"
    },
    {
     "f": "1268-01-01",
     "d": "memluk",
     "tur": "edinim",
     "tdv": "iskenderun",
     "alinti": "Bu dönemde kurulan Antakya Prinkepsliği’nin sınırları içinde kalan İskenderun, 1268’de Memlükler’in Antakya Prinkepsliği’ne son vermesi üzerine yeniden İslâm topraklarına katılmıştır.",
     "not": "kaynak YIL verir (Antakya'nın düşüşü 18 Mayıs 1268 — TDV antakya; gün komşudan devralınMADI, yıl bırakıldı)"
    }
   ]
  }
 },
 {
  "ad": "Halep",
  "s": [
   {
    "f": "1260-01-01",
    "d": "ilhanli",
    "kaynak": "TDV halep: 'Hülâgû 1260’ta şehri ele geçirerek yakıp yıktı.' · Hülâgû = İlhanlı (künye 1256). 1014-1183 zengin zincir (Fâtımî · Mirdâsî · Ukaylî · Tutuş · Artuklu · Zengî · 11 Haziran 1183 Eyyûbî) VAR ama 1186 sonrası Halep Eyyûbî kolu (eyyubi-halep) geçişi tarihsiz — 1260 öncesi YAZILMADI · ZAMAN-Z6-1008",
    "t": "1260-09-03",
    "kesinlik": {
     "f": "yil",
     "t": "gun"
    }
   },
   {
    "f": "1260-09-03",
    "t": "1516-08-28",
    "d": "memluk",
    "kaynak": "f 1281-01-01'den geri çekildi — TDV halep: 'Aynicâlût Savaşı’nda mağlûp olan Moğollar Halep’i Memlükler’e bıraktılar (1260).' · gün komşudan: TDV aynicalut-savasi '25 Ramazan 658 / 3 Eylül 1260' (savaşın günü = ALT SINIR; Halep'in teslimi savaştan SONRA) · şehir maddesi yalnız yıl verir · ZAMAN-Z6-1008"
   },
   {
    "f": "1918-10-27",
    "t": "1920-07-24",
    "d": "fransa-cumhuriyet"
   },
   {
    "f": "1920-07-24",
    "t": "1923-10-29",
    "d": "suriye-lubnan-mandasi"
   }
  ],
  "once1281": {
   "gecis": "birlesti",
   "dayanak": [
    {
     "f": "1260-01-01",
     "d": "ilhanli",
     "tur": "edinim",
     "tdv": "halep",
     "alinti": "Hülâgû 1260’ta şehri ele geçirerek yakıp yıktı.",
     "not": "Hülâgû = İlhanlı (künye 1256). 1014-1183 zengin zincir (Fâtımî · Mirdâsî · Ukaylî · Tutuş · Artuklu · Zengî · 11 Haziran 1183 Eyyûbî) VAR ama 1186 sonrası Halep Eyyûbî kolu (eyyubi-halep) geçişi tarihsiz — 1260 öncesi YAZILMADI"
    },
    {
     "f": "1260-09-03",
     "d": "memluk",
     "tur": "edinim",
     "tdv": "halep",
     "alinti": "Aynicâlût Savaşı’nda mağlûp olan Moğollar Halep’i Memlükler’e bıraktılar (1260).",
     "not": "gün komşudan: TDV aynicalut-savasi '25 Ramazan 658 / 3 Eylül 1260' (savaşın günü = ALT SINIR; Halep'in teslimi savaştan SONRA) · şehir maddesi yalnız yıl verir"
    }
   ]
  }
 },
 {
  "ad": "Ba'lebek (Baalbek)",
  "s": [
   {
    "f": "1260-01-01",
    "d": "ilhanli",
    "kaynak": "TDV balebek: 'Eyyûbîler’in idaresinde de birçok defa el değiştirdi ve 1260’ta Moğollar’ın eline geçti; ancak Memlük Sultanı Kutuz’un Aynicâlût’ta kazandığı zafer üzerine Memlükler’in idaresine girdi.' · Moğol = Hülâgû'nun Suriye seferi (İlhanlı). 1174 Selâhaddin · 1182-1230 Behram Şah · 1230 el-Eşref tanıklıkları Eyyûbî kol eşlemesi tarihsiz olduğundan YAZILMADI · ZAMAN-Z6-1008",
    "t": "1260-09-03",
    "kesinlik": {
     "f": "yil",
     "t": "gun"
    }
   },
   {
    "f": "1260-09-03",
    "t": "1516-09-27",
    "d": "memluk",
    "kaynak": "f 1281-01-01'den geri çekildi — TDV balebek: 'Eyyûbîler’in idaresinde de birçok defa el değiştirdi ve 1260’ta Moğollar’ın eline geçti; ancak Memlük Sultanı Kutuz’un Aynicâlût’ta kazandığı zafer üzerine Memlükler’in idaresine girdi.' · gün komşudan: TDV aynicalut-savasi '3 Eylül 1260' (ALT SINIR) · ZAMAN-Z6-1008"
   },
   {
    "f": "1918-10-08",
    "t": "1920-07-24",
    "d": "fransa-cumhuriyet"
   },
   {
    "f": "1920-07-24",
    "t": "1923-10-29",
    "d": "suriye-lubnan-mandasi"
   }
  ],
  "once1281": {
   "gecis": "birlesti",
   "dayanak": [
    {
     "f": "1260-01-01",
     "d": "ilhanli",
     "tur": "edinim",
     "tdv": "balebek",
     "alinti": "Eyyûbîler’in idaresinde de birçok defa el değiştirdi ve 1260’ta Moğollar’ın eline geçti; ancak Memlük Sultanı Kutuz’un Aynicâlût’ta kazandığı zafer üzerine Memlükler’in idaresine girdi.",
     "not": "Moğol = Hülâgû'nun Suriye seferi (İlhanlı). 1174 Selâhaddin · 1182-1230 Behram Şah · 1230 el-Eşref tanıklıkları Eyyûbî kol eşlemesi tarihsiz olduğundan YAZILMADI"
    },
    {
     "f": "1260-09-03",
     "d": "memluk",
     "tur": "edinim",
     "tdv": "balebek",
     "alinti": "Eyyûbîler’in idaresinde de birçok defa el değiştirdi ve 1260’ta Moğollar’ın eline geçti; ancak Memlük Sultanı Kutuz’un Aynicâlût’ta kazandığı zafer üzerine Memlükler’in idaresine girdi.",
     "not": "gün komşudan: TDV aynicalut-savasi '3 Eylül 1260' (ALT SINIR)"
    }
   ]
  }
 },
 {
  "ad": "Rakka",
  "s": [
   {
    "f": "1260-09-03",
    "t": "1516-08-28",
    "d": "memluk",
    "kaynak": "f 1281-01-01'den geri çekildi — TDV rakka: 'Aynicâlût Savaşı’nın (658/1260) ardından Memlükler’in hâkimiyetine geçen Rakka, 773’te (1371) bu defa da Timur’un saldırısına uğradı ve âdeta yine halkının tamamını kaybetti; daha sonra şehirde bir süre Memlük-Akkoyunlu mücadelesi yaşandı.' · gün komşudan: TDV aynicalut-savasi '3 Eylül 1260' (ALT SINIR). 1234-35 Anadolu Selçuklu · 1257 Eyyûbî tanıklıkları künye kolu eşlemesi belirsiz, YAZILMADI · ZAMAN-Z6-1008"
   },
   {
    "f": "1918-10-26",
    "t": "1920-07-24",
    "d": "fransa-cumhuriyet"
   },
   {
    "f": "1920-07-24",
    "t": "1923-10-29",
    "d": "suriye-lubnan-mandasi"
   }
  ],
  "once1281": {
   "gecis": "birlesti",
   "dayanak": [
    {
     "f": "1260-09-03",
     "d": "memluk",
     "tur": "edinim",
     "tdv": "rakka",
     "alinti": "Aynicâlût Savaşı’nın (658/1260) ardından Memlükler’in hâkimiyetine geçen Rakka, 773’te (1371) bu defa da Timur’un saldırısına uğradı ve âdeta yine halkının tamamını kaybetti; daha sonra şehirde bir süre Memlük-Akkoyunlu mücadelesi yaşandı.",
     "not": "gün komşudan: TDV aynicalut-savasi '3 Eylül 1260' (ALT SINIR). 1234-35 Anadolu Selçuklu · 1257 Eyyûbî tanıklıkları künye kolu eşlemesi belirsiz, YAZILMADI"
    }
   ]
  }
 },
 {
  "ad": "Kahire",
  "s": [
   {
    "f": "1252-01-01",
    "t": "1517-01-24",
    "d": "memluk",
    "kaynak": "f 1281-01-01'den geri çekildi — TDV kahire: 'Memlükler’in iktidara gelmesiyle (650/1252) Kahire daha da genişledi ve yeni bir şekil kazandı.' · 🔴 TDV kahire 650/1252 der, memluk künyesi 1250 başlar, eyyubi künyesi 1250-04-30'da BİTER ⇒ 1171 Eyyûbî fethi (567/1171) yazılsaydı 1250-1252 KÜNYE AŞIMI olurdu — Eyyûbî dönemi YAZILMADI, çelişki Z3'e · ZAMAN-Z6-1008"
   },
   {
    "f": "1914-12-18",
    "t": "1922-03-15",
    "d": "misir-sultanligi"
   },
   {
    "f": "1922-03-15",
    "t": "1923-10-29",
    "d": "misir-kralligi"
   }
  ],
  "once1281": {
   "gecis": "birlesti",
   "dayanak": [
    {
     "f": "1252-01-01",
     "d": "memluk",
     "tur": "edinim",
     "tdv": "kahire",
     "alinti": "Memlükler’in iktidara gelmesiyle (650/1252) Kahire daha da genişledi ve yeni bir şekil kazandı.",
     "not": "🔴 TDV kahire 650/1252 der, memluk künyesi 1250 başlar, eyyubi künyesi 1250-04-30'da BİTER ⇒ 1171 Eyyûbî fethi (567/1171) yazılsaydı 1250-1252 KÜNYE AŞIMI olurdu — Eyyûbî dönemi YAZILMADI, çelişki Z3'e"
    }
   ]
  }
 },
 {
  "ad": "Dimyat",
  "s": [
   {
    "f": "1250-01-01",
    "t": "1517-05-19",
    "d": "memluk",
    "kaynak": "f 1281-01-01'den geri çekildi — TDV dimyat: 'Mısır’da hâkimiyetin Bahriyye Memlükleri’ne geçtiği bu sırada Memlük ileri gelenleri, sürekli saldırılara hedef teşkil eden Dimyat’ın askerî üs olma özelliğini ortadan kaldırmak için 648’de (1250-51) şehri kalesi, duvarları ve tahkimatı ile birlikte tamamen yıktırdılar.' · kaynak '648 (1250-51)'; Memlükler şehri yıktırdı — sahiplik TANIĞI · TANIK (ediniş günü değil) · ZAMAN-Z6-1008"
   },
   {
    "f": "1914-12-18",
    "t": "1922-03-15",
    "d": "misir-sultanligi"
   },
   {
    "f": "1922-03-15",
    "t": "1923-10-29",
    "d": "misir-kralligi"
   }
  ],
  "once1281": {
   "gecis": "birlesti",
   "dayanak": [
    {
     "f": "1250-01-01",
     "d": "memluk",
     "tur": "tanik",
     "tdv": "dimyat",
     "alinti": "Mısır’da hâkimiyetin Bahriyye Memlükleri’ne geçtiği bu sırada Memlük ileri gelenleri, sürekli saldırılara hedef teşkil eden Dimyat’ın askerî üs olma özelliğini ortadan kaldırmak için 648’de (1250-51) şehri kalesi, duvarları ve tahkimatı ile birlikte tamamen yıktırdılar.",
     "not": "kaynak '648 (1250-51)'; Memlükler şehri yıktırdı — sahiplik TANIĞI"
    }
   ]
  }
 },
 {
  "ad": "Bağdat",
  "s": [
   {
    "f": "1258-02-10",
    "t": "1335-12-01",
    "d": "ilhanli",
    "kaynak": "f 1281-01-01'den geri çekildi — TDV bagdat: 'İki yıl sonra 10 Şubat 1258’de Moğollar Bağdat’a saldırdılar; Halife Müsta‘sım kayıtsız şartsız teslim oldu ve halk kılıçtan geçirildi.' · Abbâsî dönemi ('Kuruluşundan Abbâsî Devleti’nin yıkılışına (1258) kadar hilâfet merkezi') kuruluş günü bu maddede tarihli değil; ayrıca Büveyhî/Selçuklu sultanlığı (1055 Tuğrul) hilâfet merkezi ≠ sahip ayrımı gerektirir — YAZILMADI · ZAMAN-Z6-1008"
   },
   {
    "f": "1335-12-01",
    "t": "1393-08-29",
    "d": "celayirli"
   },
   {
    "f": "1393-08-29",
    "t": "1394-01-01",
    "d": "timurlu",
    "kaynak": "TDV timur: 'Bağdat’ı ele geçirdikten sonra (20 Şevval 795 / 29 Ağustos 1393)' — GÜN · eski 1393-01-01 yalnız YIL idi (TDV bagdat '795’te (1393)') ve 1393-08-29 maddesinden (olaylar_ek5.js) 8 ay önce Timurlu enklavı çiziyordu · bitiş 1394-01-01 kaynaksız, DEĞİŞMEDİ · UYGULA-YERLESIM-0930 (0042/H-0030 · H-0029)"
   },
   {
    "f": "1394-01-01",
    "t": "1401-01-01",
    "d": "celayirli"
   },
   {
    "f": "1401-01-01",
    "t": "1405-01-01",
    "d": "timurlu"
   },
   {
    "f": "1405-01-01",
    "t": "1411-01-01",
    "d": "celayirli"
   },
   {
    "f": "1411-01-01",
    "t": "1469-01-01",
    "d": "karakoyunlu"
   },
   {
    "f": "1469-01-01",
    "t": "1508-01-01",
    "d": "akkoyunlu"
   },
   {
    "f": "1508-01-01",
    "t": "1534-12-04",
    "d": "safevi"
   },
   {
    "f": "1623-11-28",
    "t": "1638-12-24",
    "d": "safevi"
   },
   {
    "f": "1917-03-11",
    "t": "1921-08-23",
    "d": "ingiltere"
   },
   {
    "f": "1921-08-23",
    "t": "1923-10-29",
    "d": "irak-kralligi"
   }
  ],
  "once1281": {
   "gecis": "birlesti",
   "dayanak": [
    {
     "f": "1258-02-10",
     "d": "ilhanli",
     "tur": "edinim",
     "tdv": "bagdat",
     "alinti": "İki yıl sonra 10 Şubat 1258’de Moğollar Bağdat’a saldırdılar; Halife Müsta‘sım kayıtsız şartsız teslim oldu ve halk kılıçtan geçirildi.",
     "not": "Abbâsî dönemi ('Kuruluşundan Abbâsî Devleti’nin yıkılışına (1258) kadar hilâfet merkezi') kuruluş günü bu maddede tarihli değil; ayrıca Büveyhî/Selçuklu sultanlığı (1055 Tuğrul) hilâfet merkezi ≠ sahip ayrımı gerektirir — YAZILMADI"
    }
   ]
  }
 },
 {
  "ad": "Şehrizor",
  "s": [
   {
    "f": "1233-01-01",
    "d": "abbasi",
    "kaynak": "TDV sehrizor: 'Kökböri’nin ölümünün (630/1233) ardından yeniden Abbâsîler’in hâkimiyetine giren Şehrizor 643 (1245) yılında Moğol istilâsına uğradı ve 1258’de İlhanlılar’ın idaresine geçti.' · ⚠️ 'Şehrizor' hem yöre hem nokta adı; 1185-86 cümlesi açıkça YÖRE dediği için alınmadı, bu cümle Şehrizor'u özne yapıyor. 1245 Moğol istilâsı sahiplik değil · ZAMAN-Z6-1008",
    "t": "1258-01-01",
    "kesinlik": "yil"
   },
   {
    "f": "1258-01-01",
    "t": "1340-01-01",
    "d": "ilhanli",
    "kaynak": "f 1281-01-01'den geri çekildi — TDV sehrizor: 'Kökböri’nin ölümünün (630/1233) ardından yeniden Abbâsîler’in hâkimiyetine giren Şehrizor 643 (1245) yılında Moğol istilâsına uğradı ve 1258’de İlhanlılar’ın idaresine geçti.' · ZAMAN-Z6-1008"
   },
   {
    "f": "1340-01-01",
    "t": "1411-01-01",
    "d": "celayirli"
   },
   {
    "f": "1411-01-01",
    "t": "1469-01-01",
    "d": "karakoyunlu"
   },
   {
    "f": "1469-01-01",
    "t": "1508-01-01",
    "d": "akkoyunlu"
   },
   {
    "f": "1508-01-01",
    "t": "1554-08-22",
    "d": "safevi"
   },
   {
    "f": "1623-11-28",
    "t": "1630-03-16",
    "d": "safevi"
   },
   {
    "f": "1918-10-30",
    "t": "1923-10-29",
    "d": "ingiltere"
   }
  ],
  "once1281": {
   "gecis": "birlesti",
   "dayanak": [
    {
     "f": "1233-01-01",
     "d": "abbasi",
     "tur": "edinim",
     "tdv": "sehrizor",
     "alinti": "Kökböri’nin ölümünün (630/1233) ardından yeniden Abbâsîler’in hâkimiyetine giren Şehrizor 643 (1245) yılında Moğol istilâsına uğradı ve 1258’de İlhanlılar’ın idaresine geçti.",
     "not": "⚠️ 'Şehrizor' hem yöre hem nokta adı; 1185-86 cümlesi açıkça YÖRE dediği için alınmadı, bu cümle Şehrizor'u özne yapıyor. 1245 Moğol istilâsı sahiplik değil"
    },
    {
     "f": "1258-01-01",
     "d": "ilhanli",
     "tur": "edinim",
     "tdv": "sehrizor",
     "alinti": "Kökböri’nin ölümünün (630/1233) ardından yeniden Abbâsîler’in hâkimiyetine giren Şehrizor 643 (1245) yılında Moğol istilâsına uğradı ve 1258’de İlhanlılar’ın idaresine geçti."
    }
   ]
  }
 },
 {
  "ad": "Tikrit",
  "s": [
   {
    "f": "1257-01-01",
    "t": "1340-01-01",
    "d": "ilhanli",
    "kaynak": "f 1281-01-01'den geri çekildi — TDV tikrit: 'Moğollar’ın İslâm dünyasını istilâları sırasında 655 (1257) yılında Tikrît’i işgal edip katliam ve yağmada bulundular.' · 'işgal' sahiplik başlangıcı okundu (Hülâgû = İlhanlı); 1149-1190 Begteginli tanıklığı kopuk · ZAMAN-Z6-1008"
   },
   {
    "f": "1340-01-01",
    "t": "1411-01-01",
    "d": "celayirli"
   },
   {
    "f": "1411-01-01",
    "t": "1469-01-01",
    "d": "karakoyunlu"
   },
   {
    "f": "1469-01-01",
    "t": "1508-01-01",
    "d": "akkoyunlu"
   },
   {
    "f": "1508-01-01",
    "t": "1534-12-04",
    "d": "safevi"
   },
   {
    "f": "1623-11-28",
    "t": "1638-12-24",
    "d": "safevi"
   },
   {
    "f": "1917-03-11",
    "t": "1921-08-23",
    "d": "ingiltere"
   },
   {
    "f": "1921-08-23",
    "t": "1923-10-29",
    "d": "irak-kralligi"
   }
  ],
  "once1281": {
   "gecis": "birlesti",
   "dayanak": [
    {
     "f": "1257-01-01",
     "d": "ilhanli",
     "tur": "edinim",
     "tdv": "tikrit",
     "alinti": "Moğollar’ın İslâm dünyasını istilâları sırasında 655 (1257) yılında Tikrît’i işgal edip katliam ve yağmada bulundular.",
     "not": "'işgal' sahiplik başlangıcı okundu (Hülâgû = İlhanlı); 1149-1190 Begteginli tanıklığı kopuk"
    }
   ]
  }
 },
 {
  "ad": "Vâsıt",
  "s": [
   {
    "f": "1258-01-01",
    "t": "1340-01-01",
    "d": "ilhanli",
    "kaynak": "f 1281-01-01'den geri çekildi — TDV vasit: 'İlhanlılar Irak’ı zaptedince (656/1258) onların hâkimiyetine geçti.' · ZAMAN-Z6-1008"
   },
   {
    "f": "1340-01-01",
    "t": "1431-11-09",
    "d": "celayirli",kaynak:"TDV «Vâsıt»: 826 (1423) Celâyirli hâkimiyeti · Y. Delibalta, Ahbar 5 (2026) s.33-36: Döndü Hatun Vâsıt'ta 1416'ya, ardından Sultan Üveys (1421) ve Sultan Muhammed (1423) · son Celâyirli Sultan Hüseyin 9 Kasım 1431'de Hille'de düştü (ABİ MERKEZ: Hille) · BEYANLI YAKLAŞIKLIK: Vâsıt'ın el değiştirme günü bilinmiyor"},
   {
    "f": "1431-11-09",
    "t": "1469-01-01",
    "d": "karakoyunlu",kaynak:"TDV «Vâsıt»: 826 (1423) Celâyirli hâkimiyeti · Y. Delibalta, Ahbar 5 (2026) s.33-36: Döndü Hatun Vâsıt'ta 1416'ya, ardından Sultan Üveys (1421) ve Sultan Muhammed (1423) · son Celâyirli Sultan Hüseyin 9 Kasım 1431'de Hille'de düştü (ABİ MERKEZ: Hille) · BEYANLI YAKLAŞIKLIK: Vâsıt'ın el değiştirme günü bilinmiyor"},
   {
    "f": "1469-01-01",
    "t": "1508-01-01",
    "d": "akkoyunlu"
   },
   {
    "f": "1508-01-01",
    "t": "1534-12-04",
    "d": "safevi"
   },
   {
    "f": "1623-11-28",
    "t": "1638-12-24",
    "d": "safevi"
   },
   {
    "f": "1917-03-11",
    "t": "1921-08-23",
    "d": "ingiltere"
   },
   {
    "f": "1921-08-23",
    "t": "1923-10-29",
    "d": "irak-kralligi"
   }
  ],
  "once1281": {
   "gecis": "birlesti",
   "dayanak": [
    {
     "f": "1258-01-01",
     "d": "ilhanli",
     "tur": "edinim",
     "tdv": "vasit",
     "alinti": "İlhanlılar Irak’ı zaptedince (656/1258) onların hâkimiyetine geçti."
    }
   ]
  }
 },
 {
  "ad": "Tebriz",
  "s": [
   {
    "f": "1231-01-01",
    "d": "mogol-imparatorlugu",
    "kaynak": "TDV tebriz: '628 (1231) yılında Moğol işgaline uğrayan Tebriz’i Argun Han askerî faaliyetleri için merkez yaptı ve Hülâgû’nun 1256’da gelişiyle Hülâgû Han tahtı diye nitelendirildi; idarî-siyasî merkez oldu.' · 1054/1062 Selçuklu · 1174 İldenizli tanıklıkları kopuk (1225 Celâleddin dönemi bu maddede tarihsiz) · ZAMAN-Z6-1008",
    "t": "1256-01-01",
    "kesinlik": "yil"
   },
   {
    "f": "1256-01-01",
    "t": "1340-01-01",
    "d": "ilhanli",
    "kaynak": "f 1281-01-01'den geri çekildi — TDV tebriz: '628 (1231) yılında Moğol işgaline uğrayan Tebriz’i Argun Han askerî faaliyetleri için merkez yaptı ve Hülâgû’nun 1256’da gelişiyle Hülâgû Han tahtı diye nitelendirildi; idarî-siyasî merkez oldu.' · ZAMAN-Z6-1008"
   },
   {
    "f": "1340-01-01",
    "t": "1386-01-01",
    "d": "celayirli"
   },
   {
    "f": "1386-01-01",
    "t": "1408-04-13",
    "d": "timurlu"
   },
   {
    "f": "1408-04-13",
    "t": "1468-04-01",
    "d": "karakoyunlu",
    "kaynak": "TDV `karakoyunlular`: Serdrûd (Tebriz yakınları) 16 Zilkade 810 / 13 Nisan 1408 — \"Serdrûd zaferi Kara Yûsuf’a Azerbaycan’ı kazandırdı.\" · Iranica JALAYERIDS: 1410'da Tebriz Kara Yûsuf'un elinde · eski 1406-10-21 kaynaksızdı (TEBRIZ-1388-KARAKOYUNLU-1006)"
   },
   {
    "f": "1468-04-01",
    "t": "1501-07-01",
    "d": "akkoyunlu"
   },
   {
    "f": "1501-07-01",
    "t": "1736-03-08",
    "d": "safevi"
   },
   {
    "f": "1736-03-08",
    "t": "1747-06-20",
    "d": "afsar"
   },
   {
    "f": "1747-06-20",
    "t": "1794-01-01",
    "d": "zend"
   },
   {
    "f": "1794-01-01",
    "t": "1923-10-29",
    "d": "kacar"
   }
  ],
  "once1281": {
   "gecis": "birlesti",
   "dayanak": [
    {
     "f": "1231-01-01",
     "d": "mogol-imparatorlugu",
     "tur": "edinim",
     "tdv": "tebriz",
     "alinti": "628 (1231) yılında Moğol işgaline uğrayan Tebriz’i Argun Han askerî faaliyetleri için merkez yaptı ve Hülâgû’nun 1256’da gelişiyle Hülâgû Han tahtı diye nitelendirildi; idarî-siyasî merkez oldu.",
     "not": "1054/1062 Selçuklu · 1174 İldenizli tanıklıkları kopuk (1225 Celâleddin dönemi bu maddede tarihsiz)"
    },
    {
     "f": "1256-01-01",
     "d": "ilhanli",
     "tur": "edinim",
     "tdv": "tebriz",
     "alinti": "628 (1231) yılında Moğol işgaline uğrayan Tebriz’i Argun Han askerî faaliyetleri için merkez yaptı ve Hülâgû’nun 1256’da gelişiyle Hülâgû Han tahtı diye nitelendirildi; idarî-siyasî merkez oldu."
    }
   ]
  }
 },
 {
  "ad": "Merâga",
  "s": [
   {
    "f": "1231-01-01",
    "d": "mogol-imparatorlugu",
    "kaynak": "TDV meraga: 'Şehir 628’de (1231) Moğollar tarafından ikinci defa ele geçirildi ve halkı yine katliama uğratıldı.' · 1054 Selçuklu · 1146 Mesud · 1205-1209 İldenizli tanıklıkları kopuk · ZAMAN-Z6-1008",
    "t": "1256-01-01",
    "kesinlik": "yil"
   },
   {
    "f": "1256-01-01",
    "t": "1340-01-01",
    "d": "ilhanli",
    "kaynak": "f 1281-01-01'den geri çekildi — TDV meraga: 'Şehir 628’de (1231) Moğollar tarafından ikinci defa ele geçirildi ve halkı yine katliama uğratıldı.' · Moğol İmparatorluğu → İlhanlı ARDIL YAPI geçişi: kaynak geçiş günü VERMEZ; ilhanli künyesinin f'si (1256-01-01) devralındı (D205 ③) — kaynaksız gün · ZAMAN-Z6-1008"
   },
   {
    "f": "1340-01-01",
    "t": "1386-01-01",
    "d": "celayirli"
   },
   {
    "f": "1386-01-01",
    "t": "1408-04-13",
    "d": "timurlu"
   },
   {
    "f": "1408-04-13",
    "t": "1468-04-01",
    "d": "karakoyunlu",
    "kaynak": "BÖLGE CÜMLESİ, ŞEHİR TANIKLIĞI DEĞİL (D208): TDV `karakoyunlular` Serdrûd 13 Nisan 1408 — \"Serdrûd zaferi Kara Yûsuf’a Azerbaycan’ı kazandırdı.\" Bu noktayı adıyla tarihleyen kaynak bulunamadı; adım Tebriz zinciriyle tutarlılık için · eski 1406-10-21 kaynaksızdı (TEBRIZ-1388-KARAKOYUNLU-1006)"
   },
   {
    "f": "1468-04-01",
    "t": "1501-07-01",
    "d": "akkoyunlu"
   },
   {
    "f": "1501-07-01",
    "t": "1736-03-08",
    "d": "safevi"
   },
   {
    "f": "1736-03-08",
    "t": "1747-06-20",
    "d": "afsar"
   },
   {
    "f": "1747-06-20",
    "t": "1794-01-01",
    "d": "zend"
   },
   {
    "f": "1794-01-01",
    "t": "1923-10-29",
    "d": "kacar"
   }
  ],
  "once1281": {
   "gecis": "birlesti",
   "dayanak": [
    {
     "f": "1231-01-01",
     "d": "mogol-imparatorlugu",
     "tur": "edinim",
     "tdv": "meraga",
     "alinti": "Şehir 628’de (1231) Moğollar tarafından ikinci defa ele geçirildi ve halkı yine katliama uğratıldı.",
     "not": "1054 Selçuklu · 1146 Mesud · 1205-1209 İldenizli tanıklıkları kopuk"
    },
    {
     "f": "1256-01-01",
     "d": "ilhanli",
     "tur": "edinim",
     "tdv": "meraga",
     "alinti": "Şehir 628’de (1231) Moğollar tarafından ikinci defa ele geçirildi ve halkı yine katliama uğratıldı.",
     "not": "Moğol İmparatorluğu → İlhanlı ARDIL YAPI geçişi: kaynak geçiş günü VERMEZ; ilhanli künyesinin f'si (1256-01-01) devralındı (D205 ③) — kaynaksız gün"
    }
   ]
  }
 },
 {
  "ad": "Isfahan",
  "s": [
   {
    "f": "1235-01-01",
    "d": "mogol-imparatorlugu",
    "kaynak": "TDV isfahan: '1194’te Hârizmşahlar’ın ve 1235-1236’da Moğollar’ın eline geçen İsfahan, İlhanlı devrinde önemli bir gelişme göstermiştir.' · kaynak '1235-1236' ARALIĞI; başı yazıldı. 1051 Selçuklu · 1118 Irak Selçuklu başşehri · 1194 Hârizmşah zinciri VAR ama harizmsah künyesi 1231'de biter, 1231-1235 sahipsiz ⇒ kopuk, YAZILMADI · ZAMAN-Z6-1008",
    "t": "1256-01-01",
    "kesinlik": "yil"
   },
   {
    "f": "1256-01-01",
    "t": "1335-12-01",
    "d": "ilhanli",
    "kaynak": "f 1281-01-01'den geri çekildi — TDV isfahan: '1194’te Hârizmşahlar’ın ve 1235-1236’da Moğollar’ın eline geçen İsfahan, İlhanlı devrinde önemli bir gelişme göstermiştir.' · ardıl yapı; ilhanli künye günü devralındı — kaynaksız gün · ZAMAN-Z6-1008"
   },
   {
    "f": "1335-12-01",
    "t": "1357-01-01",
    "d": "incu"
   },
   {
    "f": "1357-01-01",
    "t": "1387-11-01",
    "d": "muzafferi"
   },
   {
    "f": "1387-11-01",
    "t": "1452-01-01",
    "d": "timurlu"
   },
   {
    "f": "1452-01-01",
    "t": "1469-01-01",
    "d": "karakoyunlu"
   },
   {
    "f": "1469-01-01",
    "t": "1503-01-01",
    "d": "akkoyunlu"
   },
   {
    "f": "1503-01-01",
    "t": "1736-03-08",
    "d": "safevi"
   },
   {
    "f": "1736-03-08",
    "t": "1747-06-20",
    "d": "afsar"
   },
   {
    "f": "1747-06-20",
    "t": "1794-01-01",
    "d": "zend"
   },
   {
    "f": "1794-01-01",
    "t": "1923-10-29",
    "d": "kacar"
   }
  ],
  "once1281": {
   "gecis": "birlesti",
   "dayanak": [
    {
     "f": "1235-01-01",
     "d": "mogol-imparatorlugu",
     "tur": "edinim",
     "tdv": "isfahan",
     "alinti": "1194’te Hârizmşahlar’ın ve 1235-1236’da Moğollar’ın eline geçen İsfahan, İlhanlı devrinde önemli bir gelişme göstermiştir.",
     "not": "kaynak '1235-1236' ARALIĞI; başı yazıldı. 1051 Selçuklu · 1118 Irak Selçuklu başşehri · 1194 Hârizmşah zinciri VAR ama harizmsah künyesi 1231'de biter, 1231-1235 sahipsiz ⇒ kopuk, YAZILMADI"
    },
    {
     "f": "1256-01-01",
     "d": "ilhanli",
     "tur": "edinim",
     "tdv": "isfahan",
     "alinti": "1194’te Hârizmşahlar’ın ve 1235-1236’da Moğollar’ın eline geçen İsfahan, İlhanlı devrinde önemli bir gelişme göstermiştir.",
     "not": "ardıl yapı; ilhanli künye günü devralındı — kaynaksız gün"
    }
   ]
  }
 },
 {
  "ad": "Gence",
  "s": [
   {
    "f": "1235-01-01",
    "d": "mogol-imparatorlugu",
    "kaynak": "TDV gence: 'Bunun hemen ardından yeniden Azerbaycan’a gelen Moğollar 1235’te Gence’yi aldılar ve kendilerine sert bir şekilde direnen şehir halkını kılıçtan geçirdikleri gibi şehri de yakıp yıktılar.' · 1225 Celâleddin teslim aldı (harizmsah künyesi 1231'de biter, 1231-1235 sahipsiz) — 1235 öncesi YAZILMADI · ZAMAN-Z6-1008",
    "t": "1256-01-01",
    "kesinlik": "yil"
   },
   {
    "f": "1256-01-01",
    "t": "1340-01-01",
    "d": "ilhanli",
    "kaynak": "f 1281-01-01'den geri çekildi — TDV gence: 'Bunun hemen ardından yeniden Azerbaycan’a gelen Moğollar 1235’te Gence’yi aldılar ve kendilerine sert bir şekilde direnen şehir halkını kılıçtan geçirdikleri gibi şehri de yakıp yıktılar.' · ardıl yapı; ilhanli künye günü devralındı — kaynaksız gün · ZAMAN-Z6-1008"
   },
   {
    "f": "1340-01-01",
    "t": "1386-01-01",
    "d": "celayirli"
   },
   {
    "f": "1386-01-01",
    "t": "1406-10-21",
    "d": "timurlu",
    "kaynak": "CELAYIRLI-0085 (H-0001): TDV karabag 'İlhanlılar, Timurlu ve Akkoyunlular'ın idaresi altına girdikten sonra' · TDV gence 'Karabağ-Arrân vilâyetinin merkezi' · 1406-10-21 kırılması Aras zaferine (olaylar_ek7 1406-10-15: Kara Yûsuf TİMURLU Ebû Bekir'i yendi) bağlı. Gün komşudan: Berde/Revan/Nahçıvan 1386-01-01 · olaylar_ek5 '788 / 1386' (yıl)."
   },
   {
    "f": "1406-10-21",
    "t": "1468-04-01",
    "d": "karakoyunlu"
   },
   {
    "f": "1468-04-01",
    "t": "1501-07-01",
    "d": "akkoyunlu"
   },
   {
    "f": "1501-07-01",
    "t": "1736-03-08",
    "d": "safevi"
   },
   {
    "f": "1736-03-08",
    "t": "1747-06-20",
    "d": "afsar"
   },
   {
    "f": "1747-06-20",
    "t": "1794-01-01",
    "d": "zend"
   },
   {
    "f": "1794-01-01",
    "t": "1813-10-24",
    "d": "kacar"
   },
   {
    "f": "1813-10-24",
    "t": "1917-03-15",
    "d": "rusya"
   },
   {
    "f": "1917-03-15",
    "t": "1917-11-07",
    "d": "rusya-gecici-hukumet"
   },
   {
    "f": "1917-11-07",
    "t": "1918-05-28",
    "d": "transkafkasya"
   },
   {
    "f": "1918-05-28",
    "t": "1920-04-27",
    "d": "azerbaycan-demokratik-cumhuriyeti"
   },
   {
    "f": "1920-04-27",
    "t": "1923-10-29",
    "d": "sovyet-rusya"
   }
  ],
  "once1281": {
   "gecis": "birlesti",
   "dayanak": [
    {
     "f": "1235-01-01",
     "d": "mogol-imparatorlugu",
     "tur": "edinim",
     "tdv": "gence",
     "alinti": "Bunun hemen ardından yeniden Azerbaycan’a gelen Moğollar 1235’te Gence’yi aldılar ve kendilerine sert bir şekilde direnen şehir halkını kılıçtan geçirdikleri gibi şehri de yakıp yıktılar.",
     "not": "1225 Celâleddin teslim aldı (harizmsah künyesi 1231'de biter, 1231-1235 sahipsiz) — 1235 öncesi YAZILMADI"
    },
    {
     "f": "1256-01-01",
     "d": "ilhanli",
     "tur": "edinim",
     "tdv": "gence",
     "alinti": "Bunun hemen ardından yeniden Azerbaycan’a gelen Moğollar 1235’te Gence’yi aldılar ve kendilerine sert bir şekilde direnen şehir halkını kılıçtan geçirdikleri gibi şehri de yakıp yıktılar.",
     "not": "ardıl yapı; ilhanli künye günü devralındı — kaynaksız gün"
    }
   ]
  }
 },
 {
  "ad": "Herat",
  "s": [
   {
    "f": "1175-01-01",
    "d": "gurlu",
    "kaynak": "TDV herat: 'Herat 571’de (1175-76) Gurlular’ın, 605’te (1208-1209) on üç aylık bir kuşatmadan sonra Hârizmşahlar’ın, 618’de de (1221) Cengiz Han’ın oğlu Tuluy’un eline geçti.' · ZAMAN-Z6-1008",
    "t": "1208-01-01",
    "kesinlik": "yil"
   },
   {
    "f": "1208-01-01",
    "d": "harizmsah",
    "kaynak": "TDV herat: 'Herat 571’de (1175-76) Gurlular’ın, 605’te (1208-1209) on üç aylık bir kuşatmadan sonra Hârizmşahlar’ın, 618’de de (1221) Cengiz Han’ın oğlu Tuluy’un eline geçti.' · ZAMAN-Z6-1008",
    "t": "1221-01-01",
    "kesinlik": "yil"
   },
   {
    "f": "1221-01-01",
    "d": "mogol-imparatorlugu",
    "kaynak": "TDV herat: 'Herat 571’de (1175-76) Gurlular’ın, 605’te (1208-1209) on üç aylık bir kuşatmadan sonra Hârizmşahlar’ın, 618’de de (1221) Cengiz Han’ın oğlu Tuluy’un eline geçti.' · 1244 Kert tayini / 1255 Hülâgû onayı — Kert Moğol'a TÂBİ, sahip değişmez (`v:` önerilmedi) · ZAMAN-Z6-1008",
    "t": "1256-01-01",
    "kesinlik": "yil"
   },
   {
    "f": "1256-01-01",
    "t": "1335-12-01",
    "d": "ilhanli",
    "kaynak": "f 1281-01-01'den geri çekildi — TDV herat: 'Moğollar’ın 642’de (1244) Gur asıllı Şemseddin Kert’i Herat hâkimi olarak tayin etmeleri ve bu durumun 653’te (1255) Hülâgû tarafından da onaylanması üzerine şehirde Kert hânedanı kurulmuş oldu.' · ardıl yapı; ilhanli künye günü devralındı — kaynaksız gün · ZAMAN-Z6-1008"
   },
   {
    "f": "1335-12-01",
    "t": "1381-04-01",
    "d": "kert"
   },
   {
    "f": "1381-04-01",
    "t": "1507-01-01",
    "d": "timurlu"
   },
   {
    "f": "1507-01-01",
    "t": "1510-12-02",
    "d": "buhara"
   },
   {
    "f": "1510-12-02",
    "t": "1736-03-08",
    "d": "safevi"
   },
   {
    "f": "1736-03-08",
    "t": "1747-06-20",
    "d": "afsar"
   },
   {
    "f": "1747-06-20",
    "t": "1826-01-01",
    "d": "afgan-durrani"
   },
   {
    "f": "1826-01-01",
    "t": "1923-10-29",
    "d": "afganistan"
   }
  ],
  "once1281": {
   "gecis": "birlesti",
   "dayanak": [
    {
     "f": "1175-01-01",
     "d": "gurlu",
     "tur": "edinim",
     "tdv": "herat",
     "alinti": "Herat 571’de (1175-76) Gurlular’ın, 605’te (1208-1209) on üç aylık bir kuşatmadan sonra Hârizmşahlar’ın, 618’de de (1221) Cengiz Han’ın oğlu Tuluy’un eline geçti."
    },
    {
     "f": "1208-01-01",
     "d": "harizmsah",
     "tur": "edinim",
     "tdv": "herat",
     "alinti": "Herat 571’de (1175-76) Gurlular’ın, 605’te (1208-1209) on üç aylık bir kuşatmadan sonra Hârizmşahlar’ın, 618’de de (1221) Cengiz Han’ın oğlu Tuluy’un eline geçti."
    },
    {
     "f": "1221-01-01",
     "d": "mogol-imparatorlugu",
     "tur": "edinim",
     "tdv": "herat",
     "alinti": "Herat 571’de (1175-76) Gurlular’ın, 605’te (1208-1209) on üç aylık bir kuşatmadan sonra Hârizmşahlar’ın, 618’de de (1221) Cengiz Han’ın oğlu Tuluy’un eline geçti.",
     "not": "1244 Kert tayini / 1255 Hülâgû onayı — Kert Moğol'a TÂBİ, sahip değişmez (`v:` önerilmedi)"
    },
    {
     "f": "1256-01-01",
     "d": "ilhanli",
     "tur": "edinim",
     "tdv": "herat",
     "alinti": "Moğollar’ın 642’de (1244) Gur asıllı Şemseddin Kert’i Herat hâkimi olarak tayin etmeleri ve bu durumun 653’te (1255) Hülâgû tarafından da onaylanması üzerine şehirde Kert hânedanı kurulmuş oldu.",
     "not": "ardıl yapı; ilhanli künye günü devralındı — kaynaksız gün"
    }
   ]
  }
 },
 {
  "ad": "Serahs",
  "s": [
   {
    "f": "1193-01-01",
    "d": "harizmsah",
    "kaynak": "TDV serahs: '552 (1157) yılında Sultan Sencer’in ölümüyle Büyük Selçuklu Devleti’nin tarihe karışması sonucunda Serahs bir süre Oğuzlar’ın elinde kaldı; ardından bütün Horasan’la birlikte şehir ve çevresine Hârizmşahlar hâkim oldu (1193).' · ZAMAN-Z6-1008",
    "t": "1221-01-01",
    "kesinlik": "yil"
   },
   {
    "f": "1221-01-01",
    "d": "mogol-imparatorlugu",
    "kaynak": "TDV serahs: 'Bütün Horasan şehirleri gibi Serahs da 618’de (1221) Moğol istilâsına mâruz kaldı ve Cengiz Han’ın oğlu Tuluy Han tarafından teslim alındı.' · ZAMAN-Z6-1008",
    "t": "1256-01-01",
    "kesinlik": "yil"
   },
   {
    "f": "1256-01-01",
    "t": "1337-09-09",
    "d": "ilhanli",
    "kaynak": "f 1281-01-01'den geri çekildi — TDV serahs: 'Bütün Horasan şehirleri gibi Serahs da 618’de (1221) Moğol istilâsına mâruz kaldı ve Cengiz Han’ın oğlu Tuluy Han tarafından teslim alındı.' · ardıl yapı; ilhanli künye günü devralındı — kaynaksız gün · ZAMAN-Z6-1008"
   },
   {
    "f": "1337-09-09",
    "t": "1381-01-01",
    "d": "serbedariler"
   },
   {
    "f": "1381-01-01",
    "t": "1507-05-24",
    "d": "timurlu"
   },
   {
    "f": "1507-05-24",
    "t": "1510-12-02",
    "d": "buhara"
   },
   {
    "f": "1510-12-02",
    "t": "1736-03-08",
    "d": "safevi"
   },
   {
    "f": "1736-03-08",
    "t": "1747-06-20",
    "d": "afsar"
   },
   {
    "f": "1747-06-20",
    "t": "1794-01-01",
    "d": "zend"
   },
   {
    "f": "1794-01-01",
    "t": "1923-10-29",
    "d": "kacar"
   }
  ],
  "once1281": {
   "gecis": "birlesti",
   "dayanak": [
    {
     "f": "1193-01-01",
     "d": "harizmsah",
     "tur": "edinim",
     "tdv": "serahs",
     "alinti": "552 (1157) yılında Sultan Sencer’in ölümüyle Büyük Selçuklu Devleti’nin tarihe karışması sonucunda Serahs bir süre Oğuzlar’ın elinde kaldı; ardından bütün Horasan’la birlikte şehir ve çevresine Hârizmşahlar hâkim oldu (1193)."
    },
    {
     "f": "1221-01-01",
     "d": "mogol-imparatorlugu",
     "tur": "edinim",
     "tdv": "serahs",
     "alinti": "Bütün Horasan şehirleri gibi Serahs da 618’de (1221) Moğol istilâsına mâruz kaldı ve Cengiz Han’ın oğlu Tuluy Han tarafından teslim alındı."
    },
    {
     "f": "1256-01-01",
     "d": "ilhanli",
     "tur": "edinim",
     "tdv": "serahs",
     "alinti": "Bütün Horasan şehirleri gibi Serahs da 618’de (1221) Moğol istilâsına mâruz kaldı ve Cengiz Han’ın oğlu Tuluy Han tarafından teslim alındı.",
     "not": "ardıl yapı; ilhanli künye günü devralındı — kaynaksız gün"
    }
   ]
  }
 },
 {
  "ad": "Merv (Mari)",
  "s": [
   {
    "f": "1221-01-01",
    "d": "mogol-imparatorlugu",
    "kaynak": "TDV merv: 'Oğuzlar’ın ardından önce Hârizmşah Alâeddin Tekiş’e isyan eden kardeşi Sultan Şah’ın ve daha sonra kısa bir süre için Gurlular’ın ve tekrar Hârizmşahlar’ın hâkimiyetine giren Merv, Moğol istilâsı sırasında Cengiz Han’ın oğlu Tuluy tarafından yağma ve tahrip edildiği gibi (1221) halkı da kılıçtan geçirildi (Cüveynî, I, 127-132).' · 'istilâ' sahiplik başlangıcı okundu. 1040 Çağrı · 1119 Sencer başşehri · 1141 Atsız · 1153 Oğuz zinciri sonrası tarihsiz (Sultan Şah · Gurlu · Hârizmşah). ⚠️ Nokta modern Mary'de, eski Merv'e 32 km (0930 bulgusu) · ZAMAN-Z6-1008",
    "t": "1256-01-01",
    "kesinlik": "yil"
   },
   {
    "f": "1256-01-01",
    "t": "1337-09-09",
    "d": "ilhanli",
    "kaynak": "f 1281-01-01'den geri çekildi — TDV merv: 'Oğuzlar’ın ardından önce Hârizmşah Alâeddin Tekiş’e isyan eden kardeşi Sultan Şah’ın ve daha sonra kısa bir süre için Gurlular’ın ve tekrar Hârizmşahlar’ın hâkimiyetine giren Merv, Moğol istilâsı sırasında Cengiz Han’ın oğlu Tuluy tarafından yağma ve tahrip edildiği gibi (1221) halkı da kılıçtan geçirildi (Cüveynî, I, 127-132).' · ardıl yapı; ilhanli künye günü devralındı — kaynaksız gün · ZAMAN-Z6-1008"
   },
   {
    "f": "1337-09-09",
    "t": "1381-01-01",
    "d": "serbedariler"
   },
   {
    "f": "1381-01-01",
    "t": "1507-05-24",
    "d": "timurlu"
   },
   {
    "f": "1507-05-24",
    "t": "1510-12-02",
    "d": "buhara"
   },
   {
    "f": "1510-12-02",
    "t": "1736-03-08",
    "d": "safevi"
   },
   {
    "f": "1736-03-08",
    "t": "1785-01-01",
    "d": "afsar"
   },
   {
    "f": "1785-01-01",
    "t": "1860-01-01",
    "d": "buhara"
   },
   {
    "f": "1860-01-01",
    "t": "1884-01-01",
    "d": "turkmen"
   },
   {
    "f": "1884-01-01",
    "t": "1917-03-15",
    "d": "rusya"
   },
   {
    "f": "1917-03-15",
    "t": "1917-11-07",
    "d": "rusya-gecici-hukumet"
   },
   {
    "f": "1917-11-07",
    "t": "1923-10-29",
    "d": "sovyet-rusya"
   }
  ],
  "once1281": {
   "gecis": "birlesti",
   "dayanak": [
    {
     "f": "1221-01-01",
     "d": "mogol-imparatorlugu",
     "tur": "edinim",
     "tdv": "merv",
     "alinti": "Oğuzlar’ın ardından önce Hârizmşah Alâeddin Tekiş’e isyan eden kardeşi Sultan Şah’ın ve daha sonra kısa bir süre için Gurlular’ın ve tekrar Hârizmşahlar’ın hâkimiyetine giren Merv, Moğol istilâsı sırasında Cengiz Han’ın oğlu Tuluy tarafından yağma ve tahrip edildiği gibi (1221) halkı da kılıçtan geçirildi (Cüveynî, I, 127-132).",
     "not": "'istilâ' sahiplik başlangıcı okundu. 1040 Çağrı · 1119 Sencer başşehri · 1141 Atsız · 1153 Oğuz zinciri sonrası tarihsiz (Sultan Şah · Gurlu · Hârizmşah). ⚠️ Nokta modern Mary'de, eski Merv'e 32 km (0930 bulgusu)"
    },
    {
     "f": "1256-01-01",
     "d": "ilhanli",
     "tur": "edinim",
     "tdv": "merv",
     "alinti": "Oğuzlar’ın ardından önce Hârizmşah Alâeddin Tekiş’e isyan eden kardeşi Sultan Şah’ın ve daha sonra kısa bir süre için Gurlular’ın ve tekrar Hârizmşahlar’ın hâkimiyetine giren Merv, Moğol istilâsı sırasında Cengiz Han’ın oğlu Tuluy tarafından yağma ve tahrip edildiği gibi (1221) halkı da kılıçtan geçirildi (Cüveynî, I, 127-132).",
     "not": "ardıl yapı; ilhanli künye günü devralındı — kaynaksız gün"
    }
   ]
  }
 },
 {
  "ad": "Simnân",
  "s": [
   {
    "f": "1221-01-01",
    "d": "mogol-imparatorlugu",
    "kaynak": "TDV simnan: '618’de (1221) kerpiç surlarla çevrili Simnân’a giren Moğollar şehri yağmalayıp tahrip ederek pek çok kişiyi öldürdüler; Yâkūt el-Hamevî, buranın harabe halinde olduğunu söyler ( Muʿcemü’l-büldân , III, 285).' · 'giren … yağmalayıp' sahiplik başlangıcı okundu · ZAMAN-Z6-1008",
    "t": "1256-01-01",
    "kesinlik": "yil"
   },
   {
    "f": "1256-01-01",
    "t": "1335-12-01",
    "d": "ilhanli",
    "kaynak": "f 1281-01-01'den geri çekildi — TDV simnan: '618’de (1221) kerpiç surlarla çevrili Simnân’a giren Moğollar şehri yağmalayıp tahrip ederek pek çok kişiyi öldürdüler; Yâkūt el-Hamevî, buranın harabe halinde olduğunu söyler ( Muʿcemü’l-büldân , III, 285).' · ardıl yapı; ilhanli künye günü devralındı — kaynaksız gün · ZAMAN-Z6-1008"
   },
   {
    "f": "1335-12-01",
    "t": "1337-09-09",
    "d": "ilhanli"
   },
   {
    "f": "1337-09-09",
    "t": "1387-11-01",
    "d": "serbedariler"
   },
   {
    "f": "1387-11-01",
    "t": "1452-01-01",
    "d": "timurlu"
   },
   {
    "f": "1452-01-01",
    "t": "1469-01-01",
    "d": "karakoyunlu"
   },
   {
    "f": "1469-01-01",
    "t": "1503-01-01",
    "d": "akkoyunlu"
   },
   {
    "f": "1503-01-01",
    "t": "1736-03-08",
    "d": "safevi"
   },
   {
    "f": "1736-03-08",
    "t": "1747-06-20",
    "d": "afsar"
   },
   {
    "f": "1747-06-20",
    "t": "1794-01-01",
    "d": "zend"
   },
   {
    "f": "1794-01-01",
    "t": "1923-10-29",
    "d": "kacar"
   }
  ],
  "once1281": {
   "gecis": "birlesti",
   "dayanak": [
    {
     "f": "1221-01-01",
     "d": "mogol-imparatorlugu",
     "tur": "edinim",
     "tdv": "simnan",
     "alinti": "618’de (1221) kerpiç surlarla çevrili Simnân’a giren Moğollar şehri yağmalayıp tahrip ederek pek çok kişiyi öldürdüler; Yâkūt el-Hamevî, buranın harabe halinde olduğunu söyler ( Muʿcemü’l-büldân , III, 285).",
     "not": "'giren … yağmalayıp' sahiplik başlangıcı okundu"
    },
    {
     "f": "1256-01-01",
     "d": "ilhanli",
     "tur": "edinim",
     "tdv": "simnan",
     "alinti": "618’de (1221) kerpiç surlarla çevrili Simnân’a giren Moğollar şehri yağmalayıp tahrip ederek pek çok kişiyi öldürdüler; Yâkūt el-Hamevî, buranın harabe halinde olduğunu söyler ( Muʿcemü’l-büldân , III, 285).",
     "not": "ardıl yapı; ilhanli künye günü devralındı — kaynaksız gün"
    }
   ]
  }
 },
 {
  "ad": "Semerkant",
  "s": [
   {
    "f": "1220-01-01",
    "d": "mogol-imparatorlugu",
    "kaynak": "TDV semerkant: 'Cengiz Han’ın 617’de (1220) Semerkant’ı tahrip etmesinden sonra daha güneyde bugünkü modern Semerkant’ın bulunduğu bölgede yeni bir şehir kurulmuştur.' · 1074/1089 Melikşah hâkimiyeti (Karahanlı tâbiiyeti) kopuk · ZAMAN-Z6-1008",
    "t": "1227-01-01",
    "kesinlik": "yil"
   },
   {
    "f": "1227-01-01",
    "t": "1370-04-09",
    "d": "cagatay",
    "kaynak": "f 1281-01-01'den geri çekildi — TDV semerkant: 'Cengiz Han’ın 617’de (1220) Semerkant’ı tahrip etmesinden sonra daha güneyde bugünkü modern Semerkant’ın bulunduğu bölgede yeni bir şehir kurulmuştur.' · Moğol İmparatorluğu → Çağatay ardıl yapı; cagatay künye günü (1227-01-01) devralındı — kaynaksız gün · ZAMAN-Z6-1008"
   },
   {
    "f": "1370-04-09",
    "t": "1500-01-01",
    "d": "timurlu"
   },
   {
    "f": "1500-01-01",
    "t": "1868-05-14",
    "d": "buhara"
   },
   {
    "f": "1868-05-14",
    "t": "1917-03-15",
    "d": "rusya"
   },
   {
    "f": "1917-03-15",
    "t": "1917-11-07",
    "d": "rusya-gecici-hukumet"
   },
   {
    "f": "1917-11-07",
    "t": "1923-10-29",
    "d": "sovyet-rusya"
   }
  ],
  "once1281": {
   "gecis": "birlesti",
   "dayanak": [
    {
     "f": "1220-01-01",
     "d": "mogol-imparatorlugu",
     "tur": "edinim",
     "tdv": "semerkant",
     "alinti": "Cengiz Han’ın 617’de (1220) Semerkant’ı tahrip etmesinden sonra daha güneyde bugünkü modern Semerkant’ın bulunduğu bölgede yeni bir şehir kurulmuştur.",
     "not": "1074/1089 Melikşah hâkimiyeti (Karahanlı tâbiiyeti) kopuk"
    },
    {
     "f": "1227-01-01",
     "d": "cagatay",
     "tur": "edinim",
     "tdv": "semerkant",
     "alinti": "Cengiz Han’ın 617’de (1220) Semerkant’ı tahrip etmesinden sonra daha güneyde bugünkü modern Semerkant’ın bulunduğu bölgede yeni bir şehir kurulmuştur.",
     "not": "Moğol İmparatorluğu → Çağatay ardıl yapı; cagatay künye günü (1227-01-01) devralındı — kaynaksız gün"
    }
   ]
  }
 },
 {
  "ad": "Taşkent",
  "s": [
   {
    "f": "1220-01-01",
    "d": "mogol-imparatorlugu",
    "kaynak": "TDV taskent: '(XIII.) yüzyılın başlarında Hârizmşahlar’ın eline geçen şehir 1220’de Cengiz Han tarafından istilâ edildi.' · ZAMAN-Z6-1008",
    "t": "1227-01-01",
    "kesinlik": "yil"
   },
   {
    "f": "1227-01-01",
    "t": "1370-04-09",
    "d": "cagatay",
    "kaynak": "f 1281-01-01'den geri çekildi — TDV taskent: '(XIII.) yüzyılın başlarında Hârizmşahlar’ın eline geçen şehir 1220’de Cengiz Han tarafından istilâ edildi.' · ardıl yapı; cagatay künye günü devralındı — kaynaksız gün · ZAMAN-Z6-1008"
   },
   {
    "f": "1370-04-09",
    "t": "1485-01-01",
    "d": "timurlu"
   },
   {
    "f": "1485-01-01",
    "t": "1503-01-01",
    "d": "mogulistan",
    "kaynak": "TDV taskent, BİREBİR: \"Timurlular arasında başlayan taht mücadelesi neticesinde Taşkent ve çevresi Yûnus Han’ın idaresine girdi (890/1485).\" · \"Yûnus Han iki yıl sonra vefat edince yerine oğlu Mahmud Han geçti.\" · \"908’de (1503) Taşkent’i Özbek Şeybânî Han aldı\" · DOGU-SAFEVI-0086 H-0002"
   },
   {
    "f": "1503-01-01",
    "t": "1809-01-01",
    "d": "buhara"
   },
   {
    "f": "1809-01-01",
    "t": "1865-06-17",
    "d": "hokand"
   },
   {
    "f": "1865-06-17",
    "t": "1917-03-15",
    "d": "rusya"
   },
   {
    "f": "1917-03-15",
    "t": "1917-11-07",
    "d": "rusya-gecici-hukumet"
   },
   {
    "f": "1917-11-07",
    "t": "1923-10-29",
    "d": "sovyet-rusya"
   }
  ],
  "once1281": {
   "gecis": "birlesti",
   "dayanak": [
    {
     "f": "1220-01-01",
     "d": "mogol-imparatorlugu",
     "tur": "edinim",
     "tdv": "taskent",
     "alinti": "(XIII.) yüzyılın başlarında Hârizmşahlar’ın eline geçen şehir 1220’de Cengiz Han tarafından istilâ edildi."
    },
    {
     "f": "1227-01-01",
     "d": "cagatay",
     "tur": "edinim",
     "tdv": "taskent",
     "alinti": "(XIII.) yüzyılın başlarında Hârizmşahlar’ın eline geçen şehir 1220’de Cengiz Han tarafından istilâ edildi.",
     "not": "ardıl yapı; cagatay künye günü devralındı — kaynaksız gün"
    }
   ]
  }
 },
 {
  "ad": "Hucend",
  "s": [
   {
    "f": "1219-01-01",
    "d": "mogol-imparatorlugu",
    "kaynak": "TDV hucend: 'Moğol saldırıları esnasında Cengiz Han’ın yolladığı 75.000 kişilik ordu karşısında tutunamayan Hucend Emîri Timur Melik’in kaçması üzerine şehir Moğollar’ın eline geçti (1219).' · ZAMAN-Z6-1008",
    "t": "1227-01-01",
    "kesinlik": "yil"
   },
   {
    "f": "1227-01-01",
    "t": "1370-04-09",
    "d": "cagatay",
    "kaynak": "f 1281-01-01'den geri çekildi — TDV hucend: 'Moğol saldırıları esnasında Cengiz Han’ın yolladığı 75.000 kişilik ordu karşısında tutunamayan Hucend Emîri Timur Melik’in kaçması üzerine şehir Moğollar’ın eline geçti (1219).' · ardıl yapı; cagatay künye günü devralındı — kaynaksız gün · ZAMAN-Z6-1008"
   },
   {
    "f": "1370-04-09",
    "t": "1504-01-01",
    "d": "timurlu",
    "kaynak": "BÖLGE CÜMLESİ, ŞEHİR TANIKLIĞI DEĞİL (D208): TDV fergana, BİREBİR: \"Ömer Şeyh’in oğlu ve halefi Bâbür, Özbek (Şeybânî) Hükümdarı Muhammed Şeybânî Han’la yaptığı birçok savaştan sonra 1504’te bölgeyi Özbekler’e bırakarak Kâbil’e gitti.\" · TDV babur: \"Fergana hâkimiyeti (1494-1504)\" · 1500-01-01 Buhara açılışı kaynaksızdı (Semerkant/Buhara şablonu) · DOGU-SAFEVI-0086 H-0002"
   },
   {
    "f": "1504-01-01",
    "t": "1802-01-01",
    "d": "buhara"
   },
   {
    "f": "1802-01-01",
    "t": "1866-05-24",
    "d": "hokand"
   },
   {
    "f": "1866-05-24",
    "t": "1917-03-15",
    "d": "rusya"
   },
   {
    "f": "1917-03-15",
    "t": "1917-11-07",
    "d": "rusya-gecici-hukumet"
   },
   {
    "f": "1917-11-07",
    "t": "1923-10-29",
    "d": "sovyet-rusya"
   }
  ],
  "once1281": {
   "gecis": "birlesti",
   "dayanak": [
    {
     "f": "1219-01-01",
     "d": "mogol-imparatorlugu",
     "tur": "edinim",
     "tdv": "hucend",
     "alinti": "Moğol saldırıları esnasında Cengiz Han’ın yolladığı 75.000 kişilik ordu karşısında tutunamayan Hucend Emîri Timur Melik’in kaçması üzerine şehir Moğollar’ın eline geçti (1219)."
    },
    {
     "f": "1227-01-01",
     "d": "cagatay",
     "tur": "edinim",
     "tdv": "hucend",
     "alinti": "Moğol saldırıları esnasında Cengiz Han’ın yolladığı 75.000 kişilik ordu karşısında tutunamayan Hucend Emîri Timur Melik’in kaçması üzerine şehir Moğollar’ın eline geçti (1219).",
     "not": "ardıl yapı; cagatay künye günü devralındı — kaynaksız gün"
    }
   ]
  }
 },
 {
  "ad": "Kaşgar",
  "s": [
   {
    "f": "1218-01-01",
    "d": "mogol-imparatorlugu",
    "kaynak": "TDV kasgar: 'Cengiz Han’ın Cebe Noyan kumandasında gönderdiği kuvvetlerin şehri ele geçirmesiyle (1218) birlikte ibadetler serbest bırakıldı.' · 1130 Karahıtay zaptı ('iki yıl sonra' — türetilmiş yıl) ile 1218 arası Küçlüg dönemi tarihsiz · ZAMAN-Z6-1008",
    "t": "1227-01-01",
    "kesinlik": "yil"
   },
   {
    "f": "1227-01-01",
    "t": "1347-01-01",
    "d": "cagatay",
    "kaynak": "f 1281-01-01'den geri çekildi — TDV kasgar: 'Cengiz Han’ın Cebe Noyan kumandasında gönderdiği kuvvetlerin şehri ele geçirmesiyle (1218) birlikte ibadetler serbest bırakıldı.' · ardıl yapı; cagatay künye günü devralındı — kaynaksız gün · ZAMAN-Z6-1008"
   },
   {
    "f": "1347-01-01",
    "t": "1514-01-01",
    "d": "mogulistan"
   },
   {
    "f": "1514-01-01",
    "t": "1705-01-01",
    "d": "yarkent-hanligi"
   },
   {
    "f": "1705-01-01",
    "t": "1759-01-01",
    "d": "cungar"
   },
   {
    "f": "1759-01-01",
    "t": "1864-06-04",
    "d": "qing-hanedani"
   },
   {
    "f": "1864-06-04",
    "t": "1877-12-17",
    "d": "yakub-beg"
   },
   {
    "f": "1877-12-17",
    "t": "1912-02-12",
    "d": "qing-hanedani"
   },
   {
    "f": "1912-02-12",
    "t": "1923-10-29",
    "d": "cin-cumhuriyeti"
   }
  ],
  "once1281": {
   "gecis": "birlesti",
   "dayanak": [
    {
     "f": "1218-01-01",
     "d": "mogol-imparatorlugu",
     "tur": "edinim",
     "tdv": "kasgar",
     "alinti": "Cengiz Han’ın Cebe Noyan kumandasında gönderdiği kuvvetlerin şehri ele geçirmesiyle (1218) birlikte ibadetler serbest bırakıldı.",
     "not": "1130 Karahıtay zaptı ('iki yıl sonra' — türetilmiş yıl) ile 1218 arası Küçlüg dönemi tarihsiz"
    },
    {
     "f": "1227-01-01",
     "d": "cagatay",
     "tur": "edinim",
     "tdv": "kasgar",
     "alinti": "Cengiz Han’ın Cebe Noyan kumandasında gönderdiği kuvvetlerin şehri ele geçirmesiyle (1218) birlikte ibadetler serbest bırakıldı.",
     "not": "ardıl yapı; cagatay künye günü devralındı — kaynaksız gün"
    }
   ]
  }
 },
 {
  "ad": "Belh",
  "s": [
   {
    "f": "1198-01-01",
    "d": "gurlu",
    "kaynak": "TDV belh: 'Muhammed, Karahıtaylar’a bağlı Türk valisi ölünce burayı işgal etti (1198) ve Gurlu Devleti topraklarına kattı.' · 1043 Selçuklu · 1152 Gurlu tanıklıkları kopuk (1152-1198 Karahıtay'a bağlı vali, tarihsiz) · ZAMAN-Z6-1008",
    "t": "1205-01-01",
    "kesinlik": "yil"
   },
   {
    "f": "1205-01-01",
    "d": "harizmsah",
    "kaynak": "TDV belh: 'Daha sonra Belh’i Gurlular’ın düşmanı Hârizmşah Alâeddin aldı (1205) ve vali olarak Türk kumandanı Çağrı’yı (veya Câfer) tayin etti.' · ZAMAN-Z6-1008",
    "t": "1221-01-01",
    "kesinlik": "yil"
   },
   {
    "f": "1221-01-01",
    "d": "mogol-imparatorlugu",
    "kaynak": "TDV belh: '1221’de Cengiz Han’ın yönettiği bir ordu tarafından yerle bir edilip halkı kılıçtan geçirildi ve yaklaşık 100 yıl harabe halinde kaldı.' · 'yaklaşık 100 yıl harabe halinde kaldı' — sahip Moğol, nokta harabe · ZAMAN-Z6-1008",
    "t": "1227-01-01",
    "kesinlik": "yil"
   },
   {
    "f": "1227-01-01",
    "t": "1370-04-09",
    "d": "cagatay",
    "kaynak": "f 1281-01-01'den geri çekildi — TDV belh: '1221’de Cengiz Han’ın yönettiği bir ordu tarafından yerle bir edilip halkı kılıçtan geçirildi ve yaklaşık 100 yıl harabe halinde kaldı.' · ardıl yapı; cagatay künye günü devralındı — kaynaksız gün · ZAMAN-Z6-1008"
   },
   {
    "f": "1370-04-09",
    "t": "1506-01-01",
    "d": "timurlu"
   },
   {
    "f": "1506-01-01",
    "t": "1509-01-01",
    "d": "buhara"
   },
   {
    "f": "1509-01-01",
    "t": "1514-08-23",
    "d": "safevi"
   },
   {
    "f": "1514-08-23",
    "t": "1751-01-01",
    "d": "buhara"
   },
   {
    "f": "1751-01-01",
    "t": "1826-01-01",
    "d": "afgan-durrani"
   },
   {
    "f": "1826-01-01",
    "t": "1841-01-01",
    "d": "buhara"
   },
   {
    "f": "1841-01-01",
    "t": "1923-10-29",
    "d": "afganistan"
   }
  ],
  "once1281": {
   "gecis": "birlesti",
   "dayanak": [
    {
     "f": "1198-01-01",
     "d": "gurlu",
     "tur": "edinim",
     "tdv": "belh",
     "alinti": "Muhammed, Karahıtaylar’a bağlı Türk valisi ölünce burayı işgal etti (1198) ve Gurlu Devleti topraklarına kattı.",
     "not": "1043 Selçuklu · 1152 Gurlu tanıklıkları kopuk (1152-1198 Karahıtay'a bağlı vali, tarihsiz)"
    },
    {
     "f": "1205-01-01",
     "d": "harizmsah",
     "tur": "edinim",
     "tdv": "belh",
     "alinti": "Daha sonra Belh’i Gurlular’ın düşmanı Hârizmşah Alâeddin aldı (1205) ve vali olarak Türk kumandanı Çağrı’yı (veya Câfer) tayin etti."
    },
    {
     "f": "1221-01-01",
     "d": "mogol-imparatorlugu",
     "tur": "edinim",
     "tdv": "belh",
     "alinti": "1221’de Cengiz Han’ın yönettiği bir ordu tarafından yerle bir edilip halkı kılıçtan geçirildi ve yaklaşık 100 yıl harabe halinde kaldı.",
     "not": "'yaklaşık 100 yıl harabe halinde kaldı' — sahip Moğol, nokta harabe"
    },
    {
     "f": "1227-01-01",
     "d": "cagatay",
     "tur": "edinim",
     "tdv": "belh",
     "alinti": "1221’de Cengiz Han’ın yönettiği bir ordu tarafından yerle bir edilip halkı kılıçtan geçirildi ve yaklaşık 100 yıl harabe halinde kaldı.",
     "not": "ardıl yapı; cagatay künye günü devralındı — kaynaksız gün"
    }
   ]
  }
 },
 {
  "ad": "Derbend",
  "s": [
   {
    "f": "1239-01-01",
    "d": "mogol-imparatorlugu",
    "kaynak": "TDV derbend--dagistan: '1222’de ilk Moğol işgalinin ardından 1239’da doğrudan Moğol idaresi altına giren Derbend, XIII.' · 1222 ilk işgal — 'doğrudan idare' 1239 alındı · ZAMAN-Z6-1008",
    "t": "1242-01-01",
    "kesinlik": "yil"
   },
   {
    "f": "1242-01-01",
    "t": "1382-01-01",
    "d": "altinorda",
    "kaynak": "f 1281-01-01'den geri çekildi — TDV derbend--dagistan: '1222’de ilk Moğol işgalinin ardından 1239’da doğrudan Moğol idaresi altına giren Derbend, XIII.' · Moğol İmparatorluğu → Altın Orda ardıl yapı; altinorda künye günü devralındı — kaynaksız gün · ZAMAN-Z6-1008"
   },
   {
    "f": "1382-01-01",
    "t": "1509-01-01",
    "d": "sirvansah"
   },
   {
    "f": "1509-01-01",
    "t": "1722-09-03",
    "d": "safevi"
   },
   {
    "f": "1722-09-03",
    "t": "1735-03-21",
    "d": "rusya"
   },
   {
    "f": "1735-03-21",
    "t": "1736-03-08",
    "d": "safevi"
   },
   {
    "f": "1736-03-08",
    "t": "1747-06-20",
    "d": "afsar"
   },
   {
    "f": "1747-06-20",
    "t": "1794-01-01",
    "d": "zend"
   },
   {
    "f": "1794-01-01",
    "t": "1813-10-24",
    "d": "kacar"
   },
   {
    "f": "1813-10-24",
    "t": "1917-03-15",
    "d": "rusya"
   },
   {
    "f": "1917-03-15",
    "t": "1917-11-07",
    "d": "rusya-gecici-hukumet",
    "kaynak": "ARDIL KÜNYE (§3.5 ③, hayalet): `rusya` künyesi 1917-03-15'te biter, toprak el değiştirmedi, devlet değişti — komşu kayıtların (Kabartay · Vladikavkaz · Tarki) zinciri. 1918-1920 Gürcü/Beyaz/Dağlı dönemleri künyesiz, KODLANMADI (NOKTA-KAFKAS-0077 §6-C 'kapsam dışı'; Dağıstan-K.Kafkas künyesi M-5231 ile açılmayacak) · UYGULA-YERLESIM-0930"
   },
   {
    "f": "1917-11-07",
    "t": "1923-10-29",
    "d": "sovyet-rusya",
    "kaynak": "ARDIL KÜNYE (§3.5 ③, hayalet): `rusya` künyesi 1917-03-15'te biter, toprak el değiştirmedi, devlet değişti — komşu kayıtların (Kabartay · Vladikavkaz · Tarki) zinciri. 1918-1920 Gürcü/Beyaz/Dağlı dönemleri künyesiz, KODLANMADI (NOKTA-KAFKAS-0077 §6-C 'kapsam dışı'; Dağıstan-K.Kafkas künyesi M-5231 ile açılmayacak) · UYGULA-YERLESIM-0930"
   }
  ],
  "once1281": {
   "gecis": "birlesti",
   "dayanak": [
    {
     "f": "1239-01-01",
     "d": "mogol-imparatorlugu",
     "tur": "edinim",
     "tdv": "derbend--dagistan",
     "alinti": "1222’de ilk Moğol işgalinin ardından 1239’da doğrudan Moğol idaresi altına giren Derbend, XIII.",
     "not": "1222 ilk işgal — 'doğrudan idare' 1239 alındı"
    },
    {
     "f": "1242-01-01",
     "d": "altinorda",
     "tur": "edinim",
     "tdv": "derbend--dagistan",
     "alinti": "1222’de ilk Moğol işgalinin ardından 1239’da doğrudan Moğol idaresi altına giren Derbend, XIII.",
     "not": "Moğol İmparatorluğu → Altın Orda ardıl yapı; altinorda künye günü devralındı — kaynaksız gün"
    }
   ]
  }
 },
 {
  "ad": "Girit (Resmo)",
  "s": [
   {
    "f": "1204-08-12",
    "t": "1646-11-13",
    "d": "venedik",
    "kaynak": "f 1281-01-01'den geri çekildi — TDV girit: 'Marki Boniface, imparatorun iznini aldıktan sonra 12 Ağustos 1204’te yapılan bir anlaşma ile Girit’i 100.000 gümüş karşılığında Venedikliler’e bıraktı.' · ⚠️ cümle ADAYI tarihliyor, nokta Resmo (adanın temsilî noktası) — ada bütünü bir siyasî birim olduğu için alındı; 1206-1211 Ceneviz (Pescatore) dönemi bu maddede tarihsiz · ZAMAN-Z6-1008"
   },
   {
    "f": "1913-05-30",
    "t": "1923-10-29",
    "d": "yunanistan"
   }
  ],
  "once1281": {
   "gecis": "birlesti",
   "dayanak": [
    {
     "f": "1204-08-12",
     "d": "venedik",
     "tur": "edinim",
     "tdv": "girit",
     "alinti": "Marki Boniface, imparatorun iznini aldıktan sonra 12 Ağustos 1204’te yapılan bir anlaşma ile Girit’i 100.000 gümüş karşılığında Venedikliler’e bıraktı.",
     "not": "⚠️ cümle ADAYI tarihliyor, nokta Resmo (adanın temsilî noktası) — ada bütünü bir siyasî birim olduğu için alındı; 1206-1211 Ceneviz (Pescatore) dönemi bu maddede tarihsiz"
    }
   ]
  }
 },
 {
  "ad": "Tunus",
  "s": [
   {
    "f": "1229-01-01",
    "t": "1534-09-22",
    "d": "hafsi",
    "kaynak": "f 1281-01-01'den geri çekildi — TDV tunus: 'Muvahhidler Devleti’ndeki bölünme ve ardından ortaya çıkan karışıklıklar sırasında Kābis valiliğine tayin edilen Ebû Zekeriyyâ el-Hafsî, Tunus üzerine yürüdü ve 625 (1228) yılında şehre girip İfrîkıye’nin tamamına hâkim oldu.' · kaynak 625/1228 der; hafsi künyesi 1229-01-01'de başladığından künye günü DEVRALINDI — kaynaksız gün, ve kaynakla 1 yıl FARK (Z3'e: künye 1228'e çekilebilir mi). 1158 Muvahhid · 1184 Benî Gâniye · 'üç yıl sonra' geri alış zinciri künyesiz Benî Gâniye yüzünden kopuk · ZAMAN-Z6-1008"
   },
   {
    "f": "1535-07-21",
    "t": "1569-01-01",
    "d": "hafsi"
   },
   {
    "f": "1573-10-10",
    "t": "1574-09-12",
    "d": "ispanya"
   }
  ],
  "once1281": {
   "gecis": "birlesti",
   "dayanak": [
    {
     "f": "1229-01-01",
     "d": "hafsi",
     "tur": "edinim",
     "tdv": "tunus",
     "alinti": "Muvahhidler Devleti’ndeki bölünme ve ardından ortaya çıkan karışıklıklar sırasında Kābis valiliğine tayin edilen Ebû Zekeriyyâ el-Hafsî, Tunus üzerine yürüdü ve 625 (1228) yılında şehre girip İfrîkıye’nin tamamına hâkim oldu.",
     "not": "kaynak 625/1228 der; hafsi künyesi 1229-01-01'de başladığından künye günü DEVRALINDI — kaynaksız gün, ve kaynakla 1 yıl FARK (Z3'e: künye 1228'e çekilebilir mi). 1158 Muvahhid · 1184 Benî Gâniye · 'üç yıl sonra' geri alış zinciri künyesiz Benî Gâniye yüzünden kopuk"
    }
   ]
  }
 },
 {
  "ad": "Tilimsan",
  "s": [
   {
    "f": "1236-01-01",
    "t": "1337-01-01",
    "d": "zeyyani",
    "kaynak": "f 1281-01-01'den geri çekildi — TDV tilimsan: 'Zeyyân tarafından Abdülvâdîler (Zeyyânîler) hânedanı kuruldu (632/1235).' · kaynak 632/1235 der; zeyyani künyesi 1236-01-01 ⇒ künye günü devralındı, 1 yıl FARK (Z3'e) · TANIK (ediniş günü değil) · ZAMAN-Z6-1008"
   },
   {
    "f": "1337-01-01",
    "t": "1348-01-01",
    "d": "merini",
    "kaynak": "TDV abdulvadiler: '1337'de şehri ele geçirdi' · 'Merînîler'in hâkimiyetinden kurtuldular (1348)' · '1352'de Tilimsân'ın tekrar zaptedilmesi … 1359'da yeniden bağımsızlıklarını' · TDV meriniler '752'de (1351)' — iç ayrışma, ihtiyatlı 1352 · YIL"
   },
   {
    "f": "1348-01-01",
    "t": "1352-01-01",
    "d": "zeyyani",
    "kaynak": "TDV abdulvadiler: '1337'de şehri ele geçirdi' · 'Merînîler'in hâkimiyetinden kurtuldular (1348)' · '1352'de Tilimsân'ın tekrar zaptedilmesi … 1359'da yeniden bağımsızlıklarını' · TDV meriniler '752'de (1351)' — iç ayrışma, ihtiyatlı 1352 · YIL"
   },
   {
    "f": "1352-01-01",
    "t": "1359-01-01",
    "d": "merini",
    "kaynak": "TDV abdulvadiler: '1337'de şehri ele geçirdi' · 'Merînîler'in hâkimiyetinden kurtuldular (1348)' · '1352'de Tilimsân'ın tekrar zaptedilmesi … 1359'da yeniden bağımsızlıklarını' · TDV meriniler '752'de (1351)' — iç ayrışma, ihtiyatlı 1352 · YIL"
   },
   {
    "f": "1359-01-01",
    "t": "1552-01-01",
    "d": "zeyyani",
    "kaynak": "TDV abdulvadiler: '1337'de şehri ele geçirdi' · 'Merînîler'in hâkimiyetinden kurtuldular (1348)' · '1352'de Tilimsân'ın tekrar zaptedilmesi … 1359'da yeniden bağımsızlıklarını' · TDV meriniler '752'de (1351)' — iç ayrışma, ihtiyatlı 1352 · YIL"
   },
   {
    "f": "1830-07-05",
    "t": "1923-10-29",
    "d": "fransa-cumhuriyet"
   }
  ],
  "once1281": {
   "gecis": "birlesti",
   "dayanak": [
    {
     "f": "1236-01-01",
     "d": "zeyyani",
     "tur": "tanik",
     "tdv": "tilimsan",
     "alinti": "Zeyyân tarafından Abdülvâdîler (Zeyyânîler) hânedanı kuruldu (632/1235).",
     "not": "kaynak 632/1235 der; zeyyani künyesi 1236-01-01 ⇒ künye günü devralındı, 1 yıl FARK (Z3'e)"
    }
   ]
  }
 },
 {
  "ad": "Fas (Fez)",
  "s": [
   {
    "f": "1248-01-01",
    "t": "1549-01-01",
    "d": "merini",
    "kaynak": "f 1281-01-01'den geri çekildi — TDV fas: '1210’lardan itibaren Kuzeydoğu Fas’ta küçük çaplı ayaklanmalar gerçekleştiren Zenâte kabilesine mensup Merînîler 1244’te Meknes, 1248’de Fas (şehir), 1255’te Sicilmâse ve 1269’da başşehir Merakeş’i ele geçirerek Muvahhidler’in yerine Merînî Devleti’ni kurdular.' · Muvahhid fethi tarihi bu maddede şehir için verilmez (1147 Merakeş'in alınışıdır) · ZAMAN-Z6-1008"
   },
   {
    "f": "1549-01-01",
    "t": "1659-01-01",
    "d": "sadi"
   },
   {
    "f": "1659-01-01",
    "t": "1923-10-29",
    "d": "fas"
   }
  ],
  "once1281": {
   "gecis": "birlesti",
   "dayanak": [
    {
     "f": "1248-01-01",
     "d": "merini",
     "tur": "edinim",
     "tdv": "fas",
     "alinti": "1210’lardan itibaren Kuzeydoğu Fas’ta küçük çaplı ayaklanmalar gerçekleştiren Zenâte kabilesine mensup Merînîler 1244’te Meknes, 1248’de Fas (şehir), 1255’te Sicilmâse ve 1269’da başşehir Merakeş’i ele geçirerek Muvahhidler’in yerine Merînî Devleti’ni kurdular.",
     "not": "Muvahhid fethi tarihi bu maddede şehir için verilmez (1147 Merakeş'in alınışıdır)"
    }
   ]
  }
 },
 {
  "ad": "Merakeş",
  "s": [
   {
    "f": "1147-03-23",
    "d": "muvahhidler",
    "kaynak": "TDV merakes: 'Murâbıtlar’ın başşehri Merakeş’i, Muvahhidler’in kurucusu İbn Tûmert’in 524’te (1130) başarısızlıkla sonuçlanan kırk günlük muhasarasından on yedi yıl sonra halefi Abdülmü’min on bir ay süren kuşatmayla ele geçirdi (18 Şevval 541 / 23 Mart 1147).' · öncesi Murâbıt başşehri — kuruluş günü bu maddede yok, YAZILMADI · ZAMAN-Z6-1008",
    "t": "1269-01-01",
    "kesinlik": {
     "f": "gun",
     "t": "yil"
    }
   },
   {
    "f": "1269-01-01",
    "t": "1549-01-01",
    "d": "merini",
    "kaynak": "f 1281-01-01'den geri çekildi — TDV fas: '1210’lardan itibaren Kuzeydoğu Fas’ta küçük çaplı ayaklanmalar gerçekleştiren Zenâte kabilesine mensup Merînîler 1244’te Meknes, 1248’de Fas (şehir), 1255’te Sicilmâse ve 1269’da başşehir Merakeş’i ele geçirerek Muvahhidler’in yerine Merînî Devleti’ni kurdular.' · başka maddeden (fas), cümle Merakeş'in alınışını tarihliyor · ZAMAN-Z6-1008"
   },
   {
    "f": "1549-01-01",
    "t": "1659-01-01",
    "d": "sadi"
   },
   {
    "f": "1659-01-01",
    "t": "1923-10-29",
    "d": "fas"
   }
  ],
  "once1281": {
   "gecis": "birlesti",
   "dayanak": [
    {
     "f": "1147-03-23",
     "d": "muvahhidler",
     "tur": "edinim",
     "tdv": "merakes",
     "alinti": "Murâbıtlar’ın başşehri Merakeş’i, Muvahhidler’in kurucusu İbn Tûmert’in 524’te (1130) başarısızlıkla sonuçlanan kırk günlük muhasarasından on yedi yıl sonra halefi Abdülmü’min on bir ay süren kuşatmayla ele geçirdi (18 Şevval 541 / 23 Mart 1147).",
     "not": "öncesi Murâbıt başşehri — kuruluş günü bu maddede yok, YAZILMADI"
    },
    {
     "f": "1269-01-01",
     "d": "merini",
     "tur": "edinim",
     "tdv": "fas",
     "alinti": "1210’lardan itibaren Kuzeydoğu Fas’ta küçük çaplı ayaklanmalar gerçekleştiren Zenâte kabilesine mensup Merînîler 1244’te Meknes, 1248’de Fas (şehir), 1255’te Sicilmâse ve 1269’da başşehir Merakeş’i ele geçirerek Muvahhidler’in yerine Merînî Devleti’ni kurdular.",
     "not": "başka maddeden (fas), cümle Merakeş'in alınışını tarihliyor"
    }
   ]
  }
 },
 {
  "ad": "Rabat",
  "s": [
   {
    "f": "1150-01-01",
    "d": "muvahhidler",
    "kaynak": "TDV rabat: 'Muvahhidler’in ilk hükümdarı Abdülmü’min el-Kûmî, 545 (1150) yılında Endülüs’teki fetihler için askerî bir üs olarak kullanılmak üzere ribâtın bulunduğu yerde bir ordugâh kurulmasını emretti.' · Muvahhid ordugâhı = şehrin Muvahhid kuruluşu; 'asıl kuruluş' Ebû Yûsuf el-Mansûr (1184-1199) aralığı · TANIK (ediniş günü değil) · ZAMAN-Z6-1008",
    "t": "1251-01-01",
    "kesinlik": "yil"
   },
   {
    "f": "1251-01-01",
    "t": "1549-01-01",
    "d": "merini",
    "kaynak": "f 1281-01-01'den geri çekildi — TDV rabat: 'Abdülhak 649’da (1251) Rabat ve Selâ’yı ele geçirdi (Selâvî, III, 17).' · ZAMAN-Z6-1008"
   },
   {
    "f": "1549-01-01",
    "t": "1659-01-01",
    "d": "sadi"
   },
   {
    "f": "1659-01-01",
    "t": "1923-10-29",
    "d": "fas"
   }
  ],
  "once1281": {
   "gecis": "birlesti",
   "dayanak": [
    {
     "f": "1150-01-01",
     "d": "muvahhidler",
     "tur": "tanik",
     "tdv": "rabat",
     "alinti": "Muvahhidler’in ilk hükümdarı Abdülmü’min el-Kûmî, 545 (1150) yılında Endülüs’teki fetihler için askerî bir üs olarak kullanılmak üzere ribâtın bulunduğu yerde bir ordugâh kurulmasını emretti.",
     "not": "Muvahhid ordugâhı = şehrin Muvahhid kuruluşu; 'asıl kuruluş' Ebû Yûsuf el-Mansûr (1184-1199) aralığı"
    },
    {
     "f": "1251-01-01",
     "d": "merini",
     "tur": "edinim",
     "tdv": "rabat",
     "alinti": "Abdülhak 649’da (1251) Rabat ve Selâ’yı ele geçirdi (Selâvî, III, 17)."
    }
   ]
  }
 },
 {
  "ad": "Tanca",
  "s": [
   {
    "f": "1273-01-01",
    "t": "1471-08-28",
    "d": "merini",
    "kaynak": "f 1281-01-01'den geri çekildi — TDV tanca: 'Daha sonra Merînî Sultanı Ebû Yûsuf Ya‘kūb el-Mansûr üç aylık bir kuşatmanın ardından şehri zaptetti (672/1273-74).' · 1077 Murâbıt · 1147 Muvahhid zinciri VAR ama muvahhidler künyesi 1269'da biter, 1269-1273 sahibi tarihsiz ⇒ kopuk, YAZILMADI · ZAMAN-Z6-1008"
   },
   {
    "f": "1471-08-28",
    "t": "1662-01-30",
    "d": "portekiz",
    "enklav": true
   },
   {
    "f": "1662-01-30",
    "t": "1684-01-01",
    "d": "ingiltere",
    "enklav": true
   },
   {
    "f": "1684-01-01",
    "t": "1923-10-29",
    "d": "fas"
   }
  ],
  "once1281": {
   "gecis": "birlesti",
   "dayanak": [
    {
     "f": "1273-01-01",
     "d": "merini",
     "tur": "edinim",
     "tdv": "tanca",
     "alinti": "Daha sonra Merînî Sultanı Ebû Yûsuf Ya‘kūb el-Mansûr üç aylık bir kuşatmanın ardından şehri zaptetti (672/1273-74).",
     "not": "1077 Murâbıt · 1147 Muvahhid zinciri VAR ama muvahhidler künyesi 1269'da biter, 1269-1273 sahibi tarihsiz ⇒ kopuk, YAZILMADI"
    }
   ]
  }
 },
 {
  "ad": "Sebte (Ceuta)",
  "s": [
   {
    "f": "1273-01-01",
    "t": "1415-01-01",
    "d": "merini",
    "kaynak": "f 1281-01-01'den geri çekildi — TDV sebte: 'Bu sırada Mağrib’in liman ve tersane şehirleri Tanca ile Sebte’yi almaya karar veren Merînî Sultanı Ebû Yûsuf Ya‘kūb, 672’de (1273-74) Sebte’yi ele geçirdi.' · 1084 Murâbıt · 1148 Muvahhid · 1232 İbn Hûd · 1234 Yâneştî · 1242 Hafsî nüfuzu — 1232 sonrası künyesiz yerel yönetim ⇒ kopuk · ZAMAN-Z6-1008"
   },
   {
    "f": "1415-01-01",
    "t": "1581-04-16",
    "d": "portekiz",
    "enklav": true
   },
   {
    "f": "1581-04-16",
    "t": "1923-10-29",
    "d": "ispanya",
    "enklav": true
   }
  ],
  "once1281": {
   "gecis": "birlesti",
   "dayanak": [
    {
     "f": "1273-01-01",
     "d": "merini",
     "tur": "edinim",
     "tdv": "sebte",
     "alinti": "Bu sırada Mağrib’in liman ve tersane şehirleri Tanca ile Sebte’yi almaya karar veren Merînî Sultanı Ebû Yûsuf Ya‘kūb, 672’de (1273-74) Sebte’yi ele geçirdi.",
     "not": "1084 Murâbıt · 1148 Muvahhid · 1232 İbn Hûd · 1234 Yâneştî · 1242 Hafsî nüfuzu — 1232 sonrası künyesiz yerel yönetim ⇒ kopuk"
    }
   ]
  }
 },
 {
  "ad": "Sicilmâse (Tâfilelt)",
  "s": [
   {
    "f": "1274-01-01",
    "t": "1549-01-01",
    "d": "merini",
    "kaynak": "f 1281-01-01'den geri çekildi — TDV sicilmase: 'Bu dönemde Merînîler’le Muvahhidler arasındaki çatışmalara sahne olan ve bir ara Abdülvâdîler’in eline geçen şehir 673 (1274-75) yılında kesin biçimde Merînî hâkimiyeti altına girdi.' · TDV fas 1255'te Merînî der, sicilmase 'bir ara Abdülvâdîler’in eline geçen' arayı tarihsiz bırakır — 'kesin' tarih alındı. 1053 Murâbıt kopuk · ZAMAN-Z6-1008"
   },
   {
    "f": "1549-01-01",
    "t": "1659-01-01",
    "d": "sadi"
   },
   {
    "f": "1659-01-01",
    "t": "1923-10-29",
    "d": "fas"
   }
  ],
  "once1281": {
   "gecis": "birlesti",
   "dayanak": [
    {
     "f": "1274-01-01",
     "d": "merini",
     "tur": "edinim",
     "tdv": "sicilmase",
     "alinti": "Bu dönemde Merînîler’le Muvahhidler arasındaki çatışmalara sahne olan ve bir ara Abdülvâdîler’in eline geçen şehir 673 (1274-75) yılında kesin biçimde Merînî hâkimiyeti altına girdi.",
     "not": "TDV fas 1255'te Merînî der, sicilmase 'bir ara Abdülvâdîler’in eline geçen' arayı tarihsiz bırakır — 'kesin' tarih alındı. 1053 Murâbıt kopuk"
    }
   ]
  }
 },
 {
  "ad": "Delhi",
  "s": [
   {
    "f": "1192-01-01",
    "d": "gurlu",
    "kaynak": "TDV delhi: 'Buna rağmen Kutbüddin Aybeg şehri ele geçirmeye muvaffak oldu ve 1192’de burada Kuvvetü’l-İslâm Mescidi’ni yaptırdı.' · Aybeg 1192'de Gurlu Muizzüddin'in kumandanıdır · ZAMAN-Z6-1008",
    "t": "1206-01-01",
    "kesinlik": "yil"
   },
   {
    "f": "1206-01-01",
    "t": "1398-12-17",
    "d": "delhi-sultanligi",
    "kaynak": "f 1281-01-01'den geri çekildi — TDV delhi: 'Buna rağmen Kutbüddin Aybeg şehri ele geçirmeye muvaffak oldu ve 1192’de burada Kuvvetü’l-İslâm Mescidi’ni yaptırdı.' · Gurlu → Delhi Sultanlığı ARDIL YAPI (Aybeg'in bağımsızlığı); geçiş günü kaynakta yok, delhi-sultanligi künye günü devralındı — kaynaksız gün · ZAMAN-Z6-1008"
   },
   {
    "f": "1398-12-17",
    "t": "1399-01-01",
    "d": "timurlu",
    "enklav": true
   },
   {
    "f": "1399-01-01",
    "t": "1526-04-21",
    "d": "delhi-sultanligi"
   },
   {
    "f": "1526-04-21",
    "t": "1540-05-17",
    "d": "babur-imparatorlugu"
   },
   {
    "f": "1540-05-17",
    "t": "1555-07-23",
    "d": "sur-hanedani"
   },
   {
    "f": "1555-07-23",
    "t": "1788-01-01",
    "d": "babur-imparatorlugu"
   },
   {
    "f": "1788-01-01",
    "t": "1803-09-11",
    "d": "maratha"
   },
   {
    "f": "1803-09-11",
    "t": "1923-10-29",
    "d": "ingiliz-hindistani"
   }
  ],
  "once1281": {
   "gecis": "birlesti",
   "dayanak": [
    {
     "f": "1192-01-01",
     "d": "gurlu",
     "tur": "edinim",
     "tdv": "delhi",
     "alinti": "Buna rağmen Kutbüddin Aybeg şehri ele geçirmeye muvaffak oldu ve 1192’de burada Kuvvetü’l-İslâm Mescidi’ni yaptırdı.",
     "not": "Aybeg 1192'de Gurlu Muizzüddin'in kumandanıdır"
    },
    {
     "f": "1206-01-01",
     "d": "delhi-sultanligi",
     "tur": "edinim",
     "tdv": "delhi",
     "alinti": "Buna rağmen Kutbüddin Aybeg şehri ele geçirmeye muvaffak oldu ve 1192’de burada Kuvvetü’l-İslâm Mescidi’ni yaptırdı.",
     "not": "Gurlu → Delhi Sultanlığı ARDIL YAPI (Aybeg'in bağımsızlığı); geçiş günü kaynakta yok, delhi-sultanligi künye günü devralındı — kaynaksız gün"
    }
   ]
  }
 },
 {
  "ad": "Koil (Aligarh)",
  "s": [
   {
    "f": "1194-01-01",
    "d": "gurlu",
    "kaynak": "TDV aligarh: 'yüzyılın sonlarına doğru Hind-İslâm Devleti’nin ilk hükümdarı Kutbüddin Aybeg tarafından fethedilmiştir (1194).' · 'Hind-İslâm Devleti’nin ilk hükümdarı' sıfatı sonradandır; 1194'te Aybeg Gurlu kumandanı · ZAMAN-Z6-1008",
    "t": "1206-01-01",
    "kesinlik": "yil"
   },
   {
    "f": "1206-01-01",
    "t": "1526-04-21",
    "d": "delhi-sultanligi",
    "kaynak": "f 1281-01-01'den geri çekildi — TDV aligarh: 'yüzyılın sonlarına doğru Hind-İslâm Devleti’nin ilk hükümdarı Kutbüddin Aybeg tarafından fethedilmiştir (1194).' · ardıl yapı; künye günü devralındı — kaynaksız gün · ZAMAN-Z6-1008"
   },
   {
    "f": "1526-04-21",
    "t": "1540-05-17",
    "d": "babur-imparatorlugu"
   },
   {
    "f": "1540-05-17",
    "t": "1555-07-23",
    "d": "sur-hanedani"
   },
   {
    "f": "1555-07-23",
    "t": "1784-01-01",
    "d": "babur-imparatorlugu"
   },
   {
    "f": "1784-01-01",
    "t": "1803-09-04",
    "d": "maratha"
   },
   {
    "f": "1803-09-04",
    "t": "1923-10-29",
    "d": "ingiliz-hindistani"
   }
  ],
  "once1281": {
   "gecis": "birlesti",
   "dayanak": [
    {
     "f": "1194-01-01",
     "d": "gurlu",
     "tur": "edinim",
     "tdv": "aligarh",
     "alinti": "yüzyılın sonlarına doğru Hind-İslâm Devleti’nin ilk hükümdarı Kutbüddin Aybeg tarafından fethedilmiştir (1194).",
     "not": "'Hind-İslâm Devleti’nin ilk hükümdarı' sıfatı sonradandır; 1194'te Aybeg Gurlu kumandanı"
    },
    {
     "f": "1206-01-01",
     "d": "delhi-sultanligi",
     "tur": "edinim",
     "tdv": "aligarh",
     "alinti": "yüzyılın sonlarına doğru Hind-İslâm Devleti’nin ilk hükümdarı Kutbüddin Aybeg tarafından fethedilmiştir (1194).",
     "not": "ardıl yapı; künye günü devralındı — kaynaksız gün"
    }
   ]
  }
 },
 {
  "ad": "Ecmîr (Ajmer)",
  "s": [
   {
    "f": "1192-01-01",
    "d": "gurlu",
    "kaynak": "TDV ecmir: 'Şehir 1192’de Muhammed Gūrî tarafından fethedilerek İslâm hâkimiyeti altına alındı.' · fetihten sonra yönetime sultana bağlı Hindu raca getirildi (tâbi, `v:` önerilmedi) · ZAMAN-Z6-1008",
    "t": "1206-01-01",
    "kesinlik": "yil"
   },
   {
    "f": "1206-01-01",
    "t": "1365-01-01",
    "d": "delhi-sultanligi",
    "kaynak": "f 1281-01-01'den geri çekildi — TDV ecmir: 'Önceleri yöneticiliğe sultana bağlı kalmak şartıyla son racanın oğlu getirildiyse de bu Hindu hânedanın sık sık isyana kalkışması yüzünden Delhi Sultanlığı’nın kurucusu Kutbüddin Aybeg (1206-1210) tarafından yönetim onlardan alınarak kumandan Seyyid Hüseyin’e (ö.' · Aybeg'in saltanatı 1206'da başlar; künye günü ile aynı — saltanat aralığının başı, kesin gün değil · ZAMAN-Z6-1008"
   },
   {
    "f": "1365-01-01",
    "t": "1559-01-01",
    "d": "racput"
   },
   {
    "f": "1559-01-01",
    "t": "1756-01-01",
    "d": "babur-imparatorlugu"
   },
   {
    "f": "1756-01-01",
    "t": "1818-06-25",
    "d": "maratha"
   },
   {
    "f": "1818-06-25",
    "t": "1923-10-29",
    "d": "ingiliz-hindistani"
   }
  ],
  "once1281": {
   "gecis": "birlesti",
   "dayanak": [
    {
     "f": "1192-01-01",
     "d": "gurlu",
     "tur": "edinim",
     "tdv": "ecmir",
     "alinti": "Şehir 1192’de Muhammed Gūrî tarafından fethedilerek İslâm hâkimiyeti altına alındı.",
     "not": "fetihten sonra yönetime sultana bağlı Hindu raca getirildi (tâbi, `v:` önerilmedi)"
    },
    {
     "f": "1206-01-01",
     "d": "delhi-sultanligi",
     "tur": "edinim",
     "tdv": "ecmir",
     "alinti": "Önceleri yöneticiliğe sultana bağlı kalmak şartıyla son racanın oğlu getirildiyse de bu Hindu hânedanın sık sık isyana kalkışması yüzünden Delhi Sultanlığı’nın kurucusu Kutbüddin Aybeg (1206-1210) tarafından yönetim onlardan alınarak kumandan Seyyid Hüseyin’e (ö.",
     "not": "Aybeg'in saltanatı 1206'da başlar; künye günü ile aynı — saltanat aralığının başı, kesin gün değil"
    }
   ]
  }
 },
 {
  "ad": "Lahor",
  "s": [
   {
    "f": "1013-01-01",
    "d": "gazneli",
    "kaynak": "TDV lahor: 'Şehir 991’den sonra Hindûşâhîler’in, 1013-1014’te Gazneli Mahmud’un eline geçti.' · kaynak '1013-1014' ARALIĞI; başı yazıldı · ZAMAN-Z6-1008",
    "t": "1186-01-01",
    "kesinlik": "yil"
   },
   {
    "f": "1186-01-01",
    "d": "gurlu",
    "kaynak": "TDV lahor: '582’de (1186) Gur Sultanı Muizzüddin Muhammed Lahor’a hâkim oldu.' · ZAMAN-Z6-1008",
    "t": "1206-01-01",
    "kesinlik": "yil"
   },
   {
    "f": "1206-01-01",
    "t": "1526-04-21",
    "d": "delhi-sultanligi",
    "kaynak": "f 1281-01-01'den geri çekildi — TDV lahor: '582’de (1186) Gur Sultanı Muizzüddin Muhammed Lahor’a hâkim oldu.' · ardıl yapı; künye günü devralındı — kaynaksız gün. 1241 Moğol yağması bu maddede yok · ZAMAN-Z6-1008"
   },
   {
    "f": "1526-04-21",
    "t": "1540-05-17",
    "d": "babur-imparatorlugu"
   },
   {
    "f": "1540-05-17",
    "t": "1555-07-23",
    "d": "sur-hanedani"
   },
   {
    "f": "1555-07-23",
    "t": "1752-04-01",
    "d": "babur-imparatorlugu"
   },
   {
    "f": "1752-04-01",
    "t": "1765-04-16",
    "d": "afgan-durrani"
   },
   {
    "f": "1765-04-16",
    "t": "1849-03-29",
    "d": "sih-imparatorlugu"
   },
   {
    "f": "1849-03-29",
    "t": "1923-10-29",
    "d": "ingiliz-hindistani"
   }
  ],
  "once1281": {
   "gecis": "birlesti",
   "dayanak": [
    {
     "f": "1013-01-01",
     "d": "gazneli",
     "tur": "edinim",
     "tdv": "lahor",
     "alinti": "Şehir 991’den sonra Hindûşâhîler’in, 1013-1014’te Gazneli Mahmud’un eline geçti.",
     "not": "kaynak '1013-1014' ARALIĞI; başı yazıldı"
    },
    {
     "f": "1186-01-01",
     "d": "gurlu",
     "tur": "edinim",
     "tdv": "lahor",
     "alinti": "582’de (1186) Gur Sultanı Muizzüddin Muhammed Lahor’a hâkim oldu."
    },
    {
     "f": "1206-01-01",
     "d": "delhi-sultanligi",
     "tur": "edinim",
     "tdv": "lahor",
     "alinti": "582’de (1186) Gur Sultanı Muizzüddin Muhammed Lahor’a hâkim oldu.",
     "not": "ardıl yapı; künye günü devralındı — kaynaksız gün. 1241 Moğol yağması bu maddede yok"
    }
   ]
  }
 }
];
