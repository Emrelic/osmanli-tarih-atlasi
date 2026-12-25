# Veritabanı reformu ve site iyileştirme: karar (25 Aralık 2026)

Kararları Emre verdi (altı soru, tek tek, bu oturumda). Öncül belgeler: `VERITABANI-GECISI-ANALIZ-2112.md`
(dal `origin/yedek-lab-2212/analiz-veritabani`), `VERITABANI-ISTISARE-2112.md`
(dal `origin/claude/veritabani-istisare-2112-78f28b`). Borç satırı: `C-DEVIR-2112i`.

## Kararlar

| # | Konu | Emre'nin kararı |
|---|---|---|
| 1 | Veritabanı | Kaynak git'te metin kalır. SQLite yalnız denetim için, metinden kurulur, git'e girmez |
| 2 | Dolgu | Çağlara bölünür, varsayılan açık kalır (7 Aralık kararı korunur). Aynı pakette: değişmeyen dosya her yayında yeniden inmez; `devlet_parcalar.js` ikiye bölünür |
| 3 | Yayın | Aynı depoda ayrı yayın dalı. Yeni depo ve alan adı taşıma yok |
| 4 | Çizgi havuzu | Ertelendi. Koşul: 1 ve 2. işten sonra ilk açılış 25 MB'ı ya da yayın 800 MB'ı aşarsa açılır |
| 5 | `olay_id` | Yalnız yeni kayıtlarda. Eskiler ±30 gün kuralıyla kalır; geriye dönük eşleme yapılmaz |
| 6 | Başlangıç | Dolgu işi 25 Aralık'ta, Mac'te, yeni oturumda |

**Ayrıca onay isteyen adım:** GitHub Pages kaynağının `main`den yayın dalına çevrilmesi. 3. karar yöntemi seçti,
canlıya geçişi onaylamadı.

## Dayanak ölçümler (25.12.2026, Mac, canlı kronoatlas.com, başsız Chrome)

Telefon bir taklittir: 4 kat işlemci kısması, 9 Mbps / 60 ms, 390×844. Gerçek cihazda ölçülmedi.

| | Telefon, ilk ziyaret | Telefon, önbellekli | Masaüstü, ilk ziyaret |
|---|---|---|---|
| Aktarım | 70 MB | ~0 | 70 MB |
| `DOMContentLoaded` | 18,3 sn | 7,0 sn | 6,4 sn |
| `load` | 72,7 sn | 7,5 sn | 17,6 sn |
| JS belleği (yüklenince / 45 sn sonra) | 348 / 367 MB | 504 / 673 MB | 350 / 361 MB |

- Açılış perdesi telefon ilk ziyaretinde ~21,5 sn'de kalktı. Sekme çökmedi.
- 21.12 raporundaki "8,9 MB açılış" eksikti: `load`dan önce zincirle inen dosyalar sayılmamıştı.
- 70 MB'ın dağılımı: `dolgu_parcalar.js` 29,5 + `dolgu_parcalar_2.js` 16,7 = **46,2 MB**; `paket_*` 7,8; `devlet_harita_ust` 1,7;
  `petek_govde_parca` 1,6; `dolgu_ust` 1,4; ötekiler küçük.
- Dolgu dosyaları `?v=window.SURUM` ile istenir (`js/app.js`, `dolguVerisiYukle`). `SURUM` her yayında değişir,
  bu yüzden servis işçisinin sakladığı kopya her yayında geçersizleşir.
- Dolgu halkalarının çağa dağılımı (161.148 halka; MB, halka başına eşit boy varsayan TAHMİN):
  1453 günü %0,7 (~0,3 MB) · 1400-1500 %2,2 (~1 MB) · 1281-1923 %73,4 · 0-1281 %16,7 · 1923+ %8,9 · MÖ %2,2.
