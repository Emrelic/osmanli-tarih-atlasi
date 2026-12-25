# Yerleşim yeri teyidi örneklemi, ikinci tur, EMRELİC, 23 Aralık 2026

`data/` değiştirilmedi. Kayıt düzeyi: `sonuc2.tsv`; elle verilen devir hükümleri: `hukum2.tsv`.

## Örneklem
- Aynı tabakalama (10 bölge x 5 devir), tohum 2312, ilk 100 dışlandı (`ornekle2.py`). Çerçeve 5673; toplam kayıt 6029.
- 46 "Beyan ..." halk-alanı noktası dışlandı. 100 kaydın 100'üne hüküm yazıldı (bir kısmı "aranmadı", aşağıda).
- Dengeli örneklem: oranlar atlasın ağırlıksız genel oranı değildir.

## Sonuç
Hata oranı = hatalı / teyit edilebilen; aralık %95 Wilson.

| Ölçüt | İkinci tur | %95 aralık | Teyit edilemedi | İki tur birleşik | %95 aralık |
|---|---|---|---|---|---|
| Koordinat (>10 km) | 0/93 = %0 | %0 - %4,0 | 7 | 0/187 = %0 | %0 - %2,0 |
| Ad | 0/92 = %0 | %0 - %4,0 | 8 | 1/191 = %0,5 | %0,1 - %2,9 |
| Devir | 5/45 = %11,1 | %4,8 - %23,5 | 55 | 11/91 = %12,1 | %6,9 - %20,4 |
| Kayıt (en az bir kusur) | 5/43 = %11,6 | %5,1 - %24,5 | 57 | 12/86 = %14,0 | %8,2 - %22,8 |

Kayıt düzeyi: 38 doğru, 5 hatalı, 57 teyit edilemedi.

**Birleştirme uyarısı (yöntem farkı):** birinci turda "devir doğru" sayılan 39 kayıt arama özetine dayanıyordu ve
araştırma şüpheli kayıtlardan başlamıştı. İkinci turda "doğru" ve "hatalı" için kaynağın sayfa/PDF metninden
basılan parça arandı, kayıtlar numara sırasıyla (8-10'luk partiler) işlendi. Birleşik oran iki farklı ölçümün
toplamıdır; yalnız yön gösterir.

## Hatalı bulunanlar (hepsi devir)
| No | Yerleşim | Atlas | Kaynak | Güven |
|---|---|---|---|---|
| 14 | New Amsterdam (Berbice) | bugünkü yerde 1627'den | kasaba ~1784'te 55 mil yukarıdan taşındı | orta |
| 33 | Puerto Baquerizo Moreno | 1000'den | adanın ilk sakinleri 1837 | yüksek |
| 37 | Nikolayevsk (Amur ağzı) | 1689'dan (Qing) | karakol 1850 | orta |
| 40 | Praisos | 1281'e dek | kent MÖ 145-140'ta yıkıldı | orta |
| 88 | Santa Cruz de La Palma | 1000'den | kent 1493 | orta |

- 37 tartışmaya açık: kaynak önceki yerli köyden söz etmiyor, ad "(Amur ağzı)" yöre temsili sayılabilir.
  88 de benzer (fetih öncesi Tedote kantonu vardı). İkisi çıkarılırsa devir 3/43 = %7,0.
- 33'te kayıt 1832 öncesi sahibi boş diye beyan ediyor; `kur:` yok (birinci turdaki Ribeira Grande kalıbı).

## Şüpheli, hata sayılmayan (zayıf kaynak ya da kesin olmayan ifade)
2 Mersin, 7 Kestel, 8 Labuan, 9 Kissidougou, 15 Köysancak, 17 Nikolai, 19 Lagos, 44 Xochicalco, 46 Dimbos,
57 Hohhot, 82 Wainwright, 83 Dalanzadgad. Gerekçeler `hukum2.tsv`'de.

## Sınırlar
- **57 kayıt teyit edilemedi**; oranlar yalnız teyit edilebilenlerden. Kolay teyit edilen kayıtlar (yeni, iyi
  belgeli) "doğru" tarafında fazla temsil edilmiş olabilir (E 1701+: 12 doğru, 0 hatalı).
- Akademik metin **hiç aranmamış** kayıtlar (eşit çaba sağlanamadı): 18, 35, 73, 81, 90. Birkaç kayıtta
  (ör. 56, 80, 92) tek arama ya da tek adres denendi.
- "Doğru" = gösterilen devirde varlık ya da kuruluş tanığı okundu; devrin tamamı boyunca süreklilik sınanmadı.
  Bazı tanıklar akademik değil resmî/kurumsal sayfa; 53 (Pliska) popüler arkeoloji sitesi.
- Metin, betiğin anahtar sözcük çevresinden bastığı kısa parçalardan okundu; bütün makale okunmadı.
- Koordinat: GeoNames (`geonames2.py`), 16 kayıtta elle sorgu eklendi. Bağımsızlık tam değil: 11 kaydın
  notunda GeoNames, 11'inde Wikidata anılıyor. Ad: GeoNames ad/altad eşleşmesi; tarihî ad araştırılmadı.
- Pleiades, Vikipedi, TDV, Iranica, UNESCO betikle çekilmedi; robots.txt'in kapattığı sayfalar alınmadı.
  403/429 veren alan adları `getir.py` engel listesine yazıldı.
- **İhlal:** bayonne.fr bir sayfada HTTP 418 (bot engeli) verdikten sonra aynı siteden bir PDF daha istendi.
  O metin hükümde kullanılmadı (kayıt 64 "teyit edilemedi"). PMC ve nature.com bir kez bot denetimi sayfası
  döndürdü; aşılmadı.
- Commit 25'er kayıtta değil, iki kez yapıldı (33. ve 100. kayıtta). `denetle` koşturulmadı.
