# DEVİR — Yeni motor prototipi, Kafkasya (iniş sonrası iş · 30 Kasım 2026)

Bu belge, yeni motorun küçük bir bölgede kurulup eski haritayla yan yana gösterileceği prototip oturumunun
görev tanımıdır. Yazan: HAVVA "Koşu kodu analizi". Kod YAZILMADI; bu yalnız tanımdır.

## Emre'nin amacı ve kararı (kendi sözleri, 29.11.2026 gece)

1. "amacım haritanın çizilmesinde bir kıtadaki değişikliğin tüm dünyayı etkilememesini sağlamak."
2. "haritanın tarayıcıya yüklenmesinde verilerin hepsini yüklenmemesini sağlamak."
3. "koşu haritada avustralyadaki bir sınır değişikliğini çizerken avrupa asya filan tüm dünyayı yeniden
   çizmesin. değişiklik nerede ise sadece o bölümdeki değişiklik çizilsin."
4. "kartli devleti ile rusya arasındaki bir sınır çizilir iken rusyanın tüm haritasını yeniden hesaplamaya
   gerek yok. sadece o bölümü çizip yeni durumu işlesin ve yoluna devam etsin."
- "her kronoloji maddesinde haritamızın sadece ilgili bölümünü hesaplayarak güncellersek … koşu hesabımız
  kolaylaşabilir ve işlemci ve ram ihtiyacı minimum olabilir."
