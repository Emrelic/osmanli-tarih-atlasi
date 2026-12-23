# YENİ DİLLER 23 ARALIK 2026 — TASARIM (ro, hu, sr, uz, he)

Emre emri 23.12.2026. Sıra: Romence → Macarca → Sırpça → Özbekçe → İbranice.

## 1. Dil ekleme yolu (ölçüldü)
Yeni dilde kod değişikliği küçük:
- `arac/ceviri.py` `DILLER` listesine `("ro","Română"), ("hu","Magyar"), ("sr","Српски"), ("uz","Oʻzbekcha"), ("he","עברית")` (etiket = dilin kendi adı). `BEKLENEN_CEVIRI_*` tavanı yazılmaz (listede olmayan = 0); dil bitene kadar `YAYINDA_DEGIL` kümesine konur (seçicide görünmez, tavan aşmaz) — **Emre onayı + KASA kapısı sonrası kümeden çıkar.**
- `data/ceviri_dizin.js`: `py arac/ceviri.py` dizin yazımı (`dizin_yaz`) üretir; seçici dizinden beslenir. `index.html` her dil dosyası için `<script>` satırı taşımıyor (ceviri.js dinamik yükler) — doğrulanacak.
- `index.html` JSON-LD `inLanguage` listesine 5 kod eklenir.
- RTL: `js/ceviri.js` `RTL` haritasında `he` zaten var; CSS `.ceviri-rtl` genel. İbranice için ek yazı tipi gerekmiyor (sistem yazı tipleri); ekranda 1 görsel sınama gerekir.
- Yazı sistemleri: **sr = KİRİL** (resmî; `bs` zaten Latin Boşnakça/Hırvatça/Sırpça tek çeviri), **uz = LATİN** (resmî, 1995/2021 alfabesi, oʻ/gʻ tırnaksız-modifier ʻ ile), ro/hu = Latin (ro: ș ț ă â î ŞEDİLLİ DEĞİL virgüllü; hu: ő ű), he = İbranice harfler, noktalamasız (nikud yok), RTL.
- Çeviri girdisi: `arac/ceviri_cikar.js` yeni hâli (`origin/ceviri-dogruluk-mac-1223` @5819f7292: arayüz 2265 kayıt) — o dal main'e girmeden bu dalda çıkarıcı o dalın hâliyle alınmalı (merge/cherry-pick; aksi hâlde arayüz 2193 kalır).

## 2. Kayıt sayısı (dil başına)
arayüz ~2193→2265 · devlet 2319 · olay 5415 ≈ **~10,0 bin** kayıt (görev metnindeki 15,8 bin yetimleri/ek kartları sayıyor olabilir; `ceviri.py kuyruk` ile kesinleşir). 5 dil ≈ 50 bin kayıt.

## 3. Kalite planı
1. Sonnet alt ajan (dil başına en çok 3 eşzamanlı), parça ~120 kayıt, `denetim/CEVIRI-1103/CEVIRMEN.md` talimatı + dil ölçüleri (yazı sistemi, özel ad kuralları).
2. `py arac/ceviri_dogruluk.py tara` (modelsiz): `#` yer tutucu sayısı/sırası, `MÖ # Ay #` kalıbı, yazı sistemi (sr'de Latin harf, uz'da Kiril, he'de Latin gövde = hata), boş/Türkçe kalan kayıt.
3. Opus %5 örneklem: özel ad, tarih, yer tutucu, yazı sistemi; hata oranı > %2 ise parça yeniden.
4. `ceviri.py denetim` çıkış 0; yeni dosyalar yalnız `data/ceviri_<dil>_*.js` + dizin.

## 4. Sınır ve sıra kuralları
- Haftalık kullanım ≥%60 iken model çevirisi yok. Sıfırlanma 24.12 00:00 TR (23.12 21:00 UTC).
- Yalnız ro ile başla; ilk 3000 kayıttan sonra kullanım ölç; günlük pay (%25, Perşembe) aşılıyorsa dur, MACAIR'e yaz. ≥%96'da dur.
- Her dil bitince commit + `claude/yeni-diller-1223-251a2d` dalına push; main'e push YOK.
