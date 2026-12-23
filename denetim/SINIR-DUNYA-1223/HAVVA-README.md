# SINIR-DÜNYA 1223 — HAVVA payı: Afrika (A aşaması)

Emre emri (23.12, MACAIR aracılığıyla): dünya devletlerinin sınırları 2000'den geriye denetlenir. HAVVA payı Afrika: CShapes GW 400–626, ayrıca Mısır 651 (Orta Doğu ile ortak; iki taraf da yazar, KASA birleştirir).

## Referans
Schvitz, Girardin, Rüegger, Weidmann, Cederman, Gleditsch: "Mapping the International System, 1886-2019: The CShapes 2.0 Dataset", *Journal of Conflict Resolution* 66/1 (2022). Veri: icr.ethz.ch/data/cshapes/ → `CShapes-2.0.csv` (açık; repo dışında, `Documents\atlas-kaynaklar\cshapes2\`).

## Yöntem (betik, model yok)
1. CShapes satırlarından olay türetilir, 2000 → 1886 sırasıyla. Sınırla geçişsiz biten → SON; bitimden ≤1 gün sonra aynı GW kodu yeniden başlıyorsa → SINIR-DEGISIMI; ilk ortaya çıkış → BASLANGIC (1886-01-01 veri başlangıcıdır, sayılmaz); ara verip dönen → YENIDEN-BASLANGIC. 2000 sonrası (Güney Sudan 2011) A kapsamı dışında.
2. Atlas karşılığı, CShapes başkentine en yakın atlas yerleşimiyle bulunur (≤60 km; `arac/girdi.py` GIRDI_DOSYALARI, 6129 yerleşim). Olay günü −1 ve +1 için o yerleşimin `s:` sahibi okunur. Başlangıç/son olayında bu yerleşimin en yakın sahip değişimiyle gün farkı hesaplanır.
3. Kronoloji (Değişmez 2 adayı): `devletler.js` kronolojileri ile `olaylar*/kronoloji*` içinde, ±30 gün aralığında, sahip devlet id'sini, başkent adını ya da sahip devlet adının sözcüklerini anan madde aranır (34.498 madde).

## Sonuç (253 olay; tablo `HAVVA-olaylar.tsv`, sütun `on_hukum`)
| tür | kronoloji eşleşti | eşleşmedi (D2 adayı) |
|---|---|---|
| BAŞLANGIÇ/SON (63) | 43 | 20 |
| SINIR, alan değişti (91) | 40 | 51 |
| SINIR, alan aynı (99) | 62 | 37 |

- **SAHIP-DEGISMIYOR (47):** CShapes'te başlangıç ya da son var, ama başkentteki atlas sahibi değişmiyor. Çoğu sömürge içi idari değişiklik: atlas Fransa/İngiltere gövdesiyle boyuyor, alt sömürgeyi ayrı devlet saymıyor → olası TASARIM. Ayrıca bakılması gerekenler:
  - Rodezya-Nyasaland Federasyonu 1953-1963: Lusaka federasyona geçiyor, Salisbury geçmiyor → atlas içinde tutarsızlık, VERİ adayı.
  - Eritre 1993: atlas 1991-05-24 de facto tarihini kullanıyor → TASARIM/kaynak farkı.
- **GUN-FARKI>30 (34):** başkent sahibinin değiştiği gün CShapes'ten 30 günden fazla uzak. B aşamasında yeni haritada ölçülecek.
- **BASKENTTE-YERLESIM-YOK (27):** 60 km içinde atlas noktası yok (Malawi/Zomba, Nijerya/Lagos 1914 vb.). Petek ilkesi gereği bölge komşuya emilir; yerleşim eklenmeli mi diye bakılacak.
- **ALAN-AYNI SINIR satırları (99):** CShapes başkent ya da ad değişikliğini de yeni satır olarak kaydediyor; bunların kronoloji eksiği Değişmez 2 ihlali sayılmaz.

## Sınırlar (ölçülmedi / bilinen zaaf)
- Kronoloji eşlemesi ad/id metin eşlemesidir. "Eşleşmedi" kesin değil, adaydır; örneğin Sina 1967 maddesi İsrail kronolojisinde. İnsan ya da ajan bakışı gerekir.
- Bu aşamada poligon (alan) karşılaştırması yok. Önce/sonra sınır ölçümü B aşamasında, iniş main'e gelince, KASA'nın sinir-modern aracıyla yapılacak.
- Veriye yazılmadı.
