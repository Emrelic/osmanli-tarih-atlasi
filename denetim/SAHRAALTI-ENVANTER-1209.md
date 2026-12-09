# SAHRA-ALTI AFRİKA — SALT-OKUMA ENVANTERİ (9 Aralık 2026)

**Taban:** yerel `origin/main` @ `afe4329aa` (dal `sahraalti-envanter-1209`). **Ağ yoktu** (`github.com` çözümlenemedi): `git fetch` ve `ls-remote` BAŞARISIZ → uzak dal listesi yerel `git branch -r` önbelleğinden okundu (**ölçülemedi: taze uzak durum**). Hiçbir data dosyası değişmedi; denetle/paketle/koşu/push_kapisi yok → Değişmez 1/2/3/8 **ölçülemedi**. Ölçüm: scratchpad `sa.js`/`sa2.js` (node+vm `data/devletler.js`; kronoloji/yerleşim **satır-bazlı regex**, kaba; `paket_*` ve `ceviri_*` hariç).
**Mükerrer:** `sahraalti*/mali*/songhay*/bornu*/zimbabwe*/swahili*` dalı **yok** (önbellekte). Habeşistan (`habesistan-envanter/E1/E2/E3/E5-1209`) HARİÇ. Eski çalışma (tekrarlama, oku): `denetim/KRONO-AFRIKA-0929.md` (54 aday → `kronoloji_cok_afrika.js` 9 madde), `INCE-BATI-AFRIKA-0930.md` (14 madde/9 künye), `DEVIR-AFRIKA-0904.md`, `DEVIR-KRONOLOJI-BATI-AFRIKA-2-0905.md`, `KRONOLOJI-BATIAFRIKA*.json`, `BOLGE-afrika-1..8-1115c.md`, `NOKTA-AFRIKA-0917.md`, `A-AFRIKA-0078-0924.md`; dallar `sehir-afrika-1116/1118b`, `umit-1115c-afrika`, `umit-21-sudan-1121`. Sudan/Funj hariç.
**Kapsam:** `bolge ∈ {bati,orta,dogu,guney}-afrika`, `f<1924`, Habeş/Sudan/Somali kimlik regex'i elenmiş → **~230 künye** (≈70'i sömürge/mandalar). Hayalet kimlik (BOYALAR `arac/renkler.py` metin taraması): **3** (`fransiz-kamerun-mandasi`, `ingiliz-tanganika-mandasi`, `ruanda-urundi-mandasi`; hepsi çekirdek dışı); çekirdek devletlerde **0**. `harita:` dolu çekirdek künye **0** (yalnız `adal/kaffa/cimma/sidamo/vollayta/somali` ve mandalar).

## 1. Çekirdek künyeler (`data/devletler.js`; Kron.= tekil madde, künye-gömülü dahil; `s:`= `d:"id"` sayısı `yerlesimler*`/`yer_yama*`)
| Künye id | f → t | Kron. | günlü (`-01-01` dışı) | `s:` |
|---|---|---|---|---|
| `wagadu-gane-erken` / `gane` | 0701→1076 / 1000→1076 | 3 / 3 | 0 / 0 | 0 / 0 |
| `susu-kralligi` | 1076→1235 | 4 | 0 | 0 |
| `mali-imparatorlugu` | 1235→1670 | **15** | 0 | 6 |
| `songhay-imparatorlugu` | 1464→1591-04-13 | 9 | 2 | 6 |
| `kanem-bornu` | 0800→1905 | **5** | 0 | 21 |
| `hausa-sehir-devletleri` | 1000→1808 | 7 | 1 | 4 |
| `sokoto` | 1804→1903-07-27 | 14 | 4 | 8 |
| `asanti` / `dahomey` | 1701→1902 / 1625→1894 | 11 / 9 | 2 / 0 | 2 / 1 |
| `benin-kralligi` / `oyo-imparatorlugu` | 1180→1897-02-18 / 1400→1836 | 6 / 5 | 1 / 0 | 3 / 1 |
| `kongo-kralligi` / `ndongo` | 1390→1914 / 1500→1671 | 5 / 14 | 1 / 3 | 4 / 1 |
| `zimbabve-kralligi` / `mutapa` / `rozvi` | 1100→1450 / 1450→1695 / 1684→1840 | 4 / 5 / 6 | 0 | 1 / 1 / 4 |
| `svahili-sehirleri` / `kilva-sultanligi` | 1000→1698 / 0975→1505 | 34 / 5 | 8 / 0 | 14 / 3 |
| `umman-zengibar` / `zengibar-bagimsiz-sultanlik` | 1698→1964 / — | 10 / ölçülmedi | 6 | 22 |
| `fezzan` (1550→1812) | | 1 (çekirdek taraması) | — | ölçülmedi |
| `vaday`/`bagirmi`/`massina`/`tekrur`/`agadez` | | 13/5/5/7/13 | 3/0/2/3/6 | 6/3/4/6/4 |
| `nri`/`akwamu`/`kebbi`/`dendi`/`bono-manso` | | 9/4/4/5/3 | 0-1 | **0** (nri, akwamu, kebbi, dendi, bono) |
Çekirdek 12 büyük devlette (Mali…Kongo) **günlü madde toplamı ≈ 11/110 (%10)**; ötesi `YYYY-01-01`. Kaynaksız (satırda `kaynak|ic_not|"d"` yok): çekirdekte **0** (kaba; `svahili` 28, `buganda` 19 kaba sayım başka kümede). Künye aşımı (`s:` f/t ↔ künye): **ölçülmedi** (denetle yok). Hükümdar-öncesi/sonrası: `mali` t=1670 TDV'de yok (künye `kaynak:` ⚠️ notu var). `oyo` 1836 sonrası, `asanti` 1874-02-04 sonrası zincir kontrolü gerekir.
**Künyesi bulunamayan (id grep):** Gao ayrı (Songhay içinde), Kano/Katsina/Zazzau tek tek (Hausa künyesinde), İfe (Yoruba çekirdeği; `nri`/`oyo` ayrı), Kayor/Valo/Segu var; `kongo` 1665-10-29 sonrası parçalanma ve Afonso I dönemi künyesi yok; Zanzibar Umân (`umman-zengibar`) var, Mombasa/Kilwa-Portekiz kronolojisi `svahili`.

