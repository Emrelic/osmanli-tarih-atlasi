// motorun okuduğu yolla (eval) bütün d_sinirlar kayıtlarını JSON'a döker
const fs = require('fs');
const idx = fs.readFileSync('index.html', 'utf8');
const dos = [...new Set([...idx.matchAll(/src="(data\/d_sinirlar[^"?]*)/g)].map(m => m[1]))];
global.window = {};
for (const f of dos) eval(fs.readFileSync(f, 'utf8'));
const r = Object.values(window).filter(Array.isArray).flat().filter(r => r && r.id && r.hat && r.hat.length);
fs.writeFileSync(process.argv[2], JSON.stringify(r));
const s = {}; for (const x of r) s[x.sinif] = (s[x.sinif] || 0) + 1;
console.log(dos.length, 'dosya', r.length, 'kayit', JSON.stringify(s));
