# Hindistan harita gezisi UYUMSUZ satırları — kaynak teyidi (23 Aralık 2026, KASA)

Yalnız teyit listesi; `data/*.js` değiştirilmedi. Gezi raporu: `HINDISTAN-GEZI-1223.md`.

## Okunan / okunamayan kaynaklar
- Okundu (archive.org taranmış tam metin; sayfa numaraları OCR sayfa başlığından): *Cambridge History of India* (CHI)
  c. III (Haig, 1928) ve c. IV (1937); Majumdar (ed.), *History and Culture of the Indian People* (HCIP) c. III, V, VI, VII;
  Aitchison, *Treaties* c. II (1909) ve c. XIII (1933). Yuan shi juan 1 (zh.wikisource metin nakli).
- **Okunamadı:** TDV İslâm Ansiklopedisi (malva, baz-bahadir, multan, kabace-nasiruddin, iltutmis) ve Encyclopaedia
  Iranica: HTTP 403; dolanılmadı. Aşağıda TDV'den geçen ifadeler atlas kaydındaki alıntıdır, bu turda yeniden okunmadı.
- Yerleşim dönemi karşılaştırmaları `data/yerlesimler*.js` dosyalarından betikle okundu (harita koşusu değil).

## 1. Yalnız-yıl maddeler (10) + gezi raporunda sınıflanmamış 1 satır

