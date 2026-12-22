# Grup 9 (İberya) — 36 UYUMSUZ satırın incelemesi (KASA, 23 Aralık 2026)

Veriye dokunulmadı; araç yeniden koşturulmadı. Kayıtlar ve yerleşim zincirleri bu worktree'den
(`origin/olay-harita-emrelic-2212`) okundu. TDV bu makineden 403 verdiği için yeniden okunmadı;
"TDV (kayıttan)" diye geçen alıntılar verideki `kaynak:` alanındandır.
"arama özeti" = sayfa tek tek açılmadı, yalnız arama sonucu özetinden görüldü; veriye girmeden önce okunmalı.

## Sayım

| karar | sayı |
|---|---|
| GERÇEK-GÜN | 4 |
| GERÇEK-ZİNCİR | 2 |
| ARAÇ | 13 |
| TASARIM | 15 |
| BAYAT | 2 |
| BELİRSİZ | 0 |
| toplam | 36 |

## Satırlar

Ön ek kısaltmaları: KS = KRONOLOJI_SINIR, OL = OLAYLAR.

### Gerçek uyumsuzluklar (6)

| anahtar | gün | karar | önerilen düzeltme | kaynak |
|---|---|---|---|---|
| KS_AKDENIZ3[16] m-005029 Valensiya | 1094-01-01 | GERÇEK-GÜN (madde) | `t` 1094-06-15; zincir zaten bu gün | Gran Enciclopèdia Catalana «el Cid», https://www.enciclopedia.cat/gran-enciclopedia-catalana/el-cid (okundu): «fins el 15 de juny de 1094, que el Cid prengué possessió de València» |
| KS_AVRUPA_BATI[4] m-010287 Melilla | 1497-09-17 | GERÇEK-GÜN (zincir) | Melîle zincirinde merini→ispanya `1497-01-01` yer tutucu; `1497-09-17` yapılmalı | maddenin kendi kaynağı: Museo del Ejército; E. Gozalbes Cravioto, Estudios de Frontera VI (günün yaklaşık olduğu beyanı korunur; yeniden okunmadı) |
| KS_ONCE1281_GERIYE[3] m-005630 Fas | 1146-06-12 | GERÇEK-GÜN (madde; mükerrer) | m-005629 (1146-04-28, aynı olay, zincirle uyumlu) ile birleştir, m-005630 kaldırılsın. Zincirin `kaynak:` metni hâlâ 06-12 hesabını anlatıyor, düzeltilmeli | TDV «Abdülmü'min el-Kûmî» (kayıttan): «28 Nisan 1146». Bkz. ÇELİŞKİ 1 |
| KS_ASYA[92] m-017154 Timor | 1916-08-17 | GERÇEK-GÜN (zincir) | Maucatar zincirinde `1916-01-01` yıl yer tutucusu; madde günüyle 1916-08-17 yapılabilir, "tek kaynak" beyanıyla. Noimuti'nin atlas noktası yok | maddenin kaynağı: Deeley, IBRU Briefing 3/5 (2001); Farram (2004) s.101 yalnız yıl. İkinci gün kaynağı aranmadı |
| KS_DOGU_500_1281[416] m-010791 Tilantongo | 1525-01-01 | GERÇEK-ZİNCİR | 1525-01-01..1535-04-17 dilimi `__BOSLUK__` kalmış; kayıt "boya eklenince d: yeni-ispanya-ilk-donem yazılır" diyor ve boya artık `arac/renkler.py` satır 697'de var. `d:` yazılmalı | Pohl, «Mixtecs», encyclopedia.com (kayıttan; arama özeti aynı «1525-1530» ifadesini veriyor). Tilantongo'ya özgü teslim günü: bulunamadı |
| KS_AVRUPA_BATI[11] m-011920 Vervins | 1598-05-02 | GERÇEK-ZİNCİR | Calais 1596-1598 İspanyol elindeyken zincirde kesintisiz `fransa`; işgal/dönem eklenmeli. Alış ve iade günü: bu incelemede kaynaklı gün bulunamadı (yalnız yıl). Diğer Pikardiya kaleleri (Ardres, Doullens, La Capelle, Le Catelet) ve Blavet atlas noktası değil | Treccani, Enciclopedia Italiana «Calais», https://www.treccani.it/enciclopedia/calais_(Enciclopedia-Italiana)/ (okundu): «Nel 1596 gli Spagnoli riuscirono ad impadronirsene; ma dovettero restituirla a Enrico IV col trattato di Vervins, nel 1598» |

### ARAÇ: tür / yön ya da katman yanlış alarmı (13)

Zincir günü madde günüyle birebir tutuyor. İstenirse veri tarafında `tur`/`taraflar` sırası düzeltilerek alarm susturulur.

