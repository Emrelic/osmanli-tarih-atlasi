# geoBoundaries ADM0 girdileri (HAVVA, 15.12.2026)

Kullanan araç: `arac/harita_kesit_hat.py --ince <bu klasör> [--gbgeo]` (dal `harita-geri-d6-d7-1215`, kopyası bu dalda).

## LİSANS / ATIF

Kaynak: geoBoundaries gbOpen ADM0. Atıf: Runfola, D. vd. (2020), "geoBoundaries: A global database of
political administrative boundaries", *PLoS ONE* 15(4): e0231866. https://www.geoboundaries.org

Her ülkenin lisansı `kunye.json`daki `boundaryLicense` alanındadır ve dosyanın `properties`ine de yazıldı.
Bu klasöre yalnız atıf dışında şart taşımayan lisanslar alındı: Public Domain, CC0, PDDL, CC BY (2.5/3.0/3.0 IGO/4.0).
Paylaşım şartlı (ODbL, CC BY-SA), başka lisanslı (OGL v3, Data license Germany, "Other - Humanitarian", Pixabay)
ve lisanssız/verisiz ülkeler bilerek DIŞARIDA bırakıldı (1. tur 36, 2. tur 73; ayrıntı `kunye.json`); gerekiyorsa
`gb_indir.py` ile yerel ve repoya girmeyen bir klasöre indirilir. Bunlar yalnız ölçüt olarak kullanılabilir, geometri olarak kullanılamaz.

## Değişiklik beyanı (CC BY gereği)

Özgün dosyalar bölge birleşimine (`unary_union` + `make_valid`) çevrildi. Shapely `simplify(0.0003)` ile
sadeleştirildi; bu, `harita_kesit_hat.py`nin yüklerken uyguladığı toleransın aynısıdır, sonucu değiştirmez.
Koordinatlar 5 ondalığa yuvarlandı. 1. tur 53 ülke (~11 MB); 2. tur (15.12, EMRELIC'in 17'si başta, sonra
Natural Earth'teki öteki ülkeler) 78 ülke (~22 MB). Toplam 131 ülke, ~33 MB.

## Dosyalar

- `<ISO3>.geojson`: tek Feature.
- `kunye.json`: 240 kaydın API künyesi (kaynak, lisans, tarih); geoBoundaries'te verisi olmayan 13 kayıtta `hata`.
- `ne_iso.json`: Natural Earth ADMIN → ISO3 eşlemi.
- `gb_indir.py`: ISO listesi ya da ölçüm dosyasından indirme. Yalnız curl kullanır, varsayılan UA ile; uydurma kimlik yok.
