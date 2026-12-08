// GÜVEN PAKETİ DOĞRULAMASI — guven-paketi-1209 dalını headless Chrome'da sınar (salt okur).
// LAB, 9 Aralık 2026. Kullanım: node arac/guven_dogrula.mjs <kök-URL> <çıktı-klasörü>
// Ölçer: ① ilk açılışta tur/pencere yok, beta şeridi ince, harita tıklanabilir (masaüstü + 390x844)
// ② SRI'li MapLibre ve polygon-clipping gerçek CDN'den 200 ile iniyor, nesneler tanımlı
// ③ derin bağlantıda (?madde=, ?gun=) zoomEsigi hatası ④ açılışta konsol hata sayısı
// ⑤ geliştirici kipi: eski localStorage jetonu sessionStorage'a taşınıp kalıcı kopya siliniyor mu
//    (sahte jetonla; gerçek jeton kullanılmaz) ⑥ yontem.html ve bağlantıları
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const [KOK, CIKTI] = process.argv.slice(2);
fs.mkdirSync(CIKTI, { recursive: true });
const CHROME = ["C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"].find(fs.existsSync);
const PORT = 9336, uyu = ms => new Promise(r => setTimeout(r, ms));
const profil = fs.mkdtempSync(path.join(os.tmpdir(), "guven-"));
const cr = spawn(CHROME, ["--headless=new", `--remote-debugging-port=${PORT}`, `--user-data-dir=${profil}`,
  "--no-first-run", "--enable-unsafe-swiftshader", "about:blank"], { stdio: "ignore" });
let wsu; for (let i = 0; i < 40 && !wsu; i++) { try { wsu = (await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json()).find(t => t.type === "page")?.webSocketDebuggerUrl; } catch { } await uyu(250); }
const ws = new WebSocket(wsu); await new Promise(r => ws.addEventListener("open", r, { once: true }));
let sira = 0; const bek = new Map(); let hata = [], ag = [];
ws.addEventListener("message", e => { const m = JSON.parse(e.data); if (m.id && bek.has(m.id)) { bek.get(m.id)(m); bek.delete(m.id); return; }
  const p = m.params || {};
  if (m.method === "Runtime.exceptionThrown") hata.push("İSTİSNA " + ((p.exceptionDetails.exception || {}).description || p.exceptionDetails.text).split("\n")[0].slice(0, 160));
  else if (m.method === "Runtime.consoleAPICalled" && p.type === "error") hata.push("console.error " + (p.args || []).map(a => a.value ?? a.description ?? "").join(" ").split("\n")[0].slice(0, 160));
  else if (m.method === "Log.entryAdded" && p.entry.level === "error") hata.push("log " + p.entry.text.slice(0, 160) + " " + (p.entry.url || "").slice(0, 80));
  else if (m.method === "Network.responseReceived") ag.push({ url: p.response.url, durum: p.response.status });
  else if (m.method === "Network.loadingFailed" && !p.canceled) ag.push({ url: p.requestId, durum: "BAŞARISIZ " + p.errorText + (p.blockedReason ? " " + p.blockedReason : "") + (p.corsErrorStatus ? " CORS" : "") }); });
const cdp = (method, params = {}) => new Promise(r => { const id = ++sira; bek.set(id, r); ws.send(JSON.stringify({ id, method, params }));
  setTimeout(() => { if (bek.has(id)) { bek.delete(id); r({}); } }, 60000); });
const ev = async x => ((await cdp("Runtime.evaluate", { expression: x, returnByValue: true, awaitPromise: true })).result || {}).result?.value;
const ekran = async ad => { const r = await cdp("Page.captureScreenshot", { format: "png" }); if (r.result) fs.writeFileSync(path.join(CIKTI, ad + ".png"), Buffer.from(r.result.data, "base64")); };
for (const d of ["Network.enable", "Runtime.enable", "Page.enable", "Log.enable"]) await cdp(d);
await cdp("Network.setBypassServiceWorker", { bypass: true });
await cdp("Network.setCacheDisabled", { cacheDisabled: true });

