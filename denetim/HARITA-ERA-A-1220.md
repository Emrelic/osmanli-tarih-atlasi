# HARİTA ERA-A: 2000 → 1960 site ↔ CShapes 2.0 karşılaştırması (20 Aralık 2026, oturum A)

**Referans:** CShapes 2.0 (Schvitz, Girardin, Rüegger, Weidmann, Cederman, Gleditsch 2022, *J. Conflict Resolution* 66(1);
`Documents/atlas-kaynaklar/cshapes2/`, CC BY-NC-SA, repoya girmez, geometri kopyalanmaz — yalnız ölçüm).
**Yöntem (ölçüldü):** (a) canlı sitede `tarihAyarla(gun)` + `harita.jumpTo` + `queryRenderedFeatures` (bütün dolgu
katmanları), CShapes'in her ülkesi için iç nokta; katman son eki `@dolgu` = `dolgu-b-alan` (cins `bosluk`: peteksiz yer en
yakın sahibe boyalı), `-` = hiçbir katmanda yok. (b) 70 olay günü ±1 gün: `devletler_harita.js` dökümü (çözülmüş; MAC) ↔ olay noktası.
**Kapsam:** 1999-12-31 tam kesit (177 ülkenin ~150'si okundu) + olay çiftleri: Afrika 1960 (17), 1961-1990 bağımsızlıkları (45),
SSCB/Yugoslavya/Çekoslovakya/Almanya/Yemen/Namibya/Hong Kong/Makao/Kosova/Eritre. **Tuzak:** nokta tek örnek; küçük/ada
ülkelerde sorgu gürültülü. **Önemli:** Bu rapordaki hiçbir düzeltme siteye ancak MAC'te tam koşudan sonra yansır (yayın = son koşu).

## A. Doğru çıkan olaylar (±1 gün, 20 Aralık 2026 canlı site)
Hong Kong 1997-07-01 · Makao 1999-12-20 (önce `makao-portekiz`, 12-21 `cin-halk-cumhuriyeti`) · Çekoslovakya 1993-01-01 ·
Slovenya/Hırvatistan 1991-06-25 · Makedonya 1991-09-08 · Bosna 1992 (03-02 Yugoslavya → 04-28 Bosna; CShapes 1992-04-06) ·
Yemen 1990-05-22 · Almanya 1990-10-03 · Namibya 1990-03-21 · Baltık 1991-09-05'te ayrı · Kosova 1999-06-12 `unmik-kosova` ·
Güney Vietnam 1975-04-30 → 05-01 · Batı Sahra 1976-02-26 · Bangladeş 1971-12-16 · Botsvana 1966-09-30 · Kongo 1960-06-30 ·
Afrika 1960'ın çoğu (Kamerun, Togo, Madagaskar, Somali, Dahomey, Burkina, Fildişi, OAC, Kongo-B, Gabon, Mali, Nijerya,
Moritanya) · Sierra Leone 1961 · Kuveyt 1961 · Tanganyika 1961 · Goa 1961-12-19 · Cezayir 1962-07-05 · Uganda · Kenya · Zanzibar ·
Malavi · Zambiya · Gambiya · Lesoto · Svaziland · Ekv. Gine · Fiji · Bahreyn · BAE (önce `ingiltere`) · Sikkim 1975-05-16 ·
Mozambik · Angola · Zimbabve · Belize · Solomon.

## B. Hata / şüphe tablosu
Sütunlar: tarih · yer · gerçek (kaynak) · sitede ne var · ağırlık · durum.

