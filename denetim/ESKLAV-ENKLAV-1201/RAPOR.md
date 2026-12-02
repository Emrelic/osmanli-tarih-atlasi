# Eksklav / enklav / boşluk taraması — RAPOR (1 Aralık 2026)

İstek (Emre): listedeki devletlerin haritalarında ana bütünden kopuk parçalar (eksklav/enklav), boşluklar ve
bunları ayıran koridorlar gerçekten var mıymış?

## ÖNCE DÜRÜST ÖZET

- **Ölçüm (makine) tamam ve sağlam:** hangi devletin hangi gövdesinde kopuk parça/delik var, ne kadar büyük,
  arası kara mı deniz mi, arayı o gün kim tutuyor — atlasın kendi verisinden ölçüldü.
- **Kaynakla doğrulama YETERSİZ:** 540 kuyruk kaydının hiçbiri akademik kaynakla (TDV/İSAM/DergiPark/monografi)
  tam okunarak doğrulanmadı. Dört alt ajan genel tarih bilgisiyle ön hüküm yazdı. Bu yüzden tabloda etiketler
  `ön-gerçek`, `ön-kismen`, `ön-atlas hatasi` diye "ön" önekli; `GERÇEK`/`ATLAS HATASI` (kesin) etiketi
  **henüz hiçbir kayda verilmedi.** `KISMEN` (28) = Sibirya/Fort Ross/Bahreyn için yalnız arama özeti okundu.
- Bu yüzden "ön-atlas hatası" listesi **düzeltme emri değildir**; veri dosyalarına hiçbir şey UYGULANMADI.

## Yöntem (tekrar edilebilir, hepsi `arac/esklav_*.py`)

1. `esklav_tara.py` — devlet dönem gövdesini (petek poligonları) ~500 m tamponla birleştirir, bağlı parçaları sayar,
   iç delikleri bulur; parça↔ana gövde hattını `veri-kaynak/motor_kara.geojson` ile kara/deniz örnekler.
   Kapsam: `devletler_harita.js` 11.173 dönem gövdesi + Osmanlı 737 dönem (`donemler.js` `o`).
2. `esklav_ozet.py` + `esklav_sinif.py` — aynı yere ait kayıtları olgu kümesine toplar (2° içi), 20 km'den dar
   su geçitlerini (Boğaz) atar, alanı <100 km² olanı "leke" sayar.
3. `esklav_sahip.py` — parçayı ana gövdeden ayıran hattın / deliğin o günkü sahibini bulur (tüm devlet gövdeleri).
4. `esklav_hukum.py` — makine ön hükmü: DENIZ-AYRIK, KARA-AYIRAN (başka devlet ayırıyor), KARA-BOSLUK (arası
   karada ve sahipsiz — şüpheli), DELIK-ENKLAV (içinde başka devlet), DELIK-GOL (sahipsiz ve kara maskesinde yok),
   DELIK-BOSLUK (sahipsiz ve karada — şüpheli).
5. `esklav_bol.py` → 4 grup kuyruk (540 kayıt: şüphelilerin hepsi + devlet başına en büyük 4 deniz/ayıran) →
   `esklav_tablo.py` → `TABLO.md`, `sayim.md`.

## Sayılar (tüm devletler, kümeler)

6.217 olgu kümesi: 1.490 deniz-eksklav, 1.461 kara-eksklav, 2.235 leke (<100 km², tek-iki petek), 1.031 delik.
Sahip sorgusu sonrası (leke hariç): DENIZ-AYRIK 1.432 · KARA-AYIRAN 599 · KARA-BOSLUK 855 ·
DELIK-GOL 749 · DELIK-ENKLAV 139 · DELIK-BOSLUK 114.

**Boşluklarla ilgili cevap:** iç deliklerin çoğu (749/1.002) sahipsiz ve kara maskesinde olmayan yerler = göl/iç
deniz (ör. İran 45,4°D 37,7°K = Urmiye Gölü, Sevan, Nil deltası gölleri) ve doğaldır. Asıl şüpheli olanlar kara
üstündeki 114 delik ve **855 "kara-boşluk" (iki parça arası karada ve sahipsiz)**: bunlar ya gerçek bir koridorun
atlasta eksik olması ya da eksik yerleşim/petek emilimidir. "Koridor gerçekten ayırıyor mu" sorusunun makine
cevabı: 599 kopuk parçada koridoru gerçekten başka bir devlet dolduruyor (KARA-AYIRAN); 855'inde koridor
boş — o 855'in kaynakla bakılması şart.

