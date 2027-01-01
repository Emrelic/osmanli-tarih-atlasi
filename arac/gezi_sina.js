// GEZİ SINAMASI — kare çekmeden, maddenin yeri ile o günkü sahibi veride uyuşuyor mu (2 Ocak 2027, KASA). Model harcamaz, veriyi değiştirmez.
//
//   node arac/gezi_sina.js <kalan listesi.tsv> <veri kökü> <çıktı.tsv>
//
// Liste: GEZI-KALAN-SON biçimi (sira kunye anahtar kimlik toprak durum … baslik). Yalnız `gez` durumlu, toprak ≠ E satırlar sınanır.
// Sonuç: "kare" (gözle bakılacak) ya da "betikle sınandı" (GÖZLE BAKILDI DEĞİLDİR: renk, etiket, sınır biçimi ve kamera ölçülmedi).
// kare sebepleri: ① başlık/tür el değiştirme, işgal, kuruluş, sınır anlatıyor ② yer haritada nokta değil ③ o gün sahipsiz ④ sahip taraflardan değil ⑤ yerin sahibi ±1 ayda değişiyor.
// Çıkış: 0 tamam · 1 yanlış kullanım.
const fs = require("fs"), vm = require("vm"), path = require("path");
const [LISTE, KOK, CIKTI] = process.argv.slice(2);
if (!CIKTI) { console.error("kullanım: gezi_sina.js <liste.tsv> <veri kökü> <çıktı.tsv>"); process.exit(1); }
const w = {}, o = vm.createContext({ window: w, console });
for (const a of fs.readdirSync(path.join(KOK, "data")).filter(a => /^(devletler|kronoloji.*|olaylar.*|yerlesimler.*)\.js$/.test(a)).sort()) vm.runInContext(fs.readFileSync(path.join(KOK, "data", a), "utf8"), o);
const gun = x => { x = String(x ?? ""); const m = /^(\d{4})(?:-(\d\d))?(?:-(\d\d))?$/.exec(x); return m ? +m[1] * 372 + (+(m[2] || 1)) * 31 + (+(m[3] || 1)) : null; };
const kucuk = s => String(s).toLocaleLowerCase("tr").replace(/[âàáä]/g, "a").replace(/[îíï]/g, "i").replace(/[ûúü]/g, "u").replace(/[’ʼ]/g, "'").normalize("NFC");
const DEV = new Map(w.DEVLETLER.map(d => [d.id, d]));
const yer = new Map(), koy = v => { if (Array.isArray(v)) return v.forEach(koy); if (!v || typeof v !== "object") return; if (!v.ad) return Object.values(v).forEach(koy);
  for (const a of new Set([v.ad, String(v.ad).replace(/ \(.*/, "")])) { const k = kucuk(a); (yer.get(k) || yer.set(k, []).get(k)).push(v); } };
for (const k of Object.keys(w)) if (/^YER/.test(k)) koy(w[k]);
const icinde = (p, g) => p && (!p.f || gun(p.f) <= g) && (!p.t || g < gun(p.t));
const madde = new Map(), ekle = m => { if (m && m.kimlik) (madde.get(m.kimlik) || madde.set(m.kimlik, []).get(m.kimlik)).push(m); };
for (const d of w.DEVLETLER) (d.kronoloji || []).forEach(ekle);
for (const k of Object.keys(w)) if (/^(KRONOLOJI|OLAYLAR)/.test(k) && Array.isArray(w[k])) w[k].forEach(ekle);
// üst devletler (tabi:) zincirle
const ustler = (d, g) => { const r = new Set(), ek = x => { if (!x || r.has(x)) return; r.add(x); for (const t of [].concat(DEV.get(x)?.tabi || [])) if (typeof t === "string") ek(t); else if (icinde(t, g)) ek(t.ust || t.d); }; ek(d); return r; };
// devlet adının ayırt edici kökü: "Peru Cumhuriyeti" → "peru"; iki harfli ve genel sözcükler alınmaz
const GENEL = /^(cumhuriyeti?|krallığı|kralligi|sultanlığı|devleti?|hanlığı|hanedan[ıi]|beyliği|imparatorluğu|dukalığı|prensliği|emirliği|birinci|ikinci|üçüncü|halk|demokratik|birleşik|büyük|küçük|kuzey|güney|doğu|batı|eski|yeni|geçici|hükümeti|hükûmeti|idaresi|eyaleti|sömürgesi|kolonisi|adaları|orta|federal|sosyalist|sovyet|ulusu|şehir|birliği|toprağı)$/;
const adKok = new Map(w.DEVLETLER.map(d => [d.id, [...new Set([d.ad, d.kisa].filter(Boolean).flatMap(a => kucuk(a).split(/[^a-zçğıöşü]+/)).filter(x => x.length > 3 && !GENEL.test(x)))]]));
const ozet = new Map([["osmanli", ["osmanlı", "bâbıâli", "türk"]], ["ingiltere", ["ingiliz", "ingiltere", "britanya"]], ["fransa", ["fransız", "fransa"]]]);
const SINIF = [["ad değişikliği", /((^| |')adı |adını|adıyla|ismi)/], ["askerî harekât", /(harek[aâ]t|çıkarma yap|karaya çık|kuşat|ilerledi|girdi|girer|saldır|sefer|yağma)/], ["el değiştirme", /(ele geçir|zapt|fethe?[dt]|fetih|feth[iı]|işgal|ilhak|geri al|devr(i|ed|ett)|devral|bırak(t|ıl)|teslim|kaybe|katıl|bağlan|eklen|alınd|aldı\b|aldılar|düştü|geçti|çekil|tahliye|boşalt|istilâ|istila|himaye|protekto|manda|kiral|satın|sattı|topra[kğ]|egemen|hâkim|hakim|denetim|sömürge|alıp |çıkardı|hükûmeti.* dön|hükümeti.* dön)/],
  ["kuruluş", /(kurul|kurdu|bağımsız|istiklal|istiklâl|ilan ed|ilân ed|ilanı|ilânı|birleş|ayrıl|dağıl|yıkıl|lağv|son buldu|sona erdi|cumhuriyet oldu|federasyon|adını aldı|adı .*değiş|özerk)/],
  ["sınır", /(sınır|hudut|hudud|tampon|taksim|bölün|paylaş|antlaşma|anlaşma|protokol|ateşkes|mütareke|sözleşme)/]];
// Zayıf sözcük ("geçti", "kuruldu", "ilan edildi", "anlaşma") siyasî bir cümledeyse ve toprak sözü yoksa sınıfa girmez.
const GUCLU = /(alıp .*çıkar|(^| )adı |adını|adıyla|ateşkes|mütareke|denetim|ayrılı|harek[aâ]t|çıkarma yap|karaya çık|kuşat|ele geçir|zapt|fethe?[dt]|fetih|işgal|ilhak|geri al|topra[kğ]|sınır|hudut|hudud|egemenli|himaye|protekto|manda|kiral|satın|sattı|eyalet|sömürge|koloni|bağımsızlı[kğ]|bağımsız .*(devlet|cumhuriyet|oldu|ilan)|devleti? .*kurul|devleti'?n?i kur|hanlı.*kur|beyli.*kur|krallı.*kur|sultanlı.*kur|cumhuriyeti? (kurul|ilan)|taksim|bölün|paylaş|tampon|ayrıl(dı|arak)|birleş(ti|erek|tir)|tahliye|boşalt|birlikleri.*(çekil|gir|çık)|kuvvet.*(çekil|gir|çık|ald))/;
const SIYASI = /(tahta|tahttan|taç giy|kral oldu|kral ilan|sultan oldu|han oldu|han seç|başkan|başbakan|bakan|hükûmet|hükümet|yerine|başa geç|iktidar|yönetime? el|darbe|devir(di|erek)|devrildi|seçim|seçil|referandum|halk ?oyla|plebisit|anayasa|parti|meclis|parlamento|kongre|kurultay|konsey|birleşmiş milletler|(^| )bm |nato|avrupa (birliği|topluluğu|konseyi)|(^| )ab'?y?e? |arap birliği|afrika birliği|commonwealth|milletler (cemiyeti|topluluğu)|mercosur|öldü|istifa|sürgün|suikast|idam|tutukla|grev|üniversite|okul|gazete|banka|para birimi|demiryolu|tersane|şirket|kilise|patrik|müftü|barış gücü|ticaret|gümrük|dostluk|ittifak|yasa|nüfus|sayım|ayaklan|isyan|saltanat)/;
const TUR = /^(toprak.*|kurulus|fetih|isgal|ilhak|bagimsizlik|yikilis|sinir|antlasma)$/;
const r = fs.readFileSync(LISTE, "utf8").split(/\r?\n/).filter(Boolean).map(s => s.split("\t")), say = {}, out = [["sira", "kunye", "anahtar", "kimlik", "toprak", "sonuc", "kirilma_uyuyor", "sebep", "yer", "o_gun_sahip", "baslik"]];
for (const x of r.slice(1)) {
  if (x[0] === "-" || x[4] === "E") continue;
  const L = madde.get(x[3]) || [], g = gun(x[2].split("#")[0]), b = kucuk(x[7]), seb = [];
  const sn = SIYASI.test(b) && !GUCLU.test(b) ? null : SINIF.find(([, re]) => re.test(b)), tur = L.map(m => m.tur).find(t => t && TUR.test(t));
  if (sn) seb.push("başlık: " + sn[0]); else if (tur && (tur !== "antlasma" && tur !== "kurulus" || !SIYASI.test(b))) seb.push("tür: " + tur);
  const yerler = [...new Set(L.flatMap(m => [].concat(m.odak_yer || [], m.odak_yer ? [] : m.yer_id || m.yer || [])))].filter(y => typeof y === "string" && y);
  const taraf = new Set(); for (const d of [x[1], ...L.flatMap(m => [].concat(m.devlet || [], m.devletler || [], m.taraflar || []))]) if (DEV.has(d)) ustler(d, g).forEach(u => taraf.add(u));
  const metin = kucuk([x[7], ...L.map(m => m.d || "")].join(" ")), anildi = d => taraf.has(d) || [...(adKok.get(d) || []), ...(ozet.get(d) || [])].some(k => metin.includes(k));
  let sahipY = [], uyar = false;
  if (!yerler.length) seb.push("yeri yazılı değil");
  for (const y of yerler) {
    const ham = yer.get(kucuk(y)) || [], tam = ham.filter(v => v.ad === y);   // tam ad öncelikli: Kudüs ile Cava'daki Kudus karışmasın
    const n = (tam.length ? tam : ham).filter(v => !Array.isArray(v.m) || !v.m.length || v.m.some(p => icinde(p, g)));
    if (new Set(n.filter(v => v.lat != null).map(v => Math.round(v.lat) + "," + Math.round(v.lon))).size > 1) seb.push("aynı adlı birden çok yer: " + y);
    if (!n.length) { seb.push((yer.has(kucuk(y)) ? "yer o gün yok: " : "haritada nokta değil: ") + y); continue; }
    const s = new Set(); for (const v of n) { for (const p of v.s || []) if (icinde(p, g) && p.d) s.add(p.d); for (const al of ["d", "v"]) for (const p of Array.isArray(v[al]) ? v[al] : []) if (icinde(p, g)) s.add("osmanli"); for (const p of v.isg || []) if (icinde(p, g) && p.d) s.add(p.d); }
    const kr = n.some(v => ["s", "d", "v", "isg"].some(al => (Array.isArray(v[al]) ? v[al] : []).some(p => p && [p.f, p.t].some(u => u && Math.abs(gun(u) - g) <= 31))));
    if (kr && n.some(v => ["s", "isg"].some(al => (v[al] || []).some(p => p && p.f && p.d === x[1] && Math.abs(gun(p.f) - g) <= 31)))) uyar = true;
    if (kr && !seb.length) seb.push("yerin sahibi o ay değişiyor: " + y);
    s.delete("__BOSLUK__"); sahipY.push(y + "=" + ([...s].join("+") || "-"));
    if (!s.size) seb.push("o gün sahipsiz: " + y); else if (![...s].some(d => [...ustler(d, g)].some(anildi))) seb.push("sahip taraf değil: " + y + "=" + [...s].join("+"));
  }
  const sonuc = seb.length ? "kare" : "betikle sınandı"; for (const q of seb.length ? [seb[0].replace(/: (?!el|kur|sın).*/, "")] : ["betikle sınandı"]) say[q] = (say[q] || 0) + 1;
  out.push([x[0], x[1], x[2], x[3], x[4], sonuc, uyar ? "E" : "H", seb.join("; ") || "-", yerler.join("+") || "-", sahipY.join("; ") || "-", x[7]]);
}
fs.writeFileSync(CIKTI, out.map(s => s.join("\t")).join("\n") + "\n");
console.log("sınanan", out.length - 1, "kare", out.filter(s => s[5] === "kare").length, "betikle sınandı", out.filter(s => s[5] === "betikle sınandı").length, "karelerden künyenin kazancı ±1 ayda yazılı", out.filter(s => s[5] === "kare" && s[6] === "E").length, say);
