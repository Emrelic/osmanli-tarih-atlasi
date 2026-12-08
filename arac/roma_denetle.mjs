// ROMA DENETİMİ — roma-* dallarının veri dosyalarını mekanik olarak denetler (salt okur, ağ yok).
// LAB, 8 Aralık 2026. Önce: py arac/roma_cek.py <klasör>  (dalları klasöre çeker + SURUM.json)
// Sonra: node arac/roma_denetle.mjs <klasör> [--json <yol>]
// Ölçer: şema (ana veriye göre bilinmeyen/eksik alan), tarih biçimi ve takvim geçerliliği,
// beyansız YYYY-01-01, devlet id'si var mı + tarih künye ömrü içinde mi (hayalet devlet),
// kimlik eksikliği/mükerrerliği (parçalar arası ve ana veriyle), parçalar arası ve ana veriyle
// mükerrer olay/savaş (aynı yıl + başlık benzerliği), kaynak alanı sınıfı (boş, Vikipedi, alan adları).
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const KOK = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const S = process.argv[2];
const ji = process.argv.indexOf("--json");
const CIKTI = ji > 0 ? process.argv[ji + 1] : path.join(KOK, "denetim/ROMA-DENETIM-1208/mekanik.json");
const yukle = f => { const w = {}; vm.runInNewContext(fs.readFileSync(f, "utf8"), { window: w }); return w; };

// --- ana veri ---
const DEV = new Map(yukle(path.join(KOK, "data/devletler.js")).DEVLETLER.map(d => [d.id, d]));
const ana = { kisi: [], kron: [], savas: [] };
for (const ad of fs.readdirSync(path.join(KOK, "data"))) {
  if (!ad.endsWith(".js")) continue;
  let tur = null;
  if (/^(kisiler|padisahlar)/.test(ad)) tur = "kisi";
  else if (/^(olaylar|kronoloji)/.test(ad)) tur = "kron";
  else if (/^(savaslar|savas_kunye)/.test(ad)) tur = "savas";
  if (!tur) continue;
  let w; try { w = yukle(path.join(KOK, "data", ad)); } catch { continue; }
  for (const k in w) if (Array.isArray(w[k])) for (const r of w[k]) if (r && typeof r === "object") ana[tur].push({ ...r, _dosya: ad });
}
const anaAlan = {};
for (const t in ana) { anaAlan[t] = new Set(); ana[t].forEach(r => Object.keys(r).forEach(k => anaAlan[t].add(k))); }

// --- dal dosyaları ---
const SURUM = JSON.parse(fs.readFileSync(path.join(S, "SURUM.json"), "utf8"));
const VARSAYILAN_DEVLET = [[/bizans_r[34]/, "bizans"], [/r5_atina/, "atina-dukaligi"], [/r5_epir/, "epir-despotlugu"],
  [/r5_iznik/, "iznik-imparatorlugu"], [/r5_mora/, "mora-despotlugu"], [/r5_trabzon/, "trabzon-rum"]];
const turu = f => f.startsWith("kisiler") ? "kisi" : f.startsWith("kronoloji") ? "kron" : f.startsWith("savaslar") ? "savas" : null;
const yeni = [];
for (const f of Object.keys(SURUM).sort().filter(f => turu(f))) {  // ekokuma/görsel ayrı araçta
  const w = yukle(path.join(S, f));
  for (const k in w) (w[k] || []).forEach((r, i) => yeni.push({ r, f, k, i, tur: turu(f) }));
}

const B = [];  // bulgular
const bul = (tur, x, mesaj, ek = {}) => B.push({ tur, dosya: x.f, sira: x.i, kim: x.r.id || x.r.ad || x.r.b || "", t: x.r.t, mesaj, ...ek });
const TARIH = /^(-?\d{4})-(\d{2})-(\d{2})$/;
const AYGUN = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
const gecerli = s => { const m = TARIH.exec(s || ""); if (!m) return false; const a = +m[2], g = +m[3]; return a >= 1 && a <= 12 && g >= 1 && g <= AYGUN[a - 1]; };
const yil = s => { const m = /^(-?\d{1,4})(?:-|$)/.exec(String(s ?? "")); return m ? +m[1] : null; };
const beyanli = r => Object.keys(r).some(k => /^(ic_not|kesinlik|tartisma)/.test(k)) || (r.gun && r.gun !== "tam")
  || /yaln[ıi]z y[ıi]l|gün (bilinmiyor|yok|teyitsiz)|y[ıi]l hassasiyeti/i.test(String(r.kaynak || ""));
