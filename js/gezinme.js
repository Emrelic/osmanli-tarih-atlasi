// ═══════════════════════════════════════════════════════════════════════════
// GEZİNME — "tarihe git" + "şehre git" birlikte (GEZINME-TARIH-SEHIR-1201)
// Emre, 1 Aralık 2026. Kurallar: denetim/GEZINME-TARIH-SEHIR-1201/KURALLAR.md
//
// Harita üç şey üzerinde döner: ① seçili devlet kronolojisi ② tarih ③ odak şehir.
//   • yalnız tarih  → seçili kronolojide en yakın maddeye (js/app.js calistir; BURASI karışmaz)
//                      … ama seçili devletin kronolojisi o tarihte YOKSA pencere açılır (A/B/C).
//   • yalnız şehir  → kamera şehre, tarih ve kronoloji kalır (js/app.js yerAraKur; değişmedi).
//   • ikisi birden  → şehrin o tarihteki hâline uç; şehrin o tarihteki sahibi seçili kronolojiden
//                      farklıysa "kronoloji odağını değiştireyim mi?" diye sor.
// Bu dosya js/app.js'ten SONRA yüklenir; app.js'e yalnız dört küçük kanca (hook) bağlıdır:
//   ODAK_DURUM · TARIHE_GIT_CALISTIR · GEZINME.tarihGit / sehirSecildi / listeGunu / tekKutu.
// Kanca yoksa / bu dosya yüklenmezse site bugünkü gibi çalışır.
// Sahip = atlasın kendi şehir verisi (SUZGEC.sahipAnahtari); boşsa "ölçülmedi" denir, uydurulmaz.
// Dize kuralı: pencere metinleri SABİT Türkçe metin düğümleridir (js/ceviri.js DOM sözlüğü çevirir);
// devlet/şehir/tarih ayrı düğümde durur — cümle içine yapıştırılmaz.
// ═══════════════════════════════════════════════════════════════════════════
(function () {
  "use strict";
  var OSM_SONU = "1923-10-29";   // ODAK-DUSUR-1211: Osmanlı odağı bu günden sonra düşer (cumhuriyet ilanı; dialog yolu bunu KULLANMAZ)
  var DUSUR_BOLGE = "avrupa-yakindogu";   // data/bolge_etiket_tanim.js — "Avrupa ve Yakın Doğu"
  var OSM_BASI = "1281-01-01";   // atlasın Osmanlı çekirdeğinin başı (VERI_UFKU[0]); künyede f/t yok
  var G = window.GEZINME = { son: "", yerSon: "", atla: false, geri: null };

  function el(id) { return document.getElementById(id); }
  function secili() {
    try { if (window.ODAK_DURUM) return window.ODAK_DURUM(); } catch (e) { /* aşağıdaki varsayılan */ }
    return { odak: "osmanli", ek: [] };
  }
  function kunye(id) {
    var D = window.DEVLETLER || [];
    for (var i = 0; i < D.length; i++) if (D[i].id === id) return D[i];
    return null;
  }
  function gunDene(s) { try { var g = gunIdx(s); return isFinite(g) ? g : null; } catch (e) { return null; } }
  function ad(id) { return id === "osmanli" ? "Osmanlı" : (typeof devletAdi === "function" ? devletAdi(id) : id); }

  // ---- Devlet kronolojisi o tarihte var mı? -------------------------------
  // Osmanlı: 1281-01-01 öncesi YOK (Emre). Öteki devlet: künye f/t ile kronolojisinin ilk/son maddesinden
  // GENİŞ olanı (künye dar, kronoloji geniş olabilir — meşru maddeye pencere açılmasın).
  var _aralik = {};
  function aralik(id) {
    if (_aralik[id] !== undefined) return _aralik[id];
    var a = null;
    if (id === "osmanli") a = { f: gunDene(OSM_BASI), fs: OSM_BASI, t: null, ts: null };
    else {
      var k = kunye(id);
      if (k && k.f) {
        var f = gunDene(k.f), t = k.t ? gunDene(k.t) : null, ilk = Infinity, son = -Infinity;
        (k.kronoloji || []).forEach(function (m) {
          var g = gunDene(m.t); if (g == null) return;
          if (g < ilk) ilk = g; if (g > son) son = g;
        });
        if (f != null) {
          a = { f: Math.min(f, ilk), fs: k.f, t: t == null ? null : Math.max(t, son), ts: k.t || null };
          if (ilk < f) a.fs = null;    // kronoloji künyeden önce başlıyor: başlangıç tarihi künyeden okunmaz
          if (a.t != null && son > t) a.ts = null;
        }
      }
    }
    _aralik[id] = a;
    return a;
  }
  function disinda(id, gi) {
    var a = aralik(id);
    if (!a || a.f == null) return null;
    if (gi < a.f) return "once";
    if (a.t != null && gi > a.t) return "sonra";
    return null;
  }

  // ---- ODAK-DUSUR-1211 (Emre, 11 Aralık 2026) ---------------------------------
  // Odaktaki devlet (Osmanlı dâhil) seçilen tarihte VAR DEĞİLSE odak ondan düşer: tarih seçilene gider,
  // kronoloji devletsiz (bölge) kipe, kamera "Avrupa ve Yakın Doğu" kutusuna alınır. Tarih içindeyse HİÇBİR şey değişmez.
  // Aralık: künye f/t (kronolojisiyle genişletilmiş, aralik()); Osmanlı için 1281-01-01 ... OSM_SONU.
  function dusmeli(gi) {
    var s = secili();
    if (s.bolge || !s.odak) return null;                 // zaten bölge kipinde
    var a = aralik(s.odak);
    if (!a || a.f == null) return null;
    var t = s.odak === "osmanli" ? gunDene(OSM_SONU) : a.t;
    if (gi < a.f) return { yon: "once", odak: s.odak };
    if (t != null && gi > t) return { yon: "sonra", odak: s.odak };
    return null;
  }
  var _dusuyor = false;
  function dus(gi) {
    var d = dusmeli(gi);
    if (!d || _dusuyor || !window.ODAK_BOLGEYE_DUSUR) return false;
    _dusuyor = true;
    try {
      if (!window.ODAK_BOLGEYE_DUSUR(DUSUR_BOLGE, G.atla)) return false;
      durumYaz("ℹ️ " + ad(d.odak) + (d.yon === "once" ? " bu tarihte henüz yok" : " bu tarihte artık yok") +
        " — odak kaldırıldı, Avrupa ve Yakın Doğu bölgesi gösteriliyor.", false);
      return true;
    } finally { _dusuyor = false; }
  }
  // js/app.js tarihAyarla kancası: her zaman hareketinde (kaydırıcı, oynat, tarihe git, madde atlama).
  G.zamanKontrol = function (gi) { try { dus(gi); } catch (e) { console.warn("Atlas: ODAK-DUSUR", e); } };

  // ---- Kutular -------------------------------------------------------------
  function tarihKutusu() { return el("tarihe-git-giris"); }
  function yerKutusu() { return el("yer-ara-giris"); }
  // Yazılmış, henüz uygulanmamış TARİH (gün indeksi) ya da null.
  function yazilanGun() {
    var g = tarihKutusu(); if (!g) return null;
    var v = g.value.trim();
    if (!v || v === G.son) return null;
    var r = tarihMetniAyristir(v);
    if (r.hata) return null;
    return Math.max(BASLANGIC, Math.min(BITIS, r.gi));
  }
  // Yazılmış, henüz uygulanmamış YER metni ("" ise yok).
  function yazilanYer() {
    var y = yerKutusu(); if (!y) return "";
    var v = y.value.trim();
    return v && v !== G.yerSon ? v : "";
  }
  G.listeGunu = function (varsayilan) {
    var g = yazilanGun();
    return g == null ? varsayilan : g;
  };
  function yerBul(metin, gi) {   // metne uyan ilk YER kaydı (devlet/ülke satırı değil)
    var b = yerAraBul(metin, gi);
    for (var i = 0; i < b.length; i++) if (b[i].e.tip === "yer") return b[i].e;
    return null;
  }
  function durumYaz(metin, uyari) {
    var d = el("tarihe-git-durum");
    if (!d) return;
    d.textContent = metin; d.title = metin;
    d.classList.toggle("tarihe-git-uyari", !!uyari);
  }

  // ---- Şehrin o günkü sahibi ----------------------------------------------
  // → { yok:true } ölçülemedi · { ayni:true } seçili kronolojiyle aynı · { id } farklı sahip
  function sahipCoz(m, gi) {
    var y = m && m.s && m.s._orij;
    if (!y || !window.SUZGEC || !SUZGEC.sahipAnahtari) return { yok: true };
    var key = SUZGEC.sahipAnahtari(y, _khGunStr(gi));
    if (!key) return { yok: true };
    var s = secili(), sec = [s.odak].concat(s.ek || []);
    var id;
    if (key === "osmanli") id = "osmanli";
    else if (key.indexOf("tabi:") === 0) {
      id = key.slice(5);
      if (sec.indexOf("osmanli") >= 0) return { ayni: true };   // Osmanlı'ya tâbi: soru yok
      if (!id) return { yok: true };
    } else if (key.indexOf("s:") === 0) id = key.slice(2);
    else return { yok: true };
    return sec.indexOf(id) >= 0 ? { ayni: true } : { id: id };
  }
  function kronolojiVar(id) {
    if (id === "osmanli") return true;
    var k = kunye(id);
    return !!(k && k.kronoloji && k.kronoloji.length);
  }

  // ---- Eylemler -------------------------------------------------------------
  function yakala() {
    try {
      var c = harita.getCenter();
      G.geri = { gi: suanki, odak: secili().odak, c: [c.lng, c.lat], z: harita.getZoom() };
      geriGoster();
    } catch (e) { G.geri = null; }
  }
  function sehreUc(m) {
    if (!m || !m.s) return;
    try {
      if (!sehirAktifKayit(m, suanki)) return;       // o günde haritada yoksa kamera oraya gitmez
      otoZoom = false;
      var bz = el("btn-zoom"); if (bz) bz.classList.add("pasif");
      dizindenUc(m.s.lat, m.s.lon);
    } catch (e) { console.warn("Atlas: GEZİNME şehre uçamadı", e); }
  }
  function eskiTarihGit(metin) {      // js/app.js calistir — kanca kapalı: bugünkü yol
    if (!window.TARIHE_GIT_CALISTIR) return "";
    G.atla = true;
    try { return window.TARIHE_GIT_CALISTIR(metin); } finally { G.atla = false; }
  }
  function sehirTarih(m, metin, gi) {
    var s = secili();
    var d = disinda(s.odak, gi);
    if (d) { pencereKronolojiYok(s.odak, d, gi, m, metin); return; }
    if (!sehirAktifKayit(m, gi)) { durumYaz("⚠️ Bu tarihte haritada böyle bir yer yok.", true); return; }
    yakala();
    eskiTarihGit(metin);
    sehreUc(m);
    var sh = sahipCoz(m, gi);
    if (sh.yok) durumYaz("ℹ️ Bu şehrin o tarihteki sahibi atlasta belirtilmemiş.", false);
    else if (sh.id) pencereSahip(m, metin, gi, sh.id);
  }

  // ---- Kancalar ---------------------------------------------------------------
  // js/app.js calistir: tarih çözüldükten sonra. true = bu dosya işi aldı.
  G.tarihGit = function (sonuc, hedefGi, giris) {
    var metin = giris.value.trim();
    G.son = metin;
    if (G.atla) return false;
    var yer = yazilanYer();
    if (yer) {
      var e = yerBul(yer, hedefGi);
      if (!e) { durumYaz("⚠️ Bu tarihte haritada böyle bir yer yok.", true); return true; }
      G.yerSon = yerKutusu().value.trim();
      sehirTarih(e.m, metin, hedefGi);
      return true;
    }
    if (dusmeli(hedefGi)) { tarihAyarla(hedefGi); G.son = metin; return true; }   // ODAK-DUSUR-1211: pencere yerine odak düşer
    var s = secili(), d = disinda(s.odak, hedefGi);
    if (d) { pencereKronolojiYok(s.odak, d, hedefGi, null, metin); return true; }
    return false;
  };
  // js/app.js yerAraKur git(e): listeden şehir seçildi. true = tarih de yazılıydı, bu dosya işi aldı.
  G.sehirSecildi = function (e) {
    var gi = yazilanGun();
    if (gi == null || e.tip !== "yer") return false;
    var metin = tarihKutusu().value.trim();
    G.son = metin; G.yerSon = e.ad;
    agirAdim(null, function () { sehirTarih(e.m, metin, gi); });
    return true;
  };
  // Telefon tek kutusu: "1500 Tebriz" / "Tebriz 1500" / "29 Mayıs 1453 Edirne". true = tarih+şehir olarak işlendi.
  G.tekKutu = function (metin) {
    var t = String(metin || "").trim().split(/\s+/), n = t.length, k, r;
    function gec(s) { var x = tarihMetniAyristir(s); return x.hata ? null : x; }
    var tarih = null, yer = null;
    for (k = n - 1; k >= 1 && !tarih; k--) {            // en uzun TARİH + YER
      if ((r = gec(t.slice(0, k).join(" ")))) { tarih = t.slice(0, k).join(" "); yer = t.slice(k).join(" "); }
    }
    for (k = 1; k <= n - 1 && !tarih; k++) {            // YER + TARİH
      if ((r = gec(t.slice(k).join(" ")))) { tarih = t.slice(k).join(" "); yer = t.slice(0, k).join(" "); }
    }
    if (!tarih || !yer) return false;
    var gi = Math.max(BASLANGIC, Math.min(BITIS, r.gi));
    var g = tarihKutusu(); if (g) g.value = tarih;
    G.son = tarih;
    var e = yerBul(yer, gi);
    if (!e) { durumYaz("⚠️ Bu tarihte haritada böyle bir yer yok.", true); return true; }
    agirAdim(null, function () { sehirTarih(e.m, tarih, gi); });
    return true;
  };

  // ---- Pencere ---------------------------------------------------------------
  var CSS = "" +
    "#gz-ortu{position:fixed;inset:0;z-index:10050;background:rgba(20,16,10,.55);display:flex;align-items:center;justify-content:center;padding:16px}" +
    "#gz-pen{background:var(--panel,#f7f1e3);color:var(--metin,#2b2313);border:2px solid var(--altin,#b8860b);border-radius:10px;max-width:460px;width:100%;max-height:92vh;overflow:auto;box-shadow:0 12px 40px rgba(0,0,0,.45);padding:16px 18px;font-size:14px;line-height:1.4}" +
    "#gz-pen h2{margin:0 0 10px;font-size:16px}" +
    "#gz-pen .gz-sat{display:flex;gap:8px;margin:2px 0}#gz-pen .gz-et{flex:0 0 150px;opacity:.7}#gz-pen .gz-de{font-weight:600}" +
    "#gz-pen .gz-soru{margin:12px 0 8px;font-weight:600}" +
    "#gz-pen button.gz-sec{display:block;width:100%;text-align:left;margin:6px 0;padding:9px 11px;border:1px solid var(--altin,#b8860b);border-radius:7px;background:#fff8e6;color:inherit;font:inherit;cursor:pointer}" +
    "#gz-pen button.gz-sec:hover:not([disabled]),#gz-pen button.gz-sec:focus-visible{background:#f3e2b0;outline:2px solid var(--altin,#b8860b)}" +
    "#gz-pen button.gz-sec[disabled]{opacity:.5;cursor:not-allowed}" +
    "#gz-pen .gz-ip{display:block;font-weight:400;font-size:12.5px;opacity:.78;margin-top:2px}" +
    "#gz-geri{position:fixed;left:50%;bottom:78px;transform:translateX(-50%);z-index:10040;background:var(--koyu,#1d1a16);color:#fff;border:1px solid var(--altin,#b8860b);border-radius:20px;padding:7px 16px;font:inherit;font-size:14px;cursor:pointer;box-shadow:0 4px 16px rgba(0,0,0,.4)}" +
    "#gz-geri[hidden]{display:none}";
  function stilKur() {
    if (el("gz-stil")) return;
    var s = document.createElement("style"); s.id = "gz-stil"; s.textContent = CSS;
    document.head.appendChild(s);
  }
  function yaz(tag, sinif, metin) {
    var e = document.createElement(tag);
    if (sinif) e.className = sinif;
    if (metin != null) e.textContent = metin;
    return e;
  }
  function satir(et, de) {
    var s = yaz("div", "gz-sat");
    s.appendChild(yaz("span", "gz-et", et)); s.appendChild(yaz("span", "gz-de", de));
    return s;
  }
  function secenek(baslik, ip, tikla, pasifNeden) {
    var b = yaz("button", "gz-sec"); b.type = "button";
    b.appendChild(document.createTextNode(baslik));
    if (ip) b.appendChild(yaz("span", "gz-ip", ip));
    if (pasifNeden) { b.disabled = true; b.appendChild(yaz("span", "gz-ip", pasifNeden)); }
    else b.addEventListener("click", function () { kapat(); agirAdim(null, tikla); });
    return b;
  }
  var _kapatTus = null, _onceki = null;
  function kapat() {
    var o = el("gz-ortu"); if (o) o.remove();
    if (_kapatTus) { document.removeEventListener("keydown", _kapatTus, true); _kapatTus = null; }
    if (_onceki && _onceki.focus) { try { _onceki.focus(); } catch (e) { /* odak yok */ } }
  }
  function ac(baslik, govde) {
    stilKur(); kapat();
    _onceki = document.activeElement;
    var o = yaz("div"); o.id = "gz-ortu";
    var p = yaz("div"); p.id = "gz-pen"; p.setAttribute("role", "dialog"); p.setAttribute("aria-modal", "true");
    var h = yaz("h2", null, baslik); h.id = "gz-baslik"; p.setAttribute("aria-labelledby", "gz-baslik");
    p.appendChild(h);
    govde.forEach(function (n) { p.appendChild(n); });
    o.appendChild(p);
    o.addEventListener("mousedown", function (e) { if (e.target === o) kapat(); });
    _kapatTus = function (e) { if (e.key === "Escape") { e.stopPropagation(); e.preventDefault(); kapat(); } };
    document.addEventListener("keydown", _kapatTus, true);
    document.body.appendChild(o);
    var ilk = p.querySelector("button:not([disabled])"); if (ilk) ilk.focus();
  }

  // P1 — seçili devletin kronolojisi o tarihte yok (A hiçbir şey · B kronolojinin başı/sonu · C dünyadan ilk madde)
  function pencereKronolojiYok(odakId, yon, gi, m, metin) {
    var a = aralik(odakId), once = yon === "once";
    var hedefS = once ? a.fs : a.ts, hedefGi = hedefS ? gunDene(hedefS) : (once ? a.f : a.t);
    var govde = [
      satir("Seçili kronoloji", ad(odakId)),
      satir("Seçtiğiniz tarih", zamanTarihYazi(gi)),
      satir(once ? "Kronolojinin başlangıcı" : "Kronolojinin sonu", zamanTarihYazi(hedefGi))
    ];
    if (m && m.s) govde.push(satir("Haritadaki şehir", m.s.ad));
    govde.push(yaz("div", "gz-soru", "Ne yapalım?"));
    govde.push(secenek("Hiçbir şey yapma", "Tarih, harita ve kronoloji olduğu gibi kalır.", function () {}));
    govde.push(secenek(once ? "Kronolojinin başına git" : "Kronolojinin sonuna git",
      m ? "Tarih bu kronolojinin sınırına taşınır; harita yazdığınız şehirde kalır." : "Tarih bu kronolojinin sınırına taşınır; harita şu anki odağında kalır.",
      function () {
        yakala();
        kameraKilitle();
        try { tarihAyarla(hedefGi); } finally { kameraCoz(); }
        G.son = metin;
        if (m) sehreUc(m);
        durumYaz("✓ " + zamanTarihYazi(hedefGi), false);
      }));
    govde.push(secenek("Yazdığım tarihteki ilk maddeye git",
      "Devlet sahipliğine bakılmaz: bütün devlet kronolojilerinden o tarihteki ilk madde seçilir ve kronoloji de o maddenin devletine geçer.",
      function () { dunyaIlkMadde(gi, metin); }));
    ac(once ? "Seçili kronoloji bu tarihte henüz başlamamış." : "Seçili kronoloji bu tarihte çoktan bitmiş.", govde);
  }
  // C: dünya kronolojilerinden tarihteki (ya da sonraki) ilk madde; kronoloji o devlete geçer.
  function dunyaIlkMadde(gi, metin) {
    var D = window.DEVLETLER || [], ileri = null, ileriF = Infinity, geri = null, geriF = Infinity;
    D.forEach(function (d) {
      if (!d.kronoloji || !d.kronoloji.length || d.id === "osmanli") return;
      d.kronoloji.forEach(function (mm) {
        var g = gunDene(mm.t); if (g == null) return;
        if (g >= gi) { if (g < ileriF) { ileriF = g; ileri = { d: d, m: mm, g: g }; } }
        else if (gi - g < geriF) { geriF = gi - g; geri = { d: d, m: mm, g: g }; }
      });
    });
    var b = ileri || geri;
    if (!b) { durumYaz("⚠️ Dünya kronolojilerinde madde bulunamadı.", true); return; }
    yakala();
    window.ODAK_AYARLA(b.d.id);
    G.son = metin;
    var l = (window.ODAK_GEZINTI && ODAK_GEZINTI.liste()) || [], o = null;
    for (var i = 0; i < l.length; i++) if (l[i].m === b.m) { o = l[i]; break; }
    if (!o && window.ODAK_GEZINTI) o = ODAK_GEZINTI.enYakin(b.g);
    if (o) ODAK_GEZINTI.git(o); else tarihAyarla(b.g);
    durumYaz("✓ " + zamanTarihYazi(b.g) + " — " + (b.m.b || ""), false);
  }

  // P2 — şehrin o tarihteki sahibi seçili kronolojiden farklı
  function pencereSahip(m, metin, gi, sahipId) {
    var var_ = kronolojiVar(sahipId), s = secili();
    var govde = [
      satir("Şehir", m.s.ad),
      satir("Tarih", zamanTarihYazi(gi)),
      satir("O tarihteki sahibi", ad(sahipId)),
      satir("Seçili kronoloji", ad(s.odak)),
      yaz("div", "gz-soru", "Kronoloji odağını bu devlete çevirelim mi?")
    ];
    govde.push(secenek("Evet, kronolojiyi değiştir", "Kronoloji bu devletinki olur; tarihe en yakın maddesine gidilir.", function () {
      window.ODAK_AYARLA(sahipId);
      eskiTarihGit(metin);
      sehreUc(m);
    }, var_ ? null : "Bu devletin kronolojisi atlasta yok."));
    govde.push(secenek("Hayır, kronoloji kalsın", "Harita ve tarih şehirde kalır; kronoloji aynı kalır.", function () {}));
    ac("Bu tarihte şehir başka bir devletin sahipliğindeydi.", govde);
  }

  // ---- Geri al -------------------------------------------------------------
  function geriGoster() {
    stilKur();
    var b = el("gz-geri");
    if (!b) {
      b = yaz("button", null, "↶ Geri al"); b.id = "gz-geri"; b.type = "button";
      b.addEventListener("click", geriAl);
      document.body.appendChild(b);
    }
    b.hidden = false;
    clearTimeout(G._gz);
    G._gz = setTimeout(function () { b.hidden = true; }, 30000);
  }
  function geriAl() {
    var g = G.geri, b = el("gz-geri");
    if (b) b.hidden = true;
    if (!g) return;
    G.geri = null;
    try {
      if (g.odak !== secili().odak) window.ODAK_AYARLA(g.odak);
      tarihAyarla(g.gi);
      otoZoom = false;
      harita.flyTo({ center: g.c, zoom: g.z, duration: 900 });
      durumYaz("↶ " + zamanTarihYazi(g.gi), false);
    } catch (e) { console.warn("Atlas: GEZİNME geri alınamadı", e); }
  }
  G._test = { aralik: aralik, disinda: disinda, sahipCoz: sahipCoz, yazilanGun: yazilanGun };
})();
