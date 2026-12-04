# Kronoloji mantıksal sırası — 2. aşama raporu (3 Aralık 2026, EMRELİC)

Emre'nin onayı: alıntılar doğru; şema A (değişmez `kimlik` + `sonra`/`once` bağı + betiğin ürettiği sıra);
kapsam: dosya maddeleri + `devletler.js` gömülü maddeler. Dal: `origin/kronoloji-sira-1129`. `main`e itilmedi.

## Ne yapıldı (ölçülü)

| İş | Sonuç |
|---|---|
| Değişmez kimlik | **32.324 / 32.324** madde (18.881 dosya + 13.443 gömülü); eksik 0, biçim hatası 0, çift 0. `kimlik` dışında hiçbir alan değişmedi (her dosya yazılmadan önce yamalı hâliyle yeniden yüklenip madde madde karşılaştırıldı). |
| Mantık bağı | **47 maddede bağ alanı, toplam 71 bağ (sonra-listesi öğesi)**, 108 maddeye dokunuyor (33 kayıt Sonnet ajanlarının madde metnine dayalı kararından elle doğrulanıp alındı + 14 kayıt elle). Hepsinde `sira_dayanak` = "mantıksal (kaynaksız) — maddenin kendi metni: «…»"; **kaynaklı sıra bağı yok**. İzi: `baglar.json`. |
| Sıra dosyası | `data/kronoloji_sira.json`: 32.324 benzersiz sıra (1…32.324), 39 maddede yaklaşık gün. |
| Çelişki denetimi | `node arac/kronoloji_sira.js denetle`: bağ hatası 0 · aday çift 20 · **bozuk çift 0** (önce 13, bağlarla çözüldü) · sıra dosyası tutarsız 0. |
| Betik sınavı (iki yönlü) | `… sinav` tamam: bağsız Kösedağ örneğinde ters ÇİFT YAKALANIR, bağlıda çözülür; döngü, bilinmeyen kimlik, dayanaksız bağ, kendine bağ, tarihle çelişen bağ, çift kimlik YAKALANIR; sağlam bağ GEÇER; eşitlik yok; `gs` tabanı korunur. |

`py arac/denetle.py` (bu dalda, EMRELİC, `coz-c` sonrası): **SONUÇ temiz, çıkış 0**; Değişmez 2: 765 kırılma, 0 açık.
Sitede (tarayıcıda) denenmedi: paketler yenilenmediği için sayfa henüz eski veriyi yükler.

## Öbekler: kaç tanesine dokunuldu

32.324 madde üzerinde, birden çok maddeli öbekler (bağ taşıyan / toplam):

- aynı gün (gün hassasiyetli üyeler): **29 / 2.648**
- aynı ay (ay hassasiyetli madde içeren): **21 / 582**
- aynı yıl (yıl hassasiyetli madde içeren): **39 / 2.110**

Yani öbeklerin çok küçük bir kısmı bağ taşıyor. Diğerleri **sıralanmış değil, tabanda duruyor**: sıra "pencerenin
ilk günü, `gs`, kimlik" ile sabitlenmiş, tarih iddiası ya da mantık hükmü YOKTUR ("bağ yok / taban"). Bu aşamada
her öbeği tek tek kaynakla araştırmak yapılmadı.

## Nasıl tarandı, ne bulunamadı

- Havuz: yıl/ay hassasiyetli, metni "ardından / üzerine / sonra…" diyen ve aynı yılda sonra tarihli, aynı yer/taraflı
  komşusu olan **291 madde (545 çift)** 2 Sonnet ajanına verildi. Sonuç: 34 bağ, 256 bağ_yok, 1 çelişki.
  `bağ_yok` çoğunlukla "atıf yapılan olay havuzda yok" ya da "komşu aynı olayın kopyası" demektir.
- Elle eklenen 14 kayıt: "X'ten sonra" diyen sonuç maddeleri — Kösedağ (3), Velbujd, Ankara (4), Çıldır, Kırkkilise,
  Malazgirt, Katvân, Hıttîn, Mühlberg; her biri madde metnini okuyarak alındı.
- **Taranmadı:** metinde "ardından" geçmeyen ama mantıken sonra gelen maddeler (ör. savaş ilanı < muharebe < antlaşma
  kalıpları taranamadı: kuralın tanıdığı taraf kimliği 18.881 dosya maddesinin yalnız 11.112'sinde var); aynı gün
  doğum < cülus < ölüm; künye ömrü dışı 318 madde (çelişki değil aday: ülke dosyaları künyeden eski tarihi de anlatır).
- Atlas içi mükerrer: aynı gün+başlık tekrarı 133 öbek; aynı olayın başka sözle kaydı ayrıca ölçülmedi.
- `m-002058` (Xueyantuo) orta güvenli olduğu için alınmadı. `m-001816` (Pavia 572): kaydın kendi `gun` alanı "Alboin'in
  ölümünden önce", açıklaması ölüm sonrası; iç çelişki, **çözülmedi** (kaynakla bakılmalı).
- 5 bağ ilk koşuda "tarihle çelişiyor" HATASI verdi: maddelerde `t=YYYY-01-01` iken `gun` metni ayı söylüyordu
  (ör. "624 Nisan (günü bilinmiyor)"). Pencere artık `gun` metnindeki Miladî aydan kurulur; bu, veri değil araç düzeltmesidir.
  Aynı sebeple `t`si yer tutucu 1 Ocak olan ay-bilinen maddeler taban sırada pencerenin ilk gününe oturur.

## Kapı için not (KASA)

- Dalda dosya başına `kimlik` commit'leri var (318 dosya + devletler.js). **Bağ ekleyen 27 dosya commit'i de
  "kronoloji kimlik" başlığını taşıyor, başlık yanlış**: bunlar `sonra` + `sira_dayanak` ekledi (kimlik değil).
- Başka dallar aynı dosyalara yazıyorsa satır çatışması çıkar (her maddenin ilk satırı değişti). Çözüm birleştirmek değil:
  taze `origin/main` üstünde `node arac/kronoloji_kimlik.js ver --yaz` (idempotent) ve `node arac/kronoloji_sira.js bag-yaz
  denetim/KRONOLOJI-SIRA-1129/baglar.json --yaz`, ardından `uret --yaz` yeniden koşturulur.
- `paketle.py yenile` ve `surum_damgala.py` BU dalda koşturulmadı (üretilmiş paket dosyaları KASA kapısında yeniden üretilir).
- Yeni madde kimliksiz gelirse `node arac/kronoloji_kimlik.js denetle` çıkış 1 verir; bu henüz `denetle.py`ye / yayın kapısına bağlı DEĞİL.
- `app.js` ve motor `kronoloji_sira.json`u henüz okumaz.
