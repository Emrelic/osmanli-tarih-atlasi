// -*- coding: utf-8 -*-
// KÖRFEZ 1602 — H-0007 ve H-0021 ölçümü (parti-emrelic-0021)
// ---------------------------------------------------------------------------
// H-0007: "Safevîlerin Bahreyn'i Portekizlilerden alması haritada yansıtılmıyor
//          (1602)"
// H-0021: "Bahreyn'de hiç toprak parçası var mıydı, oradaki kırmızılık garip
//          bir bozukluk gibi görünüyor" (H-0021-1.png, 1577-01-01 kesiti)
//
// ÖLÇÜM (py arac/nicin_bos.py, gün 1602-01-01, yarıçap 300 km):
//   Manama (Bahreyn) noktasının kendi peteği SAHİPSİZ (bos:"devletsiz",
//   kasitli_bosluk=hayır — dosya data/yerlesimler.js:981, BU OTURUM
//   DOKUNMADI). Yani ada adasının kendisi kırmızı DEĞİL, boş/gri.
//
//   Asıl kırmızılık KATAR YARIMADASI'ndan geliyor — CLAUDE.md §2 EMİLME:
//   yarımadanın hiçbir noktası yok (Doha yalnız kur:"1825-01-01"den sonra
//   var), bu yüzden yarımadanın büyük kısmı en yakın sahipli noktaya
//   (Ukayr/Uceyr, Lahsa Eyaleti — OSMANLI, d: vassal 1550-1670) emiliyor:
//     26.228,50.586 (Manama'nın kendisi)   0.0 km   sahipsiz  → boş (doğru)
//     25.300,51.200 (yarımada iç orta)   106.6 km   Ukayr     → KIRMIZI (YANLIŞ)
//     25.285,51.531 (Doha'nın 1825 öncesi konumu) 138.5 km   Ukayr     → KIRMIZI (YANLIŞ)
//     25.700,51.200 (yarımada kuzeyi)     99.2 km   Manama    → boş (sahipsiz ama en azından kırmızı değil)
//   Lahsa Eyaleti'nin (1550-1670 Osmanlı vassal) idaresi kıyı şeridiyle
//   sınırlıydı; Katar yarımadasının o dönemde merkezî bir idare kaydı yok
//   (ilk somut bağ 1868/1871 Osmanlı-Katar kazâsı — data/yerlesimler.js:982
//   Doha kaydındaki v:"Sânî emirliği" 1871'den başlıyor). Yarımadayı 1550'den
//   itibaren Osmanlı kırmızısına boyamak tarihen yanlış.
//
// ÇARE — tek DOLGU noktası (bkz. data/yerlesimler.js:1011 "SAHİPSİZ BÖLGE
// NOKTALARI" / "Nefud çölü" emsali): yarımadanın Ukayr'a emilen iç kesimine
// bir nokta konur, hiçbir zaman sahiplendirilmez, yalnız Ukayr peteğinin
// yarımadayı yutmasını keser. 3 km mükerrer kontrolü yapıldı — en yakın
// mevcut nokta Doha (Katar), 59.5 km ötede.
//
// H-0007 ile İLGİLİ AYRI BULGU (bu dosyaya YAZILMADI, çünkü Manama'nın kaydı
// data/yerlesimler.js'te ve bu oturumun dosyası DEĞİL — raporla bildirildi):
//   TDV `bahreyn` maddesi (2026-08-20 doğrulandı, HTTP 200, içerik okundu):
//   "XVI. yüzyılın başlarında ... Portekizliler, 1521'de Bahreyn'i ele
//   geçirdiler ... 1602'de İran'a bağlı kuvvetler tarafından dışarı
//   çıkarılmalarına kadar onların idaresinde kaldı." Yani Manama'nın bugünkü
//   "bos:'devletsiz', s:[{f:'1861-05-31',...,d:'ingiltere'}]" kaydı 1521-1602
//   Portekiz ve 1602'den sonraki Safevî dönemini HİÇ taşımıyor; kayıt
//   Necid/körfez şeyhlikleri şablonunu (1744/19. yy öncesi = devletsiz)
//   Bahreyn'e de uygulamış görünüyor, oysa Bahreyn'in kaynaklarda AÇIKÇA
//   KONUŞAN, isimli iki hükümdarı var (Portekiz, sonra Safevî — d:"safevi"
//   ve d:"portekiz" ikisi de data/devletler.js'te tanımlı ve tarih
//   aralıkları 1602'yi kapsıyor). Düzeltme önerisi koordinatöre bildirildi,
//   BU DOSYADAN uygulanmadı.
// ---------------------------------------------------------------------------
// ---------------------------------------------------------------------------
// 🔴 14 EYLÜL 2026 — P06-ARAP (YAMA-0048 Y4 uygulandı, H-0011 "Doha 1602 Safevî mi")
// Yukarıdaki "ilk somut bağ 1868/1871 · 1550'den itibaren Osmanlı boyamak
// tarihen yanlış" hükmü TDV `katar` ile ÇÜRÜDÜ (gövde 14.09.2026 okundu):
//   "önce Lahsâ beylerbeyiliğini, arkasından da Katar sancağını kurarak
//    buraya idareciler tayin etti (1559)" · doğrudan idare "yarım kalmış",
//   ama yarımada "tartışmasız biçimde Osmanlı hâkimiyetindeki topraklar
//   içinde" (Benî Müsellem mahallî idarecileri üzerinden) ⇒ v: tâbi.
// Dolgu artık 1559-1670 arası sahiplidir; ölçüm ve gerekçe vakası duruyor.
// Bitiş: TDV `katar` 1559'dan 1776'ya atlıyor (gün/yıl YOK). TDV `riyad`:
// Lahsâ beylerbeyileri yerine Benî Hâlid'in hüküm sürmesi "XVII. yüzyılın
// ikinci yarısı" ⇒ yüzyıl-yarısı hassasiyeti. 1670-01-01 Lahsa/Ukayr/Katîf
// kayıtlarının benihalid geçişiyle hizalandı; o YILIN kendi kaynağı
// BULUNAMADI (kronoloji_arabistan 1670 maddesi de TDV'de yok diyor) —
// §4 şartlı komşu ① TAM karşılanmıyor, rapor: denetim/P06-ARAP-0914.md.
// ---------------------------------------------------------------------------
window.YERLESIMLER_EK_KORFEZ = [
{ ad:"Katar Yarımadası (iç, dolgu)", tur:"bolge", lat:25.40, lon:50.95, g:0, k:0,
  bos:"devletsiz",
  neden:"Katar yarımadasının bu iç kesiminde nokta yoktu ve komşu Ukayr (Uceyr) peteğine emiliyordu (H-0021, py arac/nicin_bos.py --lat 25.3 --lon 51.2 --gun 1602-01-01: 106.6 km, OSMANLI, tavan YETİŞİR). Bu nokta peteğin nerede biteceğini belirleyen bir DOLGUDUR. 1559-1670 arası Osmanlı'ya tâbi: TDV katar — Lahsâ beylerbeyiliği ve ardından Katar sancağı (1559); doğrudan idare yarım kaldı, hâkimiyet Benî Müsellem mahallî idarecileri üzerinden. 1559 öncesi ve 1670 sonrası (1868/1871 Osmanlı-Katar kazâsına kadar, Doha kaydı) sahipsizlik KASITLI HÜKÜM DEĞİL: bağlılık bulunamadı (TDV katar 1559'dan 1776'ya atlıyor). 1670 bitişi Lahsa/Ukayr benihalid geçişiyle hizalı; TDV riyad bu değişimi yalnız 'XVII. yüzyılın ikinci yarısı' diye veriyor, yılın kendi kaynağı bulunamadı.",
  d:[], s:[{f:"1670-01-01",t:"1795-01-01",d:"benihalid",kaynak:"gün merkezden devralındı: Ukayr 1795-01-01 (yalnız yıl; gün kaynağı yok) · BEYANLI YAKLAŞIKLIK (post-it #122): Dummar Bingöl, Katar’da Osmanlı Hâkimiyetine Tarihsel Bir Bakış, Vakanüvis 4/1 (2019), s. 84: Katar’a hâkim Al Müsellem ailesi ‘bağlı olduğu Beni Halid kabilesi’ adına vergi topluyordu. Yıl aralığı kaynakta yok; Ukayr kaydının benihalid dönemine (1670-01-01→1795-04-01) hizalandı, her iki ucun kendi kaynağı BULUNAMADI. Yarımada Ukayr peteğine emildiği için Benî Hâlid boyanır."},{f:"1795-01-01",t:"1809-01-01",d:"__BOSLUK__",kaynak:"Lorimer, Gazetteer of the Persian Gulf I/1 (1915), s. 789-790: 1783-1809 arasında yarımadada Celâhime reisi Rahme b. Câbir baskındı, künyesi yok (OKUNDU) · gezi-arap4 30.12.2026 · önceki: BEYANLI BOŞLUK: Benî Hâlid'in çöküşü (1795) ile Âl Sânî yönetiminin ilk tanığı (1868, TDV katar) arasında iç kesimin sahibi kaynakta bulunamadı"},{f:"1868-09-12",t:"1871-09-20",d:"katar",kaynak:"Lorimer, Gazetteer of the Persian Gulf I/1 (1915), s. 793-794, 800-801: Doha 1823'te Bahreyn'e bağlı kabul ediliyordu, 1828'de Bahreyn şeyhi kaleyi yıktı; 12 Eylül 1868'de Muhammed b. Sânî İngiltere ile ayrı bir anlaşma imzaladı (OKUNDU) · gezi-arap4 30.12.2026 · önceki: TDV katar: '1868 sonbaharında Katar’a gemi göndererek Muhammed b. Sânî’yi Bahreyn emîrlerine vergi vermeye mecbur bıraktılar' ⇒ 1868’de Âl Sânî Katar’ın yöneticisi (terminus ante quem; kuruluş yılı BULUNAMADI, gün yok ⇒ 1868-01-01) · bitiş: '1871 sonbaharında Katar’da da Osmanlı kontrolü sağlandı' (mevcut v: 1871-09-20) · ⚠️ 1871-04-20 maddesi (olaylar_ek5.js) LAHSÂ seferidir, Katar değil · UYGULA-YERLESIM-0930 (0076/H-0023)"},{f:"1916-11-03",t:"2000-12-31",d:"katar",kaynak:"Doha kaydıyla aynı: C. U. Aitchison, A Collection of Treaties, Engagements and Sanads, 5. baskı, c. XI (Kalküta 1933), No. XXXIII, s. 258-260 (metin okundu; archive.org in.ernet.dli.2015.206813): «Dated 6th Moharram 1336, corresponding to 3rd November 1916». Lozan kuralı: himaye antlaşması günü (koordinatör, 23.12.2026); 29.07.1913 Londra Sözleşmesi onaylanmadı."},{f:"1809-01-01",t:"1811-01-01",d:"suud-birinci",kaynak:"Lorimer, Gazetteer of the Persian Gulf I/1 (1915), s. 790-791: 1809'da Vehhâbîler Katar'ı doğrudan idarelerine aldı, 1810'da merkezi Bahreyn olan bir Vehhâbî valiliği kuruldu; 1811'de Maskat hâkiminin seferiyle Katar'ı ve Bahreyn'i boşalttılar, Âl-i Halîfe geri geldi (OKUNDU); yalnız yıl · gezi-arap4 30.12.2026"},{f:"1811-01-01",t:"1868-09-12",d:"bahreyn",kaynak:"Lorimer, Gazetteer of the Persian Gulf I/1 (1915), s. 790-791: 1809'da Vehhâbîler Katar'ı doğrudan idarelerine aldı, 1810'da merkezi Bahreyn olan bir Vehhâbî valiliği kuruldu; 1811'de Maskat hâkiminin seferiyle Katar'ı ve Bahreyn'i boşalttılar, Âl-i Halîfe geri geldi (OKUNDU); yalnız yıl; Lorimer, Gazetteer of the Persian Gulf I/1 (1915), s. 793-794, 800-801: Doha 1823'te Bahreyn'e bağlı kabul ediliyordu, 1828'de Bahreyn şeyhi kaleyi yıktı; 12 Eylül 1868'de Muhammed b. Sânî İngiltere ile ayrı bir anlaşma imzaladı (OKUNDU) · gezi-arap4 30.12.2026"}],
  v:[{ f:"1559-01-01", t:"1670-01-01", k:"Katar (Benî Müsellem) — Lahsâ beylerbeyiliğine bağlı", statu:"vassal",
       kaynak:"TDV katar: 'Katar sancağını kurarak buraya idareciler tayin etti (1559)' · 'tartışmasız biçimde Osmanlı hâkimiyetindeki topraklar içinde' — bitiş: TDV riyad 'XVII. yüzyılın ikinci yarısı', yıl Lahsa kaydına hizalı (kaynağı bulunamadı)" },
     { f:"1871-09-20", t:"1916-11-03", k:"Sânî emirliği (Osmanlı kazâsı)", kid:"katar", statu:"vassal", kaynak:"TDV katar: '1871 sonbaharında Katar’da da Osmanlı kontrolü sağlandı ve burası Necid sancağına bağlı bir kaza olarak teşkilâtlandırılıp Câsim b. Sânî fahrî kaymakam tayin edildi' — Doha kaydıyla aynı gün · UYGULA-YERLESIM-0930" }] },
{"ad": "Muharrak", "tur": "kasaba", "lat": 26.25722, "lon": 50.61194, "g": 0, "k": 3, "m": "Manama (Bahreyn)", "sinir": true, "kur": "1783-07-28", "kesinlik": "yil", "neden": "kur: KURULUŞ DEĞİL, HARİTADA GÖRÜNME ALT SINIRI (Âl-i Halîfe'nin adayı aldığı gün); not #739: adanın doğusu ve Muharrak boyasızdı. 3 km içinde kayıt yok (Manama 4,1 km)", "d": [], "v": [], "s": [{"f": "1783-07-28", "t": "2000-12-31", "d": "bahreyn", "kaynak": "ABİ MERKEZ: Manama; gün onun kaydından (BEYANLI) · Lorimer, Gazetteer of the Persian Gulf I/1 (1915; OKUNDU), s. 839-840: ada 28 Temmuz 1783'te Âl-i Halîfe'ye geçti; aynı bölümde Utûb'un çoğu ve Şeyh Abdullah Muharrak adasında otururdu · gezi-arap7 30.12.2026"}], "isg": [{"f": "1800-01-01", "t": "1801-01-01", "d": "umman", "kaynak": "Lorimer, Gazetteer of the Persian Gulf I/1 (1915; OKUNDU), s. 841-842: Umman hâkimi 1800'de Bahreyn'i alınca Muharrak adasındaki Arad kalesine garnizon koydu, garnizon 1801'de teslim oldu; yalnız yıl · gezi-arap7 30.12.2026"}, {"f": "1810-01-01", "t": "1811-01-01", "d": "suud-birinci", "kaynak": "ABİ MERKEZ: Manama; günler onun kaydından (BEYANLI) · Lorimer, Gazetteer of the Persian Gulf I/1 (1915; OKUNDU), s. 790-791 · gezi-arap7 30.12.2026"}], "kaynak": "koordinat: GeoNames cities500 (CC-BY) 26.25722 K 50.61194 D · gezi-arap7 30.12.2026"}
];
