# Değişmez 8a (+30) ve 8k (16 hat-gün): kök neden

HAVVA, 30 Kasım 2026 08:23–08:33 (mesai öncesi, salt okuma + iki kısa ölçüm, düşük öncelik).
Ölçülen ağaçlar: yeni gövde `C:\atlas-inis-1130` (iniş adayı e0d8c235a, koşu `C:\atlas-olcum-1128`),
karşılaştırma `C:\atlas-kosu39` (yayındaki Koşu 39 ham çıktısı). Tavan açılmadı, motor dosyasına
dokunulmadı, hiçbir şey `main`e gitmedi.

Araçlar (bu klasörde): `d8_neden_olc.py <kök>` · `govdesiz_devlet_olc.py <eski> <yeni> <gün…>`.

## Özet

| | Neden | Tür | Yeni koşu ister mi |
|---|---|---|---|
| 8a: 45 yeni birimin **31'i** | Motorun sınır kısıtı (`_sinir_kisit_uygula`) Avusturya ve Çekoslovakya gövdesinde 1920-07-16'dan başlayarak hata verdi; hata olunca gövde **hiç kesilmeden** bırakılıyor | Motor hatası (bu koşuda yeni) | Evet (düzeltme motor dosyasında) |
| 8a: kalan **14** birim | Tek tek ölçülmedi (Lüksemburg 6, Şeyhrumi 2, İştip 2, Kuveyt 2, Vidin 1, Ustrumca 1); aynı koşuda 15 eski birim de düştü ⇒ net −1 | Kural değişikliğinin olağan takası [TAHMİN] | Hayır |
| 8k: 16 hat-gün (9 hat) | Yeni kurallarda gövde seyrek bölgede hatta ulaşmıyor ya da devletin gövdesi hiç yok; denetim yalnız gövdeyi okuyor, Ⓑ dolguyu okumuyor | Tasarımın sonucu (5 gün tavanı + merkez kuralı) | Hayır (ölçüt ya da veri kararı) |

Hata olmasaydı 8a ≈ 313 − 31 = **282** olurdu (tavan 283) [TAHMİN: aritmetik; yeniden koşulmadan doğrulanamaz].

## 8a — Avusturya / Çekoslovakya kümesi (31 birim) [ÖLÇÜLDÜ]

**Motor günlüğü** (`C:\atlas-olcum-1128\olcum\motor.out` satır 3665–3670):

```
SINIR-KISIT: 3632 (gövde-dönem × hat) uygulandı · … · hata 16  (öngörü: hata 0)
  hata: avusturya-cumhuriyet 1920-07-16: GEOSException TopologyException: side location conflict at -29.0197… -18.6572…
  hata: avusturya-cumhuriyet 1920-07-28 / 1920-08-10 / 1920-08-30 / 1920-10-10: aynı nokta
```

Koşu 39'un aynı satırı: `1124 uygulandı · … · hata 0`.

**Kod** (`arac/uret_petek.py` 8136–8162): `_sinir_kisit_uygula` istisna yakalarsa
"Hata ⇒ gövde DEĞİŞMEDEN döner, sayılır" — yani o devletin o günkü gövdesine **hiçbir hat**
uygulanmıyor; komşusu ise kendi payını ekliyor ⇒ iki gövde üst üste biniyor. Motor yalnız ilk
5 hata örneğini basıyor; kalan 11 hatanın devleti ve günü günlükte **yok**.

**Gövde ölçümü** (binme = iki devletin gövdesinin kesişimi, ≥20 km²):

