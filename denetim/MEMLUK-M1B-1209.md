# MEMLÜK M1b — 1250 olay zinciri günleri (9 Aralık 2026) — YALNIZ BELGE
Dal `memluk-M1b-1209` (taban `memluk-M3-1209`). Veri değişmedi. ÇELİŞKİ-1113 satırı bu ağaçta `CELISKI-DEFTERI.md`de YOK (yalnız `data/devletler.js:111` kaynak alanında ve M3/envanter belgelerinde anılıyor): deftere satır eklenmesi Mac'e borç.

## Okunan TDV cümleleri (WebFetch özeti; "birebir" sayılmaz, Mac teyidi şart)
- **Eyyûbîler** (Şeşen, c.12, s.20-31): "...30 Nisan 1250 tarihinde sultanı öldürdüler." / "Şecerüddür seksen gün sonra Aybeg ile evlenip onun lehine saltanattan feragat etti." / "3 Temmuz 1250 tarihinde Mısır'da Memlükler devri resmen başlamış oldu." Hicrî YOK. (Turanşah tahta çıkış 1 Şubat 1250.)
- **Memlükler** (Yiğit, c.29, s.90-97): Turanşah'ın ölüm günü YOK; "Şecerüddür ... seksen gün oturduğu tahtını ona devretti"; Aybek "(1 Rebîülâhir 648 / 3 Temmuz 1250)".
- **Şecerüddür** (Tomar, c.38, s.404-405): "Bahrî Memlük emîrleri Turan Şah'ı öldürdüler ve Şecerüddürr'ü sultan seçtiler" + Aybeg atabeg: "(30 Muharrem 648 / 4 Mayıs 1250)"; "yaklaşık iki aylık sultanlıktan sonra ... (1 Rebîülâhir 648 / 3 Temmuz 1250)"; Aybek ölümü 22 Rebîülevvel 655 / 9 Nisan 1257.
- `turan-sah` Yemen kolu; ayrı Mısır-Turanşah/Aybek maddesi yok (M3 ile aynı): AÇILMADI.

## Çelişki tablosu
| Olay | Kaynak | Gün | Durum |
|---|---|---|---|
| Turanşah ölümü | TDV Eyyûbîler | 30 Nis 1250 | okundu |
| | TDV Şecerüddür (dolaylı: öldürüldü+seçildi aynı cümle) | 30 Muh 648 / 4 May 1250 | okundu; TDV'nin kendi içinde 4 gün fark |
| | TDV Memlükler | gün yok | okundu |
| | HAKEM13 notu (sehir_tarihce_osm.js:5911): Cambridge Hist. Egypt I (1998) | 27 Muh 648 / 1 May | bu oturumda OKUNMADI (başkasının notundan) |
| | HAKEM13 notu: Runciman III s.272; Setton II ch.XX | 2 May 1250 (Jül. Pazartesi, ~28 Muh) | bu oturumda OKUNMADI |
| | Britannica | 30 Nis | dayanak olamaz |
| Şecerüddür seçilişi | TDV Şecerüddür | 4 May 1250 (30 Muh 648) | okundu |
| | atlas (devletler.js:111, m-023268) | 2 May 1250 (28 Muh 648) | tek madde "Memlûk emirleri Eyyûbî hanedanına son verdi"; Şecerüddür ayrı maddesi bulunamadı |
| Aybek tahta çıkışı | TDV Memlükler + Eyyûbîler + Şecerüddür (üçü de) | 3 Tem 1250 (1 Reb.II 648) | üçlü tutarlı; sehir_tarihce_osm.js:5976 "1250-07-03" |
| Memlük kuruluşu | künye `memluk` f | 1250-01-01 (yıl hassasiyeti) | kuruluş günü DEĞİL; envanterde zayıf f |
| Eyyûbî sonu | künye `eyyubi` t | 1250-04-30 (TDV) | HAKEM13 "Karar: 1250-05-02" yazıyor ama t=04-30 bırakılmış: metin-değer uyumsuz |

## Hakem/hicrî analizi
- Tablo çevirisi (1 Muh 648 = 5 Nis 1250 Jülyen): 27 Muh=1 May, 28 Muh=2 May, 30 Muh=4 May. TDV Şecerüddür'ün "30 Muh = 4 May"ı bu epoch'la tutarlıdır (Jülyen gün). 1 Reb.II 648 = 3 Tem de uyumlu. Yani 1250 günleri Jülyen; Gregoryen proleptik karşılık +7 gün. CLAUDE.md: 1582 öncesi kaynak günü olduğu gibi yazılır.
- Süre iç çelişkisi: Şecerüddür "yaklaşık iki ay" (Tomar: 4 May→3 Tem = 60 gün) ↔ "seksen gün" (Memlükler, Eyyûbîler: 30 Nis→~19 Tem). 80 gün 3 Temmuz ile uyuşmaz; TDV tek başına tutarsız.
- **Hakem koşulu (TDV'ye karşı aynı günü veren ≥2 BAĞIMSIZ akademik kaynak): bu oturumda SAĞLANMADI.** Runciman/Setton/Cambridge açılamadı (arama yalnız Vikipedi/World History Encyclopedia verdi, dayanak olamaz; EI/Iranica/Treccani sayfası bulunamadı, 403 görülmedi). **HAKEM BEKLİYOR.** HAKEM13 "2 Mayıs" kararı Runciman+Setton'a dayanıyor ama devletler.js:111 aynı gün için "OKUNAMADI" diyor: iki kayıt birbirini yalanlıyor, karar sağlam sayılmaz.

## Öneri metni (uygulama DEĞİL)
- `memluk` künye f: kuruluş günü kesinleşene dek `1250-07-03` (Aybek; üç TDV maddesi teyitli, "resmen başlamış" cümlesi) ya da yıl hassasiyeti beyanı. `ic_not`: "f: TDV Memlükler (Yiğit, c.29) 3 Tem 1250 = 1 Reb.II 648; TDV Eyyûbîler (Şeşen) 'resmen başlamış' 3 Tem 1250; 1250-01-01 yıl yer tutucusuydu. Turanşah ölümü ve Şecerüddür dönemi ayrı maddelerdir."
- m-023268 (2 May): ya `ic_not`a "Jülyen, 28 Muh 648; TDV Eyyûbîler 30 Nis, TDV Şecerüddür 4 May; hakem bekliyor" yaz, ya da Turanşah ölümünü (TDV günü 30 Nis) ve Şecerüddür seçilişini (4 May, TDV Şecerüddür) ayrı iki madde yap.
- Şecerüddür saltanat arası 4 May-3 Tem 1250 (TDV Şecerüddür); "seksen gün" çelişkisi `ic_not`ta beyan.

## Mac teyit URL'leri / okunmadı
https://islamansiklopedisi.org.tr/eyyubiler · /memlukler · /seceruddur (sayfa metninden birebir teyit) · Setton (ed.) History of the Crusades II ch.XX (Makrîzî Sulûk I,345) · Runciman III s.272 · Cambridge History of Egypt I (1998) · EI² "Shadjar al-Durr", "Aybak", "Mamlūks" (Brill). Iranica/Treccani: bulunamadı/denenmedi. Aybek'in kendi TDV maddesi yok. Humphreys s.301-303, Irwin, Northrup: okunmadı.
