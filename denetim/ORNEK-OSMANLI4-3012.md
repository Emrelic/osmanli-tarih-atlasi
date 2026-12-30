# Örneklem — gezi-osmanli4-3012 (fb03291b0, taban 12f468b22) · 30.12.2026

Yalnız metin; veri düzeltilmedi. TDV'ye istek, Chrome, denetle yok. Ölçüm fb03291b0'ın `data/` ağacında yapıldı.

**Hüküm: GİRER (sınırda).** Dalın kendi değişikliklerinde YANLIŞ 1, BEYANSIZ 0. "235 bakıldı" kaydı ise içerik temiz demek değildir: 12 örnekte 3 açık hata gözden kaçmış (hepsi dalın öncesinden).

## 1. Değişiklikler (9/9)
| Madde | Hüküm | Not |
|---|---|---|
| m-013233 | VAR | 1645-1715 = 70 yıl |
| m-013238 | VAR | İnebahtı veride 1700-01-01'den beri `d`; çıkarılması doğru |
| m-013454 | VAR | Arpaçay 19 Haziran 1735 (m-013467); 1734 kartında olamaz |
| m-013487 | VAR | Bilgi `ic_not_d`de duruyor. Eski çelişki: `ic_not_d` "toprak etiketi kasten yok" der, alan `toprak:true` |
| m-013354 | VAR | Cümle `ic_not_d`ye taşındı |
| m-013312 → m-013311 | **YANLIŞ** | Karta "Sefâretnâme Lâle Devri yenileşmesine ilham verdi (Gezer, Belleten 88/311, 2024, s.163)" yazıldı. Silinen kart Gezer'i yalnız **gün** için gösteriyordu. Makale açıldı (belleten.gov.tr/tam-metin/3754): Gezer bu görüşü eleştirir; "Osmanlı/Türk modernleşmesi için esaslı program önerecek birisi söz konusu değildir" der ve katkı için Ebubekir Ratib'i beklemek gerektiğini yazar. Atıf cümleden çıkmalı, `kaynak`ta gün teyidi olarak kalmalı |
| m-013396 → m-013397 | VAR | Kayıp: "1747'ye kadar 17 eser, 23 cilt" |
| m-013444 → m-013442 | VAR | 300 + 301 taşındı. `ekokuma_bilim_03.js` iç notu hâlâ m-013444'ü anıyor |
| m-013590 → m-013586 | VAR | Kayıp: 1744/1745 yıl farkı beyanı, Dir'iye kaynağının alıntısı, Osman b. Ahmed. Eklenen son cümle ilk cümlenin tekrarı |

Silinen kimlikler: kalan dört kartın hiçbirinde `ic_not_birlesim` yok; iz yalnız commit mesajında ve belgede. `kronoloji_sira.json` ve `paket_01.js` eski kimlikleri taşıyor (kapıda yeniden üretilmeli).

## 2. "Bakıldı" örneği
Defterde bu tura ait satır 235 (sayı doğru; son gün 1774-06-25). Küçük Kaynarca ve Kırım 1783 önceki turun satırlarında olduğundan bu 235'in dışındadır. Tohumlu rastgele 12 satır (`GEZI-BAKILAN-EMRELIC.txt`te olanlar elenip yenisi çekildi):

- **Hatasız görünen 9:** 1711-01-01 · 1711-07-21 Prut · 1720-01-01 · 1720-09-02 Sardinya · 1722-04-05 Paskalya · 1726-01-01 · 1740-05-30 · 1759-11-09 Ahmednagar · 1770-04-29 Botany Bay. Gün ile kırılma veri düzeyinde uyuşuyor; kaynakları tek tek açılmadı.
- **m-013142 (1708-04-04) Oran: YANLIŞ.** Terki Hassaine, "Oran au XVIIIe siècle", Insaniyat 23-24 (2004), açıldı: "le 20 janvier 1708, Oran tomba…"; Mers-el-Kébir 3 Nisan'a kadar dayandı. Veride Oran da 1708-04-04'te geçiyor (76 gün geç, beyan yok). Aynı makale atlasta Mersa'l-Kebîr'in 1792 günü için zaten kaynak.
- **m-013835 (1770-09-27) Bender: YANLIŞ (metin).** "Arkasından Akkirman ve Kili de düştü" der; veride Kili 1770-09-01'de, yani Bender'den **önce** düşer (Sytin VE, 21 Ağustos J). Akkirman 10-09 doğru.
- **m-013269 (1717-08-18) Belgrad: YANLIŞ (metin).** "Karlofça'dan sonra 1690'da geri alınmış" der; Karlofça 1699'dur, 1690 ondan öncedir.

Hedefli bakış (veri): Belgrad 1717/1739, Temeşvar 1716, Krayova 1718/1739, Azak 1711/1739, Tiflis 1723/1735, Tebriz 1725/1730, Hemedan 1724/1730, Kerç-Yenikale-Kılburun 1774, Bahçesaray 1783 maddeleriyle uyuşuyor. 1700-1788 arasında `d`/`v`/`isg` kırılıp ±30 günde hiç maddesi olmayan yer 0 (yalnız gün sayımı; konu eşleşmesi değil).
Ek not: m-013196 kuşatmayı "11 Temmuz 1711" (Jülyen görünüyor), antlaşmayı 21 Temmuz verir; aynı kartta takvim karışık.

## 3. Açık listesinin sınıfı
| Kalem | Belgede | Ölçülen |
|---|---|---|
| m-013418 Nahçıvan 1730 | kaynak ister | Doğru, veri/metin hatası: Nahçıvan `d` 1735-06-19'a kadar kaynaklı; başlık düzelmeli |
| Kapan 1724 (kimliği m-013367) | kaynak ister | Doğru. Osmanlı dilimi bilerek yazılmamış (Davit Bek beyanı); kart ile kayıt çelişiyor |
| II. Mustafa, Edirne | kaynak ister | Kartın `kaynak`ında "Edirne'de vefat etti" TDV alıntısı var; kaynaksız değil, itiraz başka kaynak ister (TDV açılmadı) |
| Riyad 1773 öncesi | kaynak ister | **Yanlış sınıf:** veri 1773'te başlıyor; eski koşu ya da komşu petek, koşudan sonra bakılmalı |
| Hotin 08-28 / 08-30 | kaynak ister | **Hata değil:** 28'i Stavuçani, 30'u kalenin teslimi (ESBE: iki gün sonra) |
| Orsova 1717-01-01 | boya | **Veri:** beyanlı yıl hassasiyeti. Kendi kaynağı 27 Ağustos 1717 der; Mehádia o günü kullanıyor |
| Suda / Spinalonga | boya | **Veri:** iki kale için yerleşim noktası yok; m-013245 düşüşlerini anlatıyor |
| Ukek / Beldjamen | boya | **Veri:** `s:rusya` 1556-1917, bitiş yok; koşu düzeltmez |
| Oran 1732, Tabarka, San Marino | boya | Veri dilimleri var; motor/eski koşu tarafı (görüntü açılmadı) |
| Urmiye güneyi, Musul doğusu | boya | ÖLÇÜLMEDİ (Urmiye'nin kendi dilimi 1724-1730 var; delik geometrisi görüntü ister) |

## Yapılacak (öneri)
Girişten önce: m-013311'de Gezer atfını cümleden çıkar. Sonra: Oran 1708-01-20 (madde Mersalkebîr'le ayrılmalı), m-013835 ve m-013269 cümleleri, dört karta birleşim notu.
