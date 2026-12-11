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
  var SIFAT = ["Mavi", "Kızıl", "Yeşil", "Altın", "Gümüş", "Beyaz", "Kara", "Mor", "Turuncu", "Lacivert", "Bakır", "Sedef",
    "Sakin", "Hızlı", "Uzak", "Eski", "Yeni", "Gezgin", "Sessiz", "Parlak", "Yüce", "Derin", "Çevik", "Sabırlı"];
  var AD = ["Kadırga", "Pusula", "Kervan", "Kule", "Köprü", "Fener", "Liman", "Hisar", "Çınar", "Kartal", "Turna", "Ceylan",
    "Aslan", "Lale", "Yelken", "Harita", "Usturlap", "Kandil", "Çeşme", "Sancak", "Nehir", "Dağ", "Ada", "Yıldız"];
  function takmaAd(no) {
    var h = 2166136261, i;
    for (i = 0; i < no.length; i++) { h ^= no.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
    return SIFAT[h % 24] + " " + AD[Math.floor(h / 24) % 24] + " " + (10 + Math.floor(h / 576) % 90);
  }
  function kisiAdi(x) { return x.kullanici ? "@" + x.kullanici : takmaAd(String(x.kisi)); }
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
  function ozetBilgi(x) {
    return [x.ulke ? ulkeAdi(x.ulke) : null, x.cihaz ? CIHAZ_AD[x.cihaz] || x.cihaz : null,
      x.isletim ? ISLETIM_AD[x.isletim] || x.isletim : null, x.tarayici ? TARAYICI_AD[x.tarayici] || x.tarayici : null, x.dil].filter(Boolean).join(" · ");
  }
  function kisiListesi(k) {
    var kutu = el("section", "kutu kisiler");
    kutu.appendChild(el("h2", null, "Ziyaretçiler"));
    if (k.hata) { kutu.appendChild(el("div", "hata", "Kişi listesi alınamadı: " + k.hata)); return kutu; }
    var sat = k.satirlar || [];
    var cubuk = el("div", "arac"), yer = el("div", "tablo-kap");
    [["hepsi", "Hepsi"], ["donen", "Tekrar gelenler"], ["uye", "Üyeler"], ["anonim", "Anonimler"]].forEach(function (p) {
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
        return true;
      });
      if (!s.length) { yer.appendChild(el("div", "bos", "Bu süzgeçte kimse yok.")); return; }
      var t = el("table", "tablo"), h = el("tr");
      ["Kişi", "Son geliş", "Ziyaret", "Toplam süre", "Tıklama", "İlk geliş", "Bilgi"].forEach(function (b) { h.appendChild(el("th", null, b)); });
      var th = el("thead"), tb = el("tbody"); th.appendChild(h); t.appendChild(th); t.appendChild(tb);
      s.forEach(function (x) {
        var r = el("tr"), ad = el("td"), b = el("button", "baglanti", kisiAdi(x));
        b.title = "Geçmiş ziyaretlerini aç";
        b.addEventListener("click", function () { location.hash = "kisi=" + x.kisi; });
        ad.appendChild(b); ad.appendChild(el("small", null, " " + String(x.kisi).slice(0, 4)));
        r.appendChild(ad);
        [tarihYaz(x.son), sayi(x.ziyaret), sureYaz(x.kalma_sn), sayi(x.tik), tarihYaz(x.ilk), ozetBilgi(x)]
          .forEach(function (d) { r.appendChild(el("td", null, d)); });
        tb.appendChild(r);
      });
      yer.appendChild(t);
      if (sat.length >= 300) yer.appendChild(el("p", "bilgi", "Yalnız en son gelen 300 kişi listelenir."));
    }
    kutu.appendChild(cubuk); kutu.appendChild(yer); doldur();
    return kutu;
  }

  var OLAY_AD = { acilis: "Siteyi açtı", madde: "Maddeye baktı", oynat: "Oynat'a bastı", ucus: "Uçuş kipi", dil: "Dil", sayfa: "Sayfa" };
  function kisiKarti(k) {
    temizle(govde);
    var geri = el("button", null, "← Listeye dön");
    geri.addEventListener("click", function () { location.hash = ""; });
    var arac = el("div", "arac"); arac.appendChild(geri); govde.appendChild(arac);
    govde.appendChild(el("h2", "kisi-ad", kisiAdi(k)));
    govde.appendChild(el("p", "bilgi", (k.eposta ? k.eposta + " · " : k.kullanici ? "" : "Anonim (takma ad, numaradan üretilir) · ") + "numara: " + k.kisi));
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
        var b = el("button", "baglanti", takmaAd(no)); b.addEventListener("click", function () { location.hash = "kisi=" + no; });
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

  function ciz(o, kisiler) {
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
    govde.appendChild(kisiListesi(kisiler));

    var iz = el("div", "izgara");
    iz.appendChild(liste("Kaç kez geldiler (kişi sayısı)", o.siklik, function (x) { return x.ad; }, function (x) { return x.kisi; }));
    iz.appendChild(liste("Günlük tekil ziyaretçi", o.gunluk, function (x) { return x.gun; }, function (x) { return x.ziyaretci; }, null, true));
    iz.appendChild(liste("Nereden geldiler (kişi sayısı)", o.kaynak, function (x) { return kaynakYaz(x.ad); }, function (x) { return x.kisi; }, null, true));
    iz.appendChild(liste("Sonuç vermeyen aramalar (kişi sayısı)", o.bosarama, function (x) { return aramaYaz(x.ad); }, function (x) { return x.kisi; }, null, true));
    iz.appendChild(liste("Ülke (kaba)", o.ulke, function (x) { return ulkeAdi(x.ad); }, function (x) { return x.kisi; }));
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
      "Ülke ve cihaz sayıları tekil kişi sayısıdır; çerezini silen ya da başka tarayıcıdan gelen yeni kişi sayılır. " +
      "Üye olma oranı: istatistiğe izin veren ve dönem başında üye olmayan kişilerden kaçının hesap açtığı. Yeni hesap sayısı izin vermeyenleri de kapsar.");
    govde.appendChild(not);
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
    var cevap = await Promise.all(no ? [sb.rpc("ziyaret_kisi", { p_kisi: no })]
      : [sb.rpc("ziyaret_ozet", { p_gun: gun }), sb.rpc("ziyaret_kisiler", { p_gun: gun })]);
    if (benim !== sira) return;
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