## 2. Kronoloji yoğunluğu (çekirdek 33 kimlik, tekil, 50 yıllık; `kronoloji*/olaylar*`, künye-gömülü hariç)
950:1 · 1250:1 · 1300:7 · 1350:5 · 1400:3 · 1450:9 · **1500:14** · 1550:11 · 1600:3 · 1650:2 · **1700:1** · 1800:6 · 1850:6 · 1900:5 (toplam dosya-bazlı 82). **Boş: 0800-1250** (Gana/Susu/Kanem kuruluşu), **1600-1800** (Tombuktu Fas fethi sonrası, Arma, Bornu zirvesi sonrası, Oyo/Dahomey/Aşanti yükselişi, Kongo 1665 Mbwila), 1250-1300 tek madde. **Çekirdek dosyalar:** `kronoloji_dogu_afrika.js` 218 madde (190 devletli; 28 çekirdek), `kronoloji_sinir_guney_g8` 13, `..._amerika_afrika3_1024` 9, `kronoloji_cok_afrika` 9 (9 devletli), `..._ince_bati_afrika` 14 (14), **etiketsiz:** `kronoloji_cok_ince_dg_afrika` 28/0 devletli, `kronoloji_cok_once1281_afrika` 52/0, `kronoloji_cok_derin_asya_afrika_1024` 66/0 (bunların `devlet:` anahtarı yok; `kimlik`+`odak_yer` taraflı olabilir → **ölçülmedi: `taraflar` formatı**). Bornu yalnız **5** madde (1 dosya-bazlı) — Osmanlı bağı: Bornu-Osmanlı 1577 (Mai İdris Alooma-III. Murad elçilik) **bulunamadı**; Fezzan 1 madde. Mansa Musa 1324 hac `mali` içinde VAR (m-023767, **yalnız yıl**, günlü değil).

## 3. Kişiler (`data/kisiler.js` 288 kayıt + `padisahlar.js`)
Sahra-altı kartı **13** (`devlet:` çekirdek ile): VAR: Sundiata Keita, Sünnî Ali, Askiya Muhammed, İdris Alooma, Osman dan Fodio, Muhammed Bello, Oba Ewuare, I. João (Nzinga a Nkuwu, Kongo), Kraliçe Nzinga, Shaka, Said bin Sultan (+Ahmed bin Said, Umân). **YOK:** Mansa Musa, Afonso I (Mbemba), Osei Tutu, Gezo/Agaja, Mai Dunama, Askiya Davud, Mohammed Rumfa, Mutota, Oranmiyan, Ahmed Baba, El-Hac Ömer Tall, Samori Ture, Seku Amadu, Rabih, Ali Ghaji (regex taraması; yazım varyantı elle teyit). Kart alanları (`f/t`, `donem`) ölçülmedi.

