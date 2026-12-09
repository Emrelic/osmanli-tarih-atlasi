# Almanya-A11 — künye düzeyi kaynak onarımı (9 Aralık 2026)

Taban: `origin/almanya-A12-1209` (c4f37a8e4). Yalnız `data/devletler.js` gömülü maddelerinin `kaynak` (ve gerekirse `ic_not`) alanı yazıldı; `t`, `b`, `tur` değişmedi. Doğrulama: node ile yüklendi, `DEVLETLER` uzunluğu 2315 = 2315.
Kaynak sayfaları WebFetch ile açıldı ve okundu; arama özeti tek başına dayanak sayılmadı (özetten gelen ek bilgi "okunmadı" diye işaretli). Açılmayan: bpb "August 1772" özeti, LeMO 1867 özeti, bpb Franz II. özeti, ÖBL/AEIOU'nun 1908 sayfaları. Britannica/worldhistory/Vikipedi kullanılmadı.

Özet: 29 madde işlendi — kaynaklandı 20 · çelişki 3 · okunmadı (gün) 4 · bulunamadı 0 (ayrıca almanya 1889 maddesi yalnız-yıl kaynaklı, aşağıda).

| künye | madde t | durum | kaynak | not |
|---|---|---|---|---|
| prusya | 1701-01-18 | kaynaklandı | DHM «Preußen 1701» | "krönte sich … in Königsberg" |
| prusya | 1772-08-05 | okunmadı (gün) | DHM Deutsche und Polen | yalnız 1772 yılı |
| prusya | 1793-01-23 | kaynaklandı | Deutsche Biographie (Fr. Wilhelm II., NDB+ADB) | ADB "Am 23. Januar … Petersburg" |
| prusya | 1795-10-24 | kaynaklandı | Deutsche Biographie (ADB) | Tauenzien 24 Ekim 1795 |
| prusya | 1807-07-09 | kaynaklandı | DDB / GStA PK arşiv kaydı | Varşova Dukalığı kısmı okunmadı |
| prusya | 1871-01-18 | kaynaklandı (çift) | LeMO Jahreschronik 1871 + TDV Almanya | |
| macaristan-habsburg | 1526-12-17 | çelişki | Deutsche Biographie (ADB+NDB) 16.12.1526 | madde 17; habsburg m-025069 b'sinde de "1526-12-17" geçer |
| macaristan-habsburg | 1541-08-29 | kaynaklandı + ic_not | TDV Slovakya (29 Ağustos 1541) | TDV Süleyman I: 26 Ağu varış, 2 Eyl giriş; iç tutarsızlık |
| macaristan-habsburg | 1686-09-02 | kaynaklandı | TDV Budin | |
| macaristan-habsburg | 1699-01-26 | kaynaklandı | TDV Karlofça | Temeşvar hariç ✓ |
| macaristan-habsburg | 1848-03-15 | kaynaklandı (zayıf) | bpb Kosmos Weltalmanach | yalnız anma günü; olay kaynağı okunmadı |
| macaristan-habsburg | 1867-05-29 | okunmadı (gün) | AEIOU Ausgleich: 15.3.1867 | 29 Mayıs bulunamadı |
| macaristan-habsburg | 1918-11-16 | kaynaklandı | LeMO Jahreschronik 1918 | |
| habsburg | 1529-09-27 | kaynaklandı | AEIOU Türkenbelagerungen (27.9.–15.10.1529) | |
| habsburg | 1606-11-11 | kaynaklandı | TDV Zitvatorok | |
| habsburg | 1683-09-12 | kaynaklandı | Deutsche Biographie (Leopold I.) | |
| habsburg | 1699-01-26 | kaynaklandı | TDV Karlofça | Macaristan'ın Habsburg'a geçişi ayrıca okunmadı |
| habsburg | 1718-07-21 | kaynaklandı | TDV Pasarofça | |
| habsburg | 1739-09-18 | okunmadı (gün) | TDV Belgrad/Avusturya/Hekimoğlu: yalnız 1739 | |
| habsburg | 1804-08-11 | çelişki | NDB/ADB 11.8.1804 vs ÖBL 14.8.1804 | madde DB ile uyumlu |
| habsburg | 1867-05-29 | okunmadı (gün) | AEIOU 15.3.1867 | macaristan ile aynı |
| habsburg | 1878-07-13 | kaynaklandı | TDV Avusturya | işgal başlangıcı 29 Temmuz |
| habsburg | 1908-10-06 | çelişki | LeMO Jahreschronik 1908: 5 Ekim | ikinci bağımsız kaynak okunmadı |
| habsburg | 1914-07-28 | kaynaklandı | LeMO Jahreschronik 1914 | |
| habsburg | 1918-11-11 | kaynaklandı + ic_not | LeMO Jahreschronik 1918 (Karl I feragat 11.11; 12.11 Deutsch-Österreich) | künye t 1918-11-12 |
| habsburg | 1526-10-23, 1541-08-29 | (zaten kaynaklı) | dokunulmadı | |
| almanya | 1806-08-06 | kaynaklandı | Deutsche Biographie (Franz II., NDB 6.8.1806) | |
| almanya | 1871-01-18 | kaynaklandı (çift) | LeMO + TDV Almanya | |
| almanya | 1889-01-01 | kaynaklandı (yalnız yıl) | TDV Almanya "1889'da … ziyaret" | gün/ay okunmadı; t yıl yuvarlaması |
| almanya | 1914-08-02 | kaynaklandı | TDV Almanya "gizli bir antlaşma" | b'de "ittifak" geçer, TDV "gizli antlaşma" der |
| almanya künyesi | `kaynak:"almanya"` | genişletildi | TDV Almanya | f 0962-02-02 günü TDV'de yok ("bulunamadı" künye kaynağında yazıldı); öteki künye alanları doğrulanmadı |

Hakemli karar bekleyenler: macaristan-habsburg 1526-12-17 (DB 16.12); habsburg 1804-08-11 (ÖBL 14.8); habsburg 1908-10-06 (LeMO 5.10). Açık: 1867-05-29 (iki künye), 1739-09-18, 1772-08-05 günleri için kaynak bulunamadı. almanya 1945 maddeleri (zaten "gün ikinci kaynakla doğrulanmadı" notlu) bu turda ele alınmadı.
