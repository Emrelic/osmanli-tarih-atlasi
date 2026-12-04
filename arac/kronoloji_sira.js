// kronoloji_sira.js — kronoloji maddelerinin MANTIKSAL SIRASINI üretir ve çelişkileri denetler.
// (Emre, 2 Aralık 2026: tarih alanı kaynaktaki gibi kalır; sıra ayrı alanda tutulur.)
//
//   node arac/kronoloji_sira.js uret [--yaz]   data/kronoloji_sira.json'u üretir (elle yazılmaz)
//   node arac/kronoloji_sira.js denetle        bağ hataları + bozuk çift listesi (çıkış 0/1)
//   node arac/kronoloji_sira.js sinav          kendi sınavı: sağlam girdi geçer, bozuk girdi YAKALANIR
//
// MADDE ALANLARI (elle yazılır, yalnız mantık gerektiriyorsa):
//   kimlik       "m-000123"  değişmez (arac/kronoloji_kimlik.js verir)
//   sonra:[..]   bu madde listedeki maddelerden SONRADIR
//   once:[..]    bu madde listedeki maddelerden ÖNCEDİR
//   sira_dayanak kaynak adı (dergi/TDV maddesi/sayfa) YA DA tam olarak "mantıksal (kaynaksız)" + gerekçe
//
// ÜRETİM: önce bugünkü gösterim sırası (t, gs, kimlik) taban alınır; sonra bağlar, tabana EN YAKIN
// kalarak sağlanır (öncelikli topolojik sıralama). Bağsız madde tabandaki yerinde kalır.
// Tam eşitlik YOKTUR: son bağ kimliktir — bu bir tarih iddiası değil, yalnız sabit sıradır.
//
// `t` ve `gun` HİÇBİR ZAMAN değiştirilmez. `yaklasik_gun` yalnız bağ yüzünden öne/arkaya çekilen maddenin
// türetilmiş günüdür ve YAKLAŞIK sayılır (tarih alanına yazılmaz).
"use strict";
const fs = require("fs"), path = require("path");
const K = require("./kronoloji_kimlik.js");
const KOK = path.resolve(__dirname, "..");
const CIKTI = "data/kronoloji_sira.json";

// ── tarih yardımcıları (proleptik Gregoryen gün sayısı) ─────────────────────
function gunSayisi(y, m, d) { // Howard Hinnant, days_from_civil
  y -= m <= 2 ? 1 : 0; const era = Math.floor(y / 400), yoe = y - era * 400;
  const doy = Math.floor((153 * (m + (m > 2 ? -3 : 9)) + 2) / 5) + d - 1, doe = yoe * 365 + Math.floor(yoe / 4) - Math.floor(yoe / 100) + doy;
  return era * 146097 + doe - 719468;
}
function gundenTarihe(g) {
  g += 719468; const era = Math.floor(g / 146097), doe = g - era * 146097, yoe = Math.floor((doe - Math.floor(doe / 1460) + Math.floor(doe / 36524) - Math.floor(doe / 146096)) / 365);
  let y = yoe + era * 400; const doy = doe - (365 * yoe + Math.floor(yoe / 4) - Math.floor(yoe / 100)), mp = Math.floor((5 * doy + 2) / 153);
  const d = doy - Math.floor((153 * mp + 2) / 5) + 1, m = mp + (mp < 10 ? 3 : -9); if (m <= 2) y++;
  const yy = (y < 0 ? "-" : "") + String(Math.abs(y)).padStart(4, "0");
  return yy + "-" + String(m).padStart(2, "0") + "-" + String(d).padStart(2, "0");
}
const aySonu = (y, m) => gunSayisi(m === 12 ? y + 1 : y, m === 12 ? 1 : m + 1, 1) - 1;