- Prototip bölgesi sorum (Kafkasya mı, Avustralya mı; önerim Kafkasya): **"ÖNERİNE KABUL VERİYORUM"**.
- Önceki kararlar (27.11): A/B ayrımı kalkar, tek kural; 13 kural taslağı
  `YENI-MOTOR-KURALLARI-TASLAK-1127.md`; envanter `MOTOR-ENVANTER-1127.md` (§4b, §4c Emre'nin cevapları).
  Eski motor etiketi `motor-eski-kosu40-1127` (geri dönüş noktası).

## Neden gerekli (bu koşuda ölçüldü)

- Motor (A): 20,79 sa, özel bellek tepesi 29,7 GB; 965 varlık dönemi için petek katmanının paylaşımsız
  kopyası (4,42 M geometri, 222,7 M köşe) ≈ 15,5 GB.
- Ⓑ dolgu: 28.11 22:53'te başladı, 30.11 00:27'de 195/215 dilim (4–8 işçiyle 25 saati aştı).
- Hesap birimi DEVLET: 29.11 gecesi bir turda yavaş hesapların 73.650 sn'sinin 21.654'ü ingiltere (332 kez,
  her seferi 54 parçasıyla birlikte), 9.548'i fransa, 10.281'i sovyet-rusya, 6.770'i rusya.

## Model (öneri — Emre'ye anlatıldı, itiraz gelmedi; ayrıntı kararı prototipte)

1. **Petek katmanı:** yerleşimin peteği o gün var olan komşu yerleşimlere ve coğrafyaya bağlıdır, sahibe
   değil. Yalnız yerleşim doğunca/ölünce değişir, o zaman da yalnız komşular. Petek sürümlüdür: `[t1, t2)`.
2. **Sahiplik tablosu:** petek → sahip, zaman içinde. Kronoloji maddesi = "şu petekler şu devlete geçti" farkı.
3. **Sınır:** farklı sahipli iki peteğin ortak kenarı. Sahiplik değişince yalnız o peteklerin kenarları
   yeniden sınıflanır; geometri hesaplanmaz.
4. **Yerellik şartı:** her kuralın etki yarıçapı sınırlı olmalı (5 gün çekirdek, ≤20 gün kapanış, deniz için
   ≤10 gün). Değişiklik "kirli bölge"yi işaretler (değişen petekler + yarıçap); yalnız o bölge hesaplanır.
5. **Parçalama:** hesap birimi bağlı kara parçası + petek; suyla ayrılan karalar bağımsız (elle çizgi yok).
   Yapay kesik (Süveyş, Panama, Ural–Kafkas) "dikiş"tir: dikişe komşu petekler karşı yakayı görerek hesaplanır.
6. **Çıktı:** bölge başına seyrek tam görüntü + madde madde fark (tarayıcı yalnız ekrandaki bölge ve zaman
   penceresini indirir).

## Prototipin kapsamı

- **Bölge:** Kafkasya kutusu, öneri 36–51° D · 38–46° K (Karadeniz kıyısından Hazar'a, Kuban'dan Tebriz–Van
  hattına). Kutunun kenarı bir "dikiş" gibi ele alınır (dış komşular okunur, yazılmaz).
- **Dönem:** en az 1500–1830; içinde olmalı: Osmanlı–Safevî el değiştirmeleri (1555, 1590, 1639), Kartli-Kaheti
  ve İmereti, 1783 Georgiyevsk, 1801 Rus ilhakı (Emre'nin örneği), 1813 Gülistan, 1828 Türkmençay, 1829 Edirne.
- **Girdi:** güncel `origin/main` yerleşim ve kronoloji verisi (değiştirilmez). Yeni kod AYRI dizinde
  (ör. `arac/yeni_motor/`); `uret_petek.py`, `renkler.py`, `girdi.py`, `motor_onbellek.py`, `gun.py`, `dolgu.py`
  dosyalarına DOKUNULMAZ (tuz). Prototip çıktısı `data/`ya yazılmaz, yayına girmez.

## Teslim (kabul ölçütleri)

1. **Yan yana resim:** en az 8 tarihte eski harita ↔ yeni harita (aynı kutu, aynı renkler) + fark alanı (km²).
2. **Artımlılık sınavı (iki yönde):** örnek tarihlerde "madde madde ilerleyerek gelinen durum" ile "o tarihte
   sıfırdan hesaplanan durum" BAYT BAYT aynı; kasıtlı bozulmuş bir farkla sınavın kırıldığı gösterilir.
3. **Ölçüm:** madde başına değişen petek sayısı (ortanca, en büyük) · madde başına hesap süresi · bellek
   tepesi · kutunun toplam süresi. Eski motorun aynı kutudaki süresi ölçülebiliyorsa yanına yazılır.
4. **Yerelleştirilemeyen kurallar listesi:** 13 kuraldan hangisi sınırlı yarıçapla yazılamadı, neden.
5. **Duvar ölçümü:** başka devletin toprağına taşma 0 km² (bugünkü Ⓑ'de en büyük 161,3 km²).

## Emre'ye sorulacaklar (prototip başlamadan ya da ilk resimle birlikte)

- Seyreltme (sınır yumuşatma) ortak kenar başına bir kez yapılırsa iki komşu aynı çizgiyi paylaşır (yarık
  olmaz) ama eski haritadan görünüm farkı çıkar: kabul mü?
- Su geçişleri listesi (27.11 kararı: elle liste) Kafkasya için kim yazacak (Kerç, Kura/Aras geçitleri)?
- Kutu kenarındaki devletlerin (Osmanlı, Safevî, Rusya) kutu dışı toprakları prototipte çizilmez: resimde
  kutu dışı gri bırakılacak.

## Nerede, ne zaman

İnişten sonra, yeni temiz oturumda (tasarım Opus; mekanik iş Sonnet alt ajan). HAVVA'da mesai içinde ağır iş
yok; prototip dakikalar ölçeğinde koşmalı (koşmuyorsa yerellik sağlanmamış demektir). Makine seçimi
koordinatörde.

## Bulunamayan / ölçülmeyen

Eski motorun yalnız Kafkasya kutusundaki süresi ölçülmedi. Madde başına değişen petek sayısı ölçülmedi
(beklentim ortanca < 10 [TAHMİN]). Kutunun yerleşim ve madde sayısı ölçülmedi.
