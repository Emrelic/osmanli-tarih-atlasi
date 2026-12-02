# DOLGU YAYIN — 2 Aralık 2026 (dal `dolgu-yayin-1202`, taban `origin/main` 1852d501b)

`dolgu-yayin-1130`un (b6f186901) tek commit'i `main`in tepesine taşındı (çatışma yok; `main` artık
site-hız commit'lerini de içeriyor) + açılış yükü düzeltmesi. `main`e itilmedi; push kapısı KASA'da.
Hazırlık ve ham ölçümler: `denetim/DOLGU-YAYIN-HAZIRLIK-1130.md`.

## Ölçüm (Mac, başsız Chrome, boş önbellek, 3 koşunun ortancası, `?dil=tr`)
Yük = sıkıştırılmış (gzip) bayt, ziyaret başına.

| | `main` | dal ilk hâli | dal düzeltmeli |
|---|---|---|---|
| hızlı bağlantı | 20,17 MB | 23,54 MB | **19,49 MB** |
| telefon benzetimi | 20,41 MB | 23,78 MB | **19,75 MB** |
| açılışta dolgu isteği | `dolgu_once1281.js` 0,67 MB | `dolgu_ust.js` 2,14 MB + 15 parça (~1,7 MB) | **0** |
| telefon uzun görev (sn) | 7,87 / 8,80 | 9,69 | 8,75 |
| harita hazır, telefon (sn) | 12,71 / 12,88 | 12,77 | 12,92 |

(Telefon `main` uzun görev iki ayrı turda 7,87 ve 8,80: koşular arası oynama ≈1 sn.)

## Düzeltme (neden)
`dolguHepAcik()` açılışta çağrılıyordu ve geo_coz `parcaGerek` açılış yılının dolgu parçalarını
istiyordu ⇒ +3,1 MB. Açılış günü rastgele (açılış tablosu); `main`de dolgu yalnız 1281 öncesini
çizer, yani 1281 ve sonrası açılışlarda `main`de dolgu YOKTU.
- `app.js dolguIlkEtkilesimdeAc`: veri ilk etkileşimde (tıklama · dokunma · tuş · tekerlek) iner.
- `app.js dolguGuncelle`: tarih 1281 öncesine inerse (açılış tablosunda 14 satır) hemen yükler.
- `geo_coz.js`: dolgu parçaları `__dolguParcaAc` çağrılana kadar istenmez (devlet/dönem aynı).
- **Görünür fark:** 1281 sonrası açılışta tam dolgu ilk etkileşimden sonra çizilir (ilk görünüm
  `main`le aynı). Tam dolgu bütün zamanlarda çizilir — dalın amacı bu.

## Sınamalar
- **Gidiş-dönüş:** `coz-c` (düz) ve `dilim-coz` (zaman dilimli) çıktısı bayt bayt AYNI; sha256
  `ae3bbf3b874e…` = hazırlık belgesindeki ham dosya (LF) sha'sı. Ham `dolgu.js` bu Mac'te yok;
  sınav kayıtlı ham sha'ya dayanır, ham dosya ile doğrudan karşılaştırma yapılmadı.
- **Tembel yükleme:** açılışta dolgu isteği 0; gerçek tıklamadan sonra 412.194 kayıt + 15 parça iner,
  çizilir (1776: 1475 aktif / 30 özellik; 1453: 1007 / 14); tıklamasız 1280-05-09'a gidince 18 istek,
  1766 aktif, çizilir.
- Çeviri tavanı ✓ (eklenen/silinen arayüz dizgesi 0/0, açık borç 0) · `paketle.py sina` ✓.
- Konsol: tek "Error" satırı `main`de de aynı (önceden var, araştırılmadı).

## BORÇ
- BORÇ: `denetle.py` / `denetle_yayin.py` bu dalda Mac'te koşulmadı (Mac sonucu zaten temiz çıkmıyor:
  `iz_bayat`). Bekleyen: KASA push kapısı.
- BORÇ: `surum_damgala.py` dosya-başı damgası koştu; genel damga (`--yayin`) kapıda.
- BORÇ: ham `dolgu.js` ile doğrudan bayt karşılaştırması HAVVA'da (bu Mac'te ham dosya yok).
- BORÇ (Emre kararı): depo +127,5 MiB; Pages 1 GB sınırı (hazırlık belgesi, "Site boyutu").
- BORÇ: gerçek telefon, Safari/Firefox, canlı site ölçülmedi.
- Dolgu kayıtları (`dolgu_ust.js` 34,6 MB ham / 2,1 MB gzip) zaman dilimlenmedi: etkileşim sonrası
  bir kerede iner. İstenirse ayrı iş.
