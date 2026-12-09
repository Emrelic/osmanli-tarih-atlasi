// data/savaslar_alman.js — Almanya-S1 (1209) · Alman/Prusya merkezli savaş ve muharebe kayıtları
// Ad alanı dosya adından: window.SAVASLAR_ALMAN. Şema = data/savaslar.js SAVASLAR.
// Her kaydın günü/tarafı/sonucu `kaynak:` alanındaki sayfadan OKUNMUŞTUR (WebFetch ile açıldı, 9 Aralık 2026).
// `sonuc:` alanı SAVASLAR'da Osmanlı bakışıdır; bu kayıtlarda Osmanlı taraf değildir ⇒ "belirsiz".
//   Açık galip yalnız kaynakta açıkça yazıyorsa `galip:` verilir.
// lat/lon muharebe yeri yaklaşık koordinattır (kaynaktan okunmadı; harita işareti içindir).
// Okunmayan alanlar (açılamayan/okunmayan kaynak) yazılmadı; ic_not'ta "okunmadı" diye beyan edildi.
// Takvim: kaynaklar günleri olduğu gibi verir (bkz. Tannenberg ic_not); çevirme yapılmadı.

window.SAVASLAR_ALMAN = [

{ t:"1757-12-05", tur:"meydan", ad:"Leuthen Muharebesi", taraf_metin:"Prusya – Habsburg Avusturya",
  sonuc:"belirsiz", seri:"alman", lat:51.12, lon:16.87, taraf:["prusya","habsburg"], galip:"prusya",
  kaynak:"GHDI (germanhistorydocs.org), \"Commemorative Reproduction of the Battle of Leuthen on December 5, 1757 (1758)\": \"The Battle of Leuthen (December 5, 1757)\"; Friedrich \"a much larger Austrian army under the command of Charles of Lorraine\" yendi; \"the victory was narrow and costly\".",
  ic_not:"Kuvvet ve kayıp rakamı bu sayfada yok; yazılmadı. Rossbach (1757-11-05) kaynakta okunmadığı için bu pakette YOKTUR." },

{ t:"1806-10-14", tur:"meydan", ad:"Jena-Auerstedt Muharebeleri", taraf_metin:"Fransa (Napolyon) – Prusya",
  sonuc:"belirsiz", seri:"alman", lat:50.93, lon:11.58, taraf:["fransa-cumhuriyet","prusya"], galip:"fransa-cumhuriyet",
  kaynak:"GHDI, \"Die Schlacht bei Jena am 14. Oktober 1806\": Jena ve Auerstedt birlikte \"mit einer vernichtenden Niederlage der preußischen Streitkräfte\" sonuçlandı; Napolyon Berlin'e girdi, Tilsit (1807) Prusya topraklarını yaklaşık yarıya indirdi.",
  ic_not:"Gün (14 Ekim 1806) GHDI başlığından. Kuvvet/kayıp rakamı sayfada yok; yazılmadı. Saksonya'nın tarafı bu sayfada okunmadığı için taraf:'ta yok." },

{ t:"1813-10-16", bitis:"1813-10-19", tur:"meydan", ad:"Leipzig (Milletler) Muharebesi", taraf_metin:"Müttefikler (Rusya, Avusturya, Prusya, İsveç) – Napolyon ve Ren Konfederasyonu askerleri",
  sonuc:"belirsiz", seri:"alman", lat:51.34, lon:12.37, taraf:["fransa-cumhuriyet","rusya","habsburg","prusya","isvec"],
  kaynak:"DHM LeMO Rückblick \"Völkerschlacht bei Leipzig\" (dhm.de/lemo/rueckblick/voelkerschlacht-bei-leipzig.html): \"16.–19. Oktober 1813\"; Sieg der Verbündeten; Sachsen ve Württemberg birlikleri savaş sırasında taraf değiştirdi; 16 Ekim'de başladı, 17 Ekim dinlenme, 18'inde Napolyon Leipzig surlarına itildi, 19'unda şehre saldırı.",
  ic_not:"Müttefik zaferi kaynakta yazılı; birden çok galip taraf olduğundan galip: alanı verilmedi. Sayfadaki rakamlar (müttefik ~360.000, Napolyon ~200.000; toplam kayıp 90.000'in üzerinde) beyan olarak okundu ama kayda konmadı. Saksonya içinde taraf değiştirdiği için taraf:'a yazılmadı." },

{ t:"1866-07-03", tur:"meydan", ad:"Königgrätz (Sadowa) Muharebesi", taraf_metin:"Prusya – Avusturya ve Saksonya",
  sonuc:"belirsiz", seri:"alman", lat:50.20, lon:15.62, taraf:["prusya","habsburg","saksonya"], galip:"prusya",
  kaynak:"DHM LeMO Rückblick \"Die Schlacht bei Königgrätz 1866\" (dhm.de/lemo/rueckblick/die-schlacht-bei-koeniggraetz-1866.html): \"am 3. Juli 1866, besiegten preußische Truppen die Armeen Österreichs und Sachsens in der Schlacht bei Königgrätz\".",
  ic_not:"Sayfa kuvvet/kayıp rakamı vermiyor; yazılmadı. Aynı sayfa Hannover'in Langensalza'dan (27 Haziran 1866) sonra elendiğini söylüyor; Langensalza ayrı kayıt olarak OKUNMADI." },

{ t:"1870-09-01", bitis:"1870-09-02", tur:"meydan", ad:"Sedan Muharebesi", taraf_metin:"Prusya ve Alman devletleri – Fransa",
  sonuc:"belirsiz", seri:"alman", lat:49.70, lon:4.94, taraf:["prusya","fransa-cumhuriyet"], galip:"prusya",
  kaynak:"DHM LeMO Rückblick \"Die Schlacht bei Sedan 1870\" (dhm.de/lemo/rueckblick/die-schlacht-bei-sedan-1870.html): \"Die Schlacht bei Sedan fand am 1./2. September 1870 statt\"; Fransız ordusu teslim oldu, III. Napolyon esir alındı (2 Eylül 1870); \"Über 200.000\" Alman askeri yaklaşık 130.000 Fransızı kuşattı; iki tarafın toplam kaybı yaklaşık 26.000 ölü ve yaralı; yaklaşık 100.000 Fransız esir.",
  ic_not:"Gün çifti 1./2. Eylül sayfadan. Fransa 1870'te İkinci İmparatorluktur; devletler.js'te 'fransa-cumhuriyet' künyesi 1792 sonrası Cumhuriyet/İmparatorluk/Restorasyon'u kapsar (id yalnız bu künyeye bağlandı). Gravelotte-St. Privat (1870-08-18) kaynakta okunmadı; yazılmadı." },

{ t:"1914-08-26", bitis:"1914-08-31", tur:"meydan", ad:"Tannenberg Muharebesi", taraf_metin:"Almanya (8. Ordu) – Rusya (Narev/2. Ordu)",
  sonuc:"belirsiz", seri:"alman", lat:53.48, lon:20.12, taraf:["almanya","rusya"], galip:"almanya",
  kaynak:"DHM LeMO Kriegsverlauf \"Tannenberg 1914\" (dhm.de/lemo/kapitel/erster-weltkrieg/kriegsverlauf/tannenberg-1914): \"Den deutschen Truppen gelang zwischen dem 26. und 31. August 1914 die Einkreisung der Narew-Armee\"; \"Ende August 1914 schlug die 8. Armee die an Kopfzahl überlegene russische Narew-Armee\"; \"gerieten über 90.000 feindliche Soldaten in Gefangenschaft\".",
  ic_not:"Gün aralığı LeMO'dandır (26-31 Ağustos; başka kaynaklar 23-30 Ağustos der — aralık okunmadı/teyit edilmedi, bu yüzden LeMO aralığı yazıldı). Rus Jülyen/Gregoryen: LeMO bir takvim belirtmiyor, günler Batı (Gregoryen) kaydıdır; Rus kaynak günleri 13 gün geridir, bu kayıtta kullanılmadı." },

{ t:"1916-02-21", tur:"meydan", ad:"Verdun Muharebesi", taraf_metin:"Almanya – Fransa",
  sonuc:"belirsiz", seri:"alman", lat:49.16, lon:5.38, taraf:["almanya","fransa-cumhuriyet"],
  kaynak:"DHM LeMO Kriegsverlauf \"Verdun 1916\" (dhm.de/lemo/kapitel/erster-weltkrieg/kriegsverlauf/verdun-1916): \"Der Angriff begann am 21. Februar 1916\"; \"Im Dezember 1916 beendeten aber auch die Franzosen erfolglos ihre Angriffe bei Verdun\"; \"Bis Dezember 1916 konnte keine Seite siegen\"; \"Je etwa 250.000 deutsche und französische Männer starben\".",
  ic_not:"Başlangıç günü sayfadan; bitiş yalnız 'Aralık 1916' okundu, 18 Aralık günü yalnız arama özetinde gördüğümüz bir iddia olduğundan bitis: YAZILMADI. Sayfa kendi içinde süreyi 'yarım yıl' ve 'dört ay' diye farklı verir." },

{ t:"1916-05-31", tur:"deniz", ad:"Skagerrak (Jutland) Deniz Muharebesi", taraf_metin:"Almanya (Hochseeflotte) – Britanya (Home Fleet)",
  sonuc:"belirsiz", seri:"alman", lat:56.70, lon:5.90, taraf:["almanya","ingiltere"],
  kaynak:"DHM LeMO Kriegsverlauf \"Seeschlacht im Skagerrak 1916\" (dhm.de/lemo/kapitel/erster-weltkrieg/kriegsverlauf/seeschlacht-im-skagerrak-1916.html): \"Am 31. Mai 1916 stach die deutsche Hochseeflotte mit 112 Schiffen\" in See; Home Fleet 150 Kriegsschiffe; \"Die Zahl der Toten belief sich bei den Briten auf 6.094, bei den Deutschen auf 2.551 Mann\"; \"Achtungserfolg für die Deutschen\"; \"An der Übermacht der Home Fleet und an ihrer Seeblockade änderte die Schlacht am Skagerrak jedoch nichts.\"",
  ic_not:"Bitiş günü (1 Haziran) sayfa gövdesinde okunmadı, bitis: yazılmadı. Açık galip kaynakta yok (taktik 'Achtungserfolg' vs stratejik değişmeme), galip: verilmedi. Britanya devleti 'ingiltere' (İngiltere / Büyük Britanya) künyesiyle bağlandı." },

{ t:"1916-07-01", tur:"meydan", ad:"Somme Muharebesi", taraf_metin:"Britanya ve Fransa – Almanya",
  sonuc:"belirsiz", seri:"alman", lat:50.00, lon:2.70, taraf:["almanya","ingiltere","fransa-cumhuriyet"],
  kaynak:"DHM LeMO Kriegsverlauf \"Somme 1916\" (dhm.de/lemo/kapitel/erster-weltkrieg/kriegsverlauf/somme-1916): \"20 britische und 11 französische Divisionen\" 1 Temmuz 1916'da beş günlük bombardımandan sonra saldırdı; \"Mit fast 58.000 Verlusten hatten die Briten den bis dahin größten Tagesverlust im Ersten Weltkrieg\"; operasyon 1916 sonunda durduruldu; müttefikler 10 km'den az toprak kazandı; kayıp Almanlar ve Britanyalılar için yaklaşık 500.000'er, Fransızlar için 200.000.",
  ic_not:"Bitiş günü (18 Kasım) sayfada yok, okunmadı; bitis: yazılmadı. Açık galip yazılmadı." },

{ t:"1942-08-01", bitis:"1943-02-02", kesinlik:"ay", tur:"meydan", ad:"Stalingrad Muharebesi", taraf_metin:"Almanya (6. Ordu) – Sovyetler Birliği",
  sonuc:"belirsiz", seri:"alman", lat:48.71, lon:44.51, taraf:["almanya","sovyet-rusya"], galip:"sovyet-rusya",
  kaynak:"DHM LeMO Kriegsverlauf \"Schlacht um Stalingrad 1942/43\" (dhm.de/lemo/kapitel/der-zweite-weltkrieg/kriegsverlauf/schlacht-um-stalingrad-194243): 6. Ordu \"Ende August\" 1942'de Stalingrad'a ulaştı; 19 Kasım 1942 Sovyet kıskaç harekâtı; \"Paulus kapitulierte allerdings am 31. Januar 1943 ... im südlichen Kessel\", kuzey cep iki gün sonra; yaklaşık 150.000 Alman ölü, yaklaşık 91.000 esir; Sovyet ölüsü muhtemelen 400.000'den fazla (sayfanın kendi tahmini).",
  ic_not:"Başlangıç yalnız 'Ende August 1942' (ay hassasiyeti) okundu: 23 Ağustos günü açılan hiçbir sayfada okunmadı, bu yüzden t:1942-08-01 + kesinlik:'ay'. Bitiş 2 Şubat 1943 = 31 Ocak + 'iki gün sonra' (LeMO'nun kendi ifadesinden). IWM sayfası 403 verdi, açılamadı: https://www.iwm.org.uk/history/second-world-war/eastern-front/what-you-need-to-know-about-the-battle-of-stalingrad." },

{ t:"1944-06-06", tur:"meydan", ad:"Normandiya Çıkarması (Overlord)", taraf_metin:"Müttefikler (ABD, Britanya, Kanada vd.) – Almanya",
  sonuc:"belirsiz", seri:"alman", lat:49.37, lon:-0.85, taraf:["almanya","abd","ingiltere","kanada"],
  kaynak:"DHM LeMO Kriegsverlauf \"Landung in der Normandie 1944\" (dhm.de/lemo/kapitel/der-zweite-weltkrieg/kriegsverlauf/landung-in-der-normandie-1944.html): \"Mit über 3.100 Landungsbooten setzte in der Nacht zum 6. Juni 1944 die erste Welle der Invasionsarmee\" über; 1.200 savaş gemisi ve 7.500 uçak ateş desteğiyle yaklaşık 150.000 asker beş kumsala çıktı; 12 Haziran'da yaklaşık 330.000 asker beş köprübaşını birleştirdi; 31 Temmuz'da Amerikalılar Avranches'ta cepheyi yardı.",
  ic_not:"Sayfada kayıp rakamı yok, yazılmadı. Çıkarma günü 6 Haziran sayfadan; muharebenin bütün Normandiya harekâtı olarak sonu okunmadı, bitis: yazılmadı. Sayfada anılan öteki uluslar (Fransızlar, Polonyalılar, öteki Commonwealth birlikleri) taraf:'a yazılmadı; yalnız ABD, Britanya, Kanada ve Almanya yazıldı." },

{ t:"1945-04-16", bitis:"1945-05-02", tur:"kusatma", ad:"Berlin Muharebesi", taraf_metin:"Sovyetler Birliği (Kızıl Ordu) – Almanya",
  sonuc:"belirsiz", seri:"alman", lat:52.52, lon:13.40, taraf:["almanya","sovyet-rusya"], galip:"sovyet-rusya",
  kaynak:"DHM LeMO Kriegsverlauf \"Schlacht um Berlin 1945\" (dhm.de/lemo/kapitel/der-zweite-weltkrieg/kriegsverlauf/schlacht-um-berlin-1945; Arnulf Scriba): \"Am 16. April 1945 leitete die Rote Armee mit einem Zangenangriff auf Berlin das nahe Ende des NS-Regimes ein\"; 2 Mayıs 1945'te şehirdeki son Wehrmacht birlikleri teslim oldu; Berlin savunucuları 100.000'in biraz altında, bunların 40.000'den fazlası Volkssturm; 8/9 Mayıs 1945 Karlshorst'ta koşulsuz teslim imzalandı.",
  ic_not:"Sayfada toplam kayıp rakamı yok; bpb'nin kayıp rakamları (170.000 asker vb.) yalnız arama özetinde görüldü, sayfa açılmadı, YAZILMADI." },

];
