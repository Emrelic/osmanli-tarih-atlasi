// YÖNETİM PANELİ (24 Kasım 2026) — yalnız yönetici. Veri: Supabase ziyaret_ozet() (supabase/gunluk_g1.sql).
// 🔴 GÜVENLİK: toplama işlevine HERKES yazabilir ⇒ ayrıntı alanları (madde başlığı vb.) güvenilmez
// metindir. Panel hiçbir değeri HTML olarak basmaz: yalnız textContent / createElement.
// Yetki sunucudadır (forum_rol() = 'yonetici'); bu dosya yalnız göstermedir.
(function () {
  "use strict";
  var AYAR = window.FORUM_AYAR || {};
  var govde = document.getElementById("y-govde");
  var oturumAlani = document.getElementById("y-oturum");
  var sb = null;
  var gun = 30;

  function el(ad, sinif, metin) {
    var e = document.createElement(ad);
    if (sinif) e.className = sinif;
    if (metin != null) e.textContent = metin;
    return e;
  }
  function temizle(k) { while (k.firstChild) k.removeChild(k.firstChild); }
  function sayi(n) { return (n == null ? 0 : Number(n)).toLocaleString("tr-TR"); }
  function sureYaz(sn) {
    if (sn == null) return "—";
    sn = Number(sn);
    if (sn < 90) return sn + " sn";
    var dk = Math.round(sn / 60);
    return dk < 60 ? dk + " dk" : Math.floor(dk / 60) + " sa " + (dk % 60) + " dk";
  }
  function tarihYaz(t, yalnizSaat) {
    if (!t) return "—";
    var d = new Date(t);
    if (isNaN(d)) return "—";
    return yalnizSaat ? d.toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" })
      : d.toLocaleString("tr-TR", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
  }
  // Anonim kişiye okunur ad: YALNIZ rastgele numaradan üretilir, kişi hakkında hiçbir şey söylemez.
  // Aynı numara hep aynı adı verir; ad çakışabilir, bu yüzden yanında numaranın ilk 4 harfi durur.
  // Şehirler bilerek ESKİ kentlerdir: "Bursa" ziyaretçinin gerçek yeri sanılırdı (telefon/bilgisayar da aynı nedenle yok).
  // Kelime eklemek, çıkarmak ya da sırayı değiştirmek bütün takma adları değiştirir (numara değişmez).
  var SIFAT = (
    // renk
    "Mavi Kızıl Yeşil Beyaz Kara Mor Turuncu Lacivert Sarı Pembe Bordo Turkuaz Eflatun Haki Bej Gri Kahverengi " +
    "Zümrüt Yakut Safir " +
    // malzeme
    "Demir Bakır Çinko Gümüş Altın Kalay Çelik Tunç Mermer Kehribar Mercan Sedef Kristal Ahşap Bakalit Pirinç " +
    "Kurşun Nikel Platin Granit Bazalt Obsidyen Oniks Yeşim Ametist Akik Çini Porselen Seramik Cam Kadife İpek " +
    "Keten Yün Keçe Deri Hasır Mantar Kağıt Balmumu " +
    // hareket
    "Yavaş Hızlı Sakin Titrek Çevik Durgun Acele Ağırkanlı Kıvrak Aceleci Zıplayan Koşan Yüzen Uçan Süzülen " +
    "Dönen Sallanan Yuvarlanan Tırmanan Gezgin Göçebe Yolcu Dolaşan Bekleyen Dinlenen Uyuyan Uyanık Fısıldayan " +
    "Gülen Şarkıcı Islıkçı Esneyen Hapşıran Sekerek Usulca Ansızın Aheste " +
    // huy
    "Sabırlı Sessiz Uykulu Telaşlı Neşeli Dalgın Meraklı Cesur Utangaç Şakacı İnatçı Kurnaz Nazik Kibar " +
    "Dikkatli Unutkan Becerikli Hayalci Vakur Ciddi Çalışkan Tembel Cömert Tutumlu Gururlu Alçakgönüllü Bilge " +
    "Şaşkın Coşkulu Romantik Filozof Mucit Kaşif Şair Usta Çırak Mağrur Atılgan Temkinli Kararlı Kararsız " +
    "Sadık Dürüst Güvenilir Konuşkan Suskun Hevesli Keyifli Dakik Tertipli Dağınık Titiz Afacan Haylaz Muzip " +
    "Uslu Tatlısert Gizemli " +
    // biçim
    "Büyük Küçük Uzun Kısa İnce Geniş Yuvarlak Köşeli Eğri Düz Derin Yüksek Minik Dev Hafif Ağır Sivri Oval " +
    "Üçgen Kare Kıvrımlı Dalgalı Burgulu Katlanır Çift Tek Yarım Üçlü Alçak Dolgun Oymalı Boncuklu Püsküllü " +
    "Kanatlı Tekerlekli Kulplu Kapaklı Zincirli Çerçeveli Yamalı Düğmeli Cepli Şapkalı Gözlüklü Bıyıklı " +
    "Sakallı " +
    // hava ve zaman
    "Sıcak Serin Ilık Buzlu Rüzgârlı Yağmurlu Güneşli Sisli Karlı Bulutlu Fırtınalı Ayaz Kırağılı Gölgeli " +
    "Mehtaplı Yıldızlı Sabahçı Gececi İkindi Bahar Güz Yaz Kış Eski Yeni Antik Kadim Asırlık Ertelenmiş " +
    "Erkenci Gecikmiş " +
    // doku ve tat
    "Parlak Mat Çizgili Benekli Tüylü Pürüzsüz Tatlı Ekşi Tuzlu Baharatlı Kokulu Acı Naneli Ballı Limonlu " +
    "Tarçınlı Vanilyalı Susamlı Fıstıklı Köpüklü Kıtır Yumuşak Sert Esnek Kaygan Pütürlü Kareli Puantiyeli " +
    "Desenli Simli Yaldızlı Cilalı Paslı Tozlu Islak Kuru " +
    // yer ve hal
    "Uzak Yakın Saklı Kayıp Şanslı Ünlü İsimsiz Yalnız Kalabalık Gizli Açık Kapalı Dağlı Ovalı Kıyılı Ormanlı " +
    "Çöllü Adalı Göksel Denizci Yeraltı Kutuplu Tropik Nadir Sıradan Olağanüstü Efsanevi Masalsı Resmî " +
    "Şenlikli Görkemli Sade Süslü Mütevazı Müzikli Çınlayan Yankılı Işıltılı Aydınlık Loş Alacalı " +
    "").trim().split(" ");
  var AD = (
    // hayvan
    "Kartal Turna Ceylan Aslan Baykuş Kirpi Sincap Yunus Zürafa Penguen Kaplumbağa Leylek Tilki Vaşak Karınca " +
    "Deve Flamingo Pelikan Martı Şahin Bülbül Serçe Kırlangıç Saka Papağan Tavus Bıldırcın Albatros Balina Fok " +
    "Ahtapot Yengeç Denizatı Denizyıldızı Mürekkepbalığı Kelebek Yusufçuk Arı Uğurböceği Ateşböceği Çekirge " +
    "Salyangoz Tavşan Geyik Karaca Panda Koala Kanguru Lemur Gergedan Zebra Fil Kaplan Panter Jaguar Ayı " +
    "Porsuk Samur Kunduz Lama Alpaka Bizon Bukalemun İguana Hamster " +
    // bitki
    "Çınar Lale Nar İncir Zeytin Papatya Ardıç Sümbül Defne Kiraz Badem Nilüfer Kekik Sedir Ihlamur Menekşe " +
    "Karanfil Gelincik Zambak Orkide Yasemin Hanımeli Begonya Sardunya Kaktüs Kardelen Çiğdem Manolya Akasya " +
    "Leylak Mimoza Servi Meşe Kayın Çam Söğüt Kavak Kestane Ceviz Fındık Ayva Armut Erik Kayısı Şeftali " +
    "Portakal Limon Üzüm Kavun Karpuz Balkabağı Enginar Havuç Fesleğen Biberiye Lavanta Adaçayı Yonca Sarmaşık " +
    "Bambu " +
    // eski kent
    "Truva Efes Babil Ninova Kartaca Petra Hattuşa Persepolis Palmira Ur Teb Sardes Gordion Perge Miken " +
    "Knossos Bergama Milet Assos Zeugma Göbeklitepe Çatalhöyük Aspendos Patara Ksanthos Termessos Ugarit Ebla " +
    "Mari Uruk Nippur Susa Memfis Pompei Olimpia Sparta Korint Harappa Angkor Tikal Karakurum Ani Afrodisias " +
    "Hierapolis " +
    // makine ve cihaz
    "Daktilo Gramofon Teleskop Saat Dümen Kantar Matbaa Pusula Usturlap Değirmen Mikroskop Vinç Lokomotif " +
    "Telgraf Radyo Projektör Dinamo Pervane Türbin Tulumba Körük Tezgâh Sarkaç Barometre Termometre Sekstant " +
    "Dürbün Periskop Metronom Pikap Abaküs Çıkrık Kaldıraç Makara Dişli Pergel Terazi Kumsaati Güneşsaati " +
    "Megafon Denizfeneri Sismograf Kronometre Robot Uydu Roket Denizaltı " +
    // araç
    "Kadırga Kervan Yelken Kayık Balon Kızak Fayton Uçurtma Kalyon Gondol Sandal Zeplin Planör Tramvay " +
    "Teleferik Bisiklet Kağnı Karavan Vagon Sal Kano Feribot Paraşüt Kaykay " +
    // eşya ve çalgı
    "Kandil Fener Sandık Anahtar Çıngırak Davul Ney Kopuz Ud Kanun Kemençe Bağlama Zurna Klarnet Keman Piyano " +
    "Flüt Akordeon Def Santur Semaver Cezve İbrik Fincan Çaydanlık Testi Şamdan Ayna Kilim Heybe Şemsiye " +
    "Baston Yelpaze Tespih Mühür Kitap Kalem Hokka Defter Zarf Harita Mektup Satranç Topaç Misket Kukla Yorgan " +
    "Minder Terlik Kaftan Kavuk Kalpak Çarık Düğme " +
    // yer ve yapı
    "Kule Köprü Liman Hisar Çeşme Nehir Dağ Ada Yıldız Vadi Şelale Kubbe Göl Volkan Orman Kumsal Kale Saray " +
    "Kervansaray Hamam Bedesten Kemer Sütun Avlu Bahçe Merdiven Kapı Pencere Çatı Kuyu Mağara Kanyon Yayla Ova " +
    "Tepe Zirve Burun Körfez Boğaz Lagün Buzul Vaha Kumul Patika Meydan " +
    // gökyüzü
    "Kuyrukluyıldız Meteor Gezegen Bulut Gökkuşağı Şimşek Rüzgâr Kasırga Kartanesi Hilal Dolunay Şafak " +
    "Alacakaranlık Samanyolu Satürn Jüpiter Neptün Merih Zühre Galaksi Takımyıldız " +
    // yiyecek
    "Simit Baklava Lokum Helva Börek Çörek Pide Mantı Turşu Pekmez Reçel Kurabiye Muhallebi Aşure Boza Salep " +
    "Şerbet Ayran Tarhana Leblebi " +
    "").trim().split(" ");
  function takmaAd(no) {
    var h = 2166136261, i, n = SIFAT.length, m = AD.length;
    for (i = 0; i < no.length; i++) { h ^= no.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
    return SIFAT[h % n] + " " + AD[Math.floor(h / n) % m] + " " + (10 + Math.floor(h / n / m) % 90);
  }
  function anonimAdi(x) { return x.kullanici ? "@" + x.kullanici : takmaAd(String(x.kisi)); }
  function kisiAdi(x) { return cihazAdi(x.kisi) || anonimAdi(x); }

  // ─── Yöneticinin kendi cihazları (31 Aralık 2026; supabase/gunluk_g2_cihaz.sql) ──────
  // Numara → yöneticinin verdiği ad. Yalnız yöneticinin KENDİ cihazları içindir; başka üyenin
  // hesabına bağlı numaraya ad verilmez. Tablo yoksa CIHAZLAR = null: sayfa eskisi gibi çalışır.
  var CIHAZ_SECENEK = ["EMRELIC", "LAB", "KASA", "UMIT", "HAVVA", "MAC", "SAMSUNG TELEFON"];
  var CIHAZLAR = null, cihazHata = "", benimKullanici = null;
  var yenidenCiz = function () {};                 // ad değişince eldeki veriyle yeniden çizer (sunucuya sormaz)
  function cihazAdi(no) { return CIHAZLAR && CIHAZLAR.get(String(no)) || null; }
  function buNumara() {
    try { var n = localStorage.getItem("ka_kisi"); return /^[A-Za-z0-9]{16,64}$/.test(n || "") ? n : null; } catch (e) { return null; }
  }
  function cihazHataYaz(h) {
    return /does not exist|schema cache|could not find/i.test(h.message || "")
      ? "Cihaz adları henüz kurulmadı: supabase/gunluk_g2_cihaz.sql Supabase'te bir kez çalıştırılmalı."
      : "Cihaz adları alınamadı: " + (h.message || "bilinmeyen hata");
  }
  function cihazlariAl(r) {
    if (r.error) { CIHAZLAR = null; cihazHata = cihazHataYaz(r.error); return; }
    CIHAZLAR = new Map(); cihazHata = "";
    (r.data || []).forEach(function (x) { CIHAZLAR.set(String(x.kisi), String(x.ad)); });
  }
  // Bu tarayıcının kendi numarası hep adlandırılabilir; başka üyenin hesabına bağlı numara adlandırılamaz.
  function adlanabilir(x) {
    return !!CIHAZLAR && (x.kisi === buNumara() || !x.kullanici || x.kullanici === benimKullanici || !!cihazAdi(x.kisi));
  }
  function adFormu(no, vazgec) {
    var f = el("form", "ad-formu"), simdiki = cihazAdi(no) || "";
    var sec = el("select"); sec.setAttribute("aria-label", "Cihaz adı");
    [["", "Cihazı seçin"]].concat(CIHAZ_SECENEK.map(function (a) { return [a, a]; }), [["*", "Başka…"]]).forEach(function (p) {
      var op = el("option", null, p[1]); op.value = p[0]; sec.appendChild(op);
    });
    var yaz = el("input"); yaz.maxLength = 40; yaz.placeholder = "Cihazımın adı"; yaz.setAttribute("aria-label", "Cihazımın adı");
    sec.value = !simdiki ? "" : CIHAZ_SECENEK.indexOf(simdiki) >= 0 ? simdiki : "*";
    if (sec.value === "*") yaz.value = simdiki;
    function goster() { yaz.hidden = sec.value !== "*"; }
    sec.addEventListener("change", function () { goster(); if (!yaz.hidden) yaz.focus(); });
    goster();
    var kaydet = el("button", "vurgu", "Kaydet"), durum = el("span", "hata"); kaydet.type = "submit";
    durum.setAttribute("role", "alert");
    f.appendChild(sec); f.appendChild(yaz); f.appendChild(kaydet);
    async function islem(sorgu, sonra) {
      f.querySelectorAll("button").forEach(function (b) { b.disabled = true; });
      durum.textContent = "";
      var r;
      try { r = await sorgu(); } catch (e) { r = { error: e }; }
      f.querySelectorAll("button").forEach(function (b) { b.disabled = false; });
      if (r.error) { durum.textContent = "Kaydedilemedi: " + (r.error.message || "bağlantı hatası"); return; }
      if (CIHAZLAR) sonra();
      if (f.isConnected) yenidenCiz();               // bu arada başka sayfaya geçildiyse onu ezme
    }
    f.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var ad = (sec.value === "*" ? yaz.value : sec.value).replace(/\s+/g, " ").trim();
      if (!ad) { durum.textContent = "Önce bir ad seçin."; return; }
      islem(function () { return sb.from("yonetici_cihazlari").upsert({ kisi: no, ad: ad }, { onConflict: "kisi" }); },
        function () { CIHAZLAR.set(no, ad); });
    });
    if (simdiki) {
      var kaldir = el("button", null, "Adı kaldır"); kaldir.type = "button";
      kaldir.addEventListener("click", function () {
        islem(function () { return sb.from("yonetici_cihazlari").delete().eq("kisi", no); }, function () { CIHAZLAR.delete(no); });
      });
      f.appendChild(kaldir);
    }
    if (vazgec) { var v = el("button", null, "Vazgeç"); v.type = "button"; v.addEventListener("click", vazgec); f.appendChild(v); }
    f.appendChild(durum);
    return f;
  }
  // Numara yoksa nedeni ve ne yapılacağı: js/ziyaret.js'in izin kurallarına göre.
  function numaraYokNedeni() {
    var izin = null, dnt = navigator.doNotTrack === "1" || window.doNotTrack === "1";
    try { izin = localStorage.getItem("ka_cerez"); }
    catch (e) { return ["Tarayıcı bu siteye veri saklatmıyor (gizli pencere ya da engellenmiş site verisi).", "Atlası olağan bir pencerede açın."]; }
    if (izin === "hayir") return ["Bu tarayıcıda istatistik bildirimine “Reddet” denmiş; ziyaretleri kaydedilmiyor.", "sifirla"];
    if (izin === "evet") return ["İzin verilmiş ama numara daha oluşmamış.", "Atlası bir kez açıp bu sayfaya dönün."];
    if (dnt) return ["Bu tarayıcı “izleme” (Do Not Track) diyor; ziyaretleri kaydedilmiyor ve bildirim gösterilmiyor.",
      "Tanınmasını isterseniz tarayıcı ayarlarından bu seçeneği kapatın, atlası açıp “Kabul” deyin, sonra bu sayfaya dönün."];
    return ["Bu tarayıcıda istatistik bildirimine henüz cevap verilmemiş; ziyaretleri kaydedilmiyor.", "Atlası açıp “Kabul” deyin, sonra bu sayfaya dönün."];
  }
  function buTarayici(satirlar) {
    var kutu = el("section", "kutu bu-tarayici"), no = buNumara();
    kutu.appendChild(el("h2", null, "Bu tarayıcı"));
    if (!no) {
      var n = numaraYokNedeni();
      kutu.appendChild(el("p", null, "Bu tarayıcının numarası yok. " + n[0]));
      var ne = el("p", "bilgi", n[1] === "sifirla" ? "Tanınmasını isterseniz " : n[1]);
      if (n[1] === "sifirla") {
        var a = el("a", null, "tercihi sıfırlayın"); a.href = "../?cerez=sifirla"; ne.appendChild(a);
        ne.appendChild(document.createTextNode(", açılan sayfada “Kabul” deyin, sonra bu sayfaya dönün."));
      }
      kutu.appendChild(ne);
      return kutu;
    }
    var ad = cihazAdi(no), p = el("p"), kayit = (satirlar || []).some(function (x) { return x.kisi === no; });
    p.appendChild(document.createTextNode("Bu tarayıcı: "));
    p.appendChild(el("b", null, ad || takmaAd(no)));
    p.appendChild(el("small", null, " " + (ad ? takmaAd(no) + " · " : "") + no.slice(0, 4)));
    kutu.appendChild(p);
    if (satirlar && !kayit) kutu.appendChild(el("p", "bilgi", "Bu numaranın seçili dönemde kaydı yok. Atlasta istatistik bildirimi yeniden çıkıyorsa “Kabul” deyin."));
    if (!CIHAZLAR) { kutu.appendChild(el("p", "bilgi", cihazHata)); return kutu; }
    kutu.appendChild(el("p", "bilgi", ad ? "Bu cihaz sizin olarak kayıtlı." : "Bu cihaz sizinse adını seçin:"));
    kutu.appendChild(adFormu(no));
    return kutu;
  }
  var ULKE_AD = null;
  function ulkeAdi(kod) {
    if (!kod || kod === "??") return "bilinmiyor";
    try {
      if (!ULKE_AD) ULKE_AD = new Intl.DisplayNames(["tr"], { type: "region" });
      return ULKE_AD.of(kod) + " (" + kod + ")";
    } catch (e) { return kod; }
  }
  var CIHAZ_AD = { masaustu: "Bilgisayar", telefon: "Telefon", tablet: "Tablet", "??": "bilinmiyor" };

  var TARAYICI_AD = { chrome: "Chrome", safari: "Safari", firefox: "Firefox", edge: "Edge", opera: "Opera", samsung: "Samsung Internet", diger: "öteki" };
  var ISLETIM_AD = { windows: "Windows", macos: "macOS", ios: "iPhone / iPad", android: "Android", linux: "Linux", chromeos: "ChromeOS", diger: "öteki" };
  // Düğme kimliği → okunur ad; listede olmayan kimliğiyle görünür.
  var DUGME_AD = { "btn-geri": "Önceki olay", "btn-ileri": "Sonraki olay", "btn-menu": "Menü", "btn-tanitim": "Tanıtım turu",
    "btn-dizin": "Dizinler", "btn-kaynakca": "Kaynakça", "btn-yuzyillar": "Yüzyıllar", "btn-lejant": "Lejant", "btn-forum": "Kahvehane",
    "btn-tamekran": "Tam ekran", "btn-panel": "Yan panel", "btn-ucus-ayar": "Uçuş ayarları", "btn-genel-ayar": "Genel ayarlar",
    "btn-yakin-arti": "Yakınlaş", "btn-yakin-eksi": "Uzaklaş", "btn-zoom": "Otomatik yakınlaştırma", "btn-atif": "Atıf",
    "altlik-sec": "Altlık seçimi", "devlet-secici-buton": "Devlet seçici", "akis-modu": "Akış tipi", "hiz": "Oynatma hızı", "bolge": "Bölge seçimi" };
  var EKRAN_AD = { dar: "dar ekran", orta: "orta ekran", genis: "geniş ekran" };
  function devletYaz(ad) { return ad === "OSM-TABI" ? "Osmanlı'ya bağlı" : ad === "OSMANLI" ? "Osmanlı Devleti" : ad; }
  function tikYaz(a) {
    var p = String(a || "").split("|");
    if (p[0] === "dugme") return "Düğme: " + (DUGME_AD[p[1]] || p[1]);
    return "Haritaya tıkladı: " + ([p[2], devletYaz(p[1])].filter(Boolean).join(", ") || "boş alan");
  }

  function kaynakYaz(a) {
    a = String(a || "");
    return a === "dogrudan" ? "Doğrudan ya da bilinmiyor" : a.indexOf("etiket:") === 0 ? "Etiketli bağlantı: " + a.slice(7) : a;
  }
  var KUTU_AD = { yer: "şehir", kronoloji: "kronoloji", devlet: "devlet seçici", kaynakca: "kaynakça", tarih: "tarih" };
  function aramaYaz(a) {
    a = String(a || ""); var i = a.indexOf("|");
    return i < 0 ? a : "“" + a.slice(i + 1) + "” (" + (KUTU_AD[a.slice(0, i)] || a.slice(0, i)) + ")";
  }
  var AYRINTI_YAZ = { tik: tikYaz, kaynak: function (a) { return "Geldiği yer: " + kaynakYaz(a); },
    bosarama: function (a) { return "Sonuçsuz arama: " + aramaYaz(a); }, hata: function (a) { return "Sayfa hatası: " + hataYaz(a); } };
  function hataYaz(a) { return String(a || "").replace(/^yuklenemedi @ /, "Dosya yüklenemedi: "); }

  function giris(mesaj) {
    temizle(govde);
    var f = el("form", "giris");
    var l1 = el("label", null, "E-posta"), e = el("input"); e.type = "email"; e.required = true; e.autocomplete = "username"; l1.appendChild(e);
    var l2 = el("label", null, "Şifre"), s = el("input"); s.type = "password"; s.required = true; s.autocomplete = "current-password"; l2.appendChild(s);
    var b = el("button", "vurgu", "Giriş yap"); b.type = "submit";
    var d = el("div", "hata", mesaj || "");
    f.appendChild(el("div", "bilgi", "Yönetici hesabıyla giriş yapın."));
    f.appendChild(l1); f.appendChild(l2); f.appendChild(b); f.appendChild(d);
    f.addEventListener("submit", async function (ev) {
      ev.preventDefault(); b.disabled = true; d.textContent = "";
      var r = await sb.auth.signInWithPassword({ email: e.value.trim(), password: s.value });
      b.disabled = false;
      if (r.error) { d.textContent = "Giriş başarısız: " + r.error.message; return; }
      baslat();
    });
    govde.appendChild(f);
  }

  function kart(k, deger, etiket) {
    var c = el("div", "kart"); c.appendChild(el("b", null, deger)); c.appendChild(el("span", null, etiket)); k.appendChild(c);
  }
  function liste(baslik, satirlar, ad, deger, kaynakKisi, genis) {
    var k = el("section", "kutu" + (genis ? " genis" : ""));
    k.appendChild(el("h2", null, baslik));
    if (!satirlar || !satirlar.length) { k.appendChild(el("div", "bos", "Henüz kayıt yok.")); return k; }
    var enCok = 1; satirlar.forEach(function (x) { enCok = Math.max(enCok, Number(deger(x)) || 0); });
    satirlar.forEach(function (x) {
      var r = el("div", "satir");
      var a = el("div", "ad", ad(x)); a.title = ad(x);
      var cb = el("div", "cubuk"); cb.style.width = Math.max(2, (Number(deger(x)) || 0) / enCok * 100) + "%";
      r.appendChild(a); r.appendChild(cb); r.appendChild(el("div", "sayi", sayi(deger(x))));
      k.appendChild(r);
    });
    return k;
  }

  // ─── Kişi listesi ve kişi kartı (11 Aralık 2026) ─────────────────────────────
  var suzgec = "hepsi";
  var KISI_SINIR = 1000;                           // ziyaret_kisiler() üst sınırı; "cihazlarım hariç" sayıları bu listeden çıkar
  function ozetBilgi(x) {
    return [x.ulke ? ulkeAdi(x.ulke) : null, x.sehir ? "yaklaşık " + x.sehir : null, x.cihaz ? CIHAZ_AD[x.cihaz] || x.cihaz : null,
      x.isletim ? ISLETIM_AD[x.isletim] || x.isletim : null, x.tarayici ? TARAYICI_AD[x.tarayici] || x.tarayici : null,
      x.ekran ? EKRAN_AD[x.ekran] || x.ekran : null, x.dil].filter(Boolean).join(" · ");
  }
  function kisiListesi(k) {
    var kutu = el("section", "kutu kisiler");
    kutu.appendChild(el("h2", null, "Ziyaretçiler"));
    if (k.hata) { kutu.appendChild(el("div", "hata", "Kişi listesi alınamadı: " + k.hata)); return kutu; }
    var sat = k.satirlar || [];
    var cubuk = el("div", "arac"), yer = el("div", "tablo-kap");
    var secenek = [["hepsi", "Hepsi"], ["donen", "Tekrar gelenler"], ["uye", "Üyeler"], ["anonim", "Anonimler"]];
    if (CIHAZLAR) secenek.push(["benim", "Benim cihazlarım"], ["oteki", "Ötekiler"]);
    else if (suzgec === "benim" || suzgec === "oteki") suzgec = "hepsi";
    secenek.forEach(function (p) {
      var b = el("button", suzgec === p[0] ? "vurgu" : null, p[1]);
      b.addEventListener("click", function () {
        suzgec = p[0];
        cubuk.querySelectorAll("button").forEach(function (x) { x.className = x === b ? "vurgu" : ""; });
        doldur();
      });
      cubuk.appendChild(b);
    });
    function doldur() {
      temizle(yer);
      var bas = Date.now() - gun * 864e5;
      var s = sat.filter(function (x) {
        if (suzgec === "donen") return x.ziyaret > 1 || new Date(x.ilk) < bas;
        if (suzgec === "uye") return !!x.kullanici;
        if (suzgec === "anonim") return !x.kullanici;
        if (suzgec === "benim") return !!cihazAdi(x.kisi);
        if (suzgec === "oteki") return !cihazAdi(x.kisi);
        return true;
      });
      if (suzgec === "oteki") yer.appendChild(el("p", "bilgi", "Adı olmayan satır yabancı demek değildir: sizin cihazınızdaki başka bir tarayıcı, gizli pencere ya da silinmiş tarayıcı verisi de olabilir."));
      if (!s.length) { yer.appendChild(el("div", "bos", suzgec === "benim" ? "Bu dönemde gelen adlandırılmış cihaz yok." : "Bu süzgeçte kimse yok.")); return; }
      var t = el("table", "tablo"), h = el("tr");
      ["Kişi", "Son geliş", "Ziyaret", "Toplam süre", "Tıklama", "İlk geliş", "Bilgi"].forEach(function (b) { h.appendChild(el("th", null, b)); });
      var th = el("thead"), tb = el("tbody"); th.appendChild(h); t.appendChild(th); t.appendChild(tb);
      s.forEach(function (x) {
        var r = el("tr"), ad = el("td"), b = el("button", "baglanti", kisiAdi(x));
        b.title = "Geçmiş ziyaretlerini aç";
        b.addEventListener("click", function () { location.hash = "kisi=" + x.kisi; });
        ad.appendChild(b);
        ad.appendChild(el("small", null, " " + (cihazAdi(x.kisi) ? anonimAdi(x) + " · " : "") + String(x.kisi).slice(0, 4) +
          (x.kisi === buNumara() ? " · bu tarayıcı" : "")));
        if (adlanabilir(x)) {
          var ver = el("button", "baglanti ad-ver", cihazAdi(x.kisi) ? "adı değiştir" : "benim cihazım");
          ver.addEventListener("click", function () {
            ver.hidden = true;
            var f = adFormu(x.kisi, function () { f.remove(); ver.hidden = false; ver.focus(); });
            ad.appendChild(f); f.querySelector("select").focus();
          });
          ad.appendChild(ver);
        }
        r.appendChild(ad);
        [tarihYaz(x.son), sayi(x.ziyaret), sureYaz(x.kalma_sn), sayi(x.tik), tarihYaz(x.ilk), ozetBilgi(x)]
          .forEach(function (d) { r.appendChild(el("td", null, d)); });
        tb.appendChild(r);
      });
      yer.appendChild(t);
      if (sat.length >= KISI_SINIR) yer.appendChild(el("p", "bilgi", "Yalnız en son gelen " + sayi(KISI_SINIR) + " kişi listelenir."));
    }
    kutu.appendChild(cubuk); kutu.appendChild(yer); doldur();
    return kutu;
  }

  var OLAY_AD = { acilis: "Siteyi açtı", madde: "Maddeye baktı", oynat: "Oynat'a bastı", ucus: "Uçuş kipi", dil: "Dil", sayfa: "Sayfa" };
  function kisiKarti(k) {
    yenidenCiz = function () { kisiKarti(k); };
    temizle(govde);
    var geri = el("button", null, "← Listeye dön");
    geri.addEventListener("click", function () { location.hash = ""; });
    var arac = el("div", "arac"); arac.appendChild(geri); govde.appendChild(arac);
    govde.appendChild(el("h2", "kisi-ad", kisiAdi(k)));
    govde.appendChild(el("p", "bilgi", (k.eposta ? k.eposta + " · " : k.kullanici ? "" : "Anonim (takma ad, numaradan üretilir) · ") + "numara: " + k.kisi));
    if (cihazAdi(k.kisi)) govde.appendChild(el("p", "bilgi", "Benim cihazım · " + anonimAdi(k) + (k.kisi === buNumara() ? " · bu tarayıcı" : "")));
    if (!CIHAZLAR) govde.appendChild(el("p", "bilgi", cihazHata));
    else if (k.kisi && adlanabilir(k)) {
      govde.appendChild(el("p", "bilgi", "Bu numara sizin bir cihazınızsa adını seçin (başka ziyaretçiye ad vermeyin):"));
      govde.appendChild(adFormu(k.kisi));
    }
    if (!k.ziyaret) { govde.appendChild(el("p", "bos", "Bu numaranın kaydı yok (silinmiş olabilir).")); return; }

    var kk = el("div", "kartlar");
    kart(kk, sayi(k.ziyaret), "ziyaret"); kart(kk, sayi(k.gun), "ayrı gün");
    kart(kk, sureYaz(k.kalma_sn), "toplam süre");
    kart(kk, sureYaz(Math.round(k.kalma_sn / k.ziyaret)), "ziyaret başına süre");
    kart(kk, sayi(k.tik), "tıklama (madde, harita, düğme)");
    govde.appendChild(kk);
    govde.appendChild(el("p", "bilgi", "İlk geliş: " + tarihYaz(k.ilk) + " · son geliş: " + tarihYaz(k.son)));
    if (k.diger && k.diger.length) {
      var dg = el("p", "bilgi", "Bu üyenin öteki tarayıcıları: ");
      k.diger.forEach(function (no) {
        var b = el("button", "baglanti", cihazAdi(no) || takmaAd(no)); b.addEventListener("click", function () { location.hash = "kisi=" + no; });
        dg.appendChild(b); dg.appendChild(document.createTextNode(" "));
      });
      govde.appendChild(dg);
    }
    var iz = el("div", "izgara");
    iz.appendChild(liste("En çok baktığı maddeler", k.madde, function (x) { return x.ad; }, function (x) { return x.adet; }, null, true));
    govde.appendChild(iz);

    var kutu = el("section", "kutu ziyaretler");
    kutu.appendChild(el("h2", null, "Ziyaretleri (yeniden eskiye)"));
    k.ziyaretler.forEach(function (z, i) {
      var d = el("details"); d.open = i === 0;
      d.appendChild(el("summary", null, tarihYaz(z.bas) + " · " + sureYaz(z.kalma_sn) + " · " + sayi(z.tik) + " tıklama" + (ozetBilgi(z) ? " · " + ozetBilgi(z) : "")));
      var ul = el("ul");
      z.olaylar.forEach(function (e) {
        ul.appendChild(el("li", null, tarihYaz(e.z, true) + "  " + (AYRINTI_YAZ[e.o] ? AYRINTI_YAZ[e.o](e.a) : (OLAY_AD[e.o] || e.o) + (e.a ? ": " + e.a : ""))));
      });
      d.appendChild(ul); kutu.appendChild(d);
    });
    if (k.ziyaret > k.ziyaretler.length) kutu.appendChild(el("p", "bilgi", "Yalnız son " + k.ziyaretler.length + " ziyaret gösteriliyor."));
    govde.appendChild(kutu);
  }
  function hashKisi() { var m = /^#kisi=([A-Za-z0-9]{16,64})$/.exec(location.hash); return m ? m[1] : null; }
  function rpcHata(h) {
    var m = h.message || "bilinmeyen hata";
    return m + (/does not exist|schema cache|could not find/i.test(m) ? " — supabase/gunluk_g1.sql'in son hâli Supabase'te koşturulmalı." : "");
  }

  // Özetin kendi cihazlar çıkarılmış hâli. Sunucudaki özet kişi süzmez; sayılar kişi listesinden toplanır.
  function haricKartlar(o, sat) {
    var bas = Date.now() - gun * 864e5, uye = {};
    var s = sat.filter(function (x) { return !cihazAdi(x.kisi); });
    function topla(ad) { return s.reduce(function (t, x) { return t + (Number(x[ad]) || 0); }, 0); }
    s.forEach(function (x) { if (x.kullanici) uye[x.kullanici] = 1; });
    var ziyaret = topla("ziyaret"), donen = s.filter(function (x) { return x.ziyaret > 1 || new Date(x.ilk) < bas; }).length;
    var b = el("section", "haric"), kk = el("div", "kartlar");
    b.appendChild(el("h2", null, "Kendi cihazlarım hariç"));
    kart(kk, sayi(s.length), "tekil ziyaretçi (takma numara)");
    kart(kk, sayi(Object.keys(uye).length), "giriş yapmış üye");
    kart(kk, sayi(donen) + (s.length ? " (%" + Math.round(donen / s.length * 100) + ")" : ""), "tekrar gelen kişi");
    kart(kk, sayi(ziyaret), "ziyaret");
    kart(kk, sureYaz(ziyaret ? Math.round(topla("kalma_sn") / ziyaret) : null), "ziyaret başına ortalama süre");
    kart(kk, sayi(topla("tik")), "tıklama (madde, harita, düğme)");
    b.appendChild(kk);
    b.appendChild(el("p", "bilgi", sayi(sat.length - s.length) + " numara sizin cihazınız olarak çıkarıldı. " +
      (sat.length < Number(o.ziyaretci) ? "Yalnız en son gelen " + sayi(sat.length) + " kişiden hesaplandı. " : "") +
      "Üstteki sayılar ve aşağıdaki listeler kendi cihazlarınızı da kapsar."));
    return b;
  }

  function ciz(o, kisiler) {
    var kap = govde.querySelector(".tablo-kap"), kayma = kap ? kap.scrollTop : 0, sayfa = window.scrollY;
    yenidenCiz = function () { ciz(o, kisiler); };
    temizle(govde);
    var arac = el("div", "arac");
    var sec = el("select");
    [[7, "Son 7 gün"], [30, "Son 30 gün"], [90, "Son 90 gün"], [365, "Son 12 ay"]].forEach(function (p) {
      var op = el("option", null, p[1]); op.value = p[0]; if (p[0] === gun) op.selected = true; sec.appendChild(op);
    });
    sec.addEventListener("change", function () { gun = Number(sec.value); baslat(); });
    var yen = el("button", null, "Yenile"); yen.addEventListener("click", baslat);
    arac.appendChild(sec); arac.appendChild(yen);
    govde.appendChild(arac);

    govde.appendChild(buTarayici(kisiler.satirlar));
    var kk = el("div", "kartlar");
    kart(kk, sayi(o.ziyaretci), "tekil ziyaretçi (takma numara)");
    kart(kk, sayi(o.uye_ziyaretci), "giriş yapmış üye");
    kart(kk, sayi(o.donen) + (o.ziyaretci && o.donen != null ? " (%" + Math.round(o.donen / o.ziyaretci * 100) + ")" : ""), "tekrar gelen kişi");
    kart(kk, sayi(o.ziyaret), "ziyaret");
    kart(kk, sureYaz(o.ziyaret_kalma_sn), "ziyaret başına ortalama süre");
    kart(kk, sayi(o.toplam_olay), "kayıtlı olay");
    kart(kk, sayi(o.oynat), "oynat tıklaması");
    kart(kk, sayi(o.tik), "harita ve düğme tıklaması");
    kart(kk, sayi(o.yeni_uye), "yeni hesap (" + sayi(o.yeni_uye_dogrulanan) + " e-postası doğrulanmış)");
    kart(kk, o.uye_aday ? "%" + (o.uye_olan / o.uye_aday * 100).toLocaleString("tr-TR", { maximumFractionDigits: 1 }) : "—",
      "üye olma oranı (" + sayi(o.uye_olan) + " / " + sayi(o.uye_aday) + ")");
    kart(kk, sayi(o.hata_sayisi), "sayfa hatası");
    govde.appendChild(kk);
    if (CIHAZLAR && CIHAZLAR.size && kisiler.satirlar) govde.appendChild(haricKartlar(o, kisiler.satirlar));
    govde.appendChild(kisiListesi(kisiler));

    var iz = el("div", "izgara");
    iz.appendChild(liste("Kaç kez geldiler (kişi sayısı)", o.siklik, function (x) { return x.ad; }, function (x) { return x.kisi; }));
    iz.appendChild(liste("Günlük tekil ziyaretçi", o.gunluk, function (x) { return x.gun; }, function (x) { return x.ziyaretci; }, null, true));
    iz.appendChild(liste("Nereden geldiler (kişi sayısı)", o.kaynak, function (x) { return kaynakYaz(x.ad); }, function (x) { return x.kisi; }, null, true));
    iz.appendChild(liste("Sonuç vermeyen aramalar (kişi sayısı)", o.bosarama, function (x) { return aramaYaz(x.ad); }, function (x) { return x.kisi; }, null, true));
    iz.appendChild(liste("Ülke (kaba)", o.ulke, function (x) { return ulkeAdi(x.ad); }, function (x) { return x.kisi; }));
    iz.appendChild(liste("Şehir (yaklaşık)", o.sehir, function (x) { return x.ad + (x.ulke ? ", " + x.ulke : ""); }, function (x) { return x.kisi; }));
    iz.appendChild(liste("Ekran boyutu sınıfı", o.ekran, function (x) { return EKRAN_AD[x.ad] || x.ad; }, function (x) { return x.kisi; }));
    iz.appendChild(liste("Cihaz", o.cihaz, function (x) { return CIHAZ_AD[x.ad] || x.ad; }, function (x) { return x.kisi; }));
    iz.appendChild(liste("Tarayıcı", o.tarayici, function (x) { return TARAYICI_AD[x.ad] || x.ad; }, function (x) { return x.kisi; }));
    iz.appendChild(liste("İşletim sistemi", o.isletim, function (x) { return ISLETIM_AD[x.ad] || x.ad; }, function (x) { return x.kisi; }));
    iz.appendChild(liste("En çok tıklanan devletler", o.tik_devlet, function (x) { return devletYaz(x.ad); }, function (x) { return x.adet; }));
    iz.appendChild(liste("En çok tıklanan şehirler", o.tik_yer, function (x) { return x.ad; }, function (x) { return x.adet; }));
    iz.appendChild(liste("En çok basılan düğmeler", o.tik_dugme, function (x) { return DUGME_AD[x.ad] || x.ad; }, function (x) { return x.adet; }));
    iz.appendChild(liste("Dil", o.dil, function (x) { return x.ad; }, function (x) { return x.kisi; }));
    iz.appendChild(liste("Uçuş kipi", o.ucus, function (x) { return x.ad; }, function (x) { return x.adet; }));
    iz.appendChild(liste("En çok bakılan maddeler", o.madde, function (x) { return x.ad; }, function (x) { return x.adet; }, null, true));
    iz.appendChild(liste("Sayfa hataları (kişi sayısı)", o.hata, function (x) {
      return hataYaz(x.ad) + " · " + sayi(x.adet) + " kez · son " + tarihYaz(x.son) + (x.tarayici ? " · " + x.tarayici : "");
    }, function (x) { return x.kisi; }, null, true));
    iz.appendChild(liste("Giriş yapan üyeler (olay sayısı)", o.uyeler, function (x) {
      return x.kullanici + " · " + sureYaz(x.kalma_sn) + " · son " + String(x.son || "").slice(0, 10);
    }, function (x) { return x.olay; }, null, true));
    govde.appendChild(iz);
    var not = el("p", "bilgi", "Dönem başı: " + String(o.bas || "").slice(0, 10) + " · günlük özet arşivi: " + sayi(o.arsiv_gun) + " satır. " +
      "Şehir internet bağlantısından tahmindir: cep telefonu bağlantısında ve VPN'de başka şehir çıkabilir; bulunamazsa boş kalır. " +
      "Ülke ve cihaz sayıları tekil kişi sayısıdır; çerezini silen ya da başka tarayıcıdan gelen yeni kişi sayılır. " +
      "Üye olma oranı: istatistiğe izin veren ve dönem başında üye olmayan kişilerden kaçının hesap açtığı. Yeni hesap sayısı izin vermeyenleri de kapsar.");
    govde.appendChild(not);
    kap = govde.querySelector(".tablo-kap");
    if (kap) kap.scrollTop = kayma;
    window.scrollTo(0, sayfa);
  }

  var sira = 0;                                    // hızlı tıklamada geç gelen eski cevap yenisini ezmesin
  async function baslat() {
    var benim = ++sira;
    temizle(govde); govde.appendChild(el("p", "bilgi", "Yükleniyor…"));
    var s = await sb.auth.getSession();
    if (benim !== sira) return;
    var oturum = s.data.session;
    temizle(oturumAlani);
    if (!oturum) { giris(); return; }
    oturumAlani.appendChild(el("span", null, oturum.user.email || ""));
    var cik = el("button", null, "Çıkış");
    cik.addEventListener("click", async function () { await sb.auth.signOut(); baslat(); });
    oturumAlani.appendChild(cik);
    var no = hashKisi();
    var ortak = [sb.from("yonetici_cihazlari").select("kisi,ad"),
      sb.from("profiller").select("kullanici_adi").eq("id", oturum.user.id).maybeSingle()];
    var cevap = await Promise.all(ortak.concat(no ? [sb.rpc("ziyaret_kisi", { p_kisi: no })]
      : [sb.rpc("ziyaret_ozet", { p_gun: gun }), sb.rpc("ziyaret_kisiler", { p_gun: gun, p_sinir: KISI_SINIR })]));
    if (benim !== sira) return;
    cihazlariAl(cevap.shift());
    var pr = cevap.shift(); benimKullanici = pr.data ? pr.data.kullanici_adi : null;
    var r = cevap[0];
    if (r.error) {
      temizle(govde);
      var yetki = /yalnız yönetici/i.test(r.error.message || "");
      govde.appendChild(el("p", "hata", yetki
        ? "Bu hesap yönetici değil. Yetki, Supabase'te profiller.rol = 'yonetici' ile verilir."
        : "Veri alınamadı: " + rpcHata(r.error)));
      return;
    }
    if (no) { kisiKarti(r.data || {}); window.scrollTo(0, 0); return; }
    var k = cevap[1];
    ciz(r.data || {}, k.error ? { hata: rpcHata(k.error) } : { satirlar: k.data });
  }

  if (!AYAR.url || !AYAR.anonAnahtar || !window.supabase) {
    govde.textContent = "Bağlantı kurulamadı (Supabase kütüphanesi yüklenemedi).";
    return;
  }
  sb = window.supabase.createClient(AYAR.url, AYAR.anonAnahtar, {
    auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false }
  });
  window.addEventListener("hashchange", baslat);
  baslat();
})();
