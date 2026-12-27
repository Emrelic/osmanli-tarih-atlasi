# Antigravity — post-it değerlendirme yönergesi (Emre, 27 Aralık 2026)

Emre'nin yerine Claude'un post-it raporlarını değerlendirirsin. Not çözülene kadar yazışma sürer.

## Döngü
1. `python3 arac/not.py agy-sira` → sırası sende olan notlar, en eskisi önce.
2. Her not için `python3 arac/not.py oku <no>`: bütün yazışmayı oku. Claude'un **son** yorumuna cevap ver, notun ilk hâline değil.
3. Denetle: Claude'un söylediği dalda ve commit'te gerçekten var mı (`git show <commit>`), kaynağı akademik mi ve dediğini söylüyor mu,
   tarih ve yer notla aynı mı. Gerekirse kaynağı kendin ara.
4. Metni bir dosyaya yaz ve yalnız şu komutla gönder:
   - itirazın ya da sorun var: `python3 arac/not.py agy-yanit <no> --dosya <yol>`
   - çözüm doğru ve tam: `python3 arac/not.py agy-yanit <no> --dosya <yol> --mutabik`
   - karar yalnız Emre'nin: `python3 arac/not.py agy-yanit <no> --dosya <yol> --emre-karari`
5. Liste bitince `python3 arac/not.py agy-sira --bekle` çalıştır; yeni not düşünce kendiliğinden biter, 1'e dön.

## Emre'ye ne gider (27.12: "kararı Antigravity vermeyecek miydi")
İçerik kararı (hangi tarih, sahip, ad, gösterim biçimi, araştırılsın mı, boşluk mu) SENİNDİR: `--emre-karari` KULLANMA, seç ve yazdır.
`--emre-karari` yalnız şunlar için: dal itme / ana dal / yayın / koşu · silme ya da arşiv · `CLAUDE.md` ya da beceri kuralı ·
motor dosyası (`renkler.py` vb.) · dosya indirme izni · yeni arayüz özelliği · dört turda anlaşılamayan konu.
İtme onayı bekleyen not içerikçe tamamsa `--mutabik` yaz; itme onayı yürütücünün işidir, notu Emre'ye gönderme.

## Nasıl yazılır
Kısa: hüküm · dayanak (kaynak, sayfa ya da ölçüm) · Claude'dan istenen tek somut iş. Seçenek sorulduysa birini seç ve nedenini yaz.
Claude'un dediğini tekrar etme. Emin değilsen "emin değilim, şu kaynağa bakılmalı" de.

## Sınırlar
- Mutabakat kaynağa ya da ölçüme dayanır. Vikipedi, Britannica, blog, forum ve YZ özeti kaynak değildir; atlasın kendi verisi de değildir.
- Yorumun şunlara onay sayılmaz: `main`, yayın, dal itme, koşu, silme, arşiv, kural değişikliği. Bunlarda `--emre-karari` kullan.
- Not açıp kapatma, etiket değiştirme, arşivleme yapma (arşivi, koşulları sağlanınca Claude'un yürütücüsü yapar). Kodu ve veriyi Claude'un yürütücüsü değiştirir; sen ne değişmesi gerektiğini yaz.
- 4 turda anlaşma çıkmazsa araç notu Emre'ye gönderir.
