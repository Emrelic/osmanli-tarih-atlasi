# HAVVA — UMIT devri (C-UMIT-1204-5 ve -6), 4 Aralık 2026

Ölçüm: HAVVA, dal `havva-umit-devir-1204`, taban `origin/main` 3a9ee425a. `denetle`, `paketle`, damga, push kapısı **koşmadı**.

## İş 1 — #173: Âzâd Han ve Dünbülî Tebriz künyeleri

### Ölçüm

- `postit-173-a` içeriği main'de (Kaçar-Esterâbâd beyliği, boyası dahil). `postit-173-zend`de main'de olmayan tek commit `a8ac2ca56`; içeriği `-a` ile aşılmış görünüyor (silme kararı KASA / Emre).
- `devletler.js` ve `renkler.py`de Dünbülî ve Âzâd Han kaydı **yok**. Tebriz, Hoy, Selmâs, Merend, Mâku 1747-06-20→1763-02-01, Urmiye 1747-06-20→1760-08-12 hâlâ `afsar` (kayıtlarda beyanlı: `YENI-KUNYE-ADAY`).
- Veriye **yazılmadı**: iki künye de yeni `BOYALAR` anahtarı ister; `renkler.py` motor tuzudur. Künyesi eklenip dilimi bağlanmayan kayıt yetim, bağlanıp boyanmayan kayıt boyasız olurdu.

### Gerekli boya anahtarları (KASA / koşu penceresi)

`dunbuli-tebriz-hoy` · `azad-han`. (Urmiye için ayrıca `urmiye-afsar-hanligi` adayı veride beyanlı; bu turda araştırılmadı.)

### Künye taslakları (boya açılınca)

**A. `dunbuli-tebriz-hoy` — Dünbülî (Tebriz-Hoy) Hanlığı** · başkent Hoy / Tebriz · f `1747-01-01` (yıl) · t `1799-01-01` (yıl); 1790'dan sonra Kaçar'a tâbi.

- TDV `tebriz` (bu oturumda okundu): «1747’de Dünbülîler şehri ele geçirip Tebriz-Hoy Hanlığı’nı kurdular.» Aynı madde 1790'da Tebriz'in Kaçar hâkimiyetine alındığını yazar.
- TDV `dunbuli` (okundu): aşiret uzun zamandan beri Hoy ve Selmâs'a hâkim; Necef Kulı Han 1155'te (1742) Tebriz beylerbeyi, 1176'da (1762-63) Kerim Han devrinde yeniden aynı görevde.
- Veysel Başçı, «Dunbulî Beyliği Tarihi ve Tarihi Kronikleri [XIII-XVIII. yy.]», https://dergipark.org.tr/tr/download/article-file/914281 , s.77-83 (okundu; **dergi adı ve TR Dizin durumu teyit edilmedi**): 1747'de Şehbaz Han İbrahim Avşar'a itaat, sonra Âzâd Han'a katılma (s.78); 1755'te Âzâd Han'dan ayrılma (s.78) ile 1756'da Muhammed Hasan Kaçar'a biatı yenileme (s.82); 1763'te Necefkuli Azerbaycan beylerbeyi (s.80); Ahmed Han 15 Ocak 1786'da öldürüldü (s.81); 1799 Muğancuk yenilgisiyle beyliğin sonu (s.82-83).
- Çelişki: Ahmed Han'ın Hoy'a tayini 1761 / 1763, başka rivayette 1753 (Başçı s.80).

**B. `azad-han` — Âzâd Han Afgan hâkimiyeti (Azerbaycan)** · merkez Urmiye · f `1752-01-01` · t `1757-06-01` (ay).

- Başlangıç ve Urmiye'nin teslimi: Encyclopaedia Iranica alıntıları `data/yerlesimler.js` Tebriz/Urmiye kayıtlarında duruyor (1165/1752 «Ardabīl ile Urmia arası»; Haziran 1757). Iranica bu oturumda **403** verdi, yeniden okunmadı.
- TDV `kerim-han-zend` (okundu): Âzâd Han'ın Azerbaycan hâkimiyetini anar, **tarih vermez**.
- TDV `kacarlar` (veride alıntılı): Muhammed Hasan Han 1757'de Âzâd Han'ı yenip Azerbaycan'ı aldı.

### Dilim önerisi (uygulanmadı; hükmü künyeyi açan verir)

| Yer | 1747→1752 | 1752→1757 | 1757→1759 | 1759→1763 |
|---|---|---|---|---|
| Hoy, Selmâs, Merend | dunbuli | dunbuli (Âzâd Han'a bağlılık beyanı) | dunbuli (Kaçar'a bağlılık) | karar gerek |
| Tebriz | dunbuli | azad-han | kacar-esterabad (`t` 1759-02-13) | karar gerek |
| Urmiye | urmiye-afsar adayı | azad-han | kacar-esterabad | mevcut zincir |

Mâku için Dünbülî tanığı okunmadı. Her yeni kırılma ±30 gün içinde kronoloji maddesi ister (Değişmez 2).

## İş 2 — `umit19_*.tsv` işlenme ölçümü

Girdi: `origin/umit-devir-1204:denetim/umit-devir-1204/`. Yöntem: `girdi.yukle()` + `denetle.olaylari_yukle()` ile gün/sahip/yer eşleştirmesi (geçici betik). Eşleştirme sezgiseldir.

### `umit19_2t_lab.tsv` (67 satır)

