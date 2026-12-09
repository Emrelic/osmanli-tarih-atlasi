# MEMLÜK M2 — KÜNYE AŞIMI SINIFLANDIRMASI VE EKSİK YERLER (9 Aralık 2026) — ÖNERİ, KARAR DEĞİL

Ölçüm yeri: `origin/memluk-envanter-1209` ağacı (taban `afe4329aa`), `arac/girdi_listesi.py` 129 dosya, hepsi node+vm ile yüklendi (hata 0), **5650 yerleşim**. Betikler scratchpad `m2a-m2g.js`. Hiçbir data dosyası değişmedi. TDV sayfaları bu oturumda WebFetch ile açıldı (özetleyici model üzerinden; birebir alıntı değil, **sayfa gövdesi elle doğrulanmadı** — yazıya geçmeden önce `GET` ile teyit şart).

## 1. Künye aşımı: 19 `s:` kaydı (`devletler.js` künyesine göre, 11 kimlik)
Künye `memluk`: f 1250-01-01, **t 1517-04-13**. Ölçüm: 17 kayıt `memluk` + 1 `eyyubi` (Dimyat) + 1 `abbasi` (Kûfe) = 19 (envanterle aynı). Görev metni "19 memluk" der; ölçülen **17 memluk**.

| # | yerleşim | dosya | s: (f → t) | aşım | sınıf (öneri) |
|---|---|---|---|---|---|
| 1-2 | Mekke, Medine | yerlesimler.js | 1261-06-09 → 1517-07-06 | t +84 g | H |
| 3-5 | Cidde, Yenbu, Tebük | yerlesimler.js | 1281-01-01 → 1517-07-06 | t +84 g | H |
| 6 | Tâif | yerlesimler.js | 1281-01-01 → 1517-07-06 | t +84 g | H |
| 7 | Zebîd | yerlesimler.js | 1516-06-20 → 1517-07-06 | t +84 g | Z (ayrı) |
| 8-11 | el-Ulâ, Medâin-i Sâlih, el-Vech, Hayber | yerlesimler_ok101.js | 1281-01-01 → 1517-07-06 | t +84 g | H |
| 12-13 | Bedir, Râbiğ | yerlesimler_ok107.js | 1281-01-01 → 1517-07-06 | t +84 g | H |
| 14-15 | Türabe, Hurma (Tâif doğusu) | yerlesimler_nokta_ortadogu_0917.js | 1281-01-01 → 1517-07-06 | t +84 g | H |
| 16 | İskenderiye | yerlesimler.js | 1250-04-30 → 1517-05-19 | t +36 g | M |
| 17 | Tellülkebîr | yerlesimler_zincir64.js | 1281-01-01 → 1517-05-19 | t +36 g | M (komşudan devralma) |
| 18 | Dimyat (eyyubi) | (yerlesimler.js) | 1171-09-04 → 1171-09-13 | f −9 g | E |
| 19 | Kûfe (abbasi) | (yerlesimler.js) | 0749-09-02 → 0945-12-19 | f −87 g | A |
(18-19 dosya adı betikte basılmadı: "ölçülmedi"; kapsam dışı, 1 satırlık not.)
Memlük künye f 1250-01-01: aşan kayıt YOK (en erken f = İskenderiye 1250-04-30).