- origin/main: 43.464 dosya, 1.288 MB; `denetim/` 424 MB. Sitenin okuduğu küme 746 MB, tam havuzsuz 636 MB (26.577 dosya).
- `devlet_parcalar.js` 91,37 MiB (24.12); 10.12'de 78,8 idi. Kapı 95 MiB'da durur.
- Pages bugün "legacy, main, /" kipinde; son 12 derleme başarılı, her biri ~4-5 dk.

Betikler: `denetim/VERITABANI-REFORM-1225/`. Tekrar: `node olc.mjs telefon` (ilk ve önbellekli tur),
`node olc2.mjs telefon` + `python3 dok.py` (dosya dökümü). `dilim.py`, yanında `du.js` adıyla `data/dolgu_ust.js` ister.

## Antigravity bulgularının yeri

- **Sınır (`ANTIGRAVITY-SINIR-1223`):** devlet bittikten sonra süren dönemler (117 aralık), kendi kendini işgal
  (Subotica) gibi bulgular yapısal kuralla yakalanabilir. Kaynak günleri çoğunlukla "OKUNMADI/TEYİTSİZ": aday sayılır.
- **Çeviri (`ANTIGRAVITY-CEVIRI-1224`):** örneklemde anlam ve dilbilgisi hataları. Doğrulanmamış; depolama biçimiyle
  ilgisi yok, çeviri kalite akışında ele alınır.

## İş sırası

1. **Dolgu paketi** (Mac, 25 Aralık, motor koşusu yok).
   - Dolgu kayıtları ve halka havuzu zaman dilimlerine bölünür; açılışta yalnız bakılan dilim iner, komşusu önden yüklenir.
   - Sonradan yüklenen dosyaların damgası dosya içeriğinden türer.
   - `devlet_parcalar.js` bölünür; onu okuyan betikler (`denetle.py` dahil) uyarlanır.
   - Motor tuzu dosyalarına dokunulmaz (`uret_petek.py`, `renkler.py`, `girdi.py`, `motor_onbellek.py`).
   - Kabul: telefon ilk ziyareti ≤25 MB · dilimlerin toplamı bölünmemiş dolguyla kayıt kayıt aynı · seçilen günlerde
     harita aynı görünür · hiçbir dosya 50 MiB'ı aşmaz.
2. **Yayın dalı.** `arac/yayin_paketle.py` tam havuzları dışlar; push kapısı her yayında tek commit'lik dalı yeniler.
   - Önce yerelde sınanır: canlı sitenin istediği her adres pakette var mı.
   - Emre'nin onayıyla Pages kaynağı çevrilir. Geri dönüş: kaynağı `main` yapmak.
   - `?parca=0` geri dönüş yolu bu pakette çalışmaz.
3. **Denetim SQLite'ı.** İlk kurallar: devlet ömrünü aşan dönem, kendi kendini işgal. Önce yalnız raporlar;
   `denetle.py` ile aynı sonucu verdiği görülünce kapıya alınır.
4. **`olay_id`.** Şema `VERI-YAPISI.md`ye yazılır, yeni kayıtlarda denetlenir. ±30 gün kuralı (Değişmez 2) aynen sürer.
5. **Yeniden ölçüm.** Aynı betikle; 4. karardaki eşikler aşılırsa çizgi havuzu denemesi Emre'ye getirilir.

## Reform sürerken öteki oturumlar çalışabilir mi?

**Evet; veri yazan oturumlar (post-it, kart, çeviri, kronoloji) durmaz.** Elle yazılan dosyaların biçimi değişmiyor,
yalnız üretilmiş çıktının bölünmesi ve yayın yeri değişiyor. Kaynağın dönüştürüldüğü bir "kesim günü" bu yüzden yok.

