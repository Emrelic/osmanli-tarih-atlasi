# Kronoloji çapraz denetimi — 22 Aralık 2026 (Emre emri)

**Evren:** `arac/kaynak_guven.py` ölçümünde "güvensiz" damgalı 1517 madde (1465 künye-kronoloji + 52 dosya
maddesi): kaynakları Vikipedi (693), popüler tarih (203), WorldHistory, GlobalSecurity, WorldStatesmen vb.
Bu maddeler sitede kullanılmaz; akademik kaynakla teyit edilirse geri kazanılır. Liste 5 dilime bölündü
(yıla göre sıralı, her dilim ~304 madde): `dilim-A.tsv` … `dilim-E.tsv`.

| Dilim | Yıl aralığı | Makine |
|---|---|---|
| A | −2599 … 932 | MAC (ekokuma-cin-2212 oturumu) |
| B | 933 … 1568 | LAB (hafif, eczane önce) |
| C | 1573 … 1843 | UMIT |
| D | 1844 … 1944 | HAVVA |
| E | 1944-08 … 2024 (modern sınırlar, ÖNCELİK) | EMRELIC |

## Yöntem (token tasarrufu için sırayla)
0. **Mekanik eşleme (modelsiz):** satırın `t` günü ve `b` başlığı, ana kronolojide (`data/olaylar*.js`,
   `data/kronoloji*.js`) güvenli kaynaklı aynı olayla eşleşiyorsa o madde zaten teyitlidir: sonuç
   `teyit` (eşleşen maddenin kaynağını yaz). Kendi betiğini yaz, modele okutma.
1. Kalanlar için **ciddi akademik kaynak** (TDV/İSAM, hakemli dergi, yazarlı ansiklopedi maddesi,
   akademik monografi, tez, birincil belge neşri; CLAUDE.md "Kaynak kuralı"). Vikipedi, popüler site,
   forum, YZ özeti yok; Cloudflare/403 engeli aşılmaz, "okunmadı" yazılır. Kaynakta gün/olgu aynen
   varsa ve çelişki yoksa tek ciddi kaynak yeter; çelişki varsa "Hakemli karar" (iki bağımsız kaynak).
2. Madde başına karar: `teyit` (gün aynen) · `teyit-yil` (yalnız yıl; "[yalnız yıl teyitli; gün
   teyitsiz]") · `tarih-celiski` (kaynaklar farklı gün diyor; iki gün de yazılır) · `teyit-edilemedi`
   (bulunamadı / okunamadı ayrı yazılır).

## Çıktı
`denetim/KRON-CAPRAZ-2212/sonuc-<MAKİNE>.tsv`, sütunlar `teyit_uygula.py` biçiminde:
`anahtar  dosya  t  b  hukum  yeni_kaynak  kaynak_kodu  kaynak_tarihi  not`
(anahtar/dosya/t/b dilim satırından aynen). **Veriye (`data/*.js`) YAZILMAZ**: çıktı tablodur, uygulamayı
`py arac/teyit_uygula.py` ve ben/KASA yaparım. Her 40 maddede commit + kendi dalına push
(`kron-capraz-<makine>-2212`), `main` yok; ara rapor: kaç `teyit`, `teyit-yil`, `tarih-celiski`,
`teyit-edilemedi`, tahmini token.
