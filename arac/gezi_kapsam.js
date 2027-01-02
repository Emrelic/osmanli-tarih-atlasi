// node arac/gezi_kapsam.js <S> <yeni veri kökü> <yayındaki veri kökü> <depo kökü> <çıktı.tsv> — gezi kapsam sayımı (2 Ocak 2027)
// S'de gerekenler: arac/gezi_kapsam_topla.py çıktısı (gk/, gk-liste.tsv), uc-ecbb ve uc-e383 (eski veri kopyaları), mac-defter/, yayin-sonrasi-havva.tsv, cekilemeyen.txt
const fs = require("fs"), vm = require("vm"), path = require("path");
const [S, YENI, YAYIN, W, CIKTI] = process.argv.slice(2);
const duz = s => String(s).replace(/\s+/g, " ").trim(), imza = m => m.t + "|" + duz(m.b);
const say = t => { const m = /^(-?\d+)-(\d\d)-(\d\d)/.exec(t || ""); return m ? +m[1] * 372 + +m[2] * 31 + +m[3] : null; };
const gunS = x => { x = String(x); return Date.parse(/^\d{4}$/.test(x) ? x + "-01-01" : /^\d{4}-\d\d$/.test(x) ? x + "-01" : x) / 864e5; };
const B0 = say("1281-01-01"), B1 = say("2000-12-31"), OS = say("1923-10-29"), K1 = say("1923-12-31");
const ic = (t, u) => { const s = say(t); return s !== null && s >= B0 && s <= u; };
function yukle(kok) {
  const w = {}, o = vm.createContext({ window: w, console });
  for (const a of fs.readdirSync(kok + "/data").filter(a => /^(devletler|kronoloji.*|olaylar.*|yerlesimler.*|yer_yama.*|kaynak_guven)\.js$/.test(a)).sort())
    vm.runInContext(fs.readFileSync(path.join(kok, "data", a), "utf8"), o);
  vm.runInContext(fs.readFileSync(kok + "/js/kaynak_damga.js", "utf8"), o);
  if (!w.KaynakDamga || !w.KaynakDamga.gizli) throw new Error("gizli ölçülemedi");
  const diz = Object.keys(w).filter(k => /^(KRONOLOJI|OLAYLAR)/.test(k) && Array.isArray(w[k]));
  const kim = new Map(), tp = new Map(), yer = new Map(), dizi = new Map(), devM = new Map();
  const isle = m => {
    if (!m || !m.t || !m.b) return; const i = imza(m);
    if (m.kimlik && !kim.has(i)) kim.set(i, m.kimlik);
    if (typeof m.toprak === "boolean") tp.set(i, tp.get(i) || m.toprak);
    if (m.odak_yer) yer.set(i, [].concat(m.odak_yer).sort().join("+"));
  };
  for (const d of w.DEVLETLER) (d.kronoloji || []).forEach(isle);
  for (const k of diz) for (const m of w[k]) { isle(m); if (!m || !m.t || !m.b || !ic(m.t, B1)) continue; if (!dizi.has(imza(m))) dizi.set(imza(m), k);
    if (ic(m.t, K1)) for (const d of new Set([].concat(m.devlet || [], m.devletler || [], m.taraflar || []))) (devM.get(d) || devM.set(d, []).get(d)).push(m); }
  const sira = (a, c) => say(a.t) - say(c.t) || (a.b < c.b ? -1 : 1), sonuc = {};
  const kur = (l, il) => { const n = {}, r = [], g = new Set(l.map(m => m.t + "|" + m.b));
    const ek = m => { const k = m.t + "#" + (n[m.t] = (n[m.t] ?? 0) + 1); if (ic(m.t, B1)) r.push({ k, t: m.t, b: duz(m.b), i: imza(m), g: w.KaynakDamga.gizli(m) }); };
    [...l].sort(sira).forEach(ek); il.filter(m => { const i = m.t + "|" + m.b; if (g.has(i)) return false; g.add(i); return true; }).sort(sira).forEach(ek); return r; };
  for (const d of w.DEVLETLER) if (d.id !== "osmanli") sonuc[d.id] = kur((d.kronoloji || []).filter(m => m && m.t && m.b && say(m.t) !== null), devM.get(d.id) || []);
  sonuc.osmanli = kur(diz.filter(k => /^OLAYLAR/.test(k) && !/ARKEOLOJI/.test(k)).flatMap(k => w[k]).filter(m => m && m.t && m.b && ic(m.t, OS)), []);
  const gizli = new Map(); for (const k of diz) for (const m of w[k]) if (m && m.t && m.b) gizli.set(imza(m), w.KaynakDamga.gizli(m));
  for (const l of Object.values(sonuc)) for (const m of l) gizli.set(m.i, m.g);
  const ters = new Map(); for (const [i, k] of kim) ters.set(k, i);
  return { w, kim, tp, yer, dizi, sonuc, gizli, ters };
}
const Y = yukle(YENI), P = yukle(YAYIN), ESKI = yukle(S + "/uc-ecbb"), ESKI0 = yukle(S + "/uc-e383");
// defterler: anahtar + kimlik; "-" işaretli satır elenmiştir, bakılmış değildir
const bak = {}, bakI = new Map(), elen = new Set(), ok = {}, TAKMA = { osmanli4: "osmanli", "habsburg-kalan": "habsburg", "venedik-kalan": "venedik" };
const nd = d => { d = TAKMA[d] || d; return Y.sonuc[d] ? d : d.replace(/^tamboy-/, ""); };
const isle = i => i && bakI.set(i, 1);
const AN = /^-?\d+-\d\d-\d\d#\d+$/;
const anahtar = (d, k, mk) => { d = nd(d); (bak[d] ??= new Map()).set(k, mk); ok[mk] = (ok[mk] || 0) + 1; };
const DZ = /^([A-Z][A-Z_0-9]+):(-?\d+-\d\d-\d\d)#(\d+)$/; let dzVar = 0, dzYok = 0;
// devletsiz madde: DİZİ:gün#sıra (sıra 0'dan, yayındaki dizide o günün kaçıncısı; gezi_goruntu.mjs ile aynı sayım)
const satir = (ad, r, mk, tek) => {
  const z = DZ.exec(r.split("\t")[0].trim()); if (z) { if (r.split("\t").map(x => x.trim()).includes("-")) return; const m = (P.w[z[1]] || []).filter(x => x && x.t === z[2])[+z[3]]; if (m && m.b) { isle(imza(m)); dzVar++; } else dzYok++; return; }
  const h = r.split("\t").map(x => x.trim()); if (h.includes("-")) { const k = h.find(x => AN.test(x)), d = h[0] === k ? tek : h[0]; if (k && d) elen.add(nd(d) + "|" + k); return; }
  for (const x of h) if (/^m-\d+$/.test(x)) for (const V of [Y, P, ESKI, ESKI0]) isle(V.ters.get(x));
  const k = h.findIndex(x => AN.test(x)); if (k < 0) return; const d = k ? h[0] : tek; if (d) anahtar(d, h[k], mk);
};
const gor = new Set();
for (const s of fs.readFileSync(S + "/gk-liste.tsv", "utf8").split(/\r?\n/).filter(Boolean)) {
  const [, yol, blob] = s.split("\t"), ad = yol.split("/").pop(); if (gor.has(ad + blob)) continue; gor.add(ad + blob);
  const tx = () => fs.readFileSync(S + "/gk/" + blob + ".txt", "utf8").replace(/^\uFEFF/, "").split(/\r?\n/).filter(Boolean);
  if (/DEVLETSIZ-LISTE/.test(ad)) { const L = tx(); // 1.080'in tamamı UMIT (1-480) ve EMRELIC (481-1080) defterinde
    for (const r of L.slice(1)) { const h = r.split("\t"); isle(h[2] + "|" + duz(h[4])); } continue; }
  const m = /BAKILAN-([A-Z]+)-?(.*)\.txt$/.exec(ad);
  if (m) for (const r of tx()) satir(ad, r, m[1], /^[a-z0-9-]+$/.test(m[2]) ? m[2] : null);
}
for (const a of fs.readdirSync(W + "/denetim").filter(a => /^GEZI-BAKILAN-KASA.*txt$/.test(a))) for (const r of fs.readFileSync(W + "/denetim/" + a, "utf8").split(/\r?\n/).filter(Boolean)) satir(a, r, "KASA", (/KASA-(.*)\.txt/.exec(a) || [])[1]);
for (const a of fs.readdirSync(S + "/mac-defter")) for (const r of fs.readFileSync(S + "/mac-defter/" + a, "utf8").split(/\r?\n/).filter(Boolean)) satir(a, r, "MAC", /MAC-(.*)[.]txt/.exec(a)[1]);
console.log("dizi adlı satır", dzVar, "eşleşmeyen", dzYok);
const sur = {};
// anahtar → madde: t#n sırası veri sürümüne bağlıdır; defterin yazıldığı sürüm bilinmediğinden dört sürümün hepsinde eşlenir
for (const V of [Y, P, ESKI, ESKI0]) for (const [d, l] of Object.entries(V.sonuc)) if (bak[d]) for (const m of l) if (bak[d].has(m.k)) { isle(m.i); (sur[m.i] ??= new Set()).add(V); }
{ let kis = 0; for (const [i, s] of Object.entries(sur)) { const g = [Y, P, ESKI, ESKI0].filter(V => V.gizli.has(i)).length; if (s.size < g) kis++; } console.log("yalnız bazı sürümlerde eşleşen", kis, "/", Object.keys(sur).length); }

