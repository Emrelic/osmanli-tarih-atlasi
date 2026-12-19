# G1 — 27 öncelikli K6 kartı (19 Aralık 2026, borc-g1-k6)

## Ölçüt (satır içeriğinden okundu)
778 `B-HAVVA-1216-K6-*` satırının sınıfı: KISMI 414 · OKUNAMADI 177 · CIFT_TEYIT 96 · CELISKI 66 · HASSAS 25 (ölçüldü, BORC-DEFTERI.md).
Seçim: yalnız **CELISKI** sınıfından (66), satırın "Okunamayan/eksik" metninde **gün/yıl hakemi ya da devlet sınırı/sahipliği** geçenler.
HASSAS (25) hariç (brif: Emre/koordinatör kararı bekler). Seçilen kartın verideki yeri (ekokuma_*.js) elle doğrulandı; ekokuma kartı
Değişmez 2 evreni (olaylar*/kronoloji_sinir*) ile `t:` günü üzerinden bağlanır.

## Liste (27) ve durum
| # | kart (K6-no) | neden gün/sınır etkili | durum |
|--|--|--|--|
| 1 | antlasma4-kerden-1746 (T2B-10) | antlaşma günü 1746-09-04 | **TDV okundu** (nadir-sah--iran: 17 Şâban 1159 / 4 Eylül 1746) = kart. 2. kaynak: Iranica "Nāder Shah" okundu, Kerden günü YOK → **ikinci kaynak bulunamadı**; hakem kuralı gereği TDV günü kalır. Veri değişmedi. |
| 2 | antlasma4-istanbul-habsburg-1533 (T2A-24) | 22/23 Haz 1533 gün tartışması | **TDV Süleyman I okundu**: yalnız "1533 Ocak" elçi kabulü, antlaşma günü verilmiyor → kartın `t:1533-01` TDV ile uyumlu; 22 Haz günü TDV'de YOK, ikinci akademik kaynak OKUNMADI. Açık. |
| 3 | iran-nadir-sah-hindistan-ganimeti-1739 (T2N-17) | Delhi/Karnal günleri | TDV: "Zilkade 1151 (Şubat 1739) Lahor, bir ay sonra Delhi"; Iranica: Karnal Şubat 1739. Gün çıkmadı (yalnız ay) → açık. |
| 4 | savas-azak-1736 (T2M-12) | Azak'ın düşüş günü | TDV "azak": yalnız 1736 yılı → gün YOK; Güler 2008 okunmadı. Açık. |
| 5-27 | antlasma4-hemedan-1727, antlasma4-venedik-1540, antlasma8-vlaicu-murad-1373, rusiran-iran-paylasimi-1724 (24 Haz/Tem), savas-hazar-gilan-1722, islam-k-tugrul-alparslan-1063, yd-1216-orta-asya-kazan-1552, tartisma-atina-akropolis-1458, tartisma-epir-manfred-1259, portekiz-d-goa-1510, portekiz-d-hurmuz-1507, portekiz-d-malaka-1511, yd-1216-habes-gondar-1887, yd-1216-dogu-afrika-evfat, mehdi-hareketi-sudan-1881, banka-ilk-osmanli-bankalari (13 Ara 1861), tartisma-buyuk-orda-1502, macaristan-muhi-1241, venedik-mora-1715, makam-kapudan-pasa, makam-meclis-i-vukela, iran-f-abbas-bagdat-necef-kerbela, ibrahim-cinci-hoca-1642 | gün/yıl/sahiplik hakemi | **DENENMEDİ** (bu oturumda okunmadı; bütçe ve TDV slug arama maliyeti) |

## Ölçülen
- Chrome'da TDV açılıyor (arama + madde + sayfa içi `fetch`); Iranica açılıyor (Nāder Shah okundu; `kordan-treaty-of` slug'ı 404).
- TDV slug'ı tahmin edilemiyor: arama sayfası gövde eşleşmesi gürültülü; `…/<madde>` doğrudan `fetch` + regex çıkarımı en ucuz yol (tam sayfa okumak ≈25 bin token).
- BORC-DEFTERI.md'de hiçbir K6 satırı Ödendi'ye taşınmadı (kanıtlı kapanan yok).
