# SINIR-DUNYA B — EMRELIC: Asya + Orta Doğu, yeni harita

Ölçüm: 23 Aralık 2026, EMRELİC, worktree `origin/main` e944cd257; gövde damgası `2026-12-23 10:59 · uret_petek 7e30df31 · bölge PENCERELİ`.
Girdi: `EMRELIC-olaylar.tsv` (137 olay, dal `sinir-dunya-emrelic-1223`), CShapes 2.0 (geometri depoya konmadı).
Satırlar: `EMRELIC-B.tsv` (137 olay + 2 "yerleşim eksiği" satırı). Betikler: `emrelic_b.py` (ölçüm), `emrelic_b_rapor.py` (hüküm + sınıf).

## Hüküm sayımı (137 olay)

| tür | UYUMLU | KISMİ | UYUMSUZ | ÖLÇÜLEMEDİ | toplam |
|---|---|---|---|---|---|
| bağımsızlık/oluşum | 11 | 5 | 33 | 3 | 52 |
| bitiş | 7 | 2 | 10 | 3 | 22 |
| sınır değişimi | 13 | 8 | 32 | 10 | 63 |
| **toplam** | **31** | **15** | **75** | **16** | **137** |

## Sınıf kırılımı (UYUMLU olmayanlar)

| sınıf | KISMİ | UYUMSUZ | ÖLÇÜLEMEDİ | toplam |
|---|---|---|---|---|
| TASARIM | 6 | 61 | 2 | 69 |
| VERİ | 9 | 13 | 3 | 25 |
| ARAÇ | 0 | 1 | 0 | 1 |
| BAYAT | 0 | 0 | 0 | 0 |
| sınıflanmadı (alan boyasız) | 0 | 0 | 11 | 11 |

- **UYUMSUZ sayısı harita hatası sayısı değildir.** 75'in 61'i TASARIM: atlas fiilî günü ya da ilan gününü gösteriyor, CShapes hukukî tanıma gününü; yahut himaye / sömürge / prenslik boyası olayın iki yanında aynı.
- TASARIM sınıfı elle verildi. "Atlasın günü fiilîdir" iddiası kaynak okunarak **sınanmadı**; atlas zincirine ve madde başlığına dayanır.
- BAYAT 0: koşu girdisinden sonra `data/yerlesimler*.js`e commit yok. Üç noktada boya veriden farklı, sebebi **ölçülemedi**: Luang Prabang (veri `fransiz-cinhindi` 1893-10-03, harita 1893-10-03 ve 1900-01-01'de `siyam-chakri`), Taba (1979-05-26'da İsrail; k=0 sınır noktası), Culfa (İran/Sovyet boyası).

## Ayrı işaretler

