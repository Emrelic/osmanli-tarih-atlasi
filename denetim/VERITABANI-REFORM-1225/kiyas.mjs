// Kullanım: node kiyas.mjs <eski adres> <yeni adres> <çıktı dizini>
// Her günde iki sitenin haritaya yazdığı dolgu kaynağını (özellik özellik, sırasıyla) kıyaslar ve
// aynı kamerayla ekran görüntüsü alır. Çıkış: 0 hepsi aynı · 1 fark var.
import { spawn } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync, mkdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
const [, , eski, yeni, cikti] = process.argv;
mkdirSync(cikti, { recursive: true });
const GUN = ["-2999-06-15", "-0499-06-15", "1000-06-15", "1281-01-01", "1453-05-29", "1453-05-30", "1683-09-12",
  "1914-08-01", "1918-11-11", "1999-06-15", "1453-05-29"];      // sonuncu: ileri gidip geri dönme
const KAMERA = [["avrupa", [30, 40], 3.6], ["dunya", [40, 25], 1.6]];
const bekle = ms => new Promise(r => setTimeout(r, ms));
async function tara(ad, adres, port) {
  const prof = mkdtempSync(join(tmpdir(), "kiyas-"));
  const ch = spawn("/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    ["--headless=new", `--remote-debugging-port=${port}`, `--user-data-dir=${prof}`, "--no-first-run",
     "--use-angle=metal", "--enable-gpu", "--window-size=1280,800", "about:blank"], { stdio: "ignore" });
  let ws;
  for (let i = 0; i < 40 && !ws; i++) {
    await bekle(250);
    try { ws = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find(t => t.type === "page")?.webSocketDebuggerUrl; } catch {}
  }
  const s = new WebSocket(ws); await new Promise(r => s.onopen = r);
  let id = 0; const bek = new Map(), konsol = [];
  s.onmessage = m => {
    const d = JSON.parse(m.data);
    if (d.id) { bek.get(d.id)?.(d.result ?? d.error); bek.delete(d.id); }
    else if (d.method === "Runtime.exceptionThrown") konsol.push(d.params.exceptionDetails.exception?.description?.slice(0, 200));
    else if (d.method === "Runtime.consoleAPICalled" && d.params.type === "error") konsol.push(d.params.args.map(a => a.value || a.description).join(" ").slice(0, 200));
  };
  const c = (method, params = {}) => new Promise(r => { const n = ++id; bek.set(n, r); s.send(JSON.stringify({ id: n, method, params })); });
  const js = async e => {
    const r = await c("Runtime.evaluate", { expression: e, returnByValue: true, awaitPromise: true });
    if (r.exceptionDetails) throw new Error(ad + ": " + (r.exceptionDetails.exception?.description || r.exceptionDetails.text));
    return r.result.value;
  };
  await c("Page.enable"); await c("Runtime.enable");
  await c("Emulation.setDeviceMetricsOverride", { width: 1280, height: 800, deviceScaleFactor: 1, mobile: false });
  await c("Page.navigate", { url: adres + "?acilis=yok&sw=0" });
  const son = Date.now() + 180000;
  while (Date.now() < son && !(await js("typeof _dolguYuk==='object' && _dolguYuk.durum==='hazir'").catch(() => false))) await bekle(1000);
  await js("document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape'}))");
  const out = [];
  for (let g = 0; g < GUN.length; g++) {
    await js(`tarihAyarla(gunIdx(${JSON.stringify(GUN[g])}))`);
    // Dilimler insin: art arda iki ölçümde kaynak aynı kalana kadar (en çok 60 sn).
    let onc = null, v = null;
    for (let i = 0; i < 30; i++) {
      await bekle(2000);
      v = await js(`(async () => {
        const f = harita.getSource("dolgu").serialize().data.features || [];
        const h = async x => [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(x)))].map(b => b.toString(16).padStart(2, "0")).join("");
        return { gun: suanki, n: f.length, nokta: f.reduce((a, x) => a + x.geometry.coordinates.flat(1).reduce((b, r) => b + r.length, 0), 0),
                 oz: await h(JSON.stringify(f.map(x => [x.properties, x.geometry]))), hazir: window.parcaHazirMi ? parcaHazirMi(idxTarih(suanki).y) : true };
      })()`);
      if (onc && onc.oz === v.oz && v.hazir) break;
      onc = v;
    }
    out.push(v);
    for (const [ka, m, z] of KAMERA) {
      await js(`harita.stop(); harita.jumpTo({center:${JSON.stringify(m)},zoom:${z},bearing:0,pitch:0}); new Promise(r => { harita.once("idle", () => r()); setTimeout(r, 8000); })`);
      await bekle(1500);
      const shot = await c("Page.captureScreenshot", { format: "png" });
      writeFileSync(join(cikti, `${String(g).padStart(2, "0")}_${GUN[g]}_${ka}_${ad}.png`), Buffer.from(shot.data, "base64"));
    }
  }
  s.close(); ch.kill(); await bekle(1500);
  try { rmSync(prof, { recursive: true, force: true }); } catch {}
  return { out, konsol };
}
const a = await tara("eski", eski, 9351), b = await tara("yeni", yeni, 9352);
let fark = 0;
GUN.forEach((g, i) => {
  const x = a.out[i], y = b.out[i], ayni = x.oz === y.oz && x.gun === y.gun;
  if (!ayni) fark++;
  console.log(`${ayni ? "AYNI " : "FARKLI"} ${g.padEnd(12)} eski ${x.n} özellik/${x.nokta} nokta ${x.oz.slice(0, 12)} · yeni ${y.n}/${y.nokta} ${y.oz.slice(0, 12)}`);
});
console.log("konsol eski:", [...new Set(a.konsol)], "\nkonsol yeni:", [...new Set(b.konsol)]);
process.exit(fark ? 1 : 0);
