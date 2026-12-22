# SINIR DENETİMİ 2000 → 1850 (KASA, 23 Aralık 2026) — 1. DİLİM

Ölçüm **ESKİ üretim / eski veri** (`main` 1ec8ef30e). Yöntem: `arac/harita_cshapes_ters.py` (CShapes 2.0, yalnız ölçüt;
dosya `Documents\atlas-kaynaklar\cshapes\` altında, repoda YOK, lisans CC BY-NC-SA) + geoBoundaries ADM0 ile nokta-içinde
sınaması (`ulke-2000-01-01.tsv`, `supheli-2000-01-01.tsv`). Yalnız tarama: veri dosyasına DOKUNULMADI.

## 2000-01-01
- 5365 sahipli yerleşim noktası, 223 devlet/sahip. CShapes kesiti: 207 satır, 99 YABANCI + 94 SINIRDA<2 km + 14 ikisi.
- **Yerleşim sahibi yanlış (kaynakla teyitli açık hata) bulunmadı.** YABANCI satırlar üç sınıf:
  1. **De facto / tanınmamış devlet ve yerli ülke poligonu** (CShapes bunları egemen ülkeye katar): Kosova-UNMIK, Somaliland,
     UNTAET, Dağlık Karabağ, Güney Osetya, Transdinyester, İçkerya, Sahra Arap DC, Kinmen, Nablus, Anjuan;
     ve **Aborijin "devlet" kayıtları** (Batı Çöl, Orta Avustralya, Cape York, Pilbara-Murchison, Yolngu, Kimberley,
     Güney Avustralya, Tazmanya: 37 nokta → Avustralya içinde).
  2. **Bağımlı topraklar kendi ISO'su ile** (Cebelitarık, Cayman, Montserrat, Falkland, Bermuda, Yeni Kaledonya, Polinezya…).
  3. **Sınır kıyısı ölçüm payı:** Laredo (2,5 km), Bosna Brod'u (5,3 km), Culfa, Uiju, Moloundou, Çanad — CShapes çokgeni
     ~5 km genelleştirilmiş, nokta doğru yerde.
- Güney Sudan noktaları (Sudan sahipli, bugünkü ISO SSD) 2011 sonrası sınırın geriye yansımasıdır, hata değil.

## 1850-1999, her yılın 15 Haziranı (150 kesit) — `cshapes-1850-1999.tsv`, `cift-ozet-1850-1999.tsv`
27 364 satır · YABANCI 18 001 · 418 (atlas sahibi → CShapes künyesi) çifti. Büyük çoğunluğu **politika** farkıdır:
- `isg:` işgal örtüsü sahipliği DEĞİŞTİRMEZ (VERİ-YAPISI, Emre 24 Eylül 2026): Ege adaları 1914-1923 `osmanli`, Kıbrıs 1886-1914
  `ingiltere` vs CShapes de jure Osmanlı, Fransız/İngiliz işgal bölgeleri 1919 vb.
- Özerk/vasal/federe birimler (Finlandiya Büyük Dukalığı, Norveç-İsveç birliği, Saksonya, Kongre Polonyası, Haydarabad, Raçput,
  Halha aymakları) CShapes'te egemen ülkeye katılır; atlas bunları ayrı gösterir.
- Savaş-süreci devletleri (Salo, Ostland, Sırbistan-Nedić, Mançukuo, İspanya-Milliyetçi, Ermenistan/Gürcistan/Azerbaycan DC).

## KAYNAKLA SINANMASI GEREKEN ADAYLAR (düzeltme YAPILMADI; kaynak merdiveni gerek)
1. **Güney Dobruca (Küçük Kaynarca vb., 20 nokta) 1918-1919:** atlas `romanya-kralligi`, CShapes Bulgaristan (Bükreş 7 Mayıs 1918
   Merkezî Devletler/Bulgar işgal-devir dönemi; Neuilly 27 Kasım 1919). Atlas `isg:`/ayrı dilim ile Bulgar kontrolünü gösteriyor mu bakılmalı.
2. **Aborijin "devlet"leri 2000'de** (37 nokta): CShapes ve BM'ye göre Avustralya; atlas ayrı devlet olarak boyuyor. Tasarım kararı
   (Emre/MACAIR) gerek: 1788 sonrası ve 2000'de egemenlik gösterimi.
3. **Eritre federasyonu 1953-1962 / Etiyopya** ve **Darfur 1899-1916 → İngiliz-Mısır Sudanı:** vasal/federe statü, CShapes'te üst devlet.
4. **Hicaz Krallığı 1916-1919 ↔ Osmanlı** (Mekke/Taif/Cidde): isyan sonrası fiilî kontrol; Hicaz'ın tarihi de jure Osmanlı olabilir.

## Yapılmayanlar (sıradaki dilimler)
- **Renk–sınır uyumu:** BOYALAR eksiği ölçüldü (aşağıda, 2. dilim); renk bölgesi ↔ D/E/F hat geometrisi ÖLÇÜLMEDİ.
- Kırılma günü bazlı geriye sarma: 1247 kırılma günü (`kirilma-gunleri.tsv`; 363'ü ≥12 uç). Yıllık kesit yeterli kabul edildi;
  gün bazlı ölçüm 1918, 1944-45, 1960, 1991 yığılmaları için sonra.
- 418 çiftin tek tek sınıflanması ve kaynakla düzeltmesi.

## 2. DİLİM — kararlar (MACAIR 22) ve renk–sınır uyumu, 1. adım
- (a) Aborijin "devlet"leri: DOKUNULMADI, BORC-DEFTERI.md satırı **B-KASA-1223-sinir** ① (tasarım kararı MACAIR'de).
- (b) Güney Dobruca 1918-19: yeniden araştırılmadı; B-HAVVA-1215-11 ② ile aynı, dal origin/postit-1453-emrelic-2212 (39caa1281, yalnız 1913 öncesi sahneden çıkarma) mainde değil.
- (c) Eritre federasyonu 1953-62, Darfur 1899-1916, Hicaz 1916-19: atlas ayrı gösteriyor, CShapes üst devlete katıyor; kaynak OKUNMADI → düzeltme YOK, borç satırı ③.
- (d) 418 çift: "politika farkı" tek grupta (isg / özerk-vasal / fiilî devlet / savaş-süreci devleti), tek tek sınıflanmadı.
- **BOYALAR eksiği (renk_olc yaklaşımı):** yerleşim `s:`/`v:` dönemlerindeki 1887 sahip kimliği, `devletler.js` `harita:` takma adı çözülerek
  BOYALAR (2277 anahtar) ile karşılaştırıldı: **boyası olmayan sahip 0**. `devletler.js` künyesi olup BOYALAR'da olmayan tek kayıt:
  `abhazya-cumhuriyeti` (sahip olarak kullanılmıyor → haritaya yansımaz; boya gerekirse eklenir). 17 sahip kimliği `devletler.js`te yok, doğrudan BOYALAR anahtarı (beyanlı biçim).
  Not: ilk taramada `harita:` takmasını çözmeden 63 "eksik" görünmüştü (Türkiye, Rusya Federasyonu vb.): yanlış alarmdı, takma ad çözülünce 0.
- **Renk bölgesi ↔ D/E/F hat oturumu — ÖLÇÜLDÜ (2000-06-15 kesiti, ESKİ harita; MACAIR 22 "parçalı okumayı dene" emri):**
  `data/devletler_harita.js` (521 MB tek satır havuz) bayt olarak okunup yalnız kesitte etkin 217 devletin halkaları ayrıştırıldı
  (bellek bekçili, 8,9 GB boş RAM, 21 sn; betik scratchpad'de `renk_hat.py`, çıktı `renk-hat-2000-06-15.tsv`).
  Her hat (`data/d_sinirlar_2000.js`, 125 hat) için hat noktalarının iki tarafın renk-bölgesi sınırına uzaklığı: ≤5 km kapsama.
  **UYUMLU (≥%90) 91 · KISMI (%50-90) 22 · UYUMSUZ (<%50) 12.** UYUMSUZ 12: Moğolistan|Rusya (p95 162 km), Kırgızistan|Kazakistan (75),
  Guyana|Brezilya (247), Afganistan|İran (166), İran|Pakistan (96), Lesotho|Güney Afrika (35), Ürdün|Suudi (92), Papua Y. Gine|Endonezya (155),
  Umman|Suudi (116), Surinam|Guyana (263), Surinam|Brezilya (256), Rusya|Çin (44,5; yalnız 65 km hat).
  Yorum: Çoğu seyrek noktalı bölge (Amazon, çöl, tayga); petek motoru "noktası olmayan bölgeyi en yakın peteğe emer" (CLAUDE.md),
  bu yüzden renk sınırı hattan sapıyor. Düzeltme yerleşim noktası ekleme/boşluk doldurma işi ve KOŞU sonrası görünür; **bu dilimde veri değişmedi.**
  Kapsam sınırı: yalnız 2000-06-15 ve yalnız 2000 pilotundaki hatlar (D/E/F hattı olan başka kesitler ölçülmedi).

## 4. DİLİM — renk↔hat, 9 kesit (MACAIR 22 emri; ESKİ harita; düzeltme YOK)

Tüm `data/d_sinirlar*.js` hatları (1947 tanım), kesitte etkin olanlar; ≤5 km kapsama. `renk_hat2.py` ile (havuz bir kez, 272 sn/8 kesit).
Ayrım: UYUMSUZ/KISMI hatlarda sapan noktaların en yakın atlas yerleşimine medyan uzaklığı >100 km ⇒ **seyrek-petek-emilmesi**, değilse **inceleme**.

| kesit | hat | UYUMLU | KISMI | UYUMSUZ | (UYUMSUZ: seyrek / inceleme) | gövde yok |
|---|---|---|---|---|---|---|
| 1850-06-15 | 72 | 29 | 16 | 16 | 7 / 9 | 11 |
| 1900-06-15 | 288 | 153 | 44 | 87 | 50 / 37 | 4 |
| 1914-07-01 | 337 | 180 | 65 | 78 | 33 / 45 | 14 |
| 1923-12-31 | 536 | 361 | 47 | 126 | 80 / 46 | 2 |
| 1950-06-15 | 672 | 464 | 47 | 140 | 109 / 31 | 21 |
| 1970-06-15 | 493 | 352 | 59 | 77 | 66 / 11 | 5 |
| 1990-06-15 | 479 | 334 | 59 | 82 | 72 / 10 | 4 |
| 2000-06-15 | 529 | 368 | 72 | 85 | 75 / 10 | 4 |

UYUMSUZ listeleri: ilgili `renk-hat-<tarih>.tsv` (`hukum=UYUMSUZ`, `ayrim` sütunu). Not: 2000-06-15 kesiti 2. koşuda yalnız 2000 pilotu değil
bütün hat dosyalarıyla yeniden ölçüldü (125 → 529 hat); eski 125'lik sonuç `OZET.md` 3. dilimde kalır.
'gövde yok' = hatın taraflarından birinin renk gövdesi o kesitte yok (küçük/mikro devlet, kimlik farkı); ölçülemedi sayılır, uyumlu değil.
**Yorum:** UYUMSUZ'ların çoğu seyrek noktalı bölge (petek emilmesi); 'inceleme' satırları yerleşim noktası ya da hat/künye kontrolü ister. Koşu sonrası yeniden ölçülmeli.

## 5. DİLİM — kırılma günü yığılmaları (renk↔hat) ve 418 çiftin kuralla sınıflanması (ESKİ harita; düzeltme YOK)

### (a) Renk↔hat, en yoğun 6 kırılma günü (`renk_hat2.py`, ≤5 km, havuz ESKİ üretim)
Gün seçimi: görevde anılan 1918-11-11 (104 uç), 1919-06-28 (76), 1945-05-08 (4) ve 1960-08-15 (20), `kirilma-gunleri.tsv`'de
en yoğunlar arasında değil. Bu yüzden uç sayısı en yüksek 6 gün ölçüldü: 1917-11-07 (1078), 1917-03-15 (1074), 1923-10-29 (655),
1991-12-26 (629), 1920-04-23 (578), 1945-09-02 (282). Anılan dört gün **ölçülmedi**.

| kesit | hat | UYUMLU | KISMI | UYUMSUZ | (UYUMSUZ: seyrek / inceleme) | gövde yok |
|---|---|---|---|---|---|---|
| 1917-03-15 | 336 | 182 | 65 | 77 | 32 / 45 | 12 |
| 1917-11-07 | 337 | 182 | 66 | 77 | 32 / 45 | 12 |
| 1920-04-23 | 328 | 192 | 63 | 66 | 33 / 33 | 7 |
| 1923-10-29 | 536 | 361 | 47 | 126 | 80 / 46 | 2 |
| 1945-09-02 | 604 | 397 | 46 | 140 | 108 / 32 | 21 |
| 1991-12-26 | 512 | 356 | 68 | 84 | 74 / 10 | 4 |

Altı kesitte 'inceleme' ayrımlı UYUMSUZ tekil hat: 90; bunların 36'sı en az 3 kesitte yineliyor. 'gövde yok' ölçülemedi sayılır.

### (b) 418 çift — `cift_sinif.py` → `cift-sinif-1850-1999.tsv`
Kurallar betiğin başında (devletler.js `tur`/`f`/`t`/`tabi:`, yerleşim `isg:`, CShapes `SINIRDA<2km`). Her satır ilk tutan kuralı alır,
çiftin sınıfı satır çoğunluğudur (`sinif_payi`; 30 çift karışık). Model sezgisiyle tek tek etiket verilmedi.

| sınıf | çift | satır (çiftin sınıfına göre) |
|---|---|---|
| INCELEME | 255 | 8877 |
| fiili-taninmamis | 57 | 4927 |
| ozerk-vasal | 53 | 3853 |
| savas-sureci | 32 | 556 |
| isg-ortusu | 14 | 649 |
| sinir-payi | 7 | 213 |

Sınırlar:
- Satır toplamı 19 075'tir: `YABANCI+SINIRDA<2km` satırları da sayıldı (yoksa sınır-payı hiç görünmez). `cift-ozet`'in 18 001'i bunları saymaz.
- `sinir-payi` yalnız 2 km eşiğidir; 2-5 km'lik CShapes genelleştirme payı ölçülmedi.
- INCELEME "hata" demek değildir: kural alanı yok demektir. Örnekler: Kıbrıs `ingiltere`↔Osmanlı, Norveç-İsveç, Saksonya, Haydarabad, Darfur,
  Hicaz (`tabi:`/uygun `tur` yok). Künyeye `tabi:`/`isg:` eklenip eklenmeyeceği kaynak işidir; yapılmadı.
- `f=1281` kuralı atlas başlangıç yer tutucusuna dayanır (yerli halk/topluluk varsayımı); `gecici-isgal` türü yalnız ömrü ≤40 yılsa işgal sayıldı.
