/* ═══ KRONOATLAS — SERVİS İŞÇİSİ (P1 hızlandırma, 16 Kasım 2026) ══════════════
   NEDEN: GitHub Pages `Cache-Control: max-age=600` verir (değiştirilemez) ve site
   ilk açılışta ~11 MB, arka planda ~50 MB (devlet_parcalar/donem_parcalar) indirir.
   Tarayıcı önbelleği 10 dakikada bayatlar; ikinci ziyaret baştan indirir.
   Bu işçi sürümlü adresleri (`?v=…`) ÖMÜR BOYU önbellekler: ikinci ziyaret ağa
   ~hiç çıkmaz. Sürüm damgası (index.html `?v=rNN`) her yayında değişir ⇒ eski
   kopya ASLA yeni içerik yerine servis edilmez.
   KURAL: ① index.html (gezinme) ÖNCE AĞ, çevrimdışıysa kopya — yayın anında görünür.
          ② `?v=` taşıyan aynı-köken dosyalar + sürümlü CDN (unpkg, jsdelivr) ÖNCE ÖNBELLEK.
          ③ Öteki aynı-köken GET (manifest, ikon) önbellekten gelir, arkadan tazelenir.
          ④ Harita karoları ve başka kökenler: DOKUNULMAZ.
   GENEL DAMGA → İÇERİK DAMGASI (25 Aralık 2026): app.js tembel dosyaları
   `?v=<window.SURUM>` ile ister ve SURUM her yayında değişir ⇒ değişmeyen dosya da
   her yayında yeniden iniyordu. `data/damga_dizin.json` (arac/surum_damgala.py --yayin)
   o dosyaların içerik damgasını verir; istek `?v=<içerik damgası>` adresine çevrilir.
   Yalnız dizinin `surum`u isteğin `?v=`siyle AYNIYSA çevrilir (sayfa ile dizin aynı
   yayından); dizin yoksa, uymuyorsa ya da dosya dizinde yoksa eski davranış sürer.
   Aynı yol için yeni `?v=` gelince eski sürüm silinir (önbellek şişmez).
   Hata olursa her yol AĞA düşer — işçi siteyi bozamaz. */
var SURUM_ADI = "kronoatlas-v1";
var CDN = ["unpkg.com", "cdn.jsdelivr.net"];

self.addEventListener("install", function () { self.skipWaiting(); });
self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (adlar) {
      return Promise.all(adlar.filter(function (a) { return a !== SURUM_ADI; })
        .map(function (a) { return caches.delete(a); }));
    }).then(function () { return self.clients.claim(); })
  );
});

function sil_eski(cache, url) {
  // Aynı yolun başka ?v= sürümlerini sil.
  return cache.keys().then(function (anahtarlar) {
    return Promise.all(anahtarlar.filter(function (k) {
      var u = new URL(k.url);
      return u.origin === url.origin && u.pathname === url.pathname && k.url !== url.href;
    }).map(function (k) { return cache.delete(k); }));
  });
}

var dizinSoz = null;                                          // her gezinmede (index.html) tazelenir
function damgaDizini() {
  if (!dizinSoz) {
    dizinSoz = fetch(new URL("data/damga_dizin.json", self.registration.scope).href, { cache: "no-cache" })
      .then(function (y) { return y.ok ? y.json() : null; })
      .catch(function () { return null; });
  }
  return dizinSoz;
}
function icerikAdresi(url) {                                  // → içerik damgalı adres | null
  var kok = new URL(self.registration.scope);
  if (url.origin !== kok.origin || url.pathname.indexOf(kok.pathname) !== 0) return Promise.resolve(null);
  return damgaDizini().then(function (z) {
    if (!z || !z.d || url.searchParams.get("v") !== z.surum) return null;
    var yol = url.pathname.slice(kok.pathname.length);
    if (!Object.prototype.hasOwnProperty.call(z.d, yol)) return null;
    var y = new URL(url.href);
    y.search = "?v=" + z.d[yol];
    return y;
  }).catch(function () { return null; });
}

function onceOnbellek(istek, url) {
  return caches.open(SURUM_ADI).then(function (cache) {
    return cache.match(istek).then(function (kayit) {
      if (kayit) return kayit;
      return icerikAdresi(url).then(function (y) {
        // Ağ isteği SAYFANIN adresiyle yapılır, içerik damgalı adresle SAKLANIR: ilk ziyarette işçi
        // devreye girmeden inen dosya tarayıcının HTTP önbelleğinden (ya da 304'le) gelsin.
        return y ? agdanSakla(cache, istek, y, y.href) : agdanSakla(cache, istek, url, istek);
      });
    });
  });
}

function agdanSakla(cache, istek, url, anahtar) {
    return cache.match(anahtar).then(function (kayit) {
      if (kayit) return kayit;
      return fetch(istek).then(function (yanit) {
        if (yanit && yanit.ok && yanit.type !== "opaque") {
          var kopya = yanit.clone();
          cache.put(anahtar, kopya).then(function () { return sil_eski(cache, url); }).catch(function () { /* kota */ });
        }
        return yanit;
      });
    });
}

function onceAg(istek) {
  return fetch(istek).then(function (yanit) {
    if (yanit && yanit.ok) {
      var kopya = yanit.clone();
      caches.open(SURUM_ADI).then(function (c) { return c.put(istek, kopya); }).catch(function () { /* kota */ });
    }
    return yanit;
  }).catch(function () {
    return caches.match(istek).then(function (k) { if (k) return k; throw new Error("çevrimdışı"); });
  });
}

function eskiyiVerYenile(istek) {
  return caches.open(SURUM_ADI).then(function (cache) {
    return cache.match(istek).then(function (kayit) {
      var ag = fetch(istek).then(function (yanit) {
        if (yanit && yanit.ok) cache.put(istek, yanit.clone()).catch(function () { /* kota */ });
        return yanit;
      }).catch(function () { return kayit; });
      return kayit || ag;
    });
  });
}

self.addEventListener("fetch", function (e) {
  var istek = e.request;
  if (istek.method !== "GET") return;
  var url;
  try { url = new URL(istek.url); } catch (x) { return; }
  var ayniKoken = url.origin === self.location.origin;
  var cdn = CDN.indexOf(url.hostname) >= 0;
  if (!ayniKoken && !cdn) return;                              // ④ karolar vb.
  if (istek.headers.has("range")) return;                      // kısmi istek: dokunma

  if (ayniKoken && istek.mode === "navigate") {                // ① index.html
    dizinSoz = null;
    e.respondWith(onceAg(istek));
    return;
  }
  if (cdn || url.search.indexOf("v=") >= 0) {                  // ② sürümlü
    e.respondWith(onceOnbellek(istek, url).catch(function () { return fetch(istek); }));
    return;
  }
  if (ayniKoken && url.pathname.indexOf("sw.js") < 0) {        // ③ öteki
    e.respondWith(eskiyiVerYenile(istek).catch(function () { return fetch(istek); }));
  }
});
