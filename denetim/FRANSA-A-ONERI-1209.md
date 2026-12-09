# FRANSA-A ÖNERİ — 481-1285 künye / yerleşim / çelişki bulguları (9 Aralık 2026)

Dal `fransa-A-1209`. Bu dosya YALNIZ öneridir: `devletler.js`, `yerlesimler*.js`, `index.html`, motor ve öteki data dosyalarına
dokunulmadı. Ölçüm: salt okuma (regex + envanter `FRANSA-ENVANTER-1209`). Her satırın kaynağı: Cambridge Medieval History (CMH)
II 1913 · III 1922 · V 1926 · VI 1929 (archive.org tam metin, okundu), TDV «Belâtüşşühedâ» (okundu), Gregory of Tours (Brehaut 1916, okundu).
Okunmayan: Einhard, Royal Frankish Annals, Fredegar, Persée/Gallica birincil neşirleri (borç).

## 1. Atlas içi çelişkiler (kaynakla, hakemli karar BEKLİYOR — bu dosya karar vermez)

| # | Atlasta | Kaynak | Not |
|---|---|---|---|
| 1 | `data/olaylar_ortacag_ortadogu.js`: Poitiers/Tours **0732-03-03** | TDV «Belâtüşşühedâ»: Ramazan 114 / **Ekim 732**; CMH II s. 129: «an **October** Saturday of 732» | iki bağımsız kaynak Ekim der: atlas Mart yazıyor. Düzeltme önerisi: gün bilinmediğinden `0732-01-01` + «(yıl; Ekim 732)» beyanı, ya da Ekim'in kaynaklı bir günü bulununca. |
| 2 | `data/kronoloji_cok_ms1_1000_batiavrupa.js`: Odo kral seçildi **0887-01-01** | CMH III böl. IV: Şişman Charles Kasım 887'de indirildi; Odo **29 Şubat 888**'de Compiègne'de taçlandı | 887 olay yılı olabilir (indirme); seçilme/taç günü 29 Şubat 888 (888 artık yıl). Düzeltme önerisi: 0888-02-29. Bu dalın `kronoloji_cok_fransa_a.js` maddesi 888'dir (mükerrer değil, günlüdür). |
| 3 | `data/kronoloji_sinir_once1281_geriye.js`: IX. Louis Dimyat'ı işgal etti **1249-05-16** | CMH VI böl. X: Kıbrıs'tan hareket 15 Mayıs, Dimyat önüne varış **5 Haziran 1249** | atlas tarihi Kıbrıs'tan hareket gününe yakın; iniş 5 Haziran. İkinci kaynak okunmadı. Dal maddesi 1249-06-05 olarak yazıldı. |
| 4 | `kronoloji_cok_once1281_avrupa.js`: VIII. Louis ölür **1226-11-08** | CMH VI böl. IX: «died in the Auvergne in **October** 1226» | CMH VI tek kaynak; atlas günü başka kaynaktan geliyor olabilir (okunmadı). Hakem gerekli. |
| 5 | Atlas Mansurah tarihi (varsa) | CMH VI: Mansurah «19 Aralık» | Okunan metin başka kaynaklarla teyitsiz, kronolojiye yazılmadı. |
| 6 | Clovis vaftizi 496 | 508'i savunan kaynak OKUNMADI | CMH II 496 (25 Aralık). Hakemli karar için iki bağımsız ek kaynak aranmalı. **9 Ara ek (MACAIR, Persée'den okundu):** Michel Sot, "Le baptême de Clovis et l'entrée des Francs en romanité", *Bulletin de l'Association Guillaume Budé* 1996 n°1, s. 64-75 (persee.fr/doc/bude_0004-5527_1996_num_1_1_4304): "Le baptême de Clovis à Reims en 496…" — tek cümle, makalede 508 tartışması yok; zayıf teyit (genel çerçeve cümlesi, gün yok). 508'i savunan kaynak: bulunamadı (ikinci bağımsız makale okunmadı). Karar yok; 496 kalır. |

Çelişki defteri satırı olarak: ÇELİŞKİ-1 (Puvatya Mart↔Ekim), ÇELİŞKİ-2 (Odo 887↔888), ÇELİŞKİ-3 (Dimyat 16 Mayıs↔5 Haziran),
ÇELİŞKİ-4 (VIII. Louis Ekim↔8 Kasım). Hakemli araştırma yapılmadı (bu turda yalnız tek-kaynak okuma).

## 2. Dilimsiz künyeler (envanterde «künye var, yerleşim dilimi yok») için kaynaklı s:/yerleşim önerisi

