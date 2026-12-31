# IKIZ-HUKUM-LAB-3112 — sitede görünen aynı devlet çiftleri (LAB, 31.12.2026)

Genel koordinatör (MACAIR 27 ARALIK-B) görevi ②. Veri değişmedi; taban origin/main (birleşik ağaç).
Girdi: dört bölgenin `cift-ayni-devlet` (+?) satırları (Orta Asya 142, Asya 328, Batı Avrupa+İtalya 345, Anadolu+Arap 103 = 918 yarım);
betik her satırı eşiyle tam metinden birleştirdi (`ikiz_cift.js`): **613 çift**, 62 satır eşi bulunamadığı için düştü
(bugünkü main'de birleştirilmiş/silinmiş olabilir). Hüküm: 4 Sonnet ajanı, tam metinden (b, d, gun, kesinlik, toprak, kaynak, ic_not).

## Sonuç
| hüküm | çift |
|---|---|
| AYNI-OLAY-BIRI-SILINSIN | 492 |
| AYNI-OLAY-IKISI-KALSIN | 64 |
| AYRI-OLAY | 50 |
| BELIRSIZ | 7 (çoğu "aynı kimlik iki kayıtta": m-940633, m-024341, m-028286, m-029986, m-030092, m-023903, m-023747) |

- **Değişmez 2 sınaması (betik, `ikiz_sina.py`):** silinen `olaylar*`/`kronoloji_sinir*` evrenindeyken kalan evren dışı olan
  çift **0**. `toprak:true` evren dışı maddede kırılmanın kalan tarafından taşındığı `aciklama`da yazılı.
- **Kümeler:** 3+ maddelik 55 küme (`kume` sütunu, örn. Talikota, Edo Bakufu, Milano 1395, Magenta). 11 kimlik bir çiftte silinen,
  ötekinde kalan (zincir: A→B→C) — `denetim` sütununda "kume birlikte karar"; **silme çift çift değil küme küme uygulanmalı.**
- Silinenlerin çoğu `devletler.js` künye maddesi (kaynaksız ya da yalnız yıl); kalan çoğu günlü, kaynaklı, evrendeki kronoloji maddesi.
- `aktar` = silinenden kalana taşınacak tam cümle; `gun_dayanak` = gün farkında hangisi ve neden; `atif` = kalana eklenecek atıf
  (Vikipedi dayanaklı atıflar taşınmadı).
- IKISI-KALSIN'ın çoğu ya yerleşim bazlı kırılma maddesi ya da çözülmemiş gün çelişkisi (Ferrara 1598, Kunming 1382, Arnavutluk 1939
  6/7 Nisan, Siena 1552, Kıbrıs 1426, Tâceddinoğulları 1392/1398) — kaynak taraması gerekir.

## LAB denetimi: rastgele 20 çift (tohum 3112) → 20/20 kabul
Alma-Ata 1991 · Monako 1297 · İtalya cumhuriyeti 1946 · Oudenaarde 1708 · Mussolini 1945 · Benî Hâlid 1752 · Toskana 1860 ·
Sind 1527 · Buhara 1920 · Karaman 1474 (IKISI-KALSIN, doğru) · Como 1335 · Alaş Orda 1917 · Plakkaat 1581 · Gelre 1339 ·
Nogay 1569 · Verona 1387 · Villafranca 1859 · Uman 1856 · Pétain 1940 · Behmenî 1347.
Notlar: Oudenaarde'de kalanın dayanağı Britannica (kural: tek dayanak olamaz) — silinen NAM kaynağı `atif` olarak taşınmalı.
Monako'da kalan m-007836'nın başlığı ASCII'ye inmiş ("Francois", "Kayaligi") — ayrı düzeltme.
Ölçülmedi: silinen maddelere başka yerden (odak, post-it, çeviri) atıf yapılıp yapılmadığı.