| Gün | Devlet | Koşu 39 alan · binme | Yeni alan · binme |
|---|---|---|---|
| 1920-07-15 | Avusturya | 78.996 km² · yok | 80.076 km² · yok |
| 1920-07-16 | Avusturya | 80.893 · yok | 91.218 · Almanya 13.216, İtalya 1.755, Yugoslavya 482, İsviçre 327 |
| 1923-10-28 | Avusturya | 83.710 · yok | 91.218 · Almanya 13.216, İtalya 1.755, Yugoslavya 639, İsviçre 327, Macaristan 253 |
| 1920-07-16 | Çekoslovakya | 147.303 · yok | 132.900 · Macaristan 3.861, Almanya 2.102 |
| 1921-07-26 | Çekoslovakya | 153.454 · yok | 139.367 · Polonya 14.685, Macaristan 3.861, Almanya 2.103 |
| 1923-10-28 | Çekoslovakya | 159.400 · yok | 139.367 · Polonya 8.916, Almanya 7.151, Macaristan 3.861 |
| 1930-01-01 | ikisi | yok | yok (hatların penceresi 1923-10-29'da bitiyor) |

- Bozulma tam **1920-07-16**'da başlıyor (Saint-Germain hatlarının `f` günü: `d1923-at-cs`,
  `d1923-at-cs-morava`, `d1923-at-yu-stiriya`); bir gün öncesi temiz.
- Yeni gövdede Avusturya'nın son gövde-dönemi 1920-07-16'da, Çekoslovakya'nınki 1920-07-28'de
  başlıyor ve 1938'e kadar hiç değişmiyor (Koşu 39'da 1920-10-10, 1921-07-26, 1922-01-01,
  1923-10-29'da yeniden hesaplanıyordu).
- Görünür etki: **1920-07-16 → 1923-10-28** (3 yıl 3 ay) Orta Avrupa'da çift boya; en büyüğü
  Avusturya–Almanya 13.216 km² ve Çekoslovakya–Polonya 14.685 km².
- 8a'daki karşılığı: Avusturya kaynaklı 15 birim (Salzburg, Innsbruck, Lienz, Landeck ×2, Gmünd ×2,
  Freistadt ×2, Eisenstadt ×2, Villach ×2, Graz ×2) + Çekoslovakya kaynaklı 16 birim (Brno ×2,
  Bratislava ×2, Komárom ×3, Léva ×3, Kassa ×3, Ungvár ×3) = 31.

**Bulunamayan:**
- İstisnayı atan satır ve hangi hattın geometrisinin bozduğu ölçülmedi (yeniden üretmek motoru
  o gün için çalıştırmayı gerektirir). İki devletin ortak hattı `d1923-at-cs` / `-morava`
  olduğu için şüphe orada [TAHMİN].
- Neden bu koşuda çıktı, Koşu 39'da çıkmadı: iki fark var, hangisi olduğu ölçülmedi —
  (a) kısıt sınıfı `("D","E","F")` → `("C","D","E","F")` (296 → 429 hat; komşu hat kümesi değişti),
  (b) `MOTOR_PUAN_KAPALI=1` (petek birleşimi puan maskesinden geçmiyor).
- 16 hatanın 11'inin kimliği (günlükte yok). Çekoslovakya'nın da hata verdiği günlükten değil,
  gövde binmesinden çıkarıldı.

## 8k — 16 yeni kör hat-gün (9 hat) [ÖLÇÜLDÜ]

Her çiftte, Koşu 39'da kutuda (hat + 25 km) iki yakanın gövdesi vardı; yeni gövdede biri yok:

