# İNİŞ ADIMLARI — ölçüm koşusu (C:\atlas-olcum-1128) → güncel main (30 Kasım 2026, hazırlık)

Hazırlayan: HAVVA "Koşu kodu analizi". Dayanak: `KOSU-YAYIN.md` "TAM İNİŞ SIRASI" (taban ↔ `origin/main`
arasında bu belge ve iniş araçları değişmedi; değişen yalnız `arac/denetle.py` +56/−14 ve
`arac/denetle_yayin.py` +12/−1 — 30.11 00:35 ölçümü, `origin/main` = f3cddadc5, taban be618bf23'ten 1.054
commit ileride). Emre 29.11: "Koşu bitince iniş ve yayın yap" (onay beklenmez). HAVVA `push_kapisi`
koşturmaz, `main`e itmez: iniş dalı origin'e itilir, KASA'ya ve koordinatöre bildirilir.

## 0. Başlamadan (koşu bitti mi)

- `olcum\dongu6.log`: "KENDİLİĞİNDEN bitti, çıkış kodu 0" · `data\dolgu.js` var · işçi/eşgüdümcü süreci yok ·
  mesai bekçisi çıktı (çıkmadıysa kendi PID'im: durdur).
- Son geçiş sayaçları: "Ⓑ dolgu DUVAR: aşan N" (0 değil; beyan), "SESSİZ YUTMA", kesit sayısı 4.290.
- Saat: 08:40'tan sonra ağır adım (yay, paketle, tam denetle) HAVVA'da KOŞMAZ (mesai). O durumda ham çıktılar
  + bu belge KASA'ya devredilir ya da 19:00 sonrası beklenir (karar: koordinatör/Emre'ye bildir).

## 1. Koşu ağacından alınacak HAM çıktılar (yalnız bunlar kopyalanır)

| Dosya | Boyut (30.11 00:35) | Not |
|---|---|---|
| `data/devletler_harita.js` | 411.316.293 | 28.11 21:22 |
| `data/donemler.js` | 48.316.720 | 28.11 22:45 |
| `data/petek_govde.js` | 12.364.496 | 28.11 22:45 |
| `data/bolgeler.js` | 466.336 | 28.11 03:43 — motor yazdı (koşu ağacında `M`); main'dekiyle farkı İNİŞTE ölç |
| `data/dolgu.js` | henüz yok | Ⓑ son geçişi yazacak; boyut ÖLÇÜLMEDİ |
| `data/ufuk_bantlari.js` | YOK | bu koşu üretmedi (`MOTOR_UFUK_BANT=40`, tek bant); `yay … bant` adımı ATLANIR; main'deki `ufuk_bant_parcalar*.js` eski koşudan kalır — bayatlık kapıda ne veriyor, inişte ölçülecek |

