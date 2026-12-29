# 1913-1914 Osmanlı-İran hattı: Kotur ve Bacirge kesimleri (29.12.2026, post-it #379, borç #325 / B-378)

**Sonuç:** Hat kaba düzeyde kurulabiliyor. Taslak `denetim/D1913-KOTUR-BACIRGE-TASLAK-2912.js`te; yayında değil, haritada denenmedi.

## Okunan kaynaklar
- **İstanbul Protokolü, 17.11.1913, md. I** (İngilizce tam metin, parstimes.com kopyası). Hattı köy ve tepe adlarıyla tarif eder.
  - Kotur: 1880 Sarıkamış Protokolü uygulanır; Kevlik Türkiye'de, Bilejik, Razi, Haratil, iki Jellik ve Panamerik İran'da kalır. Hat Mir-Omar sırtından Surava dağına çıkar, Hanyga Türkiye'de kalır.
  - Sonra Boruş-Huran geçidi, Haravil … Kotul su bölümü.
  - Bacirge vadisi Türkiye'de, Sartyk ve Sero İran'da. Behik'in batısındaki sırt, Seri-Baydost, Zont, sonra Tergever/Deşt/Mergever ile Hakkâri arasındaki su bölümü (Şiveh-Şişali, Çil-Çovri … Kuna-Koter, Delamper).
- **Tahran İtilafnamesi, 23.1.1932, md. 1** (Türkçe tam metin): Efdal As, "XVI. YY. dan Cumhuriyetin İlk Yıllarına Kadar Türk-İran Sınır Sorunları ve Çözümü", s. 246-249, dn. 91 (TBMM Zabıt Ceridesi, D.4 C.9, 18.6.1932). Değişen ve değişmeyen parçalar bu iki metnin karşılaştırmasından çıkıyor.
- **Sıtkı Uluerler**, Bingöl Ü. SBE Dergisi 8/16 (2018), s. 164-167: Kotur'un 1880 haritası ve protokolü, Osmanlı itirazı (altı köy).
- **IBS 28** (1964), s. 5-6.

**Okunmadı:** 1880 Sarıkamış Protokolü'nün metni ve haritası · 1914 komisyon tutanakları (QDL, 403) · Ateş 2013 · Iranica "Boundaries v" (Schofield; yalnız arama özeti, site 403) · Ryder 1925.

## Köylerin bugünkü adları (GeoNames eski adları)
| 1913 metni | Bugün | Konum | 1913 yakası |
|---|---|---|---|
| Kevlik | Keçikayası | 38,508K 44,240D | Osmanlı |
| Haratil | Kapıköy | 38,495K 44,295D | İran |
| Jellik (biri) | Koçbaşı (Çillik) | 38,398K 44,246D | İran |
| Panamerik | Turanköy | 38,346K 44,232D | İran |
| Hanyga | Böğrüpek (Hanik) | 38,319K 44,440D | Osmanlı |
| Bajirga | Esendere | 37,711K 44,601D | Osmanlı |
| Sartyk | Margarash (Sartak) | 37,762K 44,630D | İran |

Bilejik = Belecuk (Balajuk) ve Çil-Çovri = Çalaçur Dağı ad benzerliğinden **çıkarımdır**. İkinci Jellik, Zont ve Şiveh-Şişali bulunamadı.

## Ölçüm
- **Değişmeyen kesim (Haravil-Kotul):** iki metin aynı tepeleri sayıyor. SRTM'den çıkarılan su bölümü, enlem dilimlerinin ortancasında bugünkü sınırdan 0,5-2,7 km ayrı (en güneydeki Kotul dilimi hariç; orada en çok 9,9 km). Bu kesimde bugünkü çizgi kullanılabilir.
- **Köy sınaması:** adı geçen 11 köyün 11'i taslakta doğru yakada. Köyler hattı kurarken de kullanıldı; bağımsız kanıt değildir.
- **Alan:** 1913 hattı ile bugünkü sınır arasında Kotur'da 130 km² (1913'te İran, bugün Türkiye), Bacirge'de 235 km² (1913'te Osmanlı, bugün İran). Iranica'nın arama özetindeki rakamlar 90 ve 80 mil kare, yani 233 ve 207 km².
  - Bacirge büyüklükte tutuyor. Sırt Harçin yerine Situv'dan geçirilirse alan 279 km² olur.
  - Kotur 100 km² eksik: batı kenarı bizim çizdiğimizden daha batıda olabilir.
- İlk denenen serbest sırt izleme, bilinen kesimde ortanca 6,2 km saptı ve bırakıldı. Taslakta sırt izleme yalnız adlı noktalar arasında kullanıldı.

## Çelişki
IBS 28 Kotur'daki 1932 değişikliğini İran lehine yazar. İki antlaşma metni tersini gösteriyor: Haratil, Çillik ve Panamerik 1913'te İran'a bırakılmış, bugün Türkiye'de. Bacirge'de IBS 28 (İran lehine) taslakla uyumlu; Iranica'nın arama özeti ise 80 mil kareyi Türkiye'ye yazıyor. Iranica okunmadan yön kesin sayılmaz.

## Taslağın içeriği
Altı parça, iki dönem için (1913-11-17 → 1920-04-23 ve 1920-04-23 → 1923-10-29):
- Dört parça `sinif:"E"`: iki metinde aynı kalan kesimler, bugünkü sınır çizgisi.
- İki parça `sinif:"C"` (belge kaba): Kotur ±5 km, Bacirge ±4 km. Bu sayılar tahmindir, ölçülmedi.

## Yayına almadan önce
1. Iranica "Boundaries v" ya da 1880 protokolü okunup Kotur'un batı kenarı ve Bacirge'nin yönü doğrulanmalı.
2. Taslak tarayıcıda 1914-03-07 gününde denenmeli: `C` hatta renkler yaslanıyor mu, uçlar komşu hatlarla birleşiyor mu.
3. `data/d_sinirlar.js` üretilmiş dosyadır; dört `YOK` kaydı üreticisinden (`denetim/ARAC-D1-URET-0916.py`) değiştirilmeli.
4. Kotur 1914'te işaretlenmedi; popup'ta "protokolde tarif edildi, arazide işaretlenmedi" yazmalı.
5. Küçük Ağrı kesimi de aynı metinden kurulabilir görünüyor (sırtın güney ucu 44°22'D 39°28'K diye verilmiş); bu turda yapılmadı.

Yeniden üretim: `KOTUR_VERI=<klasör> python3 denetim/kotur-1913-2912/yaz1913.py`. Klasörde `dem/` altında SRTM karoları (elevation-tiles-prod/skadi N37E043, N37E044, N38E043, N38E044) olmalı.
