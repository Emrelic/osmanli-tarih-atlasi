// SİTE TIKLAMA DENETİMİ — her düğme/menü/ayarı headless Chrome'da tek tek dener (salt okur).
// LAB, 8 Aralık 2026. Kurulumsuz: yerel Chrome + Node 22 yerleşik WebSocket (CDP).
// Her denemeden önce ve sonra "durum imzası" alınır (görünür metin uzunluğu, açık pencereler,
// body sınıfı, adres, harita merkez/zoom, seçili gün). İmza değişirse ÇALIŞIYOR, değişmezse ETKİSİZ,
// istisna/console.error gelirse HATA. Yan etkili düğmeler (silme, gönderme, giriş, dış sayfa) TIKLANMAZ.
// Ekran görüntüleri: denetim/SITE-ELESTIRI-1208/ekran/*.png
// Kullanım: node arac/site_tikla.mjs [URL] [--profil masaustu,telefon] [--bekle 25]
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const KOK = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const URL0 = process.argv.slice(2).find(a => a.startsWith("http")) || "https://emrelic.github.io/osmanli-tarih-atlasi/";
const arg = (a, v) => { const i = process.argv.indexOf(a); return i > 0 ? process.argv[i + 1] : v; };
const BEKLE = +arg("--bekle", 25) * 1000;
const PROFILLER = arg("--profil", "masaustu,telefon").split(",");
const CIKTI = path.join(KOK, "denetim/SITE-ELESTIRI-1208");
fs.mkdirSync(path.join(CIKTI, "ekran"), { recursive: true });
const CHROME = ["C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"].find(fs.existsSync);
const PORT = 9334;
const uyu = ms => new Promise(r => setTimeout(r, ms));
const iz = s => process.stderr.write(`[${new Date().toISOString().slice(11, 19)}] ${s}\n`);
const YAN_ETKI = /\bsil\b|delete|gönder|gonder|kaydol|btn-hesap|giriş yap|çıkış yap|reddet|logout|login|forum|paylaş|paylas|yazdır|not-ekle|gelistirici|btn-menu/i;

const profil = fs.mkdtempSync(path.join(os.tmpdir(), "site-tikla-"));
const cr = spawn(CHROME, ["--headless=new", `--remote-debugging-port=${PORT}`, `--user-data-dir=${profil}`,
  "--no-first-run", "--no-default-browser-check", "--enable-unsafe-swiftshader", "about:blank"], { stdio: "ignore" });
async function hedef() {
  for (let i = 0; i < 40; i++) {
    try { const l = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json(); const p = l.find(t => t.type === "page"); if (p) return p.webSocketDebuggerUrl; } catch { }
    await uyu(250);
  }
  throw new Error("CDP açılmadı");
}
const ws = new WebSocket(await hedef());
await new Promise(r => ws.addEventListener("open", r, { once: true }));
let sira = 0; const bekleyen = new Map(); let olaylar = [];
ws.addEventListener("message", e => {
  const m = JSON.parse(e.data);
  if (m.id && bekleyen.has(m.id)) { bekleyen.get(m.id)(m); bekleyen.delete(m.id); return; }
  const p = m.params || {};
  if (m.method === "Runtime.exceptionThrown") olaylar.push("İSTİSNA " + ((p.exceptionDetails.exception || {}).description || p.exceptionDetails.text).split("\n")[0].slice(0, 160));
  else if (m.method === "Runtime.consoleAPICalled" && p.type === "error") olaylar.push("console.error " + (p.args || []).map(a => a.value ?? a.description ?? "").join(" ").slice(0, 160));
  else if (m.method === "Page.javascriptDialogOpening") { olaylar.push("DİYALOG " + p.message.slice(0, 80)); cdp("Page.handleJavaScriptDialog", { accept: false }); }
});
const cdp = (method, params = {}) => new Promise(r => {
  const id = ++sira; bekleyen.set(id, r); ws.send(JSON.stringify({ id, method, params }));
  setTimeout(() => { if (bekleyen.has(id)) { bekleyen.delete(id); r({ zaman_asimi: method }); } }, 60000);
});
const degerlendir = async (ifade) => { const r = await cdp("Runtime.evaluate", { expression: ifade, returnByValue: true, awaitPromise: true });
  return r.result && r.result.result ? r.result.result.value : { hata: (r.result && r.result.exceptionDetails && r.result.exceptionDetails.text) || r.zaman_asimi }; };
