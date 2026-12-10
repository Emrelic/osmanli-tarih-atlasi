# Roma programı R5b — R5 açık işleri (10 Aralık 2026)

Taban: `origin/main`. Dayandığı rapor: `denetim/ROMA-R5-1208.md` (`origin/roma-R5-kaynak-1208`).
Web isteği: 23. denetle / paketle / odak_olc / surum_damgala / push_kapisi koşmadı.
`data/devletler.js`: 7 maddede `kaynak:` değişti, `ic_not` eklendi. Tarih ve madde metni (`b`) değişmedi.
node+vm: künye 2315 → 2315, madde 13443 → 13443.

PDF'ler `pypdf` ile metne çevrildi. Treccani ve Persée sayfaları WebFetch (küçük model) aracılığıyla okundu:
oradaki alıntılar aracın aktardığı cümlelerdir, ham sayfadan ayrıca doğrulanmadı.

## 1. Vikipedi dayanakları

Kaynak kısaltmaları:
- **Sarıyıldız 2022:** Karadeniz İncelemeleri Dergisi 32, s.459-474 · https://dergipark.org.tr/tr/download/article-file/2374207
- **Bryer 2014:** «Rumlar ve Türkmenler: Karadeniz İstisnası», çev. Dinçel-Keçiş, KİD 16 · https://dergipark.org.tr/download/article-file/106446
- **Trebisonda:** Enciclopedia Italiana · https://www.treccani.it/enciclopedia/trebisonda_(Enciclopedia-Italiana)/
- **Ayönü 2015:** Cihannüma 1/1, s.9-25 · https://dergipark.org.tr/tr/download/article-file/265547
- **Federiciana:** «Teodoro I Angelo Duca Comneno» · https://www.treccani.it/enciclopedia/teodoro-i-angelo-duca-comneno_(Federiciana)/

| Madde | Okunan, birebir alıntı | Karar | Teyitsiz kalan |
|---|---|---|---|
| m-023231 (1243) | Sarıyıldız s.463: «Komnenosların da Moğol hâkimiyetini kabul ettiği 1243 yılında» | Vikipedi yerine yazıldı | — |
| m-023529 (1282) | Bryer s.179: «Trabzon İmparatorlarının kendilerini yasal Roma imparatoru gibi lanse etmeleri 1282’ye kadar diplomatik bir sorun olarak kalmıştır» | Vikipedi yerine yazıldı; Nicol korundu | «antlaşma» nitelemesi; Nicol okunmadı |
| m-023631 (1297) | Trebisonda: «Egli conchiuse accordi commerciali coi Genovesi e coi Veneziani.» · «Avendo poi i Genovesi preteso di sottrarre le loro merci a ogni visita e imposta, egli venne con loro in guerra» | Vikipedi yerine yazıldı | kale ile deniz arasındaki sur |
| m-023943 (1349) | Trebisonda: «Il suo regno, durato dal 1349 al 1390, fu l'ultimo periodo di tregua nelle lotte interne» · Bryer s.194: «Büyük Komnenos III. Alexios (1349-90)» | Vikipedi yerine yazıldı | Michael'in tahttan çekilmesi; iç savaşın 1340'ta başlaması |
| m-023111 (1224) | Ayönü s.19: «1224 yılında Latinlerin elinden Selanik’i aldı» · Federiciana: «Nel 1224 s'impadronì del Regno crociato di Tessalonica» | Vikipedi yerine yazıldı | **Poimanenon yenilgisi** (Ayönü'de yalnız 1204 sonundaki Poimanenon savaşı var, o başka olay) |
| m-023132 (1228) | Ayönü s.20: «1228 yılında Robert de Courtenay geride bir erkek evlat bırakmadan ölünce» · «Bu göreve layık görülen kişi Kudüs’ün eski kralı Jean de Brienne oldu» | Vikipedi yerine yazıldı | Bulgaristan'la ateşkes |
| m-023179 (1235) | Ayönü s.20: «Aynı yıl, II. Ivan Asen ve III. Ioannes Vatatzes’in orduları İstanbul’u denizden ve karadan kuşattılar» | Vikipedi yerine yazıldı | Anadolu'daki son Latin topraklarının İznik'e geçişi |

Teyitsiz cümleler `b` metninde duruyor ve `ic_not`ta beyan edildi. Metinden çıkarılıp çıkarılmayacağı ayrı karardır.

## 2. m-023918 (1346, Yûsuf Bey) — DEĞİŞMEDİ

- TDV «Trabzon» https://islamansiklopedisi.org.tr/trabzon : **denendi, okunamadı (403)**. Başka yolla denenmedi.
  Cümlenin TDV ile ters olup olmadığı bu turda **ölçülemedi**; R5'in şüphesi açık duruyor.
