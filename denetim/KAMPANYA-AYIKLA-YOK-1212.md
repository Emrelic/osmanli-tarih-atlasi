# Kampanya dallarındaki 40 "YOK" dosya sürümü — ayıklama (HAVVA, 12 Aralık 2026)

Girdi: origin/kampanya-dal-olcum-1212, KAMPANYA-DAL-OLCUM-1212.md Tablo 2 (önerisi "it" olan 40 satır).

| Adım | Sonuç |
|---|---|
| Roma R5'in 5 kronolojisi (134 kayıt) | ALINMADI: main'de `kronoloji_cok_roma_r5_*` adıyla zaten var |
| Ardışık sürümler (cin, japonya, kafkasya, kirim, sahraalti, timurlu, venedik) | Son sürüm alındı; önceki sürümlerin her kaydı son sürümde var (ölçüldü) |
| Hindistan'ın 4 sürümü | main'de olmayan 13 kayıt; H1f2 metni + H1g'nin yer_id düzeltmesi |
| Benzersiz kayıt | 121 |
| Mükerrer çıkarılan | 11 (`KAMPANYA-AYIKLA-YOK-1212.tsv`, main karşılığıyla) |
| **Dalda toplanan** | **110**: 39 kişi, 18 kronoloji maddesi (7'si kronoloji_hindistan.js sonuna), 53 ek okuma kartı |

## 🔴 Kaynak durumu: kayıtların çoğu TEYİTSİZ
- Kaynak alanı 110 kaydın hepsinde dolu. 19'unda "Mac'te okudu" beyanı var; 83'ü WebFetch özetine dayanıyor ve
  Mac teyidi bekliyor; 8'i (Venedik ek19) doğrudan Treccani künyesi veriyor ya da "kısmen okudu" diyor.
- Teyit HAVVA'dan yapılamadı: islamansiklopedisi.org.tr ve iranicaonline.org bu makineye 403 veriyor.
  Doğrulanmış sayılmazlar; beyanlar kayıtlarda olduğu gibi duruyor.
- **53 ek okuma kartının hepsi `teyit:"teyitsiz"`, `yayin_adayi:false`.** 29'u hiçbir maddeye bağlı değil (çoğunda
  `olay:[]`, yazan oturum bilerek boş bırakmış). **Teyit edilmeden `_EKOKUMA_DOSYA_ADLARI` listesine eklenmemeli.**

## Main'e gün kazandırabilecek ya da çelişen mükerrerler (main'e dokunulmadı)
- Ekber'in tahta çıkışı: dal 1556-02-15; main m-025255 1556-01-01, m-011305 ise 1556-01-27 (Hümâyun'un ölümüyle birlikte).
- Şîr Şah'ın ölümü: dal 1545-05-23 ↔ main m-025192 1545-05-22. Hakem aranmadı.
- Şeyh Şâmil'in teslimi: gün aynı (m-027712).

## Kapıda yapılacak (burada yapılmadı)
kimlik, index.html satırları (yalnız kişi ve kronoloji), odak, çeviri, paketle, damga, denetle. 30 KISMEN satıra dokunulmadı.
