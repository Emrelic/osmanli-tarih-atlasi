// GEZİ DÖKÜMÜ — hangi devletin, bölgenin, yüzyılın ne kadarı gezildi, ne kaldı (Emre, 29 Aralık 2026).
//
//   node arac/gezi_dokum.js <klasör>    GEZI-DURUM.md (özet) + GEZI-DEVLETLER.tsv (her devlet bir satır) yazar
//
// Kayıt: ~/.atlas-gezi-madde-<devlet>.txt (metni okunan son madde) ve .bakilan.txt (haritasına bakılan maddeler);
// yazan: gezi_madde.js. Yalnız BU makinenin defterini görür. Çıkış: 0 tamam · 1 yanlış kullanım · 2 ölçülemedi.
const fs = require("fs"), vm = require("vm"), path = require("path"), os = require("os");
const { DILIM, dilim } = require("./gezi_pay.js");
const VERI = path.join(__dirname, "..", "data"), cikis = process.argv[2];
if (!cikis || !fs.existsSync(cikis)) { console.error("kullanım: gezi_dokum.js <var olan klasör>"); process.exit(1); }
const w = {}, ortam = vm.createContext({ window: w, console });
const say = t => { const m = /^(-?\d+)-(\d\d)-(\d\d)/.exec(t || ""); return m ? +m[1] * 372 + +m[2] * 31 + +m[3] : 0; };
// Emre'nin sırası (29.12.2026): Osmanlı, büyük komşular, sonrakiler. Sömürgeler listenin dışındadır.
const SIRA = [["Osmanlı", ["osmanli"]],
  ["İran", ["karakoyunlu", "akkoyunlu", "safevi", "afsar", "zend", "kacar", "iran"]],
  ["Rusya", ["moskova", "rusya", "rusya-gecici-hukumet", "sovyet-rusya"]],
  ["Avusturya", ["avusturya-marki", "avusturya-dukaligi", "habsburg", "macaristan-habsburg", "avusturya-hollandasi", "avusturya-cumhuriyet", "avusturya-ikinci-cumhuriyet"]],
  ["Lehistan", ["polonya-erken", "lehistan", "polonya"]], ["Venedik", ["venedik"]],
  ["İspanya", ["kastilya", "aragon", "ispanya", "ispanya-cumhuriyet-1", "ispanya-cumhuriyet-2", "ispanya-milliyetci"]],
  ["İngiltere", ["ingiltere", "ingiltere-irlanda-krallik"]], ["Fransa", ["fransa", "fransa-cumhuriyet"]],
  ["İsveç", ["isvec-birlik-oncesi", "isvec"]], ["Hollanda", ["hollanda-kontlugu", "hollanda"]],
  ["Portekiz", ["portekiz", "portekiz-cumhuriyet"]], ["Memlûk", ["memluk"]], ["Ceneviz", ["cenova"]],
  ["Macaristan", ["macaristan", "macaristan-naiplik", "macaristan-cumhuriyeti", "macaristan-halk-cumhuriyeti", "macaristan-halk"]],
  ["Papalık", ["papalik", "vatikan"]]];
