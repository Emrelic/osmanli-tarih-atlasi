// SİTE DENETİMİ — ARAYÜZ (salt okur). LAB, 8 Aralık 2026.
// Kurulumsuz: yerel Chrome'u headless açar, Node 22'nin yerleşik WebSocket'iyle CDP konuşur.
// Yayındaki siteyi masaüstü (1440x900) ve telefon (390x844, dokunmatik) profiliyle soğuk
// önbellekle yükler; ağ (istek, aktarılan bayt, başarısız istek), konsol hata/uyarı,
// yakalanmamış istisna ve sayfa içi ölçüm (denetim/SITE-DENETIM-1208/arayuz_olc.js) toplar.
// Dil profilleri (?dil=en, ?dil=ar): görünür metinde Türkçeye özgü harf taşıyan düğüm sayısı.
// Kullanım: node arac/site_denetim_arayuz.mjs [URL] [--bekle 25]
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const KOK = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const URL0 = process.argv.slice(2).find(a => a.startsWith("http")) || "https://emrelic.github.io/osmanli-tarih-atlasi/";
const bi = process.argv.indexOf("--bekle");
const BEKLE = (bi > 0 ? +process.argv[bi + 1] : 25) * 1000;
const CHROME = ["C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"].find(fs.existsSync);
const OLC = fs.readFileSync(path.join(KOK, "denetim/SITE-DENETIM-1208/arayuz_olc.js"), "utf8");
const PORT = 9333;
const uyu = ms => new Promise(r => setTimeout(r, ms));

const profil = fs.mkdtempSync(path.join(os.tmpdir(), "site-denetim-"));
const cr = spawn(CHROME, ["--headless=new", `--remote-debugging-port=${PORT}`, `--user-data-dir=${profil}`,
  "--no-first-run", "--no-default-browser-check", "--enable-unsafe-swiftshader", "about:blank"], { stdio: "ignore" });

async function hedef() {
  for (let i = 0; i < 40; i++) {
    try {
      const l = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();
      const p = l.find(t => t.type === "page");
      if (p) return p.webSocketDebuggerUrl;
    } catch { }
    await uyu(250);
  }
  throw new Error("Chrome CDP açılmadı");
}

const ws = new WebSocket(await hedef());
await new Promise(r => ws.addEventListener("open", r, { once: true }));
process.stderr.write("CDP bağlandı\n");
let sira = 0; const bekleyen = new Map(); const dinle = [];
ws.addEventListener("message", e => {
  const m = JSON.parse(e.data);
  if (m.id && bekleyen.has(m.id)) { bekleyen.get(m.id)(m); bekleyen.delete(m.id); }
  else dinle.forEach(f => f(m));
});
// Sayfa ana iş parçacığı kilitliyse evaluate dönmez: 60 sn'de "zaman aşımı" yaz, sürme.
const cdp = (method, params = {}) => new Promise(r => {
  const id = ++sira; bekleyen.set(id, r); ws.send(JSON.stringify({ id, method, params }));
  setTimeout(() => { if (bekleyen.has(id)) { bekleyen.delete(id); r({ zaman_asimi: method }); } }, 60000);
});
const iz = s => process.stderr.write(`[${new Date().toISOString().slice(11, 19)}] ${s}\n`);