| Hat | Eksik yaka | Koşu 39'da kutudaki payı | Yeni |
|---|---|---|---|
| Sudan–Mısır (3 hat, 6 hat-gün) | ingiliz-sudani | 11.884 km² | kutuda yok (dünyada 5–11 parça) |
| Petsamo 1920-12-30 | sovyet-rusya | 461 km² | kutuda yok |
| Çad–Libya (2) | italya | 3.325 km² | kutuda yok |
| Filistin–Ürdün (2) | urdun-emirligi | 1.365 km² | **dünyada hiç gövdesi yok** |
| İngiliz–İtalyan Somalisi (2) | italya | 5.827 km² | kutuda yok |
| Tümen 1923-10-28 | meiji-japonya ve cin-cumhuriyeti | Çin 7.925 km² (Japonya yakası Koşu 39'da da yoktu) | ikisi de yok |
| TR–GR-2 (2) | yunanistan | 390 km² | kutuda yok |

Neden: bu koşunun bayrakları — `MOTOR_MO_SINIR=9999-12-31` (5 günlük yürüyüş tavanı bütün
tarihlerde; tavanı aşan toprak sahipsiz kalır), `MOTOR_TARIH_BASI_MERKEZ=1` (k≥4 nokta bölge
almaz, peteği en yakın merkeze devredilir), `MOTOR_DOLGU_KAPALI=1` (A'nın ekleyicisi kapalı).
Boş kalan toprağı Ⓑ dolgu dolduruyor, ama `denetle.py` Değişmez 8 yalnız
`devletler_harita.js` + `donemler.js` okuyor; dolguyu görmüyor.

**Yan bulgu (yayını ilgilendirir):** aynı kurallar bazı devletleri haritadan bütünüyle düşürüyor.
Koşu 39'da kaydı olup yeni gövdede **hiç kaydı olmayan 12 devlet:** arnavutluk-iskenderbey,
cemisgezek-beyligi, ceneviz, esrefogullari, fezzan, haciemir, hurmuz-sultanligi, idrisi-asir,
libya-fransiz-fizan, mahra-sultanligi, samtshe-atabegligi, taceddin. Ayrıca gün örneklerinde:
**karadag** 1700 ve 1900'de gövdesiz, **urdun-emirligi** 1923'te, **yemen** 1300'de.
(Yeni gövdede 46 yeni devlet kaydı var; onlar girdi verisinin 16 → 18 Kasım farkı olabilir,
ölçülmedi.) Bu devletlerin dolguda karşılığı olup olmadığı ölçülmedi.

## "Duvar" şeritleriyle ilişki

Doğrudan ilişki **yok**:
- 8a kümesi A motorunun **gövdesinde** (sınır kısıtı hiç uygulanmadı, on bin km² ölçeğinde).
- Duvar aşımı Ⓑ **dolgusunda** (hat uygulandıktan sonra karşı yakada kalan şerit; 491 tekil
  parça, 15.164 km², en büyüğü 161 km²). 49 devlete dağılıyor; Avusturya'nın payı 1 parça / 2 km²,
  Çekoslovakya'nın 5 parça / 16 km². Başı Rusya 6.930, Sovyet Rusya 2.428, Brezilya 810 km².
- Ortak yanları: ikisi de aynı hat dosyalarını kullanıyor ve ikisinde de hata/aşım **sayılıp
  koşu sürüyor**; koşu "çıkış 0" veriyor. Avusturya/Çekoslovakya çevresinde dolgunun yanlış
  gövde üzerinden hesaplanmış olması beklenir [TAHMİN; ölçülmedi].

## Düzeltme seçenekleri

**A. Motoru düzelt, yeniden koş** (8a'nın 31 birimi için tek gerçek çare)
- `_sinir_kisit_uygula`: hata olunca bütün gövdeyi bırakmak yerine hat hat uygula (bozuk hat tek
  başına atlanır); `TopologyException`da girdiyi onarıp (`make_valid` / `set_precision`) bir kez
  daha dene; **bütün** hataları adıyla bas (bugün ilk 5); hata > 0 ise koşu sonunda yüksek sesle
  uyar ve iniş zinciri dursun.
- Bedel: `uret_petek.py` önbelleğin tuzu ⇒ tam inşa. Bu koşunun ölçüsü: motor 20 sa 44 dk,
  ardından Ⓑ dolgu 28 sa 15 dk. Koşu kararı Emre'nin.
- Koşudan önce ucuz adım: hatayı 1920-07-16 Orta Avrupa için tek başına yeniden üretip düzeltmeyi
  orada sınamak. Motorun dar kutu/tek gün kipi var mı ölçmedim.

**B. Bu gövdeyle yayınla, kusuru beyan et**
- 8a tavanı 283 → 313, 8k defterine 16 hat-gün; 1920–1923 Orta Avrupa çift boyası yayına çıkar.
- Önermiyorum: kusur ölçülmüş ve görünür.

**C. 8k için (koşu gerektirmez)**
- Değişmez 8'i gövde + dolgu okuyacak biçimde genişletmek (`denetle.py` tuz değil). O zaman
  duvar aşımını da 8a kendisi yakalar. Ölçüt değişikliği olduğu için Emre kararı.
- Ya da 16 hat-günü körlük defterine beyanla yazmak.

**D. Gövdesiz kalan devletler** (Karadağ, Ürdün Emirliği, 12 kayıtsız devlet)
- Kural kararı: tek başına devlet olan k≥4 nokta merkez sayılsın mı (motor ya da veri işi).
  Yayından önce Emre'nin görmesi gerekir.

## Yeni koşu gerekiyor mu?

- 8a'yı gerçekten düzeltmek için **evet** (A). Aynı koşuya duvar düzeltmesi ve D kararı da
  bindirilebilir; üçü de motor/dolgu kodunu değiştirir, ayrı ayrı koşmak üç tam inşa demektir.
- 8k tek başına koşu gerektirmez; önce karar ister.
- **DÜZELTME (30.11 13:44):** bu satırda "gövdesiz devletler de koşu gerektirmez" yazmıştım; yanlıştı.
  Gövdesiz devletlerin her çaresi A gövdesini değiştirir, yani koşu ister (aşağıdaki ek).

---

# EK — Gövdesiz kalan 15 devletin nedeni (30.11.2026 13:40–13:44, HAVVA)

Koordinatörün sorusu: LAB'ın ölçtüğü 12 devlet (yeni gövdede de dolguda da 0 kayıt) ile Karadağ
(1700, 1900), Ürdün Emirliği (1923), Yemen (1300) neden boyanmıyor; düzeltme ne ister.

**Sonuç:** 15'inin hepsi aynı nedenden: **merkez kuralı**. Bu anahtarları taşıyan bütün noktalar
4. kademe (`k:4`); kural 4. kademeye bölge vermiyor; dolgu yalnız var olan gövdeyi büyüttüğü için
dolguda da yoklar. Yürüyüş tavanı ve kapalı ekleyici bu 15'in nedeni değil.

Ölçüm: salt okuma, IDLE öncelik, mesai içinde hafif iş. Girdi `C:\atlas-olcum-1128` (taban
`be618bf23`), noktalar `girdi.yukle()` ile (motorun okuduğu 5.649 nokta); gövdeler
`C:\atlas-kosu39` ve `C:\atlas-olcum-1128` ham `devletler_harita.js`. Motor çalıştırılmadı.
Betikler: `govdesiz_girdi_olc.py`, `govdesiz_ikiz_anahtar_olc.py`, `govdesiz_devlet_olc.py`.

## Neden zinciri

1. **Bayrak [ÖLÇÜLDÜ]:** bu koşuda `MOTOR_TARIH_BASI_MERKEZ=1` (`motor.out:1649`: "merkez kuralı
   '1' · k0 merkez SAYILIR"). Koşu 39 bayrak dosyasında bu bayrak yok; varsayılan `"mo"` yalnız
   MÖ günlerinde çalışır.
2. **Kod [OKUNDU]:** `uret_petek.py:5725-5731` `_merkez_disi`: `k ≥ 4` her nokta, her gün devir
   kümesine girer (`5765-5767`); peteği en yakın merkeze devredilir ve o merkezin sahibiyle boyanır.
3. **Veri [ÖLÇÜLDÜ]:** girdide k dağılımı k0 2.731 · k1 389 · k2 260 · k3 1.499 · **k4 770**.
   `k` alanı **Osmanlı idarî kademesidir** (`VERI-YAPISI.md:142`: "1-2 eyalet/sancak merkezi, 3-4 alt
   kademe"), zamansızdır; motor `kd:` okumaz. Başka bir devletin başkenti Osmanlı idaresinde alt
   kademe ise (Cetinje, Amman, Çemişgezek, Beyşehir) bölge alamıyor.
4. **Dolgu [OKUNDU]:** Ⓑ dolgunun girdisi "kesitteki A gövdeleri"dir (`dolgu.py:1263-1293`,
   `kesit_dolgu(govdeler…)`; liste boşsa çıktı boş). Gövdesi olmayan devletin dolgusu olamaz.
5. Yürüyüş tavanı ve ekleyici: noktanın kendi peteği bile verilmediği için bu 15'te etken değil.
   Koddan okundu; karşı-olgu koşusuyla **sınanmadı**.

## Devlet devlet

| Boya anahtarı | Bu anahtarı taşıyan girdi noktaları | Yeni gövde | Koşu 39 |
|---|---|---|---|
| arnavutluk-iskenderbey | Mat (Mati) k4, 1443–1478 | kayıt yok | vardı |
| cemisgezek-beyligi | Çemişgezek k4, 1281–1420 | kayıt yok | vardı |
| ceneviz | Semadirek, Taşoz, Yalta, Aluşta (4 nokta, hepsi k4) | kayıt yok | 1281-01-01..1475-06-06 |
| esrefogullari | Beyşehir, Seydişehir k4, 1281–1326 | kayıt yok | vardı |
| fezzan | el-Katrûn k4, 1550–1577 | kayıt yok | vardı |
| haciemir | Ordu, Ünye, Mesudiye, Gölköy, Reşadiye (5 nokta, hepsi k4), 1350–1427 | kayıt yok | vardı |
| hurmuz-sultanligi | Hürmüz Adası, Kişm, Kiş (3 nokta, hepsi k4), 1281–1510 | kayıt yok | vardı |
| idrisi-asir | Kunfüze k4 (1916), Ferasan k4 (1918–1930) | kayıt yok | 1916-07-18..08-13, 1918-10-30..1930-11-20 |
| libya-fransiz-fizan | el-Katrûn k4, 1943–1951 | kayıt yok | vardı |
| mahra-sultanligi | Sokotra k4, 1511–1967 | kayıt yok | 1511-01-01..1967-11-30 |
| samtshe-atabegligi | Ardahan k4, 1467–1551 | kayıt yok | vardı |
| taceddin | Niksar, Terme, Çarşamba k4, 1379–1427 | kayıt yok | vardı |
| karadag | Cetinje, Podgorica, Bar k4; İşkodra k2 (1913), Peç k0 (1913–1918) | yalnız 1913-04-23..05-14 ve 1913-05-30..1918-11-26 | 1697-01-01..1918-11-26 |
| urdun-emirligi | Amman, Kerak, Maan k4; Nablus k3 (1948–1967) | yalnız 1948-05-14..1967-06-05 | 1921-02-01..2000-12-31 |
| yemen | Kevkebân k4 (1281–1872), Lahic k0 (1635–1729) | yalnız 1635-01-01..1729-01-01 | 1281-01-01..1872-04-01 |

- **İkiz anahtar [ÖLÇÜLDÜ]:** üçünde devlet haritadan silinmiyor, aynı devlet başka anahtarla boyalı:
  - Ceneviz: asıl gövde `cenova` anahtarında (17 nokta; Cenova k1, Kefe k2), iki gövdede de
    1099-01-01..1797-06-14.
  - Yemen: asıl gövde `yemen-zeydi` anahtarında (13 nokta; Sana k2), iki gövdede aynı aralıklar.
  - İskender Bey Arnavutluğu: `arnavutluk` anahtarı iki gövdede de 1443-01-01..1478-06-16.
- Kalan **12 devlet gerçekten siliniyor** (10'u hiç kaydı kalmayan, 2'si kısmen: Karadağ 216 yıl,
  Ürdün Emirliği 1921–1948 ve 1967 sonrası).
- Veri notu (kaynakla sorgulanmadı): Murzuk (k2) 1943–1951'de `libya-ingiliz-askeri-idaresi`,
  Ahıska (k3) 1281–1578'de `gurcistan` yazılı; Fransız Fizanı ve Samtshe bu yüzden tek kasabaya
  kalıyor.

## Düzeltme seçenekleri

Hepsi A gövdesini değiştirir ⇒ **yeni koşu şart**; koşusuz çare yok (dolgu da gövdeye bağlı).

- **(a) Kural ayarı:** `MOTOR_TARIH_BASI_MERKEZ=mo`. 15'i de döner, ama Emre'nin 19 Ekim kuralı
  (post-it #126) MS çağında kapanır.
- **(b) Motor kodu (önerim):** kurala tek istisna — bir devletin o gün sahnedeki noktalarının hiçbiri
  merkez değilse en yüksek kademeli noktası merkez sayılır. `uret_petek.py` tuz ⇒ tam inşa;
  SINIR-KISIT düzeltmesiyle aynı koşuya biner. **Emre'nin kararını bekliyor.**
- **(c) Veri:** başkentlerin `k`'sini yükseltmek — önermiyorum; `k` Osmanlı idarî kademesi ve başka
  tüketicileri var. Doğru veri yolu ayrı bir "devlet merkezi" alanı olur (şema + motor). İkiz
  anahtarların birleştirilmesi (ceneviz → cenova 4 nokta, yemen → yemen-zeydi 2 nokta) ayrı veri
  işi, kaynak kontrolüyle.

## Çemişgezek 1300: dolgu üstüne dolgu (LAB gözlemi)

LAB, Çemişgezek çevresinde 1300'de `ilhanli` ve `memluk` dolgularının üst üste bindiğini gördü.
**Ben ölçmedim.** Bağlam: Çemişgezek'in kendi gövdesi yok. `dolgu.py:506` (`_paylas_surtunme`)
"boşluk/bindirme yok" vaat ediyor; gözlem doğruysa bu ayrı bir dolgu hatasıdır (duvar aşımıyla
aynı aile: sorun sayılıp geçiliyor).

## Borç

- Dolgu × dolgu üst üste tarama (`dolgu.js`te kesit başına kesişim) — **denenmedi**; ağır, mesai
  dışı HAVVA ya da LAB.
- Kuralın bu 15 dışındaki etkisi (kaç devlet kısmen küçüldü) — **ölçülmedi**.
- `MOTOR_TARIH_BASI_MERKEZ`in önbellek tuzuna girip girmediği — **okunmadı**.
- 4. kademe peteklerin hangi merkeze devredildiği (o toprak şimdi kimin renginde) — **ölçülmedi**.

---

# EK 2 — Dolguda üst üste boya: paylaşım ikişerli yapılıyor (30.11.2026 20:26, HAVVA)

**LAB ölçümü (benim değil):** 1453, Karadeniz Ereğli–Devrek kutusu (30,6–33°D / 40,7–41,75°K):
`candar` + `candar` (özdeş değil) + `osmanli`, üçü de cins `paylasim`; 483 çoklu boyalı noktanın
482'si bu üçlü. Geniş tarama (−10..135°D, 5..60°K, 0,5° adım): 14.301 boyalı noktanın 20'sinde
farklı devletlerin dolguları çakışıyor. Çemişgezek 1300 (`ilhanli` + `memluk`) aynı aileden olabilir.

**Neden [KODDAN OKUNDU, koşuyla sınanmadı]:** çekişmeli toprak **devlet çifti başına** bölünüyor;
üç devletin birden istediği yerde üç ayrı bölme yapılıyor ve sonuçlar birbirinden habersiz yazılıyor.

- `dolgu.py:1107-1143` (`_devlet_hesap`, bu koşunun yolu: `MOTOR_BDOLGU_YOL` yazılmamış ⇒ varsayılan
  `"devlet"`, `dolgu.py:140`): her komşu talep `j` için `ort = t_i ∩ ham_j` alınır, `_paylas(ort,
  [i, j])` çağrılır, `i`nin payı "paylasim" diye eklenir. Başka bir çiftin sonucu hiç çıkarılmaz.
- Eski "butun" yolu da aynı: `dolgu.py:1498-1505`. Yani kusur bu koşuda doğmadı, tasarımda var.
- `_paylas_surtunme` (`dolgu.py:499-545`) yalnız iki adayla çalışır (`len(adaylar) == 2`, satır 566).
  "Boşluk/bindirme yok" vaadi (satır 506) **tek bir çift için** doğru; üç talepte tutmuyor.
- Sonuç: `n` devletin istediği bir nokta `n·(n−1)/2` kez boyanır (2 → 1, **3 → 3**, 4 → 6).
  Üçlüde: hücrenin sürtünmeli sahibi A ise A, hem (A,B) hem (A,C) çiftini kazanır ⇒ **iki ayrı A
  parçası** (kesişim alanları farklı olduğu için özdeş değil); (B,C) çifti de o hücreyi "en yakın
  etiketli hücre"ye göre B ya da C'ye verir ⇒ üçüncü boya. LAB'ın gördüğü `candar + candar +
  osmanli` tam bu desen (üçüncü talep sahibi pay alamamış).
- Bu koşuda daha görünür olmasının olası nedeni [TAHMİN]: 5 gün tavanı sahipsiz toprağı büyüttü,
  10 günlük dolgu ufku (`MOTOR_DOLGU_UFUK_GUN=10`) üç talebin kesiştiği alanı artırdı.

**Sınanabilir öngörü:** çakışma noktalarında parça sayısı 3 (ya da 6) olmalı; yalnız 2 parçalı
çakışma bu açıklamaya uymaz (eşik altı kırpma ya da duvar kesmesi dışında). Çemişgezek 1300'de
parça sayısı 3 çıkarsa aynı kusurdur.

**Düzeltme önerisi (sonraki koşunun listesi):**
1. Paylaşımı çift başına değil **hücre başına bir kez** yap: `_paylas_surtunme` `n` adayla çalışsın;
   hücrenin sürtünmeli sahibi adaylardan biriyse ona, değilse **bütün adaylar** arasında en yakın
   etiketli hücreye gitsin. Her devlet aynı ızgarayı okuduğu için "devlet" yolunun yerelliği ve
   önbelleği bozulmaz (devlet `i`nin payı = `t_i` içinde etiketi `i` olan hücreler).
2. Kesit sonunda denetim: dolgu parçaları ikişer ikişer kesişmemeli (alan ≥ eşik). Kesişen sayılıp
   adıyla basılsın; sayı > 0 ise iniş dursun. (Duvar aşımı ve sınır kısıtı hatasıyla aynı ders:
   sayılıp geçilen sorun yayına kadar görünmüyor.)
3. `dolgu.py` değişir ⇒ en az Ⓑ dolgu yeniden koşar (bu koşuda 28 sa 15 dk). Motor düzeltmeleriyle
   aynı koşuya bindirilmeli.
- Koşusuz geçici çare (önermiyorum): iniş adımında `dolgu.js` parçalarını öncelik sırasıyla
  birbirinden çıkarmak. Kazananı keyfî seçer; yalnız yayın acilse.

**Sonraki koşunun düzeltme listesi (bu belgedeki dört kalem):** ① sınır kısıtı hatası (8a) ·
② duvar aşımı · ③ merkez kuralı istisnası (Emre kararı bekliyor) · ④ dolgu paylaşımı üçlü çakışma.

**Borç:** öngörünün ölçümle sınanması (parça sayısı 3 mü) — **denenmedi**; yayındaki (Koşu 39)
dolguda aynı çakışmanın olup olmadığı — **ölçülmedi**; üçten fazla talepli alanın toplam km²'si —
**ölçülmedi**. *(İlk ikisini LAB ölçtü; bkz. EK 3.)*

---

# EK 3 — Öngörünün sınanması (LAB) ve uymayan 104 nokta (30.11.2026 20:32, HAVVA)

**LAB sınaması (benim değil; iniş denemesi, 0,25° dünya ızgarası, iç noktalar):**

| | Nokta |
|---|---|
| `n·(n−1)/2` sayısına **uyan** | 2.514 |
| uymayan | 104 (1800: 3 · 1914: 101 · 900, 1300, 1453: 0) |
| uyanlarda görünen devlet sayısı `n−1` olan | 2.503 |
| yayındaki `dolgu_once1281.js`te uyan | 101 / 101 |

- Öngörü büyük ölçüde tuttu; kusur yayındaki dolguda da var (EK 2'deki "tasarımda var" hükmüyle uyumlu).
- Uymayan örnekler: 1800 ~54,1°D 41,6°K 4 parça (`hive` + `kazak-hanligi` + `turkmen` ×2) ·
  1914 ~17°D 65°K (`finlandiya` + `isvec` ×3, 35 nokta) · ~28,6°D 70,6°K (`finlandiya` ×3 +
  `norvec`, 18) · ~142°D 8,9°G (`avustralya` ×2, 17) · Guyana ve Şili'de aynı devlet ×2.

## Uymayanlar için aday neden: duvar, çakışan parçaların bir kısmını kesiyor [KODDAN OKUNDU, sınanmadı]

- Paylaşım **önce** yapılıyor, duvar **sonra** uygulanıyor ve yalnız o devletin kendi parçalarını
  kesiyor (`dolgu.py:1171-1188`). Üç talepli noktadaki üç boyadan biri, parçanın sahibi o noktada
  antlaşma hattının karşı yakasındaysa siliniyor. Sayı `n·(n−1)/2`den **küçük** çıkıyor:
  3 − 1 = **2** (aynı devlet ×2), 6 − 2 = **4** (bir devlet ×3 + bir başkası).
- Örneklerle uyum:
  - ~142°D 8,9°G, 1914 = Papua güney kıyısı. Talep sahipleri Avustralya, Almanya, Hollanda olmalı
    [TAHMİN]; sınırların ikisi de antlaşma hattı. `avustralya` iki çiftini kazanıyor (×2), üçüncü
    çiftin parçası kendi duvarında kesiliyor ⇒ 2.
  - ~17°D 65°K, 1914 = İsveç'in iç kesimi. `isvec` ×3 (dört talepli, üç çifti kazanmış) +
    `finlandiya`; kalan iki parça duvarda kesilmiş ⇒ 6 − 2 = 4.
  - ~28,6°D 70,6°K = Varanger; aynı desen (`finlandiya` ×3 + `norvec`).
- Tarih dağılımı da bunu destekliyor: duvar kesit gününe göre kuruluyor (`duvar_fn(a)`,
  `dolgu.py:1662, 1779`) ve yalnız antlaşma hatlarından oluşuyor. Antlaşma hattının az olduğu
  900 / 1300 / 1453'te uymayan 0; 1800'de 3; 1914'te 101. `dolgu_once1281.js`te 101/101 uyması da
  aynı yöne bakıyor (1281 öncesinde hat yok).
- **Açıklanmayan:** 1800'deki 3 nokta (`hive` + `kazak-hanligi` + `turkmen` ×2 = 4 parça). Duvar
  kesmesi tek başına bu bileşimi vermiyor (dört talepte asıl sahip ×3 görünmeliydi). LAB'ın öteki
  adayı — delik talebi `t`de var, `ham_j`de yok (`dolgu.py:1099-1102` ile `1115`) — burada geçerli
  olabilir: delik yalnız sahibinin hesabına girdiği için komşu o alanı "çekişmesiz" sayar ve kendi
  özel payına da yazar. **Sınanmadı.**

**Sınanabilir öngörü (LAB için):** uymayan 101 noktanın (1914) her birinde eksik parçanın sahibi,
o noktayı kendi tarafından ayıran bir antlaşma hattının karşı yakasında olmalı; duvarı o noktayı
kesmeyen bir devletin parçası eksikse bu açıklama yanlıştır.

## Düzeltmeye etkisi

- Kusur aynı (ikişerli paylaşım); EK 2'deki düzeltme uymayanları da kapatır.
- **Tasarım notu:** tek bölmeye geçerken duvar **bölmeden önce** hesaba katılmalı — bir hücrenin
  adayları yalnız duvarı o hücreyi kesmeyen talepler olmalı. Bugünkü sırayla (önce böl, sonra kes)
  iki talepli yerde de kazanan devlet duvarın karşı yakasındaysa parçası silinir ve hücre **boş**
  kalır; öteki devlet orayı istediği hâlde alamaz. [KODDAN OKUNDU; bu yüzden kaç km² boş kaldığı
  **ölçülmedi**.]
- Delik talebi de komşunun gördüğü talebe (`ham`) eklenmeli; yoksa tek bölmede de aynı asimetri kalır.

**Borç:** 1914 öngörüsünün sınanması — **denenmedi** (LAB'da yapılabilir, hafif). 1800'deki 3
noktanın nedeni — **bulunamadı**. Duvar yüzünden boş kalan çekişmeli toprağın alanı — **ölçülmedi**.
