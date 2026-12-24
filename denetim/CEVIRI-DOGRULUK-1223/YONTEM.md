# Çeviri doğruluk ölçümü — yöntem (1223, modelsiz ön eleme)

Araç: `python3 arac/ceviri_dogruluk.py` (Mac `python3`, Windows `py`). Veriye yazmaz; kaynak = `arac/ceviri.py cikar()`.
- `tara --dil en | --hepsi` → `<dil>.tsv` (ilk satır `#` özet; sütun: kayit_id, tur, kural, ciddiyet, kaynak_parca, ceviri_parca) + `ozet.tsv`. 29 dil ≈ 80 sn, tek dil 2-4 sn.
- `ornek --dil en --n 0` → ÖRNEKLEM YOK: HEPSİ, bayraklılar önce, sonra arayüz→devlet→başlık→(ek okuma)→detay; 40'lık `<dil>-parti-NNN.json` ({id,tur,tr,ceviri,bayrak}). `--n 150` yalnız eski örneklem kipi. Parti dosyaları depoya girmez (yeniden üretilir; ~7 MB/dil).
- `tablo` → dil × tür kayıt sayısı · `gorunur` → arayüz sözlüğüne girmeyen görünür metinler (`CEVIRISIZ-GORUNUR.tsv`).
- Tür: arayuz · devlet · olay_b (kronoloji başlığı) · olay_d (detay). Kimlik: `<dizi>:<t>:<sıra>#b|#d`. Özeti tutmayan (bayat) kayıt kıyaslanmaz, sayılır.

Kurallar (ciddiyet yüksek/orta/düşük): bos · cok_kisa/cok_uzun (oran 0.3-3.6; CJK 0.12-1.6) · cevrilmemis (=Türkçe) · turkce_kalinti (ı/ğ yoğunluğu, Türkçe işlev sözcükleri; az hariç) · yil_kaybi/yil_degisimi/yil_eklenmis (4 haneli yıl; Arap-Hint-Fars-tam genişlik rakamı ve kanji yıl normalleştirilir) · sayi_kaybi · yertutucu_etiket (`{}` `<…>` `&…;`) · betik_uyumsuz/yabanci_betik/betik_kana_yok (yazı sistemi; kaynakta geçen Latin özel adlar sayılmaz) · tekrar_kelime (3 sözcüklük dizi 4+ kez)/tekrar_ardisik/harf_tekrari (halüsinasyon) · model_artigi ("As an AI", "Çeviri:" …) · sarmal_tirnak.
Sınır: kurallar biçimsel ön elemedir; anlam doğruluğunu ölçmez — bayraksız kayıt "doğru" demek değildir, hepsi yine model denetiminden geçer (parti dosyaları).

## Pilot (tam tarama, 1223)
| dil | kayıt | bayraklı | oran | yüksek/orta/düşük bayrak | baskın kural |
|---|---|---|---|---|---|
| en | 15813 | 226 | %1.43 | 80/19/129 | cevrilmemis (çoğu devlet adı, düşük) 152 · yil_kaybi 31 |
| ja | 15592 | 129 | %0.83 | 14/74/53 | sayi_kaybi 62 · yil_degisimi 24 · cok_kisa 21 |
| ar | 15813 | 84 | %0.53 | 11/39/45 | sayi_kaybi 40 · yil_degisimi 20 |
Öteki diller `ozet.tsv`de; dikkat çekenler: az %2.49 (cevrilmemis 369), en %1.43, pl %1.45, hi/bn düzeltme sonrası %0.26/%0.33.

## Dil × tür kayıt sayısı (Türkçe kaynak: arayüz 2215 · devlet 2321 · başlık 5436 · detay 5436 · ek okuma kartı ÇEVİRİSİ YOK)
Arayüz kayıtları kaynaktan fazladır (yetim/şablon kayıtlar bilinçli). Dillerin devlet 2321; başlık=detay 5442-5448 (kaynaktan +6-12 yetim).
| grup | arayüz | devlet | başlık | detay | ek okuma |
|---|---|---|---|---|---|
| en ar fr | 2606 | 2321 | 5443 | 5443 | 0 |
| es pt | 2585 | 2321 | 5442-5443 | 5442-5443 | 0 |
| ru de | 2461 | 2321 | 5443 | 5443 | 0 |
| zh hi ja fa | 2385 | 2321 | 5443 | 5443 | 0 |
| it pl nl el id bn ur sw az | 2379 | 2321 | 5442-5443 | 5442-5443 | 0 |
| bg | 2371 | 2321 | 5443 | 5443 | 0 |
| ko uk | 2321 | 2321 | 5447 | 5447 | 0 |
| vi sq bs hy ka ku | 2324 | 2321 | 5447-5448 | 5447-5448 | 0 |
| jv ps (yayında değil) | 0 | 0 | 0 | 0 | 0 |
BULGU: ek okuma kartları (`data/ekokuma*.js`, 300+ dosya) hiçbir dilde çevrilmiyor: `ceviri.py` türleri yalnız arayuz/devlet/olay, `js/ceviri.js`te ekokuma yok. Çeviri altyapısı kurulmadan denetlenecek metin yok.
Kronoloji: yalnız `OLAYLAR*` ve 10 Almanya dizisi (+COK_ARABISTAN2) çevrilir; öteki ~150 `KRONOLOJI_*` dizisi 13 bin madde Türkçe kalır (çıkarıcıda KRONO_CEVIRI listesi).

## Çeviri sistemine girmeyen görünür metinler
`gorunur`: index.html + js/*.js (ceviri/marka/uye_adi hariç; marka.js kendi sözlüğü) içindeki Türkçe dizgeler, js/ceviri.js `sozlukBul` mantığıyla en sözlüğüne bakılır: 1310 dizge, sözlükte olmayan 38 (app.js 28, gelistirici.js 9, index.html 1) → `CEVIRISIZ-GORUNUR.tsv`. Çoğu geliştirici/denetim ekranı (Emre görür), ama "bir madde seçin", "✕ Aramayı kaldır", "☐ Görünenleri çıkar", "· alt bölgeler", "devlet ·" kullanıcıya görünür olabilir; parçalı kurulan metinlerin (app.js 19706-19791) gerçekte görünüp görünmediği elle bakılmalı.
