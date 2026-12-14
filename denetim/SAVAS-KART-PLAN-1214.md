# SAVAŞ KARTI PLANI (arac/savas_kart_plan.py, 14 Aralık 2026)

Ölçüm: MAC, ağaç origin/main 66d83b36b. Savaş maddesi = başlık RE_SAVAS (Savaşı/Muharebesi/Kuşatması/Zaferi/Bozgunu/Hezimeti/Çıkarması/Seferi/Baskını) ya da k in {savas,fetih,kusatma,sefer}; antlaşma/kongre/ferman başlıkları dışlandı. Kart eşleme: gün + ad jetonu (ek_okuma_aday.maddenin_kartlari). etiket:["savas"] yükleyicide okunmuyor (yalnız k/tur).

## Sayılar

- Toplam savaş maddesi (dosya-satırı): **4129**; savaş kartı (savas-hikayesi/sebep-sonuc) olmayan tekil (gün+ad): **3127**
- Herhangi kartı olan: 1236 · savas-hikayesi/sebep-sonuc kartı olan: 853 · savaş kartı olmayan: 3276
- Osmanlı çekirdeği (OLAYLAR*): 548 madde, bunun savaş kartsızı 313

## Üç düzey (başlık sezgisi, TAHMİN) x onem — kartsız tekil

| düzey | onem 5 | onem 4 | onem 3 | onem<=2/yok | toplam |
|---|---:|---:|---:|---:|---:|
| 1 genel savaş (üst kart) | 51 | 82 | 70 | 38 | 241 |
| 2 meydan muharebesi | 135 | 212 | 195 | 69 | 611 |
| 3 küçük çatışma/kuşatma/sefer | 184 | 505 | 971 | 615 | 2275 |

## Kartsız tekil savaşların onem dağılımı

| onem | adet | dünya>=3 |
|---|---:|---:|
| 5 | 370 | 278 |
| 4 | 799 | 348 |
| 3 | 1236 | 188 |
| 2 | 655 | 16 |
| 1 | 47 | 0 |
| None | 20 | 0 |

## Kronoloji kümesine (global) göre kartsız tekil savaş

| global | adet | onem>=4 |
|---|---:|---:|
| KRONOLOJI_COK_DOGU_500_1281 | 174 | 29 |
| KRONOLOJI_COK_MS1_1000_ORTADOGU | 164 | 77 |
| OLAYLAR_EK5 | 138 | 16 |
| KRONOLOJI_COK_ONCE1281_AVRUPA | 81 | 39 |
| KRONOLOJI_COK_ONCE1281_IRAN | 69 | 16 |
| KRONOLOJI_COK_1923_1945 | 65 | 25 |
| KRONOLOJI_COK_MS1_1000_IBER_BALKAN | 58 | 27 |
| KRONOLOJI_COK_ONCE1281_ANADOLU | 51 | 20 |
| OLAYLAR_ANTIK_AKDENIZ | 50 | 0 |
| KRONOLOJI_COK_ONCE1281_ORTADOGU | 47 | 8 |
| KRONOLOJI_COK_1DUNYA_A | 47 | 32 |
| KRONOLOJI_COK_MS1_1000_BATIAVRUPA | 47 | 24 |
| OLAYLAR_EK | 43 | 10 |
| KRONOLOJI_INGILTERE | 42 | 32 |
| KRONOLOJI_COK_1DUNYA_B | 39 | 7 |
| OLAYLAR_ORTACAG_ORTADOGU | 39 | 0 |
| KRONOLOJI_ORTA_ASYA | 37 | 19 |
| KRONOLOJI_COK_MS1_1000_ASYA | 34 | 15 |
| OLAYLAR_ORTACAG_IRAN_TURAN | 34 | 0 |
| KRONOLOJI_DOGU_AFRIKA | 33 | 29 |
| OLAYLAR_ANTIK_YAKIN_DOGU | 33 | 0 |
| KRONOLOJI_ISPANYA | 31 | 23 |
| KRONOLOJI_GUNEY_ASYA | 30 | 28 |
| OLAYLAR_EK16 | 27 | 10 |
| OLAYLAR_2S_0919 | 26 | 1 |
| KRONOLOJI_FRANSA | 25 | 20 |
| KRONOLOJI_COK_ITALYA | 24 | 21 |
| KRONOLOJI_ANADOLU | 24 | 9 |
| KRONOLOJI_HINDISTAN | 24 | 16 |
| KRONOLOJI_COK_MS1_1000_ORTAAVRUPA_ITALYA | 23 | 16 |

