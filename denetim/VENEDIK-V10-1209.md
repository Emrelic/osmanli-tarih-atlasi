# VENEDİK V10 — Osmanlı–Venedik savaşları: mükerrer ve seri ölçümü (9 Aralık 2026)
Dal `venedik-V10-1209` (taban V8). Yalnız ölçüm + öneri; mevcut maddeye DOKUNULMADI. Ölçüm: node+vm, `data/olaylar*.js`, `data/kronoloji*.js`, `data/savaslar*.js`. Ağaç: worktree, denetle/paketle koşmadı.

## Bulgu 0 — mimari
- Osmanlı listesi (`OLAYLAR*`, `kapsam:"ic"`, çevirisi VAR) ile Venedik/komşu listeleri (`KRONOLOJI_VENEDIK` vb., `dis`, çevirisi YOK) aynı olayı paralel perspektifle yazmış: çiftlerin çoğu kasıtlı çift bakış, ama kronolojide aynı gün art arda görünür. Çeviri anahtarı yalnız `OLAYLAR*` için var (`OLAYLAR:1538-09-28:0` biçimi); `KRONOLOJI_*` için ceviri_en_olay anahtarı bulunamadı.
- `SERILER` (savaslar.js) yalnız tek `venedik` serisi (1463–1718, "yedi büyük savaş"); Kıbrıs/Girit/Mora ayrı seri DEĞİL. Maddelerde seri/zincir alanı yok; seri yalnız `SAVASLAR[].seri`.

