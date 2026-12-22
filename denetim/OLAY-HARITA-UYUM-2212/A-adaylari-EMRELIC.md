# A? adaylarının yerleşim zinciri kontrolü (EMRELİC, 22-23 Aralık 2026)

Yöntem: ilgili yerleşimin `data/yerlesimler*.js` kaydındaki `s:` zinciri okundu (modelsiz, salt okur) ve madde gününü
kapsayan dönemle karşılaştırıldı. Harita verisi "koşu öncesi"dir; zincirdeki değişiklik henüz haritaya inmemiş olabilir.
Hiçbir veri dosyasına yazılmadı. Sınıf: **GERÇEK** = zincirde/veride kusur · **BAYAT** = zincir doğru, harita eski koşudan ·
**ARAÇ** = ölçüm aracının yanlış alarmı · **MODEL** = zincir tasarım kararı, madde ile uyuşmuyor.

| Madde | Zincir (ilgili kayıt) | Sınıf | Not |
|---|---|---|---|
| Tebriz 1054-04-12 (Revvâdî→Selçuklu) | Tebriz: `1000-01-01→1054-01-01 revvadi ; 1054-01-01→1059-01-01 buyuk-selcuklu ; 1059→1062 revvadi ; 1062→1118 buyuk-selcuklu` | **GERÇEK** | Zincirdeki geçiş yer tutucu 1054-01-01; madde 1054-04-12 (≈102 gün fark, ±30 dışı). 1059-1062 arası Revvâdî'ye dönüş kaynağı ayrıca doğrulanmalı. |
| Humus 1090-03-06 | Humus: `1000→1090-03-06 __BOSLUK__ ; 1090-03-06→1103 buyuk-selcuklu` | **BAYAT** | Zincir madde gününe tam oturuyor; haritadaki değişimin görünmemesi eski koşudan. Yeni koşudan sonra yeniden ölçülmeli. |
| Cizzah/Afşin 893-03-23 | Cizzah: `0680→0893-03-23 __BOSLUK__ ; 0893-03-23→0999 samani` | **BAYAT** | Zincir 893-03-23'te Samanî'ye geçiyor (madde ile aynı gün); yeni koşuyla görünmeli. |
| Samanî İsmail Talas/Taraz 893-03-23 | Taraz (Evliya-Ata): `0840→1041 karahanli` (893'te Samanî dönemi yok) | **GERÇEK** | Madde Taraz'ın 893'te Samanî'ye geçtiğini söylüyor; zincirde 840'tan Karahanlı. Zincirin Karahanlı başlangıcı (840) ile çelişiyor; kaynaklı çözüm gerekir. |
| Sâve Savaşı 1119-09-10 (Rey, Mâzenderan alındı) | Rey (35.594,51.447): `s` boş (sahibi yok) | **GERÇEK** | Rey yerleşiminin hiç dönemi yok; en yakın petek komşuya emiliyor. Rey ve Kümis/Damgan zinciri yazılmalı. |
| Revan 1827-10-13 (Paskeviç Revan'ı aldı) | Revan: `1747→1828-02-22 revan-hanligi ; 1828-02-22→1917 rusya` | **MODEL** | Rus işgali (Ekim 1827) ile Türkmençay (22 Şubat 1828) ayrı günler; zincir yalnız antlaşma gününü tutuyor. İşgal günü modellenecek mi karar gerek. |
| Zakafkasya 1797-02-16 (Rus çekilişi) | — | **MODEL** | 1796 geçici işgali zincirde yok; çekiliş tek başına değişim üretmez. Madde türü "geçici sefer" olarak ayrılabilir. |
| Kudüs 638-01-23 (Hz. Ömer teslim aldı) | Kudüs: `0629→0638-01-01 bizans ; 0638-01-01→1244 __BOSLUK__` | **ARAÇ** | Zincir madde gününe 22 gün yakın; "9217 km uzak" alarmı aracın yer adını Java'daki `Kudus (-6.81,110.84)` kaydına çözmesinden. |
| Sâsânî Kudüs 614 / Herakleios 629 | Kudüs: `0395→0614-01-01 bizans ; 0614→0629 sasani ; 0629→0638 bizans` | **ARAÇ** | Aynı Java `Kudus` yanlış çözümü (6780/9059 km). Zincir yıl yer tutucusuyla uyumlu (madde de 01-01). |

## Bulgular

1. **Araç hatası:** `yer adı → koordinat` çözümlemesi `Kudüs` için Java'daki `Kudus (-6.81,110.84)` kaydını seçiyor; Kudüs'teki üç madde yanlışlıkla "uzakta" sayıldı. (HAVVA aracını `Kudüs` için `(31.777,35.234)` ya da `odak_yer` önceliğiyle düzeltebilir.)
2. **Bayat harita:** Humus ve Cizzah zincirleri zaten doğru; haritanın eski koşudan olması alarm üretiyor. Yeni koşudan sonra yeniden ölçülmeli.
3. **Gerçek veri kusurları (kaynaklı çözüm gerekir, düzeltilmedi):** Tebriz geçiş günü (1054-01-01 → 1054-04-12), Taraz/Talas 893 Samanî, Rey'in boş zinciri.
4. **Tasarım kararı:** Revan işgal günü ve Zakafkasya 1796-97 geçici işgali.
