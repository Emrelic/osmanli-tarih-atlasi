// arac/savas_kart_birlestir.js — savaş kartı dalga parçalarını tek data dosyasına birleştirir ve sınar (modelsiz).
// Kullanım: node arac/savas_kart_birlestir.js <ad> <parca1.js> <parca2.js> ...
//   <ad> = d1 → data/ekokuma_savas_d1_1214.js, window.EKOKUMA_SAVAS_D1_1214
// Parça dosyaları window.<ANY> = [ ... ] atar. Çıktı kartları JSON olarak yazılır (yorumlar düşer).
const fs = require('fs'), path = require('path');
const [, , ad, ...parcalar] = process.argv;
const kok = path.resolve(__dirname, '..');
const dosya = path.join(kok, 'data', 'ekokuma_savas_' + ad + '_1214.js');
const ns = 'EKOKUMA_SAVAS_' + ad.toUpperCase() + '_1214';
const tum = [];
for (const p of parcalar) {
  global.window = {};
  delete require.cache[require.resolve(path.resolve(p))];
  require(path.resolve(p));
  for (const k of Object.keys(window)) tum.push(...window[k]);
}
const ids = new Set(), hata = [];
for (const c of tum) {
  if (ids.has(c.id)) hata.push('çift id ' + c.id);
  ids.add(c.id);
  if (c.yayin_adayi !== false) hata.push(c.id + ': yayin_adayi false değil');
  if (!c.olay || !c.olay.length) hata.push(c.id + ': olay yok');
  if (!c.kesinlik || !c.kaynak) hata.push(c.id + ': kesinlik/kaynak yok');
  if ((c.metin || '').length > 1500) hata.push(c.id + ': metin ' + c.metin.length + ' > 1500');
  if (!Array.isArray(c.zincir)) c.zincir = [];
}
const baslik = '// ============================================================================\n' +
  '// EK OKUMA — SAVAŞ KARTLARI ' + ad.toUpperCase() + ' (14 Aralık 2026) — ' + tum.length + ' kart, savas-hikayesi\n' +
  '// AD ALANI: yalnız window.' + ns + '. index.html / js/app.js\'e DOKUNULMADI; yükleyici satırı KASA\'ya borçtur.\n' +
  '// Hepsi yayin_adayi:false (canlıda gizli). Kaynak durumu ve çelişkiler her kartın ic_not alanında, CELISKI-DEFTERI.md\'de.\n' +
  '// ============================================================================\n\n';
fs.writeFileSync(dosya, baslik + 'window.' + ns + ' = [\n' + tum.map(c => JSON.stringify(c, null, 1)).join(',\n') + '\n];\n');
console.log(dosya, tum.length, 'kart', hata.length ? 'HATA: ' + hata.join('; ') : 'temiz');
