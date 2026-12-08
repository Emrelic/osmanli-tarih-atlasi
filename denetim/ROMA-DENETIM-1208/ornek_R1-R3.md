# Roma/Bizans R1-R3 bağımsız örneklem denetimi (8 Aralık 2026)

Yöntem: her dosyada 1., orta, son kayıt + gün taşıyan bir kayıt (deterministik); toplam 31 kayıt. Dosyalar SURUM.json'daki dal anlık kopyalarıdır (salt okur). Hiçbir veri dosyası değiştirilmedi. Karar ölçeği: TEYİT · KISMİ · ÇELİŞKİ · AÇILAMADI.
Not: Livius.org'un bazı sayfaları (Cannae, Cicero, Scipio, Odoacer, Theoderic) 404 verdi; URL'si kayıtta yazılı olanlar (Diocletian, Agrippa, Valentinian III) açıldı. Açılamayan yerde genel arama özeti kullanıldı ve "zayıf teyit" diye işaretlendi.

## Özet tablo

| Dosya | Örnek | TEYİT | KISMİ | ÇELİŞKİ | AÇILAMADI | YASAK/ZAYIF | UYDURMA |
|---|---|---|---|---|---|---|---|
| kisiler_roma_r1a | 4 | 3 | 1 | 0 | 0 | 0 | 0 |
| savaslar_roma_r1b | 4 | 3 | 1 | 0 | 0 | 0 | 0 |
| kisiler_roma_r2a | 4 | 1 | 1 | 1 | 1 | 0 | 0 |
| kronoloji_bizans_r3a | 4 | 4 | 0 | 0 | 0 | 0 | 0 |
| kronoloji_bizans_r3b | 4 | 2 | 1 | 1 | 0 | 0 | 0 |
| kronoloji_bizans_r3c | 4 | 4 | 0 | 0 | 0 | 0 | 0 |
| kisiler_bizans_r3 | 3 | 1 | 2 | 0 | 0 | 0 | 0 |
| savaslar_bizans_r3 | 4 | 3 | 1 | 0 | 0 | 0 | 0 |
| **Toplam** | **31** | **21** | **7** | **2** | **1** | **0** | **0** |

Uydurma şüphesi yok; astronomik MÖ yıl hatası örneklemde ve tam taramada yok (aşağıda). Önemli sorunlar tek tek kayıt doğruluğunda değil, dosyalar arası tutarlılıkta ve künye/şema uyumunda.

## Örnekler

### kisiler_roma_r1a.js
1. **scipio-africanus** — iddia: doğum 236/235, ölüm 183/184 tartışmalı, f/t yazılmadı. Kaynak: OCD, CAH VIII², Livius XXI-XXX, Polybios (hiçbiri cilt/sayfa okunmamış, dosya bunu beyan ediyor). Açılan: arama özeti (OCD 3. bs. 2003: "born 236 or 235 BC, died c. 183"). Karar: **KISMİ** (yıl aralığı doğru ve tarih uydurulmamış, doğru davranış; ama atıf yapılan eserlerin sayfası yok, Livius.org sayfası 404).
2. **cicero** — iddia: f -0105-01-03 (3 Ocak MÖ 106), t -0042-12-07 (7 Aralık MÖ 43). Açılan: livius.org Cicero sayfası 404; IEP (iep.utm.edu) ve genel arama: "born 3 January 106 BC … died 7 December 43 BC". Astronomik çeviri doğru (-0105 = MÖ 106, -0042 = MÖ 43). Karar: **TEYİT** (zayıf: atıf yapılan Plutarkhos/Appianos açılmadı, IEP bağımsız).
3. **agrippa** — iddia: t -0011 (MÖ 12), doğum 64/63. Açılan: https://www.livius.org/articles/person/vipsanius-agrippa/ — başlık "64/63-12 BCE". Karar: **TEYİT**.
4. **diocletianus** (son kayıt) — iddia: donem "MS 245 – MS 313", f/t yazılmadı. Açılan: https://www.livius.org/articles/person/diocletian/ — "22 December 245", "3 December 313", "20 November 284", "1 May 305". Karar: **TEYİT** (kayıt Livius'a birebir uyuyor). Ama aynı `id:"diocletianus"` R2a'da t:"311" ile var; bkz. R2a [0].

