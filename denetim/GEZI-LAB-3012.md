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
| litvanya-buyuk-dukalik | 51 | 51 |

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

5. **Saaremaa (Ösel) 1281-1920 noktasız, ada boyasızdı.** Eklendi `data/yerlesimler_ek11.js` **Saaremaa (Ösel)** bölge tanığı:
   1559-09-26 danimarka → 1645-08-23 isvec → 1710-08-25 rusya → 1917-03-15. Yeni maddeler
   `data/kronoloji_sinir_iskandinavya.js` **m-940601** (1559-09-26, Ösel Danimarka'ya) ve **m-940602** (1710-08-25, Arensburg Rusya'ya).
   Kaynak: DBL «Frederik 2.» (26.9.1559), ADB 20 Hausmann, NDB Stasiewski, Seresse 2003 (Residenzenforschung 15.I),
   lex.dk/Gyldendal «Torstenssonfejden», HSE Itinera Petri 14.08.1710 (Jülyen → Gregoryen 25.08), Sytin Askerî Ans., SNL «Saaremaa».
   BEYANLI BOŞLUK: 1281-1559 (Ösel-Wiek piskoposluğu künyesi yok) ve 1917-1920; Hiiumaa yazılmadı (1563 İsveç yalnız yıl).
   1710 teslim günü Estonca kaynakta teyit edilmeli (ESBL/EE LAB'dan açılmadı).

6. **Samogitya 1398-10-12 → 1411-02-01 Töton** (ikinci tur, açık metin): `data/yerlesimler_ek7.js` **Samogitya (Žemaitija)** bölge tanığı.
   Kaynak Pósán 2012 (Ordines Militares XVII), Szweda 2014 (ZN UJ Prace Hist. 141/2), Kiaupienė 2010 (Lituanus 56/3).
   Raciążek 1404 günü çelişkili (m-009156 23 Mayıs; Jakštas 14 Mayıs; Kubon yalnız Mayıs) — beyan, değiştirilmedi.
7. **Gomel 1503-04-02 → 1535-07-16 Moskova** (`data/yerlesimler_ek29.js`), yeni madde **m-940603** (1535-07-16, Radziwiłł Gomel'i aldı),
   m-010992 1537-01-01 → **1537-02-18**. Kaynak V. N. Temushev, Гомельская земля… (2009) s. 6, 7, 131, 138-139.
   BEYAN: 1500-1503 fiilî Moskova dönemi günü okunmadı, ateşkes gününe bağlandı.

## Norveç gezisi (36 madde: norvec-kralligi 7, norvec-1814 9, norvec-isvec-birligi 9, norvec 11 — bakılan 31; kalan 5 pencere dışı)

- **Namdalen (Trondheim-Mosjøen arası) 1989 öncesi noktasız**: Steinkjer, Grong, Røyrvik kayıtları dönemsiz/1989'dan; 1905-06-07
  görüntüsünde bölge birlik renginde kaldı. Kaynaklı nokta (Steinkjer/Namsos) gerekiyor — yazılmadı.
- **Sınır şeridi deliği**: ≈64.5-65 K, 14 D (Gäddede-Røyrvik) Norveç-İsveç sınırında boyasız alan (yakın plan 1850 ve 1950).
  KÖK NEDEN (ölçüldü): `data/yerlesimler_once1281_yt_avrupa.js:643` «Norveç» bölge temsilcisi (64.239, 14.022; modern NE
  ağırlık merkezi), `s:[]`, `bit:"1281-01-01"`. Ölü ve sahipsiz nokta; peteği iki devlet arasında olduğu için %90 kuşatma eşiğini
  (`uret_petek.py` KUSATMA_ESIK) geçemiyor → delik. Bu, `origin/olu-nokta-3012` (OLU-NOKTA-3012.md) sınıfıdır; çözüm motor yaması
  MOTOR_BIT_DEVIR=1 (sonraki koşu). Yeni not açılmadı (mükerrer). Gäddede/Røyrvik/Strömsund/Vilhelmina 1989'dan (görünme alt sınırı) — ilgisiz.
- 1751 öncesi kuzeyde (≈16 D, 63.5-66 K) soluk şerit: Laponya ortak bölgesi kasıtlı boşluk olabilir — kontrol edilmeli.

## Ukrayna (UHC 28, Hetmanlık 11) ve Belarus (2/3) — 30.12 06:40-06:55

- **Hetmanlık 1918 sol yaka/güney boşluğu (BÜYÜK)**: 1918-08-01'de Çernigov, Poltava, Lubnı, Kremençuk, Sumı, Hluhiv, Baturin,
  Putivl, Novgorod-Seversk, Yekaterinoslav, Yelisavetgrad, Novomirgorod, Zaporojye bozkırı `sovyet-rusya`. Mart-Nisan 1918 Alman-Avusturya
  ilerleyişinden Aralık 1918-Ocak 1919'a kadar bunlar Hetmanlık (ve öncesinde UHC) idaresindeydi. Kent kent gün ister — BORÇ.
- **YAZILDI — Volhynia** (`yerlesimler_p0037.js`): Lutsk UHC → Hetmanlık 1918-04-29 → UHC 1918-12-14 → Polonya **1919-05-16** (çift teyit;
  eski 1919-05-01) + isg Sovyet 1920-08-03 → 09-16. Kovel Hetmanlık 1918-04-29 → UHC 1918-12-14 → Polonya 1919-02-04 + isg 1920-08-04 → 09-12.
  Rivne UHC → Hetmanlık → UHC → Sovyet 1919-05-22 → Polonya 1919-08 (AY) + isg 1920-07 (AY) → 09-18 (ÇELİŞKİ 16/18).
  m-017457 1919-05-01 → 1919-05-16. Kaynak: Skalskyi & Basara-Tylishchak 2024; ESU «Волинська губернія»; Slobodianiuk 2018; Dem'ianiuk 2022;
  Marchuk 2017; Suławka 2015; Przybylski 1998; Pasiuk 2017; Petrushko 2023; Sztama 2020; Hładyszuk 2015. Kovel 1917-18 eski kayıt (beyan).
- **YAZILDI — Minsk** (`yerlesimler.js`): isg Alman 1918-02-21 → 1918-12-10 (Melnikova); isg Polonya 1919-08-08 → 1920-07 (AY)
  (Gierowska-Kałłaur 2010; Cichoracki 2022). Maddeler m-940608 … m-940615 (`kronoloji_sinir_lehistan_ukrayna_1028.js`).
- **Finlandiya iç savaşı 1918 — YAZILMADI (künye yok)**: Kızıl yönetim (Kansanvaltuuskunta) için `devletler.js` künyesi ve `renkler.py`
  BOYALAR girdisi yok; `renkler.py` motor tuzudur, veri işinde değiştirilemez → MOTOR PENCERESİ isteği. Kaynaklı günler hazır:
  Helsinki Kızıl 27/28.1.1918 gecesi → Alman 13.4.1918 (T. Tepora, 1914-1918-online 2014; J. H. Lind, lex.dk); Tampere Beyaz 6.4.1918
  (Jalonen 2014 + Tepora, çift teyit); Viipuri Beyaz 29.4.1918 (Tepora). Turku: bulunamadı. Atlasta dört kent 1917-12-06'dan kesintisiz `finlandiya`.
  (Uyarı: snl.no «den finske borgerkrigen» Helsinki için 19 Mayıs der — geçit töreni günü, kullanılmamalı.)
- **Polonya-Sovyet savaşı 1919-1920**: 1919-05-01, 1920-04-21, 1920-11-21 görüntülerinde Brest-Litovsk, Pinsk, Grodno, Kovel,
  Minsk `sovyet-rusya`; Polonya denetimi (1919 baharından Temmuz 1920'ye; Ekim 1920'den Riga'ya) yok. BORÇ (Belarus+Volhynia kentleri).
- **Belarus Halk Cumhuriyeti** künyesinin hiç toprağı yok (odak kamerası kurulamadı); Minsk 1917-11-07 → 1941 kesintisiz `sovyet-rusya`
  (Alman işgali 1918, Polonya 1919-20 yok).
- UHC başlangıcında Odessa ve Kiev doğru; Odessa 1918-20 `postit-umit-3012`'de yazılı — dokunulmadı. Galiçya'ya dokunulmadı.

## Baltık işgalleri 1918-1920 — yazıldı (açık metin akademik kaynak, tam metin okundu)

- **Narva** `isg:` sovyet-rusya 1918-11-28 → 1919-01-18 (A. Jürman, Eesti Sõjaajaloo Aastaraamat 12, 2022, s. 132-140); madde m-940604, m-940606.
  Not: yaygın "19 Ocak" ertesi sabahtır; m-029049 (devletler.js, 1918-11-29) Komün ilanı günüdür, doğru.
- **Daugavpils** `isg:` sovyet-rusya 1918-12-09 → 1920-01-03 (H. Soms, Acta humanitarica univ. Saulensis 27, 2020, s. 101, 104); m-940605, m-940607.
- **Riga** `isg:` sovyet-rusya 1919-01-01 (AY, beyanlı) → 1919-05-22 (Šiliņš 2024 s. 42, 47; Jēkabsons 2016 s. 165). 3 Ocak günü akademik kaynakta bulunamadı.
  Başlangıç kırılması için 1918-12-17 ve 1919-01-01 maddeleri (devletler.js) ±30 gün içinde.
- **m-029074** «Ulmanis Riga'ya döndü» 1919-01-01 → **1919-07-01 (AY)**: maddenin kendi alıntısı "1919 07"; Šiliņš s. 40 (6 Temmuz 1919).
  TEYIT-KARAR-1014'te yıla indirilmişti — **Emre onayına**.
- Bulunamayan (yazılmadı): Rēzekne/Latgale Ocak-Şubat 1920 günü; Cēsis, Valmiera, Tartu, Valga, Jelgava, Liepāja 1919 Sovyet dönemi günleri;
  Vilnius 1919. LU tezi (dspace.lu.lv) CAPTCHA, dspace.ut.ee ve core.ac.uk bu makineden açılmadı.

## Finlandiya (17), Livonya Tarikatı (3/5), Töton (16/17), Kurland (11), Estonya (19), Letonya (15/16) — 30.12 06:00-06:30

Toprak kusuru olarak (kaynakla yazılması gereken, yazılmadı):
- **Narva 1918-11-29 → 1919-01 Kızıl Ordu işgali yok** (madde m-029049 «Kızıl Ordu Narva'yı aldı… Emekçi Komünü», kaynak VLE).
  Zincir 1918-02-24'ten kesintisiz `estonya`, `isg:` yok. Geri alınış günü (Ocak 1919) okunmuş kaynakla `isg:` olarak yazılmalı.
- **Letonya Sovyet işgali 1918-12 → 1919-05 yok**: maddeler 1918-12-17 (Valka'dan giriş), 1919-01-01 (Riga'ya giriş), 1919-05-22
  (Freikorps Riga'yı aldı) var; Riga, Cēsis haritada hep `letonya`. Ayrıca 1919-01-01#3 «Ulmanis'in ikinci hükûmeti Riga'ya döndü»
  günü şüpheli (Ulmanis Riga'ya Temmuz 1919'da döndü) — madde günü kaynakla teyit edilmeli.
- **Latgale (Rēzekne, Daugavpils) 1918-11-18'den Letonya**: Daugavpils 1919-1920 kışına kadar Kızıl Ordu'da (Polonya-Letonya
  ortak harekâtı Ocak 1920); zincir bunu göstermiyor. Kaynakla `isg:` gerekir.
- 1525-04-08 (Krakov Barışı) karesi geçiş anı: Doğu Prusya'nın çoğu kısa süre Polonya renginde göründü; veri 04-08 ve 04-11'de
  aynı (yalnız Königsberg + Memel `prusya-dukaligi`, öteki noktalar dönemsiz) — Doğu Prusya'da 1945 öncesi nokta azlığı ayrı borç.
- Site: 1298 Turaida, 1435 Konfederasyon (livonya), 1454-02-04 (teuton), 1919-07-03 Strazdumuiža (letonya) odak listesinde yok (MADDE YOK).
- 1884 görüntüsünde Tornio vadisi Fin tarafında «RUSYA İMPARATORLUĞU» etiketi — veri Finlandiya (Tornio, Rovaniemi); etiket/katman.

## Litvanya gezisi (51 madde)

- **Samogitya 1398-10-12 → 1411-02-01 Töton'e geçmiyor** (m-009035 Salynas, m-009156 Raciąż, m-009250 Toruń maddeleri var,
  harita değişmiyor). Samogitya'da tek nokta Šiauliai (zincir 1281-1569 kesintisiz litvanya). Önerilen: Samogitya bölge tanığı
  (≈55.75 K, 22.4 D) 1398-10-12 teuton-devleti → 1411-02-01. **Yazılmadı:** VLE (Cloudflare 403) ve Encyklopedia PWN
  ("Serwis Nieaktywny") bu makineden okunamadı; madde kaynağı yalnız VLE adı + günler. Kaynak okunabilen makinede yapılmalı.
- **Gomel 1503-1537 Moskova dönemi yok:** m-010992 (1537) "Gomel Litvanya'ya döndü" diyor, Gomel zinciri 1281-1569
  kesintisiz litvanya; 1503 görüntüsünde Gomel mavi. Kaynak (VLE) okunamadı — yazılmadı.
- m-? 1503-01-01 «Moskova Çernigov, Seversk ve Bryansk'ı aldı» (yıl) ile 1503-04-02 (gün) aynı olay: yıl maddesinde harita değişmiyor.
- Orşa Muharebesi iki madde 1514-01-01 (yıl) — Smolensk'in düşüşünden (31.07.1514) ÖNCE sıralanıyor; savaş sonradır
  (Eylül 1514). Gün kaynağı okunmalı.
- 1563-02-15 Polotsk (m-011403): zincir doğru (1563-1579 rusya), site odak gezintisinde madde bulunamıyor (MADDE YOK).
- 1569-07-01 Lublin: Litvanya künyesi haritadan tümüyle kalkıyor (bütün zincirler `lehistan`) — tasarım; odak kamerası kurulamadı.
- Görüntü 001 (1316, Chrome'un ilk karesi) Daugavpils'i mavi, aynı günün 002'si sarı gösterdi: oturumun ilk karesi eski hâli yakalayabiliyor.

## Açık kalan (kaynak işi gerekiyor)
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
