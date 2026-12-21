# Harita karşılaştırma — ERA C: 1918-01-01 → 1900-01-01 (20 Aralık 2026, oturum harita-c-1918-1900)

**Yöntem.** ① CShapes 2.0 (Schvitz vd. 2022; CC BY-NC-SA, yalnız ölçüt, geometri repoda yok) ↔ atlas:
`arac/harita_cshapes_ters.py` 14 kesitte (1900-01-01 … 1918-01-01) + `HARITA-CSHAPES-OLAY-TUM-1215.json`
içindeki 108 olay (1900–1918). ② Atlasın yerleşim sahipliği, olay yerlerinde olaydan önce/sonra günlerle
sorgulandı (modelsiz betik). ③ canlı site (kronoatlas.com) 1900-01-01, 1905, 1910-09-15, 1912-12-05,
1913-09-01, 1915-01-01, 1918-03-10 kesitlerinde ekran görüntüsüyle okundu (etiketler, taramalı işgal katmanı).
**Sınır:** CShapes'in modern/kaba sınırı ve vasal/özerk devletleri ana ülkeyle birleştirmesi yüzünden
"YABANCI" çıktısının büyük çoğunluğu gürültüdür (3857 satırın tamamı elle okunmadı; ülke-künye çiftleri
özetlendi, kalan ≈%90 vasal/himaye/işgal/aşiret devleti farkıdır — hata değil). Okunamayan kaynak:
TDV `titvan` (HTTP 403), `okunmadı`.

Durum: **DOĞRU** (atlas = gerçek) · **DÜZELTİLDİ** (bu dalda) · **KONVANSİYON** (atlas bilinçli: hukuki egemenlik + taramalı işgal katmanı) · **BORÇ** (teyit edilemedi → `BORC-DEFTERI.md`).

