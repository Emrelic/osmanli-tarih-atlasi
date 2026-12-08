// GÖRSEL ATIF ÖLÇÜMÜ — bir kronoloji gününe gidip madde görselinin altında yazar+lisans (atıf)
// satırı ve kaynak bağlantısı var mı, büyütülmüş görselde atıf var mı, konsol hatası var mı ölçer.
// Salt okur. LAB, 9 Aralık 2026. Kullanım:
//   node arac/gorsel_sayfa_olc.mjs <kök-URL> <çıktı-klasörü> "<gün>|<odak devlet adı parçası>|<madde başlık parçası>;…"
// Osmanlı dışı madde Osmanlı listesinde yoktur: önce devlet seçiciden ODAK yapılır, sonra madde tıklanır.
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const [KOK, CIKTI, GUNLER] = process.argv.slice(2);
fs.mkdirSync(CIKTI, { recursive: true });
const CHROME = ["C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"].find(fs.existsSync);
const PORT = 9335, uyu = ms => new Promise(r => setTimeout(r, ms));
const profil = fs.mkdtempSync(path.join(os.tmpdir(), "gorsel-olc-"));
const cr = spawn(CHROME, ["--headless=new", `--remote-debugging-port=${PORT}`, `--user-data-dir=${profil}`,
  "--no-first-run", "--enable-unsafe-swiftshader", "about:blank"], { stdio: "ignore" });
let wsu; for (let i = 0; i < 40 && !wsu; i++) { try { wsu = (await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json()).find(t => t.type === "page")?.webSocketDebuggerUrl; } catch { } await uyu(250); }
const ws = new WebSocket(wsu); await new Promise(r => ws.addEventListener("open", r, { once: true }));
let sira = 0; const bek = new Map(); let hatalar = [];
ws.addEventListener("message", e => { const m = JSON.parse(e.data); if (m.id && bek.has(m.id)) { bek.get(m.id)(m); bek.delete(m.id); return; }
  const p = m.params || {};
  if (m.method === "Runtime.exceptionThrown") hatalar.push("İSTİSNA " + ((p.exceptionDetails.exception || {}).description || p.exceptionDetails.text).split("\n")[0].slice(0, 160));
  if (m.method === "Runtime.consoleAPICalled" && p.type === "error") hatalar.push("console.error " + (p.args || []).map(a => a.value ?? a.description ?? "").join(" ").slice(0, 160));
  if (m.method === "Network.responseReceived" && p.response.status >= 400) hatalar.push(`HTTP ${p.response.status} ${p.response.url.slice(0, 120)}`); });
const cdp = (method, params = {}) => new Promise(r => { const id = ++sira; bek.set(id, r); ws.send(JSON.stringify({ id, method, params }));
  setTimeout(() => { if (bek.has(id)) { bek.delete(id); r({}); } }, 60000); });
