# KASA-VEKİL-MAC demet ölçümü — 20 Aralık 2026 (Mac, `main`e İTİLMEDİ)

Ölçüm tabanı: `origin/main` = `ecc16f2be` (fetch sonrası). Her dal ayrı geçici worktree'de
`py arac/push_kapisi.py --kim "KASA-VEKIL-MAC" --kuru` ile sınandı (kuru ağacı değiştirmez); sonra worktree'ler ve
geçici dallar silindi. Hiçbir dal `origin`e itilmedi, `main`e itilmedi.

## 1. En önemli bulgu — kapının "çıkış 2"si dal kaynaklı DEĞİL, Mac ortamı kaynaklı
Değişmez 8, bu Mac'te `GEOSException: TopologyException: found non-noded intersection` ile **ölçülemiyor**
(shapely 2.0.7 / GEOS 3.11.4). Aynı hata **çıplak `origin/main`de de** çıkıyor (`denetle.py` tam koşu, kontrol
ölçümü) ⇒ Mac'ten koşan her kuru koşu çıkış 2 verir. `--olculemedi-kabul` ile geçmek Emre/KASA kararıdır; ben
vermedim. Bu yüzden "temiz" ölçütü: **`origin/main` taban çizgisine göre yeni ihlal/tavan aşımı yok**
(Değişmez 1–7e + ek denetimlerin satır satır `diff`i). Değişmez 8'in gerçek ölçümü KASA'da (ya da GEOS'u uyan
bir makinede) yapılmalı — **hiçbir dal için Değişmez 8 ölçülemedi.**