const norm = s => (s || "").toLocaleLowerCase("tr").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ı/g, "i")
  .replace(/[^a-z0-9 ]/g, " ").split(/\s+/).filter(w => w.length > 3);
const benzer = (a, b) => { const A = new Set(norm(a)), Bs = new Set(norm(b)); if (!A.size || !Bs.size) return 0;
  let o = 0; A.forEach(w => Bs.has(w) && o++); return o / Math.min(A.size, Bs.size); };
const omurDisi = (id, t) => { const d = DEV.get(id); if (!d || !t) return false; const y = yil(t);
  return (d.f && y < yil(d.f) - 1) || (d.t && y > yil(d.t) + 1); };

const ZORUNLU = { kisi: ["id", "tur", "ad", "devlet", "kaynak"], kron: ["t", "b", "tur", "d", "kaynak"], savas: ["t", "tur", "ad", "taraf", "sonuc", "kaynak"] };
const kaynakSinif = {}; const alanAdi = {};
const bilinmeyen = {};
for (const x of yeni) {
  const r = x.r, t = x.tur;
  for (const a of ZORUNLU[t]) if (r[a] === undefined || r[a] === "" || (Array.isArray(r[a]) && !r[a].length)) bul("sema-eksik-alan", x, a);
  for (const a of Object.keys(r)) if (!anaAlan[t].has(a)) (bilinmeyen[`${t}.${a}`] ||= new Set()).add(x.f);
  // tarih alanları
  for (const a of ["t", "f", "bitis"]) if (r[a] !== undefined) {
    // kişi kartında yalnız yıl ("1387") ana veride olağandır; 4 haneye doldurulmamışsa ayrı sayılır
    if (t === "kisi" && /^-?\d{1,4}$/.test(String(r[a]))) { if (!/^-?\d{4}$/.test(String(r[a]))) bul("kisi-yil-dolgusuz", x, `${a}=${r[a]}`); }
    else if (!gecerli(r[a])) bul("tarih-bicim", x, `${a}=${r[a]}`);
    else if (/-01-01$/.test(r[a]) && t !== "kisi" && !beyanli(r)) bul("beyansiz-yil-01-01", x, `${a}=${r[a]}`);
  }
  // devlet kimlikleri
  const idler = [];
  if (r.devlet) idler.push(r.devlet);
  [].concat(r.devletler || []).forEach(d => idler.push(typeof d === "string" ? d : d && d.d));
  [].concat(r.taraf || []).forEach(d => idler.push(typeof d === "string" ? d : d && (d.d || d.id)));
  [].concat(r.taraflar || []).forEach(d => idler.push(typeof d === "string" ? d : d && (d.d || d.id)));
  if (r.galip) idler.push(r.galip);
  if (t === "kron" && !r.devlet) { const v = VARSAYILAN_DEVLET.find(([re]) => re.test(x.f)); if (v) idler.push(v[1]); }
  for (const id of new Set(idler.filter(Boolean))) {
    if (id === "osmanli") continue;  // VERI-YAPISI: künyesiz tek istisna (atlas çekirdeği)
    if (!DEV.has(id)) bul("devlet-id-yok", x, id);
    else if (t !== "kisi" && omurDisi(id, r.t)) bul("devlet-omur-disi", x, `${id} ${DEV.get(id).f}..${DEV.get(id).t} ama t=${r.t}`);
  }
  if (t === "kron" && !r.kimlik) bul("kimlik-yok", x, "kimlik alanı yok (birleştirmede atanacak)");
  // kaynak
  const k = typeof r.kaynak === "string" ? r.kaynak : JSON.stringify(r.kaynak || "");
  let sinif = !k.trim() ? "bos" : /vikipedi|wikipedia/i.test(k) && !/tdv|islamansiklopedisi|bury|ostrogorsky|treadgold|nicol|miller|cambridge|oxford|lacus|livius|polyb|appian|plutar|tacit|dio|procop|theoph|choniat|akropolit|pachymer/i.test(k) ? "yalniz-vikipedi" : /tdv|islamansiklopedisi/i.test(k) ? "tdv-var" : "tdv-yok";
  kaynakSinif[`${t}:${sinif}`] = (kaynakSinif[`${t}:${sinif}`] || 0) + 1;
  if (sinif === "bos" || sinif === "yalniz-vikipedi") bul("kaynak-" + sinif, x, k.slice(0, 80));
  for (const m of k.matchAll(/https?:\/\/(?:www\.)?([^/\s"')]+)/g)) alanAdi[m[1]] = (alanAdi[m[1]] || 0) + 1;
  if (/forum|blogspot|wordpress|youtube|worldhistory\.org|medium\.com|quora|reddit/i.test(k)) bul("kaynak-yasak-alan", x, k.slice(0, 120));
}

// kimlik mükerrerliği (kişi)
const kisiId = new Map();
for (const x of yeni.filter(x => x.tur === "kisi")) (kisiId.get(x.r.id) || kisiId.set(x.r.id, []).get(x.r.id)).push(x.f);
for (const [id, fs_] of kisiId) if (fs_.length > 1) B.push({ tur: "kisi-id-mukerrer-parcalar", kim: id, mesaj: fs_.join(", ") });
const anaKisi = new Map(ana.kisi.map(r => [r.id, r]));
for (const x of yeni.filter(x => x.tur === "kisi")) if (anaKisi.has(x.r.id)) bul("kisi-id-anada-var", x, `${anaKisi.get(x.r.id)._dosya}: ${anaKisi.get(x.r.id).ad}`);

// olay/savaş mükerrerliği: aynı yıl (±1) + başlık benzerliği ≥ 0.6
function eslestir(tur, baslik) {
  const yy = yeni.filter(x => x.tur === tur);
  for (let i = 0; i < yy.length; i++) {
    const a = yy[i], ya = yil(a.r.t);
    for (let j = i + 1; j < yy.length; j++) {
      const b = yy[j]; if (a.f === b.f) continue;
      if (Math.abs(ya - yil(b.r.t)) <= 1 && (a.r.t === b.r.t && !/-01-01$/.test(a.r.t) || benzer(a.r[baslik], b.r[baslik]) >= 0.6))
        B.push({ tur: `${tur}-mukerrer-parcalar`, kim: a.r[baslik], t: a.r.t, mesaj: `${a.f}#${a.i} ~ ${b.f}#${b.i} (${b.r.t} ${b.r[baslik]})` });
    }
    for (const r of ana[tur]) {
      if (!r.t || Math.abs(ya - yil(r.t)) > 1) continue;
      const bas = r[baslik] || r.b || r.ad;
      if (benzer(a.r[baslik], bas) >= 0.6)
        B.push({ tur: `${tur}-anada-benzeri`, dosya: a.f, sira: a.i, kim: a.r[baslik], t: a.r.t, mesaj: `${r._dosya} ${r.kimlik || ""} ${r.t} ${String(bas).slice(0, 70)}` });
    }
  }
}
eslestir("kron", "b"); eslestir("savas", "ad");

const say = {}; B.forEach(b => say[b.tur] = (say[b.tur] || 0) + 1);
const dosyaSay = {}; yeni.forEach(x => dosyaSay[x.f] = (dosyaSay[x.f] || 0) + 1);
const sonuc = { tarih: new Date().toISOString(), surum: SURUM, kayit: dosyaSay, toplam: yeni.length,
  ana_evren: { kisi: ana.kisi.length, kron: ana.kron.length, savas: ana.savas.length },
  bulgu_sayisi: say, kaynak_sinif: kaynakSinif,
  alan_adlari: Object.fromEntries(Object.entries(alanAdi).sort((a, b) => b[1] - a[1])),
  anada_olmayan_alan: Object.fromEntries(Object.entries(bilinmeyen).map(([k, v]) => [k, [...v]])), bulgular: B };
fs.mkdirSync(path.dirname(CIKTI), { recursive: true });
fs.writeFileSync(CIKTI, JSON.stringify(sonuc, null, 1));
console.log("kayıt", yeni.length, JSON.stringify(dosyaSay));
console.log("bulgu", JSON.stringify(say, null, 1));
console.log("kaynak", JSON.stringify(kaynakSinif));
console.log("anada olmayan alan", JSON.stringify(sonuc.anada_olmayan_alan));
console.log("alan adları", JSON.stringify(sonuc.alan_adlari));
console.log("yazıldı:", CIKTI);
