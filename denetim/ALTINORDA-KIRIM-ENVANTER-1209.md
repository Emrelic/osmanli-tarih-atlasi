# ALTIN ORDA + KIRIM HANLIĞI — SALT-OKUMA ENVANTERİ (9 Aralık 2026)

**Ölçüm tabanı:** `origin/main` @ `afe4329aa` (dal `altinorda-kirim-envanter-1209`). Hiçbir data dosyası değişmedi; denetle/paketle/koşu/push_kapisi yok. Betikler scratchpad'de (`ak.js`, `ak2.js`, `ak3.js`, `ak4.js`; node+vm, `data/` yükleme hatası 0; 129 yerleşim girdi dosyası, 5.650 yerleşim). Kapsam kimlikleri: `altinorda, kirim, kazan, nogay, sibir-hanligi, astarhan, kasim` (+ komşu kayıtlar: `kipcak`, `kefe-gazaria`, `kazak-hanligi`). Not: `astrahan`/`sibir`/`cuci`/`buyuk-orda` kimliği YOK; Astrahan = `astarhan`, Sibir = `sibir-hanligi`, Büyük Orda ayrı künye değil (Altın Orda'ya `t:1502` bağlı).

## 1. Künyeler (`data/devletler.js`; 7 kimlik)

BOYALAR = `arac/renkler.py` metin taraması (`harita` ya da `id`). **Hayalet kimlik: 0/7** (hepsi tanımlı). `s:` = `GIRDI_DOSYALARI`taki (`arac/girdi_listesi.py`) kayıt sayısı.

