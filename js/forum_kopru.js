// ═══ FORUM KÖPRÜSÜ — ön katman (atlas) ⇄ arka katman (forum) · PLAN-FORUM F1, 27 Aralık 2026 ═══
// Emre: "ön tarafta harita + kronoloji maddesi/detayı + ek okuma başlıkları olan katman, arka tarafta
// forum alanı". 💬 düğmesi forumu tam ekran katman olarak açar; atlas arkada AYNEN durur (gün, madde,
// kamera değişmez, oynatma duraklar). Katman aynı kökenli bir çerçevedir ve İLK TIKLAMADA kurulur:
// açılış yüküne forumdan hiçbir şey eklenmez (yalnız bu dosya).
//
// Kapılar: #sekme-bar'daki 💬 (seçili madde) · ek okuma satırındaki 💬 (o kart) · menüdeki 💬 Forum ·
// paylaşılan adres ?forum=<m-000000 | ana>. Tarayıcının geri tuşu katmanı kapatır.
// app.js'ten SONRA yüklenir (ekOkumaButonlariGuncelle'yi sarar). Forum tarafı: forum/forum.js `gomulu`.
(function () {
  "use strict";
  var KIMLIK = /^m-\d{6}$/;
  var katman = null, cerceve = null, acik = false, itildi = false, odakGeri = null, uzunluk = 0;
  var sayim = null, demetSoz = null, sayimSoz = null;
  var bar = document.getElementById("sekme-bar");
  if (!bar) return;

  // ── yükleme: demet + konu sayıları (tembel, bir kez; başarısızlık sessizdir, düğme sayısız kalır)
  function demet() {
    if (!demetSoz) demetSoz = new Promise(function (coz) {
      if (window.forumAnaKimlik) return coz();
      var s = document.createElement("script");
      s.src = "forum/demet.js" + (window.SURUM ? "?v=" + window.SURUM : "");
      s.onload = s.onerror = function () { coz(); };
      document.head.appendChild(s);
    });
    return demetSoz;
  }
  function ana(k) { return window.forumAnaKimlik ? window.forumAnaKimlik(k) : k; }
  function sayimYukle(yenile) {
    var A = window.FORUM_AYAR || {};
    if (!A.url || !A.anonAnahtar) return Promise.resolve();
    if (yenile) sayimSoz = null;
    if (!sayimSoz) sayimSoz = Promise.all([demet(),
      fetch(A.url + "/rest/v1/forum_madde_sayim?select=madde_kimlik,kart_id,konu", { headers: { apikey: A.anonAnahtar } })
        .then(function (y) { return y.ok ? y.json() : []; }).catch(function () { return []; })
    ]).then(function (r) {
      sayim = {};
      r[1].forEach(function (x) {
        var m = sayim[x.madde_kimlik] = sayim[x.madde_kimlik] || { konu: 0, kart: {} };
        m.konu += x.konu;
        if (x.kart_id) m.kart[x.kart_id] = x.konu;
      });
    });
    return sayimSoz;
  }

  // ── düğmeler
  function seciliMadde() {
    var o = typeof aktifOlay !== "undefined" ? aktifOlay : null;
    var p = document.getElementById("olay-bilgi");
    return o && KIMLIK.test(o.kimlik || "") && p && !p.classList.contains("gizli") ? o : null;
  }
  var dugme = document.createElement("button");
  dugme.type = "button";
  dugme.id = "sekme-forum";
  dugme.title = "Kahvehane — tarih forumu";
  dugme.addEventListener("click", function () { var o = seciliMadde(); ac(o ? o.kimlik : null); });
  bar.appendChild(dugme);
  function sayiYaz(b, n) {
    b.textContent = "💬 Forum";
    if (n) { var s = document.createElement("span"); s.className = "sekme-say"; s.textContent = " (" + n + ")"; b.appendChild(s); }
  }
  function tazele() {
    var o = seciliMadde(), m = o && sayim && sayim[ana(o.kimlik)];
    sayiYaz(dugme, m && m.konu);
    if (!o) return;
    document.querySelectorAll("#ob-ekokuma-butonlar .ek-ak-satir").forEach(function (sat) {
      if (sat.classList.contains("ek-ak-ekdisi") || !sat._kart || !sat._kart.id) return;
      var b = sat.querySelector(".ek-forum");
      if (!b) {
        b = document.createElement("button");
        b.type = "button"; b.className = "ek-forum"; b.title = dugme.title;
        b.addEventListener("click", function () { ac(o.kimlik, sat._kart.id); });
        sat.appendChild(b);
      }
      sayiYaz(b, m && m.kart[sat._kart.id]);
    });
  }
  sayiYaz(dugme, 0);
  if (typeof window.ekOkumaButonlariGuncelle === "function") {
    var asil = window.ekOkumaButonlariGuncelle;
    window.ekOkumaButonlariGuncelle = function (o) {
      var r = asil.apply(this, arguments);
      try {
        // Panel bu çağrıdan SONRA görünür olabilir (obGoster son satırı) → bir tur bekle.
        setTimeout(tazele, 0);
        if (!sayim) sayimYukle().then(tazele);
      } catch (e) { console.error("[forum köprüsü]", e); }
      return r;
    };
  }

  // ── katman
  function kur() {
    katman = document.createElement("div");
    katman.id = "forum-katman";
    katman.setAttribute("role", "dialog");
    katman.setAttribute("aria-modal", "true");
    katman.setAttribute("aria-label", "Forum");
    cerceve = document.createElement("iframe");
    cerceve.setAttribute("aria-label", "Forum");
    katman.appendChild(cerceve);
    document.body.appendChild(katman);
  }
  function adres(kimlik, kart) {
    return "#/" + (kimlik ? "m/" + kimlik + (kart ? "?kart=" + encodeURIComponent(kart) : "") : "");
  }
  function urlYaz(deger, it) {
    var u = new URL(location.href);
    if (deger) u.searchParams.set("forum", deger); else u.searchParams.delete("forum");
    history[it ? "pushState" : "replaceState"](it ? { forum: 1 } : null, "", u);
  }
  function ac(kimlik, kart, adresten) {
    if (acik) return;
    try { if (zamanlayici) oynatDurdur(); } catch (e) { /* oynatma yoksa */ }
    if (!katman) kur();
    var h = adres(kimlik, kart);
    // location.replace: çerçevenin gezinmesi üst pencerenin geçmişine ek kayıt yazmasın.
    if (!cerceve.getAttribute("src")) cerceve.src = "forum/" + h;
    else cerceve.contentWindow.location.replace(new URL("forum/" + h, document.baseURI).href);
    odakGeri = document.activeElement;
    acik = true; itildi = !adresten;
    document.documentElement.classList.add("forum-acik");
    if (!adresten) { urlYaz(kimlik || "ana", true); uzunluk = history.length; }
    setTimeout(function () { try { cerceve.focus(); } catch (e) { /* odak */ } }, 50);
  }
  function gizle() {
    acik = false;
    document.documentElement.classList.remove("forum-acik");
    try { if (odakGeri && odakGeri.focus) odakGeri.focus(); } catch (e) { /* odak */ }
    sayimYukle(true).then(tazele);           // forumda açılan konu hemen sayılsın
  }
  function kapat() {
    if (!acik) return;
    gizle();
    // Forumda gezilmediyse açarken eklenen geçmiş kaydı geri alınır; gezildiyse geçmişte çerçevenin
    // kayıtları da vardır, geri gitmek yerine yalnız adres düzeltilir.
    if (itildi && history.length === uzunluk) history.back(); else urlYaz(null, false);
    itildi = false;
  }
  window.addEventListener("popstate", function () {
    var f = new URL(location.href).searchParams.get("forum");
    if (!f && acik) gizle();
    else if (f && !acik) ac(KIMLIK.test(f) ? f : null, null, true);
  });
  document.addEventListener("keydown", function (e) { if (acik && e.key === "Escape") { e.preventDefault(); e.stopPropagation(); kapat(); } }, true);

  // ── forumun çağırdığı arabirim (aynı köken)
  function kisalt(s) { s = String(s || ""); return s.length > 320 ? s.slice(0, s.lastIndexOf(" ", 320)) + "…" : s; }
  function kartlari(o) {
    var c = [];
    if (typeof aktifOlay !== "undefined" && aktifOlay === o) document.querySelectorAll("#ob-ekokuma-butonlar .ek-ak-satir").forEach(function (s) {
      if (!s.classList.contains("ek-ak-ekdisi") && s._kart && s._kart.id) c.push([s._kart.id, _ekSatirBasligi(s._kart.tur, s._kart).tam || s._kart.id]);
    });
    return c;
  }
  function maddeBul(kimlik) {
    var o = seciliMadde();
    if (o && o.kimlik === kimlik) return o;
    return (typeof olaylar !== "undefined" ? olaylar : []).filter(function (x) { return x.kimlik === kimlik; })[0] || null;
  }
  window.FORUM_KOPRU = {
    kapat: kapat,
    // Yalnız panelde AÇIK olan madde buradan verilir (kart listesi o zaman tamdır); ötekiler dizinden.
    madde: function (kimlik) {
      var o = seciliMadde();
      if (!o || o.kimlik !== kimlik || !EKOKUMA_DURUM.yuklendi) return null;
      return { b: o.b_tr || o.b, t: o.t, g: o.gun, y: o.yer, o: kisalt(o.d_tr || o.d), e: kartlari(o) };
    },
    haritadaGoster: function (kimlik) {
      kapat();
      var s = seciliMadde();
      if (s && ana(s.kimlik) === kimlik) return;      // zaten o olaydayız: harita ve kamera olduğu gibi kalır
      var o = maddeBul(kimlik);
      if (o && olaylar.indexOf(o) >= 0) { if (window.sekmeDetayAc) window.sekmeDetayAc(true); olayaGit(o, true, true); }
      else { var u = new URL(location.href); u.search = ""; u.searchParams.set("madde", kimlik); location.href = u.href; }
    },
    giris: function () {
      if (!window.Auth || !window.Auth.ac) return false;
      window.Auth.ac("giris");
      return true;
    }
  };

  var menu = document.getElementById("btn-forum");
  if (menu) { menu.onclick = null; menu.addEventListener("click", function () { var o = seciliMadde(); ac(o ? o.kimlik : null); }); }
  var ilk = new URL(location.href).searchParams.get("forum");
  if (ilk) ac(KIMLIK.test(ilk) ? ilk : null, null, true);
})();
