# LAB raporu — 27.12.2026 03:52 — atlas-17 [ef823b] (gezi-1227, Amerikalar/Karayipler/Grönland) — YALNIZ AÇILMAMIŞ TASLAKLAR
(Düzeltme: önceki iki rapor başlığındaki 03:55 ve 04:15 saatleri yanlıştı; ölçülen saat bu satırdaki.)
Açılanlar (parçalı etiket, Brasília, Güney Ontario, eski adlar → #486) çıkarıldı. Yalnız gezdim; token genel koordinatörde.
Gezilen: 1923-10-29 (ABD doğu) · 1914-01-01 (Küba/Bahamalar/Panama/Grönland) · 1945-09-02 (Kolombiya–Venezuela) · 1991-12-31 (Meksika, Kanada, Yeni İngiltere, Büyük Ovalar, Alaska) · 2000-01-01 (Patagonya) · 1886-01-01 (Río de la Plata, Karayipler). Gezilmeyen: 1900, 1908, 1913, 1919, 1939, 1948, 1960, 1975; Brezilya içi, Kanada batısı, Arjantin kuzeyi/pampa.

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

## NOT-7 (aç: --gun 2000-01-01 --enlem -51.5 --boylam -70 --yaricap 500)
Patagonya 2000: "Beyan G51.5 B69.5" gibi teknik yer tutucu adlar haritada şehir etiketi olarak görünüyor
**Görünen:** 1 Ocak 2000'de Güney Şili/Arjantin'de Punta Arenas, Porvenir, Ushuaia yanında "Beyan G49.5 B72.5", "Beyan G51.5 B69.5", "Beyan G52.5 B74.5", "Beyan G54.5 B67.5" etiketleri.
**Olması gereken:** 1883 sonrası bu yerde yerli topluluk noktası yok; nokta 1883'te bitmeli ya da etiketi gizlenmeli. Teknik ad ("Beyan G..") kullanıcı metni değil. Kaynak gerekmez; görsel.
**Veride:** data/yerlesimler_gamerika.js:150-164 — beyan noktaları 1281-1883 `guney-konu-kanal-halklari`/`pampa-patagonya-halklari`, sonra 1883-2000 `sili-cumhuriyeti`/`arjantin-cumhuriyeti`'ne bağlı (ör. :158, :164); not alanı: "Arjantin–Şili sınırı bu enlemde dağa göre çizili; boylam eşiği (−72) YAKLAŞIK, ölçülmedi" (:152/:157). Tür: veri (ad) + KOD (etiket gizleme).

## NOT-8 (aç: --gun 1886-01-01 --enlem 24.5 --boylam -77 --yaricap 400)
Bahamalar 1886: aynı takımada iki renk — Andros'ta Britanya turuncusu, Nassau/Eleuthera'da Küba'nın İspanya pembesine çok yakın macenta
**Görünen:** 1 Ocak 1886'da Andros "BRİTANYA" turuncu; New Providence (Nassau), Eleuthera ve Andros'un kuzey ucu macenta; hemen yanındaki Küba İspanya pembesi — Bahamalar İspanya'ya aitmiş gibi okunuyor.
**Olması gereken:** tek sahip (Britanya kolonisi, 1783'ten) ve komşu devletle karışmayan renk. Kaynak gerekmez (Nassau kaydı 1718'den Britanya kolonisi).
**Veride:** data/yerlesimler_nokta2.js:78 Nassau `bahama-ingiliz` 1718-1973 (sahip doğru); arac/renkler.py:4690 `bahama-ingiliz` #cc2490 ≈ :2006 `ispanya` #ea0cea; Andros kaydı `ingiltere` (#fc7200, :1989) kullanıyor olabilir (ölçülmedi). Kök neden palet/veri tutarsızlığı: renkler.py motor-tuz dosyası → düzeltme koşu sonrası; "koşu bekliyor" listesinde.

## Bölge dışı gözlem (bilgi)
1991'de "YUNANİSTAN (CUNTA CUMHURİYETİ 1973-06-01 – III. CUMHURİYET 1974-12-08)" ve "MAKEDONYA CUMHURİYETİ (2019-02-12 KUZEY MAKEDONYA)" etiketleri; ikincisinde 1991 haritasında 2019 tarihi geçiyor. (HAVVA bölgesi)

## Ölçülemeyen
Tarayıcı "busy" zaman aşımı ~6 kez. Sıradaki: 1886-01-01, 1939-09-01, 1960-12-31 (Amerikalar). Arjantin–Şili 2000'de bir kez bakıldı; 1886/1960'ta tekrar bakılacak.