| id | f | t | harita | gömülü kron. | `s:` kaydı (yer) | künye aşımı |
|---|---|---|---|---|---|---|
| altinorda | 1242-01-01 | 1502-01-01 | altinorda | 5 | 177 (159) | **25** (24'ü `1281→1502-03-01`, t 2 ay aşar) |
| kirim | 1441-01-01 | 1783-04-19 | kirim (`tabi:` 1475-06-06→1774-07-21 osmanli) | 9 | 39 (32) | 0 |
| kazan | 1437-01-01 | 1552-10-02 | kazan | 15 | 10 (10) | 0 |
| nogay | 1440-01-01 | 1783-01-01 | nogay | 6 | 14 (14) | 0 |
| sibir-hanligi | 1430-01-01 | 1598-08-20 | sibir-hanligi | 4 | 6 (6) | 0 |
| astarhan | 1466-01-01 | 1556-01-01 | astarhan | 5 | 6 (6) | 0 |
| kasim | 1452-01-01 | 1681-01-01 | (boş; `id`ye düşer) | 14 | 1 (1) | 0 |

Tespit: ① Altın Orda `s:` kayıtlarının 24'ü `t:1502-03-01` (künye 1502-01-01) → 2 ay künye aşımı; `denetle` künye-aşım denetimi bunu "mazur/bilinen" mi sayıyor ölçülmedi. ② `kirim` künyesi 1475 öncesi `tabi:` yok doğru; ama Kırım `s:` kaydı yalnız 39 (hepsinde gün-dışı `-01-01` olmayan uç var) — Hanlık 340 yıl, 32 yer: seyrek. ③ Künye kaynakları: `kaynak:"altin-orda-hanligi"/"kirim"/"kazan-hanligi"/"nogaylar"` (ek okuma/ansiklopedi anahtarı). ④ `ic_not_f`/`ic_not_t` `ÇELİŞKİ-1113 ALTIN-ORDA` ile Altın Orda başlangıcı, Kırım kuruluşu (Hacı Giray 1427/1441/1443 TDV "kesin bilinmemektedir"), Sibir 1430, Kazan 1552-10-02 hakemli kapatılmış — `CELISKI-DEFTERI.md`'de açık olanlar bu ölçümde okunmadı.

## 2. Kronoloji (tekilleştirilmiş: `kimlik` ya da `t|b`)

Birleşik (devlet alanı etiketli + künye-gömülü + etiketsiz dosya-kapsamı): **293 madde**; gün hassasiyetli (`-01-01` dışı) **96**; `kaynak:` boş **30**. Kimliğe göre: altinorda 69 · kirim 108 · kazan 48 · nogay 19 · sibir-hanligi 25 · astarhan 9 · kasim 17 (örtüşme var, toplam ≠ 293).

Dosya-kapsamı (devlet etiketi taşımaz, `d:`/`devlet:` alanı yok): `kronoloji_kirim.js` **92** (gün 34, kaynaksız 0, 1441-1792), `kronoloji_altinorda.js` **44** (gün 11, kaynaksız 0, 1281-1502), `olaylar_p0043kirim.js` **4** (gün 3). Kalanı `kronoloji_orta_asya` 63 (Kazan/Nogay/Sibir/Astarhan ağırlıklı), `kronoloji_cok_*` ~20, `kronoloji_sinir_*` ~11. **Uyarı:** dosya-kapsamlı 140 maddenin devlet kimliği alanda değil, dosya adında; Değişmez 2 ve kimliğe göre sorgular bunları görmez → K1'de etiketleme işi.

Yarım yüzyıl yoğunluğu (birleşik): 1200:8 · 1250:12 · 1300:15 · 1350:18 · 1400:21 · 1450:38 · 1500:46 · 1550:63 · **1600:20 · 1650:13 · 1700:9** · 1750:29 · 1800:1. Çukur: **1600-1749 toplam 42 madde** (Kırım'ın Osmanlı vasalı olduğu en olaylı yüzyıl; 1736/1769 Rus akınları, 1711 Prut var).

Anahtar olay kontrolü (birleşik küme, tarih öneki): **VAR:** 1475-06-06 (Kefe; ×2) · 1502 Büyük Orda'nın sonu · 1552 Kazan (×2) · 1571-05-24 Moskova (Devlet Giray; 1 gün, 1571-01-01 yalnız yıl) · 1572-08-12 Molodi · 1648-05-16 Hmelnitski ittifakı · 1683-09-12 Viyana · 1711-07-08 Prut · 1736-06-27 Bahçesaray · 1774-07-21 Küçük Kaynarca · 1783-04-19 ilhak. **YOK (yıl öneki taramasında):** 1517, 1574, 1590, 1598 (Sibir sonu künyede 1598-08-20; madde ayrı yok), 1635, 1699 Karlofça, 1769 (Kırım Han Kırım Giray seferi/Rus Kırım akını). Gün/yıl ayrımı: 1552, 1556, 1578, 1502 maddeleri yalnız-yıl (`-01-01`).

**Değişmez 2 yaklaşığı** (7 kimliğin `s:` f/t uçları): **51 tekil kırılma günü**; ±30 gün içinde birleşik kümede madde olmayan **20**: 1250-01-01, 1272, 1283, 1301, 1325, 1349, 1356, 1359, 1365, 1370-04-09, 1379, 1382, 1401, 1427, 1446, 1501-07-01, 1502-03-01, 1555, 1663, 1781. Çoğu Altın Orda dönemi yerleşim geçişi (Harezm/Kırım/Tebriz sınırı) ve 1502-03-01 (künye 1502-01-01'den 2 ay sonra; 1502 maddesi tek günlük ±30'a girmiyor). **Gerçek Değişmez 2 evreni `kronoloji_sinir*`+`olaylar*`; `denetle` koşturulmadı → "ölçülemedi" (kapı ölçer).** Yukarıdaki sayı dosya-kapsamlı 140 maddeyi de sayar; yalnız etiketli sayılsa 27.

## 3. Kişi (tablo: `data/kisiler*.js` + `padisahlar.js` = 481 kayıt)

Kart **VAR (6):** Batu Han (`ad:"Batu Han"`), Hacı Giray, I. Mengli Giray, Devlet Giray (hangi Devlet Giray: I/II belirsiz; ölçülmedi), Edigü, Uluğ Muhammed (Kazan kurucusu; kart ayrı) + komşu: Timur, Cengiz Han, Küçüm Han (Sibir), Şeybânî Han. **YOK (kartsız, ≥18):** Cuci, Berke Han, Özbek Han, Canibek, Toktamış, Mamay, Şeyh Ahmed (Büyük Orda), Kuçum Han, Sahib I Giray, Mehmed Giray, Selim I Giray, Devlet II Giray (Prut), Gazi Giray II, İslam Giray III, Şahin Giray (son han), Kaplan Giray, Murad Giray (1683 Viyana hanı), Kırım Giray. `hukumdar*.js` tabanda yok. **Kartsız sayısı (istenen adaylar 20/26): ≈20.** Ek okuma kartı olan ama kişi kartı olmayan: Murad Giray ("1683'te Kırım hanı ihanet mi etti?"), Şahin Giray ("hain miydi").

## 4. Yer (`GIRDI_DOSYALARI` 129 dosya, 5.650 yerleşim; tam-ad/kapsama araması)

**VAR:** Saray (Selitrennoye) = Saray-Batu (`yerlesimler_h2_rusya.js:379`, kur 1241 yıl, `altinorda` zinciri, kaynak TDV) · Kefe (Kaffa) · Bahçesaray · Karasubazar · Or Kapı (Ferahkirman/Perekop) · Kerç · Azak · Gözleve (Kezlev) · Sudak (Suğdak) · Arabat · Yenikale · Taman · Kazan · Astrahan · Tobolsk (İsker) · Bulgar (Bolgar) · Kasimov · Tümen (Çimgi-Tura) · Kuban (Yekaterinodar) · Terek deltası. **YOK / belirsiz (ölçülmedi):** Saray-Berke (Yeni Saray/Saray-ı Cedid; Saray (Selitrennoye) ayrı mı?), Sarayçık, Çufut Kale/Kırkyer (kronolojide "Eski Kırım (Solhat)" `yer_id`; Çufut adı yok), Mancup, Balıklava (arama sonucu yok), Akkerman (aranan, yok), Karasu (Karasubazar var; Karasu-Bazar ≠ Karasu eşleşmesi doğrulanmadı). `yerlesimler_kirim.js` (9 nokta) **canlı listede** (`girdi_listesi.py:48`, "HENÜZ CANLI DEĞİL" başlık yorumu eskimiş).

## 5. Ek okuma (ana taban: 1.147 kart, 44 `ekokuma_*` değişken adı)

Konu-ilişkili (başlık/kimlik taraması): **≈16 hanlık + 3 komşu** (Kırım Savaşı 1853 ×2 = ayrı konu; Çerkes sürgünü; ayrıca regex gürültüsü "soykırım" elendi). Tür: tartışma 14 · savaş-hikâyesi 3 · antlaşma 2 · sebep-sonuç 1 · karşı-anlatı 1 · **kimdir 0 · magazin 0**. Kırım'a özgü: `ekokuma_kirimrus.js` 5 (Moskova akınları, pominki/harac, esir ticareti, Çarlık-Sovyet, Ukrayna-Kırım Tatar-Türk) · Küçük Kaynarca 1774 · İstanbul Antlaşması 1784 · `karsi-kirim-1783` · `kirim-eminek-kefe-1475` · `savas-kefe-1454` · `statu-kirim-hanligi` · `tartisma-karadeniz-kirim-tatar-nogay` · Kutsal İttifak tabi devletler 1683-99 · `tartisma-murad-giray-1683-viyana` · `tartisma-sahin-giray-hain-mi`. **Altın Orda'ya özgü kart: 0** (Cuci Ulusu, Kulikovo, Timur-Toktamış, Moğol boyunduruğu tartışması yok). Kazan/Astrahan/Sibir/Nogay kartı: Nogay 1 (`tartisma-karadeniz-kirim-tatar-nogay`), diğeri 0 (Kazan 1552 ilhakı kartı bulunamadı; ölçülmedi). **`origin` dallarında `kirim*`/`altin-orda*`/`ekokuma-kirim*` dalı YOK** (`git ls-remote origin`; yalnız `ekokuma-rusya-1125`, `rusya-kronoloji-1209(b)`, `umit-1115c-rusya`; içerikleri açılmadı).

**Boşluk (tespit):** kimdir 0; magazin 0; Moskova yangını 1571 kartı, Karlofça'da Kırım, Gazi Giray II'nin Osmanlı-İran seferleri/Kırım hanının Osmanlı'ya askerî rolü, Çerkes/Nogay esir-köle ticareti ayrı, Altın Orda bölünmesi (1419/1441), Kazan düşüşü, Sibir-Yermak, Şahin Giray reformları yok.

## ÖNERİLEN İŞ PLANI

| iş | kapsam | tahmini madde | kaynak |
|---|---|---|---|
| **K1 Kronoloji çekirdeği** | (a) 140 dosya-kapsamlı maddeye `devlet:` etiketi (kronoloji_kirim/altinorda/p0043kirim) — 0 yeni olay; (b) yıl-öncelikli boşluklar: 1517, 1574, 1590, 1635, 1699, 1769, 1598 Sibir sonu (günlü); 1600-1749 çukuru (Rus Azak/Kırım seferleri 1687/1689, 1695-96, Gazi Giray II 1590s, Kırım-Leh akınları, Kefe-Karasu), Altın Orda tahta çıkış/ölüm günleri (Berke, Özbek, Toktamış, Edigü, Timur'un 1391 Kondurça/1395 Terek günleri var?); (c) 1250-1400 maddesiz 12 kırılmanın kapatılması (Altın Orda yerleşim geçişleri) | ~35 yeni + 140 etiket + ~30 kaynaksız tamamlama | TDV (Altın Orda, Kırım Hanlığı, Hacı Giray, Mengli Giray, Devlet Giray, Gazi Giray II, İslam Giray, Şahin Giray), EI² (Brill), Encyclopedia of Ukraine, Treccani; İnalcık (Kırım hanlığı ve Osmanlı); Fisher, *The Crimean Tatars* (1978) |
| **K2 Harita uyumu** | Altın Orda 24 `s:` kaydı t 1502-03-01 → künye aşımı kararı (kayıt kısalt ya da künye uzat; kaynak: Büyük Orda 1502 günü); `kasim` `harita:` boş; Kırım `s:` seyrekliği ölçümü (39 kayıt/340 yıl); Saray-Berke/Sarayçık/Çufut Kale/Mancup/Balıklava/Akkerman yer-var-mı + mükerrer taraması (3 km) | ~10-15 kayıt | TDV, iPSB/EI², Fisher |
| **K3 Kişi** | öncelik 12: Berke, Özbek, Canibek, Toktamış, Şeyh Ahmed, Sahib Giray, Devlet II Giray, Gazi Giray II, İslam Giray III, Murad Giray, Şahin Giray, Kuçum; +Cuci/Mamay | ~14 kart | TDV, EI², İnalcık |
| **K4 Yer-olay** | Saray-Batu/Berke yer kartı, Kefe, Bahçesaray, Or Kapı, Çufut Kale, Kazan 1552 ve Moskova 1571 olay-yer kartları | ~12 | TDV, Belleten, DergiPark OTAM/Tarih Dergisi |
| **K5 Ek okuma/tartışma/magazin** | Altın Orda kimdir (Batu, Berke, Toktamış), Moğol boyunduruğu tartışması, 1571 Moskova yangını (savaş-hikâyesi), Kazan 1552, Kırım-Osmanlı vasallık (hâkimiyet/ittifak), Gazi Giray II/Devlet Giray magazin, Kırım esir ticareti zaten var | ~15 yeni (mevcut ≈16) | TDV, EI², Fisher 1978, İnalcık, Encyclopedia of Ukraine |

**Öncelik:** K1(a) etiket + K1(b) → K3 → K5 → K2 → K4. Kaynak: Britannica/Vikipedi kullanılmaz; çelişkide Hakemli karar kuralı (özellikle Hacı Giray 1427/1441/1443, Altın Orda kuruluşu 1241/1242, Rusya Jülyen günleri Gregoryene çevrilip `ic_not` beyanıyla). Bu turda `denetle` koşturulmadı; "20 maddesiz kırılma" yaklaşıktır.
