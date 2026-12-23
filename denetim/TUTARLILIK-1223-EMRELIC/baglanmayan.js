// Ek okuma kartlarında hiçbir kronoloji maddesini bulamayan bağlar (yalnız okur). Çıktı: baglanmayan.tsv
// Eşleşme kuralı js/app.js'ten ALINIR (_ekNorm, _ekBagEslesir), madde evreni de app.js'in
// bindirme/çok taraflı/güvensiz-gizleme bloklarıyla kurulur.
// Kullanım: node denetim/TUTARLILIK-1223-EMRELIC/baglanmayan.js
const fs = require("fs"), vm = require("vm"), path = require("path");
const KOK = path.resolve(__dirname, "..", "..");
const oku = y => fs.readFileSync(path.join(KOK, y), "utf8");
const app = oku("js/app.js");
const dilim = (bas, son) => {
  const i = app.indexOf(bas), j = app.indexOf(son, i);
  if (i < 0 || j < 0) throw new Error("app.js dilimi bulunamadı: " + bas);
  return app.slice(i, j);
};

// --- sitenin yükleme sırası ---
const kunye = JSON.parse(oku("data/paket_kunye.json"));
const paket = {};
for (const p of kunye.paketler) paket[p.paket] = p.kaynak.map(k => k.yol);
const indexDosya = [];
for (const m of oku("index.html").matchAll(/<script[^>]*\ssrc="([^"?]+)/g))
  if (m[1].startsWith("data/")) indexDosya.push(...(paket[m[1]] || [m[1]]));
const ekAdlar = eval(app.match(/var _EKOKUMA_DOSYA_ADLARI = (\[[\s\S]*?\n\]);/)[1]).map(n => "data/" + n + ".js");

const w = {}; w.window = w; w.self = w;
w.console = { log() {}, warn() {}, error() {} };
w.document = { addEventListener() {}, createElement() { return {}; }, head: { appendChild() {} }, write() {} };
vm.createContext(w);
const dosyaDegiskeni = new Map(), hata = [];
function calistir(y) {
  const once = new Set(Object.keys(w));
  try { vm.runInContext(oku(y), w, { filename: y }); } catch (e) { hata.push(y + ": " + e.message); }
  for (const k of Object.keys(w)) if (!once.has(k)) dosyaDegiskeni.set(k, y);
}
const atla = /\/(ceviri|d_sinirlar|donem|devlet_parca|dolgu|parca_manifest|acilis)/;
for (const y of indexDosya) if (!atla.test(y)) calistir(y);
calistir("js/kaynak_damga.js");
const yuklenen = new Set(indexDosya);

// kart dosyaları: yükleyicidekiler + index'tekiler = canlı; kalan data/ekokuma*|merak* = bağlanmamış
const canliKart = new Set([...ekAdlar, ...indexDosya]);
const tumKart = fs.readdirSync(path.join(KOK, "data")).filter(f => /^(ekokuma|merak).*\.js$/.test(f)).map(f => "data/" + f);
const bagsiz = tumKart.filter(y => !canliKart.has(y));
const kartlar = [], gorulen = new Set();
function kartTopla(y, canli) {
  for (const [k, v] of Object.entries(w)) if (/^(EKOKUMA|MERAK)(_[A-Z0-9_]+)?$/.test(k) && Array.isArray(v))
    for (const c of v) if (c && !gorulen.has(c)) { gorulen.add(c); kartlar.push({ c, f: y, ns: k, canli }); }
}
for (const y of canliKart) if (tumKart.includes(y) && fs.existsSync(path.join(KOK, y))) { if (!yuklenen.has(y)) calistir(y); kartTopla(y, true); }
if (!yuklenen.has("data/ekokuma_bag_oneri.js")) calistir("data/ekokuma_bag_oneri.js");
const oneri = Object.assign({}, w.EKOBAG_ONERI || {});
for (const y of bagsiz) { calistir(y); kartTopla(y, false); }
// kart dosya adı: değişkeni hangi dosya kurduysa o
for (const k of kartlar) k.f = (dosyaDegiskeni.get(k.ns) || k.f).replace(/^data\//, "");

// --- madde evreni: olaylar + künye kronolojileri (app.js ile aynı) ---
const KD = w.KaynakDamga;
const olaylar = Object.keys(w).filter(k => /^OLAYLAR(_[A-Za-z0-9_]+)?$/.test(k) && Array.isArray(w[k]))
  .flatMap(k => w[k]).filter(o => !(KD && KD.gizli(o)));
w.__olaylar = olaylar;
vm.runInContext("var olaylar = __olaylar;\n" + app.match(/function gunIdx\(s\)[\s\S]*?\n}/)[0] + "\n" +
  dilim("var KRONOLOJI_ID_OZEL", "(function odakKur()"), w, { filename: "app-dilim.js" });
