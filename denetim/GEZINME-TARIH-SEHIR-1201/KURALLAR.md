# Tarihe git · Şehre git — gezinme kuralları (ONAYLI, Emre 1 Aralık 2026)

Durum: **kurallar onaylı, kod yazılıyor.** Tarih: 1 Aralık 2026. Dal: `claude/eloquent-wescoff-8f9e60`.

## 1. Üç eksen (Emre'nin tarifi)

Harita üç şey üzerinde döner: **① seçili devlet kronolojisi · ② tarih · ③ harita odağı (şehir).**
Kutular: `#tarihe-git-giris` (tarih, Enter) ve `#yer-ara-giris` (şehir, listeden seç ya da Enter).

## 2. Bugünkü davranış (ölçüldü, `js/app.js` + tarayıcı, 1 Aralık 2026)

| Girdi | Bugün ne olur |
|---|---|
| Yalnız tarih | `tariheGitKur` (js/app.js ~18141). Seçili odak devlet varsa onun kronolojisinde en yakın maddeye (`ODAK_GEZINTI.enYakin`), yoksa ana kronolojide (`enYakinOlayBul`) uçar. Atlas aralığı dışındaysa kırpar. En yakın madde 5 yıldan uzaksa maddeye değil tarihin kendisine gider ve söyler. **Seçili devletin o tarihte var olup olmadığına bakmaz.** |
| Yalnız şehir | `yerAraKur` (~12021). Kamera şehre uçar, **tarih ve kronoloji değişmez.** Liste yalnız **şu anki gün**de haritada olan yerleri çıkarır. Bu kural zaten Emre'nin istediği. |
| İkisi birden | Tanımlı değil. İki kutu birbirinden habersiz; tarih Enter'ı yalnız tarihe, şehir seçimi yalnız şehre gider. Şehir listesi yazılan tarihe göre değil, şu anki güne göre süzülür. |

Ölçülen veri olguları:
- "Osmanlı kronolojisi" = `olaylar` (ana kronoloji), **5183 madde**; bunun **2436'sı 1281 öncesi** (dünya maddeleri, örn. 1200-01-01 Harezmşah). Yani Osmanlı seçiliyken 1200'de bugün zaten madde bulunuyor; "Osmanlı kronolojisi 1281'de başlar" bugün veride doğru değil. Osmanlı künyesinde `f`/`t` **yok** (null).
- Bizans künyesi: 0330-05-11 → 1453-05-29, 532 madde.
- Şehir sahipliği için atlasın kendi verisi var: `SUZGEC.sahipAnahtari(yerleşim._orij, gün)` → `"osmanli"` · `"tabi:<devlet>"` · `"s:<devlet>"` · `""` (sahipsiz/boş). Ölçülen: İstanbul 1200-06-01 → `s:bizans`; İstanbul 1500-06-01 → `osmanli`; Tebriz 1500-06-01 → `s:akkoyunlu`; Tebriz 1514-09-01 → `s:safevi`.
- İşgal (`isg`) ayrı alan; `sahipAnahtari` okumaz.

## 3. ONAYLI kurallar (Emre, 1 Aralık 2026 cevabı)

Tanım: **seçili kronoloji** = odak devlet (`ODAK`; yoksa Osmanlı/ana kronoloji). Osmanlı için "var" aralığı **1281-01-01 ve sonrası**; başka devlette künye `f`–`t` ile kronolojisinin ilk/son maddesinden geniş olanı.

| # | Girdi | Koşul | Sonuç |
|---|---|---|---|
| K1 | Yalnız tarih | Seçili kronoloji o tarihte var | Tarihe git; seçili kronolojide **en yakın maddeye** uç (bugünkü davranış, değişmedi). |
| K2 | Yalnız tarih | Seçili kronoloji o tarihte yok (Osmanlı + 1281 öncesi) | **Pencere P1**: A / B / C (aşağıda). |
| K3 | Yalnız tarih | Var ama en yakın madde 5 yıldan uzak | Bugünkü gibi (tarihe git + not). |
| K4 | Yalnız tarih | Boş / anlaşılmaz / takvimde olmayan | Hiçbir şey değişmez; uyarı (bugünkü gibi). |
| K5 | Yalnız şehir | — | Kamera şehre; **tarih ve kronoloji aynen kalır** (bugünkü gibi). |
| K6 | Tarih + şehir | Şehir o tarihte haritada yok | Hiçbir şey uçulmaz; "bu tarihte haritada böyle bir yer yok" notu. |
| K7 | Tarih + şehir | Şehrin o tarihteki sahibi seçili (odak ya da ek) kronolojide | Tarihe git, şehrin o günkü hâline uç. Soru yok. |
| K8 | Tarih + şehir | Sahip seçili/ek kronolojilerde değil | Önce şehre uç, sonra **Pencere P2**. |
| K9 | Tarih + şehir | Sahip atlasta yok | Uç; kronoloji aynı; "sahibi atlasta belirtilmemiş" notu (uydurma yok). |
| K10 | Tarih + şehir, Osmanlı seçili, 1281 öncesi | — | P1 (şehir pencerede görünür; B şehirde kalır). |

