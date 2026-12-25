// Tarayicida (index.html acikken) D yaslamasinin GERCEK ciktisini olcer. Kullanim:
//   const r = await (await fetch('denetim/HAT-YASLAMA-1225/olc.js')).text(); eval(r); const S = await olcGun('1990-06-15');
// Her etkin hat boyunca 5 km'de bir ornek; hatta dik +-2,5 km iki yakadaki govde sahibi hattin iki tarafiyla
// (devlet id'si ya da devletler.js harita: anahtari) eslesiyor mu.
// tamam = iki yaka da dogru devlet · bosluk = en az bir yakada hic govde yok · yanlis = bir yakada baska devlet.
// kimliksiz = hattin taraf id'si o gun sahnede hicbir govdeye karsilik gelmeyen kayit sayisi (VERI sorunu).
window.__cap = {};
for (const ad of ["devlet", "osmanli", "vassal"]) {
  const s = harita.getSource(ad);
  if (!s || s.__w) continue;
  const o = s.setData.bind(s);
  s.setData = function (d) { window.__cap[ad] = d; return o(d); };
  s.__w = 1;
}
window.__hm = {};
for (const k of Object.keys(window)) {
  try {
    const v = window[k];
    if (Array.isArray(v) && v.length && v[0] && v[0].id) for (const d of v) if (d && d.id && d.harita) __hm[d.id] = d.harita;
  } catch (e) {}
}
async function olcGun(g) {
  window.__cap = {};
  suanki = gunIdx(g); guncelle();
  for (let i = 0; i < 600; i++) { await new Promise(r => setTimeout(r, 500)); if (!_dYaslaIsi && i > 4) break; }
  await new Promise(r => setTimeout(r, 1000));
  const polys = [];
  for (const ad in __cap) {
    const d = __cap[ad];
    if (!d || !d.features) continue;
    for (const f of d.features) {
      const id = (f.properties && f.properties.id) || (ad === "osmanli" ? "osmanli" : ad);
      const gm = f.geometry; if (!gm) continue;
      const mp = gm.type === "Polygon" ? [gm.coordinates] : gm.coordinates;
      for (const p of mp) {
        let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
        for (const q of p[0]) { if (q[0] < x0) x0 = q[0]; if (q[0] > x1) x1 = q[0]; if (q[1] < y0) y0 = q[1]; if (q[1] > y1) y1 = q[1]; }
        polys.push({ id: id, p: p, x0: x0, y0: y0, x1: x1, y1: y1 });
      }
    }
  }
  const inRing = (x, y, r) => { let c = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) { const a = r[i], b = r[j]; if ((a[1] > y) !== (b[1] > y) && x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; };
  const sahip = (x, y) => {
    const o = [];
    for (const q of polys) {
      if (x < q.x0 || x > q.x1 || y < q.y0 || y > q.y1) continue;
      if (!inRing(x, y, q.p[0])) continue;
      let d = false;
      for (let k = 1; k < q.p.length; k++) if (inRing(x, y, q.p[k])) { d = true; break; }
      if (!d) o.push(q.id);
    }
    return o;
  };
  const gun = gunIdx(g), S = { hat: 0, n: 0, tamam: 0, bosluk: 0, yanlis: 0, hatlar: [], kimliksiz: [] }, toR = Math.PI / 180, OFF = 2.5;
  const ids = new Set(polys.map(q => q.id));
  const e = (X, c) => c.some(z => z && X.includes(z));
  for (const a of _dYaslaAdaylari(gun)) {
    const k = a.kayit, h = k.hat, t = k.taraflar || [];
    if (t.length !== 2) continue;
    if (!t.every(z => ids.has(z) || ids.has(__hm[z]))) S.kimliksiz.push(k.id);
    const c0 = [t[0], __hm[t[0]]], c1 = [t[1], __hm[t[1]]], o = { n: 0, tamam: 0, bosluk: 0, yanlis: 0 };
    let acc = 0, next = 0;
    for (let i = 0; i < h.length - 1; i++) {
      const x0 = h[i][0], y0 = h[i][1], x1 = h[i + 1][0], y1 = h[i + 1][1];
      const dx = (x1 - x0) * Math.cos(y0 * toR) * 111.32, dy = (y1 - y0) * 110.57, L = Math.hypot(dx, dy);
      if (L < 0.01) continue;
      const nx = -dy / L, ny = dx / L;
      while (next <= acc + L) {
        const f = (next - acc) / L, px = x0 + (x1 - x0) * f, py = y0 + (y1 - y0) * f;
        next += 5;
        const ox = nx * OFF / (111.32 * Math.cos(py * toR)), oy = ny * OFF / 110.57;
        const A = sahip(px + ox, py + oy), B = sahip(px - ox, py - oy);
        o.n++;
        if ((e(A, c0) && e(B, c1)) || (e(A, c1) && e(B, c0))) o.tamam++;
        else if (!A.length || !B.length) o.bosluk++;
        else o.yanlis++;
      }
      acc += L;
    }
    S.hatlar.push({ id: k.id, s: a.sinif, t: t.join("|"), n: o.n, tamam: o.tamam, bosluk: o.bosluk, yanlis: o.yanlis });
    S.hat++; S.n += o.n; S.tamam += o.tamam; S.bosluk += o.bosluk; S.yanlis += o.yanlis;
  }
  const kot = S.hatlar.filter(h => h.n >= 10).sort((a, b) => (b.n - b.tamam) - (a.n - a.tamam)).slice(0, 8)
    .map(h => h.id + " " + h.t + " n" + h.n + " ok" + h.tamam + " b" + h.bosluk + " y" + h.yanlis);
  return { gun: g, hat: S.hat, n: S.n, tamam: S.tamam, bosluk: S.bosluk, yanlis: S.yanlis, kimliksiz: S.kimliksiz.length, kimliksizOrnek: S.kimliksiz.slice(0, 8), kot: kot };
}
window.olcGun = olcGun;