- Yaşar Yücel, «Fatih'in Trabzon'u Fethi Öncesinde Osmanlı-Trabzon-Akkoyunlu İlişkileri», Belleten XLIX
  (https://belleten.gov.tr/tam-metin-pdf/1862/tur), s.289: 1341, 1343 ve 1348 akınlarını sayar; taranan metinde
  1346 olayı ve bu olaya bağlı bir Yûsuf Bey bulunmadı (metin katmanı bozuk, tarama kesin değildir).
  s.290'da Tahrânî'den aktarılan «imparatorun kızı … Despina'yı esir aldığını» anlatısı Kutlu Bey'e ve
  1352 evliliği bağlamına aittir.
- Aynı dosyadaki Bryer eki (Panaretos'tan Türklerle ilgili kayıtlar) 1343'ten 1347'ye geçer; 1346 kaydı yoktur.
- Not: maddenin «Despina'yı esir aldı» cümlesi 1352 anlatısıyla karışmış olabilir. Bu bir tahmindir, kanıt değildir.

## 3. Açık sorular

### 3a. I. Geoffroi'nın ölümü — TEYİTSİZ
- Florence Sampsonis, REB 69 (2011), s.81-109 · https://www.persee.fr/doc/rebyz_0766-5598_2011_num_69_1_4929 :
  «Geoffroy Ier dans un premier temps (1209-1228/ 1231).» Bu saltanat aralığıdır; ölüm günü ya da dipnot aktarılmadı.
- 1218: R5 raporuna göre Miller ve EI. Bu turda **okunmadı**. Longnon ve Bon **okunmadı**.
- `data/devletler.js`te "Geoffroi" adı geçmiyor; veri değişmedi.

### 3b. Selânik'in Epir'ce alınışı — 1224 için bağımsız kaynak BULUNDU
- Ayönü s.19 ve Federiciana (yukarıdaki alıntılar). R5'e göre Osswald da 1224 verir (bu turda okunmadı).
- TDV «Selânik» 1225: atlasın kendi beyanından; bu turda okunmadı.
- Hakem kuralına göre yıl 1224 olur. **Uygulanmadı:** `selanik-kralligi` t, `selanik-imparatorlugu` f,
  m-023116, m-023114 ve Selânik yerleşim kırılması birlikte taşınmalı (yerlesimler*.js bu işin dışında;
  yalnız künyeyi taşımak Değişmez 2'yi bozabilir). KASA'ya / veri turuna öneri.
- m-023111 zaten 1224 tarihli: atlas bugün kendi içinde 1224 / 1225 ikiliği taşıyor.

### 3c. Edirne 1205 — 14 Nisan kalır
- Enciclopedia Treccani «Baldovino I» · https://www.treccani.it/enciclopedia/baldovino-i-imperatore-latino-di-costantinopoli/ :
  «fu sconfitto e catturato dallo zar dei Bulgari Kalojan (14 aprile 1205)».
- Ayönü s.17: «15 Nisan 1205 tarihinde Edirne yakınında vuku bulan savaşta».
- m-022996 (14 Nisan) Oxford Dictionary of Byzantium «Kalojan» alıntısı taşıyor (bu turda yeniden okunmadı).
- DBI «Agnese del Monferrato» 14 Nisan: yalnız arama özetinde görüldü, sayılmadı. TDV okunmadı.
- Veri değişmedi.

## CELISKI-DEFTERI.md için öneri satırları (deftere yazılmadı)

| No | Tarih | Oturum | Konu | Kaynaklar | Çelişen iddialar | Hakemli araştırma durumu | Karar |
|---|---|---|---|---|---|---|---|
| Ç? | 10.12 | Roma R5b | Selânik'in Epir'ce alınışı | TDV «Selânik» (atlas beyanı); Ayönü, Cihannüma 1/1 (2015) s.19; Treccani Federiciana «Teodoro I Angelo» | 1225 ↔ 1224 | HAKEM SONUCU VAR (iki akademik kaynak 1224) | 1224; veriye uygulanmadı, künye + madde + yerleşim kırılması birlikte taşınacak |
| Ç? | 10.12 | Roma R5b | Edirne (Adrianopolis) muharebesi 1205 | Treccani «Baldovino I»; ODB «Kalojan»; Ayönü s.17 | 14.04 ↔ 15.04 | HAKEM SONUCU VAR (14.04: iki akademik başvuru eseri) | 14 Nisan kalır |
| Ç? | 10.12 | Roma R5b | I. Geoffroi de Villehardouin'in ölümü | Sampsonis, REB 69 (2011); Miller, EI (R5 aktarımı, okunmadı) | 1228/1231 ↔ 1218 | TEYİTSİZ KALDI (Longnon, Bon okunmadı) | Bekliyor |

## Okunamayan / okunmayan (borç)

- TDV «Trabzon»: 403.
- DergiPark `article-file/114053`: 429.
- Treccani «giovanni-iii-duca-vatatze (Federiciana)»: sayfa içeriği gelmedi.
- Poimanenon 1224 için akademik kaynak: arandı, bulunamadı.
- Okunmadı: Longnon, Bon, Setton, Van Tricht, Nicol, TDV «Selânik».
