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
1. **Beklenen gövde değişimi görünmeyen toprak olayı (10; 7'si yalnız-yıl `-01-01`, 3'ü gün tarihli):** Malva 1562,
   Bengal isyanı 1338, Gurlu–Multan 1175-07-22, Gurlu–Nadia 1205 (m-006435), Delhi–Kabâce 1228-11-30, Moğol 1226,
   Moğol–Taiyuan 1234-02-09, Moğol 1256, Gupta 0401, Arakan 1430. Gün/yıl teyidi: `HINDISTAN-TEYIT-1223.md`
   (1234 maddesi ve başkaları için düzeltme adayı var); toplu düzeltme yapılmadı.
2. **`tur` yönü ile `devlet` alanı çelişiyor görünüyor (5):** Delhi–Malva 1305 (`devlet: delhi-sultanligi` = kazanan,
   `tur: toprak-kayip`, alan **+50 864 km²**), Delhi 1857-09-21 (`devlet: ingiliz-hindistani` kazanan, `toprak-kayip`),
   Çandernagor 1950-05-02 (`devlet: hindistan-cumhuriyeti` kazanan, `toprak-kayip`, ~10 km² olduğundan alan farkı 0),
   Gazneli-Lahor 1157, Moğol–Hemedan 1221. Kural: `tur` yönü `devlet`e göredir (değişmedi). Atlas genelindeki aday
   listesi ve 20'lik örneklem: `HINDISTAN-TUR-ORNEKLEM-1223.md`. Veri değiştirilmedi.
3. **Antlaşma maddeleri (6):** Sugauli onayı 1816-03-04 (Kumaon/Tibet; −456 km², olay yerinden 1147 km uzakta: odak
   yeri Leh/Katmandu), Anglo-Tibet 1890-08-27, 1894-08-23, **İngiliz-Nepal** 1860-11-01, Afgan 1919-08-08 (Rawalpindi)
   ve 1922-02-06. Karar: 1860, 1894, 1922 `toprak:true` kalsın; 1816, 1890, 1919 "yanlış adayı"
   (kaynak: `HINDISTAN-TUR-ORNEKLEM-1223.md` 3. bölüm).
4. **Odak yeri uzak (3):** Siyam 1868-07-03 (521 km), Londra Anlaşması 1915-09-28 Borneo (2113 km: Hollanda–Britanya
   sınırı yerine başka bir kayma yakalıyor), 1916-08-17 Hollanda–Portekiz Timor. Sınır işaretleme maddesi
   gerçek gövde kaymasına bağlanamıyor → eşleme zayıf.

## Önerilen sonraki adım (düzeltme için kaynak gerek)
- `tur` adaylarını (`devlet` kazanan + `toprak-kayip`) listeden tek tek düzelt; `__BOSLUK__` `devlet`li olanları ayır.
- Sınıf 1'in 10 maddesi için `HINDISTAN-TEYIT-1223.md` sonuçlarını uygula.
- 1816, 1890, 1919 `toprak:true` bayrağını kaldırmadan önce Değişmez 2 etkisini ölç.
- Bu tarama **eski haritada** yapıldı; koşu inince yeniden ölç.
