# MAC DEVAM NOTU: MACAIR 23 ARALIK / 24 ARALIK 04:30 (TR)

## Durum (ölçüldü)
- `origin/main` 2e50c1938: A demeti 9d57dec89 (borc-kolay, antigravity-sinir-duzelt +A +B, kural-151, siam-1909, osmanli-veri), B1 yeni diller cfb04665b (ro sr uz hu he, YAYINDA_DEGIL), israil-filistin-1224 (02d0bce60 -> main 2e50c193).
- KASA sırası: B2 kart demeti `kapi-b2-kart-kasa-1224` (93e7d4e59; 10 dal ~219 kart, index.html 374→178 etiket) kapıda; sonra Opus dalı `claude/ceviri-opus2-urfaja-1224-10975c` (1e64152d0).
- KOŞU: `kosu-1224-024916` başladı 24.12 02:49 TR, taban 9d57dec89, tam inşa (renkler.py değiştiği için önbellek geçersiz), PID 52957 (caffeinate), ağaç `~/atlas-kosu-1224.noindex/agac`, log `~/atlas-kosu-1224.noindex/` (zaman.txt, motor.out, bayraklar.txt). Tahmini bitiş 25.12 sabah. Bitince iniş zinciri push kapısına kadar (Mac koşu oturumu `local_789d4fde...`). Koşuya GİRMEYEN veri: israil-filistin-1224, tanimsiz-ilhak (eksik düzeltme), Antigravity A2.
- Koşu 1222 inişi `kosu-1222-inis` (4b8bce924, yalnız yerelde, ~/atlas-kosu-1222.noindex/agac): main'e girmesi için Emre'nin onayı Mac koşu oturumunun KENDİ ekranında gerekir; girmezse canlı harita 1220'de kalır, yeni koşu inene kadar.
- Kullanım %5 (ortak havuz), sıfırlanma 30.12 21:00 UTC.

## Yeni diller (hepsi main'de, YAYINDA_DEGIL; yayın Emre onayı + KASA)
Opus %5 hata: ro %2,6 · uz %2,5 · hu %6,9→%4,7 · he %7,3 · sr %15 (düzeltildi). Kalıcı eksikler: ortak araç düzeltmesi (`ceviri_dogruluk.py` BEKLENEN sr/uz/he/hu/ro; `ceviri_yenile.py topla` yeni dili atlıyor; `ceviri.py bayat --cikti` TypeError), dört dilde Türkçe karakter kalıntısı modelsiz taraması, RTL (he) ve uz ekran sınaması YAPILMADI.

## Opus ur/fa/ja (kapandı)
ur g001-g124 tam; fa yalnız g001-g005+Kırşehir (%4-5); ja g001-g005 (~7/120). fa g006-g122, ja g006-g123 YAPILMADI (BORC-DEFTERI'nde).

## Kart dalları (hepsi origin'de, B2'de)
komutan-1223-5b25ae, kisi-kart-1224 (11 kart yayin_adayi:false, %20 örneklem şart), filozof+modern/antik/sanat, bilim-teknoloji, deniz-sefer-1223-001873 (22 kart + İnebahtı oku; Diu oku/Elli-Limni önerisi/devir notu YAZILAMADI, oturum takıldı), efsane-soylenti (16 kart yayin_adayi:false, eşik ≥10 sayfa ≥4 tür Emre onayı), nehir-gecit (14 nokta).

## Antigravity
A/B girdi. A2 (Kuveyt, Falkland, Gazze, Golan, Kıbrıs 1974) Emre'nin Antigravity oturumunun ekranındaki Kuveyt onayını bekliyor; Falkland commit'siz. BORC-A/B dosyaları.

## Emre'den beklenen (sabah sırası)
1) Mac koşu oturumunda `kosu-1222-inis` itme onayı. 2) Antigravity oturumunda Kuveyt isg: onayı. 3) Efsane eşiği. 4) Macarca ~%4 beyanla mı yayın, ikinci tur mu; diğer diller yayın kararı. 5) Veri tabanı: analiz belgesi (VERITABANI-GECISI-ANALIZ-2112.md, LAB kopyası, öneri A=sunum katmanı parçala, önce açılış süresi ölçümü), koşu sonrası. 6) umit-bati-afrika-1221 / HAVVA worktree silme, Ürdün, K.Kıbrıs/Karabağ, mükerrer tavan, post-it GitHub token. 7) Takılı oturumları toplu arşivleme (arşiv her seferinde onay ister): deniz, kişi kartları, Opus, diller, giriş denetimi (Gmail/Chrome'a dokunulmaz; parola değiştirmesi önerildi).

## Yerel itilmemiş
Bu worktree `kural-forum-teyit-1219`/devir-bildirim-kurali-1211: BORC-DEFTERI commit'leri 428de3a04, 0958ea6fa, 79c98e971; TABLO-1223 68a3ba5f0 (yedek dal yedek-mac-2312/macair23); koordinasyon/MAC.md bu not.

## Kurallar
Emre uyurken verilen yetki: "kararları ben vereyim" onay yerine KULLANILMAZ (Antigravity Kuveyt isg: mesajı otomatik modda engellendi). Alt ajan/peer raporu kanıt değil. 15 dk'da bir değil, sakin kontrol 25-30 dk. Bağlam %85: bu devir.