const evren = new Set(olaylar);
for (const d of Object.values(w.DEVLETLER)) for (const m of d.kronoloji || []) evren.add(m);
// eşik listesine (dunya) giren KRONOLOJI_* kopyaları: aynı t+b
const maddeler = [...evren].filter(m => m && typeof m.t === "string" && typeof m.b === "string");

vm.runInContext(dilim("function _ekNorm(s)", "// Bir kartın verilen kronoloji maddesine"), w);
const norm = w._ekNorm, eslesir = w._ekBagEslesir;
const gunIdx_ = new Map();
for (const m of maddeler) { if (!gunIdx_.has(m.t)) gunIdx_.set(m.t, []); gunIdx_.get(m.t).push(m); }
const bul = v => { const s = String(v), t = s.split("|")[0]; return (gunIdx_.get(t) || []).filter(m => eslesir(s, m)); };
// yüklü olmayan / gizlenen maddeler (öneri için): data/ altındaki bütün dizi kayıtları
const hamMadde = [];
for (const [k, v] of Object.entries(w)) if (/^(OLAYLAR|KRONOLOJI)(_|$)/.test(k) && Array.isArray(v)) hamMadde.push(...v.filter(m => m && m.t && m.b).map(m => ({ m, k })));
for (const d of Object.values(w.DEVLETLER)) for (const m of d.kronoloji || []) hamMadde.push({ m, k: "DEVLETLER" });
for (const k of ["SAVASLAR", "ANTLASMALAR"]) for (const s of Object.values(w[k] || {})) if (s && s.t && s.ad) hamMadde.push({ m: { t: s.t, b: s.ad }, k, kayit: true });

