# SINIR-DUNYA C — EMRELIC: VERİ sınıfı 25 aday, kaynak denetimi ve yama TASLAĞI

23 Aralık 2026. Taban `origin/main`. **`data/` değiştirilmedi; hiçbiri uygulanmadı.** Girdi:
`sinir-dunya-b-emrelic-1223` dalındaki `EMRELIC-B.tsv` (VERİ satırları + EK-7708, EK-851; 27 satır).
Mükerrer tarama `girdi.yukle()` üzerinde ad + mesafe ile yapıldı. `denetle` koşturulmadı.

## 0. B ölçümünde düzeltilmesi gerekenler

- **`isg:` yanlış alarmı yok:** Sina, Golan, Batı Şeria, Taba noktalarında 1940 sonrasına ait `isg:` dönemi yok.
- **Hebron, Ramallah, Birüssebi, Banyas "zinciri boş canlı nokta" değil:** dördü de `bit:"1281-01-01"`,
  `bos:"veri-yok"` taşıyor; motor 1281'den sonra peteklerini kaldırıyor. Düzeltme = `bit`/`bos` silinir
  **ve** 1281'den bugüne tam zincir yazılır.
- **Çatgam (Chittagong) var** (tam zincirli). Bangladeş'te eksik olan batı ve kuzeydoğu.
- **Gazze (satır 33):** atlas 1967-06-05, madde var; CShapes 06-10 savaş sonu. Değişiklik önerilmiyor
  (06-06/07 için kaynak okunmadı).
- **Türkmenistan (7, 8):** yalnız geçiş haftalarında görünen petek taşması; veri doğru. **Eylem yok.**

## Okuma durumu etiketleri

