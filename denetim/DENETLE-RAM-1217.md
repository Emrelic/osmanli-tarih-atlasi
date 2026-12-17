# Denetleme daha az bellek harcasın (17 Aralık 2026)

İstek (Emre): denetleme yalnız ilgili bölgenin ve zamanın haritasını belleğe alsın.
Ölçüm: MacBook Air (16 GB), `b614356fb` ağacı, süreç ağacının RSS'i 0,25 sn'de bir.
KASA'da ölçülmedi: kapının orada hangi adımda kesildiği bu belgede **bilinmiyor**; aşağıdaki
üç adımın üçü de 4 GB üstündeydi, yani her biri kesilme adayıydı.

## Önce / sonra (tepe bellek · süre)

| Adım (kapının sırasıyla) | Önce | Sonra |
|---|---|---|
| `coz-c` devletler_harita | 4,0 GB · 24 sn | 1,1 GB · 10 sn |
| `denetle.py` (tam kip) | 6,05 GB · 181 sn | 1,19 GB · 151 sn |
| `denetle_yayin.py` | 4,6 GB · ~100 sn | 1,38 GB · 98 sn |
| `denetle.py --yerel`, harita ve hat değişmemiş | — | 0,65 GB · ~88 sn |
| `denetle.py --yerel`, 60 hat + 1 bölge değişmiş | — | 0,92 GB · 100 sn |
| `denetle.py --yerel`, ilk koşu (önbellek boş) | — | 1,55 GB · 151 sn |

İlk satırdaki 1,55 GB, 3b'nin öne alındığı son sürümde bozuk önbellekle ölçüldü.

## Belleği ne yiyordu

- `coz-c`: 24 milyondan fazla sayıyı Python listesinde tutuyordu.
- `denetle`: 484 MB'lık haritayı **iki kez** (Değişmez 8 ve 3b) Python listesine açıyordu.
  Öteki bütün değişmezler birlikte ~0,45 GB.
- `denetle_yayin`: aynı dosyayı yalnız bir damga satırı ya da satır başı için baştan sona
  metin olarak belleğe alıyordu (üç soruda).

## Ne değişti

- `arac/govde_oku.py` (yeni): harita noktaları nokta başına 8 bayt (int32), dosya pencereyle
  okunur, iki denetim aynı kopyayı paylaşır. Bölge + gün süzgeciyle kısmi okuma yapabilir.
- `arac/kodla.py`: `coz-c` ve yayın kapısının kodlama sınavı halkaları birer birer çözer.
- `arac/denetle.py`: Değişmez 8 iki adım: geometri (harita) ve ad (güncel yerleşim verisi).
  3b ölçümü 8'in hemen ardına alındı; baskı sırası aynı.
- `arac/denetle_yayin.py`: damga ve satır başı akışla okunur.
- `arac/yerel_onbellek.py` (yeni) ve `denetle.py --yerel`.
- Değişmez 2, tavanlar ve motor dosyalarına (`uret_petek`, `renkler`, `girdi`,
  `motor_onbellek`) dokunulmadı.

## `--yerel` nasıl çalışır

Git farkından bölge tahmini yapılmaz. Her hattın ve bölgenin ölçümü, girdilerinin içerik
özetiyle saklanır (harita dosyaları + ölçen kod ve eşikler + hat kaydı + iki yakanın kimliği).
Girdi değiştiyse o hat yeniden ölçülür ve haritanın yalnız o kutusu ve günleri yüklenir.
Tavan kıyası ve çıkış kodu saklanmaz. Önbellek makineye özgüdür, ortak git dizinindedir.

| Değişmez | Yerel olabilir mi | Neden |
|---|---|---|
| 8a geometri, 8b | Evet, hat/bölge bazında | Girdisi yalnız harita ve o hat; kutu + gün yeter |
| 8a yer adı | Her seferinde bütün | En yakın yerleşim kutunun dışında olabilir; ucuz, harita istemez |
| 3b binme | Ya hep ya hiç | Bütün dünyada 51 gün; harita değişmedikçe sonucu aynı |
| R rötuş | Bugün 0 kayıt | Kayıt varsa harita tam yüklenir; yerele bağlanmadı |
| 1, 1b, 2, 2s, 2t, 4, 5 | Bütün veri | Haritayı okumaz; sayaçlar dünya toplamıdır, madde başka bölgeden kapatabilir |
| 3, 7, 7e, konum | Bütün veri | Komşuluk (Delaunay/Voronoi) tek nokta eklenince uzakta da değişir; harita istemez |

Yeni koşu haritayı değiştirir ⇒ hepsi yeniden ölçülür; kazanç veri ve hat düzeltmelerindedir.

## Kanıt

"Aynı" = `--ayrinti` çıktısı satır satır (13.579 satır; yalnız süre ve gövde damgası hariç).

| Sınav | Eski tam kip | Yeni |
|---|---|---|
| Temiz veri, tam kip | 0 | 0 · aynı |
| Temiz veri, `--yerel` boş ve dolu önbellek | 0 | 0 · aynı |
| 3 yerleşim bozuldu (ad, konum, sahip) | 0 | `--yerel` 0 · aynı (0 hat yeniden) |
| + 60 hat kaydı, 1 yakasız hat, 1 bölge, 1 tâbi penceresi | 1 (8a 1485/1274) | `--yerel` 1 · aynı (14.071 satır) |
| Bozukluk geri alındı | 0 | `--yerel` 0 · aynı |
| Hat değişti, ham harita yok / bozuk | — | `--yerel` 2 |
| Ham harita bozuk, tam kip | — | 2 |
| Önbellek dosyası bozuk | — | uyarır, yeniden ölçer, 0 |
| Güncel `main`e rebase sonrası, tam kip ve `--yerel` | 0 (6,4 GB) | 0 · aynı (14.084 satır; 1,22 ve 1,10 GB) |
| `coz-c` çıktısı (iki dosya) | — | bayt bayt aynı |
| Harita okuyucusu, bütün değerler | — | eşit |
| `denetle_yayin` (1199 satır), Değişmez 9, körlük sınavı | — | aynı |

Ham harita bozuk ama hiçbir hat değişmemişse `--yerel` 0 verir: ölçüm sitenin yüklediği
kodlanmış dosyalara bağlıdır, yereldeki ham kopyaya değil. Tam kip aynı durumda 2 verir.

## Ölçülemeyen

- KASA'daki (Windows) tepe bellek ve süre. Sınavların hepsi Mac'te koştu.
- Tam kapı (`push_kapisi.py`) uçtan uca koşturulmadı; adımları ayrı ayrı ölçüldü.
- `ARAC-ROTUS-SINAV-1006.py` bu ağaçta eski kodda da 2 veriyor (ölçemiyor); R'nin kayıtlı hâli
  bu yüzden sınanmadı.

## Emre'nin kararı

Kapı (`push_kapisi.py`) `--yerel` kullansın mı? **Önerim: şimdilik hayır.** Tam kip artık
1,2 GB ve kapının tam ölçmesi daha güvenli; yerel kip yaklaşık 1 dakika kazandırır. `--yerel`
yazıcı makinede ara denetim için hemen kullanılabilir. KASA yine kesilirse yeniden bakılır.