async function ekran(ad) {
  const r = await cdp("Page.captureScreenshot", { format: "png" });
  if (r.result && r.result.data) fs.writeFileSync(path.join(CIKTI, "ekran", ad + ".png"), Buffer.from(r.result.data, "base64"));
}

// sayfa içi yardımcılar: envanter + imza
const YARDIMCI = `(() => {
  const gor = e => { const r = e.getBoundingClientRect(); const s = getComputedStyle(e);
    return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none' && r.bottom > 0 && r.right > 0 && r.top < innerHeight && r.left < innerWidth; };
  const ad = e => (e.id ? '#' + e.id : '') + (e.dataset ? (Object.entries(e.dataset).filter(([k]) => k !== 'dnt').map(([k,v]) => '[' + k + '=' + v + ']').join('')) : '');
  // aile: aynı türden tekrar eden öğeler (kronoloji satırı, dizin satırı…) — kimliksizler sınıf + üst kimlikle gruplanır
  const aile = e => e.id ? '#' + e.id : e.tagName + '.' + (typeof e.className === 'string' ? e.className.split(' ')[0] : '') + '<' + ((e.parentElement && e.parentElement.closest('[id]')) || {}).id;
  const etiket = e => (e.getAttribute('aria-label') || e.title || e.textContent || e.value || e.placeholder || '').trim().replace(/\\s+/g, ' ').slice(0, 60);
  window.__denetim = {
    envanter() {
      window.__sayac = window.__sayac || 0;
      return [...document.querySelectorAll('button, select, input, textarea, summary, [role=button], [role=tab], a[href]')].map(e => {
        if (e.dataset.dnt === undefined) e.dataset.dnt = window.__sayac++;   // numara kalıcı: sonradan açılan öğeler yeni numara alır
        const i = +e.dataset.dnt;
        return { i, aile: aile(e), tag: e.tagName.toLowerCase(), tip: e.type || '', ad: ad(e), etiket: etiket(e), gorunur: gor(e),
          href: e.tagName === 'A' ? e.getAttribute('href') : '', boyut: (() => { const r = e.getBoundingClientRect(); return Math.round(r.width) + 'x' + Math.round(r.height); })() };
      });
    },
    imza() {
      let h = {}; try { const c = harita.getCenter(); h = { lng: +c.lng.toFixed(2), lat: +c.lat.toFixed(2), z: +harita.getZoom().toFixed(2) }; } catch (e) { }
      const acik = [...document.querySelectorAll('[id$=pencere],[id$=panel],[role=dialog],[id$=kutu],.acik,.open,.goster,[aria-expanded=true]')].filter(gor).map(e => e.id || e.className).join('|');
      return { metin: document.body.innerText.length, acik, sinif: document.body.className, adres: location.href, h,
        gun: (document.querySelector('#tarih, #gun, .tarih-etiket, #zaman-etiket') || {}).textContent || '',
        tam: !!document.fullscreenElement, odak: document.activeElement ? (document.activeElement.id || document.activeElement.tagName) : '' };
    },
    tikla(i) { const e = document.querySelector('[data-dnt="' + i + '"]'); if (!e) return 'YOK';
      // "Butonlar" menüsü bir önceki denemede kapandıysa yeniden aç
      if (!gor(e)) { const m = document.getElementById('btn-menu'); if (m && gor(m)) m.click(); if (!gor(e)) return 'GÖRÜNMEZ'; }
      e.scrollIntoView({ block: 'center' }); e.click(); return 'ok'; },
    ayarla(i) { const e = document.querySelector('[data-dnt="' + i + '"]'); if (!e) return 'YOK';
      if (e.type === 'range') e.value = e.value === e.max ? e.min : e.max;
      else if (e.type === 'checkbox' || e.type === 'radio') e.checked = !e.checked;
      else if (e.tagName === 'SELECT') { if (e.options.length < 2) return 'TEK-SEÇENEK'; e.selectedIndex = (e.selectedIndex + 1) % e.options.length; }
      else if (e.type === 'text' || e.type === 'search' || e.tagName === 'TEXTAREA') e.value = 'Viyana';
      else if (e.type === 'number') e.value = (+e.value || 0) + 1;
      else return 'TİP-' + e.type;
      e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); return 'ok'; },
    kapat() { document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
      document.querySelectorAll('[id$=-kapat],[id$=-x]').forEach(b => { if (gor(b)) b.click(); }); }
  };
  return true;
})()`;

