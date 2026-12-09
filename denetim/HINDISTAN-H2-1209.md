# HİNDİSTAN H2 — BOYA, KÜNYE AŞIMI, EKSİK YER (9 Aralık 2026, SALT-OKUMA)

**Ölçüm yeri:** worktree `agent-a08b6ac8c15e30375`, dal `hindistan-H2-1209` (taban `origin/babur-delhi-envanter-1209`, veri = `origin/main` @ `afe4329aa`). Yöntem: node+vm betikleri (scratchpad `h2.js`, `h2b.js`; `data/*.js` yüklenir, `YERLESIMLER*` taranır; 5652 koordinatlı yerleşim kaydı) + `arac/uret_petek.py` / `arac/renkler.py` / `data/devletler.js` OKUMA. Hiçbir data/arac dosyası değişmedi; denetle/paketle/koşu/push_kapisi yok. **Kaynak sayfası (TDV vb.) bu turda AÇILMADI: aşağıdaki "okunmadı" etiketi tüm gün/kaynak iddiaları için geçerlidir; karar verilmedi.**

## 1. 5 Delhi kimliği haritada boyanıyor mu? — EVET (delik DEĞİL)

| id | künyede `harita:` | `BOYALAR`da `harita:` anahtarı | `s:` kaydı | sonuç |
|---|---|---|---|---|
| delhi-memluk | `delhi-sultanligi` (devletler.js 5505-5507) | `delhi-sultanligi` VAR (`renkler.py` 3680, `#20d820`) | 3 | boyanır, Delhi rengi |
| delhi-halaci | `delhi-sultanligi` | aynı | 2 | boyanır |
| delhi-tugluk | `delhi-sultanligi` | aynı | 3 | boyanır |
| delhi-seyyid | `delhi-sultanligi` | aynı | 2 | boyanır |
| delhi-ludi | `delhi-sultanligi` | aynı | 2 | boyanır |

**Mekanizma (okundu):** `uret_petek.py` ~1127-1155 "YOL A'" (25 Ağustos 2026): `s:`teki `d` `BOYALAR`da yoksa ve künyede `harita:` varsa ve o anahtar `BOYALAR`daysa `sp["d"]` o anahtara çevrilir; `_HARITA_ALT` künyeden (`girdi.oku_devletler()`) okunur (455-476). 5 kimliğin beşi de bu yoldan geçer; log satırı "boya anahtarı `harita:`ya düşen dönem: N" bunu sayar. Yani `BOYALAR`a eklemek GEREKMEZ: palet değişimi (7-8 sa tam koşu) gereksiz. Palet değiştirmek yerine mevcut düzen (künye `harita:` → `delhi-sultanligi`) zaten en ucuz çözümdür.
Kalan sınırlar (ölçülmedi, tahmin): (a) beş hanedan haritada tek renktir, hanedan değişimi renkle görünmez, yalnız kronoloji/dönem sınırı ile; (b) `UYARI boya` satırı bu 5 için basılmaz; doğrulama için bir sonraki koşu logunda `delhi-` UYARI aranmalı (koşu çıktısı bu turda okunmadı); (c) denetle'nin hayalet/BOYALAR kontrolü `harita:` düşüşünü bilmiyorsa yanlış-pozitif verebilir (denetle.py okunmadı).
**Öneri:** işlem yok; envanterdeki "5 YOK" satırını "künye `harita:` ile düşer, boyalı" diye düzelt.

## 2. Komşu künye aşımı (güney-asya künyeleri, `s:` f/t künye f/t'yi aşıyor)

Ölçüm: 34 kayıt; 7'si antik (maurya 1, magadha 1, pandya-1 1, gandhara-mahajanapada 1, erken-harappa 1, harappa 2; kapsam dışı) → **27 komşu** = Gucerat 7 + Bengal 10 + kalan 10. Sınıf = CLAUDE.md "künye aşımı" kuralının ÖNERİSİ; karar yok. Günler kayıtta olduğu gibi, kaynak okunmadı.

