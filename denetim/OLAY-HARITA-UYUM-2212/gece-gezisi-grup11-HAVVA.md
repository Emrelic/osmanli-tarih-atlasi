# Gece gezisi — grup 11 İngiltere/ABD (HAVVA, 23-24.12.2026) — ESKİ HARİTA / KOŞU ÖNCESİ

Yöntem: `arac/olay_harita_uyum.py --devlet-regex "^(ingiltere|abd)$"` (Kudüs düzeltmesi dahil son sürüm, 9118341bf), 122 madde.
Sonuç: UYUMLU 106 (±gün payı 6) · ZİNCİR-VAR 11 · UYUMSUZ 5. Veriye yazılmadı (kaynakla teyit edilmiş açık hata bulunmadı).

## Bulgular (ESKİ harita)

| Madde | Gün | Sınıf | Bulgu | Öneri |
|---|---|---|---|---|
| m-015352 Webster–Ashburton | 1842-08-09 | veri (odak_yer) | `odak_yer:["Philadelphia"]` yanlış: antlaşma Maine–Lake of the Woods sınırı; harita değişimi 369 km uzak/alan eşiği altı | odak_yer'i sınır bölgesindeki bir yerleşimle değiştir (hangi yerleşim var: bakılmadı) |
| m-015991 BC Kanada'ya katıldı | 1871-07-20 | veri (odak_yer) | `odak_yer:["Britanya"]` ülke adı; araç yakınlığı 3452 km saçma | odak_yer = Victoria/Fort Victoria (yerleşimlerde "Victoria (Fort Victoria)" var) |
| m-016579 Hong Kong Yeni Toprakları | 1899-03-19 | C (zincir eksik) | Yalnız Hong Kong adası noktası var (1842'den hong-kong-ingiliz); Yeni Topraklar (1898-1899 kira) için ayrı yerleşim/zincir yok, değişim 1733 km uzakta. Maddenin kendisi gün çelişkisini beyan ediyor (IBS 14 ↔ 19 Mart) | Yeni Topraklar/Kowloon yerleşimi ve zincir; gün için Hakemli karar |
| m-016969 / m-016983 Togo | 1914-08-07 / 08-26 | C/D | Lomé 07 Ağustos'ta İngilizlere teslim (madde metni) ama yerleşim zinciri kırılması 26 Ağustos'ta | zincir günü ya da madde günü: kaynakla hakem |
| m-004814 Canterbury | 1076-01-01 | yer-tutucu gün | `YYYY-01-01`; zincirde kırılma yok | gün teyidi (kaynak aranmadı) |
| m-012242 Basseterre | 1627-01-01 | C | Fransız sektörü için yerleşim yok (önceki raporda) | Basse-Terre/Capesterre ekle |
| 8 ABD Bağımsızlık Savaşı işgal/tahliye maddesi | 1776-1782 | D (ZİNCİR-VAR) | `isg:` doğru ve kaynaklı, `s:` zinciri ABD'de kalıyor → dönem gövdesi değişmez, haritada gösterilmesi motor/isg okuması meselesi | motor paketi |
| Philadelphia 1778-06-18, Savannah, Vincennes | ±3…16 gün | — | UYUMLU; isg günleri kaynaklı (Philadelphia isg 1777-09-26…1778-06-18), kayma motor/petek | işlem yok |

Okunamayan/denenmeyen: kaynak sitelerine (TDV, Cambridge…) gidilmedi; Chrome açılmadı.