async function profilKos(ad) {
  const mobil = ad === "telefon";
  await cdp("Emulation.setDeviceMetricsOverride", mobil ? { width: 390, height: 844, deviceScaleFactor: 2, mobile: true } : { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  await cdp("Emulation.setTouchEmulationEnabled", { enabled: mobil, maxTouchPoints: mobil ? 5 : 0 });
  await cdp("Network.setBypassServiceWorker", { bypass: true });
  iz(`${ad}: yükleniyor`);
  await cdp("Page.navigate", { url: URL0 }); await uyu(BEKLE);
  // tanıtım turu ya da çerez penceresi açıldıysa kapat (ilk ekran görüntüsünden sonra)
  await ekran(`${ad}-00-acilis`);
  await degerlendir(YARDIMCI);
  await degerlendir("window.alert=window.confirm=window.prompt=function(){return false}; window.open=function(){return null}; true");
  // açılış penceresi ("Yapım aşamasındadır" → Tamam) kapatılır, "Butonlar" menüsü açılır
  const acilis = await degerlendir("(() => { const b = [...document.querySelectorAll('button')].find(b => /^tamam$/i.test(b.textContent.trim()) && b.offsetParent); if (b) { b.click(); return 'Tamam kapatıldı'; } return 'açılış penceresi yok'; })()");
  await uyu(800);
  const menu = await degerlendir("(() => { const b = document.getElementById('btn-menu'); if (b && b.offsetParent) { b.click(); return 'Butonlar menüsü açıldı'; } return 'btn-menu görünmez'; })()");
  await uyu(800); await ekran(`${ad}-00b-menu-acik`);
  iz(`${ad}: ${acilis} · ${menu}`);
  const env = await degerlendir("__denetim.envanter()");
  iz(`${ad}: envanter ${env.length}`);
  const sonuc = [];
  let ekranNo = 1;
  const aileSay = {};
  const gorunurOnce = new Set(env.filter(x => x.gorunur).map(x => x.i));
  const denendi = new Set();
  for (const el of env) {
    if (denendi.has(el.i)) continue;
    denendi.add(el.i);
    if (!el.gorunur) { sonuc.push({ ...el, durum: "GÖRÜNMEZ (açılışta)" }); continue; }
    aileSay[el.aile] = (aileSay[el.aile] || 0) + 1;
    if (aileSay[el.aile] > 2) { sonuc.push({ ...el, durum: "ÖRNEKLENMEDİ (aynı aileden 2 denendi)" }); continue; }
    const yan = YAN_ETKI.test(el.ad + " " + el.etiket) || (el.tag === "a" && el.href && !el.href.startsWith("#"));
    if (yan) { sonuc.push({ ...el, durum: "DENENMEDİ (yan etkili / dış bağlantı)" }); continue; }
    olaylar = [];
    const once = await degerlendir("__denetim.imza()");
    const ayar = ["input", "select", "textarea"].includes(el.tag) && !["button", "submit"].includes(el.tip);
    const r = await degerlendir(ayar ? `__denetim.ayarla(${el.i})` : `__denetim.tikla(${el.i})`);
    await uyu(1500);
    const sonra = await degerlendir("__denetim.imza()");
    const fark = Object.keys(sonra || {}).filter(k => JSON.stringify(sonra[k]) !== JSON.stringify((once || {})[k]));
    let durum = r !== "ok" ? String(r) : olaylar.some(o => /İSTİSNA|console.error/.test(o)) ? "HATA" : fark.length ? "ÇALIŞIYOR" : "ETKİSİZ (gözlenen değişim yok)";
    if (durum === "ÇALIŞIYOR" && fark.includes("acik") && ekranNo <= 24) await ekran(`${ad}-${String(ekranNo++).padStart(2, "0")}-${(el.ad || el.etiket || el.aile).replace(/[^a-z0-9ğüşöçı-]/gi, "_").slice(0, 30)}`);
    sonuc.push({ ...el, durum, fark, olaylar: [...new Set(olaylar)].slice(0, 3) });
    // pencere açtıysa içindeki (yeni görünür) denetimleri bir kat derinlikte dene
    if (durum === "ÇALIŞIYOR" && fark.includes("acik")) {
      const ic = (await degerlendir("__denetim.envanter()")).filter(x => x.gorunur && !gorunurOnce.has(x.i) && !denendi.has(x.i));
      for (const x of ic) {
        denendi.add(x.i);
        aileSay[x.aile] = (aileSay[x.aile] || 0) + 1;
        if (aileSay[x.aile] > 2) { sonuc.push({ ...x, ust: el.ad || el.etiket, durum: "ÖRNEKLENMEDİ (aynı aileden 2 denendi)" }); continue; }
        if (YAN_ETKI.test(x.ad + " " + x.etiket) || (x.tag === "a" && x.href && !x.href.startsWith("#"))) { sonuc.push({ ...x, ust: el.ad || el.etiket, durum: "DENENMEDİ (yan etkili / dış bağlantı)" }); continue; }
        if (/kapat|-x$|tamam/i.test(x.ad + " " + x.etiket)) { sonuc.push({ ...x, ust: el.ad || el.etiket, durum: "KAPATMA (sonda denenir)" }); continue; }
        olaylar = [];
        const o2 = await degerlendir("__denetim.imza()");
        const ay2 = ["input", "select", "textarea"].includes(x.tag) && !["button", "submit"].includes(x.tip);
        const r2 = await degerlendir(ay2 ? `__denetim.ayarla(${x.i})` : `__denetim.tikla(${x.i})`);
        await uyu(1200);
        const s2 = await degerlendir("__denetim.imza()");
        const f2 = Object.keys(s2 || {}).filter(k => JSON.stringify(s2[k]) !== JSON.stringify((o2 || {})[k]));
        const d2 = r2 !== "ok" ? String(r2) : olaylar.some(o => /İSTİSNA|console.error/.test(o)) ? "HATA" : f2.length ? "ÇALIŞIYOR" : "ETKİSİZ (gözlenen değişim yok)";
        sonuc.push({ ...x, ust: el.ad || el.etiket, durum: d2, fark: f2, olaylar: [...new Set(olaylar)].slice(0, 3) });
      }
    }
    // durumu geri al: pencereleri kapat; harita/gün değiştiyse sayfa yenilenmez (zincir etkisi raporda)
    await degerlendir("__denetim.kapat(); true"); await uyu(400);
    if (sonuc.length % 25 === 0) iz(`${ad}: ${sonuc.length}/${env.length}`);
  }
  // aynı öğe hem "görünmez" hem pencere içinde denendiyse denenen kayıt kalır
  const son = new Map(); for (const s of sonuc) { const e = son.get(s.i); if (!e || e.durum.startsWith("GÖRÜNMEZ")) son.set(s.i, s); }
  return { profil: ad, envanter: env.length, sonuc: [...son.values()] };
}

const tum = [];
try {
  for (const d of ["Network.enable", "Runtime.enable", "Page.enable"]) await cdp(d);
  for (const p of PROFILLER) tum.push(await profilKos(p));
} finally { ws.close(); cr.kill(); await uyu(500); try { fs.rmSync(profil, { recursive: true, force: true }); } catch { } }
fs.writeFileSync(path.join(CIKTI, "tikla.json"), JSON.stringify({ tarih: new Date().toISOString(), url: URL0, tum }, null, 1));
for (const t of tum) {
  const say = {}; t.sonuc.forEach(s => { const k = s.durum.split(" ")[0]; say[k] = (say[k] || 0) + 1; });
  console.log(t.profil, "envanter", t.envanter, JSON.stringify(say));
}