| Sınıf | Sayı | Satırlar |
|---|---|---|
| İşlenmiş (aynı gün + sahip) | 28 | — |
| Başka yoldan kapanmış | 4 | Yenbu; Kudüs (1244-07-11 seçilmiş); Hırsova (`odak_yer` düzeltilmiş); Palermo (eski günlü madde yok) |
| Kısmen | 1 | Salerno işlenmiş; Taranto, Bari, Melfi `1128-01-01` (öneri 08-22, Treccani okunmadı) |
| Veri eylemi önerilmemiş (B/M/E-B) | 24 | — |
| Açıktı, bu turda uygulandı | 1 | Semerkant 992 |
| Hâlâ açık | 9 | Eski Malatya 934 (TDV okunmadı); Erdebil 943, Zencan 997 (TDV musafiriler okunmadı; bitiş ucu yok); Rey 943; Ani 1123 (bitiş belirsiz); Eski Malatya 1124 (TDV iç çelişki: atlas 12-10, öneri 06-13); Modon 1686 (zayıf); Burayda/Uneyze 1906-04-13 (öneri tartışmalı: `suud-ucuncu` 1902-01-15'ten; `Burayda` adıyla kayıt bulunamadı) |

(Taranto satırı "Kısmen"de sayıldı; 28+4+1+24+1+9 = 67.)

### `umit19_uclu.tsv` (29 öneri satırı + 2 not)

- **İşlenmiş 11:** Semerkant (MÖ 189 ve 535), Ebha, Buçaş, Belgrad, Katîf, Yenbu, Deyrülkamer, Kili (`v:` eflak→1465-01-24 biçiminde), Zazalo, Hemedan grubu (yalnız Hemedan ve Isfahan bakıldı).
- **Karar / araştırma bekliyor:** Modon (yalnız maddeye dayalı) · Ağraham burnu 08-08→08-07 (27 Temmuz Jülyen; kaynak metni bu oturumda okunamadı) · Vehrân (TDV kendi içinde gün çelişkisi) · Ferasan/Kemeran (ada geçişi kaynaksız) · Gardaye (enklav modeli) · Artvin grubu 1878-03-03→07-13 (Emre #12 ile birlikte) · Nyala grubu 1916-11-06 (ilhak/işgal ayrımı) · Trablusşam (TDV gün vermez) · Hulo 1535 (Batum çelişkisi, Emre) · Riga grubu (Jülyen→Gregoryen; kaynak sayfası açılmadı) · Serez (öneri hassasiyeti düşürür) · Aksaray-Konya grubu 1402 · Bursa grubu (TDV ay veriyor, mevcut 1404-03-01 uyumlu; öneri alınmasa olur) · Ahtapolu · Beykoz.
- **Veri eylemi yok:** Dalmaçya satırı.
- **Öncelikli: Bâra + Kordofan grubu (Mehdî).** Harita `1882-09-01/07`de değişiyor; «Ubeyyid'in düşüşü» maddesi `1883-01-19`da ve o günde kırılma yok. TDV `sudan` (okundu): «Mehdî, Ubeyyid'e girdi (19 Ocak 1883).» Ama TDV `muhammed-ahmed-el-mehdi` (okundu, araç özeti) şehrin alınışını 7 Eylül 1882'ye bağlıyor ve 19 Ocak vermiyor. İki TDV maddesi çelişiyor: hakem için iki bağımsız akademik kaynak (ör. Holt) gerekir. Uygulanmadı.

### `umit19_2s_belirsiz.tsv` (45 satır)

36 satırda kırılma duruyor ve aynı yeri anan ±31 günlük madde yok · 7 satırda kırılma kalkmış/taşınmış (Huacas de Moche, Nieuwpoort, Berber grubu, Argos, Missolonghi, Maan, Blagay) · 2 satır yer adsız (1371-09-26, 1453-05-29), ölçülmedi. Açık satırlar `okunmasi_gereken_kaynak` sütunuyla araştırma kuyruğudur.

### `umit19_2t.tsv` (167 madde: UMIT 96, LAB 71)

| Durum | UMIT | LAB |
|---|---|---|
| Maddenin gününde, andığı yerde kırılma var | 2 | 5 |
| O günde yalnız başka yerde kırılma | 12 | 38 |
| O günde hiç kırılma yok | 82 | 27 |
| Madde metni bulunamadı | 0 | 1 |

4 LAB maddesinin günü listedekinden farklı (taşınmış). "Kırılma yok" satırlarının bir kısmı toprak değişimi gerektirmeyen madde olabilir; tek tek sınıflanmadı.

## Uygulanan düzeltme

`data/yerlesimler_ek14.js` Semerkant: `samani` →0992-01-01 · `karahanli` 0992-01-01→0992-08-18 · `samani` 0992-08-18→0999-10-14. Kronoloji maddeleri zaten var (`olaylar_ortacag_bekleyen_acik.js` 0992-01-01; `kronoloji_sinir_dogu_500_1281.js` 0992-08-18), metinleri değişmedi (çeviri bayatlamaz). Kaynak: TDV `karahanlilar` «992 başlarında Semerkant’ı aldıktan sonra Sâmânî başşehri Buhara’yı ele geçirdi.» Dönüş günü **komşudan: Buhara** (beyanlı yaklaşıklık).

**KASA'ya kalan:** `denetle`, `paketle yenile`, damga.
