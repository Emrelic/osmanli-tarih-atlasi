# HARİTA GERİYE — Dalga 6 (1941-1950) + Dalga 7 (1931-1940), HAVVA 15.12.2026

Dal: `harita-geri-d6-d7-1215` (temel `origin/claude/harita-2000-dalga2-54e55e`). Plan: `koordinasyon/HARITA-GERIYE-DAGITIM-1215.md`.

## Yöntem
- Ölçüt: CShapes 2.0 (icr.ethz.ch, CC BY-NC-SA; YALNIZ ÖLÇÜT, geometri kopyalanmadı). Olaylar `arac/harita_olay_eslestir.py` ile çıkarıldı: 1931-1950 = **75 olay**.
- Her olayda el değiştiren alan (önceki kayıt − sonraki kayıt) içindeki atlas yerleşimleri bulundu; atlas sahibi gün−1 / gün+1 ve ±3 yıl içindeki en yakın sahiplik kırılması ölçüldü (betik scratchpad `olc_d67.py`; 5650 yerleşim, 749 satır).
- Karar ölçütü: F8 (Emre, 5 Eki 2026: de jure devir antlaşma gününde) + kronoloji maddesiyle aynı gün. CShapes günü tek başına dayanak sayılmadı.

## Düzeltilen (4 konu, 15 kayıt)
| Konu | Kayıt | Eski | Yeni | Dayanak |
|---|---|---|---|---|
| Birinci Viyana Hakemliği | Léva (Levice) | Çekoslovakya → Slovakya 1939-03-14 | Macaristan 1938-11-02 → 1945-04-04 | Gyebnár 2023 s.144 dn.7 (doi 10.17048/EKKETDIKonf.20.2023.143); dönüş günü komşudan, beyanlı |
| Chaco Barışı | San Ignacio de Zamucos | Paraguay 1923-10-29 (atlasın eski zaman sınırı, olay değil) | Bolivya → Paraguay 1938-10-10 | sınırı çizen hakem kararı (madde 1938-10-10; FRUS 1938 c. V belge 159); Fortín Muñoz kaydıyla aynı kalıp (KASA-1112). CShapes 1938-07-21 der, 81 gün fark beyanlı |
| Craiova Antlaşması | Silistre, Balçık, Hacıoğlupazarcığı, Tutrakan, Küçük Kaynarca | Bulgaristan 1940-09-25 (fiilî) | 1940-09-07 | F8 + iki kronoloji maddesi 1940-09-07 |
| Potsdam | Breslau, Liegnitz, Oppeln, Glatz, Gleiwitz, Elbing, Stettin; Königsberg | Polonya 1945-06-05; Königsberg Almanya → 1945-08-02 (künye aşımı) | almanya-muttefik-isgali 1945-06-05 → 1945-08-02, sonra Polonya / SSCB | F8 + maddeler 1945-08-02; Königsberg'in künye aşımı kalktı |

## Atlas doğru, CShapes günü farklı (dokunulmadı)
Münih bölgeleri 1938-10-01…10 (bölge bölge işgal) · Danzig 1939-09-01 · Fin Karelyası 1940-03-12 · Baltık ilhakı 1940-08 (CShapes 06-02) · Besarabya 1940-06-28 · Karpat-Ukrayna 1945-06-29 antlaşması · Kore 1945-08-26/09-09 · G. Sahalin 1945-09-02 · Tayvan 1945-10-25 · Malaya 1946-04-01 · Keşmir'in katılması 1947-10-26 · Kalat 1948-03-27 · Newfoundland 1949-03-31 (CShapes referandum günü 1948-07-22) · Hollanda Yeni Ginesi 1949-12-27 · Tibet 1951-05-23 (On Yedi Madde; CShapes 1950-10) · Macar-Çek güney Slovakya dönüşü 1945-04-04 (CShapes Paris 1947-02-10).

## Ölçek dışı (atlas çözünürlüğünde değişim yok)
Fransız Batı Afrikası iç sınırları (Yukarı Volta 1932/1947, Mali-Moritanya 1944), Komorlar'ın Madagaskar'dan idarî ayrılışı 1946, Burma'nın Hindistan'dan ayrılışı 1937 (atlas zaten ingiliz-burma), Aden 1937, Sarra üçgeni 1934 (kasıtlı boşluk), Ekvador-Peru 1942 (Andoas zaten Peru), Yeni Gine iç bölgeleri (kasıtlı kabile boşluğu), antik/harabe noktalar (`bit`).

## Yapılmayan / borç
- `denetle`, `paketle`, `surum_damgala` HAVVA'da koşmadı (yazma makinesi kipi) → KASA kapısı.
- Hat (D/E/F) yazımı aşağıdaki "Hatlar" bölümünde; eşiği aşan 180 çift B-HAVVA-1215-5.
- Ters yön taraması yapıldı (aşağıda).

