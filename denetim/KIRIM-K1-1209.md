# KIRIM K1 — 9 Aralık 2026 (dal `kirim-K1-1209`, taban `altinorda-kirim-envanter-1209`)

Ölçüm: node+vm ile üç dosya yüklendi, hata yok. denetle/paketle/koşu/push_kapisi koşturulmadı; `data/devletler.js` ve `t` alanlarına dokunulmadı.

## (a) `devlet:` + `devletler:` etiketi
| dosya | önce | etiketlenen | sonra |
|---|---|---|---|
| data/kronoloji_kirim.js | 92 | 92 | 100 (8 yeni) |
| data/kronoloji_altinorda.js | 44 | 44 | 44 |
| data/olaylar_p0043kirim.js | 4 | 4 | 4 |

Toplam etiketlenen: **140/140**. `devlet:` = dosyanın devleti; istisna (konu başka devletin kendi olayıysa): Kazan 1552, Astarhan 1556, Kefe surları 1341/1383 (`kefe-gazaria`), Kefe 1475 / Belgrad 1739 / Osmanlı-Rus savaşı 1768 / İstanbul 1784 (`osmanli`), Azak 1696 (`rusya`), p0043 Kızıkermen+Anapa x2 (`osmanli`). `devletler:` yalnız başlıkta açıkça geçen taraflar. Kimlikler `devletler.js` id'si (`osmanli` atlas çekirdeği istisnası). Rusya: 1547-01-16 öncesi `moskova`, sonrası `rusya`.

**Emin olunmayanlar (yalnız `devlet` verildi, `devletler`e ek taraf eklenmedi):** Kazak akınları 1614 Sinop ve 1625 Yeniköy (Zaporijya Kazakları için `devletler.js`'te dönem uyan kimlik yok; `kazak-hetmanligi` 1648'de başlar; `don-kazak` 1570-1721 var ama bu Kazaklar'ın Don mu Zaporijya mı olduğu okunmadı); 1537/1565/1569 gibi Osmanlı destekli seferlerde hedef (1569 Astarhan seferi: `astarhan` 1556'da bittiği için eklenmedi); 1588 han tayini, 1666 Evliya (Osmanlı eklenmedi); Kuban hanlığı (1787/1789) için kimlik yok. Sibir/Kasım/Nogay gibi komşu maddelerde tek kimlik, çıkarım yok.

## (b) Yeni 8 madde (kronoloji_kirim.js sonu; `kimlik` yazılmadı, `node arac/kronoloji_kimlik.js ver --yaz` gerekir)
Mükerrer taraması (kronoloji_*.js, olaylar*.js, kisiler*.js, padisahlar.js): Selim Giray / Kaçanik / Kırım Giray 1769 / 1671, 1691, 1692, 1699-02, 1702, 1704 — Kırım için kayıt yok (1699-01-26 Karlofça başka dosyalarda var; bu madde farklı olay).

| t | madde | kesinlik | kaynak |
|---|---|---|---|
| 1671-05-03 | Selim Giray 1. hanlık | gün | TDV selim-giray |
| 1688-01-01 | Kaçanik Boğazı'nda Habsburg'u püskürtme | yıl | TDV kirim |
| 1691-03-06 | Selim Giray hanlıktan çekildi | gün | TDV selim-giray |
| 1692-10-21 | Selim Giray 3. hanlık | gün | TDV selim-giray |
| 1699-02-16 | Selim Giray feragat (Devlet Giray adına) | gün | TDV selim-giray |
| 1702-12-24 | Selim Giray 4. hanlık | gün | TDV selim-giray |
| 1704-12-14 | Hacı Selim Giray öldü | gün | TDV selim-giray |
| 1769-01-01 | Kırım Giray Besarabya'dan Rus akını | yıl | TDV kirim |

Günler TDV'nin kendi hicrî + Miladî karşılığıdır (Rusya/Jülyen konusu yok; hicrî kesişim gerekmedi). Karlofça 24 Receb 1110 = 1699-01-26, feragat 15 Şâban 1110 = 16 Şubat 1699: 22 gün, hicrî tutarlı. Yeni madde yalnız 8 (en çok 12): 1517, 1574, 1590, 1635 için TDV 'kirim' (ilk 100.000 karakter) sayfasında olay yok → yazılmadı; 1699 Karlofça Kırım payı ayrı Kırım maddesi için okunmadı ('karlofca' sayfası yalnız arama özeti); `kirim` sayfasının son 37.892 karakteri **okunmadı** (offset 100000); ±30 gün maddesiz kırılmalara (1663, 1781) yeni madde yazılmadı, okunmadı.

## (c) 1502 — Altın Orda sonu (künye aşımı; karar verilmedi, devletler.js'e dokunulmadı)
- TDV 'Kırım' (https://islamansiklopedisi.org.tr/kirim), WebFetch özeti, Mac teyidi bekliyor: «1502’de Mengli Giray, Saray şehrini tahrip ederek Altın Orda Hanlığı’na son darbeyi vurduktan sonra» — **yalnız yıl, gün/ay YOK.** Metinde "Büyük Orda" ve "Şeyh Ahmed" okunmadı (geçmiyor).
- **Çelişki beyanı (hakem YAPILMADI):** Encyclopedia of Ukraine "Crimean Khanate" / "Tatars" arama özeti: Büyük Orda son lideri Şah-Ahmet'in ölümüyle (1505'te) sona erdi; sayfaların tam metni açılmadı, yalnız arama özeti okundu. Kapanış bu yüzden Büyük Orda'nın siyasi sonu (1502, Saray tahribi) ile hanedanın fiilî sonu (1505) arasında olabilir; `CELISKI-DEFTERI.md` kaydı gerekir.
- Brill EI², Treccani: bu turda aranmadı/okunmadı (Brill sonuç vermedi). 1502-03-01 gününe kaynak bulunamadı; künye t=1502-01-01 ile `s:` t=1502-03-01 arasındaki 2 ay için gün kaynağı YOK.

## Mac teyit URL'leri
https://islamansiklopedisi.org.tr/selim-giray · https://islamansiklopedisi.org.tr/kirim · https://islamansiklopedisi.org.tr/karlofca · EoU Crimean Khanate: https://www.encyclopediaofukraine.com/display.asp?linkpath=pages\C\R\CrimeanKhanate.htm

## K1b: Mac okuması (MACAIR 9.5, 9 Aralık 2026, TDV birebir)
- TDV «Altın Orda Hanlığı»: «1241-1502 yılları arasında Deştikıpçak'ta hüküm süren bir Türk-Moğol devleti»; «Ahmed Han'ın ölümünden sonra yerine geçen oğlu Şeyh Ahmed Han (1481-1502), dirayetsiz bir hükümdar…». Altın Orda SONU = 1502 YIL TEYİTLİ (TDV iki maddede: Altın Orda + Kırım); gün/ay YOK.
- TDV «Mengli Giray»da 1502/1505/Büyük Orda cümlesi YOK; 1505 Şah-Ahmed iddiası okunmadı.
- Künye aşımı (24 s: kaydı t 1502-03-01 > künye t 1502-01-01): sonu yıl düzeyinde kaynaklı, gün kaynağı yok → karar Emre sabah: (a) kayıtları 1502-01-01 hassasiyetine indir ya da (b) künyeyi genişlet. UMIT karar vermedi; devletler.js değişmedi.
