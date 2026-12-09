# ALMANYA H3 — Köln / Mainz / Nürnberg / Augsburg künye ↔ s: ölçümü (9 Aralık 2026)

Yalnız ölçüm + öneri; hiçbir data dosyasına yazılmadı. Taban: `origin/almanya-H-1209` (1dabdb986). Makine: HAVVA worktree, denetle/koşu yok.

## 1. Künyeler (data/devletler.js, ölçüldü)

| id | satır | f | t | harita | künye yerleşimi | s: kaydı (künye kimliğiyle) |
|---|---|---|---|---|---|---|
| `koeln-elektorlugu` | 29481 | 1356-01-01 | 1801-01-01 | almanya | **Bonn** (Köln şehri DEĞİL, ic_not) | 0 |
| `mainz-elektorlugu` | 29474 | 1356-01-01 | 1803-01-01 | almanya | Mainz | 0 |
| `nurnberg-imparatorluk-sehri` | 29466 | 1219-01-01 | 1806-01-01 | almanya | Nürnberg | 0 |
| `augsburg-imparatorluk-sehri` | 29470 | 1276-01-01 | 1806-01-01 | almanya | Augsburg | 0 |

Hepsi `halef:[]`; ic_not (ALM-1115B, UMIT 15 Kasım): f/t yıl hassasiyetinde, tek kaynak EB1911 (Köln/Mainz) ve Treccani (Nürnberg/Augsburg). Gömülü kronoloji: Köln 3 madde (1356, 1794, 1801 `son`), Mainz 5 (1356, 1792, 1797, 1801, 1803-01-01 `son` m-026753), Nürnberg 2 (1219, 1806 m-026815), Augsburg 2 (1276, 1806 m-026816); hepsi "yalnız yıl".

## 2. Şehir `s:` zincirleri (yerlesimler*.js, ölçüldü; yalnız 900 sonrası)

| yerleşim (dosya:satır) | zincir |
|---|---|
| Köln (yerlesimler.js:1244) | …1281-01-01 → **almanya → 1801-02-09** → fransa-cumhuriyet → **1815-06-09** → prusya → 1871-01-18 almanya → 1945-06-05 muttefik-isgali → 1949-05-23 BRD → 1990-10-03 birlesik |
| Mainz (yerlesimler_avrupa.js:445) | 0962-02-02 → **almanya 1281→1945-06-05 tek parça**; 1792/1797/1801/1803/1814/1816 kırılması YOK |
| Nürnberg (avrupa.js:451) | 1050 → 1281 almanya; 1281 → 1945-06-05 almanya (künye kimliği hiç kullanılmamış) |
| Augsburg (avrupa.js:453) | 0962 → 1281 → 1945-06-05 almanya, aynı |
| Bonn (once1281_yt_avrupa.js:684) | Roma/Batı Roma sonrası kayıt 1281-01-01'de biter (ic_not); Kurköln başkenti haritada boş/ölçülmedi |

## 3. Uyuşmazlık sınıflaması

