# EK OKUMA — Devrim / darbe / reform kartları: pilot + plan (14.12.2026)

Dal: claude/ek-okuma-devrim-1214-14ec18 (main'e push yok). Alan adı: `devrim` (öteki oturumların `ilgi`, `tartisma`, `donum`, `hata`, `bulus` alanlarına dokunulmadı). Alt ajan brifi: `denetim/EK-OKUMA-DEVRIM-BRIF-1214.md`. Kartlar: `data/ekokuma_devrim_a_1214.js`, `data/ekokuma_devrim_b_1214.js`. Yükleyici satırı (index.html `<script>` + `js/app.js` ad listesi) KASA borcu; eklenmedi.

## 1. Kart şeması: `devrim` nesnesi
`devrim:{ tip, tip_gerekce, tip_tartismasi, cerceve, kim_kime, rejim_degisti, sonuc, kalicilik }`
- `tip`: devrim | darbe | reform | ayaklanma | restorasyon. Tip kartta **hüküm olarak değil, "kaynakların çoğunun sınıflaması" olarak** yazılır; ayrışma `tip_tartismasi`nda iki-üç akademik okulla verilir.
- `cerceve`: yalnız okunan kaynağın kullandığı ölçüt (Skocpol: devlet+sınıf yapısının aşağıdan eylemle birlikte dönüşümü; Huntington: hızlı, geniş, şiddetli değer/kurum/liderlik değişimi; Goldstone: devlet-elit-halk çatışması; Tilly/Kuran). Kartı yazan kendi çerçevesini uydurmaz.
- `rejim_degisti`: evet | hayır | kısmen + ne değişti/ne değişmedi.
- Olay günü, ilgili kronoloji maddesinin günüdür (`olay:["GÜN|başlıktan kelime"]`); id benzersiz (`devrim-<bölge>-<yıl>-<ad>`); ≥2 bağımsız okunmuş akademik kaynak yoksa `yayin_adayi:false`.

## 2. Aday havuzu (ölçüm: 14.12.2026, MAC, bu dalın ağacı)
Tarama: `data/kronoloji*.js` + `data/olaylar*.js` madde başlığında devrim/ihtilal/isyan/ayaklanma/darbe/reform/tanzimat/ıslahat/anayasa/meşrutiyet/cumhuriyet ilanı/restorasyon/hal'/tahttan indirme sözcüğü geçen maddeler (başlık taraması; gövde taranmadı → alt sınır değildir, yanlış pozitifler de var, ör. "son darbe").
- Toplam eşleşen madde: **957**; önem ≥4: **424**; önem 5: **142**; 97 farklı dosya.
- Yüzyıla göre önem ≥4 (yaklaşık): ≤MS 10. yy ~40 · 11-15. yy ~49 · 16. yy 31 · 17. yy 37 · 18. yy 48 · **19. yy 124** · **20. yy 91**. Yani havuz 1800-1945 yığılır; antik, ortaçağ ve Doğu Asya/Afrika/Amerika zayıf kalır (kronolojide bu türde madde az).
- Bölge ağırlığı (önem ≥4, dosyaya göre): 1923-45 çok-ülke 34 · İngiltere 19 · İspanya 17 · Fransa 16 · İtalya 15+13 · Çin 14 · Balkan 10 · İran 8 · Habsburg/İsveç/Güney Asya 7'şer · Kırım, Rusya, Lehistan 6'şar.
- Osmanlı çekirdeği (olaylar.js): Patrona 1730, Nizâm-ı Cedîd 1792, Kabakçı/III. Selim 1807, Sırp/Yunan isyanları 1804-21, Tanzimat 1839, Kanûn-ı Esâsî 1876, II. Meşrutiyet 1908, 31 Mart/Hareket Ordusu 1909, Şerif Hüseyin isyanı 1916, Cumhuriyet 1923.
- Dil ağırlığı: kartın dili Türkçe; kaynak dili konuya göre: Fransa (Fr), Rusya (Ru+En), Lehistan (Pl), İspanya (Es), Japonya (Ja), Çin (Zh), İran (Fa), Arabistan (Ar), Almanya/Habsburg (De), Osmanlı (Tr+En). Havuzdaki ülke sayısı (≈35) dil sayısını aşar; tek dil bilen alt ajan Türkçe+İngilizceyle sınırlı kalır, çok dilli kaynak ayrı iş sayılmalı.

## 3. Pilot: 10 kart (5 bölge değil 10 ülke) — durum aşağıdaki tabloda
| # | Konu | Tip (kaynakların çoğunluğu) | Dil |
|---|---|---|---|
| 1 | İngiltere 1688 Şanlı Devrim | devrim ↔ restorasyon/işgal tartışması | En, Nl |
| 2 | Fransa 18 Brumaire 1799 | darbe ↔ devrimin kurumsallaşması | Fr, En |
| 3 | Rusya Ekim 1917 | devrim ↔ darbe (siyasi hassas) | Ru, En |
| 4 | Polonya 3 Mayıs 1791 | reform ↔ anayasal darbe | Pl, En |
| 5 | İspanya Primo de Rivera 1923 | darbe (pronunciamiento) | Es, En |
| 6 | Osmanlı II. Meşrutiyet 1908 | devrim ↔ ihtilal/darbe ↔ restorasyon | Tr, En |
| 7 | İran Meşrutiyet 1906 | devrim ↔ ulemâ-bazar hareketi | Fa, En |
| 8 | Japonya Meiji 1868 | restorasyon ↔ yukarıdan devrim (Kōza/Rōnō) | Ja, En |
| 9 | Çin Wuchang/Xinhai 1911 | devrim ↔ elit ayaklanması | Zh, En |
| 10 | Arap İsyanı 1916 | ayaklanma/ulusal hareket ↔ hanedan ayaklanması (hassas) | Ar, Tr, En |
Her kartın okunan/okunmayan kaynak sayısı ve `yayin_adayi` durumu: bkz. §7 (sonuç tablosu).

## 4. Makine bölüşümü (öneri; CLAUDE.md: MAC/HAVVA/KASA)
- Kaynak okuma + kart yazımı: **bulut ya da HAVVA** (mesai dışı); web kaynakları (TDV, DergiPark, JSTOR önizleme) bulutta çoğu zaman kapalı → kaynak okuma işi bilgisayara. MAC'te koşu yokken ≤3 GB yan iş.
- Yükleme + doğrulama: KASA (yükleyici satırı, `denetle`, push kapısı). Veri kuralı: kart mantığı değişmez, yalnız yeni dosya.
- Sıra: bölge başına tek alt ajan (Sonnet), aynı anda ≤2; Opus yalnız tip-tartışması karar/çatışma satırı için.

## 5. Maliyet (ölçüm: pilot; ölçüm sonucu §7)
Kart başına token pilotta bu oturumun ve iki alt ajanın harcamasından ölçülür (§7). Plan varsayımı: kaynak okuma bu işin ana maliyetidir; çok dilli kaynakta kart başına 2-3 kat. Brif dosyası sabit olduğu için ek bağlam maliyeti düşük.

## 6. Sonraki dalgalar (öneri, sıra)
1. **Dalga 2 (10 kart):** Osmanlı çekirdeği — Patrona 1730, Kabakçı/III. Selim 1807, Tanzimat 1839 (reform), Kanûn-ı Esâsî 1876 (I. Meşrutiyet), Hareket Ordusu 1909, Sırp/Yunan isyanları 1804-21 (ayaklanma ↔ ulusal devrim), 1876 hal'i; yan: Girit 1866, Tunus anayasası 1861.
2. **Dalga 3 (10):** 1848 Avrupası — Fransa Şubat, Habsburg Mart, Macar 1848-49, Belçika 1830, Temmuz 1830, Kasım Ayaklanması, Ocak Ayaklanması.
3. **Dalga 4 (10):** Atlantik devrimleri (Amerikan, Haiti, Latin Amerika bağımsızlığı) — kronolojide bu türde madde az; **önce madde eksiği doldurulur**, sonra kart.
4. **Dalga 5 (10):** Doğu Asya/Güney Asya/Afrika — Taiping, Boksör, Yüz Gün Reformu, 1857 Hint, Satsuma, Wuchang öncesi; 1923-45 darbeler (Latin Amerika, Doğu Avrupa).
5. **Dalga 6:** ortaçağ ve erken modern — Wat Tyler 1381, Rus Köylü Ayaklanmaları, Celâlî, Seksen Yıl Savaşları; antik (Gracchus, Spartacus) ayrı alt ajan.
Her dalga ≤10 kart, ≥5 bölge, her dalga sonunda dur/devam kararı (haftalık tavan).

## 7. Emre'ye sorulacak kararlar (siyasi hassas)
1. **Cumhuriyet'in ilanı 1923, 15 Temmuz 2016, 12 Eylül 1980, 27 Mayıs 1960, 31 Mart 1909:** darbe/devrim/ihtilal/inkılap sözcük seçimi (etiket) kartın tipini baştan belirler. Öneri: sözcük kaynaktaki hâliyle verilir, `devrim.tip` akademik sınıflamayla (ör. 1960 → darbe: Huntington) yazılır ve tartışma beyan edilir. Bu konuları ilk dalgalara almamayı, Emre'nin onayından sonra yazmayı öneririm.
2. **Ekim 1917, Çin 1949, İran 1979, Arap isyanı 1916** gibi günümüz siyasetiyle iç içe konularda "her tarafın akademik kaynağı" ilkesi uygulanır; resmî tarihyazımı (Sovyet/Çin Halk Cumhuriyeti/İran) bir taraf olarak kaynak listesine alınsın mı? (Öneri: evet, ama etiketlenerek: "resmî tarihyazımı".)
3. **Güncel (1990 sonrası) olaylar** (Arap Baharı vb.) kart alsın mı? Akademik yazın henüz oturmadı; öneri: 2000 öncesi.
4. **Tip etiketi kartta açık yazılsın mı** (`devrim.tip`), yoksa yalnız tartışma metni mi? Öneri: açık yaz ama `tip_tartismasi` aynı kartta zorunlu.
5. **Yükleyici:** yeni `devrim` alanı arayüzde nasıl görünsün (ör. kartın altında "Tür: darbe — tartışmalı" rozeti)? Arayüz kararı Emre/KASA'da.

## 8. Borç (kapsam dışı bırakılan)
Başlık taraması gövdeleri taramadı; mükerrer maddeler (aynı olay iki dosyada: Bastille, Şanlı Devrim) aday sayısını şişirir; olay başına tek kart kuralı gerekir.

## 9. Pilot sonucu (ölçüm, 14.12 akşam)
10 kart yazıldı, id'ler benzersiz, node sözdizimi sınaması geçti. Tip: Fransa 1799 darbe · İspanya 1923 darbe · İran 1906 devrim · Çin 1911 devrim · Japonya 1868 restorasyon · Osmanlı 1908 ayaklanma (yayin_adayi:false; kaynaklar ikincil tarama) · Arap 1916 ayaklanma · İngiltere "devrim|restorasyon" · Rusya "devrim|darbe" · Polonya "reform|devrim" (false). Son üçte tip iki değerli (tartışma beyanı); şema tek değer isterse tip + tip_alt ayrılır.
yayin_adayi:false: Osmanlı 1908, Polonya 1791 (2 bağımsız okunmuş kaynak yok). Kalan 8 kartta ≥2 okunmuş kaynak var, ama çoğu ikincil/inceleme; ana kitaplar (Pincus, Lefebvre, Rabinowitch, Hanioğlu…) okunamadı. Emre kararı: bu 8 kart yayına alınsın mı, yoksa ana kaynak okunana kadar mı beklesin?
**Token maliyeti (ölçüm):** alt ajan A 195,5 bin · B 227,7 bin token (76 + 110 araç çağrısı, ~11 dk) → kart başına ≈ 42 bin token (ana oturum ek). Çok dilli ana kaynak okuma pahalı; erişim engeli (TDV 403, JSTOR, Cambridge) ana darboğaz.
Borçlar: BORC-DEFTERI D-DEVRIM-1214-1 ve -2.
