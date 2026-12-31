# Odak adayları: kamerası başkente giden maddeler (KASA, 31.12.2026)

Liste: `denetim/ODAK-ADAY-3112.tsv` · betik: `node arac/odak_aday.js` (salt okuma) · ağaç: main b1d4514a.
Ölçüt: `odak_yer` tek yer, o yer bir devletin başkenti, başlık ve detay o başkenti hiç anmıyor. Kimlikler tekil.

| Grup | Madde | Metinden aday yeri olan | Başlıktan |
|---|---|---|---|
| 1 savaş, işgal, toprak | 1182 | 155 | 94 |
| 2 kalan | 4506 | 352 | 257 |

İlk sayım 1193 + 4543 idi. Fark: "Şîraz / Şiraz" yazım farkı ve "Rio de Janeiro" gibi çok sözcüklü başkentler artık doğru okunuyor.

## Elle sınama (grup 1, rastgele)

1. **Ölçüt isabeti, 20 satır (tohum 777):** 13'ünde kamera gerçekten yanlış yerde, 6'sında başkent doğru yer (ör. savaş ilanı, başkentin kendisinin işgali), 1'i belirsiz. İsabet **%65**.
2. **Aday yer isabeti, aday yeri olan 20 satır (tohum 4242):** olay yeri önerilenler arasında 12 satırda var, **%60**. Başlıktan gelende 11/16, yalnız detaydan gelende 1/4.

Hüküm madde metnine ve genel bilgiye göre verildi; kaynak açılmadı. Örnekler küçük: oranlar kabaca yön gösterir.
İkinci sınamadan sonra iki düzeltme yapıldı (çok sözcüklü başkent; İsmail, Lübnan, Filistin, Bulgar, Austin adları atıldı). Oranlar düzeltmeden öncekidir, sonrası yeniden ölçülmedi.

## Kullanırken

- Yer önerisi az: grup 1'in 1027 satırında öneri yok. Olay yerinin çoğu atlasta nokta değil (Caporetto, Sekigahara) ya da atlasta başka adla duruyor (Bologna → Bolonya).
- Detaydan gelen öneriyi tek başına uygulamayın; başlıktan gelen de okunmadan yazılmamalı.
- Atlasta noktası olmayan olay yeri için `odak_yer` yetmez, `yer_kon` gibi konum alanı gerekir (`VERI-YAPISI.md`ye bakılmalı).
- Kamera düzeltmesi yeni harita koşusu istemez.
