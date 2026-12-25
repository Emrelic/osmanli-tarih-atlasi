# Sınıf tablosunun F8 kuralıyla yeniden hükümlenmesi (EMRELİC, 23 Aralık 2026)

Tablo: `EMRELIC-yeniden-sinif.tsv` (69 satır). `data/` değiştirilmedi; web'e gidilmedi, denetle ve koşu
çalıştırılmadı. Bu turda yeni kaynak okunmadı.

## Kural (Emre, F8)

Sahiplik katmanı (tabloda ve veride `s:` / `d:` / `v:`) **de jure devir gününü** (antlaşma / yürürlük)
taşır. Fiilî askerî işgal sahiplik değildir; `isg:` katmanına yazılır. Önceki tur "fiilî gün `d:` olmalı"
varsayımıyla hükmetmişti.

| Hüküm | Ne zaman |
|---|---|
| TASARIM | atlas günü de jure güne uyuyor, ya da toprak devri olmadığı için kırılma gerekmiyor |
| VERİ | atlas fiilî işgal ya da belge / ilan gününü sahiplik diye yazmış |
| KARAR GEREK | ilan (ya da tek taraflı işlem, antlaşmasız fetih, yalnız idare devri) de jure sayılır mı belirsiz |
| TEYİTSİZ | de jure gün okunmuş kaynakta yok ve atlas gününün fiilî olduğu da gösterilemiyor |

VERİ satırlarının çoğunda **doğru de jure gün bilinmiyor**: hüküm "atlasın günü yanlış katmanda"dır,
yeni `s:` günü için `dejure_gunu` sütunundaki aday okunmadan veri yazılmaz.

## Sayım

| Yeni hüküm | Satır | Sıra no |
|---|---|---|
| TASARIM | 12 | 25, 26, 43, 62, 63, 64, 83, 107, 108, 129, 130, 131 |
| VERİ | 19 | 19, 20, 21, 32, 54, 56, 70, 71, 75, 89-94, 98, 99, 120, 121 |
| KARAR GEREK | 16 | 3-6, 9-14, 72, 76, 84, 85, 101, 102 |
| TEYİTSİZ | 22 | 44-46, 77, 80, 81, 86, 87, 95, 100, 111, 113-115, 127, 128, 132-137 |

Önceki tur: 23 TASARIM, 6 VERİ, 40 TEYİTSİZ.

## Emre'den istenen kararlar

1. **SSCB ardılları (3-6, 9-14):** `s:` günü ilan günü mü, 1991-12-26 mı? (26'sı görev metninden;
   okunan kaynak SB1 25 Aralık istifasını anar.) Tek karar on satırı kapatır.
2. **Tayvan (72, 76), Moğolistan (84, 85):** tek taraflı ilan / teslim töreni de jure sayılır mı?
3. **Kıbrıs (101):** 1878 sözleşmesi idare devri, egemenlik sonra. Hangisi `s:`?
4. **Antlaşmasız fetih (102, Lahsa 1913):** `VERI-YAPISI.md` TAHRİR ÖLÇÜTÜ "kendi idaresine katan `s:`
   alır" der; F8 antlaşma ister. F8'in ortaçağ ve antlaşmasız fetihlere uygulanıp uygulanmadığı yazılmalı.
   Aynı soru tanınmayan ilhaklarda (Doğu Timor 1976) de çıkar.

## `isg:` taslakları (uygulanmadı)

Satır satır biçim tabloda, `isg_taslagi` sütununda. Öne çıkanlar:

- **Doğu Timor (19):** `s: portekiz-timor` 1999-10-25'e dek; `isg: endonezya-cumhuriyeti` nokta nokta
  (Dili 1975-12-07, Baucau 12-10, Maliana 10-16, Suai 1976-02-05, Lospalos yöresi 02-02).
- **Batı Şeria (32):** `s: urdun-hasimi-krallik` sürer; `isg: israil-devleti` 1967-06-07 [gün teyitsiz].
- **1917-1920 Levant ve Irak (89-94):** `d:` de jure güne dek; `isg: ingiltere` / `fransa-cumhuriyet`
  işgal gününden. Manda boyasının başlangıç günleri (1920-07-01, 07-25, 1921) aynı ölçütle sınanmalı.
