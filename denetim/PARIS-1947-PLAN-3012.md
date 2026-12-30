# Paris 1947: 15.09.1947 → 10.02.1947 taşıma planı (30.12.2026)

**Yalnız plan; veri değişmedi.** Kural F8: `d:`/`s:` antlaşmanın imza gününde değişir; antlaşma kendi devir gününü yazıyorsa o gün geçerlidir; fiilî idare `isg:`dedir.

**Kaynak (okundu):** Treaty of Peace with Italy ve Treaty of Peace with Hungary, 10.02.1947; Bevans, *Treaties and Other International Agreements of the USA*, c. 4 (Library of Congress, tile.loc.gov `lltreaties-ustbv004`). AustLII kopyası 403 verdi, okunmadı.

## Sonuç

1. **`PARIS-1947-LISTE.md` (140 uç) eski kalmış.** `birlesik9-3012`de (578bc426d) elle yazılan dosyalarda 463 kayıt satırı 1947-09-15 taşıyor. Farkın çoğu Libya, Eritre ve Somali'dir (249 satır; 106 yer).
2. **Triyeste taşınmaz.** Antlaşma onun gününü kendisi yazıyor.
3. **Ötekiler taşınır, ama tek commit'te ve bir sonraki tam koşunun girdisi donmadan önce.** Bu geceki koşuya konması önerilmez.

## Hangi uç Paris'e gerçekten bağlı

| Grup | Madde | Antlaşma gün yazıyor mu | Öneri |
|---|---|---|---|
| Oniki Ada, 13 yer | İtalya md. 14 «hereby cedes» | hayır | **10.02.1947** |
| Zadar, Cres, Lošinj, Lastovo, Fiume, Opatija | md. 11/1 «hereby cedes» | hayır | **10.02.1947** |
| Pula | md. 11/1 | hayır | `s:` **10.02.1947**; `isg: ingiltere` 15.09.1947'de biter (Istrapedia «Pula»: şehir o gün devralındı) |
| Fransa sınırı (Tende, Chaberton, Thabor, Cenis, Bernard) | md. 2 ve 6 «hereby cedes» | hayır | **10.02.1947** |
| Libya, Eritre, Somali, 106 yer | md. 23/1 «renounces» | hayır; 23/2: «present administration» sürer | **10.02.1947** (aşağıdaki nota bak) |
| Macaristan-Yugoslavya, Macaristan-Çekoslovakya hatları (3) | Macaristan md. 1 | hayır | **10.02.1947** |
| **Koper, Umag, Trieste yaması, `triyeste-serbest-toprak` künyesi** | İtalya md. 21/2: egemenlik «upon the coming into force» biter | **evet** | **15.09.1947'de kalır** |

**Sömürge notu:** md. 23 toprağı devretmez, yalnız İtalya'nın hakkını bitirir. İmza gününden sonra sahip olarak askerî idare yazmak atlasın bugünkü çözümüdür; plan bunu değiştirmez, yalnız günü taşır. Haritadaki renk sayılan idarede değişmez, çünkü `isg:` zaten aynı idareyi boyar.

## Birlikte değişecek dosyalar

**Yerleşim ve yama (koşuyla görünür)**

