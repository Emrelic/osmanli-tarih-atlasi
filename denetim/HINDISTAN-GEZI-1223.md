# Hindistan grubu harita gezisi (grup 12) — KASA, 23 Aralık 2026

Ölçüm: `arac/olay_harita_uyum.py` (dal `origin/olay-harita-uyum-2212`), `main` 1ec8ef30e,
**ESKİ harita (KOŞU ÖNCESİ)**; çıktı `denetim/OLAY-HARITA-UYUM-2212/hindistan.tsv`.
Kapsam: Delhi hanedanları, Vijayanagara, Maratha, Mogol/Bâbürlü, Bengal, Gucerat, Malva, Nepal, Seylan,
Gazneli/Gurlu, Maurya/Gupta/Satavahana/Pallava, İngiliz/Fransız/Portekiz/Danimarka/Hollanda Hindistanı,
Hindistan/Pakistan/Bangladeş (43 devlet kimliği).

## Sayılar
217 toprak maddesi: **UYUMLU 185** (5'i ±gün kaymalı) · **UYUMSUZ 24** · **ÖLÇÜLEMEDİ 8**.
Düzeltme yapılmadı: aşağıdaki bulguların hiçbiri "kaynakla teyitli açık veri hatası" eşiğine gelmedi
(çoğu ölçüm aracı sınırı ya da yalnız-yıl hassasiyeti); veri dosyasına dokunulmadı.

## ÖLÇÜLEMEDİ (8) — araç sınırı, veri hatası değil
- Delhi hanedan kuruluşları (Halacî 1290-06-13, Tuğluk 1320-09-06, Seyyid 1414-05-28, Lûdî 1451-01-01):
  `delhi-halaci/-tugluk/-seyyid/-ludi` hanedanlık künyesidir, `harita:"delhi-sultanligi"` ile tek boyaya bağlıdır;
  haritada hanedan değişimi gövde değişimi vermez (doğru). Araç `harita:` takma adını çözmüyor → "devlet kimliği yok".
  **Öneri:** `olay_harita_uyum.py` devlet kimliğini `devletler.js` `harita:` alanından çözsün (motor dosyası değil).
- 4 MÖ madde (Maurya -0323, Sunga -0186, Satavahana -0029 ×2): araç MÖ tarihi okumuyor.

## UYUMSUZ (24) — sınıflar
1. **Yalnız-yıl (`-01-01`) toprak olayı, ±30 gün içinde gövde değişimi yok (10):** Malva yıkılış 1562, Bengal isyan
   1338, Gurlu 1175, Delhi–Kabâce 1228, Moğol 1226 ve 1234-02-09 (Jin), Gupta 0401, Arakan 1430, Moğol 1256, 1221.
   Beklenen durum: yalnız yıl teyitli madde sınıra bağlı değilse `YYYY-01-01`; gövde kayması başka tarihte olabilir.
   Gün teyidi ayrı iştir (kaynak merdiveni); toplu düzeltme yapılmadı.
2. **`tur` yönü ile `devlet` alanı çelişiyor görünüyor (5):** Delhi–Malva 1305 (`devlet: delhi-sultanligi` = kazanan,
   `tur: toprak-kayip`, alan **+50 864 km²**), Delhi 1857-09-21 (`devlet: ingiliz-hindistani` kazanan, `toprak-kayip`),
   Çandernagor 1950-05-02 (`devlet: hindistan-cumhuriyeti` kazanan, `toprak-kayip`, ~10 km² olduğundan alan farkı 0),
   Gazneli-Lahor 1157, Moğol 1221. Veri dosyası kuralı ("`tur` olayın `devlet`e göre yönü mü, taraflardan kaybedene göre mi")
   bu dosyalarda tutarlı değil → **düzeltme yapılmadı**, kural netleşmeden `tur` değiştirmek Değişmez 2'yi etkiler.
3. **Antlaşma, toprak değişimi beklenmeyen (6):** Sugauli onayı 1816-03-04 (Kumaon/Tibet; −456 km², olay yerinden
   1147 km uzakta: odak yeri Leh/Katmandu), Anglo-Tibet 1890-08-27, 1894-08-23, Çin-Nepal 1860-11-01, Afgan
   1919-08-08 (Rawalpindi) ve 1922-02-06. Bunlar tanıma/sınır işaretleme antlaşmasıdır; `toprak:true` bayrağı sorgulanmalı.
4. **Odak yeri uzak (3):** Siyam 1868-07-03 (521 km), Londra Anlaşması 1915-09-28 Borneo (2113 km: Hollanda–Britanya
   sınırı yerine başka bir kayma yakalıyor), 1916-08-17 Hollanda–Portekiz Timor. Sınır işaretleme maddesi
   gerçek gövde kaymasına bağlanamıyor → eşleme zayıf.

## Önerilen sonraki adım (düzeltme için kaynak gerek)
- `tur` yön kuralını tek cümleyle belirle (sahibi Emre/MACAIR), sonra 5 maddeyi hizala.
- Yalnız-yıl 10 maddenin gün teyidi için TDV/Majumdar/Chandra/Ali kaynaklarıyla küçük bir tur.
- Sınır işaretleme antlaşmalarında `toprak:true` bayrağını gözden geçir.
- Bu tarama **eski haritada** yapıldı; koşu inince yeniden ölç.