## Devlet bazında sonuç (kuyruk, 540 kayıt)

Bkz. `sayim.md`. Toplam: ön-gerçek 136 · ön-kısmen 145 · ön-atlas hatası 115 · kısmen (kaynaklı özet) 28 ·
doğrulanamadı 116 · **kesin gerçek 0 · kesin atlas hatası 0.**
Kuyruğa girmeyen kümeler (ör. büyük devletlerin yüzlerce denizaşırı parçası): **denenmedi**, borç.

## Post-it #203 / #204 (1453-05-29)

- **#204 (Taşoz ve Amasra, neden renkleri farklı):** Atlas verisinde Taşoz `ceneviz` kaydıyla 1281→1455,
  Amasra "Cenova Cumhuriyeti" 1281→1459-06-20 yazıyor. Yerel üretilmiş dosyada Taşoz gövdesi ceneviz
  (1380–1455) içinde duruyor, yayındaki haritada ise Taşoz bölgesi boyasız göründü → yayındaki (eski) dolgu ile
  yerel veri uyuşmuyor; boyasızlık dolgu/yayın sürümü kaynaklı olabilir (doğrulanmadı). Tarihsel: Taşoz'u
  1455'e kadar Cenova Cumhuriyeti değil Cenovalı Gattilusi ailesi (Bizans'a bağlı) elinde tutuyordu (arama özeti;
  tam kaynak Wright, *The Gattilusio Lordships*, Brill 2014 — OKUNMADI). Amasra'nın Osmanlı'ya geçişi kaynaklarda
  1458/59 (İnalcık, H 863) ile 1460 sonbaharı (Babinger) arasında değişiyor; atlasın 1459-06-20 günü kesin
  doğrulanamadı. Hüküm: ikisi de KISMEN/ön.
- **#203 (Saraybosna çevresi "esklav"):** Atlas Visoko'yu Osmanlı 1448→; Osmanlı Bosna parçası (4.791 km²,
  ana gövdeye ~755 km) 1448–1458. TDV `Îsâ Bey` maddesi bulundu ama tam metni okunamadı; kaynaklar Vrhbosna'nın
  Osmanlı eline geçişini 1429/1451 diye farklı veriyor, Isa Bey'in sancakbeyliği 1463–70. 1453 için hüküm:
  DOĞRULANAMADI (aday atlas hatası: tek Visoko noktasından büyütülmüş petek emilimi).

## Düzeltme adayları (UYGULANMADI — Emre'ye gösterilecek)

Kaynakla desteklenen tek somut aday: **Fort Ross (Rus-Amerika, G3-030):** 1812 kuruluş, 1841'de Sutter'a satıldı
(arama özeti Britannica/NPS; tam kaynak okunmadı); atlas parçayı 1867'ye uzatıyor → 1841–1867 fazla. Dosya/satır
henüz bulunmadı (BORÇ). Ön hüküm gruplarının tam listesi `TABLO.md` "ön-atlas hatasi" satırlarında (115).

## BORÇ

**Bulunamadı:** TDV Bahreyn maddesi (arama sonucu çıkmadı); Yemen için TDV maddesi (G1-063); Nerçinsk 1689 için
akademik kaynak.
**Okunamadı / yalnız özet okundu:** TDV `Îsâ Bey` tam metni; Britannica/NPS (Fort Ross); Britannica Yakutsk;
DergiPark 2627458 ve 112793 (Bahreyn) yalnız özet; Eyice (Amasra, DergiPark 2163936/3102478) özet.
**Denenmedi (kaynak turu yapılmadı):** TDV/İSAM/TTK/DergiPark/YÖK taraması 540 kaydın tamamında; kuyruk dışı
~5.700 küme; Osmanlı tâbi gövdeleri (`v`) ve dolgu katmanı sorgusu; leke kümeleri (2.235); çok-tarihli
(zaman içinde değişen) hat sahipliği — her küme tek günde (`gun`) sorgulandı.
**Karar bekleyen (Emre):** kaynak turunun nasıl yapılacağı (aşağıdaki öneri); GitHub'a gönderme; düzeltme uygulaması.

## KAYNAK TURU (1 Aralık 2026, 272 şüpheli kayıt: 229 KARA-BOSLUK + 43 DELIK-BOSLUK)

