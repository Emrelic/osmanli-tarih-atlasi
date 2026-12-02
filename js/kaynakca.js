// kaynakca.js — KAYNAKÇA İNDEKSİ (KAYNAKCA-1202, Emre 2 Aralık 2026: "kaynakçaya önem verelim")
//
// TEMBEL: index.html'de <script> satırı YOK. app.js ilk tıklamada bu dosyayı, bu dosya da
// data/kaynakca.js'i (2-3 MB, arac/kaynakca_uret.js üretir) indirir. Site açılışı etkilenmez.
// Madde kimliği = `t + "|" + (b_tr || b)` (üretici ile AYNI). `ic_not*` hiçbir yerde okunmaz.
//
//   window.KaynakcaIndeks.ac({madde: o} | {kaynak: id} | {})   paneli açar
//   window.KaynakcaIndeks.numaralar(o, cb)                      cb([kaynak numaraları]) — kart için
(function () {
  "use strict";
  var DOSYA = "data/kaynakca.js";
  var D = null, durum = "bos", bekleyen = [];
  var ks = [], maddeler = [], maddeAnahtar = {}, kaynakMadde = [];
  var KADEME = { A: "Dayanak", B: "İkincil", K: "Belgeye bağlı", C: "Güvensiz", Y: "Adsız beyan", N: "Not", "": "Sınıflanmadı" };
  var panel = null, durumKutu = {}, aranir = [], kimIndeks = {};

  function katla(s) {
    return String(s).toLocaleLowerCase("tr").replace(/ı/g, "i").normalize("NFD").replace(/[̀-ͯ]/g, "");
  }
  function yukle(cb) {
    if (durum === "hazir") { cb(true); return; }
    if (durum === "hata") { cb(false); return; }
    bekleyen.push(cb);
    if (durum === "iniyor") return;
    durum = "iniyor";
    var s = document.createElement("script");
    s.src = DOSYA + "?v=" + (window.SURUM || "");
    function bitti(ok) {
      if (ok) { try { hazirla(); } catch (e) { console.error("[kaynakça]", e); ok = false; } }
      durum = ok ? "hazir" : "hata";
      var b = bekleyen; bekleyen = [];
      b.forEach(function (f) { try { f(ok); } catch (e) { console.error(e); } });
    }
    s.onload = function () { bitti(!!window.KAYNAKCA); };
    s.onerror = function () { console.error("[kaynakça] " + DOSYA + " indirilemedi"); bitti(false); };
    document.head.appendChild(s);
  }
  function hazirla() {
    D = window.KAYNAKCA;
    ks = D.k; maddeler = D.o;
    kaynakMadde = ks.map(function () { return []; });
    maddeler.forEach(function (m, i) {
      maddeAnahtar[m[0] + "|" + m[1]] = i;
      m[2].forEach(function (k) { kaynakMadde[k].push(i); });
    });
    aranir = ks.map(function (k) { return katla(k[0] + " " + k[5]); });    // k[5] = kararlı kimlik (içerik özeti)
    kimIndeks = {};
    ks.forEach(function (k, i) { kimIndeks[k[5]] = i; });
  }
  function kid(id) { return ks[id] ? ks[id][5] : String(id); }
  function maddeSrc(o) {
    var i = maddeAnahtar[o.t + "|" + (o.b_tr || o.b)];
    return i == null ? [] : maddeler[i][2];
  }
  function el(ad, sinif, metin) {
    var e = document.createElement(ad);
    if (sinif) e.className = sinif;
    if (metin != null) e.textContent = metin;
    return e;
  }
  function kapat() { if (panel) panel.classList.add("gizli"); }

  function panelKur() {
    if (panel) return;
    panel = el("div", "kci-panel gizli");
    panel.id = "kaynakca-indeks";
    var kutu = el("div", "kci-kutu");
    var ust = el("div", "kci-ust");
    ust.appendChild(el("b", "kci-baslik", "📖 Kaynakça indeksi"));
    var sayac = el("span", "kci-sayac");
    var sK = el("span"), eK = el("span", null, " kaynak · "), sM = el("span"), eM = el("span", null, " madde");
    [sK, eK, sM, eM].forEach(function (x) { sayac.appendChild(x); });
    ust.appendChild(sayac);
    var kp = el("button", "kci-kapat", "✕");
    kp.type = "button";
    kp.addEventListener("click", kapat);
    ust.appendChild(kp);
    var bar = el("div", "kci-bar");
    var ara = el("input", "kci-ara");
    ara.type = "search"; ara.placeholder = "Kaynak ara…"; ara.setAttribute("aria-label", "Kaynak ara");
    var sec = el("select", "kci-sec");
    [["", "Tümü"], ["tdv", "TDV"], ["A", "Dayanak"], ["B", "İkincil"], ["C", "Güvensiz"]].forEach(function (x) {
      var op = el("option", null, x[1]); op.value = x[0]; sec.appendChild(op);
    });
    bar.appendChild(ara); bar.appendChild(sec);
    var madde = el("div", "kci-madde");
    var liste = el("div", "kci-liste");
    var daha = el("button", "kci-daha", "Daha fazla");
    daha.type = "button";
    kutu.appendChild(ust); kutu.appendChild(bar); kutu.appendChild(madde); kutu.appendChild(liste); kutu.appendChild(daha);
    panel.appendChild(kutu);
    panel.addEventListener("click", function (e) { if (e.target === panel) kapat(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !panel.classList.contains("gizli")) kapat(); });
    document.body.appendChild(panel);
    durumKutu = { ara: ara, sec: sec, liste: liste, daha: daha, madde: madde, sK: sK, sM: sM, sayfa: 80, sonuc: [], onlar: null };
    var t = null;
    ara.addEventListener("input", function () { clearTimeout(t); t = setTimeout(ciz, 160); });
    sec.addEventListener("change", ciz);
    daha.addEventListener("click", function () { durumKutu.sayfa += 80; goster(); });
  }

  function suz() {
    var q = katla(durumKutu.ara.value).trim(), f = durumKutu.sec.value, on = durumKutu.onlar, s = [];
    var havuz = on ? on : ks.map(function (_, i) { return i; });
    havuz.forEach(function (i) {
      var k = ks[i];
      if (f === "tdv" ? !k[4] : (f && k[2] !== f)) return;
      if (q && aranir[i].indexOf(q) < 0 && (k[1] || "").toLowerCase().indexOf(q) < 0) return;
      s.push(i);
    });
    if (!on) s.sort(function (a, b) { return kaynakMadde[b].length - kaynakMadde[a].length || a - b; });
    return s;
  }
  function ciz() { durumKutu.sonuc = suz(); durumKutu.sayfa = 80; goster(); }

  function goster() {
    var d = durumKutu, kab = d.liste;
    kab.textContent = "";
    var sec = d.sonuc.slice(0, d.sayfa);
    d.sK.textContent = d.sonuc.length;
    var toplam = {}; d.sonuc.forEach(function (i) { kaynakMadde[i].forEach(function (m) { toplam[m] = 1; }); });
    d.sM.textContent = Object.keys(toplam).length;
    if (!sec.length) kab.appendChild(el("p", "kci-yok", "Sonuç yok"));
    sec.forEach(function (i) { kab.appendChild(satir(i, !!d.onlar && d.sonuc.length <= 12)); });
    d.daha.hidden = d.sonuc.length <= d.sayfa;
  }

  function satir(i, acik) {
    var k = ks[i], n = kaynakMadde[i].length;
    var det = el("details", "kci-satir");
    det.id = "kci-k" + k[5];
    if (acik) det.open = true;
    var sm = el("summary");
    sm.appendChild(el("span", "kci-no", "K" + k[5]));
    sm.appendChild(el("span", "kci-kd kci-kd-" + (k[2] || "x"), KADEME[k[2]] || KADEME[""]));
    if (k[6]) sm.appendChild(el("span", "kci-okunmadi", "ayrıntısız"));     // sayfa/eser adı yok: yalnız yazar-yıl ya da genel ansiklopedi adı
    if (k[3]) sm.appendChild(el("span", "kci-okunmadi", "okunmadı"));
    var ad = el("span", "kci-ad");
    ad.textContent = k[0];
    sm.appendChild(ad);
    sm.appendChild(el("span", "kci-n", String(n)));
    det.appendChild(sm);
    var govde = el("div", "kci-govde");
    if (/^https?:\/\//.test(k[1])) {
      var a = el("a", "kci-url", k[1]); a.href = k[1]; a.target = "_blank"; a.rel = "noopener"; govde.appendChild(a);
    }
    var dolu = false;
    det.addEventListener("toggle", function () {
      if (!det.open || dolu) return;
      dolu = true;
      var ul = el("ul", "kci-maddeler");
      kaynakMadde[i].slice().sort(function (a, b) { return maddeler[a][0] < maddeler[b][0] ? -1 : maddeler[a][0] > maddeler[b][0] ? 1 : 0; })
        .slice(0, 300).forEach(function (mi) {
          var m = maddeler[mi], li = el("li");
          var b = el("button", "kci-git", m[0] + " · " + m[1]);
          b.type = "button";
          b.addEventListener("click", function () { kapat(); if (window.KaynakcaGit) window.KaynakcaGit(m[0], m[1]); });
          li.appendChild(b); ul.appendChild(li);
        });
      govde.appendChild(ul);
    });
    det.appendChild(govde);
    if (acik) det.dispatchEvent(new Event("toggle"));
    return det;
  }

  function ac(sec) {
    sec = sec || {};
    yukle(function (ok) {
      panelKur();
      panel.classList.remove("gizli");
      var d = durumKutu;
      d.madde.textContent = "";
      if (!ok) { d.liste.textContent = ""; d.liste.appendChild(el("p", "kci-yok", "Kaynakça yüklenemedi.")); return; }
      d.onlar = null; d.ara.value = ""; d.sec.value = "";
      if (sec.madde) {
        d.onlar = maddeSrc(sec.madde);
        var bas = el("p", "kci-madde-bas", (sec.madde.b_tr || sec.madde.b));
        d.madde.appendChild(bas);
        var tum = el("button", "kci-tum", "Tümü"); tum.type = "button";
        tum.addEventListener("click", function () { d.madde.textContent = ""; d.onlar = null; ciz(); });
        d.madde.appendChild(tum);
      } else if (sec.kaynak != null) {
        d.onlar = [sec.kaynak];
      }
      ciz();
      if (!sec.madde && sec.kaynak == null) d.ara.focus();
    });
  }
  function numaralar(o, cb) { yukle(function (ok) { cb(ok ? maddeSrc(o) : []); }); }

  window.KaynakcaIndeks = { ac: ac, numaralar: numaralar, yukle: yukle, kid: kid };
})();