## İlk 60 aday (önem, dünya, tarih sırası)

| # | tarih | madde | küme | onem/dünya | mevcut kart |
|---:|---|---|---|---|---|
| 1 | -0300-01-0 | İpsos Savaşı: Antigonos yenildi, Selevkos Suriye'yi aldı | KRONOLOJI_IRAN_A2 | 5/5 | — |
| 2 | -0549-01-0 | Kyros, Medya kralı Astyages'i yendi | KRONOLOJI_IRAN_A1 | 5/5 | — |
| 3 | 0224-04-28 | Hürmüzgân Savaşı: Erdeşîr Part hükümdarı V. Erdevân'ı yendi | KRONOLOJI_COK_MS1_1000_ORTADOGU | 5/5 | — |
| 4 | 0224-04-28 | Hürmüzdegân Savaşı: Erdeşîr V. Ardavan'ı (IV. Artabanos) yendi | KRONOLOJI_IRAN_A2 | 5/5 | — |
| 5 | 0260-01-01 | Şâpûr I Roma imparatoru Valerianus'u esir aldı | KRONOLOJI_IRAN_A2 | 5/5 | tartisma |
| 6 | 0630-01-11 | Mekke'nin fethi: Hz. Muhammed Mekke'ye girdi | KRONOLOJI_COK_MS1_1000_ORTADOGU | 5/5 | — |
| 7 | 0636-01-01 | Kâdisiye Savaşı: Müslümanlar Sâsânîler'i yendi | KRONOLOJI_IRAN_A2 | 5/5 | mimari |
| 8 | 0638-01-23 | Halife Ömer Kudüs'ü Patrik Sophronios'tan teslim aldı | KRONOLOJI_COK_MS1_1000_ORTADOGU | 5/5 | — |
| 9 | 0642-01-01 | Nihâvend Savaşı: Sâsânî direnişi İran platosunda çöktü | KRONOLOJI_IRAN_A2 | 5/5 | tartisma |
| 10 | 0711-01-01 | Târık b. Ziyâd Endülüs'e (İspanya) geçti | KRONOLOJI_COK_MS1_1000_ORTADOGU | 5/5 | — |
| 11 | 0711-04-28 | Târık b. Ziyâd Cebelitârık'a çıktı: Endülüs fethi başladı | KRONOLOJI_ISPANYA_A | 5/5 | tartisma |
| 12 | 0711-07-26 | Guadalete: Vizigot ordusu Târık karşısında ağır yenildi | KRONOLOJI_ISPANYA_A | 5/5 | magazin,tartisma |
| 13 | 0748-01-15 | Ebû Müslim Horasan'ın merkezi Merv'i aldı; son Emevî valisi Nasr b. Se | KRONOLOJI_COK_MS1_1000_ORTADOGU | 5/5 | tartisma |
| 14 | 0751-01-01 | Talas Savaşı: Ziyâd b. Sâlih komutasındaki Abbâsî ordusu Çin ordusunu  | KRONOLOJI_COK_MS1_1000_ORTADOGU | 5/5 | — |
| 15 | 0751-07-01 | Talas Savaşı: Araplar ve Karluklar Çin ordusunu yener | KRONOLOJI_COK_MS1_1000_ASYA | 5/5 | tartisma |
| 16 | 0751-07-01 | Talas Savaşı: Abbâsî-Karluk kuvvetleri Tang ordusunu Talas kıyısında y | KRONOLOJI_COK_MS1_1000_ORTADOGU | 5/5 | tartisma |
| 17 | 1258-01-22 | Hülâgû Bağdat'ı kuşattı | KRONOLOJI_COK_ONCE1281_ORTADOGU | 5/5 | — |
| 18 | 1525-02-24 | Pavia Savaşı — Fransa Kralı'nın esir düşmesi | KRONOLOJI_COK_ITALYA | 5/5 | — |
| 19 | 1702-05-15 | İspanya Veraset Savaşı başladı | KRONOLOJI_ISPANYA | 5/5 | — |
| 20 | 1824-12-09 | Ayacucho Savaşı — Güney Amerika'da İspanyol egemenliğinin fiilen sonu | KRONOLOJI_ISPANYA | 5/5 | — |
| 21 | 1831-10-31 | İbrâhim Paşa'nın Suriye'ye girmesi — Birinci Mısır Meselesi başladı | KRONOLOJI_MISIR | 5/5 | tartisma |
| 22 | 1882-09-13 | Tel el-Kebîr Muharebesi — Urâbî ordusunun dağılması | KRONOLOJI_MISIR | 5/5 | kimdir,magazin,tartisma |
| 23 | 1898-04-25 | İspanyol-Amerikan Savaşı'nın başlaması | KRONOLOJI_ISPANYA | 5/5 | — |
| 24 | 1914-06-28 | Saraybosna suikastı — Avusturya-Macaristan veliahdı Franz Ferdinand öl | KRONOLOJI_COK_1DUNYA_A | 5/5 | — |
| 25 | 1914-07-28 | Avusturya-Macaristan Sırbistan'a savaş ilan etti | KRONOLOJI_COK_1DUNYA_A | 5/5 | — |
| 26 | 1914-07-28 | Sırbistan'a savaş ilanı — I. Dünya Savaşı'nın başlaması | KRONOLOJI_HABSBURG | 5/5 | — |
| 27 | 1914-07-28 | Avusturya-Macaristan'ın Sırbistan'a savaş ilanı | KRONOLOJI_MACARISTAN | 5/5 | — |
| 28 | 1914-08-01 | Almanya Rusya'ya savaş ilan etti | KRONOLOJI_COK_1DUNYA_A | 5/5 | — |
| 29 | 1914-08-03 | Almanya Fransa'ya savaş ilan etti | KRONOLOJI_COK_1DUNYA_A | 5/5 | — |
| 30 | 1914-08-03 | Almanya'nın Fransa'ya savaş ilanı | KRONOLOJI_FRANSA | 5/5 | — |
| 31 | 1914-09-05 | Birinci Marne Muharebesi — Almanların Paris yürüyüşü durduruldu | KRONOLOJI_COK_1DUNYA_A | 5/5 | — |
| 32 | 1914-09-06 | Birinci Marne Muharebesi başladı | KRONOLOJI_COK_FRANSA_C | 5/5 | magazin |
| 33 | 1915-05-23 | Avusturya-Macaristan'a savaş ilanı | KRONOLOJI_COK_ITALYA | 5/5 | — |
| 34 | 1916-02-21 | Verdun Muharebesi başladı | KRONOLOJI_COK_1DUNYA_A | 5/5 | — |
| 35 | 1916-02-21 | Verdun Savaşı'nın başlaması | KRONOLOJI_FRANSA | 5/5 | — |
| 36 | 1916-07-01 | Somme Muharebesi başladı | KRONOLOJI_COK_1DUNYA_A | 5/5 | — |
| 37 | 1917-04-06 | ABD'nin Almanya'ya savaş ilanı | KRONOLOJI_ALMANYA | 5/5 | — |
| 38 | 1939-09-01 | Almanya Polonya'ya saldırdı — İkinci Dünya Savaşı başladı | KRONOLOJI_POLONYA | 5/5 | — |
| 39 | 1939-09-03 | İngiltere ve Fransa, Polonya'nın işgali üzerine Almanya'ya savaş ilan  | KRONOLOJI_COK_1923_1945 | 5/5 | — |
| 40 | 1941-06-22 | Almanya Sovyetler Birliği'ne saldırdı (Barbarossa Harekâtı) | KRONOLOJI_COK_1923_1945 | 5/5 | — |
| 41 | 1941-06-22 | Almanya SSCB'ye saldırdı (Barbarossa Harekâtı) | KRONOLOJI_RUSYA_SSCB | 5/5 | — |
| 42 | 1941-12-07 | Pearl Harbor baskını; ertesi gün ABD Japonya'ya savaş ilan etti | KRONOLOJI_COK_1923_1945 | 5/5 | — |
| 43 | 1942-08-23 | Stalingrad Muharebesi — Alman 6. Ordusu Volga'ya ulaştı, şehir bombala | KRONOLOJI_COK_RUSYA | 5/5 | — |
| 44 | 1945-05-09 | Almanya'nın teslimi Moskova saatiyle 9 Mayıs'ta; SSCB'de Zafer Günü | KRONOLOJI_RUSYA_SSCB | 5/5 | — |
| 45 | 1945-08-14 | Japonya teslim olmayı kabul etti | KRONOLOJI_COK_1923_1945 | 5/5 | — |
| 46 | -0029-01-0 | Roma Misiri'nin basi - Octavian Iskenderiye'yi alir: Roma Mısır'ı alır | OLAYLAR_ARKEOLOJI_D3_MISIR_AFRIKA | 5/4 | — |
| 47 | -0310-01-0 | Selevkos Babil'i yeniden ele geçirdi (Babil Savaşı başlıyor) | KRONOLOJI_IRAN_A2 | 5/4 | — |
| 48 | -0479-09-1 | Termopilai Savaşı: Kserkses geçidi Leonidas'ın birliğinin ardından aşt | KRONOLOJI_IRAN_A1 | 5/4 | — |
| 49 | -0479-09-2 | Salamis Deniz Savaşı: Yunan donanması Pers filosunu yendi | KRONOLOJI_IRAN_A1 | 5/4 | — |
| 50 | -0538-01-0 | Babil'in Kyros'a geçişi: başlar | OLAYLAR_ARKEOLOJI_AFRIKA_IRAN | 5/4 | karsi-anlati |
| 51 | -0611-01-0 | Ninova düştü: Asur'un başkenti Med–Babil ordularınca yıkıldı | KRONOLOJI_IRAN_A1 | 5/4 | — |
| 52 | 0070-01-01 | Titus Kudüs'ü kuşattı; Mâbed ve şehir yandı, Roma yıkımı Yahudi isyanı | KRONOLOJI_COK_MS1_1000_ORTADOGU | 5/4 | — |
| 53 | 0116-01-01 | Traianus Babil, Seleukeia ve Ktesifon'u aldı, Basra Körfezi'ne ulaştı; | KRONOLOJI_COK_MS1_1000_ORTADOGU | 5/4 | — |
| 54 | 0260-01-01 | Edessa Savaşı: I. Şâpûr Roma imparatoru Valerianus'u yenip esir aldı | KRONOLOJI_COK_MS1_1000_ORTADOGU | 5/4 | tartisma |
| 55 | 0324-09-18 | Chrysopolis Savaşı: Konstantin Licinius'u yendi; imparatorluğun tek hâ | KRONOLOJI_COK_MS1_1000_ORTADOGU | 5/4 | — |
| 56 | 0624-03-13 | Bedir Gazvesi: Müslümanlar Mekkeli müşrikleri yendi | KRONOLOJI_COK_MS1_1000_ORTADOGU | 5/4 | — |
| 57 | 0627-01-01 | Ninova Savaşı: Herakleios Sâsânî ana ordusunu kesin yenilgiye uğrattı | KRONOLOJI_COK_MS1_1000_ORTADOGU | 5/4 | — |
| 58 | 0627-01-01 | Ninova Savaşı: Herakleios büyük bir Sâsânî ordusunu yendi | KRONOLOJI_IRAN_A2 | 5/4 | — |
| 59 | 0635-09-01 | Dımaşk Müslümanlar tarafından fethedildi | KRONOLOJI_COK_MS1_1000_ORTADOGU | 5/4 | — |
| 60 | 0636-02-14 | Kâdisiye Savaşı: Müslümanlar Sâsânî ordusunu yendi, Rüstem öldü | KRONOLOJI_COK_MS1_1000_ORTADOGU | 5/4 | — |

