# Açık uçlu hatlar taraması (KASA, 31.12.2026)

Soru: d1923-de-cs-4 gibi, komşu hatları yürürlükteyken kendisi yürürlükte olmayan başka hat var mı, haritada leke yapıyor mu?

**Tarama:** 2.418 hat kaydının 2.004'ü (sınıf C/D/E/F, iki taraflı, geometrili). Taranmayan: sınıf YOK 357, Osmanlı taraflı 51, sol_taraf'ı boş 6.
Koşul: komşu hattın ucu bu hatta 3 km'den yakın, boşluk günlerinde güzergâhın en az yarısı başka hatla örtülmüyor, iki taraf da o günlerde hattın 80 km çevresinde yerleşim tutuyor, hat en az 20 km.

**Sınama:** her aday ham gövdede (koşu 1228) ölçüldü. Leke sayılan alan: boşlukta B'nin, ama en yakın yerleşimi A'nın, B'nin en yakın yerleşimi en az 1,5 kat uzakta, boşluk kapanınca A'ya dönüyor.
Kontrol örneği de-cs-4: 4.125 km², 3.425'i Polonya'dan Çekoslovakya'ya.

**Sonuç:** 189 hat kaydı, 173 ayrı boşluk. Leke ≥2.000 km²: 28 · 500-2.000 km²: 33 · 1-500 km²: 63 · leke yok: 49.
500 km² ve üstü 61 boşluğun 21'i 1912'den önce başlıyor. Liste: ACIK-UCLU-HAT-3112.tsv (büyükten küçüğe).

**Sınırı:** bu bir ADAY listesidir, düzeltme listesi değil. Hattın boşluk günlerinde de geçerli olup olmadığı (antlaşma, komisyon) hiçbirinde kaynaktan okunmadı: "denenmedi".
Ölçü lekenin biçimini tanımaz; doğru bir sınır değişikliği ya da eksik yerleşim noktası da listeye girebilir. Yay biçimi yalnız de-cs-4'te gözle görüldü.
Betikler: ARAC-ACIK-UC-TARA-3112.js (tarama), ARAC-ACIK-UC-SINA-3112.js (ham gövde sınaması; tarama çıktısını ister).