const maddeler = {}; let D, oteki = 0;
try {
  for (const ad of fs.readdirSync(VERI).filter(a => a === "devletler.js" || (/^(olaylar|kronoloji).*\.js$/.test(a) && !/sira/.test(a))).sort())
    vm.runInContext(fs.readFileSync(path.join(VERI, ad), "utf8"), ortam);
  D = w.DEVLETLER;
  const l = maddeler.osmanli = [];
  for (const k of Object.keys(w).filter(k => /^(OLAYLAR|KRONOLOJI)/.test(k) && Array.isArray(w[k])))
    for (const m of w[k]) if (m && m.t && m.b) {   // süzgeç gezi_madde.js ile aynı olmalı
      const n = say(m.t);
      if (/^OLAYLAR/.test(k) && !/ARKEOLOJI/.test(k) && n >= say("1281-01-01") && n <= say("1923-10-29")) l.push(m); else oteki++;
    }
  for (const d of D) if (d.id !== "osmanli") maddeler[d.id] = (d.kronoloji || []).filter(m => m && m.t && m.b);
  if (!l.length || D.length < 100) throw new Error("madde ya da devlet okunamadı");
  const bilinmez = SIRA.flatMap(x => x[1]).filter(id => !maddeler[id]);
  if (bilinmez.length) throw new Error("sırada künyesi olmayan kimlik: " + bilinmez);
} catch (e) { console.error("ÖLÇÜLEMEDİ: " + e.message); process.exit(2); }
const oku = ad => { try { return fs.readFileSync(path.join(os.homedir(), ad), "utf8"); } catch (e) { if (e.code === "ENOENT") return ""; throw e; } };
const S = {}, hepsi = [];
for (const id in maddeler) {
  const l = maddeler[id], g = {};
  l.sort((a, c) => say(a.t) - say(c.t) || (a.b < c.b ? -1 : 1));
  const k = l.map(m => m.t + "#" + (g[m.t] = (g[m.t] ?? 0) + 1));
  const son = oku(".atlas-gezi-madde-" + id + ".txt").trim(), uc = k.indexOf(son);
  if (son && uc < 0) { console.error("ÖLÇÜLEMEDİ: " + id + " defterindeki madde artık yok: " + son); process.exit(2); }
  const b = new Set(oku(".atlas-gezi-madde-" + id + ".bakilan.txt").split("\n").filter(Boolean).map(s => s.split("\t")[0]));
  const kayip = [...b].filter(x => !k.includes(x)); if (kayip.length) console.error("UYARI " + id + ": bakılan madde artık yok: " + kayip);
  const satir = l.map((m, i) => ({ id, y: +/^-?\d+/.exec(m.t)[0], o: i <= uc, h: b.has(k[i]) }));
  S[id] = satir; hepsi.push(...satir);
}
const T = l => [l.length, l.filter(m => m.o).length, l.filter(m => m.h).length];
const yz = (a, n) => !n ? "–" : a && a / n < 0.01 ? "%<1" : "%" + Math.floor(100 * a / n);
const sat = (ad, l, ...on) => { const [n, o, h] = T(l); return "| " + [ad, ...on, n, o + " (" + yz(o, n) + ")", h + " (" + yz(h, n) + ")", n - h].join(" | ") + " |"; };
const bas = (...x) => "| " + [...x, "Madde", "Metni okunan", "Haritasına bakılan", "Haritası kalan"].join(" | ") + " |\n|" + "---|".repeat(x.length + 4);
const bolge = {}; for (const d of D) (bolge[d.bolge || "yazılmamış"] ||= []).push(d);
const cag = y => y < 0 ? "MÖ" : y < 1281 ? "0001-1280" : y < 1300 ? "1281-1299" : y < 2000 ? Math.floor(y / 100) + "00-" + Math.floor(y / 100) + "99" : "2000+";
const C = {}; for (const m of hepsi) (C[cag(m.y)] ||= []).push(m);
const enAz = c => C[c].reduce((a, m) => Math.min(a, m.y), 9999);
const cs = Object.keys(C).sort((a, b) => enAz(a) - enAz(b));
const osm = S.osmanli, on = {}; for (const m of osm) (on[Math.floor(m.y / 25) * 25] ||= []).push(m);
const kisa = l => { const [n, o, h] = T(l); return n && h === n ? "bitti" : h || o ? "başladı" : "gezilmedi"; };
const md = `# Gezi dökümü — ${new Date().toLocaleString("sv").slice(0, 16)}

Üreten: \`node arac/gezi_dokum.js\` (elle düzenlenmez). "Metni okunan" ile "haritasına bakılan" ayrı işlerdir; **gezildi demek
haritasına bakıldı demektir.** Veri taraması burada sayılmaz.
Okunan son maddeden önceye sonradan eklenen maddeler de "okunan" görünür. Her devletin satırı: \`GEZI-DEVLETLER.tsv\`.

## Bütün iş
${bas("Kapsam")}
${sat("Osmanlı kronolojisi (1281-1923)", osm)}
${sat("Öteki " + D.filter(d => d.id !== "osmanli").length + " devletin künyesi", hepsi.filter(m => m.id !== "osmanli"))}
${sat("**Toplam**", hepsi)}

Bu sayının dışında, bir devletin listesine bağlı olmayan ${oteki} kronoloji maddesi daha var; hiçbiri gezilmedi (gezi aracı onları yürümüyor).

## Emre'nin sırası
${bas("#", "Devlet", "Durum")}
${SIRA.map(([ad, ids], i) => { const l = ids.flatMap(x => S[x]); return sat(i + 1, l, ad, kisa(l)); }).join("\n")}

## Osmanlı, 25 yıllık dilimler
${bas("Yıllar")}
${Object.keys(on).map(Number).sort((a, b) => a - b).map(y => sat(Math.max(1281, y) + "-" + Math.min(1923, y + 24), on[y])).join("\n")}

## Bölgeler (Osmanlı kronolojisi hariç)
${bas("Bölge", "Devlet")}
${Object.keys(bolge).sort((a, b) => bolge[b].length - bolge[a].length).map(b => { const l = bolge[b].filter(d => d.id !== "osmanli"); return sat(b, l.flatMap(d => S[d.id]), l.length); }).join("\n")}

## Yüzyıllar (Osmanlı + künyeler)
${bas("Yıllar")}
${cs.map(c => sat(c, C[c])).join("\n")}
`;
fs.writeFileSync(path.join(cikis, "GEZI-DURUM.md"), md);
const oncelik = new Map(SIRA.flatMap(([, ids], i) => ids.map(x => [x, i + 1])));
fs.writeFileSync(path.join(cikis, "GEZI-DEVLETLER.tsv"), "sira\tkimlik\tdevlet\tbolge\tdilim\tmadde\tokunan\tharitasina_bakilan\tdurum\n" +
  [...(D.some(d => d.id === "osmanli") ? [] : [{ id: "osmanli", ad: "Osmanlı Devleti", bolge: "anadolu", f: "1281-01-01", t: "1923-10-29" }]), ...D].map(d => { const l = S[d.id]; return [oncelik.get(d.id) ?? "", d.id, d.ad, d.bolge, DILIM[dilim(d)], ...T(l), l.length ? kisa(l) : "maddesi yok"]; })
    .sort((a, b) => (a[0] || 99) - (b[0] || 99) || (a[3] < b[3] ? -1 : a[3] > b[3] ? 1 : 0)).map(x => x.join("\t")).join("\n") + "\n");
const [n, o, h] = T(hepsi); console.log("toplam " + n + " · okunan " + o + " · haritasına bakılan " + h);
