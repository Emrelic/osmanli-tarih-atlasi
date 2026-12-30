# Motor değişikliği bekleyen post-it'ler (30.12.2026)

Emre'ye tek seferde sorulacak liste. Kod `motor-pencere-3012` dalında (yalnız Mac'te, itilmedi); ayrıntılı ölçüm o dalın `denetim/MOTOR-PENCERE-3012.md` dosyasında.
Onaylanırsa: dal ana sürüme girer, **tam yeniden inşa** (7-8 saat) gerekir, sonuç 1228'den sonraki ilk tam koşuda görünür.
Her satır ayrı bayraktır; verilmezse o satır eski hâlinde kalır.

## Kodu hazır olanlar

| Not | Gereken değişiklik | Etki | Durum |
|---|---|---|---|
| #641 | `MOTOR_MERKEZ_AYNI_SAHIP=1`: sahibi yazılı küçük yer, sahibi başka ya da boş bir merkeze bağlanmaz | Yalnız 1281 öncesi. Giresun 1228 Trabzon Rum olur; Anadolu kutusunda 72.014 km² boşluk dolar, 38.948 km² el değiştirir | Kutuda ölçüldü |
| #350, #351, #301 | `MOTOR_DOLGU_KBK=1`: çevresi tek devletle kapalı boşluk o devletin rengini alır (1884'ten sonra) | 1914'te 67 boşluk; Rusya 2.166.114, Kanada 281.804 km². Grönland hariç. Koşuya ~2,5 saat ekler (tahmin) | Kesitte ölçüldü. #301 için ayrıca bakılmadı |
| #2 | `MOTOR_BIT_DEVIR=1`: terk edilmiş yerin toprağı, sınırının %80'i tek devlete değiyorsa o devlete geçer | Kudüs-Gazze deliği kapanır: Ortadoğu kutusunda 175.887-251.400 km² | Kutuda ölçüldü |
| #465, #470 | `MOTOR_KIRINTI=1`: içinde yerleşim olmayan küçük kopuk parça komşuya geçer (tavan 500 km²) | Yerleşim noktası olmayan gerçek eksklav da silinir | Yapay sınamadan geçti, motorda koşulmadı |
| #587 | `MOTOR_DOLGU_YAY=8`: dolgu kenarı düz çizgi yerine yay | 1453'te 80 km'den uzun düz kenar 324'ten 24'e iner | Ölçüldü |
| #601, #627, #649 | Yeni künye ve renkler (Amasya, Herat, Cenova 1814, Lucca 1814 ve gezi önerileri) | Bu yerler boşluktan ya da yanlış renkten çıkar | Renk çakışması 0; 29 dil çevirisi yok |

### Yeni künye ve renk istekleri (30.12.2026 akşamı eklendi)

| Not | İstek | `motor-pencere-3012`deki durum |
|---|---|---|
| #678 | Hessen Büyük Dükalığı (Mainz) ve Hessen-Kassel (Kassel) | **Hazır, `birlesik-3012` ile birleştirildi (`272975c31`):** Mainz 9.06.1815 Almanya, 12.07.1816 `hessen-darmstadt` (#0c5418), 18.01.1871 Almanya. Kassel `hessen-kassel` (#e4a8d8) 31.03.1567-18.08.1807 ve 26.10.1813-3.10.1866; öteki dilimler `birlesik-3012`nin |
| #637 | Sicilya Komünü, 30.03 - 30.08.1282 | **Hazır:** `sicilya-komunu`. KASA'nın önerdiği renk #7094cc, dalda ölçülerek seçilen #24b42a; dalınki kalsın |
| #639 | Hospitalier Şövalyeleri (Merkab, 1187-1285) | **Hazır:** `rodos-sovalyeleri` künyesi 1113'ten başlar (Treccani; yalnız yıl), 1310 öncesi adı «Hospitalier Şövalyeleri»; Merkab Şubat 1187 - 25.05.1285 onundur (Kázmér ve Major 2010). Renk aynı, `renkler.py` değişmedi |
| #535 | Kolçak (Omsk) hükümeti, 1918-1919 | Yeni renk istenmemiş; künye ve renk zaten var. Eksik olan 86 yerin sahiplik kaynağı, motor işi değil |

