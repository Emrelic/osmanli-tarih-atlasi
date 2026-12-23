# Ağır 5 aday: kronoloji önerisi (KASA, 23 Aralık 2026)

Yalnız öneri; `data/` değişmedi. Ölçüt: harita kırılma günü = fiilî egemenlik/denetim değişimi; imza, ilan,
referandum, yürürlük, tanıma ayrı maddedir. `kimlik` yazılmaz (araç verir). TDV bu turda denenmedi (görev notu: bu makineden 403).

**Ön bulgu:** ilk turdaki "madde yok" hükmü 5 adayın 4'ünde yanlış (betik `KRONOLOJI_*` ve künye
kronolojisini taramıyordu). Gerçekten maddesiz olan yalnız Tuva.

## 1. Paris Barış Antlaşması, 10.02.1947 (Macaristan ↔ Çekoslovakya)

| Ne | Gün |
|---|---|
| İmza | 10.02.1947 |
| Yürürlük (hukukî) | 15.09.1947 |
| Üç köyün fiilen teslimi (Dunacsún, Horvátjárfalu, Oroszvár) | 15.10.1947 |
| Güney Slovakya'nın geri kalanı fiilen Çekoslovak | 1945 (atlas 04.04.1945) |

Kaynaklar (ikisi de okundu):
- UNTS c. 41, no. 644, s. 135 vd.: md. 1/4(a) Viyana Hakemliği yok sayılır; 4(c) üç köy bırakılır; "Came into
  force on 15 September 1947". https://treaties.un.org/doc/Publication/UNTS/Volume%2041/v41.pdf
- Gábor Hollósi, "Activities and Agreements of the Hungarian-Czechoslovakian Boundary Commission (1947-1949)",
  *Central European Papers* 7/2 (2019), s. 47-58: köyler 15.10.1947'de işgal edildi/teslim alındı.
  https://www.cep.slu.cz/pdfs/cep/2019/02/03.pdf

Mevcut: `m-029931` (macaristan-halk künyesi, kaynak "Britannica 'Hungary'"). Metni "1938 öncesi sınırlarına
döndü" diyor; Çekoslovakya sınırında üç köy istisnadır. Kaynağa UNTS eklenmeli, istisna yazılmalı.

Öneri (`data/kronoloji_sinir_halef_1923_2000.js`):

A) `t:"1947-02-10"`, `tur:"antlasma"`, `devlet:"cekoslovakya"`, taraflar cekoslovakya + macaristan-halk
- b: "Paris Barış Antlaşması: Viyana Hakemliği yok sayıldı; Bratislava güneyindeki üç köy Çekoslovakya'ya bırakıldı"
- kaynak: UNTS 41 no. 644 md. 1/4 · ic_not: "Yürürlük 15.09.1947; teslim 15.10.1947. Güney Slovakya'nın fiilî
  devri 1945'tedir, bu madde hukukî teyittir."

B) `t:"1947-10-15"`, `tur:"toprak-kazanc"`, `devlet:"cekoslovakya"`
- b: "Çekoslovakya Dunacsún, Horvátjárfalu ve Oroszvár köylerini teslim aldı"
- kaynak: Hollósi 2019, s. 47-48; UNTS 41 md. 1/4(c) · ic_not: "Sonraki adlar Čunovo, Jarovce, Rusovce."

Harita: yeni yerleşim gerekmez. Üç köy küçük (aynadaki sayı 62 km²; ikincil, teyitsiz) ve atlasta noktası yok;
en yakın peteğe (Bratislava/Somorja) emiliyor, 1945-47 arasında Çekoslovak boyanmaları küçük bir yaklaşıklık.
Kassa, Komárom, Léva, Uyvar, Fülek, Šamorín kırılmaları (1945) değişmez.

## 2. Bükreş Antlaşması, 07.05.1918 (Romanya ↔ İttifak; Dobruca)

Madde VAR: `m-017310` (`data/kronoloji_cok_1dunya_a.js`). Yeni madde gerekmez; iki düzeltme önerilir.

**Neden 07.05.1918'de kırılma yok (ve olmamalı):**
1. Antlaşma hiç yürürlüğe girmedi: Parlamento onayladı, Kral imzalamadı (Cain 2022, s. 247). Compiègne
   mütarekesi md. XV antlaşmadan vazgeçirdi (aynı yazı, dipnot 18 çevresi).
