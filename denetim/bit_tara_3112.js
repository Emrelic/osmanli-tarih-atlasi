// bit: tasiyan (>= 1281) yerlesimleri tarar; her birinin topragini hangi komsunun yuttugunu yazar.
// kullanim: node denetim/bit_tara_3112.js [depo koku] > denetim/BIT-1281-3112.tsv   (yalniz okur)
const fs = require('fs'), vm = require('vm'), D = (process.argv[2] || '.') + '/data/';
const L = [];
for (const f of fs.readdirSync(D).filter(f => /^yerlesimler.*\.js$/.test(f))) {
  const c = { window: {}, console: { log() {} } }; vm.createContext(c);
  vm.runInContext(fs.readFileSync(D + f, 'utf8'), c);
  for (const k in c.window) if (Array.isArray(c.window[k])) for (const y of c.window[k]) if (y && y.ad && y.lat !== undefined) L.push([f, y]);
}
const km = (a, b) => { const r = Math.PI / 180, h = Math.sin((b.lat - a.lat) * r / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin((b.lon - a.lon) * r / 2) ** 2; return 12742 * Math.asin(Math.sqrt(h)); };
const mo = x => x && x[0] === '-';
const canli = (y, g) => (!y.kur || mo(y.kur) || y.kur <= g) && (!y.bit || (!mo(y.bit) && y.bit > g));
const sahip = (y, g) => { for (const [k, ad] of [['d', 'osmanli'], ['v', 'osmanli-tabi'], ['s', 0]]) for (const p of y[k] || []) if ((mo(p.f) || p.f <= g) && !mo(p.t) && p.t > g) return ad || p.d; };
// ELLE SINIF: adi bugun yasayan yerlesimle eslesenler (kaynak: kayitlarin `not` modern adi + GeoNames tanigi; genel bilgiyle ayrildi, tek tek kaynakla sinanmadi)
const YASAR = new Set(('Giza|Apameia (Kibotos) (Dinar)|Malazgirt (Manzikert)|Artaksata (Artashat)|Arpad (Tall Rif‘at)|Ergani|Pozantı|Oderzo|Cerami|Cassel|Solin|Uclés|Enns|Numantia (Soria)|Saguntum (Sagunto)|Ilipa (Alcalá del Río)|Sentinum (Sassoferrato)|Volsinii (Orvieto)|Alalia (Aléria)|Catalaunum (Châlons) (Châlons-en-Champagne)|Aigion|Kalavryta|Geraki|Auch|Niebla|Chiusi|Biograd|Andravida|Besalu|Mtsketa (Mtskheta)|Mecklenburg|Salzwedel|Wartburg|Braunschweig|Selsey Bill|Forfar|Saint-Maurice d\'Agaune|Tolbiacum (Zülpich)|Tinchebrai (Tinchebray)|Hexham|Aventicum|Xanten|Celje|Delphi|Marathon|Carnuntum|Rey|Fîrûzkûh|Celûlâ (Jalula)|Ebher (Abhar)|Hatra (Al Ḩaḑar)|Brahmapura|Nagahrada|Talakad|Vengi|Baijnath|Halebidu|Manyakheta|Vikramapura|Uç|Îc|Fûmen|Mokro|Scone|Nevers|Bovianum|Canossa|Potentia|Pontida|Birsay|Vahga|Zûcible|Longcheng (Chaoyang)|Daha (Kediri)|Tholing (Toding)|Valabhi|Khajuraho|Mahoba|Tokmok|Vercelli|Bodonitsa (Mendhenítsa)|Salona (Ámfissa)|Chalandritsa|Castelló d\'Empúries|' +
  'Selevkeia (Samandağ)|Sirmium (Sremska Mitrovica)|Ateste|Falerii Veteres (Civita Castellana)|Caere (Cerveteri)|Megalopolis|Sparta|Marib|Şeyzer|Kapsama 357 · Derge (Gönçen)').split('|'));
const DUZELDI = new Set("Mokro|Malazgirt (Manzikert)|Andravida|Geraki|Chalandritsa|Salona (Ámfissa)|Bodonitsa (Mendhenítsa)|Celje|Salzwedel|Wartburg|Xanten|Vercelli|Volsinii (Orvieto)|Sentinum (Sassoferrato)|Auch|Catalaunum (Châlons) (Châlons-en-Champagne)|Castelló d'Empúries|Aventicum|Carnuntum|Braunschweig".split('|'));
const tara = (cikar) => {
  const cn = L.filter(([f, y]) => !/odak_yedek/.test(f)), R = [];
  for (const [f, y] of L.filter(cikar)) {
    const g0 = y.bit <= '1281-01-01' || !y.bit ? '1281-01-02' : y.bit;
    const c = cn.filter(([ff, q]) => q !== y && Math.abs(q.lat - y.lat) < 12).map(([ff, q]) => [km(y, q), q]).sort((a, b) => a[0] - b[0]);
    const gg = [g0, ...['1300-01-01', '1400-01-01', '1500-01-01', '1600-01-01', '1700-01-01', '1800-01-01', '1900-01-01'].filter(x => x > g0)];
    let ilk; const z = gg.map(g => { const h = c.find(([d, q]) => canli(q, g) && sahip(q, g)); ilk = ilk || h; return g.slice(0, 4) + ':' + (h ? sahip(h[1], g) : '-'); });
    const sinif = DUZELDI.has(y.ad) ? 'YAŞAYAN-DÜZELTİLDİ' : /odak_yedek/.test(f) ? 'ODAK-YEDEĞİ (petek üretmez)' : y.ad === 'Ani' ? 'terk/harabe' : YASAR.has(y.ad) ? 'YAŞAYAN-BEKLİYOR' : y.tur === 'bolge' ? 'bölge kaydı' : 'terk/harabe';
    R.push([y.ad, f, y.tur || '', y.bit || 'düzeltildi', sinif, y.lat, y.lon, ilk ? ilk[1].ad : '', ilk ? ilk[0].toFixed(1) : '', ilk ? sahip(ilk[1], g0) : '', z.join(' ')]);
  }
  return R;
};
const R = tara(([f, y]) => (y.bit && !mo(y.bit) && y.bit >= '1281-01-01') || (DUZELDI.has(y.ad) && !/odak_yedek/.test(f)));
R.sort((a, b) => a[4].localeCompare(b[4], 'tr') || a[1].localeCompare(b[1]) || a[0].localeCompare(b[0], 'tr'));
console.log(['ad', 'dosya', 'tur', 'bit', 'sinif', 'lat', 'lon', 'yutan_komsu', 'km', 'komsu_sahibi', 'komsu_sahipleri'].join('\t'));
for (const r of R) console.log(r.join('\t'));
const n = {}; for (const r of R) n[r[4]] = (n[r[4]] || 0) + 1; console.error(R.length, n);