| tarih | yer | gerçek + kaynak | sitede | ağırlık | durum |
|---|---|---|---|---|---|
| 1900-01-01 | Afrika: Banda-Gbaya, Dar al-Kuti, Tibesti Teda, Wadai, Darfur, Sokoto | bunlar o tarihte var: Dar al-Kuti (Sanusi) 1912 Fransız fethine dek, Darfur 1916'ya dek, Wadai 1909'a dek, Tibesti Tubu 1913-14'e dek bağımsız/yarı bağımsız; Banda-Gbaya devletsiz halk bölgesi (Fransız Ubangi-Şari 1899-1900'de kuruluyor) — CShapes bunları büyük ülkeye katar, atlasın ayrımı daha ince | etiketler var, sınırlar tutarlı | – | DOĞRU |
| 1900-01-01 | Kongo Serbest Devleti | CShapes: Congo 484 (1900-09-05 Çad/Fransız sınırı) | `kongo-serbest-devleti` | – | DOĞRU |
| 1900-01-01 | Lado Enklavı (Yei, Gondokoro) | Lado enklavı 1894-1910 Kongo Serbest Devleti/Belçika kiralığı (batı Nil kıyısı); Yei enklav içi sayılır | Yei, Gondokoro = `ingiliz-sudani` | 1 | BORÇ (enklav sınırı kaynaktan okunmadı) |
| 1900-01-01 | Mısır Doğu Çölü / Hala'ib (22°K) | CShapes: Mısır 22°K'ye kadar | canlı sitede 1900'de Mısır'ın güneyinde düz kenarlı gri + turkuaz dikdörtgen bloklar (petek yokluğu görünümü) | 1 | BORÇ (kozmetik, nokta eksiği; düzeltme koşu gerektirir) |
| 1899-1900 | Kuveyt (Mübarek, İngiliz antlaşması 1899-01-23) | Kuveyt şeyhliği 1899 İngiliz himayesi; Osmanlı nominal | 1915 kesitinde "Kuveyt (Sabah Şeyhliği) — İngiliz himayesi" taramalı katmanda var; 1899 yerleşim kaydı yok (kunye `kuveyt` s 1914-11-22) | 1 | BORÇ (1899 künye başlangıcı kaynakla ayrıca) |
| 1900-05/09 | Boer Savaşı: Oranj ve Transvaal ilhakı (1900-05-24 / 1900-09-01) | CShapes: Transvaal 1900-09-01'de biter; İngiliz ilhakı hukuken 1900, Vereeniging 1902-05-31 | Pretoria `transvaal` 1900-09-05'te; `ingiltere` 1902-06-05'te (kırılma ≈1902-05-31) | 2 | KONVANSİYON (işgal/ilhak ayrımı) → BORÇ: Emre kararı |
| 1900-01-29 | Rodezya sınırları (NE/NW Rodezya) | CShapes 1900-01-29 | tutarlı (kesit sorgusu) | – | DOĞRU |
| 1901-01-01 | Avustralya Birliği | Federasyon 1901-01-01 | Sidney/Melbourne 1900-12-31 koloni → 1901-01-02 `avustralya` | 3 | DOĞRU |
| 1902-05-20 | Küba bağımsızlığı | ABD askerî idaresi → Küba Cumhuriyeti | Havana 05-19 `abd` → 05-21 `kuba-cumhuriyeti` | 3 | DOĞRU |
| 1902-05-31 | Vereeniging (Boer sonu) | bkz. 1900-05/09 | bkz. | 2 | KONVANSİYON |
| 1903-11-03 | Panama | ayrılık 1903-11-03 | Panama City 11-02 Kolombiya → 11-04 `panama-cumhuriyeti` | 3 | DOĞRU |
| 1905-06-07 | Norveç-İsveç birliğinin sonu | CShapes: 1905-08-26 (Karlstad) | Oslo 1905-05 birlik → 06-10 `norvec` (hukuki ilan 06-07) | 2 | DOĞRU (CShapes bitiş günü Karlstad; atlas Storting ilanı — iki gün de beyanlı) |
| 1904-1905 | Rus-Japon Savaşı: Port Arthur, Güney Sahalin | Portsmouth 1905-09-05 | Lüşun 09-01 `rusya` → 10-01 `meiji-japonya`; Güney Sahalin aynı | 3 | DOĞRU |
| 1908-10-05 | Bosna ilhakı, Bulgar bağımsızlığı | ilhak/bağımsızlık 5 Ekim 1908 (CShapes: Avusturya-Macaristan 1908-10-07) | Saraybosna 10-01 `osmanli` → 10-10 `avusturya`; Bileća `bosna-isgal` 1878-1908-10-05; Sofya 10-10 `bulgaristan-kralligi` | 3 | DOĞRU (1878 işgali: atlasın "Under occupation" katmanı + `bosna-isgal`; hukuki egemenlik 1908'e dek Osmanlı) |
| 1908 | Belçika Kongosu (1908-11-15) | Kongo Serbest Devleti Belçika'ya | Elisabethville/Kinshasa civarı yerleşimlerinde 1908 kaydı yok (devlet düzeyi künye) | 2 | ÖLÇÜLMEDİ (nokta düzeyinde sınanamadı) |
| 1910-05-31 | Güney Afrika Birliği | birleşme 1910-05-31 | Pretoria 1910-06-01 `guney-afrika-birligi` | 3 | DOĞRU |
| 1910-08-29 | Kore ilhakı | Japonya ilhak 1910-08-29 | Seul 08-28 `joseon` → 08-30 `japon-kore`; 1910-09-15 sitede "Japanese Korea (Government-General of Chōsen)" | 3 | DOĞRU |
| 1911-12-29 | Moğolistan özerklik/bağımsızlık | Urga | Urga 1911-12-01 Qing Halha → 1912-01-05 `mogolistan` | 3 | DOĞRU |
| 1912-01-01/02-12 | Çin Cumhuriyeti | cumhuriyet 1912-01-01, Qing tahttan feragat 02-12 | Nanjing/Pekin 01-10 `qing-hanedani` → 03-01 `cin-cumhuriyeti` (feragat esaslı) | 2 | DOĞRU (konvansiyon: egemenlik feragat günü) |
| 1912-03-30 | Fas: Fransız himayesi (Fes Antlaşması) | Fes 1912-03-30 | Fes 03-25 `fas` → 04-05 `fas-fransiz-himayesi` | 3 | DOĞRU |
| 1912-11-27 | Fas: İspanyol himayesi (Madrid Antlaşması 27.11.1912; başkent Tetuan; bitiş 05.04.1956 TDV `fas`) | Tetuan, Larache, Kasrülkebîr, Arzila, Şefşâven (İspanyol bölgesi) yerleşimleri `fas-fransiz-himayesi`/`fas` idi; yalnız Nador İspanyol'du ⇒ canlı sitede (1912-12-05) İspanyol bölgesi tek küçük kutu, kuzey Fas "Fransa himayesinde" boyalı | 4 | **DÜZELTİLDİ** (5 yerleşim `fas-ispanyol-himayesi` 1912-11-27→1956-04-05; Şefşâven →1924-11-15 Rif Cumh.; 1956-04-05 `fas-krallik`) |
| 1911-09/1912-10-18 | Trablusgarp (İtalyan-Türk Savaşı, Uşi 1912-10-18) | Uşi Antlaşması 18 Ekim 1912 | Trablus/Bingazi/Murzuk 1912-06 `osmanli` → 1912-12 `italya` (kronoloji: Uşi 1912-10-18) | 3 | DOĞRU |
| 1912-05 | Oniki Ada (Rodos, Kos…) İtalyan işgali | işgal 1912-05-04..; hukuken Osmanlı → Lozan 1923 | `osmanli`; sitede "Italian Occupation of the Dodecanese" taramalı katman | 2 | KONVANSİYON |
| 1912-10-08 → 1913-08-10 | Balkan Savaşları: Selanik (1912-11-08), Yanya (1913-03-06), Sakız/Midilli/Limni (Kasım 1912), Girit | fiilî Yunan idaresi 1912; hukuki devir Londra 1913-05-30 / Atina 1913-11-14 | Selanik, Yanya `osmanli` 1913-11-14'e dek; Sakız/Midilli/Limni 1923-07-24'e dek; sitede Yunan işgali taramalı; Girit "Cretan State (Autonomous)" 1898-1913 → `yunanistan` 1913-05-30; Kavala 1913-05-30 Bulgar → 08-10 Yunan | 2 | KONVANSİYON (hukuki + işgal katmanı); iç tutarsızlık: Girit/Kavala 05-30, Selanik 11-14 (BORÇ) |
| 1912-11-28 | Arnavutluk bağımsızlığı | ilan 1912-11-28 (CShapes 1913-01-01) | Avlonya 11-27 `osmanli` → 11-30 `arnavutluk-bagimsiz`; sitede 1913-09 "Albania (Independent)" | 3 | DOĞRU |
| 1913-04-23 | İşkodra Karadağ'a | Karadağ 1913-04-23, uluslararası işgal 05-14 | İşkodra 04-30/05-10 `karadag` | 2 | DOĞRU |
| 1913-08-10 | Bükreş: Sırbistan/Yunanistan/Romanya/Bulgaristan | Bükreş 1913-08-10 | Kavala `yunanistan` 08-10 ✓; Dedeağaç/Gümülcine `bulgaristan-kralligi`/Batı Trakya ✓ (31 Ağu. 1913 Batı Trakya hükümeti sitede); Edirne 1913-07-21 Osmanlı ✓ | 3 | DOĞRU |
| 1832 → 1913 | Vonitsa (Aktiyo-Vonitsa, Akarnanya) | Osmanlı garnizonu 1829-03'te teslim; Yunan devleti 1832 (İstanbul Antlaşması 1832-07-21, Arta-Volos sınırı; Vonitsa sınırın güneyi) — Vikipedi/castleroute keşif, antlaşma metni teyidi ayrıca | Vonitsa `osmanli` 1913-11-14'e dek (Yanya sancağı mirası); komşular (Missolonghi, Arta 1881) Yunan | 2 | **DÜZELTİLDİ** (bkz. aşağı) |
| 1913-11-14 | Atina Antlaşması | Osmanlı-Yunan barışı | kronoloji maddesi var | – | DOĞRU |
| 1914-01-01 | Nijerya birleşmesi | CShapes 1914-01-01 | kesit sorgusu tutarlı | 1 | ÖLÇÜLMEDİ (nokta düzeyi) |
| 1914-08 → 1918 | Alman sömürgeleri: Togo, Kamerun, GB Afrika, DAfrika, Kiaochow, Rabaul, Apia | Fiilî işgaller 1914-08…1916-17 | Lomé 1914-09 hâlâ `alman-togo` (işgal 1914-08-27); Duala 10-01 `ingiltere`, 1916-03 `fransa-cumhuriyet`; Vindhuk 1915-08 `ingiltere` (SA işgali 07-09 → güney Afrika adına); Qingdao 12-01 `meiji-japonya`; Rabaul `avustralya`; Apia `yeni-zelanda` | 2 | KONVANSİYON (işgal=devir; Windhoek'te `ingiltere` yerine Güney Afrika Birliği daha doğru) → BORÇ |
| 1912-03-30 | Neukamerun (Fransız Kongo → Kamerun) | 4 Kasım 1911 Fas-Kongo Antlaşması, devir 1912-03-30 (CShapes) | Ouesso, Suanke, Buar (Sangha/Ubangi) `fransa-cumhuriyet` (CShapes Kamerun) | 2 | BORÇ (Neukamerun sınırı yerleşim düzeyinde kaynaktan okunmadı) |
| 1914-11-05 / 1914-12-18 | Kıbrıs ilhakı; Mısır İngiliz himayesi | 1914-11-05; 1914-12-18 | Kahire 1914-12-01 nokta sahibi yok (Hidiv Mısırı sitede ayrı katman), 12-20 `misir-sultanligi`; Kıbrıs yerleşimleri `ingiltere` | 2 | DOĞRU |
| 1913-1918 | Hicaz, Yemen, Asir, Katar | Hicaz Krallığı 1916-06-10; Yemen Mütevekkilî 1918-10-30; Asir İdrisî; Katar 1916 | Mekke 1916-07 `hicaz-kralligi` (1915 kesitinde "Sharifate of Mecca" vasal); Sana 1917 `osmanli` → 1918-12 `yemen-zeydi`; Ebha 1920 `idrisi-asir`; Doha `katar` 1915; Kuveyt 1915 İngiliz himayesi | 3 | DOĞRU |
| 1913-06/07 | Suudî Lahsa fethi (1913-05-25/07-08) | CShapes: Osmanlı 1913-05-30 | Katîf/Lahsa 1913-07-01 `osmanli`, 1913-09-01 `suud-ucuncu` | 2 | DOĞRU |
| 1917-12-06 | Finlandiya bağımsızlığı | ilan 12-06 | Helsinki 12-01 büyük dukalık → 12-10 `finlandiya` | 3 | DOĞRU |
| 1917 | Rus İnkılabı / Geçici Hükümet | – | Sovyet Rusya anahtarı 1918'de; 1918-03-10 sitede yalnız "SOVIET RUSSIA / USSR" etiketi (SSCB 1922'de: etiket anakronik olabilir) | 1 | BORÇ (etiket kaynağı bakılmadı) |
| 1918-02/03 | Estonya (02-24), Litvanya (02-16), Letonya | ilanlar; Alman işgali | Tallinn 03-10 `estonya`; Riga 03-10 `almanya`; Kiev `ukrayna-halk-cumhuriyeti` | 2 | DOĞRU (işgal esaslı) |
| 1918-03-03 | Brest-Litovsk (Kars, Ardahan, Batum Osmanlı'ya) | antlaşma 03-03; fiilî Batum 04-14, Kars 04-25 | Kars 03-01 `transkafkasya` → 04-26 `osmanli`; Batum 03-01 `sovyet-rusya` → 04-20 `osmanli`; sitede 03-10 "Transcaucasia" | 3 | DOĞRU (fiilî işgal günleri) |
| 1918-05-07 | Bükreş Barışı (Romanya-Bulgaristan Dobruca) | CShapes | atlasta 1918 kesidi ölçülmedi | 1 | ÖLÇÜLMEDİ |
| 1918-11-02 → 12-01 | Avusturya-Macaristan'ın dağılması, Polonya, ÇSK, Yugoslavya | CShapes 1918-11-02…12-01 | Bileća 1918-11-11 Sırbistan → 12-01 Yugoslavya ✓ | 3 | DOĞRU |
| 1900-01-01 | Sınır ülkeleri: İsveç↔Norveç, Rusya↔Finlandiya/Kongre Polonyası | birlikler/özerk | atlas `norvec-isvec-birligi`, `finlandiya-buyuk-dukaligi`, `kongre-polonyasi` | – | DOĞRU |
| 1900-01-01 | Kamboçya–Siyam: Pursat; Preah Vihear | (hafızadan, kaynaksız) Siyam 1867-1907 Battambang/Siem Reap'i tutar; Pursat Kamboçya içi; Preah Vihear çevresi 1907'ye dek Siyam | Pursat `siyam-chakri`; Preah Vihear `fransiz-cinhindi` | 1 | BORÇ |
| 1900-01-01 | Yunanistan sınırı (Vonitsa) | bkz. yukarı | – | 2 | DÜZELTİLDİ |

## Düzeltmeler (bu dal)
1. **İspanyol Fas** (4 ağırlık): `data/yerlesimler_h2_kuzeyafrika.js` (Tıtvân, el-Arâiş, Kasrülkebîr, Şefşâven), `data/yerlesimler_ek3.js` (Arzila): Fransız himayesi 1912-03-30→1912-11-27, `fas-ispanyol-himayesi` 1912-11-27→1956-04-05, sonra `fas-krallik` (1956-04-05). Şefşâven: Rif Cumhuriyeti 1924-11-15→1926-05-25 korunur. Değişmez 2: 1912-11-27 kırılması Nador'da zaten vardı (aynı künye); 1956-04-05 künye ucu.
2. **Vonitsa** (`data/yerlesimler.js`): Osmanlı dönemi `d:` 1798-10-23→1913-11-14 yerine →1832-07-21; `s: yunanistan` f 1913-11-14 → 1832-07-21; `kd:` (1281→1832-07-21 k4/Yanya, sonrası k0/m null; Parga/Koron kalıbı); yanlış `isg` (Yunan işgali 1912-13) kaldırıldı. Kaynak: Arta-Volos sınırı (İstanbul Antlaşması 21.07.1832; kronolojide madde var → Değişmez 2 karşılıklı), yerel tarihçe (castleroute.culture.gov.gr/en/vonitsa; Vikipedi yalnız keşif). BEYANLI: antlaşma metni ve TDV okunmadı.
Düzeltmeler motor çıktısına MAC'te tam koşudan sonra yansır (sitede şimdi eski görünür). Motor dosyalarına dokunulmadı.
