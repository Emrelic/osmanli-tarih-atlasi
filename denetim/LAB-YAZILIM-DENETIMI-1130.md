# LAB yazılım denetimi — 30 Kasım 2026 gecesi

Dal: `worktree-lab-yazilim-denetim-1130` · taban: `origin/main` f3cddadc5 · makine: LAB.
Kapsam: `js/`, `css/`, `index.html`. Motor dosyaları, `data/` ve `dolgu_once1281` satırları değişmedi.
Yöntem: iki salt okuma alt ajan aday çıkardı; düzeltilen her hata önce yeniden üretildi, sonra
doğrulandı (yerel önizleme; saf modüller Node ile, ağa istek atmadan).

## Birleştirecek olana (KASA)
- `index.html` `?v=` damgaları DEĞİŞMEDİ. `sw.js` sürümlü dosyayı sürekli önbellekler: damgalanmadan
  yayınlanırsa ziyaretçi eski kodu görür.

## ① Düzeltilen 20 hata
| Hata | Dosya | Ölçüm (önce → sonra) |
|---|---|---|
| Verinin son gününde şehir işaretleri ve yabancı başkent vurgusu kayboluyordu | app.js | yer 1 → 4863 · başkent 0 → 117 |
| "Olay olay" oynatmada madde kalmayınca sonsuz özyineleme | app.js | RangeError → duruyor, zamanlayıcı yok |
| Göz kırpma sürerken gidilen tarih geri alınıyordu | app.js | eski güne dönüyor → seçilen günde kalıyor |
| Açık uçlu künyelere çok taraflı maddeler inmiyordu | app.js | eksik çift 133 → 16 |
| MÖ tarihleri yanlış yazılıyordu | app.js | "1 Ocak MÖ 3126" → "MÖ 3126" |
| Süzgeçle gizlenen satır vurgulanıyordu | app.js | gizli satır → önceki görünür madde |
| Süzgeç değişince iki satır vurgulu kalıyordu | app.js | 2 → 1 |
| Olay paneli eski maddede takılı kalıyordu | app.js | doğrulandı |
| Alt/Ctrl/Meta + ok tarayıcı kısayolunu engelliyordu | app.js | engelleniyor → engellenmiyor |
| Ek okuma "İlgili" bağlantısı 9 kayıtlık listede arıyordu | app.js | havuz 914; sonra pencere değişiyor |
| Kıvrık tırnaklı arama sonuç vermiyordu | arama.js | Node |
| Gizli sekmede geçen süre "sitede kalma" sayılıyordu | ziyaret.js | sahte saat: 3610 sn → 10 sn |
| Silme isteği 500 verse de "silindi" deyip numarayı siliyordu | ziyaret.js | Node |
| Tanınmayan `?dil` kayıtlı dilin üstüne "tr" yazıyordu | ceviri.js | kayıtlı "en" korunuyor (sonra) |
| 0-99 yılları 1900'lere dönüyordu (bugün çağıran yok) | zaman.js | Node |
| Ülke diliyle açılışta marka ve "Yapım aşamasındadır" Türkçeydi | marka.js | `?ulke=US` |
| Sınır yaslaması tâbi tonunu ve çakışma gidermeyi siliyordu | d_katman.js, app.js | 1923-09-01: renk farkı 4 → 0; yaslanmayan gövde farkı 28 → 0 |
| Giriş penceresinde ok/boşluk arkadaki haritayı yönetiyordu | auth.js | doğrulandı |
| Antlaşma oynatıcısı 4 sn içinde başka maddeye taşınıyordu | antlasma_oynatici.js | doğrulandı |
| Site verisi engelliyken kronoloji hiç kurulmuyordu | marka.js | madde 0 → 5183 · hata 5 → 0 |

Not: yaslanan 60 gövdede çakışma giderme önceden de uygulanmıyordu, şimdi de uygulanmıyor.

