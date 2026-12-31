# KAYNAK-KARAR-LAB-3112 — 181 KAYNAK-GEREKİR satırının akademik kaynağı (LAB, 31.12.2026)

Genel koordinatör (MACAIR 27 ARALIK-B) görevi. Girdi: `DUZELTME-HAZIR-LAB-3112.tsv`nin 181 KAYNAK-GEREKIR satırı, bugünkü
kayıtla birleştirildi (`kg_hazirla.js`). Öncelik: 1 = haritada sınır/sahip (evren dosyası ya da `toprak:true`) VE Osmanlı/komşu
(22) · 2 = sınır/sahip (65) · 3 = Osmanlı/komşu (24) · 4 = öteki (70). 10 öbek, Opus ajanları (en çok 3 paralel). Veri DEĞİŞMEDİ.

## Sonuç (181)
| öncelik | KARAR | TEK-KAYNAK | ÇÖZÜLEMEDİ | YANLIŞ ALARM |
|---|---|---|---|---|
| 1 | 6 | 9 | 6 | 1 |
| 2 | 20 | 32 | 6 | 7 |
| 3 | 7 | 15 | 1 | 1 |
| 4 | 13 | 33 | 21 | 3 |
| **toplam** | **46** | **89** | **34** | **12** |

- **Hakemli karar** (CLAUDE.md, Emre 13.11.2026) uygulandı: TDV'ye karşı iki bağımsız akademik kaynak aynı değeri verince o
  seçildi — m-012815 (1680; Miyawaki + Ma Dazheng, UNESCO V), m-013167 (1709), m-017591 (6 Ekim 1920; Becker + UNESCO VI),
  m-030114 (yalnız `b`: ad 1950'den önce; günü TDV-KALIR 1949-01-24). Kırım/Çerkez istisnası gözetildi. Bağımsızlık her satırda yazılı.
- **"Emre kararı: TDV ile çelişki"** notlu satırlar (`aciklama`): m-200145 (Cihangir cülusu 1605-11-03; TDV 21 Ekim iki takvime de
  uymuyor), m-010411 (Agra), m-027632 (Dali 1856/1857 vs TDV 1855) vb. — tek kaynaklı olanlar Hakemli kuralı geçemez, TDV kalır.
- **Erişim kuralı:** resmi olmayan tarama dayanak değil. m-011120'de Asher metni b-ok yüklemesinden okunmuştu → KARAR'dan
  TEK-KAYNAK'a indirildi. 403 hiç aşılmadı; TDV bu makineden çoğunlukla 403 (okunan TDV değerleri kayıttaki alıntıdan, beyanlı).
  `arac/tdv_oku.py` arama hatası: sayfada geçen sözcüğe "KELİME GEÇMEDİ" diyor (öbek 8 ajanı; ön bellekteki HTML'den okundu).
- **7 "aynı kimlik iki kayıtta"** (IKIZ-HUKUM-LAB): `YENIDEN-NUMARA-GEREKMEZ` — kaynak veride tek tanım, ikinci görünüş üretilmiş
  `paket_05.js`/`paket_09.js` kopyası; LAB eşleme betiğinin yanlış alarmı.
- **Borç:** TEK-KAYNAK 89 + ÇÖZÜLEMEDİ 34 → `BORC-LAB-3112.tsv` (nerede arandı + açılamadı/bulunamadı/denenmedi ayrımı).

Sütunlar: `oncelik bolge kimlik dosya alan eski yeni karar kaynak1 kaynak1_cumle kaynak2 kaynak2_cumle ic_not_onerisi arama aciklama`.