// ── hassasiyet (arac/denetim: KRONOLOJI-SIRA-1129/olc.js ile aynı mantık) ───
const AY = "(ocak|şubat|mart|nisan|mayıs|haziran|temmuz|ağustos|eylül|ekim|kasım|aralık)";
const kucuk = s => String(s == null ? "" : s).replace(/İ/g, "i").replace(/I/g, "ı").toLowerCase();
function tparca(t) { const m = /^(-?\d+)-(\d\d)(?:-(\d\d))?$/.exec(String(t)); return m ? { y: +m[1], m: +m[2], d: m[3] ? +m[3] : null } : null; }
function sinifla(o) {
  const p = tparca(o.t); if (!p) return "okunamadi";
  let k = o.kesinlik; if (k && typeof k === "object") k = k.t || k.f || k.tarih;
  const KM = { gun: "gun", ay: "ay", yil: "yil", onyil: "kaba", yuzyil: "kaba", binyil: "kaba", belirsiz: "kaba" };
  if (k && KM[k]) return KM[k];
  if (o.aralik) return "kaba";
  const g = kucuk(o.gun);
  if (g) {
    const ana = g.replace(/\([^)]*\)|\[[^\]]*\]/g, " ").trim();
    if (/yüzyıl|\byy\b|binyıl|on yıl|[0-9]'(l[ae]r)|civar|dolay|yaklaşık|\barası\b|^c(a)?\./.test(ana)) return "kaba";
    const tamGun = new RegExp("(^|[^0-9])\\d{1,2}(\\s*[-–/]\\s*\\d{1,2})?\\s+" + AY).test(ana) || /^\d{4}-\d\d-\d\d$/.test(ana);
    const suphe = /gün (bilinmiyor|yok|vermez|teyitsiz|kesin değil)|günü (bilinmiyor|yok)|yalnız (yıl|ay)|yıl veri|gün vermiyor/.test(g);
    if (tamGun && !/yalnız (yıl|ay)|gün (bilinmiyor|yok|teyitsiz|kesin değil)|günü (bilinmiyor|yok)/.test(g)) return "gun";
    if (new RegExp(AY).test(ana)) return /yalnız yıl/.test(g) ? "yil" : "ay";
    if (/^(h\.\s*)?[0-9 .\/–-]+(h\.)?$|^m[ös] ?\d+$|yılı?$|^\d{3,4}\b/.test(ana) || suphe) return /^(mö )?\d+\s*[-–]\s*(mö )?\d+$/.test(ana) ? "kaba" : "yil";
  }
  if (p.d == null) return "ay";
  if (p.m === 1 && p.d === 1) return "yil"; // açıklamasız 1 Ocak: yıl gibi ele alınır (yer tutucu olabilir)
  return "gun";
}
// Ay hassasiyetli maddede ay: `gun` metninde Miladî ay adı varsa O (çoğu kayıtta t=YYYY-01-01 yer tutucudur,
// ay yalnız gun metnindedir: "2 H. Şevval / 624 Nisan (günü bilinmiyor)"); yoksa t'nin ayı.
const AYNO = { ocak: 1, "şubat": 2, mart: 3, nisan: 4, "mayıs": 5, haziran: 6, temmuz: 7, "ağustos": 8, "eylül": 9, ekim: 10, "kasım": 11, "aralık": 12 };
function aydan(o, p) {
  const ana = kucuk(o.gun).replace(/\([^)]*\)|\[[^\]]*\]/g, " "), bul = [...ana.matchAll(new RegExp(AY, "g"))].map(m => AYNO[m[1]]);
  return bul.length ? bul[bul.length - 1] : p.m;
}
// pencere [lo, hi] gün sayısı; kaba/okunamadı → null (pencere denetimi yapılmaz)
function pencere(o) {
  const p = tparca(o.t); if (!p) return null; const s = sinifla(o);
  if (s === "gun") return p.d ? [gunSayisi(p.y, p.m, p.d), gunSayisi(p.y, p.m, p.d)] : [gunSayisi(p.y, p.m, 1), gunSayisi(p.y, p.m, 1)];
  if (s === "ay") { const m = aydan(o, p); return [gunSayisi(p.y, m, 1), aySonu(p.y, m)]; }
  if (s === "yil") return [gunSayisi(p.y, 1, 1), gunSayisi(p.y, 12, 31)];
  return null;
}
// Taban sıra anahtarı: pencereli maddede pencerenin ilk günü (ay bilinen madde, yer tutucu 1 Ocak'a yığılmaz);
// diğerlerinde t.
function tabanGun(o) { const w = pencere(o); if (w) return w[0]; const p = tparca(o.t); return p ? gunSayisi(p.y, p.m, p.d || 1) : 0; }

