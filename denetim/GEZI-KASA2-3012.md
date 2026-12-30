# KASA gezisi bulgularının sınanması (GEZI-KASA2-3012)

Kaynak liste: `origin/postit-kasa-3012:denetim/GEZI-KASA-3012.md` (yayın koşu 1228). Taban: `origin/birlesik-3012` `2f8fad3f5b`.
Ölçüm: `arac/girdi.py` `yukle()` dökümü ve `data/olaylar*`, `kronoloji*`, `devletler.js`; tarayıcı/harita kullanılmadı, denetle koşulmadı.
`data/yer_yama*.js` `index.html`de yok (karantina): yalnız o dosyalara dayanan bulgular canlı veriyi göstermez.

## Kapandı (19)

| Bulgu | Ölçüm (güncel veri) | Commit |
|---|---|---|
| 1850-01-01 Şeyzer "hâkimiyet sona erdi" | m-015497 artık "terk edilmesi" | ea10375750 |
| Kabiliye 1830-1857 Osmanlı rengi | beyanlı `__BOSLUK__` | 90bbaf7c64 |
| Legnano 1854 "Milano Dükalığı" | avusturya 1814-1859 | b9fc07caff |
| Tabora ve Victoria gölü güneyi Umman rengi | Tabora nyamvezi 1852-1890 | d08433039f |
| Tuna ağzı dev etiket | etiket kısaltıldı | e553c388bd |
| 1877-78 Güney Besarabya "Osmanlı'ya tâbi" | romanya 1877-05-21..1878-07-13 | e553c388bd |
| Tırnova işgalsiz | isg rusya 1877-07-07 | b40e080fd9 |
| Filibe, Edirne 1878 işgalsiz | isg rusya 1878-01-17 / 01-20 | b40e080fd9 |
| Doğu Rumeli 1885'te ayrı yeşil | `v:` bulgaristan-prensligi 1885-09-18..1908 | b40e080fd9 |
| Sevâkin, Tokar, Sinkat "Britanya" (1884, 1891) | Mısır'a tâbi; Sevâkin'de isg | e20a56624b |
| Teselya 1897 işgali yok | isg osmanli 1897..1898-06-06 | 0175f23092 |
| Hartum 1898-09-02 Mehdî rengi | isg ingiltere 1898-09-02 | 5adf70e43d |
| Lahsâ/Katîf seferin çıkış günü | 1871-07-15 / 06-07 | 8c8ea90f53 |
| 1878-07-29 Bosna maddesinde Yenipazar | maddeden çıkarıldı | 8c8ea90f53 |
| Bahreyn 1861 "Britanya" toprağı | bahreyn 1783-2000, himaye `tabi:` | 1cde3ae7d3 |
| 1912-10-23 başlığında Selânik kaybı | m-016858 başlığında yok | c908c67895 |
| 1918-02-19 başlığında Gümüşhane | m-017273 "Bayburt'un kurtuluşu" | c908c67895 |
| 1913-08-10 başlığında Batı Trakya | m-016926 başlığında yok | 44ac3774dc |
| 1921-03-23 Afyon işgalsiz | isg yunanistan 03-23..04-07 (Adapazarı 03-25, yanlış alarm) | 24dc637add |

## Bu turda düzeltildi (4)

1. **1918-11-13 Erdel'de ikinci "Macaristan" parçası.** Üç kayıt (Erdel (Kaloşvar), Zilah, Dimitrofça) `macaristan-naiplik`e 11-11'de, öteki 82 kayıt 11-16'da geçiyordu; künye de 11-16. Üçü 11-16'ya alındı. Okunan kaynak: L. T. Vizi, Acta Scientiarum Socialium (2018), özet (journal.uni-mate.hu, makale 2755).
2. **m-016147 (Ayastefanos, Büyük Bulgaristan) kamerası Kafkasya'da.** `odak_yer`: Sofya, Varna, Üsküp, İstanbul.
3. **m-017346 (Beyrut 1918-10-07) kamerası Avrupa geneli.** Maddede `yer_id` de `odak_yer` de yoktu; `odak_yer`: Beyrut. Aynı gün aynı başlıklı m-017347 var (mükerrer adayı, silinmedi).
4. **1922-02-28 Mısır "İngiltere himayesinde" etiketi.** `misir-sultanligi` `tabi:` ucu 03-15'ten 02-28'e alındı. Okunan kaynak: Hansard, Avam Kamarası, 28.02.1922, Başbakan açıklaması ("the Protectorate is terminated").

Kamera ve etiket düzeltmeleri tarayıcıda sınanmadı. Sahiplik günü değişikliği haritada bu dal `main`e girdikten sonraki ilk tam koşuda görünür.

## Açık (15) — eksik olan

