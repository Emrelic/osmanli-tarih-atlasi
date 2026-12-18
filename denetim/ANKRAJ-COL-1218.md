# Üç kasıtlı boşluk ankrajı — sahiplik değerlendirmesi (18 Aralık 2026)

Ölçüm yeri: C:\atlas\.claude\worktrees\emrelic-ankraj-1218 (yalnız okundu). Dil ölçüsü: "okundu" = metni gerçekten okudum
(pdftotext ile metin katmanı); "özet" = arama özeti, teyit değil; "okunamadı" = 403/500/görüntü, aşılmadı.
Mesafeler benim hesabım (düz çizgi, enlem düzeltmeli) — kaynak değil, geometri.

## Ortak bulgu
Üç noktanın üçü de bir hattın 2-35 km yanında ve petek hücresi 130-150 km'lik hat boyunca öbür yakaya geçiyor
(tasma.tsv). Tek `s:` sahibi, boşluğun yerine "yanlış yakada yanlış sahip" koyar: delik başka bir devletin rengiyle
dolar. Bu yüzden A (sahip yaz) yalnız geometrisi net olan Vâdî Sirhân'da, ayrı bir karşı noktayla önerildi.

---

## 1) Rub'ul Hâlî güneybatısı (yerlesimler_h2_afrika.js:740; 18.800 N 52.300 E; bos:devletsiz)

