# Harita karşılaştırması B: 1960 → 1918 (20 Aralık 2026, oturum B)

**Yöntem (betikle, modelsiz):** her olay için olaydan önce ve sonra seçilen günlerde, dünya noktaları (ülke başkentleri,
sınır kentleri; ~150 nokta × 3-6 gün) için (a) atlasın en yakın sahipli yerleşiminin sahibi (`s:`/`d:` dilimleri) ve
(b) CShapes 2.0 (Schvitz vd. 2022, ETH ICR; `Documents/atlas-kaynaklar/cshapes2/`, repoya girmez, geometri çıktıya girmez)
ülke kaydı okundu; ayrıca toplu tarama `arac/harita_cshapes_ters.py` ile 30 kesitte koşuldu (5796 «YABANCI» satır; çoğu
imparatorluk/koruma-devleti/yerel krallık künye farkı olduğundan işe yarar sinyal vermedi, ayıklanmadı).
Betikler scratchpad'de (sonda.py, donem.py, bolge.py); sonuç bu dosyadadır.
**Ekran görüntüsüyle bakılmadı** (tarayıcı panelinde sayfa yüklendi, katman sorgusu/görüntü alınmadı): bu tablo VERİ düzeyidir;
haritada görünüş (etiket yerleşimi, petek taşması) ölçülmedi.

**Kaynak durumu:** CShapes yalnız ülke-günü karşılaştırma ölçütüdür; geometri/etiket KAYNAĞI değildir. Düzeltmede kaynak olarak
atlasın kendi kronoloji maddelerinin akademik kaynakları (BRIT, FRUS…) kullanıldı; yeni akademik kaynak okunmadı → «teyitsiz»
olanlar düzeltilmedi, aşağıda «borç».

Durum sütunu: **DÜZELTİLDİ** (bu dalda) · **DOĞRU** (karşılaştırıldı, uyuyor) · **KONVANSİYON** (atlas antlaşma/hukukî gününü
kullanıyor, CShapes ile uyumlu, fiilî durumdan ayrışıyor — politika kararı) · **BORÇ** (teyit/okuma gerekli).

## Hatalar ve şüpheler

