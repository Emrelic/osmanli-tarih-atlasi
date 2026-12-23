# B2 güvenilir tur — EMRELİC (Asya + Orta Doğu, 137 olay), 23.12.2026

Toplayıcı: madde 34480, çift kimlik 0, kimliksiz 7. Ölçülen ağaç `origin/main@76df8b957`. `data/` değiştirilmedi.
Tablo: `B2-EMRELIC.tsv` (137/137 satır), üreten `b2_emrelic.py`. Şema: `B2-SEMA.md` (98de2afae).

## Sayım

| sınıf | satır |
|---|---|
| UYUMLU | 57 |
| NA-STATU | 26 |
| KISMI | 12 |
| UYUMSUZ | 42 |

- Alt sınıf: VERI 49 · VERI(kunye) 1 · TASARIM 4.
- F8 günü: 85 satırda okunmuş kaynaklı gün · 23 TEYITSIZ · 29 satırda de jure devir günü yok (`-`).
- Güven: `cift` 1 · `tek` 103 · `teyitsiz` 33. **Neredeyse bütün günler tek kaynaklıdır.**
- `yama_durumu`: kural-bekliyor 16 · yok 121. Bu turda yama dalı açılmadı.
- `olay_id`: 19 satırda `YOK`. Eşleme elle yapıldı.

Öncelik kümeleri: 16 KARAR GEREK → 13 UYUMLU, 2 UYUMSUZ (101, 102), 1 NA-STATU; 4 satırda gün TEYITSIZ.
19 VERİ → 19'u da UYUMSUZ; 17'sinde de jure gün bulundu. 22 TEYİTSİZ → 9'unda gün bulundu.

`sinif` atlasın F8'e uyumudur, CShapes'e uyumu değil. `otomatik_oneri` sütunu B turunun CShapes ölçümüdür
(karar değil). UYUMLU satırların bir kısmında gün TEYITSIZ'dir (ör. 5, 44-46, 72, 76, 95): sınıf atlasın
kurala biçimce uyduğunu söyler, günü doğrulanmış saymaz.

## Kapıya / Emre'ye kalan kurallar

1. **Bangladeş (22-23):** ilan günü kuralı uygulandı → 26.03.1971 (atlas 16.12). Teyit gerek.
2. **Azerbaycan (4):** 30.08.1991 bildirisi mi, 18.10.1991 Anayasa Aktı mı "ilan"? Aktı alındı (atlasla aynı).
3. **Antlaşmasız ilhak / fetih:** Doğu Timor 1976 (19), Güney Sahalin (73-74), Lahsa 1913 (102), Buhara 1920 (88),
   Ürdün'ün 1950 ilhakı (57), Gazze idaresi (58).
4. **Brest-Litovsk md. IV (98-99):** açık devir cümlesi yok; 03.03.1918 `d:` günü sayılacak mı?
5. **Lozan'a dek Osmanlı (89-94, 96-97):** F8 uygulanınca Levant, Irak, Yemen `d:` 24.07.1923'e uzar,
   işgal `isg:` olur. Geniş veri değişikliğidir.
6. **İngiliz-Siyam 1909 (113-115):** antlaşma devri "onaydan sonra 30 gün içinde" der; imza günü 10.03 alındı.
7. **Zayıf kaynaklar:** Kırgız ve Türkmen günleri Archontology'den (gazete künyeli başvuru sitesi),
   Kazakistan metni üçüncü taraf hukuk veritabanından. Akademik sayılıp sayılmayacağı kapıda.

## B turundan düzeltilen eşlemeler

- `m-018486` (Çin-Sovyet antlaşması, Moğolistan) Tayvan / Güney Sahalin 1945'e, `m-018491` (Şumşu çıkarması)
  Güney Sahalin'e bağlanmıştı. Doğruları `m-018502` ve `m-018495`.
- Kazakistan 1991 için `m-018846` (Alma-Ata) yerine `m-018844` (16.12 bağımsızlık).

## Emre'den metin bekliyor

Engel veren siteye ikinci istek atılmadı.

