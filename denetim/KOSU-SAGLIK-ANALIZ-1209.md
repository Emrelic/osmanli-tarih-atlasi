# Koşu sağlığı analizi — 9 Aralık 2026 (kosu-saglik oturumu, Sonnet 5.5; Opus/Fable ile gözden geçirilmeli)

Dal: `kosu-saglik-1209` (taban 5333161a2 = koşu ağacının gerçekte çalıştırdığı kod; `origin/main`deki dolgu.py eski).

## 1. Ölçüm
- Dolgu çıkış 6: 31 çakışma, hepsi AYNI çift: `afgan-durrani paylasim × kacar bosluk`, 255,3 km², kesit 3121–3160
  arası (1806-07 … 1812-08), Horasan/Herat çevresi (60,7°D 33,4°K). Önceki koşuda 6 çakışma Tikal×Yaxchilan (başka vaka).
- `denetle.py` (koşu ağacında): ihlal yok; yalnız Değişmez 8 ölçülemedi (çıkış 2, beklenen: gövde/site uyuşmuyor).
- Kaynak: işçi günlükleri `_dolgu_anlik/_isit/1208-214630-91205/isci_{1,3}_y31.out` (nihai dolgu.out'ta yok:
  son geçiş 4720 kesidi diskten okudu).

## 2. Kök neden (KOD hatası, veri değil) — kanıtlı
`arac/dolgu.py` `_devlet_hesap` yüz döngüsü: `ic, dis = _poli(G.intersection(c)), _poli(G.difference(c))`.
G = Dürrânî'nin talebi (31 parçalı MultiPolygon, 4,3e-17 derece²'lik kıymık parçalı). GEOS 3.13.1 / shapely 2.1.2,
`G ∩ c` (c = Kaçar talebi) için G'nin TAMAMEN DIŞINDA 0,3046 derece²'lik alan döndürdü (ic − G = ic; ic∩F = c∩F).
Kanıt (G_c.pkl'den, `tani/g_test.py`): `G∩F = 0` iken `ic∩F = 0,1722`; `G.area − ic.area − dis.area = −0,3046`;
`grid_size` ile ve parça parça kesişim = 0 (doğru sonuç). Sonuç: Dürrânî o toprağı "paylaşım" yazdı (Kaçar'la hücre
bölmesi), Kaçar ise kendi özeli olarak "boşluk" yazdı ⇒ çakışma. Aynı sınıf kusur 5333161a2'de yalnız
`_paylas_hucre` kolunda onarılmıştı (Tikal×Yaxchilan); yüz döngüsü açık kalmıştı.
Ek gözlem: koşunun ortak ham çıktısı değişmezdi ama bu hayalet çakışma vermeyen kesitlerde de olabilir (sessiz).
Bu hâlâ ÖLÇÜLMEDİ (bkz. 6).

## 3. Düzeltme (dal kosu-saglik-1209)
- `_yuz_kes(G, c)`: ic + dis = G sınaması (bedelsiz); tutuyorsa sonuç AYNEN, tutmuyorsa yüz parça parça kesilir ve
  yeniden sınanır; onarım `hayalet_*` sayaçlarına girer. Sağlam yüzlerde çıktı bit bit aynı.
- `DOLGU_TUZ_SABIT=<özet>` (varsayılan KAPALI): `_DEVLET_ADLAR` özetini eski değere sabitler; önbellek geçerli kalır.
  Değer: `699e9188b6c710f89254f60cc0e280dfbe23b6379616672bfa90a66fda3a2f1a` (5333161a2'nin hesaplanan özeti).
- Sınav (kesit 3127, 1808-01-01, önbellek kopyası, 255 sn): düzeltmeden önce 1 çakışma 255,3 km²; sonra `[DOLGU ÇAKIŞMA]`
  satırı YOK. Tuz sabitliyken önbellek isabeti çalışıyor (3126 hızlı).

## 4. Performans bulgusu (asıl bedel)
- Dolgu 8-9 Aralık: iki aşamada toplam ≈110 işçi-saat (37,4 + 73,0), duvar saati ≈20 sa. 20'lik dilimler 1600–1900'lerde
  1–1,7 sa. Takas 10,3 GB'ı geçti (8 Aralık 21:03), koşu kesildi.
- ÖLÇÜLEN SEBEP: 5333161a2 `_paylas_hucre`'yi değiştirdi ⇒ `_DEVLET_ADLAR` özeti ⇒ önbellek tuzu ⇒ 3-4 Aralık koşusunun
  bütün dolgu önbelleği geçersiz oldu ⇒ 8 Aralık'ta TAM yeniden hesap. "Küçük düzeltme tam yeniden inşa demek" tuzağı;
  `DOLGU_TUZ_SABIT` bunun için.
- İşçi yenileme ölçütü: macOS'ta RSS sıkıştırılmış/takaslanmış belleği saymıyor; `DOLGU_ISCI_BELLEK_GB=0.01` ile her dilimde
  yenileme geçici çözüm (devam_dolgu.sh). Kalıcı çözüm (öneri, uygulanmadı): `psutil` `memory_full_info().uss` ya da
  macOS `footprint`; ÖLÇÜLMEDİ.
- Kesit başına yeniden hesap ≈250 sn (tek işçi, önbelleksiz).

## 5. Yeniden koşu (öneri; karar Emre'nin)
Tam koşu GEREKMEZ. Motor çıktısı (`_dolgu_anlik`) sağlam. Yalnız hayaletli 31 kesit yeniden hesaplanır:
`DOLGU_TUZ_SABIT=699e…2f1a DOLGU_CAKISMALI_YENIDEN=1`, `py arac/dolgu.py --anlik … --isci 5` + son geçiş.
Tahmin (ölçülmedi): 31 × 250 sn ≈ 2,2 işçi-saat; slice 157/158'de yoğun olduğu için `DOLGU_BLOK=4` ile 5 işçide ≈35–45 dk,
blok 20'de ≈70–80 dk; son geçiş ≈3 dk; RAM ≈1 GB/işçi. HAVVA'da aynı iş mesai dışı; Mac yeterli.

## 6. Açık / ölçülmedi
- Çakışma vermeyen kesitlerde sessiz yüz-hayaleti var mı? (ic+dis=G sınamasını TÜM kesitlerde koşturan bir denetim gerekir:
  önbelleksiz = ≈110 işçi-saat; ucuz yol: sınamayı yalnız yeniden hesapta saymak.) Borç.
- `origin/main`deki dolgu/uret_petek eski; iniş (claude/motor-4-kusur-1130 → main) Emre kararında.
- Antigravity ikinci denetimi: `denetim/KOSU-SAGLIK-ANTIGRAVITY-1209.md`; cevap gelince kıyas.
