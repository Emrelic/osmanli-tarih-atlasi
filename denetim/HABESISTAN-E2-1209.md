# HABEŞİSTAN E2 — KÜNYE/HARİTA KARAR BELGESİ (9 Aralık 2026) — KARAR VERİLMEDİ, ÖNERİ

Ölçüm yeri: bu worktree, dal `habesistan-E2-1209` (taban `origin/habesistan-envanter-1209` = `origin/main` `afe4329aa` verisi). Yöntem: node+vm, `arac/girdi_listesi.py` `GIRDI_DOSYALARI` (131 dosya; 5650 yerleşim; `data/olaylar*.js` ve 1 dosya yüklenemedi). Hiçbir data dosyası yazılmadı. Kaynak okuma: TDV sayfaları canlı açıldı (WebFetch, özetleyici model üzerinden; cümleler tırnaklıdır).

## 1. Funj künye aşımı
Ölçüm: **15 kayıt** (envanterdeki 17 değil; fark yüklenemeyen dosyalardan olabilir — **ölçülemedi**). funj künye `t:1821-06-14`; `s:` `t:1821-08-19` (+66 gün). `funj` toplam `s:` 46.
Kayıtlar (hepsi `1504-01-01→1821-08-19`, kaynak: «Kordofan ele geçirildi» 1821-08-19 maddesi, TDV sudan): Kordofan (bölge, yerlesimler.js) · Bâra (yerlesimler_afrika.js) · Er-Rahad, Ümmü Rüvâbe, Sodirî, Dilling, Kâdûglî, Talodi, Ebû Zabed, Muglad, Bâbanûsa, Ğubeyş, Tendelti, Ümmü Bedr (yerlesimler_h2_afrika.js) · Kordofan (Ubeyyid) (`1800→1821-08-19`, yerlesimler.js).
Dayanak (TDV):
| madde | birebir | gün |
|---|---|---|
| func | «Bu durum, 1820'de Sudan'ın Kavalalı Mehmed Ali Paşa tarafından fethine kadar sürdü.» · «Func ülkesinin sınırları II. Bâdî zamanında ... Kızıldeniz'den Kordofan'a ulaşmıştır.» (17. yy) | yalnız yıl |
| sudan | «Son Func sultanı Bâdî 1821 Haziranında Mısır ordusuna boyun eğmek zorunda kaldı.» · «Ardından Kordofan ele geçirildi.» | Haziran 1821 (gün yok); Kordofan **gün yok** |
| kavalali-mehmed-ali, memluk | **okunmadı** (bu turda açılmadı) | – |
Bulgu: 1821-08-19 gününü TDV vermiyor; kaynağı başka bir madde olabilir (`m-` kronoloji kaydının asıl kaynağı **okunmadı**). Kordofan'ın 1821'de Funj hâkimiyetinde olduğunu TDV doğrulamıyor (17. yy sınırı + «ardından»); **teyitsiz**.
Sınıflandırma (CLAUDE.md): Funj 1821 Haziranında teslim oldu = **devlet öldü ⇒ künye GENİŞLETİLMEZ; `s:` dönemi KISALTILIR** (t→`1821-06-14`). Ardıl yapı (Mısır/Kavalalı) 1821-06-14'ten sonra Kordofan'ı alıyor ise 06-14→08-19 aralığı Mısır'ındır (ardıl künye/`d:` seçimi Emre/E-sonrası; mevcut sonraki dilim: `mehdi 1882-09-07` ⇒ 1821-1882 arası dilim bu 15 kayıtta **ölçülmedi**). Yan etki: Kordofan'ın 1821-08-19 kırılması için Değişmez 2 maddesi kaybolur mu — kısaltılınca kırılma 06-14 olur, m-027128 (1821-06-14) zaten ±30 g içinde ⇒ **ölçülmedi, denetle gerekir**.

## 2. `evfat` ↔ `ifat-sultanligi`
| | evfat | ifat-sultanligi |
|---|---|---|
| künye f/t | 1285-01-01 / 1415-01-01 | aynı |
| `s:` kayıt | **0** | **2** (Zeyla, Harar; 1285→1415) |
| kronoloji (envanter) | 16 | 7 |
| kaynak alanı | `evfat` | TDV «Evfât» (okundu) |
TDV evfat: «Habeşistan'da 1285-1415 yılları arasında hüküm süren bir İslâm emirliği ve bu emirliğin merkezi.»; «Zeyla‘ın işgal edilmesiyle emirliği de son buldu» (1415); «Îfât» Habeş, «Vefât/Evfât» Arap adı; TDV «Walasma» ya da «Sultanlık» adını **vermiyor**. Öneri: TDV esas ⇒ ad **Evfât Emirliği**; haritada fiilen kullanılan `ifat-sultanligi` kimliği (2 `s:`) korunsun, `evfat`'ın 16 kronoloji maddesi ve künye metni birleştirilsin (kimlik birleştirme = veri taşıma, E-sonrası karar; sıfır `s:` olan `evfat` silme değil birleştirme). Walasma/Sultanlık adı için ikinci kaynak **okunmadı**.

