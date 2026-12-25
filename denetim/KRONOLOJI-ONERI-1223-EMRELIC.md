# Üç yerleşim yaması kırılması için kronoloji maddesi ÖNERİSİ (EMRELİC, 23 Aralık 2026)

**Veriye yazılmadı.** `data/` değişmedi. Girdi: `origin/yerlesim-yama-emrelic-1223`
`denetim/YERLESIM-YAMA-1223-EMRELIC.md`. `denetle.py` koşturulmadı.

## Özet

| Kırılma (yamadaki) | Mevcut madde | Kaynakların dediği | Öneri |
|---|---|---|---|
| Seydişehir 1301 | yok | Hiçbir okunan kaynak 1301 demiyor; 1305 (tahmin aralığı 1302-1310) | yama `kur:1305-01-01`, yeni madde |
| Allakaket 1906 | yok | Misyon/köy inşası 1906-07; görgü tanığı kış sonu 1906-7 | yama `kur:1907-01-01`, yeni madde |
| Túcume 1000 | 1000 için yok; **1100 maddesi zaten var** | İnşa ~1100 (hakemli, 2022); "about 1000, probably" (ansiklopedi) | yama `kur:1100-01-01`, yeni madde gerekmez |

Arama: `data/` içinde `olaylar*`, `kronoloji*`, `yer_kron*` dosyalarında yer adları (Seydişehir,
Seyyid Harun, Allakaket, Alatna, Koyukon, Túcume) ve ilgili tarih pencereleri metin aramasıyla
tarandı. Bu bir ad/tarih taramasıdır, `denetle.py` ölçümü değildir.

## 1. Seydişehir

**Mevcut:** ada bağlı maddeler 1326-10-09 (`olaylar_ek20.js`), 1381-06-01 ve 1414-06-01. 1301 ya da
1305 ±30 günde Seydişehir maddesi bulunmadı.

