# KASA raporu — 08.12.2026 23:22 — KASA 8 ARALIK (listede "atlas-28" görünür)

## Yapılan (dal + commit)
- **main'de, geri okundu: `origin/main` = 94371e823.** İki kapı koşusu, ikisinde de denetle 0 ve denetle_yayin 0:
  - 8ee691f6b (21:20-21:54): worktree-borc-koord-1208 + borc-mac-1208, token-kurali-1207, worktree-devir-skill,
    claude/ceviri-ko/uk/vi-1207, claude/ceviri-ku/sq-bs/hy-ka-1208.
  - 94371e823 (21:58-22:32): claude/kaynak-1..6, kaynak-kasa, kaynak-havva. 78 çatışma bloğu mekanik (dalın
    kaynak notu + main'in kimliği; 13 dosyada kimlik 2020 → 2020). `kronoloji_balkan.js`te 3 gerçek çatışma:
    TDV korundu, Treccani ikinci kaynak eklendi (9 Haziran 1923 çift teyit; 25 Ekim 1920 günü Treccani'den).
- 18 dalın 18'i `merge-base --is-ancestor origin/main` 0. GENEL.md (08.12 15:10) KASA görev listesi bitti.

## Yarım (neden, nerede)
- **Roma dalgası 1 kapıdan GEÇMEDİ** (22:40-23:09): denetle 0, denetle_yayin 1 — "yetim veri dosyası 37 / 1343".
  19 roma-R* dalının 37 yeni dosyasını ne index.html ne girdi.py okuyor (GENEL kural 2 index.html'i yasaklıyor).
  Birleşim yerel yedek dalda: `kasa-roma-dalga1-1208`. main'e bir şey girmedi.
  Yollar: (A) dosyaları `arac/denetle_yayin.py` BEKLEYEN kümesine gerekçeyle yazmak; (B) index.html + js/app.js'e
  bağlamak. Öneri: program sonunda tek seferde B. Karar genel koordinatörde / Emre'de.
- **Kapıda (23:17'de başladı):** umit-balkan-duzeltme-1208 @10a461e67 (devletler.js 13 künye maddesi).
  Birleşimde `ceviri.py denetim`: tavan aşılmadı, açık borç 0.
- **Sırada, Emre teyidi bekliyor:** umit-dil-ac-1208 @01326e0b4 (uk, vi, ko, sq, bs, hy, ka, ku seçicide açılır).
  Ölçüm: sekiz dilde eksik 0, bayat 0. Emre'nin sözü yalnız aktarımla geldi.
- Bekletilen (koşu inişine kadar): postit-209, postit-211 ve GENEL'deki öteki dallar.

## Yapılacak
- Balkan kapısı sonucu, geri okuma. Teyit gelirse dil-ac. Roma kararı gelince indirme.

## Emre'den beklenen
- umit-dil-ac-1208: sekiz dilin canlı sitede açılmasına doğrudan teyit.
- Roma dosyaları: A mı B mi (yukarıda).
- Eski worktree'lerin silinmesi istenirse doğrudan onay; D: 79 GB boş, gerekmiyor. Dördünde uzak dalda olmayan
  commit yok; gerçek içerik farkı 1-7 dosya, her biri tek satır.
- Oturum arşivi: KASA'da arşiv aracım yok. Adaylar: "KASA 4 Kasım oturumu", "KASA 16 KASIM OTURUMU", "KASA",
  21:03 ve 21:10'da kesilen iki "KASA 8 ARALIK" oturumu.

## Uyarı
- Yayın denetimi: "çıktı girdiden 9,33 gün geride (eşik 10 gün)" (ölçüm 23:08). Kabaca 9 Aralık öğleden sonra
  eşik aşılır; koşu inişine kadar site dosyası değiştiren push kapıdan geçmez.

## Ölçülemeyen
- Haftalık token yüzdesi (`get_usage` yok). Oturumların hangi makinede olduğu (ListAgents makine yazmıyor).
- EczAsist emeklilik isteği `eczane-rc-b1`e aktarıldı, cevap yok; doğru oturum mu doğrulanamadı.
