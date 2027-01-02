# Emre notları 771-783: kod önerileri (02.01.2027)

Ölçüm: yayındaki harita (koşu 1231b), 2000-01-01; gerçek sınır Natural Earth 10m. Motor ve dolgu koduna dokunulmadı,
öneriler koşulmadı. Tablo: `denetim/EMRE-NOT-AFRIKA-0201.tsv`.

| Kod | Yer | Kusur | Öneri | Kanıt |
|---|---|---|---|---|
| K1 | `arac/uret_petek.py:8796` `_sk_ic`, `_sk_aktif_hatlar`, `:8715` `_sk_pay`, `:8591` `_sk_imza` | Hat yalnız iki tarafının gövdesini kırpar. Üçlü noktada toprak en yakın hatta ayrılır (`_sk_bolge`); o hattın tarafı olmayan üçüncü devletin gövdesi orada hiç kesilmez | O gün geçerli her hattın yaka × bölge alanında, üçüncü devletin kendi yerleşimini taşımayan parçası kesilsin ve aynı hesapla o yakanın devletine eklensin. `_sk_imza` ve kırılma günleri bu hatları da içermeli | 774, 775, 778, 780, 781, 782 ve 779daki Mozambik: 22 yanlış parçanın en yakın hattı üçüncü bir çiftin |
| K2 | `arac/uret_petek.py:8465` `_sk_tampon`; aynı tampon `uret_petek.py:10993` ve `arac/dolgu.py:2109`da da var | Hat kapalı halkaysa (`p[0] == p[-1]`) tek yanlı tampon iki yanda da halkanın içini verebiliyor; Lesotonun içi Güney Afrika yakası sayılıyor | Kapalı halkada iki yakayı çokgenden kur (tampon ∩ halka içi, tampon − halka içi) ya da halkayı açık parçalara böl | `d2000-ls-za`: sağ tamponun 30.408 km²si halkanın içinde. Dört açık parçayla 4/4 sınama noktası doğru yakaya geçti. 34 kapalı parçanın büyük olanı yalnız bu |
| K3 | `arac/uret_petek.py:8484-8485` `_ortb`, `_icb` | Küçük ülkede 400 km tamponun iki yanı üst üste biner; 80 km koridorun ötesi "ortak" diye atılır, taşma orada kalır | Ortak alanda yaka en yakın hat parçasına göre verilsin | Svazilandın 1.601 km² parçası hattan 104 km uzakta, ortak alanda |
| K4 | `arac/dolgu.py:2832` `_kapali_bosluk`, `if len(kim) > 1` | Boşluk sınıra değen ikinci devlet yüzünden çok komşulu sayılıp boş bırakılıyor | Çok komşulu boşluk önce o gün geçerli hatlarla bölünsün; her parça hattın o yakasındaki devlete verilsin. Hat yoksa bugünkü gibi boş kalsın | 771: 34.757, 772: 19.627, 773: 38.879 + 4.492, 776: 4.544, 779: 819 km² |
| K5 | `arac/uret_petek.py:8494` TERS YAKA SİGORTASI | En az 3 yerleşim ister; kısa hattın ters yazımı sessiz geçer ve hat ters uygulanır | Koşudan önce 2000de geçerli hatların `sol_taraf` değeri ülke çokgenleriyle sınansın | 593 hatta 8 uyarı; ikisi (Batı Sahra) düzeltildi |

**K1in dünyadaki büyüklüğü:** 226 parça, 420.737 km². Bu üst sınırdır: bugünkü çizgiyle o günkü sınırın ya da gösterim
kararının farkı da içindedir (ör. Somaliland, Fas). En büyük adaylar: Gine/Mali 23.653, Eritre/Etiyopya 16.863,
Namibya/Güney Afrika 11.250 km².

**Ters yazılmış başka hatlar (düzeltilmedi, bölgem dışı):** `d1950-kosta-rika-c-panama-cumhu-1`, `d1965-abd-kanada-2`,
`d1965-abd-kanada-9` iki yakadan ölçüldü. `d1965-abd-kanada-11`, `d2000-uz-tj-2` küçük kapalı parçalar, `d2000-md-ro-2`
ise Romanya-Ukrayna sınırında duruyor; bunlara bakılmalı. 2000de geçerli olmayan hatlar ölçülmedi.
