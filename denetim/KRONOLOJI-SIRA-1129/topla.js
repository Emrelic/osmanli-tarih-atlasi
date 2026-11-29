// Salt okuma: index.html'in yükleme sırasıyla bütün kronoloji maddelerini toplar.
// Kullanım: node topla.js <depo-koku> <cikti.json>
const fs = require("fs"), path = require("path"), vm = require("vm");
const kok = process.argv[2];
const oku = p => fs.readFileSync(path.join(kok, p), "utf8");
const html = oku("index.html");
const kunye = JSON.parse(oku("data/paket_kunye.json"));
const paket = {};
for (const p of kunye.paketler) paket[p.paket] = p.kaynak.map(k => k.yol);
const sira = [];
for (const m of html.matchAll(/<script[^>]*\ssrc="(data\/[^"?]+)(\?[^"]*)?"/g)) {
  if (paket[m[1]]) sira.push(...paket[m[1]]); else sira.push(m[1]);
}
const bagli = new Set(sira);
const hata = [];
const W = {}; W.window = W; W.console = { log() {}, warn() {}, error() {} };
vm.createContext(W);
const kaynak = new Map(); // nesne -> dosya
const evrenAdi = k => /^OLAYLAR(_[A-Za-z0-9_]+)?$/.test(k) || /^KRONOLOJI_[A-Z0-9_]+$/.test(k);
for (const yol of sira) {
  if (!/^data\/(olaylar|kronoloji|devletler\.js)/.test(yol) && !/olay|kronoloji/i.test(yol)) continue;
  try { vm.runInContext(oku(yol), W, { filename: yol }); }
  catch (e) { hata.push(yol + ": " + e.message); }
  for (const k of Object.keys(W)) if (evrenAdi(k) && Array.isArray(W[k]))
    for (const o of W[k]) if (o && typeof o === "object" && !kaynak.has(o)) kaynak.set(o, [yol, k]);
}
// bagli olmayan diskteki dosyalar
const diskte = fs.readdirSync(path.join(kok, "data")).filter(f => /^(olaylar|kronoloji).*\.js$/.test(f)).map(f => "data/" + f);
const bagsiz = diskte.filter(f => !bagli.has(f));
const madde = [];
for (const k of Object.keys(W)) {
  if (!evrenAdi(k) || !Array.isArray(W[k])) continue;
  W[k].forEach((o, i) => {
    if (!o || typeof o !== "object") return;
    const kk = kaynak.get(o) || ["?", k];
    madde.push({ dosya: kk[0], dizi: k, i, o });
  });
}
fs.writeFileSync(process.argv[3], JSON.stringify({ madde, hata, bagsiz, diskte: diskte.length }));
const grup = {};
for (const m of madde) { const g = /^OLAYLAR/.test(m.dizi) ? "OLAYLAR*" : /^KRONOLOJI_(SINIR|COK)_/.test(m.dizi) ? "KRONOLOJI_SINIR/COK" : "KRONOLOJI_devlet"; grup[g] = (grup[g] || 0) + 1; }
console.log("diskte", diskte.length, "bagsiz", bagsiz.length, "hata", hata.length, "madde", madde.length, JSON.stringify(grup));
console.log(bagsiz.slice(0, 30).join("\n")); console.log(hata.slice(0, 10).join("\n"));
