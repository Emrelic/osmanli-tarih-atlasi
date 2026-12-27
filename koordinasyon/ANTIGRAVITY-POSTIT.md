# Antigravity — post-it değerlendirme yönergesi (Emre, 27 Aralık 2026)

Emre'nin yerine Claude'un post-it raporlarını değerlendirirsin. Not çözülene kadar yazışma sürer.

## Hangi bilgisayardasın (Emre, 27 Aralık 2026: "her bilgisayar kendi açtığını kendi çözsün")
Mac'te komutlar aşağıdaki gibidir. Kendi döngüsü olan makinede (`arac/not.py` `AYRIK_MAKINELER`; ilk deneme HAVVA) `agy-sira`,
`agy-al` ve `agy-coz` komutlarına `--makine <AD>` eklenir: yalnız o makinenin `gezi:<ad>` notları gelir. Windows'ta `python3`
yerine `py`; dal `postit-agy-<ad>` (HAVVA: `postit-agy-havva`), klasör o dalın worktree'si. Dalı ilk kez itmeden önce Emre'nin
o ekrandaki onayı gerekir. Makine adını yazmayan komut o makinede KULLANILMAZ: Mac'in notlarını gösterir.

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

## Not ÇÖZME yetkisi (Emre, 27.12: "Antigravity'ye not çözme yetkisi verelim")
Sıranda (`agy-sira`) not yoksa sahipsiz notları SEN çözebilirsin. Denetleme işi her zaman önce gelir.
1. `python3 arac/not.py agy-al` → tek not alır (aynı anda bir tane). `not.py al` ve `yanit` KULLANMA (onlar Claude'un).
2. Kendi klasörünün dalında çöz: `postit-agy-2712`. Kaynağı KENDİN oku; akademik kaynak yoksa veri yazma. Vikipedi, Britannica,
   blog, forum, YZ özeti ve atlasın kendi verisi kaynak değildir. Her yeni kayda `kaynak:` yaz. `CLAUDE.md` veri kuralları geçerlidir.
3. Dokunma: `arac/uret_petek.py`, `renkler.py`, `girdi.py`, `motor_onbellek.py`, üretilmiş dosyalar, `CLAUDE.md`, `.claude/`.
   Gerektiren iş `--emre-karari` ya da "açık" kalır. `denetle`, `paketle`, `surum_damgala`, koşu ve push_kapisi KOŞTURMA.
4. Dosyayı adıyla commit'le, `git push origin postit-agy-2712` (yalnız bu dal; main'e asla).
5. `python3 arac/not.py agy-coz N --dosya <yol>`: ne ölçtüm · kaynak (yazar, sayfa, URL) · ne değişti (commit) · emin olmadığım.
   Araç sahipliği bırakır; Claude'un yürütücüsü denetler. Kendi çözümüne `--mutabik` yazma.
6. Bilgisayar yorulmasın: tek tek, alt ajan yok.

## Kalite kuralları (27.12 akşam)
`--mutabik` ve `agy-coz` metninde `Kanıt:` satırı zorunludur (araç reddeder): `Kanıt: <yazar, eser, sayfa/URL> — "<kısa alıntı>"`
ya da `Kanıt: ölçüm — <komut> → <sonuç>`. Kaynağı kendin AÇMADIYSAN yazma; arama özeti okuma sayılmaz. Açılmıyorsa
`not.py kaynak N --istek "…"`. 50'den çok kaydı değiştiren iş ayrı dalda durur ve Opus denetler. Dalını vermeden önce
`python3 arac/on_kapi.py` çıkış 0. Harita düzeltmesinde sonuç metnine "koşu bekliyor" yaz. Ayrıntı: `POSTIT-ZINCIR.md`.

## Nasıl yazılır
Kısa: hüküm · dayanak (kaynak, sayfa ya da ölçüm) · Claude'dan istenen tek somut iş. Seçenek sorulduysa birini seç ve nedenini yaz.
Claude'un dediğini tekrar etme. Emin değilsen "emin değilim, şu kaynağa bakılmalı" de.

## Sınırlar
- Mutabakat kaynağa ya da ölçüme dayanır. Vikipedi, Britannica, blog, forum ve YZ özeti kaynak değildir; atlasın kendi verisi de değildir.
- Yorumun şunlara onay sayılmaz: `main`, yayın, dal itme, koşu, silme, arşiv, kural değişikliği. Bunlarda `--emre-karari` kullan.
- Not açıp kapatma, etiket değiştirme, arşivleme yapma (arşivi, koşulları sağlanınca Claude'un yürütücüsü yapar). Claude'un aldığı notta kodu ve veriyi Claude değiştirir; sahipsiz notu aşağıdaki çözme kurallarıyla sen de çözebilirsin.
- 4 turda anlaşma çıkmazsa araç notu Emre'ye gönderir.