async function ac(url, mobil, bekle = 30000) {
  await cdp("Emulation.setDeviceMetricsOverride", mobil ? { width: 390, height: 844, deviceScaleFactor: 2, mobile: true } : { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  await cdp("Emulation.setTouchEmulationEnabled", { enabled: mobil, maxTouchPoints: mobil ? 5 : 0 });
  await cdp("Storage.clearDataForOrigin", { origin: new URL(url).origin, storageTypes: "all" });
  hata = []; ag = [];
  await cdp("Page.navigate", { url }); await uyu(bekle);
}
const ILK = `(() => { try {
  const gor = e => { if (!e) return false; const r = e.getBoundingClientRect(), s = getComputedStyle(e); return r.width > 0 && r.height > 0 && s.display !== 'none' && s.visibility !== 'hidden' && +s.opacity > 0.05; };
  // hedefli ölçüm (bütün DOM'u taramak 60 sn'yi aşıyordu): tur #tanitim, yapım şeridi #yapim-pencere
  const tur = document.getElementById('tanitim'), yp = document.getElementById('yapim-pencere');
  const ypr = yp && yp.getBoundingClientRect();
  const ustCubuk = ['btn-menu', 'btn-yakin-arti', 'btn-hesap-ust'].map(id => { const b = document.getElementById(id); if (!b || !gor(b)) return id + ': görünmez';
    const r = b.getBoundingClientRect(); const u = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
    return id + ': ' + (u && (u === b || b.contains(u)) ? 'erişilebilir' : 'ÖRTÜLÜ (' + (u ? (u.id || String(u.className)).slice(0, 30) : 'yok') + ')'); });
  const m = document.querySelector('.maplibregl-canvas'); const mr = m && m.getBoundingClientRect();
  const ust = mr ? document.elementFromPoint(mr.left + mr.width / 2, mr.top + mr.height / 2) : null;
  const pencereler = [...document.querySelectorAll('[id$=pencere], [role=dialog], #tanitim')].filter(gor).map(e => e.id + ' ' + Math.round(e.getBoundingClientRect().height) + 'px');
  return { tur_acik: gor(tur), yapim: yp ? { gorunur: gor(yp), konum: getComputedStyle(yp).position, ust: Math.round(ypr.top), yukseklik: Math.round(ypr.height) } : 'yok',
    ust_cubuk: ustCubuk, acik_pencereler: pencereler, harita_ortasi_en_ustteki: ust ? (ust.id || String(ust.className)).slice(0, 40) : null,
    maplibre: typeof maplibregl, polygonClipping: typeof polygonClipping, csp_meta: !!document.querySelector('meta[http-equiv=Content-Security-Policy i]'),
    sri: [...document.querySelectorAll('script[integrity], link[integrity]')].map(e => (e.src || e.href).split('/').slice(2, 4).join('/')) };
  } catch (e) { return { olcum_hatasi: String(e).slice(0, 200) }; } })()`;
const sonuc = {};
for (const [ad, mobil] of [["masaustu", false], ["telefon", true]]) {
  await ac(KOK, mobil);
  sonuc[ad] = { ...(await ev(ILK)), konsol_hata: [...new Set(hata)], cdn: ag.filter(a => /unpkg|jsdelivr/.test(a.url)).map(a => `${a.durum} ${a.url.split("/").slice(2).join("/").slice(0, 70)}`),
    basarisiz: ag.filter(a => String(a.durum).startsWith("BAŞARISIZ") || a.durum >= 400).map(a => `${a.durum} ${String(a.url).slice(0, 90)}`).slice(0, 10) };
  await ekran(`guven-${ad}-acilis`);
  console.log(ad, JSON.stringify(sonuc[ad]).slice(0, 600));
}
// ③ derin bağlantılar
sonuc.derin = {};
for (const q of ["?madde=OLAYLAR:1453-05-29:0", "?gun=1453-05-29", "?gun=0306-07-25"]) {
  await ac(KOK + q, false, 25000);
  sonuc.derin[q] = { zoomEsigi: hata.some(h => /zoomEsigi/.test(h)), hata: [...new Set(hata)].slice(0, 5), gun: await ev("(document.querySelector('#ust-tarih, .ust-tarih, #tarih-etiket') || {}).textContent || document.title") };
  console.log("derin", q, JSON.stringify(sonuc.derin[q]).slice(0, 300));
}
// ⑤ geliştirici kipi: eski sürümden kalan localStorage jetonu (SAHTE değer)
await ac(KOK, false, 3000);
await ev("try { localStorage.setItem('atlas_gh_token', 'SAHTE-DENEME-JETONU'); } catch (e) {} 1");
hata = [];
await cdp("Page.navigate", { url: KOK + "?gelistirici=1" }); await uyu(35000);
sonuc.gelistirici = await ev(`({ localStorage_jeton: localStorage.getItem('atlas_gh_token'), sessionStorage_jeton: sessionStorage.getItem('atlas_gh_token'),
  form_gorunur: !!([...document.querySelectorAll('.gn-form-bas')].find(e => e.offsetParent)), not_isareti: document.querySelectorAll('[class*=gn-not], [class*=gn-pin], [class*=gn-isaret]').length,
  bildirim: [...document.querySelectorAll('[class*=gn-bildir], [class*=bildirim]')].map(e => e.textContent.trim().slice(0, 100)).filter(Boolean).slice(0, 3) })`);
sonuc.gelistirici.hata = [...new Set(hata)].slice(0, 5);
await ekran("guven-gelistirici");
console.log("gelistirici", JSON.stringify(sonuc.gelistirici));
// ⑥ yontem.html
await ac(KOK + "yontem.html", false, 5000);
sonuc.yontem = await ev(`({ baslik: document.title, h1: (document.querySelector('h1') || {}).textContent, uzunluk: document.body.innerText.length,
  baglantilar: [...document.querySelectorAll('a[href]')].map(a => a.getAttribute('href')) })`);
const kontrol = [];
for (const h of [...new Set(sonuc.yontem.baglantilar || [])].slice(0, 25)) {
  const u = new URL(h, KOK + "yontem.html").href;
  if (!/^https?:/.test(u)) { kontrol.push(`${h} → atlandı`); continue; }
  try { const r = await fetch(u, { method: "GET", redirect: "follow", headers: { "User-Agent": "kronoatlas-baglanti-denetimi/1.0 (LAB)" } }); kontrol.push(`${r.status} ${h}`); } catch (e) { kontrol.push(`HATA ${h} ${e.message}`); }
  await uyu(1500);
}
sonuc.yontem.kontrol = kontrol; sonuc.yontem.hata = [...new Set(hata)];
await ekran("guven-yontem");
console.log("yontem", JSON.stringify(sonuc.yontem).slice(0, 900));
fs.writeFileSync(path.join(CIKTI, "guven_dogrula.json"), JSON.stringify(sonuc, null, 1));
ws.close(); cr.kill(); await uyu(500); try { fs.rmSync(profil, { recursive: true, force: true }); } catch { }