### savaslar_roma_r1b.js
5. **Herakleia muharebesi** t -0279-01-01 (MÖ 280). Kaynak: Plutarkhos, Pyrrhos 16-17 + CAH VII.2. Açılan: LacusCurtius Plutarch, Pyrrhus — "bölüm 16-17, 21, 25'te yıl ya da konsül adı geçmiyor". Yıl (MÖ 280) literatürle uyumlu ama Plutarkhos yılı dayanak olarak taşımıyor. Karar: **KISMİ** (yıl doğru, atıf yıl kaynağı değil; CAH açılmadı). Aynı örüntü Asculum ve Beneventum satırlarında da var.
6. **Cannae** t -0215-08-02 (2 Ağustos MÖ 216). Açılan: livius.org Cannae sayfası 404; arama: Macrobius (Quadrigarius'a atıfla) "ante diem IV Nonas Sextilis" = 2 Ağustos, Roma takvimi mevsimden haftalarca ileri. Astronomik çeviri doğru. Kayıt bunu kaynak alanında beyan ediyor. Karar: **TEYİT** (gün geleneksel Roma takvimi günü, beyanlı).
7. **Carrhae** t -0052-01-01 (MÖ 53), gün yok beyanlı. Plutarkhos Crassus 20-31, Cassius Dio XL.21-27 açılmadı; yıl MÖ 53 genel literatürle uyumlu; gün uydurulmamış. Karar: **TEYİT** (zayıf: birincil metin açılmadı).
8. **Châlons** t 0274-01-01. Açılan: arama özeti (DIR Tetricus I sayfası + Eutropius IX.13): "apud Catalaunos, 274 başı". Karar: **TEYİT** (arama özeti; Eutropius metni doğrudan okunmadı).

Ek tarama: MÖ yılların tamamı (Aegates -0240 = MÖ 241, Pharsalos -0047 = MÖ 48, Thapsus -0045 = MÖ 46, Actium -0030 = MÖ 31, Pydna -0167 = MÖ 168) tutarlı. Pharsalos (9 Ağustos), Thapsus (6 Nisan) ve Aegates (10 Mart) günleri düzeltilmemiş Roma takvimi günüdür ve kaynak alanında beyanlıdır. Julian'a çevrilmediği için haritada "Jülyen" gün olarak görünürse Pharsalos'ta yaklaşık 5-6 hafta fark olur (kayıt "Haziran başı" diyor).

### kisiler_roma_r2a.js
9. **diocletianus** (ilk kayıt) — iddia: t:"311" (ölüm), donem 284-305. Kaynak alanında Livius sayfası okundu denmiş. Açılan: Livius "3 December 313: natural death". Kayıt kendi `not`unda ÇELİŞKİ'yi beyan ediyor ("hakem kararı bekler"). Karar: **ÇELİŞKİ** (beyanlı ama çözülmemiş; aynı id'li R1a kaydı 313 diyor, iki dal birleşince `kisiler`de yinelenen id ve çelişkili ölüm yılı doğar). Ayrıca t:"311" 3 haneli (aşağıya bkz.).
10. **valentinianus3** — iddia: 2 Temmuz 419 doğum, 23 Ekim 425 cülûs, 16 Mart 455 ölüm. Açılan: https://www.livius.org/articles/person/valentinian-iii/ — üç tarih birebir. Karar: **TEYİT**.
11. **odoacer** — iddia: 23 Ağustos 476 kral ilânı, 15 Mart 493 ölüm. Açılan: arama (Britannica Odoacer + Excerpta Valesiana): 23 Ağustos 476 ve 15 Mart 493 ile uyumlu; Livius sayfası 404; Excerpta Valesiana II LacusCurtius metni açılmadı. Kayıt kendi notunda "tarihler teyitsiz" diyor. Karar: **KISMİ**. Ek: `devlet:"italya-krallik"` `devletler.js`te YOK (dosya başlığı Germen devletlerinin "serbest metin" olduğunu söylüyor ama alan yine `devlet`).
12. **theoderik-dogu-got** — iddia: f 454, t 526 (30 Ağustos), 15 Mart 493'te Odoacer'i öldürdü. Livius sayfası 404; akademik sayfa açılamadı; kaynak alanındaki Heather/Wolfram/CAH sayfa vermiyor. Karar: **AÇILAMADI** (çekilemedi ≠ yok; yıllar ve gün genel literatürle uyumlu). `dogu-got` devletler.js'te VAR.

