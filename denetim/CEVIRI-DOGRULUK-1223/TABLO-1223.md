# Çeviri doğruluk denetimi — 23.12.2026 tablo (MACAIR 23, modelsiz derleme)

Yöntem: Türkçe kaynağa karşı Sonnet alt ajanlarla tam kayıt denetimi (örnekleme yok), düzeltme UYGULANMADI.
Kapsam: arayüz + devlet adları + kronoloji başlık/detay (mevcut çeviriler). Kapsam DIŞI: ek okuma kartları,
~150 `KRONOLOJI_*` dizisi, 38 görünür sabit metin (çevirisi yok; ayrı iş).
Doğruluk % = 1 − hatalı kayıt / denetlenen kayıt (dil başına ~15,5–17 bin kayıt). "Ciddi" = ciddiyet ≥3.
Sınır: ajanın bildirdiği sayı bazen yanlış, kapsam dosyayla ölçüldü; okuma titizliği bağımsız ölçülmedi (kanarya 6/7).
Ölçüm kaynağı: her makinenin dalı ve özeti (aşağıda). Bu tabloda ölçülmeyen "ölçülmedi" yazılır.

| Dil | Makine / dal | Hatalı kayıt (ciddi+orta) | Doğruluk ≈ | Başlıca kalıp |
|---|---|---|---|---|
| ur | HAVVA / ceviri-dogruluk-havva-1223 | 109 | %99,3 | Latin harfle kalmış özel ad (79) |
| sw | HAVVA | 21 | %99,9 | anlam 14 |
| az | HAVVA | 38 | %99,8 | çevrilmemiş 13, ad 8 |
| bg | HAVVA | 62 | %99,6 | çevrilmemiş 50 |
| ka | HAVVA | 38 | %99,8 | anlam 25 |
| pt | KASA / ceviri-dogruluk-kasa-1223 | 158 | %99,1 | "MÖ # Ay #" gün/yıl karışması |
| de | KASA | 120 | %99,3 | 1918-07-14 gün kayması; "sahip dönemi" kelime kelime |
| ja | KASA | 460 | %97,0 | Latin harfle kalmış ad; Varadin→Varaždin |
| fa | KASA | 211 | %98,6 | Kırşehir "کیرشهیر" (müstehcen okunur, 8 geçiş); RTL "←" |
| it | KASA | 53 | %99,7 | Pasarofça→Paraćin; "ferman"→"firmano" |
| ko | KASA | 134 | %99,1 | "을(를)" artığı; "oğlu" yanlış kişiye |
| vi | KASA | 105 | %99,3 | ölçülmedi (özet yok) |
| sq | UMIT / ceviri-dogruluk-umit-1223 | 16 | %99,9 | yeğen→kuzen |
| bs | UMIT | 28 | %99,8 | yeğen→kuzen; Konya→Konjski |
| ku | UMIT | 29 | %99,8 | Jülyen→"Julî (Temmuz)" |
| es | UMIT | 4 | %100,0 | Aşkabat 14→12 Temmuz |
| fr | UMIT | 5 | %100,0 | "amcasının kızı"→"tante paternelle" |
| pl nl el id bn uk hy ru zh hi | EMRELIC / ceviri-dogruluk-emrelic-1223 | dil bazlı sayı EMRELIC-OZET.md'de; ağır: uk 18, el 8, hy 3, id 2, ru/pl/nl 1 | ölçülmedi (dil başına) | uk en kötü |
| en | Mac+bulut / mac-1223-sonuc2, claude/ceviri-en-a, -en-b | ciddi≥3: ~13 (ilk tur ≥1 de yazılmış) | ≈%99,9 | kaynak yazımı (Samseongbyeolcho) |
| ar | Mac / mac-1223-sonuc2 | ciddi≥3: ~101 (ilk tur ≥1 de yazılmış) | ≈%99,4 | ölçülmedi |

## Şüpheli liste (Opus / başka denetçi ikinci geçişi için, öncelik sırasıyla)
1. fa Kırşehir (8 geçiş, olay_06/07): قیرشهر — düzeltme 00:00 sonrası ilk iş.
2. ja/fa/ur/bg Latin harfle kalmış özel adlar (toplu kalıp; ur 79, ja çoğu, bg 50).
3. pt "MÖ # Ay #" kalıbı (12 kayıt; öteki dillerde # sırası/anlam kontrolü).
4. uk (18 ağır), el (8), hy (3): Opus ikinci geçiş.
5. de 1918-07-14 gün; it 1790 anlam ters; it Pasarofça→Paraćin (4); ko 1277 "intihar"; ko/ja "oğlu" yanlış kişi.
6. es+fr "amcasının kızı" aynı hata → Türkçe kaynak şüphesi.
7. Kod: `js/app.js` `_TG_AY_NO` yalnız Türkçe ay adı; tarih giriş "Örnek:" metinleri çevrilmiş (kod hatası olabilir, sitede denenmedi).
8. Türkçe KAYNAK şüpheleri (teyitsiz, CELISKI-DEFTERI'ne): Lozan TBMM onayı 23.08/02.08, ANTIK MÖ'süz yıllar,
   Kanlı Pazar "çariçe", Samseongbyeolcho, Gaugamela cümlesi, -1224 "orta çağ", Tupou "torununun torunu", 1189 Constance, 1205 "yirmi yıl".

## Sonraki adım
Opus ikinci geçiş: Sonnet'in işaretlediği her kayıt + her dilden %2 çapraz örneklem (zayıf dillerde %5); toplu kalıplar
araçla düzeltilir. Uygulama sırası ve kota: yeni hafta payı (Perşembe 00:00 TR sonrası).