## Kırıntı kuralıyla düzelmesi beklenenler (tek tek sınanmadı)

Hepsi Koşu 1228 çıktısındaki, veride karşılığı olmayan küçük parçalardır; ekran çizimi düzeltmesinden sonra da duruyorlar.

| Not | Yer | Görünen |
|---|---|---|
| #337 | Angola - Kuzey Rodezya, 1914 | tarak çizgileri, üç turuncu bant |
| #340 | Botsvana güneybatısı ve Kazungula, 1914 | dar şerit, mor parça |
| #360 | Gambiya güneyi, 1914 | iki turuncu parça |
| #387 | Çad Gölü, 2000 | iki küçük parça |
| #391 | Katar güneybatısı, 2000 | ince kama |
| #395 | Kahul güneyi, 2000 | kırmızı üçgen |
| #489 | Kolombiya içi | kopuk parça |

500 km²'den büyük parçalara bu kural dokunmaz.

## Çöl boşlukları

#303, #390 (Rubülhali, Umman içi) ve #388 (Sudan kuzeyi), 1999-2000. Boşluğun çevresi tek devletse `MOTOR_DOLGU_KBK` doldurur; Rubülhali birkaç devletin arasında kaldığı için büyük olasılıkla dolmaz. Bu üç yer için ölçüm yapılmadı. Dolmazsa çare motor değil, belgeli sınıra göre kapsama noktasıdır.

## Brezilya deliği (#689), ölçüldü

São Paulo batısı, Paraná kuzeyi, Mato Grosso güneyi. Koşu 1228'in 1890-01-01 kesitinde tek parça, **yaklaşık 290.000 km²**. `MOTOR_DOLGU_KBK` tek başına doldurmaz: delik Paraguay'a da değiyor. Üç nokta eklendi:

- Itapura (-20.65, -51.51): 26.06.1858 kararnamesiyle askerî koloni.
- Dourados ve Iguatemi çevresi: #342'nin noktaları 1912 yerine 26.03.1872'den başlıyor (Brezilya-Paraguay sınır antlaşması, art. 1).

Aynı kesitte her noktaya 75 km yarıçap verilerek sınandı: noktalar Paraguay sınırını örtüyor, `MOTOR_DOLGU_KBK` kalan **253.356 km²**'yi Brezilya'ya boyuyor. Sınırda 2.156 km²'lik bir parça kalıyor. Bayrak verilmezse yalnız noktaların çevresi dolar. **Koşu bayrağı: `MOTOR_DOLGU_KBK=1`.** Kural 1884-01-01'den başlar (`MOTOR_DOLGU_KBK_GUN`): 1872-1884 arasında delik yalnız noktaların çevresinde dolar. Bayrağın yan etkisi tam koşuda ölçülmedi; yalnız tek tek günlerin kesitinde bakıldı. Paraguay tarafına dokunulmadı; orada kalan boşluklar: Chaco 61.279 km², Misiones 22.357 ve 4.190 km².

## Kodu yazılmamış olanlar

| Not | Gereken | Not |
|---|---|---|
| #501 | Dolgunun deniz kıyısındaki kopuk noktaya (Nakfa) atlamaması | Akīk lekesi; Nakfa'nın 1281-1889 sahibi de kaynaksız |
| borç ABD-GOVDE | Aynı devletin komşu parçaları gövde yazılırken birleşsin | Site bunu çizimde dolanıyor |
| #663 | Menorka künyesi ve rengi | EMRELİC yazıyor |
| borç DRAGUTIN | Sirem krallığı künyesi ve rengi | Künye yazılmadı |

## Kapalı kalması önerilen

`MOTOR_DOLGU_KOPRU`: Gât'ı Fizan'a bağlıyor ama dünyada toplam 577.000 km² boyuyor.

## Emre'ye sorulacak tek soru

Sonraki tam koşu bu dalla ve şu bayraklarla mı yapılsın: `MOTOR_MERKEZ_AYNI_SAHIP`, `MOTOR_DOLGU_KBK`, `MOTOR_BIT_DEVIR`, `MOTOR_KIRINTI`, `MOTOR_DOLGU_YAY=8`?
