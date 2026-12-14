// node arac/harita2000_hat_dok.js <cikti.json> : data/d_sinirlar*.js kayitlarini tek JSON'a dok
const fs = require('fs'), vm = require('vm');
const w = {}; w.window = w; vm.createContext(w);
for (const f of fs.readdirSync('data').filter(x => /^d_sinirlar.*\.js$/.test(x))) vm.runInContext(fs.readFileSync('data/' + f, 'utf8'), w);
const o = [];
for (const k of Object.keys(w).filter(k => /^D_SINIRLAR/.test(k)))
  for (const e of w[k]) o.push({id: e.id, f: e.f, t: e.t, taraflar: e.taraflar, kategori: e.kategori, sinif: e.sinif, hat: e.hat, kaynak_dosya: k});
fs.writeFileSync(process.argv[2], JSON.stringify(o));
console.log(o.length);