- `yerlesimler.js`: 13 ada, Cres, Lošinj, Lastovo ve sömürge yerleri
- `yerlesimler_avrupa.js` (Pula), `yerlesimler_ek.js` (Zadar), `yerlesimler_nokta3.js` (Fiume), `yerlesimler_postit_217.js` (Opatija; `isg: yugoslavya-federal` de 10.02.1947'de biter)
- `yerlesimler_afrika.js`, `yerlesimler_h2_afrika.js`, `yerlesimler_h2_kuzeyafrika.js`, `yerlesimler_harita_a_1220.js`, `yerlesimler_ok110.js`, `yerlesimler_once1281_yt_yer3.js`: `s:` ucu ile aynı idarenin `isg:` ucu birlikte
- `yer_yama_onikiada.js` (26 satır). `yer_yama_halef_1946.js` ve `yerlesimler_halef_1946.js` değişmez.

**Hatlar (koşusuz görünür)**

- `d_sinirlar_italya_dis.js` elle değil, `arac/hat_italya_dis.py` ile. 10.02'ye: `fr-y-*`, `fr-e-*`, `fr-s*`, `yu1947`, `rapallo`. 15.09'da kalır: `fts-it`, `fts-yu-b0`.
- **Yeni hat gerekir:** 10.02-15.09.1947 arasında B bölgesi çevresinde İtalya-Yugoslavya hattı (`fts-yu-b0` geometrisi, tarafları `italya-cumhuriyeti` ve `yugoslavya-federal`). Yazılmazsa yedi ay boyunca orada hat olmaz.
- `d_sinirlar_devam1217.js` ← `arac/hat_devam1217_spec.json`
- `d_sinirlar_1950.js` (22 hat), `d_sinirlar_afrika_modern.js` (1), `d_sinirlar_levant3012.js` (15): sömürge hatları
- `arac/hat_umit1217_spec.json` üç kez 1947-09-15 taşır; ürettiği hat okunmadı.

**Kronoloji ve künye (koşusuz görünür)**

- `kronoloji_sinir_halef_1923_2000.js`: m-018538 (Zadar, Cres; öteki Adriyatik yerleri eklenir) ve m-018539 (Oniki Ada) 10.02'ye. **m-018540 (Triyeste) kalır.**
- `kronoloji_sinir_afrika.js` m-978504 ve `kronoloji_sinir_levant3012.js` m-978407 10.02'ye; «yürürlüğe girdi» sözü «imzalandı» olur, yürürlük günü açıklamada kalır.
- `kronoloji_sinir_avrupa_bati.js` m-018537 (Pula'nın devralınması) 15.09'da kalır: `isg:` kırılmasını o karşılar.
- `devletler.js`: `oniki-ada-italyan` `t` ucu ve «son» maddesi m-029957 10.02'ye. m-029958, m-029956 ve m-029955 yürürlük olayını anlatır, kalır. İmza maddeleri zaten vardır (m-029930..36).

**Üretilmişler** (`devlet_harita_ust.js`, `dolgu_ust.js`, `devirler.js`, `dilim/*`, `paket_*`) elle değişmez; koşudan ve paketlemeden yeniden çıkar.

## Koşu öncesi mi, sonrası mı

**Koşudan önce, girdiyle birlikte.** Hat ve kronoloji hemen, yerleşim ise koşuyla görünür; ayrı girerlerse madde ile harita yedi ay ayrışır. Bu yüzden taşıma, `birlesik9-3012` koşusundan sonraki ilk tam koşunun girdisine konmalı ve o koşunun inişiyle yayımlanmalıdır. Bu geceye konmaması önerilir: 128 yerin 126'sına ve on beşten çok elle yazılan dosyaya dokunur, denetimi de yeniden ister.

**Sıra:** ① yerleşim ve yama ② hat betikleri ③ kronoloji ve künye ④ Değişmez 2 taraması (iki gün için de) ⑤ kutu sınaması: Adriyatik ve Ege, 1947-02-09, 1947-02-11, 1947-09-14, 1947-09-16.

## Karar bekleyen ve ölçülmeyen

- **Sömürgeler: karar verildi** (koordinatör, 30.12.2026): imza günü, 10.02.1947. Her kayıtta md. 23'ün hak bırakma olduğu ve yürürlük günü (15.09.1947) `ic_not`ta beyan edilir. Taşıma `paris1947-3112` dalında, hazır `birlesik9-3012` ucundan, tek commit'le yapılır.
- **Oniki Ada'da fiilî idare boş:** 1945-1947 İngiliz askerî idaresi `isg:`de yok. m-018539 Yunan yönetimini 31.03.1947'den başlatıyor; imza gününe çekilince bu fark görünür hâle gelir. Kaynağı bu planda okunmadı.
- **Fiume, Zadar, Cres, Lošinj, Lastovo'da** 1945-1947 Yugoslav askerî idaresi `isg:`de yok; yalnız Opatija'da var.
- Kutu sınaması ve `denetle` bu plan için çalıştırılmadı.