## 2. Dal tablosu
| # | Dal (commit) | ileri/geri (main'e göre) | Dokunduğu dosyalar | Kuru çıkış | Taban çizgisine göre ölçüm | Çatışma |
|---|---|---|---|---|---|---|
| 1 | `worktree-postit-280-289` (9deedb059) | 2 / 0 | BORC-DEFTERI, yerlesimler.js, yerlesimler_halef_1946.js | **2** (yalnız Değişmez 8 ölçülemedi) | yeni ihlal yok: yerleşim 5767→5830, sahipsiz 202 (tavan 207) | yok (main'e) |
| 2 | `claude/goofy-panini-a6e444` (f447ac34a) | 2 / **10** | BORC-DEFTERI, arac/girdi_listesi.py, yerlesimler.js, _afrika, _italya_1115b, _odak_yedek_1023, _once1281_yt_avrupa, _postit_290_298, index.html | **4 (ÇATIŞMA)** — rebase geri alındı, ölçüm yapılmadı | ölçülmedi (kapı rebase'te durdu) | **BORC-DEFTERI.md** (main'in 10 ilerisiyle; sondan ekleme çatışması) |
| 3 | `worktree-postit-299-305` (1af46d950) | 2 / 0 | BORC-DEFTERI, **arac/denetle.py**, yerlesimler.js, _ek4, _gamerika, _h2_afrika, _nokta_ortadogu_0917, _ok110, _seyrek | **2** (yalnız Değişmez 8) | `BEKLENEN_SAHIPSIZ` 207→**220**: ölçülen sahipsiz 220 = beklenen 220 ✓ (202→220 artışı bu dalın; 220 tavanı gerçek ölçümle uyumlu, aşım yok). Yerleşim 5789 | yok (main'e) |
| 4 | `worktree-harita-a-2000-1960` (6326916fa) | 2 / 0 | BORC-DEFTERI, arac/girdi_listesi.py, _gamerika, _harita_a_1220, denetim/HARITA-ERA-A, **index.html** | **2** (yalnız Değişmez 8); kapı damgayı kendisi yeniledi (1 değişti) | yeni ihlal yok: 5813 yerleşim, 2s AÇIK 272 (main 273). **`denetle_yayin` (ayrı koşuldu): İHLAL — `PAKET BAYAT: data/yerlesimler_gamerika.js` (paket_22.js kaynakla uyuşmuyor)**; ÇARE `py arac/paketle.py yenile`. (Damga ihlali kapıda otomatik düzeliyor.) | yok (main'e) |
| 5 | `worktree-harita-b-1960-1918` (84f276ed4) | 2 / 0 | **devletler.js**, yerlesimler.js, 8 ayrı yerlesimler_*.js, denetim/HARITA-ERA-B | **2** (yalnız Değişmez 8) | yeni ihlal yok. **Çeviri tavanı: temiz** — `ceviri.denetim_olc` hem `main`de hem bu dalda "açık borç 0 madde" (Arnavutluk künye adı değişikliği çeviri borcu yaratmadı, ya da yaratıp kapatılmış). Kapı bu dalda `denetle_yayin` koşturmaz (site dosyası yok) | yok (main'e) |
| 6 | `worktree-harita-c-1918-1900` (fb67fe938) | 2 / 0 | BORC-DEFTERI, yerlesimler.js, _ek3, _h2_kuzeyafrika, denetim/HARITA-ERA-C | **2** (yalnız Değişmez 8) | yeni ihlal yok | yok (main'e) |
| 7 | `origin/claude/mobil-arayuz-1220-dba844` (f08dced1f) | 1 / 0 | index.html, js/app.js | kapı **2** (yalnız Değişmez 8) | **`denetle_yayin` ayrı koşuldu: SONUÇ temiz (çıkış 0), çeviri tavanı ✓, antlaşma ✓** | yok |
| 8 | `origin/claude/bosna-1458-arastirma-dae119` (0d55f63dc) | 1 / 0 | BORC-DEFTERI, denetim/BOSNA-1458-…md | **2** (yalnız Değişmez 8) | yeni ihlal yok (yalnız belge+borç satırı) | yok (main'e) |

Dal 2'deki "YIL-TEMSİLÎ BORÇ 556 > 436" uyarısı: **`origin/main`de de aynı** (taban ölçümü: "556 YIL-TEMSİLÎ BORÇ") ⇒ bu dalın
getirdiği bir şey değil. (Dal çatışma yüzünden ölçülemedi; 556 taban çizgisi bilgisidir.)

## 3. Dallar arası çatışma (git merge-tree, ikili)
Çıplak `BORC-DEFTERI.md` hemen her çiftte çatışıyor: **bütün dallar dosyanın sonuna (satır ~1782/1783) ekleme yapıyor**
⇒ sondan-ekleme çatışması, çözüm = iki taraf da korunur (birleşim). Push kapısı bunu "GERÇEK VERİ ÇATIŞMASI" sayıp **çıkış 4** verir
(dal 2'de görüldü). Bunun dışında gerçek kesişenler:

| Çift | Dosya | Not |
|---|---|---|
| 2 + 4 | `arac/girdi_listesi.py`, `index.html` (+BORC) | ikisi de listenin sonuna/`<script>` satırına ekliyor; birleşim: iki satır da kalır |
| 3 + 4 | `data/yerlesimler_gamerika.js` (+BORC) | iki dal aynı dosyaya dokunmuş; hunk'lar aynı yerde — elle bak |
| 1,3,6,8 + diğerleri | yalnız BORC-DEFTERI.md | birleşim |

`yerlesimler.js` beş dalda (1,2,3,5,6) değişiyor ama **farklı hunk'lar — otomatik birleşiyor** (merge-tree uyarmadı).
`arac/denetle.py` yalnız dal 3'te. Motor dosyalarına (uret_petek/renkler/girdi/motor_onbellek) hiçbir dal dokunmuyor (`arac/girdi_listesi.py`
motor tuzu değil, ayrı dosya).

## 4. Önerilen sıra ve çözüm planı
1. **Dal 7 (mobil arayüz)** — tek dal olarak en temiz: `denetle_yayin` temiz, çatışma yok, veriye dokunmuyor.
2. **Dal 8 (bosna rapor)**, **dal 1**, **dal 6**, **dal 5** — çatışmasız (yalnız BORC sondan ekleme); her biri bir öncekinin üstüne rebase edilirken
   `BORC-DEFTERI.md` **birleşim** (iki tarafı koru) ile çözülür.
3. **Dal 3** — `BEKLENEN_SAHIPSIZ` 220 ile birlikte; dal 1/5/6 sahipsizi artırmıyor (202), yani sıra fark etmez ama dal 3'ün tavanı tek başına doğru (220=220).
4. **Dal 4** — dal 3'ten sonra: `yerlesimler_gamerika.js` hunk çatışması (3+4) elle çözülür; ayrıca **`py arac/paketle.py yenile` + `surum_damgala.py` şart**
   (denetle_yayin PAKET BAYAT dedi). Dal 4 `index.html` değiştirdiği için kapı `denetle_yayin` koşturur ⇒ paket bayatsa durur.
5. **Dal 2 (goofy-panini)** — son: main'in 10 gerisinde; önce `origin/main`e rebase (BORC birleşimi), sonra dal 4 ile `girdi_listesi.py`+`index.html`
   satır-ekleme çatışması (birleşim). Rebase'ten sonra kapı yeniden sınanmalı (dal çatışma yüzünden hiç ölçülemedi).

**Öneri (BORC çatışmasını kökten çözmek):** `.gitattributes`e `BORC-DEFTERI.md merge=union` — sondan-ekleme çatışması kendiliğinden birleşir, kapı çıkış 4
vermez. Ben eklemedim (kural/deftere dokunuş karar işi — KASA/Emre).

Paket bayatlığı notu: dal 1,3,5,6 `yerlesimler_*.js` değiştiriyor; ben `paketle yenile` doğruluğunu dal 4 dışında ölçemedim (`paketle.py durum` bayatlığı
söylemiyor; kontrol `denetle_yayin`de). Kapı bu dallarda `denetle_yayin` koşturmaz (site dosyası yok) — ama birleşik demette dal 4 ya da 7 ile birlikte
gidince koşar ⇒ **demet itilmeden önce `paketle.py yenile` + `surum_damgala.py` koşturulmalı.**

## 5. KASA'nın sırası (bakılan, dokunulmayan)
`origin/main`de zaten VAR: `emrelic-kron-bosluk-1219`, `havva-kunye-uc-1219`, `havva-hakem-1219`, `havva-devletsiz26-1219`, `havva-dogu-avrupa-1219`,
`havva-italya-*-1219`, `havva-japonya-kaynak-1219`, `havva-kalan-kaynak-1219`, `havva-hint-akdeniz-kaynak-1219`, `havva-ozkaynak-1219`, `havva-lahsa-es-1219`,
`havva-kunye-kaynak-1219` ve 1217–1218 `havva-*` dallarının çoğu (içinde, ileri=0).
**Eksik (main'de değil):**
- `origin/umit-kron-bosluk-1219` (4 commit: kronoloji BOŞLUK DALGA 1 ve 2, odak yer_id düzeltmesi, mecklenburg künye aşımı) — **aday**.
- `origin/havva-kosu1219-veri-1218` (10 commit; ucu: borç/hakem satırları), `origin/havva-taninma-1218` (2), `origin/havva-taninmayan-1218` (1),
  `origin/havva-teyit-1216-2/-3`, `origin/havva-teyit2-1216-7`, `-r8…r12`, `origin/havva-hakem-1217/2/3` (1217), `origin/havva-p6-*`, `origin/havva-gb-tur-1215` (28) vb.
  eski ve çok yaşlı dallar: bayat olabilir, tek tek ölçülmedi (KASA'nın kendi sırası).
- `origin/koordinasyon` (343 commit ileri): ayrı hat, `main`e itilen dal değil.
Hepsi KASA'nın sırası; ben dokunmadım.

## 6. Açık engeller
1. **Değişmez 8 Mac'te ölçülemiyor** (GEOS TopologyException, `origin/main`de de) — gerçek kapı KASA'da koşmalı, ya da Emre `--olculemedi-kabul` kararı verir. Gerekçe önerisi: aynı hata tabanda da var, dallar farkı artırmıyor — ama bu Emre/KASA'nın kararıdır.
2. Dal 4: `paketle.py yenile` + `surum_damgala.py` eksik (denetle_yayin PAKET BAYAT).
3. Dal 2: main'e rebase + BORC birleşimi + dal 4 ile satır-ekleme birleşimi; kapıda hiç ölçülmedi.
4. Dal 3+4: `yerlesimler_gamerika.js` elle birleşim.
5. Hiçbir şey itilmedi; dalları `origin`e itmek ve gerçek `main` push'u **Emre'nin kendi ekranında vereceği açık onayı** ister.
