# LAB — ek okuma aday listesi, örnek denetimi (15.12.2026) — DURDURULDU (verim eşiği)

Girdi: `origin/emrelic-ek-okuma-aday-1215:denetim/EK-OKUMA-ADAY-ONEM5-1215.tsv`, 244 satır (A 95 · B 90 · C 59).
Örnek: A işaretli 95 satırdan `random.seed(1215); random.sample(A, 30)` ile 30 satır. Listesi aşağıda.
Koordinatör kuralı: ilk 10'da verim %20'nin altındaysa dur. İlk 10 tek Sonnet ajanla, LAB Chrome'u üzerinden okundu;
TDV tek tek okundu.

## Sonuç (ilk 10)
| soru | EVET | HAYIR | BELİRSİZ |
|---|---:|---:|---:|
| S1 — iki bağımsız akademik kaynak gerçekten var mı | 1 | 0 | 9 |
| S2 — olgu doğru mu | 3 | 1 | 6 |

**S1 verimi %10 < %20 → durduruldu; kalan 20 satır okunmadı.**

Bu sayı adayların kötü olduğunu GÖSTERMEZ, denetimin kapsamını gösterir:
- WebSearch kotası doldu.
- DergiPark aramaları çoğu konuda sonuç vermedi.
- 10 adaydan yalnız 5'inin TDV maddesi açılıp okundu.
- Batı ve Doğu Asya konularında (Ōnin, 4 Mayıs, Jagiellon, İrlanda 1798) TDV kapsamıyor ve ikinci kaynağa ulaşılamadı.

## Bulgular
- **Da'an Antlaşması m-016810 — tarih çelişkisi:** Kronoloji maddesi 1911-10-13 diyor. TDV MÜTEVEKKİL-ALELLAH YAHYÂ
  maddesi antlaşmanın **9 Ekim 1911**'de imzalandığını yazıyor. TDV esastır; maddenin günü düzeltilmeli. İkinci kaynak
  olarak Serap Sert, Tarih İncelemeleri Dergisi 2022 (doi 10.18513/egetid.1226577) bulundu, ama yalnız özeti okundu.
- **Kaçarlar m-014280:** TDV 1796'yı veriyor, gün vermiyor. Atlasın 1796-03-21'i teyitsiz; gün uydurma riski var.
  Önerilen başlıktaki "hadım edilişi" ayrıntısı TDV'de yok.
- **Mehmed Ali'nin Paris öğrenci heyeti 1826:** TDV Tahtâvî maddesi doğruluyor. "İlk büyük" nitelemesi TDV'de yok.
- **Zûnüvâs / Aksum 525:** TDV doğruluyor; yalnız yıl.

## Öneri
Bu tür aday denetimi, kaynağı adayı üreten taraf yazmadan (kart başına önerilen iki kaynak) LAB'de verimli değil:
denetçi kaynağı sıfırdan arıyor ve arama kotası/erişim sınırına takılıyor. Öneri: aday listesine önerilen iki kaynak
(künye + URL) sütunu eklensin; LAB yalnız bu kaynakları açıp doğrulasın. Böylece okuma madde başına 2 sayfaya iner.

## Örnek (30; ilk 10 okundu)
1. m-016810 1911-10-13 — Da'an Antlaşması (1911): Yemen'de imamla özerklik pazarlığı
2. m-014971 1826-01-01 — Mehmed Ali'nin Paris öğrenci heyeti
3. m-002107 0635-09-01 — Dımaşk'ın fethi: aman mı, kılıç mı?
4. m-009899 1467-06-27 — Ōnin Savaşı: Kyoto nasıl yandı, şogunluk nasıl çöktü?
5. m-014280 1796-03-21 — Kaçarlar: Türkmen boyundan İran hanedanına
6. m-010833 1527-01-01 — Ahmed Gran (el-Mücâhid) kimdir: Habeşistan'a cihad
7. m-017459 1919-05-04 — 4 Mayıs Hareketi: Şantung kararı Çin siyasetini nasıl değiştirdi
8. m-011555 1572-07-07 — Jagiellon sonu ve Polonya seçmeli krallığı
9. m-014339 1798-05-23 — 1798 İrlanda Ayaklanması: Wolfe Tone ve Fransız çıkarması
10. m-001648 0525-01-01 — Necran katliamı ve Aksum'un Yemen seferi: Habeşistan neden Arabistan'a girdi?
11. m-017738 1923-03-15 — Vilnius meselesi: Polonya-Litvanya sınır küskünlüğü
12. m-001739 0552-01-01 — Rouran Kağanlığı ve Göktürklerin demirci vasalliği
13. m-009859 1464-01-01 — Sünnî Ali: Songhay'ın kurucusu
14. m-009532 1437-01-01 — Uluğ Bey'in Semerkant Rasathanesi ve Zîc: yıldız nasıl ölçüldü?
15. m-010267 1495-02-22 — VIII. Charles'ın Napoli seferi: İtalyan Savaşları neden başladı?
16. m-008659 1369-06-19 — Burgonya Dükleri: Marguerite evliliği ve Flandre'ın Burgonya'ya geçişi
17. m-007543 1273-12-17 — Şeb-i Arûs ve Mevlevî sema geleneği
18. m-014282 1796-05-14 — Edward Jenner ve çiçek aşısı: 'vaccine' sözcüğünün doğuşu
19. m-004388 1031-01-01 — Kurtuba Hilafeti neden bir halk kararıyla kapandı? Fitne dönemi
20. m-017931 1934-08-15 — Haiti'nin ABD işgali (1915-1934): neden girildi, neden çıkıldı
21. m-011790 1589-03-05 — Osmanlı Mombasa'da: Mir Ali Bey ve Doğu Afrika seferi
22. m-012457 1645-01-01 — Ebulgazi Bahadır Han kimdir: tarihçi han
23. m-014766 1815-03-16 — Hollanda Krallığı neden 1815'te kuruldu?
24. m-001880 0597-01-01 — Canterbury'li Augustinus: İngiltere'nin Hristiyanlaşması
25. m-032435 1081-02-14 — Komnenos hanedanı: Aleksios'un iktidara yürüyüşü ve aile ağı
26. m-009875 1465-01-02 — Kazakların doğuşu 1465: Cânibek ve Geray'ın göçü ve 'Kazak' adı
27. m-009798 1458-06-04 — Atina Dukalığı: Latin dukalığının sonu ve Akropolis
28. m-001061 0009-01-10 — Wang Mang kimdir: tahtı alan reformcu
29. m-010015 1476-01-01 — Caxton ve İngiltere'de matbaa
30. m-008719 1375-04-14 — Kilikya Ermeni Krallığı'nın sonu 1375

