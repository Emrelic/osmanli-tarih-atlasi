# HARİTA GERİYE — Dalga 9-12 (1886-1920) kapsama ölçümü (HAVVA, 15.12.2026)

Emir: MACAIR 15 ARALIK. Bu belge yalnız ölçümdür: kaynak okunmadı ve eksik olaylar yazılmadı. Yazım sonraki iştir.
Ölçüm betikle yapıldı, model kullanılmadı: `denetim/ARAC-D9-D12-KAPSAMA-1215.py` ve döküm betiği `denetim/ARAC-D9-D12-DOKUM-1215.js`.
Satır satır sonuç `denetim/HARITA-D9-D12-KAPSAMA-1215.tsv`dedir (217 satır).

## Girdi
- Olaylar: `denetim/HARITA-CSHAPES-OLAY-TUM-1215.json` (dal `origin/claude/harita-dalga0-mac-1215-823e4e`).
  - Toplam 409 olay; 1886-1920 arasında **217**: 138 sınır değişimi, 68 oluşum, 11 bitiş.
  - `madde_var`/`toprak_madde_var` (±30 gün kronoloji maddesi) bu dosyadan olduğu gibi alındı.
- Eşleme: `denetim/HARITA-CSHAPES-ESLEME-1215.tsv` (aynı dal, `arac/cshapes_eslesme.py` çıktısı, 710 kayıt).
- Atlas: `harita-geri-d6-d7-1215` @97805200c.
  - `data/devletler.js`: 2315 künye.
  - Bütün `data/d_sinirlar*.js` dosyaları: 17 dosya, 1552 hat. Bunlara D6-D7 ve Dalga 8 hatları dahildir; öteki makinelerin dallarındaki hatlar dahil değildir.

