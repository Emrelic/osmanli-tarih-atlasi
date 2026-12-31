// ODAK ADAYI — kamerası olay yerine değil devletin başkentine giden maddeleri tarar (KASA, 31 Aralık 2026).
//
//   node arac/odak_aday.js [çıktı.tsv]        listeyi yazar (varsayılan denetim/ODAK-ADAY-3112.tsv)
//   node arac/odak_aday.js --ornek 20 [tohum] [--yerli]   grup 1den rastgele n satırı metniyle basar; --yerli: yalnız aday yeri olanlar
//
// Aday = odak_yer'i tek yer olan, o yer bir devletin başkenti olan ve başlık + detayda o başkenti hiç anmayan madde.
// ADAYDIR, HÜKÜM DEĞİLDİR: başkentin doğru yer olduğu maddeler de listededir.
// aday_yer = metinde geçen atlas yerleşimleri: büyük harfle, tam kelime, maddenin yılında var olan. Önce başlıktakiler.
// Adı günlük bir sözcük de olan yerler (metinlerde küçük harfle de geçenler) atılır. Aynı adda birden çok nokta varsa "(×n)".
// Yalnız data/ okur, veri değiştirmez. Çıkış: 0 tamam · 2 veri okunamadı.
const fs = require("fs"), vm = require("vm"), path = require("path");
const KOK = path.join(__dirname, ".."), V = path.join(KOK, "data");
const arg = process.argv.slice(2), ORNEK = arg[0] === "--ornek" ? +arg[1] || 20 : 0;
const w = { console: { log() {}, warn() {}, error() {} } }; w.window = w; vm.createContext(w);
const dosyalar = fs.readdirSync(V).filter(a => /^(devletler|kronoloji.*|olaylar.*|yerlesimler.*)\.js$/.test(a)).sort();
const satirNo = new Map();   // kimlik → dosya:satır (ilk geçtiği yer)
for (const a of dosyalar) {
  const metin = fs.readFileSync(path.join(V, a), "utf8");
  try { vm.runInContext(metin, w); } catch (e) { console.error("ÖLÇÜLEMEDİ: " + a + " " + e.message); process.exit(2); }
  if (!a.startsWith("yerlesimler")) metin.split("\n").forEach((s, i) => {
    for (const m of s.matchAll(/["']?kimlik["']?\s*:\s*["']([^"']+)["']/g)) if (!satirNo.has(m[1])) satirNo.set(m[1], "data/" + a + ":" + (i + 1));
  });
}
// Maddeler: künye kronolojisi + KRONOLOJI*/OLAYLAR* dizileri, kimlikle tekil.
const D = w.DEVLETLER, baskent = new Set(D.map(d => d.baskent).filter(x => typeof x === "string"));
const madde = new Map();
const ekle = (m, dv) => { if (m && m.kimlik && m.t && m.b && !madde.has(m.kimlik)) madde.set(m.kimlik, { m, dv }); };
for (const d of D) for (const m of d.kronoloji || []) ekle(m, d.id);
for (const k of Object.keys(w)) if (/^(KRONOLOJI|OLAYLAR)/.test(k) && Array.isArray(w[k]))
  for (const m of w[k]) ekle(m, m && (m.devlet || [].concat(m.devletler || m.taraflar || [])[0] || (/^OLAYLAR/.test(k) ? "osmanli" : "")));
// Düzeltme işareti farkı (Şîraz / Şiraz) eşleşmeyi bozmasın: uzunluk değişmeden katlanır.
const katla = s => String(s || "").normalize("NFC").replace(/[âÂîÎûÛ]/g, c => ({ "â": "a", "Â": "A", "î": "i", "Î": "İ", "û": "u", "Û": "U" })[c]);
// Yerleşimler: parantez öncesi ad → [{ömür, konum}]
const yil = t => { const m = /^(-?\d+)-/.exec(t || ""); return m ? +m[1] : null; };
const yer = new Map();
for (const k of Object.keys(w)) if (Array.isArray(w[k])) for (const y of w[k]) {
  if (!y || typeof y.ad !== "string" || typeof y.lat !== "number" || !Array.isArray(y.s)) continue;
  const ad = katla(y.ad.split(/[(\/]/)[0].trim()), s = y.s.filter(x => x && x.f && x.d !== "__BOSLUK__");
  if (ad.length < 3 || !s.length) continue;
  const n = { ad: y.ad.split(/[(\/]/)[0].trim(), s: s.map(x => [yil(x.f), yil(x.t) ?? 9999]), lat: y.lat, lon: y.lon };
  const L = yer.get(ad) || yer.set(ad, []).get(ad);
  if (!L.some(o => Math.abs(o.lat - n.lat) < 0.05 && Math.abs(o.lon - n.lon) < 0.05)) L.push(n);
}
const sozcukler = s => katla(s).match(/\p{L}+(?:-\p{L}+)*/gu) || [];
const kucuk = new Map(), buyuk = new Map();   // sözcüğün küçük ve büyük harfle geçiş sayısı: "kale", "ordu", "kara" yer sayılmaz
for (const { m } of madde.values()) for (const x of sozcukler(m.b + " " + (m.d || ""))) { const h = x.toLocaleLowerCase("tr"), M = x[0] === h[0] ? kucuk : buyuk; M.set(h, (M.get(h) || 0) + 1); }
for (const ad of [...yer.keys()]) { const h = ad.toLocaleLowerCase("tr"); if (!/\s/.test(ad) && (kucuk.get(h) || 0) > 0.1 * (buyuk.get(h) || 0)) yer.delete(ad); }
// Elle sınamada kişi ya da ülke adı olarak yanlış eşleşen küçük yerler.
for (const ad of ["İsmail", "Lübnan", "Filistin", "Bulgar", "Austin"]) yer.delete(ad);
const ilk = new Map();     // ilk sözcük → adlar (uzun önce: "Yeni Pazar", "Yeni"den önce denenir)
for (const ad of yer.keys()) { const i = sozcukler(ad)[0]; if (i) (ilk.get(i) || ilk.set(i, []).get(i)).push(ad); }
for (const L of ilk.values()) L.sort((a, b) => b.length - a.length);
const yerBul = (ham, y) => {
  const metin = katla(ham);
  const S = [...String(metin || "").matchAll(/\p{L}+(?:-\p{L}+)*/gu)], out = [];
  for (let i = 0; i < S.length; i++) for (const ad of ilk.get(S[i][0]) || []) {
    const bas = S[i].index, son = metin[bas + ad.length];
    if (metin.substr(bas, ad.length) !== ad || (son && /\p{L}/u.test(son))) continue;
    const n = yer.get(ad).filter(o => o.s.some(([f, t]) => f <= y && y <= t)).length;
    if (n) { if (!out.some(o => o.ad === yer.get(ad)[0].ad)) out.push({ ad: yer.get(ad)[0].ad, n }); while (S[i + 1] && S[i + 1].index < bas + ad.length) i++; break; }
  }
  return out;
};
const duz = s => katla(s).toLocaleLowerCase("tr").replace(/[^\p{L} ]/gu, "");
const L = [];
for (const [id, { m, dv }] of madde) {
  const o = [].concat(m.odak_yer || []);
  if (o.length !== 1 || !baskent.has(o[0]) || duz(m.b + " " + (m.d || "")).replace(/ /g, "").includes(duz(o[0]).replace(/ /g, "").slice(0, 5))) continue;
  const y = yil(m.t), a = yerBul(m.b, y), b = yerBul(m.d, y).filter(x => !a.some(z => z.ad === x.ad));
  const yaz = l => l.map(x => x.ad + (x.n > 1 ? " (×" + x.n + ")" : "")).join("; ");
  L.push({ g: /savas|isgal|toprak|fetih|muharebe/.test(m.tur || "") ? 1 : 2, id, t: m.t, tur: m.tur || "", dv, b: m.b, o: o[0], ab: yaz(a), ad: yaz(b), d: m.d || "", yer: satirNo.get(id) || "?" });
}
const gun = t => { const m = /^(-?\d+)-(\d\d)-(\d\d)/.exec(t); return m ? +m[1] * 372 + +m[2] * 31 + +m[3] : 0; };
L.sort((a, c) => a.g - c.g || gun(a.t) - gun(c.t) || (a.id < c.id ? -1 : 1));
if (ORNEK) {
  let s = +arg[2] || 31122026; const r = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648;
  const kalan = L.filter(x => x.g === 1 && (!arg.includes("--yerli") || x.ab || x.ad));
  for (let i = 0; i < ORNEK; i++) {
    const x = kalan.splice(Math.floor(r() * kalan.length), 1)[0];
    console.log((i + 1) + ". " + [x.id, x.t, x.tur, x.dv].join(" | ") + "\n   B: " + x.b + "\n   D: " + x.d.replace(/\s+/g, " ").slice(0, 330) + "\n   odak: " + x.o + " → başlık: [" + x.ab + "] detay: [" + x.ad + "]");
  }
  process.exit(0);
}
const t = s => String(s).replace(/\s+/g, " ").trim();
const cikti = arg[0] || path.join(KOK, "denetim", "ODAK-ADAY-3112.tsv");
fs.writeFileSync(cikti, "grup\tkimlik\tgun\ttur\tdevlet\tbaslik\todak_yer\taday_yer_baslik\taday_yer_detay\tdosya_satir\n" +
  L.map(x => [x.g, x.id, x.t, x.tur, x.dv, x.b, x.o, x.ab, x.ad, x.yer].map(t).join("\t")).join("\n") + "\n");
const say = g => { const k = L.filter(x => x.g === g); return k.length + " (aday yeri olan " + k.filter(x => x.ab || x.ad).length + ", başlıkta " + k.filter(x => x.ab).length + ")"; };
console.log("grup 1 savaş/işgal/toprak: " + say(1) + " · grup 2 kalan: " + say(2) + " · dosya:satır bulunamayan: " + L.filter(x => x.yer === "?").length + " → " + path.relative(KOK, path.resolve(cikti)));
