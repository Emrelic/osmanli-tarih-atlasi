# EK OKUMA DEVLET SAYIMI — 1214b (madde → devlet yan eşlemesi sonrası)

Taban: `origin/kasa-kapi-1214b` @cb99de698 (dal `claude/madde-devlet-1214-b0f97f`'a birleştirildi). Araç: `arac/madde_devlet_uret.js` (modelsiz, kural tabanlı)
→ `data/madde_devlet.js` (`window.MADDE_DEVLET`) + `denetim/madde-devlet-1214.tsv` (her eşleme: kimlik · basamak · devlet · tarih · madde · dosya).
Sayım: `arac/ekokuma_devlet_say.js` (kart eşlemesi `ekKartBagliMi` ile aynı); "sonra" = `--madde-devlet` bayrağı.
**Ölçüm MAC'inkinden farklı bir tanımla yapıldı** (bu ağaçta 20603 benzersiz madde; "bağlı" = `devlet`/`devletler` ya da `taraflar`ında gerçek `devletler.js` kimliği olan).

## 1. Bağlanan / belirsiz kalan (madde)

| | madde |
|---|---:|
| Genel kronoloji maddesi (benzersiz) | 20603 |
| Zaten bağlı: `devlet`/`devletler` | 5649 |
| Zaten bağlı: `taraflar`'da devlet kimliği | 6476 |
| **Bağlanamayan (önce)** | **8478** |
| **Bu işle bağlanan (yan eşleme)** | **5249** (659'unun `kimlik`i yok → anahtar `t\|b`, `OLAY_TARAF` gibi) |
| **Belirsiz kaldı (BAĞLANMADI)** | **3229** |

Bağlanan 5249'un kaynak basamağı (güven sırası):

| basamak | yöntem | madde |
|---|---|---:|
| B | `taraflar` serbest adı → tekil, ömrü içinde yaşayan devlet | 67 |
| C | KRONOLOJI dosya adı → elle yazılı ardıl zinciri (`ZINCIR`), o günde TEK yaşayan aday | 2681 |
| D | `OLAYLAR*` + `kapsam:"ic"` → `osmanli` (1922-11 sonrası `tbmm-turkiye`/`turkiye-cumhuriyeti`) | 1590 |
| E | `yer_id` → yerleşimin o gündeki sahibi (YALNIZ `kaynak:`lı yerleşim; sahip = `suzgec.js sahipAnahtari` önceliği d→v→s; sınır gününde iki ucu) | 836 |
| F | tek `yer` adı, birebir, aynı kural | 75 |

Doğrulama: 5532 bağlantının hepsi gerçek `devletler.js` kimliği (ya da künyesiz `osmanli`); **0 ömür dışı** (±366 gün tolerans); 0 anahtar bulunamadı.
`py arac/denetle.py` → **SONUÇ: temiz**. 25 rastgele eşleme metinle yan yana okundu: 23 doğru, 1 sınırda (Lozan 1923-07 → `osmanli`, ömür toleransı), 1 yanlış çıktı
(Lublin Birliği 1569 → `rusya`, `KRONOLOJI_RUSYA_KNEZ` dosyası) → o dosyalar için zincir `kiev-rusu`+`moskova`ya daraltıldı, yeniden üretildi.
Mevcut `devlet` etiketlerinden ömür dışı kalan 57 madde var (dokunulmadı, `omurDisiMevcut`; liste `--ozet` çıktısında).

### Belirsiz kalan 3229 (neden)

| neden | madde |
|---|---:|
| E: `yer_id` yerleşimi `kaynak:`sız (kaynaksız sahibe güvenilmedi) | 1907 |
| F: `yer` metni tek yer adı değil / yerleşim adı birebir değil | 704 + 108 (kaynaksız) |
| ipucu yok (alan yok, dosya adı bölgesel) | 238 |
| E/F: yerleşimde o gün sahip yok (`__BOSLUK__`) | 177 + 27 |
| dosya zinciri belirsiz / ömür dışı | 44 |
| yer adı yok / çok anlamlı / tarih okunamadı / iç ömür dışı | 19 + 1 + 3 + 1 |

En çok belirsiz dosya: OLAYLAR_GEZGINLER 217 · ORTACAG_IRAN_TURAN 168 · ANTIK_AKDENIZ 153 · ORTACAG_ORTADOGU 147 · ORTACAG_BEKLEYEN_ACIK 121 · ORTACAG_ITALYA_DOGU_AVRUPA 118.
Büyük kalan parça (1907) yerleşim `kaynak:` alanı eksikliğinden: o yerleşimlere kaynak yazılırsa E basamağı kendiliğinden genişler. Bölgesel çok-taraflı dosyalar
(ORTA_ASYA, BALKAN, ANADOLU, AMERIKA, COK_*) dosya adından bağlanmadı (tek devlet yok).

## 2. Kart kapsamı, devlet ailelerine göre (önce → sonra)

Not: aile = kimlik ön-ekleri toplamı; bir kart birden çok alt-kimliğe sayılabilir. "Osmanlı" satırı AZALIR çünkü sayım betiği devletsiz `OLAYLAR` maddesini
varsayılan `osmanli` sayıyordu; artık o maddelerin bir kısmı gerçek devletine bağlandı (4714 → 2344 varsayılan).

| aile | alt-kimlik | madde önce | madde sonra | kart önce | kart sonra | kartsız alt-kimlik önce→sonra |
|---|---|---:|---:|---:|---:|---|
| Rusya | 6 | 682 | 879 | 134 | 161 | 1→1 |
| İran | 6 | 329 | 428 | 84 | 119 | 0→0 |
| Avusturya/Habsburg | 7 | 314 | 373 | 123 | 131 | 3→2 |
| Lehistan/Polonya | 7 | 279 | 288 | 68 | 69 | 3→3 |
| Venedik | 1 | 212 | 220 | 132 | 132 | 0→0 |
| İngiltere | 1 | 611 | 736 | 145 | 156 | 0→0 |
| Fransa | 2 | 615 | 724 | 147 | 210 | 0→0 |
| İspanya | 4 | 265 | 306 | 45 | 55 | 3→3 |
| Portekiz | 9 | 179 | 248 | 51 | 56 | 6→6 |
| Hollanda | 8 | 170 | 223 | 47 | 64 | 6→6 |
| İsveç | 2 | 127 | 163 | 28 | 33 | 0→0 |
| Macaristan | 5 | 274 | 343 | 84 | 92 | 3→3 |
| Çin | 11 | 625 | 636 | 49 | 50 | 5→5 |
| Hindistan | 8 | 195 | 200 | 27 | 27 | 5→5 |
| ABD | 1 | 175 | 179 | 12 | 13 | 0→0 |
| Osmanlı (künyesiz çekirdek, `osmanli`) | 1 | 4835 | 4067 | 1257 | 1220 | — |
| Japonya | 8 | 224 | 229 | 25 | 30 | 4→4 |
| Mısır | 12 | 139 | 141 | 54 | 54 | 9→9 |
| Tunus | 5 | 84 | 85 | 10 | 10 | 3→3 |
| Cezayir | 3 | 68 | 68 | 9 | 9 | 2→2 |
| Danimarka | 4 | 61 | 91 | 11 | 15 | 2→2 |
| Cenova | 1 | 153 | 158 | 42 | 42 | 0→0 |
| Papalık | 1 | 75 | 80 | 15 | 15 | 0→0 |
| Moğol (`mogol-imparatorlugu`, ilhanlı, altınorda, çağatay) | 4 | 278 | 318 | 37 | 39 | 1→1 |

Genel: devlet toplamı 2070 → 2163 (yeni devletler madde aldı); kartsız devlet 1656 → 1726 (yeni görünen küçük devletler kartsız); ≥20 maddeli kartsız devlet 50 → 51;
≥10 maddeli kartsız 167 → 168. Yani **ek okuma sıçrayışı yok, ölçü doğrulaştı**: kart olan devletlerde kart sayısı arttı (Fransa +63, İran +35, Rusya +27),
çünkü kartların bağlı olduğu maddeler artık devletine yazılıyor. "Kartsız" listesinin başı değişmedi (Büveyhîler, Jin, Şili, Liao, Sui…).

## 3. Uygulama bu alanları okuyor mu? (index.html kararı)

`js/app.js` `m.devlet`/`m.devletler`/`m.taraflar` alanlarını okur: rozet adı (`kronoAdi` ~8795), künye sahibi (`maddeSahipleri` ~8866), devlet sayfası ilk olayı
(`dzDevletOlayi` ~11303), çok taraflı kronoloji yükleyici (`KRONOLOJI_(SINIR|COK)_*`, ~18573: `taraflar`dan ömür penceresi/eşleşmeyen sayacı), dünya kronolojisi rozeti (~19726).
Maddelere alan eklemek bu davranışları (rozet, süzgeç, Değişmez 2 evreni) DEĞİŞTİRİR; bu yüzden **yan dosya**. `MADDE_DEVLET`i hiçbir kod okumuyor; `index.html`e `<script>`
satırı EKLENMEDİ (Emre kararı). Eklenirse okuyan yerlerde `ids = m.taraflar || m.devletler || … || MADDE_DEVLET[m.kimlik || m.t+"|"+m.b]` ile son-çare olarak kullanılmalı.
