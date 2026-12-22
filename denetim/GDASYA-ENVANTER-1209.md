# GÜNEYDOĞU ASYA — SALT-OKUMA ENVANTERİ (9 Aralık 2026)

**Taban:** `origin/main` @ `afe4329aa` (dal `gdasya-envanter-1209`). Hiçbir data dosyası değişmedi; denetle/paketle/koşu/push_kapisi yok. Ölçüm: scratchpad `gd1.js` (node+vm, `data/*.js`, `paket_*` hariç; **1024 dosya yüklendi, 284 yüklenemedi** — DOM ister; bu dosyalardaki veri sayıya girmez → tüm sayılar **alt sınır**). Denetle yok → Değişmez 2/3/8 **ölçülemedi**.
**Mükerrer kontrol (`git ls-remote origin`, 9 Ara):** `endonezya*/gdasya*/vietnam*/burma*/aceh*...` envanter dalı **YOK**. Tek eşleşme `umit-bosluk-gdasya1-1122` (BOŞLUK turu: 83 nokta tarandı, **hiçbiri yazılmadı**; `BORC-DEFTERI.md` C62). Eski belgeler (tekrarlama, oku): `denetim/SINIR-GDASYA-0078.md`, `KRONOLOJI-GDASYA-0905.json`, `gdasya-envanter.txt` (renk: 55 hazır/0 eksik), `D1-OKYANUSYA-GDASYA-GAMERIKA-1118.tsv`, `CELISKI-DEFTERI.md` (GD kaydı **yok**, grep).
Yöntem: künye kümesi = `bolge:"guneydogu-asya"` (**156**) ∪ ad/kimlik anahtar sözcüğü (Aceh, Malakka, Ayutthaya... 3 ek: `endonezya-cumhuriyeti`, `filipin-commonwealth`, `fransiz-cinhindi`...; toplam **159**). "Kron." = `devlet/devletler/taraflar` ya da künye-gömülü `kronoloji:` ile bu kimliklerden birini taşıyan tekil madde.