| # | Tarih | Yer | Gerçek (kaynak) | Sitede | Ağırlık | Durum |
|---|---|---|---|---|---|---|
| 1 | 1975-11-25 → 2000 | Surinam iç kesimi | Surinam bağımsızlığı 1975-11-25, ülke iç bölgeyi kapsar (CShapes gw115) | Beyan noktaları `oyana-trio-halklari` 1281→2000; d2000 hattı `surinam|brezilya` ile birleşince iç nokta (-55.5,4.0) 1975-11-26'da `brezilya-cumhuriyeti`'ne düşüyor | yüksek | **DÜZELTİLDİ (veri)**: 2 Beyan noktası 1975-11-25'te `surinam`'a devredildi; koşu bekler |
| 2 | 1966-05-26 → 2000 | Guyana iç kesimi | Guyana bağımsızlığı 1966-05-26 (CShapes gw110) | Rupununi noktası `macushi-wapishana-halklari` 2000'e dek (iç nokta 1966 ve 1999'da halk) | orta | **DÜZELTİLDİ (veri)**: 1 Beyan noktası 1966-05-26'da `guyana`'ya devredildi; koşu bekler |
| 3 | 1960-2000 | Brezilya Amazonu | Brezilya ülkesi bütün (CShapes gw140, 1886'dan beri) | 13 Beyan noktası (`mato-grosso-rondonia`, `xingu`, `purus-madeira`, `ge-kayapo`, `yanomami`, `mundurucu`, `oyana-trio`(BR), `waiwai`, `macushi`(BR)) 2000'e dek halk kimliğinde; 1999'da Gê/Kayapó vb. iç noktalar halk | orta | **AÇIK, karar gerekli**: `not:` "1281-1923 BEYAN" diyor ama dönem 2000'de bitiyor; devir tarihi (1923? 1960?) ve Brezilya'ya devretme politikası Emre/KASA kararı; bu oturum dokunmadı |
| 4 | 1999-12-31 | Laos orta kesimi | Laos bağımsız (gw812) | iç nokta (104.7,18.2) `vietnam-dc`; Laos geometrisi yalnız 2 parça (Vientiane+kuzey); Thakhek/Savannakhet/Pakxé civarında yerleşim yok (en yakın nokta Vinh, Vietnam) | yüksek | AÇIK (yerleşim kapsamı / D-H2000-1214-1 ile aynı kök); D/E hat koşusu bekliyor |
| 5 | 1999-12-31 | BAE | BAE 1971-12-02, Abu Dabi iç kesimi BAE | iç nokta (55.14,24.36) `umman` | yüksek | AÇIK (aynı kök: Liva/Al Ain yerleşimi yok) |
| 6 | 1999-12-31 | Delikler | CShapes sahip | `-`: Nepal (83,28.4), Çin/Qinghai (98.6,36.9), Libya (17.2,26.3), Uganda (32.7,1.4), Niger/Aïr (9.9,17.6), Papua Y.G., Fr. Polinezya, Maldivler | yüksek | AÇIK (D-H2000-1214-1: atlas kara alanının %24,6'sı delik) |
| 7 | 1999-12-31 | Cibuti | Cibuti 1977-06-27 (gw522) | (43.1,11.6) 1977'de `-` (1999'da `cibuti`) | düşük | örnek gürültüsü olabilir; ölçülecek |
| 8 | 1984-01-01 | Brunei | Tam bağımsızlık 1984-01-01 (CShapes gw835) | Brunei ve Sarawak/Sabah noktaları 1963-sonrası `ingiliz-malaya` (boya anahtarı) | düşük | `harita:` anahtarı olabilir, Brunei `brunei-sultanligi` 1 parça; ölçülecek |
| 9 | 1999-12-31 | Moritanya/Sahra | Moritanya-Batı Sahra | Moritanya iç nokta 2 kez `sahra-arap-demokratik-cumhuriyeti` | orta | AÇIK (Batı Sahra sınırı 1976-1991; `sahra-arap-demokratik...` Polisario toprağı fazla büyük) |
| 10 | 1999-12-31 | Mısır, Ürdün, Cezayir, Libya, Lübnan, Kolombiya, Norveç, Özbekistan vb. | sınır noktaları | birkaç iç noktada komşu devlet (Mısır→Libya, Ürdün→Mısır, Cezayir→Tunus, Norveç→Finlandiya, Lübnan→Suriye, Kolombiya→Peru, Türkmenistan→İran, Özbekistan→Kazakistan) | orta | AÇIK; sınır hatları (D/E/F) 2000'de yok, petek sınırı yaklaşıktır (D-H2000-1214-1) |
| 11 | 1991-12-25 | SSCB cumhuriyetleri | CShapes'te Rusya (SSCB) 1991-12-26'ya dek tek; 12 cumhuriyet 12-26 | site 12 cumhuriyeti 12-25'te ayrı gösteriyor (bildirge tarihleriyle) | bilgi | TANIM FARKI (bağımsızlık bildirgeleri 1991-04…12 ↔ CShapes tanınma); Baltık 1991-09-06 öncesi (09-05) ayrı görünüyor (Ağustos darbesi sonrası fiilî) |
| 12 | 1960-1999 | Künye kimlikleri | `irak-kralligi`, `misir-kralligi`, `sovyet-rusya`, `meiji-japonya`, `habesistan`, `romanya-kralligi`, `macaristan-naiplik` | 1999'da bu kimlikler boyuyor | — | **HATA DEĞİL**: `devletler.js` `harita:` boya anahtarı (D-H2000-1214-1: bu bulgu geri çekildi) |
| 13 | 1960-1999 | Doğu Timor | Portekiz 1975-11-28 Fretilin ilanı, Endonezya 1975-12-07 işgal, 1976-07-17 ilhak | 1975-12-08'den itibaren `endonezya-dogu-timor` | düşük | tanım farkı (fiilî işgal) |

## C. Düzeltmeler (veri, bu oturum)
`data/yerlesimler_gamerika.js`: 3 Beyan noktası (`Beyan K4.5 B59.5`, `K3.5 B56.5`, `K3.5 B54.5`), dönem ikiye ayrıldı;
kaynak CShapes 2.0 gwcode 110/115 başlangıç günleri (+ `devletler.js` künye f ucu 1966-05-26 / 1975-11-25).
**Ölçülmedi:** koşu sonrası görüntü (koşu MAC'te, tam koşu yapılmadı); `denetle` sonucu aşağıda/raporda.

## D. 2. parça (20 Aralık 2026, aynı gün)
**Yöntem:** 1960–1999 arası 12 kesitte (1960-12-31 … 1999-12-31) CShapes ülke başına 6 iç nokta ↔ `devletler_harita.js` dökümü; "bir kimlik iki ülkeyi boyuyor" sızıntı taraması + civar yerleşim sahipleri.

| # | Yer | Gerçek | Sitede | Durum |
|---|---|---|---|---|
| 14 | Cibuti 1977 | Cibuti 1977-06-27 | Cibûtî/Obok/Tacûra yerleşimleri 1977-06-28'de `cibuti`; tarayıcıdaki `-` örnek gürültüsüydü | **HATA DEĞİL** (ölçüldü: veri sahibi doğru) |
| 15 | Brunei 1965-1999 | Brunei gw835 | Brunei iç noktası `ingiliz-malaya` (tek Brunei yerleşimi doğuda; batı Baram/Sarawak peteklerine emiliyor) | **DÜZELTİLDİ (veri):** Seria, Tutong, Bangar (Temburong) noktaları `brunei-sultanligi` (koordinat YAKLAŞIK, beyanlı); koşu bekler |
| 16 | Maldivler 1965-1999 | Maldivler gw781 | güney atol noktası `-` (tek yerleşim Malé) | **DÜZELTİLDİ (veri):** Hithadhoo (Addu), Kulhudhuffushi (YAKLAŞIK koordinat, beyanlı); koşu bekler |
| 17 | BAE 1965-1999 | BAE | BAE iç noktası `umman` (1971 öncesi de) | **DÜZELTİLDİ (veri):** Al Ayn, Dubai, Al Fujayrah (NE 10m; mevcut: Abu Dabi, Şârika, Ras el-Hayme, Ümmü'l-Kuveyn) |
| 18 | Laos 1953-2000 | Laos | orta/güney Laos `vietnam-dc` | **DÜZELTİLDİ (veri):** Thakhek, Saravan, Pakxe, Louang Namtha, Ban Houayxay, Xaignabouri (`laos-kralligi` 1953-10-22 → `laos-demokratik-halk-cumhuriyeti` 1975-12-02) |
| 19 | Nepal 1923-2000 | Nepal gw790 | batı/orta Nepal boyasız (tek yerleşim Katmandu) | **DÜZELTİLDİ (veri):** 13 NE 10m noktası (kur 1923-10-29, şırnak kalıbı) |
| 20 | Libya, Uganda, Nijer | gw620/500/436 | iç kesimler boyasız (petek 200 km tavanı) | **KISMEN DÜZELTİLDİ:** Libya 6, Uganda 7, Nijer 4 NE noktası; Libya merkez-güney (17E,26N) hâlâ >200 km'de olabilir — koşu sonrası ölçülecek |
| 21 | Moritanya-Batı Sahra | — | Moritanya (-11.5,21.0) noktası `sahra-arap-demokratik-cumhuriyeti` | postit-290-298'in alanı (17 Sahra dolgu noktası); dokunulmadı |
| 22 | Çin/Qinghai, Suudi iç | — | delikler | postit-299-305'in alanı (22 nokta eklendi); dokunulmadı |
| 23 | Mikro devletler | — | CShapes'te bulunanlar (Barbados, Bahamalar, Malta, Komorlar, Mauritius, Katar, Bahreyn, Singapur, Fiji, Solomon…) doğru kimlikte; Grenada, Dominika, St Lucia, Tonga, Kiribati vb. CShapes'te YOK, karşılaştırılamadı | OKUNMADI (referans yok) |
| 24 | Sızıntı taraması 1960-1999 | — | Sömürge kimlikleri (ingiltere/fransa/portekiz/belçika) koloni noktalarını boyuyor = tasarım; ayrıca Ekv. Gine→`kamerun` (1960-65), Gambiya→`senegal` (1962), Banglades→`hindistan` (1971-90), Papua Y.G.→`avustralya`, Gazze→Mısır | iç noktalar ilgili devlete geçmemiş; yerleşim kapsamı sorunu, ölçülecek (açık) |

**Kayıt:** 47 yeni nokta `data/yerlesimler_harita_a_1220.js` (+ `arac/girdi_listesi.py`, `index.html`); mükerrer ≤5 km olanlar atlandı (29 aday).
Doğrulama: koordinat NE 10m (kamu malı) ya da YAKLAŞIK (Brunei 3, Maldivler 2 — beyanlı); sahiplik CShapes 2.0.
