// TARİHLİ YER ADI (post-it #486, 27 Aralık 2026) — haritadaki şehir ETİKETİ o günün adını yazar.
// Yerleşimin `ad:` alanı DEĞİŞMEZ: o ad kronolojide, künyede ve araçlarda anahtardır.
// Biçim: "yerleşimin ad: alanı": [[günden itibaren, etiket], …] · gün sırasıyla.
//   etiket "" ise yer o günden sonra haritada işaretlenmez (terk edilmiş yerleşim; toprağı kalır).
// Okuyan: js/app.js yerAdiTarihte(). Yeni satır akademik ya da resmî kaynakla yazılır.
window.YER_AD_DONEM = {
  // TREN-0201 · SAHO, «Pretoria» (sahistory.org.za/place/pretoria): «Founded in 1855 by Marthinus Pretorius».
  "Transvaal (Bur cumhuriyeti)": [["1855-01-01", "Pretoria"]],
  // TDV İslâm Ansiklopedisi «Van»: şehrin adı Van’dır; savaşta harap olan eski yerinde değil bugünkü yerinde yeniden
  // kuruldu. 2 Nisan 1918 şehrin işgalden kurtulduğu gündür (TDV van); sonrası «Van» kaydıdır. TOPRAK2-0201.
  "Eski Van (Tuşpa)": [["1281-01-01", "Van"], ["1918-04-02", "Eski Van"]],
  // BATI3-0101: ayraçtaki ülke eki kayıt anahtarını ayırt eder; Belçika 1830'dan önce yoktur, etikette yazılmaz.
  "Neufchâteau (Belçika)": [["1000-01-01", "Neufchâteau"]],
  // Ayraçtaki ek yalnız kayıt anahtarıdır (BATI3-0101).
  "Monako (Monaco-Ville Kayaligi)": [["1281-01-01", "Monako"]],
  // Osmanlı adı: TDV İslâm Ansiklopedisi «Budin» maddesi (islamansiklopedisi.org.tr/budin; yerleşim kaydının
  // `kaynak:` alanı). Başlangıç günü kronoloji m-010817 (1526 teslim), 1686 ucu yerleşimin `d:` ucu.
  // Buda: kale 1241 sonrasında kuruldu (TDV budin, Treccani Budapest; yerleşim kaydı). Yıl.
  // 1873 Buda-Pest-Óbuda birleşmesi: Treccani, Enciclopedia Italiana «Budapest»: birleşme Kasım 1873
  // (düz istemciyle okundu 30.12.2026). Hrvatska enciklopedija 1872 der. Yalnız yıl.
  "Aquincum-Óbuda-Pest": [["1241-01-01", "Buda"], ["1526-09-01", "Budin"], ["1686-09-02", "Buda"], ["1873-01-01", "Budapeşte"]],
  // NYC Municipal Archives, "New Amsterdam Records" rehberi, s. 1-2: "surrendered to the English on September 8,
  // 1664. It was renamed New York City." Gregoryen gün (Jülyen 29 Ağustos). Ad için ayrı karar günü bulunamadı.
  // nyc.gov/assets/records/pdf/featured-collections/new-amsterdam-records.pdf
  "New Amsterdam (New York)": [["1664-09-08", "New York"]],
  // Birincil neşir: G. S. Kimball (ed.), Correspondence of William Pitt (1906), c. 1: içindekilerde belge 210
  // "General Forbes to Pitt, November 27, 1758", s. 406; mektubun başlığı "Pittsbourgh" (s. 406).
  // archive.org/details/correspondenceof01pitt
  "Fort Duquesne (Pittsburgh)": [["1758-11-27", "Pittsburgh"]],
  // Kanada hükümeti, "History of Parliament Hill": "On January 1, 1855, Bytown officially incorporates as a city…"
  // canada.ca/en/public-services-procurement/services/infrastructure-buildings/parliamentary-precinct/history.html
  "Bytown (Ottawa)": [["1855-01-01", "Ottawa"]],
  // City of Toronto Archives, "Resources on former municipalities": "March 6, 1834: York is incorporated as the
  // City of Toronto". toronto.ca/city-government/accountability-operations-customer-service/access-city-information-or-records/city-of-toronto-archives/using-the-archives/research-by-topic/resources-on-former-municipalities/
  "York (Toronto)": [["1834-03-06", "Toronto"]],
  // Devir protokolü, FRUS 1868/I, belge 248: "eighteenth (6–18) day of October" (18 Ekim Gregoryen, 6 Ekim Jülyen).
  // history.state.gov/historicaldocuments/frus1868p1/d248 · Kesin ad günü yok, ad 1847 dolaylarında yaygınlaştı
  // (Alaska DNR, dnr.alaska.gov/parks/oha/projects/castlehill.htm). Etiket devirde değişir: BEYANLI YAKLAŞIKLIK.
  "Novoarkhangelsk (Sitka)": [["1867-10-18", "Sitka"]],
  // NPS, "Werowocomoco: A Brief History": "Indians moved away from Werowocomoco in 1609."
  // nps.gov/articles/000/werowocomoco-brief-history.htm · Gallivan vd., 2003 kazı raporu (William & Mary),
  // PDF s. 23: Powhatan köyü bütünüyle bıraktı (powhatan.wm.edu/resources/downloads/W2003d.pdf). Yalnız yıl.
  "Werowocomoco (Powhatan Konfederasyonu Başkenti)": [["1609-01-01", ""]],
  // NPS, "A Short History of Jamestown": başkent 1699'da Williamsburg'a taşındı, adada oturanlar kaldı "but it
  // ceased to be a town". nps.gov/jame/learn/historyculture/a-short-history-of-jamestown.htm. Yalnız yıl.
  "Jamestown": [["1699-01-01", ""]],
  // Kademeli geçiş: L. Villafuerte García, Con-temporánea (INAH) 7/12 (2020), s. 231: belediye meclisi tutanakları
  // "a partir de 1531 consignaron sólo Mexico". revistas.inah.gob.mx/index.php/contemporanea/article/download/17285/18511
  // Tek kaynak, yalnız yıl: BEYANLI YAKLAŞIKLIK.
  "Tenochtitlan (Mexico City)": [["1531-01-01", "Mexico City"]],
  // Commission de toponymie du Québec: Montréal adı Ville-Marie'nin yerini "définitivement" 18. yüzyıl başında aldı.
  // toponymie.gouv.qc.ca/ct/salle-de-presse/chroniques-toponymiques/semaine-2017-01-18.html
  // Gün ve yıl yok; yüzyılın ilk günü yazıldı: BEYANLI YAKLAŞIKLIK.
  "Montreal (Ville-Marie)": [["1701-01-01", "Montreal"]],
  // Oaxaca Kongresi, belediye kronolojisi, PDF s. 2-3: 28 Temmuz 1823 kararnamesinin 3. maddesi "Oaxaca"yı eyaletin
  // başkenti sayar (resmî adın ilk tanığı; 1821'de iki ad birlikte kullanılıyordu, ad değiştiren ayrı karar bulunamadı);
  // 10 Ekim 1872, 4 numaralı kararname, 6. madde: ad "Oaxaca de Juárez" oldu.
  // congresooaxaca.gob.mx/docs65.congresooaxaca.gob.mx/efemerides/efemerides_abr2024/Efe_Ciudad_abr.pdf
  "Antequera (Oaxaca)": [["1823-07-28", "Oaxaca"], ["1872-10-10", "Oaxaca de Juárez"]],
  // gezi-b 30.12.2026: "Girit (Resmo)" anahtar ad (kronoloji, kaynakça, bölge etiketi); harita etiketi yalnız
  // şehrin Türkçe adını (Resmo) yazar, ada adıyla karışmasın. Ad değişikliği değil, gösterim.
  "Girit (Resmo)": [["-0065-01-01", "Resmo"]],
  // Osmanlı devrinde kasaba ve sancak Bayezid adını taşır (Hakan Kaya 2017). 1534 öncesinin adı okunmadı, aynı ad yazıldı. «Doğubayazıt» adı 4 Mayıs 1935 kararıyla:
  // B. Tunç - H. Aydın, Current Research in Social Sciences 3/3 (2017), BCA 54.33.16 ve Resmî Gazete 1714 (okundu).
  "Doğubayazıt": [["1281-01-01", "Bayezid"], ["1935-05-04", "Doğubayazıt"]],
  // duzelt-osmanli15 30.12.2026: "Erdel (Kaloşvar)" anahtar addır; nokta şehirdir, etiket bölge adını taşımaz.
  // Treccani, Enciclopedia Italiana (1931) «Cluj»: "ungh. Kolozsvar; ted. Klausenburg" (okundu). Ad değişikliğinin kendi
  // günü okunmadı; Romanya'ya hukukî geçiş günü (Trianon, yerleşimin `s:` ucu) alındı: BEYANLI YAKLAŞIKLIK.
  "Erdel (Kaloşvar)": [["1281-01-01", "Kaloşvar"], ["1920-06-04", "Cluj"]],
  // duzelt-bit-3112 (30.12.2026): 1281'den sonra süren yerler antik adla görünmesin. 1281-01-01 ad değişikliği günü
  // DEĞİL, atlasın eşiğidir (BEYANLI); yeni adın ilk kullanımı çoğunda daha eskidir. Kaynaklar 30.12.2026'da okundu.
  // Hrvatska enciklopedija «Makarska»: bugünkü adla ilk anılış 1502 belgesi; öncesinin yerel biçimi ayrıca yazılmadı.
  "Mokro": [["1281-01-01", "Makarska"]],
  // NÖ Landesarchiv, «Schlossarchiv Petronell»: Petronell beyliğinin belgeleri 1141'de başlar.
  "Carnuntum": [["1281-01-01", "Petronell"]],
  // HLS «Avenches (commune)», 002308: kent 1074'te bugünkü yerine taşındı.
  "Aventicum": [["1281-01-01", "Avenches"]],
  // Enciclopedia Italiana «Châlons-sur-Marne» (1931). Son ekler (sur-Marne, en-Champagne) için gün okunmadı, yalın ad yazıldı.
  "Catalaunum (Châlons) (Châlons-en-Champagne)": [["1281-01-01", "Châlons"]],
  // Enciclopedia Italiana «Sassoferrato» (1936): yeni kale 1000 dolaylarında, dış mahalle 1200 dolaylarında.
  "Sentinum (Sassoferrato)": [["1281-01-01", "Sassoferrato"]],
  // Enciclopedia Italiana «Orvieto» (1935): 12-13. yüzyılda Orvieto komünü.
  "Volsinii (Orvieto)": [["1281-01-01", "Orvieto"]],
  // S. Aktaş Batar (2025; dergipark article-file/4460548): 1543 ve 1566 tahrirlerinde Malazgird.
  "Malazgirt (Manzikert)": [["1281-01-01", "Malazgirt"]],
  // W. Miller, The Latins in the Levant (1908): Frank ve Osmanlı devrinde Salona, Boudonitza. Bugünkü adların
  // resmî günü okunmadı; 1832'den sonra kaydın iki adlı biçimi kalır.
  "Salona (Ámfissa)": [["1281-01-01", "Salona"], ["1832-01-01", "Salona (Ámfissa)"]],
  "Bodonitsa (Mendhenítsa)": [["1281-01-01", "Bodonitsa"], ["1832-01-01", "Bodonitsa (Mendhenítsa)"]],
  // A. Julián, «La conquista del cacicazgo de Higüey y la fundación de Salvaleón de Higüey», Clío 182 (2011), Academia
  // Dominicana de la Historia (okundu): ikinci Higüey savaşından sonra 1505'te Salvaleón kuruldu, «Higüey» diye de anıldı.
  // Aynı makale: Xaragua savaşı Eylül 1503 – Şubat 1504. Cacicazgolar bu savaşlarla sona erdi. Yalnız yıl.
  "Higüey (Taino cacicazgosu)": [["1505-01-01", "Higüey"]],
  "Jaragua (Taino cacicazgosu)": [["1504-01-01", "Jaragua"]],
  // Yazıt adı yerleşim etiketi olamaz: nokta yalnız kamera odağı için vekil yerdir (kayıttaki `not:`). Kaynaklı yer
  // adı iddiası değildir; etiket bütün dönemde gizlenir.
  "Ciaruteun yazıtı (Bogor çevresi)": [["1281-01-01", ""]],
  // KASA-SON-0101: kent 1800'de Changchun adıyla kuruldu (Wu Xiangping, Niigata Üniversitesi, 5_52-64.pdf, okundu);
  // Hsinking adı 15 Mart 1932'de verildi (Jilin kroniği, jilinlib.cn, okundu: «3月15日：伪满将长春改称“新京”»).
  "Hsinking (Changchun)": [["1800-01-01", "Changchun"], ["1932-03-15", "Hsinking"], ["1945-08-17", "Changchun"]],
  // KASA-SON-0101: Hollanda kaleleri 1 Şubat 1662 tesliminden sonra bu adla yaşamaz; harabe Anping köyündedir, liman
  // Keelung'dur (J. W. Davidson, The Island of Formosa, 1903; archive.org islandofformosap00davi, okundu).
  "Zeelandia Kalesi (Anping, Tainan)": [["1624-08-26", "Zeelandia Kalesi"], ["1662-02-01", "Anping"]],
  // TDV «Kazakistan» ve kronoloji m-031932: şehrin adı 6 Mayıs 1998'de Astana oldu. TOPRAK5-0201.
  "Akmola (Akmolinsk)": [["1830-01-01", "Akmola"], ["1998-05-06", "Astana"]],
  "San Salvador Kalesi, Heping Adasi (Keelung)": [["1626-01-01", "San Salvador Kalesi"], ["1662-02-01", "Keelung"]],
  // Ryukyu krallığı 27 Mart 1879'da sona erdi; «gusuku» (kale) eki o günden sonra yazılmaz, yer adı aynıdır.
  "Nakijin Gusuku (Hokuzan merkezi)": [["1322-01-01", "Nakijin Gusuku"], ["1879-03-27", "Nakijin"]]
};
