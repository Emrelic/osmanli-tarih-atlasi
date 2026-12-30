# «İşgal altında» lejantı (not #658) — sebep ve yama önerisi (30.12.2026, `js/` değiştirilmedi)

## Sebep
- `js/app.js` `isgalGuncelle(t)` o gün yürürlükteki **bütün dünya** `ISGALLER` kayıtlarını `isgalLejanti(fs)`ye verir; görünen alana bakılmaz. Lejant her işgalciye bir satır basar.
- Veri hatası değil (ölçüm: `data/devirler.js` / `paket_05.js`, 433 kayıt): 1919-01-05 → 80 kayıt / 16 işgalci · 1920-08-10 → 73 / 13 · 1921-07-01 → 72 / 14. Kayıtların tek tek doğruluğu sınanmadı.
- İkinci kusur: `arac/uret_devirler.py` `ISGALCI_AD["avusturya"] = "Avusturya-Macaristan"` tarihten bağımsız; 1789-07-14'te hem «Avusturya-Macaristan» hem Habsburg satırı çıkıyor.
- `.devir-lejant` `pointer-events:none` olduğu için salt kaydırmalı kutu çalışmaz.

## Yama önerisi (`js/app.js`; tarayıcıda denenmedi)
```js
var _isgalSon = [];
function _kutu(f) {                       // [bati, guney, dogu, kuzey], bir kez hesaplanır
  var ig = f.ig;
  if (ig.kutu) return ig.kutu;
  var k = [180, 90, -180, -90];
  ig.parca.forEach(function (p) { p[0].forEach(function (c) {
    k[0] = Math.min(k[0], c[0]); k[1] = Math.min(k[1], c[1]);
    k[2] = Math.max(k[2], c[0]); k[3] = Math.max(k[3], c[1]);
  }); });
  return (ig.kutu = k);
}
function _gorunur(k, b) {
  if (k[3] < b.getSouth() || k[1] > b.getNorth()) return false;
  return [-360, 0, 360].some(function (d) { return k[2] + d >= b.getWest() && k[0] + d <= b.getEast(); });
}
```
- `isgalGuncelle`: feature nesnesine `ig: ig` ekle (kaynağa verirken `properties`/`geometry` aynı kalır), `_isgalSon = fs;`.
- İşgalci adı: `ig.id === "avusturya" ? devletAdi(ig.id, t) : (mevcut ifade)`; kalıcı çözüm üreticide (`ISGALCI_AD`ten `avusturya`yı çıkarmak, sonraki koşuda).
- `isgalLejanti`: `var b = harita.getBounds(); fs = fs.filter(function (f) { return _gorunur(_kutu(f), b); });` (tekrar ayıklama bundan sonra). En çok 6 satır + «+N devlet daha».
- `harita.on("moveend", function () { isgalLejanti(_isgalSon); });`

Sınır: çok parçalı büyük kayıtta kutu, parçalar arasındaki boşluğu da «görünür» sayar; yetmezse kutu parça başına tutulur.
