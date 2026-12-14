# EK OKUMA — KÜLTÜR pilotu ve plan (14.12.2026)

Dal: claude/ek-okuma-kultur-1214-9665f0 (main'e push yok). Kart dosyası: data/ekokuma_kultur_1214.js (EKOKUMA_KULTUR_1214). Alan: `kultur:{alan,konu,medeniyet}`; tür `kultur-sanat`.

## Aday havuzu (kronoloji maddeleri, kaba anahtar-sözcük taraması, 9558 madde okundu; önem>=4 ya da kültür/imar etiketli)
Tarama anahtar sözcükle yapıldı: YAKLAŞIK sayı (yanlış eşleşmeler var, ör. «maç» Dalmaçya'yı yakaladı; elle süzülmedi).
| konu | aday | önem>=4 | dosya |
|---|---|---|---|
| a sanat akımları | 25 | 10 | 15 |
| b mimari | 247 | 98 | 57 |
| c kültürel faaliyet | 108 | 40 | 40 |
| d spor | 11 (gerçek ≈2) | 10 | 8 |
| e edebiyat/sinema/tiyatro | 49 | 30 | 29 |
Spor havuzu fiilen boş: kronolojide yalnız 1896 Olimpiyat maddesi var. Spor için önce kronoloji maddesi yazılmalı (antik Olimpiyat 776 MÖ, cirit/güreş, futbol kurumlaşması, FIFA 1904): kart ondan sonra.
Zaten kartlı konular elendi (Globe 1599, Levnî, Cihangir minyatürü, Nevâî tezkiresi…). Mimari: Osmanlı yapılarının kartı `ekokuma_mimari*.js`'te var; yeni havuz Osmanlı dışı.

## Yazılan 7 kart
| kart | alan | bölge | dil/kaynak | yayin_adayi |
|---|---|---|---|---|
| Sistina tavanı 1512 | sanat | İtalya | Vatikan Müzeleri + EBSCO | false (EBSCO hakemli değil) |
| Türkmen minyatürü 1478 | sanat | İran | Azhand 2018 + Hayashi 2012 (yalnız özet) | false |
| Gutenberg 1440 | kültürel | Almanya | Gutenberg Müzesi, LoC, BnF, Princeton | çift teyit |
| Krakov Akademisi 1364/1400 | kültürel | Polonya | UJ, study.gov.pl, Cath. Enc. | çift teyit (akademik monografi değil) |
| Olimpiyat 1896 | spor | Yunanistan | Olympedia, EBSCO, OSU Origins | çift teyit |
| Lumière 1895 | sinema | Fransa | Hérodote, Guinness, EBSCO, Cinémathèque, NatGeo | false (hakemli yok) |
| Rustaveli ~1200 | edebiyat | Gürcistan | Beck Papers + TSU (özet) | false |
7 bölge, 5 dil alanı (TR/EN/FR/PL/KA kaynak); AR/FA/ZH/JA/İT kaynak bu pilotta okunamadı.
Beyan edilen tarih tartışmaları: Sistina günü (tamamlanma ≤31 Ekim / ayin 1 Kasım), Gutenberg «1440» tahmin, Olimpiyat Jülyen 25 Mart, Lumière «ilk» iddiası, Rustaveli yıl, Türkmen adı.

## Elenen 2 konu (okunan kaynak yetersiz → BORC-DEFTERI)
- Uluğ Bey Medresesi 1417-21 (Semerkant): yalnız MIT ders sayfası + Aga Khan kaydı okundu; mimar atfı doğrulanmadı (Buhara medresesi ile karışma riski); Kâşî/Kuşçu programı kaynağı 403.
- Tebriz Gökmescid 1465 (Cihan Şah): TDV, Iranica, Seçgin (taranmış PDF) okunamadı; yalnız iki özet; mimar atfı (Nimetullah el-Bevvâb / Muhammed el-Bevvâb / Hacı Ali Küçeçi) ve deprem yılı (1779/1780) çözülemedi.
Bu iki konu yerel kütüphane/PDF erişimi olan makinede ya da OCR ile (TDV, Seçgin 2015) yeniden denenmeli. Mimari kart sayısı bu yüzden 0; kota (konu başı ≤2) boş kaldı.

## Gerçek maliyet
Alt ajan A: 114 bin token (46 araç çağrısı, 5 konu, 3 başarılı). Alt ajan B: 106 bin (40 çağrı, 4 konu). Ana oturum (tarama, kart yazımı, plan): ≈45 bin (tahmin; ölçülmedi). Toplam ≈265 bin / 7 kart ≈ 38 bin token kart başına (bütçe 39 bin ile uyumlu). Başarısız konular dahil konu başına ≈30 bin. Kaynak erişim başarısızlığı (403/429, taranmış PDF) maliyetin büyük kısmı; açılamayan 8+ kaynak.

## Sonraki dalgalar (öneri)
1. Spor: önce kronoloji maddeleri (antik Olimpiyat, futbol kurumlaşması 1863 FA, FIFA 1904, Osmanlı güreş/cirit), sonra 2 kart.
2. Mimari Osmanlı dışı yüksek önemli: Alhambra, Angkor Vat, Tac Mahal, Notre-Dame/Chartres, Ayasofya 537 — önce kronoloji maddesi var mı ölç (Ayasofya, Alhambra bu taramada çıkmadı).
3. Sanat akımları (Rönesans-Barok-Empresyonizm, Çin/Japon resim ekolleri): havuzda ≈10 madde, Doğu Asya maddeleri kronolojide yok.
4. Edebiyat: Dante, Şehnâme (Firdevsî 1010), Shakespeare (kartlı), Kochanowski 1578, Mahtumkulu.
5. Çok dilli kaynak: AR/FA/ZH/JA kaynak okuyan alt ajan ve OCR; bu pilotta yok.