`veri-kaynak/motor_kara.geojson` koşu ağacında `M` görünüyor: motor girdisi/önbelleği; kopyalanıp
kopyalanmayacağına inişte `git diff --stat` ile bakılır (main'dekiyle aynıysa dokunulmaz; farklıysa NEDEN
farklı olduğu ölçülmeden kopyalanmaz, KASA'ya sorulur). `arac/dolgu.py` (koşu ağacında `M`) KOPYALANMAZ:
Ⓑ düzeltmeleri bu daldaki (`motor-b-dolgu-yerel-1127`) commit'lerdedir ve ayrı iştir (motor kodu = tuz).

## 2. İniş worktree'si

```
git fetch origin --quiet
git worktree add C:\atlas-inis-1130 origin/main -b inis/olcum-1128
```
(ayrı klasör; `EnterWorktree` değil, çünkü bu oturumun worktree'si defter/araçlar için duruyor.) Ham
çıktılar `C:\atlas-olcum-1128\data\` → `C:\atlas-inis-1130\data\` kopyalanır (Copy-Item, adıyla).

## 3. Zincir (her adım çıkış 0 vermeden sonrakine geçilmez; `yay` ile `coz-c` AYRI satırlarda)

```
py arac/kodla.py yay data/devletler_harita.js data devlet
py arac/kodla.py yay data/donemler.js data donem
py arac/kodla.py on-dilim-donem data
py arac/kodla.py on-dilim data
py arac/kodla.py yay data/petek_govde.js data govde
py arac/denetle_dilim.py data
py arac/kodla.py coz-c data data/devletler_harita.js
py arac/kodla.py coz-c data data/donemler.js donem
py arac/uret_devirler.py
py arac/uret_bolge_pencere.py
py arac/renk_olc.py
py arac/uret_altlik.py
py arac/uret_bekleyenler.py
py arac/paketle.py yenile
py arac/surum_damgala.py
```
`data/kosu_damga.js` elle (aşağıda). Sonra `py arac/denetle.py` (çıkış kodunu oku; 2 temiz değildir) ve
`py arac/denetle_yayin.py` (~9 dk). Tavan aşımı: kaynağı ölç, tavanı aç, sonradan raporla (Değişmez 2
ölçütü gevşetilmez). Beklenen: koşu girdisi 19.11 tabanlı, main'in bugünkü yerleşim verisi 62 dosyada
farklı ⇒ Değişmez 2/3/8 uyuşmazlığı çıkabilir [TAHMİN] — sayıyla raporlanır.

## 4. `dolgu.js` (zincirde adımı YOK)

- Boyut ≤ birkaç MB ise: `data/dolgu.js` commit'e girer, `js/app.js` `DOLGU_TEMBEL_DOSYA`
  (`origin/main`de satır 918: `"data/dolgu_once1281.js"`) `"data/dolgu.js"` yapılır (tek satır);
  `dolgu_once1281.js`i silme kararı KASA/Emre.
- Onlarca MB ise ya da > 95 MiB ise: harita DOLGUSUZ iner (app.js değişmez, eski `dolgu_once1281.js`
  kalır); dolgu yayını ayrı iş (zaman dilimli parça kodu yok). Bu durumda itmeden önce Emre'ye sorulur.

## 5. Kabul ve commit

- `git status --short` + `git diff --name-only origin/main` listesinde ELLE YAZILAN dosya olmamalı
  (yalnız üretilmiş parçalar, paketler, `index.html` damgası, `altlik.js`, `bekleyenler.js`,
  `kosu_damga.js`, varsa `dolgu.js` + `app.js` tek satır). Elle yazılan çıkarsa: DUR, Emre'ye sor.
- Parça dosyaları: `py arac/kodla.py dilim-liste data <liste.txt>` → `git add --pathspec-from-file=<liste.txt>`;
  ötekiler adıyla; `git add -A` YOK. Commit mesajı dosyadan.
- `git push origin HEAD:refs/heads/inis/olcum-1128` (main'e DEĞİL). KASA 29 KASIM + MACBOOK AIR 29 KASIM'a:
  dal, commit, dosya listesi, `denetle`/`denetle_yayin` çıkış kodları, dolgu durumu, duvar aşımı beyanı.
- KASA kapıda `--uretilen-onay` ile geçirir; motor dosyası değişmediği için `--tuz-onay` gerekmez.

## 6. `kosu_damga.js` için değerler (ölçülmüş)

- makine HAVVA · girdi tabanı be618bf23 (19.11) · tuz d7de80374c5d · başlangıç 28.11 02:05 · motor çıkışı
  28.11 22:52:29 (20,79 sa; gövde 16 sa 50 dk 51 sn, bunun 6 sa 17 dk'sı askı) · Ⓑ dolgu ayrı süreç
  28.11 22:53 → (bitiş inişte yazılır).
- Koşu numarası: bu bir ÖLÇÜM koşusuydu (Koşu 40 27.11'de durdurulmuştu); numara (40 mı 41 mi) Emre/koordinatör
  kararı — sorulmadan "41" yazılmaz; inişte "ölçüm koşusu 28.11" notuyla ve en yakın doğru numarayla,
  koordinatöre bildirerek.
- Bayraklar (`olcum_kos.py` satır 31–40): `MOTOR_YURUYUS=1` · `MOTOR_YURUYUS_SAAT=40` · `MOTOR_COL_UFUK_SAAT=0`
  · `MOTOR_UFUK_BANT=40` · `MOTOR_YAKA_KILIDI=1` · `MOTOR_KISTAK_KOPRU=1` · `MOTOR_KOMSU_KUR_BOL=1` ·
  `MOTOR_KUR_DEVIR=1` · `MOTOR_KUSATMA_BILESEN=1` · `MOTOR_TOHUM_YAKA=1` · `MOTOR_B_DOLGU=1` ·
  `MOTOR_DOLGU_KAPALI=1` · `MOTOR_DOLGU_UFUK_GUN=10` · `MOTOR_ENKLAV_KIRP_KM=10` · `MOTOR_COL_GIRINTI_KAPALI=1`
  · `MOTOR_PUAN_KAPALI=1` · `MOTOR_MO_PUAN_KAPISI=0` · `MOTOR_MO_SINIR=9999-12-31` · `MOTOR_MO_YURUYUS_GUN=5` ·
  `MOTOR_SINIR_KISIT=1` · `MOTOR_TARIH_BASI_MERKEZ=1` · `MOTOR_DEVAM=1` · `MOTOR_SUREC_ISCI=1` ·
  `MOTOR_PARALEL_ISCI=1` · `MOTOR_EZBER_TAVAN_PUAN=2000`. main'deki damga `no: 36` gösteriyor (Koşu 38/39
  inişlerinde güncellenmemiş).

## 7. Bilinmeyenler (inişte ölçülecek)

`dolgu.js` boyutu · son geçişin süresi · `bolgeler.js` ve `motor_kara.geojson` farkı · `ufuk_bant` parçalarının
bayatlığına kapının tepkisi · `denetle` çıkış kodu ve tavanlar · yay adımlarının süresi (411 MB girdi) ·
iniş worktree'sinde gerekli olabilecek gitignored girdiler (yoksa adım "bulunamadı" der; o zaman ölç).