### kronoloji_bizans_r3a.js
13. **Rufinus öldürüldü, 0395-11-27** — Açılan: LacusCurtius Bury, bölüm 5A: "his body, pierced with wounds, fell to the ground (November 27, A.D. 395)". Karar: **TEYİT**.
14. **I. Anastasios taçlandırıldı, 0491-04-11** — Açılan: Bury 13A: "The officials dressed in white gathered in the Consistorium on the following day (April 11)"; aynı sayfada Zenon'un ölümü "(December 10, 491)" olarak okunuyor (Bury bölüm 12: 9 Nisan 491) — LacusCurtius metninde tutarsızlık, kayıt `ic_not`ta bunu beyan edip yalnız 11 Nisan'a dayanmış. Karar: **TEYİT** (beyan dürüst).
15. **Nika, Hypatios ilan, 0532-01-18** — Açılan: Bury 15B: "Sunday, January 18, 532"; Hypatios ve Pompeius "executed on the following day". Karar: **TEYİT**.
16. **Ekthesis 0638-01-01** — Açılan: TDV Herakleios: "638 yılında 'ekthesis' adıyla tanınan bir ferman". Karar: **TEYİT** (yıl; `YYYY-01-01` + "(yıl)" beyanı).

### kronoloji_bizans_r3b.js
17. **II. Konstans tahta çıktı 0641-01-01** — TDV Bizans: "II. Konstans (641-668) hâkim oldu". Karar: **TEYİT** (yıl).
18. **753 konsili** (b: "İstanbul'da ikonoklazmı destekleyen konsil") — kaynak Bury 1889 tablosu 753; kayıt `ic_not`ta 754 ile ÇELİŞKİ beyan ediyor. Açılan: TDV Bizans maddesi konsili anmıyor; arama özeti: Hieria Konsili Şubat-Ağustos 754 (10 Şubat 754'te açıldı). Karar: **ÇELİŞKİ** (beyanlı; atlas yıl yanlış sayılmalı, ikinci akademik kaynak (Treadgold/ODB) bulunmadan 753 kalmasın). Güncel literatür 754.
19. **Dazimon 0838-07-22** — Açılan: TDV Bizans: "Dazimon (Kazova) denilen yerde … Bizans ordusunu yenerek (22 Temmuz)". Kayıt Bury 1912'nin gün itirazını beyan ediyor. Karar: **TEYİT** (TDV günü; itiraz beyanlı). Not: kayıt b/d'sinde "Theophilos Afşin'in ordusuna karşı savaştı" yazıyor, sonuç (Bizans yenildi) yazılmamış, TDV yenilgiyi söylüyor.
20. **III. Mikhail öldürüldü 0867-09-23** — gün Bury 1912 ekinden (açılamadı), yıl TDV'de (867) teyit. Aynı olay R3c[0]'da `867-01-01` olarak ikinci kez var (bkz. ortak bulgular). Karar: **KISMİ** (yıl çift teyit, gün tek kaynak ve ben okuyamadım).

### kronoloji_bizans_r3c.js
21. **867-01-01 III. Mikhail/Basileios** — TDV Bizans: "III. Mikhail'i öldürerek (867) Bizans tahtına çıkan … Basileios". Karar: **TEYİT** (yıl). Sorun: aynı olay R3b[28]'de 23 Eylül 867 ile var ve burada ic_not "gün yalnız Vikipedi'de" diyor (R3b Bury'den gün veriyor); iki dal birleşince aynı olay iki kez ve iki hassasiyetle çıkar.
22. **Pankaleia 0978-06-19** — Açılan: roman-emperors.sites.luc.edu/basilii.htm: "the first at Pankaleia on June 19, 978, which Sclerus won". Karar: **TEYİT**. (Aynı sayfada 24 Mart 979 ve Abydos 13 Nisan 989 de birebir uyuyor.)
23. **1001 Fâtımî barışı** — TDV Bizans: "1001 yılında Mısır Fâtımî hilâfeti ile imzaladığı anlaşma"; Holmes DIR: "a peace which lasted without serious rupture from 1001 to 1016". Karar: **TEYİT** (iki bağımsız kaynak, yıl).
24. **Aleksios isyanı 1081-02-14** — Açılan: DIR Nicephorus III (Maynard): "rebelled on 14 February 1081"; "On 1 April 1081, Alexius arrived at Constantinople". Karar: **TEYİT**.

### kisiler_bizans_r3.js
25. **theodosios-ii** — 28 Temmuz 450, omurga yaralanması. Kayıt Bury 1889'a atıf; ben Bury 1923 LacusCurtius bölüm 7'yi açtım: "Theodosius died on July 28, A.D. 450, of a spinal injury caused by a fall from his horse". Karar: **TEYİT**.
26. **konstantinos-iv** — 668-685; 7 Kasım 680 – 16 Eylül 681 konsil; 685 ölüm. Bury 1889 (archive.org) açılmadı; konsil tarihleri Britannica/Schaff arama sonuçlarıyla uyumlu; 685 genel literatürle uyumlu. Karar: **KISMİ** (tarihler doğru, atıf yapılan kaynak doğrudan okunmadı).
27. **zoe-bizans** — t 1050, "IX. Konstantinos 1054'e kadar yaşadı". Kaynak Finlay (19. yy). Açılan: Britannica/ODB arama özeti: Zoe 1050'de öldü, IX. Konstantinos 1055'te öldü. Karar: **KISMİ** (1050 doğru; `not`taki 1054 yanlış, kayıt kendi `ic_not_t`'sinde ayrışabileceğini söylüyor; Finlay 1877 tarihli ve zayıf/eski kaynak, TDV/ODB/Treadgold tercih edilmeli).

### savaslar_bizans_r3.js
28. **Daras 0530** — Açılan: Bury 1923 bölüm 16: Dara muharebesi 530, "the first defeat experienced by the Persians for a long time past". Karar: **TEYİT** (yıl; gün yok, `kesinlik:"yil"`).
29. **İstanbul kuşatması 674-678** — TDV İstanbul: "Büyük taarruz, 674'te muazzam bir donanmanın … kuşatmasıyla başladı ve 678'e kadar sürdü". Karar: **TEYİT**.
30. **Verbitsa/Pliska 0811-07-26** — kaynak Bury 1912 s.343-345 (açılmadı). Arama: Verbitsa geçidinde 26 Temmuz 811 şafağı tuzak, Nikephoros öldü; sonuçlar Vikipedi ağırlıklı. Karar: **KISMİ** (gün genel literatürle tutarlı, atıf yapılan akademik metin okunamadı). Not: sonuç Bizans için yenilgi, `galip:"birinci-bulgar"` doğru.
31. **Malazgirt 1071-08-26** — Açılan: TDV Malazgirt Muharebesi: "27 Zilkade 463 (26 Ağustos 1071) Cuma". Karar: **TEYİT**.

## Dosyalar arası ve şema bulguları (tam taramadan; örneklem dışı)

- **Yinelenen kişi id'si:** `diocletianus` R1a [24] ve R2a [0]'da iki ayrı kayıt (R1a: f/t yok, donem 245-313; R2a: t:"311"). `kisiler.js`e birleşince `id` çakışır ve ölüm yılı çelişir.
- **Üç haneli yıllı `t`:** R3c'de 18/39 kayıt `"t":"867-01-01"` biçiminde (sıfırsız), R3a/R3b ise `"0395-11-27"`. R2a `t:"311"` da dört haneli değil ve kişi şemasında R1a `-0043-03-15` biçimi var. Biçim denetleyici/ayrıştırıcıda sorun çıkarabilir (denetle.py çalıştırılmadı).
- **Akroinon yılı iç çelişki:** R3b[12] 740 (TDV), R3 savaşlar[8] 739 (Bury 1889). Literatür 739/740. İki kayıt aynı olayı farklı yılda veriyor.
- **Geçersiz `devlet`/`taraflar` id'leri (devletler.js'e karşı sınandı):** `ostrogot` (R3a taraflar; doğru id `dogu-got`), `hun`, `italya-krallik`, `Vizigotlar`, `Vandallar` (R2a; `vizigot` ve `vandal` mevcut). Büyük/küçük harfli ve serbest metin değerler `devlet:` alanında.
- **`devlet` alanı eksik:** R3b ve R3c kayıtlarının hiçbirinde `devlet:"bizans"` yok (R3a'da var).
- **Aynı olay iki dilimde:** III. Mikhail ölümü R3b[28] (23 Eylül 867) ve R3c[0] (867-01-01).
- **MÖ astronomik yıl:** taranan bütün R1a/R1b MÖ kayıtları doğru (-N+1). Hata yok.

## Ölçülemeyen

- Livius.org sayfaları Cannae, Cicero, Scipio Africanus, Odoacer, Theoderic: 404 (URL tahmini yanlış olabilir).
- Bury 1889 (archive.org) ve Bury 1912, CAH, OCD, PLRE, Finlay: açılmadı (kaynak alanlarında yerel kopya yolu var, bu makinede yok); Bury 1923 LacusCurtius bölümleri vekil olarak kullanıldı.
- Britannica Hieria sayfası 403; 754 yılı arama özeti ve zayıf kaynaklardan (Vikipedi dâhil), akademik teyit (ODB/Treadgold) okunmadı.
- Verbitsa 26 Temmuz, Odoacer/Theoderic günleri ve Châlons 274 yalnız arama özetiyle desteklendi.
- `py arac/denetle.py` çalıştırılmadı (görev kapsamı dışı).
