// Afrika modern/somurge sinir hatlari (16.12.2026). Uretim:
//   node denetim/SINIR-HAT-AFRIKA-1216-uret.js <parti> [parti...]
// Geometri: Natural Earth 10m admin-0 (kamu mali) ortak kenarlari. Koordinat uretilmez.
// Tanimlar: denetim/SINIR-HAT-AFRIKA-1216-tanim*.js (parti parti). Var olan d_sinirlar*.js
// kayitlarinin ayni hatti kapsadigi tarih araliklari DUSULUR (mukerrer yazilmaz).
global.window = global;
const fs = require('fs'), path = require('path');
const KOK = path.join(__dirname, '..'), VERI = path.join(KOK, 'data');
const CIKTI = 'd_sinirlar_afrika_modern.js';
eval(fs.readFileSync(path.join(VERI, 'devletler.js'), 'utf8'));
const DEV = {}; window.DEVLETLER.forEach(s => DEV[s.id] = s);
const NE = JSON.parse(fs.readFileSync(path.join(KOK, 'veri-kaynak/ne_10m_admin_0_countries.geojson')));

function poligonlar(kodlar) {              // "SDN+SDS" -> polygon listesi
  const L = [];
  for (const k of kodlar.split('+')) {
    const f = NE.features.find(f => f.properties.ADM0_A3 === k);
    if (!f) throw new Error('NE yok ' + k);
    const g = f.geometry;
    (g.type === 'Polygon' ? [g.coordinates] : g.coordinates).forEach(p => L.push(p));
  }
  return L;
}
const an = p => p[0].toFixed(6) + ',' + p[1].toFixed(6);
function icinde(pt, polys) {
  return polys.some(poly => {
    let ic = false;
    for (const h of poly)
      for (let i = 0, j = h.length - 1; i < h.length; j = i++)
        if ((h[i][1] > pt[1]) !== (h[j][1] > pt[1]) &&
          pt[0] < (h[j][0] - h[i][0]) * (pt[1] - h[i][1]) / (h[j][1] - h[i][1]) + h[i][0]) ic = !ic;
    return ic;
  });
}
function km(a, b) {
  const r = Math.PI / 180, x = (b[0] - a[0]) * r * Math.cos((a[1] + b[1]) / 2 * r), y = (b[1] - a[1]) * r;
  return 6371 * Math.hypot(x, y);
}
// A ile B'nin ortak kenarlarindan zincirler
function ortakHat(a, b) {
  const A = poligonlar(a), B = poligonlar(b), kenar = new Set();
  B.forEach(p => p.forEach(h => { for (let i = 1; i < h.length; i++) { kenar.add(an(h[i - 1]) + '|' + an(h[i])); kenar.add(an(h[i]) + '|' + an(h[i - 1])); } }));
  const komsu = new Map(), nokta = new Map(), gorulen = new Set();
  A.forEach(p => p.forEach(h => {
    for (let i = 1; i < h.length; i++) {
      const u = an(h[i - 1]), v = an(h[i]);
      if (u === v || !kenar.has(u + '|' + v)) continue;
      const k = u < v ? u + '|' + v : v + '|' + u;
      if (gorulen.has(k)) continue; gorulen.add(k);
      nokta.set(u, h[i - 1]); nokta.set(v, h[i]);
      if (!komsu.has(u)) komsu.set(u, []); if (!komsu.has(v)) komsu.set(v, []);
      komsu.get(u).push(v); komsu.get(v).push(u);
    }
  }));
  const zincirler = [];
  const al = (u, v) => { komsu.get(u).splice(komsu.get(u).indexOf(v), 1); komsu.get(v).splice(komsu.get(v).indexOf(u), 1); };
  const yuru = bas => { const z = [bas]; let u = bas; while (komsu.get(u).length) { const v = komsu.get(u)[0]; al(u, v); z.push(v); u = v; } zincirler.push(z.map(k => nokta.get(k))); };
  for (const [u, l] of komsu) if (l.length % 2 === 1) while (l.length % 2 === 1) yuru(u);
  for (const [u, l] of komsu) while (l.length) yuru(u);
  return zincirler.map(z => ({ z, L: z.reduce((s, p, i) => i ? s + km(z[i - 1], p) : 0, 0) }))
    .filter(o => o.L > 8).map(o => {
      // yon: orta kenarin SOLU A icinde mi
      let oy = 0;
      for (const oran of [0.2, 0.35, 0.5, 0.65, 0.8]) {
        const i = Math.max(1, Math.floor(o.z.length * oran)), p = o.z[i - 1], q = o.z[i];
        const dx = q[0] - p[0], dy = q[1] - p[1], n = Math.hypot(dx, dy) || 1;
        const s = [(p[0] + q[0]) / 2 - dy / n * 0.003, (p[1] + q[1]) / 2 + dx / n * 0.003];
        if (icinde(s, A)) oy++; else if (icinde(s, B)) oy--;
      }
      return { hat: o.z.map(p => [+p[0].toFixed(4), +p[1].toFixed(4)]), L: o.L, solA: oy >= 0 };
    });
}

