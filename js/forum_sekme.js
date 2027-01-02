// ═══ FORUM SEKMESİ — Kronoloji / Detay / Ek okuma / Forum (Emre, 3 Ocak 2027) ═══
// Açık maddenin forum konularını listeler; "konu aç" düğmesi forumu o maddeye bağlı yeni konuyla açar.
//   · Madde kimliği "t|Türkçe başlık" (konular.baglam_madde, en çok 200 harf); başlık sonradan değişirse
//     konu kaybolmaz: aynı günün konuları altta ayrıca listelenir (konular.baglam_tarih).
//   · Sekme açılmadıkça hiçbir istek atılmaz. Yalnız OKUR; yazma forum sayfasındadır (kurallar veritabanında).
//   · Kullanıcı metni textContent ile basılır, innerHTML'e girmez.
// Sekme durumu js/app.js sekmeKur'dadır; burası yalnız içeriği çizer. app.js açılan maddeyi maddeAcildi ile bildirir.
(function () {
  "use strict";
  var kutu = document.getElementById("forum-sekme");
  if (!kutu) return;
  var madde = null, acik = false, cizilen = null, onbellek = {}, ayarSozu = null;

  function el(ad, sinif, metin) {
    var e = document.createElement(ad);
    if (sinif) e.className = sinif;
    if (metin != null) e.textContent = metin;
    return e;
  }
  function kimlik(m) { return (m.t + "|" + (m.b_tr || m.b || "")).slice(0, 200); }
  function gunTam(t) { return /^\d{4}-\d{2}-\d{2}$/.test(t || "") ? t : null; }   // veritabanı alanı: MS, tam gün
  function ayar() {
    if (window.FORUM_AYAR) return Promise.resolve(window.FORUM_AYAR);
    return ayarSozu || (ayarSozu = new Promise(function (ok, red) {
      var s = document.createElement("script");
      s.src = "forum/ayar.js?v=f1a";
      s.onload = function () { ok(window.FORUM_AYAR); };
      s.onerror = function () { ayarSozu = null; red(new Error("ayar")); };
      document.head.appendChild(s);
    }));
  }
  function konulariGetir(m) {
    return ayar().then(function (a) {
      if (!a || !a.url) throw new Error("ayar");
      function sor(alan, deger) {
        return fetch(a.url + "/rest/v1/konular?select=id,baslik,mesaj_sayisi,son_etkinlik,baglam_madde,yazar:profiller(kullanici_adi,gorunen_ad)" +
          "&silindi=eq.false&order=son_etkinlik.desc&limit=50&" + alan + "=eq." + encodeURIComponent(deger),
          { headers: { apikey: a.anonAnahtar } })
          .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); });
      }
      var k = kimlik(m), g = gunTam(m.t);
      return Promise.all([sor("baglam_madde", k), g ? sor("baglam_tarih", g) : []]).then(function (c) {
        return { bu: c[0], gun: c[1].filter(function (x) { return x.baglam_madde !== k; }) };
      });
    });
  }
  function yeniKonuAdresi(m) {
    var q = new URLSearchParams(), g = gunTam(m.t);
    if (g) q.set("tarih", g);
    q.set("madde", kimlik(m));
    q.set("etiket", m.b_tr || m.b || "");
    try {
      var c = harita.getCenter().wrap();
      q.set("lng", c.lng.toFixed(4)); q.set("lat", c.lat.toFixed(4)); q.set("z", harita.getZoom().toFixed(1));
    } catch (e) { /* konumsuz açılır */ }
    return "forum/#/yeni/" + (m._devletMaddesi ? 3 : 2) + "?" + q.toString();   // 2 Osmanlı Tarihi · 3 Dünya Tarihi; formda değiştirilebilir
  }
  function bag(adres, sinif, metin) {
    var a = el("a", sinif, metin);
    a.href = adres; a.target = "_blank"; a.rel = "noopener";   // harita olduğu yerde kalsın
    return a;
  }
  function liste(konular) {
    var ul = el("ul", "fs-liste");
    konular.forEach(function (k) {
      var li = el("li"), y = k.yazar || {};
      li.appendChild(bag("forum/#/k/" + encodeURIComponent(k.id), "fs-konu", k.baslik));
      var alt = el("div", "fs-alt", (y.gorunen_ad || y.kullanici_adi || "") + " · " + k.mesaj_sayisi + " cevap");
      alt.setAttribute("data-ceviri-yok", "");
      li.appendChild(alt);
      ul.appendChild(li);
    });
    return ul;
  }
  function ciz() {
    if (!acik) return;
    var m = madde, k = m ? kimlik(m) : "";
    if (k === cizilen) return;
    cizilen = k;
    kutu.textContent = "";
    if (!m) {
      kutu.appendChild(el("p", "fs-not", "Kronoloji listesinden bir madde seçin; o olayın forum konuları burada görünür."));
      kutu.appendChild(bag("forum/", "fs-tum", "Forumun tamamı"));
      return;
    }
    kutu.appendChild(el("h3", "fs-baslik", m.b || m.b_tr));
    kutu.appendChild(bag(yeniKonuAdresi(m), "fs-ac", "💬 Bu olay hakkında konu aç"));
    var govde = el("div", "fs-govde");
    govde.setAttribute("aria-live", "polite");
    govde.appendChild(el("p", "fs-not", "Konular getiriliyor…"));
    kutu.appendChild(govde);
    kutu.appendChild(bag("forum/", "fs-tum", "Forumun tamamı"));
    function yaz(s) {
      if (cizilen !== k) return;                 // bu arada başka maddeye geçildi
      govde.textContent = "";
      if (s.bu.length) govde.appendChild(liste(s.bu));
      else govde.appendChild(el("p", "fs-not", "Bu olay hakkında henüz konu yok. İlk konuyu siz açın."));
      if (s.gun.length) { govde.appendChild(el("h4", "fs-ara", "Aynı günün öteki konuları")); govde.appendChild(liste(s.gun)); }
    }
    var o = onbellek[k];
    if (o && Date.now() - o.z < 60000) { yaz(o.s); return; }
    // Oynatırken hızla geçilen maddeler için istek atılmaz.
    setTimeout(function () {
      if (cizilen !== k || !acik) return;
      konulariGetir(m).then(function (s) { onbellek[k] = { z: Date.now(), s: s }; yaz(s); }, function () {
        if (cizilen !== k) return;
        cizilen = null;                          // sekmeye yeniden basınca bir daha denensin
        govde.textContent = "";
        govde.appendChild(el("p", "fs-not", "Forum konuları şu an getirilemedi. Biraz sonra yeniden deneyin."));
      });
    }, 400);
  }
  window.FORUM_SEKME = {
    maddeAcildi: function (m) { madde = m || null; ciz(); },
    goster: function (a) { if (acik && !a) cizilen = null; acik = a; if (a) ciz(); }
  };
  if (window._sonAcilanMadde) madde = window._sonAcilanMadde;
  if (document.getElementById("yanpanel").classList.contains("sekme-forum")) window.FORUM_SEKME.goster(true);
})();