## 1. Çekirdek künyeler (`data/devletler.js`; `harita:` = boya anahtarı; Kron./günlü/kaynaksız; `s:` = `data/yerlesimler*.js` kayıt sayısı)
| id | f → t | Kron. | günlü | kaynaksız | `s:` |
|---|---|---|---|---|---|
| `angkor-kmer` (harita `kamboc-kralligi`) | 0802 → 1431 | 52 | 0 | 3 | 44 |
| `kamboc-kralligi` | 1431 → (açık) | 19 | 14 | 4 | 52 |
| `ly-hanedani` / `tien-le` / `tran` / `ho` | 1009→1225 / 0980→1009 / 1225→1400-03-01 / 1400→1407 | 30/10/11/7 | 1/0/2/3 | **0/0**/3/5 | **2**/1/12/12 |
| `le-hanedani` · `mac` · `trinh-lordlari` · `nguyen-beyligi` · `tay-son` · `nguyen-hanedani` | 1428→1789 · 1527→1677 · 1545→1786 · 1558→1802 · 1773→1802 · 1802→1945 | 8·5·5·8·7·9 | 1·1·0·2·2·7 | 3·3·**0**·5·3·3 | 29·7·**0**(trinh)·21·24·25 |
| `pagan` · `hanthawaddy` · `ava` · `toungoo` · `konbaung` · `arakan` | 0849→1297 · 1287→1757 · 1297→1555 · 1510→1752-04-23 · 1752→1886 · 1281→1785 | 23·7·7·12·13·5 | 2·1·0·4·6·1 | 4·5·3·4·4·3 | 27·14·17·31·37·3 |
| `sukhothai` · `ayutthaya` · `tonburi` · `siyam-chakri` · `lan-na` · `lan-xang` | 1238→1438 · 1351→1767-04-07 · 1767-10→1782-04 · 1782-04-06→(açık) · 1262→1558 · 1353→1707 | 14·11·11·30·12·6 | 0·2·8·26·5·0 | 4·3·4·3·3·3 | 19·25·28·35·6·5 |
| `srivijaya` · `medang` · `kediri` · `singhasari` · `majapahit` | 0683→1275 · 0732→1016 · 1042→1222 · 1222→1292 · 1293-04-26→1527 | 23·27·16·14·10 | 1·1·0·0·2 | **0·0·0**·4·4 | **2·2·4**·23·19 |
| `mataram-sultanligi` · `demak` · `banten` · `surakarta`/`yogyakarta` | 1585→1755-02-13 · 1478→1587 · 1527→1813 | 5·7·11·7/4 | 1·0·3 | 3·4·3 | 20·16·4 · 2/2 |
| `ace-sultanligi` (harita `ace-sultanligi`) | 1521 → 1903 | **7** | 2 | 0 | **6** |
| `malaka-sultanligi` · `portekiz-malaka` · `hollanda-malaka` · `cohor` | 1400→1511-08-10 · 1511-08-10→1641 · 1641→1825 · 1528→1923 | 6·6·4·6 | 1·1·3·0 | 3·0·0·3 | 8·1·1·7 |
| `brunei-sultanligi` · `sulu-sultanligi` · `magindanao-sultanligi` · `filipin-racaliklari` | 1405→(açık) · 1450→1915 · 1515→1888 · 1001→1571 | 16·6·5·9 | 5·1·0·5 | 1·3·2·4 | 11·**2**·**1**·13 |
Toplam GD-kümesi (159 künye): **1373 Kron.**, günlü **504**, `-01-01` olanlar ≈ 869, **kaynaksız 193**; künye aşımı (`s:` f<künye f / t>künye t) **22 kayıt** (`linyi-champa` 8, `portekiz-timor` 8, `nguyen-hanedani` 2, `fransiz-cinhindi` 2, `ingiliz-malaya` 1, `filipin-racaliklari` 1; sınıflandırma yapılmadı). **Hayalet kimlik: 0** (BOYALAR taraması ölçülmedi — `arac/renkler.py` metni okunmadı; `denetim/gdasya-envanter.txt` "renk eksik 0" diyor, tarihi belirsiz/bayat olabilir). Künyesiz `s:` kimliği sayımı ölçülmedi.

Tespitler: ① `konbaung` künye t=1886-01-01, ama Mandalay düştü maddesi 1885-11-29 (künye ≠ madde günü) ve `toungoo` t=1752-04-23 < `konbaung` f=1752-01-01 → **112 gün çakışma** (künye düzeyi). ② `ayutthaya` f=1351-01-01 yıl, ama `s:` zincirlerinde gün 1351-03-04 → künye günsüz. ③ `s:` 0–2 olan çekirdek künye: `trinh-lordlari` 0, `luwu`/`buton` 0, `magindanao` 1, `sulu` 2, `srivijaya` 2, `medang` 2, `ly-hanedani` 2 (haritada boyanma yüzeyi ince). ④ **Künyesiz/ayrı kimliksiz:** Pagan-sonrası Pinya/Sagaing/Mrauk-U (Arakan içinde), Toungoo "ikinci/Restore" ayrımı, Dai Viet-Champa 1471 sonrası Champa kalıntısı (Panduranga `campa` içinde), Aceh-Samudra Pasai ilişkisi (`samudra-pasai` 1281→1521 var), Rattanakosin (`siyam-chakri` içinde; ayrı künye gerekmez), Minangkabau (`pagaruyung` var). Karar çıkarılmadı.

