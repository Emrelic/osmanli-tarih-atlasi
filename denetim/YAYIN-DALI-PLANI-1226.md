# Yayın dalı planı (26.12.2026) — HAZIR, yerelde sınandı; canlıya GEÇİLMEDİ

Karar: `VERITABANI-REFORM-KARARI-1225.md` 3. karar (aynı depoda ayrı dal; yeni depo/alan adı yok).

## Tasarım
- Dal: `yayin` — **yetim** (üst commit yok), her yayında **tek commit**'e yenilenir. Blob'lar `main`dekilerle aynı
  olduğundan depoya ~0 bayt ekler (yerel ölçüm: yeni blob yalnız boş `.nojekyll`; ağaç/commit nesneleri birkaç MB).
- İçerik: `arac/yayin_paketle.py` allowlist'i (index.html, sw.js, manifest, CNAME, robots, sitemap, `css/ js/ data/
  assets/ forum/ m/ en/ tarih/ devlet/ kisi/ sehir/ gizlilik/ img/`) **eksi tam havuzlar**
  (`devlet_parcalar*.js`, `donem_parcalar.js`, `dolgu_parcalar*.js`). Geliştirme, denetim, arsiv, veri-kaynak, arac,
  dersler dışarıda. `.nojekyll` eklenir.
- Betik: `py arac/yayin_dali.py` — HEAD'in git ağacından (working tree'ye bağımlı değil) geçici indeksle kurar;
  `--kuru` yalnız ölçer · `--cikar <klasör>` yerel sunucu için açar · `--it --onayli` yalnız `yayin` dalına
  `--force-with-lease` iter. Aynı main ⇒ aynı tree ⇒ "değişmedi" (idempotent, ölçüldü: ikinci koşu commit eklemedi).
- `?v=rNN`: betik index.html'e **dokunmaz**; damgalar ve `window.SURUM` main'de push kapısı (`surum_damgala --yayin`)
  tarafından yazılıdır. Betik SURUM'u okur, index.html'in istediği her `js/css/data` dosyasının dalda olduğunu sınar
  (eksik ⇒ çıkış 2, dal yazılmaz).
- Kapıya bağlama (YAPILMADI, Emre onayı sonrası): `push_kapisi.py` `main` push'u + geri okumadan sonra
  `yayin_dali.py --it --onayli` çağırır. Pages kaynağı çevrilene kadar dal yalnız yedek/önizlemedir.

## Boyutlar (main 693126fc9, SURUM r21339)
| | MB |
|---|---|
| origin/main izlenen ağaç (reform belgesi, 25.12) | 1288 |
| Pages'in bugün yayınladığı küme (`yayin_paketle`, tam havuzlar dâhil) | 769 |
| **yayın dalı** (tam havuzlar hariç; 27.268 dosya + `.nojekyll`) | **604** (diskte 677) |
| Pages sınırı 1 GB; kendi payımız `SINIR_MB`=900 | pay 296 MB |

## Depoyu 1 GB altına indirme — dürüst durum
- Pages'in 1 GB'ı **yayınlanan site** içindir: yayın dalı ile 1288 → 604 MB, sınır sorunu çözülür (geçmişe dokunmadan).
- **Depo (git nesneleri) 1,37 GB'dan küçülmez:** geçmiş silinmeden eski blob'lar kalır. GitHub'ın depo boyutu uyarısı
  yumuşak sınırdır; yayın dalı depoyu büyütmez. Küçültme yalnız geçmiş yeniden yazımıyla (BFG/filter-repo) olur —
  **Emre kararı, yapılmadı.** Büyümeyi yavaşlatan önlemler (hiçbiri geçmişe dokunmaz): üretilmiş büyük dosyaları
  (`dolgu_*`, `devlet_parcalar*`) her koşu inişinde değil yalnız içerik değişince commit'lemek (dilimlerin damgası
  içerikten türüyor: değişmeyen dilim yeni blob üretmez); `denetim/` teslimlerini (424 MB, izlenen 34 MB şimdi) büyük
  ekleri repo dışına koymak; yeni 1 MB+ yedek/ara dosya yok.

## Yerel sınav (26.12.2026, Mac, Browser paneli, `python -m http.server`)
- Dal açıldı (`git archive`), sunucu günlüğü: 897 istek **tamamı 200/304, 404 yok**; 149 dilim isteği.
- Haritada yılları dolaştım (zaman sürgüsü 50k→999k): çizilen özellik sayısı 6, 45, 50, 50, 51, 27 — harita ve
  kronoloji çalışıyor; konsolda yalnız unpkg `maplibre-gl.css` hatası (ağ).
- Tam havuz (`devlet_parcalar` vb.) hiç istenmedi. **Ölçülmeyen:** `?parca=0` yolu (bu pakette 404'tür),
  telefon/yavaş ağ, canlı Pages'te yayın dalı, servis işçisi önbelleği geçişi, sitemap/SEO sayfaları tek tek.

## Emre'den beklenen onaylar (kendi ekranında)
1. `origin/yayin` dalını ilk kez itmek (`py arac/yayin_dali.py --it --onayli`; force yalnız yayin dalına).
2. Pages kaynağını `main` → `yayin` (kök `/`) çevirmek (geri dönüş: kaynağı `main` yapmak).
3. `push_kapisi.py`'ye her `main` push'unda yayın dalı yenileme adımının eklenmesi.
4. Geçmiş yeniden yazımı (depoyu küçültmek için) — istenirse ayrı karar.
