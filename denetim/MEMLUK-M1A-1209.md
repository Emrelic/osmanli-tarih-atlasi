# MEMLUK M1a — devlet etiketi (9 Aralik 2026)

Taban: `origin/memluk-envanter-1209`. Dosya: `data/kronoloji_memluk.js`. Yalniz etiket eklendi
(`kimlik:"..."`den hemen sonra); `t`, `d`, `kaynak` ve baska alan degismedi. Betik scratchpad'de
(`m1a.py`, satir bazli, her satirda assert: etiket cikarilinca eski satir birebir donuyor).

## Sonuc (node + vm ile yuklendi)
- Madde sayisi 155 -> 155 (degismedi). `devlet:"memluk"` tasiyan: **155/155**.
- Etiketlenmeyen: **0**. (Abbasi Kahire halifeligi 1261-06-09 de `memluk`; `abbasi` kunyesi t=1258-02-10
  oldugu icin `devletler`e abbasi YAZILMADI — kunye asimi olurdu.)
- `devletler` (ikincil, yalniz maddenin kendi icerigi acikca o tarafi gosteriyorsa) **35** maddede, hep `memluk` ilk.

## Devlet dagilimi (devletler)
| devletler | madde |
|---|---|
| memluk (yalniz) | 120 |
| memluk+osmanli | 12 (1416, 1453, 1485, 1488, 1491, 1514, 1516-17 Mercidabik/Halep/Sam/Ridaniye/Kahire) |
| memluk+kibris-krallik | 7 (1271, 1365, 1370, 1424, 1425, 1426, 1460) |
| memluk+ilhanli | 4 (1281, 1299, 1303, 1313) |
| memluk+venedik | 3 (1345, 1400, 1490) |
| memluk+portekiz | 3 (1498, 1502, 1509) |
| memluk+timurlu | 2 (1400-10, 1401) |
| memluk+osmanli+dulkadir | 2 (1484, 1515) |
| memluk+dulkadir | 1 (1480) |
| memluk+karaman | 1 (1420) |

Kimlikler `data/devletler.js`te dogrulandi: venedik, karaman (1256-1483), dulkadir (tabi: memluk 1337-1515), kibris-krallik
(1192-1489), ilhanli (1256-1353), timurlu (1370-1507), portekiz; `osmanli` `ust:` alaninda kullanilan gercek kimlik.
Yazilmayanlar (kasitli, emin degil / kimlik yok): Akka 1291 Haclilar (id yok), 1386 Ceneviz (id yok), 1314 Altin Orda
(ayri dogrulama yapilmadi), 1490 Kibris haraci icin kibris-krallik (kunye t=1489-02-26 oncesi bitti; venedik yazildi).
BOYALAR taramasi (renkler.py) yapilmadi; `devlet:` alani kunye kimligidir, boya anahtari dogrulamasi `denetle`de.

## Olcumler (yazma yok)
- `01-01` hassasiyetli madde: **80/155** (yil hassasiyeti, teyit kampanyasi M1d).
- 1300-1350 araligi: **26 madde** (12'si `01-01`); 25 yillik: 1300:14 · 1325:10 · 1350:10 (envanterin "memluk id'siyle 0" bosluğu
  etiketle kapandi). Gun hassasiyetli 1300-1350: 14. Hala seyrek: 1250-1275 (7), 1450-1475 (6).
- Not: Degismez 2 / denetle olculmedi (kosturulmadi).
