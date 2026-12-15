// 1923-10-29'da biten hatları sınıflar: iki tarafın künyesi de 1923-10-29'dan sonra sürüyorsa
// "yapay uç" (hat kesiliyor ama sınır sürüyor olabilir). Ardılı (aynı çift, f >= 1923-10-29) var mı, ilk ardıl günü.
const fs = require('fs'), path = require('path');
const kok = process.argv[2];
global.window = {};
for (const f of fs.readdirSync(path.join(kok, 'data')).filter(f => /^d_sinirlar.*\.js$/.test(f))) eval(fs.readFileSync(path.join(kok, 'data', f), 'utf8'));
const hat = Object.keys(window).filter(k => k.startsWith('D_SINIR') && Array.isArray(window[k])).flatMap(k => window[k]);
eval(fs.readFileSync(path.join(kok, 'data', 'devletler.js'), 'utf8'));
const dev = {}; for (const d of window.DEVLETLER) dev[d.id] = d;
const UC = '1923-10-29';
const ciftAd = h => [...h.taraflar].sort().join('|');
const ardil = {}; for (const h of hat) if (h.f >= UC) (ardil[ciftAd(h)] = ardil[ciftAd(h)] || []).push(h.f);
const sinif = { iki_taraf_surer: 0, taraf_biter: 0, bilinmeyen: 0 }, surenCift = new Set(), ardilli = new Set(), ornek = [];
for (const h of hat.filter(h => h.t === UC)) {
  const t = h.taraflar.map(d => d === 'osmanli' ? '1922-11-01' : (dev[d] ? (dev[d].t || '9999') : null));
  if (t.some(x => x == null)) { sinif.bilinmeyen++; continue; }
  if (t.every(x => x > UC)) {
    sinif.iki_taraf_surer++; surenCift.add(ciftAd(h));
    if (ardil[ciftAd(h)]) ardilli.add(ciftAd(h) + ' → ' + ardil[ciftAd(h)].sort()[0]); else if (!ornek.includes(ciftAd(h))) ornek.push(ciftAd(h));
  } else sinif.taraf_biter++;
}
console.log(JSON.stringify({ hat_1923_ucu: hat.filter(h => h.t === UC).length, sinif, cift_suren: surenCift.size, ardili_olan_cift: ardilli.size, ardilsiz_cift: ornek.length, ardilli: [...ardilli].sort(), ardilsiz: ornek.sort() }, null, 1));
