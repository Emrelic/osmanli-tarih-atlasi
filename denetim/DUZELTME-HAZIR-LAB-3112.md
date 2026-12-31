# DUZELTME-HAZIR-LAB-3112 — dört bölgenin metin bulguları düzeltmeye hazır (LAB, 31.12.2026)

Genel koordinatör (MACAIR 27 ARALIK-B) görevi ①. Veri DEĞİŞMEDİ; taban origin/main (birleşik ağaç, 31.12).
Girdi: GEZI-METIN-{ORTAASYA,ASYA,BATIAVRUPA,ANADOLU-ARAP}-3112.tsv'nin çelişki (263), 01-01 iken kaynakta gün/ay (155),
görünür iç not (434), anakronik ad (14) satırları + köşeli etiket/kalıp listesi (401). Her bulgu betikle (`zengin.js`) veride
t + başlık önekiyle **kimliğe** bağlandı (1242/1267 tek eşleşme; 25 eşleşmeyen ajanlarca başlıkla arandı).
Köşeli etiket ve kalıp cümleleri **mekanik** (betik): baştaki `[...]` ve "Bu olayda ilgili yerleşimler:", "Tarih yıl
hassasiyetindedir", "haritada seyahat çizgisi", "Ek ilgili yerleşimler", "Bu devirde el değiştiren yerleşimler" cümleleri silindi
(396 satır). Kalan 871 bulgu: 4 Sonnet ajanı, tam metinden; web yok, yalnız verinin kendi kaynak/ic_not alanı.

## Sonuç (1342 satır; bir madde birden çok alan satırı verebilir)
| tür | HAZIR | KAYNAK-GEREKIR | YANLIS-ALARM | DOGRU (düzeltme yok) | BULUNAMADI |
|---|---|---|---|---|---|
| çelişki | 54 | 142 | 66 | 4 | 1 |
| yer tutucu gün | 158 | 36 | 24 | | |
| görünür iç not (396 mekanik dahil) | 819 | 1 | 18 | | 2 |
| anakronik ad | 14 | 2 | 1 | | |

Sütunlar: `bolge tur dosya kimlik alan eski yeni dayanak hukum aciklama`. `eski` alanın TAM metni (uygulamada birebir eşleşmeli).
- **t değiştiren HAZIR satırları** (`aciklama`: "t değişir: Değişmez 2 denetlenmeli"): ±30 gün kuralı ve sınır kırılması `denetle`
  ile ölçülmeli. Yalnız ay bilinen yer tutucularda t ayın 1'ine iner ve ayrı `kesinlik`=ay satırı vardır.
- **Aynı alana birden çok düzeltme** (15 alan): `aciklama`da "sirayla uygula" — ikincinin `eski`'si birincinin `yeni`'sidir
  (çoğu mekanik etiket silme + ajanın iç not silmesi aynı `d` üstünde).
- **Kalıp tutarsızlığı:** bir ajan "Bu olayda ilgili yerleşimler" türü cümleleri iç not saymadı (YANLIS-ALARM); kalıp listesi
  bunları zaten mekanik olarak siler. Benzer ama kalıp dışı cümleler (Edo/Ezo, Colombo, Batı Yeni Gine: "Yerleşim kayıtları yıl
  hassasiyetindedir", "İlgili iç kesim noktaları") mekanik silmeye girmedi — ayrıca bakılmalı.
- **Kayıt düzeltmesi isteyen yan bulgular** `aciklama`da (metin değil zincir): m-018055 Kobani, m-018671 Kamerun, m-009053, m-017612.
  ASCII'ye inmiş başlık/detaylar (m-018529/30/33, m-011901, m-009496, m-007836) ayrı iş.

## LAB denetimi (örnek okuma)
Yer tutucu, çelişki ve anakronik HAZIR satırlarından 9'u okundu: 8 dayanak maddenin kendi alanında. Biri şüpheli: m-028183 t→1883-05-01
(dayanakta "8 May 1883" ve "10–17 May" iki gün var; gün mü ay mı seçilmeli, uygularken bakılmalı).