| Kaynak | Sonuç | Aranan olgu |
|---|---|---|
| static.un.org (DOALOS, Cidde Antlaşması PDF) | 403 | yalnız ikinci kaynak (gün State Dept'ten okundu) |
| core.ac.uk/download/7433988.pdf (Sinha, Simla) | 403 | 03.07.1914 imzası ve hattın hukuki durumu (103-104) |
| lawsociety.ly (1925 Mısır-İtalya anlaşması) | 403 | 06.12.1925 metni, Cağbûb (82) |
| qdl.qa (Aitchison, Durand) | 403 | 12.11.1893 metni (127-128) |

Önceki turdan süren liste: `EMRELIC-kaynak-arama.md` §5 (dal `sinir-dunya-kaynak-emrelic-1223`).

**Okunmadı (engel değil: bağlantı yok / 404 / 500 / boş sayfa):** president.gov.tw (Tayvan 25.10.1945),
hrlibrary.umn.edu, eresources.nlb.gov.sg, api.parliament.uk/uk-treaties (Durand), Hansard 1899 Sudan,
legislation.gov.uk Burma Act, china.usc.edu, history.state.gov/countries/korea-north, e-ir.info (abonelik
ekranı), tahmin edilen UNTS adresleri (Kuveyt, Bahreyn, Endonezya 1949).

**Gün TEYITSIZ kalan başlıca konular:** Ermenistan 23.09.1991 · Güney Arabistan Federasyonu 04.04.1962 ·
Cenevre 1954'ün egemenlik günü · Tayvan 25.10.1945 · Kuzey Kore 09.09.1948 · Burma 1937 · Harezm 1920 ·
Buhara 1920 · Lahsa 1913 · Tibet 13.02.1913 · Simla · Durand · Cağbûb.

## KASA-B Orta Asya boyasız yüzdeleri (koordinatör isteği)

KASA-B'deki Orta Asya boyasız yüzdeleri (KZ %26, UZ/KG/TJ %18-53) **doğrulanamadı**. A ölçümü 1991:
KZ 2,6 · UZ 3,2 · KG 27,6 · TJ 5,8. A+dolgu 1992: KZ 1,2 · UZ 3,4 · KG 23,7 · TJ 6,6 · TM 0.
Fark dolgu katmanı olabilir (sebep belirlenemedi). Ayrıntı: `denetim/ORTA-ASYA-DELIK-1223-EMRELIC.md`,
dal `orta-asya-olcum-emrelic-1223`. B turunun bu satırlardaki `boyasiz` sütunu da aynı kayıtla okunmalı.

## Yapılmayanlar

- Çapraz denetim (KASA satırlarının %10'u) bu görevde istenmedi, yapılmadı.
- B'nin iki "yerleşim eksiği" satırı (Azad Keşmir, Batı Yeni Gine) 137'nin dışındadır; eksik sürüyor.
- `denetle` / koşu / paketle çalıştırılmadı; `main`e push yok.

## Lozan kuralı ile yeniden sınıflama (23.12, Emre kararı)

Kural: Levant, Irak, Yemen, Arap yarımadası Lozan'a dek Osmanlı de jure; İngiliz/Fransız/Arap yönetimi `isg:`; `d:` = 24.07.1923
(yürürlük 06.08.1924 `ic_not`); manda devletleri Lozan'dan; Hicaz, Necid, Asir, Yemen İmamlığı kendi ilan günleriyle.
Yukarıdaki "Sayım" ve 5. madde bu bölümden önceki hâldir.

| ölçü | eski | yeni |
|---|---|---|
| UYUMLU / NA-STATU / KISMI / UYUMSUZ | 57 / 26 / 12 / 42 | 57 / 26 / 12 / 42 |
| F8 günü kaynaklı / TEYITSIZ / yok | 85 / 23 / 29 | 83 / 25 / 29 |
| `kural-bekliyor` / `yok` | 16 / 121 | 13 / 124 |
| güven `cift` / `tek` / `teyitsiz` | 1 / 103 / 33 | 1 / 101 / 35 |

- Sınıf değişmedi: 42 UYUMSUZ'un 9'u kurala giriyor (89-94, 96, 97, 102), `data/` aynı olduğu için UYUMSUZ kalır; öteki 33'ü kuraldan etkilenmez.
- 89-94: önceki turun F8 günü (24.07.1923) kuralla kesinleşti.
- 96-97 (Yemen): F8 günü 24.07.1923 -> TEYITSIZ (İmamlık ilanı okunmadı; bulunamazsa Lozan).
- 102 (Lahsa): 1913 Suud girişi `isg:` olur; devir günü Necid ilanı (TEYITSIZ).
- Açık kapsam: 100 (Katar 1916) sınıfı değiştirilmedi; atlas Osmanlı tâbiliğini 1913'te bitiriyor.
- Veri etkisi: `LOZAN-ETKI.md`.

## 2. tur: kalan satırların kapatılması (23.12)

Bu bölüm yukarıdaki sayımların, "Kapıya kalan kurallar" 1-4 ve 7'nin yerine geçer. `data/` değişmedi;
`atlas_d_gunu` yine `76df8b957` ölçümüdür (`origin/main` ilerledi, yeniden ölçülmedi).

| ölçü | önce | sonra |
|---|---|---|
| UYUMLU / NA-STATU / KISMI / UYUMSUZ | 57 / 26 / 12 / 42 | 57 / 26 / 12 / 42 |
| F8 günü kaynaklı / TEYITSIZ / yok | 83 / 25 / 29 | 92 / 16 / 29 |
| güven `cift` / `tek` / `teyitsiz` | 1 / 101 / 35 | 10 / 101 / 26 |
| `kural-bekliyor` / dalda yama / `yok` | 13 / 0 / 124 | 7 / 11 / 119 |

Yeni kurallarla kapananlar:
- Doğu Timor `d:` 17.07.1976; Bangladeş 26.03.1971; Ürdün'ün Batı Şeria'yı katması 24.04.1950.
- Güney Sahalin `d:` 02.02.1946; Kars-Ardahan-Batum `d:` 15.08.1918 (Brest md. IV devir yazmıyor, §151).
- Tibet 13.02.1913; Buhara Halk Cum. 08.10.1920; Cağbûb 06.12.1925; Kuzey Kore 09.09.1948; Ermenistan 23.09.1991.
- Aradaki fiilî denetim hepsinde `isg:`.

Zayıf kaynaklar (Kazakistan, Kırgızistan, Türkmenistan): üçü de akademik kaynakla teyit edildi, günler
değişmedi. Kırgızistan'da LoC Country Study 30.08 der; iki akademik kaynak 31.08 verir.

Dalda yaması olanlar: 89-94 `lozan-parca1-emrelic-1223@a3aca4d9c`; 17, 18, 31, 34, 35
`sinir-dunya-veri-emrelic-1223@68d76007f`. İkisi de `main`de değil.

Aynı §151 kuralının 137 satır dışındaki sonucu: Golan (14.12.1981) ve Doğu Kudüs katma sayılırsa `d:`
alır. Daha önceki kaynak notu Golan'da `d:` değişmez diyordu; bu turda satır ya da veri değiştirilmedi.

### Kapanmayanlar
1. **Yemen İmamlığı (96, 97) ve Necid/Lahsa (102):** ayrı ilan günü istisnası mı, hepsi Lozan mı? İlan metni okunmadı.
2. **Gazze 1948-67, Batı Şeria 1948-50 (58, 57):** manda bitince `isg:` altındaki `s:` kimliği için kural yok.
3. **İngiliz-Siyam 1909 (113-115):** md. 1 devreder, md. 2 devri onaydan sonraki 30 güne bırakır; 10.03 mü, uygulama günü mü?
4. **Gün kaynağı eksik:** Tayvan 25.10.1945, Harezm 26.04.1920, Cenevre 1954, Burma 1937, Simla, Durand.
5. **Güney Arabistan Federasyonu (40):** künye ve boya yok (`renkler.py` motor tuzu; koşu planıyla).

### Bu turda engel veren siteler (ikinci istek yok)
`marines.mil` 403 · `digitalcommons.law.utulsa.edu` 403 · `media.neliti.com` 403 · `inlibrary.uz` 403 ·
`prlib.ru` ve `muse.jhu.edu` tarayıcı doğrulaması. Okunmadı (bağlantı): `adilet.zan.kz`, `english.president.gov.tw`.

