# Bağımsız kaynak örneklemi: 1923-10-29 yapay uçları (30 Aralık 2026)

Evren: `origin/artik1923-3012` a44de6654, ebeveyni 2f8fad3f5 (birleşik tur 6). Yalnız bu tek commit ölçüldü. `origin/main` tabanı (5647dd887) alınırsa araya birleşik tur 6'nın bütün işi girer; o iş bu denetimin kapsamında değildir.
Ölçüt: VAR / YANLIŞ / BEYANLI / BEYANSIZ / AÇILAMADI. Kabul: YANLIŞ + BEYANSIZ en çok 1. Veri düzeltilmedi.

## Betik sayımı

| Ölçü | Sayı |
|---|---|
| 1923-10-29 ucu olup iki yanında da Türkiye bulunmayan yer, önce (2f8fad3f5) | 26 |
| Düzeltilen yer | 23 (12 Nepal, 5 Şan/Karenni, Johor, Muar, Bintan, Yogyakarta, Halâib, Rajagriha) |
| Duran | 3 (Tidore, Asâyita, Bhairawa; üçü de belgede beyanlı) |
| Yeni madde | 3 (m-991237, m-991238, m-991239) |
| Değişen birim (örneklem evreni) | 26 = 23 yer + 3 madde |

"41 kayıt" bu sayımla yeniden üretilemedi: `main`de (5647dd887) 25, ebeveynde 26 yer çıkıyor. Belge 41'in dökümünü vermiyor (tablosunda 25 + 3 = 28 ad var; Tellülkebîr ile Îmbâbe'de zaten uç yok).

## Örneklem (26 birimden 14, tohum 30122027)

| # | Kayıt | Okunan | Sonuç |
|---|---|---|---|
| 1 | Lashio 1886-01-01 ingiliz-hindistani | Crosthwaite, *Pacification of Burma*: genel vali bildirisi 1 Ocak 1886; Şan devletlerinin hepsi ilhak bildirisiyle İngiliz Hindistanı'nın parçası oldu | VAR |
| 2 | Pokhara, uç kalktı | Imperial Gazetteer XIX, Nepal: 1795'e dek yayılma; 1923'te el değiştirme yok | BEYANLI |
| 3 | Ilam, uç kalktı | aynı | BEYANLI |
| 4 | m-991238 (Karenni 1889) | Crosthwaite ve Imperial Gazetteer XV, Karenni | **YANLIŞ** |
| 5 | Rajagriha 1947-08-15 hindistan-cumhuriyeti | Indian Independence Act 1947 md. 1(1) | VAR |
| 6 | Bintan, uç kalktı | İki yanda aynı sahip (ölçüldü); Hall bu denetimde açılmadı | BEYANLI |
| 7 | Loikaw 1889-01-01 ingiliz-hindistani | 4 ile aynı | **YANLIŞ** |
| 8 | Kengtung 1886-01-01 ingiliz-hindistani | 1 ile aynı; fiilî boyun eğmenin sonra olduğu beyanlı | VAR |
| 9 | Jumla, uç kalktı | 2 ile aynı | BEYANLI |
| 10 | Yogyakarta 1816..1945-09-02 yogyakarta | Kurniadi, ANU tezi (333 s., metni açıldı) | **YANLIŞ** |
| 11 | Rajbiraj, uç kalktı | 2 ile aynı; 1816 etkisinin işlenmediği kayıtta beyanlı | BEYANLI |
| 12 | Dhangarhi 1860, uç kalktı | Imperial Gazetteer XIX: 1816'da bırakılan Oudh sınırındaki arazi 1860 antlaşmasıyla geri verildi | BEYANLI (yalnız yıl) |
| 13 | Kalaw 1886-01-01 ingiliz-hindistani | 1 ile aynı | VAR |
| 14 | m-991239 (Johor 1914) | *Paramita* 35/2 s.277: 1914 resmî müdahale, ardından koruma; bağımsız teyit: ABD Ticaret Bakanlığı el kitabı (1923), sultan 1914'te danışman kabul etti | VAR (yıl); etiketi yanlış, aşağıda |

**Sayım (14): VAR 5 · BEYANLI 6 · YANLIŞ 3 · BEYANSIZ 0 · AÇILAMADI 0. YANLIŞ + BEYANSIZ = 3 > 1: GİRMEZ.** Üç YANLIŞ iki olaydan gelir (Karenni ve Yogyakarta).