### Sınıflandırma (CLAUDE.md: devlet öldüyse KISALT · aynı polity sürüyorsa GENİŞLET · ardıl yapı geçtiyse ARDIL KÜNYE)
**M (Mısır, 2 kayıt) — KISALT.** Dayanak: Memlük devleti Tomanbay'ın idamıyla sona erer (TDV «Memlükler» ve «Ridâniye Savaşı»: "21 Rebîülevvel 923 / 13 Nisan 1517", Bâbüzüveyle). Künye t doğru; aşan uç yanlış. Öneri: t → 1517-04-13. 04-13 → 05-19 arası (36 g) iki seçenek: (a) Osmanlı/Mısır ardılı 04-13'ten (TDV Ridâniye: idam Osmanlı idaresini tamamlar) ve madde `m-010662` (İskenderiye teslimi 05-19, atlas kaydı, kaynak etiketi `iskenderiye`, **TDV gövdesi bu oturumda okunmadı**) ile çelişir; (b) 04-13 → 05-19 beyanlı `__BOSLUK__` DEĞİL, çünkü şehir fiilen Memlük valisindeydi (donanma teslimi). Dayanak ikilemi → **ÇELİŞKİ defteri satırı öner**: "Mısır fethi 04-13 mü 05-19 mu" (TDV idam günü ↔ atlas olaylar_ek5 05-19). Karar Emre/hakem. Tellülkebîr: kaydın kendi notu "memluk sonu 1517-05-19" komşudan devralma, BEYANLI YAKLAŞIKLIK; İskenderiye çözülünce aynı kararı izler.
**H (Hicaz, 14 kayıt) — ÖNERİ: dönemi KISALT (t 1517-04-13) + 04-13 → 07-06 BEYANLI dilim; künye GENİŞLETME önerilmez.** Gerekçe: (1) Memlük devleti 04-13'te öldü; künyeyi 07-06'ya çekmek Hicaz için bir sınır kaydırması olur ve Mısır/Şam kayıtlarıyla (t 04-13) çelişir (künye tek, kayıtların hepsi bunu genişletir → motor Hicaz'a 84 gün hayalet Memlük verir = "hayalet devlet"). (2) Hicaz Mekke Şerifliği metbûluğu modelindedir (Emre #23): hutbe/metbû devlet sahip yazılır; metbû Memlük 04-13'te yok, yeni metbû (Osmanlı) hutba/bîatla 07-06'da kurulur. Dolayısıyla 84 gün **metbûsuz dilim**; `__BOSLUK__` kuralı (kaynak "kimsenindi" demiyor ∧ komşuya itmek yanlış) uygun görünür ama "Berekât bu aralıkta kime tâbi" kaynakta **okunmadı**; seçenek (b) 04-13 → 07-06 Osmanlı'ya yaz (TDV Hicaz: "sulhen ve teyemmünen" geçti, gün yok) = tarih uydurma riski. **Önerim (a): `__BOSLUK__` 04-13 → 07-06 + beyan**, 07-06'dan itibaren ardıl (Osmanlı) kaydı. Neden: boşluk beyanı yaklaşıklıktan iyidir (VERI-YAPISI). Karşı görüş: Mısır'da fiilî hâkimiyet 1517-04-13 öncesi/sonrası ayrımı Hicaz'da sürmedi, bu da 84 g boşluğun görsel olarak gürültü olduğunu gösterebilir → Emre kararı (görünürlük ↔ doğruluk). Ardıl künye: Osmanlı Hicaz'ı için `devletler.js` künyesi/dönem zinciri (şu an Mekke/Medine/Cidde'de 1517-07-06 → 1803/1916 arası **s: kaydı YOK**; üst katman `m:`/`kd:`/sınır dönemleri sahibi veriyor olabilir — **ölçülmedi**; Değişmez 1 sahipsizlik sonucu bu oturumda ölçülmedi, denetle yasak).
**Z (Zebîd) — AYRI SORUN.** s: `1516-06-20 → 1517-07-06 memluk`; önceki kayıt `tahiri 1454 → 1516-06-20`. TDV «Zebîd»: "Tâhirîler döneminde (1454-1517) devam ettirdi" → yıl 1517 Tâhirî sonu; atlas 1516-06-20 Memlük f'si "Osmanlı denizcilerinin Kızıldeniz'e ilk girişi" olayından (olay kaynağı, yerleşim tanıklığı DEĞİL, kayıt kendi notunda beyanlı). `kronoloji_cok_memluk.js:29` ic_not_d: t 07-06 "TDV günü vermiyor; Hicaz olayından taşınmış". Öneri: t → 1517-04-13 ya da Tâhirî zincirini 1517'ye uzat (f/t yıl hassasiyeti ile) — **Zebîd 1516-06-20→1517'de kimin olduğu kaynakta bulunamadı**; Memlük sahipliğinin yıl-gün dayanağı yok → borç defteri + çelişki satırı (TDV Tâhirî 1517 ↔ atlas Memlük 1516-06-20).
**E (Dimyat, eyyubi)**: f 9 gün künye f'ten önce; Fâtımî→Eyyûbî devri 1171-09-13 künye günü; öneri KISALT f → 1171-09-13 (yeni künye günü zaten kaynaklı), 09-04 → 09-13 dilimi Fâtımî'ye ait mi: **okunmadı**.
**A (Kûfe, abbasi)**: f 0749-09-02 künye f 0749-11-28'den 87 g önce; öneri KISALT, 09-02 → 11-28 Emevî mi bölge mi **okunmadı**. İkisi de Memlük konusu dışı (envanter tespiti).

### 1517-04-13 ve 1517-07-06 günlerinin dayanağı (kimin ne dediği)
| gün | olay | kim diyor | durum |
|---|---|---|---|
| 1517-04-13 | Tomanbay'ın idamı, Memlük sonu | TDV «Memlükler» ve TDV «Ridâniye Savaşı»: "21 Rebîülevvel 923 / 13 Nisan 1517"; atlas `olaylar_ek5.js:180` kaynak etiketi `tomanbay`; `kronoloji_memluk.js:360` | TDV iki maddede aynı; hicrî 21 Rebîülevvel 923 = 13 Nisan 1517 (24 Mart = 1 Rebîülevvel varsayımıyla, TDV'nin kendi eşleşmesi) |
| 1517-07-06 | Mekke heyeti (Ebû Nümeyy) 1. kabul | TDV «Mekke» (WebFetch özeti): "16 ve 22 Cemâziyelâhir 923 (6 ve 12 Temmuz 1517)" iki kabul; heyetin gönderiliş günü verilmemiş | **07-06 = padişahın heyeti kabul günü; Hicaz'ın Osmanlı'ya geçiş günü değil.** Aynı sayfa geçişi "Mısır'ın fethinden sonra"; TDV «Hicaz»: "sulhen ve teyemmünen" 1517, gün yok |
| 1517-07-12 | 2. kabul/hutbe/Hâdimü'l-Haremeyn | aynı TDV «Mekke» 22 Cemâziyelâhir; atlas `olaylar_ek5.js:184` | `s:`te kullanılmamış |
Yani künye aşımının ucundaki **07-06 geçiş günü değil, ilk kabul günüdür**; geçiş = kabul + hutbe sürecidir, TDV tek gün vermez. Bu, "Hicaz t'si 07-06 mı 07-12 mi yoksa 04-13+boşluk mu" sorusunu gün hassasiyetinde **teyitsiz** bırakır: ÇELİŞKİ-defterine öner.

### Memlük sonu / diğer günler (TDV bu oturumda)
| olay | TDV | not |
|---|---|---|
| Mercidâbık | «Memlükler»: 25 Receb 922 / 24 Ağustos 1516 | Mercidâbık sayfası okunmadı |
| Ridâniye | «Memlükler»: 29 Zilhicce 922 / 23 Ocak 1517; «Ridâniye Savaşı» (özet): **28 Zilhicce 922 / 22 Ocak 1517** ilerleyiş başlangıcı, "bazı kaynaklar 29/23 der" | **TDV içi çelişki, 22 ↔ 23 Ocak**; `memluk` Kahire `t` 1517-01-24 (Kahire `s:` 1252→1517-01-24) bunlarla 1-2 g farklı; sayfa gövdesiyle teyit şart |
| Kahire'ye giriş | «Ridâniye Savaşı»: 23 Muharrem 923 / 15 Şubat 1517 | Kahire `s:` 01-24'te bitiyor (kaynağı okunmadı) |
| TDV «Kahire», «Yavuz Sultan Selim» | Yavuz maddesi "bk. SELİM I"; Mısır bilgisi yok. «Kahire» **bu oturumda açılmadı (okunmadı)**; «Selim I» açılmadı |
Öneri: Memlük sonu için kaynaklı gün = **13 Nisan 1517** (TDV iki madde). Hakem için: Ridâniye 22/23, Kahire 01-24 ↔ 02-15.

## 2. Eksik yerler (3 km ölçütü, ad varyantları, 5650 yerleşim)
| aranan | bulundu mu | en yakın kayıt (km) | öneri |
|---|---|---|---|
| Kerek (Karak, Eyyûbî kolu `eyyubi-kerek` 1229-1249) | **VAR: "Kerak"** (31.181,35.703; yerlesimler.js) | 0.3 | EKLEME YOK. Sorun zincir: Kerak `s:` yalnız `memluk 1263-01-01 → 1517-01-01` (hem t yıl hassasiyeti hem 1229-1263 Eyyûbî/Kerek kolu **kayıtsız**); `eyyubi-kerek` künyesi 0 `s:` kaydı. Abi merkez: Kahire/Dımaşk (Boşluk merdiveni ⑤), kaynak okunmadı |
| Fustât | **VAR: "Eski Kahire (Babilon Kalesi)"** (30.006,31.232) | 0.1 | EKLEME YOK; "Fustât" ad varyantı/ic_not. `s:` 969 Fâtımî → 1171 Eyyûbî → 1250 → 1281 memluk (1281'den sonrası Kahire'ye emilmiş?) — ölçülmedi |
| Hısn el-Ekrâd | **VAR: "Krak des Chevaliers"** (34.757,36.294; once1281_yt_ortadogu) | 0.0 | EKLEME YOK; fakat `s:` kaydı **0** ⇒ sahipsiz olabilir; zincir önerisi: Hospitalier → Memlük (Baybars fethi, TDV gün **okunmadı**) → Osmanlı (1516-17); abi merkez Trablusşam/Humus **okunmadı** |
| Kal'at el-Cebel (Kahire Kalesi) | yok (tam ad); coğrafî ≈ Kahire içi | Kahire 2.7 (koordinat ~30.029,31.262, kaynaksız) | EKLEME YOK (kale ≠ yerleşim; 3 km eşiğinde Kahire'ye çok yakın, mükerrer riski). Koordinat okunmadı |
| Ridâniye | yok | Kahire 5.1 (≈30.075,31.285 kaynaksız) | savaş alanı/muharebe → `savaslar*.js`; yerleşim eklenmez. `savaslar` kaydı envanterde var |
| Mercidâbık | yok | Arpad (Tall Rif‘at) 9.9; Azez 16.8 | `savaslar*.js`; yerleşim eklenmez (Dabık yerleşimi: koordinat **okunmadı**) |
| Ayn Câlût | yok | Megiddo 16.0 | `savaslar*.js`/kronoloji 1260-09-03; yerleşim önerilmez (yer: Zerîn/Ayn Harûd, koordinat **okunmadı**) |
Sonuç: aranan 7 addan **3 yer zaten var** (Kerak, Eski Kahire, Krak), **3 muharebe alanı** yerleşim olarak gerekmez, **1 kale (Kal'at el-Cebel)** mükerrer; **ekleme önerisi 0**. Asıl iş: Kerak/Krak zincir boşlukları ve `eyyubi-kerek`/`eyyubi-halep` vb. kollarda `s:` sıfır. Envanterin "YOK" listesi tam ad aramasıydı; varyant yok sayıldığı için hatalıydı (düzelt).

## Borç/çelişki satırı önerileri (deftere ben yazmadım; M2 yalnız belge)
1. ÇELİŞKİ: Hicaz geçiş günü (07-06 kabul / 07-12 hutbe / 04-13 Memlük sonu) kaynakta tek gün yok.
2. ÇELİŞKİ: Mısır'ın fethi 04-13 ↔ 05-19 (İskenderiye).
3. ÇELİŞKİ: Ridâniye 22 ↔ 23 Ocak 1517 (TDV iki madde); Kahire `s:` t 01-24.
4. ÇELİŞKİ: Zebîd 1516-06-20 Memlük ↔ TDV Tâhirîler 1454-1517.
5. BORÇ: TDV «Kahire», «Selim I», «Mercidâbık» okunmadı; Krak/Kerak/Zerîn koordinat ve gün okunmadı; Mekke sayfası 100000. karakterden sonrası okunmadı (40203 kr); Hicaz Osmanlı dönemi (1517-1803) `s:` boşluğunun üst katmanı ölçülmedi.
