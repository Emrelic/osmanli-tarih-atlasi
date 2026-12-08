// ============================================================================
// GÖRSEL MADDE — BİZANS (395–1453), İKİNCİ PARTİ  [ROMA programı, dalga 4 — GÖRSEL 2]
// ============================================================================
// Yazan: ROMA-gorsel2 oturumu, 8 Aralık 2026. Dal: roma-R3R4-1208-gorsel2. 10 KAYIT.
// Şema: `data/gorsel_madde.js` başlığı + `denetim/SEMA-GORSEL-MADDE-0913.md`.
// Ad alanı: window.GORSEL_MADDE_BIZANS_2 (app.js _gorselHavuz() /^GORSEL_MADDE(_[A-Z0-9]+)?$/ toplar).
// index.html'e <script> satırı EKLENMEDİ (ekleme KASA'da). İlk parti: data/gorsel_bizans.js
// (origin/roma-R3R4-1208-gorsel) — burada ONLARIN HİÇBİRİ tekrarlanmadı.
//
// 🔴 GÖRSEL DOSYALARI İNDİRİLMEDİ. `url:` görseller indirildiğinde konacak YEREL yoldur
//    (assets/gorseller/<ilk-olay>-<slug>.jpg); şu an dosyalar YOKTUR. İndirme/küçültme (700 px, q82)
//    ve "açıp gözle gör, gorsel_alt'ı doğrula" adımı KASA/yazma makinesine borçtur.
//    `gorsel_alt` metinleri Commons dosya sayfası tarifinden yazıldı; görsel GÖRÜLMEDİ.
//
// ── LİSANS — şema KAPALI KÜME: PD / PD-Art / PD-old-* / CC0. CC BY ve CC BY-SA RED ──────
// Her dosya Commons API'den CANLI okundu (8 Aralık 2026: prop=imageinfo|categories,
// iiprop=extmetadata → LicenseShortName, Artist, DateTimeOriginal, kategori). `lisans_olcum:`
// alanında okunan değer yazılı. KABUL: 10/10. CC BY-SA ile RED edilen adaylar (aşağıda).
//
// ── BAĞLAMA — `olay:` değerleri kronoloji `t:` ile BİREBİR, `gün|söz` ayırıcılı ──────────
// Okunan dosyalar: origin/roma-R3-1208-a|b|c (kronoloji_bizans_r3a|r3b|r3c.js), roma-R4-1208-a
// (kronoloji_bizans_r4a.js), main kronoloji_bizans.js. Her `t` ve ayırıcı söz, maddenin `b:`
// metninde node ile aranarak DOĞRULANDI. İlk partiyle ÇAKIŞMA taranıp kaçınıldı (find() ilk
// eşleşeni alır): 0628-04-08, 1118-08-15, 0976-01-01, 1143-04-08 vb. burada KULLANILMADI.
//   0537-12-27 Ayasofya açıldı · 0886-08-29 VI. Leon tahta çıktı · 0944-12-16 VII. Konstantinos
//   tek hükümdar · 0959-11-09 VII. Konstantinos öldü · 0965-01-01 Kıbrıs geri alındı ·
//   0976-01-10 Tzimiskes öldü · 1081-02-14 Aleksios isyanı · 1282-12-11 VIII. Mihail öldü ·
//   1315-01-01 Metokhites Khora'yı yeniletti · 0413-01-01 Kara surları.
// BAĞLANAMAYAN (kronolojide madde YOK, kayıt yazılmadı): Ayasofya Deesis mozaiği (1261 maddesi
//   hiçbir dalda yok; Fossati 1847-49 Deesis taslağı PD ama bağsız), II. Nikephoros'un tahta
//   çıkışı (963), David tabakları (628 maddesi ilk partide Herakleios solidusunda), Kleidion/860/941.
//
// ── REDDEDİLEN ADAYLAR (neden) ─────────────────────────────────────────────────────────
//   • Ayasofya fotoğrafları (Dosseman; José Luiz; "Imperial Gate ... 2016 9137" vb.): CC BY-SA 3.0/4.0 → RED;
//     yerine Myrabella'nın PD-Art ve Yorck Project taramaları alındı.
//   • Romanos ve Eudokia fildişi (BnF; Clio20 fotoğrafı): CC BY-SA 3.0 → RED. Ayrıca Commons başlığı
//     "vers 945-949" diyor (II. Romanos ile tutar, IV. Romanos Diogenes ile tutmaz) → kimlik/tarih
//     belirsiz, 1068 maddesine bağlanmadı.
//   • Barberini fildişi (Louvre OA 9063): lisans temiz (CC0 Shonagon 2024 + PD Marie-Lan Nguyen) AMA
//     hangi imparatoru gösterdiği Louvre/akademik kaynakta OKUNAMADI (Louvre sayfası çekilemedi) →
//     kişiye/olaya bağlanamadı, YAZILMADI. Sonraki partiye aday (kaynak okununca).
//   • II. Nikephoros histamenon (Otto Nickl, CC BY-SA 4.0), Tzimiskes histamenon (CNG, CC BY-SA 4.0),
//     I. Aleksios hyperpyronu (CNG, CC BY-SA 2.5; Scroch CC BY-SA 4.0): RED → Cleveland CC0 ve
//     Dumbarton Oaks PD sürümleri alındı. Aleksios için hyperpyron PD/CC0 sürümü BULUNAMADI;
//     aynı hükümdarın DO aspron trachy'si alındı (hyperpyron DEĞİL, kayıtta açık).
//   • Theodosius surları: Carole Raddato fotoğrafı CC BY-SA → RED; yerine 1836 gravür (PD-Art).
//   • Theodoros Metokhites: José Luiz fotoğrafı CC BY-SA 3.0 → RED; Dumbarton Oaks/Byzantine Institute
//     1953 fotoğrafı (CC0) alındı.
//   • Nikephoros II tahta çıkışı (963) maddesi yok → Cleveland nomisması Kıbrıs maddesine (965) bağlandı.
//
// ── KESİNLİK ───────────────────────────────────────────────────────────────────────────
//   cagdas: SW giriş mozaiği (~1000), VI. Leon mozaiği (886-912), Paris Psalter (~950-960), Joshua Rulosu
//   (10. yy), Nikephoros II nomisması (963), Tzimiskes nomisması (969), Aleksios aspron trachy (1092-93),
//   VIII. Mikhael hyperpyronu (1261-72), Metokhites mozaiği (14. yy başı, olay 1315/1321 ile çağdaş).
//   donem-sonrasi-tasvir: Theodosius surları gravürü (1836; yapı 413 + sonraki onarımlar).
//   Mozaik/el yazması TARİHLERİ Commons beyanıdır; akademik kaynakta AYRICA DOĞRULANMADI.
//
// ── OKUNAN / OKUNMAYAN ─────────────────────────────────────────────────────────────────
//   Okundu: Commons API (her dosya), kronoloji ve kişi dosyaları (dallar). OKUNMADI: Louvre, BnF,
//   Cleveland, Dumbarton Oaks, Vatikan kendi sayfaları (Commons beyanı esas; doğrulanmış sayılmaz);
//   TDV/akademik tarihleme. Kişi kimlikleri (`kisi_id`) origin/roma-R3-1208-kisi, -kisi2,
//   roma-R4-1208-kisi dosyalarından.
// ============================================================================

