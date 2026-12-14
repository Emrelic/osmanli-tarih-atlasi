# SAVAŞ KARTI HATTI — DEVAM NOTU (14 Aralık 2026, oturum savas-kartlari-1214)

Dal: `savas-kartlari-1214` (main'e push YOK). Emre D1-D3'ü onayladı (14.12, kendi ekranında). D4+ ve önem ≤3 küçük çatışmalar için onay YOK.

## Yapılan (dalda)
| dalga | dosya | kart | durum |
|---|---|---:|---|
| pilot | `data/ekokuma_savas_1214.js` (`EKOKUMA_SAVAS_1214`) | 13 | tamam |
| D1 genel savaş üst kartları | `data/ekokuma_savas_d1_1214.js` (`EKOKUMA_SAVAS_D1_1214`) | 63 | tamam; `zincir`: 18 alt kart bağlı |
| D2 meydan muharebesi (önem 5 + D1'den devreden 14) | `data/ekokuma_savas_d2_1214.js` (`EKOKUMA_SAVAS_D2_1214`) | 103 | tamam |
Toplam 179 kart, hepsi `yayin_adayi:false`. Çelişkiler `CELISKI-DEFTERI.md` Ç-SV-1..46. Kullanım: haftalık %30 → %31 (sınır +%8 ⇒ %38).

## Yapılacak: D3 (önem 4 meydan muharebesi, 205 madde)
1. `py arac/savas_kart_plan.py --dalga D3 --dalga-cikti <scratch>/dalga_D3.json` → listeyi üret (kartlı olanlar otomatik düşer).
2. Listeyi 8 dilime böl (tarih sırası; ~26 madde/dilim); 2 Sonnet ajan aynı anda.
3. Ajan brifi: BRIF.md (kart şeması, kaynak kuralı) + BRIF3.md (muharebe kartı: metin ≤1400 krk, id `sv-<yer>-<yıl>`, `zincir:["<D1 üst id>"]`, mükerrer grep, "okundu"/"YALNIZ ARAMA ÖZETİ" ayrımı, CELISKI satırları). Brif dosyaları scratchpad'dedir ve KAYBOLABİLİR; yeniden yazılırsa şu kurallar şart: kaynak sırası (TDV 403 ise UA taklidi/CAPTCHA aşma YOK; kureansiklopedi DİA özeti, EBSCO, DergiPark, akademik sayfa), tek rakam uydurma yok, her kartta en az bir tam sayfa gövde oku, Vikipedi kaynak değil.
4. Birleştir: `node arac/savas_kart_birlestir.js d3 <parçalar>` (id çift, olay, metin ≤1500, yayin_adayi:false sınar) → `node arac/savas_kart_zincir.js` (üst kartlara alt bağ ekler; idempotent) → olay eşlemesi %100 (ek_okuma_aday ile) → `py arac/denetle.py` çıkış 0 → commit + push.
5. Her dalga öncesi/sonrası kullanım ölç; toplam +%8'i (≈%38) geçmesin.

## Açık sorunlar
- D2'de 5+ kart yalnız arama özetine dayanıyor (A ve B dilimleri tümü; en zayıf `sv-belh-900`, `sv-iljecheon-936`); ek akademik okuma gerekir, o zamana kadar gizli.
- Yükleyici satırı (`index.html`/`js/app.js` dosya adları `ekokuma_savas_1214`, `_d1_1214`, `_d2_1214`) KASA'ya borç (BORC-DEFTERI C-SV-1214-1).
- `ek_okuma_aday` eşleme sezgisi: aynı gün birden çok madde varsa ad jetonu çakışması gerekir; olay adı seçerken başlıktan ayırt edici kelime kullan.
- D4 (önem 5-4 çatışma/kuşatma, 689 madde) ve önem ≤3 için Emre onayı yok.
