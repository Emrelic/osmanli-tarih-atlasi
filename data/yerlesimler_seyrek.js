// =====================================================================
// SEYREK BÖLGELER — seyreklik listesinin ilk 5'i (PETEK/NOKTA, 3 Ağustos 2026)
// =====================================================================
// ⚠️ HENÜZ CANLI DEĞİL — `arac/girdi.py` GIRDI_DOSYALARI'na EKLENMEDİ.
// ⚠️ `data/yerlesimler_kirim.js` AYRI DOSYADIR, ona dokunulmadı.
//
// ── NİÇİN VAR ────────────────────────────────────────────────────────
// `oturumlar/PETEK-NOKTA-ILERLEME.md` §③'teki "en aç 20 bölge" listesinin
// ilk beşi. Ve p5 partisinin İKİ GÖRSELİ bu bölgelerin haritada ne ürettiğini
// birebir gösteriyor:
//
//   p5/H-0007  "yıldız şeklinde üçken üçken görünümler" — 1517-01-02,
//              görsel çerçevesi 29,41-31,90K / 37,35-40,14D
//   p5/H-0009  "işte bozuk görüntülere bir örnek daha" — 1517-07-12,
//              görsel çerçevesi 20,07-23,24K / 41,93-44,99D
//
// 🔴 İKİSİ DE PETEK ARTEFAKTI, ve sebebi ölçüldü:
//   H-0007 yıldızının merkezinde (30,5K/38,5D) EN YAKIN NOKTA 268 KM ötede.
//          Altı petek oraya 268-395 km'den uzanıyor: Maan 268 · Kerak 278 ·
//          Amman 293 · Tebük 301 · Kudüs 342 · Nefud çölü 345. Altı uzun ince
//          Voronoi dilimi tek noktada buluşunca çıkan şekil YILDIZDIR.
//   H-0009 kamasının merkezinde (21,6K/43,5D) en yakın nokta 310 km (Tâif).
//   ⇒ Kusur veride değil; `CLAUDE.md §2`nin ta kendisi.
//
//   box(29-33K / 37-43D) — yani kuzey Arabistan'ın TAMAMI — bugün SIFIR nokta.
//
// ── ÖLÇÜLMÜŞ ETKİ ────────────────────────────────────────────────────
//   H-0007 merkezi   268 km →  87 km   (3,1× yakın)   ← Vâdî Sirhân
//   H-0009 merkezi   310 km →  94 km   (3,3× yakın)   ← Necid güneybatısı
//   ③⑤ Hazar kuzeyi  185 km →  37 km   (5,1× yakın)   ← Rın kumulları
//   ④ Bâdiye 33K/40D 243 km → 180 km   (1,4× yakın)   ← Tedmür (KISMÎ, aşağıda)
//
// ── ÖN KOŞULLAR ──────────────────────────────────────────────────────
// ① maske: 7/7 nokta `motor_kara.geojson` İÇİNDE
// ② 3 km : 1597 noktalık evrene karşı en yakın çift 144,27 km (Tedmür ↔ Humus)
// ③ renk : memluk · fransa · sammar · suud · altinorda · rusya — ALTISI DA
//          renkler.py BOYALAR'ında tanımlı. YENİ RENK GEREKMİYOR.
// ④ 🔴 Değişmez 2 borcu SIFIR — bütün d:/v: uçları veride ZATEN VAR olan
//    kırılma günlerinden alındı (Şam · Nefud çölü · Necid içi kayıtlarından).
// ⑤ Değişmez 1: dört kayıt tam zincirli; ÜÇ kayıt KASTEN sahipsiz dolgudur
//    (aşağıda tek tek gerekçeli) — `CLAUDE.md` Değişmez 1'in "kasten boş"
//    kümesine katılır, sayaç 3 artar. **Bu bir delik DEĞİLDİR.**
//
// ── EKLENMEYENLER ────────────────────────────────────────────────────
// 🔴 HAMÂD (Şam-Bağdat bâdiyesi, ~32,6K/40,0D) — listenin ④. sırası
//    EKLENMEDİ ve sebebi `CLAUDE.md §3.5.1`: "bir sınır kayması önerildiğinde
//    İKİ UÇ DA ölçülür."
//      · Osmanlı yazarsam → kaynaksız olarak Osmanlı gövdesini çöle uzatırım
//      · devletsiz yazarsam → Suriye ile Irak'ın ARASINA beyaz bir delik açarım,
//        yani kullanıcının şikâyet ettiği "kopuk toprak parçası"nın yenisini
//    Hangisinin doğru olduğunu TDV'den ayıramadım (`necid`: aşiretler
//    "geleneksel idarelerinin devamı" ile Osmanlı hâkimiyetini tanıyor —
//    bu hâkimiyet mi tâbiyet mi, madde söylemiyor). **Kaynak bulunamadı;
//    ekleyeceğime atladım.** Cell ④ açık kalıyor, soru raporda yazılı.
//    📌 Tedmür yine de bu hücreyi 243 km'den 180 km'ye çekiyor.
// 🔴 SARAYCIK (Yayık, ~47,5K/51,75D) — TDV'de MÜSTAKİL MADDE YOK
//    (`saraycik` slug'ı "Arama - TDV İslâm Ansiklopedisi" döndürüyor).
//    Yalnız içerik geçişi var: "Sarayçık şehriydi", Nogay ordasının kışlağı,
//    XV-XVI. yüzyıl. Terk/yıkılış tarihi yok ⇒ dönem yazılamaz. ATLANDI.
// 🟡 HÂİL — EKLENMEDİ çünkü **ZATEN VAR** (yerlesimler.js:829, 27,521/41,691).
//    Aday listeme yazmıştım; 3 km ölçümü 0,46 km'de yakaladı. Envanter
//    kutumu 28K'nın altına indirmediğim için gözden kaçmıştı — ölçüm
//    yakaladı, kayıt değil.
// 🟡 BÎŞE (Bisha) — TDV'de madde YOK (`arama/?q=bîşe` yalnız `biset`,
//    `zeyd-b-amr`, `darulerkam` döndürüyor). Yerine coğrafî dolgu kondu.
//
// ── TDV SLUG TURU (`<title>` ile sınandı) ────────────────────────────
//   CANLI : tedmur · dumetulcendel · cevf · teyma · necid · residiler
//   ÖLÜ   : hail · saraycik · bise
//   📌 `hail` ölü ama Hâil'in kendisi `residiler` maddesinde: Reşîdî
//      emirliğinin merkezi, 1835 kuruluş, 1921 Suud yenilgisi, "Osmanlı
//      hâkimiyetini kabul etti".
// =====================================================================

