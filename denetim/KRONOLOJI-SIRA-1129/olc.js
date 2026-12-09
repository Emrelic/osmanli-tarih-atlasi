// Salt okuma: hassasiyet sınıfı + öbek sayımı. node olc.js madde.json [kok]
const { madde } = require(process.argv[2]);
const say = (x, k) => (x[k] = (x[k] || 0) + 1);
const AY = "(ocak|şubat|mart|nisan|mayıs|haziran|temmuz|ağustos|eylül|ekim|kasım|aralık)";
const AYNO = { ocak: 1, "şubat": 2, mart: 3, nisan: 4, "mayıs": 5, haziran: 6, temmuz: 7, "ağustos": 8, "eylül": 9, ekim: 10, "kasım": 11, "aralık": 12 };
const kucuk = s => s.replace(/İ/g, "i").replace(/I/g, "ı").toLowerCase();
function tp(t) { const m = /^(-?\d+)-(\d\d)(?:-(\d\d))?$/.exec(t); return m ? { y: +m[1], m: +m[2], d: m[3] ? +m[3] : null } : null; }
function sinif(o) {
  const p = tp(String(o.t));
  if (!p) return ["okunamadi", "t"];
  let k = o.kesinlik; if (k && typeof k === "object") k = k.t || k.f || k.tarih;
  const K = { gun: "gun", ay: "ay", yil: "yil", onyil: "kaba", yuzyil: "kaba", binyil: "kaba", belirsiz: "kaba" };
  if (k && K[k]) return [K[k], "kesinlik"];
  if (o.aralik) return ["kaba", "aralik"];
  const g = kucuk(String(o.gun || ""));
  if (g) {
    const ana = g.replace(/\([^)]*\)|\[[^\]]*\]/g, " ").trim();
    if (/yüzyıl|\byy\b|binyıl|on yıl|[0-9]'(l[ae]r)|civar|dolay|yaklaşık|\barası\b|^c(a)?\./.test(ana)) return ["kaba", "gun-metni"];
    const tamGun = new RegExp("(^|[^0-9])\\d{1,2}(\\s*[-–/]\\s*\\d{1,2})?\\s+" + AY).test(ana) || /^\d{4}-\d\d-\d\d$/.test(ana);
    const suphe = /gün (bilinmiyor|yok|vermez|teyitsiz|kesin değil)|günü (bilinmiyor|yok)|yalnız (yıl|ay)|yıl veri|gün vermiyor/.test(g);
    if (tamGun && !/yalnız (yıl|ay)|gün (bilinmiyor|yok|teyitsiz|kesin değil)|günü (bilinmiyor|yok)/.test(g)) return ["gun", "gun-metni"];
    if (new RegExp(AY).test(ana)) return [/yalnız yıl/.test(g) ? "yil" : "ay", "gun-metni"];
    if (/^(h\.\s*)?[0-9 .\/–-]+(h\.)?$|^m[ös] ?\d+$|yılı?$|^\d{3,4}\b/.test(ana) || suphe) {
      if (/^(mö )?\d+\s*[-–]\s*(mö )?\d+$/.test(ana)) return ["kaba", "gun-metni"];
      return ["yil", "gun-metni"];
    }
  }
  if (p.d == null) return ["ay", "t"];
  if (p.m === 1 && p.d === 1) return ["belirsiz-0101", "t"];
  return ["gun-t", "t"];
}
const H = {}, Hk = {}, kdeg = {}, gsdeg = {}, grupH = {};
const ornek = {};
for (const x of madde) {
  const [s, nereden] = sinif(x.o); x.s = s; x.p = tp(String(x.o.t));
  say(H, s); say(Hk, s + " <" + nereden);
  say(kdeg, JSON.stringify(x.o.kesinlik) );
  if (x.o.gs != null) say(gsdeg, x.dizi.startsWith("OLAYLAR") ? "OLAYLAR" : "KRONOLOJI");
  (ornek[s + "<" + nereden] = ornek[s + "<" + nereden] || []).push((x.o.gun || "-") + " | " + x.o.t);
}
console.log("toplam", madde.length); console.log("hassasiyet", H); console.log(Hk);
console.log("kesinlik", kdeg); console.log("gs", gsdeg);
for (const k in ornek) { const a = ornek[k], n = Math.max(1, Math.floor(a.length / 8)); console.log("--", k, a.filter((_, i) => i % n === 0).slice(0, 8)); }
// öbekler
function obek(liste, ad) {
  const G = {}, A = {}, Y = {};
  for (const x of liste) {
    if (!x.p) continue;
    const y = x.p.y, m = x.p.m;
    // gün öbeği: aynı t (hassasiyet ne olursa olsun, sitede aynı güne düşer)
    (G[x.o.t] = G[x.o.t] || []).push(x);
    (A[y + "-" + m] = A[y + "-" + m] || []).push(x);
    (Y[y] = Y[y] || []).push(x);
  }
  const ozet = (M, kos) => { const a = Object.values(M).filter(v => v.length > 1 && (!kos || kos(v))); return { obek: a.length, madde: a.reduce((s, v) => s + v.length, 0), enBuyuk: a.reduce((s, v) => Math.max(s, v.length), 0) }; };
  console.log("\n##", ad, liste.length);
  console.log("aynı t (hepsi)", ozet(G));
  const gunlu = {}; for (const [k, v] of Object.entries(G)) gunlu[k] = v.filter(x => x.s === "gun" || x.s === "gun-t");
  console.log("aynı gün (yalnız gün hassasiyetli üyeler)", ozet(gunlu));
  console.log("aynı ay: içinde ay hassasiyetli madde olan", ozet(A, v => v.some(x => x.s === "ay")));
  console.log("aynı yıl: içinde yıl/belirsiz-0101 madde olan", ozet(Y, v => v.some(x => x.s === "yil" || x.s === "belirsiz-0101")));
  console.log("aynı takvim yılı (hepsi)", ozet(Y));
  console.log("kaba maddeler", liste.filter(x => x.s === "kaba").length, "tekil yıl", Object.keys(Y).length);
}
obek(madde, "TÜMÜ");
obek(madde.filter(x => x.dizi.startsWith("OLAYLAR")), "OLAYLAR* (Değişmez 2 evreni)");
// mükerrer: aynı t + aynı başlık
const B = {}; for (const x of madde) say(B, x.o.t + "|" + x.o.b);
const d = Object.values(B).filter(v => v > 1);
console.log("\naynı t+başlık tekrarı: öbek", d.length, "fazla kopya", d.reduce((s, v) => s + v - 1, 0));
const tam = {}; for (const x of madde) say(tam, x.o.t + "|" + x.o.b + "|" + x.o.d);
console.log("aynı t+b+d birebir kopya fazlası", Object.values(tam).reduce((s, v) => s + v - 1, 0));
const ys = madde.filter(x => x.p).map(x => x.p.y); console.log("yıl aralığı", Math.min(...ys), Math.max(...ys));
for (const f of ["ikiz_cekirdek", "tasindi", "sira", "hassasiyet", "sinir_kaydi"]) { const z = madde.filter(x => x.o[f] != null); console.log(f, z.length, z.slice(0, 2).map(x => JSON.stringify(x.o[f]).slice(0, 120) + " @" + x.dosya)); }