| künye (f/t) | kayıt (`s:` f/t) | aşım | öneri sınıf | dayanak adayı |
|---|---|---|---|---|
| gucerat-sultanligi (1407-01-01 / 1573-01-01) | Sûrat, Kanbâyet, Broaç, Cûnâgadh (f 1472), Çampâner (f 1484), Baroda, Somnât: hepsi t **1573-02-26** | +56 g, aynı yıl | **GENİŞLET**: künye t yıl hassasiyetli (01-01 yıl-ucu); aynı polity sürüyor, ardıl Bâbür eyaleti. Önce günü kaynakla teyit, sonra künye t + `kesinlik` | TDV «gucerat» (künyenin kaynak alanı; okunmadı), Ekber dönemi TDV «Ekber/Bâbürlüler» (okunmadı) |
| bengal-sultanligi (1340-01-01 / 1576-01-01) | Mungîr, Bhâgalpûr, Gaur, Pandua, Dakka, Sonârgâon, Hûglî: t **1576-07-12**; Kattak, Puri, Bâlâsor: f 1568, t 1576-07-12 | +193 g, aynı yıl | **GENİŞLET** (künye t yıl ucu; kaynağı «1576'da Ekber» der), ardıl Bâbür; Orissa 3 kaydı (Kattak/Puri/Bâlâsor) ayrıca sorgulanmalı: orada Bengal mı Karrânî/Orissa mı sahip (okunmadı) | TDV «bengal» (künye alıntısı: «1576'da Ekber Şah»; sayfa okunmadı), Banglapedia (künye `ic_not` anar; okunmadı) |
| maratha (1674-06-06 / 1818-06-03) | Ecmîr 1756-01-01 → 1818-06-25 | +22 g | **KISALT** (t 1818-06-03) ya da **sahip sorgusu**: Ecmîr 1756'dan sonra Marathalar içinde Sindhia'nın olabilir; künye bağlı mı doğrulanmalı | TDV «maratha», «sindhia/Şindiye» (okunmadı) |
| racput (1000-01-01 / 1947-08-15) | Çitor 1615-02-05 → 1948-04-18; Udeypûr 1559 → 1948-04-18; Haldighati 1281 → 1948-04-18 | +247 g | **ardıl yapı**: 1947-08-15 sonrası Mevâr prensliği Hindistan'a katılımı (1948-04-18); künye ucu uzatılıp "prenslik" mi, ardıl künye mi? Karar Emre/hakemli | TDV «racput/Râcputlar» (okunmadı), Rajasthan Birliği kaynakları (okunmadı) |
| bicapur (1489-01-01 / 1686-09-22) | Bangalor 1565-01-05 → 1687-01-01; Vellor, Arcot 1656 → 1687-09-21 | +101/+364 g | **KISALT** (t 1686-09-22; devlet öldü) ve 1686-87 sonrası sahip = Bâbür/Maratha/Karnatak nevabları kaynakla; alt boşluk için "boşluk merdiveni" | TDV «bicapur» (okunmadı), Eaton *Deccan* (okunmadı) |
| kocin (1102 / 1503-01-01) | Koçin 1281 → 1503-09-01 | +243 g | **GENİŞLET** ya da **ardıl** (Portekiz himayesinde Koçin Râcası sürer) | TDV «kocin/Cochin» (okunmadı) |
| seylan-sinhala (1070 / 1518-01-01) | Kolombo 1281 → 1518-09-01 | +243 g | **ardıl** (Portekiz Kolombo 1518; Kotte krallığı ayrı) ya da künye GENİŞLET | TDV «seylan» (okunmadı) |
| ingiliz-hindistani (f 1757-06-23) | Kalküta f **1757-01-02** | −172 g (ERKEN) | **KISALT/f düzelt**: Kalküta 1757-01-02'de 1757-06-23'ten önce başka sahip (bengal-nevabligi?) kayıt gerektirir; kayıt künye f'ye çekilir ya da önceki dönem eklenir | TDV «bengal», «Plassey» (okunmadı) |

Not: "+gün" künye ucu ile kayıt ucu arasındaki farktır (ölçüm). Gucerat/Bengal aşımlarının ortak nedeni künye t'nin `YYYY-01-01` yıl-ucu olması; gün teyidi tek kaynak okuyunca (TDV bengal/gucerat) iki künye de tek dosya düzenlemesiyle kapanır.

## 3. Eksik yerler — 3 km ölçütü (5652 kayıt; ad/id/alias + metin taraması)

| yer | arama (ad varyantları) | en yakın kayıt | sonuç | öneri |
|---|---|---|---|---|
| **Pânipat** | Panipat/Pânîpet/Paniput/Pânipat | **`Pânipat` VAR** (`yerlesimler_asya.js:281`, lat 29.3900 lon 76.9770, k:3, d:[]); yaklaşık Panipat (29.39, 76.96) ile 1,3 km | **ENVANTER HATALI**: "YOK" yanlış (ad regex'i `Pânipat`'ı kaçırmış). Ekleme YOK; mükerrer olur. Ayrıca `d:[]` boş: Panipat I/II/III günlerinde sahip tanımı gerekebilir (ayrı iş, H4) | yok (var) |
| **Fatehpur Sikri** | fatehpur/fatihpur/sikri/sīkri | en yakın Bharatpûr 22,3 km | **bulunamadı** (kayıt yok, 3 km ölçütü boş) | ekleme önerisi: Fatehpur Sīkrī (Ekber başkenti 1571-1585). Koordinat **okunmadı** (kaynaklı değil; yaklaşık ~27,09 / ~77,66 bellek, yazılamaz); önce TDV/EI² «Fatḥpūr Sīkrī» koordinat+yıl kaynağı oku; kaynak okunmadan ekleme |
| **Plassey (Pâlâsî/Palashi)** | plassey/palasi/pâlâsî/palashi | en yakın Karnasuvarna 26,4 km | **`yerlesimler*.js`de yok**; ama `data/yer_yama_ing.js:139-140` `eksik_nokta:{ad:"Plassey (Palashi)", enlem:23.8, boylam:88.257, kaynak:"standart akademik kaynak — Plassey Savaşı meydanı"}` var (kaynak alanı genel, yazar/sayfa yok → KAYNAKLI sayılmaz) | ekleme önerisi: Plassey/Palashi ancak kaynaklı koordinat okununca (EI², Banglapedia, TDV «bengal»); şimdi eksik_nokta yamasına güvenme |

Yerleşim ekleme motor girdisidir (`yerlesimler*.js`): veri işi sonrası MAC koşusu ister; bu belge yazmaz.

## 4. Sınırlar ve borç (BORC-DEFTERI'ne girmedi: bu tur yalnız belge)
- Hiç kaynak sayfası açılmadı (TDV gucerat/bengal/delhi-sultanligi/babur-devleti): "bulunamadı" değil **"okunmadı"**. Sıradaki iş: bu 4 TDV sayfasını oku, 17 Gucerat+Bengal+Racput+Bicapur gününü kaynağa bağla.
- Envanter düzeltmeleri: ① 5 Delhi kimliği boyalıdır; ② Panipat yerleşimi vardır.
- Karar gereken (Emre/hakemli): Racput 1947→1948 ardıl mı künye uzatma mı; Maratha/Ecmîr sahibi.
