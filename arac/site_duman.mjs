// SİTE DUMAN TESTİ — yayın öncesi/sonrası "site ayakta mı" kapısı (güven paketi, 9 Aralık 2026).
// LAB eleştirisi §2-M6: yayından sonra arayüz bozulursa kimse fark etmiyordu. Bu betik yerel
// Chrome'u (headless, CDP) sürer; kurulum istemez (Node 22 yerleşik WebSocket + fetch).
// Kullanım: node arac/site_duman.mjs [URL] [--bekle 25] [--profil masaustu|telefon] [--tavan N]
//   URL verilmezse repo kökü yerel sunucuyla (127.0.0.1) servis edilir.
// Çıkış: 0 temiz · 1 ihlal · 2 ölçülemedi (Chrome yok / sayfa açılmadı). 2 temiz DEĞİLDİR.
// Denetlenenler (hepsi sayıyla yazılır):
//   · MapLibre yüklendi (SRI + crossorigin ile) ve harita tuvali var
//   · açılışta turun (#tanitim) kendiliğinden AÇILMADIĞI
//   · beta uyarısı ince şerit (≤ 60 px) ve haritayı örtmeyen
//   · console.error + yakalanmamış istisna sayısı ≤ tavan (varsayılan: BEKLENEN_HATA)
//   · "Butonlar" menüsünde tıklanabilir düğme sayısı ≥ alt sınır (düşüş = kırılma)
import { spawn } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const KOK = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const arg = (a, v) => { const i = process.argv.indexOf(a); return i > 0 ? process.argv[i + 1] : v; };
const URL_ARG = process.argv.slice(2).find(a => a.startsWith("http"));
const BEKLE = +arg("--bekle", 25) * 1000;
const PROFIL = arg("--profil", "masaustu");
// Güven paketi sonrası ölçüm: açılışta 0 console.error (öncesi 9-10). Tavan yalnız gerilemeyi bloke eder.
const BEKLENEN_HATA = +arg("--tavan", 0);
const ALT_DUGME = +arg("--alt-dugme", 20);
const CHROME = ["C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/usr/bin/google-chrome"].find(fs.existsSync);
if (!CHROME) { console.error("ÖLÇÜLEMEDİ: Chrome/Edge bulunamadı"); process.exit(2); }

const TUR = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css", ".json": "application/json",
  ".png": "image/png", ".jpg": "image/jpeg", ".svg": "image/svg+xml", ".webp": "image/webp" };
