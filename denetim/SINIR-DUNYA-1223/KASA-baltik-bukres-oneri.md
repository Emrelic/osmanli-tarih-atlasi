# Baltık 1940 ve Romanya 1916-1918: öneri (KASA, 23 Aralık 2026)

Yalnız öneri; `data/` değişmedi. Ölçüt: işgal = `isg:`, ilhak = sahiplik kırılması. Ölçüm: `origin/main` 1ec8ef30e,
`arac/girdi.py` girdileri (6126 yerleşim) ve `data/olaylar*`, `kronoloji*`, `devletler.js`. `denetle` koşturulmadı.

## İŞ 1: Baltık 1940

### Ölçüm
- Sahiplik kırılması zaten doğru: Litvanya 1940-08-03, Letonya 08-05, Estonya 08-06 (`sovyet-rusya`).
- `isg:` yok: 18 yerleşimin 18'inde boş.
- Kronoloji tam, **yeni madde gerekmez** (Değişmez 2: beş günün beşinde de madde var):
  - 15.06: `m-018109`, `m-039258` (ikisi aynı olayı anlatıyor)
  - 17.06: `m-018111` (EE), `m-018112` (LV), künye `m-029633`, `m-029634`
  - 03.08 / 05.08 / 06.08: `m-018124` / `m-018125` / `m-018126`; künye `m-029639`
  - Litvanya künyesinde 1940 maddesi yok (isteğe bağlı eksik).

### Öneri: `isg:` (d: `sovyet-rusya`), 18 yerleşim
| f | t | yerleşimler |
|---|---|---|
| 1940-06-15 | 1940-08-03 | Vilnius, Kaunas, Šiauliai, Marijampolė (4) |
| 1940-06-17 | 1940-08-05 | Riga, Cēsis, Daugavpils, Rēzekne, Abrene, Jelgava, Liepāja, Ventspils (8) |
| 1940-06-17 | 1940-08-06 | Tallinn, Narva, Tartu, Pärnu, Petseri, Võru (6) |

