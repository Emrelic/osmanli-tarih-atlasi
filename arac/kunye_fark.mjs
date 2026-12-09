// İki commit arasında devletler.js künye kronolojisi farkı (salt okur). LAB, 9 Aralık 2026.
// Kullanım: node arac/kunye_fark.mjs <eski-commit> <yeni-commit> [kimlik,…] [--rastgele N]
import { execFileSync } from "node:child_process";
import vm from "node:vm";
const [ESKI, YENI, LISTE] = process.argv.slice(2);
const ri = process.argv.indexOf("--rastgele"); const N = ri > 0 ? +process.argv[ri + 1] : 0;
const oku = c => { const w = {}; vm.runInNewContext(execFileSync("git", ["show", `${c}:data/devletler.js`], { maxBuffer: 1 << 30 }).toString("utf8"), { window: w });
  const m = new Map(); for (const d of w.DEVLETLER) (d.kronoloji || []).forEach(k => k.kimlik && m.set(k.kimlik, { devlet: d.id, ...k })); return m; };
const a = oku(ESKI), b = oku(YENI);
const degisen = [...b.keys()].filter(k => JSON.stringify(a.get(k)) !== JSON.stringify(b.get(k)));
const alanlar = (x, y) => [...new Set([...Object.keys(x || {}), ...Object.keys(y || {})])].filter(f => JSON.stringify((x || {})[f]) !== JSON.stringify((y || {})[f]));
const secili = (LISTE && !LISTE.startsWith("--") ? LISTE.split(",") : []);
let ornek = [];
if (N) { const havuz = degisen.filter(k => !secili.includes(k) && alanlar(a.get(k), b.get(k)).some(f => /ic_not/.test(f)));
  // deterministik "rastgele": kimlik sayısına göre eşit aralıklı seçim
  havuz.sort(); for (let i = 0; i < N && havuz.length; i++) ornek.push(havuz[Math.floor(i * havuz.length / N)]); }
console.log(JSON.stringify({ degisen_sayisi: degisen.length, silinen: [...a.keys()].filter(k => !b.has(k)).length,
  alan_sayimi: degisen.reduce((s, k) => { alanlar(a.get(k), b.get(k)).forEach(f => s[f] = (s[f] || 0) + 1); return s; }, {}) }));
for (const k of [...secili, ...ornek]) {
  const x = a.get(k), y = b.get(k);
  console.log(JSON.stringify({ kimlik: k, devlet: (y || x || {}).devlet, degisen_alan: alanlar(x, y),
    once: x && Object.fromEntries(alanlar(x, y).map(f => [f, x[f]])), sonra: y && Object.fromEntries(alanlar(x, y).map(f => [f, y[f]])), b: (y || {}).b }));
}