// mevcut kayitlar
for (const f of fs.readdirSync(VERI).filter(f => /^d_sinirlar.*\.js$/.test(f) && f !== CIKTI))
  eval(fs.readFileSync(path.join(VERI, f), 'utf8'));
const MEVCUT = [];
for (const k of Object.keys(window)) if (/^D_SINIRLAR/.test(k)) for (const r of window[k]) if (r.hat && r.hat.length > 1) {
  const n = [];                                   // sik ornek
  for (let i = 1; i < r.hat.length; i++) { const p = r.hat[i - 1], q = r.hat[i], m = Math.ceil(km(p, q) / 4) || 1; for (let j = 0; j <= m; j++) n.push([p[0] + (q[0] - p[0]) * j / m, p[1] + (q[1] - p[1]) * j / m]); }
  const izgara = new Set(); n.forEach(p => izgara.add(Math.round(p[0] * 10) + ',' + Math.round(p[1] * 10)));
  MEVCUT.push({ id: r.id, f: r.f, t: r.t, izgara });
}
function kapsar(m, hat) {
  let n = 0;
  for (const p of hat) {
    const x = Math.round(p[0] * 10), y = Math.round(p[1] * 10);
    let v = false;
    for (let i = -1; i <= 1 && !v; i++) for (let j = -1; j <= 1; j++) if (m.izgara.has((x + i) + ',' + (y + j))) { v = true; break; }
    if (v) n++;
  }
  return n / hat.length > 0.6;
}
function dus(f, t, araliklar) {
  let L = [[f, t]];
  for (const [a, b] of araliklar) L = L.flatMap(([x, y]) => (b <= x || a >= y) ? [[x, y]] : [[x, a], [b, y]].filter(([p, q]) => p < q));
  return L;
}

const TANIM = fs.readdirSync(__dirname).filter(f => /^SINIR-HAT-AFRIKA-1216-tanim\d+\.js$/.test(f)).sort();
// SIRA DENETIMI (post-it #250): sol_taraf ne[] sirasindan okunur; donem'deki devlet sirasi ne[0],ne[1] ile
// ayni olmali. Bir devlet butun tanimlarda ayni NE koduna dusmuyorsa bir tanim ters yazilmistir -> DUR.
const KOD = {};
const BIRLIK = ['fransiz-bati-afrika', 'fransiz-ekvator-afrikasi'];   // birden cok ulkeyi kapsar, sinanmaz
for (const tf of TANIM) for (const h of require(path.join(__dirname, tf))) if (h.ibs)
  for (const d of h.donem) [0, 1].forEach(i => {
    if (BIRLIK.includes(d[i])) return;
    const k = h.ne[i].split('+'), once = KOD[d[i]];
    const ortak = once ? once.filter(c => k.includes(c)) : k;
    if (!ortak.length) throw new Error('TARAF SIRASI TERS: ' + h.ad + ' / ' + d[i] + ' beklenen ' + once + ', tanimda ' + k);
    KOD[d[i]] = ortak;
  });
