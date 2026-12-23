# birlesik2 (HAVVA 23.12): ekokuma teyit dallarının kart düzeyinde birleşimi

Taban: ekokuma-teyit-havva-1223-birlesik @2c19f459d (11 HAVVA dalı). Bu dalda ek olarak 6 dal katıldı (MACAIR 23.12 emri):
ekokuma-teyit-izsiz-havva-1223-i1 · -i3b · ekokuma-teyit-umit-2212 · ekokuma-teyit-emrelic-2212 · claude/ekokuma-teyit-mac-2212 · ekokuma-teyit-tartisma-emrelic-1223.

Yöntem: her dal için 3 yönlü kart birleşimi (betik, model yok). İki taraf da aynı kartı değiştirdiyse hakem: ic_not'taki en yeni teyit tarihi kazanır; tarih eşitse gizleme (yayin_adayi:false) true'yu ezer; o da eşitse birleşik taraf kalır.

## Ölçüm (HEAD)
- yayin_tutarlilik: TUTARSIZ 0 (291 dosya). Çift yayin_adayi alanı 0. Değişen 149 data dosyası node eval temiz.
- Kart sayısı: ekokuma toplamı 2138 = origin/main 2138; hiçbir dalın hiçbir kartı kaybolmadı.

## Kart kaybı (kimlik düzeyi, önce/sonra)
| dal | dokunduğu ekokuma dosyası | daldaki kart | birleşikte eksik |
|---|---|---|---|
| ekokuma-teyit-havva-1223-birlesik | 97 | 925 | 0 |
| ekokuma-teyit-izsiz-havva-1223-i1 | 15 | 177 | 0 |
| ekokuma-teyit-izsiz-havva-1223-i3b | 24 | 254 | 0 |
| ekokuma-teyit-umit-2212 | 1 | 10 | 0 |
| ekokuma-teyit-emrelic-2212 | 2 | 38 | 0 |
| claude/ekokuma-teyit-mac-2212 | 3 | 35 | 0 |
| ekokuma-teyit-tartisma-emrelic-1223 | 71 | 684 | 0 |

birlesik2 toplam ekokuma kart: 2138; origin/main: 2138; eksik toplam: 0

## Taşıma (dalın main'e göre değiştirdiği kartlar)
"Hakemle öbür sürüm": kartın birleşikteki hâli, aynı kartı daha yeni bir teyitle değiştiren dalınki (zincir ya da hakem kararı).

| dal | main'e göre değişen kart | birleşikte aynen | hakemle öbür sürüm | kayıp |
|---|---|---|---|---|
| ekokuma-teyit-izsiz-havva-1223-i1 | 36 | 30 | 6 | 0 |
| ekokuma-teyit-izsiz-havva-1223-i3b | 47 | 31 | 16 | 0 |
| ekokuma-teyit-umit-2212 | 4 | 4 | 0 | 0 |
| ekokuma-teyit-emrelic-2212 | 16 | 14 | 2 | 0 |
| claude/ekokuma-teyit-mac-2212 | 24 | 15 | 9 | 0 |
| ekokuma-teyit-tartisma-emrelic-1223 | 116 | 115 | 1 | 0 |

## Hakem kararları (iki taraf da değiştirmiş, 13 kart)
| dal | dosya | kart | kazanan | neden | bayrak/en yeni Aralık günü |
|---|---|---|---|---|---|
| ekokuma-teyit-izsiz-havva-1223-i1 | data/ekokuma_antlasma5.js | antlasma5-bretigny-1360 | OURS | esit | ours=true/23 theirs=true/23 |
| ekokuma-teyit-emrelic-2212 | data/ekokuma_roma_antik_1212.js | roma-marius-fakir-asker-ordu | OURS | tarih | ours=false/23 theirs=true/0 |
| ekokuma-teyit-emrelic-2212 | data/ekokuma_roma_antik_1212.js | roma-sulla-roma-yuruyusu-88 | OURS | tarih | ours=true/23 theirs=true/0 |
| claude/ekokuma-teyit-mac-2212 | data/ekokuma_cin2_1214.js | cin-boksor-protokolu-450-milyon-tael-39-yil | OURS | tarih | ours=true/23 theirs=true/22 |
| claude/ekokuma-teyit-mac-2212 | data/ekokuma_cin2_1214.js | cin-boksor-protokolu-cezalar-sinav-askiya | OURS | tarih | ours=true/23 theirs=true/16 |
| claude/ekokuma-teyit-mac-2212 | data/ekokuma_cin2_1214.js | cin-1911-demiryolu-borcu-wuchang-patlamasi | OURS | tarih | ours=false/23 theirs=true/22 |
| claude/ekokuma-teyit-mac-2212 | data/ekokuma_cin2_1214.js | cin-basini-1908-osmanli-anayasasi-tek-despot-ulke | OURS | tarih | ours=true/23 theirs=true/22 |
| claude/ekokuma-teyit-mac-2212 | data/ekokuma_cin_mogol_1213.js | mogol-tusi-bagdat-1258-tesvik-meselesi | OURS | gizleme | ours=false/16 theirs=true/16 |
| claude/ekokuma-teyit-mac-2212 | data/ekokuma_cin_okuma2_1214.js | cin-lin-an-teslimi-ve-yaishan-1279 | OURS | tarih | ours=true/23 theirs=true/16 |
| claude/ekokuma-teyit-mac-2212 | data/ekokuma_cin_okuma2_1214.js | cin-mongke-olumu-song-yirmi-yil-gecikti | OURS | tarih | ours=true/23 theirs=true/17 |
| claude/ekokuma-teyit-mac-2212 | data/ekokuma_cin_okuma2_1214.js | cin-wang-zhu-ahmed-suikasti-1282 | OURS | tarih | ours=true/23 theirs=true/22 |
| claude/ekokuma-teyit-mac-2212 | data/ekokuma_cin_okuma2_1214.js | cin-tumu-sonrasi-kardes-tahta-yu-qian | OURS | tarih | ours=true/23 theirs=true/17 |
| ekokuma-teyit-tartisma-emrelic-1223 | data/ekokuma_antlasma4.js | antlasma4-iran-mukasemenamesi-1724 | OURS | esit | ours=true/23 theirs=None/23 |