**Karar: B — emekli et (yaşam penceresini 1992-12-27'de kapat); `s:` YAZMA.** 2000 için "sahibi Umman" hukuken doğru,
ama sahip yazmak yanlış yakaya taşıyor. Fiilî idare iddiası: C (kaynak çıkmadı).

Gerekçe:
- Hukuk: nokta Umman kamasındadır. Üçlü nokta 19°N 52°E. Suudi–Umman hattı (19N 52E → 20N 55E ...) noktanın ~31,5 km
  kuzeyinde; Umman–Yemen 1992 hattı (19N 52E → 17°20'59" N 52°46'55.8" E ...) noktanın ~19,7 km batısında; Suudi–Yemen
  2000 hattı üçlü noktadan BATIYA gider, noktaya hiç dokunmaz. Yani nokta Umman toprağıdır ve Umman beklenen yaka.
- Ama hücre hem Suudi (tsv 175: 152 km, 275: 35 km) hem Yemen (275: 41 km, 160: 130 km) yakasına geçiyor.
  "umman" yazılırsa tsv'deki Umman satırları (155, 145 = 300) düzelir, Suudi+Yemen satırları (885) delik yerine
  Umman rengi olur — yanlışlık sürer, yalnız rengi değişir. Net kazanç yok.
- Üç taraflı sınır: üçlü nokta 22 km uzakta. Tek sahip "devletsiz" yazmak da, "umman" yazmak da yanlış.
- Önceki dönem: 1990-92 öncesi Rub'ul Hâlî güneybatısı gerçekten sınırsızdı (DoS bülteni: 1992 hattı eski "British
  administrative line"ın biraz doğusunda; 1934 Taif bu kesimi bırakmıştı). Boşluk beyanı o devir için meşru.
  Sorun yalnız anlaşmalardan SONRA: her komşunun hattı artık hukuken belli, hat kayıtları (d2000-*, k17-umman-yemen)
  zaten kesiyor.
- Önerilen düzenleme (`kd:` yaşam penceresi, Dir'iye/Riyad kayıtlarındaki kalıpla): `kd:[{f:"1281-01-01",t:"1992-12-27",k:0,m:null}]`.
  1992-12-27 = Umman–Yemen onay belgelerinin Maskat'ta mübadelesi (DoS 1993; Umman 20.12.1992, Yemen 31.10.1992 onayı).
  Suudi–Umman hattı daha önce yürürlükte (onay mübadelesi Riyad 21.05.1991), yani son hat 27.12.1992'de tamam.
  UYARI: CLAUDE.md "motor `kd:`yi okumaz" diyor — `kd:` yalnız denetim/ömür kaydı. Motorda emeklilik için noktanın
  GİRDİDEN çıkarılması (silinmesi) gerekir; bu, koşu ve BEKLENEN_SAHIPSIZ tavanını (−1) gerektirir. Bu bir üretim
  kararı, ben yazmadım.
- İsteğe bağlı A satırı (YALNIZ Emre sahip yazmayı bilerek seçerse; ben önermiyorum):
  `s:[{f:"1992-12-27",d:"umman",kaynak:"US Dept of State, Geographer, Guidance Bulletin No. 9 (2 Nisan 1993): Umman–Suudi 1990 anlaşması ve Umman–Yemen 1 Ekim 1992 anlaşması hatları; nokta iki hattın arasındaki Umman kamasındadır. BEYANLI: tek yerleşim tanıklığı değil, geometri."}]`
  (devletler.js: umman 1624-01-01..; BOYALAR'da var; node sınaması: künye uygun.)

Tarihler ve çelişki:
- Suudi–Umman anlaşması: DoS Guidance Bulletin No. 9 (okundu) **20 Mart 1990**; UNTS vol. 1774 (A-30250), BAE bildirimi
  (okundu) **21 Mart 1990**; Vikipedi 21 Mart ("Hafr el-Batın") — Vikipedi dayanak değil. İKİ OKUNMUŞ KAYNAK ÇELİŞİYOR;
  hakem sırası: BAE bildirimi UN belgesidir ama ikincil (Suudi/Umman metnine atıf), DoS Geographer da ikincil.
  Üçüncü bağımsız kaynak (anlaşma metni, UNTS I-30250 Umman–Suudi) okunamadı. Tarih seçilemedi → yazılırsa "20/21 Mart
  1990 (çelişki, ic_not)". Onay mübadelesi 21 Mayıs 1991 (DoS, okundu), BM'ye tescil 29 Temmuz 1991 (DoS).
- Umman–Yemen: imza 1 Ekim 1992 (DoS okundu; ecolex/UN özeti aynı [özet]); onay mübadelesi 27 Aralık 1992 (DoS okundu).
- Suudi–Yemen Cidde Antlaşması: **12 Haziran 2000** imza (al-bab.com çeviri okundu: "10/3/1321 H = 12/6/2000";
  DoS Bülteni No. 21 okundu); parlamento onayı 26 Haziran 2000 (DoS); Suudi Ümmü'l-Kurâ kararı 7 Temmuz 2000 [özet];
  yürürlük günü kaynakla teyit edilemedi. Segment 2 "previously borderless", Nokta 1 = Umman–Suudi–Yemen üçlü noktası
  19°N 52°E (DoS 21, okundu); Umman bu üçlü noktayı önceden kabul etmişti (DoS 21).

Kaynak listesi:
- OKUNDU: US Dept of State Office of the Geographer, Guidance Bulletin No. 9 (Umman/Suudi ve Umman/Yemen, 2 Nisan 1993) — data.geodata.state.gov (taranmış PDF, pdftotext metin katmanı okundu);
  Guidance Bulletin No. 21 (Suudi–Yemen, 5 Şubat 2001) — aynı yer; UNTS vol. 1774, A-30250 (BAE'nin 20 Nisan 1994 beyanı, 21.03.1990 geçer);
  Cidde Antlaşması metni (İngilizce çeviri) — al-bab.com/treaty-jeddah-2000.
- ÖZET (teyit değil): Vikipedi mirror'ları; UN/ecolex arama özetleri (Umman–Yemen yürürlük 27.12.1992); MEES arşiv; UPI 1995.
- OKUNAMADI: UN LOS OMN-YEM1992IB.PDF (403), YEM-SAU2000IBT.PDF (403), faolex bi-159300 (403); TDV (bu nokta için aranmadı: TDV bu
  anlaşmaları kapsamaz). IBS (library.law.fsu.edu LimitsinSeas listesi) Umman/Suudi/Yemen çalışması içermiyor.
- Not: TDV, hakemli dergi veya akademik yayınevi okunamadı → tek bir "iki bağımsız akademik kaynak" teyidi yok; ama hat
  verisi iki devlet-yayını + antlaşma çevirisinden oluşuyor.

---

## 2) Cebel Ûveynât (yerlesimler_h2_afrika.js:905; 21.870 N 25.020 E; bos:devletsiz; "Mısır-Libya-Sudan üçgeni")

**Karar: B — emekli et (`kd:` t = 1899-01-19); `s:` YAZMA.** Sahip yazma = C (yazılamaz): nokta tam üçlü noktanın yanında,
koordinatı kaynaksız (±2 km hatayla yakası değişir).

Gerekçe:
- IBS No. 10 (okundu): Mısır üçlü noktası 22°N 25°E, "Jabal 'Uweinat'te"; Libya–Sudan sınırı 25°E meridyeni, 138 mil
  kuzey kesimi dağlardan geçer. IBS No. 18 (okundu): 22°N paraleli; Libya üçlü noktası 22N 25E, 1925 Mısır–İtalyan
  Anlaşması ile belirlendi (gün yazılmamış).
- Nokta 21.870 N 25.020 E: üçlü noktanın 14,5 km güneyi; 25°E meridyeninin 1,9 km doğusu → Sudan yakasında, ama 2 km
  payla. Yani Libya'ya 2 km, Mısır'a 14,5 km. Atlasın kendi koordinatı kaynaksız; ±2 km belirsizlik hükmü çevirir.
- tsv: 6 satır, 4 farklı hat (egy-sud, egy-lby, lby-sud, lby-tcd). "sudan-cumhuriyeti" yazmak Libya (265: 17 km) ve
  Mısır (175: 167 km, 165: 156 km, 100: 111 km) yakasını Sudan boyar → delikten kötü.
- 1899-01-19'dan önce (tarih): Anglo-Mısır Sudan Antlaşması "22. paralelin güneyi = Sudan" der (IBS 18, okundu);
  nokta 22°N'nin güneyi → 1899-01-19'dan beri Anglo-Mısır Sudan'ı, 1956-01-01'den Sudan Cumhuriyeti (devletler.js:
  ingiliz-sudani 1899-01-19..1956-01-01; sudan-cumhuriyeti 1956-01-01..). 25°E'nin doğusu olduğundan 1934 Roma
  anlaşması (20 Temmuz 1934, IBS 10 okundu) Sarra Üçgeni'ni İtalya'ya verirken noktayı değiştirmez. Yani hukuken tek
  sahip bulunabilir (ingiliz-sudani → sudan-cumhuriyeti), AMA yalnız 2 km marjla; bu yüzden C/B.
- 1899-01-19 öncesi: Mehdî Devleti dönemi iddiası kaynakla okunamadı; boşluk beyanı kalır (devletsiz).
- Önerilen: `kd:[{f:"1281-01-01",t:"1899-01-19",k:0,m:null}]` + noktanın girdiden çıkarılması (motor `kd:`yi okumaz,
  Rub'ul Hâlî'deki uyarı aynen geçerli; BEKLENEN_SAHIPSIZ −1).
- Üç taraflı sınır: üçlü nokta hücrenin içinde; hiçbir tek `s:` üç hat için doğru değil. "Ayrı nokta" bile (her
  devletin kendi yakasında) ancak üçlü noktadan ≥15 km uzakta güvenle konabilir ve yerleşim tanıklığı olmadan eklenemez
  (tarih uydurma / çıkarım yasağı).

Tarihler:
- Anglo-Mısır Antlaşması: 19 Ocak 1899 (IBS 18, IBS 10, okundu); 22°N paralel. Sarra: Roma, 20 Temmuz 1934 (IBS 10/18 okundu;
  Vikipedi aynı [özet]). Mısır–İtalya 1925 anlaşması: 6 Aralık 1925 (lawsociety.ly özeti [özet]; IBS "1925 Accord"; Mısır
  onayı 1932-33 [özet]) → gün için tek özet; yazılırsa "gün teyitsiz". Sudan bağımsızlığı 1 Ocak 1956 (IBS 10, okundu).
  Not: görev metnindeki "1919 İngiliz-İtalyan" Uweinat için KAYNAKTA YOK (1919 = Fransız–İngiliz Chad/Libya sözleşmesi,
  8 Eylül 1919, 19°30'N 24°E; Uweinat'a dokunmaz). "1902 idarî hat" Mısır–Sudan 22°N'nin DOĞU kesimini (25°E'ye değil) etkiler
  (25 Temmuz 1902 arrete/4 Kasım 1902 karar, IBS 18, okundu) — Uweinat'ı etkilemez.

Kaynak listesi:
- OKUNDU: IBS No. 10, Libya–Sudan Boundary, 16.10.1961 (library.law.fsu.edu/Digital-Collections/LimitsinSeas/pdf/ibs010.pdf);
  IBS No. 18, Sudan–Egypt (UAR), 27.07.1962 (…/pdf/ibs018.pdf).
- ÖZET: lawsociety.ly 1925 Mısır–İtalya (6.12.1925); Vikipedi Libya–Sudan/Egypt–Sudan/Sarra (dayanak değil); Cambridge Libyan Studies sonuç listesi.
- OKUNAMADI: Brill/Cambridge makaleleri (açılmadı); TDV 'Sudan'/'Libya' (aranmadı; kaynak sırası ① boşluk: TDV hat anlaşmalarını vermez).
  Hakemli dergi/akademik yayınevi teyidi ALINAMADI.

---

## 3) Vâdî Sirhân (yerlesimler_seyrek.js:112; 31.000 N 37.800 E; bos:kabile)

**Karar: A (iki parçalı) — Suudi `s:` + Ürdün yakasına AYRI karşı nokta; yalnız 1965-11-07'den itibaren. Öncesi (1925-1965)
ve Osmanlı dönemi boşluk olarak kalır (C, ikinci kaynak çıkmadı).**

Bu üç nokta içinde geometrisi en net olan. Tek `s:` yazmak Ürdün yakasını (tsv: 355 → 132 km, 29.97N 37.1E → 32.04N
38.96E) Suudi boyar; bu yüzden karşı nokta şart.

Gerekçe ve ölçüm (IBS No. 60, Jordan–Saudi Arabia Boundary, 30 Aralık 1965, okundu, s.3 ve s.6):
- 9 Ağustos 1965 Amman anlaşması, 7 Kasım 1965'te yürürlüğe girdi (IBS 60: "signed in Amman on August 9, 1965; came into
  force on November 7, 1965"; ayrıca özette "signed on August 10, 1965" geçer — IBS'in kendi iç tutarsızlığı; UN kaydı
  [özet] 4 Kasım 1965 yürürlük diyor → yürürlük günü ÇELİŞKİLİ: 4 / 7 Kasım 1965; imza günü 9 / 10 Ağustos). Bu yüzden
  aşağıdaki `f:` gününü ben "1965-11-07" yazdım ama UN Treaty Series'in tam metni (vol. 2710 I-47974, 3017 I-52457 —
  2007/2010 kaydı) okunamadı/okunmadı; gün teyidi yarım. Çözüm: ya 1965-11-07'yi "IBS 60'a göre" beyanla yaz
  (çelişki ic_not) ya da yılsa 1965-01-01 değil, "gün teyitsiz" notuyla 1965-11-07 bırak.
- Hat: TP2 (39E 32N) → TP3 (37E 31°30'N) → TP4 (38E 30°30'N) → TP5 (37°40'E 30°20'N). 31.0N'de TP3–TP4 doğrusu 37.50E'dedir.
  Nokta (37.80E) bu doğrunun ~21,7 km DOĞUSUNDA = Suudi yakası. (1925 Hadda hattı 31.0N'de ~37.29E, nokta ~41 km doğuda:
  yani 1925'ten beri de Necid/Suud yakası.)
- Hadda (2 Kasım 1925, IBS 60 okundu, Madde 1): "leaving all projecting edges of the Wadi Sirhan in Nejd territory".
- tarih zinciri: Kaf bölgesi 1925'te Necid'e verildi (IBS 60); Ürdün 1946'da bağımsız; Londra Antlaşması 22 Mart 1946
  (IBS 60) Hadda hatlarını güvenceye aldı; 1965 hattı öncekileri "iptal etti" (IBS 60) ama Irak üçlü noktası aynı kaldı.

Önerilen satırlar (node ile sınandı; künye tarihleri uygun; `d:`/`v:` yok, `kd:` ayrı):
```
{ ad:"Vâdî Sirhân", tur:"bolge", lat:31.000, lon:37.800, g:0, k:0, kasitli_bosluk:true, bos:"kabile",
  s:[{f:"1965-11-07",d:"suudi-arabistan",kaynak:"U.S. Dept. of State, Office of the Geographer, International Boundary Study No. 60 (Jordan-Saudi Arabia Boundary, 30 Aralık 1965), s.3-5: 9 Ağustos 1965 Amman anlaşması, 7 Kasım 1965'te yürürlüğe girdi; TP3 (37E 31°30'N) - TP4 (38E 30°30'N) doğrusunun doğusu Suudi tarafıdır; nokta bu doğrunun ~21,7 km doğusundadır. BEYANLI: nokta koordinatı geometrik olarak Suudi yakasında; ayrı nokta (Ürdün yakası) ile birlikte okunmalı."}] },
{ ad:"Vâdî Sirhân batısı (Ürdün yakası, sınır aynası)", tur:"bolge", lat:30.746, lon:37.455, g:0, k:0, kasitli_bosluk:true, bos:"kabile",
  s:[{f:"1965-11-07",d:"urdun-hasimi-krallik",kaynak:"IBS No. 60, aynı anlaşma; nokta TP3-TP4 doğrusunun ~21,7 km batısında (Ürdün yakası). BEYANLI GEOMETRİK DOLGU: yalnız Suudi noktasının petek taşmasını Ürdün sınırında dengelemek içindir; yerleşim tanıklığı değildir."}] },
```
- Karşı nokta, ankrajın hat üzerindeki aynasıdır (30.746 N 37.455 E, ~43 km): hat 30.746N'de 37.754E'dedir, 37.455 batısı =
  Ürdün (1925 hattında da Ürdün: 37.473 > 37.455, ama 1.5 km payla — o yüzden `f` 1965-11-07, öncesi yazılmadı).
  Bu hesap benim ve KAYNAKSIZDIR; satır "BEYANLI GEOMETRİK DOLGU" olarak yazıldı. Motorda 130 km'lik taşmayı gerçekten
  dengelediği ÖLÇÜLMEDİ (petek hücreleri benim elimde yok) — ancak bir koşuda doğrulanır. Doğrulanmazsa Suudi `s:` tek
  başına yazılmamalı (Ürdün yakası Suudi rengine döner); o durumda ankraj B'ye (boşluk) geri döner.
- Beyan: noktanın 1925 öncesi (Osmanlı, Reşîdî Hâil, Ruvale) sahipliği: TDV `dumetulcendel` (dosyadaki mevcut atıf; ben
  kendim OKUYAMADIM — islamansiklopedisi.org.tr 403 verdi) ve `necid` genel hükmü "devlet ortaya çıkmamıştır". TDV'de
  "Sirhân" maddesi arama sayfası 403 → bulunamadı değil, OKUNAMADI. Kaynak sırası ② … ③ (TTK) … denenmedi: bu iş
  için tarih öncesi boşluk beyanı değişmeden kalır.
- 1925-11-02 → 1965-11-07 arası: IBS 60 Hadda hattını okudum; nokta Necid yakasında, ama o devirde ÇÖL/Ruvale otlağında
  fiilî idare tartışmalı (anchor'un kendi `neden:`ı); ikinci bağımsız kaynak (UK Command 2566 metni api.parliament.uk 500;
  Katar Dijital Kütüphanesi arşivi yalnız [özet]; hakemli dergi bulunamadı) → C.

Kaynak listesi:
- OKUNDU: IBS No. 60, 30.12.1965 (library.law.fsu.edu/…/pdf/ibs060.pdf) — Hadda 1925 Madde 1, 1927 Cidde notları, 1946 Londra,
  1965 anlaşması + TP1-TP10 koordinatları.
- ÖZET: UN kaydı 1965 anlaşması (4 Kasım yürürlük?) ve 2007/2010 UNTS I-47974 / I-52457 (taranmış/okunamadı); Vikipedi Hadda;
  qdl.qa Coll 6/66 ve File 87/1926 arşiv parçaları (özet); api.parliament.uk Command 2566 (500 hatası).
- OKUNAMADI: TDV islamansiklopedisi.org.tr/arama/?q=sirhan (403); TDV dumetulcendel (403); UNTS vol. 2710/3017 metni (görüntü, okunmadı).

---

## Özet tablosu
| Nokta | Karar | Neden | Tarih penceresi |
|---|---|---|---|
| Rub'ul Hâlî güneybatısı | B | Umman kamasında ama hücre Suudi+Yemen'e 130-150 km taşıyor; tek `s:` taşmayı çözmüyor | boşluk 1992-12-27'ye kadar meşru; sonra emekli |
| Cebel Ûveynât | B (sahip yazma: C) | tam üçlü nokta, 2 km marj, koordinat kaynaksız; 4 hat, tek `s:` ≥2 hatta yanlış | 1899-01-19'a kadar boşluk; sonra emekli |
| Vâdî Sirhân | A (karşı noktalı) + C (1925-65) | Suudi yakasında 21,7 km; Ürdün yakası için ayna nokta şart; motorda doğrulanmadı | s: Suudi + Ürdün ayna 1965-11-07'den |

Ek: Üç noktanın hiçbirinde TDV/hakemli dergi/akademik yayınevi okunamadı; hepsi devlet yayınlarına (US DoS Geographer IBS/Guidance
Bulletin) ve antlaşma çevirisine dayanıyor — "iki bağımsız akademik kaynak" eşiği HİÇBİRİNDE tam sağlanmadı. A satırı yazılmadan
önce Emre karar versin.
