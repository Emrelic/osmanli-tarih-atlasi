// Canlı sitedeki veri dosyalarını (index.html + paket kaynakları) sırayla yükler; her nesneye kaynak dosyasını etiketler.
const fs = require("fs"), vm = require("vm"), path = require("path");
const KOK = path.resolve(__dirname, "..", "..");
function liste() {
  const html = fs.readFileSync(path.join(KOK, "index.html"), "utf8");
  const kunye = JSON.parse(fs.readFileSync(path.join(KOK, "data/paket_kunye.json"), "utf8"));
  const paket = {};
  for (const p of kunye.paketler) paket[p.paket] = p.kaynak.map(k => k.yol);
  const out = [];
  for (const m of html.matchAll(/<script[^>]*\ssrc="([^"?]+)/g)) {
    const s = m[1];
    if (!s.startsWith("data/")) continue;
    for (const y of paket[s] || [s]) out.push(y);
  }
  return out.filter(y => !/\/(ceviri|d_sinirlar|donem|devlet_parca|dolgu|parca_manifest|acilis)/.test(y));
}
function yukle() {
  const win = {};
  win.window = win; win.self = win; win.globalThis_ = win;
  win.console = { log() {}, warn() {}, error() {} };
  win.document = { addEventListener() {}, createElement() { return {}; }, head: { appendChild() {} }, write() {} };
  const ctx = vm.createContext(win);
  const gorulen = new WeakSet(), hata = [];
  function etiketle(o, f, d) {
    if (!o || typeof o !== "object" || d > 8) return;
    if (!gorulen.has(o)) {
      gorulen.add(o);
      if (!Array.isArray(o)) Object.defineProperty(o, "__f", { value: f, enumerable: false });
    }
    for (const v of Object.values(o)) if (v && typeof v === "object" && (Array.isArray(v) || !gorulen.has(v))) etiketle(v, f, d + 1);
  }
  const bas = new Set(Object.keys(win));
  for (const y of liste()) {
    try { vm.runInContext(fs.readFileSync(path.join(KOK, y), "utf8"), ctx, { filename: y }); }
    catch (e) { hata.push(y + ": " + e.message); }
    for (const k of Object.keys(win)) if (!bas.has(k)) etiketle(win[k], y, 0);
  }
  const g = {};
  for (const k of Object.keys(win)) if (!bas.has(k)) g[k] = win[k];
  return { g, hata, dosyalar: liste() };
}
module.exports = { yukle, KOK };
if (require.main === module) {
  const { g, hata, dosyalar } = yukle();
  console.log("dosya", dosyalar.length, "hata", hata.length, hata.slice(0, 10));
  const grup = {};
  for (const [k, v] of Object.entries(g)) {
    const gr = k.replace(/_.*/, "");
    const n = Array.isArray(v) ? v.length : Object.keys(v || {}).length;
    const e = grup[gr] || (grup[gr] = { n: 0, ad: 0, ornek: k, keys: new Set() });
    e.n += n; e.ad++;
    for (const x of Object.values(v || {}).slice(0, 5)) if (x && typeof x === "object") Object.keys(x).forEach(a => e.keys.add(a));
  }
  for (const [k, e] of Object.entries(grup)) console.log(k, e.ad, e.n, e.ornek, [...e.keys].slice(0, 25).join(","));
}
