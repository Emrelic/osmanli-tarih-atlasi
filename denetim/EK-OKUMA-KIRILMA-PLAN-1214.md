# EK OKUMA — KIRILMA ANLARI: pilot + plan (MAC, 14.12.2026)

Dal: claude/ek-okuma-kirilma-1214-2149e6 (main'e push yok). Kartlar: `data/ekokuma_kirilma_1214.js` (ad alanı `EKOKUMA_KIRILMA_1214`). Yükleyici satırı KASA borcu (dokunulmadı). Kendi alanım `donum`; `ilgi`/`tartisma` alanlarına dokunulmadı.

## Ölçüt (kartta `donum` alanıyla beyan edilir)
Olay ancak (a) yerleşik tarihyazımı dönemleştirmesinin sınırıysa ya da (b) çok sayıda akademik kaynak "dönüm noktası" diyorsa dönüm noktası yazılır. `donum:{kapatti, acti, donemlestirme, kimin, alternatif, ders_kitabi_mi_tartisma_mi}`. Rivayet ve popüler klişe olgu gibi yazılmaz; sınırın bir SÜREÇ olduğu belirtilir.

## Aday havuzu (ölçüm: node ile data/olaylar*+kronoloji*.js, 20.409 madde)
- Önem 5: 2.279. Önem 5 + kırılma türü (kurulus, son, yikilis, bolunme, reform, anayasa, hanedan, din, bilim, teknoloji, kesif, salgin, bagimsizlik, kurtulus, birlesme, rejim, darbe, fetih, hukuk, toprak-kayip): **807**.
- Bunlardan dünya önemi ≥4: **228** (177'sinde `devlet` alanı boş; devlet bazlı sayım bu yüzden eksik: Almanya 10, Papalık 4, İran 3, İnka 3 …).
- Kart zaten var (elendi): 1453, 1517, Mohaç 1526, 1789, Meiji 1868, 1204, 395 (Roma dalgası).
- Pilot 8 kart bu havuzdan alındı; dil dağılımı: kaynakların çoğu İngilizce; 3 Türkçe (Köksal, Hamidullah çevirisi, Ayrancı); Arapça/Farsça/Çince/Rusça/Japonca birincil literatür **okunmadı** (aşağıda "sonraki dalgalar").

## Pilot (8 kart, 5 medeniyet/bölge)
| kart | bölge | kaynak durumu |
|---|---|---|
| bati-roma-0476 | Roma/Avrupa | 2 okundu (UCL tezi 2023 + Gillett 2007); Ward-Perkins/Heather/Brown okunmadı; 4 Eylül günü iki kaynakta yok |
| hicret-0622 | İslam | 3 okundu (Zein-El-Wakil 2021, Hamidullah, Ayrancı); 24 Eylül HİÇBİR kaynakta doğrudan yok (hesapla türetildi, kartta yazılı) |
| qin-birlesme-m0221 | Çin | Brown 2015 + Goldin 2018 (Goldin 221'e yalnız bağlam) → yayin_adayi:false |
| qing-sonu-1912 | Çin | 2 okundu (Nishigami, Wang 2024); 12 Şubat günü akademik kaynakta teyitsiz |
| gutenberg-1440 | Avrupa/yazı | tek tam okunan (Rangel-Alabert 2022) → false; 1440 yer tutucu |
| kolomb-1492 | Atlantik/Amerika | Hamon tam; Stern yalnız özet → false |
| kiev-1240 | Rus/Moğol | Halperin 2025 tam, Seleznev 2024 özet+giriş (çift teyit cömert); 6 Aralık günü okunamadı |
| otrar-1219 | Moğol/Orta Asya | Köksal 2021 tam; Mahendrarajah özet → false; atlas "Otrar'ı aldı" 1219 ama kervan olayı 1218, kuşatma 1219'da beş ay |

Çift teyit alanı bulunmayanlar (Roma, Hicret, Qing, Kiev) `yayin_adayi` taşımaz; Qin, Gutenberg, Kolomb, Otrar `false`. Metin uzunluğu 99-128 kelime (hedef 120-170; Otrar/Gutenberg kısa).

## Bulgular (borç)
- Atlas maddeleri düzeltme adayı: Otrar (1218/1219 ayrımı); Gutenberg 1440 yıl yer tutucu; Hicret günü 24 Eylül (hesap); Qing 12 Şubat; Kiev 6 Aralık; Roma 4 Eylül. Hiçbirine dokunulmadı; kartlar sınırlarını `ic_not`ta söylüyor.
- Okunamayan: Johns, Crosby, Maiorov (SEER 94/4), Iranica, Ward-Perkins, Heather, Goffart, Lewis, Loewe, Pines, Shamsi, Marom; TDV hiç açılmadı.

## Maliyet
Alt ajan tokenı kart başına ≈ 21 bin (A: 175 bin/4, B: 165 bin/4; 62-67 araç çağrısı, 9-11 dk). Yazım+birleştirme+plan benim tarafım ≈ 40 bin. Toplam pilot ≈ 380 bin token / 8 kart ≈ 47 bin kart başı (kayıpsız verim: 8 kartın 4'ü zayıf kaynaklı).

## Makine bölüşümü (öneri)
- **MAC**: planlama, birleştirme, pilot. Alt ajan en çok 2; ağır süreç yok.
- **HAVVA (tek yazıcı)**: mesai dışı (Pzt-Cmt 19:00 sonrası, Pazar) kart yazımı; kaynak okuma gerektiren işler burada (bulutta TDV/DergiPark/Iranica kapalı).
- **Bulut**: yalnız kaynağı açık (archive.org, açık erişim) kartlar; `claude/<ad>` dalı brife yazılır.
- **KASA**: yükleyici satırı + push kapısı.

## Sonraki dalgalar
1. **Dalga 2 (≈10 kart)**: havuzda kalan iyi tanımlı dönemleştirme sınırları: 395 Roma bölünmesi, 800 Karolenj taç, 1054 Şizma, 1258 Bağdat, 1368 Ming, 1644 Qing fetih, 1840 Afyon Savaşı, 1857-58 Hint İsyanı/Raj, 1914, 1945-47 (Hindistan/Pakistan), 1991. Her biri okunmuş ≥2 kaynak şartıyla; okunmayanlar elenir.
2. **Dalga 3 — çok dilli literatür**: Çin (Qian Mu/Fan Wenlan dönemleştirmesi, Çince), Japonya (Naitō Konan "Tang-Song dönüşümü", Japonca), Arapça (İslam tarihi evreleri), Farsça (Şii/Safevi dönemi), Rusça (Kievan→Moskova), Almanca (Epochenschwelle, Koselleck "Sattelzeit" 1750-1850), Fransızca (Annales, Braudel uzun süre). Bu dillerde okuma Sonnet alt ajanla verimsiz kalabilir; HAVVA'da kaynak PDF'i indirip okuma.
3. **Dalga 4**: devlet bazlı doğuş/ölüm/ardıl maddeleri (`devlet` alanı dolu 51 aday); `devlet` boş 177 maddeye devlet atama borcu önce.
4. Kart eşiği: tek kaynaklı kart yayına girmez; her dalga sonunda `yayin_adayi:false` oranı ölçülür (pilotta 4/8). Oran >%50 ise dalga önce kaynak erişimine (HAVVA PDF) bağlanır.
