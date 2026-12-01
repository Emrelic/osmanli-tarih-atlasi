# Tarihe git · Şehre git — gezinme kuralları (TASLAK, Emre onayı bekliyor)

Durum: **taslak, kod yazılmadı.** Tarih: 1 Aralık 2026. Dal: `claude/eloquent-wescoff-8f9e60`.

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

## 3. Önerilen kurallar

Tanım: **seçili kronoloji** = odak devlet (`ODAK`; yoksa Osmanlı/ana kronoloji). **Devlet o tarihte var mı?** = tarih, devletin künye `f`–`t` aralığında. Osmanlı için aralık **1281-01-01 – 1923-10-29** (atlasın Osmanlı çekirdeği; künyede yok, sabit olarak yazılır).

| # | Girdi | Koşul | Sonuç |
|---|---|---|---|
| K1 | Yalnız tarih | Devlet o tarihte var | Tarihe git; seçili kronolojide **en yakın maddeye** uç (bugünkü davranış). |
| K2 | Yalnız tarih | Devlet o tarihte yok (örn. Osmanlı + 1200) | **Pencere P1** (aşağıda), 3 seçenek. |
| K3 | Yalnız tarih | Devlet var ama en yakın madde 5 yıldan uzak | Bugünkü gibi: tarihe git, "bu yıla yakın madde yok (en yakını …)" notu. |
| K4 | Yalnız tarih | Boş / anlaşılmaz / takvimde olmayan | Hiçbir şey değişmez; kutunun yanında uyarı (bugünkü gibi). |
| K5 | Yalnız şehir | — | Kamera şehre; **tarih ve kronoloji aynen kalır.** Liste şu anki güne göre (bugünkü). |
| K6 | Tarih + şehir | Şehir o tarihte haritada yok | Şehir uçulmaz; "bu tarihte haritada yok" notu, hiçbir şey değişmez. |
| K7 | Tarih + şehir | Şehrin o tarihteki sahibi = seçili devlet | Tarihe git, şehrin o tarihteki hâline uç; kronoloji aynı, o tarihe en yakın maddeye. Soru yok. |
| K8 | Tarih + şehir | Sahip ≠ seçili devlet | Önce şehrin o tarihteki hâline uç, sonra **Pencere P2**: kronoloji odağı değişsin mi? |
| K9 | Tarih + şehir | Sahip bilinmiyor (`""`) | Tarihe ve şehre uç, kronoloji değişmez, "sahibi ölçülmedi" notu. Uydurma yok. |

Seçili devletin yokluğu ile şehrin sahibi farklı olması iki ayrı sorudur: ikisi birden olursa (Osmanlı + 1200 + İstanbul) **tek pencere** açılır (P2), çünkü şehir sahibi zaten çözüm sunuyor.

## 4. Pencere metinleri (taslak)

**P1 — seçili devlet o tarihte yok** (K2). Örnek: Osmanlı seçili, tarih 1200, odak şehir İstanbul.
> **Osmanlı kronolojisi 1200 yılında henüz başlamamış.**
> Haritanın odağı şu an İstanbul. Ne yapalım?
> ① **İstanbul'un 1200'deki hâline git, kronolojiyi Bizans yap** *(o tarihte İstanbul Bizans'ındı)*
> ② **Osmanlı kronolojisinin ilk maddesine git** *(1281-01-01 — …)*
> ③ **Başka bir tarih gireyim**  ·  (Esc / dışarı tık = vazgeç, hiçbir şey değişmez)

Odak şehir yoksa ya da şehrin o tarihte sahibi bilinmiyorsa ① satırı hiç gösterilmez (uydurma yok).

**P2 — şehir sahibi seçili devletten farklı** (K8). Örnek: Osmanlı seçili, 1500, Tebriz.
> **1500 yılında Tebriz Akkoyunlu sahipliğindeydi.**
> Kronoloji odağını Akkoyunlu yapayım mı?
> **Evet, Akkoyunlu kronolojisine geç** · **Hayır, Osmanlı kronolojisinde kal** · (Esc = vazgeç)

"Hayır": şehir ve tarih yine uçulmuş kalır, kronoloji aynı; Osmanlı kronolojisinde 1500'e en yakın maddeye gidilir.
"Evet": odak devlet = Akkoyunlu, Akkoyunlu kronolojisinde 1500'e en yakın maddeye uçulur.

## 5. Emre'ye sorular (cevap gelmeden kod yazılmaz)

1. **Osmanlı "başlamadı" ölçütü.** Ana kronoloji bugün dünya maddeleri taşıyor (1281 öncesi 2436). Osmanlı seçiliyken 1200 yazınca P1 açılsın mı (benim önerim: evet, Osmanlı için sınır 1281-01-01 / 1923-10-29)? Yoksa 1200'de bugünkü gibi ana kronolojideki en yakın maddeye gidilsin mi?
2. **Pencerede seçenek ①**: kronolojiyi sahip devletin kronolojisine çevirirken, sahip kronolojisi **boşsa** (künyesinde madde yok, atlasta var ama kronolojisi yok) ne yapalım? Önerim: ① satırı gri ve "bu devletin kronolojisi yok" diye kalsın.
3. **Tabi / işgal.** Şehir Osmanlı'ya tâbi bir devletteyse (`tabi:kırım` gibi) sahibi tâbi devlet say mı, yoksa Osmanlı say mı (soru çıkmaz)? İşgal altındaysa (`isg`) fiilî işgalci mi, hukukî sahip mi? Önerim: hukukî sahip (`sahipAnahtari`), tâbi ise Osmanlı seçiliyken soru çıkmasın.
4. **Çoklu seçim** (odak + ek devletler). Şehir sahibi ek devletlerden biriyse soru sormadan odak yapalım mı? Önerim: o durumda da P2 sorulsun.
5. **Tetik.** İkisi doluyken Enter hangi kutuda olursa olsun ikisini birlikte çalıştırsın mı? Telefonda tek kutu var (rakam varsa tarih, yoksa şehir): orada "tarih + şehir" nasıl yazılsın (örn. `1500 Tebriz`)? Önerim: tek kutuda ilk rakam öbeği tarih, kalanı şehir kabul edilsin.
6. **Geri alma.** Her atlayıştan sonra durum çubuğunda "↶ Geri al" (önceki tarih + odak + kronoloji) çıksın mı? Önerim: evet, tek adım.
7. **Çeviri.** Pencere ve uyarı metinleri yeni arayüz dizgesi; 21 dile `arac/ceviri.py` / `ceviri-yenile` ile çevrilecek (çeviri tavanı gevşetilmez). Kabul mü?

## 6. Sınama planı (uygulamadan sonra, tarayıcıda, sayıyla)

Osmanlı 1200 + İstanbul · Osmanlı 1500 + Tebriz · Osmanlı 1514-09 + Tebriz (sahip Safevi) · kronolojide madde olmayan boş tarih · boş/hatalı giriş · Esc ve geri alma · mobil (375×812) tek kutu · gelişmiş kip (`?gelistirici=1`).

## 7. Dokunulmayacaklar

Kamera yüksekliği/odak tablosu (başka oturum), `uret_petek.py`, `renkler.py`, `girdi.py`, `motor_onbellek.py`, `dolgu.py`. Kod `js/app.js`'te `tariheGitKur` ve `yerAraKur` yanına, ayrı küçük bir işleve ve ayrı commit'lere yazılacak.
