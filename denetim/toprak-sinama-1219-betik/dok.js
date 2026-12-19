const fs=require('fs'),path=require('path'),vm=require('vm');
const K=require(path.resolve('arac/kronoloji_kimlik.js'));
// tur siniflari
const W={};W.window=W;vm.createContext(W);
vm.runInContext(fs.readFileSync('data/tur_siniflari.js','utf8'),W);
const TS=W.TUR_SINIFLARI||{};
const out=new Map();let satir=0;const hata=[];
for(const yol of K.yuklemeSirasi()){
  let dz;try{dz=K.dosyaDizileri(fs.readFileSync(yol,'utf8'),yol);}catch(e){hata.push(yol+': '+e.message);continue;}
  for(const [ad,dizi] of Object.entries(dz)){
    for(const e of dizi){ if(!e||typeof e!=='object')continue; satir++;
      const et=[].concat(e.etiket||[]);
      const tk=et.some(x=>/^toprak-(kazanc|kayip|kaybi)$/.test(x));
      const tt=TS[e.tur]==='toprak-degisimi'||TS[e.k]==='toprak-degisimi';
      if(!tk&&!tt)continue;
      const key=e.kimlik||(yol+ad+e.t+e.b);
      if(out.has(key))continue;
      out.set(key,{kimlik:e.kimlik||'',t:e.t,b:e.b,yer:e.yer||'',yer_id:e.yer_id||'',odak_yer:e.odak_yer||'',devlet:e.devlet||'',devletler:e.devletler||'',taraflar:e.taraflar||'',tur:e.tur||'',k:e.k||'',etiket:et,kapsam:e.kapsam||'',d:(e.d||'').slice(0,600),gun:e.gun||'',kaynak_dosya:yol,etk:tk,ttur:tt});
    }}}
fs.writeFileSync(process.argv[2],JSON.stringify([...out.values()]));
console.error('satir',satir,'toprak',out.size,'hata',hata.slice(0,5));
