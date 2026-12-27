# LAB raporu — 27.12.2026 03:55 — atlas-17 [ef823b] (gezi-1227, Amerikalar/Karayipler/Grönland) — GÜNCEL
Token 401: notlar AÇILMADI; aşağıdakiler not_ac biçiminde, genel koordinatör açar. Yalnız gezdim.
Gezilen: 1923-10-29 (ABD doğu) · 1914-01-01 (Küba/Bahamalar/Panama/Grönland) · 1945-09-02 (Kolombiya–Venezuela) · 1991-12-31 (Meksika, Kanada-Quebec/Ontario, Yeni İngiltere, Büyük Ovalar, Alaska Panhandle). · 2000-01-01 (Patagonya, Şili–Arjantin). Gezilmeyen: 1886, 1900, 1908, 1913, 1919, 1939, 1948, 1960, 1975; Brezilya içi (yalnız Brasília araması), Kanada batısı, Arjantin kuzeyi/pampa. RAM ≥2,66 GB.

## NOT-1 (GÜNCEL; aç: --gun 1991-12-31 --enlem 40 --boylam -95 --yaricap 2500)
Amerika'da yerleşim adları kuruluş/yerli çağının adıyla bütün çağlarda duruyor (1991'de bile Tenochtitlan, Bytown, Fort Duquesne…)
**Görünen:** 31 Aralık 1991'de haritada: "Tenochtitlan (Mexico City)", "Veracruz (Villa Rica de la Vera Cruz)", "Antequera (Oaxaca)", "Bytown (Ottawa)", "York (Toronto)", "Montreal (Ville-Marie)", "Fort Frontenac (Kingston)", "Fort Duquesne (Pittsburgh)", "New Amsterdam (New York)", "Novoarkhangelsk (Sitka)", "Fort Fetterman (Powder Irmağı)", "Pawnee köyleri (Loup Irmağı)", "Quivira (Wiçita…)", "Madawaska (Maliseet)"; 1923'te de New Amsterdam/Werowocomoco/Fort Duquesne/Jamestown. Okunan yerlerin çoğu 1991'de ayrı bir şehir olarak yok (Fort Fetterman, Pawnee köyü…) ya da adı değişmiş.
**Olması gereken:** etiket o günün adı (Mexico City, Ottawa, Toronto, New York, Sitka…); var olmayan yer (terk edilmiş kale/köy) o gün etiketlenmemeli (hayalet etiket). Kaynak aranmadı, şüphe: etiketin tarihle değişip değişmediği koda bakılarak doğrulanmadı.
**Veride:** data/yerlesimler_amerika.js:917 `ad:"New Amsterdam (New York)"`, :819 `Werowocomoco (Powhatan…)` — tek `ad`, dönem alanı yok, sahip zinciri 2000'e uzatılmış. Kök neden veri (ad dönemi/`adlar`) ya da KOD (etiket dönem seçmiyor): ayrılmadı. Sistematik, tek not.