## Yöntem
Her olayın `gwcode`'u ve günü için şunlara bakıldı:
- **Künye:** eşleme kaydının künye idleri ve anahtarın kendisi. Sömürge künyelerinde `harita` metropol olduğu için tablonun künye sütunu boş kalıyordu; anahtar bu yüzden eklendi. Osmanlı (640) için çekirdek `osmanli` alındı (1922-11-01'e kadar, LAB `hat_1923_uc.js` ile aynı varsayım). Künye o gün canlıysa "var" sayıldı. Künye yalnız ±60 gün içinde canlıysa `kunye-gun-farki` yazıldı.
- **Hat kırılması:** künyelerden birini taraf alan bir hattın `f` ya da `t`'si olay gününe ±60 gün içinde mi. `hat_aktif`, o gün geçerli hat sayısıdır (bilgi için).
- **Eksik:** madde, künye ya da hat kırılmasından biri yoksa olay eksik sayıldı ve `kaynak_okumasi = gerekli` yazıldı.
- **Kaynak sınıfı (TAHMİN, bölge kuralı):**
  - **okunabilir-Chrome:** Osmanlı, Balkanlar, Orta Doğu, Kuzey Afrika ve İran. Bunların ilk başvurusu TDV'dir; TDV ve Iranica WebFetch/curl'e 403 veriyor ve yalnız Emre'nin Chrome'uyla okunabiliyor. DergiPark ve TTK açık.
  - **okunabilir-açık:** Hertslet *Map of Africa by Treaty* (archive.org), Aitchison *Treaties* (archive.org), antlaşma metinleri (Avalon, LoN Treaty Series, RIAA).
  - **belirsiz:** Okyanusya ve kuralı olmayan bölgeler.
  - Bu sınıf erişim tahminidir; kaynağın varlığı denenmedi.

## Sonuç (dilim başına)

| Dilim | Olay | Tam | Eksik | Hat kırılması yok | Künye yok | Madde yok | Kaynak: açık | Chrome | belirsiz |
|---|---|---|---|---|---|---|---|---|---|
| 1886-1895 | 46 | 5 | **41** | 41 | 18 (+1 gün farkı) | 5 | 37 | 1 | 3 |
| 1896-1905 | 50 | 12 | **38** | 36 | 13 | 3 | 28 | 3 | 7 |
| 1906-1913 | 46 | 15 | **31** | 31 | 9 | 0 | 23 | 5 | 3 |
| 1914-1920 | 75 | 34 | **41** | 41 | 15 | 0 | 22 | 18 | 1 |
| **Toplam** | **217** | **66** | **151** | **149** | **55 (+1)** | **8** | **110** | **27** | **14** |

Eksik birleşimleri:
- yalnız hat: 89
- künye + hat: 53
- madde + hat: 4
- madde + künye + hat: 2
- yalnız madde: 2
- künye gün farkı + hat: 1

Eksik olayların türü: 89 sınır değişimi, 55 oluşum, 7 bitiş.

## Gözlemler
- **Eksiğin ana kalemi hattır.** Kronoloji maddesi 209/217 olayda var. Haritada sınırı çizecek D/E/F hattı ise 1886-1913 arasında neredeyse hiç yok: 1886-1905'te 96 olayın 77'sinde hat kırılması yok.
- **Künye eksiklerinin çoğu eşleme boşluğudur.** 56 künye eksiğinin 43'ünde eşleme durumu BOS: atlasta o bölge için aktif anahtar yok. Örnekler Kenya, Fildişi, Gambiya, Zanzibar, Botsvana, Solomon, Laos, Benin ve Fransız Kongo'sudur. Kalanlar ELLE eşlemeli; künye var ama günü CShapes'ten 60 günden fazla sonra başlıyor:
  - Güney Rodezya (1889)
  - Fransız Batı Afrikası (1894 Gine; künye 1895-06-16)
  - Fransız Ekvator Afrikası (1900, 1906)
  - Güney Afrika Birliği (1910)
  - Danzig (1919)
  - Suriye-Lübnan ve Filistin mandaları (1920-04-26)
  - Irak (1920-12)
  - Osmanlı 1918-10-30 (eşleme `tbmm-turkiye`)
  - Kıbrıs 1914-11-05: eşleme YAKIN ve yanlış (Lübnan/İsrail/Suriye); `cshapes_eslesme.py` OVR tablosuna Kıbrıs gerekiyor.
- **Madde yok (8):**
  - Altın Kıyısı ve Alman Togo 1888-12-01
  - Alman Togo 1897-07-09
  - Zanzibar ve Botsvana 1890-07-01 (Heligoland-Zanzibar Antlaşması günü)
  - BAE (Trucial States) 1892-03-08 (Münhasır Antlaşma)
  - Şili ve Arjantin 1902-11-20 (VII. Edward hakem kararı)
- **En büyük eksik olaylar (fark km²):**
  - Kongo 1898-06-14 (1,89 milyon)
  - Çin 1913-01-01 (1,89 milyon)
  - Cezayir ve Fransız Batı Afrikası 1902-12-25 (1,79 milyon)
  - Kongo 1900-09-05
  - Rodezya ve Angola 1890-1891
  - Mısır 1899-01-19 (Sudan Kondominyumu)
  - Kenya 1891 ve 1894
  - İsveç 1905-08-26 (Norveç'in ayrılması)
  - Kamerun 1912-03-30
  - Mali 1919-03-01

## Ölçülemeyen / sınır
- Öteki dallardaki hatlar sayılmadı: EMRELIC D2-D5, UMIT, `claude/harita-dalga1-*`. Bunlar main'e inince ölçüm yeniden koşturulmalıdır (betik aynı).
- Olay dosyası yalnız CShapes ülkesini veriyor, komşuyu vermiyor. "Hat kırılması" bu yüzden ülkenin herhangi bir hattında aranıyor. Komşu çifte göre ölçüm, olay geometrisinin farkı (CShapes) ile yapılabilir; bu turda yapılmadı.
- Kaynak sınıfı tahmindir: kaynak okuması bu işin kapsamı dışında.
