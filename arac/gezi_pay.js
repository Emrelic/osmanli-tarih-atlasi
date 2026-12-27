// GEZİ PAYI — hangi bölge hangi bilgisayarın, hangi devlet hangi zaman diliminde (Emre, 28 Aralık 2026:
// "Bölgeyle paylaşsınlar"; İran HAVVA'ya geçti). Tek yer burasıdır: gezi_sira.js ve gezi_devlet.js buradan okur.
const BOLGE = {
  HAVVA: ["iran", "balkanlar", "orta-avrupa", "dogu-avrupa", "bati-avrupa", "kuzey-avrupa"],
  EMRELIC: ["anadolu", "kafkasya", "mezopotamya", "suriye-filistin", "arabistan"],
  UMIT: ["misir-sudan", "kuzey-afrika", "dogu-afrika", "bati-afrika", "orta-afrika", "guney-afrika", "sahra"],
  KASA: ["dogu-asya", "guneydogu-asya", "okyanusya"],
  LAB: ["kuzey-amerika", "orta-amerika", "orta-amerika-karayip", "guney-amerika", "italya", "iberya"],
  MAC: ["guney-asya", "orta-asya", "sibirya-bozkir"],
};
// Osmanlı bölgeyle değil madde madde gezilir (gezi_madde.js); tek gezgini MAC'tir.
const OZEL = { osmanli: "MAC" };
const DILIM = { 1: "1281-1501", 2: "1501-1736", 3: "1736-1925", 4: "1925-bugün", 5: "1281 öncesi" };

function makine(d) { return OZEL[d.id] || Object.keys(BOLGE).find(k => BOLGE[k].includes(d.bolge)) || null; }
// Makine bölgelerini yazıldığı sırayla gezer: HAVVA önce İran'ı bitirir, sonra Balkanlar'a geçer.
function bolgeSira(d) { const k = makine(d), i = k ? BOLGE[k].indexOf(d.bolge) : -1; return i < 0 ? 99 : i; }
const yil = t => { const m = /^(-?\d+)/.exec(t || ""); return m ? +m[1] : null; };
// Devlet BİR dilimde gezilir: 1281'den sonra ilk görüldüğü dilim. Uzun ömürlü devlet o dilimden bugüne izlenir.
function dilim(d) {
  const f = yil(d.f) ?? -9999, t = yil(d.t) ?? 2000;
  return t < 1281 ? 5 : f < 1501 ? 1 : f < 1736 ? 2 : f < 1925 ? 3 : 4;
}
module.exports = { BOLGE, OZEL, DILIM, makine, bolgeSira, dilim };