// ---- KAPSAM 02.01.2027: payda = yayındaki veride (P) 1281-2000 arası, sitede gizli olmayan madde; kimlikle, kimliği yoksa gün+başlıkla tekil
const oku = f => fs.existsSync(f) ? fs.readFileSync(f, "utf8").replace(/^\uFEFF/, "").split(/\r?\n/).filter(Boolean).slice(1).map(s => s.split("\t")) : [];
const KS = oku(W + "/denetim/GEZI-KALAN-SON-0201.tsv"), sirI = new Map(KS.filter(h => h[0] !== "-").map(h => [h[0], h[2].split("#")[0] + "|" + duz(h[7])]));
const kumeK = h => ({ k: h[3] !== "-" ? h[3] : null, i: h[2].split("#")[0] + "|" + duz(h[7]) });
const SET = () => ({ k: new Set(), i: new Set() }), kat = (s, x) => { if (x.k) s.k.add(x.k); s.i.add(x.i); }, var_ = (s, k, i) => (k && s.k.has(k)) || s.i.has(i);
// sira sütunlu defterlerde kimliği olmayan satır: sira → gün+başlık
let siraN = 0; const gor2 = new Set();
for (const s of fs.readFileSync(S + "/gk-liste.tsv", "utf8").split(/\r?\n/).filter(Boolean)) { const [, yol, blob] = s.split("\t"); if (!/BAKILAN-(EMRELIC-(KALAN|SINAMA)|UMIT-SON|HAVVA-(KALAN|SINAMA))/.test(yol) || gor2.has(blob)) continue; gor2.add(blob);
  for (const r of fs.readFileSync(S + "/gk/" + blob + ".txt", "utf8").split(/\r?\n/)) { const n = r.split("\t")[0]; if (/^\d{1,4}$/.test(n) && sirI.has(n)) { isle(sirI.get(n)); siraN++; } } }
