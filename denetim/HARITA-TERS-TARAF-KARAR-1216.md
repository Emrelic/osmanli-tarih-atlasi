# HARİTA TERS TARAF TARAMASI — ilk karar turu (EMRELIC 16 Aralık 2026)

Girdi: `denetim/HARITA-TERS-TARAF-1216.tsv` (arac/harita_ters_taraf.py). Bu tur: 2 km üstü TERS ve YON? satırlarının tekil 21 yerleşim×hat çifti.
Ölçüt: yerleşim noktasının bugünkü ülkesi (veri-kaynak/geoboundaries-adm0, yalnız karşılaştırma) ile atlas sahibinin o günkü hukuki durumu. Hat geometrisi Natural Earth BUGÜNKÜ çizgisidir: tarihî sınır farklıysa hat yanlış değil, yerleşim-hat eşleşmesi beyan edilir. **Veri değiştirilmedi** (hat dosyaları üretilmiştir: arac/harita_kesit_hat.py ile yeniden üretilir; elle düzenlenmez). Değişmez 2 etkilenmez (kırılma/yerleşim sahipliği değişmedi).

Sınıflar: **G** = hat geometrisi/parça sınırı (NE bugünkü çizgi, nokta hattın o parçasından >8 km uzakta ya da nehir/kıyı çizgisi genelleştirmesi) — atlas sahibi doğru · **Y** = `sol_taraf` yönü ters yazılmış olabilir (aynı hatta iki yerleşim de ters, ya da noktanın bugünkü ülkesi sahiple uyuşuyor) — hat kaydı yeniden üretimde sınanmalı · **T** = tarihî sınır bugünkü NE çizgisinden farklı (1913 öncesi vb.) · **K** = kaynak gerekli (Mac okuyucuya istek).

| Yerleşim | Hat | Sahip (kesit) | km | Sınıf | Gerekçe |
|---|---|---|---|---|---|
| Akkirman | d1923-ro-su | romanya-kralligi 1922 | 14,8 | G | Bugünkü ülke: Ukrayna (geoBoundaries'te poligon dışı); 1918-1940 Romanya idaresinde (Besarabya); nokta Dinyester limanı kıyısı, hat bugünkü Ukrayna-Moldova çizgisi: sahip doğru, eşleşme kıyı genelleştirmesi |
| Akkâ | d1950-lubnan-israil-k2 | israil-devleti 1950-65 | 18,0 | G | Akkâ hattan ~18 km güneyde, İsrail'de; hat parçası kısa, yan hesabı ekstrapolasyon |
| Corabia | g3/d1923-bg-ro-tuna | romanya-kralligi 1890-1922 | 2,5 | G | Tuna kıyısında Romanya şehri; hat nehir orta çizgisi (NE), nokta kıyı noktası: kıyıdaşlığı 2,5 km içinde, sahip doğru |
| Delvine | d1923-gr-al | arnavutluk-bagimsiz 1922 | 17,6 | G | geoBoundaries: ALB; 1913 Londra/Floransa sonrası Arnavutluk |
| Flensburg, Tønder | d2000-de-dk-2, d2000-s9-frg-dk-1981-2 | almanya / danimarka 1985-2000 | 2,8 / 3,5 | Y | İki yerleşim de ters çıkıyor: Flensburg Almanya, Tønder Danimarka (geoBoundaries DNK); `sol_taraf` bu iki hat kaydında ters yazılmış olabilir |
| La Unión (El Salvador) | d1950-honduras-el-salvador | el-salvador 1925-2000 | 8,2 | G | geoBoundaries: SLV; Fonseca Körfezi kıyısı, hat körfez genelleştirmesi |
| Leş (Alessio) | d2000-s9-yug-al-1981 | arnavutluk-halk 1985-90 | 24,4 | G | geoBoundaries: ALB; nokta hat parçasından çok uzak |
| Malak Dervent (Lalkovo), Umur Fakih (Fakia) | d1909-osm-bg-eski | osmanli 1910 | 11,2 / 12,0 | T + K | Bugün Bulgaristan'da; Strandja çevresi 1913 Balkan savaşlarına dek Osmanlı idaresinde (atlas künye notu: Umur Fakih 1913'e dek d:). Hat bugünkü çizgi, 1910'da sınır farklı: sahip doğru olabilir; 1913 devir günü Mac okuyucuya (E-istek) |
| Mangalya (Mangalia) | d1950-bulgaristan-romanya-halk-k6 | romanya-halk 1950-85 | 8,4 | Y/G | Romanya'da (1940 Craiova hattı kuzeyinde); k6 parçasının yönü/parçası sınanmalı |
| Maucatar | g2-hd-pt-orta-1908 | hollanda-dogu-hint 1910 | 10,9 | K | Bugün Doğu Timor; 1904 sözleşmesi/1914 hakem kararı (Maucatar'ın Hollanda mı Portekiz mi olduğu) kaynakla belirlenmeli; Mac okuyucuya istek |
| Monaghan | d1925/d1950-ingiltere-irlanda | irlanda 1925-2000 | 6,5 | Y/G | geoBoundaries: IRL; Monaghan Cumhuriyet'te (Ulster'in 3 ilçesinden biri); hat parçası/yön sınanmalı |
| Ostrava | d1923-cs-pl-1 | cekoslovakya 1922 | 11,0 | G | geoBoundaries: CZE; 1920 Spa/Teschen sonrası Çekoslovakya |
| Umag (B bölgesi) | d2000-s9-yug-it-1981 | yugoslavya-federal 1985-90 | 22,9 | G | 1954 Londra memorandumu/1975 Osimo sonrası Yugoslavya (B bölgesi); nokta hattan çok uzak |
| Zumbo | d1922/d1950-portekiz-moz-ingiliz-guney | portekiz-mozambik 1900-50 | 3,1 | G | Zambezi-Luangwa birleşimi, Mozambik (Tete) kıyısı; nehir hattı genelleştirmesi |

**Mac okuyucu cevabı (H-1/H-2, kaynak-okuma-cevap @c5cad0ea6):** H-1 Maucatar: 1904 Lahey sözleşmesi md.1 Maucatar'ı PORTEKİZ'e verir (fiilî devir günü okunmadı); atlas 1910'da Maucatar'ı `hollanda-dogu-hint` sahipli gösteriyor ⇒ **sahiplik çelişkisi AÇIK** (Emre/genel koordinatör: "yerleşim sahipliğine dokunma, beyanla bırak"; kaynak 1904 md.1 + fiilî devir günü bulunana dek veri değiştirilmedi). H-2 Strandja 1913: 1913 İstanbul metni bulundu, Fakia/Lalkovo adı geçmiyor; yerleşim sahipliği değiştirilmedi, beyan bu dosyada.

**Sonuç:** 21 çiftten atlas sahipliğini yanlış gösteren kanıtlı hata **0**, açık sahiplik çelişkisi **1** (Maucatar 1910: 1904 md.1 Portekiz der, atlas Hollanda Doğu Hint); hat kaydı yönü şüpheli 3 (Flensburg/Tønder hatları, Mangalia k6, Monaghan hatları); kaynak gerektiren 2 (Maucatar, Strandja 1913). Atlas verisi DEĞİŞMEDİ. Hat dosyalarının düzeltmesi koşu/üretim işidir (arac/harita_kesit_hat.py yeniden üretimi, KASA/MAC).
Not: bu tablo yalnız 2 km üstü TERS+YON? satırlarını kapsar; 2 km altı HATTA satırları (94 tekil yerleşim) sırada.