| Madde | Atlas günü | Önerilen gün | Kaynak ve rakamın neyi tarihlediği | Karar |
|---|---|---|---|---|
| m-011394 Mâlvâ, Bâbürlü | 1562-01-01 | yok (yıl doğru) | CHI IV s.79 ve HCIP VII s.111-112: **29 Mart 1561** Sarangpur yenilgisi = **ilk** fetih. Baz Bahadır ülkeyi geri alır; **1562**'de Abdullah Han Mandu'yu alır (HCIP VII s.112). 1562 için gün okunan metinde yok | yıl doğru, gün teyidi yok. Harita tutarsız: Mandu `malva → babur` 1561-03-29, 1561-62 geri alış yok |
| m-008274 Bengal, Fahreddin | 1338-01-01 | yok | HCIP VI s.195: isyan 738 H. (1337-8), dipnot: N. Wright 1338 (739 H.); CHI III: 1338-39; Banglapedia: 1338 (arama özeti, sayfa açılmadı) | teyit yok (gün). Harita: Nadia `delhi → bengal` 1340-01-01, maddeyle 2 yıl ayrık |
| m-005978 Gurlu, Multan | 1175-07-22 | yok | CHI III ve HCIP V: yalnız 1175 (Multan'ın alınışı). Atlas günü hicrî 571 başlangıcı (kural gereği) | gün teyidi yok, madde kurala uygun. Harita: Multan `→ gurlu` **1175-01-01**, maddeye (07-22) hizalanmalı |
| m-006798 Delhi, Kabâce sonu | 1228-11-30 | 1228-05-04 (aday, **Uç'un** teslimi) | CHI III s.53-54: **9 Şubat 1228** İltutmış Uç'a vardı; **4 Mayıs** Uç teslim; Kabâce boğuldu; İltutmış **Ağustos**'ta Delhi'ye döndü. HCIP V s.132: yalnız 1228. Multan'ın kendi teslim günü bulunamadı | **kaynakla düzeltme adayı**: 30 Kasım, seferin bitişinden sonraya düşüyor. CELISKI adayı: atlasın TDV alıntısı "626 (1228)" eyalet merkezi yapılışı; sefer ise 625 H. içinde |
| m-006751 Moğol, Zhangye | 1226-01-01 | yok (mevsim: yaz 1226) | Yuan shi 1: 丙戌「夏…取甘、肅等州」 (yaz; ay yok) | yıl doğru; gün/ay teyidi yok |
| m-006887 Moğol, Taiyuan | 1234-02-09 | 1218 (8. ay, ay takvimi) | Yuan shi 1: 十三年戊寅「秋八月…木華黎…克太原」. 1234-02-09 Jin devletinin sonudur, Taiyuan'ın el değiştirmesi değil | **kaynakla düzeltme adayı (madde yanlış)**. Yerleşim zaten `→ mogol` 1218-08-23 |
| m-001427 Gupta, Batı Satrapları | 0401-01-01 | yok | HCIP III s.48-49: seferin ayrıntısı bilinmiyor; son Satrap sikkesi 388-398 aralığı. Atlas kaydı aynı ciltten "ilk onyıl" veriyor | teyit yok. Ujjain 0398'den `__BOSLUK__` olduğundan haritada değişim çıkmaz |
| m-009469 Arakan, Narameikhla | 1430-01-01 | yok | Atlas kaynağı Harvey s.139-140: "reinstated in 1430" (yıl); bu turda yeniden okunmadı. CHI III: Narameikhla 1404'te Bengal'e kaçtı, Burmalılar naip bıraktı | gün teyidi yok. `toprak:true` sorgulanmalı (Mrauk U 1281-1785 kesintisiz `arakan`); haritada 1404 sonrası Burma hâkimiyeti de yok (ayrı aday) |
| m-007229 Moğol, Jianshui | 1256-01-01 | yok | Atlas kaydı: Yuan shi 61 憲宗六年 (yalnız yıl); yeniden okuma **denenmedi** | yıl kayıtla uyumlu; yerleşim de 1256-01-01 (veri tutarlı) |
| m-006680 Moğol, Hemedan | 1221-01-01 | yok | TDV ve Iranica okunamadı (403); arama özetlerinde gün yok | gün teyidi yok (bulunamadı/okunamadı); yerleşim 1221-01-01 ile tutarlı |
| m-006435 Gurlu, Nadia (ek) | 1205-01-01 | yok | HCIP V s.39: "c. A.D. 1202"; Banglapedia (arama özeti): 1204 sonu / 1205 başı | gün teyidi yok; **kaynaklar çelişik** (CELISKI adayı). Harita: Nadia `→ gurlu` 1204-01-01, maddeyle 1 yıl ayrık |

Gezi raporunda 24 satırın sınıflaması 1221'i iki kez sayıyor, m-006435'i hiç saymıyor.

## Ek bulgu: m-007934 (Delhi–Mâlvâ, sınıf 2)
Atlas 1305-01-01. **HCIP VI (The Delhi Sultanate), Khalji bölümü, OCR başlığına göre s.28:** Ayn-ül-Mülk'ün kuvvetleri
Mandu kalesini **24 Kasım 1305**'te aldı; ardından Ujjain, Dhar, Çanderi alındı. **Kaynakla düzeltme adayı: 1305-11-24**
(gün Mandu kalesini tarihler; Dhar "ardından"). Harita: Dhâr `paramara` dönemi 1305-01-01'de bitiyor.

## 2. Antlaşmalar (6): gerçekten toprak devri var mı?

| Madde | Karar | Kaynak |
|---|---|---|
| m-014796 Sugauli onayı 1816-03-04 (Kumaon'un Tibet yüzü) | **sorgulanmalı**: devir Nepal→İngiliz'dir (eş madde m-014797); İngiliz-Tibet arasında el değiştirme yok | Aitchison II, Sugauli md. 3 (Kali-Rapti ovaları vb. Nepal'den devredilir); atlas kaydı da Tibet ile antlaşma bulunmadığını yazıyor |
| m-015717 Katmandu antlaşması 1860-11-01 (**İngiliz-Nepal**; gezi raporundaki "Çin-Nepal" yanlış) | **toprak:true doğru** (gerçek iade). Haritada görünmemesi veri/nokta eksiği adayı | Aitchison II s.95 ve md. 2-3: Kali-Rapti ile Rapti-Gorakhpur arası ovalar Nepal'e tam egemenlikle verildi |
| m-016418 Kalküta sözleşmesi onayı 1890-08-27 | **sorgulanmalı**: su ayrımı sınır tarifi ve Sikkim himayesinin tanınması; devir maddesi yok | Aitchison II, 1890 sözleşmesi md. 1-2 |
| m-016480 Londra sözleşmesi onayı 1894-08-23 | **toprak:true savunulabilir**: md. 5 Kokang'ın Çin'e bırakılmasını ve Kuzey Theinni ödünlerini anar, Munglem ve Kiang Hung süzerenlik haklarından vazgeçer. Fiilî etki sınırlı (1897'de hat değişti) | Aitchison II, 1894 sözleşmesi md. 3 ve 5 |
| m-017488 Ravalpindi 1919-08-08 | **sorgulanmalı**: eski hattın kabulü; Torkham çevresi İngiliz komisyonuna bırakıldı (23 Ağustos - 2 Eylül 1919 işaretlendi) | Aitchison XIII (1933), anlatı bölümü |
| m-017684 Kabil antlaşması onayı 1922-02-06 | **toprak:true doğru ama harita ölçeği altında**: hat Landi Khana-Painda Khak arasında yaklaşık 700 yarda ilerletildi, Tor Kham sırtı Afganistan'a geçti | Aitchison XIII, md. 2 ve Ek I (s.292 civarı) |

## 3. `tur` yön kuralı (sınıf 2)
Ölçüm (betik: `olaylar*.js` + `kronoloji_sinir*.js`, 2239 madde; `yer_id` yerleşiminin ±31 gündeki sahip geçişiyle):

| `tur` | toplam | devlet = kazanan | devlet = kaybeden | ölçülemedi |
|---|---|---|---|---|
| toprak-kazanc | 1655 | 844 | 5 | 806 |
| toprak-kayip | 584 | 121 | 127 | 336 |

**Öneri (uygulanmadı):** `tur`, maddenin `devlet` alanındaki devletin yönüdür: `toprak-kazanc` ⇒ `devlet` kazanan,
`toprak-kayip` ⇒ `devlet` kaybeden. Kazanç tarafı buna %99,4 uyuyor; kayıp tarafı yarı yarıya (121 aday, tek tek bakılmalı).
`denetle.py` Değişmez 2t toprak iddiasını `tur`dan değil `etiket:`ten okuyor (`_toprak_iddiasi`).

Beş satır: m-007934 (1305), m-015632 (1857), m-018593 (Çandernagor 1950), m-006680 (Hemedan 1221): `devlet` kazanan,
öneriye göre `toprak-kazanc` olmalı. m-005763 (Gazneli-Lahor 1157): `devlet` kaybeden hanedanın devamı, Gazne kaybediliyor;
`toprak-kayip` savunulabilir, ama `devlet` kimliği kaybeden `gazneli` ile aynı değil (belirsiz).

## CELISKI-DEFTERI adayları
1. Kabâce'nin sonu / Multan'ın eyalet merkezi oluşu: CHI III (sefer Şubat-Ağustos 1228) ile atlasın 1228-11-30'u (TDV 626 H.).
2. Nadia'nın alınışı: HCIP V "c. 1202" ile Banglapedia 1204-05.
