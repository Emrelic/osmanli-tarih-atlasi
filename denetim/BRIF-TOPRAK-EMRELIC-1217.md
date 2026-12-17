# Brif: toprak değişimi işaretleme ve harita kontrolü — EMRELİC (Emre, 17.12: "Hepsi EMRELİC'te")

## Başlama koşulu
Önce "devletsiz maddeleri bağlama" işi (MacBook, dal `devletsiz-bagla-1217…`) `main`e girmiş olmalı: aynı
`data/olaylar*.js` / `data/kronoloji*.js` dosyalarına yazacaksın. `git fetch` ile ölç; girmediyse dosya yazma,
yalnız betiği ve kaynak sekmelerini hazırla. CLAUDE.md'yi oku, kendi worktree'ne geç. Ortam Windows: `py`.

## İş
1. Bütün kronoloji maddelerine (yaklaşık 20.600) `toprak: true|false`.
   `true`: ① devlet kuruldu ② devlet dönüştü ③ bir devletin bölgesi/şehri/kalesi kazanıldı veya kaybedildi,
   bağımsızlık kazandı ya da ilhak edildi ④ devlet yıkıldı, başka devlete eklendi ya da ele geçirildi.
   Hiçbiri yoksa `false`. Maddenin kendi metninden karar ver (kaynak gerekmez); betik + ucuz model alt ajan
   (en çok 2). Belirsizi uydurma: ayrı listeye yaz. `tur`/`etiket` yalnız ipucu, hüküm değil.
2. `arac/` altına tekrar çalışan denetim: işaretsiz madde sayısı (hedef 0) ve yeni maddede alanın zorunluluğu.
3. Her `toprak:true` madde için: ilgili yerleşim(ler)de ±30 gün içinde sahip kırılması (`s:`/`d:`/`v:`) var mı?
   Betikle ölç (Değişmez 2'nin ters yönü). Yersiz/yerleşimsiz maddeyi ayrı say. Çıktı: uyuşmayan listesi
   (madde, gün, yer, haritadaki sahip), dönem ve yoğunluğa göre gruplu.
4. Uyuşmayanları kaynaktan çöz (CLAUDE.md kaynak kuralı). Kaynak sekmelerini aç, girişleri Emre yapar:
   oturum parola girmez. Okunamayan "okunmadı" diye `BORC-DEFTERI.md`ye; çelişki `CELISKI-DEFTERI.md`ye.
   Harita verisini yalnız kaynakla ve ayrı commit'te değiştir.

## Bilinen örnekler (Roma incelemesi, 17.12; kaynakla doğrula)
Yanya 1318–1430 ve Arta 1281–1449 atlasta yalnız Bizans; Argos 1204–1389 ve Teselya 1311–1390 boş; Mistra kaydı yok.
Ayrıntı: `roma-parcalari-1217` dalındaki defter satırları (B-ROMA-1217-*).

## Teslim
Parça parça commit + kendi dalına push (onayı Emre'den kendi ekranında iste); `main` yalnız KASA kapısı.
Her parça sonunda haftalık kullanımı ölç, CLAUDE.md tavanını aşma. Biten gönderilir, kalan borca yazılır.
