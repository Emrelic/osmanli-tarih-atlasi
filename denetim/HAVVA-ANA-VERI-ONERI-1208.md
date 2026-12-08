# Ana veri için öneriler — HAVVA, Roma programı (8 Aralık 2026)

Roma programı R3/R4 araştırması sırasında ana verideki (main) maddelerle çelişen ya da onları
güne çıkarabilecek kaynaklar okundu. **Veriye yazılmadı**; bu belge öneridir. Satır numaraları
`origin/main` 309cdd35b içindir. Kaynak metinleri repoda değil:
`C:\Users\user\Documents\atlas-kaynaklar\roma-r3 | roma-r4 | roma-r4b | roma-r5` (HAVVA).
"Okundu" = alt ajan metni açıp okudu; koordinatör oturumu kaynak cümlelerini ayrıca doğrulamadı.

## A · Düzeltme önerileri

| # | Madde (dosya:satır) | Şimdiki | Öneri | Dayanak | Güven |
|---|---|---|---|---|---|
| 1 | Kleidion — `data/kronoloji_cok_once1281_avrupa.js:22` | `1014-01-01`, "29 Temmuz doğrulanamadı" | `1014-07-29` yap ya da maddeyi kaldır (aynı olay `olaylar_ortacag_bizans_balkan.js:42` m-004226'da `1014-07-29`) | Cambridge Medieval History IV (1923) + Finlay: 29 Temmuz 1014 (iki kaynak, okundu) | yüksek; çift kayıt tutarsız |
| 2 | VIII. Mikhael — `data/olaylar_ortacag_bizans_balkan.js:107` m-007376 | `1261-08-15` "Ayasofya'da taç giydi" | Metni kaynakla sına: 15 Ağustos şehre GİRİŞ günü olabilir | CMH IV: 15 Ağustos imparatorun şehre girişi, ikinci taç giymeye gün vermiyor; Vasiliev 1952: giriş "Ağustos başı" | orta; hakemlik gerekir (TDV "Bizans" cümlesi ham metinden okunmalı) |
| 3 | II. Manuel — `data/kronoloji_bizans.js:402` m-009037 | `1399-01-01` (yıl) | `1399-12-10` | TDV "Bayezid I" + Doukas (Magoulias çev., çevirmen notu): 10 Aralık 1399 | orta; Doukas günü çevirmenin hesabı |
| 4 | II. Manuel Londra'da — `data/kronoloji_bizans.js:408` m-009075 | `1400-12-01` (ay) | `1400-12-21` | Magoulias dipnotu (Doukas'ın kendi metni Londra'yı anmaz) | düşük; tek kaynak, ikincil not |
| 5 | Kantakuzenos tahttan çekildi — `data/kronoloji_bizans.js:268` m-008503 | `1354-01-01` (yıl) | Aralık 1354; gün ÇELİŞKİLİ: 10 Aralık (Nicol 1968) / 4 Aralık (Magoulias) | yıl 1354: TDV "Bizans", TDV "Orhan" ("Aralık 1354"), Nicol, Doukas, Vasiliev; 1355: TDV "Cantacasin", CMH IV tablosu | yıl yüksek; gün hakemlikte |
| 6 | VIII. Mikhael öldü — `data/kronoloji_bizans.js:95` m-007680 | kaynak satırı Britannica | kaynağı değiştir | CMH IV: 11 Aralık 1282 (okundu, tek kaynak) | gün aynı; yalnız kaynak satırı |
| 7 | Bayezid ablukası — `data/kronoloji_bizans.js:371` m-008925 | `1391-01-01`, metinde "on bir yıl" | Süre ifadesini sına | TDV "Bayezid I": 1391'de abluka, sıkı kuşatma 1394'ten | orta; metin düzeltmesi |
| 8 | İtalya'nın geri alınışı — atlastaki 553 ve 554 sınır maddeleri (`kronoloji_sinir_antik_roma.js`) | 553 / 554 | 555 ile sına | TDV "Bizans", Bury 1923, Gibbon: 555; Bury 1889: savaşın sonu 553; 552 Gotların kesin yenilgisi | orta; sınır maddesi olduğundan Değişmez 2 ile birlikte ele alınmalı |

## B · Bilgi (düzeltme önerisi değil)

- **Samuil'in ölümü 6 Ekim 1014** (`kronoloji_cok_once1281_avrupa.js:24`, `olaylar_ortacag_bizans_balkan.js:43`):
  okunan CMH IV "iki gün sonra" der, günü vermez. Maddenin kendi kaynağı ("HE") bu turda okunmadı;
  çelişki değil, ikinci teyit bulunamadı.
- **Dorylaion 1176 "boşaltıldı"**: ek okuma ajanı atlasta böyle bir madde gördüğünü, TDV "Kılıcarslan II"
  maddesinin ise Manuel'in Dorylaion'u yıkmadığını söylediğini bildirdi. Maddenin satırı bu oturumda
  bulunamadı (ölçülemedi); `olaylar_ek5.js:632` Dorylaion'un 1180'de Selçuklulara geçtiğini yazıyor.
- **Ani 16 Ağustos 1064**: TDV "Alparslan" günü veriyor; atlastaki 1064 doğru.
- **İznik 1075 / 1078**: TDV "İznik" ve "Süleyman Şah I": ele geçiriliş 1075, devletin kuruluşu 1078;
  ana verideki m-004846 (1078) ile uyumlu.
- **Atlasta yerleşimi olmayan yerler** (savaş kayıtlarında koordinat boş kaldı): Daras, Yermük, Akroinon,
  Taginae, Ad Decimum, Tricamarum, Miryokefalon, Levunion, Sarısu ovası, Abydos, Kirşehir, Hasankale.
  Yerleşim dosyaları koşu inişine kadar bekletildiği için eklenmedi.