- **Kore 1945 (70, 71, 75):** bugünkü iki askerî idare künyesi `s:`den `isg:`ye.
- **Keşmir (54, 56):** bu işgal değil, gün düzeltmesi: 10-26 (belge) yerine 10-27 (kabul).

## Ayrı madde taslakları

SSCB için önceki turda yazılan "fiilî devir" maddeleri (Tacikistan, Azerbaycan, Kırgızistan; ay düzeyi)
F8'de sahiplik günü değildir ve `s:`e bağlanmaz. İlan maddeleri zaten var (`m-018831`, `m-018835`,
`m-018838`); SSCB sonu için `m-018846` (Alma-Ata) var.

- 1991-12-26 seçilirse: ilan maddeleri toprak işareti olmayan madde olur; 12-26'ya kırılmayı karşılayan
  SSCB sonu maddesi gerekir (var olup olmadığı bu turda taranmadı).
- İlan günü seçilirse: veri değişmez; ek madde gerekmez.

## F8'e aykırı satırlar: öteki iki dal (değiştirilmedi)

### `origin/sinir-dunya-c-emrelic-1223` · `EMRELIC-veri-taslak.md`

| Bölüm | Satırdaki öneri | F8 karşılığı |
|---|---|---|
| §0 Gazze (33) | 1967-06-05 `s: israil` için "değişiklik önerilmiyor" | askerî işgal: `isg:` |
| §2 Golan | taslak `isg:` (uygun); "Batı Şeria'da `s:israil` kullanılıyor, Emre kararı" | karar F8 ile verildi: Nablus da `isg:` |
| §3 Hebron, Ramallah | `s:` 1948-05-14 Ürdün, 1967-06-07 İsrail, 1988-11-15 Filistin | 1967: `isg:`; 1948: işgal, `s:` günü ilhak (1950 adayı, okunmadı); 1988: ilan, KARAR |
| §4 Birüssebi | `s:` 1948-05-14 Mısır, 1948-10-01 İsrail (Yoav Harekâtı) | iki uç da askerî: `isg:`; `s:` günü KARAR |
| §6 Azad Keşmir | `s: pakistan` 1947-10-24 (geçici hükûmet) ve 11-26 (tahliye) | `isg: pakistan`; `s:` Keşmir zinciriyle (54) birlikte KARAR. Azad ilanı devir değildir |
| §7 Bangladeş | `s: banglades` 1971-12-16 (teslim) | askerî teslim günü; ilan (03-26) / tanıma adayları, KARAR (Dakka'nın bugünkü zinciri de aynı) |
| §9 Çamdo | `s:` 1950-10-01 (savaş) | `isg:`; `s:` 1951-05-23 antlaşmasında kalır |
| §9 Güney Sahalin | okunursa `1945-09-02 → 1945-08-25` | öneri geri çekilmeli: 08-25 `isg:` günü olur; `s:` günü KARAR |

Uygun görünenler: §1 Sina (`isg:`), §5 Singapur (1963-09-16 ve 1965-08-09 yasa / yürürlük), §8 Batı Yeni
Gine (anlaşmaya dayalı devir).

### `origin/sinir-dunya-b-emrelic-1223` · `EMRELIC-C-yama.md`

| # | Satırdaki öneri | F8 karşılığı |
|---|---|---|
| 2 Golan | "Suriye zinciri + 1967-06 İsrail" (katman yazılmamış) | İsrail yalnız `isg:` |
| 3 Batı Şeria güneyi | "1948-05-14 → Ürdün, 1967-06 → İsrail; Nablus kalıbı" | 1967 `isg:`; Nablus kalıbının kendisi aykırı |
| 9 Gazze | "fiilî düşüş günü (06-06/07) teyit edilmeli" | o gün `isg:` günüdür, `s:` değişmez |
| 10 Çamdo | 1950-10 → `cin-halk-cumhuriyeti` | `isg:` |
| 11 Güney Sahalin | "Sovyet denetiminin kurulduğu gün (08-25)" | `isg:` |
| 12 Azad Keşmir | "1947 sonrası Pakistan denetimi" | denetim = `isg:` |

#1 Sina zaten `isg:` der; #7 Singapur yürürlük günüdür.

## Sınırlar

- "Atlas günü fiilî" hükmü, tablodaki kaynak notlarına ve atlasın `s:` dönemlerine (bu ağaçtan okundu)
  dayanır. 90. satırda Amman'ın, 93'te Musul'un gününü ayrıca bir kaynak bu dalda okumadı; savaş içi
  işgal günü olmalarına dayanıldı.
- "Uymuyor" denen satırlarda de jure günlerin çoğu okunmadı; aday günler hatırlatmadır, kaynak değildir.
- `*` işaretli kaynaklar ikinci turda yeniden okunmadı (`EMRELIC-gun-sinama.md`de okunmuştu).

## Kaynaklar (kısaltmalar)

| Kod | Kaynak |
|---|---|
| K1 | Kazakistan Anayasa Yasası 16.12.1991, https://cdb.kz/sistema/pravovaya-baza/o-gosudapstvennoy-nezavisimosti-respubliki-kazakhstan/ (üçüncü taraf hukuk veritabanı) |
| A1 | https://legalacts.az/en/document/3/15146 |
| AR1 | US Helsinki Commission, https://www.csce.gov/publications/report-the-armenian-referendum-on-independence |
| SB1 | https://history.state.gov/milestones/1989-1992/collapse-soviet-union |
| TJ1 | https://www.vkd.tj/1032-declaration-of-state-independence.html |
| GE1 | Akt'ın İngilizcesi, https://rrc.ge/law/Act_1991_04_09_e.htm |
| UZ1 | https://lex.uz/acts/127879 |
| KG1 | https://archontology.org/nations/kyrgyzstan/01_polity2.php (dönem gazetelerini gösterir) |
| D1* | CAVR, *Chega!* (sınama raporundaki künye) |
| V1*, B1*, B2*, E1*, KR2*, KR3* (K2, K1 sınamada), H1 | sınama raporundaki künyeler |
| WB1 | encyclopedia.com, «Arab-Israeli War of 1967», https://www.encyclopedia.com/social-sciences/applied-and-social-sciences-magazines/arab-israeli-war-1967 |
| KW1, SA1, QA1, AE1, MV1 | https://history.state.gov/countries/ (kuwait, saudi-arabia, qatar, united-arab-emirates, maldives) |
| VN1 | https://history.state.gov/milestones/1953-1960/dien-bien-phu |
| KS1 | A. Whitehead, doktora tezi, Warwick 2013, https://wrap.warwick.ac.uk/id/eprint/58396/1/WRAP_THESIS_Whitehead_2013.pdf |
| H1 | FRUS 1947 c. III belge 119 |
| IN1 | Indian Independence Act 1947, https://www.legislation.gov.uk/ukpga/Geo6/10-11/30/enacted |
| KR1 | FRUS 1945 c. VI belge 780 |
| JO1, MN1, PS1, SY1, IQ1, SA2, CY1, CY2, LA1 | LoC ülke etütleri (countrystudies.us aynası): jordan/8, mongolia/26, israel/14, syria/8, iraq/19, saudi-arabia/9, cyprus/8, cyprus/9, laos/9 |
| GR1 | G. Yellice, «Sakız ve Midilli Meselesi», https://dergipark.org.tr/tr/download/article-file/386830 |
| MY1, MY2 | FRUS 1909 belge 498; *Sejarah* (UM) makalesi, https://ejournal.um.edu.my/index.php/SEJARAH/article/download/60112/19453/187629 |
| TH1 | 1904 Fransız-Siyam sözleşmesi, https://mjp.univ-perp.fr/constit/th1904.htm |

## İkinci turda okunamayanlar

- Engel: `matsne.gov.ge` ("Access Denied"), `zakon.uchet.kz` (429), `archive.gov.ge` (403). Her birine tek istek.
- Bağlanılamadı: `adilet.zan.kz`, `asj.upd.edu.ph`.
- Bulunamayan sayfa (404): `avalon.law.yale.edu` (Kıbrıs), `ijaps.usm.my`, countrystudies.us (yemen/13, malaysia/7).
