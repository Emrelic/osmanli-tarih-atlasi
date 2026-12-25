// UCUS-ACIKLAMA-1225 — ✈ Uçuş ayarları penceresinde her ayarın AÇIKLAMA PANELİ (Emre, 25 Aralık 2026):
// "mouse ile üstüne gelince ayrı bir pencerede açıklama çıksın ve örnek harita görselleri ile bu ayarları ne
// yaparsan ne olur şeklinde, kullanıcının anlayacağı şekilde."
// Ne yapar:
//   ① Ayar satırının üstüne gelince (ya da ⓘ'ye dokununca / klavyeyle odaklanınca) pencerenin yanında panel açılır:
//      ne işe yarar · iki örnek küçük harita (şöyle seçersen → böyle olur) · şu anki değer · şu an etkili mi.
//   ② O an ETKİSİZ olan ayarlar soluklaşır ve sebebi panelde yazar (ör. Zoom "Otomatik" iken görüş genişliği).
//      Etkisizlik kuralları js/app.js'teki okuma yerlerinden çıkarıldı (otoKameraBul, kenarOfseti, ucusSuresiMs).
//   ③ Pencere erişilebilirliği: role=dialog, Esc ile kapanma, ✕ için aria-label.
// Çizimler ŞEMATİKTİR (gerçek harita değil): tek bir hayalî kıta, koyu kırmızı devlet, sarı olay noktası.
// Bağımsız dosyadır; app.js'e tek dokunuş: bu pencerede eski 3 sn'lik ipucu balonu susar (ipucuMetni).
(function () {
  "use strict";
  var pencere = document.getElementById("ucus-pencere"), kutu = document.getElementById("ucus-kutu");
  if (!pencere || !kutu) return;
  window.UCUS_ACIKLAMA = true;

  // ── şematik harita ────────────────────────────────────────────────────────────────────────────
  // Dünya 400×260 birim; 1 birim ≈ 10 km. Devletin gövdesi ~1800 km, başkent ortada.
  var KARA = "20,60 90,30 180,40 250,20 340,50 380,110 360,180 300,230 200,240 120,220 50,200 10,130";
  var DEVLET = "120,90 200,70 270,95 290,150 230,190 150,180 110,140";
  var KOMSU = "270,95 340,70 370,120 350,170 290,150";
  var KOMSU2 = "120,90 110,140 150,180 120,220 50,200 40,120 90,70";
  var MERKEZ = [195, 128], SINIR = [283, 122], OTESI = [345, 112], BATI = [70, 150];
  var SEHIR = [[184, 118], [207, 136], [176, 139], [212, 113], [232, 142], [158, 108], [258, 118], [292, 134], [301, 108],
               [140, 152], [330, 104], [356, 122], [200, 172], [88, 128], [66, 170]];   // küçük beyaz noktalar: şehirler
  var W = 150, H = 94, sayac = 0;
  function kare(o) {
    var e = o.e || MERKEZ, w = (o.km || 1500) / 10, k = W / w;
    var fx = o.fx == null ? 0.5 : o.fx, fy = o.fy == null ? 0.5 : o.fy;
    var cx = o.c ? o.c[0] : e[0] - (fx - 0.5) * w, cy = o.c ? o.c[1] : e[1] - (fy - 0.5) * w * H / W;
    var tx = W / 2 - cx * k, ty = H / 2 - cy * k, ex = e[0] * k + tx, ey = e[1] * k + ty;
    var id = "ua-k" + (++sayac), s = "";
    s += '<svg viewBox="0 0 ' + W + " " + H + '" class="ua-kare" role="img" aria-label="' + (o.alt || "") + '">';
    s += '<defs><clipPath id="' + id + '"><rect width="' + W + '" height="' + H + '" rx="4"/></clipPath>';
    s += '<marker id="' + id + 'o" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#1d2733"/></marker></defs>';
    s += '<g clip-path="url(#' + id + ')"><rect width="' + W + '" height="' + H + '" fill="#bfd6e4"/>';
    s += '<g transform="translate(' + tx.toFixed(1) + "," + ty.toFixed(1) + ") scale(" + k.toFixed(3) + ')" stroke-linejoin="round">';
    s += '<polygon points="' + KARA + '" fill="#efe3c2" stroke="#b9a36c" stroke-width="' + (1 / k).toFixed(2) + '"/>';
    s += '<polygon points="' + KOMSU2 + '" fill="#cfd8a6"/>';
    s += '<polygon points="' + KOMSU + '" fill="' + (o.fetih ? "#8b2f2f" : "#9db7c9") + '"/>';
    s += '<polygon points="' + DEVLET + '" fill="#8b2f2f"/>';
    SEHIR.forEach(function (p) { s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (1.5 / k).toFixed(2) + '" fill="#fff" fill-opacity=".8" stroke="#1d2733" stroke-width="' + (0.6 / k).toFixed(2) + '"/>'; });
    if (o.cerceve) s += '<rect x="110" y="70" width="' + (o.fetih ? 260 : 180) + '" height="120" fill="none" stroke="#1d2733" stroke-dasharray="' + (4 / k).toFixed(1) + '" stroke-width="' + (1.2 / k).toFixed(2) + '"/>';
    s += "</g>";
    if (o.yol) {
      var bx = o.bas ? o.bas[0] * k + tx : 14, by = o.bas ? o.bas[1] * k + ty : H - 14;
      if (o.yol === "yay") s += '<path d="M' + bx.toFixed(1) + "," + by.toFixed(1) + " Q" + ((bx + ex) / 2).toFixed(1) + "," + (Math.min(by, ey) - 34).toFixed(1) + " " + ex.toFixed(1) + "," + ey.toFixed(1) + '" fill="none" stroke="#1d2733" stroke-width="1.4" stroke-dasharray="4 3" marker-end="url(#' + id + 'o)"/>';
      else if (o.yol === "duz") s += '<path d="M' + bx.toFixed(1) + "," + by.toFixed(1) + " L" + ex.toFixed(1) + "," + ey.toFixed(1) + '" fill="none" stroke="#1d2733" stroke-width="1.4" marker-end="url(#' + id + 'o)"/>';
      else if (o.yol === "atla") s += '<path d="M' + (ex - 9) + "," + (ey - 9) + " l18,18 m0,-18 l-18,18 M" + ex + "," + (ey - 12) + " v24 M" + (ex - 12) + "," + ey + ' h24" stroke="#1d2733" stroke-width="1"/>';
    }
    if (!o.noktasiz) s += '<circle cx="' + ex.toFixed(1) + '" cy="' + ey.toFixed(1) + '" r="4.2" fill="#ffd23f" stroke="#1d2733" stroke-width="1.3"/>';
    if (o.yazi) s += '<rect x="4" y="4" width="' + (o.yazi.length * 5.1 + 8) + '" height="14" rx="3" fill="rgba(255,255,255,.88)"/><text x="8" y="14.5" font-size="9.5" font-family="Georgia,serif" fill="#1d2733">' + o.yazi + "</text>";
    if (o.cetvel) s += '<path d="M6,' + (H - 7) + " H" + (W - 6) + " M6," + (H - 10) + " v6 M" + (W - 6) + "," + (H - 10) + ' v6" stroke="#1d2733" stroke-width="1" fill="none"/>';
    s += '</g><rect width="' + W + '" height="' + H + '" rx="4" fill="none" stroke="#6b5a33" stroke-width="1.2"/></svg>';
    return s;
  }
  // Yandan görünüş: kameranın yerden yüksekliği (irtifa / hareket biçimi).
  function yan(yuk, yazi) {
    var s = '<svg viewBox="0 0 ' + W + " " + H + '" class="ua-kare" role="img" aria-label="' + yazi + '">';
    s += '<rect width="' + W + '" height="' + H + '" rx="4" fill="#e7eef3"/><rect y="74" width="' + W + '" height="20" fill="#efe3c2"/>';
    s += '<path d="M0,74 H' + W + '" stroke="#b9a36c" stroke-width="1.2"/>';
    s += '<path d="M22,62 Q75,' + (62 - yuk * 2) + ' 128,62" fill="none" stroke="#1d2733" stroke-width="1.5" stroke-dasharray="4 3"/>';
    s += '<path d="M124,57 l6,5 l-7,3" fill="none" stroke="#1d2733" stroke-width="1.5"/>';
    s += '<circle cx="22" cy="74" r="3.6" fill="#8b2f2f"/><circle cx="128" cy="74" r="4.2" fill="#ffd23f" stroke="#1d2733" stroke-width="1.2"/>';
    s += '<text x="6" y="13" font-size="9.5" font-family="Georgia,serif" fill="#1d2733">' + yazi + "</text>";
    s += '<rect width="' + W + '" height="' + H + '" rx="4" fill="none" stroke="#6b5a33" stroke-width="1.2"/></svg>';
    return s;
  }

  // ── açıklamalar ───────────────────────────────────────────────────────────────────────────────
  // ne: ne işe yarar · or: iki örnek [çizim, alt yazı] · ek: küçük not
  var A = {
    "kip-pasif": { b: "Pasif", ne: "Bir maddeden ötekine geçtiğinizde harita yerinden oynamaz. Haritayı siz nereye getirdiyseniz orada kalır; yalnız sınırlar ve tarih değişir.",
      or: [[function () { return kare({ km: 1500, e: SINIR, c: MERKEZ, yazi: "önceki olay" }); }, "Önceki olayda harita burada."],
           [function () { return kare({ km: 1500, e: BATI, c: MERKEZ, yazi: "sonraki olay" }); }, "Sonraki olay batıda; harita yine aynı yerde durur."]],
      ek: "Bir bölgeyi kendiniz izlemek istediğinizde kullanışlıdır. Bu kipte aşağıdaki ayarların hiçbiri iş görmez." },
    "kip-ani": { b: "Ani geçiş", ne: "Harita olay yerine bir anda atlar; arada hareket görünmez.",
      or: [[function () { return kare({ km: 1500, e: BATI, yazi: "önce" }); }, "Önceki olayın yeri."],
           [function () { return kare({ km: 1500, e: SINIR, yol: "atla", yazi: "tak!" }); }, "Bir sonraki olayda harita doğrudan yeni yere geçer."]],
      ek: "Hızlıdır, göz yormaz; ama olayın bir öncekine göre nerede olduğunu göremezsiniz. Hız, süre ve hareket biçimi ayarları bu kipte kullanılmaz." },
    "kip-ucus": { b: "Uçuş", ne: "Harita olay yerine süzülerek gider: önce biraz uzaklaşır, sonra yeni yere yaklaşır. Böylece iki olayın birbirine göre yerini görürsünüz.",
      or: [[function () { return kare({ km: 2600, e: SINIR, c: [180, 135], bas: BATI, yol: "yay", yazi: "uçuş" }); }, "Kamera batıdaki olaydan doğudakine süzülür."],
           [function () { return yan(22, "yandan görünüş"); }, "Yolda yükselir, varınca alçalır."]],
      ek: "Önerilen kiptir. Aşağıdaki bütün ayarlar bu kipte geçerlidir." },
    "ayar-konum-kip": { b: "Kamera konumu", ne: "Olay yeri ekranın neresinde dursun? Otomatik seçimde atlas karar verir: devletin ortasındaki olay ortaya, sınırdaki olay ekranın o kenarına yakın oturur; devletin gövdesi öbür tarafı doldurur.",
      or: [[function () { return kare({ km: 2200, e: SINIR, fx: 0.67, yazi: "Otomatik" }); }, "Otomatik: doğu sınırındaki olay sağda, devlet solda görünür."],
           [function () { return kare({ km: 2200, e: SINIR, yazi: "Elle" }); }, "Elle: olay aşağıdaki “Yerleşim” ayarına göre konur (ör. tam ortaya)."]] },
    "ayar-kamera-kip": { b: "Zoom (yakınlık)", ne: "Haritaya ne kadar yakından bakılsın? Otomatik seçimde atlas her olaya göre karar verir: şehir kuşatması yakından, büyük antlaşma uzaktan gösterilir. Elle ayarda her olay sizin seçtiğiniz genişlikte gösterilir.",
      or: [[function () { return kare({ km: 700, e: SINIR, yazi: "Otomatik: kuşatma" }); }, "Otomatik: küçük olay yakından…"],
           [function () { return kare({ km: 3200, e: MERKEZ, yazi: "Otomatik: antlaşma" }); }, "…büyük olay uzaktan. Elle ayarda ikisi de aynı uzaklıkta olur."]] },
    "ayar-merkez-km": { b: "Merkez olayı", ne: "Devletin iç kesimindeki bir olayda ekran en çok kaç km genişlik göstersin? Küçük sayı yakın, büyük sayı uzak görüntü demektir.",
      or: [[function () { return kare({ km: 500, e: MERKEZ, yazi: "500 km", cetvel: 1 }); }, "Küçük değer: olay yeri ve yakın çevresi."],
           [function () { return kare({ km: 2800, e: MERKEZ, yazi: "2800 km", cetvel: 1 }); }, "Büyük değer: devletin tamamı görünür."]] },
    "ayar-sinir-km": { b: "Sınır olayı", ne: "Devletin sınırına yakın bir olayda ekran en çok kaç km göstersin? Sınır olayında hem olay yeri hem devletin gövdesi kareye girmeye çalışır.",
      or: [[function () { return kare({ km: 800, e: SINIR, fx: 0.67, yazi: "800 km", cetvel: 1 }); }, "Küçük değer: sınır boyu yakından, gövde az görünür."],
           [function () { return kare({ km: 3600, e: SINIR, fx: 0.67, yazi: "3600 km", cetvel: 1 }); }, "Büyük değer: olay ve devletin bütünü birlikte."]] },
    "ayar-otesi-km": { b: "Sınır ötesi olay", ne: "Devletin sınırları dışındaki bir olayda (uzak bir elçilik, yabancı bir savaş) ekran en çok kaç km göstersin? Devlet bu genişliğe sığmıyorsa yalnız olay yeri gösterilir.",
      or: [[function () { return kare({ km: 1800, e: OTESI, fx: 0.7, yazi: "1800 km", cetvel: 1 }); }, "Küçük değer: olay yeri görünür, devlet kısmen."],
           [function () { return kare({ km: 5000, e: OTESI, fx: 0.72, yazi: "5000 km", cetvel: 1 }); }, "Büyük değer: olay ile devlet aynı karede."]] },
    "ayar-sinir-kenar": { b: "Sınır olayının yeri", ne: "Sınırdaki bir olay ekranın kenarından ne kadar içeride dursun? Küçük yüzde olayı kenara iter (devlete daha çok yer kalır), %50 tam ortaya koyar.",
      or: [[function () { return kare({ km: 2200, e: SINIR, fx: 0.82, yazi: "%18" }); }, "Küçük değer: olay kenara yakın, gövde geniş."],
           [function () { return kare({ km: 2200, e: SINIR, fx: 0.5, yazi: "%50" }); }, "%50: olay tam ortada."]] },
    "ayar-kamera-kaydir": { b: "Yakın ↔ Uzak", ne: "Otomatik zoomun seçtiği yüksekliği beğenmediyseniz bütün olaylar için birkaç kademe yaklaştırır ya da uzaklaştırır. Ortadaki konum atlasın kendi seçimidir.",
      or: [[function () { return kare({ km: 600, e: MERKEZ, yazi: "2 yakın" }); }, "Sola: her olay daha yakından."],
           [function () { return kare({ km: 3000, e: MERKEZ, yazi: "+2 uzak" }); }, "Sağa: her olay daha uzaktan."]] },
    "ayar-genislik-km": { b: "Görüş genişliği", ne: "Zoom “Elle ayar”dayken geçerlidir: bir olaya gidildiğinde ekranın solundan sağına kaç km sığsın? Her olay bu genişlikte gösterilir.",
      or: [[function () { return kare({ km: 300, e: MERKEZ, yazi: "300 km", cetvel: 1 }); }, "300 km: şehir ve çevresi."],
           [function () { return kare({ km: 3000, e: MERKEZ, yazi: "3 bin km", cetvel: 1 }); }, "3000 km: bütün bölge."]] },
    "ayar-genislik-kip": { b: "Genişlik kipi", ne: "Zoom “Elle ayar”dayken: görüş hep aynı km mi kalsın, yoksa devlet büyüdükçe kendiliğinden genişlesin mi? İkinci seçenekte yukarıdaki sürgü en küçük genişlik olur.",
      or: [[function () { return kare({ km: 1500, e: MERKEZ, fetih: 1, yazi: "Sabit" }); }, "Sabit: devlet büyüse de görüş aynı kalır."],
           [function () { return kare({ km: 3400, e: MERKEZ, c: [240, 130], fetih: 1, yazi: "Devletle birlikte" }); }, "Devletle birlikte: devlet büyüyünce görüş de açılır."]] },
    "ayar-oto-odak": { b: "Otomatik odaklama", ne: "Devletin toprağı her değiştiğinde harita kendiliğinden devletin bütün sınırlarını çerçevelesin mi? Açık hâli haritayı her değişimde sıçratır; bu yüzden kapalı önerilir.",
      or: [[function () { return kare({ km: 900, e: SINIR, yazi: "Kapalı" }); }, "Kapalı: harita olay yerinde kalır."],
           [function () { return kare({ km: 3300, e: SINIR, c: [240, 130], fetih: 1, cerceve: 1, yazi: "Açık" }); }, "Açık: her toprak değişiminde bütün devlet çerçevelenir."]] },
    "ayar-yerlesim": { b: "Yerleşim", ne: "Kamera konumu “Elle ayar”dayken geçerlidir: olay yeri ekranın tam ortasına mı gelsin, yoksa harita yalnız gerektiği kadar kayıp olay kenardan mı girsin?",
      or: [[function () { return kare({ km: 2000, e: SINIR, yazi: "Ortala" }); }, "Ortala: olay her zaman ekranın ortasında."],
           [function () { return kare({ km: 2000, e: SINIR, fx: 0.82, yazi: "Kenardan girsin" }); }, "Kenardan girsin: harita az kayar, olay geldiği yönde durur."]] },
    "ayar-kenarpay": { b: "Kenar payı", ne: "“Kenardan girsin” seçiliyken: olay yeri ekranın kenarından ne kadar içeride dursun?",
      or: [[function () { return kare({ km: 2000, e: SINIR, fx: 0.93, yazi: "%7" }); }, "Küçük pay: olay kenara yapışık."],
           [function () { return kare({ km: 2000, e: SINIR, fx: 0.6, yazi: "%40" }); }, "Büyük pay: olay ortaya yakın."]] },
    "ayar-imparatorluk-pay": { b: "İmparatorluk görünümü payı", ne: "Belli bir yeri olmayan olaylarda (ör. bir kanun, bir tahta çıkış) harita devletin bütününü gösterir. Bu ayar devletin çevresinde ne kadar boşluk bırakılacağını belirler.",
      or: [[function () { return kare({ km: 1900, c: [200, 130], noktasiz: 1, cerceve: 1, yazi: "az boşluk" }); }, "Küçük değer: devlet ekranı doldurur."],
           [function () { return kare({ km: 3200, c: [200, 130], noktasiz: 1, cerceve: 1, yazi: "çok boşluk" }); }, "Büyük değer: komşular da görünür."]] },
    "ayar-odak-zoom-ac": { b: "Devlet toprağı görünsün", ne: "Bir devletin kendi kronolojisini izlerken, olay çok yakından gösterildiğinde devletin toprağı ekranda kaybolabilir. İşaretliyse harita, devletin toprağı ekranın en az sekizde birini kaplayacak kadar uzaklaşır.",
      or: [[function () { return kare({ km: 350, e: OTESI, yazi: "işaretsiz" }); }, "İşaretsiz: yalnız olay yeri; devlet görünmüyor."],
           [function () { return kare({ km: 2600, e: OTESI, fx: 0.75, yazi: "işaretli" }); }, "İşaretli: olay ve devletin toprağı birlikte."]] },
    "ayar-hiz-kms": { b: "Odaklanma hızı", ne: "Kamera bir olaydan ötekine saniyede kaç km hızla gitsin? Büyük sayı hızlı geçiş demektir. Uzak olaya gitmek yakına gitmekten uzun sürer.",
      or: [[function () { return kare({ km: 3000, e: SINIR, c: [180, 135], bas: BATI, yol: "yay", yazi: "500 km/sn: ağır" }); }, "Düşük hız: uzun, sakin bir uçuş."],
           [function () { return kare({ km: 3000, e: SINIR, c: [180, 135], bas: BATI, yol: "duz", yazi: "5000 km/sn: seri" }); }, "Yüksek hız: kısa, seri bir geçiş."]],
      ek: "Süre her durumda aşağıdaki “en kısa” ve “en uzun” sınırların arasında kalır." },
    "ayar-sure-taban": { b: "En kısa süre", ne: "Birbirine çok yakın iki olay arasında geçiş göz açıp kapayıncaya kadar bitmesin diye alt sınır. Geçiş hiçbir zaman bundan kısa sürmez.",
      or: [[function () { return kare({ km: 700, e: MERKEZ, bas: [170, 140], yol: "duz", yazi: "0,2 sn" }); }, "Küçük değer: yakın olaya hemen geçer."],
           [function () { return kare({ km: 700, e: MERKEZ, bas: [170, 140], yol: "yay", yazi: "2 sn" }); }, "Büyük değer: yakın olaya bile yavaşça gider."]] },
    "ayar-sure-tavan": { b: "En uzun süre", ne: "Çok uzak bir olaya gidiş bekletmesin diye üst sınır. Hız ne olursa olsun geçiş bundan pek uzun sürmez (çok büyük atlamalarda biraz uzayabilir, en çok 7 sn).",
      or: [[function () { return kare({ km: 3800, e: OTESI, c: [200, 130], bas: BATI, yol: "duz", yazi: "1 sn" }); }, "Küçük değer: uzak yere de çabuk varır."],
           [function () { return kare({ km: 3800, e: OTESI, c: [200, 130], bas: BATI, yol: "yay", yazi: "8 sn" }); }, "Büyük değer: uzun yol uzun uzun izlenir."]] },
    "ucus-olcum": { b: "Son uçuşun akıcılığı", ne: "Bu bir ayar değil, ölçümdür: son yapılan uçuşta haritanın saniyede kaç kare çizdiğini gösterir. Bir maddeye tıklayıp buraya bakın; sayı düşükse bilgisayarınız zorlanıyor demektir, hızı düşürmek ya da “Ani geçiş”i seçmek rahatlatır." },
    "ayar-hareket": { b: "Hareket biçimi", ne: "Kamera yolu nasıl alsın? Eğik atışta önce yükselir, sonra alçalır (yolun bütününü görürsünüz). Yatay harekette yüksekliğini değiştirmeden düz kayar.",
      or: [[function () { return yan(24, "Eğik atış"); }, "Eğik atış: yüksel, ilerle, alçal."],
           [function () { return yan(0, "Yatay hareket"); }, "Yatay: aynı yükseklikten düz kayar."]] },
    "ayar-yatay-esik": { b: "Yatay sınırı", ne: "“Yatay hareket” seçiliyken: bu mesafeden uzun yolculuklar yine eğik atışla yapılır. Çünkü çok uzun yolu yerden kayarak gitmek haritanın önünüzden hızla akmasına yol açar.",
      or: [[function () { return yan(0, "sınırın altı: yatay"); }, "Kısa yol: düz kayar."],
           [function () { return yan(24, "sınırın üstü: eğik"); }, "Uzun yol: yükselip alçalır."]] },
    "ayar-kirpma-ac": { b: "Öncesi/sonrası kırpması", ne: "Olay yerine varınca harita, olaydan önceki ve sonraki hâlini sırayla birkaç kez gösterir. Böylece neyin değiştiğini (hangi toprağın el değiştirdiğini) gözünüz yakalar.",
      or: [[function () { return kare({ km: 2400, e: SINIR, c: [240, 130], yazi: "önce" }); }, "Önce: komşu toprak başka renkte."],
           [function () { return kare({ km: 2400, e: SINIR, c: [240, 130], fetih: 1, yazi: "sonra" }); }, "Sonra: toprak devlete geçmiş. İkisi sırayla yanıp söner."]] },
    "ayar-kirpma-toplam-ms": { b: "Kırpma süresi", ne: "Öncesi/sonrası gösteriminin tamamı kaç milisaniye sürsün? (1000 milisaniye = 1 saniye.) Küçük değer hızlı bir göz kırpması, büyük değer ağır ağır bir karşılaştırma olur." },
    "ayar-kirpma-adet": { b: "Kırpma sayısı", ne: "Önce→sonra gösterimi kaç kez yinelensin? 1'de bir kez gösterilir; 4'te dört kez yanıp söner." },
    "ayar-irtifa": { b: "İrtifa", ne: "Eğik atışta kamera yolda ne kadar yükselsin? Bu değer orta mesafeli (yaklaşık 800 km) bir geçiş içindir; kısa yolda kendiliğinden daha az, uzun yolda daha çok yükselir.",
      or: [[function () { return yan(6, "alçak"); }, "Küçük değer: az yükselir, yere yakın gider."],
           [function () { return yan(30, "yüksek"); }, "Büyük değer: çok yükselir, geniş alan görünür."]] },
    "btn-ucus-varsayilan": { b: "Varsayılan ayarlar", ne: "Bu penceredeki bütün sürgü ve seçimleri ilk hâline döndürür: konum ve zoom otomatik olur, hız, süre ve hareket ayarları da sıfırlanır. Yalnız en üstteki Pasif / Ani geçiş / Uçuş seçiminiz olduğu gibi kalır." }
  };

  // ── şu an etkili mi? ──────────────────────────────────────────────────────────────────────────
  function deger(id) { var e = document.getElementById(id); return e ? (e.type === "checkbox" ? e.checked : e.value) : null; }
  var HIZ = { "ayar-hiz-kms": 1, "ayar-sure-taban": 1, "ayar-sure-tavan": 1, "ayar-hareket": 1, "ayar-yatay-esik": 1, "ayar-irtifa": 1 };
  function etkisiz(id) {
    if (id.indexOf("kip-") === 0 || id === "btn-ucus-varsayilan" || id === "ucus-olcum") return "";
    var kip = deger("ucus-kip");
    if (kip === "pasif") return "Şu an etkisiz: “Pasif” kipte harita hiç oynamaz. “Ani geçiş” ya da “Uçuş” seçin.";
    if (kip === "ani" && HIZ[id]) return "Şu an etkisiz: “Ani geçiş” kipinde hareket yoktur. “Uçuş” seçin.";
    var zoomOto = deger("ayar-kamera-kip") !== "benim", konumOto = deger("ayar-konum-kip") !== "elle";
    if ((id === "ayar-genislik-km" || id === "ayar-genislik-kip") && zoomOto) return "Şu an etkisiz: Zoom “Otomatik seçim”de. Kullanmak için Zoom'u “Elle ayar” yapın.";
    if ((id === "ayar-merkez-km" || id === "ayar-sinir-km" || id === "ayar-otesi-km" || id === "ayar-kamera-kaydir") && !zoomOto) return "Şu an etkisiz: Zoom “Elle ayar”da. Kullanmak için Zoom'u “Otomatik seçim” yapın.";
    if (id === "ayar-sinir-kenar" && !konumOto) return "Şu an etkisiz: Kamera konumu “Elle ayar”da.";
    if ((id === "ayar-yerlesim" || id === "ayar-kenarpay" || id === "ayar-odak-zoom-ac") && konumOto) return "Şu an etkisiz: Kamera konumu “Otomatik seçim”de. Kullanmak için “Elle ayar” yapın.";
    if (id === "ayar-kenarpay" && deger("ayar-yerlesim") !== "kenar") return "Şu an etkisiz: Yerleşim “Ortala”da.";
    if (id === "ayar-yatay-esik" && deger("ayar-hareket") !== "yatay") return "Şu an etkisiz: Hareket biçimi “Eğik atış”ta.";
    if ((id === "ayar-kirpma-toplam-ms" || id === "ayar-kirpma-adet") && !deger("ayar-kirpma-ac")) return "Şu an etkisiz: Öncesi/sonrası kırpması kapalı.";
    return "";
  }
  function satirId(el) {
    var r = el.closest ? el.closest(".ucus-kip-sec, .ayar-satir, .ucus-genel-satir") : null;
    if (!r || !pencere.contains(r)) return null;
    if (r.classList.contains("ucus-kip-sec")) { var i = r.querySelector("input"); return i ? { id: "kip-" + i.value, satir: r } : null; }
    var c = r.querySelector("#btn-ucus-varsayilan, #ucus-olcum, input[id], select[id]");
    return c && A[c.id] ? { id: c.id, satir: r } : null;
  }
  function soluklastir() {
    pencere.querySelectorAll(".ayar-satir").forEach(function (r) {
      var c = r.querySelector("input[id], select[id]");
      r.classList.toggle("ua-etkisiz", !!(c && A[c.id] && etkisiz(c.id)));
    });
  }

  // ── panel ─────────────────────────────────────────────────────────────────────────────────────
  var panel = document.createElement("aside");
  panel.id = "ucus-aciklama"; panel.setAttribute("aria-live", "polite");
  pencere.appendChild(panel);
  var acikId = null;
  function el(etiket, sinif, metin) { var e = document.createElement(etiket); if (sinif) e.className = sinif; if (metin != null) e.textContent = metin; return e; }
  function suAn(id) {
    if (id.indexOf("kip-") === 0) return deger("ucus-kip") === id.slice(4) ? "Şu an seçili." : "";
    var e = document.getElementById(id); if (!e || e.tagName === "BUTTON" || e.tagName === "DIV") return "";
    if (e.type === "checkbox") return e.checked ? "Şu an: işaretli" : "Şu an: işaretsiz";
    if (e.tagName === "SELECT") return "Şu an: " + (e.options[e.selectedIndex] ? e.options[e.selectedIndex].textContent.trim() : "");
    var d = document.getElementById(id + "-deger");
    return "Şu an: " + (d && d.textContent ? d.textContent : e.value);
  }
  function goster(id, sabit) {
    var a = A[id]; if (!a) return;
    acikId = id; panel.textContent = "";
    var kapat = el("button", "ua-kapat", "✕"); kapat.type = "button"; kapat.setAttribute("aria-label", "Açıklamayı kapat");
    kapat.addEventListener("click", gizle); panel.appendChild(kapat);
    panel.appendChild(el("h4", null, a.b));
    var et = etkisiz(id); if (et) panel.appendChild(el("p", "ua-uyari", et));
    panel.appendChild(el("p", "ua-ne", a.ne));
    if (a.or) {
      var cift = el("div", "ua-cift");
      a.or.forEach(function (o) {
        var f = el("figure"); f.innerHTML = o[0]();
        f.appendChild(el("figcaption", null, o[1])); cift.appendChild(f);
      });
      panel.appendChild(cift);
      panel.appendChild(el("p", "ua-sema", "Çizimler şematiktir: koyu kırmızı devlet, sarı nokta olay yeri, beyaz noktalar şehirler."));
    }
    if (a.ek) panel.appendChild(el("p", "ua-ek", a.ek));
    var s = suAn(id); if (s) panel.appendChild(el("p", "ua-suan", s));
    yerlestir(); panel.classList.add("acik"); panel.classList.toggle("sabit", !!sabit);
  }
  function tanit() {
    acikId = null; panel.textContent = "";
    panel.appendChild(el("h4", null, "Bu ayarlar ne işe yarar?"));
    panel.appendChild(el("p", "ua-ne", "Bir ayarın üstüne gelin (telefonda yanındaki ⓘ işaretine dokunun): ne işe yaradığı ve değiştirince haritanın nasıl davranacağı burada, örnek çizimlerle anlatılır."));
    panel.appendChild(el("p", "ua-ek", "Soluk görünen ayarlar, seçtiğiniz başka bir ayar yüzünden şu an iş görmeyenlerdir; üstüne gelince sebebi yazar."));
    yerlestir(); panel.classList.add("acik"); panel.classList.remove("sabit");
  }
  function gizle() { panel.classList.remove("acik", "sabit"); acikId = null; }
  // Panel pencerenin yanındaki boşluğa sığar (en az 250 px); sığmıyorsa (telefon) alttan açılan sayfa olur.
  function yanBosluk() {
    var k = kutu.getBoundingClientRect(), b = 12;
    var sag = window.innerWidth - k.right - 2 * b, sol = k.left - 2 * b;
    return { k: k, b: b, sagda: sag >= sol, g: Math.min(360, Math.max(sag, sol)) };
  }
  function dar() { return yanBosluk().g < 250; }
  function yerlestir() {
    var y = yanBosluk(), k = y.k, b = y.b;
    panel.classList.toggle("alt", y.g < 250);
    if (y.g < 250) { panel.style.left = panel.style.top = panel.style.maxHeight = panel.style.width = ""; return; }
    panel.style.width = y.g + "px";
    panel.style.left = (y.sagda ? k.right + b : k.left - b - y.g) + "px"; panel.style.top = Math.max(8, k.top) + "px";
    panel.style.maxHeight = (window.innerHeight - Math.max(8, k.top) - 8) + "px";
  }

  // ⓘ düğmeleri (dokunmatik + klavye)
  pencere.querySelectorAll(".ucus-kip-sec, .ayar-satir, .ucus-genel-satir").forEach(function (r) {
    var b = satirId(r); if (!b) return;
    var i = el("button", "ua-i", "ⓘ"); i.type = "button"; i.setAttribute("aria-label", A[b.id].b + ": açıklama");
    i.addEventListener("click", function (e) {
      e.preventDefault(); e.stopPropagation();
      if (acikId === b.id && panel.classList.contains("sabit")) gizle(); else goster(b.id, true);
    });
    var yer = r.querySelector("label") || r;
    if (r.classList.contains("ucus-kip-sec")) (r.querySelector(".uks-acik") || r).appendChild(i); else yer.appendChild(i);
  });
  pencere.addEventListener("mouseover", function (e) {
    if (dar() || panel.contains(e.target)) return;
    var b = satirId(e.target); if (b && b.id !== acikId) goster(b.id, false);
  });
  pencere.addEventListener("focusin", function (e) {
    if (dar() || panel.contains(e.target)) return;
    var b = satirId(e.target); if (b && b.id !== acikId) goster(b.id, false);
  });
  function tazele() { soluklastir(); if (acikId && panel.classList.contains("acik")) goster(acikId, panel.classList.contains("sabit")); }
  pencere.addEventListener("input", tazele);
  pencere.addEventListener("change", function () { setTimeout(tazele, 0); });
  window.addEventListener("resize", function () { if (panel.classList.contains("acik")) yerlestir(); });

  // Pencere açılınca: tanıtım + soluklaştırma. Kapanınca panel de kapanır.
  new MutationObserver(function () {
    if (pencere.classList.contains("gizli")) { gizle(); return; }
    soluklastir(); if (!dar()) tanit();
  }).observe(pencere, { attributes: true, attributeFilter: ["class"] });

  // Erişilebilirlik: iletişim kutusu rolü, Esc ile kapanma.
  kutu.setAttribute("role", "dialog"); kutu.setAttribute("aria-modal", "true");
  var h3 = kutu.querySelector("h3"); if (h3) { h3.id = h3.id || "ucus-baslik"; kutu.setAttribute("aria-labelledby", h3.id); }
  var kp = document.getElementById("ucus-kapat"); if (kp && !kp.getAttribute("aria-label")) kp.setAttribute("aria-label", "Kapat");
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape" || pencere.classList.contains("gizli")) return;
    if (panel.classList.contains("sabit")) { gizle(); return; }
    pencere.classList.add("gizli");
    var d = document.getElementById("btn-ucus-ayar"); if (d) d.focus();
  });

  var st = document.createElement("style");
  st.textContent =
    "#ucus-aciklama{display:none;position:fixed;width:340px;box-sizing:border-box;overflow-y:auto;background:var(--panel,#fbf3dc);color:var(--metin,#2b2313);" +
    "border:2px solid var(--altin,#b8962e);border-radius:10px;padding:12px 14px;box-shadow:0 8px 30px rgba(0,0,0,.5);font:13px/1.45 Georgia,serif;z-index:1}" +
    "#ucus-aciklama.acik{display:block}" +
    "#ucus-aciklama.alt{left:8px;right:8px;bottom:8px;top:auto;width:auto;max-height:62vh;display:none}" +
    "#ucus-aciklama.alt.acik.sabit{display:block}" +
    "#ucus-aciklama h4{margin:0 22px 6px 0;font-size:15px}" +
    "#ucus-aciklama p{margin:0 0 8px}" +
    "#ucus-aciklama .ua-uyari{background:#fff0c2;border-left:4px solid #c77d0a;padding:5px 8px;border-radius:4px;font-size:12.5px}" +
    "#ucus-aciklama .ua-cift{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:0 0 4px}" +
    "#ucus-aciklama figure{margin:0}" +
    "#ucus-aciklama .ua-kare{display:block;width:100%;height:auto}" +
    "#ucus-aciklama figcaption{font-size:11.5px;line-height:1.3;margin-top:3px;color:#4d3f1e}" +
    "#ucus-aciklama .ua-sema{font-size:10.5px;color:#8a6d2f;margin-bottom:8px}" +
    "#ucus-aciklama .ua-ek{font-size:12px;color:#4d3f1e}" +
    "#ucus-aciklama .ua-suan{font-weight:bold;margin:0;border-top:1px dashed #d8c9a3;padding-top:6px}" +
    "#ucus-aciklama .ua-kapat{display:none;position:absolute;top:4px;right:6px;border:0;background:none;font-size:18px;min-width:36px;min-height:36px;cursor:pointer;color:#6b5a33}" +
    "#ucus-aciklama.sabit .ua-kapat{display:block}" +
    "#ucus-pencere .ua-i{border:0;background:none;color:#8a6d2f;font-size:14px;line-height:1;padding:2px 5px;margin-left:4px;cursor:pointer;vertical-align:baseline}" +
    "#ucus-pencere .ua-i:hover,#ucus-pencere .ua-i:focus-visible{color:#1d2733}" +
    "#ucus-pencere .ayar-satir.ua-etkisiz>label,#ucus-pencere .ayar-satir.ua-etkisiz>input,#ucus-pencere .ayar-satir.ua-etkisiz>select,#ucus-pencere .ayar-satir.ua-etkisiz>.ayar-deger{opacity:.45}" +
    "#ucus-pencere .ayar-satir.ua-etkisiz .ua-i{opacity:1}" +
    "@media (max-width:700px){#ucus-pencere .ua-i{font-size:17px;padding:6px 9px}}";
  document.head.appendChild(st);
  soluklastir();
})();
