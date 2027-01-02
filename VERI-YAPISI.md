# Veri Yapısı — alan sözlüğü ve şemalar

Belge seti: `CLAUDE.md` (nasıl çalışılır) · `YOL-HARITASI.md` (nereye gidiyoruz) ·
`YAPILACAKLAR.md` (sıradaki işler) · `MIMARI.md` (motor) · **bu belge** (şemalar).

Bütün veri dosyaları `window.X = [ … ];` biçimindedir ve `index.html`'den `<script>`
ile yüklenir. **Yeni bir veri dosyası eklersen `index.html`'e satır eklemen ve
`js/app.js`'te birleştirme noktasına katman şart** — yoksa dosya yüklenir ama
kullanılmaz.

---

## `__BOSLUK__` — "kimsenin değil" DEYİMİ, ve niçin bir kimlik gibi yazılır

> `s:[{f:"1281-01-01", t:"1417-01-01", d:"__BOSLUK__"}]`

**Anlamı:** *hiçbir künyenin kapsamadığı dilim.* Bu bir devlet kimliği
değil, bir **BEYAN**dır: "burası bu tarihlerde kimsenin değildi, ve biz
onu en yakın komşuya İTMİYORUZ."

### Niçin var — `§3.5.1`e verilmiş kasıtlı cevap
`CLAUDE.md §3.5.1` şunu ölçtü: bir hayaleti kapatırken toprak boşta
kalırsa `Değişmez 1` onu **en yakın kimliğe iter** ve *"hayalet yok
olmadı, taraf değiştirdi."* `__BOSLUK__` o itmeyi reddetmenin yoludur.
📌 Doğuran vaka: Berat, 1281-1417. Önceden `arnavutluk` yazıyordu ve
ekranda *"Arnavutluk (Kastriota Direnişi)"* görünüyordu — İskender
Bey'den **26 yıl önce.**

### 🔴 NASIL ÇALIŞIYOR — ve bu, tasarım DEĞİL YAN ETKİ
```
motorda `__BOSLUK__` dalı        arac/*.py → 0 eşleşme
arayüzde                         js/*.js   → 0 eşleşme
```
Boyanmaması özel bir koddan gelmiyor; **"bilinmeyen kimlik → `BOYALAR`da
yok → çizilmez"** yolundan geliyor.
⚠️ **Yani biri `renkler.py`ye `"__BOSLUK__"` rengi yazarsa niyet SESSİZCE
bozulur** ve boşluk bir renge boyanır. Hiçbir denetim ötmez.
⇒ Bu yüzden `durum_tablosu.py` onu **ayrı bir kovada SAYIYOR**
(`🟡 Kasıtlı boşluk kimliği`) — eleyip görünmez yapmıyor.

### Kullanım kuralı
```
🟢 KULLAN   kaynak "burası kimsenindi" demiyor VE komşuya itmek yanlış olur
🔴 KULLANMA "araştırmadım" yerine — o `bos:"veri-yok"`tur
🔴 KULLANMA yalnız bir noktanın tamamı sahipsizse — o `bos:`/`neden:`tir
```
`__BOSLUK__` bir **dönem** içindir (nokta var, o aralıkta sahibi yok);
`bos:` bir **nokta** içindir. İkisi ayrı mekanizma, karıştırılmaz.

### ⚠️ Ve DESEN SÜZGECİ KULLANILMAZ — ölçülmüş gerekçe
Denetim `__.*__` deseniyle süzmez, **tanınan kümeyle** süzer
(`KASITLI_BOSLUK = {"__BOSLUK__"}`). Sebebi: desen süzgeci `__BOSLK__`
gibi bir **yazım hatasını** *"kasıtlı"* diye etiketler ve görünmez kılar.
📌 `§11`: *"ölçemediğini eleyen bir süzgeç, onu TEMİZ sayar."*
⇒ Deyime BENZEYEN ama tanınmayan her şey kırmızı kalır.

---

## 🔴 TAKVİM — bütün tarih alanlarını bağlar (Emre, 15 Ekim 2026, KARARLAR-EMRE-1015 #10)

> **Bu atlasın günleri GREGORYEN'dir. Jülyen gün veren kaynak Gregoryen'e ÇEVRİLİR;
> iki takvim de kayda yazılır. 1582 öncesi günler Jülyen KALIR.**

