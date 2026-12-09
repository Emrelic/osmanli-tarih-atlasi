# EMRELIC x UMIT ÇAKIŞMA HARİTASI — Memlük/Habeşistan (9 Aralık 2026) — YALNIZ BELGE, KARAR/BİRLEŞTİRME YOK

Yöntem: her dalın dosyası `git show origin/<dal>:<yol>` + node vm ile yüklendi (hata 0); `t`/başlık-kök eşlemesi ±45-60 gün; kişi/ek okuma kök-ad eşlemesi. Betikler scratchpad (`yuk.js`, `say*.js`). Taban `origin/memluk-M2-1209`; hiçbir data dosyası değişmedi, denetle/paketle koşmadı. Okunamayan: TDV gövdeleri bu oturumda AÇILMADI (aşağıdaki günler dalların kendi belgelerinden alındı, "ölçülmedi"=ben doğrulamadım).
EMRELIC: `memluk-1209`@8b1daa842 (kron 22, kişi 10, ek okuma 7) · `habesistan-1209`@545a64734 (kron 27, kişi 11, ek okuma 10). UMIT: M1a (kron_memluk.js 155 satır DEĞİŞTİRİR, yeni madde yok), M3 (9 kişi), M4 (ek4 7 + ek5 8 kart), M5 (ek5 8 kart), M2/M1b/E2 (yalnız belge), E3 (6 kişi), E5 (7 ek okuma).

## (a) Dosya / window adı
| dal | dosya | window | çakışma |
|---|---|---|---|
| memluk-1209 | kronoloji_memluk_a, kisiler_memluk, ekokuma_memluk | KRONOLOJI_MEMLUK_A, KISILER_MEMLUK, EKOKUMA_MEMLUK | YOK |
| habesistan-1209 | kronoloji_habesistan_a, kisiler_habesistan, ekokuma_habesistan | ..._HABESISTAN(_A) | YOK |
| M3 / E3 | kisi_memluk_ek / kisi_habesistan_ek | KISI_MEMLUK_EK / KISI_HABESISTAN_EK | YOK |
| M4 / M5 / E5 | ekokuma_memluk_ek4, ek5 / ek5 / ekokuma_habesistan_ek5 | EKOKUMA_MEMLUK_EK4, _EK5, EKOKUMA_HABESISTAN_EK5 | YOK |
| **M4 x M5** | `ekokuma_memluk_ek5.js` ikisinde de var | EKOKUMA_MEMLUK_EK5 | **AYNI DOSYA, içerik özdeş (JSON eşit)**; M4 tabanı M5 (M4 belgesi) → M4'ü birleştirince M5 zaten içeridedir, ikisini ayrı birleştirme add/add verir |
| memluk-1209 x habesistan-1209 | `denetim/EMRELIC-MEMLUK-HABES-LISTE-1209.md` | - | add/add; blob özdeş (8864bc29) → sorunsuz |
| yükleyici | `index.html` `<script>` ve `js/app.js` `_EKOKUMA_DOSYA_ADLARI` | - | hiçbir dal bağlamadı (EMRELIC dalları ve UMIT dosyaları yalnız dosya); KASA bağlayacaksa 8 yeni ek okuma + 2 kron + 4 kişi dosyası bir seferde. Bağlama durumu: ölçülmedi |

