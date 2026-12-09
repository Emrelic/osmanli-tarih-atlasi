# VENEDİK V11 — Künye aşımı, Dalmaçya maddesiz kırılma, hayalet kimlikler (9 Aralık 2026)

Taban: `origin/venedik-V8-1209` (V4/V7/V8 madde dosyaları dahil; V3/V6 dal dosyaları ölçüme ayrıca yüklendi). **Hiçbir data dosyası değişmedi**; tek çıktı bu belge. denetle/paketle/koşu/push_kapisi koşturulmadı. Ölçüm: node+vm ile `arac/girdi_listesi.py` `GIRDI_DOSYALARI` (5.592 yerleşim, 127 dosya adı; 3 listelenen dosya diskte yok: sahne1108, cin_1115b, italya_1115b) ve 32.627 madde (kronoloji*/olaylar*/künye gömülü + V3/V6 dalı). Betikler scratchpad'de, repoya girmedi.

## 1. KÜNYE AŞIMI — `venedik` (f 0697-01-01, t 1797-05-12)

### 1.1 Ölçüm
`d:"venedik"` ve `t > 1797-05-12` olan `s:` kaydı: **33** (V8'de 32 denmişti; fark Trogir, `yerlesimler_once1281_yt_avrupa.js`). Hepsi `t:1797-10-17`; 23'ü `eksklav:true`. Bölünme:

| grup | n | yerleşimler | sonraki kayıt |
|---|---|---|---|
| A İyon + Arnavutluk kıyısı | 11 | Korfu, Çuha (Kythira), Ayamavra (Lefkada), Kefalonya, İthaki, Zaklise, Paksos, Parga, Vonitsa, Preveze, Butrint | `fransa-cumhuriyet` 1797-10-17 → (1798-10-23 / 1800-03-21 / 1815-11-05) |
| B Dalmaçya + Kvarner + Boka + İstria | 22 | Zadar, Şibenik, Split, Trogir, Klis, Knin, Sinj, Vrana, Nadin, Brač, Hvar, Korčula, Vis, Pag, Rab, Dugi Otok, Cres, Lošinj, Krk, Pula, Kotor, Herceg Novi | `avusturya` 1797-10-17 → 1806 (Pressburg 26 Ara 1805 sonrası) |

Dosya: yerlesimler.js 19 · yerlesimler_ek.js 10 · yerlesimler_avrupa.js (Pula) · yerlesimler_epir.js (Butrint) · yerlesimler_ek_adalar.js (Paksos) · yerlesimler_once1281_yt_avrupa.js (Trogir) = **6 dosya**. Mevcut tutarlı kayıtlar (dokunma): 6 ana-kara `fransa-cumhuriyet 1797-05-12→1797-10-17` (Venedik, Verona, Padova, Udine, Belluno, Feltre; kaynak NAPOLYON-ITALYA-1028 "Fransız askerî işgali/güdümü") — künye t ile uyumlu. Yani **atlas ana karada 12 Mayıs'ta kısaltıp ardıl yazmış; 33 koloni/ada kaydı bu kararı almamış.**

Künye ucu: kronoloji 1797-05-12 maddesi var (m-014312/-013, kronoloji_venedik.js, olaylar_napolyon_italya_1028.js); Campo Formio 1797-10-17 maddeleri var (4). Künye `kaynak:` alanı "venedik" (slug) — V9'a.

### 1.2 Kaynakla okunan (sayfa AÇILDI)
| kaynak | okunan | sonuç |
|---|---|---|
| Treccani, Storia di Venezia, «La municipalità democratica» (treccani.it/enciclopedia/la-municipalita-democratica_(Storia-di-Venezia)/; yalnız ilk 100.000/308.000 karakter okundu) | 12 Mayıs Büyük Konsey kendini feshetti ("Mancava il numero legale di seicento presenti" — nisap yoktu); 16 Mayıs Municipalità Provvisoria ilk toplantı + Fransa ile Milano anlaşması; Haziran başı Municipalità İyon/İstria/Dalmaçya/Arnavutluk'a komiser gönderdi (Widmann İyon'da "eski Cumhuriyet temsilcisi" olarak kaldı); 9 Haziran Fransız-Venedik filosu İyon'a; **28 Haziran Korfu'da Fransız işgali**; "Haziran başı–Temmuz başı Avusturya İstria ve Dalmaçya'yı işgal etti" (gün yok); 17 Ekim Campo Formio (Passariano'da imzalandı): Avusturya Venedik+İstria+Dalmaçya+Adriyatik adaları+Boka; Fransa İyon adaları+Arnavutluk kalelerini (Butrinto–Vonitsa) | **12 Mayıs = devlet sonu; 12 Mayıs–17 Ekim yeni egemen yok, Venedik adıyla işleyen bir "Cumhuriyet" yok** |
| Treccani Storia di Venezia «La fine della repubblica aristocratica» | sayfa açıldı; ilk 100.000 karakter Mayıs 1796'da bitiyor, 1797 kısmı okunmadı. (Arama özeti: 18 Nisan 1797 Leoben ön barışı Cumhuriyet'i Terraferma+İstria+Dalmaçya'sız bırakıyor — sayfa metninde doğrulanmadı) | okunmadı (kısmen) |
| Treccani «Campoformido» | "Venezia, l'Istria, la Dalmazia, le Bocche di Cattaro e le isole veneziane dell'Adriatico all'Austria; Francia: isole Ionie ve Albania" — gün yok ("(1797)"); Avusturya'nın Venedik'e giriş günü yok | teyit |
| TDV «Yedi Ada Cumhuriyeti» | "1797 seferinde Napolyon … zaptetti"; "17 Ekim 1797'de Campo-Formio"; 5. madde İyon adaları Fransa'ya | teyit (Fransa/İyon gün yok) |
| TDV «Venedik» | "1797'de Napolyon tarafından işgaline kadar 1000 yıldan fazla … varlığını korudu" (yalnız yıl) | uyumlu |
| Hrvatska enciklopedija «Mletačka Republika», «Dalmacija», «Split» (enciklopedija.hr) | Napolyon fetihleri Cumhuriyet'in sonu; Campoformio **1797** (gün yok / «Dalmacija»: 17 Ekim 1797); Dalmaçya/İstria/Boka/Budva Avusturya'ya | teyit |
| V8 belgesi (DBI Manin teyidi: 12 Mayıs) | `venedik` künye t | önceki oturum teyidi |
| **Açılamayan/okunamayan:** Britannica, HLS (403 aşılmadı; V8 de aynı); hrcak.srce.hr/file/392008 ve /73997 PDF (WebFetch ham ikili; 73997 `pypdf` ile çıkarıldı: Dokoza 2009, Zadar — 1409 sözleşme günü yok) ; Hırvat "Dalmaçya'nın Avusturya'ya fiilî giriş günü" (Rukavina–Zadar "5 Temmuz 1797" yalnız arama özetinde; sayfa açılmadı → KULLANILMADI) |

### 1.3 Sınıflandırma (CLAUDE.md: devlet öldü mü / aynı polity mi / ardıl mı)
- **Devlet öldü** (12 Mayıs 1797, DBI Manin + Treccani Municipalità + TDV): `venedik` kimliği o gün biter. Nüans (ic_not'a yazılmalı): oylamada nisap yoktu; Treccani'ye göre "eski Cumhuriyet" temsilcileri (Widmann/Querini/Dolfin) koloni/vilayetlerde fiilen kaldı — bu bir egemenlik sürekliliği değil, devrik idarenin atalet süresi; hukuken sonraki kaderi Leoben/Milano/Campo Formio belirledi.
- **"Aynı polity sürüyor → künyeyi 17 Ekim'e GENİŞLET" REDDEDİLİR:** Venedik'in kendi merkezi (Venedik şehri) atlasta 12 Mayıs'ta `fransa-cumhuriyet` olarak ardıllandı; koloniler ayrı polity sayılıyorsa Municipalità'nın bile erişemediği Dalmaçya'yı "Venedik" saymak çelişir. Künye uzarsa 6 ana-kara kaydı ile künye t'si de değişir (ayrıca `t` 3 maddeye bağlı) — kapsam taşar.
- **Sonuç = KISALT + ardıl (BEYANLI)** — her iki grupta `venedik` `t` → **1797-05-12**; ardıl kimlik atlasın ana karadaki kararını izler (`d:` = mevcut gerçek id, YENİ künye/BOYA yok):

| grup | eski | yeni | gerekçe / beyan |
|---|---|---|---|
| A 11 kayıt | `venedik …→1797-10-17` + `fransa-cumhuriyet 1797-10-17→…` | `venedik …→1797-05-12` + **`fransa-cumhuriyet 1797-05-12→…`** (ardıl kayıtların `f`'si 05-12'ye çekilir; sonrası aynen) | BEYANLI YAKLAŞIKLIK: fiilî Fransız işgali Korfu 1797-06-28 (Treccani, Municipalità); 12 Mayıs–28 Haziran arası "eski Cumhuriyet" idaresi (Widmann) atalet; hukuken Fransa'ya devir 1797-10-17 (Campo Formio, TDV Yedi Ada + Treccani). Ana karayla aynı ardıl (güdüm). Alternatif `f=1797-06-28`: 12 Mayıs–28 Haziran **sahipsiz delik** doğurur (Değişmez 1) — reddedildi. |
| B 22 kayıt | `venedik …→1797-10-17` + `avusturya 1797-10-17→…` | `venedik …→1797-05-12` + **`avusturya 1797-05-12→…`** (kimlik anahtarı `avusturya` = `habsburg` takma adı, bkz. 3) | BEYANLI YAKLAŞIKLIK: Avusturya fiilî işgali Haziran başı–Temmuz başı 1797 (Treccani Municipalità, **gün yok**), hukuken Campo Formio 17 Ekim; 12 Mayıs–Haziran arası de facto Venedik komiser idaresi (Querini/Dolfin Dalmaçya/İstria'da). `kesinlik` günü yaklaşık; `kaynak:`a "gün Treccani'de yok; yalnız ay aralığı" yazılır. Rukavina–Zadar 5 Temmuz günü OKUNMADI, yazılmaz. |

Seçenek B (yeni künye `venedik-municipalitesi`/`venedik-fransiz-gecici`): `renkler.py` BOYALAR değişir = **motor tuzu**, 7-8 sa tam yeniden inşa + tuz-onay. Tek kaynakta (Treccani) künye ömrü (16 Mayıs–17 Ekim) belirsiz → **önerilmez**; ana karanın `fransa-cumhuriyet` kararıyla tutarsızlık ayrıca doğar.

### 1.4 Kapı etkileri
- **Değişmez 2:** kırılma 1797-05-12 ±30 gün içinde kronoloji var (m-014312/-013, `venedik` odaklı; 1797-05-16 barışı). 2s yer-şartı Dalmaçya/İyon yerleşimleri için *yer* maddesi ister: aşağıda taslaklar 4-6 (Korfu 28 Haziran, Avusturya işgali Haziran-Temmuz, Municipalità 16 Mayıs). 1797-10-17 kırılması artık `s:` içinde değil (ardıl ucu değişmez); Campo Formio maddeleri kalır.
- **Değişmez 1:** `venedik` bitiş = ardıl başlangıç, boşluk yok. Künyeyi kısaltmak gerekmiyor (zaten t 05-12). Çelişki yok.
- **Koşu gerekir mi:** EVET — 6 `yerlesimler*.js` dosyası (motor girdisi) değişir; harita 1797-05-12→10-17 dilimi ancak tam koşuda görünür. `uret_petek`/`renkler`/`girdi` DOKUNULMAZ (tuz değişmez). **`YAYIN BAYAT` riski:** `yerlesimler.js`'e dokunan push koşu >2 gün bayatsa kapı durur (bellek notu) — koşu tazesi kontrol edilmeli; bu paket bağımsız küçük (33 kayıt) ama aynı kapıdan geçer.
- Çelişki defteri satırı önerisi: "12 Mayıs fesih nisapsız (Treccani) vs künye t 12 Mayıs (DBI Manin)": çelişki değil nüans; yalnız ic_not.

## 2. DALMAÇYA MADDESİZ KIRILMA

### 2.1 Ölçüm yöntemi
Dalmaçya/Kvarner/Boka/İstria (enlem 42–45,6; boylam 13,4–19,8) `d:"venedik"` kayıtlarının f/t uçları 1281–1797-10-17 aralığında: **96 kırılma**. "Maddeli" = ±30 gün içinde madde, **metni/odak yeri o yerleşimi ya da Venedik/Dalmaçya'yı anan** (2s yer-şartı mantığı; yalnız tarih yakınlığı yetmez). Maddesiz: **16** (14 Dalmaçya + 2 Arnavutluk kıyısı bu kutuya düşen). Envanterdeki "22" farklı ölçüt (A+B kümesi, farklı kutu); karşılaştırılmaz. denetle koşturulmadı.

| kırılma | yerleşim | durum |
|---|---|---|
| **1409-01-01 f** ×7 | Cres, Lošinj, Rab, Pag, Dugi Otok, Vrana, Nadin | yıl-yer tutucu; yakında madde var (m-009223 1409-07-09 Dalmaçya satışı, m-009224 Zadar 1409-07-31) ama odak yalnız Zadar |
| **1420-01-01 f** ×5 | Brač, Hvar, Korčula, Split, Kotor (Vis'te kronoloji_balkan 1420-01-01 var) | yıl-yer tutucu; Trogir 1420-06-22 maddeli (m-009362) |
| 1412-10-30 f | Şibenik | `olaylar_2s_1019.js` m-009262 `1412-01-01` (yıl) 302 gün uzak; s: günü 30 Ekim'in kaynağı belirsiz |
| 1480-01-01 f | Krk | madde yok; kaynak okunmadı |
| 1396-01-01 f ×2 | İşkodra, Drivasto (Dalmaçya değil) | okunmadı |
(Maddeli örnek: Zadar 1409-07-31, Trogir 1420-06-22, Klis 1648-03-31, Sinj 1686-09-30, Herceg Novi 1687-09-30, Knin 1688-09-11, Vrana/Nadin 1699-01-26 (Karlofça), Pula 1331; hepsi maddeli.)

Not: tablo `kesinlik`i boş bırakılmış 1409/1420 kayıtlarını gösteriyor; gün bilinmediği için bunlar yıl hassasiyetli yazılmalı (`kesinlik:{f:"yil"}`) — Değişmez 2'nin çözümü "gün icat etmek" değil, yıl-maddesi + beyandır.

### 2.2 Kaynakla okunanlar
- Hrvatska enciklopedija «Dalmacija» (açıldı): Venedik Ladislav'dan **100 000 dukata** Dalmaçya haklarını satın aldı **(1409)**; "Do 1420. Mlečani su osvojili većinu preostalih dalmatinskih gradova" — **yıl düzeyi, gün yok**.
- HE «Split»: "nakon mletačkoga osvojenja grada **1420**", 1420–1797 kesintisiz; «Hvar»: 1420'de tamamen Venedik (1413–1420 Dubrovnik; gün yok); «Kotor»: bağımsızlık 1391–1420, ardından "predao se Mletačkoj Republici"; 1797'ye dek (gün yok).
- Arcipelago Adriatico (A. Ivanov Danieli, 9 Tem 2022; derneğin sitesi, **akademik değil**; plaket metni): **9 Temmuz 1409** Campo San Silvestro'da cession senedi imzalandı. = kronoloji_venedik.js m-009223 günü ile aynı. Hakemli ikinci kaynak AÇILAMADI (hrcak 73997 Dokoza makalesi sözleşme gününü vermiyor). **Çift teyit yok**; Treccani DBI «Ladislao» ve HLS açılamadı/okunamadı → borç.

### 2.3 KRONOLOJİ MADDE TASLAKLARI (data'ya YAZILMADI; alan adları `VERI-YAKLASIK` şemasına göre)
1. **ODAK GENİŞLETME (m-009223)**: `odak_yer` Zadar → +Pag, Rab, Cres, Lošinj, Nadin, Vrana; `t:"1409-07-09"` aynen. Kaynak: HE «Dalmacija» (100 000 dukat, 1409) + Danieli/arcipelagoadriatico (9 Temmuz, plaket; ikinci hakemli kaynak aranacak). 1409-01-01 ile 1409-07-09 arası 189 gün olduğundan madde tek başına yetmez: s: `f` de 1409-07-09'a ÇEKİLMELİ (`kesinlik yıl` + ic_not "ada fiilî girişi yıl düzeyinde (HE), gün: sözleşme günü") — iki parça birlikte, koşu gerekir.
2. **Yeni madde**: `t:"1420-01-01"`, `b:"Split, Brač, Hvar, Korčula ve Vis Venedik hâkimiyetine girdi (1420)"`, `odak_yer:["Split","Brač","Hvar","Korčula","Vis"]`, `devlet:"venedik"`, kaynak: HE «Dalmacija», «Split», «Hvar» (yıl); `[yalnız yıl teyitli; gün teyitsiz]`. Gün için aranacak: Treccani DBI «Loredan, Pietro», HLS, Hırvat tarih dergileri (okunmadı). Hvar'da 1413–1420 Dubrovnik (HE) → ayrı ince borç: Hvar 1409/1413 yıllı kayıtlar kontrol edilmeli.
3. **Yeni madde**: `t:"1420-01-01"`, Kotor "Kotor bağımsızlığı bitti, Venedik'e teslim oldu (1420)", kaynak HE «Kotor» (yıl); gün teyitsiz.
4. **Yeni madde (Korfu Fransız işgali)**: `t:"1797-06-28"`, "Fransız birlikleri Korfu'yu işgal etti; Venedik yönetimi yerine demokratik Municipalità kuruldu", `odak_yer:["Korfu"]`, kaynak Treccani Storia di Venezia «La municipalità democratica» (gün açıkça verilmiş; ikinci hakemli kaynak YOK → çift teyit yok). Sınıflandırmada A grubunun yer maddesi.
5. **Yeni madde (Avusturya işgali)**: `t:"1797-06-01"` **ay hassasiyeti** (Haziran başı–Temmuz başı; Treccani gün vermiyor), "Avusturya İstria ve Dalmaçya'yı işgal etti (Cumhuriyet fesihten sonra, Campo Formio öncesi)", odak yerleri B grubu; `[yalnız ay teyitli]`. Gün için Rukavina/Zadar kaynağı ARANACAK (okunmadı).
6. **Yeni madde**: `t:"1797-05-16"`, "Venedik Municipalità Provvisoria kuruldu (Milano'da Fransa–Venedik barışıyla aynı gün)", `odak_yer:["Venedik"]`, kaynak Treccani Municipalità; V8 m (kronoloji_venedik_son_yuzyil_1718_1797.js) 1797-05-16 "Venedik–Fransa barışı" **zaten var** — bunu Municipalità'yı anacak şekilde odak/b genişletmek yeterli (yeni madde şart değil).

⇒ **Toplam 6 taslak: 4 yeni madde (2,3,4,5) + 2 mevcut maddenin genişletilmesi (1: m-009223 odak; 6: 1797-05-16 madde)**; kırılma kapanışı: 1409 ×7 (çekme+genişletme), 1420 ×5 (madde 2,3), künye aşımı yer-maddeleri (4,5,6). Şibenik 1412-10-30, Krk 1480, İşkodra/Drivasto 1396 **kaynak okunmadığı için taslak YOK** (borç).

## 3. HAYALET / BOYASIZ KİMLİKLER

Venedik yerleşimlerinde (≥1 `d:"venedik"` kaydı olan) `d:` değerlerinden `devletler.js`te `id:` olmayanlar ve BOYALAR/künye `harita:` karşılığı:

| `d:` | kayıt (yerleşim) | BOYALAR anahtarı | künye | hüküm |
|---|---|---|---|---|
| `avusturya` | 67 (35 yerleşim) | var (`renkler.py:1733`) | `habsburg.harita:"avusturya"` (+ `avusturya-dukaligi` f1156–1276, `avusturya-marki` harita aynı) | **hayalet DEĞİL — harita takma adı.** `renkler.py:5207` beyanlı eşleme. Çok-künyeli anahtar: 1797-1813 dönemi için tek kesişen `habsburg` (f 1282) → `cok_harita` kovasına düşmez. denetle koşturulmadı (ölçülmedi). |
| `suleyman-celebi` | 3 (Tekirdağ ×2, Selanik) | var (`:3085`) | `fetret-suleyman.harita:"suleyman-celebi"` | takma ad; Tekirdağ 1402-07-28→1410-02-13 künye ucu içinde |
| `musa-celebi` | 2 (Tekirdağ) | var (`:3088`) | `fetret-musa` (f **1411-02-17**, harita `musa-celebi`) | takma ad; **ayrı bulgu: Tekirdağ `musa-celebi` 1410-02-13→1410-06-15 künye f'sinden ÖNCE (1411-02-17)** → künye aşımı (Fetret Devri, Venedik kampanyası dışı; Tekirdağ'a 1204-1205 Venedik kaydı geçici; V12/Fetret oturumuna) |
| `atinadukaligi` | 1 (Atina) | var (`:3185`) | `atina-dukaligi.harita:"atinadukaligi"` | takma ad; Atina 1204-01-01→1456-06-04 künye (1204-01-01..1458-06-04) içinde |
| `ceneviz` | 1 (Semadirek 1335-01-01→1355-01-01) | var (`:2049`) | `cenova.harita:"ceneviz"` (f 1099, t 1797-06-14) | takma ad; dönem künye içinde. Kaynak "TDV semadirek: 1335'te Cenevizli Gattilusio" (yıl) |

**Gerçek hayalet: yok (5/5 kimlik BOYALAR + künye `harita:` ile çözülüyor).** Envanterdeki "hayalet" etiketi ölçüt hatasıydı (`id:` aranmış, `harita:` aranmamış). Boyasız kimlik: yok. Not: `venedik-fransiz-gecici` kimliği atlasta **yok** (ne künye ne BOYALAR) — önerilmiyor (bkz. 1.3 Seçenek B).

## 4. Özet kararlar ve sıradaki adım
| # | karar | koşu | YAYIN BAYAT |
|---|---|---|---|
| K1 | 11 İyon/Arnavutluk kaydı: venedik t→1797-05-12; ardıl `fransa-cumhuriyet` f→1797-05-12 (BEYANLI) | evet | evet (yerlesimler*.js) |
| K2 | 22 Dalmaçya/Kvarner/Boka/İstria kaydı: venedik t→1797-05-12; ardıl `avusturya` f→1797-05-12 (BEYANLI) | evet | evet |
| K3 | Dalmaçya 1409 ×7: `f`→1409-07-09, kesinlik yıl; m-009223 odak genişlet | evet | evet |
| K4 | Madde taslakları 2-6 (data/kronoloji_venedik_*.js) | hayır (site paketi, `paketle`) | hayır |
| K5 | Şibenik 1412-10-30, Krk 1480, İşkodra/Drivasto 1396: kaynak aranacak | — | — |
| K6 | Hayalet kimlik: yok; avusturya/ceneviz/celebi/atinadukaligi = takma ad | — | — |
Borç defteri satırları: (a) Treccani «La fine della repubblica aristocratica» 100.000 sonrası okunmadı; (b) Avusturya'nın Dalmaçya/İstria'ya giriş günleri (Haziran–Temmuz 1797) hakemli kaynakla aranacak (Rukavina/Zadar tarihi yalnız arama özetinde); (c) 1409-07-09 sözleşme günü ikinci hakemli kaynak (Treccani DBI «Ladislao», HLS 403); (d) 1420 Split/Brač/Hvar/Korčula/Vis/Kotor günleri; (e) Tekirdağ `musa-celebi` 1410 künye aşımı. Emre kararı gereken: K1/K2 ardıl-kimlik seçimi (öneri: yeni künye açma).
