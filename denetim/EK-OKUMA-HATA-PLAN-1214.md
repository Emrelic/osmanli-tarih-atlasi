# Ek okuma — "BÜYÜK HATA" kartları: pilot + plan (14 Aralık 2026)

Dal: `claude/ek-okuma-hata-1214-76da2e`. Kartlar: `data/ekokuma_hata_a.js`, `data/ekokuma_hata_b.js` (10 kart). Yükleyici satırı (js/app.js `_EKOKUMA_DOSYA_ADLARI` + index.html `<script>`) KASA borcudur, eklenmedi.

## 1. Ölçüt (kartta beyanlı)
"Hata" hükmü sonradan, sonuca bakarak verilir. Her kartın `hata` alanı: `karar` (kim, neyi, hangi bilgiyle) · `sonuc` · `degerlendirme` (hangi akademik kaynak hata/blunder der) · `karsi_gorus` ("hata değildi / alternatifi yoktu") · `bilgi_ani` (karar anında bilinen ile sonradan bilinen). `kesinlik:"tartismali"`; kişiye/ulusa karalama yok. Başka oturumların alanlarına (`ilgi`, `tartisma`, `donum`) dokunulmadı.

## 2. Pilot: 10 kart, 9 medeniyet
| Kart | Medeniyet | Yayın adayı | Okunan kaynak diliyle |
|---|---|---|---|
| hata-varus-0009 | Roma/Germen | hayır (tek modern kaynak yok) | Lat/Yun birincil |
| hata-crassus-m053 | Roma/Part | hayır | Yun. birincil + Türkçe |
| hata-manuel-1176 | Bizans/Selçuklu | **evet (çift teyit)** | Yun. çeviri + Türkçe |
| hata-harezm-1218 | Harezm/Moğol | **evet** | İng. (Barthold) + Farsça çeviri (Cüveynî) |
| hata-tumu-1449 | Çin Ming | **evet** | Çince (Mingshi) + Japonca (Kawagoe) |
| hata-hideyoshi-1592 | Japonya/Kore | hayır | İng. özet |
| hata-karamustafa-1683 | Osmanlı/Habsburg | hayır | Türkçe (Belleten) |
| hata-napolyon-1812 | Fransa/Rusya | hayır | Fransızca (tek) |
| hata-barbarossa-1941 | Almanya/SSCB | hayır | Almanca (APuZ 1960, aynı sayı) |
| hata-atahualpa-1532 | İnka/İspanya | hayır | İspanyolca + İng. (anlatı var, "hata" adı yok) |

Sonuç: 3 kart yayın adayı (çift teyit), 7'si `yayin_adayi:false`. Neden: alt ajanın WebFetch'i sayfayı özetletir (tam metin değil), PDF'ler ikili geldi, paywall'lar (Cambridge, MUSE, Cairn, Iranica) kapalı. Bu yüzden yayına hazırlık için 7 kartın kaynak okuması **bilgisayarda elle** yapılmalı: Stoye/Murphey (1683), MGFA Bd. 4 + Hillgruber/Müller (1941), Lieven (Kritika 2006)/Tulard (1812), Ogawa/Tani (1592), Pease/Hemming/Restall (1532), Debevoise/Iranica (Crassus), Morgan Antichthon 53 + Almanca modern (Varus). Ayrıntı her kartın `ic_not`unda. Borç defterine yazılacak (ana oturum/MAC).

Kartlarda bulunan tutarsızlıklar: (a) Otrar maddesi "tazminat istedi" der, Barthold elçinin İnalçuk'un teslimini istediğini yazar — madde düzeltmesi hakemli karara gider (çelişki defteri adayı); (b) Teutoburg maddesindeki "Elbe hattını bıraktı" okunan kaynakta doğrulanmadı; (c) Tumu 1449-09-01 günü ayrıca teyitsiz.

## 3. Aday havuzu (ölçüldü: 14.12, bu worktree)
Kronoloji (kronoloji*.js + olaylar*.js) 15 639 madde. Hata literatürünün konuşabileceği türler: savaş 2494 (önem≥4: 990), antlaşma 1180 (523), toprak kaybı 835 (153), son/çöküş 348 (128), isyan 478 (176), işgal 545. Önem≥4 toplam ≈ 1970 madde; bunların ~%10-15'inde akademik "blunder/miscalculation" söylemi olduğu **tahmin** (ölçülmedi) → ≈200-300 gerçek aday. Ölçüm betiği: scratchpad `ara2.py`/`say.py` (repoya konmadı).

Pilotta eşleşen madde bulunamayanlar (kronolojide yok, önce madde gerekir): Pearl Harbor, Hannibal/Zama, Hattin, Kırım Hafif Süvari Hücumu, Gelibolu 1915, Schlieffen Planı, Stalingrad, Pavia, Çaldıran'da atlı hücum, Sicilya Seferi (Atina; kronoloji_atina_dukaligi.js var, kontrol edilecek).

