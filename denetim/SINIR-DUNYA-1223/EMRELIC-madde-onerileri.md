# EMRELIC: 6 eksik kronoloji maddesi için öneri (data/ DEĞİŞTİRİLMEDİ)

CShapes günleri yalnız ipucu sayıldı. `denetle.py` koşturulmadı; aşağıdaki "kırılma" notları
`data/yerlesimler*.js` üzerinde metin taramasıdır, hüküm değildir.

## Yeniden arama sonucu

`data/olaylar*.js` + `data/kronoloji*.js` içinde altı olayın hiçbirine ±30 günde madde bulunmadı.
Ama şunlar var:

- `devletler.js` künye kronolojilerinde (Değişmez 2 evreni değil): `m-028813` 1912-01-01 (Tibet
  bağımsızlık ilanı), `m-029284` 1921-07-11 (Moğolistan halk hükümeti), `m-029541` 1937-04-01
  (Burma'nın ayrılışı). Aynı olayı çekirdeğe taşırken mükerrere dikkat.
- `kronoloji_cin.js` `m-016872` 1912-11-01 "Dış Moğolistan ve Tibet fiilî bağımsızlıklarını ilan etti".
- `kronoloji_sinir_halef_1923_2000.js` `m-018596` 1951-05-23 (On Yedi Madde).
- Yerleşim verisinde **`ingiliz-burma` dönemleri `f:"1937-04-01"` (27 dönem)** ve **`mogolistan`
  dönemleri `f:"1921-07-11"` (12 dönem)** başlıyor; bu iki gün için çekirdekte madde bulamadım
  (olası Değişmez 2 açığı, ölçülmeli). `Gilf el-Kebîr` kaydı `bit:"1925-12-06"` taşıyor.

## İkinci tur notu (23 Aralık 2026, evren genişletildi)

- Zaten var (yalnız `devletler.js` künye kronolojisi, Değişmez 2 evreni dışında): **4. Burma**
  `m-029541` (1937-04-01) ve **3. Moğolistan** ek önerisi `m-029284` (1921-07-11). Bunlarda yeni
  metin yazmak yerine künye maddesi çekirdeğe taşınmalı (mükerrer açılmamalı).
- Hâlâ yok: Tibet 1913 (yakın: `m-016872`, `m-028813`), Tibet 1950-10-07, Moğolistan 1921-03-13,
  Mısır 1925-12-06 (yakın: `m-017802` 1926-01-01 Cağbub'un İtalyan işgali, anlaşma değil),
  Endonezya 1969-11-19.

## 1. Tibet, 1913

- **Gün:** `1913-01-01` (yalnız yıl doğrulandı). Yaygın anılan 13 Şubat 1913 günü, okunabilen
  akademik metinde doğrulanamadı.
- **Sınıf:** FİİLÎ (tek taraflı ilan). RESMÎ tanınma yok.
- **Başlık:** 13. Dalai Lama Lhasa'ya döndükten sonra bağımsız yönetim iradesini ilan etti
- **Metin:** Qing'in yıkılmasının ardından Lhasa'ya dönen 13. Dalai Lama, dinî ve dünyevî yönetimi
  kendisinin yürüteceğini bildirdi. Tibet fiilen kendi hükûmetiyle yönetildi; Çin bunu tanımadı
  ve ilanın hukukî anlamı tartışmalıdır.
- **Devlet:** `tibet-ganden-phodrang`, `cin-cumhuriyeti`
- **Kaynaklar:**
  - M. C. Goldstein, *The Snow Lion and the Dragon* (UC Press, 1997), yakl. s.31-32: 1913'te dönüş;
    dönüşten 22 gün sonraki bildiri "bağımsızlık ilanına denk" diye yorumlanır.
    https://publishing.cdlib.org/ucpressebooks/view?docId=ft2199n7f4
  - E. Sperling, *The Tibet-China Conflict* (East-West Center, Policy Studies 7, 2004), s.28: ilanı
    **1912** diye anar. https://www.eastwestcenter.org/sites/default/files/private/PS007.pdf
- **Beyan / karar:** Yıl çelişkisi (1912 / 1913) var. `m-016872` (1912-11-01, "fiilî bağımsızlık
  ilanı") bu olayın yakın mükerreri; ikinci madde açmak yerine onun gününü ve metnini yeniden
  incelemek daha doğru olabilir. Atlas'ta Tibet için 1913'te kırılma görmedim (`f:"1912-02-12"`).

## 2. Tibet, 1950 (ve 1951)

- **Gün:** `1950-10-07`
- **Sınıf:** FİİLÎ (askerî giriş).
- **Başlık:** Çin Halk Kurtuluş Ordusu Yangtze'yi (Cinsha) geçip Lhasa yönetimindeki Çamdo bölgesine girdi
- **Metin:** ÇHC ordusu 7 Ekim 1950'de Dalai Lama hükûmetinin yönetimindeki topraklara girdi ve
  iki hafta içinde Çamdo'daki Tibet kuvvetlerini etkisiz bıraktı; ardından ilerlemeyi durdurup
  Lhasa'yı görüşmeye çağırdı. Pekin bunu Tibet'in "kurtuluşu", Tibet tarafı ise saldırı saydı.
- **Devlet:** `tibet-ganden-phodrang`, `cin-halk-cumhuriyeti`
- **Kaynaklar (gün çift teyit):**
  - Goldstein 1997, yakl. s.45 (7 Ekim geçişi; iki hafta içinde ordunun ele geçirilmesi).
  - FRUS 1950, c.VII, belge 697, editör dipnotu: kuvvetler Tibet'e 7 Ekim'de girdi, Pekin 25
    Ekim'e dek duyurmadı. https://history.state.gov/historicaldocuments/frus1950v07/d697
- **RESMÎ (ayrı, ZATEN VAR):** `m-018596`, 1951-05-23, On Yedi Madde Anlaşması. Yeni madde
  gerekmez. Metnine beyan eklenmesi önerilir: heyet anlaşmayı gönülsüz imzaladı ve Dalai Lama
  Ekim 1951 sonunda telgrafla onayladı (Goldstein 1997, s.47-52); 1959'da reddetti (künyede
  `m-030412`; bu reddin kaynağını bu turda okumadım).
- **Not:** Atlas Tibet dönemlerini 1951-05-23'te kapatıyor; 1950 maddesi Çamdo için ayrı kırılma
  (işgal dönemi) açılıp açılmayacağı kararını gerektirir.

## 3. Moğolistan, 1921

- **Gün:** `1921-03-13`
- **Sınıf:** FİİLÎ (geçici hükûmetin kuruluşu; o gün Urga henüz bu hükûmetin elinde değildi).
- **Başlık:** Kyakhta'da Moğol Geçici Halk Hükûmeti kuruldu
- **Metin:** Moğol Halk Partisi'nin Kyakhta'daki ilk kurultayından sonra Merkez Komitesi 13 Mart
  1921'de geçici hükûmeti kurdu. Hükûmet Urga'ya ancak Temmuz'da yerleşebildi.
- **Devlet:** `mogolistan`, `cin-cumhuriyeti`
- **Kaynak (TEK, beyan):** Library of Congress, Federal Research Division, *Mongolia: A Country
  Study*. https://countrystudies.us/mongolia/26.htm . İkinci akademik kaynakta gün okunamadı;
  arama sonuçlarında 12 Mart varyantı da geçiyor (dayanağı akademik değil, sayılmadı).
- **Ek öneri (atlas kırılması bu günde):** `1921-07-11`, FİİLÎ, "Urga'da yeni Halk Hükûmeti
  kuruldu; Bogd Han sınırlı yetkili hükümdar olarak kaldı." Aynı LoC sayfası (tek kaynak);
  künyede `m-029284`.
- **RESMÎ (ayrı):** 5 Kasım 1921 Sovyet Rusya-Moğolistan dostluk anlaşması (P. N. Dudin,
  Z. F. Khusainov, *Oriental Studies* 14/1, 2021, s.8-23, özet;
  https://kigiran.elpub.ru/jour/article/download/2818/2492 ). Bu maddenin çekirdekte olup
  olmadığını ayrıca taramadım.

## 4. Burma'nın Hindistan'dan ayrılışı

- **Gün:** `1937-04-01`
- **Sınıf:** RESMÎ (yasanın yürürlüğü). Bağımsızlık DEĞİL.
- **Başlık:** Birmanya İngiliz Hindistanı'ndan ayrılıp ayrı bir sömürge oldu
- **Metin:** 1935 tarihli Hindistan Hükûmeti ve Burma Hükûmeti yasaları 1 Nisan 1937'de
  uygulanmaya girdi; Birmanya Hindistan'ın parçası olmaktan çıkıp Britanya'ya bağlı ayrı bir
  yönetim oldu.
- **Devlet:** `ingiliz-burma`, `ingiliz-hindistani`, `ingiltere`
- **Kaynaklar:**
  - *The London Gazette*, sayı 34385, 2 Nisan 1937, s.2117 (18 Mart 1937 tarihli Konsey Emri:
    III. Kısmın yürürlük günü 1 Nisan 1937; bununla Burma Hindistan'ın parçası olmaktan çıkar).
    https://thegazette.co.uk/London/issue/34385/page/2117/data.pdf
  - A. Ayob, "India-Burma (Myanmar) Relations ... prior to 1937 Separation", *Environment-Behaviour
    Proceedings Journal* (ICoPS 2023 konferans sayısı; zayıf ikincil): "April 1, 1937".
    https://doi.org/10.21834/e-bpj.v9iSI22.5892

## 5. Mısır, 6 Aralık 1925

- **Neyi tarihliyor:** Mısır-İtalya Cağbub (batı sınırı) anlaşmasının imzası.
- **Gün:** `1925-12-06`
- **Sınıf:** RESMÎ (antlaşma). Mısır onayı ancak 7 Temmuz 1932.
- **Başlık:** Mısır ile İtalya Libya sınırını çizdi: Cağbub İtalyan tarafında kaldı
- **Metin:** 6 Aralık 1925 anlaşması Akdeniz'den güneye Mısır-Libya sınırını belirledi; Cağbub
  vahası Sirenayka'ya bırakıldı, Sellum çevresi Mısır'da kaldı. Mısır anlaşmayı 7 Temmuz
  1932'de onayladı.
- **Devlet:** `misir-kralligi`, `italya`, `italyan-libya`
- **Kaynaklar:**
  - US Department of State, *International Boundary Study* No. 61 (15 Ocak 1966), s.2-3 (imza
    6 Aralık 1925; onay 7 Temmuz 1932).
    https://library.law.fsu.edu/Digital-Collections/LimitsinSeas/pdf/ibs061.pdf
  - F. Cresti, "Al-Jaghbūb, the Libyan Holy City...", *Africa* N.S. IV/1, 2022, s.47 (metinde
    Aralık 1925 ve takas; dipnot 29'daki arşiv başlığında 6/12/1925).
    https://www.viella.it/download/7820/ec84877dca4a/africa-1-2022.pdf
- **Not:** IBS'ye göre Mısır 1841 fermanı haritasına kıyasla batıda geniş alan kazandı; CShapes'in
  518.834 km²'lik farkı yalnız Cağbub ile açıklanamaz. Farkın geometrisini ölçmedim.

## 6. Endonezya, 1969

- **17 Eylül 1969 neyi tarihliyor:** DOĞRULANAMADI. Akademik kaynakta bulamadım. Akademik olmayan
  bir zaman çizelgesi "eyalet oluş" günü diyor; arama özetleri eyalet yasasını (UU 12/1969)
  10 Eylül'e koyuyor, ama yasa metni okunamadı. Bu güne madde ÖNERİLMİYOR.
- **Önerilen gün:** `1969-11-19`
- **Sınıf:** RESMÎ (BM Genel Kurulu'nun sonucu not etmesi).
- **Başlık:** BM Genel Kurulu Batı İrian'daki "Özgür Seçim" raporunu not etti
- **Metin:** 14 Temmuz - 2 Ağustos 1969 arasında genişletilmiş temsilci meclisleri (toplam 1.026
  üye) Endonezya'da kalma yönünde karar bildirdi; Genel Kurul 2504 (XXIV) sayılı kararıyla raporu
  not etti. Oylamanın yöntemi ve serbestliği tartışmalıdır.
- **Devlet:** `endonezya-cumhuriyeti`, `hollanda`
- **Kaynaklar:**
  - BM Genel Kurulu kararı 2504 (XXIV), 19 Kasım 1969.
    https://documents.un.org/api/symbol/access?s=A/RES/2504(XXIV)&l=en
  - T. Musgrave, "An Analysis of the 1969 Act of Free Choice in West Papua", *Sovereignty,
    Statehood and State Responsibility* (Cambridge UP, 2015), s.209-228.
    https://cambridge.org/core/services/aop-cambridge-core/content/view/6DB756FCBC96D81B76B663846A8BDE53/9781107360075c12_p209-228_CBO.pdf/an-analysis-of-the-1969-act-of-free-choice-in-west-papua.pdf
- **İkinci seçenek (iç süreç):** `1969-08-02`, oylamaların bitişi; BM belgesi A/7723, §5-6.
  https://digitallibrary.un.org/record/843562/files/A_7723-EN.pdf
- **Not:** Fiilî devir atlas'ta zaten var (`m-018688`, 1963-05-01). 1969 maddesi toprak
  değiştirmez (`toprak:false`).

## Okunamayan kaynaklar (yeniden istek yapılmadı, atlatılmadı)

403 / bot doğrulaması: lawsociety.ly (1925 anlaşma metni), peraturan.bpk.go.id, dpr.go.id,
ejournal.upi.edu, treasuryoflives.org, hull-repository.worktribe.com.
Bağlanılamadı: jdih.kemenkeu.go.id, jdih-old.kemenkeu.go.id, jdih.setkab.go.id, prassi.cnr.it.