## 2. Kronoloji (`data/kronoloji*/olaylar*/künye-gömülü`; 159 kimlik)
50 yıllık yoğunluk (Kron., tekil): -200:3 · 0:4 · 400:5 · 450:10 · 500:29 · 550:16 · 600:33 · 650:21 · 700:18 · 750:28 · 800:45 · 850:11 · 900:39 · 950:50 · **1000:98** · 1050:48 · 1100:28 · 1150:31 · 1200:58 · **1250:103** · **1300:11** · 1350:25 · 1400:59 · **1450:14** · 1500:57 · **1550:72** · 1600:43 · 1650:24 · **1700:14** · 1750:77 · 1800:56 · 1850:109 · 1900:190 · 1950:192.
Boşluklar (Osmanlı çağıyla ilgili): **1300-1350 (11: Majapahit/Gajah Mada, Ayutthaya öncesi, Ming/Tran)**, **1450-1500 (14: Malakka altın çağı, Le Thanh Tong 1471 Champa fethi, Ayutthaya-Lan Na)**, **1700-1750 (14: Burma-Siyam arası, Mataram bölünme öncesi)**. Aceh 7 madde (1521, 1565 Osmanlı yardımı, 1607, 1873 ×2, 1903): **1565 Osmanlı maddesi kaynaksız** ("bulunamadı — TDV AÇE'de bu olayın yılı yok", yalnız yıl) ve `odak_yer` "Kuala Simpang" (Banda Aceh yerleşimi **yok**). Aceh'in Osmanlı çağı (16. yy yardım seferleri ve elçilikler; olay/gün kaynağı **aranmadı**) 1565 dışında madde olarak **ölçülmedi**.
Değişmez 2 (kırılma ±30 gün maddesi): **ölçülemedi** (denetle yok; kırılma-madde eşlemesi yapılmadı). Önemli dosyalar: `kronoloji_cok_dogu_500_1281`, `kronoloji_cok_once1281_dogu_asya`, `kronoloji_cok_ince_gd_asya` (yalnız 5 kişi/adı eşleşmesi), `olaylar_ortacag_dogu_guneydogu_asya`, `olaylar_cinhindi_1115b`, `kronoloji_sinir_asya*`.

## 3. Kişiler (`data/kisiler*.js` 13 dosya + `padisahlar.js`; ad taraması)
GD hükümdar/komutan **kartı: 0** (kisiler*: Bizans/Roma/Osmanlı kayıtları; anahtar eşleşmesi yok). **YOK:** II. Süryavarman, VII. Cayavarman, Trần Hưng Đạo, Anawrahta, Bayinnaung, Ramkhamhaeng, Hayam Wuruk, Gajah Mada, İskender Muda (Iskandar Muda), Parameswara. Ek **YOK:** Alaungpaya, Naresuan, Taksin, Rama I, Lê Lợi, Lý Thái Tổ, Gia Long, Sultan Agung, Ali Muğayet Şah, Mahmud Şah (Malakka). Kron. metninde adı geçen (kart değil; ad grep, 11 isim): `kronoloji_cok_dogu_500_1281` 45, `kronoloji_sinir_dogu_500_1281` 21, `kronoloji_cok_once1281_dogu_asya` 20 satır.

## 4. Yerler (`data/yerlesimler*.js`; toplam **5654** yerleşim yüklenen dosyalarda; `data/yerlesimler_gdasya.js` + diğerleri)
| Yer | Var/Yok (`s:` sayısı) |
|---|---|
| Angkor | **VAR** — "Angkor (Siem Reap)" 12 `s:`; Angkor Borei 0 |
| Ayutthaya | **VAR** 6 · Hanoi "Hanoi (Thăng Long)" **VAR** 31 · Pagan **VAR** 8 · Mandalay **VAR** 4 |
| Trowulan/Majapahit | **VAR** "Trowulan (Majapahit)" 9 |
| **Malakka/Melaka** | **YOK** (ad ve id taraması; BOŞLUK turu 22 Kas "BULUNAMADI") |
| **Banda Aceh** | **YOK** (Aceh odak yeri "Kuala Simpang"; sultanlık başkenti yerleşimsiz) |
Kron. `yer_id` bağı: Ava, Ayutthaya, Surakarta, Kuala Simpang, Sukhothai, Trowulan. Bağlanmamış (`yer_id:""`/odak_yer yok) ölçülmedi.

