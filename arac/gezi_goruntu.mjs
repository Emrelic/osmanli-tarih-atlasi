// GEZİ GÖRÜNTÜSÜ — sıradaki Osmanlı (ya da `--devlet <kimlik>`) maddelerinin haritasını başsız Chrome'la çeker (30 Aralık 2026).
//
//   node arac/gezi_goruntu.mjs <baş gün> <bitiş gün> <adet> <çıktı klasörü> [site] [--devlet <kimlik>]
//   node arac/gezi_goruntu.mjs - - - <çıktı klasörü> <site> --liste <liste.json>   karışık liste: [{k,b,d,t,dev | dizi,n}] (2 Ocak 2027)
//
// Sırayı `gezi_madde.js sirada osmanli` verir; site maddeye kendi tıklamasıyla (`olayaGit`) gider, kamera sitenindir.
// Başka devlette site önce o devlete odaklanır (`ODAK_AYARLA`), maddeye odak gezintisiyle (`ODAK_GEZINTI.git`) gider.
// Madde başına bir JPG (<sıra>.jpg; üstünde anahtar ve başlık yazılı) ve liste.txt (anahtar, başlık, detay, kamera).
// Görüntüye BAKAN okuyucudur; bu betik `bakti` yazmaz. Kendi Chrome'unu açar (her 40 maddede yenisini) ve yalnız onu kapatır.
// Çıkış: 0 tamam · 1 yanlış kullanım · 2 ölçülemedi · 3 madde kalmadı.
import { spawn, spawnSync } from "node:child_process";
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, existsSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
const argv = process.argv.slice(2), di = argv.indexOf("--devlet"), DEVLET = di < 0 ? "osmanli" : argv.splice(di, 2)[1];
const li = argv.indexOf("--liste"), LISTE = li < 0 ? null : argv.splice(li, 2)[1];
const [bas, bit, adet, cikti, SITE = "https://kronoatlas.com/"] = argv;
if (!cikti || !DEVLET) { console.error("kullanım: gezi_goruntu.mjs <baş> <bitiş> <adet> <klasör> [site] [--devlet <kimlik>]"); process.exit(1); }
const r = LISTE ? { status: 0, stdout: "" } : spawnSync(process.execPath, [join(dirname(fileURLToPath(import.meta.url)), "gezi_madde.js"), "sirada", DEVLET, adet, bas, bit], { encoding: "utf8", maxBuffer: 1 << 26 });
if (r.status) { console.error(r.stdout + r.stderr); process.exit(r.status); }
const L = LISTE ? JSON.parse(readFileSync(LISTE, "utf8")) : [...r.stdout.matchAll(/^(\S+#\d+) · (.*)\n  (.*)\n  \S*\?(?:madde=([A-Z0-9_]+):(\S+?):(\d+)&)?gun=/gm)].map(m => ({ k: m[1], b: m[2], d: m[3], dizi: m[4], t: m[5] ?? m[1].split("#")[0], n: +m[6] }));
if (!L.length) { console.error("ÖLÇÜLEMEDİ: liste okunamadı"); process.exit(2); }
mkdirSync(cikti, { recursive: true });
const CHROME = [process.env.CHROME, "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe"].find(x => x && existsSync(x));
if (!CHROME) { console.error("ÖLÇÜLEMEDİ: Chrome yok"); process.exit(2); }
const bekle = ms => new Promise(r => setTimeout(r, ms));
// Uzun koşuda Chrome'un belleği büyür (340 maddede 3,7 GB ölçüldü): her TAZELE maddede kapatılıp yenisi açılır.
const TAZELE = 40;
let tarayici, c, js, nesil = 0;
const kapat = async () => {
  if (!tarayici) return;
  const { ch, prof } = tarayici; tarayici = null;
  if (ch.exitCode === null && ch.signalCode === null) { const bitti = new Promise(r => ch.once("exit", r)); ch.kill(); await Promise.race([bitti, bekle(5000)]); }
  await bekle(500); try { rmSync(prof, { recursive: true, force: true }); } catch {}
};
const bitir = async kod => { await kapat(); process.exit(kod); };
const ac = async () => {
  const port = 9400 + (process.pid + nesil++) % 500, prof = mkdtempSync(join(tmpdir(), "gezi-"));
  const ch = spawn(CHROME, ["--headless=new", `--remote-debugging-port=${port}`, `--user-data-dir=${prof}`, "--no-first-run", "--mute-audio", "--enable-gpu", "--disable-backgrounding-occluded-windows", "--disable-renderer-backgrounding",
    ...(process.platform === "darwin" ? ["--use-angle=metal"] : []), "about:blank"], { stdio: "ignore" });
  tarayici = { ch, prof };
  let ws;
  for (let i = 0; i < 60 && !ws; i++) { await bekle(250); try { ws = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find(t => t.type === "page")?.webSocketDebuggerUrl; } catch {} }
  if (!ws) { console.error("ÖLÇÜLEMEDİ: Chrome bağlanmadı"); await bitir(2); }
  const s = new WebSocket(ws); await new Promise(r => s.onopen = r);
  let id = 0; const bek = new Map();
  s.onmessage = m => { const d = JSON.parse(m.data); if (d.id) { bek.get(d.id)?.(d.result ?? d.error); bek.delete(d.id); } };
  c = (method, params = {}) => new Promise(r => { const n = ++id; bek.set(n, r); s.send(JSON.stringify({ id: n, method, params })); });
  js = async e => { const r = await c("Runtime.evaluate", { expression: e, returnByValue: true, awaitPromise: true }); return r?.exceptionDetails ? "HATA " + (r.exceptionDetails.exception?.description || "").slice(0, 160) : r?.result?.value; };
  await c("Page.enable"); await c("Runtime.enable");
  // Ekran kapanınca/kilitlenince macOS sayfayı "hidden" yapar ve harita hiç yüklenmez (30.12.2026): sayfa görünür tutulur.
  await c("Page.bringToFront"); await c("Emulation.setFocusEmulationEnabled", { enabled: true });
  await c("Emulation.setDeviceMetricsOverride", { width: 1200, height: 760, deviceScaleFactor: 1, mobile: false });
  await c("Page.navigate", { url: SITE });
  // Başka devlette ODAK_AYARLA da beklenir: yavaş makinede (LAB, 30.12) harita hazır olup app.js'in sonu yetişmeyince bütün maddeler HATA verdi.
  const hazir = "typeof olayaGit==='function'&&typeof harita!=='undefined'&&harita.loaded&&harita.loaded()&&!!window.KOSU_DAMGA" + (DEVLET === "osmanli" && !LISTE ? "" : "&&typeof ODAK_AYARLA==='function'&&!!window.ODAK_GEZINTI");
  // Site hazır olmadan çekilen kareler yalnız açılış ekranını gösterir (31.12.2026, KASA: iki künyenin 33 karesi). Sayfa en çok
  // iki kez yeniden yüklenir; yine olmazsa araç ÖLÇÜLEMEDİ der ve durur, geçersiz kare üretmez.
  let acildi = false;
  for (let d = 0; d < 3 && !acildi; d++) {
    if (d) { console.error(`site 150 sn'de hazır olmadı, yeniden yükleniyor (${d}/2)`); await c("Page.navigate", { url: SITE }); }
    for (let i = 0; i < 150 && !acildi; i++) { await bekle(1000); acildi = await js(hazir) === true; }
  }
  if (!acildi) { console.error("ÖLÇÜLEMEDİ: site hazır olmadı"); await bitir(2); }
  await bekle(6000);
  if (nesil === 1) console.log("koşu", await js("KOSU_DAMGA.no"), "· madde", L.length);
  await js(`(()=>{const e=document.createElement('div');e.id='gz-yazi';e.style.cssText='position:fixed;left:0;top:0;z-index:2147483647;background:#fff;color:#000;font:bold 15px sans-serif;padding:3px 6px;max-width:760px';document.body.appendChild(e);})()`);
};
const satir = [];
for (let i = 0; i < L.length; i++) {
  if (i % TAZELE === 0) { await kapat(); await ac(); }
  const m = L[i], GENEL = DEVLET; {
  const DEVLET = LISTE ? (m.dizi ? "osmanli" : m.dev) : GENEL;
  // Osmanlı: maddenin kendisi `olayaGit`e. Başka devlet: sitenin odak yolu (acilis.js `uygula`).
  const git = (LISTE ? `if(window.__gzDev!==${JSON.stringify(DEVLET)}){window.__gzDev=${JSON.stringify(DEVLET)};window.__gzBos=false;}` : "") + (DEVLET === "osmanli"
    ? `${LISTE ? "ODAK_AYARLA('__sifirla__');" : ""}const o=(window[${JSON.stringify(m.dizi)}]||[]).filter(x=>x&&x.t===${JSON.stringify(m.t)})[${m.n}];if(!o)return'MADDE YOK';
    const once=harita.getCenter().toArray()+'';olayaGit(o.gi==null?Object.assign({},o,{gi:gunIdx(o.t)}):o,false,true);`
    : `ODAK_AYARLA(${JSON.stringify(DEVLET)});const uy=x=>x.t===${JSON.stringify(m.t)}&&x.b.startsWith(${JSON.stringify(m.b)});
    let o=ODAK_GEZINTI.liste().find(x=>uy(x.m));
    if(!o){const d=window.DEVLETLER.find(x=>x.id===${JSON.stringify(DEVLET)}),k=(d.kronoloji||[]).find(uy)||(d.kronoloji||[]).find(x=>x.t===${JSON.stringify(m.t)});   // site aynı olayı başka başlıkla tutabilir
    // Künyeye inmeyen kronoloji*.js maddesi: dizinin kendisinden (yer_id · yer_kon onunla gelir).
    const h=k||Object.keys(window).filter(x=>/^(KRONOLOJI|OLAYLAR)/.test(x)&&Array.isArray(window[x])).flatMap(x=>window[x]).find(x=>x&&x.t===${JSON.stringify(m.t)}&&String(x.b).startsWith(${JSON.stringify(m.b)}));
    if(!h)return'MADDE YOK';o={gi:gunIdx(h.t),t:h.t,b:h.b,d:d,m:h};}   // panel süzgecinin elediği ya da sitede künyeye inmeyen madde
    // Odak her maddede o maddenin GÜNÜNDE yeniden kurulur: yeri olmayan devlet maddesinde site kamerayı oynatmaz.
    // O gün kurulamazsa (devletin toprağı yok) kurulabilen ilk maddenin karesi kullanılır ve liste.txt'ye yazılır.
    const dur=ms=>new Promise(r=>setTimeout(r,ms));
    const odakla=async gi=>{ODAK_AYARLA('__sifirla__');tarihAyarla(gi);await dur(100);harita.jumpTo({center:[0,0],zoom:1});ODAK_AYARLA(${JSON.stringify(DEVLET)});await dur(1700);return Math.abs(harita.getCenter().lng)>0.5||Math.abs(harita.getCenter().lat)>0.5};
    if(!await odakla(o.gi)){topraksiz=' · ODAK KAMERASI BU GÜNDE KURULAMADI (devletin toprağı yok olabilir)';/* devletin son günü: kamera bir önceki günün toprağına kurulur, kare maddenin gününde çekilir */if(await odakla(o.gi-1))topraksiz=' · KAMERA BİR ÖNCEKİ GÜNDEN (devletin o gün toprağı yok)';else if(!window.__gzBos){let b=false;for(const x of ODAK_GEZINTI.liste().slice(0,6))if(await odakla(x.gi)){b=true;break;}if(!b)window.__gzBos=true;}}
    // Yukarıdaki jumpTo sitenin haberi olmadan kamerayı ülkeye açar; site ise öncekiyle aynı odaktaki maddede kamerayı oynatmaz
    // ("zaten oradayız"). Sıfırlanmazsa ilk kare ve aynı yerdeki ikinci madde dünya ölçeğinde çıkar (01.01.2027, Perpignan 1475).
    sonUcusKonumAnahtari=null;_otoSon=null;
    const once=harita.getCenter().toArray()+'';ODAK_GEZINTI.git(ODAK_GEZINTI.liste().find(x=>x.m===o.m)||o);`);
  const ifade = `(async()=>{const DEVLET=${JSON.stringify(DEVLET)};let topraksiz='';${git}await new Promise(r=>setTimeout(r,1500));
    for(let k=0;k<24&&(harita.isMoving()||!harita.areTilesLoaded());k++)await new Promise(r=>setTimeout(r,300));await new Promise(r=>setTimeout(r,900));
    // GÜN TAZELEME (02.01.2027): odak o gün kurulamayınca araç başka günlere uğrar ve kare o günün boyasında kalabiliyordu (Hanoi 1427): gün yeniden kurulur.
    if(topraksiz){const G=gunIdx(${JSON.stringify(m.t)});tarihAyarla(gunIdx('1700-01-01'));await new Promise(r=>setTimeout(r,3500));tarihAyarla(G);await new Promise(r=>setTimeout(r,2500));}
    // YASLAMA (31.12.2026): renkler belgeli sınır hattına oturana dek ekranda HAM gövde durur (sahte dilim, kama). Hesap 1,2 sn
    // boyunca boşta görülene kadar beklenir, en çok 90 sn; dolarsa kare HAM sayılır ve sınır biçimi bulgusuna dayanak olamaz.
    const surer=()=>(typeof _atlama!=='undefined'&&!!_atlama)||(typeof _dYaslaIsi!=='undefined'&&!!_dYaslaIsi);
    const yb=Date.now();let bos=Date.now();while(Date.now()-bos<1200&&Date.now()-yb<90000){await new Promise(r=>setTimeout(r,150));if(surer())bos=Date.now();}
    const ham=surer(),yas=' · '+(ham?'HAM (yaslama 90 sn içinde bitmedi)':'yaslandı '+Math.round((Date.now()-yb)/1000)+' sn');if(!ham)await new Promise(r=>setTimeout(r,700));
    // EL DEĞİŞTİRME SAHNESİ (01.01.2027): site önce eski sahibin rengini gösterir, iki kez yanıp söner. Bitmeden çekilen kare ESKİ sahibi gösteriyordu.
    if(typeof ANIM!=='undefined'&&ANIM&&typeof ANIM.bitince==='function')await Promise.race([new Promise(r=>{try{ANIM.bitince(r)}catch(e){r()}}),new Promise(r=>setTimeout(r,20000))]);await new Promise(r=>setTimeout(r,600));
    // ÖRTÜ (02.01.2027): ANIM.bitince, vuruşlar sürerken de dönebiliyor (faz tavanı 2,4 sn; Midilli 1462'de bitti 5,3 sn, son vuruş 7,2 sn).
    // Kalan zamanlayıcılar silinir, örtü kaldırılır: kare haritanın kendi çizimini gösterir.
    const ortuKaldir=()=>{try{ANT_FARK.zaman.forEach(clearTimeout);ANT_FARK.zaman=[];_antlasmaHal('yok')}catch(e){}for(const k of ['antlasma-fark-dolgu','antlasma-fark-cizgi','kardes-maske-dolgu','kardes-maske-cizgi'])if(harita.getLayer(k))harita.setLayoutProperty(k,'visibility','none')};/* kardes-maske: site, aynı gün BAŞKA maddenin değiştirdiği yeri eski renginde maskeler (Kars 1467'de Çaldıran); kare haritanın kendisini göstersin diye gizli */
    ortuKaldir();await new Promise(r=>setTimeout(r,500));
    let bosta=false;for(let k=0;k<3&&!bosta;k++){bosta=await new Promise(r=>{let b=false;const t=setTimeout(()=>{if(!b){b=true;r(false)}},15000);harita.once('idle',()=>{if(!b){b=true;clearTimeout(t);r(true)}});harita.triggerRepaint();});}
    let durdu=false;{const yer=()=>{const c=harita.getCenter();return c.lng.toFixed(4)+','+c.lat.toFixed(4)+','+harita.getZoom().toFixed(3)};for(let k=0;k<10&&!durdu;k++){const y=yer();await new Promise(r=>setTimeout(r,1200));durdu=y===yer()&&!harita.isMoving()&&harita.areTilesLoaded();}}
    if(bosta){await new Promise(r=>setTimeout(r,400));await new Promise(r=>{const t=setTimeout(r,8000);harita.once('idle',()=>{clearTimeout(t);r()});harita.triggerRepaint();});}
    ortuKaldir();await new Promise(r=>setTimeout(r,500));
    document.getElementById('gz-yazi').textContent=(ham?'HAM · ':'')+${JSON.stringify(m.k + " · " + m.b.slice(0, 90))};
    const q=harita.getCenter();return q.lng.toFixed(2)+','+q.lat.toFixed(2)+' z'+harita.getZoom().toFixed(1)+(DEVLET==='osmanli'?(once===harita.getCenter().toArray()+''?' KAMERA OYNAMADI':''):topraksiz)+yas+(durdu?'':' · KAMERA SURUYOR')+(bosta?'':' · BOYA BEKLIYOR (cizim 45 sn icinde bitmedi)');})()`;
  // Yeni Chrome'un ilk karesi açılıştaki boyayla çıkıyordu (30.12.2026): madde bir kez kurulur, başka güne gidilip geri dönülür.
  if (i % TAZELE === 0) { await js(ifade); await js("(async()=>{tarihAyarla(gunIdx('1700-01-01'));await new Promise(r=>setTimeout(r,3500));return 1})()"); }
  const z = await js(ifade);
  // Yayında olmayan madde için kare çekilmez; listede "KARE YOK" diye kalır (bakılmadı sayılır, yeni yayından sonra çekilir).
  if (z === "MADDE YOK") { satir.push(`— | ${m.k} | MADDE YOK (yayında değil, kare çekilmedi) | ${m.b} | `); writeFileSync(join(cikti, "liste.txt"), satir.join("\n") + "\n"); continue; }
  // Madde bulunamazsa ekranda önceki karenin başlığı kalır: resim yanlış maddeye ait sanılmasın.
  if (!/^-?\d/.test(z || "")) await js(`document.getElementById('gz-yazi').textContent=${JSON.stringify(m.k + " · " + z + " (görüntü bu maddeye ait DEĞİL)")}`);
  const g = await c("Page.captureScreenshot", { format: "jpeg", quality: 70, clip: { x: 0, y: 0, width: 780, height: 760, scale: 0.8 } });
  const ad = String(i + 1).padStart(3, "0") + ".jpg";
  if (g?.data) writeFileSync(join(cikti, ad), Buffer.from(g.data, "base64"));
  satir.push(`${ad} | ${m.k} | ${z} | ${m.b} | ${m.d.slice(0, 260)}`);
  writeFileSync(join(cikti, "liste.txt"), satir.join("\n") + "\n");   // koşu yarıda kalırsa da liste resimlerle uyumlu
} }
console.log("tamam", satir.length, "→", cikti);
await bitir(0);
