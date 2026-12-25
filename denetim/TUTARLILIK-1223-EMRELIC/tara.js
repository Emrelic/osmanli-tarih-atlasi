// Kayıtlar arası tarih tutarlılığı taraması (yalnız okur). Çıktı: celiski.tsv
// Kullanım: node denetim/TUTARLILIK-1223-EMRELIC/tara.js
const fs = require("fs"), vm = require("vm"), path = require("path");
const { yukle, KOK } = require("./yukle.js");
const { g } = yukle();

// --- tarih ---
const AY = ["ocak", "şubat", "mart", "nisan", "mayıs", "haziran", "temmuz", "ağustos", "eylül", "ekim", "kasım", "aralık"];
const kucuk = s => String(s || "").replace(/İ/g, "i").replace(/I/g, "ı").toLowerCase();
function iso(s, kesinlik, metin) {
  const m = /^\s*(-?\d{1,6})(?:-(\d\d))?(?:-(\d\d))?/.exec(String(s == null ? "" : s));
  if (!m) return null;
  const r = { y: +m[1], m: m[2] ? +m[2] : null, d: m[3] ? +m[3] : null, ham: String(s) };
  if (r.m === 1 && r.d === 1) r.m = r.d = null; // yalnız yıl sayılır
  const k = kesinlik && typeof kesinlik === "object" ? kesinlik.f : kesinlik;
  if (k === "yil" || k === "onyil" || k === "yuzyil" || k === "belirsiz") r.m = r.d = null;
  if (k === "ay") r.d = null;
  if (metin && r.d === 1) { // ay hassasiyetli yazım: metinde "1 <Ay>" yoksa gün sayma
    const t = kucuk(metin);
    if (t && !/(^|[^\d])1 (ocak|şubat|mart|nisan|mayıs|haziran|temmuz|ağustos|eylül|ekim|kasım|aralık)/.test(t)) r.d = null;
  }
  return r;
}
// serbest Türkçe metindeki tarihler: "10 Kasım 1444", "Kasım 1444", "1444", "MÖ 401"
function metinTarihleri(s) {
  const t = kucuk(s), out = [];
  const re = new RegExp("(mö\\s*)?(?:(?:(\\d{1,2})\\s*(?:[-–]\\s*\\d{1,2}\\s+)?)?(" + AY.join("|") + ")\\s+)?(?<![\\d])(\\d{3,4})(?![\\d])", "g");
  let m;
  while ((m = re.exec(t))) {
    let y = +m[4]; if (m[1]) y = -(y - 1);
    out.push({ y, m: m[3] ? AY.indexOf(m[3]) + 1 : null, d: m[3] && m[2] ? +m[2] : null, ham: m[0].trim(), i: m.index });
  }
  return out;
}
const jdn = t => Date.UTC(2000, (t.m || 1) - 1, t.d || 1) / 864e5 + (t.y - 2000) * 365.2425;
// null = uyumlu, yoksa fark türü
function fark(a, b) {
  if (!a || !b) return null;
  if (a.y !== b.y) return "yıl";
  if (a.m && b.m && a.m !== b.m) return a.d && b.d && Math.abs(jdn(a) - jdn(b)) <= 14 ? "gün" : "ay";
  if (a.d && b.d && a.d !== b.d) return "gün";
  return null;
}
function farkNotu(a, b) {
  const f = fark(a, b);
  if (f === "yıl") return "yıl farkı " + Math.abs(a.y - b.y) + (Math.abs(a.y - b.y) === 1 && (!a.d || !b.d) ? " (hicrî yıl çevirisi olabilir)" : "");
  if (a.d && b.d) {
    const n = Math.round(Math.abs(jdn(a) - jdn(b)));
    return f + " farkı " + n + " gün" + (n >= 7 && n <= 13 && a.y >= 1300 && a.y <= 1923 ? " (Jülyen/Gregoryen olabilir)" : "");
  }
  return f + " farkı";
}

