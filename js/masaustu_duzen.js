// ═══ MASAÜSTÜ DÜZENİ — üst çubuk yok, tek alt satır, sürgü tutamağı (Emre, 2 Ocak 2027) ═══
// Yalnız masaüstü görünümünde çalışır (telefonun karşılığı: js/telefon_duzen.js).
// Öğeler KOPYALANMAZ, TAŞINIR: id'ler ve dinleyiciler aynen çalışır. Yerleşim: css/style.css "MASAÜSTÜ DÜZENİ".
//   · Harita içi: sol üst ☰ Butonlar · üst orta tarih (panel kapalıyken madde başlığı da) · sağ üst + / −
//   · Alt satır: ⏮ ▶ ⏭ · ⚙ (oynatma ve uçuş) · tarih · şehir · YIL
//   · #panel-ayirac: harita ile kronoloji arasındaki sürgü; sürükle = genişlik, tıkla = kapat / aç
// app.js'ten SONRA yüklenir (panelKademeUygula'yı kullanır).
(function () {
  "use strict";
  if (window.ATLAS_TELEFON) return;
  function el(id) { return document.getElementById(id); }
  var govde = el("govde"), sol = el("sol-govde"), yp = el("yanpanel"), cubuk = el("zamanbar"),
      menu = el("menu-butonlar"), tutamak = el("btn-panel"), ucus = el("ucus-grup"), ileri = el("btn-ileri");
  if (!govde || !sol || !yp || !cubuk || !menu || !tutamak || !ucus || !ileri) return;

  // ---- ① Taşıma ----------------------------------------------------------
  ["btn-menu", "menu-butonlar", "ustbar-orta", "yakin-grup"].forEach(function (id) { var e = el(id); if (e) sol.appendChild(e); });
  cubuk.insertBefore(ucus, ileri.nextSibling);
  cubuk.appendChild(el("ustbar-yil"));
  // Dil seçiciyi js/ceviri.js DOMContentLoaded'da kurar (bizden önce kayıtlı dinleyici) → sonra taşınır.
  function dilTasi() { var d = el("dil-secici"), g = el("mg-dil"); if (d && g) g.appendChild(d); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", dilTasi); else dilTasi();

  // Uçuş ayarları menüde de bulunur (alt satırdaki ⚙ ile aynı pencere).
  var mg = el("mg-gezinti"), ayar = el("btn-genel-ayar");
  if (mg && ayar) {
    var u = document.createElement("button");
    u.type = "button"; u.id = "btn-ucus-menu"; u.textContent = "✈ Oynatma ve uçuş ayarları";
    u.addEventListener("click", function () { el("btn-ucus-ayar").click(); });
    mg.insertBefore(u, ayar.nextSibling);
  }

  var ayirac = document.createElement("div");
  ayirac.id = "panel-ayirac";
  ayirac.title = "Sürükleyin: genişlik · Tıklayın: kronolojiyi kapat / aç";
  ayirac.appendChild(tutamak);
  govde.insertBefore(ayirac, yp);

  // ---- ② Sürgü -----------------------------------------------------------
  var EN_AZ = 300, acik = true, px = 0;
  function oku(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function yaz(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* özel pencere */ } }
  function enCok() { return Math.max(EN_AZ, govde.clientWidth * 0.6); }
  function uygula() {
    if (px) govde.style.setProperty("--panel-genis", Math.round(Math.min(px, enCok())) + "px");
    panelKademeUygula(acik ? "genis" : "kapali");   // etiket + harita.resize
  }
  function kaydet() { yaz("panelKademe", acik ? "genis" : "kapali"); if (px) yaz("panelPx", String(Math.round(px))); }
  px = +oku("panelPx") || 0;
  acik = oku("panelKademe") !== "kapali";
  uygula();

  // Sürüklerken harita yeniden boyutlanmaz (yalnız sürgü kayar); bırakınca bir kez boyutlanır.
  var sur = null, yut = false;
  function dar() { return getComputedStyle(govde).flexDirection === "column"; }   // ≤900 px: panel altta, yalnız tıklama
  ayirac.addEventListener("pointerdown", function (e) {
    if (e.button || dar()) return;
    sur = { id: e.pointerId, bas: e.clientX, gen: acik ? yp.getBoundingClientRect().width : 0, yeni: 0, oldu: false };
    yut = false;
    try { ayirac.setPointerCapture(e.pointerId); } catch (x) { /* eski tarayıcı */ }
  });
  ayirac.addEventListener("pointermove", function (e) {
    if (!sur || e.pointerId !== sur.id) return;
    var f = e.clientX - sur.bas;
    if (!sur.oldu && Math.abs(f) < 5) return;
    sur.oldu = true;
    sur.yeni = Math.max(0, Math.min(enCok(), sur.gen - f));
    ayirac.classList.add("surukleniyor");
    ayirac.style.transform = "translateX(" + (sur.gen - sur.yeni) + "px)";
  });
  function birak(e) {
    if (!sur || e.pointerId !== sur.id) return;
    var s = sur; sur = null;
    ayirac.classList.remove("surukleniyor");
    ayirac.style.transform = "";
    if (!s.oldu) return;
    yut = true; setTimeout(function () { yut = false; }, 300);
    if (e.type === "pointercancel") return;
    acik = s.yeni > EN_AZ / 2;                       // yarıdan fazla kapatıldıysa kapanır
    if (acik) px = Math.max(EN_AZ, s.yeni);
    uygula(); kaydet();
  }
  ayirac.addEventListener("pointerup", birak);
  ayirac.addEventListener("pointercancel", birak);
  ayirac.addEventListener("click", function () {     // tutamakta Enter / Boşluk da buraya düşer
    if (yut) { yut = false; return; }
    acik = !acik; uygula(); kaydet();
  });
})();