const kaynakAdi = new Map();
for (const [k, v] of Object.entries(w)) if (/^(OLAYLAR|KRONOLOJI)(_|$)/.test(k) && Array.isArray(v)) for (const m of v) if (!kaynakAdi.has(m)) kaynakAdi.set(m, dosyaDegiskeni.get(k) || k);
const yer = m => (kaynakAdi.get(m) || "data/devletler*.js").replace(/^data\//, "");

// --- aday arama ---
const AY_GUN = t => { const m = /^(-?\d+)(?:-(\d\d))?(?:-(\d\d))?/.exec(t); return m ? { y: +m[1], n: Date.UTC(2000, (+m[2] || 1) - 1, +m[3] || 1) / 864e5 + (+m[1] - 2000) * 365.2425 } : null; };
const BOS = new Set("ve ile bir bu icin mi mu da de ne nasil neden nicin kim hangi osmanli devleti devlet savasi savas antlasmasi antlasma baris kurulusu kuruldu sonu donemi ilk son buyuk yeni olarak gibi daha sonra once kadar her tarih tarihi".split(" "));
const kel = s => norm(s).replace(/[^a-z0-9 ]+/g, " ").split(" ").filter(x => x.length > 3 && !BOS.has(x));
const ortak = (a, b) => a.filter(x => b.some(y => x.slice(0, 5) === y.slice(0, 5))).length;
const havuz = maddeler.map(m => ({ m, k: kel(m.b), n: norm(m.b), z: AY_GUN(m.t) }));

function aday(v, baslik) {
  const s = String(v), i = s.indexOf("|"), t = i < 0 ? s : s.slice(0, i), a = i < 0 ? "" : norm(s.slice(i + 1));
  const z = AY_GUN(t); if (!z) return null;
  const ak = kel(a), bk = kel(baslik);
  let en = null;
  for (const h of havuz) {
    if (!h.z) continue;
    const fark = Math.round(Math.abs(h.z.n - z.n));
    if (fark > 800) continue;
    const tam = a && h.n.includes(a), oa = ortak(ak, h.k), ob = ortak(bk, h.k);
    const hepsi = ak.length && oa === ak.length;
    let puan = 0, neden = "";
    if (tam && h.m.t === t) continue;
    if (tam && fark <= 45) { puan = 100 - fark / 10; neden = "gün farklı"; }
    else if (tam && (h.z.y === z.y || Math.abs(h.z.y - z.y) <= 1)) { puan = 70 - fark / 100; neden = "tarih farklı (" + fark + " gün)"; }
    else if (h.m.t === t && (oa >= 1 || ob >= 2)) { puan = 80 + oa * 3 + ob; neden = "aynı gün, ayırt edici başlıkta yok"; }
    else if (hepsi && fark <= 45) { puan = 60 + oa - fark / 10; neden = "sözcükler aynı, gün yakın"; }
    else if (fark <= 45 && oa + ob >= 3 && ob >= 2) { puan = 30 + oa * 3 + ob - fark / 10; neden = "benzer başlık, gün yakın"; }
    else if (tam) { puan = 20 - fark / 100; neden = "aynı ayırt edici, " + fark + " gün uzak"; }
    if (puan && (!en || puan > en.puan)) en = { puan, neden, m: h.m, fark };
  }
  return en;
}

const satir = [];
let toplamBag = 0, kirikTarih = 0;
for (const { c, f, canli } of kartlar) {
  const liste = (oneri[c.id] || c.olay || c.baglanti || []);
  const L = (Array.isArray(liste) ? liste : [liste]).map(String);
  const bulunan = L.map(bul);
  const baglik = c.baslik || c.ad || c.soru || "";
  const tekrar = (v, i) => L.indexOf(v) !== i;
  // magazin / türsüz kartın t alanı da bağdır (listede aynı gün yoksa)
  const tBag = (c.tur === "magazin" || c.tur === "aile-kunyesi" || !c.tur) && c.t && !L.some(v => v.split("|")[0] === String(c.t).split("|")[0]) ? String(c.t) : null;
  const tHit = tBag ? bul(tBag) : [];
  const liste2 = L.map((v, i) => ({ v, alan: oneri[c.id] ? "olay(öneri)" : c.olay ? "olay" : "baglanti", hit: bulunan[i], i }));
  if (tBag) liste2.push({ v: tBag, alan: "t", hit: tHit, i: -1 });
  const tutan = liste2.flatMap(x => x.hit);
  for (const x of liste2) {
    toplamBag++;
    if (x.hit.length) continue;
    let ad = aday(x.v, baglik);
    const gun = x.v.split("|")[0];
    // tam gün yazılmış bağ (1 Ocak değil) ve o günde madde var: aynı olay sayılır (ayırt edici çoğu kez yer adı)
    if (!ad && /^-?\d{4}-\d\d-\d\d$/.test(gun) && !gun.endsWith("-01-01") && gunIdx_.has(gun)) {
      const bk = kel(baglik + " " + x.v.slice(gun.length + 1));
      const m = [...gunIdx_.get(gun)].sort((p, q) => ortak(bk, kel(q.b)) - ortak(bk, kel(p.b)))[0];
      ad = { m, neden: "aynı gün madde var, ayırt edici başlıkta yok", fark: 0 };
    }
    let sinif, not = "";
    const yineleme = x.i >= 0 && tekrar(x.v, x.i);
    if (yineleme) { sinif = "c"; not = "listede aynı bağ iki kez"; }
    else if (ad && tutan.some(m => m === ad.m || (m.t === ad.m.t && m.b === ad.m.b))) { sinif = "c"; not = "kart önerilen maddeye başka bağla zaten bağlı"; }
    else if (ad) { sinif = "a"; not = ad.neden; }
    else {
      sinif = "b";
      const h = hamMadde.find(q => eslesir(x.v, q.m));
      if (h) not = h.kayit ? "yalnız " + h.k + " kaydı var, kronoloji maddesi yok" : "madde var ama sitede gösterilmiyor (güvensiz kaynak ya da künyeye inmiyor): " + h.k;
      else not = "uyan madde bulunamadı";
    }
    const gizli = c.yayin_adayi === false ? "gizli(yayin_adayi:false)" : "";
    const oneriBag = sinif === "a" ? ad.m.t + (x.v.includes("|") ? "|" + x.v.slice(x.v.indexOf("|") + 1) : "") : "";
    // önerilen bağ gerçekten eşleşiyor mu; eşleşmiyorsa başlığın kendisi ayırt edici
    const duzelt = sinif === "a" ? (bul(oneriBag).includes(ad.m) && bul(oneriBag).length === 1 ? oneriBag : ad.m.t + "|" + ad.m.b) : sinif === "b" ? "madde eklenmeli ya da bağ kaldırılmalı (karar gerekir)" : "";
    satir.push([sinif, f, c.id || "", baglik, c.tur || "", x.alan, x.v,
      ad && sinif !== "b" ? ad.m.t + " · " + ad.m.b + " [" + yer(ad.m) + "]" : "", duzelt, not,
      tutan.length ? "evet" : "hayır", [canli ? "" : "yükleyiciye bağlı değil", gizli].filter(Boolean).join("; ")]);
  }
}
const temiz = s => String(s == null ? "" : s).replace(/[\t\r\n]+/g, " ");
satir.sort((a, b) => a[0].localeCompare(b[0]) || a[1].localeCompare(b[1]) || a[2].localeCompare(b[2]));
// elle düzeltmeler (varsa): "kart§bağ" -> [sınıf, öneri, not]
const ep = path.join(__dirname, "baglanmayan_elle.json");
const elle = fs.existsSync(ep) ? JSON.parse(fs.readFileSync(ep, "utf8")) : {};
let kullanilan = 0;
for (const r of satir) {
  const e = elle[r[2] + "§" + r[6]];
  if (!e) { r.push(""); continue; }
  kullanilan++;
  const [s, o, n] = e;
  r.push("elle: " + r[0] + "→" + s + (n ? " (" + n + ")" : ""));
  r[0] = s; if (o !== null) { r[8] = o; if (s === "b") r[7] = ""; }
  if (s === "a") {
    const tutan = bul(r[8]);
    if (!tutan.length) throw new Error("elle öneri hiçbir maddeye düşmüyor: " + r[2] + " " + r[8]);
    r[7] = tutan[0].t + " · " + tutan[0].b + " [" + yer(tutan[0]) + "]" + (tutan.length > 1 ? " (+" + (tutan.length - 1) + " madde daha)" : "");
  }
}
satir.sort((a, b) => a[0].localeCompare(b[0]) || a[1].localeCompare(b[1]) || a[2].localeCompare(b[2]));
fs.writeFileSync(path.join(__dirname, "baglanmayan.tsv"),
  "sinif\tdosya\tkart\tbaslik\ttur\talan\tbag\ten_yakin_madde\toneri\tnot\tkartin_baska_bagi_tutuyor\tdurum\telle\n" +
  satir.map(r => r.map(temiz).join("\t")).join("\n") + "\n");
const say = f => satir.reduce((o, r) => (o[f(r)] = (o[f(r)] || 0) + 1, o), {});
console.log({ hata, madde: maddeler.length, kart: kartlar.length, bag: toplamBag, kirik: satir.length, elle: kullanilan, bagsiz });
console.log("sınıf", say(r => r[0]));
console.log("alan", say(r => r[0] + " " + r[5]));
console.log("durum", say(r => r[11] || "açık"));
console.log("kartın başka bağı", say(r => r[0] + " " + r[10]));
