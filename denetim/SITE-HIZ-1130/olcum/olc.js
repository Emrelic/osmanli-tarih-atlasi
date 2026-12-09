// Soguk onbellek yukleme olcumu (headless Chrome + CDP). Kullanim:
//   node olc.js <url> <profil: hizli|orta|telefon> <tekrar> [bekle_sn]
const { spawn } = require('child_process'), fs = require('fs'), os = require('os'), path = require('path');
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const [url, profil, tekrar = '1', bekle = '40'] = process.argv.slice(2);
const PROFIL = {
  hizli: { ag: null, cpu: 1, ekran: [1440, 900, false] },
  orta: { ag: { latency: 40, mbit: 20 }, cpu: 1, ekran: [1440, 900, false] },
  telefon: { ag: { latency: 100, mbit: 10 }, cpu: 4, ekran: [390, 844, true] },
}[profil];
const uyu = ms => new Promise(r => setTimeout(r, ms));
async function birKosu(no) {
  const dizin = fs.mkdtempSync(path.join(os.tmpdir(), 'olc-')), port = 9300 + Math.floor(Math.random() * 500);
  const c = spawn(CHROME, ['--headless=new', '--remote-debugging-port=' + port, '--user-data-dir=' + dizin, '--ignore-certificate-errors',
    '--no-first-run', '--no-default-browser-check', '--disable-component-update', '--use-angle=metal', '--enable-gpu', 'about:blank'], { stdio: 'ignore' });
  try {
    let hedef;
    for (let i = 0; i < 100 && !hedef; i++) { await uyu(100); try { hedef = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find(t => t.type === 'page'); } catch (e) {} }
    const ws = new WebSocket(hedef.webSocketDebuggerUrl);
    await new Promise(r => ws.onopen = r);
    let id = 0; const bek = new Map(), istek = new Map(), hatalar = [], konsol = [];
    let t0 = null;
    ws.onmessage = e => {
      const m = JSON.parse(e.data);
      if (m.id) { bek.get(m.id)(m.result || m.error); return; }
      const p = m.params;
      if (m.method === 'Network.requestWillBeSent') { if (t0 === null) t0 = p.timestamp; istek.set(p.requestId, { url: p.request.url, bas: p.timestamp - t0, acik: 0, tel: 0 }); }
      if (m.method === 'Network.dataReceived') { const r = istek.get(p.requestId); if (r) r.acik += p.dataLength; }
      if (m.method === 'Network.loadingFinished') { const r = istek.get(p.requestId); if (r) { r.tel = p.encodedDataLength; r.son = p.timestamp - t0; } }
      if (m.method === 'Network.responseReceived' && p.response.status >= 400) hatalar.push(p.response.status + ' ' + p.response.url);
      if (m.method === 'Network.loadingFailed') { const r = istek.get(p.requestId); if (r && !p.canceled) hatalar.push(p.errorText + ' ' + r.url); }
      if (m.method === 'Runtime.exceptionThrown') konsol.push('EXC ' + (p.exceptionDetails.exception?.description || p.exceptionDetails.text).slice(0, 300) + ' @' + p.exceptionDetails.url);
      if (m.method === 'Runtime.consoleAPICalled' && p.type === 'error') konsol.push(p.args.map(a => a.value ?? (a.description || '').slice(0, 200)).join(' ').slice(0, 300));
    };
    const cdp = (method, params = {}) => new Promise(r => { bek.set(++id, r); ws.send(JSON.stringify({ id, method, params })); });
    await cdp('Network.enable'); await cdp('Runtime.enable'); await cdp('Page.enable');
    await cdp('Network.setCacheDisabled', { cacheDisabled: false });
    await cdp('Network.setBypassServiceWorker', { bypass: true });
    const [w, h, mobil] = PROFIL.ekran;
    await cdp('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: mobil ? 3 : 2, mobile: mobil });
    if (mobil) await cdp('Emulation.setTouchEmulationEnabled', { enabled: true });
    if (PROFIL.ag) await cdp('Network.emulateNetworkConditions', { offline: false, latency: PROFIL.ag.latency, downloadThroughput: PROFIL.ag.mbit * 125000, uploadThroughput: PROFIL.ag.mbit * 62500 });
    if (PROFIL.cpu > 1) await cdp('Emulation.setCPUThrottlingRate', { rate: PROFIL.cpu });
    await cdp('Page.addScriptToEvaluateOnNewDocument', { source: `
      window.__olc={};
      document.addEventListener('DOMContentLoaded',()=>{__olc.dcl=performance.now()});
      addEventListener('load',()=>{__olc.load=performance.now()});
      new PerformanceObserver(l=>{for(const e of l.getEntries())__olc[e.name]=e.startTime}).observe({type:'paint',buffered:true});
      try{new PerformanceObserver(l=>{for(const e of l.getEntries()){__olc.uzun=(__olc.uzun||0)+e.duration}}).observe({type:'longtask',buffered:true})}catch(e){}
    ` });
    if (process.env.CPU) { await cdp('Profiler.enable'); await cdp('Profiler.setSamplingInterval', { interval: 1000 }); await cdp('Profiler.start'); }
    await cdp('Page.navigate', { url });
    const bas = Date.now(); let hazirGoruldu = 0;
    while (Date.now() - bas < 180000) {
      await uyu(500);
      const r = await cdp('Runtime.evaluate', { expression: "performance.getEntriesByName('atlas-hazir').length", returnByValue: true });
      if (r.result && r.result.value && !hazirGoruldu) hazirGoruldu = Date.now();
      if (hazirGoruldu && Date.now() - hazirGoruldu > +bekle * 1000) break;
    }
    const r = await cdp('Runtime.evaluate', { returnByValue: true, expression: "JSON.stringify(Object.assign({},__olc,{hazir:(performance.getEntriesByName('atlas-hazir')[0]||{}).startTime}))" });
    const o = JSON.parse(r.result.value);
    if (process.env.CPU) fs.writeFileSync(process.env.CPU, JSON.stringify((await cdp('Profiler.stop')).profile));
    ws.close();
    const hepsi = [...istek.values()].filter(x => !x.url.startsWith('data:') && !x.url.startsWith('blob:'));
    const once = ms => { const l = hepsi.filter(x => x.bas * 1000 < ms); return { istek: l.length, telMB: +(l.reduce((a, x) => a + x.tel, 0) / 1e6).toFixed(2), acikMB: +(l.reduce((a, x) => a + x.acik, 0) / 1e6).toFixed(2) }; };
    const sn = v => v == null ? null : +(v / 1000).toFixed(2);
    const sonuc = { ilkBoya: sn(o['first-paint']), fcp: sn(o['first-contentful-paint']), dcl: sn(o.dcl), load: sn(o.load), hazir: sn(o.hazir), uzunGorev: sn(o.uzun),
      boyaOncesi: once(o['first-paint'] ?? 1e9), hazirOncesi: once(o.hazir ?? 1e9), toplam: once(1e12), hatalar, konsol };
    if (process.env.DOKUM) fs.writeFileSync(process.env.DOKUM, JSON.stringify(hepsi, null, 1));
    return sonuc;
  } finally { c.kill('SIGKILL'); await uyu(500); fs.rmSync(dizin, { recursive: true, force: true }); }
}
(async () => {
  const l = [];
  for (let i = 0; i < +tekrar; i++) { const s = await birKosu(i); l.push(s); console.log(JSON.stringify(s)); }
  if (l.length > 1) {
    const med = a => { a = a.filter(x => x != null).sort((x, y) => x - y); return a.length ? a[Math.floor(a.length / 2)] : null; };
    console.log('ORTANCA ' + JSON.stringify(Object.fromEntries(['ilkBoya', 'fcp', 'dcl', 'load', 'hazir', 'uzunGorev'].map(k => [k, med(l.map(x => x[k]))]))));
  }
})();