const kayitlar = [], idler = new Set(), rapor = [], okunmadi = [];
for (const tf of TANIM) for (const h of require(path.join(__dirname, tf))) {
  if (!h.ibs) { okunmadi.push([h.ad, h.ne.join('/'), h.donem.map(d => d[0] + '-' + d[1]).join(' '), 'kaynak bu turda okunmadi (IBS calismasi bulunamadi)'].join('\t')); continue; }
  const zincirler = ortakHat(h.ne[0], h.ne[1]);
  if (!zincirler.length) { rapor.push('HAT YOK ' + h.ad); continue; }
  for (const [a, b, f0, t0, sinif] of h.donem) {
    let f = f0, t = t0 || '2000-12-31';
    for (const id of [a, b]) {
      const s = DEV[id];
      if (!s) throw new Error('devlet yok ' + id + ' (' + h.ad + ')');
      if (s.f && f < s.f) f = s.f;
      if (s.t && t > s.t) t = s.t;
    }
    if (f >= t) { rapor.push('BOS ' + h.ad + ' ' + a + '/' + b); continue; }
    zincirler.forEach((z, zi) => {
      const ort = MEVCUT.filter(m => m.f < t && m.t > f && kapsar(m, z.hat)).map(m => [m.f, m.t]);
      if (process.env.DOK && ort.length) rapor.push(h.ad + " " + a + "/" + b + " " + f + ".." + t + " <- " + MEVCUT.filter(m => m.f < t && m.t > f && kapsar(m, z.hat)).map(m => m.id + ":" + m.f + ".." + m.t).join(" "));
      for (const [x, y] of dus(f, t, ort)) {
        if ((Date.parse(y) - Date.parse(x)) < 40 * 864e5) continue;
        const id = 'afm-' + h.ad + '-' + x.slice(0, 4) + '-' + a.split('-')[0] + (zincirler.length > 1 ? '-' + (zi + 1) : '');
        if (idler.has(id)) throw new Error('mukerrer id ' + id);
        idler.add(id);
        kayitlar.push({
          id, taraflar: [a, b], f: x, t: y, sinif: sinif || h.sinif || 'E',
          sinif_not: h.not, sol_taraf: z.solA ? a : b, hat: z.hat,
          uzunluk_km: +z.L.toFixed(1),
          geometri_kaynagi: 'Natural Earth 10m (kamu mali) admin-0 bugunku ortak sinir ' + h.ne.join('/'),
          kesinlik_km: h.km || 5, kesinlik_not: 'BEYANLI YAKLASIKLIK: bugunku hat vekil; donemin olculmus hatti ve nehir yatagi karsilastirilmadi (tahmin)',
          dayanak: [{ ad: 'US Department of State, International Boundary Study No. ' + h.ibs, url: 'https://library.law.fsu.edu/Digital-Collections/LimitsinSeas/pdf/ibs' + String(h.ibs).padStart(3, '0') + '.pdf', sayfa: 'PDF s. ' + h.sayfa, kaynak: 'okundu (ilgili bolum, 16.12.2026)' }],
          not: 'hat-afrika 16.12.2026'
        });
      }
    });
  }
}
fs.writeFileSync(path.join(VERI, CIKTI),
  '// data/' + CIKTI + ' - Afrika somurge antlasmasi ve sonrasi sinir hatlari (16 Aralik 2026)\n' +
  '// Uretici: denetim/SINIR-HAT-AFRIKA-1216-uret.js - ELLE DUZENLEME. Sema: denetim/SEMA-D-0916.md\n' +
  '// Geometri: Natural Earth (kamu mali). Dayanak: kayitta okunan IBS calismasi (antlasma metinleri IBS aktarimidir).\n' +
  'window.D_SINIRLAR_AFRIKA_MODERN = [\n' + kayitlar.map(k => JSON.stringify(k)).join(',\n') + '\n];\n');
fs.writeFileSync(path.join(__dirname, 'SINIR-HAT-AFRIKA-1216-OKUNMADI.tsv'), 'sinir\tne_kodlari\ttaraflar\tsebep\n' + okunmadi.join('\n') + '\n');
console.log('okunmadi', okunmadi.length);
console.log('kayit', kayitlar.length, 'km', Math.round(kayitlar.reduce((s, k) => s + k.uzunluk_km, 0)), 'byte', fs.statSync(path.join(VERI, CIKTI)).size);
console.log(rapor.join('\n'));