| Konu | Plan |
|---|---|
| Dal | Her iş kendi worktree'sinde ve dalında; `main` kapıdan geçene kadar eski biçimde kalır. Üç kabuk: dolgu paketi, yayın dalı, denetim. Ayrı ayrı iner |
| Dönüşüm | Bölme elle değil `arac/kodla.py` yolunda yapılır ve idempotent olur: aynı girdiyle ikinci çalıştırma hiçbir baytı değiştirmez. Kapıdan hemen önce dal güncel `main`e alınır, bölme tek komutla yeniden üretilir; son koşunun çıktısı böyle alınır |
| Üretilmiş dosya çatışması | Birleştirilmez, yeniden üretilir |
| Motor tuzu | `uret_petek.py`, `renkler.py`, `girdi.py`, `motor_onbellek.py` hiçbir adımda değişmez; tam koşu (7-8 saat) gerekmez. Bir adım bunlara dokunmak zorunda kalırsa durur ve Emre'ye sorulur; koşu sürerken `main`e girmez |

### Kısa beklemeler

| An | Ne bekler | Ne kadar (TAHMİN) |
|---|---|---|
| Dolgu paketi `main`e inerken | KASA kapısı başka dal almaz; oturumlar kendi dallarına yazmayı sürdürür. O sırada koşu inişi yapılmaz | 1 saatten az (yeniden üretim + kapı) |
| Pages kaynağı yayın dalına çevrilirken | Yalnız `main`e push durur. Emre'nin ayrı onayıyla | 30 dakikadan az (derleme ~5 dk + canlı sınama) |
| Denetim SQLite'ı, `olay_id` | Bekleme yok. `olay_id` zorunluluğu ilan edilen günden sonra eklenen kayıtlara uygulanır; açık dallar geriye dönük takılmaz | 0 |

Saat: KASA kuyruğu boşken; koşu sürerken ya da inişi beklerken değil.

### Çatışma riski (25.12.2026, origin/main ve itilmiş dallar)

| Dosya | Ölçüm | Risk ve önlem |
|---|---|---|
| `js/app.js` | Son 7 günde `main`de 23 commit; 22.12'den beri itilen, `main`le birleşmemiş görünen 6 dal dokunuyor | **En yüksek.** Dolgu işi yalnız dolgu bölümünü değiştirir, dal kısa yaşar, her gün rebase edilir. O sürede dolgu bölümüne başka oturum yazmaz |
| `arac/denetle.py` | 14 commit; 11 dal dokunuyor (çoğu KASA'nın eski kapı dalı) | Orta. Yalnız `devlet_parcalar` okuyan yer değişir; yeni kurallar ayrı dosyaya yazılır |
| `data/devlet_parcalar.js` | 4 commit (koşu inişleri) | Orta. Koşu inişi araya girerse bölme yeniden üretilir |
| `kodla.py`, `surum_damgala.py`, `push_kapisi.py`, `yayin_paketle.py` | 0 commit | Düşük |
| Elle yazılan `data/*.js` | Reform dokunmaz | Yok |

Dal sayıları fazladan sayabilir: içeriği başka commit'le inmiş dal "birleşmemiş" görünür. İtilmemiş yerel dallar ölçülmedi.

**Geri dönüş:** dolgu paketi tek `git revert` ile, yayın dalı Pages ayarını `main`e çevirerek geri alınır.
Araya koşu inişi girdiyse revert'ten sonra dolgu ve `devlet_parcalar` bölünmemiş biçimde yeniden üretilir.

## Yapılmayacaklar

Kaynağı SQLite/Postgres/Neon'a taşımak · kaynak biçimini JS'ten JSON'a çevirmek · git geçmişini yeniden yazmak ·
R2/PMTiles (yayın 800 MB'a yaklaşmadıkça).

## Ölçülmeyenler

Gerçek telefon · yavaş 4G/3G · dolgu dilimlerinin gerçek boyu · değişen damganın dönen ziyaretçideki etkisi
(koddan okundu, canlı iki yayın arasında ölçülmedi) · Pages'in 1 GB sınırını ne zaman uygulayacağı.
