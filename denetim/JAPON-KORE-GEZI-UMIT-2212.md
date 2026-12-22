# Japonya + Kore gece gezisi (UMIT, 23.12.2026) — grup 13

**Yöntem (modelsiz, diskten):** `origin/main` (1ec8ef30e) `data/kronoloji*.js`, `data/olaylar*.js`, `data/yerlesimler*.js`, `data/devletler.js` Node `vm` ile okundu (üretilmiş `devletler_harita.js` YÜKLENMEDİ; RAM tepe ~1,5 GB). Bakış **ESKİ harita** üzerinde değil, yerleşim `s:` dönemleri üzerinde (haritanın kaynağı); HAVVA koşu çıktısı ölçülmedi.
Kapsam: Japonya/Kore devlet kimlikleri (52 künye: kamakura, muromachi, edo-bakufu, meiji-japonya, joseon, goryeo, silla, baekje, goguryeo, balhae, gaya-konfederasyonu, tamna, ryukyu, japon-kore, kuzey/guney-kore …) taraf olan **386 kronoloji maddesi**; bunların 110'u toprak-değişimi + `yer_id`'li, hepsinin yerleşimi bulundu.
Betikler (scratchpad, repoya girmez): `japkore_tara.js`, `japkore_yer2.js`.

## Sayılar
- 386 madde; **144'ü `YYYY-01-01`** (yıl hassasiyeti, kural gereği normal); tarih bozuk 0; künyesi olmayan taraf 0.
- 110 toprak maddesinin 86'sında aynı adlı yerleşimde ±30 gün içinde dönem sınırı VAR. Kalan 24'ün 11'i Japonya-dışı yerleşimlerdir (Paris, Moskova, Manila, Phnom Penh x2, Kahire, Bangkok, Chumphon, Ktesiphon, Batavia, Aleksandrovsk: olay Japonya'ya etiketli, sınır başka devletin yerleşiminde; kusur sayılmadı), 13'ü aşağıdaki bulgulardır.

## Bulgular (hepsi veriye DOKUNULMADAN; kaynaksız düzeltme yok)
1. **Mükerrer ve yıl-yer-tutucu maddeler (aynı olay iki günle):** haritadaki dönem sınırı künye maddesindeki doğru günde; ayrıca bir `…-01-01` kopyası var.
   - Osaka Kalesi düştü: `KRONOLOJI_COK_INCE_GD_ASYA[0]` 1615-01-01 ↔ künye m-025519 1615-06-04 (harita 1615-06-04).
   - Muromachi sonu/Yoshiaki sürgünü: `KRONOLOJI_SINIR_ASYA[37]` ve `KRONOLOJI_SINIR_NOKTA2[25]` 1573-01-01 ↔ künye m-025352 1573-08-15 (harita 1573-08-15; künye notu Genki 4/7/18 Jülyen).
   - Kamakura şogunluğu: `KRONOLOJI_SINIR_ONCE1281_GERIYE[224]` 1185-01-01 ↔ künye m-022839 1185-12-22 (harita 1185-12-22).
   - Taisei Hōkan: `KRONOLOJI_COK_INCE_GD_ASYA[5]` 1867-01-01 ↔ `KRONOLOJI_JAPONYA[41]` 1867-11-09 (haritada geçiş 1868-01-03, Meiji).
   → Öneri: kopyalara `es_madde: "<künye kimliği>"` yazmak ya da günü künye gününe çekmek (Emre kararı; ikinci kaynak okunmadı, "atlas referans değildir").
2. **Jeju 1270-1273 (BEYANLI yaklaşıklık, kusur değil ama tutarsız):** kronolojide `m-007499` (1270-11-17, Samseongbyeolcho Jeju'yu aldı) ve `m-007534` (1273-05-16, geri alındı) var; yerleşim "Ceccu (Jeju)" 1105-01-01→1273-07-13 Goryeo (beyan: "1270-1273 isyancı işgali Goryeo'ya sayıldı"). Oysa komşu **Jindo** aynı isyanda `sambyeolcho-rejimi` olarak ayrı dönemle boyalı. Jindo ile Jeju farklı işleniyor; kaynaklar (Goryeosa j.26, j.27, okundu) iki maddede de mevcut. Düzeltme `yerlesimler_asya.js` Jeju kaydına 2 dilim eklemek (1270-11-17→1273-05-16 sambyeolcho-rejimi; 1273-05-16→1273-07-13 goryeo); BOYALAR'da `sambyeolcho-rejimi` zaten tanımlı. Yapılmadı: denetle bu makinede koşturulamaz (UMIT yazma kipi), KASA kapısı ölçsün.
3. **Pyongyang 905 (ölçüt/harita boşluğu):** `KRONOLOJI_COK_DOGU_500_1281[230]` (tarih 0905-01-01, yıl hassasiyeti) "Pyongyang kale komutanı Gung Ye'ye teslim oldu (Taebong)"; yerleşim Pyongyang 0676-02-24→0918-07-25 **`__BOSLUK__` (beyanlı)**. Gung Ye'nin (Taebong künyesi var) elindeki Pyongyang çevresi 905'te boş görünüyor. Beyanlı boşluk; merdiven ③-⑤ (Goryeosa/Samguk Sagi) uygulanmış mı kontrol edilsin.
4. **Künye penceresi dışı maddeler (kunye_disi gerekebilir):** 0664-01-01 Baekje-restorasyon (künye t 0663-10-14), 0684-01-01 bodeok-goguryeo (t 0683-10-25), 0926-04-04 Balhae→Dongdan (künye t 0926-02-28), 1947-07-18 Japon manda adaları (meiji-japonya künye t 1947-05-03): olay künye sonrası anlatımı; `kunye_disi: true` işaretli mi bakılmadı.
5. **Kamakura 1180-11-04 (Yoritomo girişi) ↔ künye f 1185-12-22:** `KRONOLOJI_COK_DOGU_500_1281[254]`, `[251]`, `[250]` taraf `kamakura` ama künye 1185-12-22'de başlıyor; olaylar "Kamakura Şogunluğu" öncesi. Künye mi geniş, taraf mı yanlış: Emre kararı (Değişmez 3 ile ilgili değil).
6. **Hakata 1274 (Birinci Moğol seferi)** `toprak` etiketli olsa da toprak değişmedi: etiket gözden geçirilsin (yalnız ölçüt notu).

## Ölçülemeyen
- Haritanın **görsel/üretilmiş** hâli (`devletler_harita.js`, HAVVA koşusu) ölçülmedi: UMIT RAM sınırı. Bakış yalnız yerleşim `s:` dönemleridir. Koşu çıktısı yeni haritada farklı olabilir.
- Ay-güneş günlerinin doğrulaması yapılmadı (kaynak okuma yok).
