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

## Sınıf: YANLIŞ YER (aynı adlı başka yer)

`odak_yer` "Nassau" veride yalnız Bahamalar'daki Nassau'dur (New Providence). Bahamalar'la ilgisi olmayan şu 10 maddede kamera okyanus
ötesine gidiyor. Bunlar aday değil, kesin yanlıştır; `ODAK-ADAY-3112.tsv`de yer almazlar, çünkü ölçüt başlığında ya da detayında "Nassau" geçen maddeyi atlıyor.

| Kimlik | Gün | Devlet | Başlık |
|---|---|---|---|
| m-028355 | 1890-11-23 | luksemburg | III. Willem'in ölümüyle Hollanda tacından ayrılıp Nassau-Weilburg koluna geçti |
| m-025629 | 1637-01-23 | hollanda-brezilyasi | Johan Maurits van Nassau-Siegen Recife'ye vararak genel vali olarak yönetimi devraldı. |
| m-026998 | 1814-09-02 | nassau | Nassau, Alman devletleri arasında ilk modern anayasayı ilan etti; Landtag öngören ilk anay |
| m-027076 | 1818-03-03 | nassau | 1814 anayasasının öngördüğü Nassau Landtag'ı Wiesbaden sarayında ilk kez törenle açıldı. |
| m-027847 | 1866-06-14 | nassau | Avusturya-Prusya Savaşı başlarken Nassau, Avusturya safında yer aldı. |
| m-027853 | 1866-07-12 | nassau | Wiesbaden yakınındaki Zorn Muharebesi'nde Nassau 'zafer' kazandı, ancak bu ilhakı önlemedi |
| m-027855 | 1866-07-18 | nassau | Prusya birlikleri direnişsiz Nassau'ya girdi, Wiesbaden işgal edildi |
| m-027869 | 1866-10-03 | nassau | Prusya Kralı Wilhelm, Nassau Dükalığı'nın ilhakı patentini imzaladı |
| m-025188 | 1544-07-15 | orange-prensligi | René de Chalon Saint-Dizier'de öldü; vasiyetiyle prenslik Nassau-Dillenburg'lu Willem'e (S |
| m-025995 | 1702-01-01 | orange-prensligi | III. Willem çocuksuz öldü; Louis XIV prensliği Conti prensi François Louis'e verdi, Prusya |

Başka aynı adlı yerler taranmadı.