| Bulgu | Ölçüm | Eksik olan |
|---|---|---|
| Berbera/Burao madde 1884-07-14, kırılma 07-18 | yerleşimlerde 07-18 | Hertslet 3. baskı (1909) c. I No. 93 okunmalı; archive.org'daki c. I 2. baskıda antlaşma bulunamadı |
| Gezgin güzergâh çizgisi görünmüyor | veriden ölçülemez | tarayıcıda beklemeli bakış |
| 1912-07-17 İkarya "bağımsızlık" günü Yunan işgali | isg f:1912-07-17, kaynak yalnız "oniki-ada" | Yunan kuvvetinin varış günü (akademik) ve İkarya künyesi + boya (motor dosyası) |
| 1911 Sellüm İngiliz taraması | veride Sellüm noktası yok | 1911 Aralık öncesi Osmanlı zinciri için okunmuş kaynak |
| Tuva 1911-12-01..1914-04-17 boyasız | beyanlı `__BOSLUK__` | ara dönem yönetimi için künye ve kaynak |
| 1918 Sibirya "Sovyet yönetimi sona erdi", Kolçak benekli | şehirlerde `__BOSLUK__`, ara petekler sovyet | Sibirya geçici yönetimleri künyesi ve kaynağı |
| Kırcaali / Nevrokop 1913 farkı | Kırcaali `d:` 09-29'a dek, Nevrokop 05-30 Bulgar | 05-30..09-29 arası Kırcaali sahibi (Garbî Trakya Hükûmeti kapsamı) için kaynak |
| İstanbul 1920-04-23'ten "TBMM" rengi | `d:` bütün kayıtlarda 04-23'te bitiyor | **Emre kararı** (atlas geneli model); BORÇ adayı |
| 1918-03-03 Kars-Ardahan-Batum "geri alınması", harita değişmiyor | Kars `d:` 04-25, Batum 04-14 | Brest-Litovsk md. IV metni okunup F8'e göre karar |
| Kemeran işgali kaynağı Britannica | yasak kaynak, yalnız yıl | 1915 işgali için akademik kaynak |
| Hawaii kayıtları Britannica; Niihau boyasız | a78_okyanusya.js:155,159; Niihau noktası yok | akademik kaynak (kayıt değiştirilmedi) |
| "İspanya (Kastilya-Aragon)" 1860 | `devletler.js` adı tek | `ad_donem` için kaynaklı geçiş günü ve 7 dil çevirisi |
| 1915-09-18 Litvanya işgal taraması seçilmiyor | arayüz görünümü | tarayıcıda ölçüm |
| 1884-02-09 Sevâkin yanında boyasız petek | sahiplik düzeltildi; delik sebebi veriden görülmedi | sonraki koşuda bakış |
| 1923-10-12 Tuva çevresi boyasız | karo şüphesi | tarayıcıda ölçüm |

## Kusur değil (16)

| Bulgu | Neden |
|---|---|
| "Pekin (Hanbalık)" etiketi | yerleşim adı parantezli takma ad taşır |
| Herat 1856-10-01 | `kesinlik: ay`, ayın 1'i beyanlı |
| 1881 Bulgaristan içinde yeşil ada | 1881'de kutuda yalnız `v:` Bulgaristan; `s:` bulgaristan 1908 öncesi hiç yok |
| Swellendam yaması | yama canlı değil |
| Tuva 1914 yama çelişkisi | yama canlı değil |
| Nâsıriye yama `s: ingiltere` | yama canlı değil |
| Ardahan 1919-04-20 | veri Gürcistan; karşı kayıt yamada |
| 1916-02-16 Pazar taraması | isg 03-08'den; görünen petek biçimi |
| 1920-07-20 Edirne taraması yok | madde "20-26 Temmuz", isg 07-26 |
| 1913-08-10, 1913-11-14, 1920-04-11 vurgu rengi | veri doğru; sonraki tur geçiş anı saydı |
| 1913-06-29 Nevrokop kırmızı yama | veri 05-30'dan Bulgar |
| 1923-07-24 Midilli taraması | isg ve `s:` sınırı aynı gün |
| "Kaçar Hanedanı" etiketi | adlandırma tercihi |
| Polonya / TBMM renkleri | palette iki ayrı renk (#ab47bc / #7e24d2) |
| 1918-02-16 Grodno taramasız | veride isg almanya var |
| Anchorage, Tonga maddeleri | dünya kronolojisi, atlas kapsamında |

## Not var (17)

#620 Mali Fransız · #627 Herat boşluğu · #655 Alasonya · #656 Bilecik · #657 mükerrer (Tâif, TBMM/Sevr) · #658 lejant · #659 Artvin/Batum · #660 Nusaybin/Tedmür/Semâve (ayrıca #740) · #672 Budapeşte · #673 gezgin kamerası · #674 Šiauliai · #675 Kurland-Riga · #678 "Almanya" 1871 öncesi · #682 Beyrut kuzeyi ve Kudüs delikleri · #696 Mısır taraması · #699 Arktik adalar · #723 Benevento.

**Toplam:** kapandı 19 · düzeltildi 4 · açık 15 · kusur değil 16 · not var 17.