// --- ad ---
const sade = s => kucuk(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ı/g, "i").replace(/[’'`ʿʾ]/g, "'").replace(/[^a-z0-9'.]+/g, " ").trim();
const kokler = s => sade(s).split(" ").map(w => w.replace(/'.*$/, "").replace(/\.$/, "")).filter(Boolean);

// --- kayıt evreni ---
const maddeler = [];
const dizi = v => Array.isArray(v) ? v : Object.values(v || {});
for (const [k, v] of Object.entries(g)) {
  if (!/^(OLAYLAR|KRONOLOJI)(_|$)/.test(k)) continue;
  (function gez(x) {
    if (!x || typeof x !== "object") return;
    if (typeof x.t === "string" && typeof x.b === "string") { maddeler.push(x); return; }
    for (const y of Object.values(x)) gez(y);
  })(v);
}
for (const d of dizi(g.DEVLETLER)) for (const m of d.kronoloji || []) { if (m.t && m.b) { Object.defineProperty(m, "dev", { value: d.id, configurable: true }); maddeler.push(m); } }
const benzersiz = [...new Set(maddeler)];
for (const m of benzersiz) {
  const gunMetni = m.gun || (/-01$/.test(m.t) ? m.b + ' ' : null);
  Object.defineProperty(m, "_t", { value: iso(m.t, m.kesinlik, gunMetni), writable: true });
  Object.defineProperty(m, "_k", { value: kokler(m.b) });
}
const dosya = o => (o.__f || "?").replace(/^data\//, "");
const mad = m => `${dosya(m)} ${m.kimlik || ""}${m.dev ? " [" + m.dev + "]" : ""}: ${m.b}`;
const deger = m => m.t + (m.gun ? " (" + m.gun + ")" : "");

const sonuc = [], anahtar = new Set();
function ekle(sinif, k1, v1, k2, v2, not) {
  const a = [sinif, k1, v1, k2, v2].join("§");
  if (anahtar.has(a)) return;
  anahtar.add(a);
  sonuc.push([sinif, k1, v1, k2, v2, not]);
}

// ---- (a) savaş kaydı <-> kronoloji ----
const savaslar = [];
for (const [k, v] of Object.entries(g)) {
  if (/^SAVASLAR(_|$)/.test(k)) for (const s of dizi(v)) if (s && s.t && s.ad) savaslar.push({ o: s, ad: s.ad, t: iso(s.t, s.kesinlik), bit: s.bitis ? iso(s.bitis) : null, ham: s.t + (s.bitis ? "…" + s.bitis : "") });
  if (/^SAVAS_KUNYE/.test(k)) for (const s of dizi(v)) if (s && s.savas_t && s.savas_ad) savaslar.push({ o: s, ad: s.savas_ad, t: iso(s.savas_t), bit: s.savas_t_ek ? iso(s.savas_t_ek) : null, ham: s.savas_t });
}
const TUR_RE = {
  kusatma: /kuşatma|fethi|fethedil|fethett|alınışı|alındı|düşüşü|düştü|zaptı|zapt/,
  meydan: /savaşı|muharebe|meydan|bozgun|zaferi/,
  deniz: /deniz|baskını|savaşı|muharebe/,
  baskin: /baskın/
};
const GENEL = new Set("savasi savaslari muharebesi muharebeleri kusatmasi kusatma baskini baskin fethi zaferi meydan deniz ve ile i ii iii iv v vi vii viii ix x birinci ikinci ucuncu dorduncu buyuk kucuk seferi harbi onunde yakininda bozgunu muharebe savas kalesi kale alinisi dususu muhasarasi cenk ust uste son ilk".split(" "));
const siraNo = ad => { const m = /(^|\s|\()(III|II|IV|I|Birinci|İkinci|Üçüncü)(\.|\s)/.exec(ad); return m ? ({ Birinci: "I", İkinci: "II", Üçüncü: "III" }[m[2]] || m[2]) : null; };
// savaş adı (yer) ile savaş adı-sözcüğü yan yana olmalı: "Belgrad ... karar" gibi anmalar elenir
const NOUN = /^(savasi|savasinda|muharebesi|muharebesinde|kusatmasi|kusatildi|kusatti|fethi|fethedildi|fethedilmesi|zaferi|baskini|meydan|deniz|bozgunu|dususu|dustu|alinisi|alindi|zapti|onunde|yakininda)/;
const ozneMi = (oz, k) => { const i = k.indexOf(oz[oz.length - 1]); return i >= 0 && k.slice(i + 1, i + 4).some(w => NOUN.test(w)); };
let aEslesen = 0;
for (const s of savaslar) {
  if (!s.t) continue;
  const yerAd = s.ad.replace(/\([^)]*\)/g, " ");
  const oz = kokler(yerAd).filter(w => !GENEL.has(w) && w.length > 2 && !/^\d/.test(w));
  if (!oz.length) continue;
  const tur = /baskın/.test(kucuk(s.ad)) ? "baskin" : /kuşatma|fethi/.test(kucuk(s.ad)) ? "kusatma" : /deniz/.test(kucuk(s.ad)) ? "deniz" : /savaş|muharebe|zafer|bozgun/.test(kucuk(s.ad)) ? "meydan" : ({ kusatma: "kusatma", meydan: "meydan", deniz: "deniz" })[s.o.tur];
  if (!tur) continue;
  const no = siraNo(s.ad);
  const aday = benzersiz.filter(m => m._t && Math.abs(m._t.y - s.t.y) <= 2 && TUR_RE[tur].test(kucuk(m.b)) && oz.every(w => m._k.includes(w))
    && !(no && siraNo(m.b) && no !== siraNo(m.b)) && !/öncesi|hazırlı|yıl dönümü|haberi|antlaşma|barışı|ateşkes|mütareke|sonra|ardından|getirilen|karar|başla|sona er|ilan|katıl|girdi|(savaşı|muharebesi|kuşatması|zaferi|baskını|fethi)['’]n[dy]/.test(kucuk(m.b))
    && ozneMi(oz, m._k));
  if (!aday.length) continue;
  aEslesen++;
  const uyar = m => !fark(s.t, m._t) || (s.bit && m._t.d && jdn(m._t) >= jdn(s.t) - 0.5 && jdn(m._t) <= jdn(s.bit) + 0.5) || (s.bit && !fark(s.bit, m._t));
  const uyumlu = aday.filter(uyar);
  for (const m of aday) {
    if (uyar(m)) continue;
    // evre farkı (yanlış alarm): kuşatma başlangıcı <-> düşüş; çok günlü meydan savaşı; asker gönderme / çıkarma
    const gunF = s.t.d && m._t.d ? jdn(m._t) - jdn(s.t) : null;
    if (tur === "kusatma" && /fethi|düşüşü|düştü|alınış|başarısız|kaldırıl/.test(kucuk(m.b)) && gunF !== null && gunF > 0 && gunF <= 200) continue;
    if (gunF !== null && Math.abs(gunF) <= 2) continue;
    if (/gönderdi|işgal etti|sefer:|seferi:/.test(kucuk(m.b))) continue;
    // başka bir madde uyumluysa yalnız açıkça aynı savaşı anlatan maddeyi (savaş adıyla) bildir
    if (uyumlu.length && !/savaşı|muharebesi|baskını/.test(kucuk(m.b))) continue;
    ekle("a-savas", `${dosya(s.o)}: ${s.ad}`, s.ham, mad(m), deger(m), farkNotu(s.t, m._t) + (uyumlu.length ? "; başka " + uyumlu.length + " madde savaş kaydıyla uyumlu" : "; uyumlu madde yok") + (s.bit ? "; kayıt aralıklı" : ""));
  }
}

// ---- (b) devlet künyesi <-> kuruluş/yıkılış ----
const KUR = /(kuruldu|kuruluşu|kurdu|kurulması|kurulur)/, SON = /(yıkıldı|yıkılışı|son buldu|sona erdi|sona erişi|ortadan kalktı|ilga edildi|tarihe karıştı)/;
const TUR_AD = new Set("devleti devlet beyligi hanligi imparatorlugu kralligi sultanligi cumhuriyeti emirligi prensligi dukaligi hanedani hanedanligi hidivligi ve".split(" "));
let bEslesen = 0;
const adSay = new Map();
for (const d of dizi(g.DEVLETLER)) { const a = kokler(d.ad.replace(/\([^)]*\)/g, " ")).join(" "); adSay.set(a, (adSay.get(a) || 0) + 1); }
for (const d of dizi(g.DEVLETLER)) {
  for (const [uc, turK] of [["f", "kurulus"], ["t", "son"]]) {
    const dt = iso(d[uc], d.kesinlik && typeof d.kesinlik === "object" ? d.kesinlik[uc] : d.kesinlik);
    if (!dt || (uc === "t" && d.t === "1923-10-29")) continue;
    const ic = (d.kronoloji || []).filter(m => m.tur === turK && m._t);
    if (ic.length) {
      bEslesen++;
      if (!(d.kronoloji || []).some(m => m._t && !fark(dt, m._t)) && !(uc === 'f' && d.f === '1281-01-01')) {
        const m = ic.slice().sort((a, b) => Math.abs(jdn(a._t) - jdn(dt)) - Math.abs(jdn(b._t) - jdn(dt)))[0];
        ekle("b-kunye-ic", `${dosya(d)}: ${d.id}.${uc} (${d.ad})`, d[uc], mad(m), deger(m), farkNotu(dt, m._t) + "; künyenin kendi '" + turK + "' maddesi" + (ic.length > 1 ? " (" + ic.length + " adet, hiçbiri uymuyor)" : "") + (Math.abs(m._t.y - dt.y) > 10 ? "; büyük fark (madde başka bir aşamayı anlatıyor olabilir)" : "") + (/yaklaşık|civarı|tartışma|geleneksel/.test(kucuk(m.b + " " + (m.gun || ""))) ? "; yaklaşıklık beyanlı" : ""));
      }
    }
    // künye dışı maddeler: başlık devlet adıyla başlamalı ve kuruluş/yıkılış demeli
    const ad = kokler(d.ad.replace(/\([^)]*\)/g, " "));
    if (ad.length < 2 || (adSay.get(ad.join(" ")) || 0) > 1) continue;
    const re = turK === "kurulus" ? KUR : SON;
    for (const m of benzersiz) {
      if (m.dev === d.id || !m._t || Math.abs(m._t.y - dt.y) > 60) continue;
      const b = m._k;
      if (!ad.every((w, i) => b[i] === w) || !re.test(kucuk(m.b))) continue;
      const sonra = sade(m.b).split(" ").slice(ad.length).join(" ");
      if (!(turK === "kurulus" ? /^(nin )?(kurul|kurulus)/ : /^(nin )?(yikil|son bul|sona er|ortadan|ilga|tarihe)/).test(sonra)) continue;
      bEslesen++;
      if (fark(dt, m._t)) ekle("b-kunye-dis", `${dosya(d)}: ${d.id}.${uc} (${d.ad})`, d[uc], mad(m), deger(m), farkNotu(dt, m._t));
    }
  }
}

// ---- (c) kişi ----
const kisiler = [];
const adVar = s => {
  const out = [s.replace(/\([^)]*\)/g, " ").trim()];
  const p = /\(([^)]*)\)/.exec(s); if (p && /^(I|V|X)+\. /.test(p[1])) out.push(p[1]);
  return out.map(a => kokler(a).join(" ")).filter(Boolean);
};
const serbest = v => v ? metinTarihleri(v)[0] || null : null;
const belirsizMi = v => /dolayı|civarı|yaklaşık|tahmin|\?|arası|veya| ya da /.test(kucuk(v));
for (const p of dizi(g.PADISAHLAR)) kisiler.push({ o: p, ad: p.ad, adlar: adVar(p.ad), osm: true, dogum: serbest(p.dogum), olum: serbest(p.olum), tahta: iso(p.from), ham: { dogum: p.dogum, olum: p.olum, tahta: p.from } });
for (const [k, v] of Object.entries(g)) if (/^KISILER(_|$)/.test(k)) for (const p of dizi(v)) if (p && p.ad) kisiler.push({ o: p, ad: p.ad, adlar: adVar(p.ad), dogum: serbest(p.dogum), olum: serbest(p.olum), tahta: null, ham: { dogum: p.dogum, olum: p.olum } });
const ALAN = ["dogum", "olum", "tahta"];
// c1: aynı kişinin iki kaydı
const adIdx = new Map();
for (const p of kisiler) for (const a of p.adlar) if (a.split(" ").length >= 2) { if (!adIdx.has(a)) adIdx.set(a, []); adIdx.get(a).push(p); }
let cKayit = 0;
for (const L of adIdx.values()) for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) {
  const a = L[i], b = L[j];
  if (a.o === b.o) continue;
  // aynı kişi olduğuna dair dayanak: aynı id, ya da doğum/ölüm yıllarından biri tutuyor, ya da aynı devlet
  const ayni = a.o.id === b.o.id || (a.olum && b.olum && a.olum.y === b.olum.y) || (a.dogum && b.dogum && a.dogum.y === b.dogum.y) || (a.o.devlet && a.o.devlet === b.o.devlet) || (a.osm && b.o.devlet === "osmanli");
  if (!ayni) continue;
  cKayit++;
  for (const k of ["dogum", "olum"]) if (fark(a[k], b[k])) ekle("c-kisi-kayit", `${dosya(a.o)}: ${a.ad}.${k}`, a.ham[k], `${dosya(b.o)}: ${b.ad}.${k}`, b.ham[k], farkNotu(a[k], b[k]) + (belirsizMi(a.ham[k]) || belirsizMi(b.ham[k]) ? "; yaklaşıklık beyanlı" : ""));
}
// c2: kişi <-> kronoloji
const OLAY_RE = {
  olum: "(olumu|vefati|oldu|vefat etti|sehit dustu|oldurulmesi|olduruldu|idami|idam edildi|katli)",
  dogum: "(dogumu|dogdu|dunyaya geldi)",
  tahta: "(tahta cikisi|tahta cikti|tahta gecisi|tahta gecti|culusu|culus etti)"
};
const sadeB = benzersiz.map(m => " " + kokler(m.b).join(" ") + " ");
const sadeTam = benzersiz.map(m => " " + sade(m.b).replace(/'[a-z]+/g, "") + " ");
let cMadde = 0;
for (const p of kisiler) {
  for (const a of p.adlar) {
    if (a.split(" ").length < 2) continue;
    for (const k of ALAN) {
      const v = p[k]; if (!v) continue;
      // \u0001: sıra sayısının önünde başka sıra/ad olmasın
      const re = new RegExp(" " + a + " " + OLAY_RE[k] + " ");
      for (let i = 0; i < benzersiz.length; i++) {
        const m = benzersiz[i];
        if (!m._t || !sadeB[i].includes(" " + a + " ")) continue;
        if (!re.test(sadeB[i].replace(/ (nin|nun|in|un) /g, " "))) continue;
        if (Math.abs(m._t.y - v.y) > (/saltanat/.test(p.ad) ? 1 : 5)) continue;
        // aynı adı taşıyan başka devlet hükümdarlarını ele: Osmanlı kaydı yalnız Osmanlı/ic maddesine bağlanır
        if (p.osm && !(m.dev === "osmanli" || (!m.dev && /^(OLAYLAR)/.test("OLAYLAR") && /olaylar/.test(dosya(m)) && m.kapsam !== "dis"))) continue;
        if (!p.osm && p.o.devlet && m.dev && m.dev !== p.o.devlet) continue;
        cMadde++;
        if (fark(v, m._t)) ekle("c-kisi-madde", `${dosya(p.o)}: ${p.ad}.${k}`, p.ham[k], mad(m), deger(m), farkNotu(v, m._t) + (belirsizMi(p.ham[k]) ? "; yaklaşıklık beyanlı" : ""));
      }
    }
  }
}

// ---- (d) ek okuma kartları ----
const app = fs.readFileSync(path.join(KOK, "js/app.js"), "utf8");
const L = eval(app.match(/var _EKOKUMA_DOSYA_ADLARI = (\[[\s\S]*?\n\]);/)[1]);
const w = {}; w.window = w; vm.createContext(w);
const kartlar = [], gorulenKart = new Set(), yuklemeHata = [];
for (const n of L) {
  const p = path.join(KOK, "data", n + ".js");
  if (!fs.existsSync(p)) continue;
  try { vm.runInContext(fs.readFileSync(p, "utf8"), w); } catch (e) { yuklemeHata.push(n + " " + e.message); }
  for (const [k, v] of Object.entries(w)) if (/^EKOKUMA/.test(k) && Array.isArray(v)) for (const c of v) if (c && c.id && !gorulenKart.has(c)) { gorulenKart.add(c); kartlar.push({ c, f: n + ".js" }); }
}
const oneri = w.EKOBAG_ONERI || {};
const hedefler = benzersiz.map(m => ({ t: m.t, b: m.b, n: sade(m.b), ad: mad(m), deg: deger(m), _t: m._t }));
for (const [k, v] of Object.entries(g)) if (/^(SAVASLAR|ANTLASMALAR)(_|$)/.test(k)) for (const s of dizi(v)) if (s && s.t && s.ad) hedefler.push({ t: s.t, b: s.ad, n: sade(s.ad), ad: `${dosya(s)}: ${s.ad}`, deg: s.t, _t: iso(s.t, s.kesinlik) });
const tIdx = new Map();
for (const h of hedefler) { if (!tIdx.has(h.t)) tIdx.set(h.t, []); tIdx.get(h.t).push(h); }
let dBag = 0, dMetin = 0, dCumle = 0;
const olayKirik = [];
for (const { c, f } of kartlar) {
  const olay = (oneri[c.id] || c.olay || c.baglanti || []).map(String);
  const kartAd = `${f}: ${c.id} — ${c.baslik || c.ad || c.soru || ""}`;
  const parca = olay.map(o => { const i = o.indexOf("|"); return { o, t: i < 0 ? o : o.slice(0, i), a: i < 0 ? "" : sade(o.slice(i + 1)) }; });
  // d1: bağ günü <-> aynı adlı maddenin günü (bağ kopuk)
  for (const p of parca) {
    if (!p.a) continue;
    dBag++;
    const icerir = h => (" " + h.n).includes(" " + p.a);
    if ((tIdx.get(p.t) || []).some(h => h.n.includes(p.a))) continue;
    const y = iso(p.t); if (!y) continue;
    const yakin = hedefler.filter(h => icerir(h) && h._t && Math.abs(h._t.y - y.y) <= 2).sort((a, b) => Math.abs(jdn(a._t) - jdn(y)) - Math.abs(jdn(b._t) - jdn(y)));
    if (yakin.length && !yakin.some(h => !fark(y, h._t)) && Math.abs(jdn(yakin[0]._t) - jdn(y)) <= 45) ekle("d-kart-bag", kartAd, p.o, yakin[0].ad, yakin[0].deg, "kart bağı bu günde madde bulamıyor; aynı adlı en yakın madde" + (yakin.length > 1 ? " (" + yakin.length + " aday)" : ""));
    else olayKirik.push(kartAd + "\t" + p.o);
  }
  // d2: kartın tarih_metin / başlık günü <-> olay günü
  const od = parca.map(p => iso(p.t)).filter(Boolean);
  if (!od.length) continue;
  for (const [alan, metin] of [["tarih_metin", c.tarih_metin], ["baslik", c.baslik]]) {
    if (!metin) continue;
    const td = metinTarihleri(metin);
    if (!td.some(x => x.d)) continue;
    const ar = /(\d{1,2})\s*(?:(ocak|şubat|mart|nisan|mayıs|haziran|temmuz|ağustos|eylül|ekim|kasım|aralık)\s*)?[-–]\s*(\d{1,2})\s+(ocak|şubat|mart|nisan|mayıs|haziran|temmuz|ağustos|eylül|ekim|kasım|aralık)\s+(\d{3,4})/.exec(kucuk(metin));
    if (ar) td.push({ y: +ar[5], m: AY.indexOf(ar[2] || ar[4]) + 1, d: +ar[1] }, { y: +ar[5], m: AY.indexOf(ar[4]) + 1, d: +ar[3] });
    const ay1 = /(ocak|şubat|mart|nisan|mayıs|haziran|temmuz|ağustos|eylül|ekim|kasım|aralık)\s*[-–]\s*(\d{1,2})\s+(ocak|şubat|mart|nisan|mayıs|haziran|temmuz|ağustos|eylül|ekim|kasım|aralık)\s+(\d{3,4})/.exec(kucuk(metin));
    if (ay1) td.push({ y: +ay1[4], m: AY.indexOf(ay1[1]) + 1, d: 1 });
    dMetin++;
    const lo = Math.min(...td.map(x => x.y)), hi = Math.max(...td.map(x => x.y));
    const uyum = od.some(o => td.some(x => !fark(o, x)) || (hi > lo && o.y >= lo && o.y <= hi) || (td.length > 1 && o.m && jdn(o) >= Math.min(...td.filter(x => x.m).map(jdn)) && jdn(o) <= Math.max(...td.filter(x => x.m).map(jdn))));
    const yilsiz = od.some(o => o.m && o.d && new RegExp("(^|[^0-9])" + o.d + " " + AY[o.m - 1]).test(kucuk(metin)));
    if (!uyum && !yilsiz) ekle("d-kart-baslik", kartAd + " ." + alan, metin, "aynı kartın olay: bağı", olay.join(" ; "), farkNotu(od[0], td[0]));
  }
  // d3: gövdede, bağlı olayın adını anan cümlede aynı yıl içinde başka gün
  const govde = ["kisa", "metin", "akis", "sonuc"].map(k => typeof c[k] === "string" ? c[k] : "").join(". ");
  const cumleler = govde.split(/(?<=[.!?])\s+(?=[A-ZÇĞİÖŞÜ"“])/);
  for (const p of parca) {
    const o = iso(p.t);
    if (!o || !o.d || !p.a) continue;
    const kel = p.a.split(" ").map(x => x.replace(/'.*$/, "")).filter(x => x.length > 3 && !GENEL.has(x) && !/antlasma|baris/.test(x));
    if (!kel.length) continue;
    const tumu = metinTarihleri(govde);
    if (tumu.some(x => x.d && !fark(o, x))) continue;
    if (kucuk(govde).includes(o.d + " " + AY[o.m - 1])) continue; // bağ günü yılsız da olsa metinde
    if (o.d === 1 && (tIdx.get(p.t) || []).some(h => h._t && !h._t.d)) continue; // ay hassasiyetli bağ // gövde bağ gününü zaten veriyor
    for (const cu of cumleler) {
      const s = sade(cu);
      if (!kel.every(x => s.includes(x))) continue;
      const td = metinTarihleri(cu).filter(x => x.d && Math.abs(x.y - o.y) === 0);
      if (td.length !== 1 || /takvim|jülyen|gregoryen/.test(kucuk(cu))) continue;
      const kc = kucuk(cu), ki = kc.indexOf(kel[0].slice(0, 4));
      if (ki >= 0 && Math.abs(ki - td[0].i) > 50) continue;
      const gunSayisi = Math.abs(jdn(o) - jdn(td[0]));
      if (gunSayisi > 45 || /\d\s*[-–/]\s*\d{1,2}\s+(ocak|şubat|mart|nisan|mayıs|haziran|temmuz|ağustos|eylül|ekim|kasım|aralık)/.test(kc)) continue;
      dCumle++;
      ekle("d-kart-metin", kartAd, cu.trim().slice(0, 220), "aynı kartın olay: bağı", p.o, farkNotu(o, td[0]));
    }
  }
}

const temiz = s => String(s == null ? "" : s).replace(/[\t\r\n]+/g, " ");
const elleDosya = path.join(__dirname, "elle.json");
const elle = fs.existsSync(elleDosya) ? JSON.parse(fs.readFileSync(elleDosya, "utf8")) : {};
const kimlik = r => r.slice(0, 5).map(temiz).join("§");
sonuc.sort((a, b) => a[0].localeCompare(b[0]));
fs.writeFileSync(path.join(__dirname, "celiski.tsv"), "sinif\tkayit1\tdeger1\tkayit2\tdeger2\tnot\telle_kontrol\n" + sonuc.map(r => [...r, elle[kimlik(r)] || ""].map(temiz).join("\t")).join("\n") + "\n");
const say = {}; for (const r of sonuc) say[r[0]] = (say[r[0]] || 0) + 1;
console.log(say, "toplam", sonuc.length);
console.log({ madde: benzersiz.length, savas: savaslar.length, aEslesen, devlet: dizi(g.DEVLETLER).length, bEslesen, kisi: kisiler.length, cKayit, cMadde, kart: kartlar.length, dBag, dMetin, dCumle, kirikBag: olayKirik.length, yuklemeHata });
module.exports = { sonuc, kimlik };
