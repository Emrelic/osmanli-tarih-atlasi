# Çift teyitli düzeltmeler — UYGULAMA PLANI (2 Aralık 2026; veriye DOKUNULMADI)

Kapsam: `cift_teyit_aday.json` içindeki 13 ATLAS-HATASI + Taşoz/Amasra/Saraybosna. "okundu" = yerleşim kaydı dosyada açılıp okundu (Amasra, Taşoz, Saraybosna, Visoko, Buryat, Tolanaro,
Braga, A Coruña); öteki satırlarda "okundu" yalnız DUZELTME-ONERILERI.md'nin betikle çıkardığı dönem satırı demektir,
tam kayıt açılmadı ve engel tespiti ön değerlendirmedir.
Sonuç: hiçbiri tek satırlık tarih düzeltmesi değil. Üç sebep var:
  (a) boşluğa yeni yerleşim/petek ve o yerleşime tanıklı kaynak yazmayı gerektirir,
  (b) kaldırılan dönemin yerine kimin yazılacağı ayrı araştırma ister (yoksa Değişmez 1 delik açar),
  (c) Emre'nin ya da önceki oturumların bilinçli kararıyla çakışır → ÇELİŞKİ, Emre/KASA kararı.
Her düzeltme ayrıca Değişmez 2 gereği ±30 günde kronoloji maddesi ister; haritada görünmesi HAVVA koşusunu bekler.

| no | konu | satır | durum | engel |
|---|---|---|---|---|
| #204 Amasra | 1459-06-20 → 1461 | `data/yerlesimler.js:332` (kd, s, d) | okundu | (c) 1459 günü 4 kronoloji maddesine bağlı: `olaylar_ek5.js:92`, `kronoloji_italya_sehir.js:417-422`, `kronoloji_italya.js:447`, `ekokuma_dalga2.js:126`. Önceki oturum (KUTU-H1-1015) 1461'den 1459'a bilinçle çekmiş (TDV Mehmed II). TDV kendi içinde çelişik (Ceneviz/Fatih Camii 1461); Eyice 1461 "kabul edilmiştir" ama Hammer/Danişmend/Babinger'e dayanır (bağımsız değil). Hakemli karar eşit → TDV günü kalır kuralı. **ÇELİŞKİ.** |
| #204 Taşoz | `ceneviz 1281→1455` hatalı | `data/yerlesimler.js:689` | okundu | (b)+(c) 1453-05-29 sahibi Gattilusio (`gattilusio` devleti var, Limni `:672` örnek kalıp). 1453 öncesi sahip kaynakta yok; Osmanlı devri Miller 1455 sonu / TDV 1456 (çelişki). Gün yok. Yarım düzeltme `kd` zincirini bozar. |
| #203 Saraybosna | 1458 bitişi → 1463 | `data/yerlesimler.js:566` (`kur:"1458"`), `yerlesimler_ek2.js:51` Visoko, `yerlesimler_seyrek.js:270` | okundu | (c) `kur` bilinçli "en erken tanık" kalıbıyla (Emre 14 Ekim) 1458'e kırpıldı; 1448 maddesi (`olaylar_ek10.js:570`, "Saray ovasının ilhakı") var. Oruç/Šabanović'e göre Visoko 1463'e dek Kral vilayeti → Visoko `d:` 1448 yerine 1463 olmalı, ama bu 1448 maddesiyle ve `yer_yama.js:397` ile çakışır. Tek makale. **ÇELİŞKİ.** |
| S4-011 Buryat | 1631 Rusya | `data/yerlesimler_sibirya.js:35` | okundu | (b) 1631→1658 için kuzey-yuan zinciri 1368'de bitiyor; 1631-1658 sahibi (Halha/Altan Han?) kaynakta yok. |
| S5-021 Gallaecia | 395-409 delik | `data/yerlesimler_avrupa.js:269,271,321` | okundu | (a) Braga/A Coruña zaten `bati-roma 395→409`; delik Ourense/Lugo yöresinde yerleşimsiz petek. `suev` devleti f=409 mevcut. Yeni yerleşim + tanık gerekir (Hydatius/Marquez 2025 şehir adı vermiyor). |
| S3-024 Tolanaro | Fransa 1643-1792 | `data/yerlesimler_afrika2.js:2135-2136` | okundu | (b) Campbell/Wanquet: 1642-54, 1665-76, 1768-70. Bölünce 1770-1896 sahibi yok (Fort-Dauphin ya sahipsiz ya Merina) ve 1792-1960 `fransa-cumhuriyet` dilimi de yanlış (Madagaskar f ayrı kayıt). 5 yeni kırılış → 5 madde. |
| S2-018 Lagos/Nijerya | 1900-23 delik | `data/yerlesimler_afrika2.js:690,624,756` | okundu | (a) İbadan/İlorin/Lagos mevcut; delik arada petek yok. Yeni yerleşim gerekir. |
| S3-021 Kilikya Kapıları 1067 | Bizans koridoru | `data/yerlesimler.js:223,372,374` | okundu | (a) petek eksik; Niğde 1071'de bitiyor, Adana/Tarsus 1082-83. Koridor yerleşimi (Podandos/Tyana?) kaynaklı bulunmadı. |
| S5-020 Perm/Kama | 1598 öncesi Rusya | `data/yerlesimler_h2_rusya.js:212,364`, `yerlesimler_sibirya2.js:21,89` | okundu | (a) Kungur/Çerdın yerleşimi atlasta bulunmadı (aranmadı: yalnız öneri satırından). |
| S6-015 Doğu Türkistan | 1944-11-12 | `data/yerlesimler_ortaasya3.js:223,246,262`, `yerlesimler_asya.js:2942` | okundu | (a)+(b) `dogu-turkistan` devleti var mı doğrulanmadı; bitiş (1946/1949) kaynaksız. |
| S7-002 Alxa | 1679 Qing yok | `data/yerlesimler_ek21.js:138,144`, `yerlesimler_asya.js:2297,2307` | okundu | (b) Alxa'nın 1679-1684 sahibi (Hoşut/Dzungar) yazılmalı. |
| S7-004 Ningguta | koridor | `data/yerlesimler_asya.js:2784,2778`, `yerlesimler_nokta_asya_0917.js:40` | okundu | (a) koridorda yerleşim yok. |
| S7-028, S8-028 Hürmüz | delik Safevî/Timurlu | `data/yerlesimler.js:2169,2170,2173,2182` | okundu | (b) Lâr/Mînâb bir kez 1503-1736 safevi, 1393-1452 timurlu; delik Hürmüz Meliklik (tâbi) alanı → `v:` kararı. |
| S8-017, S8-022 Memluk | Gazze-Remle-Şam | `data/yerlesimler.js:868,876,1128,1668` | okundu | (a) Remle/Yafa/Gazze 1260-81 mevcut; delik Kahire-Gazze arası Sina petekleri. |