| # | Bulgu (ölçü) | Sınıf (CLAUDE.md) | Karar | Kaynak durumu |
|---|---|---|---|---|
| U1 | Köln: künye t 1801-01-01 ↔ şehir `s:` 1801-02-09 | **Gerçek uyuşmazlık değil**: ayrı varlıklar (künye = Kurköln/Bonn, `s:` = Köln şehri, `s:` künyeyi hiç kullanmıyor). `s:` 1801-02-09 = Lunéville günü (kronoloji m-014399 aynı gün, `kronoloji_sinir_avrupa_bati.js:189`) → Değişmez 2 sağlanır | `s:` DOKUNMA | Lunéville 9 Şubat 1801: ADB (Wikisource, okundu) |
| U2 | Köln künye t = **1801-01-01** (yıl), ama Maximilian Franz'ın ölümü **27.7.1801**; gün 1 Ocak olamaz | künye t günü yanlış-yıl-hassasiyeti; polity **de jure sürüyor**: ölüm sonrası seçilen Anton Viktor göreve gelemedi (NDB), RDH §12 "Rest des Kurfürstenthums Köln"ü Nassau-Usingen'e verir (1803) → **künyeyi GENİŞLET** adayı: t=1803-02-25 (sol yaka 1794/1801'de fiilen Fransa) | **ÇELİŞKİ DEFTERİ adayı** (EB1911 t=1801 ↔ RDH 1803): Emre/hakem; kesin karar yalnız birincil metin okunduğunda | NDB (Deutsche Biographie gnd118579398, okundu): «† 27.7.1801 Hetzendorf»; «ließ den Erzherzog sein Amt nicht antreten»; Köbler RDH metni (koeblergerhard.de, okundu): §12, §71. Wikidata 26.7 diyor, NDB/ADB 27.7 → 27.7 (iki hakemli); `ölçülmedi`: Anton Viktor seçim günü |
| U3 | Mainz künye t **1803-01-01** ↔ RDH **1803-02-25** (kronoloji m-014445, Mainz yer_id'li, aynı evren) | **aynı polity sürüyor** (RDH §25: Mainz kürsüsü Regensburg'a nakledilir, seçmenlik/arşkançılar "ebediyen" bağlı; Dalberg) → **künyeyi GENİŞLET**: t 1803-01-01 → **1803-02-25** | Gün birincil kaynakta açık; öneri güçlü | Köbler RDH metni (okundu) başlık «vom 25. 2. 1803»; §25. HDBG glossar (okundu): «verabschiedete am 25. Februar 1803» |
| U4 | Mainz şehir `s:` 1281→1945 tek `almanya`: Fransız dönemi (1797 sonu→1814) ve 1816 Hessen-Darmstadt yok | **ardıl yapı geçmiş** (`fransa-cumhuriyet`, `hessen-darmstadt`) → ardıl künye/`s:` ekle; Köln'deki 1801→1815 modeline uyar | H2/H3 `s:` işi | «Ende 1797 Frankreich» (regionalgeschichte.net özet, **tam metin okunmadı**); gün ve 1814/1816 günleri **ölçülmedi, kaynak gerekli** |
| U5 | Nürnberg/Augsburg: künye kimliği `s:`'te 0; `almanya` 1281→1945 | **devlet ölmedi, künye geçerli**; RDH §27 ikisini ayakta tutar → t=1806 yıl tutarlı | künye t KALIR (yıl); `s:` bölme: f=künye f..t=1806-01-01 `nurnberg-…`/`augsburg-…`, sonra `bavyera` | RDH §27 (okundu): «Augsburg, Lübeck, Nürnberg, Frankfurt, Bremen und Hamburg». 1806 gün **ölçülmedi/okunmadı** (Nürnberg, Augsburg ayrı) |

## 4. Düzeltme dalı önerisi (YAZILMADI)

| # | Dosya/satır | Eski → yeni | Değişmez 2 | Kaynak | Etki |
|---|---|---|---|---|---|
| D1 | `data/devletler.js:29474` Mainz `t` | `"1803-01-01"` → `"1803-02-25"`; ic_not: «t=1803-02-25 RDH (Köbler §25)»; ozet/kaynak'a RDH ekle | künye `s:` 0, kırılma yok; m-014445 (1803-02-25) ±30 gün var | Köbler RDH + HDBG (okundu) | Yalnız künye; harita değişmez |
| D2 | aynı dosya, Mainz gömülü m-026753 | `t:"1803-01-01"` → `"1803-02-25"` (b: yalnız yıl notu kalkar) | m-014445 aynı gün → **mükerrer** riski: kimlik/odak_yer çakışması, `denetle` ölçmeli | aynı | gömülü madde; evreni değiştirir mi: ölçülmedi |
| D3 | `data/devletler.js:29481` Köln `t` | `"1801-01-01"` → **ÖNERİLMEZ şimdi**; önce çelişki defteri (EB1911 1801 ↔ RDH 1803), sonra hakem. Seçilirse `t:"1803-02-25"`, m-026695 1801-01-01'i ayır (`son` → 1803-02-25, Lunéville 1801-02-09 ayrı madde) | `s:` 0 | NDB + ADB + Köbler (okundu); EB1911 ile çelişki | yalnız künye |
| D4 | `yerlesimler_avrupa.js:445` Mainz `s:` | `almanya 1281→1945` → `almanya 1281→1797-12-??` (gün ölçülmedi) → fransa-cumhuriyet → `hessen-darmstadt` 1816 (gün ölçülmedi) → `almanya` | 1797/1814/1816 için kronoloji maddesi gerekir (**yok**, ölçülmedi); Campo Formio 1797-10-17 mevcut ama ±30 gün dışı olabilir | gün kaynakları **okunmadı** | yerlesimler*.js → **MAC koşusu** |
| D5 | Nürnberg:451, Augsburg:453 `s:` | 1281→1945 bölünür; künye penceresi künye kimliğiyle | künye gömülü maddeleri (1219, 1276, 1806-01-01) yalnız-yıl; ±30 gün içinde evren maddesi **yok**; "gömülü kronoloji evrene sayılır mı": ölçülmedi | yalnız yıl; `kesinlik:"yil"` | yerlesimler*.js → koşu; `harita:"almanya"` ortak: renk değişmez |

Tavsiye sırası: **D1 (+D2) şimdi** (birincil kaynak, ucuz, koşusuz); D3 Emre/hakem sonrası; D4/D5 gün kaynağı okununca (H4 önkoşulu: Bonn noktası).

## 5. Motor/koşu etkisi

- D1-D3 yalnız `devletler.js` künye `t`/gömülü kronoloji: `s:` değişmediği için petek/boya değişimi YOK (künye `s:` 0, tahmin; `renk_olc`/`denetle` ölçülmedi). `paketle yenile` + `surum_damgala` yazan oturumda yok; KASA kapısında üretilir.
- D4/D5 `yerlesimler*.js`: görünürlük MAC tam koşusundan sonra; motor dondurma dosyalarına dokunulmaz.

## 6. Okunamayan / okunmayan

| Kaynak | Durum |
|---|---|
| deutsche-biographie.de gnd118579398 (NDB Maximilian Franz) | okundu |
| de.wikisource.org ADB:Maximilian_Franz | okundu |
| koeblergerhard.de RDH tam metin | ilk 100000 karakter okundu; son 468 okunmadı |
| hdbg.eu RDH glossar | okundu (yalnız 25.2.1803) |
| publications.goettingen-research-online.de (Sochor PDF) | **403, aşılmadı** |
| lwl.org Säkularisation basın bildirisi / Westfälische Geschichte Maximilian Franz | bakım sayfası / yönlendirme, **okunmadı** |
| Mainz 1797 teslim günü, 1814, 1816; Nürnberg ve Augsburg 1806 günü; Köln 1794 işgal günü; Anton Viktor seçim günü | **bulunamadı/okunmadı (denenmedi derinlemesine)** — tahmin edilmedi |
| Vikipedi sonuçları | dayanak sayılmadı |
