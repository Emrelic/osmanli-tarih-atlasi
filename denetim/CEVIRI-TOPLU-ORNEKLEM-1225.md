# ÇEVİRİ TOPLU DÜZELTME — BAĞIMSIZ ÖRNEKLEM DOĞRULAMASI (UMIT, 25.12.2026)

Dal: `umit-ceviri-dogrula-1225`. **KASA: kapıdan geçirmeden önce bu belgeye bak.**
Araç: `arac/ceviri_toplu_duzelt.py`. Sözlükler Sonnet üretimi (sözlüğü üretenden FARKLI ajanlar doğruladı;
10 alanı UMIT elle kontrol etti: uk Çince 3/3, el sıra 3/3 doğru; bg 2/3 doğru (karışık yazı), el 3/3 doğru).
Tohum: `random.Random(1225)`; her sınıftan en çok 60 değişmiş alan (sınıf küçükse hepsi). Ölçüt: yalnız DEĞİŞEN kısım.

| Sınıf | Değişen alan | Örnek | DOĞRU | YANLIŞ | KUŞKULU | YANLIŞ % | Karar |
|---|---:|---:|---:|---:|---:|---:|---|
| görsel kaçış `\"`→`"` (8 dil) | 33 | 33 | 33 | 0 | 0 | 0 | KALDI |
| ka `c.`→`დაახლ.` | 13 | 13 | 13 | 0 | 0 | 0 | KALDI |
| el hükümdar sırası | 218 | 60 | 60 | 0 | 0 | 0 | KALDI |
| uk Çince adlar (Kiril) | 123 | 60 | 57 | 1 | 2 | 1,7 | KALDI (Lin'an düzeltildi) |
| sr Latin ad (Kiril) | 4 | 4 | 4 | 0 | 0 | 0 | KALDI (örnek çok küçük) |
| bg Latin ad (Kiril) | 963 | 60 | 51 | 4 | 5 | 6,7 | **GERİ ALINDI** |
| uk Latin ad (Kiril) | 37 | 37 | 30 | 4 | 3 | 10,8 | **GERİ ALINDI** |
| el Latin ad (Yunan) | 277 | 60 | 48 | 10 | 2 | 16,7 | **GERİ ALINDI** |

Geri alma yöntemi (silme yok): bg dosyaları `63a86cf21^`, uk/el dosyaları `3f29cc348^` sürümüne döndürüldü, `ceviri_dizin.js` yeniden üretildi, tek commit; geçmiş durur.
Geri alınan sınıfların hata türleri: karışık yazı (ad ikiye bölünüp yalnız yarısı çevrilmiş: «Κιλίτζ Arslan», «Balasagun–Hoten–Кашгар»), ü→у/ikiz ünsüz düşmesi (Кутбудин ≠ Кутбюддин), Bulgar Kirilinde olmayan «ы», Türkçe `h`→Г, Malta/Batı adlarının yanlış Kirilleşmesi, el çekim (Ματίας/Ματία).
Yeniden denemek için: sözlüğü o sınıfta tam-ad (çok sözcüklü) eşleme ve Batı adı hariç tutma ile yeniden üret; yeniden örnekle (>%3 YANLIŞ kapıdan geçmez).

**Kapıdan geçirme notu:** `ceviri.py denetim` tavanı aşmıyor (açık borç 0). hy Latin sözlüğü, el ilk ~200 token dışı, el Αλγερίου/Τύνιδα uygulanmadı. KASA: `ceviri_dizin.js` çatışırsa `py arac/ceviri.py yaz`.
**Kalan sınıfların (KALDI) dil sahibi göz denetimi gerekir; örneklem tek bağımsız ajan + 10 elle kontroldür, dil uzmanı değildir.** Sözlük/örnek dosyaları UMIT scratchpad'inde (repoya girmedi).