`[OKUNDU]` sayfa/PDF açılıp ilgili cümle görüldü (çoğu WebFetch'in küçük model özetiyle) ·
`[ÖZET]` yalnız arama sonucunda görüldü, dayanak sayılmaz · `[OKUNAMADI]` 403 / zaman aşımı / boş.

**OKUNAMADI (yeniden denenmedi):** TDV (`islamansiklopedisi.org.tr`, 403 — bu turda TDV hiç okunamadı),
`un.org` (403), `apps.dtic.mil` (403), `sso.agc.gov.sg` (403), `csmonitor.com` (403),
`embassies.gov.il` (bağlantı koptu), `bengurionarchive.bgu.ac.il` (zaman aşımı), NLB (boş sayfa).
Bir arama sonucunda (cavac.at) talimat biçiminde alakasız metin vardı; uygulanmadı.

## 1. Sina 1967 işgali ve iadesi (satır 17, 18, 31) — DÖNEM (`isg:`), yeni nokta yok

TAHRİR ÖLÇÜTÜ: İsrail Sina'yı ilhak etmedi, antlaşmayla geri verdi ⇒ `isg:`; `s:` Mısır kalır.

Kaynaklar:
- K1 [OKUNDU] FRUS 1964-68 XIX, belge 230 (President's Daily Brief, 9 Haziran 1967): İsrail Sina komutanı
  birliklerinin Kanal ve Kızıldeniz kıyısında olduğunu bildiriyor. `history.state.gov/historicaldocuments/frus1964-68v19/d230`
- K2 [OKUNDU] FRUS 1977-80 IX (2. bs.), belge 257 (28 Mayıs 1979): El-Arîş'in askerî devri "Friday"
  (dipnottan 25 Mayıs 1979). `.../frus1977-80v09Ed2/d257`
- K3 [OKUNDU] Mısır-İsrail Barış Antlaşması, Ek I (Avalon, Yale): El-Arîş iki ay içinde; ara hat
  (El-Arîş doğusu – Ras Muhammed) dokuz ay içinde; tamamı en geç üç yılda (onay belgeleri teatisinden).
  Teati günü (25.04.1979) yalnız [ÖZET]. `avalon.law.yale.edu/20th_century/isregypt.asp`

| Nokta | `isg:` kaydı |
|---|---|
| El-Arîş | `{f:"1967-06-09",t:"1979-05-25",d:"israil-devleti",kaynak:"K1 (9 Haziran'da yarımada İsrail denetiminde; f ÜST SINIR, şehrin alınış günü okunmadı) · t: K2"}` |
| Katye, Tûr (Sînâ), Sina güneyi | `{f:"1967-06-09",t:"1980-01-01",d:"israil-devleti",kaynak:"f: K1 (üst sınır) · t: K3 ara hat, dokuz ay [yalnız yıl teyitli; gün teyitsiz]"}` |
| Taba | `{f:"1967-06-09",t:"1989-01-01",d:"israil-devleti",kaynak:"f: K1 · t: hakem kararı (AJIL 1989 özeti OKUNDU: 4-1, Ras Taba Mısır'a; devir günü vermiyor; devir yılı devletler.js ve arama özetinden) [yalnız yıl teyitli; devir günü 15.03.1989 ÖZET]"}` |

- Koordinat: var olan kayıtlar. Han Yûnus ve Refah zaten 06-05'ten `israil-devleti`; Süveyş (batı yaka) işgal edilmedi.
- Ara hattın doğusunda (1980-82) yalnız Taba var; doğu şeridi için ikinci nokta (Şarmüşşeyh) istenirse ayrı araştırma.
- **Değişmez 2 / 2i:** f ucu için evrende madde var (`kronoloji_sinir_halef` 06-05 ve 06-07). `1979-05-25`,
  `1980-01-01`, `1982-04-25`, `1989-01-01` için `olaylar*`/`kronoloji_sinir*` içinde **madde yok**
  (1982-04-25 yalnız `devletler.js`te). Dört yeni `kronoloji_sinir` maddesi gerekir
  (1982-04-25 ucu: Taba dışındaki son çekilme; bu tabloda o güne bağlı nokta yok, madde isteğe bağlı).
- 1956-11 – 1957-03 Sina işgali de veride yok; bu turda araştırılmadı.

## 2. Golan (satır 29, 30) — YENİ NOKTA (Kuneytra) + Banyas'ı diriltme

İlhak (14.12.1981, `devletler.js` maddesi) tanınmıyor, Suriye iddiası sürüyor ⇒ ölçüte göre `isg:`.
Batı Şeria'da atlas `s:israil` kullanıyor (Nablus): **tutarsızlık, Emre kararı**.

Zincir: abi merkez Şam (1281 sonrası `s:`, `d:`, `v:` aynen Şam kaydından).
**Bağın kaynağı okunmadı** (TDV `kuneytra` okunamadı) — uygulamadan önce okunmalı.

```js
// YENİ
{ ad:"Kuneytra", tur:"sehir", lat:33.1244, lon:35.8230, g:0, k:0,
  /* s:/d:/v: = Şam kaydının 1281 sonrası dönemleri */
  isg:[{f:"1967-06-10",t:"1974-01-01",d:"israil-devleti",kaynak:"f: ateşkes günü [gün teyitsiz; FRUS XIX d243/d252 yalnız ateşkesi anıyor] · t: FRUS 1969-76 XXVI d88 (31.05.1974 anlaşması: İsrail A-1 hattının batısına çekilir) OKUNDU [yalnız yıl teyitli; tamamlanma günü 26.06.1974 ÖZET]"}],
  kaynak:"koordinat: OSM node 567053507 · ABİ MERKEZ: Şam (bağ kaynağı okunacak) · BEYANLI YAKLAŞIKLIK" }
// Banyas (var): bit ve bos silinir; aynı zincir +
  isg:[{f:"1967-06-10",t:"2000-12-31",d:"israil-devleti",kaynak:"yukarıdaki f"}]
```
- Mükerrer: Kuneytra adında kayıt yok; en yakın Akrabâ 17 km, Banyas 18 km.
- Değişmez 1: zincirle sağlanır. 2: `1967-06-09` maddesi var; `1974-01-01` için yeni madde gerekir.

## 3. Batı Şeria güneyi (satır 57, 60) — var olan iki nokta diriltilir

```js
// Hebron ve Ramallah: bit, bos silinir
// 1281..1948-05-14 = Kudüs kaydının s:/d:/v: dönemleri (ABİ MERKEZ Kudüs)
s: ... {f:"1948-05-14",t:"1967-06-07",d:"urdun-hasimi-krallik"},
       {f:"1967-06-07",t:"1988-11-15",d:"israil-devleti"},
       {f:"1988-11-15",t:"2000-12-31",d:"filistin-devleti"}
// kaynak: "ABİ MERKEZ: Kudüs (bağ kaynağı okunacak) · BEYANLI YAKLAŞIKLIK · 1967 günü [gün teyitsiz]"
```
- Akademik gün kaynağı **okunamadı** (Hebron için "8 Haziran" yalnız [ÖZET], NPR; dayanak değil).
  07 mevcut maddeyle hizalıdır. **Nablus kaydı 06-05 yazıyor, maddesi 06-07** — ayrıca bakılmalı.
- 1917 günü Hebron'da Kudüs'ten farklı olabilir; araştırılacak. Ramallah koordinatı tek tanıklı (Vikipedi).
- Eriha kaydı MÖ arkeoloji noktası; istenirse ayrı modern nokta.
- Değişmez 2: 1948-05-14 ve 1967-06-07 maddeleri var.

## 4. Negev (satır 59, 60) — Birüssebi diriltilir

```js
// bit, bos silinir; 1281..1948-05-14 = Gazze kaydının zinciri (ABİ MERKEZ Gazze; bağ okunacak)
s: ... {f:"1948-05-14",t:"1948-10-01",d:"misir-kralligi"},
       {f:"1948-10-01",t:"2000-12-31",d:"israil-devleti"}
```
- [OKUNDU] B. Morris, *The Birth of the Palestinian Refugee Problem Revisited* (CUP), Ekim-Kasım 1948
  bölümü özeti: Beerşeba Yoav Harekâtı'nda (15 Ekim sonrası) alındı; **gün vermiyor** ⇒ `1948-10-01`
  [ay, gün teyitsiz; 21 Ekim yalnız ÖZET].
- Koordinat tek tanıklı. Gazze zincirinde 1281 sonrası kur/boşluk uyumu uygulamada kontrol edilmeli.
- Değişmez 2: `1948-10-01` için madde var mı ölçülmedi; muhtemelen yeni madde gerekir.

## 5. Singapur 1963-65 (satır 34, 35) — DÖNEM (hazır)

```js
{f:"1959-06-03",t:"1963-09-16",d:"singapur"},
{f:"1963-09-16",t:"1965-08-09",d:"malezya"},
{f:"1965-08-09",t:"2000-12-31",d:"singapur"}
```
- Kaynak [OKUNDU]: Kevin Y. L. Tan, *Asian Journal of Comparative Law* 19 (2024), "Legality and Legitimacy in
  Making, Amending & Consolidating the Singapore Constitution" (16.09.1963 ve 09.08.1965) ·
  Singapore Act 1966, s.1 (`legislation.gov.uk/ukpga/1966/29`: 09.08.1965).
- Değişmez 2: 1963-09-16 maddesi var (`kronoloji_sinir_halef`, Sarawak satırı, Singapur'u anıyor;
  2s yer/taraf şartı için `taraflar`a `singapur` eklenmeli). **1965-08-09 için evrende madde yok**
  (yalnız `devletler.js`) ⇒ yeni `kronoloji_sinir` maddesi.

## 6. Azad Keşmir (satır 53, 55, 61, EK-7708) — İKİ YENİ NOKTA

```js
{ ad:"Muzafferâbâd", tur:"sehir", lat:34.3735, lon:73.4702, g:0, k:0,
  /* 1281..1846-03-16 = Srinagar zinciri */ 
  s: ... {f:"1846-03-16",t:"1947-10-24",d:"cammu-kesmir"},{f:"1947-10-24",t:"2000-12-31",d:"pakistan"} }
{ ad:"Mirpur (Keşmir)", tur:"sehir", lat:33.1486, lon:73.7482, g:0, k:0,
  /* 1281..1846-03-16 = Cammû zinciri */
  s: ... {f:"1846-03-16",t:"1947-11-26",d:"cammu-kesmir"},{f:"1947-11-26",t:"2000-12-31",d:"pakistan"} }
```
- [OKUNDU] C. Snedden, "The forgotten Poonch uprising of 1947", *Seminar* 643 (2013): 24.10.1947 geçici
  Azad hükûmeti (Muzafferâbâd için ÜST SINIR; şehrin düşüş günü 22.10 yalnız ÖZET ve `devletler.js`). Seminar hakemli değil.
- [OKUNDU] Tümg. V. K. Singh, "Vignettes from 1947-48", *USI Journal* (Temmuz-Eylül 2008): Mirpur garnizonu
  26.11.1947'de boşalttı, şehir yağmalandı. 25 Kasım diyen anlatımlar var (ÖZET); hakem kaynağı gerek.
- Koordinat: OSM node 212677583 / 2457145202. Mükerrer: en yakın kayıt 82-92 km (Râvalpindi, Taksila).
- Karar: Pakistan hukuken ilhak etmedi; atlas Srinagar'ı `hindistan` boyadığı için simetrik olarak `s:pakistan` önerildi.
- Abi merkez bağı okunmadı. Değişmez 2: 1947-10-24 ve 11-26 için evrende madde bulunamadı ⇒ iki yeni madde.

## 7. Bangladeş petek taşması (satır 22, 23) — YENİ NOKTA, **uygulamaya HAZIR DEĞİL**

| Aday | Koordinat (OSM) | En yakın kayıt |
|---|---|---|
| Racşahi | 24.3716, 88.5921 (node 372612223) | Murşidâbâd 40 km (Hindistan) |
| Khulna | 22.8172, 89.5638 (node 321521438) | Hûglî 121 km |
| Silhet | 24.8992, 91.8685 (node 264490438) | Agartala 134 km |
| Rangpur | 25.7570, 89.2415 (rel 19629873) | Koç Bihar 68 km |

Ortak son uç (atlasın Dakka zinciriyle aynı; `1947-08-15` / `1971-12-16`):
`ingiliz-hindistani → 1947-08-15 pakistan → 1971-12-16 banglades`. Silhet'in 1947 referandumla Doğu
Pakistan'a katıldığı [OKUNDU] Banglapedia "Sylhet District".
- **1757 öncesi zincir araştırılmadı.** Dakka'dan devralmak Silhet (1612'ye dek ayrı) ve Rangpur (Koç sahası)
  için yanlış olur. Banglapedia ilçe maddeleri şehir sahipliğini vermiyor (Khulna ilçesi 1882; kuruluş günü değil).
- Ek aday: Cessûr, Barisal, Mymensingh, Bogra.
- Değişmez 1: zincirsiz eklenemez. 2: 1971-12-16 maddesi var. 8: koşudan sonra ölçülür.

## 8. Batı Yeni Gine (satır 25, 26, 49, 50, EK-851) — YANLIŞ ALARM / TASARIM kararı

Kıyıda dört nokta doğru zincirli. İç kesimde `bos:"kabile"` dolgu noktaları **bilerek** boş; yeni nokta gerekmez.
Ancak atlasta kabile noktalarına modern devlet dönemi yazılan emsal var (Kufra, Karakum, Tibesti, Suva ...).
Karar verilirse Batı Yeni Gine dolgularına: `{f:"1962-10-01",t:"1963-05-01",d:"untea"},{f:"1963-05-01",t:"2000-12-31",d:"endonezya-cumhuriyeti"}`
(maddesi `kronoloji_sinir_okyanusya`da var). 1962 öncesi Hollanda denetimi iç kesimde fiilî değildi;
boyanması ayrı karar. Kaynak bu turda okunmadı. Yeni Gine adasının doğusuyla tutarlılık da düşünülmeli.

## 9. Kalan VERİ satırları

| satır | konu | hüküm | taslak / kaynak |
|---|---|---|---|
| 47, 48 | Çamdo | DÖNEM | `tibet-ganden-phodrang` t ve `cin-halk-cumhuriyeti` f: `1950-10-01` [ay; gün teyitsiz, 19 Ekim ÖZET]. [OKUNDU] özet: A. Raymond, *China Quarterly*, 17 Madde makalesi: Çamdo savaşı Ekim 1950. Yeni madde gerekir. Yalnız Çamdo; Lhasa 1951-05-23 kalır |
| 73, 74 | Güney Sahalin | DEĞİŞİKLİK ÖNERİLMİYOR | Toyohara 25.08.1945 yalnız [ÖZET] ve atlas maddesi (`kronoloji_cok_rusya`). Ealey (*APJ-JF* 2006) ve Asada (NIDS 2025) açıldı, gün cümlesi bulunamadı. Gün okunursa 8 noktada `1945-09-02 → 1945-08-25` |
| 40, 41, 42 | Güney Arabistan Federasyonu | KARAR | Künye + boya gerekir (`renkler.py` motor tuzu ⇒ koşu planı). Kaynak araştırılmadı |
| 33 | Gazze | eylem yok | §0 |
| 7, 8 | Türkmenistan | eylem yok | §0 |

## Uygulama sırası önerisi

1. Singapur (en hazır). 2. Sina `isg:` + maddeler. 3. Hebron/Ramallah/Birüssebi/Golan (bağ kaynağı okununca).
4. Azad Keşmir. 5. Bangladeş (1757 öncesi araştırmadan sonra). Kararlar: Golan `isg`/`s`, Azad Keşmir `s`/`isg`,
Batı Yeni Gine dolguları, Güney Arabistan künyesi.

Yeni `kronoloji_sinir` maddeleri yazılırken 7 aktif dil çevirisi de gerekir.