Tablo: `TABLO2.md` (kayıt başına hüküm, kalite, kaynak), ham: `nihai2.json`, `sonuc2_S*.json` (1. tur), `sonuc3_R*.json` (2. tur).

**Süreç dürüstlüğü:** 1. turda 8 ajan WebFetch/WebSearch'i neredeyse hiç kullanmadı (brif okuma zorunlu kılmıyordu): 272 kaydın
4'ü okundu. Web araçları çalışıyor (TDV arama sayfası HTTP 200); sebep prompt. 2. turda (okuma zorunlu, 12 ajan, 268 kayıt)
oran düştü ama yetmedi. Ajanların kendi "okundu" etiketi güvenilmedi: kaynak TDV/akademik ise **güçlü**, yalnız
Vikipedi/EB1911/ansiklopedi ise **zayıf**, özet/genel bilgi/denenmedi ise **okunmadı** sayıldı.

**3. tur (küçük gruplar, sıkı kural: 139 kayıt, 14 ajan, deniz aşırı 47 kayıt hariç; `AJAN-BRIFI-4.md`, `sonuc4_T*.json`) sonrası güncel sayım:**

| kalite | kayıt | GERÇEK | KISMEN | ATLAS HATASI | DOĞRULANAMADI |
|---|---|---|---|---|---|
| güçlü | 70 | 12 | 33 | 25 | 0 |
| zayıf | 56 | 10 | 23 | 23 | 0 |
| okunmadı | 146 (47 deniz aşırı + 99) | 42 | 44 | 39 | 21 |

**SON DURUM (4. tur: kalan 99 kara kaydı PDF çeviriciyle `pdf2txt` + 47 deniz aşırı kayıt; `AJAN-BRIFI-5/6.md`, `sonuc5_U*`, `sonuc6_V*`):**

| kalite | kayıt | GERÇEK | KISMEN | ATLAS HATASI | DOĞRULANAMADI |
|---|---|---|---|---|---|
| güçlü | 119 | 15 | 58 | 46 | 0 |
| zayıf | 80 | 16 | 32 | 32 | 0 |
| okunmadı | 73 (28 deniz aşırı + 45 kara) | 5 | 33 | 21 | 14 |