## PİLOT SONUCU (13 kart, `data/ekokuma_savas_1214.js`, `window.EKOKUMA_SAVAS_1214`)

Preveze, Racova, Diu, Granada, Bağdat 1258, Tel el-Kebîr, Talas, Guadalete, Kâdisiye, Pavia, Salamis, Verdun, Stalingrad. Hepsi `savas-hikayesi`, `yayin_adayi:false`; 13/13 `olay:` bağı gerçek kronoloji maddesine eşleniyor (gün + ad); `denetle.py` çıkış 0. Yükleyici satırı KASA'ya borç.

**Ölçülen maliyet:** 2 Sonnet ajan, 13 kart, ~301k token (A: 169k/6 kart, B: 132k/7 kart) ⇒ **~23k token/kart**. Kart metni 1,3-2,3 bin karakter (EK-OKUMA.md 900 tavanından uzun; savaş kartı için bilinçli, bkz. soru 2).

**Kaynak sağlığı (dürüst durum):** TDV bu makineden 403 (UA taklidi yapılmadı); 13 kartın hiçbirinde çift teyit yok, yalnız Preveze ve Racova metni okunmuş akademik kaynağa dayanıyor; Diu kartı okunmuş kaynağa dayanmıyor (Vikipedi yönlendirmesi, kaynak sayılmadı). Bu yüzden hepsi gizli. 7 çelişki (Salamis günü, Kâdisiye yılı, Guadalete 19/26 Temmuz, Talas ayı + Preveze 27/28 Eylül, Racova mevcudu, Bağdat başlangıcı) `CELISKI-DEFTERI.md`'ye yazılacak. Atlas düzeltme adayları kartların `ic_not`unda (Verdun Pétain cümlesi, Stalingrad 2 Şubat, Pavia "elçi tetikledi", Bağdat 22 Ocak).

