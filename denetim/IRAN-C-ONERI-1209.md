# İRAN-C — künye / yerleşim / kayıt bulguları ve öneriler (9 Aralık 2026, dal iran-C-1209)

Kapsam: Hotakî sonrası → İİC. Yeni dosyalar: `data/kronoloji_cok_iran_c.js` (77), `data/kisiler_iran_c.js` (25), `data/savaslar_iran_c.js` (12), `data/ekokuma_iran_c.js` (9).
Hiçbir mevcut dosyaya dokunulmadı. Aşağıdakiler ÖNERİDİR (karar/uygulama KASA-MAC-Emre). Kaynak durumu: TDV (15 madde gövdesi okundu) + LoC *Iran: A Country Study*;
**Encyclopaedia Iranica ve Britannica HTTP 403 (okunmadı); Cambridge History of Iran 7 açık metin yok (okunmadı).**

## 1. Kaçar künye t (1925-10-31) ↔ `iran` özeti "31 Ocak 1924" çelişkisi — kaynaklı
Okunan: TDV «Rızâ Şah Pehlevî»: "31 Ocak 1924'te meclis … Ahmed Şah'ı gıyabında tahttan indirerek Kaçar hânedanına son verdi" ↔ TDV «Kaçarlar»: "Kaçar hânedanı sona ermiş oldu (1925)" ↔
LoC (countrystudies.us/iran/15.htm): "In October 1925, a Majlis dominated by Reza Khan's men deposed the Qajar dynasty … in December the Majlis conferred the crown on Reza Khan" ↔
TDV «Musaddık»: Aralık 1925'te Rıza Han Ahmed Şah'ın tahtını aldı (Musaddık protesto etti). Ahmed Şah'ın 1923 sonunda Avrupa'ya gittiği TDV'de var (dönmedi).
Hakemli karar kuralı: TDV'nin tek cümlesine (1924) karşı iki bağımsız yazar (LoC + TDV Kaçarlar'ın yıl düzeyi) 1925 ⇒ **1925 (Ekim) seçilir**; `iran` özetindeki "31 Ocak 1924" düzeltilmeli, kopya olarak Ahmed Şah/Kaçar `ozet` metinlerinde de aynı ibare aranmalı.
**Gün (31 Ekim) hiçbir okunan kaynakta yazılı değildir**; künye t=1925-10-31 yalnız ay düzeyinde (LoC "October") teyitli ⇒ öneri: `t:"1925-10-31"` kalsın ama `ic_not_t`e "ay teyitli (LoC+TDV 1925), gün teyitsiz (Iranica okunmadı)" yazılsın; mevcut 1925-01-01 'Kaçar sona erdi' kronoloji maddesi 1925-10-31'e taşınabilir (Değişmez 2: ±30 gün). Çelişki kapanmadı: Iranica okununca satır kapanır.

## 2. `galzay` künye t (1738-01-01) ↔ s: sonu (1738-03-24)
TDV «Nadir Şah»: Kandehar "Zilkade 1150'de (Mart 1738)". Mevcut kayıt 1738-03-24. Sınıflama: aynı polity sürüyor ⇒ künyeyi GENİŞLET: `t` → 1738-03-24 (kaynak: TDV Nadir Şah ay, atlas gün kaydı). (Envanter ③ aşımı.)

## 3. `zend` künye t (1794-01-01) ↔ Lutf Ali Han 1794
TDV «Zendler»: Lutf Ali Han Şaban 1208'de (Mart 1794) Kirman'ı ele geçirip hükümdarlığını ilan etti, Cemâziyelâhir 1209'da (Aralık 1794) idam edildi; «Lutf Ali Han»: saltanat 1789-1794. Künye t 1794-01-01 yıl içinde erken kapanıyor.
Kronolojim bu iki olayı `kacar` künyesine bağladım (zend kapalı olduğu için). Öneri: zend `t` → 1794-12-01 (ay düzeyi, TDV) ya da 1794-01-01 kalıp kayıtlar kacar'da dursun — Emre/kapı kararı. BORÇ.

