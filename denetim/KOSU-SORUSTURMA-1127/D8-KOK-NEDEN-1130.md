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
- 8k ve gövdesiz devletler tek başına koşu gerektirmez; önce karar ister.
