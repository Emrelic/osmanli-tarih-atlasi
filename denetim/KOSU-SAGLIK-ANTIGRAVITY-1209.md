# Antigravity'ye yapıştırılacak istem — koşu sağlığı ikinci denetimi (9 Aralık 2026)

Bu belge kendi kendine yeter; tarafsızdır (Claude'un sonucunu İÇERMEZ). Antigravity yalnız OKUR, dosya
değiştirmez, silmez, koşu başlatmaz.

## Emre için adımlar (sade)
1. Antigravity'yi aç. `File → Open Folder…` ile şu klasörü seç: `/Users/emregokmen/atlas-kosu-mac.noindex/agac`
   (koşunun gerçekten çalıştığı kod ağacı). Kısayol: Cmd+O.
2. Sohbet/Agent panelini aç, aşağıdaki "İSTEM" bölümünü baştan sona yapıştır, gönder.
3. Cevabı bir dosyaya kaydettir ya da bana (Claude oturumuna) yapıştır. Ben kendi analizimle kıyaslarım.
4. Ağır komut (tam `denetle`, koşu) çalıştırmasına izin verme; yalnız okuma/`grep`/küçük betik.

## İSTEM
Sen bir kıdemli Python/jeo-uzamsal (shapely, Voronoi) yazılım denetçisisin. Proje: Osmanlı Tarih Atlası —
tarih boyunca devlet sınırlarını gösteren statik harita. Çıktıyı bir "petek/Voronoi motoru" (`arac/uret_petek.py`)
ve "dolgu" aşaması (`arac/dolgu.py`) üretir. Dolgu, her tarih kesitinde (4720 kesit, -11999…2000) devletlerin
gövdeleri arasında kalan boşluğu/ortak talebi parçalara böler. Parça cinsleri: `bosluk`, `koridor`,
`enklav-bag`, `paylasim`. Kabul ölçütü: dolgu × dolgu çakışması 0 ve duvar aşımı 0; aksi hâlde çıkış kodu 6.

**Sorun:** 8–9 Aralık koşusunda dolgu çıkış kodu 6 verdi: "ÇAKIŞMA (dolgu × dolgu): 31 çift / 7915 km²".
Önceki koşu (3–4 Aralık) 6 çakışma vermişti. Koşu çok uzun sürüyor (dolgu ısıtması yaklaşık 110 işçi-saat,
5–8 işçi; duvar saati ~20 saat), takas (swap) 10 GB'ı aştı ve bir kez koşu kesildi.

**Okuyabileceğin dosyalar** (hepsi `agac` kökünden göreli, yoksa mutlak yol):
- `arac/dolgu.py` (2950 satır): özellikle `_cakisma_denetle`, `kesit_dolgu`, `_yol_devlet`, `_devlet_hesap`,
  `_paylas_hucre`, `_paylas`, `_cins`, `_agiz`, `_kesit_dongusu`, ısıtma işçisi eşgüdümü (`--isci`,
  `DOLGU_ISCI_BELLEK_GB`, `DOLGU_BLOK`), önbellek tuzu (`_ONB_TUZ`, `_kaynak_ozeti`).
- `arac/uret_petek.py`, `arac/motor_onbellek.py` (sqlite içerik-adresli önbellek).
- `/Users/emregokmen/atlas-kosu-mac.noindex/dolgu.out` (nihai özet), `dolgu.out.1208-2146`, `zaman.txt`,
  `istatistik.csv`, `takas.log`, `ALARMLAR.txt`, `bayraklar.txt` (ortam bayrakları), `devam_dolgu.sh`.
- `/Users/emregokmen/atlas-kosu-mac.noindex/_dolgu_anlik/_isit/1208-214630-91205/isci_*.out` (işçi
  günlükleri; `[DOLGU ÇAKIŞMA]` satırları burada) ve `.../1208-154608-56151/`.
- `/Users/emregokmen/atlas-kosu-mac.noindex/kosu-1203-120140/_dolgu_anlik/_isit/*/isci_*.out` (önceki koşunun 6 çakışması).
- Veri: `data/devletler.js` (devlet künyeleri; örn. `afgan-durrani`, `kacar`), `data/dolgu.js` (153 MB; bütünüyle
  okuma, yalnız `grep`/başlık).
- Önbellek sqlite (7 GB) açılmasın.

**Ölçülmüş olgular (kendin doğrula):**
1. `[DOLGU ÇAKIŞMA]` satırlarının tamamı (31 adet) aynı: `afgan-durrani paylasim × kacar bosluk 255.3 km²`,
   isci_1_y31.out (dilim 158: kesit 3141–3160, 1810-04-19…1812-08-14) ve isci_3_y31.out (dilim 157: kesit 3121–3140,
   1806-07-01…1810-03-04).
2. Eski koşunun çakışması `tikal-mutul paylasim × yaxchilan paylasim 94.8 km²` (6 adet).
3. Son dolgu geçişinin tamamı diskten okudu (`kesit_disk 4720`), bu yüzden çakışma ayrıntısı nihai günlükte yok.
4. `DOLGU_CAKISMALI_YENIDEN=1` bayrağı `bayraklar.txt`te yok.

**Sorular (her biri için kanıt: dosya:satır ya da komut çıktısı):**
A. Çakışmanın kök nedeni nedir? `afgan-durrani` (paylaşım) ve `kacar` (boşluk) parçaları neden aynı alana
   yazılıyor? Hangi fonksiyon, hangi satır, hangi varsayım bozuluyor? Veri hatası mı (`data/` künye/yerleşim
   penceresi) kod hatası mı? İkisini ayır.
B. `_cakisma_denetle` (eşik ≥1 km² ve 1,5×SADE_TOL içe tampon) doğru mu? Yanlış alarm ya da kaçan çakışma olabilir mi?
C. Önceki (Tikal×Yaxchilan) ve bu (Dürrânî×Kaçar) çakışma ortak bir mekanizmadan mı çıkıyor? Genel bir kapatma
   (ör. paylaşım parçasının sonradan başka cinsle kesişmesi) önerir misin?
D. Performans: ısıtma işçisi yenileme ölçütü (macOS'ta RSS yanıltıcı), dilim boyutu (`DOLGU_BLOK=20`), işçi sayısı,
   önbellek isabeti (`devlet_hesap` / `devlet_bellek` / `devlet_disk`), takas. En yavaş dilimler 1600–1900'lü yıllarda
   (dilim başına 1–1,7 saat). Çıktıyı BİREBİR aynı tutarak (ya da kanıtla daha doğru) en hızlı ve en az RAM'li yol nedir?
E. Önbellek tuzu (`_ONB_TUZ`, `_kaynak_ozeti`, `KURAL_SURUM`, `_DEVLET_ADLAR`, `_TALEP_ADLAR`): hangi işlev
   değişirse tam yeniden inşa gerekir? Çakışmayı düzeltmek için tuzu DEĞİŞTİRMEDEN çözüm var mı (yalnız çakışmalı
   kesitleri yeniden hesaplamak gibi)? Bu çıktıyı bit bit aynı bırakır mı?
F. Başka kusur gör: eksik (delik/sahipsiz), fazla (taşma), yanlış (hayalet devlet, tarih kayması) — kodda ya da
   günlüklerde kanıtla.

**Çıktı biçimi:** her soru için: (1) bulgu, (2) kanıt (yol:satır / komut+çıktı), (3) güven (kesin/olası/tahmin),
(4) önerilen değişiklik (diff), (5) etkisi (çıktı değişir mi? önbellek tuzu değişir mi? süre?).
Ölçemediğini "ölçülmedi" yaz; tahmini tahmin diye işaretle. Dosya değiştirme, silme, koşu başlatma YOK.
