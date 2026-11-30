# Ⓑ DOLGU YAYIN HAZIRLIĞI — 30 Kasım 2026 (dal `dolgu-yayin-1130`)

Hazırlık dalıdır: `main`e itilmedi, `push_kapisi` / `paketle` / `surum_damgala` / tam `denetle`
koşturulmadı. Karar Emre'de. Ölçümler HAVVA'da, bu dalın worktree'sinde (taban origin/main f3cddadc5).

## Ne yapıldı
- **Girdi:** `C:\atlas-olcum-1128\data\dolgu.js` (178.814.089 bayt) worktree'ye kopyalandı, COMMIT EDİLMEDİ
  (.gitignore'da zaten var). Ham dosyada 11 satır sonu **CRLF**.
- **`arac/kodla.py` — 5. hedef `dolgu`** (+48/−4 satır): havuz `window.DOLGU_PARCALAR`, ust =
  DOLGU_PARCA_HALKA · DOLGU · DOLGU_IZI, adlar `__DG_*`, `bol_mib: 45`, `dilim: "dg"`.
  Koordinatlar **5 ondalık hane** ⇒ hedefe özel `olcek: 100000` (öteki hedeflerde alan yok ⇒ 1000).
  Ölçek 1000 değilse parça dosyasına `window.__DG_B64_OLCEK=100000;` yazılır ve `_oku_c` onu sınar
  (yoksa/uyuşmazsa HATA); manifest kaydına `olcek` alanı (yalnız ≠1000). `_dilim_donem_halkalari`
  dolgu dalı: DOLGU[].f/t/p → DOLGU_PARCA_HALKA.
- **`js/geo_coz.js`** (+26/−14): `havuzCoz(u8, olcek)`, `dilimliCoz(…, olcek)`, `seyrekCoz(…, olcek)`,
  `noktaTablosu(olcek)` — ölçek verilmezse 1000 ve davranış eskisiyle aynı. Parça yolunda `PD.dolgu`
  (manifest `dolgu`, kanca `__dolguYenile`), `window.__DOLGU_PARCA_KIP`.
- **`js/app.js`** (+74/−11, yalnız dolgu bloğu + `dolguGuncelle`de 1 satır): `_dolguFt` (geometri
  TEMBEL, kayıt o gün ilk görününce), `_dolguKur` artık 412.194 kaydın geometrisini açılışta çözmez,
  `_dolguBetik`, yeni `dolguVerisiYukle`: parça kipinde yalnız `data/dolgu_ust.js`; parça kipi yoksa
  (`?parca=0`/manifestsiz) ust → `dolgu_parcalar.js` → `_N` ek dilimler → `dilimliCoz(olcek)`;
  `dolgu_ust.js` yoksa eski `data/dolgu_once1281.js`e düşer. `window.__dolguYenile` kancası.
- **`index.html`e dokunulmadı** (dolgu dosyaları dinamik iner; manifest zaten yükleniyor).
  ⚠️ `?v=` damgaları (`js/app.js`, `js/geo_coz.js`, `parca_manifest.js`) eski — `surum_damgala` iniş
  sırasında koşmalı, yoksa önbellekteki eski geo_coz yeni manifestle karşılaşır.
- `data/dolgu_once1281.js` SİLİNMEDİ (yedek yol olarak kullanılıyor).

## Ölçümler
| | |
|---|---|
| `yay data/dolgu.js data dolgu` | 362 sn (havuz kodlama 36 sn; kalanı bütün hedeflerin `kapi`sı) |
| halka / nokta | 147.564 / 8.016.152 |
| düz parçalar | `dolgu_parcalar.js` 45,00 MiB + `dolgu_parcalar_2.js` 2,13 MiB · `dolgu_ust.js` 32,99 MiB (toplam 80,12 MiB, ham 170,5 MiB ⇒ ×0,47) |
| zaman dilimli | 393 parça (`data/dilim/dg_*.js` + `dg_onek.json`), toplam 47,40 MiB, en büyük `dg_0_239` 2,47 MiB, ortanca 28,5 KiB, >1 MiB 8 parça; `dilim-yaz` 23 sn |
| gzip(6) | ust 2,04 MiB · düz parçalar 27,06 + 1,42 MiB · dg_* toplam 29,06 MiB · eski once1281 0,65 MiB |

Bir yılda inen dolgu parçası (o yıl / ±8 yıl önyükleme dâhil, ham MiB): MÖ 12000 0,00 · MÖ 3000 0,02 ·
MÖ 900 0,07 · 900 0,61/0,92 · 1281 1,26/1,68 · 1700 2,23/3,22 · 1914 4,39/7,26 · 2000 1,05/1,74.

**Açılış dolgu yükü:** eski 3,0 MB (0,65 MiB gzip) → yeni `dolgu_ust.js` 32,99 MiB ham (2,04 MiB gzip)
+ açılış yılının parçaları (1281: 1,68 MiB ham ±8 dâhil). Parça kipi yoksa ~80 MiB ham (~30,5 MiB gzip).

**Site boyutu:** taban HEAD deposu 1021,3 MiB, Pages paketi (`yayin_paketle` allowlist) 598,0 MiB.
Bu iş +127,5 MiB (bunun 47,1 MiB'ı düz `dolgu_parcalar*.js`) ⇒ depo 1148,8 MiB · paket 725,5 MiB
(düz parçalar paketten dışlanırsa 678,4 MiB). ⚠️ Pages bugün "branch" kipinde (yayin.yml PASİF) ⇒
yayınlanan TÜM depo — 1 GB sınırı taban hâlinde bile aşılmış görünüyor (1021 MiB); bu iş üstüne 127 MiB
koyar. Karar Emre'nin: Actions kipi (paket 725 MiB) ya da düz parçaları yayından dışlamak.

## Sınamalar
- **Gidiş-dönüş (Python, diskten):** `yay` ✅ BİREBİR. Ayrıca `coz-c data … dolgu` ve `dilim-coz … dolgu`
  çıktısı ham dosyanın **LF biçimiyle bayt bayt aynı** (178.814.078 bayt, sha256 ae3bbf3b874e). Ham dosya
  ile değil: ham CRLF (11 satır, +11 bayt, sha c86a0118a430). Sebep `kodla.py`nin metin kipi okuması —
  öteki dört hedefle aynı davranış; araçlar da metin kipinde okur.
- **`dilim-yaz`/`dilim-sina dolgu`:** 393 parça · 147.564/147.564 halka BİREBİR · 40 tarih kapsandı.
- **Eski hedefler (iki yön):** değişiklikten ÖNCE `kapi data`: devlet/donem/govde/bant hepsi ✓ (çıkış 0);
  SONRA `yay`ın kapısı + son `kapi data` (279 sn, çıkış 0): aynı dört hedef aynı sha'larla ✓
  (devlet eb8da506d691 · donem cca7d489c643 · govde c576df601eae · bant 49d6b3682697) + dolgu
  ae3bbf3b874e ✓ + dolgu dilim 393 parça ✓.
  Ölçek alanı yokken çıktı biçimi değişmez (OLCEK satırı yalnız ≠1000'de yazılır).
- **Node (geo_coz.js gerçek çözücü):** `havuzCoz(…,100000)` ve `dilimliCoz` → 147.564 halka · 8.016.152
  nokta, ham havuzla fark 0; ölçeksiz çözüm YANLIŞ çıkıyor (ters yön: ölçek gerçekten okunuyor);
  DOLGU / DOLGU_PARCA_HALKA / DOLGU_IZI ham dosyayla aynı; 7 örnek kayıt geometrisi aynı.
  Parça yolu sahte document ile (`parcaGerek` → `pGetir` → `seyrekCoz(olcek)`): yıllar −11999, −2999, −899,
  900, 1281, 1700, 1914, 2000 — etkin kayıtların bütün halkaları var, fark 0, parça hatası 0.
- **Tarayıcı (Claude Browser, yerel statik sunucu 127.0.0.1):** parça kipinde dolgu `hazir`, 412.194
  kayıt; MÖ 3000 (17 özellik) · MÖ 900 (28) · 900 (455) · 1700 (1.360) · 1914 (1.068) dolgu kaynağına
  yazıldı ve haritada çizildi (queryRenderedFeatures > 0, MÖ 3000 bakılan pencerede 0), boş poligon 0,
  parça hatası 0. `?parca=0` (düz yol): 147.564 halka, dilimli çözüm 4,5 sn, 1.007 özellik.
  Konsolda `Cannot read properties of undefined (reading 'points')` hataları var — **origin/main JS'iyle
  (eski dolgu) aynı sayfada da çıkıyor**, bu işten değil (ayrıca incelenmedi).

## Kalan iş / riskler
1. Yayın kararı (Emre): site/depo boyutu (yukarıda); düz `dolgu_parcalar*.js`in paketten dışlanması.
2. İnişte `surum_damgala` + `paketle yenile` (bu dalda koşmadı) ve push kapısı (tam `denetle_yayin`).
3. `dolgu_ust.js` 33 MiB ham hep açılışta iner (gzip 2 MiB); kayıtlar da zaman dilimlenebilir — yapılmadı.
4. `dolguGuncelle` her günde 412.194 kaydı tarar (yalnız aralık kıyası) — tarayıcıda ölçülmedi.
5. Bilgi: dolguda 491 tekil parça antlaşma hattının karşı yakasına 1–161 km² taşıyor (duvar aşımı) — bu dalın işi değil.
6. `data/parca_manifest.js` paylaşımlı üretilmiş dosya: devlet/donem yeniden üretilirse (koşu inişi)
   dolgu kaydı korunur (`_manifest_oku` → güncelle), ama çatışmada `dilim-yaz data dolgu` yeniden koşmalı.
