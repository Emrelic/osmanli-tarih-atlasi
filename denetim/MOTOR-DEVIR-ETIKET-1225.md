# MOTOR-DEVIR-ETIKET — "dama tahtası" yaması (post-it #376) · ONAYLANDI (Emre, 25.12.2026), bir sonraki tam inşayı bekliyor

Tarih: 25.12.2026 · Makine: MAC · Yama: `denetim/MOTOR-DEVIR-ETIKET-1225.diff` (`git apply --check` temiz)
Bayrak: `MOTOR_DEVIR_ETIKET=1`; varsayılan kapalı.

## Belirti
1453-05-29, Belgrad'ın güneyi: Macar rengi içinde 0,05°'lik (motorun hücre boyu) Sırp renkli kareler.

## Kök neden
`petek_epok` (YÜRÜYÜŞ dalı). O gün sahnede olmayan yerleşimin toprağı komşulara dağıtılırken yalnız o
yerleşimin hücreleri doğru etiketleniyor. Çevredeki etiketsiz hücreler 3 tur `maximum_filter` ile
dolduruluyor; bu, coğrafyaya bakmadan **listede sıra numarası en büyük olan** komşuyu seçiyor. Peteğin
poligonu sadeleştirildiği için hücrelerinden biraz taşar; taşan şerit bu yanlış etiketleri alır.

Ölçüm: aynı günün ızgara sahipliğinde Belgrad–Grocka sınırı kare içermiyor; kareler yalnız poligona çevrilince
çıkıyor. Kök neden **yerleşim eksikliği değildir** (post-it'teki ilk iki yanıtta yazılan teşhis yanlıştı).

## Çare
Etiketsiz hücre önce ızgaranın o günkü gerçek sahibini alır; o da yoksa (kıyı) en yakın etiketi.

## Sınav
Motorun ayrı kopyası, yalnız Balkan penceresi (16-25D, 41-48K; 260 nokta), KOSU-YAYIN'daki tek harita bayrakları.
Bugünkü kod sitedeki dama tahtasını aynen üretti. Kopuk parça = 0,05-60 km².

| Ölçü | Bugün | Yamayla |
|---|---|---|
| Belgrad çevresi 1453, devlet renginde kopuk parça | 8 | **0** |
| Pencere 1300, devlet kopuk parça | 15 | 6 |
| Pencere 1453 | 23 | 6 |
| Pencere 1600 | 11 | 5 |
| Pencere 1800 | 11 | 6 |
| Pencere 1912 | 13 | 4 |
| Petek kopuk parça (1453) | 62 | 28 |
| Boyanan toplam alan (1453, km²) | 493.991 | 493.973 |

Bayrak kapalıyken yamalı dosya bugünkü sayıları aynen verdi.

## Sınır ve açık kalanlar
- Dünya ölçeğinde ve `petek_epok`tan sonraki adımlarda (kapatma, kıyı, dolgu, sınır kısıtı) **sınanmadı**.
- Kalan 4-6 kopuk parçanın nedeni incelenmedi (gerçek enklav/ada olabilir).
- Sınır basamaklı/köşeli kalıyor: devir payı yaslama ve Chaikin'den geçmiyor. Bu ayrı bir iyileştirme konusu.
- 18 km² boyasız kalıyor (pencerenin %0,004'ü); tam koşuda Değişmez 1 ile ölçülmeli.
- Motor dosyası değiştiği için önbellek tuzu değişir ⇒ tam inşa (7-8 saat). Emre kararı: ayrı koşu açılmaz,
  bir sonraki tam inşaya katılır.
