# GEZİ LAB 30.12.2026 — İsveç, Danimarka, Polonya-Litvanya

Makine LAB · dal `gezi-lab-3012` (taban `origin/gezi-kuzey2-3012` c5c95d8ce) · canlı site koşu 1228.
Araç: `node arac/gezi_goruntu.mjs <baş> <bitiş> <adet> <klasör> --devlet <kimlik>` (origin/gezi-iran2-3012).
Her resme tam boy tek tek bakıldı; bakılan anahtarlar `~/.atlas-gezi-madde-<devlet>.bakilan.txt` (LAB).
Yakın plan teyidi için ayrıca canlı sitede gün + merkez + zoom çekimi yapıldı (Gotland 1650/1679, Bornholm 1658).

## Sayım

| Devlet | Madde (1281-1923) | Bakılan |
|---|---|---|
| isvec-birlik-oncesi | 24 | 24 |
| isvec | 50 | 50 |
| danimarka | 61 | 61 |

## Düzeltilen (bu dalda, kaynaklı)

1. **Jämtland ve Härjedalen 1281-1645 İsveç'e emiliyordu.** Tek nokta Östersund 1786'dan başlıyor (hayalet temizliği),
   iki il 1645'e kadar noktasızdı. Görüntü: 1319-1523 bütün İsveç maddeleri, 1570-12-13 Stettin (Jämtland yeşil).
   Eklendi `data/yerlesimler_ek7.js`: **Frösön (Jämtland)** ve **Sveg (Härjedalen)** — norvec-kralligi → 1536-10-30
   danimarka → 1645-08-23 isvec. Kaynak SNL «Jämtland», «Härjedalen», «Frösön», «Brömsebro»; lex.dk «Jämtland».
   Kırılma günleri m-010986 (30.10.1536) ve m-012459 (23.08.1645) maddelerinin kendi kaynaklarından.
   Beyan: İsveç işgalleri 1563-1570 ve 1611-1613 yalnız yıl olarak bilindiği için yazılmadı.
2. **Åland 1809 sonrası boyasız.** 1989 öncesi nokta yoktu; 1810-1907 görüntülerinde adalar boş.
   Eklendi **Åland Adaları (Fasta Åland)** bölge tanığı — isvec-birlik-oncesi → 1523-06-06 isvec → 1809-09-17
   finlandiya-buyuk-dukaligi → 1917-12-06 finlandiya. Kaynak lex.dk «Åland», «Freden i Fredrikshamn» (J. H. Lind), SNL «Åland».
3. **Riga, Pärnu, Cēsis İsveç'e Jülyen günüyle (1621-09-15) geçiyordu**, madde m-012202/m-012203 Gregoryen 25 Eylül;
   harita maddeden 10 gün önce değişiyordu. Üç kayıt 1621-09-25'e çekildi (zincirin geri kalanı Gregoryen).
4. **Kamera:** m-038688 Bogesund (1520-01-19) ve m-038689 Balundsäs (1520-03-19) `yer_id:"Stokholm"` idi.
   Borås ve Västerås'a bağlandı (BEYANLI YAKLAŞIKLIK, `ic_not_yer`).

## Açık kalan (kaynak işi gerekiyor)

- **Saaremaa/Hiiumaa (Ösel) 1281-1920 noktasız** — ada bütün dönemde boyasız. Zincir: Ösel-Wiek piskoposluğu
  (künyesi yok) → Danimarka (1559/60-1645) → İsveç (1645-1710/21) → Rusya (1721-1917). Kuressaare kaydı 1920'den başlıyor.
- **Pärnu 1617'de İsveç'e geçti** (ek11 yorumunda yazılı, kaynakta beyansız); Riga gününe yaklaşık bağlı.
- m-038689 başlığındaki «Dalarna» kaynakta yok (başlık çeviri anahtarı, değiştirilmedi).
- m-010719 (1521 Dalarna ayaklanması) kamerası bütün Avrupa'yı gösteriyor (`kapsam_genis`).
- 1714-09-19 «Osmanlı topraklarını terk etti» maddesine site odak gezintisinde ulaşılamıyor (araç: MADDE YOK).

## Danimarka gezisi (61 madde)

Toprak tarafında yeni kesin kusur bulunmadı; Jämtland bulgusu 1527, 1536, 1570 görüntülerinde de görünüyor (düzeltildi).
- **Site/kamera:** odak gezintisinde (`--devlet danimarka`) şu maddeler `yer_id` taşıdığı hâlde kamera kıta/küre ölçeğine açılıyor:
  m-038787 Lutter 1626-08-27 (z2.0), m-033880 Lübeck 1629-01-01 (z2.0), m-038820 Taastrup 1658-02-28 (z2.1),
  m-038823 Sund 1658-11-08 (z2.1), m-038826 Rigsdag 1660-09-20 (z2.1). m-039071 Düppel ve m-039072 Alsen
  (`yer_id:"Sønderborg"`) kamerası Zelanda'ya (11.1, 55.6) gidiyor. Veri değil, sitenin odak kamerası.
- Danimarka Altın Kıyısı (Keta 1784, 1850) ve Christiansborg: Danimarka kaleleri haritada görünmüyor (küçük ölçek; nokta var mı bakılmadı).

## NOT AÇILACAK (LAB'da GitHub token 401 — `not_ac.py` bir kez denendi, açılmadı)

1. **Mecklenburg ve Yeni Pomeranya 1806-1871 "ALMANYA" boyanıyor** · gün 1831-05-28 · merkez 53.8 K, 12.6 D · yarıçap 120 km.
   `almanya` künyesinin adı "Kutsal Roma 962-1806" ama 1945'e kadar açık. 1831'de Rostock, Schwerin, Neubrandenburg,
   Prenzlau, Stralsund, Greifswald, Wolgast `almanya`; komşu Anklam/Pasewalk/Ueckermünde `prusya`.
   Olmalı: Mecklenburg-Schwerin, Mecklenburg-Strelitz (künye var, f 1815-06-17), Prusya (Uckermark; 1815'ten Yeni Pomeranya).
   Neubrandenburg ve Prenzlau 1281-1945 tek parça `almanya`. Bölge LAB dışı (Almanya) — çözüm Almanya gezisine.
   Metin: LAB scratchpad `not_almanya.txt` (aynı içerik bu madde).
2. **Saaremaa/Hiiumaa (Ösel) 1281-1920 boyasız** · gün 1700-01-01 · merkez 58.4 K, 22.6 D · yarıçap 90 km.
   LAB çözüyor (aşağıda "Ösel"); çözülemezse not açılmalı.

## Düşen şüpheler (yakın planla teyit)

- Gotland 1361-1645 Danimarka leylakı, 1645 sonrası İsveç yeşili (küçük ölçekte ayırt edilemiyordu).
- Bornholm 10.12.1658 Danimarka. Trondheim 1658 İsveç dönemi veride var (cf23ac0b6, 29.12) — koşu 1228'den sonra.