## 4. Pehlevî / İİC künye bölme önerisi (BORÇ — karar Emre'de)
`iran` künyesi 1925-10-31 → açık uç tek kayıt. Kaynaklı sınır günleri (okundu): Pehlevî başı 12 Aralık 1925 (şehinşah ilanı, TDV Rızâ Şah; künye f 31 Ekim'de ay teyitli), Şah'ın ayrılışı 16 Ocak 1979 (TDV Muhammed Rızâ; TDV İran 15 Ocak — künye beyanlı),
rejimin çöküşü 11 Şubat 1979 (TDV İran/Humeynî), İİC ilanı 1 Nisan 1979 (künye kaydı; TDV İran). Öneri: `pehlevi` f=1925-12-12 t=1979-02-11; `iran-islam-cumhuriyeti` f=1979-04-01; arası (11 Şubat-1 Nisan 1979 Bâzergân geçici hükümeti) kasıtlı 49 günlük
beyanlı geçiş (ya da İİC f=1979-02-11). Bölme `devletler.js`, `renkler.py BOYALAR`, 107 dilimin yeniden yazımını gerektirir (motor dondurma: koşu sonrası). Bu partinin kronolojisi `iran` id'sinde bırakıldı (karar gereği).

## 5. Atlas kayıtlarıyla çelişen/eksik bulgular (hakem listesi, ÇELİŞKİ-DEFTERİ adayları)
| konu | atlas | okunan kaynak | durum |
|---|---|---|---|
| Kerim Han ölüm günü | 1779-03-01 "gün yok" | TDV Kerim Han Zend: 13 Safer 1193 = **2 Mart 1779** (TDV Zendler: Mart 1779) | öneri: 2 Mart |
| Nâsırüddin ölüm günü | 1896-05-01 (Iranica? okunmadı) | TDV Nâsırüddin Şah + TDV Muzafferüddin Şah: **1 Mayıs**; TDV Kaçarlar: 16 Nisan | 1 Mayıs'a 2 TDV maddesi; Iranica bekliyor |
| Meşrutiyet 1906-08-05 kaydı | "anayasayı imzaladı" | TDV İran + Muzafferüddin Şah: anayasa **30 Aralık 1906**; Ağustos = meşrutî rejimin kabulü | b: düzeltilmeli (30 Aralık ayrı madde yazıldı) |
| Gülistan günü | 1813-10-24 | TDV Feth Ali Şah: "24 **Kasım** 1813" | TDV yazım hatası şüphesi (Jülyen 12 Ekim = 24 Ekim hesabı atlasın); ikinci kaynak okunmadı |
| 1919 İngiliz-İran antlaşması | 1919-08-09 | TDV Kaçarlar: **9 Nisan 1919** | çelişki, kaynak okunmadı (Iranica) |
| Muzafferüddin ölümü | — | TDV Kaçarlar 8 Ocak 1907 ↔ TDV Muzafferüddin/Muhammed Ali 9 Ocak (4/10 Ocak da anılır) | iki gün kayıtta beyanlı |
| Ağa Muhammed taç giyme | 1789-03-21 (künye: ic_not 9 Ara) | TDV Ağa Muhammed Şah: tahta oturuş "11 Cemâziyelevvel 1200 (12 Mart 1786)"; TDV Kaçarlar 1796 | künye t 1789-03-21 hiçbir okunan kaynakta yok; BORÇ |
| Muhammed Hasan Han ölümü | künye 1759-02-13 | TDV Kerim Han Zend: 1758 | gün TDV Kaçarlar (hicrî+mîlâdî) |
| Mîr Veys isyanı | 1709 | TDV Hüseyin Mirza (arama özeti): 1708; Safevîler/Afganistan 1709 | çoğunluk 1709 |
| 1953 darbe günü | — (kayıt yok) | LoC 19 Ağustos ↔ TDV Musaddık 20 Ağustos (devrilme+tutuklama); TDV İran/Muhammed Rızâ azil 13 Ağustos ↔ TDV Musaddık 16 Ağustos | iki gün beyanlı |
| Bağdat Paktı | — | TDV İran 3 Kasım 1955 ↔ LoC "October 1955" | TDV kaldı |
| Rehinelerin salıverilişi | — | TDV Humeynî 21 Ocak 1981; 444 gün hesabı 20 Ocak | tek kaynak |
| Yolcu uçağı | — | TDV Humeynî 2 Temmuz 1988 | başka kaynakta 3 Temmuz (okunmadı) |

## 6. Künye/yerleşim önerisi sayısı: 4 künye bulgusu (§1 Kaçar t, §2 galzay t, §3 zend t, §4 Pehlevî/İİC bölme) + 1 kayıt düzeltme (1906-08-05 b:) + 1 künye kaydı (Ağa Muhammed 1789-03-21). Yerleşim/s: bulgusu bu turda YOK (yerleşim dosyası açılmadı).

## 7. Okunamayan / yazılamayan (bulunamadı ≠ okunmadı)
OKUNMADI (HTTP 403): iranicaonline.org (ahmad-shah-qajar, hotaki-dynasty, nader-shah…), britannica.com (Qajar-dynasty, Iran-Iraq-War). OKUNMADI (açık metin yok): Cambridge History of Iran vol. 7 (Cambridge Core kısıtlı; archive.org taraması bulunamadı). web.archive.org aracı engelli.
TDV'de ayrı madde BULUNAMADI (slug ve arama denendi): «Mîr Veys», «Mahmud Hotek», «Eşref Han», «Hamenei», «Ahmed Şah (Kaçar)», «Bani Sadr» — kartlar başka maddelerin cümlelerinden, ic_not'ta beyanlı. Gövdesi okunamayıp yalnız arama özeti gelen: «Gülistan Antlaşması», «Türkmençay Antlaşması», «Erzurum Antlaşmaları», «Seyyid Ziyâeddin», «Hüseyin Mirza», «Kâşânî», «Hûzistan».
YAZILMADI (kaynak okunmadı): Karnal Muharebesi (Şubat 1739), Mugan meclisi, Gülnâbâd gün/yer, Tütün fetvası (Şirâzî, Aralık 1891), Rıza Şah'ın 1935 ad değişikliği, Hamenei'nin Rehber seçilişi, İran-Irak ateşkesinin yürürlüğe girişi (20 Ağustos 1988), 28 Mordad, Beyaz Devrim referandum günü (yalnız Ocak 1963 ay teyitli), Hürremşehr'in geri alınış günü, Meşrutiyet bast/Kum göçü günleri, Sattar Han ayrıntısı.

## 8. Teknik notlar (dosyalar bağlanmadı)
- Ad alanları: `KRONOLOJI_COK_IRAN_C`, `KISILER_IRAN_C`, `SAVASLAR_IRAN_C`, `EKOKUMA_IRANC` (Bizans R3 deseni; alt çizgisiz EKOKUMA_ biçimi doğrulanmadı). index.html'e satır EKLENMEDİ.
- Kronolojide `kimlik` yok (birleştirme aşaması atar); `yer_id` değerleri (Tahran, Şiraz…) atlas yerleşim adlarıyla eşlemesi YAPILMADI; kamera odağı için doğrulama gerekir.
- `osmanli` künye id'si olmadığından Osmanlı tarafı yalnız `savaslar` `taraf`ında kullanıldı (mevcut savaslar.js alışkanlığı); kronolojide Osmanlı künyesine bağlanmadı.
- Tarih biçimi: gün yoksa t=YYYY-01-01 + `gun` beyanı + `kesinlik`; hicrî günlerde mîlâdî karşılık TDV'nin yazdığıdır (tek istisna: '15 Hurdâd = 5 Haziran 1963', ic_not'ta beyanlı).
- `denetle.py` KOŞULMADI (yeni dosyalar index.html'e bağlı değil); node --check dört dosyada temiz.

## 9 Ara ek — TDV okumaları (MACAIR 9.5, Mac tarayıcısı; sayfa metninden birebir)
- **Gülistan:** TDV /feth-ali-sah — "24 Kasım 1813'te Rusya ile Gülistan Antlaşması'nı imzalamak zorunda kalan İran…". Atlas 24 Ekim 1813 ile çelişki GERÇEK (TDV yazım hatası varsayımı yok; Jülyen/Gregoryen 12 gün farkı Ekim/Kasım'ı açıklamaz). Hakem: TDV'ye karşı iki bağımsız akademik kaynak gerek — okunmadı. Karar yok.
- **Erzurum 1823:** TDV /feth-ali-sah — "28 Temmuz 1823'te yapılan Erzurum Antlaşması ile savaşa son verildi" → gün 1823-07-28 (TDV, tek kaynak).
- **Türkmençay:** TDV /feth-ali-sah — "Türkmençay Antlaşması imzalandı (10 Şubat 1828)" = Jülyen; Gregoryen 22 Şubat 1828. Çelişki değil: kayıtta iki günle beyan (1582 sonrası atlas günü Gregoryen). /kacarlar yalnız "(1828)".
- **Nâdir Şah:** /nadir-sah--iran — Mugan kurultayı gün/yıl cümlesi yok; Karnal günü yok; "Zilkade 1151'de (Şubat 1739) Lahor'a, bir ay sonra Delhi'ye hâkim oldu". → Mugan ve Karnal günleri okunmadı.
- **Gülnâbâd (1722):** /safeviler ve /abbas-mirza'da gün yok → okunmadı.
