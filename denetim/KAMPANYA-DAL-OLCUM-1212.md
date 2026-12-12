# Kampanya dalları ölçümü — 12 Aralık 2026

Ölçen: `kampanya-dal-olcum-1212` oturumu (MAC, modelsiz betik). Karşılaştırma tabanı: `origin/main` (ölçüm anında fetch edildi). **Hiçbir dal birleştirilmedi/silinmedi/itilmedi.** Almanya ve Rusya kapsam dışı (HAVVA ayıklıyor).

## Yöntem

- Dal seçimi: `roma|kirim|kafkasya|timurlular|hindistan|venedik|sahraalti|polonya|cin|japonya|kore|orta-asya|ortaasya|dogu-asya-*-12(08|09|10)*` + `kasa-venedik-1209`, `altinorda-kirim-envanter-1209`, `lab-roma-denetim-1208` = **130 dal**.
- Not: [A] merge-base'e göre eklenmiş demektir; aynı yol main'e başka commit'le (yeniden biçimlenmiş) inmiş olabilir — satırda main'de yol VAR/YOK ayrıca yazılı.
- Kayıt içeriği karşılaştırması anahtar tırnağı/boşluk/sondaki virgül farkına duyarsızdır (biçim farkı sayılmaz).
- Dosya listesi: `git diff --name-status --no-renames origin/main...<dal> -- data/` (A=main'de olmayan dosya, M=main'de var, dal değiştirmiş).
- Kayıt = `window.X = [ {...}, ... ]` dizisinin üst düzey öğesi (dize/yorum farkındalıklı ayrıştırma). Kayıt anahtarı sırayla: `kimlik` → `id` → `ad` (Türkçe-normalize: İ→i, I→ı→i, aksan atılır; + `t`) → `t`+`b` → içerik özeti. Kayıt sayısı = dalın **merge-base'e göre yeni/değişen** kayıt sayısı (M dosyada yalnız dalın dokunduğu kayıtlar).
- Main karşılığı (`origin/main` altındaki **bütün** `data/*.js`): **VAR** = bütün kayıtlar main'de (başka dosyada olsa da) birebir aynı içerikle; **YOK** = hiçbirinin anahtarı main'de yok; **KISMEN** = karışık ya da anahtar main'de var ama **içerik farklı** (dal başka alan eklemiş / main sonradan değişmiş). İçerik farkının yönü (hangisi daha doğru) ölçülmedi.
- `üretilmiş` dosyalar (devletler_harita, donemler, paket_*, bolgeler, *_parca*) kayıt ölçülmedi; öneri: at (koşu yeniden üretir).
- Öneri kuralı: VAR→**at** · YOK→**it** (dalı KASA push kapısından geçir) · KISMEN→**ayıkla** (kayıt kayıt bak; dal fark ekliyor, birebir birleştirme eski sürümü ezebilir). Öneri ön ölçümdür, içerik doğruluğu denetlenmedi.

## Özet

- 130 dal · 190 (dal×dosya) satırı. Dosya farkı olan satır: VAR 13 · KISMEN 61 · YOK 46; `data/` farkı olmayan dal: 69; kayıt farkı yok/üretilmiş/silinen: 1.
- Not: ardışık dallar (ör. kirim-K1…K2, roma-R5/R5-kaynak) çoğunlukla **aynı dosya sürümünü** taşır; benzersiz içerik için aşağıdaki ikinci tabloya (dosya@blob) bak.

## Tablo 1 — dal × dosya