// ── öncelikli kuyruk ────────────────────────────────────────────────────────
class Yigin { constructor() { this.a = []; }
  it(x) { const a = this.a; a.push(x); let i = a.length - 1; while (i) { const p = (i - 1) >> 1; if (a[p][0] <= a[i][0]) break; [a[p], a[i]] = [a[i], a[p]]; i = p; } }
  al() { const a = this.a, r = a[0], s = a.pop(); if (a.length) { a[0] = s; let i = 0; for (;;) { let l = 2 * i + 1, rr = l + 1, m = i; if (l < a.length && a[l][0] < a[m][0]) m = l; if (rr < a.length && a[rr][0] < a[m][0]) m = rr; if (m === i) break; [a[m], a[i]] = [a[i], a[m]]; i = m; } } return r; }
  get boy() { return this.a.length; } }

// ── çekirdek: maddeler [{o, ad?}] → { sira, yaklasik, hatalar } ─────────────
function hesapla(maddeler) {
  const hatalar = [], ix = new Map();
  maddeler.forEach((x, i) => { if (!x.o.kimlik) hatalar.push("kimliksiz madde: " + (x.o.b || "").slice(0, 50)); else if (ix.has(x.o.kimlik)) hatalar.push("çift kimlik: " + x.o.kimlik); else ix.set(x.o.kimlik, i); });
  // taban sıra: (t günü, gs, kimlik numarası)
  const num = x => +String(x.o.kimlik).slice(2) || 0;
  const taban = maddeler.map((x, i) => i).sort((a, b) => {
    const A = maddeler[a], B = maddeler[b], ta = String(A.o.t), tb = String(B.o.t);
    const d = tabanGun(A.o) - tabanGun(B.o); if (d) return d;
    if (ta === tb) { const g = (A.o.gs == null ? 50 : A.o.gs) - (B.o.gs == null ? 50 : B.o.gs); if (g) return g; }
    return num(A) - num(B) || a - b;
  });
  const rank = new Array(maddeler.length); taban.forEach((i, r) => { rank[i] = r; });
  // bağlar: ok[a] = a'dan SONRA gelecekler
  const ok = maddeler.map(() => []), giren = maddeler.map(() => 0), bag = [];
  const kenar = (a, b, kaynakKimlik) => { ok[a].push(b); giren[b]++; bag.push([a, b, kaynakKimlik]); };
  maddeler.forEach((x, i) => {
    for (const [alan, yon] of [["sonra", 1], ["once", -1]]) {
      if (x.o[alan] == null) continue;
      if (!Array.isArray(x.o[alan])) { hatalar.push(x.o.kimlik + ": " + alan + " dizi değil"); continue; }
      for (const h of x.o[alan]) {
        if (!ix.has(h)) { hatalar.push(x.o.kimlik + ": " + alan + " bilinmeyen kimlik " + h); continue; }
        const j = ix.get(h); if (j === i) { hatalar.push(x.o.kimlik + ": " + alan + " kendine bağlı"); continue; }
        if (yon === 1) kenar(j, i, x.o.kimlik); else kenar(i, j, x.o.kimlik);
      }
    }
    if ((x.o.sonra || x.o.once) && !(typeof x.o.sira_dayanak === "string" && x.o.sira_dayanak.trim())) hatalar.push(x.o.kimlik + ": sira_dayanak yok (kaynak ya da 'mantıksal (kaynaksız)')");
  });
  // pencere çelişkisi: a, b'den ÖNCE olmalı ama a'nın en erken günü b'nin en geç gününden sonra
  const pen = maddeler.map(x => pencere(x.o));
  for (const [a, b, kk] of bag) if (pen[a] && pen[b] && pen[a][0] > pen[b][1]) hatalar.push(kk + ": bağ tarihle çelişiyor — " + maddeler[a].o.kimlik + " (" + maddeler[a].o.t + ") " + maddeler[b].o.kimlik + " (" + maddeler[b].o.t + ") maddesinden önce olamaz");
  // öncelikli topolojik sıralama
  const kalan = giren.slice(), h = new Yigin(); for (let i = 0; i < maddeler.length; i++) if (!kalan[i]) h.it([rank[i], i]);
  const sira = new Array(maddeler.length); let n = 0; const yak = new Array(maddeler.length).fill(null);
  while (h.boy) { const [, i] = h.al(); sira[i] = ++n; for (const j of ok[i]) if (!--kalan[j]) h.it([rank[j], j]); }
  if (n !== maddeler.length) hatalar.push("döngü: " + (maddeler.length - n) + " madde bağ döngüsünde");
  // türetilmiş gün: yalnız bağ yüzünden tabandan oynayan, pencereli madde
  const geriye = maddeler.map(() => []); for (const [a, b] of bag) geriye[b].push(a);
  const sirali = maddeler.map((x, i) => i).filter(i => sira[i]).sort((a, b) => sira[a] - sira[b]);
  const turet = new Array(maddeler.length).fill(null);
  for (const i of sirali) {
    if (!geriye[i].length || !pen[i]) continue;
    let g = pen[i][0]; for (const a of geriye[i]) { const ga = turet[a] != null ? turet[a] : (pen[a] ? pen[a][0] : null); if (ga != null && ga > g) g = ga; }
    if (g > pen[i][0] && g <= pen[i][1]) turet[i] = g;
  }
  return { sira, taban: rank, turet, hatalar, bag: bag.length };
}

