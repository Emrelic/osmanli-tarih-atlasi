# KAYNAK-KARAR-LAB-0101 — LAB kaynak masası (01.01.2027)

Genel koordinatör (MACAIR 27 ARALIK-B) listesi. Veri DEĞİŞMEDİ. 204 satır:
açık uçlu hatlar 1912 öncesi 21 + 1912 sonrası 40 (101 satır) · B-GEZI-KASA-3112 56-110 (55) · B-AFRIKA-UMIT-3112 1-48 (48).
Ayrıca `HICAZ-SAHIPLIK-0101.tsv` (Mekke, Medine, Cidde, Tâif, Yenbu + Hayber, Türabe, Hurma; 50 satır).

## Yapılamayan / durdurulan (BORC-LAB-3112.tsv)
- **B-GEZI-KASA-3112 1-55:** çıktı YAZILAMADI — ajanın üretici betiği otomatik mod tarafından iki kez engellendi (gerekçe:
  aldatma riski; bazı alıntılar sayfasında okunmadan kayıttan kopyalanmıştı). Engel aşılmadı; 55 satır borçta "yapılamadı", Emre kararı.
- **B-AFRIKA-UMIT-3112 49-95 (47) ve B-EMRELIC-METIN-3112 "ters yön sahiplik" (58):** "denenmedi" — oturumun WebSearch kotası
  doldu (200/200), genel koordinatör durdurdu.

## `okundu` sütunu (genel koordinatör isteği): alıntı sayfasında görüldü mü
Her kaynak (kaynak1/kaynak2) kendi alanındaki izden sınıflandırıldı (`okundu_ayir.py`):
**evet** = ham sayfa metni izi (tdv_oku / önbellek / PDF / tam metin) ya da sayfa numaralı alıntı · **arama özeti** = WebFetch/WebSearch
özeti ya da iz yok (güvenli taraf) · **hayır** = kayıttaki alıntıdan kopya / yeniden okunmadı (TDV için `aciklama`daki beyan da sayıldı).
`hayır` kaynak düşer: hiç okunmuş kaynak kalmazsa karar ÇÖZÜLEMEDİ, KARAR'da tek kaynak kalırsa TEK-KAYNAK; `durum`=okunmadı, borca yazıldı.

| dosya | evet | evet + özet | arama özeti | hayır (± evet) | kaynaksız (-) |
|---|---|---|---|---|---|
| KAYNAK-KARAR-LAB-0101 (204) | 88 | 23 | 50 | 0 | 43 |
| HICAZ-SAHIPLIK-0101 (50) | 43 | 0 | 2 | 2 | 3 |

İndirilen kararlar: 0101'de KARAR→TEK-KAYNAK 9 (ikinci kaynak yok ya da okunmamış); Hicaz'da KARAR→TEK-KAYNAK 1, TEK-KAYNAK→ÇÖZÜLEMEDİ 1.
**Sınır:** sınıflandırma ajanların bıraktığı ize dayanır, alıntılar LAB'da sayfasına yeniden gidilerek doğrulanmadı. "evet" =
izin ham okuma gösterdiği, "arama özeti" = gösteremediği satır. Mac uygulamadan önce "arama özeti" satırlarında cümleyi sayfasında görmeli.
