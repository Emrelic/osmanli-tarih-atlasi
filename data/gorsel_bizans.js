// ============================================================================
// GÖRSEL MADDE — BİZANS (395–1453), dilim R3 + R4  [ROMA programı, dalga 4 — GÖRSEL]
// ============================================================================
// Yazan: ROMA-gorsel oturumu, 8 Aralık 2026. Şema: `data/gorsel_madde.js` başlığı ve
// `denetim/SEMA-GORSEL-MADDE-0913.md` (aynı alan adları; `tur:"albüm"` kayıtları orada).
// Dal: roma-R3R4-1208-gorsel. Parti: 10 KAYIT (2'si albüm) = 12 GÖRSEL.
//
// 🔴 AD ALANI: dosya adı `gorsel_bizans.js` ama değişken `window.GORSEL_MADDE_BIZANS`.
//    Sebep: app.js `_gorselHavuz()` yalnız /^GORSEL_MADDE(_[A-Z0-9]+)?$/ adlarını toplar
//    (app.js:14373); `GORSEL_BIZANS` havuza HİÇ girmezdi. (CLAUDE.md "ayrı dosya → ayrı
//    ad alanı" kuralı `<tur>_<kisaltma>` der; burada tür = GORSEL_MADDE kabul edildi.)
//    index.html'e <script> satırı EKLENMEDİ (görev yalnız bu dosyayı kapsıyor; ekleme KASA'da).
//
// 🔴 GÖRSEL DOSYALARI İNDİRİLMEDİ (görev emri). `url:` alanı, görseller indirildiğinde
//    konacak YEREL YOLDUR (`assets/gorseller/<ilk-olay>-<slug>.jpg`, gorsel_madde.js
//    konvansiyonu); şu an o dosyalar YOKTUR. İndirme/küçültme (700 px, JPEG q82) ve
//    "açıp gözle gör, gorsel_alt'ı ona göre doğrula" adımı KASA/yazma makinesine borçtur.
//    `gorsel_alt` metinleri Commons dosya sayfasının tarifinden yazıldı, görsel GÖRÜLMEDİ.
//
// ── LİSANS — her kayıt Commons API ile CANLI okundu (8 Aralık 2026) ─────────────────
//   commons.wikimedia.org/w/api.php?action=query&prop=imageinfo|categories
//     &iiprop=extmetadata|url&titles=File:...   (LicenseShortName + Artist + DateTimeOriginal
//     + kategori). Her kaydın `lisans_olcum:` alanında okunan değer yazılı.
//   KABUL jetonları (şema): PD-Art / PD-old-100 / CC0 — 11 görsel.
//   🔴 ŞEMA ÇELİŞKİSİ — 1 görsel CC BY-SA 2.0 (Theodosius surları, fotoğraf: Carole Raddato):
//   görev emri (R3+R4 brifi) CC BY / CC BY-SA'yı açıkça kabul ediyor, ama
//   SEMA-GORSEL-MADDE-0913.md "CC-BY-SA dahil HER ŞEY BAŞKA = RED" diyor ve
//   denetim/ARAC-GORSEL-LISANS-0913.py bunu eler. Kayıt `lisans:"CC-BY-SA-2.0"` ile yazıldı
//   (3D yapı fotoğrafı: PD-Art uygulanmaz, dönemden kamu malı fotoğraf yok; Commons'taki
//   "PD-user" fotoğrafların yazarı belirtilmemişti, alınmadı). KASA karar versin: şemayı
//   CC BY-SA'ya aç (atıf: yazar adı arayüzde görünmeli) ya da bu kaydı düşür.
//
// ── BAĞLAMA — `olay:[...]` değerleri kronoloji `t:` ile BİREBİR ────────────────────
//   Okunan dosyalar: origin/roma-R3-1208-a|b|c `data/kronoloji_bizans_r3a|r3b|r3c.js`,
//   origin/roma-R4-1208-a `data/kronoloji_bizans_r4a.js`, origin/main `data/kronoloji_bizans.js`.
//   Çok maddeli günlerde `gün|başlıkta geçen söz` ayırıcısı kullanıldı (app.js ekKartBagliMi).
//   Her `t:` ve ayırıcı söz, maddenin `b:` metninde aranarak DOĞRULANDI (node ile, aşağıdaki
//   rapora bak). Aynı maddeye iki kayıt düşmesin diye (find() ilk eşleşeni alır) çakışma
//   tarandı: tek madde — iki kayıt YOK.
//   BAĞLANAMAYAN (kronolojide madde yok → `olay:` o kayıtta yazılmadı): II. Manuel (Paris
//   suppl. gr. 309) reddedildi, aşağıda; Deesis/Ayasofya ve VIII. Mikhael hyperpyronu için
//   1261 (şehrin geri alınışı) maddesi hiçbir dalda YOK → o görseller bu partiye ALINMADI.
//
// ── KİŞİ KARTI BAĞI (`kisi_id`) — yalnız kart kimliği VAR olanlara ──────────────────
//   origin/roma-R3-1208-kisi `data/kisiler_bizans_r3.js` + origin/roma-R4-1208-kisi
//   `data/kisiler_bizans_r4.js` okundu. Kartı olmayan kişiler için `kisi_id` YAZILMADI:
//   IX. Konstantinos Monomakhos, II. Iustinianos, III. Mikhail (ve Eirene/Piroska Komnene —
//   kisiler_bizans_r3'teki "eirene" VIII. yy İmparatoriçesi Eirene'dir, başka kişi).
//
// ── REDDEDİLEN / ALINMAYAN ADAYLAR (neden) ──────────────────────────────────────────
//   • File:Manuel II Paleologus.jpg (Paris suppl. gr. 309, Theodoros'un cenaze söylevi
//     minyatürü): lisans PD Old, ama Commons'ta ESERİN TARİHİ YOK (yalnız yükleme tarihi
//     2006), yazar "özgün yükleyici Pitchka" — tarihi/yazarı belirsiz → REDDEDİLDİ.
//   • File:Hyperpyron of Michael VIII Palaiologos.jpg (CNG, CC BY-SA 2.5) ve
//     File:MichaelVIIIPaleologusVirginMaryOverWallOfConstantinople.jpg (PHGCOM, CC BY-SA 3.0):
//     lisans açık ama (a) PD/CC0 alternatifi varken 3. CC BY-SA eklenmedi, (b) 1261 bağı yok;
//     yalnız 1282-12-11 (ölüm) bağlanabilirdi. Sonraki partiye aday.
//   • File:Deesis mosaic Hagia Sophia.jpg (Myrabella, PD-Art, 13. yy): lisans temiz;
//     bağlanacak 1261 maddesi yok → sonraki partiye aday (kronolojiye 1261 gelince).
//   • File:II Janos es Piroska.jpg: yazar ve kaynak makine-okunur YOK ("no machine-readable
//     author/source") → aynı mozaiğin Yorck sürümü seçildi.
//   • File:Mosaic of Theodora - Basilica San Vitale (Ravenna).jpg (CC BY-SA 4.0, Petar
//     Milošević) ve File:Justinian mosaic, San Vitale... (CC BY 2.0, Steven Zucker): PD-Art
//     karşılıkları varken CC'li sürümler alınmadı.
//   • File:Histamenon of Basil II & Constantine VIII.jpg (CNG, CC BY-SA 2.5): PD-Art Psalter
//     minyatürü varken alınmadı.
//   • File:MadridSkylitzesFol80r.jpg: bağladığı olay (Basileios'un ortak imparator
//     taçlanışı, 866) kronolojide YOK; yerine kuşatma/cinayet sahnesi ("Assassination of
//     Michael III") alındı.
//   • File:Basil II mosaic.jpg / Basilios II.jpg ve benzeri "Basil II" portreleri: kaynak
//     eserleri (Psalter ya da 19. yy kopyası) doğrulanmadığından alınmadı.
//
// ── KESİNLİK ───────────────────────────────────────────────────────────────────────
//   cagdas: San Vitale (547), Zoe-Konstantinos mozaiği (11. yy), Ioannes-Eirene mozaiği
//   (12. yy başı), Herakleios ve II. Iustinianos solidusları (olay dönemi sikkesi), Psalter
//   (yak. 1000), Vat. gr. 1176 (12. yy), Pisanello madalyası (1438; Floransa Konsili).
//   donem-sonrasi-tasvir: Skylitzes minyatürleri (11.-13. yy, olaylardan 1-4 yüzyıl sonra),
//   Theodosius surları fotoğrafı (2017; yapı 413'ten, onarımlı).
//
// ── OKUNAN / OKUNMAYAN ─────────────────────────────────────────────────────────────
//   Okundu: Commons API (extmetadata + kategori) her dosya için; kronoloji ve kişi dosyaları
//   (yukarıdaki dallar). OKUNMADI: Met/NGA/Bibl. Marciana/BAV/BnF kendi sayfaları (Commons
//   beyanı esas alındı — "okunmadı" yazılır, doğrulanmış sayılmaz); eserlerin akademik
//   tarihlemesi (örn. Vat. gr. 1176'nın kesin yılı, Madrid Skylitzes'in kesin yılı) TDV/akademik
//   kaynakta AYRICA DOĞRULANMADI: tarih alanları "Commons beyanı" diye işaretlendi.
// ============================================================================

