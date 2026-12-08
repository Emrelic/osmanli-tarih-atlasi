# KASA raporu — 08.12.2026 21:58 — KASA 8 ARALIK (listede "atlas-28" görünür)

## Yapılan (dal + commit)
- **main'de, geri okundu: `origin/main` = 8ee691f6b** (kapı 21:20-21:54; denetle 0 / 908 sn, denetle_yayin 0 / 827 sn).
  İçinde (hepsi `merge-base --is-ancestor` 0): worktree-borc-koord-1208, worktree-borc-mac-1208,
  token-kurali-1207, worktree-devir-skill, claude/ceviri-ko-1207, -uk-1207, -vi-1207, -ku-1208,
  -sq-bs-1208, -hy-ka-1208. Tek çatışma üretilmiş `data/ceviri_dizin.js`; üreteçle yeniden hesaplandı.
- Kaynak dalları birleştirildi (dal `worktree-kasa-birlesim-1208`, uç 15e8897e0): claude/kaynak-1, -2, -3,
  -4, -5, -6, -kasa, -havva; sekizi de HEAD'in atası.
  - 78 veri çatışma bloğu mekanik: main kayda `kimlik` eklemiş, dal aynı satırda kaynak notu yazmış →
    dalın metni + main'in kimliği. Değişen 13 data dosyasında kimlik sayısı 2020 → 2020, `node --check` temiz.
  - 3 gerçek içerik çatışması `data/kronoloji_balkan.js`: main'in TDV notu korundu, daldaki Treccani ikinci
    kaynak olarak eklendi (İvaylo 1277 · 9 Haziran 1923 darbesi, ic_not "çift teyit" · Kral Aleksandros
    25 Ekim 1920, gün Treccani'den).
  - `BORC-DEFTERI.md`: aynı anahtarlı satırlarda dalın yeni sürümü (B-KAYNAK-1202-2a/2b/2c/2d, B-K5-OKUNMADI);
    kaynak-6'da main tarafı. `denetim/KAYNAKCA-1202/*`: main'deki sürüm dalın eski commit'iyle birebir
    aynıydı, dalın ucu alındı.
- Önceki KASA oturumlarının yarım bıraktığı `kasa-birlesim-1208` worktree'si onarıldı.

## Yarım (neden, nerede)
- Kaynak birleşimi kapıda: 21:58'de başladı. Sonuç sonraki raporda.
- Bekletilen (koşu inişine kadar): postit-211 (4492b8e9a), postit-209 (a987f9ef2) — yerlesimler*.js'e
  yazıyorlar; postit-203/204/205 aynı sınıftan (BORC-DEFTERI A-KASA-1204-4: denetle_yayin YAYIN BAYAT).
- KASA'da commit'siz eski worktree'ler (incelenmedi): agent-a8edfbd3 [ceviri-de-1118] 41 dosya,
  agent-aa3bafa6 [ceviri-zh-1118] 49, agent-ae02b597 46, kasa-17-kasim-654cf1 [kapi36] 21; stash 3.
  BORC-DEFTERI C-KASA-1204-6 bunları "satır sonu farkı + 6-7 dosya" diye anıyor.
- Ana checkout D:\atlas [main] bayat; commit'siz oturumlar/defter.json + metallica-dinlenme-tablosu.md.

## Yapılacak
- Kapı sonucu, geri okuma. roma-R*-1208 dalları geldikçe kapı sırasına.
- Eski worktree'lerin içeriğini incelemek; D: 79 GB boş, silme şimdi gerekmiyor.

## Emre'den beklenen
- Eski worktree'lerin silinmesi istenirse doğrudan onay (söz genel koordinatör üzerinden aktarıldı).
- EczAsist oturumlarının emekliliği: istek `eczane-rc-b1` oturumuna aktarıldı; doğru oturum mu doğrulanamadı.

## Ölçülemeyen
- Haftalık token yüzdesi (`get_usage` yok; MACAIR 21:20 ölçümü %61). Oturum listesi `ListAgents` ile.
- Disk G/Ç yüzdesi (sayaç boş döndü).