Kararlar: tâbi devletteki şehir Osmanlı seçiliyken **Osmanlı sayılır (soru yok)**; Osmanlı seçili değilse tâbi devlet sahip sayılır. İşgal: **hukukî sahip** (`sahipAnahtari`), işgalci değil. Ek (☐) devletlerden biri sahipse **sorulmaz**. Tetik: tarih ya da şehir kutusunda Enter, ya da listeden şehir seçimi; ikisi doluysa birlikte çalışır. Telefon tek kutusu: `1500 Tebriz` / `Tebriz 1500` (en uzun geçerli tarih öbeği tarih, kalanı şehir). Her atlayıştan sonra **↶ Geri al** (tarih + odak devlet + kamera; 30 sn). Sahip devletin kronolojisi atlasta yoksa "Evet" seçeneği gri ve gerekçeli kalır (boş bir liste açmamak için).

## 4. Pencere metinleri

**P1 — seçili kronoloji o tarihte yok.** Başlık: *Seçtiğiniz tarihte, kronoloji odağındaki [devlet] devleti henüz kurulmamış durumda.* (bitmişse *…çoktan son bulmuş durumda.*); altında odaktan çıkarılacağı uyarısı (17 Aralık 2026). Satırlar: Seçili kronoloji · Seçtiğiniz tarih · Kronolojinin başlangıcı · (varsa) Haritadaki şehir. *Ne yapalım?*
- **A — Hiçbir şey yapma:** hiçbir şey değişmez.
- **B — Kronolojinin başına git:** tarih kronolojinin sınırına (Osmanlı: 1281-01-01) taşınır; harita şu anki odağında (şehir yazıldıysa o şehirde) kalır.
- **C — Yazdığım tarihteki ilk maddeye git:** devlet sahipliğine bakılmaz; bütün devlet kronolojilerinden o tarihte (yoksa sonra) ilk madde seçilir ve kronoloji o maddenin devletine geçer (Osmanlı kronolojisinden çıkar).

**P2 — şehir sahibi seçili kronolojiden farklı.** Başlık: *Bu tarihte şehir başka bir devletin sahipliğindeydi.* Satırlar: Şehir · Tarih · O tarihteki sahibi · Seçili kronoloji. *Kronoloji odağını bu devlete çevirelim mi?* — **Evet, kronolojiyi değiştir** / **Hayır, kronoloji kalsın**.

## 5. Uygulama notu

Kod `js/gezinme.js` (yeni) + `js/app.js`'te küçük kancalar (`ODAK_DURUM`, `TARIHE_GIT_CALISTIR`, `tarihGit`, `sehirSecildi`, `listeGunu`, `tekKutu`). Pencere metinleri sabit Türkçe düğümlerdir (devlet/şehir/tarih ayrı düğüm); 21 dile `ceviri-yenile` ile çevrilir.

## 6. Sınama planı (uygulamadan sonra, tarayıcıda, sayıyla)

Osmanlı 1200 + İstanbul · Osmanlı 1500 + Tebriz · Osmanlı 1514-09 + Tebriz (sahip Safevi) · kronolojide madde olmayan boş tarih · boş/hatalı giriş · Esc ve geri alma · mobil (375×812) tek kutu · gelişmiş kip (`?gelistirici=1`).

## 7. Dokunulmayacaklar

Kamera yüksekliği/odak tablosu (başka oturum), `uret_petek.py`, `renkler.py`, `girdi.py`, `motor_onbellek.py`, `dolgu.py`. Kod `js/app.js`'te `tariheGitKur` ve `yerAraKur` yanına, ayrı küçük bir işleve ve ayrı commit'lere yazılacak.
