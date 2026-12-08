# Roma/Bizans EK OKUMA örneklem denetimi (16 kart)

Yöntem: kart metnindeki somut iddialar atıf yapılan kaynakta sınandı. WebFetch özet döndürür; aşağıda "alıntı" sütununda **birebir** = sayfanın cümlesi tırnaklı geldi (WebFetch'in tırnak içi çıktısı; ham sayfa indirilmedi, `ham_ekokuma/` kullanılmadı), **özet** = özet cümle. Kitap kaynakları (CMH, Bury, Choniates, Doukas, Osswald, Malamut vb.) açılamadı; bu kartlarda karar "AÇILAMADI" ya da bağımsız doğrulanan kısımla sınırlı.

## Özet tablo

| # | id | dosya | karar |
|---|----|-------|-------|
| 1 | savas-kleidion-1014 | bizans_2 | AÇILAMADI (CMH IV/Vasiliev) · 1 not |
| 2 | bizans-malazgirt-yolu-1068-1081 | bizans_2 | SAĞLAM (TDV kısmı birebir) |
| 3 | savas-nika-532 | bizans_r3 | AÇILAMADI (Bury) · iç tutarlılık notu |
| 4 | savas-herakleios-sasani-628 | bizans_r3 | SAĞLAM (TDV Yermük birebir; Baynes açılamadı) |
| 5 | savas-istanbul-1204 | bizans_r4 | KÜÇÜK DÜZELTME (olay bağı) |
| 6 | bizans-manuel-ii-batiya-1399 | bizans_r4 | KÜÇÜK DÜZELTME (sebep tarihi) |
| 7 | bizans-floransa-birligi-1439 | bizans_r4 | AÇILAMADI (Doukas); tarihler bilinen değerlerle uyumlu |
| 8 | roma-pon-savaslari | roma_r1r2 | KÜÇÜK DÜZELTME (olay yılı etiketleri) |
| 9 | roma-augustus-prinkipat | roma_r1r2 | KAYNAK ZAYIF (iddialar doğru) |
| 10 | roma-bati-cokus-476 | roma_r1r2 | KAYNAK ZAYIF + KÜÇÜK DÜZELTME |
| 11 | r5-epir-selanik-yukselisi | r5_a | SAĞLAM (Osswald sayfası açılmadı; TDV Selânik uyumlu) |
| 12 | r5-iznikten-istanbula | r5_a | SAĞLAM (çelişki yok; kaynak sayfaları açılmadı) |
| 13 | r5-epir-selanik-sonrasi | r5_a | SAĞLAM (TDV Selânik birebir) |
| 14 | r5-trabzon-ayakta-kalis | r5_b | KÜÇÜK DÜZELTME (olay 1280 etiketi) |
| 15 | r5-katalanlar | r5_b | SAĞLAM (TDV Atina birebir) |
| 16 | r5-atina-dukaligi-uc-efendi | r5_b | SAĞLAM (1 teyitsiz cümle) |

CİDDİ SORUN: örneklemde yok. KAYNAK ZAYIF: 2 (Roma R1R2'den, yalnız Livius.org). Not: Roma R1R2 kartlarının `olay` alanları yıl-hassasiyetli (`-01-01`) madde adları; r5 `olay` biçimi `tarih|anahtar`.

## Kartlar

### 1. savas-kleidion-1014 — AÇILAMADI
- Sınanan: 29 Temmuz 1014 Kleidion; 15.000 esir (CMH IV) / 14.000 (Vasiliev); Samuil'in ölümü "iki gün sonra".
- URL: yok (CMH IV 1923 ch. VIII s. 241-243; Vasiliev 1952 s. 319 basılı/archive.org; açılmadı).
- Alıntı: yok. Bilinen literatürle (29 Temmuz, 15.000) çelişki yok ama kaynakta sınanmadı.
- (b) "iki gün sonra" ile `olay` 1014-10-06 arasında ~2 ay var; kart `ic_not`ta açıkça beyan ediyor, doğru yaklaşım. Metindeki "Dyrrhachion Samuil'in kayınpederi... aracılığıyla geçti" tamlaması kaynak okunmadan doğrulanamaz (bilinen aktarımda Taronites Samuil'in damadıdır; kayın/damat karışmış olabilir, **CMH IV'ten sınanmalı**).
- (c) olay: 1014-07-29 (gün), 1014-10-06 (gün). Mekanik doğrulama sende.
- (d) CMH + Vasiliev: akademik.

### 2. bizans-malazgirt-yolu-1068-1081 — SAĞLAM
- Sınanan: (1) Romanos 13 Mart 1071'de yola çıktı, ~200.000; (2) savaş 27 Zilkade 463 Cuma = 26 Ağustos 1071, kamp 25 Zilkade/24 Ağustos; (3) antlaşma: Antakya, Urfa, Menbiç, Malazgirt; Romanos ertesi yıl hapiste öldü.
- URL: https://islamansiklopedisi.org.tr/malazgirt-muharebesi
- Alıntı (birebir): "13 Mart 1071 günü öncekilerden daha güçlü bir orduyla yola çıktı"; "200.000 kişi civarında olduğu tahmin edilen bu ordu"; "27 Zilkade 463 (26 Ağustos 1071) Cuma günü"; "Antakya, Urfa, Menbic ve Malazgirt Selçuklular'a bırakılacak"; "ertesi yıl da Kınalıada zindanında öldü". Kartla birebir uyumlu.
- (b) Yorum/abartı yok; iki kaynaklı çelişkiler (Vasiliev/TDV toprak şartı, Süleyman Şah devleti) kartta ve `ic_not`ta beyanlı. Süleyman Şah/İznik 1075 (Azimî 467) cümlesi bu denetimde sınanmadı.
- (c) olay: 1071-08-26 (gün, TDV ile uyumlu), 1078-04-03 (gün); 1068/1071/1075/1081 yıl hassasiyetli (`-01-01`); kart bunu beyan ediyor.
- (d) TDV + Vasiliev + CMH: akademik.

### 3. savas-nika-532 — AÇILAMADI
- Sınanan: 13-19 Ocak 532; ~35.000 ölü (Bury'ye atfen); 14 Ocak'ta üç bakanın azli; Hypatios'un 18/19 Ocak ayrımı.
- URL: Bury 1889 c. I s. 340-345 (archive.org) — açılmadı.
- Alıntı: yok.
- (b) Anakronizm yok. Tarih ayrımı (18 vs 19 Ocak) kartta beyanlı. İç tutarsızlık: `tartisma` Hypatios'un ilan günü diyor, `akis` "19 Ocak Konstantin Forumu'nda taşlandırdı" ve olay "0532-01-18 Hypatios'u ilan etti"; olay gününün kartta nasıl okunduğu net değil.
- (c) olay: 0532-01-18 (gün). Başlangıç günü 13 Ocak için olay yok.
- (d) Bury: akademik (eski, 1889; çağdaş literatür yok, kartta beyan yok).

### 4. savas-herakleios-sasani-628 — SAĞLAM (TDV kısmı)
- Sınanan: Yermük 12 Receb 15 = 20 Ağustos 636; Theodoros Trithurios komutan, Herakleios Antakya'da; 634/636 tarih ayrımı (Seyf b. Ömer vs İbn İshak, Vâkıdî, Halîfe b. Hayyât, Medâinî); Herakleios Eylül 636'da İstanbul'a döndü.
- URL: https://islamansiklopedisi.org.tr/yermuk-savasi
- Alıntı: "12 Receb 15 (20 Ağustos 636)"; Theodoros Trithurios ve Vâhân; Seyf b. Ömer'in 13 H/634 verdiği, ötekilerin 15 H/636; "returned to Istanbul in September 636" (özet; İngilizce özet cümlesi). Kartla uyumlu.
- (b) Baynes (CMH II) kronolojisinin farklı olduğu kartta beyanlı; Baynes sayfaları ve 3/5 Mayıs 614, 12 Aralık 627 Ninova, 23 Mart 629 gibi günler **sınanmadı**. TDV kaynak satırında "(Mustafa Fayda, DİA 43, s. 485-486)" yazıyor; bunu doğrulayamadım.
- (c) olay: yalnız 0628-04-08 (gün). Yermük 636-08-20 için olay yok ("ba kurulamadı" kartta beyanlı).
- (d) Akademik.

### 5. savas-istanbul-1204 — KÜÇÜK DÜZELTME
- Sınanan: 12 Nisan 1204 Pazartesi; 13 Nisan düşüş (Magoulias hesabı); 17 Nisan Cumartesi Choniates'in ayrılışı.
- URL: Choniates/Magoulias (1984) — açılmadı (kartın kendi yerel metni de bu ortamda yok).
- Alıntı: yok. 12 Nisan 1204 Julien takvimiyle Pazartesi; 17 Nisan Cumartesi: iç tutarlı.
- (b) Kart yalnız Bizans tanığıyla yazıldığını beyan ediyor; sağlam.
- (c) **Sorun:** kartın ana konusu 8-13 Nisan 1204 olduğu hâlde `olay` yalnız ["1203-06-24"] (Latinlerin gelişi). 1204 düşüşü gününe bağ yok; "o maddeyi okuyunca haritada o değişim görünsün" hedefi bu kartta karşılanmıyor. Önerim: 1204-04-12/13 kronoloji maddesine bağla.
- (d) Choniates çevirisi: birincil kaynak neşri; akademik.

### 6. bizans-manuel-ii-batiya-1399 — KÜÇÜK DÜZELTME
- Sınanan: Manuel 10 Aralık 1399 yola çıktı; 8 Haziran 1400 Charenton; 21 Aralık 1400 Londra; Ankara 28 Temmuz 1402; 9 Haziran 1403 dönüş.
- URL: Doukas/Magoulias (1975) — açılmadı. Ankara 28 Temmuz 1402 doğru bilinen tarih.
- (b) `sebep.t:1391-01-01` "Bayezid'in köyleri boşaltıp kentin giriş-çıkışını tutması": kart Doukas'a atıf yapıyor ama 1391 yılı kaynakta yazılı değil (abluka literatürde genellikle 1394'ten anılır); yıl atlas maddesinden geliyor olabilir. Doukas sayfası okunup yıl doğrulanmalı. Kart Londra'nın Doukas'ta değil Magoulias dipnotunda olduğunu beyan ediyor (iyi).
- (c) olay: 1391-01-01, 1399-01-01, 1400-12-01 (ay), 1402-07-28 (gün).
- (d) Akademik çeviri.

### 7. bizans-floransa-birligi-1439 — AÇILAMADI
- Sınanan: birlik 6 Temmuz 1439; yalnız Markos imzalamadı; 12 Aralık 1452 Ayasofya birlik ayini.
- URL: Doukas XXX — açılmadı. 6 Temmuz 1439 (Laetentur caeli) ve 12 Aralık 1452 bilinen değerlerle uyumlu.
- (b) Anakronizm yok; `kisa`daki "inancımızı sattık" ile `bag`taki "Frankların korkusundan imzaladık" iki ayrı alıntı gibi duruyor; sayfada ikisi de varsa sorun yok, **Doukas'tan sınanmalı**.
- (c) olay: 1437-01-01 (yıl), 1439-07-06 (gün), 1452-12-12 (gün).
- (d) Doukas/Magoulias: akademik neşir; kart kaynakta "Latin ve Rum meclis belgeleri okunmadı" diye beyan ediyor.

### 8. roma-pon-savaslari — KÜÇÜK DÜZELTME
- Sınanan: Zama kaybı ">1500 Romalı, 20.000 Kartacalı ölü, benzer sayıda esir"; barış: 10 trireme dışında gemi ve fil teslimi, elli yılda 10.000 talent, 100 rehine, Masinissa'ya mülk iadesi.
- URL: https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Polybius/15*.html (Polybios XV)
- Alıntı (birebir): "More than fifteen hundred Romans fell, the Carthaginian loss amounting to twenty thousand killed and nearly the same number of prisoners."; "ten thousand talents in fifty years"; "a hundred hostages"; "surrender their ships of war with the exception of ten triremes"; Masinissa'ya iade. Kartla uyumlu. Corvus/Duilius/Agrigentum 100 pentere+20 trireme (I.20-29) sınanmadı.
- (b) Kart Polybios'un Roma merkezli bakışını uyarıyor; iyi. `kisa` "Zama'dan (MÖ 202)", `bag` "-201 (Zama)" diyor: Zama MÖ 202; -201 barış/ratifikasyon yılı. Etiket düzeltilmeli. `kisa` "MÖ 264" ile olay "-0263-01-01 (Birinci Pön Savaşı)" arasında 1 yıl fark (kart ic_not'ta beyan ediyor). -145 Kartaca yıkılışı: Kartaca MÖ 146'da düştü; kart "yalnız atlas kaydına dayanır" diyor (kural: atlas referans değildir) ama metin bunu sınırlıyor.
- (c) olay: -0263-01-01, -0201-01-01, -0145-01-01 (hepsi yıl).
- (d) Polybios Loeb (LacusCurtius, kamu malı çeviri): birincil kaynak, modern akademik ikincil kaynak yok.

### 9. roma-augustus-prinkipat — KAYNAK ZAYIF
- Sınanan: MÖ 63 doğum, 44 evlat edinme, 43 Triumvirlik, 42 Philippi, 31 Actium, 30 Mısır, MÖ 27 Augustus adı, MÖ 12 pontifex maximus, MS 9 Teutoburg, 19 Ağustos MS 14 ölüm.
- URL: https://www.livius.org/articles/person/augustus/
- Alıntı (birebir): "23 September 63 BCE: Gaius Octavius"; "44 adopted by Julius Caesar"; "43 Second Triumvirate"; "42 Philippi (battle)"; "31 ... naval battle of Actium"; "30 ... annexation of Egypt"; "16 January 27: Imperator Caesar Divi filius Augustus"; "12 Augustus becomes pontifex maximus"; "9 Disaster in the Teutoburg Forest"; "19 August 14 CE: natural death". Hepsi kartla uyumlu.
- (b) ⑥ "Prinkipat sonradan kavramsallaştırma; kendini 'ilk yurttaş' olarak sundu — bu bir siyasi araçtı" ve bag cümlesi ("sonraki sınır değişimleri aynı çerçevedendir"): kaynak okunan sayfada yok; kart "kaynak doğrulamıyor, kavramsal bağlam" diyor ama yine de yorum. Teutoburg'un "Elbe hattındaki ilerleyişi durdurdu" kısmı kaynak zaman çizelgesinde yok.
- (c) olay: -0026-01-16 (gün; astronomik yıl numaralaması = 16 Ocak MÖ 27, Livius ile uyumlu), -0030-09-02 (Actium MÖ 31 = -0030), 0014-08-19 (gün). Kart metni olaylardan Actium'u MÖ 31 olarak yazıyor, olay -0030: biçim farkı, çelişki değil.
- (d) Yalnız Livius.org (Lendering; hakemli değil). Kural "Vikipedi tek dayanak olamaz" ihlali değil ama tek derleyici + ikinci basamak yok; kart kendi `ic_not`ta beyan ediyor. Önerim: Res Gestae'nin kendisi (Loeb/Brunt-Moore) + bir hakemli kaynak ekle.

### 10. roma-bati-cokus-476 — KAYNAK ZAYIF + KÜÇÜK DÜZELTME
- Sınanan: Theodosius I 17 Ocak 395 Milano; Romulus 31 Ekim 475; 31 Ağustos 476 (olası 4 Eylül); 510'da yaşıyor.
- URL: https://www.livius.org/articles/person/romulus-augustulus/
- Alıntı (birebir): "31 August 476: forced to resign (4 September?)"; "31 October 475: made emperor by Orestes"; "Still alive in 510". Kartla uyumlu. Theodosius 17 Ocak 395 sayfası bu denetimde açılmadı (bilinen tarih doğru).
- (b) ⑤ "Atlas kayıtları ... çöküşün bulanık dönem olduğunu gösterir" kart bunu "yorumdur" diye etiketliyor ama dayanağı atlasın kendi kayıtları: **Atlas referans değildir** kuralına aykırı; ayrıca kart başlığı "476 gerçekten bir son muydu?" akademik tartışma (Ward-Perkins, Heather) okunmadan kuruluyor (kart bunu beyan ediyor). `kesinlik:"kesin"` etiketi yorum/tartışma içeriğiyle uyumsuz; "tartismali" olmalı.
- (c) olay: 0395-01-17 (gün), 0475-01-01, 0480-01-01 (yıl). **476 düşüş gününe olay bağı yok** (başlığın ana konusu).
- (d) Yalnız Livius.org; akademik tartışma literatürü yok.

### 11. r5-epir-selanik-yukselisi — SAĞLAM
- Sınanan: Mikail'in Larissa/Draç 1212 dolayı; Theodoros 1217'de Pierre de Courtenay'yi esir aldı; Selânik 1224 (başka kaynakta 1225); Klokotnitsa 1230 (9 Mart), Theodoros esir ve kör.
- URL: Osswald 2024 (https://books.openedition.org/cths/19006) açılmadı; TDV Selânik (https://islamansiklopedisi.org.tr/selanik) açıldı ama bu kısmı kapsamıyor.
- Alıntı: yok (kart kaynaklarından Osswald/Borghese/Malamut sayfaları açılmadı). Bilinen literatürle çelişki yok. Kartın Selânik 1224/1225 ayrımını beyan etmesi iyi.
- (b) "Klokotnitsa ... zaferi kazanan İznik değil, Bulgaristan" yorum olarak çerçevelenmiş, makul.
- (c) olay: `1230-03-09|Klokotnitsa` gün (doğru); 1212/1214/1215/1217/1225/1230 yıl hassasiyetli.
- (d) Osswald (CTHS 2024), Malamut (Sorbonne), TDV, Treccani: akademik.

### 12. r5-iznikten-istanbula — SAĞLAM
- Sınanan: II. Theodoros Ağustos 1258'de öldü; Pelagonia 1259; Nymphaion 13 Mart 1261; Strategopoulos 25 Temmuz 1261; VIII. Mikhail 15 Ağustos'ta girdi; 25 Aralık 1261 IV. İoannis'in gözlerine mil.
- URL: kart kaynakları (TDV Bizans, Treccani, pravenc, Delobette) açılmadı. Tarihler bilinen değerlerle uyumlu.
- (b) Tek şüpheli cümle: "Venedikliler Eğriboz'a çekildi" kaynağa göre sınanmalı. Delobette yorumu "tarihçinin yorumudur" diye etiketli.
- (c) olay: 1258-08-16, 1261-03-13, 1261-07-25, 1261-12-25 (gün); 1258/1259 yıl.
- (d) Akademik karışık (pravenc: Rus Ortodoks ansiklopedisi, akademik-yarı; TDV, Treccani).

### 13. r5-epir-selanik-sonrasi — SAĞLAM
- Sınanan: Selânik 1387 Osmanlı, 1403 Süleyman Çelebi antlaşmasıyla Bizans'a döndü, 1423 Venedik'e bırakıldı, 29 Mart 1430 II. Murad; 1340'larda Zelot yönetimi.
- URL: https://islamansiklopedisi.org.tr/selanik
- Alıntı (birebir): "789 (1387) baharında ... Selânik'i ele geçirdi."; "Selânik 1403'te resmen Bizans idaresine geçti."; "Selânik'i Venedik'e sattı."; "29 Mart 1430'da ... II. Murad ... surları aştı."; Zelotlar "1342'de burayı zapteden ... yedi yıl süre ile". Kartla uyumlu. Yanya Ekim 1430 ve Epir cümleleri Osswald/TDV Yanya, açılmadı.
- (c) olay: 1387-04-09, 1423-09-14, 1430-03-29, 1430-10-09 (gün; TDV'de 29 Mart 1430 ve 1387 baharı teyit; diğer günler bu denetimde teyitsiz), 1318/1340 yıl.
- (d) Akademik.

### 14. r5-trabzon-ayakta-kalis — KÜÇÜK DÜZELTME
- Sınanan: TDV'nin egemenlik sırası (1214-1243 Selçuklu, 1243 sonrası Moğol, 1402 Timur, 1456 Osmanlı); 1456 haraç, 1461 fetih; Kuršanskis uyarısı (Tamar/Gürcistan).
- URL: https://islamansiklopedisi.org.tr/trabzon
- Alıntı (özet, birebir değil): Keykubad'ın Trabzon'a sefer göndermesi, 1243 sonrası Moğol egemenliği, Timur 1402, "1456 Şeyh Cüneyd başarısız girişimi", Fatih'in 1461'de fethi. Kartla çelişki yok; "1214-1243 tâbi" ve "1402 Timur'a tâbiyet" ifadesi WebFetch özetinde birebir doğrulanmadı.
- (b) Özet "1461'e kadar yaşadı", "iki buçuk yüzyıl" (1204-1461 = 257 yıl): doğru. Kuršanskis (Belleten 74/271) sayfası açılmadı.
- (c) **Sorun:** olay `1280-01-01|Moğollara teslim`; kart metni egemenliği 1243'e koyuyor. Etiket ile olay tarihi uyuşmuyor; hangi atlas maddesi olduğu kontrol edilmeli. `1456-01-01|haraç` yıl hassasiyetli.
- (d) TDV, Belleten (TTK): akademik, kural listesinde.

### 15. r5-katalanlar — SAĞLAM
- Sınanan: Katalanlar 1311-1387 Atina; 15 Mart 1311 Halmyros; Nerio'ya geçiş TDV/Enciclopedia Italiana 1387; Roger de Flor 1305.
- URL: https://islamansiklopedisi.org.tr/atina
- Alıntı (birebir): "1311'den 1387'ye kadar Katalanlar'ın hâkimiyeti altında kaldı" (özet çıktısı); Nerio için "1387'de ... Floransalı Korinthos (Gördüs) derebeyi Nerio Acciajuoli tarafından ele geçirildi." Kartla uyumlu. Halmyros günü ve Roger de Flor (1305) Treccani'den sınanmadı; bilinen değerlerle (15 Mart 1311, Nisan 1305) uyumlu.
- (c) olay: 1311-03-15 (gün), 1294-06-24.
- (d) Treccani (Enciclopedia Italiana) + TDV: akademik.

### 16. r5-atina-dukaligi-uc-efendi — SAĞLAM
- Sınanan: Nerio Atina'yı 1387'de aldı, 1394'te öldü; Parthenon Latin katedrali, gelirlerin tahsisi Ortodoksları öfkelendirdi; Antonio 1402-1435; Turahan Mayıs 1456; Mehmed II 1458.
- URL: https://islamansiklopedisi.org.tr/atina
- Alıntı (birebir): "Mayıs 1456'da şehri ele geçirdi"; "Fâtih, 1458'deki Mora harekâtı sırasında Atina'yı ziyaret ederek halka bazı imtiyazlar bahşetti."; "Antonio (1402-1435)...Osmanlı Devleti'ne tâbi olarak hüküm sürdüler."; Parthenon gelir tahsisi cümlesi. Kartla uyumlu.
- (b) Teyitsiz: "Guy de la Roche 1240'ta Cenevizlilere imtiyaz verdi, 1250'lerin sonunda duka unvanını kazandı" (bilinen literatür duka unvanını 1260 dolayına koyar; IME/Treccani sayfalarında sınanmalı). Atina şehri ile Akropolis ayrımı kartta yok (Akropolis 1458); metin "şehir" dediği için sorun yok.
- (c) olay: 1405-03-31, 1422-08-07, 1225/1455 (yıl); gün olanlar bu denetimde teyitsiz.
- (d) TDV, Treccani, IME (Foundation of the Hellenic World): akademik.

## Ölçülemeyen
- Basılı/archive.org kitap kaynakları açılmadı: CMH II ve IV, Bury 1889, Vasiliev 1952, Choniates/Magoulias, Doukas/Magoulias, Nicol. Kartlar 1, 3, 5, 6, 7 ve 4'ün Baynes kısmı bu yüzden bağımsız doğrulanamadı; yalnız bilinen tarihlerle tutarlılığına bakıldı (kesin doğrulama sayılmaz).
- OpenEdition (Osswald, Malamut), Treccani, pravenc, IME sayfaları açılmadı (kartlar 11, 12 kısmen, 15 kısmen, 16 kısmen).
- Belleten (Kuršanskis 2010, Yücel 1985) açılmadı.
- WebFetch özet döndürür; "birebir" işaretli alıntılar aracın tırnak içi çıktısıdır, ham sayfa `py urllib` ile indirilmedi. Kesin alıntı gereken yerlerde (Malazgirt, Yermük, Polybios XV, Livius) ham sayfa grep'i yapılmadı.
- `olay` günlerinin kronolojide varlığı mekanik doğrulamaya bırakıldı.