Güçlü 119 kaydın 104'ü KISMEN/ATLAS HATASI: `DUZELTME-ONERILERI.md` (UYGULANMADI). Çift teyit yalnız birkaç kayıtta var (Madagaskar/Fort-Dauphin, Orissa 1738, Pannonia 429, Ningguta 1658, Sind, Taşoz, Amasra, Saraybosna).
PDF çevirici: macOS PDFKit (`swift` ile derlenmiş `pdf2txt`, scratchpad'de); WebFetch'in okuyamadığı akademik PDF'ler bununla okundu. Taranmış (görüntü) PDF'ler yine boş çıkıyor.

(Ajanlar kendi "okundu" sayılarını şişirdi; güçlü/zayıf ayrımını ben `kaynak` alanına ve ajan notlarına göre yaptım. T13'ün 6 Yakutya kaydı, S4-026 ve S7-010 zayıf sayıldı.)
Yalnız **güçlü** kayıtlar kesin etiket taşır; ötekiler `ön-`. Bu turda yaklaşık 476 arama/sayfa açma yapıldı (ajanların kayıt başı toplamı, ortak okumalar çift sayılmış olabilir).

**PDF metin çıkarma:** makinede `pdftotext`/`pypdf` yok; WebFetch sıkıştırılmış PDF'i okuyamıyor. İki ajan (T5, T8) macOS Swift PDFKit ya da
küçük bir betikle PDF'i metne çevirebildi; bu yolla Urbina 2005, Aguirre-Nacuzzi 2024, Buscaglia 2011, van Dalen 2021, Korkut Ata 2024 okundu.
Ajanlara yöntemi toplu vermek, kalan PDF-engelli kayıtların bir kısmını `okundu`ya çıkarabilir (denenmedi).
Deniz aşırı koloni/ada kayıtlarında "kara koridoru" kavramı anlamsız (bağ denizdendir): yanlış alarm, `DENIZASIRI-KORIDOR-ANLAMSIZ`.

**Güçlü kaynaklı düzeltme adayları (UYGULANMADI; dosya/satır çıkarılmadı = borç):** Sind 1591 Babür (S2-031, S4-013) ·
Hasa-Katif: Safevî parçası yok 1534 (S2-005), Lahsâ 1670–1830 ara (S3-005) · Hicaz 1805–13 Vehhâbî (S4-016) ·
Suriye/Hicaz kuzey 1832–40 Mısır (S6-023, S7-003) · Dinyeper ortası 1552–1774 uzun (S2-014) · Çehrin bitişi ~1681 (S2-019) ·
Kamaniçe/Podolya bitişi 1699-01-26 (S5-017) · Madagaskar f 1830→1890/97, Fort-Dauphin 1674 (S7-001, S8-023) · Oran 1732–92 İspanyol
(S6-031) · Sevâkin 1846–65 Mısır (S4-004) · Fort Ross t 1867→1841 (S6-016) · Karakoyunlu delikleri Muş/Ahlat/Kirman 1452–69
(S1-024, S6-028) · Bekaa/Baalbek Osmanlı 1516– (S6-027) · Girit Venedik 1211/12 (S4-029) · Gabon parça merkezi Cap Lopez (S4-034).

**Post-it #203/#204 — TDV okundu (Taşoz, Semadirek, Mehmed II, Ceneviz, Saraybosna, Bosna-Hersek, Îsâ Bey, Fâtih Camii-Amasra);
ikinci bağımsız akademik kaynak DENENMEDİ:**
- **Taşoz 1453-05-29:** atlas "ceneviz 1281→1455" **hatalı**: Taşoz Cenova Cumhuriyeti'nin değil, Bizans'a bağlı Cenevizli Gattilusio
  ailesinin elindeydi (1391–1425 timar, gelirin 2/3'ü Osmanlı'ya; TDV Taşoz). 1455 ucu TDV'de dayanaksız. Osmanlı idaresi 1456
  (TDV Semadirek/Taşoz); 1457'de papalık donanması işgal, Ağustos 1459'da Zağanos Paşa geri aldı (TDV kendi içinde 1456/1457
  tutarsız, çift teyit yok). Gattilusi maddesi TDV'de yok. Düzeltme: sahip Gattilusio (ayrı künye ya da Midilli/Enez zinciri), bitiş
  1456 (gün teyitsiz), 1456–59 ara dönem beyanlı.
- **Amasra:** TDV çelişiyor: Mehmed II maddesi 863/1459, Ceneviz ve Fâtih Camii maddeleri 1461; hiçbiri gün vermiyor.
  Atlasın "1459-06-20" gününe TDV'de dayanak YOK; yıl çelişkisi çözülmedi (hakemli karar için üçüncü kaynak lazım).
- **Saraybosna çevresi 1453:** TDV'ye göre Hodidjed/Saray ovası 1448'de Osmanlı idaresine girdi, Vrhbosna onun banliyösü; Îsâ Bey voyvoda
  (1455 tahririnde Saray Ovası); Bosna fethi 1463 (Îsâ Bey Bosna sancakbeyi 1463–69). Yani 1453'te parça gerçek, 1458 bitişi TDV'de
  dayanaksız (1463'e bağlanmalı?). Visoko TDV'de geçmiyor (bulunamadı). Ana gövdeyle arası sahipsiz koridor = petek emilimi adayı.

**#203/#204 — İKİNCİ BAĞIMSIZ AKADEMİK KAYNAK (`sonuc_203_204.json`, PDF çeviriciyle):**
- **Taşoz 1453-05-29:** Miller, *The Gattilusj of Lesbos 1355–1462*, Byzantinische Zeitschrift 22/2 (1913), DOI 10.1515/byzs.1913.22.2.406 (Zenodo PDF): Taşoz
  Gattilusio'nundu (Osmanlı haraçlısı), Cenova Cumhuriyeti'nin değil. Dorino I 30.06.1455'te öldü, Domenico adayı devraldı; 1455 sonunda Sultan adayı istedi (gün yok);
  Scarampi'nin papalık filosu 1456 sonbaharında aldı; Zağanos 1459 sonbaharında geri aldı (gün yok, "Ağustos" teyitsiz). Miller Osmanlı devrini 1455 sonuna koyar, TDV 1456 der: `ic_not`ta beyan.
  Atlas `ceneviz 1281→1455` hatalı (`data/yerlesimler.js:689`). Wright 2014 (Brill) okunamadı.
- **Amasra:** Eyice (Belleten, DergiPark 3102478), 1. dipnot: farklara rağmen fethin 1461'de olduğu "artık kabul edilmiştir" (Hammer, Danişmend, Babinger REB 7, 1950). TDV Ceneviz ve
  Fâtih Camii maddeleri de 1461; yalnız TDV Mehmed II maddesi ve zayıf bir 2025 yüksek lisans tezi 1459 der. Atlasın 1459-06-20 günü hiçbir kaynakta yok → yıl 1461'e, gün için
  "yalnız yıl teyitli; gün teyitsiz". Babinger REB 7 okunmadı.
- **Saraybosna/Visoko 1453:** Oruç, "15. Yüzyılda Bosna Sancağı ve İdarî Dağılımı", DergiPark 114116, s.252 ve B.2: "Bosna uç bölgesi / Hodidede–Saray ovası" 1455 tahririne (MM.544)
  göre İsa Bey idaresinde ve Üsküp ucuna bağlıydı; Bosna sancağına 1463 fethinden sonra katıldı. Šabanović "Bosansko Krajište 1448-1463" da aynı yönde. Atlasın "1448–1458" bitişi için
  dayanak yok → 1463'e uzatılmalı. Visoko 1468/69 defterinde "Kral vilayeti"nde, yani 1463'e kadar Osmanlı dışında → Visoko'yu Osmanlı yapma (tek makale).

**Çelişkili kalanlar (hakemli karar gerekir):** Sofya 1014: Ivanov, Studia Ceranea 1 (2011) Sofya/Vidin/Üsküp'ün 1001–1004'te Bizans'a geçtiğini söylerken başka kaynaklar 1018 der (S3-009). Varna/Dobruca: TDV Varna 1201, Özdemir 2024 (MJH XIV) Kaloyan'ın ilk saldırısını Mart 1202 verir (S3-025 / S3-010).

**Ölçüm uyarıları (güncel):** `sahipler` alanı çok sayıda kayıtta alakasız (Filipinler'de Buganda/Siyam, Kilikya'da Mısır, Kalküta'da Osmanlı, Seyşeller'de Mozambik, Mayotte'de Osmanlı...):
sahip sorgusu (`esklav_sahip.py`) hatalı; bu, hükmü etkilemese de KARA-BOSLUK/DELIK-BOSLUK sınıflamasının güvenilirliğini düşürür → önce bu düzeltilmeli. Ayrıca büyük
metropol devletlerde "ana gövde" noktası uzağa (Afrika, Paraguay, Çad) seçiliyor (ör. Moselle, Lorraine): `yakin_ana` seçimi gözden geçirilmeli. İki atlas hatası ortak desen: koridor
sahipsiz görünüyor ama devlet o aralıkta da egemen (Sind, Malva, Roma 401, Sovyet Sibirya...) = petek emilimi / eksik yerleşim; devlet ömrü uçları kayık (Fort Ross, Madagaskar, Seyşeller, Kilikya).

**Ölçüm uyarıları (önceki):** (1) Bazı kayıtlarda `sahipler` alanı alakasız (Babuyan/Filipinler'de Buganda, Siyam; S7-027, S8-021'de
OSMANLI): sahip sorgusunda hata olabilir, `esklav_sahip.py` incelenmedi = borç. (2) Ana gövde noktası bazen metropolden çok uzak
(Paraguay, Çad): "yakın ana" seçimi deniz aşırılarda anlamsız. (3) Her küme tek günde (`gun`) sorgulandı.

**Borç (bu tur):** 186 `okunmadı` + 43 `zayıf` kayıt için TDV/akademik okuma yapılmadı (Britannica, Iranica, HLS, worldhistory 403;
okunamadı); dosya/satır eşlemesi yok; ikinci akademik kaynak yok (#203/#204 dahil); kuyruk dışı ~5.700 küme ve leke kümeleri denenmedi.

## İstediğim / önerim

1. Kaynak turunu daralt: önce 114 kara-DELIK-BOSLUK + Emre'nin listesindeki devletlerin KARA-BOSLUK (≈190)
   kayıtları, küme başına kaynaklı (TDV → akademik) bakış; denizaşırı kolonileri toplu sınıf olarak kabul et.
2. Bu taramanın `esklav_*.py` betikleri mevcut motorla çalışır; yeni dolgu yayınlanınca aynı tarama tekrar
   koşturulup farklar ölçülmeli.
3. Onayınla: düzeltme önerilerini dosya/satır ile hazırlarım; GitHub'a göndermeden önce sorarım.
