# KRONOLOJİ MADDE ÖNERİSİ — HAVVA 23 Aralık 2026

Dal `kronoloji-oneri-havva-1223` (origin/main `1ec8ef30e` üstü). Veriye YAZILMADI; yalnız öneri.
Ölçümler: bu worktree, origin/main. Kaynak dosyaları `Documents\atlas-kaynaklar\kisi-havva-k4\tupac\` ve
`...\kisi-havva-k2b\` altında yerelde (repoda değil).

Özet: 4 işten 3 öneri (T1, T2, M1) + 1 doğrulama (A, sonuç: gün teyitli, kayıt notu güncellenebilir).
UMIT dalı `origin/kronoloji-oneri-umit-1223` YOK (`git ls-tree` boş; `git branch -r` yalnız
emrelic-1113-palet-oneri, havva-ana-veri-oneri-1208, umit-1115-renk-oneri). Moctezuma için
`grep -rn "1520-06-30\|Moctezuma\|Moktezuma"` olaylar*/kronoloji*.js: 0 sonuç.

Ortak not (Değişmez 2): atlasın `Cusco (Qosqo)` yerleşimi 1542-11-20 → 1824-12-09 `ispanyol-peru`; Tinta/Tungasuca
adlı yerleşim YOK (`grep ad:"Tinta|Tungasuca"` 0). 1780-81 yakınında Peru için `d:`/`v:` kırılması yok
(yerlesimler_amerika*.js'te 1778-1782 tarihli kırılmalar yalnız Georgetown, Pensacola/Florida batısı, 1780-08-27 Yeni İspanya
Provincias Internas; hiçbiri Peru'da). Yeni maddeler `toprak:false` olduğundan Değişmez 2'yi tetiklemez/bozmaz.

---

## T1. II. Túpac Amaru isyanı başladı — 4 Kasım 1780 (Tinta)

Dosya: `data/olaylar_amerika_0920.js` (İnka/And serisi; m-011554 Vilcabamba ile aynı dosya, aynı biçim). Sıra: 1619 Maynas
maddesinden sonra, 1780 civarına (dosya tarih sırası ise bölüm başlığıyla).

```js
{ kimlik:"m-NEW-TUPAC-1", "toprak":false, tur:"isyan", bolge:1, t:"1780-11-04", k:"isyan", onem:4, dunya:3, kapsam:"dis", yer_id:"Tinta (Canas y Canchis)",
  devlet:"ispanyol-peru", taraflar:["ispanyol-peru"], devletler:["ispanyol-peru"],
  b:"II. Túpac Amaru isyanı başladı — Tinta corregidor'u Antonio de Arriaga yakalandı",
  gun:"4 Kasım 1780", yer:"Tinta (Canas y Canchis, Peru Genel Valiliği)", kisiler:"José Gabriel Condorcanqui (II. Túpac Amaru), Antonio de Arriaga",
  etiket:["isyan","konu-siyasi"],
  d:"Surimana, Pampamarca ve Tungasuca kurakası José Gabriel Condorcanqui, İnka soyundan geldiğini öne sürerek Túpac Amaru adını aldı ve 4 Kasım 1780'de Canas y Canchis (Tinta) eyaletinin corregidor'u Antonio de Arriaga'yı yakaladı. Arriaga 10 Kasım'da idam edildi. Bu olay, Peru Genel Valiliği'nin güney And bölgesinde yaklaşık iki yıl süren ve Yukarı Peru'ya yayılan büyük isyanın başlangıcıdır.",
  kaynak:"Luis Miguel Glave, «Sociedad campesina y violencia rural en el escenario de la gran rebelión indígena de 1780», Histórica (PUCP) XIV.1 (Temmuz 1990), s. 27 — «El 4 de noviembre, el curaca de Surimana, Pampamarca y Tungasuca, apresó a don Antonio de Arriaga, corregidor de la provincia de Canas y Canchis» (açık erişim, revistas.pucp.edu.pe) · hassasiyet: GÜN",
  ic_not:"Gün tek hakemli kaynakta (Glave 1990, s. 27: yakalanma 4 Kasım, Arriaga'nın ölümü Cuma 10 Kasım). İkinci bağımsız açık kaynak okunamadı: Itier (Histórica XXX.1, 2006, s. 80) yalnız 12 Kasım 1780 Sangarará zaferini veriyor, 4 Kasım'ı vermiyor; Bunster-Lorandi (XXX.1, s. 108-110) Arriaga'nın ölümünü anıyor, günü vermiyor. Walker (IEP 2015) yalnız kitap tanıtımı (Histórica, a19044) okundu, kitabın kendisi açık değil: okunmadı. 'Çift teyit' YAZILMAZ; tek akademik kaynakla gün korunur. Atlas ilgili kayıtta 'II. Túpac Amaru' ile 1572'de idam edilen son Vilcabamba hükümdarı Túpac Amaru (I.) karıştırılmamalı (m-011554)." },
