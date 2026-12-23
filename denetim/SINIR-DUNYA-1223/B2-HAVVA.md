# B2 — HAVVA Afrika (23.12.2026)

Toplayıcı (KASA b2-sema-kasa-1223@c0491ec42): **madde 34480 · çift kimlik 0 · kimliksiz 7**. Ölçülen ağaç `origin/main@76df8b957`.

## Yöntem
- Evren: B aşamasındaki KASA v2 olay tablosu, Afrika **253 olay** (`HAVVA-v2-olaylar.tsv`, sinir-dunya-b-havva-1223 dalı).
- `B2-HAVVA-iskelet.py`: CShapes günü, atlas `d:` günü (olayın örnek yerleşimlerinde CShapes gününe en yakın sahiplik kırılması), otomatik öneri (v2 hükmü / B sınıfı).
- `B2-HAVVA-karar.py`: 253 satırın **her biri elle** okundu (olay kodu + gün + atlas kırılması + madde başlığı). Kural F8: imza günü; antlaşma kendi devir gününü yazıyorsa o gün; işgal `isg:`; tek taraflı ilanda ilan günü; ilan/tanınma/BM kararı sahiplik değil. `sinif` = atlas ↔ CShapes; `alt_sinif` = farkın sebebi.
- **`f8_kaynak` yalnız OKUNAN kaynak**: Versay md.119/125 ve Kısım XV (Avalon, bugün okundu), IBS 1/2/10 ve Hansard 1911 (B aşamasında okundu). UYUMLU satırların günü CShapes 2.0 verisidir (`guven=tek`, birincil metin okunmadı). Kaynağı okunmamış de jure gün `TEYITSIZ`; **veri yazılmadı**.
- v2'nin "madde" eşlemesi 60'tan fazla satırda yanlıştı (Kıbrıs, Locarno, Normandiya, Saint-Germain, Weihaiwei…): `olay_id=YOK` yapıldı, notta "v2 eşlemesi yanlış".
- Her satırın `not`u `cs:<CShapes olay kodu>` ile başlar (şemada olay anahtarı yok; `olay_id` çoğu satırda YOK).

## Sonuç (253)
| sinif | alt_sinif | sayı |
|---|---|---|
| UYUMLU | — | 97 (10'u başkent, NA-STATU) |
| UYUMSUZ | TASARIM | 80 (sömürge içi idari, nüfuz alanı, BM kararı, Topluluk statüsü, onaysız antlaşma) |
| UYUMSUZ | VERI | 26 |
| KISMI | VERI | 15 |
| KISMI | TASARIM | 9 |
| UYUMSUZ/KISMI | ELLE | 26 (karar için kaynak gerek; şema dışı işaret) |

## VERİ satırları — öbekler
1. **F8 / işgal = d: (YAMA ADAYI, aynı kalıp):**
   - Kamerun: 13 kayıt, yaması dalda (`sinir-dunya-b-havva-1223`).
   - Güneybatı Afrika: 1915-07-09 Khorab teslimi, 16 kayıt.
   - Doğu Afrika ve Ruanda-Urundi: 1916 işgali.
   - Bu üçünde `d:` 1919-06-28 (Versay imzası) olmalı, işgal dönemi `isg:`'e geçmeli. Togo zaten böyle.
   - Libya 1943 ve Eritre 1941 İngiliz askerî idaresi de işgaldir. Ancak 1947-51 sahip kuralı belirsiz → `kural-bekliyor`.
2. **İlan kuralı:** Eritre atlasta 1991-05-24 (EPLF Asmara'yı aldı), bağımsızlık ise 1993-05-24 (m-031715). `d:` adayı 1993-05-24.
3. **Eksik isg: katmanı:** Sina (El-Arîş), 1967-1979 İsrail işgali.
4. **Atlasta kırılması olmayan antlaşmalar:**

   | antlaşma | yama durumu |
   |---|---|
   | Sarra 1934 | madde dalda; yer kırılması yok |
   | Fransız-İtalyan 1919 | madde dalda; yer kırılması yok |
   | Lado 1910 | madde dalda; Lado'nun noktası yok |
   | Cerabub 1925 | kaynak okunmadı |
   | İngiliz-Habeş 1902 ve 1907 | kaynak okunmadı |
   | Cubaland 1924 | kaynak okunmadı |
   | Neukamerun 1911-19 (Orta Afrika ve Çad kesimi) | kaynak okunmadı |
5. **Yıl hassasiyeti / gün farkı:**
   - Vuçale 1889 (atlas 1889-01-01).
   - Zengibar himayesi 1890.
   - Kuzey Kamerun 1961.
   - İspanyol Fas 1956 (2 gün).
   - Madagaskar ilhakı 1896.
   - Svaziland 1894/1903.
6. **Atlas içi tutarsızlık:** La Agüera 1976-02-26'da, öteki Batı Sahra noktaları 1976-04-14'te. Batı Sahra hakemine bağlı.

## Doğrulanan F8 okumaları
- **Versay:**
  - md.119 ve Kısım IV Bölüm I kendine ait gün ya da yürürlük ifadesi taşımıyor.
  - Kısım XV'in son hükmü: yürürlük ilk ratifikasyon tutanağı (10.1.1920) ile.
  - Genel yürürlük hükmü bütün antlaşmaya ilişkin (Trianon emsali) → `d:` 1919-06-28; Kamerun maddesinin `ic_not`unda iki gün yazılı.
- **md.125** 1911 Fransız-Alman sözleşmesini «November 4, 1911» diye anar. Atlasın Fas-Kongo takası günü (1911-11-04) F8 ile uyumlu; CShapes 1912-03-30 yürürlüğü kullanıyor.

## Çapraz denetim
`B2-HAVVA-capraz-orneklem.tsv`: 25 satır (%10). `random.Random(1223).sample`, olay_id sırasıyla (eşitlikte cs kodu). UMIT ölçecek (19:00 sonrası).

## Emre'den metin bekleyenler / okunamayanlar
`B2-EMRE-METIN-HAVVA.md`. Ek: Paris Barışı 1947 md.23 / Ek XI (UNTS bağlantısı 404; 289(IV) yalnız resim, OCR yok).

## Yamalar (MACAIR kararları, 23.12.2026) — dal `sinir-dunya-b-havva-1223`
| commit | kapsam |
|---|---|
| 0ad10de29 | Kamerun: 13 kayıt `d:` 1919-06-28, 1914/1916 işgali `isg:` |
| d3990f4d7 | Güneybatı Afrika (16) + Ruanda-Urundi (2): `d:` 1919-06-28, işgal `isg:` |
| 87c63a708 | Eritre (15): ilan kuralı, `d:` eritre 1993-04-27 (S/25793 okundu); 1991-93 `isg:`, de jure etiyopya-gecis-hukumeti |
| son commit | GBA işgalcisi `ingiltere` → `guney-afrika-birligi` (HC Deb 13.7.1915 cc754-9; Official History, Pretoria 1924, s.34) |

Ek bilgiler:
- 2sk tavanı 7503 → 7483 indi.
- Libya 1943 / Eritre 1941 → 1947: Paris metni okunamadı, veri yazılmadı (BORÇ).
- Eritre federasyonu 1952-09-15 kaldı.
- **ÇELİŞKİ:** Khorab teslimi için Hansard «on the 8th of July», resmî tarih «surrendering on the 9th July» diyor. Resmî askerî tarih olduğu için 9 Temmuz kaldı.