- **Hatsız ada** (değişen alanın en az %10'u, kesen `D_SINIRLAR` hattı olmayan adada): 25 satır (`hatsiz_ada`). Bu işaret tek başına hata değildir (Bahreyn, Tayvan 1895/1949 UYUMLU).
- **Petek taşması** (elle işaretlendi, tam tarama değil): 10 satır. Türkmenistan (önce günü Özbek petekleri), Bangladeş (Hindistan petekleri), Batı Şeria ve İsrail 1948 (İsrail / Mısır / Ürdün petekleri), Batı Şeria 1967, Kuveyt 1961 (Irak), Brunei 1888 (Sarawak).
- **Yerleşim eksiği:**
  - Azad Keşmir (gwcode 7708): CShapes alanında **0 nokta**.
  - Batı Yeni Gine (851): 11 nokta, 1955-01-01'de sahipli yalnız 4 (Jayapura, Manokwari, Merauke, Fakfak). Devir olaylarının alanında örneklerin %87'si boyasız.

## Yöntem

- Değişen alan: sınır değişiminde eski ve yeni CShapes geometrisinin simetrik farkı; oluşum / bitişte ülkenin alanı. Bölge dışı ülkelerde (Rusya vb.) yalnız Asya kutusu.
- Alan 0,05° içe çekildi, en çok yaklaşık 500 kara noktasıyla örneklendi. Her noktada CShapes sahibi (önce / sonra günü) ile atlas boyası karşılaştırıldı. 30 günden kısa CShapes kayıt boşlukları komşu kayıtla dolduruldu. Sahibi yoksa ölçüt: "öteki taraftaki devletle boyalı değil".
- `p_ikisi` = boyalı noktalarda iki günün birlikte doğru payı. ≥0,80 UYUMLU · ≥0,30 KISMİ · altı UYUMSUZ. Boyasız pay ≥0,75 ise ÖLÇÜLEMEDİ. Güney Arabistan Federasyonu'nun üç satırı künye olmadığı için elle ÖLÇÜLEMEDİ.
- `veri_p`: aynı ölçüt, alandaki yerleşimlerin `s:/v:/d:` zincirine uygulanmış hâli. `atlas_gun_farki`: zincirin CShapes sonucunu gösterdiği en yakın kırılma.
- İlk koşuda eşleme eksiği çıktı; sömürge / üst yapı anahtarları eklenip yeniden koşuldu (`emrelic_b.py` içindeki ek `EK.update`). Bu, ölçütü atlasın boya seçimine göre genişletir.
- **`isg:` katmanı okunmadı** (gövde yalnız egemenlik boyasıdır). İşgal taralı gösteriliyorsa (Ege adaları) bu ölçüm onu görmez.
- `olay_harita_uyum` sütunu (`arac-b-kasa-1223`, f21760fb2): yalnız TSV'de `madde_id`si olan ve `toprak:true` maddeler için; farklı bir soruyu ölçer (maddenin devlet gövdesi ±30 günde değişiyor mu). Dağılım satır bazında: 56 UYUMLU (7'si gün kaymalı), 3 UYUMSUZ, 1 ÖLÇÜLEMEDİ.
- `denetim/SINIR-MODERN-1223/olc.py` koşturulmadı (sabit günlerde hat ölçer; olay bazlı değil).

## Elle sınama (tohum 1223; 5 rastgele + 5 uyumsuz)

Her satırda değişen alandan bilinen şehirlerin boyası iki günde ayrıca sorgulandı. 10 satırın 10'unda nokta sorgusu TSV'deki boya dağılımıyla uyumlu.

| sıra | olay | hüküm | nokta sorgusu (önce → sonra) |
|---|---|---|---|
| 113 | Federe olmayan Malay, 1909-03-10 | UYUMSUZ TASARIM | Kota Bharu, Alor Setar: sultanlık → sultanlık |
| 132 | BAE, 1892-03-08 | UYUMSUZ TASARIM | Fuceyre: trucial → trucial; Dubai noktası boyasız |
| 124 | Pahang, 1896-06-30 | UYUMLU | Pekan: ingiliz-malaya → fed-malay |
| 51 | Tayvan, 1949-12-08 | UYUMLU | Taipei, Tainan: cin-cumhuriyeti |
| 81 | Suudi Arabistan, 1932-09-23 | UYUMSUZ TASARIM | Riyad, Cidde: suudi boyası iki günde |
| 57 | Batı Şeria, 1948-05-14 | UYUMSUZ VERİ | Nablus Ürdün; **Hebron İsrail** |
| 62 | Cammu-Keşmir, 1947-08-15 | UYUMSUZ TASARIM | Srinagar, Cammu: cammu-kesmir |
| 107 | Yunanistan, 1913-08-10 | UYUMSUZ TASARIM | Midilli, Sakız: Osmanlı iki günde |
| 35 | Malezya / Singapur, 1965-08-09 | UYUMSUZ VERİ | Singapur: singapur iki günde |
| 6 | Rusya/SSCB, 1991-12-21 | UYUMSUZ TASARIM | Almatı, Astana: kazakistan iki günde |

Sıra sütunu TSV'deki `sira`dır.