const ev = async x => ((await cdp("Runtime.evaluate", { expression: x, returnByValue: true, awaitPromise: true })).result || {}).result?.value;
const ekran = async ad => { const r = await cdp("Page.captureScreenshot", { format: "png" }); if (r.result) fs.writeFileSync(path.join(CIKTI, ad + ".png"), Buffer.from(r.result.data, "base64")); };
for (const d of ["Network.enable", "Runtime.enable", "Page.enable"]) await cdp(d);
await cdp("Emulation.setDeviceMetricsOverride", { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
await cdp("Network.setBypassServiceWorker", { bypass: true });
// tanıtım turu (js/tanitim.js `tanitimGosterme`) ölçümün önüne geçmesin
await cdp("Page.addScriptToEvaluateOnNewDocument", { source: "try { localStorage.setItem('tanitimGosterme', '1'); } catch (e) {}" });
const sonuc = [];
const fare = async xy => { if (!xy) return; for (const type of ["mouseMoved", "mousePressed", "mouseReleased"]) await cdp("Input.dispatchMouseEvent", { type, x: xy.x, y: xy.y, button: "left", clickCount: 1 }); };
for (const ornek of GUNLER.split(";")) {
  const [gun, odak, baslik] = ornek.split("|");
  hatalar = [];
  await cdp("Page.navigate", { url: `${KOK}?gun=${gun}` }); await uyu(30000);
  await ev("(() => { const b = [...document.querySelectorAll('button')].filter(b => /^(tamam|geç)$/i.test(b.textContent.trim()) && b.offsetParent).forEach(b => b.click()); return 1; })()");
  await uyu(1500);
  await ev("(() => { [...document.querySelectorAll('button')].filter(b => /^(tamam|geç)$/i.test(b.textContent.trim()) && b.offsetParent).forEach(b => b.click()); return 1; })()");
  await uyu(1000);
  let adim = "";
  if (odak) {
    adim += await ev(`(async () => { document.getElementById('devlet-secici-buton').click(); await new Promise(r => setTimeout(r, 800));
      const a = document.getElementById('devlet-secici-ara'); a.value = ${JSON.stringify(odak)}; a.dispatchEvent(new Event('input', { bubbles: true }));
      await new Promise(r => setTimeout(r, 1000));
      const satir = [...document.querySelectorAll('.devlet-secici-satir')].find(e => (e.querySelector('.dss-ad') || e).textContent.includes(${JSON.stringify(odak)}));
      if (!satir) return 'odak satırı yok; ';
      (satir.querySelector('.dss-hucre-odak') || satir).click();
      await new Promise(r => setTimeout(r, 1500)); document.getElementById('devlet-secici-tamam').click(); return 'odak: ' + satir.textContent.trim().slice(0, 40) + '; '; })()`.replace("(async", "(async")) || "";
    await uyu(3000);
  }
  if (baslik) {
    // tanıtım turu gecikmeli açılıyor: "bir daha gösterme" işaretle, Geç — madde tıklamasından ÖNCE
    for (let k = 0; k < 3; k++) {
      // gerçek fare: önce "bir daha gösterme" kutusu, sonra Geç
      for (const hedef of ["kutu", "gec"]) {
        const xy = await ev(`(() => { let e = null;
          if (${JSON.stringify(hedef)} === "kutu") { const l = [...document.querySelectorAll('label')].find(l => /daha gösterme/i.test(l.textContent) && l.getBoundingClientRect().width); e = l && l.querySelector('input'); if (e && e.checked) e = null; }
          else e = [...document.querySelectorAll('button')].find(b => /^geç$/i.test(b.textContent.trim()) && b.getBoundingClientRect().width);
          if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()`);
        await fare(xy); await uyu(500);
      }
      await uyu(2500);
    }    const xy = await ev(`(() => { const L = document.getElementById('olay-listesi'); const e = [...L.querySelectorAll('*')].filter(e => e.children.length < 6 && e.textContent.includes(${JSON.stringify(baslik)})).pop();
      if (!e) return null; const s = e.closest('[data-i], li, div') || e; s.scrollIntoView({ block: 'center' }); const r = s.getBoundingClientRect(); return { x: r.left + Math.min(60, r.width / 2), y: r.top + r.height / 2 }; })()`);
    adim += xy ? "madde tıklandı" : "madde listede YOK";
    await fare(xy); await uyu(4000);
    // tanıtım turu gecikmeli açılıyor: "bir daha gösterme" işaretle, Geç; sonra Detay sekmesi (madde görseli orada)
    // olay bilgi paneli (#olay-bilgi) "olay olay" akışında açılır: ileri → geri ile hedef maddeye dön
    for (const id of ["btn-ileri", "btn-geri"]) {
      await fare(await ev(`(() => { const b = document.getElementById("${id}"); const r = b.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()`));
      await uyu(5000);
    }
    adim += "; panel: " + (await ev("(() => { const o = document.getElementById('olay-bilgi'); return o ? (o.classList.contains('gizli') ? 'gizli' : 'açık: ' + (document.getElementById('ob-baslik') || {}).textContent) : 'yok'; })()"));
    // #olay-bilgi yan panelde yalnız "Detay" sekmesinde görünür (css/style.css: #yanpanel.sekme-liste #olay-bilgi display:none)
    await fare(await ev(`(() => { const b = document.getElementById("sekme-detay"); const r = b.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()`));
    await uyu(3000);
    await ev("(() => { const i = document.querySelector('#ob-madde-gorsel img'); if (i) i.scrollIntoView({ block: 'center' }); return 1; })()");
    await uyu(3000);
  }
  // madde paneli: görsel, atıf satırı, kaynak bağlantısı
  const panel = await ev(`(() => {
    const imgs = [...document.querySelectorAll('#ob-madde-gorsel img, #olay-bilgi img')].filter(i => /assets\\/gorseller|wikimedia/.test(i.src));
    return imgs.map(i => { const kap = i.closest('figure, .ob-madde-gorsel, [class*=gorsel]') || i.parentElement;
      const atif = kap.querySelector('.ob-madde-gorsel-atif'); const a = [...kap.querySelectorAll('a[href]')].map(a => a.textContent.trim() + ' → ' + a.href);
      const ob = document.getElementById('olay-bilgi'), obk = ob.getBoundingClientRect(), cs = getComputedStyle(ob), ik = i.getBoundingClientRect();
      return { ob: { display: cs.display, visibility: cs.visibility, opacity: cs.opacity, rect: [obk.left, obk.top, obk.width, obk.height].map(Math.round), sinif: ob.className },
        img_rect: [ik.left, ik.top, ik.width, ik.height].map(Math.round), loading: i.loading, src: i.src.split('/').pop().slice(0, 70), yuklendi: i.complete && i.naturalWidth > 0, alt: (i.alt || '').slice(0, 60),
        atif: atif ? atif.textContent.trim().slice(0, 120) : null, altyazi: kap.innerText.trim().replace(/\\s+/g, ' ').slice(0, 220), baglanti: a.slice(0, 3) }; });
  })()`);
  await ekran(`gorsel-${gun}-panel`);
  // büyüt: ilk görsele tıkla, açılan katmandaki yazıyı oku
  let buyuk = null;
  if (panel && panel.length) {
    const xy = await ev(`(() => { const i = [...document.querySelectorAll('img')].find(i => i.offsetParent && /assets\\/gorseller|wikimedia/.test(i.src)); i.scrollIntoView({block:'center'}); const r = i.getBoundingClientRect(); return {x: r.left + r.width/2, y: r.top + r.height/2}; })()`);
    await fare(xy);
    await uyu(1500);
    buyuk = await ev(`(() => { const k = [...document.querySelectorAll('[id*=buyut], [class*=buyut]')].find(e => e.offsetParent || getComputedStyle(e).position === 'fixed');
      return k ? { acik: getComputedStyle(k).display !== 'none', metin: k.innerText.trim().replace(/\\s+/g, ' ').slice(0, 250) } : null; })()`);
    await ekran(`gorsel-${gun}-buyuk`);
  }
  sonuc.push({ gun, odak, baslik, adim, panel, buyuk, hatalar: [...new Set(hatalar)].slice(0, 8) });
  console.log(JSON.stringify(sonuc.at(-1)));
}
fs.writeFileSync(path.join(CIKTI, "gorsel_olc.json"), JSON.stringify(sonuc, null, 1));
ws.close(); cr.kill(); await uyu(500); try { fs.rmSync(profil, { recursive: true, force: true }); } catch { }
