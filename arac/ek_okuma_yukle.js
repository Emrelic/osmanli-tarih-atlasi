// arac/ek_okuma_yukle.js — ek_okuma_aday.py'nin yardımcısı (modelsiz, yalnız okur).
// data/*.js dosyalarını node vm içinde yükler (ceviri_* atlanır); kronoloji global'lerini
// ve ek okuma kartlarını JSON olarak stdout'a yazar.
// Kullanım: node arac/ek_okuma_yukle.js [data-dizini]
const fs = require('fs'), vm = require('vm'), path = require('path');
const dir = process.argv[2] || 'data';
const win = {};
const ctx = vm.createContext({ window: win, console: { log() {}, warn() {}, error() {} }, document: {}, navigator: {} });
const hata = [];
for (const f of fs.readdirSync(dir).filter(x => x.endsWith('.js') && !x.startsWith('ceviri_') && !/^(devletler_harita|donemler|paket_)|_parca|petek/.test(x))) {
  try { vm.runInContext(fs.readFileSync(path.join(dir, f), 'utf8'), ctx, { filename: f, timeout: 20000 }); }
  catch (e) { hata.push(f + ': ' + String(e.message).slice(0, 60)); }
}
const kron = {}, kartlar = [];
for (const k of Object.keys(win)) {
  const v = win[k];
  if (!Array.isArray(v) || !v.length || typeof v[0] !== 'object' || v[0] === null) continue;
  if (/^(EKOKUMA|MERAK)/.test(k)) {
    for (const c of v) kartlar.push({ g: k, id: c.id, tur: c.tur, baslik: c.baslik || c.soru || '', olay: c.olay || [], baglanti: c.baglanti || null, t: c.t || null, zincir: c.zincir || null });
  } else if (v[0].t && v[0].b && typeof v[0].t === 'string' && /^-?\d{3,4}/.test(v[0].t)) {
    kron[k] = v.filter(m => m && typeof m.t === 'string' && typeof m.b === 'string').map(m => ({ kimlik: m.kimlik || null, onem: m.onem == null ? null : Number(m.onem), dunya: m.dunya == null ? null : Number(m.dunya), t: m.t, b: m.b, k: m.k || m.tur || null, gun: m.gun || null, d: String(m.d || m.ic_not_ham_d || ''), kisiler: [].concat(m.kisiler || []).join(', '), yer: [].concat(m.yer || []).join(', ') }));
  }
}
process.stdout.write(JSON.stringify({ kron, kartlar, hata }));