```

Kaynak (okundu): Glave, Luis Miguel. «Sociedad campesina y violencia rural en el escenario de la gran rebelión indígena
de 1780». Histórica XIV.1 (Temmuz 1990): 27-?. PUCP. Dosya `tupac\a8809.pdf/.txt`. Metin satır 11-14:
«El 4 de noviembre, el curaca de Surimana, Pampamarca y Tungasuca, apresó a don Antonio de Arriaga, corregidor de la
provincia de Canas y Canchis».

Değişmez 2: ölçülen — Peru'da ±30 gün içinde `d:`/`v:` kırılması yok (yukarıdaki ortak not).

## T2. II. Túpac Amaru idam edildi — 18 Mayıs 1781 (Cuzco)

Dosya: `data/olaylar_amerika_0920.js` (T1 ile aynı dosya, T1'in hemen ardından).

```js
{ kimlik:"m-NEW-TUPAC-2", "toprak":false, tur:"son", bolge:1, t:"1781-05-18", k:"isyan", onem:4, dunya:3, kapsam:"dis", yer_id:"Cusco (Qosqo)",
  devlet:"ispanyol-peru", taraflar:["ispanyol-peru"], devletler:["ispanyol-peru"],
  b:"II. Túpac Amaru Cuzco'da idam edildi",
  gun:"18 Mayıs 1781", yer:"Cuzco (Cusco)", kisiler:"José Gabriel Condorcanqui (II. Túpac Amaru), Micaela Bastidas, Visitador General José Antonio de Areche",
  etiket:["isyan","konu-siyasi"],
  d:"6 Nisan 1781'de Lima'dan gelen İspanyol birlikleri karşısında yenilen ve ihanete uğrayarak yakalanan José Gabriel Condorcanqui (Túpac Amaru), ailesinden bazı kişilerle birlikte 18 Mayıs 1781'de Cuzco'da idam edildi. İsyanın önderliğini yeğeni/kuzeni Diego Cristóbal Túpac Amaru devraldı; ayaklanma 1783'e dek sürdü.",
  kaynak:"(1) César Itier, «Ollantay, Antonio Valdez y la rebelión de Thupa Amaru», Histórica XXX.1 (2006), s. 80 — «El 18 de mayo, fueron ejecutados en el Cuzco.» · (2) Cora Bunster ve Ana María Lorandi, «El fantasma del criollismo después de la rebelión de Túpac Amaru», Histórica XXX.1 (2006), s. 109 (sayfa sınırı OCR'dan çıkarıldı: 108-110) — «interrogatorio al que fuera sometido Túpac Amaru antes de su ejecución, realizada el 18 de mayo de 1781» (ikisi de açık erişim, revistas.pucp.edu.pe) · hassasiyet: GÜN",
  ic_not:"ÇİFT TEYİT: Itier 2006 ve Bunster-Lorandi 2006 aynı Histórica sayısında ama farklı yazarlar ve bağımsız çalışmalar; ikisi de 18 Mayıs 1781'i veriyor. Yakalanma: Itier — 5 Nisan zafer, 6 Nisan yakalanma (kişi: 'Thupa Amaru'). Itier 'fueron ejecutados' diyor: aile üyeleri aynı gün (Micaela Bastidas dahil) — ayrı madde gerekmez. Okunmadı: Walker 2015 (IEP) kitabın kendisi, O'Phelan 1979 (Histórica III.2, yerelde a7859) idam gününü vermiyor (Quispicanchis tablosu)." },