**Yamadaki 1301 dayanaksız.** Okunan iki makale yalnız "14. yüzyıl başı" diyor, yıl vermiyor:
M. E. Şen, *SDÜ FEF Sosyal Bilimler Dergisi* 55 (2022), s.201 ve s.210
(https://dergipark.org.tr/tr/download/article-file/2333828); A. Değerli, *Türk-İslam Medeniyeti
Akademik Araştırmalar Dergisi* 18 (2014), s.133
(https://isamveri.org/pdfdrg/D02907/2014_18/2014_18_DEGERLIA.pdf). 1301 bu ifadeden türetilmiş.

**Yıl veren kaynaklar** (Konyapedia; iki madde, iki ayrı yazar, aynı platform, sayfa numarası yok):
- Ayşe Değerli, "Seydişehir", https://www.konyapedia.com/makale/2369/seydisehir : Seyyid Harun
  "1305 yılında" şehri bugünkü alanına kurmaya başladı.
- Şerafettin Yıldız, "Seyyit Harun Veli", https://www.konyapedia.com/makale/2439/seyyit-harun-veli :
  "1302-1310 yılları arasında kurulduğu tahmin edilmektedir."

**Beyan:** 1305'i açıkça veren okunmuş tek kaynak Değerli'nin ansiklopedi maddesidir; hakemli ikinci
kaynak bulunamadı. TDV `seyyid-harun` ve `seydisehir` maddeleri **okunamadı** (403). Arama motoru
özeti TDV'de 705/1305 geçtiğini söylüyor; bu okuma sayılmaz, elle doğrulanmalı. Kaynakların hepsi
dönüp 1554 tarihli menkıbeye (*Makâlât-ı Seyyid Harun*) dayanıyor.

**Öneri:**
- Tarih: `1305-01-01` (yalnız yıl; gün yok; [tek kaynak])
- Başlık: Seyyid Harun Seydişehir'i kurmaya başladı
- Metin: Menkıbeye göre Horasan'dan gelen Seyyid Harun, Eşrefoğulları topraklarında Küpe Dağı
  eteğinde bugünkü Seydişehir'in kuruluşuna başladı. Yıl yaklaşıktır; bir başka tahmin 1302-1310
  aralığını verir.
- Yamaya etkisi: `kur:`, `esrefogullari` `f:` ve `kd:` 1305-01-01; `kesinlik:"yil"`. 1301-1305 arası
  petek komşulara kalır. Yama 1301'de tutulacaksa `ic_not`a "yıl kaynakta yok" yazılmalı ve
  bu madde 1301'e taşınmamalı.

## 2. Allakaket

**Mevcut:** Allakaket, Alatna ya da Koyukon geçen kronoloji maddesi bulunmadı.

**Kaynaklar:**
- Hudson Stuck, *Ten Thousand Miles with a Dog Sled* (1914), kamu malı metin,
  https://www.gutenberg.org/cache/epub/22965/pg22965.txt. Misyonu kuran kişinin kendi anlatısı:
  1905-6 kış yolculuğunda (Ocak 1906 dolayı) Alatna ağzının karşısında misyon yeri işaretledi;
  "late in the winter of 1906-7" geri dönüp kütük kilise ile misyon evini yaptırdı. Gutenberg
  metninde sayfa numarası yok (dizinde "Allakaket, 190-195"; o sayfalar ayrıca doğrulanmadı).
- W. H. Arundale ve E. Jones, *Arctic* 42/2 (1989), s.151,
  https://pubs.aina.ucalgary.ca/arctic/Arctic42-2-148.pdf : "in 1906-07 Hudson Stuck founded the
  Episcopal Mission St. John's-in-the-Wilderness ... at Allakaket". Hakemli; ama Stuck 1914'ü ve
  Burke 1961'i kaynak gösteriyor, yani tam bağımsız değil. Kobuk İnyupiatların yıl boyu oturmaya
  "aynı sıralarda" başladığını da söylüyor.
- Karşı tarih: UAF Project Jukebox (hakemli değil),
  https://jukebox.uaf.edu/gatesportal7/community/allakaket-alatna : misyon "established there in 1906".

**Öneri:**
- Tarih: `1907-01-01` (yalnız yıl; gün yok). Kaynak "1906-07 kışının sonu" diyor; yapının 1907'nin
  başında kurulduğu bu ifadeden çıkar. 1906 yer işaretleme / söz verme yılıdır.
- Başlık: Allakaket'te St. John's misyonu kuruldu
- Metin: Hudson Stuck, Koyukuk ırmağında Alatna ağzının karşısında kilise ve misyon evi yaptırdı.
  Bugünkü Allakaket köyü bu misyonun çevresinde gelişti.
- Yamaya etkisi: `kur:"1907-01-01"`, `abd` dönemi `f:` 1907. 1906'da tutulacaksa dayanak Jukebox ve
  "1906-07" aralığının ilk yılıdır; `ic_not`ta bu çelişki beyan edilmeli.

**Yamanın gerekçesine uyarı:** Stuck, seçtiği yerin "mevcut yerli köyünün on mil yukarısında"
olduğunu yazıyor. Yani noktada köy yoktu, ama yaklaşık 16 km aşağıda Atabask (dene) köyü vardı.
Yamadaki "köy yoktu" ifadesi yalnız bu nokta için doğrudur; `kur:` ile 1906 öncesi peteğin inuit
komşuya kayması istenmeyen sonuç olabilir.

## 3. Túcume

**Mevcut:** 1000-01-01 için Túcume maddesi bulunmadı. 1100 maddesi var:
`kronoloji_sinir_dogu_500_1281.js` ("Geç Sicán evresi, Sicán başkenti Túcume yakınına taşınır",
`yer_id: Túcume`).

**Kaynaklar:**
- D. H. Sandweiss ve K. A. Maasch, *Geosciences* 12/6 (2022), no. 238, bölüm 2.1,
  https://www.mdpi.com/2076-3263/12/6/238 (hakemli): Batán Grande'de höyük yapımı sona ererken,
  MS 1100 dolayında "construction started at Túcume".
- Izumi Shimada, "Sicán", encyclopedia.com,
  https://encyclopedia.com/humanities/encyclopedias-almanacs-transcripts-and-maps/sican : yeni
  başkent Túcume yakınındaki El Purgatorio'da kuruldu; Geç Sicán 1100-1375.
- Karşı tarih: D. H. Sandweiss, "Túcume", encyclopedia.com,
  https://encyclopedia.com/humanities/encyclopedias-almanacs-transcripts-and-maps/tucume :
  "probably began about 1000". Aynı yazarın 2022 makalesi ~1100 veriyor.

**Öneri:** Yeni madde **gerekmez**. Yamada `kur:"1100-01-01"`, `kesinlik:"yaklasik"` (alanın kabul
ettiği değerler ayrıca denetlenmeli); 0500-1100 `__BOSLUK__` satırı tümüyle silinir, `sican`
1100'den başlar ve mevcut 1100 maddesi kırılmayı karşılar. `ic_not`a iki tarih de yazılmalı.

1000 korunacaksa (dayanak yalnız tek, "probably" kayıtlı ansiklopedi maddesi):
- Tarih: `1000-01-01` (yaklaşık; yalnız yıl; [tek kaynak])
- Başlık: Túcume'de yerleşim başladı (yaklaşık)
- Metin: Yakındaki Batán Grande'nin gerilemesinin ardından Túcume'nin 1000 dolayında doğduğu tahmin
  edilir. Daha yeni bir çalışma anıtsal inşanın 1100 dolayında başladığını belirtir.

## Okunamayanlar

- islamansiklopedisi.org.tr (iki madde): 403. Yeniden denenmedi.
- iris.unito.it (Lambayeque kitabı): 403. Yeniden denenmedi.
- journals.iai.spk-berlin.de (Trimborn, Túcume piramitleri): bağlantı zaman aşımı; okunmadı.
- Heyerdahl, Sandweiss, Narváez, *Pyramids of Túcume* (1995): metni görülmedi.
