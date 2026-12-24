// Gizli ek okuma kartlarini efsane/soylenti adayi diye siniflar.
// Kullanim: node siniflandir.js <cikti.jsonl>   (ozet stderr'e)
const fs = require('fs'), path = require('path');
const dir = 'data'; const all = [];
for (const f of fs.readdirSync(dir).filter(x => /^ekokuma.*\.js$/.test(x))) {
  const w = {};
  try { new Function('window', fs.readFileSync(path.join(dir, f), 'utf8'))(w); } catch (e) { continue; }
  for (const k in w) {
    const v = w[k];
    if (Array.isArray(v)) all.push(...v.filter(x => x && typeof x === 'object' && 'yayin_adayi' in x).map(x => Object.assign({}, x, { _dosya: f })));
  }
}
const gizli = all.filter(x => !x.yayin_adayi);
const RE_TEYITSIZ = /vikipedi|wikipedia|forum|blog|reddit|ekşi|quora|teyitsiz|teyit edilemedi|teyit yok|askhistorians|historum/i;
const RE_EFSANE = /efsane|söylenti|rivayet|menkıbe|halk inan|şehir efsane|yanlış bilin|yaygın yanlış|uydurma|asılsız|kanıtlanamad|belgelenemi|kaynaksız/i;
const out = [];
const say = { toplam: all.length, gizli: gizli.length, teyitsiz: 0, efsaneKelime: 0, ikisi: 0 };
const kes = {}, tur = {};
for (const k of gizli) {
  const kay = typeof k.kaynak === 'string' ? k.kaynak : JSON.stringify(k.kaynak || '');
  const m = [k.ic_not, kay, k.metin, k.baslik].filter(Boolean).join(' ');
  const t = RE_TEYITSIZ.test(k.ic_not || '') || RE_TEYITSIZ.test(kay);
  const e = RE_EFSANE.test(m);
  kes[k.kesinlik || '-'] = (kes[k.kesinlik || '-'] || 0) + 1;
  tur[k.tur || '-'] = (tur[k.tur || '-'] || 0) + 1;
  if (t) say.teyitsiz++; if (e) say.efsaneKelime++; if (t && e) say.ikisi++;
  if (t || e || k.kesinlik === 'iddia' || k.kesinlik === 'rivayet')
    out.push({ id: k.id, dosya: k._dosya, tur: k.tur, baslik: (k.baslik || k.soru || '').slice(0, 90), kesinlik: k.kesinlik || '', olay: (k.olay || []).join(';').slice(0, 80), teyitsiz: t, efsaneKelime: e });
}
say.kesinlik = kes; say.tur = tur; say.aday = out.length;
console.error(JSON.stringify(say));
fs.writeFileSync(process.argv[2], out.map(o => JSON.stringify(o)).join('\n') + '\n');