## 5. Ek okuma (`data/ekokuma*.js`, 92 dosya; başlık/gövde regex)
GD anahtar sözcükleri (angkor/khmer/ayutthaya/majapahit/malakka/srivijaya/vietnam/siyam/brunei/sulu…) **0 isabet**; yalnız "ace " 10 (gürültü), burma 1, endonezya 1, filipin 1 (Osmanlı bağlamında geçiş). **Müstakil GD ek okuma kartı: 0** (tahmin: regex ölçümü, içerik okunmadı).

## ÖNERİLEN İŞ PLANI
Kaynak: TDV [Açe, Malakka, Endonezya, Filipinler, Vietnam, Tayland, Kamboçya, Myanmar], EI² [Atjèh, Malāka, Indonesia], Cambridge History of Southeast Asia (Tarling ed., 1992) c.1-2, Coedès *Indianized States* (1968), Hall *History of South-East Asia*, Reid *Southeast Asia in the Age of Commerce*, Taylor *A History of the Vietnamese* (2013), Lieberman *Strange Parallels*, Wood *History of Siam*; hakemli dergi (JSEAS, JESHO); Britannica/Vikipedi değil. Önce `CELISKI-DEFTERI.md` + `SINIR-GDASYA-0078.md` + `BORC-DEFTERI.md` C62 oku.
- **S1 kronoloji:** (a) Aceh-Osmanlı hattı: 1565 yıl-maddesini TDV AÇE/Reid/Casale (*The Ottoman Age of Exploration*, 2010) ile günlendir (+Osmanlı yardım seferleri ve elçilikler; olaylar kaynakla bulunacak), kaynaksız 193 + `-01-01` ≈869 maddede gün teyidi; (b) boşluklar 1300-1350 (Majapahit/Singasari-Mongol 1293, Gajah Mada), 1450-1500 (Malakka/Le 1471), 1700-1750; (c) `konbaung` t↔1885-11-29, `toungoo`/`konbaung` 112 gün çakışma, `ayutthaya` künye f günü kararı.
- **S2 harita-yerleşim:** **Malakka** ve **Banda Aceh** yerleşimi ekle (mükerrer: ad+3 km, `umit-bosluk-gdasya1-1122` bulguları önce); Aceh `odak_yer` Kuala Simpang → Banda Aceh; `s:` ≤2 künyeler (`trinh-lordlari` 0, `magindanao` 1, `sulu` 2, `srivijaya`/`medang`/`ly` 2) için nokta var mı; 22 künye aşımı sınıflandır (`linyi-champa` 8, `portekiz-timor` 8); BOYALAR/hayalet kimlik ölçümü (denetle ile).
- **S3 kişi:** ≥15 kart (Süryavarman II, Cayavarman VII, Trần Hưng Đạo, Anawrahta, Bayinnaung, Ramkhamhaeng, Hayam Wuruk, Gajah Mada, İskender Muda, Parameswara + Alaungpaya, Naresuan, Taksin, Lê Lợi, Ali Muğayet Şah).
- **S4 yer-olay:** Dönüm noktaları (Malakka 1511-08-10, Ayutthaya 1767-04-07, Aceh 1873-04-05, Mandalay 1885-11-29, Angkor 1431) olay↔yer bağı; `yer_id:""` işaretlileri.
- **S5 ek okuma:** ≥6 kart (Angkor ve Khmer çağı, Dai Viet Ly-Tran-Le, Burma hanedanları, Ayutthaya, Malakka ve Portekiz/Hollanda, Aceh ve Osmanlı bağı).
- Sıra (tahmin): S1(a,c) → S2 → S3 → S1(b) → S4/S5.
