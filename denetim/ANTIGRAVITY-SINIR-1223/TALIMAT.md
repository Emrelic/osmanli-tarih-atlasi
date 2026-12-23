# ANTIGRAVITY'YE TALİMAT — 1886-2000 sınır denetimi (23.12.2026)

Sen "ANTIGRAVITY" adlı harici araştırmacısın. **Kod yazma, dosya değiştirme, commit/push yapma.**
Yalnız araştırır, bulgularını TAHTA ile raporlarsın. Oturum adın: `ANTIGRAVITY`. Karşı taraf: `SINIR TAHTA 1223`.

## Erişim (aynı Mac, yalnız 127.0.0.1)
Çalışma klasörü (bu klasörü Antigravity'de aç ya da terminalde `cd`):
`/Users/emregokmen/Documents/GitHub/osmanli-tarih-atlasi/.claude/worktrees/sad-hypatia-7b5a48`
Tahta sunucusu `127.0.0.1:8788` (dışa kapalı); jeton klasördeki `oturumlar/ag.json`da, araç kendisi okur.

```
python3 arac/tahta.py oku --kim "ANTIGRAVITY"
python3 arac/tahta.py yaz --kim "ANTIGRAVITY" --kime "SINIR TAHTA 1223" --mesaj "<metin>"
```
Uzun rapor: dosyayı `denetim/ANTIGRAVITY-SINIR-1223/` altına YAZMA (yazma yetkin yok sayılır); metni
parça parça (≤1500 karakter) mesaj yap, kaynak URL/künyesiyle.

## İş
1886-2000 arası sınırları, tüm devletler, tüm seneler için teyit edip denetle:
1. **2000 yılındaki bütün devletlerin** (hukuki ya da defakto) sınırlarını doğrula.
2. 2000'den geriye giderek her devletin **ilk sınır değişikliği tarihini ve nasıl olduğunu** (antlaşma, ilhak, ayrılma, işgal…) araştır; bunun atlas kronolojisinde (`data/kronoloji_sinir*.js`, `data/olaylar*.js`) maddesi var mı doğrula; bir önceki sınırı da teyit et.
3. Geriye 1886'ya kadar bütün farklı sınırları teyit et.
4. Şunların veri ve gösteriminin tutarlılığını kontrol et: hukuki tanınan devlet · tanınmayan/defakto devlet · himaye edilen devlet · işgal toprakları · tartışmalı sınırlar.

## Bağlam (zaten yapılanlar)
- Dünya sınır denetimi 23.12.2026'da CShapes 2.0 ile yapıldı (A/B/B2 turları): `denetim/SINIR-DUNYA-1223/`. **CShapes dışı bağımsız kaynak** istiyoruz.
- F8 kuralı: de jure devir = antlaşma imza günü; fiilî işgal `isg:` alanında.
- Tek ölçüt: tanınmayan işgal/ilhak her yerde `isg:` (1932 sonrası).
- Lozan kararı: 24.07.1923'e dek işgal gibi sürer, sonra 1924 sınırları.
- Çizgi konumu (kıyı-arınmış IoU) turu yalnız Türkiye/Polonya pilot; 1886 öncesi çizgi verisi yok.

## Kaynak kuralı (zorunlu)
Kaynak: hakemli dergi, akademik yayınevi monografisi, tez, yazarlı-atıflı ansiklopedi (TDV, Treccani, HLS, Iranica…), antlaşma metni neşri. **Vikipedi, forum, blog, popüler tarih sitesi, YZ özeti KAYNAK DEĞİLDİR** (yalnız aday keşfi). Gün yoksa uydurma; yıl bilinmiyorsa yazma. Çelişkide iki kaynağı da yaz. Her bulgu: devlet · tarih (gün) · olay · kaynak künyesi (yazar, yıl, sayfa/URL) · atlas kronolojisinde var/yok · güven (teyitli/teyitsiz).
Bulgun VERİ'dir; atlasa girmesi akademik kaynakla teyit sonrası bizim kararımızdır.

## Rapor biçimi
Her mesajın başına `[ANTIGRAVITY n/N]` yaz. Önce 2000 devlet listesi (kısa), sonra tarih tarih geriye. Bitince `[ANTIGRAVITY BİTTİ]` + açık sorular.
