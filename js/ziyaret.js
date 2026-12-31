// ============================================================================
// ZİYARETÇİ GÜNLÜĞÜ — toplama istemcisi (24 Kasım 2026; karar: denetim/YONETIM-KARAR-1124.md)
//
// NE YAPAR: izin veren ziyaretçinin kaba kullanımını (açılış, bakılan madde, oynat,
// uçuş kipi, dil, cihaz türü, sitede kalma süresi; 11 Aralık 2026'dan beri tarayıcı ve işletim
// sistemi adı, haritada tıklanan devlet/şehir, basılan düğmenin kimliği, gelinen sitenin alan adı, sonuç
// vermeyen arama, sayfa hatası; 31 Aralık 2026'dan beri ekran boyutu sınıfı ve sunucuda çıkarılan yaklaşık il) rastgele bir takma numarayla
// Supabase `ziyaret_kaydet()` işlevine toplu gönderir (supabase/gunluk_g1.sql).
//
// NE YAPMAZ: IP, ad, e-posta, telefon, makine adı, parmak izi, ilçe, semt ya da kesin konum, tıklama koordinatı,
// telefon modeli, düğme YAZISI (üye adı taşıyabilir), gelinen sayfanın tam adresi, SONUÇ VEREN arama toplamaz.
// Ülkeyi SUNUCU ön kapısı verir (ham IP okunmaz); yoksa saat-dilimi tahmini (ZIYARETCI.ulke).
// Türkiye'de yaklaşık ili de sunucu bağlantı anında çıkarır, bulamazsa boş bırakır; konum izni İSTENMEZ, tarayıcı il göndermez.
//
// İZİN: ilk açılışta Kabul / Reddet. Reddeden, ya da tarayıcısı "İzleme" (DNT) diyen
// ziyaretçi için HİÇBİR ŞEY kaydedilmez, numara bile üretilmez. Tercih localStorage "ka_cerez".
// Onay SÜRÜMLÜDÜR ("ka_cerez_surum"): kapsam genişleyince IZIN_SURUM artar, eski "Kabul" geçersiz olur ve
// yeniden sorulur; cevap gelene kadar kayıt YOKTUR. "Reddet" diyene yeniden sorulmaz.
//
// app.js'e DOKUNMAZ: DOM'u dışarıdan dinler (#ob-baslik madde başlığı, #btn-oynat,
// localStorage "ucusKip", <html lang>). Geç yüklenir (defer + boşta kalınca), açılışı yavaşlatmaz.
//
// GERİ ALMA: ?cerez=sifirla  → tercihi ve numarayı siler, bildirimi yeniden gösterir
//            ?verilerimi_sil=1 → sunucudaki kayıtlarını (numara + giriş yaptıysa hesap) siler
// ============================================================================
(function () {
  "use strict";
  var AYAR = window.FORUM_AYAR || {};             // forum/ayar.js: aynı Supabase projesi, anon anahtar
  if (!AYAR.url || !AYAR.anonAnahtar) return;     // bağlantı yoksa sessizce çık
  var UA = navigator.userAgent || "";
  if (navigator.webdriver || /bot|crawl|spider|slurp|headless|lighthouse|preview/i.test(UA)) return;

  var LS = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
    del: function (k) { try { localStorage.removeItem(k); } catch (e) {} }
  };
  var SS = {
    get: function (k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} }
  };
  var T = function (s) { try { return window.Ceviri && window.Ceviri.t ? window.Ceviri.t(s) : s; } catch (e) { return s; } };

  function rastgele(n) {
    var abc = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789", s = "", i;
    try {
      var a = new Uint8Array(n); crypto.getRandomValues(a);
      for (i = 0; i < n; i++) s += abc.charAt(a[i] % abc.length);
    } catch (e) { for (i = 0; i < n; i++) s += abc.charAt(Math.floor(Math.random() * abc.length)); }
    return s;
  }

  // Giriş yapmış üyenin erişim anahtarı (süresi dolmamışsa); yoksa anon anahtar. Süresi dolmuş
  // anahtar PostgREST'te 401 verip TÜM toplu gönderimi kaybettirir — bu yüzden süre denetlenir.
  function yetkiAnahtari() {
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (/^sb-.*-auth-token$/.test(k)) {
          var o = JSON.parse(localStorage.getItem(k) || "null") || {};
          var s = o.currentSession || o;
          if (s && s.access_token && (!s.expires_at || s.expires_at > Date.now() / 1000 + 60)) return s.access_token;
        }
      }
    } catch (e) {}
    return AYAR.anonAnahtar;
  }

  function rpc(ad, govde, canli) {
    return fetch(AYAR.url + "/rest/v1/rpc/" + ad, {
      method: "POST", keepalive: !!canli, mode: "cors", credentials: "omit",
      headers: { "Content-Type": "application/json", "apikey": AYAR.anonAnahtar, "Authorization": "Bearer " + yetkiAnahtari() },
      body: JSON.stringify(govde)
    });
  }

  function cihazTuru() {
    var w = Math.min(screen.width || 0, screen.height || 0) || window.innerWidth;
    var dokunmatik = false;
    try { dokunmatik = window.matchMedia("(pointer:coarse)").matches; } catch (e) {}
    if (dokunmatik && w < 600) return "telefon";
    if (dokunmatik && w < 1100) return "tablet";
    return "masaustu";
  }
  // Yalnız ad; sürüm ve model alınmaz (parmak izine yaklaşmasın).
  function tarayiciAdi() {
    if (/Edg(e|A|iOS)?\//.test(UA)) return "edge";
    if (/OPR\/|OPiOS|OPT\//.test(UA)) return "opera";
    if (/SamsungBrowser/.test(UA)) return "samsung";
    if (/Firefox\/|FxiOS/.test(UA)) return "firefox";
    if (/Chrome\/|CriOS|Chromium/.test(UA)) return "chrome";
    if (/Safari\//.test(UA)) return "safari";
    return "diger";
  }
  function isletimAdi() {
    if (/iPhone|iPad|iPod/.test(UA) || (/Macintosh/.test(UA) && navigator.maxTouchPoints > 1)) return "ios";
    if (/Android/.test(UA)) return "android";
    if (/Windows/.test(UA)) return "windows";
    if (/Macintosh|Mac OS X/.test(UA)) return "macos";
    if (/CrOS/.test(UA)) return "chromeos";
    if (/Linux/.test(UA)) return "linux";
    return "diger";
  }
  // Yalnız sınıf; tam ölçü alınmaz. Sunucu bu alanı "4. sürüm izni var" işareti olarak da okur (gunluk_g1.sql).
  function ekranSinifi() {
    var w = screen.width || window.innerWidth;
    return w < 768 ? "dar" : w < 1440 ? "orta" : "genis";
  }
  function dilKodu() {
    var d = (LS.get("dil") || document.documentElement.lang || "tr").toLowerCase();
    return /^[a-z]{2,8}(-[a-z0-9]{2,8})?$/.test(d) ? d : "tr";
  }

  // ─── Özel istekler (geri alma) ───────────────────────────────────────────
  var q = "";
  try { q = location.search; } catch (e) {}
  var kisiNo = LS.get("ka_kisi");
  if (/[?&]verilerimi_sil=1/.test(q)) {
    var f = rpc("ziyaret_sil", { p_kisi: kisiNo || null });
    LS.del("ka_cerez");                             // toplama hemen durur
    f.then(function (r) {
      // fetch 401/500'de reddetmez. Numara yalnız silme başarılıysa bırakılır; yoksa yeniden denenemezdi.
      if (!r || !r.ok) throw new Error("silme " + (r && r.status));
      LS.del("ka_kisi");
      try { alert(T("Kayıtlarınız silindi.")); } catch (e) {}
    }).catch(function () {
      try { alert(T("Silme isteği gönderilemedi, sonra yeniden deneyin.")); } catch (e) {}
    });
    return;
  }
  // Tercihi sıfırlar ama numarayı TUTAR: önceki kayıtlar sunucuda duruyor; ziyaretçi bildirimde "Reddet" derse
  // (rızayı geri alma) o numaranın kayıtları silinir. Numara burada silinseydi eski kayıtlar sahipsiz kalırdı.
  if (/[?&]cerez=sifirla/.test(q)) { LS.del("ka_cerez"); }

  // ─── İzin ────────────────────────────────────────────────────────────────
  var IZIN_SURUM = "4";                            // 2 = tarayıcı, işletim sistemi, tıklama · 3 = geliş kaynağı, boş arama, hata (11 Aralık 2026) · 4 = yaklaşık il, ekran sınıfı (31 Aralık 2026)
  var izin = LS.get("ka_cerez");                  // "evet" | "hayir" | null (sorulmadı)
  if (izin === "evet" && LS.get("ka_cerez_surum") !== IZIN_SURUM) izin = null;   // dar kapsamlı eski onay: yeniden sor
  var dnt = navigator.doNotTrack === "1" || window.doNotTrack === "1";
  if (dnt && izin !== "evet") return;             // tarayıcı "izleme" diyorsa sorma, kaydetme
  if (izin === "hayir") return;

  // ─── Toplama ─────────────────────────────────────────────────────────────
  var kuyruk = [];
  var oturum = SS.get("ka_oturum");
  if (!oturum) { oturum = rastgele(12); SS.set("ka_oturum", oturum); }
  var gorunurBas = document.visibilityState === "visible" ? Date.now() : 0;
  var gorunurMs = 0;
  var sonMadde = "";
  var sonUcus = null;
  var ana = !/\/(forum|yonetim|gizlilik)\//.test(location.pathname);

  function ekle(o, a, n) {
    var k = { o: o };
    if (a != null && a !== "") k.a = String(a).slice(0, 300);
    if (n != null) k.n = Math.max(0, Math.min(86400, Math.round(n)));
    kuyruk.push(k);
    if (kuyruk.length >= 12) gonder(false);
  }

  function gonder(canli) {
    if (!kisiNo || !kuyruk.length) return;
    var parti = kuyruk.splice(0, 50);
    var zy = window.ZIYARETCI || {};
    var govde = {
      p_kisi: kisiNo, p_oturum: oturum, p_olaylar: parti,
      p_cihaz: cihazTuru(), p_dil: dilKodu(), p_ulke_ipucu: zy.ulke || null,
      p_tarayici: tarayiciAdi(), p_isletim: isletimAdi(), p_ekran: ekranSinifi()
    };
    rpc("ziyaret_kaydet", govde, canli).then(function (r) {
      // Veritabanı henüz eski şemadaysa (404: bu değişkenlerle işlev yok) kayıt kaybolmasın: eski biçimle bir kez daha.
      if (r && r.status === 404) { delete govde.p_ekran; return rpc("ziyaret_kaydet", govde, canli); }
    }).catch(function () { /* sessiz: sayaç siteyi hiçbir zaman bozmaz */ });
  }

  function kalmaYaz() {
    var simdi = Date.now();
    // Sekme gizliyken sayaç durur: yoksa gizli geçen süre sonraki pagehide'da "kalma" sayılırdı.
    if (gorunurBas) { gorunurMs += simdi - gorunurBas; gorunurBas = document.visibilityState === "hidden" ? 0 : simdi; }
    var sn = Math.round(gorunurMs / 1000);
    gorunurMs = 0;
    if (sn > 0) ekle("kalma", null, sn);
  }

  function ucusKipi() { return (LS.get("ucusKip") || "").slice(0, 20); }
  function ucusKontrol() {
    var u = ucusKipi();
    if (u && u !== sonUcus) { sonUcus = u; ekle("ucus", u); }
  }

  // ─── Tıklama (11 Aralık 2026) ────────────────────────────────────────────
  // Harita: tıklanan yerin o an çizili SAHİBİ ve 18 pikselden yakın görünen ŞEHİR adı. Koordinat gönderilmez.
  // Düğme: yalnız kimliği (id) ya da sınıfı; YAZISI gönderilmez ("@kullanıcı" gibi kişisel metin taşıyabilir).
  var TIK_SINIR = 300, tikSayisi = 0, sonTik = "", sonTikZamani = 0;
  function tikEkle(a) {
    var simdi = Date.now();
    if (tikSayisi >= TIK_SINIR || (a === sonTik && simdi - sonTikZamani < 700)) return;   // çift tıklama tek sayılır
    tikSayisi++; sonTik = a; sonTikZamani = simdi;
    ekle("tik", a);
  }
  function temizAd(s) { return String(s || "").replace(/[|\s]+/g, " ").trim().slice(0, 80); }
  function devletAdi(id) {
    if (!id) return "";
    if (id === "OSM-TABI") return id;                 // ülke künyesi değil; okunur adını panel yazar
    var l = window.DEVLETLER || [];
    for (var i = 0; i < l.length; i++) if (l[i].id === id) return l[i].ad_tr || l[i].ad;
    return id;
  }
  function haritaTik(ev) {
    try {
      var h = window.harita, id = "", yer = "", enYakin = 18;
      var et = ev.originalEvent && ev.originalEvent.target;
      if (et && et.closest && et.closest(".devlet-etiket")) id = et.closest(".devlet-etiket").dataset.devletId || "";
      if (!id) {
        var fs = h.queryRenderedFeatures(ev.point, { layers: ["osmanli-dolgu", "vassal-dolgu", "devlet-dolgu"].filter(function (k) { return h.getLayer(k); }) });
        if (fs.length) id = fs[0].layer.id === "osmanli-dolgu" ? "OSMANLI" : fs[0].layer.id === "vassal-dolgu" ? "OSM-TABI" : (fs[0].properties && fs[0].properties.id) || "";
      }
      (window.sehirler || []).forEach(function (s) {
        if (!s.ekli || !s.s) return;
        var p = h.project([s.s.lon, s.s.lat]), u = Math.hypot(p.x - ev.point.x, p.y - ev.point.y);
        if (u < enYakin) { enYakin = u; yer = s.s.ad; }
      });
      tikEkle(["harita", temizAd(devletAdi(id)), temizAd(yer)].join("|"));
    } catch (e) { /* sayaç haritayı hiçbir zaman bozmaz */ }
  }
  function dugmeTik(hedef) {
    var d = hedef && hedef.closest && hedef.closest("button, a, summary, select, [role=button], input[type=checkbox], input[type=radio]");
    if (!d || d.closest("#ka-cerez, .maplibregl-canvas-container") || d.id === "btn-oynat") return;   // harita işareti haritaTik'te, oynat ayrı olayda
    var ad = d.id || (d.classList && d.classList[0]) || d.tagName.toLowerCase();
    ad = ad.replace(/[^A-Za-z0-9_-]/g, "").replace(/[0-9]{3,}/g, "").slice(0, 60);
    if (ad) tikEkle("dugme|" + ad);
  }

  // ─── Geliş kaynağı (3. aşama) ────────────────────────────────────────────
  // Yalnız ALAN ADI ("google.com"); tam adres ve arama sözü gönderilmez. Sekme başına bir kez.
  // Paylaşılan bağlantıya ?utm_source=okul eklenirse "etiket:okul" yazılır (WhatsApp gibi uygulamalar kaynak bildirmez).
  function kaynakYaz() {
    if (SS.get("ka_kaynak")) return;
    SS.set("ka_kaynak", "1");
    var u = (/[?&]utm_source=([A-Za-z0-9_.-]{1,40})/.exec(q) || [])[1];
    if (u) { ekle("kaynak", "etiket:" + u.toLowerCase()); return; }
    var ev = "";
    try { ev = document.referrer ? new URL(document.referrer).hostname.toLowerCase().replace(/^www\./, "") : ""; } catch (e) {}
    if (!ev) { ekle("kaynak", "dogrudan"); return; }
    if (ev === location.hostname.replace(/^www\./, "") || ev === "kronoatlas.com" || ev === "emrelic.github.io") return;   // kendi sayfamız
    ekle("kaynak", ev.slice(0, 100));
  }

  // ─── Sonuç vermeyen arama ────────────────────────────────────────────────
  // Kutuların "sonuç yok" hâli DOM'dan okunur. Sonuç VEREN arama kaydedilmez. Yazma bitsin diye 1,5 sn beklenir.
  var ARAMA_KUTU = [
    ["#yer-ara-giris", "yer", "#yer-ara-liste", ".ya-yok"],
    ["#kr-ara", "kronoloji", "#kr-ara-sonuc.bos"],
    ["#devlet-secici-ara", "devlet", "#devlet-secici-liste", ".dss-bulunamadi"],
    [".kci-ara", "kaynakca", ".kci-liste", ".kci-yok"]
  ];
  var aramaGoruldu = {}, aramaSayisi = 0, aramaZaman = null;
  function aramaEkle(kutu, metin) {
    metin = String(metin || "").replace(/[|\s]+/g, " ").trim().slice(0, 60);
    // E-posta ve telefon/kimlik numarasına benzeyen metin hiç gönderilmez
    if (metin.length < 2 || /@/.test(metin) || /\d{7,}/.test(metin.replace(/[\s().+-]/g, ""))) return;
    var a = kutu + "|" + metin.toLocaleLowerCase("tr");
    if (aramaGoruldu[a] || aramaSayisi >= 50) return;
    aramaGoruldu[a] = 1; aramaSayisi++;
    ekle("bosarama", a);
  }
  function aramaBak(g) {
    for (var i = 0; i < ARAMA_KUTU.length; i++) {
      var k = ARAMA_KUTU[i];
      if (!g.matches(k[0])) continue;
      var yer = document.querySelector(k[2]);
      if (yer && (!k[3] || yer.querySelector(k[3]))) aramaEkle(k[1], g.value);
      return;
    }
  }
  function aramaKur() {
    document.addEventListener("input", function (ev) {
      var g = ev.target;
      if (!g || !g.matches || !g.matches(ARAMA_KUTU.map(function (k) { return k[0]; }).join(","))) return;
      clearTimeout(aramaZaman);
      aramaZaman = setTimeout(function () { aramaBak(g); }, 1500);
    }, true);
    // Enter: beklemeden bak. Anlaşılmayan tarih ayrı kutudur ve ancak Enter'dan sonra belli olur.
    document.addEventListener("keydown", function (ev) {
      var g = ev.target;
      if (ev.key !== "Enter" || !g || !g.matches) return;
      var v = g.value, tarih = g.id === "tarihe-git-giris" || (g.id === "yer-ara-giris" && window.ATLAS_TELEFON && /\d/.test(v));
      if (tarih) {
        clearTimeout(aramaZaman);
        setTimeout(function () { if (document.querySelector("#tarihe-git-durum.tarihe-git-uyari")) aramaEkle("tarih", v); }, 1500);
      } else if (g.matches("#yer-ara-giris")) { clearTimeout(aramaZaman); aramaBak(g); }
    }, true);
  }

  // ─── Sayfa hatası ────────────────────────────────────────────────────────
  // Yalnız kendi dosyalarımızın hatası: kısa ileti + dosya adı + satır. Adresler ve e-postalar iletiden silinir.
  var hataGoruldu = {}, hataSayisi = 0;
  function hataEkle(ileti, dosya, satir) {
    ileti = String(ileti || "").replace(/\S+@\S+/g, "…").replace(/\b[a-z-]+:\/\/\S+/gi, "…").replace(/\s+/g, " ").trim().slice(0, 160);
    if (!ileti || /^Script error\.?$/i.test(ileti)) return;
    var ad = "";
    if (dosya) {
      try { var u = new URL(dosya, location.href); if (u.origin !== location.origin) return; ad = u.pathname.split("/").slice(-2).join("/"); } catch (e) { return; }
    }
    var a = ileti + (ad ? " @ " + ad + (satir ? ":" + satir : "") : "");
    if (hataGoruldu[a] || hataSayisi >= 10) return;
    hataGoruldu[a] = 1; hataSayisi++;
    ekle("hata", a);
  }
  function hataKur() {
    window.addEventListener("error", function (ev) {
      var h = ev.target;
      if (h && h !== window && h.tagName) {          // dosya yüklenemedi (betik ya da stil)
        if (h.tagName === "SCRIPT" || h.tagName === "LINK") hataEkle("yuklenemedi", h.src || h.href);
        return;
      }
      if (ev.filename) hataEkle(ev.message, ev.filename, ev.lineno);
    }, true);
    window.addEventListener("unhandledrejection", function (ev) {
      var r = ev.reason, yer = /((?:https?:\/\/)[^\s()]+?):(\d+):\d+/.exec((r && r.stack) || "");
      if (r && r.name === "AbortError") return;      // yarıda bırakılan indirme: hata değil
      hataEkle((r && (r.message || r.name)) || r, yer && yer[1], yer && yer[2]);
    });
  }

  var baslatZamani = 0;
  function baslat() {
    baslatZamani = Date.now();
    if (!kisiNo) {
      kisiNo = rastgele(24);
      LS.set("ka_kisi", kisiNo);
    }
    hataKur();
    kaynakYaz();
    if (ana) {
      ekle("acilis");
      aramaKur();
      ucusKontrol();
      var son = LS.get("ka_son_dil"), d = dilKodu();
      if (son !== d) { LS.set("ka_son_dil", d); ekle("dil", d); }
    } else {
      ekle("sayfa", location.pathname.replace(/[^A-Za-z0-9_\-\/.]/g, "").slice(0, 100));
    }

    // Bakılan madde: kart başlığı değişince (app.js'e dokunmadan)
    var bas = document.getElementById("ob-baslik");
    if (bas && window.MutationObserver) {
      new MutationObserver(function () {
        var m = (bas.textContent || "").trim().slice(0, 120);
        if (!m || m === sonMadde) return;
        sonMadde = m;
        // Oynatma sürerken kart KENDİLİĞİNDEN değişir (app.js oynatDurdur: düğme ⏸) — ziyaretçinin
        // seçimi değildir, sayılmaz. Yalnız "oynat" tıklaması ayrıca kaydedilir.
        var ds = document.querySelector("#btn-oynat .dg-simge");
        if (ds && ds.textContent.indexOf("⏸") === 0) return;      // simgenin ardında görünmez işaret olabilir
        // Açılışta uygulama kendi açılış maddesini açar (js/acilis.js, ülkeye göre) — ziyaretçi seçmedi
        if (Date.now() - baslatZamani < 8000) return;
        var tar = document.getElementById("ob-tarih");
        var t = tar ? (tar.textContent || "").trim().slice(0, 40) : "";
        ekle("madde", t ? m + " · " + t : m);
      }).observe(bas, { childList: true, characterData: true, subtree: true });
    }
    if (ana && window.harita && window.harita.on) window.harita.on("click", haritaTik);
    // Oynat düğmesi
    document.addEventListener("click", function (ev) {
      dugmeTik(ev.target);
      var t = ev.target && ev.target.closest ? ev.target.closest("#btn-oynat") : null;
      if (t) ekle("oynat");
      else if (ev.target && ev.target.closest && ev.target.closest("#ucus-panel, #btn-ucus-ayar, #btn-ucus-genel, .ucus-secenek")) {
        setTimeout(ucusKontrol, 800);
      }
    }, true);

    document.addEventListener("visibilitychange", function () {
      if (document.visibilityState === "hidden") {
        kalmaYaz(); ucusKontrol(); gonder(true);
      } else { gorunurBas = Date.now(); }
    });
    window.addEventListener("pagehide", function () { kalmaYaz(); gonder(true); });
    setInterval(function () { if (document.visibilityState === "visible") { kalmaYaz(); ucusKontrol(); gonder(false); } }, 60000);
    gonder(false);
  }

  // ─── Bildirim (Kabul / Reddet) ───────────────────────────────────────────
  // TEK PENCERE (Emre, 25 Kasım 2026): açılışta "tam ekran?" sorusu da sorulacaksa (js/app.js
  // `tamEkranSor`) bildirim o pencerede sorunun ALTINDA durur; sorulmayacaksa (telefon, iPhone,
  // "Bir daha sorma") ya da soru cevaplanıp bildirim cevapsız kaldıysa ekranın altında tek başına.
  // Öğe TEKTİR, yalnız yeri değişir. Biçim: css/style.css `#ka-cerez`.
  var riza = null;
  var rizaBitti = false;                           // Kabul ya da Reddet'e basıldı
  function rizaOgesi() {
    if (riza) return riza;
    var kap = document.createElement("div");
    kap.id = "ka-cerez";
    kap.setAttribute("aria-label", T("İstatistik bildirimi"));
    var p = document.createElement("div");
    // Beş ayrı çeviri anahtarı (js/ceviri.js cümle cümle eşler; rakam "#" şablonudur)
    p.textContent = T("Siteyi geliştirmek için ziyaretleri kaydederiz: baktığınız madde, haritada tıkladığınız devlet ve şehir, bastığınız düğmeler, kalma süresi, dil, ülke, tarayıcı ve cihaz türü.") + " " +
      T("Tarayıcınıza yazılan rastgele bir numarayla yeniden geldiğinizi tanırız; giriş yaptıysanız kayıtlar hesabınıza bağlanır.") + " " +
      T("Hangi siteden geldiğinizi, sonuç vermeyen aramalarınızı ve sayfada oluşan hataları da kaydederiz.") + " " +
      T("Ekranınızın boyut sınıfını (dar, orta, geniş) ve Türkiye'den bağlanıyorsanız IP adresinizden o anda tahmin edilen ilinizi de kaydederiz.") + " " +
      T("IP adresiniz saklanmaz, veriler reklam için kullanılmaz. Kayıtlar 12 ay tutulur.");
    var a = document.createElement("a");
    a.href = "gizlilik/#istatistik"; a.textContent = " " + T("Ayrıntı");
    p.appendChild(a);
    var sat = document.createElement("div");
    sat.className = "ka-dugmeler";
    function dugme(ad, ana2, fn) {
      var b = document.createElement("button");
      b.type = "button"; b.textContent = T(ad);
      if (ana2) b.className = "ka-ana";
      b.addEventListener("click", fn);
      return b;
    }
    // Çeviri anahtarı "Kabul et": çıplak "Kabul" sözlüğe girerse aynı yazılan her metni (şehir adı) çevirirdi.
    var turkceMi = !(window.Ceviri && window.Ceviri.dil && window.Ceviri.dil !== "tr");
    sat.appendChild(dugme("Reddet", false, function () {
      // Rıza geri alma: bu numaraya ait sunucu kayıtları da silinir (varsa), sonra numara bırakılır.
      var k = LS.get("ka_kisi");
      // Numara yalnız silme BAŞARILIYSA bırakılır (fetch 401/500'de reddetmez → r.ok bakılır);
      // başarısızsa numara kalır ki sonraki ?verilerimi_sil=1 / Reddet yeniden deneyebilsin.
      if (k) {
        try {
          rpc("ziyaret_sil", { p_kisi: k }, true).then(function (r) {
            if (r && r.ok && LS.get("ka_kisi") === k) LS.del("ka_kisi");
          }).catch(function () {});
        } catch (e) {}
      } else { LS.del("ka_kisi"); }
      LS.set("ka_cerez", "hayir"); kisiNo = null; rizaBitti = true; kap.remove();
    }));
    sat.appendChild(dugme(turkceMi ? "Kabul" : "Kabul et", true, function () { LS.set("ka_cerez", "evet"); LS.set("ka_cerez_surum", IZIN_SURUM); rizaBitti = true; kap.remove(); baslat(); }));
    kap.appendChild(p); kap.appendChild(sat);
    riza = kap;
    return kap;
  }
  function pencereye(kutu) {
    if (rizaBitti || !kutu) return;
    var el = rizaOgesi();
    el.setAttribute("role", "group");
    kutu.appendChild(el);
  }
  function tekBasina() {
    if (rizaBitti) return;
    var el = rizaOgesi();
    el.setAttribute("role", "dialog");
    document.body.appendChild(el);
  }

  function ilk() {
    if (izin === "evet") { baslat(); return; }
    if (rizaBitti || (riza && riza.isConnected)) return;          // pencerede zaten gösterildi
    var kutu = document.querySelector("#tamekran-soru .tamekran-kutu");
    if (kutu) { pencereye(kutu); return; }
    var bekliyor = false;
    try { bekliyor = !!(window.tamEkranSoruBekliyor && window.tamEkranSoruBekliyor()); } catch (e) {}
    if (!bekliyor) { tekBasina(); return; }
    // Soru harita hazır olunca açılacak ve bildirimi içine alacak. Harita hiç hazır olmazsa
    // (WebGL yok, ağ) bildirim yine görünsün; pencere sonradan açılırsa öğe içine taşınır.
    // Süre uzun: yavaş bağlantıda ilk yükleme 15 sn'yi geçiyor; erken dolarsa bildirim önce ayrı görünür.
    setTimeout(function () { if (!(riza && riza.isConnected)) tekBasina(); }, 60000);
  }
  if (izin !== "evet") {
    window.KA_RIZA = {                             // js/app.js `tamEkranSor` çağırır
      pencereye: pencereye,
      // Pencere kapanırken: bildirim hâlâ cevapsızsa kaybolmaz, ekranın altına geçer.
      pencereden: function (pencere) { if (riza && pencere.contains(riza)) tekBasina(); }
    };
  }
  function bosta() {
    if (window.requestIdleCallback) window.requestIdleCallback(ilk, { timeout: 4000 });
    else setTimeout(ilk, 1500);
  }
  if (document.readyState === "complete") bosta();
  else window.addEventListener("load", bosta);

  window.KA_ZIYARET = {
    // konsoldan ya da gizlilik sayfasından: sunucudaki kayıtları sil
    sil: function () { return rpc("ziyaret_sil", { p_kisi: LS.get("ka_kisi") || null }); },
    tercih: function () { return LS.get("ka_cerez"); }
  };
})();