window.YERLESIMLER_SEYREK = [

// ── ① BÂDİYE / ŞAM ÇÖLÜ ──────────────────────────────────────────────
// TDV `tedmur`: "XVI. yüzyıldan itibaren Şam eyaletine bağlı bir idarî
// merkez". Yani burası tâbi ya da aşiret toprağı DEĞİL, doğrudan Osmanlı
// idaresidir — çöl grubunun tek Osmanlı kaydı bu.
// Zincir Şam'ın birebir aynısı (yerlesimler.js:Şam), dört kırılma günü de
// oradan: 1516-09-27 · 1918-10-01 · 1832-06-15 · 1841-02-25.
// ⚠️ TDV XVIII. yy ilk yarısında Safed-Sayda-Beyrut eyaletine geçtiğini de
//    söylüyor; bu İDARÎ bir kademe değişimi, SAHİPLİK değişimi değil —
//    m: alanı bu yüzden "Şam"da bırakıldı, dönem açılmadı.
{ ad:"Tedmür (Palmyra)", kur:"-1075-12-31", kesinlik:"onyil", neden:"UMIT 19 KASIM · tarihçe aktarımı (data/sehir_tarihce_umit19_osm_3.js 'tedmur-umit19'): kur: kaynaklı kuruluş/ilk tanık tarihi (tarihçe nicelik=ilk_anilis) — KURULUŞ DEĞİL, İLK YAZILI TANIK: haritada görünme için ALT SINIR (Şırnak kalıbı, Emre kararı 14 Ekim 2026). Kaynak: TDV İslâm Ansiklopedisi, TEDMÜR maddesi, https://islamansiklopedisi.org.tr/tedmur (tarayıcıda okundu, 19 Kasım 2026). Öncesi sahip zinciri tarihçenin kaynaklı sahip kaydından devralındı (BEYANLI).",kaynak:"TDV, madde: suriye — Han Meysalun (Temmuz 1920) ile Faysal'ın Şam hükûmetine son verilip Fransız manda idaresinin kurulması. Gün: 24 Temmuz 1920 (Meysalun). Künye `suriye-lubnan-mandasi` penceresi 1920-07-01 AY hassasiyetlidir (künyenin kendi beyanı); veri kaynaklı GÜNÜ kullanır.", tur:"sehir", lat:34.550, lon:38.270, g:0, k:4, m:"Şam",
  s:[{f:"-1075-12-31",t:"0260-01-01",d:"__BOSLUK__",kesinlik:{f:"onyil",t:"onyil"},kaynak:"TARİHÇE DEVRALMA (sehir_tarihce_umit19_osm_3.js 'tedmur-umit19') · TDV İslâm Ansiklopedisi, TEDMÜR maddesi, https://islamansiklopedisi.org.tr/tedmur (tarayıcıda okundu, 19 Kasım 2026)"}, {f:"0260-01-01",t:"0272-01-01",d:"palmira",kesinlik:{f:"yil",t:"yil"},kaynak:"MS0-600-AVRUPA 24 Ekim 2026 · TDV Tedmür (islamansiklopedisi.org.tr/tedmur, okundu 24.10.2026): Valerianus’un 260’ta Edessa savaşında esir alınmasının ardından Üzeyne (Odenathus) Tedmür’de bağımsızlığını ilân etti (260 yılı sonrası olaylar zinciri; gün yok); «272’de İmparator Aurelianus, Tedmür’ü ele geçirdi ... şehir ... tahrip edildi ve Tedmür Krallığı sona erdi». · BEYAN: künye t=0273 (Britannica ’Palmyra’ yıkım yılı) TDV’nin 272 yakalama yılından 1 yıl sonradır; dönem t TDV’ye göre 272 alındı (künye içinde kalır). f TDV’de ’260’tan sonra’; yıl hassasiyeti."},{f:"0272-01-01",t:"0395-01-01",d:"roma-imp",kesinlik:{f:"yil",t:"yil"},kaynak:"ZINCIR-AVRUPA3 24 Ekim 2026 · f: TDV Tedmür (islamansiklopedisi.org.tr/tedmur, okundu 24.10.2026): «İmparator Aurelianus, Tedmür’ü ele geçirince» … «şehir İmparator Aurelianus’un emriyle tahrip edildi ve Tedmür Krallığı sona erdi» (272; devir günü yok) · t: TDV Bizans (islamansiklopedisi.org.tr/bizans): Theodosios’un ölümünden sonra «imparatorluk iki oğlu Arkadios ve Honorios arasında Doğu ve Batı Roma olmak üzere ikiye ayrıldı» (395; gün TDV’de yok, yıl hassasiyeti). · BEYAN: 272-395 arası Tedmür’ün sahibini TDV ayrıca söylemez; Roma hâkimiyeti Aurelianus fethinden çıkarım (yıl hassasiyeti)."},{f:"0395-01-01",t:"0634-03-07",d:"bizans",kesinlik:{f:"yil",t:"yil"},kaynak:"ZINCIR-AVRUPA3 24 Ekim 2026 · TDV Tedmür: «İslâm’dan önce Tedmür, Bizans ve müttefiki Gassânîler’in hâkimiyetindeydi»; Iustinianos (527-565) «Tedmür surlarını tamir ettirdi». f: TDV Bizans 395 bölünmesi (yıl). t: TDV Tedmür: «Hâlid b. Velîd tarafından barış yoluyla fethedildi (13/634)»; 13 H = 634-03-07..635-02-24 (tablo, Jülyen sayı; atlas hicrî kuralı: kesişimin ilk günü, yıl hassasiyeti). · BEYAN: Gassânî müttefikliği Bizans içi idare sayıldı; Sâsânî işgali (613-628) Tedmür özelinde kaynakta yok, yazılmadı."},{f:"0634-03-07",t:"0661-07-29",d:"hulefa-yi-rasidin",kesinlik:{f:"yil",t:"yil"},kaynak:"ZINCIR-AVRUPA3 24 Ekim 2026 · f: TDV Tedmür: «Hâlid b. Velîd tarafından barış yoluyla fethedildi (13/634)» (sonra ahdi bozan halk, Dihye b. Halîfe el-Kelbî’nin savaşla tekrar fethi — tarih yok, aynı dilim); Hâlid’in fethi Raşid halifeler devridir (TDV Muhammed: 632-06-08 başlangıcı). t: TDV Muaviye b. Ebû Süfyan: Kûfe’de biat 25 Rebîülevvel 41 / 29 Temmuz 661 (devlet günü; Tedmür’e özgü devir günü yok, BEYANLI YAKLAŞIKLIK)."},{f:"0661-07-29",t:"0750-08-05",d:"emevi",kesinlik:{f:"yil",t:"yil"},kaynak:"ZINCIR-AVRUPA3 24 Ekim 2026 · f: TDV Muaviye b. Ebû Süfyan (29 Temmuz 661, devlet günü, BEYANLI YAKLAŞIKLIK) · TDV Tedmür: Emevî dönemi 127/745’te Tedmür halkı Süleyman b. Hişâm’ın isyanını destekleyince «II. Mervân’ın emriyle» surların bir kısmı yıkıldı (Emevî idaresinin sürdüğünü gösterir) · t: TDV Emeviler: Mervân Mısır’da öldürüldü (26 Zilhicce 132 / 5 Ağustos 750; devlet sonu günü, Tedmür’e özgü gün yok, BEYANLI YAKLAŞIKLIK)."},{f:"0750-08-05",t:"1281-01-01",d:"__BOSLUK__",kesinlik:"yil",kaynak:"ZINCIR-AVRUPA3 24 Ekim 2026 · BEYANLI BOŞLUK (arandı, bulunamadı): TDV Tedmür (islamansiklopedisi.org.tr/tedmur, tam metin okundu 24.10.2026) 750 sonrası için yalnız şunu söyler: 132/749’da halk Abbâsîler’e karşı Ebü’l-Verd Meczee b. Kevser el-Kilâbî’nin safında yer aldı; 702/1303’te Memlûk-İlhanlı savaşı «Tedmür yakınlarında» oldu — şehrin sahibi bu cümlelerde yok. Fâtımî/Selçuklu/Bûrî/Zengî/Eyyûbî hâkimiyeti TDV Tedmür’de geçmez. WebSearch’te Tedmür Kalesi’nin Eyyûbî (Muhammed b. Şirkûh kulesi, 573/1177 yazıtı) ya da Memlûk yapımı olduğu ikincil/Vikipedi düzeyinde bulundu; kaynak kuralını (Vikipedi tek dayanak olamaz) karşılamadığı için YAZILMADI. ABİ MERKEZ merdiveni (Şam): Şam’ın kendi zinciri 750-1000 arası __BOSLUK__’tur (yerlesimler.js Şam), dolayısıyla merkezin boşluğu yerin boşluğunu getirir; 1000-1281 için Tedmür’ün Şam’a bağlılığını gösteren kaynak (TDV Tedmür susuyor) bulunamadığından zincir devralınmadı. Aranan: EI2 «Tadmur», Sourdel-Thomine/Elisséeff, Nūr al-Dīn dönemi Tedmür; ERİŞİLEMEDİ."},{f:"1281-01-01",t:"1516-09-27",d:"memluk",kaynak:"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin kapanış kırılmasını anlatan kronoloji maddesi «Şam'ın (Dımaşk) Osmanlı hâkimiyetine girişi» (1516-09-27, yer kolu) kaynağı — TDV İslâm Ansiklopedisi: selim-i · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil"},{f:"1923-07-24",t:"1925-01-01",d:"sam-devleti",kaynak:"The Statesman's Year-Book 1922, s. 1378 (archive.org in.ernet.dli.2015.110060, OKUNDU): «Government of Damascus (Hama, Homs, Damascus, and the Hauran)» · başlangıç 24.7.1923 Lozan imzası (LOZAN-1223: öncesi isg:) · bitiş 1.1.1925: künye (5.12.1924 tarih 2980 sayılı karar, yürürlük 1.1.1925; Yamaç dn. 15, Demirel s. 77) · A. H. Hourani, Syria and Lebanon (1946) s. 172-173 (OKUNDU): 1925 başından Şam ve Halep tek Suriye Devleti · ABİ MERKEZ: Humus (BEYANLI) · levant-3012 30.12.2026"},{f:"1925-01-01",t:"1946-04-17",d:"suriye-lubnan-mandasi",kaynak:"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin açılış kırılmasını anlatan kronoloji maddesi «Han Meyselûn — Faysal dönemi bitti, Suriye Fransız mandasına geçti» (1920-07-24, yer kolu) kaynağı — TDV `suriye` — AYNEN: \"Temmuz 1920'de Beyrut-Şam arasında Han Meyselûn'da Fransızlar'ın Suriyeliler'i ağır bir yenilgiye uğratmasının ardından Suriye'de Faysal dönemi sona erdi\" · TDV `hasimiler--hasan` — AYNEN: \"İki taraf arasında 24 Temmuz’da cereyan eden Meyselûn Savaşı’nın ardından Fransızlar Şam’ı işgal edip Suriye’deki Hâşimî krallığına son verdiler.\" · hassasiyet: GÜN · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil · başlangıç 1.1.1925: Şam ve Halep tek Suriye Devleti oldu, A. H. Hourani, Syria and Lebanon (1946) s. 171-173 (OKUNDU): «As from January, 1925»; gün 2980 sayılı karardan (künye), sonrası manda künyesinde sürer (BEYANLI) · levant-3012 30.12.2026", ic_not:"başlangıç alt devletin bitişidir (levant-3012); eski not: Lozan imza günü yalnız önceki dilimin başıdır"},{f:"1946-04-17",t:"1958-02-22",d:"suriye-cumhuriyeti-1946",kaynak:"DEVRALMA (DUNYA-1102 D adımı, 2 Kasım 2026): künye suriye-cumhuriyeti-1946 f ucunun kaynağı — TDV İslâm Ans. 'Suriye' https://islamansiklopedisi.org.tr/suriye (1946 bahar, Şubat 1958 BAC) ; Office of the Historian https://history.state.gov/countries/syria (8.9.1944, 22.2.1958) ; https://history.state.gov/historicaldocuments/frus1946v07/d609 (Nisan 1946 tahliye) · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil · önceki kaynak yasak listede, değiştirildi: Library of Congress Syria/Lebanon Country Studies; Britannica 'Syria', 'Lebanon'"},{f:"1958-02-22",t:"1961-09-28",d:"birlesik-arap-cumhuriyeti",kaynak:"DEVRALMA (DUNYA-1102 D adımı, 2 Kasım 2026): künye birlesik-arap-cumhuriyeti f ucunun kaynağı — TDV İslâm Ansiklopedisi, 'Mısır' — «1 Şubat 1958'de Mısır ve Suriye Birleşik Arap Cumhuriyeti adı altında birleşti.» · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil · önceki kaynak yasak listede, değiştirildi: Library of Congress Syria/Lebanon Country Studies; Britannica 'Syria', 'Lebanon' (BAC 22 Subat 1958; Suriye ayrilisi 28 Eylul 1961)"},{f:"1961-09-28",t:"2000-12-31",d:"suriye-arap-cumhuriyeti",kaynak:"DEVRALMA (DUNYA-1102 D adımı, 2 Kasım 2026): künye suriye-arap-cumhuriyeti f ucunun kaynağı — Office of the Historian https://history.state.gov/countries/syria (28.9.1961 ayrılık, 10.10.1961 tanıma) ; TDV İslâm Ans. 'Suriye' (Eylül 1961 ihtilâl) · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil · önceki kaynak yasak listede, değiştirildi: Library of Congress Syria/Lebanon Country Studies; Britannica 'Syria', 'Lebanon'"}], isg:[{f:"1918-10-23",t:"1920-07-24",d:"suriye-arap-kralligi",kaynak:"Allenby raporu 28.6.1919, London Gazette 31498, s. 10191 (OKUNDU): Doğu bölgesi: Güney ve Batı bölgelerinin doğusundaki bütün kazalar (yönetici Ali Rıza Rikâbî, Şam); Fransa dilimi yanlıştı (Fransızlar 1920'ye dek iç Suriye'de yoktu) · gezi-arap4 30.12.2026 · önceki gün 1918-10-01 · DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin açılış kırılmasını anlatan kronoloji maddesi «Şam'ın kaybı» (1918-10-01, yer kolu) kaynağı — TDV İslâm Ansiklopedisi: dimask · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil · LOZAN-1223: s:'den isg:'ye taşındı (de jure Osmanlı Lozan'a kadar) · gün: TDV «Suriye» 23 Ekim (bölge ayrımı); London Gazette 31498 s. 10191 (OKUNDU) aynı ayrım için 22 Ekim der; TDV günü tutuldu, çelişki Ç-OETA-1918 (BEYANLI) · bitiş 24.7.1920: Meyselûn günü (TDV hasimiler--hasan), yere özgü tanık yok (BEYANLI) · levant-3012 30.12.2026"},{f:"1920-07-24",t:"1920-09-01",d:"suriye-lubnan-mandasi",kaynak:"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin açılış kırılmasını anlatan kronoloji maddesi «Han Meyselûn — Faysal dönemi bitti, Suriye Fransız mandasına geçti» (1920-07-24, yer kolu) kaynağı — TDV `suriye` — AYNEN: \"Temmuz 1920'de Beyrut-Şam arasında Han Meyselûn'da Fransızlar'ın Suriyeliler'i ağır bir yenilgiye uğratmasının ardından Suriye'de Faysal dönemi sona erdi\" · TDV `hasimiler--hasan` — AYNEN: \"İki taraf arasında 24 Temmuz’da cereyan eden Meyselûn Savaşı’nın ardından Fransızlar Şam’ı işgal edip Suriye’deki Hâşimî krallığına son verdiler.\" · hassasiyet: GÜN · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil · LOZAN-1223: s:'den isg:'ye taşındı (de jure Osmanlı Lozan'a kadar) · bitiş 1.9.1920: yerel devletlerin kuruluşu (m-978402; Büyük Lübnan için gün, Şam ve Halep için yalnız ay okundu, BEYANLI) · levant-3012 30.12.2026"},{f:"1920-09-01",t:"1923-07-24",d:"sam-devleti",kaynak:"The Statesman's Year-Book 1922, s. 1378 (archive.org in.ernet.dli.2015.110060, OKUNDU): «Government of Damascus (Hama, Homs, Damascus, and the Hauran)» · başlangıç 1.9.1920: Halep ve Şam hükûmetleri «created in September, 1920» (A. H. Hourani, Syria and Lebanon (1946) s. 171-173 (OKUNDU)), gün yalnız Büyük Lübnan için kesin; künye günü (yalnız ay teyitli, BEYANLI) · bitiş 24.7.1923 Lozan imzası (LOZAN-1223: öncesi isg:) · ABİ MERKEZ: Humus (BEYANLI) · levant-3012 30.12.2026"}],
  d:[{f:"1516-09-27",t:"1923-07-24", ic_not:"LOZAN-1223: de jure Osmanlı Lozan'a (24.07.1923) kadar (Emre kararı); önceki d: ucu 1516-09-27..1918-10-01; fiilî işgal ve idare isg: katmanında"}],
  v:[{f:"1832-06-15",t:"1840-12-29",k:"Mısır (İbrâhim Paşa)",statu:"vassal",kid:"misir-kavalali",kaynak:"Bitiş: Correspondence relative to the Affairs of the Levant, Part III (1841, İngiliz Parlamentosu belge neşri; OKUNDU), General Jochmus'un raporu: İbrâhim Paşa 29 Aralık 1840'ta Şam'ı boşalttı, Baalbek süvarisi padişahın idaresini kurmak için şehre girdi. Şam'a bağlı ya da Halep-Şam yolunda; kendi günü metinde yok, Şam'ın günü kullanıldı (ABİ MERKEZ: Şam; BEYANLI YAKLAŞIKLIK) · gezi-arap6 30.12.2026 · önceki: TDV Islam Ansiklopedisi, İbrâhim Paşa, Kavalalı maddesi (islamansiklopedisi.org.tr/ibrahim-pasa-kavalali, 13.11.2026 okundu): «16 Haziran’da Şam’ı zaptedip Humus üzerine yürüdü» [BEYANLI: bölge (Suriye) kaynağıdır, Tedmür adı geçmez; TDV Tedmür maddesi 1832-41 dönemini yazmaz; kaynak 16 Haziran der, atlas f=15 Haziran] ; TDV Islam Ansiklopedisi, İbrâhim Paşa, Kavalalı maddesi (islamansiklopedisi.org.tr/ibrahim-pasa-kavalali, 13.11.2026 okundu): «27 Kasım’da Mehmed Ali Paşa, Mısır’ın kendi hânedanına irsen intikal eden idare hakkıyla yetinmek zorunda kaldı» [BEYANLI: 1840 sonu geri çekilme; atlas t=1841-02-25 kaynakta yok]"}] },

// ── ②③ KUZEY NECİD / CEVF — p5/H-0007 YILDIZININ İLACI ──────────────
// TDV `dumetulcendel` (+ `cevf` aynı maddeye gider): "Kuzey Arabistan'da
// Hicaz-Suriye kervan yolu üzerinde"; geç Osmanlı devrinde "hâkimiyet
// Vehhâbîler'in eline geçti", Şammar emîri Talâl ve Ruvale'den Nûri b.
// Şa'lân dönem dönem elinde tuttu; 1921'de Abdülazîz b. Suûd ilhak etti.
// ⇒ Zincir, Hâil kaydının (yerlesimler.js:829) BİREBİR aynısı: 1836 öncesi
//   sahipsiz (aşiret), 1836-1921 sammar, 1921-11-02'den suud.
//   Hâil zaten Şammar'ın başkenti; aynı emirliğin iki ucu aynı zinciri taşır.
// 📌 `d:`/`v:` HİÇ YOK ⇒ bu kayıt tek bir kırılma bile üretmiyor.
{ ad:"Dûmetülcendel (Cevf)", tur:"sehir", lat:29.812, lon:39.868, g:0, k:0, d:[],
  kasitli_bosluk:true,bos:"devletsiz", neden:"TDV `necid`: bölgede merkezî devlet yok, aşiret idaresi; 1836 öncesi sahipsizlik KASITLI",
  s:[{f:"1836-01-01",t:"1921-11-02",d:"__BOSLUK__",kaynak:"TDV dumetulcendel: geç Osmanlı devrinde hâkimiyet Vehhâbîler'in eline geçti, Şammar emîri Talâl ve Ruvale'den Nûri b. Şa'lân dönem dönem elinde tuttu — TDV 19. yy. hâkimini tek devlet olarak VERMİYOR, yalnız 1921 Suûdî ilhakını tarihliyor; eski s:sammar 1836-1921 Hâil zincirinden çıkarımdı ve kaldırıldı, devlet künyesi yazılmadı (kaynak yetersiz; Teymâ ile aynı beyan) · Emre kararı 13 Ekim 2026"},{f:"1921-11-02",t:"1932-09-18",d:"suud-ucuncu",kaynak:"TDV Islam Ansiklopedisi, Dûmetülcendel maddesi (islamansiklopedisi.org.tr/dumetulcendel, 13.11.2026 okundu): «Ancak 1921 yılında Abdülazîz b. Suûd Dûmetülcendel’i topraklarına kattı.» [yıl düzeyinde; atlas f=1921-11-02 gün kaynakta yok; t=1932-09-18 (Suudi Arabistan ilanı) bu maddede yok] ; TDV Islam Ansiklopedisi, Dûmetülcendel maddesi (islamansiklopedisi.org.tr/dumetulcendel, 13.11.2026 okundu): «Hadde Antlaşması’yla Dûmetülcendel Necid’e bağlandı (2 Kasım 1925)»"},{f:"1932-09-18",t:"2000-12-31",d:"suudi-arabistan",kaynak:"DEVRALMA (DUNYA-1102 D adımı, 2 Kasım 2026): künye suudi-arabistan f ucunun kaynağı — OH saudi-arabia — 'The name of the state was changed to the Kingdom of Saudi Arabia by a decree of September 18, 1932.' · TDV suudi-arabistan (gün vermiyor) · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil · önceki kaynak yasak listede, değiştirildi: Encyclopaedia Britannica ilgili ülke/tarih maddesi; Office of the Historian, Milestones; Library of Congress Country Studies"}] },

// 🔴 KASTEN SAHİPSİZ DOLGU — ve yıldızı asıl kesen nokta budur (merkeze 87 km).
// Vâdî Sirhân, TDV `dumetulcendel`de "Vâdissirhân-Suriye kervan yolları"
// diye geçen çöl koridorudur; Ruvale aşiretinin otlağıdır, hiçbir devletin
// idaresinde değildir. TDV `necid` genel hükmü: "bu coğrafyada tarihte etkin
// olmuş bir devlet ortaya çıkmamıştır."
// ⚠️ Sahipsizliği KASITLIDIR (`Rub'ul Hâlî kuzeyi` ile aynı sınıf). Osmanlı
//    gövdesinin Maan'dan doğuya 270 km fırlamasını kesen şey tam olarak
//    buranın BOŞ olmasıdır — dolduran her sahiplik yıldızı geri getirir.
{ ad:"Vâdî Sirhân", kaynak:"Ababsa, Myriam (ed.), Atlas of Jordan, Presses de l'Ifpo, 2013, «The Hashemites and the Creation of Transjordan» (books.openedition.org/ifpo/5010)", tur:"bolge", lat:31.000, lon:37.800, g:0, k:0, d:[], s:[{f:"1932-09-18", t:"2000-12-31", d:"suudi-arabistan", kaynak:"Ababsa, Myriam (ed.), Atlas of Jordan, Presses de l'Ifpo, 2013, «The Hashemites and the Creation of Transjordan» (books.openedition.org/ifpo/5010, okundu 27.12.2026): «The British reached an agreement in November 1925, in Hadda, with Abd al-Aziz b. Saud … who obtained the region of Kaf, in the Nejd, and most of the Wadi Sirhan in exchange for the territories surrounding Ma‘an.» · TDV dumetulcendel: «Hadde Antlaşması’yla Dûmetülcendel Necid’e bağlandı (2 Kasım 1925)» (başka kayıttan; bu oturumda TDV GET 403, yeniden okunmadı) · BEYANLI: Ifpo Vâdî Sirhân'ın ÇOĞUNU (most of) Necd'e verir; nokta (31.0K 37.8D) Necd yakasındadır, hat koordinatı atlas D hattından, antlaşma metni OKUNMADI; f=1932-09-18 Suudi Arabistan Krallığı ilanı (1925-11→1932 Necd dönemi bu kayıtta yazılmadı) · POST-IT #428 (27 Aralık 2026): nokta (31.0K 37.8D) Hadda Antlaşması (2 Kasım 1925) hattının Necd yakasında (atlas hattı d1938-urdun-emirli-suudi-arabis; antlaşma metni OKUNMADI). Zincir ABİ MERKEZ Dûmetülcendel; başlangıç Suudi Arabistan Krallığı ilanı 1932-09-18 (o kayıttan). BEYANLI YAKLAŞIKLIK."}], kasitli_bosluk:true, bos:"kabile", neden:"Vâdî Sirhân, Suriye Çölü'nde Rüvele/Anize gibi bedevi aşiret konfederasyonlarının denetimindeydi; Osmanlı idaresi güzergah üzerindeki durak noktalarıyla sınırlıydı." },

// TDV `teyma`: "Kuzeybatı Arabistan'da tarihî bir şehir"; son bağımsız
// emîrinin 1950'de ölümüne kadar yerel emîrler elinde. XIX. yy'da Şammar
// nüfuzundadır ⇒ Hâil/Dûmetülcendel zincirinin aynısı.
{ ad:"Teymâ", tur:"sehir", lat:27.632, lon:38.545, g:0, k:0, d:[],
  kasitli_bosluk:true,bos:"kabile", neden:"TDV `teyma`: 1830'dan itibaren yarı bağımsız Rummân emîrleri; son bağımsız emîr 1950'de öldü — yerel emîrlik, devlet idaresi yok; 1836-1921 beyanlı boşluk",
  s:[{f:"1836-01-01",t:"1922-06-21",d:"__BOSLUK__",kaynak:"TDV teyma: 'Teymâ, 1830 yılından itibaren yarı bağımsız halde Rummân ailesine mensup emîrler arasında sık sık el değiştirdi' — Şammar hâkimiyetine dair TDV'de ifade YOK; eski s:sammar 1836-1921 Hâil zincirinden çıkarımdı ve kaldırıldı, devlet künyesi yazılmadı (kaynak yetersiz) · SIRADA-C 0082/H-0098, Emre kararı 13 Ekim 2026"},{f:"1922-06-21",t:"1932-09-18",d:"suud-ucuncu",kaynak:"Philby, Arabia (Londra, 1930), s. 287: Hayber ve Teymâ 1922 yazında işgal edildi, doğrudan idareye alındı (OKUNDU); gün metinde yok, yazın başı yazıldı (BEYANLI) · gezi-arap4 30.12.2026 · önceki: ÇELİŞKİ — TDV Islam Ansiklopedisi, Teymâ maddesi (islamansiklopedisi.org.tr/teyma, 13.11.2026 okundu): «Teymâ, 1830 yılından itibaren yarı bağımsız halde Rummân ailesine mensup emîrler arasında sık sık el değiştirdi.» ; TDV Islam Ansiklopedisi, Teymâ maddesi (islamansiklopedisi.org.tr/teyma, 13.11.2026 okundu): «Abdülkerîm b. Rummân’ın yakın akrabaları tarafından katledilmesinin (1950) ardından Teymâ, Suûdî hâkimiyetine geçti»"},{f:"1932-09-18",t:"2000-12-31",d:"suudi-arabistan",kaynak:"DEVRALMA (DUNYA-1102 D adımı, 2 Kasım 2026): künye suudi-arabistan f ucunun kaynağı — OH saudi-arabia — 'The name of the state was changed to the Kingdom of Saudi Arabia by a decree of September 18, 1932.' · TDV suudi-arabistan (gün vermiyor) · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil · önceki kaynak yasak listede, değiştirildi: Encyclopaedia Britannica ilgili ülke/tarih maddesi; Office of the Historian, Milestones; Library of Congress Country Studies"}] },

// ── ④ HİCAZ-NECİD ARASI — p5/H-0009 KAMASININ İLACI ─────────────────
// 🔴 KASTEN COĞRAFÎ DOLGU (`Necid içi`, `Nefud çölü`, `Rub'ul Hâlî kuzeyi`
// ile aynı sınıf ve aynı adlandırma geleneği). Bîşe/Ranye/Türbe için TDV'de
// madde YOK; uydurma yerleşim adı yazmaktansa coğrafî tanım kullanıldı.
// Zincir `Necid içi` kaydının birebir aynısı — güney Necid'de Suûdî
// hâkimiyeti 1744'ten itibaren kaynaklıdır (TDV `necid`: 1744 ittifakı,
// 1891 Reşîdî sürgünü, 1902 Riyad'ın geri alınışı).
// İki kırılma günü (1818-09-09 · 1824-06-01) `Necid içi`de zaten var.
// 🔴 EMEKLİ — 18 Ağustos 2026, Emre'nin onayıyla (dolgu noktası ölçümü).
//    Kaldırılınca toprak: OSMANLI'ya gider (4p, tâbi)
//    Gerekçe: A1 yarıçap tavanı (uret_petek.py:699) dolgunun işini yapısal
//    olarak yapıyor; bu nokta emilmeyi önlemek için konmuş bir HİLEYDİ ve
//    uret_petek.py:696 zaten emekli edilebileceklerini yazıyordu.
//    Ölçüm: arac/olc_ekleyici.py · scratchpad/olc_dolgu.py
//    ⚠️ SİLİNMEDİ, YORUMLANDI — araştırılmış veri geri alınabilir olmalı.
// { ad:"Necid güneybatısı", tur:"bolge", lat:21.500, lon:42.600, g:0, k:0, d:[],
//   kasitli_bosluk:true,bos:"devletsiz", neden:"TDV `necid`: 1744 öncesi bölgede etkin bir devlet ortaya çıkmamıştır",
//   s:[{f:"1744-01-01",t:"1818-09-09",d:"suud"},{f:"1824-06-01",t:"1891-01-01",d:"suud"},{f:"1891-01-01",t:"1902-01-15",d:"sammar"},{f:"1902-01-15",t:"1923-10-29",d:"suud"}],
//   v:[{f:"1818-09-09",t:"1824-06-01",k:"Mısır (İbrâhim Paşa)"}] },

// 🔴 EMEKLİ — 18 Ağustos 2026, Emre'nin onayıyla (dolgu noktası ölçümü).
//    Kaldırılınca toprak: BOŞ kalır
//    Gerekçe: A1 yarıçap tavanı (uret_petek.py:699) dolgunun işini yapısal
//    olarak yapıyor; bu nokta emilmeyi önlemek için konmuş bir HİLEYDİ ve
//    uret_petek.py:696 zaten emekli edilebileceklerini yazıyordu.
//    Ölçüm: arac/olc_ekleyici.py · scratchpad/olc_dolgu.py
//    ⚠️ SİLİNMEDİ, YORUMLANDI — araştırılmış veri geri alınabilir olmalı.
// { ad:"Necid güneyi", tur:"bolge", lat:21.000, lon:45.000, g:0, k:0, d:[],
//   kasitli_bosluk:true,bos:"devletsiz", neden:"TDV `necid`: 1744 öncesi bölgede etkin bir devlet ortaya çıkmamıştır",
//   s:[{f:"1744-01-01",t:"1818-09-09",d:"suud"},{f:"1824-06-01",t:"1891-01-01",d:"suud"},{f:"1891-01-01",t:"1902-01-15",d:"sammar"},{f:"1902-01-15",t:"1923-10-29",d:"suud"}],
//   v:[{f:"1818-09-09",t:"1824-06-01",k:"Mısır (İbrâhim Paşa)"}] },

// ── ⑤ HAZAR KUZEYİ — listenin 3. ve 5. sırası ───────────────────────
// 🔴 KASTEN COĞRAFÎ DOLGU. Volga ile Yayık (Ural) arasındaki Rın kumulları;
// Altın Orda'nın, sonra Nogay ve Kalmuk otlaklarının bozkırıdır. Zincir,
// 220 km güneybatıdaki `Kalmuk bozkırı` kaydının birebir aynısı.
// 📌 `d:`/`v:` yok ⇒ kırılma üretmiyor. Etki: 49K/47D'de en yakın nokta
//    185 km → 37 km (5,1× yakın).
{ ad:"Rın kumulları (Volga-Yayık arası)", tur:"bolge", lat:49.000, lon:47.500, g:0, k:0, d:[],
  s:[
     {f:"1281-01-01",t:"1481-01-01",d:"altinorda",kaynak:"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin kapanış kırılmasını anlatan kronoloji maddesi «Altın Orda Hanlığı'nın yıkılışı ve Kırım'ın yükselişi» (1502-06-01, taraf kolu) kaynağı — TDV İslâm Ansiklopedisi: altin-orda-hanligi · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil"},
     {f:"1481-01-01",t:"1634-01-11",d:"nogay",kaynak:"V. V. Trepavlov, İstoriya Nogayskoy Ordı, 2. bs., Kazan 2016, s.457: Volga Nogay ülkesinin sınırıydı; ilk kronik haberi 1481 (ganimet «Volga’nın ötesine, Nogaylara» taşındı) · GEZI-ALTINORDA-3012",kesinlik:"yil",ic_not:"BEYANLI YAKLAŞIKLIK: 1481 Nogayların Volga’nın doğusundaki ilk tanığıdır, yerleşme günü değildir. · GEZI-ALTINORDA-3012"},
     {f:"1634-01-11",t:"1771-01-16",d:"kalmuk-hanligi",kaynak:"V. V. Trepavlov, İstoriya Nogayskoy Ordı, 2. bs., Kazan 2016, s.366, 372: Kalmukların Ocak 1634 baskınından sonra Kanay’ın ulusu sağ kıyıya geçti; Khö-Örlük’ün ordugâhı 1632’den beri Volga’daydı · GEZI-ALTINORDA-3012",kesinlik:"ay",ic_not:"Kaynak ay verir (Ocak 1634, Jülyen); ayın ilk günü Gregoryen 11 Ocak. · GEZI-ALTINORDA-3012"},
     {f:"1771-01-16",t:"1917-03-15",d:"rusya",kaynak:"H. H. Howorth, History of the Mongols I, London 1876, s.575: Ubaşa 5 Ocak 1771’de Volga’nın sol kıyısındaki uluslarla göçtü · GEZI-ALTINORDA-3012",kesinlik:"gun",ic_not:"5 Ocak Jülyen = 16 Ocak 1771 Gregoryen. · GEZI-ALTINORDA-3012"},
     {f:"1917-03-15",t:"1917-11-07",d:"rusya-gecici-hukumet",kaynak:"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin açılış kırılmasını anlatan kronoloji maddesi «II. Nikolay tahttan çekildi, Rusya yönetimi Geçici Hükümet'e geçti (Mitau, Goldingen, Ani, Mestia, Zugdidi dahil)» (1917-03-15, taraf kolu) kaynağı — Abdication of Nicholas II, https://www.prlib.ru/en/node/683263 ; https://alphahistory.com/russianrevolution/abdication-of-nicholas-ii-1917/ ; Özel Transkafkasya Komitesi (Mart 1917) · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil"},
     {f:"1917-11-07",t:"1991-12-16",d:"sovyet-rusya",kaynak:"bulunamadı — TDV (rin kumulları/Ryn-peski), Treccani, Britannica 1911 ve genel arama denendi: bölgeye Sovyet Rusya idaresini gösteren akademik ansiklopedi maddesi bulunamadı (arama yalnız coğrafya/arkeoloji gösterdi; Litvanya Visuotine lietuviu enciklopedija Ryno smelynai maddesi yalnız alan verir)"},
     {f:"1991-12-16",t:"2000-12-31",d:"kazakistan",kaynak:"DEVRALMA (DUNYA-1102 D adımı, 2 Kasım 2026): künye kazakistan f ucunun kaynağı — https://adilet.zan.kz/eng/docs/Z910004400_ (resmî metin) ; https://e-history.kz/en/news/show/8081 · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil · önceki kaynak yasak listede, değiştirildi: Library of Congress Country Studies / Britannica ilgili ulke maddesi; bagimsizlik ilani gunu devletler dizini f degeri"}] },

// =====================================================================
// PARTİ 2b — RUMELİ / ANADOLU · kullanıcı maddelerinin coğrafyası
// =====================================================================
// Bu altı nokta seyreklik listesinin ilk 5'inde DEĞİL — yarıçapları 25-45 km,
// listenin eşiği 60 km+. Ayrıca ölçüldüler (ILERLEME.md §④, nokta bazlı) ve
// koordinatörün sevkindeki p2/p3 maddelerini kapatıyorlar.
//
// ⚠️ HEPSİNİN ZİNCİRİ EN YAKIN AYNI-KADERLİ KOMŞUSUNDAN BİREBİR KOPYADIR.
// Sebep tasarım kısıtı: bu oturum `olaylar*.js`e yazamıyor, dolayısıyla yeni
// bir kırılma günü açmak KAPATILAMAYACAK bir Değişmez 2 borcu doğururdu.
// Kullanılan günlerin hepsi veride zaten var:
//   1373-01-01 (Tatarpazarcığı·İhtiman) · 1363-01-01 (Gümülcine)
//   1466-06-01 (İlbasan) · 1463-06-01 (Travnik) · 1460-01-01 (İzvornik)
//   1345-01-01 (Biga) · 1908-10-05 · 1913-07-14 · 1920-05-27 · fetret günleri
// =====================================================================

// ── p2/H-0018 "Gümülcine koridoru tek noktadan birleşiyor" ──────────
// ÖLÇÜM: Gümülcine'nin 50 km'sinde BAŞKA HİÇ NOKTA YOKTU; ikinci en yakın
// Enez 72 km. Batı Trakya'yı tek petek temsil ediyordu — koridor görüntüsü
// doğrudan bunun sonucu. İki nokta ikinci-en-yakını 72 km → 43 km'ye çekiyor.
//
// TDV `iskece`: "Trakya'da, Karasu'nun 12 km doğusunda, Gümülcine'ye 57 km";
// fetih Hoca Sâdeddin'in Tâcü't-tevârîh'ine göre 775 (1373) — bazı eski
// kaynaklar 762 (1361) diyor. 1847'de Drama sancağı, Yenice-i Karasu kazası.
// 1912-13 Bulgar işgali, 10 Ağustos 1913 Bükreş ile Bulgaristan'a; 1919-20
// itilâf işgali; sonra Yunanistan, Lozan'la kesinleşti.
// ⇒ 1373-01-01 hem TDV'nin verdiği yıl hem VERİDE ZATEN VAR olan bir kırılma
//   günü. Tail (1913-07-14 → 1913-09-29 → 1920-05-27) Gümülcine'den birebir:
//   TDV'nin anlattığı Bulgar-işgal / itilâf / Yunan sırası tam olarak o.
// ⚠️ M-1721 (30 Ağu, ORHANGAZİ): "d:1913-09-29→1920-05-27" YEDİ YIL yanlışlıkla
// doğrudan Osmanlı gösteriyordu; bulgaristan-kralligi'ye çevrildi (İstanbul
// Antlaşması 1913-09-29, olaylar_ek5.js:404 zaten bu günü anlatıyor). GARBÎ
// TRAKYA HÜKÛMET-İ MÜSTAKİLLESİ (1913-08-31→1913-10-25) künyesi devletler.js'e
// açıldı ama bu iki tarih hiçbir olaylar*.js'de yok — Değişmez 2 borcu
// doğurmamak için 2 aylık dilim BİLEREK EKLENMEDİ, bkz. yerlesimler.js:1268.
{ ad:"İskeçe",isg:[{f:"1912-11-21",t:"1913-05-30",d:"bulgaristan-kralligi",kesinlik:{"f":"ay"},kaynak:"gün komşudan Gümülcine: 21 Kasım 1912 (S. Koçak, JUHIS 2/1, 2019, s. 11; atlasta kayıtlı, bu oturumda yeniden okunmadı) · bitiş: Londra Antlaşması (30 Mayıs 1913, imza günü) · GEZI-OSMANLI8-3112",ic_not:"Yerin kendi günü okunmadı; Bulgarlar Drama’yı 5 Kasım’da, Gümülcine’yi 21 Kasım’da aldı; İskeçe ikisinin arasındadır, 21 Kasım en geç gündür (BEYANLI YAKLAŞIKLIK). Londra Antlaşması’na dek hukuken Osmanlı toprağı; önceki dönem işgal taramasıyla gösterilir · GEZI-OSMANLI8-3112"},{f:"1919-10-15",t:"1920-05-22",d:"fransa-cumhuriyet",kaynak:"TDV bati-trakya: 'Fransız kuvvetlerinin Batı Trakya'yı işgali (15 Ekim 1919)'; bitiş = kaydın Yunan s: başlangıcı (Yunan devri). KUTU-C-1014"},{f:"1941-04-20",t:"1944-10-25",d:"bulgaristan-kralligi",kaynak:"f: Xanthippi Kotzageorgi, «Population Changes in Eastern Macedonia and in Thrace: the Legislative Initiatives of the Bulgarian Authorities (1941-1944)», Balkan Studies (Institute for Balkan Studies; https://ojs.lib.uom.gr/index.php/BalkanStudies/article/download/2796/2820): Bulgar ordusunun bölgeye girişi «from 20 April 1941 on»; altı vilayet Serez, Kavala, Drama, Evros, Ksanti, Rodopi (şehir bazında giriş günü kaynakta yok, bölge günü) · t: «The Usual Bulgarian Stratagems»: The Big Three and the End of the Bulgarian Occupation of Greek Eastern Macedonia and Thrace, European History Quarterly 29(3), 1999 s.323-336 (https://library.fes.de/libalt/journals/swetsfulltext/6224173.pdf): «The evacuation was reported complete by 25 October 1944», mütareke 28 Ekim 1944. Bulgar bölgesi USHMM Greece: Germany, Italy ve Bulgaria bölgelere ayırdı"}],neden:"Gumulcine ile AYNI kusur ve ayni care. Garbi Trakya notu ayni.",kaynak:"TDV `iskece` (200) + `gumulcine` govdesi. Gunler Gumulcine kaydiyla AYNI: 1913-05-30 Londra · 1920-05-27 kulliyattaki 'Gumulcine'nin isgali' maddesi. Iskece Gumulcine ile ayni idari ve askeri kaderi paylasti (27 km ara).", tur:"sehir", lat:41.140, lon:24.890, g:0, k:4, m:"Selanik",
  s:[{f:"1280-01-01",t:"1373-01-01",d:"bizans",kaynak:"1280 UZATMA (emrelic-bosluk-bizans-1122): f 1281-01-01 -> 1280-01-01. BEYANLI YAKLAŞIKLIK: 1280 yıl düzeyinde kabuldür, gün teyitsiz (KASA 26.12). Q1 VAR (Xantheia, ilk anilis 867) ve Q2 Bizans: Yunan Kultur Bakanligi Egnatia rotasi Xanthi sayfasi (culturalegnatia.culture.gov.gr/en/route-stops/xanthi): 1241'de Bizans'a donus; TDV iskece: II. Andronikos (1282-1328) basepiskoposluk yapti => 1280'de Bizans. Gun teyitsiz. · ÇELİŞKİ — TDV Islam Ansiklopedisi, İskeçe maddesi (islamansiklopedisi.org.tr/iskece, 13.11.2026 okundu): «İmparator II. Andronikos (1282-1328) burayı başpiskoposluk makamı haline getirdi.» ; TDV Islam Ansiklopedisi, İskeçe maddesi (islamansiklopedisi.org.tr/iskece, 13.11.2026 okundu): «1366’da ve daha sonraki yıllarda İskeçe ve civarı Uglješa prensliğinin sınırları dahilinde Sırplar’ın elinde bulunuyordu.» ; TDV Islam Ansiklopedisi, İskeçe maddesi (islamansiklopedisi.org.tr/iskece, 13.11.2026 okundu): «Modern çalışmalarda ise bu tarih 775 (1373) olarak gösterilir.»"},{f:"1402-08-20",t:"1410-02-13",d:"suleyman-celebi",kaynak:"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin kapanış kırılmasını anlatan kronoloji maddesi «Yanbolu Savaşı — Mûsâ Çelebi Edirne'ye girdi» (1410-02-13, taraf kolu) kaynağı — TDV İslâm Ansiklopedisi: musa-celebi · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil · başlangıç 20 Ağustos 1402: Süleyman Çelebi Gelibolu'ya ulaştı (TDV suleyman-celebi-emir); eski gün Ankara Savaşı'ndan (28 Temmuz) devralınmıştı. BALKAN-HARITA2-0101"},{f:"1410-02-13",t:"1410-06-15",d:"musa-celebi",kaynak:"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin açılış kırılmasını anlatan kronoloji maddesi «Yanbolu Savaşı — Mûsâ Çelebi Edirne'ye girdi» (1410-02-13, taraf kolu) kaynağı — TDV İslâm Ansiklopedisi: musa-celebi · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil"},{f:"1410-06-15",t:"1411-02-17",d:"suleyman-celebi",kaynak:"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin kapanış kırılmasını anlatan kronoloji maddesi «Emîr Süleyman'ın ölümü — Musa Rumeli'ye hâkim» (1411-02-17, taraf kolu) kaynağı — TDV İslâm Ansiklopedisi: musa-celebi · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil"},{f:"1411-02-17",t:"1413-07-05",d:"musa-celebi",kaynak:"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin açılış kırılmasını anlatan kronoloji maddesi «Emîr Süleyman'ın ölümü — Musa Rumeli'ye hâkim» (1411-02-17, taraf kolu) kaynağı — TDV İslâm Ansiklopedisi: musa-celebi · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil"},{f:"1913-05-30",t:"1913-09-01",d:"bulgaristan-kralligi",kaynak:"bitiş: S. C. Sediroğlu, «Lozan Görüşmelerine Giden Süreçte ve Lozan’da Batı Trakya», Troyacademy 7/1 (2022) 17-46 (dergipark article-file/2021345, okundu 30.12.2026; Bıyıklıoğlu’na dayanır): 1 Eylül 1913’te İskeçe ele geçirildi · GEZI-OSMANLI11-3112"},{f:"1913-09-01",t:"1913-10-25",d:"garbi-trakya",kaynak:"S. C. Sediroğlu, «Lozan Görüşmelerine Giden Süreçte ve Lozan’da Batı Trakya», Troyacademy 7/1 (2022) 17-46 (dergipark article-file/2021345, okundu 30.12.2026; Bıyıklıoğlu’na dayanır): 31 Ağustos’ta Gümülcine, 1 Eylül 1913’te İskeçe ele geçirildi · bitiş: TDV bati-trakya: «25 Ekim 1913’e kadar Bulgaristan’a teslimi şart koşulan» (Gümülcine kaydında; bu oturumda okunmadı) · GEZI-OSMANLI11-3112"},{f:"1913-10-25",t:"1920-05-22",d:"bulgaristan-kralligi",kaynak:"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin kapanış kırılmasını anlatan kronoloji maddesi «Gümülcine'nin işgali — Batı Trakya'nın kaybı» (1920-05-27, taraf kolu) kaynağı — TDV İslâm Ansiklopedisi: gumulcine · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil"},{f:"1920-05-22",t:"1973-06-01",d:"yunanistan",kaynak:"f: TDV bati-trakya 'Batı Trakya'nın Yunanlılar tarafından işgali günlerinde de (22 Mayıs 1920)' (eski 1920-05-27; LAB ENKLAV9 N12, KASA 4 Kasım 2026) | DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin açılış kırılmasını anlatan kronoloji maddesi «Gümülcine'nin işgali — Batı Trakya'nın kaybı» (1920-05-27, taraf kolu) kaynağı — TDV İslâm Ansiklopedisi: gumulcine · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil"},{f:"1973-06-01",t:"2000-12-31",d:"yunanistan-cumhuriyeti",kaynak:"Britannica 'Greece' (1973-06-01 cunta monarsiyi kaldirdi; 1974-12-08 referandum)"}],
  d:[{f:"1373-01-01",t:"1402-08-20"},{f:"1413-07-05",t:"1913-05-30"}] },

// Rodop'un kuzey yarısı Gümülcine ile Filibe arasında 120 km boştu.
// TDV `kircaali`: Arda üzerinde, Hasköy'ün 50 km güneyinde; yerleşim Türk
// kumandanı Kırca Ali'nin (tahminen 1371-1434) türbesi çevresinde gelişti,
// "Kırca Ali ilk defa 1482 tahrir kayıtlarında" 41 müslüman haneli köy olarak
// geçiyor. 1885'te Hasköy'den ayrılıp kaza oldu. 1913 Ağustos'unda kısa süre
// Garbî Trakya Hükûmeti, sonra BULGARİSTAN'a geçti.
// ⚠️ TAIL GÜMÜLCİNE'DEN FARKLI ve bilerek: Kırcaali Bulgaristan'da KALDI,
//    Yunanistan'a geçmedi. Gümülcine'nin 1913-09-29/1920-05-27 penceresi
//    buraya YAZILMADI — kopyala-yapıştır hatası değil, ölçülmüş fark.
// ⚠️ `kur:` YAZILMADI: TDV 1482 ilk tahrir kaydını veriyor ama yerleşim yeri
//    daha eski ve zincir komşularıyla AYNI olduğu için kur: haritada tek
//    piksel değiştirmez — uydurma bir kuruluş günü ise kalıcı yanlış olurdu.
//    (Akmescid ve Or Kapı'da verilen kararın aynısı, yerlesimler_kirim.js.)
// 🔴🔴 13 Ağustos 2026 · VERİ FETRET — YUKARIDAKİ KARAR ÖLÇÜLDÜ VE ÇÜRÜDÜ.
//    Emre'nin açık yetkisiyle `kur:"1482-01-01"` YAZILDI. Karar silinmedi,
//    DAMGALANDI: gerekçesi hâlâ okunabilir olsun, ama hangi ayağının
//    yanlış olduğu da görünsün.
//
//    ① "kur: haritada tek piksel değiştirmez" → 🔴 YANLIŞ. Motor `kur:`ı ÜÇ
//       yerde okuyor: uret_petek.py:2326 (kur günü gelmemiş noktanın peteğini
//       HİÇ ÇİZMEZ) · :2341 (komşuluk hesabına SOKMAZ) · :2366. Ayrıca
//       js/app.js:2706 · :2770 dizinde "kuruluş" diye GÖSTERİYOR.
//       ⇒ `kur:` bu noktada 1363-1482 arası peteği kaldırır ve o toprağı
//       `§2` gereği komşulara (Gümülcine · Filibe · Eski Zağra) bırakır —
//       ki 119 yıl boyunca DOĞRU olan davranış budur.
//    ② "uydurma bir kuruluş günü kalıcı yanlış olurdu" → ✓ HAKLI, ve bu
//       yüzden gün UYDURULMADI: 1482 TDV'nin verdiği TAHRİR KAYDIDIR.
//       ⚠️ Ama anlamı "bu yıl kuruldu" DEĞİL: 1482'de zaten 41 müslüman
//       haneli bir köydür, yani kuruluş daha erkendir. `kur:` burada
//       "EN GEÇ bu tarihte vardı" üst sınırıdır. Alt sınır Kırca Ali'nin
//       ölümü (~1434, türbe ondan sonra); TDV ikisi arasında bir gün
//       VERMİYOR ⇒ belgeli olan seçildi, tahmin edilen değil.
//    ③ Asıl kusur "hangi yıl fethedildi" DEĞİLDİ: veri şehri, adını verdiği
//       kişi DOĞMADAN sekiz yıl önce (Kırca Ali ~1371-1434) Osmanlı yapıyor
//       ve üstüne Fetret dönemlerini de yazıyordu. `§3.5` hayalet devlet
//       ailesinin YERLEŞİM tarafı.
//    ⇒ `d:` ve `s:` alanlarına DOKUNULMADI, bilerek: `d:1363` bu YERİN
//       sahipliğini söyler (doğru), `kur:1482` YERLEŞİMİN varlığını (doğru).
//       İkisi çelişmiyor. Ve `d:`yi 1482'ye çekmek YENİ BİR KIRILMA doğurur,
//       `Değişmez 2` madde ister — kazanç yok, borç var.
//    📌 KOORDİNATÖRE SEVK: aynı gerekçe Akmescid ve Or Kapı'da da kullanılmış
//       (yerlesimler_kirim.js). ①'in çürümesi oraları da ilgilendirir; o
//       dosya bu oturumun yetkisinde DEĞİL, dokunulmadı.
{ ad:"Kırcaali", tur:"sehir", lat:41.650, lon:25.370, g:0, k:4, m:"Edirne", kur:"1482-01-01",
  s:[{f:"1913-05-30",t:"1946-09-15",d:"bulgaristan-kralligi",kaynak:"hukukî devir: Londra Antlaşması, 30 Mayıs 1913, md. 2 (W. Miller, The Ottoman Empire and Its Successors (1923; archive.org ottomanempireitsmill, okundu 30.12.2026), s. 508-509): Sultan, Enez-Midye hattının batısındaki Avrupa topraklarını Arnavutluk dışında Balkan müttefiklerine bıraktı; S. Öztaş - Ş. Koçan, Humanitas 11 (2023), https://dergipark.org.tr/en/download/article-file/3042960 (okundu 30.12.2026), s. 276 aynı hükmü verir · eski (İstanbul Antlaşması, 29 Eylül 1913): de jure devir: İstanbul Antlaşması 29 Eylül 1913 (SINIR-BERLIN-0076 B3; TDV bulgaristan: 'Bulgaristan Batı Trakyası olarak adlandırılan Kırcaali … ilçeleri de Bulgaristan topraklarına dahil edildi'; TDV sayfası bu oturumda yeniden çekilmedi) · GEZI-OSMANLI8-3112",ic_not:"Başlangıç 1913-09-29’dan alındı: İstanbul Antlaşması yeri Bulgaristan’da bıraktı, ilk terk Londra’dır · GEZI-OSMANLI8-3112"},{f:"1946-09-15",t:"1990-11-15",d:"bulgaristan-halk",kaynak:"LoC Bulgaria Country Study"},{f:"1990-11-15",t:"2000-12-31",d:"bulgaristan-cumhuriyeti",kaynak:"LoC Bulgaria Country Study"}],
  isg:[{f:"1912-10-20",t:"1913-05-30",d:"bulgaristan-kralligi",kaynak:"Bulgar işgali (de facto) · f: Sinan Koçak, JUHIS 2(1) 2019 (dergipark 741217) s.9: '20 Ekim’de Bulgar askerinin Osmanlı ordusunu mağlup ederek Kırcaali’ye girdiği bilinmektedir' — ÇELİŞKİ BEYANI: aynı makale s.10'da Lesiçkof'tan '22 Kasım 1912’de Bulgar askeri Kırcaali’yi ele geçirdi' aktarır; müfrezenin Gümülcine'ye (21 Kasım teslim) çekilişi anlatı sırasıyla 20 Ekim'i destekler · t: Londra; 1913-05-30 → 1913-07-14 arası (Osmanlı d:) eski kaydın sorunudur, dokunulmadı (KUTU-H6-1015, 0076/H-0151)",ic_not:"Bitiş Londra Antlaşması’dır (30 Mayıs 1913). Bulgar ordusu Batı Trakya’dan 22-23 Temmuz 1913’te çekildi (Report of the International Commission… Balkan Wars (Carnegie, 1914; archive.org reportofinternat00inteuoft, okundu 30.12.2026), s. 134-135), ama metin Kırcaali’yi anmaz; o yaz kasabayı kimin tuttuğu okunmadı, Osmanlı geri alışı yazılmadı (BEYANLI) · GEZI-OSMANLI8-3112"}],
  d:[{f:"1482-01-01",t:"1913-05-30",ic_not:"Bitiş 1913-09-29’dan alındı. KURAL (genel koordinatör, 30.12.2026): hukukî sahip Londra Antlaşması’nın imzasına (30 Mayıs 1913) dek Osmanlı, öncesi isg: ile gösterilir · GEZI-OSMANLI8-3112"}] },

// ── p3/H-0016 "Dubrovnik enklavı" ───────────────────────────────────
// ÖLÇÜM: Dubrovnik'in kendi noktası VAR; enklav görüntüsü ARDINDAKİ
// boşluktan geliyor — ikinci en yakın nokta 43 km (Herseknovi). Dubrovnik
// ayrı bir devlettir (Ragusa Cumhuriyeti, `v:` haraçgüzâr) ve arkasında
// Osmanlı Hersek'i temsil eden hiçbir nokta yoktu; petek şişip ada gibi
// göründü. Trebinye ikinci-en-yakını 43 km → 22 km'ye indiriyor.
//
// TDV `trebinye`: "Bosna-Hersek'te tarihî bir şehir", güney Hersek'te
// Trebišnjica'nın iki yakasında; bölge 1466'da ele geçirildi, şehir 1699
// Karlofça'dan sonra Osmanlılar tarafından kuruldu; 1878'den sonra
// Avusturya-Macaristan işgaline uğradı ve 1918'e kadar onlarda kaldı.
// ⇒ 1466-06-01 TDV'nin verdiği YILDA olan mevcut bir kırılma günüdür
//   (İlbasan'ın günü). Gün TDV'de yok, uydurulmadı.
// 🔁 KRONO-SENKRON-1008 (0085/H-0025): 1466-06-01 → 1466-01-01. İlbasan'ın günü
//   BAŞKA bir olayın (II. Arnavutluk seferi) günüdür; §4 komşu günü şartı
//   (aynı olay/süreç + yakın konum) tutmuyor ⇒ devralma sahte kesinlikti ve
//   kırılmayı Hersek'i hiç anmayan Arnavutluk maddesine sessizce bağlıyordu.
//   Gün yok ⇒ YYYY-01-01; kırılma artık kendi maddesine düşer (olaylar_ek5.js).
// Zincir Foça'nın birebir aynısı — `isg:` 1878 Berlin işgali örtüsü dahil:
// taban renk 1908 ilhakına kadar Osmanlı kalır (girdi.py isg: gerekçesi).
{ ad:"Trebinye",kaynak:"Hrvatska enciklopedija, «Trebinje» (enciklopedija.hr/clanak/trebinje; tam metin okundu 14.11.2026): «Za bosanske su vladavine njime gospodarili Pavlovići, a potom Kosače (1438–66)» (atlas hersek 1448-1466 ile 1466 ucu eşleşir) · «a 1378. bosanski kralj Tvrtko I. Kotromanić» (Bosna Kralı) · «Za osmanske vladavine Trebinje je najkasnije od 1467. bilo sjedište nahije» (1466 sonrası Osmanlı) · «Za austrougarske vladavine Trebinje je bilo sjedište okruga (1878–1918)» · «U Kraljevini SHS i Jugoslaviji ... Mostarskoj oblasti (1922–29), potom u Zetskoj banovini (1929–41)». BEYAN: atlasın bosna→hersek geçişi 1448 yıl işareti kaynakta yok (kaynak Kosače'yi 1438'den verir); atlas avusturya f 1908-10-05 iken kaynak Avusturya-Macar yönetimini 1878'den (işgal) verir. Dönemler değiştirilmedi. İkinci kaynak okunmadı. · okundu 14.11.2026", tur:"sehir", lat:42.711, lon:18.344, g:0, k:3, m:"Saraybosna",
  s:[{f:"1281-01-01",t:"1448-01-01",d:"bosna-kralligi",kaynak:"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin kapanış kırılmasını anlatan kronoloji maddesi «Saray ovasının ilhakı — Bosna içindeki Osmanlı ucunun kurulması» (1448-01-01, yer kolu) kaynağı — TDV İslâm Ansiklopedisi: saraybosna · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil"},{f:"1448-01-01",t:"1466-01-01",d:"hersek",kaynak:"TDV trebinye: 'yüzyılın ortalarında Dük/Hersek Stjepan Vukčić-Kosača, Bosna’dan bağımsız bir idare kurdu (Hersek kesimi) ve Trebinye’nin bulunduğu Župa buraya dahil edildi.' · '1466’da Trebinye hemen hemen bütün Hersek bölgesiyle birlikte Osmanlılar tarafından ele geçirildi.' · f: EB1911 'Bosnia and Herzegovina': Vukčić 'had united Tribunia [başkenti Trebinje] and Hlum into a single principality' · 'Duke of St Sava' unvanı 1448 — YIL"},{f:"1908-10-05",t:"1918-10-29",d:"avusturya",kaynak:"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin açılış kırılmasını anlatan kronoloji maddesi «Bulgaristan'ın bağımsızlığı ve Bosna'nın ilhakı» (1908-10-05, yer kolu) kaynağı — TDV İslâm Ansiklopedisi: bulgaristan · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil"},{f:"1918-10-29",t:"1918-12-01",d:"shs-devleti",kaynak:"Hrvatska enciklopedija (LZMK), «Država Slovenaca, Hrvata i Srba» (enciklopedija.hr/clanak/drzava-slovenaca-hrvata-i-srba, okundu 30.12.2026): Narodno vijeće SHS Dalmaçya, Bosna-Hersek, Kranjska, Štajerska dahil güneydoğu Avusturya-Macaristan Slovenleri, Hırvatları ve Sırplarını temsil etti; Sabor 29.10.1918 bağları çözdü; devlet 1.12.1918 Krallık ilanına dek · BEYANLI: gün devletin kuruluşudur, yerleşimde yerel idarenin devir günü okunmadı"}, {f:"1918-12-01",t:"1941-04-10",d:"yugoslavya",kaynak:"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin açılış kırılmasını anlatan kronoloji maddesi «Sırp-Hırvat-Sloven Krallığı ile Büyük Romanya'nın kuruluşu — aynı gün, iki devlet» (1918-12-01, yer kolu) kaynağı — TDV İslâm Ansiklopedisi: yugoslavya · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil"},
     {f:"1941-04-10",t:"1944-10-05",d:"hirvatistan-bagimsiz",kesinlik:{f:"gun",t:"gun"},kaynak:"Hrvatska enciklopedija, «Nezavisna Država Hrvatska»: https://www.enciklopedija.hr/clanak/nezavisna-drzava-hrvatska · Hronologija narodnooslobodilačkog rata 1941-1945 (Vojnoistorijski institut, Beograd 1964), PDF s. 899: https://znaci.org/00001/53.pdf · Y1912-0101"},
     {f:"1944-10-05",t:"1945-11-29",d:"yugoslavya",kesinlik:{f:"gun",t:"gun"},kaynak:"Hrvatska enciklopedija, «Nezavisna Država Hrvatska»: https://www.enciklopedija.hr/clanak/nezavisna-drzava-hrvatska · Hronologija narodnooslobodilačkog rata 1941-1945 (Vojnoistorijski institut, Beograd 1964), PDF s. 899: https://znaci.org/00001/53.pdf · Y1912-0101"},{f:"1945-11-29",t:"1992-03-03",d:"yugoslavya-federal",kaynak:"Britannica 'Yugoslavia'; Office of the Historian, Milestones 1989-1992 (Breakup of Yugoslavia)"},{f:"1992-03-03",t:"2000-12-31",d:"bosna-hersek",kaynak:"DEVRALMA (DUNYA-1102 D adımı, 2 Kasım 2026): künye bosna-hersek f ucunun kaynağı — https://casebook.icrc.org/case-study/icty-prosecutor-v-radovan-karadzic (AT tanıması 6 Nis 1992 ve referandum teyitli) ; 3 Mart bildiri günü bu turda KAYNAKLA TEYİT EDİLEMEDİ — kaynakla kesin olan 1992-03-01 (referandum) ve 1992-04-06 (tanınma) · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil · önceki kaynak yasak listede, değiştirildi: Britannica 'Yugoslavia'; Office of the Historian, Milestones 1989-1992 (Breakup of Yugoslavia)"}],
  d:[{f:"1466-01-01",t:"1908-10-05"}],
  isg:[{f:"1878-09-07",t:"1908-10-05",d:"avusturya",kaynak:"berlin-antlasmasi · işgal günü 1878-09-07: «Die Besetzung von Trebinje, 7. September» — K.K. Kriegs-Archiv, Die Occupation Bosniens und der Hercegovina durch k. k. Truppen im Jahre 1878 (Wien 1879; archive.org/details/dieoccupationbo00austgoog)"}] },

// ── BOSNA İÇİ — Drina ve Tuzla boşlukları ───────────────────────────
// TDV `bosna-hersek` Osmanlı Bosnası'nın başlıca şehirlerini sayarken
// **Vişegrad ve Tuzla'yı adıyla anıyor** (Saraybosna · Travnik · Banaluka ·
// Mostar · Foça · Vişegrad · Tuzla · Yayça). İkisi de haritada YOKTU.
// Vişegrad ayrıca TDV `drina-koprusu` maddesinin konusudur: "Bosna-Hersek'in
// Vişegrad şehrinde Sokullu Mehmed Paşa için Mimar Sinan'ın yaptığı köprü."
// ⇒ Fetih günü olarak 1463-06-01 (Travnik'in günü) seçildi: Bosna
//   Krallığı'nın yıkıldığı yıl ve mevcut kırılma günü.
{ ad:"Vişegrad", tur:"sehir", lat:43.783, lon:19.288, g:0, k:3, m:"Saraybosna",
  s:[{f:"1281-01-01",t:"1463-06-01",d:"bosna-kralligi",kaynak:"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin kapanış kırılmasını anlatan kronoloji maddesi «Bosna Krallığı'nın yıkılışı — Fâtih'in Bosna seferi» (1463-06-01, taraf kolu) kaynağı — TDV İslâm Ansiklopedisi: bosna-hersek · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil"},{f:"1908-10-05",t:"1918-10-29",d:"avusturya",kaynak:"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin açılış kırılmasını anlatan kronoloji maddesi «Bulgaristan'ın bağımsızlığı ve Bosna'nın ilhakı» (1908-10-05, yer kolu) kaynağı — TDV İslâm Ansiklopedisi: bulgaristan · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil"},{f:"1918-10-29",t:"1918-12-01",d:"shs-devleti",kaynak:"Hrvatska enciklopedija (LZMK), «Država Slovenaca, Hrvata i Srba» (enciklopedija.hr/clanak/drzava-slovenaca-hrvata-i-srba, okundu 30.12.2026): Narodno vijeće SHS Dalmaçya, Bosna-Hersek, Kranjska, Štajerska dahil güneydoğu Avusturya-Macaristan Slovenleri, Hırvatları ve Sırplarını temsil etti; Sabor 29.10.1918 bağları çözdü; devlet 1.12.1918 Krallık ilanına dek · BEYANLI: gün devletin kuruluşudur, yerleşimde yerel idarenin devir günü okunmadı"}, {f:"1918-12-01",t:"1941-04-10",d:"yugoslavya",kaynak:"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin açılış kırılmasını anlatan kronoloji maddesi «Sırp-Hırvat-Sloven Krallığı ile Büyük Romanya'nın kuruluşu — aynı gün, iki devlet» (1918-12-01, yer kolu) kaynağı — TDV İslâm Ansiklopedisi: yugoslavya · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil"},
     {f:"1941-04-10",t:"1945-02-15",d:"hirvatistan-bagimsiz",kesinlik:{f:"gun",t:"gun"},kaynak:"Hrvatska enciklopedija, «Nezavisna Država Hrvatska»: https://www.enciklopedija.hr/clanak/nezavisna-drzava-hrvatska · Hronologija narodnooslobodilačkog rata 1941-1945 (Vojnoistorijski institut, Beograd 1964), PDF s. 1021: https://znaci.org/00001/53.pdf · Y1912-0101"},
     {f:"1945-02-15",t:"1945-11-29",d:"yugoslavya",kesinlik:{f:"gun",t:"gun"},kaynak:"Hrvatska enciklopedija, «Nezavisna Država Hrvatska»: https://www.enciklopedija.hr/clanak/nezavisna-drzava-hrvatska · Hronologija narodnooslobodilačkog rata 1941-1945 (Vojnoistorijski institut, Beograd 1964), PDF s. 1021: https://znaci.org/00001/53.pdf · Y1912-0101"},{f:"1945-11-29",t:"1992-03-03",d:"yugoslavya-federal",kaynak:"Britannica 'Yugoslavia'; Office of the Historian, Milestones 1989-1992 (Breakup of Yugoslavia)"},{f:"1992-03-03",t:"2000-12-31",d:"bosna-hersek",kaynak:"DEVRALMA (DUNYA-1102 D adımı, 2 Kasım 2026): künye bosna-hersek f ucunun kaynağı — https://casebook.icrc.org/case-study/icty-prosecutor-v-radovan-karadzic (AT tanıması 6 Nis 1992 ve referandum teyitli) ; 3 Mart bildiri günü bu turda KAYNAKLA TEYİT EDİLEMEDİ — kaynakla kesin olan 1992-03-01 (referandum) ve 1992-04-06 (tanınma) · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil · önceki kaynak yasak listede, değiştirildi: Britannica 'Yugoslavia'; Office of the Historian, Milestones 1989-1992 (Breakup of Yugoslavia)"}],
  d:[{"f":"1463-06-01","t":"1908-10-05","kesinlik":{"f":"yil"},"kaynak":"Başlangıç: 1463 Bosna seferi; TDV «bosna-hersek» (depodaki önbellekten okundu): 1463. Yerin kendi günü okunmadı; 1 Haziran gün değil, sıra işaretidir · GUN-BEYAN-3112"}],
  isg:[{f:"1878-10-04",t:"1908-10-05",d:"avusturya",kaynak:"berlin-antlasmasi · işgal günü 1878-10-04: 4 Ekim öğleden sonra Vişegrad’a ulaşıldı, köprü savunulmadı — K.K. Kriegs-Archiv, Die Occupation Bosniens und der Hercegovina durch k. k. Truppen im Jahre 1878 (Wien 1879; archive.org/details/dieoccupationbo00austgoog)"}] },

// TDV slug'ı `tuzla--bosna-hersek` (düz `tuzla` Kıbrıs/Larnaka'ya gider —
// depoda zaten "Tuzla (Larnaka)" kaydı var, ad çakışmasın diye bu kayıt
// "Tuzla (Bosna)" adını taşıyor).
// Zincir İzvornik'in birebir aynısı: aynı Drina havzası, aynı sancak,
// 1460-01-01 mevcut kırılma günü.
{ ad:"Tuzla (Bosna)", kur:"1460-01-01", kesinlik:"yil", neden:"SEHIR-TARIHCE-OSM-1014 · Emre kararı 14 Ekim 2026 (Şırnak kalıbı): kur: KURULUŞ DEĞİL, İLK YAZILI TANIK — haritada görünme için ALT SINIR; yerleşim daha önce var olmuş olabilir, kaynak bunu dışlamıyor. İlk tanık: 1460 — Hrvatska enciklopedija (LZMK), 'Tuzla'; TDV TUZLA (M. Kiel) Donja Soli/Ağaçhisar için 1463. Kesinlik yil. Öncesindeki dönemler (atlasın 1281 başlangıcı) kırpıldı. Tarihçe: data/sehir_tarihce_osm.js 'tuzla'.",  tur:"sehir", lat:44.538, lon:18.676, g:0, k:3, m:"Saraybosna",
  s:[{f:"1908-10-05",t:"1918-10-29",d:"avusturya",kaynak:"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin açılış kırılmasını anlatan kronoloji maddesi «Bulgaristan'ın bağımsızlığı ve Bosna'nın ilhakı» (1908-10-05, yer kolu) kaynağı — TDV İslâm Ansiklopedisi: bulgaristan · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil"},{f:"1918-10-29",t:"1918-12-01",d:"shs-devleti",kaynak:"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin açılış kırılmasını anlatan kronoloji maddesi «Sloven-Hırvat-Sırp Devleti'nin ilânı — Hırvat Saboru Habsburg bağlarını kopardı» (1918-10-29, yer kolu) kaynağı — Hrvatska enciklopedija (LZMK), 'Država Slovenaca, Hrvata i Srba' (enciklopedija.hr/clanak/drzava-slovenaca-hrvata-i-srba): 'Obuhvaća razdoblje od objave Deklaracije Narodnoga vijeća SHS 19. X. 1918., odn. zaključaka Hrvatskoga sabora 29. X. 1918. do proglašenja Kraljevstva Srba, Hrvata i Slovenaca u Beogradu 1. XII. 1918.' · Hrvatska enciklopedija 'Zagreb': 'a 29. X. 1918. Hrvatski je sabor … · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil · HAYALET-UYGULA gece-125 (KASA PAZAR 6 Kasım 2026): Slovenler, Hırvatlar ve Sırplar Devleti 1918-10-29 (Zagreb Saboru kopuşu) → 1918-12-01; rakip hükûmet kuralı"},{f:"1918-12-01",t:"1941-04-10",d:"yugoslavya",kaynak:"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin açılış kırılmasını anlatan kronoloji maddesi «Sırp-Hırvat-Sloven Krallığı ile Büyük Romanya'nın kuruluşu — aynı gün, iki devlet» (1918-12-01, yer kolu) kaynağı — TDV İslâm Ansiklopedisi: yugoslavya · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil"},
     {f:"1941-04-10",t:"1944-09-15",d:"hirvatistan-bagimsiz",kesinlik:{f:"gun",t:"ay"},kaynak:"Hrvatska enciklopedija, «Nezavisna Država Hrvatska»: https://www.enciklopedija.hr/clanak/nezavisna-drzava-hrvatska · Hronologija narodnooslobodilačkog rata 1941-1945 (Vojnoistorijski institut, Beograd 1964), PDF s. 845: https://znaci.org/00001/53.pdf · Y1912-0101"},
     {f:"1944-09-15",t:"1945-11-29",d:"yugoslavya",kesinlik:{f:"ay",t:"gun"},kaynak:"Hrvatska enciklopedija, «Nezavisna Država Hrvatska»: https://www.enciklopedija.hr/clanak/nezavisna-drzava-hrvatska · Hronologija narodnooslobodilačkog rata 1941-1945 (Vojnoistorijski institut, Beograd 1964), PDF s. 845: https://znaci.org/00001/53.pdf · Y1912-0101"},{f:"1945-11-29",t:"1992-03-03",d:"yugoslavya-federal",kaynak:"Britannica 'Yugoslavia'; Office of the Historian, Milestones 1989-1992 (Breakup of Yugoslavia)"},{f:"1992-03-03",t:"2000-12-31",d:"bosna-hersek",kaynak:"DEVRALMA (DUNYA-1102 D adımı, 2 Kasım 2026): künye bosna-hersek f ucunun kaynağı — https://casebook.icrc.org/case-study/icty-prosecutor-v-radovan-karadzic (AT tanıması 6 Nis 1992 ve referandum teyitli) ; 3 Mart bildiri günü bu turda KAYNAKLA TEYİT EDİLEMEDİ — kaynakla kesin olan 1992-03-01 (referandum) ve 1992-04-06 (tanınma) · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil · önceki kaynak yasak listede, değiştirildi: Britannica 'Yugoslavia'; Office of the Historian, Milestones 1989-1992 (Breakup of Yugoslavia)"}],
  d:[{f:"1460-01-01",t:"1908-10-05"}],
  isg:[{f:"1878-09-22",t:"1908-10-05",d:"avusturya",kaynak:"berlin-antlasmasi · işgal günü 1878-09-22: Tuzla’daki isyancı gücü 21/22 Eylül gecesi dağıldı, birlikler 22 Eylül’de Tuzla’daydı — K.K. Kriegs-Archiv, Die Occupation Bosniens und der Hercegovina durch k. k. Truppen im Jahre 1878 (Wien 1879; archive.org/details/dieoccupationbo00austgoog)"}] },

// ── p2/H-0012 "Biga yarımadası kuzeydoğusunda alınmamış toprak" ─────
// ÖLÇÜM: 50 km'de 4 nokta, en yakın Biga 25 km — orta seyreklik. Yarımadanın
// KUZEYDOĞU ucunda hiç nokta yoktu; uç, Erdek ile Biga'nın orta dikmesine
// kalıyordu. Karabiga ikinci-en-yakını 33 km → 25 km'ye indiriyor.
// TDV'de MÜSTAKİL MADDE YOK ama içerik geçişleri yeri ve idarî bağını
// açıkça veriyor: "Karabiga (antik Priapos) bir yarımada", Pegai limanı,
// **Biga'ya bağlı nahiye ve iskele**, Orhan ve I. Murad devri.
// ⇒ Bağlı olduğu kaza Biga olduğu için zincir Biga'nın BİREBİR aynısı;
//   tek bir yeni gün bile gerekmiyor (Karesi ilhakı 1345-01-01 dahil).
//
// ⚠️ m: ALANI BİLEREK "Biga", Biga'nın kendi m:"Bursa"sı DEĞİL — ve sebebi
//    ölçüldü. Önce Biga'yı birebir kopyalayıp m:"Bursa" yazmıştım; Değişmez 3
//    denetimi yakaladı: 1300-06-15'te Karabiga=karesi ↔ Bursa=bizans.
//    Çelişki gerçektir ama KARABİGA'nın değil, Biga kaydının kusurudur:
//    `m:` alanının zaman boyutu yok (MIMARI.md §3.1, planlanan `kd:` alanı),
//    bu yüzden Biga 1281-1326 arası Bizans Bursası'na bağlı görünüyor.
//    TDV Karabiga'yı açıkça BİGA'ya bağlıyor — doğru olanı yazmak hem
//    kaynağa uygun hem de sahte bir çelişki üretmiyor. Var olan kusuru
//    kopyalamak yerine kopyalamamak seçildi.
{ ad:"Karabiga", tur:"liman", lat:40.410, lon:27.300, g:0, k:4, m:"Biga",
  s:[{f:"1280-01-01",t:"1297-01-01",d:"bizans",kaynak:"1280 UZATMA (emrelic-bosluk-bizans-1122): f 1281-01-01 -> 1280-01-01. BEYANLI YAKLAŞIKLIK: 1280 yıl düzeyinde kabuldür, gün teyitsiz (KASA 26.12). Q1 VAR: TDV biga--canakkale (Pegai/Pigas, Anna Komnene dönemi kıyı limanı; 1328 Pegai antlaşması); Q2 Bizans: Keçiş, Belleten (XIII-XIV. yy Kuzeybatı Anadolu yol ağları, s.851) Bitinya XIII. yy boyunca Bizans'ta. Gün teyitsiz. · DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin kapanış kırılmasını anlatan kronoloji maddesi «Karesi ve Hamîdoğulları beyliklerinin kuruluşu» (1297-01-01, yer kolu) kaynağı — TDV İslâm Ansiklopedisi: karesiogullari · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil"},{f:"1297-01-01",t:"1345-01-01",d:"karesi",kaynak:"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin açılış kırılmasını anlatan kronoloji maddesi «Karesi ve Hamîdoğulları beyliklerinin kuruluşu» (1297-01-01, yer kolu) kaynağı — TDV İslâm Ansiklopedisi: karesiogullari · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil"},{f:"1402-11-01",t:"1403-09-01",d:"isa-celebi",kesinlik:{f:"ay"},kaynak:"TDV «Îsâ Çelebi» (N. Aykut, EK-1, 2. basım 2020, s. 645-647, https://islamansiklopedisi.org.tr/isa-celebi): Kasım 1402'de Boğaz'ın Asya yakasında ve Marmara'nın güneyinde hâkimiyet kurdu (AY). BEYANLI YAKLAŞIKLIK: kaynak bölgeyi anar, yerleşimi adıyla anmaz. Öncesi Osmanlı toprağı sayıldı: 28.7.1402'den bu güne başka bir sahip gösteren kaynak okunmadı. post-it #540 · DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin kapanış kırılmasını anlatan kronoloji maddesi «Ulubat çarpışması — İsa Çelebi'nin yenilgisi» (1403-09-01, taraf kolu) kaynağı — isa-celebi (TDV) · fetret-devri (TDV) — eski 'ulubat--bursa' slug'ı ölü (arama sayfası) · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil"},{f:"1403-09-01",t:"1404-03-01",d:"mehmed-celebi",kaynak:"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin açılış kırılmasını anlatan kronoloji maddesi «Ulubat çarpışması — İsa Çelebi'nin yenilgisi» (1403-09-01, taraf kolu) kaynağı — isa-celebi (TDV) · fetret-devri (TDV) — eski 'ulubat--bursa' slug'ı ölü (arama sayfası) · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil"},{f:"1404-03-01",t:"1410-05-06",d:"suleyman-celebi",kaynak:"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin kapanış kırılmasını anlatan kronoloji maddesi «Çelebi Mehmed Bursa ve Ankara'yı yeniden aldı — Anadolu payı Süleyman Çelebi'den çıktı» (1410-05-06, taraf kolu) kaynağı — ankara · mehmed-i · musa-celebi · suleyman-celebi-emir · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil"},{f:"1410-05-06",t:"1413-07-05",d:"mehmed-celebi",kesinlik:{f:"yil"},kaynak:"TDV Islam Ansiklopedisi, Mehmed I maddesi (islamansiklopedisi.org.tr/mehmed-i, 13.11.2026 okundu): «813-816 (1410-1413) yıllarında Batı Anadolu ve Bursa’yı hâkimiyeti altına almış» [BEYANLI: Karabiga adı geçmez, Batı Anadolu geneli; TDV Karabiga maddesi bu dönemi yazmaz] ; TDV Islam Ansiklopedisi, Mehmed I maddesi (islamansiklopedisi.org.tr/mehmed-i, 13.11.2026 okundu): «5 Rebîülâhir 816’da (5 Temmuz 1413) rakibini yendi ve saf dışı bıraktı»"},{f:"1920-04-23",t:"1923-10-29",d:"tbmm-turkiye",kaynak:"DEVRALMA (DUNYA-1102 D adımı (c), 3 Kasım 2026): dönemin açılış kırılmasını anlatan kronoloji maddesi «Türkiye Büyük Millet Meclisi'nin açılışı» (1920-04-23, taraf kolu) kaynağı — TDV İslâm Ansiklopedisi: turkiye-buyuk-millet-meclisi · BEYANLI: olayın kaynağıdır, yerleşim tanıklığı değil"},{f:"1923-10-29",t:"2000-12-31",d:"turkiye-cumhuriyeti",kaynak:"TDV Islam Ansiklopedisi 'Turkiye Cumhuriyeti'; Cumhuriyet ilani 1923-10-29"}],
  d:[{f:"1345-01-01",t:"1402-11-01",y:"ilhak"},{f:"1413-07-05",t:"1920-04-23"}] },
{ ad:"Saraycık", tur:"sehir", lat:47.5, lon:51.73, g:0, k:3, d:[],
  neden:"GEZI-ALTINORDA-3012: aşağı Yayık 1281-1640 arasında haritada delikti; Nogay Ordası’nın merkezi atlasta yoktu.",
  kaynak:"konum yaklaşık: aşağı Yayık, Guryev’in 45 km kuzeyi · V. V. Trepavlov, İstoriya Nogayskoy Ordı, 2. bs., Kazan 2016, s.96, 567-568",
  s:[{f:"1281-01-01",t:"1447-01-01",d:"altinorda",kaynak:"V. V. Trepavlov, İstoriya Nogayskoy Ordı, 2. bs., Kazan 2016, s.567-568: kent Altın Orda çağında Yayık geçidindeydi, Timur’un yıkımından kurtuldu; Edigü 1419’da çevresinde yenildi · GEZI-ALTINORDA-3012",kesinlik:"yil"},
     {f:"1447-01-01",t:"1632-01-01",d:"nogay",kaynak:"V. V. Trepavlov, İstoriya Nogayskoy Ordı, 2. bs., Kazan 2016, s.96, 568: Saraycık Mangıt yurdunun doğal merkezi, Musa’nın oturduğu yerdi · GEZI-ALTINORDA-3012",kesinlik:"yil",ic_not:"YYYY-01-01: kaynak yılı «yaklaşık» verir; DeWeese 1457 ya da 1468’i savunur. Kent XVI. yüzyıl sonunda yıkıktı; toprak Kalmuklara dek Nogaylarda sayıldı. · GEZI-ALTINORDA-3012"},
     {f:"1632-01-01",t:"1640-01-01",d:"kalmuk-hanligi",kaynak:"V. V. Trepavlov, İstoriya Nogayskoy Ordı, 2. bs., Kazan 2016, s.371, 441: Büyük Nogaylar 1620’lerde Yayık ile ötesini bütünüyle yitirdi; Emba Nogayları 1649’da Kalmuk tayşisinin «kulu» sayılıyordu · GEZI-ALTINORDA-3012",kesinlik:"yil",ic_not:"YYYY-01-01: kaynak on yıl verir; Kalmuk Hanlığı’nın kuruluş yılı (1632) alındı. · GEZI-ALTINORDA-3012"},
     {f:"1640-01-01",t:"1917-03-15",d:"rusya",kaynak:"ABİ MERKEZ: Guryev (Atyrau), 45 km aşağıda · bağ: gerekçe (kaynak okunmadı): 45 km, aynı aşağı Yayık · merkez günü kaynaksız · GEZI-ALTINORDA-3012",kesinlik:"yil",ic_not:"BEYANLI YAKLAŞIKLIK: gün komşudan (Guryev kaydı, 1640). · GEZI-ALTINORDA-3012"},
     {f:"1917-03-15",t:"1917-11-07",d:"rusya-gecici-hukumet",kaynak:"ABİ MERKEZ: Guryev (Atyrau), 45 km aşağıda · bağ: gerekçe (kaynak okunmadı): 45 km, aynı aşağı Yayık · merkez günü künye günüdür · GEZI-ALTINORDA-3012",kesinlik:"gun",ic_not:"BEYANLI YAKLAŞIKLIK: gün komşudan (Guryev kaydı). · GEZI-ALTINORDA-3012"},
     {f:"1917-11-07",t:"1991-12-16",d:"sovyet-rusya",kaynak:"ABİ MERKEZ: Guryev (Atyrau), 45 km aşağıda · bağ: gerekçe (kaynak okunmadı): 45 km, aynı aşağı Yayık · merkez günü künye günüdür · GEZI-ALTINORDA-3012",kesinlik:"gun",ic_not:"BEYANLI YAKLAŞIKLIK: gün komşudan (Guryev kaydı). · GEZI-ALTINORDA-3012"},
     {f:"1991-12-16",t:"2000-12-31",d:"kazakistan",kaynak:"ABİ MERKEZ: Guryev (Atyrau), 45 km aşağıda · bağ: gerekçe (kaynak okunmadı): 45 km, aynı aşağı Yayık · merkez günü künye günüdür · GEZI-ALTINORDA-3012",kesinlik:"gun",ic_not:"BEYANLI YAKLAŞIKLIK: gün komşudan (Guryev kaydı). · GEZI-ALTINORDA-3012"}] },
];