## KARAR (Emre, 3 Aralık 2026): "TDV günü kalsın"
- Amasra: atlas 1459 = TDV Mehmed II → **değişmez**.
- Saraybosna: atlas `kur` 1458 = TDV Saraybosna tanığı → **değişmez** (Visoko 1448 de olduğu gibi).
- Taşoz: **atlas TDV'de DEĞİL.** TDV 'Taşoz' (S. Kızıltoprak, c.40; 3 Aralık'ta okundu): "Taşoz'un 1456 yılı içinde diğer
  bazı adalarla birlikte Osmanlı idaresi altına girdiği anlaşılmaktadır"; aynı madde fethin kesin tarihinin tespit
  edilemediğini, Ağustos 1459 (Zağanos Paşa) zaptını, 1466 Venedik işgalini ve 1479 antlaşmasını da yazar. Gattilusio'ya
  veriliş II. Manuel devri (1391-1425, yıl yok). Atlas 1455-01-01 yazıyor. 1456'ya almak (UYGULANMADI, onay bekler):
  `yerlesimler.js:689` (`kd`, `s`, `d`) + `yer_yama_1923_1945.js:257` (`s` yaması 1281→1455) + `olaylar_ek5.js:129`
  maddesinden ("Bozcaada, İmroz ve Taşoz", 1455-01-01) Taşoz'u ayırıp 1456 maddesi yazmak (Değişmez 2) + çeviri tazeleme.

**Taşoz UYGULANDI (Emre: "Evet, 1456 yap"):** `yerlesimler.js` Taşoz satırı (`kd`,`s`,`d` → 1456-01-01, `s` kaynaklı),
`olaylar_ek5.js` 1455 maddesinden Taşoz ayrıldı + 1456-01-01 maddesi. `yer_yama*.js` dosyalarını hiçbir araç/sayfa
okumuyor (grep: girdi, paketle, denetle, index.html, uret_petek, app.js) — dokunulmadı.
**BORÇ (ölçülmedi):** `denetle`, `paketle yenile`, `surum_damgala` KOŞTURULMADI (Mac'te koşu sürüyor; koordinatör
talimatı 3 Aralık) · `paket_01.js` ve `kaynakca.js` eski maddeyi taşır · değişen/yeni maddenin çevirisi yok ·
haritada HAVVA/koşu sonrası görünür. Push öncesi bunlar şart.

## Öneri
1. Amasra, Saraybosna kapandı; Taşoz uygulandı, ölçüm bekliyor.
2. (a) türü için ortak iş: "boşluk petek yerleşimi" paketi — yeni yerleşim yazımı + `kaynak` + madde; HAVVA koşusunda
   ölçülür. Her biri ayrı küçük dal, ayrı onay.
3. (b) türü önce araştırma işi (yerine kimin yazılacağı).
