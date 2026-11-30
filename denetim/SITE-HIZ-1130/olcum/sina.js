// Islevsel sinav (headless Chrome + CDP): harita, kronoloji, altlik kipi, dil, gelistirici, mobil.
// node sina.js <taban-url> <cikti-dizini>
const { spawn } = require('child_process'), fs = require('fs'), os = require('os'), path = require('path');
const [taban, cikti] = process.argv.slice(2);
fs.mkdirSync(cikti, { recursive: true });
const uyu = ms => new Promise(r => setTimeout(r, ms));
const SENARYO = [
  { ad: 'tr', q: '?dil=tr', ekran: [1440, 900, false] },
  { ad: 'en', q: '?dil=en', ekran: [1440, 900, false] },
  { ad: 'gelistirici', q: '?dil=tr&gelistirici=1', ekran: [1440, 900, false] },
  { ad: 'mobil', q: '?dil=tr', ekran: [390, 844, true] },
].filter(s => !process.env.ENGEL || s.ad === 'tr');
const DURUM = `(function(){
  var h = window.harita || (typeof harita!=='undefined'?harita:null);
  var kat = ['g-kara','g-gol','g-dag','g-nehir','g-nehir-motor','g-sirt-motor','altlik'];
  var o = { hazir: document.documentElement.classList.contains('atlas-hazir'),
    tarih: (document.getElementById('ustbar-tarih')||{}).textContent, yil: (document.getElementById('ustbar-yil')||{}).textContent,
    madde: (document.getElementById('donem-etiketi')||{}).textContent,
    gorunur: {}, sira: h.getStyle().layers.map(l=>l.id).filter(i=>kat.indexOf(i)>=0).join(' < '),
    rozet: (document.getElementById('kat-sayi-altlik')||{}).textContent,
    olay: typeof olaylar!=='undefined'?olaylar.length:null, devlet: (window.DEVLETLER||[]).length,
    kunyeMadde: (window.DEVLETLER||[]).reduce((a,d)=>a+(d.kronoloji||[]).length,0),
    sehirIsareti: document.querySelectorAll('.sehir').length,
    nehirCizilen: h.getLayer('g-nehir') ? h.queryRenderedFeatures({layers:['g-nehir']}).length : null,
    karaCizilen: h.getLayer('g-kara') ? h.queryRenderedFeatures({layers:['g-kara']}).length : null,
    altlikIstek: performance.getEntriesByType('resource').map(e=>e.name).filter(n=>/data\\/altlik/.test(n)).map(n=>n.split('/').pop().split('?')[0]).join(','),
    htmlSinif: document.documentElement.className };
  for (const k of kat) if (h.getLayer(k)) o.gorunur[k] = h.getLayoutProperty(k,'visibility') || 'visible';
  return JSON.stringify(o);
})()`;
async function kosu(s) {
  const dizin = fs.mkdtempSync(path.join(os.tmpdir(), 'sin-')), port = 9300 + Math.floor(Math.random() * 500);
  const c = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', '--remote-debugging-port=' + port, '--user-data-dir=' + dizin,
    '--ignore-certificate-errors', '--no-first-run', '--no-default-browser-check', '--disable-component-update', '--use-angle=metal', '--enable-gpu', 'about:blank'], { stdio: 'ignore' });
  const rapor = { ad: s.ad, hata: [] };
  try {
    let hedef;
    for (let i = 0; i < 100 && !hedef; i++) { await uyu(100); try { hedef = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find(t => t.type === 'page'); } catch (e) {} }
    const ws = new WebSocket(hedef.webSocketDebuggerUrl); await new Promise(r => ws.onopen = r);
    let id = 0; const bek = new Map();
    ws.onmessage = e => {
      const m = JSON.parse(e.data); if (m.id) { bek.get(m.id)(m.result || m.error); return; }
      const p = m.params;
      if (m.method === 'Runtime.exceptionThrown') rapor.hata.push('EXC ' + (p.exceptionDetails.exception?.description || p.exceptionDetails.text).slice(0, 250));
      if (m.method === 'Runtime.consoleAPICalled' && (p.type === 'error' || p.type === 'warning')) rapor.hata.push(p.type + ' ' + p.args.map(a => a.value ?? (a.description || '').slice(0, 250)).join(' ').slice(0, 300));
      if (m.method === 'Network.responseReceived' && p.response.status >= 400) rapor.hata.push('HTTP ' + p.response.status + ' ' + p.response.url);
    };
    const cdp = (method, params = {}) => new Promise(r => { bek.set(++id, r); ws.send(JSON.stringify({ id, method, params })); });
    const js = async expression => { const r = await cdp('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true }); if (r.exceptionDetails) return 'EVAL-HATA ' + r.exceptionDetails.exception?.description; return r.result.value; };
    const durum = async ad => { const d = JSON.parse(await js(DURUM)); rapor[ad] = d; };
    const resim = async ad => { const r = await cdp('Page.captureScreenshot', { format: 'jpeg', quality: 70 }); fs.writeFileSync(path.join(cikti, s.ad + '-' + ad + '.jpg'), Buffer.from(r.data, 'base64')); };
    await cdp('Network.enable'); await cdp('Runtime.enable'); await cdp('Page.enable'); await cdp('Network.setBypassServiceWorker', { bypass: true });
    if (process.env.ENGEL) await cdp('Network.setBlockedURLs', { urls: [process.env.ENGEL] });
    const [w, h, mobil] = s.ekran;
    await cdp('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: mobil ? 2 : 1, mobile: mobil });
    if (mobil) await cdp('Emulation.setTouchEmulationEnabled', { enabled: true });
    await cdp('Page.addScriptToEvaluateOnNewDocument', { source: "(function(){var e=console.error.bind(console);console.error=function(){e.apply(null,[].map.call(arguments,function(a){var x=a&&a.error?a.error:a;return x&&x.message?x.message+' | '+String(x.stack||'').split('\\n').slice(0,3).join(' '):String(x)}))}})()" });
    await cdp('Page.navigate', { url: taban + s.q + '&acilis=yok' });
    for (let i = 0; i < 200; i++) { await uyu(300); if (await js("document.documentElement.classList.contains('atlas-hazir')")) break; }
    await uyu(9000);
    await js("(function(){var b=[...document.querySelectorAll('button')].find(b=>/^(Tamam|OK|Got it)$/.test(b.textContent.trim()));if(b)b.click();})()");
    // kronoloji: 1453 gunune git, sonra bir sonraki maddeye
    await js("(function(){var g=tarihMetniAyristir('1453-05-29').gi; var o=olaylar.find(o=>o.gi===g); olayaGit(o,true,true);})()");
    await uyu(5000);
    await js("harita.jumpTo({center:[31,39],zoom:5.2});0");
    await uyu(4000);
    await durum('esri'); await resim('1453-esri');
    for (const kip of ['bizim', 'yok', 'esri']) {
      await js(`(function(){var s=document.getElementById('altlik-sec');s.value='${kip}';s.dispatchEvent(new Event('change',{bubbles:true}));})()`);
      await uyu(5000);
      await durum('kip-' + kip); await resim('kip-' + kip);
    }
    rapor.tani = await js('window.atlasTani(true)'); await uyu(2000); await durum('tani-sonrasi');
    ws.close();
  } catch (e) { rapor.hata.push('SINAV ' + e.stack); } finally { c.kill('SIGKILL'); await uyu(500); fs.rmSync(dizin, { recursive: true, force: true }); }
  return rapor;
}
(async () => {
  const hepsi = [];
  for (const s of SENARYO) { const r = await kosu(s); hepsi.push(r); console.log(s.ad, 'bitti; hata/uyari', r.hata.length); }
  fs.writeFileSync(path.join(cikti, 'rapor.json'), JSON.stringify(hepsi, null, 1));
})();