| anahtar | gün | neden | önerilen düzeltme | kaynak durumu |
|---|---|---|---|---|
| KS_AVRUPA_BATI[102] Roermond | 1702-10-06 | Hollanda işgali zincirde `isg:` olarak var; araç yalnız gövdeye bakıyor | araç `isg:`yi okusun | kayıt: Royal Collection Trust; Van der Bruggen 2021 (yeniden okunmadı) |
| KS_AVRUPA_BATI[125] Orbetello | 1707-01-01 | `toprak-kazanc` İspanya'ya da uygulanıyor (İspanya kaybeden) | yok. Gün yalnız yıl: 01-01 kalır | Treccani «Stato dei Presidi», https://www.treccani.it/enciclopedia/stato-dei-presidi_(Dizionario-di-Storia)/ (arama özeti: 1707) |
| OL_LAB19_2S_P6[22] Suhâr | 1643-01-01 | `toprak-kayip`, ilk taraf kazanan `umman` | `taraflar` = [portekiz, umman] ya da `tur` = toprak-kazanc. Gün yalnız yıl | TDV «Basra Körfezi» (kayıttan) |
| OL_LAB19_2S_P6[21] Maskat | 1650-01-01 | aynı | aynı. Gün: ikincil sitelerde 23/26/28 Ocak; akademik teyit bulunamadı, 01-01 kalır | TDV (kayıttan). Bkz. ÇELİŞKİ 2 |
| OL_NAPOLYON_ITALYA_1028[57] Reggio | 1302-08-31 | `toprak-kayip`, ilk taraf kazanan `napoli` | `tur` = toprak-kazanc | kayıt: Treccani (yeniden okunmadı) |
| OL_FRANSA_KONTROL_1027[52] Santo Domingo | 1795-07-22 | `toprak-kazanc`, ilk taraf kaybeden `ispanya` | `taraflar` = [fransa-cumhuriyet, ispanya] | kayıt: GEC; HLS. Fiilî devir 1801 (kaydın `ic_not`u), ayrı iş |
| KS_BENELUX[35] Breda | 1625-06-05 | `devlet` ispanya kazanan, `tur` toprak-kayip | `tur` = toprak-kazanc | yalnız Vikipedi (kural ihlali; gün 2/5 Haziran tartışması `ic_not`ta) |
| KS_BENELUX[36] 's-Hertogenbosch | 1629-09-14 | `devlet` hollanda kazanan | aynı | yalnız Vikipedi |
| KS_BENELUX[38] Tournai | 1668-05-02 | `devlet` fransa kazanan | aynı. Ayrıca 1667 fiilî Fransız alışı zincirde yok (madde metni söylüyor) | yalnız Vikipedi + OpenHistoricalMap |
| KS_BENELUX[41] Ypres | 1678-09-17 | aynı | aynı. Mart 1678 fiilî alış zincirde yok | yalnız Vikipedi |
| KS_BENELUX[42] Lüksemburg | 1684-06-07 | aynı | aynı | Vikipedi + luxembourg.public.lu (akademik değil) |
| KS_BENELUX[43] Mons | 1691-04-10 | aynı | aynı | yalnız Vikipedi |
| KS_BENELUX[44] Namur | 1692-06-30 | aynı | aynı | yalnız Vikipedi |

### TASARIM: toprak değişimi beklenmiyor (15)

| anahtar | gün | gerekçe | not / kaynak |
|---|---|---|---|
| KS_GUNEY_G8[55] Florida | 1539-01-01 | De Soto seferi kalıcı idare kurmadı; atlasın Florida noktası St. Augustine 1565'te başlıyor | öneri: `tur` toprak-kazanc değil (sefer). Gün: ikincil kaynaklar 25/28/30 Mayıs; seçilmedi. DB~e «Hernando de Soto» sayfası boş geldi (okunamadı) |
| KS_GUNEY_G8[62] Wayna Daga | 1543-02-21 | savaş; sahiplik değişmiyor | m-011099 (`toprak:false`) aynı olayın mükerrer maddesi |
| KS_AVRUPA_BATI[1] Alcañices | 1297-09-12 | antlaşma fiilî durumu tescil ediyor (madde metni); Riba-Côa/Olivença noktası yok | kayıt: Porto Üniv. yüksek lisans tezi (2011) |
| KS_AVRUPA_BATI[36] Bayonne | 1856-12-02 | sınır tahdidi, yerleşim el değiştirmiyor | kayıt: UNTS; IGN |
| KS_AVRUPA_BATI[37] Wad-Ras | 1860-04-26 | Ceuta çevresi genişlemesi nokta ölçeğinde görünmez | kayıt: Bermejo García vd. 2020 |
| KS_AVRUPA_BATI[39] Melilla demarkasyonu | 1862-06-21 | sınır işaretleme | 21/26 Haziran çelişkisi maddede beyanlı (ÇELİŞKİ 5) |
| KS_AVRUPA_BATI[41] Lizbon sınır ant. | 1864-09-29 | sınır tahdidi | kayıt: UNTS c.1288 |
| KS_AFRIKA[4] G. Rodezya | 1923-09-12 | statü değişimi; boya kimliği 1890'dan beri aynı. "5028 km" yer çözümü (Britanya) da yanlış alarm | kaynak alanı atlas içi taslağa dayanıyor (dayanak olamaz). Yerine: Southern Rhodesia (Annexation) Order in Council, 30.07.1923, yürürlük 12.09.1923; https://link.springer.com/chapter/10.1057/9780230270954_12 (arama özeti) |
| KS_NOKTA3[14] Marianalar | 1899-02-12 | deklarasyon günü; zincir fiilî devri (1899-11-17) kullanıyor, bu bilinçli | kayıt: Pozuelo Mascaraque 1998; Spennemann. Madde `kaynak:`ında Vikipedi bağlantısı ayıklanmalı |
| KS_NOKTA2[90] Filipin bağımsızlık ilanı | 1898-06-12 | ilan; zincir cumhuriyeti 1899-01-23'te başlatıyor | gün TEYİTLENDİ: Library of Congress, https://guides.loc.gov/world-of-1898/emilio-aguinaldo-famy (okundu): «declared Philippine independence on June 12». Maddedeki «[gün kaynakla teyit edilmeli]» kaldırılabilir |
| KS_IBERYA_1115C[0] İspanya I. Cum. | 1873-02-11 | rejim değişimi; künye `harita:"ispanya"` | kayıt: Benito Fraile |
| KS_IBERYA_1115C[1] I. Cum. sonu | 1874-12-29 | aynı | aynı |
| KS_IBERYA_1115C[2] II. Cum. | 1931-04-14 | aynı | Gaceta + GEC |
| KS_IBERYA_1115C[4] Portekiz Cum. | 1910-10-05 | künye `harita:"portekiz"` | Diário do Governo |
| KS_IBERYA_1115C[5] 1926 darbesi | 1926-05-28 | aynı | Schwartzman 1981 |