## 4. Yerler (`data/yerlesimler*.js`, `ad:` regex; `s:` değil adın varlığı)
**VAR:** Timbuktu (yerlesimler.js:1202, zincir TDV'den okunmuş), Gao, Djenné, Kilwa, Zanzibar, Kano, Sokoto, Niani, Katsina, Zaria, Benin City, Abomey, Kumasi, Mombasa, Agadez, Oyo, Awdaghust, Walata, Mogadişu, Sofala, Lamu, Pate, Malindi, Khami, Mapungubwe, Great Zimbabwe, Segu, Ouagadougou, Elmina, Axim, Loango, Ile-Ife, Ilorin, Kukawa. **YOK:** Kumbi Saleh, Ngazargamu (Bornu başkenti), Mbanza Kongo (São Salvador), Njimi, Gwato, Ibadan, Nri, Ouidah/Vida (Dahomey limanı). Eşleme regex'i adla; varyant elle bakılmalı (ör. Kumbi Saleh/Kumbi, Ngazargamu/Gazargamu, Mbanza Kongo/São Salvador). Kano/Timbuktu `yer_id:` bağı kronolojide: ölçülmedi.

## 5. Ek okuma (`data/ekokuma*.js`, 104 dosya, başlık taraması)
Sahra-altı müstakil kart: **0** (başlıkta Mali/Songhay/Timbuktu/Sokoto/Zimbabve/Kilve/Bornu/Aşanti/Dahomey/Kongo/Benin **yok**; yalnız Doğu Afrika eyaletleri idarî yapısı, Habeş eyaleti (HARİÇ), Somali himaye antlaşmaları). Osmanlı bağlantılı: Bornu-Osmanlı, Fezzan, Trablusgarp-Sahra yolu, Hac yolu Mali **YOK** (başlık; içerik okunmadı).

## ÖNERİLEN İŞ PLANI
Kaynak: TDV [Mali, Songhay, Tinbüktü, Sokoto, Bornu, Afrika, Gana, Kilve, Zengibar, Fizan], EI² [Mālī, Songhay, Bornū, Sokoto, Kilwa, Zanzibar], Cambridge History of Africa (c.1050-1600, 1600-1790, 1790-1870), hakemli dergi (JAH, Africa, IJAHS); Britannica/Vikipedi değil. Önce `CELISKI-DEFTERI.md` + yukarıdaki eski devir belgeleri oku (tekrar araştırma yok).
- **F1 kronoloji:** (a) boşluklar 0800-1250 (Gana-Sosso Kirina 1235, Kanem Hume), 1600-1800 (Tombuktu 1591 Tondibi, Arma, Mbwila 1665, Osei Tutu/Aşanti 1701), 1900+; (b) Bornu-Osmanlı 1577, Fezzan 1550-1812, Sokoto 1804 günlü (Gobir/Tsuntua, hicret), Mansa Musa 1324 hac gün teyidi (Hicrî kuralı); (c) `kronoloji_cok_ince_dg_afrika` / `once1281_afrika` / `derin_asya_afrika_1024` 146 maddede `devlet:`/`taraflar` etiket sınaması; (d) günlü oranı (çekirdekte ≈%10) için gün teyidi.
- **F2 harita/yerleşim:** `s:` 0 olan çekirdek künyeler (`gane`, `wagadu-gane-erken`, `susu`, `nri`, `akwamu`, `kebbi`, `dendi`, `bono-manso`); Kumbi Saleh, Ngazargamu, Mbanza Kongo, Njimi, Ibadan, Ouidah ekle (mükerrer 3 km); künye aşımı ölçümü (denetle ayrı worktree'de); `fezzan` ve Kongo/Afonso I dönemi künye kararı.
- **F3 kişi:** ≥12 kart (Mansa Musa, Afonso I, Osei Tutu, Gezo, Mai Dunama, Askiya Davud, Rumfa, Ahmed Baba, Ömer Tall, Samori, Seku Amadu, Rabih).
- **F4 yer-olay:** Mansa Musa 1324 Kahire/Mekke, Tondibi 1591-03-12 (Tombuktu), Sokoto 1804, Tombuktu ele geçirme zinciri, Kilwa 1505 Portekiz, Bornu-Osmanlı olay↔yer bağı.
- **F5 ek okuma:** ≥8 kart (Gana-Mali-Songhay hac ve altın yolu, Tombuktu ilim merkezi, Bornu-Osmanlı 1577, Sokoto Cihadı, Kilwa-Zanzibar Umân, Great Zimbabwe, Kongo-Portekiz 1491-1665, Dahomey-Aşanti köle ticareti).
- Sıra (tahmin): F2 (`s:` 0 ve eksik yerler) → F1(c,b) → F3 → F4 → F5.
