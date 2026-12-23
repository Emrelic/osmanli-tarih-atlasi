# Lozan kuralı — Parça 1: Irak, Suriye-Lübnan, Filistin, Ürdün (23.12.2026)

Dal `lozan-parca1-emrelic-1223`. Yalnız `data/yerlesimler*.js` değişti (14 dosya). Paket, damga, koşu ve push kapısı yapılmadı.

## Yapılan
- **92 yerleşim** (etki raporundaki 93'ün biri, Qaţţīnah, dışarıda).
- `d:` ucu 24.07.1923'e uzatıldı: 92 (Kerkük ve Kût el-Amâre'de iki `d:` dilimi birleşti).
- **155 `isg:` dönemi** eklendi: İngiltere 50, Irak Krallığı 48, Suriye-Lübnan mandası 32, Suriye Arap Krallığı 9, Filistin mandası 9, Fransa 4, Ürdün emirliği 2, Hicaz 1 (Maan). 50'sinde kaynak metni o günün kronoloji maddesinden alındı (beyanlı).
- Lozan öncesi 92 `s:` dönemi kalktı; 92 `s:` dönemi 24.07.1923'te başlıyor; yürürlük 06.08.1924 `ic_not`ta.
- `isg:` ve yeni `s:` aralıkları künye `f`/`t` içinde (ölçüldü, aşım 0); `devletler.js` değişmedi.
- Kronoloji: yeni madde yok, madde değişmedi, gün taşınmadı. **Çeviri gerekli: yok.**

## Yazılmayanlar
### TEYİTSİZ işgal günü — 29 `isg:` yazılmadı
Bu yerlerde `d:` Lozan'a uzadı, ama ilk işgal dilimi yok: harita o aralıkta işgalsiz Osmanlı gösterir (sonraki manda/krallık `isg:`si duruyor). Eski dilimin metni yeni `s:` döneminin `ic_not`unda saklı.

| eski gün | yerler | sebep |
|---|---|---|
| 30.10.1918 (Fransa, 12) | Malikiye, Ayn el-Arab, Cerablus, Münbiç, Azez, İskenderun, Sirrin, Al Jawadiyah, Babū, Sincan, Jadlā', Ḩīmū | Mondros günü, işgal günü değil |
| 30.10.1918 (İngiltere, 6) | Halepçe, Erbil, Şehrizor, Chwarta, Seyid Sadiq, Hayraw | aynı |
| 26.10.1918 (4) | Deyrizor, Rakka, Antakya, Ash Shaddadah | yeri tanıklayan kaynak yok |
| 01.01.1918 · 16.11.1917 · 23.09.1918 · 25.09.1918 | Kerak · Yafa · Akkâ · Amman | eski `kaynak:` başka günün maddesi |
| 06.10 · 08.10 · 13.10.1918 | Sayda · Ba'lebek · Trablusşam | gün kaynakta yok |

TDV'den gün aranmak istendi (yafa, akka, amman, trablussam, sayda, antakya, iskenderun): yedi istek aynı anda gönderildi, **yedisi de HTTP 403** — okunamadı; siteye başka istek atılmadı.

### Öteki
- **Qaţţīnah:** `d:` 23.04.1920'de TBMM'ye geçiyor (Arap/İngiliz/Fransız idaresi değil); kural karar istiyor, dokunulmadı.
- **Tiberya:** atlasta 1918 İngiliz işgali hiç yok (`d:` 01.07.1920'de bitiyordu); yalnız manda `isg:`si yazıldı.
- **Hamâd (Bâdiyetü'ş-Şâm içi):** 1914'te Osmanlı görünmeyen nokta, kapsam dışı kaldı.
- Madde başlıklarındaki "kayıp" dili ("Bağdat'ın kaybı", "Kudüs'ün kaybı" vb.) "işgal"e çevrilmedi; gözden geçirme ayrı iş.

## Üreteç çıktısı uyarısı
`data/yerlesimler_sinir_guney.js` `denetim/ARAC-TR1923-YAZ-0914.py` çıktısıdır ("elle düzenleme"). 6 kaydı elle (betikle) yamalandı; üreteç yeniden koşulursa yama ezilir. Üreteç değiştirilmedi.

## `py arac/denetle.py` (bu worktree, üretilmişler `coz-c` ile açıldı)
**Çıkış 0, "SONUÇ: temiz".** Değişmez 2: 744 kırılma, 0 açık · 2i: 379 işgal kırılması, 0 açık · 4/4c/4d: 0. Hiçbir `BEKLENEN_*` satırı değiştirilmedi.
Bilgi satırları (önceki durumla karşılaştırma ölçülmedi): yıl-temsilî borç 561 > 436 (ihlal değil); `isg:` kaynaksız 1 (yeni 155'in hepsinde `kaynak:` var).

## Sonraki adım
`ISGALLER` üretimi (`uret_devirler.py`), `paketle`/damga ve harita koşusu yapılmadı.

## Üreteç yeniden koşarsa ezilecek 6 kayıt (`data/yerlesimler_sinir_guney.js`)
Ḩīmū · Babū · Jadlā' · Sincan · Gōrabī · Tirwānīsh. Yama üretecin girdisine taşınmadı: üreteç komşu kaydın `s:/d:/v:` zincirini kopyalar ama `isg:` kopyalamaz, ve dosyada elle eklenmiş POST-IT #230 dönemleri de var. Güvenli taşıma yok; üreteç sahibine bırakıldı.