## ② Sabah listesi — tercih gereken
1. **Boşluk tuşu, odak bir düğme ya da bağlantıdayken** oynatmayı tetikliyor, düğmeyi engelliyor.
   (a) düğme/bağlantıda karışma · (b) Boşluk her yerde oynat/duraklat kalsın. **Öneri: a.**
2. **Geliştirici notlarında** herkese açık bir yorum 🤖 ya da `**Claude` ile başlarsa "Claude" diye
   görünüyor, gerçek yazar gizleniyor; yorumdaki dış resimler kendiliğinden yükleniyor (kod okuması).
   (a) etiket yalnız depo sahibi/ortağına, gerçek ad hep görünsün; yabancı resim bağlantı olsun ·
   (b) olduğu gibi. **Öneri: a.**
3. **Geliştirici notunun günü** kayıt anından, görünürlük penceresi formun açıldığı günden geliyor.
   **Öneri: ikisi de formun açıldığı (çizimin yapıldığı) gün.**
4. **İstatistikte "Reddet"**: silme isteği başarısız olursa numara yine siliniyor, eski kayıtlar için
   yeniden denenemiyor. **Öneri: toplama hemen dursun, numara silme başarılı olana dek saklansın.**
5. **Marka metni olmayan dillerde** başlık ve "Yapım aşamasındadır" Türkçe (8 dilde metin var; kod
   okuması). **Öneri: İngilizceye düşsün.**

## ③ Düzeltilmeyen adaylar (yeniden ÜRETİLMEDİ; kod okuması ya da alt ajan ölçümü)
- app.js: birleşik listede Osmanlı süzgeci değişince liste yenilenmiyor.
- app.js: isyan tarama önbelleği güne bağlı seçimi anahtara katmıyor (alt ajan: 1595-10-22, 1605-01-21).
- d_katman.js: yama önbelleği anahtarında geometri sürümü yok (parçalar geç inerse eski yama).
- auth.js (giriş yapılandırılmadığı için uykuda): yeni şifrede ad/e-posta kuralı gönderimde
  uygulanmıyor; CAPTCHA açılırsa "yeniden gönder" jetonsuz gidiyor.
- ziyaret.js: kuyruk 12'ye kapanış sırasında ulaşırsa gönderim keepalive olmadan gidiyor.
- app.js `cakismaGider`: bir gövde tümüyle silinirse sonraki turda boş erişim olabilir (işçisiz yol).
- app.js: `boslukGunDegisti` ve tâbi iç sınırı da "son gün hariç" karşılaştırıyor; etkisi ölçülmedi.
- Çok taraflı maddelerde kalan 16 eksik çiftin sebebi incelenmedi.

## ④ Açık gözlem, belge notu
- Konsolda yinelenen `Cannot read properties of undefined (reading 'points')`: değişiklikten önce de
  vardı (C-RIZA-1125). MapLibre `error` olayında kaynaklar `osmanli`, `vassal`, `himaye`. Sebep bulunamadı.
- `CLAUDE.md` MapLibre 4.7.1 diyor, `index.html` 5.24.0 yüklüyor.

## ⑤ Sınanmayan / incelenmeyen
- `sw.js`, `forum/`, satır içi betiklerin tamamı, CSS'in görsel denetimi; gerçek telefon; yayındaki site.
- `app.js` alt ajanca yorumları ayıklanmış kopyadan okundu; geometri, kamera ve devlet seçici yüzeysel.
- Eski sınavlar: ARAMA 34/34, KRONOLOJI-COK 15/15. NEGATIF-YIL 62/63 (kalan satır yeni ve eski
  `gunIdx`'i karşılaştırıyor; `gunIdx` değişmedi). APP-KISI-BASLIK ve ODAK-ZOOM değişmemiş kodda da aynı
  hatayla düşüyor. GUN-SAYACI ve GELISTIRICI sınavları koşturulmadı. `denetle*` koşturulmadı (veri değişmedi).
