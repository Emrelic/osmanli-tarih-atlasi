// arac/savas_kart_zincir.js — alt (muharebe) kartlardaki zincir:[ust] bağından üst kartların zincir listesini tamamlar.
// Kullanım: node arac/savas_kart_zincir.js   (data/ekokuma_savas_d1_1214.js'i yeniden yazar; idempotent)
const fs = require('fs'), path = require('path');
const kok = path.resolve(__dirname, '..');
const dosya = (a) => path.join(kok, 'data', 'ekokuma_savas_' + a + '_1214.js');
function yukle(a) { global.window = {}; delete require.cache[require.resolve(dosya(a))]; require(dosya(a)); return window['EKOKUMA_SAVAS_' + a.toUpperCase() + '_1214']; }
const d1 = yukle('d1');
const alt = ['d2', 'd3'].filter(a => fs.existsSync(dosya(a))).flatMap(yukle);
const harita = new Map(d1.map(c => [c.id, c]));
let eklenen = 0, kayip = [];
for (const c of alt) for (const u of c.zincir || []) {
  const ust = harita.get(u);
  if (!ust) { kayip.push(c.id + '→' + u); continue; }
  ust.zincir = ust.zincir || [];
  if (!ust.zincir.includes(c.id)) { ust.zincir.push(c.id); eklenen++; }
}
const eski = fs.readFileSync(dosya('d1'), 'utf8');
const bas = eski.slice(0, eski.indexOf('\nwindow.EKOKUMA')+1);
fs.writeFileSync(dosya('d1'), bas + 'window.EKOKUMA_SAVAS_D1_1214 = [\n' + d1.map(c => JSON.stringify(c, null, 1)).join(',\n') + '\n];\n');
console.log('üst karta eklenen bağ:', eklenen, '· üst bulunamayan:', kayip.length ? kayip.join(', ') : 'yok');