const betik = SET(), bekK = SET(), bekH = SET(), bekC = SET();
for (const h of KS) if (/^(elendi|yersiz)/.test(h[5])) kat(betik, kumeK(h));
for (const h of oku(W + "/denetim/GEZI-SINAMA-0201.tsv")) if (!/^kare/.test(h[5])) kat(betik, { k: h[3] !== "-" ? h[3] : null, i: sirI.get(h[0]) });
for (const h of oku(W + "/denetim/GEZI-KOSU-BEKLEYEN-0201.tsv")) kat(bekK, { k: h[3] !== "-" ? h[3] : null, i: sirI.get(h[0]) });
for (const h of oku(S + "/yayin-sonrasi-havva.tsv")) kat(bekH, { k: h[3] !== "-" ? h[3] : null, i: h[2].split("#")[0] + "|" + duz(h[4]) });
const cek = new Set(fs.readFileSync(S + "/cekilemeyen.txt", "utf8").split(/\s+/).filter(Boolean)); for (const h of KS) if (cek.has(h[0])) kat(bekC, kumeK(h));
const bakK = new Set(); for (const V of [Y, P, ESKI, ESKI0]) for (const [i, k] of V.kim) if (bakI.has(i)) bakK.add(k);
const es = new Map(), varK = new Set(), gz = m => { if (!m || typeof m !== "object" || !m.kimlik) return; varK.add(m.kimlik);
  for (const [a, x] of Object.entries(m)) if (/^ic_not/.test(a)) for (const k of String(x).match(/m-\d{6}/g) || []) if (k !== m.kimlik) (es.get(k) || es.set(k, new Set()).get(k)).add(m.kimlik); };