Dilim önerisi = (şehir, tarih, devlet, kaynak). Yalnız kaynakta okunan tanıklıklar; öteki tarihler okunmadı.

| Künye | Şehir | Tarih | Sahip | Kaynak |
|---|---|---|---|---|
| **frank** (Soissons bölgesi) | Soissons | 486 | frank (Clovis, Syagrius yenildi; Soissons kralın başkentlerinden) | CMH II s. 110 |
| frank | Reims | ≤496 | frank (Clovis, Belgica Secunda metropolü; vaftiz yeri 25 Aralık 496) | CMH II s. 110-112 |
| frank | Paris, Verdun-sur-Meuse | 486 sonrası | frank (Clovis, kademeli fetih; Loire kıyılarına kadar) | CMH II s. 111 |
| burgund | Vienne, Cenevre, Lyon, Langres | 481 | burgund (Gundobad Vienne, Godigisel Cenevre; Chilperic Lyon'da ölmüştü) | CMH II s. 109 |
| burgund | Dijon | 500 | burgund (Clovis Dijon yakınında Gundobad'ı yendi ama haraçla bıraktı; Avignon'a kadar ilerledi) | CMH II s. 112 |
| burgund → frank | (Burgund bütünü) | **523-534** | 523 Clodomir/Childebert/Chlotar saldırısı, Sigismund esir; fetih 534 (atlasta var) | CMH II s. 117 |
| **frank** (Akitanya/Vizigot) | Bordeaux, Eauze, Bazas, Angoulême | 507 sonrası | frank (Clovis) | CMH II s. 114 |
| frank | Albi, Rodez, Auvergne | 507 sonrası | frank (oğlu Theodoric) | CMH II s. 114 |
| (Vizigot → ?) | Toulouse | 507 | Franklar+Burgundlar yaktı; sonrası okunmadı | CMH II s. 114 |
| frank (Neustria/Austrasia) | Tertry, Metz | 687 | Neustria belediye başkanı Berthar'a karşı Austrasia (Metz) zaferi: **neustria/austrasia künyeleri hâlâ dilimsiz** | CMH II s. 127 |
| septimania-gotia | Narbonne | 719/720 Arap; **759 Pippin** | Arap işgali 720 (CMH II s. 128); Pippin 759 (tablo) | CMH II s. 128, 819-821 |
| arles-kralligi / boso | Vienne çevresi | **879-10-15** | Boso (Mantaille'de kral ilan, Vienne'e hâkim) — **künye yok** | CMH III, Provence/Burgonya bölümü |
| normandiya | Rouen, Lisieux, Evreux (+Epte-Bresle arası, kıyıya kadar) | 911 | Rollo fief (Saint-Clair-sur-Epte) | CMH III s. 73 |
| toulouse | Toulouse, Agenais, Rouergue, Quercy, Albigeois kuzeyi | 11 Nisan 1229 sonrası | VII. Raymond'un elinde kalan topraklar (Paris Antlaşması) | CMH VI böl. X |
| toulouse | Béziers, Carcassonne | 22 Temmuz / 15 Ağustos 1209 | Haçlılarca alındı (Béziers katliamı, Carcassonne teslim) | CMH VI böl. VI |
| champagne-kontlugu | (Troyes) | 1179-80 | Champagne Kontu I. Henry Philippe'in amcası, vasi adayı | CMH VI böl. IX |

Not: Şehir adı yalnız kaynakta geçtiği için yazıldı; atlasta yerleşim olup olmadığı ölçülmedi. Atlasta OLMAYAN (yerlesimler grep, 9 Aralık):
**Muret, Vézelay, Compiègne, Louviers, Beaugency, Brémule, Saint-Denis, Quierzy, Taillebourg, Saintes, Mantaille, Vouillé, Bordeaux** —
bu dalın kronoloji maddeleri bu yüzden en yakın var olan yerleşimi `yer_id` odağı yaptı (Toulouse, Dijon, Orléans, Rouen...); Değişmez 3 için bu
yerleşimlerin eklenmesi önerilir (kaynaklı koordinat ayrı iştir).

## 3. Eksik künyeler (kaynaklı gerekçe)

| Öneri | Dayanak |
|---|---|
| **Akitanya (Karolenj alt krallığı / dükalık) 719-?**: Eudo Toulouse'dan yönetti, 719'da Frank üstünlüğünü adıyla tanıdı | CMH II s. 128; atlas Akitanya künyesi 1000'den başlıyor, 719-1000 boş. 781 alt krallığı bu turda OKUNMADI. |
| **Gaskonya** | okunmadı (bu turda kaynak yok) — borç |
| **Poitou** (Philippe II-VIII. Louis ile Fransa'ya) | CMH VI böl. IX: VIII. Louis «brought Poitou, the Atlantic ports, and part of Gascony» (1226); I. Henry/John-Philippe savaşları |
| **Blois (Blois-Chartres Kontluğu)** | CMH VI böl. IX: Théobald V Blois-Chartres Kontu, 1180'de genç Philippe'in dört amcasından biri |
| **Auvergne** | CMH II s. 113-114: 507'de Arvernians (Apollinaris) Vouillé'de direndi; Auvergne 507 sonrası Theodoric'e geçti; CMH VI: 1241 Alphonse'a verildi |
| **Boso'nun Provence/Vienne krallığı (879-?)** | CMH III Provence/Burgonya bölümü: «crowned king at Mantaille (15 October 879)» |
| **Erken Bretanya (851-856 krallık)**: Erispoë «King», Nominoë 7 Mart 851'de öldü | CMH III; atlas künyesi 939'dan (alt sınır önerisi: 851 kral unvanı CMH III'te «King Erispoe») |

## 4. Boşluk özeti (envanter ölçümüne ek bu turda yapılan ekleme)

Bu dal 55 kronoloji maddesiyle 855→959 boşluğuna 16 madde (856-956), 1003→1152 boşluğuna 8 madde (1095-1152) ekledi. Kalan bilinen boşluk:
**959→986 (yalnız 986 Lothair ölümü ve 987 Louis V ölümü eklendi; 959-986 arası boş)**, 1003→1095 (Robert II/Henry I/Philip I dönemi CMH V'te bu turda okunmadı), 1152→1179,
1223→1226 (VIII. Louis saltanatı), 1229→1242. Gerekçe: CMH V'te 1000-1108 Fransa için ayrı bölüm taranmadı; CMH VI Louis VIII bölümü kısmen okundu.

## 5. Okunamayan / bulunamayan (borç — «bulunamadı» ≠ «okunmadı»)

- Einhard, *Vita Karoli* ve Royal Frankish Annals (Scholz 1970): archive.org erişimi engelli (401) → **okunmadı**.
- TDV «Puvatya Savaşı» slug'ı (boş sayfa): **bulunamadı**; yerine «Belâtüşşühedâ» okundu.
- CMH III'te Paris kuşatması (885-887) başlangıç ayı: OCR bozuk → **okunamadı**.
- 508 vaftiz tarihini savunan kaynak: **okunmadı**.
- Persée / Gallica: bu turda **açılmadı**.
- Kronolojideki sayfa numaralarının bazıları (CMH III s. ?, CMH VI s. ?): **not edilmedi**.

## 6. Bu dalın dosyaları (hepsi YENİ)

`data/kronoloji_cok_fransa_a.js` (55 madde: 41 günlü + 14 yıllı) · `data/kisiler_fransa_a.js` (38 kart) ·
`data/ekokuma_fransa_a.js` (9 kart, bir tanesi `magazin` = ilginç olay: Soissons vazosu) · bu dosya. `index.html`ye satır EKLENMEDİ (`paketle topla` iniş sonrası).

## 9 Ara ek — CMH alıntı doğrulaması (HAVVA, betikle)
LAB çapraz denetimi fransa-A'daki 3/7 CMH alıntısını "tam metinde yok" buldu. HAVVA archive.org djvu.txt tam metinlerini indirip boşluk/noktalama
normalize ederek ve OCR toleransıyla taradı (kronoloji 37 + kişi alıntısı):
- CMH II `cambridgemedieva02buryuoft_djvu.txt` (3.244.489 kr.): "In 747 came an unexpected change. Carloman, fired by religious zeal…" satır 8546-8547 ·
  "On 28 July 754 Stephen solemnly anointed and blessed Pepin, his wife Bertrada…" satır 38448 · "Shortly before his death in September 768" satır 32983-32984 → VAR.
- CMH VI `dli.ernet.29408` (3.462.522 kr.): "seven earls and 300 knights" satır 23072; "near the bridge of Taillebourg on 21 July" satır 23076 → VAR.
- CMH III ve V'teki günlü alıntılar (848, 877 Quierzy, 882, 888, 923, 936, 954 ×2, 1095, 1128, 1147, 1179, 1190) OCR bozukluğuyla birlikte metinde VAR.
- BULUNAMAYAN tek alıntı: kisiler_fransa_a.js Clovis kartı «founder of the French nation» → kartta "bulunamadı/dayanak sayılmaz" diye işaretlendi.
Sonuç: LAB'ın 3 "yok" bulgusu yanlış pozitif (OCR'da kelimeler arası çift boşluk / farklı dosya). Pippin 768: gun "Eylül 768" (t kuralı gereği 0768-01-01).
