# ORNEK-BEYLIK2-3012: gezi-beylik-3012 yeniden örneklemi

Dal `origin/gezi-beylik-3012` 32907c777, taban 2f8fad3f5. Önceki rapor: `origin/ornek-oa2-3012:denetim/ORNEK-BEYLIK-3012.md` (GİRMEZ).
TDV'ye istek, Chrome ve `denetle` yok. Veri değiştirilmedi.

## Hüküm: GİRER

20 rastgele maddede YANLIŞ 0, BEYANSIZ 1 (eşik ≤ 1). Ağır hata yok. Aşağıdaki küçük düzeltmeler önerilir.

**Kapsam uyarısı:** hüküm yalnız 32907c777 içindir. Dal bu sırada c661ce7e0'a ilerledi (Adana, Tarsus 1456-1488, Niksar 1386-1398, Tâceddin ve Ramazanoğlu tâbiliği; m-949033..949042). O commit örneklenmedi. Farka bakınca görülen: Adana'nın yeni Osmanlı dilimlerinde `d:undefined` yazılı, temizlenmeli; Tarsus 1415-03-13 hâlâ maddesiz.

## ① Önceki bulguların düzeltmesi

| Konu | Sonuç |
|---|---|
| Kadı Burhâneddin 1381-02-09 | Tutarlı. 16 yer + Kırşehir = 17 yerde `eretna` 1381-02-09'da bitiyor; iki künye, m-008781, m-940642, m-949032, m-024122, m-024126 aynı günde. Veride 1381-12-01 kalmadı. |
| Kadifekale 1317 | Yapıldı (harita ve m-008171). |
| Mehmed Bey 9 Şubat 1423 | Yapıldı. Y. Başkan (2007) s. 39: 27 Safer 826 Salı; Jülyen 9 Şubat 1423 hesapla Salı. m-009392, m-009395, teke künyesi, Antalya, Elmalı, Finike, Kaş aynı günde. Osman Çelebi'nin ölümü kuşatmadan önce, günsüz. |
| Batum 1617 | "En geç 1617" yazıldı; Shashikadze 2023 metni 1617-1648 için Osmanlı der. |
| Acara tek devlet | Yapıldı. Hulo 1535-1574 yalnız `guria-prensligi`, m-010953 aynı devleti anlatır, m-949025 silinmiş, Ç-ACARA-1535 açık. |
| Murvaneti | Batum zinciriyle aynı, beyanlı. |
| Elmalı, Finike, Kaş | `teke` kaldı, çelişki beyanlı (bkz. ②). |
| Maddesiz kırılma listesi | Kadifekale, Urla, Bornova 1415, Kırkağaç, İpsara maddelere eklendi. Niğde ve Ulukışla 1397 için m-009025 (Karaman'ın ilk ilhakı) var. |
| Başkan'ın adı | Y. Başkan olarak düzeltildi. |

Düzeltmeden kalan artıklar (ağır değil):
- `data/olay_taraf.js` 1941. satırın anahtarı hâlâ `1381-03-28|Eretna Beyliği'nin sona ermesi…`. Anahtar gün + başlık olduğu için m-008781 `burhaneddin` eşlemesini yitirdi; maddenin kendi `taraflar` alanı da yok. Anahtar 1381-02-09 olmalı.
- Çeviri dosyalarında m-008781'in anahtarı `OLAYLAR_EK5:1381-03-28:0` kaldı; çevirinin yeni günde bulunup bulunmadığı ölçülmedi.
- Borç defteri: B-24 hâlâ "sultanlık ayı (Aralık 1381)", B-21 "m-940642 artık nâiblik maddesi" diyor. Son kararla ikisi de eskidi; m-940642 ile m-008781 artık aynı gün aynı olayı anlatır, mükerrer olarak incelenmeli.

## ② Antalya iç kesimi (Elmalı, Finike, Kaş 1402-1423)

Okunan metinler:

| Kaynak | Ne diyor | Dayanağı |
|---|---|---|
| S. Alıç, MJH XIV (2024), s. 145-146 | Karamanoğulları Antalya ve Alâiye dışında bütün Teke ilini ele geçirdi. Ayrıca Timur'un tevcihi (Yezdî, İbn Arabşah) | Tekindağ 1974a, s. 323 |
| S. Kofoğlu, SEMA 4 (2019), dergi s. 43 (PDF s. 17) | 1402-1415 güney Akdeniz hattı, Antalya ve Alâiye dışında, Karamanoğlu Mehmed Bey'in yönetiminde; Osman Çelebi'nin İstanos'ta oturmasına o izin verdi | dn. 82: Refik s. 72; Turan, Takvimler s. 36, 50; Atsız s. 24 |
| H. Durgun, Akademik İncelemeler Dergisi 12/2 (2017), s. 39 (yeni) | 1402-1415 Antalya ve Alanya hariç bütün Teke iline Karamanoğlu Mehmed Bey hâkim | dn. 13: İ. Erdem 2006, s. 249 |
| Y. Başkan (2007), s. 35 | Güvenilir kaynak yok, yalnız nüfuz sahası denebilir. Cümlenin öznesi Hamidoğulları'dır. Osman Bey Antalya ve Korkuteli taraflarında hüküm sürüyor | dn. 6: Flemming s. 111-119; Tekindağ 1977, s. 58 (evkaf defterinde "Karaman zamanı") |

- **Anlam:** Alıç, Kofoğlu ve Durgun'da doğrudan hâkimiyet. Tâbilik diyen yok; nüfuz diyen yalnız Başkan.
- **Bağımsızlık:** kanıtlanmadı. Dipnotlar farklı, ama üç metin de aynı "Antalya ve Alâiye dışında" kalıbını kullanıyor; Kofoğlu ile Durgun aynı 1402-1415 aralığını veriyor. Kofoğlu makale boyunca Tekindağ'a da dayanıyor. Ortak kök olası, kesin değil. Tekindağ 1977, Flemming 1964, Erdem 2006, Refik ve takvim neşirleri okunmadı.
- **Kapsam:** Kofoğlu kıyıyı anlatır (Finike ve Kaş'ı kapsar, Elmalı'yı açıkça kapsamaz) ve 1415'te durur. Üç kaynak da şehirleri tek tek anmaz.

**Sonuç:** "doğrudan idare" koşulu sağlandı, "bağımsız" koşulu sağlanmadı. Bu yüzden dilimin Karaman yapılması zorunlu değil, bugünkü beyanlı `teke` girişe engel değil.

**Öneri (karar koordinatörün):** okunan tanıkların ağırlığı Karaman yönünde; Elmalı, Finike ve Kaş'ın Teke idaresinde kaldığını söyleyen kaynak yok, Osman Bey yalnız İstanos/Korkuteli için anılıyor. Tekindağ 1977 (s. 57-58, 70) ya da Erdem 2006 (s. 249) okununca kökleri ayrı çıkarsa üç dilim `karaman` olsun: 1402-09-15 (m-009119) - 1423-02-09, 1415 sonrası BEYANLI YAKLAŞIKLIK. Atıf düzeltmesi: Kofoğlu'nun ilgili cümlesi s. 42 değil **s. 43**'tedir.

## ③ 20 rastgele madde (tohum 744123026, evren 358)

| # | Madde | Sınıf | Not |
|---|---|---|---|
| 1 | Kahul 1941-1944 romanya | BEYANLI | Kişinev zinciriyle aynı |
| 2 | Szatmár 1920-06-04..1940-08-30 | VAR | Trianon; II. Viyana kararı |
| 3 | Sparta 1349 mora-despotlugu | BEYANLI | Miller 1908 s. 281 Manuel'in gönderilişini 1348'e koyar |
| 4 | m-949007 Teselya 1349 | VAR | Miller s. 280-281, 293-294 |
| 5 | Hulo 1281-1490 gurcistan | BEYANLI | Bitiş komşu dilimde beyanlı; dilimin kendi kaynağı yok |
| 6 | Beyşehir 1340-1381 hamid | BEYANLI | Başlangıç önceki dilimde beyanlı |
| 7 | Kırşehir 1389-1398 burhaneddin | BEYANLI | Uzunçarşılı 1968 s. 209 dn. 43 okundu |
| 8 | Misis 1360-07-16 memluk | **BEYANSIZ** | Aşağıda |
| 9 | Yeni Foça 1455-10-31 Osmanlı | VAR | Miller 1921 çizelgesi |
| 10 | Batum 1008-1490 gurcistan | BEYANLI | Bitiş yılı krallığın bölünmesi |
| 11 | m-949022 Samsun 1420-01-17 | BEYANLI | Eğilmez vd. 2021: 1419; çelişki yazılı. Albayrak okunmadı |
| 12 | Kyparissia 1281-1432 ahaya | VAR | Miller s. 368, 391 |
| 13 | Alaşehir 1391 Osmanlı | BEYANLI | Çelişki defterde açık |
| 14 | Eski Foça 1275-1340 cenova | VAR | Miller çizelgesi |
| 15 | Kırkağaç 1410-1413 | BEYANLI | Soma zinciriyle aynı |
| 16 | Sparta 1460-05-29 Osmanlı | BEYANLI | Mezistre'nin teslim günü |
| 17 | Bogdan 1913-1940-09-07 | BEYANLI | Balçık zinciriyle aynı |
| 18 | İpsara 1329-1346 bizans | BEYANLI | Sakız zinciriyle aynı |
| 19 | Murvaneti 1490-1564 guria | BEYANLI | Shashikadze'de 11 Aralık 1564 belgesi okundu |
| 20 | m-009492 Eğirdir, Isparta 1433-08-18 | AÇILAMADI | Tek kaynak TDV. Gün 1 Muharrem 837 hesabıyla tutuyor |

VAR 5 · BEYANLI 13 · BEYANSIZ 1 · YANLIŞ 0 · AÇILAMADI 1.

**Misis:** gün değişti ama dilimin kaynağı eski kaldı. Yalnız 1266'yı anlatıyor, 1266-1375 arasının günlenemediğini söylüyor ve `kesinlik:"gun"` taşıyor. Doğru dayanak (Akkuş Yiğit 2013, s. 220, Ramazan 761) bir önceki dilimde ve m-624004'te var, ikisi de `ay` diyor. Düzeltme: kaynağı bu dilime de yaz, başlangıç kesinliğini `ay` yap.

## ④ Maddesiz kırılma taraması

- 106 değişen yer tarandı. Yeni sahip değişimlerinin biri dışında hepsinde ±30 gün içinde yeri ya da ilgili devleti anan bir madde var.
- **Maddesiz ve beyansız: Tarsus 1415-03-13** (karaman → memluk). Defterde yalnız 1405/1413 farkı var. Ayaz 2011'e dayanan kısa bir madde yeter.
- Yalnız bölge ya da künye maddesiyle anlatılanlar yer adıyla aranınca çıkmaz: 1280 Menteşe, 1490 Gürcistan, 1941 ve 1945. Niğde ve Ulukışla 1402-09-15 m-009119'un konusudur, `yer` alanına eklenmeli.
- Yeni Foça 1329 bir ilk görünüştür, el değiştirme değil.
- Çift kimlik yok. Değişen JS dosyalarının sözdizimi temiz. Değişen yerlerdeki 21 dilim aralığının hepsi `v:` (tâbilik) dönemleriyle dolu, delik yok.
- Bu tarama `denetle`nin yerine geçmez; kapı ölçümü ayrıca gerekir.
