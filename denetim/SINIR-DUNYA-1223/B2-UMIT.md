# B2-UMIT — Amerika + Okyanusya (UMIT, 23.12.2026) — TASLAK v1

Ölçülen ağaç: `origin/main@76df8b957`. Evren: KASA toplayıcısı mantığı, 34.480 madde, çift kimlik 0, kimliksiz yok
(UMIT kendi `NODE_TOPLA` kopyasıyla; KASA'nın `B2-toplayici.py`si ayrıca koşturulmadı: ölçülmedi).
Dosya: `B2-UMIT.tsv` (68 olay, şemadaki 14 kolon aynen). CShapes 2.0 (Schvitz vd. 2022) yerelde okundu.

## Kural uygulaması
- F8: `d:` = antlaşma imza günü; fiilî denetim `isg:`; ilan/tanınma/BM ayrı madde. Tek taraflı ilan günü = harita günü (Emre, 23.12).
- §151 (antlaşmasız fetih) satırı bu bölgede yok; bekleyen satır yok.
- **F8 kaynağı yazılmayan satır `TEYITSIZ`**: madde `kaynak:` alanı boşsa ya da Vikipedi/haber/rulers.org ise gün yazılmaz (madde günü nota düşer).
- `guven=tek` = madde kaynağında akademik/resmî kaynak var, UMIT bağımsız okumadı. `cift` = UMIT ikinci bağımsız kaynağı okudu.

## Sayılar (68)
| sınıf | n | not |
|---|---|---|
| UYUMLU | 29 | Mac B 26 idi: Chaco 1938 ×2 ve Leticia 1922 ×2 F8'e göre UYUMLU'ya geçti, Porto Riko+Küba 1898 ×2 de (imza günü = atlas d) |
| KISMI | 12 | VERİ 6 · ARAÇ 2 (Şili–Arjantin) · TASARIM 4 (Kanada ×2, Yeni Gine 1920, Hawaii) |
| UYUMSUZ | 3 | Acre 1903 ×2, Solomon 1899 |
| NA (şema dışı) | 24 | 13 statü (egemenlik değişmez) + 11 künye eksiği — şemada NA yok, KASA karar versin |

Güven: cift 7 · tek 22 · teyitsiz 26 · `-` 13.

## F8 sonrası değişen hükümler (Mac B → B2)
- Leticia 1922-03-24: KISMI → UYUMLU (imza=atlas d); Peru fiilî idaresi `isg: peru 1922-03-24..1930-08-17` yamada, main'de YOK.
- Porto Riko/Küba 1898-12-10: KISMI → UYUMLU; fiilî denetim (1898-10-18) `isg:` yamada (e0483db4c).
- Chaco 1938-07-21 ×2: KISMI → UYUMLU; 1935–38 fiilî denetim `isg:` olarak ölçülmedi.
- Peru–Bolivya 1909: F8 imza 1909-09-17; harita 1909-11-09 (yürürlük) → KISMI VERİ, +53 g kayma adayı, madde (imza) YOK.
- Hawaii 1898: Newlands imzası 07-07 / devir 08-12 — MACAIR kararı 08-12 beyanlı; sınıf KISMI/TASARIM.

## Hatalar ve çözümleri (hata ② eşleme)
- Avustralya 1900-12-31 ×6 koloni bitişi otomatik eşleşmede Aşanti ilhakına (m-028627) bağlanmıştı: elle federasyon maddesine (m-016611, kaynak Commonwealth of Australia Constitution Act 1900) bağlandı. Queensland "madde yok" yanlış alarmdı.
- Porto Riko 1898-12-10: otomatik eşleşme 1899-01-01 Küba maddesiydi → m-016568 (Paris, Küba+Porto Riko+Filipinler; kaynağı "standart akademik kaynak (Payne)" tek başına yetersiz → guven=cift UMIT'in Ex parte Baez/Dinwiddie okumasından).
- Küba 1898-12-10 → m-028562 (Paris md.1).

## Açık borçlar (B2 payı)
1. Künye eksikleri 11 (Papua/British New Guinea, Alman Yeni Gine, Britanya Solomon Himayesi, Fransız Polinezyası) — KASA künye kararı bekler.
2. 17 madde eksiği: yazılmadı; taslak `UMIT-madde-taslak-17.md` (sinir-dunya-umit-1223); kimlik KASA'da.
3. Susques/Puna fiilî devir günü ve Susques yerleşimi; Brezilya +15.675 km² 1909 kaynağı; Brezilya–Peru 1909-09-08 antlaşma metni ve onay günü.
4. 24 teyitsiz satırın F8 günü: bağımsızlık günleri için madde kaynağı Vikipedi/haber olanlar (Surinam, Papua Yeni Gine, Bahamalar…) akademik/resmî ikinci kaynakla (bağımsızlık yasası, London Gazette) doldurulacak — 19:00 sonrası.
5. Çapraz denetim (%10 = 7 satır, `random.Random(1223).sample`): henüz seçilmedi/başka makineye verilmedi.
6. Chaco 1935–38, Haiti 1915–34 `isg:` katmanı ölçülmedi.
7. Ölçülemeyen: KASA'nın B2-toplayici.py çıktısıyla bire bir sayı karşılaştırması; yamalar main'e girince yeniden ölçüm (hata ⑥).

## Toplayıcı karşılaştırması (MACAIR kararı ④, 23.12 ~14:00)
KASA `B2-toplayici.py` (b2-sema-kasa-1223@c0491ec42) UMIT'te `origin/main@76df8b957` üzerinde koşturuldu:
madde 34.480 · çift kimlik 0 · kimliksiz 7 (KASA'nın çıktısıyla aynı sayı; 7 kimliksiz UMIT bölgesi dışı, ölçülmedi).
UMIT'in kendi toplayıcısı (`NODE_TOPLA`) ile kimlik kümesi birebir aynı (fark 0/0). B2-UMIT.tsv'deki 30 farklı
`olay_id` toplayıcıda var (eksik 0); 25 satır `YOK` (13 NA satırı + 12 KISMI/UYUMSUZ satırda madde eksiği).

## Karar notları (MACAIR 23)
- 13 statü satırı "N/A-STATÜ": sayıma girmez; 11 künye eksiği VERİ(künye) sayılır; KASA şemaya NA ekler.
- Çapraz denetim 7 satır Mac'te (b2-capraz-umit-mac-1223); UMIT'te iş yok.
- 26 TEYİTSİZ satırın akademik ikinci kaynağı 19:00 sonrası: brif hazır (`brif_b2_kaynak.txt`, scratchpad), ajan henüz açılmadı.