async function olc(ad, url, mobil) {
  const k = { istek: 0, bayt: 0, basarisiz: [], hata4xx: [], konsol: {}, istisna: {} };
  const tip = new Map();
  const f = m => {
    const p = m.params || {};
    if (m.method === "Network.requestWillBeSent") k.istek++;
    else if (m.method === "Network.responseReceived") { tip.set(p.requestId, p.response.url); if (p.response.status >= 400) k.hata4xx.push(`${p.response.status} ${p.response.url}`); }
    else if (m.method === "Network.loadingFinished") k.bayt += p.encodedDataLength || 0;
    else if (m.method === "Network.loadingFailed" && !p.canceled) k.basarisiz.push(`${p.errorText} ${tip.get(p.requestId) || p.requestId}`);
    else if (m.method === "Runtime.consoleAPICalled" && (p.type === "error" || p.type === "warning")) {
      const s = `${p.type}: ` + (p.args || []).map(a => a.value ?? a.description ?? "").join(" ").slice(0, 200);
      k.konsol[s] = (k.konsol[s] || 0) + 1;
    } else if (m.method === "Log.entryAdded" && (p.entry.level === "error" || p.entry.level === "warning")) {
      const s = `log-${p.entry.level}: ${p.entry.text.slice(0, 200)} ${p.entry.url || ""}`;
      k.konsol[s] = (k.konsol[s] || 0) + 1;
    } else if (m.method === "Runtime.exceptionThrown") {
      const d = p.exceptionDetails; const s = ((d.exception && d.exception.description) || d.text).split("\n")[0].slice(0, 200) + ` @${d.url || ""}:${d.lineNumber}`;
      k.istisna[s] = (k.istisna[s] || 0) + 1;
    }
  };
  dinle.push(f);
  await cdp("Emulation.setDeviceMetricsOverride", mobil
    ? { width: 390, height: 844, deviceScaleFactor: 3, mobile: true }
    : { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  await cdp("Emulation.setTouchEmulationEnabled", { enabled: !!mobil, maxTouchPoints: mobil ? 5 : 0 });
  await cdp("Network.clearBrowserCache"); await cdp("Network.setCacheDisabled", { cacheDisabled: true });
  await cdp("Network.setBypassServiceWorker", { bypass: true });  // sw.js önbelleği soğuk yüklemeyi gizlemesin
  const t0 = Date.now();
  iz(`${ad}: navigate`);
  await cdp("Page.navigate", { url });
  await uyu(BEKLE);
  iz(`${ad}: ölçüm (istek ${k.istek})`);
  const hazir = await cdp("Runtime.evaluate", { expression: "document.readyState", returnByValue: true });
  iz(`${ad}: readyState ${JSON.stringify(hazir.result || hazir)}`);
  const r = await cdp("Runtime.evaluate", { expression: OLC, returnByValue: true });

  const tr = await cdp("Runtime.evaluate", { returnByValue: true, expression: `(() => {
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); const out = []; let n;
    while ((n = w.nextNode())) { const t = n.textContent.trim(); const e = n.parentElement;
      if (t && e && e.offsetParent !== null && !/^(SCRIPT|STYLE)$/.test(e.tagName) && /[çğışöüÇĞİŞÖÜ]/.test(t)) out.push(t.slice(0, 60)); }
    return { sayi: out.length, ornek: [...new Set(out)].slice(0, 15) }; })()` });
  dinle.splice(dinle.indexOf(f), 1);
  return { ad, url, sure_s: Math.round((Date.now() - t0) / 1000), ag_istek: k.istek, ag_MiB: +(k.bayt / 1048576).toFixed(2),
    basarisiz: k.basarisiz, hata4xx: k.hata4xx, konsol: k.konsol, istisna: k.istisna,
    sayfa: r.result && r.result.result && r.result.result.value, sayfa_hata: (r.result && r.result.exceptionDetails && r.result.exceptionDetails.text) || r.zaman_asimi,
    turkce_kalan: tr.result && tr.result.result && tr.result.result.value };
}

let sonuc = [];
try {
  for (const d of ["Network.enable", "Runtime.enable", "Log.enable", "Page.enable"]) await cdp(d);
  const ek = URL0.includes("?") ? "&" : "?";
  const pi = process.argv.indexOf("--profil"); const sec = pi > 0 ? process.argv[pi + 1].split(",") : null;
  const P = [["masaustu", URL0, false], ["telefon", URL0, true], ["dil-en", URL0 + ek + "dil=en", false], ["dil-ar", URL0 + ek + "dil=ar", false]];
  for (const [a, u, m] of P) if (!sec || sec.includes(a)) sonuc.push(await olc(a, u, m));
} finally {
  ws.close(); cr.kill();
  await uyu(500); try { fs.rmSync(profil, { recursive: true, force: true }); } catch { }
}
const cikti = path.join(KOK, "denetim/SITE-DENETIM-1208/arayuz.json");
fs.writeFileSync(cikti, JSON.stringify({ tarih: new Date().toISOString(), url: URL0, bekle_s: BEKLE / 1000, sonuc }, null, 1));
for (const s of sonuc) console.log(s.ad, "istek", s.ag_istek, "MiB", s.ag_MiB, "basarisiz", s.basarisiz.length, "4xx", s.hata4xx.length,
  "konsol", Object.keys(s.konsol).length, "istisna", Object.keys(s.istisna).length, "tr-kalan", s.turkce_kalan && s.turkce_kalan.sayi);
console.log("yazıldı:", cikti);