window.GORSEL_MADDE_BIZANS = [
  // ── 1. SAN VITALE (Ravenna) — albüm: Iustinianos ve Theodora mozaikleri ─────────
  {
    id:      "0540-01-01-san-vitale-iustinianos-theodora-albumu",
    tur:     "albüm",
    olay:    ["0540-01-01|Ravenna"],
    baslik:  "San Vitale mozaikleri (Ravenna) — Iustinianos ve Theodora",
    // Şemada tek `kisi_id` var; ikinci kişi kartı (Theodora, id "theodora-bizans") için ayrı alan
    // UYDURULMADI — bağlama zaten olay:[...] üzerinden yürür; kart bağı KASA'da karar verilir.
    kisi_id: "iustinianos-i",
    gorseller: [
      {
        url:           "assets/gorseller/0540-01-01-san-vitale-iustinianos.jpg",
        baslik:        "İmparator Iustinianos — San Vitale koro mozaiği, Iustinianos portresi ayrıntısı",
        gorsel_alt:    "Ravenna San Vitale koro mozaiğinde, Piskopos Maximianus ve maiyetiyle gösterilen sahneden İmparator Iustinianos'un büstü",
        eser:          "San Vitale koro mozaiği, 'Kaiser Justinian und Bischof Maximilianus und sein Hof' sahnesi, Ravenna (Commons: Yorck Project taraması)",
        sanatci:       "Meister von San Vitale in Ravenna (anonim usta)",
        yil:           "547'den önce (Commons beyanı)",
        lisans:        "PD-Art",
        gorsel_kaynak: "https://commons.wikimedia.org/wiki/File:Meister_von_San_Vitale_in_Ravenna.jpg",
        kesinlik:      "cagdas",
        lisans_olcum:  "KABUL (Commons API, 8 Aralık 2026) · LicenseShortName 'Public domain' · kategori PD-Art (Yorck Project) · eser VI. yy, kopyası yok",
        not:           "Mozaiğin yapıldığı tarih Commons'ta 'before 547'; San Vitale'nin 547'de kutsandığı Commons başlığında geçiyor, akademik kaynakla AYRICA doğrulanmadı. Olay bağı: Ravenna 540 (Romalılar şehre girdi) — Ravenna'nın İmparatorluk idaresine dönüşü."
      },
      {
        url:           "assets/gorseller/0540-01-01-san-vitale-theodora.jpg",
        baslik:        "İmparatoriçe Theodora — San Vitale mozaiği ayrıntısı",
        gorsel_alt:    "Ravenna San Vitale Bazilikası'ndaki 'İmparatoriçe Theodora ve maiyeti' mozaiğinden Theodora'nın ayrıntısı",
        eser:          "'Empress Theodora and Her Court' mozaiği, San Vitale, Ravenna",
        sanatci:       "Meister von San Vitale in Ravenna (anonim usta)",
        yil:           "547 (Commons beyanı)",
        lisans:        "PD-old-100",
        gorsel_kaynak: "https://commons.wikimedia.org/wiki/File:Mosaic_of_empress_Theodora,_Ravenna,_San_Vitale,_547.jpg",
        kesinlik:      "cagdas",
        lisans_olcum:  "KABUL (Commons API, 8 Aralık 2026) · LicenseShortName 'Public domain' · kategori PD-Art (PD-old-100), CC-PD-Mark · Credit: 'scanned by Szilas from A magyar Szent Korona, Kossuth 2000' (tarama kaynağı Commons beyanı)",
        not:           "Tarih (547) Commons beyanıdır. Theodora 27 Haziran 548'de öldü (kisiler_bizans_r3'teki kart); mozaik ölümünden bir yıl önce tarihli."
      }
    ]
  },

  // ── 2. ZOE ve IX. KONSTANTİNOS — albüm: Ayasofya mozaiği + Skylitzes düğün ────────
  {
    id:      "1042-06-12-zoe-konstantinos9-albumu",
    tur:     "albüm",
    olay:    ["1042-06-12", "1042-04-21|Zoe"],
    baslik:  "Zoe ve IX. Konstantinos Monomakhos — Ayasofya mozaiği ve düğün minyatürü",
    kisi_id: "zoe-bizans",
    gorseller: [
      {
        url:           "assets/gorseller/1042-06-12-zoe-konstantinos9-ayasofya-mozaigi.jpg",
        baslik:        "Zoe ve IX. Konstantinos Monomakhos — Ayasofya güney galerisi mozaiği",
        gorsel_alt:    "Tahtta oturan Christ Pantokrator'un iki yanında, IX. Konstantinos Monomakhos ve İmparatoriçe Zoe'yu gösteren Ayasofya mozaiği",
        eser:          "'Empress Zoe mosaic', Ayasofya (İstanbul), 11. yüzyıl (Commons beyanı); fotoğraf: Myrabella, 8 Kasım 2012",
        sanatci:       "Anonim Bizans mozaikçisi; fotoğraf: Myrabella",
        yil:           "11. yüzyıl (Commons beyanı)",
        lisans:        "PD-Art",
        gorsel_kaynak: "https://commons.wikimedia.org/wiki/File:Empress_Zoe_mosaic_Hagia_Sophia.jpg",
        kesinlik:      "cagdas",
        lisans_olcum:  "KABUL (Commons API, 8 Aralık 2026) · LicenseShortName 'Public domain' · kategori PD-old-100-expired, PD-Art (PD-old-100-expired), CC-PD-Mark · 2B eserin sadık fotoğrafı",
        not:           "Commons yalnız 'Zoe mozaikleri, 11. yy; Christ'in sağında IX. Konstantinos Monomakhos, solunda Zoe' diyor. Mozaiğin tarihlemesi ve figürlerin başka hükümdarlardan uyarlanıp uyarlanmadığı akademik kaynakta OKUNMADI."
      },
      {
        url:           "assets/gorseller/1042-06-12-zoe-konstantinos9-skylitzes-dugun.jpg",
        baslik:        "Zoe ile IX. Konstantinos'un düğünü — Madrid Skylitzes minyatürü",
        gorsel_alt:    "Madrid Skylitzes el yazmasının 217v yaprağındaki, Zoe ile Konstantinos'un düğününü gösteren minyatür",
        eser:          "Madrid Skylitzes (Biblioteca Nacional de España, vitr. 26-2), fol. 217v (Commons: 'Scylitzes chronicle. Folio 217.v')",
        sanatci:       "Anonim (el yazması ressamları)",
        yil:           "12. yüzyıl (Commons beyanı)",
        lisans:        "PD-old-100",
        gorsel_kaynak: "https://commons.wikimedia.org/wiki/File:Wedding_Konstantin_and_Zoe.jpg",
        kesinlik:      "donem-sonrasi-tasvir",
        lisans_olcum:  "KABUL (Commons API, 8 Aralık 2026) · LicenseShortName 'Public domain' · kategori PD-Art (PD-old-100), CC-PD-Mark, Madrid Skylitzes",
        not:           "Olaydan (1042) yaklaşık bir yüzyıl sonra yapılmış tasvir; Commons tarihi '12. yüzyıl'. Dosyanın küçük bir kırpma olduğu (304x373) için asıl yapraktan daha büyük sürüm aranabilir (borç)."
      }
    ]
  },

  // ── 3. II. IOANNES KOMNENOS ve EIRENE — Ayasofya mozaiği ─────────────────────────
  {
    id:            "1118-08-15-ioannes2-komnenos-eirene-ayasofya-mozaigi",
    tur:           "madde",
    olay:          ["1118-08-15"],
    kisi_id:       "ioannes2-komnenos",
    url:           "assets/gorseller/1118-08-15-ioannes2-komnenos-eirene-ayasofya-mozaigi.jpg",
    baslik:        "II. Ioannes Komnenos ve İmparatoriçe Eirene — Ayasofya mozaiği",
    gorsel_alt:    "Ayasofya güney galerisinde, tahtta oturan Meryem ve çocuk Christ'in iki yanında İmparator II. Ioannes Komnenos ile İmparatoriçe Eirene'yi gösteren mozaik",
    eser:          "Komnenos mozaiği, Ayasofya güney galerisi (Commons: 'Thronende Maria ... zwischen Kaiser Johann II. und Kaiserin Irene'); Yorck Project taraması",
    sanatci:       "Byzantinischer Mosaizist um 1118 (anonim Bizans mozaikçisi)",
    yil:           "yaklaşık 1118 (Commons beyanı)",
    lisans:        "PD-Art",
    gorsel_kaynak: "https://commons.wikimedia.org/wiki/File:Byzantinischer_Mosaizist_um_1118_001.jpg",
    kesinlik:      "cagdas",
    lisans_olcum:  "KABUL (Commons API, 8 Aralık 2026) · LicenseShortName 'Public domain' · kategori PD-Art (Yorck Project), Hagia Sophia (Istanbul) - Komnenos mosaics",
    not:           "Tarih ÇELİŞKİSİ (beyan): aynı Commons dosyasının İngilizce etiketi 'ca. 1118', Fransızca etiketi '11. yüzyıl' diyor — ikincisi II. Ioannes'in (1118-1143) dönemiyle tutmuyor, yazım hatası sayıldı; akademik kaynakla AYRICA doğrulanmadı. Eirene = Piroska (Macar prenses), kisiler_bizans_r3'teki VIII. yy 'eirene' kartı DEĞİL; ona kart bağı verilmedi."
  },

  // ── 4. HERAKLEIOS — solidus (MET, CC0) ──────────────────────────────────────────
  {
    id:            "0628-04-08-herakleios-solidus-638-641",
    tur:           "madde",
    olay:          ["0628-04-08|Herakleios", "0638-01-01|Herakleios"],
    kisi_id:       "herakleios",
    url:           "assets/gorseller/0628-04-08-herakleios-solidus-638-641.jpg",
    baslik:        "Herakleios, oğlu Herakleios Konstantinos ve Herakleonas — altın solidus",
    gorsel_alt:    "İmparator Herakleios'u oğulları Herakleios Konstantinos ve Herakleonas ile birlikte gösteren Bizans altın solidus (ön yüz)",
    eser:          "Gold solidus of Heraclius, Heraclius Constantine, and Heraclonas — Metropolitan Museum of Art, MET 04.2.822 (Commons: 'tem042822o' = ön yüz)",
    sanatci:       "Bizans darphanesi (anonim)",
    yil:           "638-641 (Met beyanı, Commons DateTimeOriginal)",
    lisans:        "CC0",
    gorsel_kaynak: "https://commons.wikimedia.org/wiki/File:Solidus_of_Heraclius,_Heraclius_Constantine,_and_Heraclonas_MET_tem042822o.jpg",
    kesinlik:      "cagdas",
    lisans_olcum:  "KABUL (Commons API, 8 Aralık 2026) · LicenseShortName 'CC0' · kategori CC-Zero, Images from Metropolitan Museum of Art (Met Open Access, GWToolset)",
    not:           "Sikke 638-641 tarihli (Herakleios'un son yılları, Herakleonas ortak imparator); bağlandığı 628 (İran barışı) maddesinden ~10 yıl sonradır — Herakleios'un adı geçen maddelere bağlandı, '628 sikkesi' DENMİYOR. Görsel Met'in kendi sayfasından OKUNMADI (Commons beyanı). Commons dosyası 276x276 küçük; Met açık erişim sayfasından büyüğü indirilebilir (borç)."
  },

  // ── 5. II. IUSTINIANOS — solidus (MET, CC0) ─────────────────────────────────────
  {
    id:            "0685-09-01-iustinianos2-solidus-692-695",
    tur:           "madde",
    olay:          ["0685-09-01|Iustinianos", "0695-01-01|Iustinianos"],
    url:           "assets/gorseller/0685-09-01-iustinianos2-solidus-692-695.jpg",
    baslik:        "II. Iustinianos — ilk saltanat dönemi altın solidusu (Christ Pantokrator'lu)",
    gorsel_alt:    "II. Iustinianos'un ilk saltanatına ait, ön yüzünde Christ Pantokrator bulunan Bizans altın solidus",
    eser:          "Solidus of Justinian II (685-95) — Metropolitan Museum of Art, MET 10.130.1495 (Commons: 'temp101301495obv' = ön yüz)",
    sanatci:       "Bizans darphanesi (anonim)",
    yil:           "692-695 (Met beyanı, Commons DateTimeOriginal; 'Gold Solidus of Justinian II' başlığında saltanat 685-695)",
    lisans:        "CC0",
    gorsel_kaynak: "https://commons.wikimedia.org/wiki/File:Solidus_of_Justinian_II_(685-95)_MET_temp101301495obv.jpg",
    kesinlik:      "cagdas",
    lisans_olcum:  "KABUL (Commons API, 8 Aralık 2026) · LicenseShortName 'CC0' · kategori CC-Zero, Christ Pantokrator, Images from Metropolitan Museum of Art",
    not:           "Sikke Met'in 692-695 tarihlemesine göre ilk saltanat dönemindendir (685-695). II. Iustinianos için kisiler_bizans_r3/r4'te kart yok → kisi_id yazılmadı. Commons dosyası 264x268 küçük; Met sayfasından büyüğü borç."
  },

  // ── 6. II. BASILEIOS — Psalter minyatürü (Marciana) ─────────────────────────────
  {
    id:            "0976-01-01-basileios2-psalter-marciana",
    tur:           "madde",
    olay:          ["0976-01-01|Basileios", "1025-12-01|Basileios"],
    kisi_id:       "basileios-ii",
    url:           "assets/gorseller/0976-01-01-basileios2-psalter-marciana.jpg",
    baslik:        "II. Basileios — Venedik Psalter'i (Marc. gr. 17) fol. 3r minyatürü",
    gorsel_alt:    "II. Basileios'u zafer kıyafetiyle, melekler tarafından taçlandırılırken gösteren Basileios Psalter'i minyatürü",
    eser:          "Psalter of Basil II (Psalter of Venice), Biblioteca Nazionale Marciana, Ms. gr. 17, fol. 3r",
    sanatci:       "Anonim Bizans el yazması ressamı (Commons: 'from the Middle Ages, unknown')",
    yil:           "11. yüzyıl (Commons beyanı; Commons yapısal verisi yaklaşık 1050)",
    lisans:        "PD-old-100",
    gorsel_kaynak: "https://commons.wikimedia.org/wiki/File:Basileios_II,_BNM,_MS._gr._17_Fol._3r.jpg",
    kesinlik:      "cagdas",
    lisans_olcum:  "KABUL (Commons API, 8 Aralık 2026) · LicenseShortName 'Public domain' · kategori PD-Art (PD-old-100), CC-PD-Mark, Psalter of Basil II",
    not:           "Ressamın adının bilinmemesi bu yapıtlar için olağandır; eser ve yer (Marciana, gr. 17, fol. 3r) belli olduğundan reddedilmedi. Tarih Commons'ta '11. yüzyıl'; hükümdar II. Basileios 976-1025 hüküm sürdü — el yazmasının yapım yılı akademik kaynakta AYRICA doğrulanmadı ('yaklaşık 1000' yazılmadı)."
  },

  // ── 7. Madrid Skylitzes — III. Mikhail'in öldürülmesi ───────────────────────────
  {
    id:            "0867-09-23-skylitzes-mikhail3-suikast",
    tur:           "madde",
    olay:          ["0867-09-23|Mikhail"],
    url:           "assets/gorseller/0867-09-23-skylitzes-mikhail3-suikast.jpg",
    baslik:        "III. Mikhail'in öldürülmesi — Madrid Skylitzes minyatürü",
    gorsel_alt:    "Madrid Skylitzes el yazmasından, İmparator III. Mikhail'in I. Basileios'un adamlarınca öldürülüşünü gösteren minyatür",
    eser:          "Madrid Skylitzes (Biblioteca Nacional de España, vitr. 26-2) — Commons kategorisi: Madrid Skylitzes; 'Murder in art'",
    sanatci:       "Anonim (Commons: 'Unknown, 13th-century author')",
    yil:           "Commons: 13. yüzyıl yazarı; aynı el yazmasının öteki Commons dosyaları '11.-13. yüzyıl' diyor (tarih kesin DEĞİL)",
    lisans:        "PD-old-100",
    gorsel_kaynak: "https://commons.wikimedia.org/wiki/File:Assassination_of_Michael_III.png",
    kesinlik:      "donem-sonrasi-tasvir",
    lisans_olcum:  "KABUL (Commons API, 8 Aralık 2026) · LicenseShortName 'Public domain' · kategori CC-PD-Mark, Author died more than 100 years ago public domain images, Madrid Skylitzes · DateTimeOriginal alanı yükleme tarihidir (2013), eser tarihi değil",
    not:           "SINIRDA kayıt: yazar 'bilinmiyor', tarih aralıklı. Eser (Madrid Skylitzes) ve yeri belli olduğu için alındı; 'unknown date' reddi dosya YÜKLEME tarihine değil eserin tarihine bakar, burada eser tarihi 11.-13. yy aralığıdır. Olaydan (867) yüzyıllar sonra yapılmıştır. Kesin yaprak numarası Commons'ta yok — okunmadı."
  },

  // ── 8. I. MANUEL KOMNENOS — Vat. gr. 1176 minyatürü ────────────────────────────
  {
    id:            "1143-04-08-manuel1-komnenos-vat-gr-1176",
    tur:           "madde",
    olay:          ["1143-04-08|Manuel"],
    kisi_id:       "manuel1-komnenos",
    url:           "assets/gorseller/1143-04-08-manuel1-komnenos-vat-gr-1176.jpg",
    baslik:        "I. Manuel Komnenos — Vat. gr. 1176 minyatürü",
    gorsel_alt:    "İmparator I. Manuel Komnenos'u imparatorluk kıyafetiyle, Antakyalı Maria ile ikili portrenin parçası olarak gösteren el yazması minyatürü",
    eser:          "Vaticanus Graecus 1176, Manuel I Komnenos ve Maria of Antioch çift portresi (Vatikan Kütüphanesi)",
    sanatci:       "Anonim Bizans el yazması ressamı (Commons beyanı yok; yükleyici User:Tokle, ressam değil)",
    yil:           "12. yüzyıl (Commons beyanı)",
    lisans:        "PD-old-100",
    gorsel_kaynak: "https://commons.wikimedia.org/wiki/File:Manuel_I_Comnenus.jpg",
    kesinlik:      "cagdas",
    lisans_olcum:  "KABUL (Commons API, 8 Aralık 2026) · LicenseShortName 'Public domain' · kategori PD-Art (PD-old-100), PD US expired, CC-PD-Mark, 'Vat.gr.1176, portrait of Manuel I Komnenos and Maria of Antioch'",
    not:           "Çift portrenin yalnız Manuel kesiti. Minyatürün kesin tarihi Commons'ta '12. yüzyıl'dan ayrıntılı DEĞİL; Maria ile evlilik 1161 (kisiler_bizans_r4 kartında), dolayısıyla çift portrenin bu tarihten sonra yapıldığı varsayımı BU kayıtta yazılmadı (akademik kaynak okunmadı). Manuel'in cülûs maddesi (1143-04-08) bağlandı; vefat maddesi (1180-09-24) kronolojide YOK (R4a dosyasında yok)."
  },

  // ── 9. VIII. IOANNES PALAIOLOGOS — Pisanello madalyası (NGA, CC0) ────────────────
  {
    id:            "1437-01-01-ioannes8-pisanello-madalyasi",
    tur:           "madde",
    olay:          ["1437-01-01|birlik", "1439-07-06|Floransa"],
    kisi_id:       "ioannes8-palaiologos",
    url:           "assets/gorseller/1437-01-01-ioannes8-pisanello-madalyasi.jpg",
    baslik:        "VIII. Ioannes Palaiologos — Pisanello madalyası (1438), ön yüz",
    gorsel_alt:    "Pisanello'nun 1438'de Ferrara'da yaptığı, İmparator VIII. Ioannes Palaiologos'un profilden büstünü gösteren bronz madalya (ön yüz)",
    eser:          "John VIII Palaeologus, 1392-1448, Emperor of Constantinople 1425 [obverse] — National Gallery of Art, Washington (Commons dosya adındaki kimlik: NGA 44314)",
    sanatci:       "Pisanello",
    yil:           "1438",
    lisans:        "CC0",
    gorsel_kaynak: "https://commons.wikimedia.org/wiki/File:Pisanello,_John_VIII_Palaeologus,_1392-1448,_Emperor_of_Constantinople_1425_(obverse),_1438,_NGA_44314.jpg",
    kesinlik:      "cagdas",
    lisans_olcum:  "KABUL (Commons API, 8 Aralık 2026) · LicenseShortName 'CC0' · kategori CC-Zero, Ioannes VIII Palaiologos medal, Images from the National Gallery of Art (Open Access)",
    not:           "Madalya, imparatorun Ferrara-Floransa Konsili'ne gelişi (1438) sırasında yapıldı; bağlanan maddeler: 1437 (İtalya'ya gidiş) ve 1439-07-06 (Floransa birliği ilanı). Met'teki aynı model dökümü (File:Medal- John VIII Palaeologus MET DT3575.jpg, CC0) Commons'ta 'model 1439 (belki 17. yy dökümü)' diye ayrı beyanlıdır ve alınmadı. NGA sayfası OKUNMADI (Commons beyanı)."
  },

  // ── 10. THEODOSIUS SURLARI — fotoğraf (CC BY-SA 2.0; ŞEMA ÇELİŞKİSİ, üst yoruma bak) ──
  {
    id:            "0413-01-01-theodosius-surlari-raddato-2017",
    tur:           "madde",
    olay:          ["0413-01-01|surları", "0447-01-01|surlar"],
    url:           "assets/gorseller/0413-01-01-theodosius-surlari-raddato-2017.jpg",
    baslik:        "Konstantinopolis'in Theodosius (kara) surları — fotoğraf, 2017",
    gorsel_alt:    "İstanbul'daki Theodosius (kara) surlarının bir bölümünün, 21 Ekim 2017'de çekilmiş fotoğrafı",
    eser:          "Theodosian Walls of Constantinople, Istanbul (Flickr kimliği 24053561188, Commons aktarımı)",
    sanatci:       "Carole Raddato (fotoğrafçı; Frankfurt) — yapı: 413 ve 447 inşa/onarım, Bizans",
    yil:           "2017 (fotoğraf); yapı 413'ten, 447 depremi sonrası onarılmıştır",
    lisans:        "CC-BY-SA-2.0",
    gorsel_kaynak: "https://commons.wikimedia.org/wiki/File:Theodosian_Walls_of_Constantinople,_Istanbul_(24053561188).jpg",
    kesinlik:      "donem-sonrasi-tasvir",
    lisans_olcum:  "KABUL SARTLI (Commons API, 8 Aralık 2026) · LicenseShortName 'CC BY-SA 2.0' · Artist: Carole Raddato · şema jeton kümesinde YOK — görev emri (CC BY-SA kabul) ile SEMA-GORSEL-MADDE-0913 (CC-BY-SA = RED) ÇELİŞİYOR; KASA karar versin. Gösterimde yazar adı + lisans bağlantısı ZORUNLU",
    not:           "Fotoğraf çağdaş yapıyı DEĞİL, bugünkü (onarılmış) yapıyı gösterir; 'çağdaş görsel' değildir. 0413 maddesi 'kara surları Anthemios döneminde yapıldı', 0447 maddesi 'deprem surları yıktı; Konstantinos onardı' — bağlar bu iki maddedir. Commons'taki 'PD-user' beyanlı alternatifler (Walls of Constantinople 1.jpg ve Theodosian Walls in Constantinople 2.jpg) yazar adı belirtilmediği için alınmadı."
  }
];
