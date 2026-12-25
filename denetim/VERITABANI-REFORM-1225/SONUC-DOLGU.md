# Dolgu paketi: sonuç (25 Aralık 2026, Mac, dal `claude/bold-turing-e9b9e2`)

Karar: `denetim/VERITABANI-REFORM-KARARI-1225.md`, iş sırası 1. madde.

| Kabul ölçütü | Sonuç |
|---|---|
| a. Telefon ilk ziyareti ≤25 MB | **Türkiye açılışında (29 Mayıs 1453) sağlandı:** `olc.mjs telefon` canlı 70,1 → yerel 22,3 MB. O sayaç servis işçisinin isteklerini görmez; sunucuda sayınca 69,9 → 23,5 MB, dış adresler dahil ~24,0. **Başka ülkelerde sağlanmadı** (aşağıda) |
| b. Dilimlerin birleşimi = bölünmemiş dolgu | 172.752 kayıt ve 161.148 halka birebir (`denetle_dilim.py`); yalnız dilimlerden kurulan `dolgu.js` özgün sha256'yı tutuyor. Bilerek bozulan iki kopyayı sınav yakaladı |
| c. Harita aynı | 10 farklı gün + geri dönüş (MÖ 3000 … 1999): haritaya yazılan dolgu verisi, sırasıyla, birebir (`kiyas.mjs`). Ekran görüntüleri: piksel farkı, eski siteyi kendisiyle kıyaslayınca çıkan farkla aynı büyüklükte (arayüz kutusu, etiket yerleşimi) |
| d. ≤50 MiB | Bu paketin dosyalarında en büyüğü `devlet_parcalar.js` 48,0 MiB |
| e. Denetim | `denetle.py` 0 · `denetle_yayin.py` 0 (tam, ham dosyalar çözülmüş) |
| f. İdempotent | `py arac/kodla.py bol data` art arda: bayt farkı yok |

**Ölçüm koşulu:** "sonra" yerel sunucudandır (gzip 6; `dolgu_ust.js` canlıda 1.404.797, yerelde 1.390.668 bayt,
yani yerel ~%1 iyimser). Süreler canlıyla kıyaslanamaz.

**Dönen ziyaretçi:** tek dosyası değişen yeni yayın benzetiminde 54,2 → 0,8 MB. Kazanç, servis işçisinin deposu
dolduktan sonra (ikinci ziyaretten itibaren) başlar. `data/damga_dizin.json` dosyasını yalnız push kapısı yazar.

## Tutmayan ve açık kalan

- **Açılış günü geç olan ülkeler 25 MB'ı aşıyor:** ABD (4 Temmuz 1776) 28,8 MB · Almanya (18 Ocak 1871) 35,9 MB
  (dış adresler dahil). Rusya (1380) 25,5 MB. Almanya'da dolgu payı 3,5 MB; en büyük kalem devlet gövdesi dilimleri
  (8,6 MB), sonra `paket_*` 7,7 ve ek okuma 4,7. Devlet dilimini 8 yerine 4 yıldan başlatmak yalnız ~2,5 MB
  kazandırır (hesap); yetmez.
- Bölünmemiş dolgu havuzu depoda duruyor (araç girdisi ve `?parca=0` yedeği) ⇒ yayın, 2. iş inene kadar ~76 MB büyür.
- Oynatırken yıllar hızlı geçerse dolgu dilimi inene kadar o yılın dolgusu gecikir (devlet gövdesindeki gibi).
- Gerçek telefonda ve canlıda ölçülmedi.
- `odak_olc.py --yay-dogrula` çalışmıyor ("devletKutusu is not defined"): `main`deki `odak_cozum.js` bu işlevi
  almıyor, bu paketle ilgisi yok.

## İniş

Araya koşu inişi girerse: havuz dosyalarını `main`den al, `py arac/kodla.py bol data`, `py arac/surum_damgala.py`.
Kapı `--uretilen-onay` ister. Motor tuzu dosyalarına dokunulmadı.
