# #601 — Amasya emirliği: sonraki motor değişikliği için hazırlık (EMRELIC, 28.12.2026)

Genel koordinatör kararı (Emre onayı DEĞİL): renk anahtarı bir sonraki motor değişikliğine alınır,
28.12 akşamı koşusuna değil. O güne kadar veri olduğu gibi kalır. Bu dosya yalnız hazırlıktır;
`renkler.py`, `devletler.js`, `yerlesimler*.js` değişmedi.

## Okunan kaynaklar

- **Özcan** — Selim Özcan, "Amasya'da Sancak Beyliği Yapan Şehzadeler Döneminde Amasya Şehri", Amasya Ü.
  İlahiyat Fak. Dergisi 5, s. 71, 73 — https://dergipark.org.tr/en/download/article-file/19685
- **Yücel** — M. Yaşar Yücel, "Kastamonu'nun İlk Fethine Kadar Osmanlı-Candar Münasebetleri (1361-1392)"
  (künye Zachariadou'nun atfından: Tarih Araştırmaları Dergisi I/1, 1963, s. 133-144), s. 135, 141 —
  https://dergipark.org.tr/tr/download/article-file/783185
- **Zachariadou** — E. A. Zachariadou, "I. Bayezid ve Kadı Burhaneddin Arasındaki Çekişmede II. Manuel
  Palaiologos" (çev. Keçiş–Çeler; aslı BSOAS 1980), OTAM 30 (2011) —
  https://dergipark.org.tr/tr/download/article-file/113999
- **Turan** — İ. Turan, Ortaçağ Araştırmaları Dergisi 6/2 (2023), s. 456, 462 —
  https://dergipark.org.tr/en/download/article-file/2967763
- **TDV "Amasya": okunamadı** (site otomatik çekmeyi reddediyor; engel aşılmadı). Özcan'ın 1360 bilgisi
  TDV/DİA'ya dayandığı için 1360, TDV'den bağımsız ikinci teyit sayılmaz.

## 1. Emirliğin başı ve sonu

| Uç | Kaynak ne diyor | Sonuç |
|---|---|---|
| Baş | Özcan s. 71: Hacı Şadgeldi 1360'ta Eretna'dan ayrılıp müstakil beylik oldu (dayanağı DİA). Zerrin Günal Öden (Belleten, dergipark article-file/1545942), pdf s. 1: Alâeddin Ali döneminde (metinde 1363-1380) Amasya'da Hacı Şadgeldi bağımsız hükümdar gibi davranıyor. | **1360-01-01, yıl hassasiyeti, beyanlı** (tek açık yıl, DİA kökenli) |
| Sürüş | Yücel s. 135: 1383 sonrası Amasya emîri Ahmed Bey; s. 141: 1391'de Simalu kalesi Amasya emîrine ait. Zachariadou: 1391 seferinde Ahmed "Amasya beyi". Turan s. 462: Ahmed Burhâneddin'le antlaşma yapıyor. | 1381-1391 arasında şehir emîrindir; Burhâneddin'in değil |
| 1386 | Özcan s. 73: Osmancık, Gümüş ve Amasya 1386'da Osmanlı egemenliğini tanıdı; Şehzade Bayezid gelip beyliği Osmanlı'ya bağladı (dayanağı Hüsameddin, Amasya Tarihi III, s. 84-85). | Yücel ve Zachariadou 1391'de Ahmed'i hâlâ Amasya emîri gösteriyor → 1386 en çok **tâbilik** sayılabilir (benim çıkarımım) |
| Son (Osmanlı'ya geçiş) | **Gün bulunamadı.** Okuduğum akademik metinlerde devir tarihi yok. Arama özetleri 1392'yi TDV "I. Bayezid"e dayandırıyor; o sayfayı okumadım. | Atlasın `1393-06-01` günü **doğrulanmadı**; yeni kaynak çıkana dek dokunulmasın |

## 2. Hangi yerleşim

| Yerleşim | Emirliğin mi | Dayanak |
|---|---|---|
| Amasya | Evet, 1360 - en az 1391 | yukarıdaki tablo |
| Merzifon | **Çelişkili.** Yücel s. 135: c. 1383-85'te "Emir Ahmed'e ait Merzifon" (Bezm u Rezm s. 302-303). Zachariadou (pdf s. 4): 1391'de "Taşanoğulları (Merzifon yöresinin beyi)", Ahmed'den ayrı bir müttefik. | 1381-1385 emirlik; sonrası için karar verilemedi (Taşanoğulları'nın da künyesi/rengi yok) |
| Ladik (Amasya) | **Bulunamadı.** Öden'in dipnotunda Kubadoğulları'nın Ladik'te oturduğu geçiyor (Hüsameddin'den), tarih yok. | veri değişmesin |
| Osmancık | **Emirliğe ait olduğu bulunamadı.** Özcan s. 73 Osmancık'ı Amasya'dan ayrı sayıyor; Zachariadou 1391'de Burhâneddin'in Osmancık yöresini kendisinin saydığını yazıyor. | emirliğe verilmesin |

## 3. Künye taslağı

```
id: "amasya-emirligi"      harita: "amasya-emirligi"
ad: "Amasya Emirliği (Şadgeldioğulları)"
tur: "devlet"  bolge: "anadolu"  baskent: "Amasya"
f: "1360-01-01"  (yıl hassasiyeti; beyan: Özcan s.71, DİA kökenli)
t: "1393-06-01"  (atlasın bugünkü Osmanlı devir günüyle hizalı; DOĞRULANMADI, ic_not'ta yazılmalı)
kaynak: Özcan; Yücel s.135,141; Zachariadou (OTAM 30); Turan s.456,462
```

Önerilen renk: **`#8e24aa`** (mor). Burhâneddin `#155412`, Eretna `#00bc60`, Tâceddin `#e8a018`,
Candar `#e03018`, Hacıemîr `#ef6c00` yeşil/turuncu/kırmızı; mor hepsinden ayrılır. `renk_olc.py` ile
ölçülmedi (yazma makinesi).

Motor değişikliğiyle birlikte: Amasya (ve 1381-1385 için Merzifon) `eretna`/`burhaneddin` dilimlerinin
emirliğe verilmesi; 1360 ve 1381 uçlarında kronoloji maddesi (Değişmez 2) — `m-024124` 1381 sonbaharı
maddesi var, 1360 için yeni madde gerekir.
