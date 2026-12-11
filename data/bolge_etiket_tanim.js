// ELLE YAZILAN — kronoloji BÖLGE tanımı (üç katman). Dayanak ve kararlar: denetim/BOLGE-ETIKET-1211.md
// ATOM = en küçük etiket birimi (ülke kümesi; birkaç yerde coğrafî bölme). Her bölge bir atom kümesidir;
// bir yer/devlet/madde yalnız ATOM taşır, üyesi olduğu bütün şemsiyeler buradan türer.
// Yeni BÖLGE eklemek yeniden üretim istemez. Yeni/değişen ATOM → `node arac/uret_bolge_etiket.js`.
// ⚠️ `data/bolgeler.js` (BOLGELER, ÜRETİLMİŞ) başka şeydir: idarî sancak çizgileri.
window.BOLGE_ETIKET_TANIM = (function () {
  // atom kodu → ADM0_A3 ülke kodları (veri-kaynak/ne_10m_admin_0_countries.geojson).
  // Boş dizgi: atom coğrafî bölmeyle üretilir (arac/uret_bolge_etiket.js `atomBul`).
  var ATOM = {
    nor: "NOR SWE DNK FIN ISL FRO ALD", brit: "GBR IRL IMN JEY GGY", alcak: "NLD BEL LUX",
    fra: "FRA MCO", ibe: "ESP PRT AND GIB", ita: "ITA SMR VAT MLT", orta: "DEU AUT CHE LIE CZE SVK HUN POL SVN",
    balt: "EST LVA LTU", rus: "BLR UKR MDA", kafk: "",                     // kafk: Rusya'nın Kuzey Kafkasyası
    balk: "GRC ALB HRV MNE BIH", balic: "SRB KOS MKD BGR ROU", trk: "",    // trk: Doğu Trakya + İstanbul
    ana: "TUR", kib: "CYP CYN CNM ESB WSB", kaf: "GEO ARM AZE", lev: "SYR LBN ISR PSX JOR", irq: "IRQ",
    arb: "SAU YEM OMN ARE QAT BHR KWT", irn: "IRN",
    mis: "EGY", mag: "MAR DZA TUN LBY SAH", sud: "SDN SDS", boy: "ETH ERI DJI SOM SOL",
    daf: "KEN TZA UGA RWA BDI MDG MWI MOZ ZMB ZWE COM MUS SYC", oaf: "CMR CAF TCD COG COD GAB GNQ AGO STP",
    baf: "BEN BFA CPV CIV GMB GHA GIN GNB LBR MLI MRT NER NGA SEN SLE TGO SHN", gaf: "ZAF NAM BWA LSO SWZ",
    oas: "KAZ UZB TKM KGZ TJK", afg: "AFG", gas: "IND PAK BGD NPL BTN LKA MDV KAS",
    cin: "CHN HKG MAC TWN", dtr: "", mog: "MNG", kor: "KOR PRK", jap: "JPN", sib: "",   // dtr: Doğu Türkistan · sib: Asya Rusyası
    gda: "MMR THA LAO KHM VNM", gdi: "MYS SGP IDN BRN PHL TLS",
    kam: "USA CAN GRL BMU SPM", mex: "MEX", oam: "GTM BLZ SLV HND NIC CRI PAN",
    kar: "CUB HTI DOM JAM PRI BHS TTO BRB GRD LCA VCT ATG DMA KNA CYM TCA VIR VGB AIA MSR ABW CUW SXM MAF BLM",
    gkz: "COL VEN GUY SUR", and: "PER BOL ECU", bre: "BRA", koni: "ARG URY PRY CHL FLK",
    avy: "AUS NZL", pas: "PNG FJI SLB VUT NCL PYF WSM TON KIR FSM MHL PLW NRU TUV GUM MNP ASM COK NIU WLF PCN"
  };
  var AVR = "nor brit alcak fra ibe ita orta balt rus kafk balk balic trk kib";
  var ASY = "ana kib kaf lev irq arb irn oas afg gas cin dtr mog kor jap sib gda gdi";
  var AFR = "mis mag sud boy daf oaf baf gaf";
  var YAKIN = "ana kib kaf lev irq arb irn mis";
  var KAM = "kam mex oam kar", GAM = "gkz and bre koni", OKY = "avy pas";

  // [id, katman, grup, ad, atomlar, kamera kutusu [batı, güney, doğu, kuzey]]
  var B = [
    ["dunya", 1, "Tüm dünya", "Tüm dünya", [AVR, ASY, AFR, KAM, GAM, OKY].join(" "), [-130, -45, 160, 70]],

    ["k-avrupa", 2, "Kıtalar", "Avrupa", AVR, [-12, 34, 50, 70]],
    ["k-asya", 2, "Kıtalar", "Asya", ASY, [26, -10, 150, 70]],
    ["k-afrika", 2, "Kıtalar", "Afrika", AFR, [-18, -35, 52, 37]],
    ["k-kuzey-amerika", 2, "Kıtalar", "Kuzey Amerika", KAM, [-150, 8, -52, 70]],
    ["k-guney-amerika", 2, "Kıtalar", "Güney Amerika", GAM, [-82, -55, -34, 13]],
    ["k-okyanusya", 2, "Kıtalar", "Okyanusya", OKY, [112, -47, 180, 0]],

    ["afro-avrasya", 2, "Büyük şemsiyeler", "Afro-Avrasya", [AVR, ASY, AFR].join(" "), [-18, -35, 150, 70]],
    ["avrasya", 2, "Büyük şemsiyeler", "Avrasya", [AVR, ASY].join(" "), [-12, 0, 150, 72]],
    ["avrupa-yakindogu", 2, "Büyük şemsiyeler", "Avrupa ve Yakın Doğu", [AVR, YAKIN].join(" "), [-12, 12, 63, 68]],
    ["akdeniz-dunyasi", 2, "Büyük şemsiyeler", "Avrupa, Yakın Doğu ve Kuzey Afrika", [AVR, YAKIN, "mag"].join(" "), [-14, 12, 63, 68]],
    ["muson-asyasi", 2, "Büyük şemsiyeler", "Güney, Doğu ve Güneydoğu Asya", "gas cin dtr mog kor jap gda gdi", [60, -10, 148, 52]],
    ["hint-okyanusya", 2, "Büyük şemsiyeler", "Güney ve Güneydoğu Asya ile Avustralya", "gas afg gda gdi avy", [60, -45, 178, 38]],
    ["karayip-havzasi", 2, "Büyük şemsiyeler", "Karayip ve Meksika Körfezi havzası", "mex oam kar gkz", [-110, 0, -52, 31]],

    ["iskandinavya", 3, "Avrupa", "İskandinavya", "nor", [-25, 54, 32, 71]],
    ["baltik", 3, "Avrupa", "Baltık ülkeleri", "balt", [20, 53, 29, 60]],
    ["britanya", 3, "Avrupa", "Britanya Adaları", "brit", [-11, 49, 2, 61]],
    ["bati-avrupa", 3, "Avrupa", "Batı Avrupa", "brit alcak fra", [-11, 42, 9, 59]],
    ["alcak-ulkeler", 3, "Avrupa", "Alçak Ülkeler", "alcak", [2.5, 49.4, 7.3, 53.6]],
    ["orta-avrupa", 3, "Avrupa", "Orta Avrupa", "orta", [5, 45, 25, 55]],
    ["dogu-avrupa", 3, "Avrupa", "Doğu Avrupa", "rus balt", [21, 44, 60, 68]],
    ["guney-avrupa", 3, "Avrupa", "Güney Avrupa", "ibe ita balk balic trk", [-10, 35, 30, 48]],
    ["iberya", 3, "Avrupa", "İber Yarımadası", "ibe", [-10, 36, 4, 44]],
    ["italya", 3, "Avrupa", "İtalya", "ita", [6, 36, 19, 47]],
    ["balkanlar", 3, "Avrupa", "Balkanlar", "balk balic trk", [13, 35, 30, 48]],
    ["akdeniz", 3, "Avrupa", "Akdeniz", "ibe fra ita balk trk ana kib lev mis mag", [-10, 28, 38, 46]],

    ["kafkasya", 3, "Asya", "Kafkasya", "kaf kafk", [37, 38, 50, 46]],
    ["ortadogu", 3, "Asya", "Ortadoğu", "ana kib lev irq arb irn mis", [25, 12, 63, 42]],
    ["anadolu", 3, "Asya", "Anadolu ve Doğu Trakya", "ana trk", [26, 36, 45, 42.5]],
    ["suriye-filistin", 3, "Asya", "Suriye ve Filistin", "lev kib", [32, 29, 42, 37.5]],
    ["mezopotamya", 3, "Asya", "Mezopotamya", "irq", [38, 29, 49, 37.5]],
    ["arabistan", 3, "Asya", "Arabistan", "arb", [34, 12, 60, 32]],
    ["iran", 3, "Asya", "İran", "irn", [44, 25, 63, 40]],
    ["orta-asya", 3, "Asya", "Orta Asya", "oas afg dtr", [47, 30, 96, 55]],
    ["sibirya", 3, "Asya", "Sibirya", "sib", [60, 48, 180, 75]],
    ["guney-asya", 3, "Asya", "Güney Asya", "gas afg", [60, 5, 98, 38]],
    ["uzak-dogu", 3, "Asya", "Uzak Doğu (Doğu Asya)", "cin dtr mog kor jap", [73, 18, 146, 53]],
    ["guneydogu-asya", 3, "Asya", "Güneydoğu Asya", "gda gdi", [92, -11, 141, 29]],

    ["kuzey-afrika", 3, "Afrika", "Kuzey Afrika", "mag mis sud", [-17, 10, 39, 37]],
    ["magrip", 3, "Afrika", "Mağrip", "mag", [-17, 19, 25, 37]],
    ["misir-sudan", 3, "Afrika", "Mısır ve Sudan", "mis sud", [22, 4, 39, 32]],
    ["afrika-boynuzu", 3, "Afrika", "Afrika Boynuzu", "boy", [33, -2, 52, 18]],
    ["dogu-afrika", 3, "Afrika", "Doğu Afrika", "daf boy", [28, -27, 58, 18]],
    ["bati-afrika", 3, "Afrika", "Batı Afrika", "baf", [-18, 4, 16, 25]],
    ["orta-afrika", 3, "Afrika", "Orta Afrika", "oaf", [8, -18, 32, 23]],
    ["guney-afrika", 3, "Afrika", "Güney Afrika", "gaf", [11, -35, 33, -17]],

    ["anglo-amerika", 3, "Amerika", "ABD ve Kanada", "kam", [-150, 24, -52, 70]],
    ["meksika-orta-amerika", 3, "Amerika", "Meksika ve Orta Amerika", "mex oam", [-118, 7, -77, 33]],
    ["karayipler", 3, "Amerika", "Karayipler", "kar", [-86, 10, -59, 27]],
    ["kuzey-guney-amerika", 3, "Amerika", "Güney Amerika'nın kuzeyi", "gkz", [-80, -4, -51, 13]],
    ["and", 3, "Amerika", "And ülkeleri", "and", [-82, -23, -57, 2]],
    ["brezilya", 3, "Amerika", "Brezilya", "bre", [-74, -34, -34, 6]],
    ["guney-koni", 3, "Amerika", "Güney Koni (La Plata ve Şili)", "koni", [-76, -55, -53, -19]],

    ["avustralya", 3, "Okyanusya", "Avustralya ve Yeni Zelanda", "avy", [112, -47, 179, -10]],
    ["pasifik", 3, "Okyanusya", "Pasifik Adaları", "pas", [130, -23, 180, 15]]
  ];
  return {
    atom: ATOM,
    bolge: B.map(function (r) {
      return { id: r[0], katman: r[1], grup: r[2], ad: r[3], atom: r[4].split(" "), kutu: r[5] };
    })
  };
})();