## NOT-2 (aç: --gun 1914-01-01 --enlem 66 --boylam -42 --yaricap 900)
Grönland 1914: yalnız batı kıyı şeridi Danimarka'ya boyalı; doğu kıyı ve iç kısım boyasız
**Görünen:** Nuuk çevresinde ~60 km'lik mor şerit, kenarı düz; doğu kıyı ve buz örtüsü boyasız.
**Olması gereken:** Danimarka egemen (Kiel 1814; Ammassalik 1894'ten beri Danimarka kolonisi). Kaynak: snl.no "Grønlands nyere historie" (veride kayıtlı). Doğu kıyı 1933'e dek Norveç itirazı ayrı.
**Veride:** data/yerlesimler_ek12.js:89-93 `kasitli_bosluk:true, bos:"insansiz"` (beyanlı boşluk; Ammassalik "kutu dışı −37°D"). Nuuk: yerlesimler_ek_atlantik_adalar.js:24-27 danimarka 1728→1923. Doğu kıyıda nokta eksik = veri; iç buz boşluğu kabul.

## NOT-3 (aç: --gun 1914-01-01 --enlem 9.1 --boylam -79.7 --yaricap 80)
Panama Kanal Bölgesi 1914: gerçek ~16 km'lik şerit, haritada ~45 km'lik üçgen
**Görünen:** Colón–Panama City arası Pasifik tarafı genişleyen turuncu üçgen.
**Olması gereken:** kanalın iki yanında 5 mil (≈8 km) şerit. Kaynak aranmadı, şüphe (ölçü gözle).
**Veride:** data/yerlesimler_halef_1946.js:141-142 yalnız iki nokta (Balboa Heights, Cristóbal) `panama-kanali-bolgesi`; ara noktalar eksik = veri.

## NOT-4 (GÜNCEL; KOD: aç: --gun 1991-12-31 --enlem 55 --boylam -130 --yaricap 600)
KOD: çok parçalı poligonda parça başına etiket — aynı ülke adı 4-10 kez yan yana (Alaska Panhandle, Orinoko hattı)
**Görünen:** 1991 Alaska Panhandle'da "AMERİKA BİRLEŞİK DEVLETLERİ" ~10, "KANADA DOMİNYONU" ~7 kez (adalar ve fiyortlar); 1945 Puerto Carreño–Maroa'da VENEZUELA ×5, KOLOMBİYA ×4; Kolombiya–Venezuela hattında zıt renkli parçalı yamalar.
**Olması gereken:** ülke başına bir (ya da büyük parça başına bir) etiket. Kaynak gerekmez (görsel). Ayrıca 1991'de "KANADA DOMİNYONU": Kanada 1982'den beri "Kanada"; ad dönem-duyarsız, şüphe.
**Veride:** ölçülmedi (etiket kodu js/app.js; veri değil). Renk yamaları Puerto Carreño/Maroa kayıtlarına bakılmadı.

## NOT-5 (aç: --gun 1991-12-31 --enlem -15.8 --boylam -47.9 --yaricap 200)
Brezilya başkenti Brasília (1960) haritada yok
**Görünen:** 31 Aralık 1991'de "Bu günde haritada bu adda yer yok" (5792 yer içinde, "Brasília" ve "Brasilia" 0 eşleşme).
**Olması gereken:** Brasília 21 Nisan 1960'tan beri başkent. Kaynak aranmadı (kuruluş günü güvenilir kaynakla doğrulanmalı).
**Veride:** data/yerlesimler*.js içinde `Brasília` yok (grep); data/kronoloji_sinir_halef_1923_2000.js:38'de yalnız "1998 Brasilia" antlaşması geçiyor. Rio de Janeiro (yerlesimler_amerika.js:639) ve São Paulo (:646) var. Eksik yerleşim = veri (Değişmez 1 kapsamı dışı: nokta yok).

## NOT-6 (şüphe; aç: --gun 1991-12-31 --enlem 45 --boylam -80 --yaricap 250)
Güney Ontario 1991: Kanada iki tonda boyalı (kuzey koyu turkuaz, Huronia/Georgian Bay çevresi açık yeşil)
**Görünen:** Sainte-Marie-au-pays-des-Hurons–Ossossané çevresi kuzeydeki Kanada renginden farklı açık yeşil.
**Olması gereken:** tek devlet, tek renk. Kaynak gerekmez; şüphe (kaynaklı/dolgu ayrımı olabilir, harita üstündeki "boşluklar dolguyla tamamlanır" notuna bakılmadı).
**Veride:** ölçülmedi.

## NOT-7 (aç: --gun 2000-01-01 --enlem -51.5 --boylam -70 --yaricap 500)
Patagonya 2000: "Beyan G51.5 B69.5", "Beyan G52.5 B74.5", "Beyan G54.5 B67.5" gibi teknik yer tutucu adlar haritada şehir etiketi olarak görünüyor
**Görünen:** 1 Ocak 2000'de Güney Şili/Arjantin'de Punta Arenas, Porvenir, Ushuaia yanında "Beyan G49.5 B72.5", "Beyan G51.5 B69.5", "Beyan G52.5 B74.5", "Beyan G54.5 B67.5" etiketleri; ayrıca "ŞİLİ CUMHURİYETİ" ~9, "ARJANTİN CUMHURİYETİ" ~4 kez tekrarlanıyor (NOT-4 KOD ile aynı kök).
**Olması gereken:** 1883 sonrası bu yerde yerli topluluk noktası yok; nokta ya 1883'te biter ya da kullanıcıya görünen etiketi boş/ülke alanı olarak gizlenir. Teknik ad ("Beyan G..") kullanıcı metni değil. Kaynak gerekmez; görsel.
**Veride:** data/yerlesimler_gamerika.js:150-164 — beyan noktaları 1281-1883 `guney-konu-kanal-halklari`/`pampa-patagonya-halklari`, sonra 1883-2000 `sili-cumhuriyeti`/`arjantin-cumhuriyeti`'ne bağlanmış (ör. :158 `Beyan G51.5 B69.5`, :164 `Beyan G54.5 B67.5`); not alanında "Arjantin–Şili sınırı bu enlemde dağa göre çizili; boylam eşiği (−72) YAKLAŞIK, ölçülmedi" (:152/:157) — veri kendi sınır ölçümünü beyan ediyor. Tür: veri (ad) + KOD (etiket gizleme).

## Bölge dışı gözlem (HAVVA/EMRELIC için; not AÇMA önerisi değil, bilgi)
1991'de Balkanlar/Doğu Akdeniz etiketleri: "YUNANİSTAN (CUNTA CUMHURİYETİ 1973-06-01 – III. CUMHURİYET 1974-12-08)", "MAKEDONYA CUMHURİYETİ (2019-02-12 KUZEY MAKEDONYA)" — sonraki tarihler etikette; üstelik 1991 Eritre "fiilî" işgal göstergesi lejandı. Yunanistan etiketi 1991 için "III. Cumhuriyet" olmalı.

## Koşu bekliyor
Hiçbiri doğrulanmadı: NOT-3/4/5/6 origin/main karşılaştırması yalnız NOT-5 için yapıldı (eksik), NOT-1/2/3 verisi worktree'de (origin/main tabanlı) okundu.
## Ölçülemeyen
Tarayıcı "busy" zaman aşımı ~5 kez. 11:00'e dek sürüyor; sıradaki: 2000-01-01, 1886-01-01, 1939-09-01, 1960-12-31.
