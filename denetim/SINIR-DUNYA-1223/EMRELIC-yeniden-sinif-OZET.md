# TASARIM sınıfındaki 69 satırın yeniden sınıflanması (EMRELİC, 23 Aralık 2026)

Tablo: `EMRELIC-yeniden-sinif.tsv`. Girdi: `origin/sinir-dunya-b-emrelic-1223:.../EMRELIC-B.tsv`.
`data/` değiştirilmedi; denetle ve koşu çalıştırılmadı.

## Sayım (satır)

| Yeni sınıf | Satır |
|---|---|
| TASARIM (atlas kaynakça fiilî, ya da fiilen kırılma gerekmiyor) | 23 |
| VERİ | 6 |
| TEYİTSİZ | 40 |
| Toplam | 69 |

- 55 satır en az bir okunmuş kaynağa bağlandı, 14 satırın kaynağı okunmadı.
- TEYİTSİZ 40 satırın çoğunda resmî/ilan günü okundu, **fiilî gün** okunamadı; bunlar eski sınıfı taşımaz.
- `*` işaretli kaynaklar bu turda yeniden okunmadı; 10 olaylık sınamada (`EMRELIC-gun-sinama.md`) okunmuştu.
- TASARIM satırlarının bir bölümünde atlasta o gün kırılma yoktur (boya). Orada "fiilî", kaynağın o gün
  el değişimi göstermediği anlamındadır; atlasın boyasının bütün başlangıç günleri doğrulanmış değildir.
- Okuma, betikle indirilen metnin ilgili pasajlarıdır; belgenin tamamı okunmadı.

## VERİ adayları (uygulanmadı)

1. **Doğu Timor (19):** Baucau, Maliana, Suai, Lospalos yöresi Dili ile aynı gün değil.
2. **Batı Şeria (32):** atlas Nablus'u 1967-06-05'te İsrail'e geçiriyor. Okunan metin 6 Haziran / 7 Haziran
   anlatısı içinde verir; kesin gün için ikinci kaynak gerekir.
3. **Keşmir (54, 56):** 1947-10-26 belge günüdür. Srinagar'da Hint askerî varlığı 27 Ekim hava köprüsüyle
   başlar (Whitehead, Warwick tezi). Cammu ve Leh'in günü belirlenemedi.
4. **1904 Fransız-Siyam (120, 121):** atlasta 1904 kırılması yok; Xaignabouri ile Champasak sağ yakasının bir
   kısmı 1904 sözleşmesiyle devredildi (onay 1904-12-09). Champasak noktası atlasta 1893'ten Fransız.

## Sınamada yanlış çıkan beş olay

- SSCB ardılları (3-14): atlas günü **ilan/yasa günü**. Fiilî gün hiçbir cumhuriyet için okunamadı.
- Keşmir: VERİ (yukarıda). Doğu Timor: VERİ.
- Suriye (92): önceki turda açıktı; LoC ülke etüdü 1920-07-25'te Fransızların Şam'ı aldığını yazar, **TASARIM**.

## Taslak maddeler: fiilî gün + ilan ayrı madde (uygulanmadı)

İlan maddeleri zaten var: `m-018831` (Kırgızistan 1991-08-31), `m-018835` (Tacikistan 1991-09-09),
`m-018838` (Azerbaycan 1991-10-18). Künyede ayrıca `m-031557`, `m-031607` (referandum, 12-29). SSCB sonu
için `m-018846` (Alma-Ata, 12-21). Taranan: `data/kronoloji*.js`, `olaylar*.js`, `devletler.js`; ayrı bir
"fiilî egemenlik" maddesi görülmedi.

Üç cumhuriyet için fiilî gün kaynaklanamadı. Taslak bu yüzden **ay düzeyindedir**; ayın kendisi de
cumhuriyetteki yerel fiilî denetimi değil, Sovyet devletinin sona ermesini tarihler.
Kaynak: US Office of the Historian, «The Collapse of the Soviet Union»
(https://history.state.gov/milestones/1989-1992/collapse-soviet-union): Aralık başında BDT kuruldu;
25 Aralık 1991'de Gorbaçov istifa etti ve Kremlin'deki Sovyet bayrağı indirildi.

| Taslak | t | Metin | ic_not |
|---|---|---|---|
| Tacikistan | 1991-12 (ay) | SSCB sona erdi; 9 Eylül'de ilan edilen Tacikistan bağımsızlığının üstünde Sovyet devleti kalmadı. | BEYANLI: ay düzeyi. Fiilî devrin günü bulunamadı; ilan ayrı maddede (m-018835). |
| Azerbaycan | 1991-12 (ay) | SSCB sona erdi; 18 Ekim Anayasa Aktı'yla ilan edilen bağımsızlığın üstünde Sovyet devleti kalmadı. | BEYANLI: ay düzeyi. Fiilî devrin günü bulunamadı; ilan ayrı maddede (m-018838). |
| Kırgızistan | 1991-12 (ay) | SSCB sona erdi; 31 Ağustos'ta ilan edilen Kırgızistan bağımsızlığının üstünde Sovyet devleti kalmadı. | BEYANLI: ay düzeyi. Fiilî devrin günü bulunamadı; ilan ayrı maddede (m-018831). |

Uygulanırsa: veri biçimi gün istediği için `1991-12-01` yazılıp "ay düzeyi" beyan edilmeli; `toprak`
işareti konmamalı (haritada kırılma yok). Üç ayrı madde yerine `m-018846`ya beyan eklemek de yeterli olabilir.

Ayrıca görülen: `m-018831` ve `m-018835`in `kaynak:` alanı LoC ülke etüdünü sayıyor; `m-018831`in `ic_not`u
LoC'nin 30 Ağustos yazdığını kaydediyor.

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

## Okunamayanlar

- Engel: `matsne.gov.ge` ("Access Denied"), `zakon.uchet.kz` (429), `archive.gov.ge` (403). Her birine tek istek.
- Bağlanılamadı: `adilet.zan.kz`, `asj.upd.edu.ph`.
- Bulunamayan sayfa (404): `avalon.law.yale.edu` (Kıbrıs), `ijaps.usm.my`, countrystudies.us (yemen/13, malaysia/7).
- Önceki turda engelli ya da yasaklı sitelere (TDV dahil) istek yapılmadı.
- Okunan sayfalarda bu turda yapay zekâya seslenen bir talimat görülmedi.
