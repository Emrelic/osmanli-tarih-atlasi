// GitHub Pages'e benzeyen yerel sunucu: metin dosyaları gzip'li, max-age=600, ETag.
// Kullanım: node sunucu.mjs <kök dizin> <port>
// GET /__sayac → o ana dek gönderilen gövde baytı ve dosya listesi (JSON); /__sifirla sayacı sıfırlar.
import { createServer } from "node:http";
import { readFileSync, statSync } from "node:fs";
import { join, normalize, extname } from "node:path";
import { gzipSync } from "node:zlib";
import { createHash } from "node:crypto";
const kok = process.argv[2], port = +process.argv[3];
const TUR = { ".html": "text/html; charset=utf-8", ".js": "application/javascript; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".webmanifest": "application/manifest+json" };
const GZ = new Set([".html", ".js", ".css", ".json", ".svg", ".webmanifest"]);
const bellek = new Map();
let sayac = [];
createServer((i, c) => {
  const u = new URL(i.url, "http://x");
  if (u.pathname === "/__sayac") { c.end(JSON.stringify({ bayt: sayac.reduce((a, x) => a + x[1], 0), istek: sayac.length, liste: sayac })); return; }
  if (u.pathname === "/__sifirla") { sayac = []; c.end("ok"); return; }
  let yol = normalize(decodeURIComponent(u.pathname)); if (yol.endsWith("/")) yol += "index.html";
  const tam = join(kok, yol);
  try {
    const st = statSync(tam), k = tam + st.mtimeMs;
    if (!bellek.has(k)) {
      const ham = readFileSync(tam), gz = GZ.has(extname(tam));
      bellek.set(k, { b: gz ? gzipSync(ham, { level: 6 }) : ham, gz, e: '"' + createHash("sha1").update(ham).digest("hex") + '"' });
    }
    const k2 = bellek.get(k), bas = { "content-type": TUR[extname(tam)] || "application/octet-stream", "cache-control": "max-age=600", etag: k2.e };
    if (i.headers["if-none-match"] === k2.e) { c.writeHead(304, bas); c.end(); return; }
    if (k2.gz) bas["content-encoding"] = "gzip";
    bas["content-length"] = k2.b.length;
    sayac.push([u.pathname + u.search, k2.b.length]);
    c.writeHead(200, bas); c.end(k2.b);
  } catch { sayac.push([u.pathname + " 404", 0]); c.writeHead(404); c.end("yok"); }
}).listen(port, "127.0.0.1", () => console.log("hazır", port));
