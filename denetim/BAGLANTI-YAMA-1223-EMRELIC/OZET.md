# Kaymış `olay` bağları yaması — 23 Aralık 2026, EMRELİC

Girdi: `origin/tutarlilik-emrelic-1223` → `baglanmayan.tsv` (306 bağ: a 224 · b 66 · c 16).
Güncel `origin/main`de (`1ec8ef30e`) yeniden koşuldu, sayılar aynı. `data/` değiştirilmedi, web
araştırması yapılmadı. Eşleşme kuralı `js/app.js` `_ekBagEslesir`: gün birebir aynı, `|` sonrası
maddenin başlığında geçer.

## Sonuç

| Dosya | Satır | İçerik |
|---|---|---|
| `kesin.tsv` | 205 | a'dan 197 (14'ünde hedef elle değiştirildi), b'den 4, c'den 4 |
| `belirsiz.tsv` | 27 | a'nın kalanı: en yakın aday ve neden |
| `yok.tsv` | 66 | b'nin tamamı: 54 madde yok · 8 gizli madde · 4 aslında madde var (kesin'de) |
| `kaldir.tsv` | 16 | c'nin tamamı: 9 KALDIR · 4 kaldırma, düzeltilir (kesin'de) · 3 kaldırma, madde eksik |

`kesin` gün durumu: aynı gün 150 · bağ yıl/ay hassasiyetli 31 · gün farklı 24 (açıklaması
`aciklama` sütununda). `yeniyle_tutan_madde` > 1 olan 7 satırda aynı günde aynı başlık parçasını
taşıyan birden çok madde var (aynı olayın kopya maddeleri).

## Girdideki öneriler hakkında

Otomatik `oneri` sütunu olduğu gibi uygulanmamalı. Örnekler: Panipat 1526 bağına I. Kosova, Mir
Zarif 1637 elçiliğine 1538 Diu kuşatması önerilmiş; Uzun Hasan – Ebû Saîd bağı Karakoyunlu'nun
sonuna gitmiş. b ve c sınıfında da aynı günlü maddesi duran 8 bağ vardı.

## Karar isteyenler

- **Patrona Halil (10 bağ, belirsiz):** kartlar hakem kararıyla 28 Eylül 1730'a taşınmış, madde
  25 Eylül'de duruyor. Öneri: bağları değil maddenin gününü düzeltmek (kırılma ve kopya
  maddelerle birlikte).
- **Madde eksik (3 bağ, `kaldir.tsv`):** 19 ve 23 Kasım 1942 (Stalingrad), 12 Mart 1917.
- **Rehine krizi (belirsiz):** 7 Nisan 1980'de ilişkiyi kimin kestiği kartla maddede ters.

## Doğrulama

- `uygula.py --kuru`: 205 satırın 205'i birebir bulundu, 0 eksik, 49 dosya; 1 satırda dizgi kartta
  birden çok geçiyor; 2 satırda yeni dizgi kartta zaten olacağı için eskisi silinir.
- Scratchpad kopyasında `--uygula` sınandı: 49 dosyanın tümü `node --check`ten geçti.
- Her yeni dizginin hedef maddeye düştüğü betikle doğrulandı.
- 25 rastgele `kesin` satırı (tohum 1223) kart metni + madde gövdesiyle elle bakıldı: **25/25**.
  Sınır: bakan aynı oturum; bağımsız göz değil. a'nın 224 satırı da kart özeti + madde başlığı ve
  gövde başıyla tek tek okundu, ama tam metinler okunmadı.
- "Kesin" bağın doğru maddeye gittiği anlamına gelir; maddedeki tarihin doğru olduğu ölçülmedi.

## Uygulama (bu gece çalıştırılmadı)

`py -X utf8 denetim/BAGLANTI-YAMA-1223-EMRELIC/uygula.py --uygula`, ardından
`py arac/paketle.py yenile`, `py arac/surum_damgala.py`. `kaldir.tsv` betikle uygulanmaz.
