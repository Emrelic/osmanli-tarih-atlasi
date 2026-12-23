# Olay-harita uyum, grup 2 — KASA incelemesi (23 Aralık 2026)

Veriye yazılmadı. Uyum aracı yeniden koşturulmadı. `inceleme-EMRELIC.md` grup 2 tablosunun üstüne kurulur.
Ek olarak: (a) madde kaydı ile `s:` zinciri okundu, (b) UYUMSUZ satırların noktaları son koşunun taban gövdesinde
(`devletler_harita.js`, scratchpad'e çözüldü) salt okuma ile yoklandı, (c) birkaç akademik kaynak tarandı.
B dolgu katmanı ve koşu 1218'in ortam değişkenleri okunmadı.

## Ana bulgu: "yer tutucu gün" açıklaması 13 satırda yanlış

Bu satırlarda zincir kırılması madde günüyle AYNI gündedir; alarmın sebebi gün değildir. 1281 öncesinde motor
k≥4 noktaya kendi peteğini vermiyor, peteği en yakın merkeze devrediyor (`arac/uret_petek.py` 1305-1312,
`MOTOR_TARIH_BASI_MERKEZ`, varsayılan `mo`). 13 noktanın hepsi k:4; harita o günlerde noktada ya merkezin
sahibini gösteriyor (Rize → Trabzon: bizans 1098-03-10'a dek; Ereğli ve Silifke → selcuklu; Alaşehir → bizans
1074-1078) ya da hiçbir devleti göstermiyor (Sivrihisar, Bolu, Besni, Tosya ve çevrelerindeki 4'er deneme noktası).
Sonuç: madde okunduğunda haritada değişim görünmüyor. Bu bir tasarım sonucudur; veri düzeltmesiyle kapanmaz.
Sebep bağlantısı koddan ve k değerlerinden çıkarımdır; koşuda devir günlüğü okunmadı.

## UYUMSUZ 34 satır

Sayım: GERÇEK-GÜN 1 · GERÇEK-ZİNCİR 3 · ARAÇ 12 · TASARIM 17 · BAYAT 0 · BELİRSİZ 1.
(`[n]` = `KRONOLOJI_SINIR_ONCE1281_GERIYE[n]`, `ROMA[n]` = `KRONOLOJI_SINIR_ANTIK_ROMA[n]`.)

| Madde | Sınıf | Gerekçe / öneri |
|---|---|---|
| KOMSU[27] Debre 1283-01-01 | GERÇEK-GÜN | Maddenin `gun` alanı ve `d` metni 1284 diyor, zincir ve harita 1284-01-01, yalnız `t` 1283. Öneri `1284-01-01` (Popović & Zervan 2022, maddedeki alıntı). TDV 1283: ÇELİŞKİ adayı. |
| OLAYLAR_ORTACAG_BEKLEYEN_ACIK[43] Taormina 962 | GERÇEK-ZİNCİR | Zincirde 909-1079 arası `__BOSLUK__`; Bizans dönemi ve 962 Kelbî fethi yok. |
| [414] Kadıköy 1402-07-28 | GERÇEK-ZİNCİR | Zincirde Bizans 1329-06-01'de bitiyor; 1402-07-28'de biten Osmanlı `d:` dönemi. Madde "Bizans sona erdi" diyor: madde yanlış (kaldırma adayı). |
| [415] Kadıköy 1352 | GERÇEK-ZİNCİR | Zincirde Osmanlı 1329-06-01'den (POST-IT #198); 1352 maddesi onunla çelişiyor, dayanağı "muhtemelen". |
| ROMA[6] Kudüs 395-01-17 | ARAÇ | Zincir ve harita aynı gün. `Kudüs` adı Java `Kudus` kaydına çözülüyor (A-adaylari). |
| ROMA[15] Kudüs 614 | ARAÇ | Zincir ve harita 614-01-01. Gün adayı: Mayıs 614 (Stoyanov s.7); başlangıç günü kaynaklarda ayrışıyor. |
| ROMA[16] Kudüs 629 | ARAÇ | Zincir ve harita 629-01-01. Yıl çelişkili: aşağıda ÇELİŞKİ 2. |
| ROMA[17] Kudüs 638 | ARAÇ | Zincir 638-01-01, pencere içinde. Ayrıca `t:0638-01-23` kaynaksız gün (`kesinlik:yil`, "gün yok"): kural ihlali adayı, `0638-01-01` olmalı. |
| ROMA[24], [25], [264]-[268] Sicilya 440 (7) | ARAÇ | Koddan doğrulandı: `devlet:__BOSLUK__` olunca `taraflar` yönü ters çevriliyor, bati-roma'nın kaybı "artış" bekleniyor. Harita 440-01-01'de bati-roma → boş. İçerik sorunu: ÇELİŞKİ 1. |
| ANTIK_BIZANS_KOMSU[9] İskenderiye 629 | ARAÇ | `devlet:bizans` kazanan ama `tur:toprak-kayip` (tür yanlış, `toprak-kazanc` olmalı). Harita 629-01-01'de dönüyor. Kendi kaynağı Haziran 629 (Iranica): `t` ve zincir `0629-06-01` adayı. |
| [14] Sivrihisar 1074 | TASARIM | k:4 devri (ana bulgu). Yalnız yıl; gün bırakıldı. |
| [71] Divriği 1068-03-13 | TASARIM | k:4 (Malatya). Gün fetih değil son tanıklık günü (madde beyanı). |
| [117] Sisam 1093 | TASARIM | k:4 (İzmir); harita 1092-1093'te noktada boş. |
| [119] Sisam 1225 | TASARIM | k:4; harita 1224-1225'te bizans (zincir latin). |
| [123] Alaşehir 1075 | TASARIM | k:4 (Kütahya). `buyuk-selcuklu` dönemi koşu tabanından (4a7d7c9f4) sonra eklendi; tabanda da 1075 kırılması vardı. |
| [124] Alaşehir 1098 | TASARIM | k:4. |
| [126] Bolu, Safranbolu 1196 | TASARIM | k:4. Safranbolu noktası haritada 1194'ten selcuklu. |
| [130] Ereğli 1077 | TASARIM | k:4 (Konya); harita 1075'ten selcuklu. |
| [132] Silifke 1175 | TASARIM | k:4 (Konya). |
| [137] Rize 1098 | TASARIM | k:4 (Trabzon). |
| [151] Adıyaman 1066 | TASARIM | k:4 (Malatya). |
| [152] Besni 1084 | TASARIM | k:4 (Malatya). |
| [256] Tosya 1082-06-01 | TASARIM | k:4 (Kastamonu). |
| BENELUX[2] Tournai 1 | TASARIM | Yerleşim doğuşu `toprak:true`; dönem ufkun ilk gününde başlıyor, değişim olamaz. |
| BENELUX[4] Maastricht 50 | TASARIM | Yerleşim doğuşu; 43 km² < 50 km² eşiği. Başlıktaki köprü, maddenin kendi `ic_not`una göre kaynakta yok. |
| OLAYLAR_T5_1000A[9] Malatya 1074 | TASARIM | Zincir ve harita 1074'te bizans → malatya-ermeni-beyligi; madde `taraflar:[bizans]` kazanç sayıyor. Taraf kararı gerek. |
| OLAYLAR_DIN_ISA_1120[3] Kudüs 70 | TASARIM | `tur:din` maddesi `toprak:true`; toprak değişimi yok. |
| OLAYLAR_2S_0919[87] Berat 1343 | BELİRSİZ | Madde 1343 (Nicol: "may have fallen by 1343"), zincir ve harita 1345-01-01 (aynı sayfa: iki yıl içinde). ÇELİŞKİ 3. |

## ÇELİŞKİ adayları (deftere işlenmedi)

1. **Sicilya 440.** TDV `sicilya` (maddedeki alıntı): "Vandallar 440'ta adayı aldı". I. Gelarda, "Lilibeo e i Vandali",
   *JÖB* 61 (2011) 135-146, s.141: ada 468 öncesinde hiç tümüyle Gaiserich denetiminde olmadı; 440 bir akındır,
   468'den sonra Vandal egemenliği "neredeyse kesin". Doğruysa 7 madde ve zincirlerin 440 kırılması yanlıştır.
   Tek bağımsız akademik kaynak okundu; ikinci kaynak gerekir.
2. **Haç'ın Kudüs'e dönüşü / şehrin geri alınışı.** TDV `kudus`: 629. Y. Stoyanov, *Defenders and Enemies of the True
   Cross* (ÖAW, 2011) s.7: Mart 630 ("reportedly"). Zuckerman (TM 17, 2013) okunmadı. 21 Mart günü akademik metinden
   doğrulanmadı.
3. **Berat:** madde 1343 ↔ zincir 1345 (ikisi de Nicol s.127'ye dayanıyor).
4. **Debre:** TDV 1283 ↔ Popović & Zervan 1284 (bir başka kaynak 1282; maddede beyanlı).

## Vikipedi

34 maddenin hiçbirinde `kaynak:` Vikipedi değil. Tournai ve Maastricht'te eski Vikipedi dayanağı değiştirilmiş
(`ic_not_d`); yüzyıl tarihi hâlâ dayanaksız (Tournai).

## ÖLÇÜLEMEDİ 85 satır (betikle)

- Sebep: 85/85 "tarih okunamadı/MÖ"; hepsi `-YYYY-AA-GG` biçiminde MÖ tarih.
- Devlet: roma-cumhuriyeti 45 · roma-imp 39 · likya-birligi 1. Üçü de harita dönemlerinde VAR; "kimlik yok" 0.
- Tür: isgal 49 · siyaset 33 · kurulus 2 · toprak-kayip 1. Gün: 01-01 51 · 01-16 33 · 03-01 1.
- `grup2.tsv` aracın negatif yıl desteğinden (86f926a53) önce üretilmiş; grup 2 yeniden koşturulunca ölçülebilir.

## Okunamayan / denenmeyen

- maajournal.com 1028 (Sicilya): 403, başka yolla denenmedi.
- TDV: bu turda çekilmedi; TDV alıntıları maddelerdeki `kaynak:` metnindendir.
- Sivrihisar, Alaşehir, Bolu, Ereğli, Silifke, Rize, Adıyaman, Besni için yeni gün araştırması yapılmadı
  (alarmın sebebi gün değil).
