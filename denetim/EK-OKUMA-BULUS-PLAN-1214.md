# EK OKUMA — BULUŞ / İCAT / KEŞİF: pilot + plan (14 Aralık 2026)

Dal: `claude/ek-okuma-bulus-1214-55abbd` · kartlar: `data/ekokuma_bulus_1214.js` (`window.EKOKUMA_BULUS_1214`, yükleyici satırı KASA borcu).

## Şema eki
Kartlara `bulus:{ne, kim, ne_zaman, nerede, oncelik, etki, yayilma, hassasiyet}` eklendi (öncelik/bağımsız icat/çok merkezlilik beyanı `oncelik`te). Başka alanlar mevcut ek okuma şemasıyla aynı (`tur:"teknik-bilimsel"`, `olay`, `kesinlik`, `kaynak`, `ic_not`, `yayin_adayi`).

## Pilot: 8 kart (10 hedefti; 2'si çakışma yüzünden yazılmadı)
| id | madde günü | bölge/medeniyet | yayin_adayi |
|---|---|---|---|
| bulus-ibnunnefis-1288 | 1288-12-17 | Arap/Memlük (kan dolaşımı) | false |
| bulus-sifir-1292 | 1292-01-01 | Hint → İslâm → Bizans (sıfır, rakam) | false |
| bulus-cezeri-1205 | 1205-01-01 | Anadolu/Artuklu (mekanik) | false |
| bulus-merage-1259 | 1259-01-01 | İran/İlhanlı (Tûsî çifti) | — (çift teyit iddiası) |
| bulus-ulugbey-1437 | 1437-01-01 | Orta Asya/Timurlu (zîc) | — (çift teyit iddiası) |
| bulus-teleskop-1610 | 1610-03-13 | Hollanda/İtalya (teleskop) | false |
| bulus-jantarmantar-1724 | 1724-01-01 | Hindistan | false |
| bulus-cetine-kiril-matbaa-1493 | 1493-01-01 | Balkan/Kiril matbaa | false |

8 bölge. Şüphe: kaynaklar çoğunlukla arama özeti düzeyinde okundu (Springer/Cambridge/PMC erişilemedi); her kartın `ic_not`unda "okunmadı" listesi var. Teleskop kartında 13 Mart günü teyit edilemedi (kaynaklar yalnız Mart 1610 diyor); Merâga ve Uluğ Bey kartlarının "çift teyit" durumu birleştirmeden önce tam ölçülmedi. **Yayına uygun değil: ikinci okuma turu şart** (Kaye/Volwahsen, Zuidervaart, Sırp/Karadağ kaynakları, Hint/Arap birincil literatür).

## Elenen maddeler (başka oturumlarda zaten kart var — aynı maddeye ikinci kart yazılmadı)
Vasco da Gama 1498 (main), Newton/Principia 1687, Jenner 1796, Tanegaşima 1543, kâğıt para/çav 1294, Dias 1488, Röntgen 1895, Pedro Nunes 1537, Kopernik 1543-05-24, Leeuwenhoek 1676, Uluğ Bey Rasathanesi 1420, İstanbul Rasathanesi 1577. Gutenberg 1440 ve Kolomb 1492 koordinatör emriyle alınmadı. Buluş açısından (öncelik/yayılma) bu kartlara ikinci kart yerine mevcut karta ek paragraf önerilir (karar koordinatörde).

## Aday havuzu (ölçüm)
Kronolojide (`olaylar*.js` + `kronoloji*.js`, 383 dosya) anahtar kelime taramasında 148 ham satır (savaş/antlaşma/baskın/yazıt/kuşatma/isyan elenmiş); elle ayıklanmış gerçek bilim-teknoloji-keşif sayısı **tam ölçülmedi, tahmin 35-45**. Kronolojide hiç maddesi olmayan büyük icatlar (yazı, tekerlek, kâğıdın Çin'de icadı, pusula, ateşli silahın kökeni, mikroskop öncesi cam, buhar makinesi, elektrik, Maya sıfırı) için önce kronolojiye madde eklenmeli (ayrı iş; bu oturum kronolojiye dokunmadı).
Kronolojide çapası olup kartsız kalan adaylar (sonraki dalga): Planudes dışında Talas 751 (kâğıdın İslâm dünyasına geçişi), Garcia de Orta 1563 (tıp/ilaç), İbnü'ş-Şâtır güneş saati 1365, Bursa Yıldırım Darüşşifası 1400, Röntgen dışı 19.-20. yy maddeleri (kronoloji_cok_1923_1945 vb. taranmadı).

## Dil/medeniyet dağılımı (pilot)
Hedef kaynak dilleri: Türkçe, İngilizce, Arapça, Farsça, Sanskrit/Hint literatürü, Sırpça. Gerçekte okunan çoğunlukla İngilizce arama özeti; Arapça/Farsça/Çince/Japonca birincil literatür **okunmadı** → ikinci tur işi.

## Makine bölüşümü ve maliyet
- Okuma/yazım: MAC (bu oturum) + 2 Sonnet alt ajan; HAVVA yalnız mesai dışı. Kapı: KASA (dal `claude/ek-okuma-bulus-1214-55abbd`).
- Ölçülen maliyet: alt ajan B (3 kart) ≈ 105 bin token (kendi bildirimi 60-70 bin); alt ajan A (5 kart) ≈ 158 bin (ölçüldü; TDV Cloudflare 403 verdi, hiçbir kartta TDV okunmadı → borç). Kart başı ≈ **33 bin token (alt ajan, ölçüm: 263 bin / 8 kart) + ≈ 3 bin (birleştirme)**; kaynak tam metni okunabilirse ~1,5-2 kat.
- Günlük tavan (Pazartesi %90): hesap haftalık ~%37 civarı; ikinci tur yalnız tavan açıksa.

## Sonraki dalgalar
1. **İkinci okuma turu** (pilot 8 kartın kaynak derinleştirmesi; tek kaynaklıları çift teyide çıkar): ≈ 8 kart × 20 bin = 160 bin token.
2. **İkinci dalga, en çok 15 kart** (`bulus-` öneki; 'Bilimsel buluşlar' oturumunun 14.12 isteği; teknolojinin yayılma/etkisi `tekno-` önekiyle `data/ekokuma_teknoloji.js`'te ayrı oturumda): Mendel, Curie, Darwin, Ali Kuşçu, Schall/Ming takvimi, Talas 751 kâğıt, Garcia de Orta, İbnü'ş-Şâtır; Kopernik/Newton/Leeuwenhoek/Takıyyüddin/Uluğ Bey Rasathanesi maddelerine zaten kart var (yeni kart yerine mevcut karta ek). Başlamadı: pilot raporu ve tavan kararı koordinatör 14 ARALIK-B'de.
3. Kronolojiye eksik büyük icat maddelerini eklemek (ayrı, kronoloji oturumu).

## Borç (BORC-DEFTERI'ne yazılacak; koordinatöre BORÇ: iletildi)
Yükleyici satırı; ikinci okuma turu; teleskop günü 13 Mart 1610 teyitsiz; 6 kart yayin_adayi:false.
