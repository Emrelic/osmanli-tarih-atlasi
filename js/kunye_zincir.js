// ═══════════════════════════════════════════════════════════
// KÜNYE ZİNCİRİ — devlet kronolojisi bitince ardıl devlete geçiş (Emre, 16 Aralık 2026)
//
// "Roma Krallığı bitince Roma Cumhuriyeti, o bitince Roma İmparatorluğu…" Bağlar: data/kunye_zincir.js.
//   • tek ardıl       → "kronolojisine geçelim mi?"
//   • birden çok ardıl → çatallanma: "hangi devletten devam edelim?" (Roma → Doğu / Batı)
//   • ara çatallanma   → kronoloji sürerken bölünme günü geçilirken sorar (Bizans 1204); "Burada kal" var.
// Kanca (js/app.js): ⏭ / olay olay oynatma / zaman akışı, bir sonraki adımı atmadan önce
//   KUNYE_ZINCIR.kapi(şimdikiGün, sonrakiGün|null, {devam, oynuyor}) sorar; true dönerse adım BEKLER.
// Yalnız tek devlet izlenirken sorar: ek devletli ya da bölge kipinde araya girmez.
// Bu dosya yoksa / yüklenmezse site eskisi gibi çalışır (kanca `window.KUNYE_ZINCIR_KAPI` arar).
// Dize kuralı (js/gezinme.js ile aynı): sabit Türkçe metin ayrı düğümde, devlet adı ayrı düğümde.
// ═══════════════════════════════════════════════════════════
(function () {
  "use strict";
  var OSM = { id: "osmanli", f: "1281-01-01", t: "1923-10-29" };
  var TUR = {
    d: "Aynı devletin devamı",
    b: "Bölünmeyle ortaya çıkan devlet",
    a: "Aynı toprağın sonraki yönetimi",
    k: "Katıldığı devlet"
  };
  var DURUM = {
    bitis: "Kronolojisi burada bitiyor.",
    parca: "Devlet bu tarihte parçalandı.",
    ayrilma: "Bu tarihte yeni bir devlet ayrıldı."
  };
  var ix = null, bag = null, pen = null, acik = null;

  function kur() {
    if (bag) return;
    ix = { osmanli: OSM }; bag = {};
    (window.DEVLETLER || []).forEach(function (d) { ix[d.id] = d; });
    (window.KUNYE_ZINCIR || []).forEach(function (s) {
      var a = ix[s[0]], gun = s[3] || (a && a.t);
      if (!a || !gun) return;
      var ids = s[2].split(" ").filter(function (id) { return ix[id]; });
      if (ids.length) (bag[s[0]] || (bag[s[0]] = [])).push({ id: s[0], tur: s[1], ids: ids, gun: gun, gi: gunIdx(gun), ara: !!(s[3] && s[3] !== a.t) });
    });
    Object.keys(bag).forEach(function (k) { bag[k].sort(function (x, y) { return x.gi - y.gi; }); });
  }
  function acilir(id) {                         // kronolojisi olmayan devlete geçilemez
    return id === "osmanli" || !!((ix[id].kronoloji || []).length);
  }
  function ad(id) { return id === "osmanli" ? "Osmanlı Devleti" : ix[id].ad; }

  // Şimdiki madde ile sonraki madde arasında geçilen bağ; liste bitiyorsa son bağ.
  function gecilen(id, simdiki, sonraki) {
    var l = bag[id] || [];
    if (sonraki === null) {
      var son = l[l.length - 1];
      // Bitiş günü çoktan geçildiyse (Osmanlı listesi 1923'ten sonra dış maddelerle sürer) yeniden sorma.
      return son && son.gi >= simdiki - (son.ara ? 0 : 3650) ? son : null;
    }
    for (var i = 0; i < l.length; i++) if (l[i].gi >= simdiki && l[i].gi < sonraki) return l[i];
    return null;
  }

  // ---- geçiş ----------------------------------------------------------
  // Ardıl o gün kuruluyorsa İLK maddesine; zaten yaşıyorsa (Roma 395 → Doğu Roma, İznik 1261 → Bizans)
  // geçiş gününden sonraki ilk maddesine gidilir ki zaman geriye sıçramasın.
  function git(id, gi) {
    var eskiMi = gunIdx(ix[id].f) < gi - 400;
    if (window.ODAK_AYARLA) window.ODAK_AYARLA(id);
    function ilk(l, kendi) {
      var u = l.filter(kendi);
      if (!eskiMi) return u[0] || null;
      for (var i = 0; i < u.length; i++) if (u[i].gi >= gi) return u[i];
      return u[u.length - 1] || null;
    }
    if (id === "osmanli") {
      var o = ilk(olaylar, function (m) { return m.kapsam !== "dis" && !suzulduMu(olaylar.indexOf(m)); });
      if (o) olayaGit(o, true, true); else tarihAyarla(gi);
      return;
    }
    var h = ilk(window.ODAK_GEZINTI ? ODAK_GEZINTI.liste() : [], function (x) {
      return !(x.m && (x.m._dunyaKaynak || x.m._bolgeKaynak));      // başka devletten gelen dünya maddesi değil
    });
    if (h) ODAK_GEZINTI.git(h); else tarihAyarla(Math.max(gi, gunIdx(ix[id].f)));
  }

  // ---- pencere --------------------------------------------------------
  function dugum(etiket, sinif, metin) {
    var e = document.createElement(etiket);
    if (sinif) e.className = sinif;
    if (metin) e.textContent = metin;
    return e;
  }
  function kapat() {
    if (pen) pen.classList.add("gizli");
    acik = null;
  }
  function surdur(oynuyor) {                    // oynatma sürüyorduysa kaldığı yerden; yeni madde önce okunsun
    if (!oynuyor) return;
    var ms = akisModu.value === "olay" ? parseInt(document.getElementById("olay-hiz").value, 10) || 2000 : 600;
    setTimeout(function () { if (!zamanlayici && !acik) oynatDurdur(); }, ms);
  }
  function pencereAc(b, sec) {
    if (!pen) {
      pen = dugum("div", "gizli"); pen.id = "zincir-pencere";
      pen.setAttribute("role", "dialog"); pen.setAttribute("aria-labelledby", "zincir-baslik");
      document.body.appendChild(pen);
      document.addEventListener("keydown", function (e) {
        if (!acik) return;
        if (e.key === "Escape") { kapat(); e.preventDefault(); }
        // Pencere açıkken ok tuşları tarihi arkadan kaydırmasın.
        if (e.key === "Escape" || e.key.indexOf("Arrow") === 0) e.stopPropagation();
      }, true);
    }
    acik = b;
    pen.innerHTML = "";
    var cok = b.ids.length > 1;
    var x = dugum("button", "zincir-x", "✕"); x.type = "button";
    x.setAttribute("aria-label", "Kapat"); x.addEventListener("click", kapat);
    pen.appendChild(x);
    var bas = dugum("div"); bas.id = "zincir-baslik";
    bas.appendChild(dugum("b", "", ad(b.id)));
    bas.appendChild(dugum("span", "", !b.ara ? DURUM.bitis : cok ? DURUM.parca : DURUM.ayrilma));
    pen.appendChild(bas);
    pen.appendChild(dugum("div", "zincir-soru", cok ? "Hangi devletin kronolojisinden devam edelim?" : "Şu devletin kronolojisine geçelim mi?"));
    var kap = dugum("div", "zincir-liste"), ilkDugme = null;
    b.ids.forEach(function (id) {
      var d = dugum("button", "zincir-secenek"); d.type = "button";
      d.style.borderLeftColor = kunyeRenk(id);
      d.appendChild(dugum("b", "", ad(id)));
      d.appendChild(dugum("span", "zincir-yil", yilDizgi(ix[id].f) + " – " + (ix[id].t ? yilDizgi(ix[id].t) : "")));
      d.appendChild(dugum("small", "", acilir(id) ? TUR[b.tur] : "Kronolojisi henüz yazılmadı"));
      d.disabled = !acilir(id);
      d.addEventListener("click", function () { kapat(); git(id, b.gi); surdur(sec.oynuyor); });
      if (!d.disabled && !ilkDugme) ilkDugme = d;
      kap.appendChild(d);
    });
    pen.appendChild(kap);
    var kal = dugum("button", "zincir-kal", sec.devam ? "Aynı devletle devam et" : "Burada kal"); kal.type = "button";
    kal.addEventListener("click", function () {
      kapat();
      if (sec.devam) { sec.devam(); surdur(sec.oynuyor); }
    });
    pen.appendChild(kal);
    pen.classList.remove("gizli");
    (ilkDugme || kal).focus({ preventScroll: true });
  }

  // ---- kancalar -------------------------------------------------------
  // true = pencere açıldı, adım atılmasın. `sec.devam` yalnız önünde madde kalan listede verilir.
  window.KUNYE_ZINCIR_KAPI = function (simdiki, sonraki, sec) {
    if (acik) return true;
    var dr = window.ODAK_DURUM ? window.ODAK_DURUM() : null;
    if (!dr || dr.ek.length || dr.bolge || simdiki == null) return false;
    kur();
    var b = gecilen(dr.odak, simdiki, sonraki);
    if (!b) return false;
    pencereAc(b, { devam: sonraki === null ? null : sec.devam, oynuyor: !!sec.oynuyor });
    return true;
  };
  // Devlet listesinin altındaki "devamı" satırı: son maddeye tıklayarak gelen de zinciri görsün.
  window.KUNYE_ZINCIR_SATIR = function (id, liste) {
    kur();
    var l = bag[id] || [], b = l[l.length - 1];
    if (!b || b.ara) return;
    var s = dugum("button", "zincir-satir"); s.type = "button";
    s.appendChild(dugum("span", "", b.tur === "b" ? "Bölündü, devamı:" : "Devamı:"));
    s.appendChild(dugum("b", "", b.ids.map(ad).join(" · ")));
    s.addEventListener("click", function () { if (!acik) pencereAc(b, {}); });
    liste.appendChild(s);
  };
  window.KUNYE_ZINCIR_KAPAT = kapat;
})();
