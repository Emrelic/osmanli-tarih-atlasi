# UMIT raporu — 08.12.2026 (2. rapor) — oturum atlas-77

## Yapılan (dal + commit)
- İlk ölçüm (1. rapor, 25255c957): itilecek yarım iş yoktu.
- Jeton: adımlar Emre'ye yazıldı (~/.atlas_gh_token var, son yazım 14.10). Emre'nin 'tamam'ı bekleniyor; sonra sınanacak.
- Çeviri açığı PLANI (aşağıda). Çeviriye başlanmadı.

## Yarım (neden, nerede)
- R5 ilk dalga sürüyor: 3 Sonnet ajanı (İznik+Latin, Trabzon, Epir+Selânik); worktree roma-R5-1208, henüz commit yok.

## Çeviri açığı PLANI (ölçüm: UMIT, origin/main 309cdd35b, `py arac/ceviri.py durum`)
Tam bir dil = 9610 metin (arayüz 2099 + devlet 2315 + olay 5196).
- 21 dil (en…bg): eksik 0, bayat 0.
- sq, bs, hy, ka, ku: dil başına 545 (arayüz 148 eksik + devlet 82 bayat + olay 310 bayat + 5 eksik); toplam 2725. claude/ceviri-{sq-bs,hy-ka,ku}-1208 dalları kapıda bekliyor.
- ko, uk, vi: main'de dosya yok; claude/ceviri-{ko,uk,vi}-1207 dalları kapıda bekliyor.
- jv, ps: main'de dosya yok, claude/ceviri-* dalı da yok: 2 x 9610 = 19220 metin.
Sıra önerisi: (1) KASA 6 dalı indirir; (2) `ceviri.py durum` yeniden ölçülür (dalların açığı kapatıp kapatmadığı ÖLÇÜLMEDİ); (3) kalan sq/bs/hy/ka/ku/ko/uk/vi artığı; (4) jv, ps en son ve Emre kararıyla.
Maliyet (TAHMİN, token ölçülmedi): tam bir dilin dosyaları en ölçüsünde 2,7 MB; dil başına kabaca 2 milyon token (girdi+çıktı). jv+ps ~4 milyon. 545'lik artık dil başına ~0,15 milyon.

## Yapılacak
- R5 dalgasını doğrula, commit + push (roma-R5-1208); ikinci dalga: Mora, Atina, Ahaya.
- Jeton sınaması.

## Emre'den beklenen
- GitHub jetonu (ekranda adımlar).
- Worktree silme onayı (UMIT ekranında sorulacak; yedek şartı GENEL'de).
- /rename UMIT 8 ARALIK, /remote-control.

## Ölçülemeyen
- Haftalık kullanım payı. Kapıdaki çeviri dallarının indikten sonraki açığı.
