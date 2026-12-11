# ARAYÜZ DENETİMİ 1211 — site işleyişi (ortak dosya: Antigravity yazar, Opus doğrular/düzeltir)

Kapsam yalnız sitenin teknik işleyişi. Dal `arayuz-denetim-1211`, `main`e itme yok.

## Ölçümler (EMRELIC oturumu, 11.12 gece, yerel `py -m http.server`, statik; TARAYICI GEZİNTİSİ YAPILMADI)
| Ölçüt | Değer |
|---|---|
| index.html | 184 KB, `lang="tr"`, viewport var |
| Yerel kaynak / 404 | 301 / 0 hata |
| Ham toplam indirme | 48,4 MB (sıkıştırmasız yerel sunucu; yayında gzip farkı ölçülmedi) |
| En büyük | devlet_harita_ust.js 6,1 MB · paket_05 5,9 MB · paket_09 3,7 MB · paket_31 3,4 MB · bolge_pencere 2,9 MB · paket_28 2,3 MB |
| `<script>` | 297, hiçbirinde `defer`/`async` yok (senkron, ayrıştırmayı bloklar) |
| js/*.js sözdizimi | 29 dosya `node --check` temiz |
| img alt'sız / etiketsiz button | 0 / 0 (55 button) |
| Dış kaynak | unpkg (maplibre 5.24.0 sabit), jsdelivr (polygon-clipping 0.15.7 sabit) |
| Geliştirici kipi | `?gelistirici=1`/Ctrl+Alt+G; `tokenSor()` kapısı var (yetkisiz erişim denenmedi) |

## Bulgu tablosu
| no | ekran | adım | beklenen | görülen | durum | kim düzeltti |
|---|---|---|---|---|---|---|
| A-1 | ilk açılış | sayfa yükle | kaynaklar paralel/ertelenmiş | 297 senkron script, 48 MB ham | AÇIK, ölçülmedi (gerçek ms yok) | — |
| A-2 | tüm UI | tarayıcı gezintisi | düğme/mobil/koyu-açık denetimi | Chrome eklentisi bağlı değildi: DENENMEDİ | AÇIK | — |
| A-3 | forum/giriş/panel | test hesabıyla yerelde | oturum, hata mesajı, çıkış | DENENMEDİ | AÇIK | — |

Kural: canlıda hesap/gönderi/post-it yok; gerçek parola yok; veri dosyası değişmez.
