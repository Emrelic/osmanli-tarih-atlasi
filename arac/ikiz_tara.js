// ikiz_tara.js — aynı olayı anlatan kronoloji maddesi çifti ADAYLARI (yalnız okur; hüküm elle verilir).
//   node arac/ikiz_tara.js [cikti.tsv] [obekler.json]
// Puan = 0,6 başlık + 0,4 metin (IDF ağırlıklı 5 harfli kökler). Eşik: aynı gün 0,40 · ±1-3 gün 0,48 · 4-15 gün 0,60 · yıl hassasiyeti 0,62.
// Sekme (künye) kurulumu js/app.js'in benzetimidir; sitede gizli maddeler sayılmaz.
// yükleyici: canlı maddeler + sitede göründükleri sekmeler (js/app.js derinKronolojiBindir + cokTarafliKronolojiEkle benzetimi)
const fs=require("fs"),path=require("path"),vm=require("vm");
const yuk=function(KOK){
 const oku=p=>fs.readFileSync(path.join(KOK,p),"utf8");
 const html=oku("index.html"),kunye=JSON.parse(oku("data/paket_kunye.json"));
 const paket={};for(const p of kunye.paketler)paket[p.paket]=p.kaynak.map(k=>k.yol);
 const sira=[];for(const m of html.matchAll(/<script[^>]*\ssrc="((?:data|js)\/[^"?]+)(\?[^"]*)?"/g)){if(paket[m[1]])sira.push(...paket[m[1]]);else sira.push(m[1]);}
 const W={};W.window=W;W.console={log(){},warn(){},error(){}};W.Ceviri={ekle(){}};vm.createContext(W);
 const yer=new Map();
 const evren=k=>/^OLAYLAR(_[A-Za-z0-9_]+)?$/.test(k)||/^KRONOLOJI_[A-Z0-9_]+$/.test(k);
 for(const y of sira){ if(!/^data\/(olaylar|kronoloji|devletler\.js|olay_taraf|kaynak_guven)/.test(y)&&y!=="js/kaynak_damga.js")continue;
  if(!fs.existsSync(path.join(KOK,y))){console.error("YOK",y);continue;}
  const eski=Object.assign({},W);
  vm.runInContext(oku(y),W,{filename:y});
  for(const k of Object.keys(W)) if(evren(k)&&Array.isArray(W[k])&&eski[k]!==W[k]) W[k].forEach((o,i)=>{if(o&&typeof o==="object"&&!yer.has(o))yer.set(o,{dosya:y,ad:k,i});});
 }
 const D=W.DEVLETLER; D.forEach((d,di)=>(d.kronoloji||[]).forEach((o,i)=>{if(!yer.has(o))yer.set(o,{dosya:"data/devletler.js",ad:"DEVLETLER["+di+"].kronoloji",i,kun:d.id});}));
 const KD=W.KaynakDamga;
 const gun=t=>{const m=/^(-?\d+)-(\d\d)-(\d\d)/.exec(String(t));if(!m)return null;const d=new Date(Date.UTC(2000,+m[2]-1,+m[3]));d.setUTCFullYear(+m[1]);return d.getTime()/864e5;};
 const ix={};D.forEach(d=>ix[d.id]=d);
 const cokyol=[],tab={},ozel={};
 D.forEach(d=>tab[d.id]=(d.kronoloji||[]).slice());
 for(const k of Object.keys(W)){ if(!/^KRONOLOJI_/.test(k)||/^KRONOLOJI_(SINIR|COK)_/.test(k)||!Array.isArray(W[k])||!W[k].length)continue;
  const ad=k.slice(10).toLowerCase();const c=[ad,ad.replace(/_/g,"-")].find(x=>ix[x]);
  if(!c){cokyol.push(k);continue;} ozel[k]=c;
  const derin=W[k];const gs=derin.map(x=>gun(x.t)),ts=new Set(derin.map(x=>String(x.t)));
  const ek=tab[c].filter(x=>{if(ts.has(String(x.t)))return false;const g=gun(x.t);return !(g!==null&&gs.some(z=>z!==null&&Math.abs(z-g)<=30));});
  tab[c]=derin.concat(ek);
 }
 const inis=(m,id)=>{const d=ix[id];if(!d)return "yok";const g=gun(m.t),kf=gun(d.f),kt=gun(d.t);
   return (g!==null&&!m.kunye_disi&&((kf!==null&&g<kf)||(kt!==null&&g>kt)))?"disi":"";};
 const koy=(m,ids)=>ids.forEach(id=>{if(id==="osmanli"||inis(m,id))return; if(tab[id].some(o=>o.t===m.t&&o.b===m.b))return;tab[id].push(m);});
 const cok=k=>/^KRONOLOJI_(SINIR|COK)_[A-Z0-9_]+$/.test(k)||cokyol.includes(k);
 for(const k of Object.keys(W)) if(cok(k)&&Array.isArray(W[k])) W[k].forEach(m=>koy(m,m.taraflar||m.devletler||(m.devlet?[m.devlet]:[])));
 const OT=W.OLAY_TARAF||{};
 tab.osmanli=[];
 for(const k of Object.keys(W)) if(/^OLAYLAR(_[A-Za-z0-9_]+)?$/.test(k)&&Array.isArray(W[k])) W[k].forEach(m=>{if(!m)return;tab.osmanli.push(m);koy(m,[...new Set([].concat(m.taraflar||[],OT[m.t+"|"+m.b]||[]))]);});
 for(const id in tab) tab[id]=tab[id].filter(m=>!(KD&&KD.gizli(m)));
 const sek=new Map();
 for(const id in tab) tab[id].forEach(m=>{if(!sek.has(m))sek.set(m,new Set());sek.get(m).add(id);});
 const hepsi=[...yer.keys()].map(o=>{const y=yer.get(o);return {o,...y,sek:[...(sek.get(o)||[])],gizli:!!(KD&&KD.gizli(o)),ot:OT[o.t+"|"+o.b]||null,
   tur:/^OLAYLAR/.test(y.ad)?"O":/^KRONOLOJI_SINIR/.test(y.ad)?"S":/^DEVLETLER/.test(y.ad)?"K":ozel[y.ad]?"D":"C"};});
 return {W,hepsi,tab,ix,gun,sira,ozel,OT,inis,KD};
};
const r=yuk(path.resolve(__dirname,".."));
const DUR=new Set("bir ve ile icin olan oldu olarak sonra once ilan edildi etti savas savasi antlasma antlasmasi devlet devleti osman osmanli osmanlilar imparator imparatorlugu kral krali kralligi alindi aldi gecti verildi yilinda tarih tarihi tarihinde kabul resmen yeni gun gunu ordusu baris imzalandi kuruldu bagli bagimsiz bagimsizlik bolge bolgesi topraklari toprak arasinda uzerine karsi tarafindan kendi daha buyuk ocak subat mart nisan mayis haziran temmuz agustos eylul ekim kasim aralik".split(" "));
const norm=s=>String(s||"").toLocaleLowerCase("tr").replace(/[âàáäãåā]/g,"a").replace(/[îìíïī]/g,"i").replace(/[ûùúüū]/g,"u").replace(/[ôòóöõøō]/g,"o").replace(/[êèéëē]/g,"e").replace(/ş|š|ś/g,"s").replace(/ç|č|ć/g,"c").replace(/ğ/g,"g").replace(/ı/g,"i").replace(/ñ|ń/g,"n").replace(/ž|ż/g,"z").replace(/ł/g,"l").replace(/ý/g,"y").replace(/[’'ʿʾ][a-z]*/g,"");
const tok=s=>[...new Set(norm(s).split(/[^a-z0-9]+/).filter(w=>w.length>=3&&!DUR.has(w)&&!/^\d+$/.test(w)).map(w=>w.slice(0,5)))];
const L=r.hepsi.filter(x=>x.sek.length&&!x.gizli&&x.o.kaynak_turu!=="arkeoloji").map(x=>{const o=x.o;const tb=tok(o.b),td=tok(o.b+" "+(o.d||"")+" "+(o.yer||""));
 const g=r.gun(o.t);const yil=parseInt(o.t);const yh=/-01-01$/.test(o.t)&&!/1 Ocak/.test(o.gun||"")&&!/1 Ocak/.test(o.b||"");return {x,o,tb,td,g,yil,yh};}).filter(z=>z.g!==null);
const df={};L.forEach(z=>z.td.forEach(w=>df[w]=(df[w]||0)+1));const N=L.length;const idf=w=>Math.log(N/(df[w]||1));
const dfb={};L.forEach(z=>z.tb.forEach(w=>dfb[w]=(dfb[w]||0)+1));
const agir=a=>a.reduce((s,w)=>s+idf(w),0);
const byY={};L.forEach(z=>(byY[z.yil]=byY[z.yil]||[]).push(z));
const sonuc=[];
const kim=x=>x.o.kimlik;
const C=(a,b)=>{const B=new Set(b);return a.filter(w=>B.has(w));};
for(const y of Object.keys(byY)){const A=byY[y],B2=(byY[+y+1]||[]).filter(z=>!z.yh&&z.o.t.slice(-5)<"01-16");
 const P=A.concat(B2);
 for(let i=0;i<A.length;i++)for(let j=i+1;j<P.length;j++){const a=A[i],b=P[j];
  let fark;if(a.yh||b.yh){if(a.yil!==b.yil)continue;fark=a.yh&&b.yh?0:"y";}else{fark=Math.abs(a.g-b.g);if(fark>15)continue;}
  const ot=C(a.tb,b.tb),od=C(a.td,b.td);if(!od.length)continue;
  const sb=agir(ot)/Math.max(6,Math.min(agir(a.tb),agir(b.tb))), sd=agir(od)/Math.max(10,Math.min(agir(a.td),agir(b.td)));
  const sk=C(a.x.sek,b.x.sek).length;
  let p=0.6*sb+0.4*sd;
  const esik=fark===0?0.40:fark==="y"?0.62:fark<=3?0.48:0.60;
  if(p<esik)continue;
  sonuc.push({p,a:kim(a.x),b:kim(b.x),fark,sk});
 }}
sonuc.sort((x,y)=>y.p-x.p);
// ---- AYRI OLAY ELEMESI: «büyük olasılıkla ayrı olay» çiftleri ayıklar (gerekçe sütunu boşsa çift gerçekçi adaydır)
//   ad: iki başlığın özel adları öteki maddede yok · yer: yer_id farklı · eylem: başlıktaki eylem türü farklı · gun/yil: tarih farkı + düşük benzerlik
//   kaldi: daha önce okunup ayrı bırakılmış (denetim/IKIZ-*) · kunye-kunye: ortak sekmesi olmayan iki künye maddesi · sinir-sinir / ayni-dosya: aynı elden iki ayrı kayıt
const kal=new Set();const key=(a,b)=>a<b?a+b:b+a;const oku2=f=>{try{return fs.readFileSync(path.resolve(__dirname,"../denetim",f),"utf8").split("\n").slice(1).map(l=>l.split("\t"));}catch(e){return[];}};
for(const [f,a,b,c] of [["IKIZ-UYGULAMA-3112.tsv",2,6,1],["IKIZ-DOGU-ASYA-0101.tsv",0,1,2],["DUZELTME-UYGULAMA-IKIZ-IBERYA-ASYA-0101.tsv",2,4,6]])oku2(f).forEach(s=>{if(s[a]&&s[b]&&/kal/i.test(s[c]))kal.add(key(s[a],s[b]));});
for(const s of [...oku2("IKIZ-ADAY-0101.tsv"),...oku2("IKIZ-ADAY3-0101.tsv"),...oku2("IKIZ-ADAY4-0101.tsv"),...oku2("IKIZ-ADAY5-0101.tsv"),...oku2("IKIZ-ADAY6-0101.tsv"),...oku2("IKIZ-ADAY7-0101.tsv")])if(/okundu|CELISKI/.test(s[2]||"")){const g=s[4].split(",");g.forEach((a,i)=>g.slice(i+1).forEach(b=>kal.add(key(a,b))));}
const M=new Map(r.hepsi.map(x=>[x.o.kimlik,x]));
const nz=s=>String(s||"").toLocaleLowerCase("tr").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/ı/g,"i").replace(/[’'ʿʾ‘`][a-z]*/g,"").replace(/w/g,"v").replace(/q/g,"k").replace(/x/g,"ks");
const GEN=new Set("birinci ikinci ucuncu dorduncu osmanli devlet devleti krallik kralligi kral krali sultan sultani sultanligi imparator imparatorlugu imparatoru hukumdar antlasma antlasmasi anlasma anlasmasi savas savasi muharebe muharebesi baris barisi bagimsizlik cumhuriyet cumhuriyeti birlik birligi han hani hanligi bey beyi beyligi pasa prens prensligi duk duku dukaligi halife kale kalesi sehir sehri bati dogu kuzey guney buyuk kucuk yeni eski ingiliz fransiz ispanyol portekiz rus alman yunan turk arap tum butun ulke bolge eyalet vilayet ocak subat mart nisan mayis haziran temmuz agustos eylul ekim kasim aralik bm abd".split(" "));
const ozel=(x)=>{const o=x.o;const s=String(o.b).replace(/\([^)]*\)/g," ");const a=s.split(/[^\p{L}\p{M}’'ʿʾ‘-]+/u).filter((w,i)=>/^\p{Lu}/u.test(w)&&w.length>2);return [...new Set(a.flatMap(w=>nz(w).split("-")).filter(w=>w.length>3&&!GEN.has(w)))];};
const tam=x=>nz([x.o.b,x.o.d,x.o.yer,x.o.yer_id,typeof x.o.kisiler==="string"?x.o.kisiler:JSON.stringify(x.o.kisiler||""),(x.o.odak_yer||[]),x.o.gun].join(" "));
const EYL=[["imza",/imzal|antlaşması$/],["onay",/onayla|tasdik|yürürlüğe/],["basla",/başla|ayaklan|isyan|ilan etti savaş|savaş ilan/],["bitis",/sona er|bitti|çekildi|boşalt|tahliye/],["olum",/öldü|ölüm|idam|suikast|vefat/],["tahta",/tahta (çık|geç|otur)|taç/],["kurul",/kuruld|kuruluş|bağımsız/],["zapt",/aldı|alındı|fethet|fethi|zapt|ele geçir|işgal|düştü|girdi/],["kusat",/kuşat/]];
const ey=x=>EYL.filter(e=>e[1].test(String(x.o.b).toLocaleLowerCase("tr"))).map(e=>e[0]);
const kokVar=(w,t)=>t.includes(w.slice(0,Math.max(4,Math.min(5,w.length-1))));
// dönüş: ayrı sayılma gerekçesi ya da ""
const ayri=(a,b,s)=>{const ta=tam(a),tb=tam(b);const ua=ozel(a).filter(w=>!kokVar(w,tb)),ub=ozel(b).filter(w=>!kokVar(w,ta));
 if(ua.length&&ub.length)return "ad";
 const ya=a.o.yer_id,yb=b.o.yer_id;if(ya&&yb&&nz(ya)!==nz(yb)&&!kokVar(nz(ya),tb)&&!kokVar(nz(yb),ta))return "yer";
 const ea=ey(a),eb=ey(b);if(ea.length&&eb.length&&!ea.some(e=>eb.includes(e))&&s.p<.9)return "eylem";
 if(s.fark!==0&&s.fark!=="y"&&s.p<.7&&(ua.length||ub.length))return "gun";
 if(s.fark==="y"&&s.p<.8)return "yil";
 return "";};

for(const s of sonuc){const a=M.get(s.a),b=M.get(s.b);s.e=kal.has(key(s.a,s.b))?"kaldi":!s.sk&&!/[OSC]/.test(a.tur+b.tur)?"kunye-kunye":a.tur==="S"&&b.tur==="S"&&s.p<.8?"sinir-sinir":a.dosya===b.dosya&&a.tur!=="K"&&s.p<.8?"ayni-dosya":ayri(a,b,s);}
const CIK=process.argv[2];if(CIK)fs.writeFileSync(CIK,"puan\tgun_farki\tortak_sekme\teleme\tkimlik_a\tgun_a\tbaslik_a\tkimlik_b\tgun_b\tbaslik_b\n"+sonuc.map(s=>{const a=M.get(s.a).o,b=M.get(s.b).o;return [s.p.toFixed(2),s.fark,s.sk,s.e,s.a,a.t,a.b,s.b,b.t,b.b].join("\t");}).join("\n")+"\n");
const say={};sonuc.forEach(s=>say[s.e||"GERCEKCI"]=(say[s.e||"GERCEKCI"]||0)+1);console.log("çift",sonuc.length,JSON.stringify(say));
// öbek: puan sırasıyla, en çok 8 madde
const u={},boy={};const bul=x=>{if(!u[x])u[x]=x;while(u[x]!==x)x=u[x];return x;};const P=new Map();
const G=sonuc.filter(s=>!s.e);G.forEach(s=>{const a=bul(s.a),b=bul(s.b);if(a===b)return;const n=(boy[a]||1)+(boy[b]||1);if(n>8)return;u[b]=a;boy[a]=n;});G.forEach(s=>{const k=bul(s.a);P.set(k,Math.max(P.get(k)||0,s.p));});
const ob={};Object.keys(u).forEach(x=>{const k=bul(x);(ob[k]=ob[k]||[]).push(x);});
const OB=Object.keys(ob).filter(k=>ob[k].length>1).map(k=>{const X=ob[k].map(i=>M.get(i));return {g:ob[k],p:P.get(k)||0,top:X.some(x=>x.o.toprak===true),on:Math.max(0,...X.map(x=>+x.o.onem||0))};});
console.log("gerçekçi öbek",OB.length,"madde fazlası",OB.reduce((s,o)=>s+o.g.length-1,0),"| toprak ya da önem>=4:",OB.filter(o=>o.top||o.on>=4).length);
if(process.argv[3])fs.writeFileSync(process.argv[3],JSON.stringify(OB));