// ── bozuk çift adayları (başlık/metin kalıbı; yalnız ARAMA — hüküm vermez) ──
function adaylar(maddeler) {
  const k = s => kucuk(s).replace(/’/g, "'"), yil = x => { const m = /^(-?\d+)-/.exec(x.o.t); return m ? m[1] : null; };
  const Y = {}; for (const x of maddeler) { const y = yil(x); if (y != null) (Y[y] = Y[y] || []).push(x); }
  const R = [], gor = new Set();
  const OLAYAD = /(savaşı|muharebesi|zaferi|bozgunu|yenilgisi|antlaşması|kuşatması)/;
  const DUR = new Set(["kuşatma","ölümü","ölümünün","fethi","fethinin","savaşın","savaşı","zaferi","yenilgisi","antlaşması","bundan","bunun","ondan","onun","kısa","uzun","direnişin","yılından","kuşatmanın","muharebesi","seferinin","seferi","düşüşü","ölümünden","olayın","isyanın","işgalin","savaşından","alınmasından","fethinden"]);
  const ATIF = /([a-zçğıöşüâîû-]{5,})'[a-zçğıöşü]{1,4} (?:ardından|sonra(?:sında)?)(?![a-zçğıöşü])/g;
  for (const v of Object.values(Y)) for (const a of v) {
    const b = k(a.o.b);
    for (const m of b.matchAll(ATIF)) { const ad = m[1]; if (DUR.has(ad)) continue;
      for (const c of v) { if (c === a) continue; const cb = k(c.o.b);
        if (cb.startsWith(ad) && OLAYAD.test(cb) && !/ardından|sonra/.test(cb)) { const z = c.o.kimlik + ">" + a.o.kimlik; if (!gor.has(z)) { gor.add(z); R.push({ tur: "T1-metin-atfi", once: c, sonra: a, not: ad }); } } } }
  }
  return R;
}
// aday çift: bugünkü TABAN sırada ters mi, üretilen sırada çözüldü mü?
function cifteBak(maddeler, h, adayListe) {
  const ix = new Map(); maddeler.forEach((x, i) => ix.set(x.o.kimlik, i));
  return adayListe.map(c => { const a = ix.get(c.once.o.kimlik), b = ix.get(c.sonra.o.kimlik);
    return { ...c, tabandaTers: h.taban[a] > h.taban[b], simdiTers: h.sira[a] > h.sira[b] }; });
}

// ── ağır iş: gerçek veri ───────────────────────────────────────────────────
function gercekMaddeler() {
  const liste = K.yuklemeSirasi(), out = [];
  for (const yol of liste) { const d = K.dosyaDizileri(fs.readFileSync(path.join(KOK, yol), "utf8"), yol);
    for (const ad of Object.keys(d)) d[ad].forEach((o, i) => { if (o && typeof o === "object") out.push({ o, yol, ad, i }); }); }
  return out;
}
function cikti(maddeler, h) {
  const sira = {}, yak = {}; maddeler.forEach((x, i) => { sira[x.o.kimlik] = h.sira[i]; if (h.turet[i] != null) yak[x.o.kimlik] = gundenTarihe(h.turet[i]); });
  const ks = Object.keys(sira).sort(); const s2 = {}; for (const z of ks) s2[z] = sira[z]; const y2 = {}; for (const z of Object.keys(yak).sort()) y2[z] = yak[z];
  return JSON.stringify({ surum: 1, aciklama: "ÜRETİLMİŞ: py yerine node arac/kronoloji_sira.js uret --yaz. Elle düzenleme.", n: ks.length, sira: s2, yaklasik_gun: y2 }, null, 0) + "\n";
}

