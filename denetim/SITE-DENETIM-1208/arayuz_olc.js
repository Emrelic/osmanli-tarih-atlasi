// Sayfa icinde (javascript_tool) kosturulur; JSON dondurur. Masaustu ve 390x844'te ayri kos.
(() => {
  const q = s => [...document.querySelectorAll(s)];
  const vis = e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
  const nav = performance.getEntriesByType('navigation')[0] || {};
  const res = performance.getEntriesByType('resource');
  const top10 = res.slice().sort((a, b) => b.transferSize - a.transferSize).slice(0, 10).map(r => [r.name, r.transferSize]);
  const small = q('button,a,[role=button],input,select').filter(vis).filter(e => { const r = e.getBoundingClientRect(); return r.width < 32 || r.height < 32; });
  const tiny = q('body *').filter(e => [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()) && vis(e) && parseFloat(getComputedStyle(e).fontSize) < 12);
  const host = new Set(q('a[href^=http]').map(a => { try { return new URL(a.href).hostname; } catch (e) { return '?'; } }));
  return {
    yukleme_ms: nav.loadEventEnd, istek: res.length + 1, bayt: res.reduce((s, r) => s + r.transferSize, 0), top10,
    yatay_tasma: document.documentElement.scrollWidth > innerWidth, sw: document.documentElement.scrollWidth, iw: innerWidth,
    kucuk_hedef: small.length, kucuk_hedef_ornek: small.slice(0, 10).map(e => e.outerHTML.slice(0, 80)),
    kucuk_yazi: tiny.length,
    img_altsiz: q('img:not([alt])').length,
    etiketsiz: q('button,input,select').filter(e => !(e.getAttribute('aria-label') || e.title || e.textContent.trim() || (e.labels && e.labels.length))).length,
    lang: document.documentElement.lang, dis_alanlar: [...host].slice(0, 30)
  };
})()
