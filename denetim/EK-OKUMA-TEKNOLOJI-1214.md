# EK OKUMA — TEKNOLOJİ (14.12.2026) · birinci dalga

Dal: `claude/ek-okuma-teknoloji-1214-10a0f9` · dosya: `data/ekokuma_teknoloji.js` (`window.EKOKUMA_TEKNOLOJI`).

## Havuz
Regex taraması `data/olaylar*.js` + `data/kronoloji*.js`, önem ≥4: 551 gürültülü aday; teknoloji anahtarlı süzmede ~45 gerçek aday
(demiryolu, Süveyş, telgraf/kablo, matbaa, ateşli silah, petrol, karantina, darüşşifa). Mükerrer: Watt (ekokuma_ingiltere_merkez),
Osmanlı demiryolları/Hicaz/Bağdat/Transhazar, Müteferrika (ekokuma_toplum) ALINMADI. Jenner ve Watt `bulus-kesif` aday listesinde
(aday2.txt) geçtiği için bırakıldı.

## Birinci dalga: 10 kart (hepsi `yayin_adayi:false`)
| id | olay | bölge |
|---|---|---|
| tekno-memluk-tufekci-1510 | 1510-11-01 | Memlük/Mısır |
| tekno-nagashino-1575 | 1575-06-29 | Japonya |
| tekno-suveys-1869 | 1869-11-17 | Mısır/İngiltere/Osmanlı |
| tekno-atlantik-kablosu-1866 | 1866-01-01 | Atlantik/Osmanlı telgrafı |
| tekno-transsibirya-1891 | 1891-05-19 | Rusya/Sibirya |
| tekno-gevher-nesibe-1206 | 1206-01-01 | Selçuklu Anadolu |
| tekno-stockton-1825 | 1825-09-27 | İngiltere/Osmanlı |
| tekno-malta-karantina-1764 | 1764-01-01 | Akdeniz/Osmanlı |
| tekno-darcy-petrol-1901 | 1901-05-28 | İran/Irak |
| tekno-tufekci-safevi-1598 | 1598-06-01 | Safevi İran |

Doğrulama (betik): sözdizimi, id benzersizliği, metin 946-1230 karakter, `olay` günü+kelimesi gerçek maddeyle eşleşiyor (10/10).

## GÜNCEL DURUM (ikinci tur, macOS PDFKit ile okundu)
Okunan: Gevher Nesibe 4 makale (Hayırlıdağ 2021, Dündar vd. 2019, Çelik 2017, Kutlu 2017) → çift+ kaynak, `yayin_adayi` kalktı.
Nagashino (Noordam 2023, tek) · Süveyş (Uygur 2018, tek) · Karantina (Sarı 2021, tek): `yayin_adayi:false`.
Okunmuş kaynağı olmayan 6 kart (Memlük, Atlantik kablosu, Trans-Sibirya, Stockton, D'Arcy, Safevi): `kaynak` "okunmuş kaynak yok", aday literatür ic_not'ta.
Değişen/çıkarılan iddialar: Süveyş angarya cümlesi çıkarıldı, onay 19 Mart 1866 eklendi · Nagashino 'sayı daha düşük' çıkarıldı, Mohaç/Börekçi eklendi ·
Karantina 'II. Mahmud 1830'lar' ve 'dinî tevekkül' çıkarıldı (1831 geçici, 1838 Meclis-i Tahaffuz) · Gevher Nesibe kanat tartışması, 'Mardin'den sonra ilk', müzik tedavisi yorum. Malta 1764 sınanamadı.
TDV (403) ve Sarıyıldız Belleten PDF'i (metin katmanı bozuk) okunamadı. Aşağıdaki bölüm ilk turun durumudur.

## (İlk tur) kaynaklar OKUNMADI
Bu turda yalnız arama özetleri görüldü (WebSearch); hiçbir kaynağın tam metni açılmadı. Kaynak alanındaki eserler bilinen literatürdür,
sayfa numarası çoğunda yok. Bu yüzden: **çift teyitli sayısı = 0** (okunarak teyit yok), hepsi `yayin_adayi:false`. Yayına ancak
kaynakları okunduktan sonra (özellikle TDV maddeleri: Kansu Gavrî, Gevher Nesibe) yükseltilmeli. TDV kapsamıyla doğrulanamayan iddialar
(Ayalon tezi, Nagashino tüfekçi sayısı, Malta karantina yılı, Sherley rolü) kartta "tartışmalı"/hedgeli yazıldı.

## Maliyet
Kart başına ~1 arama + yazım; toplam ≈ 10 arama + ~25k çıktı token. Kullanım başlangıç %38, ölçümde %38 (dalga sonunda anlamlı artış görünmedi).

## Kalan adaylar (ikinci dalga için, kaynak OKUYARAK)
Marconi 1901-12-12 · Semmering 1854-07-17 · Lumière 1895-12-28 (Osmanlı'ya giriş kaynağı gerekli) · Bulak Matbaası 1821-11-14 ·
Caxton 1476 / Kiril matbaa Cetine 1493 (Gutenberg kırılma oturumunda) · Otlukbeli topçusu 1473 (ekokuma_dalga2'de var) ·
Hasankeyf köprüsü 1155 · Cárdenas petrol 1938 · Gagarin 1961 · Akkoyunlu'ya Venedik tüfeği 1473-02-01.

## Borç/çelişki
- Trans-Sibirya maddesi m-016436 günü 1891-05-19 Jülyen; Gregoryen 1891-05-31 olmalı (CLAUDE.md Jülyen/Gregoryen sınırı). Düzeltilmedi, deftere yazıldı.
- Malta karantina m-013760 (1764) yılı kaynakla sınanmadı.
- Yükleyici: `ekokuma_teknoloji` index.html/app.js'e BAĞLANMADI — KASA işi.
