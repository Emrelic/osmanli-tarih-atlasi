// HTTP/2 + gzip statik sunucu (GitHub Pages benzeri). Kullanim: node sunucu.js <kok> <port>
const http2 = require('http2'), fs = require('fs'), path = require('path'), zlib = require('zlib');
const kok = path.resolve(process.argv[2]), port = +process.argv[3];
const TUR = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp',
  '.webmanifest': 'application/manifest+json', '.woff2': 'font/woff2' };
const onbellek = new Map();
http2.createSecureServer({ key: fs.readFileSync(path.join(__dirname, 'key.pem')), cert: fs.readFileSync(path.join(__dirname, 'cert.pem')), allowHTTP1: true }, (req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]);
  if (p.endsWith('/')) p += 'index.html';
  const f = path.join(kok, p);
  if (!f.startsWith(kok)) { res.writeHead(403); return res.end(); }
  let st; try { st = fs.statSync(f); } catch (e) { res.writeHead(404); return res.end(); }
  const anahtar = f + ':' + st.mtimeMs;
  let k = onbellek.get(anahtar);
  if (!k) {
    const ham = fs.readFileSync(f), tur = TUR[path.extname(f)] || 'application/octet-stream';
    const sik = /text|javascript|json|svg|manifest/.test(tur);
    k = { govde: sik ? zlib.gzipSync(ham, { level: 6 }) : ham, tur, sik };
    onbellek.set(anahtar, k);
  }
  const bas = { 'content-type': k.tur, 'content-length': k.govde.length, 'cache-control': 'max-age=600' };
  if (k.sik) bas['content-encoding'] = 'gzip';
  res.writeHead(200, bas); res.end(k.govde);
}).listen(port, () => console.log('sunucu', kok, port));