```

Kaynak notu: Itier s. 80: satır 566-569 (`a60.txt`), Bunster-Lorandi `a66.txt` satır 397-399. Her iki alıntı ≤15 kelime.

Değişmez 2: ölçülen — Cusco 1542-11-20..1824-12-09 ispanyol-peru; 1781 ±30 gün kırılma yok.

---

## A. DOĞRULAMA — Atahualpa'nın idamı m-010920 (`data/kronoloji_sinir_guney_g8.js:121`)

Mevcut kayıt: `t:"1533-07-26"`, `devlet:"inka-imparatorlugu"`, `b:"Atahualpa Cajamarca'da idam edildi"`, `d:"Atahualpa
Cajamarca'da idam edildi."`; `ic_not`ta 26 Temmuz (çoğunluk) / 29 Ağustos (Gale) çelişkisi, "GÜN DOĞRULANMADI", hakemli teyit bekliyor.

SONUÇ: Gün 26 Temmuz 1533 doğru. Madde metni ve devlet doğru. İki bağımsız akademik kaynak okundu:

1. Alan L. Kolata, *Ancient Inca* (Cambridge University Press, 2013), Bölüm 1 örnek metni (CUP açık önizleme, `cam.pdf`), (sayfa
   numarası önizlemede yok; bölüm 1 girişi): «...capture and subsequent execution of the Inca emperor Atawallpa on July 26, 1533».
   Dosya: `kisi-havva-k2b\cam.txt` satır 67 (aynı metin `kolata\`da).
2. John Howland Rowe, «La fecha de la muerte de Wayna Qhapaq», Histórica II.1 (Julio 1978), s. 83 (ilk sayfa; PUCP açık):
   «Le mataron el 26 de julio de 1533 (Loredo, 1958, p. 71).» Dosya: `hist1978.txt` satır 17.

29 Ağustos: yalnız Gale ansiklopedisinde; iki akademik kaynak 26 Temmuz'u verdiği için CLAUDE.md "hakemli karar" kuralına göre
26 Temmuz kalır (TDV'ye bakılmadı; kural TDV günüyle çelişirse iki bağımsız kaynak yeter, burada TDV günü bu görevde okunmadı —
TDV günü 26 Temmuz'dan farklıysa KASA'da bakılsın).

Hemming (*The Conquest of the Incas*, Macmillan 1970): yerelde yalnız archive.org ödünç ("0000" kimlikli) kopyalar var; ödünç
kopya kullanılmadı.

ÖNERİ (kayda uygulanmadı): `ic_not`a ekle: «ÇİFT TEYİT (23.12 HAVVA): Kolata, Ancient Inca (CUP 2013), bl. 1: "execution of
the Inca emperor Atawallpa on July 26, 1533"; Rowe, Histórica II.1 (1978) s. 83: "Le mataron el 26 de julio de 1533". 29 Ağustos
(Gale) tek ansiklopedi kaynağı; hakemli karar: 26 Temmuz.» ve "GÜN DOĞRULANMADI" ibaresini kaldır. Madde metni
(`d:`) tek cümle olduğundan istenirse genişletilebilir: "Pizarro'nun esir tuttuğu İnka hükümdarı Atahualpa 26 Temmuz 1533'te
Cajamarca'da idam edildi."

Değişmez 2 (mevcut kayıt): `toprak:false`; Cajamarca/İnka yerleşimleri 1533-07 yakınında kırılma — ölçülmedi (bu görevin kapsamı dışı,
yalnız metin/gün/kaynak doğrulandı).

---

## M1. II. Moctezuma (Motecuhzoma Xocoyotzin) öldü — 30 Haziran 1520 (Tenochtitlan)

Durum: ZATEN YOK. 1520-06-30'da yalnız Noche Triste (m-025008, `data/devletler.js` nahua-sehir-devletleri kronolojisi) var;
Moctezuma'nın ölümü hiçbir `olaylar*`/`kronoloji*` dosyasında geçmiyor. `kisiler.js:643` kayıtında `donem:"saltanat 1502–1520"`
var (hükümdar kaydı), ölüm günü maddesi yok. UMIT öneri dalı yok.

Dosya: `data/devletler.js`, `id:"aztek-imparatorlugu"` kronolojisi (Tenochtitlan 1428-01-01..1521-08-13 bu devletin; Noche Triste
m-025008 nahua-sehir-devletleri bloğunda, ama Moctezuma'nın devleti aztek-imparatorlugu). Alternatif: m-025008'in yanına.

```js
{ kimlik:"m-NEW-MOCTEZUMA", odak_yer:["Tenochtitlan"], t:"1520-06-30", tur:"hukumdar", b:"II. Moctezuma (Motecuhzoma Xocoyotzin) öldü; Tenochtitlan'da hükümdarlık Cuitláhuac'a geçti.", kaynak:"(1) Isabel Bueno Bravo, «El trono del águila y el jaguar. Una revisión a la figura de Moctezuma II», Estudios de Cultura Náhuatl 39 (2008), s. 162 — «el 30 de junio de 1520 tocaba a su fin la vida de aquel que un día fue llamado huey tlahtoani» (nahuatl.historicas.unam.mx, açık) · (2) Patrick Johansson K., «La fecha de la muerte de Motecuhzoma», Arqueología Mexicana 165 (Kasım-Aralık 2020) — «Es probable, por tanto, que Motecuhzoma haya fallecido el 30 de junio de 1520» (arqueologiamexicana.mx, açık) · hassasiyet: GÜN", ic_not:"GÜN KISMEN TEYİTLİ: iki bağımsız akademik yazar 30 Haziran 1520. Kesin değil: Johansson Cortés'in 'Segunda carta' ('de allí a tres días' pedrada sonrası) ile 29 veya 30 Haziran'ı, Cervantes de Salazar ile 4 gün, Códice Florentino ve Chimalpahín ile 30 Haziran'ı hesaplıyor; bazı popüler kaynaklar 29 Haziran der (kullanılmaz). Ölüm sebebi çelişkili (pedrada / hançer / boğma / intihar; Bueno Bravo s. 161) — madde sebebi yazmaz. Pastrana (UNAM 2009, n. 74) olayların 24-28 Haziran 1520'de geçtiğini söyler, ölüm gününü vermez. Hakemli karar: 30 Haziran kalır; CELISKI-DEFTERI'ne 29/30 satırı açılabilir." },
```

Alıntı (≤15 kelime): Bueno Bravo s. 162, `ecn15292.txt` satır 1228: «el 30 de junio de 1520 tocaba a su fin la vida
de aquel». Johansson: yukarıdaki cümle (arqueologiamexicana.mx, WebFetch ile okundu; 12 kelime).

Değişmez 2: ölçülen — Tenochtitlan `aztek-imparatorlugu` 1428-01-01..1521-08-13 (yerlesimler_amerika.js:145); 1520-06-30 ±30 gün
içinde `d:`/`v:` kırılması yok. Madde boya/sınır değiştirmez.

## Kaynak durum tablosu

| Kaynak | Durum |
|---|---|
| Glave, Histórica XIV.1 (1990) | okundu (4 Kasım) |
| Itier, Histórica XXX.1 (2006), s. 80 | okundu (18 Mayıs, 12 Kasım Sangarará) |
| Bunster-Lorandi, Histórica XXX.1 (2006) | okundu (18 Mayıs) |
| O'Phelan 1979, Cahill 2003, Mörner-Trelles 1986, Walker 2015 (kitap) | idam/4 Kasım günü yok ya da okunmadı |
| Kolata 2013 (CUP bölüm 1), Rowe 1978 | okundu (26 Temmuz) |
| Hemming 1970 | yalnız ödünç kopya; KULLANILMADI |
| Bueno Bravo 2008, Johansson 2020 | okundu (30 Haziran) |
| TDV | istek atılmadı (görev kuralı) |
