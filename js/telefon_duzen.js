// ═══ TELEFON DÜZENİ — tek alt satır + sürüklenen çizgi (Emre, 31 Aralık 2026) ═══
// Yalnız telefon görünümünde (window.ATLAS_TELEFON) çalışır; masaüstü ve tablette hiçbir şey yapmaz.
// Yerleşim css/telefon.css'te. Öğeler KOPYALANMAZ, TAŞINIR: id'ler ve dinleyiciler aynen çalışır.
//   · Alt satır (#zamanbar): ⏮ ▶ ⏭ · YIL · 🔍 · ☰    (üst çubuk #ustbar gizli)
//   · ☰ menüsü: Hesap (js/auth.js başa koyar) · Dil · Uçuş ayarları · bugünkü Butonlar içeriği
//   · #panel-ayirac: harita ile kronoloji arasındaki çizgi; üç durak: harita · yari · yazi
//     (dikey ve yatay seçim ayrı hatırlanır). Tutamağı = eski #btn-panel (klavye/ekran okuyucu karşılığı).
//   · 🔍 / YIL: #git-grup ekranın EN ÜSTÜNDE açılır — alttan çıkan klavye onu hiçbir telefonda örtemez.
// app.js'ten SONRA yüklenir (panelKademeUygula'yı kullanır).
(function () {
  "use strict";
  if (!window.ATLAS_TELEFON) return;
  function el(id) { return document.getElementById(id); }
  var govde = el("govde"), sol = el("sol-govde"), yp = el("yanpanel"), cubuk = el("zamanbar"),
      menu = el("menu-butonlar"), btnMenu = el("btn-menu"), tutamak = el("btn-panel"), kutu = el("git-grup");
  if (!govde || !sol || !yp || !cubuk || !menu || !btnMenu || !tutamak || !kutu) return;

  // ---- ① Taşıma ----------------------------------------------------------
  var ayirac = document.createElement("div");
  ayirac.id = "panel-ayirac";
  ayirac.appendChild(tutamak);
  govde.insertBefore(ayirac, yp);

  function dugme(id, baslik) {
    var b = document.createElement("button");
    b.type = "button"; b.id = id; b.title = baslik;
    return b;
  }
  var btnYil = dugme("btn-yil", "tarih / şehir"), btnAra = dugme("btn-ara", "tarih / şehir");
  btnAra.setAttribute("aria-label", "tarih / şehir");
  btnAra.textContent = "🔍";
  var yil = el("ustbar-yil");
  btnYil.appendChild(yil);
  function hane() { yil.style.setProperty("--hane", Math.max(4, yil.textContent.length)); }
  hane();
  new MutationObserver(hane).observe(yil, { childList: true, characterData: true, subtree: true });
  cubuk.appendChild(btnYil); cubuk.appendChild(btnAra); cubuk.appendChild(btnMenu);
  document.body.appendChild(menu);

  var grup = document.createElement("div");
  grup.className = "menu-grup"; grup.id = "mg-telefon";
  menu.insertBefore(grup, el("mg-kesfet"));
  grup.appendChild(el("ucus-grup"));
  // Dil seçiciyi js/ceviri.js DOMContentLoaded'da kurar (bizden önce kayıtlı dinleyici) → sonra taşınır.
  function dilTasi() { var d = el("dil-secici"); if (d) grup.insertBefore(d, grup.firstChild); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", dilTasi); else dilTasi();
  // Menü yalnız doğrudan <button> tıklamasında kapanıyor; bu düğmenin içi <span>.
  el("btn-ucus-ayar").addEventListener("click", function () { menu.classList.add("gizli"); });

  // ---- ② Çizgi ve üç durak -----------------------------------------------
  var DURAKLAR = ["yazi", "yari", "harita"];   // haritanın büyüme sırası
  function yatayMi() { return !!window.ATLAS_YATAY; }   // index.html başı: cihazın yönü (klavye etkilemez)
  var durak = "yari", acikDurak = "yari";
  // Dar yatay ekranda (667 px) "yazı büyük" ile "yarı" arasında 27 px kalıyordu: orada iki durak.
  function duraklar() { return yatayMi() && govde.clientWidth < 780 ? ["yari", "harita"] : DURAKLAR; }
  function anahtar() { return yatayMi() ? "panelDurakYatay" : "panelDurakDikey"; }
  function durakUygula(d, kaydet) {
    if (duraklar().indexOf(d) < 0) d = "yari";
    durak = d;
    if (d !== "harita") acikDurak = d;
    govde.setAttribute("data-durak", d);
    if (kaydet) try { localStorage.setItem(anahtar(), d); } catch (e) { /* özel pencere */ }
    panelKademeUygula(d === "harita" ? "kapali" : "genis");   // etiket + harita.resize
  }
  function kayitliDurak() {
    var d = null;
    try { d = localStorage.getItem(anahtar()); } catch (e) { /* özel pencere */ }
    // İlk açılış: dikeyde yarı yarıya; yatayda tam harita (Emre, 21 Aralık 2026).
    durakUygula(d || (yatayMi() ? "harita" : "yari"), false);
  }
  kayitliDurak();
  window.addEventListener("atlas-yon", kayitliDurak);

  // Haritanın üç duraktaki boyu (px) — css/telefon.css'teki oranların aynısı.
  function boylar() {
    var g = govde.getBoundingClientRect(), a = ayirac.getBoundingClientRect(), T;
    if (yatayMi()) {
      T = g.width - a.width;
      return { harita: T, yari: T / 2, yazi: duraklar().length < 3 ? T / 2 : Math.max(T * 0.36, 300) };
    }
    T = g.height - a.height - cubuk.getBoundingClientRect().height;
    return { harita: T - el("sekme-bar").getBoundingClientRect().height, yari: T / 2, yazi: T * 0.26 };
  }

  // Sürüklerken harita yeniden boyutlanmaz: çizgi ile panel yalnız kayar (transform); bırakınca
  // durak bir kez uygulanır ve harita bir kez boyutlanır.
  var sur = null, tiklamaYut = false;
  ayirac.addEventListener("pointerdown", function (e) {
    if (e.button) return;
    var b = boylar();
    sur = { id: e.pointerId, bas: yatayMi() ? e.clientX : e.clientY, yatay: yatayMi(), b: b, ilk: b[durak], fark: 0, oldu: false };
    tiklamaYut = false;
    try { ayirac.setPointerCapture(e.pointerId); } catch (x) { /* eski tarayıcı */ }
  });
  ayirac.addEventListener("pointermove", function (e) {
    if (!sur || e.pointerId !== sur.id) return;
    var f = (sur.yatay ? e.clientX : e.clientY) - sur.bas;
    if (!sur.oldu && Math.abs(f) < 7) return;
    if (!sur.oldu) { sur.oldu = true; govde.classList.add("surukleniyor"); }
    sur.fark = Math.max(sur.b.yazi, Math.min(sur.b.harita, sur.ilk + f)) - sur.ilk;
    var t = sur.yatay ? "translateX(" + sur.fark + "px)" : "translateY(" + sur.fark + "px)";
    ayirac.style.transform = t; yp.style.transform = t;
  });
  function birak(e) {
    if (!sur || e.pointerId !== sur.id) return;
    var s = sur; sur = null;
    ayirac.style.transform = ""; yp.style.transform = "";
    govde.classList.remove("surukleniyor");
    if (!s.oldu) return;                       // dokunma: aşağıdaki click
    tiklamaYut = true;
    setTimeout(function () { tiklamaYut = false; }, 350);
    if (e.type === "pointercancel") return;
    var yer = s.ilk + s.fark, yeni = durak, en = Infinity;
    duraklar().forEach(function (d) { var u = Math.abs(s.b[d] - yer); if (u < en) { en = u; yeni = d; } });
    if (yeni === durak && Math.abs(s.fark) > 36) yeni = komsu(s.fark > 0 ? 1 : -1);   // kısa itiş de sayılır
    if (yeni !== durak) durakUygula(yeni, true);
  }
  ayirac.addEventListener("pointerup", birak);
  ayirac.addEventListener("pointercancel", birak);
  function komsu(yon) { var l = duraklar(); return l[Math.max(0, Math.min(l.length - 1, l.indexOf(durak) + yon))]; }
  // Dokunma (ya da Enter/Boşluk): kronolojiyi gizle / göster.
  ayirac.addEventListener("click", function () {
    if (tiklamaYut) { tiklamaYut = false; return; }
    durakUygula(durak === "harita" ? acikDurak : "harita", true);
  });
  tutamak.addEventListener("keydown", function (e) {
    var yon = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!yon) return;
    e.preventDefault(); e.stopPropagation();   // belge düzeyindeki ←/→ günü değiştirmesin
    durakUygula(komsu(yon), true);
  });
  // Dikeyde harita büyükken görünen sekme satırına dokununca panel açılır.
  el("sekme-bar").addEventListener("click", function () { if (durak === "harita") durakUygula(acikDurak, true); });

  // Seçili madde görünür kalsın (1 Ocak 2027): gizli listenin yüksekliği 0'dır, app.js'in kaydırması ölçemez.
  // Liste görünür OLUNCA (döndürme, çizgiyle açma, sekme) başa hizalanır; zaten açıkken yalnız boyu değişip
  // madde dışarıda kaldıysa hizalanır, kullanıcı listeyi elle kaydırdıysa dokunulmaz.
  var liste = el("olay-listesi"), oncekiBoy = 0, elleSatir = null;
  function seciliSatir() { return liste.querySelector(".simdiki"); }
  function elleKaydi() { elleSatir = seciliSatir(); }      // seçim değişince geçersizleşir
  liste.addEventListener("touchmove", elleKaydi, { passive: true });
  liste.addEventListener("wheel", elleKaydi, { passive: true });
  if (typeof ResizeObserver !== "undefined") new ResizeObserver(function () {
    var boy = liste.clientHeight, once = oncekiBoy;
    oncekiBoy = boy;
    if (!boy || boy === once) return;
    var s = seciliSatir();
    if (!s) return;
    if (once) {
      if (s === elleSatir) return;
      var k = liste.getBoundingClientRect(), r = s.getBoundingClientRect();
      if (r.top >= k.top - 1 && r.bottom <= k.bottom + 1) return;
    }
    elleSatir = null;
    _listeBasaHizala(liste, s);                            // js/app.js
  }).observe(liste);

  // ---- ③ Tarih / şehir kutusu --------------------------------------------
  var giris = el("yer-ara-giris"), durum = el("tarihe-git-durum"), kapanma = null, sonBlur = 0;
  function aramaAcik() { return kutu.classList.contains("acik"); }
  function aramaAc(sayi) {
    clearTimeout(kapanma);
    menu.classList.add("gizli");
    durum.textContent = "";
    giris.value = "";
    giris.setAttribute("inputmode", sayi ? "decimal" : "search");
    kutu.classList.add("acik");
    boyOlc();
    giris.focus();
  }
  function aramaKapat() { clearTimeout(kapanma); kutu.classList.remove("acik"); if (document.activeElement === giris) giris.blur(); }
  btnYil.addEventListener("click", function () { aramaAc(true); });
  btnAra.addEventListener("click", function () { aramaAc(false); });
  // Şehir seçilince, tarihe gidilince ve Esc'te mevcut kod kutudan odağı alır → kutu kapanır.
  giris.addEventListener("blur", function () {
    sonBlur = Date.now();
    clearTimeout(kapanma);
    kapanma = setTimeout(function () { if (document.activeElement !== giris) aramaKapat(); }, 160);
  });
  document.addEventListener("pointerdown", function (e) { if (aramaAcik() && !kutu.contains(e.target)) aramaKapat(); }, true);
  // Uyarı ("tarih anlaşılmadı", "atlas … arasını kapsıyor") kutunun altında okunur; "✓" sonucu susar.
  new MutationObserver(function () {
    var m = durum.textContent;
    if (!m || m.charAt(0) === "✓" || Date.now() - sonBlur > 10000) return;
    kutu.classList.add("acik");
    clearTimeout(kapanma);
    kapanma = setTimeout(aramaKapat, 7000);
  }).observe(durum, { childList: true, characterData: true, subtree: true });
  // Öneri listesi klavyenin ÜSTÜNDE kalan alana sığar.
  function boyOlc() {
    var v = window.visualViewport;
    if (v && aramaAcik()) kutu.style.setProperty("--gorunen", Math.round(v.height) + "px");
  }
  if (window.visualViewport) window.visualViewport.addEventListener("resize", boyOlc);
})();
