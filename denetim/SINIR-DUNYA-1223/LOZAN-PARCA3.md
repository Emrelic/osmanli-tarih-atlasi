# Lozan kuralı — Parça 3: kaynak bekleyen uçlar (23.12.2026)

Dal `lozan-parca3-emrelic-1223` (parça 2'nin üstünde).

## Yamalanan (kaynağın asıl metni okundu)
C. U. Aitchison, *A Collection of Treaties, Engagements and Sanads*, 5. baskı, c. XI (Kalküta 1933), archive.org `in.ernet.dli.2015.206813` (OCR metni).

| yer | eski uç | yeni uç | belge |
|---|---|---|---|
| Kuveyt (`v:` bitiş, `s:` baş) | 22.11.1914 | 23.01.1899 | No. XXXVI, s. 262 |
| Doha, Katar iç dolgu (`v:` bitiş, `s:` baş) | 29.07.1913 | 03.11.1916 | No. XXXIII, s. 258-260 |

- Himaye `devletler.js` `tabi:`de zaten bu günlerle yazılı; `isg:` yazılmadı, künyeye dokunulmadı.
- Yeni madde: 23.01.1899 Kuveyt antlaşması (`data/olaylar_p0036.js`). **Kimlik verilmedi; çeviri gerekli.**
- 29.07.1913 Katar maddesinin metnine «onaylanmadı» cümlesi eklendi: **çeviri güncellenmeli.** Başlıktaki «feragat» dili ve `toprak:true` değiştirilmedi.
- 03.11.1916 maddesi atlasta vardı (m-017168).

## Emre'den metin bekleyen (veri değişmedi; BORC C-LOZAN-4, 6)
- **Yemen, Asir (TEYİTSİZ; koordinatör kararı: imamlığın kendi ilanı okunursa `d:` o gün):** ilan metni ve günü okunmadı (denenen UCA DADM sayfası HTTP 404). Bostancı (DergiPark 3649787) 1923'e kadar resmen Osmanlı toprağı diyor, gün vermiyor. 30.10.1918 (bağımsızlık ilanı) iddiası yalnız ikincil arama sonuçlarında, sayılmadı.
- **Ferasan:** Aitchison XI No. LXXIX (22.01.1917) adaların İdrîsî'ce Türklerden alındığını tanır; ele geçirme günü yok.
- **Lahsa:** atlas 08.07.1913, koordinatör 05.05.1913, Bostancı s. 54 «5 Cemaziyelevvel 1331/13 Nisan 1913». `d:` türü doğru, gün değiştirilmedi.

## Ek bulgu
Aitchison XI: Hudeyde mütareke ile İngiliz işgaline girdi, Ocak 1921'de boşaltılıp İdrîsî'ye geçti; atlas 30.10.1918'den itibaren `yemen-zeydi` gösteriyor. Gün olmadığı için yazılmadı.

## Okunamayan
TDV ve Iranica'ya istek atılmadı. `qdl.qa` HTTP 403, `revistas.unc.edu.ar` erişim reddi (birer istek, yenilenmedi). `dialnet.unirioja.es` TLS bağlantısı kurulamadı. `archive.org` indirmesinde bir bağlantı zaman aşımı oldu (403 değil), 45 sn sonra bir kez yeniden denendi.

## `py arac/denetle.py`
Çıkış 0, «SONUÇ: temiz». Değişmez 2: 743 kırılma, 0 açık; 2i: 380, 0 açık; 4/4c/4d: 0. `BEKLENEN_*` değiştirilmedi.
