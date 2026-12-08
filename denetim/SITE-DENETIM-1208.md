# SITE DENETİMİ — 8 Aralık 2026 (LAB)

Emre'nin isteği (08.12 21:28): arayüz, yazılım, kaynak ve materyal yönünden siteyi denetleyen bir
yapı kurmak. Bu rapor yalnız bulguları yazar, hiçbir şeyi düzeltmez.
Dal: `worktree-lab-site-denetim-1208`, `main`e gitmez. Taban: `origin/main` (08.12 akşamı).
Makine: LAB. Ayrıntılar `denetim/SITE-DENETIM-1208/` klasöründe: `arayuz.md`, `materyal.md`,
`*.json`.

## Yeniden koşturma (token harcamaz)

| Başlık | Komut | Süre | Çıktı |
|---|---|---|---|
| Yazılım | `py arac/site_denetim_yazilim.py` | ~1 dk | `yazilim.json` · çıkış 1 = eksik dosya ya da sözdizimi hatası |
| Kaynak + materyal | `py arac/site_denetim_materyal.py` | ~3,5 dk | `materyal.md`, `materyal.json` |
| Arayüz (yayın) | `node arac/site_denetim_arayuz.mjs` | ~7 dk | `arayuz.json` (headless Chrome, kurulum yok) |

## Öncelik sırası (etki ↓, maliyet ↑)

| # | Bulgu | Ölçüm | Etki | Maliyet | Başlık |
|---|---|---|---|---|---|
| 1 | Bozuk iç başvurular | `ekokuma.olay` kronolojide karşılıksız: 30. `gorsel_madde.olay` karşılıksız: 2 (Preveze, Viyana 1529). Mükerrer kimlik: ekokuma 1 (`kimdir-kuyucu-murad-pasa`). padisahlar `murad2`/`mehmed2`/`mustafa1` ikişer kez geçiyor; çift saltanat olabilir, doğrulanmadı | orta | **küçük** | kaynak |
| 2 | Çeviri sızıntısı | `?dil=en` görünür metinde Türkçe harfli 554 düğüm, `?dil=ar` 148. Çoğu yer adı. Gerçek sızıntı: "Katılım:" etiketi ve "29 Mayıs 1453" tarih biçimi | orta | **küçük** | arayüz |
| 3 | Her açılışta konsol hatası | Her profilde 9-10 `console.error(Error)`. 30 Kasım'dan beri açık (`reading 'points'`, kaynak osmanli/vassal/himaye) | orta | küçük-orta (sebep bilinmiyor) | yazılım |
| 4 | Padişah kartında kaynak boş | `fetret` ve `hilafet` (2/41); portre dosyaları da yok | orta | küçük | kaynak |
| 5 | Ağır ilk yükleme, telefonda da | ~20 MiB, ~400-470 istek; load 6-14 sn (LAB hattı). `index.html`'in bağladığı yerel dosyalar 42,9 MiB ham, 10,9 MiB gzip; bunun 10,2 MiB'ı veri. En büyükleri `paket_05` 1,6 MiB, `devlet_harita_ust` 1,5 MiB | **yüksek** | orta-büyük (döneme göre geç yükleme) | yazılım |
| 6 | Künye kronolojisinde kaynak zayıf | 13.443 madde: kaynak boş 1.888 (%14), yalnız Vikipedi 1.147, güvensiz damga 1.458 (Vikipedi 934, popüler tarih 237, worldhistory 125). Örnek: `bizans#0…`, `pskov#*`, `tver#1` | **yüksek** | büyük | kaynak |
| 7 | Roma/Bizans ailesi Osmanlı'nın çok altında | Osmanlı ölçütü: 1.644 madde, 144 kişi kartı, 151 savaş künyesi. Bizans: 400 madde (%24), kişi kartı 1, savaş künyesi 11. Roma İmp. 235 · Roma Cumh. 84 · Batı Roma 83 · Atina Duk. 36 · Latin 30 · Trabzon 25 · İznik 20 · Epir 19 · Mora 10. Bunlarda kişi kartı ve savaş künyesi yok denecek kadar az. **Roma programının envanteri: `materyal.md` §3** | **yüksek** | büyük (planda) | materyal |
| 8 | Öteki devletler de ince | Kronolojisi en çok olan 40 devletin 25'i Osmanlı'nın %10'undan az. Hükümdar maddesi olup kişi kartı olmayan devlet: 1.023. Savaş maddesi olup savaş kartı olmayan: 1.029 (kaba). Osmanlı'nın 541 savaş maddesinden 282'sinde ±20 gün içinde savaş kartı yok (kaba) | yüksek | büyük | materyal |
| 9 | Beyansız yıl-hassasiyetli tarih | Kronolojide beyansız `YYYY-01-01` 2.667 / 18.881. Ayın 1'ine düşen `YYYY-MM` 1 (`m-008594`) | orta | büyük (teyit kampanyası) | kaynak |
| 10 | Devlet künyesinde kaynak | Yalnız Vikipedi 17 (`transdinyester`, `roma-cumhuriyeti-1849`…). "bulunamadı" damgası 210. Sınıflanamayan 246 | orta | orta | kaynak |
| 11 | Dosya kronolojisi görece temiz | 18.881 madde: boş 1, yalnız Vikipedi 30 (`OLAYLAR_EK16`), güvensiz 60 (EL-KITABI 34). Sınıflanamayan 2.343; `kaynak_guven.py` tablosu bunları tanımıyor | düşük-orta | orta | kaynak |
| 12 | Cross-site script `document.write` ile yükleniyor | Chrome, jsdelivr'den gelen `polygon-clipping` için parser-blocking uyarısı veriyor | düşük-orta | küçük | yazılım |
| 13 | Kod hijyeni | js 32.013 satır, bunun 21.489'u `app.js`. `console.log` 36 (29'u app.js'te). `innerHTML` ataması 85; `gelistirici.js`'teki 7'si GitHub Issues metni işliyor, 30 Kasım ② madde 2 ile birlikte bakılmalı. `eval` ve `debugger` 0 | düşük-orta | orta | yazılım |
| 14 | Damgasız dosya | `forum/ayar.js` `?v=` damgası taşımıyor; sw.js eski sürümü önbellekte tutabilir | düşük | küçük | yazılım |
| 15 | Belge çelişkisi | CLAUDE.md MapLibre 4.7.1 diyor, site 5.24.0 yüklüyor | düşük | küçük | belge |

