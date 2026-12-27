# LAB raporu — 27.12.2026 03:45 — atlas-17 [ef823b] (gezi-1227, bölge: Amerikalar/Karayipler/Grönland)
GitHub 401 (token): `not_ac.py --kuru` bile "Bad credentials" verdi → notlar AÇILMADI, aşağıda not_ac biçiminde. Genel koordinatör açsın. Yalnız gezdim; veri/main/push yok.
Gezilen: 1923-10-29 (ABD doğu kıyısı) · 1914-01-01 (Küba, Bahamalar, Panama, Grönland) · 1945-09-02 (Kolombiya–Venezuela–Ekvador). Gezilmeyen: 1886, 1900, 1908, 1913, 1919, 1939, 1948, 1960, 1975, 1991, 2000; Kanada, Meksika, Brezilya, Arjantin/Şili, Alaska. Ekran görüntüsü ~14, RAM en az 2,66 GB.

## NOT-1 (aç: --gun 1923-10-29 --enlem 39.5 --boylam -75.5 --yaricap 400)
ABD doğu kıyısı 1923: yerleşim adları kuruluş çağının adıyla duruyor (New Amsterdam, Powhatan başkenti, Fort Duquesne)
**Görünen:** haritada "New Amsterdam (New York)", "Werowocomoco (Powhatan Konfederasyonu Başkenti)", "Fort Duquesne (Pittsburgh)", "Jamestown" etiketleri 1923'te de duruyor.
**Olması gereken:** o günün adı (New York 1664'ten, Powhatan konfederasyonu 1646'da bitti). Kaynak aranmadı, şüphe: etiketin tarihe göre değişip değişmediği ölçülmedi.
**Veride:** data/yerlesimler_amerika.js:917 `ad:"New Amsterdam (New York)"`, :819 `Werowocomoco (Powhatan Konfederasyonu Başkenti)` — tek `ad`, dönem alanı yok; sahip zinciri doğru (…→abd). Kök neden veri (ad dönemi) ya da KOD (etiket dönem seçmiyorsa): ayrılmadı.

## NOT-2 (aç: --gun 1914-01-01 --enlem 66 --boylam -42 --yaricap 900)
Grönland 1914: yalnız batı kıyı şeridi Danimarka'ya boyalı; doğu kıyı ve iç kısım boyasız delik, kuzeyde şerit düz çizgiyle kesiliyor
**Görünen:** Nuuk çevresinde ~60 km genişlikte mor şerit; sağında buz örtüsü ve doğu kıyı boyasız; şerit kenarı düz, petek hücresi biçiminde.
**Olması gereken:** Danimarka Grönland'ın tamamında egemen (Kiel 1814; Ammassalik doğu kıyıda 1894'ten beri Danimarka kolonisi). Kaynak: snl.no "Grønlands nyere historie" (veride kayıtlı); doğu kıyı 1933'e dek Norveç itirazı ayrı konu.
**Veride:** data/yerlesimler_ek12.js:89-93 `kasitli_bosluk:true, bos:"insansiz"` — beyanlı boşluk; Ammassalik (1894) "kutu dışı" (−37°D) diye yazılmamış. Nuuk: data/yerlesimler_ek_atlantik_adalar.js:24-27 danimarka 1728→1923. Doğu kıyı için nokta (Ammassalik/Tasiilaq) eksik = veri; iç buz örtüsü beyanlı boşluk, kabul edilebilir.

## NOT-3 (aç: --gun 1914-01-01 --enlem 9.1 --boylam -79.7 --yaricap 80)
Panama Kanal Bölgesi 1914: gerçekte ~16 km'lik şerit, haritada ~45 km'lik üçgen
**Görünen:** Colón–Panama City arasında Pasifik tarafı belirgin genişleyen turuncu üçgen ("Panama Kanalı Bölgesi").
**Olması gereken:** Bölge kanalın iki yanında 5 mil (≈8 km) şerit, ~80 km uzunluk. Kaynak aranmadı, şüphe (ölçü gözle).
**Veride:** data/yerlesimler_halef_1946.js:141-142 — yalnız iki nokta (Balboa Heights, Cristóbal) `panama-kanali-bolgesi`; petek iki noktadan üçgen üretiyor. Ara noktalar (Gamboa, Gatún, Pedro Miguel, Miraflores) yok = veri.

## NOT-4 (aç: --gun 1945-09-02 --enlem 6.2 --boylam -67.5 --yaricap 150)
Kolombiya–Venezuela Orinoko hattı 1945: iç içe parçalı yamalar, etiket tekrarı (VENEZUELA ×5, KOLOMBİYA ×4)
**Görünen:** Puerto Carreño–Maroa arasında birkaç km'lik zikzaklı yamalar; aynı ülke adı 4-5 kez yan yana, bazı yamalar zıt renkte.
**Olması gereken:** Orinoko–Atabapo hattı boyunca temiz iki parça. Kaynak aranmadı, şüphe.
**Veride:** ölçülmedi (Puerto Carreño/Maroa kayıtları aranmadı). Etiket tekrarı KOD (çok parçalı poligonda parça başına etiket) olabilir.

## Koşu bekliyor
Ölçülemedi: NOT-3/NOT-4'ün origin/main ile karşılaştırması yapılmadı; NOT-1/2 verisi worktree'de (origin/main tabanlı) okundu.
## Ölçülemeyen
Oturum RAM'i yeterli. Tarayıcı sayfası sık "busy" verdi (5 sn zaman aşımı); ilerleme yavaş. 11:00'e dek sürmek yerine buraya kadar raporluyorum; devamı için genel koordinatörden yön istiyorum.