## 3. `aksum` t
Künye t yok (açık uç; f 0100). TDV etiyopya: «1531’de başşehir Aksum’un ele geçirilmesinden sonra ...» (Ahmed Gran, 1531; kentin kendisi, krallığın sonu değil) · «1137’den 1270’e kadar Zague, bu tarihten XVI. yüzyıla kadar da ... Süleyman sülâlesi» (Zagve f 1137 uyumlu). TDV krallığın sonuna yıl vermedi (habesistan sayfası **okunmadı**). Kaynaklı t önerisi: **TDV'den yok**. künye kaynağı encyclopedia.com/Phillipson: «Though there were Aksumite kings well into the tenth century» ⇒ ancak yaklaşık ~940 (yüzyıl hassasiyeti, `zagve` f 1137 ile 200 yıl boşluk). Öneri: `t` YAZILMASIN, `ic_not_t`'ye "TDV yıl vermiyor; Phillipson X. yy" beyanı; boşluk 940-1137 `__BOSLUK__` merdiveniyle ayrı iş.

## 4. Sevâkin zinciri ve Habeş Eyaleti
Ölçüm: Sevâkin (liman 19.106/37.332, yerlesimler.js) `s:` 5 dilim; **1 kayıt `habesistan`**: `1517-04-13→1557-01-01` kaynak "DEVRALMA ... Tomanbay idamı/Memlük sonu".
TDV habes-eyaleti: «15 Şâban 962 (5 Temmuz 1555) tarihinde resmen kurulan Habeş beylerbeyiliğine getirildi.» · «Habeş eyaleti kurulunca Sevâkin yeni eyaletin merkez sancağı yani eyalet merkezi oldu.» · «2 Nisan 1557'de Masavva‘ şehri alındıktan sonra ... Arkiko (Harkiko) ele geçirildi.» · Özdemir Paşa ölümü 1560. Bitiş TDV'de tek gün/yıl yok (Zeyla 1888 ayrı).
TDV sevakin: «Osmanlılar’ın, Doğu Afrika’da 1555’te kurdukları eyalet»; «eyaletin ilk sancağı Sevâkin’dir. Habeş eyaleti kurulmadan…» (kesik); «(10 Nisan 1554) Sevâkin şehri...» (bağlam okunmadı; kesik).
Bulgu: `habesistan` (Etiyopya Habeş krallığı) bu dilimde **yanlış sahip**: 1517-1555 Sevâkin Osmanlı/Memlük-ardılı (Mısır tarafı), 1555'ten Habeş Eyaleti merkezi. Memlük t 1517-04-13 (künye). Öneri: ayrı künye **`osmanli-habes-eyaleti`** (f 1555-07-05, t kaynaklı değil → ölçülene dek açık/"okunmadı"); `s:` Sevâkin 1517-04-13→1555-07-05 Osmanlı (Mısır eyaleti, `osmanli` kimliği, TDV sevakin 1554 bağlamı okunmadan **yazılmaz**), 1555-07-05→? yeni künye; Masavva 1557-04-02 sonrası aynı künye (şimdiki `s:` Masavva 1557-04-02'de bitiyor, devamı **ölçülmedi**). `habesistan` künyesini genişletmek **yanlış** (farklı polity).

## 5. Eksik yerler (3 km mükerrer ölçütü + 25 km tarama)
| aday | sonuç |
|---|---|
| Massawa/Mesûa | **VAR** `Masavva` (15.6117, 39.4723; 2,4 km; yerlesimler.js:1004; Dahlak-Sultanlığı→1557-04-02 …) — envanterin "YOK" kaydı yanlıştı (ad varyantı). Eklenmez; Arkîko (6,9 km) ayrı yer |
| Mekele | **VAR** `Mekelle` (13.497, 39.475; 0,6 km) — eklenmez |
| Dire Dawa | **VAR** `Dire Dava` (9.593, 41.866; 0,7 km) — eklenmez |
| Magdala (Meqdela) | **YOK** (25 km içinde hiç nokta). Koordinat KAYNAKLI değil: **koordinat okunmadı**. Ekleme önerisi; 1868 Napier için kaynaklı koordinat + var olduğu dönem şart |
**Eksik yer sayısı: 1 (Magdala).** (Düzeltme: envanter 4 demişti.)

## Borç / karar bekleyenler
1. Funj 15 kayıt: KISALT mı, hangi ardıl (Mısır `d:`)? — Emre/oturum; 1821-08-19 günü kaynağı **okunmadı**.
2. Habeş Eyaleti künyesi: f 1555-07-05 kaynaklı, t **okunmadı**; `habes-eyaleti` tam metni ve `sevakin` sayfası (kesik) ikinci kez okunmalı.
3. Aksum t: yok; Zagve öncesi boşluk.
4. `evfat` birleştirme: ikinci kaynak yok.
5. Magdala koordinatı: kaynak bulunmadı (aranmadı).