let sunucu = null, URL0 = URL_ARG;
if (!URL0) {
  sunucu = http.createServer((q, s) => {
    let p = decodeURIComponent(q.url.split("?")[0]); if (p.endsWith("/")) p += "index.html";
    const f = path.join(KOK, p);
    if (!f.startsWith(KOK) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { s.writeHead(404); s.end(); return; }
    s.writeHead(200, { "content-type": TUR[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(s);
  });
  await new Promise(r => sunucu.listen(0, "127.0.0.1", r));
  URL0 = `http://127.0.0.1:${sunucu.address().port}/` + arg("--yol", "");   // örn. --yol "?gun=0306-07-25" (derin bağlantı)
}

const PORT = 9400 + Math.floor(Math.random() * 400);
const profilDizin = fs.mkdtempSync(path.join(os.tmpdir(), "site-duman-"));
const boyut = PROFIL === "telefon" ? ["--window-size=390,844"] : ["--window-size=1440,900"];
const cr = spawn(CHROME, ["--headless=new", `--remote-debugging-port=${PORT}`, `--user-data-dir=${profilDizin}`,
  "--no-first-run", "--no-default-browser-check", "--enable-unsafe-swiftshader", ...boyut, "about:blank"], { stdio: "ignore" });
const uyu = ms => new Promise(r => setTimeout(r, ms));
function bitir(kod) {
  try { cr.kill(); } catch { }
  if (sunucu) sunucu.close();
  setTimeout(() => { try { fs.rmSync(profilDizin, { recursive: true, force: true }); } catch { } process.exit(kod); }, 400);
}
async function hedef() {
  for (let i = 0; i < 40; i++) {
    try { const l = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json(); const p = l.find(t => t.type === "page"); if (p) return p.webSocketDebuggerUrl; } catch { }
    await uyu(250);
  }
  return null;
}
const wsUrl = await hedef();
if (!wsUrl) { console.error("ÖLÇÜLEMEDİ: CDP açılmadı"); bitir(2); await uyu(5000); }
const ws = new WebSocket(wsUrl);
await new Promise(r => ws.addEventListener("open", r, { once: true }));
let sira = 0; const bekleyen = new Map(); const hatalar = [];
ws.addEventListener("message", e => {
  const m = JSON.parse(e.data);
  if (m.id && bekleyen.has(m.id)) { bekleyen.get(m.id)(m); bekleyen.delete(m.id); return; }
  const p = m.params || {};
  if (m.method === "Runtime.exceptionThrown") hatalar.push("İSTİSNA " + ((p.exceptionDetails.exception || {}).description || p.exceptionDetails.text).split("\n")[0].slice(0, 200));
  else if (m.method === "Runtime.consoleAPICalled" && p.type === "error")
    hatalar.push("console.error [" + ((p.stackTrace && p.stackTrace.callFrames) || []).slice(0, 3).map(f => (f.url || "").split("/").pop().split("?")[0] + ":" + f.lineNumber + ":" + f.functionName).join(" < ") + "] " + (p.args || []).map(a => a.value ?? a.description ?? "").join(" ").split("\n")[0].slice(0, 200));
});
const cdp = (method, params = {}) => new Promise(r => {
  const id = ++sira; bekleyen.set(id, r); ws.send(JSON.stringify({ id, method, params }));
  setTimeout(() => { if (bekleyen.has(id)) { bekleyen.delete(id); r({ zaman_asimi: method }); } }, 60000);
});
const degerlendir = async ifade => { const r = await cdp("Runtime.evaluate", { expression: ifade, returnByValue: true, awaitPromise: true });
  return r.result && r.result.result ? r.result.result.value : null; };

await cdp("Runtime.enable"); await cdp("Page.enable");
await cdp("Emulation.setDeviceMetricsOverride", PROFIL === "telefon"
  ? { width: 390, height: 844, deviceScaleFactor: 2, mobile: true } : { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
// console.error'a giden nesnenin ad/ileti/durum/url'si kaydedilir (yalnız "Error" yazısı kaynağı söylemiyor).
await cdp("Page.addScriptToEvaluateOnNewDocument", { source: `(() => { window.__duman = []; const e0 = console.error;
  console.error = function () { try { window.__duman.push([...arguments].map(a => a && typeof a === 'object'
    ? [a.name, a.message, a.status, a.url, a.sourceId, a.stack && String(a.stack).split('\\n').slice(0, 3).join(' / ')].filter(x => x !== undefined && x !== '').join(' ~ ') : String(a)).join(' || ').slice(0, 400)); } catch (x) {}
    return e0.apply(this, arguments); }; })()` });
await cdp("Page.navigate", { url: URL0 });
const bas = Date.now();
while (Date.now() - bas < BEKLE) {
  if (await degerlendir("document.documentElement.classList.contains('atlas-hazir')")) break;
  await uyu(500);
}
await uyu(4000);   // tur/şerit/hata gecikmeli gelebilir

const olcum = await degerlendir(`(() => {
  const g = e => { if (!e) return null; const r = e.getBoundingClientRect(); return { y: Math.round(r.top), h: Math.round(r.height), w: Math.round(r.width) }; };
  const tur = document.getElementById('tanitim');
  const turAcik = !!tur && !tur.classList.contains('gizli') && getComputedStyle(tur).display !== 'none';
  const yapim = document.getElementById('yapim-pencere');
  const menu = document.querySelectorAll('#butonlar-menu button, #menu-panel button, .butonlar-menu button').length;
  return { hazir: document.documentElement.classList.contains('atlas-hazir'),
    maplibre: typeof maplibregl !== 'undefined', tuval: document.querySelectorAll('canvas.maplibregl-canvas').length,
    turAcik, yapim: g(yapim), ustbar: g(document.getElementById('ustbar')), yapimSerit: !!yapim && yapim.classList.contains('serit'),
    sriBetik: [...document.scripts].filter(s => s.src && new URL(s.src).origin !== location.origin && !s.integrity).map(s => s.src),
    tumDugme: document.querySelectorAll('button').length, menuDugme: menu, baslik: document.title };
})()`);

const ihlal = [];
if (!olcum) { console.error("ÖLÇÜLEMEDİ: sayfa değerlendirilemedi"); bitir(2); await uyu(5000); }
if (!olcum.maplibre) ihlal.push("MapLibre yüklenmedi (SRI/CDN?)");
if (!olcum.tuval) ihlal.push("harita tuvali yok");
if (!olcum.hazir) ihlal.push(`atlas-hazir ${BEKLE / 1000} sn içinde gelmedi`);
if (olcum.turAcik) ihlal.push("tanıtım turu kendiliğinden açıldı");
if (olcum.yapim && (!olcum.yapimSerit || olcum.yapim.h > 60)) ihlal.push(`beta uyarısı şerit değil (yükseklik ${olcum.yapim.h} px)`);
if (olcum.yapim && olcum.ustbar && olcum.ustbar.y < olcum.yapim.y + olcum.yapim.h - 1) ihlal.push("beta şeridi üst çubuğu örtüyor");
if (olcum.sriBetik.length) ihlal.push("integrity'siz dış betik: " + olcum.sriBetik.join(", "));
if (hatalar.length > BEKLENEN_HATA) ihlal.push(`hata sayısı ${hatalar.length} > tavan ${BEKLENEN_HATA}`);
if (olcum.tumDugme < ALT_DUGME) ihlal.push(`düğme sayısı ${olcum.tumDugme} < alt sınır ${ALT_DUGME}`);

const ayrinti = (await degerlendir("window.__duman || []")) || [];
console.log(JSON.stringify({ url: URL0, profil: PROFIL, olcum, hata_sayisi: hatalar.length, hatalar: hatalar.slice(0, 15), hata_ayrinti: ayrinti.slice(0, 15), ihlal }, null, 1));
bitir(ihlal.length ? 1 : 0);