Alt ajanların önerdiği sonraki adaylar: Sicilya Seferi MÖ 415 · Cannae öncesi Roma komutası MÖ 216 · Hattin 1187 · Hafif Süvari Hücumu 1854 · Gelibolu 1915 · Schlieffen/Belçika 1914 · Pearl Harbor 1941 · 6. Ordu Stalingrad 1942 · Zama · IV. Haçlı'nın İstanbul'a yönelmesi 1204 · Malazgirt (Romanos'un orduyu bölmesi) · Çaldıran 1514 · Pavia 1525 · Sarıkamış 1914 · Moğol Bağdat'ı (Mustasım 1258).

Medeniyet/dil dağılımı hedefi (sonraki dalgalar): her devlet için ayrı tarama: Osmanlı (Türkçe, DergiPark/Belleten), Bizans (Yunanca/İng./Rusça Vizantiyski Vremennik), İran/Arap (Farsça-Arapça çeviri + akademik), Çin (Çince, Tayvan/Çin akademik), Japonya/Kore (Japonca/Korece), Rusya (Rusça), Fransa (Fransızca), Almanya/Habsburg (Almanca), İspanya/Latin Amerika (İspanyolca), Roma/Yunan (Latince/Yunanca + İng./Alm.), Hint (İng./Hintçe akademik), Afrika/Amerika yerlileri (İng./İsp.).

## 4. Maliyet ve makine bölüşümü
Ölçülen (alt ajan token): A kolu 216 bin / 5 kart ≈ 43 bin; B kolu 138 bin / 5 kart ≈ 28 bin; ortalama ≈ 35 bin token/kart (yalnız alt ajan; benim koordinasyonum hariç, ~20 bin). 100 kartlık dalga ≈ 3,5 milyon token — haftalık hesap tavanına göre dalga dalga (≤20 kart/gün) yapılmalı. Tahmin: kart başına ~8 araç çağrısı yalnız özet okunduğundan zayıf; tam okuma (bilgisayar, PDF indirerek) kart başına ~60 bin.
Bölüşüm önerisi: **bulut** yalnız ikincil-kaynak sentezi (Wikisource/LacusCurtius/archive.org erişilen), erişim engelli kaynaklar (Cambridge, JSTOR, MUSE, Cairn, DergiPark PDF) **bilgisayar (HAVVA/MAC, boşta)**; kart yazımı Sonnet, hakem kararı/çelişki Opus. Alt ajan en çok 2 eşzamanlı. `WebFetch` özet olduğundan PDF'leri `curl` ile indirip yerelde okumak (`atlas-kaynaklar/hata/`) çift teyidi sağlamlaştırır.

## 5. Sonraki dalgalar
- Dalga 1 (≈10 kart): yukarıdaki 7 `yayin_adayi:false` kartın kaynak okumasını bilgisayarda tamamla → yayına çevir.
- Dalga 2 (≈15): kronolojide maddesi olan yeni adaylar (Cannae, Hattin, Zama, Çaldıran, Sarıkamış, Malazgirt, Bağdat 1258, Pavia…).
- Dalga 3: önce maddesi eksik olaylara kronoloji maddesi (Pearl Harbor, Gelibolu, Hafif Süvari, Stalingrad, Schlieffen), sonra kart.
- Sonra: toprak-kaybı/son maddelerinin önem≥4 listesinden betikli aday tarama (`arac/devlet_onem_adaylar.py` benzeri `hata_adaylar.py`; mekanik iş, modele yaptırılmaz).

## 6. Emre'ye sorulacak kararlar (siyasi hassas)
1. Hassas konular yayın öncesi Emre onayından geçsin mi? Özellikle: Ermeni/Rum/Kürt ilişkili Osmanlı kararları, 1915 Gelibolu/Sarıkamış ("Enver Paşa hatası" söylemi), Atatürk dönemi kararları, Cumhuriyet-sonrası dış politika, Hitler/Barbarossa (Holokost bağı), Hindistan 1857, Çin Kültür Devrimi/Büyük Atılım (güncel siyaset hassasiyeti).
2. Yaşayan bir devletin kurucu kahramanının "hatası" (ör. Atatürk, Mao, Gandi dönemi) kapsam dışı mı, yalnız ≥100 yıl öncesi mi?
3. Kart başlığında "hata" sözcüğü kalsın mı, yoksa "tarihyazımında hata sayılan karar" gibi nötr başlık mı? (Şu an: `kesinlik:"tartismali"`, başlıkta "hata" yok/var tutarlı değilse düzeltilir.)
4. İlk dalga kaynak okuması için bilgisayar (HAVVA/MAC) mesai dışı süre ayrılsın mı (token bedeli ≈ 350 bin)?

## 7. Ölçülmeyenler / borç
Hiçbir kartta TDV okunmadı. Kaynakların çoğu "özet okuma" (WebFetch). Madde günleri ayrıca teyit edilmedi. Yükleyici satırı yok. Bu belge ve kartlar `main`e girmez; dal KASA'ya bildirilir.