| dal | dosya | kayıt | main'de karşılığı | öneri |
|---|---|---:|---|---|
| altinorda-kirim-envanter-1209 | (data/ farkı yok — main'de ya da veri değişmemiş) | - | - | - |
| cin-D1k-1209 | data/kisi_cin_ek.js [A] · main'de yol YOK | 1 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:1) | it |
| cin-D1l-1209 | data/kisi_cin_ek.js [A] · main'de yol YOK | 1 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:1) | it |
| dogu-asya-D1-1209 | (data/ farkı yok — main'de ya da veri değişmemiş) | - | - | - |
| dogu-asya-envanter-1209 | (data/ farkı yok — main'de ya da veri değişmemiş) | - | - | - |
| hindistan-H1a-1209 | (data/ farkı yok — main'de ya da veri değişmemiş) | - | - | - |
| hindistan-H1b-1209 | (data/ farkı yok — main'de ya da veri değişmemiş) | - | - | - |
| hindistan-H1c-1209 | data/devletler.js [M] · main'de yol VAR | 1 | KISMEN (aynı:0 · anahtar var/içerik farklı:1 · yok:0) | ayıkla |
| hindistan-H1d-1209 | data/devletler.js [M] · main'de yol VAR | 1 | KISMEN (aynı:0 · anahtar var/içerik farklı:1 · yok:0) | ayıkla |
| hindistan-H1d-1209 | data/kronoloji_hindistan.js [M] · main'de yol VAR | 5 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:5) | it |
| hindistan-H1e-1209 | data/devletler.js [M] · main'de yol VAR | 1 | KISMEN (aynı:0 · anahtar var/içerik farklı:1 · yok:0) | ayıkla |
| hindistan-H1e-1209 | data/kronoloji_hindistan.js [M] · main'de yol VAR | 13 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:13) | it |
| hindistan-H1f2-1209 | data/devletler.js [M] · main'de yol VAR | 1 | KISMEN (aynı:0 · anahtar var/içerik farklı:1 · yok:0) | ayıkla |
| hindistan-H1f2-1209 | data/kronoloji_hindistan.js [M] · main'de yol VAR | 13 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:13) | it |
| hindistan-H1g-1209 | data/devletler.js [M] · main'de yol VAR | 1 | KISMEN (aynı:0 · anahtar var/içerik farklı:1 · yok:0) | ayıkla |
| hindistan-H1g-1209 | data/kronoloji_hindistan.js [M] · main'de yol VAR | 5 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:5) | it |
| hindistan-H2-1209 | (data/ farkı yok — main'de ya da veri değişmemiş) | - | - | - |
| hindistan-H2b-1209 | (data/ farkı yok — main'de ya da veri değişmemiş) | - | - | - |
| hindistan-H2c-1209 | (data/ farkı yok — main'de ya da veri değişmemiş) | - | - | - |
| hindistan-H3-1209 | (data/ farkı yok — main'de ya da veri değişmemiş) | - | - | - |
| hindistan-H4-1209 | (data/ farkı yok — main'de ya da veri değişmemiş) | - | - | - |
| hindistan-H4b-1209 | data/ekokuma_hindistan_ek4.js [M] · main'de yol VAR | 1 | KISMEN (aynı:0 · anahtar var/içerik farklı:1 · yok:0) | ayıkla |
| hindistan-H5-1209 | (data/ farkı yok — main'de ya da veri değişmemiş) | - | - | - |
| hindistan-H5b-1209 | data/ekokuma_hindistan_ek5b.js [A] · main'de yol YOK | 5 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:5) | it |
| hindistan-yer-dogrula-1209 | data/devletler.js [M] · main'de yol VAR | 1 | KISMEN (aynı:0 · anahtar var/içerik farklı:1 · yok:0) | ayıkla |
| hindistan-yer-dogrula-1209 | data/kronoloji_hindistan.js [M] · main'de yol VAR | 10 | KISMEN (aynı:0 · anahtar var/içerik farklı:5 · yok:5) | ayıkla |
| japonya-D2k-1209 | data/kisi_japonya_ek.js [A] · main'de yol YOK | 3 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:3) | it |
| japonya-D2l-1209 | data/kisi_japonya_ek.js [A] · main'de yol YOK | 3 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:3) | it |
| kafkasya-G1a-1209 | data/kronoloji_gurcistan.js [M] · main'de yol VAR | 43 | KISMEN (aynı:0 · anahtar var/içerik farklı:43 · yok:0) | ayıkla |
| kafkasya-G1a-1209 | data/olaylar_ortacag_anadolu_kafkasya.js [M] · main'de yol VAR | 36 | KISMEN (aynı:0 · anahtar var/içerik farklı:36 · yok:0) | ayıkla |
| kafkasya-G1b-1209 | data/kronoloji_gurcistan.js [M] · main'de yol VAR | 43 | KISMEN (aynı:0 · anahtar var/içerik farklı:43 · yok:0) | ayıkla |
| kafkasya-G1b-1209 | data/kronoloji_kafkasya_ek.js [A] · main'de yol YOK | 3 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:3) | it |
| kafkasya-G1b-1209 | data/olaylar_ortacag_anadolu_kafkasya.js [M] · main'de yol VAR | 36 | KISMEN (aynı:0 · anahtar var/içerik farklı:36 · yok:0) | ayıkla |
| kafkasya-G1c-1209 | data/kronoloji_gurcistan.js [M] · main'de yol VAR | 43 | KISMEN (aynı:0 · anahtar var/içerik farklı:43 · yok:0) | ayıkla |
| kafkasya-G1c-1209 | data/kronoloji_kafkasya_ek.js [A] · main'de yol YOK | 3 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:3) | it |
| kafkasya-G1c-1209 | data/olaylar_ortacag_anadolu_kafkasya.js [M] · main'de yol VAR | 36 | KISMEN (aynı:0 · anahtar var/içerik farklı:36 · yok:0) | ayıkla |
| kafkasya-G2-1209 | (data/ farkı yok — main'de ya da veri değişmemiş) | - | - | - |
| kafkasya-G2b-1209 | (data/ farkı yok — main'de ya da veri değişmemiş) | - | - | - |
| kafkasya-G2c-1209 | (data/ farkı yok — main'de ya da veri değişmemiş) | - | - | - |
| kafkasya-G3-1209 | data/kisi_kafkasya_ek.js [A] · main'de yol YOK | 2 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:2) | it |
| kafkasya-G3b-1209 | data/kisi_kafkasya_ek.js [A] · main'de yol YOK | 3 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:3) | it |
| kafkasya-G3c-1209 | data/kisi_kafkasya_ek.js [A] · main'de yol YOK | 6 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:6) | it |
| kafkasya-G3d-1209 | data/kisi_kafkasya_ek.js [A] · main'de yol YOK | 10 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:10) | it |
| kafkasya-G3e-1209 | data/kisi_kafkasya_ek.js [A] · main'de yol YOK | 10 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:10) | it |
| kafkasya-G4-1209 | data/kronoloji_gurcistan.js [M] · main'de yol VAR | 43 | KISMEN (aynı:0 · anahtar var/içerik farklı:43 · yok:0) | ayıkla |
| kafkasya-G4-1209 | data/olaylar_ortacag_anadolu_kafkasya.js [M] · main'de yol VAR | 36 | KISMEN (aynı:0 · anahtar var/içerik farklı:36 · yok:0) | ayıkla |
| kafkasya-G5-1209 | data/ekokuma_kafkasya_ek5.js [A] · main'de yol YOK | 5 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:5) | it |
| kafkasya-G5b-1209 | data/ekokuma_kafkasya_ek5.js [A] · main'de yol YOK | 5 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:5) | it |
| kafkasya-envanter-1209 | (data/ farkı yok — main'de ya da veri değişmemiş) | - | - | - |
| kasa-venedik-1209 | (data/ farkı yok — main'de ya da veri değişmemiş) | - | - | - |
| kirim-K1-1209 | data/kronoloji_altinorda.js [M] · main'de yol VAR | 44 | KISMEN (aynı:0 · anahtar var/içerik farklı:44 · yok:0) | ayıkla |
| kirim-K1-1209 | data/kronoloji_kirim.js [M] · main'de yol VAR | 100 | KISMEN (aynı:0 · anahtar var/içerik farklı:92 · yok:8) | ayıkla |
| kirim-K1-1209 | data/olaylar_p0043kirim.js [M] · main'de yol VAR | 4 | KISMEN (aynı:0 · anahtar var/içerik farklı:4 · yok:0) | ayıkla |
| kirim-K1b-1209 | data/kronoloji_altinorda.js [M] · main'de yol VAR | 44 | KISMEN (aynı:0 · anahtar var/içerik farklı:44 · yok:0) | ayıkla |
| kirim-K1b-1209 | data/kronoloji_kirim.js [M] · main'de yol VAR | 100 | KISMEN (aynı:0 · anahtar var/içerik farklı:92 · yok:8) | ayıkla |
| kirim-K1b-1209 | data/olaylar_p0043kirim.js [M] · main'de yol VAR | 4 | KISMEN (aynı:0 · anahtar var/içerik farklı:4 · yok:0) | ayıkla |
| kirim-K1c-1209 | data/kronoloji_altinorda.js [M] · main'de yol VAR | 44 | KISMEN (aynı:0 · anahtar var/içerik farklı:44 · yok:0) | ayıkla |
| kirim-K1c-1209 | data/kronoloji_kirim.js [M] · main'de yol VAR | 107 | KISMEN (aynı:0 · anahtar var/içerik farklı:92 · yok:15) | ayıkla |
| kirim-K1c-1209 | data/olaylar_p0043kirim.js [M] · main'de yol VAR | 4 | KISMEN (aynı:0 · anahtar var/içerik farklı:4 · yok:0) | ayıkla |
| kirim-K1d-1209 | data/kronoloji_altinorda.js [M] · main'de yol VAR | 44 | KISMEN (aynı:0 · anahtar var/içerik farklı:44 · yok:0) | ayıkla |
| kirim-K1d-1209 | data/kronoloji_kirim.js [M] · main'de yol VAR | 107 | KISMEN (aynı:0 · anahtar var/içerik farklı:92 · yok:15) | ayıkla |
| kirim-K1d-1209 | data/olaylar_p0043kirim.js [M] · main'de yol VAR | 4 | KISMEN (aynı:0 · anahtar var/içerik farklı:4 · yok:0) | ayıkla |
| kirim-K1e-1209 | data/kronoloji_altinorda.js [M] · main'de yol VAR | 44 | KISMEN (aynı:0 · anahtar var/içerik farklı:44 · yok:0) | ayıkla |
| kirim-K1e-1209 | data/kronoloji_kirim.js [M] · main'de yol VAR | 107 | KISMEN (aynı:0 · anahtar var/içerik farklı:92 · yok:15) | ayıkla |
| kirim-K1e-1209 | data/olaylar_p0043kirim.js [M] · main'de yol VAR | 4 | KISMEN (aynı:0 · anahtar var/içerik farklı:4 · yok:0) | ayıkla |
| kirim-K2-1209 | data/kronoloji_altinorda.js [M] · main'de yol VAR | 44 | KISMEN (aynı:0 · anahtar var/içerik farklı:44 · yok:0) | ayıkla |
| kirim-K2-1209 | data/kronoloji_kirim.js [M] · main'de yol VAR | 100 | KISMEN (aynı:0 · anahtar var/içerik farklı:92 · yok:8) | ayıkla |
| kirim-K2-1209 | data/olaylar_p0043kirim.js [M] · main'de yol VAR | 4 | KISMEN (aynı:0 · anahtar var/içerik farklı:4 · yok:0) | ayıkla |
| kirim-K3-1209 | data/kisi_kirim_ek.js [A] · main'de yol YOK | 10 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:10) | it |
| kirim-K4-1209 | data/ekokuma_kirim_ek4.js [A] · main'de yol YOK | 6 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:6) | it |
| kirim-K4b-1209 | data/ekokuma_kirim_ek4b.js [A] · main'de yol YOK | 5 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:5) | it |
| kirim-K4c-1209 | data/ekokuma_kirim_ek4b.js [A] · main'de yol YOK | 5 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:5) | it |
| kirim-K5-1209 | data/ekokuma_kirim_ek5.js [A] · main'de yol YOK | 7 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:7) | it |
| kore-D3-1209 | data/ekokuma_kore_ek5.js [A] · main'de yol YOK | 3 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:3) | it |
| kore-D3-1209 | data/kisi_kore_ek.js [A] · main'de yol YOK | 2 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:2) | it |
| lab-roma-denetim-1208 | (data/ farkı yok — main'de ya da veri değişmemiş) | - | - | - |
| orta-asya-A1-1209 | data/kronoloji_ortaasya_b.js [A] · main'de yol YOK | 3 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:3) | it |
| orta-asya-envanter-1209 | (data/ farkı yok — main'de ya da veri değişmemiş) | - | - | - |
| polonya-P1a-1209 | (data/ farkı yok — main'de ya da veri değişmemiş) | - | - | - |
| polonya-P1b-1209 | (data/ farkı yok — main'de ya da veri değişmemiş) | - | - | - |
| polonya-P3a-1209 | (data/ farkı yok — main'de ya da veri değişmemiş) | - | - | - |
| polonya-P3a2-1209 | (data/ farkı yok — main'de ya da veri değişmemiş) | - | - | - |
| polonya-P3b-1209 | (data/ farkı yok — main'de ya da veri değişmemiş) | - | - | - |
| polonya-P5-1209 | (data/ farkı yok — main'de ya da veri değişmemiş) | - | - | - |
| polonya-P5b-1209 | (data/ farkı yok — main'de ya da veri değişmemiş) | - | - | - |
| polonya-P5c-1209 | (data/ farkı yok — main'de ya da veri değişmemiş) | - | - | - |
| polonya-P6-1209 | data/ekokuma_lehistan_ek6.js [A] · main'de yol YOK | 6 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:6) | it |
| polonya-envanter-1209 | (data/ farkı yok — main'de ya da veri değişmemiş) | - | - | - |
| polonya-kronoloji-1209b | (data/ farkı yok — main'de ya da veri değişmemiş) | - | - | - |
| roma-R1R2-1210 | (data/ farkı yok — main'de ya da veri değişmemiş) | - | - | - |
| roma-R1a-1208 | data/kisiler_roma_r1a.js [A] · main'de yol VAR | 25 | VAR (aynı:25 · anahtar var/içerik farklı:0 · yok:0) | at |
| roma-R1b-1208 | data/savaslar_roma_r1b.js [A] · main'de yol VAR | 34 | KISMEN (aynı:27 · anahtar var/içerik farklı:7 · yok:0) | ayıkla |
| roma-R1k-1208 | data/kronoloji_roma_savas_r1r2.js [A] · main'de yol YOK | 3 | KISMEN (aynı:0 · anahtar var/içerik farklı:3 · yok:0) | ayıkla |
| roma-R2a-1208 | data/kisiler_roma_r2a.js [A] · main'de yol VAR | 28 | KISMEN (aynı:1 · anahtar var/içerik farklı:27 · yok:0) | ayıkla |
| roma-R2b-1208 | data/savaslar_roma_r2b.js [A] · main'de yol VAR | 20 | KISMEN (aynı:7 · anahtar var/içerik farklı:13 · yok:0) | ayıkla |
| roma-R3R4-teyit-1209 | (data/ farkı yok — main'de ya da veri değişmemiş) | - | - | - |
| roma-R5-1208 | data/ekokuma_roma_r5_a.js [A] · main'de yol VAR | 8 | KISMEN (aynı:5 · anahtar var/içerik farklı:3 · yok:0) | ayıkla |
| roma-R5-1208 | data/ekokuma_roma_r5_b.js [A] · main'de yol VAR | 8 | KISMEN (aynı:7 · anahtar var/içerik farklı:1 · yok:0) | ayıkla |
| roma-R5-1208 | data/gorsel_roma_r5.js [A] · main'de yol VAR | 35 | KISMEN (aynı:0 · anahtar var/içerik farklı:35 · yok:0) | ayıkla |
| roma-R5-1208 | data/kisiler_roma_r5_atina.js [A] · main'de yol VAR | 8 | VAR (aynı:8 · anahtar var/içerik farklı:0 · yok:0) | at |
| roma-R5-1208 | data/kisiler_roma_r5_epir.js [A] · main'de yol VAR | 7 | KISMEN (aynı:6 · anahtar var/içerik farklı:1 · yok:0) | ayıkla |
| roma-R5-1208 | data/kisiler_roma_r5_iznik.js [A] · main'de yol VAR | 8 | VAR (aynı:8 · anahtar var/içerik farklı:0 · yok:0) | at |
| roma-R5-1208 | data/kisiler_roma_r5_mora.js [A] · main'de yol VAR | 7 | VAR (aynı:7 · anahtar var/içerik farklı:0 · yok:0) | at |
| roma-R5-1208 | data/kisiler_roma_r5_trabzon.js [A] · main'de yol VAR | 8 | VAR (aynı:8 · anahtar var/içerik farklı:0 · yok:0) | at |
| roma-R5-1208 | data/kronoloji_roma_r5_atina.js [A] · main'de yol YOK | 28 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:28) | it |
| roma-R5-1208 | data/kronoloji_roma_r5_epir.js [A] · main'de yol YOK | 28 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:28) | it |
| roma-R5-1208 | data/kronoloji_roma_r5_iznik.js [A] · main'de yol YOK | 24 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:24) | it |
| roma-R5-1208 | data/kronoloji_roma_r5_mora.js [A] · main'de yol YOK | 28 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:28) | it |
| roma-R5-1208 | data/kronoloji_roma_r5_trabzon.js [A] · main'de yol YOK | 26 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:26) | it |
| roma-R5-1208 | data/savaslar_roma_r5_atina.js [A] · main'de yol VAR | 4 | KISMEN (aynı:2 · anahtar var/içerik farklı:2 · yok:0) | ayıkla |
| roma-R5-1208 | data/savaslar_roma_r5_epir.js [A] · main'de yol VAR | 3 | KISMEN (aynı:2 · anahtar var/içerik farklı:1 · yok:0) | ayıkla |
| roma-R5-1208 | data/savaslar_roma_r5_iznik.js [A] · main'de yol VAR | 4 | KISMEN (aynı:3 · anahtar var/içerik farklı:1 · yok:0) | ayıkla |
| roma-R5-1208 | data/savaslar_roma_r5_mora.js [A] · main'de yol VAR | 5 | KISMEN (aynı:2 · anahtar var/içerik farklı:3 · yok:0) | ayıkla |
| roma-R5-1208 | data/savaslar_roma_r5_trabzon.js [A] · main'de yol VAR | 5 | VAR (aynı:5 · anahtar var/içerik farklı:0 · yok:0) | at |
| roma-R5-kaynak-1208 | data/ekokuma_roma_r5_a.js [A] · main'de yol VAR | 8 | KISMEN (aynı:7 · anahtar var/içerik farklı:1 · yok:0) | ayıkla |
| roma-R5-kaynak-1208 | data/ekokuma_roma_r5_b.js [A] · main'de yol VAR | 8 | VAR (aynı:8 · anahtar var/içerik farklı:0 · yok:0) | at |
| roma-R5-kaynak-1208 | data/gorsel_roma_r5.js [A] · main'de yol VAR | 35 | KISMEN (aynı:0 · anahtar var/içerik farklı:35 · yok:0) | ayıkla |
| roma-R5-kaynak-1208 | data/kisiler_roma_r5_atina.js [A] · main'de yol VAR | 8 | VAR (aynı:8 · anahtar var/içerik farklı:0 · yok:0) | at |
| roma-R5-kaynak-1208 | data/kisiler_roma_r5_epir.js [A] · main'de yol VAR | 7 | KISMEN (aynı:6 · anahtar var/içerik farklı:1 · yok:0) | ayıkla |
| roma-R5-kaynak-1208 | data/kisiler_roma_r5_iznik.js [A] · main'de yol VAR | 8 | VAR (aynı:8 · anahtar var/içerik farklı:0 · yok:0) | at |
| roma-R5-kaynak-1208 | data/kisiler_roma_r5_mora.js [A] · main'de yol VAR | 7 | VAR (aynı:7 · anahtar var/içerik farklı:0 · yok:0) | at |
| roma-R5-kaynak-1208 | data/kisiler_roma_r5_trabzon.js [A] · main'de yol VAR | 8 | VAR (aynı:8 · anahtar var/içerik farklı:0 · yok:0) | at |
| roma-R5-kaynak-1208 | data/kronoloji_roma_r5_atina.js [A] · main'de yol YOK | 28 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:28) | it |
| roma-R5-kaynak-1208 | data/kronoloji_roma_r5_epir.js [A] · main'de yol YOK | 28 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:28) | it |
| roma-R5-kaynak-1208 | data/kronoloji_roma_r5_iznik.js [A] · main'de yol YOK | 24 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:24) | it |
| roma-R5-kaynak-1208 | data/kronoloji_roma_r5_mora.js [A] · main'de yol YOK | 28 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:28) | it |
| roma-R5-kaynak-1208 | data/kronoloji_roma_r5_trabzon.js [A] · main'de yol YOK | 26 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:26) | it |
| roma-R5-kaynak-1208 | data/savaslar_roma_r5_atina.js [A] · main'de yol VAR | 4 | KISMEN (aynı:2 · anahtar var/içerik farklı:2 · yok:0) | ayıkla |
| roma-R5-kaynak-1208 | data/savaslar_roma_r5_epir.js [A] · main'de yol VAR | 3 | KISMEN (aynı:2 · anahtar var/içerik farklı:1 · yok:0) | ayıkla |
| roma-R5-kaynak-1208 | data/savaslar_roma_r5_iznik.js [A] · main'de yol VAR | 4 | KISMEN (aynı:3 · anahtar var/içerik farklı:1 · yok:0) | ayıkla |
| roma-R5-kaynak-1208 | data/savaslar_roma_r5_mora.js [A] · main'de yol VAR | 5 | KISMEN (aynı:2 · anahtar var/içerik farklı:3 · yok:0) | ayıkla |
| roma-R5-kaynak-1208 | data/savaslar_roma_r5_trabzon.js [A] · main'de yol VAR | 5 | VAR (aynı:5 · anahtar var/içerik farklı:0 · yok:0) | at |
| roma-R5b-1210 | (data/ farkı yok — main'de ya da veri değişmemiş) | - | - | - |
| roma-R5c-1210 | (data/ farkı yok — main'de ya da veri değişmemiş) | - | - | - |
| roma-Rek-1208 | data/ekokuma_roma_r1r2.js [A] · main'de yol VAR | 10 | VAR (aynı:10 · anahtar var/içerik farklı:0 · yok:0) | at |
| roma-Rek-1208 | data/gorsel_madde_roma_r1r2.js [A] · main'de yol VAR | 11 | KISMEN (aynı:0 · anahtar var/içerik farklı:11 · yok:0) | ayıkla |
| roma-bagla-1208 | (data/ farkı yok — main'de ya da veri değişmemiş) | - | - | - |
| roma-gorsel-1208 | (data/ farkı yok — main'de ya da veri değişmemiş) | - | - | - |
| roma-gun-uygula-1210 | (data/ farkı yok — main'de ya da veri değişmemiş) | - | - | - |
| sahraalti-F1-1209 | data/kronoloji_sahraalti_ek.js [A] · main'de yol YOK | 9 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:9) | it |
| sahraalti-F3-1209 | data/kisi_sahraalti_ek.js [A] · main'de yol YOK | 4 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:4) | it |
| sahraalti-F3b-1209 | data/kisi_sahraalti_ek.js [A] · main'de yol YOK | 4 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:4) | it |
| sahraalti-envanter-1209 | (data/ farkı yok — main'de ya da veri değişmemiş) | - | - | - |
| timurlular-T1-1209 | data/kronoloji_timurlu.js [M] · main'de yol VAR | 32 | KISMEN (aynı:0 · anahtar var/içerik farklı:24 · yok:8) | ayıkla |
| timurlular-T1b-1209 | data/kronoloji_timurlu.js [M] · main'de yol VAR | 32 | KISMEN (aynı:0 · anahtar var/içerik farklı:24 · yok:8) | ayıkla |
| timurlular-T2-1209 | data/kronoloji_timurlu.js [M] · main'de yol VAR | 32 | KISMEN (aynı:0 · anahtar var/içerik farklı:24 · yok:8) | ayıkla |
| timurlular-T3-1209 | data/kisi_timurlu_ek.js [A] · main'de yol YOK | 10 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:10) | it |
| timurlular-T3b-1209 | data/kisi_timurlu_ek.js [A] · main'de yol YOK | 10 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:10) | it |
| timurlular-T5-1209 | data/ekokuma_timurlu_ek5.js [A] · main'de yol YOK | 8 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:8) | it |
| timurlular-T5-1209 | data/kisi_timurlu_ek.js [A] · main'de yol YOK | 10 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:10) | it |
| timurlular-envanter-1209 | (data/ farkı yok — main'de ya da veri değişmemiş) | - | - | - |
| venedik-H-1209 | (data/ farkı yok — main'de ya da veri değişmemiş) | - | - | - |
| venedik-HK-1209 | (data/ farkı yok — main'de ya da veri değişmemiş) | - | - | - |
| venedik-HK2-1209 | (data/ farkı yok — main'de ya da veri değişmemiş) | - | - | - |
| venedik-MANIN-1209 | (data/ farkı yok — main'de ya da veri değişmemiş) | - | - | - |
| venedik-MANIN2-1209 | (data/ farkı yok — main'de ya da veri değişmemiş) | - | - | - |
| venedik-V1-1209 | (data/ farkı yok — main'de ya da veri değişmemiş) | - | - | - |
| venedik-V10-1209 | (data/ farkı yok — main'de ya da veri değişmemiş) | - | - | - |
| venedik-V10b-1209 | (data/ farkı yok — main'de ya da veri değişmemiş) | - | - | - |
| venedik-V11-1209 | (data/ farkı yok — main'de ya da veri değişmemiş) | - | - | - |
| venedik-V14-1209 | (data/ farkı yok — main'de ya da veri değişmemiş) | - | - | - |
| venedik-V14b-1209 | (data/ farkı yok — main'de ya da veri değişmemiş) | - | - | - |
| venedik-V17-1209 | (data/ farkı yok — main'de ya da veri değişmemiş) | - | - | - |
| venedik-V17b-1209 | (data/ farkı yok — main'de ya da veri değişmemiş) | - | - | - |
| venedik-V18a-1209 | (data/ farkı yok — main'de ya da veri değişmemiş) | - | - | - |
| venedik-V18b-1209 | (data/ farkı yok — main'de ya da veri değişmemiş) | - | - | - |
| venedik-V18c-1209 | (data/ farkı yok — main'de ya da veri değişmemiş) | - | - | - |
| venedik-V19-1209 | data/ekokuma_venedik_ek19.js [A] · main'de yol YOK | 8 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:8) | it |
| venedik-V19b-1209 | data/ekokuma_venedik_ek19.js [A] · main'de yol YOK | 8 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:8) | it |
| venedik-V1b-1209 | (data/ farkı yok — main'de ya da veri değişmemiş) | - | - | - |
| venedik-V1c-1209 | (data/ farkı yok — main'de ya da veri değişmemiş) | - | - | - |
| venedik-V3-1209 | (data/ farkı yok — main'de ya da veri değişmemiş) | - | - | - |
| venedik-V3b-1209 | (data/ farkı yok — main'de ya da veri değişmemiş) | - | - | - |
| venedik-V4-1209 | (data/ farkı yok — main'de ya da veri değişmemiş) | - | - | - |
| venedik-V6-1209 | (data/ farkı yok — main'de ya da veri değişmemiş) | - | - | - |
| venedik-V7-1209 | (data/ farkı yok — main'de ya da veri değişmemiş) | - | - | - |
| venedik-V7b-1209 | data/kronoloji_venedik_mora_1684_1718.js [M] · main'de yol VAR | 0 | - | kayıt farkı yok (yalnız yorum/biçim) |
| venedik-V7c-1209 | data/kronoloji_venedik_mora_1684_1718.js [M] · main'de yol VAR | 1 | KISMEN (aynı:0 · anahtar var/içerik farklı:1 · yok:0) | ayıkla |
| venedik-V8-1209 | (data/ farkı yok — main'de ya da veri değişmemiş) | - | - | - |
| venedik-V9a-1209 | (data/ farkı yok — main'de ya da veri değişmemiş) | - | - | - |
| venedik-V9a2-1209 | (data/ farkı yok — main'de ya da veri değişmemiş) | - | - | - |
| venedik-V9b-1209 | (data/ farkı yok — main'de ya da veri değişmemiş) | - | - | - |
| venedik-V9b2-1209 | (data/ farkı yok — main'de ya da veri değişmemiş) | - | - | - |
| venedik-V9c-1209 | (data/ farkı yok — main'de ya da veri değişmemiş) | - | - | - |
| venedik-V9d-1209 | (data/ farkı yok — main'de ya da veri değişmemiş) | - | - | - |
| venedik-V9e-1209 | data/kronoloji_venedik.js [M] · main'de yol VAR | 4 | KISMEN (aynı:0 · anahtar var/içerik farklı:4 · yok:0) | ayıkla |
| venedik-V9f-1209 | data/kronoloji_venedik.js [M] · main'de yol VAR | 4 | KISMEN (aynı:0 · anahtar var/içerik farklı:4 · yok:0) | ayıkla |
| venedik-V9g-1209 | data/kronoloji_venedik.js [M] · main'de yol VAR | 4 | KISMEN (aynı:0 · anahtar var/içerik farklı:4 · yok:0) | ayıkla |
| venedik-envanter-1209 | (data/ farkı yok — main'de ya da veri değişmemiş) | - | - | - |
| venedik-tarih-1210 | (data/ farkı yok — main'de ya da veri değişmemiş) | - | - | - |

## Tablo 2 — benzersiz içerik (dosya@blob) — asıl iş listesi

Aynı dosya sürümünü taşıyan dallar tek satırda; ayıklamak/itmek için bu satır sayısı kadar iş var (YOK ve KISMEN olanlar).

| dosya@blob | kayıt | main'de karşılığı | öneri | taşıyan dallar |
|---|---:|---|---|---|
| data/kisi_cin_ek.js@b37c8d33 | 1 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:1) | it | cin-D1k-1209 |
| data/kisi_cin_ek.js@9b5fd54e | 1 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:1) | it | cin-D1l-1209 |
| data/devletler.js@7796c5ff | 1 | KISMEN (aynı:0 · anahtar var/içerik farklı:1 · yok:0) | ayıkla | hindistan-H1c-1209, hindistan-H1d-1209, hindistan-H1e-1209, hindistan-H1f2-1209, hindistan-H1g-1209, hindistan-yer-dogrula-1209 |
| data/kronoloji_hindistan.js@f4ae12c6 | 5 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:5) | it | hindistan-H1d-1209 |
| data/kronoloji_hindistan.js@66a64f9d | 13 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:13) | it | hindistan-H1e-1209 |
| data/kronoloji_hindistan.js@eaab5bf9 | 13 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:13) | it | hindistan-H1f2-1209 |
| data/kronoloji_hindistan.js@a3ba4e60 | 5 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:5) | it | hindistan-H1g-1209 |
| data/ekokuma_hindistan_ek4.js@b4909c0b | 1 | KISMEN (aynı:0 · anahtar var/içerik farklı:1 · yok:0) | ayıkla | hindistan-H4b-1209 |
| data/ekokuma_hindistan_ek5b.js@76379142 | 5 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:5) | it | hindistan-H5b-1209 |
| data/kronoloji_hindistan.js@7bde338d | 10 | KISMEN (aynı:0 · anahtar var/içerik farklı:5 · yok:5) | ayıkla | hindistan-yer-dogrula-1209 |
| data/kisi_japonya_ek.js@ff5f0f3d | 3 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:3) | it | japonya-D2k-1209 |
| data/kisi_japonya_ek.js@7492f668 | 3 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:3) | it | japonya-D2l-1209 |
| data/kronoloji_gurcistan.js@6d339ed2 | 43 | KISMEN (aynı:0 · anahtar var/içerik farklı:43 · yok:0) | ayıkla | kafkasya-G1a-1209, kafkasya-G1b-1209, kafkasya-G1c-1209, kafkasya-G4-1209 |
| data/olaylar_ortacag_anadolu_kafkasya.js@2d9c11f9 | 36 | KISMEN (aynı:0 · anahtar var/içerik farklı:36 · yok:0) | ayıkla | kafkasya-G1a-1209, kafkasya-G1b-1209, kafkasya-G1c-1209, kafkasya-G4-1209 |
| data/kronoloji_kafkasya_ek.js@4a7e985b | 3 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:3) | it | kafkasya-G1b-1209 |
| data/kronoloji_kafkasya_ek.js@a2e12899 | 3 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:3) | it | kafkasya-G1c-1209 |
| data/kisi_kafkasya_ek.js@42e514c5 | 2 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:2) | it | kafkasya-G3-1209 |
| data/kisi_kafkasya_ek.js@b0609d88 | 3 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:3) | it | kafkasya-G3b-1209 |
| data/kisi_kafkasya_ek.js@39a36b88 | 6 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:6) | it | kafkasya-G3c-1209 |
| data/kisi_kafkasya_ek.js@98ebda1b | 10 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:10) | it | kafkasya-G3d-1209 |
| data/kisi_kafkasya_ek.js@5b134808 | 10 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:10) | it | kafkasya-G3e-1209 |
| data/ekokuma_kafkasya_ek5.js@6bc9edef | 5 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:5) | it | kafkasya-G5-1209 |
| data/ekokuma_kafkasya_ek5.js@91e4fb56 | 5 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:5) | it | kafkasya-G5b-1209 |
| data/kronoloji_altinorda.js@927196cc | 44 | KISMEN (aynı:0 · anahtar var/içerik farklı:44 · yok:0) | ayıkla | kirim-K1-1209, kirim-K1b-1209, kirim-K1c-1209, kirim-K1d-1209, kirim-K1e-1209, kirim-K2-1209 |
| data/kronoloji_kirim.js@95f6e52d | 100 | KISMEN (aynı:0 · anahtar var/içerik farklı:92 · yok:8) | ayıkla | kirim-K1-1209, kirim-K1b-1209, kirim-K2-1209 |
| data/olaylar_p0043kirim.js@3ff03960 | 4 | KISMEN (aynı:0 · anahtar var/içerik farklı:4 · yok:0) | ayıkla | kirim-K1-1209, kirim-K1b-1209, kirim-K1c-1209, kirim-K1d-1209, kirim-K1e-1209, kirim-K2-1209 |
| data/kronoloji_kirim.js@a254710e | 107 | KISMEN (aynı:0 · anahtar var/içerik farklı:92 · yok:15) | ayıkla | kirim-K1c-1209 |
| data/kronoloji_kirim.js@5e9424a3 | 107 | KISMEN (aynı:0 · anahtar var/içerik farklı:92 · yok:15) | ayıkla | kirim-K1d-1209 |
| data/kronoloji_kirim.js@c4149929 | 107 | KISMEN (aynı:0 · anahtar var/içerik farklı:92 · yok:15) | ayıkla | kirim-K1e-1209 |
| data/kisi_kirim_ek.js@49f49142 | 10 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:10) | it | kirim-K3-1209 |
| data/ekokuma_kirim_ek4.js@e5ff1eb3 | 6 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:6) | it | kirim-K4-1209 |
| data/ekokuma_kirim_ek4b.js@b5bf4ced | 5 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:5) | it | kirim-K4b-1209 |
| data/ekokuma_kirim_ek4b.js@fdfc8cad | 5 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:5) | it | kirim-K4c-1209 |
| data/ekokuma_kirim_ek5.js@4465c697 | 7 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:7) | it | kirim-K5-1209 |
| data/ekokuma_kore_ek5.js@7de19a5c | 3 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:3) | it | kore-D3-1209 |
| data/kisi_kore_ek.js@05b70f04 | 2 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:2) | it | kore-D3-1209 |
| data/kronoloji_ortaasya_b.js@1e32f8ac | 3 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:3) | it | orta-asya-A1-1209 |
| data/ekokuma_lehistan_ek6.js@3de42f0c | 6 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:6) | it | polonya-P6-1209 |
| data/savaslar_roma_r1b.js@2f654b8b | 34 | KISMEN (aynı:27 · anahtar var/içerik farklı:7 · yok:0) | ayıkla | roma-R1b-1208 |
| data/kronoloji_roma_savas_r1r2.js@84515f88 | 3 | KISMEN (aynı:0 · anahtar var/içerik farklı:3 · yok:0) | ayıkla | roma-R1k-1208 |
| data/kisiler_roma_r2a.js@01bf7f30 | 28 | KISMEN (aynı:1 · anahtar var/içerik farklı:27 · yok:0) | ayıkla | roma-R2a-1208 |
| data/savaslar_roma_r2b.js@7d6dfac0 | 20 | KISMEN (aynı:7 · anahtar var/içerik farklı:13 · yok:0) | ayıkla | roma-R2b-1208 |
| data/ekokuma_roma_r5_a.js@e0e50259 | 8 | KISMEN (aynı:5 · anahtar var/içerik farklı:3 · yok:0) | ayıkla | roma-R5-1208 |
| data/ekokuma_roma_r5_b.js@da1c3b3b | 8 | KISMEN (aynı:7 · anahtar var/içerik farklı:1 · yok:0) | ayıkla | roma-R5-1208 |
| data/gorsel_roma_r5.js@15ff2c84 | 35 | KISMEN (aynı:0 · anahtar var/içerik farklı:35 · yok:0) | ayıkla | roma-R5-1208, roma-R5-kaynak-1208 |
| data/kisiler_roma_r5_epir.js@2603e051 | 7 | KISMEN (aynı:6 · anahtar var/içerik farklı:1 · yok:0) | ayıkla | roma-R5-1208, roma-R5-kaynak-1208 |
| data/kronoloji_roma_r5_atina.js@6eb4e9aa | 28 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:28) | it | roma-R5-1208, roma-R5-kaynak-1208 |
| data/kronoloji_roma_r5_epir.js@1a6d9ef9 | 28 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:28) | it | roma-R5-1208, roma-R5-kaynak-1208 |
| data/kronoloji_roma_r5_iznik.js@8315253b | 24 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:24) | it | roma-R5-1208, roma-R5-kaynak-1208 |
| data/kronoloji_roma_r5_mora.js@2e41d105 | 28 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:28) | it | roma-R5-1208, roma-R5-kaynak-1208 |
| data/kronoloji_roma_r5_trabzon.js@65e80656 | 26 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:26) | it | roma-R5-1208, roma-R5-kaynak-1208 |
| data/savaslar_roma_r5_atina.js@dac5a65c | 4 | KISMEN (aynı:2 · anahtar var/içerik farklı:2 · yok:0) | ayıkla | roma-R5-1208, roma-R5-kaynak-1208 |
| data/savaslar_roma_r5_epir.js@053cc715 | 3 | KISMEN (aynı:2 · anahtar var/içerik farklı:1 · yok:0) | ayıkla | roma-R5-1208, roma-R5-kaynak-1208 |
| data/savaslar_roma_r5_iznik.js@d7fb569b | 4 | KISMEN (aynı:3 · anahtar var/içerik farklı:1 · yok:0) | ayıkla | roma-R5-1208, roma-R5-kaynak-1208 |
| data/savaslar_roma_r5_mora.js@376ddc81 | 5 | KISMEN (aynı:2 · anahtar var/içerik farklı:3 · yok:0) | ayıkla | roma-R5-1208, roma-R5-kaynak-1208 |
| data/ekokuma_roma_r5_a.js@0848954e | 8 | KISMEN (aynı:7 · anahtar var/içerik farklı:1 · yok:0) | ayıkla | roma-R5-kaynak-1208 |
| data/gorsel_madde_roma_r1r2.js@ebbc6de1 | 11 | KISMEN (aynı:0 · anahtar var/içerik farklı:11 · yok:0) | ayıkla | roma-Rek-1208 |
| data/kronoloji_sahraalti_ek.js@df088bb4 | 9 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:9) | it | sahraalti-F1-1209 |
| data/kisi_sahraalti_ek.js@01475f61 | 4 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:4) | it | sahraalti-F3-1209 |
| data/kisi_sahraalti_ek.js@b6d43162 | 4 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:4) | it | sahraalti-F3b-1209 |
| data/kronoloji_timurlu.js@5ef1b413 | 32 | KISMEN (aynı:0 · anahtar var/içerik farklı:24 · yok:8) | ayıkla | timurlular-T1-1209, timurlular-T1b-1209, timurlular-T2-1209 |
| data/kisi_timurlu_ek.js@485ce1ba | 10 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:10) | it | timurlular-T3-1209 |
| data/kisi_timurlu_ek.js@bbac9cc8 | 10 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:10) | it | timurlular-T3b-1209, timurlular-T5-1209 |
| data/ekokuma_timurlu_ek5.js@89b7bc44 | 8 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:8) | it | timurlular-T5-1209 |
| data/ekokuma_venedik_ek19.js@8cf88ceb | 8 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:8) | it | venedik-V19-1209 |
| data/ekokuma_venedik_ek19.js@2ae6d463 | 8 | YOK (aynı:0 · anahtar var/içerik farklı:0 · yok:8) | it | venedik-V19b-1209 |
| data/kronoloji_venedik_mora_1684_1718.js@ce30d1cf | 1 | KISMEN (aynı:0 · anahtar var/içerik farklı:1 · yok:0) | ayıkla | venedik-V7c-1209 |
| data/kronoloji_venedik.js@02fda7fd | 4 | KISMEN (aynı:0 · anahtar var/içerik farklı:4 · yok:0) | ayıkla | venedik-V9e-1209 |
| data/kronoloji_venedik.js@8b3b9d76 | 4 | KISMEN (aynı:0 · anahtar var/içerik farklı:4 · yok:0) | ayıkla | venedik-V9f-1209 |
| data/kronoloji_venedik.js@1dc725f9 | 4 | KISMEN (aynı:0 · anahtar var/içerik farklı:4 · yok:0) | ayıkla | venedik-V9g-1209 |

## Tutulan borçlar / sınırlar (BORC-DEFTERI.md kuralı)

- **Ölçülemedi:** içerik doğruluğu (KISMEN satırlarda dalın mı main'in mi sürümü doğru) ölçülmedi; yalnız varlık/aynılık ölçüldü.
- KISMEN M-dosyaların çoğu (ör. kronoloji_kirim, kronoloji_altinorda, kronoloji_timurlu, kronoloji_gurcistan, devletler.js): dal alan ekliyor (ör. `devlet/devletler` etiketi), main ise ardından başka alanları değiştirmiş (kimlik, ic_not ayıklama); bunlar birebir birleştirilmez, alan bazında ayıklanır.
- Kayıt anahtarı yoksa (`kimlik`/`id`/`ad`/`t+b` hiçbiri) içerik özeti anahtar sayıldığından o kayıt yanlışlıkla YOK çıkabilir; kayıtlar elle örneklenmedi (yalnız K1 `m-009596` örneği elle doğrulandı: dal `devlet/devletler` ekliyor, main'de yok).
- Silinen/kayıt farkı olmayan/`data/` farkı olmayan dallar tablo 1'de; yarım kalan iş sayılmaz.
- Dal içeriği KASA/main sonrası değişmiş olabilir: ölçüm `2026-12-12` anındaki `origin` durumudur.
