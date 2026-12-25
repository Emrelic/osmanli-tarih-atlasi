// Kullanım: node olc.mjs <telefon|masaustu>
import { spawn } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
const kip = process.argv[2] || "telefon";
const tel = kip === "telefon";
const port = tel ? 9333 : 9334;
const prof = mkdtempSync(join(tmpdir(), "olc-"));
const ch = spawn("/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  ["--headless=new", `--remote-debugging-port=${port}`, `--user-data-dir=${prof}`, "--no-first-run",
   "--use-angle=metal", "--enable-gpu", "about:blank"], { stdio: "ignore" });
const bekle = ms => new Promise(r => setTimeout(r, ms));
let ws;
for (let i = 0; i < 40 && !ws; i++) {
  await bekle(250);
  try { ws = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find(t => t.type === "page")?.webSocketDebuggerUrl; } catch {}
}
const s = new WebSocket(ws); await new Promise(r => s.onopen = r);
let id = 0; const bek = new Map(); let bayt = 0, istek = 0, hata = 0, cokme = false;
s.onmessage = m => {
  const d = JSON.parse(m.data);
  if (d.id) { bek.get(d.id)?.(d.result ?? d.error); bek.delete(d.id); }
  else if (d.method === "Network.loadingFinished") { bayt += d.params.encodedDataLength; istek++; }
  else if (d.method === "Network.loadingFailed") hata++;
  else if (d.method === "Inspector.targetCrashed") cokme = true;
};
const c = (method, params = {}) => Promise.race([new Promise(r => { const n = ++id; bek.set(n, r); s.send(JSON.stringify({ id: n, method, params })); }), bekle(60000).then(() => ({ zaman: 1 }))]);
const js = async e => (await c("Runtime.evaluate", { expression: e, returnByValue: true }))?.result?.value;
await c("Page.enable"); await c("Page.addScriptToEvaluateOnNewDocument",{source:'performance.setResourceTimingBufferSize(5000);window.__p=[];setInterval(()=>{const e=[...document.querySelectorAll("[id*=perde],[class*=perde],[id*=acilis],[class*=acilis]")].map(x=>{const c=getComputedStyle(x);return (x.id||x.className)+":"+(c.display!=="none"&&+c.opacity>0.05&&c.visibility!=="hidden"?1:0)}).join(",");const l=__p[__p.length-1];if(!l||l[1]!==e)__p.push([Math.round(performance.now()),e])},100)'}); await c("Network.enable"); await c("Page.enable"); await c("Performance.enable"); await c("Inspector.enable");
if (tel) {
  await c("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 3, mobile: true });
  await c("Emulation.setCPUThrottlingRate", { rate: 4 });
  // Lighthouse "yavaş 4G" değerleri: 150 ms, 1.6 Mbps; burada DevTools "Fast 4G": 9 Mbps, 60 ms
  await c("Network.emulateNetworkConditions", { offline: false, latency: 60, downloadThroughput: 9e6 / 8, uploadThroughput: 1.5e6 / 8 });
}
for (const tur of ["soguk"]) {
  bayt = istek = hata = 0;
  await c("Page.navigate", { url: tur === "soguk" ? "https://kronoatlas.com/" : "https://kronoatlas.com/?t=2" });
  let load = 0; const t0 = Date.now(); let bLoad = 0, iLoad = 0;
  while (Date.now() - t0 < 150000 && !cokme) {
    await bekle(1000);
    load = await js("performance.getEntriesByType('navigation')[0]?.loadEventEnd||0");
    if (load) break;
  }
  bLoad = bayt; iLoad = istek;
  const olc = async () => {
    await c("HeapProfiler.collectGarbage");
    const m = Object.fromEntries((await c("Performance.getMetrics")).metrics?.map(x => [x.name, x.value]) || []);
    return { heapMB: +(m.JSHeapUsedSize / 1e6).toFixed(0), scriptSn: +m.ScriptDuration?.toFixed(1), taskSn: +m.TaskDuration?.toFixed(1), layoutSn: +m.LayoutDuration?.toFixed(1) };
  };
  const fcp = await js("performance.getEntriesByName('first-contentful-paint')[0]?.startTime||0");
  const dcl = await js("performance.getEntriesByType('navigation')[0]?.domContentLoadedEventEnd||0");
  const a = await olc();
  await bekle(3000);
  const b = await olc();
  console.log(JSON.stringify({ kip, tur, fcpSn: +(fcp / 1000).toFixed(1), dclSn: +(dcl / 1000).toFixed(1), loadSn: +(load / 1000).toFixed(1), loadMB: +(bLoad / 1e6).toFixed(1), loadIstek: iLoad, yuklenince: a, sonra45sn: b, toplamMB: +(bayt / 1e6).toFixed(1), toplamIstek: istek, hata, cokme }));
  writeFileSync(join(import.meta.dirname,"kay-"+kip+".json"),JSON.stringify({p:await js("window.__p"),r:await js("performance.getEntriesByType('resource').map(e=>[e.name,e.transferSize,Math.round(e.startTime),Math.round(e.responseEnd),e.decodedBodySize])")}));
  const g = await c("Page.captureScreenshot", { format: "jpeg", quality: 50 });
  if (g?.data) writeFileSync(join(import.meta.dirname, `${kip}-${tur}.jpg`), Buffer.from(g.data, "base64"));
}
s.close(); ch.kill(); await bekle(1500);
rmSync(prof, { recursive: true, force: true });
