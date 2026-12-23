# 6 `__BOSLUK__` yerleşimi neden boyalı? — 23 Aralık 2026

Yalnız okuma: veri ve motor değişmedi, ağır havuz okunmadı, tarihî kaynak okunmadı.

## Sonuç

**Altısında da sebep aynı: `bit:"1281-01-01"`. Boyanmaları post-it #265'in kasıtlı sonucudur**
(commit `4360da82c`, main'e `f21199215` 18.12; harita koşusu `1220-205348` bunu içerir; BORC B-265-1).
Nokta 1281'den sonra sahnede değildir; peteği komşulara devredilir ve onların rengine boyanır.
`__BOSLUK__` dönemi burada "delik" demek değil, devri tetikleyen "yazılı dönem"dir.

Kanıt (`data/yerlesimler_once1281_yt_iran_orta_asya.js`, satır 9-64: altı kayıtta
`s:[1281-01-01 → 2000-12-31 __BOSLUK__]` + `bit:"1281-01-01"`; kayıt metni de "peteğin komşulara devri
içindir" der):

- `arac/uret_petek.py:5461` `_sahipli`: `s:` içinde herhangi bir dönem (`__BOSLUK__` dahil) "yazılı sahip" sayılır.
- `arac/uret_petek.py:5890` `devir_kumesi`: `bit ≤ g` ve `_sahipli` ⇒ nokta devredilir.
- `petek_epok` (aynı dosya, `_varlik_anahtar` sonrası): devredilen peteği sahnedeki komşulara paylaştırır.

## Adaylar

| aday | hüküm |
|---|---|
| (a) tarama yanlış | **Evet, sınıflamada.** Ad ve dönem eşleşmesi doğru, ama `tara.py` `var_mi` yalnız `kur`/`yik` okuyor; veride `yik` alanı hiç yok (0 kayıt), yok oluş alanı `bit`tir. Sahneden çıkmış nokta "boyalı `__BOSLUK__`" diye raporlandı. Harita ölçümü doğru. |
| (b) komşuya emilme | **Evet, mekanizma budur** (`bit` devri). 3 km içinde mükerrer yok; en yakın mükerrer benzeri Tirmiz–Termez 8 km. |
| (c) B dolgu / kural ③ | Hayır. A katmanında zaten boyalı; dolgu devredilen noktayı atlar (`if j in _dv: continue`). |
| (d) `isg:`/`kd:` | Hayır. Kayıtlarda yok; sebep `bit:`. |

## Nokta başına

Komşu = o gün sahnedeki en yakın nokta (kuş uçuşu). "Harita" = `bosluk-yerlesim.tsv` A katmanı.

| nokta | en yakın komşular | harita 1300 / 1500 / 1700 / 1850 / 1914 / 2000 | not |
|---|---|---|---|
| Bactria (bölge) | Termez 23 km, Belh 76 | çağatay / buhara / buhara / buhara / buhara / özbekistan | Termez ile aynı |
| Tirmiz | Termez 8 km, Belh 62 | Bactria ile aynı | Termez'in eski adlı ikizi |
| Soğd (bölge) | Şehrisebz 11 km, Semerkant 78 | çağatay / buhara / buhara / buhara / buhara / özbekistan | Şehrisebz ile aynı |
| Tohâristân (bölge) | Belh 9 km, Termez 58 | çağatay / timurlu / buhara / afganistan / afganistan / afganistan | Belh ile aynı |
| Bagram (şehir) | Kâbil 53 km | çağatay / timurlu / bâbürlü / afganistan / afganistan / afganistan | Kâbil ile aynı |
| Kunduz (şehir) | Chah Ab 113 (yalnız 1914, 2000), Termez 151, Külâb 155, Belh 175 | çağatay / buhara / buhara / buhara / afganistan / **özbekistan** | **2000'de yanlış: Kunduz Afganistan'da** |

Kunduz 2000'de daha yakın Afgan noktaları (Chah Ab 113, Qaranghu Toghai 122 km) varken noktanın kendisinin
neden Özbekistan boyandığı **ölçülmedi** (olası: paylaşım kuş uçuşu değil yürüyüş maliyetiyle).

## Kapsam

`bit ≤ g` olan 643-709 noktadan o gün `__BOSLUK__` yazılı olanlar her kesitte tam 6: bu altı. Taramanın
(d) "A'da boyalı 6" sayısının tamamı budur; bu sınıfta motor hatası yok.

## Öneri (uygulanmadı)

1. **Tarama (küçük iş):** `var_mi`de `y.get("yik")` yerine `y.get("bit")`; koşu sonrası yeniden tarama bununla
   yapılsın. Aynı kusur 643-709 ölü noktayı bütün kesitlerde canlı saydırdı: (a) `kendi_yerlesim`, (c)
   `en_yakin`/yerleşim sütunları ve (d) sayıları etkilenebilir (ne kadar: ölçülmedi). Geometri ölçümü etkilenmez.
2. **Veri, öncelik Kunduz:** yaşayan şehirlerde (Kunduz, Bagram) `bit:` "yok oluş" anlamına aykırı ve haritada
   beyansız sahiplik üretiyor. Kaynak merdiveniyle 1281-2000 zinciri yazılıp `bit:` kaldırılsın
   (BORC B-265-3 ve D-KASA-KUNDUZ-1218 ile aynı iş).
3. **Bölge temsilcileri ve Tirmiz:** `bit:` kalabilir (Tirmiz'in devamı Termez kaydı); değişiklik gerekmez.
4. **Motor:** değişiklik önerilmiyor; koşu gerektirmez.

Ölçülemeyen/yapılmayan: komşu sahipliklerinin tarihî doğruluğu (ör. 1850'de Kunduz = Buhara) sınanmadı.
