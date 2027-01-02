# Koşudan önce yapılacaklar (2 Ocak 2027)

`denetim/MOTOR-LISTE*` dosyalarının (29 dosya) özeti. Koşu 1231'den sonraki ilk tam koşu içindir.
Sıra etki ve riske göredir. Burada hiçbir motor dosyası değiştirilmedi.

- 1, 2, 4, 5 ve 6 motor tuzunu değiştirir: **tek pencerede** girmeli, sonra tam yeniden inşa gerekir.
- "Ölçülmedi" yazan etki ve riskler tahmindir. Koşu 1231 ölçümleri dolgudan önceki ham çıktıdandır; 1-3. satırlar yayındaki dolgulu haritada yeniden ölçülmeli.

| Sıra | İş | Etki | Risk | Koşudan önce yapılacak | Kaynak |
|---|---|---|---|---|---|
| 1 | Peteksiz kalan ya da kendi peteğinin dışına düşen noktalar: Sero, Hopa, Zugdidi, Basra, Lagodehi, Dâmgan, Kavaratti (`uret_petek.py`) | Yüksek: yer yanlış devletin renginde (Sero 1700-1914 Osmanlı, Hopa 1500-1540 Osmanlı, Zugdidi 1850-1862 Rusya) | Orta: petek kesimi bütün dünyayı etkiler | Kutuda dene (Kafkasya, Basra). `NOKTA PETEK DIŞINDA` denetimi Hopa ile Zugdidi'yi de saysın | SONRAKI 1, 2 |
| 2 | Kıyı ve ada noktaları: 22 noktada gövde kenarı 1-5 km içeride, 7 ada noktası ızgaraya girmiyor (Tarawa, Banaba, Funafuti, Home Island, Kavaratti, Hithadhoo, Kulhudhuffushi) | Yüksek: adı yazan yer boyasız | Orta: kaybın hangi adımda olduğu ölçülmedi | Önce adımı bul, sonra düzelt | SONRAKI 3, 4; IRAN; GD-ASYA 2; DEVLETSIZ1 |
| 3 | `MOTOR_DOLGU_KBK=1` bayrağı: çevresi tek devletle kapalı boşluk dolar (1884'ten sonra) | Yüksek: 1914'te 67 boşluk; Rusya 2,17 milyon, Kanada 0,28 milyon km²; Brezilya'da 253.356 km² | Düşük-orta: kod hazır, kesitte ölçüldü; koşuya ~2,5 saat ekler (tahmin) | **Emre'nin onayı.** Koşu 1231'de kapalıydı | 3012, SONRAKI 8, POSTIT3 5 |
| 4 | Ayırt edilemeyen komşu renkler: ilhanli/samtshe (ΔE 3,8), naksa/papalik (6,6), candar/cobanogullari (11,7). Aynı turda moritanya/ispanya, chamorro/ispanya ve Vanuatu/kondominyum | Yüksek: iki devlet tek devlet gibi okunuyor | Düşük: yalnız `renkler.py` | Küçük devletin rengi değişsin; `renk_olc.py` koşsun | SONRAKI 6, AFRIKA1912 5, OKYANUSYA 2, KASA-SON |
| 5 | `ckp-bolgeleri`: 20 Çin şehri, 1948-1949 | Orta-yüksek: şehirler 1 Ekim 1949'a dek yanlış sahipte | Düşük: yama hazır | Dört adım birlikte. Yedi şehirde **yalnız `t`** değişir, `f` korunur | DOGUASYA4, DOGU-ASYA5 5 |
| 6 | Kaynağı okunmuş yeni künye ve renkler tek pakette: Xia 1358-1371, doğu Afganları 1526-1540, Belçika Birleşik Devletleri 1790, Anhalt, `saksonya-albertin`, Lan Xang 1707, Cava, Siyam 1767-1770, Orta Asya boyları | Orta: beyanlı boşluklar dolar | Düşük-orta: her künyeye madde, dilim ve 29 dil çevirisi gerekir | Bitmeyen künye pencereyi bekletmesin, sonraki koşuya kalsın | SONRAKI 17-26 |
| 7 | Sınır hattı kayıtları: Rodezya hatları 1 Haziran 1979'da (Mozambik yönünde 12 Aralık 1979'da) bitiyor, ardılı 18 Nisan 1980'de başlıyor; Bolivya-Peru 1909 imza gününe (17 Eylül) alınsın; Kolombiya-Peru başlangıcı 1831-11-21 olsun | Orta: hat petekleri keser, koşudan sonra düzeltmek yeni koşu ister | Düşük: veri işi, tuz değişmez | Hat, yerleşim ve madde birlikte taşınır; `denetle` 0 | AFRIKA1912D 8, TOPRAK3 3, TOPRAK4 2 |
| 8 | Papua güney kıyısı ve batı iç kesimi için üç nokta (Abau; Fly ile Mount Hagen arası) | Orta: görünür delikler | Düşük: veri işi | Kuruluş ve sahiplik kaynağı okunmadı; önce kaynak | KASA-SON, DEVLETSIZ1 |
| 9 | `MOTOR_KIRINTI=1` bayrağı: 500 km²'den küçük yerleşimsiz parçalar komşuya geçer (9 not) | Orta: sınır boyu lekeler | **Yüksek:** noktası olmayan gerçek eksklavı da siler; motorda hiç koşulmadı | Kutuda sınanmadan açılmasın | 3012, SONRAKI 9 |
| 10 | Kara haritasına Buton, Midway, Bikini, Aguijan, Manuae ve Dachen adaları (`motor_kara.geojson`) | Düşük: küçük adalar | Orta: kara girdisi bütün petekleri yeniden hesaplatır | Kara eklenmeden nokta yazılmaz; süre kalmazsa ertelenir | GD-ASYA 1, DOGU-ASYA5 3, OKYANUSYA 5, KASA-SON |

## Listeye alınmayanlar

- **Yalnız koşu bekleyenler:** verisi düzelmiş yerler, `B-KOSU-1231-8K` ve `B-BIRLESIK16-0201-8K` hatları. Koşudan sonra körlük defteri yeniden ölçülür.
- **Hampi (SONRAKI 5):** `bit` ile `s:` çelişkisi artık kayıtta bilinçli diye beyanlı (KURBIT-0101). Boyanıp boyanmadığı yeni haritada ölçülmedi.
- **`MOTOR_KUR_DEVIR` (SONRAKI 15):** koşu damgasına göre Koşu 1231'de zaten açıktı.
- **Motor işi olmayanlar:** odak kamerası (Afrika, Okyanusya), nokta adları (Transvaal, Oranj), etiket yerleri.
- **Kaynağı ya da kararı eksik künyeler:** SONRAKI 31-37, UKRAYNA1917, TOPRAK2-4, POSTIT3. Koşuyu bekletmez.
- **Kapalı kalsın:** `MOTOR_DOLGU_KOPRU` (dünyada 577.000 km² boyuyor).