2. Fiilî denetim 1918'de değil 1916 işgalinde değişti; 1918 sonunda Dobruca Selanik mütarekesi uyarınca hâlâ
   Bulgar idaresindeydi (Cain 2022, s. 247-250).
3. Atlas bu fiilî dönemi hiç işlememiş: Silistre, Hacıoğlupazarcığı, Balçık, Tutrakan, Köstence, Mecidiye
   çevresi 1916-1919'da `isg:` taşımıyor (ölçülen: Silistre, Köstence, Tulça, Mangalya, Balçık, Dobrich,
   Tutrakan `isg` boş).

Kaynaklar:
- Antlaşma metni, md. 10 (Güney Dobruca ve kuzeyin bir şeridi Bulgaristan'a; kalanı İttifak'a ortak):
  firstworldwar.com İngilizce metni, Library and Archives Canada arşiv kopyası (yalnız sayfa özeti okundu).
  https://bac-lac.wayback.archive-it.org/web/20171107152626/http://firstworldwar.com/source/bucharest1918ch3.htm
- Daniel Cain, "Citoyenneté, ethnicité et droits politiques dans la Grande Roumanie : le cas de Dobroudja
  (1919)", *Revue des Études Sud-Est Européennes* LX (2022), s. 245-265 (okundu).
  https://revista.acadsudest.ro/sites/default/files/sites/default/files/articole/2022_12_Cain.pdf

Öneri (`m-017310`):
- d: "onaylanmadı" cümlesi YANLIŞ görünüyor. Yerine: "Romanya Parlamentosu onayladı, ancak Kral Ferdinand
  imzalamadığı için antlaşma yürürlüğe girmedi; Dobruca'ya ilişkin 10. maddesi hukuken uygulanmadı."
- kaynak'a Cain 2022 eklensin. `toprak:true` yeniden değerlendirilsin (hukukî toprak devri doğmadı).

