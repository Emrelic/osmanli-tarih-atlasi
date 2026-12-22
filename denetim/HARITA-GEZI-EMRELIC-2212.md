# HARİTA GEZİSİ — EMRELİC — 22.12.2026 (1. aşama: mekanik tarama)

**Damga: KOŞU ÖNCESİ.** Canlı site (kronoatlas.com) eski koşu çıktısını gösteriyor; yeni koşu henüz inmedi.
Aşağıdakiler **şüphedir**, düzeltme kararı değildir. Atlasın kendi sınırı/günü referans sayılmadı.

## Yöntem (ve sınırı)
- Makine: EMRELİC, Chrome (Browser 2, Windows). Sayfa: `https://kronoatlas.com/`. Tarih, kaydırıcı (`#zaman`) ile verildi
  (`gunKonum(yilGun(YIL))` → o yılın 1 Ocak'ı).
- Okunan veri: haritanın o an çizdiği `devlet` kaynağı (`window.harita.getSource('devlet')`), MultiPolygon'lar.
- **Üst üste binme ölçütü:** bir devletin dış halka köşelerinden (halka başına ≤60 örnek) başka bir devletin
  içine düşen köşe sayısı. "Vuruş" = o sayı; "oran" = vuruş / örneklenen köşe. Köşeler komşu sınıra tam
  oturuyorsa yanlış alarm olabilir; ≥15 vuruş eşik alındı. Bu bir yaklaşıklıktır, alan ölçümü değildir.
- Tarihler: MS 1'den 1923'e 50 yıllık adım + 1281 + 1914 + 1923 (42 tarih). 2000 ve yıl yıl ince tarama **yapılmadı**.
- **Görsel doğrulama yapılmadı.** Ekran görüntüsü yoluyla sayfa defalarca takıldı; bu turda hiç ekran
  görüntüsü alınmadı (atlas-kaynaklar'a yazılmış dosya yok). Yani aşağıdaki her satır "ölçüldü, gözle teyit edilmedi".
- Bazı üst üste binmeler bilerek olabilir (hanedan/vasal kuşatması, manda, tartışmalı bölge): bunlar yine de
  listelendi, karar vermek bu raporun işi değil.
- Süre: sayfa 1500 sonrası yoğun tarihlerde bazı çağrıları 45 sn'yi aştı; sonuçlar betik bittikten sonra okundu.

## Sayımlar (sınıf başına)
| Sınıf | Sayı | Not |
|---|---|---|
| Üst üste binen renk | 98 ayrı devlet çifti (≥15 vuruş) | 42 tarihte tarandı; tablo 20 en ağır + tekrarlayanlar |
| `__BOSLUK__` deliği | **0** | 42 tarihin hepsinde 0 (ölçüm: kimliğinde BOSLUK geçen dolu çokgen) |
| Küçük alanlı parça (enklav/ada adayı) | ≥8 tarih, her birinde 8+ | Örn. yemen-zeydi, orkney-kontlugu, tamna, kedah-kadaram, anuradhapura, bosporos-krallik, rodos-polis, atropatene; adaysa teyit gerekir, ölçülmedi |
| Kenar komşuya oturmuyor / denize taşma / bozuk şekil | ölçülmedi | Görsel bakış gerek |
| Arayüz / tarih etiketi | 2 şüphe | Aşağıda B1, B2 |

## En ağır 20 bulgu (vuruş sırasıyla)
Tarih = o yılın 1 Ocak'ı. Konum = vuruşun en son görüldüğü köşe (boylam, enlem). Hepsi: KOŞU ÖNCESİ, şüphe.

| # | Tarih | Konum | Çift (A içinde B) | Vuruş / oran | Sınıf | Not |
|---|---|---|---|---|---|---|
| 1 | 1914-01-01, 1923-01-01 | 30.36, −15.64 | ingiliz-guney-rodezya ↔ portekiz-mozambik | 555 / 0,59 | üst üste binme | Rodezya sınırı Mozambik içinde; iki yılda da aynı |
| 2 | 1914, 1923 | −55.99, 2.14 | brezilya-cumhuriyeti ↔ oyana-trio-halklari | 263 / 0,24 | üst üste binme | Yerli halk bölgesi cumhuriyetle iç içe |
| 3 | 1500 | −9.15, 32.36 | portekiz ↔ merini | 218 / 0,31 | üst üste binme | Fas kıyısı |
| 4 | 1914, 1923 | −74.4, −48.62 | sili-cumhuriyeti ↔ arjantin-cumhuriyeti | 208 / 0,07 | üst üste binme | Patagonya, Ateş Toprağı |
| 5 | 1600, 1650 | 9.89, 45.35 | ispanya ↔ venedik | 178 / 0,09 | üst üste binme | Milano dukalığı / Venedik sınırı |
| 6 | 1923 | 11.14, 6.43 | ingiliz-nijerya ↔ fransa-cumhuriyet | 177 / 0,51 | üst üste binme | Kamerun/Nijerya sınırı |
| 7 | 1923 | 20, −22.02 | ingiltere ↔ guneybati-afrika-mandasi | 173 / 0,03 | üst üste binme | Namibya: manda ile İngiliz bölgesi |
| 8 | 1923 | 80.04, 44.79 | cin-cumhuriyeti ↔ sovyet-rusya | 168 / 0,09 | üst üste binme | Sincan–Kazakistan hattı |
| 9 | 1914 | 20.28, −22 | alman-guneybati-afrikasi ↔ ingiltere | 142 / 0,44 | üst üste binme | Aynı bölgede iki yön |
| 10 | 1400 | 35.08, 44.79 | cenova ↔ altinorda | 140 / 0,22 | üst üste binme | Kırım kıyısı (Kefe) |
| 11 | 1914 | 30.4, −16 | ingiltere ↔ portekiz-mozambik | 131 / 0,03 | üst üste binme | #1 ile aynı bölge |
| 12 | 1800–1900 | 7.7, 15.94 | tuareg-air ↔ agadez-sultanligi | 107 / 0,64 | üst üste binme | 3 tarihte sürüyor |
| 13 | 1600–1750 | 11.57, 44.17 | toskana ↔ papalik | 101 / 0,46 | üst üste binme | 4 tarihte sürüyor |
| 14 | 1600–1750 | 10.97, 44.27 | modena ↔ papalik | 96 / 0,43 | üst üste binme | 4 tarihte sürüyor |
| 15 | 1450 | 35.08, 44.79 | cenova ↔ kirim | 91 / 0,15 | üst üste binme | #10 devamı |
| 16 | 1750–1850 | 128.3, 41.58 | qing-hanedani ↔ joseon | 89 / 0,03 | üst üste binme | Kore–Çin sınırı |
| 17 | 1650 | 14.24, −9.46 | portekiz-angola ↔ ndongo | 87 / 0,31 | üst üste binme | Angola içi |
| 18 | 1250 | −7.2, 38.2 | portekiz ↔ kastilya | 86 / 0,24 | üst üste binme | İber sınırı |
| 19 | 1450 | 5.68, 51.43 | burgonya ↔ almanya | 84 / 0,29 | üst üste binme | Brabant |
| 20 | 1450–1750 | 12.9, 16.91 | tuareg-air ↔ kanem-bornu | 81 / 0,48 | üst üste binme | 6 tarihte sürüyor (en uzun süren) |

## Öteki bulgular (tekrarlayan, özet)
| # | Tarih | Konum | Çift | Vuruş / oran | Sınıf | Not |
|---|---|---|---|---|---|---|
| 21 | 550–900 | −89.8, 15.2 | copan ↔ quirigua | 36 / 0,49 | üst üste binme | 550'den 800'e kadar her taramada |
| 22 | 550–900 | 3.9, 50 | austrasia ↔ frank | 35 / 0,49 | üst üste binme | 550–900 |
| 23 | 1350 | 39.65, 56.57 | nijni-novgorod-suzdal ↔ moskova | 74 / 0,49 | üst üste binme | |
| 24 | 1350 | 52.55, 35.85 | ilhanli ↔ serbedariler | 70 | üst üste binme | İran, Serbedar emirliği (Sebzevar) |
| 25 | 1300 | 33.42, 39.18 | selcuklu ↔ ilhanli | 69 | üst üste binme | Anadolu; Osmanlı çekirdeği çağı |
| 26 | 1281 | 32.4, 41.66 | cenova ↔ selcuklu | 62 | üst üste binme | Karadeniz kıyısı, Samsun/Sinop |
| 27 | 1550 | 3.83, 44.92 | orange-prensligi ↔ fransa | 77 / **1,00** | üst üste binme | Tüm örnek köşeler Fransa içinde; belki ayrı şeyin içi |
| 28 | 750 | 58.25, 37.2 | emevi ↔ abbasi | 34 | üst üste binme | Abbasi devrim yılı; geçiş olabilir |
| 29 | 650 | 58.25, 37.2 | sasani ↔ hulefa-yi-rasidin | 38 / 0,18 | üst üste binme | |
| 30 | 1923 | Ankara çevresi | osmanli ↔ tbmm-turkiye | 8 / 978 köşe | üst üste binme | Osmanlı çerçevesinin köşeleri TBMM içinde; düşük, geçiş yılı |

(Oran bilinmeyen satırlarda yalnız vuruş yazıldı.)

## Modern sınırlar (1900 sonrası) — 2. aşama, KOŞU ÖNCESİ
Tarihler: 1914, 1923 (yukarıda), 1950, 2000. 1930–1990 ve 2010–2020 henüz taranmadı. `__BOSLUK` = 0.
| # | Tarih | Konum | Çift | Vuruş | Sınıf | Not |
|---|---|---|---|---|---|---|
| M1 | 1950 | −117.09, 32.4 | meksika ↔ abd | 240 | üst üste binme | Meksika–ABD sınırı |
| M2 | 1950 | 22.56, 11.83 | fransiz-ekvator-afrikasi ↔ ingiliz-sudani | 237 | üst üste binme | Çad/Darfur hattı |
| M3 | 1950, 2000 | −74.58, −50.1 | arjantin ↔ sili (iki yönlü) | 203/202 | üst üste binme | Patagonya buzulları/Ateş Toprağı; 1914'ten beri aynı |
| M4 | 1950, 2000 | −69.62, −11.04 | brezilya ↔ bolivya | 202/201 | üst üste binme | Acre hattı |
| M5 | 2000 | −55.37, −23.98 | paraguay ↔ brezilya | 121 | üst üste binme | Paraná/Itaipu |
| M6 | 2000 | 113.73, −26 | avustralya ↔ pilbara-murchison-aborijin | 115 | üst üste binme | Halk bölgesi ülkenin içinde; bilerek olabilir |
Not: Aynı Şili/Arjantin ve Brezilya/Bolivya çiftleri 1914'ten 2000'e değişmeden sürüyor → büyük olasılıkla tek bir kalıcı kayıt hatası, kronolojik bir hata değil.

## Arayüz / etiket
| # | Tarih | Gözlem | Sınıf |
|---|---|---|---|
| B1 | 1350-01-01 girilince | Başlık "1349" gösterdi (ilk turda, görüntüde). Sonraki turda aynı tarih "1 Ocak 1350" gösterdi → **tekrarlanamadı**; tarih kutusundan girişte olabilir | arayüz/tarih etiketi |
| B2 | 50, 150, 300, 400, 500, 750, 850, 950 | Kaydırıcıyla yıla gidilince başlık "MS 49 / 149 / 299 / 399 / 499 / 749 / 849 / 949" yazıyor (1 yıl eksik). Muhtemelen benim `round()` ile verdiğim konumdan; sayfa hatası olabilir, olmayabilir | arayüz/tarih etiketi (şüphe, kendi ölçümümden karışmış olabilir) |

## Ölçülmeyenler
- 2000 ve 1914'ün ince taraması; bulgu çıkan aralıklarda yıl yıl tarama.
- Görsel doğrulama (Osmanlı, Rusya, Avusturya, İran, Fransa, İngiltere sırasıyla).
- Kronoloji maddesinin günü ve +1 günü karşılaştırması (Osmanlı çekirdeği).
- Kenar eşleşmesi (komşusuyla örtüşmeyen kenar), denize taşan açık poligon.
- Bir "boşluk" (hiç sahibi olmayan kara) ölçütü: yalnız kimliği `__BOSLUK__` olan çokgenler sayıldı; sahipsiz kara ölçülmedi.
