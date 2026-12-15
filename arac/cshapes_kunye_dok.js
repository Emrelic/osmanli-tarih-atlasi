// devletler.js -> [{id,harita,f,t}] JSON (cshapes_eslesme.py yardimcisi; yalniz okur)
const fs = require('fs'), vm = require('vm');
const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(process.argv[2], 'utf8'), ctx);
console.log(JSON.stringify(ctx.window.DEVLETLER.map(d => ({ id: d.id, harita: d.harita || '', f: d.f || '', t: d.t || '' }))));