### Günlerin kaynakları
| Gün | Akademik / komisyon yayını | İkinci dayanak |
|---|---|---|
| 15.06 LT | Uluslararası Komisyon (LT), *Lietuvos okupavimas/aneksavimas ir sovietizacija, išvados*, 17.12.2003, md. 5 ("15-16 Haziran") | LoC Country Studies, Lithuania (`m-018109`de) |
| 17.06 LV | Tannberg ve Tarvel, *Trames* 10/1 (2006), s. 81-95 (17 Haziran, birlikler Riga'da) | *The Past in the Future* (Letonya Ü., 2005): 16 Haziran ültimatomu, ertesi gün tanklar Riga'da |
| 17.06 EE | *The White Book* (Estonya Devlet Komisyonu, 2005), "Survey of occupation regimes" | FRUS 1940 I d365; LoC (`m-018111`de) |
| 03.08 LT | Komisyon išvados 2003, md. 14 | FRUS 1940 I d421 (`m-018124`de) |
| 05.08 LV | *The Past in the Future* (2005), bölüm 1 | FRUS d421 |
| 06.08 EE | *The White Book* (2005) | FRUS d421 |

- Ağustos günlerinde ikinci dayanak birincil belgedir; d421'i bu turda yeniden okumadım (atlasın kaydı).
- `m-018126` kaynağındaki "Estonya için 7 Ağustos" farkı: White Book 6 Ağustos diyor; 6 kalır.
- Bağlantılar: komisija.lt/wp-content/uploads/2016/06/A.-Jakubčionis.-Lietuvos-okupavimas.-Patvirtintos-išvados.pdf ·
  kirj.ee/public/trames/trames-2006-1-6.pdf · digar.ee/arhiiv/en/download/22633 ·
  eszf.lu.lv/fileadmin/user_upload/szf_faili/Petnieciba/sppi/mediji/Anglju%20valodas%20variants%20PDF.pdf
- Okunmadı: Misiunas ve Taagepera; Hiden ve Salmon; Smith vd.; *Journal of Baltic Studies* (açık kopya bulunamadı).

### Yan bulgu
`m-018124` başlığı Klaipėda'yı da Sovyetler'e katılan yerler arasında sayıyor. Klaipėda (Memel) Mart 1939'dan beri
Almanya'daydı; başlıktan çıkarılmalı (bu turda ayrıca kaynak aranmadı).

## İŞ 2: Bükreş 1918 ve 1916-1918 işgali

### `m-017310`: "parlamentoca onaylanmadı" YANLIŞ
- Cain, *RESEE* LX (2022), s. 247: Parlamento "evet" oyu verdi, antlaşma Kral imzalamadığı için yürürlüğe giremedi.
  Aynı yazı s. 249: Compiègne md. XV antlaşmadan vazgeçirdi.
- Hetzer, *On the Romanian Campaign of the Central Powers 1916/17* (FU Berlin, 2015): "never ratified, the king
  refused his signature". Hukukî anlamda onay tamamlanmadı; parlamento oyu ise var.
- İkisi birlikte: hükûmet imzaladı, parlamento onayladı, Kral imzalamadı.

Öneri:
- `b`: "Bükreş Antlaşması: Romanya ile İttifak Devletleri barışı imzaladı (yürürlüğe girmedi)"
- `d`: "Marghiloman hükümeti 7 Mayıs 1918'de Bükreş Antlaşması'nı imzaladı. İşgal altında seçilen parlamento
  antlaşmayı onayladı, ancak Kral Ferdinand imzalamadığı için yürürlüğe girmedi. 11 Kasım 1918 Compiègne
  Mütarekesi (md. XV) antlaşmadan vazgeçilmesini şart koştu."
- `toprak`: `false` (hukukî toprak devri doğmadı, fiilî denetim o gün değişmedi).
- `kaynak`a ekle: Cain 2022, s. 245-265; Hetzer 2015.
- `ic_not`: "Parlamento onayının günleri (28 Haziran, 4 Temmuz) yalnız ikincil aynalarda görüldü; metne yazılmadı."

### `isg:` önerisi: 51 yerleşim
Hepsinde sahiplik `romanya-kralligi` kalır. Bugün hiçbirinde `isg:` yok. "Ay" = gün teyitsiz, `YYYY-MM-01` yazıldı
ve `kaynak:`ta BEYANLI YAKLAŞIKLIK denmeli.

| Grup | isg d | f | t | yerleşimler |
|---|---|---|---|---|
| A Oltenya (ay) | almanya | 1916-11-01 | 1918-11-11 | Krayova, Tırgu Jiu, Rimnik (Vâlcea), Turnu Severin, Slatina, Calafat, Corabia (7) |
| B Eflak | almanya | 1916-12-06 | 1918-11-11 | Bükreş, Tırgovişte, Piteşti, Kımpulung, Yergöğü, Kule, Zimnicea, Roșiori de Vede, Oltenița, Călărași, Floci (11) |
| C Doğu Eflak (ay) | almanya | 1916-12-01 | 1918-11-11 | Buzău, Rimnik-i Sârat (2) |
| D Brăila | almanya | 1917-01-05 | 1918-11-10 | İbrail (1) |
| E Focşani (ay) | almanya | 1917-01-01 | 1918-11-11 | Fokşani (1) |
| F Köstence ili | almanya, sonra bulgaristan-kralligi | 1916-10-22 | 1918-09-29 / 1918-12-08 | Köstence, Hırsova (2) |
| F2 Mangalya (ay) | aynı iki dilim | 1916-09-01 | 1918-09-29 / 1918-12-08 | Mangalya (1) |
| G Tulça ili (ay) | bulgaristan-kralligi | 1916-12-01 | 1918-12-13 | Tulça, İshakçı, Maçin, Babadağı (4) |
| H Tutrakan | bulgaristan-kralligi | 1916-09-06 | 1918-12-18 | Tutrakan (1) |
| I Durostor (f ay) | bulgaristan-kralligi | 1916-09-01 | 1918-12-18 | Silistre, Küçük Kaynarca, Nova Cherna, Zvŭnartsi, Madrevo, Brenitsa, Raynino, Oreshene, Okorsh, Grancharovo, Gradnitsa (11) |
| J Caliacra (ay) | bulgaristan-kralligi | 1916-09-01 | 1918-12-23 | Balçık, Hacıoğlupazarcığı, Nova Kamena, Zheglartsi, Enevo, Samuilovo, Bogdan, Stozher, Prilep, Obrochishte (10) |

- Toplam 7+11+2+1+1+2+1+4+1+11+10 = 51.
- I/J'deki köylerin 1918 il aidiyeti **doğrulanmadı** (boylama göre ayrıldı).
- Grup G'de komutanlık ayrımı ve alınış günü kesin değil (bazı yerler Ocak 1917 olabilir).
- İşgal edilmeyenler (Yaş, Roman, Bârlad, Galaţi, Botoşani, Dorohoi) listede yok.
- F grubunda Alman etap idaresinden Bulgar idaresine geçiş günü yaklaşıktır: Cain 2018 yalnız "Eylül" diyor;
  29.09 (Selanik mütarekesi) seçildi. Tek dilim istenirse `bulgaristan-kralligi` yazılmadan `almanya` bırakılmamalı.

### Kaynaklar
- Bükreş 06.12.1916 ve 11.11.1918: E. Marola, *Bucureștiul sub administrația Puterilor Centrale. 6 decembrie 1916 –
  11 noiembrie 1918* (Vremea, 2023; kitap okunmadı, *SCIA* 2024 tanıtımı okundu); C.-T. Șerban, *Studium* VIII (2015)
  (yalnız arama özeti; site açılmadı). Hetzer 2015 "Aralık başı".
- Brăila: C. Sachelarie, *Analele Univ. Dunărea de Jos, Istorie* XIII (2014), s. 135-165 (4 Ocak 1917; bitiş 10.11.1918);
  XV (2016), s. 41-51 ve A. Urse, XI (2012), s. 157-175 (23.12.1916 eski takvim = 05.01.1917). Sachelarie 2016'nın
  "3 Ocak yeni takvim" çevirisi hesapla tutmuyor; 05.01 alındı, `ic_not`ta 04.01 farkı yazılmalı.
- Köstence: V. Ciorbea, *Annals AOSR, History* 9/2 (2017), s. 77 vd.: şehir 9 Ekim 1916'da boşaltıldı (eski takvim
  sayıldı = 22.10; takvim yorumu bana ait); Alman etap idaresi 24.10.1916. Tek kaynak.
