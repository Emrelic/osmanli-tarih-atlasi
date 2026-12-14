const fs=require('fs'),vm=require('vm');
const w={};w.window=w;vm.createContext(w);
vm.runInContext(fs.readFileSync('data/devletler_harita.js','utf8'),w);
const P=w.DEVLET_PARCALAR,PH=w.DEVLET_PARCA_HALKA;
const out={};let maxt={};
for(const day of ['2000-01-01','2000-06-15','2000-12-31']){
 const o=[];
 for(const s of w.DEVLET_HARITA){for(const d of s.dnm){if(d.f<=day&&day<d.t){
   const rings=[];for(const gi of d.g){const hs=PH[gi]; if(!hs)continue; // gi -> parca halka grup
     rings.push(hs.map(h=>P[h]));}
   o.push({id:s.id,ad:s.ad,f:d.f,t:d.t,g:d.g,rings});}}}
 out[day]=o;}
let mt='';for(const s of w.DEVLET_HARITA)for(const d of s.dnm)if(d.t>mt)mt=d.t;
console.log('max t',mt,Object.keys(out).map(k=>k+':'+out[k].length).join(' '));
fs.writeFileSync(process.argv[2],JSON.stringify(out));
