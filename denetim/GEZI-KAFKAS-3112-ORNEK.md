# Kafkasya gezisi — kesin bulguların örneklemi (KASA, 31.12.2026)

Öbek 1-2'nin 24 kesin bulgusundan rastgele 5'i (tohum 31122026) veride yeniden sınandı. Ağaç: main 5a5515234.
Sonuç: **5/5 veri olgusu doğru.** Üçünde düzeltmeden önce yapılacak iş var.

| # | Bulgu | Veride ölçülen | Düzeltmeden önce |
|---|---|---|---|
| 1 | m-015569 (1854-05-01): Osmanlı Sohum'a girdi, harita Rus | Sohum `s:` rusya 1810-07-11 → 1917-03-15; `isg:` yok, Sohum yamalarında da yok (data/yerlesimler.js:691) | Giriş ve çıkış günü kaynağı gerekir; maddenin kendisi "TDV gün vermez" diyor |
| 2 | m-027679 ve m-039417 (1858-01-01): Svaneti'nin kaldırılması iki madde | İkisi de var, aynı olay (data/devletler.js:18761, data/kronoloji_sinir_asya.js:130) | Sitede ikisinin birden göründüğü ölçülmedi: js/app.js aynı günde başlık köküne göre tekilleştiriyor |
| 3 | İmereti 1804 (m-026781, m-622001), Megrelya 1803 (m-026755, m-014434) ve 1867 (m-027664, m-015868) çiftleri | Altı kayıt da var, çiftler aynı gün ve aynı olay | 2 ile aynı: ekranda görünürlük ölçülmedi |
| 4 | İsmail'in 1856-1878 etiketinde açıklama metni | `k:` alanında aynen duruyor (data/yer_yama_vassal_kid_0906.js:133) | Yok; aynı alan Kahul ve Bolgrad'da da bakılmalı (satır 397-398) |
| 5 | Svaneti'de Rus himayesi maddesi var, künyede `tabi:` yok | Doğru (data/devletler.js:18756-18761) | m-027310'un kaynağı Royal Ark ve Vikipedi: kaynak kuralına göre yetersiz. Önce akademik kaynak |

Örneklem hükmün geri kalan 19 bulguda da doğru olduğunu kanıtlamaz; her düzeltme kendi satırını yeniden sınamalıdır.
Yer düzeltmeleri koşu 1231'e yetişmez; 1231'den sonraki ilk tam koşuda görünür.
