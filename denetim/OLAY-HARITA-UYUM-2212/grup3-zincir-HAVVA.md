# Grup 3 İran — A? adaylarının zincir kontrolü (HAVVA 23 ARALIK, 23.12.2026 ~05:00, MACAIR 23 emri)

Tekrar YOK: grup 3 EMRELIC'te ölçüldü ve incelendi (origin/olay-harita-emrelic-2212 `grup3.tsv` 171 madde: UYUMLU 131, UYUMSUZ 28,
ÖLÇÜLEMEDİ 12; sınıflama `inceleme-EMRELIC.md` "Grup 3"). Bu not yalnız A? (gerçek harita hatası adayı) satırlarının yerleşim
zincirini `data/yerlesimler*.js`ten okur (bu dal = olay-harita-emrelic-2212 ağacı, KOŞU ÖNCESİ veri). Veriye yazılmadı.

| Madde | EMRELIC | Zincir (okunan) | HAVVA hükmü |
|---|---|---|---|
| ANTIK_ROMA[15] Sâsânîler Kudüs'ü işgal etti 614 | A? (değişim 6780 km uzakta) | Kudüs: bizans 395→614, **sasani 614→629**, bizans 629→638 | **D (araç hatası)**: zincir doğru; uzaklık "Kudüs" adının Java/Filistin çakışmasından (araçta 9118341bf ile düzeldi). Yeni araçla yeniden ölçülmeli |
| ANTIK_ROMA[16] Herakleios Kudüs'ü geri aldı 629 | A? | bizans 629→638 | **D (araç hatası)**, aynı sebep |
| DOGU_500_1281[316] Cizzah / Afşin emirliği 893 | A? | Cizzah `m:"Semerkant"` ABİ MERKEZ (BEYANLI YAKLAŞIKLIK, ABI-MERKEZ-K4-1118): zincir Semerkant'tan devralınır, 893'te kırılma yok | **D (beyanlı yaklaşıklık)**: harita kendi beyanıyla tutarlı; gerçek 893 ilhakını göstermek için Üsrûşene/Cizzah'a kendi zinciri gerekir (kaynak: olay maddesi) |
| BEKLEYEN_ACIK[31] Sâmânî İsmâil Talas'ı (Taraz) aldı 893 | A? | Taraz (Evliya-Ata) `yerlesimler_ok107.js`: TDV slugları 302, "tanecik boşluğu, beyan edildi" | **A (gerçek eksik)**: Taraz'ın 893 zinciri yok; kaynaklı zincir gerekir (TDV "Talas" bot doğrulaması yüzünden bu turda okunmadı) |
| KOMSU[46] Rus kuvvetleri Zakafkasya'dan çekildi 1797-02-16 | A? | Derbend kuba-hanligi 1759→1806 + rusya 1796-05-21→1797-02-16; Gence gence-hanligi 1747→1804 + `isg:` rusya 1796-12-24→1797-02-16 | **D (motor isg okuması)**: veri doğru (Gence'de isg: katmanı teyitli; Derbend'de rusya diliminin s:/isg: olduğu ayırt edilmedi), değişim motorun isg okumasına bağlı (grup 11'deki ABD işgalleriyle aynı "motor paketi" sınıfı) |
| KOMSU[60] Paskeviç Revan Kalesi'ni aldı 1827-10-13 | A? | Revan: revan-hanligi 1747→**1828-02-22** (Türkmençay) | **D (politika)**: harita hukukî devri (Türkmençay) gösterir; 1827 işgali için `isg:` yok. Öneri: Revan'a `isg:` rusya 1827-10-13→1828-02-22 (TDV revan günü kaynaklı) |

## Yan bulgu (grup 3 dışı ama ağır)
- **Kudüs 638-01-01 → 1244-07-11 `__BOSLUK__`** (yerlesimler.js; beyan: "Râşidîn/Emevî/Abbâsî/Fâtımî/Haçlı/Eyyûbî dilimleri bu oturumda
  kaynakla okunmadı"). Altı yüzyıl haritada delik; ayrıca 1250-04-30→1253-04-01 boşluk. Boşluk doldurma merdiveni ① TDV «Kudüs» maddesi
  (dönemler orada var) ile kapatılabilir — TDV erişimi dönünce öncelikli iş önerisi.

## Okunmadı
- TDV (bot doğrulaması, atlatılmadı). Araç yeniden koşturulmadı (coz-c + KOŞU SONRASI harita gerekir).