## TOPLU PLAN (Emre onayı olmadan BAŞLATILMAZ)

**Hedef (koordinatör iletisi, Emre):** her savaş maddesine kart; 3 düzey: (1) genel savaş üst kartı + seyir, (2) meydan muharebesi, (3) küçük çatışma/kuşatma/sefer. Üst kart alt kartlara bağlanır.

**Bağ biçimi (şemaya uyumlu):** `zincir:["sv-<alt1>","sv-<alt2>"]` üst kartta (alt kart kimlikleri), alt kartta `zincir:["sv-<ust>"]`; tür `savas-hikayesi` kalır, `bag` yalnız sebep-sonuç kartı şemasında var → savaş kartında kullanılmaz (gerekirse ayrı `sebep-sonuc` kartı: sebep=ilan/kıvılcım, sonuç=antlaşma).

**Tahmini toplam kart:** 3127 tekil kartsız savaş maddesi (başlık sezgisi; ~%10 savaş ilanı/suikast gürültüsü ve aynı savaşın farklı adlarla çift sayımı beklenir ⇒ gerçek benzersiz ≈2500-2800) — **TAHMİN**.
Maliyet: 23k token/kart ölçüldü (zayıf kaynakla); genel savaş üst kartı ~35k (tahmin). ⇒ tamamı ≈ 60-70 milyon token (tahmin); yalnız önem 5-4 (1169 madde) ≈ 27 milyon; yalnız düzey 1 + düzey 2 önem 5-4 (241+347=588) ≈ 14 milyon.

