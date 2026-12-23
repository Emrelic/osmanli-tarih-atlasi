# Kayıtlar arası tarih tutarlılığı taraması (KALITE-KONULARI kalem 9) — 23 Aralık 2026, EMRELİC

Ölçülen ağaç: `origin/main` (dal `tutarlilik-emrelic-1223`). Veri düzeltilmedi, web araştırması yapılmadı.
Çalıştırma: `node denetim/TUTARLILIK-1223-EMRELIC/tara.js` (çıktı `celiski.tsv`).

Kapsam: 34.493 kronoloji/olay/künye maddesi · 403 savaş kaydı ve savaş künyesi · 2.319 devlet ·
1.539 kişi/padişah kaydı · 2.867 ek okuma kartı.

## Sonuç: 252 aday

| Sınıf | Ne karşılaştırıldı | Aday | Elle bakılan | Gerçek | Belirsiz | Yanlış alarm |
|---|---|---|---|---|---|---|
| b-kunye-ic | künye `f`/`t` ↔ künyenin kendi kuruluş/son maddesi | 177 | 10 | 8 | 1 | 1 |
| b-kunye-dis | künye `f`/`t` ↔ başka dosyadaki kuruluş/yıkılış maddesi | 6 | 6 | 4 | 2 | 0 |
| d-kart-bag | kartın `olay:` günü ↔ aynı adlı maddenin günü | 31 | 10 | 7 | 3 | 0 |
| d-kart-metin | kart gövdesindeki gün ↔ kartın `olay:` günü | 16 | 10 | 4 | 2 | 4 |
| d-kart-baslik | kart başlığı / `tarih_metin` ↔ `olay:` günü | 13 | 10 | 3 | 1 | 6 |
| a-savas | savaş kaydı ↔ kronoloji maddesi | 7 | 7 | 1 | 1 | 5 |
| c-kisi-madde | kişi doğum/ölüm/tahta ↔ madde | 2 | 2 | 1 | 0 | 1 |
| **Toplam** | | **252** | **55** | **28** | **10** | **17** |

Kişi kaydı ↔ kişi kaydı: aynı kişiye ait 11 çift bulundu, çelişki 0.

Hükümler `celiski.tsv`nin `elle_kontrol` sütunundadır. Hüküm yalnız kayıtların metnine bakılarak
verildi; hangi tarihin doğru olduğu **ölçülmedi** ("GERCEK" = iki kayıt aynı olguya farklı tarih veriyor).

## Öne çıkanlar

- Patrona Halil isyanı: birkaç kart 28 Eylül 1730'a bağlı, madde 25 Eylül. Bağ tutmadığı için
  kart maddede görünmez (31 `d-kart-bag` satırı 22 ayrı maddeye gider).
- Yedi Ada Cumhuriyeti künyesi 21 Mart 1800 (Jülyen), madde 2 Nisan 1800: 1582 sonrası Gregoryen kuralına aykırı.
- `b-kunye-ic` 177 satırın 60'ında fark 10 yıldan büyük; bunların çoğu "kuruluş" etiketli sonraki bir
  aşama olabilir (notta yazılı). Önce küçük farklar işlenmeli.

## Sınır

- İsabet oranları **iyimserdir**: süzgeçler aynı örneklerdeki yanlış alarmlar görülerek sıkılaştırıldı,
  bağımsız ikinci bir örneklem çekilmedi. `b-kunye-ic` 177 satırdan yalnız 10'u okundu.
- Eşleşme ada dayanır. Farklı adla yazılmış aynı olay yakalanmaz; kişi ↔ madde eşleşmesi çok dardır
  (81 eşleşme, ad + ölümü/doğumu/cülûsu yan yana).
- Süzgeçler gerçek çelişkiyi de eleyebilir: savaşta 2 güne kadar fark ve kuşatma başı ↔ düşüş;
  künyede başka bir maddesi tarihi doğrulayan devlet; kart bağında 45 günden büyük fark.
- Hiçbir maddeyi bulamayan kart bağları aşağıda ayrıca listelendi (`baglanmayan.tsv`).
- `YYYY-01-01` yalnız yıl sayıldı; MÖ yılları astronomik okundu. Gizlenen (kaynak damgalı) kayıtlar
  ayrılmadı. Antlaşma ve sefer kayıtları kendi aralarında karşılaştırılmadı.

## Bağlanmayan kart bağları (`node .../baglanmayan.js` → `baglanmayan.tsv`)

Kural `js/app.js`ten: gün birebir aynı, `|` sonrası ayırt edici maddenin başlığında geçmeli (`_ekNorm`, `_ekBagEslesir`);
magazin/türsüz kartın `t` alanı da bağdır; madde evreni `olaylar` + künye kronolojileri (bindirme ve gizleme dahil).

4.379 bağın **306'sı** hiçbir maddeye düşmüyor (210 kart; 133 kartın tuttuğu hiçbir bağı yok). Önceki ~245 sayısı
sitenin kuralı uygulanmadan çıkmıştı.

| Sınıf | Toplam | Sitede açık kartta |
|---|---|---|
| a: yazım / gün / başlık kayması (öneri `oneri` sütununda) | 224 | 157 |
| b: madde yok (8'inde madde var ama sitede gösterilmiyor) | 66 | 26 |
| c: bağ gereksiz (kart aynı maddeye başka bağla zaten bağlı) | 16 | 14 |

- Gizli (`yayin_adayi:false`) kartlardaki bağlar: 109; bunların 7'si yükleyiciye bağlı olmayan dosyada.
- Yükleyiciye bağlanmamış dosyalar: `ekokuma_kart_1216_2a`, `ekokuma_kart_1216_2b`, `ekokuma_tartisma_1216k`, `_1216m1`, `_1216m2`.
- a önerileri otomatik aramadır; elle okuma 64 satırı değiştirdi (`baglanmayan_elle.json`, `elle` sütunu). Geri kalanlar
  başlığa bakılarak gözden geçirildi, madde gövdesi okunmadı. `en_yakin_madde` aynı günde birden çok maddeyse ilki.

## Gerçek çelişki çıkan 28 kayıt (`gercek28.tsv`)

Kaynak alanı taşıyan taraf: ikisi 24 · yalnız 1. taraf (künye) 2 · yalnız madde 1 · hiçbiri 1. "Kaynaklı", kaynağın
akademik ya da yeterli olduğu anlamına gelmez (dayanak sütunlarına bakın: iki satırda tek dayanak Vikipedi ya da kaynak kısa adı).
Kartsız satırlarda 1. taraf savaş kaydı / künye / kişi kaydıdır. Serav'ın 10 Eylül satırı (no 26) savaş günü ile tasdik gününü
karşılaştırıyor; ayrı olay olduğu için ilk "gerçek" hükmü yeniden bakılmalı. No 8, 21, 25 de ayrı işlem olabilir.