- Dobruca genel: D. Cain, "Conflicts over Dobruja during the Great War", *Balcanica* XLIX (2018), s. 84-87
  (kuzeyin kalanı yıl sonunda; güney Bulgar, kuzey Alman idaresi).
- Tutrakan: G. E. Torrey, *East European Quarterly*, "The Battle of Turtucaia (2-6 September 1916)" (yalnız başlık
  görüldü; makale okunmadı).
- Geri çekilme: FRUS 1919 Paris II d176 (Bulgar başbakanının beyanı, *L'Écho de Bulgarie* 13.12.1918): Bulgar
  idaresi en geç Köstence 8, Tulça 13, Silistre 18, Dobriç 23 Aralık'ta çekilecek. Bunlar **son süre**dir, fiilî çıkış
  günü değil. Cain 2022, s. 254: Aralık sonunda Bulgar idaresinin tamamı çekilmişti.

### Yeni kronoloji maddeleri: 7 (`data/kronoloji_cok_1dunya_a.js`, `tur:"isgal"`, `devlet:"romanya-kralligi"`)
1916-1918 işgaline ait hiçbir madde yok; `isg:` eklenirse Değişmez 2i için şart. `kimlik` araçla verilir.

| t | yer_id | b | kaynak | ic_not |
|---|---|---|---|---|
| 1916-09-06 | Tutrakan | Bulgar ve Alman kuvvetleri Tutrakan'ı aldı; Güney Dobruca (Silistre, Dobriç, Balçık) işgale uğradı | Torrey (EEQ); Cain 2018 | Tutrakan dışı günler teyitsiz (Eylül) |
| 1916-10-22 | Köstence | İttifak kuvvetleri Köstence'yi işgal etti | Ciorbea 2017; Cain 2018 | 9 Ekim eski takvim; tek kaynak |
| 1916-11-01 | Krayova | İttifak kuvvetleri Oltenya'yı işgal etti | Hetzer 2015; Cain 2018 | gün teyitsiz (Kasım) |
| 1916-12-06 | Bükreş | Bükreş düştü; İttifak işgali başladı | Marola 2023; Hetzer 2015 | 23 Kasım eski takvim |
| 1917-01-05 | İbrail | İttifak kuvvetleri Brăila'yı işgal etti; Kuzey Dobruca ve Focşani hattı da ele geçti | Sachelarie 2014, 2016; Urse 2012 | 4/5 Ocak farkı; Focşani ve Tulça günü teyitsiz |
| 1918-11-11 | Bükreş | Alman kuvvetleri mütareke üzerine Eflak'ı boşalttı | Marola 2023; Sachelarie 2014 | son birliklerin çıkışı birkaç gün sürdü |
| 1918-12-08 | Köstence | Bulgar idaresi Dobruca'dan çekilmeye başladı; İtilaf kuvvetleri yerleşti (8-23 Aralık) | FRUS 1919 II d176; Cain 2022 | son süre günleri |

Değişmez 2i ±30 gün: 09-01/09-06 → madde 1; 10-22 → 2; 11-01 → 3; 12-01/12-06 → 4; 01-01/01-05 → 5;
09-29 (F grubu dilim geçişi) için ayrı madde yok: `m-017310` uzak; **bu kırılma açık kalır**, ya bir "24 Eylül
1918 Berlin protokolü" maddesi (teyit gerekir) eklenmeli ya da F grubu tek dilim yapılmalı. 11-10/11-11 → 6 (ayrıca
`m-017377`); 12-08…12-23 → 7.

## Erişilemeyen / okunmayan
403: lrs.lt (Anušauskas), vle.lt, brill.com (Mälksoo), biblioteca-digitala.ro (CCDJ 2008). Zaman aşımı:
encyclopedia.1914-1918-online.net, mfa.gov.lv, president.lv, studium.ugal.ro. Hiçbiri dolanılmadı. Okunmadı:
Torrey (kitap ve makale), Barrett (2013), Mayerhofer, Hitchins, TDV (denenmedi).
