# VIKI-OSMANLI 2. tur (30.12.2026) — dal viki-osmanli-3012

## Ölçüt ve sayım
Kapsam: Anadolu, Balkanlar, Macaristan-Erdel, Eflak-Boğdan, Kırım, Kafkasya, İran, Venedik adaları. Sayılan: `kaynak`ı yalnız Vikipedi/Britannica olan, 1281-1923 arasında tarihli iddia taşıyan kayıt. Koordinat kaynakları (`eksik_nokta`, yer_yama, yerleşim noktaları) sayılmadı. Dosya taraması betikle, kapsam seçimi elle yapıldı: 43 kayıt. `VIKI-TEK-KAYNAK-3012.md`deki 3148 alan bütün dünyayı kapsar; kapsam içi eksik seçim olmuş olabilir.

| | yalnız Viki/Britannica | KISMEN | akademik kaynağa bağlı |
|---|---|---|---|
| Önce | 43 | 0 | 0 |
| Sonra | 9 | 16 | 18 |

KISMEN kayıtlarda okunan akademik kaynak yazıldı; taşımadığı gün ya da cümle için önceki atıf kaynak metninde kaldı.

## Günü değişen (hepsi `toprak:false`; yerleşim ve künyede aynı gün damgası taranıp bulunmadı)
| kimlik | eski | yeni |
|---|---|---|
| m-038766 | 1605-04-05 | 1605-02-21 |
| m-038768 | 1608-11-11 | 1608-03-07 |
| m-038602 | 1443-12-13 | 1442-12-19 |
| m-038555 | 1382-09-10 | 1382-09-11 |
| m-039173 | 1906-04-09 | 1906-04-08 |

Yeni kimlik açılmadı (m-943260+ boş bırakıldı).

## Kalan 9 (yalnız Viki/Britannica)
- m-029096, m-038769: okunan kaynaklarda gün bulunamadı.
- m-038881 (1714-04-04), m-039114 (1877-04-26), m-039124 (1880-02-20): arama aday verdi (biblioteca-digitala.ro, berlin.mae.ro) ama siteler 403 döndü; **okunmadı**.
- m-039075: okunan akademik metin yok; yalnız çelişki kaydı (Ç-VIKI2-3012-9).
- Grozny (1818): cyberleninka 403; **okunmadı**.
- Tiraspol: ansiklopedi sayfasında yıl okunamadı.
- Şuşa 1750: asıl tanık TDV (bu turda istek yok); dokunulmadı.

## Açık kalanlar / KASA için
- Gün taşınan 5 madde yüzünden `data/kronoloji_sira.json` ve çeviri sözlüklerinin (tarih+başlık anahtarlı) ilgili girdileri bayat; üretilmiş dosyalara dokunulmadı.
- `ekokuma_macaristan` K6 kartında 20 Nisan ifadesi duruyor olabilir; bu turda değiştirilmedi.
- m-038555 ile m-008805 aynı olaydır (mükerrer; silinmedi).
- Çelişkiler: `CELISKI-DEFTERI.md` Ç-VIKI2-3012-1..12.
- Denetle, paketle ve koşu yapılmadı; yalnız `node --check`.