## Hatlar (D/E/F) — kesit 1950-06-15 ve 1938-06-15
Üretici `arac/harita_kesit_hat.py` (harita2000_pilot yönteminin kesit gününe genellemesi; motor dosyası değil).
CShapes ülkesi → atlas künyesi: içindeki yerleşimlerin o günkü sahiplerinin çoğunluğu (≥%60, ≥3 nokta).
CShapes → NE 10m: alan örtüşmesi iki yönde ≥%85. Ölçüt: NE ortak sınırı CShapes'e p95 **≤2 km**, kapsama ≥%90.
f/t: CShapes'te ortak sınırın aynı kaldığı pencere ∩ iki künye ömrü ∩ atlas çoğunluk sahibinin aynı kaldığı pencere;
başka `d_sinirlar*.js` hattıyla örtüşen pencere kırpılır (çift kayıt yok).
- `data/d_sinirlar_1950.js` (`window.D_SINIRLAR_1950`): **21 hat** (Orta/Güney Amerika 6, Lüksemburg-Fransa,
  Afrika sömürge sınırları 13, Burma-Fransız Çinhindi).
- `data/d_sinirlar_1938.js` (`window.D_SINIRLAR_1938`): **2 hat** (Letonya-Litvanya, İngiliz Burması-Fransız Çinhindi).
- Taraf sınaması (`taraf.py`, hattın 40 km çevresindeki yerleşimler hattın doğru yanında mı): 23 hatta yanlış 1 →
  Finlandiya-İsveç (Tornio noktası NE Torne çizgisinin 0,34 km İsveç yanında) **elle atlandı** (Değişmez 8 riski).
  Zeyla "yanlış" sayımı hattın 24,6 km uzağında uç uzantısı; hat geçerli.
- Eşiği aşan **180 çift** (1950: 102, 1938: 78): `denetim/HARITA-GERIYE-D6-D7-ESIK-1215.tsv`. Başlıca neden NE'nin
  bugünkü çizgisi ile CShapes'in kaba geometrisi arasındaki 2-5 km fark (Hindistan-Pakistan p95 3,6 / kapsama %38;
  Kore 3,8; Avusturya-İtalya 2,6). Bunlar kaynaklı tek tek geometri ister.
- **`index.html`e `<script>` satırı EKLENMEDİ:** motor `MOTOR_SINIR_KISIT` hat girdisini index.html'den okur;
  bağlama KASA/koşu kararı (B-HAVVA-1215-5).
- Léva'nın kendi 1945 dönüş günü ve Chaco'da 1932-1935 fiilî Paraguay işgali (`isg:`) okunmadı.

## Ters yön taraması (atlasta 1931-1950 kırılması var, CShapes'te ±60 günde ülke değişmiyor)
Toplam **1938 nokta-kırılma** (betik scratchpad `ters.py`). Sınıflama:
- **Rejim/ad değişimi, aynı toprak** (çoğunluk): Çin Halk Cumhuriyeti 1949 (120), Yugoslavya federal 1945 (112), Hindistan 1947 (90+), İtalya Cumhuriyeti 1946 (79), Endonezya 1949 (74), Romanya Halk 1947 (57), Bulgaristan Halk 1946 (40), Japonya Devleti 1947 (35), Batı/Doğu Almanya 1949, Kore 1948, Filipinler 1935/1946, İrlanda 1937, Newfoundland 1934, prens devletlerinin Hindistan'a katılması 1947-1950. CShapes bunları aynı gwcode sayar; atlas künye değiştirir. **Hata değil.**
- **Savaş dönemi işgal ve kukla rejimler** (1936-1945): İtalyan Doğu Afrikası, Japon işgali (Hollanda Doğu Hint 79, Filipinler, Malaya, Burma, Timor), Alman işgali (Polonya Genel Hükümeti, Ostland, Alman Ukrayna, Bohemya-Moravya, Sırbistan Nedić, Hırvatistan, Salò), İspanya iç savaşı, İngiliz askerî idareleri (Libya, Somali, Eritre). CShapes işgali modellemez; atlas `s:`/`isg:` ayrımını VERI-YAPISI tahrir ölçütüne göre yapmıştır. Bu turda tek tek sınanmadı (**B-HAVVA-1215-4**).
- **Gerçek sınır olayı, CShapes eşiğinin altında** (≤200 km² ya da tek nokta): Leticia 1932-1934 (Milletler Cemiyeti idaresi `__BOSLUK__`), Zaolzie 1938-10, Hatay 1938-1939, Saar 1935, Memel 1939-03, Fortín Muñoz 1938-10-10, Oniki Ada 1947-09, Chandernagore 1950-05. Atlas günleri kaynaklı; dokunulmadı.
- **Tutarlılık düzeltmesi:** San Ignacio de Zamucos, Fortín Muñoz'un hakem kararı günü 1938-10-10'a hizalandı.
