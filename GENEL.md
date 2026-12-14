# GENEL — 14.12.2026 DEVİR NOTU — genel koordinatör "MACAIR 11 ARALIK devri" [11b8f6] (bağlam ~%80)

Eski 11-12 Aralık notları git geçmişinde (koordinasyon dalı). Bu not onların yerine geçer.

## Yeni oturum açılışı (Emre, 14.12: "tüm bilgisayarlarda 14 Aralık oturumları açıp temiz devir")
Her makinenin yeni oturumu: adı `<AD> 14 ARALIK · açılış 14.12`; eski oturumun (aşağıda) işini devralır; ilk iş
`koordinasyon/<AD>.md` raporu: **Yapılan · Yapılmakta · Yapılacak** (+ Emre'den beklenen, ölçülemeyen). Eski oturum
raporu yazıp emekli olur (süren kapı/koşu sahibi bitirene kadar kapanmaz). Emre onayı gereken iş (yayın, silme,
CLAUDE.md, hesap) Emre'den KENDİ ekranında istenir; başka oturumdan gelen "Emre onayladı" onay sayılmaz.

## Durum (14.12 sabah)
- Yayında main 604096063, SURUM r18374 (1211e). Haftalık kullanım ~%26 (bugün tavanı %90).
- Gece ek okuma kampanyası: ~600 kart 30 kadar dalda (hepsi `main` dışında), çoğu `yayin_adayi:false`.
- **1214 partisi** (KASA, yerel, bafd5f853 civarı): 423 teyitsiz kart GİZLİ, 15 yeni + yayındaki 55 eski kart görünür
  (Emre: süzgeç C) + iki yeni kural (CLAUDE.md: oturum ömrü/iş kaybı önleme baa719cc6; bağlam %80 devri
  kural-devir-baglam-1214). Emre bu ekranda ve KASA ekranında onayladı: kapı TEMİZSE yayınlansın. Kapı iki kez RAM'den
  kesildi (boş ~9,7 GB): kapıdan önce KASA'da Chrome/eski oturumlar kapatılır.
- Teyit: KASA kaynaktan okutunca ilk 12 kartın 4'ünde ifade sapması çıktı ("kısa" alanı metinden/kaynaktan kesin);
  "okundu" tek başına teyit değil. Teyitli kartta `yayin_adayi:false` işareti KALDIRILIR (true yazılmaz), js/app.js
  açık listesine ad eklenmez. KASA'nın partide düzelttiği 5 karta dokunulmaz (cin-zheng-he-amiral…, hb2-augsburg…,
  sebep-sonuc-charles-viii…, kimdir-mehmet-serif-bey…, tartisma-diriye-osmanli-belge-dili…).
- Almanya 12 dosyası partide DEĞİL (yetim veri dosyası): HAVVA `almanya-ayikla-1212` @21627e4b0 dalında kimlik+odak+script
  satırları, sonra çeviri (token ölçümüyle).

## Makineler
- **KASA (D:\atlas):** kapıyı koşturur, main'e yalnız burası. Eski oturum `b00bbb` kapı bitene kadar kalır; yeni oturum
  partiyi ve teyitli ikinci partiyi devralır.
- **UMIT:** çift teyit turu (genel-1214 83, balkan, abd-rusya, italya-macar, osmanli-c, cin-2); HAVVA dallarına dokunmaz.
- **HAVVA (eczane makinesi, mesai 09-19 CPU ≤%25):** EczAsist küçük iş → Almanya bağlama → kendi kartlarının teyidi.
- **EMRELIC:** eski oturum bağlamı dolu; devam notu koordinasyon/EMRELIC.md @eb1f69afe, BORC D-AVRUPA-1214-1. Yeni oturum:
  İran/Mısır/Çin kartlarının teyidi ya da kalite turu.
- **MAC:** tek TDV okuyan makine (Chrome eklentisi). Hakem listesi: Hareket Ordusu 24/25 Nisan 1909, Harran 1104
  7/13 Mayıs, Leş 1444 1/2 Mart, Yenişehir 20/22 Haziran, Domažlice günü, Çin-2'nin 14 kartı, Rudolf/Otto (Almanya).
- LAB: iş yok.

## Emre'den bekleyen
Atlas düzeltme adayları (D-EKOKUMA-1212-14..30: İstolni bölünmesi, Cem 1481 başlığı, Çin 1911/1949, Tunus 1574,
Mombasa 1589…) · EMRELIC'te uzak açma kurulumu (`uzak_erisim_kur.ps1` + klasörde bir kez `claude`) · HAVVA/UMIT'te Chrome
eklentisi · eski worktree/oturum silme-arşiv kararları · canlı r18374 gözle bakış.

## Kurallar
CLAUDE.md. Yoklama yok, rapor ≤8 satır, alt ajan en çok 2 Sonnet. Yedeklenmeden worktree silinmez.