📌 Tarihçe (bir cümle): 2 Eylül 2026'da konan eski kural *"tarihler Jülyen'dir,
ÇEVİRME YAPILMAZ"* diyordu ve KARARLAR-1014 m.28 Rus kaynaklı günleri Jülyen'e
döndürmüştü; #10 bunu kaldırdı, m.28 dönüşleri TAKVİM-1015 ile Gregoryen'e geri
alındı (iptal edilen 1e8b2db53'ün "Gregoryen → Jülyen" uygulaması da UYGULANMAZ).

### 🔴 KURAL
```
1582-10-15'ten SONRAKİ gün   GREGORYEN yazılır
   kaynak Jülyen veriyorsa  ÇEVRİLİR (Gregoryen = Jülyen + fark):
      1582-10-15 .. 1700-02-28   +10 gün
      1700-03-01 .. 1800-02-28   +11 gün
      1800-03-01 .. 1900-02-28   +12 gün
      1900-03-01 .. 1918-02-13   +13 gün
   (aralıklar Gregoryen gündür; Jülyen 1700-02-29 gibi Gregoryen'de olmayan
    günler bir sonraki aralığın farkıyla çevrilir)
1582-10-15'ten ÖNCEKİ gün    JÜLYEN kalır — proleptik Gregoryen KULLANILMAZ
                             (İstanbul'un fethi 1453-05-29, Tiflis 1578-08-29
                             TDV haftagünüyle ölçülmüş Jülyen — dokunulmaz)
TDV'den gelen gün            1582 sonrası TDV çoğunlukla Gregoryen verir; ama bazen
                             Jülyen/Rûmî gün yazar (ör. 1912 Balkan: Karaferye
                             '16 Ekim' = Gregoryen 29 Ekim) — haftagünü ve
                             bağlamla ÖLÇÜLÜR, ölçülemezse dokunulmaz, bildirilir
Rus/Balkan kaynağı           ESBE, Sytin ВЭ, RBS, Lukyanoviç, Petrov, Dubrovin
(1918-02-14 öncesi)          vb. aksini yazmadıkça ESKİ TAKVİMDİR (Jülyen) —
                             ama yalnız kaynak/not takvimi KESİN söylüyorsa
                             çevrilir; belirsizse çevrilmez ve listelenir
Hicrî tarih                  karşılığı verilmişse o alınır; vermiyorsa CLAUDE.md
                             hicrî kuralı — 1582 sonrası Gregoryen tabloyla
AY hassasiyetli Jülyen       Jülyen ayın 1'i çevrilir (ör. "Temmuz 1771" J →
                             1771-07-12), hassasiyet `kesinlik`/`gun`da durur
```

### `ic_not_takvim` — çevirinin izi ZORUNLUDUR
Çevrilen her kayıtta not, kullanıcıya gösterilmeyen alana yazılır:
```
ic_not_takvim:"Jülyen <gün> (<kaynak>) = Gregoryen <gün>"
```
- **Kronoloji / savaş / sefer / künye kaydı:** `ic_not_takvim` alanı.
- **Yerleşim dönemi (`s:`/`d:`/`v:`/`isg:` nesnesi):** dönem nesnesine yeni alan
  AÇILMAZ (`girdi.py` `BILINEN_DONEM_ALANLARI`) — aynı cümle dönemin `kaynak:`
  metninin BAŞINA yazılır.
- Kullanıcıya görünen `gun:` metni Gregoryen günü önce verir, Jülyen'i ayraçta
  anar: `"27 Eylül 1770 (Jülyen 16 Eylül)"`.
- Gün zaten Gregoryen ise ve kaynak Jülyen'i de veriyorsa: gün DEĞİŞMEZ, yalnız
  `ic_not_takvim` eklenir.

### ⚠️ Çevirmeden önce: OLAYIN KENDİSİ ve VARYANT
- Bir varyant çatışması (ör. Özi 1737: veri `1737-07-11` TDV, ESBE 2 Temmuz eski
  takvim = 13 Temmuz) çeviriyle ZORLA çözülmez: TDV'nin günü hangi takvimde
  ölçülemiyorsa gün kalır, varyant `kaynak:`a not düşülür.
- Tiflis vakası: `1578-08-09` Tiflis'in fethi değil **Çıldır Savaşı'nın günüydü**.
  ⇒ *"İki tarih çelişiyor"* gördüğünde **önce takvimi, sonra OLAYIN KENDİSİNİ**
  ölç — ikisi farklı kusur sınıfıdır ve çareleri terstir.
- Bir yerleşim kırılması çevrilirse aynı olayın kronoloji maddesi ve bütün
  kopyaları (savaslar, seferler, sehirler, ekokuma bağları `"<gün>|<kelime>"`,
  kaynaklı halka, `yer_yama.js` anahtarları) AYNI güne çekilir (Değişmez 2, ±30 gün).

---

## `data/yerlesimler.js` — coğrafi çekirdek 🔑

Haritanın **tek elle yazılan kaynağı**. Bütün geometri buradan üretilir.

```js
{ ad:"Preveze", tur:"liman", lat:38.958, lon:20.751, g:1, k:4, m:"Yanya",
  s:[{f:"1281-01-01", t:"1449-01-01", d:"bizans"}],
  d:[{f:"1449-01-01", t:"1684-09-29"},
     {f:"1798-10-23", t:"1912-10-21", y:"savas"}],
  v:[{f:"1832-06-15", t:"1833-06-30", k:"Mısır ordusu (işgal)"}],
  kur:"1716-01-01" },
```

| Alan | Anlamı |
|---|---|
| `ad` | Benzersiz ad. Parantezli modern karşılık yazılabilir: `"Ünye"`, `"Girne (Kyrenia)"` |
| `tur` | `sehir` \| `kale` \| `liman` \| `bolge` (dolgu noktası) |
| `lat` / `lon` | Ondalık derece |
| `g` | Görünürlük kademesi 0-2 — etiket hangi yakınlaştırmada çıkar |
| `k` | İdari kademe 0-4. `0` = kademesiz (yabancı şehir, dolgu), `1-2` = eyalet/sancak merkezi, `3-4` = alt kademe |
| `m` | Bağlı olduğu k1/k2 merkezinin **adı** — bir yerleşim adına birebir eşleşmeli |
| `s` | Yabancı sahip dönemleri. `d:` alanı devlet kimliği |
| `d` | Doğrudan Osmanlı dönemleri |
| `v` | Tâbi / dolaylı idare / işgal dönemleri. `k:` alanı serbest metin etiket |
| `isg` | **İşgal dönemleri** — sahiplik DEĞİŞTİRMEZ, üstüne biner. `d:` işgal eden, `kaynak:` zorunlu. 238 kayıtta kullanımda; ölçütü aşağıda |
| `kur` | Kuruluş tarihi. Öncesinde yerleşim yoktur |
| `y` | Kazanım biçimi: `kusatma` \| `savas` \| `antlasma` \| `vassal` \| `ilhak` \| `miras` |

### 🔴 `isg:` mi `s:`/`d:` mi — TAHRİR ÖLÇÜTÜ (Emre, 24 Eylül 2026)

Emre'nin sorusu: *"ortaçağda işgal ile fethi, ülke ele geçirmeyi nasıl
birbirinden ayıracağız? Orada ele geçirince senin oluyor."* Soru yerindeydi:
işgalin sahiplikten **hukuken ayrı** bir hâl olması modern bir fikirdir; ondan
önce almak = sahip olmaktır.

Ama veri "işgal modern bir kavramdır" demiyor. Ölçüldü (24 Eylül 2026, 238
kayıt, ilk işgal döneminin yılı):

```
en erken 1538 · medyan 1882 · en geç 1921
15xx: 1   ·   17xx: 40   ·   18xx: 122   ·   19xx: 75
```

%83'ü 1800 sonrası, ama **41 kayıt 1500–1700'lere uzanıyor.** Yani atlas ayrımı
erken dönemde de yapmış — 41 kez. Eksik olan pratik değil, **yazılı ölçüt**tü.

**ÖLÇÜT — belgeye sorulur, yoruma değil:**

| | yazılır |
|---|---|
| Ele geçiren orayı **kendi idaresine kattıysa** — kendi vergisini topluyor, kendi defterine giriyor, bir idarî birime bağlanıyorsa | **`s:` / `d:`** (sahiplik) — bu bir FETİHtir |
| Ele geçiren orayı **kendi toprağı saymıyorsa**, eski sahibin iddiası sürüyorsa, devir geçici/askerî anlaşılıyorsa | **`isg:`** (işgal) |

🔴 **İKİ KATMAN — 1932 sınırı** (Emre kararı 23 Aralık 2026, "Evet, hepsinde"; kapsam yorumu
MACAIR 23.12, Emre'ye bildirilecek):
- **7 Ocak 1932 (Stimson Doktrini; zemini Kellogg-Briand 1928) ve sonrası — TEK ÖLÇÜT:**
  sahiplik (`s:`/`d:`) ancak **antlaşma, rıza ya da uluslararası genel kabul** ile değişir.
  Tanınmayan fiilî işgal/ilhak, ilhak yasası çıkarılmış olsa bile, **her yerde `isg:`**dir;
  sahip değişmez. Yukarıdaki tablonun "kendi idaresine kattıysa `s:`" satırı bu dönemde
  yalnız uluslararası kabul varsa uygulanır. Örnekler: Baltık 1940-1991 (Welles Bildirisi
  23.07.1940; Baltık devletleri hukuken sürer), Gazze/Batı Şeria 1967 sonrası, Golan, Doğu
  Kudüs, Ürdün'ün 1950 Batı Şeria ilhakı, K. Kıbrıs 1974, Kırım 2014, Batı Sahra, Abhazya,
  G. Osetya, Transdinyester, Karabağ. İlanla doğan devlette `d:` = bağımsızlık ilan günü
  (Filistin Devleti 15.11.1988); tanınma ayrı madde.
- **1932 öncesi:** tahrir/idare ölçütü (yukarıdaki tablo) SÜRER; "uluslararası genel kabul" =
  çağdaşların fiilen kabulü (antlaşma, haraç, tanıma, rıza). Tarihsel kayıtlar bu kararla
  değişmez.

🔴 **SAVAŞTA EL DEĞİŞTİREN YER — 1768 sınırı** (Emre kararı 1 Ocak 2027; yukarıdaki ölçütün
devletler arası savaşlara uygulanışı, ilk kapsamı Osmanlı savaşları):
- **1768 öncesi** (Kutsal İttifak 1683-99, 1710-18, 1736-39…): kale teslim alınıp garnizon
  konduysa ele geçirmedir, **`s:`/`d:`**; aynı savaşta bir yer `isg:`, öteki `s:` yazılmaz.
- **1768 ve sonrası** (1768-74, 1787-92, 1806-12, 1828-29, 1877-78…): sahip **antlaşmanın imza
  günü** değişir, o güne dek **`isg:`**. Antlaşmayla geri verilen yerde sahip hiç değişmez.
- Kısa baskın ya da ordunun geçişi her dönemde `isg:` (Or Kapı 1736, Karasubazar 1737, Yaş 1739).
- Antlaşma dışı bir sebeple ayrılan yer (Adakale 1878) sebebi `ic_not`ta yazılarak ayrı kalır.

🔴 **KUKLA DEVLETLER** (Emre kararı 1 Ocak 2027): 1932 sonrasında işgalcinin kurduğu ve haritada
künyesi olan kukla devlet (Mançukuo, NDH, Nedić Sırbistanı, Salò, Vichy, Slovakya…) **kendi
rengiyle (`s:`)** kalır, üstüne işgalcinin **`isg:`** taraması biner. Bu, 1932 tek ölçütünün
istisnasıdır; tanınma anlamına gelmez, künyede `tabi:` ve metinde kukla niteliği yazılır. Tarama yalnız
işgalcisi ve günleri okunmuş kaynakta olan yere yazılır. Haritada ayrı sahip YAPILMAYANLAR:
Wang Jingwei'nin Nanking yönetimi ve Mengjiang (Emre, 27 Aralık 2026, #532: yalnız işgal taraması).

🔴 **Osmanlı için somut sınavı vardır: TAHRİR DEFTERİNE GİRDİ Mİ, bir sancağa
bağlandı mı.** Girdiyse fetihtir. Bu ölçütün değeri belgeye dayanmasıdır:
"tahrirde var mı" sorusunun cevabı kaynakta yazar, yorumda değil — ve bu
`CLAUDE.md §4`ün kaynak disiplinine birebir oturur.

⚠️ **Kaynak susuyorsa uydurulmaz.** Hangisi olduğu belgeden okunamıyorsa
`bulunamadı` yazılır ve kayıt olduğu gibi bırakılır; ikisinden birini
"muhtemelen" diye seçmek `D210`un sahte kesinlik yasağına girer.

📌 **Mevcut 238 kaydın bu ölçüte karşı taranması YAPILMADI** — ölçüt bugün
yazıldı, geriye dönük denetim ayrı bir iştir ve açık kalemdir.

🔴 **`y:` sözlüğü 31 Temmuz'da ölçülerek düzeltildi — belge geride kalmıştı.**
Eski satır dört değer sayıyordu (`vassal` ve `ilhak` yoktu); veri ve `js/app.js`
altısını da kullanıyordu. Sayılar: kusatma 85 · savas 77 · antlasma 67 ·
**vassal 13** · **ilhak 11** · miras 2.
- **`vassal` = tâbiyet/itaat yoluyla edinim.** `v:` KADEMESİYLE karıştırılmasın:
  `d:` içinde `y:"vassal"` çelişki DEĞİLDİR — yer doğrudan idareye geçmiştir ama
  edinimi savaşla değil itaatle olmuştur (Basra'da şehrin anahtarlarının teslimi).
  Adı yanıltıcı olduğu için burada tanımlandı; bir kez "geçersiz" sanılıp
  silinmesine ramak kaldı.
- **Bilinmiyorsa alanı hiç yazma.** Eksik alan yanlış alandan iyidir.
⚠️ Bu alanın üç otoritesi var — bu belge, veri ve `js/app.js:769` `YONTEM_SIMGE`.
Üçünü birden güncellemeden değer ekleme/çıkarma: `app.js`'te `|| ""` olduğu için
tanımsız yöntem **hata vermez, sessizce simgesiz çizer.**

### Kurallar
- `s` içindeki her devlet kimliği **`uret_petek.py` içindeki `BOYALAR` sözlüğünde
  tanımlı olmalı**; yoksa üretim uyarı verir ve bölge boyanmaz.
- `d` ve `v` çakışırsa **tâbi kazanır** (açık ton).
- **Dönemler çakışmamalı, ters olmamalı, sıfır uzunlukta olmamalı.** Sıfır uzunluk
  gerçek bir hata olarak yaşandı: Tebriz `{f:"1514-09-06",t:"1514-09-06"}` yüzünden
  Çaldıran'dan sonra hiç Osmanlı görünmedi.
- Bir yerleşim, var olduğu her tarihte `s`/`d`/`v`'den **birine** sahip olmalı
  (Değişmez 1). Kasten boş bırakılanlar dolgu noktalarıdır.
- **3 km içinde ikinci bir nokta açma.** Yaşanmış: Varat/Varad 1 km arayla iki kayıt;
  Afyon ve Karahisâr-ı Sâhib 100 m arayla **çelişen** zaman çizgileriyle duruyordu.

### 🔜 Planlanan alanlar (henüz yok)
```js
bit:"1258-02-13",              // yok oluş / terk; sonrasında peteği kalkar
```
Gerekçeler: `MIMARI.md` §3.1 ve §3.4.

### 🟢 `enklav:` ↔ `eksklav:` — `s:` dönemi bayrakları (#151, Emre 30 Ekim 2026)
```js
s:[{f:"1415-01-01", t:"1581-04-16", d:"portekiz", enklav:true}]    // Sebte
s:[{f:"1687-08-01", t:"1715-07-01", d:"venedik",  eksklav:true}]   // Balyabadra
```
- **`enklav:true`** — HAKİKİ enklav: tutan devlet yalnız kaleyi/şehri/limanı
  tutar, **kara tarafı başka devletindir** (presidio, ticaret karakolu, koloni
  kalesi: Sebte, Melîle, Calais, Kefe, Pondişeri…). Motor (`uret_petek.py`
  `_ENKLAV`) bu noktaya noktasız (yetim) yüz **devretmez**; D7 sorgusundan muaf.
- **`eksklav:true`** — ana gövdeden **kopuk ama hinterlandı olan** toprak:
  denizaşırı ada/yarımada (Venedik Mora'sı, Girit, Kıbrıs, Korfu, Dalmaçya),
  sömürge gövdesi (Fransız Cezayir'i, İtalyan Libya'sı), kara eksklavı
  (İspanyol Hollanda'sı, 1919 sonrası Doğu Prusya). Motor bu alanı **okumaz**:
  nokta çevresindeki yetim yüzü olağan kuralla emer. D7 için `enklav` ile aynı
  beyandır (`denetle.py` D7 muafiyeti ①).
- Ölçüt "yabancı hâkimiyet" ya da "denizaşırılık" DEĞİL, **kara tarafında
  hinterland var mı**. Kıyısı denize açılan, çevresindeki karayı da tutan yer
  enklav değildir. Yalnız `girdi.py` BILINEN_DONEM_ALANLARI'na henüz kayıtlı
  değil (tuz dosyası) — yükleyici "bilinmeyen alan" UYARISI basar, hata değil.
- #151 öncesi 247 dönem yanlışlıkla `enklav:true` taşıyordu (D7'yi susturmak
  için yazılmıştı); Patras bu yüzden Mora kıyısını ememiyor, toprak karşı
  kıyıdaki İnebahtı'ya kalıyordu.

### 🟢 `bos:` ve `kd:` — ARTIK VAR, "planlanan" DEĞİL
*(7 Eylül 2026'da ölçüldü · `DEGISMEZ3-0907` bu satırın bayat olduğunu buldu)*

🔴 Bu iki alan yukarıdaki *"henüz yok"* başlığının altında duruyordu ve
**ikisi de canlı.** Bayat hâliyle okuyan bir oturum **var olan bir alanı
yeniden tasarlamaya** kalkar — `sinif:` ↔ `kd:` vakasının birebir
tekrarı (`CLAUDE.md §11`: *"bir alan tasarlamadan önce zaten var olup
olmadığını ÖLÇ"*).

```js
bos: "devletsiz" | "veri-yok" | "kabile" | "insansiz" | "hata"
     // sahipsizliğin CİNSİ — BEŞ kova, ikisi değil
     // 201 kayıtta kullanılıyor · tanım: girdi.py BILINEN_ALANLAR

kd:[{f:"1281-01-01", t:"1427-06-01", k:2, m:null},   // ZAMANLI idarî kademe
    {f:"1427-06-01", t:"1920-01-01", k:4, m:"Trabzon"}]
     // girdi.kd_oku() ve girdi.kd_gun() CANLI
     // denetle.py:2354 `degismez3z` onu ZAMANLI olarak ölçüyor
```

🔴🔴 **AMA `kd:`nin SAYISI YANILTICI — ve bu bir ölçüm tuzağı:**
```
kd: taşıyan kayıt                   192
  ├ TEK dönemlik                    175   ← kd_oku'nun ZATEN türeteceği hâl
  └ çok dönemli                      17
     └ m: GERÇEKTEN DEĞİŞEN           4   ← BORCUN ÖDENEN KISMI BU
        Akkirman · Kili · Bender · Özi   (Silistre → Özi, 1593)
     └ yalnız k: değişen               3
```
⇒ ***Alan var, bilgi yok.*** `kd_oku` türettiği dönemi `turetildi:True`
ile damgalıyor, ama **elle yazılmış tek dönemlik `kd:` o damgayı
taşımıyor** ⇒ ikisi ayırt edilemiyor, ve `192` borcun ödendiğini
**48 kat** büyük gösteriyor.
🔜 BORÇ: elle yazılan `kd:` de damgalanmalı — yoksa her ölçüm bu sayıyı
yanlış okur.

⚠️ Ve `Değişmez 3` **hâlâ sağlanmıyor**: zamansız çelişki 6 kesitte
**493** (8 Ağustos'ta 359'du — veri büyüdükçe büyüyor), zamanlı ölçüm
**486**. Fark −7 ve **doğru yönde**: `kd:` yazılan kayıtlar çelişkiden
çıkıyor.
📌 Ve çelişki evreni **3805 değil 814** — `m:` taşıyan kayıt sayısı.
Payda yanlış alınırsa oran on kat küçük görünür.

### 🔜 `kesinlik` — tarih hassasiyeti (zaman ekseni genişlerken şart)
Bugün gün bilinmediğinde `YYYY-01-01` yazılıyor. Bu doğru bir yazım ama **kullanıcı
1 Ocak gördüğünde gerçekten 1 Ocak sanıyor.** Zaman ekseni geriye açıldıkça çoğu
tarih yıl, on yıl, hatta yüzyıl hassasiyetinde olacak.

```js
{ f:"-0550-01-01", kesinlik:"onyil" }   // arayüzde: "~MÖ 550"
{ f:"1427-06-01",  kesinlik:"yil" }     // arayüzde: "1427"  (YIL kesin, GÜN değil)
{ f:"1453-05-29",  kesinlik:"gun" }     // arayüzde: "29 Mayıs 1453"
```
Değerler: `gun` · `ay` · `yil` · `onyil` · `yuzyil` · `belirsiz`.
Alan yoksa `gun` varsayılır (mevcut verinin tamamı böyle sayılır).
Uydurma gün yazmama kuralına, **uydurma kesinlik yazmama** kuralı eklenir.
🔴 **"~" işareti YALNIZ `onyil` ve daha kabasında kullanılır.** `yil` kesinliği
*"yıl KESİN, gün değil"* demektir; "1427 civarı" yazmak yılın kendisini şüpheli
gösterir ve bir hassasiyet sınıfını ötekine çevirir. (Bu satırın örneği 8 Ekim
2026'ya kadar yanlıştı — `yil` için "civarı" yazıyordu; Z2 ARAYUZ ölçtü ve bildirdi.)

### 🔴 MÖ TARİH YAZIMI — astronomik yıl, **sıfır yılı VARDIR**
Karar 9 Ekim 2026 (Emre: *"MÖ tarih temsili konusunda ne gerekiyor ise onu
yapalım"* ⇒ temsil koordinatöre bırakıldı). Tasarım ve ispat: `GUN-SAYACI-*-1009`.

```
MÖ 3000  →  "-2999-01-01"     (gün sayacı: −1.814.890)
MÖ 1     →  "0000-…"          ← SIFIR YILI VARDIR
MS 1     →  "0001-…"
MS 908   →  "0908-…"          908 ≡ 0908 ≡ +000908, üçü de AYNI gün
```
🔴 **MÖ 3000 için `-3000` YAZILMAZ.** Astronomik numaralandırmada MÖ *n* yılı
`-(n−1)`'dir. Sebebi tercih değil **yapı**: ISO 8601 ve JavaScript `Date` bu
kurala göre sayar, ve sıfır yılı olmayan (tarihî) numaralandırmada MÖ 1 ile MS 1
arasında **bir yıl yoktur** ⇒ bütün aritmetik tam epokta birer kayar, yani hata
**en görünmez yerde** doğar.
📌 Artık yıl: astronomik `0` ve `-4` **artık yıldır** (`0000-02-29` geçerli bir
gündür). 1582-10-04 ile 1582-10-15 arası 11 gün proleptik Gregoryen'de **vardır**.

🔴 **MÖ KAYITTA AÇIKLAYICI METİN ZORUNLUDUR** — `gun:"MÖ 3000"` gibi. Sebebi:
bir yıllık yazım sapması (`-3000` ↔ `-2999`) hiçbir kapıya takılmaz, **sessizce
yanlış** bir haritaya dönüşür. Metin ile sayı **çapraz denetlenir** ve çelişirse
kapı **çıkış 1** verir — uyarı değil, İHLAL.

⚠️ **VE BUGÜN HENÜZ YAZILAMAZ.** Motor sayaca geçene kadar (`C3`) `uret_petek.py`
sayaçsızdır; negatif yıl taşıyan bir veri `ÖLÇÜLEMEDİ` (çıkış 2) verir, "temiz"
demez. İzin `C4` ile açılır. Bugünkü evrende negatif yıl: **0**.
📌 Geriye uyumluluk ÖLÇÜLDÜ, varsayılmadı: MÖ 3000 – MS 9999 arası
**4.747.787 günün her birinde** Python ve JS ikizleri birebir; bugünkü verinin
**7.404 tarih dizgisinde** eski `gunIdx`/`gun_no` ile fark **0**.
⚠️ Jülyen/Gregoryen farkı bu sözleşmenin DIŞINDADIR (1281'de 7, MÖ 3000'de
**24 gün**): 1582 öncesi günler Jülyen yazılır, proleptik Gregoryen kullanılmaz
(TAKVİM kuralı, Emre #10). Kaynağın hangi takvimi kullandığı ayrı bir sorudur
ve kaynak araştırmasında sorulur.

---

## `data/olaylar*.js` — kronoloji

`olaylar.js` ana kronoloji; `olaylar_ek.js` … `olaylar_ek6.js` derinleştirme
partileri. Toplam 799 madde. Hepsi `js/app.js`'te tek listede birleştirilir.

```js
{ t:"1427-06-01", k:"fetih", etiket:["toprak-kazanc"],
  b:"Hacıemîroğulları Beyliği'nin ilhakı — Ordu ve Ünye",
  gun:"1427", yer:"Ordu (Bayramlı), Ünye, Canik", kisiler:"II. Murad",
  d:"2-4 cümlelik anlatım.", kaynak:"ordu--sehir" },
```

| Alan | Anlamı |
|---|---|
| `t` | Tarih. **Gün yaz.** Ay hassasiyetli (`"1526-08"`) yazarsan ayın 1'ine genişler ve gün hassasiyetli yerleşim değişimlerinden *önce* sıralanır — senkron bozulur |
| `k` | Kategori — **25 değer**, tam liste aşağıda. `css/style.css`'te hem `.olay.k-*` hem `.ob-kat.k-*` sınıfı olmalı |
| `etiket` | `toprak-kazanc` \| **`toprak-kayip`** \| `savas` \| `antlasma` \| `diplomasi` \| `siyaset` \| `ayaklanma` \| `kultur-sanat` · 🔴 21 Eylül 2026: bu satır `toprak-kaybi` yazıyordu, VERİ ise `toprak-kayip` (ham sayım: kazanç 491 · `-kayip` 290 · `-kaybi` 17). Belge ile `denetle.py` aynı yanlış yazımda birleşmiş, ikisi de veriyle tutarsızdı ⇒ Değişmez 2t, kayıp sınıfının %94,5'ini SESSİZCE sınamıyordu (EKO-BOLGE-0073 ölçtü, M-4886). Doğru yazım `toprak-kayip`; eski yazım ölçütte kabul edilmeye devam ediyor. 🆕 **`sehir-kronolojisi`** (17 Ekim 2026, Emre): bir şehrin bir belgede/kaynakta **İLK KEZ anıldığını** anlatan madde (14 madde: `olaylar_sehir_ilk.js` 12 + Stockholm + Tsaritsyn). Kuruluş, terk, fetih maddeleri DEĞİL. Kronoloji süzgecindeki ve ⚙ Ayarlar'daki "şehir kronolojisi" kutusu bu etiketli maddeleri listeden gizler (`?sehirkron=0`); veri ve Değişmez 2 etkilenmez. Yeni "ilk anılış" maddesi yazan etiketi de ekler |
| `b` | Başlık — tek satır |
| `gun` | İnsan okunur tarih: `"29 Mayıs 1453"`, `"1427"`, `"680 (1281-82)"` |
| `yer`, `kisiler` | Serbest metin, virgülle |
| `d` | Detay paragrafı, 2-4 cümle |
| `kaynak` | TDV slug'ı — `CLAUDE.md` §4'e göre `<title>` ile **doğrulanmış** olmalı |
| `ic_not_d` · `ic_not_gun` · `ic_not_b` | 🆕 13 Eylül 2026 · **İÇ NOT — kullanıcıya GÖSTERİLMEZ.** Kaynak çelişkisi, "atlas verisinde şu yok", dosya/oturum atfı gibi editoryal notlar `d`/`gun`/`b` metninden buraya **taşınır, silinmez** (Emre 0045 H-0006 · 0046 H-0001). Alan adı hangi metinden taşındığını söyler; tek `ic_not` değil çünkü aynı maddede iki alan taşınınca JS nesnesinde yinelenen anahtar ilk notu SESSİZCE yok eder. Uygulayıcı: `arac/ic_not_uygula.py`. 🔴 Yeni madde yazan: süreç notunu `d`ye DEĞİL doğrudan buraya yaz |
| `kapsam` · `bolge` | 🆕 8 Kasım 2026 (Emre: *"Osmanlı kronolojisine sızan yabancı devlet kronolojilerini ayıklayalım"*) · **Osmanlı listesindeki (`OLAYLAR*`) HER maddede ikisi de yazılıdır.** `kapsam:"ic"` = Osmanlı'nın kendi olayı (Osmanlı ya da 1919-23 Ankara hükûmeti / Türkiye taraf ya da özne; Osmanlı ya da tâbi toprağında Osmanlı yönetimini ilgilendiren olay; Kayı/Ertuğrul). `kapsam:"dis"` = Osmanlı'nın tarafı olmadığı başka devletin olayı. `bolge` 1-5 **yalnız `dis`te** ve bu dosyalarda **"bu olay Osmanlı'yı ne kadar ilgilendiriyor"** demektir (olayın kendi devleti için önemi `onem`dir): 5 Osmanlı çevresinde güç dengesini değiştirir (Safevî kuruluşu, Lehistan paylaşımları) · 4 Osmanlı'yı ya da doğrudan komşusunu doğrudan etkiler (komşunun kuruluşu/yıkılışı, komşu toprağın el değiştirmesi) · 3 çevrede duyulur, dengeyi değiştirmez · 2 ilişkisi zayıf · 1 ilgisiz (uzak bölge ya da 1281 öncesi). ⚙ "Dış olaylar" eşiği bu puanı okur (`suzgec.js onemGecer`, `bolge` yoksa `onem` vekil). İlk puanlama: 2537 madde Sonnet alt ajanlarıyla (ölçüt + gerekçe), 2194 madde mekanik (arkeoloji ve 1281 öncesi dış → `bolge:1`); dağılım dis 5:7 · 4:55 · 3:103 · 2:194 · 1:2750 · ic 1622. 🔴 Yeni `OLAYLAR*` maddesi yazan **ikisini de** yazar; yazmazsa madde iç sayılır ve dış eşiğe hiç takılmaz (sızıntının kaynağı buydu). |
| `gs` | 🆕 18 Eylül 2026 · **Gün içi sıra** (tamsayı, isteğe bağlı). Aynı `t` gününe düşen maddelerin sırası: `app.js` önce tarihe, eşitse `gs`'ye göre sıralar; `gs` yoksa eski sıra AYNEN korunur. 10'ar aralıkla yaz (10 · 20 · 30) ki araya madde girebilsin. Doğuran: Emre 0068/H-0004 — 1789-04-07'de I. Abdülhamid'in ölümü → III. Selim'in cülûsu → Nizâm-ı Cedîd sırası bozuktu |
| `kimlik` | 🆕 2 Aralık 2026 (Emre: *"mantıksal sıra ayrı alanda tutulsun, tarih alanı kaynaktaki gibi kalsın"*) · **Değişmez madde kimliği** `"m-000123"` (tarih/başlık/dosya içermez). Her kronoloji maddesinde (`OLAYLAR*`, `KRONOLOJI_*`, `devletler.js` künyelerine gömülü `kronoloji:[…]`) bulunur; bir kez verilir, hiç değişmez, silinen numara yeniden kullanılmaz. Veren araç: `node arac/kronoloji_kimlik.js ver --yaz` (idempotent; yeni madde kimliksizse en büyük numaradan devam eder; yazmadan önce yamalı dosya yeniden yüklenip maddenin kalan alanlarının AYNI olduğu doğrulanır). Denetim: `node arac/kronoloji_kimlik.js denetle` (eksik · biçim · çift). 🔴 Yeni madde yazan kimliği kendisi yazmaz; araç koşturulur |
| `sonra` · `once` · `sira_dayanak` | 🆕 2 Aralık 2026 · **Mantıksal sıra bağı** (yalnız mantık gerektiriyorsa; çoğu maddede YOK). `sonra:["m-…"]` = bu madde listedeki maddelerden SONRADIR; `once:[…]` = ÖNCEDİR. `sira_dayanak` ZORUNLUDUR: kaynağın adı (dergi/TDV maddesi/sayfa) ya da `"mantıksal (kaynaksız) — maddenin kendi metni: «…»"`. `t`/`gun` bağ yüzünden DEĞİŞMEZ (yalnız yıl bilinen madde `t`de 1 Ocak kalır; sırada bağlı olduğu olaydan sonra gelir). Neden `gs` değil: `app.js` `gs`ye YALNIZ aynı güne düşen maddelerde bakar; yıl hassasiyetli (1 Ocak) bir sonuç, aynı yılın Temmuz'daki sebebinin önüne düşer ve `gs` bunu düzeltemez (vaka: Kösedağ 1243). `gs` bugün taban sıranın ikinci anahtarı olarak okunur, silinmedi |
| `data/kronoloji_sira.json` | 🆕 2 Aralık 2026 · **ÜRETİLMİŞ, elle düzenlenmez:** `node arac/kronoloji_sira.js uret --yaz`. `sira[kimlik]` = 1…N tam sıra (iki madde aynı numarayı almaz; son bağ kimliktir, tarih iddiası değildir); `yaklasik_gun[kimlik]` yalnız bağ yüzünden tabandan oynayan pencereli madde için türetilmiş **YAKLAŞIK** gün. Taban sıra: (pencerenin ilk günü ya da `t`, `gs`, kimlik); bağlar tabana en yakın kalarak sağlanır (öncelikli topolojik sıralama). Pencere: gün→o gün, ay→o ay (`gun` metnindeki Miladî ay adı `t`nin ayından önceliklidir), yıl→1 Ocak–31 Aralık; kaba→pencere yok. Bağ tarih penceresiyle çelişirse (`a` b'den önce denmiş ama a'nın en erken günü b'nin en geç gününden sonra), döngü, bilinmeyen kimlik, dayanaksız bağ → HATA. Denetim: `node arac/kronoloji_sira.js denetle` (çıkış 0/1; bozuk çift listesi, sıra dosyası tutarlılığı); kendi sınavı: `… sinav`. Sayfa (`app.js`) ve motor bu dosyayı HENÜZ okumaz. Türetilmiş günün Değişmez 2'ye bağlanıp bağlanmayacağı AYRI karardır |

### 🆕 Kronoloji `tur` alanı ve ana türler — `data/tur_siniflari.js` *(Emre, 8 Kasım 2026 · KRON-ALAN-1108)*

`tur` (isteğe bağlı) kronoloji maddesinin ince türüdür; 70'ten fazla dağınık değer taşır (savas, toprak-kazanc, hukumdar, siyaset…). **Ana tür** okuma tablosu `window.TUR_SINIFLARI = {tur: ana_tur}` (+ görünen adlar `window.TUR_ANA_ADLARI`): askeri · toprak-degisimi · siyasi · hanedan-kisi · diplomasi · hukuk-idari · ekonomi · din · bilim-teknoloji · kultur-sanat · mimari · toplumsal · doga-felaket · spor · diger. Maddedeki `tur`/`k`/`etiket` DEĞİŞMEZ; ana tür türetilir. 🔴 Yeni bir `tur` değeri yazan, `data/tur_siniflari.js`e de eşlemesini ekler (yoksa ana türsüz kalır). Boş `tur` doldurma yalnız ≥%95 saflıkta kuralla yapıldı (holdout %95,5 ince / %97,4 ana); geri kalan, `onem`, `dunya` boşlukları güvenilir ölçütle doldurulamadı: `denetim/KRON-ALAN-1108/BELIRSIZ.md`. `bolge_onem` yalnız öneridir: `denetim/KRON-ALAN-1108/BOLGE-ONEM-ONERI.md`.

**`kunye_disi: true`** (18 Aralık 2026): `KRONOLOJI_*` maddesinin (19 Aralık 2026'dan beri `OLAYLAR*` maddesinin de) günü, `taraflar`daki ya da `data/olay_taraf.js`teki devletin künye penceresinin (`f`/`t`) BİLEREK dışındadır: devletin doğuşunu hazırlar (Ahomların yola çıkışı) ya da çöküşünü anlatır (Tibet'in beyliklere bölünmesi). Madde yine o devletin sekmesine iner; alan yoksa pencere dışı madde inmez. Künye günü yanlışsa bu alanla örtülmez, künye düzeltilir.

**`es_madde: "m-000123"`** (19 Aralık 2026): `KRONOLOJI_*` maddesi, ana listede (`OLAYLAR*`) zaten bulunan olayı anlatır; değer o maddenin `kimlik`idir. Yalnız okuma: `arac/devletsiz_olc.js` eşi devlete bağlı maddeyi devletsiz saymaz; site davranışı değişmez. Tarih çelişkisini çözmez (ilk vaka: Lahsa 1547 ve 1553, eşi 1550).

### 🆕 Üç skala: `onem` · `bolge_onem` · `dunya` ve `puan_s:"v2"` damgası *(Emre, 10 Kasım 2026 · KRON-ALAN-1108)*

Her kronoloji maddesi üç ayrı önem puanı (1-5) taşıyabilir: **`onem`** olayın kendi devleti/bağlamı için ağırlığı · **`bolge_onem`** 🆕 olayın *ilgili devletleri (taraflar) ve bölgedeki komşu/yakın devletler* için ağırlığı (Macaristan'daki olay Polonya/Sırbistan/Avusturya için önemli, Çin için değil) · **`dunya`** bütün dünya için ağırlığı. Rubrik: `denetim/KRON-ALAN-1108/RUBRIK-3-SKALA.md`. Mantık: `dunya ≥ 4` ise `bolge_onem ≥ 4`; `dunya > bolge_onem` olmaz. `bolge_onem` ESKİ `bolge` alanıyla (dis olayların Osmanlı'ya yakınlığı) karışmasın; ikisi ayrı.

**`puan_s:"v2"` = bu maddenin puanı 10 Kasım 2026 üç-skala rubriğiyle verildi:** o parti `bolge_onem`'i ve o anda BOŞ olan `onem`/`dunya`'yı yazdı (iki bağımsız Sonnet puanlayıcı, ayrılıkta üçüncünün medyanı: 2.921 madde). **`puan_s` olmayan maddenin `onem`/`dunya`'sı ESKİ ölçekle yazılmıştır** (dosya başına farklı kalibrasyon; pilotta eski etiketle yeni puanlayıcı tam uyumu %44/%55) ve `bolge_onem`'i yoktur. Yeni hafta gözden geçirme: `denetim/KRON-ALAN-1108/PUAN-GOZDEN-GECIR.md`. 🔴 Yeni madde yazan, rubriğe göre üçünü de yazar; puanlayan `puan_s` değerini rubrik sürümüyle günceller.

### 🆕 Arkeoloji alanları — `kaynak_turu` · `aralik` *(Emre, 18 Ekim 2026 · tam kural: `denetim/ARKEOLOJI-KATMANI-SARTNAME-1018.md`)*

Arkeolojik tarihlemeyle ortaya çıkan devlet/şehir/olay maddesi `etiket:["arkeoloji"]` (arayüz süzgeci) **ve** `kaynak_turu:"arkeoloji"` (kural tetikleyici) taşır. Alan yoksa `kaynak_turu` = `"yazili"`.

| Alan | Anlamı |
|---|---|
| `kaynak_turu` | `"arkeoloji"` \| `"yazili"` |
| `aralik` | `{ bas, son, guven, tur }` — kaynağın verdiği iki uç (astronomik ISO, `bas` daha eski; MÖ N → `-(N-1)`), `guven` (`"95.4"`·`"68.2"`·`"toplam"`·`"belirsiz"` — verilmediyse `belirsiz`, uydurulmaz), `tur` (`kalibre-14C`·`ham-14C`·`tabaka-donem`·`donem-toplami`·`yerlesim-suresi`·`tipolojik`·`termolum`) |
| `t` | **ORTA NOKTA**: `orta_MÖ = ⌊(A+B)/2⌋` (MÖ sayılarıyla; yarım yıl → daha geç yıl), `t = -(orta_MÖ-1)`, ay-gün hep `-01-01`. 5-6 haneli yıl geçerlidir (`-12154`) |
| `kesinlik` | yarı genişliğe göre: ≤5 `yil` · ≤50 `onyil` · ≤500 `yuzyil` · >500 `binyil` (🆕 değer). Kaynaktan ince yazılamaz |
| `gun` | insan-okunur, ör. `"MÖ 9745–9314 arası (orta nokta MÖ 9529)"` |
| `ic_not_d` | «ARALIK→ORTA NOKTA: …» beyanı zorunlu |

**Orta nokta yalnız OLUŞ ZAMANI belirsizliğine** uygulanır. `tur:"donem-toplami"`/`"yerlesim-suresi"` (sürenin kendisi) ⇒ orta nokta ALINMAZ, `t` = en eski uç (alt sınır). Tek değerli kaynak («yaklaşık MÖ 7100») ⇒ `aralik` yazılmaz, `ic_not_d`'de «TEK DEĞER» beyanı. İki kaynak çelişirse tek kaynak seçilir, ikisinin ortası alınmaz. `ham-14C` ⇒ yazılmaz (kalibrasyon bu atlasın işi değil). Denetim: `py arac/arkeoloji_denetle.py [dosya…]`. Yerleşim/künye eşleniği: şartname §2.2-2.3 (`girdi.py BILINEN_ALANLAR` motor tuzu → HAVVA koşusu sonrası).

### `k:` — tam sözlük (31 Temmuz ölçümü, 985 madde)

```
fetih 229 · siyaset 157 · savas 151 · kayip 143 · antlasma 75 · diger 45
ayaklanma 32 · kultur 23 · bilim 20 · diplomasi 13 · taht 12 · isyan 12
ekonomi 10 · kusatma 9 · idari 9 · sefer 9 · darbe 9 · kesif 7 · reform 6
vassal 4 · kanun 3 · kurulus 2 · evlilik 2 · sadrazam 2 · ittifak 1
```

🔴 **Bu satır eskiden DOKUZ değer sayıyordu, veride 25 vardı.** Yani belge
"ihlal" gösteriyordu, gerçekte **belge geriydi.** Buna dayanarak "sözlük dışı
`k:`" denetimi yazılsaydı **110 yanlış pozitif** verirdi.

`k:` iki yerde birden kullanılır (`js/app.js:1235` ve `:1603`): hem CSS sınıf
adı hem kullanıcıya gösterilen kategori metni. Tanımsız değer **hata vermez**,
nötr renge düşer — 237 madde (%24) liste renginden, 261 madde (%26,5) rozet
renginden bu yolla mahrumdu. Düzeltildi.

⚠️ İki bilinçli karar:
- **`diger` (45) BİLEREK renksiz** — gerçek kategori değil, karışık torba.
  Nötr kenar onun için doğru gösterim.
- **`ayaklanma` (32) ile `isyan` (12) aynı kavramın iki yazımı.** Şimdilik aynı
  rengi paylaşıyorlar; veri tarafındaki birleştirme `YAPILACAKLAR.md`'de.
  📌 CSS eskiden yalnız `isyan`ı tanıyordu — yani **arayüz azınlıkta olan yazımı
  biliyordu.** Veriyle arayüzün ayrı zamanlarda ayrı sözlüklerle büyüdüğünün
  en keskin delili buydu.

**Değişmez 2:** haritadaki her kırılmanın ±30 gün içinde bir maddesi olmalı.

---

## `olay_id` — toprak değişimini maddesine bağlayan kimlik *(Emre, 25 Aralık 2026 · veritabanı reformu, karar 5)*

`s:` · `d:` · `v:` · `isg:` dönem nesnesine yazılır. Değeri, o değişimi anlatan kronoloji maddesinin
değişmez `kimlik`idir (`m-000123`; maddeye kimliği `arac/kronoloji_kimlik.js` verir).

```js
// SKALER — dönemin `f:` kırılmasını bağlar (olağan hâl)
s:[{f:"1878-07-13", t:"1908-10-05", d:"x", olay_id:"m-000123"}]
// NESNE — uçlar ayrı; `t` yalnız ardından dönem gelmiyorsa gerekir
isg:[{f:"1918-11-13", t:"1918-12-01", d:"x", olay_id:{f:"m-000123", t:"m-000456"}}]
```

| Kural | |
|---|---|
| Kimde zorunlu | **Yalnız yeni kırılmada:** taban commit'te (`693126fc9`, 26 Aralık 2026) o yerleşimde o gün hiç dönem ucu yoksa. Yeni yerleşimin bütün kırılmaları yenidir. UFUK damgaları kırılma sayılmaz |
| Eskiler | ±30 gün kuralıyla kalır; **geriye dönük eşleme yapılmaz** |
| Aynı gün iki uç | Biten dönemin `t`si ile başlayan dönemin `f`si tek kırılmadır; `olay_id`yi birinin taşıması yeter |
| Sınanan | biçim · kimlik var mı · Değişmez 2 evreninde mi (`olaylar*`/`kronoloji_sinir*`) · madde günü kırılmaya ±30 gün mü. Yazılmış her `olay_id` sınanır, eski kayıtta da |
| Düzey | **Uyarı.** `py arac/olay_id_denetle.py` (`--sinav` öz sınav). Kapıya ve `denetle.py`ye bağlı değil |
| Değişmez 2 | **Aynen sürer.** `olay_id` ±30 gün koşulunun yerine geçmez, onu gevşetmez |

⚠️ `girdi.py` `olay_id`yi henüz tanımıyor: alan yazılınca yükleyici «`s.olay_id` BILINEN_ALANLAR'da yok»
uyarısı basar (zararsız; çıkış kodunu değiştirmez). `girdi.py` motor tuzunda olduğu için kayıt, koşu
sürmezken ayrıca yapılır.

---

## `data/devletler.js` — devletler dizini

```js
{ id:"bizans", ad:"Bizans (Doğu Roma) İmparatorluğu", tur:"imparatorluk",
  bolge:"anadolu-balkan", f:"330-05-11", t:"1461-08-15",
  baskent:"Konstantinopolis", ozet:"1-2 cümlelik tanım.",
  kronoloji:[
    { t:"1204-04-13", tur:"bolunme", b:"IV. Haçlı Seferi İstanbul'u yağmaladı" },
    { t:"1453-05-29", tur:"son",     b:"İstanbul'un fethi; imparatorluk sona erdi" }
  ] },
```

| Alan | Anlamı |
|---|---|
| `id` | Benzersiz anahtar, küçük harf + tire. **Değiştirilmez** — bağlantıları kırar |
| `tur` | `imparatorluk` \| `krallik` \| `prenslik` \| `dukalik` \| `cumhuriyet` \| `hanlik` \| `beylik` \| `devlet` \| `sultanlik` \| `ocaklik` \| `hanedanlik` \| `isyan` \| `gecici-isgal` \| `gecici-hukumet` \| `federasyon` \| `sehzadelik` \| `ulke` \| `eyalet` 🆕 (M-3555, Emre) \| `mutasarriflik` 🆕 (M-3555, Emre — atanmış, uluslararası garantili özerk sancak; hanedan/prenslik DEĞİL) |
| `bolge` | Kapalı sözlük — `anadolu`, `balkanlar`, `orta-avrupa`, `bati-avrupa`, `kuzey-avrupa`, `dogu-avrupa`, `italya`, `iberya`, `kafkasya`, `iran`, `mezopotamya`, `suriye-filistin`, `arabistan`, `kuzey-afrika`, `misir-sudan`, `dogu-afrika`, `bati-afrika`, `orta-afrika`, `guney-afrika`, `orta-asya`, `guney-asya`, `dogu-asya`, `guneydogu-asya`, `sibirya-bozkir`, `kuzey-amerika`, `orta-amerika`, `guney-amerika`, `okyanusya` |
| `f` / `t` | Varlık aralığı. Gün bilinmiyorsa `YYYY-01-01`. 1923 sonrası süren devletlerde `t:"1923-10-29"` ve `ozet`te not |
| `ad_donem` | 27 Aralık 2026 (post-it #506 #518 #522 #528) · İSTEĞE BAĞLI · dönemli ad: `[{f, t, ad, kaynak}]`. `ad` künyenin genel adı olarak kalır; harita etiketi, işgal/tanınmayan lejantı ve yer araması o güne düşen dilimin adını yazar (`js/app.js` `etiketAdiTarihte`, `devletAdi(id, gun)`). `t` yoksa künyenin sonuna dek. Dilimler çakışmaz; günler kaynaklıdır, kaynaksız dilim yazılmaz. Seçim ve okunmayan kaynaklar `ad_donem_not`ta. `kronoloji:`den hemen önce yazılır |
| `birlik` | 2 Ocak 2027 (post-it #784) · İSTEĞE BAĞLI · iki devletin tek ülke gösterildiği dönem: `[{f, t, ortak, yari, ortak_yari, kaynak}]`. Kaydın gövdesi o aralıkta `ortak` künyenin rengini ve adını taşır, iki gövde ayrı kalır, aralarına ince çizgi çizilir; gövdeye tıklayınca `yari` / `ortak_yari` yazar (`js/app.js` `birlikGunde`). Yalnız sitede uygulanır, koşu istemez |
| `kronoloji[].tur` | `kurulus` \| `hukumdar` \| `toprak-kazanc` \| `toprak-kayip` \| `savas` \| `antlasma` \| `bolunme` \| `birlesme` \| `ittifak` \| `isyan` \| `isgal` \| `son` |
| `kronoloji[].b` | **Kısa başlık, tek satır.** Burası bir dizindir, `olaylar*.js` değil |
| `kronoloji[].kaynak` | 🆕 **4 Eylül 2026.** Maddenin dayanağı — TDV slug'ı ya da tam akademik künye; bulunamadıysa `bulunamadı` diye **yazılır**. **İSTEĞE BAĞLI ve iki katmanlı:** 4 Eylül öncesi 1980 maddede YOK, sonraki maddelerde VAR. ⇒ `kaynak` taşıyan bir madde *"kaynağı ölçülmüş"* demektir; taşımayan *"ölçülmemiş"*, **"kaynaksız" değil.** Bu ayrım kasıtlı: `§4`ün kırmızı çizgisi ancak veriye inen bir alanla `if`'lenebilir |

### 🔜 Planlanan alan
```js
harita:"avusturya",   // uret_petek.py BOYALAR karşılığı; yoksa alan hiç yazılmaz
```

### 🆕 `kesinlik:` İKİ BİÇİM ALIR *(karar: 1.MURAT, 2 Eylül 2026)*

```js
kesinlik:"ay"                    // SKALER — kaydın tamamı için geçerli
kesinlik:{ f:"gun", t:"ay" }     // NESNE  — dönemin UÇLARI ayrı hassasiyette
```
Değerler değişmedi: `gun · ay · yil · onyil · yuzyil · belirsiz`.

🔴 **Niçin gerekti** — PAKET-0037'nin ölçtüğü vaka (Vidin): *"bir dönemin
iki ucu farklı hassasiyette olabiliyor, tek alan yetmiyor."* Vidin'in
Avusturya dönemi **Ekim 1689'da** başlıyor (TDV ay veriyor, gün vermiyor)
ama **1690-09-09'da** biterken gün belli.

**KURALLAR**
```
① SKALER VARSAYILAN. Uçlar aynı hassasiyetteyse nesne YAZILMAZ —
   gereksiz yapı veriyi okunmaz yapar.
② NESNE yalnız uçlar AYRIŞTIĞINDA, ve ayrıştığı `kaynak:`ta belli olsun.
③ 🔴 OKUYUCU HER İKİ BİÇİMİ DE KABUL ETMELİ.
   Tek biçim varsayan bir ayrıştırıcı ötekini **sessizce atlar** — ve bu
   projede tam bu desen ısırdı: `§7` *"app.js süzgeci ada değil BİÇİME
   bağlıydı — yeni yamaların biçimi tanınmadı, İKİSİ DE ELENDİ."*
   ⇒ ③ bir öneri değil ŞART.
```

#### 🔴 `kesinlik`İN SINIRI — *"ne kadar kesin"* der, *"biliyor muyuz"* DEMEZ

*(2 Eylül 2026, `bk:` kolunda ölçülerek çıktı)*

Bir tarih bulunamadığında `kesinlik:"yil"` yazıp **yaklaşık bir aralık
uydurmak** cazip görünür. **Yasak.** Ayrımı bir örnek çifti veriyor:

```
🟢 MEŞRU — ŞIRNAK   kur:"1891-01-01" · kesinlik:"belirsiz"
   Kaynak ŞIRNAK HAKKINDA konuşuyor: "XIX. yüzyılın sonlarına doğru bir
   KÖY ADI olarak geçmektedir (Cuinet)."
   ⇒ 🔴 1891'İN NEYİN SINIRI OLDUĞU YAZILMALIDIR — iki ayrı nicelik var:
     · **KURULUŞ için 1891 ÜST SINIRDIR:** "en geç 1891'de vardı".
       Daha ÖNCE kurulmuş olabilir ve kaynak bunu DIŞLAMIYOR.
     · **HARİTADA GÖRÜNME günü için 1891 ALT SINIRDIR:** daha erken
       gösteremeyiz, çünkü tanık yok.
     Dayanağı o cümledir — ama hangi niceliğin sınırı olduğu da yazılır.

🔴 BURADAN ÇIKAN KURAL — İLK ANILIŞTAN `kur:` TÜRETİLMEZ
   *(10 Ekim 2026, KASA ölçtü — K1 Mezopotamya yazım turu)*
   `kur:` bir KURULUŞ iddiasıdır ve örtük olarak **"öncesi yok"** der.
   İlk anılış ise yalnız **"bu tarihte vardı"** der. İkisi aynı şey değil:
   ilk anılış kuruluşun ÜST sınırıdır, kuruluşun KENDİSİ değildir.
   ⇒ Elinde yalnız ilk anılış varsa: `f:` o tarihtir (harita o gün
     başlar), `kur:` YAZILMAZ; "en geç" beyanı `ic_not`a girer.
   ⚠️ MÖ evreninde HER şehrin bir ilk anılışı var. Bu kural yazılmadan,
     ilk anılışları `kur:`a çeviren bir yazım binlerce yanlış kuruluş
     tarihi üretir — ve hepsi birbiriyle TUTARLI olacağı için hiçbir
     kapı yakalamaz.
   🟢 İSTİSNA — ATLAS YERLEŞİMİNDE GÖRÜNME ALT SINIRI *(Emre kararı, 14 Ekim 2026)*
     Motor bir yerleşimin VAR OLDUĞU dönemi YALNIZ `kur:`dan okur (`petek_epok`;
     Değişmez 1 `kur:` öncesini atlar, 5a `kur:` öncesi dönemi affetmez). Yani `f:`yi
     ileri alıp `kur:` yazmamak sahipsiz delik üretir. Bu yüzden `yerlesimler*.js`te
     yalnız ilk anılış varsa **ŞIRNAK KALIBI** uygulanır:
       `kur:` = ilk yazılı tanık · `kesinlik:` tanığın hassasiyeti ·
       `neden:` "kur: KURULUŞ DEĞİL, İLK YAZILI TANIK — görünme için ALT SINIR" + kaynak.
     Kalıp, beyanı ZORUNLU kılarak 10 Ekim kuralının korktuğu sessiz yanlışı önler:
     `kur:` alanı iki anlam taşır, hangisi olduğu `neden:`de yazar.
     ⛔ Kalıp UYGULANMAZ: (a) "tanık yok" değil "ölçülemedi" ise (kaynak okunamadı —
     Şibînülkûm) · (b) atlas noktası bir BÖLGEYİ ya da ADAYI temsil ediyorsa (Sisam,
     Kabiliye, Fizan) · (c) atlasta zaten kaynaklı bir `kur:` varsa ve yeni tanık onu
     çürütmüyorsa (Kesela). İlk uygulama: 28 şehir, `denetim/SEHIR-TARIHCE-OSM-1014/ATLAS-BASLANGIC.md`.
   📌 Aynı ailenin veri yüzü aynı gün ölçüldü: *"by the reign of
     Adad-nīrārī III (810–783)"* tanığından **-810** alınmıştı; güvenli
     sınır **-783**'tü. Orada aralığın yanlış UCU, burada sınırın yanlış
     YÖNÜ. **Bir sayı, niceliği ve yönü yazılmadan anlamsızdır.**

🔴 YASAK — bir başkentin `f`/`t`sini HÜKÜMDARIN saltanatından türetmek
   Kaynak hükümdarın saltanatı hakkında konuşuyor, BAŞKENT hakkında
   HİÇBİR ŞEY söylemiyor.
   ⇒ Türetilen tarihin dayanağı YOK, yalnız bir ÇAĞRIŞIM var.
```

⇒ **KURAL: bir alt sınır, TARİHLENEN ŞEY hakkındaki bir kaynak
cümlesinden gelmelidir.** Komşu bir olgudan çağrışımla türetilen tarih,
`kesinlik:` alanıyla bile dürüst olmaz — çünkü alan **hassasiyeti**
bildirir, **dayanağın yokluğunu** değil.

📌 Ve dayanak yoksa doğru cevap bir alan değil, **kaydı yazmamaktır** —
ve *"arandı, bulunamadı"* diye kaydetmektir. (`CLAUDE.md §7.1 ④`:
*bulamadığını `bulunamadı` diye yaz, boş bırakma.*)

⚠️ Ve *"bulunamadı"*nın kendisi ikiye ayrılır; **aynı kovaya konmaz**:
```
EKSİK VERİ        kaynak konuyu anlatıyor ama TARİHİ vermiyor
                  (TDV `eretna` · `candar`: başkent var, geçiş tarihi yok)
KAVRAM YOK        kaynak o kavramı HİÇ kullanmıyor
                  (TDV `celayirliler`: hiçbir şehri başkent diye anmıyor)
```
İkincisi *"eksik"* değil **farklı bir tarih yazımıdır**. Karıştırılırsa bir
gün biri *"eksik, tamamlayalım"* deyip kaynağın söylemediğini yazar.

### 🆕 `v:[{… himaye:true}]` — ÜÇÜNCÜ GÖRSEL KADEME *(EMRE'nin kararı, 2 Eylül 2026)*

Emre'nin kendi ifadesiyle:
> *"Himaye ince Osmanlı kırmızısı şerit ile o ülke topraklarını çevreleyen
> bir yapı olarak görülsün, iç bölge ülkenin kendi rengi olacak."*
> *"Mohaç sonrası Macaristan himaye olsun — Macaristan etrafını Osmanlı
> kırmızısı ile çevreleyelim, iç bölge kendi rengi olsun."*

```js
v:[{ f:"1526-08-29", t:"1541-08-29",
     k:"Macaristan (Zapolya vasal krallığı)", himaye:true }]
```

**NİÇİN YENİ BİR ÜST ALAN DEĞİL:** himaye bir tâbilik **cinsidir**, ayrı bir
sahiplik ekseni değil. Ayrı bir `h:` alanı açmak motoru, `app.js`i ve
`denetle.py`yi baştan aşağı ikizlerdi. Ölçüldü — `v:` dönemleri bugün
`f · t · k · enklav` taşıyor, **155 dönem · 33 ayrık `k:` etiketi**; bir
boole eklemek 155 kaydın hiçbirini bozmuyor.

**KURALLAR**
```
① `himaye` YOKSA bugünkü davranış — düz tâbi tonu. 155 kayıt DEĞİŞMEZ.
② `himaye:true` ⇒ ÜÇÜNCÜ kademe: iç dolgu devletin KENDİ rengi,
   çevresi ince Osmanlı kırmızısı ŞERİT.
③ 🔴 TARAMA DESENİ KULLANILMAZ. Tarama bu projede ZATEN İŞGAL demek
   (`app.js:970 isgalDesenleriKur`, 83 kayıt). Aynı deseni himayeye de
   vermek iki ayrı siyasî durumu tek görsele bindirirdi — bu, kararı
   destekleyen üç ölçülü gerekçeden biriydi.
④ `k:` etiketi DURUYOR — himaye bir CİNS, `k:` ise o bağın ADI.
   İkisi ayrı soruya cevap verir.
```

⚠️ **AD ÇAKIŞMASI ÖLÇÜLDÜ, VARSAYILMADI:** `himaye` · `bag` · `tabiyet` ·
`kademe` dördü de `BILINEN_ALANLAR`da yoktu; `tur` **kullanımda**
(yerleşim türü) olduğu için elendi. Aynı gün `baskent` adı iki eksende
çakıştığı için reddedilmişti — o hata tekrarlanmadı.

📌 Ve veri **zaten hazır**: `"Macaristan (Zapolya vasal krallığı)"`
etiketiyle **5 kayıt** duruyor. Eksik olan sahiplik değil, **kademe.**

---

### `tabi:` — ZAMANLI TÂBİLİK *(CANLI veri · TÜKETİCİSİ YOK)*

```js
tabi:[{ f:"1475-06-06", t:"1774-07-21", ust:"osmanli" }]
```
| alan | ne |
|---|---|
| `f` | tâbiliğin BAŞLADIĞI gün (ISO) |
| `t` | tâbiliğin BİTTİĞİ gün — **bir SINIR, bir "yıkılış" değil** |
| `ust` | ÜST devletin `id:`i — `data/devletler.js`te var olan bir kimlik |
| `yazi` | *(isteğe bağlı, POSTIT-178)* etikette "<üst>'e tâbi" yerine bu yazı ("Moğol vesayeti"). `ust` yoksa yalnız ETİKET: gövde rengi değişmez |

**ÖLÇÜLEN KULLANIM (11 Ekim 2026):** **17 kayıt / 16 künye.** Bir künye birden
çok dilim taşıyabilir (`dulkadir` · `misir-kavalali` · `karadag` ikişer).
`ust` değerleri: `osmanli` 15 · **`rusya` 1** (`don-kazak`) ·
**`fransa-cumhuriyet` 1** (`tunus-beyligi-fransiz`).

🔴 **TÜKETİCİSİ YOK — ve bu, "çağıranı olmayan kapı"nın VERİ YÜZÜDÜR.**
Ölçüldü: `arac/*.py`de 0, `js/app.js`te 0 okuyucu (her iki dosyadaki "tabi"
isabetleri Türkçe kelime ya da `v:` alanı hakkında). ⇒ 17 kayıt yazılmış,
**hiçbir şey okumuyor.**
📌 Ve bu, ölü bir kapıdan KÖTÜDÜR: ölü kapı hiçbir şey yapmaz, **ölü bir
veri alanı ise bir şey YAPIYOR GİBİ GÖRÜNÜR.** Birisi 17 tâbilik kaydını
"haritada çizilecek" inancıyla yazdı. Yazılmış ama okunmayan veri, eksik
veriden daha tehlikelidir: eksikliği bir denetim bulur, **sahte dolgunluğu
hiçbir denetim aramaz.**
⚠️ Bu alan `BILINEN_ALANLAR`a eklenirken `v:` ile KARIŞTIRILMAMALI:
`v:` HARİTA BOYASIDIR (motor okur, tâbi rengini çizer) · `tabi:` ise
**İLİŞKİNİN KÜNYESİ** (kim kime, hangi tarihler arası). Biri boyar, öteki
beyan eder; ikisi aynı olguyu ayrı eksende tutar.

🟢 **BEKLENEN TÜKETİCİSİ ADIYLA BELLİ: Emre'nin K1 kararı** (10 Ekim 2026):
> *"yabancı devletlere de tâbilik çizilsin ve tâbilik etiketi ile belirtilsin,
> 'Fransa'ya tâbi' şeklinde, ve rengi bir tık açık renk olsun tâbi olunan
> devletten."*
⇒ K1'in veri katmanı **ZATEN VAR** ve `don-kazak → rusya` ile
`tunus-beyligi-fransiz → fransa-cumhuriyet` tam olarak K1'in istediği
**yabancı→yabancı** hâlidir. Eksik olan veri değil, **okuyucu**: ① motorun
`ust`u okuyup tâbi rengini üst devletin renginden türetmesi ② ön yüzün
etiketi basması. İkisi de ayrı iş, ikisi de yazılmadı.
🔴 Yeni tâbilik yazarken: `t` bir **ÜST SINIR**tır ("en geç bu gün bitti"),
ömür sonu DEĞİL — `kur:` maddesindeki yön hatasının aynısına düşülmesin.

---

### `taninma:` — TANINMAYAN FİİLÎ DEVLET *(Emre, 18 Aralık 2026 · post-it #260)*

```js
taninma:[{ durum:"taninmadi", hukuki:"moldova", f:"1991-08-27", kaynak:"AİHM Ilaşcu (2004) § 3" }]
```
| alan | ne |
|---|---|
| `durum` | `taninmadi` (hiçbir BM üyesi tanımıyor) \| `kismi` (tanıyanlar BM üyelerinin yarısından az) |
| `hukuki` | toprağın hukuken ait olduğu devletin `id`i; ömrü dilimin tamamını örtmeli. Aidiyet tartışmalıysa yazılmaz ve `ic_not` "hukuki alanı bilerek boş: …" der |
| `f` / `t` | dilimin ilk günü (dahil) / bitişi (hariç). `t` yoksa künye de açık uçlu olmalı |
| `kaynak` | zorunlu; okunmayan kaynak `ic_not`ta "okunmadı" diye yazılır |
| `ic_not` | isteğe bağlı |

- **Ölçüt FİİLÎ durumdur** (Emre, 18 Aralık 2026): toprağını fiilen yöneten ya da başka devletin himaye ettiği
  parça kendi rengiyle boyanır. `taninma:` boyayı değiştirmez; BM üyesi olmayan ve üyelerin yarısından azının
  tanıdığı böyle devletlere (1945 sonrası) yazılır. Toprağını fiilen yönetmeyen "gölge" devlete yazılmaz.
- Dizi `tabi:` gibi zamanlıdır: durum ya da hukukî sahip değişince yeni dilim açılır, dilimler çakışmaz.
- **Okuyan:** `js/app.js` `taninmaYazisi` (etikete "tanınmıyor" / "kısmen tanınıyor") ve `taninmayanKenarGuncelle` (kesikli sınır).
  Motor okumaz, koşu gerektirmez. **Denetleyen:** `arac/denetle.py` Değişmez 4t.

### 🆕 `bk:` — ZAMANLI BAŞKENT *(karar: 1.MURAT, 2 Eylül 2026)*

```js
bk:[{ f:"1501-01-01", t:"1548-01-01", ad:"Tebriz"  },
    { f:"1548-01-01", t:"1598-01-01", ad:"Kazvin"  },
    { f:"1598-01-01", t:"1736-01-01", ad:"İsfahan" }]
```

🔴 **NİÇİN GEREKTİ — `baskent:` bir DİZİYİ TEK DİZGİYE sıkıştırmış.** Ölçüldü:
```
438 künyenin 437'sinde `baskent` var · DİZİ olan: 0 · hepsi DÜZ METİN
safevi → "Tebriz → Kazvin → İsfahan"      ← üç başkent, bir dizgi, SIFIR tarih
```
Bilgi **orada duruyor** ama makine ona **soru soramıyor.** Bu, `CLAUDE.md
§11`in on birinci kusur sınıfı: *doğru öğrenilmiş bir bilginin, makinenin
göremeyeceği yere yazılması.* Sınavı tek soru: **bunu bir `if` ile
sorabiliyor muyum?** `"Tebriz → Kazvin → İsfahan"` için cevap hayır.

**Ve iki paketi birden tıkıyordu** (`parti-0004/H-0011` · `parti-0002/H-0008`,
"başkent yıldızı" özelliği): şehrin haritadaki noktası **yalnız o tarihte
başkentken** yıldıza dönüşecek — bunun için zaman penceresi şart.

**KURALLAR**
```
① `baskent:` KALIYOR — 437 kayıt bozulmaz, insan okunur özet olarak durur
② `bk:` OPSİYONEL ve kademeli doldurulur; olmayan künyede yıldız çizilmez
③ 🔴 MOTOR VE ARAYÜZ `baskent:` DİZGİSİNİ ASLA AYRIŞTIRMAZ.
   Okunacak tek alan `bk:`. Ok işaretli dizgiyi bölmek, dersi serbest
   metinden geri kazanmaya çalışmaktır — ve bu proje onu üç kez denedi,
   üçünde de ayrıştırıcı sessizce yanıldı (girdi.py tek tırnak · bagla.py
   CRLF · renkler.py regex). ⇒ Veri zaten bir yapıda yoksa, ONU YAZ.
④ `ad` alanı bir YERLEŞİM ADIDIR ve `yerlesimler*.js`teki `ad` ile
   BİREBİR eşleşmelidir — yıldız o noktaya konacak.
   ⚠️ Eşleşmeyen ad SESSİZ BAŞARISIZLIKTIR: yıldız hiç çizilmez, hata
   da vermez.
   🔴 **NÖBETÇİ ARTIK BORÇ DEĞİL ÖN ŞART** *(2 Eylül, OPUS HAZIR KITA
   106'nın sorusu üzerine):* `arac/_bk_nobetci.py` — her `bk[].ad`ın bir
   yerleşimle eşleşip eşleşmediğini sorar, eşleşmeyenleri **adıyla**
   basar. **`bk:` yazımı bu nöbetçiden ÖNCE başlamaz.**
   **Niçin ön şart oldu:** ölçüldü — çok-başkentli 91 künyenin
   adaylarından **42'sinin atlasta noktası yok**, ve aralarında Iaşi ·
   Buda · Pozsony · Smederevo · Skopje · Larende gibi **atlasın
   konusunun tam ortasındaki** yerler var.
   ⇒ Karar: bu künyelere `bk:` **YAZILIR** (veri doğru; bir görüntü
   kısıtı veriye hükmedemez — `pencere_disi` emsali: *"araştırılmış
   doğru veriyi silmek, onu yeniden araştırmaktan pahalıdır"*), **ama
   nöbetçi o 42'yi listeler.**
   📌 ***Sessizlik zararlı değildir; KAYITSIZ sessizlik zararlıdır.***
   Nöbetçinin listesi aynı zamanda nokta yazacak oturumun iş sırasıdır.

⑤ 🟡 **AD EŞLEME BİR SÜZGEÇ İŞİ DEĞİL, SÖZLÜK İŞİDİR** — ölçüldü.
   İki bağımsız süzgeç denendi ve ikisi de yetmedi:
   ```
   salt ad benzerliği   Sa'da(Yemen)→Sayda(Lübnan) · Vlorë→Vellore(Hindistan)
                        · Birgu(Malta)→Birgi(Aydın)          YANLIŞ KABUL
   + coğrafî sınav      Diyarbekir→Diyarbakır                YANLIŞ RED
                        Bianjing→Tiencin (ikisi de Çin'de)   YETERSİZ AYIRT
   ```
   🔴 Ve `Diyarbekir/Diyarbakır` **üç ayrı alette, üç ayrı yönde** ısırdı
   (koridor ağında 4 kenar kopardı · birinci süzgeç yanlış kabul etti ·
   ikincisi yanlış reddetti). Tesadüf değil, **işaret.**
   🔜 Çare bir eşanlamlı sözlüğü (`data/ad_esanlam.js`) — üç aleti birden
   düzeltir. Ayrı kalem, **kaydedildi**, açılmadı.
   ✅ **Yazıldı (10 Kasım 2026, Emre kararı):** alias VERİDE tutulur — `data/ad_esanlam.js` `esanlam`
   (anahtar = atlas adı, değer = öteki yazımlar; `kaynak` bölümü dayanağı). Yerleşime `diger_ad` alanı AÇILMAZ.
   Okuyanlar: `arac/ad_esanlam.py` (tek otorite) · `silsile_olc.py` · `once1281_envanter.py` · `_bk_nobetci.py`.
⑤ Dönemler çakışmaz, ters olmaz, sıfır uzunlukta olmaz — `d:`/`s:` ile
   aynı disiplin.
```
📌 Ve `f`/`t`, künyenin kendi `f`/`t` aralığının DIŞINA çıkamaz: bir devlet
var olmadığı tarihte başkenti olamaz. Bu, `Değişmez 4` ailesinin başkent
tarafı — nöbetçi yazılırken aynı kovaya girer.

---

## Ardıllık — `data/devlet_ardil.js` (`window.DEVLET_ARDIL`) *(17 Aralık 2026, Emre)*

Bir devletin son kronoloji maddesinden ileri gidilirken "ardılına geçilsin mi?" sorusunu besler
(`js/app.js` `ARDIL_SOR`). Motor okumaz, haritayı etkilemez.

```js
{ onceki:"roma-kralligi", ardil:["roma-cumhuriyeti"], kaynak:"Livius 2.1 (gelenek)" }
```

| alan | ne |
|---|---|
| `onceki` | `devletler.js` `id` (tek istisna: `"osmanli"`) |
| `ardil` | ardıl `id` dizisi; birden çoksa pencerede her biri ayrı düğme. Kronolojisi olmayan id gösterilmez |
| `kaynak` | ardıllığı gösteren kaynak (kaynak kuralı aynen) |

Yalnız **devamlılık** yazılır (aynı yapının adı/rejimi/hanedanı değişir, hukukî ardıllık ya da
bölünme). **Fetih ardıllık değildir** (Bizans → Osmanlı yazılmaz). Kaynağı bulunamayan ya da
tartışmalı çift yazılmaz; listede bekler. Ek devlet ya da bölge seçiliyken soru sorulmaz; Osmanlı
için sınır listenin ucu değil 29 Ekim 1923'tür.

---

## `arac/uret_petek.py` içindeki `BOYALAR` — devlet renkleri

```python
"venedik": ("Venedik", "#4a8a8f"),
#  id       görünen ad   hex renk
```

- `id`, `yerlesimler.js`'in `s:[{d:"..."}]` alanında kullanılan kimliktir
- Renk seçerken **komşularının rengine bakılır** — aynı sahnede yan yana duracak iki
  devlet birbirine yakın tonda olmamalı. Yorumlarda gerekçeler yazılıdır
- Kırmızı tonları **Osmanlı ailesine ayrılmıştır** (Fetret şehzade payları dahil);
  yabancı devlete kırmızı verilmez

---

## Diğer dosyalar

| Dosya | Dizi | İçerik |
|---|---|---|
| `data/padisahlar.js` | `PADISAHLAR` | 41 kayıt — 36 padişah + Fetret + ara dönemler; portre yolu |
| `data/kisiler.js` | `KISILER` | 247 kişi — bkz. `DURUM.md §e` (240'ı hükümdar/komutan, 5. boyut eksik) |
| `data/savaslar.js` | `SAVASLAR` (169), `ANTLASMALAR` (33), `SERILER` (16), `SEFERLER` (50) | Sefer güzergâhları menzil yollarına oturtulmuştur |
| `data/sehirler.js` | `SEHIRLER` | 62 şehir/kale kartı (yerleşim verisi 917 — index gerçeğin %7'si) |
| `data/devirler.js` | `DEVIRLER` | 🤖 üretilmiş — 11 antlaşmanın taralı devir alanı (`arac/uret_devirler.py`) |
| `data/kimlikler.js` | `KIMLIKLER` | Kimlik sözlüğü (`ETIKETLEME.md §5`) — arayüz henüz kullanmıyor |

### `SEFERLER` — hareket tipolojisi 🆕

Kullanıcının genel kuralı: *"sefer, geri çekilme, tahliye, kuşatma, bozgun,
muharebe… farklı emojiler üretebiliriz … aynı tarzda olmasın farklılıkları
olsun. kazançlı sefer ile bozgun sonuçlu seferin ayrı gösterimleri olsun."*

**İki AYRI eksen**, çünkü iki ayrı soru:

| Alan | Ne söyler | Görsel karşılığı |
|---|---|---|
| `tur` | hareketin **cinsi** | ok başı glifi + çizgi deseni + kalınlık |
| `sonuc` | hareketin **sonucu** | rozet: ▲ zafer (yeşil) · ▼ yenilgi (kırmızı) |

Böylece *kazançlı sefer* ile *bozgunla biten sefer* **aynı glifi** taşır ama
farklı okunur; *geri çekilme* ile *taarruz* ise **glif düzeyinde** ayrılır.

| `tur` | glif | çizgi | ne zaman |
|---|---|---|---|
| `sefer` *(varsayılan)* | ➤ | `[1.5,1.5]` | taarruz, ilerleyiş, klasik sefer |
| `cekilme` | ⇤ | `[5,4]` | geri çekilme, ricat |
| `tahliye` | ⇥ | `[5,4]` | kale/şehir boşaltma, garnizon çekilmesi |
| `akin` | ⇢ | `[1,2]` | akın, baskın — kalıcı işgal değil |
| `kusatma` | ⊗ | `[0.5,2]` | kuşatma (yön değil YER bildirir) |
| `deniz` | ⚓ | `[4,3]` | deniz harekâtı, donanma hareketi |
| `teslim` | ⇲ | `[2,3]` | idarî devir, donanma/kale teslimi |
| `seyahat` | ❖ | `[1,3]` | siyasî seyahat, ziyaret |
| `isyan` | ✹ | `[0.5,1.5]` | iç isyan — yön yok, yerinde |

```js
{ ad:"Belgrad garnizonunun çekilmesi", tur:"tahliye", sonuc:"yenilgi",
  taraf:"osmanli", f:"1867-04-06", t:"1867-04-06", yol:[[20.45,44.82],[22.5,43.3]] }
```

⚠️ **Geriye dönük uyumlu:** `tur`/`sonuc` yoksa eski davranış (dolu ok, kesikli
çizgi, rozetsiz) aynen sürer — mevcut 50 kaydın hiçbiri bozulmaz.

#### 🔴 Ara noktalar (`yol` içindeki istasyonlar) — YALNIZ KAYNAKLI (Emre kararı, 14 Ekim 2026)

Kutu 0073/H-0001 (Emre: *"şehirlerin üzerinden geçen bir hat ile çizilebilir … literatürde
bilgi bulursak bu bilgileri kullanmalıyız, bulamaz isek kabataslak çizebiliriz"*); karar
KARARLAR-1014 #39: **ara istasyon yalnız kaynağı olan seferlere yazılır.**

- `yol` dizisindeki uç noktalar (kaynak · hedef) dışındaki her nokta, kaynağın ADIYLA andığı
  bir konak/şehir/geçittir; kaynak alanı (`kaynak` ya da istasyon yanındaki yorum) onu söyler.
- Kaynaksız uzun oka "yerleşimlerden geçen şematik ara nokta" (`guzergah_kesinlik:"temsili"`)
  **YAZILMAZ.** Gerekçe: temsili istasyon okura gerçek bir güzergâh iddiası olarak okunur —
  beyansız yaklaşıklık beyanlı boşluktan kötüdür. Kaynaksız uzun ok bugünkü gibi iki uçlu,
  hafif kavisli (`js/sefer_ok.js` `seferKavisliYol`) kalır; kavis güzergâh iddiası değildir.
- Ölçüm (OK-0073 §5): 147 uzun parçanın 125'inde ±50 km'de ≥2 yerleşim var — bu sayı
  istasyon yazmanın gerekçesi DEĞİLDİR; yalnız literatür taramasının iş kuyruğudur.

⚠️ **`tur` başına AYRI KATMAN gerekiyor** ve sebebi teknik: MapLibre'de
`line-dasharray` veriyle sürülemeyen bir boya özelliği, yani tek katmanda
özellik başına farklı kesik deseni verilemez. `js/app.js` dokuz katmanı
`HAREKET` tablosundan döngüyle kuruyor; yeni tür eklemek **tek satır**.

## Üretilmiş dosyalar — 🤖 ELLE DÜZENLEME

| Dosya | Dizi | İçerik |
|---|---|---|
| `data/donemler.js` | `DONEMLER` | 424 dönem; delta kodlu, Osmanlı doğrudan + tâbi gövdeleri |
| `data/devletler_harita.js` | — | 97 devletin dönem gövdeleri |
| `data/bolgeler.js` | `BOLGELER` | 61 idari bölge sınırı |

Bunlar `py arac/uret_petek.py` ile üretilir. Elle yapılan değişiklik ilk üretimde
kaybolur.

---

## Kaynak seti

- **Donald Edgar Pitcher, _An Historical Geography of the Ottoman Empire_** — sınır
  çizimlerinin ana akademik referansı
- **İsmail Hâmi Danişmend, _İzahlı Osmanlı Tarihi Kronolojisi_** — olay akışının omurgası
- **TDV İslâm Ansiklopedisi** — olay detay metinleri ve İslâm dünyası için birincil kaynak
- Halil İnalcık külliyatı, Cambridge History of Turkey, Colin Imber — çapraz doğrulama
- **Elenenler:** blog, forum, ideolojik popüler tarih siteleri. Vikipedi yalnızca
  kaynağa ulaşma aracıdır, tek dayanak değildir.

## 🔴 `d:` ile `v:` ÇAKIŞABİLİR — ve çakışmada **`v:` KAZANIR**

```python
uret_petek.py:2681
    tabi     = v: dönemini kapsayanlar
    dogrudan = d: dönemini kapsayanlar  −  tabi      ← ÇIKARMA
```
Yani `d:` uzun Osmanlı hükümranlığını, `v:` onun **içine yuvalanmış** vasal
aralığı tutabilir. Bu bir kusur **değil**, kasıtlı bir konvansiyondur
(Şam · Trablusşam · Adana · Tarsus · Girit hepsi böyle).

⚠️ **VE İKİ YAZIM DA GEÇERLİ — aynı adada ikisi birden var:**
```
A biçimi   d: KESİLİYOR, araya v: giriyor      Hanya · Sfakia · Sitia
B biçimi   d: SÜREKLİ, v: içine YUVALANIYOR    Kandiye · Resmo
```
İkisi de motorda **aynı** sonucu verir (`− tabi`). Ama:

🔴 **`d:`yi `v:`den ÖNCE okuyan her alet B biçimini YANLIŞ ölçer.**
Ölçülmüş vaka (10 Ağustos 2026): bir oturum Girit'i ölçtü, kendi `sahip()`
işlevi `d:`yi önce okuduğu için Kandiye ve Resmo'yu *"OSMANLI"* saydı ve
**"ada ikiye bölünmüş"** diye raporladı. Koordinatör düzeltme kararı verdi.
Oturum kendi ölçümünü **üçüncü kez** koşturup çürüttü ve **DUR** dedi.
⇒ Düzeltme uygulansaydı **bozuk olmayan beş kayıt bozulacaktı** — ve
`denetle.py` temiz kalacağı için bir daha da anlaşılmayacaktı.
📌 `§11`in *"pencere dışı noktayı düzeltmek ihlali kapatır, GERÇEĞİ SİLER"*
vakasının aynısı.

⚠️ Ve `§8`in *"dönemler çakışmamalı"* kuralı **bu çifti kapsamaz** —
o kural **kategori içi** çakışmayı yasaklar (`d:` ile `d:`, `s:` ile `s:`).
`denetle.py` de böyle ölçüyor (*"0 kategori-içi çakışma"*) ve `d×v`
örtüşmesini ayrı bir bilgi satırında sayıyor.

🟢 **Bir alet yazarken kural:** sahiplik sorusu **her zaman** `v:` → `d:` →
`s:` sırasıyla sorulur. Ters sıra makul bir sayı üretir ve **sessizce
yanlıştır** — bu sınıfın en pahalı yanı budur.

---

## 🆕 `data/kaynakli_halka_*.js` — KAYNAKLI SAHİPLİK HALKASI *(13 Eylül 2026, Emre kararı · C-HALKA-ALTYAPI)*

Görev tanımı: `oturumlar/KAYNAKLI-HALKA-0913.md`. Bir kaynak bir yerin belli bir
tarihte bir devlete ait olduğunu **açıkça** söylüyorsa, o yer haritada o devletin
koyu/parlak renginde bir **halka** alır. Halka yalnız tanıklığın geçerli olduğu
tarihte görünür; tıklanınca kaynak, sayfa ve alıntı açılır.

🔴 **Bu veri atlasın dönem kaydı DEĞİLDİR.** `d:`/`v:`/`s:` dönemlerinden bağımsızdır
ve onlardan TÜRETİLMEZ (`CLAUDE.md §4` "atlas referans değildir"). Halka ile dolgu
çelişirse düzelecek olan **atlastır**; halka bir düzeltme listesi gibi okunur.

### Kayıt — bir kayıt = bir kaynağın bir tanıklığı
```js
{ id:"fp-tebriz-tdv",                 // benzersiz, dosya önekli (fp- · tk- …)
  yer:"Tebriz",                       // yerleşimin TAM `ad`ı — havuzda TEK eşleşme şart
  // yer_kon:[38.08, 46.29],          // yalnız atlas noktası YOKSA: [lat, lon]
  devlet:"osmanli",                   // devletler.js `id` · tek istisna: "osmanli" (atlas çekirdeği)
  tur:"dogrudan",                     // isteğe bağlı: dogrudan | tabi | isgal — kaynak ayırmıyorsa YAZILMAZ
  f:"1585-09-25", t:"1603-10-21",     // ARALIK … ya da:
  // tarih:"1590-01-01",              // NOKTA (tek tarihli tanıklık)
  kesinlik:"gun",                     // gun|ay|yil|onyil|yuzyil|belirsiz · skaler ya da {f,t}
  kaynak:{ ad:"TDV İslâm Ansiklopedisi, «Tebriz»",
           slug:"tebriz",             // TDV için · ya da
           sayfa:"582-583",           // basılı eser · ya da
           paragraf:"[53-54] · [58]", // pasaj aletinin ¶ numarası
           url:"…",                   // isteğe bağlı
           alinti:"… kısa alıntı …",
           alinti_ozet:true,          // alıntı kaynağın KENDİ cümlesi değil, rapordaki özetse ŞART
           gelenek:"TR" },            // TR · IR · RU · GE · AM · AZ · HY · EN · FR · DE …
  rapor:"denetim/OLCUM-…md §②",       // hükmün geldiği araştırma raporu (izlenebilirlik, D100)
  not:"çelişki · hassasiyet · hicrî yıl …" }
```

### Kurallar
```
① YALNIZ KAYNAKLI HÜKÜM. "örtülü" (enklav olamaz), "çıkarım", "belirsiz" halka ALMAZ.
   Bölge adı → şehir eşlemesi (ör. antlaşma listesinde "Karacadağ" → Ahar) çıkarımdır,
   ancak kaynak şehri ya da şehrin açık idarî birimini ADIYLA anıyorsa yazılır.
   "Osmanlı payından hariç" gibi bir İSTİSNA cümlesi, karşı devletin sahipliğini
   AÇIKÇA söylemediği için yazılmaz.
② NOKTA mı ARALIK mı:
   ARALIK (f/t)  yalnız TEK kaynak iki ucu birden veriyorsa ya da sürekliliği açıkça
                 yazıyorsa ("21 Ekim 1603 tarihine kadar … kontrolleri altında tuttular",
                 "130 yıl … işgali altında kaldıktan sonra", "devamlılığı olan sancak").
   NOKTA (tarih) kaynak yalnız bir anı tanıklıyorsa ("1590'da X valisi", "Kasım 1590
                 tahririnde kaza"). A kaynağı 1590'da, B kaynağı 1603'te "X'in" diyorsa
                 bu İKİ NOKTADIR — araları doldurulmaz.
③ İKİ KAYNAĞIN UÇLARI BİRLEŞTİRİLMEZ (başlangıç A'dan, bitiş B'den = çıkarım).
   Her kaynak kendi kaydını alır. İstisna yalnız DARALTMA: ikinci bir kaynak bir
   aralığı KISALTABİLİR (ihtiyat), UZATAMAZ — ve `not`ta adıyla yazılır.
④ İÇ ÇELİŞKİDE ihtiyatlı uç: aynı madde iki bitiş veriyorsa halka ERKEN olanda biter.
⑤ HASSASİYET kaynağı aşamaz (`CLAUDE.md §4`). Gün yoksa YYYY-01-01 + `kesinlik:"yil"`.
   Hicrî/Türk yılı iki Milâdî yıla taşıyorsa: Eskandar Beg (Nevruz→Nevruz) "H/Y1-Y2"
   ⇒ Y1 (dokuz ayı Y1'de); hicrî yıl `not`a yazılır.
⑥ KONUM: `yer` havuzda TEK kayda eşleşmeli. Çift ad ya da yok ⇒ ÇİZİLMEZ ve konsola
   sayılır; tahmin yapılmaz. Koordinat atlas noktasınınkidir — halka işaretçiyi
   süsler, bir koordinat iddiası taşımaz. Nokta yoksa `yer_kon` KAYNAKLI konumla.
⑦ ÇELİŞKİ SİLİNMEZ: aynı yer, aynı gün, farklı devlet ⇒ iki kayıt da durur, harita
   iç içe iki halka çizer, açılır pencere "ÇELİŞKİ" başlığıyla ikisini listeler.
```

### Kesin pencere — halka hangi günlerde çizilir `[baş, son)`
```
ARALIK  f → kendi biriminin SONUNA yuvarlanır   "1588" yil ⇒ 1589-01-01
        t → kendi biriminin BAŞINA              "1606" yil ⇒ 1606-01-01 · gun ⇒ t dışlayıcı
NOKTA   yalnız kendi birimi boyunca             gun 1 gün · ay o ay · yil o takvim yılı
belirsiz  ÇİZİLMEZ
```
⇒ Halka *"kesin geçerli"* olmayan hiçbir günde görünmez. Bedeli: "1588 → 1606" gibi
yıl hassasiyetli bir aralık, halkayı 1588 boyunca göstermez — bu kasıtlıdır.

### Dosya ve ad alanı (`CLAUDE.md §7`)
```
data/kaynakli_halka_<kisaltma>.js  →  window.KAYNAKLI_HALKA_<KISALTMA>   (dizi)
yükleme: js/app.js `_KAYNAKLI_HALKA_DOSYA_ADLARI` — index.html'de <script> YOK
havuz:   Object.keys(window) /^KAYNAKLI_HALKA(_[A-Z0-9]+)?$/  (dosyaya dokunmadan toplanır)
yeni üretici = yeni dosya + diziye bir satır. Diskte olmayan ad sessizce atlanır.
yayın kapısı: arac/denetle_yayin.py iki listeyi de (`_EKOKUMA_…`, `_KAYNAKLI_HALKA_…`)
              adıyla okur; listede olmayan dosya "yetim" öter.
```

### Ek okuma kartı — `nesne-teknik` türü (12 Aralık 2026)
`data/ekokuma_*.js` → `window.EKOKUMA_<AD>` (dizi). Alanlar: `id` · `tur` · `baslik` · `olay:["YYYY-MM-DD|madde adı"]`
· `kisa` (1-2 cümle) · `metin` (2-4 cümle, ≤900 karakter) · `kesinlik` (kesin|tartismali|iddia|rivayet, zorunlu)
· `kaynak` (açılıp okunan; okunmayan "okunmadı") · `ic_not`. Yeni `tur:"nesne-teknik"` = maddede geçen somut
nesne/teknoloji (Haliç zinciri, Rum ateşi, Şahi topu). `EKOKUMA_TUR` satırı ve dosya adı `js/app.js`e
"ek okuma sekmesi" oturumunca eklenir; o güne dek `tur:"teknik-bilimsel"` + `nesne-` id öneki. Ayrıntı:
`EK-OKUMA.md §④`. Tespit/kapsam aracı: `arac/ek_okuma_aday.py` (+ `arac/ek_okuma_yukle.js`).

### Çizim
```
katman   halka-kaynakli-zemin (açık kenar) + halka-kaynakli (renk) · GL `circle`, dolgusuz
kova     ④ Siyasî (`KATMAN_KUMESI` kalıbında `halka-`) — Siyasî kapalıyken halka da görünmez
sıra     GL yığınının üstü. Şehir noktaları ve adları DOM işaretçisi olduğu için HER GL
         katmanı onların altında kalır; halka yarıçapı (≥9 px) nokta çapından (≤9 px)
         büyük olduğu için noktanın ÇEVRESİNDE görünür.
renk     `_cTarafRengi(devlet)` (osmanli · DEVLET_HARITA id · künye `harita:`) → HSL:
         L' = sınırla(L×0,62 ; 0,16–0,40) · S' = sınırla(S×1,25+0,10 ; 0–1) · ton aynı
kalınlık dogrudan / tür yazılmamış 3 px · isgal 2,2 px · tâbi 1,6 px (ince = tâbi)
         (MapLibre `circle-stroke` kesik çizgi desteklemez; ayrım kalınlıkla)
çelişki  aynı yerde her devlet ayrı halka: yarıçap 9 + 5×sıra (iç içe)
aynı devlet, çok tanıklık  tek halka; en güçlü tür (doğrudan > belirtilmemiş > işgal > tâbi)
ayar     katman seçicide "⑧ Kaynakla kesinleşmiş sahiplik halkaları" · varsayılan KAPALI ·
         localStorage "halkaAc" ("1"/"0", try/catch) · KAPALI ⇒ kaynak BOŞ (görünürlük değil)
```
Sınav aleti: `denetim/ARAC-HALKA-SINA-0913.js` (şema · ad çözümü · künye · renk · pencere).

---

## 🆕 `data/sehir_tarihce_*.js` — ŞEHİR TARİHÇESİ (ARAŞTIRMA BİRİKİMİ) *(13 Ekim 2026, Emre kararı)*

**Ne için:** 1900'de kategori 1–3 olan şehirleri (`denetim/SEHIR-1900-LISTE-1013`) tarih sahnesine ilk
çıktıkları güne geri götürmek ve her şehrin sahiplik zincirini + kronolojisini kaynaklı biriktirmek.
**Motor OKUMAZ, denetle OKUMAZ, site YÜKLEMEZ** (`index.html`de satır yok, hiçbir glob'a girmez).
Niçin ayrı: MÖ tarih motorda henüz yazılamıyor (`C4`) ve yeni nokta sahiplik zinciri olmadan
eklenemez (Değişmez 1) — araştırma bunları BEKLEMEDEN birikir, aktarım sonra yapılır.

Ad alanı: `data/sehir_tarihce_<bolge>.js` → `window.SEHIR_TARIHCE_<BOLGE>` (ör. `_OSM`).
Denetim ve JS üretimi: `py arac/sehir_tarihce.py denetle <dosya.js>` · `yaz <json> <dosya.js> <BOLGE>`.

```js
{ id:"konya", ad:"Konya", atlas_ad:"Konya",          // atlas_ad: 3 km içindeki atlas noktası, yoksa null
  lat:37.872, lon:32.492, kat1900:2,                 // kat1900: 1 başkent · 2 eyalet · 3 sancak boyu
  adlar:["Kawania","İkonion","Iconium","Konya"],     // tarih sırasıyla; aynı koordinat = aynı şehir
  ad_kaynak:[ { ad:"İkonion", dil:"el", donem:"-0400…", kaynak:"Ksenophon, Anabasis 1.2.19", kanit:"…okunan sayfadan alıntı…" } ],
                                                     // OPSİYONEL (Aşama 2, LAB pilotu 17 Kasım 2026): `adlar`daki bir adın
                                                     // dili/dönemi/kaynağı + kaynaktan okunan kanıt; yazı sistemli adlar (ar/fa/hi/zh…)
                                                     // `ad`da kendi yazısıyla, `dil` ISO kodu (ar, fa, hi, zh…) ile yazılır
  ilk:{ t:"-0400-01-01", gun:"MÖ 401", nicelik:"ilk_anilis", kesinlik:"yil",
        kaynak:"Ksenophon, Anabasis 1.2.19 (Perseus)", tanik:"to Iconium, the last city of Phrygia" },
  kur:null,                                          // yalnız KURULUŞA tanıklık varsa {t,gun,kesinlik,kaynak,tanik}
  ark:{ t:"-1999-01-01", gun:"MÖ 2000", kesinlik:"belirsiz", kaynak:"Akok, Belleten 39/154 (1975)" },
  bit:null,                                          // terk edildiyse {t,gun,kesinlik,kaynak}
  sahip:[ { f:"-0400-01-01", t:"-0332-…", d:"ahamenis", kesinlik:"yil", kaynak:"…" }, … ],
  olay:[ { t:"-0332-…", gun:"MÖ 333", k:"fetih", b:"…", kaynak:"…" }, … ],
  ic_not:"…" }
```

**Kurallar** (`arac/sehir_tarihce.py denetle` hepsini sınar; çıkış 0 temiz · 1 ihlal · 2 ölçülemedi):
- **`ad_kaynak`** *(opsiyonel, 17 Kasım 2026)*: `[{ad, dil, donem, kaynak, kanit}]`. `adlar` listesindeki ad
  için dil (ISO kod), dönem ve KAYNAK + kaynaktan okunan `kanit`. **Şimdilik KONVANSİYON:** `arac/sehir_tarihce.py`
  bu alanı DENETLEMEZ, yalnız tanımadığı alan diye reddetmez (ölçüldü 17 Kasım: aracın kodunda `ad_kaynak` yok;
  `kanit` boş olmama kuralı yazılmışsa da zorlanmaz — önerilen denetim kuralı `ad_kaynak` ekleme işinde).
  Çıplak belirsiz ad (Haydarâbâd) parantezli atlas adıyla yazılır (`Haydarâbâd (Dekken)`).
  ⚠️ BİLİNEN KÖR NOKTA: `arac/ad_esanlam.sadelestir()` ASCII dışı yazıyı atar; Arapça/Devanagari/Bengal/Çince
  adlar `data/ad_esanlam.js` sözlük eşlemesinde çözülmez (boş dizeye düşer) — çözümleme ayrı bir iştir.
- **Tarihsiz tanık** (Emre, 17 Kasım 2026; Roma vb. yıl vermeyen kaynak): `ilk:{nicelik:"tarihsiz_tanik", kaynak, ic_not:"tarihsiz tanık: <kaynak, sayfa>"}`,
  `t` BOŞ (yıl uydurulmaz), `sahip:[]`. Yalnız tarihçe metni tanıktır; sınır/boyama kanıt sayılmaz. Denetim `sehir_tarihce.py`dedir (istisna kalıbı, tavan değil).
- `ilk.nicelik`: `kurulus` | `ilk_anilis` | `arkeolojik` (| `tarihsiz_tanik`, yukarı). Haritanın başlangıcı `ilk.t`dir ve
  `sahip[0].f == ilk.t`. Öncelik: yazılı tanık (kuruluş ya da ilk anılış) varsa o; `arkeolojik` yalnız
  yazılı tanık HİÇ yoksa. İlk anılıştan `kur` TÜRETİLMEZ (yukarıda `kesinlik` sınırı).
- Aralık veren kaynakta **güvenli uç** alınır (ilk anılış için aralığın SON ucu) ve `ic_not`a yazılır.
- MÖ yazımı astronomik (`-0400` = MÖ 401); `gun` metni ZORUNLU ve sayıyla çapraz denetlenir.
- **Yeri kesin olmayan ad eşitlemesi** (Adana = Adaniya "kabul edilir, aynı yer mi bilinmez") başlangıç
  sayılmaz; yeri kesin daha geç tanık alınır, eşitleme `ic_not`a. *(Emre, 13 Ekim 2026)*
- **Antik yerleşim modern noktadan > 3 km** ise (İzmir–Bayraklı, Van–Tuşpa) BURADA yazılmaz: modern
  nokta kendi kuruluşundan başlar; antik yer ayrı kayıt olarak `ic_not`ta önerilir. *(Emre, 13 Ekim 2026)*
- `sahip` zinciri **kesintisiz**: her dönemin `t`si sonrakinin `f`si; sıfır uzunluk yok; ters yok.
  Son dönemin `t`si = atlas noktasının bugünkü İLK sahiplik gününe (atlasta varsa) — ve o günden
  sonrasına bu dosya KARIŞMAZ (atlas zinciri esastır). Atlasta yoksa zincir `1900-01-01`e kadar.
  **Dikiş:** zincirin son sahibi atlasın ilk sahibi OLMAK ZORUNDA DEĞİL — el değiştirme tam atlas
  başlangıcındaysa (Antalya 1207-03-05 Selçuklu) son dönem önceki sahiptir ve o gün için `olay` gerekir.
  *(Parti 01 ölçtü: kural ilk yazıldığında bunu yasaklıyordu, yanlıştı.)*
- **Atlasın başlangıç iddiası kaynaksızsa** (Cezayir: atlas 1281 `zeyyani`, tanık yok): dikiş için
  YER TUTUCU OLAY YAZILMAZ — `kaynak:"bulunamadı"` olan olay ihlaldir. Şehre `dikis_beyan:"…"` yazılır
  (ne aranıp bulunamadı); denetim borcu uyarı olarak taşır. *(Parti 03: ölçütü olay uydurarak geçmişti.)*
- **Süresi bilinmeyen kısa ele geçirme** (kaynak "geçici" der, bitiş vermez): dönem AÇILMAZ — uydurma bitiş
  yazılmaz, boşluk da açılmaz. `olay` olarak yazılır, zincir eski sahiple sürer, `ic_not`ta beyan edilir.
- **Dönem başlangıcı "en geç" tanıktan** (yeni sahip en geç X'te şehri tutuyor, el değiştirme günü yok):
  `f = X` yazılabilir; önceki sahibin dönemi X'e uzar ve bu `ic_not`ta "f en geç tanıktan: …" diye BEYAN
  edilir. Önceki sahibin son tanığı ile X arası uzunsa (> 1 kuşak) `__BOSLUK__` tercih edilir.
- **Künye geçişi** (toprak el değiştirmez, künye değişir: Roma Cumhuriyeti → İmparatorluk, Roma → Bizans,
  Emevî → Abbâsî): yine dönem sınırıdır ve `olay` ister — `k:"diger"`, `b:"künye geçişi: …"`.
- **Takvim:** yukarıdaki TAKVİM kuralı aynen — 1582 öncesi Jülyen (çevrilmez), sonrası Gregoryen (Jülyen kaynak çevrilir, `ic_not_takvim`). Hicrî tarihin mîlâdî karşılığını
  kaynak veriyorsa o; vermiyorsa CLAUDE.md hicrî kuralı (kesişimin ilk günü) ve çevirinin kendisi `kaynak`ta
  YAZILIR ("hicrî 488, çeviri: tablo takvimi, Jülyen").
- `d` = `devletler.js` gerçek `id`. Sahibi bilinmiyorsa `__BOSLUK__` + `ic_not` (beyansız yaklaşıklık yok).
  Sahip BİLİNİYOR ama künyesi yoksa: önerilen id + `kunye_yok:true` + `ic_not` (ad, ömür, kaynak) —
  `__BOSLUK__` YAZILMAZ ("kimsenin değil" ≠ "künyesi açılmamış"). Denetim bunu uyarı sayar; künye açılınca işaret kalkar.
- **`d:"__YOK__"`** — yerleşim o dönemde YOK (terk, yıkım; sonra yeniden iskân). `__BOSLUK__`tan farklıdır:
  boşluk "şehir var, sahibi bilinmiyor", `__YOK__` "şehir yok". Bölgenin sahibi YAZILMAZ (şehir yokken
  sahibi de yoktur). `kaynak` + `ic_not` zorunlu; terk/iskân geçişi için `olay` ARANMAZ (günü olmayan
  süreç — zorlamak uydurma olay üretir). Aktarımda motorun `kur`/`bit` penceresine çevrilir.
  *(Parti 10, Rusçuk: saha VII–XIV. yy terk edilmişti, zincir bölgenin sahibini taşıyordu.)*
  Aynı yerde (≤ 3 km) antik şehir terk edilip modern şehir sonra doğduysa ve kesinti KAYNAKLA gösteriliyorsa
  (Zekâzîk–Bubastis) ara dönem `__YOK__`tur: süreklilik varsayılmaz. Kaynak susuyorsa süreklilik de kesinti de yazılmaz — beyan edilir.
- **`d:"__BILINMIYOR__"`** — yerleşimin o dönemde VAR OLUP OLMADIĞI da bilinmiyor (kaynak ne varlığı ne
  sahibi söylüyor). `__BOSLUK__` "şehir VAR, sahibi bilinmiyor" der; bu ise varlığı da açık bırakır.
  `kaynak` + `ic_not` (ne arandı) zorunlu; giriş/çıkış geçişinde `olay` ARANMAZ. Aktarımda nokta bu dilimde
  ÇİZİLMEZ (görünür tanık yokken var saymak yaklaşıklıktır). *(Emre, 14 Ekim 2026 — Zekâzîk 641–1800.)*
- **Yerinde kitabe yazılı tanıktır** (arkeolojik tarihleme değil): yerleşimin içinde/üstünde bulunan tarihli
  kitabe `ilk_anilis` olabilir — kitabenin yeri ile tarihlenen yerleşimin aynı olduğu kaynakta açıksa.
  *(Emre, 14 Ekim 2026 — Hürremâbâd: ad 1340, yerinde kitabe 1123.)*
- **TDV kendi içinde çelişirse** (aynı madde iki uyumsuz tarih/olgu verir, ya da iki TDV maddesi çelişir ve
  biri olgu hatası taşır) akademik kaynak esas alınabilir — çelişki ve seçim `ic_not`ta BEYAN edilir.
  TDV ile dış kaynak çelişkisinde TDV esas kuralı DEĞİŞMEZ; bu istisna yalnız TDV'nin kendi çelişkisi içindir.
  *(Emre, 14 Ekim 2026 — Berat, Annaba.)*
- **`d:"osmanli"`** ayrılmış kimliktir: atlas Osmanlı'yı künyeyle değil `d:` alanıyla taşır
  (`devletler.js`te ve `BOYALAR`da `osmanli` YOK — ölçüldü, kasıtlı). Burada yazılan `osmanli` dönemi
  aktarımda `d:` dönemine dönüşür; `kunye_yok` İŞARETLENMEZ. *(Parti 04 buldu.)*
  Dönem künyenin `f`/`t` ömrünü aşarsa denetim UYARIR (hayalet devlet) — sınıflandırma kuralı aynen geçerli.
- Her sahiplik değişiminin (`sahip[i].t`) ±30 gün içinde bir `olay` maddesi olmalı (Değişmez 2'nin bu
  dosyadaki eşi). `olay.k` `olaylar*.js` sözlüğünden (`fetih`, `kayip`, `kurulus`, `antlasma`, `isyan` …).
- `kaynak` her `ilk`/`kur`/`ark`/`sahip`/`olay` öğesinde ZORUNLU; TDV birincil, Vikipedi tek dayanak olamaz,
  bulunamadıysa `"bulunamadı"` yazılır. `tanik` ≤ 15 kelime alıntı.

## 🆕 `data/yer_kat.js` — YERLEŞİM KADEMESİ TANIKLARI *(14 Ekim 2026, Emre kararı)*

Silsilenin 4. halkası: her devletin bölgesinde idarî/siyasî/askerî/ekonomik merkez olan yerleşim
indekste olmalı. **Sayısal yoğunluk eşiği YOK** (Emre: Anadolu/Almanya ile Sahra/Sibirya aynı karakterde
değil); ölçüt **idarî kademedir**:

| kat | Osmanlı | bugün | örnek |
|---|---|---|---|
| 1 | devlet başkenti | başkent | Ankara (1923 sonrası) |
| 2 | eyalet / vilayet merkezi | — | Trabzon (1900) |
| 3 | sancak / liva merkezi | il merkezi | Rize |
| 4 | kaza merkezi | ilçe merkezi | Pazar |

Kapsam (Emre onayı, 14 Ekim): **kat 1–3 zorunlu**; kat 4 yalnız kronolojide adı geçiyorsa ya da
askerî/ekonomik/coğrafî merkezse (geçit kalesi, liman, maden, ticaret durağı) indekse girer.

**Kademe döneme göre değişir** (Rize kaza → sancak → il) ⇒ yerleşime sabit sayı yazılmaz, **tanık** yazılır:
```js
window.YER_KAT = [
  { ad:"Rize", lat:41.0208, lon:40.5219,        // ad = atlas yerleşim adı; konum ≤3 km eşleşme için (ad tekil değil)
    tanik:[ { t:"1900-01-01", k:3, birim:"sancak Lazistan", ad_kaynakta:"Rize",
              kaynak:"Cuinet TdA c.1 (1892)", kesinlik:"liste-1900",
              dayanak:"denetim/SEHIR-1900-LISTE-1013/LISTE.tsv" } ] },
];
```
- Tanık bir **an**dır: "şu tarihte, şu kaynağa göre şu kademe". İki tanık arası DOLDURULMAZ; aralık
  (`f`/`t`) yalnız tek kaynak iki ucu birden veriyorsa yazılır (kaynaklı halka kuralıyla aynı).
- `kesinlik:"liste-1900"` — `SEHIR-1900-LISTE` "1 Ocak 1900 durumu"nu 1891–1903 kaynaklarından derledi;
  `t` kaynağın yılı değil listenin hedef günüdür. Kaynağın yılı `kaynak` alanında okunur.
- `kaynak` zorunlu; güvensiz kaynak (Vikipedi, kişisel/hobi sitesi — Statoids dahil) dayanak olamaz.
- Motor ve site bu dosyayı henüz OKUMAZ; `arac/silsile_olc.py` halka 4 ölçümü okuyacak.
- İlk doldurma: `denetim/YER-KAT-1014/aktar.py` (1900 listesinden yalnız `kaynakli` + atlasla ≤3 km
  eşleşen + güvenli kaynaklı satırlar; her satırın hükmü `denetim/YER-KAT-1014/aktarim.tsv`).