for (const d of Y.w.DEVLETLER) (d.kronoloji || []).forEach(gz); for (const k of Object.keys(Y.w)) if (/^(KRONOLOJI|OLAYLAR)/.test(k) && Array.isArray(Y.w[k])) Y.w[k].forEach(gz);
const sil = k => { if (!k || varK.has(k)) return null; const e = [...(es.get(k) || [])].filter(x => varK.has(x)); return !e.length ? "silinmiş, eşi yazılı değil" : e.some(x => bakK.has(x)) ? "silinmiş ikiz, kalan eşine bakılmış" : "silinmiş ikiz, kalan eşine bakılmamış"; };
const tum = new Map(), devA = new Map(); let gizliN = 0;
for (const [d, l] of Object.entries(P.sonuc)) for (const m of l) { if (!devA.has(m.i)) devA.set(m.i, [d, m.k]); if (!tum.has(m.i)) tum.set(m.i, m.g); }
for (const [i, k] of P.dizi) if (!tum.has(i)) { tum.set(i, P.gizli.get(i)); devA.set(i, ["devletsiz:" + k, i.slice(0, i.indexOf("|"))]); }
const tek = new Map(); for (const [i, g] of tum) { if (g) { gizliN++; continue; } const k = P.kim.get(i) || null, a = k || i; if (!tek.has(a)) tek.set(a, []); tek.get(a).push({ i, k }); }
const c = {}, hic = [], tpS = {}; const art = (o, a) => o[a] = (o[a] || 0) + 1;
for (const L of tek.values()) { const v = f => L.some(x => f(x.k, x.i));
  const s = v((k, i) => bakI.has(i) || (k && bakK.has(k))) ? "kareyle bakılan" : v((k, i) => var_(bekK, k, i)) ? "bekleyen: koşu farkı" : v((k, i) => var_(bekC, k, i)) ? "bekleyen: metni ya da günü değişmiş" : v((k, i) => var_(bekH, k, i)) ? "bekleyen: HAVVA yayın sonrası"
    : v((k, i) => var_(betik, k, i)) ? "yalnız betik" : sil(L[0].k) || "hiç bakılmayan";
  art(c, s); if (s !== "hiç bakılmayan" && !/^silinmiş/.test(s)) continue; const x = L[0], [d, a] = devA.get(x.i), t = x.i.slice(0, x.i.indexOf("|")), v2 = P.tp.get(x.i), ks = KS.find(h => h[3] === x.k && x.k || h[2].split("#")[0] + "|" + duz(h[7]) === x.i);
  const ne = s !== "hiç bakılmayan" ? s : ks ? "listede: sıra " + ks[0] + " " + ks[5] : (x.k && Y.ters.has(x.k)) || Y.gizli.has(x.i) ? "yeni veride var, listede yok" : "yeni veride yok ya da değişmiş";
  hic.push([d, a, x.k || "-", v2 === true ? "E" : v2 === false ? "H" : "?", ne, x.i.slice(t.length + 1)]); art(tpS, ne.replace(/sıra \S+ /, "")); }
hic.sort((a, b) => a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : a[1] < b[1] ? -1 : 1);
fs.writeFileSync(CIKTI, [["kunye", "anahtar", "kimlik", "toprak", "neden", "baslik"], ...hic].map(r => r.join("\t")).join("\n") + "\n");
const top = tek.size; console.log("PAYDA", top, "| sitede gizli", gizliN, "| sira ile işlenen", siraN); for (const [k, n] of Object.entries(c).sort((a, b) => b[1] - a[1])) console.log(n, (100 * n / top).toFixed(1) + "%", k);
console.log("hiç bakılmayanların nedeni", tpS); console.log("toprak", hic.reduce((o, h) => (art(o, h[3]), o), {}));
const yeni = KS.filter(h => /^yayında yok/.test(h[5])); console.log("payda dışı (yalnız yeni veride)", yeni.reduce((o, h) => (art(o, h[5]), o), {}));