## İlk 10 — satır satır

| # | madde | önerilen kart | S1 iki kaynak | S2 olgu | kaynak1 | not |
|---|---|---|---|---|---|---|
| 1 | m-016810 | Da'an Antlaşması (1911): Yemen'de imamla özerklik pazarlığı | EVET | HAYIR | TDV, MÜTEVEKKİL-ALELLAH Yahyâ Hamîdüddin (Mustafa Öz), DİA c.32 s.215-216 (islam | madde_tarihi 1911-10-13; TDV 9 Ekim 1911 diyor => tarih çelişkisi (TDV esastır; 13 Ekim kaynaksız). "İmamete geniş özerklik" TDV ile uyumlu. |
| 2 | m-014971 | Mehmed Ali'nin Paris öğrenci heyeti | BELİRSİZ | EVET | TDV, RİFÂA et-TAHTÂVÎ (Hilal Görgün), DİA c.35 s.95-97 (islamansiklopedisi.org.t | İkinci bağımsız akademik kaynak bulunamadı/açılamadı (DergiPark aramaları sonuçsuz; TDV Mehmed Ali Paşa maddesi okunmadı). Yıl 1826 TDV ile  |
| 3 | m-002107 | Dımaşk'ın fethi: aman mı, kılıç mı? | BELİRSİZ | BELİRSİZ |  | TDV Dımaşk/Şam maddesi açılamadı (arama ve slug yalnız yönlendirme verdi). DergiPark araması konuyu doğrudan işleyen makale vermedi. 635-09  |
| 4 | m-009899 | Ōnin Savaşı: Kyoto nasıl yandı, şogunluk nasıl çöktü? | BELİRSİZ | BELİRSİZ |  | Bu aday için kaynak açılmadı (TDV kapsamıyor; Japonya konusu). 1467-06-27 doğrulanmadı. |
| 5 | m-014280 | Kaçarlar: Türkmen boyundan İran hanedanına | BELİRSİZ | EVET | TDV, KAÇARLAR (Faruk Sümer), DİA c.24 s.51-53 (islamansiklopedisi.org.tr/kacarla | İkinci kaynak (TDV bibliyografyasındaki Hambly JRCAS 1963, Lambton) açılmadı. TDV yalnız yıl veriyor, gün (21 Mart) vermiyor; madde_tarihi g |
| 6 | m-010833 | Ahmed Gran (el-Mücâhid) kimdir: Habeşistan'a cihad | BELİRSİZ | BELİRSİZ |  | TDV maddesi bulunamadı (tahmin edilen slug boş döndü, arama yapılmadı). Okunmadı. |
| 7 | m-017459 | 4 Mayıs Hareketi: Şantung kararı Çin siyasetini nasıl değiştirdi | BELİRSİZ | BELİRSİZ | TDV kapsamıyor (denenmedi) | Okunan yetersiz. |
| 8 | m-011555 | Jagiellon sonu ve Polonya seçmeli krallığı | BELİRSİZ | BELİRSİZ |  | Bu aday için kaynak açılmadı. 1572-07-07 doğrulanmadı. |
| 9 | m-014339 | 1798 İrlanda Ayaklanması: Wolfe Tone ve Fransız çıkarması | BELİRSİZ | BELİRSİZ |  | Bu aday için kaynak açılmadı. 1798-05-23 doğrulanmadı. |
| 10 | m-001648 | Necran katliamı ve Aksum'un Yemen seferi: Habeşistan neden Arabistan'a | BELİRSİZ | EVET | TDV, ZÛNÜVÂS (Nuh Arslantaş), DİA c.44 s.511-513 (islamansiklopedisi.org.tr/zunu | İkinci kaynak (TDV bibliyografyasındaki Shahîd 1971; Munro-Hay/Robin) açılmadı. Yıl 525 TDV ile uyumlu, gün/ay yok (madde_tarihi 01-01 yıl h |