## Düzeltilmesi gerekenler

1. **Loikaw ve m-991238.** Kayıt "gün metin akışından" diyor; oysa Crosthwaite atama belgesinin gününü verir: **29 Ocak 1889**. Aynı yerde bu belgenin Doğu Karenni'yi İngiliz Hindistanı'nın parçası **yapmadığını**, ülkenin tâbi beylik olarak bırakıldığını yazar. Imperial Gazetteer XV de Karenni beylerini haraç veren tâbi beyler olarak anlatır. Gün 1889-01-29 olmalı; "ilhak" etiketi kalkmalı; `ingiliz-hindistani` sahipliği yerine himaye/tâbilik gösterilmeli ya da yaklaşıklık açıkça beyan edilmeli.
2. **Yogyakarta.** Belge ve kaydın `kaynak:` metni 5 Eylül 1945 diyor, dilim 1945-09-02'de bitiyor. Araya 1945-09-02..09-05 arası üç günlük `hollanda-dogu-hint` dilimi kalmış. Doğrusu: sultanlık 1945-09-05'e uzar, ara dilim silinir; m-018498'in `taraflar`ı da yogyakarta olur. Tez gün için başka yazarların 9 ve 10 Eylül verdiğini de not eder; çelişki `ic_not`a yazılmalı.
3. **Yogyakarta künyesi** hâlâ `t:1923-10-29`; dilim künyeyi 22 yıl aşıyor. Künye uzatılmalı.
4. **m-991239** "ilhak" etiketi ve "toprak-kazanc" türü taşıyor; olay danışman kabulü, yani himayedir. Yıl doğru; 1914 anlaşmasının imza günü kaynakta okunmadı, yıl düzeyi beyanlı.

Küçükler:
- Şan künyesi `t:1923-10-29` ve 1888'den tâbilik diyor ("ilhak değil bağlılık"); haritada Şan toprağı artık 1886'da (Loikaw 1889) bitiyor. Cohor künyesi de 1923'te, toprağı 1914'te bitiyor. Künyeler taşınmalı ya da fark beyan edilmeli.
- Crosthwaite iki gün verir: 1 Ocak 1886 Kraliçe'nin ülkesine katılma, 26 Şubat 1886 İngiliz Hindistanı eyaleti olma. Seçilen gün ilhak günüdür ve Mandalay'la uyumludur; öteki gün `ic_not`a yazılmalı.
- m-991237'nin odağında yalnız Kengtung var; Lashio, Namkham ve Kalaw eklenmeli. m-991239'da Muar yok.
- Lashio'nun eski kaynağında "Şan beylikleri 1923'e dek" cümlesi kaldı, artık geçersiz.
- *Paramita* makalesinin yazar adları dergi sayfasında var: Abang Mohd Razif Abang Muis, Jalani Hamdan, Mohamad Shaukhi Mohd Radzi, Mohd Sohaimi Esa, Wasino.

## Kırılma-madde ve ikiz taraması

- Yeni kırılmaların hepsinde ±30 gün içinde taraf eşleşmesi olan madde var: 1886 m-991237, 1889 m-991238, 1914 m-991239, 1945 m-018498, 1947 m-018532, 1956 m-018619. Halâib, Rajagriha, Lashio, Namkham, Kalaw ve Muar maddenin odağında geçmiyor (yalnız taraf eşleşmesi).
- Üç yeni maddenin ikizi yok. m-991237 ile m-016344 (Halin, aynı gün) aynı ilhakın iki ayrı yeridir; sahip adları farklı (`ingiliz-burma` / `ingiliz-hindistani`).
- İmza günü (F8): değişen uçlarda günü yazılmış antlaşma yok. Johor 1914 ve Dhangarhi/Nepalganj 1860 antlaşma olayıdır, ikisi de yalnız yıl düzeyinde ve beyanlı.
- Örneklem dışı Halâib: US *International Boundary Study* 18 okundu; 22° kuzeyindeki alan Sudan idaresinde. Hukukî sınır 22. paraleldir; kayıt idareyi gösterir, 1990'lar sonrası beyanlı.

## Hüküm

**GİRMEZ.** İlk dört madde kapanınca yalnız onlara kapanış kontrolü yeter.
