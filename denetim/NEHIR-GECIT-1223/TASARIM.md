# Nehir ve geçiş noktaları katmanı — TASARIM (23.12.2026, Emre emri)

## Mevcut durum (ölçüldü)
- **Nehir hattı sitede ZATEN VAR:** `g-nehir` (Natural Earth 10m, 1454 çizgi, `veri-kaynak/ne_10m_rivers.geojson`
  7,3 MB ham; sitede `data/altlik_nehir.js` 1,7 MB, açılışta yüklenir, `js/app.js` ~2948: minzoom 3.5,
  `#4a86b8`, 0,6 px). Yeni nehir geometrisi **gerekmiyor**; yalnız (a) ana nehirleri adıyla öne çıkarma
  (b) **geçiş noktaları** yeni katmandır.
- NE özelliklerinde `scalerank` (0-10; ≤3 = 83 ad, ana nehirler), `name_en`, `min_zoom` var.

## Katman 1 — "Nehirler" (vurgu, yeni veri yok)
- Mevcut `g-nehir` üstüne ikinci filtreli çizgi katmanı `g-nehir-ana`: `scalerank ≤ 4` (~160 çizgi),
  kalınlık 1,4 px, minzoom 2, ad etiketi (`name_en`/Türkçe ad eşlemesi) minzoom 4. Kaynak aynı
  `ALTLIK.nehir` (ek indirme yok). Geri kalan akarsu minzoom 3.5 olarak kalır.

## Katman 2 — "Geçiş noktaları" (yeni, `data/nehir_gecit_*.js`)
Şema (`window.NEHIR_GECIT_<KISA> = [ … ]`, `index.html`e `<script>` satırı, dosya başına ≤ 150 kayıt):
```
{ id:"tuna-vidin-1",          // nehir-yer-no
  ad:"Vidin", nehir:"Tuna",  // nehir adı NE `name_en` ile eşleşecek biçimde (Danube)
  nehir_ne:"Danube",         // NE name_en (vurgu/bağlantı için)
  ll:[22.87,43.99],          // boylam,enlem — kaynaktan; kaynakta yoksa NE nehir hattına İNDİRİLMİŞ nokta
  tur:"kopru|sigliktir|feribot|ordu|ticaret|baraj-gecit",
  f:"1396-09-25", t:null,    // dönem (gün hassasiyeti kurallarına uyar; bilinmeyen yıl yazılmaz)
  hassas:"gun|yil|yuzyil",
  kunye:"1-2 cümle, kaynakta aynen olan olgu",
  kaynak:"Yazar, Başlık, cilt/sayfa ya da URL (tek ciddi akademik kaynak)",
  ic_not:"TEK CİDDİ KAYNAK (Emre kararı 22.12.2026): …; koordinat kaynağı: …",
  onem:1|2|3 }
```
- **Tür sınıfları:** `kopru` (tarihî köprü), `sigliktir` (doğal sığlık/gedik/geçit), `feribot` (kayık/sal/feribot),
  `ordu` (kaynaklı ünlü ordu/sefer geçişi — olay günlü), `ticaret` (kervan/ticaret yolu geçidi).
- **Onem:** 1 = dünya tarihi (tüm zoomlarda ≥3), 2 = bölgesel (zoom ≥5), 3 = yerel (zoom ≥7).
- **Render:** tek GeoJSON kaynağı `gecit` (JS dizisinden kurulur), `circle` katmanı (tür başına renk,
  şekil ayırtı için halka/dolu) + minzoom `onem`e göre `step` ifadesi; tıklayınca `Popup`: yer · nehir · tür ·
  dönem · kaynak. Katman **bayrakla kapalı** (`?nehirgecit=1` ya da arayüz anahtarı); varsayılan kapalı ⇒
  yayında yük sıfır. Veri betiği yalnız bayrak açılınca dinamik yüklenir (`altlikBetik` örüntüsü).
- **Zaman:** nokta `f/t` aralığına göre kronoloji gününde süzülür (köprü yapılmadan önce görünmez);
  `ordu` olayları o günün ±30 gün penceresinde parlar.
- Kronolojiyle ilişki: ordu geçişi olayı kronolojide varsa kayıt `olay_id` ile bağlanır (sonraki aşama).

## Boyut hedefi ve yük
- Hedef: ~60-100 nehir × ortalama 3-6 kaynaklı geçiş = **300-500 nokta** (kademeli; pilot 30).
  ~350 B/kayıt ⇒ ≤ 180 KB ham, gzip ~50 KB. Açılışta **0 bayt** (bayrak kapalı).
- Nehir çizgisi için ek bayt yok (mevcut altlık yeniden kullanılır).

## Veri kuralları (özet)
- Yalnız kaynaklı nokta; kaynak okunmadıysa nokta yazılmaz, `BORC-DEFTERI`ne satır. Vikipedi/forum/blog yok.
- Koordinat: kaynak verdiyse o; vermediyse nehir hattı (NE) üzerine yerleşim adıyla en yakın nokta + `ic_not`ta
  "koordinat: NE nehir hattına indirildi" beyanı; tahmin yok. 403 siteler aşılmaz.
- Takvim: Jülyen/Gregoryen sınırı (1582-10-15) ve hicrî kuralları CLAUDE.md'deki gibi.

## Pilot (limit sıfırlanınca)
Tuna, Fırat, Dicle, Ren, Nil × ≤6 kaynaklı geçiş → `data/nehir_gecit_pilot.js` (`window.NEHIR_GECIT_PILOT`),
render prototipi `js/app.js`'te bayrakla kapalı, yerel `python3 -m http.server` ile ölçüm, dal itilir, main'e GİTMEZ.