**Dalgalar (her dalga ≈100 kart ≈ 2,3 M token, 10 kart/Sonnet ajan, aynı anda ≤2 ajan):**
| dalga | kapsam | kart | token (tahmin) |
|---|---|---:|---:|
| D1 | genel savaşlar (düzey 1) önem 5-4 + üst kart zincirleri | 133 | ~4,7 M |
| D2 | meydan muharebesi önem 5 | 135 | ~3,1 M |
| D3 | meydan muharebesi önem 4 | 212 | ~4,9 M |
| D4-D5 | çatışma/kuşatma önem 5-4 (Osmanlı + dünya≥3 önce) | 689 | ~15,8 M |
| D6 | düzey 1+2, önem 3 | 265 | ~6,1 M |
| D7+ | çatışma önem 3, sonra önem ≤2 | ~1600 | ~37 M |
Toplam ≈ 30 dalga-turu; tek turda bitmez. Haftalık tavan: dalga başına kullanım ölçülür, günün birikimli tavanı aşılacaksa başlatılmaz (CLAUDE.md token kuralı).

**Kaynak erişimi:** TDV/DergiPark/Iranica/Britannica bulutta çoğu zaman kapalı ve bu MAC'te TDV 403 ⇒ TDV ve DergiPark okuması BİLGİSAYARDA (tarayıcı oturumlu makine) gerekir; bulut yalnız metin sentezi/biçim işinde işe yarar, kaynak okuma bilgisayarda.

**Makine önerisi:** yazım HAVVA (tek yazıcı; mesai dışı Pzt-Cmt 19:00 sonrası ve Pazar tam kaynak) + MAC (koşu yokken ≤3 GB yan iş); KASA yalnız kapı. Bulut: yalnız brif+çıktı biçimi sabitlenip kaynak PDF'leri bilgisayarda indirildikten sonra, `claude/<ad>` dalıyla.

**Emre'ye sorulacaklar:**
1. **Kapsam ve sıra onayı:** D1-D3 (≈480 kart, ≈13 M token) ile mi başlansın, yoksa tüm 3127 mi? Haftalık tavana göre dalga/gün hızı.
2. **Kart uzunluğu:** savaş kartı 1,3-2,3 bin karakter (EK-OKUMA.md tavanı 900). Savaş kartı için tavan yükseltilsin mi, yoksa 900'e mi sıkıştırılsın (taraf/komutan/kayıp bölümleri kısalır)?
3. **Gizli kalma:** TDV okunamadığı sürece kartlar `yayin_adayi:false`; çift teyit için bilgisayar turu (TDV/DergiPark) onayı.
4. **Düşük önem (≤3) küçük çatışmalar** için kart yazılsın mı, yoksa kronolojide madde yeter mi (~1600 kart, ~37 M token).
5. Savaş ilanı/suikast gibi savaş olmayan maddeler (listede gürültü) elensin mi (öneri: evet, ayrı "olay" kartı).
