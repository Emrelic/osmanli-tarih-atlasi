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
- Hat (D/E/F) yazımı aşağıdaki "Hatlar" bölümünde; eşiği aşan 102 çift B-HAVVA-1215-5.
- Ters yön taraması yapıldı (aşağıda).

## Hatlar (D/E/F) — kesit 1950-06-15 ve 1938-06-15
Üretici `arac/harita_kesit_hat.py` (harita2000_pilot yönteminin kesit gününe genellemesi; motor dosyası değil).
CShapes ülkesi → atlas künyesi: içindeki yerleşimlerin o günkü sahiplerinin çoğunluğu (≥%60, ≥3 nokta).
CShapes → NE 10m: alan örtüşmesi iki yönde ≥%85. Ölçüt: NE ortak sınırı CShapes'e p95 **≤2 km**, kapsama ≥%90.
f/t: CShapes'te ortak sınırın aynı kaldığı pencere ∩ iki künye ömrü ∩ atlas çoğunluk sahibinin aynı kaldığı pencere;
başka `d_sinirlar*.js` hattıyla örtüşen pencere kırpılır (çift kayıt yok).
- **İnce ölçüt turu (MACAIR emri):** resmî Avusturya (BEV) / İtalya (ISTAT) sınırı bile CShapes'e p95 2,24 km
  (1950 ve 2000'de aynı) — yani 2 km'yi aşan sapmanın çoğu sınır değişimi değil, CShapes'in kendi çözünürlüğü.
  CShapes'le 2 km'de geçmeyen çift şu üçünü birden sağlarsa yazıldı (`--ince`): (a) NE çizgisi CShapes'e p95 ≤5 km,
  kapsama ≥%90 (aynı sınır); (b) kesitteki CShapes sınırı 2000 CShapes sınırlarına p95 ≤2 km (bugüne değişmemiş,
  bugünkü çizgi vekil olabilir); (c) NE çizgisi geoBoundaries gbOpen ADM0 (88 ülke indirildi; ulusal ajans/OSM)
  ortak sınırına p95 **≤2 km**, kapsama ≥%90. geoBoundaries yalnız ÖLÇÜTTÜR (lisansları karışık: ODbL 27,
  kamu malı 17, CC BY 26, CC BY-SA 7…); yazılan geometri hep NE'dir (kamu malı).
- **geoBoundaries GEOMETRİ turu (MACAIR kararı 15.12):** NE 10m'in kaba kaldığı çiftlerde hat geoBoundaries gbOpen
  ADM0 sınırından alındı — yalnız paylaşım şartı/ticari kısıt TAŞIMAYAN ülke verisi (kamu malı, CC0, PDDL, CC BY 2.5/3.0/
  3.0 IGO/4.0; lisans API künyesinden ülke ülke okundu; ODbL 27 ve CC BY-SA 7 ülke KULLANILMADI). X ülkesinin sınırının
  NE ortak sınırına ve Y ülkesine ~5 km yakın kesimi alınır. **Bağımsız sınama:** hat → Y ülkesinin AYRI kurumca
  sayısallaştırılmış sınırı p95 ≤2 km, kapsama ≥%90; ayrıca CShapes'e p95 ≤5 km ve kesitten 2000'e değişmemiş.
  Kayıtta `lisans` alanı + `geometri_kaynagi`nda kaynak ve atıf; dosya başında LİSANS/ATIF notu
  (Runfola vd. 2020, PLoS ONE 15(4): e0231866).
- `data/d_sinirlar_1950.js`: **89 kayıt / 64 çift** (CShapes 2 km 22 · ince ölçüt NE 26 · geoBoundaries geometri 16).
- `data/d_sinirlar_1938.js`: **23 kayıt / 15 çift** (CShapes 2 km 2 · ince ölçüt NE 10 · geoBoundaries 3);
  1950 hattıyla örtüşen pencereler kırpıldı (çift kayıt yok).
- **Tornio elle düzeltildi:** NE Torne çizgisi Tornio'yu 0,34 km İsveç yanında bırakıyordu. Tornio-Haparanda kesimine
  geoBoundaries FIN sınırının Tornio'ya en yakın 3 noktası ara köşe olarak eklendi (`YAMA`, kayıt notunda "ELLE YAMA").
  Sonra Tornio Finlandiya yanında, çizgiye ~0,1 km.
- Taraf sınaması (hattın 40 km çevresi, uç dışı): yakın (<1 km) yanlış yok; Rezve 0,03 km doğru (Bulgar) yanda.
  Kalan 3 "yanlış" (Newry 22 km, Hulst 19 km, Nzerekore 33 km) kıvrımlı hatta yerel yön sınamasının yanılgısı.
- Eşiği hâlâ aşan **102 çift** (1950: 60, 1938: 42) `denetim/HARITA-GERIYE-D6-D7-ESIK-1215.tsv`, `ince_durum`:
  57 geoBoundaries hattı bağımsız sınamayı geçmedi (iki ulusal sayısallaştırma >2 km ayrışıyor: Güney Amerika nehir
  sınırları, Libya, Kamerun…) · 19 iki ülkenin lisansı da uygun değil (ODbL/SA) · 22 sınır kesitten bugüne değişmiş
  (Hindistan-Pakistan, Kore, İsrail komşuları) · 4 ince veri yok / ortak sınır yok.
  Antlaşma tahdit metinleri bu turda okunmadı.
- **Kısmi hat turu** (`harita_kesit_hat.py --kismi`, 15.12): eşiği aşan çiftlerde NE hattı 500 m'de bir örneklendi;
  bir nokta CShapes kesit sınırına ≤5 km **ve** iki ülkenin geoBoundaries sınırına ≤eşik ise geçer; ≥10 km ardışık
  geçen kesimler ayrı kayıt (`<id>-kN`, notta "KISMI HAT") olarak yazıldı, kalan kesimler borçta.
  Sonuç: **567 parça, ~22.100 km** (1950: 486, 1938: 81); 102 satırın 57'si kendi kesitinde parçalı, 18'i öteki
  kesitin parçalarıyla örtülü, **27'si parçasız** (TSV'de yeni sütunlar `kismi_parca`, `kismi_km`, `kismi_pay`).
  Eski 112 kayıt aynen korundu (kimlik ve içerik farkı 0; Kamerun-Fransa çiftinin kimlik çakışması giderildi).
  Taraf sınamasında yanlış veren **12 parça çıkarıldı**: 1938 Türkiye-Suriye Hatay kesimi (k5-k9 + Kobani k3;
  geoBoundaries bugünkü sınırı çiziyor, 1938'de Hatay Fransız mandasında), Moyale (Kenya-Habeşistan 1938/1950),
  Çanad (Macaristan-Romanya), Leticia, Moloundou. Bütünlük (16 dosya, 1550 hat): tekrar 0, ters/sıfır dönem 0.
- **`index.html`e `<script>` satırı EKLENMEDİ:** motor `MOTOR_SINIR_KISIT` hat girdisini index.html'den okur;
  bağlama KASA/koşu kararı (B-HAVVA-1215-5).
- Léva'nın kendi 1945 dönüş günü ve Chaco'da 1932-1935 fiilî Paraguay işgali (`isg:`) okunmadı.

## Ters yön taraması (atlasta 1931-1950 kırılması var, CShapes'te ±60 günde ülke değişmiyor)
Toplam **1938 nokta-kırılma** (betik scratchpad `ters.py`). Sınıflama:
- **Rejim/ad değişimi, aynı toprak** (çoğunluk): Çin Halk Cumhuriyeti 1949 (120), Yugoslavya federal 1945 (112), Hindistan 1947 (90+), İtalya Cumhuriyeti 1946 (79), Endonezya 1949 (74), Romanya Halk 1947 (57), Bulgaristan Halk 1946 (40), Japonya Devleti 1947 (35), Batı/Doğu Almanya 1949, Kore 1948, Filipinler 1935/1946, İrlanda 1937, Newfoundland 1934, prens devletlerinin Hindistan'a katılması 1947-1950. CShapes bunları aynı gwcode sayar; atlas künye değiştirir. **Hata değil.**
- **Savaş dönemi işgal ve kukla rejimler** (1936-1945): İtalyan Doğu Afrikası, Japon işgali (Hollanda Doğu Hint 79, Filipinler, Malaya, Burma, Timor), Alman işgali (Polonya Genel Hükümeti, Ostland, Alman Ukrayna, Bohemya-Moravya, Sırbistan Nedić, Hırvatistan, Salò), İspanya iç savaşı, İngiliz askerî idareleri (Libya, Somali, Eritre). CShapes işgali modellemez; atlas `s:`/`isg:` ayrımını VERI-YAPISI tahrir ölçütüne göre yapmıştır. Bu turda tek tek sınanmadı (**B-HAVVA-1215-4**).
- **Gerçek sınır olayı, CShapes eşiğinin altında** (≤200 km² ya da tek nokta): Leticia 1932-1934 (Milletler Cemiyeti idaresi `__BOSLUK__`), Zaolzie 1938-10, Hatay 1938-1939, Saar 1935, Memel 1939-03, Fortín Muñoz 1938-10-10, Oniki Ada 1947-09, Chandernagore 1950-05. Atlas günleri kaynaklı; dokunulmadı.
- **Tutarlılık düzeltmesi:** San Ignacio de Zamucos, Fortín Muñoz'un hakem kararı günü 1938-10-10'a hizalandı.

## Dalga 8 (1921-1930) — 15.12
Ön adım: 1923-10-29 yapay uçlu 96 D hattının `t`'si uzatıldı (cf3b1b28c, `denetim/HARITA-UC-1923-UZATMA-1215.tsv`).
Aynı yöntem (`--ince` 226 ülkelik yerel geoBoundaries, `--gbgeo --kismi`) iki kesitte koşturuldu:
- **1926-06-15: yeni kayıt 0** (108 çift "mevcut hat var": uzatılmış 1923 hatları ve 1938/1950 hatları dönemi kapsıyor;
  88 çiftte NE ülkesi CShapes ülkesini temsil etmiyor, 62'de atlas eşleşmesi yok). Boş dosya yazılmadı.
- **1922-06-15: 5 kayıt üretildi, 2'si kaldı** → `data/d_sinirlar_1922.js`: Portekiz Mozambik–İngiliz Güney Rodezya
  1900-01-29..1923-10-01 (geoBoundaries ZWE geometrisi; ardılı d1923-guney-rodezya-mozambik ile zincir tutarlı).
  **Elle çıkarılan 3 kayıt** (dosya yeniden üretilirse yine çıkarılmalı):
  `d1922-yunanistan-tbmm-turkiye-1/-2` (1920-04-23..1922-10-14: Doğu Trakya 1920-07..1922-10 Yunan idaresinde,
  Meriç hattı TBMM-Yunanistan fiilî sınırı değildi) · `d1922-tbmm-turkiye-irak-krallig` (1921-08-23..1923-07-24,
  araç D/E yazdı: hukukî sınır 1926 Ankara Antlaşması'yla, Musul meselesi; 1922-23 Revandiz). Borç: B-HAVVA-1215-7.
- Taraf sınaması (kalan 2 hat): yanlış 0. Bütünlük (17 dosya, 1552 hat): tekrar 0, ters/sıfır dönem 0.
- LAB betiği `hat_1923_uc.js` (48bd1f62d) bu ağaçta: 1923-10-29'da biten 286 hat (266 iki taraf sürer), 155 çiftin
  48'inin ardılı var, **107 çift ardılsız** (çoğu C/D-YOK/fiili sınıfı; B-HAVVA-1215-6).