## Temiz çıkanlar
- 404 ya da başarısız istek 0, yakalanmamış istisna 0.
- Telefonda yatay taşma yok. `alt`'sız resim 0.
- js sözdizimi hatası 0. `index.html`'in bağladığı ama diskte olmayan dosya 0. Yetim js/css 0 (21.507 statik sayfa dahil tarandı).
- Görsellerde lisans ve kaynak URL eksiği 0/63. Yerel görsel yolları 52/52 diskte.
- Kişi, savaş ve ek okuma kayıtlarında kırık devlet/kişi kimliği 0.

## Ölçülemeyen
- Arayüz akışları ölçülmedi: kronoloji → harita odağı, arama, kartlar, oynatma. Claude in Chrome
  bağlı değildi; headless betik yalnız yükleme ve statik ölçüm yapıyor.
- Erişilebilirlik ve dokunma hedefi sayıları kaba (gizli öğeler ve harita işaretleri dahil).
  Karar için kullanılmamalı. Gerçek telefonla ve yavaş ağla ölçülmedi.
- Ek okuma ve görsel için devlet başına dağılım çıkarılamadı (devlet alanı yok).
- Savaş eşlemesi ad değil tarih yakınlığıyla yapıldı.
- Lisans değerlerinin doğruluğu ölçülmedi. 11 uzak görsel URL'si sınanmadı (ağ yok).
- `denetle.py` koşturulmadı: veri değişmedi; üretilmiş dosyalar worktree'de yok.

## Önerim
Önce 1-4 (küçük maliyet, birkaç saatlik iş). 5 için döneme göre geç yükleme tasarımı ayrı bir iş
olarak açılsın. 6-7 Roma programına girdi: Bizans künye kronolojisindeki boş kaynaklar (`bizans#*`)
R3/R4 ile birlikte kapanabilir. Denetim haftada bir üç betikle yeniden koşturulup sayılar
karşılaştırılabilir.
