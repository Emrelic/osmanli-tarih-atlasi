/* NEHIR-GECIT-1223: nehir geçiş noktaları katmanı (PROTOTİP). Yalnız `?nehirgecit=1` ile yüklenir
   (app.js sonundaki küçük yükleyici); varsayılan kapalı ⇒ yayında yük sıfır. Şema: denetim/NEHIR-GECIT-1223/TASARIM.md */
(function () {
  var TUR_RENK = { kopru: "#8b4513", sigliktir: "#2e8b57", feribot: "#1f6fb2", ordu: "#c0392b", ticaret: "#b8860b" };
  var TUR_AD = { kopru: "Köprü", sigliktir: "Sığlık/geçit", feribot: "Feribot/kayık", ordu: "Ordu geçişi", ticaret: "Ticaret geçidi" };
  function kaynakOku() {
    var h = [];
    Object.keys(window).forEach(function (k) {
      if (k.indexOf("NEHIR_GECIT_") === 0 && Array.isArray(window[k])) h = h.concat(window[k]);
    });
    return h;
  }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function kur() {
    var m = window.harita;
    var veri = kaynakOku();
    if (!m || !veri.length) { console.warn("Atlas: nehir geçiş verisi/harita yok"); return; }
    var fc = { type: "FeatureCollection", features: veri.map(function (g) {
      return { type: "Feature", geometry: { type: "Point", coordinates: g.ll }, properties: {
        id: g.id, ad: g.ad, nehir: g.nehir, tur: g.tur, f: g.f || "", t: g.t || "", hassas: g.hassas || "",
        kunye: g.kunye || "", kaynak: g.kaynak || "", onem: g.onem || 3 } };
    }) };
    m.addSource("nehir-gecit", { type: "geojson", data: fc });
    var renk = ["match", ["get", "tur"]];
    Object.keys(TUR_RENK).forEach(function (k) { renk.push(k, TUR_RENK[k]); });
    renk.push("#555");
    // önem 1: zoom ≥2 · önem 2: ≥4.5 · önem 3: ≥6.5
    m.addLayer({ id: "nehir-gecit", type: "circle", source: "nehir-gecit",
      filter: ["any", ["==", ["get", "onem"], 1],
        ["all", ["==", ["get", "onem"], 2], [">=", ["zoom"], 4.5]],
        ["all", ["==", ["get", "onem"], 3], [">=", ["zoom"], 6.5]]],
      paint: { "circle-radius": ["interpolate", ["linear"], ["zoom"], 2, 3, 8, 7],
               "circle-color": renk, "circle-stroke-color": "#fff", "circle-stroke-width": 1.2 } });
    m.on("click", "nehir-gecit", function (e) {
      var p = e.features[0].properties;
      var don = p.f ? p.f + (p.t ? " → " + p.t : "") + (p.hassas ? " (" + p.hassas + ")" : "") : "—";
      new maplibregl.Popup({ maxWidth: "320px" }).setLngLat(e.features[0].geometry.coordinates).setHTML(
        "<b>" + esc(p.ad) + "</b><br>Nehir: " + esc(p.nehir) + " · " + esc(TUR_AD[p.tur] || p.tur) +
        "<br>Dönem: " + esc(don) + "<br>" + esc(p.kunye) + "<br><small>Kaynak: " + esc(p.kaynak) + "</small>").addTo(m);
    });
    m.on("mouseenter", "nehir-gecit", function () { m.getCanvas().style.cursor = "pointer"; });
    m.on("mouseleave", "nehir-gecit", function () { m.getCanvas().style.cursor = ""; });
  }
  var dene = 0;
  (function bekle() {
    var m0 = window.harita;
    if (!m0 || !m0.isStyleLoaded || !m0.isStyleLoaded()) { if (dene++ < 120) setTimeout(bekle, 500); return; }
    kur();
  })();
})();