Açık iş (öneri değil, araştırma): 1916 Bulgar/İttifak işgali maddesi ve `isg:` dönemleri. Şehir günleri bu turda
araştırılmadı; gün yazılmadı. 24.09.1918 Berlin protokolü (ortak bölgenin Bulgaristan'a devri) yalnız arama
özetinde görüldü: teyitsiz aday.

## 3. Kıbrıs'ın ilhakı, 05.11.1914

Madde VAR: `m-017013` (`data/kronoloji_ingiltere.js`), ayrıca künye maddeleri `m-028875`, `m-028876`.

| Ne | Gün |
|---|---|
| Fiilî Britanya idaresi | 1878 (atlasta `s: ingiltere` 04.06.1878'den) |
| İlhak (hukukî, tek taraflı) | 05.11.1914 |
| Türkiye'nin tanıması | Lozan md. 20 (imza 24.07.1923) |

Kaynaklar (birincil, bağımsız):
- *London Gazette*, 6 Kasım 1914, s. 9012: Cyprus (Annexation) Order in Council, 1914 (okundu).
  https://thegazette.co.uk/London/issue/28965/page/9012/data.pdf
- Lozan Antlaşması md. 20 (Wikisource'taki antlaşma metni; md. 21 uyrukluk).
  https://en.wikisource.org/wiki/Treaty_of_Lausanne/Part_I
- Akademik monografi (A. Varnava, *British Imperialism in Cyprus 1878-1915*, 2009): okunmadı.

Öneri: yeni madde yok. `m-017013`ün `kaynak:"ingiltere (TDV)"` alanı yukarıdaki iki metinle değiştirilsin;
ic_not: "Fiilî denetim 1878'den beri Britanya'da; 1914 hukukî statü değişimidir, Lozan md. 20 ile tanındı."
Harita: kırılma GEREKMEZ (fiilî denetim değişmedi).

## 4. Tuva (Uryanhay) Rus himayesi, 1914

Madde YOK (Tuva için ilk madde 14.08.1921, `m-017654`).

| Ne | Gün |
|---|---|
| II. Nikolay'ın "kabul" şerhi (karar) | 04.04.1914 Jülyen = 17.04.1914 |
| Yerinde ilan (fiilî başlangıç) | Haziran 1914 (Samdan) / Temmuz 1914 (Biçeldey); gün yok |
| Komiserlik yasası | 21.06.1914 (Samdan) |

Kaynaklar (ikisi de okundu):
- A. A. Samdan, "Усиление российского политического влияния и административная реформа в Туве",
  *Oriental Studies* 39/5 (2018). https://kigiran.elpub.ru/jour/article/download/1398/1653
- K. A. Biçeldey, *Новые исследования Тувы* 2014/3 (yazar Tuva eğitim bakanı; yıldönümü bildirisi, bu yanlılık
  notuyla kullanılmalı). https://nit.tuva.asia/nit/article/download/126/257/245

Öneri (`data/kronoloji_sinir_asya.js` ya da Rusya kronolojisi):

A) `t:"1914-04-17"`, `tur:"diplomasi"`, `devlet:"rusya"`
- b: "II. Nikolay Uryanhay'ın (Tuva) Rus himayesine alınmasını onayladı"
- gun: "17 Nisan 1914 (Jülyen 4 Nisan)" · kaynak: Biçeldey 2014; Samdan 2018
- ic_not: "Himaye gizli tutuldu, uluslararası antlaşmaya bağlanmadı (Samdan)."

B) `t:"1914-01-01"`, `sonra:[A]`, `tur:"toprak-kazanc"`, `devlet:"rusya"`
- b: "Rus himayesi Uryanhay yöneticilerine ilan edildi"
- gun: "Haziran-Temmuz 1914" · ic_not: "Ay çelişkisi: Samdan Haziran, Biçeldey Temmuz. Yıl hassasiyeti."

Harita (yalnız öneri): `Kızıl (Hem-Beldir, Belotsarsk)` `kur:1921-08-14`, oysa Biçeldey'e göre Belotsarsk 1914'te
himayenin sonucu olarak kuruldu. `kur` 1914'e çekilip `s: rusya` (BEYANLI: himaye, ilhak değil), 15.03.1917 ve
07.11.1917 zinciri eklenebilir; 1917-1921 arası ayrıca araştırılmalı. Atlasta 1921 öncesi Tuva noktası olmadığı
için bölge büyük olasılıkla komşu Rus peteklerine emiliyor (motor çıktısından ölçülmedi); 1911 öncesi Qing
dönemi için ayrı nokta gerekir.

## 5. İzlanda Cumhuriyeti, 17.06.1944

Madde VAR: `m-029740` (`devletler.js`, izlanda künyesi; kaynak "OH iceland").

| Ne | Gün |
|---|---|
| Egemenlik | 01.12.1918 (`m-017414`) |
| Referandum | 20-23.05.1944 |
| Cumhuriyet ilanı | 17.06.1944 |

Kaynaklar (okundu):
- Agnes Arnórsdóttir, "History of Iceland from 1944", nordics.info (Aarhus Üniversitesi), 2019.
  https://nordics.info/show/artikel/history-of-iceland-from-1944
- FRUS 1944 c. III, belge 909 (1 Haziran, İzlanda elçisinin notası: referandum 20-23 Mayıs) ve 910 (5 Haziran:
  cumhuriyet 17 Haziran'da kurulacak). İkisi de ilandan ÖNCE tarihli.
  https://history.state.gov/historicaldocuments/frus1944v03/d909 · .../d910

Öneri: ilan maddesi için yeni kayıt açma; `m-029740` kaynağına bu ikisi yazılsın. Kurala göre eksik olan
referandum maddesi (`data/kronoloji_cok_1923_1945.js`):
`t:"1944-05-20"`, `tur:"siyaset"`, `devlet:"izlanda"`, gun "20-23 Mayıs 1944",
b: "İzlanda halk oylaması Danimarka ile birliğin sona ermesini ve cumhuriyet anayasasını onayladı",
kaynak: FRUS 1944 III d909; Arnórsdóttir 2019,
ic_not: "Oran kaynaklarda farklı (FRUS ön sayım 97,36/95,06; nordics 99,5/95,04); metne yazılmadı."
Harita: kırılma GEREKMEZ (rejim değişikliği).

## Okunamayanlar
TDV (denenmedi; görev notu: bu makineden 403) · Library of Congress Bevans PDF (403) · AustLII ATS 1948/2 (403) · RUDN dergisi (403) · Aberdeen
deposu, Xypolia (403) · core.ac.uk, *Balcanica* Dobruca makalesi (403) · De Gruyter *Modi* (405) ·
1914-1918-online (zaman aşımı) · Varnava (açık erişim bulunamadı). Hiçbiri dolanılmadı.
