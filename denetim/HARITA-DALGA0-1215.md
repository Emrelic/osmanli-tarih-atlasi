# HARİTA — DALGA 0 RAPORU (15 Aralık 2026, MAC)

Dal `claude/harita-dalga0-mac-1215-823e4e` (taban: `claude/harita-2000-dalga2-54e55e` ucu `41627046a`). Ölçüm yeri: MAC, bu worktree; `devletler_harita.js` `kodla.py coz-c` ile açıldı (yalnız `dnm` başlıkları okundu).

## (a1) "Hayalet künye 15 devlet" — ÖLÇÜM ARTEFAKTI, veri kusuru DEĞİL

14.12 denetimi 2000 gövdesinin `DEVLET_HARITA.id`'sini doğrudan `devletler.js` `id:` ile eşleyip künye ömrüne baktı. `DEVLET_HARITA.id` aslında **boya anahtarıdır (`harita:`)**; ardıl künyeler `harita: <eski anahtar>` ile aynı gövdeyi sürdürür (CLAUDE.md "Veri kuralları").
Ölçüm (`devletler.js` ↔ 2000-06-15'te aktif 228 gövde): **211 gövde kendi künyesiyle, 17 gövde `harita:` zinciriyle 2000'i kapsayan künyeye bağlı; künyesiz/kapsamsız 0.**

| gövde anahtarı | 2000'i kapsayan ardıl künye |
|---|---|
| irak-kralligi | irak-cumhuriyeti (1958-07-14→) |
| urdun-emirligi | urdun-hasimi-krallik (1946-05-25→) |
| misir-kralligi | misir-arap-cumhuriyeti (1971-09-11→) |
| italya | italya-cumhuriyeti (1946-06-18→) |
| yunanistan | yunanistan-cumhuriyeti (1973-06-01→) |
| habesistan | etiyopya-federal (1995-08-22→) |
| polonya | polonya-iii-cumhuriyet (1989-12-31→) |
| yugoslavya | yugoslavya-federal-cumhuriyeti (1992-04-27→2003-02-04) |
| meiji-japonya | japonya-devleti |
| romanya-kralligi | romanya-cumhuriyeti |
| macaristan-naiplik | macaristan-cumhuriyeti |
| irlanda-serbest-devlet | irlanda-cumhuriyeti |
| ingiliz-malaya | malezya (1957-08-31→) |
| sovyet-rusya | rusya-federasyonu (1991-12-26→) |
| tbmm-turkiye | turkiye-cumhuriyeti (1923-10-29→) |
| bulgaristan | bulgaristan-cumhuriyeti (1990-11-15→) |
| arnavutluk | arnavutluk-cumhuriyeti (1991-04-29→) |

Sonuç: **düzeltilecek künye/dönem YOK; veri değişmedi.** Rapordaki "Japonya/Romanya/Macaristan/İrlanda/Bulgaristan/Arnavutluk künyesiz" ifadesi de aynı nedenle yanlıştı (`harita:` zinciri bakılmamıştı). Kalan gerçek soru gövdenin *adı*: `DEVLET_HARITA.ad` ve etiket 2000'de eski rejimin adını (örn. "Irak Krallığı") taşıyabilir — etiket tarihe göre ad işi Dalga 1'de yapıldı (`db04df5e9`, 12 anahtar); 17 gövdenin kalanı için etiket adı kontrolü LAB denetimine bırakıldı (borç D-H2000-1215-1).

## (a2) %24,6 delik

Veri tarafında yeni kaynaklı yerleşim yazılmadı: 14.12 ölçümü adayların çoğunun veride zaten var olduğunu, kök nedenin motor erişimi (puan halkası/çöl ufku/`SINIR_KISIT_KUYRUK_KM`) olduğunu gösterdi; deney kararı Emre'de (D-H2000-1214-9). Bu turda ek veri değişikliği yapılmadı — kaynağı okunmamış yerleşim/dönem zinciri yazmak yasak.

## (b) CShapes gwcode → atlas eşleme tablosu

- **Betik:** `arac/cshapes_eslesme.py` (+ `arac/cshapes_kunye_dok.js`), modelsiz, yeniden üretilebilir. Girdi: CShapes 2.0 (yalnız ölçüt; geometri yazılmaz), `devletler_harita.js` (`dnm`), `devletler.js`.
- **Çıktı:** `denetim/HARITA-CSHAPES-ESLEME-1215.tsv` — 710 CShapes kaydı (252 gwcode); sütunlar: gwcode, ad, başlangıç, bitiş, durum, atlas harita anahtarı (ana|diğer), atlas künye idleri.
- **Yöntem:** 5 örnek günde en çok aktif izinli anahtar; izinli anahtar listesi 150 gwcode için elle (`OVR`, Claude bilgisi + atlasın kendi anahtar/zincir listesi), kalanı başkent↔`dnm.c` yakınlığı (≤600 km).
- **Durum dağılımı:** ELLE 447 · OTO 78 · YAKIN 68 (otomatik, belirsiz: gözden geçir) · **BOS 100** · OSMANLI-ÇEKİRDEK 6 · ATLAS-DIŞI 11 (kayıt 2000 sonrası).
- **BOS = atlasta o aralıkta o devlet için etkin gövde yok** — gerçek kapsam bulgusu: Cezayir 1886-1962, Libya 1912-1951, Mısır 1886-1914 (Osmanlı çekirdeği), Kenya/Tanzanya/Botsvana/Nijerya kolonileri, Papua/Yeni Gine/Yeni Kaledonya/Fr. Polinezya, Çin 1886-98, Kamboçya 1886-1953 vb. (çoğu sömürge dönemi: yönetici metropol gövdesi içinde boyalı olabilir; bu ayrıca ölçülmedi).
- **Sınırlar:** OTO/YAKIN eşlemeleri coğrafi yakınlık sezgisidir, kaynaklı değil; ELLE eşlemeler Claude bilgisidir. Tablo bir ölçüm yardımcısıdır, veri kaynağı DEĞİLDİR. Gelecek dalgalar `YAKIN`/`BOS` satırlarını kendi diliminde doğrular.
- **Kullanım:** dilim denetiminde "o devletin o gün maddesi" oranını ölçmek (plan §ilk iş) — kronoloji maddesinin devlet alanı ↔ tablo anahtarı.

## Değişmezler

`py arac/denetle.py` — sonuç commit mesajında/yürütücü raporunda. Veri dosyası değişmedi (yalnız `arac/` + `denetim/`), bu yüzden değişmezlerin durumu taban (`41627046a`) ile aynıdır.
