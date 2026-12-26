// Kullanım: node ziyaret.mjs <sunucu.mjs adresi> [adres eki, ör. "?ulke=US"] [araya giren komut]
// SUNUCU tarafında sayar (servis işçisinin istekleri sayfa sayacına düşmez): ilk ziyaret, sonra aynı
// profille ikinci ziyaret. Komut verilirse (yeni yayın benzetimi) üçüncü ziyaretten önce koşar ve
// tarayıcının HTTP önbelleği silinir (max-age=600 geçmiş gibi); servis işçisinin ikinci ziyarette
// doldurduğu deposu kalır.
import { spawn, execSync } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
const [, , adres, ek = "", komut] = process.argv;
const port = 9361, prof = mkdtempSync(join(tmpdir(), "ziyaret-")), bekle = ms => new Promise(r => setTimeout(r, ms));
const ch = spawn("/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  ["--headless=new", `--remote-debugging-port=${port}`, `--user-data-dir=${prof}`, "--no-first-run", "--use-angle=metal", "--enable-gpu", "about:blank"], { stdio: "ignore" });
let ws;
for (let i = 0; i < 40 && !ws; i++) {
  await bekle(250);
  try { ws = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find(t => t.type === "page")?.webSocketDebuggerUrl; } catch {}
}
const s = new WebSocket(ws); await new Promise(r => s.onopen = r);
let id = 0, dis = 0; const bek = new Map(), url = new Map();
s.onmessage = m => {
  const d = JSON.parse(m.data);
  if (d.id) { bek.get(d.id)?.(d.result ?? d.error); bek.delete(d.id); }
  else if (d.method === "Network.requestWillBeSent") url.set(d.params.requestId, d.params.request.url);
  else if (d.method === "Network.loadingFinished" && !(url.get(d.params.requestId) || "").startsWith(adres)) dis += d.params.encodedDataLength;
};
const c = (method, params = {}) => new Promise(r => { const n = ++id; bek.set(n, r); s.send(JSON.stringify({ id: n, method, params })); });
const js = async e => (await c("Runtime.evaluate", { expression: e, returnByValue: true, awaitPromise: true }))?.result?.value;
await c("Network.enable"); await c("Page.enable");
await c("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 3, mobile: true });
for (const tur of komut ? ["ilk", "ikinci", "yeni yayın"] : ["ilk", "ikinci"]) {
  if (tur === "yeni yayın") { console.log(execSync(komut, { encoding: "utf8" }).trim().split("\n").pop()); await c("Network.clearBrowserCache"); }
  await fetch(adres + "__sifirla"); dis = 0;
  await c("Page.navigate", { url: adres + ek }); await bekle(60000);
  const z = await (await fetch(adres + "__sayac")).json();
  const l = z.liste.sort((a, b) => b[1] - a[1]), dg = l.filter(x => x[0].includes("/dilim/dg_"));
  console.log(tur, JSON.stringify({ kendiMB: +(z.bayt / 1e6).toFixed(2), istek: z.istek, disMB: +(dis / 1e6).toFixed(2), dolguDilim: dg.length, dolguMB: +(dg.reduce((a, x) => a + x[1], 0) / 1e6).toFixed(2), gun: await js("idxYazi(suanki)"), sw: await js("!!navigator.serviceWorker.controller"), tamHavuz: await js("window.__DP_TAM_HALKA||null"), dolguKayit: await js("dolgular.reduce((a)=>a+1,0)"), dolguKaynak: await js("harita.getSource('dolgu').serialize().data.features.length"), hataDP: await js("window.__DP_TAM_HATA||window.__PARCA_HATA||null") }));
  console.log("   en büyük:", l.slice(0, 5).map(x => x[0] + " " + (x[1] / 1e6).toFixed(2)).join(" · "));
}
s.close(); ch.kill(); await bekle(1500);
try { rmSync(prof, { recursive: true, force: true }); } catch {}
