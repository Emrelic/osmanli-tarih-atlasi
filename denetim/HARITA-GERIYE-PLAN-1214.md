# HARİTA GERİYE YÜRÜYÜŞ PLANI — 2000'den 1886'ya (14 Aralık 2026)

Ölçüm: MAC, worktree `harita-2000-1214-8b935a`. Betik: `arac/harita_olay_dok.js` + `arac/harita_olay_eslestir.py` (CShapes 2.0 olay çıkarımı + kronoloji penceresi). Ham çıktı: Documents dışı geçici; yeniden üretmek ~1 dk. **Bu plan toplu uygulamayı BAŞLATMAZ; Emre onayı gerekir.**

## 1. Olay sayısı (CShapes 2.0, 1886-01-02 … 2000-12-31)
- **409 olay** (devlet × gün): **237 sınır değişimi** (ardışık kayıt simetrik farkı ≥200 km²) · **122 oluşum** · **50 bitiş**. Aynı güne yığılan olaylar çoktur (1919: 25, 1920: 22, 1991: 22, 1918: 18, 1913: 12, 1945: 12) ⇒ **ayrı gün sayısı ≈ 250–280** (tahmin; ayrık gün sayılmadı).
- En çok olaylı devletler: Rusya/SSCB 21 · Çin 8 · Romanya 8 · Kenya 7 · Mali 7 · Osmanlı/Türkiye 7 · Etiyopya 6 · Moritanya 6 · Macaristan 6 · Polonya 6 · Çekoslovakya 6 · Hindistan 5.
- On yıllara göre (olay · ±30 gün içinde herhangi kronoloji maddesi olan · toprak/antlaşma/`sinir` etiketli madde olan): 1880'ler 16·14·13 · 1890'lar 46·42·41 · 1900'ler 48·46·35 · **1910'lar 85·85·80** · 1920'ler 40·38·36 · 1930'lar 19·17·11 · 1940'lar 56·56·54 · 1950'ler 20·18·15 · 1960'lar 30·29·29 · 1970'ler 13·12·12 · (1980'ler **0** — CShapes bu on yılda alan ≥200 km² değişimi kaydetmiyor) · 1990'lar 34·33·33 · 2000 2·0·0.

## 2. Kronoloji eşleşmesi (Değişmez 2 ölçütü ±30 gün) — ÜST SINIR
- Atlasta 1885–2001 arası tarihli kronoloji maddesi: **2 831**.
- **390 / 409 olayın (%95,4)** ±30 gün penceresinde herhangi bir madde var; **359'unda (%87,8)** toprak/antlaşma/savaş türlü ya da `sinir` etiketli madde var. **19 olayın hiç maddesi yok** (örn. 1888-12 Gana/Togo sınırı, 1890-07 Zanzibar/Botsvana, 1892 BAE oluşumu, 1902-11 Şili–Arjantin hakemliği, 1924-07 Kenya–İtalyan Somalisi (Jubaland), 1930-07 Fransız Guyanı/Inini).
- ⚠️ **Bu bir ÜST SINIRDIR:** eşleşme yalnız TARİHE göre; devlet/ülke adıyla eşlenmedi (CShapes İngilizce ad ↔ atlas künye kimliği tablosu yok). Gerçek "o devletin o gün maddesi" oranı daha düşüktür. **İlk iş:** ad eşleme tablosu (CShapes gwcode → atlas künye id; ≈330 CShapes devleti/dönemi; yarı otomatik, Sonnet) — tahmini 60–80 bin token.
- Atlas D/E/F hattı kaydı hiçbir olay için yok (hatlar 1923-10-29'da bitiyor).

## 3. Dalga planı (10 yıllık dilimler)
Her dilim = ① olay listesi (betik) ② ad eşleme + kronoloji maddesi eksik olanların doldurulması (TDV→İSAM→TTK→… basamakları; kaynak okuyan iş Sonnet) ③ her olay için D/E/F hattı (hat geometrisi: kamu malı NE 10m ya da ilgili akademik/resmî sınır veri seti; CShapes ölçüt, KAYNAK DEĞİL) ④ künye/dönem/`__BOSLUK__` onarımı ⑤ `denetle` 0 ⑥ koşu.

| Dalga | Dilim | Olay | Not |
|---|---|---:|---|
| 0 | **2000 gövdesinin onarımı** (hayalet künye 15 devlet, delik %24,6, hat 2000'de 0) | — | Önce bu; geriye yürüyüşün zemini. Bkz. HARITA-2000-DENETIM-1214 §1–3 |
| 1 | 1991–2000 | 34 | SSCB/Yugoslavya/Çekoslovakya dağılma ağı; hatlar çoğu NE'den; 1991 tek günde 22 |
| 2 | 1981–1990 | 0 | CShapes kaydı yok (kronoloji tarafı Emre'ye sorulur) |
| 3 | 1971–1980 | 13 | |
| 4 | 1961–1970 | 30 | dekolonizasyon (Afrika) |
| 5 | 1951–1960 | 20 | |
| 6 | 1941–1950 | 56 | II. Dünya Savaşı sonrası, Hindistan 1947 |
| 7 | 1931–1940 | 19 | |
| 8 | 1921–1930 | 40 | 1923 ucu mevcut `d_sinirlar` ile bitişik: çakışma/ardıllık kontrolü şart |
| 9 | 1911–1920 | 85 | **en yoğun**; iki alt dilime bölünür (1911–15, 1916–20) |
| 10 | 1901–1910 | 48 | |
| 11 | 1891–1900 | 46 | |
| 12 | 1886–1890 | 16 | |

Toplam **13 dilim (12 + Dalga 0)**; Dalga 8–12'de mevcut 810 kayıtlı `d_sinirlar` 1923 öncesini zaten örtüyor (kapsama ve yeni olaylarla eşleme **ölçülmedi**); iş yoğunluğu esas olarak 1923 sonrasıdır.

## 4. Tahmini bedel (TAHMİN; ölçülmedi — bu turun gerçek ölçümü: tek tur +%6 üst sınırı içinde kaldı)
- Olay başına (kaynak okuma + hat + madde + denetle payı): ~4–8 bin token (Sonnet). 409 olay ≈ **1,6–3,3 M token** + ad eşleme ~70 bin + her dilimde `denetle` (~2,3 dk, modelsiz).
- Hesap haftalığına oranı ölçülmedi; **dilim başına haftalığın %2–4'ü** kaba tahmin (pilotun %'si ölçülmedi). Günlük tavan tablosuna göre dalga/gün: **1 dilim/gün**, yoğun dalga (9) 2 gün ⇒ toplam **~14–16 iş günü**.
- **Koşu:** her koşu 7–8 saat (MAC). Dilim başına koşu şart değil: hat kısıtı ve künye değişiklikleri koşuya birikir. Öneri: **her 2–3 dilimde 1 koşu ⇒ 5–6 koşu** + sonda 1 doğrulama koşusu ≈ **6–7 koşu ≈ 45–55 saat MAC**. (Koşuyu Emre başlatır.)

## 5. Makine önerisi
- **MAC:** koşu + ölçüm betikleri (shapely/pyproj venv; `harita2000_*` betikleri burada koştu); koşu sırasında yan iş ≤3 GB.
- **HAVVA (tek yazıcı):** hat/künye/madde yazımı; mesaide (Pzt–Cmt 09–19) yük verilmez.
- **KASA:** push kapısı. **Bulut:** *yalnız* yazma-parçalarında (kaynak siteleri çoğu kapalı); kaynak okuma bilgisayara.
- Kaynak darlığı: TDV Nepal/Orta Asya/Afrika'da zayıf; ikinci basamak İSAM/TTK/DergiPark; yabancı akademik (IBRU, Hertslet, IBS) gerekecek; kaynak okunamazsa borç defterine "okunmadı".

## 6. 1886 ÖNCESİ — kaynak ihtiyacı (ayrı yazılır)
CShapes 1886'da başlar (Berlin Konferansı sonrası). Öncesi için **egemen-devlet sınır veri seti bilinmiyor**; ihtiyaç: (a) antlaşma metni ve sınır tahdit raporları (Hertslet, *Map of Europe by Treaty* 1875–91; Parry *Consolidated Treaty Series*; ulusal arşivler); (b) akademik tarihî atlaslar (ör. *Historical Atlas of the Islamic World*, *Putzger*, Schwarzenbach) — telif sorunu: geometri değil bilgi/atıf; (c) hakemli hat seti: GeaCron/Euratlas ticari (kullanılmaz); **Natural Earth tabanlı elle çizim + kaynaklı tarif** (mevcut `d_sinirlar` 1923-öncesi yöntemi). Mevcut 810 hat 1923'e kadar; **1886-önü hat kapsamı ve geometri kalitesi ölçülmedi.** Dalga 13+ (1886 öncesi) ayrı Emre kararı ister.

## 7. Emre'ye sorular (öneri ilk sırada)
1. **Lisans:** CShapes CC BY-NC-SA 4.0 — yalnız ölçüt olarak kullanalım, geometri/hat kaynağı olarak KULLANMAYALIM (öneri: evet). Onay?
2. **Dalga 0 önce mi?** 2000 gövdesindeki hayalet künye (15 devlet) + %24,6 delik, hat işinden büyük kusur; öneri: hatlardan ÖNCE onar. Onay?
3. **"Milimetrik":** NE 10m ince ölçek (~1:10 000 000; p95 ≈ 3–5 km sapma). Milimetrik (≤1 km) için hat başına sınır tahdit/arazi veri seti gerek (kaynak darlığı + bedel ×3–5). Eşik 5 km → 1 km mi? (Öneri: pilot sonrası 2 km.)
4. **Sınıf:** 2000 hatları E; F için 2000 tanınma tablosu gerekli (`TANINMA-1923-0916.json` 1923'tür). Tablo yazılsın mı?
5. **1980'ler:** CShapes olay yok; kronoloji tarafı (örn. 1980'ler dekolonizasyon, Namibya 1990, Zimbabve 1980) elle denetlensin mi?
6. **Toplu uygulama başlat:** dalga/gün ve koşu sıklığı (6–7 koşu) onayı. **Şu an hiçbirine geçilmedi.**
