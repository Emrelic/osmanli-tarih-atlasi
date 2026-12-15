// 1923 uç çakışma/ardıllık ölçümü (salt okur). Kullanım: node hat1923.js <kök> [ref]
// Her d_sinirlar*.js dosyasındaki hat kayıtlarını toplar; aynı taraf çifti (sırasız) için
// dönem çakışması (f < öteki.t && öteki.f < t), sıfır/ters dönem, 1923 civarı boşluk ve
// devlet ömrü (devletler.js f/t) dışına taşma listelenir.
const fs = require('fs'), path = require('path');
const kok = process.argv[2] || '.';
global.window = {};
const dosyalar = fs.readdirSync(path.join(kok, 'data')).filter(f => /^d_sinirlar.*\.js$/.test(f));
const hatlar = [];
for (const f of dosyalar) {
  const once = new Set(Object.keys(window));
  try { eval(fs.readFileSync(path.join(kok, 'data', f), 'utf8')); } catch (e) { console.log('OKUNAMADI', f, e.message); continue; }
  for (const k of Object.keys(window)) if (!once.has(k) && Array.isArray(window[k]))
    for (const h of window[k]) hatlar.push(Object.assign({ _dosya: f, _ad: k }, h));
}
eval(fs.readFileSync(path.join(kok, 'data', 'devletler.js'), 'utf8'));
const dev = {}; for (const d of (window.DEVLETLER || [])) dev[d.id] = d;
const out = { dosya: dosyalar.length, hat: hatlar.length, ters_sifir: [], cakisma: [], omur_disi: [], bosluk1923: [], kimlik_yok: [], cift_id: [] };
const idler = {};
for (const h of hatlar) {
  (idler[h.id] = idler[h.id] || []).push(h._dosya);
  if (!(h.f < h.t)) out.ters_sifir.push([h.id, h.f, h.t, h._dosya]);
  for (const d of h.taraflar || []) {
    const k = dev[d];
    if (!k) { out.kimlik_yok.push([h.id, d]); continue; }
    if ((k.f && h.f < k.f) || (k.t && h.t > k.t)) out.omur_disi.push([h.id, d, h.f + '..' + h.t, 'künye ' + k.f + '..' + k.t]);
  }
}
for (const [id, l] of Object.entries(idler)) if (l.length > 1) out.cift_id.push([id, l]);
const cift = {};
for (const h of hatlar) { const a = [...(h.taraflar || [])].sort().join('|'); (cift[a] = cift[a] || []).push(h); }
for (const [a, l] of Object.entries(cift)) {
  l.sort((x, y) => x.f < y.f ? -1 : 1);
  for (let i = 0; i < l.length; i++) for (let j = i + 1; j < l.length; j++)
    if (l[i].f < l[j].t && l[j].f < l[i].t && (l[i].t >= '1918' || l[j].t >= '1918'))
      out.cakisma.push([a, l[i].id, l[i].f + '..' + l[i].t, l[j].id, l[j].f + '..' + l[j].t]);
  // 1923-10-29 civarında bitip ardılı olmayan / boşluk bırakan
  for (let i = 0; i < l.length - 1; i++) if (l[i].t >= '1918' && l[i].t <= '1931' && l[i + 1].f > l[i].t)
    out.bosluk1923.push([a, l[i].id, l[i].t, '→', l[i + 1].id, l[i + 1].f]);
}
const t1923 = hatlar.filter(h => h.t === '1923-10-29').length, ust = hatlar.filter(h => h.t > '1923-10-29').length;
out.ozet = { t_1923_10_29: t1923, sonrasi_suren: ust, en_gec_t: hatlar.map(h => h.t).sort().pop() };
console.log(JSON.stringify(out, null, 1));
