// HARITA GEZİSİ — mekanik tarama (EMRELİC, 22.12.2026). SALT OKUR; veriye dokunmaz.
// Kullanım: kronoatlas.com'u aç, tarayıcı konsoluna / javascript_tool'a yapıştır.
//   await __yil(1914)      → kaydırıcıyı o yılın 1 Ocak'ına getirir, başlık metnini döndürür
//   __analiz()             → {feat, parts, ov, small, bos}
//   ov    = [çift "A|B", vuruş, oran, [boylam,enlem]] — A'nın dış halka köşelerinden B'nin içine düşenler
//   small = alanı < 0.005 derece² olan parçalar (enklav/ada adayı) — teyit gerekir
//   bos   = kimliğinde BOSLUK geçen dolu çokgen sayısı
// Notlar:
//  * Köşe-içeride sayımı yaklaşıktır (halka başına ≤60 örnek); komşu sınıra tam oturan köşeler alarm verebilir.
//  * Ağır tarihlerde (1500+) bir çağrıda en çok 2 tarih tara; sayfa 45 sn aşarsa donar, betik arkada bitirir.
//  * Kaydırıcıyı döngüyle çok sık oynatma (yalnız __yil ile bir kez).
//  * Çıktı "koşu öncesi" damgalı şüphedir, düzeltme kararı değildir.
(() => {
  const pip = (x, y, r) => { let c = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) { const a = r[i], b = r[j]; if ((a[1] > y) !== (b[1] > y) && x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0]) c = !c } return c };
  const area = r => { let s = 0; for (let i = 0, j = r.length - 1; i < r.length; j = i++) s += (r[j][0] + r[i][0]) * (r[j][1] - r[i][1]); return Math.abs(s / 2) };
  window.__analiz = (kaynak = 'devlet', topN = 10) => {
    const f = window.harita.getSource(kaynak).serialize().data.features;
    const parts = [];
    f.forEach(ft => ft.geometry.coordinates.forEach(poly => {
      if (!poly || !poly[0] || poly[0].length < 4) return; // boş yer tutucular
      const o = poly[0]; let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
      o.forEach(p => { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]) });
      parts.push({ id: ft.properties.id, o, holes: poly.slice(1), b: [x0, y0, x1, y1], a: area(o) });
    }));
    const inside = (x, y, q) => q.b[0] < x && x < q.b[2] && q.b[1] < y && y < q.b[3] && pip(x, y, q.o) && !q.holes.some(h => pip(x, y, h));
    const pairs = {}, loc = {};
    parts.forEach(p => {
      const step = Math.max(1, Math.floor(p.o.length / 60)); p.n = 0;
      for (let k = 0; k < p.o.length; k += step) {
        p.n++; const [x, y] = p.o[k];
        parts.forEach(q => { if (q.id !== p.id && inside(x, y, q)) { const key = p.id + '|' + q.id; pairs[key] = (pairs[key] || 0) + 1; loc[key] = [+x.toFixed(2), +y.toFixed(2)] } });
      }
    });
    const tot = {}; parts.forEach(p => tot[p.id] = (tot[p.id] || 0) + p.n);
    const ov = Object.entries(pairs).map(([k, v]) => [k, v, +(v / tot[k.split('|')[0]]).toFixed(2), loc[k]]).filter(x => x[1] >= 3).sort((a, b) => b[1] - a[1]).slice(0, topN);
    const small = parts.filter(p => p.a < 0.005).map(p => p.id + ':' + p.a.toFixed(4) + '@' + p.o[0].map(v => v.toFixed(1))).slice(0, 8);
    const bos = f.filter(x => /BOSLUK/i.test(x.properties.id) && x.geometry.coordinates.some(p => p && p[0])).length;
    return { feat: f.length, parts: parts.length, ov, small, bos };
  };
  // Belirli devlet kimlikleri için: yalnız o devletin çokgenlerinin vuruşları (grup taraması)
  window.__grup = (kimlikler, esik = 5) => { const a = window.__analiz('devlet', 400); return a.ov.filter(x => x[1] >= esik && kimlikler.some(k => x[0].includes(k))); };
  window.__yil = async (Y, bekle = 4500) => {
    const z = document.getElementById('zaman');
    z.value = Math.round(gunKonum(yilGun(Y)));
    z.dispatchEvent(new Event('input', { bubbles: true }));
    await new Promise(r => setTimeout(r, bekle));
    return [document.getElementById('ustbar-tarih').innerText, z.value];
  };
})();