## Çift tablosu (aynı olay, ±3 gün; kimlik m-…)
| Olay | Kayıtlar (dosya:sıra, kimlik, t) | Çeviri | Öneri (SİLME DEĞİL, Emre kararı) |
|---|---|---|---|
| Gelibolu deniz 1416-05-29 | OLAYLAR_EK:99 m-009315 (ic) · KRONOLOJI_VENEDIK:18 m-009316 · KRONOLOJI_BIZANS:58 m-009317 (üçü dis/ic) | EK:99 VAR; ötekiler yok | OLAYLAR_EK:99 kalsın; ikisi için `kapsam:"dis"` + bolge düşük ya da birleştirme. Çandarlı Hamza/Loredan adları gövdede doğrulanmadı. |
| Preveze 1538-09-28 | OLAYLAR:29 m-011025 · KRON_VENEDIK:46 m-011026 · KRON_ISPANYA:36 m-011027 · KRON_ITALYA_SEHIR:63 m-011028 | OLAYLAR:29 VAR | OLAYLAR:29 kalsın; üç dis kayıt tek "bakış" olarak birleştirilsin (ISPANYA:36 zaten "BİREBİR hizalı" diyor) |
| İnebahtı 1571-10-07 | OLAYLAR:34 m-011541 · KRON_VENEDIK:51 m-011542 · KRON_ISPANYA m-011543 · KRON_RODOS m-011545 | OLAYLAR:34 VAR | aynı: OLAYLAR:34 kalsın, öteki üçü dis |
| 1499 Zonchio | KRON_VENEDIK:35 m-010318 t=08-12 · OLAYLAR_EK5:102 m-010320 t=08-28, gun="12-25 Ağustos" | EK5:102 VAR | ÇİFT + TUTARSIZLIK: EK5:102 t(08-28) kendi gun alanıyla (12-25) uyuşmuyor; 1. çarpışma 08-12, 2. 08-25. Öneri: t'yi 08-12/25 gün kararı için hakem sorusu; ikisi korunur |
| 1499 İnebahtı teslimi | OLAYLAR_EK10:4 m-010319 (08-26) | VAR | çift değil (Zonchio'yla farklı olay) |
| 1500 Modon/Koron | OLAYLAR_EK:51 m-010354 (08-09, gun "Ağustos 1500") · KRON_VENEDIK:36 m-010355 (08-10) | EK:51 VAR | 1 gün farklı çift; KV:36 kaynağı "GÜN DOĞRULANMADI". EK:51 `gun` yalnız ay iken t=08-09: gün uydurma riski |
| Lefkoşa 1570-09-09 | OLAYLAR_EK5:162 m-011518 · KRON_VENEDIK:48 m-011519 | EK5:162 VAR | EK5:162 kalsın; KV:48 TDV günü okunmuş (iyi), dis |
| Magosa/Kıbrıs fethi 1571-08-01 | OLAYLAR:33 m-011536 · KRON_VENEDIK:50 m-011537 | VAR | aynı |
| Kıbrıs antlaşma 1573-03-07 | OLAYLAR_EK5:164 m-011569 (gun "1573") · KRON_VENEDIK:52 m-011570 | VAR | EK5:164 `gun` yalnız yıl iken t günlü; KV:52 günü TDV'den okunmuş: gun alanını KV'den düzelt (Emre kararı) |
| Kandiye kuşatma başı 1648-05-01 | OLAYLAR_EK5:198 m-012500 (gun "1648") · KRON_VENEDIK:64 m-012502 | VAR | İKİSİ DE yalnız yıl kaynaklı olabilir; 05-01 "tarih uydurma" riski (savaslar.js 1648-05-01 depo kaynaklı). Gün teyidi borç |
| Girit fethi 1669-09-06 | OLAYLAR:38 m-012719 · KRON_VENEDIK:67 m-012720 · KRON_RODOS:64 m-012721 | OLAYLAR:38 VAR | OLAYLAR:38 kalsın; ötekiler dis |
| Mora/İnebahtı 1687-07 | OLAYLAR_KI117:7 m-012890 · KRON_COK_VENEDIK:9 m-012889 (01-Tem, yalnız ay) | KI117:7 VAR | ay hassasiyeti `-01`: senkron riski |
| Eğriboz 1688-10-20 | OLAYLAR_EK5:215 m-012923 · KRON_VENEDIK:71 m-012924 | VAR | aynı kalıp |
| Savaş ilanı 1714-12-08 | OLAYLAR_EK5:225 m-013231 · KRON_VENEDIK:76 m-013232 | VAR | aynı kalıp |
| Pasarofça 1718-07-21 | OLAYLAR_EK5:430 m-013278 + 6 dis (m-013279..-85) | VAR (430) | 7 kayıt, çoğu Habsburg/komşu perspektifi; kasıtlı |
**Toplam: 14 çift/küme (üçü İnebahtı/Preveze/Gelibolu, kullanıcının işaretlediği 3'ü tam çift; 3'te 3+ kayıt).**

### SAVASLAR (savaslar.js) içinde gerçek mükerrer (3 çift, SİLME DEĞİL)
- Gelibolu 1416-05-29: "Gelibolu (deniz)" (satır 189) ↔ "Gelibolu deniz savaşı" (415)
- Preveze 1538-09-28: "Preveze (deniz)" (223) ↔ "Preveze" (432)
- İnebahtı 1571-10-07: "İnebahtı (deniz)" (225) ↔ "İnebahtı (Lepanto)" (436)
(Korfu 1537-08-25 ve 1716-08-20 farklı olaylar.) Öneri: her çiftte koordinatı/ayrıntısı eksiksiz olan kalsın, diğeri "kapsam/gizli" işaretiyle bastırılsın.

## Seri tablosu
| Seri | Maddeler (günlü) | Başlangıç | Bitiş | Eksik |
|---|---|---|---|---|
| Kıbrıs 1570-73 | 1569-05-31 Bragadin; 1570-04-26 Piyâle sefer; 07-02 Limasol (2 kayıt); 07-03 Larnaka; 07-25 Lefkoşa kuşatması (savaslar); 09-09 Lefkoşa; 09-17 Girne + Magosa ordugâhı; 1571-05-25 Kutsal Birlik; 08-01 Magosa; 08-17 Bragadin; 10-07 İnebahtı; 1573-03-07 antlaşma | var (1570-04-26) | var (1573-03-07) | Venedik'e ültimatom (Çavuş Kubad, 1570 Mart): kaynak okunmadı |
| Girit 1645-69 | 1645-04 karar; 06-23 Aya Todori; 08-22 Hanya (3 kayıt); 1646-11-13 Resmo; 1648-05-01 Kandiye başı; 1656/57 Çanakkale; 1668-12 Evliya; 1669-09-06 teslim | var | var | 1648→1656 ve 1657→1668 arası boşluk; Fâzıl Ahmed sefer çıkışı 1666-05-15 (YAZILDI); KRON_RODOS:62 "Girit Savaşı'nın başlaması 1645-08-22" aslında Hanya düşüşü (başlangıç kayması) |
| Mora I 1684-99 | Kutsal İttifak 1684-03-05; Ayamavra; Preveze/Vonitsa 09-29; Koron; Navarin; Modon; Anabolu; İnebahtı; Patras; Atina; Eğriboz; Karlofça 1699-01-26 | var | var | Mora'da 1689-92 arası seyrek (Avlonya 1690, Granbosa 1692) |
| Mora II 1714-18 | 1714-12-08 savaş; Tinos; Anabolu; Modon; Koron; Korfu 1716-08-20; Pasarofça 1718-07-21 | var | var | — |
**Seri alanı:** madde düzeyinde yok; `SAVASLAR.seri:"venedik"` tek kova. ÖNERİ: `SERILER`e `kibris-1570`, `girit-1645`, `mora-1684`, `mora-1714` ekle ve SAVASLAR'ın `seri` alanını güncelle (savaslar.js tek elden; Emre kararı).

## Yazılanlar (1)
`data/kronoloji_venedik_savaslar_seri.js` — Fâzıl Ahmed Paşa Girit seferine çıktı, 1666-05-15. Kaynak: TDV «Köprülüzâde Fâzıl Ahmed Paşa» (WebFetch alıntısı, "AJAN OKUDU … Mac teyidi bekliyor"). Devlet kimlikleri `osmanli` (istisna) ve `venedik` doğrulandı.

## Yazılmayanlar
- 1667 kuşatma başı ("1 Zilhicce 1077, 25-26 Mayıs 1667") ve Haziran 1668 yeniden başlama: ay-gün/Jülyen belirsiz, tek kaynak.
- Çavuş Kubad ültimatomu: kaynak aranmadı (süre).
- Kandiye 1648, Modon 1500, 1573 antlaşma gün düzeltmeleri: mevcut madde değişikliği, yasak.

## Mac teyidi
- https://islamansiklopedisi.org.tr/kopruluzade-fazil-ahmed-pasa (15 Mayıs 1666 cümlesi)
- https://islamansiklopedisi.org.tr/girit ve /kandiye (1648 başlangıç günü)
