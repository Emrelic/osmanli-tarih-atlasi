# ROMA PROGRAMI — TEK ŞEMA (EMRELIC, 8 Aralık 2026)

Dayanak: LAB denetimi `origin/lab-roma-denetim-1208` (bulgu 4-7), VERI-YAPISI.md `data/olaylar*.js` bölümü ve
ana veride çalışan `data/kronoloji_sinir_antik_roma.js`. Bağlamada (`roma-bagla-1208`) bu şemaya çevrilir.

## Kronoloji maddesi (HAVVA R3/R4, UMIT R5, EMRELIC R1/R2 için aynı)
Alanlar, `kronoloji_sinir_antik_roma.js` ile aynı:
`t` (4 haneli yıl: `0867-09-23`, MÖ astronomik `-0043-03-15`) · `gun` (insan okunur) · `devlet` (künyede VAR olan `id:`) ·
`taraflar` (dizi; künye ömrü içinde) · `b` · `tur` · `onem` · `bolge_onem` · `dunya` · `kapsam` · `etiket` (dizi) ·
`yer` (metin) · `yer_id` (yerleşim adı) · `d` · `kaynak` · `kesinlik` (`gun`/`ay`/`yil`) · `ic_not_d` / `ic_not_gun` / `ic_not_b`.
- `kimlik` YAZILMAZ: bağlama dalında `node arac/kronoloji_kimlik.js ver --yaz` verir (VERI-YAPISI: yeni madde yazan kimliği kendisi yazmaz).
- `puan_s`, `devletler`, `yer` listesi gibi parça-özel alanlar kalkar; bilgi `ic_not_*`a taşınır, silinmez.
- Yıl her zaman 4 hane (`867-01-01` → `0867-01-01`).

## Kişi kartı (`kisiler.js` şeması)
`id, tur, ad, devlet, f, t, donem, not, kaynak`. `ic_not` ana şemada yok: editoryal not `not`ta "[iç]" önekiyle ya da
bağlamada ana şemaya `ic_not` alanı eklenerek (karar bağlama dalında, KASA onayıyla). `devlet` künyede olan `id:`; Vizigotlar→`vizigot`,
`hun`/`Vandallar`/`italya-krallik` için künyede id var mı bakılır, yoksa `devlet` boş + `not`ta ad.

## Savaş (`savaslar.js` şeması)
`t, tur, ad, taraf_metin, seri, lat, lon, taraf, galip, bitis, kaynak` (+ `ic_not` sorunu kişi ile aynı). Beyan (`Yalnız yıl`) `ic_not`ta.

## Künye ömrü dışı taraf (LAB bulgu 5)
CLAUDE.md "künye aşımı": devlet öldüyse taraf kullanılmaz, `taraf_metin`e yazılır. Yahuda MÖ 586 sonrası 70/73/132 savaşlarında `taraf:["roma-imp"]` + `taraf_metin`de Yahudiler.