// ── kendi sınavı: iki yönlü ─────────────────────────────────────────────────
function sinav() {
  const hata = [], yap = (id, t, b, ek) => ({ o: Object.assign({ kimlik: id, t, b, kapsam: "ic" }, ek || {}) });
  const dene = (ad, ok) => { if (!ok) hata.push(ad); };
  // 1) Kösedağ: bağ YOKKEN aday ters olmalı (bozuk girdi YAKALANIR)
  let M = [yap("m-000001", "1243-01-01", "Kösedağ'ın ardından Amasya zaptedildi", { gun: "1243", kesinlik: "yil" }), yap("m-000002", "1243-07-01", "Kösedağ Savaşı", { kesinlik: "gun" })];
  let h = hesapla(M), c = cifteBak(M, h, adaylar(M));
  dene("bağsız: aday bulunmalı", c.length === 1); dene("bağsız: ters yakalanmalı", c.length === 1 && c[0].simdiTers);
  // 2) bağ VARKEN çözülmeli (sağlam girdi GEÇER)
  M[0].o.sonra = ["m-000002"]; M[0].o.sira_dayanak = "mantıksal (kaynaksız) — madde metni: Kösedağ'ın ardından";
  h = hesapla(M); c = cifteBak(M, h, adaylar(M));
  dene("bağlı: hata yok", h.hatalar.length === 0); dene("bağlı: sıra düzeldi", h.sira[1] === 1 && h.sira[0] === 2); dene("bağlı: aday çözülmüş", c.length === 1 && !c[0].simdiTers && c[0].tabandaTers);
  dene("bağlı: yaklaşık gün türetildi", h.turet[0] === gunSayisi(1243, 7, 1));
  // 3) temiz sıra: ters aday yok
  M = [yap("m-000001", "1243-07-01", "Kösedağ Savaşı"), yap("m-000002", "1243-09-01", "Kösedağ'ın ardından Amasya zaptedildi")];
  h = hesapla(M); c = cifteBak(M, h, adaylar(M)); dene("temiz: ters yok", c.length === 1 && !c[0].simdiTers);
  // 4) hatalar YAKALANMALI
  const hatali = (ad, ek1, ek2) => { const m = [yap("m-000001", "1243-01-01", "a", ek1), yap("m-000002", "1243-07-01", "b", ek2)]; const r = hesapla(m); dene(ad, r.hatalar.length > 0); };
  hatali("döngü", { sonra: ["m-000002"], sira_dayanak: "x" }, { sonra: ["m-000001"], sira_dayanak: "x" });
  hatali("bilinmeyen kimlik", { sonra: ["m-999999"], sira_dayanak: "x" });
  hatali("dayanaksız bağ", { sonra: ["m-000002"] });
  hatali("kendine bağ", { sonra: ["m-000001"], sira_dayanak: "x" });
  // pencere çelişkisi: ikisi de gün hassasiyetli; a (temmuz) b'den (ocak) ÖNCE denmiş → tarih mantıkla çelişir
  const m2 = [yap("m-000001", "1243-07-01", "a", { kesinlik: "gun", once: ["m-000002"], sira_dayanak: "x" }), yap("m-000002", "1243-01-05", "b", { kesinlik: "gun" })];
  // ters yönün sağlamı: aynı iki madde, a b'den SONRA denmiş → çelişki OLMAMALI
  const m2s = [yap("m-000001", "1243-07-01", "a", { kesinlik: "gun", sonra: ["m-000002"], sira_dayanak: "x" }), yap("m-000002", "1243-01-05", "b", { kesinlik: "gun" })];
  dene("gün-gün sağlam bağ geçmeli", hesapla(m2s).hatalar.length === 0);
  dene("gün-gün pencere çelişkisi", hesapla(m2).hatalar.some(z => /tarihle çelişiyor/.test(z)));
  const m3 = [yap("m-000001", "1243-07-01", "a", { kesinlik: "gun" }), yap("m-000001", "1243-08-01", "b")]; dene("çift kimlik", hesapla(m3).hatalar.some(z => /çift kimlik/.test(z)));
  // 5) eşitlik yok: aynı t, bağsız → kimlik sırası, hepsi farklı
  const m4 = [yap("m-000003", "1300-01-01", "c"), yap("m-000001", "1300-01-01", "a"), yap("m-000002", "1300-01-01", "b")]; const r4 = hesapla(m4);
  dene("eşitlik yok", new Set(r4.sira).size === 3 && r4.sira[1] === 1 && r4.sira[2] === 2 && r4.sira[0] === 3);
  // 6) gs tabanı korur (1789 örneği)
  const m5 = [yap("m-000001", "1789-04-07", "cülûs", { gs: 20, gun: "7 Nisan 1789" }), yap("m-000002", "1789-04-07", "ölüm", { gs: 10, gun: "7 Nisan 1789" })]; const r5 = hesapla(m5);
  dene("gs tabanı", r5.sira[1] === 1 && r5.sira[0] === 2);
  // 7) gün sayısı gidiş-dönüş
  for (const [y, m, d] of [[1243, 7, 1], [-331, 1, 1], [2000, 2, 29], [1, 1, 1], [-22206, 12, 31]]) dene("tarih " + y, gundenTarihe(gunSayisi(y, m, d)) === (y < 0 ? "-" : "") + String(Math.abs(y)).padStart(4, "0") + "-" + String(m).padStart(2, "0") + "-" + String(d).padStart(2, "0"));
  return hata;
}