## (b) Kronoloji maddesi mükerrer
EMRELIC 22+27 madde ile UMIT'in tek kron değişikliği (M1a, 155 satır, ve `main` kronoloji_memluk.js 155 satır) eşlendi: **mükerrer 0** (aynı gün 0; ±30 gün + ortak kök: yalnız 2 komşu, mükerrer DEĞİL).
| EMRELIC | komşu (main/M1a) | hüküm |
|---|---|---|
| 1291-04-05 Halîl Akkâ ordugâhına katıldı | 1291-05-18 Akkâ'nın fethi (d 43) | ayrı olay |
| 1517-01-20 Birketülhâc | 1517-01-24 Kahire'ye giriş (d 4) | ayrı olay; M2: TDV Ridâniye 22/23 Ocak, Kahire'ye giriş 15 Şubat (M2 sorusu) |
Habeşistan: UMIT'te kron dosyası YOK (E1/E2/E3/E5 kron yazmadı) → çakışma yok. EMRELIC 1868-01-07 ve 1868-04-13 ile main'deki yıl düzeyi `1868-01-01` madde tamamlayıcıdır (EMRELIC ic_not'u bunu söylüyor). Kron aynı güne düşen Memlük<>Habeş madde: 0.
Gün uyumu (UMIT kişi notu = EMRELIC kron, çakışma değil, çift teyit adayı): Kutuz sultan 1259-11-05 (M3: 17 Zilkade 657/5 Kasım) · Kutuz öldürüldü 1260-10-23 (M3: 16 Zilkade 658/23 Ekim) · Kalavun sultan 1279-11-26 (M3: 20 Receb 678/26 Kasım). Üçü de TDV; EMRELIC'te kaynak: TDV+Lane-Poole/Muir. İkinci bağımsız akademik kaynak EMRELIC tarafında var (Lane-Poole), "çift teyit" ic_not'u yazılabilir (karar KASA/hakem).

## (c) Kişi kartı mükerrer (id'ler önekli, ID çakışması 0; AD/özne mükerrer)
| özne | EMRELIC id | UMIT id | f-t farkı |
|---|---|---|---|
| Selâhaddîn | selahaddin-eyyubi | memluk-kisi-selahaddin-eyyubi (M3) | 1138-1193 aynı |
| es-Sâlih Eyyûb | salih-necmeddin-eyyub | memluk-kisi-salih-eyyub | f: E boş, U 1207 · t 1249 aynı |
| Şecerüddür | seceruddur | memluk-kisi-seceruddur | t 1257 aynı |
| Turanşah | turansah-eyyubi | memluk-kisi-turansah-misir | t 1250 aynı |
| Kutuz / Kalavun | kutuz / kalavun | memluk-kisi-kutuz / -kalavun | t 1260 / 1290 aynı |
| Nâsır Muhammed | nasir-muhammed-b-kalavun | memluk-kisi-nasir-muhammed | 1285-1341 aynı |
| II. Tewodros | tewodros2 | habesistan-kisi-tewodros2 (E3) | f: E 1818, U boş · t 1868 |
| IV. Yohannes | yohannes4 | habesistan-kisi-yohannes4 | f: E boş, U 1872 · t 1889 |
| Zara Yakob | zara-yakob | habesistan-kisi-zara-yakub | f/t: E boş, U 1434-1468 |
| Haile Selassie | haile-selassie | habesistan-kisi-haile-selasiye | f: E boş, U 1930 · t 1975 |
Yalnız EMRELIC: Şîrkûh, el-Âdil, Halîl b. Kalavun · Taytu, Ras Alula, Ras Mengesha, Lij Iyasu, Aman Andom, Mengistu, Napier. Yalnız UMIT: el-Kâmil, İzzeddin Aybek (Memlük) · Ezana, Lebna Dengel. Toplam mükerrer özne 11 (7 Memlük + 4 Habeş). f alanı anlamı farklı olabilir (doğum mu saltanat mı): ölçülmedi, kartların `donem` alanı karşılaştırılmadı.

## (d) Ek okuma başlık/konu mükerrer (başlıklar farklı; konu+olay anahtarı aynı)
| EMRELIC | UMIT | ortak olay |
|---|---|---|
| memluk-halife-kahire-1261 | memluk-ek5-kahire-halifeligi-1261 (M4=M5) | 1261-06-09 (ikisi de) — **net mükerrer** |
| memluk-aynicalut-moğollar-nasil-durdu | memluk-ek5-aynicalut-mogol-neden-durdu | 1260-09-03 — **net mükerrer** |
| memluk-aynicalut-kutuz-baybars-suikast | memluk-ek5-kutuz-baybars-kimin-eliyle | 1260-10-23 Kutuz — **net mükerrer** |
| memluk-seceruddur-kimdir | memluk-ek5-seceruddur-ilk-sultan-mi | Şecerüddür — yakın (sorular farklı) |
| memluk-kole-asker-sistemi | memluk-ek5-kolemen-devsirme-ayni-mi | köle-asker — kısmi örtüşme |
| habesistan-adva-sonrasi (+ adva-yolu) | habesistan-ek5-adwa-1896-sonuclar (E5) | 1896-03-01 Adva — yakın/kısmi |
| habesistan-magdala-1868 + habesistan-tewodros-tartisma | habesistan-ek5-tewodros-magdala-1868 | 1855-02-11 Tewodros ortak; Magdala günü: E 1868-04-13, U 1868-01-01 (yıl düzeyi) — kısmi |
Mükerrer olmayan: memluk-mansura-1221/1250 (UMIT'te yok) · M4 ek4 7 kart · hittin/selahaddin/kansu-gavri/prester-john/zeyla/kebra-nagast (EMRELIC'te yok). Habeşistan'ın öteki EMRELIC kartları (gundet-gura, dogali, eritre, weyane, darbe-1960, devrim-1974) UMIT'te yok. Özet: 3 net + 4 yakın/kısmi = 7 çift; ek okuma toplamı EMRELIC 17 + UMIT 22 (ek4 7 + ek5 8 + E5 7).

## (e) Aynı olgu, farklı gün (çelişki listesi; hakem karar YOK)
| olgu | EMRELIC | UMIT/atlas | durum |
|---|---|---|---|
| Akkâ kuşatma başı 1189 | 28 Ağu (Lane-Poole; ic_not'ta beyan) | atlas devletler 26 Ağu (m-022872 vb.); UMIT'te yok | EMRELIC dalı hakem yapmadı; TDV gövdesi okunmadı (ölçülmedi) |
| II. Humus | 30 Ekim 1281 (Lane-Poole) | 29 Ekim 1281: atlas m-007666 VE M3 Kalavun kartı (TDV 14 Receb 680) | TDV+atlas 29; tek karşıt Lane-Poole → TDV esası, hakemli teyit (2. bağımsız kaynak) yok |
| Şîrkûh ölümü | 23 Mart 1169 (Lane-Poole) | atlas 26 Mart 1169; M3 Selâhaddin kartı: Selâhaddin vezirliği 26 Mart 1169 (TDV, 25 Cem. 564) | **farklı olgu karışmış olabilir**: 26 Mart = Selâhaddin'in vezirliği; Şîrkûh ölümü için TDV günü ölçülmedi |
| Memlük künye f | EMRELIC HAKEM: 1250-05-01 önerisi | M1b: `1250-07-03` (Aybek; 3 TDV maddesi) ya da yıl hassasiyeti; mevcut künye 1250-01-01 yer tutucu | **çelişen öneri**; M1b ayrıca m-023268 2 May ↔ TDV 30 Nis (Turanşah ölümü) ↔ TDV Şecerüddür 4 May |
| Memlük t / Osmanlı fethi | - | M2: 1517-04-13 (TDV 2 madde) ↔ İskenderiye 05-19 (atlas m-010662) ↔ Hicaz 07-06 (yalnız ilk kabul günü) | EMRELIC 1517-01-20 maddesi bununla çakışmaz |
| Kâmil-II. Friedrich 1229, Baybars ölümü 1277, Barsbay ölümü 1438 | Lane-Poole/Muir günleri (02-11, 07-01, 1 Haz) | atlas/TDV 02-24, 06-20, 7 Haz | yalnız EMRELIC ic_not'unda; UMIT dokunmadı |
| Magdala yeri | kron `yer_id:"Mekdelâ"` (1868-04-13) | E2: "Magdala YOK, 25 km içinde nokta yok, ekleme önerisi" | yer_id çözümü yayın denetiminde çözülmeyebilir; ölçülmedi (denetle_yayin koşmadı) |

## KASA birleştirme önerisi (öneri, karar KASA/Emre)
1. Belge dalları (kod riski sıfır): memluk-envanter, habesistan-envanter, M2, M1b, E2. `denetim/MEMLUK-ENVANTER-1209.md` birkaç dalda ortak (blob eşitliği ölçülmedi) — ilkini al, ötekiler çakışırsa aynı dosya.
2. Veri: M1a (kronoloji_memluk.js, tek dokunan) → M3 → M4 (M5 içinde; **M5'i ayrıca birleştirme**, ek5 add/add olur) → E3 → E5 → memluk-1209 → habesistan-1209 (EMRELIC dosyaları yeni adlı; çakışmaz, LISTE belgesi özdeş).
3. Mükerrer kartlar: ek okumada 3 net çift (halife-1261, aynicalut x2/kutuz-baybars) ve kişide 11 özne iki kez girer; yayına sokulacak tarafı KASA seçer (öneri: EMRELIC kişi f/t alanı boşları UMIT'ten dolsun; ek okumada UMIT kartları "teyitsiz, yayin_adayi:false" işaretli, EMRELIC kartları öyle değil).
4. Bağlama (index/app.js listesi) tek seferde, ek okuma dosyaları için `js/app.js` listesi + `paketle yenile` + `denetle` KASA'da; bu oturum koşturmadı.
5. Önce hakem gerektirenler (e): Memlük f (05-01 ↔ 07-03), Şîrkûh 23/26 (olgu karışıklığı), Akkâ 28/26; Humus kendiliğinden TDV 29.
