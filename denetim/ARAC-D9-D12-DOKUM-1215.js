// node dok.js <kok> <cikti.json> : devletler.js kunye f/t ve butun d_sinirlar hatlarinin (id,taraflar,f,t,kategori) dokumu
const fs = require("fs"), path = require("path"), vm = require("vm");
const kok = process.argv[2], ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(kok, "data", "devletler.js"), "utf8"), ctx);
const dev = (ctx.window.DEVLETLER || ctx.DEVLETLER).map(d => [d.id, d.f || null, d.t || null, d.harita || d.id]);
const c2 = { window: {} }; vm.createContext(c2);
const hat = [];
for (const f of fs.readdirSync(path.join(kok, "data")).filter(f => /^d_sinirlar.*\.js$/.test(f))) {
  vm.runInContext(fs.readFileSync(path.join(kok, "data", f), "utf8"), c2);
}
for (const [ad, l] of Object.entries(c2.window)) for (const h of l) hat.push([h.id, h.taraflar, h.f, h.t, h.kategori || null, ad]);
fs.writeFileSync(process.argv[3], JSON.stringify({ dev, hat }));
console.log("kunye", dev.length, "hat", hat.length);