### BAYAT: koşu sonrası yeniden ölç (2)

| anahtar | gün | gerekçe |
|---|---|---|
| KS_ONCE1281_GERIYE[105] Sfaks | 1190-02-08 | Zincirde değişim tam bu gün var (muvahhidler→`__BOSLUK__`). Haritada görünmemesinin nedeni ölçülmedi (koşu eski ya da petek farkı eşik altında). Bkz. ÇELİŞKİ 3 |
| KS_ONCE1281_GERIYE[106] Sfaks | 1206-01-01 | Zincirde değişim var. 01-01 yer tutucu hatası değil: hicrî 602 ile 1206'nın kesişimi (kural gereği). Yılı INP Tunus sayfası dolaylı destekliyor (1203 + "üç yıl sonra") |

## ÇELİŞKİ adayları (CELISKI-DEFTERI'ye)

1. **Fas'ın Muvahhidlerce alınışı:** TDV «Abdülmü'min» 28 Nisan 1146 ve TDV «Fas» (şehir) hicrî 541 (13 Haziran 1146'dan sonra başlar) birbiriyle tutmuyor. Arama özeti: CSIC bölümü "540/1146" (https://digital.csic.es/bitstream/10261/117896/3/The-Almohads_and_the_Hafsids.pdf, bot koruması, okunamadı). Gün 28 Nisan ise hicrî yıl 540 olur.
2. **Maskat'ın Portekiz'den alınışı:** TDV «Basra Körfezi» 1650, Nâsır b. Mürşid; ikincil yayınlar Nâsır'ın 1649'da öldüğünü ve şehri Sultân b. Seyf'in aldığını söylüyor; TDV «Uman» "(1029/1620)"; Badger çevirisi (QDL) 1651-52 öneriyor; bazı Cambridge metinleri 1649 (arama özeti). Maddedeki fail adı (Nâsır) büyük olasılıkla sorunlu; akademik monografiyle hakemlenmeli.
3. **Sfaks'ın Benî Gāniye'ye geçişi:** atlas 1190 (TDV sefakus, kayıttan) ; INP Tunus, https://www.inp2020.tn/en/2020/01/06/sfax/ (okundu; resmî kurum sayfası, hakemli değil): 1203'te Yahyâ b. Gāniye aldı, üç yıl sonra geri alındı.
4. **Florida 1539 iniş günü:** 25 / 28 / 30 Mayıs (kaydın `ic_not`u + arama özeti).
5. **Melilla demarkasyon akdi 1862:** 21 / 26 Haziran (maddede beyanlı).

## Okunamayan / bulunamayan

- TDV: bu makineden 403, denenmedi (kayıttaki alıntılar kullanıldı).
- digital.csic.es PDF'i: bot koruması, okunamadı; yeniden denenmedi.
- historia-hispanica.rah.es (De Soto): sayfa metni gelmedi.
- britannica.com: arama aracı erişemiyor.
- Calais 1596/1598 günleri, Tilantongo teslim günü, Maskat 1650 günü: bulunamadı.

## Toplu gözlem

- KS_BENELUX'un bu gruptaki 7 maddesi Vikipedi'ye dayanıyor (Kaynak kuralı ihlali); akademik teyit işi ayrıca açılmalı.
- "İlk taraf = devlet" varsayımı kazanan/kaybedeni karıştırıyor (Maskat, Suhâr, Santo Domingo, Reggio); araç `tur`u yalnız `devlet`e uygularsa ya da veri sırası kurala bağlanırsa bu alarm sınıfı kapanır.
