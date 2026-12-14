# Almanya kampanyası — inmemiş dalların ayıklanması (HAVVA, 12 Aralık 2026)

Girdi: origin/almanya-A1…A9, A13, K1, K2 (-1209): 235 madde + 28 kişi = 263 kayıt.
Çıktı: 10 kronoloji dosyası (195 madde) + 2 kişi dosyası (24 kişi) = **219 kayıt**.

- **Çıkarılan 44 mükerrer** (40 madde, 4 kişi): `ALMANYA-AYIKLA-1212.tsv`, her satırda main'deki karşılığı.
- **Main'deki kayda gün kazandırabilecek çıkarılanlar** (main yalnız yıl taşıyor; main'e dokunulmadı):
  1180-04-13 Gelnhausen → m-006020 · 1817-10-18 Wartburg → m-027052 · 1863-08-16 Fürstentag → m-027779 ·
  1913-11-06 Zabern → m-028838. Kaynak metinleri özgün dallardadır.
- **Kaynağı "okunmadı" 4 madde (1945_2000):** günleri açılan sayfalardan teyit edildi (bpb, Bundestag, ECB);
  okunmamış özetten gelen ayrıntılar metinden çıkarıldı.
- **Günü okunmayan 4 madde (1517_1648):** Augsburg İtirafı, Lübeck Barışı, Jankau, Zusmarshausen
  `YYYY-01-01` + `kesinlik:"yil"`e indirildi (borç B-HAVVA-1212-1).
- **Bilerek ayrı bırakılanlar:** 1849-04-28 tacın kesin reddi (main'de 3 Nisan reddi ayrı olay) · 1867-07-01 anayasa
  (main'de yalnız tek tek üye devletler var) · 1919-07-31 anayasa oylaması (main'de 08-11) · 1945-05-07 Reims
  (main'de 05-08 yürürlük) · 1076-02-22 aforoz (main'de 1076-01-01 Worms Sinodu ikisini birlikte anlatıyor) ·
  1866-04-08 Govone (main'de 1866-01-01 m-027840 olası karşılık). Gözle bakılabilir.

## Ölçülen
- 12 dosyada `node --check` temiz; bütün devlet kimliklerinin künyesi var; kalan kayıtlar çıkarma adımında birebir korundu
  (yalnız yukarıdaki 8 madde sonradan değişti).

## KASA kapısında yapılacak (burada yapılmadı)
- `kimlik` verilmesi, index.html'e 12 `<script>` satırı, odak çözümü, çeviri kuyruğu, paketle, damga, denetle.

## Ölçülmeyen
- Geri kalan 187 maddenin ve 24 kişinin kaynakları yeniden açılmadı; özgün dalların "OKUNDU" beyanına dayanır.
- 3 günden uzak mükerrerler ortak sözcük taramasıyla arandı (±1 yıl); başka sözcüklerle yazılmış mükerrer kaçmış olabilir.
- ALMANYA-ACIK-ISLER §3b'deki hakem bekleyen çelişkiler (origin/almanya-envanter-1209) çözülmedi.