// ── bağ yazma: baglar.json → maddelerin içine `sonra:[…], sira_dayanak:"…"` ─────────────────────────
// girdi: [{ kimlik, sonra:[…], dayanak:"…" }]. Yalnız o iki alan eklenir; yazmadan önce yeniden yüklenip
// maddenin geri kalanının AYNI olduğu doğrulanır. İdempotent (zaten bağı olan madde atlanır).
function bagYaz(girdi, yaz) {
  const liste = K.yuklemeSirasi(), yerleri = new Map(), rapor = { yazilan: [], atlanan: [], hata: [] };
  for (const yol of liste) { const d = K.dosyaDizileri(fs.readFileSync(path.join(KOK, yol), "utf8"), yol); for (const ad of Object.keys(d)) for (const o of d[ad]) if (o && o.kimlik) yerleri.set(o.kimlik, yol); }
  const dosyaIs = {}; for (const g of girdi) { const yol = yerleri.get(g.kimlik); if (!yol) { rapor.hata.push(g.kimlik + ": madde bulunamadı"); continue; } (dosyaIs[yol] = dosyaIs[yol] || []).push(g); }
  for (const yol of Object.keys(dosyaIs)) {
    let metin = fs.readFileSync(path.join(KOK, yol), "utf8"); const once = K.dosyaDizileri(metin, yol), eklenen = {};
    for (const g of dosyaIs[yol]) {
      const kayit = [].concat(...Object.values(once)).find(o => o.kimlik === g.kimlik);
      if (kayit.sonra || kayit.once) { rapor.atlanan.push(g.kimlik + ": bağı zaten var"); continue; }
      const re = new RegExp("([\"']?)kimlik\\1\\s*:\\s*\"" + g.kimlik + "\"\\s*,?"), m = re.exec(metin);
      if (!m || new RegExp(re.source, "g")[Symbol.match](metin).length !== 1) { rapor.hata.push(g.kimlik + ": kimlik alanı metinde tek değil"); continue; }
      const q = m[1], p = m.index + m[0].length, virgulVar = /,\s*$/.test(m[0]);
      const ek = (virgulVar ? "" : ",") + " " + q + "sonra" + q + ":" + JSON.stringify(g.sonra) + ", " + q + "sira_dayanak" + q + ":" + JSON.stringify(g.dayanak) + (virgulVar ? "," : "");
      metin = metin.slice(0, p) + ek + metin.slice(p); eklenen[g.kimlik] = g;
    }
    const sonra = K.dosyaDizileri(metin, yol); let tamam = true;
    for (const ad of Object.keys(once)) { if (!sonra[ad] || sonra[ad].length !== once[ad].length) { tamam = false; break; }
      once[ad].forEach((o, i) => { const b = Object.assign({}, sonra[ad][i]), g = eklenen[o.kimlik];
        if (g) { if (JSON.stringify(b.sonra) !== JSON.stringify(g.sonra) || b.sira_dayanak !== g.dayanak) tamam = false; delete b.sonra; delete b.sira_dayanak; }
        if (JSON.stringify(Object.keys(o).sort().map(z => [z, o[z]])) !== JSON.stringify(Object.keys(b).sort().map(z => [z, b[z]]))) tamam = false; }); }
    if (!tamam) { rapor.hata.push(yol + ": doğrulama tutmadı, YAZILMADI"); continue; }
    if (Object.keys(eklenen).length) { if (yaz) fs.writeFileSync(path.join(KOK, yol), metin, "utf8"); rapor.yazilan.push(yol + " (" + Object.keys(eklenen).length + ")"); }
  }
  return rapor;
}