window.GORSEL_MADDE_BIZANS_2 = [
  // ── 1. Ayasofya güneybatı giriş mozaiği (Constantinus + Iustinianos) ────────────────
  {
    id:            "0537-12-27-ayasofya-guneybati-giris-mozaigi",
    tur:           "madde",
    olay:          ["0537-12-27"],
    kisi_id:       "iustinianos-i",
    url:           "assets/gorseller/0537-12-27-ayasofya-guneybati-giris-mozaigi.jpg",
    baslik:        "Ayasofya güneybatı giriş mozaiği — Meryem, Iustinianos ve Konstantinos",
    gorsel_alt:    "Ayasofya güneybatı girişindeki mozaikte ortada çocuk Christ'i tutan Meryem; bir yanda Ayasofya'nın maketini sunan Iustinianos, öbür yanda şehrin maketini sunan Konstantinos",
    eser:          "Güneybatı giriş (Savaşçılar Vestibülü) mozaiği, Ayasofya, İstanbul",
    sanatci:       "Anonim Bizans mozaikçisi; fotoğraf: Myrabella (2012)",
    yil:           "yaklaşık 1000 (Commons/Yorck beyanı); olaydan (537) ~4,5 yüzyıl sonra",
    lisans:        "PD-Art",
    gorsel_kaynak: "https://commons.wikimedia.org/wiki/File:Hagia_Sophia_Southwestern_entrance_mosaics.jpg",
    kesinlik:      "donem-sonrasi-tasvir",
    lisans_olcum:  "KABUL (Commons API, 8 Aralık 2026) · LicenseShortName 'Public domain' · kategori PD-Art (PD-old-100-expired), PD-old-100-expired, CC-PD-Mark · 2B eserin sadık fotoğrafı",
    not:           "Mozaik Iustinianos'tan yaklaşık 450 yıl sonra yapılmıştır (Commons kategorisi/Yorck: 'circa 1000'); 537'nin çağdaşı DEĞİL, bu yüzden kesinlik donem-sonrasi-tasvir. Tarihleme akademik kaynakta OKUNMADI. Iustinianos'un yüzü portre değil, geleneksel tasvirdir."
  },

  // ── 2. VI. Leon — İmparator Kapısı mozaiği ───────────────────────────────────────────
  {
    id:            "0886-08-29-leon6-ayasofya-imparator-kapisi-mozaigi",
    tur:           "madde",
    olay:          ["0886-08-29|Leon"],
    kisi_id:       "leon-vi",
    url:           "assets/gorseller/0886-08-29-leon6-ayasofya-imparator-kapisi-mozaigi.jpg",
    baslik:        "VI. Leon Christ'in önünde diz çökmüş — Ayasofya İmparator Kapısı mozaiği",
    gorsel_alt:    "Ayasofya İmparator Kapısı lunetinde, tahtta oturan Christ Pantokrator'un önünde yere kapanmış İmparator VI. Leon; yanlarda Meryem ve başmelek Cebrail madalyonları",
    eser:          "İmparator Kapısı lunet mozaiği, Ayasofya (Commons: 'Hagia Sophia Imperial Gate mosaic'; Myrabella, 8 Kasım 2012; Yorck taraması da var)",
    sanatci:       "Anonim Bizans mozaikçisi; fotoğraf: Myrabella",
    yil:           "9. yüzyıl sonu / 886-912 arası (Commons-Yorck beyanı)",
    lisans:        "PD-Art",
    gorsel_kaynak: "https://commons.wikimedia.org/wiki/File:Hagia_Sophia_Imperial_Gate_mosaic.jpg",
    kesinlik:      "cagdas",
    lisans_olcum:  "KABUL (Commons API, 8 Aralık 2026) · LicenseShortName 'Public domain' · kategori PD-Art (PD-old-100-expired), CC-PD-Mark · tarif: 'emperor Leo VI the Wise bowing down before Christ Pantocrator'",
    not:           "Diz çöken imparatorun VI. Leon olduğu Commons tarifinden alındı (Yorck etiketi: 'Kaiser Léon VI. (886-912)'); akademik kaynakta (ör. mozaiğin Leon'a/başka bir imparatora ait olabileceği tartışması) OKUNMADI. Yapım yılı belirsiz (886-912 aralığı); olay maddesi Leon'un tahta çıkışı (886-08-29). İkame: Yorck taraması File:Byzantinischer_Mosaizist_des_9._Jahrhunderts_001.jpg (PD-Art Yorck)."
  },

  // ── 3. Paris Psalter (VII. Konstantinos dönemi) ──────────────────────────────────────
  {
    id:            "0944-12-16-paris-psalter-davud-mezmur",
    tur:           "madde",
    olay:          ["0944-12-16|Konstantinos"],
    kisi_id:       "konstantinos-vii",
    url:           "assets/gorseller/0944-12-16-paris-psalter-davud-mezmur.jpg",
    baslik:        "Paris Psalter — Davud mezmurları besteliyor (fol. 1v)",
    gorsel_alt:    "Paris Psalter'in 1v yaprağında lir benzeri bir çalgıyla mezmurları besteleyen Davud; arkasında Melodia oturuyor, uzakta Echo izliyor",
    eser:          "Paris Psalter, Bibliothèque nationale de France, MS grec 139, fol. 1v (Commons: tarama Gallica'dan)",
    sanatci:       "Anonim Konstantinopolis atölyesi",
    yil:           "yaklaşık 960 (Commons beyanı; diğer Commons sürümü 'c. 950')",
    lisans:        "PD-Art",
    gorsel_kaynak: "https://commons.wikimedia.org/wiki/File:Psautier_de_Paris,_MSS._gr._139,_fol._1v.jpg",
    kesinlik:      "cagdas",
    lisans_olcum:  "KABUL (Commons API, 8 Aralık 2026) · LicenseShortName 'Public domain' · kategori PD-Art (PD-old-100), CC-PD-Mark · kaynak Gallica btv1b10515446x",
    not:           "Yapımın VII. Konstantinos'un (913-959) sağlığında/dönemine yakın olduğu Commons tarihinden (950-960) çıkar; el yazmasının bu imparatora ısmarlandığı akademik kaynakta OKUNMADI, bu yüzden görsel yalnız dönem görseli olarak bağlandı, 'VII. Konstantinos portresi' DENMİYOR. Olay: tek başına hükümdarlığı (944-12-16)."
  },

  // ── 4. Joshua Rulosu (10. yy) ────────────────────────────────────────────────────────
  {
    id:            "0959-11-09-yesu-rulosu-minyaturu",
    tur:           "madde",
    olay:          ["0959-11-09|Konstantinos"],
    kisi_id:       "konstantinos-vii",
    url:           "assets/gorseller/0959-11-09-yesu-rulosu-minyaturu.jpg",
    baslik:        "Joshua Rulosu — Josua ve iki casus (Vatikan Pal. gr. 431)",
    gorsel_alt:    "Joshua Rulosu'nun minyatür şeridinden, Josua ve Eriha'ya gönderilen iki casusun sahnesi",
    eser:          "Joshua Rulosu (Vatikan, Biblioteca Apostolica, Pal. gr. 431) — 'Illustrierte Schriftrolle des Josua, Szene: Josua und die beiden Spitzel' (Yorck taraması)",
    sanatci:       "Meister der Rolle des Josua (anonim)",
    yil:           "10. yüzyıl (Commons/Yorck beyanı)",
    lisans:        "PD-Art",
    gorsel_kaynak: "https://commons.wikimedia.org/wiki/File:Meister_der_Rolle_des_Josua_001.jpg",
    kesinlik:      "cagdas",
    lisans_olcum:  "KABUL (Commons API, 8 Aralık 2026) · LicenseShortName 'Public domain' · kategori PD-Art (Yorck Project), kategori 'Joshua Roll - BAV Palat.Grec.431'",
    not:           "Yalnız 'Makedonya hanedanı / 10. yüzyıl el yazması sanatı' görseli; ruloyu VII. Konstantinos'un yaptırdığı akademik kaynakta OKUNMADI, o iddia YAZILMADI. Bağ yalnız dönem (959: VII. Konstantinos'un ölümü) ile. 'Meister' etiketi Yorck'un genel adıdır (yazar bilinmiyor)."
  },

  // ── 5. II. Nikephoros Phokas — Cleveland nomisması (CC0) ─────────────────────────────
  {
    id:            "0965-01-01-nikephoros2-phokas-nomisma",
    tur:           "madde",
    olay:          ["0965-01-01|Kıbrıs"],
    kisi_id:       "nikephoros-ii-phokas",
    url:           "assets/gorseller/0965-01-01-nikephoros2-phokas-nomisma.jpg",
    baslik:        "II. Nikephoros Phokas — altın nomisma",
    gorsel_alt:    "II. Nikephoros Phokas adına basılmış Bizans altın nomismasının ön yüzü",
    eser:          "Nomisma with Nicephorus II Phocas — Cleveland Museum of Art, env. 1964.423 (Commons dosyası: 'Byzantium, 10th century - Nomisma with Nicephorus II Phocas - 1964.423')",
    sanatci:       "Bizans darphanesi (anonim)",
    yil:           "963 (Cleveland/Commons beyanı; Nikephoros 963-969 hükümdar)",
    lisans:        "CC0",
    gorsel_kaynak: "https://commons.wikimedia.org/wiki/File:Byzantium,_10th_century_-_Nomisma_with_Nicephorus_II_Phocas_-_1964.423_-_Cleveland_Museum_of_Art.jpg",
    kesinlik:      "cagdas",
    lisans_olcum:  "KABUL (Commons API, 8 Aralık 2026) · LicenseShortName 'CC0' · kategori CC-Zero, Images from Cleveland Museum of Art (Open Access)",
    not:           "Sikke 963 beyanlıdır; bağlandığı Kıbrıs'ın geri alınışı (965) maddesi, Nikephoros'un komutanlarınca gerçekleştirildiği maddenin kendi metninde geçer. Nikephoros'un tahta çıkış (963) maddesi kronolojide YOK. Cleveland sayfası okunmadı (Commons beyanı)."
  },

  // ── 6. I. Ioannes Tzimiskes — Cleveland nomisması (CC0) ──────────────────────────────
  {
    id:            "0976-01-10-tzimiskes-nomisma",
    tur:           "madde",
    olay:          ["0976-01-10|Tzimiskes"],
    kisi_id:       "ioannes-i-tzimiskes",
    url:           "assets/gorseller/0976-01-10-tzimiskes-nomisma.jpg",
    baslik:        "I. Ioannes Tzimiskes — altın nomisma (ön yüz)",
    gorsel_alt:    "I. Ioannes Tzimiskes adına basılmış Bizans altın nomismasının ön yüzü",
    eser:          "Nomisma with John I Zimisces (obverse) — Cleveland Museum of Art, 1968.61.a",
    sanatci:       "Bizans darphanesi, Konstantinopolis (anonim)",
    yil:           "969 (Cleveland/Commons beyanı; Tzimiskes'in tahta çıkış yılı)",
    lisans:        "CC0",
    gorsel_kaynak: "https://commons.wikimedia.org/wiki/File:Byzantium,_Constantinople,_10th_century_-_Nomisma_with_John_I_Zimisces_(obverse)_-_1968.61.a_-_Cleveland_Museum_of_Art.jpg",
    kesinlik:      "cagdas",
    lisans_olcum:  "KABUL (Commons API, 8 Aralık 2026) · LicenseShortName 'CC0' · kategori CC-Zero, Coins of Ioannes I Tzimiskes, Images from Cleveland Museum of Art",
    not:           "Sikke Tzimiskes'in saltanatı (969-976) sırasındandır; bağ ölüm maddesine (976-01-10). Cleveland sayfası okunmadı."
  },

  // ── 7. I. Aleksios Komnenos — Dumbarton Oaks aspron trachy ───────────────────────────
  {
    id:            "1081-02-14-aleksios1-aspron-trachy",
    tur:           "madde",
    olay:          ["1081-02-14|Aleksios"],
    kisi_id:       "aleksios1-komnenos",
    url:           "assets/gorseller/1081-02-14-aleksios1-aspron-trachy.jpg",
    baslik:        "I. Aleksios Komnenos — aspron trachy (elektron sikke)",
    gorsel_alt:    "I. Aleksios Komnenos adına basılmış, 30 mm çaplı Bizans elektron aspron trachy sikkesi",
    eser:          "Aspron trachy of Alexios I — Dumbarton Oaks Byzantine Coins; 1092-1093, Konstantinopolis, elektron, 4,34 g, 30 mm",
    sanatci:       "Bizans darphanesi (anonim)",
    yil:           "1092-1093 (Dumbarton Oaks/Commons beyanı) — olaydan (1081) 11 yıl sonra",
    lisans:        "PD-Art",
    gorsel_kaynak: "https://commons.wikimedia.org/wiki/File:Aspron_trachy_of_Alexios_I.png",
    kesinlik:      "cagdas",
    lisans_olcum:  "KABUL (Commons API, 8 Aralık 2026) · LicenseShortName 'Public domain' · kategori PD-Art (PD-old-auto-expired), Coins of Alexios I Komnenos · Artist/Credit: Dumbarton Oaks",
    not:           "HYPERPYRON DEĞİL: PD/CC0 hyperpyron görseli bulunamadı (CNG/Scroch sürümleri CC BY-SA, RED). Sikke 1081 isyanından 11 yıl sonra, ama aynı hükümdarın saltanatındandır; 1081'in 'Aleksios isyan etti' maddesine hükümdarın sikkesi olarak bağlandı. Dumbarton Oaks sayfası okunmadı."
  },

  // ── 8. VIII. Mikhael Palaiologos — Dumbarton Oaks hyperpyronu ────────────────────────
  {
    id:            "1282-12-11-mikhael8-hyperpyron",
    tur:           "madde",
    olay:          ["1282-12-11|Mihail"],
    kisi_id:       "mikhael8-palaiologos",
    url:           "assets/gorseller/1282-12-11-mikhael8-hyperpyron.jpg",
    baslik:        "VIII. Mikhael Palaiologos — altın hyperpyron",
    gorsel_alt:    "VIII. Mikhael Palaiologos adına basılmış, 24 mm çaplı Bizans altın hyperpyron",
    eser:          "Hyperpyron of Michael VIII — Dumbarton Oaks Byzantine Coins; 1261-1272?, Konstantinopolis, altın, 3,98 g, 24 mm",
    sanatci:       "Bizans darphanesi (anonim)",
    yil:           "1261-1272? (Dumbarton Oaks/Commons beyanı; soru işaretli)",
    lisans:        "PD-Art",
    gorsel_kaynak: "https://commons.wikimedia.org/wiki/File:Hyperpyron_of_Michael_VIII.png",
    kesinlik:      "cagdas",
    lisans_olcum:  "KABUL (Commons API, 8 Aralık 2026) · LicenseShortName 'Public domain' · kategori PD-Art (PD-old-70), CC-PD-Mark, Coins of Michael VIII Palaiologos · Artist: Dumbarton Oaks",
    not:           "İlk partideki CC BY-SA hyperpyron adayları yerine bu PD sürümü alındı. 1261 (şehrin geri alınışı) maddesi kronolojide yok; bağ ölüm maddesine (1282-12-11). Tarih aralığı Dumbarton Oaks'ta soru işaretlidir; Dumbarton Oaks sayfası okunmadı."
  },

  // ── 9. Theodoros Metokhites — Khora (Kariye) bağış mozaiği ───────────────────────────
  {
    id:            "1315-01-01-metokhites-khora-bagis-mozaigi",
    tur:           "madde",
    olay:          ["1315-01-01|Metokhites", "1321-06-01|Kariye"],
    url:           "assets/gorseller/1315-01-01-metokhites-khora-bagis-mozaigi.jpg",
    baslik:        "Theodoros Metokhites Christ'e Khora kilisesini sunuyor — Kariye bağış mozaiği",
    gorsel_alt:    "Kariye (Khora) Kilisesi'nin iç narteks kapısı üstündeki lunetin bağış mozaiğinde, tahtta oturan Christ'e kilisenin maketini sunan Theodoros Metokhites",
    eser:          "Kariye Camii, Enthroned Christ and Donor Mosaic — Dumbarton Oaks/Byzantine Institute fotoğrafı MSBZ004-ICFA-KC-BIA-0016 (Commons dosyası: Christ and Theodore Metochites, view of lunette)",
    sanatci:       "Anonim Bizans mozaikçisi; fotoğraf: Byzantine Institute ekibi",
    yil:           "fotoğraf 1953 (Commons beyanı); mozaik 14. yy başı (kronoloji maddeleri: 1315, 1321)",
    lisans:        "CC0",
    gorsel_kaynak: "https://commons.wikimedia.org/wiki/File:Kariye_Camii,_Enthroned_Christ_and_Donor_Mosaic,_Istanbul,_Turkey_-_Christ_and_Theodore_Metochites,_view_of_lunette_-_MSBZ004-ICFA-KC-BIA-0016_-_Dumbarton_Oaks.jpg",
    kesinlik:      "cagdas",
    lisans_olcum:  "KABUL (Commons API, 8 Aralık 2026) · LicenseShortName 'CC0' · kategori CC-Zero, Dedication mosaic (Chora Church) · Artist: Byzantine Institute staff, Credit: Dumbarton Oaks",
    not:           "`kisi_id` YAZILMADI: Metokhites için kişi kartı üç kişi dosyasında yok. Mozaiğin kesin yapım yılı Commons'ta YOK (fotoğraf 1953); 14. yy başı tarihi kronoloji maddelerinden (1315, 1321) alındı, akademik kaynakta ayrıca doğrulanmadı. Mozaik temizlik ÖNCESİ/SONRASI karesi seçimi gözle doğrulanmalı."
  },

  // ── 10. Konstantinopolis kara surları — 1836 gravürü ─────────────────────────────────
  {
    id:            "0413-01-01-theodosius-surlari-gravuru-1836",
    tur:           "madde",
    olay:          ["0413-01-01|surları"],
    url:           "assets/gorseller/0413-01-01-theodosius-surlari-gravuru-1836.jpg",
    baslik:        "Konstantinopolis'in üçlü kara surları, Topkapı yakınında (1836 gravürü)",
    gorsel_alt:    "Konstantinopolis kara surlarının Topkapı yakınındaki üçlü sur hattını gösteren 19. yüzyıl gravürü",
    eser:          "'The Triple Wall of Constantinople, on the land side near Top Kapoussi' — Constantinople and the Scenery of the Seven Churches of Asia Minor (Fisher, Londra/Paris, 1836-38)",
    sanatci:       "Thomas Allom (çizim); metin: Robert Walsh",
    yil:           "1836",
    lisans:        "PD-Art",
    gorsel_kaynak: "https://commons.wikimedia.org/wiki/File:The_Triple_Wall_of_Constantinople,_on_the_land_side_near_Top_Kapoussi_-_Walsh_Robert_%26_Allom_Thomas_-_1836.jpg",
    kesinlik:      "donem-sonrasi-tasvir",
    lisans_olcum:  "KABUL (Commons API, 8 Aralık 2026) · LicenseShortName 'Public domain' · kategori PD-Art (PD-old), PD US expired, Theodosian Walls · kaynak travelogues.gr",
    not:           "Olaydan (413) 1400 yıl sonra yapılmış 19. yy gravürü; surların o günkü hâli DEĞİL, sonraki onarımlı ve harap hâlidir. Fotoğraf yerine seçildi çünkü Carole Raddato fotoğrafı CC BY-SA (RED). `kisi_id` YAZILMADI (madde metni surları Anthemios'a bağlar; Anthemios kartı yok)."
  }
];