| # | Tarih | Yer | Gerçek (kaynak) | Sitede ne var | Ağırlık | Durum |
|---|---|---|---|---|---|---|
| 1 | 1932-03-09 → 1945-08-17 | Mançurya (Mukden, Liaoyang, Jilin, Ningguta, Harbin, Qiqihar, Aigun, Mergen, Sanxing) | Mançukuo (BRIT Puyi: 1932-03-09 başkan; BRIT Manchukuo; atlas künyesi `mancukuo`, kronoloji m-029456) | yalnız Hsinking `mancukuo`; geri kalan 9 yerleşim 1912-1949 `cin-cumhuriyeti` ⇒ harita 1932-45 Mançurya'yı Çin gösteriyor | yüksek | **DÜZELTİLDİ** (9 yerleşimin dilimi bölündü) |
| 2 | 1933-03-04 → 1945-08-17 | Rehe (Chengde, Chifeng) | Japon ordusu Chengde'yi 4 Mart'ta aldı, Rehe Mançukuo'ya katıldı (kronoloji m-017894, FRUS 1933 III) | `cin-cumhuriyeti` | yüksek | **DÜZELTİLDİ** (2 yerleşim) |
| 3 | 1938-09 | Arnavutluk | 1925-01 Cumhuriyet, 1928-09-01 Krallık (Zog); Prenslik yalnız 1914-1925 | künye adı «Arnavutluk Prensliği (Bağımsız)» f 1912 → t 1939 (ozet'te 1925/1928 anılıyor) ⇒ etiket «Principality of Albania» | orta | BORÇ: öneri ad «Arnavutluk (Bağımsız Devlet: Prenslik → Cumhuriyet 1925 → Krallık 1928)»; ad değişince dil çevirileri bayatlar (devlet-is.json Türkçe metne bağlı) → `/ceviri-yenile` ile birlikte yapılmalı; bu dalda YAPILMADI |
| 4 | 1938-09 | Bremen | 1933-34'te eyalet özerkliği kalktı (Gleichschaltung); Hamburg atlasta `almanya` | `bremen-sehri` 1813→1945-06-05 ayrı devlet; Hamburg `almanya`, Lübeck 1937'de bitiyor ⇒ tutarsız | orta | BORÇ (kaynak: 1934-01-30 Neuaufbaugesetz; tutarlılık kararı) |
| 5 | 1938-09 | «Under occupation: Paraguay» | Chaco savaşı 1935-06-12 ateşkes, 1938-07-21 barış, sınır 1938-10-10; hukukî sahip Bolivya, fiil Paraguay | `isg:` katmanı kasten «işgal» çiziyor (Pilcomayo kaydı: KASA-1112) | — | **DOĞRU** (kasıtlı; hata değil) |
| 6 | 1938-09 | Yugoslavya «ITALY» etiketi | Zadar + Cres/Lošinj/Lastovo İtalyan (1920 Rapallo) | veri: 104 yerleşim Yugoslavya, 10 İtalya (Zadar, adalar, Trieste…) ⇒ veri doğru; etiket yerleşimi görüntüde bakılmadı | düşük | BORÇ (görsel; muhtemel etiket çakışması) |
| 7 | 1941-04 → 1941-11-30 | Habeşistan / Addis Ababa | İngiliz-Habeş kuvvetleri Addis'e 1941-04-06'da girdi, İmparator 05-05'te döndü; Gondar 11-27'ye dek İtalyan | `italyan-dogu-afrikasi` → `habesistan` yerleşim dilimleri 1941-11-30'da değişiyor (56 yerleşim İtalyan, 9 Habeş) | orta | BORÇ (bölgesel kademeli; kaynak okunmadı) |
| 8 | 1940-07 → 1944-08 | Vichy Fransası | Fransız Devleti, güney «serbest bölge» (1942-11-11'e dek) | `vichy-fransasi` yalnız Vichy kenti (1 yerleşim); Lyon/Marsilya/Bordo… `fransa-cumhuriyet` | yüksek | BORÇ (kapsam kararı: serbest bölge mi, bütün Fransa mı; ~35 yerleşim) |
| 9 | 1918-12 → 1920-06-04 | Hırvatistan-Slavonya (Zagreb vb.) | Sabor 1918-10-29'da Macaristan'la bağı kesti; SHS Devleti, 1918-12-01 Krallık | `macaristan-naiplik` → `yugoslavya` 1920-06-04 (antlaşma günü; CShapes da Macaristan der) | yüksek | KONVANSİYON + BORÇ (Banac 1984 / HE teyidi; politika) |
| 10 | 1919-01 → 1920-06-04 | Slovakya (Bratislava, Kassa) | Çek lejyonları Ocak 1919'dan itibaren işgal; Trianon 1920-06-04 | `macaristan-naiplik` → `cekoslovakya` 1920-06-04 (Kassa 1945-04-04'te Çek) | orta | KONVANSİYON (antlaşma günü) |
| 11 | 1944-10-27 → 1945-06-29 | Karpat Ruteni (Ungvár, Munkács) | Kızıl Ordu 1944-10-27'de aldı; Çek-Sovyet antlaşması 1945-06-29 | Macaristan 1938-11-02 → 1945-06-29; Kassa ise 1945-04-04'te Çek (kendi içinde tutarsız) | orta | KONVANSİYON (antlaşma günü) |
| 12 | 1912-05 → 1923-07-24 | Rodos / Onikiada | İtalyan işgali 1912'den (Lozan 1923 yalnız hukukî) | `osmanli` (d:) 1522 → 1923-07-24; İtalyan dilim 1923'ten | orta | KONVANSİYON/BORÇ (işgal gününü TDV «Oniki Ada» ile teyit et) |
| 13 | 1919-06-28 → 1922-07-20 | Lomé (Togo) | Lomé 1914'ten Fransız bölgesi; Milner-Simon 1919-07-10 | `ingiltere` | orta | BORÇ (kaynak okunmadı) |
| 14 | 1945-09-02 → 1946 | Hanoi, Vietnam DC | DVC 1945-09-02 ilan, Hanoi'yi 1946-12'ye dek fiilen elinde tuttu | Hanoi `fransiz-cinhindi` 1883 → 1954-10-10 (künye `vietnam-dc` f 1945-09-02 var, Hanoi'ye bağlı değil) | orta | BORÇ |
| 15 | 1945-12 → 1946-12 | Tebriz (Azerbaycan Halk Hükûmeti) | Sovyet destekli, 1945-12-12 → 1946-12-13 | `iran` kesintisiz; künye yok | düşük | BORÇ (künye + kaynak yok) |
| 16 | 1945-08-17 → 1946-04 | Mukden / Mançurya | Sovyet işgali, 1946'ya dek | `cin-cumhuriyeti` (Hsinking dahil) | düşük | BORÇ |
| 17 | 1948-05-15 → 1950-04 | Kudüs / Batı Şeria | Eski Şehir ve Doğu Kudüs Ürdün'de (Arap Lejyonu 1948-05); Ürdün ilhakı 1950-04-24 | Kudüs `israil-devleti` 1948-05-15'ten (tek nokta); CShapes «West Bank» | orta | BORÇ (kent iki parçalı; tek yerleşim, Batı Şeria yerleşimleri ayrıca ölçülmedi) |
| 18 | 1918-10 | Dar es Salaam / Windhoek | İngiliz işgali 1916 / Güney Afrika işgali 1915 | Dar `alman-dogu-afrikasi` 1918'de; Windhoek `ingiltere` (kendi içinde tutarsız) | düşük | KONVANSİYON |
| 19 | 1960-06-20 | Belçika Kongosu / Kinşasa | 1960-06-30 bağımsızlık | Kinşasa/Léopoldville yerleşimi yok, en yakın Brazzaville; Elisabethville `kur` 1960 | düşük | BORÇ (motor: Malebo havuzunda petek taşması ölçülmedi) |
| 20 | 1946-1957 | Saarland | Fransız koruması 1947-12-17 → 1956-12-31 | `almanya-muttefik-isgali` / FRG; ayrı künye ölçülmedi | düşük | BORÇ (ölçülmedi) |
| 21 | 1920-02 → 1922-06 | Yukarı Silezya | Müttefik komisyon idaresi, plebisit 1921-03-20, Polonya 1922-06-20 | Kattowitz `almanya` 1920-06-15 | düşük | KONVANSİYON |
| 22 | 1976-08 vb. | (era A) | — | bkz. HARITA-KARSILASTIRMA-2000-1900-1220.md | — | A oturumunda |

## Doğru bulunanlar (veri düzeyinde)

Belgrad/Yugoslavya (1918-12-01 SHS), Ljubljana 1918-12, Trieste/Zara İtalya 1920-11, Fiume (Carnaro 1919-20, İtalya 1924-01-27),
Varşova 1918-11, Vilnius (Orta Litvanya 1920-11, SSCB 1939-09, Litvanya 1939-11, SSCB 1940-08), Danzig 1920-11/1939-09,
Memel 1923/1939-03-25, Baltık 1919/1940-08, Finlandiya 1917-12, Viipuri 1940-03/1941-09/1944-09, Saar 1920/1935-03/1957-01, Eupen 1920/1940/1945,
Elsass 1919/1940/1945, Teschen 1938-10, Prag 1939-03 protektora, Slovakya 1939-03, Viyana 1938-03 Anschluss, 1945 Avusturya, Macar Kassa 1938-11,
Kuzey Transilvanya, Besarabya 1918-1940-1941-1944, Kars/Batum/Gürcistan/Azerbaycan/Ermenistan sovyetleşme günleri, Hatay 1938-09/1939-07-23,
Musul 1924-26 Irak, Hicaz→Suud 1925, Irak 1932/1958, Suriye/Lübnan/Ürdün, İsrail 1948-05-15, Gazze (Mısır), UAR 1958-03 (Şam, Kahire),
Hindistan/Pakistan 1947-08-15, Haydarâbâd 1948-09, Pondişeri 1954, Seylan 1948-02-04, Burma 1948-01-04, Endonezya 1949-12-27, Tibet 1951,
Çin HC 1949-10-01, Tayvan 1945-1949, Kore 1948-08-15/09-09, Hindiçin 1954-55, Singapur/Malaya, Somali 1960-07, Eritre 1952, Libya 1951-12-24,
Gana/Gine/Senegal/Mali/Fildişi/Kongo-Brazzaville/Nijerya/Tunus/Fas/Cezayir/Sudan bağımsızlık günleri, Berlin/Almanya 1949, Vatikan 1929,
İrlanda Serbest Devleti 1922-12-06, SSCB 1922-12, Tannu Tuva 1944, Moğolistan 1921/1924, Türkiye 1923-10-29.

## Bakılmayanlar (ölçülemedi / yapılmadı)

Ekran görüntüsü karşılaştırması; Amerika, Okyanusya; 1918-1923 Sevr/Lozan ayrıntı sınırları (Doğu Trakya, İzmir bölgesi gün gün);
İkinci Dünya Savaşı işgal bölgeleri (`isg:` katmanı) ayrıntısı; sınır çizgisi hassasiyeti (yalnız sahip karşılaştırıldı, hat konumu değil).

## Parça 2 (20 Aralık 2026) — yukarıdaki satırların güncel durumu (bu bölüm üstteki «Durum» sütununun yerine geçer)

| # | Durum | Yapılan / bulgu |
|---|---|---|
| 8 Vichy | **DÜZELTİLDİ** | 78 metropol Fransa yerleşimi (Paris, Lyon, Marsilya, Bordo, Korsika dahil) 1940-07-10 → 1944-08-20 `vichy-fransasi` (hukukî egemenlik bütün metropol Fransa; künye f/t aynı; Légifrance 9 Ağustos 1944 ordonansı). BEYAN: Alman işgal bölgesi (1940-06-22 mütareke) ve 1942-11-11 güney işgali `isg:` yazılmadı (BORÇ); sömürgeler kapsam dışı; Alsace-Moselle'e (zaten `almanya`) dokunulmadı |
| 7 Addis | **DÜZELTİLDİ (yalnız Addis)** | Addis Ababa `habesistan` 1941-05-05'ten (Carlson/OSU, kronoloji m-018174, kaynak okundu). Öteki 55 yerleşim 1941-11-30'da kalır (atlasın önceki beyanı); orta Etiyopya şehirlerinin (Debre Berhan, Nazret, Harar…) Nisan-Haziran 1941 gün teyidi BORÇ |
| 3 Arnavutluk | **DÜZELTİLDİ (ad)** | künye adı «Arnavutluk Krallığı (Bağımsız Devlet: Prenslik → Cumhuriyet 1925 → Krallık 1928)»; kaynak FRUS 1928 I d703/d705/d707 + Origins/OSU (tam okunmadı). **ÇEVİRİ BAYATLIĞI:** `devlet-is.json` Türkçe metne bağlı; bütün dillerde bu künye adı bayat → `/ceviri-yenile` koşmalı, çeviri tavanı aşılırsa yayın kapısı durdurur |
| 4 Bremen | **DÜZELTİLDİ** | `bremen-sehri` 1813 → 1934-01-30; 1934-01-30 → 1945-06-05 `almanya` (RGBl. 1934 I S. 75 md. 2(1): Länder'in egemenlik hakları Reich'a geçti; transkripsiyon servat.unibe.ch, resmî tarama okunmadı). Kronolojide 1934-01-30 maddesi YOK → Değişmez 2s «açık» sayısı +1 olabilir (tavan inf, ihlal değil); madde yazılmadı |
| 9-11 Zagreb/Slovakya/Ruten | **BEYAN YAZILDI** | `macaristan-naiplik` künyesine `ic_not` (antlaşma-günü konvansiyonu = CShapes); fiilî günler beyan edildi, teyit EDİLMEDİ |
| 5 Paraguay | **DOĞRU** | HARITA-KARSILASTIRMA-2000-1900-1220.md #6 için gerekçe: Chaco savaşı 1935-06-12 ateşkes, 1938-07-21 barış antlaşması; hukukî sahip Bolivya, sınır hakem kararıyla 1938-10-10'da çizilene dek Paraguay toprağı fiilen elinde tuttu → 1938-09'da «işgal» kutusu kasıtlı (KASA-1112 notu, Pilcomayo kaydı) |
| 13 Lomé | **DÜZELTİLMEDİ — satır yanlış çıktı** | Hansard 1 Temmuz 1920 (Commons): Lomé, Palime, Misahohe «British administration»dan çekilip 10 Temmuz 1919 Bildirgesi uyarınca Fransız bölgesine verildi → Lomé'nin 1919-06-28 → 1920 arası İngiliz idaresinde olması MÜMKÜN; devir günü ve 1920-1922-07-20 arası kaynaklı bulunamadı. «ingiltere» etiketi kısmen doğru olabilir; devir günü BORÇ |
| 12 Rodos | **DÜZELTİLMEDİ** | İtalyan işgali 1912 Mayıs (Yunan Parlamento Vakfı); Uşi 1912-10-18; Lozan md. 15, 1923-07-24 (hepsi arama özeti, akademik tam metin okunmadı; 4 Mayıs günü yalnız Türkiye Today). Gün teyitsiz ⇒ atlasa girmedi; BORÇ |
| 14 Hanoi | **DÜZELTİLMEDİ** | DVC 1945-09-02; Hanoi'nin el değişimleri (Fransız dönüşü 1946-03, savaş 1946-12-19) bu turda kaynaklanmadı; BORÇ |
| 15 Tebriz | **DÜZELTİLMEDİ** | Azerbaycan Halk Hükûmeti kuruluş günü kaynakta çelişiyor (1945-11/12), çöküş 1946-12-11/12/13 (FRUS 1946 VII d425: 13 Aralık akşamı Tebriz'de İran ordusu). Hakemli karar yapılmadı; BORÇ |
| renk_olc | **DALIN PAYI YOK** | `origin/main`de de «75 > 72» (aynı komut, ayrı worktree). |