module.exports = { hesapla, adaylar, cifteBak, sinifla, pencere, gunSayisi, gundenTarihe, bagYaz };
if (require.main === module) {
  const k = process.argv[2];
  if (k === "sinav") { const h = sinav(); console.log(h.length ? "SINAV BAŞARISIZ:\n" + h.join("\n") : "sınav tamam"); process.exit(h.length ? 1 : 0); }
  else if (k === "bag-yaz") {
    const g = JSON.parse(fs.readFileSync(path.join(KOK, process.argv[3]), "utf8")), r = bagYaz(g, process.argv.includes("--yaz"));
    console.log(JSON.stringify({ mod: process.argv.includes("--yaz") ? "YAZILDI" : "KURU", istenen: g.length, dosya: r.yazilan.length, atlanan: r.atlanan, hata: r.hata }, null, 1)); fs.writeFileSync(path.join(process.env.KIMLIK_CIKTI || KOK, "bag_yazilan.txt"), r.yazilan.join("\n")); process.exit(r.hata.length ? 1 : 0);
  }
  else if (k === "uret" || k === "denetle") {
    const M = gercekMaddeler(), h = hesapla(M), cift = cifteBak(M, h, adaylar(M));
    if (k === "uret") {
      if (h.hatalar.length) { console.log("HATA:\n" + h.hatalar.slice(0, 30).join("\n")); process.exit(1); }
      const s = cikti(M, h); if (process.argv.includes("--yaz")) fs.writeFileSync(path.join(KOK, CIKTI), s, "utf8");
      console.log((process.argv.includes("--yaz") ? "YAZILDI " : "KURU ") + CIKTI + " madde=" + M.length + " bağ=" + h.bag + " yaklaşık_gün=" + h.turet.filter(z => z != null).length + " bayt=" + s.length); process.exit(0);
    }
    // denetle
    const ters = cift.filter(c => c.simdiTers), cozulen = cift.filter(c => c.tabandaTers && !c.simdiTers);
    let diskte = null; try { diskte = JSON.parse(fs.readFileSync(path.join(KOK, CIKTI), "utf8")); } catch (e) { }
    const tutarsiz = diskte ? M.filter((x, i) => diskte.sira[x.o.kimlik] !== h.sira[i]).length : "dosya yok";
    console.log(JSON.stringify({ madde: M.length, bag: h.bag, bagHatasi: h.hatalar.length, aday: cift.length, tabandaTers: cift.filter(c => c.tabandaTers).length, cozulen: cozulen.length, BOZUK_CIFT: ters.length, sira_dosyasi_tutarsiz: tutarsiz }, null, 1));
    h.hatalar.slice(0, 20).forEach(z => console.log("HATA " + z)); ters.slice(0, 20).forEach(c => console.log("BOZUK " + c.tur + " " + c.once.o.kimlik + " (" + c.once.o.t + ") < " + c.sonra.o.kimlik + " (" + c.sonra.o.t + ") " + (c.once.o.b || "").slice(0, 50)));
    process.exit(h.hatalar.length || ters.length || (diskte && tutarsiz) ? 1 : 0);
  } else { console.log("kullanım: uret [--yaz] | denetle | sinav"); process.exit(2); }
}
